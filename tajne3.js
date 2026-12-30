// Tajné dveře třetí oblasti a co dávají. Zapojí je řádek oblasti: tajne: TAJNE3 v OBLASTI. Dveře se ve hře objeví, až je v oblasti mise s jejich klíčem, takže T6 počká na misi 85.
// Texty jsou z docs/navrh/texty-oblast-3.md. Desky našel nastroje/hlavolamy.mjs: T5 stredni 3302 50 7, T6 vyměněná 30. 12. 2026 za desku bez skály (tezky 9301 50). Co znamenají pole, je v tajne.mjs.
export const TAJNE3 = {
  dvere: [
    { id: 'T5', hloubka: 710, oblast: 3, tezky: false, klic: '70', dvere: [1, 170, 790], jmeno: 'Poškrábané dveře', deska: ['12212', '22033', '2330', '13312', '12201'], dava: { obyvatel: 'kocour' } },
    { id: 'T6', hloubka: 960, oblast: 3, tezky: true, klic: '85', dvere: [5, 170, 815], jmeno: 'Kominíkův zámek', vydani: 2, deska: ['12', '2133', '231203', '132133', '3002', '13'], dava: { dil: 'komin' } },
  ],
  odmeny: {
    kocour: { jm: 'Kocour', co: 'Seděl za dveřmi a tvářil se, že jdeš pozdě. Teď sedává u Hostince.', obr: 'npc-kocour', kratce: 'Kocour', obyvatel: { s: [392, 328, 32], v: [290, 416, 28], rec: 'Mňau.' } },
    komin: { jm: 'Komín', co: 'Díl tajemného stroje na náměstí. Zatím z něj vyletěl jen jeden netopýr.', obr: 'tajne-komin', misto: [.843, .022, .222] },
  },
};
