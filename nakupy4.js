// Co v městečku přinese čtvrtá oblast, Uhelná sloj: nákupy a zakázky. Význam polí je popsaný v nakupy2.mjs a nakupy3.mjs. Soubor zatím nikdo nečte: do hry přijde polem nakupy a zakazky v řádku oblasti (oblasti.mjs).
// Pole dum, plan, po, zdarma a cena patří plánu (docs/navrh/nakupy.json): mění se tam a shodu hlídá node nastroje/tovarna-nakupu.mjs 4 kontrola.
// ceka: 'co chybí' = pravidlo nebo kresba, na které nákup nebo zakázka stojí, ještě není. veHre() ve stavba.mjs je do té doby schová; kdo pravidlo dodá, pole smaže a doplní ukázky do karty. Seznam je v docs/navrh/mestecko-4-6.md.
export const NAKUPY4 = {
  lamparna1: { dum: 'lamparna', plan: '98', cena: { uhli: 2, zelezo: 1 }, da: { naradi: { svetlice: 1 } },
    jmeno: ['Lampárna', 'Lampárnu'], popis: 'Dostaneš světlici. Označíš s ní skálu a kanárci poletí tam.', dar: ['Světlice', 'ukáže kanárkům, kam mají letět'],
    karta: { naradi: 'svetlice', ikona: 'svetlice', titul: 'SVĚTLICE', jak: 'Ťukni dole na světlici a pak dvakrát na skálu. Tah to nestojí.', co: 'Dokud ta skála stojí, poletí na ni každý kanárek, i ten, který vyletí ze skály. Nová světlice nahradí starou.', ukazky: ['svetlice1'], popisky: ['KANÁREK LETÍ ZA SVĚTLICÍ'] } },
  svetlomety1: { dum: 'strojovna', rada: 'svetlomety', plan: '120', po: 'vez2', cena: { uhli: 7, zelezo: 4 }, da: { stroj: { svetlomety: 1 } },
    jmeno: ['Světlomety', 'Světlomety'], popis: 'Nad deskou uvidíš, kde z příštích kamenů sám vznikne power-up.', dar: ['Světlomety', 'ukážou, kde sám vznikne power-up'],
    karta: { ikona: 'stavba-svetlomety1', titul: 'SVĚTLOMETY', jak: 'Fungují samy. Než zahraješ tah, podívej se nad desku.', co: 'Když se z příštích kamenů sám složí power-up, rozsvítí se místo, kde vznikne.', ukazky: ['svetlomety1'], popisky: ['TADY VZNIKNE POWER-UP'] } },
  blesk2: { dum: 'strojovna', rada: 'blesk', plan: '103A', po: 'blesk1', zdarma: true, cena: { uhli: 0, zelezo: 0 }, da: { stroj: { blesk: 2 } },
    jmeno: ['Blesk 2', 'Blesk 2'], popis: 'Blesk udeří do pěti skal a každé dá dvě rány.', dar: ['Blesk 2', 'udeří do pěti skal dvěma ranami'],
    karta: { vznik: true, ikona: 'blesk', titul: 'BLESK 2', jak: 'Blesk skládáš pořád stejně: jednou výměnou dvě trojice.', co: 'Místo tří skal zasáhne pět nejtvrdších a každé dá dvě rány.', ukazky: ['blesk2'], popisky: ['PĚT SKAL, KAŽDÉ DVĚ RÁNY'] } },
  kominy: { plan: '104', cena: { uhli: 5, zelezo: 2 }, misto: { cast: 'uveze', s: [620, 850], v: [730, 1296] },
    jmeno: ['Kouřící komíny', 'Kouřící komíny'], popis: 'Ze všech komínů půjde kouř. Ťukni na komín a vyfoukne kroužek.', dar: ['Kouřící komíny', 'v domech se topí a z komínů jde kouř'],
    karta: { ikona: 'stavba-kominy', titul: 'KOUŘÍCÍ KOMÍNY', jak: 'V městečku ťukni na kterýkoli komín.', co: 'V domech se topí uhlím. Z každého komína jde kouř a po ťuknutí z něj vyletí kroužek.', obraz: 'mesto', vyrez: [0, 0.1, 1], ukazky: [] } },
  krumpac4: { dum: 'kovarna', plan: '106', po: 'krumpac3', cena: { uhli: 9, zelezo: 4 }, da: { stroj: { krumpac: 4 } },
    jmeno: ['Krumpáč 4', 'Krumpáč 4'], popis: 'Když krumpáčem udeříš do rudy, vytěžíš celou žílu.', dar: ['Krumpáč 4', 'jednou ranou vytěží celou žílu'],
    karta: { naradi: 'krumpac', ikona: 'stavba-krumpac4', titul: 'KRUMPÁČ 4', jak: 'Ťukni na krumpáč a pak dvakrát na pole s rudou.', co: 'Vytěží celou žílu, tedy všechnu rudu, která na sebe navazuje. Do skály bez rudy bije jako dřív.', ukazky: ['krumpac4'], popisky: ['CELÁ ŽÍLA NARÁZ'] } },
  klec2: { uzitek: false, dum: 'strojovna', rada: 'klec', plan: '106A', po: 'klec', cena: { uhli: 6, zelezo: 3 }, da: { stroj: { klec: 2 } },
    jmeno: ['Klec 2', 'Klec 2'], popis: 'Uneseš víc rudy a ta z pádu se počítá třikrát.', dar: ['Klec 2', 'ruda rozbitá pádem platí třikrát'],
    karta: { ikona: 'bedna', titul: 'KLEC 2', jak: 'Funguje sama. Odkryj věc, která má pod sebou rudu.', co: 'Ruda z pádu se počítá třikrát a z jedné mise jí uneseš víc.', ukazky: ['klec2'], popisky: ['RUDA KRÁT TŘI'] } },
  korunka2: { uzitek: 2, dum: 'strojovna', rada: 'korunka', plan: '102A', po: 'korunka', cena: { uhli: 8, zelezo: 4 }, da: { stroj: { korunka: 2 } },
    jmeno: ['Korunka 2', 'Korunku 2'], popis: 'Korunka ubere ránu i dvěma skalám vedle.', dar: ['Korunka 2', 'ubere ránu i dvěma sousedům'], pomaha: 13,
    karta: { ikona: 'hlavice', titul: 'KORUNKA 2', jak: 'Před prvním tahem mise ťukni dvakrát na jedno pole skály.', co: 'Prorazí ho a navíc dá ránu dvěma skalám vedle. Skálu na tři rány ani vrata neprorazí.', ukazky: ['korunka2'], popisky: ['PŘED PRVNÍM TAHEM'] } },
  karbidka: { dum: 'lamparna', plan: '109A', po: 'lamparna1', cena: { uhli: 6, zelezo: 3 },
    jmeno: ['Karbidka', 'Karbidku'], popis: 'Naučíš se vyrábět hornickou lampu. Ve tmě ukáže, co je ve skále.', dar: ['Karbidka', 'vyrobíš si lampu do zhaslých chodeb'],
    karta: { ikona: 'stavba-karbidka', titul: 'KARBIDKA', jak: 'Vyrobíš si ji na kartě mise nebo tady v Lampárně, stojí jeden díl.', co: 'Ve zhaslé chodbě hned uvidíš celou desku: co vězí ve skále i kolik ran která skála vydrží.', ukazky: ['karbidka'], popisky: ['TMA JE PRYČ'] } },
  'uhelne-voziky': { plan: '114', cena: { uhli: 5, zelezo: 2 }, misto: { cast: 'uveze', s: [894, 788, 50], v: [500, 992, 62], obr: 'uhelny-vozik', kresli: 'nic' },
    jmeno: ['Uhelné vozíky', 'Uhelné vozíky'], popis: 'Od šachty budou jezdit vozíky s uhlím. Ťukni na vozík a vysype se.', dar: ['Uhelné vozíky', 'od šachty jezdí vozíky s uhlím'],
    karta: { ikona: 'stavba-uhelne-voziky', titul: 'UHELNÉ VOZÍKY', jak: 'V městečku ťukni na vozík, který zrovna jede.', co: 'Vozíky vyjíždějí ze šachty. Ten, na který ťukneš, vysype uhlí a jede dál prázdný.', obraz: 'mesto', vyrez: [0, 0.3, 1], ukazky: [] } },
  korunka3: { dum: 'strojovna', rada: 'korunka', plan: '115A', po: 'korunka2', zdarma: true, cena: { uhli: 0, zelezo: 0 }, da: { stroj: { korunka: 3 } },
    jmeno: ['Korunka 3', 'Korunku 3'], popis: 'Na místě vrtu zůstane kámen barvy, kterou si vybereš.', dar: ['Korunka 3', 'po vrtu zůstane kámen tvojí barvy'],
    karta: { ikona: 'hlavice', titul: 'KORUNKA 3', jak: 'Před prvním tahem mise ťukni dvakrát na pole skály a dole vyber barvu.', co: 'Prorazí skálu nejvýš na dvě rány a na prázdném místě zůstane kámen té barvy. Hodí se třeba k drúze.', ukazky: ['korunka3'], popisky: ['VRT A TVOJE BARVA'] } },
  dlazba: { plan: '112A', cena: { uhli: 5, zelezo: 2 }, misto: { cast: 'uveze', s: [1010, 856], v: [380, 1408] },
    jmeno: ['Dlážděná ulice', 'Dlážděnou ulici'], popis: 'Uprostřed náměstí vznikne z dlažby velké ozubené kolo.', dar: ['Dlážděná ulice', 'na náměstí přibude kolo z barevné dlažby'],
    karta: { ikona: 'stavba-dlazba', titul: 'DLÁŽDĚNÁ ULICE', jak: 'Nic dělat nemusíš. Najdeš ji v městečku pod věží.', co: 'Vyšlapané kameny nahradí nová dlažba a uprostřed náměstí z ní bude veliké ozubené kolo.', obraz: 'mesto', vyrez: [0, 0.3, 1], ukazky: [] } },
  svetlice2: { dum: 'lamparna', plan: '122A', po: 'lamparna1', cena: { uhli: 10, zelezo: 5 }, da: { stroj: { svetlice: 2 } },
    jmeno: ['Světlice 2', 'Světlici 2'], popis: 'Blesk míří nejdřív k ní. Sonar tam zasáhne navíc. Svítí i kolem.', dar: ['Světlice 2', 'řídí se podle ní i Blesk a sonar'], vNavodu: 'lamparna1',
    karta: { naradi: 'svetlice', ikona: 'svetlice', titul: 'SVĚTLICE 2', jak: 'Světlici pokládáš pořád stejně, dvěma ťuknutími na skálu.', co: 'Blesk udeří do skal u světlice jako první a sonar je zasáhne navíc. Ve zhaslé chodbě světlice rozsvítí čtverec 5 × 5 polí.', ukazky: ['svetlice2'], popisky: ['BLESK MÍŘÍ KE SVĚTLICI'] } },
  bomba3: { dum: 'pracharna', plan: '125A', po: 'bomba2', cena: { uhli: 9, zelezo: 4 }, da: { stroj: { bomba: 3 } },
    jmeno: ['Přívěs na bombu', 'Přívěs na bombu'], popis: 'Bombu položíš na power-up. Pojede s ním a vybuchne na konci.', dar: ['Přívěs na bombu', 'power-up odveze bombu s sebou'],
    karta: { naradi: 'bomba', ikona: 'stavba-bomba3', titul: 'PŘÍVĚS NA BOMBU', jak: 'Ťukni na bombu a pak dvakrát na hotový power-up.', co: 'Bomba na něm počká. Až power-up odpálíš, vybuchne tam, kde dojede nebo doletí.', ukazky: ['bomba3'], popisky: ['BOMBA VYBUCHNE V CÍLI'] } },
  'kamna-hornici': { plan: '124', cena: { uhli: 5, zelezo: 2 }, misto: { cast: 'uveze', s: [1290, 843, 128], v: [757, 1472, 130], obr: 'pristresek-kamna' }, rika: [['npc-hornik', 'Vyhrává Horník. Hraje se o uhlí a už ho má plné kapsy.'], ['npc-hornice', 'Vyhrává Hornice. Tváří se, že o nic nejde. Jde o všechno.'], ['npc-pes', 'Vyhrává Pes. Nikdo nechápe jak, ani on.'], ['npc-kutil', 'Nevyhrává nikdo. Kutil zase spočítal karty a jedna chybí.'], ['uhli', 'Vyhrávají kamna. Karty dnes padaly do ohně.'], ['uhli', 'Hraje se potichu. Kdo se zasměje, přikládá.']],
    jmeno: ['Přístřešek s kamny', 'Přístřešek s kamny'], popis: 'Horníci v něm po směně hrají karty. Ťukni a uvidíš, kdo vyhrává.', dar: ['Přístřešek s kamny', 'horníci v něm po směně hrají karty'],
    karta: { ikona: 'stavba-kamna-hornici', titul: 'PŘÍSTŘEŠEK S KAMNY', jak: 'V městečku ťukni na přístřešek vedle Prachárny.', co: 'Pokaždé se dozvíš, kdo zrovna vyhrává.', obraz: 'mesto', vyrez: [0, 0.3, 1], ukazky: [] } },
  'ocelove-lano': { dum: 'vez', plan: '112', cena: { uhli: 5, zelezo: 3 }, da: { stroj: { lano: 1 } },
    jmeno: ['Ocelové lano', 'Ocelové lano'], popis: 'Výtah ti přiveze první kus nářadí už po čtyřech tazích.', dar: ['Ocelové lano', 'první nářadí přijede dřív'],
    karta: { ikona: 'stavba-ocelove-lano', titul: 'OCELOVÉ LANO', jak: 'Funguje samo. Na liště nářadí vidíš, za kolik tahů výtah přijede.', co: 'Výtah doplňuje nářadí. První kus přiveze po čtyřech tazích místo šesti. Další jezdí jako dřív.', obraz: 'detail-vez', vyrez: [0, 0, 1], ukazky: [] } },
};
// Zakázky: pole jako v nakupy3.mjs, ceka jako u nákupů. Čísla v zakázkách jsou odhad, dokud je nezměří bot na skutečných misích.
const vSloji = (g) => parseInt(g?.id) >= 97 && parseInt(g.id) <= 128;
// Zakázky jsou z návrhu zóny (docs/navrh/oblast-4.md). Co umí hra spočítat už teď, je v BEZNE, zbytek čeká na počítadla. Po zkoušce prvních misí se můžou změnit.
const BEZNE = [
  { id: 'uhli100', kdo: 'Tavič', co: 'Vytěž celkem 100 kusů uhlí.', dily: 2, kdy: '98', splni: (g, m) => m.pocty?.uhli >= 100 },
  { id: 'ctverakamna', kdo: 'Hostinský', co: 'V misi 111 jsou čtvera malá kamna. Dones je.', dily: 2, kdy: '109', deska: (m) => m.id === '111', splni: (g, m, h) => !!h['111'] },
];
export const ZAKAZKY4_NOVE = [
  { id: 'trilampy', kdo: 'Lampář', co: 'Rozsviť v jedné misi všechny dílky na třech lampách.', dily: 2, kdy: '113', deska: (m) => m.prekazky?.lampa?.length >= 3, splni: (g) => g?.stat.lamp >= 3 }, // lampa se počítá až s třetím dílkem; Karbidka dílky nerozsvěcí
  { id: 'potme', kdo: 'Učitelka', co: 'Vyhraj misi, ve které jsou lampy, a nerozsviť na nich ani jeden dílek.', dily: 2, kdy: '103', splni: (g) => !!g?.maLampy && !g.stat.dilku },
  { id: 'petskal', kdo: 'Střelmistrová', co: 'Zasáhni jedním Bleskem pět skal.', dily: 2, kdy: '104', stoji: 'blesk2', splni: (g) => g?.stat.nejBlesk >= 5 },
  { id: 'pettmavych', kdo: 'Kovářka', co: 'Rozbij jedním tahem pět skal, na kterých ještě leží tma.', dily: 2, kdy: '105', splni: (g) => g?.stat.nejTmavych >= 5 },
  { id: 'retezsdruzou', kdo: 'Brusič', co: 'Přetrhni řetěz spojením, které rozbije i drúzu.', dily: 2, kdy: '121', splni: (g) => g?.stat.retezSDruzou > 0 },
  { id: 'triretezy', kdo: 'Strojník', co: 'Přetrhni tři řetězy jedním tahem.', dily: 2, kdy: '122', splni: (g) => g?.stat.nejRetezu >= 3 }, // dlouhý řetěz se počítá jako jeden, ne po článcích
];
export const MISTROVSKE4 = [
  { id: 'mSlojTahy', kdo: 'Hostinský', co: 'Vyhraj v Uhelné sloji, neber si výrobek a nech si aspoň osm tahů.', splni: (g) => vSloji(g) && g.tahy >= 8 && !g.vyrobek },
  { id: 'mSlojTah', kdo: 'Kovářka', co: 'Rozbij v Uhelné sloji čtrnáct polí skály jedním tahem.', splni: (g) => vSloji(g) && g.stat.nejTah >= 14 },
].map((z) => ({ dily: 4, kdy: '103', stoji: 'hostinec3', mistr: true, ...z }));
export const ZAKAZKY4 = [...BEZNE, ...ZAKAZKY4_NOVE, ...MISTROVSKE4];
