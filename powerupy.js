// Tabulka power-upů a nářadí: jména, ikony, zvuky, síla po stupních. Co který power-up na desce opravdu udělá, je v jadro.mjs; všechny seznamy se skládají odsud.
//   jm, koho, cim: pády do vět · slozeno: co hra zakřičí, když hráč složí tvar, který bagr ještě neumí; bez něj se ze spojení neskládá a leží jen ve skále
//   modul: kolikáté okénko na bagru má · ikona: výřez z mockupu · obr: velikost na desce · zvuk: nahrávka při vzniku · znacka: barva, kterou ukázka označí jeho zásah
//   sila: rána podle stupně, od nultého · cena: jak moc si ho cení bot a nápověda · vzdy: ze spojení vzniká, i když ho hráč nemá odemčený · barvu: u dvojice se sonarem jde vybrat barva
export const POWERUPY = {
  vrtak: { jm: 'vrták', koho: 'vrták', cim: 'vrtákem', slozeno: 'ČTYŘI V ŘADĚ!', modul: 1, ikona: 'r-vrtak', obr: [66, 88], zvuk: 'vznikVrtak', znacka: '#63f6ff', sila: [1, 1, 2, 3, 3, 4, 4], cena: 2.2, barvu: true },
  kanarek: { jm: 'kanárek', koho: 'kanárka', cim: 'kanárkem', slozeno: 'ČTVEREC!', modul: 4, obr: [80, 80], zvuk: 'vznikKanarek', sila: [1, 1, 2, 3, 3, 3, 3], cena: 2, barvu: true },
  naloz: { jm: 'nálož', koho: 'nálož', cim: 'náloží', slozeno: 'TVAR L!', modul: 3, ikona: 'r-naloz', obr: [97, 94], zvuk: 'vznikNaloz', sila: [1, 1, 2, 2, 3, 4, 4], cena: 2.6, barvu: true },
  sonar: { jm: 'sonar', koho: 'sonar', cim: 'sonarem', slozeno: 'PĚT V ŘADĚ!', modul: 2, ikona: 'r-sonar', obr: [76, 76], zvuk: 'vznikSonar', znacka: '#7f8bff', sila: [0, 1, 1, 2, 2, 4, 4], cena: 3.5, vzdy: true },
  blesk: { jm: 'blesk', koho: 'blesk', cim: 'bleskem', obr: [74, 78], sila: [1, 1, 2, 3, 3, 4, 4], cena: 3 },
};
//   rada: co má hráč po výběru udělat · kusu: kolik kusů do mise dostane podle stupně · misto: okénko na liště
//   ikona: výřez z mockupu, nebo obrázek · tvar: [šířka, výška] obrázku proti velikosti ikony, když není čtvercový · cil: na co se nářadí používá (CILE ve vybava.mjs) · popis: jedna věta podle stupně · stupen: klíč v g.stroj, který ho zlepšuje
export const NARADI = {
  krumpac: { jm: 'krumpáč', koho: 'krumpáč', ikona: 'r-krumpac', kusu: [1, 3, 3], misto: 1, rada: 'Ťukni na skálu, kterou má krumpáč rozbít.', cil: 'skala', stupen: 'krumpac', popis: ['Rozbije jedno pole jakékoli skály.', 'Rozbije dvě pole skály vedle sebe.', 'Rozbije tři pole skály v řadě.'] },
  bomba: { jm: 'bomba', koho: 'bombu', ikona: 'r-bomba', kusu: [2], misto: 2, rada: 'Ťukni, kam má bomba dopadnout. Zasáhne skálu 3 × 3.', cil: 'skala', stupen: 'bomba', popis: ['Zasáhne skálu 3 × 3 kdekoli na desce.', 'Zasáhne skálu 3 × 3 dvěma ranami najednou.'] },
  dynamit: { jm: 'dynamit', koho: 'dynamit', ikona: 'r-dynamit', kusu: [1], misto: 3, rada: 'Ťukni na sloupec. Dynamit zasáhne celou jeho skálu.', cil: 'sloupec', stupen: 'dilna', popis: ['Zasáhne skálu v celém sloupci.', 'Zasáhne skálu v celém sloupci, nebo v celé řadě.'] },
  tram: { jm: 'trám', koho: 'trám', ikona: 'tram', tvar: [1.15, .27], kusu: [2], naVec: true, rada: 'Ťukni na věc ve skále. Až ji odkryješ, podrží trám kameny nad ní.', cil: 'vec', stupen: 'tesarna', popis: ['Podrží kameny nad odkrytou věcí. Pustíš je, až chceš.', 'Podrží kameny nad věcí, sudem i power-upem. Pustíš je, až chceš.'] }, // naVec: nerozbíjí skálu, takže ho hra neradí na poslední ránu
};
// Části bagru ve Strojovně, jak jdou za sebou. Do které nákup patří, říká jeho pole rada; nová část = nový řádek tady, nová řada = jméno do rady. Nákup, který nikam nepatří, ukáže Strojovna v Dalších dílech.
export const CASTI_BAGRU = [
  { id: 'vrtak', jmeno: 'Vrták', ikona: 'vrtak', rady: ['vrtak'] },
  { id: 'kanarek', jmeno: 'Kanárek', ikona: 'kanarek', rady: ['kanarek'] },
  { id: 'naloz', jmeno: 'Nálož', ikona: 'naloz', rady: ['naloz'] },
  { id: 'sprahlo', jmeno: 'Spřáhlo', ikona: 'dvojice', rady: ['dvojice'] },
  { id: 'sonar', jmeno: 'Sonar', ikona: 'sonar', rady: ['sonar'] },
  { id: 'nadrz', jmeno: 'Nádrž', ikona: 'klec', rady: ['klec'] },
  { id: 'korunka', jmeno: 'Korunka', ikona: 'korunka', rady: ['korunka'] },
  { id: 'podvozek', jmeno: 'Podvozek', ikona: 'podvozek', rady: ['podvozek', 'lafeta'] },
];

export const DRUHY = Object.keys(POWERUPY), SKLADANE = DRUHY.filter((n) => POWERUPY[n].slozeno), MODULY = DRUHY.filter((n) => POWERUPY[n].modul).sort((a, b) => POWERUPY[a].modul - POWERUPY[b].modul), NASTROJE = Object.keys(NARADI);
export const pole = (T, k) => Object.fromEntries(Object.entries(T).filter(([, x]) => x[k] !== undefined).map(([n, x]) => [n, x[k]])), velke = (s) => s[0].toUpperCase() + s.slice(1); // jeden sloupec tabulky
export const NOVY_STROJ = { ...Object.fromEntries(SKLADANE.map((n) => [n, 0])), dvojice: 0, prach: 0, tyc: 0, kridla: 0 }; // nový stroj neumí ze spojení nic, všechno se odemyká
