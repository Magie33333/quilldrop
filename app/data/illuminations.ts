// Dataset 16dílných středověkých iluminací a správa denních streaků (Cesta písaře)

export type IlluminationRarity = "Common" | "Uncommon" | "Rare" | "Epic" | "Legendary" | "Unique";

export type IlluminationMosaicItem = {
  id: string;
  cycle: number; // 1, 2, 3...
  title: string;
  title_en?: string;
  source: string; // URL nebo relativní cesta
  origin: string; // Název rukopisu / instituce
  origin_en?: string;
  century: string; // např. "14. století"
  century_en?: string;
  tierName: string; // např. "Cyklus učedníka (Dny 1–16)"
  tierName_en?: string;
  rarity: IlluminationRarity;
  description: string;
  description_en?: string;
  rewardXp: number;
  rewardPack: "standard" | "refined" | "masterwork";
};

export const DEFAULT_ILLUMINATIONS: IlluminationMosaicItem[] = [
  {
    id: "claricia-initial-q",
    cycle: 1,
    title: "Claricia v iniciále ‚Q‘",
    title_en: "Claricia in Initial 'Q'",
    source: "/illuminations/claricia-initial-q.jpg",
    origin: "Clariciin žaltář (Walters Art Museum, MS W.26, fol. 64r), Augsburg",
    origin_en: "Claricia Psalter (Walters Art Museum, MS W.26, fol. 64r), Augsburg",
    century: "Kolem roku 1200",
    century_en: "Circa 1200",
    tierName: "Cyklus učedníka (Dny 1–16)",
    tierName_en: "Apprentice Cycle (Days 1–16)",
    rarity: "Common",
    description: "Slavná románská iniciála ‚Q‘ (Žalm 51: Quid gloriaris in malitia), na jejímž spodním oblouku se houpe mladá dívka podepsaná po stranách hlavy jako ‚cla–ricia‘ — pravděpodobně laická žákyně či spolutvůrkyně z augsburského benediktinského kláštera sv. Oldřicha a Afry.",
    description_en: "Famous Romanesque initial 'Q' (Psalm 51: Quid gloriaris in malitia), featuring a young woman swinging beneath its curve inscribed 'cla–ricia' beside her head—widely regarded as a lay student or co-illuminator at the Benedictine abbey of Saints Ulrich and Afra in Augsburg.",
    rewardXp: 150,
    rewardPack: "standard",
  },
  {
    id: "scriptorium-monk",
    cycle: 2,
    title: "Písař Eadwine v dílně",
    title_en: "Master Scribe Eadwine",
    source: "/illuminations/eadwine-scribe.jpg",
    origin: "Eadwinův žaltář (Trinity College Cambridge, MS R.17.1, fol. 283v)",
    origin_en: "Eadwine Psalter (Trinity College Cambridge, MS R.17.1, fol. 283v)",
    century: "Kolem let 1155–1160",
    century_en: "Circa 1155–1160",
    tierName: "Cyklus tovaryše (Dny 17–32)",
    tierName_en: "Journeyman Cycle (Days 17–32)",
    rarity: "Uncommon",
    description: "Slavný středověký portrét canterburského písaře Eadwina sedícího se seříznutým brkem v pravici a škrabkou (rasoriem) v levici, lemovaný latinským nápisem označujícím jej za ‚knížete písařů‘.",
    description_en: "Famous medieval portrait of Canterbury monk Eadwine seated with a cut quill in his right hand and a penknife (scraper) in his left, framed by a Latin border proclaiming him 'prince of scribes'.",
    rewardXp: 250,
    rewardPack: "refined",
  },
  {
    id: "bohemian-lion",
    cycle: 3,
    title: "Král Václav I. a český lev",
    title_en: "King Wenceslas I (Gelnhausen Codex)",
    source: "/illuminations/bohemian-lion.jpg",
    origin: "Gelnhausenův kodex (Státní okresní archiv Jihlava, inv. č. 17, fol. 9r)",
    origin_en: "Gelnhausen Codex (State District Archive Jihlava, Inv. No. 17, fol. 9r)",
    century: "Počátek 15. století (1400–1408)",
    century_en: "Early 15th century (1400–1408)",
    tierName: "Cyklus mistra (Dny 33–48)",
    tierName_en: "Master Cycle (Days 33–48)",
    rarity: "Rare",
    description: "Jezdecký portrét krále Václava I. z proslulé jihlavské právní knihy Jana z Gelnhausenu: panovník v brnění nese štít i korouhev s dvouocasým českým lvem a na zelené čabrace koně se skví orlice.",
    description_en: "Equestrian miniature of King Wenceslas I from Jan of Gelnhausen's famed Jihlava law book: the armored king bears both shield and banner with the double-tailed Bohemian lion above a green-caparisoned steed displaying eagle arms.",
    rewardXp: 400,
    rewardPack: "refined",
  },
  {
    id: "wenceslas-initial",
    cycle: 4,
    title: "Královská iniciála ‚W‘",
    title_en: "Royal Initial 'W' (Wenceslas Bible)",
    source: "/illuminations/wenceslas-initial.jpg",
    origin: "Bible Václava IV. (ÖNB Vídeň, Cod. 2759–2764), Praha",
    origin_en: "Wenceslas Bible (ÖNB Vienna, Cod. 2759–2764), Prague",
    century: "Kolem roku 1390",
    century_en: "Circa 1390",
    tierName: "Cyklus kanovníka (Dny 49–64)",
    tierName_en: "Canon Cycle (Days 49–64)",
    rarity: "Epic",
    description: "Dvorská iniciála ‚W‘ z lucemburské Prahy zachycující samotného krále Václava IV. v modrém oděvu s točenicí propleteného přímo v břevnech gotického písmena.",
    description_en: "Prague Gothic initial 'W' portraying King Wenceslas IV himself in blue attire with the royal twisted cloth (torse) seated amidst the strokes of the letter.",
    rewardXp: 600,
    rewardPack: "masterwork",
  },
  {
    id: "astrolabe-spheres",
    cycle: 5,
    title: "Papírový astroláb a volvella (1492)",
    title_en: "Paper Astrolabe & Volvelle (1492)",
    source: "/illuminations/astrolabe-spheres.jpg",
    origin: "Hanns Herghamer (History of Science Museum, Oxford, inv. č. 91897)",
    origin_en: "Hanns Herghamer (History of Science Museum, Oxford, Inv. No. 91897)",
    century: "Rok 1492",
    century_en: "Dated 1492",
    tierName: "Cyklus iluminátora (Dny 65–80)",
    tierName_en: "Illuminator Cycle (Days 65–80)",
    rarity: "Legendary",
    description: "Vzácně dochovaný pozdně středověký astronomický a astrologický přístroj z papíru a pergamenu s otočnou volvellou a nebeskými hvězdami, podepsaný dole rukou ‚Hanns Herghamer 1492‘.",
    description_en: "Rarely preserved late medieval paper-and-vellum astronomical and astrological instrument with a rotating volvelle and golden stars, signed at the bottom by 'Hanns Herghamer 1492'.",
    rewardXp: 800,
    rewardPack: "masterwork",
  },
  {
    id: "codex-gigas-devil",
    cycle: 6,
    title: "Podlažický ďábel",
    title_en: "The Podlažice Devil (Codex Gigas)",
    source: "/illuminations/codex-gigas-devil.jpg",
    origin: "Benediktinský klášter Podlažice (Kungliga biblioteket, Stockholm, MS A 148, fol. 290r)",
    origin_en: "Podlažice Monastery (National Library of Sweden, Stockholm, MS A 148, fol. 290r)",
    century: "Počátek 13. století",
    century_en: "Early 13th century",
    tierName: "Cyklus legendárního bibliofila (Dny 81–96)",
    tierName_en: "Legendary Bibliophile Cycle (Days 81–96)",
    rarity: "Unique",
    description: "Proslulá celostránková iluminace ďábla na foliu 290r největšího dochovaného středověkého rukopisu světa (‚Ďáblovy bible‘), sepsaného na počátku 13. století v českých Podlažicích.",
    description_en: "Iconic full-page illumination of the Devil on folio 290r of the world's largest surviving medieval manuscript ('The Devil's Bible'), created in early 13th-century Podlažice, Bohemia.",
    rewardXp: 1500,
    rewardPack: "masterwork",
  },
  {
    id: "titivillus",
    cycle: 7,
    title: "Démon Titivillus se svazky knih",
    title_en: "Titivillus Carrying Bundles of Books",
    source: "/illuminations/titivillus.png",
    origin: "Diego de la Cruz, Panna Maria Milosrdná (cca 1485–1486), opatství Las Huelgas, Burgos",
    origin_en: "Diego de la Cruz, The Virgin of Mercy (c. 1485–1486), Abbey of Las Huelgas, Burgos",
    century: "Kolem let 1485–1486",
    century_en: "Circa 1485–1486",
    tierName: "Cyklus písařského démona (Dny 97–112)",
    tierName_en: "Scribes' Demon Cycle (Days 97–112)",
    rarity: "Legendary",
    description: "Výřez z hispánsko-vlámské deskové malby Diega de la Cruz: démon písařských omylů Titivillus s nákladem vázaných knih přivázaných na zádech, jimiž podle tradice dokládal lidské chyby a vynechané slabiky.",
    description_en: "Detail from Diego de la Cruz's Hispano-Flemish panel painting: Titivillus, the legendary demon of scribal errors, hauling a heavy stack of bound books strapped to his back as records of blunders and skipped words.",
    rewardXp: 900,
    rewardPack: "masterwork",
  },
  {
    id: "knight-vs-snail",
    cycle: 8,
    title: "Rytíř a bojový hlemýžď",
    title_en: "Knight Charging a Giant Snail",
    source: "/illuminations/knight-vs-snail.jpg",
    origin: "Brunetto Latini, Li Livres dou Trésor (British Library, Yates Thompson MS 19, fol. 65r)",
    origin_en: "Brunetto Latini, Li Livres dou Trésor (British Library, Yates Thompson MS 19, fol. 65r)",
    century: "Kolem let 1315–1325",
    century_en: "Circa 1315–1325",
    tierName: "Cyklus rytíře a plže (Dny 113–128)",
    tierName_en: "Knight & Snail Cycle (Days 113–128)",
    rarity: "Rare",
    description: "Jedna z nejslavnějších gotických drolerií ze severní Francie: ozbrojený rytíř na koni s napřaženým kopím útočí po okraji stránky přímo proti hlemýždi sedícímu na úponku.",
    description_en: "One of the most famous Gothic marginalia scenes from northern France: a mounted armored knight lowers his lance along the page border to joust against a snail perched on a vine.",
    rewardXp: 700,
    rewardPack: "refined",
  },
  {
    id: "killer-rabbit",
    cycle: 9,
    title: "Vražedný králík pomstitel",
    title_en: "The Killer Rabbit of Smithfield",
    source: "/illuminations/killer-rabbit.jpg",
    origin: "Smithfieldské dekretály (British Library, Royal MS 10 E IV, fol. 61v), Londýn",
    origin_en: "Smithfield Decretals (British Library, Royal MS 10 E IV, fol. 61v), London",
    century: "Kolem roku 1340",
    century_en: "Circa 1340",
    tierName: "Cyklus světa naruby (Dny 129–144)",
    tierName_en: "Topsy-Turvy Cycle (Days 129–144)",
    rarity: "Epic",
    description: "Středověký svět obrácený naruby (mundus inversus): v závěru vícepanelového komiksového cyklu na dolním okraji rukopisu zajíc kat stíná svázaného lovce velkým mečem.",
    description_en: "The medieval world turned upside down (mundus inversus): concluding a multi-folio comic sequence along the lower margin, a giant hare executioner beheads the bound hunter with a broadsword.",
    rewardXp: 850,
    rewardPack: "masterwork",
  },
  {
    id: "wenceslas-bathmaids",
    cycle: 10,
    title: "Královské lazebnice Václava IV.",
    title_en: "The Royal Bathmaids of King Wenceslas IV",
    source: "/illuminations/wenceslas-bathmaids.jpg",
    origin: "Bible Václava IV. (ÖNB Vídeň, Cod. 2759–2764), Praha",
    origin_en: "Wenceslas Bible (ÖNB Vienna, Cod. 2759–2764), Prague",
    century: "Konec 14. století (cca 1390–1400)",
    century_en: "Late 14th century (ca. 1390–1400)",
    tierName: "Cyklus královských lázní (Dny 145–160)",
    tierName_en: "Prague Court Bath Cycle (Days 145–160)",
    rarity: "Epic",
    description: "Světoznámý dvorský emblém českého krále Václava IV.: půvabné lazebnice v průsvitných košilkách se škopky a zeleným březovým věníkem omývají krále a doprovázejí motiv ledňáčka.",
    description_en: "Famed courtly emblem of Bohemian King Wenceslas IV: bath attendants in sheer shifts carrying pails and a leafy birch bath-whisk tend to the monarch beneath the royal kingfisher.",
    rewardXp: 1000,
    rewardPack: "masterwork",
  },
  {
    id: "sciapod-monopod",
    cycle: 11,
    title: "Bájné národy: Blemmyové, Skiapod a Kyklop",
    title_en: "Marvelous Races: Blemmye, Sciapod & Cyclops",
    source: "/illuminations/sciapod-monopod.jpg",
    origin: "Livre des merveilles du monde (BnF Fr. 2810, fol. 29v), Paříž",
    origin_en: "Livre des merveilles du monde (BnF Fr. 2810, fol. 29v), Paris",
    century: "Počátek 15. století (1410–1412)",
    century_en: "Early 15th century (1410–1412)",
    tierName: "Cyklus podivuhodných národů (Dny 161–176)",
    tierName_en: "Monstrous Races Cycle (Days 161–176)",
    rarity: "Rare",
    description: "Tři podivuhodné bytosti z okrajů tehdy známého světa na jediné miniatuře: bezhlavý Blemmye s tváří na hrudi, jednonohý Skiapod stínící si obřím chodidlem před sluncem a jednooký Kyklop se štítem.",
    description_en: "Three legendary marvelous races painted on a single folio: a headless Blemmye with eyes on his chest, a one-footed Sciapod shading himself beneath his giant foot, and a one-eyed Cyclops carrying a shield.",
    rewardXp: 750,
    rewardPack: "refined",
  },
  {
    id: "luttrell-grotesque",
    cycle: 12,
    title: "Luttrellská groteska (fol. 27r)",
    title_en: "Luttrell Grotesque (fol. 27r)",
    source: "/illuminations/luttrell-grotesque.png",
    origin: "Luttrellův žaltář (British Library, Add MS 42130, fol. 27r), Anglie",
    origin_en: "Luttrell Psalter (British Library, Add MS 42130, fol. 27r), England",
    century: "Kolem let 1325–1340",
    century_en: "Circa 1325–1340",
    tierName: "Cyklus mistrovské grotesky (Dny 177–192+)",
    tierName_en: "Masterwork Grotesque Cycle (Days 177–192+)",
    rarity: "Unique",
    description: "Jedna z nejbizarnějších marginálních grotesek Luttrellova žaltáře: modravý dvounohý netvor s rozevřenou oranžovou vousatou tváří přímo na těle a s lidskou lebkou přichycenou na konci dlouhého zahnutého ohonu.",
    description_en: "One of the strangest marginal grotesques in the Luttrell Psalter: a two-legged bluish creature bearing a gaping, bearded orange face upon its torso and a grinning skull balanced on its curling tail.",
    rewardXp: 1500,
    rewardPack: "masterwork",
  },
];

// Helpery pro lokalizaci iluminací
export function getIlluminationTitle(item: IlluminationMosaicItem, lang: "cs" | "en" = "cs"): string {
  if (lang === "en") {
    if (item.title_en) return item.title_en;
    const def = DEFAULT_ILLUMINATIONS.find((d) => d.id === item.id || d.cycle === item.cycle);
    if (def?.title_en) return def.title_en;
  }
  return item.title;
}

export function getIlluminationOrigin(item: IlluminationMosaicItem, lang: "cs" | "en" = "cs"): string {
  if (lang === "en") {
    if (item.origin_en) return item.origin_en;
    const def = DEFAULT_ILLUMINATIONS.find((d) => d.id === item.id || d.cycle === item.cycle);
    if (def?.origin_en) return def.origin_en;
  }
  return item.origin;
}

export function getIlluminationCentury(item: IlluminationMosaicItem, lang: "cs" | "en" = "cs"): string {
  if (lang === "en") {
    if (item.century_en) return item.century_en;
    const def = DEFAULT_ILLUMINATIONS.find((d) => d.id === item.id || d.cycle === item.cycle);
    if (def?.century_en) return def.century_en;
  }
  return item.century;
}

export function getIlluminationTierName(item: IlluminationMosaicItem, lang: "cs" | "en" = "cs"): string {
  if (lang === "en") {
    if (item.tierName_en) return item.tierName_en;
    const def = DEFAULT_ILLUMINATIONS.find((d) => d.id === item.id || d.cycle === item.cycle);
    if (def?.tierName_en) return def.tierName_en;
    return `Cycle ${item.cycle}`;
  }
  return item.tierName || `Cyklus ${item.cycle}`;
}

export function getIlluminationDescription(item: IlluminationMosaicItem, lang: "cs" | "en" = "cs"): string {
  if (lang === "en") {
    if (item.description_en) return item.description_en;
    const def = DEFAULT_ILLUMINATIONS.find((d) => d.id === item.id || d.cycle === item.cycle);
    if (def?.description_en) return def.description_en;
  }
  return item.description;
}

// Načtení iluminací z localStorage nebo výchozích (s automatickou migrací starých Wikimedia URL a doplněním EN metadat)
export function getStoredIlluminations(): IlluminationMosaicItem[] {
  if (typeof window === "undefined") return DEFAULT_ILLUMINATIONS;
  try {
    const saved = localStorage.getItem("quilldrop-illuminations");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        let changed = false;
        const migrated = parsed.map((item: IlluminationMosaicItem) => {
          const defMatch = DEFAULT_ILLUMINATIONS.find((d) => d.id === item.id || d.cycle === item.cycle);
          const updatedItem = { ...item };

          if (item.source && (item.source.includes("upload.wikimedia.org") || item.source === "/illumination-rabbit.png") && defMatch) {
            changed = true;
            updatedItem.source = defMatch.source;
          }

          if (defMatch) {
            const syncFields: (keyof IlluminationMosaicItem)[] = [
              "id",
              "source",
              "title",
              "title_en",
              "origin",
              "origin_en",
              "century",
              "century_en",
              "tierName",
              "tierName_en",
              "description",
              "description_en",
            ];
            for (const key of syncFields) {
              if (defMatch[key] !== undefined && updatedItem[key] !== defMatch[key]) {
                (updatedItem as Record<string, unknown>)[key] = defMatch[key];
                changed = true;
              }
            }
          }

          return updatedItem;
        });

        // Automaticky doplnit nově přidané cykly z DEFAULT_ILLUMINATIONS (např. cykly 7–12)
        DEFAULT_ILLUMINATIONS.forEach((defItem) => {
          if (!migrated.some((m) => m.id === defItem.id || m.cycle === defItem.cycle)) {
            migrated.push(defItem);
            changed = true;
          }
        });

        if (changed) {
          localStorage.setItem("quilldrop-illuminations", JSON.stringify(migrated));
        }
        return migrated.sort((a, b) => a.cycle - b.cycle);
      }
    }
  } catch {
    // fallback
  }
  return DEFAULT_ILLUMINATIONS;
}

// Uložení iluminací
export function saveStoredIlluminations(list: IlluminationMosaicItem[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem("quilldrop-illuminations", JSON.stringify(list));
  } catch (err) {
    console.error("Chyba při ukládání iluminací:", err);
  }
}

// Vrátí aktivní iluminaci podle aktuálního počtu dní ve streaku a galerie již hotových děl
export function getActiveIllumination(
  streak: number,
  list = getStoredIlluminations(),
  gallery: string[] = []
): IlluminationMosaicItem {
  if (!list || list.length === 0) return DEFAULT_ILLUMINATIONS[0];
  const sorted = [...list].sort((a, b) => a.cycle - b.cycle);

  // Pokud je předána galerie již hotových děl, vrátíme první zatím nedokončené dílo
  // Hráč tak po přerušení streaku neskládá znovu již dokončená díla ze své galerie!
  if (gallery && gallery.length > 0) {
    const uncompleted = sorted.filter((item) => !gallery.includes(item.id));
    if (uncompleted.length > 0) {
      return uncompleted[0];
    }
  }

  // Fallback nebo po zkompletování všech dostupných cyklů: cyklujeme podle streaku
  const cycleIndex = Math.floor(Math.max(0, streak - 1) / 16);
  return sorted[cycleIndex % sorted.length];
}

// Výpočet rozdílu dnů mezi dvěma daty YYYY-MM-DD (d2 - d1)
export function getDaysDifference(dateStr1: string, dateStr2: string): number {
  if (!dateStr1 || !dateStr2) return 999;
  const d1 = new Date(dateStr1 + "T00:00:00Z");
  const d2 = new Date(dateStr2 + "T00:00:00Z");
  if (isNaN(d1.getTime()) || isNaN(d2.getTime())) return 999;
  const diffTime = d2.getTime() - d1.getTime();
  return Math.round(diffTime / (1000 * 60 * 60 * 24));
}

