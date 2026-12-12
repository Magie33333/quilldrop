import type { User } from "@supabase/supabase-js";
import { HEURIST_COLOPHONS } from "@/app/data/colophons.generated";
import type { IlluminationMosaicItem } from "@/app/data/illuminations";
import {
  CURATED_MOOD_QUESTIONS,
  DEFAULT_QUESTIONS,
  type HighlightRegion,
  type QuestionData,
} from "@/app/data/questions.generated";
import type { Language } from "@/app/data/translations";
import type { PackQuality } from "@/app/levels";
import {
  computeStateSignature,
  sanitizeCollection,
  verifyStateSignature,
} from "@/app/security";
import { supabase } from "@/lib/supabase";
import {
  applyDailyRolloverDetailed,
  createEmptyPlayerState,
  createGuestState,
  DEFAULT_AVATAR_SRC,
  DEFAULT_V5_STATS,
  resolveAvatarSrc,
  type Card,
  type CardGift,
  type CardTrade,
  type DailyRolloverOutcome,
  type GameKind,
  type LiveProfile,
  type Rarity,
  type TradeItem,
  type V5State,
} from "./model";

const CARDS_OVERRIDES_KEY = "quilldrop-cards-overrides";
const LANG_STORAGE_KEY = "quilldrop-lang";

type RawDbCard = {
  id: string;
  slug?: string | null;
  title?: string | null;
  title_en?: string | null;
  rarity?: string | null;
  rarity_reason?: string | null;
  rarity_reason_en?: string | null;
  mood?: string | null;
  sigil?: string | null;
  status?: string | null;
  image_url?: string | null;
  crop_x?: number | null;
  crop_y?: number | null;
  crop_w?: number | null;
  crop_h?: number | null;
  colophons?: RawDbColophon | RawDbColophon[] | null;
};

type RawDbColophon = {
  id?: string | null;
  heurist_id?: number | string | null;
  quote?: string | null;
  translation_cs?: string | null;
  translation_en?: string | null;
  scribe?: string | null;
  place?: string | null;
  year?: number | null;
  locus?: string | null;
  manuscript_shelfmark?: string | null;
  visual_note?: string | null;
  features?: readonly string[] | null;
  formula_frequency?: number | null;
  source_url?: string | null;
};

type LocalOverrideEntry = {
  title_en?: string | null;
  rarity_reason_en?: string | null;
  translation_en?: string | null;
};

export function getStoredCardOverrides(): Record<string, LocalOverrideEntry> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(CARDS_OVERRIDES_KEY);
    return raw ? (JSON.parse(raw) as Record<string, LocalOverrideEntry>) : {};
  } catch {
    return {};
  }
}

export function getStoredLang(): Language {
  if (typeof window === "undefined") return "cs";
  try {
    const raw = localStorage.getItem(LANG_STORAGE_KEY);
    return raw === "en" ? "en" : "cs";
  } catch {
    return "cs";
  }
}

export function saveStoredLang(lang: Language): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignorovat chybu localStorage
  }
}

function mapRawDbCard(c: RawDbCard, overrides: Record<string, LocalOverrideEntry>): Card {
  const col = Array.isArray(c.colophons) ? c.colophons[0] : c.colophons;
  const ov = overrides[c.id];
  const imgUrl = c.image_url || "";
  const titleCs = c.title || "Neznámý kolofon";
  const transCs = col?.translation_cs || "";

  return {
    id: col?.heurist_id || c.id,
    uuid: c.id,
    slug: c.slug || undefined,
    title: titleCs,
    title_cs: titleCs,
    title_en: c.title_en || ov?.title_en || undefined,
    quote: col?.quote || "",
    translation: transCs,
    translation_cs: transCs,
    translation_en: col?.translation_en || ov?.translation_en || undefined,
    scribe: col?.scribe || "Neznámý písař",
    place: col?.place || "Neznámé skriptorium",
    year: Number(col?.year) || 1400,
    rarity: (c.rarity || "Common") as Rarity,
    mood: c.mood || "Neznámá",
    sigil: c.sigil || "✦",
    imageUrl: imgUrl,
    remoteImageUrl: imgUrl,
    manuscript: col?.manuscript_shelfmark || "Archiv FF UK",
    locus: col?.locus || "",
    sourceUrl: col?.source_url || imgUrl,
    features: Array.isArray(col?.features) ? col.features : [],
    rarityReason: c.rarity_reason || undefined,
    rarityReason_cs: c.rarity_reason || undefined,
    rarityReason_en: c.rarity_reason_en || ov?.rarity_reason_en || undefined,
    visualNote: col?.visual_note || undefined,
    crop_x: Number(c.crop_x) || 0,
    crop_y: Number(c.crop_y) || 0,
    crop_w: Number(c.crop_w) || 100,
    crop_h: Number(c.crop_h) || 100,
    status: c.status || "published",
  };
}

export async function fetchLiveCards(): Promise<{ cards: Card[]; isLive: boolean }> {
  try {
    let data: RawDbCard[] | null = null;
    let error: { code?: string; message?: string } | null = null;

    const fullQuery = await supabase
      .from("cards")
      .select(`
        id, slug, title, title_en, rarity, rarity_reason, rarity_reason_en, mood, sigil, status, image_url, crop_x, crop_y, crop_w, crop_h,
        colophons (
          id, heurist_id, quote, translation_cs, translation_en, scribe, place, year, locus, manuscript_shelfmark, visual_note, features, formula_frequency, source_url
        )
      `)
      .eq("status", "published")
      .order("created_at", { ascending: true });

    data = fullQuery.data as RawDbCard[] | null;
    error = fullQuery.error;

    if (
      error &&
      (error.code === "PGRST204" ||
        error.message?.includes("translation_en") ||
        error.message?.includes("title_en"))
    ) {
      const fbQuery = await supabase
        .from("cards")
        .select(`
          id, slug, title, rarity, rarity_reason, mood, sigil, status, image_url, crop_x, crop_y, crop_w, crop_h,
          colophons (
            id, heurist_id, quote, translation_cs, scribe, place, year, locus, manuscript_shelfmark, visual_note, features, formula_frequency, source_url
          )
        `)
        .eq("status", "published")
        .order("created_at", { ascending: true });
      data = fbQuery.data as RawDbCard[] | null;
      error = fbQuery.error;
    }

    if (!error && data && data.length > 0) {
      const overrides = getStoredCardOverrides();
      const mapped = data.map((c) => mapRawDbCard(c, overrides));
      return { cards: mapped, isLive: true };
    }
  } catch {
    // Fallback na lokální katalog při výpadku sítě nebo prázdné DB
  }

  const staticFallback = (HEURIST_COLOPHONS as readonly Record<string, unknown>[]).map((c) => ({
    ...(c as unknown as Card),
    rarity: (typeof c.rarity === "string" ? c.rarity : "Common") as Rarity,
    imageUrl: (c.imageUrl as string) || (c.remoteImageUrl as string) || "",
    remoteImageUrl: (c.remoteImageUrl as string) || (c.imageUrl as string) || "",
    manuscript: (c.manuscript as string) || "",
    locus: (c.locus as string) || "",
    sourceUrl: (c.sourceUrl as string) || "",
  }));
  return { cards: staticFallback, isLive: false };
}

type RawDbQuestion = {
  id: string;
  card_id?: string | null;
  game_kind?: string | null;
  mode?: string | null;
  title?: string | null;
  title_en?: string | null;
  intro?: string | null;
  intro_en?: string | null;
  quote?: string | null;
  translation_cs?: string | null;
  translation_en?: string | null;
  options?: unknown;
  options_en?: unknown;
  correct_index?: number | null;
  explanation?: string | null;
  explanation_en?: string | null;
  hint?: string | null;
  hint_en?: string | null;
  difficulty?: string | null;
  is_active?: boolean | null;
  highlight_regions?: HighlightRegion[] | null;
  target_transcription?: string | null;
  accepted_variants?: string[] | null;
};

type StructuredOptions = {
  choices?: [string, string][];
  choices_en?: [string, string][];
  mode?: QuestionData["mode"];
  highlight_regions?: HighlightRegion[];
  target_transcription?: string;
  accepted_variants?: string[];
  title_en?: string;
  intro_en?: string;
  translation_cs?: string;
  translation_en?: string;
  explanation?: string;
  explanation_en?: string;
  hint?: string;
  hint_en?: string;
};

const DB_MOOD_QUALITY_OVERRIDES: Record<string, Partial<QuestionData>> = {
  "43360c25-5776-4c87-ae9b-3df3653214b7": {
    title: "Tři dřeva pro zloděje",
    title_en: "Three Pieces of Wood",
    explanation:
      "Písař hrozí zloději šibenicí – středověké spojení ‚tři dřeva‘ (tribus lignis) označovalo šibeniční konstrukci ze dvou sloupků a břevna.",
    explanation_en:
      "The scribe threatens any thief with the gallows — the medieval phrase 'three pieces of wood' (tribus lignis) meant the two posts and crossbeam of a gallows.",
    hint: "Všimněte si hrozby zloději („Qui te furetur“) a výrazu „tři dřeva“.",
    hint_en: "Notice the threat to a thief ('Qui te furetur') and the medieval phrase 'three pieces of wood'.",
  },
  "c478a5b8-c292-4eaf-b2eb-7866a2ddbadd": {
    title: "Zakalily se mi oči",
    title_en: "My Eyes Have Grown Dim",
    options: [
      ["😌", "Úleva a vděčnost za dokončení díla"],
      ["🍺", "Touha po dobrém vínu či pivu a odpočinku"],
      ["👁️", "Tělesná únava a vysílení zraku z dlouhého psaní"],
      ["😡", "Rozladění a hněv na nekvalitní pergamen"],
    ],
    options_en: [
      ["😌", "Relief and gratitude upon completing the task"],
      ["🍺", "Craving a draught of good wine or ale and rest"],
      ["👁️", "Physical fatigue and strained eyesight from long writing"],
      ["😡", "Frustration and wrath over flawed parchment"],
    ],
    correct_index: 2,
    explanation:
      "Písař si stěžuje na tělesnou únavu ze své práce, konkrétně na zesláblý a zakalený zrak po dlouhém opisování.",
    explanation_en:
      "The scribe complains of physical fatigue caused by his labor, specifically weakened and dimmed eyesight.",
    hint: "Všimněte si zmínky o zakalených očích a námaze („laborem“).",
    hint_en: "Notice the mention of dimmed eyes caused by hard labor ('laborem').",
  },
  "e2fd3e7e-13cc-4a2a-b38d-fc1e5bc41ece": {
    title: "Toť jest tak — žádám odměnu",
    title_en: "So It Is — Reward Requested",
    options: [
      ["😌", "Úleva a vděčnost za dokončení díla"],
      ["💰", "Touha po odměně za odvedenou práci"],
      ["✍️", "Bolest ruky a tělesná únava"],
      ["😡", "Rozladění a hněv na nekvalitní pergamen"],
    ],
    options_en: [
      ["😌", "Relief and gratitude upon completing the task"],
      ["💰", "A desire for a reward for the work done"],
      ["✍️", "Aching fingers and physical exhaustion"],
      ["😡", "Frustration and wrath over flawed parchment"],
    ],
    correct_index: 1,
    hint: "Sledujte úplně poslední latinskou větu kolofonu („mercedem posco laboris“).",
    hint_en: "Focus on the very last Latin sentence of the colophon ('mercedem posco laboris').",
  },
  "430e134b-8c4f-4f34-a6a9-60574f71cd62": {
    title: "Už s tím chci přestat",
    title_en: "I Want to Stop Now",
    translation_cs: "A já s tím chci přestat, kněže Jane z Velešína. Léta Páně [14]58.",
    translation_en: "And I want to stop with this, Father John of Velešín. Year of our Lord [14]58.",
    options: [
      ["😌", "Úleva a vděčnost za dokončení díla"],
      ["🍺", "Touha po dobrém vínu či pivu a odpočinku"],
      ["✍️", "Bolest ruky a tělesná únava"],
      ["😡", "Rozladění a přímé přání přestat pro zadavatele psát"],
    ],
    options_en: [
      ["😌", "Relief and gratitude upon completing the task"],
      ["🍺", "Craving a draught of good wine or ale and rest"],
      ["✍️", "Aching fingers and physical exhaustion"],
      ["😡", "Frustration and a direct wish to stop writing for his patron"],
    ],
    correct_index: 3,
    explanation:
      "Písař je zjevně rozladěný a bez okolků oslovuje svého zadavatele (kněze Jana z Velešína) s přáním už s psaním skončit.",
    explanation_en:
      "The scribe is visibly frustrated and bluntly addresses his patron (Father John of Velešín) with his wish to stop writing.",
    hint: "Všimněte si přání, které písař vyjadřuje, i tónu, jakým oslovuje zadavatele.",
    hint_en: "Observe what the scribe wishes for and the blunt tone he uses toward his patron.",
  },
  "f179a68a-5e5f-4b64-b851-672e3655619a": {
    title: "Odměna pro písaře v Telči",
    title_en: "Reward for the Telč Scribe",
    intro: "Co písař důrazně připomíná v závěru tohoto kolofonu z Telče?",
    intro_en: "What does the scribe firmly emphasize at the close of this Telč colophon?",
    translation_cs:
      "Končí Písně písní pana Petra, kazatele v Telči. Po dokončení knihy budiž chvála a sláva Kristu. Léta Páně 1384 v oktávu Zjevení Páně. AMEN.\nKdo tě ukradne, ať je pověšen na tři dřeva, amen. Ve jménu Páně ať je požehnáno toto kadidlo atd. Knihu neodnesete, dokud nezaplatíte závěrečnou odměnu. Toto napsal ten, kdo se teprve učí psát atd. Dílo je u konce, za svou práci žádám odměnu.",
    translation_en:
      "Here ends the Song of Songs of Master Peter, preacher in Telč. With the book finished, praise and glory to Christ. Year of the Lord 1384 in the octave of Epiphany. AMEN.\nWhoever steals you, let him hang on three pieces of wood, amen. In the name of the Lord may this incense be blessed, etc. You shall not carry off the book until you pay the closing fee. He wrote this who is only learning to write, etc. The work has reached its end; I ask for a reward for my labor.",
    options: [
      ["🕊️", "Ochotu darovat knihu zdarma chudým bez nároku na mzdu"],
      ["🍺", "Prosbu o pozvání na sváteční hostinu u opata"],
      ["😡", "Rozhněvání z nekvalitního pergamenu a chybné předlohy"],
      ["💰", "Rázný požadavek na slíbenou odměnu před předáním knihy"],
    ],
    options_en: [
      ["🕊️", "Willingness to donate the book free to the poor without wages"],
      ["🍺", "A request to be invited to an abbot's holiday banquet"],
      ["😡", "Wrath over flawed parchment and a corrupt exemplar"],
      ["💰", "A firm insistence on his promised reward before handing over the book"],
    ],
    correct_index: 3,
    explanation:
      "Písař tu dokonce dvakrát připomíná svůj nárok na odměnu: nejprve varuje ‚Knihu neodnesete, dokud nezaplatíte‘ a nakonec přidává slavný verš ‚Finis adest operis, mercedem posco laboris‘.",
    explanation_en:
      "The scribe insists on payment twice: first warning 'You shall not carry off the book until you pay', then closing with 'Finis adest operis, mercedem posco laboris'.",
    hint: "Zaměřte se na větu ‚Non librum deportabitis…‘ a samý konec kolofonu.",
    hint_en: "Focus on 'Non librum deportabitis…' and the final sentence of the colophon.",
  },
  "bb964663-fc58-4443-8cad-05566cfc11ac": {
    title: "Úděl nebešťanů a trest pro zloděje",
    title_en: "Heavenly Reward and Thieves' Doom",
    intro: "Jakým důrazným varováním zakončuje písař druhou část tohoto verše?",
    intro_en: "What forceful warning does the scribe issue in the second half of this verse?",
    options: [
      ["👑", "Hrdost na mistrovské dokončení kodexu"],
      ["🍷", "Žertovnou žádost o pohár vína za odvedenou práci"],
      ["💀", "Kletbu na případného zloděje knihy"],
      ["⏳", "Netrpělivost a radost, že je práce u konce"],
    ],
    options_en: [
      ["👑", "Pride in masterfully completing the codex"],
      ["🍷", "A jocular request for a cup of wine for his labor"],
      ["💀", "A curse upon any thief of the book"],
      ["⏳", "Impatience and joy that the labor is ended"],
    ],
    correct_index: 2,
    explanation:
      "Závěr obsahuje typickou knižní kletbu: zatímco písaři přeje nebeský úděl, zloději knihy (raptor libri) přivolává ‚smrt pyšných‘ jako odstrašující varování.",
    explanation_en:
      "The closing couplet pairs a heavenly wish for the scribe with a classic book curse invoking 'the death of the proud' upon any thief (raptor libri).",
    hint: "Všimněte si závěrečného protikladu mířícího na ‚raptor libri‘ (zloděje knihy).",
    hint_en: "Notice the closing warning aimed at 'raptor libri' (the thief of the book).",
  },
};

export async function fetchLiveQuestions(
  existingCards: Card[]
): Promise<{ questions: QuestionData[]; extraCards: Card[] }> {
  try {
    const { data, error } = await supabase.from("game_questions").select("*");

    if (error || !data || data.length === 0) {
      return { questions: DEFAULT_QUESTIONS, extraCards: [] };
    }

    // Ponecháme výhradně kurátorované otázky ze Studia (strukturované JSON options s mode a navázanou kartou)
    const structuredRows = (data as RawDbQuestion[]).filter(
      (q) =>
        Boolean(q.options) &&
        !Array.isArray(q.options) &&
        typeof q.options === "object" &&
        Boolean((q.options as StructuredOptions).mode) &&
        Boolean(q.card_id)
    );

    const normalizeQuote = (text?: string | null) =>
      (text || "").trim().toLowerCase().replace(/\s+/g, " ");

    // Poznamenáme si všechny karty a citáty spravované v DB (včetně neaktivních, aby úpravy/vypnutí ve Studiu měly přednost)
    const studioControlledMoodCards = new Set<string>();
    const studioControlledQuoteKeys = new Set<string>();
    for (const q of structuredRows) {
      const extra = (q.options as StructuredOptions) || {};
      const kind = (q.game_kind === "paleo" || q.game_kind === "cipher" ? q.game_kind : "mood") as GameKind;
      const resolvedHighlights = extra.highlight_regions || q.highlight_regions || undefined;
      const resolvedTarget = extra.target_transcription || q.target_transcription || undefined;
      const resolvedMode = (
        extra.mode ||
        q.mode ||
        (resolvedHighlights || resolvedTarget ? "transcription" : kind === "paleo" ? "script" : kind)
      ) as QuestionData["mode"];
      if (q.card_id && (kind === "mood" || resolvedMode === "mood")) {
        studioControlledMoodCards.add(String(q.card_id));
      }
      studioControlledQuoteKeys.add(`${resolvedMode}::${normalizeQuote(q.quote)}`);
    }

    const seenKeys = new Set<string>();
    const dbQuestions: QuestionData[] = [];

    for (const q of structuredRows) {
      if (q.is_active === false) continue;

      const extra = (q.options as StructuredOptions) || {};
      const opts = Array.isArray(extra.choices) ? extra.choices : [];
      const optsEn = Array.isArray(extra.choices_en)
        ? extra.choices_en
        : Array.isArray(q.options_en)
          ? (q.options_en as [string, string][])
          : undefined;

      const kind = (q.game_kind === "paleo" || q.game_kind === "cipher" ? q.game_kind : "mood") as GameKind;
      const resolvedHighlights = extra.highlight_regions || q.highlight_regions || undefined;
      const resolvedTarget = extra.target_transcription || q.target_transcription || undefined;
      const resolvedMode = (
        extra.mode ||
        q.mode ||
        (resolvedHighlights || resolvedTarget ? "transcription" : kind === "paleo" ? "script" : kind)
      ) as QuestionData["mode"];

      if (resolvedMode === "transcription" && (!resolvedTarget || !resolvedHighlights?.length)) {
        continue;
      }

      const dedupeKey = `${resolvedMode}::${normalizeQuote(q.quote)}`;
      if (seenKeys.has(dedupeKey)) continue;
      seenKeys.add(dedupeKey);

      const patch = DB_MOOD_QUALITY_OVERRIDES[q.id];
      const baseItem: QuestionData = {
        id: q.id,
        card_id: q.card_id || undefined,
        game_kind: kind,
        mode: resolvedMode,
        title: q.title || "Otázka ze skriptoria",
        title_en: extra.title_en || q.title_en || undefined,
        intro: q.intro || "",
        intro_en: extra.intro_en || q.intro_en || undefined,
        quote: q.quote || "",
        translation_cs: extra.translation_cs || q.translation_cs || undefined,
        translation_en: extra.translation_en || q.translation_en || undefined,
        options: opts,
        options_en: optsEn,
        correct_index: Number(q.correct_index) || 0,
        explanation: extra.explanation || q.explanation || undefined,
        explanation_en: extra.explanation_en || q.explanation_en || undefined,
        hint: extra.hint || q.hint || undefined,
        hint_en: extra.hint_en || q.hint_en || undefined,
        difficulty: (q.difficulty as QuestionData["difficulty"]) || "medium",
        is_active: true,
        highlight_regions: resolvedHighlights,
        target_transcription: resolvedTarget,
        accepted_variants: extra.accepted_variants || q.accepted_variants || undefined,
      };

      dbQuestions.push(patch ? { ...baseItem, ...patch } : baseItem);
    }

    // Doplníme lokální kurátorované otázky pro Náladu písaře, pokud je Studio ještě nepřepsalo / nevypnulo
    const extraMoodQuestions: QuestionData[] = [];
    for (const mq of CURATED_MOOD_QUESTIONS) {
      const cardId = mq.card_id ? String(mq.card_id) : "";
      const quoteKey = `mood::${normalizeQuote(mq.quote)}`;
      if (cardId && studioControlledMoodCards.has(cardId)) continue;
      if (studioControlledQuoteKeys.has(quoteKey) || seenKeys.has(quoteKey)) continue;
      seenKeys.add(quoteKey);
      extraMoodQuestions.push(mq);
    }

    const mergedBase = [...dbQuestions, ...extraMoodQuestions];
    const hasCipher = mergedBase.some(
      (q) => q.game_kind === "cipher" || q.mode === "cipher" || q.mode === "script"
    );
    const cipherFallbacks = !hasCipher
      ? DEFAULT_QUESTIONS.filter((dq) => dq.game_kind === "cipher")
      : [];

    const combinedQuestions = [...mergedBase, ...cipherFallbacks];

    const missingCardIds = Array.from(
      new Set(
        combinedQuestions
          .filter(
            (q) =>
              q.card_id &&
              !existingCards.some((c) => c.uuid === q.card_id || String(c.id) === String(q.card_id))
          )
          .map((q) => q.card_id as string)
      )
    );

    let extraCards: Card[] = [];
    if (missingCardIds.length > 0) {
      const overrides = getStoredCardOverrides();
      const missingRes = await supabase
        .from("cards")
        .select(`
          id, slug, title, title_en, rarity, rarity_reason, rarity_reason_en, mood, sigil, status, image_url, crop_x, crop_y, crop_w, crop_h,
          colophons (
            id, heurist_id, quote, translation_cs, translation_en, scribe, place, year, locus, manuscript_shelfmark, visual_note, features, formula_frequency, source_url
          )
        `)
        .in("id", missingCardIds);

      if (!missingRes.error && missingRes.data) {
        extraCards = (missingRes.data as RawDbCard[]).map((c) => mapRawDbCard(c, overrides));
      }
    }

    return { questions: combinedQuestions, extraCards };
  } catch {
    return { questions: DEFAULT_QUESTIONS, extraCards: [] };
  }
}

export function getStateStorageKey(userId?: string): string {
  return userId ? `quilldrop-state-${userId}` : "quilldrop-state";
}

function createSameDayOutcome(state: V5State): DailyRolloverOutcome {
  return {
    nextState: state,
    kind: "same-day",
    missedDays: 0,
    previousStreak: state.streak,
    previousPuzzle: state.puzzle,
    shieldsUsed: 0,
    completedIllumination: null,
  };
}

export function normalizeRawState(
  rawParsed: Partial<V5State> | null,
  cards: Card[],
  userId: string | undefined,
  todayStr: string,
  illuminations: IlluminationMosaicItem[],
  isGuest: boolean
): { state: V5State; wasAuthentic: boolean; hasSavedData: boolean } {
  const base = isGuest ? createGuestState(cards, todayStr) : createEmptyPlayerState(todayStr);
  const storedLang = getStoredLang();
  if (!rawParsed || typeof rawParsed !== "object") {
    return { state: { ...base, lang: storedLang }, wasAuthentic: false, hasSavedData: false };
  }

  const savedObj = rawParsed as Record<string, unknown>;
  const hasSig = typeof savedObj._sig === "string" && savedObj._sig.length > 0;
  const authentic = hasSig ? verifyStateSignature(savedObj, userId) : true;
  if (!authentic) {
    return { state: { ...base, lang: storedLang }, wasAuthentic: false, hasSavedData: true };
  }

  const parsed = rawParsed as Partial<V5State> & {
    lastPlayed?: string;
    lastLoginDate?: string;
    dailyMarketPurchases?: { date?: string; standard?: number; refined?: number; masterwork?: number };
  };

  const merged: V5State = {
    ...base,
    ...parsed,
    collection: parsed.collection ? sanitizeCollection(parsed.collection, cards) : base.collection,
    lastDate: parsed.lastDate || parsed.lastLoginDate || parsed.lastPlayed || base.lastDate,
    marketPurchases: parsed.marketPurchases || {
      standard: parsed.dailyMarketPurchases?.standard || 0,
      refined: parsed.dailyMarketPurchases?.refined || 0,
      masterwork: parsed.dailyMarketPurchases?.masterwork || 0,
    },
    dailyGoals: {
      ...base.dailyGoals,
      ...(parsed.dailyGoals || {}),
    },
    dailyGamesHistory: Array.isArray(parsed.dailyGamesHistory) ? parsed.dailyGamesHistory : [],
    completedQuestionsToday: Array.isArray(parsed.completedQuestionsToday)
      ? parsed.completedQuestionsToday
      : [],
    dailyTradedPartners: Array.isArray(parsed.dailyTradedPartners) ? parsed.dailyTradedPartners : [],
    curiosUnlocked: Array.isArray(parsed.curiosUnlocked) ? parsed.curiosUnlocked : base.curiosUnlocked,
    gallery: Array.isArray(parsed.gallery)
      ? Array.from(
          new Set(
            parsed.gallery.map((id) => (id === "rabbit-scribe" ? "claricia-initial-q" : id))
          )
        )
      : [],
    trophies: Array.isArray(parsed.trophies) ? parsed.trophies : base.trophies,
    trophyTimestamps:
      parsed.trophyTimestamps && typeof parsed.trophyTimestamps === "object"
        ? parsed.trophyTimestamps
        : base.trophyTimestamps,
    bonusPacks: Array.isArray(parsed.bonusPacks) ? parsed.bonusPacks : [],
    streakShields: typeof parsed.streakShields === "number" ? parsed.streakShields : base.streakShields,
    dailyMosaicBoostBought: Boolean(parsed.dailyMosaicBoostBought),
    dailyCurioQuizDate: typeof parsed.dailyCurioQuizDate === "string" ? parsed.dailyCurioQuizDate : "",
    dailyCurioQuizWon: Boolean(parsed.dailyCurioQuizWon),
    dailyCurioQuizSetIds: Array.isArray(parsed.dailyCurioQuizSetIds) ? parsed.dailyCurioQuizSetIds : [],
    recentCurioQuizIds: Array.isArray(parsed.recentCurioQuizIds) ? parsed.recentCurioQuizIds : [],
    stats: {
      ...DEFAULT_V5_STATS,
      ...(parsed.stats && typeof parsed.stats === "object" ? parsed.stats : {}),
    },
    avatarArt: resolveAvatarSrc(parsed.avatarArt || base.avatarArt, illuminations),
    hasSeenTutorial:
      typeof parsed.hasSeenTutorial === "boolean" ? parsed.hasSeenTutorial : base.hasSeenTutorial,
    lastDailyPopupDate: parsed.lastDailyPopupDate || "",
    lang: storedLang,
  };

  return {
    state: merged,
    wasAuthentic: true,
    hasSavedData: true,
  };
}

export function normalizeLoadedState(
  rawParsed: Partial<V5State> | null,
  cards: Card[],
  userId: string | undefined,
  todayStr: string,
  illuminations: IlluminationMosaicItem[],
  isGuest: boolean
): { state: V5State; wasAuthentic: boolean; rollover: DailyRolloverOutcome } {
  const raw = normalizeRawState(rawParsed, cards, userId, todayStr, illuminations, isGuest);
  if (!raw.wasAuthentic) {
    return {
      state: raw.state,
      wasAuthentic: false,
      rollover: createSameDayOutcome(raw.state),
    };
  }
  const rollover = applyDailyRolloverDetailed(raw.state, todayStr, illuminations);
  return {
    state: rollover.nextState,
    wasAuthentic: true,
    rollover,
  };
}

export function loadRawLocalSignedState(
  userId: string | undefined,
  cards: Card[],
  todayStr: string,
  illuminations: IlluminationMosaicItem[]
): { state: V5State; wasAuthentic: boolean; hasSavedData: boolean } {
  if (typeof window === "undefined") {
    return {
      state: userId ? createEmptyPlayerState(todayStr) : createGuestState(cards, todayStr),
      wasAuthentic: false,
      hasSavedData: false,
    };
  }
  try {
    const raw = localStorage.getItem(getStateStorageKey(userId));
    const parsed = raw ? (JSON.parse(raw) as Partial<V5State>) : null;
    return normalizeRawState(parsed, cards, userId, todayStr, illuminations, !userId);
  } catch {
    return {
      state: userId ? createEmptyPlayerState(todayStr) : createGuestState(cards, todayStr),
      wasAuthentic: false,
      hasSavedData: false,
    };
  }
}

export function loadLocalSignedState(
  userId: string | undefined,
  cards: Card[],
  todayStr: string,
  illuminations: IlluminationMosaicItem[]
): { state: V5State; wasAuthentic: boolean; rollover: DailyRolloverOutcome } {
  const raw = loadRawLocalSignedState(userId, cards, todayStr, illuminations);
  if (!raw.wasAuthentic) {
    return {
      state: raw.state,
      wasAuthentic: false,
      rollover: createSameDayOutcome(raw.state),
    };
  }
  const rollover = applyDailyRolloverDetailed(raw.state, todayStr, illuminations);
  return {
    state: rollover.nextState,
    wasAuthentic: true,
    rollover,
  };
}

export function saveLocalSignedState(state: V5State, userId?: string): void {
  if (typeof window === "undefined") return;
  try {
    const payload = {
      ...state,
      lastPlayed: state.lastDate,
      lastLoginDate: state.lastDate,
    };
    const _sig = computeStateSignature(payload, userId);
    localStorage.setItem(getStateStorageKey(userId), JSON.stringify({ ...payload, _sig }));
    saveStoredLang(state.lang);
  } catch {
    // Ignorovat chybu kvóty
  }
}

export function getDailyPopupSeenKey(userId: string | undefined, todayStr: string): string {
  return `quilldrop_popup_seen_${userId || "guest"}_${todayStr}`;
}

export function hasSeenDailyPopupToday(userId: string | undefined, todayStr: string): boolean {
  if (typeof window === "undefined") return true;
  try {
    return localStorage.getItem(getDailyPopupSeenKey(userId, todayStr)) === "true";
  } catch {
    return false;
  }
}

export function markDailyPopupSeenToday(userId: string | undefined, todayStr: string): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(getDailyPopupSeenKey(userId, todayStr), "true");
  } catch {
    // Ignorovat
  }
}

export async function syncStateToSupabase(
  userId: string,
  state: V5State,
  cards: Card[],
  knownCloudUuids?: Set<string>
): Promise<void> {
  if (!userId) return;

  const profilePayload: Record<string, unknown> = {
    id: userId,
    xp: state.xp,
    coins: state.coins,
    streak: state.streak,
    puzzle_progress: state.puzzle,
    bonus_packs: state.bonusPacks,
    trophies: state.trophies,
    avatar_id: state.avatarArt || DEFAULT_AVATAR_SRC,
    motto_card_id: state.mottoCardId ? String(state.mottoCardId) : null,
    last_played_date: state.lastDate,
    updated_at: new Date().toISOString(),
  };

  const { error: profErr } = await supabase.from("profiles").upsert(profilePayload);
  if (profErr && profErr.message?.includes("motto_card_id")) {
    const restPayload = { ...profilePayload };
    delete restPayload.motto_card_id;
    await supabase.from("profiles").upsert(restPayload);
  }

  const cardRows: { user_id: string; card_id: string; count: number }[] = [];
  const activeUuids = new Set<string>();
  for (const [cardKey, count] of Object.entries(state.collection)) {
    if (!count || count <= 0) continue;
    const matched = cards.find((c) => String(c.id) === String(cardKey) || c.uuid === cardKey);
    if (matched?.uuid) {
      activeUuids.add(matched.uuid);
      cardRows.push({
        user_id: userId,
        card_id: matched.uuid,
        count,
      });
    }
  }

  if (cardRows.length > 0) {
    await supabase.from("user_cards").upsert(cardRows, { onConflict: "user_id,card_id" });
  }

  if (knownCloudUuids && knownCloudUuids.size > 0) {
    const removedUuids = Array.from(knownCloudUuids).filter((uuid) => !activeUuids.has(uuid));
    if (removedUuids.length > 0) {
      await supabase
        .from("user_cards")
        .delete()
        .eq("user_id", userId)
        .in("card_id", removedUuids);
    }
    knownCloudUuids.clear();
  }
  if (knownCloudUuids) {
    activeUuids.forEach((uuid) => knownCloudUuids.add(uuid));
  }
}

export async function loadCloudUserData(
  user: User,
  cards: Card[],
  todayStr: string,
  illuminations: IlluminationMosaicItem[]
): Promise<{
  profile: LiveProfile;
  mergedState: V5State;
  rollover: DailyRolloverOutcome;
  cloudUuids: Set<string>;
  pendingTrades: CardTrade[];
  pendingGifts: CardGift[];
}> {
  const { data: initialProfileRow, error: profErr } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();
  let profileRow = initialProfileRow;

  if (profErr && profErr.code === "PGRST116") {
    const fallbackName =
      (user.user_metadata?.display_name as string) ||
      (user.user_metadata?.full_name as string) ||
      user.email?.split("@")[0] ||
      "Písař";
    const fallbackUsername =
      (user.user_metadata?.username as string) || `scribe_${user.id.slice(0, 6)}`;

    const { data: created } = await supabase
      .from("profiles")
      .upsert({
        id: user.id,
        username: fallbackUsername,
        display_name: fallbackName,
        role: "player",
        xp: 0,
        coins: 50,
        streak: 1,
        puzzle_progress: 1,
        bonus_packs: [],
        trophies: [],
        last_played_date: todayStr,
      })
      .select()
      .single();
    profileRow = created;
  }

  const rawLocalRes = loadRawLocalSignedState(user.id, cards, todayStr, illuminations);
  const rawLocalState = rawLocalRes.state;
  const wasAuthentic = rawLocalRes.wasAuthentic;

  const cloudUuids = new Set<string>();
  const cloudCollection: Record<string | number, number> = {};
  const { data: userCardsRows } = await supabase
    .from("user_cards")
    .select("card_id, count")
    .eq("user_id", user.id);

  if (userCardsRows && userCardsRows.length > 0) {
    for (const row of userCardsRows as { card_id: string; count: number }[]) {
      if (row.count <= 0) continue;
      cloudUuids.add(row.card_id);
      const match = cards.find((c) => c.uuid === row.card_id || String(c.id) === String(row.card_id));
      const targetKey = match ? match.id : row.card_id;
      cloudCollection[targetKey] = Math.max(cloudCollection[targetKey] || 0, row.count);
    }
  }

  const resolvedCollection =
    Object.keys(cloudCollection).length > 0
      ? cloudCollection
      : wasAuthentic
        ? sanitizeCollection(rawLocalState.collection, cards)
        : {};

  const cloudTrophies = Array.isArray(profileRow?.trophies) ? (profileRow.trophies as string[]) : [];
  const cloudBonusPacks = Array.isArray(profileRow?.bonus_packs)
    ? (profileRow.bonus_packs as PackQuality[])
    : [];

  const cloudLastDate =
    (typeof profileRow?.last_played_date === "string" && profileRow.last_played_date.slice(0, 10)) ||
    (typeof profileRow?.updated_at === "string" && profileRow.updated_at.slice(0, 10)) ||
    "";

  const cloudPuzzleProgress =
    profileRow?.puzzle_progress !== undefined && profileRow?.puzzle_progress !== null
      ? Number(profileRow.puzzle_progress)
      : 1;

  const cloudProfile: LiveProfile = {
    id: user.id,
    username: profileRow?.username || (user.user_metadata?.username as string) || `scribe_${user.id.slice(0, 6)}`,
    display_name:
      profileRow?.display_name ||
      (user.user_metadata?.display_name as string) ||
      user.email?.split("@")[0] ||
      "Písař",
    xp: Number(profileRow?.xp) || 0,
    coins: profileRow?.coins !== undefined && profileRow?.coins !== null ? Number(profileRow.coins) : 50,
    streak: Number(profileRow?.streak) || 1,
    puzzle_progress: cloudPuzzleProgress,
    avatar_id: profileRow?.avatar_id || null,
    role: profileRow?.role || "player",
    motto_card_id: profileRow?.motto_card_id || null,
    trophies: cloudTrophies,
    bonus_packs: cloudBonusPacks,
    last_played_date: cloudLastDate || null,
    created_at: profileRow?.created_at,
  };

  // Určíme směrodatné datum před přechodem dne (nikdy Math.max přes zastaralý streak)
  const localValid = rawLocalRes.hasSavedData && wasAuthentic;
  let preLastDate = cloudLastDate || rawLocalState.lastDate || todayStr;
  let preStreak = cloudProfile.streak;
  let prePuzzle = cloudProfile.puzzle_progress;

  if (cloudLastDate && (!localValid || cloudLastDate > rawLocalState.lastDate)) {
    preLastDate = cloudLastDate;
    preStreak = cloudProfile.streak;
    prePuzzle = cloudProfile.puzzle_progress;
  } else if (localValid && (!cloudLastDate || rawLocalState.lastDate > cloudLastDate)) {
    preLastDate = rawLocalState.lastDate;
    preStreak = rawLocalState.streak;
    prePuzzle = rawLocalState.puzzle;
  } else if (localValid) {
    preLastDate = rawLocalState.lastDate || cloudLastDate || todayStr;
    preStreak = Math.max(rawLocalState.streak, cloudProfile.streak);
    prePuzzle =
      rawLocalState.puzzle === 0 || cloudProfile.puzzle_progress === 0
        ? 0
        : Math.max(rawLocalState.puzzle, cloudProfile.puzzle_progress);
  }

  const preRolloverState: V5State = {
    ...rawLocalState,
    scribeName: cloudProfile.display_name,
    collection: resolvedCollection,
    xp: wasAuthentic ? Math.max(rawLocalState.xp, cloudProfile.xp) : cloudProfile.xp,
    coins: profileRow ? cloudProfile.coins : rawLocalState.coins,
    streak: preStreak,
    puzzle: prePuzzle,
    lastDate: preLastDate,
    bonusPacks: cloudBonusPacks.length > 0 ? cloudBonusPacks : rawLocalState.bonusPacks,
    trophies:
      cloudTrophies.length > 0
        ? Array.from(new Set([...rawLocalState.trophies, ...cloudTrophies]))
        : rawLocalState.trophies,
    avatarArt: resolveAvatarSrc(cloudProfile.avatar_id || rawLocalState.avatarArt, illuminations),
    mottoCardId: cloudProfile.motto_card_id || rawLocalState.mottoCardId || null,
  };

  const rollover = applyDailyRolloverDetailed(preRolloverState, todayStr, illuminations);
  const mergedState = rollover.nextState;

  const [tradesRes, giftsRes] = await Promise.all([
    supabase
      .from("card_trades")
      .select("*")
      .eq("recipient_id", user.id)
      .eq("status", "pending")
      .order("created_at", { ascending: false }),
    supabase
      .from("card_gifts")
      .select("*")
      .eq("recipient_id", user.id)
      .eq("status", "pending")
      .order("created_at", { ascending: false }),
  ]);

  return {
    profile: cloudProfile,
    mergedState,
    rollover,
    cloudUuids,
    pendingTrades: (tradesRes.data as CardTrade[] | null) || [],
    pendingGifts: (giftsRes.data as CardGift[] | null) || [],
  };
}

export async function fetchLeaderboardProfiles(): Promise<LiveProfile[]> {
  try {
    let { data, error } = await supabase
      .from("profiles")
      .select("id, username, display_name, streak, xp, coins, avatar_id, role, motto_card_id, puzzle_progress, trophies, created_at")
      .order("xp", { ascending: false })
      .limit(200);

    if (error && error.message?.includes("motto_card_id")) {
      const fb = await supabase
        .from("profiles")
        .select("id, username, display_name, streak, xp, coins, avatar_id, role, puzzle_progress, trophies, created_at")
        .order("xp", { ascending: false })
        .limit(200);
      data = fb.data as typeof data;
      error = fb.error;
    }

    if (!error && data) {
      return data as LiveProfile[];
    }
  } catch {
    // Offline fallback
  }
  return [];
}

export async function fetchPlayerCards(playerId: string): Promise<{ card_id: string; count: number }[]> {
  const { data, error } = await supabase
    .from("user_cards")
    .select("card_id, count")
    .eq("user_id", playerId);
  if (error || !data) return [];
  return data as { card_id: string; count: number }[];
}

export async function fetchIncomingSocial(userId: string): Promise<{
  trades: CardTrade[];
  gifts: CardGift[];
}> {
  const [tradesRes, giftsRes] = await Promise.all([
    supabase
      .from("card_trades")
      .select("*")
      .eq("recipient_id", userId)
      .eq("status", "pending")
      .order("created_at", { ascending: false }),
    supabase
      .from("card_gifts")
      .select("*")
      .eq("recipient_id", userId)
      .eq("status", "pending")
      .order("created_at", { ascending: false }),
  ]);
  return {
    trades: (tradesRes.data as CardTrade[] | null) || [],
    gifts: (giftsRes.data as CardGift[] | null) || [],
  };
}

export async function updateProfileIdentity(
  userId: string,
  displayName: string,
  rawUsername: string
): Promise<{ ok: boolean; error?: string; username?: string; displayName?: string }> {
  const cleanName = displayName.trim();
  const cleanUsername = rawUsername.trim().replace(/^@/, "").toLowerCase();

  if (cleanName.length < 2) {
    return { ok: false, error: "Jméno musí mít alespoň 2 znaky." };
  }
  if (!/^[a-z0-9_.-]{3,30}$/.test(cleanUsername)) {
    return { ok: false, error: "Přezdívka smí obsahovat jen malá písmena, číslice, _, . nebo - (3–30 znaků)." };
  }

  const { data: existing } = await supabase
    .from("profiles")
    .select("id")
    .eq("username", cleanUsername)
    .neq("id", userId)
    .limit(1);

  if (existing && existing.length > 0) {
    return { ok: false, error: "Tato přezdívka je již obsazená." };
  }

  const { error } = await supabase
    .from("profiles")
    .update({
      display_name: cleanName,
      username: cleanUsername,
      updated_at: new Date().toISOString(),
    })
    .eq("id", userId);

  if (error) {
    if (error.code === "23505") {
      return { ok: false, error: "Tato přezdívka je již obsazená." };
    }
    return { ok: false, error: error.message };
  }

  await supabase.auth.updateUser({
    data: { display_name: cleanName, full_name: cleanName, username: cleanUsername },
  });

  return { ok: true, username: cleanUsername, displayName: cleanName };
}

export async function sendCardGift(params: {
  senderId: string;
  senderName: string;
  recipientId: string;
  recipientName: string;
  card: Card;
  message: string;
}): Promise<{ ok: boolean; error?: string }> {
  const { error } = await supabase.from("card_gifts").insert({
    sender_id: params.senderId,
    sender_name: params.senderName,
    recipient_id: params.recipientId,
    recipient_name: params.recipientName,
    card_id: params.card.uuid || String(params.card.id),
    card_title: params.card.title,
    card_rarity: params.card.rarity,
    message: params.message.trim() || null,
    status: "pending",
  });
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

export async function updateCardGiftStatus(
  giftId: string,
  status: "accepted" | "declined"
): Promise<{ ok: boolean; error?: string }> {
  const { error } = await supabase
    .from("card_gifts")
    .update({ status })
    .eq("id", giftId);
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

export async function sendCardTrade(params: {
  senderId: string;
  senderName: string;
  recipientId: string;
  recipientName: string;
  senderOffer: TradeItem[];
  recipientRequest: TradeItem[];
  message: string;
  parentTradeId?: string;
}): Promise<{ ok: boolean; error?: string }> {
  if (params.parentTradeId) {
    await supabase
      .from("card_trades")
      .update({ status: "countered", updated_at: new Date().toISOString() })
      .eq("id", params.parentTradeId);
  }

  const { error } = await supabase.from("card_trades").insert({
    sender_id: params.senderId,
    sender_name: params.senderName,
    recipient_id: params.recipientId,
    recipient_name: params.recipientName,
    sender_offer: params.senderOffer,
    recipient_request: params.recipientRequest,
    message: params.message.trim() || null,
    status: "pending",
    parent_trade_id: params.parentTradeId || null,
  });
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

export async function updateCardTradeStatus(
  tradeId: string,
  status: "accepted" | "declined" | "countered"
): Promise<{ ok: boolean; error?: string }> {
  const { error } = await supabase
    .from("card_trades")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", tradeId);
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

export async function deleteUserAccount(userId: string): Promise<{ ok: boolean; error?: string }> {
  const { error: rpcError } = await supabase.rpc("delete_user_account");
  if (rpcError) {
    await supabase.from("user_cards").delete().eq("user_id", userId);
    const { error: profErr } = await supabase.from("profiles").delete().eq("id", userId);
    if (profErr) return { ok: false, error: profErr.message };
  }
  if (typeof window !== "undefined") {
    localStorage.removeItem(getStateStorageKey(userId));
    localStorage.removeItem(getStateStorageKey(undefined));
  }
  await supabase.auth.signOut();
  return { ok: true };
}
