// Tajné dveře čtvrté oblasti a co dávají. Zapojí je řádek oblasti: tajne: TAJNE4 v priprava.mjs. Co znamenají pole, je v tajne.mjs.
// Texty jsou z docs/navrh/texty-oblast-4.md. Desky našel nastroje/hlavolamy.mjs: T7 vyměněná 30. 12. 2026 za desku bez skály (stredni 9304 50), T8 tezky 4401 50 8.
export const TAJNE4 = {
  dvere: [
    { id: 'T7', hloubka: 1010, oblast: 4, tezky: false, klic: '102', dvere: [1, 170, 790], jmeno: 'Dveře s lucernou', vydani: 2, deska: ['03', '002', '3303', '012', '0232', '213', '21'], dava: { bagr: 'dalsi' } },
    { id: 'T8', hloubka: 1210, oblast: 4, tezky: true, klic: '117', dvere: [4, 170, 845], jmeno: 'Kamnová dvířka', deska: ['20', '303102', '23201', '321233', '23320', '230'], dava: { dil: 'topeniste' } },
  ],
  odmeny: {
    lamparsky: { jm: 'Lampářský bagr', co: 'Řada velkých lamp na střeše a vybílený nárazník. Síla zůstává stejná.', obr: 'bagr-lamparsky-mapa', kratce: 'Lampářský', podoba: true },
    topeniste: { jm: 'Topeniště', co: 'Díl tajemného stroje na náměstí. Místo ohně v něm zatím bydlí myš.', obr: 'tajne-topeniste', misto: [.616, .822, .178] },
  },
};
