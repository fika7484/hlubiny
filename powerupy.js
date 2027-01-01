// Tabulka power-upů a nářadí: jména, ikony, zvuky, síla po stupních. Co který power-up na desce opravdu udělá, je v jadro.mjs; všechny seznamy se skládají odsud.
//   jm, koho, cim: pády do vět · slozeno: co hra zakřičí, když hráč složí tvar, který bagr ještě neumí; bez něj se ze spojení neskládá a leží jen ve skále
//   modul: kolikáté okénko v panelu OSAZENÉ MODULY má; bez něj ho panel neukáže · ikona: výřez z mockupu · obr: velikost na desce · zvuk: nahrávka při vzniku · znacka: barva, kterou ukázka označí jeho zásah
//   bezObrazku: obrázek ještě není nakreslený, hra na něj nečeká a kreslí náhradu z nahrady4.mjs
//   sila: rána podle stupně, od nultého · cena: jak moc si ho cení bot a nápověda · vzdy: ze spojení vzniká, i když ho hráč nemá odemčený · barvu: u dvojice se sonarem jde vybrat barva
export const POWERUPY = {
  vrtak: { jm: 'vrták', koho: 'vrták', cim: 'vrtákem', slozeno: 'ČTYŘI V ŘADĚ!', modul: 1, ikona: 'r-vrtak', obr: [66, 88], zvuk: 'vznikVrtak', znacka: '#63f6ff', sila: [1, 1, 2, 3, 3, 4, 4], cena: 2.2, barvu: true },
  kanarek: { jm: 'kanárek', koho: 'kanárka', cim: 'kanárkem', slozeno: 'ČTVEREC!', modul: 4, obr: [80, 80], zvuk: 'vznikKanarek', sila: [1, 1, 2, 3, 3, 3, 3], cena: 2, barvu: true },
  naloz: { jm: 'nálož', koho: 'nálož', cim: 'náloží', slozeno: 'TVAR L!', modul: 3, ikona: 'r-naloz', obr: [97, 94], zvuk: 'vznikNaloz', sila: [1, 1, 2, 2, 3, 4, 4], cena: 2.6, barvu: true },
  sonar: { jm: 'sonar', koho: 'sonar', cim: 'sonarem', slozeno: 'PĚT V ŘADĚ!', modul: 2, ikona: 'r-sonar', obr: [76, 76], zvuk: 'vznikSonar', znacka: '#7f8bff', sila: [0, 1, 1, 2, 2, 4, 4], cena: 3.5, vzdy: true },
  blesk: { jm: 'blesk', koho: 'Blesk', cim: 'Bleskem', modul: 5, obr: [74, 78], zvuk: 'vznikBlesk', sila: [1, 1, 2, 3, 3, 4, 4], cena: 3 },
  kotel: { jm: 'kotel', koho: 'kotel', cim: 'kotlem', obr: [78, 80], zvuk: 'vznikBlesk', sila: [1, 1], cena: 3, barvu: true, bezObrazku: true },
  jadro: { jm: 'tavicí jádro', koho: 'tavicí jádro', cim: 'tavicím jádrem', modul: 6, obr: [80, 80], zvuk: 'vznikJadro', sila: [0, 0, 0, 0], cena: 3.5, bezObrazku: true }, // od patnácté zóny: ze sedmi a více kamenů, jen když ho stroj má (druhPowerupu); přebarví jednu barvu na jinou, skále nic neudělá
  // kotel od osmé zóny: nevzniká spojením, plní se odpálenými power-upy (KOTEL v jadro.mjs)
};
//   rada: co má hráč po výběru udělat, radaPodle: { stupeň: jiná věta } · kusu: kolik kusů do mise dostane podle stupně · misto: okénko na liště
//   ikona: výřez z mockupu, nebo obrázek · tvar: [šířka, výška] obrázku proti velikosti ikony, když není čtvercový · cil: na co se nářadí používá (CILE ve vybava.mjs) · popis: jedna věta podle stupně · stupen: klíč v g.stroj, který ho zlepšuje
export const NARADI = {
  krumpac: { jm: 'krumpáč', koho: 'krumpáč', ceho: 'krumpáče', ikona: 'r-krumpac', kusu: [1, 3, 3], misto: 1, rada: 'Ťukni na skálu, kterou má krumpáč rozbít.', cil: 'skala', stupen: 'krumpac', popis: ['Rozbije jedno pole jakékoli skály.', 'Rozbije dvě pole skály vedle sebe.', 'Rozbije tři pole skály v řadě.', 'Z rudy vytěží celou žílu, jinak rozbije tři pole v řadě.', 'Bije do skály jako dřív, nebo přidá power-upu jednu ránu.', 'Po rozbité skále zůstane kámen barvy, kterou zvolíš.'], radaPodle: { 5: 'Ťukni na skálu, nebo na power-up, který má dát o ránu víc.' } },
  bomba: { jm: 'bomba', koho: 'bombu', ceho: 'bomby', ikona: 'r-bomba', kusu: [2], misto: 2, rada: 'Ťukni, kam má bomba dopadnout. Zasáhne skálu 3 × 3.', cil: 'skala', stupen: 'bomba', radaPodle: { 3: 'Ťukni, kam má bomba dopadnout, nebo na power-up, který ji odveze.' }, popis: ['Zasáhne skálu 3 × 3 kdekoli na desce.', 'Zasáhne skálu 3 × 3 dvěma ranami najednou.', 'Zasáhne skálu 3 × 3, nebo ji power-up odveze s sebou.', 'Dá tři rány a nechá po sobě až tři kameny tvojí barvy.'] },
  dynamit: { jm: 'dynamit', koho: 'dynamit', ceho: 'dynamitu', ikona: 'r-dynamit', kusu: [1], misto: 3, rada: 'Ťukni na sloupec. Dynamit zasáhne celou jeho skálu.', cil: 'sloupec', stupen: 'dilna', radaPodle: { 3: 'Ťukni na sloupec, nebo na věc ve skále, na kterou se má dynamit pověsit.' }, popis: ['Zasáhne skálu v celém sloupci.', 'Zasáhne skálu v celém sloupci, nebo v celé řadě.', 'Pověsíš ho i na věc. Vybuchne pod ní, až ji odkryješ.', 'Zasáhne řadu i sloupec najednou.', 'Zasáhne řadu i sloupec a dá skále tři rány místo dvou.'] },
  brus: { jm: 'brus', koho: 'brus', ceho: 'brusu', ikona: 'brus', kusu: [2], naKamen: true, rada: 'Ťukni na barevný kámen. Brus z něj udělá duhový.', cil: 'kamen', stupen: 'brus', radaPodle: { 4: 'Ťukni na barevný kámen. Když leží tři stejné do rohu, vyber dole vrták, nebo duhový kámen.' }, popis: ['Z kamene udělá duhový. Spojí se s každou barvou.', 'Z kamene udělá duhový. Spojí i dvě různé barvy najednou.', 'Z kamene udělá duhový. Spojí i dvě různé barvy najednou.', 'Ze tří stejných do rohu vybrousí vrták, z jednoho duhový kámen.'] }, // naKamen: míří na kámen, ne na skálu
  svetlice: { jm: 'světlice', koho: 'světlici', ceho: 'světlice', ikona: 'svetlice', kusu: [2], neRadit: true, rada: 'Ťukni na skálu, kam mají kanárci létat.', cil: 'skala', stupen: 'svetlice', radaPodle: { 3: 'Označ až tři skály. Světlice zapálíš, když na jednu z nich ťukneš znovu.', 4: 'Označ až tři skály. Světlice zapálíš, když na jednu z nich ťukneš znovu.' }, popis: ['Ukáže kanárkům skálu, na kterou mají létat.', 'Ukáže cíl kanárkům, Blesku i sonaru a posvítí kolem sebe.', 'Označí tři skály. Kanárci je berou v pořadí, jednu po druhé.', 'Označí až tři skály. Kam doletí tři kanárci, tam vybuchne nálož.'] }, // neRadit: nic nerozbije, hra ji neradí na poslední ránu
  hadice: {"jm":"hadice","koho":"hadici","ceho":"hadice","ikona":"hadice","kusu":[2],"neRadit":true,"rada":"Ťukni na suchou skálu. Proud spojí i ty vedle ní.","cil":"skala","stupen":"hadice","radaPodle":{},"popis":["Spojí tři skály vedle sebe. Rána do jedné zasáhne všechny.","Spojí pět skal vedle sebe a uhasí zapálený sud.","Spojí pět skal vedle sebe a uhasí zapálený sud."]},
  klin: { jm: 'ledový klín', koho: 'ledový klín', ceho: 'ledového klínu', ikona: 'klin', kusu: [2], neRadit: true, rada: 'Ťukni na sloupec, který má na dva tahy přimrznout.', cil: 'sloupec', stupen: 'klin', radaPodle: { 3: 'Ťukni na sloupec, který má přimrznout. Power-up ho pak roztříští do stran.' }, popis: ['Na dva tahy zmrazí sloupec, takže v něm nic nespadne.', 'Zmrazí sloupec, ale kameny v něm jde dál prohazovat.', 'Zmrazí sloupec. Power-up ho pak roztříští do obou vedlejších.'] },
  zvon: {"jm":"zvon","koho":"zvon","ceho":"zvonu","ikona":"rucni-zvon","kusu":[1],"neRadit":true,"rada":"Ťukni na označené pole. Poslední dvojice se odpálí znovu, stojí to tah.","radaPodle":{"2":"Ťukni na pole, kde se má poslední dvojice odpálit znovu. Stojí to tah."},"cil":"dvojice","stupen":"zvon","popis":["Zopakuje poslední dvojici na stejném místě. Stojí tah.","Zopakuje poslední dvojici, kde budeš chtít. Stojí tah.","Zopakuje jednu ze tří posledních dvojic, kam ukážeš. Stojí tah."]},
  hak: { jm: 'hák', koho: 'hák', ceho: 'háku', ikona: 'hak', kusu: [2], neRadit: true, prenasi: true, rada: 'Ťukni na power-up, který má hák přenést.', radaPodle: { 2: 'Ťukni na power-up, kámen nebo sud, který má hák přenést.' }, cil: 'powerup', stupen: 'hak', popis: ['Přenese power-up až o dvě pole.', 'Přenese až o dvě pole power-up, kámen i sud.', 'Prohodí dva power-upy kdekoli, nebo přenese věc až o dvě pole.'] }, // prenasi: vybírá se nejdřív co, potom kam
  podkova: { jm: 'podkova', koho: 'podkovu', ceho: 'podkovy', ikona: 'podkova', kusu: [2], neRadit: true, rada: 'Ťukni na pole v řadě, ke kterému mají power-upy popojet.', cil: 'rada', stupen: 'podkova', popis: ['Přitáhne power-upy v jedné řadě o pole, kam ukážeš.', 'Přitáhne power-upy v řadě, nebo kameny v řadě spadnou do strany.', 'Navíc vytáhne power-up, který vězí ve skále.'] }, // od čtrnácté zóny; Podkova 2 se druhým ťuknutím na lištu otočí (o.otocena)
  sit: { jm: 'podběrák', koho: 'podběrák', ceho: 'podběráku', ikona: 'podberak', kusu: [2], neRadit: true, rada: 'Ťukni na sloupec, nad kterým má chytat, a pak na ten, kam má vysypat.', radaPodle: { 2: 'Ťukni na sloupec nebo dvakrát na power-up. Pak vyber cílový sloupec.' }, cil: 'sloupec', stupen: 'sit', popis: ['Jeden tah chytá kameny nad sloupcem a pustí je do jiného.', 'Přesype kameny do jiného sloupce, nebo podrží power-up na příště.'] }, // od sedmnácté zóny; klíč zůstal z plánu, kde se jmenoval Síť
  tram: { jm: 'trám', koho: 'trám', ceho: 'trámu', ikona: 'tram', tvar: [1.15, .27], kusu: [2], naVec: true, rada: 'Ťukni na věc ve skále. Až ji odkryješ, podrží trám kameny nad ní.', cil: 'vec', stupen: 'tesarna', popis: ['Podrží kameny nad odkrytou věcí. Pustíš je, až chceš.', 'Podrží kameny nad věcí, sudem i power-upem. Pustíš je, až chceš.'] }, // naVec: nerozbíjí skálu, takže ho hra neradí na poslední ránu
};
// Nástavce do okénka bagru (od šesté zóny): každý změní jednu dvojici, bagr jich unese tolik, kolik má okének (g.stroj.okenko). cilem: co si u ní hráč vybere, 'pole' nebo 'strana'.
export const NASTAVCE = {
  buchar: { jm: 'Buchar s náloží', dvojice: 'kotel+naloz', popis: 'Buchar nechá po posledním úderu na svém místě nálož.' },
  hladina: { jm: 'Změněná barva', dvojice: 'kotel+sonar', popis: 'Stroj z Kotle a sonaru vymění barvu, která na desku padá.' },
  dvetrasy: { jm: 'Dvě trasy', dvojice: 'vrtak+vrtak', popis: 'Dva vrtáky pojedou každý jinam.' },
  nalet: { jm: 'Trojitý nálet', dvojice: 'kanarek+naloz', popis: 'Kanárek s náloží shodí tři malé nálože.' },
  hejno: { jm: 'Semknuté hejno', dvojice: 'kanarek+kanarek', cilem: 'pole', popis: 'Celé hejno poletí na cíl, který vybereš.' },
  rozbuska: { jm: 'Rozbuška na povel', dvojice: 'blesk+naloz', popis: 'Čtyři nálože zůstanou ležet a odpálíš je po jedné.' },
  drathnizda: { jm: 'Drát s hnízdy', dvojice: 'blesk+kanarek', popis: 'Na koncích drátu zůstanou dva kanárci.' },
  zlaceni: { jm: 'Zlacení', barvu: true, popis: 'Po každé dvojici zůstane kámen barvy, kterou zvolíš.' }, // jediný nástavec, který mění všechny dvojice
  zatacka: { jm: 'Vrták do kříže', dvojice: 'kanarek+vrtak', cilem: 'pole', popis: 'Vrták od kanárka projede řadu i sloupec.' },
  pousteni: { jm: 'Puštěná nálož', dvojice: 'naloz+vrtak', popis: 'Vrták pustí nálož u první skály a jede dál.' },
  zila: { jm: 'Výbušná žíla', dvojice: 'blesk+vrtak', cilem: 'zila', popis: 'Vrták projede žílu rudy a na konci vybuchne.' },
  vyhybka: { jm: 'Výhybka', sVrtakem: true, popis: 'Dvojice s vrtákem objede věc ve skále a jede dál.' }, // mění všechny dvojice, ve kterých je vrták
  zar: { jm: 'Žár', sNalozi: true, popis: 'Skála po dvojici s náloží dostane příští tah další ránu.' }, // mění všechny dvojice, ve kterých je nálož
  zhavehejno: { jm: 'Žhavé hejno', dvojice: 'kanarek+sonar', popis: 'Skála po kanárkách ze sonaru dostane příští tah další ránu.' },
  ozvena: { jm: 'Tichá ozvěna', dvojice: 'sonar+sonar', popis: 'Dva sonary nechají kameny být a zasáhnou jen skálu u věcí.' },
  zkrat: { jm: 'Svářecí zkrat', dvojice: 'blesk+blesk', popis: 'Dva blesky stáhnou až osm power-upů na jednu hromádku.' },

  propad: { jm: 'Boční propad', dvojice: 'naloz+naloz', cilem: 'strana', popis: 'Dvě nálože vybuchnou třikrát do strany.' },




  miny: { jm: 'Vlastní minové pole', dvojice: 'naloz+sonar', cilem: 'miny', bezBarvy: true, popis: 'Sonar s náloží položí čtyři miny tam, kam ukážeš.' }, // bezBarvy: u sonaru se barva nevybírá, na ní tu nezáleží
  brity: { jm: 'Odražené břity', sVrtakem: true, popis: 'Dvojice s vrtákem se od kraje desky vrátí vedlejší řadou.' }, // mění všechny dvojice, ve kterých je vrták
};
// Části bagru ve Strojovně, jak jdou za sebou. Do které nákup patří, říká jeho pole rada; nová část = nový řádek tady, nová řada = jméno do rady. Nákup, který nikam nepatří, ukáže Strojovna v Dalších dílech.
export const CASTI_BAGRU = [
  { id: 'vrtak', jmeno: 'Vrták', ikona: 'vrtak', rady: ['vrtak'] },
  { id: 'kanarek', jmeno: 'Kanárek', ikona: 'kanarek', rady: ['kanarek'] },
  { id: 'naloz', jmeno: 'Nálož', ikona: 'naloz', rady: ['naloz'] },
  { id: 'sprahlo', jmeno: 'Spřáhlo', ikona: 'dvojice', rady: ['dvojice'] },
  { id: 'sonar', jmeno: 'Sonar', ikona: 'sonar', rady: ['sonar'] },
  { id: 'blesk', jmeno: 'Blesk', ikona: 'blesk', rady: ['blesk'] },
  { id: 'kotel', jmeno: 'Kotel', ikona: 'stavba-kotel1', rady: ['kotel'] }, // od osmé zóny
  { id: 'jadro', jmeno: 'Jádro', ikona: 'stavba-jadro1', rady: ['jadro'] }, // od patnácté zóny
  { id: 'nadrz', jmeno: 'Nádrž', ikona: 'klec', rady: ['klec'] },
  { id: 'korunka', jmeno: 'Korunka', ikona: 'korunka', rady: ['korunka'] },
  { id: 'podvozek', jmeno: 'Podvozek', ikona: 'podvozek', rady: ['podvozek', 'lafeta'] },
  { id: 'vystroj', jmeno: 'Výstroj', ikona: 'stavba-svetlomety1', rady: ['svetlomety', 'cerpadlo', 'filtr', 'sedadlo', 'rameno', 'clanek', 'vystroj'] }, // od čtvrté zóny; část bez nákupu ve hře se neukáže
  { id: 'okenka', jmeno: 'Okénka', ikona: 'stavba-okenko1', rady: ['okenko'] }, // od šesté zóny, nástavce na dvojice
  { id: 'budova', jmeno: 'Budova', ikona: 'lucerna', rady: ['budova'] }, // co se týká Strojovny samotné, ne bagru
];

// Brašnářství 3: která dvě nářadí jdou svázat. V misi se použijí na jednom místě hned po sobě, v tomhle pořadí.
export const PARY = [['krumpac', 'bomba'], ['hak', 'dynamit'], ['hadice', 'bomba']], PARY4 = [['svetlice', 'zvon'], ['krumpac', 'brus'], ['tram', 'klin']]; // PARY4: až s Brašnářstvím 4
export const pary = (stupen) => stupen >= 4 ? [...PARY, ...PARY4] : stupen >= 3 ? PARY : [];
export const DRUHY = Object.keys(POWERUPY), S_OBRAZKEM = DRUHY.filter((n) => !POWERUPY[n].bezObrazku), SKLADANE = DRUHY.filter((n) => POWERUPY[n].slozeno), MODULY = DRUHY.filter((n) => POWERUPY[n].modul).sort((a, b) => POWERUPY[a].modul - POWERUPY[b].modul), NASTROJE = Object.keys(NARADI);
export const pole = (T, k) => Object.fromEntries(Object.entries(T).filter(([, x]) => x[k] !== undefined).map(([n, x]) => [n, x[k]])), velke = (s) => s[0].toUpperCase() + s.slice(1); // jeden sloupec tabulky
export const NOVY_STROJ = { ...Object.fromEntries(SKLADANE.map((n) => [n, 0])), dvojice: 0, prach: 0, tyc: 0, kridla: 0 }; // nový stroj neumí ze spojení nic, všechno se odemyká
