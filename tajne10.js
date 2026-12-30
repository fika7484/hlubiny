// Tajné dveře desáté oblasti a co dávají. Zapojí je řádek oblasti: tajne: TAJNE10 v priprava.mjs. Co znamenají pole, je v tajne.mjs.
// Texty jsou z docs/navrh/texty-oblast-10.md. Desky našel nastroje/hlavolamy.mjs: T19 stredni 11002 50 7, T20 tezky 11001 50 8.
export const TAJNE10 = {
  dvere: [
    { id: 'T19', hloubka: 2930, oblast: 10, tezky: false, klic: '299', dvere: [1, 170, 790], jmeno: 'Dveře s listem', deska: ['30331', '20313', '0110', '30132', '01323'], dava: { bagr: 'dalsi' } },
    { id: 'T20', hloubka: 3190, oblast: 10, tezky: true, klic: '314', dvere: [5, 1184, 816], jmeno: 'Dveře se šiškou', deska: ['20322', '1300', '013300', '200302', '3102', '00'], dava: { dil: 'kyvadlo' } },
  ],
  odmeny: {
    lesni: { jm: 'Lesní bagr', co: 'Nárazník z kmene s letokruhy a jantarová světla. Síla zůstává stejná.', obr: 'bagr-lesni-mapa', kratce: 'Lesní', podoba: true },
    kyvadlo: { jm: 'Kyvadlo', co: 'Díl tajemného stroje na náměstí. Kývá se pokaždé na opačnou stranu než ty.', obr: 'tajne-kyvadlo', misto: [.617, .664, .135], kyve: true },
  },
};
