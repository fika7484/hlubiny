// Co v městečku přinese pátá oblast, Zatopené sloje: nákupy a zakázky. Význam polí je popsaný v nakupy2.mjs a nakupy3.mjs, pole ceka v nakupy4.mjs. Soubor zatím nikdo nečte.
// Pole dum, plan, po, zdarma a cena patří plánu (docs/navrh/nakupy.json): mění se tam a shodu hlídá node nastroje/tovarna-nakupu.mjs 5 kontrola.
import { KARTY_VYBAVY as K } from './vybava3.js';
export const NAKUPY5 = {
  vodarna1: { dum: 'vodarna', plan: '129', cena: { cin: 2, med: 1 }, da: { naradi: { hadice: 1 } },
    jmeno: ['Vodárna', 'Vodárnu'], popis: 'Dostaneš hadici. Spojí tři skály a rána do jedné zasáhne všechny.', dar: ['Hadice', 'tři skály dostanou ránu společně'],
    karta: { naradi: 'hadice', ikona: 'hadice', titul: 'HADICE', jak: 'Ťukni dole na hadici a pak dvakrát na suchou skálu. Proud ji spojí i se dvěma vedle ní.', co: 'Když potom zasáhneš jednu z nich, dostanou stejnou ránu i ostatní. Drží spolu do konce mise.', ukazky: ['hadice1'], popisky: ['RÁNA PRO VŠECHNY TŘI'] } },
  prach: { uzitek: 4, dum: 'pracharna', plan: '131A', po: 'pracharna1', treba: ['naloz1'], cena: { cin: 6, med: 3 }, da: { stroj: { prach: 1 } },
    jmeno: ['Jemný prach', 'Jemný prach'], popis: 'Nálož zasáhne celý čtverec 3 × 3, tedy i rohy.', dar: ['Jemný prach', 'nálož zasáhne celé 3 × 3'],
    karta: { vznik: true, ikona: 'naloz', titul: 'JEMNÝ PRACH', jak: 'Nálož skládáš pořád stejně: tvar L nebo T.', co: 'Výbuch zasáhne celý čtverec 3 × 3, tedy i rohy.', ukazky: ['nalozSloz', 'prachVybuch'] } },
  kasna: { plan: '134', cena: { cin: 6, med: 3 }, misto: { cast: 'zalavkou', s: [496, 852, 112], v: [302, 1478, 96], obr: 'kasna' }, rika: [['stavba-kasna', 'Vyhrála papírová lodička. Ta z cínu se potopila hned.'], ['stavba-kasna', 'Vodařka říká, že je voda pitná. Pes to ověřil první.'], ['stavba-kasna', 'Někdo do kašny hodil měďák a něco si přál. Neřekne co.'], ['stavba-kasna', 'Závod lodiček skončil. Obě se zasekly o kámen.']],
    jmeno: ['Kašna', 'Kašnu'], popis: 'Za lávkou poteče voda a děti v ní budou pouštět lodičky.', dar: ['Kašna', 'děti v ní pouštějí lodičky'],
    karta: { ikona: 'stavba-kasna', titul: 'KAŠNA', jak: 'V městečku přejdi za lávku a ťukni na kašnu.', co: 'Pokaždé uvidíš, jak dopadla další lodička.', obraz: 'mesto-lavka', vyrez: [0, 0.3, 1], ukazky: [] } },
  podvozek4: { dum: 'strojovna', rada: 'podvozek', plan: '135A', po: 'podvozek3', zdarma: true, cena: { cin: 0, med: 0 }, da: { stroj: { podvozek: 4 } },
    jmeno: ['Podvozek 4', 'Podvozek 4'], popis: 'Pád věci odpálí dva power-upy místo jednoho.', dar: ['Podvozek 4', 'pád věci odpálí dva power-upy'],
    karta: { ikona: 'kolo', titul: 'PODVOZEK 4', jak: 'Funguje sám. Odkryj věc, nad kterou leží dva power-upy.', co: 'Dřív pád odpálil jen ten první. Teď odpálí i druhý.', ukazky: ['podvozek4'], popisky: ['DVA POWER-UPY JEDNÍM PÁDEM'] } },
  klec3: { uzitek: false, dum: 'strojovna', rada: 'klec', plan: '141A', po: 'klec2', cena: { cin: 6, med: 3 }, da: K.klec3.da,
    jmeno: ['Klec 3', 'Klec 3'], popis: 'Zbyl tah, ruda a místo v kleci? Vyber začátek odstřelu a uvidíš zisk.', dar: K.klec3.dar,
    karta: K.klec3 },
  cerpadlo: { dum: 'strojovna', rada: 'cerpadlo', plan: '144A', cena: { cin: 9, med: 4 }, da: { stroj: { cerpadlo: 1 } },
    jmeno: ['Čerpadlo', 'Čerpadlo'], popis: 'Jednou za misi sníží vodu o řadu. Na suchu udeří do spodní řady skal.', dar: ['Čerpadlo', 'sníží vodu, na suchu zasáhne spodní řadu'],
    karta: { ikona: 'stavba-cerpadlo', titul: 'ČERPADLO', jak: 'V misi ťukni dvakrát na čerpadlo vedle desky. Tah to nestojí.', co: 'Když v misi není voda, dostane ránu celá nejspodnější řada skály. Když tam je, ťukni ještě na hladinu a klesne o řadu. Jde to jednou za misi.', ukazky: ['cerpadlo'], popisky: ['VODA KLESNE O ŘADU'] } },
  plovak: { dum: 'vodarna', plan: '143', po: 'vodarna1', cena: { cin: 5, med: 3 },
    jmeno: ['Plovák', 'Plovák'], popis: 'Naučíš se vyrábět plovák. Vynese power-up nahoru.', dar: ['Plovák', 'vynese jeden power-up nahoru'],
    karta: { ikona: 'stavba-plovak', titul: 'PLOVÁK', jak: 'Vyrobíš ho na kartě mise nebo tady ve Vodárně, stojí jeden díl. V misi ťukni na plovák a pak dvakrát na power-up.', co: 'Power-up si vymění místo s nejvyšším kamenem svého sloupce, pokud mu v cestě nestojí skála. Jde to i bez vody a tah to nestojí.', ukazky: ['plovak'], popisky: ['POWER-UP VYPLAVE NAHORU'] } },
  mlyn: { plan: '145', cena: { cin: 7, med: 3 }, misto: { cast: 'zalavkou', s: [150, 806, 168], v: [167, 1380, 166], obr: 'vodni-mlyn', vzadu: true, kusy: [{ obr: 'vodni-mlyn-kolo', stred: [.2265, .805], v: .55, toci: 5 }], /* na šířku stojí na kamenném základu nad tůní · na kartě je u mlýna i mlynář, v městečku chodí po náměstí */ spolu: [{ obr: 'terasa-pod-dum', vzadu: true, s: [150, 851, 82] }], naKarte: [{ obr: 'npc-mlynar', s: [250, 805, 73], v: [212, 1478, 73] }] }, /* na mlýn i kolo odpoví mlynář, tytéž věty říká i na náměstí (mestecko5.mjs) */ rika: [['stavba-mlyn', 'Mlynář: Kolo se točí, mouka se sype. Co víc si přát?'], ['stavba-mlyn', 'Mlynář: Mouku mám všude. I v kapse, i v botě, i v dopisech.'], ['stavba-mlyn', 'Mlynář: Když je kolo potichu, neusnu. Zvláštní, viď?']],
    jmeno: ['Vodní mlýn', 'Vodní mlýn'], popis: 'U potoka se bude točit mlýnské kolo a přistěhuje se mlynář.', dar: ['Vodní mlýn', 'přistěhuje se mlynář'],
    karta: { ikona: 'stavba-mlyn', titul: 'VODNÍ MLÝN', jak: 'V městečku přejdi za lávku. Mlýn stojí vlevo u potoka.', co: 'Voda roztáčí mlýnské kolo a mlynář mele mouku. V Hostinci od té doby voní chléb.', obraz: 'mesto-lavka', vyrez: [0, 0.3, 0.7], ukazky: [] } },
  hadice2: { dum: 'vodarna', plan: '138A', po: 'vodarna1', cena: { cin: 8, med: 4 }, da: { stroj: { hadice: 2 } },
    jmeno: ['Hadice 2', 'Hadici 2'], popis: 'Hadice spojí pět skal a uhasí zapálený sud, přes který teče.', dar: ['Hadice 2', 'spojí pět skal a hasí'], vNavodu: 'vodarna1',
    karta: { naradi: 'hadice', ikona: 'hadice', titul: 'HADICE 2', jak: 'Hadici používáš pořád stejně, dvěma ťuknutími na suchou skálu.', co: 'Proud spojí pět skal vedle sebe. Když teče přes zapálený sud, uhasí mu knot.', ukazky: ['hadice2'], popisky: ['PĚT SKAL NAJEDNOU'] } },
  'nepromokavy-prach': { iTema: 'mokryPrach', dum: 'strojovna', rada: 'naloz', plan: '147A', po: 'naloz2', zdarma: true, cena: { cin: 0, med: 0 }, da: { stroj: { nepromokavy: 1 } },
    jmeno: ['Nepromokavý prach', 'Nepromokavý prach'], popis: 'Nálož vybuchne i ve vodě a pod hladinou dosáhne o pole dál.', dar: ['Nepromokavý prach', 'nálož funguje i pod vodou'],
    karta: { ikona: 'naloz', titul: 'NEPROMOKAVÝ PRACH', jak: 'Funguje sám. Nálož skládáš pořád stejně: tvar L nebo T.', co: 'Nálož vybuchne i ve vodě a zasáhne tam čtverec 5 × 5 polí kromě čtyř rohů. Bombě, dynamitu ani sudu to nepomůže.', ukazky: ['nepromokavy'], popisky: ['VÝBUCH POD HLADINOU'] } },
  tesarna2: { dum: 'tesarna', plan: '150', po: 'tesarna1', cena: { cin: 8, med: 4 }, da: { stroj: { tesarna: 2 } },
    jmeno: ['Tesárna 2', 'Tesárnu 2'], popis: 'Na trám odložíš i power-up nebo sud.', dar: ['Tesárna 2', 'na trám odložíš i sud nebo power-up'], vNavodu: 'tesarna1',
    karta: { naradi: 'tram', titul: 'TESÁRNA 2', jak: 'Vyber trám a ťukni dvakrát na power-up nebo na sud.', co: 'Trám je podrží na místě. Dvakrát ťukni na trám a pustí je. Power-up se při dopadu spustí. Nálož ve vodě pořád potřebuje nepromokavý prach.', ukazky: ['tesarna2'], popisky: ['ODLOŽ A PUSŤ, AŽ CHCEŠ'] } },
  rybnik: { plan: '152', cena: { cin: 6, med: 3 }, misto: { cast: 'zalavkou', s: [1220, 862, 74], v: [774, 1482, 76], obr: 'rybnik' }, rika: [['stavba-rybnik', 'Kachny připluly. Chtějí chleba. Hned.'], ['stavba-rybnik', 'Připlula jen jedna. Ostatní se tváří, že tě neznají.'], ['stavba-rybnik', 'Kachny se srovnaly do řady. Nikdo je to neučil.'], ['stavba-rybnik', 'Jedna kachna odplula s tvým chlebem. Druhá za ní.']],
    jmeno: ['Rybník', 'Rybník'], popis: 'Za lávkou bude rybník s kachnami. Ťukni a připlavou k tobě.', dar: ['Rybník', 'po ťuknutí k tobě připlavou kachny'],
    karta: { ikona: 'stavba-rybnik', titul: 'RYBNÍK', jak: 'V městečku přejdi za lávku a ťukni na hladinu.', co: 'Kachny připlavou ke břehu a pokaždé provedou něco jiného.', obraz: 'mesto-lavka', vyrez: [0, 0.3, 1], ukazky: [] } },
  pistalka: { dum: 'tavirna', plan: '153A', po: 'kanarek1', cena: { cin: 5, med: 3 },
    jmeno: ['Cínová píšťalka', 'Cínovou píšťalku'], popis: 'Naučíš se odlévat píšťalku. Vypustí všechny kanárky naráz.', dar: ['Cínová píšťalka', 'vypustí všechny kanárky naráz'],
    karta: { ikona: 'stavba-pistalka', titul: 'CÍNOVÁ PÍŠŤALKA', jak: 'Odliješ ji na kartě mise nebo tady v Tavírně, stojí jeden díl. V misi na ni ťukni dvakrát.', co: 'Všichni kanárci na desce vyletí najednou a tah to nestojí. Jedna píšťalka vydrží na jedno písknutí.', ukazky: ['pistalka'], popisky: ['KANÁRCI VYLETÍ NARÁZ'] } },
  brus3: { dum: 'brusirna', plan: '156A', po: 'brus2', cena: { cin: 8, med: 4 }, da: { stroj: { brus: 3 } },
    jmeno: ['Brus 3', 'Brus 3'], popis: 'Duhový kámen po spojení zůstane a použiješ ho ještě jednou.', dar: ['Brus 3', 'duhový kámen vydrží dvě spojení'], vNavodu: 'brusirna1',
    karta: { naradi: 'brus', ikona: 'brus', titul: 'BRUS 3', jak: 'Brousíš pořád stejně, dvěma ťuknutími na kámen.', co: 'Po prvním spojení duhový kámen zůstane na desce. Zmizí až po druhém.', ukazky: ['brus3'], popisky: ['DUHOVÝ KÁMEN ZŮSTANE'] } },
  'bronzovy-most': { plan: '158', cena: { cin: 6, med: 3 }, misto: { cast: 'zalavkou', s: [116, 578], v: [92, 1204] },
    jmeno: ['Bronzový most', 'Bronzový most'], popis: 'Kamenný most přes potok dostane bronzové oblouky a zábradlí.', dar: ['Bronzový most', 'most přes potok se bude lesknout'],
    karta: { ikona: 'stavba-bronzovy-most', titul: 'BRONZOVÝ MOST', jak: 'V městečku přejdi za lávku. Most je vlevo nad potokem.', co: 'Z cínu a mědi je bronz. Most z něj má oblouky, zábradlí a dvě nové lucerny.', obraz: 'mesto-lavka', vyrez: [0, 0.3, 0.7], ukazky: [] } },
  brasnarstvi: { uzitek: 5, dum: 'brasnarstvi', plan: '159', cena: { cin: 7, med: 3 }, da: { stroj: { brasna: 1 } },
    jmeno: ['Brašnářství', 'Brašnářství'], popis: 'Vyber kus nářadí navíc. Výtah po 5 tazích, s lanem poprvé po 4.', dar: ['Brašnářství', 'kus nářadí navíc a výtah po pěti tazích'],
    karta: { ikona: 'bedna', titul: 'BRAŠNÁŘSTVÍ', jak: 'Na kartě mise ťukni na nářadí a vyber, které bude mít kus navíc. Změnit to můžeš kdykoli zadarmo.', co: 'Do každé mise ho dostaneš o jeden kus víc. Výtah jezdí po pěti tazích místo šesti. S Ocelovým lanem přijede první kus už po čtyřech.', ukazky: [], obraz: 'detail-brasnarstvi', vyrez: [0, 0.04, 1] } },
};
// Zakázky: pole jako v nakupy3.mjs, ceka jako u nákupů. Čísla v zakázkách jsou odhad, dokud je nezměří bot na skutečných misích.
const vSlojich = (g) => parseInt(g?.id) >= 129 && parseInt(g.id) <= 160;
// Zakázky jsou z návrhu zóny (docs/navrh/oblast-5.md), rozdělené jako ve čtvrté.
const BEZNE = [
  { id: 'cin100', kdo: 'Tavič', co: 'Vytěž celkem 100 kusů cínu.', dily: 2, kdy: '130', splni: (g, m) => m.pocty?.cin >= 100 },
];
export const ZAKAZKY5_NOVE = [
  { id: 'vypustsvisle', kdo: 'Vodařka', co: 'Otevři výpusť svislým spojením.', dily: 2, kdy: '139', splni: (g) => g?.stat.vypustSvisle > 0 },
  { id: 'vypustpadem', kdo: 'Tesař', co: 'Otevři výpusť pádem věci.', dily: 2, kdy: '150', splni: (g) => g?.stat.vypustPadem > 0 },
  { id: 'vratavevode', kdo: 'Kovářka', co: 'Otevři vrata pod hladinou.', dily: 2, kdy: '142', splni: (g) => g?.stat.vratVeVode > 0 },
  { id: 'nechradu', kdo: 'Hostinský', co: 'Vyhraj misi, ve které zůstane aspoň jedna řada pod vodou.', dily: 2, kdy: '144', splni: (g) => !!g?.maVodu && g.stat.vodaZbyva >= 1 },
  { id: 'petzvody', kdo: 'Zvoník', co: 'Vytáhni v jedné misi pět věcí z vody.', dily: 2, kdy: '146', splni: (g) => g?.stat.zVody >= 5 },
  { id: 'dvevypusti', kdo: 'Vodařka', co: 'Otevři dvě výpusti jedním tahem.', dily: 2, kdy: '149', splni: (g) => g?.stat.nejVypusti >= 2 },
  { id: 'vodabez', kdo: 'Učitelka', co: 'Vyhraj misi s vodou a nepoužij nářadí.', dily: 2, kdy: '152', splni: (g) => !!g?.maVodu && !g.stat.naradi },
];
export const MISTROVSKE5 = [
  { id: 'mVodaKlec', kdo: 'Zvoník', co: 'V Zatopených slojích naplň klec a nepoužij nářadí.', splni: (g) => vSlojich(g) && !!g.plna && !g.stat.naradi },
  { id: 'mTriDvojice', kdo: 'Hodinář', co: 'Slož v Zatopených slojích v jedné misi tři různé dvojice.', splni: (g) => vSlojich(g) && Object.keys(g.stat.dvojic).length >= 3 },
].map((z) => ({ dily: 4, kdy: '135', stoji: 'hostinec3', mistr: true, ...z }));
export const ZAKAZKY5 = [...BEZNE, ...ZAKAZKY5_NOVE, ...MISTROVSKE5];
