// Herní jádro podle docs/navrh/koncept.md a power-upy.md. Žádný obraz, žádný čas: stejná pravidla používá hra i bot.
// Pole desky je neměnný objekt (při změně se nahradí), takže klon stavu je levný.
//   kámen {k:'g', c, id} · power-up {k:'p', t, id, smer? (vrták: 'v' vodorovný, 's' svislý), mina?, sila?} · skála {k:'s', t:tvrdost, max, ruda, kov? (řádek v suroviny.mjs), uvnitr, naboj? (sud uvnitř), v}
//   vrata jsou skála navíc s {vrata:true, kridlo? (číslo dvoukřídlých), dno? (propadliště), olej?} · sud {k:'sud', n:náboj 0–3, id, knot? (hoří), takt} · věc {k:'v', i} · trám {k:'t', n} · null = dutina
import * as B from './boss.js'; import { DRUHY, POWERUPY, SKLADANE, pole } from './powerupy.js'; import { KOVY, bezKovu } from './suroviny.js'; import { CILE, polePrekazek, rudyMise } from './prekazky.js';
export const N = 9, SQ = 81;
export const R = (i) => (i / N) | 0, C = (i) => i % N, at = (r, c) => r * N + c, ok = (r, c) => r >= 0 && c >= 0 && r < N && c < N;
export const SOUSEDI = Array.from({ length: SQ }, (_, i) => [[-1, 0], [0, -1], [0, 1], [1, 0]].map(([a, b]) => [R(i) + a, C(i) + b]).filter(([r, c]) => ok(r, c)).map(([r, c]) => at(r, c)));
export function nahoda(seed) { let s = seed | 0; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const kamen = (x) => x && x.k === 'g', moc = (x) => x && x.k === 'p', skala = (x) => x && x.k === 's', vec = (x) => x && x.k === 'v', tram = (x) => x && x.k === 't', pevne = (x) => x && (x.k === 'v' || x.k === 't'), jeSud = (x) => !!x && x.k === 'sud', volny = (x) => x && (x.k === 'g' || x.k === 'p' || x.k === 'sud');
const HODNOTA_RUDY = 2;

// ---------- začátek mise ----------
const ZNAKY = { h: { t: 1 }, k: { t: 2 }, '#': { t: 1, vrata: true }, '=': { t: 2, vrata: true }, '%': { t: 3, vrata: true }, '~': { t: 2, vrata: true, dno: true }, V: { t: 1, uvnitr: 'vrtak' }, P: { t: 1, uvnitr: 'kanarek' }, N: { t: 1, uvnitr: 'naloz' }, w: { t: 2, uvnitr: 'vrtak' }, n: { t: 2, uvnitr: 'naloz' }, p: { t: 2, uvnitr: 'kanarek' }, S: { t: 1, uvnitr: 'sonar' }, d: { t: 2, uvnitr: 'sonar' }, B: { t: 1, uvnitr: 'blesk' }, L: { t: 2, uvnitr: 'blesk' }, U: { t: 1, uvnitr: 'vrtak', smer: 'v' } };
const VOLNE = { v: ['vrtak', 's'], u: ['vrtak', 'v'], b: ['naloz'], q: ['kanarek'], s: ['sonar'], l: ['blesk'] };
const BARVY = 'mzyfc'; // modrý, zelený, žlutý, fialový, červený
export const znakyMapy = (mise = null) => ['.', '_', ...'123456789', ...BARVY, ...Object.keys(ZNAKY), ...Object.keys(rudyMise(mise)), ...Object.keys(VOLNE)].join(''), ZNAKY_MAPY = znakyMapy(); // všechno, co smí být v mapě mise (bez mise = v mapě bez pole rudy); hlídá se podle toho i kolize znaků
export const VYROBKY = ['svacina', 'mazivo', 'olej', 'vydreva', 'bedna', 'cocka', 'kara', 'kyselina'];
export { KOVY, bezKovu };
// Mise druhé oblasti smí mít navíc: kridla [[[x,y],[x,y]],…] · sudy [{x,y,naboj}] (na volném poli i ve skále) · cile [{typ:'vrata'|'sudy'|surovina, n}] · propadliste: tvrdost znaku ~ (jinak 2)
// Ve všech oblastech: rudy [až tři suroviny, kterým patří písmena HK, eE a gG] · prekazky { klíč z tabulky překážek: [[x,y],…] }. Zápis obojího je v prekazky.mjs.
// Věci navíc: ujede -1|1 (vozík) · ventil true · sklad true nebo počet sudů, k němu naboj (jinak 1) a strana -1|1 (kam sudy vyjíždějí, jinak -1).
// Mise s vraty vždy půjčí vrták a kanárka. Jediné místo, kde se to počítá: volá ho zacni i obraz po načtení rozehrané mise (jinak by půjčené po návratu zmizely).
// Vrací { stroj, umi }: umi jsou power-upy, které ze spojení vzniknou.
const seVraty = (mise) => /[#=%~]/.test(mise.mapa.join(''));
export function pujcka(stroj, mise) { const s = seVraty(mise) ? { ...stroj, vrtak: Math.max(1, stroj.vrtak ?? 1), kanarek: Math.max(1, stroj.kanarek ?? 1) } : { ...stroj }; return { stroj: s, umi: mise.umi ?? SKLADANE.filter((t) => POWERUPY[t].vzdy || (s[t] ?? 1) > 0) }; } // co stroj ještě neumí, to ze spojení nevznikne; power-upy nalezené ve skále fungují vždy
// nejmenTahu: kolik prvních tahů má deska mít (jinak 8). Nula je jen pro ukázky a testy: taková deska smí začít i bez tahu a pojistka se na ní při startu nepočítá.
// hlavolam: tajný level s pevnou deskou. Nic nepřibývá, ze spojení nevznikají power-upy, deska se nemíchá a vyhraje se, až zmizí poslední kámen.
export function zacni(mise, { seed = 1, stroj = {}, naradi = {}, osazene = null, vyrobek = null, zaznam = false } = {}) { // osazene null = pracují všechny moduly, které hráč má (druhá oblast); seznam jen kvůli starým voláním
  const maVrata = seVraty(mise), sudy = mise.sudy ?? [], p = pujcka(stroj, mise); stroj = p.stroj;
  const g = { verze: 2, hlavolam: !!mise.hlavolam, nabijeni: mise.nabijeni ?? 0, tramHned: !!mise.prinasi?.naradi?.tram && !!mise.nabijeni, b: Array(SQ).fill(null), veci: mise.veci.map((v, i) => ({ ...v, i, venku: false })), tahy: mise.tahy, barev: mise.barev ?? 5, stroj: { vrtak: 1, kanarek: 1, naloz: 1, sonar: 0, blesk: 0, dvojice: 2, prach: 1, tyc: 1, kridla: 1, ...stroj }, osazene, naradi: { ...naradi }, tramy: [], sloj: !!mise.sloj, umi: p.umi, kolmo: mise.kolmo ?? true, tazeni: mise.tazeni ?? true, ruda: 0, vyrubano: 0, rudaKovu: bezKovu(), vyrubanoKovu: bezKovu(), cile: (mise.cile ?? []).map((c) => ({ ...c, ma: 0 })), vyrobek: vyrobek ? { druh: vyrobek, zbyva: 1 } : null, maVrata, maSudy: !!sudy.length || mise.veci.some((v) => v.sklad), takt: 0, vTahu: false, ceka: false, zpet: null, zdroj: null, hlasky: [], zdarma: 0, stav: 'hraje', zaznam: zaznam ? [] : null, dalsiId: 1, nahled: stroj.vez ?? 1, stat: { tahu: 0, dvojic: {}, vyrobeno: {}, nabito: 0, rozbito: 0, nejTah: 0, nejPad: 0, vlna: 0, naradi: 0, poradi: [] } };
  const rs = mise.pevnyDosyp ?? seed; g.fronta = Array.from({ length: N }, (_, c) => ({ seed: rs * 131 + c * 7919, n: 0, k: [] })); g.rnd = seed * 977 + 5;
  const rand = nahoda((mise.rozlozeni ?? 1) * 7717), rudy = rudyMise(mise);
  for (let i = 0; i < SQ; i++) { const z = mise.mapa[R(i)][C(i)];
    if (ZNAKY[z] ?? rudy[z]) { const s = ZNAKY[z] ?? { ...rudy[z], ruda: HODNOTA_RUDY }, tv = s.dno ? mise.propadliste ?? s.t : s.t; g.b[i] = { k: 's', t: tv, max: tv, ruda: s.ruda ?? 0, ...(s.kov ? { kov: s.kov } : {}), ...(s.vrata ? { vrata: true } : {}), ...(s.dno ? { dno: true } : {}), uvnitr: s.uvnitr ?? null, ...(s.uvnitr === 'vrtak' ? { smer: s.smer ?? 's' } : {}), v: Math.floor(rand() * 9), id: g.dalsiId++ }; }
    else if (/\d/.test(z)) g.b[i] = { k: 'v', i: +z - 1 };
    else if (VOLNE[z]) g.b[i] = novyPowerup(g, VOLNE[z][0], { smer: VOLNE[z][1] });
    else if (BARVY.includes(z)) g.b[i] = { k: 'g', c: BARVY.indexOf(z), id: g.dalsiId++ }; }
  (mise.kridla ?? []).forEach((p, n) => { const pole = p.map(([x, y]) => at(y, x)); if (pole.some((i) => !g.b[i]?.vrata)) throw new Error(`křídla ${n + 1}: na některém poli nejsou vrata`); if (pole.some((i) => g.b[i].dno)) throw new Error(`křídla ${n + 1}: propadliště nesmí být křídlo`); const t = Math.max(...pole.map((i) => g.b[i].t)); for (const i of pole) g.b[i] = { ...g.b[i], t, max: t, kridlo: n }; });
  const zabrano = new Set(); for (const { i, x } of polePrekazek(mise)) { const p = g.b[i]; if (zabrano.has(i) || pevne(p) || moc(p) || p?.vrata || p?.uvnitr) throw new Error(`${x.prekazka} na [${C(i)},${R(i)}] nemá místo`); zabrano.add(i); g.b[i] = { k: 's', ruda: 0, uvnitr: null, v: i % 9, id: g.dalsiId++, ...(skala(p) ? p : {}), ...x }; }
  for (const c of g.cile) if (!CILE[c.typ] || !(c.n > 0)) throw new Error(`neznámý cíl ${c.typ} ${c.n}`);
  const podSudem = new Set(sudy.map((s) => { const i = at(s.y, s.x), x = g.b[i], n = Math.max(0, Math.min(2, s.naboj ?? 0)); if (pevne(x) || x?.vrata || x?.uvnitr || x?.prekazka) throw new Error(`sud na [${s.x},${s.y}] nemá místo`); g.b[i] = skala(x) ? { ...x, uvnitr: 'sud', naboj: n } : novySud(g, n); return i; }));
  const vyber = [...Array(SQ).keys()].filter((i) => mise.mapa[R(i)][C(i)] === '.' && !podSudem.has(i) && !zabrano.has(i));
  let nej = null; for (let pokus = 0; pokus <= 400; pokus++) { if (pokus === 400) { if (nej) vyber.forEach((i, n) => { g.b[i] = nej.k[n]; }); break; } /* dost tahů se nenašlo: platí nejlepší pokus bez hotového spojení */ for (const i of vyber) g.b[i] = null; for (const i of vyber) { let x, n = 0; do x = { k: 'g', c: Math.floor(rand() * g.barev), id: g.dalsiId++ }; while (++n < 40 && (g.b[i] = x, S(g).length)); } if (S(g).length) continue; const tahu = tahyNaDesce(g, true).length; if (tahu >= (mise.nejmenTahu ?? 8)) break; if (!nej || tahu > nej.tahu) nej = { tahu, k: vyber.map((i) => g.b[i]) }; }
  g.rudaCelkem = g.b.reduce((a, x) => a + (skala(x) ? x.ruda : 0), 0); g.rudaCelkemKovu = bezKovu(); for (const x of g.b) if (skala(x) && x.ruda) g.rudaCelkemKovu[x.kov] += x.ruda;
  if (mise.boss) B.novyBoj(mise.boss, proBoj(g)); if (vyrobek === 'svacina') { g.tahy += 2; spotrebuj(g); } if (vyrobek === 'bedna') pridejBednu(g); if (g.maSudy) odkryjSklady(g); zapis(g, 'start'); if (mise.nejmenTahu !== 0 && !hotovo(g)) zajisti(g); return g; }
// Souboj se strážním strojem (hra/boss.mjs): jádro mu dá desku, náhodu a věci, on vrátí zásahy a údery.
const proBoj = (g) => ({ g, nahoda: () => rnd(g), drzaky: () => drzaky(g), novaSkala: (o) => ({ k: 's', t: 1, max: 1, ruda: 0, uvnitr: null, v: Math.floor(rnd(g) * 9), id: g.dalsiId++, ...o }) });
// barvy: barva kamene ke každému poli; střela z věci, sudu nebo kanárka žádnou nemá. V souboji zatím nic nemění, nese ji každá střela až do záznamu.
function strel(g, pole, n = pole.length, prubojna = false, barvy = null) { if (!g.boss || !pole.length) return; const po = new Map(), kus = n === pole.length; if (kus) pole.forEach((i, k) => { const q = po.get(C(i)) ?? [[], []]; q[0].push(i); q[1].push(barvy?.[k] ?? null); po.set(C(i), q); }); else po.set(C(pole[pole.length >> 1]), [pole, Array(n).fill(barvy?.[pole.length >> 1] ?? null)]); for (const [c, [z, b]] of po) for (const o of B.strela(g, c, kus ? z.length : n, prubojna, barvy ? b : null)) hlas(g, 'strela', { z, c, prubojna, ...o }); }
// Rozehraná mise uložená před druhou oblastí nemá nová pole. Doplní se sama při první akci.
export function doplnStav(g) { if (g.verze === 2) return g; for (const x of g.b) if (skala(x) && x.ruda && !x.kov) x.kov = 'med'; return Object.assign(g, { verze: 2, rudaKovu: { ...bezKovu(), med: g.ruda }, vyrubanoKovu: { ...bezKovu(), med: g.vyrubano }, rudaCelkemKovu: { ...bezKovu(), med: g.rudaCelkem }, cile: [], vyrobek: null, maVrata: false, maSudy: false, takt: 0, vTahu: false, ceka: false, zpet: null, zdroj: null, hlasky: [] }); }
// cile, rudaKovu, vyrubanoKovu, vyrobek, zpet a stat.vrata se nikdy nemění na místě, jen nahrazují, takže je klon smí sdílet
export const klon = (g) => ({ ...doplnStav(g), hlasky: [], b: g.b.slice(), veci: g.veci.map((v) => ({ ...v })), naradi: { ...g.naradi }, tramy: g.tramy.slice(), fronta: g.fronta.map((f) => ({ ...f, k: f.k.slice() })), zaznam: null, ...(g.boss ? { boss: B.klonBoje(g.boss) } : {}), stat: { ...g.stat, poradi: g.stat.poradi.slice(), dvojic: { ...g.stat.dvojic }, vyrobeno: { ...g.stat.vyrobeno } } });
// Záznam pro animace. Každá událost má typ, svoje údaje a stav desky po ní (b, ruda, vyrubano, tahy). Nové v druhé oblasti:
//   hned po události, která je způsobila, se stejnou deskou:
//     sklouznuti {z, zdroj} rána po vratech sklouzla · otevreni {z, pole, zdroj, kridla} vrata se otevřela · naboj {z, n} sud dostal náboj · knot {z, cim} chytil ('naboj', nebo zdroj rány)
//     cil {cil: pořadí v g.cile, druh, ma, n, z, hotovo} pokrok cíle · vyrobek {druh, …} výrobek se použil
//   samostatně:
//     vybuch {z, pole, id} · sklad {vec, z, zbyva} pustil sud · vozik {vec, od:[x,y], kam:[x,y]} popojel · ventil {vec, z, pole} otevřel vrata · pojistka {z, pole, dava:'vrtak'|'sud', duvod:'beztahu'|'vrata'}
//     otoceni {z, smer} Lafeta · odlozeni {z, pole, tram} Tesárna 2 · olej, kyselina, cocka, kara {z, pole} · vraceni (Výdřeva, deska před tahem)
//   prohozeni má u sudu navíc sud:true · vrtak má u Maziva pro druhou řadu mazivo:true · dynamit má smer 'v' | 's'
function zapis(g, typ, info = {}) { if (!g.zaznam) return; const p = (x) => g.zaznam.push({ ...x, b: g.b.slice(), ruda: g.ruda, vyrubano: g.vyrubano, kovy: g.vyrubanoKovu, tahy: g.tahy }); p({ typ, ...info }); if (g.hlasky.length) g.hlasky.splice(0).forEach(p); }
const hlas = (g, typ, info) => { if (g.zaznam) g.hlasky.push({ typ, ...info }); };
function rnd(g) { const f = nahoda(g.rnd++); f(); return f(); }

// dosyp: každý sloupec má vlastní řadu, nad deskou je vidět, co přijde
export function priste(g, c, n = 1) { const f = g.fronta[c]; while (f.k.length < n) f.k.push(g.slepy ? -1 : Math.floor(nahoda(f.seed + f.n++ * 104729)() * g.barev)); return f.k.slice(0, n); }
function vezmi(g, c) { priste(g, c, 1); return g.fronta[c].k.shift(); }

// ---------- spojení ----------
const S = (g) => shluky(g.b, g.umi.includes('kanarek')); // čtverec platí, až když hra představí kanárka
export function shluky(b, ctverce = true) { const barva = (i) => kamen(b[i]) && b[i].c >= 0 ? b[i].c : -1, casti = [];
  for (let i = 0; i < SQ; i++) { const k = barva(i); if (k < 0) continue; const r = R(i), c = C(i);
    if (!(c > 0 && barva(i - 1) === k)) { let n = 1; while (c + n < N && barva(i + n) === k) n++; if (n >= 3) casti.push({ k, typ: 'v', p: Array.from({ length: n }, (_, x) => i + x) }); }
    if (!(r > 0 && barva(i - N) === k)) { let n = 1; while (r + n < N && barva(i + n * N) === k) n++; if (n >= 3) casti.push({ k, typ: 's', p: Array.from({ length: n }, (_, x) => i + x * N) }); }
    if (ctverce && r < N - 1 && c < N - 1 && barva(i + 1) === k && barva(i + N) === k && barva(i + N + 1) === k) casti.push({ k, typ: 'c', p: [i, i + 1, i + N, i + N + 1] }); }
  const out = []; for (const x of casti) { const m = { k: x.k, p: new Set(x.p), casti: [x] }; for (const o of out.filter((o) => o.k === x.k && x.p.some((i) => o.p.has(i)))) { o.p.forEach((i) => m.p.add(i)); m.casti.push(...o.casti); out.splice(out.indexOf(o), 1); } out.push(m); }
  return out; }
export function druhPowerupu(s, sonar = true) { const l = s.casti.filter((x) => x.typ !== 'c'), n = Math.max(0, ...l.map((x) => x.p.length)), ctverec = s.casti.some((x) => x.typ === 'c');
  if (n >= 5 || (sonar !== false && s.p.size >= 6)) return 'sonar'; /* bez odemčeného sonaru dá velké L nebo T aspoň nálož */ if ((l.some((x) => x.typ === 'v') && l.some((x) => x.typ === 's')) || (ctverec && n >= 3)) return 'naloz'; return n === 4 ? 'vrtak' : ctverec ? 'kanarek' : null; }

export const smerSpojeni = (s) => { const l = s.casti.filter((x) => x.typ !== 'c').sort((a, b) => b.p.length - a.p.length)[0]; return l?.typ ?? 's'; }; // směr nejdelší řady; vrták se staví napříč (kolmo a tazeni jdou vypnout jen kvůli měření)
const novyPowerup = (g, t, o = {}) => { const { smer, ...z } = o; return { k: 'p', t, id: g.dalsiId++, ...(t === 'vrtak' ? { smer: smer ?? (rnd(g) < .5 ? 'v' : 's') } : {}), ...z }; };
const novySud = (g, n, o = {}) => ({ k: 'sud', n, id: g.dalsiId++, ...o });

// ---------- skála, vrata, rány, přebytek ----------
// Zdroj rány: 'spojeni' (i jeho přebytek) · 'kolo' · power-upy 'vrtak', 'kanarek', 'naloz', 'sonar', 'blesk' a 'dvojice' · 'pad' · 'sud' · 'ventil' · nářadí 'bomba', 'dynamit', 'krumpac', 'korunka' · 'kyselina'.
// Účinky power-upů a výbuch ho mají v g.zdroj, ostatní ho předávají.
const JEDNA_RANA = new Set(['krumpac', 'korunka', 'kyselina']), TEZBA = new Set([...DRUHY, 'dvojice', 'pad', 'sud']); // TEZBA: co se počítá do cíle „vytluč železo“
export const bere = (x, zdroj) => !x.vrata || zdroj === 'sud' || zdroj === 'pad' || (!x.dno && (zdroj === 'spojeni' ? !!x.olej : zdroj !== 'kolo' && zdroj !== 'korunka')); // Korunka před prvním tahem vrata neotevře, jinak by mise přišla o nápad
export const kridloVrat = (g, i) => g.b[i].kridlo === undefined ? [i] : [...Array(SQ).keys()].filter((j) => skala(g.b[j]) && g.b[j].kridlo === g.b[i].kridlo); // všechna pole jedněch vrat
function zasah(g, rany, zdroj = g.zdroj) { // rany: Map pole -> síla; zasáhne jen skálu
  const zbytky = [], trefa = g.maSudy ? [] : null; let kridla = null;
  for (const [i, s] of rany) { const x = g.b[i]; if (!skala(x)) continue;
    if (x.vrata) { if (!bere(x, zdroj)) { hlas(g, 'sklouznuti', { z: i, zdroj }); continue; } trefa?.push(i); let S = s; if (x.kridlo !== undefined) { if (kridla?.has(x.kridlo)) continue; (kridla ??= new Set()).add(x.kridlo); for (const [j, q] of rany) if (g.b[j]?.kridlo === x.kridlo && q > S) S = q; } const zb = ranaVrat(g, i, S, zdroj); if (zb > 0) zbytky.push([i, zb]); continue; }
    trefa?.push(i); if (s >= x.t) { rozbij(g, i, zdroj); if (s > x.t) zbytky.push([i, s - x.t]); } else g.b[i] = { ...x, t: x.t - s }; }
  const byla = new Set(rany.keys()); while (zbytky.length) { const [i, s] = zbytky.shift(), cil = SOUSEDI[i].filter((j) => skala(g.b[j]) && !g.b[j].vrata && !byla.has(j)).sort((a, b) => g.b[b].t - g.b[a].t || b - a)[0];
    if (cil === undefined) { const v = g.maVrata ? SOUSEDI[i].find((j) => g.b[j]?.vrata && !byla.has(j)) : undefined; if (v !== undefined) { byla.add(v); hlas(g, 'sklouznuti', { z: v, zdroj: 'prebytek' }); } continue; }
    byla.add(cil); trefa?.push(cil); const x = g.b[cil]; if (s >= x.t) { rozbij(g, cil, zdroj); if (s > x.t) zbytky.push([cil, s - x.t]); } else g.b[cil] = { ...x, t: x.t - s }; }
  if (trefa) nabij(g, trefa); }
// Jedna rána do vrat, dvoukřídlá ji mají společnou. Vrací přebytek. Sud, ventil a naolejované panty otevřou jakoukoli tvrdost, kyselina nikdy neotevře.
function ranaVrat(g, i, s, zdroj) { const x = g.b[i], S = JEDNA_RANA.has(zdroj) ? 1 : ['sud', 'ventil', 'spojeni'].includes(zdroj) ? Math.max(s, x.t) : s, pole = kridloVrat(g, i);
  if (S < x.t) { for (const j of pole) g.b[j] = { ...g.b[j], t: x.t - S }; return 0; } if (zdroj === 'kyselina') return 0;
  for (const j of pole) rozbij(g, j, zdroj); g.stat.vrat = (g.stat.vrat ?? 0) + 1; g.stat.vrata = { ...g.stat.vrata, [zdroj]: (g.stat.vrata?.[zdroj] ?? 0) + 1 }; if (x.kridlo !== undefined && zdroj === 'sud') g.stat.kridlaSudem = (g.stat.kridlaSudem ?? 0) + 1;
  hlas(g, 'otevreni', { z: i, pole, zdroj, kridla: x.kridlo !== undefined }); pokrok(g, 'vrata', 1, i); return zdroj === 'spojeni' || zdroj === 'ventil' ? 0 : s - x.t; }
function rozbij(g, i, zdroj = g.zdroj) { const x = g.b[i], hlidane = !!x.kov && g.cile.some((c) => c.typ === x.kov); // surovinu, kterou má hráč v cíli („vytluč železo“), spojení ničí naprázdno
  if (x.ruda && !(hlidane && zdroj === 'spojeni')) { const k = x.kov ?? 'med'; g.ruda += x.ruda; g.vyrubano += x.ruda; g.rudaKovu = { ...g.rudaKovu, [k]: g.rudaKovu[k] + x.ruda }; g.vyrubanoKovu = { ...g.vyrubanoKovu, [k]: g.vyrubanoKovu[k] + x.ruda }; }
  g.stat.rozbito++; g.b[i] = x.uvnitr === 'sud' ? novySud(g, x.naboj, { takt: g.takt }) /* skála sud ukryla: vyjde nezapálený a v tomhle tahu se nenabije */ : x.uvnitr ? novyPowerup(g, x.uvnitr, { smer: x.smer }) : null; if (hlidane && TEZBA.has(zdroj)) pokrok(g, x.kov, x.ruda, i); }
// Cíle mise vedle věcí: g.cile = [{typ, n, ma}]. ma může přerůst n, železo se počítá v kusech rudy (skála má 2).
function pokrok(g, typ, n, i) { g.cile.forEach((c, k) => { if (c.typ !== typ) return; const d = { ...c, ma: c.ma + n }; g.cile = g.cile.map((q, m) => m === k ? d : q); hlas(g, 'cil', { cil: k, druh: typ, ma: d.ma, n: d.n, z: i, hotovo: d.ma >= d.n }); }); }
const zbyvaRudy = (g, kov) => g.b.reduce((a, x) => a + (skala(x) && x.kov === kov ? x.ruda : 0), 0), jeRuda = (typ) => KOVY.includes(typ);
// Pro panel: k cíli přidá, jestli je hotový a jestli ještě vůbec jde splnit (železo si hráč může zničit spojením).
export const cileMise = (g) => doplnStav(g).cile.map((c) => ({ ...c, hotovo: c.ma >= c.n, jde: c.ma >= c.n || !jeRuda(c.typ) || c.ma + zbyvaRudy(g, c.typ) >= c.n }));

// ---------- sud s prachem ----------
// Spojení nebo rána na sousedním poli ho nabije, nejvýš jednou za tah (takt). Knot mezi tahy je vždycky 1: vybuchne na konci příštího tahu. Chytne-li během tahu, začíná na 2 a konec toho tahu z něj jeden ubere.
function nabij(g, pole) { if (!g.maSudy) return; for (const j of pole) for (const i of SOUSEDI[j]) { const x = g.b[i]; if (!jeSud(x) || x.knot || x.takt === g.takt) continue; g.b[i] = { ...x, n: x.n + 1, takt: g.takt }; hlas(g, 'naboj', { z: i, n: x.n + 1 }); if (x.n + 1 >= 3) zapal(g, i, 'naboj'); } }
function zapal(g, i, cim = g.zdroj) { const x = g.b[i]; if (x.knot) return; g.b[i] = { ...x, knot: g.vTahu ? 2 : 1 }; if (cim === 'sud') g.stat.sudSudem = (g.stat.sudSudem ?? 0) + 1; hlas(g, 'knot', { z: i, cim }); }
const hori = (g) => g.maSudy && g.b.some((x) => x?.knot);
export const VYBUCH = 2, poleVybuchu = (i) => plocha(i, 1);
function knoty(g) { // konec tahu: co mělo dohořet, vybuchne naráz; sud v dosahu chytne a vybuchne o tah později
  g.vTahu = false; const ted = []; for (let i = 0; i < SQ; i++) { const x = g.b[i]; if (!x?.knot) continue; if (x.knot > 1) g.b[i] = { ...x, knot: x.knot - 1 }; else { ted.push([i, x]); g.b[i] = null; } } if (!ted.length) return; const retez = [];
  for (const [i, x] of ted) { const pred = g.stat.rozbito; g.zdroj = 'sud'; strel(g, [i, i], B.ZA_SUD, true); uklid(g, poleVybuchu(i), VYBUCH, retez); const n = g.stat.rozbito - pred; g.stat.sudu = (g.stat.sudu ?? 0) + 1; g.stat.nejVybuch = Math.max(g.stat.nejVybuch ?? 0, n); if (x.odtazeny) g.stat.nejOdtazeny = Math.max(g.stat.nejOdtazeny ?? 0, n); pokrok(g, 'sudy', 1, i); zapis(g, 'vybuch', { z: i, pole: poleVybuchu(i), id: x.id }); }
  retezec(g, retez); ustal(g); }
// Posuny sudu: na každé sousední pole kromě skály, věci a trámu, i do dutiny. Stojí tah a nepočítají se do „je na desce tah“.
export function posunySudu(g) { const o = []; if (g.maSudy) for (let i = 0; i < SQ; i++) if (jeSud(g.b[i])) for (const j of SOUSEDI[i]) if (!g.b[j] || volny(g.b[j])) o.push([i, j]); return o; }

// Stupeň modulu. Neosazený modul pracuje o stupeň níž, nejméně na prvním.
export const stupen = (g, t) => { const s = g.stroj[t] || 0; return !s ? 1 : g.osazene && !g.osazene.includes(t) ? Math.max(1, s - 1) : s; };
const SILY = pole(POWERUPY, 'sila');
export const sila = (g, t, p) => Math.min(4, SILY[t][stupen(g, t)] * (p?.sila ?? 1));

// ---------- věci ----------
export const polickaVeci = (v) => { const o = []; for (let r = 0; r < v.h; r++) for (let c = 0; c < v.w; c++) o.push(at(v.y + r, v.x + c)); return o; };
function drzi(g, v) { // co věc drží: skála nebo jiná uvězněná věc shora a z boků
  const o = []; for (let c = 0; c < v.w; c++) if (v.y > 0) o.push(at(v.y - 1, v.x + c)); for (let r = 0; r < v.h; r++) { if (v.x > 0) o.push(at(v.y + r, v.x - 1)); if (v.x + v.w < N) o.push(at(v.y + r, v.x + v.w)); } return o; }
// Dodávka: bedna je volná, až když je plná (naplni). Zasypané kolo (posledni) jde vytrhnout až jako poslední, sklad prachu taky a navíc až po splnění cílů.
export const zamcena = (g, v) => (v.naplni && g.ruda < v.naplni) || (v.posledni && g.veci.some((w) => w !== v && !w.venku)) || (!!v.sklad && (g.veci.some((w) => w !== v && !w.venku) || g.cile.some((c) => c.ma < c.n)));
export function volneVeci(g) { const s = odkryteVeci(g); for (const i of s) if (zamcena(g, g.veci[i])) s.delete(i); return s; }
export function odkryteVeci(g) { const zive = g.veci.filter((v) => !v.venku); let volne = new Set(zive.filter((v) => !drzi(g, v).some((i) => skala(g.b[i]))).map((v) => v.i));
  for (let zmena = true; zmena;) { zmena = false; for (const i of volne) if (drzi(g, g.veci[i]).some((j) => vec(g.b[j]) && !volne.has(g.b[j].i))) { volne.delete(i); zmena = true; } } return volne; }
export const drzaky = (g) => { const s = new Set(); for (const v of g.veci) if (!v.venku) for (const i of drzi(g, v)) if (skala(g.b[i])) s.add(i); return s; };

// ---------- pád a dosyp ----------
function pad(g, dosyp = !g.hlavolam) { for (let c = 0; c < N; c++) { let w = N - 1; for (let r = N - 1; r >= 0; r--) { const i = at(r, c), x = g.b[i]; if (skala(x) || pevne(x)) { w = r - 1; continue; } if (x) { if (w !== r) { g.b[at(w, c)] = x; g.b[i] = null; } w--; } }
  if (dosyp && !g.hlavolam) { let dno = -1; for (let r = 0; r < N; r++) { const x = g.b[at(r, c)]; if (x) break; dno = r; } for (let r = dno; r >= 0; r--) g.b[at(r, c)] = { k: 'g', c: vezmi(g, c), id: g.dalsiId++, novy: dno + 1 }; } } }
function ustal(g, tah = []) { // kaskáda: spojení → rány → pád, dokud se něco děje
  pad(g); zapis(g, 'pad');
  for (let vlna = 1; vlna < 60; vlna++) { if (!spoj(g, tah, vlna)) break; tah = []; pad(g); zapis(g, 'pad'); } }
function spoj(g, tah, vlna) { const sk = S(g); if (!sk.length) return false; g.stat.vlna = Math.max(g.stat.vlna, vlna); const rany = new Map(), nove = [], druhy = sk.map((s) => druhPowerupu(s, !!g.stroj.sonar)); let chybi = null;
  sk.forEach((s, n) => { const jenCtverec = s.p.size === 4 && !s.casti.some((x) => x.typ !== 'c'), S = Math.min(3, (s.p.size >= 4 && !jenCtverec ? 2 : 1) + vlna - 1); for (const i of s.p) for (const j of SOUSEDI[i]) if (skala(g.b[j])) rany.set(j, Math.max(S, rany.get(j) ?? 0));
    let t = g.hlavolam ? null : druhy[n], nas = 1; if (t === 'sonar' ? !g.stroj.sonar : t && !g.umi.includes(t)) { chybi ??= t; const nahrada = (t === 'sonar' || s.casti.some((x) => x.typ !== 'c' && x.p.length >= 4)) && g.umi.includes('vrtak') ? 'vrtak' : t !== 'kanarek' && s.casti.some((x) => x.typ === 'c') && g.umi.includes('kanarek') ? 'kanarek' : null; nas = t === 'sonar' && nahrada === 'vrtak' ? 2 : 1; t = nahrada; } /* tvar, který stroj neumí, dá aspoň to jednodušší, co už umí */ const sm = smerSpojeni(s); if (t) nove.push([[...s.p].find((i) => tah.includes(i)) ?? [...s.p][s.p.size >> 1], t, nas, g.kolmo ? (sm === 'v' ? 's' : 'v') : sm]); });
  if (tah.length && sk.length >= 2 && sk.every((s) => s.p.size === 3) && g.zdarma < 4 && g.umi.length > 2) { g.zdarma++; g.tahy++; zapis(g, 'tahZpet'); }
  const pryc = sk.flatMap((s) => [...s.p]), udery = g.maVrata ? [...rany.keys()].filter((i) => bere(g.b[i], 'spojeni')) : [...rany.keys()]; if (g.boss) for (const s of sk) strel(g, [...s.p], vlna === 1 && tah.length ? s.p.size : 1, false, [...s.p].map((i) => g.b[i].c)); /* co hráč složil, střílí každým kamenem, lavina jednou za spojení */ for (const i of pryc) g.b[i] = null; zasah(g, rany, 'spojeni'); nabij(g, pryc);
  for (const [i, t, nas, smer] of nove) { g.b[i] = novyPowerup(g, t, { smer, ...(nas > 1 ? { sila: nas } : {}) }); g.stat.vyrobeno[t] = (g.stat.vyrobeno[t] ?? 0) + 1; }
  zapis(g, 'spojeni', { pryc, rany: udery, nove: nove.map((x) => x[0]), vlna, chybi }); return true; }

// ---------- účinky power-upů ----------
// Každý účinek hned mění desku a vrací zasažené power-upy, které se pak samy odpálí.
function uklid(g, pole, S, retez) { const rany = new Map(), smetene = [], barvy = []; for (const i of pole) { const x = g.b[i]; if (skala(x)) rany.set(i, S); else if (kamen(x)) { smetene.push(i); barvy.push(x.c); g.b[i] = null; } else if (moc(x) && !x.odolna) { retez.push([i, x]); g.b[i] = null; } else if (jeSud(x)) zapal(g, i); } if (g.zdroj !== 'sud') strel(g, smetene, smetene.length, true, barvy); zasah(g, rany); nabij(g, g.maVrata ? pole.filter((i) => !g.b[i]?.vrata || bere(g.b[i], g.zdroj)) : pole); /* rána, která po vratech sklouzla, sud vedle nich nenabije */ }
export function draha(g, i, smer, S, dosah = N) { const pole = []; for (const [a, d] of SMERY[smer]) { let r = R(i) + a, c = C(i) + d; for (let n = 0; ok(r, c) && n < dosah; n++, r += a, c += d) { const j = at(r, c), x = g.b[j]; if (pevne(x)) break; pole.push(j); if (skala(x) && (x.t > S || x.dno)) break; } } return pole; }
export const dosahVrtaku = (g) => g.stroj.tyc || stupen(g, 'vrtak') >= 2 ? N : 3; // krátká tyč, dokud si hráč nekoupí dlouhou
function jizda(g, i, smer, S, retez, dosah) { const pole = draha(g, i, smer, S, dosah); uklid(g, pole, S, retez); return pole; }
const SMERY = { v: [[0, -1], [0, 1]], s: [[-1, 0], [1, 0]], dolu: [[1, 0]] };
export const okoliVzletu = (g, i) => g.stroj.kridla || stupen(g, 'kanarek') >= 2 ? [i, ...SOUSEDI[i]] : [i];
export const poleNaloze = (g, i) => g.stroj.prach || stupen(g, 'naloz') >= 3 ? plocha(i, stupen(g, 'naloz') >= 3 ? 2 : 1) : [i, ...SOUSEDI[i]];
export function plocha(i, z) { const o = []; for (let a = -z; a <= z; a++) for (let d = -z; d <= z; d++) if (ok(R(i) + a, C(i) + d) && !(z === 2 && Math.abs(a) + Math.abs(d) === 4)) o.push(at(R(i) + a, C(i) + d)); return o; }
export function cena(g) { doplnStav(g); // jak dobrá je deska pro cíl mise (míření i bot)
  const volne = odkryteVeci(g), d = drzaky(g); let s = 0; for (const v of g.veci) { if (v.venku || volne.has(v.i)) s += 24; if (v.naplni) s += Math.min(g.ruda, v.naplni) * 2 + (g.ruda >= v.naplni ? 14 : 0); } for (const i of d) s -= g.b[i].t * 6;
  for (let i = 0; i < SQ; i++) { const x = g.b[i]; if (skala(x) && !d.has(i)) s -= x.t * (x.vrata ? VAHA_VRAT : 1.2); }
  if (g.cile.length) for (const c of g.cile) { const ma = Math.min(c.ma, c.n); if (c.typ === 'vrata') s += ma * 10; else if (c.typ === 'sudy') { s += ma * 14; if (c.ma < c.n) for (const x of g.b) if (jeSud(x)) s += x.n * 1.2 + (x.knot ? 6 : 0); } else if (ma < c.n) { const zb = zbyvaRudy(g, c.typ); s += ma * 2.5 + zb * .9 - Math.max(0, c.n - ma - zb) * 8; } else s += ma * 2.5 + 8; }
  if (g.maSudy) s += cenaSudu(g, d); if (g.boss) s += B.cenaBoje(g.boss); return s + g.ruda * .7; }
const VAHA_VRAT = 4; // zavřená vrata, která sama nic nedrží: většinou za nimi něco je
// Sud má cenu podle toho, co by výbuch na jeho místě otevřel, a podle toho, jak daleko to má k nejbližšímu cíli. Odpálit ho naprázdno je ztráta.
function cenaSudu(g, d) { const cile = [...d]; for (let i = 0; i < SQ; i++) if (g.b[i]?.vrata && !d.has(i)) cile.push(i); let s = 0; for (let i = 0; i < SQ; i++) { const x = g.b[i]; if (!jeSud(x)) continue; let v = 0; for (const j of poleVybuchu(i)) { const y = g.b[j]; if (skala(y)) v += (y.vrata ? y.t : Math.min(VYBUCH, y.t)) * (d.has(j) ? 6 : y.vrata ? VAHA_VRAT : 1.2); }
  let dal = 9; for (const j of cile) { const q = Math.max(Math.abs(R(i) - R(j)), Math.abs(C(i) - C(j))); if (q < dal) dal = q; } s += 3 + v * (x.knot ? .85 : .15 + .12 * x.n) - (cile.length ? .5 * Math.max(0, dal - 1) : 0); } return s; }
// Jak slibná je deska pro další tahy: k ceně přičte připravené power-upy a skály u věcí, ke kterým se dá dostat. Hraje podle ní bot i šipka nápovědy.
const MOC = pole(POWERUPY, 'cena');
export function vyhled(g) { let s = cena(g); for (const x of g.b) if (moc(x)) s += MOC[x.t] ?? 0; for (const i of drzaky(g)) if (SOUSEDI[i].some((j) => volny(g.b[j]))) s += 1.1; if (g.maVrata) s += miriNaVrata(g); return s; }
// power-up, který na vrata dosáhne z místa, je pro misi s vraty cennější než ten, který by se musel stěhovat
function miriNaVrata(g) { let s = 0; for (let i = 0; i < SQ; i++) { const x = g.b[i]; if (!moc(x)) continue; const je = (p) => p.some((j) => g.b[j]?.vrata && bere(g.b[j], x.t)); if (x.t === 'vrtak' ? je(draha(g, i, x.smer, sila(g, 'vrtak', x), dosahVrtaku(g))) : x.t === 'naloz' ? je(poleNaloze(g, i)) : x.t === 'kanarek' && g.b.some((y) => y?.vrata && !y.dno)) s += 2; } return s; }
function nejlepsi(g, moznosti) { let top = null; for (const [co, f] of moznosti) { const k = klon(g); f(k); const v = cena(k); if (!top || v > top[1] + 1e-9) top = [co, v]; } return top?.[0]; }
// kam kanárek poletí, až při vzletu narazí do okolí; pro ukázku před odpálením
export function cilPoVzletu(g, i, S) { const k = klon(g); k.zdroj = 'kanarek'; k.b[i] = null; uklid(k, okoliVzletu(k, i), S, []); return cilKanarka(k, S); }
export function cilKanarka(g, S, zdroj = 'kanarek') { const m = []; for (let i = 0; i < SQ; i++) if (skala(g.b[i]) && bere(g.b[i], zdroj)) m.push([i, (k) => zasah(k, new Map([[i, S]]), zdroj)]); return nejlepsi(g, m) ?? null; }
function let1(g, S, cil, retez, z = null) { const t = cil ?? cilKanarka(g, S); if (g.boss && z !== null && (t === null || t === undefined || (cil === undefined && nejlepsi(g, [['skala', (k) => uklid(k, [t], S, [])], ['stroj', (k) => strel(k, [z, z], B.ZA_KANARKA, true)]]) === 'stroj'))) { strel(g, [z, z], B.ZA_KANARKA, true); zapis(g, 'letNaStroj', { z }); return null; } if (t === null || t === undefined) return null; uklid(g, [t], S, retez); return t; }
const barvyNaDesce = (g) => { const n = Array(g.barev).fill(0); for (const x of g.b) if (kamen(x) && x.c >= 0) n[x.c]++; return n; };
function sonar(g, barva, S, retez) { const pole = []; for (let i = 0; i < SQ; i++) if (kamen(g.b[i]) && g.b[i].c === barva) pole.push(i); const rany = new Map(); for (const i of pole) for (const j of SOUSEDI[i]) if (skala(g.b[j])) rany.set(j, S); for (const i of pole) g.b[i] = null; strel(g, pole, pole.length, true, pole.map(() => barva)); zasah(g, rany); nabij(g, pole); return pole; }
// blesk skáče do nejtvrdších skal nejvýš tři pole daleko; při shodě dřív do té, co drží věc
export function cileBlesku(g, z, n, dal = 3) { const d = drzaky(g), v = (i) => Math.max(Math.abs(R(i) - R(z)), Math.abs(C(i) - C(z))); return [...Array(SQ).keys()].filter((i) => skala(g.b[i]) && v(i) <= dal && bere(g.b[i], 'blesk')).sort((a, b) => g.b[b].t - g.b[a].t || d.has(b) - d.has(a) || v(a) - v(b) || a - b).slice(0, n); }
function spojnice(a, b) { const n = Math.max(Math.abs(R(a) - R(b)), Math.abs(C(a) - C(b))), o = []; for (let k = 0; k <= n; k++) o.push(at(Math.round(R(a) + (R(b) - R(a)) * k / (n || 1)), Math.round(C(a) + (C(b) - C(a)) * k / (n || 1)))); return o; }
function zila(g, i, n) { const d = drzaky(g), o = [i]; for (let q = i; o.length < n;) { const dal = SOUSEDI[q].filter((j) => skala(g.b[j]) && !o.includes(j)).sort((a, b) => d.has(b) - d.has(a) || g.b[b].t - g.b[a].t || b - a)[0]; if (dal === undefined) break; o.push(dal); q = dal; } return o; }
// Sonar 2: hráč si barvu vybere (o.barva), do té doby ji určí nejčastější kámen.
export const vybiraBarvu = (g) => stupen(g, 'sonar') >= 2;
// Mazivo: první vrták vezme i sousední řadu (svislý sousední sloupec), tu, která víc pomůže. Vrací pole, odkud druhá jízda vyjede, nebo null; stejně to ukáže i náhled.
const jizdaOd = (g, j, smer, S) => skala(g.b[j]) && (g.b[j].t > S || g.b[j].dno) ? [j] : [j, ...draha(g, j, smer, S, dosahVrtaku(g))];
export function druhaRada(g, i, smer, S = sila(g, 'vrtak')) { const kde = (smer === 'v' ? [[-1, 0], [1, 0]] : [[0, -1], [0, 1]]).map(([a, b]) => [R(i) + a, C(i) + b]).filter(([r, c]) => ok(r, c)).map(([r, c]) => at(r, c)).filter((j) => !pevne(g.b[j])); return nejlepsi(g, kde.map((j) => [j, (k) => { k.zdroj = 'vrtak'; uklid(k, jizdaOd(k, j, smer, S), S, []); }])) ?? null; }
const ma = (g, druh) => g.vyrobek?.druh === druh && g.vyrobek.zbyva > 0;
function spotrebuj(g, info = {}) { g.vyrobek = { ...g.vyrobek, zbyva: g.vyrobek.zbyva - 1 }; hlas(g, 'vyrobek', { druh: g.vyrobek.druh, ...info }); }
function jeden(g, i, x, o, retez) { const S = sila(g, x.t, x) + (o.navic ?? 0), vrat = g.stat.vrat ?? 0; g.zdroj = o.zdroj ?? x.t;
  if (x.t === 'vrtak') { const smer = o.smer ?? x.smer, j = ma(g, 'mazivo') ? druhaRada(g, i, smer, S) : null, pole = jizda(g, i, smer, S, retez, dosahVrtaku(g)); zapis(g, 'vrtak', { z: i, pole, smer });
    if (j !== null) { const p = jizdaOd(g, j, smer, S); spotrebuj(g, { z: j }); uklid(g, p, S, retez); zapis(g, 'vrtak', { z: j, pole: p, smer, mazivo: true }); } if (x.otoceny && (g.stat.vrat ?? 0) > vrat) g.stat.lafetaVrat = (g.stat.lafetaVrat ?? 0) + 1; }
  else if (x.t === 'naloz') { const pole = poleNaloze(g, i); uklid(g, pole, S, retez); zapis(g, 'naloz', { z: i, pole }); }
  else if (x.t === 'kanarek') { const pole = okoliVzletu(g, i); uklid(g, pole, S, retez); zapis(g, 'vzlet', { z: i, pole }); const cil = let1(g, S, skala(g.b[o.cil]) || jeSud(g.b[o.cil]) ? o.cil : undefined, retez, i); if (cil !== null) zapis(g, 'let', { z: i, cil, pole: [cil] }); }
  else if (x.t === 'blesk') { const pole = cileBlesku(g, i, [1, 3, 5, 5, 8, 8, 8][stupen(g, 'blesk')]); uklid(g, pole, S, retez); zapis(g, 'blesk', { z: i, pole }); }
  else { const n = barvyNaDesce(g), pole = sonar(g, (vybiraBarvu(g) ? o.barva : null) ?? n.indexOf(Math.max(...n)), S, retez); zapis(g, 'sonar', { z: i, pole }); } }
function retezec(g, zacatek) { const q = zacatek.slice(); let n = 0; while (q.length && n++ < 60) { const [i, x, o = {}] = q.shift(), r = []; jeden(g, i, x, o, r); q.push(...r); } for (let i = 0; i < SQ; i++) if (g.b[i]?.odolna) { const { odolna, ...x } = g.b[i]; g.b[i] = x; } }

// ---------- dvojice ----------
export const DVOJICE = { 'vrtak+vrtak': 'Ohebný vrták', 'naloz+vrtak': 'Zaražená nálož', 'kanarek+vrtak': 'Nesený vrták', 'kanarek+kanarek': 'Hejno', 'kanarek+naloz': 'Letecký nálet', 'naloz+naloz': 'Propadlá nálož', 'sonar+vrtak': 'Vrtná horečka', 'naloz+sonar': 'Minové pole', 'kanarek+sonar': 'Hejno barvy', 'sonar+sonar': 'Ozvěna nitra', 'blesk+kanarek': 'Drát', 'blesk+vrtak': 'Vrták po žíle', 'blesk+naloz': 'Rozbuška', 'blesk+sonar': 'Zaměření horniny', 'blesk+blesk': 'Zkrat' };
export const klicDvojice = (a, b) => [a, b].sort().join('+');
const D4 = [[0, 1], [1, 0], [0, -1], [-1, 0]];
function trasa(g, i, kroky, S, retez) { const pole = [i]; let r = R(i), c = C(i); for (const [d, n] of kroky) for (let k = 0; k < n; k++) { r += D4[d][0]; c += D4[d][1]; if (!ok(r, c)) return pole; const j = at(r, c), x = g.b[j]; if (pevne(x)) return pole; pole.push(j); if (skala(x) && (x.t > S || x.dno)) return pole; } return pole; }
function trasy() { const o = []; for (let d = 0; d < 4; d++) { o.push([[d, 11]]); for (let l = 1; l <= 9; l += 1) for (const z of [1, 3]) { const e = (d + z) % 4; o.push([[d, l], [e, 11 - l]]); for (let m = 2; m <= 9 - l; m += 2) for (const y of [1, 3]) o.push([[d, l], [e, m], [(e + y) % 4, 11 - l - m]]); } } return o; }
const TRASY = trasy();
function blizkoVeci(g) { const d = [...drzaky(g)]; return (i) => d.length ? Math.min(...d.map((j) => Math.abs(R(i) - R(j)) + Math.abs(C(i) - C(j)))) : 0; }
function dvojice(g, p, a, b, o = {}) { const S = sila(g, a.t, a), key = klicDvojice(a.t, b.t), retez = [], osa = (a.t === 'vrtak' ? a : b).smer; g.zdroj = 'dvojice'; g.stat.dvojic[key] = (g.stat.dvojic[key] ?? 0) + 1; zapis(g, 'dvojice', { z: p, jmeno: DVOJICE[key], klic: key });
  const vzlet = () => { uklid(g, [p, ...SOUSEDI[p]], S, retez); zapis(g, 'vzlet', { z: p, pole: [p, ...SOUSEDI[p]] }); };
  const barva = () => (vybiraBarvu(g) ? o.barva : null) ?? (() => { const n = barvyNaDesce(g); return n.indexOf(Math.max(...n)); })(), kameny = (k, n) => { const bl = blizkoVeci(g); return [...Array(SQ).keys()].filter((i) => kamen(g.b[i]) && g.b[i].c === k).sort((x, y) => bl(x) - bl(y)).slice(0, n); };
  if (key === 'vrtak+vrtak') { const t = nejlepsi(g, TRASY.map((t) => [t, (k) => uklid(k, trasa(k, p, t, S), S, [])])); const pole = trasa(g, p, t, S); uklid(g, pole, S, retez); zapis(g, 'trasa', { z: p, pole }); }
  else if (key === 'naloz+vrtak') { const jed = (k, d, r) => { let q = p, pole = []; for (let rr = R(p) + D4[d][0], cc = C(p) + D4[d][1]; ok(rr, cc); rr += D4[d][0], cc += D4[d][1]) { const j = at(rr, cc); if (pevne(k.b[j])) break; q = j; pole.push(j); if (skala(k.b[j])) break; } uklid(k, pole, S, r); uklid(k, plocha(q, 1), S, r); return [q, pole]; };
    const d = o.smer4 ?? nejlepsi(g, (osa === 'v' ? [0, 2] : [1, 3]).map((d) => [d, (k) => jed(k, d, [])])); const [q, pole] = jed(g, d, retez); zapis(g, 'trasa', { z: p, pole: [p, ...pole] }); zapis(g, 'naloz', { z: q, pole: plocha(q, 1) }); }
  else if (key === 'kanarek+vrtak') { vzlet(); const m = []; for (let i = 0; i < SQ; i++) if (!skala(g.b[i]) && !pevne(g.b[i])) m.push([[i, osa], (k) => jizda(k, i, osa, S, [])]); const [i, s] = nejlepsi(g, m); zapis(g, 'let', { z: p, cil: i, nese: 'vrtak', smer: osa, pole: [] }); uklid(g, [i], S, retez); const pole = jizda(g, i, s, S, retez); zapis(g, 'vrtak', { z: i, pole, smer: s }); }
  else if (key === 'kanarek+kanarek') { vzlet(); for (let n = 0; n < 3; n++) { const cil = let1(g, S, n === 0 ? o.cil : undefined, retez, p); if (cil !== null) zapis(g, 'let', { z: p, cil, pole: [cil] }); } }
  else if (key === 'kanarek+naloz') { vzlet(); const i = o.cil ?? nejlepsi(g, [...Array(SQ).keys()].map((i) => [i, (k) => uklid(k, plocha(i, 1), S, [])])); zapis(g, 'let', { z: p, cil: i, nese: 'naloz', pole: [] }); uklid(g, plocha(i, 1), S, retez); zapis(g, 'naloz', { z: i, pole: plocha(i, 1) }); }
  else if (key === 'naloz+naloz') { for (const d of [0, 2, 4]) { const i = at(Math.min(N - 1, R(p) + d), C(p)); uklid(g, plocha(i, 1), S, retez); zapis(g, 'naloz', { z: i, pole: plocha(i, 1) }); } }
  else if (key === 'sonar+vrtak' || key === 'kanarek+sonar') { const t = key === 'sonar+vrtak' ? 'vrtak' : 'kanarek', kde = kameny(barva(), 6); for (const i of kde) g.b[i] = novyPowerup(g, t, t === 'vrtak' ? { smer: nejlepsi(g, ['v', 's'].map((s) => [s, (k) => jizda(k, i, s, sila(k, t), [])])) } : {}); zapis(g, 'promena', { pole: kde }); for (const i of kde) { const x = g.b[i]; if (!moc(x)) continue; g.b[i] = null; jeden(g, i, x, { zdroj: 'dvojice' }, retez); } }
  else if (key === 'naloz+sonar') { const kde = kameny(barva(), 4); for (const i of kde) g.b[i] = novyPowerup(g, 'naloz', { mina: true, odolna: true }); zapis(g, 'promena', { pole: kde }); }
  else if (key === 'sonar+sonar') { const pole = [...Array(SQ).keys()].filter((i) => !pevne(g.b[i])); uklid(g, pole, 1, retez); zapis(g, 'sonar', { z: p, pole }); }
  else if (key.startsWith('blesk') || key.endsWith('blesk')) { const skaly = [...Array(SQ).keys()].filter((i) => skala(g.b[i])); if (!skaly.length && key !== 'blesk+blesk') { retezec(g, [[p, a], [p, b]]); return; }
    if (key === 'blesk+kanarek') { vzlet(); const bl = blizkoVeci(g), k = skaly.filter((i) => skala(g.b[i])).sort((x, y) => bl(x) - bl(y) || g.b[y].t - g.b[x].t).slice(0, 11), m = []; for (const x of k) for (const y of k) if (x <= y) { const pole = [...new Set([...spojnice(x, y), ...cileBlesku(g, x, 2, 1), ...cileBlesku(g, y, 2, 1)])]; m.push([[x, y, pole], (q) => uklid(q, pole, S, [])]); } if (m.length) { const [x, y, pole] = nejlepsi(g, m); zapis(g, 'let', { z: p, cil: x, nese: 'blesk', pole: [] }); uklid(g, pole, S, retez); zapis(g, 'blesk', { z: x, pole, drat: y }); } }
    else if (key === 'blesk+vrtak') { const d = [...drzaky(g)], od = (d.length ? d : skaly).slice(0, 24), pole = nejlepsi(g, od.map((i) => { const c = zila(g, i, 9); return [c, (q) => uklid(q, c, S, [])]; })); uklid(g, pole, S, retez); zapis(g, 'trasa', { z: p, pole: [p, ...pole] }); }
    else if (key === 'blesk+naloz') { const d = drzaky(g), kde = skaly.sort((x, y) => g.b[y].t - g.b[x].t || d.has(y) - d.has(x) || x - y).slice(0, g.sloj ? 2 : 4); zapis(g, 'blesk', { z: p, pole: kde }); for (const i of kde) { if (g.b[i]?.vrata) zasah(g, new Map([[i, S]])); else if (skala(g.b[i])) rozbij(g, i); uklid(g, plocha(i, 1), 1, retez); zapis(g, 'naloz', { z: i, pole: plocha(i, 1) }); } }
    else if (key === 'blesk+sonar') { const v = (i) => Math.abs(R(i) - R(p)) + Math.abs(C(i) - C(p)), druhy = [...new Set(skaly.map((i) => g.b[i].max))], pole = nejlepsi(g, druhy.map((t) => { const c = skaly.filter((i) => g.b[i].max === t).sort((x, y) => v(x) - v(y) || x - y).slice(0, 12); return [c, (q) => uklid(q, c, S, [])]; })); uklid(g, pole, S, retez); zapis(g, 'sonar', { z: p, pole }); }
    else { const vse = []; for (let i = 0; i < SQ; i++) if (moc(g.b[i]) && !g.b[i].mina) vse.push(i); if (vse.length) { zapis(g, 'blesk', { z: p, pole: vse }); vse.forEach((i, n) => { retez.push([i, g.b[i], { navic: Math.min(3, n + 1) }]); g.b[i] = null; }); } else { const pole = cileBlesku(g, p, 10, N); uklid(g, pole, S, retez); zapis(g, 'blesk', { z: p, pole }); } } }
  retezec(g, retez); }

// Dvojice jsou vylepšení: Spřáhlo 1 spojí vrták, kanárka a nálož, Spřáhlo 2 i sonar a blesk. Bez něj se oba power-upy jen odpálí, každý zvlášť.
export const umiDvojici = (g, a, b) => g.stroj.dvojice >= ([a, b].some((t) => t === 'sonar' || t === 'blesk') ? 2 : 1);

// ---------- akce hráče ----------
const sousedni = (a, b) => Math.abs(R(a) - R(b)) + Math.abs(C(a) - C(b)) === 1;
// odkryté zasypané kolo po každém tahu zasáhne skálu, která nejvíc pomůže (kope: kolik jich je)
function stroje(g) { for (const i of odkryteVeci(g)) { const v = g.veci[i]; if (!v.kope || g.veci.every((w) => w === v || w.venku)) continue; const pole = []; for (let n = 0; n < (v.kope === true ? 2 : v.kope); n++) { const c = cilKanarka(g, 1, 'kolo'); if (c === null) { const s = [...drzaky(g)].find((j) => g.b[j].vrata); if (!pole.length && s !== undefined) { hlas(g, 'sklouznuti', { z: s, zdroj: 'kolo' }); zapis(g, 'stroj', { vec: i, pole }); } break; } pole.push(c); zasah(g, new Map([[c, 1]]), 'kolo'); } if (pole.length) { g.stat.kopalo = (g.stat.kopalo ?? 0) + 1; zapis(g, 'stroj', { vec: i, pole }); ustal(g); } } }
// Začátek tahu: Výdřeva si schová desku, sudy dostanou nový takt.
function zacniTah(g) { if (g.boss) B.zacatekTahu(g); if (ma(g, 'vydreva') && !g.slepy) g.zpet = { ...klon(g), zpet: null }; g.tahy--; if (g.maSudy) { g.takt++; g.vTahu = g.ceka = true; } }
// Sklad prachu: od odkrytí pustí každý třetí tah sud, nejvýš třikrát (v.za = za kolik tahů, v.zbyva = kolik ještě). Vyjede vedle spodní řady skladu na stranu v.strana (jinak vlevo), pak na druhou, pak nahoru; bere místo kameni nebo dutině. Není-li kam, zkusí to každý další tah.
export function mistoSudu(g, v) { const r = v.y + v.h - 1, s = (v.strana ?? -1) < 0 ? [v.x - 1, v.x + v.w] : [v.x + v.w, v.x - 1], m = [...s.map((c) => [r, c]), ...Array.from({ length: v.w }, (_, k) => [v.y - 1, v.x + k])].filter(([a, c]) => ok(a, c)).map(([a, c]) => at(a, c)); return m.find((i) => !g.b[i] || kamen(g.b[i])) ?? null; }
const zbyvaSudu = (v) => v.zbyva ?? (v.sklad === true ? 3 : v.sklad);
function odkryjSklady(g) { const o = odkryteVeci(g); for (const v of g.veci) if (v.sklad && !v.venku && v.za === undefined && o.has(v.i)) v.za = 3; }
function sklady(g) { for (const v of g.veci) { if (!v.sklad || v.venku || v.za === undefined || !zbyvaSudu(v) || --v.za > 0) continue; const i = mistoSudu(g, v); if (i === null) { v.za = 1; continue; } g.b[i] = novySud(g, v.naboj ?? 1, { takt: g.takt }); v.zbyva = zbyvaSudu(v) - 1; v.za = 3; zapis(g, 'sklad', { vec: v.i, z: i, zbyva: v.zbyva }); ustal(g); } }
function poTahu(g) { g.stat.tahu++; if (g.naradi.korunka) g.naradi.korunka = 0; stroje(g); if (g.maSudy) sklady(g); const n = g.stat.rozbito - (g.predTahem ?? 0); g.stat.nejTah = Math.max(g.stat.nejTah, n); g.predTahem = g.stat.rozbito; seber(g);
  if (g.maSudy) { if (g.stav === 'hraje') { const p = g.stat.rozbito; knoty(g); g.stat.nejTah = Math.max(g.stat.nejTah, n + g.stat.rozbito - p); g.predTahem = g.stat.rozbito; seber(g); } g.vTahu = g.ceka = false; }
  if (g.maVrata) { g.stat.nejVrat = Math.max(g.stat.nejVrat ?? 0, (g.stat.vrat ?? 0) - (g.predVraty ?? 0)); g.predVraty = g.stat.vrat ?? 0; g.predPadem = pademVrat(g); } if (g.boss && !g.slepy) B.konecTahu(proBoj(g), (typ, info) => zapis(g, typ, info)); if (g.boss) B.zacatekTahu(g); /* nářadí a trám mezi tahy mají vlastní strop střel */ konec(g); }
const hotovo = (g) => g.boss ? B.porazen(g.boss) : (!g.hlavolam || !g.b.some(kamen)) && !g.tramy.length && g.veci.every((v) => v.venku) && g.cile.every((c) => c.ma >= c.n);
const vyhrano = (g) => { if (!hotovo(g)) return false; g.stav = 'vyhra'; zapis(g, 'vyhra'); return true; };
// čím jde misi dohrát i bez tahů: jen to, co má ještě kam přijít (propadliště nářadí nebere)
const zachrana = (g) => (smiNaradi(g) && ['krumpac', 'bomba', 'dynamit'].some((d) => g.naradi[d] > 0 && g.b.some((x) => (skala(x) && bere(x, d)) || jeSud(x)))) || (ma(g, 'vydreva') && !!g.zpet) || (ma(g, 'cocka') && g.b.some(kamen)) || (ma(g, 'kyselina') && g.b.some((x) => skala(x) && bere(x, 'kyselina') && !(x.vrata && x.t < 2)));
export function konec(g) { if (g.stav !== 'hraje' || vyhrano(g) || g.ceka) return; if (g.maSudy) odkryjSklady(g);
  if (g.tahy <= 0 && hori(g)) { g.ceka = true; for (let n = 0; n < 40 && g.stav === 'hraje' && hori(g); n++) { knoty(g); seber(g); if (g.stav === 'hraje') vyhrano(g); } g.ceka = false; g.predTahem = g.stat.rozbito; if (g.stav !== 'hraje') return; } // zapálené sudy dohoří i po posledním tahu
  if (g.tahy <= 0 && !g.tramy.length && !volneVeci(g).size && !zachrana(g) && !g.b.some((x) => x?.mina)) { g.stav = 'prohra'; zapis(g, 'prohra'); return; } if (g.tahy > 0 && !g.slepy && !g.hlavolam) zajisti(g); }
// Platí na začátku mise i po každé akci: na desce je vždycky tah, neleží na ní hotové spojení a vrata nejsou zaseklá.
function zajisti(g) { if (!maTah(g)) zamichej(g); const v = g.maVrata ? zaseklaVrata(g) : null; if (v) pojistka(g, 'vrata', v); }
export function prohod(g, a, b, o = {}) { // a = kámen, kterým hráč táhl
  doplnStav(g); const x = g.b[a], y = g.b[b]; if (g.stav !== 'hraje' || g.tahy <= 0 || !sousedni(a, b) || !(volny(x) || (!x && jeSud(y))) || !(volny(y) || (!y && jeSud(x)))) return false;
  if (moc(x) && moc(y)) { zacniTah(g); g.b[a] = g.b[b] = null; if (umiDvojici(g, x.t, y.t)) dvojice(g, b, x, y, o); else { zapis(g, 'bezDvojice', { z: b }); retezec(g, [[b, x, {}], [a, y, {}]]); } ustal(g); poTahu(g); return true; }
  const v = (q) => q?.knot ? { ...q, odtazeny: true } : q; // hořící sud, který hráč právě přetáhl
  if (g.tazeni && (moc(x) || moc(y)) && !x.mina && !y.mina) { const p = moc(x) ? b : a, m = moc(x) ? x : y; zacniTah(g); g.b[a] = v(y); g.b[b] = v(x); zapis(g, 'prohozeni', { a, b2: b });
    const stare = new Set(g.b.filter(moc).map((z) => z.id)); if (S(g).length) { spoj(g, [b, a], 1); for (let i = 0; i < SQ; i++) if (moc(g.b[i]) && !stare.has(g.b[i].id)) g.b[i] = { ...g.b[i], odolna: true }; } // co tímtéž tahem vzniklo, to se hned neodpálí
    const dr = moc(x) ? y : x; g.b[p] = null; retezec(g, [[p, m, m.t === 'sonar' && g.stroj.sonar >= 2 && o.barva === undefined && kamen(dr) ? { ...o, barva: dr.c } : o]]); /* Sonar 2 vezme barvu kamene, se kterým se prohodil */ ustal(g); poTahu(g); return true; }
  if (jeSud(x) || jeSud(y)) { zacniTah(g); g.b[a] = v(y); g.b[b] = v(x); zapis(g, 'prohozeni', { a, b2: b, sud: true }); ustal(g, [b, a]); poTahu(g); return true; } // sud jde posunout vždy, i bez spojení
  g.b[a] = y; g.b[b] = x; const jde = S(g).length; g.b[a] = x; g.b[b] = y; if (!jde) return false;
  zacniTah(g); g.b[a] = y; g.b[b] = x; zapis(g, 'prohozeni', { a, b2: b }); spoj(g, [b, a], 1); pad(g); zapis(g, 'pad'); for (let v = 2; v < 60 && spoj(g, [], v); v++) { pad(g); zapis(g, 'pad'); } poTahu(g); return true; }
export function odpal(g, i, o = {}) { doplnStav(g); const x = g.b[i]; if (g.stav !== 'hraje' || !moc(x)) return false; if (x.mina) { if (g.boss) B.zacatekTahu(g); const vse = []; for (let j = 0; j < SQ; j++) if (g.b[j]?.mina) { vse.push([j, g.b[j]]); g.b[j] = null; } retezec(g, vse); ustal(g); seber(g); konec(g); g.predTahem = g.stat.rozbito; return true; }
  if (g.tahy <= 0) return false; zacniTah(g); g.b[i] = null; retezec(g, [[i, x, o]]); ustal(g); poTahu(g); return true; }
// Vrací sloupce pádu: c, sila (jakou udeří), cil (pole skály, nebo null), vozy? (čísla vozíků, které cestou popojedou), vedlejsi? (Podvozek 2: sousední sloupec, o 1 slaběji).
export function popisPadu(g, vi, sTramem = null) { const v = sTramem ?? g.veci[vi], o = [], navic = nabiti(g, vi, v) === null ? 0 : 1, zaklad = v.sila ?? v.h + (g.stroj.podvozek ? 1 : 0); const sloupec = (c, S) => { let cil = null, vozy = null; const videl = new Set(); for (let r = v.y + v.h; r < N && S > 0; r++) { const x = g.b[at(r, c)]; if (pevne(x)) { const kl = x.k + (x.i ?? x.n); if (!videl.has(kl)) { videl.add(kl); S--; if (x.k === 'v' && g.veci[x.i].ujede) (vozy ??= []).push(x.i); } continue; } if (skala(x)) { cil = at(r, c); break; } } return { c, sila: S, cil, ...(vozy ? { vozy } : {}) }; }, S = Math.min(4, zaklad + navic); for (let c = v.x; c < v.x + v.w; c++) o.push(sloupec(c, S));
  if (g.stroj.podvozek >= 2 && S > 1) for (const c of [v.x - 1, v.x + v.w]) if (c >= 0 && c < N) { const { vozy, ...x } = sloupec(c, S - 1); if (x.cil !== null) o.push({ ...x, vedlejsi: true }); } return o; }
// Vozík (ujede -1 | 1): když na něj dopadne pád věci nebo trámu nad ním, popojede o pole do strany. Jen když je tam volno (kámen, power-up, sud nebo dutina, ty si s ním vymění místo); jinak stojí. Stejná funkce to ukáže předem.
export function kamPojede(g, v) { if (!v.ujede || v.venku) return null; const c = v.ujede > 0 ? v.x + v.w : v.x - 1; if (c < 0 || c >= N) return null; const pole = Array.from({ length: v.h }, (_, r) => at(v.y + r, c)); return pole.some((i) => skala(g.b[i]) || pevne(g.b[i])) ? null : { x: v.x + v.ujede, y: v.y, pole }; }
function popojed(g, v) { const k = kamPojede(g, v); if (!k) return false; const od = [v.x, v.y], obsah = k.pole.map((i) => g.b[i]), c = v.ujede > 0 ? v.x : v.x + v.w - 1; k.pole.forEach((i) => { g.b[i] = { k: 'v', i: v.i }; }); obsah.forEach((x, r) => { g.b[at(v.y + r, c)] = x; }); v.x = k.x; zapis(g, 'vozik', { vec: v.i, od, kam: [k.x, k.y] }); return true; }
// Pojistný ventil otevře nejbližší vrata (vzdálenost v krocích, při shodě ta níž a víc vlevo), jakkoli tvrdá. Propadliště vynechá, to prorazí jen pád a sud.
export function vrataVentilu(g, v) { const p = polickaVeci(v); let top = null; for (let i = 0; i < SQ; i++) { if (!g.b[i]?.vrata || g.b[i].dno) continue; const d = Math.min(...p.map((j) => Math.abs(R(i) - R(j)) + Math.abs(C(i) - C(j)))); if (!top || d < top[1] || (d === top[1] && R(i) > R(top[0]))) top = [i, d]; } return top && kridloVrat(g, top[0]); }
function ventil(g, v) { const pole = v.ventil ? vrataVentilu(g, v) : null; if (!pole) return; ranaVrat(g, pole[0], 1, 'ventil'); zapis(g, 'ventil', { vec: v.i, z: pole[0], pole }); }
// Co se stane příště samo, pro šipky na desce: vozík kam popojede (nad = věci, jejichž pád ho pohne), ventil která vrata otevře, sklad za kolik tahů a kam pustí sud, hořící sudy kde vybuchnou.
export function pristiKrok(g) { const o = []; for (const v of g.veci) { if (v.venku) continue; if (v.ujede) { const k = kamPojede(g, v); o.push({ typ: 'vozik', vec: v.i, smer: v.ujede, jede: !!k, kam: k && [k.x, k.y], nad: g.veci.filter((w) => !w.venku && w !== v && popisPadu(g, w.i).some((p) => p.vozy?.includes(v.i))).map((w) => w.i) }); }
  if (v.ventil) { const pole = vrataVentilu(g, v); if (pole) o.push({ typ: 'ventil', vec: v.i, pole }); } if (v.sklad && v.za !== undefined && zbyvaSudu(v)) o.push({ typ: 'sklad', vec: v.i, za: v.za, z: mistoSudu(g, v), zbyva: zbyvaSudu(v) }); }
  for (let i = 0; i < SQ; i++) if (g.b[i]?.knot) o.push({ typ: 'vybuch', z: i, pole: poleVybuchu(i), za: g.b[i].knot }); return o; }
export function nabiti(g, vi, v = g.veci[vi]) { let top = null; for (let c = v.x; c < v.x + v.w; c++) for (let r = v.y - 1; r >= 0 && volny(g.b[at(r, c)]); r--) if (moc(g.b[at(r, c)]) && (top === null || r > R(top))) top = at(r, c); return top; }
function dopad(g, pada, nid) { // sloupce spadnou, udeří a připravený power-up se odpálí
  pad(g, false); zapis(g, 'pad'); const pred = g.stat.rozbito, ruda = g.rudaKovu;
  const rany = new Map(); for (const p of pada) if (p.cil !== null && p.sila > 0) rany.set(p.cil, Math.max(p.sila, rany.get(p.cil) ?? 0)); if (rany.size) { zasah(g, rany, 'pad'); if (g.stroj.klec) for (const k of KOVY) { const n = (g.rudaKovu[k] - ruda[k]) * g.stroj.klec; /* Klec dá rudu z pádu dvakrát, Klec 2 třikrát */ if (n) { g.ruda += n; g.rudaKovu = { ...g.rudaKovu, [k]: g.rudaKovu[k] + n }; } } zapis(g, 'uder', { rany: [...rany.keys()], sila: Math.max(...rany.values()) }); pad(g, false); zapis(g, 'pad'); }
  const vozy = [...new Set(pada.flatMap((p) => p.vozy ?? []))].map((i) => g.veci[i]).sort((a, b) => b.y - a.y); if (vozy.filter((v) => popojed(g, v)).length) { pad(g, false); zapis(g, 'pad'); }
  if (nid !== null) { const i = g.b.findIndex((x) => x?.id === nid); if (i >= 0) { const x = g.b[i]; g.b[i] = null; g.stat.nabito++; retezec(g, [[i, x, x.t === 'vrtak' && x.smer === 's' ? { smer: 'dolu' } : {}]]); } }
  g.stat.nejPad = Math.max(g.stat.nejPad, g.stat.rozbito - pred); if (vyhrano(g)) return; ustal(g); konec(g); g.predTahem = g.stat.rozbito; }
export function vytrhni(g, vi) { doplnStav(g); const v = g.veci[vi]; if (g.stav !== 'hraje' || !v || v.venku || !volneVeci(g).has(vi)) return false; ventil(g, v); const pada = popisPadu(g, vi), nab = nabiti(g, vi), nid = nab === null ? null : g.b[nab].id;
  v.venku = true; g.stat.poradi.push(vi); for (const i of polickaVeci(v)) g.b[i] = null; tezka(g, v, Math.max(0, ...pada.map((p) => p.sila))); zapis(g, 'vytrzeni', { vec: vi, pole: polickaVeci(v) }); dopad(g, pada, nid); return true; }
const tezka = (g, v, S) => { const c = Math.min(N - 1, Math.floor(v.x + v.w / 2 - .01)), i = at(v.y, c); if (g.boss) strel(g, [i, i], 3 * Math.min(4, S || v.h), true); }; // vytažená věc je těžká střela za trojnásobek své síly pádu
// Odkrytá věc se sebere sama. Když je jich volných víc, jde nejdřív ta nejníž: vrchní pak padá do volného a udeří naplno.
export function seber(g) { if (g.auto === false) return; for (let n = 0; n < 20 && g.stav === 'hraje'; n++) { const v = [...volneVeci(g)].map((i) => g.veci[i]).sort((a, b) => b.y + b.h - a.y - a.h || a.i - b.i)[0]; if (!v) return; if (v.tram) naTram(g, v); else vytrhni(g, v.i); } }
function naTram(g, v) { const n = g.dalsiId++, sila = v.h + 1 + (g.stroj.podvozek ? 1 : 0), pole = polickaVeci(v); /* z trámu udeří sloupce o 1 silněji */ v.venku = true; g.stat.poradi.push(v.i); for (const j of pole) g.b[j] = R(j) === v.y ? { k: 't', n } : null; ventil(g, v); tezka(g, v, sila); g.tramy = [...g.tramy, { n, x: v.x, y: v.y, w: v.w, sila }]; zapis(g, 'vytrzeni', { vec: v.i, pole, tram: n }); pad(g); zapis(g, 'pad'); ustal(g); }
// Trám: věc jde ven, sloupce nad ní zůstanou viset na trámu, dokud ho hráč neuvolní. Obojí zdarma.
const naTramu = (tr) => ({ ...tr, h: 1 });
// Kam by věc dopadla, kdyby se uvolnila teď: počítá se, jako by skála, která ji drží, už byla pryč a nechala po sobě, co v ní vězí. nabito = power-up, který by se pádem odpálil.
// Věci, které se tím uvolní níž, jdou ven dřív (stejně jako v seber) a cestu i s tím, co samy prorazí, už mají za sebou. Dosyp a kaskády se nehádají.
export function nahledPadu(g, vi) { const v = g.veci[vi], drzi = drzaky({ ...g, veci: g.veci.map((w) => w === v ? w : { ...w, venku: true }) }), b = g.b.slice(), h = { ...g, b }, kamen = { k: 'g', c: 0, id: -1 }; for (const i of drzi) { const x = g.b[i]; b[i] = x.uvnitr && x.uvnitr !== 'sud' ? { k: 'p', t: x.uvnitr, ...(x.smer ? { smer: x.smer } : {}), id: -2 - i } : kamen; }
  const drive = [...volneVeci(h)].map((i) => g.veci[i]).filter((w) => w !== v && !w.tram && (w.y + w.h > v.y + v.h || (w.y + w.h === v.y + v.h && w.i < vi))).sort((x, y) => y.y + y.h - x.y - x.h || x.i - y.i); if (volneVeci(h).has(vi)) for (const w of drive) { const rany = new Map(); for (const p of popisPadu(h, w.i)) if (p.cil !== null) rany.set(p.cil, Math.max(p.sila, rany.get(p.cil) ?? 0)); for (const i of polickaVeci(w)) b[i] = kamen; for (const [i, S] of rany) b[i] = b[i].t > S ? { ...b[i], t: b[i].t - S } : kamen; }
  return { pad: v.tram ? popisPadu(h, null, { ...v, sila: v.h + 1 + (g.stroj.podvozek ? 1 : 0) }) : popisPadu(h, vi), nabito: nabiti(h, vi) }; }
export const padTramu = (g, n) => { const tr = g.tramy.find((x) => x.n === n); return tr ? popisPadu(g, null, naTramu(tr)) : null; };
export function uvolni(g, n) { doplnStav(g); if (g.boss) B.zacatekTahu(g); const tr = g.tramy.find((x) => x.n === n); if (g.stav !== 'hraje' || !tr) return false; const pada = padTramu(g, n), nab = nabiti(g, null, tr), nid = nab === null ? null : g.b[nab].id; g.tramy = g.tramy.filter((x) => x !== tr); for (let c = tr.x; c < tr.x + tr.w; c++) g.b[at(tr.y, c)] = null; zapis(g, 'uvolneni', { pole: Array.from({ length: tr.w }, (_, k) => at(tr.y, tr.x + k)) }); dopad(g, pada, nid); seber(g); return true; }
// Nářadí nestojí tah. Kolik kusů hráč má, určuje POCTY v mise.mjs. Vrátí pole, která zasáhne, nebo null, když sem nejde.
// Vrata berou od krumpáče a korunky vždy jen jednu ránu a vedlejší pole je vynechá. Sud v dosahu nářadí chytí knot. o.smer 'v' pustí dynamit do řady (Dílna 2).
const kopni = (g, pole, druh) => pole.forEach((j) => { if (g.b[j]?.vrata) zasah(g, new Map([[j, 1]]), druh); else if (skala(g.b[j])) { rozbij(g, j, druh); nabij(g, [j]); } });
const trojice = (i) => [[0, 1], [1, 0]].flatMap(([a, b]) => [-1, 0, -2].map((z) => [0, 1, 2].map((k) => [R(i) + a * (z + k), C(i) + b * (z + k)])).filter((p) => p.every(([r, c]) => ok(r, c))).map((p) => p.map(([r, c]) => at(r, c)))); // tři pole v řadě, která obsahují i
export function cilNaradi(g, druh, i, o = {}) { const x = g.b[i], cil = (j) => (skala(g.b[j]) && bere(g.b[j], druh)) || jeSud(g.b[j]), vedle = (j) => skala(g.b[j]) && !g.b[j].vrata;
  if (druh === 'krumpac') { if (!cil(i)) return null; const st = jeSud(x) ? 1 : g.stroj.krumpac ?? 1; if (st < 2) return [i]; const m = st >= 3 ? trojice(i).map((p) => [i, ...p.filter((j) => j !== i && vedle(j))]).filter((p) => p.length > 1) : SOUSEDI[i].filter(vedle).map((j) => [i, j]); return m.length ? nejlepsi(g, m.map((p) => [p, (k) => kopni(k, p, druh)])) : [i]; }
  if (druh === 'korunka') { if (!skala(x) || !bere(x, druh) || x.t > 2 || g.stat.tahu) return null; if (!(g.stroj.korunka >= 2)) return [i]; const d = drzaky(g); return [i, ...SOUSEDI[i].filter(vedle).sort((a, b) => d.has(b) - d.has(a) || g.b[b].t - g.b[a].t || a - b).slice(0, 2)]; }
  if (druh === 'bomba') { const p = plocha(i, 1).filter(cil); return p.length ? p : null; }
  if (druh === 'dynamit') { const p = Array.from({ length: N }, (_, k) => o.smer === 'v' && g.stroj.dilna >= 2 ? at(R(i), k) : at(k, C(i))).filter(cil); return p.length ? p : null; }
  if (druh === 'tram') { if (g.stroj.tesarna >= 2 && (moc(x) || jeSud(x))) return kamen(g.b[i + N]) ? [i, i + N] : null; return vec(x) && !g.veci[x.i].tram ? polickaVeci(g.veci[x.i]) : null; } return null; }
// Jeden kus nářadí na jeden tah, jinak by šlo misi odbýt hned na začátku. Když tahy dojdou, smí se na záchranu použít všechno, co zbylo.
// Brašnářství 1 zrychlí výtah o tah, Brašnářství 2 dovolí od druhého příjezdu dva kusy na tah. Dřív platil pár hned od prvního příjezdu a finále 64 končilo v 50 % her v šestém tahu.
// Druhá oblast a dál (mise.nabijeni = tahů na kus): výtah posílá nářadí po kusech, první přijede po tolika tazích a každý další po stejném čase. Nevyužité počkají. Ani po posledním tahu nejde použít víc, než kolik přijelo.
// Bez toho plná výbava vyhrála i průměrnému botovi 96 % her a rychlé výhry byly do čtyř tahů (změřeno 23. 12. 2026 na 40 misích).
// Počítají se skutečné příjezdy, ne použité kusy (rozhodl Filip 28. 12. 2026): kdo příjezdy šetří, má druhý kus v tahu zdarma taky. Tři ušetřené příjezdy tak dají čtyři kusy, 1 + 0 + 1 + 1.
const prijezdu = (g) => (g.davek ?? 0) + Math.max(0, prijeloNaradi(g) ?? 0); // kolikrát už výtah s nářadím přijel
const vPaku = (g) => g.naradiVTahu === g.stat.tahu && g.stroj.brasna >= 2 && (g.naradiKusu ?? 1) < 2 && (!g.nabijeni || prijezdu(g) >= 2);
export const tempoNaradi = (g) => !g.nabijeni ? 0 : g.stroj.brasna >= 1 ? g.nabijeni - 1 : g.nabijeni; // po kolika tazích jezdí výtah s nářadím
export const prijeloNaradi = (g) => g.nabijeni ? Math.floor((g.tahy > 0 ? g.stat.tahu : g.stat.tahu - 1) / tempoNaradi(g)) - (g.davek ?? 0) : null; // po posledním tahu už výtah nejede // kolik kusů je připraveno; null = mise nářadí po kusech neposílá
export const naradiZa = (g) => !g.nabijeni || prijeloNaradi(g) > 0 ? 0 : tempoNaradi(g) - g.stat.tahu % tempoNaradi(g); // za kolik tahů přijede další kus
// Trám, který mistři v misi půjčili, je po ruce hned a příjezd nářadí nezabírá (tramHned); jinak by v misi 48A přijel pozdě.
export const smiNaradi = (g, druh = null) => g.nabijeni ? (druh === 'tram' && g.tramHned) || vPaku(g) || prijeloNaradi(g) > 0 : g.tahy <= 0 || g.naradiVTahu !== g.stat.tahu || vPaku(g);
// Kolik kusů nářadí jde použít hned, bez dalšího tahu: co výtah přivezl, k tomu kus do páru z Brašnářství 2 a půjčené trámy. Korunka se nepočítá, má vlastní pravidlo.
export function naradiTed(g) { const tram = g.tramHned ? g.naradi.tram ?? 0 : 0, ost = Object.entries(g.naradi).reduce((a, [n, k]) => a + (n === 'korunka' || (n === 'tram' && g.tramHned) ? 0 : k), 0), ceka = Math.max(0, prijeloNaradi(g) ?? 0), pouzil = g.naradiVTahu === g.stat.tahu, par = g.stroj.brasna >= 2 && (vPaku(g) || (!pouzil && ceka > 0 && prijezdu(g) >= 2)) ? 1 : 0; return tram + Math.min(ost, ceka + par); }
export function pouzij(g, druh, i, o = {}) { doplnStav(g); if (g.boss) B.zacatekTahu(g); if (g.stav !== 'hraje' || !(g.naradi[druh] > 0) || (druh !== 'korunka' && !smiNaradi(g, druh))) return false; const pole = cilNaradi(g, druh, i, o); if (!pole) return false; g.naradi[druh]--; if (druh !== 'korunka') { if (g.nabijeni && !vPaku(g) && !(druh === 'tram' && g.tramHned)) g.davek = (g.davek ?? 0) + 1; g.stat.naradi++; g.naradiKusu = g.naradiVTahu === g.stat.tahu ? (g.naradiKusu ?? 1) + 1 : 1; g.naradiVTahu = g.stat.tahu; }
  if (druh === 'tram' && !vec(g.b[i])) { const n = g.dalsiId++, j = i + N; g.stat.tramu = (g.stat.tramu ?? 0) + 1; g.b[j] = { k: 't', n }; g.tramy = [...g.tramy, { n, x: C(j), y: R(j), w: 1, sila: 1 + (g.stroj.podvozek ? 1 : 0) }]; zapis(g, 'odlozeni', { z: i, pole, tram: n }); return true; } // Tesárna 2: trám vystřídá kámen pod sudem nebo power-upem a drží ho na místě, dokud ho hráč neuvolní
  if (druh === 'tram') { g.stat.tramu = (g.stat.tramu ?? 0) + 1; g.veci[g.b[i].i].tram = true; zapis(g, 'podepreni', { vec: g.b[i].i, pole }); seber(g); konec(g); return true; } // trám se dává k věci předem, podrží sloupce, až se odkryje
  for (const j of pole) if (jeSud(g.b[j])) zapal(g, j, druh);
  if (druh === 'krumpac') { kopni(g, pole, druh); zapis(g, druh, { z: i, pole }); } else if (druh === 'korunka') { kopni(g, [i], druh); if (pole.length > 1) zasah(g, new Map(pole.slice(1).map((j) => [j, 1])), druh); zapis(g, druh, { z: i, pole }); } else { const S = druh === 'dynamit' || g.stroj.bomba >= 2 ? 2 : 1; zasah(g, new Map(pole.map((j) => [j, S])), druh); zapis(g, druh === 'bomba' ? 'naloz' : 'dynamit', { z: i, pole: druh === 'bomba' ? plocha(i, 1) : pole, ...(druh === 'dynamit' ? { smer: o.smer === 'v' && g.stroj.dilna >= 2 ? 'v' : 's' } : {}) }); } return poAkci(g); }
const pademVrat = (g) => (g.stat.vrata?.pad ?? 0) + (g.stat.vrata?.sud ?? 0);
// Nářadí tah nestojí, ale když spustí pád věci nebo sud, vrata otevřená naráz se do úkolu „jedním tahem“ počítají. Vrata, která otevře samo nářadí, ne: úkol by šel koupit bombou.
function poAkci(g) { ustal(g); seber(g); if (g.maVrata) { g.stat.nejVrat = Math.max(g.stat.nejVrat ?? 0, pademVrat(g) - (g.predPadem ?? 0)); g.predPadem = pademVrat(g); } konec(g); g.predTahem = g.stat.rozbito; g.predVraty = g.stat.vrat ?? 0; return true; }
// Lafeta: otočí hotový vrták, zdarma, tolikrát za misi, jaký má stupeň.
export const zbyvaOtoceni = (g) => Math.max(0, (g.stroj.lafeta ?? 0) - (g.stat.otoceno ?? 0));
export function otoc(g, i) { const x = g.b[i]; if (g.stav !== 'hraje' || !moc(x) || x.t !== 'vrtak' || !zbyvaOtoceni(g)) return false; g.stat.otoceno = (g.stat.otoceno ?? 0) + 1; const smer = x.smer === 'v' ? 's' : 'v'; g.b[i] = { ...x, smer, otoceny: true }; zapis(g, 'otoceni', { z: i, smer }); return true; }

// ---------- výrobky (g.vyrobek = {druh, zbyva}) ----------
// Samy: svacina (dva tahy navíc hned), bedna (zazděná nálož hned), mazivo (první vrták). Hráč použije pouzijVyrobek(g, o), nestojí to tah:
//   olej {i: vrata} otevře je i obyčejné spojení · kyselina {pole: až 3 skály} · cocka {pole: až 3 kameny, barva} · kara {c: sloupec} · vydreva {} vrátí poslední tah, i po prohře
// cilVyrobku vrátí pole, kterých se to týká, nebo null, když to nejde; tím se dá kreslit náhled.
export function cilVyrobku(g, o = {}) { const v = g.vyrobek; if (!v?.zbyva) return null; const pole = [...new Set(o.pole ?? [])]; if (v.druh === 'vydreva') return g.zpet && ['hraje', 'prohra'].includes(g.stav) ? [] : null; if (g.stav !== 'hraje') return null;
  if (v.druh === 'olej') return g.b[o.i]?.vrata && !g.b[o.i].dno ? kridloVrat(g, o.i) : null;
  if (v.druh === 'kyselina') return pole.length && pole.length <= 3 && pole.every((i) => skala(g.b[i]) && bere(g.b[i], 'kyselina') && !(g.b[i].vrata && g.b[i].t < 2)) ? pole : null;
  if (v.druh === 'cocka') return pole.length && pole.length <= 3 && o.barva >= 0 && o.barva < g.barev && pole.every((i) => kamen(g.b[i])) ? pole : null;
  if (v.druh === 'kara') return o.c >= 0 && o.c < N && (!g.b[o.c] || kamen(g.b[o.c])) ? [o.c] : null; return null; }
export function pouzijVyrobek(g, o = {}) { const pole = cilVyrobku(g, o), druh = g.vyrobek?.druh; if (!pole) return false; if (druh === 'vydreva') return vratTah(g); spotrebuj(g, { pole });
  if (druh === 'olej') { for (const i of pole) g.b[i] = { ...g.b[i], olej: true }; zapis(g, 'olej', { z: o.i, pole }); return true; }
  if (druh === 'kyselina') { zasah(g, new Map(pole.map((i) => [i, 1])), 'kyselina'); zapis(g, 'kyselina', { z: pole[0], pole }); return poAkci(g); }
  if (druh === 'cocka') { for (const i of pole) g.b[i] = { ...g.b[i], c: o.barva }; zapis(g, 'cocka', { z: pole[0], pole, barva: o.barva }); ustal(g, pole); return poAkci(g); }
  g.maSudy = true; g.b[o.c] = novySud(g, 1, { takt: g.takt }); zapis(g, 'kara', { z: o.c, pole }); return poAkci(g); }
// Výdřeva: všechno zpátky před poslední tah, i nářadí a náhoda, takže stejný tah dopadne stejně.
function vratTah(g) { const { zaznam, slepy } = g, z = klon(g.zpet); for (const k of Object.keys(g)) if (!(k in z)) delete g[k]; Object.assign(g, z, { zaznam, slepy, hlasky: [], zpet: null }); spotrebuj(g); zapis(g, 'vraceni'); return true; }
// Bedna ze skladu: nálož do skály, ke které se jde dostat a je nejblíž věci nebo vratům.
function pridejBednu(g) { const cil = cileMista(g), kde = [...Array(SQ).keys()].filter((i) => skala(g.b[i]) && !g.b[i].vrata && !g.b[i].uvnitr), u = (i) => SOUSEDI[i].some((j) => volny(g.b[j])), dal = kroku(cil), i = kde.sort((a, b) => u(b) - u(a) || dal(a) - dal(b) || g.b[a].t - g.b[b].t || a - b)[0]; if (i === undefined) return; g.b[i] = { ...g.b[i], uvnitr: 'naloz', bedna: true }; spotrebuj(g, { z: i }); }
export function odstrel(g) { // zbylé tahy se po výhře promění v power-upy a odpálí
  if (g.stav !== 'vyhra') return; while (g.tahy > 0) { g.tahy--; const k = []; for (let i = 0; i < SQ; i++) if (kamen(g.b[i])) k.push(i); if (!k.length) break; const i = k[Math.floor(rnd(g) * k.length)], t = rnd(g) < .6 ? 'vrtak' : 'naloz'; g.b[i] = novyPowerup(g, t); zapis(g, 'promena', { pole: [i], odstrel: true }); const x = g.b[i]; g.b[i] = null; retezec(g, [[i, x, { navic: 1 }]]); pad(g, false); zapis(g, 'pad'); } }

// ---------- možné tahy ----------
export function tahyNaDesce(g, jenSpojeni = false) { const o = [], b = g.b, ct = g.umi.includes('kanarek'); for (let i = 0; i < SQ; i++) { if (!volny(b[i])) continue; for (const j of [C(i) < N - 1 ? i + 1 : -1, i + N < SQ ? i + N : -1]) { if (j < 0 || !volny(b[j])) continue; if (moc(b[i]) && moc(b[j])) { o.push([i, j], [j, i]); continue; } if (g.tazeni && !jenSpojeni && (moc(b[i]) || moc(b[j])) && !b[i].mina && !b[j].mina) { o.push(moc(b[i]) ? [i, j] : [j, i]); continue; } if (jeSud(b[i]) || jeSud(b[j])) continue; if (kamen(b[i]) && kamen(b[j]) && b[i].c === b[j].c) continue; const x = b[i], y = b[j]; b[i] = y; b[j] = x; if (shluky(b, ct).length) o.push([i, j]); b[i] = x; b[j] = y; } } return o; }
export const maTah = (g) => g.b.some(moc) || tahyNaDesce(g).length > 0;
function zamichej(g) { const kde = [...Array(SQ).keys()].filter((i) => kamen(g.b[i])), puvodne = kde.map((i) => g.b[i]); for (let p = 0; p < 200; p++) { const k = kde.map((i) => g.b[i]); for (let n = k.length - 1; n > 0; n--) { const m = Math.floor(rnd(g) * (n + 1)); [k[n], k[m]] = [k[m], k[n]]; } kde.forEach((i, n) => { g.b[i] = k[n]; }); if (!S(g).length && tahyNaDesce(g).length) { zapis(g, 'zamichani'); return; } } kde.forEach((i, n) => { g.b[i] = puvodne[n]; }); /* nepomohlo: zpátky, jinak by na desce mohlo zůstat náhodné hotové spojení */ pojistka(g, 'beztahu'); }

// ---------- pojistka: mise se nezasekne ----------
const kroku = (cil) => (i) => cil.length ? Math.min(...cil.map((j) => Math.abs(R(i) - R(j)) + Math.abs(C(i) - C(j)))) : 0;
const chce = (g, typ) => g.cile.some((c) => c.typ === typ && c.ma < c.n);
// kam má hráč mířit: držáky věcí, vrata a železo z cílů, jinak kterákoli skála
function cileMista(g) { const s = drzaky(g); for (let i = 0; i < SQ; i++) { const x = g.b[i]; if (x?.vrata || (x?.kov && chce(g, x.kov))) s.add(i); } return s.size ? [...s] : [...Array(SQ).keys()].filter((i) => skala(g.b[i])); }
// Hra zdarma promění kámen nejblíž cíli na vrták, který na něj dosáhne (nedosáhne-li žádný, prostě ten nejbližší). Propadliště vrták neprorazí, na to dá sud se dvěma náboji.
function pojistka(g, duvod, cil = cileMista(g)) { const kameny = [...Array(SQ).keys()].filter((i) => kamen(g.b[i])), dal = kroku(cil), kde = (kameny.length ? kameny : [...Array(SQ).keys()].filter((i) => g.b[i] === null)).sort((a, b) => dal(a) - dal(b) || a - b); if (!kde.length) return; g.stat.pojistek = (g.stat.pojistek ?? 0) + 1;
  if (duvod === 'vrata' && cil.every((i) => g.b[i].dno)) { const blizko = dal(kde[0]) + 2, z = kde.find((i) => { if (dal(i) > blizko) return false; const x = g.b[i]; g.b[i] = { k: 'sud', n: 2 }; const jde = maTah(g); g.b[i] = x; return jde; }) ?? kde[0]; /* sud nemá vzít poslední tah */ g.maSudy = true; g.b[z] = novySud(g, 2, { takt: g.takt }); zapis(g, 'pojistka', { z, pole: [z], dava: 'sud', duvod }); pad(g, false); if (!maTah(g)) zamichej(g); return; }
  const c = new Set(cil), S = sila(g, 'vrtak'); let i = kde[0], smer = null; for (const q of kde) { smer = ['v', 's'].find((s) => draha(g, q, s, S, dosahVrtaku(g)).some((j) => c.has(j))) ?? null; if (smer) { i = q; break; } } g.b[i] = novyPowerup(g, 'vrtak', { smer: smer ?? 's' }); zapis(g, 'pojistka', { z: i, pole: [i], dava: 'vrtak', duvod }); pad(g, false); }
// Už nejde nijak otevřít poslední potřebná vrata? Vrátí jejich pole, jinak null. Nikdy nehlásí planě: všechno, co by ještě mohlo pomoct, bere jako možné.
// 1. Bez vrat už to nejde: kam se dá od kamenů dojít přes obyčejnou skálu, tam nezbývá žádný držák. 2. Na desce, ve skále ani v ruce není nic, co vrata bere. 3. V žádné komoře nejde power-up složit: chybí tvar, nebo v zavřené komoře čtyři (pět) kameny jedné barvy.
export function zaseklaVrata(g) { const b = g.b, d = drzaky(g), vse = [...Array(SQ).keys()].filter((i) => b[i]?.vrata), drzi = vse.filter((i) => d.has(i)); if (!vse.length || g.tramy.length || volneVeci(g).size) return null; let ceka = d.size > 0 || chce(g, 'vrata') || KOVY.some((k) => chce(g, k)); if (!ceka) return null;
  if (b.some(jeSud) || g.veci.some((v) => !v.venku && v.sklad && zbyvaSudu(v)) || ma(g, 'kara')) return null;
  const komory = [], byl = new Set(); for (let s = 0; s < SQ; s++) { if (!volny(b[s]) || byl.has(s)) continue; const k = new Set([s]), q = [s]; byl.add(s); while (q.length) for (const j of SOUSEDI[q.pop()]) if (!byl.has(j) && !pevne(b[j]) && !b[j]?.vrata) { byl.add(j); k.add(j); q.push(j); } komory.push(k); }
  for (const i of byl) { const x = b[i]; if (skala(x) && (d.has(i) || x.uvnitr === 'sud')) return null; }
  const rana = b.some(moc) || ['krumpac', 'bomba', 'dynamit'].some((n) => g.naradi[n] > 0) || [...byl].some((i) => b[i]?.uvnitr) || komory.some((k) => jdeSlozit(g, k)); // ještě je, nebo může vzniknout něco, co dosáhne i do zavřené skály
  if (muzeSpadnout(g, vse, drzi, byl, rana)) return null; const jina = (drzi.length ? drzi : vse).filter((i) => !b[i].dno); if (!jina.length) return vse.filter((i) => b[i].dno);
  return rana || ma(g, 'olej') || jina.some((i) => b[i].olej) ? null : jina; }
// Stojí nad některými vraty věc, která ještě může spadnout a prorazit je? Nemůže ta, kterou drží zavřená vrata, skála, na kterou už nic nedosáhne, nebo jiná taková věc, ani ta, na kterou nezbývá dost rudy.
function muzeSpadnout(g, vse, zamky, byl, rana) { const vrata = new Set(zamky), okraj = g.stroj.podvozek >= 2 ? 1 : 0, zive = g.veci.filter((v) => !v.venku), stoji = new Set(), jde = (i) => rana || byl.has(i);
  const ruda = g.ruda + (1 + (g.stroj.klec ?? 0)) * g.b.reduce((a, x, i) => a + (skala(x) && jde(i) ? x.ruda : 0), 0); for (const v of zive) if ((v.naplni ?? 0) > ruda || drzi(g, v).some((i) => skala(g.b[i]) && (vrata.has(i) || !jde(i)))) stoji.add(v.i);
  for (let zmena = true; zmena;) { zmena = false; for (const v of zive) if (!stoji.has(v.i) && (((v.posledni || v.sklad) && stoji.size) || drzi(g, v).some((i) => vec(g.b[i]) && stoji.has(g.b[i].i)))) { stoji.add(v.i); zmena = true; } }
  return zive.some((v) => !stoji.has(v.i) && vse.some((i) => R(i) >= v.y + v.h && C(i) >= v.x - okraj && C(i) < v.x + v.w + okraj)); }
function jdeSlozit(g, k) { const rada = (i, d, n) => { for (let m = 0; m < n; m++) { const j = i + d * m; if (j >= SQ || (d === 1 && R(j) !== R(i)) || !k.has(j)) return false; } return true; }, umi = (t) => g.umi.includes(t), pocty = barvyVKomore(g, k), nej = [...k].some((i) => i < N) ? 99 : Math.max(...pocty); // komora až nahoru se dosypává pořád
  for (const i of k) { if (nej >= 4 && umi('vrtak') && (rada(i, 1, 4) || rada(i, N, 4))) return true; if (nej >= 4 && umi('kanarek') && rada(i, 1, 2) && rada(i + N, 1, 2)) return true; if (nej >= 5 && g.stroj.sonar && (rada(i, 1, 5) || rada(i, N, 5))) return true;
    if (nej >= 5 && umi('naloz')) for (const v of [i, i - 1, i - 2]) for (const s of [i, i - N, i - 2 * N]) if (v >= 0 && s >= 0 && R(v) === R(i) && rada(v, 1, 3) && rada(s, N, 3)) return true; } return false; }
const barvyVKomore = (g, k) => { const n = Array(g.barev).fill(0); for (const i of k) if (kamen(g.b[i]) && g.b[i].c >= 0) n[g.b[i].c]++; return n; };
