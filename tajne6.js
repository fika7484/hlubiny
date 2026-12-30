// Tajné dveře šesté oblasti a co dávají. Zapojí je řádek oblasti: tajne: TAJNE6 v priprava.mjs. Co znamenají pole, je v tajne.mjs.
// Texty jsou z docs/navrh/texty-oblast-6.md. Desky našel nastroje/hlavolamy.mjs: T11 vyměněná 30. 12. 2026 za desku bez skály (stredni 9304 50), T12 tezky 6601 50 8.
export const TAJNE6 = {
  dvere: [
    { id: 'T11', hloubka: 1650, oblast: 6, tezky: false, klic: '171', dvere: [1, 170, 790], jmeno: 'Bílé dveře', vydani: 2, deska: ['322', '2030', '00310', '31102', '2313', '112'], dava: { obyvatel: 'hranostaj' } },
    { id: 'T12', hloubka: 1850, oblast: 6, tezky: true, klic: '187', dvere: [4, 170, 845], jmeno: 'Zamrzlé dveře', deska: ['12310', '313011', '21003', '220', '30323', '332'], dava: { dil: 'teplomer' } },
  ],
  odmeny: {
    hranostaj: { jm: 'Hranostaj', co: 'Je celý bílý. V městečku vykukuje ze závěje a myslí si, že ho nevidíš.', obr: 'npc-hranostaj', kratce: 'Hranostaj', obyvatel: { cast: 'zalavkou', s: [1270, 370, 38], v: [622, 760, 36], rec: 'Cek cek!' } },
    teplomer: { jm: 'Teploměr', co: 'Díl tajemného stroje na náměstí. Ukazuje mráz, i když svítí slunce.', obr: 'tajne-teplomer', misto: [.494, .72, .16] },
  },
};
