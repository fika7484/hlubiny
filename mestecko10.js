// Co v obraze městečka přinese desátá oblast: Ubytovna na poslední volné terase Za lávkou a před ní čtyři parťáci. Pole popisuje mestecko2.mjs, mestecko3.mjs a mestecko4.mjs. Soubor zatím nikdo nečte.
// Čísla u kusy a postava jsou odhad, zpřesní se podle kresby. Každý parťák přijde se svým nákupem.
export const MESTECKO10 = { cast: 'zalavkou',
  domy: [
    { id: 'ubytovna', klic: 'ubytovna1', siroky: true, svetla: [], hlava: 150, jmeno: 'UBYTOVNA', detail: 'detail-ubytovna', postava: { obr: 'remeslnik-bytna', ram: [148, 156, 471, 785] }, kusy: [{ obr: 'dum-ubytovna-cedule', stred: [.16, .52], v: .16, houpe: 5, okolo: [.5, 0] }], kdo: 'Bytná', rec: ['Boty nech u dveří. Dynamit taky. A bagr si prosím otři o rohožku.', { po: '316', rec: 'Krtkům stelu zásadně ve sklepě. Do rána z něj bývají sklepy tři.' }] },
  ],
  lide: [
    ['bara', [524, 286, 70], [306, 406, 60], 'nakup:ubytovna1', ['Počítám do tří. Dvojku většinou vynechám.']],
    ['matous', [488, 288, 78], [112, 408, 66], 'nakup:matous', ['Skálu zvednu. Ale toho pavouka vynes prosím ty.']],
    ['ema', [752, 286, 70], [340, 420, 60], 'nakup:ema', ['To není oranžová. To je jantarová. Podívej se pořádně.']],
    ['feda', [784, 288, 48], [82, 410, 40], 'nakup:feda', ['Nevidím nic. Ale vím přesně, kde to je.']],
  ],
};
// Obrázky zóny pro městečko a nákupy, význam jako v mestecko4.mjs.
export const OBRAZKY_MESTA10 = ['jantar', 'dum-ubytovna', 'dum-ubytovna-cedule', 'detail-ubytovna', 'remeslnik-bytna', 'npc-bara', 'npc-matous', 'npc-ema', 'npc-feda', 'portret-matous', 'portret-ema', 'portret-feda', 'domky-ve-vetvich', 'vcelin', 'skola', 'rez-kmenem',
  'stavba-ubytovna1', 'stavba-domky-vetve', 'stavba-kanarek3', 'stavba-jantar-kapka', 'stavba-sedadlo', 'stavba-vcelin', 'stavba-pilovy-list', 'stavba-nastavec-pousteni', 'stavba-skola', 'stavba-letokruhy', 'stavba-tesarna3'];
