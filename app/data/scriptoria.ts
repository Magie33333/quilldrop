export type ScriptoriumPlace = {
  id: string;
  name: string;
  name_en?: string;
  region: string;
  region_en?: string;
  country: string;
  country_en?: string;
  modernRepository: string;
  modernRepository_en?: string;
  description: string;
  description_en?: string;
  lat: number;
  lng: number;
  zoom?: number;
  x: number; // fallback %
  y: number; // fallback %
  icon: string;
  matchKeywords: string[];
};

function normalizeKeyword(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

export const SCRIPTORIA_PLACES: ScriptoriumPlace[] = [
  {
    id: "praha",
    name: "Praha",
    name_en: "Prague",
    region: "Pražský hrad, Klementinum a Nové Město",
    region_en: "Prague Castle, Clementinum & New Town",
    country: "Česká republika",
    country_en: "Czech Republic",
    modernRepository: "Národní knihovna ČR (Klementinum), Knihovna Národního muzea, Archiv Pražského hradu",
    modernRepository_en: "National Library of the Czech Republic (Clementinum), National Museum Library, Prague Castle Archive",
    description: "Srdce českého písemnictví a královské moci. Kodexy a kolofony jsou dnes uchovány v Národní knihovně ČR (Klementinum), Knihovně Národního muzea a v Archivu Pražského hradu.",
    description_en: "The heart of Bohemian scriptoria and royal sovereignty. Codices and colophons are conserved today at the National Library of the Czech Republic (Clementinum), the National Museum Library, and the Prague Castle Archive.",
    lat: 50.0880,
    lng: 14.4208,
    zoom: 11,
    x: 48,
    y: 36,
    icon: "👑",
    matchKeywords: ["prague", "praha", "prag", "pragae", "pragens", "castro", "sanctorum", "klementinum", "klementin", "karolin", "strahov", "břevnov", "brevnov", "staré město", "stare mesto", "nové město", "nove mesto", "hradčany", "hradcany", "vyšehrad", "vysehrad", "národní knihovna", "narodni knihovna", "nk cr", "nk čr", "czechia (praha?)", "knihovna národního muzea", "narodniho muzea", "collegium omnium sanctorum", "nazaretská kolej", "nazaretska", "jadwiga", "reginae"],
  },
  {
    id: "olomouc",
    name: "Olomouc",
    name_en: "Olomouc",
    region: "Metropolitní kapitula u sv. Václava",
    region_en: "Metropolitan Chapter of St. Wenceslas",
    country: "Česká republika",
    country_en: "Czech Republic",
    modernRepository: "Zemský archiv v Opavě – pobočka Olomouc (Metropolitní kapitula), Vědecká knihovna v Olomouci",
    modernRepository_en: "Opava Land Archive – Olomouc Branch (Metropolitan Chapter), Research Library in Olomouc",
    description: "Přední moravské centrum církevní správy. Rukopisy Metropolitní kapituly u sv. Václava jsou dnes uloženy a chráněny v Zemském archivu v Opavě (pobočka Olomouc) a ve Vědecké knihovně v Olomouci.",
    description_en: "Foremost Moravian center of ecclesiastical administration. Manuscripts of the Metropolitan Chapter of St. Wenceslas are conserved today in the Land Archive in Opava (Olomouc branch) and the Research Library in Olomouc.",
    lat: 49.5938,
    lng: 17.2509,
    zoom: 11,
    x: 64,
    y: 40,
    icon: "⛪",
    matchKeywords: ["olomouc", "moravia", "opava", "zemský archiv", "zemsky archiv", "metropolitní kapitula", "metropolitni kapitula", "vědecká knihovna v olomouci", "vedecka knihovna v olomouci", "vkol"],
  },
  {
    id: "vyssi-brod",
    name: "Vyšší Brod",
    name_en: "Vyšší Brod (Hohenfurth)",
    region: "Cisterciácký klášter v jižních Čechách",
    region_en: "Cistercian Abbey in Southern Bohemia",
    country: "Česká republika",
    country_en: "Czech Republic",
    modernRepository: "Knihovna cisterciáckého opatství Vyšší Brod",
    modernRepository_en: "Library of the Cistercian Abbey Vyšší Brod",
    description: "Monumentální cisterciácká klášterní knihovna založená roku 1259 Vokem z Rožmberka. Rukopisy a iluminované kodexy jsou dodnes uloženy přímo v autentických prostorách vyšebrodského kláštera.",
    description_en: "Monumental Cistercian monastic library founded in 1259 by Vok of Rosenberg. Manuscripts and illuminated codices are preserved to this day within the authentic walls of the abbey.",
    lat: 48.6206,
    lng: 14.3075,
    zoom: 12,
    x: 45,
    y: 53,
    icon: "📜",
    matchKeywords: ["vyšší brod", "vyssi brod", "hohenfurth", "rožmberk", "rozmberk", "cisterciácké opatství vyšší brod", "cisterciacke opatstvi vyssi brod", "opatství vyšší brod", "opatstvi vyssi brod"],
  },
  {
    id: "brno",
    name: "Brno",
    name_en: "Brno (Brünn)",
    region: "Moravské zemské město",
    region_en: "Moravian Provincial Capital",
    country: "Česká republika",
    country_en: "Czech Republic",
    modernRepository: "Moravská zemská knihovna v Brně (MZK), Knihovna Augustiniánů na Starém Brně",
    modernRepository_en: "Moravian Library in Brno (MZK), Augustinian Library in Old Brno",
    description: "Centrum moravských zemských sněmů a soudů. Bohatá sbírka rukopisů a starých tisků z augustiniánského kláštera a minoritů je dnes badatelům přístupná v Moravské zemské knihovně.",
    description_en: "Center of the Moravian provincial assemblies and courts. A rich collection of manuscripts from the Augustinian abbey and Minorite friars is accessible in the Moravian Library.",
    lat: 49.1951,
    lng: 16.6068,
    zoom: 11,
    x: 58,
    y: 45,
    icon: "⚖️",
    matchKeywords: ["brno", "brünn", "moravská zemská", "mzk", "augustiniánů na st. brně", "augustinianu na st. brne", "st. brně", "st. brne", "staré brno", "stare brno", "starém brně", "starem brne", "starobrněnsk", "minorité brno", "minorite brno", "minorité", "minorite"],
  },
  {
    id: "rajhrad",
    name: "Rajhrad",
    name_en: "Rajhrad",
    region: "Benediktinské opatství",
    region_en: "Benedictine Abbey",
    country: "Česká republika",
    country_en: "Czech Republic",
    modernRepository: "Památník písemnictví na Moravě (Knihovna benediktinského opatství v Rajhradě)",
    modernRepository_en: "Monument of Literature in Moravia (Rajhrad Benedictine Abbey Library)",
    description: "Nejstarší mužský klášter na Moravě (založen roku 1045/1048 jako břevnovské proboštství, od roku 1813 samostatné opatství). Rozsáhlá historická knihovna benediktinů se vzácnými biblickými kodexy je dnes spravována Památníkem písemnictví na Moravě.",
    description_en: "The oldest male monastery in Moravia (founded 1045/1048 as a priory of Břevnov and elevated to an independent abbey in 1813). Its extensive historical Benedictine library is administered by the Monument of Literature in Moravia.",
    lat: 49.0883,
    lng: 16.5983,
    zoom: 12,
    x: 60,
    y: 48,
    icon: "🏛️",
    matchKeywords: ["rajhrad", "raygern", "památník písemnictví", "pamatnik pisemnictvi", "benediktinské opatství rajhrad", "benediktinske opatstvi rajhrad", "rajhradě", "rajhrade"],
  },
  {
    id: "trebon",
    name: "Třeboň",
    name_en: "Třeboň (Wittingau)",
    region: "Augustiniánský klášter a rožmberský archiv",
    region_en: "Augustinian Monastery & Rosenberg Archives",
    country: "Česká republika",
    country_en: "Czech Republic",
    modernRepository: "Státní oblastní archiv v Třeboni",
    modernRepository_en: "State Regional Archive in Třeboň",
    description: "Významné centrum středověkého klášterního a rožmberského písemnictví. Rukopisy a archiválie jsou uloženy v třeboňském archivu.",
    description_en: "Renowned medieval center of monastic and Rosenberg scribal culture. Manuscripts and diplomatic archives are preserved at the State Regional Archive in Třeboň.",
    lat: 49.0036,
    lng: 14.7707,
    zoom: 12,
    x: 48,
    y: 50,
    icon: "🏰",
    matchKeywords: ["třeboň", "trebon", "wittingau"],
  },
  {
    id: "fulstejn",
    name: "Fulštejn (Bohušov)",
    name_en: "Fulštejn (Bohušov)",
    region: "Osoblažsko, Slezsko",
    region_en: "Osoblaha Region, Silesia",
    country: "Česká republika",
    country_en: "Czech Republic",
    modernRepository: "Zemský archiv v Opavě / Biskupský lenní archiv",
    modernRepository_en: "Land Archive in Opava / Episcopal Fief Archive",
    description: "Sídlo biskupského lenního rodu Supů z Fulštejna. Hradní kaple a písařské záznamy jsou spjaty s olomouckým biskupstvím a archivovány v Opavě.",
    description_en: "Seat of the episcopal vassal family Sup of Fulštejn. Castle chapel records and scribal documents are linked to the Bishopric of Olomouc and archived in Opava.",
    lat: 50.2762,
    lng: 17.7169,
    zoom: 12,
    x: 67,
    y: 33,
    icon: "🛡️",
    matchKeywords: ["fulštejn", "fulstein", "osoblaha", "bohušov", "šenov", "senov", "nový jičín", "novy jicin"],
  },
  {
    id: "litomerice",
    name: "Litoměřice",
    name_en: "Litoměřice (Leitmeritz)",
    region: "Severní Čechy",
    region_en: "Northern Bohemia",
    country: "Česká republika",
    country_en: "Czech Republic",
    modernRepository: "Státní oblastní archiv v Litoměřicích / Katedrální kapitula",
    modernRepository_en: "State Regional Archive in Litoměřice / Cathedral Chapter",
    description: "Kolegiátní kapitula sv. Štěpána a významné královské město na Labi. Působiště probošta Benedikta z Valdštejna.",
    description_en: "Collegiate Chapter of St. Stephen and an important royal town on the Elbe. Sphere of activity of Provost Benedict of Wallenstein.",
    lat: 50.5335,
    lng: 14.1318,
    zoom: 12,
    x: 46,
    y: 30,
    icon: "📖",
    matchKeywords: ["litoměřice", "litomerice", "litho", "leitmeritz"],
  },
  {
    id: "krakow",
    name: "Krakov",
    name_en: "Kraków (Cracow)",
    region: "Malopolsko",
    region_en: "Lesser Poland",
    country: "Polsko",
    country_en: "Poland",
    modernRepository: "Biblioteka Jagiellońska, Uniwersytet Jagielloński w Krakowie",
    modernRepository_en: "Jagiellonian Library, Jagiellonian University in Kraków",
    description: "Sídlo Jagellonské univerzity s úzkými vazbami na pražské mistry a studenty. Středověké rukopisy jsou uchovány ve fondech slavné Jagellonské knihovny v Krakově.",
    description_en: "Seat of the Jagiellonian University with intimate ties to Prague masters and students. Medieval manuscripts are held in the celebrated Jagiellonian Library in Kraków.",
    lat: 50.0510,
    lng: 19.9450,
    zoom: 11,
    x: 78,
    y: 31,
    icon: "🏰",
    matchKeywords: ["kazimierz", "krakow", "kraków", "cracov", "polon", "jagiellon"],
  },
  {
    id: "wroclaw",
    name: "Vratislav (Wrocław)",
    name_en: "Wrocław (Breslau)",
    region: "Dolní Slezsko",
    region_en: "Lower Silesia",
    country: "Polsko",
    country_en: "Poland",
    modernRepository: "Biblioteka Uniwersytecka we Wrocławiu",
    modernRepository_en: "Wrocław University Library",
    description: "Klíčové obchodní a církevní centrum Koruny české. Bohaté sbírky gotických kodexů z klášterů a kapitol jsou dnes chráněny ve Vratislavské univerzitní knihovně.",
    description_en: "Key commercial and ecclesiastical center of the Crown of Bohemia. Rich collections of Gothic codices from monasteries and chapters are protected today in the Wrocław University Library.",
    lat: 51.1079,
    lng: 17.0385,
    zoom: 11,
    x: 62,
    y: 28,
    icon: "🕊️",
    matchKeywords: ["wrocław", "wroclaw", "breslau", "vratislav"],
  },
  {
    id: "zittau",
    name: "Žitava (Zittau)",
    name_en: "Zittau",
    region: "Sasko (Horní Lužice)",
    region_en: "Saxony (Upper Lusatia)",
    country: "Německo",
    country_en: "Germany",
    modernRepository: "Christian-Weise-Bibliothek Zittau",
    modernRepository_en: "Christian-Weise-Bibliothek Zittau",
    description: "Město Horní Lužice s historickými svazky k české koruně. Vzácné městské a církevní rukopisy jsou uloženy v Christian-Weise-Bibliothek v Žitavě.",
    description_en: "Upper Lusatian city with deep historical ties to the Bohemian Crown. Rare municipal and ecclesiastical manuscripts are preserved at the Christian-Weise-Bibliothek in Zittau.",
    lat: 50.8967,
    lng: 14.8061,
    zoom: 12,
    x: 50,
    y: 26,
    icon: "🛡️",
    matchKeywords: ["zittau", "žitava", "zitava", "lusatia", "christian-weise", "oybin"],
  },
  {
    id: "leipzig",
    name: "Lipsko (Leipzig)",
    name_en: "Leipzig",
    region: "Sasko",
    region_en: "Saxony",
    country: "Německo",
    country_en: "Germany",
    modernRepository: "Universitätsbibliothek Leipzig",
    modernRepository_en: "Leipzig University Library",
    description: "Významné německé univerzitní město se silnými bohemikálními vazbami po odchodu pražských mistrů (1409). Bohaté fondy středověkých kodexů chová Lipská univerzitní knihovna.",
    description_en: "Major Saxon university city with profound Bohemian connections following the departure of Prague scholars in 1409. Manuscripts are conserved at Leipzig University Library.",
    lat: 51.3397,
    lng: 12.3731,
    zoom: 11,
    x: 41,
    y: 24,
    icon: "📖",
    matchKeywords: ["leipzig", "lipsk", "lipsko"],
  },
  {
    id: "nurnberg",
    name: "Norimberk (Nürnberg)",
    name_en: "Nuremberg",
    region: "Franky / Bavorsko",
    region_en: "Franconia / Bavaria",
    country: "Německo",
    country_en: "Germany",
    modernRepository: "Stadtbibliothek Nürnberg",
    modernRepository_en: "Nuremberg City Library",
    description: "Svobodné říšské město, křižovatka obchodu, humanismu a knižní kultury mezi Prahou a západní Evropou. Rukopisy a kolofony uchovává Stadtbibliothek Nürnberg.",
    description_en: "Imperial free city and cultural crossroads linking Prague to Western Europe. Medieval codices and early prints are held in the Nuremberg City Library.",
    lat: 49.4521,
    lng: 11.0767,
    zoom: 11,
    x: 39,
    y: 38,
    icon: "🏰",
    matchKeywords: ["nürnberg", "nurnberg", "norimberk", "leutershausen"],
  },
  {
    id: "erfurt",
    name: "Erfurt",
    name_en: "Erfurt",
    region: "Durynsko",
    region_en: "Thuringia",
    country: "Německo",
    country_en: "Germany",
    modernRepository: "Universitäts- und Forschungsbibliothek Erfurt / Bibliotheca Amploniana",
    modernRepository_en: "Erfurt Research Library / Bibliotheca Amploniana",
    description: "Slavné durynské univerzitní město a domov mimořádné středověké knihovny Amploniana s desítkami vědeckých a filosofických kodexů.",
    description_en: "Celebrated Thuringian university city and home of the Bibliotheca Amploniana, a priceless surviving collection of medieval scientific and philosophical codices.",
    lat: 50.9787,
    lng: 11.0328,
    zoom: 11,
    x: 37,
    y: 30,
    icon: "📜",
    matchKeywords: ["erfurt", "erford"],
  },
  {
    id: "konstanz",
    name: "Kostnice",
    name_en: "Constance (Konstanz)",
    region: "Bádensko-Württembersko",
    region_en: "Baden-Württemberg",
    country: "Německo",
    country_en: "Germany",
    modernRepository: "Stadtarchiv Konstanz, Badische Landesbibliothek Karlsruhe",
    modernRepository_en: "City Archive of Constance, Baden State Library in Karlsruhe",
    description: "Místo konání Kostnického koncilu (1414–1418). Zdejší koncilní opisy a dokumenty jsou uloženy v městském archivu v Kostnici a v Karlsruhe.",
    description_en: "Site of the Council of Constance (1414–1418). Conciliar copies and scribal documents are housed in the Constance City Archive and the Baden State Library.",
    lat: 47.6634,
    lng: 9.1757,
    zoom: 11,
    x: 31,
    y: 54,
    icon: "🕯️",
    matchKeywords: ["konstanz", "kostnice"],
  },
  {
    id: "viden",
    name: "Vídeň (Wien)",
    name_en: "Vienna (Wien)",
    region: "Dolní Rakousy",
    region_en: "Lower Austria",
    country: "Rakousko",
    country_en: "Austria",
    modernRepository: "Österreichische Nationalbibliothek (ÖNB), Vídeň",
    modernRepository_en: "Austrian National Library (ÖNB), Vienna",
    description: "Císařské sídlo a univerzitní centrum na Dunaji. Středověké rukopisy středoevropského okruhu jsou uchovány v Rakouské národní knihovně ve Vídni.",
    description_en: "Imperial capital and academic center on the Danube. Central European medieval manuscripts are conserved in the Austrian National Library.",
    lat: 48.2082,
    lng: 16.3738,
    zoom: 11,
    x: 56,
    y: 58,
    icon: "🦅",
    matchKeywords: ["wien", "vienna", "vídeň", "viden", "österreichische", "österreichische nationalbibliothek", "vídni", "vidni", "waldhausen"],
  },
  {
    id: "melk",
    name: "Melk",
    name_en: "Melk Abbey",
    region: "Dolní Rakousy",
    region_en: "Lower Austria",
    country: "Rakousko",
    country_en: "Austria",
    modernRepository: "Stiftsbibliothek Melk",
    modernRepository_en: "Melk Abbey Library",
    description: "Proslulé benediktinské opatství nad Dunajem, centrum melcké klášterní reformy 15. století s mimořádně zachovanou středověkou knihovnou.",
    description_en: "Famed Benedictine abbey perched above the Danube, the beacon of the 15th-century Melk monastic reform with a magnificent preserved medieval library.",
    lat: 48.2281,
    lng: 15.3328,
    zoom: 12,
    x: 53,
    y: 56,
    icon: "⛪",
    matchKeywords: ["melk", "stiftsbibliothek melk"],
  },
  {
    id: "esztergom",
    name: "Ostřihom (Esztergom)",
    name_en: "Esztergom",
    region: "Komárom-Esztergom",
    region_en: "Komárom-Esztergom",
    country: "Maďarsko",
    country_en: "Hungary",
    modernRepository: "Főszékesegyházi Könyvtár (Katedrální knihovna v Ostřihomi)",
    modernRepository_en: "Cathedral Library of Esztergom (Főszékesegyházi Könyvtár)",
    description: "Centrum uherské církve na Dunaji. Liturgické a teologické kodexy jsou uchovány v historické katedrální knihovně v Ostřihomi.",
    description_en: "Primatial seat of the Hungarian Church on the Danube. Liturgical and theological codices are conserved in the historic Cathedral Library of Esztergom.",
    lat: 47.7855,
    lng: 18.7402,
    zoom: 11,
    x: 72,
    y: 56,
    icon: "🕊️",
    matchKeywords: ["esztergom", "oradea", "varadin", "hungar", "ostřihom", "uhry"],
  },
  {
    id: "bologna",
    name: "Bologna",
    name_en: "Bologna",
    region: "Emilia-Romagna",
    region_en: "Emilia-Romagna",
    country: "Itálie",
    country_en: "Italy",
    modernRepository: "Biblioteca Universitaria di Bologna (BUB)",
    modernRepository_en: "Bologna University Library (BUB)",
    description: "Sídlo nejstarší evropské univerzity. Právnické a teologické kodexy (včetně zápisů českého písaře Benedikta z Valdštejna) jsou uloženy v Boloňské univerzitní knihovně.",
    description_en: "Seat of Europe's oldest university. Legal and theological codices (including manuscripts copied by the Bohemian scribe Benedict of Wallenstein) are preserved in the Bologna University Library.",
    lat: 44.4949,
    lng: 11.3426,
    zoom: 11,
    x: 42,
    y: 80,
    icon: "🎓",
    matchKeywords: ["bologna", "bononia"],
  },
  {
    id: "firenze",
    name: "Florencie (Firenze)",
    name_en: "Florence (Firenze)",
    region: "Toskánsko",
    region_en: "Tuscany",
    country: "Itálie",
    country_en: "Italy",
    modernRepository: "Biblioteca Medicea Laurenziana, Florencie",
    modernRepository_en: "Laurentian Library (Biblioteca Medicea Laurenziana), Florence",
    description: "Kolébka renesančního humanismu a knižního umění. Vzácné iluminované kodexy jsou chráněny v proslulé medicejské knihovně Laurenziana.",
    description_en: "Cradle of Renaissance humanism and book arts. Priceless illuminated codices are preserved in the famed Laurentian Library.",
    lat: 43.7696,
    lng: 11.2558,
    zoom: 11,
    x: 43,
    y: 84,
    icon: "⚜️",
    matchKeywords: ["firenze", "florentie", "florence", "florenti", "florentia", "laurenziana"],
  },
  {
    id: "kutna-hora",
    name: "Kutná Hora",
    name_en: "Kutná Hora (Kuttenberg)",
    region: "Královské horní město a cisterciácký klášter Sedlec",
    region_en: "Royal Mining Town & Cistercian Abbey Sedlec",
    country: "Česká republika",
    country_en: "Czech Republic",
    modernRepository: "Státní okresní archiv Kutná Hora, České muzeum stříbra",
    modernRepository_en: "State District Archive Kutná Hora, Czech Silver Museum",
    description: "Stříbrná pokladnice Koruny české a centrum gotické knižní kultury. V blízkém sedleckém cisterciáckém klášteře a v městských chrámech vznikaly velkolepé iluminované kodexy a graduály.",
    description_en: "The silver treasury of the Bohemian Crown and a thriving center of Gothic book culture. Grand illuminated codices and graduals were created in the nearby Sedlec Abbey and city churches.",
    lat: 49.9484,
    lng: 15.2681,
    zoom: 12,
    x: 52,
    y: 39,
    icon: "⛏️",
    matchKeywords: ["kutná hora", "kutna hora", "cuthna", "kuttenberg", "sedlec", "sedleci", "kuttenb", "kutn"],
  },
  {
    id: "krumlov",
    name: "Český Krumlov",
    name_en: "Český Krumlov (Krummau)",
    region: "Rožmberská rezidence a zámecká knihovna",
    region_en: "Rosenberg Residence & Castle Library",
    country: "Česká republika",
    country_en: "Czech Republic",
    modernRepository: "Státní oblastní archiv v Třeboni – oddělení Český Krumlov (Zámecká knihovna)",
    modernRepository_en: "State Regional Archive in Třeboň – Český Krumlov Branch (Castle Library)",
    description: "Hlavní sídlo rožmberského vladařství. V hradním skriptoriu a zámecké knihovně vznikala a byla shromažďována špičková díla dvorské literatury, práva a biblických textů.",
    description_en: "Primary residence of the Lords of Rosenberg. Courtly literature, legal codices, and biblical texts were copied and preserved in the castle scriptorium and renowned library.",
    lat: 48.8127,
    lng: 14.3175,
    zoom: 12,
    x: 46,
    y: 52,
    icon: "🌹",
    matchKeywords: ["český krumlov", "cesky krumlov", "krumlov", "krummau", "crumlov", "crumlaw"],
  },
  {
    id: "plzen",
    name: "Plzeň",
    name_en: "Pilsen (Plzeň)",
    region: "Západní Čechy",
    region_en: "Western Bohemia",
    country: "Česká republika",
    country_en: "Czech Republic",
    modernRepository: "Archiv města Plzně, Studijní a vědecká knihovna Plzeňského kraje",
    modernRepository_en: "Plzeň City Archives, Research Library of Plzeň Region",
    description: "Klíčové západočeské město a kolébka českého knihtisku (Kronika trojánská, cca 1468/1476). Dochovala se zde řada městských a františkánských rukopisů.",
    description_en: "Key West Bohemian stronghold and cradle of Bohemian printing (Trojan Chronicle, ca 1468/1476). Notable municipal and Franciscan manuscript collections survive here.",
    lat: 49.7475,
    lng: 13.3776,
    zoom: 12,
    x: 42,
    y: 40,
    icon: "🛡️",
    matchKeywords: ["plzeň", "plzen", "pilsen", "pilsn", "plsna", "pilsensis"],
  },
  {
    id: "tepla",
    name: "Klášter Teplá",
    name_en: "Teplá Abbey (Tepl)",
    region: "Premonstrátská kanonie v západních Čechách",
    region_en: "Premonstratensian Abbey in Western Bohemia",
    country: "Česká republika",
    country_en: "Czech Republic",
    modernRepository: "Knihovna kanonie premonstrátů v Teplé (Národní knihovna ČR)",
    modernRepository_en: "Teplá Abbey Library (National Library of the Czech Republic)",
    description: "Jedna z nejrozsáhlejších historických klášterních knihoven v českých zemích evidující přes 800 rukopisů a zlomků (včetně desítek středověkých kodexů jako Codex Teplensis či Poenitentionale z 9. století), dnes převážně deponovaných v Národní knihovně ČR.",
    description_en: "One of the largest historic monastic libraries in the Czech lands, cataloging over 800 manuscripts and fragments (including dozens of medieval codices such as the Codex Teplensis and a 9th-century Poenitentionale), mostly preserved today in the National Library of the Czech Republic.",
    lat: 49.9664,
    lng: 12.8722,
    zoom: 12,
    x: 39,
    y: 38,
    icon: "⛪",
    matchKeywords: ["teplá", "tepla", "tepl", "teplensis"],
  },
  {
    id: "kromeriz",
    name: "Kroměříž",
    name_en: "Kroměříž (Kremsier)",
    region: "Arcibiskupský zámek a kapitula",
    region_en: "Archbishop's Chateau & Chapter",
    country: "Česká republika",
    country_en: "Czech Republic",
    modernRepository: "Arcibiskupský zámek v Kroměříži – Zámecká knihovna",
    modernRepository_en: "Kroměříž Archbishop's Palace – Chateau Library",
    description: "Letní sídlo olomouckých biskupů a arcibiskupů s monumentální historickou knihovnou a cennými hudebními a liturgickými kodexy.",
    description_en: "Summer residence of the Olomouc bishops and archbishops boasting a monumental historical library with precious liturgical and musical manuscripts.",
    lat: 49.2985,
    lng: 17.3931,
    zoom: 12,
    x: 65,
    y: 44,
    icon: "🏛️",
    matchKeywords: ["kroměříž", "kromeriz", "kremsier", "cremsir", "cremsier"],
  },
  {
    id: "cheb",
    name: "Cheb",
    name_en: "Cheb (Eger)",
    region: "Chebsko (Egerland)",
    region_en: "Egerland",
    country: "Česká republika",
    country_en: "Czech Republic",
    modernRepository: "Státní okresní archiv Cheb",
    modernRepository_en: "State District Archive Cheb",
    description: "Historické říšské a české pohraniční město s bohatým městským archivem, františkánskou a křížovnickou písemnou kulturou.",
    description_en: "Historic imperial and Bohemian border city with a rich municipal archive, Franciscan, and Crutched Friars scribal culture.",
    lat: 50.0796,
    lng: 12.3739,
    zoom: 12,
    x: 37,
    y: 36,
    icon: "🏰",
    matchKeywords: ["cheb", "eger", "egrensis", "egram"],
  },
  {
    id: "hradec-kralove",
    name: "Hradec Králové",
    name_en: "Hradec Králové (Königgrätz)",
    region: "Východní Čechy, věnné město královen",
    region_en: "Eastern Bohemia, Dowry Town of Queens",
    country: "Česká republika",
    country_en: "Czech Republic",
    modernRepository: "Muzeum východních Čech, Státní okresní archiv Hradec Králové",
    modernRepository_en: "Museum of Eastern Bohemia, State District Archive Hradec Králové",
    description: "Centrum východočeské městské i husitské vzdělanosti. Místo vzniku proslulého Franusova kancionálu (1505) i starších latinských kodexů.",
    description_en: "Hub of East Bohemian municipal and Utraquist scribal culture. Famous as the provenance of the monumental Franus Cantional (1505) and medieval codices.",
    lat: 50.2092,
    lng: 15.8328,
    zoom: 12,
    x: 56,
    y: 34,
    icon: "👑",
    matchKeywords: ["hradec králové", "hradec kralove", "königgrätz", "koniggratz", "grecz", "gretz", "franus"],
  },
  {
    id: "broumov",
    name: "Broumov",
    name_en: "Broumov (Braunau)",
    region: "Benediktinské opatství sv. Vojtěcha",
    region_en: "Benedictine Abbey of St. Adalbert",
    country: "Česká republika",
    country_en: "Czech Republic",
    modernRepository: "Klášterní knihovna v Broumově (spravována Národní knihovnou ČR)",
    modernRepository_en: "Broumov Monastic Library (managed by National Library of the CR)",
    description: "Klášter, kam břevnovští benediktini v době husitských válek přenesli své nejcennější rukopisy. Unikátně dochovaný klášterní knižní fond.",
    description_en: "The refuge where Břevnov Benedictines evacuated their most precious codices during the Hussite wars. Uniquely preserved monastic book collection.",
    lat: 50.5856,
    lng: 16.3328,
    zoom: 12,
    x: 59,
    y: 28,
    icon: "📖",
    matchKeywords: ["broumov", "braunau", "broumovsk"],
  },
  {
    id: "zlata-koruna",
    name: "Zlatá Koruna",
    name_en: "Zlatá Koruna (Goldenkrone)",
    region: "Cisterciácký klášter Svatá Koruna",
    region_en: "Cistercian Abbey Sancta Corona",
    country: "Česká republika",
    country_en: "Czech Republic",
    modernRepository: "Národní knihovna ČR, Státní oblastní archiv v Třeboni",
    modernRepository_en: "National Library of the Czech Republic, State Regional Archive in Třeboň",
    description: "Klášter založený králem Přemyslem Otakarem II. roku 1263. Zdejší kodexy s trnovou relikvií patří k pokladům jihočeské cisterciácké knižní tvorby.",
    description_en: "Abbey founded by King Ottokar II of Bohemia in 1263. Codices connected to the holy thorn relic represent pinnacles of South Bohemian Cistercian book craft.",
    lat: 48.8553,
    lng: 14.3711,
    zoom: 12,
    x: 47,
    y: 51,
    icon: "👑",
    matchKeywords: ["zlatá koruna", "zlata koruna", "sancta corona", "goldenkrone"],
  },
  {
    id: "osek",
    name: "Osek",
    name_en: "Osek Abbey (Ossegg)",
    region: "Cisterciácký klášter v Podkrušnohoří",
    region_en: "Cistercian Abbey at the Ore Mountains",
    country: "Česká republika",
    country_en: "Czech Republic",
    modernRepository: "Národní knihovna ČR, Klášterní knihovna Osek",
    modernRepository_en: "National Library of the Czech Republic, Osek Monastic Library",
    description: "Severočeský cisterciácký klášter založený na sklonku 12. století rodem Hrabišiců. Uchoval bohatý fond teologických a liturgických rukopisů.",
    description_en: "North Bohemian Cistercian abbey founded at the end of the 12th century. Preserved a rich collection of medieval theological and liturgical codices.",
    lat: 50.6219,
    lng: 13.6931,
    zoom: 12,
    x: 44,
    y: 29,
    icon: "⛪",
    matchKeywords: ["osek", "ossegg", "ossecensis"],
  },
  {
    id: "basel",
    name: "Basilej (Basel)",
    name_en: "Basel",
    region: "Místo Basilejského koncilu",
    region_en: "Site of the Council of Basel",
    country: "Švýcarsko",
    country_en: "Switzerland",
    modernRepository: "Universitätsbibliothek Basel",
    modernRepository_en: "Basel University Library",
    description: "Dějiště slavného Basilejského koncilu (1431–1449), kam putovala česká husitská poselstva. Vznikly zde diplomatické zápisy, traktáty i opisy kodexů.",
    description_en: "Site of the celebrated Council of Basel (1431–1449), attended by Bohemian Hussite delegations. Conciliar decrees, tracts, and copied codices are held here.",
    lat: 47.5596,
    lng: 7.5886,
    zoom: 11,
    x: 27,
    y: 55,
    icon: "🕊️",
    matchKeywords: ["basel", "basilej", "basilea", "basiliensis", "concilium basiliense"],
  },
  {
    id: "paris",
    name: "Paříž (Paris)",
    name_en: "Paris",
    region: "Sorbonna a pařížská univerzita",
    region_en: "Sorbonne & University of Paris",
    country: "Francie",
    country_en: "France",
    modernRepository: "Bibliothèque nationale de France (BnF), Paříž",
    modernRepository_en: "National Library of France (BnF), Paris",
    description: "Intelektuální metropole středověké Evropy, model pro založení Univerzity Karlovy. Čeští studenti a mistři zde opisovali filosofické a teologické spisy.",
    description_en: "The intellectual capital of medieval Europe and blueprint for Charles University in Prague. Bohemian masters and students copied philosophical and theological treatises here.",
    lat: 48.8566,
    lng: 2.3522,
    zoom: 11,
    x: 12,
    y: 47,
    icon: "⚜️",
    matchKeywords: ["paris", "paříž", "pariz", "sorbonne", "parisiensis", "parisius", "bnf", "gallia"],
  },
  {
    id: "roma",
    name: "Řím (Roma)",
    name_en: "Rome (Roma)",
    region: "Vatikán a kurie",
    region_en: "Vatican & Papal Curia",
    country: "Itálie",
    country_en: "Italy",
    modernRepository: "Biblioteca Apostolica Vaticana (BAV), Řím",
    modernRepository_en: "Vatican Apostolic Library (BAV), Rome",
    description: "Sídlo papežské kurie a Vatikánské apoštolské knihovny. Dochovaly se zde listiny, bohemikální kodexy a papežské buly zásadního významu pro české dějiny.",
    description_en: "Seat of the Papal Curia and Vatican Apostolic Library. Preserves charters, Bohemica codices, and papal bulls of paramount importance for Bohemian history.",
    lat: 41.9028,
    lng: 12.4964,
    zoom: 11,
    x: 44,
    y: 89,
    icon: "🏛️",
    matchKeywords: ["roma", "řím", "rim", "rome", "vatican", "vaticana", "bav", "apostolica", "curia"],
  },
  {
    id: "mikulov",
    name: "Mikulov",
    name_en: "Mikulov (Nikolsburg)",
    region: "Zámecká knihovna Dietrichsteinů",
    region_en: "Dietrichstein Castle Library",
    country: "Česká republika",
    country_en: "Czech Republic",
    modernRepository: "Moravská zemská knihovna v Brně (deponát Zámecké knihovny Dietrichsteinů)",
    modernRepository_en: "Moravian Library in Brno (Dietrichstein Castle Library collection)",
    description: "Slavná zámecká knihovna na mikulovském zámku: původní sbírku kardinála Františka z Dietrichsteina roku 1645 odvleklo švédské vojsko, obnovená rodová knihovna pak byla rozprodána v aukcích 1933–1934. Státem vykoupená bohemika a cenné středověké rukopisy jsou dnes uloženy v MZK v Brně.",
    description_en: "Celebrated castle library of Mikulov: Cardinal Franz von Dietrichstein's original Renaissance library was looted by Sweden in 1645, and the later rebuilt Dietrichstein collection was auctioned in 1933–1934; key Bohemica and medieval manuscripts rescued by the state reside today in the Moravian Library in Brno (MZK).",
    lat: 48.8056,
    lng: 16.6378,
    zoom: 12,
    x: 60,
    y: 50,
    icon: "🏰",
    matchKeywords: ["mikulov", "nikolsburg", "dietrichstein", "dietrichsteinu"],
  },
  {
    id: "kynzvart",
    name: "Zámek Kynžvart",
    name_en: "Kynžvart Castle (Königswart)",
    region: "Zámecká knihovna kancléře Metternicha",
    region_en: "Chancellor Metternich's Castle Library",
    country: "Česká republika",
    country_en: "Czech Republic",
    modernRepository: "Zámecká knihovna Kynžvart (Národní památkový ústav)",
    modernRepository_en: "Kynžvart Castle Library (National Heritage Institute)",
    description: "Mimořádně cenná zámecká knihovna knížete Metternicha v západních Čechách. Uchovává vzácné středověké rukopisy z klášterních fondů včetně kodexu 25 C 5 s kolofonem písaře Ruadkera.",
    description_en: "Exceptionally valuable castle library of Prince Metternich in Western Bohemia. Houses rare medieval codices from monastic collections, including codex 25 C 5 signed by scribe Ruadker.",
    lat: 50.0051,
    lng: 12.6053,
    zoom: 12,
    x: 38,
    y: 37,
    icon: "🏛️",
    matchKeywords: ["kynžvart", "kynzvart", "königswart", "koenigswart"],
  },
  {
    id: "melnik",
    name: "Mělník",
    name_en: "Mělník",
    region: "Městská partikulární škola a kapitula",
    region_en: "Municipal School & Chapter",
    country: "Česká republika",
    country_en: "Czech Republic",
    modernRepository: "Zámecká knihovna Dietrichsteinů / Moravská zemská knihovna",
    modernRepository_en: "Dietrichstein Castle Library / Moravian Library",
    description: "Věnné město českých královen na soutoku Labe a Vltavy. Zdejší městská partikulární škola u sv. Petra a Pavla byla proslulým centrem latinské vzdělanosti a opisování kodexů žáky a bakaláři.",
    description_en: "Dowry town of Bohemian queens at the confluence of the Elbe and Vltava rivers. Its municipal Latin school was a renowned scribal hub where pupils and bachelors copied liturgical and grammatical codices.",
    lat: 50.3506,
    lng: 14.4744,
    zoom: 12,
    x: 48,
    y: 33,
    icon: "🍇",
    matchKeywords: ["mělník", "melnik", "melnicen", "melnicensi", "mělnické škole", "melnicke skole"],
  },
  {
    id: "caslav",
    name: "Čáslav",
    name_en: "Čáslav",
    region: "Královské město a děkanství",
    region_en: "Royal Town & Deanery",
    country: "Česká republika",
    country_en: "Czech Republic",
    modernRepository: "Zámecká knihovna Dietrichsteinů / Moravská zemská knihovna",
    modernRepository_en: "Dietrichstein Castle Library / Moravian Library",
    description: "Královské město ve východních Čechách, dějiště slavného Čáslavského sněmu (1421). Místo sepsání traktátů a kodexů českých písařů.",
    description_en: "Bohemian royal town, venue of the famous Diet of Čáslav (1421). Provenance of theological treatises and codices inscribed by Bohemian scribes.",
    lat: 49.9114,
    lng: 15.3900,
    zoom: 12,
    x: 53,
    y: 39,
    icon: "⚔️",
    matchKeywords: ["čáslav", "caslav"],
  },
  {
    id: "ostrov",
    name: "Ostrov nad Ohří",
    name_en: "Ostrov (Schlackenwerth)",
    region: "Podkrušnohoří",
    region_en: "Ore Mountain Foothills",
    country: "Česká republika",
    country_en: "Czech Republic",
    modernRepository: "Knihovna cisterciáckého opatství Vyšší Brod",
    modernRepository_en: "Library of the Cistercian Abbey Vyšší Brod",
    description: "Historické krušnohorské město, působiště zručného písaře Vavřince ze Slackenwerdu (Laurentius de Slackenwerd), jehož bohatě iluminované kodexy jsou chráněny ve Vyšším Brodě.",
    description_en: "Historic town at the foot of the Ore Mountains, sphere of scribe Laurentius of Slackenwerd whose codices are preserved today at Vyšší Brod Abbey.",
    lat: 50.3044,
    lng: 12.9469,
    zoom: 12,
    x: 40,
    y: 32,
    icon: "📜",
    matchKeywords: ["ostrov nad ohří", "ostrov nad ohri", "slackenwerd", "slackenwerdu"],
  },
  {
    id: "straznice",
    name: "Strážnice",
    name_en: "Strážnice",
    region: "Páni z Kravař / Slovácko",
    region_en: "Lords of Kravaře / Moravian Slovakia",
    country: "Česká republika",
    country_en: "Czech Republic",
    modernRepository: "Zemský archiv v Opavě – pobočka Olomouc (Metropolitní kapitula)",
    modernRepository_en: "Opava Land Archive – Olomouc Branch (Metropolitan Chapter)",
    description: "Středověký hrad a rezidence pánů z Kravař na jižní Moravě. Hradní kaple a písařská dílna vytvořily teologické a právní kodexy pro moravskou šlechtu a církev.",
    description_en: "Medieval castle and residence of the Lords of Kravaře in southern Moravia. Its scriptorium and chapel produced theological codices for the Moravian nobility.",
    lat: 48.9011,
    lng: 17.3167,
    zoom: 12,
    x: 64,
    y: 47,
    icon: "🛡️",
    matchKeywords: ["strážnice", "straznice", "straznic", "castle straznice"],
  },
  {
    id: "bechyne",
    name: "Bechyně",
    name_en: "Bechyně",
    region: "Jihočeské panství a františkánský klášter",
    region_en: "South Bohemian Domain & Franciscan Friary",
    country: "Česká republika",
    country_en: "Czech Republic",
    modernRepository: "Národní knihovna České republiky, Praha",
    modernRepository_en: "National Library of the Czech Republic, Prague",
    description: "Gotický hrad a město nad Lužnicí spjaté s rodem Šternberků a františkánským klášterem. Zdejší kodexy a kolofony se vyznačují humornými a lidovými glosami.",
    description_en: "Gothic castle and town perched above the Lužnice river, home to Sternberg holdings and a Franciscan friary celebrated for its colophons with vivid scribal wit.",
    lat: 49.2958,
    lng: 14.4686,
    zoom: 12,
    x: 47,
    y: 47,
    icon: "🏰",
    matchKeywords: ["bechyně", "bechyne"],
  },
  {
    id: "stockholm",
    name: "Stockholm",
    name_en: "Stockholm",
    region: "Královská knihovna (Kungliga biblioteket)",
    region_en: "National Library of Sweden (Kungliga biblioteket)",
    country: "Švédsko",
    country_en: "Sweden",
    modernRepository: "Kungliga biblioteket : Sveriges nationalbibliotek, Stockholm",
    modernRepository_en: "National Library of Sweden (Kungliga biblioteket), Stockholm",
    description: "Švédská královská knihovna, která uchovává proslulou válečnou kořist z Prahy, Mikulova a Olomouce z roku 1648 (včetně rukopisů děl Jana Viklefa, Ďáblovy bible a Stříbrné bible).",
    description_en: "The National Library of Sweden, which preserves celebrated Bohemian manuscript war booty seized in 1648 from Prague, Mikulov, and Olomouc (including Wyclif treatises and the Codex Gigas).",
    lat: 59.3398,
    lng: 18.0718,
    zoom: 10,
    x: 67,
    y: 8,
    icon: "🇸🇪",
    matchKeywords: ["stockholm", "kungliga", "sverige", "sveriges", "sweden", "švédsko", "svedsko"],
  },
  {
    id: "pirna",
    name: "Pirna",
    name_en: "Pirna",
    region: "Sasko na Labi",
    region_en: "Saxony on the Elbe",
    country: "Německo",
    country_en: "Germany",
    modernRepository: "Národní knihovna České republiky, Praha",
    modernRepository_en: "National Library of the Czech Republic, Prague",
    description: "Historické saské město na Labi u česko-saské hranice. Důležitá zastávka na obchodní a univerzitní cestě z Prahy do Drážďan a Lipska.",
    description_en: "Historic Saxon town on the Elbe near the Bohemian border. Vital crossroads on the academic route linking Prague to Dresden and Leipzig.",
    lat: 50.9625,
    lng: 13.9403,
    zoom: 12,
    x: 46,
    y: 25,
    icon: "⛪",
    matchKeywords: ["pirna"],
  },
  {
    id: "magdeburg",
    name: "Magdeburg",
    name_en: "Magdeburg",
    region: "Arcibiskupství a metropole na Labi",
    region_en: "Archbishopric & Metropolis on the Elbe",
    country: "Německo",
    country_en: "Germany",
    modernRepository: "Národní knihovna České republiky, Praha",
    modernRepository_en: "National Library of the Czech Republic, Prague",
    description: "Významná středověká metropole na Labi s magdeburským městským právem, přejatým desítkami českých a moravských měst. Místo vzniku teologických a právních kodexů.",
    description_en: "Foremost medieval metropolis on the Elbe and source of Magdeburg law adopted across Bohemia and Moravia. Hub of theological and juridical manuscripts.",
    lat: 52.1205,
    lng: 11.6276,
    zoom: 11,
    x: 39,
    y: 19,
    icon: "🏰",
    matchKeywords: ["magdeburg"],
  },
  {
    id: "wilhering",
    name: "Klášter Wilhering",
    name_en: "Wilhering Abbey",
    region: "Horní Rakousy u Lince",
    region_en: "Upper Austria near Linz",
    country: "Rakousko",
    country_en: "Austria",
    modernRepository: "Zemský archiv v Opavě / Klášterní knihovna Wilhering",
    modernRepository_en: "Opava Land Archive / Wilhering Abbey Library",
    description: "Cisterciácké opatství na břehu Dunaje založené roku 1146 s přímými kontakty na vyšebrodský a moravský okruh rukopisů.",
    description_en: "Cistercian abbey on the Danube founded in 1146 with direct manuscript ties to Vyšší Brod and Moravia.",
    lat: 48.3239,
    lng: 14.1903,
    zoom: 12,
    x: 45,
    y: 57,
    icon: "⛪",
    matchKeywords: ["wilhering"],
  },
  {
    id: "waldhausen",
    name: "Klášter Waldhausen",
    name_en: "Waldhausen Monastery",
    region: "Horní Rakousy (Mühlviertel)",
    region_en: "Upper Austria (Mühlviertel)",
    country: "Rakousko",
    country_en: "Austria",
    modernRepository: "Zemský archiv v Opavě / Österreichische Nationalbibliothek",
    modernRepository_en: "Opava Land Archive / Austrian National Library",
    description: "Klášter augustiniánských kanovníků v Horních Rakousích založený roku 1147, odkud pochází i kodexy uložené v olomoucké kapitule.",
    description_en: "House of Augustinian Canons in Upper Austria founded in 1147, provenance of codices conserved in Olomouc.",
    lat: 48.2442,
    lng: 14.9486,
    zoom: 12,
    x: 49,
    y: 57,
    icon: "📜",
    matchKeywords: ["waldhausen"],
  },
  {
    id: "toulouse",
    name: "Toulouse",
    name_en: "Toulouse",
    region: "Okcitánie (jižní Francie)",
    region_en: "Occitania (Southern France)",
    country: "Francie",
    country_en: "France",
    modernRepository: "Zemský archiv v Opavě – pobočka Olomouc",
    modernRepository_en: "Opava Land Archive – Olomouc Branch",
    description: "Významné jihofrancouzské univerzitní centrum práva a teologie, odkud putovaly právnické i scholastické kodexy do střední Evropy.",
    description_en: "Major southern French university hub of canon law and theology whose codices traveled across Central Europe.",
    lat: 43.6047,
    lng: 1.4442,
    zoom: 11,
    x: 11,
    y: 79,
    icon: "⚜️",
    matchKeywords: ["toulouse"],
  },
  {
    id: "dolany",
    name: "Kartouza Dolany",
    name_en: "Dolany Charterhouse",
    region: "Olomoucko (Vallis Josaphat)",
    region_en: "Olomouc Region (Vallis Josaphat)",
    country: "Česká republika",
    country_en: "Czech Republic",
    modernRepository: "Zemský archiv v Opavě – pobočka Olomouc",
    modernRepository_en: "Opava Land Archive – Olomouc Branch",
    description: "Kartuziánský klášter Údolí Josafat založený koncem 14. století u Olomouce, po husitských válkách přenesený do Olomouce.",
    description_en: "Carthusian charterhouse (Vallis Josaphat) founded near Olomouc in the late 14th century, whose manuscripts moved to Olomouc.",
    lat: 49.6500,
    lng: 17.3240,
    zoom: 12,
    x: 56,
    y: 44,
    icon: "⛪",
    matchKeywords: ["dolany", "dolan", "vallis josaphat"],
  },
  {
    id: "trhove-sviny",
    name: "Trhové Sviny",
    name_en: "Trhové Sviny",
    region: "Jižní Čechy (Novohradsko)",
    region_en: "South Bohemia",
    country: "Česká republika",
    country_en: "Czech Republic",
    modernRepository: "Zemský archiv v Opavě / Jihočeské sbírky",
    modernRepository_en: "Opava Land Archive / South Bohemian Collections",
    description: "Jihočeské městečko doložené v pozdně středověkých písařských kolofonech.",
    description_en: "South Bohemian market town attested in late medieval scribal colophons.",
    lat: 48.8422,
    lng: 14.6392,
    zoom: 12,
    x: 47,
    y: 52,
    icon: "📜",
    matchKeywords: ["trhove sviny", "trhové sviny", "schweinitz"],
  },
  {
    id: "sankt-florian",
    name: "Klášter Sankt Florian",
    name_en: "St. Florian Abbey",
    region: "Horní Rakousy u Lince",
    region_en: "Upper Austria near Linz",
    country: "Rakousko",
    country_en: "Austria",
    modernRepository: "Zemský archiv v Opavě / Stiftsbibliothek St. Florian",
    modernRepository_en: "Opava Land Archive / St. Florian Abbey Library",
    description: "Proslulá kanonie augustiniánů v Horních Rakousích s významným písařským skriptoriem a klášterní knihovnou.",
    description_en: "Renowned Upper Austrian Augustinian canonry housing an illustrious medieval scriptorium and abbey library.",
    lat: 48.2078,
    lng: 14.3789,
    zoom: 12,
    x: 46,
    y: 59,
    icon: "⛪",
    matchKeywords: ["sankt florian", "st. florian", "st florian"],
  },
  {
    id: "tennenbach",
    name: "Klášter Tennenbach",
    name_en: "Tennenbach Abbey",
    region: "Breisgau (Bádensko)",
    region_en: "Breisgau (Baden)",
    country: "Německo",
    country_en: "Germany",
    modernRepository: "Zemský archiv v Opavě – pobočka Olomouc",
    modernRepository_en: "Opava Land Archive – Olomouc Branch",
    description: "Cisterciácké opatství v jihozápadním Německu založené ve 12. století, jehož kodexy pronikaly i do střední Evropy.",
    description_en: "Twelfth-century Cistercian abbey in southwestern Germany with codices circulating across Central Europe.",
    lat: 48.1447,
    lng: 7.8933,
    zoom: 12,
    x: 24,
    y: 61,
    icon: "⛪",
    matchKeywords: ["tennenbach"],
  },
  {
    id: "hof",
    name: "Hof (Fojtsko)",
    name_en: "Hof (Vogtland)",
    region: "Horní Franky / Fojtsko",
    region_en: "Upper Franconia / Vogtland",
    country: "Německo",
    country_en: "Germany",
    modernRepository: "Zemský archiv v Opavě – pobočka Olomouc",
    modernRepository_en: "Opava Land Archive – Olomouc Branch",
    description: "Městské a církevní centrum na pomezí Frank, Saska a Čech se středověkou latinskou školou.",
    description_en: "Town and ecclesiastical center on the Franconian-Bohemian frontier with an active late medieval school.",
    lat: 50.3133,
    lng: 11.9128,
    zoom: 12,
    x: 37,
    y: 35,
    icon: "🏛️",
    matchKeywords: ["hof (vogtland)", "vogtland", "curia variscorum"],
  },
  {
    id: "seeberg",
    name: "Seeberg (Ostroh)",
    name_en: "Seeberg",
    region: "Chebsko / západní pomezí",
    region_en: "Cheb Region / Western Frontier",
    country: "Česká republika",
    country_en: "Czech Republic",
    modernRepository: "Zemský archiv v Opavě – pobočka Olomouc",
    modernRepository_en: "Opava Land Archive – Olomouc Branch",
    description: "Historické sídlo a farní okruh na česko-německém pomezí spjatý s rukopisy v olomouckých sbírkách.",
    description_en: "Historic castle and parish settlement on the Bohemian-German frontier linked to manuscripts in Olomouc.",
    lat: 50.1322,
    lng: 12.2811,
    zoom: 12,
    x: 39,
    y: 37,
    icon: "🏰",
    matchKeywords: ["seeberg"],
  },
  {
    id: "gorlitz",
    name: "Zhořelec (Görlitz)",
    name_en: "Görlitz",
    region: "Horní Lužice",
    region_en: "Upper Lusatia",
    country: "Německo (historicky Koruna česká)",
    country_en: "Germany (historically Crown of Bohemia)",
    modernRepository: "Národní knihovna ČR (Klementinum)",
    modernRepository_en: "National Library of the Czech Republic (Clementinum)",
    description: "Významné město Horní Lužice v soustátí Koruny české. Zdejší latinskou školou prošel například písař Petr, který roku 1442 doplnil svůj gramatický kolofon o autoportrét.",
    description_en: "Prominent Upper Lusatian city within the Crown of Bohemia. In 1442, the scribe Petrus closed a Latin verb treatise here with a lively sketched self-portrait.",
    lat: 51.1506,
    lng: 14.9687,
    zoom: 11,
    x: 52,
    y: 26,
    icon: "✍️",
    matchKeywords: ["zhořelec", "zhorelec", "görlitz", "gorlitz", "grelicz", "gerlicz"],
  },
  {
    id: "bautzen",
    name: "Budyšín (Bautzen)",
    name_en: "Bautzen",
    region: "Horní Lužice",
    region_en: "Upper Lusatia",
    country: "Německo (historicky Koruna česká)",
    country_en: "Germany (historically Crown of Bohemia)",
    modernRepository: "Stadtbibliothek Bautzen / Gersdorffsche Stiftungsbibliothek (SLUB Dresden)",
    modernRepository_en: "Stadtbibliothek Bautzen / Gersdorff Foundation Library (SLUB Dresden)",
    description: "Historická metropole Horní Lužice spojená s českou korunou i raným šířením husitských spisů. Budyšínský sborník 8° 6 z roku 1417 uchovává jeden z nejstarších opisů Husova traktátu De ecclesia.",
    description_en: "Historic capital of Upper Lusatia tied to the Bohemian Crown and the early spread of Hussite treatises. Bautzen MS 8° 6 (1417) preserves one of the earliest copies of Jan Hus's De ecclesia.",
    lat: 51.1814,
    lng: 14.4239,
    zoom: 11,
    x: 49,
    y: 26,
    icon: "🔥",
    matchKeywords: ["budyšín", "budysin", "bautzen", "st. petri bautzen", "gersdorff"],
  },
  {
    id: "medingen",
    name: "Klášter Maria Medingen",
    name_en: "Maria Medingen Convent",
    region: "Švábsko, Bavorsko",
    region_en: "Swabia, Bavaria",
    country: "Německo",
    country_en: "Germany",
    modernRepository: "Knihovna Národního muzea v Praze (KNM)",
    modernRepository_en: "National Museum Library, Prague (KNM)",
    description: "Dominikánský ženský klášter ve švábském Mödingenu, kam sestra Magdalena Topplerin přenesla reformní knižní kulturu a roku 1476 zde osobně opsala německý překlad Kassiánových Rozmluv otců.",
    description_en: "Dominican women's convent in Swabian Mödingen where Sister Magdalena Topplerin championed monastic book culture and copied a German translation of Cassian's Conferences in 1476.",
    lat: 48.6508,
    lng: 10.4314,
    zoom: 11,
    x: 28,
    y: 53,
    icon: "🌹",
    matchKeywords: ["medingen", "maria medingen", "mödingen", "modingen"],
  },
  {
    id: "trier",
    name: "Trevír (Trier) & Tours",
    name_en: "Trier & Tours",
    region: "Porýní / klášter sv. Martina",
    region_en: "Rhineland / Abbey of St. Martin",
    country: "Německo / Francie",
    country_en: "Germany / France",
    modernRepository: "Královská kanonie premonstrátů na Strahově",
    modernRepository_en: "Royal Canonry of Premonstratensians at Strahov",
    description: "Proslulá karolinská centra knižní malby a kaligrafie. V opatství sv. Martina v Tours vznikl v 9. století Strahovský evangeliář, jenž byl v 10. století doplněn iluminacemi v Trevíru.",
    description_en: "Renowned Carolingian centers of calligraphy and illumination. The 9th-century Strahov Gospels originated at St. Martin's Abbey in Tours before receiving Ottonian miniatures in Trier.",
    lat: 49.7596,
    lng: 6.6439,
    zoom: 10,
    x: 14,
    y: 41,
    icon: "✨",
    matchKeywords: ["trevír", "trevir", "trier", "tours", "moselle"],
  },
];

export function getPlaceName(place: ScriptoriumPlace, lang: "cs" | "en" = "cs"): string {
  return (lang === "en" && place.name_en) ? place.name_en : place.name;
}

export function getPlaceRegion(place: ScriptoriumPlace, lang: "cs" | "en" = "cs"): string {
  return (lang === "en" && place.region_en) ? place.region_en : place.region;
}

export function getPlaceCountry(place: ScriptoriumPlace, lang: "cs" | "en" = "cs"): string {
  return (lang === "en" && place.country_en) ? place.country_en : place.country;
}

export function getPlaceRepository(place: ScriptoriumPlace, lang: "cs" | "en" = "cs"): string {
  return (lang === "en" && place.modernRepository_en) ? place.modernRepository_en : place.modernRepository;
}

export function getPlaceDescription(place: ScriptoriumPlace, lang: "cs" | "en" = "cs"): string {
  return (lang === "en" && place.description_en) ? place.description_en : place.description;
}

export function getScriptoriumForCard(card?: { place?: string; manuscript?: string } | null): ScriptoriumPlace {
  if (!card) return SCRIPTORIA_PLACES[0];
  const rawP = (card.place || "").trim();
  const rawM = (card.manuscript || "").trim();
  const pNorm = normalizeKeyword(rawP);
  const mNorm = normalizeKeyword(rawM);

  const isGenericPlace =
    !pNorm ||
    pNorm.includes("unknown") ||
    pNorm.includes("neznam") ||
    pNorm === "czechia" ||
    pNorm === "czechia?" ||
    pNorm === "cechy" ||
    pNorm === "bohemia" ||
    pNorm === "moravia" ||
    pNorm === "central europe" ||
    pNorm === "stredni evropa";

  // 1. SPECIFICKÉ MÍSTO SEPSÁNÍ (pokud je známo z kolofonu a nejde o obecné zemské označení)
  if (!isGenericPlace) {
    if (pNorm === "hof" || pNorm.startsWith("hof,") || pNorm.includes("hof (")) {
      const hofPlace = SCRIPTORIA_PLACES.find((x) => x.id === "hof");
      if (hofPlace) return hofPlace;
    }
    for (const place of SCRIPTORIA_PLACES) {
      if (
        place.matchKeywords.some((kw) => {
          const kwNorm = normalizeKeyword(kw);
          return pNorm.includes(kwNorm) || rawP.toLowerCase().includes(kw.toLowerCase());
        })
      ) {
        return place;
      }
    }
  }

  // 2. SPECIFICKÝ REPOSITÁŘ / MÍSTO ULOŽENÍ RUKOPISU (manuscript shelfmark)
  if (mNorm) {
    if (mNorm.includes("mikulov") || mNorm.includes("dietrichstein")) {
      const mik = SCRIPTORIA_PLACES.find((x) => x.id === "mikulov");
      if (mik) return mik;
    }
    if (mNorm.includes("kynzvart") || mNorm.includes("koenigswart")) {
      const kyn = SCRIPTORIA_PLACES.find((x) => x.id === "kynzvart");
      if (kyn) return kyn;
    }
    if (mNorm.includes("kungliga") || mNorm.includes("sverige") || mNorm.includes("stockholm")) {
      const sto = SCRIPTORIA_PLACES.find((x) => x.id === "stockholm");
      if (sto) return sto;
    }

    for (const place of SCRIPTORIA_PLACES) {
      if (
        place.matchKeywords.some((kw) => {
          const kwNorm = normalizeKeyword(kw);
          return mNorm.includes(kwNorm) || rawM.toLowerCase().includes(kw.toLowerCase());
        })
      ) {
        return place;
      }
    }
  }

  // 3. REGIONÁLNÍ ZÁSTUPNÉ TERMÍNY Z MÍSTA (pokud ani repositář nebyl specifický)
  if (pNorm.includes("morav")) {
    return SCRIPTORIA_PLACES.find((x) => x.id === "olomouc")!;
  }
  if (pNorm.includes("siles") || pNorm.includes("slezsk")) {
    return SCRIPTORIA_PLACES.find((x) => x.id === "wroclaw") || SCRIPTORIA_PLACES.find((x) => x.id === "fulstejn")!;
  }
  if (pNorm.includes("austria") || pNorm.includes("rakousk")) {
    return SCRIPTORIA_PLACES.find((x) => x.id === "viden")!;
  }
  if (pNorm.includes("ital")) {
    return SCRIPTORIA_PLACES.find((x) => x.id === "bologna")!;
  }
  if (pNorm.includes("poland") || pNorm.includes("polsk")) {
    return SCRIPTORIA_PLACES.find((x) => x.id === "krakow")!;
  }
  if (pNorm.includes("germany") || pNorm.includes("nemeck") || pNorm.includes("aleman")) {
    return SCRIPTORIA_PLACES.find((x) => x.id === "nurnberg")!;
  }
  if (pNorm.includes("franc") || pNorm.includes("gallia")) {
    return SCRIPTORIA_PLACES.find((x) => x.id === "paris") || SCRIPTORIA_PLACES[0];
  }
  if (pNorm.includes("helvet") || pNorm.includes("svycar") || pNorm.includes("swiss")) {
    return SCRIPTORIA_PLACES.find((x) => x.id === "basel") || SCRIPTORIA_PLACES[0];
  }
  if (pNorm.includes("czech") || pNorm.includes("cesk") || pNorm.includes("bohem") || pNorm === "cechy") {
    return SCRIPTORIA_PLACES.find((x) => x.id === "praha")!;
  }

  // Fallback: Olomouc (kde je uchována většina olomouckých kapitulních kodexů)
  return SCRIPTORIA_PLACES.find((x) => x.id === "olomouc") || SCRIPTORIA_PLACES[0];
}

export type MapGroupingMode = "repository" | "origin";

function isGenericOriginString(rawPlace?: string): boolean {
  const norm = normalizeKeyword(rawPlace || "").replace(/[?[\]]/g, "").trim();
  return (
    !norm ||
    norm.includes("unknown") ||
    norm.includes("neznam") ||
    norm === "czechia" ||
    norm === "cechy" ||
    norm === "bohemia" ||
    norm === "moravia" ||
    norm === "central europe" ||
    norm === "stredni evropa" ||
    norm === "german speaking" ||
    norm === "germany" ||
    norm === "austria" ||
    norm === "italy" ||
    norm === "czechia or german speaking" ||
    norm === "neuwenrode"
  );
}

/**
 * Určí moderní knihovnu či archiv, kde je rukopis dnes fyzicky uložen.
 */
export function getRepositoryPlaceForCard(card?: { place?: string; manuscript?: string } | null): ScriptoriumPlace {
  if (!card) return SCRIPTORIA_PLACES[0];
  const mNorm = normalizeKeyword(card.manuscript || "");
  if (mNorm) {
    if (mNorm.includes("mikulov") || mNorm.includes("dietrichstein")) {
      return SCRIPTORIA_PLACES.find((x) => x.id === "mikulov") || SCRIPTORIA_PLACES[0];
    }
    if (mNorm.includes("kynzvart") || mNorm.includes("koenigswart")) {
      return SCRIPTORIA_PLACES.find((x) => x.id === "kynzvart") || SCRIPTORIA_PLACES[0];
    }
    if (mNorm.includes("kungliga") || mNorm.includes("sverige") || mNorm.includes("stockholm")) {
      return SCRIPTORIA_PLACES.find((x) => x.id === "stockholm") || SCRIPTORIA_PLACES[0];
    }
    if (mNorm.includes("rajhrad")) {
      return SCRIPTORIA_PLACES.find((x) => x.id === "rajhrad") || SCRIPTORIA_PLACES[0];
    }
    if (mNorm.includes("vyssi brod")) {
      return SCRIPTORIA_PLACES.find((x) => x.id === "vyssi-brod") || SCRIPTORIA_PLACES[0];
    }
    if (mNorm.includes("brn")) {
      return SCRIPTORIA_PLACES.find((x) => x.id === "brno") || SCRIPTORIA_PLACES[0];
    }
    if (mNorm.includes("olomouc") || mNorm.includes("opav")) {
      return SCRIPTORIA_PLACES.find((x) => x.id === "olomouc") || SCRIPTORIA_PLACES[0];
    }
    if (mNorm.includes("narodni knihovna") || mNorm.includes("narodniho muzea") || mNorm.includes("praz") || mNorm.includes("praha")) {
      return SCRIPTORIA_PLACES.find((x) => x.id === "praha") || SCRIPTORIA_PLACES[0];
    }
  }
  return getScriptoriumForCard(card);
}

/**
 * Určí konkrétní historické místo sepsání rukopisu (pouze pokud je známo; obecné regiony vrací null).
 */
export function getOriginPlaceForCard(card?: { place?: string; manuscript?: string } | null): ScriptoriumPlace | null {
  if (!card?.place || isGenericOriginString(card.place)) return null;
  const pNorm = normalizeKeyword(card.place);
  if (pNorm === "hof" || pNorm.startsWith("hof,") || pNorm.includes("hof (")) {
    return SCRIPTORIA_PLACES.find((x) => x.id === "hof") || null;
  }
  for (const place of SCRIPTORIA_PLACES) {
    if (
      place.matchKeywords.some((kw) => {
        const kwNorm = normalizeKeyword(kw);
        return pNorm.includes(kwNorm);
      })
    ) {
      return place;
    }
  }
  return null;
}

export function getScriptoriaByMode<T extends { id: string | number; place?: string; manuscript?: string }>(
  cards: T[],
  collection: Record<string | number, number>,
  mode: MapGroupingMode
): { entries: { place: ScriptoriumPlace; cards: T[]; owned: T[] }[]; unlocalizedCount: number } {
  const map = new Map<string, { place: ScriptoriumPlace; cards: T[]; owned: T[] }>();
  let unlocalizedCount = 0;

  for (const card of cards) {
    const place =
      mode === "repository" ? getRepositoryPlaceForCard(card) : getOriginPlaceForCard(card);
    if (!place) {
      unlocalizedCount += 1;
      continue;
    }
    let entry = map.get(place.id);
    if (!entry) {
      entry = { place, cards: [], owned: [] };
      map.set(place.id, entry);
    }
    entry.cards.push(card);
    if (collection[card.id] && collection[card.id] > 0) {
      entry.owned.push(card);
    }
  }

  const entries = Array.from(map.values()).sort((a, b) => {
    if (a.owned.length > 0 && b.owned.length === 0) return -1;
    if (a.owned.length === 0 && b.owned.length > 0) return 1;
    if (b.owned.length !== a.owned.length) return b.owned.length - a.owned.length;
    return b.cards.length - a.cards.length;
  });

  return { entries, unlocalizedCount };
}

// Dynamické sestavení přehledu skriptorií podle reálně nahraných karet a stavu hráčovy sbírky
export function getScriptoriaWithCards<T extends { id: string | number; place?: string; manuscript?: string }>(
  cards: T[],
  collection: Record<string | number, number>
) {
  return getScriptoriaByMode(cards, collection, "repository").entries;
}
