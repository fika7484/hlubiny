// Propadni se: jak padá bagr. Jediné místo, kde je napsané, kudy bagr jede a co cestou prorazí sám. Čte to pravidlo tahu, náhled, bot i obraz, takže jiný pád znamená změnit jen tenhle soubor.
// Rozhodnutí Řízení 31. 12. 2026, Filip je potvrdí při hraní: padá jen rovně dolů, a strop jeskyně i štoly prorazí sám. Jak hluboká šachta je, říká rad v tabulce strážců (boss.mjs).
const S = 7, pole = (r, c) => r * S + c, strop = (x) => x?.k === 't', moc = (x) => x?.k === 'p', hybe = (x) => x?.k === 'g' || moc(x), uvnitr = (g, r, c) => r >= 0 && c >= 0 && r < g.rad && c < S;
// Kam se bagr pohne o jeden krok, nebo null, když ho něco drží. Kdyby měl zase klouzat do strany, přidá se tady další možnost.
export const kudy = (g) => { const { r, c } = g.bagr; return [[r + 1, c]].find(([a, b]) => uvnitr(g, a, b) && !g.b[pole(a, b)]) ?? null; };
// Popraskané je to, co bagr prorazí sám: strop jeskyně, strop štoly a nejvýš TIHA kamenů, které na nich pod bagrem leží. Obraz je kreslí rozpraskané předem. Bez toho by nad stropem zbývala jediná řada, ve které často nejde nic spojit. TIHA = −1 by prorážení vypnulo.
export const TIHA = 2;
export function popraskane(g) { const o = [], { r, c } = g.bagr; if (TIHA < 0) return o;
  for (let n = r + 1; n <= g.rad; n++) if (n === g.rad || strop(g.b[pole(n, c)])) { if (n < g.rad) o.push(pole(n, c)); for (let k = 1; k <= TIHA && n - k > r && hybe(g.b[pole(n - k, c)]); k++) o.push(pole(n - k, c)); }
  return o; }
// zapis(g, typ, co) = záznam pro obraz. Bagr má přednost před kameny.
export function padBagru(g, zapis) { const m = g.bagr, cesta = [];
  for (let k = kudy(g); k; k = kudy(g)) { const z = pole(m.r, m.c), [r, c] = k; g.b[pole(r, c)] = g.b[z]; g.b[z] = null; m.r = r; m.c = c; cesta.push([r, c]); }
  if (cesta.length) zapis(g, 'bagr', { cesta }); return cesta.length > 0; }
// Jakmile bagr dosedne na něco popraskaného, rozpadne se to celé až ke stropu a on letí dál. Power-up se nerozbije, spadne s ním.
export function prorazi(g, zapis) { const { r, c } = g.bagr, p = popraskane(g), pryc = []; if (!p.includes(pole(r + 1, c))) return false;
  for (let i = pole(r + 1, c); p.includes(i); i += S) { if (!moc(g.b[i])) pryc.push(i); if (strop(g.b[i])) break; }
  if (!pryc.length) return false; zapis(g, 'prasklo', { pole: pryc }); for (const i of pryc) g.b[i] = null; return true; }
