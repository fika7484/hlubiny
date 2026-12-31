// Co v městečku přinese desátá oblast, Zkamenělý les: nákupy a zakázky. Význam polí je popsaný v nakupy2.mjs a nakupy3.mjs, pole ceka v nakupy4.mjs. Soubor zatím nikdo nečte. Texty jsou od továrny Texty (docs/navrh/texty-nakupy-10.md).
// Pole dum, plan, po, zdarma a cena patří plánu (docs/navrh/nakupy.json): mění se tam a shodu hlídá node nastroje/tovarna-nakupu.mjs 10 kontrola.
export const NAKUPY10 = {
  ubytovna1: { dum: 'ubytovna', plan: '290', cena: { jantar: 2, med: 1 }, da: { partak: 'bara' },
    jmeno: ['Ubytovna', 'Ubytovnu'], popis: 'Nastěhuje se parťačka Bára. Jede s tebou do mise a mění kámen v nálož.', dar: ['Bára', 'parťačka promění kámen v nálož'],
    karta: { ikona: 'stavba-ubytovna1', titul: 'PARŤAČKA BÁRA', jak: 'Spojuj červené kameny. Po dvanácti je Bára nabitá. Ťukni na ni a pak dvakrát na vybraný kámen.', co: 'Kámen se změní v nálož. Nestojí to tah a jde to nejvýš dvakrát za misi. Když v misi červené nejsou, barvu ukáže kroužek kolem Báry. Jede s tebou jen jeden parťák, vybereš ho na kartě mise.', ukazky: ['bara'], popisky: ['Z KAMENE JE NÁLOŽ'] } },
  matous: { obrazek: 'portret-matous', dum: 'ubytovna', plan: '294A', po: 'ubytovna1', cena: { jantar: 8, med: 4 }, da: { partak: 'matous' },
    jmeno: ['Matouš', 'Matouše'], popis: 'Parťák kovář. Dá ránu skále a zároveň i skalám vedle ní.', dar: ['Matouš', 'parťák dá ránu skále i skalám vedle ní'],
    karta: { ikona: 'portret-matous', titul: 'PARŤÁK MATOUŠ', jak: 'Spojuj žluté kameny. Až jich bude dvanáct, ťukni na Matouše a pak dvakrát na skálu, kterou si vybereš.', co: 'Dá ránu té skále i čtyřem kolem ní, jen ne přes roh. Na brouka v jantaru ani propadliště neplatí. Nestojí to tah a jde to nejvýš dvakrát za misi. Matouše si vybereš na kartě mise.', ukazky: ['matous'], popisky: ['RÁNA PĚTI SKÁLÁM'] } },
  kanarek3: { dum: 'strojovna', rada: 'kanarek', plan: '295A', po: 'stribrna-kridla', zdarma: true, cena: { jantar: 0, med: 0 }, da: { stroj: { kanarek: 3 } },
    jmeno: ['Kanárek 3', 'Kanárka 3'], popis: 'Kanárek dá skále tři rány místo dvou. Když je v ní ruda, přinese ji.', dar: ['Kanárek 3', 'dá tři rány a vezme rudu, pokud tam je'],
    karta: { vznik: true, ikona: 'stavba-kanarek3', titul: 'KANÁREK 3', jak: 'Funguje sám. Kanárka skládáš pořád stejně: čtverec.', co: 'Skála, na kterou kanárek doletí, dostane tři rány. Když je v ní ruda, kanárek ti ji přinese, i když se skála ještě nerozbije. Podruhé už v ní ruda nebude.', ukazky: ['kanarek3'], popisky: ['PŘINESE RUDU I Z CELÉ SKÁLY'] } },
  'domky-vetve': { plan: '296', cena: { jantar: 7, med: 3 }, misto: { cast: 'zalavkou', s: [856, 261, 142], v: [478, 667, 135], skala: .3 /* spodek obrázku je jen skála v mlze, smí za dům i za lampu */, obr: 'domky-ve-vetvich', /* na šířku vede od horního schodu na skálu žebřík, na výšku stojí domky u schodů */ spolu: [{ obr: 'zebrik-k-domkum', s: [836, 287, 78] }] }, rika: [['stavba-domky-vetve', 'Někdo nahoře věší prádlo. Dole prší jen na jednoho.'], ['stavba-domky-vetve', 'Na lávce se potkali dva s kýbly. Oba couvli. Už potřetí.'], ['stavba-domky-vetve', 'Nahoru jel košík s koláčem. Dojel jen košík.'], ['stavba-domky-vetve', 'Zvonek u dveří je veverka. Zvoní, kdy chce.']],
    jmeno: ['Domky ve větvích', 'Domky ve větvích'], popis: 'Mezi kmeny stromů budou viset domky spojené lávkami.', dar: ['Domky ve větvích', 'bydlí v nich rodiny horníků'],
    karta: { ikona: 'stavba-domky-vetve', titul: 'DOMKY VE VĚTVÍCH', jak: 'V městečku přejdi za lávku. Domky visí nahoře mezi stromy a jde na ně ťuknout.', co: 'V domcích bydlí rodiny horníků. Od jednoho domku ke druhému vedou lávky.', ukazky: [], obraz: 'mesto-lavka', vyrez: [0, 0.05, 1] } },
  'jantar-kapka': { dum: 'sklenik', plan: '304A', po: 'sklenik1', cena: { jantar: 5, med: 3 },
    jmeno: ['Jantarová kapka', 'Jantarovou kapku'], popis: 'Naučíš se vyrábět kapku. Schová ti jeden power-up do příští mise.', dar: ['Jantarová kapka', 'schová power-up do příští mise'],
    karta: { ikona: 'stavba-jantar-kapka', titul: 'JANTAROVÁ KAPKA', jak: 'Vyrobíš ji na kartě mise nebo tady ve Skleníku, stojí jeden díl.', co: 'Když vyhraješ a na desce zbudou power-upy, kapka schová ten nejsilnější. Příští misi s ním začneš.', ukazky: ['kapka'], popisky: ['POWER-UP NA PŘÍŠTÍ MISI'] } },
  sedadlo: { dum: 'strojovna', rada: 'sedadlo', plan: '302', po: 'ubytovna1', cena: { jantar: 7, med: 3 }, da: { stroj: { sedadlo: 1 } },
    jmeno: ['Sedadlo spolujezdce', 'Sedadlo spolujezdce'], popis: 'Parťák pojede v bagru vedle tebe a misi začne napůl nabitý.', dar: ['Sedadlo spolujezdce', 'parťák začne misi napůl nabitý'],
    karta: { ikona: 'stavba-sedadlo', titul: 'SEDADLO SPOLUJEZDCE', jak: 'Funguje samo. Stačí vzít s sebou do mise parťáka.', co: 'Parťák má hned na začátku mise polovinu nabití. Druhou polovinu doplníš jako dřív: spojuješ kameny jeho barvy.', ukazky: ['bara'], popisky: ['NABIJE SE DŘÍV'] } },
  vcelin: { plan: '303', cena: { jantar: 6, med: 3 }, misto: { cast: 'zalavkou', s: [1512, 414, 56], v: [606, 542, 52], obr: 'vcelin' /* stojí rovnou na louce pod terasou */ }, rika: [['stavba-vcelin', 'Včelařka naklonila plást. Pes pod ním otevřel pusu.'], ['stavba-vcelin', 'Včely hlasovaly, kdo poletí na lípu. Každá zvedla šest nohou.'], ['stavba-vcelin', 'Jedna včela přiletěla bez pylu. Zdržela se u zmrzliny.'], ['stavba-vcelin', 'Včelařka mluví potichu. Včely jí stejně skáčou do řeči.']],
    jmeno: ['Včelín', 'Včelín'], popis: 'Na louce budou úly. Ťukni na ně a včelařka ti ukáže plást s medem.', dar: ['Včelín', 'včelařka ti ukáže plást s medem'],
    karta: { ikona: 'stavba-vcelin', titul: 'VČELÍN', jak: 'V městečku přejdi za lávku a ťukni na úly na louce.', co: 'Včelařka ti ukáže plást. To jsou voskové komůrky, do kterých včely ukládají med.', ukazky: [], obraz: 'mesto-lavka', vyrez: [0, 0.05, 1] } },
  tesarna3: { dum: 'tesarna', plan: '299A', po: 'tesarna2', cena: { jantar: 7, med: 3 }, da: { stroj: { tesarna: 3 } },
    jmeno: ['Tesárna 3', 'Tesárnu 3'], popis: 'Všechny trámy pustíš naráz a rány na stejném místě se sečtou.', dar: ['Tesárna 3', 'trámy pustíš všechny naráz'],
    karta: { naradi: 'tram', ikona: 'stavba-tesarna3', titul: 'TESÁRNA 3', jak: 'Podepři věci několika trámy. Pak ťukni dvakrát na kterýkoli trám.', co: 'Pustí se všechny najednou. Když dvě věci dopadnou na stejné místo, jejich rány se sečtou.', ukazky: ['tesarna3'], popisky: ['TRÁMY PUSTÍŠ NARÁZ'] } },
  ema: { obrazek: 'portret-ema', dum: 'ubytovna', plan: '309A', po: 'ubytovna1', cena: { jantar: 7, med: 4 }, da: { partak: 'ema' },
    jmeno: ['Ema', 'Emu'], popis: 'Parťačka geoložka zkoumá kameny. Až šest jich přebarví na jinou barvu.', dar: ['Ema', 'parťačka přebarví až šest kamenů'],
    karta: { ikona: 'portret-ema', titul: 'PARŤAČKA EMA', jak: 'Spojuj fialové kameny. Až jich bude dvanáct, ťukni na Emu, pak na kámen a vyber, jakou barvu má dostat.', co: 'Přebarví se až šest nejbližších kamenů stejné barvy, jako je ten, na který ťukneš. Spojení, které tím vznikne, se počítá. Nestojí to tah, nejvýš dvakrát za misi. Emu si vybereš na kartě mise.', ukazky: ['ema'], popisky: ['AŽ ŠEST KAMENŮ JINÉ BARVY'] } },
  'pilovy-list': { dum: 'strojovna', rada: 'vrtak', plan: '308A', po: 'vrtak3', zdarma: true, cena: { jantar: 0, med: 0 }, da: { stroj: { pily: 1 } },
    jmeno: ['Pilový list', 'Pilový list'], popis: 'Vrták bude mít po stranách pily. Dají ránu i skále vedle jeho dráhy.', dar: ['Pilový list', 'vrták dá ránu i skále vedle dráhy'],
    karta: { ikona: 'stavba-pilovy-list', titul: 'PILOVÝ LIST', jak: 'Funguje sám. Vrták skládáš pořád stejně: čtyři v řadě.', co: 'Vrták jede jako dřív. Pily navíc dají ránu tomu, co je hned vedle jeho cesty: skále, vratům i drúzám. Na brouka v jantaru pily neplatí. Fungují i u dvojic s vrtákem.', ukazky: ['pily'], popisky: ['RÁNA I VEDLE DRÁHY'] } },
  'nastavec-pousteni': { dum: 'strojovna', rada: 'okenko', plan: '314A', po: 'okenko1', treba: ['vrtak1', 'naloz1'], cena: { jantar: 7, med: 3 }, da: { nastavec: 'pousteni' },
    jmeno: ['Nástavec Puštěná nálož', 'Nástavec Puštěná nálož'], popis: 'Vrták spojený s náloží ji pustí u první skály a sám jede dál.', dar: ['Puštěná nálož', 'vrták pustí nálož u první skály'],
    karta: { ikona: 'stavba-nastavec-pousteni', titul: 'PUŠTĚNÁ NÁLOŽ', jak: 'Dej nástavec do okénka. V misi pak přetáhni vrták na nálož.', co: 'Vrták veze nálož jen k první skále nebo vratům. Tam ji pustí, ona hned vybuchne a vrták jede dál. Ostatní dvojice zůstanou stejné.', ukazky: ['pousteni'], popisky: ['NÁLOŽ PUSTÍ U PRVNÍ SKÁLY'] } },
  skola: { plan: '313', cena: { jantar: 7, med: 3 }, misto: { cast: 'uveze', s: [1520, 370, 164], v: [192, 610, 159], skala: .31, obr: 'skola', kusy: [{ kresli: 'tabule', x0: .24, x1: .525, y0: .444, y1: .531 }], /* chodníček od dveří ke schodům */ spolu: [{ obr: 'terasa-pod-dum', chodnik: true, vzadu: true, v: [262, 578, 26] }] }, rika: [['stavba-skola', 'Na tabuli je mapa dolu.'], ['stavba-skola', 'Můj sloh: Popel je šedý. Konec. Dostal jsem za něj hvězdičku.', '458']],
    jmeno: ['Škola', 'Školu'], popis: 'Učitelka bude učit děti a na tabuli uvidíš, kde v dole právě jsi.', dar: ['Škola', 'na tabuli je mapa dolu'],
    karta: { ikona: 'stavba-skola', titul: 'ŠKOLA', jak: 'V městečku přejdi k věži, najdi Školu a podívej se na tabuli.', co: 'Učitelka tu má třídu a děti. Na tabuli je mapa celého dolu a na ní místo, kde právě jsi.', ukazky: [], obraz: 'mesto', vyrez: [0, 0.1, 1] } },
  lafeta: { dum: 'strojovna', rada: 'lafeta', plan: '312', cena: { jantar: 7, med: 3 }, da: { stroj: { lafeta: 1 } },
    jmeno: ['Lafeta', 'Lafetu'], popis: 'Jednou za misi otočíš hotový vrták. Nestojí to tah.', dar: ['Lafeta', 'jednou za misi otočíš hotový vrták'],
    karta: { ikona: 'stavba-lafeta', titul: 'LAFETA', jak: 'Ťukni na vrták a pak na kolečko se zatočenou šipkou. Tah to nestojí.', co: 'Jednou za misi změníš směr vrtáku ze svislého na vodorovný nebo naopak.', ukazky: ['lafetaOtoc'], popisky: ['OTOČ A ODPAL'] } },
  letokruhy: { plan: '317', cena: { jantar: 6, med: 3 }, misto: { cast: 'zalavkou', s: [611, 598, 134], v: [246, 947, 106], skala: .27, obr: 'rez-kmenem', kusy: [{ kresli: 'letokruhy', stred: [.537, .355], r: .337 }] }, rika: [['stavba-letokruhy', 'Zatím tu není ani jeden letokruh. Přibude za každou prokopanou oblast.']],
    jmeno: ['Řez kmenem', 'Řez kmenem'], popis: 'Na obřím uříznutém kmeni bude kruh za každou dohranou oblast.', dar: ['Řez kmenem', 'každý kruh je jedna dohraná oblast'],
    karta: { ikona: 'stavba-letokruhy', titul: 'ŘEZ KMENEM', jak: 'V městečku přejdi za lávku, najdi obří kmen a ťukni na některý kruh.', co: 'Kruhům v kmeni se říká letokruhy. Tady každý patří jedné dohrané oblasti a po ťuknutí ti řekne, co se ti v ní přihodilo.', ukazky: [], obraz: 'mesto-lavka', vyrez: [0, 0.3, 1] } },
  feda: { obrazek: 'portret-feda', dum: 'ubytovna', plan: '316A', po: 'ubytovna1', cena: { jantar: 7, med: 3 }, da: { partak: 'feda' },
    jmeno: ['Féďa', 'Féďu'], popis: 'Parťák krtek dá ránu až třem skálám cestou k věci nebo ke kostře.', dar: ['Féďa', 'parťák hrabe k věci, kterou vybereš'],
    karta: { ikona: 'portret-feda', titul: 'PARŤÁK FÉĎA', jak: 'Spojuj zelené kameny. Až jich bude dvanáct, ťukni na Féďu a pak dvakrát na věc nebo kostru ve skále.', co: 'Hrabe tudy, kde je skal a vrat nejmíň, a třem dá ránu. Brouka v jantaru obejde. Když je skal míň, zbylé rány propadnou. Nestojí to tah a jde to nejvýš dvakrát za misi. Féďu si vybereš na kartě mise.', ukazky: ['feda'], popisky: ['TŘI SKÁLY NA CESTĚ K VĚCI'] } },
};
// Zakázky jsou z návrhu zóny (docs/navrh/oblast-10.md), rozdělené jako ve čtvrté. Čísla jsou odhad, dokud je nezměří bot na skutečných misích.
const vLese = (g) => parseInt(g?.id) >= 289 && parseInt(g.id) <= 320;
const BEZNE = [
  { id: 'jantar100', kdo: 'Tavič', co: 'Vytěž celkem 100 kusů jantaru.', dily: 4, kdy: '290', splni: (g, m) => m.pocty?.jantar >= 100 },
  { id: 'lafetavrat', kdo: 'Strojník', co: 'Otoč Lafetou vrták a otevři jím vrata.', dily: 2, kdy: '315', stoji: 'lafeta', splni: (g) => g?.stat.lafetaVrat > 0 },
];
export const ZAKAZKY10_NOVE = [
  { id: 'partakdvakrat', kdo: 'Kovářka', co: 'Zavolej parťáka dvakrát v jedné misi.', dily: 2, kdy: '292', stoji: 'ubytovna1', splni: (g) => g?.stat.partak >= 2 },
  { id: 'broukjednim', kdo: 'Brusič', co: 'Obarvi brouka v jantaru. Ještě v tom tahu ho pusť.', dily: 2, kdy: '293', splni: (g) => g?.stat.broukTahem > 0 },
  { id: 'dvabrouci', kdo: 'Učitelka', co: 'Pusť z jantaru dva brouky jedním spojením.', dily: 2, kdy: '298', splni: (g) => g?.stat.nejBrouku >= 2 },
  { id: 'broucibarvou', kdo: 'Zahradník', co: 'Vyhraj misi s brouky a pouštěj je jen spojením kamenů.', dily: 4, kdy: '300', splni: (g) => !!g?.maBrouky && !g.stat.broukuSilou },
  { id: 'kostraodkryj', kdo: 'Střelmistrová', co: 'Odkryj čtyři pole kostry jedním power-upem.', dily: 2, kdy: '313', splni: (g) => g?.stat.nejOdkryto >= 4 },
  { id: 'kostratri', kdo: 'Tesař', co: 'Až kostra vstane, rozbij padajícími sloupci tři skály.', dily: 2, kdy: '314', splni: (g) => g?.stat.nejKostrou >= 3 },
  { id: 'ctyripartaci', kdo: 'Hostinský', co: 'Vyhraj postupně se čtyřmi různými parťáky.', dily: 4, kdy: '318', stoji: ['ubytovna1', 'matous', 'ema', 'feda'], splni: (g, m) => Object.keys(m?.partaci ?? {}).length >= 4 },
];
export const MISTROVSKE10 = [
  { id: 'mLesTahy', kdo: 'Hostinský', co: 'Vyhraj ve Zkamenělém lese, neber si výrobek a nech si aspoň deset tahů.', splni: (g) => vLese(g) && g.tahy >= 10 && !g.vyrobek },
  { id: 'mLesTah', kdo: 'Kovářka', co: 'Rozbij ve Zkamenělém lese šestnáct polí skály jedním tahem.', splni: (g) => vLese(g) && g.stat.nejTah >= 16 },
].map((z) => ({ dily: 4, kdy: '295', stoji: 'hostinec3', mistr: true, ...z }));
export const ZAKAZKY10 = [...BEZNE, ...ZAKAZKY10_NOVE, ...MISTROVSKE10];
