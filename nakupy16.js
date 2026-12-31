// Co v městečku přinese šestnáctá oblast, Sopečné sklo: nákupy a zakázky. Význam polí je popsaný v nakupy2.mjs a nakupy3.mjs, pole ceka v nakupy4.mjs. Soubor zatím nikdo nečte. Texty jsou od továrny Texty (docs/navrh/texty-nakupy-16.md).
// Pole dum, plan, po, zdarma a cena patří plánu (docs/navrh/nakupy.json): mění se tam a shodu hlídá node nastroje/tovarna-nakupu.mjs 16 kontrola. Místa v části ureky jsou změřená na malbách.
export const NAKUPY16 = {
  'nastavec-brity': { dum: 'strojovna', rada: 'okenko', plan: '482', po: 'okenko1', cena: { obsidian: 6, sira: 3 }, da: { nastavec: 'brity' }, ceka: 'nástavec Odražené břity',
    jmeno: ['Nástavec Odražené břity', 'Nástavec Odražené břity'], popis: 'Dvojice s vrtákem se od kraje desky odrazí a vrátí se vedlejší řadou.', dar: ['Odražené břity', 'dvojice s vrtákem se vrátí zpátky'],
    karta: { ikona: 'stavba-nastavec-brity', titul: 'ODRAŽENÉ BŘITY', jak: 'Dej nástavec do okénka. V misi pak přetáhni vrták na jiný power-up.', co: 'Dvojice dojede na kraj desky, odrazí se a jede zpátky řadou hned vedle. Vybere si tu, kde je víc skály. Platí to pro každou dvojici s vrtákem, ostatní zůstanou stejné.', ukazky: [] } },
  'cerna-vyhlidka': { plan: '482', cena: { obsidian: 6, sira: 3 }, misto: { cast: 'ureky', s: [215, 486, 112], v: [412, 578, 112], obr: 'cerna-vyhlidka' }, rika: [['stavba-cerna-vyhlidka', 'Kutil nahoře drží dalekohled obráceně a chválí, jak jsme daleko.'], ['stavba-cerna-vyhlidka', 'Strážný vylezl až nahoru. Dolů ho teď přemlouvá pes.'], ['stavba-cerna-vyhlidka', 'Z ochozu někdo mává. Mávají mu čtyři lidé a každý myslí, že jemu.'], ['stavba-cerna-vyhlidka', 'Vítr odnesl klobouk. Teď má z celého městečka nejlepší výhled.']],
    jmeno: ['Černá vyhlídka', 'Černou vyhlídku'], popis: 'Věž z černého skla. Shora je vidět celé údolí a v noci i brána.', dar: ['Černá vyhlídka', 'je z ní vidět celé údolí'],
    karta: { ikona: 'stavba-cerna-vyhlidka', titul: 'ČERNÁ VYHLÍDKA', jak: 'V městečku přejdi k řece. Věž z černého skla stojí na skále, ťukni na ni.', co: 'Nahoře je ochoz, ze kterého je vidět celé údolí, řeka i stará brána. Pokaždé tam potkáš někoho jiného.', ukazky: [], obraz: 'mesto-reka', vyrez: [0, 0, 1] } },
  kotel4: { dum: 'strojovna', rada: 'kotel', plan: '485', po: 'kotel3', cena: { obsidian: 7, sira: 3 }, da: { stroj: { kotel: 4 } }, ceka: 'Kotel 4: stroj pracuje čtyřikrát',
    jmeno: ['Kotel 4', 'Kotel 4'], popis: 'Stroj z kotle a jiného power-upu pracuje čtyři tahy místo tří.', dar: ['Kotel 4', 'stroj z kotle pracuje o tah déle'],
    karta: { ikona: 'stavba-kotel4', titul: 'KOTEL 4', jak: 'Stroj skládáš pořád stejně: přetáhni plný kotel na jiný power-up.', co: 'Dřív stroj pracoval třikrát: hned a na konci dvou dalších tahů. Teď pracuje čtyřikrát, takže stihne o jednu práci víc.', ukazky: [] } },
  'dlouhe-ostri': { dum: 'strojovna', rada: 'vrtak', plan: '487A', po: 'vrtak4', zdarma: true, cena: { obsidian: 0 }, da: { stroj: { ostri: 1 } }, ceka: 'Dlouhé ostří',
    jmeno: ['Dlouhé ostří', 'Dlouhé ostří'], popis: 'Skála, o kterou se vrták zastaví, vydrží už jen jednu ránu.', dar: ['Dlouhé ostří', 'skála, co vrták zastaví, praskne'],
    karta: { ikona: 'stavba-dlouhe-ostri', titul: 'DLOUHÉ OSTŘÍ', jak: 'Funguje samo. Vrták skládáš pořád stejně: čtyři v řadě.', co: 'Vrták zastaví jen hodně tvrdá skála. Dřív jí dal jen pár ran. Teď v ní nechá prasklinu a na rozbití stačí jakákoli další rána.', ukazky: [] } },
  'kapesni-zrcadlo': { dum: 'brusirna', plan: '489', po: 'brusirna1', cena: { obsidian: 4, sira: 2 }, ceka: 'výrobek kapesní zrcadlo',
    jmeno: ['Kapesní zrcadlo', 'Kapesní zrcadlo'], popis: 'Naučíš se vyrábět zrcadlo. První výbuch zopakuje na druhé straně.', dar: ['Kapesní zrcadlo', 'první výbuch zopakuje naproti'],
    karta: { ikona: 'stavba-kapesni-zrcadlo', titul: 'KAPESNÍ ZRCADLO', jak: 'Vyrobíš ho na kartě mise nebo v Brusírně za jeden díl. V misi pak funguje samo.', co: 'První výbuch v misi se zopakuje ještě jednou na druhé straně desky. Co je vlevo, opakuje se stejně daleko vpravo. Jedno zrcadlo vydrží na jeden výbuch.', ukazky: [] } },
  matous2: { dum: 'ubytovna', plan: '492', po: 'matous', cena: { obsidian: 6, sira: 3 }, da: { stroj: { matous: 2 } }, ceka: 'Matoušova hřívna',
    jmeno: ['Matoušova hřívna', 'Matoušovu hřívnu'], popis: 'Matouš umí i dát ránu všem skalám v jedné vodorovné řadě.', dar: ['Matoušova hřívna', 'Matouš dá ránu celé řadě skal'], vNavodu: 'matous',
    karta: { ikona: 'stavba-matous2', titul: 'MATOUŠOVA HŘÍVNA', jak: 'Nasbírej dvanáct žlutých kamenů. Ťukni na Matouše, vyber řadu a pak ťukni dvakrát na skálu v ní.', co: 'Každá skála v té řadě dostane jednu ránu. Matouš umí pořád i udeřit do jedné skály a do čtyř kolem ní, pokaždé si vybereš. Skleněné patro nerozbije. Nestojí to tah.', ukazky: [] } },
  zrcadla: { plan: '495', cena: { obsidian: 4, sira: 2 }, misto: { cast: 'ureky', s: [345, 488, 84], v: [550, 576, 76], obr: 'zrcadlova-ulicka' }, rika: [['stavba-zrcadla', 'Kocour se pohádal se svým obrazem. Skončilo to nerozhodně.'], ['stavba-zrcadla', 'Holčička udělala obličej. Sklo jí ho hned vrátilo.'], ['stavba-zrcadla', 'Muzikant tu zkouší ve třech. Dva z nich nehrají.'], ['stavba-zrcadla', 'Strážný tu zatkl podezřelého. Měl úplně stejnou čepici.']],
    jmeno: ['Zrcadlová ulička', 'Zrcadlovou uličku'], popis: 'V uličce z leštěného skla potkávají lidé sami sebe.', dar: ['Zrcadlová ulička', 'každý v ní potká sám sebe'],
    karta: { ikona: 'stavba-zrcadla', titul: 'ZRCADLOVÁ ULIČKA', jak: 'V městečku přejdi k řece a ťukni na uličku mezi skly.', co: 'Skla jsou tak hladká, že se v nich každý vidí. Někdo se pozdraví, někdo si uhladí vousy a někdo se lekne.', ukazky: [], obraz: 'mesto-reka', vyrez: [0, 0.3, 1] } },
  'nastavec-miny': { dum: 'strojovna', rada: 'okenko', plan: '498', po: 'okenko1', treba: ['sonar', 'naloz1'], cena: { obsidian: 6, sira: 3 }, da: { nastavec: 'miny' }, ceka: 'nástavec Vlastní minové pole',
    jmeno: ['Nástavec Vlastní minové pole', 'Nástavec Vlastní minové pole'], popis: 'Sonar s náloží položí čtyři miny tam, kam sám ukážeš.', dar: ['Vlastní minové pole', 'čtyři miny rozmístíš sám'],
    karta: { ikona: 'stavba-nastavec-miny', titul: 'VLASTNÍ MINOVÉ POLE', jak: 'Dej nástavec do okénka. V misi přetáhni sonar na nálož a ťukni na čtyři pole.', co: 'Mina je nálož, která zůstane ležet na desce a odpálíš ji, kdy chceš. Bez nástavce si miny najdou místo samy. Ostatní dvojice zůstanou stejné.', ukazky: [] } },
  'tezky-sesuv': { dum: 'strojovna', rada: 'podvozek', plan: '499A', po: 'podvozek5', zdarma: true, cena: { obsidian: 0 }, da: { stroj: { sesuv: 1 } }, ceka: 'Těžký sesuv',
    jmeno: ['Těžký sesuv', 'Těžký sesuv'], popis: 'Sloupec kamenů, který spadne z výšky, dá ránu skále pod sebou.', dar: ['Těžký sesuv', 'padající kameny dají skále ránu'],
    karta: { ikona: 'stavba-tezky-sesuv', titul: 'TĚŽKÝ SESUV', jak: 'Funguje sám. Udělej pod kameny díru hlubokou aspoň tři pole.', co: 'Když kameny spadnou o tři pole nebo víc, udeří do skály, na kterou dopadnou, a dají jí jednu ránu. Nezáleží na tom, kolik kamenů ve sloupci je.', ukazky: [] } },
  brus4: { dum: 'brusirna', plan: '502', po: 'brus3', cena: { obsidian: 6, sira: 3 }, da: { stroj: { brus: 4 } }, ceka: 'Brus 4: vrták ze tří kamenů',
    jmeno: ['Brus 4', 'Brus 4'], popis: 'Brus vybrousí vrták ze tří stejných kamenů, které leží vedle sebe.', dar: ['Brus 4', 'ze tří kamenů vybrousí vrták'], vNavodu: 'brusirna1',
    karta: { naradi: 'brus', ikona: 'brus', titul: 'BRUS 4', jak: 'Ťukni dole na brus, pak na jeden ze tří stejných kamenů a nakonec ukaž, kam má vrták mířit.', co: 'Tři kameny leží do rohu, v řadě by se spojily samy. Dva zmizí a ze třetího je vrták. Tah to nestojí. Na jediném kameni umí brus pořád to, co dřív.', ukazky: [] } },
  kavarna: { plan: '504', cena: { obsidian: 4, sira: 2 }, misto: { cast: 'ureky', s: [545, 540, 84], v: [540, 1316, 60], obr: 'kavarna-u-skla' }, rika: [['stavba-kavarna', 'Kovářka pije kávu z půllitru. Hrníček by jí v ruce nenašli.'], ['stavba-kavarna', 'Zvoník pije čaj přesně v pět. Lžička mu u toho odbíjí.'], ['stavba-kavarna', 'U krajního stolku se dva hádají, kdo zaplatí. Oba myslí toho druhého.'], ['stavba-kavarna', 'Pes sedí na židli a tváří se, že už si objednal.']], ceka: 'obraz městečka: dvojice lidí u stolků',
    jmeno: ['Kavárna U Skla', 'Kavárnu U Skla'], popis: 'U řeky bude terasa se stolky. U každého sedí jiná dvojice lidí.', dar: ['Kavárna U Skla', 'schází se tu celé městečko'],
    karta: { ikona: 'stavba-kavarna', titul: 'KAVÁRNA U SKLA', jak: 'V městečku přejdi k řece a ťukni na kavárnu.', co: 'Kávu tu pijí lidé z celého městečka. Pokaždé tu sedí někdo jiný a pokaždé se probírá něco důležitého.', ukazky: [], obraz: 'mesto-reka', vyrez: [0, 0.3, 1] } },
  svetlice4: { dum: 'lamparna', plan: '504', po: 'svetlice3', cena: { obsidian: 6, sira: 3 }, da: { stroj: { svetlice: 4 } }, ceka: 'Světlice 4: nálož po třech kanárcích',
    jmeno: ['Světlice 4', 'Světlici 4'], popis: 'Když ke světlici doletí tři kanárci, vybuchne tam nálož.', dar: ['Světlice 4', 'po třech kanárcích vybuchne'], vNavodu: 'lamparna1',
    karta: { naradi: 'svetlice', ikona: 'svetlice', titul: 'SVĚTLICE 4', jak: 'Ťukni dole na světlici a pak na tři skály. Nakonec ťukni na jednu z nich znovu. Tah to nestojí.', co: 'U každé skály se počítá, kolik kanárků k ní doletělo. Po třetím tam vybuchne nálož a zasáhne i skálu kolem. Skleněné patro nerozbije.', ukazky: [] } },
  klin3: { dum: 'ledovna', plan: '508', po: 'klin2', cena: { obsidian: 6, sira: 3 }, da: { stroj: { klin: 3 } }, ceka: 'Ledový klín 3: střepy do stran',
    jmeno: ['Ledový klín 3', 'Ledový klín 3'], popis: 'Zmrzlý sloupec power-up roztříští a střepy zasáhnou oba vedlejší.', dar: ['Ledový klín 3', 'zmrzlý sloupec se roztříští do stran'], vNavodu: 'ledovna1',
    karta: { naradi: 'klin', ikona: 'klin', titul: 'LEDOVÝ KLÍN 3', jak: 'Zmraz klínem sloupec jako dřív. Potom ho zasáhni power-upem.', co: 'Led se rozletí a střepy dají ránu skále v obou sousedních sloupcích. Když zmrzlý sloupec nic nezasáhne, za dva tahy roztaje jako dřív.', ukazky: [] } },
  'skleneny-chodnik': { plan: '510', po: 'dlazba', cena: { obsidian: 4, sira: 2 }, misto: { cast: 'uveze', s: [780, 838], v: [640, 1390] },
    jmeno: ['Lesklé náměstí', 'Lesklé náměstí'], popis: 'Do dlažby přibudou černé kameny a v nich se odrážejí světla.', dar: ['Lesklé náměstí', 'v dlažbě se odrážejí světla brány'],
    karta: { ikona: 'stavba-skleneny-chodnik', titul: 'LESKLÉ NÁMĚSTÍ', jak: 'Nic dělat nemusíš. Podívej se na náměstí u Těžní věže.', co: 'Černé kameny jsou ze sopečného skla a jsou hladké jako voda. Lesknou se jako po dešti a odrážejí se v nich světla brány.', ukazky: [], obraz: 'mesto', vyrez: [0, 0.3, 1] } },
};
// Zakázky jsou z návrhu zóny (docs/navrh/oblast-16.md), rozdělené jako ve čtvrté. Čísla jsou odhad, dokud je nezměří bot na skutečných misích.
const veSkle = (g) => parseInt(g?.id) >= 481 && parseInt(g.id) <= 512;
const BEZNE = [
  { id: 'obsidian100', kdo: 'Tavič', co: 'Vytěž celkem 100 kusů obsidiánu.', dily: 2, kdy: '482', splni: (g, m) => m.pocty?.obsidian >= 100 },
];
export const ZAKAZKY16_NOVE = [
  { id: 'patropadem', kdo: 'Tesař', co: 'Rozbij skleněné patro pádem věci.', dily: 1, kdy: '487', splni: (g) => g?.stat.paterPadem > 0 },
  { id: 'dvepatra', kdo: 'Kovářka', co: 'Rozbij jedním pádem dvě skleněná patra pod sebou.', dily: 1, kdy: '489', splni: (g) => g?.stat.paterPodSebou >= 2 },
  { id: 'patropet', kdo: 'Strojník', co: 'Rozbij skleněné patro, na kterém je číslo pět.', dily: 1, kdy: '491', splni: (g) => g?.stat.nejPatro >= 5 },
  { id: 'obestrany', kdo: 'Brusič', co: 'Dvakrát v jedné misi spoj jedním tahem kameny v okně i za sklem.', dily: 1, kdy: '494', splni: (g) => g?.stat.dvojitych >= 2 },
  { id: 'zasklem', kdo: 'Střelmistrová', co: 'Odpal power-up, který leží za sklem.', dily: 1, kdy: '497', splni: (g) => g?.stat.sklemOdpal > 0 },
  { id: 'skloceli', kdo: 'Holubář', co: 'Vyhraj misi se dvěma okny a nech sklo celé.', dily: 2, kdy: '500', splni: (g) => !!g?.maDvojce && !!g.dvojce },
  { id: 'patrabez', kdo: 'Učitelka', co: 'Vyhraj misi se skleněnými patry a nepoužij v ní nářadí.', dily: 2, kdy: '503', splni: (g) => !!g?.maPatra && !g.stat.naradi },
];
export const MISTROVSKE16 = [
  { id: 'mSkloTah', kdo: 'Kovářka', co: 'Rozbij v Sopečném skle osmnáct polí skály jedním tahem.', splni: (g) => veSkle(g) && g.stat.nejTah >= 18 },
  { id: 'mSkloSonary', kdo: 'Strojník', co: 'Slož za jednu misi v Sopečném skle tři sonary.', splni: (g) => veSkle(g) && g.stat.vyrobeno.sonar >= 3 },
].map((z) => ({ dily: 2, kdy: '487', stoji: 'hostinec3', mistr: true, ...z }));
export const ZAKAZKY16 = [...BEZNE, ...ZAKAZKY16_NOVE, ...MISTROVSKE16];
