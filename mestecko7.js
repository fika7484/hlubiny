// Co v obraze městečka přinese sedmá oblast: Zvonice na horní prostřední terase Za lávkou, hasiči a jejich velitel. Pole popisuje mestecko2.mjs, mestecko3.mjs a mestecko4.mjs. Soubor zatím nikdo nečte.
// Zvoník vede Těžní věž i Zvonici, tady má jedinou stálou větu, příběh nese Těžní věž (docs/navrh/texty-oblast-7.md). Čísla u kusy a postava jsou odhad, zpřesní se podle kresby.
export const MESTECKO7 = { cast: 'zalavkou',
  domy: [
    { id: 'zvonice', klic: 'zvonice1', siroky: true, svetla: [], hlava: 150, jmeno: 'ZVONICE', detail: 'detail-zvonice', postava: { obr: 'remeslnik-zvonik', ram: [148, 156, 471, 785] }, kusy: [{ obr: 'dum-zvonice-zvon', stred: [.5, .3], v: .17, houpe: 10, okolo: [.5, 0] }], kdo: 'Zvoník', rec: 'Zvoním poledne. Když se spletu, máš druhý oběd.' },
  ],
  lide: [['velitel', [715, 850, 126], [846, 918, 80], 'nakup:hasici', ['Za deset minut jsme všude. Kdybych našel druhou botu, tak za pět.', { po: '209', rec: 'Když to dole bouchne, hned vyjíždíme. Jen dočteme návod ke stříkačce.' }, { po: '252', rec: 'Plyn mezi houbami? Beru hadici, helmu a pro jistotu i pánev.' }]]],
};
// Obrázky zóny pro městečko a nákupy, význam jako v mestecko4.mjs.  rucni-zvon: nářadí; jméno zvon už má věc z první zóny.
export const OBRAZKY_MESTA7 = ['sira', 'rucni-zvon', 'dum-zvonice', 'dum-zvonice-zvon', 'detail-zvonice', 'remeslnik-zvonik', 'hasicska-zbrojnice', 'npc-velitel', 'hrncir-u-kruhu',
  'stavba-zvonice1', 'stavba-naloz3', 'stavba-hasici', 'stavba-podvozek5', 'stavba-bomba4', 'stavba-plynove-lampy', 'stavba-plynova-lahev', 'stavba-filtr', 'stavba-nastavec-rozbuska', 'stavba-zvon2', 'stavba-hrnciri', 'stavba-zapalka', 'stavba-hostinec4', 'stavba-stribrny-drat'];
