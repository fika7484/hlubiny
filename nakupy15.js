// Co v městečku přinese patnáctá oblast, Pece obrů: nákupy a zakázky. Význam polí je popsaný v nakupy2.mjs a nakupy3.mjs, pole ceka v nakupy4.mjs. Soubor zatím nikdo nečte. Texty jsou od továrny Texty (docs/navrh/texty-nakupy-15.md).
// Pole dum, plan, po, zdarma a cena patří plánu (docs/navrh/nakupy.json): mění se tam a shodu hlídá node nastroje/tovarna-nakupu.mjs 15 kontrola. Místa v části ureky jsou změřená na malbách.
export const NAKUPY15 = {
  jadro1: { dum: 'strojovna', rada: 'jadro', plan: '450', cena: { wolfram: 4, uhli: 2 }, da: { stroj: { jadro: 1 } },
    jmeno: ['Tavicí jádro', 'Tavicí jádro'], popis: 'Nový power-up ze sedmi kamenů. Změní celou jednu barvu na jinou.', dar: ['Tavicí jádro', 'změní celou jednu barvu na jinou'],
    karta: { vznik: true, ikona: 'stavba-jadro1', titul: 'TAVICÍ JÁDRO', jak: 'Spoj najednou sedm stejných kamenů nebo víc. Ťukni na jádro, vyber dvě barvy a ťukni na něj znovu.', co: 'Všechny kameny první barvy na desce se přebarví na druhou. Co se tím spojí, platí jako tvoje spojení. Z pěti v řadě nebo ze šesti kamenů vznikne sonar jako dřív, na jádro jich musí být sedm.', ukazky: ['jadroSloz', 'jadro'], popisky: ['SEDM KAMENŮ NAJEDNOU', 'Z MODRÝCH JSOU ŽLUTÉ'] } },
  tavirna3: { dum: 'tavirna', plan: '454A', po: 'tavirna2', cena: { wolfram: 6, uhli: 3 }, da: { stroj: { tavirna: 3 } },
    jmeno: ['Tavírna 3', 'Tavírnu 3'], popis: 'Slij dva stejné power-upy jednou za misi. Kromě kotlů a Tavicích jader.', dar: ['Tavírna 3', 'slije dva stejné power-upy v silnější'],
    karta: { ikona: 'stavba-tavirna3', titul: 'TAVÍRNA 3', jak: 'Ťukni v misi na značku Tavírny u rámu a pak na dva stejné power-upy. Nemusí ležet vedle sebe.', co: 'První zmizí a druhý bude silnější, jako po dalším vylepšení. Když už lepší být nemůže, dá o ránu víc. Tah to nestojí a jde to jednou za misi. Dva kotle ani dvě Tavicí jádra slít nejdou.', ukazky: ['tavirna3'], popisky: ['DRUHÁ NÁLOŽ ZESÍLÍ'], obraz: 'detail-tavirna', vyrez: [0, 0, 1] } },
  zakladatel: { plan: '453', cena: { wolfram: 6, uhli: 3 }, misto: { cast: 'ureky', s: [830, 806, 118], v: [360, 1466, 112], obr: 'socha-zakladatele' }, rika: [['stavba-zakladatel', 'Kocour spí soše na botě. Už dvě hodiny se kvůli němu ani nehnula.'], ['stavba-zakladatel', 'Holubi mají sochu rádi. Nikdy je neodhání.'], ['stavba-zakladatel', 'Horník se narovnal vedle sochy. Vyhrála o hlavu.'], ['stavba-zakladatel', 'Kutil leštil sochu celé dopoledne. Teď se v ní češe.']],
    jmeno: ['Socha zakladatele', 'Sochu zakladatele'], popis: 'Na náměstí u řeky bude stát litinový horník s krumpáčem.', dar: ['Socha zakladatele', 'litinový horník na náměstí u řeky'],
    karta: { ikona: 'stavba-zakladatel', titul: 'SOCHA ZAKLADATELE', jak: 'V městečku přejdi k řece. Socha stojí na náměstí a jde na ni ťuknout.', co: 'Tenhle horník založil naše městečko. Socha je z litiny, to je železo odlité do formy. Podstavec má z první rudy, kterou tu roztavili.', ukazky: [], obraz: 'mesto-reka', vyrez: [0, 0.3, 1] } },
  celisti: { dum: 'strojovna', rada: 'vrtak', plan: '455A', po: 'pilovy-list', zdarma: true, cena: { wolfram: 0 }, da: { stroj: { celisti: 1 } },
    jmeno: ['Wolframové čelisti', 'Wolframové čelisti'], popis: 'První power-up, který v tahu trefí nejtvrdší skálu, jí dá ránu navíc.', dar: ['Wolframové čelisti', 'nejtvrdší skále přidají ránu navíc'],
    karta: { ikona: 'stavba-celisti', titul: 'WOLFRAMOVÉ ČELISTI', jak: 'Fungují samy. Stačí odpálit power-up tak, aby zasáhl nejtvrdší skálu.', co: 'Nejtvrdší je skála, které zbývá nejvíc ran, a hra ti ji označí. První power-up, který ji v tahu trefí, jí dá o ránu víc, třeba čtyři místo tří. V dalším tahu to platí znovu.', ukazky: ['celisti'], popisky: ['NEJTVRDŠÍ SKÁLE RÁNU NAVÍC'] } },
  kanarek4: { dum: 'strojovna', rada: 'kanarek', plan: '461', po: 'kanarek3', cena: { wolfram: 8, uhli: 4 }, da: { stroj: { kanarek: 4 } },
    jmeno: ['Kanárek 4', 'Kanárka 4'], popis: 'Kanárek poletí ke dvěma cílům místo jednoho.', dar: ['Kanárek 4', 'poletí ke dvěma cílům místo jednoho'],
    karta: { vznik: true, ikona: 'kanarek', titul: 'KANÁREK 4', jak: 'Kanárka skládáš pořád do čtverce. Ťukni na něj, potom na dvě skály a nakonec znovu na něj.', co: 'Dřív kanárek doletěl jen k jedné skále. Teď stihne dvě, každé dá tři rány a z obou přinese rudu. Když vybereš jen jednu, druhou si najde sám.', ukazky: ['kanarek4'], popisky: ['JEDEN KANÁREK, DVĚ SKÁLY'] } },
  obtisk: { dum: 'tavirna', plan: '458A', po: 'tavirna2', cena: { wolfram: 5, uhli: 2 },
    jmeno: ['Obtisk', 'Obtisk'], popis: 'Naučíš se kopírovat power-up na sousední kámen. Kotel a jádro nejdou.', dar: ['Obtisk', 'zkopíruje power-up na kámen vedle něj'],
    karta: { ikona: 'stavba-obtisk', titul: 'OBTISK', jak: 'Vyrobíš ho na kartě mise nebo v Tavírně za jeden díl. V misi ťukni na něj, na power-up a na kámen vedle.', co: 'Přitiskneš ho k power-upu a na sousedním kameni zůstane stejný. Máš tedy dva hned vedle sebe. Přes roh to nejde a tah to nestojí. Kotel ani Tavicí jádro zkopírovat nejde.', ukazky: ['obtisk'], popisky: ['STEJNÝ HNED VEDLE'] } },
  'komin-obru': { dum: 'tavirna', plan: '463', cena: { wolfram: 4, uhli: 2 }, misto: { cast: 'uveze', s: [1590, 470], v: [836, 640] },
    jmeno: ['Komín obrů', 'Komín obrů'], popis: 'V městečku vyroste nejvyšší komín v kraji. Večer z něj létají jiskry.', dar: ['Komín obrů', 'nejvyšší komín v kraji, večer jiskří'],
    karta: { ikona: 'stavba-komin-obru', titul: 'KOMÍN OBRŮ', jak: 'Nic dělat nemusíš. V městečku najdi Tavírnu a podívej se nahoru.', co: 'Patří k Tavírně a vyšší komín v celém kraji není. Večer z něj létají jiskry až nad starou bránu. Žádní obři v něm nebydlí, jen je tak veliký.', ukazky: [], obraz: 'mesto', vyrez: [0, 0.1, 1] } },
  'nastavec-buchar': { dum: 'strojovna', rada: 'okenko', plan: '469A', po: 'okenko1', treba: ['sprahlo3', 'naloz1'], cena: { wolfram: 9, uhli: 4 }, da: { nastavec: 'buchar' },
    jmeno: ['Nástavec Buchar s náloží', 'Nástavec Buchar s náloží'], popis: 'Stroj z kotle a nálože nechá po posledním úderu na svém místě nálož.', dar: ['Buchar s náloží', 'po posledním úderu nechá nálož'],
    karta: { ikona: 'stavba-nastavec-buchar', titul: 'BUCHAR S NÁLOŽÍ', jak: 'Dej nástavec do okénka. V misi pak přetáhni kotel na nálož nebo nálož na kotel.', co: 'Vznikne buchar. To je stroj, který třikrát sám udeří do skály pod sebou. Po třetím úderu zmizí a na jeho místě zůstane ležet nálož. Ostatní dvojice zůstanou stejné.', ukazky: ['buchar'], popisky: ['NA KONCI ZBUDE NÁLOŽ'] } },
  'tlakova-komora': { dum: 'strojovna', rada: 'dvojice', plan: '468A', po: 'zlata-pruzina', zdarma: true, cena: { wolfram: 0 }, da: { stroj: { komora: 1 } },
    jmeno: ['Tlaková komora', 'Tlakovou komoru'], popis: 'Odpal jedním tahem aspoň tři power-upy a poslední udeří dvakrát.', dar: ['Tlaková komora', 'při třech a víc udeří poslední dvakrát'],
    karta: { ikona: 'stavba-tlakova-komora', titul: 'TLAKOVÁ KOMORA', jak: 'Funguje sama. Odpal jedním tahem tři power-upy nebo víc.', co: 'Jeden odpálíš ty. Když zasáhne další, odpálí se taky a počítá se do stejného tahu. Poslední udeří dvakrát na stejném místě. Dvojice platí za dva.', ukazky: ['komora'], popisky: ['POSLEDNÍ UDEŘÍ DVAKRÁT'] } },
  krumpac6: { dum: 'kovarna', plan: '473A', po: 'krumpac5', cena: { wolfram: 7, uhli: 4 }, da: { stroj: { krumpac: 6 } },
    jmeno: ['Krumpáč 6', 'Krumpáč 6'], popis: 'Když krumpáčem rozbiješ skálu, zůstane tam kámen tvojí barvy.', dar: ['Krumpáč 6', 'po skále zůstane kámen tvojí barvy'],
    karta: { naradi: 'krumpac', ikona: 'stavba-krumpac6', titul: 'KRUMPÁČ 6', jak: 'Ťukni dole na krumpáč, vyber barvu a pak ťukni dvakrát na skálu. Tah to nestojí.', co: 'Kámen vybrané barvy zůstane na poli, na které ťukneš, i když krumpáč rozbije polí víc. Když skála nepovolí, nezůstane nic. Krumpáčem můžeš dál klepnout i do rudy nebo do power-upu.', ukazky: ['krumpac6'], popisky: ['ZŮSTANE KÁMEN TVÉ BARVY'] } },
  bara2: { dum: 'ubytovna', plan: '472', po: 'ubytovna1', cena: { wolfram: 8, uhli: 4 }, da: { stroj: { bara: 2 } },
    jmeno: ['Bářin kříž', 'Bářin kříž'], popis: 'Nálož od Báry může vybuchnout do kříže, přes celou řadu i sloupec.', dar: ['Bářin kříž', 'nálož od Báry umí vybuchnout do kříže'], vNavodu: 'ubytovna1',
    karta: { ikona: 'stavba-bara2', titul: 'BÁŘIN KŘÍŽ', jak: 'Nasbírej dvanáct červených kamenů. Ťukni na Báru, pak dvakrát na kámen a vyber čtverec, nebo kříž.', co: 'Z kamene bude nálož. Čtverec vybuchne jako dřív, kříž projde celou řadou i sloupcem a je stejně silný. Proměna nestojí tah a jde nejvýš dvakrát za misi. Báru si vybereš na kartě mise.', ukazky: ['bara2'], popisky: ['CELÁ ŘADA I SLOUPEC'] } },
  'nocni-smena': { dum: 'kovarna', plan: '473', cena: { wolfram: 4, uhli: 2 },
    jmeno: ['Noční směna', 'Noční směnu'], popis: 'Kovárna pojede i v noci a kolem ní budou chodit lidé s lucernami.', dar: ['Noční směna', 'Kovárna bude pracovat i v noci'],
    karta: { ikona: 'stavba-nocni-smena', titul: 'NOČNÍ SMĚNA', jak: 'V městečku se v noci podívej na Kovárnu. Ťukni na lidi s lucernami a něco ti řeknou.', co: 'Práce v Kovárně neskončí, ani když se setmí. S lucernami před ní chodí starý kovář a tovaryš, vyučený řemeslník.', ukazky: [], obraz: 'mesto', vyrez: [0, 0.3, 1] } },
  brasnarstvi4: { dum: 'brasnarstvi', plan: '477A', po: 'brasnarstvi3', cena: { wolfram: 8, uhli: 4 }, da: { stroj: { brasna: 4 } },
    jmeno: ['Brašnářství 4', 'Brašnářství 4'], popis: 'Přibudou tři nové páry. Oba kusy z vybraného páru použiješ naráz.', dar: ['Brašnářství 4', 'tři nové páry nářadí na výběr'],
    karta: { ikona: 'stavba-brasnarstvi4', titul: 'BRAŠNÁŘSTVÍ 4', jak: 'V misi ťukni na jedno nářadí z páru, hned potom na druhé a pak ukaž místo na desce. Tah stojí jen zvon.', co: 'Zvon se světlicí zopakuje poslední dvojici, kam ukážeš. Po krumpáči s brusem zůstane místo skály duhový kámen. Trám s ledovým klínem podrží kameny nad věcí a sloupec zmrazí.', ukazky: ['brasna4'], popisky: ['ZBUDE DUHOVÝ KÁMEN'] } },
  silomer: { plan: '462A', cena: { wolfram: 4, uhli: 2 }, misto: { cast: 'ureky', s: [1005, 806, 112], v: [552, 1166, 100], obr: 'silomer', kusy: [{ kresli: 'rucicka', x: .457, dole: .84, nahore: .2, zvonek: .1 }] }, rika: [['stavba-silomer', 'Cink! Zvonek se lekl víc než ty.'], ['stavba-silomer', 'Vedle! Zvonek spí dál. Zkus ho probudit.'], ['stavba-silomer', 'Strážný se rozmáchl tak, že si sedl. Zazvonilo mu jen v hlavě.'], ['stavba-silomer', 'Pes do siloměru mlátí ocasem. Zatím vede.']],
    jmeno: ['Siloměr', 'Siloměr'], popis: 'Na ulici bude pouťové kladivo. Ťukni včas a zazvoní zvonek.', dar: ['Siloměr', 'ťukni včas a zazvoní zvonek'],
    karta: { ikona: 'stavba-silomer', titul: 'SILOMĚR', jak: 'V městečku přejdi k řece a najdi siloměr. Ručička běhá nahoru a dolů. Ťukni, když je úplně nahoře.', co: 'Na pouti se na siloměru zkouší, jakou má kdo sílu. Udeříš do něj velkým kladivem, a když se rána povede, zazvoní zvonek. Zkoušet to můžeš, kolikrát chceš.', ukazky: [], obraz: 'mesto-reka', vyrez: [0, 0.3, 1] } },
};
// Zakázky jsou z návrhu zóny (docs/navrh/oblast-15.md), rozdělené jako ve čtvrté. Čísla jsou odhad, dokud je nezměří bot na skutečných misích.
const vPecich = (g) => parseInt(g?.id) >= 449 && parseInt(g.id) <= 480;
const BEZNE = [
  { id: 'wolfram100', kdo: 'Tavič', co: 'Vytěž celkem 100 kusů wolframu.', dily: 2, kdy: '450', splni: (g, m) => m.pocty?.wolfram >= 100 },
];
export const ZAKAZKY15_NOVE = [
  { id: 'pecsest', kdo: 'Hostinský', co: 'Ať pec po jednom nakrmení spolkne šest kamenů.', dily: 1, kdy: '453', splni: (g) => g?.stat.nejSoust >= 6 },
  { id: 'pectribarvy', kdo: 'Zahradník', co: 'Nakrm v jedné misi pec třemi různými barvami.', dily: 1, kdy: '456', splni: (g) => Object.keys(g?.stat.krmeniBarev ?? {}).length >= 3 },
  { id: 'dvepece', kdo: 'Vodařka', co: 'Ať v jedné misi dvě pece polykají každá jinou barvu.', dily: 1, kdy: '458', splni: (g) => g?.stat.dvePece > 0 },
  { id: 'triplaty', kdo: 'Kovářka', co: 'Vykovej v jedné misi tři pláty.', dily: 1, kdy: '462', splni: (g) => g?.stat.platu >= 3 },
  { id: 'kladivopet', kdo: 'Střelmistrová', co: 'Rozbij jedním úderem kladiva pět skal.', dily: 1, kdy: '464', splni: (g) => g?.stat.nejKladivem >= 5 },
  { id: 'platybarev', kdo: 'Brusič', co: 'V jedné misi vykovej plát z jedné barvy a další z jiné.', dily: 2, kdy: '468', splni: (g) => g?.stat.ruznychPlatu >= 2 },
  { id: 'kovadlinabez', kdo: 'Učitelka', co: 'Vyhraj misi s kovadlinou a nepoužij v ní nářadí.', dily: 2, kdy: '471', splni: (g) => g?.kovadliny?.length > 0 && !g.stat.naradi },
];
export const MISTROVSKE15 = [
  { id: 'mPeceNaloze', kdo: 'Prachmistrová', co: 'Slož za jednu misi v Pecích obrů pět náloží.', splni: (g) => vPecich(g) && g.stat.vyrobeno.naloz >= 5 },
  { id: 'mPecePad', kdo: 'Tesař', co: 'Rozbij v Pecích obrů jedenáct polí skály jedním pádem věci.', splni: (g) => vPecich(g) && g.stat.nejPad >= 11 },
].map((z) => ({ dily: 2, kdy: '455', stoji: 'hostinec3', mistr: true, ...z }));
export const ZAKAZKY15 = [...BEZNE, ...ZAKAZKY15_NOVE, ...MISTROVSKE15];
