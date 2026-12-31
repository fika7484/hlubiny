// Co v městečku přinese sedmnáctá oblast, Podzemní moře: nákupy a zakázky. Význam polí je popsaný v nakupy2.mjs a nakupy3.mjs, pole ceka v nakupy4.mjs. Texty jsou od továrny Texty (docs/navrh/texty-nakupy-17.md).
// Pole dum, plan, po, zdarma a cena patří plánu (docs/navrh/nakupy.json): mění se tam a shodu hlídá node nastroje/tovarna-nakupu.mjs 17 kontrola. Klíče v poli da jsou z předávky Pravidel (docs/predani/pravidla-zona17.md, 3c7e312), pole ceka u nich se smaže, až větev claude/pravidla-zona17 bude ve hře. Ukázky ke kartám mají v hra/vybava17.mjs: podberak1, jadro2, ema2, perla, klidnaHlava, plast, podberak2, hladina, Nádrž žádnou; doplní se zároveň i s popisky. Místa v části ureky jsou změřená na malbách.
export const NAKUPY17 = {
  pristav1: { dum: 'pristav', plan: '525', cena: { safir: 7, cin: 3 }, da: { naradi: { sit: 1 } },
    jmeno: ['Přístav', 'Přístav'], popis: 'Dostaneš podběrák. Chytí padající kameny a vysype je do jiného sloupce.', dar: ['Přístav', 'podběrák přesype padající kameny jinam'],
    karta: { naradi: 'sit', ikona: 'podberak', titul: 'PODBĚRÁK', jak: 'Vyber ho dole na liště. Ťukni na sloupec, nad kterým má chytat, a pak na ten, kam má vysypat.', co: 'Co by spadlo do prvního sloupce, spadne do druhého. Hodí se, když jednomu sloupci chybí barva, která padá vedle. Chytá jeden tah a máš ho dvakrát za misi. Zapnout ho tah nestojí.', ukazky: ['podberak1'], popisky: ['CHYTÍ TADY, VYSYPE TAM'] } },
  nadrz1: { dum: 'strojovna', rada: 'klec', plan: '514', cena: { safir: 2, cin: 1 }, da: { stroj: { nadrz: 1 } },
    jmeno: ['Nádrž', 'Nádrž'], popis: 'V každé misi budeš mít o jeden tah víc.', dar: ['Nádrž', 'v každé misi máš o tah víc'],
    karta: { ikona: 'stavba-nadrz1', titul: 'NÁDRŽ', jak: 'Funguje sama. Tah navíc máš od začátku každé mise.', co: 'Bagr uveze víc paliva, a tak ujede dál. Platí to i v misích, které už máš vyhrané, a v bočních štolách.', ukazky: [] } },
  majak: { plan: '517', cena: { safir: 8, cin: 3 }, misto: { cast: 'ureky', s: [1507, 812, 150], v: [832, 1450, 122], obr: 'majak' },
    jmeno: ['Maják', 'Maják'], popis: 'Světlo z majáku se točí nad řekou. Koho osvítí, ten poskočí.', dar: ['Maják', 'koho osvítí, ten poskočí'],
    karta: { ikona: 'stavba-majak', titul: 'MAJÁK', jak: 'V městečku přejdi k řece. Maják najdeš hned podle světla.', co: 'Kužel světla se pomalu točí dokola. Koho zrovna osvítí, ten poskočí a zakývá se.', ukazky: [], obraz: 'mesto-reka', vyrez: [0, .3, 1] } },
  jadro2: { dum: 'strojovna', rada: 'jadro', plan: '519A', po: 'jadro1', zdarma: true, cena: { safir: 0 }, da: { stroj: { jadro: 2 } },
    jmeno: ['Tavicí jádro 2', 'Tavicí jádro 2'], popis: 'Z jádra a jiného power-upu budou tři stejné power-upy.', dar: ['Tavicí jádro 2', 'spoj ho s power-upem a budeš mít tři'],
    karta: { ikona: 'stavba-jadro2', titul: 'TAVICÍ JÁDRO 2', jak: 'Přetáhni jádro na power-up vedle něj, nebo power-up na jádro.', co: 'Zůstanou po nich tři stejné power-upy: jeden na místě jádra, druhý na místě toho původního a třetí na nejbližším kameni. Odpálíš je, kdy chceš. Kotel ani druhé jádro zkopírovat nejde.', ukazky: ['jadro2'], popisky: ['Z JEDNOHO TŘI'] } },
  ema2: { dum: 'ubytovna', plan: '522A', po: 'ema', cena: { safir: 8, cin: 4 }, da: { stroj: { ema: 2 } },
    jmeno: ['Emina výměna', 'Eminu výměnu'], popis: 'Ema umí i prohodit dvě barvy a jeden kámen změnit v duhový.', dar: ['Emina výměna', 'prohodí dvě barvy a z kamene udělá duhový'], vNavodu: 'ema',
    karta: { ikona: 'stavba-ema2', titul: 'EMINA VÝMĚNA', jak: 'Dobij Emu fialovými kameny. Ťukni na ni, na CELÁ DESKA, na kámen, který má být duhový, a dvakrát na druhou barvu.', co: 'Kámen, na který ťukneš, určí první barvu a sám bude duhový. Ostatní kameny té barvy dostanou druhou a naopak. Když vybereš ŠEST KAMENŮ, přebarví je Ema jako dřív.', ukazky: ['ema2'], popisky: ['DVĚ BARVY SE PROHODÍ'] } },
  perla: { dum: 'pristav', plan: '536', po: 'pristav1', cena: { safir: 5, cin: 3 },
    jmeno: ['Perla', 'Perlu'], popis: 'Naučíš se vyrábět perlu. Kámen s ní se ve spojení počítá za dva.', dar: ['Perla', 'kámen s ní se počítá za dva'],
    karta: { ikona: 'stavba-perla', titul: 'PERLA', jak: 'Vyrobíš ji na kartě mise nebo v Přístavu za jeden díl. V misi ťukni na perlu a pak dvakrát na kámen. Tah to nestojí.', co: 'Kámen s perlou se ve spojení počítá za dva. Ze tří kamenů tak vznikne vrták a ze čtyř v řadě sonar. Škebli ubere o jeden víc.', ukazky: ['perla'], popisky: ['TŘI KAMENY A VRTÁK'] } },
  lode: { plan: '527', cena: { safir: 5, cin: 2 }, misto: { cast: 'ureky', s: [1538, 580, 56], v: [734, 1434, 44], obr: 'rybarska-lod1', kresli: 'lode', druha: { obr: 'rybarska-lod2', s: [1492, 648, 49], v: [652, 1462, 38] }, okruh: { s: [1650, 590, 95, 45], v: [732, 1450, 47, 25], od: 3.7 } }, rika: [['stavba-lode', 'Dneska jsme chytili jednu rybu. Pak nás přemluvila.'], ['stavba-lode', 'Moře je klidné. To jen loď se houpe ze zvyku.'], ['stavba-lode', 'Hostinský chce úhoře. Úhoř nechce Hostinského.']],
    jmeno: ['Rybářské lodě', 'Rybářské lodě'], popis: 'Přes den krouží po vodě, večer stojí u břehu. Rybáři rádi povídají.', dar: ['Rybářské lodě', 'přes den na vodě, večer u břehu'],
    karta: { ikona: 'stavba-lode', titul: 'RYBÁŘSKÉ LODĚ', jak: 'Najdeš je dole u Přístavu. Ťukni na loď a rybáři ti něco řeknou.', co: 'Přes den krouží po vodě a večer stojí u nábřeží. Ať ťukneš kdykoli, nějaký rybář má zrovna co povídat.', ukazky: [], scena: { cast: 'ureky', vyrez: { s: [1500, 620, 330], v: [700, 1432, 260] }, naKarte: [{ obr: 'rybarska-lod1', s: [1538, 580, 62], v: [734, 1434, 50] }, { obr: 'rybarska-lod2', s: [1492, 648, 55], v: [652, 1462, 43] }] } } },
  'klidna-hlava': { dum: 'strojovna', rada: 'vystroj', plan: '533A', po: 'nadrz1', cena: { safir: 7, cin: 4 }, da: { stroj: { klid: 1 } },
    jmeno: ['Klidná hlava', 'Klidnou hlavu'], popis: 'Po třech tazích bez odpálení dostaneš tah navíc. Jednou za misi.', dar: ['Klidná hlava', 'po třech tazích bez odpálení tah navíc'],
    karta: { ikona: 'stavba-klidna-hlava', titul: 'KLIDNÁ HLAVA', jak: 'Funguje sama. Hraj tři tahy po sobě a neodpaluj power-upy.', co: 'Po třetím ti jeden tah přibude a zase můžeš odpalovat. Skládat power-upy smíš celou dobu. Jde to jednou za misi.', ukazky: ['klidnaHlava'], popisky: ['TŘI TAHY A JEDEN NAVÍC'] } },
  'tlakovy-plast': { dum: 'strojovna', rada: 'vystroj', plan: '532A', zdarma: true, cena: { safir: 0 }, da: { stroj: { plast: 1 } },
    jmeno: ['Tlakový plášť', 'Tlakový plášť'], popis: 'Power-up smete celý ledový krápník. Pod vodou sníží hladinu.', dar: ['Tlakový plášť', 'výbuch pod vodou ji sníží, krápník smete celý'],
    karta: { ikona: 'stavba-tlakovy-plast', titul: 'TLAKOVÝ PLÁŠŤ', jak: 'Funguje sám. Odpaluj power-upy pod hladinou nebo u ledového krápníku.', co: 'Ledový krápník, na který power-up dosáhne, zmizí celý. Každý power-up odpálený pod hladinou má plnou sílu a sníží vodu o jednu řadu. Kde je přepážka, klesne voda jen na jeho straně.', ukazky: ['plast'], popisky: ['VÝBUCH SNÍŽÍ VODU O ŘADU'] } },
  sit2: { dum: 'pristav', plan: '537A', po: 'pristav1', cena: { safir: 7, cin: 4 }, da: { stroj: { sit: 2 } },
    jmeno: ['Podběrák 2', 'Podběrák 2'], popis: 'Podběrák chytí i power-up a do příštího tahu ti ho podrží.', dar: ['Podběrák 2', 'podběrák podrží i power-up na příští tah'], vNavodu: 'pristav1',
    karta: { naradi: 'sit', ikona: 'podberak', titul: 'PODBĚRÁK 2', jak: 'Vyber podběrák, ťukni dvakrát na power-up a hned potom na sloupec, do kterého ho má příští tah pustit.', co: 'Power-up zmizí z desky do podběráku a příští tah spadne shora tam, kam si řekneš. Kameny přesypává pořád taky. Každé z toho je jedno použití.', ukazky: ['podberak2'], popisky: ['POWER-UP POČKÁ V PODBĚRÁKU'] } },
  'nastavec-hladina': { dum: 'strojovna', rada: 'okenko', plan: '541A', po: 'okenko1', treba: ['sprahlo3', 'sonar'], cena: { safir: 8, cin: 4 }, da: { nastavec: 'hladina' },
    jmeno: ['Nástavec Změněná barva', 'Nástavec Změněná barva'], popis: 'Stroj z Kotle a sonaru změní, která barva padá. Do skály netluče.', dar: ['Změněná barva', 'místo zvolené barvy padá jiná'],
    karta: { ikona: 'stavba-nastavec-hladina', titul: 'ZMĚNĚNÁ BARVA', jak: 'Dej nástavec do okénka. V misi přetáhni sonar na plný Kotel a vyber dvě barvy.', co: 'Kameny první barvy zůstanou na desce. Dokud stroj pracuje, padá ale místo ní ta druhá. Žádné kameny nesbírá, a tak netluče ani do skály. Jiné dvojice nástavec nezmění.', ukazky: ['hladina'], popisky: ['PADÁ JINÁ BARVA'] } },
  skokani: { plan: '537', cena: { safir: 5, cin: 3 }, misto: { cast: 'ureky', s: [1598, 812, 118], v: [655, 1398, 80], obr: 'skokanska-vez', kusy: [{ kresli: 'skokan', v: { s: .42, v: .56 }, zebrik: [[.1, 1], [.1, .15]], prkno: [.95, .135], voda: { s: [54, -44], v: [38, 12] } }] }, rika: [['stavba-skokani', 'To nebyla placka. To byl pozdrav rybám.'], ['stavba-skokani', 'Salto se povedlo. Přistání si domyslete.'], ['stavba-skokani', 'Stojím tu od rána. Dívám se. To se taky počítá.']],
    jmeno: ['Skokanská věž', 'Skokanskou věž'], popis: 'U řeky bude plošina, ze které se skáče do vody.', dar: ['Skokanská věž', 'skáče se z ní do řeky'],
    karta: { ikona: 'stavba-skokani', titul: 'SKOKANSKÁ VĚŽ', jak: 'Najdeš ji na břehu řeky. Ťukni na ni a uvidíš, kdo se odváží skočit.', co: 'Pokaždé to dopadne jinak. Někdo zkusí šipku, někdo salto a někdo si to na kraji rozmyslí a sleze zase dolů.', ukazky: [], obraz: 'mesto-reka', vyrez: [0, .3, 1] } },
  kupec: { dum: 'pristav', plan: '526A', po: 'pristav1', cena: { safir: 6, cin: 3 },
    jmeno: ['Zámořský kupec', 'Zámořského kupce'], popis: 'Po deseti nově vyhraných misích přiveze tři věci. Jednu ti dá zdarma.', dar: ['Zámořský kupec', 'vyhraj deset nových misí a vyber si dárek'],
    karta: { ikona: 'stavba-kupec', titul: 'ZÁMOŘSKÝ KUPEC', jak: 'Když kotví u Přístavu, ťukni na něj a vyber si jednu ze tří věcí.', co: 'Vozí rudu, výrobky a hotové díly. Zbylé dvě věci si zase odveze. Počítají se mise, které po jeho koupi vyhraješ poprvé. Kupec na tebe počká, jak dlouho bude potřeba.', ukazky: [], scena: { cast: 'ureky', vyrez: { s: [1400, 690, 330], v: [765, 1265, 330] }, naKarte: [{ obr: 'dum-pristav', s: [1325, 738, 208], v: [772, 1291, 203] }, { obr: 'npc-kupec', s: [1500, 818, 92], v: [765, 1376, 80] }] } } },
  akvarium: { dum: 'hostinec', plan: '518A', cena: { safir: 4, cin: 2 },
    jmeno: ['Akvárium v Hostinci', 'Akvárium v Hostinci'], popis: 'Za pultem budou svítící ryby. S každou dohranou oblastí nový druh.', dar: ['Akvárium v Hostinci', 'za dohranou oblast nový druh ryb'],
    karta: { ikona: 'stavba-akvarium', titul: 'AKVÁRIUM V HOSTINCI', jak: 'V městečku otevři Hostinec a podívej se za pult.', co: 'Za každou dohranou oblast v něm plave jeden druh ryb. Ťukni na sklo a připlavou se podívat, kdo je vyrušil.', ukazky: [], scena: { malba: 'detail-hostinec', vyrez: { s: [470, 260, 330], v: [430, 300, 520] }, naKarte: [{ obr: 'akvarium', s: [573, 273, 169], v: [569, 273, 143] }] } } },
};
// Zakázky jsou z textů nákupů, od které mise visí, je návrh podle toho, kde se v zóně potkají škeble a krabi. Počítadla má jadro.mjs. Čísla jsou odhad, dokud je nezměří bot na skutečných misích.
const uMore = (g) => parseInt(g?.id) >= 513 && parseInt(g.id) <= 544;
const BEZNE = [
  { id: 'safir100', kdo: 'Tavič', co: 'Vytěž celkem 100 kusů safíru.', dily: 2, kdy: '514', splni: (g, m) => m.pocty?.safir >= 100 },
];
export const ZAKAZKY17_NOVE = [
  { id: 'skebletrojic', kdo: 'Přístavní', co: 'Otevři škebli jen trojicemi kamenů.', dily: 1, kdy: '517', splni: (g) => g?.stat.skebliTrojicemi > 0 },
  { id: 'dveskeble', kdo: 'Střelmistrová', co: 'Otevři dvě škeble jedním tahem.', dily: 1, kdy: '521', splni: (g) => g?.stat.nejSkebli >= 2 },
  { id: 'triskeble', kdo: 'Učitelka', co: 'Otevři v misi tři škeble a žádnou nenech sklapnout.', dily: 2, kdy: '522', splni: (g) => g?.stat.skebli >= 3 && !g.stat.sklaplo },
  { id: 'trikrabi', kdo: 'Hostinský', co: 'Chyť tři kraby jednou sítí.', dily: 1, kdy: '526', splni: (g) => g?.stat.nejSit >= 3 },
  { id: 'sitcela', kdo: 'Tesař', co: 'Chyť kraba sítí, která měří celých 4 × 4 pole.', dily: 1, kdy: '529', splni: (g) => g?.stat.sitCela > 0 },
  { id: 'sitsilou', kdo: 'Prachmistrová', co: 'Chyť kraba do sítě, kterou natáhne odpálený power-up.', dily: 1, kdy: '533', splni: (g) => g?.stat.sitSilou > 0 },
  { id: 'krabibez', kdo: 'Posel', co: 'Vyhraj misi s kraby a nepoužij v ní nářadí.', dily: 2, kdy: '536', splni: (g) => !!g?.maKraby && !g.stat.naradi },
];
export const MISTROVSKE17 = [
  { id: 'mMoreVlny', kdo: 'Vodařka', co: 'Udělej v Podzemním moři jedním tahem devět spojení po sobě.', splni: (g) => uMore(g) && g.stat.vlna >= 9 },
  { id: 'mMoreKlec', kdo: 'Zvoník', co: 'Vyhraj v Podzemním moři s plnou klecí a nech si aspoň pět tahů.', splni: (g) => uMore(g) && !!g.plna && g.tahy >= 5 },
].map((z) => ({ dily: 2, kdy: '519', stoji: 'hostinec3', mistr: true, ...z }));
export const ZAKAZKY17 = [...BEZNE, ...ZAKAZKY17_NOVE, ...MISTROVSKE17];
