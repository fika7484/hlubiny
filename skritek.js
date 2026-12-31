// Pravidla jednadvacáté zóny: Skalní skřítek a nory. Slovní znění je v docs/navrh/oblast-21.md (S1 až S7). Žádný obraz.
// Soubor nic nedováží: vnitřek jádra mu předá jadro.mjs přes pripoj(). Hra i testy volají všechno odsud přes jadro.mjs.
//   mise.prekazky.nora = [[x, y], …] dvě až čtyři nory, mise.skritci = [[x, y], …] ve kterých sedí; nejvýš dva, tři jen s vicSkritku: true
//   Nora je skála { prekazka: 'nora' }, stojí a drží sloupec i věci, rány po ní sklouznou (sklouzne v jádře).
//   g.skritci = [{ n, i: pole nory, utekl: kolikrát, vyplasen? }], chycený ze seznamu zmizí. Všechno se jen nahrazuje, klon stavu je mělký.
let A;
export const pripoj = (vnitrek) => { A = vnitrek; };
const N = 9, SQ = 81, R = (i) => (i / N) | 0, C = (i) => i % N, at = (r, c) => r * N + c, vsechna = Array.from({ length: SQ }, (_, i) => i);
export const NEJVIC_SKRITKU = 2, PYTEL = 5; // PYTEL = kolik suroviny zóny je v pytli
export const jeNora = (x) => x?.prekazka === 'nora', nory = (g) => vsechna.filter((i) => jeNora(g.b[i]));
export const kdoSedi = (g, i) => g.skritci?.find((s) => s.i === i) ?? null;
// Skála, kterou skřítek proběhne: obyčejná, s rudou i s tím, co je v ní zasypané, a cihla závěje. Vrata, propadliště a ostatní překážky ho zastaví.
export const probehne = (x) => x?.k === 's' && !x.vrata && !x.dno && (!x.prekazka || x.prekazka === 'cihla');

// ---------- začátek mise ----------
export function zaloz(g, mise) { const pole = nory(g), kde = (i) => `[${C(i)},${R(i)}]`; if (mise.boss || mise.duel || mise.hlavolam) throw new Error('skřítek nesmí být v souboji ani v hlavolamu'); if (pole.length < 2 || pole.length > 4) throw new Error('nory smí být v misi dvě až čtyři'); if (!mise.skritci?.length) throw new Error('nory jsou v misi, ale skřítek žádný');
  if (mise.skritci.length > (mise.vicSkritku ? 3 : NEJVIC_SKRITKU)) throw new Error('skřítci smí být v misi nejvýš dva'); if (pole.length <= mise.skritci.length) throw new Error('aspoň jedna nora musí být na začátku prázdná');
  const kolej = new Set(g.koleje ? g.koleje.flat() : []), sklo = new Set(g.dvojce ? A.poleDvojcete(g) : []), kosti = new Set((g.kostry ?? []).flatMap((k) => k.pole)), voda = new Set([...(g.stavidla ?? []), ...(g.sita ?? [])]);
  for (const i of pole) { if (A.SOUSEDI[i].some((j) => jeNora(g.b[j]))) throw new Error(`nora na ${kde(i)} sousedí s jinou`); const vada = kolej.has(i) || A.naTrati(g, i) ? 'na koleji' : sklo.has(i) ? 've dvojčeti' : kosti.has(i) ? 'na kostře' : voda.has(i) ? 'na stavidle ani sítu' : null; if (vada) throw new Error(`nora na ${kde(i)} nesmí být ${vada}`); }
  g.skritci = mise.skritci.map(([x, y], n) => { const i = at(y, x); if (!(x >= 0 && x < N && y >= 0 && y < N) || !jeNora(g.b[i])) throw new Error(`skřítek ${n + 1}: na [${x},${y}] nora není`); return { n, i, utekl: 0 }; }); if (new Set(g.skritci.map((s) => s.i)).size !== g.skritci.length) throw new Error('v jedné noře smí sedět jen jeden skřítek');
  for (const c of g.cile) if (c.typ === 'skritci' && c.n > g.skritci.length) throw new Error(`cíl skritci ${c.n}, ale skřítků je jen ${g.skritci.length}`); }

// ---------- cesta (S2, S6) ----------
// Nejkratší cesta skálou do nejbližší prázdné nory, první pole je jeho nora a poslední ta, kam doběhne. Při shodě vyhraje nora výš, potom víc vlevo. Null = nemá kam.
export function cesta(g, s, b = g.b, skritci = g.skritci) { const plne = new Set(skritci.map((q) => q.i)), odkud = new Map([[s.i, null]]); for (let vrstva = [s.i]; vrstva.length;) { const dal = []; for (const i of vrstva.sort((p, q) => p - q)) for (const j of A.SOUSEDI[i]) { if (odkud.has(j) || !(jeNora(b[j]) ? !plne.has(j) : probehne(b[j]))) continue; odkud.set(j, i); dal.push(j); } const cil = dal.filter((j) => jeNora(b[j])).sort((p, q) => p - q)[0]; if (cil !== undefined) { const o = []; for (let i = cil; i !== null; i = odkud.get(i)) o.unshift(i); return o; } vrstva = dal; } return null; }
// Co o cestě hráč vidí: { n, od, pole, kam } nebo { n, od, pole: null } = nemá kam. Stopy končí na kraji tmy, za ním je otazník a kam vedou, hra neřekne.
export function stopy(g, b = g.b, skritci = g.skritci) { return (skritci ?? []).map((s) => { const p = cesta(g, s, b, skritci); if (!p) return { n: s.n, od: s.i, pole: null, kam: null }; const k = g.maTmu ? p.findIndex((i) => g.tma.includes(i)) : -1; return k < 0 ? { n: s.n, od: s.i, pole: p, kam: p.at(-1) } : { n: s.n, od: s.i, pole: p.slice(0, k), kam: null, tma: true }; }); }

// ---------- vyplašení a útěk (S3 až S6) ----------
// První spojení hráčova tahu hned vedle obsazené nory. Lavinu, výbuch ani nářadí sem jádro nepustí.
export function spojil(g, sk) { const vedle = new Set(sk.flatMap((s) => [...s.p]).flatMap((i) => A.SOUSEDI[i])), kdo = g.skritci.filter((s) => !s.vyplasen && vedle.has(s.i)); if (!kdo.length) return; g.skritci = g.skritci.map((s) => kdo.includes(s) ? { ...s, vyplasen: true } : s); for (const s of kdo) A.hlas(g, 'skritekSlysi', { n: s.n, z: s.i }); }
// Konec tahu, když je všechno usazené: každý vyplašený jednou uteče, nebo je chycený. První běží ten výš, při shodě ten vlevo.
export function bez(g) { const kdo = g.skritci.filter((s) => s.vyplasen).sort((a, b) => a.i - b.i).map((s) => s.n); if (!kdo.length) return; g.skritci = g.skritci.map(({ vyplasen, ...s }) => s);
  for (const n of kdo) { if (g.stav !== 'hraje') return; const s = g.skritci.find((q) => q.n === n), p = cesta(g, s); if (!p) { chyt(g, s); continue; } g.skritci = g.skritci.map((q) => q.n === n ? { ...q, i: p.at(-1), utekl: q.utekl + 1 } : q); g.stat.uteku = (g.stat.uteku ?? 0) + 1; A.zapis(g, 'skritekBezi', { n, z: p[0], kam: p.at(-1), cesta: p }); } }
function chyt(g, s) { const pred = g.stat.rozbito, druhym = !!cesta(g, s, g.b, [s]), zbyde = g.skritci.filter((q) => q.n !== s.n), pryc = zbyde.length ? [s.i] : nory(g); g.skritci = zbyde; const b = g.b.slice(); for (const i of pryc) b[i] = null; g.b = b;
  g.stat.skritku = (g.stat.skritku ?? 0) + 1; if (!s.utekl) g.stat.skritekHned = (g.stat.skritekHned ?? 0) + 1; g.stat.nejUteku = Math.max(g.stat.nejUteku ?? 0, s.utekl); if (druhym) g.stat.skritekZavren = (g.stat.skritekZavren ?? 0) + 1; /* cestu mu zavřel jen jiný skřítek */
  A.pridejKov(g, PYTEL); A.pokrok(g, 'skritci', 1, s.i); A.zapis(g, 'skritekChycen', { n: s.n, z: s.i, pole: pryc, kolik: PYTEL }); A.ustal(g); A.seber(g); g.stat.nejTah = Math.max(g.stat.nejTah, g.stat.rozbito - pred); g.predTahem = g.stat.rozbito; }

// ---------- náhled ----------
// Co akce udělá, než cokoli spadne: { plasi: [čísla], cesty: stopy po ní, nejiste }. Zahraje ji na zakryté kopii. nejiste = sáhla do tmy a co tam je, hra říct nesmí, stopy pak platí ty dosavadní.
const RUKOU = new Set(['prohozeni', 'postrceni', 'jizda', 'hod', 'balvanLeti', 'balvanNarazil', 'start']);
export function nahled(g, akce) { if (!g.skritci?.length) return null; const k = A.pohled(g); k.slepy = true; k.bezHlidani = true; k.zaznam = []; if (!akce(k)) return null; const plasi = new Set(); let b = null, spojeni = 0, ucinek = false;
  for (const e of k.zaznam) { if (e.typ === 'skritekBezi' || e.typ === 'skritekChycen' || (e.typ === 'pad' && ucinek) || (e.typ === 'spojeni' && ++spojeni > 1)) break; if (e.typ === 'skritekSlysi') plasi.add(e.n); else if (e.typ !== 'pad' && !RUKOU.has(e.typ)) ucinek = true; b = e.b; } if (!b) return null;
  const zakryta = A.pohled(g).b, nejiste = !!g.maTmu && g.tma.some((i) => b[i]?.id !== zakryta[i]?.id || b[i]?.t !== zakryta[i]?.t); return { plasi: [...plasi], cesty: stopy(g, nejiste ? g.b : b), nejiste }; }

// ---------- řez ----------
// Kolik ran nejmíň odřízne skřítka od všech prázdných nor: { ran, pole }. Největší tok sítí, kde pole propustí tolik, kolik vydrží. Infinity = odříznout nejde.
// Uzly: i = vstup do pole, i + SQ = výstup. Mezi poli je propustnost neomezená, uvnitř pole t, nora se rozbít nedá.
export function rez(g, s, b = g.b, cile = null) { const plne = new Set((g.skritci ?? []).map((q) => q.i)), cil = (i) => cile ? cile.includes(i) : jeNora(b[i]) && !plne.has(i), smi = (i) => i !== s.i && (cil(i) || probehne(b[i])), kap = (i) => b[i].t, uvnitr = new Map(), mezi = new Map(), tokU = (i) => uvnitr.get(i) ?? 0, tokM = (i, j) => mezi.get(i * SQ + j) ?? 0; let ran = 0;
  for (;;) { const odkud = new Map([[s.i + SQ, -1]]), rada = [s.i + SQ]; let konec = -1; for (let h = 0; h < rada.length && konec < 0; h++) { const u = rada[h], i = u % SQ; if (u >= SQ) { for (const j of A.SOUSEDI[i]) if (smi(j) && !odkud.has(j)) { odkud.set(j, u); if (cil(j)) { konec = j; break; } rada.push(j); } if (i !== s.i && tokU(i) > 0 && !odkud.has(i)) { odkud.set(i, u); rada.push(i); } } else { if (tokU(i) < kap(i) && !odkud.has(i + SQ)) { odkud.set(i + SQ, u); rada.push(i + SQ); } for (const j of A.SOUSEDI[i]) if (tokM(j, i) > 0 && !odkud.has(j + SQ)) { odkud.set(j + SQ, u); rada.push(j + SQ); } } }
    if (konec < 0) return { ran, pole: vsechna.filter((i) => odkud.has(i) && !odkud.has(i + SQ)) }; let nej = Infinity; const kroky = []; for (let v = konec; odkud.get(v) !== -1; v = odkud.get(v)) kroky.push([odkud.get(v), v]); for (const [u, v] of kroky) { const i = u % SQ, j = v % SQ; if (i === j) nej = Math.min(nej, u < SQ ? kap(i) - tokU(i) : tokU(i)); else if (u < SQ) nej = Math.min(nej, tokM(j, i)); } if (nej === Infinity) return { ran: Infinity, pole: [] };
    for (const [u, v] of kroky) { const i = u % SQ, j = v % SQ; if (i === j) uvnitr.set(i, tokU(i) + (u < SQ ? nej : -nej)); else if (u >= SQ) mezi.set(i * SQ + j, tokM(i, j) + nej); else mezi.set(j * SQ + i, tokM(j, i) - nej); } ran += nej; } }

// ---------- bot ----------
const chce = (g) => g.cile.some((c) => c.typ === 'skritci' && c.ma < c.n), potreba = (g) => { if (chce(g)) return true; const d = A.drzaky(g); return nory(g).some((i) => d.has(i)); };
// Skála, kterou se vyplatí odřezat cestu. Míří na ni power-upy a nápověda.
export const skalaRezu = (g) => !g.skritci?.length || !potreba(g) ? [] : [...new Set(g.skritci.flatMap((s) => rez(g, s).pole))];
export function cena(g) { if (!g.skritci.length) return 0; const w = potreba(g) ? 1 : .25; let v = 0; for (const s of g.skritci) { const { ran } = rez(g, s); v -= w * (12 + 4.5 * Math.min(ran, 10)); if (!ran) v += w * 8; if (s.vyplasen) v += ran ? -w * 2 : w * 14; } return v; }
// Skřítek už nemá kam a u jeho nory leží dva kameny do trojice.
export function chysta(g) { let v = 0; if (!g.skritci.length || !potreba(g)) return 0; for (const s of g.skritci) { if (cesta(g, s)) continue; if (A.SOUSEDI[s.i].some((i) => A.volny(g.b[i]) && A.trojice(i).some((t) => t.every((q) => A.volny(g.b[q])) && ((m) => m[1] >= 0 && (m[0] === m[1] || m[1] === m[2]))(t.map((q) => A.kamen(g.b[q]) ? g.b[q].c : -1).sort())))) v += 5; } return v; }

// ---------- kontrola desky ----------
// Pro továrnu na mise: seznam vad česky, na dobré desce prázdný. vicRan v misi pustí delší řez než čtyři rány (těžká mise smí šest).
export function chyby(g, mise = {}) { const o = [], pole = nory(g), kde = (i) => `[${C(i)},${R(i)}]`, nejvic = mise.vicRan ?? (mise.tezka ? 6 : 4), projde = (i) => !A.pevne(g.b[i]) && !A.odolava(g.b[i]) && !g.b[i]?.vrata;
  for (const [n, i] of pole.entries()) { for (const j of pole.slice(n + 1)) { const { ran } = rez({ skritci: [] }, { i }, g.b, [j]); if (ran > nejvic) o.push(`mezi norami ${kde(i)} a ${kde(j)} se cesta přeruší až ${ran} ranami, smí nejvýš ${nejvic}`); }
    const mista = A.SOUSEDI[i].filter(projde), trojic = new Set(mista.flatMap((m) => A.trojice(m).filter((t) => t.every(projde)).map((t) => t.join()))); if (!mista.length) o.push(`nora ${kde(i)} nemá žádnou volnou ani odkopatelnou stranu`); else if (trojic.size < 2) o.push(`u nory ${kde(i)} nejsou místa na dvě různé trojice`); else if (!mista.some((m) => { for (let r = R(m); r >= 0; r--) if (!projde(at(r, C(m)))) return false; return true; })) o.push(`k noře ${kde(i)} shora nepřitečou kameny`); }
  return o; }
