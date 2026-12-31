// Co v obraze městečka přinese třináctá oblast: žádný nový dům, na ulici U řeky přijdou Sklář, parťák Ota a Vinař, každý se svým nákupem. Pole popisuje mestecko2.mjs, mestecko3.mjs a mestecko4.mjs. Zapojuje ho řádek zóny v priprava.mjs.
// Místa jsou změřená na obou malbách třetí části (docs/zadani/malba-treti-cast.md).
export const MESTECKO13 = { cast: 'ureky', domy: [],
  lide: [
    ['sklar', [602, 680, 74], [350, 1188, 62], 'nakup:sklar', ['Tohle je váza. Kdyby spadla, budou z ní korálky.']],
    ['ota', [372, 820, 100], [560, 1476, 92], 'nakup:ota', ['Vozík musíš pochválit. Pak se rozjede sám. Hodný!']],
    ['vinar', [950, 470, 74], [262, 936, 66], 'nakup:vinice', ['První hrozen byl tak kyselý, že mrkám ještě teď.']],
  ],
};
// Obrázky zóny pro městečko a nákupy, význam jako v mestecko4.mjs.
export const OBRAZKY_MESTA13 = ['rubin', 'npc-sklar', 'npc-ota', 'npc-vinar', 'portret-ota', 'sklarska-pec', 'vaza-1', 'vaza-2', 'vaza-3', 'vaza-4', 'vaza-5', 'vaza-6', 'rakety-na-kopci', 'vinice', 'hrozen-1', 'hrozen-2', 'hrozen-3', 'partak-ota', 'hasici-deka', 'zapalne-sklo',
  'stavba-okenko3', 'stavba-nastavec-zar', 'stavba-barevna-okna', 'stavba-naloz4', 'stavba-kotel3', 'stavba-deka', 'stavba-sklar', 'stavba-rubinove-lozisko', 'stavba-zapalne-sklo', 'stavba-nastavec-hejno-barvy', 'stavba-ohnostroj', 'stavba-hadice3', 'stavba-vinice'];
