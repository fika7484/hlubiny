// Propadni se: schopnosti strážců šachty. Který strážce co umí a od jaké hloubky, je v tabulce strážců (boss.mjs, propadni.schopnosti = [[která, od kterého dílu šachty], …]).
// sjede(g) = o kolik řad strážce při schopnosti sjede · navic(g) = o kolik řad dál ještě dosáhne na bagr · pred(g, n) = co udělá, než sjede · po(g) = co po ní zůstane
// n = { zapis, odstran(pole) } dodá propadni.mjs; odstran potom nechá všechno sesednout a doběhnout lavinu. Všechno se počítá jen ze stavu g, takže náhled, bot i skutečný tah vyjdou stejně.
const S = 7;
// Kdo v tomhle tahu spadl, tomu kleště uniknou: nad bagrem po propadu většinou nic není a zvednutí by trestalo zrovna dobré tahy. Mez tři řady nestačila, pád o jednu nebo dvě pak mohl skončit hůř než žádný (test v propadni.test.mjs).
export const unikl = (g) => g.propad >= 1;
export const prvniNad = (g) => { for (let r = g.bagr.r - 1; r > g.cepel; r--) if (g.b[r * S + g.bagr.c]) return r * S + g.bagr.c; return -1; }; // první věc nad bagrem, −1 = až po čepel nic
// Zvedne bagr o g.def.zved řad, nejvýš těsně pod čepel, a díru pod ním zaplní kameny a power-upy, které leží hned vedle ní. Bere je střídavě zprava a zleva; kde vedle nic pohyblivého není, díra zůstane a bagr o ni zase klesne.
function zvedni(g) { const { r, c } = g.bagr, nahoru = Math.max(g.cepel + 1, r - g.def.zved); g.b[nahoru * S + c] = g.b[r * S + c]; if (nahoru !== r) g.b[r * S + c] = null; g.bagr.r = nahoru;
  for (let k = r; k > nahoru; k--) { const strany = (r - k) % 2 ? [c - 1, c + 1] : [c + 1, c - 1], z = strany.map((s) => k * S + s).find((i) => ['g', 'p'].includes(g.b[i]?.k)); if (z === undefined) continue; g.b[k * S + c] = g.b[z]; g.b[z] = null; } }
// O kolik řad strážce sjede po obyčejném tahu. Kdo těžkne (g.def.tiha), sjede pokaždé o řadu víc než minule. Když se bagr v jednom tahu propadne aspoň o g.def.tiha řad, strážce ten tah stojí a začne znovu od jedné.
export const zaklad = (g) => g.def.tiha ? g.propad >= g.def.tiha ? 0 : g.tiha : g.def.krok;
const vedle = (g, r, c) => r < g.rad && c >= 0 && c < S ? [r * S + c] : [];
// Která pole schopnost zasáhne, když bagr bude na b. Obraz je podle toho rozsvítí předem.
// Břemeno padá na místo, které jeřáb ukázal ještě před hráčovým tahem (g.misto): kdo se propadne přes něj, tomu nevadí. Drapák vymění kameny těsně pod bagrem, ať skončí kdekoli, za barvy, které hráč vidí předem (g.nove).
export const poleSchopnosti = (g, b = g.bagr) => g.plan === 'bremeno' ? (Math.floor(g.misto / S) > b.r && ['g', 'p'].includes(g.b[g.misto]?.k) ? [g.misto] : []) : g.plan === 'drapak' ? [0, 1, 2].flatMap((k) => vedle(g, b.r + 1 + k, b.c)).filter((i) => g.b[i]?.k === 'g') : g.plan === 'kvadr' ? Array.from({ length: g.def.kvadr }, (_, k) => vedle(g, b.r + k, b.c + g.strana)).flat().filter((i) => g.b[i] && g.b[i].k !== 't') : g.plan === 'sloupy' ? Array.from({ length: g.def.sloupy }, (_, k) => [...vedle(g, b.r + 1 + k, b.c - 1), ...vedle(g, b.r + 1 + k, b.c + 1)]).flat().filter((i) => g.b[i]?.k === 'g') : [];
// kterou barvu dostane pole i, když bude bagr v řadě r
export const novaBarva = (g, i, r = g.bagr.r) => g.nove[Math.floor(i / S) - r - 1];
export const SCHOPNOSTI = {
  bremeno: { sjede: zaklad, pred: (g, n, pole) => { for (const i of pole) g.b[i] = { k: 's', id: g.dalsiId++ }; n.zapis(g, 'bremeno', { pole }); n.odstran([]); } },
  drapak: { sjede: zaklad, pred: (g, n, pole) => { for (const i of pole) g.b[i] = { k: 'g', c: novaBarva(g, i), id: g.dalsiId++ }; n.zapis(g, 'drapak', { pole }); n.odstran([]); } },
  // Kvádr prorazí vedle bagru díru o g.def.kvadr řad, na které straně, to je vidět předem (g.strana).

  // Sloupy: kameny po obou stranách pod bagrem ztuhnou v tvrdou skálu.

  skok: { sjede: (g) => g.def.skok },
  // Kleště vytáhnou první věc nad bagrem. Když tam nic není, zvednou o g.def.zved řad samotný bagr a do díry pod ním se sesypou kameny z vedlejších sloupců, takže tam zůstane. (Napřed ho hned pouštěly zpátky a cizí hráč 31. 12. řekl, že zvednutí ani jednou neviděl a že je to planá hrozba.)
  kleste: { sjede: (g) => g.def.krok, navic: (g) => !unikl(g) && prvniNad(g) < 0 ? g.def.zved : 0, pred: (g, n) => { if (unikl(g)) return n.zapis(g, 'unikl'); const i = prvniNad(g); n.zapis(g, 'kleste', { pole: i < 0 ? [] : [i], zved: i < 0 ? g.def.zved : 0 }); if (i >= 0) return n.odstran([i]); zvedni(g); n.zapis(g, 'zvednuto'); n.odstran([]); } },
  // Pád: strážce s vlastním rytmem mezi pády jen visí (g.def.rytmus) a potom spadne o g.def.pad řad, ať je bagr kdekoli.
  pad: { sjede: (g) => g.def.pad },
  // Utržený řetěz: spadne o g.def.pad řad a příští tah stojí.
  retez: { sjede: (g) => g.def.pad, po: (g) => { g.stojiDal = 1; } },
};
// Strážce, kterého drží světlo (g.def.svetla = kolik má luceren): dokud některá svítí, stojí, ve tmě sjede po každém tahu o g.def.krok řad. Tah jednu lucernu zhasne, výbuch kdekoli rozsvítí všechny a obyčejné spojení kamenů barvy g.def.sviti jednu, takže se uhájí i hráč bez power-upů.

export const svetlaPo = (g) => g.rozsvit === 'vse' ? g.def.svetla : Math.max(0, g.svetla - 1) + (g.rozsvit ? 1 : 0);
export const otevrene = (g) => g.def.schopnosti.filter(([, od]) => g.bagr.r >= od * g.rad).map(([s]) => s);
// Co strážce udělá po příštím tahu, nebo null = jen sjede. Každý g.def.kazdy-tý tah jedna schopnost, dokola; nově otevřená přijde hned. Hráč ji vidí celý tah předem.
// Strážce s g.def.rytmus (třeba ['kleste', null, 'pad']) jede pořád dokola podle něj, null = ten tah jen visí.
export function naplanuj(g) { g.strana = (g.dalsiId + g.odSkoku) % 2 ? 1 : -1; { const m = g.bagr.r + 3, h = Math.imul(g.seminko + 1, 0x2c1b3c6d) ^ Math.imul(g.odSkoku + 1, 0x5bd1e995) ^ Math.imul(g.dalsiId, 0x1b873593); g.misto = m < g.rad ? m * S + g.bagr.c : -1; g.nove = [3, 11, 19].map((k) => (h >>> k & 255) % g.def.barev); } if (g.def.svetla) { g.plan = null; return; } if (g.def.rytmus) { const s = g.def.rytmus[g.odSkoku % g.def.rytmus.length]; g.plan = s && otevrene(g).includes(s) ? s : null; return; } const o = otevrene(g), nova = o.find((s) => !g.znal.includes(s) && g.def.schopnosti.find((q) => q[0] === s)[1] > 0);
  if (nova && !g.stojiDal) { g.znal.push(nova); g.odSkoku = g.def.kazdy - 1; g.plan = nova; return; }
  if (!o.length || (g.odSkoku + 1) % g.def.kazdy) { g.plan = null; return; } const dal = o[(o.indexOf(g.naposled) + 1) % o.length]; g.plan = g.stojiDal ? null : dal; }
