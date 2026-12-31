// Tajné dveře jedenácté oblasti a co dávají. Zapojí je řádek oblasti: tajne: TAJNE11 v priprava.mjs. Co znamenají pole, je v tajne.mjs.
// Texty jsou z docs/navrh/texty-oblast-11.md. Desky našel nastroje/hlavolamy.mjs: T21 stredni 12102 50 7, T22 tezky 12101 50 8. ceka: dveře se neukážou, dokud skladba není v DESKY ve zvuk.mjs; pak se pole smaže.
export const TAJNE11 = {
  dvere: [
    { id: 'T21', hloubka: 3250, oblast: 11, tezky: false, klic: '328', dvere: [1, 170, 790], jmeno: 'Dveře s notou', deska: ['21', '03321', '2033', '03031', '22011', '102'], dava: { deska: 'deska4' } },
    { id: 'T22', hloubka: 3470, oblast: 11, tezky: true, klic: '345', dvere: [5, 740, 168], jmeno: 'Dveře se šroubem', deska: ['1132', '23221', '221', '130101', '22022', '2121'], dava: { dil: 'zavazi' } },
  ],
  odmeny: {
    deska4: { jm: 'Deska do gramofonu', co: 'Skladba Ticho pod horou. V Hostinci si ji pustíš, kdy chceš. Ztiš u toho lžíci.', obr: 'tajna-deska', kratce: 'Ticho pod horou' },
    zavazi: { jm: 'Závaží', co: 'Díl tajemného stroje na náměstí. Je malé jako jablko a zvednou ho jen čtyři lidé.', obr: 'tajne-zavazi', misto: [.755, .72, .17] },
  },
};
