// Pravidla jednadvacáté zóny: Závěj a cihly. Slovní znění je v docs/navrh/oblast-21.md (Z1 až Z6). Žádný obraz.
// Soubor nic nedováží: vnitřek jádra mu předá jadro.mjs přes pripoj(). Hra i testy volají všechno odsud přes jadro.mjs.
//   mise.zaveje = [[[x, y], …], …] nejvýš tři závěje, každá pět až osm polí, která spolu sousedí stranou
//   g.zaveje = [{ n, pole: [čísla polí], tahu: v kolika tazích se stavělo, kdy: číslo posledního z nich }], dostavěná ze seznamu zmizí
//   Cihla je skála { t: 1, prekazka: 'cihla', zavej: n }, zazděná věc je v ní: uvnitr = druh power-upu nebo 'sud', kus = celý power-up. Rozsype ji jen to, co pustí bere() v jádře.
//   Všechno se jen nahrazuje, klon stavu je mělký.
let A;
export const pripoj = (vnitrek) => { A = vnitrek; };
const N = 9, SQ = 81, R = (i) => (i / N) | 0, C = (i) => i % N, at = (r, c) => r * N + c, kdeJe = (i) => `[${C(i)},${R(i)}]`;
export const NEJVIC_ZAVEJI = 3, RAN_ZAVEJE = 2;
export const jeCihla = (x) => x?.prekazka === 'cihla', zavejNa = (g, i) => g.zaveje?.find((z) => z.pole.includes(i)) ?? null;

// ---------- začátek mise ----------
export function zaloz(g, mise) { if (mise.boss || mise.duel || mise.hlavolam) throw new Error('závěj nesmí být v souboji ani v hlavolamu'); if (mise.zaveje.length > NEJVIC_ZAVEJI) throw new Error('závěje smí být v misi nejvýš tři'); if (g.maMech || g.maNahon || g.maBubliny && mise.zaveje.flat().some(([x, y]) => g.prameny.includes(at(y, x)))) throw new Error('závěj a mech, koryto nebo pramen pod ní v jedné misi být nesmějí');
  const vzato = new Set(), kolej = new Set(g.koleje ? g.koleje.flat() : []), sklo = new Set(g.dvojce ? A.poleDvojcete(g) : []), kosti = new Set((g.kostry ?? []).flatMap((k) => k.pole)), ramy = new Set((g.poklopy ?? []).flatMap((p) => Array.from({ length: p.ram[2] * p.ram[3] }, (_, k) => at(p.ram[1] + Math.floor(k / p.ram[2]), p.ram[0] + k % p.ram[2]))));
  g.zaveje = mise.zaveje.map((p, n) => { const kde = `závěj ${n + 1}`; if (p.length < 5 || p.length > 8) throw new Error(`${kde}: má mít pět až osm polí`); if (p.some(([x, y]) => !(x >= 0 && x < N && y >= 0 && y < N))) throw new Error(`${kde}: pole mimo desku`); const pole = p.map(([x, y]) => at(y, x)).sort((a, b) => a - b); if (new Set(pole).size !== pole.length || pole.some((i) => vzato.has(i))) throw new Error(`${kde}: stejné pole dvakrát`); pole.forEach((i) => vzato.add(i));
    const spolu = new Set([pole[0]]); for (const i of spolu) for (const j of A.SOUSEDI[i]) if (pole.includes(j)) spolu.add(j); if (spolu.size !== pole.length) throw new Error(`${kde}: její pole spolu nesousedí`);
    for (const i of pole) { const x = g.b[i], vada = x && !A.kamen(x) && x.k !== 'sud' ? 'nesmí ležet skála, věc ani jiná překážka' : kolej.has(i) || A.naTrati(g, i) ? 'nesmí být kolej ani trať' : sklo.has(i) ? 'nesmí být deska za tabulí' : kosti.has(i) ? 'nesmí být kostra' : ramy.has(i) ? 'nesmí být rám poklopu' : null; if (vada) throw new Error(`${kde}: na ${kdeJe(i)} ${vada}`); } return { n, pole, tahu: 0, kdy: -1 }; });
  for (const c of g.cile) if (c.typ === 'zaveje' && c.n > g.zaveje.length) throw new Error(`cíl zaveje ${c.n}, ale závěj${g.zaveje.length === 1 ? ' je jen 1' : `e jsou jen ${g.zaveje.length}`}`); }
// kolik suroviny z nich bude: za každou cihlu jeden kus
export const kusu = (g) => (g.zaveje ?? []).reduce((a, z) => a + z.pole.length, 0);

// ---------- tvrdnutí (Z2) ----------
const cihla = (g, z, i, x = null) => ({ k: 's', t: 1, max: 1, ruda: 0, uvnitr: x?.k === 'p' ? x.t : x?.k === 'sud' ? 'sud' : null, v: i % 9, id: g.dalsiId++, prekazka: 'cihla', zavej: z.n, ...(x?.k === 'p' ? { kus: x, ...(x.smer ? { smer: x.smer } : {}) } : x?.k === 'sud' ? { kus: x, naboj: x.n } : {}) });
// Pole, ze kterých spojení odebralo kámen. Volá se, když už na nich leží i nový power-up, ten se zazdí.
export function ztvrdni(g, pryc) { const nove = [], tah = g.stat.tahu; for (const z of g.zaveje) { const moje = z.pole.filter((i) => pryc.includes(i) && (!g.b[i] || A.moc(g.b[i]))); if (!moje.length) continue; for (const i of moje) g.b[i] = cihla(g, z, i, g.b[i]); nove.push(...moje); if (z.kdy !== tah) g.zaveje = g.zaveje.map((q) => q.n === z.n ? { ...q, tahu: q.tahu + 1, kdy: tah } : q); } if (nove.length) { g.stat.cihel = (g.stat.cihel ?? 0) + nove.length; if (nove.some((i) => g.b[i].uvnitr)) g.stat.zazdeno = (g.stat.zazdeno ?? 0) + 1; A.hlas(g, 'cihla', { z: nove[0], pole: nove }); } }
// Co z cihly zbude, když se rozsype nebo promění.
export const zCihly = (x) => x.kus ? { ...x.kus, zazdeny: true } : null;
export function rozsyp(g, i) { g.b[i] = zCihly(g.b[i]); g.stat.cihelRozsypano = (g.stat.cihelRozsypano ?? 0) + 1; A.hlas(g, 'cihlaRozsypana', { z: i, pole: [i] }); }

// ---------- zasypání zbytku a dostavění (Z4, Z5) ----------
// Pole závěje, ke kterým její cihly už nepustí žádnou trojici. Prostupné je všechno, co jde časem odklidit; zavřené jsou cihly téhle závěje a to, co se rozbít nedá.
export function nedosazitelna(g, z, b = g.b) { const stoji = (i) => (jeCihla(b[i]) && b[i].zavej === z.n) || (A.odolava(b[i]) && !jeCihla(b[i])), pritok = (i) => { for (let r = R(i); r >= 0; r--) if (stoji(at(r, C(i)))) return false; return true; }, zbyva = z.pole.filter((i) => !jeCihla(b[i])); if (zbyva.length === z.pole.length) return []; if (zbyva.length === 1) return zbyva; return zbyva.filter((i) => !((A.kamen(b[i]) || pritok(i)) && A.trojice(i).some((t) => t.every((q) => q === i || pritok(q))))); }
// Co se zazdít nedá, na tom se počká: kapka kovu odteče, balvan nebo stroj odjede.
const jdeZasypat = (x) => !x || A.kamen(x) || A.moc(x) || x.k === 'sud';
function zasypej(g) { let zmena = false; for (const { n } of g.zaveje) for (let kolo = 0; kolo < 9; kolo++) { const z = g.zaveje.find((q) => q.n === n), pole = nedosazitelna(g, z).filter((i) => jdeZasypat(g.b[i])); if (!pole.length) break; for (const i of pole) { const x = g.b[i]; g.b[i] = cihla(g, z, i, A.moc(x) || x?.k === 'sud' ? x : null); } g.stat.cihelSamo = (g.stat.cihelSamo ?? 0) + pole.length; A.hlas(g, 'cihla', { z: pole[0], pole, sama: true }); zmena = true; } if (zmena) A.zapis(g, 'zavejZasypana', {}); }
// Konec tahu nebo akce. Hotové se promění všechny naráz, potom spadnou kameny; co dostaví lavina, promění se hned potom.
export function uzavri(g) { for (let kolo = 0; kolo < 6 && g.zaveje.length; kolo++) { zasypej(g); const hotove = g.zaveje.filter((z) => z.pole.every((i) => jeCihla(g.b[i]))); if (!hotove.length) return; const pred = g.stat.rozbito, pole = hotove.flatMap((z) => z.pole), vedle = [...new Set(pole.flatMap((i) => A.SOUSEDI[i]))].filter((i) => !pole.includes(i)).sort((a, b) => a - b); g.zaveje = g.zaveje.filter((z) => !hotove.includes(z)); const b = g.b.slice(); for (const i of pole) b[i] = zCihly(b[i]); g.b = b;
    A.pridejKov(g, pole.length); g.stat.zaveji = (g.stat.zaveji ?? 0) + hotove.length; A.doTahu(g, 'zavejiTed', 'nejZaveji', hotove.length); for (const z of hotove) g.stat.zavejTahu = Math.min(g.stat.zavejTahu ?? 99, z.tahu); A.uder(g, vedle, pole); for (const z of hotove) A.pokrok(g, 'zaveje', 1, z.pole[0]); A.zapis(g, 'zavejHotova', { z: hotove[0].pole[0], pole, zaveje: hotove, rany: vedle.filter((i) => g.b[i] !== b[i]), kolik: pole.length }); A.ustal(g); A.seber(g); g.stat.nejTah = Math.max(g.stat.nejTah, g.stat.rozbito - pred); g.predTahem = g.stat.rozbito; if (g.stav !== 'hraje') return; } }

// ---------- náhled ----------
// Co udělá první zásah akce: { ztvrdne: [pole], rozsype: [pole] }. Zahraje ji na kopii; co přijde s lavinou, netvrdí.
const RUKOU = new Set(['prohozeni', 'postrceni', 'jizda', 'hod', 'balvanLeti', 'balvanNarazil', 'start']);
export function nahled(g, akce) { if (!g.zaveje?.length) return null; const k = A.pohled(g); k.slepy = true; k.bezHlidani = true; k.zaznam = []; if (!akce(k)) return null; const o = { ztvrdne: [], rozsype: [] }; let ucinek = false, spojeni = 0; for (const e of k.zaznam) { if ((e.typ === 'pad' && ucinek) || (e.typ === 'spojeni' && ++spojeni > 1) || e.typ === 'zavejZasypana' || e.typ === 'zavejHotova') break; if (e.typ === 'cihla' && !e.sama) o.ztvrdne.push(...e.pole); if (e.typ === 'cihlaRozsypana') o.rozsype.push(...e.pole); if (e.typ !== 'pad' && !RUKOU.has(e.typ)) ucinek = true; } return o; }

// ---------- bot ----------
const chce = (g) => g.cile.some((c) => c.typ === 'zaveje' && c.ma < c.n), dvojice = (g, t) => { const m = t.map((q) => A.kamen(g.b[q]) ? g.b[q].c : -1).sort((a, b) => a - b); return m[1] >= 0 && (m[0] === m[1] || m[1] === m[2]); };
// Cihla má cenu, zbylé pole stojí tím víc, čím hůř se k němu dostane. Rozsypaná cihla se tak sama nevyplatí.
export function cena(g) { const w = chce(g) ? 1 : .35, d = A.drzaky(g); let s = 0; for (const z of g.zaveje) { const v = w * (z.pole.some((i) => A.SOUSEDI[i].some((j) => d.has(j))) ? 1.25 : 1), konec = new Set(nedosazitelna(g, z)); for (const i of z.pole) s += v * (jeCihla(g.b[i]) ? 5 : konec.has(i) ? 4 : -1); } return s; }
export function chysta(g) { const w = chce(g) ? 1 : .3; let s = 0; for (const z of g.zaveje) { const zbyva = z.pole.filter((i) => !jeCihla(g.b[i])), videna = new Set(); for (const i of zbyva) for (const t of A.trojice(i)) { const kl = t.join(); if (videna.has(kl) || !t.every((q) => A.volny(g.b[q])) || !dvojice(g, t)) continue; videna.add(kl); s += w * .7 * t.filter((q) => zbyva.includes(q)).length; } } return s; }

// ---------- kontrola desky ----------
// Pro továrnu na mise: seznam vad česky, na dobré desce prázdný. Projde všechny kombinace cihel, u osmi polí 256.
export function chyby(g) { const o = [], pevna = (b, i) => A.pevne(b[i]) || jeCihla(b[i]) || A.odolava(b[i]), pritok = (b, i) => { for (let r = R(i); r >= 0; r--) if (pevna(b, at(r, C(i)))) return false; return true; }, zazdi = (b, z) => { const k = b.slice(); for (const i of z.pole) k[i] = cihla({ dalsiId: 0 }, z, i); return k; };
  for (const z of g.zaveje ?? []) { const kde = `závěj ${z.n + 1}`, plna = zazdi(g.b, z), hrat = Array.from({ length: SQ }, (_, i) => i).filter((i) => (!g.b[i] || A.volny(g.b[i])) && !z.pole.includes(i) && pritok(plna, i)); if (hrat.length < 16) o.push(`${kde}: když ztvrdne celá, zůstane jinde jen ${hrat.length} hratelných polí, má jich být aspoň 16`); const sada = new Set(hrat); if (new Set(hrat.flatMap((i) => A.trojice(i).filter((t) => t.every((q) => sada.has(q))).map((t) => t.join()))).size < 2) o.push(`${kde}: když ztvrdne celá, nejde vedle ní složit nic`);
    const bezCesty = z.pole.filter((i) => !pritok(g.b, i)); if (bezCesty.length === z.pole.length) o.push(`${kde}: shora na ni nespadne ani kámen`); const radek = new Set(z.pole.map(R)), sloupec = new Set(z.pole.map(C)); if (z.pole.length > 6 && radek.size === 3 && sloupec.size === 3 && z.pole.length >= 8) o.push(`${kde}: blok 3 × 3 se nestaví, většinou nejde dokončit`);
    for (let m = 1; m < (1 << z.pole.length) - 1; m++) { const b = g.b.slice(); z.pole.forEach((i, n) => { if (m >> n & 1) b[i] = cihla({ dalsiId: 0 }, z, i); }); const konec = nedosazitelna(g, z, b), zbyva = z.pole.filter((i) => !jeCihla(b[i]) && !konec.includes(i)); if (zbyva.length && !zbyva.some((i) => A.trojice(i).some((t) => t.every((q) => !pevna(b, q))))) { o.push(`${kde}: po některých cihlách zůstane pole, které nejde spojit ani se nezasype`); break; } } }
  for (const [n, a] of (g.zaveje ?? []).entries()) for (const c of g.zaveje.slice(n + 1)) { const zavre = (x, y) => { const b = zazdi(g.b, x); return y.pole.every((i) => !pritok(b, i)); }; if (zavre(a, c) && zavre(c, a)) o.push(`závěje ${a.n + 1} a ${c.n + 1} si navzájem zavřou přítok`); } return o; }
