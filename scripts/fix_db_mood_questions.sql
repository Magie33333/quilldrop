-- Idempotent patches for the 6 curated Scribe's Mood (Nálada písaře) rows in Supabase `game_questions`.
-- Syncs the DB Studio rows with the fixes applied in `components/v5/liveBackend.ts`.
BEGIN;

UPDATE public.game_questions
SET
  title = 'Tři dřeva pro zloděje',
  explanation = 'Písař hrozí zloději šibenicí – středověké spojení ‚tři dřeva‘ (tribus lignis) označovalo šibeniční konstrukci ze dvou sloupků a břevna.',
  hint = 'Všimněte si hrozby zloději („Qui te furetur“) a výrazu „tři dřeva“.',
  options = COALESCE(options, '{}'::jsonb) || jsonb_build_object(
    'title_en', 'Three Pieces of Wood',
    'explanation_en', 'The scribe threatens any thief with the gallows — the medieval phrase ''three pieces of wood'' (tribus lignis) meant the two posts and crossbeam of a gallows.',
    'hint_en', 'Notice the threat to a thief (''Qui te furetur'') and the medieval phrase ''three pieces of wood''.'
  )
WHERE id = '43360c25-5776-4c87-ae9b-3df3653214b7';

UPDATE public.game_questions
SET
  title = 'Zakalily se mi oči',
  correct_index = 2,
  explanation = 'Písař si stěžuje na tělesnou únavu ze své práce, konkrétně na zesláblý a zakalený zrak po dlouhém opisování.',
  hint = 'Všimněte si zmínky o zakalených očích a námaze („laborem“).',
  options = COALESCE(options, '{}'::jsonb) || jsonb_build_object(
    'title_en', 'My Eyes Have Grown Dim',
    'choices', jsonb_build_array(
      jsonb_build_array('😌', 'Úleva a vděčnost za dokončení díla'),
      jsonb_build_array('🍺', 'Touha po dobrém vínu či pivu a odpočinku'),
      jsonb_build_array('👁️', 'Tělesná únava a vysílení zraku z dlouhého psaní'),
      jsonb_build_array('😡', 'Rozladění a hněv na nekvalitní pergamen')
    ),
    'choices_en', jsonb_build_array(
      jsonb_build_array('😌', 'Relief and gratitude upon completing the task'),
      jsonb_build_array('🍺', 'Craving a draught of good wine or ale and rest'),
      jsonb_build_array('👁️', 'Physical fatigue and strained eyesight from long writing'),
      jsonb_build_array('😡', 'Frustration and wrath over flawed parchment')
    ),
    'explanation_en', 'The scribe complains of physical fatigue caused by his labor, specifically weakened and dimmed eyesight.',
    'hint_en', 'Notice the mention of dimmed eyes caused by hard labor (''laborem'').'
  )
WHERE id = 'c478a5b8-c292-4eaf-b2eb-7866a2ddbadd';

UPDATE public.game_questions
SET
  title = 'Toť jest tak — žádám odměnu',
  correct_index = 1,
  hint = 'Sledujte úplně poslední latinskou větu kolofonu („mercedem posco laboris“).',
  options = COALESCE(options, '{}'::jsonb) || jsonb_build_object(
    'title_en', 'So It Is — Reward Requested',
    'choices', jsonb_build_array(
      jsonb_build_array('😌', 'Úleva a vděčnost za dokončení díla'),
      jsonb_build_array('💰', 'Touha po odměně za odvedenou práci'),
      jsonb_build_array('✍️', 'Bolest ruky a tělesná únava'),
      jsonb_build_array('😡', 'Rozladění a hněv na nekvalitní pergamen')
    ),
    'choices_en', jsonb_build_array(
      jsonb_build_array('😌', 'Relief and gratitude upon completing the task'),
      jsonb_build_array('💰', 'A desire for a reward for the work done'),
      jsonb_build_array('✍️', 'Aching fingers and physical exhaustion'),
      jsonb_build_array('😡', 'Frustration and wrath over flawed parchment')
    ),
    'hint_en', 'Focus on the very last Latin sentence of the colophon (''mercedem posco laboris'').'
  )
WHERE id = 'e2fd3e7e-13cc-4a2a-b38d-fc1e5bc41ece';

UPDATE public.game_questions
SET
  title = 'Už s tím chci přestat',
  correct_index = 3,
  explanation = 'Písař je zjevně rozladěný a bez okolků oslovuje svého zadavatele (kněze Jana z Velešína) s přáním už s psaním skončit.',
  hint = 'Všimněte si přání, které písař vyjadřuje, i tónu, jakým oslovuje zadavatele.',
  options = COALESCE(options, '{}'::jsonb) || jsonb_build_object(
    'title_en', 'I Want to Stop Now',
    'translation_cs', 'A já s tím chci přestat, kněže Jane z Velešína. Léta Páně [14]58.',
    'translation_en', 'And I want to stop with this, Father John of Velešín. Year of our Lord [14]58.',
    'choices', jsonb_build_array(
      jsonb_build_array('😌', 'Úleva a vděčnost za dokončení díla'),
      jsonb_build_array('🍺', 'Touha po dobrém vínu či pivu a odpočinku'),
      jsonb_build_array('✍️', 'Bolest ruky a tělesná únava'),
      jsonb_build_array('😡', 'Rozladění a přímé přání přestat pro zadavatele psát')
    ),
    'choices_en', jsonb_build_array(
      jsonb_build_array('😌', 'Relief and gratitude upon completing the task'),
      jsonb_build_array('🍺', 'Craving a draught of good wine or ale and rest'),
      jsonb_build_array('✍️', 'Aching fingers and physical exhaustion'),
      jsonb_build_array('😡', 'Frustration and a direct wish to stop writing for his patron')
    ),
    'explanation_en', 'The scribe is visibly frustrated and bluntly addresses his patron (Father John of Velešín) with his wish to stop writing.',
    'hint_en', 'Observe what the scribe wishes for and the blunt tone he uses toward his patron.'
  )
WHERE id = '430e134b-8c4f-4f34-a6a9-60574f71cd62';

UPDATE public.game_questions
SET
  title = 'Odměna pro písaře v Telči',
  intro = 'Co písař důrazně připomíná v závěru tohoto kolofonu z Telče?',
  correct_index = 3,
  explanation = 'Písař tu dokonce dvakrát připomíná svůj nárok na odměnu: nejprve varuje ‚Knihu neodnesete, dokud nezaplatíte‘ a nakonec přidává slavný verš ‚Finis adest operis, mercedem posco laboris‘.',
  hint = 'Zaměřte se na větu ‚Non librum deportabitis…‘ a samý konec kolofonu.',
  options = COALESCE(options, '{}'::jsonb) || jsonb_build_object(
    'title_en', 'Reward for the Telč Scribe',
    'intro_en', 'What does the scribe firmly emphasize at the close of this Telč colophon?',
    'translation_cs', E'Končí Písně písní pana Petra, kazatele v Telči. Po dokončení knihy budiž chvála a sláva Kristu. Léta Páně 1384 v oktávu Zjevení Páně. AMEN.\nKdo tě ukradne, ať je pověšen na tři dřeva, amen. Ve jménu Páně ať je požehnáno toto kadidlo atd. Knihu neodnesete, dokud nezaplatíte závěrečnou odměnu. Toto napsal ten, kdo se teprve učí psát atd. Dílo je u konce, za svou práci žádám odměnu.',
    'translation_en', E'Here ends the Song of Songs of Master Peter, preacher in Telč. With the book finished, praise and glory to Christ. Year of the Lord 1384 in the octave of Epiphany. AMEN.\nWhoever steals you, let him hang on three pieces of wood, amen. In the name of the Lord may this incense be blessed, etc. You shall not carry off the book until you pay the closing fee. He wrote this who is only learning to write, etc. The work has reached its end; I ask for a reward for my labor.',
    'choices', jsonb_build_array(
      jsonb_build_array('🕊️', 'Ochotu darovat knihu zdarma chudým bez nároku na mzdu'),
      jsonb_build_array('🍺', 'Prosbu o pozvání na sváteční hostinu u opata'),
      jsonb_build_array('😡', 'Rozhněvání z nekvalitního pergamenu a chybné předlohy'),
      jsonb_build_array('💰', 'Rázný požadavek na slíbenou odměnu před předáním knihy')
    ),
    'choices_en', jsonb_build_array(
      jsonb_build_array('🕊️', 'Willingness to donate the book free to the poor without wages'),
      jsonb_build_array('🍺', 'A request to be invited to an abbot''s holiday banquet'),
      jsonb_build_array('😡', 'Wrath over flawed parchment and a corrupt exemplar'),
      jsonb_build_array('💰', 'A firm insistence on his promised reward before handing over the book')
    ),
    'explanation_en', 'The scribe insists on payment twice: first warning ''You shall not carry off the book until you pay'', then closing with ''Finis adest operis, mercedem posco laboris''.',
    'hint_en', 'Focus on ''Non librum deportabitis…'' and the final sentence of the colophon.'
  )
WHERE id = 'f179a68a-5e5f-4b64-b851-672e3655619a';

UPDATE public.game_questions
SET
  title = 'Úděl nebešťanů a trest pro zloděje',
  intro = 'Jakým důrazným varováním zakončuje písař druhou část tohoto verše?',
  correct_index = 2,
  explanation = 'Závěr obsahuje typickou knižní kletbu: zatímco písaři přeje nebeský úděl, zloději knihy (raptor libri) přivolává ‚smrt pyšných‘ jako odstrašující varování.',
  hint = 'Všimněte si závěrečného protikladu mířícího na ‚raptor libri‘ (zloděje knihy).',
  options = COALESCE(options, '{}'::jsonb) || jsonb_build_object(
    'title_en', 'Heavenly Reward and Thieves'' Doom',
    'intro_en', 'What forceful warning does the scribe issue in the second half of this verse?',
    'choices', jsonb_build_array(
      jsonb_build_array('👑', 'Hrdost na mistrovské dokončení kodexu'),
      jsonb_build_array('🍷', 'Žertovnou žádost o pohár vína za odvedenou práci'),
      jsonb_build_array('💀', 'Kletbu na případného zloděje knihy'),
      jsonb_build_array('⏳', 'Netrpělivost a radost, že je práce u konce')
    ),
    'choices_en', jsonb_build_array(
      jsonb_build_array('👑', 'Pride in masterfully completing the codex'),
      jsonb_build_array('🍷', 'A jocular request for a cup of wine for his labor'),
      jsonb_build_array('💀', 'A curse upon any thief of the book'),
      jsonb_build_array('⏳', 'Impatience and joy that the labor is ended')
    ),
    'explanation_en', 'The closing couplet pairs a heavenly wish for the scribe with a classic book curse invoking ''the death of the proud'' upon any thief (raptor libri).',
    'hint_en', 'Notice the closing warning aimed at ''raptor libri'' (the thief of the book).'
  )
WHERE id = 'bb964663-fc58-4443-8cad-05566cfc11ac';

COMMIT;
