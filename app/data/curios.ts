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
    source: "Metropolitní kapitula Praha, rkp. 1387",
    source_en: "Metropolitan Chapter Prague, MS 1387",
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
    source: "Traktát Caesaria z Heisterbachu, 13. století",
    source_en: "Treatise of Caesarius of Heisterbach, 13th century",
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
    text: "Slovo „miniatura“ nepůvodně neoznačovalo malý rozměr, nýbrž latinské slovo „minium“ – rumělku neboli červený oxid olovnatý, kterým iluminátoři obtahovali první písmena textu (rubrikovali).",
    text_en: "The word 'miniature' did not originally denote small size; it derived from the Latin word 'minium' – red lead (vermilion), which medieval illuminators used to draw the initial letters and headings (rubrication).",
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
          "Výraznou rumělkově červenou (oranžovočervenou)",
          "Sytě blankytně modrou z horských nerostů",
          "Temně smaragdově zelenou",
          "Matně stříbrnou ze směsi cínu",
        ],
        options_en: [
          "Vivid red-orange (red lead / vermilion)",
          "Deep sky-blue mined from mountain stone",
          "Dark emerald green",
          "Matte silver ground from pewter",
        ],
        correctIndex: 0,
        explanation: "Červeným miniem i rubrikou (z lat. ruber – červený) se zvýrazňovaly nadpisy, svátky v kalendáři a iniciály.",
        explanation_en: "Vivid red minium—alongside rubrication (from Latin ruber, red)—highlighted headings, feast days, and initials.",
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
];

// Sloučí uložené lokální zajímavosti s výchozím katalogem (doplní nové položky i kvízové otázky)
export function mergeCuriosWithDefaults(stored: Curio[] | null | undefined): Curio[] {
  if (!Array.isArray(stored) || stored.length === 0) return DEFAULT_CURIOS;

  const byId = new Map(DEFAULT_CURIOS.map((d) => [d.id, d]));
  const merged = stored.map((item) => {
    const def = byId.get(item.id) || DEFAULT_CURIOS.find((d) => d.title === item.title);
    if (!def) return item;
    return {
      ...def,
      ...item,
      questions: item.questions && item.questions.length > 0 ? item.questions : def.questions,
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
