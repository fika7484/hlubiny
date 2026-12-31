// Tajné dveře šestnácté oblasti a co dávají. Zapojí je řádek oblasti: tajne: TAJNE16 v priprava.mjs. Co znamenají pole, je v tajne.mjs.
// Texty jsou z docs/navrh/texty-oblast-16.md. Desky našel nastroje/hlavolamy.mjs: T31 stredni 13202 80 7, T32 tezky 12103 90 8, jen obyčejné kameny a žádnou z nich jiné dveře nemají. Místo kukátka je odečtené z předlohy Obrázků (grafika-zdroje/oblast-odmeny/misto-kukatko-kormidlo-budik.png).
export const TAJNE16 = {
  dvere: [
    { id: 'T31', hloubka: 4850, oblast: 16, tezky: false, klic: '495', dvere: [1, 170, 790], jmeno: 'Černé dveře', deska: ['20212', '30221', '0301', '22022', '20232'], dava: { bagr: 'dalsi' } },
    { id: 'T32', hloubka: 5110, oblast: 16, tezky: true, klic: '505', dvere: [5, 170, 815], jmeno: 'Dveře s kukátkem', deska: ['3323', '1002', '010', '20112', '020', '2121', '2002'], dava: { dil: 'kukatko' } },
  ],
  odmeny: {
    sopecny: { jm: 'Sopečný bagr', co: 'Leštěná černá kapota a kolem vrtáku břity z černého skla. Síla zůstává stejná.', obr: 'bagr-sopecny-mapa', kratce: 'Sopečný', podoba: true },
    kukatko: { jm: 'Kukátko', co: 'Díl tajemného stroje na náměstí. Koukneš dovnitř a uvidíš jen svoje oko.', obr: 'tajne-kukatko', misto: [.781, .596, .12] },
  },
};
