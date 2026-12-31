// Co v obraze městečka přinese dvanáctá oblast: Vozovna na levé dolní terase U řeky, parťačka Hedvika, paní z nádraží a hlídač závor. Pole popisuje mestecko2.mjs, mestecko3.mjs a mestecko4.mjs. Zapojuje ho řádek zóny v priprava.mjs.
// Místa jsou změřená na malbách třetí části, místo domu je u části města v mestecko11.mjs (CAST_U_REKY). Čísla u kusy a postava jsou odhad, zpřesní se podle kresby.
// Koleje vedou po zadním okraji náměstí: na šířku ve výšce 838 od kraje ke kraji, na výšku 1372 od levého kraje jen do 636, kde je u zdi řeky zarážedlo. Na výšku proto vlak i drezína přijedou zleva, zastaví a couvnou zpátky. Vlak i drezína po nich jezdí za lidmi a věcmi, které stojí níž.
export const MESTECKO12 = { cast: 'ureky',
  domy: [
    { id: 'vozovna', klic: 'vozovna1', siroky: true, svetla: [], hlava: 150, jmeno: 'VOZOVNA', detail: 'detail-vozovna', postava: { obr: 'remeslnik-vozmistr', ram: [148, 156, 471, 785] }, kusy: [{ obr: 'dum-vozovna-navestidlo', stred: [.966, .07], v: .13, houpe: 8, okolo: [.24, .49] }], kdo: 'Vozmistr', rec: ['Vozík jede za minutu. Ta minuta už byla.', { po: '379', rec: 'Posunul jsem si hodinky o hodinu napřed. Teď chodím pozdě aspoň o hodinu dřív.' }] },
  ],
  lide: [
    ['vozmistr', [330, 738, 72], [262, 1300, 62], 'nakup:vozovna1', ['Vozík jede za minutu. Ta minuta už byla.', { po: '379', rec: 'Posunul jsem si hodinky o hodinu napřed. Teď chodím pozdě aspoň o hodinu dřív.' }]],
    ['hedvika', [414, 734, 72], [342, 1296, 62], 'nakup:hedvika', ['Půjčila jsem si tvoje hodiny. Teď jsou z nich dvoje menší.']],
    ['pani-z-nadrazi', [166, 812, 98], [190, 1476, 90], 'nakup:nadrazi', ['Ve čtyřech kufrech mám klobouky. V pátém je krabice na klobouky.', { po: 'B12', rec: 'Tenhle klobouk mi cestou uletěl. Další kolo už jel na střeše.' }]],
    ['hlidac', [540, 818, 80], [370, 1334, 62], 'nakup:hlidac-zavor', ['Nic nejede. Právě proto radši počkáme.']],
  ],
};
// Obrázky zóny pro městečko a nákupy, význam jako v mestecko4.mjs. vlacek-lokomotiva a vlacek-vagon: vlak skládá hra, náklad je zvlášť. koleje-…: vrstvy přes malbu.
export const OBRAZKY_MESTA12 = ['platina', 'dum-vozovna', 'dum-vozovna-navestidlo', 'detail-vozovna', 'remeslnik-vozmistr', 'npc-hedvika', 'npc-pani-z-nadrazi', 'npc-hlidac', 'portret-hedvika', 'portret-hlidac', 'nadrazi', 'drezina', 'zavory', 'zavory-rameno', 'vlacek-lokomotiva', 'vlacek-vagon', 'naklad-melouny', 'naklad-slama', 'naklad-zidle', 'naklad-kolace', 'npc-vozmistr', 'partak-hedvika', 'koleje-sirka', 'koleje-vyska',
  'stavba-vrtak4', 'stavba-vozovna1', 'stavba-vlacek', 'stavba-sonar4', 'stavba-nastavec-vyhybka', 'stavba-jizdni-rad', 'stavba-nadrazi', 'stavba-naraznik', 'stavba-brasnarstvi3', 'stavba-drezina', 'stavba-vozik-vyrobek', 'stavba-rysovna5'];
