-- Idempotent seed for 36 curated Scribe's Mood (Nálada písaře) questions.
-- Safe to run in Supabase SQL Editor; skips cards that already have a structured mood row.
BEGIN;

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '88a4930a-21fd-42b3-91b3-c8fd6e66c8c9'::uuid,
  'mood',
  'Písařský povzdech',
  'Jakou emoci vyjadřuje písař, který v kolofonu spojuje latinu se staročeským veršem?',
  'Scriptor, iam cessa, naposledy pójdeš do lesa.',
  '{"mode":"mood","choices":[["🌲","Vyčerpání z práce a touhu vyrazit ven na svobodu"],["⚔️","Odhodlání bránit klášter před ozbrojeným přepadem"],["📚","Nedočkavost hned začít opisovat další objemný svazek"],["💰","Hněv nad nevyplacenou odměnou za pergamen"]],"choices_en":[["🌲","Exhaustion from labor and a longing to head outdoors into freedom"],["⚔️","Determination to defend the monastery against an armed raid"],["📚","Impatience to immediately begin copying another thick volume"],["💰","Anger over unpaid wages for parchment supplies"]],"title_en":"Scribe''s Sigh","intro_en":"What emotion does the scribe express by blending Latin with Old Czech verse in this colophon?","translation_cs":"Písaři, už přestaň, naposledy půjdeš do lesa.","translation_en":"Scribe, stop now, for the last time you will go into the woods.","explanation_en":"The Old Czech tag ''naposledy pójdeš do lesa'' (you will go to the woods) rhymes playfully with Latin ''cessa'' (stop), expressing relief at escaping months in the cold scriptorium.","hint_en":"Focus on the contrast between stopping writing and heading out into nature."}'::jsonb,
  0,
  'Staročeský přídavek „naposledy pójdeš do lesa“ vtipně rýmuje s latinským „cessa“ (přestaň) a vyjadřuje úlevu z konce dlouhého vysedávání v chladném skriptoriu.',
  'Soustřeďte se na kontrast mezi výzvou přestat psát a odchodem do přírody.',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '88a4930a-21fd-42b3-91b3-c8fd6e66c8c9'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '88a4930a-21fd-42b3-91b3-c8fd6e66c8c9'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  'c7935c04-03a0-4a3b-a437-a81f4cdc512e'::uuid,
  'mood',
  'Unavená ruka písaře',
  'Jaké rozpoložení prozrazuje osobní dodatek po zbožném požehnání na konci opisu?',
  'Sit Deus benedictus in secula seculorum. Et est finis. O scriptor, cessa, quia manus est tibi fessa.',
  '{"mode":"mood","choices":[["✍️","Úlevu po fyzickém vyčerpání a bolavých prstech"],["😠","Rozhořčení nad cenzurními škrty v předloze"],["🏆","Pýchu nad dokonalou výzdobou iniciál zlatem"],["🤫","Snahu utajit před čtenáři své skutečné jméno"]],"choices_en":[["✍️","Relief mingled with physical fatigue and aching fingers"],["😠","Indignation over censorial erasures in the exemplar"],["🏆","Pride in the lavish gold illumination of the initials"],["🤫","An effort to conceal his true identity from readers"]],"title_en":"The Scribe''s Weary Hand","intro_en":"What state of mind is revealed by the personal remark following the pious blessing?","translation_cs":"Bůh budiž požehnán na věky věků. A je konec. Písaři, přestaň, neboť máš unavenou ruku.","translation_en":"Blessed be God for ever and ever. And it is the end. O scribe, stop, for your hand is weary.","explanation_en":"The closing rhyme ''cessa / fessa'' (stop / weary) is one of the most candid medieval laments over the physical strain on a scribe''s hand after weeks of quill work.","hint_en":"Notice the phrase ''manus est tibi fessa'' right at the end of the verse."}'::jsonb,
  0,
  'Závěrečný rým „cessa / fessa“ (přestaň / unavená) patří k nejupřímnějším písařským povzdechům nad fyzickou námahou ruky po týdnech psaní husím brkem.',
  'Všimněte si spojení „manus est tibi fessa“ na samém konci latinské věty.',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = 'c7935c04-03a0-4a3b-a437-a81f4cdc512e'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = 'c7935c04-03a0-4a3b-a437-a81f4cdc512e'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '718e867d-1596-41cd-9540-e3c2c994f02f'::uuid,
  'mood',
  'Čáslavská bible před adventem',
  'Jaké pocity provázely písaře v Čáslavi při dokončování rozsáhlé bible roku 1474?',
  'Annus Domini 74 nunc cursitabat, et manus lassa laboriose fini appropinquabat. Porro in adventu Christi dominicam quam ante secundam, Czaslavia bibliam vere hanc probat terminandam. In extremo et adventu, Christe, miserum solve a cruciatu.',
  '{"mode":"mood","choices":[["🙏","Velkou tělesnou únavu spojenou s pokornou modlitbou za spásu"],["🍷","Bujarou radost vyzývající mecenáše k hostině s vínem"],["⚡","Hněv a hrozbu kletbou každému, kdo by bibli poškodil"],["🏃","Spěch uniknout před morem do jiného skriptoria"]],"choices_en":[["🙏","Deep physical exhaustion paired with a humble prayer for salvation"],["🍷","Rowdy joy summoning his patron to a wine feast"],["⚡","Wrath threatening a curse on anyone who damages the Bible"],["🏃","Haste to flee a plague outbreak into another scriptorium"]],"title_en":"Čáslav Bible Before Advent","intro_en":"What feelings accompanied the Čáslav scribe as he finished copying a large Bible in 1474?","translation_cs":"Právě probíhal rok Páně [14]74 a unavená ruka se namáhavě blížila ke konci. V adventu před druhou nedělí Čáslav dosvědčuje, že tato bible má být skutečně dokončena. A při posledním příchodu, Kriste, vysvoboď ubohého z muk.","translation_en":"The year of the Lord [14]74 was running its course, and the weary hand was laboriously drawing near to the end. In Advent before the second Sunday, Čáslav bears witness that this Bible is truly to be completed. And at the final Advent, O Christ, free this wretched man from torment.","explanation_en":"The scribe vividly describes his weary, toiling hand (''manus lassa laboriose''), then turns the Advent motif into an earnest plea for Christ''s mercy at the Last Judgement.","hint_en":"Connect the phrase ''manus lassa'' with the closing plea addressed to Christ."}'::jsonb,
  0,
  'Písař nejprve realisticky líčí namáhavý dojezd znavené ruky („manus lassa laboriose“) a vzápětí obrací adventní motiv k osobní prosbě o Kristovu milost při Posledním soudu.',
  'Spojte si výraz „manus lassa“ s poslední větou adresovanou Kristu.',
  'medium',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '718e867d-1596-41cd-9540-e3c2c994f02f'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '718e867d-1596-41cd-9540-e3c2c994f02f'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '56418f6b-0233-4157-adaa-de6054c0fae6'::uuid,
  'mood',
  'Upřímný Henreich',
  'Co dodává německá vsuvka písaře Henreicha uprostřed tradičních latinských chvalozpěvů?',
  'Deo gracias. Es ist genug gewest. Finito libro sit laus et gloria Cristo. Amen sprach Henreich.',
  '{"mode":"mood","choices":[["😓","Upřímné vydechnutí a úlevu, že už té práce bylo opravdu dost"],["🧐","Pedantskou poznámku ke gramatickým chybám v latinském originálu"],["💘","Skryté vyznání lásky dívce jménem Anna"],["🛡️","Zbožnou výzvu k obraně města před husitským vojskem"]],"choices_en":[["😓","Blunt relief and candid exhaustion that the long toil was finally enough"],["🧐","A pedantic note correcting Latin grammar in the exemplar"],["💘","A veiled confession of love to a young woman"],["🛡️","A pious call to defend the town against an approaching army"]],"title_en":"Candid Henreich","intro_en":"What tone does Henreich''s vernacular German interjection add amid standard Latin praise?","translation_cs":"Bohu díky. Už toho bylo dost. Po skončení knihy chvála a sláva Kristu. Amen, řekl Henreich.","translation_en":"Thanks be to God. It has been enough. With the book finished, praise and glory to Christ. Amen said Henreich.","explanation_en":"Tucked between two solemn Latin formulas, Henreich slipped in a blunt human sigh: ''Es ist genug gewest'' (''That was quite enough'') — a refreshingly candid glimpse of scribal fatigue.","hint_en":"Look at the short German sentence right after ''Deo gracias''."}'::jsonb,
  0,
  'Mezi dvě úctyhodné latinské formule vpašoval písař Henreich lidské lidové vydechnutí „Es ist genug gewest“ („Už toho bylo dost“) – vzácně upřímný moment středověkého vyčerpání.',
  'Podívejte se na německou větu hned za prvním „Deo gracias“.',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '56418f6b-0233-4157-adaa-de6054c0fae6'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '56418f6b-0233-4157-adaa-de6054c0fae6'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '0c0405dc-c185-42e2-91b8-e8d950facf30'::uuid,
  'mood',
  'Jan chce víno',
  'Jaký tón zvolil písař Jan při formulování svého závěrečného přání?',
  'Iohannes vult bibere vinum. Si non dabis, confundaris, sed si dabis, bonus eris.',
  '{"mode":"mood","choices":[["🍷","Žertovné vydírání a šibalskou žádost o sklenku dobrého vína"],["⛪","Přísné liturgické poučení o zdrženlivosti při půstu"],["😔","Skleslou omluvu za rozmazaný inkoust na posledním listu"],["📜","Formální soupis klášterních desátků z vinic"]],"choices_en":[["🍷","Playful teasing and cheeky bargaining for a cup of wine"],["⛪","A strict liturgical sermon on fasting and abstinence"],["😔","A gloomy apology for smudged ink on the final leaf"],["📜","A formal inventory of monastic vineyard tithes"]],"title_en":"John Wants Wine","intro_en":"What tone did the scribe John adopt when framing his closing demand?","translation_cs":"Jan chce pít víno. Jestli nedáš, budeš zahanben, ale jestli dáš, budeš dobrý.","translation_en":"John wants to drink wine. If you do not give him any, shame on you; but if you do, you will be a good man.","explanation_en":"John humorously confronts the reader or patron with a stark choice: pour him wine and be praised as ''good'', or refuse and face shame (''confundaris''). Classic 15th-century wit.","hint_en":"Notice the playful ''if you don''t give… if you do give…'' bargain."}'::jsonb,
  0,
  'Jan vtipně staví mecenáše či čtenáře před jasnou volbu: buď mu nalije víno a bude „bonus“, nebo sklidí hanbu („confundaris“). Studentský humor 15. století v plné síle.',
  'Všimněte si podmínkové hříčky „jestli nedáš… jestli dáš…“.',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '0c0405dc-c185-42e2-91b8-e8d950facf30'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '0c0405dc-c185-42e2-91b8-e8d950facf30'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  'f62142ca-b1b3-45c1-8b3c-2e40f535e793'::uuid,
  'mood',
  'Rukama, ne nohama',
  'Jaká nálada sálá z tohoto kolofonu, kde se mísí vděčnost, žízeň i rozpustilý verš?',
  'Explicit hoc totum, infunde, da mihi potum. Chvála buď milému bohu, že sem dokonal. Scriptori pro penna detur formosa puella. Explicit liber per manus et non per pedes.',
  '{"mode":"mood","choices":[["🎉","Rozpustilá bujarost, humor a radostné uvolnění po dokončení knihy"],["🧊","Chladný a úsečný byrokratický záznam bez špetky emocí"],["🙏","Kajícné pokání nad marnivostí světských radovánek"],["⚔️","Rozhořčená polemika proti cizím překladatelům Bible"]],"choices_en":[["🎉","High-spirited exuberance, humor, and joyful release after finishing"],["🧊","Cold, clipped bureaucratic record devoid of personal emotion"],["🙏","Penitent remorse over the vanity of earthly pleasures"],["⚔️","A fierce polemic against rival Bible translators"]],"title_en":"By Hands, Not Feet","intro_en":"What mood radiates from this colophon blending gratitude, thirst, and cheeky verse?","translation_cs":"Tímto všechno končí, nalej, dej mi napít. Chvála buď milému Bohu, že jsem dokončil. Písaři ať je za práci perem dána krásná dívka. Končí kniha napsaná rukama, a ne nohama.","translation_en":"Here ends the whole work, pour, give me a drink. Praise be to dear God that I have finished. May a pretty girl be given to the scribe for his penwork. Written by hands, not feet.","explanation_en":"The scribe strung four beloved tropes into one exuberant celebration: thanking God, demanding a drink, wishing for a pretty girl, and joking that he wrote by hand rather than foot.","hint_en":"Follow the rapid chain of wishes from a drink to a pretty girl and a closing joke."}'::jsonb,
  0,
  'Písař spojil hned čtyři oblíbené formule do jedné gejzírové oslavy: děkování Bohu, žádost o pití („da mihi potum“), prosbu o hezkou dívku i šprým o psaní rukama a nikoliv nohama.',
  'Sledujte sled přání od nápoje přes krásnou dívku až po žert na konci.',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = 'f62142ca-b1b3-45c1-8b3c-2e40f535e793'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = 'f62142ca-b1b3-45c1-8b3c-2e40f535e793'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '268ca36c-b5e0-4bbd-94f3-a1fe3030758a'::uuid,
  'mood',
  'Odměna za pero',
  'Co prozrazuje osobní přání písaře připojené na závěr rukopisu?',
  'Expliciunt historie super rubricam, que dicitur Rota in medio rote. Detur pro penna scriptori pulchra puella et suam predilectam et suam amatissimam.',
  '{"mode":"mood","choices":[["💘","Hravá milostná touha a světské snění za odměnu po dřině"],["📖","Hluboké teologické vytržení nad proroctvím Ezechielovým"],["😡","Zloba na zadavatele, který nedodal slíbené červené barvivo"],["🕯️","Úzkost z blížícího se konce života a strach ze soudu"]],"choices_en":[["💘","Playful romantic longing and earthly daydreaming after hard work"],["📖","Deep theological rapture over Ezekiel''s prophetic vision"],["😡","Anger at a patron who failed to supply promised red rubric ink"],["🕯️","Anxiety over approaching death and fear of judgement"]],"title_en":"Reward for the Pen","intro_en":"What does the scribe''s personal closing wish reveal about his mood?","translation_cs":"Končí historie k rubrice zvané Kolo uprostřed kola. Za práci perem kéž je písaři dána krásná dívka, jeho milovaná a nejmilejší.","translation_en":"Here end the histories on the rubric called Wheel within the Wheel. May a fair girl be given to the scribe for his pen, his beloved and dearest.","explanation_en":"The scribe amplifies the traditional verse ''Detur pro penna scriptori pulchra puella'' with ''most beloved and dearest'', turning a stock student joke into genuine romantic longing.","hint_en":"Look closely at the words ''pulchra puella'' and ''amatissimam''."}'::jsonb,
  0,
  'Známé písařské dvojverší „Detur pro penna scriptori pulchra puella“ tady autor ještě zintenzivnil slovy „nejmilejší a nejdražší“ – z žertovného bonmotu prosakuje upřímný osobní cit.',
  'Věnujte pozornost slovům „pulchra puella“ a „amatissimam“.',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '268ca36c-b5e0-4bbd-94f3-a1fe3030758a'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '268ca36c-b5e0-4bbd-94f3-a1fe3030758a'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '60765f78-7fab-4a60-bb59-93197f9d6d1a'::uuid,
  'mood',
  'Srdečná vzpomínka na Markétku',
  'Jaký cit vede písařovu ruku v tomto krátkém staročeském přípisu?',
  'Ma myla Margetko serdeczna racz twa mylost semnow byti.',
  '{"mode":"mood","choices":[["💌","Něžná osobní náklonnost a tichá milostná prosba"],["⚖️","Formální úřední pozdrav šlechtické kanceláři"],["😤","Výčitka kolegyni z dílny za ztracený nůž na brky"],["📜","Zkouška nově namíchaného duběnkového inkoustu bez významu"]],"choices_en":[["💌","Tender personal affection and a quiet romantic plea"],["⚖️","A formal chancery salutation to a noble lady"],["😤","A reproach to a workshop companion for a lost penknife"],["📜","A meaningless pen trial testing freshly mixed oak-gall ink"]],"title_en":"Heartfelt Words to Margetka","intro_en":"What emotion guides the scribe''s hand in this short Old Czech marginal note?","translation_cs":"Má milá Margetko, srdečná rač tvá milost se mnou býti.","translation_en":"My dear Margetka, may your heartfelt grace and love abide with me.","explanation_en":"This intimate Old Czech note (''My dear, heartfelt Margetka'') preserves a rare personal confession on parchment rather than a stock Latin formula.","hint_en":"The words ''heartfelt'' and ''be with me'' point to a deeply personal bond."}'::jsonb,
  0,
  'Staročeský vzkaz „Má milá Margetko srdečná“ je vzácným soukromým vyznáním na okraji kodexu – místo latinské modlitby či kletby zůstala na pergamenu tichá vzpomínka na konkrétní ženu.',
  'Slova „srdečná“ a „tvá milost se mnou býti“ ukazují na velmi osobní vztah.',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '60765f78-7fab-4a60-bb59-93197f9d6d1a'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '60765f78-7fab-4a60-bb59-93197f9d6d1a'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '4bea2707-f356-4ec3-8aa6-f127c480a0ee'::uuid,
  'mood',
  'Vzkaz tajemné B.',
  'Jaké rozpoložení se skrývá v těchto pouhých čtyřech staročeských slovech?',
  'Pomny nan mila B.',
  '{"mode":"mood","choices":[["💭","Tichý stesk a intimní prosba o vzpomínku od blízké osoby"],["🔔","Upomínka klášterního správce na nesplacený dluh"],["⚔️","Šifrované bojové heslo pro noční hlídku"],["😤","Podrážděná poznámka korektora k chybějící kapitole"]],"choices_en":[["💭","Quiet longing and an intimate plea not to be forgotten by a loved one"],["🔔","A monastic steward''s reminder about an unpaid debt"],["⚔️","A coded watchword for a night garrison"],["😤","An irritated proofreader''s note about a missing chapter"]],"title_en":"A Note to Secret B.","intro_en":"What sentiment lies hidden in these four brief Old Czech words?","translation_cs":"Pamatuj na něj, milá B.","translation_en":"Remember him, dear B.","explanation_en":"Addressed solely to an initial (''dear B.''), this four-word plea captures a poignant moment of human tenderness and fear of being forgotten.","hint_en":"Notice the intimate address ''dear B.'' and the plea ''remember''."}'::jsonb,
  0,
  'Tichá prosba adresovaná jen iniciálou „milá B.“ zachycuje okamžik lidské blízkosti a touhy, aby na autora nezapomněla žena (či přítel) v době odloučení.',
  'Všimněte si oslovení „milá B.“ a slovesa „pomni“ (pamatuj).',
  'medium',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '4bea2707-f356-4ec3-8aa6-f127c480a0ee'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '4bea2707-f356-4ec3-8aa6-f127c480a0ee'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  'e03406a2-e6d5-4e5e-9be3-2e6320eb8809'::uuid,
  'mood',
  'Zimnic jako v Praze sklepů',
  'Jakým způsobem brání autor tuto knihu před případným zlodějem?',
  'Explicit Katho Anno domini millesimo quadringentesimo nono sabbato post festum Prisce virginis gloriose. Kdož tyto kniehy ukradne mne, bódaj myel tolik zymnyc, jako jest v praze pyvnic.',
  '{"mode":"mood","choices":[["🔥","Břitkou kletbou zabalenou do typického staročeského šprýmu"],["🕊️","Křesťanským odpuštěním každému, kdo si rukopis odnese"],["🍺","Pozvánkou pro všechny písaře do pražských pivnic na oslavu"],["😢","Lamentem nad ztracenými knihami, které vyhořely v Praze"]],"choices_en":[["🔥","A sharp protective curse wrapped in witty Bohemian humor"],["🕊️","Christian forgiveness toward anyone who carries the book away"],["🍺","An open invitation to gather scribes in Prague''s taverns"],["😢","Lamentation over lost volumes destroyed in a Prague fire"]],"title_en":"Fevers Like Cellars in Prague","intro_en":"How does the scribe defend this codex against potential book thieves?","translation_cs":"Končí Katho léta Páně 1409… Kdo mi tyto knihy ukradne, ať má tolik zimnic, kolik je v Praze sklepů.","translation_en":"Here ends Cato in 1409… Whoever steals these books from me, let him suffer as many fevers as there are beer cellars in Prague.","explanation_en":"The scribe blends real hostility toward thieves (''may he catch fevers'') with local Prague wit — counting the famously numerous cellars and taverns across the city.","hint_en":"Look at the clause ''whoever steals these books'' and the rhyme between fevers and cellars."}'::jsonb,
  0,
  'Písař mistrně spojuje hněvné varování před krádeží („bódaj myel tolik zymnyc“) s úsměvným pražským přirovnáním ke stovkám městských sklepů a pivnic.',
  'Všímejte si spojení „kdož tyto kniehy ukradne“ a rýmu „zymnyc / pyvnic“.',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = 'e03406a2-e6d5-4e5e-9be3-2e6320eb8809'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = 'e03406a2-e6d5-4e5e-9be3-2e6320eb8809'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '8c22eafb-fc35-4e02-aef1-05ad70d51850'::uuid,
  'mood',
  'Kletba Vyššího Brodu',
  'Jaký tón zní z latinského zápisu hájícího majetek cisterciáckého kláštera?',
  'Liber sancte Marie in Hohenfuert. Non videat Christum, qui librum subtrahat istum. Amen, amen.',
  '{"mode":"mood","choices":[["⚡","Přísné duchovní varování a nekompromisní kletbu na zloděje"],["🎓","Učeneckou hrdost nad kvalitou vyšebrodské latiny"],["😊","Přátelskou nabídku zapůjčení knihy sousedním klášterům"],["🍷","Žertovnou prosbu o přípitek na zdraví opata"]],"choices_en":[["⚡","A stern spiritual warning and uncompromising curse upon thieves"],["🎓","Scholarly pride in the elegance of Vyšší Brod Latinity"],["😊","A friendly offer to lend the codex to neighboring houses"],["🍷","A jocular request for a toast to the abbot''s health"]],"title_en":"Curse of Vyšší Brod","intro_en":"What tone resonates in this Latin inscription protecting the Cistercian monastery''s property?","translation_cs":"Kniha svaté Marie ve Vyšším Brodě. Ať nevidí Krista ten, kdo tuto knihu vezme. Amen, amen.","translation_en":"The book of St Mary at Vyšší Brod. May he never behold Christ who steals this book. Amen, amen.","explanation_en":"The doubled ''Amen, amen'' seals the spiritual penalty: anyone who steals the codex risks eternal damnation (''never behold Christ'').","hint_en":"What awaits the person who ''subtrahat'' (takes away) this book?"}'::jsonb,
  0,
  'Dvojité „Amen, amen“ podtrhuje vážnost duchovní sankce: ztráta věčné blaženosti („ať nevidí Krista“) měla odradit každého nenechavce v klášterní knihovně.',
  'Co hrozí tomu, kdo „librum subtrahat istum“ (odnese tuto knihu)?',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '8c22eafb-fc35-4e02-aef1-05ad70d51850'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '8c22eafb-fc35-4e02-aef1-05ad70d51850'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  'a64b1f45-b414-4ee4-97b4-b4f9cf51f8ce'::uuid,
  'mood',
  'Kárání pomlouvačů',
  'Jaký postoj zaujímá písař v závěrečném dvojverší převzatém od sv. Augustina?',
  'Explicit Ocultus, finitus sabato post Laurencii. Quisquis amat dictis absentum rodere vitam, hanc mensam indignam noverit esse sibi.',
  '{"mode":"mood","choices":[["⚖️","Morální přísnost a ostré odsouzení pomlouvačů u společného stolu"],["🍺","Veselou výzvu k družným debatám v klášterním refektáři"],["🥱","Únavu z nekonečného přepisování kázání sv. Vavřince"],["🙏","Úpěnlivou prosbu o modlitbu za zemřelého představeného"]],"choices_en":[["⚖️","Moral sternness and sharp rebuke of slanderers at the common table"],["🍺","A cheerful call for lively chatter in the monastic refectory"],["🥱","Weariness from endlessly copying St Lawrence''s sermons"],["🙏","An urgent plea for prayers for a deceased prior"]],"title_en":"Rebuking Slanderers","intro_en":"What stance does the scribe take in the closing couplet borrowed from St Augustine?","translation_cs":"Končí Ocultus… Kdokoli rád svými slovy očerňuje nepřítomné, ať ví, že není hoden tohoto stolu.","translation_en":"Here ends Ocultus… Whoever loves to gnaw at the lives of the absent with words, let him know this table is unworthy of him.","explanation_en":"This famous couplet from Augustine''s dining room warns anyone who ''gnaws at the reputation of the absent'' that he is unfit for fellowship at table.","hint_en":"Notice ''rodere vitam'' (gnawing at others'' lives) and ''indignam'' (unworthy)."}'::jsonb,
  0,
  'Slavný nápis z refektáře sv. Augustina varuje každého, kdo „ohlodává pověst nepřítomných“, že nepatří ke společnému stolu. Písař tak dává svému zápisu mravně káravý akcent.',
  'Všimněte si slovesa „rodere“ (ohlodávat / očerňovat) a slova „indignam“ (nehoden).',
  'medium',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = 'a64b1f45-b414-4ee4-97b4-b4f9cf51f8ce'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = 'a64b1f45-b414-4ee4-97b4-b4f9cf51f8ce'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '317aa5bf-1238-41b5-b576-96c7079b5d14'::uuid,
  'mood',
  'Viklef v hlavě',
  'S jakým postojem připojuje český písař poznámku na konec spisu Jana Viklefa?',
  'Explicit tractatus de materia et forma Magistri Iohannes Vycleph o wicleff wycleff negednomu ty hlawu zwycless.',
  '{"mode":"mood","choices":[["🤨","Ironické pousmání a ostražitý povzdech nad tím, jak Viklef mate hlavy"],["🙏","Slepé a nekritické uctívání bez jediné pochyby"],["😴","Nudu z jednoduchého a příliš srozumitelného výkladu"],["😡","Snahu okamžitě rukopis spálit jako bezcenný papír"]],"choices_en":[["🤨","Wry irony and wary amusement at how deeply Wycliffe unsettles minds"],["🙏","Blind, unquestioning veneration without a trace of critical distance"],["😴","Boredom with a treatise too simple to challenge a student"],["😡","Rage urging that the manuscript be burned immediately"]],"title_en":"Wycliffe Turning Heads","intro_en":"With what attitude does the Czech scribe add his closing remark to John Wycliffe''s treatise?","translation_cs":"Končí traktát O látce a tvaru mistra Jana Viklefa. Ó, Viklefe, Viklefe, nejednomu ty hlavu zvikláš.","translation_en":"Here ends the treatise On Matter and Form by Master John Wycliffe. O Wycliffe, Wycliffe, you will rattle more than one person''s head.","explanation_en":"The bilingual pun ''Wycleff – zvikláš'' (you will shake/confuse heads) is a celebrated echo of Prague university debates, combining dry humor with wary foresight.","hint_en":"Focus on the wordplay linking ''Wycleff'' with ''zwycless'' (unsettle/rattle)."}'::jsonb,
  0,
  'Slovní hříčka „Wycleff – hlavu zwycless (zvikláš)“ je jedním z nejznámějších ohlasů husitských univerzitních sporů: písař s lehkým úšklebkem předpovídá, jak moc filosofie anglického mistra zamotá lidem hlavu.',
  'Zaměřte se na zvukovou hříčku mezi jménem „wicleff“ a slovesem „zwycless“.',
  'medium',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '317aa5bf-1238-41b5-b576-96c7079b5d14'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '317aa5bf-1238-41b5-b576-96c7079b5d14'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  'dd4e6375-26f4-4922-8161-700d310a93c3'::uuid,
  'mood',
  'Prosba o ochranu pravdy',
  'Jaké citové pohnutí vede písaře v tomto českém zvolání z doby náboženských zápasů?',
  'Milý Bože, nedaj pravdy tlačiti nevěrnému Antikristovi.',
  '{"mode":"mood","choices":[["🛡️","Naléhavou úzkost o pravdu a bojovnou prosbu o Boží pomoc"],["😌","Lhostejný klid bez zájmu o dění v království"],["🍻","Žertovné popichování kamaráda ze skriptoria"],["💰","Prosbu o finanční příspěvek na opravu střechy"]],"choices_en":[["🛡️","Urgent anxiety for truth and a fervent prayer for divine protection"],["😌","Detached serenity unconcerned with conflicts in the realm"],["🍻","Lighthearted teasing aimed at a companion scribe"],["💰","A petition for alms to repair the scriptorium roof"]],"title_en":"Plea Against Antichrist","intro_en":"What emotion moves the scribe in this Czech outcry from an era of religious strife?","translation_cs":"Milý Bože, nedej pravdy utlačovat nevěrnému Antikristovi.","translation_en":"Dear God, do not allow the faithless Antichrist to oppress the truth.","explanation_en":"Short yet charged with urgency, this prayer reflects early 15th-century Hussite Bohemia, appealing directly to God to shield truth from oppression.","hint_en":"Notice the forceful words ''oppress the truth'' and ''faithless Antichrist''."}'::jsonb,
  0,
  'Stručná, ale vypjatá modlitba odráží atmosféru husitských Čech na počátku 15. století: autor se úpěnlivě obrací k Bohu jako k ochránci pravdy před útlakem.',
  'Všimněte si silných slov „pravdy tlačiti“ a „nevěrnému Antikristovi“.',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = 'dd4e6375-26f4-4922-8161-700d310a93c3'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = 'dd4e6375-26f4-4922-8161-700d310a93c3'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  'aa758d2a-6930-46fa-8a8a-66ddca3101c7'::uuid,
  'mood',
  'Velké tajemství',
  'S jakým záměrem a rozpoložením připojil písař k textu tuto krátkou instrukci?',
  'Serva istud secrete, quia secretum magnum est.',
  '{"mode":"mood","choices":[["🤫","Spikleneckou obezřetnost a snahu uchránit vzácné vědění"],["📢","Přání rozhlásit recepturu z kazatelny všem farníkům"],["😩","Lítost nad tím, že pergamen nestačil na celý traktát"],["⚖️","Znechucení nad nekvalitním překladem z řečtiny"]],"choices_en":[["🤫","Conspiratorial caution guarding rare knowledge from outsiders"],["📢","Eagerness to proclaim the recipe from the parish pulpit"],["😩","Regret that the parchment ran short before the treatise ended"],["⚖️","Disgust over a clumsy translation from Greek"]],"title_en":"A Great Secret","intro_en":"With what intention and disposition did the scribe attach this brief instruction?","translation_cs":"Uchovej to v tajnosti, protože je to velké tajemství.","translation_en":"Keep this secret, because it is a great secret.","explanation_en":"The injunction ''Serva istud secrete'' often protected prized alchemical, medical, or craft secrets from prying eyes.","hint_en":"The key Latin words are ''secrete'' and ''secretum''."}'::jsonb,
  0,
  'Výzva „Serva istud secrete“ provázela alchymistické, lékařské či technické zápisky, jejichž hodnotu si autor chránil před očima nezasvěcených.',
  'Klíčové slovo je „secrete“ / „secretum“.',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = 'aa758d2a-6930-46fa-8a8a-66ddca3101c7'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = 'aa758d2a-6930-46fa-8a8a-66ddca3101c7'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '822f39c4-f4a3-4b39-8c17-31d7b5674348'::uuid,
  'mood',
  'Věc nad uvěření důležitá',
  'Jaký pocit se snaží autor vzbudit ve čtenáři při studiu tohoto úryvku?',
  'Intellige ergo extraccionem, qui est in hac parte, quia est res magna nimis, plusquam credi potest.',
  '{"mode":"mood","choices":[["✨","Naléhavý úžas a přesvědčení o mimořádné ceně skrytého postupu"],["😴","Pochybnost, zda má smysl text vůbec dál opisovat"],["😂","Posměch nad naivitou starých přírodovědných autorů"],["😡","Hněv na nedbalé učedníky, kteří rozlili inkoust"]],"choices_en":[["✨","Urgent awe and conviction in the extraordinary value of the process"],["😴","Doubt over whether the treatise is even worth copying further"],["😂","Mockery aimed at the naivety of ancient naturalists"],["😡","Anger at careless apprentices who spilled ink"]],"title_en":"More Important Than Believable","intro_en":"What feeling is the author trying to instill in the reader studying this passage?","translation_cs":"Pochop tedy tuto extrakci, která je v této části, neboť je to věc nesmírně významná, více, než lze uvěřit.","translation_en":"Understand therefore the extraction in this part, for it is an exceedingly great matter, more than can be believed.","explanation_en":"Saying it is ''a matter exceedingly great, more than can be believed'' radiates an enthusiast''s awe over holding an extraordinary key.","hint_en":"Notice the emphatic phrasing ''plusquam credi potest'' (more than can be believed)."}'::jsonb,
  0,
  'Slova „res magna nimis, plusquam credi potest“ (věc nesmírně velká, více než lze uvěřit) vyzařují nadšení badatele či alchymisty přesvědčeného, že v rukou drží výjimečný klíč.',
  'Sledujte naléhavost výrazu „plusquam credi potest“.',
  'medium',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '822f39c4-f4a3-4b39-8c17-31d7b5674348'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '822f39c4-f4a3-4b39-8c17-31d7b5674348'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '432c0597-b576-406f-b1cd-4d9fc2cb8785'::uuid,
  'mood',
  'Kuku, klepe se mi ruka',
  'Jaké rozpoložení vyvěrá z kontrastu vážných kázání a závěrečného českého zvolání?',
  'Kuku. Expliciunt sermones Socci de sanctis. Psal bych lépe, ale ruka mi se klepe. Dortka, hr, hr, hr, nalí.',
  '{"mode":"mood","choices":[["🤪","Sebeironický humor vyčerpaného písaře s chutí se hned napít"],["⛪","Přísnou asketickou vážnost nehodnou jediného úsměvu"],["😨","Hrůzu z morové rány zachvátivší celý klášter"],["📏","Pedantskou pýchu na bezchybné krasopisné linie"]],"choices_en":[["🤪","Self-deprecating humor of a spent scribe eager for a drink"],["⛪","Stern ascetic gravity forbidding even a hint of a smile"],["😨","Terror of a plague sweeping through the monastery"],["📏","Pedantic pride in flawless calligraphic lines"]],"title_en":"Cuckoo, My Hand Is Shaking","intro_en":"What mood bursts out from the contrast between solemn sermons and the playful Czech postscript?","translation_cs":"Kuku. Končí kázání Soccova o svatých. Psal bych lépe, ale ruka mi se klepe. Dortka, hr, hr, hr, nalij.","translation_en":"Cuckoo. Here end Soccus''s sermons on the saints. I would write better, but my hand is shaking. Pour it out!","explanation_en":"Opening with ''Kuku'', wryly excusing a trembling hand, and ending with pouring sounds (''hr, hr, hr, pour!'') reveals infectious comic relief.","hint_en":"Look at the opening ''Kuku'' and the closing urging ''nalí'' (pour!)."}'::jsonb,
  0,
  'Začít kolofon slovem „Kuku“, postěžovat si s nadsázkou na roztřesenou ruku a zakončit citoslovcem nalévání „hr, hr, hr, nalí“ – to je ukázkový příklad lidského uvolnění po dlouhé dřině.',
  'Všimněte si zvolání „Kuku“ a závěrečné pobídky „nalí“.',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '432c0597-b576-406f-b1cd-4d9fc2cb8785'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '432c0597-b576-406f-b1cd-4d9fc2cb8785'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '184b28cc-0c0a-4b34-9c40-1986bbe033cc'::uuid,
  'mood',
  'Ničema Jíra',
  'Jaký tón zvolil písař Jíra, když napsal tuto paradoxní větu o sobě samém?',
  'Et sic est finis etc. Hoc scripsit Gyra nequam, eiusque non dicit verum, qui dicit Giram fore nequam etc.',
  '{"mode":"mood","choices":[["😜","Šibalskou sebeironii a hravý slovní paradox"],["😭","Zoufalou sebevýčitku nad smrtelným hříchem"],["🛡️","Právnickou obhajobu šlechtického erbu u soudu"],["🙏","Oslavu biblických proroků bez špetky žertu"]],"choices_en":[["😜","Cheeky self-irony and a playful logical paradox"],["😭","Despairing remorse over a mortal sin"],["🛡️","A formal legal defense of noble lineage in court"],["🙏","Solemn praise of biblical prophets without a trace of humor"]],"title_en":"Gyra the Scoundrel","intro_en":"What tone did the scribe Gyra use in this paradoxical quip about himself?","translation_cs":"A tak je konec atd. Toto napsal ničema Jíra. A ten, kdo říká, že Jíra je ničema, nemluví pravdu atd.","translation_en":"And thus it ends, etc. This was written by Gyra the scoundrel. And whoever says that Gyra is a scoundrel does not speak the truth, etc.","explanation_en":"Gyra calls himself a scoundrel (''nequam'') only to declare anyone who repeats it a liar — a witty variation on the classic Epimenides paradox.","hint_en":"Compare the two halves of the sentence around the word ''nequam'' (scoundrel)."}'::jsonb,
  0,
  'Jíra se sám označí za ničemu („nequam“), aby vzápětí prohlásil za lháře každého, kdo by to o něm tvrdil. Jde o studentský hlavolam podobný paradoxu krétského lháře.',
  'Porovnejte první a druhou polovinu věty se slovem „nequam“ (ničema).',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '184b28cc-0c0a-4b34-9c40-1986bbe033cc'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '184b28cc-0c0a-4b34-9c40-1986bbe033cc'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '6874e4c1-bf6c-4125-bdff-a911d25666b5'::uuid,
  'mood',
  'Bez groše, ale čiperný',
  'Jakou životní náladu vystihuje rčení na začátku tohoto datovaného kolofonu?',
  'Deo gracias. Frisch auf der gassen und pluetarm in der taschen. Per me hic liber finitus… Finitum est hoc opus in vigilia sancti Martini, anno Domini LXXXI°.',
  '{"mode":"mood","choices":[["🎭","Veselou sebeironii chudého písaře, který neztrácí dobrou mysl"],["😤","Zahořklou závist vůči bohatým měšťanům"],["⚖️","Úřední zápis o exekuci majetku pro dluhy"],["🕯️","Tichý zármutek nad úmrtím mecenáše"]],"choices_en":[["🎭","Lighthearted self-irony of a broke scribe keeping high spirits"],["😤","Bitter envy toward wealthy city burghers"],["⚖️","An official bankruptcy inventory over unpaid debts"],["🕯️","Quiet grief over a patron''s untimely passing"]],"title_en":"Penniless Yet Lively","intro_en":"What outlook on life is captured in the proverb opening this dated colophon?","translation_cs":"Bohu díky. Čiperný na ulici a bez groše v kapse. Tato kniha byla dokončena mnou… v předvečer svátku svatého Martina léta Páně [14]81.","translation_en":"Thanks be to God. Lively in the street and penniless in the pocket. Completed on the eve of St Martin''s feast, 1481.","explanation_en":"The rhyming couplet ''auf der gassen / in der taschen'' cheerfully pairs an empty purse with jaunty spirit in the street — classic wandering-scholar humor.","hint_en":"What mood arises from pairing ''lively in the street'' with ''penniless in pocket''?"}'::jsonb,
  0,
  'Německý rým „auf der gassen / in der taschen“ s nadsázkou spojuje prázdnou kapsu („pluetarm“) s dobrou náladou na ulici („frisch“) – pravý duch toulavých studentů a písařů.',
  'Co dohromady tvoří „frisch“ (čiperný) a „pluetarm“ (chudý)?',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '6874e4c1-bf6c-4125-bdff-a911d25666b5'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '6874e4c1-bf6c-4125-bdff-a911d25666b5'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '879e995c-924a-4b32-9312-b1e266067c7d'::uuid,
  'mood',
  'Špatně napsáno',
  'Jaké rozpoložení vede písaře k těmto pouhým pěti latinským slovům?',
  'O male scriptum est etc.',
  '{"mode":"mood","choices":[["😖","Sebekritickou nespokojenost nad kvalitou vlastního rukopisu"],["🏆","Nadšené obdivování dokonalého písma předchůdce"],["💰","Hrdé vyčíslení ceny za každou napsanou stránku"],["🕊️","Slavnostní požehnání pro čtenáře v kostele"]],"choices_en":[["😖","Blunt self-criticism and dissatisfaction with the handwriting"],["🏆","Enthusiastic admiration for a predecessor''s flawless script"],["💰","Proud calculation of the fee per finished leaf"],["🕊️","A solemn liturgical blessing for church readers"]],"title_en":"Poorly Written","intro_en":"What feeling leads the scribe to write these brief five Latin words?","translation_cs":"Ach, je to špatně napsáno atd.","translation_en":"Oh, it is badly written, etc.","explanation_en":"The sigh ''O male scriptum est'' captures a candid flash of frustration or self-criticism as the scribe inspects his own handiwork.","hint_en":"The exclamation ''O male'' (Oh, poorly…) points straight to self-criticism."}'::jsonb,
  0,
  'Zvolání „O male scriptum est“ ukazuje vzácný okamžik nelíčené frustrace nebo sebekritiky, kdy se písař podíval na své dílo a sám uznal, že písmo nevyšlo nejlépe.',
  'Slova „O male“ vyjadřují zklamání a sebekritiku.',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '879e995c-924a-4b32-9312-b1e266067c7d'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '879e995c-924a-4b32-9312-b1e266067c7d'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '09571525-5f86-48b5-acce-19364cc8f669'::uuid,
  'mood',
  'Jan neužitečný',
  'Proč se písař Jan podepsal na konec rukopisu přízviskem „inutilis“?',
  'Amen. Iohannes inutilis.',
  '{"mode":"mood","choices":[["🙇","Z klášterní pokory – vědomě se snižuje jako nepatrný Boží služebník"],["😠","Z protestu, protože mu knihovna zakázala dál psát"],["🎓","Jako čestný univerzitní titul udělovaný v Praze"],["😂","Aby zmátl zloděje a skryl hodnotu drahocenného zlata v knize"]],"choices_en":[["🙇","Monastic humility — intentionally diminishing himself as a lowly servant"],["😠","Out of protest after being dismissed by the scriptorium master"],["🎓","As an honorary academic title granted at Prague University"],["😂","To fool book thieves into underestimating the gilded binding"]],"title_en":"John the Worthless","intro_en":"Why did the scribe John sign the end of the manuscript with the epithet ''inutilis''?","translation_cs":"Amen. Jan neužitečný.","translation_en":"Amen. John the worthless.","explanation_en":"Self-deprecating tags such as ''inutilis'' (worthless) or ''peccator'' (sinner) express traditional monastic humility rooted in Luke 17:10 (''we are unworthy servants'').","hint_en":"Think of the medieval monastic ideal of Christian humility."}'::jsonb,
  0,
  'Sebesnižující přízviska jako „inutilis“ (neužitečný), „peccator“ (hříšník) či „indignus“ (nehodný) vyjadřovala tradiční středověkou pokoru inspirovanou evangeliem (Lk 17,10: „služebníci neužiteční jsme“).',
  'Zamyslete se nad biblickým a klášterním ideálem skromnosti.',
  'medium',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '09571525-5f86-48b5-acce-19364cc8f669'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '09571525-5f86-48b5-acce-19364cc8f669'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '012fce19-f8fb-4994-8b09-53602f765b0c'::uuid,
  'mood',
  'První kroky s perem',
  'Jaké rozpoložení naznačuje Mikulášovo zdůvodnění na konci spisu?',
  'Etc. Explicit hoc opus cuiusdam Nicolai de C. Hoc ille scripsit, qui primo scribere discit. Etc.',
  '{"mode":"mood","choices":[["🌱","Učednickou skromnost a předběžnou omluvu za případné chyby"],["👑","Pyšnou sebechválu nad dokonalostí mistrně zvládnutého textu"],["⚡","Hrozivou výstrahu před každým, kdo by si dovolil v knize škrtat"],["🍷","Žádost o soudkovou odměnu po mnoha letech mistrovské služby"]],"choices_en":[["🌱","Apprentice modesty preemptively excusing beginner mistakes"],["👑","Boastful self-praise for a masterfully executed copy"],["⚡","A harsh warning to anyone who dares correct the margins"],["🍷","A demand for a barrel of wine after decades of master service"]],"title_en":"Learning to Write","intro_en":"What mood is conveyed by Nicholas''s concluding remark about his craft?","translation_cs":"Atd. Končí toto dílo jakéhosi Mikuláše z C. Tohle psal ten, kdo se teprve psát učí. Atd.","translation_en":"Etc. Here ends this work of a certain Nicholas of C. He wrote this who is only just learning to write.","explanation_en":"The rhyming tag ''scripsit / discit'' (wrote / is learning) was favored by novices to disarm criticism with modest apprentice humor.","hint_en":"What does the Latin verb ''discit'' (is learning) tell us about the scribe?"}'::jsonb,
  0,
  'Rým „scripsit / discit“ („psal / učí se“) byl oblíbenou formulí noviců a začátečníků, kteří tím pokorně i trochu omluvně upozorňovali čtenáře na svou nezkušenou ruku.',
  'Co říká latinské sloveso „discit“ (učí se)?',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '012fce19-f8fb-4994-8b09-53602f765b0c'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '012fce19-f8fb-4994-8b09-53602f765b0c'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '261c9a6f-b3a3-423a-9dd9-ee7e114d42da'::uuid,
  'mood',
  'Albertova modlitba za pero',
  'Jaký cit spojuje písař Albert se svým řemeslem v tomto raném dvojverší?',
  'Scriptor scribebat, Albertus nomen habebat. Scribere cum penna, doceat me virgo Maria.',
  '{"mode":"mood","choices":[["🕊️","Pokornou důvěru a zbožnou touhu po duchovním vedení při psaní"],["😤","Zlost na tupý brk a křivou linku na pergamenu"],["💰","Chladný výpočet zisku z prodeje hotového rukopisu"],["🍷","Bujarou radost z nadcházející hostiny po skončení práce"]],"choices_en":[["🕊️","Humble trust and pious longing for heavenly guidance in his craft"],["😤","Irritation over a blunt quill and crooked parchment ruling"],["💰","A cool calculation of profit from selling the finished book"],["🍷","Rowdy anticipation of a celebratory feast after finishing"]],"title_en":"Albert''s Prayer for His Pen","intro_en":"What feeling does the scribe Albert connect with his craft in this couplet?","translation_cs":"Písař psal, Albert se jmenoval. Ať mě Panna Maria naučí psát perem.","translation_en":"The scribe was writing, Albert was his name. May the Virgin Mary teach me to write with a pen.","explanation_en":"Dating back to the 11th century, Albert''s verses radiate quiet reverence: writing is a sacred craft for which he asks the Virgin Mary''s instruction.","hint_en":"Notice the verb ''doceat'' (may she teach) addressed to the Virgin Mary."}'::jsonb,
  0,
  'Jedenácté století dýchá z Albertových veršů tichou úctou: psaní není jen mechanická dřina, ale dar, o jehož zvládnutí prosí Pannu Marii.',
  'Podívejte se na sloveso „doceat“ (ať učí) adresované Panně Marii.',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '261c9a6f-b3a3-423a-9dd9-ee7e114d42da'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '261c9a6f-b3a3-423a-9dd9-ee7e114d42da'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '2310b4fc-5f3f-484d-b9e9-f1d30ee079a1'::uuid,
  'mood',
  'Bratr Prokop z Vyššího Brodu',
  'Jaké spojení povahových tónů zaznívá z obsáhlého kolofonu mnicha Prokopa?',
  'Lauda scriptorem, donec invenies meliorem. Scriptor pro precio postulat, ut fiat pro eo oracio Pater noster. Memor esto mei, sancta Maria, in conspectu Dei. Regina celi, letare, alleluia.',
  '{"mode":"mood","choices":[["✨","Zdravou hrdost na poctivou práci spojenou s mnichovou skromností"],["💰","Neústupný požadavek na vyplacení zlatých mincí za každou stránku"],["⚡","Hněvivé prokletí všech budoucích čtenářů v klášteře"],["😭","Hluboké zoufalství nad zkaženou prací bez jediné naděje"]],"choices_en":[["✨","Healthy pride in fine craftsmanship blended with monastic modesty"],["💰","An uncompromising demand for gold coins per finished leaf"],["⚡","A furious curse hurled at all future readers in the abbey"],["😭","Utter despair over ruined work without a ray of hope"]],"title_en":"Brother Procopius of Vyšší Brod","intro_en":"What blend of tones emerges from Brother Procopius''s elaborate closing colophon?","translation_cs":"Chval písaře, dokud nenajdeš lepšího. Písař žádá jako odměnu, aby za něj byla pronesena modlitba Otčenáš. Pamatuj na mne, svatá Maria, před Boží tváří. Královno nebes, raduj se, aleluja.","translation_en":"Praise the scribe until you find a better one. The scribe asks as his reward that a Pater Noster be said for him. Remember me, Holy Mary, in the sight of God. Queen of Heaven, rejoice, alleluia.","explanation_en":"Procopius first smiles with craft pride (''Praise the scribe until you find a better''), yet asks only for a Pater Noster as his wages (''pro precio'').","hint_en":"Contrast ''Praise the scribe'' with the reward (''precio'') he ultimately requests."}'::jsonb,
  0,
  'Prokop nejprve s úsměvem vyzve čtenáře: „Chval písaře, dokud nenajdeš lepšího“ – vzápětí však místo peněz žádá jedinou odměnu („pro precio“): modlitbu Otčenáš za svou duši.',
  'Porovnejte výzvu „Chval písaře“ s tím, jakou odměnu („precio“) nakonec žádá.',
  'medium',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '2310b4fc-5f3f-484d-b9e9-f1d30ee079a1'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '2310b4fc-5f3f-484d-b9e9-f1d30ee079a1'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '7bf894c4-fc83-489d-9922-bc691b40aad2'::uuid,
  'mood',
  'Dílo je u konce, chci mzdu',
  'Jaký praktický tón vyjadřuje tento stručný latinský hexametr?',
  'Finis adest operis, mercedem posco laboris.',
  '{"mode":"mood","choices":[["💼","Věcnou a přímočarou připomínku zasloužené mzdy po dokončení"],["😢","Smutné rozloučení s milovanou osobou před dalekou cestou"],["🤫","Tajnůstkářské varování, aby nikdo neotevíral zadní desky"],["😜","Nonsensovou říkanku napsanou na zkoušku nového pera"]],"choices_en":[["💼","Matter-of-fact, straightforward claim to earned wages upon finishing"],["😢","A sorrowful farewell to a loved one before a long journey"],["🤫","Secretive warning never to inspect the rear flyleaves"],["😜","A nonsense tongue-twister penned merely to test a nib"]],"title_en":"Reward for My Labor","intro_en":"What practical tone is expressed by this crisp Latin hexameter?","translation_cs":"Dílo je u konce, za svou práci žádám odměnu.","translation_en":"The work has reached its end; I ask for a reward for my labour.","explanation_en":"The classic verse ''Finis adest operis, mercedem posco laboris'' calmly reminds the patron that honest scribal labor deserves its promised reward.","hint_en":"Look closely at the word ''mercedem'' (wages / reward)."}'::jsonb,
  0,
  'Klasický písařský verš „Finis adest operis, mercedem posco laboris“ je profesionální připomínkou odměny (v penězích, pohoštění či modlitbě), která náleží za poctivě odvedenou práci.',
  'Klíčové slovo je „mercedem“ (mzda / odměna).',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '7bf894c4-fc83-489d-9922-bc691b40aad2'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '7bf894c4-fc83-489d-9922-bc691b40aad2'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '33a1b392-4555-4ed2-9155-1b583e51759c'::uuid,
  'mood',
  'Erasmova služba budoucím čtenářům',
  'Jaký postoj k vlastní práci vyjadřuje písař Erasmus z pražského kolegia Všech svatých?',
  'Ergo exoro et supplico quicumque hunc librum post me habuerit, ut pie deum exoret pro anima mea, quia non propter me solum ipsum graviter acomodaui et reportaui, sed propter omnes futuros fideles in eo legentes vel ex eo predicari audientes.',
  '{"mode":"mood","choices":[["🕯️","Obětavou oddanost budoucím generacím a vroucí prosbu o modlitbu"],["🍷","Rozpustilou chuť zapít konec přednášek na univerzitě"],["⚡","Podezřívavost a strach, že kolegové rukopis zničí"],["😒","Neochotu a odpor k úkolu, který mu uložil děkan Blažej"]],"choices_en":[["🕯️","Selfless devotion to future readers and an earnest plea for prayer"],["🍷","Lighthearted eagerness to celebrate with tavern wine"],["⚡","Suspicion and fear that colleagues would destroy the manuscript"],["😒","Reluctance and resentment toward Dean Blažej''s assignment"]],"title_en":"Erasmus''s Service to Future Readers","intro_en":"What attitude toward his labor does the scribe Erasmus express at Prague''s All Saints College?","translation_cs":"Proto prosím a žádám kohokoli, kdo po mně má tuto knihu, aby se modlil k Bohu za mou duši, protože ne pro mě samotného jsem toto pracně připravil, ale pro všechny budoucí věřící…","translation_en":"Therefore I beseech anyone who possesses this book after me to pray to God for my soul, for I did not prepare this for myself alone, but for all future believers…","explanation_en":"Erasmus explains that his heavy labor (''graviter'') was undertaken not for himself alone, but for all future faithful readers and listeners, asking only for their prayers.","hint_en":"Notice the phrase ''not for myself alone, but for all future believers''."}'::jsonb,
  0,
  'Erasmus vysvětluje, že těžkou práci („graviter“) nepodstupoval sobecky pro sebe, ale pro všechny budoucí čtenáře a posluchače kázání – a prosí je jen o tichou modlitbu za svou duši.',
  'Zaměřte se na větu „ne pro mě samotného… ale pro všechny budoucí věřící“.',
  'medium',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '33a1b392-4555-4ed2-9155-1b583e51759c'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '33a1b392-4555-4ed2-9155-1b583e51759c'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '78441166-ea0a-4cf3-96ea-73b5fdd691fc'::uuid,
  'mood',
  'Čtenáři, vzpomeň na mě',
  'Jaký lidský cit vyjadřuje tento prostý, ale silný pětislovný vzkaz?',
  'Lector, amore dei, sepe memento mei.',
  '{"mode":"mood","choices":[["🫶","Tichou lidskou pokoru a touhu nezůstat zapomenut"],["👑","Pyšnou žádost o sochu na náměstí"],["😠","Rozladění nad nepozornými studenty"],["🍾","Rozjařenou výzvu k hostině"]],"choices_en":[["🫶","Quiet human humility and a longing not to be forgotten"],["👑","A proud demand for public acclaim"],["😠","Annoyance at inattentive university students"],["🍾","A boisterous call to raise a festive toast"]],"title_en":"Reader, Remember Me","intro_en":"What human sentiment is expressed in this simple yet moving five-word message?","translation_cs":"Čtenáři, pro lásku Boží na mě často vzpomeň.","translation_en":"Reader, for the love of God, remember me often.","explanation_en":"Even without leaving his name, the scribe reaches across centuries to every future reader (''Lector''), gently asking to be remembered out of love of God.","hint_en":"Focus on the tender plea ''sepe memento mei'' (remember me often)."}'::jsonb,
  0,
  'Písař ani neuvedl své jméno – přesto se skrze staletí obrací přímo na každého čtenáře („Lector“) s tichou prosbou, aby na něj pro lásku Boží často vzpomněl v modlitbě.',
  'Všimněte si spojení „sepe memento mei“ (často na mě vzpomeň).',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '78441166-ea0a-4cf3-96ea-73b5fdd691fc'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '78441166-ea0a-4cf3-96ea-73b5fdd691fc'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  'd2e7bac1-2224-4e8a-92c5-1adae76080ad'::uuid,
  'mood',
  'Pro vaši lásku jsem se potil',
  'Co vyjadřuje autor slovy „jak nejlépe jsem mohl… jsem se zasnažil“?',
  'Hec ut melius potui explicavi, in quibus vestre caritati insudavi.',
  '{"mode":"mood","choices":[["🤝","Upřímnou oddanost adresátovi a vědomí poctivě odvedené námahy"],["😒","Odbytí povinnosti s naprostým nezájmem o výsledek"],["⚡","Hrozbu nepřátelům, kteří odmítají tento výklad přijmout"],["😜","Komický rým zesměšňující složitost latiny"]],"choices_en":[["🤝","Sincere devotion to the recipient and honest awareness of hard effort"],["😒","Brushing off a chore with indifference to the outcome"],["⚡","A threat toward rivals who reject his commentary"],["😜","A comic rhyme poking fun at convoluted Latin syntax"]],"title_en":"Toiling for Your Affection","intro_en":"What attitude does the author convey with ''as best I could, I sweated for your love''?","translation_cs":"Jak nejlépe jsem mohl, toto jsem vyložil, a přitom jsem se o vaši lásku zasnažil.","translation_en":"As best I could I have explained these matters, in which I labored hard for your charity.","explanation_en":"The vivid Latin verb ''insudavi'' (''I sweated over this'') paired with ''vestre caritati'' reflects humble yet warm dedication to the recipient.","hint_en":"Look at the verb ''insudavi'' (sweated/toiled) combined with ''caritati'' (charity/affection)."}'::jsonb,
  0,
  'Latinské sloveso „insudavi“ (doslova „zapotil jsem se nad tím“) ve spojení s „vestre caritati“ ukazuje skromné, přesto vřelé odevzdání výsledku své namáhavé práce příjemci.',
  'Slovo „insudavi“ znamená namáhat se až k potu, a to pro „caritati“ (lásku).',
  'medium',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = 'd2e7bac1-2224-4e8a-92c5-1adae76080ad'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = 'd2e7bac1-2224-4e8a-92c5-1adae76080ad'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '00d61100-8cd7-490e-afa7-ff21ee5989cf'::uuid,
  'mood',
  'Slavnostní zahájení v Bologni',
  'V jakém rozpoložení zapisuje probošt Benedikt z Valdštejna svůj záznam z italské Bologni?',
  'Ego Benedictus de Waldsssteyn, prepositus Lithomerz. etc., feci principium super primo in conventu S. Dominici in Bononia, die veneris infra festa paschalia. Alleluia.',
  '{"mode":"mood","choices":[["🎓","Sváteční hrdost na univerzitní milník a velikonoční radost"],["😔","Stesk po rodných Litoměřicích a odpor k italskému prostředí"],["😴","Otupělost z nekonečného opisování cizích kázání"],["😨","Strach před církevním vyšetřováním jeho přednášky"]],"choices_en":[["🎓","Festive pride in an academic milestone and Easter rejoicing"],["😔","Homesickness for Litoměřice and distaste for Bologna"],["😴","Dull exhaustion from endlessly copying other scholars'' sermons"],["😨","Fear of an ecclesiastical inquiry into his lecture"]],"title_en":"Inaugural Joy in Bologna","intro_en":"In what frame of mind does Provost Benedictus of Waldstein record his note from Bologna?","translation_cs":"Já, Benedikt z Valdštejna, probošt litoměřický atd., jsem zahájil výklad k první knize v klášteře sv. Dominika v Boloni, v pátek během velikonočních svátků. Aleluja.","translation_en":"I, Benedictus of Waldstein, provost of Litoměřice, delivered the inaugural lecture on the first book at St Dominic''s convent in Bologna, on Friday in Easter week. Alleluia.","explanation_en":"Starting boldly with ''Ego Benedictus…'', naming his office and Bologna''s famed convent, and closing with ''Alleluia'' radiates festive scholarly pride.","hint_en":"Notice ''feci principium'' (delivered the inaugural lecture) and the final ''Alleluia''."}'::jsonb,
  0,
  'Slavnostní „Ego Benedictus…“ s výčtem hodnosti, místa slavné boloňské univerzity i velikonočním výkřikem „Alleluia“ vyjadřuje oprávněnou hrdost a radostný elán českého učence v zahraničí.',
  'Všimněte si termínu „feci principium“ (úvodní přednáška) a závěrečného „Alleluia“.',
  'medium',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '00d61100-8cd7-490e-afa7-ff21ee5989cf'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '00d61100-8cd7-490e-afa7-ff21ee5989cf'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '985c6b6c-460e-4c36-ab94-e4d305fe8c15'::uuid,
  'mood',
  'Korunovaný básník u dvora',
  'Jaké sebepojetí projevuje italský humanista Iohannes Michail Nagonius v podpisu pro krále?',
  'Finis. Eiusdem vestre sacre regie maiestatis devotus servulus Iohannes Michail Nagonius, civis Romanus et poeta laureatus.',
  '{"mode":"mood","choices":[["🎭","Dvorskou uctivost obratně spojenou s vědomou hrdostí na básnický vavřín"],["🍷","Rozpustilé žádání krále o soudek moravského vína"],["😡","Vzdorovitou kritiku královské vlády a požadavek na propuštění"],["🙇","Anonymní mnichovu snahu zatajit svou totožnost pod slovem ‚inutilis‘"]],"choices_en":[["🎭","Courtly deference skillfully paired with literary pride as poet laureate"],["🍷","Cheeky bargaining for a barrel of wine from the royal cellar"],["😡","Defiant criticism of the king''s rule demanding dismissal"],["🙇","Monastic anonymity hiding his name behind self-effacing piety"]],"title_en":"Poet Laureate at Court","intro_en":"What blend of courtly etiquette does the Italian humanist Nagonius show in his signature?","translation_cs":"Konec. Oddaný služebníček téže vaší posvátné královské Výsosti, Iohannes Michail Nagonius, římský měšťan a korunovaný básník.","translation_en":"The end. The devoted humble servant of Your Sacred Royal Majesty, Iohannes Michail Nagonius, Roman citizen and poet laureate.","explanation_en":"Nagonius modestly signs himself ''devotus servulus'' (devoted little servant) while proudly adding his Renaissance laurels: ''Roman citizen and poet laureate''.","hint_en":"Contrast the diminutive ''servulus'' (humble servant) with ''poeta laureatus''."}'::jsonb,
  0,
  'Nagonius se skromně nazve „devotus servulus“ (oddaný služebníček), ale jedním dechem sebevědomě připojí své vznešené renesanční tituly: „civis Romanus et poeta laureatus“.',
  'Porovnejte zdrobnělinu „servulus“ (služebníček) s titulem „poeta laureatus“.',
  'medium',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '985c6b6c-460e-4c36-ab94-e4d305fe8c15'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '985c6b6c-460e-4c36-ab94-e4d305fe8c15'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '35eed5d2-73d5-478b-a5f0-bd8c2a320e9f'::uuid,
  'mood',
  'Tam nevládne zima',
  'Jaká atmosféra či touha promlouvá z tohoto básnivého verše za chválou Boží?',
  'Laudetur omnipotens Deus. Ver ibi, non glacies, nec ibi regnat hiems.',
  '{"mode":"mood","choices":[["🌿","Lyrická touha po nebeském teple a úniku z mrazivé písařské reality"],["⚔️","Strategický popis počasí před zimním obléháním hradu"],["😡","Vztek na zamrzlý inkoust, který zničil předchozí kapitolu"],["💰","Žádost o příspěvek na kožich a palivové dříví"]],"choices_en":[["🌿","Lyrical longing for heavenly warmth beyond winter''s chill"],["⚔️","A tactical weather report ahead of a winter castle siege"],["😡","Fury over frozen ink ruining the preceding chapter"],["💰","A petition requesting funds for a fur cloak and firewood"]],"title_en":"Where Winter Never Reigns","intro_en":"What atmosphere or longing speaks through this poetic verse following praise of God?","translation_cs":"Buď chválen všemohoucí Bůh. Tam je jaro, není tam led a nevládne tam zima.","translation_en":"May almighty God be praised. There is spring there, no ice, and winter does not reign there.","explanation_en":"Working in unheated medieval rooms, scribes vividly imagined paradise as a realm of eternal spring (''Ver ibi'') free from ice and winter.","hint_en":"Consider the poetic contrast between spring (''ver'') and ice/winter (''glacies, hiems'')."}'::jsonb,
  0,
  'Písaři v nevytápěných celách často snili o místě, kde „je jaro a nevládne tam zima“ – tady poetický obraz spojuje nebeskou blaženost s velmi lidskou touhou po teple.',
  'Zamyslete se nad protikladem jara („ver“) vůči ledu a zimě („glacies, hiems“).',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '35eed5d2-73d5-478b-a5f0-bd8c2a320e9f'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '35eed5d2-73d5-478b-a5f0-bd8c2a320e9f'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  'e4d4e909-da86-4a1e-9e5c-f5be41959375'::uuid,
  'mood',
  'Odvaha i poraženým',
  'Jaký duševní postoj si písař připomíná citátem z Vergiliovy Aeneidy?',
  'Quondam eciam victis redit in precordia virtus. Virgilius 2°.',
  '{"mode":"mood","choices":[["🔥","Odhodlanou naději a vnitřní povzbuzení nevzdávat se ani po porážce"],["😢","Naprostou rezignaci a smíření s nevyhnutelným koncem"],["🍷","Žertovnou výmluvu pro prohranou sázku v hospodě"],["📜","Suchý bibliografický odkaz bez jakéhokoli citového zabarvení"]],"choices_en":[["🔥","Resilient hope and inner encouragement never to surrender after defeat"],["😢","Total resignation and surrender to an unavoidable fate"],["🍷","A jocular excuse for losing a wager at a tavern"],["📜","A dry bibliographic citation devoid of personal feeling"]],"title_en":"Courage Returns to the Vanquished","intro_en":"What mindset does the scribe recall by quoting this line from Virgil''s Aeneid?","translation_cs":"Někdy se i poraženým vrací do srdce odvaha. Vergilius, 2. kniha.","translation_en":"At times courage returns to the hearts even of the vanquished. Virgil, Book II.","explanation_en":"Choosing Virgil''s line about courage returning even to the defeated reveals stoic resilience and hope in a testing hour.","hint_en":"Focus on ''virtus'' (courage/valor) returning (''redit'') to the heart."}'::jsonb,
  0,
  'Zvolit si jako motto na okraj knihy právě Vergiliův verš o návratu statečnosti do srdcí poražených svědčí o stoickém vzdoru a naději v těžké situaci.',
  'Klíčové slovo je „virtus“ (odvaha/statečnost), která se „redit“ (vrací).',
  'medium',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = 'e4d4e909-da86-4a1e-9e5c-f5be41959375'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = 'e4d4e909-da86-4a1e-9e5c-f5be41959375'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '6c804639-9c3f-4eae-b45a-918c1722d3b4'::uuid,
  'mood',
  'Zemřel dobrý nebožtík',
  'Jakou emoci vkládá autor do těchto tří prostých staročeských slov na okraji listu?',
  'Umrzel nebozek dobry.',
  '{"mode":"mood","choices":[["🕯️","Tichý zármutek a uctivou vzpomínku na zesnulého"],["😂","Posměšný vtip o nešikovném písařském učni"],["⚡","Rozzlobenou kletbu proti zlodějům klášterních knih"],["🎉","Radost ze skončení letitého soudního sporu"]],"choices_en":[["🕯️","Quiet sorrow and respectful remembrance of the deceased"],["😂","A mocking joke about a clumsy apprentice scribe"],["⚡","An angry curse against thieves of monastery books"],["🎉","Rejoicing over the end of a long legal dispute"]],"title_en":"The Good Man Has Passed","intro_en":"What emotion does the writer place into these three simple Old Czech words in the margin?","translation_cs":"Zemřel nebožtík dobrý.","translation_en":"The good departed man has died.","explanation_en":"Rather than sounding cold, the terse three-word note reads like a quiet, respectful sigh mourning a good person, jotted in the margin of a book at hand.","hint_en":"Notice the pairing of ''departed'' (''nebožtík'') with ''good'' (''dobrý'')."}'::jsonb,
  0,
  'Lakoničnost zápisu „Umrzel nebozek dobry“ nepůsobí chladně, ale naopak jako tiché, uctivé povzdechnutí nad ztrátou dobrého člověka zapsané přímo do knihy, kterou měl autor po ruce.',
  'Všimněte si spojení slov „nebožtík“ a „dobrý“.',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '6c804639-9c3f-4eae-b45a-918c1722d3b4'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '6c804639-9c3f-4eae-b45a-918c1722d3b4'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  'a32d40f8-41ac-46a7-b614-3b586728a0ab'::uuid,
  'mood',
  'Němec lys honil myš',
  'Proč asi písař zapsal na stránku tuto rýmovanou hříčku?',
  'Němec lys honil myš okolo chýš.',
  '{"mode":"mood","choices":[["😄","Z hravého rozmaru, aby si odlehčil jazykolamem a uvolnil napětí"],["🙏","Jako hlubokomyslné podobenství z nedělního kázání"],["⚖️","Jako úřední zápis o škodách způsobených hlodavci na obilí"],["😭","Jako truchlivý nářek nad chudobou v podhradí"]],"choices_en":[["😄","Out of playful whimsy — a humorous rhyme to break scribal tedium"],["🙏","As a profound theological allegory from a Sunday sermon"],["⚖️","As an official bailiff''s record of rodent grain damage"],["😭","As a mournful lament over poverty outside the castle walls"]],"title_en":"Chasing a Mouse","intro_en":"Why did the scribe likely jot down this playful rhyming tongue-twister?","translation_cs":"Holohlavý Němec honil myš okolo chýší.","translation_en":"A bald German chased a mouse around the huts.","explanation_en":"The crisp alliteration and rhyme (''lys / myš / chýš'') show pure delight in verbal play — scribes loved testing fresh quills or lightening the mood with witty jingles.","hint_en":"Listen to the playful rhyme and sibilants ''lys – myš – chýš''."}'::jsonb,
  0,
  'Výrazné sykavky a vnitřní rým („lys / myš / chýš“) prozrazují radost ze hry se slovy – takové říkanky si písaři zapisovali pro pobavení nebo při rozepisování čerstvě seříznutého brku.',
  'Poslechněte si zvukomalebnou hru slov „lys – myš – chýš“.',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = 'a32d40f8-41ac-46a7-b614-3b586728a0ab'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = 'a32d40f8-41ac-46a7-b614-3b586728a0ab'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  '2d51a6c9-bdda-4360-93a5-f618ed6b97d4'::uuid,
  'mood',
  'Tak jsem to chtěl jistě',
  'Jaký pocit prozrazuje český přídavek písaře Jana po mnohanásobném „Amen“?',
  'Deo gracias. Amen. Amen etc., amen etc., amen. Explicit ortografia per manus alicuius Iohannis. Amen. Tak sem chtěl jistě. Buď Bohu chvála. Amen.',
  '{"mode":"mood","choices":[["😌","Klidné zadostiučinění a radost, že se dílo povedlo přesně podle záměru"],["😡","Rozhořčení, že mu cizí ruka přepsala původní poznámky"],["🏃","Paniku a snahu narychlo skončit před příchodem mistra"],["💘","Milostný stesk směřovaný tajné obdivovatelce"]],"choices_en":[["😌","Calm satisfaction and quiet joy that the work turned out as intended"],["😡","Resentment that another hand overwrote his original notes"],["🏃","Panic to finish hastily before the workshop master arrived"],["💘","Romantic yearning directed toward a secret admirer"]],"title_en":"Just As I Truly Wanted","intro_en":"What feeling is revealed by John''s Czech remark following the repeated ''Amen''?","translation_cs":"Bohu díky… Končí ortografie, napsaná rukou jakéhosi Jana. Amen. Tak jsem to chtěl jistě. Buď Bohu chvála. Amen.","translation_en":"Thanks be to God… Here ends the orthography, written by the hand of a certain John. Amen. That is how I truly wanted it. Praise be to God. Amen.","explanation_en":"Tucked amid repeated ''Amens'', the Czech sentence ''That is how I truly wanted it'' expresses quiet, heartfelt satisfaction with his finished work.","hint_en":"Focus on the sentence ''That is how I truly wanted it''."}'::jsonb,
  0,
  'Krátká česká věta „Tak sem chtěl jistě“ mezi nadšeně opakovaným „Amen“ vyjadřuje opravdovou spokojenost autora s tím, že spis o pravopisu je hotový přesně tak, jak si předsevzal.',
  'Věnujte pozornost větě „Tak sem chtěl jistě“.',
  'easy',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = '2d51a6c9-bdda-4360-93a5-f618ed6b97d4'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = '2d51a6c9-bdda-4360-93a5-f618ed6b97d4'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

INSERT INTO public.game_questions (card_id, game_kind, title, intro, quote, options, correct_index, explanation, hint, difficulty, is_active)
SELECT
  'a53c3f40-6479-429c-a1d0-df0bf78cde1e'::uuid,
  'mood',
  'Moudří, ale líní pracovat',
  'Jaký podtón spojuje vtip o víně „uvařeném z řeky“ a průpovídku o rádoby učencích?',
  'Amen dicant omnia. Da vinum docto layco de flumine cocto. Explicit liber Machabeorum. Multi sunt, qui sapere volunt, sed non operare.',
  '{"mode":"mood","choices":[["😏","Uštěpačnou ironii písaře, který popichuje líné mudrlanty"],["🙏","Oslavu lenivého rozjímání bez jakékoli tělesné práce"],["😭","Hořký pláč nad ztrátou oblíbeného farního kněze"],["⚔️","Válečné nadšení před křížovou výpravou"]],"choices_en":[["😏","Wry irony from a hardworking scribe poking at lazy armchair scholars"],["🙏","Praise for idle contemplation divorced from any manual labor"],["😭","Bitter weeping over the loss of a beloved parish priest"],["⚔️","Martial enthusiasm on the eve of a crusade"]],"title_en":"Wise Without Working","intro_en":"What undertone connects the joke about ''river-brewed wine'' and the jab at idle scholars?","translation_cs":"Ať všechno říká: Amen. Dej víno učenému laikovi, uvařené z řeky. Končí kniha Makabejských. Mnozí chtějí být moudří, ale nechtějí pracovat.","translation_en":"Let all say Amen. Give river-brewed wine to the learned layman. Here ends Maccabees. Many wish to be wise, yet refuse to work.","explanation_en":"First offering ''river-brewed wine'' (water!) to a learned layman, the scribe adds a sharp proverb: many crave wisdom, few care to put in the labor.","hint_en":"Look closely at the jab ''sapere volunt, sed non operare'' (wish to be wise, not to work)."}'::jsonb,
  0,
  'Písař si nejdřív zažertuje o „vínu z řeky“ (tedy vodě) pro učence a pak připojí štiplavou pravdu ze skriptoria: každý by chtěl mít moudrost, ale málo komu se chce dřít („non operare“).',
  'Sledujte posměšek ve větě „sapere volunt, sed non operare“.',
  'medium',
  true
WHERE EXISTS (SELECT 1 FROM public.cards WHERE id = 'a53c3f40-6479-429c-a1d0-df0bf78cde1e'::uuid)
  AND NOT EXISTS (
    SELECT 1 FROM public.game_questions g
    WHERE g.card_id = 'a53c3f40-6479-429c-a1d0-df0bf78cde1e'::uuid
      AND g.game_kind = 'mood'
      AND jsonb_typeof(g.options) = 'object'
      AND g.options->>'mode' = 'mood'
  );

COMMIT;
