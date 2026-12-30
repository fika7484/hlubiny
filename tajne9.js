// Tajné dveře deváté oblasti a co dávají. Zapojí je řádek oblasti: tajne: TAJNE9 v priprava.mjs. Co znamenají pole, je v tajne.mjs.
// Texty jsou z docs/navrh/texty-oblast-9.md. Desky našel nastroje/hlavolamy.mjs: T17 stredni 9902 50 7, T18 tezky 9901 50 8.
export const TAJNE9 = {
  dvere: [
    { id: 'T17', hloubka: 2610, oblast: 9, tezky: false, klic: '265', dvere: [1, 170, 790], jmeno: 'Dveře s knoflíkem', deska: ['20101', '0203', '11203', '1310', '32232', '3'], dava: { obyvatel: 'straka' } },
    { id: 'T18', hloubka: 2830, oblast: 9, tezky: true, klic: '277', dvere: [5, 1184, 168], jmeno: 'Zlaté dveře', deska: ['3103', '1133', '0301', '030310', '102330', '220'], dava: { dil: 'klika' } },
  ],
  odmeny: {
    straka: { jm: 'Straka', co: 'Sedá v městečku na střechách a sbírá knoflíky. Ty svoje si radši spočítej.', obr: 'npc-straka', kratce: 'Straka', obyvatel: { s: [318, 126, 35], v: [222, 269, 33], rec: 'Čačačak!' } },
    klika: { jm: 'Klika', co: 'Díl tajemného stroje na náměstí. Jde s ní točit na obě strany a na obě stejně vrže.', obr: 'tajne-klika', misto: [.9, .37, .12] },
  },
};
