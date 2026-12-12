-- ==============================================================================
-- QUILLDROP: Publikování 7 kurátorovaných karet do hry (4× Unique, 3× Legendary)
-- Vygenerováno a vizuálně ověřeno podle originálních skenů i odborných katalogů.
-- Vkládá kolofony do `public.colophons` a karty do `public.cards` se `status = 'published'`
-- pod autorstvím editora Vojtěcha Benýška.
-- Bezpečné pro opakované spuštění (idempotentní přes ON CONFLICT).
-- ==============================================================================

BEGIN;

-- ------------------------------------------------------------------------------
-- 1) #63235 · Šťastný Ulricus v nebi (Staré Brno, 1234) [Legendary]
-- ------------------------------------------------------------------------------
WITH upserted_colophon AS (
  INSERT INTO public.colophons (
    heurist_id, manuscript_shelfmark, quote, translation_cs, translation_en,
    scribe, place, year, locus, visual_note, features, formula_frequency, source_url
  )
  VALUES (
    63235,
    'Knihovna Augustiniánů na St. Brně, A 60',
    'Explicit Summa Magistri G. De trano. Miris scripsit scribat, semper cum domino vivat. Vivat in celis, wlricus nomine felix. Michael.',
    'Končí Summa mistra Goffreda z Trani. Podivuhodně psal, nechť píše dál a žije navždy s Pánem. Ať žije na nebesích šťastný Ulricus jménem. Michael.',
    'Here ends the Summa of Master Goffredus de Trano. He wrote wonderfully — may he keep writing and ever live with the Lord. May happy Ulricus live in heaven. Michael.',
    'Ulricus',
    'Brno (Staré Brno)',
    1234,
    '189v',
    'Ornamentální kaligrafický explicit psaný střídavě červeným a modrým inkoustem ve dvou dvouřádkových blocích pod hlavním textem; níže veršovaný podpis Ulrica a dole jméno Michael.',
    ARRAY['Kresba', 'Rubrika', 'Verše', 'Rasura', 'Změna písma'],
    1,
    'https://imagines.manuscriptorium.com/loris/MZK___-MZKB__A_60________1QWZ5X1-xx/id_0189v/full/full/0/default.jpg'
  )
  ON CONFLICT (heurist_id) DO UPDATE SET
    manuscript_shelfmark = EXCLUDED.manuscript_shelfmark,
    quote = EXCLUDED.quote,
    translation_cs = EXCLUDED.translation_cs,
    translation_en = EXCLUDED.translation_en,
    scribe = EXCLUDED.scribe,
    place = EXCLUDED.place,
    year = EXCLUDED.year,
    locus = EXCLUDED.locus,
    visual_note = EXCLUDED.visual_note,
    features = EXCLUDED.features,
    formula_frequency = EXCLUDED.formula_frequency,
    source_url = EXCLUDED.source_url,
    updated_at = NOW()
  RETURNING id
)
INSERT INTO public.cards (
  colophon_id, slug, title, title_en, rarity, rarity_reason, rarity_reason_en,
  mood, sigil, status, image_url, crop_x, crop_y, crop_w, crop_h, iiif_endpoint,
  created_by, created_by_name, updated_by, updated_by_name
)
SELECT
  id,
  'card-63235',
  'Šťastný Ulricus v nebi',
  'Happy Ulricus in heaven',
  'Legendary',
  'Jeden z nejstarších rukopisů v moravských fondech (13. století) zdobený velkolepým střídavě červeným a modrým písmem a veršovaným požehnáním písaři Ulricovi.',
  'Early 13th-century manuscript featuring alternating red and blue calligraphic blocks and rhymed blessings for the scribe Ulricus.',
  'colour change',
  'Q',
  'published',
  'https://imagines.manuscriptorium.com/loris/MZK___-MZKB__A_60________1QWZ5X1-xx/id_0189v/full/full/0/default.jpg',
  16, 47, 45, 28,
  'https://imagines.manuscriptorium.com/loris/MZK___-MZKB__A_60________1QWZ5X1-xx/id_0189v',
  'c8c1ee9f-0034-4f85-b5f3-beabbbcac2d7'::uuid,
  'Vojtěch Benýšek',
  'c8c1ee9f-0034-4f85-b5f3-beabbbcac2d7'::uuid,
  'Vojtěch Benýšek'
FROM upserted_colophon
ON CONFLICT (slug) DO UPDATE SET
  colophon_id = EXCLUDED.colophon_id,
  title = EXCLUDED.title,
  title_en = EXCLUDED.title_en,
  rarity = EXCLUDED.rarity,
  rarity_reason = EXCLUDED.rarity_reason,
  rarity_reason_en = EXCLUDED.rarity_reason_en,
  mood = EXCLUDED.mood,
  sigil = EXCLUDED.sigil,
  image_url = EXCLUDED.image_url,
  crop_x = EXCLUDED.crop_x,
  crop_y = EXCLUDED.crop_y,
  crop_w = EXCLUDED.crop_w,
  crop_h = EXCLUDED.crop_h,
  iiif_endpoint = EXCLUDED.iiif_endpoint,
  updated_by = EXCLUDED.updated_by,
  updated_by_name = EXCLUDED.updated_by_name,
  updated_at = NOW()
WHERE public.cards.status <> 'published';

-- ------------------------------------------------------------------------------
-- 2) #27549 · Uhádni moje jméno (Strahov, 1405) [Legendary]
-- ------------------------------------------------------------------------------
WITH upserted_colophon AS (
  INSERT INTO public.colophons (
    heurist_id, manuscript_shelfmark, quote, translation_cs, translation_en,
    scribe, place, year, locus, visual_note, features, formula_frequency, source_url
  )
  VALUES (
    27549,
    'Královská kanonie premonstrátů na Strahově, DF III 15',
    'Geschriben noch Crists gepurt vyerczehen hundert Iar vnd darnoch in dem funften Iare an dem heyligen pfyngstabent. Nomen scriptoris si scire velis, tibi prima / Littera cum quarta, denuo prima, duodena / In Alphabeto iuvenum satis explicat ordo. / Laus deo in ewra (?). Post M, post tria CCC superaddas L, duo XX, I, / Tunc fuit is scriptor etatis uel magis uno. / Non igitur debes scriptorem vituperare, / Si tibi scriptura non appareat valitura etc. etc. Amen.',
    'Psáno po narození Krista léta tisícího čtyřstého a pak v pátém roce v předvečer svatého Ducha [6. 6. 1405]. Chceš-li znát jméno písaře: první písmeno se čtvrtým, opět první a dvanácté [A-D-A-M] v chlapecké abecedě ti pořadí jasně vyloží. Chvála Bohu. K M a třem C přičti L, dvě XX a I [1391 — nebo letopočet 1371 podle přepsaného opisu]; tehdy byl tento písař v onom věku či o rok starší. Neměl bys tedy písaře hanět, nebude-li se ti písmo zdát dost povedené atd. Amen.',
    'Written after Christ''s birth in the fourteen hundredth and fifth year on Whitsun Eve [6 June 1405]. If you wish to know the scribe''s name, the first letter with the fourth, again the first, and the twelfth [A-D-A-M] in the boys'' alphabet clearly spells it out. Praise be to God. After M and three Cs add L, two Xs, and I: then the scribe was of that age or one year older. Therefore you should not blame the scribe if the script does not look worthy to you, etc. Amen.',
    'Adam',
    'Střední Evropa',
    1405,
    '151r',
    'Pod německým datem z 6. 6. 1405 následují dva samostatné odstavce latinských leoninských veršů s abecední šifrou jména ADAM a chronogramem věku; závěr je rubrikován.',
    ARRAY['Rubrika', 'Iniciála', 'Šifra', 'Verše', 'Rasura', 'Změna písma'],
    1,
    'https://img.scribes.ff.cuni.cz/Praha/Kralovska_kanonie_premonstratu_na_Strahove/DF_III_15/DF_III_15_f151r.JPG'
  )
  ON CONFLICT (heurist_id) DO UPDATE SET
    manuscript_shelfmark = EXCLUDED.manuscript_shelfmark,
    quote = EXCLUDED.quote,
    translation_cs = EXCLUDED.translation_cs,
    translation_en = EXCLUDED.translation_en,
    scribe = EXCLUDED.scribe,
    place = EXCLUDED.place,
    year = EXCLUDED.year,
    locus = EXCLUDED.locus,
    visual_note = EXCLUDED.visual_note,
    features = EXCLUDED.features,
    formula_frequency = EXCLUDED.formula_frequency,
    source_url = EXCLUDED.source_url,
    updated_at = NOW()
  RETURNING id
)
INSERT INTO public.cards (
  colophon_id, slug, title, title_en, rarity, rarity_reason, rarity_reason_en,
  mood, sigil, status, image_url, crop_x, crop_y, crop_w, crop_h, iiif_endpoint,
  created_by, created_by_name, updated_by, updated_by_name
)
SELECT
  id,
  'card-27549',
  'Uhádni moje jméno',
  'Guess my name',
  'Legendary',
  'Mistrovská veršovaná šifra skrývající jméno ADAM podle pořadí písmen v abecedě (1 + 4 + 1 + 12) spolu s římským chronogramem a omluvou za rukopis.',
  'Masterful rhymed alphabet riddle encoding the name ADAM by letter positions (1st + 4th + 1st + 12th) paired with a Roman-numeral puzzle and modest apology.',
  'scribal voice',
  'Q',
  'published',
  'https://img.scribes.ff.cuni.cz/Praha/Kralovska_kanonie_premonstratu_na_Strahove/DF_III_15/DF_III_15_f151r.JPG',
  14, 52, 72, 28,
  NULL,
  'c8c1ee9f-0034-4f85-b5f3-beabbbcac2d7'::uuid,
  'Vojtěch Benýšek',
  'c8c1ee9f-0034-4f85-b5f3-beabbbcac2d7'::uuid,
  'Vojtěch Benýšek'
FROM upserted_colophon
ON CONFLICT (slug) DO UPDATE SET
  colophon_id = EXCLUDED.colophon_id,
  title = EXCLUDED.title,
  title_en = EXCLUDED.title_en,
  rarity = EXCLUDED.rarity,
  rarity_reason = EXCLUDED.rarity_reason,
  rarity_reason_en = EXCLUDED.rarity_reason_en,
  mood = EXCLUDED.mood,
  sigil = EXCLUDED.sigil,
  image_url = EXCLUDED.image_url,
  crop_x = EXCLUDED.crop_x,
  crop_y = EXCLUDED.crop_y,
  crop_w = EXCLUDED.crop_w,
  crop_h = EXCLUDED.crop_h,
  iiif_endpoint = EXCLUDED.iiif_endpoint,
  updated_by = EXCLUDED.updated_by,
  updated_by_name = EXCLUDED.updated_by_name,
  updated_at = NOW()
WHERE public.cards.status <> 'published';

-- ------------------------------------------------------------------------------
-- 3) #63688 · Píšu, piju, učit se nechci (Praha, 1410–1420) [Legendary]
-- ------------------------------------------------------------------------------
WITH upserted_colophon AS (
  INSERT INTO public.colophons (
    heurist_id, manuscript_shelfmark, quote, translation_cs, translation_en,
    scribe, place, year, locus, visual_note, features, formula_frequency, source_url
  )
  VALUES (
    63688,
    'Národní knihovna České republiky, XIV F 20',
    'Et sic est finis harum fallaciarum. Scribo, bibo, comedo, suspendo, insanio, discere nolo.',
    'A tak je konec těchto logických klamů. Píšu, piju, jím, věším se, šílím — učit se nechci.',
    'And so ends this treatise on logical fallacies. I write, I drink, I eat, I hang myself, I go mad — I refuse to study.',
    'Erhard z Chebu (Erhard de Egra)',
    'Praha',
    1410,
    '129v',
    'Pod bujarým studentským povzdechem následují pod kolofonem písařské zkoušky pera a zdobná písmena abecedy (A a a b b c c d...).',
    ARRAY['Rubrika', 'Verše', 'Rasura'],
    1,
    'https://imagines.manuscriptorium.com/loris/AIPDIG-NKCR__XIV_F_20____2W89YI1-cs/ID0144v/full/full/0/default.jpg'
  )
  ON CONFLICT (heurist_id) DO UPDATE SET
    manuscript_shelfmark = EXCLUDED.manuscript_shelfmark,
    quote = EXCLUDED.quote,
    translation_cs = EXCLUDED.translation_cs,
    translation_en = EXCLUDED.translation_en,
    scribe = EXCLUDED.scribe,
    place = EXCLUDED.place,
    year = EXCLUDED.year,
    locus = EXCLUDED.locus,
    visual_note = EXCLUDED.visual_note,
    features = EXCLUDED.features,
    formula_frequency = EXCLUDED.formula_frequency,
    source_url = EXCLUDED.source_url,
    updated_at = NOW()
  RETURNING id
)
INSERT INTO public.cards (
  colophon_id, slug, title, title_en, rarity, rarity_reason, rarity_reason_en,
  mood, sigil, status, image_url, crop_x, crop_y, crop_w, crop_h, iiif_endpoint,
  created_by, created_by_name, updated_by, updated_by_name
)
SELECT
  id,
  'card-63688',
  'Píšu, piju, učit se nechci',
  'I write, drink, refuse to study',
  'Legendary',
  'Nadčasová studentská zpověď z pražské univerzitní fakulty svobodných umění z let 1410–1420 hned pod traktátem o logických klamech, doplněná abecedou.',
  'Timeless Prague university confession from 1410–1420 following a treatise on logical fallacies, complete with ornamental alphabet pen-trials underneath.',
  'scribal voice',
  'Q',
  'published',
  'https://imagines.manuscriptorium.com/loris/AIPDIG-NKCR__XIV_F_20____2W89YI1-cs/ID0144v/full/full/0/default.jpg',
  2, 51, 84, 17,
  'https://imagines.manuscriptorium.com/loris/AIPDIG-NKCR__XIV_F_20____2W89YI1-cs/ID0144v',
  'c8c1ee9f-0034-4f85-b5f3-beabbbcac2d7'::uuid,
  'Vojtěch Benýšek',
  'c8c1ee9f-0034-4f85-b5f3-beabbbcac2d7'::uuid,
  'Vojtěch Benýšek'
FROM upserted_colophon
ON CONFLICT (slug) DO UPDATE SET
  colophon_id = EXCLUDED.colophon_id,
  title = EXCLUDED.title,
  title_en = EXCLUDED.title_en,
  rarity = EXCLUDED.rarity,
  rarity_reason = EXCLUDED.rarity_reason,
  rarity_reason_en = EXCLUDED.rarity_reason_en,
  mood = EXCLUDED.mood,
  sigil = EXCLUDED.sigil,
  image_url = EXCLUDED.image_url,
  crop_x = EXCLUDED.crop_x,
  crop_y = EXCLUDED.crop_y,
  crop_w = EXCLUDED.crop_w,
  crop_h = EXCLUDED.crop_h,
  iiif_endpoint = EXCLUDED.iiif_endpoint,
  updated_by = EXCLUDED.updated_by,
  updated_by_name = EXCLUDED.updated_by_name,
  updated_at = NOW()
WHERE public.cards.status <> 'published';

-- ------------------------------------------------------------------------------
-- 4) #27575 · Opat pije dobré víno (Čechy, 1466) [Unique]
-- ------------------------------------------------------------------------------
WITH upserted_colophon AS (
  INSERT INTO public.colophons (
    heurist_id, manuscript_shelfmark, quote, translation_cs, translation_en,
    scribe, place, year, locus, visual_note, features, formula_frequency, source_url
  )
  VALUES (
    27575,
    'Královská kanonie premonstrátů na Strahově, DG IV 47',
    '[B]onum vinum cum sapore / bibit abbas cum priore, / sed conventus de peyore / semper solet bibere. / Bibit semper misere, / qui non habet solvere.',
    'Dobré víno s chutí pije opat s převorem, ale konvent z toho horšího musí vždycky píti. Pije vždycky uboze, kdo nemá čím platit.',
    'Good wine with fine savor drinks the abbot with the prior, while the convent always has to drink from the worse cask. He always drinks miserably who has nothing to pay with.',
    'Neznámý písař',
    'Čechy (Strahovský kodex)',
    1466,
    '197v',
    'Goliardský satirický text je zapsán přímo pod renesančně-pozdněgotickými mensurálními notami vícehlasé písně v proslulém Strahovském hudebním kodexu.',
    ARRAY['Rubrika', 'Verše', 'Notový zápis'],
    1,
    'https://imagines.manuscriptorium.com/loris/AIPDIG-KKPS__DG_IV_47____34D3PY9-cs/id402/full/full/0/default.jpg'
  )
  ON CONFLICT (heurist_id) DO UPDATE SET
    manuscript_shelfmark = EXCLUDED.manuscript_shelfmark,
    quote = EXCLUDED.quote,
    translation_cs = EXCLUDED.translation_cs,
    translation_en = EXCLUDED.translation_en,
    scribe = EXCLUDED.scribe,
    place = EXCLUDED.place,
    year = EXCLUDED.year,
    locus = EXCLUDED.locus,
    visual_note = EXCLUDED.visual_note,
    features = EXCLUDED.features,
    formula_frequency = EXCLUDED.formula_frequency,
    source_url = EXCLUDED.source_url,
    updated_at = NOW()
  RETURNING id
)
INSERT INTO public.cards (
  colophon_id, slug, title, title_en, rarity, rarity_reason, rarity_reason_en,
  mood, sigil, status, image_url, crop_x, crop_y, crop_w, crop_h, iiif_endpoint,
  created_by, created_by_name, updated_by, updated_by_name
)
SELECT
  id,
  'card-27575',
  'Opat pije dobré víno',
  'The abbot drinks good wine',
  'Unique',
  'Slavný notovaný goliardský popěvek přímo ze Strahovského hudebního kodexu, utahující si z klášterní hierarchie u vinného džbánu.',
  'Celebrated Goliardic drinking satire complete with mensural musical notation inside the famous 15th-century Strahov Codex.',
  'graphical element',
  'Q',
  'published',
  'https://imagines.manuscriptorium.com/loris/AIPDIG-KKPS__DG_IV_47____34D3PY9-cs/id402/full/full/0/default.jpg',
  11, 6, 85, 36,
  'https://imagines.manuscriptorium.com/loris/AIPDIG-KKPS__DG_IV_47____34D3PY9-cs/id402',
  'c8c1ee9f-0034-4f85-b5f3-beabbbcac2d7'::uuid,
  'Vojtěch Benýšek',
  'c8c1ee9f-0034-4f85-b5f3-beabbbcac2d7'::uuid,
  'Vojtěch Benýšek'
FROM upserted_colophon
ON CONFLICT (slug) DO UPDATE SET
  colophon_id = EXCLUDED.colophon_id,
  title = EXCLUDED.title,
  title_en = EXCLUDED.title_en,
  rarity = EXCLUDED.rarity,
  rarity_reason = EXCLUDED.rarity_reason,
  rarity_reason_en = EXCLUDED.rarity_reason_en,
  mood = EXCLUDED.mood,
  sigil = EXCLUDED.sigil,
  image_url = EXCLUDED.image_url,
  crop_x = EXCLUDED.crop_x,
  crop_y = EXCLUDED.crop_y,
  crop_w = EXCLUDED.crop_w,
  crop_h = EXCLUDED.crop_h,
  iiif_endpoint = EXCLUDED.iiif_endpoint,
  updated_by = EXCLUDED.updated_by,
  updated_by_name = EXCLUDED.updated_by_name,
  updated_at = NOW()
WHERE public.cards.status <> 'published';

-- ------------------------------------------------------------------------------
-- 5) #27171 · Napsala sestra Magdalena (Medingen, 1476) [Unique]
-- ------------------------------------------------------------------------------
WITH upserted_colophon AS (
  INSERT INTO public.colophons (
    heurist_id, manuscript_shelfmark, quote, translation_cs, translation_en,
    scribe, place, year, locus, visual_note, features, formula_frequency, source_url
  )
  VALUES (
    27171,
    'Knihovna Národního muzea, XIII C 20',
    'Item das puch ist aus geschriben worden an des heiligen Byschoffs unn marters tag sant Lamperti do man czalt nach unsers lieben herren gepurt M° CCCC° und in dem LXXVI jar unn hat geschriben soror Magdalena Toppleryn zu nucz dem Closter ze Medingen prediger orden. Orate pro me.',
    'Tato kniha byla dopsána v den svatého biskupa a mučedníka Lamberta [17. září], když se psalo po narození našeho milého Pána 1476. léto, a napsala ji sestra Magdalena Topplerin ku prospěchu kláštera v Medingenu řádu kazatelského. Modlete se za mne.',
    'This book was finished on the feast of the holy bishop and martyr St. Lambert [17 September] in the year 1476 from the birth of our dear Lord, and Sister Magdalena Topplerin wrote it for the benefit of the Dominican convent of Medingen. Pray for me.',
    'Magdalena Topplerin',
    'Klášter Maria Medingen (Švábsko)',
    1476,
    '206vb',
    'Kompletní rubrikovaný kolofon zakončuje pravý sloupec v červeném inkoustu; přímo pod linkou stojí samostatná prosba „Orate p(ro) me“.',
    ARRAY['Rubrika', 'Iniciála', 'Rasura'],
    1,
    'https://imagines.manuscriptorium.com/loris/KNM___-NMP___XIII_C_20___24U1WL1-en/id418/full/full/0/default.jpg'
  )
  ON CONFLICT (heurist_id) DO UPDATE SET
    manuscript_shelfmark = EXCLUDED.manuscript_shelfmark,
    quote = EXCLUDED.quote,
    translation_cs = EXCLUDED.translation_cs,
    translation_en = EXCLUDED.translation_en,
    scribe = EXCLUDED.scribe,
    place = EXCLUDED.place,
    year = EXCLUDED.year,
    locus = EXCLUDED.locus,
    visual_note = EXCLUDED.visual_note,
    features = EXCLUDED.features,
    formula_frequency = EXCLUDED.formula_frequency,
    source_url = EXCLUDED.source_url,
    updated_at = NOW()
  RETURNING id
)
INSERT INTO public.cards (
  colophon_id, slug, title, title_en, rarity, rarity_reason, rarity_reason_en,
  mood, sigil, status, image_url, crop_x, crop_y, crop_w, crop_h, iiif_endpoint,
  created_by, created_by_name, updated_by, updated_by_name
)
SELECT
  id,
  'card-27171',
  'Napsala sestra Magdalena',
  'Written by Sister Magdalena',
  'Unique',
  'Vzácný podepsaný rubrikovaný kolofon ženy-písařky: dominikánská převorka sestra Magdalena Topplerin z Medingenu prosí na závěr čtenáře o modlitbu.',
  'Rare rubricated colophon by a named woman scribe: Sister Magdalena Topplerin of the reformed Maria Medingen Dominican convent asks readers to pray for her.',
  'colour change',
  'Q',
  'published',
  'https://imagines.manuscriptorium.com/loris/KNM___-NMP___XIII_C_20___24U1WL1-en/id418/full/full/0/default.jpg',
  54, 55, 41, 28,
  'https://imagines.manuscriptorium.com/loris/KNM___-NMP___XIII_C_20___24U1WL1-en/id418',
  'c8c1ee9f-0034-4f85-b5f3-beabbbcac2d7'::uuid,
  'Vojtěch Benýšek',
  'c8c1ee9f-0034-4f85-b5f3-beabbbcac2d7'::uuid,
  'Vojtěch Benýšek'
FROM upserted_colophon
ON CONFLICT (slug) DO UPDATE SET
  colophon_id = EXCLUDED.colophon_id,
  title = EXCLUDED.title,
  title_en = EXCLUDED.title_en,
  rarity = EXCLUDED.rarity,
  rarity_reason = EXCLUDED.rarity_reason,
  rarity_reason_en = EXCLUDED.rarity_reason_en,
  mood = EXCLUDED.mood,
  sigil = EXCLUDED.sigil,
  image_url = EXCLUDED.image_url,
  crop_x = EXCLUDED.crop_x,
  crop_y = EXCLUDED.crop_y,
  crop_w = EXCLUDED.crop_w,
  crop_h = EXCLUDED.crop_h,
  iiif_endpoint = EXCLUDED.iiif_endpoint,
  updated_by = EXCLUDED.updated_by,
  updated_by_name = EXCLUDED.updated_by_name,
  updated_at = NOW()
WHERE public.cards.status <> 'published';

-- ------------------------------------------------------------------------------
-- 6) #77685 · Upálen v Kostnici pro pravdu (Budyšín, 1417) [Unique]
-- ------------------------------------------------------------------------------
WITH upserted_colophon AS (
  INSERT INTO public.colophons (
    heurist_id, manuscript_shelfmark, quote, translation_cs, translation_en,
    scribe, place, year, locus, visual_note, features, formula_frequency, source_url
  )
  VALUES (
    77685,
    'Stadtbibliothek Bautzen / Gersdorffsche Stiftungsbibliothek (SLUB Dresden), 8° 6',
    'Explicit tractatulus de ecclesia finitus Anno domini Millessimo cccc° xvii° Sabbato proximo post festum Sancte margarethe. Editus per magistrum Johannem de hussinecz, sacre Theologie Bacalarium, qui est combustus in Constancia per synodum propter ewangelicam veritatem, quam fideliter predicavit, Anno domini m° cccc° xv° in octava apostolorum petri et pauli etc.',
    'Končí pojednání O církvi [De ecclesia], dokončené léta Páně 1417 v sobotu nejbližší po svátku svaté Markéty [17. července 1417]. Sepsal jej mistr Jan z Husince, bakalář svaté teologie, jenž byl koncilem v Kostnici upálen pro evangelickou pravdu, kterou věrně kázal, léta Páně 1415 v oktávu apoštolů Petra a Pavla [6. července 1415] atd.',
    'Here ends the little treatise On the Church [De ecclesia], finished AD 1417 on the Saturday next after the feast of St. Margaret [17 July 1417]. Composed by Master Jan of Husinec, Bachelor of Sacred Theology, who was burned at the stake in Constance by the council for the evangelical truth which he faithfully preached, AD 1415 in the octave of the Apostles Peter and Paul [6 July 1415] etc.',
    'Neznámý písař',
    'Čechy / Budyšín (Bautzen)',
    1417,
    '167v',
    'Desetiřádkový kolofon v červeně linkované mřížce a rámečku s rubrikovanými iniciálami, pořízený 17. července 1417 — pouhé dva roky po kostnické hranici Jana Husa a ještě za trvání kostnického koncilu.',
    ARRAY['Rubrika', 'Iniciála', 'Rasura', 'Změna písma'],
    1,
    'https://digital.slub-dresden.de/data/kitodo/SammJoHuu_1810084571/SammJoHuu_1810084571_tif/jpegs/00000336.tif.large.jpg'
  )
  ON CONFLICT (heurist_id) DO UPDATE SET
    manuscript_shelfmark = EXCLUDED.manuscript_shelfmark,
    quote = EXCLUDED.quote,
    translation_cs = EXCLUDED.translation_cs,
    translation_en = EXCLUDED.translation_en,
    scribe = EXCLUDED.scribe,
    place = EXCLUDED.place,
    year = EXCLUDED.year,
    locus = EXCLUDED.locus,
    visual_note = EXCLUDED.visual_note,
    features = EXCLUDED.features,
    formula_frequency = EXCLUDED.formula_frequency,
    source_url = EXCLUDED.source_url,
    updated_at = NOW()
  RETURNING id
)
INSERT INTO public.cards (
  colophon_id, slug, title, title_en, rarity, rarity_reason, rarity_reason_en,
  mood, sigil, status, image_url, crop_x, crop_y, crop_w, crop_h, iiif_endpoint,
  created_by, created_by_name, updated_by, updated_by_name
)
SELECT
  id,
  'card-77685',
  'Upálen v Kostnici pro pravdu',
  'Burned at Constance for the truth',
  'Unique',
  'Mimořádné svědectví ze 17. července 1417 v jednom z nejstarších husitských sborníků (Jan Hus a Jakoubek ze Stříbra): červeně orámovaný kolofon k De ecclesia výslovně vyznává, že Jan Hus byl v Kostnici upálen za věrně hlásanou pravdu.',
  'Extraordinary witness from 17 July 1417 in one of the earliest surviving Hussite miscellanies (Jan Hus & Jakoubek of Stříbro): a red-ruled colophon to De ecclesia testifying that Hus was burned at Constance for faithfully preaching evangelical truth.',
  'highlighted writing',
  'Q',
  'published',
  'https://digital.slub-dresden.de/data/kitodo/SammJoHuu_1810084571/SammJoHuu_1810084571_tif/jpegs/00000336.tif.large.jpg',
  26, 47, 71, 42,
  'https://images.iiif.slub-dresden.de/iiif/2/data%2Fkitodo%2FSammJoHuu_1810084571%2FSammJoHuu_1810084571_tif%2Fjpegs%2F00000336.tif.large.jpg',
  'c8c1ee9f-0034-4f85-b5f3-beabbbcac2d7'::uuid,
  'Vojtěch Benýšek',
  'c8c1ee9f-0034-4f85-b5f3-beabbbcac2d7'::uuid,
  'Vojtěch Benýšek'
FROM upserted_colophon
ON CONFLICT (slug) DO UPDATE SET
  colophon_id = EXCLUDED.colophon_id,
  title = EXCLUDED.title,
  title_en = EXCLUDED.title_en,
  rarity = EXCLUDED.rarity,
  rarity_reason = EXCLUDED.rarity_reason,
  rarity_reason_en = EXCLUDED.rarity_reason_en,
  mood = EXCLUDED.mood,
  sigil = EXCLUDED.sigil,
  image_url = EXCLUDED.image_url,
  crop_x = EXCLUDED.crop_x,
  crop_y = EXCLUDED.crop_y,
  crop_w = EXCLUDED.crop_w,
  crop_h = EXCLUDED.crop_h,
  iiif_endpoint = EXCLUDED.iiif_endpoint,
  updated_by = EXCLUDED.updated_by,
  updated_by_name = EXCLUDED.updated_by_name,
  updated_at = NOW()
WHERE public.cards.status <> 'published';

-- ------------------------------------------------------------------------------
-- 7) #75459 · Petrův autoportrét (Zhořelec, 1442) [Unique]
-- ------------------------------------------------------------------------------
WITH upserted_colophon AS (
  INSERT INTO public.colophons (
    heurist_id, manuscript_shelfmark, quote, translation_cs, translation_en,
    scribe, place, year, locus, visual_note, features, formula_frequency, source_url
  )
  VALUES (
    75459,
    'Národní knihovna České republiky, V H 1',
    'Expliciunt verba deponentialia in Grelicz [Gerlicz?, Gorlicz?] nicht etc. in secunda feria post dedicacionem nicht etc. 1442 fulgens memoria. Petrus.',
    'Končí deponentní slovesa ve Zhořelci (?) — nic atd., v pondělí po posvěcení kostela — nic atd., 1442, zářící památka. Petr.',
    'Here end the deponent verbs in Görlitz (?) — not etc., on the Monday after church dedication — not etc., 1442, shining memory. Petrus.',
    'Petrus',
    'Zhořelec (Görlitz)',
    1442,
    '195v',
    'Jednořádkový až dvouřádkový kolofon v horním okraji stránky doprovází přímo vlevo drobná perokresba tváře písaře s jmenovkou Petrus.',
    ARRAY['Kresba', 'Rubrika', 'Šifra', 'Rasura'],
    1,
    'https://imagines.manuscriptorium.com/loris/AIPDIG-NKCR__V_H_1_______1SW8HD1-cs/ID0234v/full/full/0/default.jpg'
  )
  ON CONFLICT (heurist_id) DO UPDATE SET
    manuscript_shelfmark = EXCLUDED.manuscript_shelfmark,
    quote = EXCLUDED.quote,
    translation_cs = EXCLUDED.translation_cs,
    translation_en = EXCLUDED.translation_en,
    scribe = EXCLUDED.scribe,
    place = EXCLUDED.place,
    year = EXCLUDED.year,
    locus = EXCLUDED.locus,
    visual_note = EXCLUDED.visual_note,
    features = EXCLUDED.features,
    formula_frequency = EXCLUDED.formula_frequency,
    source_url = EXCLUDED.source_url,
    updated_at = NOW()
  RETURNING id
)
INSERT INTO public.cards (
  colophon_id, slug, title, title_en, rarity, rarity_reason, rarity_reason_en,
  mood, sigil, status, image_url, crop_x, crop_y, crop_w, crop_h, iiif_endpoint,
  created_by, created_by_name, updated_by, updated_by_name
)
SELECT
  id,
  'card-75459',
  'Petrův autoportrét',
  'Petrus''s self-portrait',
  'Unique',
  'Mimořádně vzácná dobová perokresba tváře samotného písaře Petra přímo vedle záhlavního kolofonu a škrtnutých slov „nicht“ z roku 1442.',
  'Exceptionally rare pen-drawn face of the scribe Petrus himself right beside his 1442 colophon and playful German interjections ''nicht''.',
  'graphical element',
  'Q',
  'published',
  'https://imagines.manuscriptorium.com/loris/AIPDIG-NKCR__V_H_1_______1SW8HD1-cs/ID0234v/full/full/0/default.jpg',
  4, 1, 88, 16,
  'https://imagines.manuscriptorium.com/loris/AIPDIG-NKCR__V_H_1_______1SW8HD1-cs/ID0234v',
  'c8c1ee9f-0034-4f85-b5f3-beabbbcac2d7'::uuid,
  'Vojtěch Benýšek',
  'c8c1ee9f-0034-4f85-b5f3-beabbbcac2d7'::uuid,
  'Vojtěch Benýšek'
FROM upserted_colophon
ON CONFLICT (slug) DO UPDATE SET
  colophon_id = EXCLUDED.colophon_id,
  title = EXCLUDED.title,
  title_en = EXCLUDED.title_en,
  rarity = EXCLUDED.rarity,
  rarity_reason = EXCLUDED.rarity_reason,
  rarity_reason_en = EXCLUDED.rarity_reason_en,
  mood = EXCLUDED.mood,
  sigil = EXCLUDED.sigil,
  image_url = EXCLUDED.image_url,
  crop_x = EXCLUDED.crop_x,
  crop_y = EXCLUDED.crop_y,
  crop_w = EXCLUDED.crop_w,
  crop_h = EXCLUDED.crop_h,
  iiif_endpoint = EXCLUDED.iiif_endpoint,
  updated_by = EXCLUDED.updated_by,
  updated_by_name = EXCLUDED.updated_by_name,
  updated_at = NOW()
WHERE public.cards.status <> 'published';

COMMIT;
