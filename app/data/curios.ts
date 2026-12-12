export type CurioQuizQuestion = {
  id: string;
  question: string;
  question_en: string;
  options: [string, string, string, string];
  options_en: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  explanation_en: string;
};

export type Curio = {
  id: string;
  category: string;
  category_en?: string;
  title: string;
  title_en?: string;
  text: string;
  text_en?: string;
  source?: string;
  source_en?: string;
  questions?: CurioQuizQuestion[];
};

export const DEFAULT_CURIOS: Curio[] = [
  {
    id: "curio-1",
    category: "Písařské stížnosti",
    category_en: "Scribal Complaints",
    title: "Tři prsty píší, ale celé tělo trpí",
    title_en: "Three fingers write, yet the whole body suffers",
    text: "Písaři často v kolofonech zanechávali povzdechy: „Tres digiti scribunt, sed totum corpus laborat.“ Psali v chladných celách bez topení, na tvrdých stoličkách a za přísného zákazu používání ohně.",
    text_en: "Scribes frequently left laments in colophons: 'Tres digiti scribunt, sed totum corpus laborat.' They toiled in cold, unheated cells, on stiff benches, under strict prohibitions against lighting open fire.",
    source: "Častá formule v kodexech 12.–15. století",
    source_en: "Frequent formula in 12th–15th century codices",
    questions: [
      {
        id: "curio-1-q1",
        question: "Co vyjadřuje známý písařský povzdech „Tres digiti scribunt, sed totum corpus laborat“?",
        question_en: "What does the famous scribal lament 'Tres digiti scribunt, sed totum corpus laborat' mean?",
        options: [
          "Tři prsty píší, ale celé tělo trpí (dře)",
          "Tři písaři se dělí o jeden kodex",
          "Tři dny psaní stačí na jednu kapitolu",
          "Tři druhy inkoustu drží pohromadě tělo knihy",
        ],
        options_en: [
          "Three fingers write, yet the whole body suffers",
          "Three scribes share a single codex",
          "Three days of copying suffice for a chapter",
          "Three kinds of ink bind the body of the book",
        ],
        correctIndex: 0,
        explanation: "Latinská stížnost doslova říká, že sice píší jen tři prsty držící brko, ale z dlouhého sezení v chladu bolí celé tělo.",
        explanation_en: "The Latin lament literally notes that only three fingers hold the quill, yet the entire body aches from sitting long hours in the cold.",
      },
      {
        id: "curio-1-q2",
        question: "Proč bylo písařům v chladných klášterních celách tak nepříjemně?",
        question_en: "Why were monastic copying cells so uncomfortable for medieval scribes?",
        options: [
          "Byl tam přísný zákaz topení a otevřeného ohně",
          "Museli psát výhradně venku na nádvoří",
          "Skriptoria musela mít neustále otevřené lednice na inkoust",
          "Psali vestoje u studených mramorových sloupů",
        ],
        options_en: [
          "Open fire and heating were strictly forbidden there",
          "They had to copy exclusively outdoors in the courtyard",
          "Scriptoria were cooled with ice blocks to preserve ink",
          "They stood barefoot beside cold marble pillars",
        ],
        correctIndex: 0,
        explanation: "Kvůli ochraně drahocenných rukopisů před požárem platil ve skriptoriích přísný zákaz otevřeného ohně i vytápění.",
        explanation_en: "To protect priceless manuscripts from fire, strict rules prohibited open flame and heating inside copying cells.",
      },
    ],
  },
  {
    id: "curio-2",
    category: "Tajemství kolofonů",
    category_en: "Colophon Secrets",
    title: "Explicit liber, da scriptori bibere!",
    title_en: "Explicit liber, da scriptori bibere!",
    text: "Jedno z nejčastějších neformálních zvolání písařů znělo: „Kniha skončila, dejte písaři napít dobrého vína!“ Dokončení víceletého přepisu bylo v klášteře důvodem k oslavě a uvolnění řehole.",
    text_en: "One of the most famous informal scribal outbursts proclaimed: 'The book is ended, give the scribe good wine to drink!' Finishing years of painstaking copying called for celebration and relaxed monastic rule.",
    source: "Častá závěrečná formule středověkých rukopisů (13.–15. století)",
    source_en: "Widespread closing formula in 13th–15th century manuscripts",
    questions: [
      {
        id: "curio-2-q1",
        question: "O co písař žádá v neformálním kolofonu „Explicit liber, da scriptori bibere“?",
        question_en: "What does the scribe ask for in 'Explicit liber, da scriptori bibere'?",
        options: [
          "O něco k pití (dobré víno) za dokončení knihy",
          "O nový čistý arch telecího pergamenu",
          "O zapsání svého jména na titulní stranu",
          "O týdenní volno na pouť do Říma",
        ],
        options_en: [
          "A good drink (wine) for finishing the book",
          "A fresh sheet of fine calf parchment",
          "Having his name inscribed on the title page",
          "A week's leave for a pilgrimage to Rome",
        ],
        correctIndex: 0,
        explanation: "Sloveso bibere znamená „pít“ — šlo o oblíbené žertovné i vděčné přání písaře po dopsání dlouhého kodexu.",
        explanation_en: "The Latin verb bibere means 'to drink'—a beloved celebratory plea scribes appended after completing a long codex.",
      },
      {
        id: "curio-2-q2",
        question: "Co v rukopisném kolofonu standardně uvozuje výraz „Explicit liber“?",
        question_en: "What does the formula 'Explicit liber' indicate in a colophon?",
        options: [
          "Ukončení a dopsání celé knihy",
          "Zákaz půjčování knihy mimo klášter",
          "Seznam cizích slov použitých v textu",
          "Podpis iluminátora před začátkem malby",
        ],
        options_en: [
          "That the copying of the book is finished",
          "A ban on lending the codex outside the abbey",
          "A glossary of foreign terms in the text",
          "The illuminator's signature before painting begins",
        ],
        correctIndex: 0,
        explanation: "Explicit (zkráceně z explicitus est, „byl rozvinut až do konce“) tradičně označuje závěr knihy nebo jejího oddílu.",
        explanation_en: "Explicit (from explicitus est, 'unrolled to the end') traditionally marks the completion of a manuscript book.",
      },
    ],
  },
  {
    id: "curio-3",
    category: "Pergamen a inkoust",
    category_en: "Parchment & Ink",
    title: "Celé stádo na jedinou bibli",
    title_en: "An entire flock for a single Bible",
    text: "Na zhotovení velké klášterní Bible bylo zapotřebí pergamenu z kůží až 250 ovcí či telat. Pergamen byl nesmírně drahý, proto se z chyb nešlo jen tak vypsat – písař musel omyl vyškrábat nožíkem (tzv. rasoriem).",
    text_en: "Producing a grand monastic Bible required the parchment skins of up to 250 sheep or calves. Parchment was exceedingly costly, so scribes could not discard sheets over a mistake – errors had to be meticulously scraped away with a penknife (rasorium).",
    source: "Historie knižní kultury",
    source_en: "History of Book Culture",
    questions: [
      {
        id: "curio-3-q1",
        question: "Kůži přibližně kolika ovcí či telat vyžadovala velká klášterní Bible?",
        question_en: "Roughly how many sheep or calf skins were needed for a grand monastic Bible?",
        options: ["Až kolem 250 zvířat", "Pouze 3 až 5 ovcí", "Nejméně 5 000 zvířat", "Přesně 24 kusů kůže"],
        options_en: ["Up to around 250 animals", "Only 3 to 5 sheep", "At least 5,000 animals", "Exactly 24 skins"],
        correctIndex: 0,
        explanation: "Na rozměrnou dvousloupcovou Bibli o stovkách listů padlo stádo až 250 ovcí nebo telat.",
        explanation_en: "A massive two-column monastic Bible of hundreds of folios required parchment from up to 250 sheep or calves.",
      },
      {
        id: "curio-3-q2",
        question: "K čemu sloužil drobný písařský nožík zvaný rasorium?",
        question_en: "What was the scribe's penknife called a rasorium used for?",
        options: [
          "K pečlivému vyškrábání chyby z pergamenu",
          "K míchání zlatého prášku v misce",
          "K přibíjení kožené vazby na desky",
          "K prorážení děr pro stehy v provázku",
        ],
        options_en: [
          "Meticulously scraping errors off the parchment",
          "Stirring powdered gold in a shell bowl",
          "Nailing leather covers onto wooden boards",
          "Punching binding holes for sewing twine",
        ],
        correctIndex: 0,
        explanation: "Protože byl pergamen nesmírně drahý, arch se nevyhazoval — písař zaschlý omyl opatrně seškrábl nožíkem (rasoriem).",
        explanation_en: "Because parchment was too expensive to discard, scribes carefully scraped ink mistakes off the skin using a rasorium.",
      },
    ],
  },
  {
    id: "curio-4",
    category: "Démoni a legendy",
    category_en: "Demons & Legends",
    title: "Titivillus, noční můra písařů",
    title_en: "Titivillus, the nightmare of scribes",
    text: "Podle středověkých mnichů obcházel skriptoria démon Titivillus. Sbíral do pytle všechna písmena, slova a slabiky, která unavení písaři přeskočili nebo zkomolili, a předkládal je u Posledního soudu.",
    text_en: "According to medieval monks, the demon Titivillus prowled the scriptorium, gathering into a sack every skipped letter, botched word, and mumbled syllable of weary scribes to present them on the Day of Judgment.",
    source: "Johannes Galensis (Jan z Walesu), Tractatus de penitentia (cca 1285)",
    source_en: "John of Wales (Johannes Galensis), Tractatus de penitentia (c. 1285)",
    questions: [
      {
        id: "curio-4-q1",
        question: "Co podle klášterních legend sbíral démon Titivillus do svého pytle?",
        question_en: "What did monastic legend say the demon Titivillus collected in his sack?",
        options: [
          "Přeskočená písmena, chyby a zkomolené slabiky písařů",
          "Zbytky zlatých lístků z iluminátorské dílny",
          "Klíče od knihoven a řetězy ze zamčených kodexů",
          "Stará tupá brka a prázdné kalamáře",
        ],
        options_en: [
          "Skipped letters, copying errors, and mumbled syllables",
          "Scraps of gold leaf left by illuminators",
          "Keys and iron chains from locked libraries",
          "Worn-out quills and empty inkhorns",
        ],
        correctIndex: 0,
        explanation: "Titivillus byl patronem písařských omylů – každý den sbíral vynechaná slova a písařské chyby jako důkaz u Posledního soudu.",
        explanation_en: "Titivillus collected scribes' skipped words and blunders each day to accuse them on Judgment Day.",
      },
      {
        id: "curio-4-q2",
        question: "Proti komu sloužil démon Titivillus jako vtipná výmluva i varování?",
        question_en: "Who did the legend of Titivillus warn—or excuse with dry humor?",
        options: [
          "Proti nepozornosti a chybám unavených písařů",
          "Proti nájezdům lupičů na kupecké karavany",
          "Proti alchymistům míchajícím falešné mince",
          "Proti kameníkům tesajícím katedrální chrliče",
        ],
        options_en: [
          "Carelessness and mistakes made by weary scribes",
          "Bandits ambushing merchant caravans",
          "Alchemists forging counterfeit coins",
          "Masons carving cathedral gargoyles",
        ],
        correctIndex: 0,
        explanation: "Písaři i kazatelé ze 13. století používali Titivilla k varování před nepozorným přepisem i odříkáváním modliteb.",
        explanation_en: "Scribes and 13th-century preachers invoked Titivillus both as a warning against carelessness and as a wry excuse for typos.",
      },
    ],
  },
  {
    id: "curio-5",
    category: "Iluminace a zlato",
    category_en: "Illumination & Gold",
    title: "Leštění zlata zubem divočáka",
    title_en: "Burnishing gold with a boar's tooth",
    text: "Plátkové zlato se na iniciály nanášelo na vrstvu gesso (speciální sádrový tmel). Po zaschnutí se leštilo hladkým zvířecím zubem (nejčastěji divočáka, psa nebo vlka) či achátem, dokud nezískalo zrcadlový lesk.",
    text_en: "Gold leaf was applied over a bed of gesso (special plaster adhesive). Once dried, it was burnished with a smooth animal tooth (usually from a wild boar, dog, or wolf) or an agate until it achieved a mirror sheen.",
    source: "Mnich Theophilus: O rozličných uměních (De diversis artibus)",
    source_en: "Theophilus Presbyter: On Diverse Arts (De diversis artibus)",
    questions: [
      {
        id: "curio-5-q1",
        question: "Čím iluminátoři nejčastěji leštili plátkové zlato do zrcadlového lesku?",
        question_en: "What tool did illuminators commonly use to burnish gold leaf to a mirror shine?",
        options: [
          "Hladkým zvířecím zubem (např. divočáka) či achátem",
          "Hrubou pemzou a směsí vinného octa",
          "Žhavým železným pečetidlem",
          "Dřevěnou vařečkou obalenou vlnou",
        ],
        options_en: [
          "A smooth animal tooth (such as a boar's) or agate stone",
          "Rough pumice stone soaked in wine vinegar",
          "A red-hot iron wax-sealing stamp",
          "A wooden spoon wrapped in raw wool",
        ],
        correctIndex: 0,
        explanation: "Hladký zub divočáka, psa, vlka nebo broušený achát zlato nepoškrábaly a vtlačily jej do pružného podkladu do vysokého lesku.",
        explanation_en: "A polished boar, dog, or wolf tooth—or shaped agate—compressed the gold leaf smoothly without tearing it.",
      },
      {
        id: "curio-5-q2",
        question: "Jak se jmenuje plastický podkladový tmel, na nějž se zlato nanášelo?",
        question_en: "What is the raised plaster-like bed onto which gold leaf was applied called?",
        options: ["Gesso", "Minium", "Rasorium", "Pecia"],
        options_en: ["Gesso", "Minium", "Rasorium", "Pecia"],
        correctIndex: 0,
        explanation: "Vrstva gessa vytvořila mírně vypouklý polštářek, takže leštěné zlato na stránce kodexu plasticky chytalo světlo svíček či okna.",
        explanation_en: "Gesso formed a slightly raised cushion so burnished gold caught the ambient light in relief.",
      },
    ],
  },
  {
    id: "curio-6",
    category: "Středověká knihovna",
    category_en: "Medieval Libraries",
    title: "Libri catenati – Knihy na řetězech",
    title_en: "Libri catenati – Books in Chains",
    text: "Rukopisy měly často hodnotu celých vesnic nebo panských statků. V knihovnách proto bývaly přikovány masivními železnými řetězy přímo ke čtenářským stolům, aby je nikdo nemohl odnést.",
    text_en: "Handwritten codices were often worth entire villages or manors. In cathedral and university libraries, they were fastened with heavy iron chains directly to the lecterns to prevent theft.",
    source: "Klášterní a univerzitní knihovny v Evropě",
    source_en: "Monastic and university libraries across Europe",
    questions: [
      {
        id: "curio-6-q1",
        question: "Proč se vzácným svazkům připevněným ke čtenářským pultům říkalo „libri catenati“?",
        question_en: "Why were library volumes chained to reading desks called 'libri catenati'?",
        options: [
          "Byly přikovány železnými řetězy proti krádeži",
          "Byly napsány výhradně pro členy rytířských řádů",
          "Byly psány řetízkovým ozdobným písmem",
          "Obsahovaly pouze katalogy majetku",
        ],
        options_en: [
          "They were fastened with iron chains to prevent theft",
          "They were written solely for knightly orders",
          "They used an ornamental chain-link script",
          "They contained only estate chain-of-title records",
        ],
        correctIndex: 0,
        explanation: "Catena znamená latinsky řetěz; vzhledem k obrovské ceně rukopisu museli badatelé číst knihu jen na délku řetězu u pultu.",
        explanation_en: "Catena means chain in Latin; because a codex could cost as much as a farm, readers stayed tethered to the lectern.",
      },
      {
        id: "curio-6-q2",
        question: "K čemu se ve středověku přirovnávala hodnota bohatě psaného rukopisu?",
        question_en: "What economic value was a fine handwritten manuscript often compared to?",
        options: [
          "K hodnotě celé vesnice či panského statku",
          "K ceně jednoho páru kožených bot",
          "K týdenní mzdě klášterního kuchyňského pomocníka",
          "K ceně jediného džbánu běžného stolního vína",
        ],
        options_en: [
          "The value of an entire village or manor estate",
          "The price of a single pair of leather shoes",
          "A week's wages for a kitchen apprentice",
          "A single jug of ordinary table wine",
        ],
        correctIndex: 0,
        explanation: "Materiál z desítek až stovek kůží, vzácné pigmenty i měsíce či roky práce mistra daly kodexu hodnotu celého statku.",
        explanation_en: "Scores of skins, costly pigments, and months or years of expert labor made a codex worth an estate or village.",
      },
    ],
  },
  {
    id: "curio-7",
    category: "Kletby na zloděje",
    category_en: "Curses upon Thieves",
    title: "Anathema za krádež kodexu",
    title_en: "Anathema for book theft",
    text: "Na ochranu před zloději vpisovali písaři na začátek či konec děsivé kletby: „Kdo tuto knihu odcizí nebo vyřeže její listy, nechť je vymazán z Knihy života a ať jeho duše shoří v plamenech pekelných.“",
    text_en: "To deter book thieves, scribes inscribed terrifying curses at the front or rear of codices: 'Whoever steals this book or cuts away its leaves, let him be blotted from the Book of Life and may his soul burn in everlasting hellfire.'",
    source: "Anathema v rukopisech 11.–14. století",
    source_en: "Anathema formulas in 11th–14th century manuscripts",
    questions: [
      {
        id: "curio-7-q1",
        question: "Jaká duchovní ochrana před zloději se vpisovala na začátek či konec rukopisu?",
        question_en: "What spiritual deterrent against theft did scribes inscribe at the start or end of a codex?",
        options: [
          "Knižní kletba (anathema) proti tomu, kdo knihu ukradne",
          "Tajný kód pro odemčení mosazné spony",
          "Seznam městských biřiců v okolí opatství",
          "Lékařský předpis na bolest očí zloděje",
        ],
        options_en: [
          "A book curse (anathema) damning anyone who steals it",
          "A secret combination for the brass clasp",
          "A roster of town bailiffs around the abbey",
          "A medical recipe afflicting a thief's eyes",
        ],
        correctIndex: 0,
        explanation: "Anathema či knižní kletba hrozila zlodějům i vyřezávačům iniciál vyobcováním a zatracením duše.",
        explanation_en: "Anathema book curses threatened thieves and leaf-cutters with excommunication and damnation.",
      },
      {
        id: "curio-7-q2",
        question: "Před jakým dalším vandalským činem kromě krádeže celé knihy kletby výslovně varovaly?",
        question_en: "Besides stealing the entire volume, what other vandalism did book curses explicitly condemn?",
        options: [
          "Vyřezávání jednotlivých pergamenových listů či iluminací",
          "Čtení textu nahlas během bohoslužby",
          "Ukládání svazku vodorovně na polici",
          "Otírání prachu jemnou králičí kožkou",
        ],
        options_en: [
          "Cutting away individual parchment leaves or miniatures",
          "Reading the manuscript aloud during service",
          "Storing the volume flat on a shelf",
          "Dusting the binding with a soft cloth",
        ],
        correctIndex: 0,
        explanation: "Prázdný pergamen či vyzdobené listy lákaly k vyříznutí, proto formule jmenovaly i poškození nebo vyřezání listů.",
        explanation_en: "Expensive parchment and gilded pages tempted knife-wielders, so curses specifically damned anyone who cut leaves out.",
      },
    ],
  },
  {
    id: "curio-8",
    category: "Pergamen a inkoust",
    category_en: "Parchment & Ink",
    title: "Tajemství duběnkového inkoustu",
    title_en: "The secret of iron gall ink",
    text: "Nejtrvanlivější středověký černý inkoust se vařil z duběnek – výrůstků způsobených hmyzem na listech dubu. Obsahovaly vysoké množství taninu, který po smíchání se zelenou skalicí vytvořil inkoust, jenž doslova vyleptal text do pergamenu.",
    text_en: "The most durable medieval black ink was brewed from oak galls – spherical growths induced by wasps on oak leaves. Rich in tannic acid, when mixed with green vitriol (ferrous sulfate) they yielded an indelible ink that chemically bonded with parchment.",
    source: "Písařské receptáře 14. století",
    source_en: "Scribal recipe books of the 14th century",
    questions: [
      {
        id: "curio-8-q1",
        question: "Co jsou tzv. duběnky, hlavní surovina trvanlivého středověkého černého inkoustu?",
        question_en: "What are oak galls, the main source of tannin in durable medieval black ink?",
        options: [
          "Kulovité výrůstky vyvolané hmyzem (žlabatkou) na dubových listech",
          "Rozdrcená dubová kůra smíchaná s včelím medem",
          "Usazené saze z klášterních olejových lamp",
          "Kořeny dubu vařené v dešťové vodě po dobu sedmi zim",
        ],
        options_en: [
          "Spherical growths induced by wasps on oak leaves",
          "Crushed oak bark blended with wild beeswax",
          "Soot scraped from monastic oil lamps",
          "Oak roots boiled in rainwater for seven winters",
        ],
        correctIndex: 0,
        explanation: "Duběnky obsahují koncentrované třísloviny (tanin), které po reakci se zelenou skalicí dávají sytý a stálý železito-duběnkový inkoust.",
        explanation_en: "Oak galls pack concentrated tannic acid, reacting with ferrous sulfate (green vitriol) to produce rich iron-gall ink.",
      },
      {
        id: "curio-8-q2",
        question: "Proč písmo napsané duběnkovým inkoustem na starém pergamenu jen tak nezmizelo?",
        question_en: "Why did writing in iron gall ink resist fading or washing off parchment?",
        options: [
          "Chemicky zreagovalo a lehce se vyleptalo do vláken pergamenu",
          "Po napsání se každý řádek přelakoval tekutým sklem",
          "Pergamen se předem namáčel v čistém olivovém oleji",
          "Inkoust byl na povrch přitaven horkou jehlou",
        ],
        options_en: [
          "It reacted chemically and etched gently into the parchment fibers",
          "Every line was sealed under molten glass",
          "The skin was soaked beforehand in olive oil",
          "The ink was branded onto the skin with a hot needle",
        ],
        correctIndex: 0,
        explanation: "Kyselá reakce taninu a síranu železnatého inkoust trvale zakotvila v povrchové vrstvě kůže.",
        explanation_en: "The chemical reaction between tannin and iron sulfate permanently anchored the pigment inside the parchment surface.",
      },
    ],
  },
  {
    id: "curio-9",
    category: "Knižní malba",
    category_en: "Manuscript Painting",
    title: "Pravý původ slova miniatura",
    title_en: "The true origin of the word miniature",
    text: "Slovo „miniatura“ nepůvodně neoznačovalo malý rozměr, nýbrž latinské slovo „minium“ – suřík neboli červený oxid olovnatý, kterým písaři a rubrikátoři vytahovali první písmena a nadpisy textu (rubrikovali).",
    text_en: "The word 'miniature' did not originally denote small size; it derived from the Latin word 'minium' – red lead (lead tetroxide), which medieval rubricators used to highlight initial letters and headings.",
    source: "Středověká kodikologie",
    source_en: "Medieval Codicology",
    questions: [
      {
        id: "curio-9-q1",
        question: "Z jakého latinského výrazu původně vzniklo slovo „miniatura“?",
        question_en: "From which Latin word did the term 'miniature' originally derive?",
        options: [
          "Minium (červený pigment k obtahování iniciál)",
          "Minimus (označení drobného formátu knihy)",
          "Minister (klášterní představený písařů)",
          "Mensis (měsíční norma pro přepis)",
        ],
        options_en: [
          "Minium (red lead pigment used for initials)",
          "Minimus (meaning tiny book dimensions)",
          "Minister (head of the copying room)",
          "Mensis (monthly copying quota)",
        ],
        correctIndex: 0,
        explanation: "Význam „drobný obrázek“ vznikl až později záměnou se slovem minor/minimus; původně šlo o malbu červeným miniem.",
        explanation_en: "The link with small scale emerged only later through folk association; originally it meant painting with red minium.",
      },
      {
        id: "curio-9-q2",
        question: "Jakou barvou zářilo minium při zdobení rubrik a začátků odstavců?",
        question_en: "What color did minium give to rubricated headings and initial letters?",
        options: [
          "Oranžovočervenou (suřík – červený oxid olovnatý)",
          "Sytě blankytně modrou z horských nerostů",
          "Temně smaragdově zelenou",
          "Matně stříbrnou ze směsi cínu",
        ],
        options_en: [
          "Vivid red-orange (red lead)",
          "Deep sky-blue mined from mountain stone",
          "Dark emerald green",
          "Matte silver ground from pewter",
        ],
        correctIndex: 0,
        explanation: "Suříkem (minium) i červeným okrem (rubrica, z lat. ruber – červený) se zvýrazňovaly nadpisy, svátky v kalendáři a iniciály.",
        explanation_en: "Vivid red lead (minium)—alongside rubrication (from Latin ruber, red)—highlighted headings, feast days, and initials.",
      },
    ],
  },
  {
    id: "curio-10",
    category: "Život ve skriptoriu",
    category_en: "Scriptorium Life",
    title: "Zákaz svíček a psaní pouze na denním světle",
    title_en: "No candles: writing only by natural daylight",
    text: "Ve většině skriptorií byl přísný zákaz používání otevřeného ohně i svíček kvůli riziku požáru vzácných děl. Písaři proto směli pracovat pouze od svítání do soumraku u oken orientovaných na jih.",
    text_en: "In most scriptoria, open flame and wax candles were strictly prohibited to safeguard irreplaceable codices from fire. Scribes worked exclusively between dawn and dusk before south-facing windows.",
    source: "Řehole sv. Benedikta a klášterní statuta",
    source_en: "Rule of Saint Benedict and monastic statutes",
    questions: [
      {
        id: "curio-10-q1",
        question: "Proč klášterní řády většinou zakazovaly používat ve skriptoriu svíčky a otevřený oheň?",
        question_en: "Why did monastic statutes generally forbid candles and open flame in the scriptorium?",
        options: [
          "Kvůli smrtelnému riziku požáru nenahraditelných rukopisů",
          "Protože vosk svíček přitahoval noční můry ničící brka",
          "Protože knihy se směly psát jen za měsíčního svitu",
          "Kvůli vysokému clu na dovoz včelího vosku",
        ],
        options_en: [
          "To prevent catastrophic fires among irreplaceable codices",
          "Because candle wax attracted moths that ruined quills",
          "Because liturgy dictated writing only by moonlight",
          "Due to heavy royal customs duties on beeswax",
        ],
        correctIndex: 0,
        explanation: "Jediný zbloudilý plamen mohl zničit práci celých generací — z bezpečnostních důvodů se proto psalo pouze za dne.",
        explanation_en: "A single stray spark could destroy generations of monastic scholarship, so copying was restricted to daylight.",
      },
      {
        id: "curio-10-q2",
        question: "Kterým směrem bývala orientována okna skriptorií pro co nejdelší denní světlo?",
        question_en: "Which direction did scriptorium windows ideally face to maximize daylight hours?",
        options: ["Na jih (do slunce)", "Přísně na severní stín", "Do uzavřeného sklepení bez oken", "Směrem ke kovářským výhním"],
        options_en: ["Southward", "Strictly toward northern shade", "Into windowless underground vaults", "Facing blacksmith forges"],
        correctIndex: 0,
        explanation: "Jižní okna poskytovala stabilní přirozené světlo od rána do podvečera bez potřeby svíček.",
        explanation_en: "South-facing windows provided steady natural illumination from dawn until dusk without candles.",
      },
    ],
  },
  {
    id: "curio-11",
    category: "Tajemství kolofonů",
    category_en: "Colophon Secrets",
    title: "Šifrované podpisy a hádanky",
    title_en: "Ciphered signatures and riddles",
    text: "Někteří písaři schovávali své jméno do anagramů, kryptogramů nebo šifer – například nahrazovali samohlásky tečkami, následujícími souhláskami, nebo psali slova pozpátku, aby jejich identitu odhalil jen pozorný čtenář.",
    text_en: "Many scribes encoded their names into anagrams, cryptograms, or substitution ciphers – replacing vowels with dots, the subsequent consonant, or writing words backwards so only an astute reader could discern their identity.",
    source: "Kryptografie ve středověkých kolofonech",
    source_en: "Cryptography in medieval colophons",
    questions: [
      {
        id: "curio-11-q1",
        question: "Jakým způsobem písaři nejčastěji šifrovali svá jména v závěrech rukopisů?",
        question_en: "Which cipher trick did scribes frequently use to conceal their names in colophons?",
        options: [
          "Nahrazovali samohlásky následující souhláskou či psali pozpátku",
          "Přišívali jméno do podšívky pod dřevěnou desku vazby",
          "Psali podpis na hřbet čistým pramenitým mlékem",
          "Vynechali celé stránky a místo nich vložili notový zápis",
        ],
        options_en: [
          "Swapping vowels for the next consonant, dots, or writing backwards",
          "Stitching their name inside the wooden board lining",
          "Writing in invisible spring milk on the spine",
          "Replacing the final page with blank musical staves",
        ],
        correctIndex: 0,
        explanation: "Tzv. notae Bonifatii (záměna samohlásek následující souhláskou nebo tečkami) i zápis pozpátku byly oblíbenou hrou vzdělanců.",
        explanation_en: "Replacing vowels with the next consonant or dots (notae Bonifatii) and writing backwards were classic scholarly puzzles.",
      },
      {
        id: "curio-11-q2",
        question: "Kdo měl podle písařova záměru zašifrované jméno rozluštit?",
        question_en: "Who did the scribe intend to uncover the ciphered signature?",
        options: [
          "Pozorný a vzdělaný budoucí čtenář",
          "Městský kat při prohlídce knihovny",
          "Nikdo — šlo o chybně napsaná kouzla",
          "Knihař před oříznutím okrajů listu",
        ],
        options_en: [
          "An attentive, learned future reader",
          "The town magistrate during inspections",
          "Nobody—it was merely a slip of the quill",
          "The binder before trimming leaf margins",
        ],
        correctIndex: 0,
        explanation: "Písař si tak spojil pokoru (nechlubil se jménem naplno na odiv) s hravou výzvou pro důvtipného čtenáře.",
        explanation_en: "It balanced monastic humility with a clever invitation for attentive readers to remember the scribe in prayer.",
      },
    ],
  },
  {
    id: "curio-12",
    category: "Písařské stížnosti",
    category_en: "Scribal Complaints",
    title: "Hněv na špatný pergamen a tupé brko",
    title_en: "Laments over wretched parchment and dull quills",
    text: "Na okrajích rukopisů nacházíme zkoušky per (probatio pennae) i glosy: „Pergamentum est maculosum et pessimum“ (Tento pergamen je flekatý a hanebný) nebo „Nunc scripsi totum, pro Christo da mihi potum“.",
    text_en: "In the margins of manuscripts we find pen trials (probatio pennae) and spontaneous scribbles: 'Pergamentum est maculosum et pessimum' (This parchment is stained and wretched) or 'Nunc scripsi totum, pro Christo da mihi potum'.",
    source: "Glosy na okrajích středoevropských rukopisů",
    source_en: "Marginalia in Central European manuscripts",
    questions: [
      {
        id: "curio-12-q1",
        question: "Co znamená latinské označení „probatio pennae“ na okraji rukopisu?",
        question_en: "What does the Latin term 'probatio pennae' found in manuscript margins mean?",
        options: [
          "Zkouška pera (rozepsání seříznutého brka na okraji)",
          "Slavnostní zkouška mnicha před složením slibů",
          "Účet za dodávku nového husího peří",
          "Oprava rozmazané rubriky škrabkou",
        ],
        options_en: [
          "A pen trial to test ink flow on a newly cut quill",
          "A scribe's final examination before monastic vows",
          "An invoice for a bundle of goose feathers",
          "Scraping away a smudged red heading",
        ],
        correctIndex: 0,
        explanation: "Po každém seříznutí brka písař vyzkoušel tok inkoustu a šířku tahu na volném kraji nebo prázdném přídeští.",
        explanation_en: "Whenever a scribe recut a quill nib, he tested ink flow and stroke width on a margin or flyleaf.",
      },
      {
        id: "curio-12-q2",
        question: "Na co si stěžuje glosa „Pergamentum est maculosum et pessimum“?",
        question_en: "What does the marginal note 'Pergamentum est maculosum et pessimum' complain about?",
        options: [
          "Na flekatý a velmi nekvalitní pergamen",
          "Na příliš sladké víno k večeři",
          "Na hlasité zvony během dopoledního přepisu",
          "Na vybledlé zlato v hlavní iniciále",
        ],
        options_en: [
          "Stained and wretchedly poor parchment",
          "Overly sweet wine served at supper",
          "Loud abbey bells during morning copying",
          "Tarnished gold leaf in the opening initial",
        ],
        correctIndex: 0,
        explanation: "Mastné skvrny a jizvy v kůži odpuzovaly inkoust a písaři to komentovali s upřímnou nevolí na okraji listu.",
        explanation_en: "Greasy patches and scars on poorly prepared skin repelled ink, prompting blunt marginal protests.",
      },
    ],
  },
  {
    id: "curio-13",
    category: "Pergamen a recyklace",
    category_en: "Parchment & Reuse",
    title: "Palimpsesty – rukopisy pod rukopisem",
    title_en: "Palimpsests – manuscripts beneath manuscripts",
    text: "Když byl nedostatek pergamenu, starší nepotřebný text se seškrábal nebo smyl mlékem a na tentýž list se napsalo nové dílo. Dnes pod UV světlem nebo multispektrální fotografií odhalujeme ztracené antické spisy pod středověkými kázáními.",
    text_en: "When parchment grew scarce, older texts were scraped off or washed with milk so the sheet could be reused. Today UV and multispectral imaging recover lost ancient works hidden beneath medieval sermons.",
    source: "Knihovní archivy střední a jižní Evropy",
    source_en: "Library archives across Europe",
    questions: [
      {
        id: "curio-13-q1",
        question: "Co je to v kodikologii „palimpsest“?",
        question_en: "What is a 'palimpsest' in medieval manuscript studies?",
        options: [
          "Pergamen se seškrábaným původním textem, na nějž se psalo znovu",
          "Kodex složený z tenkých dřevěných destiček pokrytých voskem",
          "Nejmenší kapesní modlitební knížka pro poutníky",
          "Zlatem zdobená spona chránící přední desku",
        ],
        options_en: [
          "A parchment sheet scraped clean and written over again",
          "A codex of hinged wooden tablets coated in wax",
          "A palm-sized pocket prayerbook for pilgrims",
          "A gilded metal clasp locking the front board",
        ],
        correctIndex: 0,
        explanation: "Z řeckého palimpsestos („znovu seškrábaný“): zbytky železa v původním inkoustu často v kůži zůstaly a dnešní přístroje je umí přečíst.",
        explanation_en: "From Greek palimpsestos ('scraped again'): trace iron from the earlier ink remained in the skin for modern imaging to reveal.",
      },
      {
        id: "curio-13-q2",
        question: "Jaká moderní metoda pomáhá badatelům přečíst smytou spodní vrstvu palimpsestu?",
        question_en: "What modern technique lets scholars read the washed-off lower layer of a palimpsest?",
        options: [
          "UV záření a multispektrální snímkování",
          "Napařování listu nad horkou vodní lázní",
          "Obroušení listu jemným křemičitým pískem",
          "Přelakování pergamenu rybím klihem",
        ],
        options_en: [
          "UV illumination and multispectral photography",
          "Steaming the folio over a boiling water bath",
          "Polishing the leaf with fine quartz sand",
          "Coating the parchment in fish glue varnish",
        ],
        correctIndex: 0,
        explanation: "UV světlo a multispektrální kamery rozsvítí nepatrné zbytky staršího inkoustu bez jakéhokoli poškození vzácného rukopisu.",
        explanation_en: "UV fluorescence and multispectral imaging reveal faint ink traces without touching the fragile parchment.",
      },
    ],
  },
  {
    id: "curio-14",
    category: "Univerzitní skriptoria",
    category_en: "University Scriptoria",
    title: "Systém pecia – středověký „tisk“ před tiskem",
    title_en: "The pecia system – mass copying before print",
    text: "Na středověkých univerzitách (v Paříži, Bologni i v Praze) půjčovali schválení stacionáři vzorové knihy po samostatných neprošitých složkách zvaných pecie. Najednou tak mohlo totéž dílo přepisovat tucet písařů souběžně.",
    text_en: "At medieval universities (Paris, Bologna, and Prague), licensed stationers rented out official master texts as loose, unbound quires called peciae. That allowed a dozen scribes to copy different parts of the same book simultaneously.",
    source: "Univerzitní statuta 13.–14. století",
    source_en: "13th–14th century university statutes",
    questions: [
      {
        id: "curio-14-q1",
        question: "Jak systém „pecia“ zrychlil výrobu knih na středověkých univerzitách?",
        question_en: "How did the 'pecia' system speed up book production at medieval universities?",
        options: [
          "Vzorová kniha se půjčovala po volných složkách více písařům najednou",
          "Studenti diktovali text třiceti automatickým lisům",
          "Knihy se vyráběly jen ze suchých březových kůr",
          "Složky se rozstřihávaly a četly jen ústně bez přepisu",
        ],
        options_en: [
          "Unbound quires of a master copy were rented to multiple scribes at once",
          "Students dictated texts to thirty mechanical presses",
          "Books were cut from thin dry birch bark rolls",
          "Textbooks were memorized orally without copying",
        ],
        correctIndex: 0,
        explanation: "Místo aby jeden písař zablokoval celou knihu na půl roku, každý opsal jednu půjčenou složku (pecii) a složky se po sobě vystřídaly.",
        explanation_en: "Instead of tying up an entire volume for months, scribes rented individual verified quires in rotation.",
      },
      {
        id: "curio-14-q2",
        question: "Kdo dohlížel na správnost vzorových složek (exemplářů) a jejich pronájem?",
        question_en: "Who supervised the accuracy and rental of official university master quires?",
        options: [
          "Univerzitou schválený stacionář (stationarius)",
          "Městský výběrčí silničního mýta",
          "Královský sokolník",
          "Cechovní kamnář",
        ],
        options_en: [
          "A university-licensed stationer (stationarius)",
          "The town road-toll collector",
          "The royal master falconer",
          "The guild stove-maker",
        ],
        correctIndex: 0,
        explanation: "Stacionář ručil za bezchybný univerzitní text a půjčoval složky za pevně stanovenou taxu (odtud mimochodem náš „Stacionář“ ve hře).",
        explanation_en: "A licensed stationarius guaranteed textual accuracy and lent peciae at fixed rates.",
      },
    ],
  },
  {
    id: "curio-15",
    category: "Pomůcky písaře",
    category_en: "Scribal Tools",
    title: "Středověké brýle pro unavené oči",
    title_en: "Medieval spectacles for weary eyes",
    text: "Kolem roku 1286 vznikly v severní Itálii první nýtované brýle bez nožiček (nasazovaly se na kořen nosu). Pro stárnoucí písaře drobného gotického písma byly darem z nebes, přestože zpočátku sloužily jen na blízko (čtení).",
    text_en: "Around 1286, the first riveted spectacles—without ear temples, balanced directly on the bridge of the nose—were crafted in northern Italy. For aging scribes reading tiny Gothic script, these convex lenses were a godsend.",
    source: "Severoitalské kroniky a dobové iluminace 14. století",
    source_en: "Northern Italian chronicles and 14th-century illuminations",
    questions: [
      {
        id: "curio-15-q1",
        question: "Jak držely nejstarší nýtované středověké brýle z konce 13. století na obličeji?",
        question_en: "How did the earliest riveted medieval spectacles stay on the wearer's face?",
        options: [
          "Svorkou přímo na kořeni nosu (neměly boční nožičky za uši)",
          "Byly připevněny železnou sponou přímo na kapuci",
          "Držely na čele pomocí mosazného řetízku kolem hlavy",
          "Písař je musel při psaní neustále přidržovat levou rukou",
        ],
        options_en: [
          "Pinched on the bridge of the nose without side temples",
          "Clipped to the front rim of the monk's hood",
          "Held at the brow by a brass chain loop",
          "Held up against one eye by a wooden handle only",
        ],
        correctIndex: 0,
        explanation: "První brýle tvořily dvě obroučky snýtované uprostřed tak, aby lehce sevřely nos; nožičky za uši přišly až o staletí později.",
        explanation_en: "Early rivet spectacles clipped onto the nose bridge; side arms behind the ears were invented centuries later.",
      },
      {
        id: "curio-15-q2",
        question: "Proti jaké vadě zraku pomáhaly čočky nejstarších brýlí?",
        question_en: "Which vision issue did the lenses of early medieval spectacles help correct?",
        options: [
          "Vetchozrakosti a čtení drobného písma na blízko",
          "Pozorování hvězd na noční obloze na dálku",
          "Barvosleposti při míchání zelených pigmentů",
          "Oslnění sluncem na zasněžených cestách",
        ],
        options_en: [
          "Farsightedness and reading tiny script up close",
          "Spotting distant stars across the night sky",
          "Color blindness when mixing green pigments",
          "Snow glare on winter roads",
        ],
        correctIndex: 0,
        explanation: "Spojné čočky zvětšovaly drobné gotické ligatury a zkratky pro starší mistry, kteří by jinak museli práci ukončit.",
        explanation_en: "Convex reading lenses magnified dense Gothic abbreviations, extending aging scribes' working years.",
      },
    ],
  },
  {
    id: "curio-16",
    category: "Pomůcky písaře",
    category_en: "Scribal Tools",
    title: "Husí brk a pět spolehlivých tahů nožíku",
    title_en: "The goose quill and a knife always in hand",
    text: "Písař nikdy neseděl jen s jedním nástrojem: v pravici držel seříznuté husí (vzácněji labutí nebo havraní) brk a v levici nožík – ten sloužil současně k přidržování pergamenu, vyškrabávání chyb i k průběžnému seřezávání hrotu brka.",
    text_en: "A scribe rarely worked with just a quill: in his right hand he held a cut goose (or swan/crow) feather, while his left held a sharp penknife—used simultaneously to pin down the parchment, erase slips, and keep the nib keen.",
    source: "Návody k řezání per a vyobrazení sv. Jana Evangelisty",
    source_en: "Quill-cutting treatises and portraits of Evangelists",
    questions: [
      {
        id: "curio-16-q1",
        question: "Proč na mnoha středověkých iluminacích drží písař v levé ruce nožík?",
        question_en: "Why do many medieval portraits show the scribe holding a knife in his left hand?",
        options: [
          "Přidržoval jím pergamen, seřezával brko a vyškrabával chyby",
          "Odháněl jím hlodavce od uskladněných svazků",
          "Nařezával jím kůrku klášterního chleba ke svačině",
          "Zarážel jím hřebíky do dřevěných prken stolu",
        ],
        options_en: [
          "To hold the parchment steady, trim the quill, and scrape errors",
          "To fend off mice from the codex shelves",
          "To slice monastic bread beside the inkstand",
          "To hammer nails into the wooden desk boards",
        ],
        correctIndex: 0,
        explanation: "Nožík v levici byl druhým nejdůležitějším nástrojem: krotký pergamen neujížděl a brko šlo během minuty znovu nabrousit.",
        explanation_en: "The penknife in the left hand pinned the lively skin flat and instantly recut the quill or scraped mistakes.",
      },
      {
        id: "curio-16-q2",
        question: "Z jakého ptáka pocházela naprostá většina běžných středověkých brků?",
        question_en: "Which bird supplied the vast majority of everyday medieval writing quills?",
        options: ["Z husy", "Z orla skalního", "Z holuba", "Z bažanta"],
        options_en: ["The goose", "The golden eagle", "The dove", "The pheasant"],
        correctIndex: 0,
        explanation: "Nejsilnější letky husích křídel dávaly pružný a odolný hrot; jemná havraní brka se brala spíše na drobnou kresbu.",
        explanation_en: "Primary flight feathers from goose wings offered ideal spring and durability; crow quills were reserved for fine drawing.",
      },
    ],
  },
  {
    id: "curio-17",
    category: "Knižní malba",
    category_en: "Manuscript Painting",
    title: "Kreslené ručičky neboli manikuly na okraji",
    title_en: "Manicules – little pointing hands in the margins",
    text: "Když chtěli středověcí čtenáři nebo učenci vypíchnout zásadní myšlenku v textu, nakreslili na okraj listu drobnou ukazující ručičku se vztyčeným ukazováčkem – tzv. manikulu (z lat. manicula, malá ruka), předchůdce dnešního kurzoru.",
    text_en: "When medieval scholars wished to flag a key passage, they sketched a tiny pointing hand with an extended index finger in the margin—a manicule (Latin manicula, 'little hand'), ancestor of today's pointer cursor.",
    source: "Marginalia univerzitních rukopisů 14.–15. století",
    source_en: "Marginalia in 14th–15th century university manuscripts",
    questions: [
      {
        id: "curio-17-q1",
        question: "K čemu sloužila nakreslená ručička („manikula“) na okraji rukopisu?",
        question_en: "What purpose did a sketched hand ('manicule') in a manuscript margin serve?",
        options: [
          "Upozorňovala čtenáře na důležitou pasáž v textu",
          "Značila místo, kde písař skončil za denního světla",
          "Udávala přesnou velikost dlaně iluminátora",
          "Varovala před jedovatou barvou na stránce",
        ],
        options_en: [
          "To flag an important passage for later reading",
          "To mark where copying paused at dusk",
          "To record the illuminator's palm size",
          "To warn against toxic paint on the leaf",
        ],
        correctIndex: 0,
        explanation: "Manikula fungovala jako dnešní zvýrazňovač či záložka: prst vždy mířil přímo k klíčové větě či citátu.",
        explanation_en: "A manicule acted like a highlighter or bookmark, aiming a finger straight at a noteworthy sentence.",
      },
      {
        id: "curio-17-q2",
        question: "Z čeho vychází samotný latinský název „manicula“?",
        question_en: "What does the Latin word 'manicula' literally mean?",
        options: ["Malá ruka / ručička", "Červené pero", "Stříbrný roh", "Okrajová poznámka"],
        options_en: ["A little hand", "A red quill", "A silver horn", "A marginal gloss"],
        correctIndex: 0,
        explanation: "Manus je latinsky ruka a zdrobnělina manicula znamená malá ruka — někteří badatelé si je navíc kreslili i s rukávem či prstenem.",
        explanation_en: "Manus means hand and its diminutive manicula means 'little hand'—many scholars adorned them with cuffs or cuffs of humor.",
      },
    ],
  },
  {
    id: "curio-18",
    category: "Iluminace a zlato",
    category_en: "Illumination & Gold",
    title: "Modř dražší než zlato – pravý ultramarín",
    title_en: "A blue costlier than gold – true ultramarine",
    text: "Nejhlubší královská modř v iluminacích pocházela ze vzácného polodrahokamu lapis lazuli těženého až v dalekém Afghánistánu. Do Evropy putovala přes moře (ultra mare), a proto se jí začalo říkat ultramarín – často stála víc než čisté zlato.",
    text_en: "The richest royal blue in illuminated codices came from lapis lazuli mined as far away as Afghanistan. Brought to Europe 'across the sea' (ultra mare), ultramarine often cost even more by weight than pure gold leaf.",
    source: "Cennino Cennini: Kniha o umění a dobové ceníky pigmentů",
    source_en: "Cennino Cennini: Il Libro dell'Arte",
    questions: [
      {
        id: "curio-18-q1",
        question: "Proč se vzácné královské modři z lapis lazuli říkalo „ultramarín“?",
        question_en: "Why was the rare royal blue pigment made from lapis lazuli named 'ultramarine'?",
        options: [
          "Dovážela se do Evropy z dalekých dolů „přes moře“ (ultra mare)",
          "Vznikala namáčením mořských řas v dešťové vodě",
          "Používala se výhradně na mapy hlubokých oceánů",
          "Byla objevena až při stavbě podmořských mlýnů",
        ],
        options_en: [
          "It arrived in Europe from distant mines 'beyond the sea' (ultra mare)",
          "It was brewed from deep-sea kelp in rainwater",
          "It was reserved strictly for ocean charts",
          "It was named after coastal lime kilns",
        ],
        correctIndex: 0,
        explanation: "Kámen lapis lazuli pocházel z hor v Badachšánu (dnešní Afghánistán) a přes Středozemní moře ho vozili zejména benátští kupci.",
        explanation_en: "Lapis lazuli was mined in Badakhshan (modern Afghanistan) and shipped across the Mediterranean via Venetian merchants.",
      },
      {
        id: "curio-18-q2",
        question: "Jaká byla cena pravého ultramarínu ve srovnání s plátkovým zlatem?",
        question_en: "How did the price of true ultramarine compare with gold leaf?",
        options: [
          "Byl mnohdy stejně drahý nebo ještě dražší než čisté zlato",
          "Byl nejlevnější náhražkou za červenou hlinku",
          "Dostávali ho všichni učedníci zdarma k prvnímu brku",
          "Měl cenu pouhých dvou slepičích vajec za libru",
        ],
        options_en: [
          "It was often as costly as—or pricier than—pure gold",
          "It was a cheap substitute for red clay ocher",
          "Apprentices received it free with their first quill",
          "It cost two hen's eggs per pound",
        ],
        correctIndex: 0,
        explanation: "Kvůli ohromné ceně si objednavatelé ve smlouvách s mistry přesně vymiňovali, kde smí být drahý ultramarín použit.",
        explanation_en: "Patrons drafted contracts specifying exactly which robes or initials merited genuine ultramarine.",
      },
    ],
  },
  {
    id: "curio-19",
    category: "Vazba a řemeslo",
    category_en: "Binding & Craft",
    title: "Kustody a reklamanty – tajný tahák pro knihvazače",
    title_en: "Catchwords – the medieval bookbinder's guide",
    text: "Aby knihvazač omylem nesešil nečíslované složky přehozeně, psal písař úplně dolů na poslední stranu složky první slovo následující složky (tzv. reklamant). Kniha tak držela správné pořadí i bez moderních čísel stran.",
    text_en: "To keep a binder from sewing unnumbered quires out of order, the scribe wrote the very first word of the upcoming quire in the bottom margin of the current quire (a catchword / reclamans)—preserving order long before page numbers became standard.",
    source: "Knihařská praxe gotických kodexů",
    source_en: "Gothic codex binding practice",
    questions: [
      {
        id: "curio-19-q1",
        question: "Co přesně psal písař jako tzv. reklamant do dolního okraje poslední strany složky?",
        question_en: "What exactly did a scribe write as a 'catchword' (reclamans) at the bottom of a quire's last page?",
        options: [
          "První slovo (nebo slabiky), jímž začíná hned následující složka",
          "Své rodné příjmení a cenu za práci",
          "Počet slov, které opsal během uplynulé neděle",
          "Pokyn pro barvu nitě při sešívání hřbetu",
        ],
        options_en: [
          "The first word(s) beginning the very next quire",
          "His family surname and fee owed",
          "The word count copied that Sunday",
          "The thread color required for spine sewing",
        ],
        correctIndex: 0,
        explanation: "Knihvazač pak jen zkontroloval, zda na vykukující slovo dole plynule navazuje první řádek další složky.",
        explanation_en: "The binder simply matched the bottom catchword to the opening word of the next quire before sewing.",
      },
      {
        id: "curio-19-q2",
        question: "Kterou moderní pomůcku v knihách reklamanty spolehlivě nahrazovaly?",
        question_en: "Which familiar modern book feature did catchwords effectively substitute for?",
        options: [
          "Současné průběžné číslování stran",
          "Tvrdé papírové záložky s provázkem",
          "Barevnou ilustraci na přebalu",
          "Rejstřík místních jmen na konci",
        ],
        options_en: [
          "Continuous modern page numbering",
          "Ribbon bookmarks sewn into the spine",
          "Full-color dust jackets",
          "An alphabetical place-name index",
        ],
        correctIndex: 0,
        explanation: "V době, kdy se strany běžně nečíslovaly (foliovaly se jen zčásti až později), udržely reklamanty text bezchybně pohromadě.",
        explanation_en: "Before continuous pagination became routine, catchwords kept multi-quire codices in exact reading order.",
      },
    ],
  },
  {
    id: "curio-20",
    category: "Česká skriptoria",
    category_en: "Bohemian Scriptoria",
    title: "Břevnov, Sázava a Vyšší Brod – dílny českých zemí",
    title_en: "Břevnov, Sázava & Vyšší Brod – Workshops of Bohemia",
    text: "Nejstarší knižní dílny u nás vznikaly v klášterech – v benediktinském Břevnově a na Sázavě v 11. století či v cisterciáckém Vyšším Brodě, kde se dodnes uchovala proslulá historická knihovna s desítkami středověkých rukopisů.",
    text_en: "Bohemia's earliest book workshops flourished inside abbeys—Benedictine Břevnov and Sázava in the 11th century, and later Cistercian Vyšší Brod, whose famous historic library still preserves dozens of medieval manuscripts.",
    source: "Dějiny českých klášterních knihoven",
    source_en: "History of Bohemian Monastic Libraries",
    questions: [
      {
        id: "curio-20-q1",
        question: "Kde u nás vznikaly nejstarší klášterní písařské dílny už v 11. století?",
        question_en: "Where in Bohemia did the earliest monastic writing workshops emerge as early as the 11th century?",
        options: [
          "Například v benediktinském Břevnově a na Sázavě",
          "Výhradně na královském hradě Karlštejně",
          "V městských tiskárnách v Karlových Varech",
          "Pouze na univerzitní koleji v Olomouci",
        ],
        options_en: [
          "At Benedictine abbeys like Břevnov and Sázava",
          "Exclusively inside Karlštejn Royal Castle",
          "Inside town printshops in Karlovy Vary",
          "Only at the Olomouc university hall",
        ],
        correctIndex: 0,
        explanation: "Už v 11. století v Čechách psali a zdobili kodexy benediktini v Břevnově, Ostrově či na Sázavě (kde se pěstovala i slovanská liturgie).",
        explanation_en: "By the 11th century, Benedictine monks at Břevnov and Sázava were copying and illuminating codices in Bohemia.",
      },
      {
        id: "curio-20-q2",
        question: "Který jihočeský cisterciácký klášter dodnes uchovává slavnou sbírku středověkých rukopisů?",
        question_en: "Which South Bohemian Cistercian abbey still houses a renowned historic library of medieval manuscripts?",
        options: ["Vyšší Brod", "Bílina", "Jáchymov", "Svitavy"],
        options_en: ["Vyšší Brod", "Bílina", "Jáchymov", "Svitavy"],
        correctIndex: 0,
        explanation: "Klášterní knihovna ve Vyšším Brodě (založeno 1259) patří dodnes mezi nejvýznamnější historické pokladnice rukopisů v českých zemích.",
        explanation_en: "Founded in 1259, Vyšší Brod Abbey preserves one of Bohemia's finest surviving collections of medieval manuscripts.",
      },
    ],
  },
  {
    id: "curio-21",
    category: "Knihovny a poklady",
    category_en: "Libraries & Treasures",
    title: "Ďáblova bible (Codex Gigas): 160 telecích kůží",
    title_en: "The Devil's Bible (Codex Gigas): 160 Calf Skins",
    text: "Největší dochovaný středověký rukopis světa vznikl na počátku 13. století v benediktinském klášteře v Podlažicích u Chrudimi. Kodex váží kolem 75 kg, měří 92 × 50,5 cm a na jeho původních 320 pergamenových listů (dochováno 310) padlo zhruba 160 telecích kůží. Roku 1648 jej Švédové odvezli z Prahy a v roce 1697 jen zázrakem přežil požár královského paláce ve Stockholmu.",
    text_en: "The world's largest surviving medieval manuscript was crafted in the early 13th century at the Benedictine monastery in Podlažice, Bohemia. Measuring roughly 92 × 50.5 cm and weighing about 75 kg, its original 320 parchment leaves (310 survive) required around 160 calf skins. Seized in Prague by Swedish troops in 1648, it survived the 1697 Stockholm royal palace fire and rests in Sweden's National Library.",
    source: "Kungliga biblioteket, Stockholm · Codex Gigas (Podlažice, poč. 13. stol.)",
    source_en: "National Library of Sweden, Stockholm · Codex Gigas (Podlažice, early 13th c.)",
    questions: [
      {
        id: "curio-21-q1",
        question: "Z jakého českého kláštera pochází slavná Ďáblova bible (Codex Gigas)?",
        question_en: "Which Bohemian monastery produced the famous Devil's Bible (Codex Gigas)?",
        options: [
          "Z benediktinského kláštera v Podlažicích",
          "Z cisterciáckého kláštera na Zbraslavi",
          "Z jezuitského Klementina v Praze",
          "Z augustiniánské kanonie v Roudnici",
        ],
        options_en: [
          "The Benedictine monastery in Podlažice",
          "The Cistercian abbey at Zbraslav",
          "The Jesuit Clementinum in Prague",
          "The Augustinian canonry at Roudnice",
        ],
        correctIndex: 0,
        explanation: "Codex Gigas vznikl na počátku 13. století v dnes již zaniklém benediktinském klášteře v Podlažicích na Chrudimsku.",
        explanation_en: "Codex Gigas was written in the early 13th century at the Benedictine monastery of Podlažice in eastern Bohemia.",
      },
      {
        id: "curio-21-q2",
        question: "Kde je Codex Gigas uložen od roku 1648, kdy byl jako válečná kořist odvezen z Prahy?",
        question_en: "Where has Codex Gigas been kept since Swedish forces seized it from Prague in 1648?",
        options: [
          "Ve Švédsku (Královská knihovna ve Stockholmu)",
          "V Britské knihovně v Londýně",
          "V knihovně kláštera v Teplé",
          "Ve Vatikánské apoštolské knihovně",
        ],
        options_en: [
          "In Sweden (National Library of Sweden in Stockholm)",
          "In the British Library in London",
          "In the Abbey Library of Teplá",
          "In the Vatican Apostolic Library",
        ],
        correctIndex: 0,
        explanation: "Na konci třicetileté války roku 1648 jej švédské vojsko uloupilo na Pražském hradě a převezlo do Stockholmu.",
        explanation_en: "Near the end of the Thirty Years' War in 1648, Swedish troops took it from Prague Castle to Stockholm.",
      },
    ],
  },
  {
    id: "curio-22",
    category: "Písařské stížnosti",
    category_en: "Scribal Complaints",
    title: "Kočičí tlapky a písařská kletba z Deventeru",
    title_en: "Inky Cat Pawprints & the Deventer Cat Curse",
    text: "Kočky sice chránily skriptoria před myšmi, občas ale zanechaly otisky tlapek v čerstvém inkoustu — jako v dubrovnickém rejstříku z roku 1445. Ještě hůře dopadl kolínský písař v rukopisu z Deventeru (kol. 1420), který musel nechat prázdné místo se stručným vzkazem a kresbou kočky: „Zde nic nechybí, to jen jedné noci kočka pomočila pergamen. Kletba té kočce!“",
    text_en: "While cats kept mice out of scriptoria, they occasionally walked across fresh ink—leaving famed pawprints in a 1445 Dubrovnik register. Even worse, a 15th-century scribe in a manuscript from Deventer (c. 1420) left a blank gap beside a sketch of a cat and wrote: 'Nothing is missing here, only one night a cat urinated on the page. Cursed be that pestering cat!'",
    source: "Historisches Archiv der Stadt Köln, G.B. quarto 249, fol. 68r; Državni arhiv u Dubrovniku (1445)",
    source_en: "Cologne Historical Archive, G.B. quarto 249, fol. 68r; State Archives of Dubrovnik (1445)",
    questions: [
      {
        id: "curio-22-q1",
        question: "Co musel kolem roku 1420 napsat písař u prázdného místa na listu v rukopisu z Deventeru?",
        question_en: "What explanation did a c. 1420 scribe leave beside a blank space in a Deventer manuscript?",
        options: [
          "Že text nechybí, jen pergamen v noci znečistila kočka",
          "Že mu opat zakázal přeložit zbytek kázání",
          "Že pergamen sežral klášterní pes při obědě",
          "Že došel zlatý prášek na iniciálu P",
        ],
        options_en: [
          "That nothing was missing—a cat ruined the parchment overnight",
          "That the abbot forbade translating the rest of the sermon",
          "That the abbey's hound ate the corner during supper",
          "That he ran out of gold leaf for the initial P",
        ],
        correctIndex: 0,
        explanation: "Písař latinsky zaznamenal: „Hic non defectus est, sed cattus minxit desuper nocte quadam“ a přikreslil kočku s rozhořčeným varováním.",
        explanation_en: "The scribe wrote in Latin ('Hic non defectus est, sed cattus minxit desuper nocte quadam') and drew a cat next to a curse upon it.",
      },
      {
        id: "curio-22-q2",
        question: "Jaká nečekaná stopa se dochovala v archivním svazku z roku 1445 v Dubrovníku?",
        question_en: "What unexpected trace survives across a 1445 archival register in Dubrovnik?",
        options: [
          "Otisky kočičích tlapek namočených do inkoustu",
          "Otisk zlatého prstenu uherského krále",
          "Zaschlý list šalvěje vlisovaný uprostřed slibu",
          "Skrytá mapa benátského přístavu",
        ],
        options_en: [
          "Inked pawprints left by a cat walking over the pages",
          "The wax ring impression of a Hungarian king",
          "A dried sage leaf pressed beside an oath",
          "A hidden sea chart of the Venetian harbor",
        ],
        correctIndex: 0,
        explanation: "Středověká kočka prošla přímo po otevřené stránce, namočila si tlapky v kalamáři a otisky se staly ikonickou ukázkou života v písařské dílně.",
        explanation_en: "A medieval cat stepped onto the desk's inkwell and walked straight across the open archival register.",
      },
    ],
  },
  {
    id: "curio-23",
    category: "Písaři a umělci",
    category_en: "Scribes & Artists",
    title: "Středověké písařky: Guda a houpající se Claricia",
    title_en: "Medieval Women Scribes: Guda & Claricia",
    text: "Rukopisy neopisovali jen muži. Ve frankfurtském homiliáři z 12. století se malířka a písařka Guda podepsala přímo uvnitř zdobené iniciály D svým autoportrétem: „Guda, hříšná žena, napsala a namalovala tuto knihu.“ V augsburském žaltáři kolem roku 1200 je zase pod iniciálou Q zobrazena mladá Claricia (považovaná za laickou žákyni či iluminátorku), jak se houpe na spodním oblouku písmene.",
    text_en: "Copying codices was not solely men's work. In a 12th-century Frankfurt homiliary, the scribe and painter Guda tucked her self-portrait inside an initial D with the motto: 'Guda, a sinful woman, wrote and painted this book.' In an Augsburg psalter from around 1200, young Claricia—regarded as a lay student or illuminator—is portrayed swinging playfully beneath the letter Q.",
    source: "Stadt- und Universitätsbibliothek Frankfurt, MS Barth. 42; Walters Art Museum, MS W.26, fol. 64r",
    source_en: "Frankfurt University Library, MS Barth. 42; Walters Art Museum, MS W.26, fol. 64r (Claricia Psalter)",
    questions: [
      {
        id: "curio-23-q1",
        question: "Jak se ve svém augsburském žaltáři kolem roku 1200 zpodobnila výtvarnice Claricia?",
        question_en: "How did the artist Claricia depict herself in a c. 1200 Augsburg psalter?",
        options: [
          "Houpá se na ozdobném ocásku iniciály Q",
          "Sedí na hřbetě draka s brkem v ruce",
          "Drží model katedrály nad písmenem A",
          "Spí pod stolem mezi svitky",
        ],
        options_en: [
          "Swinging playfully from the tail of the letter Q",
          "Riding a winged dragon while sharpening a quill",
          "Holding a cathedral model above the letter A",
          "Napping beneath the copying desk beside inkhorns",
        ],
        correctIndex: 0,
        explanation: "Claricia tvoří se svým jménem přímo součást ocasu velké iniciály Q v rukopisu uchovaném dnes v Baltimoru (Walters W.26).",
        explanation_en: "Claricia holds onto the sweeping curved tail of the initial Q itself, accompanied by her name above her head.",
      },
      {
        id: "curio-23-q2",
        question: "Co hlásá latinský podpis písařky Gudy uvnitř iniciály D z 12. století?",
        question_en: "What does 12th-century scribe Guda proclaim inside her self-portrait initial D?",
        options: [
          "Že tato hříšná žena napsala i namalovala celou knihu",
          "Že knihu darovala městu Frankfurt zdarma",
          "Že nikdo jiný neumí namíchat tak jasný rumělkový inkoust",
          "Že dokončila práci za pouhých sedm nocí",
        ],
        options_en: [
          "That this sinful woman both wrote and painted the book",
          "That she gifted the volume free to Frankfurt",
          "That no rival could mix brighter vermilion ink",
          "That she finished copying the entire codex in seven nights",
        ],
        correctIndex: 0,
        explanation: "Její formule „Guda, peccatrix mulier, scripsit et pinxit hunc librum“ patří k nejranějším podepsaným autoportrétům západní knižní malby.",
        explanation_en: "'Guda, peccatrix mulier, scripsit et pinxit hunc librum' is one of the earliest signed female self-portraits in Western manuscript art.",
      },
    ],
  },
  {
    id: "curio-24",
    category: "Česká skriptoria",
    category_en: "Bohemian Scriptoria",
    title: "Pasionál abatyše Kunhuty z Pražského hradu",
    title_en: "The Passional of Abbess Kunigunde at Prague Castle",
    text: "Mezi lety 1312 a 1321 vznikl v klášteře benediktinek u sv. Jiří na Pražském hradě jeden z klenotů české gotické knižní malby. Pasionál si objednala abatyše Kunhuta, dcera krále Přemysla Otakara II., latinské mystické traktáty sepsal dominikán Kolda z Koldic a kaligraficky je zapsal kanovník Beneš.",
    text_en: "Commissioned between 1312 and 1321 at St. George's Convent at Prague Castle, this masterpiece of Czech Gothic illumination was ordered by Abbess Kunigunde, daughter of King Přemysl Otakar II. Its mystical treatises were composed by Dominican friar Kolda of Koldice and penned by Canon Beneš.",
    source: "Národní knihovna ČR, sign. XIV A 17 (1312–1321)",
    source_en: "National Library of the Czech Republic, MS XIV A 17 (1312–1321)",
    questions: [
      {
        id: "curio-24-q1",
        question: "Která urozená objednavatelka stála za vznikem Pasionálu abatyše Kunhuty?",
        question_en: "Which noble patron commissioned the Passional of Abbess Kunigunde?",
        options: [
          "Kunhuta Přemyslovna, dcera krále Přemysla Otakara II.",
          "Eliška Pomořanská, čtvrtá choť Karla IV.",
          "Anežka Česká, zakladatelka kláštera Na Františku",
          "Johana z Rožmitálu na hradě Mělník",
        ],
        options_en: [
          "Abbess Kunigunde, daughter of King Přemysl Otakar II",
          "Elizabeth of Pomerania, fourth wife of Charles IV",
          "Agnes of Bohemia, founder of the Prague Poor Clares",
          "Joanna of Rožmitál at Mělník Castle",
        ],
        correctIndex: 0,
        explanation: "Abatyše Kunhuta (1265–1321) byla dcerou českého krále Přemysla Otakara II. a představenou kláštera sv. Jiří na Pražském hradě.",
        explanation_en: "Abbess Kunigunde (1265–1321), daughter of King Přemysl Otakar II, led St. George's Benedictine convent at Prague Castle.",
      },
      {
        id: "curio-24-q2",
        question: "Kdo sepsal hlavní texty a kdo byl písařem Pasionálu abatyše Kunhuty?",
        question_en: "Who authored the treatises and who penned the Passional of Abbess Kunigunde?",
        options: [
          "Autor Kolda z Koldic a písař kanovník Beneš",
          "Jan Hus a iluminátor Kříž z Telče",
          "Petr Parléř a opat Heřman ze Sedlce",
          "Kronikář Kosmas a písař Silvestr",
        ],
        options_en: [
          "Friar Kolda of Koldice and scribe Canon Beneš",
          "Jan Hus and illuminator Crux of Telč",
          "Peter Parler and Abbot Herman of Sedlec",
          "Chronicler Cosmas and scribe Sylvester",
        ],
        correctIndex: 0,
        explanation: "Mystické traktáty sepsal Kolda z Koldic a o mistrné provedení písma se postaral kanovník Beneš.",
        explanation_en: "Kolda of Koldice composed the devotional texts while Canon Beneš inscribed the manuscript's graceful Gothic hand.",
      },
    ],
  },
  {
    id: "curio-25",
    category: "Česká skriptoria",
    category_en: "Bohemian Scriptoria",
    title: "Kodex vyšehradský a nejstarší rodokmen Jesseho",
    title_en: "The Vyšehrad Codex & the Earliest Tree of Jesse",
    text: "Okolo roku 1085 vznikl nádherně iluminovaný korunovační evangeliář prvního českého krále Vratislava II. Kromě bohatých zlatých ornamentů a byzantských motivů uchovává Kodex vyšehradský na pergamenu vůbec nejstarší známé výtvarné zobrazení takzvaného Stromu Jesseho v celé Evropě.",
    text_en: "Created around 1085 as the coronation Gospel book for Vratislaus II, Bohemia's first king, the lavishly gilded Vyšehrad Codex blends Romanesque brilliance with Byzantine motifs and preserves the earliest known illuminated Tree of Jesse anywhere in Europe.",
    source: "Národní knihovna ČR, sign. XIV A 13 (kol. 1085)",
    source_en: "National Library of the Czech Republic, MS XIV A 13 (c. 1085)",
    questions: [
      {
        id: "curio-25-q1",
        question: "K jaké slavnostní příležitosti kolem roku 1085 pravděpodobně vznikl Kodex vyšehradský?",
        question_en: "For which royal occasion around 1085 was the Vyšehrad Codex created?",
        options: [
          "Ke královské korunovaci prvního českého krále Vratislava II.",
          "K založení Univerzity Karlovy",
          "Ke svatbě Jana Lucemburského a Elišky Přemyslovny",
          "K vysvěcení chrámu sv. Víta roku 1344",
        ],
        options_en: [
          "The coronation of Bohemia's first king, Vratislaus II",
          "The founding charter of Prague University",
          "The wedding of John of Luxembourg and Elizabeth of Bohemia",
          "The dedication of St. Vitus Cathedral in 1344",
        ],
        correctIndex: 0,
        explanation: "Kodex vyšehradský je tradičně spojován s korunovací knížete Vratislava II. prvním českým králem v letech 1085–1086.",
        explanation_en: "The Vyšehrad Codex is celebrated as the royal coronation Gospel book of Vratislaus II (crowned 1085/1086).",
      },
      {
        id: "curio-25-q2",
        question: "Jaké ikonografické prvenství v evropské knižní malbě tomuto kodexu náleží?",
        question_en: "Which iconographic first in European illumination belongs to the Vyšehrad Codex?",
        options: [
          "Nejstarší dochované vyobrazení Stromu Jesseho",
          "První použití tištěného vodoznaku na papíře",
          "Nejstarší portrét bojujícího hlemýždě na okraji",
          "První notový zápis české korunovační písně",
        ],
        options_en: [
          "The earliest surviving depiction of the Tree of Jesse",
          "The first printed watermark pressed into paper",
          "The oldest marginal portrait of a jousting snail",
          "The first musical notation of a Czech coronation hymn",
        ],
        correctIndex: 0,
        explanation: "Na foliu 4v obsahuje Kodex vyšehradský nejstarší známé zobrazení Stromu Jesseho (rodokmenu Krista) v evropském umění.",
        explanation_en: "Folio 4v preserves the oldest surviving miniature of the Tree of Jesse (Christ's genealogy) in Western illumination.",
      },
    ],
  },
  {
    id: "curio-26",
    category: "Knihovny a poklady",
    category_en: "Libraries & Treasures",
    title: "Bible Václava IV.: ledňáčci a lazebnice v Praze",
    title_en: "Wenceslas IV's Bible: Kingfishers & Bathmaids",
    text: "Monumentální šestidílný německý překlad Bible, objednaný koncem 14. století králem Václavem IV., patří k vrcholům pražského krásného slohu. Její okraje hýří osobními emblémy panovníka — ptáčky ledňáčky uvelebenými ve věnci zvaném točenice i půvabnými lazebnicemi s vědrem a kartáčem. Dnes se uchovává ve Vídni.",
    text_en: "Commissioned in the late 14th century by King Wenceslas IV, this monumental six-volume German Bible stands at the pinnacle of Prague's Beautiful Style. Its margins bristle with the king's personal emblems—kingfishers perched inside twisted cloth wreaths and charming bathmaids carrying pails and whisks. Today it resides in Vienna.",
    source: "Österreichische Nationalbibliothek, Wien, Cod. 2759–2764",
    source_en: "Austrian National Library, Vienna, Cod. 2759–2764",
    questions: [
      {
        id: "curio-26-q1",
        question: "Které dva charakteristické motivy lemují okraje Bible krále Václava IV.?",
        question_en: "Which two iconic marginal motifs appear throughout King Wenceslas IV's Bible?",
        options: [
          "Ledňáčci v točenici a královské lazebnice",
          "Mořské panny a trojhlasé varhany",
          "Souboje jednorožců a benátské gondoly",
          "Sovy se svitky a husitské korouhve",
        ],
        options_en: [
          "Kingfishers inside knotted wreaths and bathmaids",
          "Mermaids and three-manual pipe organs",
          "Unicorn duels and Venetian gondolas",
          "Owls carrying scrolls and Hussite banners",
        ],
        correctIndex: 0,
        explanation: "Ledňáček v točenici a lazebnice jsou proslulou heraldickou a dvorskou symbolikou objednavatele Václava IV.",
        explanation_en: "The kingfisher in a twisted torse and the bathmaid were Wenceslas IV's celebrated personal court emblems.",
      },
      {
        id: "curio-26-q2",
        question: "V jakém jazyce byl sepsán monumentální text Bible Václava IV.?",
        question_en: "In what language is the monumental text of Wenceslas IV's Bible written?",
        options: [
          "V němčině (raný německý překlad Starého zákona)",
          "Výhradně v řečtině s českými poznámkami",
          "Ve staroslověnské hlaholici",
          "V italštině podle benátské předlohy",
        ],
        options_en: [
          "In German (a royal German translation of the Old Testament)",
          "Exclusively in Greek with Czech glosses",
          "In Old Church Slavonic Glagolitic",
          "In Italian copied from a Venetian exemplar",
        ],
        correctIndex: 0,
        explanation: "Václav IV. jako římský král nechal pořídit a přepychově vyzdobit nejstarší monumentální německý překlad Bible dochovaný z Čech.",
        explanation_en: "Wenceslas IV commissioned a sumptuous German translation of the Old Testament, though part of its decoration remained unfinished.",
      },
    ],
  },
  {
    id: "curio-27",
    category: "Knihovny a poklady",
    category_en: "Libraries & Treasures",
    title: "Knihovna Karolina a 114 svazků Viléma z Lestkova",
    title_en: "The Carolinum Library & 114 Volumes of William of Lestkov",
    text: "Když císař Karel IV. roku 1366 založil první pražskou univerzitní kolej zvanou později Karolinum, potřebovali mistři a studenti spolehlivé knihy. Panovník proto roku 1370 odkoupil z pozůstalosti po zemřelém vyšehradském děkanovi a svém diplomatovi Vilémovi z Lestkova († 1369) rozsáhlou knihovnu čítající 114 rukopisných svazků a věnoval ji koleji.",
    text_en: "When Emperor Charles IV endowed Prague's first university college (later the Carolinum) in 1366, masters and scholars urgently needed reference texts. In 1370 the Emperor purchased the 114-manuscript library of the late Vyšehrad Dean and royal diplomat William of Lestkov (Vilém z Lestkova, † 1369) to furnish the college shelves.",
    source: "Dějiny Univerzity Karlovy · Nákup knihovny Viléma z Lestkova (1370)",
    source_en: "History of Charles University · Purchase of William of Lestkov's Library (1370)",
    questions: [
      {
        id: "curio-27-q1",
        question: "Kolik rukopisů získala kolej Karolinum roku 1370 z pozůstalosti vyšehradského děkana Viléma z Lestkova?",
        question_en: "How many manuscripts did Charles IV acquire from William of Lestkov's library in 1370 for the Carolinum?",
        options: ["114 rukopisných svazků", "Pouhých 7 žaltářů", "Více než 4 000 tištěných knih", "Přesně 12 evangeliářů"],
        options_en: ["114 manuscript volumes", "Only 7 psalters", "Over 4,000 printed books", "Exactly 12 Gospel books"],
        correctIndex: 0,
        explanation: "Sto čtrnáct rukopisů znamenalo na tehdejší dobu ohromné akademické bohatství — běžná farní knihovna měla jen několik málo kodexů.",
        explanation_en: "Acquiring 114 codices at once created an extraordinary university library for 14th-century Central Europe.",
      },
      {
        id: "curio-27-q2",
        question: "Který český král a císař první univerzitní kolej Karlovu v roce 1366 založil?",
        question_en: "Which king and emperor endowed Prague's first university college (the Carolinum) in 1366?",
        options: ["Karel IV.", "Přemysl Otakar I.", "Jiří z Poděbrad", "Vladislav Jagellonský"],
        options_en: ["Charles IV", "Přemysl Otakar I", "George of Poděbrady", "Vladislaus II"],
        correctIndex: 0,
        explanation: "Po založení pražské univerzity roku 1348 jí Karel IV. roku 1366 věnoval první kolej (Collegium Carolinum).",
        explanation_en: "Having founded Prague University in 1348, Charles IV established its first residential masters' college in 1366.",
      },
    ],
  },
  {
    id: "curio-28",
    category: "Materiály a psaní",
    category_en: "Materials & Writing",
    title: "Proč císař Fridrich II. roku 1231 zakázal papír",
    title_en: "Why Emperor Frederick II Banned Paper in 1231",
    text: "Když se v jižní Evropě začal šířit papír z hadrů, budil u právníků nedůvěru. Císař Fridrich II. proto v tzv. Melfských konstitucích roku 1231 nařídil, že všechny veřejné listiny a notářské smlouvy v Sicilském království se smí psát výhradně na pergamen, protože papír považoval za příliš křehký a náchylný k rychlé zkáze.",
    text_en: "As rag paper spread through southern Europe, medieval jurists distrusted its durability. In his 1231 Constitutions of Melfi, Emperor Frederick II decreed that public charters and notarial contracts in the Kingdom of Sicily had to be written exclusively on parchment—deeming paper far too fragile to preserve law for posterity.",
    source: "Liber Augustalis (Melfské konstituce, 1231), I.80",
    source_en: "Constitutions of Melfi (Liber Augustalis, 1231), Title I.80",
    questions: [
      {
        id: "curio-28-q1",
        question: "Na jaký materiál museli podle nařízení Fridricha II. z roku 1231 psát notáři veřejné listiny?",
        question_en: "Under Frederick II's 1231 decree, which writing support were notaries required to use for public charters?",
        options: [
          "Výhradně na trvanlivý pergamen",
          "Na hadrový papír z Egypta",
          "Na březovou kůru z Alp",
          "Na voskové destičky potažené cínem",
        ],
        options_en: [
          "Exclusively durable parchment",
          "Rag paper imported from Egypt",
          "Alpine birch bark sheets",
          "Tin-coated wax tablets",
        ],
        correctIndex: 0,
        explanation: "Melfské konstituce výslovně zakazovaly použití papíru u veřejných listin a vyžadovaly ověřený pergamen, který přežije staletí.",
        explanation_en: "The Constitutions of Melfi forbade fragile paper for official deeds, mandating long-lasting parchment.",
      },
      {
        id: "curio-28-q2",
        question: "Z jakého hlavního důvodu se středověký zákonodárce papíru zpočátku obával?",
        question_en: "Why did medieval lawmakers initially distrust early paper for legal documents?",
        options: [
          "Obávali se, že papír je křehký a časem se rozpadne",
          "Byl dvakrát těžší než dřevěné desky kodexů",
          "Nedalo se na něj psát žádným černým inkoustem",
          "Vyráběl se z jedovatého olova",
        ],
        options_en: [
          "They feared paper would tear, dampen, and perish too quickly",
          "It weighed twice as much as oak book boards",
          "No dark ink could adhere to its fibers",
          "It was manufactured from toxic lead filings",
        ],
        correctIndex: 0,
        explanation: "Před vynálezem kvalitního kližení a tvrdých hadrových papíren působil časný arabský či bavlněný papír ve srovnání se zvířecí kůží málo odolně.",
        explanation_en: "Compared with tough animal skin parchment, early unsized or lightly sized paper seemed far more vulnerable to dampness and wear.",
      },
    ],
  },
  {
    id: "curio-29",
    category: "Česká skriptoria",
    category_en: "Bohemian Scriptoria",
    title: "Kříž z Telče: 4 300 listů a břitký vtip",
    title_en: "Crux of Telč: 4,300 Folios & Scribe's Wit",
    text: "Český písař, kazatel a sběratel Kříž z Telče (1434–1504), od roku 1478 augustiniánský kanovník v Třeboni, zanechal stopy ve více než padesáti rukopisech a vlastnoručně popsal přes 4 300 listů. Proslul osobitými kolofony: „Kdo mě psal, jméno Kříž z Telče měl. Kdo uváží, kolik námahy stojí psaní, ať tím více písaře ctí.“",
    text_en: "Czech scribe, preacher, and collector Crux of Telč (1434–1504), who entered the Augustinian canonry in Třeboň in 1478, left his hand across more than 52 manuscripts and copied over 4,300 folios. He famously appended personal colophons: 'Who wrote me was named Crux of Telcz; whoever weighs how hard writing costs honors the scribe the more.'",
    source: "Národní knihovna ČR & SOA Třeboň · Kříž z Telče (1434–1504)",
    source_en: "National Library of CR & Třeboň State Archive · Crux of Telcz (1434–1504)",
    questions: [
      {
        id: "curio-29-q1",
        question: "Ve kterém jihočeském augustiniánském klášteře působil Kříž z Telče posledních 26 let svého života?",
        question_en: "At which South Bohemian Augustinian canonry did Crux of Telč spend his final 26 years?",
        options: ["V Třeboni", "V Brně na Petrově", "V Teplé", "V Chebu"],
        options_en: ["At Třeboň", "In Brno", "At Teplá Abbey", "In Cheb"],
        correctIndex: 0,
        explanation: "V roce 1478 vstoupil Kříž z Telče do augustiniánské kanonie v Třeboni, kde působil až do své smrti v roce 1504.",
        explanation_en: "In 1478 Crux joined the Augustinian canonry in Třeboň, enriching its renowned library until his death in 1504.",
      },
      {
        id: "curio-29-q2",
        question: "Přibližně kolik folií Kříž z Telče vlastnoručně popsal v dochovaných rukopisech?",
        question_en: "Roughly how many parchment and paper folios did Crux of Telč copy in surviving manuscripts?",
        options: [
          "Nejméně 4 300 folií (přes 52 rukopisů)",
          "Asi jen 120 stran v jediném kancionálu",
          "Přesně 18 dopisů na voskových tabulkách",
          "Více než 50 000 tištěných letáků",
        ],
        options_en: [
          "At least 4,300 folios across 52+ manuscripts",
          "Around 120 pages in a single hymnbook",
          "Exactly 18 wax-tablet letters",
          "Over 50,000 printed broadsheets",
        ],
        correctIndex: 0,
        explanation: "Novodobý výzkum prokázal Křížovu písařskou nebo editorskou stopu v nejméně 52 kodexech a na více než 4 300 popsaných foliích.",
        explanation_en: "Modern manuscript scholarship has documented over 4,300 folios copied by his hand and annotations in 52+ codices.",
      },
    ],
  },
  {
    id: "curio-30",
    category: "Život ve skriptoriu",
    category_en: "Life in the Scriptorium",
    title: "Proč na okrajích kodexů rytíři bojují se šneky",
    title_en: "Why Gothic Knights Battle Giant Snails in Margins",
    text: "V gotických žaltářích a hodinkách z 13. a 14. století (např. v anglickém Gorlestonském žaltáři, kol. 1310–1324) se často opakuje bizarní výjev: těžkooděný rytíř s mečem čelí obřímu šnekovi — a leckdy před ním prchá. Historička umění Lilian Randallová (1962) ukázala, že mohlo jít o satiru na rytířskou zbabělost či na lombardské lichváře.",
    text_en: "Across 13th- and 14th-century Gothic psalters (such as the Gorleston Psalter, c. 1310–1324), a puzzling scene recurs on the borders: a fully armored knight duels—and often flees in terror from—a giant snail. Art historian Lilian Randall (1962) argued these drolleries mocked cowardice and parodied despised Lombard moneylenders.",
    source: "British Library, Add MS 49622 (Gorleston Psalter); L. Randall, Speculum 1962",
    source_en: "British Library, Add MS 49622 (Gorleston Psalter); Lilian Randall, Speculum 1962",
    questions: [
      {
        id: "curio-30-q1",
        question: "Jak se souborně nazývají drobné groteskní a hravé výjevy na okrajích gotických rukopisů?",
        question_en: "What term describes the whimsical or grotesque scenes painted along Gothic manuscript margins?",
        options: [
          "Drolerie (marginalia)",
          "Palimpsesty",
          "Incipity",
          "Rejstrová pečeti",
        ],
        options_en: [
          "Drolleries (marginalia)",
          "Palimpsests",
          "Incipits",
          "Chancery seals",
        ],
        correctIndex: 0,
        explanation: "Drolerie jsou žertovné či satirické postavičky a zvířata (bojující šneci, zajíci lovící psy), jimiž iluminátoři oživovali okraje stránek.",
        explanation_en: "Drolleries are playful marginal illustrations—snail duels, armed hares, hybrid beasts—that enliven medieval page borders.",
      },
      {
        id: "curio-30-q2",
        question: "Jaký satirický výklad soubojů rytíře se šnekem proslavila badatelka Lilian Randallová?",
        question_en: "What satirical meaning behind knight-versus-snail borders did scholar Lilian Randall propose?",
        options: [
          "Výsměch rytířské zbabělosti a narážka na lombardské lichváře",
          "Návod klášterních kuchařů na jarní sběr hlemýžďů",
          "Erbovní znak královského sokolníka",
          "Tajné varování před morem v Itálii",
        ],
        options_en: [
          "Parody of chivalric cowardice and satire against Lombard moneylenders",
          "Monastic kitchen tips for spring snail foraging",
          "The official crest of the royal falconer",
          "A secret code warning of plague in Italy",
        ],
        correctIndex: 0,
        explanation: "Randallová v časopise Speculum (1962) spojila šneka jednak s posměchem domýšlivému hrdinství, jednak se soudobou satirou na Lombardy.",
        explanation_en: "In her landmark 1962 Speculum study, Randall linked the snail motif to satire against cowardice and stigmatized Lombards.",
      },
    ],
  },
  {
    id: "curio-31",
    category: "Knihovny a poklady",
    category_en: "Libraries & Treasures",
    title: "Stříbrná bible (Codex Argenteus) z rudolfínské Prahy",
    title_en: "The Silver Bible (Codex Argenteus) of Prague",
    text: "Vznikla počátkem 6. století v severní Itálii a dochovala gótštinu v překladu biskupa Wulfila: text psaný tekutým stříbrem a zlatem září na vzácném purpurově obarveném pergamenu. Ze sbírek císaře Rudolfa II. na Pražském hradě ji roku 1648 ukořistili Švédové a od roku 1669 zdobí knihovnu univerzity v Uppsale.",
    text_en: "Produced in early 6th-century northern Italy, the Codex Argenteus preserves Bishop Ulfilas's 4th-century Gothic Bible written in liquid silver and gold ink upon royal purple-dyed parchment. Held in Emperor Rudolf II's Prague Castle cabinet, it was seized by Sweden in 1648 and donated to Uppsala University in 1669.",
    source: "Uppsala universitetsbibliotek, MS DG 1 (6. stol.)",
    source_en: "Uppsala University Library, MS DG 1 (early 6th c.)",
    questions: [
      {
        id: "curio-31-q1",
        question: "Čím byl napsán text Stříbrné bible (Codex Argenteus) na jejím purpurově barveném pergamenu?",
        question_en: "With what inks was the Silver Bible (Codex Argenteus) written on its purple-dyed vellum?",
        options: [
          "Tekutým stříbrem a zlatem",
          "Směsí uhlí a duběnkového vína",
          "Modrým lazuritem ze Středomoří",
          "Zelenou měděnkou s octem",
        ],
        options_en: [
          "Liquid silver and gold inks",
          "Charcoal mixed with oak-gall wine",
          "Crushed Mediterranean lapis lazuli",
          "Green verdigris tempered with vinegar",
        ],
        correctIndex: 0,
        explanation: "Purpurový pergamen byl vyhrazen nejvyšším panovníkům a tekuté stříbro se zlatem dodávalo gótickému písmu císařskou nádheru.",
        explanation_en: "Imperial purple vellum paired with liquid silver ink (and gold for sacred headings) marked its royal Ostrogothic patronage.",
      },
      {
        id: "curio-31-q2",
        question: "Do sbírek kterého pražského panovníka Codex Argenteus patřil před rokem 1648?",
        question_en: "Whose Prague Castle collection housed Codex Argenteus before its capture in 1648?",
        options: [
          "Císaře Rudolfa II.",
          "Knížete Bořivoje I.",
          "Krále Jiřího z Poděbrad",
          "Arcibiskupa Arnošta z Pardubic",
        ],
        options_en: [
          "Emperor Rudolf II",
          "Duke Bořivoj I",
          "King George of Poděbrady",
          "Archbishop Arnošt of Pardubice",
        ],
        correctIndex: 0,
        explanation: "Stejně jako Ďáblovu bibli uložil vzácnou Stříbrnou bibli císař Rudolf II. na Pražském hradě, odkud ji roku 1648 odvezli Švédové.",
        explanation_en: "Like Codex Gigas, the Silver Bible stood inside Rudolf II's Prague Castle treasury until Swedish troops carried it north in 1648.",
      },
    ],
  },
  {
    id: "curio-32",
    category: "Materiály a psaní",
    category_en: "Materials & Writing",
    title: "Fabriano, vodoznaky a první papírna za Alpami",
    title_en: "Fabriano Watermarks & Nuremberg's 1390 Mill",
    text: "Italští mistři v městečku Fabriano (doloženém od r. 1264) zavedli vodní stoupy na mletí hadrů, trvanlivé kližení zvířecí želatinou a kolem roku 1282 první drátěné vodoznaky (průsvitky). Norimberský kupec Ulman Stromer pak roku 1390 pozval italské dělníky a založil na řece Pegnitz první stálou papírnu severně od Alp.",
    text_en: "Italian craftsmen in Fabriano (documented by 1264) revolutionized papermaking with water-powered rag stamping mills, gelatin sizing, and wire watermarks (c. 1282). In 1390, Nuremberg merchant Ulman Stromer brought Italian workers across the Alps to open the Gleissmühle—the first permanent paper mill in German lands.",
    source: "Archivio Fabriano (1264–1282); Ulman Stromer, Püchel von meim geslechet (1390)",
    source_en: "Fabriano Papermaking Records (1264–1282); Ulman Stromer's Diary (1390)",
    questions: [
      {
        id: "curio-32-q1",
        question: "Která ochranná značka papíru vznikla koncem 13. století v italském Fabrianu?",
        question_en: "Which identifying papermaker's mark was invented in late 13th-century Fabriano, Italy?",
        options: [
          "Drátěný vodoznak (filigrán) viditelný proti světlu",
          "Modré razítko notáře na obálce",
          "Zlatý lem lepený včelím voskem",
          "Kožená přezka na okraji archu",
        ],
        options_en: [
          "The wire-molded watermark visible against light",
          "A blue notary stamp inked on the cover",
          "A gold-leaf border glued with beeswax",
          "A leather clasp woven into the sheet edge",
        ],
        correctIndex: 0,
        explanation: "Vodoznaky tvořil tenký tvarovaný drátek všitý do čerpacího síta, který ztenčil vrstvu papíroviny a sloužil jako značka papírny.",
        explanation_en: "A bent wire sewn onto the brass mold thinned the wet pulp slightly, leaving a translucent watermark identifying mill and date.",
      },
      {
        id: "curio-32-q2",
        question: "V jakém městě spustil Ulman Stromer roku 1390 první stálou papírnu severně od Alp?",
        question_en: "In which city did Ulman Stromer launch the first permanent paper mill north of the Alps in 1390?",
        options: ["V Norimberku", "V Drážďanech", "V Lutychu", "V Krakově"],
        options_en: ["In Nuremberg", "In Dresden", "In Liège", "In Kraków"],
        correctIndex: 0,
        explanation: "Ulman Stromer zapsal ve svém deníku spuštění mlýna Gleissmühle za hradbami Norimberka na svátek sv. Jana roku 1390.",
        explanation_en: "Stromer recorded starting his water-powered Gleissmühle paper mill outside Nuremberg in June 1390.",
      },
    ],
  },
  {
    id: "curio-33",
    category: "Knihovny a poklady",
    category_en: "Libraries & Treasures",
    title: "Knihy na řetězech (Libri catenati) přední hranou ven",
    title_en: "Chained Libraries: Shelved Spine-Inward!",
    text: "Vzhledem k ceně rukopisů je klášterní i katedrální knihovny přikovaly železnými řetízky k policím. Největší dochovaná řetězová knihovna v britském Herefordu (229 středověkých kodexů) ukazuje chytrý detail: svazky stály v regálu hřbetem dozadu a ořízkou ven, aby se řetěz při vytažení a položení na pult nezamotal.",
    text_en: "Because manuscripts cost small fortunes, libraries secured codices with iron chains linked to shelf rods. Hereford Cathedral's surviving Chained Library (housing 229 medieval manuscripts) reveals a clever detail: books stood spine-inward with their page edges facing out so readers could pull them straight onto the lectern without tangling chains.",
    source: "Hereford Cathedral Chained Library (Libri catenati)",
    source_en: "Hereford Cathedral Chained Library (Libri catenati)",
    questions: [
      {
        id: "curio-33-q1",
        question: "Proč se v řetězových knihovnách (libri catenati) stavěly knihy hřbetem dovnitř a ořízkou listů ven?",
        question_en: "Why were chained medieval books shelved with their spines inward and page fore-edges facing out?",
        options: [
          "Aby se řetěz přichycený ke kraji desek při otevření nezamotal",
          "Aby nebyly vidět vybledlé zlaté nadpisy na hřbetu",
          "Kvůli lepšímu větrání lepidla ve hřbetu",
          "Aby na hřbetech nemohly sedat klášterní kočky",
        ],
        options_en: [
          "So the corner chain wouldn't twist or tangle when pulled onto the desk",
          "To hide faded gold lettering on the spines",
          "To let glue along the spine dry faster",
          "To keep abbey cats from scratching the spines",
        ],
        correctIndex: 0,
        explanation: "Řetěz byl přinýtován k přednímu okraji dřevěné desky — proto se kniha obrátila ořízkou ven a název se často psal přímo na ni.",
        explanation_en: "The chain attached to the front board edge, so shelving fore-edge outward let the reader open the codex cleanly in one pull.",
      },
      {
        id: "curio-33-q2",
        question: "Kolik středověkých rukopisů dodnes uchovává proslulá řetězová knihovna katedrály v Herefordu?",
        question_en: "Roughly how many medieval manuscripts survive in Hereford Cathedral's intact Chained Library?",
        options: ["229 středověkých rukopisů", "Přesně 12", "Pouze 3 fragmenty", "Přes 10 000 svitků"],
        options_en: ["229 medieval manuscripts", "Exactly 12", "Only 3 fragments", "Over 10,000 scrolls"],
        correctIndex: 0,
        explanation: "Herefordská katedrální knihovna opatruje 229 středověkých rukopisů na původních řetězech, tyčích i dubových regálech.",
        explanation_en: "Hereford holds 229 medieval manuscripts alongside early printed books still fixed to their historic iron rods and oak presses.",
      },
    ],
  },
  {
    id: "curio-34",
    category: "Tajemství kolofonů",
    category_en: "Colophon Secrets",
    title: "Tironské noty a prastarý znak „⁊“ pro slovo et",
    title_en: "Tironian Notes & the Ancient Symbol '⁊' for Et",
    text: "Aby drahý pergamen vydržel déle a psaní šlo rychleji, používali písaři zkratky zvané tironské noty. Ty vynalezl v 1. století př. n. l. Marcus Tullius Tiro, sekretář římského řečníka Cicera. Z tisíců jeho těsnopisných znaků přežil dodnes proslulý znak „⁊“ (tironské et), který v kodexech nahrazoval spojku „a“.",
    text_en: "To save costly parchment and speed up copying, medieval scribes used shorthand marks called Tironian notes. Invented in the 1st century BC by Cicero's secretary Marcus Tullius Tiro, thousands of symbols shrunk Latin down—and the Tironian '⁊' (meaning 'et' / 'and') still survives in modern typography.",
    source: "Notae Tironianae (1. stol. př. n. l. – 15. stol.)",
    source_en: "Notae Tironianae (1st c. BC – 15th c.)",
    questions: [
      {
        id: "curio-34-q1",
        question: "Jaké krátké latinské slovo v rukopisech zastupoval tironský znak „⁊“?",
        question_en: "Which frequent Latin word did the Tironian shorthand symbol '⁊' represent?",
        options: [
          "Spojku „et“ (a)",
          "Sloveso „amen“",
          "Předložku „sine“ (bez)",
          "Titul „imperator“",
        ],
        options_en: [
          "The conjunction 'et' (and)",
          "The closing 'amen'",
          "The preposition 'sine' (without)",
          "The title 'imperator'",
        ],
        correctIndex: 0,
        explanation: "Znak připomínající malou sedmičku či obrácenou dvojku je „tironské et“ — nejčastější středověká zkratka spojky a.",
        explanation_en: "Resembling a tiny angled '7', the Tironian et was the swiftest way scribes wrote the conjunction 'et' ('and').",
      },
      {
        id: "curio-34-q2",
        question: "Komu sloužil Marcus Tullius Tiro, tvůrce antického těsnopisu tironských not?",
        question_en: "Whom did Marcus Tullius Tiro, inventor of Tironian shorthand, serve as secretary?",
        options: [
          "Římskému řečníkovi a politikovi Ciceronovi",
          "Českému králi Přemyslu Otakarovi II.",
          "Stavitelům Alexandrijské knihovny",
          "Papeži Řehoři Velikému",
        ],
        options_en: [
          "The Roman orator and statesman Cicero",
          "King Přemysl Otakar II of Bohemia",
          "The founders of the Library of Alexandria",
          "Pope Gregory the Great",
        ],
        correctIndex: 0,
        explanation: "Propustěnec Marcus Tullius Tiro zapisoval rychlopisem proslovy svého pána a přítele Marka Tullia Cicera v římském senátu.",
        explanation_en: "Cicero's freedman secretary Tiro invented the shorthand system to capture Cicero's rapid courtroom and Senate speeches verbatim.",
      },
    ],
  },
  {
    id: "curio-35",
    category: "Materiály a psaní",
    category_en: "Materials & Writing",
    title: "Odkud pochází slovo „rubrika“?",
    title_en: "Where Does the Word 'Rubric' Come From?",
    text: "Dnešní novinová rubrika má kořen přímo ve středověkém skriptoriu. Latinské slovo „rubrica“ označovalo rudý hlinkový pigment (červený okr), kterým specializovaný řemeslník — rubrikátor — vepisoval červené nadpisy kapitol, liturgické pokyny a začáteční písmena, aby se čtenář v hutném textu snadno vyznal.",
    text_en: "Modern newspaper columns owe their name to medieval scriptoria. Latin 'rubrica' meant red ochre earth pigment, which a specialist artisan—the rubricator—used to write bright red chapter headings, liturgical cues, and key initials so readers could navigate dense black manuscript pages at a glance.",
    source: "Středověká kodikologie · Lat. ruber (červený) / rubrica",
    source_en: "Medieval Codicology · Latin ruber (red) / rubrica",
    questions: [
      {
        id: "curio-35-q1",
        question: "Co v rukopisné dílně původně označoval latinský pojem „rubrica“?",
        question_en: "What did the Latin term 'rubrica' originally refer to in medieval workshops?",
        options: [
          "Červený okr / červené písmo nadpisů a pokynů",
          "Zlatou sponu na dřevěných deskách",
          "Kožený váček na míchání duběnek",
          "Olověný těžítkový rám na pergamen",
        ],
        options_en: [
          "Red ochre earth pigment and red chapter headings",
          "A golden clasp hammered onto oak covers",
          "A leather pouch for crushing oak galls",
          "A lead weight holding down curved parchment",
        ],
        correctIndex: 0,
        explanation: "Slovo pochází z latinského ruber (červený); rubrikátor doplňoval červené nadpisy do mezer, které mu hlavní písař vynechal.",
        explanation_en: "Derived from Latin 'ruber' (red), rubrication highlighted section breaks in spaces intentionally left blank by the main scribe.",
      },
      {
        id: "curio-35-q2",
        question: "K čemu červená rubrikace čtenáři středověkého kodexu především sloužila?",
        question_en: "What practical purpose did red rubrication serve for medieval readers?",
        options: [
          "K rychlé orientaci v kapitolách, výkladech a modlitbách",
          "K odpuzování červotoče z listů",
          "Jako tajná šifra čitelná jen pod lupou",
          "Jako ozdoba výhradně pro zadní obálku",
        ],
        options_en: [
          "Quick visual navigation of chapters, prayers, and commentary",
          "Repelling parchment-eating woodworms",
          "Encoding hidden signatures invisible to the naked eye",
          "Decorating only the outer wooden back cover",
        ],
        correctIndex: 0,
        explanation: "Bez moderních rejstříků a výrazných nadpisů tvořila červená rubrika přehlednou vizuální mapu každé stránky.",
        explanation_en: "Long before modern bold fonts or page numbers, red rubrics created a clear visual hierarchy across dense two-column folios.",
      },
    ],
  },
  {
    id: "curio-36",
    category: "Život ve skriptoriu",
    category_en: "Life in the Scriptorium",
    title: "Středověké otočné záložky pro sloupce i řádky",
    title_en: "Rotating Medieval Disk Bookmarks",
    text: "Zapomenout, kde jste přestali číst dvousloupcový traktát, bylo drahé zdržení. Několik vzácně dochovaných záložek z 14. a 15. století tvoří kožený či hedvábný provázek s malým otočným pergamenovým kotoučkem označeným číslicemi I–IV: po šňůrce jste sjeli na správný řádek a kolečkem si nastavili přesný sloupec.",
    text_en: "Losing your spot in a dense two-column treatise meant hunting back through hundreds of Latin abbreviations. A handful of ingenious surviving 14th–15th century bookmarks solve this mechanically: a parchment disk marked I–IV slides along a silk cord to mark the exact line while rotating to indicate which column you paused in.",
    source: "Dochované záložky např. Corpus Christi College Cambridge & Houghton Library Harvard",
    source_en: "Surviving Rotating Disk Bookmarks (e.g., Cambridge Corpus Christi & Harvard Houghton)",
    questions: [
      {
        id: "curio-36-q1",
        question: "Co kromě samotné stránky dokázala zaznamenat otočná středověká záložka s kotoučkem I–IV?",
        question_en: "Besides marking the folio, what could a medieval rotating disk bookmark pinpoint on the page?",
        options: [
          "Přesný sloupec na rozevřené dvojstraně i výšku řádku",
          "Aktuální teplotu v klášterním skriptoriu",
          "Datum poslední opravy kožené vazby",
          "Cenu telecího pergamenu ve zlatých",
        ],
        options_en: [
          "The exact column across the open spread and the vertical line height",
          "The indoor temperature of the monastic library",
          "The exact year the leather spine was repaired",
          "The gold-coin price of that single calfskin sheet",
        ],
        correctIndex: 0,
        explanation: "Otočný terčík nesl značky pro čtyři sloupce otevřené dvojstrany (A–D nebo I–IV) a posunem na šňůrce ukazoval správný řádek.",
        explanation_en: "Sliding the disk vertically aligned it with the line, while rotating numbers I–IV marked one of the four columns across the spread.",
      },
      {
        id: "curio-36-q2",
        question: "Proč bylo na rozevřené dvojstraně často třeba rozlišit až čtyři místa (I–IV)?",
        question_en: "Why did rotating disks commonly have four marked positions (I–IV)?",
        options: [
          "Každá ze dvou otevřených stran mívala dva sloupce textu",
          "Jedna kniha se četla povinně ve čtyřech písařích naráz",
          "Sloužily jako klášterní hrací kostka po práci",
          "Text byl rozdělen do čtyř kruhových mandal",
        ],
        options_en: [
          "Each open two-page spread typically contained four text columns",
          "Four scribes had to read aloud from one codex simultaneously",
          "They doubled as dice after vespers",
          "Every page was arranged in four circular mandalas",
        ],
        correctIndex: 0,
        explanation: "Velké univerzitní a teologické kodexy se psaly do dvou sloupců na stránku — otevřený list tedy nabízel celkem čtyři sloupce.",
        explanation_en: "Large scholastic folios used two columns per page, giving four columns in view whenever a codex lay open.",
      },
    ],
  },
  {
    id: "curio-37",
    category: "Výroba knih",
    category_en: "Bookbinding & Craft",
    title: "Vpichování a linkování (Pricking & Ruling)",
    title_en: "Pricking & Ruling: How Straight Lines Were Born",
    text: "Jak dokázali písaři psát desítky rovnoměrných řádků bez jediného tištěného pravítka? Nejdříve okraj listu pravidelně propíchali šídlem či ozubeným kolečkem (pricking) a potom podle drobných dírek narýsovali suchou rycí jehlou, olůvkem nebo slabým inkoustem neviditelnou linkovací mřížku (ruling).",
    text_en: "How did scribes keep dozens of narrow lines dead straight without modern lined paper? First they pierced evenly spaced pinholes down the page margins with an awl or toothed wheel ('pricking'), then ruled crisp column boxes and baselines using a dry stylus, lead plummet, or faint ink ('ruling').",
    source: "Technika přípravy pergamenu · Kodikologické příručky",
    source_en: "Parchment Preparation Techniques · Medieval Codicology",
    questions: [
      {
        id: "curio-37-q1",
        question: "Co při přípravě čistého pergamenu znamenal krok zvaný „pricking“ (vpichování)?",
        question_en: "What did the parchment preparation step called 'pricking' involve?",
        options: [
          "Pravidelné propíchání okrajů šídlem pro vedení linek",
          "Propichování voskových pečetí při otevírání balíčku",
          "Zdání zbytečných okrajů nůžkami na konci práce",
          "Vpichování červené barvy do zlatých iniciál",
        ],
        options_en: [
          "Piercing evenly spaced margin pinholes to guide baseline ruling",
          "Poking wax seals open when unpacking bundles",
          "Trimming extra margins with iron shears afterward",
          "Dotting red pigment inside gilded initials",
        ],
        correctIndex: 0,
        explanation: "Písař položil na sebe více listů a drobným bodlem vypíchal rozteče řádků i svislic — někdy jsou tyto vpichy na okrajích kodexů vidět dodnes.",
        explanation_en: "Pressing an awl through folded sheets marked uniform distances down the margin; those tiny pinholes are often still visible today.",
      },
      {
        id: "curio-37-q2",
        question: "Čím písaři nejčastěji rýsovali samotnou linkovací mřížku (ruling)?",
        question_en: "What tools were commonly used to rule the text grid across medieval parchment?",
        options: [
          "Suchým rydlem, olůvkem nebo slabým inkoustem",
          "Rozžhaveným železným hřebíkem",
          "Uhlem z borového dřeva a vápnem",
          "Zeleným listím rozetřeným na slunci",
        ],
        options_en: [
          "A dry-point stylus, lead plummet, or faint ruled ink",
          "A red-hot iron nail",
          "Pine charcoal dusted over wet lime",
          "Crushed green leaves rubbed in sunlight",
        ],
        correctIndex: 0,
        explanation: "V raném středověku převládaly rýhy suchým rydlem, od 12. století se prosadilo olůvko a v pozdní gotice jemná inkoustová linka.",
        explanation_en: "Early codices favored blind dry-point grooves, while later medieval workshops shifted to lead plummets and faint brown or red ink.",
      },
    ],
  },
  {
    id: "curio-38",
    category: "Materiály a psaní",
    category_en: "Materials & Writing",
    title: "Expunkce a rasura: jak středověk mazal překlepy",
    title_en: "Expunctio & Rasura: Deleting Mistakes Medieval-Style",
    text: "Když písař udělal chybu, rozhodně ji nepřeškrtával tlustou čarou, aby nezhyzdil stránku. Nechtěné písmeno buď jemně podtečkoval ze spodu (expunkce — čtenář jej měl přeskočit), nebo z odolného pergamenu písmo doslova seškrábl ostrým nožíkem zvaným radírko (rasura) a prázdné místo přepsal.",
    text_en: "Scribes hated disfiguring clean parchment with heavy cross-outs. To cancel an unwanted letter discreetly, they placed tiny dots underneath it ('expunctio'—marking it for deletion), or literally scraped the dried ink off the tough animal skin with a razor-sharp penknife ('rasura') and rewrote the corrected word cleanly.",
    source: "Středověká paleografie a korektura rukopisů",
    source_en: "Medieval Palaeography & Manuscript Correction",
    questions: [
      {
        id: "curio-38-q1",
        question: "Jakým jemným způsobem (zvaným expunkce) písař označil písmeno, které nemá čtenář číst?",
        question_en: "How did 'expunctio' discreetly mark erroneous letters in a medieval manuscript?",
        options: [
          "Drobnými tečkami zapsanými přímo pod chybným písmenem",
          "Začerněním celého sloupce hustou sazí",
          "Vystřižením chybných písmen nůžkami",
          "Přelepením řádku kouskem lněného plátna",
        ],
        options_en: [
          "By placing tiny dots directly beneath the unwanted letters",
          "By blacking out the entire column with soot",
          "By snipping out erroneous words with small shears",
          "By pasting linen strips over the mistake",
        ],
        correctIndex: 0,
        explanation: "Z latinského expungere (vytečkovat) — řada nenápadných teček pod písmeny dala korektorovi i čtenáři jasný signál chybu přeskočit.",
        explanation_en: "From Latin 'expungere' (to dot out)—subtly dotting beneath letters kept the line looking tidy while instructing readers to skip them.",
      },
      {
        id: "curio-38-q2",
        question: "Co znamená kodikologický pojem „rasura“ při opravě pergamenu?",
        question_en: "What does the correction technique known as 'rasura' mean on parchment?",
        options: [
          "Seškrábání inkoustu z pergamenu ostrým nožíkem a přepsání",
          "Polévání špatné stránky horkým voskem",
          "Připsání vtipné poznámky na spodní okraj",
          "Složené vyřazení celého sešitu do ohně",
        ],
        options_en: [
          "Scraping dried ink off tough parchment with a penknife to rewrite",
          "Pouring boiling beeswax over miswritten lines",
          "Adding a humorous doodle at the bottom margin",
          "Removing and burning the whole gathering",
        ],
        correctIndex: 0,
        explanation: "Pevný pergamen snesl opatrné seškrábání vrchní vrstvy inkoustu nožíkem; místo po rasure je pod bočním světlem dodnes matnější a tenčí.",
        explanation_en: "Because animal skin is remarkably resilient, a sharp knife could shave off the inked surface so the scribe could smooth and rewrite the spot.",
      },
    ],
  },
  {
    id: "curio-39",
    category: "Vývoj písma",
    category_en: "Evolution of Script",
    title: "Kde se vzaly mezery mezi slovy a tiché čtení",
    title_en: "Word Spacing & the Birth of Silent Reading",
    text: "Antické svitky používaly souvislé psaní bez mezer (scriptio continua) — text se totiž četl zásadně nahlas a posluchač musel slova rozdělit sluchem. Teprve irští a anglosaští mniši v 7.–8. století, pro které byla latina cizím jazykem, systematicky zavedli mezery mezi slovy, čímž Evropě otevřeli éru tichého soukromého čtení.",
    text_en: "Ancient Greco-Roman texts used continuous writing without word spaces ('scriptio continua'), meant to be read aloud so listeners parsed phrases by ear. In the 7th–8th centuries, Irish and Anglo-Saxon monastic scribes—studying Latin as a foreign tongue—systematically introduced word separation, paving the way for silent private reading.",
    source: "Paul Saenger, Space Between Words (1997); Inzulární skriptoria 7.–8. stol.",
    source_en: "Paul Saenger, Space Between Words (1997); 7th–8th c. Insular Scriptoria",
    questions: [
      {
        id: "curio-39-q1",
        question: "Co v antické a raně středověké písemnosti znamená výraz „scriptio continua“?",
        question_en: "What does 'scriptio continua' mean in ancient and early medieval manuscripts?",
        options: [
          "Souvislé psaní písmen bez mezer mezi jednotlivými slovy",
          "Psaní celých knih na jeden dlouhý kožený opasek",
          "Střídání červeného a zeleného řádku v básních",
          "Povinnost napsat celou knihu za jediný den bez spánku",
        ],
        options_en: [
          "Continuous writing with no spaces separating individual words",
          "Copying full codices onto one long leather strap",
          "Alternating red and green lines in verse",
          "A monastic vow to finish a book without sleeping",
        ],
        correctIndex: 0,
        explanation: "Scriptio continua nechávala písmena běžet za sebou bez mezer a interpunkce — bez hlasitého předčítání se v takovém textu orientovalo jen těžko.",
        explanation_en: "Text ran continuously with no spaces between words, requiring oral performance to break sentences into audible phrases.",
      },
      {
        id: "curio-39-q2",
        question: "Kteří mniši systematicky zavedli pravidelné mezery mezi latinskými slovy v 7.–8. století?",
        question_en: "Which scribes pioneered systematic spacing between Latin words in the 7th–8th centuries?",
        options: [
          "Irští a anglosaští mniši v inzulárních klášterech",
          "Norimberští tiskaři 15. století",
          "Sýrijští obchodníci s papírem",
          "Pražští univerzitní bakaláři roku 1366",
        ],
        options_en: [
          "Irish and Anglo-Saxon scribes in Insular monasteries",
          "Nuremberg printers of the 15th century",
          "Syrian paper merchants",
          "Prague university bachelors in 1366",
        ],
        correctIndex: 0,
        explanation: "Irští mniši se latinu učili z knih jako cizí jazyk, a aby jí porozuměli, rozdělili proud písmen přehlednými mezerami.",
        explanation_en: "Because Latin was a non-native, learned language in Ireland and Britain, Insular scribes visually separated words so eyes could grasp them swiftly.",
      },
    ],
  },
  {
    id: "curio-40",
    category: "Výroba knih",
    category_en: "Bookbinding & Craft",
    title: "Kniha u pasu (Girdle Book): čtení vzhůru nohama",
    title_en: "Girdle Books: Suspended Upside Down at the Belt",
    text: "Mniši, právníci a poutníci 14.–16. století nosili své nepostradatelné modlitební či právnické knížečky přímo na opasku. Měkký kožený obal těchto tzv. sáčkových či opaskových knih (girdle books) pokračoval dlouhým cípem zakončeným uzlem, za který se kniha zastrčila za pás dnem vzhůru — když ji majitel zvedl k očím, ležela v dlani správně.",
    text_en: "Between the 14th and 16th centuries, monks, judges, and travelers carried prized prayer or law volumes tucked straight into their belts. A girdle book's soft leather binding extended into a long tapered tail ending in a Turk's-head knot—hanging upside down at the hip so when lifted in hand, the pages sat upright for reading.",
    source: "Středověké opaskové vazby (Girdle Books / Beutelbuch, 14.–16. stol.)",
    source_en: "Medieval Girdle Books / Beutelbuch Bindings (14th–16th c.)",
    questions: [
      {
        id: "curio-40-q1",
        question: "Proč visely středověké opaskové knihy (girdle books) u pasu svého majitele hlavou dolů?",
        question_en: "Why did medieval girdle books hang upside down from the owner's belt?",
        options: [
          "Aby je šlo jedním zvednutím dlaně číst hned ve správné poloze",
          "Aby do listů nepršelo skrz uzel na dně",
          "Šlo o trestný znak neposlušného písaře",
          "Aby se z nich nevysypaly volné záložky",
        ],
        options_en: [
          "So lifting them up by hand brought the pages upright for reading immediately",
          "So rainwater couldn't soak through the knotted leather tail",
          "It marked a scribe under monastic penance",
          "To prevent loose brass clasps from sliding out",
        ],
        correctIndex: 0,
        explanation: "Uzel byl u spodního okraje hřbetu; při svěšení tak kniha směřovala dolů, ale jakmile ji čtenář uchopil a zvedl k sobě, okamžitě ji otevřel správně.",
        explanation_en: "The knotted leather tail hung from the lower spine, so swinging the small book upward naturally righted the text toward the reader's eyes.",
      },
      {
        id: "curio-40-q2",
        question: "Čím bývá zakončen prodloužený kožený cíp opaskové knihy?",
        question_en: "What anchored the long leather extension of a medieval girdle book behind the belt?",
        options: [
          "Silným spleteným uzlem (často tzv. tureckým uzlem)",
          "Těžkým olověným závažím se znakem města",
          "Mosaznou píšťalkou na přivolání koně",
          "Skleněnou lahvičkou na náhradní inkoust",
        ],
        options_en: [
          "A thick woven leather knot (often a Turk's-head knot)",
          "A heavy lead weight stamped with town arms",
          "A brass whistle for summoning horses",
          "A small glass vial holding spare ink",
        ],
        correctIndex: 0,
        explanation: "Prodloužená kůže přesahu se spletla do pevného uzlu či kroužku, který se bezpečně zachytil za opasek i při jízdě na koni.",
        explanation_en: "Bookbinders braided the tapering leather sheath into a firm decorative knot that locked securely behind a leather belt.",
      },
    ],
  },
];

// Sloučí uložené lokální zajímavosti s výchozím katalogem (doplní nové položky i kvízové otázky)
export function mergeCuriosWithDefaults(stored: Curio[] | null | undefined): Curio[] {
  if (!Array.isArray(stored) || stored.length === 0) return DEFAULT_CURIOS;

  const byId = new Map(DEFAULT_CURIOS.map((d) => [d.id, d]));
  const merged = stored.map((item) => {
    const def = byId.get(item.id) || DEFAULT_CURIOS.find((d) => d.title === item.title);
    if (!def) return item;
    return {
      ...item,
      ...def,
    };
  });

  for (const def of DEFAULT_CURIOS) {
    if (!merged.some((m) => m.id === def.id || m.title === def.title)) {
      merged.push(def);
    }
  }
  return merged;
}

// Vybere 5 unikátních zajímavostí s otázkami (pokud je pro dnešek sada již zamčena, obnoví ji)
export function pickDailyCurioQuizSet(
  catalog: Curio[],
  recentIds: string[] = [],
  lockedIds: string[] = []
): Curio[] {
  const merged = mergeCuriosWithDefaults(catalog);
  const eligible = merged.filter((c) => Array.isArray(c.questions) && c.questions.length > 0);
  const pool = eligible.length >= 5 ? eligible : DEFAULT_CURIOS;

  if (lockedIds && lockedIds.length > 0) {
    const byId = new Map(pool.map((c) => [c.id, c]));
    const restored = lockedIds.map((id) => byId.get(id)).filter((c): c is Curio => Boolean(c));
    if (restored.length === 5) return restored;
  }

  const recentSet = new Set(recentIds);
  const fresh = pool.filter((c) => !recentSet.has(c.id));
  const used = pool.filter((c) => recentSet.has(c.id));

  const shuffle = <T,>(arr: T[]): T[] => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const ordered = [...shuffle(fresh), ...shuffle(used)];
  return ordered.slice(0, Math.min(5, ordered.length));
}

export type DrawnCurioQuiz = {
  curio: Curio;
  questionId: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
};

// Vylosuje jednu náhodnou otázku z právě přečtených 5 zajímavostí a promíchá odpovědi A/B/C/D
export function drawCurioQuizQuestion(curios: Curio[], lang: "cs" | "en" = "cs"): DrawnCurioQuiz | null {
  const allPairs: { curio: Curio; q: CurioQuizQuestion }[] = [];
  for (const c of curios) {
    const qs =
      c.questions && c.questions.length > 0
        ? c.questions
        : DEFAULT_CURIOS.find((d) => d.id === c.id)?.questions || [];
    for (const q of qs) {
      allPairs.push({ curio: c, q });
    }
  }
  if (allPairs.length === 0) return null;

  const picked = allPairs[Math.floor(Math.random() * allPairs.length)];
  const rawOptions = lang === "en" ? picked.q.options_en : picked.q.options;
  const indexed = rawOptions.map((text, idx) => ({ text, isCorrect: idx === picked.q.correctIndex }));

  for (let i = indexed.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
  }

  const correctIndex = Math.max(0, indexed.findIndex((o) => o.isCorrect));

  return {
    curio: picked.curio,
    questionId: picked.q.id,
    prompt: lang === "en" ? picked.q.question_en : picked.q.question,
    options: [
      indexed[0]?.text || "",
      indexed[1]?.text || "",
      indexed[2]?.text || "",
      indexed[3]?.text || "",
    ],
    correctIndex,
    explanation: lang === "en" ? picked.q.explanation_en : picked.q.explanation,
  };
}

// Pomocné funkce pro lokalizaci glos
export function getCurioCategory(curio: Curio, lang: "cs" | "en" = "cs"): string {
  if (lang === "en") {
    if (curio.category_en) return curio.category_en;
    const def = DEFAULT_CURIOS.find((d) => d.id === curio.id || d.title === curio.title);
    if (def?.category_en) return def.category_en;
  }
  return curio.category;
}

export function getCurioTitle(curio: Curio, lang: "cs" | "en" = "cs"): string {
  if (lang === "en") {
    if (curio.title_en) return curio.title_en;
    const def = DEFAULT_CURIOS.find((d) => d.id === curio.id || d.title === curio.title);
    if (def?.title_en) return def.title_en;
  }
  return curio.title;
}

export function getCurioText(curio: Curio, lang: "cs" | "en" = "cs"): string {
  if (lang === "en") {
    if (curio.text_en) return curio.text_en;
    const def = DEFAULT_CURIOS.find((d) => d.id === curio.id || d.title === curio.title);
    if (def?.text_en) return def.text_en;
  }
  return curio.text;
}

export function getCurioSource(curio: Curio, lang: "cs" | "en" = "cs"): string | undefined {
  if (lang === "en") {
    if (curio.source_en) return curio.source_en;
    const def = DEFAULT_CURIOS.find((d) => d.id === curio.id || d.title === curio.title);
    if (def?.source_en) return def.source_en;
  }
  return curio.source;
}
