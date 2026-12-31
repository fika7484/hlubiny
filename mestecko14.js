// Co v obraze městečka přinese čtrnáctá oblast: Magnetárna na prostřední terase U řeky, parťačka Róza a Hodinář. Pole popisuje mestecko2.mjs, mestecko3.mjs a mestecko4.mjs. Zapojuje ho řádek zóny v priprava.mjs.
// Místa jsou změřená na malbách třetí části, místo domu je u části města v mestecko11.mjs (CAST_U_REKY). Čísla u kusy a postava jsou odhad, zpřesní se podle kresby. Poutník stojí na ulici jako věc, jeho věty jsou u nákupu.
export const MESTECKO14 = { cast: 'ureky',
  domy: [
    { id: 'magnetarna', klic: 'magnetarna1', siroky: true, svetla: [], hlava: 150, jmeno: 'MAGNETÁRNA', detail: 'detail-magnetarna', postava: { obr: 'remeslnik-magnetarka', ram: [148, 156, 471, 785] }, kusy: [{ obr: 'dum-magnetarna-podkova', stred: [.494, .264], v: .288, houpe: 6, okolo: [.5, 0] }], kdo: 'Magnetářka', rec: ['Klíče, lžíci i kliku mám pořád u sebe. Drží na mně.', { po: '435', rec: 'Kompas mi pořád ukazuje na kapsu. Buď je tam sever, nebo hřebík.' }] },
  ],
  lide: [
    ['roza', [882, 626, 72], [598, 1014, 62], 'nakup:roza', ['Slyšíš? Pepík našel cestu. Ne, tohle je Franta. Ten si jen zpívá.']],
    ['hodinar', [752, 812, 76], [328, 1474, 86], 'nakup:hodinarstvi', ['Dílnu mám po starém hodináři. Půlka hodin spěchá, půlka se loudá. Vyjde to.']],
  ],
};
// Obrázky zóny pro městečko a nákupy, význam jako v mestecko4.mjs. podkova: nářadí na lištu.
export const OBRAZKY_MESTA14 = ['magnetit', 'podkova', 'dum-magnetarna', 'dum-magnetarna-podkova', 'detail-magnetarna', 'remeslnik-magnetarka', 'npc-roza', 'npc-hodinar', 'portret-roza', 'portret-poutnik', 'plovouci-most', 'kompasova-ruzice', 'hodinaruv-vyklad', 'poutnik-s-kompasem', 'ruzice-strelka', 'ruzice-cepicka', 'partak-roza', 'kapesni-magnet', 'npc-magnetarka',
  'stavba-magnetarna1', 'stavba-rameno', 'stavba-plovouci-most', 'stavba-blesk4', 'stavba-nastavec-zkrat', 'stavba-ruzice', 'stavba-kapesni-magnet', 'stavba-magneticka-hlavice', 'stavba-podkova2', 'stavba-hak3', 'stavba-hodinarstvi', 'stavba-zvon3'];
