// Co v městečku přinese šestá oblast, Ledová stříbrnice: nákupy a zakázky. Význam polí je popsaný v nakupy2.mjs a nakupy3.mjs, pole ceka v nakupy4.mjs. Soubor zatím nikdo nečte.
// Pole dum, plan, po, zdarma a cena patří plánu (docs/navrh/nakupy.json): mění se tam a shodu hlídá node nastroje/tovarna-nakupu.mjs 6 kontrola.
// Nástavce: da.nastavec = který nástavec nákup přidá do mřížky, da.stroj.okenko = kolik jich bagr unese najednou. Pole nastavec zatím nikdo nečte, patří k pravidlu okének.
export const NAKUPY6 = {
  okenko1: { dum: 'strojovna', rada: 'okenko', plan: '162', po: 'dvojice2', cena: { stribro: 2, krystal: 1 }, da: { stroj: { okenko: 1 }, nastavec: 'dvetrasy' },
    jmeno: ['První okénko', 'První okénko'], popis: 'Vejde se sem jeden nástavec. Už máš „Dvě trasy“ pro dvojici vrtáků.', dar: ['První okénko', 'bagr unese jeden nástavec'],
    karta: { ikona: 'stavba-okenko1', titul: 'PRVNÍ OKÉNKO', jak: 'Na kartě mise nebo ve Strojovně ťukni na okénko a vyber nástavec. Před každou misí ho vyměníš zdarma.', co: 'Vejde se do něj jeden nástavec a ten změní jeden druh dvojice. První už máš, jmenuje se Dvě trasy: pokaždé, když přetáhneš vrták na vrták, pojede každý jinam. Ostatní dvojice zůstanou stejné.', ukazky: ['dvetrasy'], popisky: ['KAŽDÝ VRTÁK JINAM'] } },
  ledovna1: { dum: 'ledovna', plan: '166A', cena: { stribro: 8, krystal: 4 }, da: { naradi: { klin: 1 } },
    jmeno: ['Ledovna', 'Ledovnu'], popis: 'Dostaneš ledový klín. Zmrazí sloupec, aby se na dva tahy nehnul.', dar: ['Ledový klín', 'na dva tahy zmrazí jeden sloupec'],
    karta: { naradi: 'klin', ikona: 'klin', titul: 'LEDOVÝ KLÍN', jak: 'Ťukni dole na klín a pak dvakrát na sloupec. Tah to nestojí.', co: 'Dva tahy v něm nic nespadne, nic nepřibude a jeho kameny nejdou prohodit. Potom se všechno sesype najednou.', ukazky: ['klin'], popisky: ['SLOUPEC SE NEHNE'] } },
  kluziste: { plan: '166', po: 'rybnik', cena: { stribro: 7, krystal: 4 }, misto: { cast: 'zalavkou', s: [1220, 862, 74], v: [774, 1482, 76], obr: 'rybnik-led' }, nahradi: 'rybnik', rika: [['npc-pes', 'Pes se rozběhl. Zastavil se až o sněhuláka.'], ['npc-hornice', 'Hornice bruslí pozadu. Prý omylem.'], ['npc-strazny', 'Strážný jen hlídá. Pak uklouzl i na břehu.'], ['stavba-rybnik', 'Kachny stojí na ledu a čekají, až to někdo opraví.']],
    jmeno: ['Kluziště', 'Kluziště'], popis: 'Rybník zamrzne a bude se na něm bruslit. Pes klouže taky.', dar: ['Kluziště', 'na rybníku se bruslí'],
    karta: { ikona: 'stavba-kluziste', titul: 'KLUZIŠTĚ', jak: 'V městečku přejdi za lávku a ťukni na led.', co: 'Pokaždé uvidíš, kdo zrovna bruslí. A kdo to jen zkouší.', obraz: 'mesto-lavka', vyrez: [0, 0.3, 1], ukazky: [] } },
  'vyhrivana-hlavice': { dum: 'strojovna', rada: 'vrtak', plan: '167A', po: 'vrtak2', zdarma: true, cena: { stribro: 0, krystal: 0 }, da: { stroj: { tepla: 1 } },
    jmeno: ['Vyhřívaná hlavice', 'Vyhřívanou hlavici'], popis: 'Vrták projede led i řetězy a neztratí přitom sílu.', dar: ['Vyhřívaná hlavice', 'vrták projede led i řetězy'],
    karta: { ikona: 'hlavice', titul: 'VYHŘÍVANÁ HLAVICE', jak: 'Funguje sama. Vrták skládáš pořád stejně: čtyři v řadě.', co: 'Vrták rozbije řetězy i led kolem zmrzlých kamenů a kameny zůstanou na desce. Krápník jen zkrátí a jede dál plnou silou.', ukazky: ['hlavice'], popisky: ['PROJEDE OBA ŘETĚZY'] } },
  'nastavec-nalet': { dum: 'strojovna', rada: 'okenko', plan: '170A', po: 'okenko1', treba: ['kanarek1', 'naloz1'], cena: { stribro: 8, krystal: 4 }, da: { nastavec: 'nalet' },
    jmeno: ['Nástavec Trojitý nálet', 'Nástavec Trojitý nálet'], popis: 'Kanárek s náloží shodí tři malé nálože na tři místa.', dar: ['Trojitý nálet', 'kanárek s náloží shodí tři malé nálože'],
    karta: { ikona: 'stavba-nastavec-nalet', titul: 'TROJITÝ NÁLET', jak: 'Dej nástavec do okénka. V misi pak přetáhni kanárka na nálož.', co: 'Místo jedné velké nálože shodí kanárek tři malé na tři místa, která si vybere sám. Každá zasáhne pět polí do kříže.', ukazky: ['nalet'], popisky: ['TŘI MALÉ NÁLOŽE'] } },
  sane: { dum: 'ledovna', plan: '173A', po: 'ledovna1', cena: { stribro: 7, krystal: 3 },
    jmeno: ['Sáně', 'Sáně'], popis: 'Naučíš se vyrábět sáně. Power-up na nich dojede až k překážce.', dar: ['Sáně', 'power-up sjede řadou až k překážce'],
    karta: { ikona: 'stavba-sane', titul: 'SÁNĚ', jak: 'Vyrobíš je na kartě mise nebo tady v Ledovně, stojí jeden díl.', co: 'První power-up, který v misi posuneš do strany, sjede řadou až k překážce a tam se odpálí.', ukazky: ['sane'], popisky: ['SJEDE AŽ K PŘEKÁŽCE'] } },
  'zimni-trh': { plan: '176A', cena: { stribro: 7, krystal: 3 }, misto: { cast: 'zalavkou', s: [1452, 826, 100], v: [764, 1392, 116], obr: 'zimni-trh' }, rika: [['termoska', 'Nejdřív foukej, potom pij. Nové jazyky tu neprodávám.'], ['termoska', 'Čaj je tak horký, že se pije v rukavicích.'], ['termoska', 'Muzikant tu nehraje. V rukavicích mu to neladí.'], ['termoska', 'Perníková srdce jsou tvrdá. Tesař to svoje napřed ohobloval.'], ['termoska', 'Kdo řekne vtip, má čaj zadarmo. Tavič už zaplatil třikrát.']],
    jmeno: ['Zimní trh', 'Zimní trh'], popis: 'Za lávkou budou stánky s horkým čajem a perníky.', dar: ['Zimní trh', 'horký čaj a perníky za lávkou'],
    karta: { ikona: 'stavba-zimni-trh', titul: 'ZIMNÍ TRH', jak: 'V městečku přejdi za lávku a ťukni na stánky.', co: 'Pokaždé se dozvíš, co je u nich nového.', obraz: 'mesto-lavka', vyrez: [0, 0.3, 1], ukazky: [] } },
  'nastavec-hejno': { dum: 'strojovna', rada: 'okenko', plan: '176', po: 'okenko1', treba: ['kanarek1'], cena: { stribro: 8, krystal: 4 }, da: { nastavec: 'hejno' },
    jmeno: ['Nástavec Semknuté hejno', 'Nástavec Semknuté hejno'], popis: 'Celé hejno ze dvou kanárků poletí na cíl, který vybereš.', dar: ['Semknuté hejno', 'celé hejno letí na jeden cíl'],
    karta: { ikona: 'stavba-nastavec-hejno', titul: 'SEMKNUTÉ HEJNO', jak: 'Dej nástavec do okénka. V misi přetáhni kanárka na kanárka a ťukni na cíl.', co: 'Kanárci z téhle dvojice míří na vybraný cíl i přes světlici. Když už tam není co rozbít, zbytek hejna letí jinam.', ukazky: ['hejno'], popisky: ['VŠICHNI NA JEDEN CÍL'] } },
  'stribrna-kridla': { dum: 'strojovna', rada: 'kanarek', plan: '179A', po: 'kanarek2', zdarma: true, cena: { stribro: 0, krystal: 0 }, da: { stroj: { stribrna: 1 } },
    jmeno: ['Stříbrná křídla', 'Stříbrná křídla'], popis: 'Kanárek cestou rozbije led, řetěz i vrata s jedním zámkem.', dar: ['Stříbrná křídla', 'kanárek rozbíjí překážky už cestou'],
    karta: { ikona: 'kanarek', titul: 'STŘÍBRNÁ KŘÍDLA', jak: 'Fungují sama. Kanárka skládáš pořád stejně: čtverec.', co: 'Cestou rozbije led, řetězy i vrata s jedním zámkem a každý krápník zkrátí o pole. Cíl zasáhne jako dřív.', ukazky: ['kridla'], popisky: ['ŘETĚZ I VRATA CESTOU'] } },
  klin2: { dum: 'ledovna', plan: '185A', po: 'ledovna1', cena: { stribro: 7, krystal: 4 }, da: { stroj: { klin: 2 } },
    jmeno: ['Ledový klín 2', 'Ledový klín 2'], popis: 'Kameny ve sloupci s klínem půjde dál prohazovat, jen nebudou padat.', dar: ['Ledový klín 2', 'kameny přimrazené klínem jde prohazovat'], vNavodu: 'ledovna1',
    karta: { naradi: 'klin', ikona: 'klin', titul: 'LEDOVÝ KLÍN 2', jak: 'Klín používáš pořád stejně, dvěma ťuknutími na sloupec.', co: 'Dva tahy v něm nic nespadne, ale kameny můžeš prohazovat. Kamenem zmrzlým od pukliny pořád nepohneš.', ukazky: ['klin2'], popisky: ['PROHAZOVAT SE DÁ DÁL'] } },
  vez4: { dum: 'vez', plan: '182', po: 'vez3', cena: { stribro: 9, krystal: 4 }, da: { stroj: { vez: 4 } },
    jmeno: ['Těžní věž 4', 'Těžní věž 4'], popis: 'Jednou za misi obrátíš pořadí příštích kamenů v jednom sloupci.', dar: ['Těžní věž 4', 'jednou obrátíš pořadí příštích kamenů'], vNavodu: 'vez2',
    karta: { ikona: 'lucerna', titul: 'TĚŽNÍ VĚŽ 4', jak: 'Ťukni na malý kámen nad deskou a pak na kolečko se šipkami.', co: 'Kameny, které mají do sloupce spadnout, si prohodí pořadí. Jde to jednou za misi a tah to nestojí.', obraz: 'detail-vez', vyrez: [0, 0, 1], ukazky: [] } },
  lazne: { plan: '188', cena: { stribro: 10, krystal: 5 }, misto: { cast: 'zalavkou', s: [1110, 604, 106], v: [512, 1093, 106], obr: 'horke-lazne', /* terasa, na které stojí: nastroje/terasa-pod-dum.py */ spolu: [{ obr: 'terasa-pod-dum', vzadu: true, s: [1110, 640, 61], v: [512, 1128, 62] }] }, rika: [['npc-hornik', 'Horník si vzal do vody helmu. Prý ze zvyku.'], ['npc-kutil', 'Kutil vyzkoušel plovoucí mýdlo. Neplave.'], ['npc-hornice', 'Kdo vydrží nejdéle? Hornice. Usnula tam.'], ['npc-posel', 'Posel přišel s dopisem. Teď je mokrý i dopis.']],
    jmeno: ['Horké lázně', 'Horké lázně'], popis: 'Horníci se po směně ohřejí. V oknech se svítí dlouho do noci.', dar: ['Horké lázně', 'horníci se po směně ohřejí'],
    karta: { ikona: 'stavba-lazne', titul: 'HORKÉ LÁZNĚ', jak: 'V městečku přejdi za lávku a ťukni na lázně vedle Lampárny.', co: 'Pokaždé se dozvíš, co se uvnitř zrovna děje.', obraz: 'mesto-lavka', vyrez: [0, 0.3, 1], ukazky: [] } },
  'nastavec-propad': { dum: 'strojovna', rada: 'okenko', plan: '188A', po: 'okenko1', treba: ['naloz1'], cena: { stribro: 7, krystal: 4 }, da: { nastavec: 'propad' },
    jmeno: ['Nástavec Boční propad', 'Nástavec Boční propad'], popis: 'Dvojice náloží vybuchne třikrát po sobě doleva, nebo doprava.', dar: ['Boční propad', 'dvě nálože se propadnou do strany'],
    karta: { ikona: 'stavba-nastavec-propad', titul: 'BOČNÍ PROPAD', jak: 'Dej nástavec do okénka. V misi přetáhni nálož na nálož a vyber stranu: doleva, nebo doprava.', co: 'Tři výbuchy půjdou po sobě tam, kam ukážeš, ne dolů.', ukazky: ['propad'], popisky: ['TŘI VÝBUCHY DO STRANY'] } },
};
// Zakázky: pole jako v nakupy3.mjs, ceka jako u nákupů. Čísla v zakázkách jsou odhad, dokud je nezměří bot na skutečných misích.
const vLedu = (g) => parseInt(g?.id) >= 161 && parseInt(g.id) <= 192;
// Zakázky jsou z návrhu zóny (docs/navrh/oblast-6.md), rozdělené jako ve čtvrté.
const BEZNE = [
  { id: 'stribro100', kdo: 'Tavič', co: 'Vytěž celkem 100 kusů stříbra.', dily: 2, kdy: '162', splni: (g, m) => m.pocty?.stribro >= 100 },
  { id: 'sneznice', kdo: 'Ledař', co: 'Dones ze stříbrnice sněžnice.', dily: 2, kdy: '165', deska: (m) => !!m.veci?.some((v) => v.typ === 'sneznice'), splni: (g) => !!g?.veci?.some((v) => v.typ === 'sneznice') }, // stačí vyhrát kteroukoli misi, ve které leží; číslo mise návrh neurčuje
];
export const ZAKAZKY6_NOVE = [
  { id: 'celykrapnik', kdo: 'Kovářka', co: 'Rozbij jedním tahem celý krápník vysoký tři pole.', dily: 2, kdy: '165', splni: (g) => g?.stat.krapnikTahem >= 3 },
  { id: 'krapnikpadem', kdo: 'Tesař', co: 'Rozbij poslední kousek krápníku pádem věci.', dily: 2, kdy: '168', splni: (g) => g?.stat.krapnikPadem > 0 },
  { id: 'trikrapniky', kdo: 'Ledař', co: 'Zkrať jedním spojením tři krápníky.', dily: 2, kdy: '171', splni: (g) => g?.stat.nejKrapniku >= 3 },
  { id: 'nastavcem', kdo: 'Strojník', co: 'Vyhraj tři mise, ve kterých složíš dvojici, kterou mění tvůj nástavec.', dily: 2, kdy: '173', stoji: 'okenko1', splni: (g, m) => m?.pocty?.nastavcem >= 3 },
  { id: 'zavripuklinu', kdo: 'Ledař', co: 'Zavři puklinu dřív, než něco zmrazí.', dily: 2, kdy: '183', splni: (g) => g?.stat.puklinaVcas > 0 },
  { id: 'zbelale', kdo: 'Učitelka', co: 'Seber v jedné misi tři kameny, které zrovna zbělaly.', dily: 2, kdy: '185', splni: (g) => g?.stat.zbelalych >= 3 },
];
export const MISTROVSKE6 = [
  { id: 'mLedVlny', kdo: 'Učitelka', co: 'Zahraj v Ledové stříbrnici tah, po kterém se kameny spojí osmkrát.', splni: (g) => vLedu(g) && g.stat.vlna >= 8 },
  { id: 'mLedPad', kdo: 'Tesař', co: 'Rozbij v Ledové stříbrnici devět polí skály jedním pádem věci.', splni: (g) => vLedu(g) && g.stat.nejPad >= 9 },
].map((z) => ({ dily: 4, kdy: '167', stoji: 'hostinec3', mistr: true, ...z }));
export const ZAKAZKY6 = [...BEZNE, ...ZAKAZKY6_NOVE, ...MISTROVSKE6];
