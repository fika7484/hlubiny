// Co v obraze městečka přinese patnáctá oblast: žádný nový dům. U sochy zakladatele se po závěru zóny postaví Důlní mistr, u Prachárny už je plno. Pole popisuje mestecko2.mjs, mestecko3.mjs a mestecko4.mjs. Zapojuje ho řádek zóny v priprava.mjs.
// Kominík přijde z tajných dveří po misi 463, jeho místo patří do tajne.mjs (obyvatel). Stojí na střeše (X05): na šířku [318, 124, 62], na výšku [226, 266, 56], u schodů pod Těžní věží.
// kdy 'po:B15' = až po téhle misi nebo strážci.
export const MESTECKO15 = { cast: 'ureky', domy: [],
  lide: [
    ['dulni-mistr', [1082, 852, 126], [436, 1476, 96], 'po:B15', ['Pamatuješ, jak jsem ti u skladu podal ruku? Touhle rukou jsem to podepsal.']],
    // Noční směna: šestá položka je část města, kde stojí; chodí před Kovárnou, viz chodi
    ['kovar-s-lucernou', [330, 806, 104], [236, 1090, 66], 'nakup:nocni-smena', ['Já už mám po směně. Ruce ještě ne, ty kovou dál.'], 'uveze'],
    ['tovarys-s-lucernou', [350, 812, 104], [252, 1094, 66], 'nakup:nocni-smena', ['V noci se tu kove potichu. Slyším, jak mi roste boule od včerejška.'], 'uveze'],
  ],
  chodi: { 'kovar-s-lucernou': { smer: -1, lucerna: [.11, .56], s: [-200, 22], v: [-130, 24] }, 'tovarys-s-lucernou': { smer: 1, lucerna: [.92, .555], s: [150, 17], v: [76, 19] } },
};
// Obrázky zóny pro městečko a nákupy, význam jako v mestecko4.mjs. socha-zakladatele: litinová, žulová na návrší je z jedenácté zóny.
export const OBRAZKY_MESTA15 = ['wolfram', 'npc-dulni-mistr', 'npc-kovar-s-lucernou', 'npc-tovarys-s-lucernou', 'npc-kominik', 'socha-zakladatele', 'silomer', 'silomer-rucicka', 'silomer-zvonek', 'komin-obru-sirka', 'komin-obru-vyska',
  'stavba-jadro1', 'stavba-tavirna3', 'stavba-zakladatel', 'stavba-celisti', 'stavba-kanarek4', 'stavba-obtisk', 'stavba-komin-obru', 'stavba-nastavec-buchar', 'stavba-tlakova-komora', 'stavba-krumpac6', 'stavba-bara2', 'stavba-nocni-smena', 'stavba-brasnarstvi4', 'stavba-silomer'];
