// Co v obraze městečka přinese sedmá oblast: Zvonice na horní prostřední terase Za lávkou, hasiči a jejich velitel. Pole popisuje mestecko2.mjs, mestecko3.mjs a mestecko4.mjs.
// Zvoník vede Těžní věž i Zvonici, tady má jedinou stálou větu, příběh nese Těžní věž (docs/navrh/texty-oblast-7.md). Zvon visí na háku v kresbě.
export const MESTECKO7 = { cast: 'zalavkou',
  domy: [
    { id: 'zvonice', klic: 'zvonice1', siroky: true, svetla: [[110, 130, 110, 0, .24]], hlava: 150, jmeno: 'ZVONICE', detail: 'detail-zvonice', postava: { obr: 'remeslnik-zvonik', ram: [148, 156, 471, 785] }, kusy: [{ obr: 'dum-zvonice-zvon', stred: [.648, .38], v: .16, houpe: 10, okolo: [.5, 0] }], kdo: 'Zvoník', rec: 'Zvoním poledne. Když se spletu, máš druhý oběd.' },
  ],
  lide: [['zvonik', [1152, 290, 71], [838, 488, 70], 'nakup:zvonice1', ['Pořád mi zvoní v uších. Kdybych aspoň věděl, kdo tahá za provaz.', { po: '218', rec: 'Zvoní mi v levém uchu. Pravé má dneska volno.' }]], ['velitel', [746, 850, 126], [862, 897, 66], 'nakup:hasici', ['Za deset minut jsme všude. Kdybych našel druhou botu, tak za pět.', { po: '209', rec: 'Když to dole bouchne, hned vyjíždíme. Jen dočteme návod ke stříkačce.' }, { po: '252', rec: 'Plyn mezi houbami? Beru hadici, helmu a pro jistotu i pánev.' }]]],
};
// Obrázky zóny pro městečko a nákupy, význam jako v mestecko4.mjs.  rucni-zvon: nářadí; jméno zvon už má věc z první zóny.
export const OBRAZKY_MESTA7 = ['sira', 'rucni-zvon', 'dum-zvonice', 'dum-zvonice-zvon', 'detail-zvonice', 'remeslnik-zvonik', 'hasicska-zbrojnice', 'npc-velitel', 'npc-zvonik', 'hasici-cvici', 'dzban-na-okno1', 'dzban-na-okno2', 'dzban-na-okno3', 'hrncir-u-kruhu', 'lampa-plynova',
  'stavba-zvonice1', 'stavba-naloz3', 'stavba-hasici', 'stavba-podvozek5', 'stavba-bomba4', 'stavba-plynove-lampy', 'stavba-plynova-lahev', 'stavba-filtr', 'stavba-nastavec-rozbuska', 'stavba-zvon2', 'stavba-hrnciri', 'stavba-zapalka', 'stavba-hostinec4', 'stavba-stribrny-drat'];
