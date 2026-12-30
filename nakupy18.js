// Co v městečku přinese osmnáctá oblast, Kráter: nákupy a zakázky. Význam polí je popsaný v nakupy2.mjs a nakupy3.mjs, pole ceka v nakupy4.mjs. Soubor zatím nikdo nečte. Texty jsou od továrny Texty (docs/navrh/texty-nakupy-18.md).
// Pole dum, plan, po, zdarma a cena patří plánu (docs/navrh/nakupy.json): mění se tam a shodu hlídá node nastroje/tovarna-nakupu.mjs 18 kontrola. Místa v části ureky jsou změřená na malbách.
export const NAKUPY18 = {
  vrtak5: { dum: 'strojovna', rada: 'vrtak', plan: '546', po: 'magneticka-hlavice', cena: { iridium: 7, titan: 3 }, da: { stroj: { vrtak: 5 } }, ceka: 'Vrták 5: čtyři rány i v zatáčce',
    jmeno: ['Vrták 5', 'Vrták 5'], popis: 'Vrták dá každé skále v cestě čtyři rány, i když cestou zahne.', dar: ['Vrták 5', 'dá čtyři rány i v zatáčce'],
    karta: { vznik: true, ikona: 'vrtak', titul: 'VRTÁK 5', jak: 'Vrták skládáš pořád stejně: čtyři kameny v řadě. Zatáčku určíš jako dřív, ťuknutím vedle dráhy.', co: 'Dřív dával tři rány, teď dá čtyři. Nezeslábne ani v zatáčce, ani na konci cesty, kde zasáhne i skály vedle.', ukazky: [] } },
  hvezdarna1: { dum: 'hvezdarna', plan: '546', cena: { iridium: 7, titan: 3 }, da: { stroj: { hvezdarna: 1 } }, ceka: 'Hvězdárna: výběr ze dvou rozložení',
    jmeno: ['Hvězdárna', 'Hvězdárnu'], popis: 'Nový dům. Před misí si vybereš jedno ze dvou rozložení kamenů.', dar: ['Hvězdárna', 'před misí vybereš rozložení kamenů'],
    karta: { ikona: 'stavba-hvezdarna1', titul: 'HVĚZDÁRNA', jak: 'Na kartě mise uvidíš dvě malé desky. Ťukni na tu, se kterou chceš začít.', co: 'Skála, věci i cíl jsou na obou stejné, jinak leží jen kameny. Vyhrát jde s oběma. Vyber si tu, na které máš víc nachystané.', ukazky: [], obraz: 'detail-hvezdarna', vyrez: [0, 0, 1] } },
  dalekohled: { dum: 'hvezdarna', plan: '550', po: 'hvezdarna1', cena: { iridium: 6, titan: 3 }, misto: { cast: 'ureky', s: [1056, 286, 104], v: [842, 402, 96], obr: 'velky-dalekohled' }, ceka: 'obrazovka s nočním nebem a souhvězdími',
    jmeno: ['Velký dalekohled', 'Velký dalekohled'], popis: 'Uvidíš noční nebe. Za každou dohranou oblast je na něm souhvězdí.', dar: ['Velký dalekohled', 'na nebi přibývají souhvězdí'],
    karta: { ikona: 'stavba-dalekohled', titul: 'VELKÝ DALEKOHLED', jak: 'V městečku přejdi k řece a ťukni na dalekohled u Hvězdárny.', co: 'Souhvězdí je obrázek, který dohromady skládají hvězdy. Za každou oblast, kterou dohraješ, na nebi přibude jedno.', ukazky: [], obraz: 'mesto-reka', vyrez: [0, 0, 1] } },
  sonar5: { dum: 'strojovna', rada: 'sonar', plan: '551A', po: 'sonar4', zdarma: true, cena: { iridium: 0 }, da: { stroj: { sonar: 5 } }, ceka: 'Sonar 5: duhový kámen',
    jmeno: ['Sonar 5', 'Sonar 5'], popis: 'Sonar dá čtyři rány a jeden sebraný kámen po něm zůstane duhový.', dar: ['Sonar 5', 'nechá po sobě duhový kámen'],
    karta: { vznik: true, ikona: 'sonar', titul: 'SONAR 5', jak: 'Sonar skládáš pořád stejně: pět kamenů v řadě. Když ho odpálíš, vyber barvu, kterou má sebrat.', co: 'Skála vedle sebraných kamenů dostane čtyři rány. Kámen, který ležel sonaru nejblíž, zůstane na desce a je duhový. Spojí se s kameny kterékoli barvy.', ukazky: [] } },
  'meteorit-vyrobek': { dum: 'hvezdarna', plan: '553', po: 'hvezdarna1', cena: { iridium: 4, titan: 2 }, ceka: 'výrobek kapesní meteorit',
    jmeno: ['Kapesní meteorit', 'Kapesní meteorit'], popis: 'Naučíš se vyrábět meteorit. Dopadne za dva tahy tam, kam ukážeš.', dar: ['Kapesní meteorit', 'za dva tahy dopadne, kam ukážeš'],
    karta: { ikona: 'stavba-meteorit-vyrobek', titul: 'KAPESNÍ METEORIT', jak: 'Vyrobíš ho na kartě mise nebo ve Hvězdárně za jeden díl. V misi ťukni na něj a pak dvakrát na pole.', co: 'Za dva tahy na to pole dopadne a prorazí i dvě pole pod ním. Skála na každém z nich dostane dvě rány. Tah to nestojí.', ukazky: [] } },
  'nastavec-ozvena': { dum: 'strojovna', rada: 'okenko', plan: '556', po: 'okenko1', cena: { iridium: 6, titan: 3 }, da: { nastavec: 'ozvena' }, ceka: 'nástavec Tichá ozvěna',
    jmeno: ['Nástavec Tichá ozvěna', 'Nástavec Tichá ozvěna'], popis: 'Dva sonary nechají kameny na místě a zasáhnou jen skálu kolem věcí.', dar: ['Tichá ozvěna', 'dva sonary zasáhnou skálu u věcí'],
    karta: { ikona: 'stavba-nastavec-ozvena', titul: 'TICHÁ OZVĚNA', jak: 'Dej nástavec do okénka. V misi pak přetáhni sonar na sonar.', co: 'Bez nástavce dva sonary seberou kameny z celé desky. S ním všechny kameny zůstanou a skála hned vedle věcí dostane tři rány. Ostatní dvojice zůstanou stejné.', ukazky: [] } },
  meteority: { plan: '559', cena: { iridium: 4, titan: 2 }, misto: { cast: 'ureky', s: [1115, 655, 62], v: [306, 622, 48], obr: 'zahrada-meteoritu' }, rika: [['stavba-meteority', 'Velký kámen zní jako zvon pod peřinou.'], ['stavba-meteority', 'Prostřední zní jako hrnec, který se těší na polévku.'], ['stavba-meteority', 'Malý zní, jako když kýchne víla.']], ceka: 'zvuky tří kamenů, na které jde hrát',
    jmeno: ['Zahrada meteoritů', 'Zahradu meteoritů'], popis: 'Na podstavcích budou ležet kameny z kráteru. Každý zazní jinak.', dar: ['Zahrada meteoritů', 'na kameny z kráteru jde hrát'],
    karta: { ikona: 'stavba-meteority', titul: 'ZAHRADA METEORITŮ', jak: 'V městečku přejdi k řece a ťukej na kameny na podstavcích.', co: 'Meteorit je kámen, který spadl z nebe. Tyhle tři mají každý svůj tón. Když na ně ťukáš po sobě, hraješ písničku.', ukazky: [], obraz: 'mesto-reka', vyrez: [0, 0.3, 1] } },
  dynamit5: { dum: 'dilna', plan: '563', po: 'dynamit4', cena: { iridium: 6, titan: 3 }, da: { stroj: { dilna: 5 } }, ceka: 'Průběžný dynamit',
    jmeno: ['Průběžný dynamit', 'Průběžný dynamit'], popis: 'Výbuch dynamitu projde i věcí a pokračuje za ní.', dar: ['Průběžný dynamit', 'výbuch projde i věcí'],
    karta: { naradi: 'dynamit', ikona: 'stavba-dynamit5', titul: 'PRŮBĚŽNÝ DYNAMIT', jak: 'Ťukni dole na dynamit a pak dvakrát na pole desky. Tah to nestojí.', co: 'Výbuch jde celou řadou i sloupcem jako dřív. Teď se nezastaví ani o věc: nic jí neudělá, projde jí a zasáhne i skálu za ní.', ukazky: [] } },
  protizavazi: { dum: 'strojovna', rada: 'podvozek', plan: '564A', po: 'naraznik', zdarma: true, cena: { iridium: 0 }, da: { stroj: { protizavazi: 1 } }, ceka: 'Protizávaží',
    jmeno: ['Protizávaží', 'Protizávaží'], popis: 'Druhá věc, kterou v jednom tahu uvolníš, udeří dvakrát silněji.', dar: ['Protizávaží', 'druhá věc v tahu udeří dvojnásobně'],
    karta: { ikona: 'stavba-protizavazi', titul: 'PROTIZÁVAŽÍ', jak: 'Funguje samo. Uvolni jedním tahem dvě věci.', co: 'První věc udeří jako dřív. Druhá dá skále pod sebou dvakrát tolik ran, nejvýš ale šest. V dalším tahu se počítá zase od první.', ukazky: [] } },
  feda2: { dum: 'ubytovna', plan: '566', po: 'feda', cena: { iridium: 6, titan: 3 }, da: { stroj: { feda: 2 } }, ceka: 'Féďův podkop',
    jmeno: ['Féďův podkop', 'Féďův podkop'], popis: 'Féďa umí i podhrabat věc. Sloupec nad ní pak udeří o dvě rány víc.', dar: ['Féďův podkop', 'sloupec nad věcí udeří silněji'], vNavodu: 'feda',
    karta: { ikona: 'stavba-feda2', titul: 'FÉĎŮV PODKOP', jak: 'Nasbírej dvanáct zelených kamenů. Ťukni na Féďu, vyber podkop a pak ťukni dvakrát na věc ve skále.', co: 'Až tu věc uvolníš, sloupec nad ní udeří o dvě rány silněji. Féďa se umí pořád i prokopat k věci, pokaždé si vybereš. Nestojí to tah.', ukazky: [] } },
  hvezdarna2: { dum: 'hvezdarna', plan: '569', po: 'hvezdarna1', cena: { iridium: 6, titan: 3 }, da: { stroj: { hvezdarna: 2 } }, ceka: 'Hvězdárna 2: prohodit dva kameny',
    jmeno: ['Hvězdárna 2', 'Hvězdárnu 2'], popis: 'Před začátkem mise prohodíš na vybrané desce dva kameny.', dar: ['Hvězdárna 2', 'před misí prohodíš dva kameny'], vNavodu: 'hvezdarna1',
    karta: { ikona: 'stavba-hvezdarna2', titul: 'HVĚZDÁRNA 2', jak: 'Na kartě mise vyber rozložení. Pak ťukni na dva kameny, které si mají vyměnit místo.', co: 'Jde to jednou před každou misí a tah to nestojí. Prohodit jde jen takové kameny, aby se tím hned nic nespojilo.', ukazky: [], obraz: 'detail-hvezdarna', vyrez: [0, 0, 1] } },
  'nocni-louka': { plan: '569', cena: { iridium: 4, titan: 2 }, misto: { cast: 'ureky', s: [1035, 556, 54], v: [182, 1040, 60], obr: 'hvezdna-louka' }, rika: [['stavba-nocni-louka', 'Kluk napočítal dvacet hvězd. Devatenáct z nich byla okna.'], ['stavba-nocni-louka', 'Horník si přál, aby si kluk vedle něj přál potichu.'], ['stavba-nocni-louka', 'Jedna hvězda spadla. Všichni se hádají, čí byla.'], ['stavba-nocni-louka', 'Pes usnul první. Tlapkou ale počítá dál.']],
    jmeno: ['Hvězdná louka', 'Hvězdnou louku'], popis: 'Lidé budou ležet na louce a počítat padající hvězdy.', dar: ['Hvězdná louka', 'počítají se tu padající hvězdy'],
    karta: { ikona: 'stavba-nocni-louka', titul: 'HVĚZDNÁ LOUKA', jak: 'V městečku přejdi k řece a ťukni na lidi, kteří leží na louce.', co: 'Leží na dece, koukají nahoru a počítají. Každý se dopočítá k jinému číslu a nikdo nechce ustoupit.', ukazky: [], obraz: 'mesto-reka', vyrez: [0, 0.3, 1] } },
  podkova3: { dum: 'magnetarna', plan: '572', po: 'podkova2', cena: { iridium: 6, titan: 3 }, da: { stroj: { podkova: 3 } }, ceka: 'Podkova 3: power-up ze skály',
    jmeno: ['Podkova 3', 'Podkovu 3'], popis: 'Podkova vytáhne power-up, který vězí ve skále.', dar: ['Podkova 3', 'vytáhne power-up ze skály'], vNavodu: 'magnetarna1',
    karta: { naradi: 'podkova', ikona: 'podkova', titul: 'PODKOVA 3', jak: 'Ťukni dole na podkovu a pak dvakrát na power-up, který vězí ve skále.', co: 'Power-up vyskočí na místo nejbližšího kamene a skála zůstane stát. Přitahovat power-upy a pouštět kameny do strany umí podkova pořád.', ukazky: [] } },
  hvezdarka: { obrazek: 'portret-hvezdarka', dum: 'hvezdarna', plan: '574', po: 'hvezdarna1', cena: { iridium: 4, titan: 2 },
    jmeno: ['Hvězdářka', 'Hvězdářku'], popis: 'Hvězdářka dává hvězdám jména podle lidí z městečka.', dar: ['Hvězdářka', 'pojmenuje hvězdy po lidech'],
    karta: { ikona: 'portret-hvezdarka', titul: 'HVĚZDÁŘKA', jak: 'V městečku přejdi k řece a ťukni na Hvězdářku.', co: 'Hvězdy zná všechny a každé dala jméno podle někoho odsud. Která svítí za koho, ti ráda ukáže.', ukazky: [], obraz: 'mesto-reka', vyrez: [0, 0, 1] } },
};
// Zakázky jsou z návrhu zóny (docs/navrh/oblast-18.md), rozdělené jako ve čtvrté. Čísla jsou odhad, dokud je nezměří bot na skutečných misích.
const vKrateru = (g) => parseInt(g?.id) >= 545 && parseInt(g.id) <= 576;
const BEZNE = [
  { id: 'iridium100', kdo: 'Tavič', co: 'Vytěž celkem 100 kusů iridia.', dily: 2, kdy: '546', splni: (g, m) => m.pocty?.iridium >= 100 },
];
export const ZAKAZKY18_NOVE = [
  { id: 'kometadvakrat', kdo: 'Strojník', co: 'Shoď kometu ve dvou tazích po sobě.', dily: 1, kdy: '549', ceka: 'počítadlo g.stat.nejKometaRad', splni: (g) => g?.stat.nejKometaRad >= 2 },
  { id: 'dvekomety', kdo: 'Střelmistrová', co: 'Shoď dvě komety jedním spojením.', dily: 1, kdy: '552', ceka: 'počítadlo g.stat.nejKomet', splni: (g) => g?.stat.nejKomet >= 2 },
  { id: 'dopaddve', kdo: 'Tesař', co: 'Odkryj jedním dopadem komety dvě věci.', dily: 1, kdy: '554', ceka: 'počítadlo g.stat.dopademVeci', splni: (g) => g?.stat.dopademVeci >= 2 },
  { id: 'dvehvezdy', kdo: 'Hodinář', co: 'Rozsviť jedním spojením dvě hvězdy.', dily: 1, kdy: '556', ceka: 'počítadlo g.stat.nejHvezd', splni: (g) => g?.stat.nejHvezd >= 2 },
  { id: 'posledniokamzik', kdo: 'Holubář', co: 'Dokonči souhvězdí, když první hvězdě zbývá poslední tah.', dily: 1, kdy: '560', ceka: 'počítadlo g.stat.souhvezdiTesne', splni: (g) => g?.stat.souhvezdiTesne > 0 },
  { id: 'petihvezd', kdo: 'Zvoník', co: 'Dokonči souhvězdí, které má pět hvězd.', dily: 2, kdy: '563', ceka: 'počítadlo g.stat.nejSouhvezdi', splni: (g) => g?.stat.nejSouhvezdi >= 5 },
  { id: 'kometabez', kdo: 'Učitelka', co: 'Vyhraj misi s kometou a nepoužij v ní nářadí.', dily: 2, kdy: '566', ceka: 'pole g.maKomety', splni: (g) => !!g?.maKomety && !g.stat.naradi },
];
export const MISTROVSKE18 = [
  { id: 'mKraterVlny', kdo: 'Učitelka', co: 'Udělej v Kráteru jedním tahem deset spojení po sobě.', splni: (g) => vKrateru(g) && g.stat.vlna >= 10 },
  { id: 'mKraterKlec', kdo: 'Zvoník', co: 'Vyhraj v Kráteru s plnou klecí a nech si aspoň sedm tahů.', splni: (g) => vKrateru(g) && !!g.plna && g.tahy >= 7 },
].map((z) => ({ dily: 2, kdy: '551', stoji: 'hostinec3', mistr: true, ...z }));
export const ZAKAZKY18 = [...BEZNE, ...ZAKAZKY18_NOVE, ...MISTROVSKE18];
