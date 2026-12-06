export type GameKind = "mood" | "cipher" | "paleo";
export type GameMode = "mood" | "cipher" | "script" | "century" | "transcription";

export type HighlightRegion = {
  x: number; // 0 - 100 %
  y: number; // 0 - 100 %
  w: number; // 0 - 100 %
  h: number; // 0 - 100 %
  width?: number;
  height?: number;
  line_number?: number;
};

export type QuestionData = {
  id?: string;
  card_id?: string;
  game_kind: GameKind;
  mode?: GameMode;
  title: string;
  title_en?: string;
  intro: string;
  intro_en?: string;
  quote: string;
  translation_cs?: string;
  translation_en?: string;
  options: [string, string][]; // [emoji/označení, text]
  options_en?: [string, string][];
  correct_index: number;
  explanation?: string;
  explanation_en?: string;
  hint?: string;
  hint_en?: string;
  difficulty?: "easy" | "medium" | "expert";
  is_active?: boolean;
  highlight_regions?: HighlightRegion[];
  target_transcription?: string;
  accepted_variants?: string[];
};

export function getQuestionTitle(q: QuestionData, lang?: "cs" | "en"): string {
  if (lang === "en" && q.title_en) return q.title_en;
  return q.title;
}

export function getQuestionIntro(q: QuestionData, lang?: "cs" | "en"): string {
  if (lang === "en" && q.intro_en) return q.intro_en;
  return q.intro;
}

export function getQuestionTranslation(q: QuestionData, lang?: "cs" | "en"): string | undefined {
  if (lang === "en") return q.translation_en || q.translation_cs;
  return q.translation_cs;
}

export function getQuestionOptions(q: QuestionData, lang?: "cs" | "en"): [string, string][] {
  if (lang === "en" && q.options_en && q.options_en.length === q.options.length) {
    return q.options_en;
  }
  return q.options;
}

export function getQuestionExplanation(q: QuestionData, lang?: "cs" | "en"): string | undefined {
  if (lang === "en" && q.explanation_en) return q.explanation_en;
  return q.explanation;
}

export function getQuestionHint(q: QuestionData, lang?: "cs" | "en"): string | undefined {
  if (lang === "en" && q.hint_en) return q.hint_en;
  return q.hint;
}

export const DEFAULT_QUESTIONS: QuestionData[] = [
  // ==========================================
  // 1. NÁLADA PÍSAŘE (Scribe's Mood) - 4 možnosti
  // ==========================================
  {
    id: "mood-1",
    game_kind: "mood",
    mode: "mood",
    title: "Písařský povzdech",
    title_en: "Scribe's Sigh",
    intro: "Jakou emoci vyjadřuje písař, který v kolofonu míchá latinu se staročeským veršem?",
    intro_en: "What emotion is expressed by the scribe who blends Latin with Old Czech verse in the colophon?",
    quote: "Scriptor iam cessa naposledy pójdeš do lesa.",
    translation_cs: "Písaři, už přestaň, naposledy půjdeš do lesa.",
    translation_en: "Scribe, desist now, for the last time you shall go to the woods.",
    options: [
      ["🌲", "Vyčerpaný a toužící po svobodě v přírodě"],
      ["⚔️", "Připravený k ozbrojenému boji proti nepřátelům"],
      ["📚", "Dychtivý ihned začít opisovat další kodex"],
      ["💰", "Požadující okamžité navýšení písařské mzdy"],
    ],
    options_en: [
      ["🌲", "Exhausted and yearning for freedom outdoors in nature"],
      ["⚔️", "Ready for armed combat against enemies"],
      ["📚", "Eager to immediately start copying another codex"],
      ["💰", "Demanding an immediate pay raise for copying"],
    ],
    correct_index: 0,
    explanation: "Fráze 'pójdeš do lesa' je staročeský idiom pro konec vyčerpávající práce a únik od ztuhlých prstů a bolavých zad do volného prostoru mimo klášterní skriptorium.",
    explanation_en: "The Old Czech idiom 'pójdeš do lesa' (you shall go to the woods) signifies the relief of finishing exhausting labor and escaping stiff fingers and aching backs into the open air beyond monastic walls.",
    hint: "Soustřeďte se na touhu odložit psací brk po měsících sezení v chladu.",
    hint_en: "Focus on the desire to put down the quill after months of sitting in the cold scriptorium.",
    difficulty: "easy",
  },
  {
    id: "mood-2",
    game_kind: "mood",
    mode: "mood",
    title: "Děkovná úleva",
    title_en: "Grateful Relief",
    intro: "Co vyjadřuje písař těmito úsečnými slovy na samém konci rukopisu?",
    intro_en: "What does the scribe express with these concise words at the very end of the manuscript?",
    quote: "Laus trino et uno. Finito libro, sit laus et gloria Christo.",
    translation_cs: "Chvála Trojjedinému. Kniha je dokončena, buď chvála a sláva Kristu.",
    translation_en: "Praise to the Three and One. With the book finished, let praise and glory be to Christ.",
    options: [
      ["🙏", "Hlubokou zbožnou úlevu a vděčnost za dokončení díla"],
      ["😩", "Stížnost na zkažený inkoust a křivě seříznutý brk"],
      ["⚖️", "Kritiku teologických chyb v předloze"],
      ["🍷", "Žádost o džbán moravského vína"],
    ],
    options_en: [
      ["🙏", "Deep pious relief and gratitude for completing the work"],
      ["😩", "A complaint about spoiled ink and a blunt quill"],
      ["⚖️", "Criticism of theological errors in the source copy"],
      ["🍷", "A request for a jug of Moravian wine"],
    ],
    correct_index: 0,
    explanation: "'Laus trino et uno' je nejčastější děkovná formule středověkých písařů Bohu za to, že jim dal zdraví a sílu dokončit náročný opis bez oslepnutí.",
    explanation_en: "'Laus trino et uno' is the most iconic medieval thanksgiving formula to God for granting health and sight to finish a demanding copy without going blind.",
    hint: "Písař vzdává chválu Nejsvětější Trojici za zdárný konec úkolu.",
    hint_en: "The scribe gives thanks to the Holy Trinity for the safe completion of the task.",
    difficulty: "easy",
  },
  {
    id: "mood-3",
    game_kind: "mood",
    mode: "mood",
    title: "Písařská žízeň",
    title_en: "Scribe's Thirst",
    intro: "Jaký tón volí písař v tomto slavném latinském rýmovaném povzdechu?",
    intro_en: "What tone does the scribe adopt in this famous Latin rhyming sigh?",
    quote: "Explicit hoc totum, pro christo da michi potum.",
    translation_cs: "Zde je to celé u konce, pro Krista, dej mi napít!",
    translation_en: "All is finished here; for Christ's sake give me a drink!",
    options: [
      ["🍷", "Odlehčený a žíznivý – žádá osvěžující nápoj za odvedenou dřinu"],
      ["📜", "Přísně úřední záznam pro biskupa"],
      ["😤", "Rozzuřený na čtenáře, který nevrátil předchozí svazek"],
      ["🕊️", "Zbožné rozjímání o věčném životě"],
    ],
    options_en: [
      ["🍷", "Lighthearted and parched – requesting a refreshing drink for hard labor"],
      ["📜", "A strict official record for the bishop"],
      ["😤", "Enraged at a reader who failed to return a previous volume"],
      ["🕊️", "A pious meditation on eternal life"],
    ],
    correct_index: 0,
    explanation: "Verš 'pro Christo da mihi potum' byl mezi univerzitními a klášterními písaři velmi oblíbený – po týdnech v prašném skriptoriu žádali mecenáše o pivo či víno.",
    explanation_en: "The verse 'pro Christo da mihi potum' was immensely popular among university and monastic scribes – requesting beer or wine from patrons after weeks in the dusty scriptorium.",
    hint: "Slovo 'potum' v latině znamená nápoj.",
    hint_en: "The word 'potum' in Latin means a drink or beverage.",
    difficulty: "easy",
  },
  {
    id: "mood-4",
    game_kind: "mood",
    mode: "mood",
    title: "Kletba na zloděje",
    title_en: "Curse upon Book Thieves",
    intro: "Jakou emoci vložil písař do této závěrečné klauzule kodexu?",
    intro_en: "What sentiment did the scribe embed into this concluding manuscript clause?",
    quote: "Quisquis hunc librum rapuerit, anathema sit in die iudicii.",
    translation_cs: "Kdokoliv by tuto knihu uloupil, budiž proklet v den soudný.",
    translation_en: "Whoever steals this book, let him be accursed on the Day of Judgement.",
    options: [
      ["⚡", "Hrozivý hněv a nekompromisní ochranu knihy před zcizením"],
      ["😌", "Poklidné loučení se čtenářem"],
      ["🤝", "Nabídku k výhodnému odkoupení svazku"],
      ["😢", "Lítost nad ztraceným přítelem"],
    ],
    options_en: [
      ["⚡", "Fierce wrath and uncompromising defense of the codex against theft"],
      ["😌", "A peaceful farewell to the reader"],
      ["🤝", "An offer to sell the volume at a discount"],
      ["😢", "Sorrow over a lost friend"],
    ],
    correct_index: 0,
    explanation: "Kletby na zloděje knih (anathema) byly ve středověku běžnou ochranou drahocenných kodexů před krádeží. Knihy měly hodnotu celých vesnic.",
    explanation_en: "Book curses (anathema) were standard medieval protection for precious codices against theft, as a single manuscript could be worth an entire village.",
    hint: "Slovo 'anathema' znamená církevní kletbu a vyloučení.",
    hint_en: "The word 'anathema' signifies ecclesiastical curse and excommunication.",
    difficulty: "easy",
  },

  // ==========================================
  // 2. ROZLUŠTI ŠIFRU (Crack the Cipher) - Ověřené lokální zálohy
  // ==========================================
  {
    id: "cipher-2",
    game_kind: "cipher",
    title: "Rýmovaný rýp",
    title_en: "Rhyming Quip",
    intro: "Doplňte chybějící slovo ve známé dvojjazyčné písařské formuli:",
    intro_en: "Fill in the missing word in this famous bilingual scribal formula:",
    quote: "Scriptor iam cessa, naposledy pójdeš do [...]!",
    options: [
      ["lesa", "Rýmuje se se slovem cessa"],
      ["města", "Za nákupem nového pergamenu"],
      ["hospody", "Za pohárem piva či vína"],
    ],
    options_en: [
      ["lesa", "Rhymes with the Latin word 'cessa' (woods)"],
      ["města", "To purchase new parchment (town)"],
      ["hospody", "To enjoy a tankard of beer or wine (tavern)"],
    ],
    correct_index: 0,
    explanation: "Český písař geniálně zrýmoval latinské imperativum 'cessa' (přestaň) s českým slovem 'lesa'.",
    explanation_en: "A Bohemian scribe ingeniously rhymed the Latin imperative 'cessa' (cease) with the Old Czech word 'lesa' (to the woods).",
    hint: "Sledujte koncovku slova 'cessa'.",
    hint_en: "Pay attention to the ending of the word 'cessa'.",
    difficulty: "easy",
  },
  {
    id: "cipher-4",
    game_kind: "cipher",
    title: "Závěrečná formule kodexu",
    title_en: "Concluding Formula of the Codex",
    intro: "Které latinské slovo tradičně označuje dokončení knihy v kolofonu?",
    intro_en: "Which Latin word traditionally denotes the completion of a book in a colophon?",
    quote: "Petrarce laureati de secreto conflictu curarum suarum liber tercius et ultimus feliciter [...]",
    options: [
      ["explicit", "Kniha se rozvinula / končí"],
      ["incipit", "Zde začíná text"],
      ["requiescit", "Odpočívá v pokoji"],
    ],
    options_en: [
      ["explicit", "The book has unfolded / finishes here"],
      ["incipit", "Here begins the text"],
      ["requiescit", "Rests in peace"],
    ],
    correct_index: 0,
    explanation: "'Explicit' (zkratka z explicitus est liber – kniha je rozvinuta) je standardní středověké označení konce textu, protiklad slova 'incipit'.",
    explanation_en: "'Explicit' (short for explicitus est liber – the book is unrolled/finished) is the standard medieval closing formula, the counterpart to 'incipit'.",
    hint: "Opak slova 'incipit'.",
    hint_en: "The opposite of the word 'incipit'.",
    difficulty: "medium",
  },
];
