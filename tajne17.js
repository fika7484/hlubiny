// Tajné dveře sedmnácté oblasti a co dávají. Zapojí je řádek oblasti: tajne: TAJNE17 v priprava.mjs. Co znamenají pole, je v tajne.mjs.
// Texty jsou z docs/navrh/texty-oblast-17.md. Desky našel nastroje/hlavolamy.mjs: T33 stredni 13203 40 7, T34 tezky 12104 60 8, jen obyčejné kameny. Místo kormidla určily Obrázky podle všech dílů na stroji (c9a74bba), v původní předloze by zakrylo píst.
export const TAJNE17 = {
  dvere: [
    { id: 'T33', hloubka: 5170, oblast: 17, tezky: false, klic: '520', dvere: [1, 170, 790], jmeno: 'Dveře s rybičkou', deska: ['23032', '30110', '0313', '32302', '20233'], dava: { deska: 'deska6' } },
    { id: 'T34', hloubka: 5430, oblast: 17, tezky: true, klic: '535', dvere: [5, 170, 815], jmeno: 'Dveře s kotvičkou', deska: ['0010', '31103', '233', '320', '320', '21122', '2122'], dava: { dil: 'kormidlo' } },
  ],
  odmeny: {
    deska6: { jm: 'Deska do gramofonu', co: 'Skladba Večer na pláži. V Hostinci si ji pustíš, kdy chceš. Písek v botách si dones svůj.', obr: 'tajna-deska', kratce: 'Večer na pláži' },
    kormidlo: { jm: 'Kormidlo', co: 'Díl tajemného stroje na náměstí. Zatočíš doleva, zatočíš doprava a stroj nikam nejede.', obr: 'tajne-kormidlo', misto: [.785, .895, .15] },
  },
};
