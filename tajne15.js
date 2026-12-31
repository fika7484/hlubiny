// Tajné dveře patnácté oblasti a co dávají. Zapojí je řádek oblasti: tajne: TAJNE15 v priprava.mjs. Co znamenají pole, je v tajne.mjs.
// Texty jsou z docs/navrh/texty-oblast-15.md. Desky našel nastroje/hlavolamy.mjs (další v pořadí z hledání pro dřívější zóny): T29 stredni 13202 50 7, T30 tezky 12102 50 8 (těžší ze dvou zbylých), jen obyčejné kameny. Místo trychtýře je odečtené z předlohy Obrázků (grafika-zdroje/oblast-odmeny/misto-pist-civka-trychtyr.png).
export const TAJNE15 = {
  dvere: [
    { id: 'T29', hloubka: 4530, oblast: 15, tezky: false, klic: '463', dvere: [1, 170, 790], jmeno: 'Dveře se čtyřlístkem', deska: ['21313', '12121', '3030', '31033', '03030'], dava: { obyvatel: 'kominik' } },
    { id: 'T30', hloubka: 4790, oblast: 15, tezky: true, klic: '472', dvere: [5, 170, 815], jmeno: 'Dveře s kladívkem', deska: ['2', '0221', '231020', '013311', '002112', '2121'], dava: { dil: 'trychtyr' } },
  ],
  odmeny: {
    kominik: { jm: 'Kominík', co: 'Chodí teď po střechách městečka. Štěstí nosí v kapse a nikdy neví ve které.', obr: 'npc-kominik', kratce: 'Kominík', obyvatel: { s: [318, 124, 62], v: [226, 266, 56], rec: 'Sáhni si na knoflík, to nosí štěstí. Ale ne na tenhle, už se viklá.' } },
    trychtyr: { jm: 'Trychtýř', co: 'Díl tajemného stroje na náměstí. Co do něj naliješ, najde Strojník v botě.', obr: 'tajne-trychtyr', misto: [.44, .118, .18] },
  },
};
