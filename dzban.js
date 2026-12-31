// Pravidla dvacáté zóny: Křehký džbán. Slovní znění je v docs/navrh/oblast-20.md (D1 až D6). Žádný obraz.
// Soubor nedováží jádro: jeho vnitřek mu předá jadro.mjs přes pripoj(), jinak by se moduly točily v kruhu. Hra i testy volají všechno odsud přes jadro.mjs.
//   mise.dzbany = [[x, y, { druh: 0 až 2 }?], …]  kde džbán začíná (tam je i římsa, na kterou přijde náhradní), nejvýš tři; víc jen s vicDzbanu: true
//   mise.police = [[x, y, šířka], …]              řádek, na který má džbán dojet; je to podklad, kameny i skála na něm ležet smějí
//   Džbán na desce je { k: 'dzban', n, druh, id }: padá jako kámen, barvu nemá, nic ho nezasáhne. S { rozbity: o kolik spadl } zmizí, jakmile se deska usadí.
//   g.dzbany = [{ n, druh, rimsa: pole, stav: 'cesta' | 'ceka' | 'police', bez: kolik tahů po sobě ho nešlo bezpečně snížit, kde? }] · g.police = [{ x, y, w, pole }]
//   Všechno se jen nahrazuje, nikdy nemění na místě, klon stavu je mělký.
import { podPoklopem, rozbal } from './poklop.js';
let A;
export const pripoj = (vnitrek) => { A = vnitrek; };
const N = 9, SQ = 81, R = (i) => (i / N) | 0, C = (i) => i % N, at = (r, c) => r * N + c;
export const jeDzban = (x) => x?.k === 'dzban';
export const NEJVIC_DZBANU = 3, VYDRZI = 1, CEKA_DZBAN = 4;
export const kdeDzban = (g, n) => g.b.findIndex((x) => podPoklopem(x)?.k === 'dzban' && podPoklopem(x).n === n);

// ---------- začátek mise ----------
export function zaloz(g, mise, zabrano) {
  if (mise.boss || mise.duel || mise.hlavolam) throw new Error('džbán nesmí být v souboji ani v hlavolamu'); if (mise.odrazece?.length) throw new Error('džbán a odrážeč v jedné misi být nesmějí'); if (mise.dzbany.length > NEJVIC_DZBANU && !mise.vicDzbanu) throw new Error('džbány smí být v misi nejvýš tři');
  if (!mise.police?.length) throw new Error('džbán potřebuje polici'); g.maDzbany = true; g.police = mise.police.map(([x, y, w]) => { if (![x, y, w].every(Number.isInteger) || x < 0 || y < 1 || y >= N || w < 3 || x + w > N) throw new Error(`police na [${x},${y}] má být široká aspoň tři pole a celá na desce`); return { x, y, w, pole: Array.from({ length: w }, (_, k) => at(y, x + k)) }; });
  g.dzbany = mise.dzbany.map(([x, y, o = {}], n) => { const kde = `džbán ${n + 1} na [${x},${y}]`, i = at(y, x), p = g.b[i]; if (!(x >= 0 && x < N && y >= 0 && y < N) || (p && !A.kamen(p)) || p?.retez || zabrano.has(i)) throw new Error(`${kde} nemá místo`); const druh = o.druh ?? n % 3; if (![0, 1, 2].includes(druh)) throw new Error(`${kde}: druh je 0 až 2`); g.b[i] = { k: 'dzban', n, druh, id: g.dalsiId++ }; zabrano.add(i); if (!podPoliceji(g, i)) throw new Error(`${kde} nemá pod sebou polici`); return { n, druh, rimsa: i, stav: 'cesta', bez: 0 }; });
  const c = g.cile.find((q) => q.typ === 'dzbany'); if (!c) throw new Error('mise s džbánem má mít v cíli džbány'); if (c.n > g.dzbany.length) throw new Error(`cíl dzbany ${c.n}, ale džbánů je jen ${g.dzbany.length}`); }
// Police, ke které džbán z pole i dojede svisle dolů; null = žádná pod ním není.
const podPoliceji = (g, i) => g.police.filter((q) => C(i) >= q.x && C(i) < q.x + q.w && q.y >= R(i)).sort((a, b) => a.y - b.y)[0] ?? null;
export const kPolici = (g, i) => { const q = podPoliceji(g, i); return q ? q.y - R(i) : null; };

// ---------- D1: prohození ----------
// Stranou smí jen do sloupce, pod kterým je police. Nahoru a dolů jako kámen.
export const nesmi = (g, a, b) => [[a, b], [b, a]].some(([z, kam]) => jeDzban(g.b[z]) && C(z) !== C(kam) && !podPoliceji(g, kam));

// ---------- D2 a D4: pád a police ----------
export const polohy = (g) => { const m = new Map(); rozbal(g.b).forEach((x, i) => { if (jeDzban(x)) m.set(x.id, i); }); return m; };
// Po každém pádu: o kolik který džbán klesl. O jedno pole je v pořádku, z větší výšky se rozbije; zmizí, až se usadí celá deska.
export function zmer(g, pred) { for (let i = 0; i < SQ; i++) { const x = g.b[i]; if (!jeDzban(x) || !pred.has(x.id)) continue; const od = pred.get(x.id), o = R(i) - R(od); if (o <= 0) continue; const rozbije = o > VYDRZI; if (rozbije) g.b[i] = { ...x, rozbity: o }; g.stat.dzbanKroku = (g.stat.dzbanKroku ?? 0) + (rozbije ? 0 : 1); A.hlas(g, 'dzbanKrok', { n: x.n, od, z: i, kolik: o, rozbije }); } }
// Usazená deska: rozbité zmizí a celé, které stojí na polici, se počítají. Vrátí, jestli se tím něco uvolnilo.
export function vyrid(g) { let zmena = false; for (let i = 0; i < SQ; i++) { const x = g.b[i]; if (!jeDzban(x)) continue; const police = g.police.findIndex((q) => q.pole.includes(i)); if (!x.rozbity && police < 0) continue; const stav = x.rozbity ? 'ceka' : 'police'; g.b[i] = null; zmena = true; g.dzbany = g.dzbany.map((d) => d.n === x.n ? { ...d, stav, bez: 0, ...(stav === 'police' ? { kde: i } : {}) } : d); if (x.rozbity) { g.stat.dzbanRozbito = (g.stat.dzbanRozbito ?? 0) + 1; A.zapis(g, 'dzbanRozbity', { z: i, n: x.n, druh: x.druh, kolik: x.rozbity }); } else { g.stat.dzbanu = (g.stat.dzbanu ?? 0) + 1; A.pokrok(g, 'dzbany', 1, i); A.zapis(g, 'dzbanPolice', { z: i, n: x.n, druh: x.druh, police }); } } return zmena; }

// ---------- D5: konec tahu ----------
// Za rozbitý přijde nový na místo, kde ten první začínal. Leží-li tam něco jiného než volný kámen, počká.
export function nahrad(g) { for (const d of g.dzbany) { if (d.stav !== 'ceka') continue; const x = g.b[d.rimsa]; if (!A.kamen(x) || A.stoji(x) || x.bublina || x.houba) continue; g.b[d.rimsa] = { k: 'dzban', n: d.n, druh: d.druh, id: g.dalsiId++ }; g.dzbany = g.dzbany.map((q) => q.n === d.n ? { ...q, stav: 'cesta', bez: 0 } : q); A.zapis(g, 'dzbanNovy', { z: d.rimsa, n: d.n, druh: d.druh }); } }

// ---------- náhled ----------
// Co akce udělá s džbány, ještě než přijde lavina: [{ n, od, z, kolik, rozbije, police, pozdeji?, nevi }]. nevi = pod ním je pole ve tmě, kolik klesne, hra říct nesmí.
// Zahraje ji na zakryté kopii, takže platí i s druhou řadou z Maziva a s power-upy, které výbuch zapálí.
const DAL = new Set(['pad', 'dzbanKrok', 'dzbanPolice', 'dzbanRozbity', 'vytrzeni', 'uder', 'cil', 'poklopZaklapl', 'patroPrasklo', 'ventil', 'otevreni', 'sklouznuti', 'vozik']), RUKOU = new Set(['prohozeni', 'postrceni', 'jizda', 'pad', 'dzbanKrok', 'start', 'sane']);
// Věc vychází ven až po lavinách a ty hráč nevidí, takže co se stane po ní, je jen odhad: pozdeji = { kolik, rozbije }.
export function prvniKroky(zaznam) { const o = new Map(); let ucinek = false, padlo = false, vec = false; for (const e of zaznam) { if (e.typ === 'pad' && ucinek) padlo = true; else if (!RUKOU.has(e.typ) && !padlo) ucinek = true; if (padlo && !DAL.has(e.typ)) break; if (e.typ === 'vytrzeni') vec = true; if (e.typ === 'dzbanKrok') { const q = o.get(e.n) ?? { n: e.n, od: e.od, z: e.od, kolik: 0, rozbije: false, police: false }; o.set(e.n, vec ? { ...q, pozdeji: { kolik: (q.pozdeji?.kolik ?? 0) + e.kolik, rozbije: !!q.pozdeji?.rozbije || e.rozbije } } : { ...q, z: e.z, kolik: q.kolik + e.kolik, rozbije: q.rozbije || e.rozbije }); } if (e.typ === 'dzbanPolice' && !vec) { const q = o.get(e.n) ?? { n: e.n, od: e.z, z: e.z, kolik: 0, rozbije: false }; o.set(e.n, { ...q, police: true }); } } return [...o.values()]; }
export function nahled(g, akce) { if (!g.maDzbany || !g.dzbany.some((d) => d.stav === 'cesta')) return []; const k = A.pohled(g); k.slepy = true; k.bezHlidani = true; k.zaznam = []; if (!akce(k)) return []; return prvniKroky(k.zaznam).map((q) => ({ ...q, nevi: !!g.maTmu && g.tma.some((i) => C(i) === C(q.od) && R(i) > R(q.od)) })); }

// ---------- pojistka ----------
// Jde džbán příštím tahem bezpečně snížit? Zkouší jen tahy, které se dotknou jeho sloupce pod ním, a power-upy.
export function jdeSnizit(g, n) { const z = kdeDzban(g, n); if (z < 0) return true; if (!jeDzban(g.b[z])) return false; const krok = (f) => nahled(g, f).find((q) => q.n === n), dobre = (f) => { const q = krok(f); return !!q && (q.kolik > 0 ? !q.rozbije : q.pozdeji?.rozbije === false); }, pod = (i) => C(i) === C(z) && R(i) > R(z);
  for (const [a, b] of A.tahyNaDesce(g, true)) { if (A.moc(g.b[a]) && A.moc(g.b[b])) continue; const k = A.poPohybu(g, a, b); if (!k) continue; const kam = a === z ? b : b === z ? a : z, hne = kam !== z || A.S(k).some((s) => [...s.p].some((i) => C(i) === C(kam) && R(i) > R(kam))); if (!hne) continue; const f = (h) => A.prohod(h, a, b); if (R(kam) > R(z) ? !krok(f)?.rozbije : dobre(f)) return true; }
  return g.b.some((x, i) => A.moc(x) && A.jdePouzit(g, i) && ([...Array(SQ).keys()].some(pod)) && dobre((h) => A.odpal(h, i))); }
// Čtyři tahy po sobě nešel bezpečně snížit: kameny kolem jeho cesty se zamíchají, až takový tah vznikne. Každý džbán se počítá zvlášť.
export function hlidej(g) { if (g.bezHlidani) return; for (const { n } of g.dzbany) { const d = g.dzbany.find((q) => q.n === n); if (d.stav !== 'cesta' || g.stav !== 'hraje') continue; const bez = jdeSnizit(g, n) ? 0 : d.bez + 1, zapisBez = (m) => { g.dzbany = g.dzbany.map((q) => q.n === n ? { ...q, bez: m } : q); }; if (bez !== d.bez) zapisBez(bez); if (bez < CEKA_DZBAN) continue; const z = kdeDzban(g, n), zbyva = kPolici(g, z) ?? 3, kde = new Set([...Array(SQ).keys()].filter((i) => Math.abs(C(i) - C(z)) <= 2 && R(i) >= R(z) - 1 && R(i) <= R(z) + zbyva + 1)); if (A.promichej(g, kde, 'zamichani', () => jdeSnizit(g, n))) { g.stat.dzbanZamichano = (g.stat.dzbanZamichano ?? 0) + 1; zapisBez(0); } } }

// ---------- bot ----------
const VAHA_CESTY = 8;
export function cena(g) { const c = g.cile.find((q) => q.typ === 'dzbany'), chybi = Math.max(0, (c?.n ?? 0) - (c?.ma ?? 0)), cesty = g.dzbany.filter((d) => d.stav !== 'police').map((d) => { const z = d.stav === 'cesta' ? kdeDzban(g, d.n) : d.rimsa; return (kPolici(g, z) ?? 6) + (d.stav === 'ceka' ? 1.5 : 0); }).sort((a, b) => a - b); return -cesty.reduce((s, q, k) => s + q * (k < chybi ? VAHA_CESTY : 1), 0); }
// Hotové ležaté spojení hned pod džbánem: dva kameny v řadě a na třetí je místo. Stojaté by ho rozbilo.
export function chysta(g) { let s = 0; for (const d of g.dzbany) { if (d.stav !== 'cesta') continue; const z = kdeDzban(g, d.n); if (z < 0 || !jeDzban(g.b[z])) continue; for (let r = R(z) + 1; r < Math.min(N, R(z) + 4); r++) { const i = at(r, C(z)); if (!A.volny(g.b[i])) break; if (A.trojice(i).some((t) => R(t[0]) === R(t[2]) && t.every((q) => A.volny(g.b[q])) && ((m) => m[1] >= 0 && (m[0] === m[1] || m[1] === m[2]))(t.map((q) => A.kamen(g.b[q]) ? g.b[q].c : -1).sort()))) { s += 2.5; break; } } } return s; }

// ---------- kontrola desky ----------
// Pro továrnu na mise: seznam vad česky, na dobré desce prázdný.
export function chyby(g, mise = {}) { const o = [], b = rozbal(g.b), sloupce = g.dzbany.map((d) => C(d.rimsa)).sort((a, q) => a - q); let kroku = 0; for (const d of g.dzbany) { const z = d.rimsa, kde = `džbán ${d.n + 1}`, cesta = kPolici(g, z); kroku += cesta; if (!mise.vicDzbanu && (C(z) < 2 || C(z) > N - 3)) o.push(`${kde}: má stát aspoň dva sloupce od kraje`); if (cesta < 2 || cesta > 4) o.push(`${kde}: cesta měří ${cesta}, má mít dvě až čtyři pole`);
    for (let r = R(z) - 1; r >= 0; r--) if (b[at(r, C(z))]?.k === 's') { o.push(`${kde}: římsa leží pod skálou, náhradní džbán by se nedočkal kamene`); break; } for (let r = R(z) + 1; r <= R(z) + cesta; r++) { const i = at(r, C(z)); if (b[i]?.k === 'v') continue; /* plochá věc je krok sama o sobě */ if (!b[i] && !(g.poklopy ?? []).some((p) => !p.hotov && C(i) >= p.ram[0] && C(i) < p.ram[0] + p.ram[2])) { o.push(`${kde}: pod ním je dutina na [${C(i)},${r}]`); break; } if (![-2, -1, 0].some((k) => [0, 1, 2].every((q) => { const c = C(z) + k + q; return c >= 0 && c < N && !A.pevne(b[at(r, c)]); }))) o.push(`${kde}: v řadě ${r} se pod něj nevejde ležatá trojice`); } }
  for (let k = 0; k + 2 < sloupce.length; k++) if (sloupce[k + 2] - sloupce[k] === 2) o.push('vedle sebe stojí víc než dva džbány'); if (!mise.vicDzbanu && kroku > 6) o.push(`džbány mají dohromady ${kroku} kroků, smí nejvýš šest`); return o; }
