// Tajné dveře osmnácté oblasti a co dávají. Zapojí je řádek oblasti: tajne: TAJNE18 v priprava.mjs. Co znamenají pole, je v tajne.mjs.
// Texty jsou z docs/navrh/texty-oblast-18.md. Desky našel nastroje/hlavolamy.mjs: T35 stredni 13204 40 7, T36 tezky 12105 60 8, jen obyčejné kameny. Místo budíku je odečtené z předlohy Obrázků (grafika-zdroje/oblast-odmeny/misto-kukatko-kormidlo-budik.png).
export const TAJNE18 = {
  dvere: [
    { id: 'T35', hloubka: 5490, oblast: 18, tezky: false, klic: '559', dvere: [1, 170, 790], jmeno: 'Dveře s peříčkem', deska: ['01102', '30313', '2323', '23203', '32003'], dava: { obyvatel: 'sova' } },
    { id: 'T36', hloubka: 5750, oblast: 18, tezky: true, klic: '568', dvere: [5, 170, 815], jmeno: 'Dveře s měsícem', deska: ['220', '1120', '2201', '00330', '0220', '2231', '101'], dava: { dil: 'budik' } },
  ],
  odmeny: {
    sova: { jm: 'Sova', co: 'Bydlí u Hvězdárny a otáčí hlavou úplně dokola. Hvězdářka jí to závidí.', obr: 'npc-sova', kratce: 'Sova', obyvatel: { cast: 'ureky', s: [1128, 290, 66], v: [912, 416, 62], rec: 'Hú. Ve dne hlídám a v noci spím. Jestli to mám obráceně, nebuď mě s tím.' } },
    budik: { jm: 'Budík', co: 'Díl tajemného stroje na náměstí. Zvoní, až když už jsou všichni vzhůru.', obr: 'tajne-budik', misto: [.906, .586, .164] },
  },
};
