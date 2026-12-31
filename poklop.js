// Pravidla dvacáté zóny: Kamenný poklop. Slovní znění je v docs/navrh/oblast-20.md (P1 až P8). Žádný obraz.
// Soubor nic nedováží: vnitřek jádra mu předá jadro.mjs přes pripoj(), jinak by se moduly točily v kruhu. Hra i testy volají všechno odsud přes jadro.mjs.
//   mise.poklopy = [{ x, y, w, h, ram: [x, y, w, h], vyklenek: [x, y]? }]  levé horní rohy; poklop 2 × 2, 3 × 2 nebo 3 × 3, nejvýš dva
//   g.poklopy = [{ n, x, y, w, h, ram, vyklenek: [x, y] | null, ceka, hotov? }]  hotov = zaklapl do výklenku a je z něj podlaha
//   Pole pod poklopem je { k: 'poklop', n, pod }. pod = co na něm leží doopravdy, nebo null. Všechno ostatní v jádře tak vidí pevný kus a nic pod ním samo nepohne, nespojí ani nezasáhne.
//   g.strkani = { pole, spoje, moci, bylo }, dokud smí tenhle tah poklopem hnout; jinak null
//   Všechno se jen nahrazuje, nikdy nemění na místě, klon stavu je mělký.
let A;
export const pripoj = (vnitrek) => { A = vnitrek; };
const N = 9, SQ = 81, R = (i) => (i / N) | 0, C = (i) => i % N, at = (r, c) => r * N + c, skala = (x) => x?.k === 's';
export const jePoklop = (x) => x?.k === 'poklop', podPoklopem = (x) => jePoklop(x) ? x.pod : x;
export const NEJVIC_POKLOPU = 2, CEKA_POKLOP = 3; const ROZMERY = ['2x2', '3x2', '3x3'];
export const poleObdelniku = (x, y, w, h) => Array.from({ length: w * h }, (_, k) => at(y + Math.floor(k / w), x + k % w)), polePoklopu = (p) => poleObdelniku(p.x, p.y, p.w, p.h);
export const ziveP = (g) => (g.poklopy ?? []).filter((p) => !p.hotov);
// Deska bez poklopů: pro obraz a pro otázku, kudy se dá časem dostat.
export const rozbal = (b) => b.some(jePoklop) ? b.map(podPoklopem) : b;
const prikryj = (b, p) => { for (const i of polePoklopu(p)) b[i] = { k: 'poklop', n: p.n, pod: b[i] ?? null }; }, odkryj = (b, p) => { for (const i of polePoklopu(p)) b[i] = podPoklopem(b[i]); };

// ---------- začátek mise ----------
// Co do rámu nesmí, protože je to větší než jedno pole nebo se to samo hýbe (P5): vrátí důvod, nebo null.
const NE_V_RAMU = new Set(['velkaDruza', 'krapnik', 'puklina', 'vypust', 'skoba', 'kvadr', 'znelec', 'kelimek', 'forma', 'pec', 'patro', 'hvezda', 'ruze', 'nora']);
function vadiVRamu(g, i) { const x = g.b[i]; if (!x) return null; if (x.k === 'v') return g.veci[x.i].ujede || g.veci[x.i].sklad ? 'vozík ani sklad' : null; if (A.pevne(x)) return 'nic, co se hýbe nebo stojí'; if (x.vrata) return 'vrata ani propadliště'; if (x.skupina !== undefined) return 'dlouhý řetěz'; return NE_V_RAMU.has(x.prekazka) ? `překážka ${x.prekazka}` : null; }
const vDesce = (x, y, w, h) => [x, y, w, h].every(Number.isInteger) && x >= 0 && y >= 0 && w > 0 && h > 0 && x + w <= N && y + h <= N, uvnitr = (p, x, y) => x >= p.ram[0] && y >= p.ram[1] && x + p.w <= p.ram[0] + p.ram[2] && y + p.h <= p.ram[1] + p.ram[3];
export function zaloz(g, mise) {
  if (mise.boss || mise.duel || mise.hlavolam) throw new Error('kamenný poklop nesmí být v souboji ani v hlavolamu'); if (mise.poklopy.length > NEJVIC_POKLOPU) throw new Error('poklopy smí být v misi nejvýš dva');
  g.maPoklopy = true; g.strkani = null; g.poklopy = mise.poklopy.map((o, n) => { const kde = `poklop ${n + 1}`, p = { n, x: o.x, y: o.y, w: o.w, h: o.h, ram: o.ram, vyklenek: o.vyklenek ?? null, ceka: 0 };
    if (!ROZMERY.includes(`${p.w}x${p.h}`)) throw new Error(`${kde}: měří 2 × 2, 3 × 2 nebo 3 × 3 pole`); if (!Array.isArray(p.ram) || p.ram.length !== 4 || !vDesce(...p.ram)) throw new Error(`${kde}: rám se zapisuje [x, y, šířka, výška] a musí se vejít na desku`);
    if (!vDesce(p.x, p.y, p.w, p.h) || !uvnitr(p, p.x, p.y)) throw new Error(`${kde}: neleží celý ve svém rámu`); if (p.ram[2] === p.w && p.ram[3] === p.h) throw new Error(`${kde}: v rámu se nemá kam hnout`);
    if (p.vyklenek && (!p.vyklenek.every(Number.isInteger) || !uvnitr(p, ...p.vyklenek))) throw new Error(`${kde}: výklenek neleží celý v rámu`); if (p.vyklenek && p.vyklenek[0] === p.x && p.vyklenek[1] === p.y) throw new Error(`${kde}: leží ve výklenku už na začátku`);
    return p; });
  const vzato = new Set(), koleje = new Set(g.koleje ? A.poleKoleji(g) : []), sklo = new Set(g.dvojce ? A.poleDvojcete(g) : []), kosti = new Set((g.kostry ?? []).flatMap((k) => k.pole)), nahon = new Set([...(g.stavidla ?? []), ...(g.sita ?? [])]);
  for (const p of g.poklopy) for (const i of poleObdelniku(...p.ram)) { const kde = `poklop ${p.n + 1}: v rámu na [${C(i)},${R(i)}]`; if (vzato.has(i)) throw new Error('rámy poklopů se nesmějí překrývat'); vzato.add(i); const vada = vadiVRamu(g, i) ?? (koleje.has(i) || A.naTrati(g, i) ? 'kolej ani trať' : sklo.has(i) ? 'dvojče' : kosti.has(i) ? 'kostra' : nahon.has(i) ? 'stavidlo ani síto' : null); if (vada) throw new Error(`${kde} nesmí ležet ${vada}`); }
  const s = g.poklopy.filter((p) => p.vyklenek).length; for (const c of g.cile) if (c.typ === 'poklopy' && c.n > s) throw new Error(`cíl poklopy ${c.n}, ale výklenků je jen ${s}`); }
// Kopie desky, jaká bude s poklopy: podle ní se na začátku počítá, jestli má hráč dost tahů.
export const sPoklopy = (g) => { const b = g.b.slice(); for (const p of g.poklopy) prikryj(b, p); return { ...g, b }; };
export function poloz(g) { for (const p of g.poklopy) prikryj(g.b, p); }

// ---------- strčení (P3, P4, P7) ----------
export function zacatekTahu(g) { g.strkani = { pole: [], spoje: [], moci: false, bylo: false }; }
// Spojení po hráčově tahu. Spojení z laviny sem jádro nepustí.
export function spojil(g, sk) { const s = g.strkani, spoje = sk.map((q) => [...q.p]); g.strkani = { ...s, bylo: true, pole: [...s.pole, ...spoje.flat()], spoje: [...s.spoje, ...spoje] }; }
// Zásah power-upu, který hráč odpálil, i těch, které zapálil cestou. Pod hladinou poklopem hne jen spojení.
export function zasahl(g, pole) { if (!A.strci(g.zdroj)) return; const s = g.strkani, sucha = pole.filter((i) => !jePoklop(g.b[i]) && !A.mokre(g, i)); g.strkani = { ...s, bylo: true, moci: true, pole: [...s.pole, ...sucha] }; }
// Kolik dotčených polí leží těsně u které hrany: [nad, pod, vlevo, vpravo]. Přes roh se nepočítá, každé pole jednou.
const uHran = (p, pole) => { const o = [0, 0, 0, 0]; for (const i of new Set(pole)) { const r = R(i), c = C(i), vSirce = c >= p.x && c < p.x + p.w, vVysce = r >= p.y && r < p.y + p.h; if (vSirce && r === p.y - 1) o[0]++; else if (vSirce && r === p.y + p.h) o[1]++; else if (vVysce && c === p.x - 1) o[2]++; else if (vVysce && c === p.x + p.w) o[3]++; } return o; };
const KAM = [[0, 1], [0, -1], [1, 0], [-1, 0]]; // dotyk shora strčí dolů, zleva doprava
// Kam poklop odjede, když se tah dotkl těchhle polí: [x, y]. Null = nikdo se ho nedotkl, dvě strany mají stejně, nebo mu brání rám.
export function kamOdjede(p, pole) { const o = uHran(p, pole), max = Math.max(...o); if (!max || o.filter((n) => n === max).length > 1) return null; const [a, b] = KAM[o.indexOf(max)]; return uvnitr(p, p.x + a, p.y + b) ? [p.x + a, p.y + b] : null; }
function posun(g, p, [x, y], info = {}) { const b = g.b.slice(), nove = { ...p, x, y, ceka: 0 }; odkryj(b, p); prikryj(b, nove); g.b = b; g.poklopy = g.poklopy.map((q) => q.n === p.n ? nove : q); A.zapis(g, 'poklop', { poklop: p.n, od: [p.x, p.y], kam: [x, y], pole: polePoklopu(nove), z: at(y, x), ...info }); }
// Odjede hned po ránách, ještě než něco spadne. Víckrát v jednom tahu ne.
export function odjed(g) { const s = g.strkani; if (!s?.bylo) return; g.strkani = null; const jeli = []; for (const p of ziveP(g)) { const kam = kamOdjede(p, s.pole); if (!kam) { if (uHran(p, s.pole).some((n) => n)) A.hlas(g, 'poklopStoji', { poklop: p.n, z: at(p.y, p.x) }); continue; } posun(g, p, kam); jeli.push(p); }
  if (!jeli.length) return; g.stat.strceno = (g.stat.strceno ?? 0) + jeli.length; if (s.moci) g.stat.poklopSilou = (g.stat.poklopSilou ?? 0) + 1; g.stat.nejPoklopu = Math.max(g.stat.nejPoklopu ?? 0, ...s.spoje.map((q) => jeli.filter((p) => uHran(p, q).some((n) => n)).length)); }
// Poklop přesně na svém obrysu, když se všechno usadilo: zaklapne do podlahy a co bylo pod ním, zůstane, jak je. Vrátí, jestli něco zaklaplo.
export function zaklapni(g) { const kdo = ziveP(g).filter((p) => p.vyklenek && p.x === p.vyklenek[0] && p.y === p.vyklenek[1]); if (!kdo.length) return false; for (const p of kdo) { const b = g.b.slice(); odkryj(b, p); g.b = b; g.poklopy = g.poklopy.map((q) => q.n === p.n ? { ...q, hotov: true } : q); g.stat.poklopu = (g.stat.poklopu ?? 0) + 1; A.pokrok(g, 'poklopy', 1, at(p.y, p.x)); A.zapis(g, 'poklopZaklapl', { poklop: p.n, z: at(p.y, p.x), pole: polePoklopu(p) }); } return true; }

// ---------- náhled a pojistka ----------
// Co akce s poklopy udělá: [{ poklop, od, kam, pole }]. Zahraje ji na zakryté kopii, takže platí i s řetězem power-upů a nic neprozradí. Po prvním pádu už rozhodují kameny, které vidět nejsou; jen Tavicí jádro spojuje až po něm.
export function nahled(g, akce) { if (!g.poklopy || !ziveP(g).length) return []; const k = A.pohled(g); k.slepy = true; k.bezHlidani = true; k.zaznam = []; if (!akce(k)) return []; const o = []; let jadro = false; for (const e of k.zaznam) { if (e.typ === 'jadro') jadro = true; if (e.typ === 'pad' && !jadro) break; if (e.typ === 'spojeni' && e.vlna > 1) break; if (e.typ === 'poklop') o.push({ poklop: e.poklop, od: e.od, kam: e.kam, pole: e.pole }); } return o; }
// Jde poklopem v příštím tahu hnout? Nejdřív výměnou, to je levné, potom power-upem na kopii.
export function jdeStrcit(g, p) { for (const [a, b] of A.tahyNaDesce(g, true)) { if (A.moc(g.b[a]) && A.moc(g.b[b])) continue; const k = A.poPohybu(g, a, b); if (k && kamOdjede(p, A.S(k).flatMap((s) => [...s.p]))) return true; } return g.b.some((x, i) => A.moc(x) && A.jdePouzit(g, i) && nahled(g, (k) => A.odpal(k, i)).some((e) => e.poklop === p.n)); }
// Kam popojede sám: o pole k výklenku, bez něj doprostřed rámu. Napřed tam, kde zbývá víc.
export function kamSam(p) { const [cx, cy] = p.vyklenek ?? [p.ram[0] + ((p.ram[2] - p.w) >> 1), p.ram[1] + ((p.ram[3] - p.h) >> 1)], a = cx - p.x, b = cy - p.y; return !a && !b ? null : Math.abs(a) >= Math.abs(b) ? [p.x + Math.sign(a), p.y] : [p.x, p.y + Math.sign(b)]; }
// Tři tahy po sobě s ním nešlo hnout, tak na konci třetího popojede sám (stejně jako páka drezíny).
export function hlidej(g) { if (g.bezHlidani) return; for (const { n } of ziveP(g)) { const p = g.poklopy.find((q) => q.n === n); if (p.hotov || g.stav !== 'hraje') continue; const kam = kamSam(p), ceka = !kam || jdeStrcit(g, p) ? 0 : p.ceka + 1; if (ceka < CEKA_POKLOP) { if (ceka !== p.ceka) g.poklopy = g.poklopy.map((q) => q.n === n ? { ...q, ceka } : q); continue; } g.stat.poklopSam = (g.stat.poklopSam ?? 0) + 1; g.ceka = true; posun(g, p, kam, { sam: true }); A.ustal(g); g.ceka = false; A.seber(g); g.predTahem = g.stat.rozbito; } }

// ---------- bot ----------
const chce = (g) => g.cile.some((c) => c.typ === 'poklopy' && c.ma < c.n), dal = (p) => p.vyklenek ? Math.abs(p.vyklenek[0] - p.x) + Math.abs(p.vyklenek[1] - p.y) : 0;
// Co pod poklopem hráč potřebuje: pole věcí, které jsou ještě ve skále, a překážky z cílů.
const potrebna = (g, x) => !!x && (x.k === 'v' || (!!x.prekazka && g.cile.some((c) => c.ma < c.n)));
export function cena(g) { let s = 0; const c = chce(g); for (const p of ziveP(g)) { if (c && p.vyklenek) s -= 9 * dal(p); for (const i of polePoklopu(p)) { const x = g.b[i].pod; s -= potrebna(g, x) ? 5 : skala(x) ? .6 : .3; } } return s; }
// U hrany, od které má poklop odjet k výklenku, už leží dva kameny do trojice a na třetí je místo.
export function chysta(g) { let s = 0; for (const p of ziveP(g)) { if (!p.vyklenek || !chce(g)) continue; const a = p.vyklenek[0] - p.x, b = p.vyklenek[1] - p.y, u = []; if (a) for (let r = 0; r < p.h; r++) u.push([p.y + r, a > 0 ? p.x - 1 : p.x + p.w]); if (b) for (let c = 0; c < p.w; c++) u.push([b > 0 ? p.y - 1 : p.y + p.h, p.x + c]); let je = false; for (const [r, c] of u) { if (r < 0 || c < 0 || r >= N || c >= N) continue; for (const t of A.trojice(at(r, c))) { if (!t.every((q) => A.volny(g.b[q]))) continue; const m = t.map((q) => A.kamen(g.b[q]) ? g.b[q].c : -1).sort(); if (m[1] >= 0 && (m[0] === m[1] || m[1] === m[2])) je = true; } } if (je) s += 4; } return s; }

// ---------- kontrola desky ----------
// Pro továrnu na mise: seznam vad česky, na dobré desce prázdný. Projde všechny polohy, kam se poklop v rámu dostane.
export function chyby(g) { const o = []; for (const p of g.poklopy ?? []) { const kde = `poklop ${p.n + 1}`, [rx, ry, rw, rh] = p.ram; if (p.vyklenek && p.vyklenek[1] < p.y) o.push(`${kde}: výklenek leží výš než začátek`); if (p.vyklenek && (dal(p) < 2 || dal(p) > 4)) o.push(`${kde}: cesta k výklenku měří ${dal(p)}, má mít dvě až čtyři pole`);
    if (!p.vyklenek) { const polohy = []; for (let y = ry; y + p.h <= ry + rh; y++) for (let x = rx; x + p.w <= rx + rw; x++) polohy.push(new Set(poleObdelniku(x, y, p.w, p.h))); for (const i of poleObdelniku(...p.ram)) if (potrebna(g, podPoklopem(g.b[i])) && polohy.every((q) => q.has(i))) o.push(`${kde}: pole [${C(i)},${R(i)}] nejde odkrýt z žádné polohy`); }
    const smery = p.vyklenek ? [p.vyklenek[0] > p.x ? 2 : p.vyklenek[0] < p.x ? 3 : -1, p.vyklenek[1] > p.y ? 0 : p.vyklenek[1] < p.y ? 1 : -1].filter((q) => q >= 0) : [], vedle = [(k) => [p.x + k, p.y - 1], (k) => [p.x + k, p.y + p.h], (k) => [p.x - 1, p.y + k], (k) => [p.x + p.w, p.y + k]];
    for (const q of smery) { const delka = q < 2 ? p.w : p.h; let mist = 0; for (let k = 0; k < delka; k++) { const [x, y] = vedle[q](k); if (x >= 0 && y >= 0 && x < N && y < N && !A.pevne(podPoklopem(g.b[at(y, x)]))) mist++; } if (!mist) o.push(`${kde}: strana, ze které se má strkat, je zavřená nebo mimo desku`); } } return o; }
