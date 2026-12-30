// Co v městečku přinese sedmá oblast, Plynové kapsy: nákupy a zakázky. Význam polí je popsaný v nakupy2.mjs a nakupy3.mjs, pole ceka v nakupy4.mjs. Soubor zatím nikdo nečte. Texty jsou od továrny Texty (docs/navrh/texty-nakupy-7.md).
// Pole dum, plan, po, zdarma a cena patří plánu (docs/navrh/nakupy.json): mění se tam a shodu hlídá node nastroje/tovarna-nakupu.mjs 7 kontrola.
export const NAKUPY7 = {
  zvonice1: { dum: 'zvonice', plan: '194', cena: { sira: 2, uhli: 1 }, da: { naradi: { zvon: 1 } },
    jmeno: ['Zvonice', 'Zvonici'], popis: 'Dostaneš zvon. Zopakuje tvou poslední dvojici power-upů. Stojí to tah.', dar: ['Zvon', 'zopakuje tvou poslední dvojici'],
    karta: { naradi: 'zvon', ikona: 'rucni-zvon', titul: 'ZVON', jak: 'Nejdřív slož dvojici: přetáhni power-up na power-up. Potom ťukni dole na zvon.', co: 'Stejná dvojice se odpálí ještě jednou na stejném místě. Když jsi v misi ještě žádnou nesložil, zvon nezazvoní. Je to jediné nářadí, které stojí tah.', ukazky: ['zvon1'], popisky: ['DVOJICE ZNOVU'] } },
  hasici: { plan: '196', cena: { sira: 7, uhli: 3 }, misto: { cast: 'zalavkou', s: [1566, 551, 108.5], v: [810, 894, 82], obr: 'hasicska-zbrojnice', /* terasa, na které stojí · hasiči cvičí na náměstí */ spolu: [{ obr: 'terasa-pod-dum', vzadu: true, s: [1566, 588, 60], v: [812, 924, 48] }, { obr: 'hasici-cvici', s: [670, 858, 68], v: [440, 1477, 76] }] }, rika: [['stavba-hasici', 'Hasiči cvičí. Zatím hasí kbelík, ve kterém nic nehoří.'], ['stavba-hasici', 'Stříkačka vyjela a hned se vrátila. Zapomněli hadici.'], ['stavba-hasici', 'Dnes se cvičí naskakování do vozu. Trefili se všichni kromě dvou.'], ['stavba-hasici', 'Zkouší se žebřík. Kocour už je dole, nahoře zůstal hasič.']],
    jmeno: ['Hasičská zbrojnice', 'Hasičskou zbrojnici'], popis: 'Přijede stříkačka, tedy vůz, který stříká vodu. Ťukni a hasiči cvičí.', dar: ['Hasičská zbrojnice', 'hasiči cvičí na náměstí'],
    karta: { ikona: 'stavba-hasici', titul: 'HASIČSKÁ ZBROJNICE', jak: 'V městečku ťukni na hasičskou zbrojnici.', co: 'Hasiči vyjedou se stříkačkou na náměstí a začnou cvičit.', ukazky: [], obraz: 'mesto-lavka', vyrez: [0, 0.05, 1] } },
  // Nálož 3 leží schválně ve štole: v soubojích se strážci 7 až 10 rozhoduje nejvíc z celé výbavy (30. 12. 2026, hráč jen s povinnými misemi s ní a bez ní: 76 a 49 %, 75 a 48 %, 77 a 51 %, 78 a 51 %). strazci = rada po prohře, kam pro ni jít.
  naloz3: { strazci: 27, dum: 'strojovna', rada: 'naloz', plan: '206A', po: 'nepromokavy-prach', cena: { sira: 9, uhli: 4 }, da: { stroj: { naloz: 3 } },
    jmeno: ['Nálož 3', 'Nálož 3'], popis: 'Nálož vybuchne do čtverce 5 × 5 polí. Vynechá jen jeho čtyři rohy.', dar: ['Nálož 3', 'vybuchne do většího čtverce'],
    karta: { vznik: true, ikona: 'stavba-naloz3', titul: 'NÁLOŽ 3', jak: 'Nálož skládáš pořád stejně: tvar L nebo T.', co: 'Výbuch zasáhne čtverec 5 × 5 polí kolem nálože, jen do čtyř rohů nedosáhne. Skále i vratům dá dvě rány jako dřív.', ukazky: ['naloz3'], popisky: ['ČTVEREC BEZ ROHŮ'] } },
  podvozek5: { dum: 'strojovna', rada: 'podvozek', plan: '199A', po: 'podvozek4', zdarma: true, cena: { sira: 0, uhli: 0 }, da: { stroj: { podvozek: 5 } },
    jmeno: ['Podvozek 5', 'Podvozek 5'], popis: 'Když věc spadne, praští stejně silně pod sebe i do stran.', dar: ['Podvozek 5', 'pád udeří i vedle plnou silou'],
    karta: { ikona: 'stavba-podvozek5', titul: 'PODVOZEK 5', jak: 'Funguje sám. Odkryj věc ve skále a nech ji spadnout.', co: 'Věc při pádu udeří pod sebe i do sousedních sloupců. Dřív dala vedle o ránu méně, teď dá všude stejně.', ukazky: ['podvozek5'], popisky: ['STEJNĚ I DO STRAN'] } },
  bomba4: { dum: 'pracharna', plan: '219A', po: 'bomba3', cena: { sira: 7, uhli: 4 }, da: { stroj: { bomba: 4 } },
    jmeno: ['Rozsévací bomba', 'Rozsévací bombu'], popis: 'Bomba dá tři rány a nechá po sobě až tři kameny barvy, kterou vybereš.', dar: ['Rozsévací bomba', 'nechá po sobě až tři kameny tvojí barvy'],
    karta: { naradi: 'bomba', ikona: 'stavba-bomba4', titul: 'ROZSÉVACÍ BOMBA', jak: 'Ťukni na bombu, pak dvakrát na pole desky a dole vyber barvu. Tah to nestojí.', co: 'Skále i vratům ve čtverci 3 × 3 pole dá tři rány. Po výbuchu tam zůstanou až tři kameny vybrané barvy. Bombu můžeš dál položit i na power-up.', ukazky: ['bomba4'], popisky: ['AŽ TŘI KAMENY TVÉ BARVY'] } },
  dilna2: { uzitek: 3, dum: 'dilna', plan: '215A', po: 'dilna1', cena: { sira: 8, uhli: 4 }, da: { stroj: { dilna: 2 } },
    jmeno: ['Dílna střelmistra 2', 'Dílnu střelmistra 2'], popis: 'Dynamit pustíš do sloupce, nebo do řady.', dar: ['Dílna 2', 'dynamit pustíš i do řady'], pomaha: 12, vNavodu: 'dilna1',
    karta: { naradi: 'dynamit', ikona: 'stavba-dilna2', titul: 'DÍLNA STŘELMISTRA 2', jak: 'Vyber dynamit, ťukni na pole a kolečkem ho otoč do řady.', co: 'Dynamit teď zasáhne celý sloupec, nebo celou řadu.', ukazky: ['dilna2'], popisky: ['CELÁ ŘADA NAJEDNOU'] } },
  'plynova-lahev': { dum: 'pracharna', plan: '221A', po: 'pracharna1', cena: { sira: 5, uhli: 2 },
    jmeno: ['Plynová lahev', 'Plynovou lahev'], popis: 'Naučíš se plnit lahev plynem. Když ji zasáhne výbuch, vybuchne taky.', dar: ['Plynová lahev', 'vybuchne, když ji zasáhne výbuch'],
    karta: { ikona: 'stavba-plynova-lahev', titul: 'PLYNOVÁ LAHEV', jak: 'Na kartě mise nebo v Prachárně ji vyrobíš za díl. Ťukni na lahev a pak dvakrát na barevný kámen.', co: 'Lahev sama nebouchne. Musí ji zasáhnout jiný výbuch, třeba od nálože nebo bomby. Pak zasáhne čtverec 5 × 5 polí kromě čtyř rohů.', ukazky: ['lahev'], popisky: ['ZAPÁLÍ JI JINÝ VÝBUCH'] } },
  'plynove-lampy': { plan: '209', cena: { sira: 7, uhli: 3 }, misto: { cast: 'zalavkou', s: [650, 862], v: [520, 1484], naKarte: [{ obr: 'stavba-plynove-lampy', s: [850, 630, 120], v: [442, 940, 124] }, { obr: 'npc-lampar', s: [775, 632, 74], v: [370, 944, 80] }] }, rozsviti: [20, 23], /* aspoň tři lampy za lávkou svítí hned, jinak by Lampář neměl co zapalovat */
    jmeno: ['Plynové lampy', 'Plynové lampy'], popis: 'Za lávkou budou lampy na plyn. Lampář je za soumraku zapálí.', dar: ['Plynové lampy', 'za soumraku je zapaluje Lampář'],
    karta: { ikona: 'stavba-plynove-lampy', titul: 'PLYNOVÉ LAMPY', jak: 'Nic dělat nemusíš. V městečku přejdi za lávku.', co: 'Za soumraku chodí Lampář od lampy k lampě a zapaluje jednu po druhé.', ukazky: [], obraz: 'mesto-lavka', vyrez: [0, 0.3, 1] } },
  'stribrny-drat': { dum: 'ledovna', plan: '211', po: 'dvojice1', cena: { sira: 5, uhli: 3 },
    jmeno: ['Stříbrný drát', 'Stříbrný drát'], popis: 'Naučíš se vyrábět stříbrný drát. První dvojice nestojí tah.', dar: ['Stříbrný drát', 'první dvojice nestojí tah'],
    karta: { ikona: 'stavba-stribrny-drat', titul: 'STŘÍBRNÝ DRÁT', jak: 'Vyrobíš ho na kartě mise nebo tady v Ledovně, stojí jeden díl.', co: 'První dvojice power-upů, kterou v misi složíš, tě nebude stát tah.', ukazky: ['drat'], popisky: ['DVOJICE BEZ TAHU'] } },
  filtr: { dum: 'strojovna', rada: 'filtr', plan: '212A', zdarma: true, cena: { sira: 0, uhli: 0 }, da: { stroj: { filtr: 1 } },
    jmeno: ['Filtr kabiny', 'Filtr kabiny'], popis: 'Výbuch plynu tvoje power-upy v mraku neodpálí. Přidá jim ránu.', dar: ['Filtr kabiny', 'výbuch plynu power-upy posílí'],
    karta: { ikona: 'stavba-filtr', titul: 'FILTR KABINY', jak: 'Funguje sám. Nech power-up v mraku a zapal plyn.', co: 'Výbuch plynu power-up neodpálí. Přidá mu jednu ránu, a to jen jednou. Jiný zásah, třeba vrtákem, ho odpálí jako dřív.', ukazky: ['filtr'], popisky: ['PLYN HO JEN POSÍLÍ'] } },
  'nastavec-rozbuska': { dum: 'strojovna', rada: 'okenko', plan: '202', po: 'okenko1', cena: { sira: 8, uhli: 4 }, da: { nastavec: 'rozbuska' },
    jmeno: ['Nástavec Rozbuška na povel', 'Nástavec Rozbuška na povel'], popis: 'Nálož s Bleskem nechá na desce čtyři nálože. Odpálíš je ťuknutím.', dar: ['Rozbuška na povel', 'čtyři nálože odpálíš ťuknutím'],
    karta: { ikona: 'stavba-nastavec-rozbuska', titul: 'ROZBUŠKA NA POVEL', jak: 'Dej nástavec do okénka. V misi pak přetáhni nálož na Blesk.', co: 'Na desce zůstanou ležet čtyři nálože a samy nevybuchnou. Každou odpálíš jedním ťuknutím, kdy budeš chtít.', ukazky: ['rozbuska'], popisky: ['ODPÁLÍŠ JE ŤUKNUTÍM'] } },
  zvon2: { dum: 'zvonice', plan: '218', po: 'zvonice1', cena: { sira: 7, uhli: 3 }, da: { stroj: { zvon: 2 } },
    jmeno: ['Zvon 2', 'Zvon 2'], popis: 'Za jeden tah zopakuješ poslední dvojici power-upů tam, kde chceš.', dar: ['Zvon 2', 'dvojici zopakuje, kde budeš chtít'], vNavodu: 'zvonice1',
    karta: { naradi: 'zvon', ikona: 'stavba-zvon2', titul: 'ZVON 2', jak: 'Nejdřív slož dvojici power-upů. Potom ťukni dole na zvon a pak dvakrát na pole desky.', co: 'Stejná dvojice se odpálí znovu na poli, které vybereš. Nové power-upy k tomu nepotřebuješ. Zvon pořád stojí tah.', ukazky: ['zvon2'], popisky: ['DVOJICE NA JINÉM MÍSTĚ'] } },
  hrnciri: { plan: '219', cena: { sira: 6, uhli: 3 }, misto: { cast: 'zalavkou', s: [1050, 846, 80], v: [142, 1484, 78], obr: 'hrncir-u-kruhu', /* hotové džbány na oknech domů, které už stojí */ spolu: [{ obr: 'dzban-na-okno1', kdyz: 'kovarna1', vzadu: true, cast: 'uveze', s: [127, 731, 15], v: [131, 1034, 17] }, { obr: 'dzban-na-okno3', kdyz: 'pracharna1', vzadu: true, cast: 'uveze', s: [1457, 698, 15], v: [670, 1024, 17] }, { obr: 'dzban-na-okno2', kdyz: 'hostinec1', vzadu: true, cast: 'uveze', s: [276, 260, 14], v: [204, 377, 16] }, { obr: 'dzban-na-okno3', kdyz: 'brusirna1', vzadu: true, s: [454, 562, 15], v: [246, 1021, 17] }, { obr: 'dzban-na-okno1', kdyz: 'zvonice1', vzadu: true, s: [1072, 202, 14], v: [744, 388, 17] }, { obr: 'dzban-na-okno2', kdyz: 'mlyn', s: [136, 760, 20], v: [104, 1330, 22] }, { obr: 'dzban-na-okno3', kdyz: 'mlyn', s: [160, 760, 20], v: [130, 1330, 22] }] }, rika: [['stavba-hrnciri', 'Tenhle džbán má tři ucha. Dvě na nošení a jedno na poslouchání.'], ['stavba-hrnciri', 'Kruh se točí celé dopoledne. Po obědě na něj radši nekoukám.'], ['stavba-hrnciri', 'Džbán teče. Kdo si objednal konev?'], ['stavba-hrnciri', 'Hlínu mám i za ušima. Až naprší, vyroste mi tam petržel.']],
    jmeno: ['Hrnčíř u komína', 'Hrnčíře u komína'], popis: 'Hrnčíř bude vyrábět džbány z hlíny. Uvidíš je na oknech v městečku.', dar: ['Hrnčíř u komína', 'na parapetech budou stát džbány'],
    karta: { ikona: 'stavba-hrnciri', titul: 'HRNČÍŘ U KOMÍNA', jak: 'V městečku přejdi za lávku. Hrnčíř tam sedí u svého kruhu.', co: 'Na kruhu točí džbány. Hotové stojí na parapetech po celém městečku.', ukazky: [], obraz: 'mesto-lavka', vyrez: [0, 0.3, 1] } },
  zapalka: { dum: 'dilna', plan: '195A', po: 'dilna1', cena: { sira: 6, uhli: 3 },
    jmeno: ['Sirná zápalka', 'Sirnou zápalku'], popis: 'Naučíš se vyrábět zápalku. Odpálí jeden power-up a nestojí to tah.', dar: ['Sirná zápalka', 'odpálí jeden power-up bez tahu'],
    karta: { ikona: 'stavba-zapalka', titul: 'SIRNÁ ZÁPALKA', jak: 'Vyrobíš ji na kartě mise nebo tady v Dílně, stojí jeden díl. V misi ťukni na zápalku a pak dvakrát na power-up.', co: 'Power-up se hned odpálí tam, kde leží, a tah ti zůstane. Jedna zápalka vydrží na jeden power-up.', ukazky: ['zapalka'], popisky: ['ODPÁLÍ HO BEZ TAHU'] } },
  hostinec4: { dum: 'hostinec', plan: '209A', po: 'hostinec3', cena: { sira: 8, uhli: 4 },
    jmeno: ['Hostinec 4', 'Hostinec 4'], popis: 'Výrobek, který si vezmeš do mise a nepoužiješ, se ti vrátí i po výhře.', dar: ['Hostinec 4', 'nepoužitý výrobek se ti vrátí'],
    karta: { ikona: 'stavba-hostinec4', titul: 'HOSTINEC 4', jak: 'Funguje sám. Na kartě mise si vezmi výrobek jako vždycky.', co: 'Výrobek je pomůcka, kterou si vyrobíš za díl, třeba sirná zápalka. Po prohře se ti vrátí vždycky. Po výhře teď taky, když jsi ho nepoužil.', ukazky: [], obraz: 'detail-hostinec', vyrez: [0, 0, 1] } },
};
// Zakázky jsou z návrhu zóny (docs/navrh/oblast-7.md), rozdělené jako ve čtvrté. Čísla jsou odhad, dokud je nezměří bot na skutečných misích.
const vPlynu = (g) => parseInt(g?.id) >= 193 && parseInt(g.id) <= 224;
const BEZNE = [
  { id: 'sira100', kdo: 'Tavič', co: 'Vytěž celkem 100 kusů síry.', dily: 4, kdy: '194', splni: (g, m) => m.pocty?.sira >= 100 },
];
export const ZAKAZKY7_NOVE = [
  { id: 'zvonpodruhe', kdo: 'Zvoník', co: 'Zopakuj zvonem dvojici tak, aby i podruhé rozbila kus skály.', dily: 2, kdy: '196', stoji: 'zvonice1', splni: (g) => g?.stat.zvonemRozbito > 0 },
  { id: 'velkymrak', kdo: 'Střelmistrová', co: 'Zapal mrak plynu, který má aspoň deset polí.', dily: 2, kdy: '205', splni: (g) => g?.stat.nejMrak >= 10 },
  { id: 'mrakemskaly', kdo: 'Kovářka', co: 'Rozbij jedním mrakem plynu pět skal.', dily: 2, kdy: '206', splni: (g) => g?.stat.nejPlynem >= 5 },
  { id: 'dvekapsy', kdo: 'Prachmistrová', co: 'Zapal plyn ze dvou kapes najednou.', dily: 2, kdy: '208', splni: (g) => g?.stat.nejKapes >= 2 },
  { id: 'nezapal', kdo: 'Učitelka', co: 'Vyhraj misi s plynem a ani jednou ho nezapal.', dily: 4, kdy: '210', splni: (g) => !!g?.maPlyn && !g.stat.skrtl },
  { id: 'blika', kdo: 'Strojník', co: 'Chyť bublinu, když už bliká.', dily: 2, kdy: '215', splni: (g) => g?.stat.bublinaPulz > 0 },
  { id: 'dvebubliny', kdo: 'Holubář', co: 'Chyť dvě bubliny jedním spojením.', dily: 4, kdy: '218', splni: (g) => g?.stat.nejBublin >= 2 },
];
export const MISTROVSKE7 = [
  { id: 'mPlynTah', kdo: 'Kovářka', co: 'Rozbij v Plynových kapsách patnáct polí skály jedním tahem.', splni: (g) => vPlynu(g) && g.stat.nejTah >= 15 },
  { id: 'mPlynDvojice', kdo: 'Hodinář', co: 'Slož v Plynových kapsách v jedné misi čtyři dvojice.', splni: (g) => vPlynu(g) && Object.values(g.stat.dvojic).reduce((a, n) => a + n, 0) >= 4 },
].map((z) => ({ dily: 4, kdy: '199', stoji: 'hostinec3', mistr: true, ...z }));
export const ZAKAZKY7 = [...BEZNE, ...ZAKAZKY7_NOVE, ...MISTROVSKE7];
