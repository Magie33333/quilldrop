-- ==============================================================================
-- QUILLDROP: 16 vizuálně a historicky ověřených otázek „Poznej středověké písmo“
-- (mode = 'script', game_kind = 'paleo') vázaných na ostré, publikované karty.
-- Vyvážení raw correct_index: 4× 0, 4× 1, 4× 2, 4× 3 (celkem 16 otázek).
-- Bezpečné pro opakované spuštění (idempotentní přes card_id + options->>'mode').
-- ==============================================================================

BEGIN;

-- 1) #27035 (850) · Karolinská minuskula [correct_index = 0]
INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '4d125b77-5783-432f-87d5-4bb622f4de79'::uuid,
  'paleo',
  'Poznej středověké písmo',
  'Prohlédněte si sken rukopisu a určete, o jaký historický typ písma se jedná:',
  'Ruadker scripsit',
  $${
    "mode": "script",
    "title_en": "Identify the Medieval Script",
    "intro_en": "Inspect the manuscript scan and identify which historical bookhand was used:",
    "translation_cs": "Ruadker napsal",
    "translation_en": "Ruadker wrote this",
    "choices": [
      ["🏛️", "Karolinská minuskula"],
      ["📜", "Gotická textura (formalis)"],
      ["✒️", "Gotická bastarda"],
      ["🖋️", "Gotická kurzíva (notula)"]
    ],
    "choices_en": [
      ["🏛️", "Carolingian Minuscule"],
      ["📜", "Gothic Textura (formata)"],
      ["✒️", "Gothic Bastarda"],
      ["🖋️", "Gothic Cursive (notula)"]
    ],
    "hint_en": "Look at the open, rounded minuscules with clear word separation and clubbed ascenders, without Gothic breaking.",
    "explanation_en": "9th-century Carolingian minuscule (here from mid-9th-century St. Gallen) stands out for its crisp, rounded, well-spaced letters and slightly thickened ascenders (b, d, h, l) without angular Gothic compression."
  }$$::jsonb,
  0,
  'Karolinská minuskula 9. století (st. gallenský okruh kol. 850) se vyznačuje čistými, oblými a oddělenými písmeny bez lomení tahů a mírně kyjovitě rozšířenými horními dříky (b, d, h, l).',
  'Všímejte si oblých, široce oddělených písmen a kyjovitých horních dotahů bez gotického lomení.',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '4d125b77-5783-432f-87d5-4bb622f4de79'::uuid AND status = 'published')
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '4d125b77-5783-432f-87d5-4bb622f4de79'::uuid
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'script'
  );

-- 2) #77214 (12. stol.) · Karolinská minuskula [correct_index = 2]
INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '49c884ad-dba9-45f4-b966-892b6b5c1c53'::uuid,
  'paleo',
  'Poznej středověké písmo',
  'Určete podle tvaru písmen na skenu, jakým písmem je tento raný kodex napsán:',
  'Huc caput et mentes inclinent pretereuntes, nubi volans ales, ad te rape nos animales.',
  $${
    "mode": "script",
    "title_en": "Identify the Medieval Script",
    "intro_en": "Identify the historical script shown in this early manuscript scan:",
    "translation_cs": "Ať zde kolemjdoucí skloní hlavu i mysl. Okřídlený, jenž létáš v oblacích, uchvať nás, živé bytosti, k sobě.",
    "translation_en": "Let those passing by bow their heads and minds here. O winged one flying in the clouds, snatch us living beings up to you.",
    "choices": [
      ["📜", "Gotická textura (formalis)"],
      ["✒️", "Gotická bastarda"],
      ["🏛️", "Karolinská minuskula"],
      ["🖋️", "Gotická kurzíva (notula)"]
    ],
    "choices_en": [
      ["📜", "Gothic Textura (formata)"],
      ["✒️", "Gothic Bastarda"],
      ["🏛️", "Carolingian Minuscule"],
      ["🖋️", "Gothic Cursive (notula)"]
    ],
    "hint_en": "Notice the unjoined upright round letters, tall unlooped ascenders, and gentle early-12th-century calligraphic ductus.",
    "explanation_en": "An elegant late Carolingian minuscule (early 12th century): individual letters still sit round and unlinked with vertical straight stems and clean gaps, before the angular Gothic compression took over."
  }$$::jsonb,
  2,
  'Pozdní karolinská minuskula počátku 12. století: oblé tvary jednotlivých písmen (o, c, e) a svislé dříky bez smyček si ještě uchovávají vzdušnou čitelnost před nástupem gotického stlačení a lámání.',
  'Sledujte kulaté tvary písmen (a, d, e, o), rovné svislé dříky bez smyček a zřetelné mezery.',
  'medium',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '49c884ad-dba9-45f4-b966-892b6b5c1c53'::uuid AND status = 'published')
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '49c884ad-dba9-45f4-b966-892b6b5c1c53'::uuid
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'script'
  );

-- 3) #62928 (1317, královna Eliška Rejčka) · Gotická textura (formalis) [correct_index = 1]
INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  'a291d400-598e-4361-ae12-401697c1134c'::uuid,
  'paleo',
  'Poznej středověké písmo',
  'Prohlédněte si slavnostní rukopis královny Alžběty a určete použitý typ písma:',
  '…constructus est ab illustri Elyzabeth, regina Bohemie et Polonie, liber iste.',
  $${
    "mode": "script",
    "title_en": "Identify the Medieval Script",
    "intro_en": "Examine this royal manuscript of Queen Elizabeth Richeza and identify the script:",
    "translation_cs": "…byla tato kniha vytvořena vznešenou Alžbětou, královnou českou a polskou.",
    "translation_en": "…this book was made by the illustrious Elizabeth, Queen of Bohemia and Poland.",
    "choices": [
      ["🏛️", "Karolinská minuskula"],
      ["📜", "Gotická textura (formalis)"],
      ["🖋️", "Gotická kurzíva (notula)"],
      ["🏛️", "Humanistická antikva"]
    ],
    "choices_en": [
      ["🏛️", "Carolingian Minuscule"],
      ["📜", "Gothic Textura (formata)"],
      ["🖋️", "Gothic Cursive (notula)"],
      ["🏛️", "Humanist Antiqua"]
    ],
    "hint_en": "Look at the dense vertical 'picket-fence' rhythm, broken diamond-like serifs, and stately liturgical execution.",
    "explanation_en": "Textbook Gothic Textura (liturgical bookhand from 1317): wide-nib vertical strokes broken sharply at top and bottom into diamond terminals create the classic dense 'woven texture' of high medieval choir books."
  }$$::jsonb,
  1,
  'Učebnicová slavnostní gotická textura (1317): svislé dříky psané širokým seříznutým brkem jsou nahoře i dole ostře zalamovány v kosočtverečná zakončení a vytvářejí hustý rytmus „tkaniny“.',
  'Všímejte si rytmické hradby svislých dříků s kosočtverečným zalomením bez smyček.',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = 'a291d400-598e-4361-ae12-401697c1134c'::uuid AND status = 'published')
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = 'a291d400-598e-4361-ae12-401697c1134c'::uuid
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'script'
  );

-- 4) #26809 (1330, misál) · Gotická textura (formalis) [correct_index = 3]
INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  'fa076549-62bf-41e3-bf78-24efb5c1a49e'::uuid,
  'paleo',
  'Poznej středověké písmo',
  'Jakým slavnostním písmem je zapsán tento bohatě zdobený misál?',
  '…est iste missalis scriptus et completus. Amen.',
  $${
    "mode": "script",
    "title_en": "Identify the Medieval Script",
    "intro_en": "Which ceremonial bookhand is used in this illuminated missal?",
    "translation_cs": "…byl tento misál napsán a dokončen. Amen.",
    "translation_en": "…this missal was written and completed. Amen.",
    "choices": [
      ["✒️", "Gotická bastarda"],
      ["🖋️", "Gotická kurzíva (notula)"],
      ["🏛️", "Humanistická antikva"],
      ["📜", "Gotická textura (formalis)"]
    ],
    "choices_en": [
      ["✒️", "Gothic Bastarda"],
      ["🖋️", "Gothic Cursive (notula)"],
      ["🏛️", "Humanist Antiqua"],
      ["📜", "Gothic Textura (formata)"]
    ],
    "hint_en": "Observe the monumental vertical minims with crisp diamond feet, gilded initial, and absence of cursive loops.",
    "explanation_en": "Monumental liturgical Gothic Textura (1330): towering, strictly ruled columns of angular broken strokes with diamond-shaped bases, reserved for altar missals and luxury Bibles."
  }$$::jsonb,
  3,
  'Monumentální oltářní gotická textura (1330): vysoké, pravidelně linkované sloupce lomeného písma s ostrými patkami a kosočtvercovým zakončením dříků jsou typické pro luxusní misály.',
  'Hledejte monumentální lomené svislé tahy s kosočtverečnými patkami a žádnou kurzívnost.',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = 'fa076549-62bf-41e3-bf78-24efb5c1a49e'::uuid AND status = 'published')
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = 'fa076549-62bf-41e3-bf78-24efb5c1a49e'::uuid
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'script'
  );

-- 5) #26810 (1351, Svatý Bernard) · Gotická textura (formalis) [correct_index = 0]
INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '03f9093c-880f-4619-8afa-f2129a2eedc4'::uuid,
  'paleo',
  'Poznej středověké písmo',
  'Podívejte se na černý text i rubrikovaný kolofon a určete druh použitého písma:',
  'Flagrat Bernhardus sacer in dictis quasi nardus, e quibus tractus liber est in scripta redactus.',
  $${
    "mode": "script",
    "title_en": "Identify the Medieval Script",
    "intro_en": "Look closely at both the black text and rubricated colophon and name the script:",
    "translation_cs": "Svatý Bernard ve svých výrocích voní jako nard, z nich byla tato kniha vybrána a písemně sestavena.",
    "translation_en": "Saint Bernard is fragrant in his sayings like nard; from them this book was drawn and put into writing.",
    "choices": [
      ["📜", "Gotická textura (formalis)"],
      ["🏛️", "Karolinská minuskula"],
      ["🖋️", "Gotická kurzíva (notula)"],
      ["🏛️", "Humanistická antikva"]
    ],
    "choices_en": [
      ["📜", "Gothic Textura (formata)"],
      ["🏛️", "Carolingian Minuscule"],
      ["🖋️", "Gothic Cursive (notula)"],
      ["🏛️", "Humanist Antiqua"]
    ],
    "hint_en": "Notice the strict rectilinear cadence, double-broken bows, and complete lack of looped ascenders.",
    "explanation_en": "Kaligraphic Gothic Textura (mid-14th century): uniform dark rhythm of compact angular minims, biting rounded bows between neighboring letters (de), and zero cursive loops."
  }$$::jsonb,
  0,
  'Kaligrafická gotická textura (polovina 14. století): hustý tmavý rytmus úzkých lomených písmen, typické srůstání sousedních oblých tahů (např. de) a naprostá absence kurzívních smyček.',
  'Sledujte lomené dříky, ostré úhly a zúžená písmena bez jakýchkoli smyček.',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '03f9093c-880f-4619-8afa-f2129a2eedc4'::uuid AND status = 'published')
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '03f9093c-880f-4619-8afa-f2129a2eedc4'::uuid
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'script'
  );

-- 6) #63208 (1334, Itálie) · Gotická rotunda [correct_index = 2]
INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '846cbd07-2ffb-4a64-9218-951d3a554ea7'::uuid,
  'paleo',
  'Poznej středověké písmo',
  'Tento jižní rukopis má nezvykle kulaté a široké gotické tvary. O jaký typ písma jde?',
  'Reddantur Christo laudes, quia hic expliciunt interpretaciones ebraycorum nominum.',
  $${
    "mode": "script",
    "title_en": "Identify the Medieval Script",
    "intro_en": "This southern codex features unusually broad, rounded Gothic forms. Which script is it?",
    "translation_cs": "Budiž vzdána chvála Kristu, neboť zde končí výklady hebrejských jmen.",
    "translation_en": "Let praise be given to Christ, for here end the interpretations of Hebrew names.",
    "choices": [
      ["📜", "Gotická textura (formalis)"],
      ["🖋️", "Gotická kurzíva (notula)"],
      ["⭕", "Gotická rotunda"],
      ["🏛️", "Humanistická antikva"]
    ],
    "choices_en": [
      ["📜", "Gothic Textura (formata)"],
      ["🖋️", "Gothic Cursive (notula)"],
      ["⭕", "Gothic Rotunda"],
      ["🏛️", "Humanist Antiqua"]
    ],
    "hint_en": "Italian Gothic bookhands retain wide, rounded arches (o, c, e, r rotunda) instead of northern narrow spikes.",
    "explanation_en": "Italian Gothic Rotunda (1334): unlike northern angular Textura, Italian rotunda keeps broad rounded bowls and short stems without spiky breaking, often using the rounded 2-shaped 'r rotunda'."
  }$$::jsonb,
  2,
  'Italská gotická rotunda (1334): na rozdíl od úzké severské textury si jižní rotunda zachovává široké oblé oblouky (c, e, o), krátké dříky bez ostrého bodání a hojné okrouhlé „r rotunda“.',
  'Porovnejte šířku a oblost oblouků se severskou texturou — v Itálii převládalo zaoblené gotické písmo.',
  'expert',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '846cbd07-2ffb-4a64-9218-951d3a554ea7'::uuid AND status = 'published')
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '846cbd07-2ffb-4a64-9218-951d3a554ea7'::uuid
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'script'
  );

-- 7) #27549 (1405, Adam) · Gotická bastarda [correct_index = 1]
INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '98d09908-fa9c-4e6c-9bca-4053e21c19b5'::uuid,
  'paleo',
  'Poznej středověké písmo',
  'Určete smíšený gotický typ písma s výrazným sklonem špiček pod řádek:',
  'Nomen scriptoris si scire velis, tibi prima / Littera cum quarta, denuo prima, duodena…',
  $${
    "mode": "script",
    "title_en": "Identify the Medieval Script",
    "intro_en": "Identify this hybrid Gothic bookhand featuring tapered descenders dipping below the baseline:",
    "translation_cs": "Chceš-li znát jméno písaře: první písmeno se čtvrtým, opět první a dvanácté [A-D-A-M]…",
    "translation_en": "If you wish to know the scribe's name, the first letter with the fourth, again the first, and the twelfth [A-D-A-M]…",
    "choices": [
      ["🏛️", "Karolinská minuskula"],
      ["✒️", "Gotická bastarda"],
      ["📜", "Gotická textura (formalis)"],
      ["🏛️", "Humanistická antikva"]
    ],
    "choices_en": [
      ["🏛️", "Carolingian Minuscule"],
      ["✒️", "Gothic Bastarda"],
      ["📜", "Gothic Textura (formata)"],
      ["🏛️", "Humanist Antiqua"]
    ],
    "hint_en": "Notice the combination of formal calligraphic rhythm with cursive pointed f/long-s tapering under the line and looped d/h.",
    "explanation_en": "Gothic Bastarda (1405): a classic semi-formal hybrid blending disciplined Gothic proportions with cursive traits—notably tapered fusiform descenders (f, long s) and looped stems on b, d, l."
  }$$::jsonb,
  1,
  'Gotická bastarda (1405): poloknižní smíšené písmo, které spojuje pečlivý řádkový rytmus s kurzívními prvky — především se zašpičatělými spodními dříky (f, dlouhé ſ) a smyčkovými tahy.',
  'Hledejte spojení úhledných gotických dříků se špičatými „vřetenovitými“ dlouhými ſ a f pod řádek.',
  'medium',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '98d09908-fa9c-4e6c-9bca-4053e21c19b5'::uuid AND status = 'published')
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '98d09908-fa9c-4e6c-9bca-4053e21c19b5'::uuid
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'script'
  );

-- 8) #77685 (1417, Budyšín / Jan Hus) · Gotická bastarda [correct_index = 3]
INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  'e047a8a1-9240-4d9b-b765-ff8422c353bb'::uuid,
  'paleo',
  'Poznej středověké písmo',
  'Prohlédněte si tento červeně orámovaný kolofon a určete druh gotického písma:',
  'Explicit tractatulus de ecclesia… Editus per magistrum Johannem de hussinecz.',
  $${
    "mode": "script",
    "title_en": "Identify the Medieval Script",
    "intro_en": "Inspect this red-ruled colophon and determine which Gothic script was employed:",
    "translation_cs": "Končí pojednání O církvi… Sepsal jej mistr Jan z Husince.",
    "translation_en": "Here ends the little treatise On the Church… Composed by Master Jan of Husinec.",
    "choices": [
      ["🏛️", "Karolinská minuskula"],
      ["📜", "Gotická textura (formalis)"],
      ["🏛️", "Humanistická antikva"],
      ["✒️", "Gotická bastarda"]
    ],
    "choices_en": [
      ["🏛️", "Carolingian Minuscule"],
      ["📜", "Gothic Textura (formata)"],
      ["🏛️", "Humanist Antiqua"],
      ["✒️", "Gothic Bastarda"]
    ],
    "hint_en": "Look at the broad vertical minims balanced by pointed cursive tails on 'f' and 's' and looped capitals/ascenders.",
    "explanation_en": "Středoevropská gotická bastarda (1417): silnější svislé tahy písmen i rubrikovaná výstavba připomínají knižní písmo, ale protáhlé zašpičatělé dříky f/ſ a zahnuté smyčky prozrazují bastardní duktus."
  }$$::jsonb,
  3,
  'Středoevropská gotická bastarda (1417): robustní tahy a pečlivé řádkování se blíží knižnímu písmu, ale vřetenovitě zašpičatělé dolní tahy dlouhého ſ/f a horní smyčky jsou typickým znakem bastardy.',
  'Porovnejte pevný knižní ráz písmen se špičatým protahováním ſ/f pod účaří.',
  'medium',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = 'e047a8a1-9240-4d9b-b765-ff8422c353bb'::uuid AND status = 'published')
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = 'e047a8a1-9240-4d9b-b765-ff8422c353bb'::uuid
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'script'
  );

-- 9) #27171 (1476, Magdalena Topplerin) · Gotická bastarda [correct_index = 0]
INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '80e21bed-a49c-46e3-ac8e-b92254b16313'::uuid,
  'paleo',
  'Poznej středověké písmo',
  'Určete typ písma v tomto pozdně středověkém rubrikovaném kolofonu z ženského kláštera:',
  '…hat geschriben soror Magdalena Toppleryn zu nucz dem Closter ze Medingen. Orate pro me.',
  $${
    "mode": "script",
    "title_en": "Identify the Medieval Script",
    "intro_en": "Identify the script used in this rubricated colophon from a late-medieval convent:",
    "translation_cs": "…napsala sestra Magdalena Topplerin ku prospěchu kláštera v Medingenu. Modlete se za mne.",
    "translation_en": "…Sister Magdalena Topplerin wrote it for the benefit of the convent of Medingen. Pray for me.",
    "choices": [
      ["✒️", "Gotická bastarda"],
      ["🏛️", "Karolinská minuskula"],
      ["📜", "Gotická textura (formalis)"],
      ["🏛️", "Humanistická antikva"]
    ],
    "choices_en": [
      ["✒️", "Gothic Bastarda"],
      ["🏛️", "Carolingian Minuscule"],
      ["📜", "Gothic Textura (formata)"],
      ["🏛️", "Humanist Antiqua"]
    ],
    "hint_en": "Notice the late-15th-century German vernacular bookhand combining upright Gothic minims with pointed descending ſ/f.",
    "explanation_en": "Pozdně gotická jihoněmecká bastarda (1476): velmi oblíbené klášterní knižní písmo pro lidové texty — spojuje zřetelné stojaté lomené tahy s vřetenovitě zašpičatělým ſ/f a dvoubříškovým a."
  }$$::jsonb,
  0,
  'Pozdně gotická bastarda (1476): typické klášterní knižní písmo pro pozdně středověké německé překlady — kombinuje pečlivě vykreslená těla písmen s protáhlými zašpičatělými dříky ſ a f.',
  'Sledujte spojení úhledných gotických těl písmen se špičatým zakončením dolních dříků.',
  'medium',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '80e21bed-a49c-46e3-ac8e-b92254b16313'::uuid AND status = 'published')
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '80e21bed-a49c-46e3-ac8e-b92254b16313'::uuid
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'script'
  );

-- 10) #27496 (1490, Čechy) · Gotická bastarda [correct_index = 2]
INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '8337a47a-c34e-4cae-be9b-326654f1ecf7'::uuid,
  'paleo',
  'Poznej středověké písmo',
  'Jakým typem písma je napsán tento staročeský závěr o svatém Erasmovi?',
  'Skonává se život svatého Erazma, dajž Pán Buoh ščestí a zdraví a po smrti věčný život, amen.',
  $${
    "mode": "script",
    "title_en": "Identify the Medieval Script",
    "intro_en": "Which script is employed in this Old Czech colophon on the Life of St. Erasmus?",
    "translation_cs": "Končí život svatého Erasma. Kéž Pán Bůh dá štěstí a zdraví a po smrti věčný život. Amen.",
    "translation_en": "The Life of St Erasmus comes to an end. May the Lord God grant happiness and health, and after death eternal life. Amen.",
    "choices": [
      ["🏛️", "Karolinská minuskula"],
      ["📜", "Gotická textura (formalis)"],
      ["✒️", "Gotická bastarda"],
      ["🏛️", "Humanistická antikva"]
    ],
    "choices_en": [
      ["🏛️", "Carolingian Minuscule"],
      ["📜", "Gothic Textura (formata)"],
      ["✒️", "Gothic Bastarda"],
      ["🏛️", "Humanist Antiqua"]
    ],
    "hint_en": "This canonical late-15th-century Czech vernacular script blends upright calligraphic discipline with looped ascenders and tapered descenders.",
    "explanation_en": "Česká gotická bastarda (kol. 1490) byla hlavním knižním písmem pro česky psané literární kodexy konce 15. století: spojuje pečlivý duktus bez divokého kurzívního propojování s typicky špičatým ſ/f a ohnutými smyčkami."
  }$$::jsonb,
  2,
  'Česká gotická bastarda (kol. 1490): vzorové pozdně gotické knižní písmo pro českojazyčné rukopisy, které spojuje ukázněná svislá těla písmen s protáhlým zašpičatělým ſ/f a otevřenými smyčkami.',
  'Typické pozdně středověké české literární písmo mezi přísnou texturou a rychlou kurzívou.',
  'medium',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '8337a47a-c34e-4cae-be9b-326654f1ecf7'::uuid AND status = 'published')
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '8337a47a-c34e-4cae-be9b-326654f1ecf7'::uuid
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'script'
  );

-- 11) #75372 (1401, NK ČR) · Gotická kurzíva (notula) [correct_index = 3]
INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  'c7935c04-03a0-4a3b-a437-a81f4cdc512e'::uuid,
  'paleo',
  'Poznej středověké písmo',
  'Sledujte rychlost tahu, smyčky a vázání písmen na skenu. O jaký druh písma se jedná?',
  'O scriptor, cessa, quia manus est tibi fessa.',
  $${
    "mode": "script",
    "title_en": "Identify the Medieval Script",
    "intro_en": "Observe the speed of execution, loops, and ligatures in this scan. Which script is it?",
    "translation_cs": "Písaři, přestaň, neboť máš unavenou ruku.",
    "translation_en": "O scribe, stop, for your hand is weary.",
    "choices": [
      ["🏛️", "Karolinská minuskula"],
      ["📜", "Gotická textura (formalis)"],
      ["🏛️", "Humanistická antikva"],
      ["🖋️", "Gotická kurzíva (notula)"]
    ],
    "choices_en": [
      ["🏛️", "Carolingian Minuscule"],
      ["📜", "Gothic Textura (formata)"],
      ["🏛️", "Humanist Antiqua"],
      ["🖋️", "Gothic Cursive (notula)"]
    ],
    "hint_en": "Notice the flowing, rapidly written joined letters, prominent loops on b/d/h/l, and lively scholar's hand.",
    "explanation_en": "Gothic Cursive / Notula (c. 1400): written swiftly without lifting the quill between every stroke, producing connected letters, slanted rhythm, and generous top and bottom loops."
  }$$::jsonb,
  3,
  'Gotická kurzíva neboli notula (kol. 1400): zběžné užitkové písmo psané plynulými tahy bez neustálého zvedání pera, s výrazným sklonem, vázáním znaků a smyčkami u dříků.',
  'Všímejte si spěšného rukopisu písaře, který spojuje písmena a kreslí smyčky na dříkách.',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = 'c7935c04-03a0-4a3b-a437-a81f4cdc512e'::uuid AND status = 'published')
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = 'c7935c04-03a0-4a3b-a437-a81f4cdc512e'::uuid
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'script'
  );

-- 12) #63688 (1410, Praha, Erhard de Egra) · Gotická kurzíva (notula) [correct_index = 1]
INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  'f992e2fc-67f4-49af-b293-ac7d31bef002'::uuid,
  'paleo',
  'Poznej středověké písmo',
  'Jakým zběžným univerzitním písmem zapsal pražský student svůj slavný povzdech?',
  'Et sic est finis harum fallaciarum. Scribo, bibo, comedo, suspendo, insanio, discere nolo.',
  $${
    "mode": "script",
    "title_en": "Identify the Medieval Script",
    "intro_en": "Which rapid university hand did this Prague student use for his famous complaint?",
    "translation_cs": "A tak je konec těchto logických klamů. Píšu, piju, jím, věším se, šílím — učit se nechci.",
    "translation_en": "And so ends this treatise on logical fallacies. I write, I drink, I eat, I hang myself, I go mad — I refuse to study.",
    "choices": [
      ["🏛️", "Karolinská minuskula"],
      ["🖋️", "Gotická kurzíva (notula)"],
      ["📜", "Gotická textura (formalis)"],
      ["🏛️", "Humanistická antikva"]
    ],
    "choices_en": [
      ["🏛️", "Carolingian Minuscule"],
      ["🖋️", "Gothic Cursive (notula)"],
      ["📜", "Gothic Textura (formata)"],
      ["🏛️", "Humanist Antiqua"]
    ],
    "hint_en": "Prague Arts Faculty lecture notes typically used fast, looped cursive shorthand for compact copying.",
    "explanation_en": "Univerzitní gotická kurzíva / notula (1410–1420): typická rychlá studentská ruka pražské fakulty svobodných umění se zřetelnými smyčkami (b, d, l), ligaturami a nepravidelnou výškou písmen."
  }$$::jsonb,
  1,
  'Pražská univerzitní gotická kurzíva / notula (1410–1420): typická rychlá studijní ruka s hojnými smyčkami na horních dříkách, vázanými skupinami písmen a lehkou zkratkovitostí.',
  'Studentské sešity z univerzitních přednášek nevznikaly slavnostní texturou, ale rychlým písmem.',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = 'f992e2fc-67f4-49af-b293-ac7d31bef002'::uuid AND status = 'published')
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = 'f992e2fc-67f4-49af-b293-ac7d31bef002'::uuid
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'script'
  );

-- 13) #26990 (1401, Přibík) · Gotická kurzíva (notula) [correct_index = 0]
INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  'e3ee747f-ecb6-4dea-965a-a97abef87dcb'::uuid,
  'paleo',
  'Poznej středověké písmo',
  'Určete typ písma použitého písařem Přibíkem jak v latinském, tak v českém verši:',
  'Qui scripta scripsit, Przybiko nomen habuit. Svatý Václave, rač své země obránce býti.',
  $${
    "mode": "script",
    "title_en": "Identify the Medieval Script",
    "intro_en": "Identify the script used by scribe Přibík across both the Latin and Old Czech verses:",
    "translation_cs": "Ten, kdo toto napsal, jmenoval se Přibík. Svatý Václave, rač být ochráncem své země.",
    "translation_en": "He who wrote these words was named Přibík. St Wenceslas, deign to be the protector of your land.",
    "choices": [
      ["🖋️", "Gotická kurzíva (notula)"],
      ["🏛️", "Karolinská minuskula"],
      ["📜", "Gotická textura (formalis)"],
      ["🏛️", "Humanistická antikva"]
    ],
    "choices_en": [
      ["🖋️", "Gothic Cursive (notula)"],
      ["🏛️", "Carolingian Minuscule"],
      ["📜", "Gothic Textura (formata)"],
      ["🏛️", "Humanist Antiqua"]
    ],
    "hint_en": "Notice the looped ascenders on d, b, l, flowing single-stroke connections, and elongated terminal strokes.",
    "explanation_en": "Česká gotická kurzíva / notula z přelomu 14. a 15. století: tenký plynulý tah pera, nápadné smyčky na písmenech d, b, l, v a dlouhé pružné dříky z, s, g, p."
  }$$::jsonb,
  0,
  'Česká gotická kurzíva (notula) z přelomu 14. a 15. století: pružné tenké tahy, bohaté smyčky na dříkách (d, b, l) a rychlé plynulé napojování sousedních liter bez ostrého kaligrafického lámání.',
  'Sledujte smyčky u d, b, l a štíhlý kurzívní duktus v latinském i červeném českém verši.',
  'medium',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = 'e3ee747f-ecb6-4dea-965a-a97abef87dcb'::uuid AND status = 'published')
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = 'e3ee747f-ecb6-4dea-965a-a97abef87dcb'::uuid
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'script'
  );

-- 14) #67699 (1467, Itálie) · Humanistická antikva [correct_index = 2]
INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '1e9fe6b0-9549-4423-b403-cc822628e6b6'::uuid,
  'paleo',
  'Poznej středověké písmo',
  'Podívejte se na čisté renesanční tvary včetně řecké formule a určete typ písma:',
  'Sit laus deo. Finis. Amen. τελεσ τελωσ.',
  $${
    "mode": "script",
    "title_en": "Identify the Medieval Script",
    "intro_en": "Look at these clean Renaissance letterforms paired with the Greek phrase and name the script:",
    "translation_cs": "Bohu budiž chvála. Konec. Amen. Konec, konec.",
    "translation_en": "Praise be to God. The end. Amen. End, end.",
    "choices": [
      ["📜", "Gotická textura (formalis)"],
      ["✒️", "Gotická bastarda"],
      ["🏛️", "Humanistická antikva"],
      ["🖋️", "Gotická kurzíva (notula)"]
    ],
    "choices_en": [
      ["📜", "Gothic Textura (formata)"],
      ["✒️", "Gothic Bastarda"],
      ["🏛️", "Humanist Antiqua"],
      ["🖋️", "Gothic Cursive (notula)"]
    ],
    "hint_en": "Spot the classical Roman square capitals (SIT LAUS DEO) alongside clear, rounded minuscules inspired by ancient ideals — plus humanist Greek.",
    "explanation_en": "Humanistická antikva (1467, Itálie): renesanční humanisté vědomě zavrhli „barbarské“ lomené gotické písmo, vrátili se k jasné minuskule a římské kapitále a do závěrů často přidávali i řecké „telos“."
  }$$::jsonb,
  2,
  'Renesanční humanistická antikva (1467): jasné, vzdušné a oblé tvary bez gotického lámání doplněné klasickou římskou kapitálou (SIT LAUS DEO) a humanistickým řeckým přípisem.',
  'Sledujte římskou kapitálu a čistou oblou minuskuli, ze které dodnes vychází naše knižní tisková písma.',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '1e9fe6b0-9549-4423-b403-cc822628e6b6'::uuid AND status = 'published')
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '1e9fe6b0-9549-4423-b403-cc822628e6b6'::uuid
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'script'
  );

-- 15) #67731 (1467, Florencie) · Humanistická antikva [correct_index = 1]
INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  'f53256d9-9cc9-4104-a5e7-123274649816'::uuid,
  'paleo',
  'Poznej středověké písmo',
  'Určete druh renesančního písma v tomto elegantním červeném kolofonu:',
  'Deo salutari meo semper gloria et gratie.',
  $${
    "mode": "script",
    "title_en": "Identify the Medieval Script",
    "intro_en": "Identify the Renaissance bookhand in this refined rubricated colophon:",
    "translation_cs": "Bohu, mému spasiteli, věčná sláva a milost.",
    "translation_en": "Never-ending glory and grace be to God, my saviour.",
    "choices": [
      ["📜", "Gotická textura (formalis)"],
      ["🏛️", "Humanistická antikva"],
      ["✒️", "Gotická bastarda"],
      ["🖋️", "Gotická kurzíva (notula)"]
    ],
    "choices_en": [
      ["📜", "Gothic Textura (formata)"],
      ["🏛️", "Humanist Antiqua"],
      ["✒️", "Gothic Bastarda"],
      ["🖋️", "Gothic Cursive (notula)"]
    ],
    "hint_en": "Notice the pure classical Roman majuscules (DEO SALUTARI MEO) and open, upright Florentine minuscules.",
    "explanation_en": "Florentská humanistická antikva (1467): dokonalé spojení antických římských verzálek v horních třech řádcích a lehce čitelné humanistické minuskule s rovným a a malým g."
  }$$::jsonb,
  1,
  'Italská renesanční humanistická antikva (1467): vrchol florentské kaligrafie spojující antickou římskou majuskuli (DEO SALUTARI MEO) s čistou, nepropojenou humanistickou minuskulí.',
  'Podívejte se na čistotu velkých římských písmen a jemné, oblé tvary malých písmen pod nimi.',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = 'f53256d9-9cc9-4104-a5e7-123274649816'::uuid AND status = 'published')
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = 'f53256d9-9cc9-4104-a5e7-123274649816'::uuid
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'script'
  );

-- 16) #76162 (1467, Itálie, Iohannes Michael Nagonius) · Humanistická antikva [correct_index = 3]
INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '33b78087-a750-45f3-910b-f7254880776c'::uuid,
  'paleo',
  'Poznej středověké písmo',
  'Jakým písmem se podepsal korunovaný básník a římský občan Jan Michail Nagonius?',
  'Finis. Eiusdem vestre sacre regie maiestatis servulus… civis Romanus et poeta laureatus.',
  $${
    "mode": "script",
    "title_en": "Identify the Medieval Script",
    "intro_en": "Which script did Poet Laureate and Roman citizen Iohannes Michael Nagonius use for his signature?",
    "translation_cs": "Konec. Týž služebníček Vašeho posvátného královského Veličenstva… římský občan a korunovaný básník.",
    "translation_en": "The end. The same humble servant of Your Sacred Royal Majesty… Roman citizen and poet laureate.",
    "choices": [
      ["📜", "Gotická textura (formalis)"],
      ["✒️", "Gotická bastarda"],
      ["🖋️", "Gotická kurzíva (notula)"],
      ["🏛️", "Humanistická antikva"]
    ],
    "choices_en": [
      ["📜", "Gothic Textura (formata)"],
      ["✒️", "Gothic Bastarda"],
      ["🖋️", "Gothic Cursive (notula)"],
      ["🏛️", "Humanist Antiqua"]
    ],
    "hint_en": "A Roman poet laureate in the late 15th century naturally flaunted classical epigraphic capitals and humanist script — even using two-tone ink.",
    "explanation_en": "Humanistická antikva (konec 15. století): dvoutónový modro-červený závěr s klasickými římskými verzálkami (FINIS, MAIESTATIS) a humanistickou rukou přesně odpovídá italské renesanci."
  }$$::jsonb,
  3,
  'Humanistická antikva (pozdní 15. století): italský renesanční humanista volí antické římské kapitály (FINIS, MAIESTATIS) a uhlazenou humanistickou ruku zvýrazněnou modrým a červeným inkoustem.',
  'Antická římská písmena v horní části a vzdušné renesanční tvary bez gotického lomení.',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '33b78087-a750-45f3-910b-f7254880776c'::uuid AND status = 'published')
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '33b78087-a750-45f3-910b-f7254880776c'::uuid
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'script'
  );

COMMIT;
