import { HEURIST_COLOPHONS } from "@/app/data/colophons.generated";
import { DEFAULT_CURIOS, getCurioTitle } from "@/app/data/curios";
import {
  DEFAULT_ILLUMINATIONS,
  getActiveIllumination,
  type IlluminationMosaicItem,
} from "@/app/data/illuminations";
import { DEFAULT_QUESTIONS, type QuestionData } from "@/app/data/questions.generated";
import {
  getCardPlace,
  getCardTranslation,
  type Language,
} from "@/app/data/translations";
import { DEFAULT_TROPHIES, evaluateTrophy, type TrophyItem } from "@/app/data/trophies";
import type { PackQuality } from "@/app/levels";

export type Tab = "home" | "packs" | "album" | "map" | "profile";
export type Rarity = "Common" | "Uncommon" | "Rare" | "Epic" | "Legendary" | "Unique";
export type GameKind = "mood" | "cipher" | "paleo";

export type Card = {
  id: number | string;
  uuid?: string;
  slug?: string;
  title: string;
  title_cs?: string;
  title_en?: string;
  quote: string;
  translation: string;
  translation_cs?: string;
  translation_en?: string;
  scribe: string;
  place: string;
  year: number;
  rarity: Rarity;
  mood: string;
  sigil: string;
  imageUrl: string;
  remoteImageUrl: string;
  manuscript: string;
  locus: string;
  sourceUrl: string;
  features?: readonly string[];
  rarityReason?: string;
  rarityReason_cs?: string;
  rarityReason_en?: string;
  visualNote?: string;
  crop_x?: number;
  crop_y?: number;
  crop_w?: number;
  crop_h?: number;
  status?: string;
};

export type DailyGoalsState = {
  openedPack: boolean;
  playedQuest: boolean;
  inspectedCard: boolean;
  claimedDailyChest: boolean;
};

export type V5State = {
  collection: Record<string | number, number>;
  packsOpened: number;
  xp: number;
  coins: number;
  streak: number;
  puzzle: number;
  dailyPacksLeft: number;
  bonusPacks: PackQuality[];
  gamesLeft: number;
  gamesPlayed: number;
  dailyGamesHistory: ("success" | "fail")[];
  completedQuestionsToday: string[];
  dailyTradedPartners: string[];
  curiosUnlocked: string[];
  gallery: string[];
  trophies: string[];
  trophyTimestamps: Record<string, string>;
  avatarArt: string;
  mottoCardId: string | number | null;
  lastDate: string;
  marketPurchases: Record<PackQuality, number>;
  curioIndex: number;
  lang: Language;
  scribeName: string;
  seenIntro: boolean;
  hasSeenTutorial: boolean;
  lastDailyPopupDate: string;
  loupeMaxUsed: boolean;
  dailyGoals: DailyGoalsState;
  streakShields: number;
  dailyMosaicBoostBought: boolean;
};

export type LiveProfile = {
  id: string;
  username: string;
  display_name: string;
  xp: number;
  coins: number;
  streak: number;
  puzzle_progress: number;
  avatar_id: string | null;
  role: string;
  motto_card_id?: string | null;
  trophies?: string[];
  bonus_packs?: PackQuality[];
  created_at?: string;
};

export type TradeItem = {
  card_id: string | number;
  title: string;
  rarity: Rarity;
  count: number;
  crop_x?: number;
  crop_y?: number;
  crop_w?: number;
  crop_h?: number;
  imageUrl?: string;
};

export type CardTrade = {
  id: string;
  sender_id: string;
  sender_name: string;
  recipient_id: string;
  recipient_name: string;
  sender_offer: TradeItem[];
  recipient_request: TradeItem[];
  message?: string;
  status: "pending" | "accepted" | "declined" | "countered";
  parent_trade_id?: string;
  created_at?: string;
};

export type CardGift = {
  id: string;
  sender_id: string;
  sender_name: string;
  recipient_id: string;
  recipient_name: string;
  card_id: string;
  card_title: string;
  card_rarity: Rarity;
  message?: string;
  status: "pending" | "accepted" | "declined";
  created_at?: string;
};

export type StationerUtilityId = "streak-shield" | "extra-quest" | "mosaic-tile";

export const STATIONER_UTILITIES: {
  id: StationerUtilityId;
  price: number;
  labelCs: string;
  labelEn: string;
  descCs: string;
  descEn: string;
}[] = [
  {
    id: "streak-shield",
    price: 80,
    labelCs: "Ochrana série",
    labelEn: "Streak Shield",
    descCs: "Ochrání tvoji denní sérii, když jeden den vynecháš.",
    descEn: "Protects your daily streak if you miss one day.",
  },
  {
    id: "extra-quest",
    price: 60,
    labelCs: "Další denní pokus",
    labelEn: "Extra Daily Try",
    descCs: "Přidá +1 odměněnou výzvu pro dnešní den.",
    descEn: "Adds +1 rewarded daily challenge for today.",
  },
  {
    id: "mosaic-tile",
    price: 150,
    labelCs: "Dílek iluminace",
    labelEn: "Illumination Tile",
    descCs: "Okamžitě odkryje 1 čtverec aktivní 4×4 iluminace (1× denně).",
    descEn: "Immediately uncovers 1 square of the active 4×4 illumination (1× daily).",
  },
];

export type RolledSlot = {
  card: Card;
  isNew: boolean;
  refundCoins: number;
};

export type LeaderboardEntry = {
  id: string;
  name: string;
  handle: string;
  xp: number;
  streak: number;
  puzzle: number;
  avatar: string;
};

export const STORAGE_KEY = "quilldrop_v5_state_v1";
export const CARDS_PER_PACK = 3;
export const MAX_DAILY_FREE_PACKS = 2;
export const MAX_DAILY_GAMES = 3;

export const LOCAL_COLOPHON_IDS = new Set([
  "26741", "26879", "27217", "27231", "63278", "64398", "67398", "67452", "67491", "67494",
  "67500", "67501", "67595", "67711", "67722", "67731", "67741", "67744", "75220", "75381",
  "75396", "75635", "76163", "77535", "77560", "77569", "77579", "79938", "80012", "80013",
]);

export const RARITY_ORDER: Record<Rarity, number> = {
  Common: 1,
  Uncommon: 2,
  Rare: 3,
  Epic: 4,
  Legendary: 5,
  Unique: 6,
};

const RARITY_LADDER: Rarity[] = ["Unique", "Legendary", "Epic", "Rare", "Uncommon", "Common"];

export const DUPLICATE_COIN_REWARD: Record<Rarity, number> = {
  Common: 15,
  Uncommon: 25,
  Rare: 40,
  Epic: 65,
  Legendary: 110,
  Unique: 180,
};

export const PACK_META: Record<
  PackQuality,
  {
    labelCs: string;
    labelEn: string;
    latinName: string;
    descCs: string;
    descEn: string;
    guaranteeCs: string;
    guaranteeEn: string;
    weights: Record<Rarity, number>;
    accent: string;
  }
> = {
  standard: {
    labelCs: "Písařská složka",
    labelEn: "Scribal Quire",
    latinName: "Pecia",
    descCs: "Složený pergamenový sešit převázaný provázkem s voskovou pečetí.",
    descEn: "Folded parchment quire bound with twine and a red wax seal.",
    guaranteeCs: "Obsahuje 3 karty",
    guaranteeEn: "Contains 3 cards",
    weights: { Common: 48, Uncommon: 30, Rare: 14, Epic: 5, Legendary: 2, Unique: 1 },
    accent: "#C93B2B",
  },
  refined: {
    labelCs: "Učencův svazek",
    labelEn: "Scholar's Bundle",
    latinName: "Quaternio",
    descCs: "Univerzitní složky v modrém sukně s koženými řemínky.",
    descEn: "University quires bound in indigo cloth and leather straps.",
    guaranteeCs: "Jistota: min. 1× Vzácná+",
    guaranteeEn: "Guaranteed: at least 1× Rare+",
    weights: { Common: 18, Uncommon: 30, Rare: 30, Epic: 14, Legendary: 6, Unique: 2 },
    accent: "#2557A7",
  },
  masterwork: {
    labelCs: "Královský kodex",
    labelEn: "Royal Codex",
    latinName: "Codex illuminatus",
    descCs: "Kožená vazba s mosazným kováním a sponami.",
    descEn: "Tooled leather binding with brass corner mounts and clasps.",
    guaranteeCs: "Jistota: min. 1× Epická+",
    guaranteeEn: "Guaranteed: at least 1× Epic+",
    weights: { Common: 6, Uncommon: 16, Rare: 28, Epic: 28, Legendary: 15, Unique: 7 },
    accent: "#D9941A",
  },
};

export function t(lang: Language, cs: string, en: string): string {
  return lang === "en" ? en : cs;
}

export function getCleanCardTranslation(
  card: { id?: string | number; translation?: string; translation_cs?: string; translation_en?: string },
  lang: Language
): string {
  const raw = getCardTranslation(card, lang)?.trim() || "";
  if (!raw || /připravuje|pending/i.test(raw)) return "";
  return raw;
}

export function czPlural(n: number, one: string, few: string, many: string): string {
  const abs = Math.abs(n);
  if (abs === 1) return one;
  if (abs >= 2 && abs <= 4) return few;
  return many;
}

export function translateFeature(feat: string, lang: Language = "cs"): string {
  if (lang === "en") return feat;
  switch (feat.toLowerCase().trim()) {
    case "graphical element":
      return "Grafický prvek";
    case "colour change":
      return "Rubrikace / barva";
    case "highlighted writing":
      return "Zvýrazněné písmo";
    case "distinctive layout":
      return "Výrazná sazba";
    case "verse":
    case "verše":
      return "Verše";
    case "cipher":
    case "šifra":
      return "Šifra";
    case "initial":
    case "iniciála":
      return "Iniciála";
    case "date":
      return "Datace";
    case "place":
      return "Místo vzniku";
    case "scribe":
      return "Jméno písaře";
    default:
      return feat;
  }
}

export function formatRarityReason(reason: string | undefined, lang: Language = "cs"): string {
  if (!reason) return "";
  if (lang === "en") return reason;
  const match = reason.match(/^Formula appears in up to (\d+) records(?:;\s*(.+))?\.?$/i);
  if (match) {
    const count = Number(match[1]) || 1;
    const rawFeatures = (match[2] || "")
      .replace(/\.$/, "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const translatedFeatures = rawFeatures.map((f) => translateFeature(f, lang)).join(" · ");
    const base = `Vzácná formule (doložena v ${count} ${czPlural(count, "rukopisu", "rukopisech", "rukopisech")})`;
    return translatedFeatures ? `${base} · ${translatedFeatures}.` : `${base}.`;
  }
  return reason;
}

export function rarityLabel(rarity: Rarity | string, lang: Language = "cs"): string {
  if (lang === "en") return rarity;
  switch (rarity) {
    case "Common":
      return "Běžná";
    case "Uncommon":
      return "Neobyčejná";
    case "Rare":
      return "Vzácná";
    case "Epic":
      return "Epická";
    case "Legendary":
      return "Legendární";
    case "Unique":
      return "Unikátní";
    default:
      return rarity;
  }
}

export function getLocalIsoDate(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseLocalIsoDays(iso: string): number {
  const parts = iso.split("-").map((n) => Number(n));
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return 0;
  return Math.floor(Date.UTC(parts[0], parts[1] - 1, parts[2]) / 86400000);
}

export function mapGeneratedCards(): Card[] {
  return (HEURIST_COLOPHONS as readonly Record<string, unknown>[]).map((c) => {
    const img = typeof c.imageUrl === "string" ? c.imageUrl : "";
    const remoteImg = typeof c.remoteImageUrl === "string" ? c.remoteImageUrl : "";
    const srcUrl = typeof c.sourceUrl === "string" ? c.sourceUrl : "";
    return {
      ...(c as unknown as Card),
      rarity: (typeof c.rarity === "string" ? c.rarity : "Common") as Rarity,
      imageUrl: img || remoteImg,
      remoteImageUrl: remoteImg || img,
      manuscript: typeof c.manuscript === "string" ? c.manuscript : "",
      locus: typeof c.locus === "string" ? c.locus : "",
      sourceUrl: srcUrl,
    };
  });
}

export function createEmptyPlayerState(todayStr?: string): V5State {
  const dateIso = todayStr || getLocalIsoDate();
  return {
    collection: {},
    packsOpened: 0,
    xp: 0,
    coins: 50,
    streak: 1,
    puzzle: 1,
    dailyPacksLeft: MAX_DAILY_FREE_PACKS,
    bonusPacks: [],
    gamesLeft: MAX_DAILY_GAMES,
    gamesPlayed: 0,
    dailyGamesHistory: [],
    completedQuestionsToday: [],
    dailyTradedPartners: [],
    curiosUnlocked: [],
    gallery: [],
    trophies: [],
    trophyTimestamps: {},
    avatarArt: "/illumination-rabbit.png",
    mottoCardId: null,
    lastDate: dateIso,
    marketPurchases: { standard: 0, refined: 0, masterwork: 0 },
    curioIndex: 0,
    lang: "cs",
    scribeName: "Písař",
    seenIntro: false,
    hasSeenTutorial: false,
    lastDailyPopupDate: "",
    loupeMaxUsed: false,
    dailyGoals: {
      openedPack: false,
      playedQuest: false,
      inspectedCard: false,
      claimedDailyChest: false,
    },
    streakShields: 0,
    dailyMosaicBoostBought: false,
  };
}

export function createGuestState(cards: Card[], todayStr?: string): V5State {
  const dateIso = todayStr || getLocalIsoDate();
  const preferredIds = [67741, 67744, 67595, 75396];
  const initialCollection: Record<string | number, number> = {};
  preferredIds.forEach((pid, idx) => {
    const match = cards.find((c) => Number(c.id) === pid);
    if (match) {
      initialCollection[match.id] = idx === 1 ? 2 : 1;
    }
  });
  if (Object.keys(initialCollection).length === 0 && cards.length > 0) {
    cards.slice(0, 4).forEach((c, idx) => {
      initialCollection[c.id] = idx === 1 ? 2 : 1;
    });
  }

  const base: V5State = {
    collection: initialCollection,
    packsOpened: 1,
    xp: 120,
    coins: 120,
    streak: 1,
    puzzle: 1,
    dailyPacksLeft: MAX_DAILY_FREE_PACKS,
    bonusPacks: [],
    gamesLeft: MAX_DAILY_GAMES,
    gamesPlayed: 0,
    dailyGamesHistory: [],
    completedQuestionsToday: [],
    dailyTradedPartners: [],
    curiosUnlocked: [DEFAULT_CURIOS[0]?.id || "curio-1"],
    gallery: [],
    trophies: ["first-spark"],
    trophyTimestamps: { "first-spark": new Date().toISOString() },
    avatarArt: "/illumination-rabbit.png",
    mottoCardId: null,
    lastDate: dateIso,
    marketPurchases: { standard: 0, refined: 0, masterwork: 0 },
    curioIndex: 0,
    lang: "cs",
    scribeName: "Host skriptoria",
    seenIntro: true,
    hasSeenTutorial: true,
    lastDailyPopupDate: "",
    loupeMaxUsed: false,
    dailyGoals: {
      openedPack: false,
      playedQuest: false,
      inspectedCard: false,
      claimedDailyChest: false,
    },
    streakShields: 0,
    dailyMosaicBoostBought: false,
  };

  const preEvaluated = evaluateNewTrophies(base, cards);
  return {
    ...base,
    trophies: preEvaluated.nextTrophies,
  };
}

export function createInitialState(cards: Card[]): V5State {
  return createGuestState(cards);
}

export function advanceMosaic(
  state: V5State,
  illuminationsList: IlluminationMosaicItem[] = DEFAULT_ILLUMINATIONS
): {
  nextState: V5State;
  completedIllumination: IlluminationMosaicItem | null;
} {
  const nextPuzzle = state.puzzle + 1;
  if (nextPuzzle >= 16) {
    const activeIllum = getActiveIllumination(state.streak, illuminationsList, state.gallery);
    const nextGallery = state.gallery.includes(activeIllum.id)
      ? state.gallery
      : [...state.gallery, activeIllum.id];
    return {
      nextState: {
        ...state,
        puzzle: 0,
        gallery: nextGallery,
        xp: state.xp + (activeIllum.rewardXp || 200),
        bonusPacks: [...state.bonusPacks, activeIllum.rewardPack],
      },
      completedIllumination: activeIllum,
    };
  }
  return {
    nextState: {
      ...state,
      puzzle: nextPuzzle,
    },
    completedIllumination: null,
  };
}

export function applyDailyRollover(
  state: V5State,
  todayIso: string,
  illuminationsList: IlluminationMosaicItem[] = DEFAULT_ILLUMINATIONS
): V5State {
  const prevDays = parseLocalIsoDays(state.lastDate);
  const currDays = parseLocalIsoDays(todayIso);
  if (!prevDays || !currDays) {
    return state.lastDate === todayIso ? state : { ...state, lastDate: todayIso };
  }
  const diff = currDays - prevDays;
  // Ochrana proti posunu hodin dozadu – neresetujeme limity ani sérii
  if (diff <= 0) return state;

  let next: V5State = {
    ...state,
    dailyPacksLeft: MAX_DAILY_FREE_PACKS,
    gamesLeft: MAX_DAILY_GAMES,
    dailyGamesHistory: [],
    completedQuestionsToday: [],
    dailyTradedPartners: [],
    marketPurchases: { standard: 0, refined: 0, masterwork: 0 },
    dailyGoals: {
      openedPack: false,
      playedQuest: false,
      inspectedCard: false,
      claimedDailyChest: false,
    },
    dailyMosaicBoostBought: false,
    lastDate: todayIso,
  };

  if (diff === 1) {
    next = { ...next, streak: Math.max(1, state.streak) + 1 };
    next = advanceMosaic(next, illuminationsList).nextState;
  } else if (diff > 1) {
    if ((state.streakShields || 0) > 0) {
      next = {
        ...next,
        streak: Math.max(1, state.streak),
        streakShields: Math.max(0, (state.streakShields || 0) - 1),
      };
      next = advanceMosaic(next, illuminationsList).nextState;
    } else {
      next = { ...next, streak: 1, puzzle: 1 };
    }
  }

  return next;
}

function pickWeightedRarity(weights: Record<Rarity, number>): Rarity {
  const entries = Object.entries(weights) as [Rarity, number][];
  const total = entries.reduce((sum, [, w]) => sum + w, 0);
  let r = Math.random() * total;
  for (const [rarity, weight] of entries) {
    r -= weight;
    if (r <= 0) return rarity;
  }
  return "Common";
}

function pickCardWithRarityFallback(
  cards: Card[],
  targetRarity: Rarity,
  pickedIds: Set<string>
): Card {
  const startIdx = Math.max(0, RARITY_LADDER.indexOf(targetRarity));
  // Hledáme požadovanou raritní třídu a při prázdné kategorii plynule klesáme po žebříčku
  for (let i = startIdx; i < RARITY_LADDER.length; i++) {
    const r = RARITY_LADDER[i];
    const pool = cards.filter((c) => c.rarity === r && !pickedIds.has(String(c.id)));
    if (pool.length > 0) {
      return pool[Math.floor(Math.random() * pool.length)];
    }
  }
  const anyUnpicked = cards.filter((c) => !pickedIds.has(String(c.id)));
  const finalPool = anyUnpicked.length > 0 ? anyUnpicked : cards;
  return finalPool[Math.floor(Math.random() * finalPool.length)];
}

export function rollPackCards(
  cards: Card[],
  quality: PackQuality,
  ownedMap: Record<string | number, number>
): RolledSlot[] {
  const publishedPool = cards.filter((c) => c.status === "published" || !c.status);
  const pool = publishedPool.length > 0 ? publishedPool : cards;
  if (!pool.length) return [];
  const weights = PACK_META[quality].weights;
  const pickedIds = new Set<string>();
  const results: RolledSlot[] = [];

  for (let i = 0; i < CARDS_PER_PACK; i++) {
    let targetRarity = pickWeightedRarity(weights);
    if (i === CARDS_PER_PACK - 1 && quality === "refined" && RARITY_ORDER[targetRarity] < RARITY_ORDER.Rare) {
      targetRarity = "Rare";
    }
    if (i === CARDS_PER_PACK - 1 && quality === "masterwork" && RARITY_ORDER[targetRarity] < RARITY_ORDER.Epic) {
      targetRarity = "Epic";
    }

    const chosen = pickCardWithRarityFallback(pool, targetRarity, pickedIds);
    pickedIds.add(String(chosen.id));

    const alreadyOwned =
      (ownedMap[chosen.id] || 0) > 0 || results.some((r) => String(r.card.id) === String(chosen.id));
    results.push({
      card: chosen,
      isNew: !alreadyOwned,
      refundCoins: alreadyOwned ? DUPLICATE_COIN_REWARD[chosen.rarity] || 15 : 0,
    });
  }

  // Vzestupné pořadí vzácnosti, aby finále balíčku gradovalo
  results.sort((a, b) => RARITY_ORDER[a.card.rarity] - RARITY_ORDER[b.card.rarity]);
  return results;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function synthesizeCardQuestions(kind: "mood" | "cipher", cards: Card[], lang: Language): QuestionData[] {
  const usable = cards.filter((c) => {
    const tr = getCleanCardTranslation(c, lang);
    const place = getCardPlace(c.place, lang);
    return (
      Boolean(c.quote) &&
      c.quote.length >= 16 &&
      c.quote.length <= 155 &&
      Boolean(tr) &&
      tr !== c.quote &&
      Boolean(place) &&
      !c.place.toLowerCase().includes("unknown")
    );
  });
  const pool = shuffleArray(usable);
  const out: QuestionData[] = [];

  for (let idx = 0; idx < Math.min(4, pool.length); idx++) {
    const target = pool[idx];
    if (kind === "mood") {
      const distractors = shuffleArray(pool.filter((c) => String(c.id) !== String(target.id))).slice(0, 2);
      if (distractors.length < 2) continue;
      const correctText = getCleanCardTranslation(target, lang);
      const rawOptions: { text: string; isCorrect: boolean }[] = shuffleArray([
        { text: correctText, isCorrect: true },
        { text: getCleanCardTranslation(distractors[0], lang), isCorrect: false },
        { text: getCleanCardTranslation(distractors[1], lang), isCorrect: false },
      ]);
      const badges = ["📜", "✒️", "🕯️"];
      out.push({
        id: `dyn-mood-${target.id}`,
        card_id: String(target.id),
        game_kind: "mood",
        mode: "mood",
        title: t(lang, "Smysl latinského kolofonu", "Meaning of the Latin Colophon"),
        title_en: "Meaning of the Latin Colophon",
        intro: t(
          lang,
          "Který český překlad věrně vystihuje tento dochovaný středověký kolofon?",
          "Which English translation faithfully matches this authentic medieval colophon?"
        ),
        intro_en: "Which English translation faithfully matches this authentic medieval colophon?",
        quote: target.quote,
        options: rawOptions.map((o, i) => [badges[i % badges.length], o.text] as [string, string]),
        correct_index: rawOptions.findIndex((o) => o.isCorrect),
        explanation: t(
          lang,
          `Dochováno v rukopisu ${target.manuscript} (${target.year || "středověk"}).`,
          `Preserved in manuscript ${target.manuscript} (${target.year || "medieval period"}).`
        ),
        hint: t(
          lang,
          `Písař tvořil v místě: ${getCardPlace(target.place, lang)}.`,
          `The scribe worked in: ${getCardPlace(target.place, lang)}.`
        ),
        difficulty: "medium",
      });
    } else {
      const correctPlace = getCardPlace(target.place, lang);
      const distinctPlaces = Array.from(
        new Set(
          pool
            .map((c) => getCardPlace(c.place, lang))
            .filter((p) => p !== correctPlace && !p.toLowerCase().includes("nezn") && !p.toLowerCase().includes("unknown"))
        )
      );
      const wrongPlaces = shuffleArray(distinctPlaces).slice(0, 2);
      if (wrongPlaces.length < 2) continue;
      const rawOptions = shuffleArray([
        { text: correctPlace, isCorrect: true },
        { text: wrongPlaces[0], isCorrect: false },
        { text: wrongPlaces[1], isCorrect: false },
      ]);
      const badges = ["🏰", "⛪", "✒️"];
      out.push({
        id: `dyn-cipher-${target.id}`,
        card_id: String(target.id),
        game_kind: "cipher",
        mode: "cipher",
        title: t(lang, "Stopa k původu rukopisu", "Clue to the Manuscript's Origin"),
        title_en: "Clue to the Manuscript's Origin",
        intro: t(
          lang,
          `Ze kterého místa pochází tento záznam z roku ${target.year || "středověku"} (${target.manuscript})?`,
          `Where did this ${target.year || "medieval"} colophon originate (${target.manuscript})?`
        ),
        intro_en: `Where did this ${target.year || "medieval"} colophon originate (${target.manuscript})?`,
        quote: target.quote,
        translation_cs: getCleanCardTranslation(target, "cs"),
        translation_en: getCleanCardTranslation(target, "en"),
        options: rawOptions.map((o, i) => [badges[i % badges.length], o.text] as [string, string]),
        correct_index: rawOptions.findIndex((o) => o.isCorrect),
        explanation: t(
          lang,
          `Tento rukopis pochází z oblasti ${correctPlace} a je dnes uložen v knihovně: ${target.manuscript}.`,
          `This manuscript originated in ${correctPlace} and is today preserved in: ${target.manuscript}.`
        ),
        hint: t(
          lang,
          `Písař: ${target.scribe !== "Unknown scribe" ? target.scribe : "neznámý písař"} · Siglum: ${target.manuscript.split(",")[0]}.`,
          `Scribe: ${target.scribe} · Repository: ${target.manuscript.split(",")[0]}.`
        ),
        difficulty: "medium",
      });
    }
  }

  return out;
}

function isCustomStudioQuestion(q: QuestionData): boolean {
  const id = q.id || "";
  return (
    Boolean(id) &&
    !id.startsWith("mood-") &&
    !id.startsWith("cipher-") &&
    !id.startsWith("paleo-") &&
    !id.startsWith("script-") &&
    !id.startsWith("dyn-")
  );
}

export function buildQuestSession(
  kind: GameKind,
  cards: Card[],
  completedIds: string[],
  lang: Language,
  liveQuestions: QuestionData[] = DEFAULT_QUESTIONS
): QuestionData[] {
  const questionBank = liveQuestions.length > 0 ? liveQuestions : DEFAULT_QUESTIONS;

  if (kind === "paleo") {
    const paleoMatches = questionBank.filter(
      (q) =>
        q.is_active !== false &&
        q.game_kind === "paleo" &&
        (q.mode === "transcription" || Boolean(q.target_transcription) || Boolean(q.highlight_regions?.length))
    );
    const unseen = paleoMatches.filter((q, idx) => !completedIds.includes(q.id || `paleo-${idx}`));
    const unseenCustom = unseen.filter(isCustomStudioQuestion);
    const pool = unseenCustom.length > 0 ? unseenCustom : unseen.length > 0 ? unseen : paleoMatches;
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    if (!chosen) return questionBank.slice(0, 1);

    let mappedCardId = chosen.card_id;
    if (!mappedCardId) {
      if (chosen.id === "paleo-trans-1") mappedCardId = "67452";
      else if (chosen.id === "paleo-trans-3") mappedCardId = "75396";
      else mappedCardId = "67741";
    }
    return [{ ...chosen, card_id: mappedCardId }];
  }

  const baseMatches = questionBank.filter((q) => {
    if (q.is_active === false) return false;
    if (kind === "mood") return q.game_kind === "mood" || q.mode === "mood";
    return q.game_kind === "cipher" || q.mode === "cipher" || q.mode === "script" || q.mode === "century";
  });

  const unseen = baseMatches.filter((q, idx) => !completedIds.includes(q.id || `${kind}-${idx}`));
  const unseenCustom = shuffleArray(unseen.filter(isCustomStudioQuestion));
  const unseenDefault = shuffleArray(unseen.filter((q) => !isCustomStudioQuestion(q)));
  const seenBase = shuffleArray(baseMatches.filter((q, idx) => completedIds.includes(q.id || `${kind}-${idx}`)));
  const synthetic = synthesizeCardQuestions(kind, cards, lang);

  const combined = [...unseenCustom, ...unseenDefault, ...synthetic, ...seenBase];
  const unique: QuestionData[] = [];
  const usedIds = new Set<string>();
  for (const q of combined) {
    const key = q.id || q.quote;
    if (usedIds.has(key)) continue;
    usedIds.add(key);
    unique.push(q);
    if (unique.length >= 3) break;
  }

  return unique.length > 0 ? unique : questionBank.slice(0, 3);
}

export function evaluateNewTrophies(
  state: V5State,
  cards: Card[],
  extraContext?: { loupeMaxUsed?: boolean; gameMode?: string; accuracy?: number; packQuality?: string },
  trophiesList: TrophyItem[] = DEFAULT_TROPHIES
): { unlocked: TrophyItem[]; nextTrophies: string[]; nextTimestamps: Record<string, string>; bonusXp: number } {
  const existing = new Set(state.trophies);
  const nextTimestamps: Record<string, string> = { ...(state.trophyTimestamps || {}) };
  const unlocked: TrophyItem[] = [];
  let bonusXp = 0;

  const evalContext = {
    ...(extraContext || {}),
    nowHour: new Date().getHours(),
  };

  for (const trophy of trophiesList) {
    if (existing.has(trophy.id)) continue;
    if (evaluateTrophy(trophy, state, cards, evalContext)) {
      existing.add(trophy.id);
      nextTimestamps[trophy.id] = new Date().toISOString();
      unlocked.push(trophy);
      bonusXp += trophy.xp || 50;
    }
  }

  return {
    unlocked,
    nextTrophies: Array.from(existing),
    nextTimestamps,
    bonusXp,
  };
}

export function getMascotDialogue(state: V5State, lang: Language): { title: string; body: string } {
  const packTotal = state.dailyPacksLeft + state.bonusPacks.length;
  const allGoalsDone = state.dailyGoals.openedPack && state.dailyGoals.playedQuest && state.dailyGoals.inspectedCard;

  if (allGoalsDone && !state.dailyGoals.claimedDailyChest) {
    return {
      title: t(lang, "Denní truhla je připravená", "Daily Chest Ready"),
      body: t(
        lang,
        "Máš splněné všechny 3 denní úkoly. Otevři truhlu a vezmi si +50 🪙 a +40 XP.",
        "You finished all 3 daily goals. Open the chest to claim +50 🪙 and +40 XP."
      ),
    };
  }
  if (packTotal > 0) {
    return {
      title: t(
        lang,
        `Na stole máš ${packTotal} ${czPlural(packTotal, "balíček", "balíčky", "balíčků")}`,
        `${packTotal} ${packTotal === 1 ? "bundle" : "bundles"} waiting on your desk`
      ),
      body: t(
        lang,
        "Rozlom voskovou pečeť a podívej se, jaké kolofony dnes dorazily.",
        "Break the wax seal to reveal which medieval colophons arrived today."
      ),
    };
  }
  if (state.gamesLeft > 0) {
    return {
      title: t(
        lang,
        `Zbývá ${czPlural(state.gamesLeft, "1 denní pokus", `${state.gamesLeft} denní pokusy`, `${state.gamesLeft} denních pokusů`)}`,
        `${state.gamesLeft} daily ${state.gamesLeft === 1 ? "attempt" : "attempts"} left`
      ),
      body: t(
        lang,
        "Vyber si libovolnou aktivitu níže a vyhraj další balíček karet.",
        "Pick any activity below to earn another card bundle."
      ),
    };
  }
  const latestCurio = DEFAULT_CURIOS[state.curioIndex % DEFAULT_CURIOS.length];
  return {
    title: t(lang, "Dnes máš hotovo!", "Done for today!"),
    body: t(
      lang,
      `Kdykoli můžeš pokračovat volným tréninkem nebo prozkoumat sbírku na mapě (${getCurioTitle(latestCurio, "cs")}).`,
      `Keep practicing anytime or explore the collection map (${getCurioTitle(latestCurio, "en")}).`
    ),
  };
}

export function normalizeLatin(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/v/g, "u")
    .replace(/j/g, "i")
    .replace(/\s+/g, " ")
    .trim();
}

export function computeTranscriptionSimilarity(aRaw: string, bRaw: string): number {
  const a = normalizeLatin(aRaw);
  const b = normalizeLatin(bRaw);
  if (!a || !b) return 0;
  if (a === b) return 100;

  const m = a.length;
  const n = b.length;
  const dp: number[] = Array.from({ length: n + 1 }, (_, j) => j);

  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      if (a[i - 1] === b[j - 1]) {
        dp[j] = prev;
      } else {
        dp[j] = 1 + Math.min(prev, dp[j], dp[j - 1]);
      }
      prev = temp;
    }
  }

  const maxLen = Math.max(m, n);
  return Math.max(0, Math.round(((maxLen - dp[n]) / maxLen) * 100));
}

export function resolveAvatarSrc(
  avatarIdOrUrl: string | null | undefined,
  illuminationsList: IlluminationMosaicItem[] = DEFAULT_ILLUMINATIONS
): string {
  const raw = (avatarIdOrUrl || "").trim();
  if (!raw) return "/illumination-rabbit.png";
  if (raw.startsWith("/") || raw.startsWith("http://") || raw.startsWith("https://") || raw.startsWith("data:")) {
    return raw;
  }
  const byId = illuminationsList.find((item) => item.id === raw);
  if (byId?.source) return byId.source;
  const fallbackDefault = DEFAULT_ILLUMINATIONS.find((item) => item.id === raw);
  return fallbackDefault?.source || "/illumination-rabbit.png";
}
