import { CURATED_MOOD_QUESTIONS } from "./moodQuestions";

export { CURATED_MOOD_QUESTIONS };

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

export const DEFAULT_CIPHER_QUESTIONS: QuestionData[] = [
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

export const DEFAULT_QUESTIONS: QuestionData[] = [
  ...CURATED_MOOD_QUESTIONS,
  ...DEFAULT_CIPHER_QUESTIONS,
];
