-- ==============================================================================
-- QUILLDROP: Příprava 16 kurátorovaných karet ke kontrole (13× Unique, 3× Legendary)
-- Vygenerováno a vizuálně ověřeno podle originálních skenů i odborných katalogů.
-- Vkládá kolofony do `public.colophons` a karty do `public.cards` se `status = 'review'`.
-- Bezpečné pro opakované spuštění (idempotentní přes ON CONFLICT); již publikované
-- karty se nepřepisují.
-- ==============================================================================

BEGIN;

-- ------------------------------------------------------------------------------
-- 1) #27544 · Strahovský evangeliář: Alfa a Omega (Tours / Trevír, kol. 860) [Unique]
-- ------------------------------------------------------------------------------
WITH upserted_colophon AS (
  INSERT INTO public.colophons (
    heurist_id, manuscript_shelfmark, quote, translation_cs, translation_en,
    scribe, place, year, locus, visual_note, features, formula_frequency, source_url
  )
  VALUES (
    27544,
    'Královská kanonie premonstrátů na Strahově, DF III 3',
    'Explicit Evangelium secundum Matheum. ΑΩ ΓΡΑ ΘΙ ΑΣ',
    'Končí evangelium podle Matouše. Alfa a Omega (Kristus počátek i konec), Bohu díky [řecky gratias psáno řeckou abecedou s nadsazenými značkami].',
    'Here ends the Gospel according to Matthew. Alpha and Omega, thanks be to God [Greek letters transcription of Latin gratias].',
    'Neznámý písař (skriptorium sv. Martina v Tours)',
    'Tours / Trevír (Trier)',
    860,
    '68r',
    'Zlatá majuskule na purpurovém pergamenu přechází na spodku stránky v červenou kapitálu a rubrikovanou řeckou formuli ΑΩ ΓΡΑ ΘΙ ΑΣ; na fol. 2r je trevírská kletba na zloděje (anathema sit).',
    ARRAY['Rubrika', 'Purpur a zlato', 'Řecká formule'],
    1,
    'https://imagines.manuscriptorium.com/loris/AIPDIG-KKPS__DF_III_3____2AK5E23-cs/id141/full/full/0/default.jpg'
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
  created_by_name, updated_by_name
)
SELECT
  id,
  'card-27544',
  'Strahovský evangeliář: Alfa a Omega',
  'The Strahov Gospels: Alpha & Omega',
  'Unique',
  'Nejstarší klenot katalogu z 9. století: karolinský Strahovský evangeliář ze sv. Martina v Tours se zlatým písmem na purpuru a latinsko-řeckým kolofonem.',
  'Oldest treasure in the catalog from the 9th century: the Carolingian Strahov Gospels from St. Martin''s in Tours pairing gold-on-purple script with a Latin-Greek colophon.',
  'colour change',
  'Q',
  'review',
  'https://imagines.manuscriptorium.com/loris/AIPDIG-KKPS__DF_III_3____2AK5E23-cs/id141/full/full/0/default.jpg',
  7, 56, 78, 33,
  'https://imagines.manuscriptorium.com/loris/AIPDIG-KKPS__DF_III_3____2AK5E23-cs/id141',
  'Kurátorský výběr',
  'Kurátorský výběr'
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
  updated_by_name = EXCLUDED.updated_by_name,
  updated_at = NOW()
WHERE public.cards.status <> 'published';

-- ------------------------------------------------------------------------------
-- 2) #75459 · Autoportrét písaře Petra ze Zhořelce (Zhořelec, 1442) [Unique]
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
  created_by_name, updated_by_name
)
SELECT
  id,
  'card-75459',
  'Autoportrét písaře Petra ze Zhořelce',
  'Self-Portrait of Scribe Petrus of Görlitz',
  'Unique',
  'Mimořádně vzácná dobová perokresba tváře samotného písaře Petra přímo vedle záhlavního kolofonu a škrtnutých slov „nicht“ z roku 1442.',
  'Exceptionally rare pen-drawn face of the scribe Petrus himself right beside his 1442 colophon and playful German interjections ''nicht''.',
  'graphical element',
  'Q',
  'review',
  'https://imagines.manuscriptorium.com/loris/AIPDIG-NKCR__V_H_1_______1SW8HD1-cs/ID0234v/full/full/0/default.jpg',
  4, 1, 88, 16,
  'https://imagines.manuscriptorium.com/loris/AIPDIG-NKCR__V_H_1_______1SW8HD1-cs/ID0234v',
  'Kurátorský výběr',
  'Kurátorský výběr'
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
  updated_by_name = EXCLUDED.updated_by_name,
  updated_at = NOW()
WHERE public.cards.status <> 'published';

-- ------------------------------------------------------------------------------
-- 3) #63573 · Kouřimský graduál Jana Mikuše (Hradec Králové, 1470) [Unique]
-- ------------------------------------------------------------------------------
WITH upserted_colophon AS (
  INSERT INTO public.colophons (
    heurist_id, manuscript_shelfmark, quote, translation_cs, translation_en,
    scribe, place, year, locus, visual_note, features, formula_frequency, source_url
  )
  VALUES (
    63573,
    'Národní knihovna České republiky, XIV A 1',
    'Cum Christus deus et homo, alma de virgine natus prodiit millesimus quadringentesimus annus septuagesimus, qui tunc hoc eo tempore fluxit, monstrat, quem felicem hic codex exitum sumsit. Hunc Johannes Mikus fecit de Hradecz ortus Albea subtus manante, insuper operam dando illuminavit, ut sit velut purpura tinctus. At quicunque librum inspectas, voce sonora astripotenti deo dum tonans fundis precatus, non dedigneris mei memor te fore queso.',
    'Když od narození Krista, Boha a člověka z vznešené Panny, vzešel tisící čtyřstý sedmdesátý rok, jenž tehdy plynul, ukazuje, jakého šťastného konce dosáhl tento kodex. Zhotovil jej Jan Mikuš, rodák z Hradce nad Labem, a nadto si dal práci s jeho iluminací, aby zářil jako zbarvený purpurem. A kdokoliv v knihu nahlížíš a zvučným hlasem vzdáváš hřmící modlitby všemohoucímu Bohu, nezhrzni prosím a vzpomeň si na mne.',
    'When from the birth of Christ, God and man born of the gracious Virgin, the one thousand four hundred and seventieth year dawned, it reveals the happy completion this codex reached. Jan Mikuš, born in Hradec where the Elbe flows below, crafted it and also took pains to illuminate it so that it glows as if dyed in purple. Whoever gazes into this book while lifting resonant prayers to almighty God, disdain not, I pray, to remember me.',
    'Jan Mikuš z Hradce Králové (Johannes Mikus de Hradecz)',
    'Hradec Králové',
    1470,
    '1r',
    'Samostatná celostránková dedikace v kaligrafické gotické textuře s červenou iniciálou C uvozuje slavný Kouřimský graduál pořízený pro kostel sv. Štěpána v Kouřimi.',
    ARRAY['Rubrika', 'Iniciála', 'Rasura'],
    1,
    'https://imagines.manuscriptorium.com/loris/AIPDIG-NKCR__XIV_A_1_____3T6M8OC-cs/ID0001r/full/full/0/default.jpg'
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
  created_by_name, updated_by_name
)
SELECT
  id,
  'card-63573',
  'Kouřimský graduál Jana Mikuše',
  'The Kouřim Gradual of Jan Mikuš',
  'Unique',
  'Samostatná reprezentativní dedikační strana monumentálního Kouřimského graduálu, na níž se podepsal jak písař, tak iluminátor Jan Mikuš z Hradce Králové.',
  'Full-page calligraphic dedication opening the monumental Kouřim Gradual, naming Jan Mikuš of Hradec Králové as both scribe and illuminator.',
  'highlighted writing',
  'Q',
  'review',
  'https://imagines.manuscriptorium.com/loris/AIPDIG-NKCR__XIV_A_1_____3T6M8OC-cs/ID0001r/full/full/0/default.jpg',
  15, 20, 70, 38,
  'https://imagines.manuscriptorium.com/loris/AIPDIG-NKCR__XIV_A_1_____3T6M8OC-cs/ID0001r',
  'Kurátorský výběr',
  'Kurátorský výběr'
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
  updated_by_name = EXCLUDED.updated_by_name,
  updated_at = NOW()
WHERE public.cards.status <> 'published';

-- ------------------------------------------------------------------------------
-- 4) #63235 · Dvoubarevný kolofon písaře Ulrica (Staré Brno, 1234) [Legendary]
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
  created_by_name, updated_by_name
)
SELECT
  id,
  'card-63235',
  'Dvoubarevný kolofon písaře Ulrica',
  'Two-Color Calligraphic Colophon of Ulricus',
  'Legendary',
  'Jeden z nejstarších rukopisů v moravských fondech (13. století) zdobený velkolepým střídavě červeným a modrým písmem a veršovaným požehnáním písaři Ulricovi.',
  'Early 13th-century manuscript featuring alternating red and blue calligraphic blocks and rhymed blessings for the scribe Ulricus.',
  'colour change',
  'Q',
  'review',
  'https://imagines.manuscriptorium.com/loris/MZK___-MZKB__A_60________1QWZ5X1-xx/id_0189v/full/full/0/default.jpg',
  16, 47, 45, 28,
  'https://imagines.manuscriptorium.com/loris/MZK___-MZKB__A_60________1QWZ5X1-xx/id_0189v',
  'Kurátorský výběr',
  'Kurátorský výběr'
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
  updated_by_name = EXCLUDED.updated_by_name,
  updated_at = NOW()
WHERE public.cards.status <> 'published';

-- ------------------------------------------------------------------------------
-- 5) #27549 · Abecední hádanka písaře Adama (Strahov, 1405) [Legendary]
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
  created_by_name, updated_by_name
)
SELECT
  id,
  'card-27549',
  'Abecední hádanka písaře Adama',
  'Alphabet Riddle of Scribe Adam',
  'Legendary',
  'Mistrovská veršovaná šifra skrývající jméno ADAM podle pořadí písmen v abecedě (1 + 4 + 1 + 12) spolu s římským chronogramem a omluvou za rukopis.',
  'Masterful rhymed alphabet riddle encoding the name ADAM by letter positions (1st + 4th + 1st + 12th) paired with a Roman-numeral puzzle and modest apology.',
  'scribal voice',
  'Q',
  'review',
  'https://img.scribes.ff.cuni.cz/Praha/Kralovska_kanonie_premonstratu_na_Strahove/DF_III_15/DF_III_15_f151r.JPG',
  14, 52, 72, 28,
  NULL,
  'Kurátorský výběr',
  'Kurátorský výběr'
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
  updated_by_name = EXCLUDED.updated_by_name,
  updated_at = NOW()
WHERE public.cards.status <> 'published';

-- ------------------------------------------------------------------------------
-- 6) #27779 · Zpáteční kryptogram: V mandlové polévce (Olomouc, 1493) [Unique]
-- ------------------------------------------------------------------------------
WITH upserted_colophon AS (
  INSERT INTO public.colophons (
    heurist_id, manuscript_shelfmark, quote, translation_cs, translation_en,
    scribe, place, year, locus, visual_note, features, formula_frequency, source_url
  )
  VALUES (
    27779,
    'Vědecká knihovna v Olomouci, M I 329',
    'Et sic est finis eodem anno feria quinta in die sanctorum Gereonis, Cassi, Florentii et aliorum nepus lednam red ni, ut supra.',
    'A tak je konec téhož roku ve čtvrtek v den svatých Gereona, Cassia, Florentia a druhů [10. 10. 1493] „v mandlové polévce“ [německy pozpátku: nepus lednam red ni = in der mandel supen], jak výše uvedeno.',
    'And so is the end in the same year on Thursday, feast of Saints Gereon, Cassius, Florentius and companions [10 Oct 1493], ''in almond soup'' [German spelled backwards: nepus lednam red ni = in der mandel supen], as above.',
    'Neznámý písař',
    'Neznámé místo',
    1493,
    '112v',
    'Poslední dva řádky sloupce jsou zvýrazněny červeným podtržením a rubrikovými tahy; zrcadlově obrácená slova „nepus lednam red ni“ stojí přímo nad spodní linkou.',
    ARRAY['Rubrika', 'Iniciála', 'Šifra', 'Rasura'],
    1,
    'https://img.scribes.ff.cuni.cz/Olomouc/Vedecka_knihovna/M_I_329/M_I_329_f112v.JPG'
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
  created_by_name, updated_by_name
)
SELECT
  id,
  'card-27779',
  'Zpáteční kryptogram: V mandlové polévce',
  'Backwards Cryptogram: In Almond Soup',
  'Unique',
  'Hravý středověký kryptogram: uprostřed vážného církevního data z roku 1493 ukryl písař pozpátku zapsanou německou poznámku „in der mandel supen“ (v mandlové polévce).',
  'Playful 1493 cryptogram: tucked into a formal feast-day dating sits a German phrase written backwards — ''nepus lednam red ni'' (in almond soup).',
  'scribal voice',
  'Q',
  'review',
  'https://img.scribes.ff.cuni.cz/Olomouc/Vedecka_knihovna/M_I_329/M_I_329_f112v.JPG',
  16, 40, 70, 16,
  NULL,
  'Kurátorský výběr',
  'Kurátorský výběr'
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
  updated_by_name = EXCLUDED.updated_by_name,
  updated_at = NOW()
WHERE public.cards.status <> 'published';

-- ------------------------------------------------------------------------------
-- 7) #75328 · Utajená šifra: Nkcplbxs Krblpwkcz (Čechy, kol. 1400) [Unique]
-- ------------------------------------------------------------------------------
WITH upserted_colophon AS (
  INSERT INTO public.colophons (
    heurist_id, manuscript_shelfmark, quote, translation_cs, translation_en,
    scribe, place, year, locus, visual_note, features, formula_frequency, source_url
  )
  VALUES (
    75328,
    'Národní knihovna České republiky, V F 11',
    'Explicit Summa viciorum et virtutum anno domini millesimo trecentesimo […] in die sancti Wenceslay. Nkcplbxs Krblpwkcz.',
    'Končí Summa neřestí a ctností léta Páně tisícího třístého […] v den svatého Václava. Mikuláš Kralowic [zašifrováno posunem samohlásek: Nkcplbxs Krblpwkcz].',
    'Here ends the Summa on Vices and Virtues in the year 13[…] on St. Wenceslas'' Day. Nicolaus Kralowicz [encrypted via vowel substitution: Nkcplbxs Krblpwkcz].',
    'Nicolaus Kralowicz (Mikuláš z Kralovic)',
    'Čechy',
    1400,
    '181v',
    'Samotný kolofon pod textem byl záměrně rozmazán a zašpiněn; pod rozetřenou vrstvou prosvítá český svatováclavský letopočet i zašifrovaný podpis.',
    ARRAY['Rubrika', 'Šifra', 'Rasura'],
    1,
    'https://img.scribes.ff.cuni.cz/Praha/NK/V_F_11/V_F_11_f182v.JPG'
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
  created_by_name, updated_by_name
)
SELECT
  id,
  'card-75328',
  'Utajená šifra: Nkcplbxs Krblpwkcz',
  'Encrypted & Smudged Name: Nkcplbxs Krblpwkcz',
  'Unique',
  'Učebnicová samohlásková substituční šifra českého písaře Mikuláše z Kralovic (a→b, e→f, i→k, o→p, u→x) navrch záměrně zakrytá šmouhou na pergamenu.',
  'Classic Bohemian vowel-substitution cipher for Nicolaus Kralowicz (Nkcplbxs Krblpwkcz), doubly concealed beneath an intentional smudge on the folio.',
  'scribal voice',
  'Q',
  'review',
  'https://img.scribes.ff.cuni.cz/Praha/NK/V_F_11/V_F_11_f182v.JPG',
  22, 22, 72, 16,
  NULL,
  'Kurátorský výběr',
  'Kurátorský výběr'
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
  updated_by_name = EXCLUDED.updated_by_name,
  updated_at = NOW()
WHERE public.cards.status <> 'published';

-- ------------------------------------------------------------------------------
-- 8) #76650 · Pražská hádanka o vráně a sněhu (Praha, Staré Město, 1372) [Unique]
-- ------------------------------------------------------------------------------
WITH upserted_colophon AS (
  INSERT INTO public.colophons (
    heurist_id, manuscript_shelfmark, quote, translation_cs, translation_en,
    scribe, place, year, locus, visual_note, features, formula_frequency, source_url
  )
  VALUES (
    76650,
    'Národní knihovna České republiky, XX A 10',
    'Est avis in nemore, nigro vestita colore. Cui cor si demis, fit res albissma nimis. Anno domini Milessimo Trecentesimo septuagessimo secundo in domo Clementis civis Maioris Civitatis Pragensi, finitus adventus quadragessima subsequente per manus Alienius proxima feria sexta post festorum sanctorum Tiburcii et Valeriani etc.',
    'Je v háji pták v černém šatu oděný [cornix = vrána]; vezmeš-li mu srdce [cor], vznikne věc převelice bílá [nix = sníh]. Léta Páně 1372 v domě Klimenta, měšťana Starého Města pražského, dokončeno od adventu přes postní dobu následující rukou jakousi cizí v pátek po svátku svatých Tiburtia a Valeriana [16. 4. 1372] atd.',
    'There is a bird in the grove clad in black color [cornix = crow]; if you take away its heart [cor], it becomes a thing exceeding white [nix = snow]. Year of the Lord 1372 in the house of Clement, citizen of the Old Town of Prague, finished from Advent through Lent by a stranger''s hand on the Friday after Saints Tiburtius and Valerian [16 April 1372] etc.',
    'Neznámý písař',
    'Praha, Staré Město (dům měšťana Klimenta)',
    1372,
    '122r',
    'Dvousloupcový kodex se slovní hádankou uprostřed pravého sloupce a rozsáhlým pražským kolofonem s rubrikovanými iniciálami pod ní.',
    ARRAY['Rubrika', 'Verše'],
    1,
    'https://imagines.manuscriptorium.com/loris/AIPDIG-NKCR__XX_A_10_____0WJJJEA-cs/ID0122R/full/full/0/default.jpg'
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
  created_by_name, updated_by_name
)
SELECT
  id,
  'card-76650',
  'Pražská hádanka o vráně a sněhu',
  'Prague Riddle of the Crow and Snow',
  'Unique',
  'Poetická pražská slovní hříčka z roku 1372 psaná přímo v domě staroměstského měšťana Klimenta: z černé vrány (CORNIX) bez srdce (COR) se zrodí bílý sníh (NIX).',
  'Poetic 1372 riddle inscribed inside Prague citizen Clement''s Old Town house: strip the heart (COR) from a black crow (CORNIX) to get pure white snow (NIX).',
  'scribal voice',
  'Q',
  'review',
  'https://imagines.manuscriptorium.com/loris/AIPDIG-NKCR__XX_A_10_____0WJJJEA-cs/ID0122R/full/full/0/default.jpg',
  42, 45, 44, 32,
  'https://imagines.manuscriptorium.com/loris/AIPDIG-NKCR__XX_A_10_____0WJJJEA-cs/ID0122R',
  'Kurátorský výběr',
  'Kurátorský výběr'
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
  updated_by_name = EXCLUDED.updated_by_name,
  updated_at = NOW()
WHERE public.cards.status <> 'published';

-- ------------------------------------------------------------------------------
-- 9) #75509 · Hádanka o myši a mouše (Jan Čech z Chlumce, 1411) [Unique]
-- ------------------------------------------------------------------------------
WITH upserted_colophon AS (
  INSERT INTO public.colophons (
    heurist_id, manuscript_shelfmark, quote, translation_cs, translation_en,
    scribe, place, year, locus, visual_note, features, formula_frequency, source_url
  )
  VALUES (
    75509,
    'Národní knihovna České republiky, V H 26',
    'Est finis. Si caput est, currit, ventrem sibi iunge, volabit. Explicit Alanus De planctu nature per manus Iohannis Bohemi de Chlumecz et cetera anno domini M° CCCC° XI finitus feria quarta ante festum Pasce.',
    'Je konec. Je-li tu hlava, utíká [mus = myš]; připojíš-li bříško [ca], vzlétne [musca = moucha]. Končí Alanův Nářek přírody rukou Jana Čecha z Chlumce atd. léta Páně 1411, dokončeno ve středu před Velikonocemi.',
    'It is the end. If it is only the head, it runs [mus = mouse]; add its belly [ca], and it will fly [musca = fly]. Here ends Alanus De planctu naturae by the hand of John the Bohemian of Chlumec, AD 1411, finished on the Wednesday before Easter.',
    'Iohannes Bohemus de Chlumecz (Jan Čech z Chlumce)',
    'Čechy',
    1411,
    '63v',
    'Hádankový hexametr stojí těsně nad monumentálním pětiradkovým explicitním kolofonem v silné gotické textuře.',
    ARRAY['Rubrika', 'Iniciála', 'Verše', 'Rasura', 'Změna písma'],
    1,
    'https://imagines.manuscriptorium.com/loris/AIPDIG-NKCR__V_H_26______1LLJMOA-cs/ID0065v/full/full/0/default.jpg'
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
  created_by_name, updated_by_name
)
SELECT
  id,
  'card-75509',
  'Hádanka o myši a mouše (Jan z Chlumce)',
  'Riddle of Mouse and Fly (Jan of Chlumec)',
  'Unique',
  'Důmyslná slovní hříčka českého písaře z Chlumce nad mohutným kaligrafickým explicitem: hlava běhá (MUS = myš), přidej břicho a vzlétne (MUSCA = moucha).',
  'Ingenious 1411 word riddle by Jan of Chlumec crowned over a monumental gothic explicit: the head runs (MUS = mouse), attach its belly and it flies (MUSCA = fly).',
  'highlighted writing',
  'Q',
  'review',
  'https://imagines.manuscriptorium.com/loris/AIPDIG-NKCR__V_H_26______1LLJMOA-cs/ID0065v/full/full/0/default.jpg',
  14, 19, 78, 33,
  'https://imagines.manuscriptorium.com/loris/AIPDIG-NKCR__V_H_26______1LLJMOA-cs/ID0065v',
  'Kurátorský výběr',
  'Kurátorský výběr'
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
  updated_by_name = EXCLUDED.updated_by_name,
  updated_at = NOW()
WHERE public.cards.status <> 'published';

-- ------------------------------------------------------------------------------
-- 10) #75496 · Slavné přeřeknutí: mercedem, ne merdem! (Praha, 1445) [Unique]
-- ------------------------------------------------------------------------------
WITH upserted_colophon AS (
  INSERT INTO public.colophons (
    heurist_id, manuscript_shelfmark, quote, translation_cs, translation_en,
    scribe, place, year, locus, visual_note, features, formula_frequency, source_url
  )
  VALUES (
    75496,
    'Národní knihovna České republiky, V H 22',
    'Deo gracias. Te deum laudamus. Et sic est finis huius tractatuli qui nunccunpatur Biligam per manus Wenceslai de Praga. Finis adest operis mercedem [corr. from: merdem] posco laboris. Anno domini M° CCCC° XLVto sabbato post Katherine. In domo Nacionis, ubi protunc mansi etc. Magister Iohannes Cumpan incepit legere eundem in die Marie Nivis anno domini M° CCCC° XLVIII°. Magister Gregorius de Praga legit eundem anno LXII° in ieiunio.',
    'Bohu díky. Tebe, Bože, chválíme. A tak je konec tohoto pojednání zvaného Biligam rukou Václava z Prahy. Dílo je u konce, za svou práci žádám odměnu [mercedem — opraveno nad řádkem z „merdem“ = lejno!]. Léta Páně 1445 v sobotu po svaté Kateřině v koleji Národa českého, kde jsem tehdy bydlel. Mistr Jan Kumpán jej začal přednášet v den Panny Marie Sněžné roku 1448. Mistr Řehoř z Prahy jej četl roku [14]62 v postu.',
    'Thanks be to God. We praise Thee, O God. Thus ends this treatise called Biligam by the hand of Wenceslaus of Prague. The work has reached its end; I ask for a reward [mercedem — corrected above the line from ''merdem'' = dung!] for my labor. AD 1445 on the Saturday after St. Catherine in the Bohemian Nation Hall where I then lodged. Master Jan Kumpán lectured on it in 1448, Master Gregory of Prague in Lent 1462.',
    'Václav z Prahy (Wenceslaus de Praga)',
    'Praha, kolej Národa českého',
    1445,
    '98r',
    'Nad slovem „merdem“ je drobným písmem připsána oprava na „mercedem“; mezi řádky a za kolofonem jsou dopsány i univerzitní poznámky o přednáškách v letech 1448 a 1462 a slova v koleji Národa českého byla částečně zaškrtnuta.',
    ARRAY['Rubrika', 'Iniciála', 'Verše', 'Rasura', 'Změna písma'],
    1,
    'https://imagines.manuscriptorium.com/loris/AIPDIG-NKCR__V_H_22______1KXC693-cs/ID0098r/full/full/0/default.jpg'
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
  created_by_name, updated_by_name
)
SELECT
  id,
  'card-75496',
  'Slavné přeřeknutí: mercedem, ne merdem!',
  'Famous Slip of the Quill: Mercedem, Not Merdem!',
  'Unique',
  'Nezapomenutelné univerzitní přeřeknutí z pražské koleje Národa českého (1445): unavený Václav napsal místo „odměny“ (mercedem) „merdem“ — a dodatečně se opravil.',
  'Unforgettable 1445 slip of the quill from Prague''s Bohemian Nation Hall: weary Wenceslaus wrote ''merdem'' instead of reward (mercedem) and inserted the correction above.',
  'scribal voice',
  'Q',
  'review',
  'https://imagines.manuscriptorium.com/loris/AIPDIG-NKCR__V_H_22______1KXC693-cs/ID0098r/full/full/0/default.jpg',
  15, 44, 74, 22,
  'https://imagines.manuscriptorium.com/loris/AIPDIG-NKCR__V_H_22______1KXC693-cs/ID0098r',
  'Kurátorský výběr',
  'Kurátorský výběr'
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
  updated_by_name = EXCLUDED.updated_by_name,
  updated_at = NOW()
WHERE public.cards.status <> 'published';

-- ------------------------------------------------------------------------------
-- 11) #27575 · Strahovský kodex: Opat pije dobré víno (Čechy, 1466) [Unique]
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
  created_by_name, updated_by_name
)
SELECT
  id,
  'card-27575',
  'Strahovský kodex: Opat pije dobré víno',
  'The Strahov Codex: Good Wine for the Abbot',
  'Unique',
  'Slavný notovaný goliardský popěvek přímo ze Strahovského hudebního kodexu, utahující si z klášterní hierarchie u vinného džbánu.',
  'Celebrated Goliardic drinking satire complete with mensural musical notation inside the famous 15th-century Strahov Codex.',
  'graphical element',
  'Q',
  'review',
  'https://imagines.manuscriptorium.com/loris/AIPDIG-KKPS__DG_IV_47____34D3PY9-cs/id402/full/full/0/default.jpg',
  11, 6, 85, 36,
  'https://imagines.manuscriptorium.com/loris/AIPDIG-KKPS__DG_IV_47____34D3PY9-cs/id402',
  'Kurátorský výběr',
  'Kurátorský výběr'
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
  updated_by_name = EXCLUDED.updated_by_name,
  updated_at = NOW()
WHERE public.cards.status <> 'published';

-- ------------------------------------------------------------------------------
-- 12) #63688 · Píšu, piju, šílím — učit se nechci! (Praha, 1410–1420) [Legendary]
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
  created_by_name, updated_by_name
)
SELECT
  id,
  'card-63688',
  'Píšu, piju, šílím — učit se nechci!',
  'I Write, Drink, Go Mad — I Won''t Study!',
  'Legendary',
  'Nadčasová studentská zpověď z pražské univerzitní fakulty svobodných umění z let 1410–1420 hned pod traktátem o logických klamech, doplněná abecedou.',
  'Timeless Prague university confession from 1410–1420 following a treatise on logical fallacies, complete with ornamental alphabet pen-trials underneath.',
  'scribal voice',
  'Q',
  'review',
  'https://imagines.manuscriptorium.com/loris/AIPDIG-NKCR__XIV_F_20____2W89YI1-cs/ID0144v/full/full/0/default.jpg',
  2, 51, 84, 17,
  'https://imagines.manuscriptorium.com/loris/AIPDIG-NKCR__XIV_F_20____2W89YI1-cs/ID0144v',
  'Kurátorský výběr',
  'Kurátorský výběr'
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
  updated_by_name = EXCLUDED.updated_by_name,
  updated_at = NOW()
WHERE public.cards.status <> 'published';

-- ------------------------------------------------------------------------------
-- 13) #77044 · Vyšehradská kronika Kříže z Telče (Praha / Vyšehrad, 1457) [Unique]
-- ------------------------------------------------------------------------------
WITH upserted_colophon AS (
  INSERT INTO public.colophons (
    heurist_id, manuscript_shelfmark, quote, translation_cs, translation_en,
    scribe, place, year, locus, visual_note, features, formula_frequency, source_url
  )
  VALUES (
    77044,
    'Národní knihovna České republiky, I F 25',
    '[in margin:] Anno domini 1457 in die Presentacionis beate Marie virginis feria II ingressus sum ad habitandum Wissegradum existente magna nive. Et post dominico post Katherine in illa sillaba Ri vel in die Lyni [26. or 27. 11. 1457] venerunt scolares cum rectore ad nos a sancto Stephano de Nowa civitate, baccalarius Michka tempore Iohannis candule dicti plebani cum scolaribus prohibentes nostros mendicos mendicare in Podskale et terrere volentes. Sed dominus dedit mihi constanciam. Nam pocius mortem subiissem quam recessissem. Et post magister Ieronimus de Praga dictus Šibal post socerum suum qui sororem eius habuit venit et canonicus effectus confortavit me cum meis, qui fuit plebanus prius in Przeseka, et post in Lithomierzicz. Hec frater Crux.',
    'Léta Páně 1457 v pondělí v den Obětování Panny Marie jsem se nastěhoval na Vyšehrad za velikého sněhu. A poté po neděli po svaté Kateřině přišli k nám žáci s rektorem od sv. Štěpána na Novém Městě — bakalář Mička za faráře Jana zvaného Svíčka se žáky — a chtěli našim chudým žákům zakázat žebrat v Podskalí a zastrašit nás. Ale Pán mi dal vytrvalost, neboť bych raději podstoupil smrt, než bych ustoupil. A poté přišel mistr Jeroným z Prahy řečený Šibal a jako kanovník mne i mé podpořil — dříve byl farářem v Přesece a poté v Litoměřicích. Toto zapsal bratr Kříž.',
    'AD 1457 on Monday, Feast of the Presentation of the Blessed Virgin Mary, I moved to live on Vyšehrad amid deep snow. Shortly after St. Catherine''s Day, students with their rector came to us from St. Stephen''s in the New Town — Bachelor Mička during the term of parish priest John called Candle — trying to frighten us and forbid our poor scholars from begging in Podskalí. Yet the Lord gave me steadfastness, for I would sooner have died than given way. Then Master Jerome of Prague, nicknamed Šibal, came as canon and comforted me with my companions. Written by Brother Crux [Kříž of Telč].',
    'Kříž z Telče (Crux de Telcz)',
    'Praha (Vyšehrad)',
    1457,
    '104r',
    'Obsáhlá osobní marginální kronika v pravém horním okraji stránky s typickou Křížovou ukazující ručičkou (manicula) mířící na datum nastěhování na Vyšehrad.',
    ARRAY['Kresba', 'Rubrika'],
    1,
    'https://imagines.manuscriptorium.com/loris/AIPDIG-NKCR__I_F_25______3Q9U4SD-cs/ID0104R/full/full/0/default.jpg'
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
  created_by_name, updated_by_name
)
SELECT
  id,
  'card-77044',
  'Vyšehradská kronika Kříže z Telče',
  'Vyšehrad Winter Chronicle of Kříž of Telč',
  'Unique',
  'Strhující osobní záznam slavného Kříže z Telče o zimním stěhování na Vyšehrad a pouličním sporu o žebrání chudých žáků v Podskalí, korunovaný kreslenou ručičkou.',
  'Vivid 1457 eyewitness margin note by the famed Bohemian scribe Kříž of Telč on moving into snowy Vyšehrad and defying rival New Town scholars, marked with a drawn manicula.',
  'graphical element',
  'Q',
  'review',
  'https://imagines.manuscriptorium.com/loris/AIPDIG-NKCR__I_F_25______3Q9U4SD-cs/ID0104R/full/full/0/default.jpg',
  46, 1, 52, 35,
  'https://imagines.manuscriptorium.com/loris/AIPDIG-NKCR__I_F_25______3Q9U4SD-cs/ID0104R',
  'Kurátorský výběr',
  'Kurátorský výběr'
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
  updated_by_name = EXCLUDED.updated_by_name,
  updated_at = NOW()
WHERE public.cards.status <> 'published';

-- ------------------------------------------------------------------------------
-- 14) #27171 · Sestra Magdalena Topplerin z Medingenu (Medingen, 1476) [Unique]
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
  created_by_name, updated_by_name
)
SELECT
  id,
  'card-27171',
  'Sestra Magdalena Topplerin z Medingenu',
  'Sister Magdalena Topplerin of Maria Medingen',
  'Unique',
  'Vzácný podepsaný rubrikovaný kolofon ženy-písařky: dominikánská převorka sestra Magdalena Topplerin z Medingenu prosí na závěr čtenáře o modlitbu.',
  'Rare rubricated colophon by a named woman scribe: Sister Magdalena Topplerin of the reformed Maria Medingen Dominican convent asks readers to pray for her.',
  'colour change',
  'Q',
  'review',
  'https://imagines.manuscriptorium.com/loris/KNM___-NMP___XIII_C_20___24U1WL1-en/id418/full/full/0/default.jpg',
  54, 55, 41, 28,
  'https://imagines.manuscriptorium.com/loris/KNM___-NMP___XIII_C_20___24U1WL1-en/id418',
  'Kurátorský výběr',
  'Kurátorský výběr'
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
  updated_by_name = EXCLUDED.updated_by_name,
  updated_at = NOW()
WHERE public.cards.status <> 'published';

-- ------------------------------------------------------------------------------
-- 15) #78524 · Pražský kolofon v Cambridgi: Dej mi napít! (Praha, 1378) [Unique]
-- ------------------------------------------------------------------------------
WITH upserted_colophon AS (
  INSERT INTO public.colophons (
    heurist_id, manuscript_shelfmark, quote, translation_cs, translation_en,
    scribe, place, year, locus, visual_note, features, formula_frequency, source_url
  )
  VALUES (
    78524,
    'Parker Library, Corpus Christi College, University of Cambridge, MS 504',
    'Finis adest operis mercedem posco laboris explicit hoc totum infunde da mihi potum moy Jezu criste y swatá margarito myla Sub anno domini myllesimo trecentesimo septuagesimo octavo finitus est post festum p trii feria quinta etc Amen explicit hugo llber bonus explicit hugo liber bo qui cp leta',
    'Dílo je u konce, žádám mzdu za svou práci; tohle celé končí, nalej, dej mi napít, můj Ježíši Kriste i svatá Markéto milá! Léta Páně 1378 dokončeno ve čtvrtek po svátku sv. Petra [?] atd. Amen. Končí dobrá kniha Hugova.',
    'The work is finished, I ask a reward for my labor; all this ends, pour out, give me a drink, my Jesus Christ and dear St. Margaret! AD 1378 finished on Thursday after St. Peter''s [?] etc. Amen. Here ends the good book of Hugh.',
    'Neznámý písař',
    'Praha',
    1378,
    '322v',
    'Pražský latinsko-staročeský kolofon v horním levém rohu stránky před slovníkovým rejstříkem; některé řádky jsou přeškrtnuty červeným inkoustem, závěrečný explicit je zvýrazněn tučnější texturou.',
    ARRAY['Kresba', 'Rubrika', 'Iniciála', 'Šifra', 'Rasura', 'Změna písma'],
    1,
    'https://stacks.stanford.edu/image/iiif/mj866ts0420%252F504_322_V_TC_46/full/1600,/0/default.jpg'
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
  created_by_name, updated_by_name
)
SELECT
  id,
  'card-78524',
  'Pražský kolofon v Cambridgi: Dej mi napít!',
  'Prague Colophon in Cambridge: Give Me a Drink!',
  'Unique',
  'Zábavný latinsko-staročeský kolofon z Prahy roku 1378 dochovaný dnes až v Cambridgi: prosbu o nápoj („da mihi potum“) písař adresuje Kristu i „swaté margaritě mylé“.',
  'Bohemian Latin-Old Czech colophon written in Prague in 1378 and now kept in Cambridge, asking both Christ and ''dear St. Margaret'' to pour him a drink.',
  'scribal voice',
  'Q',
  'review',
  'https://stacks.stanford.edu/image/iiif/mj866ts0420%252F504_322_V_TC_46/full/1600,/0/default.jpg',
  16, 11, 38, 19,
  'https://stacks.stanford.edu/image/iiif/mj866ts0420%252F504_322_V_TC_46',
  'Kurátorský výběr',
  'Kurátorský výběr'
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
  updated_by_name = EXCLUDED.updated_by_name,
  updated_at = NOW()
WHERE public.cards.status <> 'published';

-- ------------------------------------------------------------------------------
-- 16) #77685 · Budyšínský kolofon: Mistr Jan z Husince upálen pro pravdu (Budyšín, 1417) [Unique]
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
  created_by_name, updated_by_name
)
SELECT
  id,
  'card-77685',
  'Budyšínský kolofon: Mistr Jan z Husince upálen pro pravdu',
  'Bautzen Colophon: Master Jan Hus Burned for the Truth',
  'Unique',
  'Mimořádné svědectví ze 17. července 1417 v jednom z nejstarších husitských sborníků (Jan Hus a Jakoubek ze Stříbra): červeně orámovaný kolofon k De ecclesia výslovně vyznává, že Jan Hus byl v Kostnici upálen za věrně hlásanou pravdu.',
  'Extraordinary witness from 17 July 1417 in one of the earliest surviving Hussite miscellanies (Jan Hus & Jakoubek of Stříbro): a red-ruled colophon to De ecclesia testifying that Hus was burned at Constance for faithfully preaching evangelical truth.',
  'highlighted writing',
  'Q',
  'review',
  'https://digital.slub-dresden.de/data/kitodo/SammJoHuu_1810084571/SammJoHuu_1810084571_tif/jpegs/00000336.tif.large.jpg',
  26, 47, 71, 42,
  'https://images.iiif.slub-dresden.de/iiif/2/data%2Fkitodo%2FSammJoHuu_1810084571%2FSammJoHuu_1810084571_tif%2Fjpegs%2F00000336.tif.large.jpg',
  'Kurátorský výběr',
  'Kurátorský výběr'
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
  updated_by_name = EXCLUDED.updated_by_name,
  updated_at = NOW()
WHERE public.cards.status <> 'published';

COMMIT;
