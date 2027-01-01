// Propadni se: souboj strážců zón 16 až 20 (docs/navrh/souboj-propadni.md). Jen pravidla, bez obrazu.
// Není to deska 9 × 9, proto má šachta vlastní malé jádro s vlastními rozměry. Z jadro.mjs bere jen to, co nezávisí na velikosti desky: které spojení dá který power-up a kterým směrem se vrták postaví.
// Stav je obyčejný objekt bez funkcí, takže jde uložit jako JSON. Všechna náhoda jde z g.semeno, takže stejné tahy dopadnou vždycky stejně.
//
// Základ: hráč spojí kameny pod bagrem a bagr spadne. Potom sjede strážce a rozdrtí řady, kterými projde.
// Šachta je celá daná od začátku a nic do ní nepřibývá. Nad sebou má hráč jen to, co strážce ještě nerozdrtil.
import { druhPowerupu, smerSpojeni } from './jadro.js'; import { TIHA, padBagru, popraskane, prorazi } from './padbagru.js'; export { TIHA, popraskane, otevrene, novaBarva, poleSchopnosti, svetlaPo }; import { SCHOPNOSTI, naplanuj, novaBarva, otevrene, poleSchopnosti, prvniNad, svetlaPo, unikl, zaklad } from './strazcisachty.js';

export const S = 7, VIDET = 13, NAD = 4; // sloupců · kolik řad je na obrazovce · kolik z nich je nad bagrem
export const NARADI = ['krumpac', 'bomba', 'dynamit'];
export const R = (i) => (i / S) | 0, C = (i) => i % S, at = (r, c) => r * S + c;
const kamen = (x) => x?.k === 'g', skala = (x) => x?.k === 's', strop = (x) => x?.k === 't', moc = (x) => x?.k === 'p', hybe = (x) => kamen(x) || moc(x);
const jeV = (g, r, c) => r >= 0 && c >= 0 && r < g.rad && c < S;
const nah = (g, n) => { let t = g.semeno = g.semeno + 0x6D2B79F5 | 0; t = Math.imul(t ^ t >>> 15, 1 | t); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) % n; };
export const klon = (g) => ({ ...g, b: g.b.slice(), bagr: { ...g.bagr }, naradi: { ...g.naradi }, stat: { ...g.stat, vyrobeno: { ...g.stat.vyrobeno } }, znal: g.znal.slice(), zaznam: null });
const zapis = (g, typ, o = {}) => { if (g.zaznam) g.zaznam.push({ typ, ...o, b: g.b.slice(), bagr: { ...g.bagr }, cepel: g.cepel }); }; // jen pro obraz

// ---------- co je vidět ----------
export const okno = (g) => Math.max(0, Math.min(g.bagr.r - NAD, g.rad + 1 - VIDET)); // první viditelná řada; obraz jede s bagrem a u dna se zastaví tak, že poslední řada obrazovky patří štole
export const hratelne = (g, i) => { const o = okno(g), r = R(i); return r >= o && r < o + VIDET && r > g.cepel; };
export const jdeSkok = (g) => !!g.plan; // po příštím tahu použije ohlášenou schopnost
export const krok = (g) => { const o = g.def.svetla ? svetlaPo(g) ? 0 : g.def.krok : g.stojiDal ? 0 : g.plan ? SCHOPNOSTI[g.plan].sjede(g) : zaklad(g); return o && o + g.navic; }; // o kolik řad strážce sjede po příštím tahu
// Strážce po hráčově tahu sjede přesně o ohlášený krok, ať bagr spadl jakkoli hluboko. Náskok z velkého propadu hráči zůstane.
export const dosahne = (g) => Math.min(g.rad - 1, g.cepel + krok(g)); // čára: poslední řada, kterou po příštím tahu rozdrtí
export const naskok = (g) => g.bagr.r - g.cepel - 1; // kolik řad je mezi čepelí a bagrem

// Strážce s vlastním rytmem: za kolik tahů spadne a kam až. null = sjíždí po každém tahu.
export function lhuta(g) { const R2 = g.def.rytmus; if (!R2) return null; for (let k = 0; k < R2.length; k++) if (R2[(g.odSkoku + k) % R2.length] === 'pad') return { za: k + 1, kam: Math.min(g.rad - 1, g.cepel + g.def.pad + g.navic), pad: g.def.pad + g.navic }; return null; }
export const sila = (g) => (g.def.rytmus ? g.def.pad : g.def.krok) + g.navic; 

// ---------- spojení ----------
// Stejné zásady jako na běžné desce: tři v řadě nebo ve sloupci a čtverec 2 × 2. Vrací skupiny ve tvaru, který čte druhPowerupu.
export function shluky(g, od = 0, po = g.rad) {
  const { b } = g, barva = (r, c) => jeV(g, r, c) && r >= od && r < po && kamen(b[at(r, c)]) ? b[at(r, c)].c : -1, casti = [], out = [];
  for (let r = od; r < po; r++) for (let c = 0; c < S; c++) {
    const k = barva(r, c); if (k < 0) continue; let n;
    if (barva(r, c - 1) !== k) { for (n = 1; barva(r, c + n) === k; n++); if (n >= 3) casti.push({ k, typ: 'v', p: Array.from({ length: n }, (_, x) => at(r, c + x)) }); }
    if (barva(r - 1, c) !== k) { for (n = 1; barva(r + n, c) === k; n++); if (n >= 3) casti.push({ k, typ: 's', p: Array.from({ length: n }, (_, x) => at(r + x, c)) }); }
    if (barva(r, c + 1) === k && barva(r + 1, c) === k && barva(r + 1, c + 1) === k) casti.push({ k, typ: 'c', p: [at(r, c), at(r, c + 1), at(r + 1, c), at(r + 1, c + 1)] });
  }
  for (const x of casti) {
    const m = { k: x.k, p: new Set(x.p), casti: [x] };
    for (const o of out.filter((o) => x.p.some((i) => o.p.has(i)))) { o.p.forEach((i) => m.p.add(i)); m.casti.push(...o.casti); out.splice(out.indexOf(o), 1); }
    out.push(m);
  }
  return out;
}
// Je kámen na poli i součástí hotového spojení? Totéž co shluky, ale jen kolem jednoho pole, protože se na to ptá každá výměna.
function spojeny(g, i) {
  const r = R(i), c = C(i), k = g.b[i].c, je = (a, b) => jeV(g, a, b) && kamen(g.b[at(a, b)]) && g.b[at(a, b)].c === k, rada = (a, b) => { let n = 0; while (je(r + a * (n + 1), c + b * (n + 1))) n++; return n; };
  if (rada(0, 1) + rada(0, -1) >= 2 || rada(1, 0) + rada(-1, 0) >= 2) return true;
  return [-1, 1].some((a) => je(r + a, c) && [-1, 1].some((b) => je(r, c + b) && je(r + a, c + b)));
}
export function jdeProhodit(g, a, b) {
  if (Math.abs(R(a) - R(b)) + Math.abs(C(a) - C(b)) !== 1 || !hratelne(g, a) || !hratelne(g, b) || !hybe(g.b[a]) || !hybe(g.b[b])) return false;
  if (moc(g.b[a]) || moc(g.b[b])) return true;
  if (g.b[a].c === g.b[b].c) return false;
  const p = g.b[a], q = g.b[b]; g.b[a] = q; g.b[b] = p; const o = spojeny(g, a) || spojeny(g, b); g.b[a] = p; g.b[b] = q; return o;
}
// všechno, co jde na obrazovce zahrát: výměny a ťuknutí na power-up
export function tahy(g) {
  const o = [], od = okno(g);
  for (let r = od; r < Math.min(g.rad, od + VIDET); r++) for (let c = 0; c < S; c++) {
    const i = at(r, c); if (moc(g.b[i]) && hratelne(g, i)) o.push({ i });
    if (c + 1 < S && jdeProhodit(g, i, i + 1)) o.push({ a: i, b: i + 1 });
    if (r + 1 < g.rad && jdeProhodit(g, i, i + S)) o.push({ a: i, b: i + S });
  }
  return o;
}

// ---------- co spadne ----------
// Jak padá bagr a co cestou prorazí, je celé v padbagru.mjs.
// Kameny a power-upy padají jen rovně dolů. Tvrdá skála a strop jeskyně se nehnou a drží, co je na nich; bagr taky.
function kamenyDolu(g) {
  let hnul = false;
  for (let c = 0; c < S; c++) for (let r = g.rad - 1, dno = r; r >= 0; r--) {
    const i = at(r, c), x = g.b[i]; if (!x) continue;
    if (!hybe(x)) { dno = r - 1; continue; }
    if (r !== dno) { g.b[at(dno, c)] = x; g.b[i] = null; hnul = true; }
    dno--;
  }
  if (hnul) zapis(g, 'kameny'); return hnul;
}
export function usad(g) { while (padBagru(g, zapis) | kamenyDolu(g) || prorazi(g, zapis)); }

// ---------- výbuchy ----------
// Která pole zasáhne power-up x na místě i. barva: s jakým kamenem se prohodil sonar.
export function zasah(g, i, x, barva = null) {
  const r = R(i), c = C(i), o = [i], d = (a, b) => { if (jeV(g, a, b)) o.push(at(a, b)); };
  if (x.t === 'vrtak') { if (x.smer === 's') for (let n = okno(g); n < okno(g) + VIDET; n++) d(n, c); else for (let n = 0; n < S; n++) d(r, n); } // celý sloupec na obrazovce, nebo celá řada
  if (x.t === 'naloz') for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) d(r + a, c + b);
  if (x.t === 'kanarek') { d(r - 1, c); d(r + 1, c); d(r, c - 1); d(r, c + 1); d(g.bagr.r + 1, g.bagr.c); } // a ještě doletí vyklovat, co je pod bagrem
  if (x.t === 'sonar') {
    const videt = []; for (let j = at(okno(g), 0); j < at(Math.min(g.rad, okno(g) + VIDET), 0); j++) if (kamen(g.b[j]) && hratelne(g, j)) videt.push(j);
    // barva kamene, se kterým se prohodil; po ťuknutí ta, které je nejvíc ve sloupci pod bagrem, takže bagr spadne; co je až pod stropem nebo skálou, mu nepomůže
    const sloup = new Set(); for (let n = g.bagr.r + 1; jeV(g, n, g.bagr.c) && !skala(g.b[at(n, g.bagr.c)]) && !strop(g.b[at(n, g.bagr.c)]); n++) sloup.add(at(n, g.bagr.c));
    const pod = (k) => videt.filter((j) => g.b[j].c === k && sloup.has(j)).length, vse = (k) => videt.filter((j) => g.b[j].c === k).length;
    const k = barva ?? Array.from({ length: g.def.barev }, (_, k) => k).sort((p, q) => pod(q) - pod(p) || vse(q) - vse(p) || p - q)[0]; o.push(...videt.filter((j) => g.b[j].c === k));
  }
  return o;
}
// Odpálí zadaná místa i power-upy, které zasáhnou. Strážce zastaví výbuch, který nad bagrem něco zničí. Dřív rozhodovalo, kde power-up ležel, a cizí hráč 31. 12. 2026 nechápal, proč nálož vedle bagru, která řadu nad ním smetla, nic nezastavila.
function odpal(g, zdroje, pryc) {
  const fronta = [...zdroje], byl = new Set(fronta.map((z) => z.i));
  for (const z of fronta) {
    const pole = z.pole ?? zasah(g, z.i, z.x, z.barva); z.nad = z.nar !== 'krumpac' && [z.i, ...pole].some((j) => R(j) < g.bagr.r && g.b[j]); if (z.nad) g.zastaven = true;
    for (const j of pole) { pryc.add(j); if (moc(g.b[j]) && !byl.has(j)) { byl.add(j); fronta.push({ i: j, x: g.b[j] }); } }
  }
  return fronta.map((z) => ({ i: z.i, t: z.x?.t ?? z.nar, nad: z.nad }));
}

// ---------- tah hráče ----------
// Kam se nový power-up postaví: kde hráč táhl. Pod bagr ne, tam by zacpal díru, kterou hráč právě udělal; ze svislého spojení pod bagrem zůstane úplně dole.
function mistoPowerupu(g, s, tah) {
  const p = [...s.p].sort((a, b) => a - b), chce = tah.find((i) => s.p.has(i)) ?? p[p.length >> 1], jinde = p.filter((i) => C(i) !== g.bagr.c), dal = (i) => Math.abs(R(i) - R(chce)) + Math.abs(C(i) - C(chce));
  if (C(chce) !== g.bagr.c || R(chce) < g.bagr.r) return chce;
  return jinde.length ? jinde.sort((a, b) => dal(a) - dal(b) || b - a)[0] : p.at(-1);
}
function vlna(g, zdroje, tah) {
  const sk = shluky(g), pryc = new Set(), nove = []; if (!sk.length && !zdroje.length) return false;
  const vybuchy = odpal(g, zdroje, pryc); if (g.def.svetla) { if (zdroje.some((z) => z.nar !== 'krumpac')) g.rozsvit = 'vse'; else if (tah.length && !g.rozsvit && sk.some((s) => s.k === g.def.sviti)) g.rozsvit = 1; }
  for (const s of sk) { const t = druhPowerupu(s); s.p.forEach((i) => { pryc.add(i); for (const j of [i - S, i + S, C(i) ? i - 1 : -1, C(i) < S - 1 ? i + 1 : -1]) if (skala(g.b[j])) pryc.add(j); }); /* tvrdou skálu rozbije i spojení těsně vedle ní */ if (t) g.stat.vyrobeno[t] = (g.stat.vyrobeno[t] ?? 0) + 1; if (t) nove.push([mistoPowerupu(g, s, tah), { k: 'p', t, id: g.dalsiId++, ...(t === 'vrtak' ? { smer: smerSpojeni(s) === 'v' ? 's' : 'v' } : {}) }]); }
  pryc.delete(at(g.bagr.r, g.bagr.c)); zapis(g, 'zmizi', { pole: [...pryc], vybuchy });
  for (const i of pryc) g.b[i] = null; for (const [i, x] of nove) if (!g.b[i]) g.b[i] = x;
  usad(g); return true;
}
// Nový power-up, který skončil hned vedle bagru, by nešel dostat pod něj: v jeho řadě stojí v cestě bagr sám. Vymění si proto místo s kamenem pod sebou, když tím nic nespojí.
function snizPowerupy(g, novych) {
  let hnul = false;
  for (const c of [g.bagr.c - 1, g.bagr.c + 1]) { const i = at(g.bagr.r, c), j = i + S; if (!moc(g.b[i]) || g.b[i].id < novych || !kamen(g.b[j])) continue; const zpet = [g.b[i], g.b[j]]; [g.b[i], g.b[j]] = [g.b[j], g.b[i]]; if (spojeny(g, i)) [g.b[i], g.b[j]] = zpet; else hnul = true; }
  if (hnul) zapis(g, 'kameny');
}
function dopad(g, zdroje, tah) {
  const r0 = g.bagr.r, novych = g.dalsiId; vlna(g, zdroje, tah); g.stat.vlastni += g.bagr.r - r0;
  const r1 = g.bagr.r; let vln = 1; while (vlna(g, [], [])) vln++; g.stat.vlna = Math.max(g.stat.vlna, vln); g.stat.lavinou += g.bagr.r - r1; g.propad += g.bagr.r - r0;
  if (g.bagr.r >= g.rad - 1) { g.stav = 'vyhra'; zapis(g, 'vyhra'); return; }
  snizPowerupy(g, novych);
}
export const DOLU = { krumpac: 3, dynamit: 5 }; // kolik věcí pod sebou vezmou od ťuknutí dolů, prázdná místa přeskočí
export const poleNaradi = (g, nar, i) => { if (nar === 'bomba') return zasah(g, i, { t: 'naloz' }); const o = []; for (let j = i; j < g.b.length && o.length < DOLU[nar]; j += S) if (g.b[j] && g.b[j].k !== 'b') o.push(j); return o; };
// Jen hráčova část tahu, bez strážce a bez zamíchání: takhle se ptá bot, pojistka i náhled.
// akce: { a, b } prohodí dvě pole · { i } odpálí power-up ťuknutím · { nar, i } použije nářadí
export function hracuvTah(g, akce) {
  if (g.stav !== 'hraje') return false;
  if (akce.nar) { const { nar, i } = akce; if (!(g.naradi[nar] > 0) || !hratelne(g, i) || i === at(g.bagr.r, g.bagr.c) || !poleNaradi(g, nar, i).length) return false; g.naradi[nar]--; g.stat.naradi++; if (g.stat.naradi >= g.def.nastroju) for (const n of NARADI) g.naradi[n] = 0; dopad(g, [{ i, nar, pole: poleNaradi(g, nar, i) }], []); if (g.rozsvit) { g.svetla = g.def.svetla; g.rozsvit = 0; } /* nářadí tah nestojí, světlo se vrátí hned */ return true; }
  if (akce.i !== undefined) { if (!moc(g.b[akce.i]) || !hratelne(g, akce.i)) return false; g.stat.tahu++; dopad(g, [{ i: akce.i, x: g.b[akce.i] }], []); return true; }
  const { a, b } = akce, zdroje = []; if (!jdeProhodit(g, a, b)) return false;
  [g.b[a], g.b[b]] = [g.b[b], g.b[a]]; zapis(g, 'prohozeni', { a, b });
  for (const [i, j] of [[a, b], [b, a]]) if (moc(g.b[i])) zdroje.push({ i, x: g.b[i], barva: kamen(g.b[j]) ? g.b[j].c : null });
  g.stat.tahu++; dopad(g, zdroje, [b, a]); return true;
}
// Celý tah: hráč, potom strážce. Nářadí tah nestojí, strážce po něm nehraje.
export function zahraj(g, akce) { if (!hracuvTah(g, akce)) return false; if (g.stav === 'hraje' && !akce.nar) { const visel = g.cepel; strazce(g); g.propad = 0; const o = tempo(g); if (g.stav === 'hraje' && o > g.navic && !(g.def.rytmus && g.cepel === visel) /* visící strážce zrychlí, jen když právě dopadl: čára na víc tahů dopředu se nesmí pohnout */) { g.navic = o; zapis(g, 'zrychlil', { o: sila(g) }); } } if (g.stav === 'hraje') pojistka(g, !akce.nar); return true; }

// ---------- strážce ----------
export const kamSjede = (g) => g.zastaven ? g.cepel : dosahne(g); // po hráčově části tahu: kde bude čepel, až strážce dohraje
// Čára: poslední řada, ve které by strážce bagr dostal. Většinou tam, kam dojede čepel; kleště sáhnou dál.
export const hrozi = (g) => g.zastaven ? g.cepel : Math.min(g.rad - 1, dosahne(g) + (g.plan && !g.stojiDal ? SCHOPNOSTI[g.plan].navic?.(g) ?? 0 : 0));
const sjed = (g, r) => { g.cepel = r; for (let i = 0; i < at(g.cepel + 1, 0); i++) if (g.b[i]?.k !== 'b') g.b[i] = null; };
// g.def.tempo = [[od kolikátého odehraného tahu, o kolik řad víc], …]: strážce zrychluje s počtem tahů, nikdy podle toho, jak hluboko hráč spadl. Kdo se propadá po velkých kusech, má za sebou míň tahů a strážce je na něj pomalejší (Filip 31. 12. 2026: „Co tě nutí chystat si super tah, když boss sjede o to samé?“).
// Za kolik tahů strážce zrychlí, nebo 0, když už nezrychlí. Visící zrychlí, až když příště dopadne.
// Ptá se stejné tabulky jako dopad (tempo): po odkladech může tah dopadu přeskočit celý stupeň a strážce zrychlí rovnou o dva (Codex, Zvon P01: ohlášeno 8 řad, přišlo 11). stoji = tenhle tah strážce zaručeně zůstane stát, visícímu se tím dopad o tah oddálí.
export function zrychleni(g, stoji = g.zastaven) { const R2 = g.def.rytmus, vic = (n) => tempo({ def: g.def, stat: { tahu: g.stat.tahu + n } }); if (vic(1e6) <= g.navic) return null; let za = R2 ? lhuta(g).za + (stoji ? 1 : 0) : 1; while (vic(za) <= g.navic) za += R2 ? R2.length : 1; return { za, navic: vic(za) }; }
export const zrychliZa = (g, stoji) => zrychleni(g, stoji)?.za ?? 0;
export const pristiTempo = (g, stoji) => zrychleni(g, stoji)?.navic ?? g.navic; // o kolik řad víc sjede, až příště zrychlí
export const tempo = (g) => { let o = 0; for (const [od, kolik] of g.def.tempo ?? []) if (g.stat.tahu >= od) o = kolik; return o; };
// Co strážce vezme ze šachty sám: věc zmizí, sloupec se sesedne a případná lavina doběhne.
function odstran(g, pole) { for (const i of pole) g.b[i] = null; const r = g.bagr.r; usad(g); while (vlna(g, [], [])); g.stat.lavinou += g.bagr.r - r; }
function strazce(g) { if (g.def.svetla) return svitic(g);
  const sch = g.plan, stal = g.stojiDal > 0, S2 = SCHOPNOSTI[sch]; g.odSkoku++; g.plan = null; if (sch) { g.stat.skoku++; g.naposled = sch; if (!g.znal.includes(sch)) g.znal.push(sch); } g.stojiDal = 0;
  if (g.zastaven) { g.zastaven = false; g.propad = 0; g.stat.zastaven++; if (sch) g.stat.skokuZastaveno++; if (g.def.rytmus) g.odSkoku--; /* strážci s vlastním rytmem se zastaví i odpočet, takže přijde o tah později */ zapis(g, 'stoji', { skok: !!sch, sch }); naplanuj(g); return; } // výbuch nad bagrem: tenhle tah stojí a ohlášená schopnost propadne
  const pole = (g.plan = sch, poleSchopnosti(g)); g.plan = null; const o0 = stal ? 0 : sch ? S2.sjede(g) : zaklad(g), o = o0 && o0 + g.navic, dal = !stal && sch ? S2.navic?.(g) ?? 0 : 0;
  if (sch && !stal) { S2.pred?.(g, { zapis, odstran: (p) => odstran(g, p) }, pole); if (g.bagr.r >= g.rad - 1) { g.stav = 'vyhra'; zapis(g, 'vyhra'); return; } }
  if (stal) zapis(g, 'odpociva'); else if (!o) zapis(g, 'visi'); else { sjed(g, Math.min(g.rad - 1, g.cepel + o)); zapis(g, 'sjel', { o, skok: !!sch, sch, zved: dal }); }
  if (g.bagr.r <= g.cepel) { g.stav = 'prohra'; zapis(g, 'prohra'); return; }
  if (g.def.tiha) { g.tiha = o0 ? Math.min(g.def.nejvic ?? g.rad, o0 + (g.def.pridava ?? 1)) : 1; g.propad = 0; }
  if (sch && !stal) S2.po?.(g); naplanuj(g);
}
// Strážce, kterého drží světlo.
function svitic(g) { const pred = g.svetla, vybuch = g.zastaven; g.odSkoku++; g.svetla = svetlaPo(g); g.rozsvit = 0; g.zastaven = false; if (vybuch) g.stat.zastaven++; zapis(g, 'svetla', { pred, svetla: g.svetla }); if (g.svetla) { zapis(g, 'visi'); return; } const o = sila(g); g.stat.skoku++; sjed(g, Math.min(g.rad - 1, g.cepel + o)); zapis(g, 'sjel', { o, skok: true, sch: 'tma', zved: 0 }); if (g.bagr.r <= g.cepel) { g.stav = 'prohra'; zapis(g, 'prohra'); } }
// Pojistka: tah, který bagrem zrovna nepohne, k napětí patří, hráč si jím něco připraví. Když ale bagrem nejde pohnout ani podruhé za sebou, nebo když nejde vůbec nic, viditelné kameny se zadarmo zamíchají. Skála, strop, power-upy ani bagr se nehnou.
function pojistka(g, poTahu) { const u0 = g.stat.uvolneni, nic = zaseklo(g); g.stoji = nic ? g.stoji + (poTahu ? 1 : 0) : 0; if (!nic || (g.stoji < 2 && tahy(g).length)) return; g.stoji = 0; for (let n = 0; n < g.rad && g.stav === 'hraje' && zaseklo(g) && !zamichej(g); n++) uvolni(g); if (g.stat.uvolneni > u0) zapis(g, 'uvolneno', { o: g.stat.uvolneni - u0 }); }
export const pohne = (g, akce) => { const k = klon(g); return hracuvTah(k, akce) && k.bagr.r > g.bagr.r; };
// Co přesně udělá tah, který hráč zrovna drží v ruce: kudy bagr pojede, kde skončí a kam potom dosáhne strážce. Nic nového do šachty nepadá, takže to platí na pole přesně.
// pole = všechno, co opravdu zmizí, na místech, kde to leží teď: zásah, praskliny i lavina.
// Drží bagr tvrdá skála, i když pod ním ještě leží kameny? Všechno mezi nimi stojí na ní.
const skalaPod = (g, { r, c }) => { for (let n = r + 1; n < g.rad; n++) { const x = g.b[at(n, c)]; if (!x) return false; if (!hybe(x)) return skala(x); } return false; };
// Zahraje se celý tah nanečisto, tedy i strážcova část: co udělá on, musí hráč vidět taky.
// cesta = kudy bagr padá, dole = kam spadne, obojí jen po hráčově části · bagr = kde bude, až dohraje i strážce · cara = kam strážce dosáhne · cepel = kde se zastaví · chytne = dostane bagr · stoji = výbuch ho zastaví · stav = po hráčově části
export function nahled(g, akce) {
  const k = klon(g); k.zaznam = []; if (!hracuvTah(k, akce)) return null; const cesta = k.zaznam.filter((e) => e.typ === 'bagr').flatMap((e) => e.cesta), dole = { ...k.bagr }, krokPo = krok(k), zasahId = poleSchopnosti(k).map((i) => [k.b[i].id, k.plan === 'drapak' ? novaBarva(k, i) : -1]), cara = hrozi(k), stoji = k.zastaven, stav = k.stav, chytil = cara >= k.bagr.r, kl = cilKlesti(k), klId = kl && kl.i >= 0 ? k.b[kl.i].id : null; if (!akce.nar && stav === 'hraje') strazce(k);
  const kde = new Map(g.b.map((x, i) => [x?.id, i])), pryc = new Set(); for (const e of k.zaznam) for (const i of ['zmizi', 'prasklo', 'kleste', 'kvadr'].includes(e.typ) ? e.pole : []) if (e.b[i] && kde.has(e.b[i].id)) pryc.add(kde.get(e.b[i].id));
  return { cesta, dole, bagr: k.bagr, pole: [...pryc], cepel: k.cepel, cara: akce.nar ? cara : Math.max(cara, k.cepel) /* když strážcova schopnost shodí bagr ještě níž, jede strážce za ním */, chytne: akce.nar ? stav === 'hraje' && chytil : k.stav === 'prohra', stoji, stav: k.stav === 'vyhra' ? 'vyhra' : stav, svetla: k.svetla, unikl: k.zaznam.some((e) => e.typ === 'unikl') || utekl(k) /* po nářadí strážce nejede, ale kleštím už bagr utekl */, krok: krokPo, zasah: zasahId.map(([id]) => kde.get(id)).filter((i) => i !== undefined), zasahC: zasahId.filter(([id]) => kde.has(id)).map(([, c]) => c) /* na jakou barvu je vymění Drapák */, drzi: skala(k.b[at(dole.r + 1, dole.c)]) || skalaPod(k, dole), kleste: kl && { i: klId === null ? -1 : kde.get(klId) ?? -1, zved: kl.zved } };
}
// Po čem příště sáhnou kleště: i = věc nad bagrem, nebo −1 a zved = o kolik řad zvednou bagr. null = kleště ohlášené nejsou.
export const utekl = (g) => g.plan === 'kleste' && g.stav === 'hraje' && !g.zastaven && !g.stojiDal && unikl(g); // bagr už tenhle tah spadl (nářadím), takže ho kleště minou, ať hráč zahraje cokoli
export const cilKlesti = (g) => { if (g.plan !== 'kleste' || unikl(g) || g.stojiDal || g.zastaven || g.stav !== 'hraje') return null; const zved = SCHOPNOSTI.kleste.navic(g); return { i: zved ? -1 : prvniNad(g), zved }; };
export const zaseklo = (g) => !tahy(g).some((t) => pohne(g, t));
// Poslední pojistka: kdyby ani zamíchání nenašlo tah (skoro prázdné dno), to, na čem bagr stojí, praskne samo. Bez ní by se teoreticky dalo zůstat viset.
function uvolni(g) { const r = g.bagr.r, i = at(g.bagr.r + 1, g.bagr.c); zapis(g, 'zmizi', { pole: [i], vybuchy: [] }); g.b[i] = null; usad(g); g.stat.uvolneni += g.bagr.r - r; dopad(g, [], []); }
export function zamichej(g) {
  g.stat.michani++; const p = [], pred = g.b; let hotovo = false; for (let i = at(okno(g), 0); i < Math.min(g.b.length, at(okno(g) + VIDET, 0)); i++) if (kamen(g.b[i]) && hratelne(g, i)) p.push(i);
  for (let n = 0; n < 60 && !hotovo; n++) {
    const k = p.map((i) => pred[i]); g.b = pred.slice(); for (const i of p) g.b[i] = null; // skládá se kámen po kameni tak, aby nevzniklo hotové spojení; náhodné pořadí by ho na tak velké ploše mělo skoro vždycky
    for (const i of p) {
      const zbyva = k.map((_, q) => q), poradi = []; while (zbyva.length) poradi.push(zbyva.splice(nah(g, zbyva.length), 1)[0]); // napřed kameny, které tu ležely
      const jde = (x) => { g.b[i] = x; return !spojeny(g, i); }, zkus = new Set();
      const q = poradi.find((q) => { if (zkus.has(k[q].c)) return false; zkus.add(k[q].c); return jde(k[q]); });
      if (q !== undefined) k.splice(q, 1); else { const x = k.pop(); let c = nah(g, g.def.barev); for (let z = 0; z < g.def.barev && !jde({ ...x, c }); z++) c = (c + 1) % g.def.barev; } // u dna může zbýt málo barev, potom se kámen přebarví
    }
    hotovo = !shluky(g).length && !zaseklo(g);
  }
  if (!hotovo) g.b = pred; zapis(g, 'zamichano', { hotovo }); return hotovo;
}

// ---------- stavba šachty ----------
function postav(g) {
  const { def } = g; g.b = Array(g.rad * S).fill(undefined); g.dalsiId = 1; g.bagr = { r: NAD, c: 3 }; g.b[at(NAD, 3)] = { k: 'b', id: 0 };
  const novaSkala = () => ({ k: 's', id: g.dalsiId++ });
  // jeskyně: strop ze tří tenkých desek a pod ním tři prázdné řady, vždycky i přes prostřední sloupec, kudy bagr nejspíš pojede
  for (let n = 1; n <= def.jeskyni; n++) { const r = Math.round(NAD + (g.rad - NAD) * n / (def.jeskyni + 1)) - 2 + nah(g, 3), c = 1 + nah(g, 3); for (let x = c; x < c + 3; x++) { g.b[at(r, x)] = { k: 't', id: g.dalsiId++ }; for (let y = 1; y <= 3; y++) g.b[at(r + y, x)] = null; } }
  // tvrdá skála, až od druhého strážce: každé tři řady nejvýš jedno nebo dvě pole vedle sebe, nikdy hned pod začátkem ani u dna
  for (let r = NAD + 5; r < g.rad - 4; r += 3) { const y = r + nah(g, 2), n = 1 + nah(g, 2), c = nah(g, S - n + 1), pole = Array.from({ length: n }, (_, x) => at(y, c + x)); if (nah(g, 100) >= def.skaly || pole.some((i) => g.b[i] !== undefined)) continue; for (const i of pole) g.b[i] = novaSkala(); }
  // kameny: nikde nesmí být hotové spojení
  for (let i = 0; i < g.b.length; i++) {
    if (g.b[i] !== undefined) continue; const r = R(i), c = C(i), z = (a, b) => { const x = jeV(g, a, b) ? g.b[at(a, b)] : null; return kamen(x) ? x.c : -1; };
    const volne = Array.from({ length: def.barev }, (_, k) => k).filter((k) => !((z(r, c - 1) === k && z(r, c - 2) === k) || (z(r - 1, c) === k && z(r - 2, c) === k) || (z(r - 1, c) === k && z(r, c - 1) === k && z(r - 1, c - 1) === k)));
    g.b[i] = { k: 'g', c: volne[nah(g, volne.length)], id: g.dalsiId++ };
  }
}
export const VYCHOZI = { rad: 55, barev: 5, naskok: 4, krok: 1, skok: 4, kazdy: 3, jeskyni: 2, skaly: 0, zved: 2, pad: 5, schopnosti: [['skok', 0]], nastroju: 1 }; // nastroju: kolikrát za souboj jde použít nářadí, dohromady; se sedmi kusy obvyklé výbavy se souboj nedal prohrát (40 bojů bota)
// def = řádek propadni v boss.mjs. Šachta se staví znovu, dokud hráč nemá hned na začátku aspoň dva tahy, které bagrem pohnou.
export function zacni(def, { seed = 1, naradi = {}, zaznam = false } = {}) {
  const d = { ...VYCHOZI, ...def }, g = { hra: 'propadni', seminko: seed, def: d, rad: d.rad, semeno: Math.imul(seed ^ 0x5bd1e995, 0x2c1b3c6d) | 0, stav: 'hraje', b: null, bagr: null, dalsiId: 1, cepel: NAD - 1 - d.naskok, odSkoku: 0, plan: null, naposled: null, znal: [], stojiDal: 0, svetla: d.svetla ?? 0, rozsvit: 0, tiha: 1, propad: 0, navic: 0, misto: -1, nove: [0, 0, 0], strana: 1, stoji: 0, zastaven: false, naradi: Object.fromEntries(NARADI.map((n) => [n, Math.min(d.nastroju, naradi[n] ?? 0)])), stat: { tahu: 0, naradi: 0, zastaven: 0, skoku: 0, skokuZastaveno: 0, michani: 0, uvolneni: 0, vlastni: 0, lavinou: 0, vlna: 0, vyrobeno: {} }, zaznam: null };
  for (let n = 0; n < 300; n++) { postav(g); if (!shluky(g).length && tahy(g).filter((t) => pohne(g, t)).length >= 2) break; }
  naplanuj(g); if (zaznam) g.zaznam = []; return g;
}
// ---------- uložená hra ----------
// Projde uložená šachta? Tvar porovná s novou partií téhož strážce, projde všechna pole a zkusí jeden tah nanečisto. Co neprojde, začne se znovu, postup hráče zůstane.
const cele = (x, od, po) => Number.isInteger(x) && x >= od && x <= po;
export function celaSachta(g, def) { try {
  const vzor = zacni(def, { seed: 1 }); if (g?.hra !== 'propadni' || g.stav !== 'hraje' || g.rad !== vzor.rad || JSON.stringify(g.def) !== JSON.stringify(vzor.def) || !Array.isArray(g.b) || g.b.length !== g.rad * S) return false;
  if (!cele(g.semeno, -(2 ** 31), 2 ** 31) || !cele(g.dalsiId, 1, 1e6) || !cele(g.odSkoku, 0, 1e4) || !cele(g.stoji, 0, 2) || !cele(g.stojiDal, 0, 1) || !cele(g.svetla, 0, g.def.svetla ?? 0) || g.rozsvit !== 0 || !cele(g.tiha, 1, g.rad) || !cele(g.propad, 0, g.rad) || !cele(g.navic, 0, g.rad) || ![-1, 1].includes(g.strana) || !cele(g.misto, -1, g.rad * S - 1) || !Array.isArray(g.nove) || g.nove.length !== 3 || !g.nove.every((c) => cele(c, 0, g.def.barev - 1)) || ![g.plan, g.naposled].every((s) => s === null || g.def.schopnosti.some((q) => q[0] === s)) || !Array.isArray(g.znal) || !g.znal.every((s) => typeof s === 'string') || typeof g.zastaven !== 'boolean' || !NARADI.every((n) => cele(g.naradi[n], 0, g.def.nastroju)) || !cele(g.seminko, 0, 1e9) || !Object.keys(vzor.stat).every((k) => k === 'vyrobeno' ? g.stat[k] && Object.values(g.stat[k]).every((n) => cele(n, 0, 1e4)) : cele(g.stat[k], 0, 1e4))) return false;
  if (!cele(g.bagr.r, 0, g.rad - 1) || !cele(g.bagr.c, 0, S - 1) || !cele(g.cepel, -g.rad, g.bagr.r - 1) || g.b[at(g.bagr.r, g.bagr.c)]?.k !== 'b') return false;
  const id = new Set(); for (const x of g.b) { if (x === null) continue; if (typeof x !== 'object' || !cele(x.id, 0, g.dalsiId - 1) || id.has(x.id) || !['g', 's', 't', 'p', 'b'].includes(x.k) || (x.k === 'b') !== (x.id === 0) || (x.k === 'g' && !cele(x.c, 0, g.def.barev - 1)) || (x.k === 'p' && (!['vrtak', 'naloz', 'kanarek', 'sonar'].includes(x.t) || (x.t === 'vrtak' && !['s', 'v'].includes(x.smer))))) return false; id.add(x.id); }
  const t = tahy(g); return t.length > 0 && zahraj(klon(g), t[0]); } catch { return false; } }
// Stejná šachta a stejné tahy dají stejný konec: takhle se partie přehraje ze záznamu.
export function prehraj(def, o, akce) { const g = zacni(def, o); for (const a of akce) if (!zahraj(g, a)) throw new Error(`tah nejde zahrát: ${JSON.stringify(a)}`); return g; }
