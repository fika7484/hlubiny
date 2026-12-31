// Tajné dveře třinácté oblasti a co dávají. Zapojí je řádek oblasti: tajne: TAJNE13 v priprava.mjs. Co znamenají pole, je v tajne.mjs.
// Texty jsou z docs/navrh/texty-oblast-13.md. Desky našel nastroje/hlavolamy.mjs (další v pořadí z hledání pro dřívější zóny): T25 stredni 13202 50 7, T26 tezky 12101 50 8, jen obyčejné kameny. Místo pístu ve stroji navrhly Obrázky.
export const TAJNE13 = {
  dvere: [
    { id: 'T25', hloubka: 3890, oblast: 13, tezky: false, klic: '396', dvere: [1, 170, 790], jmeno: 'Dveře s plamínkem', deska: ['11213', '02200', '2033', '02203', '30300'], dava: { bagr: 'dalsi' } },
    { id: 'T26', hloubka: 4150, oblast: 13, tezky: true, klic: '408', dvere: [5, 170, 800], jmeno: 'Dveře s podkovou', deska: ['2112', '0', '11212', '011021', '003213', '11013'], dava: { dil: 'pist' } },
  ],
  odmeny: {
    vyhnovy: { jm: 'Výhňový bagr', co: 'Štít proti žáru nad kabinou a okno z rubínového skla. Síla zůstává stejná.', obr: 'bagr-vyhnovy-mapa', kratce: 'Výhňový', podoba: true },
    pist: { jm: 'Píst', co: 'Díl tajemného stroje na náměstí. Nahoru, dolů, nahoru, dolů. A tak pořád.', obr: 'tajne-pist', misto: [.865, .705, .115] },
  },
};
