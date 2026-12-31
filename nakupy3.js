// Co v městečku přinesla třetí oblast, Krystalová dutina: nákupy a zakázky. Význam polí je popsaný v nakupy2.mjs. Kostru vyrobila nastroje/tovarna-nakupu.mjs z plánu.
// Pole dum, plan, po, zdarma a cena patří plánu (docs/navrh/nakupy.json): mění se tam a shodu hlídá node nastroje/tovarna-nakupu.mjs 3 kontrola. Karty a účinek výbavy jsou ve vybava3.mjs, Blesku v prekazky.mjs.
// Nová pole: samChybi: co řekne karta mise, když z výbavy chybí jen tohle a bez toho se dá hrát; jinak platí obecné „Bez lepší výbavy to půjde hodně ztuha.“ · misto = kde nákup stojí v obraze [x, y nohou, výška], bez obr je tam jen kolík s plánkem · rozsviti: čísla lamp, které nákup rovnou rozsvítí [od, do) · rika: co věc na ulici, nebo člověk, který s ní přišel (kdy: 'nakup:…' v mestecko3.mjs), po ťuknutí ukáže a řekne [obrázek, věta], pokaždé další a po poslední zase první
import { KARTY_VYBAVY as K } from './vybava3.js'; import { PREKAZKY } from './prekazky.js';
export const NAKUPY3 = {
  blesk1: { uzitek: 9, obrazek: 'blesk', dum: 'strojovna', rada: 'blesk', plan: '66', cena: { krystal: 3, zelezo: 3 }, da: PREKAZKY.blesk.da,
    jmeno: ['Blesk', 'Blesk'], popis: 'Vznikne, když jednou výměnou uděláš dvě trojice.', dar: PREKAZKY.blesk.dar, pomaha: 14, samChybi: 'Ve Strojovně můžeš odemknout Blesk.', vNavodu: 'zaklad-blesk',
    karta: PREKAZKY.blesk.karta },
  hostinec3: { dum: 'hostinec', plan: '67A', po: 'hostinec2', cena: { krystal: 5, zelezo: 3 },
    jmeno: ['Hostinec 3', 'Hostinec 3'], popis: 'Na tabuli přibudou mistrovské zakázky. Jsou těžší, každá je za čtyři díly.', dar: ['Hostinec 3', 'mistrovské zakázky, každá za čtyři díly'],
    karta: { ikona: 'stavba-hostinec3', titul: 'HOSTINEC 3', jak: 'V Hostinci otevři ZAKÁZKY. Mistrovská visí vždycky první a má zlatý nápis.', co: 'Je těžší než ostatní, zato za ni dostaneš čtyři hotové díly.', ukazky: [], obraz: 'detail-hostinec', vyrez: [0, 0, 1] } },
  podvozek2: { uzitek: 9, dum: 'strojovna', rada: 'podvozek', plan: '69', po: 'podvozek', cena: { krystal: 8, zelezo: 4 }, da: { stroj: { podvozek: 2 } },
    jmeno: ['Podvozek 2', 'Podvozek 2'], popis: 'Věc při pádu udeří i do sousedních sloupců, o 1 slaběji.', dar: ['Podvozek 2', 'pád zasáhne i sousední sloupce, jen slaběji'], pomaha: 11,
    karta: { ikona: 'kolo', titul: 'PODVOZEK 2', jak: 'Funguje sám. Odkryj věc, nad kterou stojí kameny.', co: 'Pád udeří i do sloupce vlevo a vpravo, jen o jednu ránu slaběji.', ukazky: ['podvozek2'], popisky: ['ÚDER I VEDLE'] } },
  sonar3: { uzitek: 4, dum: 'strojovna', rada: 'sonar', plan: '71A', po: 'sonar2', zdarma: true, cena: { krystal: 0, zelezo: 0 }, da: K.sonar3.da,
    jmeno: ['Sonar 3', 'Sonar 3'], popis: 'Sonar dá dvě rány a dosáhne i na skálu ob jedno pole.', dar: K.sonar3.dar, vNavodu: 'sonar',
    karta: K.sonar3 },
  'krystalove-lampy': { plan: '72', cena: { krystal: 4, zelezo: 2 }, misto: { cast: 'uveze', s: [1180, 700], v: [398, 1446] }, rozsviti: [0, 10],
    jmeno: ['Krystalové lampy', 'Krystalové lampy'], popis: 'Deset lamp na hlavní cestě bude svítit krystalem. Ťuknutím jim změníš barvu.', dar: ['Krystalové lampy', 'hlavní cesta bude svítit krystalem'],
    karta: { ikona: 'stavba-krystalove-lampy', titul: 'KRYSTALOVÉ LAMPY', jak: 'V městečku ťukni na kteroukoli lampu na hlavní cestě.', co: 'Deset lamp se rozsvítí krystalem. Každé ťuknutí jim změní barvu: tyrkysová, mátová, růžová a medová.', ukazky: [], obraz: 'mesto', vyrez: [0, 0.22, 1] } },
  brusirna1: { strazci: 12, dum: 'brusirna', plan: '74A', cena: { krystal: 10, zelezo: 5 }, da: K.brusirna1.da,
    jmeno: ['Brusírna', 'Brusírnu'], popis: 'Dostaneš brus. Udělá z kamene duhový, který se spojí s každou barvou.', dar: K.brusirna1.dar, pomaha: 15,
    karta: K.brusirna1 },
  'kniha-dvojic': { dum: 'hostinec', plan: '76', po: 'dvojice1', cena: { krystal: 5, zelezo: 2 },
    jmeno: ['Kniha dvojic', 'Knihu dvojic'], popis: 'Najdeš v ní dvojice, které jsi už složil. Každou si tu přehraješ.', dar: ['Kniha dvojic', 'přehraješ si dvojice, které jsi složil'],
    karta: { ikona: 'stavba-kniha-dvojic', titul: 'KNIHA DVOJIC', jak: 'V Hostinci ťukni na záložku KNIHA a vyber si dvojici.', co: 'Jsou v ní všechny dvojice power-upů, které jsi kdy složil. Pět míst čeká na dvojice s Bleskem.', ukazky: [], obraz: 'detail-hostinec', vyrez: [0, 0, 1] } },
  kanarek2: { strazci: 8, uzitek: 10, dum: 'strojovna', rada: 'kanarek', plan: '77A', po: 'kridla', cena: { krystal: 9, zelezo: 4 }, da: { stroj: { kanarek: 2 } },
    jmeno: ['Kanárek 2', 'Kanárka 2'], popis: 'Kanárek rozbije i tvrdou skálu jedinou ranou.', dar: ['Kanárek 2', 'ptáček rozbije i tvrdou skálu'], pomaha: 4,
    karta: { vznik: true, ikona: 'kanarek', titul: 'KANÁREK 2', jak: 'Kanárka skládáš pořád stejně: čtverec dva krát dva.', co: 'Tvrdou skálu s nýty rozbije jedinou ranou, v cíli i při vzletu.', ukazky: ['kanarekSloz', 'kanarek2Let'] } },
  'stanek-krystaly': { plan: '79', cena: { krystal: 4, zelezo: 2 }, misto: { cast: 'zalavkou', s: [850, 832, 160], v: [470, 1440, 200], obr: 'stanek-krystaly' },
    jmeno: ['Stánek s krystaly', 'Stánek s krystaly'], popis: 'Brusič si za lávkou otevře stánek. Ťukni na něj a poví ti o kamenech.', dar: ['Stánek s krystaly', 'brusič, který ví všechno o kamenech'],
    rika: [['modry', 'Modrý kámen má tvar kapky. Pořád se ho někdo pokouší vypít.'], ['zeleny', 'Zelený má osm rohů. Když nemůžu usnout, počítám je.'], ['zluty', 'Žlutý stojí celý den na špičce. Já to vydržím sotva minutu.'], ['fialovy', 'Fialový má šest stran jako komůrka v medové plástvi. Dneska je vyprodaný.'], ['cerveny', 'Červený má tři rohy a všechny píchají. Proto ho na pultě nemám.'], ['krystal', 'Tenhle krystal je z dutiny a svítí sám. Už mi ušetřil tři svíčky.'], ['krystal', 'Krystaly rostou pomalu. Tenhle byl na světě dřív než celé městečko.'], ['krystal', 'Obchodnice tvrdí, že její chleba je lepší než moje krystaly. V poledne má pravdu.']],
    karta: { ikona: 'krystal', titul: 'STÁNEK S KRYSTALY', jak: 'V městečku přejdi za lávku a ťukni na brusiče.', co: 'Pokaždé zvedne jiný kámen a něco ti o něm řekne.', ukazky: [], obraz: 'mesto-lavka', vyrez: [0, 0.3, 1] } },
  korunka: { uzitek: 6, obrazek: 'hlavice', dum: 'strojovna', rada: 'korunka', plan: '80A', cena: { krystal: 8, zelezo: 4 }, da: { naradi: { korunka: 1 } },
    jmeno: ['Korunka', 'Korunku'], popis: 'Bagr před prvním tahem prorazí jedno pole skály.', dar: ['Korunka', 'bagr před prvním tahem prorazí jedno pole'], pomaha: 7,
    karta: { ikona: 'hlavice', titul: 'KORUNKA', jak: 'Před prvním tahem mise ťukni dvakrát na jedno pole skály.', co: 'Bagr ho prorazí zadarmo. Zvládne skálu na jednu nebo na dvě rány, na tvrdší nestačí.', ukazky: ['korunka'], popisky: ['PŘED PRVNÍM TAHEM'] } },
  rysovna3: { dum: 'rysovna', plan: '82', po: 'rysovna2', cena: { krystal: 4, zelezo: 2 },
    jmeno: ['Rýsovna 3', 'Rýsovnu 3'], popis: 'Otevře čtyři mise z Rezavých chodeb, tentokrát s drúzami.', dar: ['Rýsovna 3', 'čtyři mise z Rezavých chodeb s drúzami'],
    karta: { ikona: 'planek', pomer: 0.52, titul: 'RÝSOVNA 3', jak: 'Nové mise najdeš v Rýsovně.', co: 'Čtyři mise z Rezavých chodeb, které už znáš. Tentokrát v nich rostou drúzy.', ukazky: [], obraz: 'detail-rysovna', vyrez: [0, 0.04, 1] } },
  podvozek3: { dum: 'strojovna', rada: 'podvozek', plan: '83A', po: 'podvozek2', zdarma: true, cena: { krystal: 0, zelezo: 0 }, da: K.podvozek3.da,
    jmeno: ['Podvozek 3', 'Podvozek 3'], popis: 'Pád věci vysoké aspoň dvě pole zasáhne dvě skály pod sebou.', dar: K.podvozek3.dar,
    karta: K.podvozek3 },
  dvojice2: { dum: 'strojovna', rada: 'dvojice', plan: '89', po: 'dvojice1', cena: { krystal: 5, zelezo: 3 }, da: { stroj: { dvojice: 2 } },
    jmeno: ['Spřáhlo 2', 'Spřáhlo 2'], popis: 'Do dvojice teď můžeš dát i sonar nebo blesk.', dar: ['Spřáhlo 2', 'dvojice i se sonarem a Bleskem'],
    karta: { vznik: true, ikona: 'sonar', titul: 'SPŘÁHLO 2', jak: 'Přetáhni na sebe power-up a sonar nebo Blesk.', co: 'Sonar promění až šest kamenů jedné barvy v ten druhý power-up a odpálí je. Sonar s náloží položí čtyři miny, ty odpálíš ťuknutím. Blesk s vrtákem se prokouše až devíti skalami za sebou.', ukazky: ['dvojiceSonar', 'dvojiceBlesk'], popisky: ['SONAR + VRTÁK', 'BLESK + VRTÁK'] } },
  lupa: { dum: 'brusirna', plan: '89A', po: 'brusirna1', cena: { krystal: 3, zelezo: 1 },
    jmeno: ['Broušení lup', 'Broušení lup'], popis: 'Naučíš se vyrábět krystalovou lupu. Ukáže ti, jak tah dopadne.', dar: ['Broušení lup', 'vyrobíš si krystalovou lupu'],
    karta: { ikona: 'krystalova-lupa', titul: 'BROUŠENÍ LUP', jak: 'Lupu si vyrobíš na kartě mise nebo tady v Brusírně, stojí jeden díl.', co: K['vyrobek-lupa'].co, ukazky: K['vyrobek-lupa'].ukazky, popisky: K['vyrobek-lupa'].popisky } },
  'sklenena-strecha': { dum: 'strojovna', rada: 'budova', plan: '91', cena: { krystal: 4, zelezo: 1 },
    jmeno: ['Skleněná střecha', 'Skleněnou střechu'], popis: 'Z ulice poznáš, jestli můžeš na bagru něco vylepšit.', dar: ['Skleněná střecha', 'z ulice poznáš, kdy jde vylepšit bagr'],
    karta: { ikona: 'stavba-sklenena-strecha', titul: 'SKLENĚNÁ STŘECHA', jak: 'Funguje sama. Dívej se v městečku na střechu Strojovny.', co: 'Když pod ní létají jiskry, jde na bagru něco vylepšit. Když jen tiše svítí, bagr odpočívá.', ukazky: [], obraz: 'mesto', vyrez: [0, 0.22, 1] } },
  brus2: { dum: 'brusirna', plan: '92A', po: 'brusirna1', cena: { krystal: 8, zelezo: 3 }, da: K.brus2.da,
    jmeno: ['Brus 2', 'Brus 2'], popis: 'Duhový kámen spojí dvě různé barvy najednou.', dar: K.brus2.dar, pomaha: 17, vNavodu: 'brusirna1',
    karta: K.brus2 },
  vez3: { uzitek: 5, dum: 'vez', plan: '95', po: 'vez2', cena: { krystal: 4, zelezo: 2 }, da: K.vez3.da,
    jmeno: ['Těžní věž 3', 'Těžní věž 3'], popis: 'Jednou za misi zahodíš příští kámen jednoho sloupce.', dar: K.vez3.dar, pomaha: 16, vNavodu: 'vez2',
    karta: K.vez3 },
};
// Zakázky: pole jako v nakupy2.mjs, navíc deska: (mise) => jestli je v ní, co zakázka chce; dokud ve hře taková mise není, zakázka se nenabídne · mistr: true = mistrovská, visí až s Hostincem 3 a vždycky první.
const vDutine = (g) => parseInt(g?.id) >= 65 && parseInt(g.id) <= 96; // jen mise téhle zóny i se štolami
const BEZNE = [
  { id: 'krystal100', kdo: 'Tavič', co: 'Vytěž celkem 100 kusů krystalu.', dily: 2, kdy: '66', splni: (g, m) => m.pocty?.krystal >= 100 },
  { id: 'ladicka', kdo: 'Kreslířka', co: 'Dones ladičku z mise 70.', dily: 2, kdy: '68', deska: (m) => m.id === '70' && m.veci.some((v) => v.typ === 'ladicka'), splni: (g, m, h) => !!h['70'] },
  { id: 'triblesky', kdo: 'Střelmistrová', co: 'Slož tři Blesky v jedné misi.', dily: 2, kdy: '69', stoji: 'blesk1', splni: (g) => g?.stat.vyrobeno.blesk >= 3 },
  { id: 'bleskvrata', kdo: 'Kovářka', co: 'Otevři Bleskem železná vrata.', dily: 2, kdy: '71', stoji: 'blesk1', splni: (g) => g?.stat.vrata?.blesk > 0 },
];
// Zakázky s drúzami zvlášť: po zkoušce prvních deseti misí se můžou změnit. Počítadla nejDruz, druzaCtyrmi a velkaBarvou vede jadro.mjs jen v misích s drúzou.
export const ZAKAZKY3_DRUZY = [
  { id: 'druzactyri', kdo: 'Učitelka', co: 'Rozbij drúzu spojením čtyř kamenů.', dily: 2, kdy: '69', splni: (g) => g?.stat.druzaCtyrmi > 0 },
  { id: 'druzydve', kdo: 'Hodinář', co: 'Rozbij dvě drúzy jedním tahem.', dily: 2, kdy: '72', splni: (g) => g?.stat.nejDruz >= 2 },
  { id: 'druzybez', kdo: 'Zvoník', co: 'Vyhraj misi, ve které rozbiješ drúzu, a nepoužij nářadí.', dily: 2, kdy: '74', splni: (g) => !!g?.stat.druzy && !g.stat.naradi },
  { id: 'velkabez', kdo: 'Prachmistrová', co: 'Rozbij velkou drúzu jen spojováním kamenů, bez power-upu.', dily: 4, kdy: '81', deska: (m) => m.prekazky?.velkaDruza?.length > 0, splni: (g) => g?.stat.velkaBarvou > 0 },
];
export const MISTROVSKE = [
  { id: 'mTahy', kdo: 'Hostinský', co: 'Vyhraj v Krystalové dutině, neber si výrobek a nech si aspoň osm tahů.', splni: (g) => vDutine(g) && g.tahy >= 8 && !g.vyrobek },
  { id: 'mSkaly', kdo: 'Kovářka', co: 'Rozbij třináct polí skály jedním tahem.', splni: (g) => g?.stat.nejTah >= 13 },
  { id: 'mDvojice', kdo: 'Hodinář', co: 'Slož v jedné misi dvě různé dvojice.', splni: (g) => !!g && Object.keys(g.stat.dvojic).length >= 2 },
  { id: 'mVlny', kdo: 'Učitelka', co: 'Zahraj tah, po kterém se kameny spojí sedmkrát za sebou.', splni: (g) => g?.stat.vlna >= 7 },
  { id: 'mPad', kdo: 'Tesař', co: 'Rozbij osm polí skály jedním pádem věci.', splni: (g) => g?.stat.nejPad >= 8 },
  { id: 'mKlec', kdo: 'Zvoník', co: 'V Krystalové dutině naplň klec a nepoužij nářadí.', splni: (g) => vDutine(g) && !!g.plna && !g.stat.naradi },
].map((z) => ({ dily: 4, kdy: '89', stoji: 'hostinec3', mistr: true, ...z }));
export const ZAKAZKY3 = [...BEZNE, ...ZAKAZKY3_DRUZY, ...MISTROVSKE];
