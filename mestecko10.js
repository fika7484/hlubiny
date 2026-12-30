// Co v obraze městečka přinese desátá oblast: Ubytovna na poslední volné terase Za lávkou a před ní čtyři parťáci. Pole popisuje mestecko2.mjs, mestecko3.mjs a mestecko4.mjs.
// Cedule visí na háku vlevo. Každý parťák přijde se svým nákupem.
export const MESTECKO10 = { cast: 'zalavkou',
  domy: [
    { id: 'ubytovna', klic: 'ubytovna1', siroky: true, svetla: [[110, 130, 110, 0, .24], [517, 135, 70, 0, .2]], hlava: 150, jmeno: 'UBYTOVNA', detail: 'detail-ubytovna', postava: { obr: 'remeslnik-bytna', ram: [148, 156, 471, 785] }, kusy: [{ obr: 'dum-ubytovna-cedule', stred: [.022, .66], v: .15, houpe: 5, okolo: [.5, 0] }], kdo: 'Bytná', rec: ['Boty nech u dveří. Dynamit taky. A bagr si prosím otři o rohožku.', { po: '316A', rec: 'Krtkům stelu zásadně ve sklepě. Do rána z něj bývají sklepy tři.' }] },
  ],
  lide: [
    ['bytna', [664, 291, 71], [240, 410, 64], 'nakup:ubytovna1', ['Zametla jsem před prahem. Teď čekám, kdo to první pošlape.', { po: '316A', rec: 'Zametám před vlastním prahem. Krtek zase za ním.' }]],
    ['bara', [524, 286, 70], [322, 406, 58], 'nakup:ubytovna1', ['Počítám do tří. Dvojku většinou vynechám.']],
    ['matous', [476, 288, 78], [108, 408, 62], 'nakup:matous', ['Skálu zvednu. Ale toho pavouka vynes prosím ty.']],
    ['ema', [752, 286, 70], [346, 484, 58], 'nakup:ema', ['To není oranžová. To je jantarová. Podívej se pořádně.']],
    ['feda', [784, 288, 48], [82, 410, 40], 'nakup:feda', ['Nevidím nic. Ale vím přesně, kde to je.']],
  ],
};
// Obrázky zóny pro městečko a nákupy, význam jako v mestecko4.mjs.
export const OBRAZKY_MESTA10 = ['jantar', 'dum-ubytovna', 'dum-ubytovna-cedule', 'detail-ubytovna', 'remeslnik-bytna', 'npc-bytna', 'npc-bara', 'npc-matous', 'npc-ema', 'npc-feda', 'portret-matous', 'portret-ema', 'portret-feda', 'domky-ve-vetvich', 'vcelin', 'skola', 'rez-kmenem',
  'stavba-ubytovna1', 'stavba-domky-vetve', 'stavba-kanarek3', 'stavba-jantar-kapka', 'stavba-sedadlo', 'stavba-vcelin', 'stavba-pilovy-list', 'stavba-nastavec-pousteni', 'stavba-skola', 'stavba-letokruhy', 'stavba-tesarna3'];
