// Co v městečku přinese osmnáctá oblast, Kráter: nákupy a zakázky. Význam polí je popsaný v nakupy2.mjs a nakupy3.mjs, pole ceka v nakupy4.mjs. Soubor zatím nikdo nečte. Texty jsou od továrny Texty (docs/navrh/texty-nakupy-18.md).
// Pole dum, plan, po, zdarma a cena patří plánu (docs/navrh/nakupy.json): mění se tam a shodu hlídá node nastroje/tovarna-nakupu.mjs 18 kontrola. Místa v části ureky jsou změřená na malbách.
export const NAKUPY18 = {
  vrtak5: { nahradi: ['dlouhe-ostri'], dum: 'strojovna', rada: 'vrtak', plan: '557', po: 'magneticka-hlavice', cena: { iridium: 8, titan: 4 }, da: { stroj: { vrtak: 5 } },
    jmeno: ['Vrták 5', 'Vrták 5'], popis: 'Vrták dá každé skále v cestě čtyři rány, i když cestou zahne.', dar: ['Vrták 5', 'dá čtyři rány i v zatáčce'],
    karta: { vznik: true, ikona: 'vrtak', titul: 'VRTÁK 5', jak: 'Vrták skládáš pořád stejně: čtyři kameny v řadě. Zatáčku určíš jako dřív, ťuknutím vedle dráhy.', co: 'Dřív dával tři rány, teď dá čtyři. Nezeslábne ani v zatáčce, ani na konci cesty, kde zasáhne i skály vedle.', ukazky: ['vrtak5'], popisky: ['PLNOU SILOU I V ZATÁČCE'] } },
  hvezdarna1: { dum: 'hvezdarna', plan: '546', cena: { iridium: 2, titan: 1 }, da: { stroj: { hvezdarna: 1 } },
    jmeno: ['Hvězdárna', 'Hvězdárnu'], popis: 'Nový dům. Před misí si vybereš jedno ze dvou rozložení kamenů.', dar: ['Hvězdárna', 'před misí vybereš rozložení kamenů'],
    karta: { ikona: 'stavba-hvezdarna1', titul: 'HVĚZDÁRNA', jak: 'Když má mise dvě rozložení, uvidíš hned po její kartě dvě malé desky. Ťukni na tu, se kterou chceš začít.', co: 'Skála, věci i cíl jsou na obou stejné. Jinak leží jen kameny. Vyhrát jde s oběma. Na které desce se ti víc líbí první tah?', ukazky: [], obraz: 'detail-hvezdarna', vyrez: [0, 0, 1] } },
  dalekohled: { dum: 'hvezdarna', plan: '550A', po: 'hvezdarna1', cena: { iridium: 6, titan: 3 }, misto: { cast: 'ureky', s: [1057, 286, 84], v: [852, 402, 84], obr: 'velky-dalekohled', okno: 'nebe' },
    jmeno: ['Velký dalekohled', 'Velký dalekohled'], popis: 'Uvidíš noční nebe. Za každou dohranou oblast je na něm souhvězdí.', dar: ['Velký dalekohled', 'na nebi přibývají souhvězdí'],
    karta: { ikona: 'stavba-dalekohled', titul: 'VELKÝ DALEKOHLED', jak: 'V městečku přejdi k řece a ťukni na dalekohled u Hvězdárny.', co: 'Souhvězdí je obrázek, který dohromady skládají hvězdy. Za každou oblast, kterou dohraješ, na nebi přibude jedno.', ukazky: [], obraz: 'mesto-reka', vyrez: [0, 0, 1] } },
  sonar5: { dum: 'strojovna', rada: 'sonar', plan: '551A', po: 'sonar4', zdarma: true, cena: { iridium: 0 }, da: { stroj: { sonar: 5 } },
    jmeno: ['Sonar 5', 'Sonar 5'], popis: 'Sonar dá čtyři rány. Jeden kámen vybrané barvy zůstane a bude duhový.', dar: ['Sonar 5', 'dá čtyři rány a nechá duhový kámen'],
    karta: { vznik: true, ikona: 'sonar', titul: 'SONAR 5', jak: 'Slož pět kamenů v řadě. Ťukni na sonar, dole vyber barvu a znovu na ni ťukni.', co: 'Skála vedle sebraných kamenů dostane čtyři rány. Ze zvolené barvy zůstane kámen, který ležel sonaru nejblíž, a bude duhový. Spojí se s každou barvou.', ukazky: ['sonar5'], popisky: ['JEDEN KÁMEN BUDE DUHOVÝ'] } },
  'meteorit-vyrobek': { dum: 'hvezdarna', plan: '554A', po: 'hvezdarna1', cena: { iridium: 5, titan: 3 },
    jmeno: ['Kapesní meteorit', 'Kapesní meteorit'], popis: 'Naučíš se vyrábět meteorit. Dopadne za dva tahy tam, kam ukážeš.', dar: ['Kapesní meteorit', 'za dva tahy dopadne, kam ukážeš'],
    karta: { ikona: 'stavba-meteorit-vyrobek', titul: 'KAPESNÍ METEORIT', jak: 'Vyrobíš ho na kartě mise nebo ve Hvězdárně za jeden díl. V misi ťukni na něj a pak dvakrát na pole. Tah to nestojí.', co: 'Za dva tahy zasáhne vybrané pole a až dvě pole pod ním. Každé skále dá dvě rány. Kameny nechá být.', ukazky: ['kapesniMeteorit'], popisky: ['DOPADNE ZA DVA TAHY'] } },
  meteority: { plan: '559', cena: { iridium: 7, titan: 3 }, misto: { cast: 'ureky', s: [1115, 655, 62], v: [318, 610, 48], obr: 'zahrada-meteoritu', kusy: [{kresli: 'zvoni', kameny: [[0.47, 0.17, 0.15], [0.76, 0.36, 0.11], [0.21, 0.52, 0.09]]}] }, rika: [['stavba-meteority', 'Velký kámen zní jako zvon pod peřinou.'], ['stavba-meteority', 'Prostřední zní jako hrnec, který se těší na polévku.'], ['stavba-meteority', 'Malý zní, jako když kýchne víla.']],
    jmeno: ['Zahrada meteoritů', 'Zahradu meteoritů'], popis: 'Na podstavcích budou ležet kameny z kráteru. Každý zazní jinak.', dar: ['Zahrada meteoritů', 'na kameny z kráteru jde hrát'],
    karta: { ikona: 'stavba-meteority', titul: 'ZAHRADA METEORITŮ', jak: 'V městečku přejdi k řece a ťukej na kameny na podstavcích.', co: 'Meteorit je kámen, který spadl z nebe. Tyhle tři mají každý svůj tón. Když na ně ťukáš po sobě, hraješ písničku.', ukazky: [], obraz: 'mesto-reka', vyrez: [0, 0.3, 1] } },
  dynamit5: { dum: 'dilna', plan: '565A', po: 'dynamit4', cena: { iridium: 7, titan: 4 }, da: { stroj: { dilna: 5 } },
    jmeno: ['Průběžný dynamit', 'Průběžný dynamit'], popis: 'Dynamit dá skále v celé řadě i sloupci tři rány místo dvou.', dar: ['Průběžný dynamit', 'dá tři rány místo dvou'],
    karta: { naradi: 'dynamit', ikona: 'stavba-dynamit5', titul: 'PRŮBĚŽNÝ DYNAMIT', jak: 'Ťukni dole na dynamit a pak dvakrát na pole desky. Tah to nestojí.', co: 'Výbuch jde celou řadou i sloupcem jako dřív, každé skále ale dá tři rány. Věci nic neudělá, projde jí a zasáhne i skálu za ní.', ukazky: ['dynamit5'], popisky: ['TŘI RÁNY MÍSTO DVOU'] } },
  protizavazi: { dum: 'strojovna', rada: 'podvozek', plan: '564A', po: 'naraznik', zdarma: true, cena: { iridium: 0 }, da: { stroj: { protizavazi: 1 } },
    jmeno: ['Protizávaží', 'Protizávaží'], popis: 'Druhá věc, která v tahu spadne, dá dvojnásobek ran, nejvýš šest.', dar: ['Protizávaží', 'druhá věc v tahu udeří dvojnásobně'],
    karta: { ikona: 'stavba-protizavazi', titul: 'PROTIZÁVAŽÍ', jak: 'Funguje samo. Uvolni jedním tahem dvě věci.', co: 'Spodní věc padá první a udeří jako dřív. Druhá dá skále nebo propadlišti pod sebou dvakrát tolik ran než jindy, nejvýš šest. V dalším tahu se počítá od začátku.', ukazky: ['protizavazi'], popisky: ['DRUHÁ: DVOJNÁSOB, NEJVÝŠ 6'] } },
  feda2: { dum: 'ubytovna', plan: '569A', po: 'feda', cena: { iridium: 8, titan: 4 }, da: { stroj: { feda: 2 } },
    jmeno: ['Féďův podkop', 'Féďův podkop'], popis: 'Féďa věc podhrabe. Až ji uvolníš, sloupec nad ní dá o dvě rány víc.', dar: ['Féďův podkop', 'sloupec nad věcí udeří silněji'], vNavodu: 'feda',
    karta: { ikona: 'stavba-feda2', titul: 'FÉĎŮV PODKOP', jak: 'Dobij Féďu zelenými kameny. Ťukni na něj, vyber podkop a pak ťukni dvakrát na věc ve skále.', co: 'Až tu věc uvolníš, sloupec nad ní udeří o dvě rány silněji. Féďa se umí pořád i prokopat k věci, pokaždé si vybereš. Nestojí to tah.', ukazky: ['podkop'], popisky: ['PO PODKOPU O DVĚ RÁNY VÍC'] } },
  hvezdarna2: { dum: 'hvezdarna', plan: '568', po: 'hvezdarna1', cena: { iridium: 7, titan: 4 }, da: { stroj: { hvezdarna: 2 } },
    jmeno: ['Hvězdárna 2', 'Hvězdárnu 2'], popis: 'Před prvním tahem prohodíš dva kameny, ale nesmí se tím nic spojit.', dar: ['Hvězdárna 2', 'před misí prohodíš dva kameny'], vNavodu: 'hvezdarna1',
    karta: { ikona: 'stavba-hvezdarna2', titul: 'HVĚZDÁRNA 2', jak: 'Před prvním tahem ťukni na tlačítko vlevo u desky a pak na dva kameny, které si mají vyměnit místo.', co: 'Jde to jednou před každou misí a tah to nestojí. Prohodit jde jen takové kameny, aby se tím hned nic nespojilo.', ukazky: [], obraz: 'detail-hvezdarna', vyrez: [0, 0, 1] } },
  'nocni-louka': { plan: '558A', cena: { iridium: 4, titan: 2 }, misto: { cast: 'ureky', s: [1035, 556, 54], v: [182, 1040, 60], obr: 'hvezdna-louka' }, rika: [['stavba-nocni-louka', 'Kluk napočítal dvacet hvězd. Devatenáct z nich byla okna.'], ['stavba-nocni-louka', 'Horník si přál, aby si kluk vedle něj přál potichu.'], ['stavba-nocni-louka', 'Jedna hvězda spadla. Všichni se hádají, čí byla.'], ['stavba-nocni-louka', 'Pes usnul první. Tlapkou ale počítá dál.']],
    jmeno: ['Hvězdná louka', 'Hvězdnou louku'], popis: 'Lidé budou ležet na louce a počítat padající hvězdy.', dar: ['Hvězdná louka', 'počítají se tu padající hvězdy'],
    karta: { ikona: 'stavba-nocni-louka', titul: 'HVĚZDNÁ LOUKA', jak: 'V městečku přejdi k řece a ťukni na lidi, kteří leží na louce.', co: 'Leží na dece, koukají nahoru a počítají. Každý se dopočítá k jinému číslu a nikdo nechce ustoupit.', ukazky: [], obraz: 'mesto-reka', vyrez: [0, 0.3, 1] } },
  podkova3: { dum: 'magnetarna', plan: '573A', po: 'podkova2', cena: { iridium: 7, titan: 4 }, da: { stroj: { podkova: 3 } },
    jmeno: ['Podkova 3', 'Podkovu 3'], popis: 'Podkova vytáhne power-up, který vězí ve skále.', dar: ['Podkova 3', 'vytáhne power-up ze skály'], vNavodu: 'magnetarna1',
    karta: { naradi: 'podkova', ikona: 'podkova', titul: 'PODKOVA 3', jak: 'Ťukni dole na podkovu a pak dvakrát na power-up, který vězí ve skále.', co: 'Power-up vyskočí na místo nejbližšího kamene a skála zůstane stát. Přitahovat power-upy a pouštět kameny do strany umí podkova pořád.', ukazky: ['podkova3'], popisky: ['VYTÁHNE POWER-UP ZE SKÁLY'] } },
  hvezdarka: { obrazek: 'portret-hvezdarka', dum: 'hvezdarna', plan: '574', po: 'hvezdarna1', cena: { iridium: 6, titan: 3 },
    jmeno: ['Hvězdářka', 'Hvězdářku'], popis: 'Hvězdářka ti u řeky ukáže, která hvězda se jmenuje po Hostinském.', dar: ['Hvězdářka', 'pojmenuje hvězdy po lidech'],
    karta: { ikona: 'portret-hvezdarka', titul: 'HVĚZDÁŘKA', jak: 'V městečku přejdi k řece a ťukni na Hvězdářku.', co: 'Hvězdy zná všechny a každé dala jméno podle někoho odsud. Která svítí za koho, ti ráda ukáže.', ukazky: [], scena: { cast: 'ureky', vyrez: { s: [930, 200, 290], v: [735, 290, 330] }, naKarte: [{ obr: 'dum-hvezdarna', s: [905, 281, 201], v: [705, 404, 174] }, { obr: 'velky-dalekohled', s: [1057, 286, 84], v: [852, 402, 84] }, { obr: 'npc-hvezdarka', s: [1002, 288, 74], v: [797, 404, 74] }] } } },
};
// Zakázky jsou z návrhu zóny (docs/navrh/oblast-18.md), rozdělené jako ve čtvrté. Čísla jsou odhad, dokud je nezměří bot na skutečných misích.
const vKrateru = (g) => parseInt(g?.id) >= 545 && parseInt(g.id) <= 576;
const BEZNE = [
  { id: 'iridium100', kdo: 'Tavič', co: 'Vytěž celkem 100 kusů iridia.', dily: 2, kdy: '546', splni: (g, m) => m.pocty?.iridium >= 100 },
];
export const ZAKAZKY18_NOVE = [
  { id: 'kometadvakrat', kdo: 'Strojník', co: 'Shoď kometu ve dvou tazích po sobě.', dily: 1, kdy: '549', splni: (g) => g?.stat.nejKometaRad >= 2 },
  { id: 'dvekomety', kdo: 'Střelmistrová', co: 'Shoď dvě komety jedním spojením.', dily: 1, kdy: '552', splni: (g) => g?.stat.nejKomet >= 2 },
  { id: 'dopaddve', kdo: 'Tesař', co: 'Odkryj jedním dopadem komety dvě věci.', dily: 1, kdy: '554', splni: (g) => g?.stat.dopademVeci >= 2 },
  { id: 'dvehvezdy', kdo: 'Hodinář', co: 'Rozsviť jedním spojením dvě hvězdy.', dily: 1, kdy: '556', splni: (g) => g?.stat.nejHvezd >= 2 },
  { id: 'posledniokamzik', kdo: 'Holubář', co: 'Dokonči souhvězdí, když některé hvězdě svítí už jen jeden dílek.', dily: 1, kdy: '560', splni: (g) => g?.stat.souhvezdiTesne > 0 },
  { id: 'petihvezd', kdo: 'Zvoník', co: 'Dokonči souhvězdí, které má pět hvězd.', dily: 2, kdy: '563', splni: (g) => g?.stat.nejSouhvezdi >= 5 },
  { id: 'kometabez', kdo: 'Učitelka', co: 'Vyhraj misi s kometou a nepoužij v ní nářadí.', dily: 2, kdy: '566', splni: (g) => !!g?.maKomety && !g.stat.naradi },
];
export const MISTROVSKE18 = [
  { id: 'mKraterVlny', kdo: 'Učitelka', co: 'Udělej v Kráteru jedním tahem deset spojení po sobě.', splni: (g) => vKrateru(g) && g.stat.vlna >= 10 },
  { id: 'mKraterKlec', kdo: 'Zvoník', co: 'Vyhraj v Kráteru s plnou klecí a nech si aspoň sedm tahů.', splni: (g) => vKrateru(g) && !!g.plna && g.tahy >= 7 },
].map((z) => ({ dily: 2, kdy: '551', stoji: 'hostinec3', mistr: true, ...z }));
export const ZAKAZKY18 = [...BEZNE, ...ZAKAZKY18_NOVE, ...MISTROVSKE18];
