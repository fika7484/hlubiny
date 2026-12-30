// Tajné dveře páté oblasti a co dávají. Zapojí je řádek oblasti: tajne: TAJNE5 v priprava.mjs. Co znamenají pole, je v tajne.mjs.
// Texty jsou z docs/navrh/texty-oblast-5.md. Desky našel nastroje/hlavolamy.mjs: T9 stredni 5502 50 7, T10 vyměněná 30. 12. 2026 za desku bez skály (tezky 9301 50). ceka: dveře se neukážou, dokud skladba není v DESKY ve zvuk.mjs; pak se pole smaže.
export const TAJNE5 = {
  dvere: [
    { id: 'T9', hloubka: 1330, oblast: 5, tezky: false, klic: '134', dvere: [1, 170, 790], jmeno: 'Zpívající dveře', deska: ['13323', '20231', '3130', '20220', '22020'], dava: { deska: 'deska2' } },
    { id: 'T10', hloubka: 1590, oblast: 5, tezky: true, klic: '149', dvere: [5, 1184, 816], jmeno: 'Kapající dveře', vydani: 2, deska: ['031', '0010', '3032', '32121', '0013', '3031', '330'], dava: { dil: 'kohoutek' } },
  ],
  odmeny: {
    deska2: { jm: 'Deska do gramofonu', co: 'Skladba Kapky na plechu. V Hostinci si ji pustíš, kdy chceš.', obr: 'tajna-deska', kratce: 'Kapky na plechu' },
    kohoutek: { jm: 'Kohoutek', co: 'Díl tajemného stroje na náměstí. Vodařka ho třikrát utáhla a pořád kape.', obr: 'tajne-kohoutek', misto: [.93, .815, .13] },
  },
};
