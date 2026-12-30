// Tajné dveře sedmé oblasti a co dávají. Zapojí je řádek oblasti: tajne: TAJNE7 v priprava.mjs. Co znamenají pole, je v tajne.mjs.
// Texty jsou z docs/navrh/texty-oblast-7.md. Desky našel nastroje/hlavolamy.mjs: T13 stredni 7702 50 7, T14 tezky 7701 50 8.
export const TAJNE7 = {
  dvere: [
    { id: 'T13', hloubka: 1970, oblast: 7, tezky: false, klic: '201', dvere: [1, 170, 790], jmeno: 'Bronzové dveře', deska: ['00112', '00121', '3321', '10230', '23323'], dava: { bagr: 'dalsi' } },
    { id: 'T14', hloubka: 2170, oblast: 7, tezky: true, klic: '217', dvere: [4, 170, 845], jmeno: 'Syčící dveře', deska: ['3011', '113131', '02321', '231313', '0331', '11'], dava: { dil: 'pistala' } },
  ],
  odmeny: {
    plynarsky: { jm: 'Plynařský bagr', co: 'Bronzové láhve po stranách a krátký komínek. Síla zůstává stejná.', obr: 'bagr-plynarsky-mapa', kratce: 'Plynařský', podoba: true },
    pistala: { jm: 'Píšťala', co: 'Díl tajemného stroje na náměstí. Píská, jen když se nikdo nedívá.', obr: 'tajne-pistala', misto: [.957, .118, .125] },
  },
};
