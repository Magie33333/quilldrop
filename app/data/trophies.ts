import { levelForXp } from "../levels";

export type TrophyDifficulty = "easy" | "medium" | "hard" | "impossible";

export interface TrophyCategoryItem {
  id: string;
  label_cs: string;
  label_en: string;
  icon: string;
  image_url?: string;
  description_cs?: string;
  description_en?: string;
}

export type TrophyConditionType =
  | "collection_count"       // Celkový počet unikátních karet ve sbírce
  | "collection_percent"     // Procentuální podíl vlastněných publikovaných karet (dynamicky se škáluje)
  | "specific_card"          // Vlastnictví konkrétního rukopisu / karty (dle UUID nebo ID)
  | "rarity_owned"           // Vlastnictví alespoň 1 karty dané rarity
  | "rarity_count"           // Počet karet dané rarity
  | "packs_opened"           // Celkový počet otevřených balíčků
  | "pack_quality_opened"    // Otevření balíčku konkrétní kvality (standard, refined, masterwork)
  | "games_played"           // Celkový počet splněných miniher
  | "game_mode_played"       // Počet splněných miniher konkrétního typu (mood, cipher, paleo)
  | "transcription_accuracy" // Dosažení přesnosti přepisu (např. 100 %)
  | "streak_days"            // Délka denního bádání / streak (dny)
  | "mosaic_pieces"          // Počet složených dílků iluminace / mozaiky (16 dílků)
  | "gallery_count"          // Počet dokončených 16dílných děl v galerii
  | "player_level"           // Úroveň hráče
  | "player_xp"              // Celkový počet získaných XP
  | "player_coins"           // Množství zlaťáků v pokladnici
  | "gift_sent"              // Počet darovaných / vyměněných karet
  | "loupe_zoom"             // Použití paleografické lupy na 1000 %
  | "night_scribe"           // Noční bádání (mezi 22:00 a 04:00)
  | "scriptorium_place"      // Karta z konkrétního skriptoria / města
  | "multiple_places"        // Kodexy z několika různých měst / skriptorií
  | "century_span"           // Kodexy z několika různých staletí
  | "curio_unlocked"         // Přečtení / odemčení kuriozit či glos
  | "cipher"                 // Vlastnictví kolofonu se šifrou či kryptogramem
  | "initial"                // Vlastnictví kolofonu s grafickým prvkem / iniciálou
  | "verse"                  // Vlastnictví veršovaného kolofonu
  | "thematic_set"           // Počet karet splňujících tematický motiv kolofonu (dynamicky se rozšiřuje)
  | "stat_counter"           // Trvalý herní čítač (např. noHintStreak, dailyChestsClaimed, allDupPacks...)
  | "max_duplicates"         // Nejvyšší počet kopií jedné karty ve sbírce
  | "has_motto"              // Nastavené osobní motto písaře na profilu
  | "custom";                // Vlastní podmínka nebo tajný kód

export interface TrophyCondition {
  id?: string;
  type: TrophyConditionType;
  operator?: ">=" | "<=" | "==" | "includes";
  value?: string | number;
  target?: string;
}

export interface TrophyItem {
  id: string;
  title: string;
  title_en: string;
  text: string;
  text_en: string;
  xp: number;
  coins?: number;
  initial: string;
  image_url?: string;
  difficulty: TrophyDifficulty;
  category: string;
  secret?: boolean;
  conditions?: TrophyCondition[];
  // Zpětná kompatibilita
  requirement_type?: string;
  requirement_value?: number | string;
}

export const TROPHY_DIFFICULTY_META: Record<
  TrophyDifficulty,
  { label_cs: string; label_en: string; color: string; border: string; bg: string; defaultXp: number }
> = {
  easy: {
    label_cs: "Lehká",
    label_en: "Easy",
    color: "#236B42",
    border: "#56AC7A",
    bg: "#E9F5EE",
    defaultXp: 50,
  },
  medium: {
    label_cs: "Střední",
    label_en: "Medium",
    color: "#9B6408",
    border: "#E0AE46",
    bg: "#FDF4DE",
    defaultXp: 120,
  },
  hard: {
    label_cs: "Těžká",
    label_en: "Hard",
    color: "#A62619",
    border: "#DE7064",
    bg: "#FCECEA",
    defaultXp: 230,
  },
  impossible: {
    label_cs: "Mistrovská",
    label_en: "Masterpiece",
    color: "#62298A",
    border: "#AC74CF",
    bg: "#F4EBF9",
    defaultXp: 480,
  },
};

export const DEFAULT_TROPHY_CATEGORIES: TrophyCategoryItem[] = [
  {
    id: "collection",
    label_cs: "Sběratelství",
    label_en: "Collection",
    icon: "📚",
    image_url: "/v5/trophy-cat-collection.jpg",
    description_cs: "Získávání karet, růst sbírky, vzácnosti a staročeské prameny",
    description_en: "Collecting cards, growing your codex, rarities, and vernacular gems",
  },
  {
    id: "study",
    label_cs: "Bádání & série",
    label_en: "Study & Streaks",
    icon: "🕯️",
    image_url: "/v5/trophy-cat-study.jpg",
    description_cs: "Denní série, skládání 4×4 iluminací, truhly a denní kvízy",
    description_en: "Daily streaks, 4×4 illuminations, daily chests, and curio quizzes",
  },
  {
    id: "palaeography",
    label_cs: "Paleografie & výzvy",
    label_en: "Palaeography & Trials",
    icon: "🔍",
    image_url: "/v5/trophy-cat-paleo.jpg",
    description_cs: "Nálada písaře, šifry, přepisy pod 10× lupou a série bez nápovědy",
    description_en: "Scribe's mood, ciphers, 10× loupe transcriptions, and hintless streaks",
  },
  {
    id: "community",
    label_cs: "Cech & putování",
    label_en: "Guild & Travels",
    icon: "🤝",
    image_url: "/v5/trophy-cat-community.jpg",
    description_cs: "Směny, dary kolegům, ekonomika a skriptoria napříč Evropou",
    description_en: "Trades, gifts, coin treasury, and scriptoria across Europe",
  },
  {
    id: "secrets",
    label_cs: "Tajemství & řemeslo",
    label_en: "Secrets & Craft",
    icon: "🗝️",
    image_url: "/v5/trophy-cat-secrets.jpg",
    description_cs: "Šifry, iniciály, verše a skryté časové i herní rituály",
    description_en: "Ciphers, initials, verse colophons, and hidden scribal rituals",
  },
  {
    id: "humor",
    label_cs: "Kuriozity & šprýmy",
    label_en: "Humor & Quirks",
    icon: "🐇",
    image_url: "/v5/trophy-cat-humor.jpg",
    description_cs: "Vtipné kolofony, stížnosti na zimu i žízeň a úsměvné situace ze hry",
    description_en: "Witty colophons, complaints of thirst or fatigue, and funny mishaps",
  },
];

export interface TrophyConditionMetaItem {
  label_cs: string;
  label_en: string;
  icon: string;
  description_cs: string;
  has_operator?: boolean;
  has_target?: boolean;
  target_label_cs?: string;
  target_options?: { value: string; label_cs: string }[];
  has_value?: boolean;
  value_label_cs?: string;
  value_type?: "number" | "select" | "text" | "none";
  unit_cs?: string;
  default_target?: string;
  default_value?: string | number;
}

export const TROPHY_OPERATOR_OPTIONS: { value: ">=" | "=="; label_cs: string; label_short: string }[] = [
  { value: ">=", label_cs: "Alespoň (≥)", label_short: "≥" },
  { value: "==", label_cs: "Přesně (=)", label_short: "=" },
];

export const TROPHY_CONDITION_META: Record<TrophyConditionType, TrophyConditionMetaItem> = {
  collection_count: {
    label_cs: "Celkový počet karet ve sbírce",
    label_en: "Cards in Collection",
    icon: "📜",
    description_cs: "Celkový počet unikátních kolofonů/karet ve sbírce hráče",
    has_operator: false,
    has_target: false,
    has_value: true,
    value_label_cs: "Počet karet",
    value_type: "number",
    unit_cs: "karet",
    default_value: 10,
  },
  collection_percent: {
    label_cs: "Procento objevených karet katalogu",
    label_en: "Collection Completion %",
    icon: "📈",
    description_cs: "Procento vlastněných publikovaných karet (automaticky roste při přidání nových kolofonů)",
    has_operator: false,
    has_target: false,
    has_value: true,
    value_label_cs: "Procenta katalogu",
    value_type: "number",
    unit_cs: "%",
    default_value: 25,
  },
  specific_card: {
    label_cs: "Vlastnictví konkrétního rukopisu",
    label_en: "Own Specific Manuscript",
    icon: "🎴",
    description_cs: "Vlastnictví konkrétní karty (dle ID, signatury či názvu)",
    has_operator: false,
    has_target: true,
    target_label_cs: "Signatura / Název / ID",
    has_value: false,
    value_type: "none",
  },
  rarity_owned: {
    label_cs: "Vlastnictví karty o dané raritě",
    label_en: "Own Card of Rarity",
    icon: "⭐",
    description_cs: "Hráč musí vlastnit alespoň 1 kartu dané nebo vyšší rarity",
    has_operator: false,
    has_target: true,
    target_label_cs: "Požadovaná rarita (nebo vyšší)",
    target_options: [
      { value: "Unique", label_cs: "Unikátní (Unique)" },
      { value: "Legendary", label_cs: "Legendární (Legendary) a vyšší" },
      { value: "Epic", label_cs: "Epická (Epic) a vyšší" },
      { value: "Rare", label_cs: "Vzácná (Rare) a vyšší" },
      { value: "Uncommon", label_cs: "Neobyčejná (Uncommon) a vyšší" },
    ],
    default_target: "Rare",
    has_value: false,
    value_type: "none",
  },
  rarity_count: {
    label_cs: "Počet karet určité rarity",
    label_en: "Count of Rarity Cards",
    icon: "✨",
    description_cs: "Hráč musí mít ve sbírce stanovený počet karet zvolené rarity (či jejich kombinace)",
    has_operator: false,
    has_target: true,
    target_label_cs: "Které rarity?",
    target_options: [
      { value: "LegendaryOrUnique", label_cs: "Legendární nebo Unikátní" },
      { value: "EpicOrHigher", label_cs: "Epická a vyšší (Epic, Legendary, Unique)" },
      { value: "RareOrHigher", label_cs: "Vzácná a vyšší (Rare+)" },
      { value: "Unique", label_cs: "Pouze Unikátní (Unique)" },
      { value: "Legendary", label_cs: "Pouze Legendární (Legendary)" },
      { value: "Epic", label_cs: "Pouze Epická (Epic)" },
      { value: "Rare", label_cs: "Pouze Vzácná (Rare)" },
      { value: "Uncommon", label_cs: "Pouze Neobyčejná (Uncommon)" },
      { value: "Common", label_cs: "Pouze Běžná (Common)" },
    ],
    default_target: "EpicOrHigher",
    has_value: true,
    value_label_cs: "Počet karet",
    value_type: "number",
    unit_cs: "karet",
    default_value: 5,
  },
  packs_opened: {
    label_cs: "Celkový počet otevřených balíčků",
    label_en: "Total Packs Opened",
    icon: "📦",
    description_cs: "Celkový počet balíčků, které hráč otevřel ve skriptoriu",
    has_operator: false,
    has_target: false,
    has_value: true,
    value_label_cs: "Počet balíčků",
    value_type: "number",
    unit_cs: "balíčků",
    default_value: 10,
  },
  pack_quality_opened: {
    label_cs: "Otevření balíčku specifické kvality",
    label_en: "Opened Pack Quality",
    icon: "👑",
    description_cs: "Počet otevřených balíčků dané kvality",
    has_operator: false,
    has_target: true,
    target_label_cs: "Typ balíčku",
    target_options: [
      { value: "standard", label_cs: "Písařská složka (standard)" },
      { value: "refined", label_cs: "Učencův svazek (refined)" },
      { value: "masterwork", label_cs: "Královský kodex (masterwork)" },
    ],
    default_target: "masterwork",
    has_value: true,
    value_label_cs: "Počet balíčků",
    value_type: "number",
    unit_cs: "ks",
    default_value: 2,
  },
  games_played: {
    label_cs: "Počet splněných miniher celkem",
    label_en: "Total Minigames Solved",
    icon: "🎮",
    description_cs: "Celkový počet odehraných výzev napříč disciplínami",
    has_operator: false,
    has_target: false,
    has_value: true,
    value_label_cs: "Počet miniher",
    value_type: "number",
    unit_cs: "miniher",
    default_value: 5,
  },
  game_mode_played: {
    label_cs: "Výhry v konkrétní disciplíně",
    label_en: "Wins by Challenge Mode",
    icon: "✍️",
    description_cs: "Počet úspěšně dokončených výzev dané disciplíny",
    has_operator: false,
    has_target: true,
    target_label_cs: "Která disciplína?",
    target_options: [
      { value: "mood", label_cs: "Nálada písaře" },
      { value: "cipher", label_cs: "Šifry a písmo" },
      { value: "paleo", label_cs: "Paleografická lupa (přepis)" },
    ],
    default_target: "paleo",
    has_value: true,
    value_label_cs: "Počet výher",
    value_type: "number",
    unit_cs: "výher",
    default_value: 5,
  },
  transcription_accuracy: {
    label_cs: "Přesnost přepisu (např. 100 %)",
    label_en: "Transcription Accuracy",
    icon: "🎯",
    description_cs: "Dosažení dokonalé nebo vysoké přesnosti při transkripci",
    has_operator: true,
    has_target: false,
    has_value: true,
    value_label_cs: "Minimální přesnost",
    value_type: "number",
    unit_cs: "%",
    default_value: 100,
  },
  streak_days: {
    label_cs: "Délka denní série (streak)",
    label_en: "Daily Study Streak",
    icon: "🕯️",
    description_cs: "Počet po sobě jdoucích dní každodenní návštěvy skriptoria",
    has_operator: false,
    has_target: false,
    has_value: true,
    value_label_cs: "Počet dní",
    value_type: "number",
    unit_cs: "dní",
    default_value: 7,
  },
  mosaic_pieces: {
    label_cs: "Dokončené dílky mozaiky",
    label_en: "Mosaic Pieces Completed",
    icon: "🧩",
    description_cs: "Počet složených dílků iluminované mozaiky (16 = hotový obraz)",
    has_operator: false,
    has_target: false,
    has_value: true,
    value_label_cs: "Počet dílků (max 16)",
    value_type: "number",
    unit_cs: "dílků",
    default_value: 16,
  },
  gallery_count: {
    label_cs: "Složená mistrovská díla v galerii",
    label_en: "Completed Masterpieces in Gallery",
    icon: "🎨",
    description_cs: "Počet kompletně dokončených 16dílných iluminací v galerii",
    has_operator: false,
    has_target: false,
    has_value: true,
    value_label_cs: "Počet děl",
    value_type: "number",
    unit_cs: "děl",
    default_value: 2,
  },
  player_level: {
    label_cs: "Dosažená úroveň hráče (Level)",
    label_en: "Player Level Reached",
    icon: "🌟",
    description_cs: "Minimální dosažená úroveň písaře",
    has_operator: false,
    has_target: false,
    has_value: true,
    value_label_cs: "Úroveň (Level)",
    value_type: "number",
    unit_cs: "Level",
    default_value: 10,
  },
  player_xp: {
    label_cs: "Celkový počet získaných XP",
    label_en: "Total XP Earned",
    icon: "⚡",
    description_cs: "Hráč dosáhl stanovené hodnoty zkušeností",
    has_operator: false,
    has_target: false,
    has_value: true,
    value_label_cs: "Počet zkušeností (XP)",
    value_type: "number",
    unit_cs: "XP",
    default_value: 500,
  },
  player_coins: {
    label_cs: "Množství zlaťáků v pokladnici",
    label_en: "Gold Coins Balance",
    icon: "💰",
    description_cs: "Zůstatek zlaťáků v písařské truhlici",
    has_operator: true,
    has_target: false,
    has_value: true,
    value_label_cs: "Počet zlaťáků",
    value_type: "number",
    unit_cs: "zlaťáků",
    default_value: 500,
  },
  gift_sent: {
    label_cs: "Darování či výměna karet",
    label_en: "Gift or Trade Completed",
    icon: "🤝",
    description_cs: "Celkový počet odeslaných/přijatých darů a směn v cechu",
    has_operator: false,
    has_target: false,
    has_value: true,
    value_label_cs: "Počet darů / směn",
    value_type: "number",
    unit_cs: "směn",
    default_value: 1,
  },
  loupe_zoom: {
    label_cs: "Použití paleografické lupy na 10×",
    label_en: "Use Loupe at 10× Zoom",
    icon: "🔎",
    description_cs: "Přiblížení paleografické lupy na maximum",
    has_operator: false,
    has_target: false,
    has_value: false,
    value_type: "none",
  },
  night_scribe: {
    label_cs: "Noční bádání (mezi 22:00 a 04:00)",
    label_en: "Night Scribe (22:00–04:00)",
    icon: "🌙",
    description_cs: "Návštěva a akce ve skriptoriu v nočních hodinách",
    has_operator: false,
    has_target: false,
    has_value: false,
    value_type: "none",
  },
  scriptorium_place: {
    label_cs: "Kodexy z konkrétního města / kláštera",
    label_en: "Manuscript from Scriptorium",
    icon: "🏛️",
    description_cs: "Počet kodexů pocházejících ze zadaného města či skriptoria",
    has_operator: false,
    has_target: true,
    target_label_cs: "Město / skriptorium",
    target_options: [
      { value: "praha", label_cs: "Praha (Klementinum / NK ČR / Karlov)" },
      { value: "vyssi-brod", label_cs: "Vyšší Brod (Cisterciáci)" },
      { value: "olomouc", label_cs: "Olomouc" },
      { value: "roudnice", label_cs: "Roudnice nad Labem" },
      { value: "krakov", label_cs: "Krakov" },
      { value: "bologna", label_cs: "Bologna" },
    ],
    default_target: "praha",
    has_value: true,
    value_label_cs: "Počet kodexů",
    value_type: "number",
    unit_cs: "kodexů",
    default_value: 5,
  },
  multiple_places: {
    label_cs: "Kodexy z různých míst vzniku",
    label_en: "Codices from Distinct Places",
    icon: "🗺️",
    description_cs: "Počet odlišných známých míst původu vlastněných karet",
    has_operator: false,
    has_target: false,
    has_value: true,
    value_label_cs: "Počet různých míst",
    value_type: "number",
    unit_cs: "míst",
    default_value: 4,
  },
  century_span: {
    label_cs: "Karty z různých staletí",
    label_en: "Codices Spanning Centuries",
    icon: "⏳",
    description_cs: "Počet odlišných historických staletí zastoupených ve sbírce",
    has_operator: false,
    has_target: false,
    has_value: true,
    value_label_cs: "Počet staletí",
    value_type: "number",
    unit_cs: "staletí",
    default_value: 3,
  },
  curio_unlocked: {
    label_cs: "Přečtené zajímavosti dne",
    label_en: "Daily Curios Read",
    icon: "📖",
    description_cs: "Počet odemčených zajímavostí dne",
    has_operator: false,
    has_target: false,
    has_value: true,
    value_label_cs: "Počet zajímavostí",
    value_type: "number",
    unit_cs: "zajímavostí",
    default_value: 10,
  },
  cipher: {
    label_cs: "Kolofony se šifrou nebo kryptogramem",
    label_en: "Colophons with Cipher",
    icon: "🗝️",
    description_cs: "Vlastnictví kolofonů obsahujících šifru nebo slovní hříčku",
    has_operator: false,
    has_target: false,
    has_value: true,
    value_label_cs: "Počet šifrovaných kolofonů",
    value_type: "number",
    unit_cs: "kolofonů",
    default_value: 2,
  },
  initial: {
    label_cs: "Kolofony s iniciálou nebo grafickým prvkem",
    label_en: "Colophon with Graphic Element / Colour",
    icon: "🎨",
    description_cs: "Počet vlastněných kolofonů s rubrikací, iniciálou či grafickým prvkem",
    has_operator: false,
    has_target: false,
    has_value: true,
    value_label_cs: "Počet karet",
    value_type: "number",
    unit_cs: "karet",
    default_value: 3,
  },
  verse: {
    label_cs: "Veršovaný či rýmovaný kolofon",
    label_en: "Rhymed Colophon",
    icon: "🎶",
    description_cs: "Vlastnictví veršovaného nebo rýmovaného kolofonu",
    has_operator: false,
    has_target: false,
    has_value: true,
    value_label_cs: "Počet karet",
    value_type: "number",
    unit_cs: "karet",
    default_value: 1,
  },
  thematic_set: {
    label_cs: "Tematický motiv v kolofonech",
    label_en: "Thematic Colophon Motif",
    icon: "🎭",
    description_cs: "Dynamicky vyhledává vlastněné kolofony podle tématu (víno, kletby, láska, únava, čeština, Itálie…)",
    has_operator: false,
    has_target: true,
    target_label_cs: "Téma kolofonu",
    target_options: [
      { value: "wine", label_cs: "Víno, pivo a žízeň" },
      { value: "curse", label_cs: "Kletby na zloděje a šibenice" },
      { value: "love", label_cs: "Láska, dívky a polibky" },
      { value: "burnout", label_cs: "Únava, bolavé ruce a stížnosti" },
      { value: "czech", label_cs: "Staročeské formule a Čechy" },
      { value: "italy", label_cs: "Italská skriptoria" },
      { value: "onion", label_cs: "Cibule, mazanec nebo Kříž z Telče" },
    ],
    default_target: "wine",
    has_value: true,
    value_label_cs: "Počet karet",
    value_type: "number",
    unit_cs: "karet",
    default_value: 2,
  },
  stat_counter: {
    label_cs: "Trvalý herní čítač (V5Stats)",
    label_en: "Persistent Stat Counter",
    icon: "📊",
    description_cs: "Hodnota trvalého počitadla ze stavu hráče (např. noHintStreak, duplicatesSold)",
    has_operator: false,
    has_target: true,
    target_label_cs: "Klíč čítače",
    has_value: true,
    value_label_cs: "Cílová hodnota",
    value_type: "number",
    unit_cs: "",
    default_value: 1,
  },
  max_duplicates: {
    label_cs: "Nejvíce kopií jediné karty",
    label_en: "Max Copies of One Card",
    icon: "🃏",
    description_cs: "Počet kopií téže karty ve sbírce hráče",
    has_operator: false,
    has_target: false,
    has_value: true,
    value_label_cs: "Počet kopií",
    value_type: "number",
    unit_cs: "×",
    default_value: 5,
  },
  has_motto: {
    label_cs: "Nastavené motto písaře",
    label_en: "Scribe's Motto Set",
    icon: "🖋️",
    description_cs: "Hráč má na profilu připnutý vybraný kolofon jako osobní heslo",
    has_operator: false,
    has_target: false,
    has_value: false,
    value_type: "none",
  },
  custom: {
    label_cs: "Vlastní / Speciální podmínka",
    label_en: "Custom / Special Requirement",
    icon: "⚙️",
    description_cs: "Ručně zadaný klíč nebo ID trofeje",
    has_target: true,
    target_label_cs: "Identifikátor / Klíč",
    has_value: true,
    value_label_cs: "Hodnota",
    value_type: "text",
  },
};

export function formatConditionHuman(cond: TrophyCondition): string {
  if (!cond || !cond.type) return "Nespecifikovaná podmínka";
  const meta = TROPHY_CONDITION_META[cond.type] || TROPHY_CONDITION_META.custom;
  const val = cond.value !== undefined && cond.value !== "" ? cond.value : (meta.default_value ?? 1);
  const target = cond.target || meta.default_target || "";
  const op = cond.operator || ">=";
  const opWord = op === "==" ? "přesně" : "alespoň";

  switch (cond.type) {
    case "collection_count":
      return `Vlastnit ${opWord} ${val} unikátních kolofonů ve sbírce`;
    case "collection_percent":
      return `Objevit ${opWord} ${val} % všech publikovaných kolofonů`;
    case "specific_card":
      return `Vlastnit konkrétní rukopis: „${target || val}“`;
    case "rarity_owned": {
      const rLabel = meta.target_options?.find((o) => o.value === target)?.label_cs || target || "Rare";
      return `Vlastnit alespoň 1 kartu rarity: ${rLabel}`;
    }
    case "rarity_count": {
      const rLabel = meta.target_options?.find((o) => o.value === target)?.label_cs || target || "vybrané rarity";
      return `Vlastnit ${opWord} ${val} karet rarity: ${rLabel}`;
    }
    case "packs_opened":
      return `Otevřít ${opWord} ${val} balíčků ve skriptoriu`;
    case "pack_quality_opened": {
      const qLabel = meta.target_options?.find((o) => o.value === target)?.label_cs || target;
      return `Otevřít ${opWord} ${val}× ${qLabel}`;
    }
    case "games_played":
      return `Splnit ${opWord} ${val} písařských výzev`;
    case "game_mode_played": {
      const mLabel = meta.target_options?.find((o) => o.value === target)?.label_cs || target;
      return `Vyhrát ${opWord} ${val}× výzvu: ${mLabel}`;
    }
    case "transcription_accuracy":
      return `Dosáhnout ${opWord} ${val} % přesnosti v transkripci`;
    case "streak_days":
      return `Udržet denní sérii alespoň ${val} dní`;
    case "mosaic_pieces":
      return `Složit ${opWord} ${val} dílků 4×4 iluminace`;
    case "gallery_count":
      return `Dokončit ${opWord} ${val} celých iluminací v galerii`;
    case "player_level":
      return `Dosáhnout úrovně ${val}`;
    case "player_xp":
      return `Nasbírat alespoň ${val} XP`;
    case "player_coins":
      return `Mít v truhlici alespoň ${val} zlaťáků`;
    case "gift_sent":
      return `Odeslat či přijmout ${opWord} ${val} darů nebo směn`;
    case "loupe_zoom":
      return "Přiblížit paleografickou lupu na 10×";
    case "night_scribe":
      return "Bádat v noci mezi 22:00 a 04:00";
    case "scriptorium_place":
      return `Vlastnit ${opWord} ${val} kolofonů z místa: ${target}`;
    case "multiple_places":
      return `Vlastnit kolofony z alespoň ${val} různých míst`;
    case "century_span":
      return `Vlastnit rukopisy z alespoň ${val} různých staletí`;
    case "curio_unlocked":
      return `Odemknout alespoň ${val} zajímavostí dne`;
    case "cipher":
      return `Vlastnit ${opWord} ${val} kolofonů se šifrou či slovní hříčkou`;
    case "initial":
      return `Vlastnit ${opWord} ${val} kolofonů s iniciálou / rubrikací / grafickým prvkem`;
    case "verse":
      return `Vlastnit ${opWord} ${val} veršovaný kolofon`;
    case "thematic_set": {
      const tLabel = meta.target_options?.find((o) => o.value === target)?.label_cs || target;
      return `Vlastnit ${opWord} ${val} kolofonů s tématem: ${tLabel}`;
    }
    case "stat_counter":
      return `Čítač ${target}: alespoň ${val}`;
    case "max_duplicates":
      return `Vlastnit alespoň ${val} kopií téže karty`;
    case "has_motto":
      return "Připnout si vybraný kolofon jako heslo na profil";
    default:
      return `${meta.label_cs}: ${target || val}`;
  }
}

export const DEFAULT_TROPHIES: TrophyItem[] = [
  // ==================== 1. SBĚRATELSTVÍ (COLLECTION) ====================
  {
    id: "first-spark",
    title: "První jiskra",
    title_en: "The First Spark",
    text: "Rozpečeť svůj první balíček a vydej se do světa středověkých písařů.",
    text_en: "Unseal your first bundle and step into the world of medieval scribes.",
    xp: 45,
    coins: 15,
    initial: "✨",
    difficulty: "easy",
    category: "collection",
    conditions: [{ type: "packs_opened", value: 1 }],
  },
  {
    id: "first-pack",
    title: "Mladý sběratel",
    title_en: "Apprentice Collector",
    text: "Shromáždi ve sbírce svých prvních 5 unikátních kolofonů.",
    text_en: "Collect your first 5 unique medieval colophons.",
    xp: 50,
    coins: 20,
    initial: "📜",
    difficulty: "easy",
    category: "collection",
    conditions: [{ type: "collection_count", value: 5 }],
  },
  {
    id: "collector",
    title: "Ochránce kodexů",
    title_en: "Keeper of Codices",
    text: "Rozšiř svou knihovnu na 15 různých středověkých kolofonů.",
    text_en: "Expand your personal library to 15 unique colophons.",
    xp: 60,
    coins: 25,
    initial: "📖",
    difficulty: "easy",
    category: "collection",
    conditions: [{ type: "collection_count", value: 15 }],
  },
  {
    id: "bibliophile",
    title: "Bibliofil skriptoria",
    title_en: "Scriptorium Bibliophile",
    text: "Shromáždi nejméně 35 unikátních kolofonů z historických rukopisů.",
    text_en: "Gather at least 35 unique colophons from historic manuscripts.",
    xp: 115,
    coins: 45,
    initial: "🏛️",
    difficulty: "medium",
    category: "collection",
    conditions: [{ type: "collection_count", value: 35 }],
  },
  {
    id: "quarter-codex",
    title: "Čtvrtina archivu",
    title_en: "Quarter Archive",
    text: "Objev alespoň 25 % všech aktuálně publikovaných kolofonů ve hře.",
    text_en: "Discover at least 25% of all currently published colophons.",
    xp: 140,
    coins: 55,
    initial: "📚",
    difficulty: "medium",
    category: "collection",
    conditions: [{ type: "collection_percent", value: 25 }],
  },
  {
    id: "half-scriptorium",
    title: "Polovina poznání",
    title_en: "Halfway Through the Vault",
    text: "Získej přes polovinu (50 %) všech publikovaných kolofonů v katalogu.",
    text_en: "Collect at least 50% of all published colophons in the catalog.",
    xp: 250,
    coins: 95,
    initial: "🦉",
    difficulty: "hard",
    category: "collection",
    conditions: [{ type: "collection_percent", value: 50 }],
  },
  {
    id: "grand-archivist",
    title: "Velký archivář Čech",
    title_en: "Grand Archivist of Bohemia",
    text: "Objev alespoň 85 % celého publikovaného katalogu středověkých kolofonů.",
    text_en: "Uncover at least 85% of the entire published colophon catalog.",
    xp: 520,
    coins: 210,
    initial: "👑",
    difficulty: "impossible",
    category: "collection",
    conditions: [{ type: "collection_percent", value: 85 }],
  },
  {
    id: "rare-find",
    title: "Šťastný nález",
    title_en: "A Rare Discovery",
    text: "Získej do své sbírky alespoň jednu kartu Vzácné či vyšší rarity.",
    text_en: "Obtain at least one Rare or higher tier colophon card.",
    xp: 55,
    coins: 20,
    initial: "💎",
    difficulty: "easy",
    category: "collection",
    conditions: [{ type: "rarity_owned", target: "Rare" }],
  },
  {
    id: "purple-vellum",
    title: "Epická záře",
    title_en: "Epic Illumination",
    text: "Otevři a ulož do sbírky kartu Epické nebo vyšší rarity.",
    text_en: "Add an Epic or higher rarity colophon card to your collection.",
    xp: 115,
    coins: 45,
    initial: "🟣",
    difficulty: "medium",
    category: "collection",
    conditions: [{ type: "rarity_owned", target: "Epic" }],
  },
  {
    id: "illuminated-treasure",
    title: "Poklad skriptoria",
    title_en: "Treasury Relic",
    text: "Ulovený klenot! Vlastni alespoň jednu Legendární nebo Unikátní kartu.",
    text_en: "A prized treasure! Own at least one Legendary or Unique card.",
    xp: 230,
    coins: 90,
    initial: "🌟",
    difficulty: "hard",
    category: "collection",
    conditions: [{ type: "rarity_owned", target: "Legendary" }],
  },
  {
    id: "epic-quartet",
    title: "Fialová sbírka",
    title_en: "Imperial Vellum Set",
    text: "Nashromáždi alespoň 5 karet Epické, Legendární nebo Unikátní kvality.",
    text_en: "Gather at least 5 cards of Epic, Legendary, or Unique quality.",
    xp: 220,
    coins: 85,
    initial: "⚜️",
    difficulty: "hard",
    category: "collection",
    conditions: [{ type: "rarity_count", target: "EpicOrHigher", value: 5 }],
  },
  {
    id: "golden-trinity",
    title: "Zlatá trojice",
    title_en: "Golden Trinity",
    text: "Vlastni současně 3 Legendární nebo Unikátní kolofony.",
    text_en: "Own 3 Legendary or Unique colophons at the same time.",
    xp: 480,
    coins: 190,
    initial: "🏆",
    difficulty: "impossible",
    category: "collection",
    conditions: [{ type: "rarity_count", target: "LegendaryOrUnique", value: 3 }],
  },
  {
    id: "bathmaid-patron",
    title: "Mecenáš královské huti",
    title_en: "Royal Binder's Patron",
    text: "Rozpečeť alespoň 2 prémiové balíčky Královský kodex.",
    text_en: "Unseal at least 2 Royal Codex bundles.",
    xp: 115,
    coins: 40,
    initial: "📘",
    difficulty: "medium",
    category: "collection",
    conditions: [{ type: "pack_quality_opened", target: "masterwork", value: 2 }],
  },
  {
    id: "royal-librarian",
    title: "Neúnavný pečetník",
    title_en: "Relentless Seal-Breaker",
    text: "Rozlom voskovou pečeť u 25 balíčků karet ve skriptoriu.",
    text_en: "Break the wax seal on 25 card bundles in the scriptorium.",
    xp: 210,
    coins: 80,
    initial: "📦",
    difficulty: "hard",
    category: "collection",
    conditions: [{ type: "packs_opened", value: 25 }],
  },
  {
    id: "czech-tongue",
    title: "Strážce staročeštiny",
    title_en: "Guardian of Old Czech",
    text: "Shromáždi 3 kolofony obsahující staročeské formulace či českou glosu.",
    text_en: "Collect 3 colophons featuring Old Czech inscriptions or glosses.",
    xp: 120,
    coins: 45,
    initial: "🦁",
    difficulty: "medium",
    category: "collection",
    conditions: [{ type: "thematic_set", target: "czech", value: 3 }],
  },

  // ==================== 2. BÁDÁNÍ & SÉRIE (STUDY & STREAKS) ====================
  {
    id: "streak-3",
    title: "Ranní rutina písaře",
    title_en: "Scribe's Morning Habit",
    text: "Navštiv skriptorium 3 dny po sobě a udržuj plamen poznání.",
    text_en: "Visit the scriptorium 3 days in a row without breaking your flame.",
    xp: 50,
    coins: 20,
    initial: "🔥",
    difficulty: "easy",
    category: "study",
    conditions: [{ type: "streak_days", value: 3 }],
  },
  {
    id: "streak-7",
    title: "Týden v klášterní cele",
    title_en: "A Week in the Scriptorium",
    text: "Vydrž s pravidelným denním bádáním celých 7 dní bez přerušení.",
    text_en: "Maintain your daily study streak for a full 7 days.",
    xp: 125,
    coins: 50,
    initial: "🕯️",
    difficulty: "medium",
    category: "study",
    conditions: [{ type: "streak_days", value: 7 }],
  },
  {
    id: "streak-14",
    title: "Dvoutýdenní vytrvalec",
    title_en: "Fortnight Devotee",
    text: "Dosažení 14denní nepřetržité série vyžaduje skutečnou kázeň písaře.",
    text_en: "Reach a 14-day unbroken streak through true scribal dedication.",
    xp: 250,
    coins: 100,
    initial: "⏳",
    difficulty: "hard",
    category: "study",
    conditions: [{ type: "streak_days", value: 14 }],
  },
  {
    id: "mosaic-master",
    title: "Mistr iluminace",
    title_en: "Illumination Master",
    text: "Odkryj všech 16 čtverců jedné iluminované mozaiky a ulož ji do galerie.",
    text_en: "Uncover all 16 squares of a 4×4 illumination mosaic into your gallery.",
    xp: 260,
    coins: 100,
    initial: "🖼️",
    difficulty: "hard",
    category: "study",
    conditions: [{ type: "mosaic_pieces", value: 16 }],
  },
  {
    id: "gallery-patron",
    title: "Kustos galerie",
    title_en: "Gallery Curator",
    text: "Slož kompletně alespoň 2 různá mistrovská díla ze 12 cyklů iluminací.",
    text_en: "Complete at least 2 full 16-piece illuminations in your gallery.",
    xp: 480,
    coins: 190,
    initial: "🎭",
    difficulty: "impossible",
    category: "study",
    conditions: [{ type: "gallery_count", value: 2 }],
  },
  {
    id: "golden-chest",
    title: "Pořádkumilovný písař",
    title_en: "Daily Chest Seeker",
    text: "Splň všechny tři denní cíle a vyzvedni Denní truhlu alespoň 3×.",
    text_en: "Complete all 3 daily goals and claim the Daily Chest 3 times.",
    xp: 55,
    coins: 20,
    initial: "🧰",
    difficulty: "easy",
    category: "study",
    conditions: [{ type: "stat_counter", target: "dailyChestsClaimed", value: 3 }],
  },
  {
    id: "curio-reader",
    title: "Hlava otevřená",
    title_en: "Curious Mind",
    text: "Odemkni a pročti alespoň 10 historických zajímavostí ze světa knih.",
    text_en: "Unlock and explore at least 10 historical manuscript curiosities.",
    xp: 55,
    coins: 20,
    initial: "📘",
    difficulty: "easy",
    category: "study",
    conditions: [{ type: "curio_unlocked", value: 10 }],
  },
  {
    id: "living-encyclopedia",
    title: "Živá encyklopedie",
    title_en: "Living Encyclopedia",
    text: "Odemkni nejméně 30 zajímavostí dne a staň se znalcem knižní kultury.",
    text_en: "Unlock 30 daily curiosities and master medieval book lore.",
    xp: 220,
    coins: 85,
    initial: "🦉",
    difficulty: "hard",
    category: "study",
    conditions: [{ type: "curio_unlocked", value: 30 }],
  },
  {
    id: "open-mind",
    title: "Mistr denního kvízu",
    title_en: "Daily Quiz Savant",
    text: "Odpověz správně v denním kvízu ze zajímavostí alespoň 3×.",
    text_en: "Win the Daily Curiosity Quiz at least 3 times.",
    xp: 120,
    coins: 45,
    initial: "🧠",
    difficulty: "medium",
    category: "study",
    conditions: [{ type: "stat_counter", target: "curioQuizzesWon", value: 3 }],
  },
  {
    id: "scribe-rank-10",
    title: "Mistr skriptoria",
    title_en: "Tenth-Rank Scribe",
    text: "Vypracuj se zkušenostmi až na 10. písařskou úroveň.",
    text_en: "Earn enough experience to reach Scribe Level 10.",
    xp: 140,
    coins: 55,
    initial: "🏅",
    difficulty: "medium",
    category: "study",
    conditions: [{ type: "player_level", value: 10 }],
  },

  // ==================== 3. PALEOGRAFIE & VÝZVY (PALAEOGRAPHY) ====================
  {
    id: "first-challenge",
    title: "První zkouška",
    title_en: "First Trial Passed",
    text: "Dokonči svou první libovolnou výzvu ze tří disciplín skriptoria.",
    text_en: "Complete your first challenge in any of the three scriptorium modes.",
    xp: 45,
    coins: 15,
    initial: "⚔️",
    difficulty: "easy",
    category: "palaeography",
    conditions: [{ type: "games_played", value: 1 }],
  },
  {
    id: "mood-connoisseur",
    title: "Čtenář duší",
    title_en: "Reader of Scribal Souls",
    text: "Úspěšně vyřeš 5 výzev v disciplíně Nálada písaře.",
    text_en: "Win 5 Scribe's Mood challenges accurately.",
    xp: 110,
    coins: 40,
    initial: "🎭",
    difficulty: "medium",
    category: "palaeography",
    conditions: [{ type: "game_mode_played", target: "mood", value: 5 }],
  },
  {
    id: "script-connoisseur",
    title: "Znalec písem a šifer",
    title_en: "Script & Cipher Connoisseur",
    text: "Vyhraj 5 výzev v disciplíně Šifry a písmo.",
    text_en: "Win 5 Ciphers & Scripts challenges.",
    xp: 125,
    coins: 45,
    initial: "🔤",
    difficulty: "medium",
    category: "palaeography",
    conditions: [{ type: "game_mode_played", target: "cipher", value: 5 }],
  },
  {
    id: "diligent-transcriber",
    title: "Pečlivý přepisovač",
    title_en: "Diligent Transcriber",
    text: "Úspěšně rozlušti 5 přepisů středověkých řádků pod Paleografickou lupou.",
    text_en: "Successfully complete 5 Paleographic Loupe transcription challenges.",
    xp: 230,
    coins: 90,
    initial: "🖋️",
    difficulty: "hard",
    category: "palaeography",
    conditions: [{ type: "game_mode_played", target: "paleo", value: 5 }],
  },
  {
    id: "eagle-eye",
    title: "Orlí oko",
    title_en: "Eagle Eye",
    text: "Přepiš zvýrazněný latinský řádek pod lupou na naprostých 100 %.",
    text_en: "Transcribe the highlighted manuscript line with 100% accuracy.",
    xp: 240,
    coins: 90,
    initial: "🎯",
    difficulty: "hard",
    category: "palaeography",
    conditions: [{ type: "transcription_accuracy", operator: ">=", value: 100 }],
  },
  {
    id: "no-hint-streak",
    title: "Bez nápovědy!",
    title_en: "No Hints Needed",
    text: "Vyhraj 3 výzvy v řadě čistě bez jediného použití nápovědy.",
    text_en: "Win 3 challenges in a row without ever clicking a hint.",
    xp: 130,
    coins: 50,
    initial: "🦅",
    difficulty: "medium",
    category: "palaeography",
    conditions: [{ type: "stat_counter", target: "noHintStreak", value: 3 }],
  },
  {
    id: "loupe-max",
    title: "Až na vlákno pergamenu",
    title_en: "Down to the Vellum Grain",
    text: "Vyzkoušej maximální 10× přiblížení lupy na detail rukopisu.",
    text_en: "Zoom the manuscript inspection loupe all the way to 10×.",
    xp: 45,
    coins: 15,
    initial: "🔎",
    difficulty: "easy",
    category: "palaeography",
    conditions: [{ type: "loupe_zoom" }],
  },
  {
    id: "practice-grinder",
    title: "Nadšený dříč",
    title_en: "Tireless Scholar",
    text: "Odehraj a vyhraj alespoň 5 kol ve volném tréninku i po vyčerpání pokusů.",
    text_en: "Win at least 5 Free Practice challenges to hone your eye.",
    xp: 100,
    coins: 35,
    initial: "🏋️",
    difficulty: "medium",
    category: "palaeography",
    conditions: [{ type: "stat_counter", target: "practiceWins", value: 5 }],
  },
  {
    id: "scribes-signature",
    title: "Podpis mistra",
    title_en: "Master's Signet",
    text: "Vyber si v detailu oblíbené karty osobní motto písaře pro svůj profil.",
    text_en: "Pin any discovered colophon as your personal Scribe's Motto.",
    xp: 45,
    coins: 15,
    initial: "🔏",
    difficulty: "easy",
    category: "palaeography",
    conditions: [{ type: "has_motto" }],
  },

  // ==================== 4. CECH & PUTOVÁNÍ (COMMUNITY & MAP) ====================
  {
    id: "philanthropist",
    title: "Štědrý druh",
    title_en: "Generous Fellow",
    text: "Daruj kartu jinému badateli nebo uskutečni svou první směnu v Cechu.",
    text_en: "Gift a card or complete your first exchange in the Guild.",
    xp: 55,
    coins: 20,
    initial: "🤝",
    difficulty: "easy",
    category: "community",
    conditions: [{ type: "gift_sent", value: 1 }],
  },
  {
    id: "benefactor",
    title: "Velký mecenáš cechu",
    title_en: "Grand Guild Patron",
    text: "Uskutečni alespoň 5 darů nebo přijatých směn s ostatními písaři.",
    text_en: "Complete at least 5 card gifts or trades with fellow players.",
    xp: 220,
    coins: 85,
    initial: "🎁",
    difficulty: "hard",
    category: "community",
    conditions: [{ type: "gift_sent", value: 5 }],
  },
  {
    id: "antiquarian-seller",
    title: "Antikvář skriptoria",
    title_en: "Antiquarian Merchant",
    text: "Prodej alespoň 10 přebytečných duplikátů za cechovní zlaťáky.",
    text_en: "Sell at least 10 spare duplicate copies for gold coins.",
    xp: 110,
    coins: 40,
    initial: "⚖️",
    difficulty: "medium",
    category: "community",
    conditions: [{ type: "stat_counter", target: "duplicatesSold", value: 10 }],
  },
  {
    id: "coin-treasury",
    title: "Cechovní pokladník",
    title_en: "Guild Treasurer",
    text: "Nahromaď ve své truhlici zůstatek alespoň 500 zlaťáků.",
    text_en: "Hold a balance of at least 500 gold coins in your treasury.",
    xp: 125,
    coins: 45,
    initial: "💰",
    difficulty: "medium",
    category: "community",
    conditions: [{ type: "player_coins", operator: ">=", value: 500 }],
  },
  {
    id: "bohemian-traveller",
    title: "Poutník mezi kláštery",
    title_en: "Abbey Pilgrim",
    text: "Shromáždi rukopisy ze 4 různých doložených míst vzniku.",
    text_en: "Collect manuscripts originating from 4 distinct known scriptoria.",
    xp: 115,
    coins: 45,
    initial: "🧭",
    difficulty: "medium",
    category: "community",
    conditions: [{ type: "multiple_places", value: 4 }],
  },
  {
    id: "pan-european-scholar",
    title: "Znalec evropské mapy",
    title_en: "European Cartographer",
    text: "Získej do sbírky kolofony z nejméně 10 odlišných míst původu.",
    text_en: "Collect colophons from at least 10 distinct historical origins.",
    xp: 480,
    coins: 185,
    initial: "🗺️",
    difficulty: "impossible",
    category: "community",
    conditions: [{ type: "multiple_places", value: 10 }],
  },
  {
    id: "prague-chapter",
    title: "Pražský bakalář",
    title_en: "Prague Bachelor",
    text: "Vlastni alespoň 5 rukopisů spojených s Prahou a pražskými sbírkami.",
    text_en: "Own at least 5 manuscripts linked to Prague scriptoria or collections.",
    xp: 115,
    coins: 40,
    initial: "👑",
    difficulty: "medium",
    category: "community",
    conditions: [{ type: "scriptorium_place", target: "praha", value: 5 }],
  },
  {
    id: "italian-grand-tour",
    title: "Cesta do Itálie",
    title_en: "Italian Grand Tour",
    text: "Získej 2 kolofony, které vznikly v italských univerzitních či městských dílnách.",
    text_en: "Obtain 2 colophons copied in Italian workshops or universities.",
    xp: 230,
    coins: 85,
    initial: "🍷",
    difficulty: "hard",
    category: "community",
    conditions: [{ type: "thematic_set", target: "italy", value: 2 }],
  },
  {
    id: "time-traveller",
    title: "Napříč staletími",
    title_en: "Across the Centuries",
    text: "Měj ve sbírce rukopisy pocházející alespoň ze 3 různých staletí.",
    text_en: "Collect manuscripts spanning at least 3 distinct centuries.",
    xp: 225,
    coins: 85,
    initial: "🕰️",
    difficulty: "hard",
    category: "community",
    conditions: [{ type: "century_span", value: 3 }],
  },

  // ==================== 5. TAJEMSTVÍ & ŘEMESLO (SECRETS & CRAFT) ====================
  {
    id: "cipher-breaker",
    title: "Kryptograf skriptoria",
    title_en: "Scriptorium Cryptographer",
    text: "Získej alespoň 2 kolofony využívající středověkou šifru či slovní hříčku.",
    text_en: "Collect at least 2 colophons containing a medieval cipher or wordplay.",
    xp: 130,
    coins: 50,
    initial: "🗝️",
    difficulty: "medium",
    category: "secrets",
    conditions: [{ type: "cipher", value: 2 }],
  },
  {
    id: "initial-master",
    title: "Oko pro rubriku a iniciálu",
    title_en: "Eye for Rubric & Initial",
    text: "Objev 3 kolofony se zdobenou iniciálou, barevnou rubrikací či grafickým prvkem.",
    text_en: "Collect 3 colophons adorned with initials, rubrication, or graphic motifs.",
    xp: 55,
    coins: 20,
    initial: "🎨",
    difficulty: "easy",
    category: "secrets",
    conditions: [{ type: "initial", value: 3 }],
  },
  {
    id: "verse-lover",
    title: "Písařův veršotepec",
    title_en: "Collector of Scribal Verse",
    text: "Získej alespoň jeden veršovaný či rýmovaný kolofon.",
    text_en: "Obtain at least one rhymed or metrical Latin colophon.",
    xp: 55,
    coins: 20,
    initial: "✒️",
    difficulty: "easy",
    category: "secrets",
    conditions: [{ type: "verse", value: 1 }],
  },
  {
    id: "night-owl",
    title: "Noční sova při svíčce",
    title_en: "Candlelit Night Owl",
    text: "Navštiv skriptorium a přidej postup hluboko v noci (22:00 – 04:00).",
    text_en: "Study manuscripts by candlelight late at night (22:00 – 04:00).",
    xp: 60,
    coins: 25,
    initial: "🌙",
    difficulty: "easy",
    category: "secrets",
    secret: true,
    conditions: [{ type: "night_scribe" }],
  },
  {
    id: "morning-matins",
    title: "Ranní matutinum",
    title_en: "Dawn Matins Scholar",
    text: "Rozpečeť balíček nebo splň výzvu za svítání mezi 05:00 a 08:00.",
    text_en: "Unseal a bundle or solve a challenge at dawn between 05:00 and 08:00.",
    xp: 60,
    coins: 25,
    initial: "🌅",
    difficulty: "easy",
    category: "secrets",
    secret: true,
    conditions: [{ type: "stat_counter", target: "morningScribe", value: 1 }],
  },
  {
    id: "candle-saved",
    title: "Zachráněná svíčka",
    title_en: "Flame Spared from the Wind",
    text: "Ochrana série ti poprvé zachránila denní sérii po vynechaném dni.",
    text_en: "Had your Streak Shield save an unbroken streak after missing a day.",
    xp: 120,
    coins: 50,
    initial: "🛡️",
    difficulty: "medium",
    category: "secrets",
    secret: true,
    conditions: [{ type: "stat_counter", target: "shieldsTriggered", value: 1 }],
  },

  // ==================== 6. KURIOZITY & ŠPRÝMY (HUMOR & QUIRKS) ====================
  {
    id: "thirsty-scribe",
    title: "Žíznivý písař",
    title_en: "Give the Scribe a Drink!",
    text: "Da scriptori bibere! Nasbírej 2 kolofony, kde si písař říká o víno, pivo či občerstvení.",
    text_en: "Da scriptori bibere! Collect 2 colophons where a scribe begs for wine or ale.",
    xp: 115,
    coins: 45,
    initial: "🍺",
    difficulty: "medium",
    category: "humor",
    conditions: [{ type: "thematic_set", target: "wine", value: 2 }],
  },
  {
    id: "cursed-librarian",
    title: "Klub zakletých knihovníků",
    title_en: "Book-Thieves Beware",
    text: "Získej 2 kolofony s ostrou kletbou nebo výhrůžkou šibenicí pro zloděje knih.",
    text_en: "Collect 2 colophons threatening book thieves with curses or the gallows.",
    xp: 115,
    coins: 45,
    initial: "💀",
    difficulty: "medium",
    category: "humor",
    conditions: [{ type: "thematic_set", target: "curse", value: 2 }],
  },
  {
    id: "medieval-tinder",
    title: "Středověké dvoření",
    title_en: "Medieval Courtship",
    text: "Nasbírej 3 kolofony, v nichž písař vzpomíná na lásku, polibek či krásnou dívku.",
    text_en: "Gather 3 colophons where scribes wish for love, a kiss, or a fair maiden.",
    xp: 120,
    coins: 45,
    initial: "💘",
    difficulty: "medium",
    category: "humor",
    conditions: [{ type: "thematic_set", target: "love", value: 3 }],
  },
  {
    id: "burnout-1400",
    title: "Syndrom vyhoření A.D. 1400",
    title_en: "Burnout Syndrome, A.D. 1400",
    text: "Nasbírej 4 kolofony plné povzdechů na bolavé prsty, zrak, zimu či chuť se vším seknout.",
    text_en: "Collect 4 colophons lamenting aching hands, dim eyes, cold, or wanting to quit.",
    xp: 110,
    coins: 40,
    initial: "😩",
    difficulty: "medium",
    category: "humor",
    conditions: [{ type: "thematic_set", target: "burnout", value: 4 }],
  },
  {
    id: "hamster-of-parchment",
    title: "Sysel pergamenu",
    title_en: "Hoarder of Parchment",
    text: "Získej neuvěřitelných 5 kopií jediného stejného kolofonu (ať už k prodeji, či do sbírky).",
    text_en: "Accumulate 5 copies of a single colophon card in your stash.",
    xp: 210,
    coins: 80,
    initial: "🐹",
    difficulty: "hard",
    category: "humor",
    conditions: [{ type: "max_duplicates", value: 5 }],
  },
  {
    id: "all-dups-pack",
    title: "Zase ta samá?!",
    title_en: "Wait, All Duplicates?!",
    text: "Otevři celý balíček, ve kterém jsi už všechny tři vytažené karty dříve vlastnil.",
    text_en: "Unseal a bundle in which all 3 revealed cards were duplicates you already owned.",
    xp: 60,
    coins: 30,
    initial: "🃏",
    difficulty: "easy",
    category: "humor",
    secret: true,
    conditions: [{ type: "stat_counter", target: "allDupPacks", value: 1 }],
  },
  {
    id: "pluetarm-broke",
    title: "Pluetarm in der taschen",
    title_en: "Empty Purse Blues",
    text: "Utrať zlaťáky u Stacionáře tak poctivě, že ti zbude v měšci méně než 10 mincí.",
    text_en: "Spend coins at the Stationer until your purse drops below 10 coins.",
    xp: 60,
    coins: 25,
    initial: "💸",
    difficulty: "easy",
    category: "humor",
    secret: true,
    conditions: [{ type: "stat_counter", target: "wentBrokeAtStationer", value: 1 }],
  },
  {
    id: "hint-still-wrong",
    title: "Ani nápověda nepomohla",
    title_en: "Even the Hint Couldn't Save Me",
    text: "Spleť si odpověď nebo neuspěj ve výzvě i přesto, že jsi odkryl nápovědu.",
    text_en: "Miss a challenge even after revealing the scribe's hint.",
    xp: 50,
    coins: 20,
    initial: "🙈",
    difficulty: "easy",
    category: "humor",
    secret: true,
    conditions: [{ type: "stat_counter", target: "hintWrongCount", value: 1 }],
  },
  {
    id: "onion-remembered",
    title: "Pomni na cibuli!",
    title_en: "Remember the Onion!",
    text: "Najdi legendární žertovnou kartu o cibuli (#63413), velikonočním mazanci (#26811), nebo Křížovi z Telče (#76838).",
    text_en: "Discover the witty colophon on onions (#63413), Easter mazanec (#26811), or Crux of Telcz (#76838).",
    xp: 130,
    coins: 50,
    initial: "🧅",
    difficulty: "medium",
    category: "humor",
    secret: true,
    conditions: [{ type: "thematic_set", target: "onion", value: 1 }],
  },
];

export const TROPHIES_STORAGE_KEY = "quilldrop-trophies-v4";
export const TROPHY_CATEGORIES_STORAGE_KEY = "quilldrop-trophy-categories-v4";

// Správa kategorií
export function getStoredTrophyCategories(): TrophyCategoryItem[] {
  if (typeof window === "undefined") return DEFAULT_TROPHY_CATEGORIES;
  try {
    const raw = localStorage.getItem(TROPHY_CATEGORIES_STORAGE_KEY);
    if (!raw) return DEFAULT_TROPHY_CATEGORIES;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return DEFAULT_TROPHY_CATEGORIES;
    const byId = new Map(DEFAULT_TROPHY_CATEGORIES.map((d) => [d.id, d]));
    const merged = parsed.map((c: TrophyCategoryItem) => {
      const def = byId.get(c.id);
      return def ? { ...def, ...c, image_url: def.image_url || c.image_url } : c;
    });
    for (const def of DEFAULT_TROPHY_CATEGORIES) {
      if (!merged.some((m: TrophyCategoryItem) => m.id === def.id)) merged.push(def);
    }
    return merged;
  } catch (err) {
    console.warn("Failed to load trophy categories from localStorage", err);
    return DEFAULT_TROPHY_CATEGORIES;
  }
}

export function saveStoredTrophyCategories(categories: TrophyCategoryItem[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(TROPHY_CATEGORIES_STORAGE_KEY, JSON.stringify(categories));
  } catch (err) {
    console.warn("Failed to save trophy categories to localStorage", err);
  }
}

// Správa výzev (sloučení případných admin úprav se všemi výchozími úspěchy)
export function getStoredTrophies(): TrophyItem[] {
  if (typeof window === "undefined") return DEFAULT_TROPHIES;
  try {
    const raw = localStorage.getItem(TROPHIES_STORAGE_KEY);
    if (!raw) return DEFAULT_TROPHIES;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return DEFAULT_TROPHIES;

    const existingIds = new Set(parsed.map((item: TrophyItem) => item.id));
    const missingDefaults = DEFAULT_TROPHIES.filter((d) => !existingIds.has(d.id));
    const combined = [...parsed, ...missingDefaults];

    return combined.map((item: TrophyItem) => {
      const def = DEFAULT_TROPHIES.find((d) => d.id === item.id);
      return {
        id: item.id || def?.id || `trophy-${Date.now()}`,
        title: def?.title || item.title || "Nový úspěch",
        title_en: def?.title_en || item.title_en || "New Achievement",
        text: def?.text || item.text || "",
        text_en: def?.text_en || item.text_en || "",
        xp: typeof def?.xp === "number" ? def.xp : (item.xp || 50),
        coins: typeof def?.coins === "number" ? def.coins : (item.coins || 0),
        initial: def?.initial || item.initial || "🏆",
        image_url: def?.image_url || item.image_url,
        difficulty: def?.difficulty || item.difficulty || "medium",
        category: def?.category || item.category || "collection",
        secret: def?.secret ?? item.secret ?? false,
        conditions:
          def?.conditions ||
          item.conditions ||
          (item.requirement_type ? [{ type: item.requirement_type as TrophyConditionType, value: item.requirement_value }] : []),
        requirement_type: def?.requirement_type || item.requirement_type || "custom",
        requirement_value: def?.requirement_value ?? item.requirement_value,
      };
    });
  } catch (err) {
    console.warn("Failed to load trophies from localStorage", err);
    return DEFAULT_TROPHIES;
  }
}

export function saveStoredTrophies(trophies: TrophyItem[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(TROPHIES_STORAGE_KEY, JSON.stringify(trophies));
  } catch (err) {
    console.warn("Failed to save trophies to localStorage", err);
  }
}

// ---------------- POMOCNÉ FUNKCE PRO VYHODNOCENÍ ----------------

export interface TrophyEvalCard {
  id: string | number;
  uuid?: string;
  status?: string;
  title?: string;
  title_cs?: string;
  title_en?: string;
  quote?: string;
  translation?: string;
  translation_cs?: string;
  translation_en?: string;
  place?: string;
  scribe?: string;
  manuscript?: string;
  rarity?: string;
  year?: number | string;
  features?: readonly string[];
  rarityReason?: string;
  rarityReason_cs?: string;
  rarityReason_en?: string;
  visualNote?: string;
}

export interface TrophyEvalState {
  collection?: Record<string | number, number>;
  packsOpened?: number;
  xp?: number;
  coins?: number;
  level?: number;
  streak?: number;
  puzzle?: number;
  bonusPacks?: readonly string[];
  gamesPlayed?: number;
  curiosUnlocked?: readonly string[];
  gallery?: readonly string[];
  trophies?: readonly string[];
  mottoCardId?: string | number | null;
  loupeMaxUsed?: boolean;
  stats?: Record<string, number | boolean | undefined>;
}

export interface TrophyEvalContext {
  accuracy?: number;
  gameMode?: string;
  packQuality?: string;
  loupeMaxUsed?: boolean;
  nowHour?: number;
  [key: string]: unknown;
}

function resolveCardOwnedCount(state: TrophyEvalState | null | undefined, c: TrophyEvalCard): number {
  const col = state?.collection || {};
  const byId = col[c.id];
  if (byId !== undefined) return Number(byId) || 0;
  if (c.uuid !== undefined && col[c.uuid] !== undefined) return Number(col[c.uuid]) || 0;
  return 0;
}

function getUniqueCatalogCards(
  state: TrophyEvalState | null | undefined,
  cards: readonly TrophyEvalCard[]
): TrophyEvalCard[] {
  if (!Array.isArray(cards) || cards.length === 0) return [];
  const seen = new Set<string>();
  const out: TrophyEvalCard[] = [];
  for (const c of cards) {
    const owned = resolveCardOwnedCount(state, c) > 0;
    if (c.status && c.status !== "published" && !owned) continue;
    const k = String(c.id);
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(c);
  }
  return out;
}

function cardTextBlob(c: TrophyEvalCard): string {
  return [
    c.title,
    c.title_cs,
    c.title_en,
    c.quote,
    c.translation,
    c.translation_cs,
    c.translation_en,
    c.place,
    c.scribe,
    c.manuscript,
    c.rarityReason,
    c.rarityReason_cs,
    c.rarityReason_en,
    c.visualNote,
  ]
    .filter(Boolean)
    .join(" ");
}

function matchesThematicMotif(c: TrophyEvalCard, motif: string): boolean {
  const blob = cardTextBlob(c);
  switch (motif.toLowerCase()) {
    case "wine":
      return /vinum|víno|vín|pivo|cervis|cerevis|potus|bib|žízn|žíz|pít|pohár|korbel|medovin|pití/i.test(blob);
    case "curse":
      return /furet|furat|raptor|ukrad|krade|zloděj|kletb|prokl|šibenic|tři dřeva|tribus lignis|anathema|patibul|suspend/i.test(blob);
    case "love":
      return /puell|dívk|dívč|děvč|polib|oscul|lásk|miluj|milá|paní|krásn/i.test(blob);
    case "burnout":
      return /bolí|bolest|únav|vysíl|oči|zakal|přestat|dost|prst|doleo|lass|tedi|taedi|ocul|manus|calam|chlad|zim|frig/i.test(blob);
    case "czech":
      return /[ěščřžýáíéůúďťň]/i.test(c.quote || "") || /staročes|český přepis|česká formul/i.test(blob);
    case "italy":
      return /bologn|padov|padua|rome|řím|roma|venice|benátk|florenc|milán|milan|napoli|neapol|verona|pavia|ferrara|siena|perugia|italy|itáli/i.test(
        [c.place, c.title, c.quote].filter(Boolean).join(" ")
      );
    case "onion":
      return (
        ["63413", "26811", "76838"].includes(String(c.id)) ||
        /cibul|mazanec|crux de telcz|kříž z telče/i.test(blob)
      );
    default:
      return blob.toLowerCase().includes(motif.toLowerCase());
  }
}

function matchesCipherCard(c: TrophyEvalCard): boolean {
  const feats: readonly string[] = Array.isArray(c.features) ? c.features : [];
  if (feats.some((f) => /cipher|wordplay|šifr/i.test(f))) return true;
  return /šifr|kryptogram|cipher|anagram|akrostich/i.test(
    [c.rarityReason, c.rarityReason_en, c.title, c.title_en, c.visualNote].filter(Boolean).join(" ")
  );
}

function matchesInitialCard(c: TrophyEvalCard): boolean {
  const feats: readonly string[] = Array.isArray(c.features) ? c.features : [];
  if (
    feats.some((f) =>
      /graphical element|colour change|highlighted writing|iniciál|initial/i.test(f)
    )
  ) {
    return true;
  }
  return /iniciál|rubrik|zlat|zlatý|initial|rubric/i.test(
    [c.rarityReason, c.rarityReason_en, c.visualNote].filter(Boolean).join(" ")
  );
}

function matchesVerseCard(c: TrophyEvalCard): boolean {
  const feats: readonly string[] = Array.isArray(c.features) ? c.features : [];
  if (feats.some((f) => /verse|verš|rhym/i.test(f))) return true;
  return /verš|rým|hexametr|distich|verse|rhym/i.test(
    [c.rarityReason, c.rarityReason_en, c.visualNote, c.title, c.title_en].filter(Boolean).join(" ")
  );
}

function countDistinctOwnedPlaces(
  state: TrophyEvalState | null | undefined,
  cards: readonly TrophyEvalCard[]
): number {
  const uniqueCards = getUniqueCatalogCards(state, cards);
  const ownedPlaces = new Set<string>();
  for (const c of uniqueCards) {
    if (resolveCardOwnedCount(state, c) <= 0) continue;
    const p = (c.place || "").toLowerCase().trim();
    if (!p || p.includes("unknown") || p.includes("neznám") || p.includes("neznam") || p === "?") continue;
    ownedPlaces.add(p.replace(/[?[\]]/g, "").trim());
  }
  return ownedPlaces.size;
}

function countOwnedCenturies(
  state: TrophyEvalState | null | undefined,
  cards: readonly TrophyEvalCard[]
): number {
  const uniqueCards = getUniqueCatalogCards(state, cards);
  const centuries = new Set<number>();
  for (const c of uniqueCards) {
    if (resolveCardOwnedCount(state, c) <= 0) continue;
    const y = Number(c.year);
    if (y >= 800 && y <= 1900) {
      centuries.add(Math.floor((y - 1) / 100) + 1);
    }
  }
  return centuries.size;
}

export function getConditionMetric(
  cond: TrophyCondition,
  state: TrophyEvalState | null | undefined,
  cards: readonly TrophyEvalCard[],
  extraContext?: TrophyEvalContext
): { actual: number; target: number } {
  const numVal = Number(cond.value || 0);
  const uniqueCatalog = getUniqueCatalogCards(state, cards);
  const ownedCards = uniqueCatalog.filter((c) => resolveCardOwnedCount(state, c) > 0);
  const fallbackOwnedCount = Object.entries(state?.collection || {}).filter(([, cnt]) => Number(cnt) > 0).length;
  const stats = state?.stats || {};

  switch (cond.type) {
    case "collection_count":
      return {
        actual: uniqueCatalog.length > 0 ? ownedCards.length : fallbackOwnedCount,
        target: numVal || 1,
      };

    case "collection_percent": {
      const total = Math.max(1, uniqueCatalog.length || 200);
      const pct = Math.floor((ownedCards.length / total) * 100);
      return { actual: pct, target: numVal || 25 };
    }

    case "specific_card": {
      const cardKey = String(cond.target || cond.value || "").toLowerCase();
      const has = cardKey
        ? ownedCards.some(
            (c) =>
              String(c.id).toLowerCase() === cardKey ||
              c.uuid?.toLowerCase() === cardKey ||
              c.title?.toLowerCase().includes(cardKey) ||
              c.manuscript?.toLowerCase().includes(cardKey)
          )
        : false;
      return { actual: has ? 1 : 0, target: 1 };
    }

    case "rarity_owned": {
      const targetRarity = String(cond.target || cond.value || "Rare");
      const has = ownedCards.some((c) => {
        if (!c.rarity) return false;
        if (targetRarity === "Rare") return ["Rare", "Epic", "Legendary", "Unique"].includes(c.rarity);
        if (targetRarity === "Epic") return ["Epic", "Legendary", "Unique"].includes(c.rarity);
        if (targetRarity === "Legendary") return ["Legendary", "Unique"].includes(c.rarity);
        return c.rarity === targetRarity;
      });
      return { actual: has ? 1 : 0, target: 1 };
    }

    case "rarity_count": {
      const targetRarity = cond.target || "Rare";
      let matches = 0;
      if (targetRarity === "LegendaryOrUnique" || targetRarity === "Legendary+") {
        matches = ownedCards.filter((c) => c.rarity === "Legendary" || c.rarity === "Unique").length;
      } else if (targetRarity === "EpicOrHigher" || targetRarity === "Epic+") {
        matches = ownedCards.filter((c) => Boolean(c.rarity && ["Epic", "Legendary", "Unique"].includes(c.rarity))).length;
      } else if (targetRarity === "RareOrHigher" || targetRarity === "Rare+") {
        matches = ownedCards.filter((c) => Boolean(c.rarity && ["Rare", "Epic", "Legendary", "Unique"].includes(c.rarity))).length;
      } else {
        matches = ownedCards.filter((c) => c.rarity === targetRarity).length;
      }
      return { actual: matches, target: numVal || 1 };
    }

    case "packs_opened":
      return { actual: Number(state?.packsOpened || 0), target: numVal || 1 };

    case "pack_quality_opened": {
      const targetQ = String(cond.target || cond.value || "standard");
      const req = numVal || 1;
      let count = 0;
      if (targetQ === "masterwork") count = Number(stats.masterworkOpened || 0);
      else if (targetQ === "refined") count = Number(stats.refinedOpened || 0);
      else count = Number(stats.standardOpened || 0);
      if (extraContext?.packQuality === targetQ && count === 0) count = 1;
      return { actual: count, target: req };
    }

    case "games_played":
      return { actual: Number(state?.gamesPlayed || 0), target: numVal || 1 };

    case "game_mode_played": {
      const mode = String(cond.target || "mood");
      let count = 0;
      if (mode === "mood") count = Number(stats.moodWins || 0);
      else if (mode === "cipher" || mode === "scholar" || mode === "script") count = Number(stats.cipherWins || 0);
      else if (mode === "paleo" || mode === "transcription") count = Number(stats.paleoWins || 0);
      return { actual: count, target: numVal || 1 };
    }

    case "transcription_accuracy":
      return {
        actual: Number(extraContext?.accuracy || 0),
        target: numVal || 100,
      };

    case "streak_days":
      return { actual: Number(state?.streak || 0), target: numVal || 1 };

    case "mosaic_pieces": {
      const done = (state?.gallery || []).length > 0 ? 16 : Number(state?.puzzle || 0);
      return { actual: done, target: numVal || 16 };
    }

    case "gallery_count":
      return { actual: Number((state?.gallery || []).length), target: numVal || 1 };

    case "player_level": {
      const currentLevel = state?.level || levelForXp(state?.xp || 0);
      return { actual: currentLevel, target: numVal || 1 };
    }

    case "player_xp":
      return { actual: Number(state?.xp || 0), target: numVal || 100 };

    case "player_coins":
      return { actual: Number(state?.coins || 0), target: numVal || 100 };

    case "gift_sent":
      return { actual: Number(stats.giftsAndTradesTotal || 0), target: numVal || 1 };

    case "loupe_zoom": {
      const used = Boolean(extraContext?.loupeMaxUsed || state?.loupeMaxUsed || state?.trophies?.includes("loupe-max"));
      return { actual: used ? 1 : 0, target: 1 };
    }

    case "night_scribe": {
      const hour = extraContext?.nowHour !== undefined ? extraContext.nowHour : new Date().getHours();
      const isNight = (hour >= 0 && hour < 4) || hour >= 22 || Boolean(state?.trophies?.includes("night-owl"));
      return { actual: isNight ? 1 : 0, target: 1 };
    }

    case "scriptorium_place": {
      const placeKey = String(cond.target || cond.value || "").toLowerCase();
      const count = ownedCards.filter(
        (c) =>
          c.place?.toLowerCase().includes(placeKey) ||
          c.manuscript?.toLowerCase().includes(placeKey) ||
          (placeKey === "praha" &&
            (c.manuscript?.toLowerCase().includes("nkp") ||
              c.manuscript?.toLowerCase().includes("knm") ||
              c.place?.toLowerCase().includes("prague"))) ||
          (placeKey === "vyssi-brod" && (c.manuscript?.toLowerCase().includes("vb") || c.place?.toLowerCase().includes("brod")))
      ).length;
      return { actual: count, target: numVal || 1 };
    }

    case "multiple_places":
      return { actual: countDistinctOwnedPlaces(state, cards), target: numVal || 3 };

    case "century_span":
      return { actual: countOwnedCenturies(state, cards), target: numVal || 3 };

    case "curio_unlocked":
      return { actual: Number(state?.curiosUnlocked?.length || 0), target: numVal || 1 };

    case "cipher":
      return { actual: ownedCards.filter(matchesCipherCard).length, target: numVal || 1 };

    case "initial":
      return { actual: ownedCards.filter(matchesInitialCard).length, target: numVal || 1 };

    case "verse":
      return { actual: ownedCards.filter(matchesVerseCard).length, target: numVal || 1 };

    case "thematic_set": {
      const motif = String(cond.target || cond.value || "");
      return {
        actual: ownedCards.filter((c) => matchesThematicMotif(c, motif)).length,
        target: numVal || 1,
      };
    }

    case "stat_counter": {
      const key = String(cond.target || "");
      const rawVal = stats[key];
      const actual = typeof rawVal === "boolean" ? (rawVal ? 1 : 0) : Number(rawVal || 0);
      return { actual, target: numVal || 1 };
    }

    case "max_duplicates": {
      let maxCnt = 0;
      for (const c of ownedCards) {
        const cnt = resolveCardOwnedCount(state, c);
        if (cnt > maxCnt) maxCnt = cnt;
      }
      if (maxCnt === 0) {
        for (const v of Object.values(state?.collection || {})) {
          if (Number(v) > maxCnt) maxCnt = Number(v);
        }
      }
      return { actual: maxCnt, target: numVal || 5 };
    }

    case "has_motto":
      return { actual: state?.mottoCardId ? 1 : 0, target: 1 };

    case "custom": {
      const val = String(cond.target || cond.value || "").toLowerCase();
      if (val === "gallery_count") return { actual: Number((state?.gallery || []).length), target: numVal || 1 };
      if (val === "initial") return { actual: ownedCards.filter(matchesInitialCard).length, target: numVal || 1 };
      if (val === "verse") return { actual: ownedCards.filter(matchesVerseCard).length, target: numVal || 1 };
      if (val === "cipher") return { actual: ownedCards.filter(matchesCipherCard).length, target: numVal || 1 };
      if (val === "multiple_places" || val === "places_count") {
        return { actual: countDistinctOwnedPlaces(state, cards), target: numVal || 3 };
      }
      const keyStr = String(cond.target || cond.value || "");
      return { actual: keyStr && state?.trophies?.includes(keyStr) ? 1 : 0, target: 1 };
    }

    default:
      return { actual: 0, target: 1 };
  }
}

export function evaluateCondition(
  cond: TrophyCondition,
  state: TrophyEvalState | null | undefined,
  cards: readonly TrophyEvalCard[],
  extraContext?: TrophyEvalContext
): boolean {
  if (!cond || !cond.type) return false;
  const { actual, target } = getConditionMetric(cond, state, cards, extraContext);
  if (cond.operator === "==") return actual === target;
  if (cond.operator === "<=") return actual <= target;
  return actual >= target;
}

export function evaluateTrophy(
  trophy: TrophyItem,
  state: TrophyEvalState | null | undefined,
  cards: readonly TrophyEvalCard[],
  extraContext?: TrophyEvalContext
): boolean {
  if (!trophy) return false;
  if (state?.trophies?.includes(trophy.id)) return true;

  if (trophy.conditions && trophy.conditions.length > 0) {
    return trophy.conditions.every((cond) => evaluateCondition(cond, state, cards, extraContext));
  }

  if (trophy.requirement_type) {
    return evaluateCondition(
      {
        type: trophy.requirement_type as TrophyConditionType,
        value: trophy.requirement_value,
        target: String(trophy.requirement_value || ""),
      },
      state,
      cards,
      extraContext
    );
  }

  return false;
}

export function getTrophyProgress(
  trophy: TrophyItem,
  state: TrophyEvalState | null | undefined,
  cards: readonly TrophyEvalCard[]
): { current: number; target: number; percent: number } {
  if (state?.trophies?.includes(trophy.id)) {
    const primary = trophy.conditions?.[0];
    const targetVal = primary ? getConditionMetric(primary, state, cards).target : 1;
    const t = Math.max(1, targetVal);
    return { current: t, target: t, percent: 100 };
  }

  const conds = trophy.conditions || [];
  if (conds.length === 0) {
    return { current: 0, target: 1, percent: 0 };
  }

  if (conds.length === 1) {
    const { actual, target } = getConditionMetric(conds[0], state, cards);
    const safeTarget = Math.max(1, target);
    const clamped = Math.min(safeTarget, Math.max(0, actual));
    return {
      current: clamped,
      target: safeTarget,
      percent: Math.round((clamped / safeTarget) * 100),
    };
  }

  const ratios = conds.map((c) => {
    const { actual, target } = getConditionMetric(c, state, cards);
    return Math.min(1, Math.max(0, actual) / Math.max(1, target));
  });
  const avg = Math.round((ratios.reduce((s, r) => s + r, 0) / ratios.length) * 100);
  const doneCount = ratios.filter((r) => r >= 1).length;
  return { current: doneCount, target: conds.length, percent: avg };
}
