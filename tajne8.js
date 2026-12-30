// Tajné dveře osmé oblasti a co dávají. Zapojí je řádek oblasti: tajne: TAJNE8 v priprava.mjs. Co znamenají pole, je v tajne.mjs.
// Texty jsou z docs/navrh/texty-oblast-8.md. Desky našel nastroje/hlavolamy.mjs: T15 vyměněná 30. 12. 2026 za desku s víc dobrými začátky (stredni 9304 50), T16 tezky 8801 50 8. ceka: dveře se neukážou, dokud skladba není v DESKY ve zvuk.mjs; pak se pole smaže.
export const TAJNE8 = {
  dvere: [
    { id: 'T15', hloubka: 2290, oblast: 8, tezky: false, klic: '232', dvere: [1, 170, 790], jmeno: 'Dveře s houbičkou', vydani: 2, deska: ['303', '033', '0101', '3130', '3020', '023', '320'], dava: { deska: 'deska3' } },
    { id: 'T16', hloubka: 2490, oblast: 8, tezky: true, klic: '242', dvere: [4, 170, 845], jmeno: 'Kulaté dveře', deska: ['21', '332202', '232132', '0133', '232322', '023'], dava: { dil: 'vrtulka' } },
  ],
  odmeny: {
    deska3: { jm: 'Deska do gramofonu', co: 'Skladba Houbová ukolébavka. Pustíš si ji v Hostinci, jen u ní neusni do polévky.', obr: 'tajna-deska', kratce: 'Houbová ukolébavka' },
    vrtulka: { jm: 'Vrtulka', co: 'Díl tajemného stroje na náměstí. Točí se, i když vůbec nefouká.', obr: 'tajne-vrtulka', misto: [.645, .118, .13], toci: true },
  },
};
