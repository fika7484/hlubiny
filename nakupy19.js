// Co v městečku přinese devatenáctá oblast, Zářivá štola: nákupy a zakázky. Význam polí je popsaný v nakupy2.mjs a nakupy3.mjs, pole ceka v nakupy4.mjs. Soubor zatím nikdo nečte. Texty jsou od továrny Texty (docs/navrh/texty-nakupy-19.md).
// Pole dum, plan, po, zdarma a cena patří plánu (docs/navrh/nakupy.json): mění se tam a shodu hlídá node nastroje/tovarna-nakupu.mjs 19 kontrola. Místa v části ureky jsou změřená na malbách.
export const NAKUPY19 = {
  clanek: { dum: 'strojovna', rada: 'clanek', plan: '578', cena: { uran: 7, platina: 3 }, da: { stroj: { clanek: 1 } }, ceka: 'Nabitý článek: power-up do začátku',
    jmeno: ['Nabitý článek', 'Nabitý článek'], popis: 'Každou misi začneš s jedním hotovým power-upem. Vybereš ho ze dvou.', dar: ['Nabitý článek', 'mise začne s hotovým power-upem'],
    karta: { ikona: 'stavba-clanek', titul: 'NABITÝ ČLÁNEK', jak: 'Před každou misí uvidíš dva power-upy. Ťukni na ten, se kterým chceš začít.', co: 'Bude ležet na desce hned od začátku, takže ho nemusíš skládat. Odpálíš ho, kdy chceš. Které dva dostaneš na výběr a kam se power-up položí, určuje mise.', ukazky: [] } },
  znackovac: { dum: 'vodarna', plan: '578', po: 'vodarna1', cena: { uran: 4, platina: 2 }, ceka: 'výrobek značkovač',
    jmeno: ['Značkovač', 'Značkovač'], popis: 'Označíš jednu skálu. Každý power-up, který odpálíš, jí dá ránu.', dar: ['Značkovač', 'označená skála dostane ránu i na dálku'],
    karta: { ikona: 'stavba-znackovac', titul: 'ZNAČKOVAČ', jak: 'Vyrobíš ho na kartě mise nebo ve Vodárně za jeden díl. V misi ťukni na něj a pak dvakrát na skálu.', co: 'Skála dostane značku. Od té chvíle jí dá jednu ránu každý power-up, který v misi odpálíš. Nezáleží na tom, jak daleko od ní bouchne.', ukazky: [] } },
  'svitici-ulice': { plan: '581', po: 'dlazba', cena: { uran: 6, platina: 3 }, misto: { cast: 'uveze', s: [1110, 838], v: [270, 1446] }, ceka: 'obraz městečka: svítící obrubníky, zábradlí a střechy',
    jmeno: ['Svítící ulice', 'Svítící ulici'], popis: 'Po setmění se rozsvítí obrubníky, zábradlí i střechy.', dar: ['Svítící ulice', 'po setmění svítí obrubníky i střechy'],
    karta: { ikona: 'stavba-svitici-ulice', titul: 'SVÍTÍCÍ ULICE', jak: 'Nic dělat nemusíš. Podívej se na městečko, až se setmí.', co: 'Obrubníky, zábradlí i střechy svítí samy, bez jediné lampy. Domů trefíš i v noci a o obrubník nezakopneš.', ukazky: [], obraz: 'mesto', vyrez: [0, 0.3, 1] } },
  kanarek5: { dum: 'strojovna', rada: 'kanarek', plan: '583A', po: 'kanarek4', zdarma: true, cena: { uran: 0 }, da: { stroj: { kanarek: 5 } }, ceka: 'Kanárek 5: přebarví kámen u cíle',
    jmeno: ['Kanárek 5', 'Kanárka 5'], popis: 'Kanárek přebarví kámen vedle cíle na barvu, kterou vybereš.', dar: ['Kanárek 5', 'přebarví kámen vedle cíle'],
    karta: { vznik: true, ikona: 'kanarek', titul: 'KANÁREK 5', jak: 'Kanárka skládáš pořád do čtverce. Ťukni na něj, vyber dvě skály a barvu a ťukni znovu na něj.', co: 'Obě skály zasáhne jako dřív a vedle každé přebarví jeden kámen. Vybere si ten, u kterého se tou barvou něco spojí. Když je jich víc, vezme ten nejvýš, a když jsou stejně vysoko, ten víc vlevo.', ukazky: [] } },
  blesk5: { dum: 'strojovna', rada: 'blesk', plan: '585', po: 'blesk4', cena: { uran: 7, platina: 3 }, da: { stroj: { blesk: 5 } }, ceka: 'Blesk 5: čtyři rány a návrat',
    jmeno: ['Blesk 5', 'Blesk 5'], popis: 'Blesk dá každé skále čtyři rány a nakonec se vrátí do té první.', dar: ['Blesk 5', 'dá čtyři rány a vrátí se do první skály'],
    karta: { vznik: true, ikona: 'blesk', titul: 'BLESK 5', jak: 'Blesk skládáš pořád stejně: jednou výměnou dvě trojice.', co: 'Dřív dával tři rány, teď dá čtyři. Zasáhne osm skal a začne u těch, které drží věci, od nejtvrdší. Úplně nakonec se vrátí a udeří ještě jednou do té, u které začal.', ukazky: [] } },
  lahvicka: { dum: 'sklenik', plan: '588', po: 'sklenik1', cena: { uran: 4, platina: 2 }, ceka: 'výrobek lahvička se dvěma víčky',
    jmeno: ['Lahvička se dvěma víčky', 'Lahvičku se dvěma víčky'], popis: 'Kápneš na power-up a udeří dvakrát, nebo dosáhne dvakrát dál.', dar: ['Lahvička se dvěma víčky', 'power-up udeří dvakrát, nebo dál'],
    karta: { ikona: 'stavba-lahvicka', titul: 'LAHVIČKA SE DVĚMA VÍČKY', jak: 'Vyrobíš ji na kartě mise nebo ve Skleníku za jeden díl. V misi ťukni na ni, na power-up a na víčko.', co: 'Každé víčko umí něco jiného. S jedním power-up udeří dvakrát, s druhým udeří jednou, ale dosáhne dvakrát dál. Platí to jen pro ten power-up, na který kápneš.', ukazky: [] } },
  'svitici-malby': { plan: '591', cena: { uran: 4, platina: 2 }, misto: { cast: 'ureky', s: [1115, 806, 78], v: [450, 1484, 40], obr: 'zed-na-malby', kusy: [{ kresli: 'malby', od: 19, obrazky: 'detska-malba', kolik: 8, x0: 0.1, x1: 0.9, y0: 0.14, y1: 0.74 }] }, rika: [['stavba-svitici-malby', 'Nakreslili jsme bagr. Modrá došla, tak je celý zelený.'], ['stavba-svitici-malby', 'Tohle je Strážný. Má tři nohy, aby stihl hlídat všude.'], ['stavba-svitici-malby', 'Slunce jsme dali do rohu. Uprostřed by nám svítilo do očí.'], ['stavba-svitici-malby', 'Kocour se opřel o mokrou barvu. Teď v noci svítí taky.']],
    jmeno: ['Svítící malby', 'Svítící malby'], popis: 'Děti pomalují zeď barvou, která v noci svítí.', dar: ['Svítící malby', 'děti pomalují zeď svítící barvou'],
    karta: { ikona: 'stavba-svitici-malby', titul: 'SVÍTÍCÍ MALBY', jak: 'V městečku najdi pomalovanou zeď. Přijď se podívat i v noci, to malby svítí.', co: 'Zeď malují děti. S každou další oblastí na ní něco přibude.', ukazky: [], obraz: 'mesto-reka', vyrez: [0, 0.3, 1] } },
  'nastavec-dynamo': { dum: 'strojovna', rada: 'okenko', plan: '595', po: 'okenko1', treba: ['sprahlo3', 'blesk1'], cena: { uran: 6, platina: 3 }, da: { nastavec: 'dynamo' }, ceka: 'nástavec Dynamo na povel',
    jmeno: ['Nástavec Dynamo na povel', 'Nástavec Dynamo na povel'], popis: 'Stroj z kotle a blesku jiskry sbírá a ty je pak pustíš všechny naráz.', dar: ['Dynamo na povel', 'jiskry se sbírají a pustíš je naráz'],
    karta: { ikona: 'stavba-nastavec-dynamo', titul: 'DYNAMO NA POVEL', jak: 'Dej nástavec do okénka. V misi pak přetáhni kotel na blesk nebo blesk na kotel.', co: 'Vznikne stroj, který tři tahy pracuje sám. Jiskry teď nepouští hned, ale sbírá je, dokud pracuje. Potom je vypustíš všechny naráz. Ostatní dvojice zůstanou stejné.', ukazky: [] } },
  'retezova-reakce': { dum: 'strojovna', rada: 'dvojice', plan: '596A', po: 'tlakova-komora', zdarma: true, cena: { uran: 0 }, da: { stroj: { reakce: 1 } }, ceka: 'Řetězová reakce',
    jmeno: ['Řetězová reakce', 'Řetězovou reakci'], popis: 'Power-up, který odpálí jiný power-up, dá o ránu víc.', dar: ['Řetězová reakce', 'odpálený power-up dá o ránu víc'],
    karta: { ikona: 'stavba-retezova-reakce', titul: 'ŘETĚZOVÁ REAKCE', jak: 'Funguje sama. Odpal power-up tak, aby zasáhl další.', co: 'Když vrták odpálí nálož, dá nálož čtyři rány místo tří. Vrták zůstane stejně silný. Víc než pět ran takhle nedá žádný power-up.', ukazky: [] } },
  jonas2: { dum: 'ubytovna', plan: '598', po: 'jonas', cena: { uran: 6, platina: 3 }, da: { stroj: { jonas: 2 } }, ceka: 'Jonášova výměna',
    jmeno: ['Jonášova výměna', 'Jonášovu výměnu'], popis: 'Jonáš umí i prohodit dvě celé řady kamenů.', dar: ['Jonášova výměna', 'Jonáš prohodí dvě celé řady kamenů'], vNavodu: 'jonas',
    karta: { ikona: 'stavba-jonas2', titul: 'JONÁŠOVA VÝMĚNA', jak: 'Nasbírej dvanáct modrých kamenů. Ťukni na Jonáše, vyber výměnu a pak ťukni na dvě řady.', co: 'Kameny z první řady budou ve druhé a kameny z druhé v první. Jonáš umí pořád i přitáhnout jeden power-up ke druhému, pokaždé si vybereš. Jonáše si vezmeš na kartě mise.', ukazky: [] } },
  hadice4: { dum: 'vodarna', plan: '601', po: 'hadice3', cena: { uran: 6, platina: 3 }, da: { stroj: { hadice: 4 } }, ceka: 'Hadice 4: odtlačí řadu',
    jmeno: ['Hadice 4', 'Hadici 4'], popis: 'Proud z hadice odtlačí celou řadu kamenů o pole do strany.', dar: ['Hadice 4', 'odtlačí celou řadu kamenů o pole'], vNavodu: 'vodarna1',
    karta: { naradi: 'hadice', ikona: 'hadice', titul: 'HADICE 4', jak: 'Ťukni dole na hadici, vyber řadu a stranu: doleva, nebo doprava.', co: 'Všechny kameny v řadě se posunou o jedno pole. Ten, který na kraji vyjede ven, se vrátí na druhém konci. Věci, skála a odrážeč zůstanou na místě a kameny je přeskočí.', ukazky: [] } },
  pruvod: { plan: '601', cena: { uran: 4, platina: 2 }, misto: { cast: 'ureky', s: [440, 846], v: [200, 1376] }, ceka: 'obraz městečka: průvod po pokořené oblasti',
    jmeno: ['Lampionový průvod', 'Lampionový průvod'], popis: 'Po každé pokořené oblasti projde městečkem průvod se světly.', dar: ['Lampionový průvod', 'oslaví každou pokořenou oblast'],
    karta: { ikona: 'stavba-pruvod', titul: 'LAMPIONOVÝ PRŮVOD', jak: 'Nic dělat nemusíš. Průvod vyrazí sám, až pokoříš další oblast.', co: 'Lidé z městečka si vezmou lampiony a projdou s nimi ulicemi. Lampion je papírová lucerna na tyčce.', ukazky: [], obraz: 'mesto-reka', vyrez: [0, 0.3, 1] } },
  sklenik3: { dum: 'sklenik', plan: '604', po: 'sklenik2', cena: { uran: 6, platina: 3 }, ceka: 'výrobek množivá houba',
    jmeno: ['Skleník 3', 'Skleník 3'], popis: 'Vypěstuješ množivou houbu. Po výbuchu vedle ní vyrostou dvě malé.', dar: ['Množivá houba', 'po výbuchu vyrostou vedle dvě malé'], vNavodu: 'sklenik1',
    karta: { ikona: 'stavba-sklenik3', titul: 'MNOŽIVÁ HOUBA', jak: 'Vypěstuješ ji na kartě mise nebo tady ve Skleníku za jeden díl. V misi ji zasaď na desku.', co: 'Každý tah povyroste a po zásahu vybuchne jako výbušná houba. Hned potom vedle vyrostou dvě malé. Starší houby ze Skleníku můžeš pěstovat dál.', ukazky: [] } },
  svetlusky: { plan: '606', po: 'svitici-zahrada', cena: { uran: 4, platina: 2 }, misto: { cast: 'zalavkou', s: [1480, 636], v: [760, 1090] },
    jmeno: ['Světlušky', 'Světlušky'], popis: 'Nad Svítící zahradou budou létat světlušky a poletí za prstem.', dar: ['Světlušky', 'létají nad zahradou a letí za prstem'],
    karta: { ikona: 'stavba-svetlusky', titul: 'SVĚTLUŠKY', jak: 'V městečku najdi Svítící zahradu za Skleníkem a přejeď nad ní prstem.', co: 'Mezi svítícími houbami létají malí svítící brouci. Kam pohneš prstem, tam poletí za ním.', ukazky: [], obraz: 'mesto-lavka', vyrez: [0, 0.3, 1] } },
};
// Zakázky jsou z návrhu zóny (docs/navrh/oblast-19.md), rozdělené jako ve čtvrté. Čísla jsou odhad, dokud je nezměří bot na skutečných misích.
const veStole = (g) => parseInt(g?.id) >= 577 && parseInt(g.id) <= 608;
const BEZNE = [
  { id: 'uran100', kdo: 'Tavič', co: 'Vytěž celkem 100 kusů uranu.', dily: 2, kdy: '578', splni: (g, m) => m.pocty?.uran >= 100 },
];
export const ZAKAZKY19_NOVE = [
  { id: 'zrcatkosest', kdo: 'Strojník', co: 'Nech odrážeč stát šest tahů na jednom místě.', dily: 1, kdy: '581', ceka: 'počítadlo g.stat.nejStani', splni: (g) => g?.stat.nejStani >= 6 },
  { id: 'dvazlomy', kdo: 'Brusič', co: 'Nech růži rozkvést paprskem, který cestou dvakrát zahnul.', dily: 1, kdy: '584', ceka: 'počítadlo g.stat.nejZlomu', splni: (g) => g?.stat.nejZlomu >= 2 },
  { id: 'dveruze', kdo: 'Zahradník', co: 'Nech rozkvést dvě růže a odrážečem mezi tím ani jednou nepohni.', dily: 1, kdy: '588', ceka: 'počítadlo g.stat.ruziBezHnuti', splni: (g) => g?.stat.ruziBezHnuti >= 2 },
  { id: 'svetlokope', kdo: 'Kovářka', co: 'Nech paprsek, ať sám prokope skálu na tři rány.', dily: 1, kdy: '590', ceka: 'počítadlo g.stat.svetlemTri', splni: (g) => g?.stat.svetlemTri > 0 },
  { id: 'petdvoubarev', kdo: 'Hodinář', co: 'Slož v řadě pět kamenů, které mají dohromady dvě barvy.', dily: 1, kdy: '594', ceka: 'počítadlo g.stat.petDvouBarev', splni: (g) => g?.stat.petDvouBarev > 0 },
  { id: 'tribarvy', kdo: 'Vodařka', co: 'Měj v jednom spojení kameny tří různých barev.', dily: 2, kdy: '597', ceka: 'počítadlo g.stat.nejBarevSpojeni', splni: (g) => g?.stat.nejBarevSpojeni >= 3 },
  { id: 'ruzebez', kdo: 'Učitelka', co: 'Vyhraj misi s růžemi a nepoužij v ní nářadí.', dily: 2, kdy: '600', ceka: 'pole g.maRuze', splni: (g) => !!g?.maRuze && !g.stat.naradi },
];
export const MISTROVSKE19 = [
  { id: 'mStolaDvojice', kdo: 'Hodinář', co: 'Odpal za jednu misi v Zářivé štole šest dvojic power-upů.', splni: (g) => veStole(g) && Object.values(g.stat.dvojic).reduce((a, n) => a + n, 0) >= 6 },
  { id: 'mStolaTahy', kdo: 'Hostinský', co: 'Vyhraj v Zářivé štole, neber si výrobek a nech si aspoň osm tahů.', splni: (g) => veStole(g) && g.tahy >= 8 && !g.vyrobek },
].map((z) => ({ dily: 2, kdy: '583', stoji: 'hostinec3', mistr: true, ...z }));
export const ZAKAZKY19 = [...BEZNE, ...ZAKAZKY19_NOVE, ...MISTROVSKE19];
