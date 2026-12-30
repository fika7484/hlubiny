// Co v obraze městečka přinese šestá oblast: Ledovna na horní pravé terase Za lávkou, v mlze pod vodopádem. Pole popisuje mestecko2.mjs, mestecko3.mjs a mestecko4.mjs. Soubor zatím nikdo nečte.
export const MESTECKO6 = { cast: 'zalavkou',
  domy: [
    { id: 'ledovna', klic: 'ledovna1', siroky: true, svetla: [[108, 130, 110, 0, .24]], hlava: 150, jmeno: 'LEDOVNA', detail: 'detail-ledovna', postava: { obr: 'remeslnik-ledar', ram: [148, 156, 471, 785] }, kusy: [{ obr: 'dum-ledovna-kostka', stred: [.967, .585], v: .33, houpe: 3, okolo: [.5, 0] }], kdo: 'Ledař', rec: ['Led musíš poslouchat. Praskne jednou, nic se neděje. Praskne podruhé, uskoč.', { po: '183', rec: 'Z pukliny táhne mráz a ledu přibývá. Já jásám. Ty asi ne.' }] },
  ],
  kominy: { s: [], v: [] },
};
// Obrázky, které zóna přinesla do městečka a k nákupům; leží v hra/grafika/oblast6. V řádku oblasti: obrazky: [...co přinesly mise, ...OBRAZKY_MESTA6]. Jsou tu i ty, které se teprve kreslí; co chybí, vypíše node nastroje/tovarna-nakupu.mjs 6 kontrola.
export const OBRAZKY_MESTA6 = ['terasa-pod-dum', 'stribro', 'klin', 'dum-ledovna', 'dum-ledovna-kostka', 'detail-ledovna', 'remeslnik-ledar', 'rybnik-led', 'zimni-trh', 'horke-lazne', 'npc-hranostaj',
  'stavba-okenko1', 'stavba-ledovna1', 'stavba-kluziste', 'stavba-vyhrivana-hlavice', 'stavba-nastavec-nalet', 'stavba-nastavec-hejno', 'stavba-zimni-trh', 'stavba-sane', 'stavba-stribrna-kridla', 'stavba-klin2', 'stavba-vez4', 'stavba-lazne', 'stavba-nastavec-propad'];
