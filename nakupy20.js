// Co v městečku přinese dvacátá oblast, Zapomenuté město: nákupy a zakázky. Význam polí je popsaný v nakupy2.mjs a nakupy3.mjs, pole ceka v nakupy4.mjs. Soubor zatím nikdo nečte. Texty jsou od továrny Texty (docs/navrh/texty-nakupy-20.md).
// Pole dum, plan, po, zdarma a cena patří plánu (docs/navrh/nakupy.json): mění se tam a shodu hlídá node nastroje/tovarna-nakupu.mjs 20 kontrola. Místa v části ureky jsou změřená na malbách.
export const NAKUPY20 = {
  'nastavec-zivot': { dum: 'strojovna', rada: 'okenko', plan: '610', po: 'okenko1', cena: { prasvit: 6, jantar: 3 }, da: { nastavec: 'zivot' }, ceka: 'nástavec Druhý život',
    jmeno: ['Nástavec Druhý život', 'Nástavec Druhý život'], popis: 'Po jedné dvojici za misi zůstane ležet jeden z obou power-upů.', dar: ['Druhý život', 'jednou za misi po dvojici zbude power-up'],
    karta: { ikona: 'stavba-nastavec-zivot', titul: 'DRUHÝ ŽIVOT', jak: 'Dej nástavec do okénka. V misi pak přetáhni power-up na power-up.', co: 'Dvojice udělá, co má, a jeden z obou power-upů po ní zůstane ležet. Odpálíš ho, kdy chceš, i v další dvojici. Funguje to u všech druhů dvojic, ale jen jednou za misi.', ukazky: [] } },
  naloz5: { dum: 'strojovna', rada: 'naloz', plan: '610', po: 'naloz4', cena: { prasvit: 7, jantar: 3 }, da: { stroj: { naloz: 5 } }, ceka: 'Nálož 5: čtyři rány a sud o pole dál',
    jmeno: ['Nálož 5', 'Nálož 5'], popis: 'Nálož dá čtyři rány a zapálí sudy a nálože i o pole dál.', dar: ['Nálož 5', 'dá čtyři rány a zapálí i sud o pole dál'],
    karta: { vznik: true, ikona: 'naloz', titul: 'NÁLOŽ 5', jak: 'Nálož skládáš pořád stejně: tvar L nebo T.', co: 'Výbuch zasáhne čtverec 5 × 5 polí bez rohů jako dřív, dá ale čtyři rány místo tří. Sud nebo nálož zapálí, i když leží o pole dál, než výbuch dosáhne. Kameny z okraje pořád odhodí o pole dál.', ukazky: [] } },
  muzeum: { dum: 'muzeum', plan: '614', cena: { prasvit: 7, jantar: 3 }, ceka: 'obrazovka s věcmi z dolu v Muzeu',
    jmeno: ['Muzeum', 'Muzeum'], popis: 'Nový dům. Stojí v něm věci z dolu a u každé je krátký příběh.', dar: ['Muzeum', 'věci z dolu a u každé krátký příběh'],
    karta: { ikona: 'stavba-muzeum', titul: 'MUZEUM', jak: 'V městečku ťukni na Muzeum a pak na věc, která tě zajímá.', co: 'Stojí v něm věci, které jsi vynesl z dolu. U každé si přečteš krátký příběh. Na zkoušku si odtud nic půjčit nejde, ani přilba.', ukazky: [], obraz: 'detail-muzeum', vyrez: [0, 0, 1] } },
  jadro3: { dum: 'strojovna', rada: 'jadro', plan: '615A', po: 'jadro2', zdarma: true, cena: { prasvit: 0 }, da: { stroj: { jadro: 3 } }, ceka: 'Tavicí jádro 3',
    jmeno: ['Tavicí jádro 3', 'Tavicí jádro 3'], popis: 'Každá skála vedle přebarvených kamenů dostane jednu ránu.', dar: ['Tavicí jádro 3', 'přebarvené kameny dají ránu skále'],
    karta: { vznik: true, ikona: 'stavba-jadro3', titul: 'TAVICÍ JÁDRO 3', jak: 'Jádro skládáš pořád ze sedmi stejných kamenů. Ťukni na něj, vyber dvě barvy a ťukni na něj znovu.', co: 'Kameny první barvy se přebarví na druhou jako dřív. Každá skála, která leží hned vedle nich, teď navíc dostane ránu. Je vždycky jen jedna, i když se skály dotýká přebarvených kamenů víc.', ukazky: [] } },
  'stara-mapa': { dum: 'muzeum', plan: '617', po: 'muzeum', cena: { prasvit: 4, jantar: 2 }, ceka: 'výrobek stará mapa',
    jmeno: ['Stará mapa', 'Starou mapu'], popis: 'Naučíš se vyrábět mapu. Před misí s ní posuneš jednu věc o pole.', dar: ['Stará mapa', 'před misí posuneš jednu věc o pole'],
    karta: { ikona: 'stavba-stara-mapa', titul: 'STARÁ MAPA', jak: 'Vyrobíš ji na kartě mise nebo v Muzeu za jeden díl. Než mise začne, ťukni na věc a na pole vedle ní.', co: 'Věc ve skále se posune o jedno pole, třeba z tvrdé skály do měkčí. Jedna mapa je na jednu věc. Tu, která leží pod poklopem, neposune. Ani ji nedá pod poklop nebo do sloupce pod džbánem.', ukazky: [] } },
  hedvika2: { dum: 'ubytovna', plan: '620', po: 'hedvika', cena: { prasvit: 6, jantar: 3 }, da: { stroj: { hedvika: 2 } }, ceka: 'Hedvičino rozdělení',
    jmeno: ['Hedvičino rozdělení', 'Hedvičino rozdělení'], popis: 'Hedvika umí i rozdělit power-up na dva, oba o stupeň slabší.', dar: ['Hedvičino rozdělení', 'z jednoho power-upu budou dva slabší'], vNavodu: 'hedvika',
    karta: { ikona: 'stavba-hedvika2', titul: 'HEDVIČINO ROZDĚLENÍ', jak: 'Nasbírej dvanáct modrých kamenů. Ťukni na Hedviku, pak na power-up a vyber rozdělení.', co: 'Z jednoho power-upu budou dva, každý jako před posledním vylepšením. Druhý vznikne na nejbližším kameni. Místo toho může Hedvika power-up dál změnit na jiný druh. Nestojí to tah.', ukazky: [] } },
  vykopavky: { plan: '623', cena: { prasvit: 6, jantar: 3 }, misto: { cast: 'ureky', s: [84, 660, 58], v: [262, 812, 46], obr: 'vykopavky', kusy: [{ kresli: 'hlina', obrazky: 'vykopavky-hlina', od: 623, misi: 40 }] },
    jmeno: ['Vykopávky', 'Vykopávky'], popis: 'Na kraji městečka se kousek po kousku odkrývá prastará dílna.', dar: ['Vykopávky', 'odkrývá se prastará hornická dílna'],
    karta: { ikona: 'stavba-vykopavky', titul: 'VYKOPÁVKY', jak: 'Nic dělat nemusíš. Po každé misi se můžeš podívat na kraj městečka.', co: 'Vykopávky jsou místo, kde se z hlíny opatrně odkrývají staré věci. Tady je to prastará hornická dílna. S každou misí je z ní vidět o kousek víc.', ukazky: [], obraz: 'mesto-reka', vyrez: [0, 0.3, 1] } },
  'nastavec-budka': { dum: 'strojovna', rada: 'okenko', plan: '627', po: 'okenko1', treba: ['sprahlo3', 'kanarek1'], cena: { prasvit: 6, jantar: 3 }, da: { nastavec: 'budka' }, ceka: 'nástavec Ptačí pošta',
    jmeno: ['Nástavec Ptačí pošta', 'Nástavec Ptačí pošta'], popis: 'Stroj z kotle a kanárka nosí na jedno pole kameny jedné barvy.', dar: ['Ptačí pošta', 'ptáci nosí na jedno pole jednu barvu'],
    karta: { ikona: 'stavba-nastavec-budka', titul: 'PTAČÍ POŠTA', jak: 'Dej nástavec do okénka. V misi pak přetáhni kotel na kanárka nebo kanárka na kotel.', co: 'Vznikne stroj. Vybereš pole a barvu, a dokud stroj pracuje, ptáci tam nosí kameny té barvy. Pod poklop je nedají a zpod džbánu žádný nevezmou. Ostatní dvojice zůstanou stejné.', ukazky: [] } },
  'svetelna-stopa': { dum: 'strojovna', rada: 'vrtak', plan: '628A', zdarma: true, cena: { prasvit: 0 }, da: { stroj: { stopa: 1 } }, ceka: 'Světelná stopa',
    jmeno: ['Světelná stopa', 'Světelnou stopu'], popis: 'Kudy projede power-up, tam má spojení příští tah o ránu víc.', dar: ['Světelná stopa', 'spojení na stopě příští tah dá o ránu víc'],
    karta: { ikona: 'stavba-svetelna-stopa', titul: 'SVĚTELNÁ STOPA', jak: 'Funguje sama. Odpal power-up a příští tah spojuj kameny na polích, která svítí.', co: 'Svítí pole, přes která power-up přejel. Když na nich příští tah něco spojíš, dá to spojení skále vedle sebe o ránu víc. Potom světlo zhasne a rozsvítí ho až další power-up.', ukazky: [] } },
  tesarna5: { dum: 'tesarna', plan: '630', po: 'tesarna4', cena: { prasvit: 6, jantar: 3 }, da: { stroj: { tesarna: 5 } }, ceka: 'Tesárna 5: trám odpálí dvojici',
    jmeno: ['Tesárna 5', 'Tesárnu 5'], popis: 'Uvolněný trám odpálí i dvojici power-upů, která na něm leží.', dar: ['Tesárna 5', 'trám odpálí i dvojici, která na něm leží'],
    karta: { naradi: 'tram', ikona: 'stavba-tesarna5', titul: 'TESÁRNA 5', jak: 'Podrž trámem kameny jako dřív. Až na něm budou ležet dva power-upy vedle sebe, trám pusť.', co: 'Oba power-upy se odpálí jako dvojice, jako kdybys přetáhl jeden na druhý. Kameny, které trám držel, spadnou jako dřív. Trám i s nimi můžeš pořád jednou posunout o sloupec vedle.', ukazky: [] } },
  masky: { plan: '633', cena: { prasvit: 4, jantar: 2 }, misto: { cast: 'uveze', s: [1240, 720], v: [100, 1216] }, ceka: 'obraz městečka: masky na domech podle výhry a prohry',
    jmeno: ['Kamenné masky', 'Kamenné masky'], popis: 'Masky na domech se po výhře smějí a po prohře mračí.', dar: ['Kamenné masky', 'smějí se po výhře, mračí po prohře'],
    karta: { ikona: 'stavba-masky', titul: 'KAMENNÉ MASKY', jak: 'Nic dělat nemusíš. Po misi se v městečku podívej na domy.', co: 'Masky jsou obličeje z kamene a visí vepředu na domech. Když misi vyhraješ, smějí se. Když ji prohraješ, mračí se, ale jen do další výhry.', ukazky: [], obraz: 'mesto', vyrez: [0, 0.3, 1] } },
  zvon4: { dum: 'zvonice', plan: '633', po: 'zvon3', cena: { prasvit: 6, jantar: 3 }, da: { stroj: { zvon: 4 } }, ceka: 'Zvon 4: dvojice i zrcadlově',
    jmeno: ['Zvon 4', 'Zvon 4'], popis: 'Zvon zopakuje dvojici tam, kam ukážeš, a ještě zrcadlově naproti.', dar: ['Zvon 4', 'dvojici zopakuje na dvou místech'], vNavodu: 'zvonice1',
    karta: { naradi: 'zvon', ikona: 'rucni-zvon', titul: 'ZVON 4', jak: 'Ťukni dole na zvon a vyber jednu ze tří posledních dvojic. Pak ťukni dvakrát na pole desky.', co: 'Dvojice se odpálí na tom poli a ještě jednou na druhé straně desky, jako v zrcadle. Když ukážeš třetí sloupec zleva, druhá bude ve třetím zprava ve stejné řadě. Zvon pořád stojí tah.', ukazky: [] } },
  'posledni-jiskra': { dum: 'strojovna', rada: 'vystroj', plan: '636', po: 'nadrz1', cena: { prasvit: 6, jantar: 3 }, da: { stroj: { jiskra: 1 } }, ceka: 'Poslední jiskra',
    jmeno: ['Poslední jiskra', 'Poslední jiskru'], popis: 'Když dojdou tahy, smíš ještě zdarma odpálit jeden power-up.', dar: ['Poslední jiskra', 'po posledním tahu odpálíš power-up'],
    karta: { ikona: 'stavba-posledni-jiskra', titul: 'POSLEDNÍ JISKRA', jak: 'Když ti dojdou tahy a na desce leží power-up, ťukni na něj dvakrát.', co: 'Mise počká, než ho odpálíš. Když tím splníš cíl, vyhraješ. Jiskra umí i odstrčit poklop a donést džbán na polici. Když na desce žádný power-up neleží, mise skončí jako dřív.', ukazky: [] } },
  archeolozka: { obrazek: 'portret-archeolozka', dum: 'muzeum', plan: '638', po: 'muzeum', cena: { prasvit: 4, jantar: 2 },
    jmeno: ['Archeoložka', 'Archeoložku'], popis: 'Nová obyvatelka. Každý střep je pro ni ten nejdůležitější.', dar: ['Archeoložka', 'nová obyvatelka, miluje staré střepy'],
    karta: { ikona: 'portret-archeolozka', titul: 'ARCHEOLOŽKA', jak: 'V městečku ťukni na Muzeum. Archeoložka tam bydlí a něco ti řekne.', co: 'Archeoložka zkoumá věci, které po sobě lidé nechali před dávnými lety. Každý střep považuje za ten nejdůležitější, hlavně ten, který zrovna drží.', ukazky: [], obraz: 'detail-muzeum', vyrez: [0, 0, 1] } },
};
// Zakázky jsou z návrhu zóny (docs/navrh/oblast-20.md), rozdělené jako ve čtvrté. Čísla jsou odhad, dokud je nezměří bot na skutečných misích.
const veMeste = (g) => parseInt(g?.id) >= 609 && parseInt(g.id) <= 640;
const BEZNE = [
  { id: 'prasvit100', kdo: 'Tavič', co: 'Vytěž celkem 100 kusů prasvitu.', dily: 2, kdy: '610', splni: (g, m) => m.pocty?.prasvit >= 100 },
];
export const ZAKAZKY20_NOVE = [
  { id: 'dvadzbany', kdo: 'Hostinský', co: 'Spusť jedním spojením dva džbány naráz o pole níž.', dily: 1, kdy: '613', ceka: 'počítadlo g.stat.nejDzbanu', splni: (g) => g?.stat.nejDzbanu >= 2 },
  { id: 'tridzbany', kdo: 'Vodařka', co: 'Dones v jedné misi na polici tři džbány a žádný nerozbij.', dily: 2, kdy: '616', ceka: 'počítadla g.stat.dzbanu a g.stat.dzbanuRozbito', splni: (g) => g?.stat.dzbanu >= 3 && !g.stat.dzbanuRozbito },
  { id: 'dzbanyvrtak', kdo: 'Strojník', co: 'Vodorovným vrtákem spusť dva džbány naráz o pole níž.', dily: 1, kdy: '618', ceka: 'počítadlo g.stat.nejDzbanuVrtakem', splni: (g) => g?.stat.nejDzbanuVrtakem >= 2 },
  { id: 'poklopsilou', kdo: 'Střelmistrová', co: 'Odstrč poklop power-upem.', dily: 1, kdy: '622', ceka: 'počítadlo g.stat.poklopSilou', splni: (g) => g?.stat.poklopSilou > 0 },
  { id: 'dvapoklopy', kdo: 'Kovářka', co: 'Odstrč jedním spojením dva poklopy.', dily: 1, kdy: '625', ceka: 'počítadlo g.stat.nejPoklopu', splni: (g) => g?.stat.nejPoklopu >= 2 },
  { id: 'dzbannapoklopu', kdo: 'Tesař', co: 'Svez džbán na poklopu celkem o tři pole.', dily: 1, kdy: '629', ceka: 'počítadlo g.stat.svezeno: součet polí za celou misi', splni: (g) => g?.stat.svezeno >= 3 },
  { id: 'poklopbez', kdo: 'Učitelka', co: 'Vyhraj misi s poklopem a nepoužij v ní nářadí.', dily: 2, kdy: '632', ceka: 'pole g.maPoklopy', splni: (g) => !!g?.maPoklopy && !g.stat.naradi },
];
export const MISTROVSKE20 = [
  { id: 'mMestoTah', kdo: 'Kovářka', co: 'Rozbij v Zapomenutém městě devatenáct polí skály jedním tahem.', splni: (g) => veMeste(g) && g.stat.nejTah >= 19 },
  { id: 'mMestoBlesky', kdo: 'Střelmistrová', co: 'Slož za jednu misi v Zapomenutém městě čtyři Blesky.', splni: (g) => veMeste(g) && g.stat.vyrobeno.blesk >= 4 },
].map((z) => ({ dily: 2, kdy: '615', stoji: 'hostinec3', mistr: true, ...z }));
export const ZAKAZKY20 = [...BEZNE, ...ZAKAZKY20_NOVE, ...MISTROVSKE20];
