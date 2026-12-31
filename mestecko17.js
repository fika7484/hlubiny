// Co v obraze městečka přinese sedmnáctá oblast: Přístav na břehu U řeky, maják, rybářské lodě a skokanská věž, a Zámořský kupec, který po nákupu přijde na nábřeží. Pole popisuje mestecko2.mjs, mestecko3.mjs a mestecko4.mjs.
// Místo domu je u části města v mestecko11.mjs (CAST_U_REKY). Dům stojí na terase o kus dál od hrany než ostatní, aby ho na šířku nekryl Poutník ze čtrnácté zóny. Místa jsou zkoušená na malbách se vším, co tam přinesou zóny 11 až 20.
// Řeč Přístavního po Rybářských lodích (texty-oblast-17.md, po 527, kdy: nakup:lode) tu není: řeč domu umí jen „po misi“, ne „po nákupu“.
export const MESTECKO17 = { cast: 'ureky',
  domy: [
    { id: 'pristav', klic: 'pristav1', siroky: true, svetla: [], hlava: 150, jmeno: 'PŘÍSTAV', detail: 'detail-pristav', postava: { obr: 'remeslnik-pristavni', ram: [148, 156, 471, 785] }, kusy: [{ obr: 'dum-pristav-podberak', stred: [.952, .4], v: .288, houpe: 5, okolo: [.5, 0] }], kdo: 'Přístavní', rec: ['Přístav je otevřený. Lodí tu první den bylo nula. Pro jistotu jsem je spočítal třikrát.', { po: '552', rec: 'Kometa proletěla devětkrát. Nebo jich bylo devět? Pro jistotu jsem zapsal obojí.' }] },
  ],
  lide: [
    ['kupec', [1550, 814, 70], [862, 1304, 60], 'nakup:kupec', ['Vyber si zdarma. Jen prosím tě ne to, na co zrovna koukám.']],
  ],
};
// Obrázky zóny pro městečko a nákupy, význam jako v mestecko4.mjs. podberak: nářadí na lištu, perla: výrobek, akvarium: za pult v Hostinci.
export const OBRAZKY_MESTA17 = ['safir', 'podberak', 'perla', 'dum-pristav', 'dum-pristav-podberak', 'detail-pristav', 'remeslnik-pristavni', 'npc-kupec', 'majak', 'rybarska-lod1', 'rybarska-lod2', 'skokanska-vez', 'akvarium',
  'stavba-pristav1', 'stavba-nadrz1', 'stavba-majak', 'stavba-jadro2', 'stavba-ema2', 'stavba-perla', 'stavba-lode', 'stavba-klidna-hlava', 'stavba-tlakovy-plast', 'stavba-sit2', 'stavba-nastavec-hladina', 'stavba-skokani', 'stavba-kupec', 'stavba-akvarium'];
