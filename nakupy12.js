// Co v městečku přinese dvanáctá oblast, Důlní dráha: nákupy a zakázky. Význam polí je popsaný v nakupy2.mjs a nakupy3.mjs, pole ceka v nakupy4.mjs. Soubor zatím nikdo nečte. Texty jsou od továrny Texty (docs/navrh/texty-nakupy-12.md).
// Pole dum, plan, po, zdarma a cena patří plánu (docs/navrh/nakupy.json): mění se tam a shodu hlídá node nastroje/tovarna-nakupu.mjs 12 kontrola. Místa v části ureky jsou změřená na malbách.
export const NAKUPY12 = {
  vrtak4: { dum: 'strojovna', rada: 'vrtak', plan: '366', po: 'vrtak3', cena: { platina: 8, uhli: 4 }, da: { stroj: { vrtak: 4 } },
    jmeno: ['Vrták 4', 'Vrták 4'], popis: 'Vrták při jízdě jednou zahne do strany. Kam, to určíš ty.', dar: ['Vrták 4', 'jednou zahne tam, kam určíš'],
    karta: { vznik: true, ikona: 'vrtak', titul: 'VRTÁK 4', jak: 'Ťukni na vrták, pak na pole vedle jeho dráhy, kam má zahnout, a znovu na vrták.', co: 'Jede třeba po řadě a tam, kde jsi ťukl, zahne nahoru nebo dolů. Zahnout může jen jednou za jízdu. Když nic neurčíš, jede rovně. Dál dává každé skále v cestě tři rány a na konci zasáhne i skály vedle.', ukazky: ['vrtak4'], popisky: ['ZAHNE, KDE UKÁŽEŠ'] } },
  vozovna1: { dum: 'vozovna', plan: '354', cena: { platina: 2, uhli: 1 }, da: { stroj: { vozovna: 1 } },
    jmeno: ['Vozovna', 'Vozovnu'], popis: 'Jednou za misi vyměníš jeden druh nářadí za jiný, který máš doma.', dar: ['Vozovna', 'v misi vyměníš jeden druh nářadí'],
    karta: { ikona: 'stavba-vozovna1', titul: 'VOZOVNA', jak: 'V misi podrž prst dole na nářadí, které nechceš. Pak ťukni na jiné, které sis nechal doma.', co: 'Do mise si bereš tři druhy nářadí. Když zjistíš, že potřebuješ jiné, jeden druh takhle vyměníš. Jde to jen jednou za misi.', ukazky: [], obraz: 'detail-vozovna', vyrez: [0, 0, 1] } },
  vlacek: { plan: '358', cena: { platina: 6, uhli: 3 }, misto: { cast: 'ureky', s: [755, 858], v: [300, 1384] }, rika: [['stavba-vlacek', 'Dnes veze melouny. Pes běží za ním a čeká, až mu hodí ten zelený míček.'], ['stavba-vlacek', 'Dnes veze slámu. Uprostřed spí Strážný a myslí si, že hlídá.'], ['stavba-vlacek', 'Dnes veze samé židle. Posadit se nejde, všechny jsou vzhůru nohama.'], ['stavba-vlacek', 'Dnes veze koláče. Do zatáčky vjel plný, ze zatáčky už ne.']],
    jmeno: ['Vlak kolem městečka', 'Vlak kolem městečka'], popis: 'Mezi domy bude jezdit malý vlak. Pokaždé poveze něco jiného.', dar: ['Vlak kolem městečka', 'pokaždé veze něco jiného'],
    karta: { ikona: 'stavba-vlacek', titul: 'VLAK KOLEM MĚSTEČKA', jak: 'V městečku přejdi k řece, počkej na vlak a ťukni na něj.', co: 'Malý vlak jezdí po kolejích mezi domy. Podívej se, co zrovna veze, příště to bude zase něco jiného.', ukazky: [], obraz: 'mesto-reka', vyrez: [0, 0.3, 1] } },
  sonar4: { dum: 'strojovna', rada: 'sonar', plan: '359A', po: 'sonar3', zdarma: true, cena: { platina: 0 }, da: { stroj: { sonar: 4 } },
    jmeno: ['Sonar 4', 'Sonar 4'], popis: 'Skála dostane ránu za každý kámen, který sonar sebere vedle ní.', dar: ['Sonar 4', 'víc kamenů u skály dá víc ran'],
    karta: { vznik: true, ikona: 'sonar', titul: 'SONAR 4', jak: 'Sonar skládáš pořád stejně: pět kamenů v řadě. Když ho odpálíš, vyber barvu, kterou má sebrat.', co: 'Sonar sebere všechny kameny té barvy. Skála, vedle které jich ležely tři, dostane tři rány, u čtyř dostane čtyři. Víc jí nedá, dvě ale dá vždycky, i za jediný kámen.', ukazky: ['sonar4'], popisky: ['AŽ ČTYŘI RÁNY DO SKÁLY'] } },
  'nastavec-vyhybka': { dum: 'strojovna', rada: 'okenko', plan: '363A', po: 'okenko1', cena: { platina: 7, uhli: 4 }, da: { nastavec: 'vyhybka' },
    jmeno: ['Nástavec Výhybka', 'Nástavec Výhybka'], popis: 'Dvojice s vrtákem se o věc ve skále nezastaví. Objede ji a jede dál.', dar: ['Výhybka', 'dvojice s vrtákem objede věc ve skále'],
    karta: { ikona: 'stavba-nastavec-vyhybka', titul: 'VÝHYBKA', jak: 'Dej nástavec do okénka. V misi pak přetáhni vrták na jiný power-up.', co: 'Platí pro každou dvojici, ve které je vrták. Když jí v cestě vězí věc, objede ji a pokračuje za ní. Dvojice bez vrtáku a vrták sám zůstanou stejné.', ukazky: ['vyhybka'], popisky: ['OBJEDE VĚC A JEDE DÁL'] } },
  'jizdni-rad': { dum: 'vozovna', plan: '376', po: 'vozovna1', cena: { platina: 7, uhli: 4 }, da: { stroj: { jizdniRad: 1 } },
    jmeno: ['Jízdní řád', 'Jízdní řád'], popis: 'Jednou za misi si zavoláš výtah a další kus nářadí přijede hned.', dar: ['Jízdní řád', 'jednou za misi přijede nářadí hned'],
    karta: { ikona: 'stavba-jizdni-rad', titul: 'JÍZDNÍ ŘÁD', jak: 'Když v misi potřebuješ nářadí, ťukni na výtah.', co: 'Výtah vozí nářadí vždycky po několika tazích. Tentokrát čekat nemusíš a další kus dostaneš hned. Jde to jednou za misi.', ukazky: [], obraz: 'detail-vozovna', vyrez: [0, 0, 1] } },
  nadrazi: { plan: '358A', po: 'vlacek', cena: { platina: 6, uhli: 3 }, misto: { cast: 'ureky', s: [84, 806, 104], v: [124, 1466, 104], obr: 'nadrazi' }, rika: [['stavba-nadrazi', 'Pán s papouškem vystoupil z vlaku. Papoušek zařval: Nastupovat!'], ['stavba-nadrazi', 'Vlak přijel přesně na minutu. Nikdo mu to nevěřil.'], ['stavba-nadrazi', 'Holčička vybalila z kufru kočku. Kočka vybalila ponožku.'], ['stavba-nadrazi', 'Lavička je obsazená. Kocour čeká na vlak se sardinkami.']],
    jmeno: ['Nádraží', 'Nádraží'], popis: 'Vlak bude mít kde stavět. Vystoupí z něj noví obyvatelé s kufry.', dar: ['Nádraží', 'vlakem přijíždějí noví obyvatelé'],
    karta: { ikona: 'stavba-nadrazi', titul: 'NÁDRAŽÍ', jak: 'V městečku přejdi k řece a ťukni na nádraží.', co: 'Vlak tu zastaví a vystoupí z něj lidé s kufry. Budou v městečku bydlet.', ukazky: [], obraz: 'mesto-reka', vyrez: [0, 0.3, 1] } },
  hedvika: { obrazek: 'portret-hedvika', dum: 'ubytovna', plan: '373A', po: 'ubytovna1', cena: { platina: 8, uhli: 4 }, da: { partak: 'hedvika' },
    jmeno: ['Hedvika', 'Hedviku'], popis: 'Parťačka strojnice. Přestaví ti power-up na jiný druh.', dar: ['Hedvika', 'parťačka změní power-up na jiný druh'],
    karta: { ikona: 'portret-hedvika', titul: 'PARŤAČKA HEDVIKA', jak: 'Spojuj modré kameny. Až jich bude dvanáct, ťukni na Hedviku, pak na power-up a vyber nový druh.', co: 'Z vrtáku tak můžeš mít třeba nálož. Power-up zůstane ležet a odpálíš ho, kdy chceš. Nestojí to tah a jde to nejvýš dvakrát za misi. Hedviku si vybereš na kartě mise.', ukazky: ['hedvika'], popisky: ['Z JEDNOHO DRUHU JE JINÝ'] } },
  naraznik: { dum: 'strojovna', rada: 'podvozek', plan: '372A', po: 'podvozek5', zdarma: true, cena: { platina: 0 }, da: { stroj: { naraznik: 1 } },
    jmeno: ['Kolejový nárazník', 'Kolejový nárazník'], popis: 'Když věc spadne na jinou věc, skála pod nimi dostane všechny rány.', dar: ['Kolejový nárazník', 'úder pádu projde i přes jinou věc'],
    karta: { ikona: 'stavba-naraznik', titul: 'KOLEJOVÝ NÁRAZNÍK', jak: 'Funguje sám. Odkryj věc ve skále a nech ji spadnout.', co: 'Věc při pádu udeří do skály pod sebou. Když je mezi nimi ještě jiná věc, úder jí projde a skála pod ní dostane stejně ran, jako by tam nic nebylo.', ukazky: ['naraznik'], popisky: ['ÚDER PROJDE PŘES VĚC'] } },
  brasnarstvi3: { dum: 'brasnarstvi', plan: '378A', po: 'brasnarstvi2', cena: { platina: 7, uhli: 4 }, da: { stroj: { brasna: 3 } },
    jmeno: ['Brašnářství 3', 'Brašnářství 3'], popis: 'Dvě nářadí, která k sobě patří, použiješ naráz na jednom místě.', dar: ['Brašnářství 3', 'dvě nářadí použiješ naráz'],
    karta: { ikona: 'stavba-brasnarstvi3', titul: 'BRAŠNÁŘSTVÍ 3', jak: 'V misi ťukni na jedno nářadí z páru, hned potom na druhé a pak dvakrát na pole.', co: 'K sobě patří krumpáč s bombou, hák s dynamitem a hadice s bombou. Pár udělá na jednom místě to, co umí obě nářadí. Z každého ubude jeden kus.', ukazky: ['brasna3'], popisky: ['OBĚ NÁŘADÍ NARÁZ'] } },
  drezina: { plan: '368A', po: 'vlacek', cena: { platina: 5, uhli: 2 }, misto: { cast: 'ureky', s: [1200, 856, 56], v: [498, 1404, 48], obr: 'drezina' }, rika: [['stavba-drezina', 'Kutil tlačí páku dolů, Horník ji zvedá. Oba křičí: Nekaz mi to!'], ['stavba-drezina', 'Pes drezínu předběhl třikrát. Dvakrát se pro ni musel vrátit.'], ['stavba-drezina', 'V zatáčce jim uletěla čepice. Příští kolo ji zase nabrali.'], ['stavba-drezina', 'Z kopce jede sama. Všichni se ale tváří, že dál pumpují.']],
    jmeno: ['Drezína', 'Drezínu'], popis: 'Dostaneš drezínu, malý vozík na koleje. Ťukni a projede městečko.', dar: ['Drezína', 'po ťuknutí projede celé městečko'],
    karta: { ikona: 'stavba-drezina', titul: 'DREZÍNA', jak: 'V městečku přejdi k řece, najdi na kolejích drezínu a ťukni na ni.', co: 'Drezína se rozjede a projede celé městečko.', ukazky: [], obraz: 'mesto-reka', vyrez: [0, 0.3, 1] } },
  'vozik-vyrobek': { dum: 'vozovna', plan: '380A', po: 'vozovna1', cena: { platina: 5, uhli: 3 },
    jmeno: ['Prázdný vozík', 'Prázdný vozík'], popis: 'Naučíš se vyrábět vozík. Odveze z desky celou spodní řadu kamenů.', dar: ['Prázdný vozík', 'odveze spodní řadu kamenů'],
    karta: { ikona: 'stavba-vozik-vyrobek', titul: 'PRÁZDNÝ VOZÍK', jak: 'Vyrobíš ho na kartě mise nebo tady ve Vozovně, stojí jeden díl. V misi na něj ťukni dvakrát.', co: 'Vozík odveze volné kameny z řady, která je na desce úplně dole. Skála, věci a power-upy zůstanou. Tah to nestojí a kameny se do cíle nepočítají.', ukazky: ['vozik'], popisky: ['ODVEZE VOLNÉ KAMENY DOLE'] } },
  rysovna5: { dum: 'rysovna', plan: '380', po: 'rysovna4', cena: { platina: 6, uhli: 3 }, ceka: 'čtyři překreslené mise R17 až R20 s vláčkem',
    jmeno: ['Rýsovna 5', 'Rýsovnu 5'], popis: 'Další čtyři staré mise budou překreslené. Přibude vláček a drezína.', dar: ['Rýsovna 5', 'čtyři staré mise s vláčkem'],
    karta: { ikona: 'planek', titul: 'RÝSOVNA 5', jak: 'Vyber si jednu z překreslených misí a zahraj si ji.', co: 'Jsou to čtyři mise, které už znáš. Teď v nich najdeš vláček a drezínu, takže se budou hrát jinak.', ukazky: [], pomer: 0.52, obraz: 'detail-rysovna', vyrez: [0, 0.04, 1] } },
  'hlidac-zavor': { obrazek: 'portret-hlidac', plan: '382', po: 'vlacek', cena: { platina: 6, uhli: 3 }, misto: { cast: 'ureky', s: [578, 808, 66], v: [404, 1318, 44], obr: 'zavory', kusy: [{ obr: 'zavory-rameno', stred: [.696, .7], v: .191, okolo: [.064, .5], zavora: 78 }] }, rika: [['portret-hlidac', 'Závory jsou dole. Kocour je podešel, Strážný čeká.'], ['portret-hlidac', 'Závory šly nahoru. Hlídač se lekl a zase je spustil.'], ['portret-hlidac', 'Dneska nejel žádný vlak. Závory jely devětkrát.'], ['portret-hlidac', 'Na praporek si sedl motýl. Hlídač od té doby nemává.']],
    jmeno: ['Hlídač závor', 'Hlídače závor'], popis: 'K přejezdu přijde hlídač. Závory spustí, i když zrovna nic nejede.', dar: ['Hlídač závor', 'spouští závory, i když nic nejede'],
    karta: { ikona: 'portret-hlidac', titul: 'HLÍDAČ ZÁVOR', jak: 'V městečku přejdi k řece. Hlídač stojí u přejezdu přes koleje a jde na něj ťuknout.', co: 'Je to nový obyvatel městečka. Závory spouští pro jistotu i ve chvíli, kdy žádný vlak nejede.', ukazky: [], obraz: 'mesto-reka', vyrez: [0, 0.3, 1] } },
};
// Zakázky jsou z návrhu zóny (docs/navrh/oblast-12.md), rozdělené jako ve čtvrté. Čísla jsou odhad, dokud je nezměří bot na skutečných misích.
const vDraze = (g) => parseInt(g?.id) >= 353 && parseInt(g.id) <= 384;
const BEZNE = [
  { id: 'platina100', kdo: 'Tavič', co: 'Vytěž celkem 100 kusů platiny.', dily: 2, kdy: '354', splni: (g, m) => m.pocty?.platina >= 100 },
];
export const ZAKAZKY12_NOVE = [
  { id: 'jizdaspoje', kdo: 'Hodinář', co: 'Ať po jedné jízdě vláčku vzniknou dvě spojení.', dily: 1, kdy: '357', splni: (g) => g?.stat.nejJizdaSpoj >= 2 },
  { id: 'jizdapet', kdo: 'Strojník', co: 'Popojeď vláčkem tak, aby se spojilo pět kamenů v řadě.', dily: 1, kdy: '360', splni: (g) => g?.stat.jizdaPeti >= 1 },
  { id: 'vlakdevet', kdo: 'Kovářka', co: 'Popojeď vláčkem, který je dlouhý devět polí.', dily: 1, kdy: '365', splni: (g) => g?.stat.nejVlacek >= 9 },
  { id: 'odvezpowerup', kdo: 'Střelmistrová', co: 'Odvez power-up vláčkem aspoň o tři pole a potom ho odpal.', dily: 2, kdy: '367', splni: (g) => g?.stat.odvezeno >= 1 },
  { id: 'dvakratpaka', kdo: 'Vodařka', co: 'Ať drezína jedním tahem popojede dvakrát.', dily: 1, kdy: '376', splni: (g) => g?.stat.nejPaka >= 2 },
  { id: 'drezinavrata', kdo: 'Prachmistrová', co: 'Rozraz vrata drezínou.', dily: 1, kdy: '379', splni: (g) => g?.stat.drezinaVrat >= 1 },
  { id: 'volnakolej', kdo: 'Tesař', co: 'Doveď drezínu do tunelu tak, aby do ničeho nevrazila.', dily: 2, kdy: '381', splni: (g) => g?.stat.drezinaVolna >= 1 },
];
export const MISTROVSKE12 = [
  { id: 'mDrahaVrtaky', kdo: 'Strojník', co: 'Slož za jednu misi v Důlní dráze osm vrtáků.', splni: (g) => vDraze(g) && g.stat.vyrobeno.vrtak >= 8 },
  { id: 'mDrahaKlec', kdo: 'Zvoník', co: 'Vyhraj v Důlní dráze s plnou klecí a nepoužij nářadí.', splni: (g) => vDraze(g) && !!g.plna && !g.stat.naradi },
].map((z) => ({ dily: 2, kdy: '359', stoji: 'hostinec3', mistr: true, ...z }));
export const ZAKAZKY12 = [...BEZNE, ...ZAKAZKY12_NOVE, ...MISTROVSKE12];
