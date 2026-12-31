// Tajné dveře čtrnácté oblasti a co dávají. Zapojí je řádek oblasti: tajne: TAJNE14 v priprava.mjs. Co znamenají pole, je v tajne.mjs.
// Texty jsou z docs/navrh/texty-oblast-14.md. Desky našel nastroje/hlavolamy.mjs (další v pořadí z hledání pro dřívější zóny): T27 stredni 13202 50 7, T28 tezky 12101 50 8, jen obyčejné kameny. Místo cívky ve stroji navrhly Obrázky.
export const TAJNE14 = {
  dvere: [
    { id: 'T27', hloubka: 4190, oblast: 14, tezky: false, klic: '429', dvere: [1, 170, 440], jmeno: 'Dveře s rolničkou', deska: ['10013', '22023', '3232', '23012', '03202'], dava: { deska: 'deska5' } },
    { id: 'T28', hloubka: 4470, oblast: 14, tezky: true, klic: '439', dvere: [5, 170, 790], jmeno: 'Dveře s pružinou', deska: ['11', '311', '12301', '331013', '23213', '113013'], dava: { dil: 'civka' } },
  ],
  odmeny: {
    deska5: { jm: 'Deska do gramofonu', co: 'Skladba Cinkavá polka. V Hostinci si ji pustíš, kdy chceš. Příbory u ní tancují.', obr: 'tajna-deska', kratce: 'Cinkavá polka' },
    civka: { jm: 'Cívka', co: 'Díl tajemného stroje na náměstí. Je na ní kilometr drátu a nikdo nenašel konec.', obr: 'tajne-civka', misto: [.765, .235, .10] },
  },
};
