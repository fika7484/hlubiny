// Tajné dveře dvanácté oblasti a co dávají. Zapojí je řádek oblasti: tajne: TAJNE12 v priprava.mjs. Co znamenají pole, je v tajne.mjs.
// Texty jsou z docs/navrh/texty-oblast-12.md. Desky našel nastroje/hlavolamy.mjs: T23 stredni 13202 50 7, T24 tezky 12101 50 8, jen obyčejné kameny.
export const TAJNE12 = {
  dvere: [
    { id: 'T23', hloubka: 3570, oblast: 12, tezky: false, klic: '363', dvere: [1, 170, 790], jmeno: 'Dveře s růžky', deska: ['13133', '01232', '2130', '23002', '02110'], dava: { obyvatel: 'koza' } },
    { id: 'T24', hloubka: 3770, oblast: 12, tezky: true, klic: '378', dvere: [4, 170, 790], jmeno: 'Dveře s kolečkem', deska: ['1121', '1012', '2200', '231301', '332013', '103'], dava: { dil: 'slapatko' } },
  ],
  odmeny: {
    koza: { jm: 'Koza', co: 'V městečku vyleze na každou střechu. Nejradši na tu, která zrovna někam jede.', obr: 'npc-koza', kratce: 'Koza', obyvatel: { s: [140, 636, 52], v: [148, 972, 54], rec: 'Méé.' } },
    slapatko: { jm: 'Šlapátko', co: 'Díl tajemného stroje na náměstí. Kutil na něj šlape celé odpoledne a ještě nikam nedojel.', obr: 'tajne-slapatko', misto: [.4, .9, .15] },
  },
};
