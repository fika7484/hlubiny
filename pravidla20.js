// Nákupy dvacáté zóny (docs/navrh/oblast-20.md, karty v nakupy20.mjs). Překážky zóny jsou zvlášť v poklop.mjs a dzban.mjs. Žádný obraz.
// Soubor nic nedováží: vnitřek jádra mu předá jadro.mjs přes pripoj(). Všechno v partii se jen nahrazuje, klon stavu je mělký.
let A;
export const pripoj = (vnitrek) => { A = vnitrek; };
const N = 9, SQ = 81, R = (i) => (i / N) | 0, C = (i) => i % N, at = (r, c) => r * N + c, skala = (x) => x?.k === 's', dalka = (a, b) => Math.abs(R(a) - R(b)) + Math.abs(C(a) - C(b));
const kolem = (pole) => [...new Set([...pole].flatMap((i) => A.SOUSEDI[i]))].filter((i) => !pole.includes(i)).sort((a, b) => a - b);
const volnyKamen = (g, i) => A.kamen(g.b[i]) && !A.stoji(g.b[i]) && !g.b[i].bublina && !g.b[i].houba && !A.naTrati(g, i) && !A.zaSklem(g, i);
const nejblizsi = (i, pole) => pole.slice().sort((a, b) => dalka(a, i) - dalka(b, i) || R(a) - R(b) || C(a) - C(b))[0];

// ---------- Nálož 5 ----------
// Sud nebo nálož zapálí, i když leží těsně za okrajem výbuchu. Pod vodu sahá stejně jako výbuch sám.
export const oPoleDal = (g, pole) => kolem(pole).filter((i) => (g.b[i]?.k === 'sud' || (g.b[i]?.k === 'p' && g.b[i].t === 'naloz' && !g.b[i].odolna && A.jdeZapalit(g, i))) && (g.stroj.nepromokavy || !A.mokre(g, i)));
export function zapalDal(g, pole, retez) { const dal = oPoleDal(g, pole); for (const i of dal) { const x = g.b[i]; if (x.k === 'sud') A.zapal(g, i); else { retez.push([i, x]); g.b[i] = null; } } if (dal.length) { g.stat.zapalenoDal = (g.stat.zapalenoDal ?? 0) + dal.length; A.hlas(g, 'jiskraDal', { z: dal[0], pole: dal }); } }

// ---------- Tavicí jádro 3 ----------
// Každá skála vedle přebarvených kamenů dostane jednu ránu, ať se jí jich dotýká kolik chce.
export function narus(g, pole) { const rany = new Map(kolem(pole).filter((i) => skala(g.b[i])).map((i) => [i, 1])); if (rany.size) A.zasah(g, rany, 'jadro'); }

// ---------- Světelná stopa ----------
// g.svetelna = { pole, tah }: pole, která svítí, a číslo tahu, ve kterém spojení na nich dá o ránu víc. Rozsvěcí je vrták a dvojice s vrtákem, jiný power-up přes pole nejede.
export function rozsvit(g, pole) { if (!(g.stroj.stopa > 0)) return; const tah = g.tahem ? g.stat.tahu + 1 : g.stat.tahu, uz = g.svetelna?.tah === tah ? g.svetelna.pole : []; g.svetelna = { tah, pole: [...new Set([...uz, ...pole])].sort((a, b) => a - b) }; }
export const sviti = (g, p) => g.svetelna?.tah === g.stat.tahu && [...p].some((i) => g.svetelna.pole.includes(i));
// Co na desce svítí hráči teď, tedy pro tah, který se chystá.
export const svitiTed = (g) => g.svetelna && g.svetelna.tah >= g.stat.tahu ? g.svetelna.pole : [];

// ---------- nástavec Druhý život ----------
// Po první dvojici v misi zůstane ležet power-up, na který hráč táhl; u Kotle ten druhý. Leží, kde se dvojice potkala, nebo vedle, když tam zbyl stroj.
export function druhyZivot(g, p, odkud, a, b) { if (g.stat.druhyZivot) return; const x = b.t === 'kotel' ? a : b; if (x.t === 'kotel') return; const kde = [p, odkud, ...A.SOUSEDI[p]].find((i) => i !== undefined && !g.b[i] && !A.naTrati(g, i) && !A.zaSklem(g, i)) ?? nejblizsi(p, [...Array(SQ).keys()].filter((i) => volnyKamen(g, i))); if (kde === undefined) return; g.stat.druhyZivot = 1; A.pouzilNastavec(g, 'zivot'); g.b[kde] = A.novyPowerup(g, x.t, { ...(x.smer ? { smer: x.smer } : {}), ...(x.sila ? { sila: x.sila } : {}) }); A.zapis(g, 'druhyZivot', { z: kde, pole: [kde], t: x.t }); }

// ---------- Zvon 4 ----------
// Kde se dvojice zopakuje podruhé: stejný řádek, sloupec z druhé strany. Prostřední sloupec protějšek nemá a na věc, trám, balvan ani poklop dvojice nepadne.
export const naproti = (g, i) => { if (!(g.stroj.zvon >= 4)) return null; const m = at(R(i), N - 1 - C(i)); return m === i || A.pevne(g.b[m]) || A.zaSklem(g, m) ? null : m; };

// ---------- Tesárna 5 ----------
// Dva power-upy vedle sebe těsně nad trámem, které spolu umí dvojici: [levý, pravý], nebo null.
export function dvojiceNaTramu(g, t) { if (!(g.stroj.tesarna >= 5) || t.y < 1) return null; for (let c = t.x; c + 1 < t.x + t.w; c++) { const [i, j] = [at(t.y - 1, c), at(t.y - 1, c + 1)], x = g.b[i], y = g.b[j]; if (A.moc(x) && A.moc(y) && !x.mina && !y.mina && A.umiDvojici(g, x.t, y.t) && A.jdeZapalit(g, i) && A.jdeZapalit(g, j)) return [i, j]; } return null; }

// ---------- Poslední jiskra ----------
// Když dojdou tahy, smí hráč jednou odpálit power-up. Mise na něj počká, dokud nějaký použitelný na desce leží.
export const jiskraCeka = (g) => g.stroj.jiskra > 0 && g.stav === 'hraje' && g.tahy <= 0 && !g.stat.jiskra && !g.boss && !g.duel && !g.hlavolam && g.b.some((x, i) => jdeJiskrou(x) && A.jdePouzit(g, i));
export const jdeJiskrou = (x) => A.moc(x) && !x.mina && x.t !== 'kotel';

// ---------- Hedvičino rozdělení ----------
// Z power-upu na poli i budou dva o stupeň slabší (vys: -1), druhý na nejbližším kameni. Vrátí [i, kam], nebo null.
export function kamRozdelit(g, i) { const x = g.b[i]; if (!(g.stroj.hedvika >= 2) || !A.moc(x) || x.mina || ['kotel', 'jadro'].includes(x.t)) return null; const kam = nejblizsi(i, [...Array(SQ).keys()].filter((j) => j !== i && volnyKamen(g, j) && !A.mokre(g, j))); return kam === undefined ? null : [i, kam]; }
export function rozdel(g, [i, kam]) { const { id, bomba, barvaBomby, lahvicka, navic, ...x } = g.b[i]; g.b[i] = { ...x, id, vys: -1 }; g.b[kam] = { ...x, id: g.dalsiId++, vys: -1 }; g.stat.rozdeleno = (g.stat.rozdeleno ?? 0) + 1; }

// ---------- výrobek Stará mapa ----------
// Než padne první tah, posune jednu věc ve skále o pole. Nová pole musí být obyčejná skála, ta si s věcí vymění místo. Věc se tím nesmí hned uvolnit a poklop ani sloupec pod džbánem ji nedostane.
const poleVeci = (v, x = v.x, y = v.y) => Array.from({ length: v.w * v.h }, (_, k) => at(y + Math.floor(k / v.w), x + k % v.w));
export function smeryMapy(g, vi) { const v = g.veci[vi]; if (g.stav !== 'hraje' || g.stat.tahu || !v || v.venku || v.ujede || v.sklad || v.kope) return []; const stara = poleVeci(v); if (stara.some((i) => g.b[i]?.k !== 'v')) return []; return [[0, -1], [-1, 0], [1, 0], [0, 1]].flatMap(([dx, dy]) => { const x = v.x + dx, y = v.y + dy; if (x < 0 || y < 0 || x + v.w > N || y + v.h > N) return []; const nova = poleVeci(v, x, y), jina = nova.filter((i) => !stara.includes(i)); if (!jina.every((i) => skala(g.b[i]) && !g.b[i].vrata && !g.b[i].prekazka && !A.jeTma(g, i))) return []; if ((g.dzbany ?? []).some((d) => d.stav === 'cesta' && nova.some((i) => C(i) === C(d.rimsa) && R(i) > R(d.rimsa)))) return []; const k = presun(g, v, dx, dy); return A.odkryteVeci(k).has(vi) ? [] : [{ dx, dy, jina }]; }); }
// Deska a věci po posunutí; g se nemění.
function presun(g, v, dx, dy) { const b = g.b.slice(), stara = poleVeci(v), nova = poleVeci(v, v.x + dx, v.y + dy), jina = nova.filter((i) => !stara.includes(i)), volna = stara.filter((i) => !nova.includes(i)), obsah = jina.map((i) => g.b[i]), vec = g.b[stara[0]]; for (const i of nova) b[i] = vec; /* skála přeskočí na protější stranu věci, ve stejném řádku nebo sloupci */ for (const i of volna) { const n = jina.findIndex((j) => dx ? R(j) === R(i) : C(j) === C(i)); b[i] = obsah[n]; } return { ...g, b, veci: g.veci.map((w) => w === v ? { ...w, x: v.x + dx, y: v.y + dy } : w) }; }
// o.i = pole věci, o.kam = kterékoli pole, na které má popojet. Bez o.kam vrátí všechna pole, kam to jde.
export function cilMapy(g, o) { const x = g.b[o.i]; if (x?.k !== 'v') return null; const s = smeryMapy(g, x.i); if (o.kam === undefined) return s.length ? s.flatMap((q) => q.jina) : null; return s.some((q) => q.jina.includes(o.kam)) ? [o.i, o.kam] : null; }
export function posunMapou(g, [i, kam]) { const v = g.veci[g.b[i].i], s = smeryMapy(g, v.i).find((q) => q.jina.includes(kam)), k = presun(g, v, s.dx, s.dy); g.b = k.b; g.veci = k.veci; g.stat.mapou = 1; A.zapis(g, 'staraMapa', { vec: v.i, z: at(v.y, v.x), od: [v.x, v.y], kam: [v.x + s.dx, v.y + s.dy], pole: poleVeci(v, v.x + s.dx, v.y + s.dy) }); }

// ---------- nástavec Ptačí pošta ----------
// Stroj z Kotle a kanárka má posta = { kam: pole, barva }. Při každé práci donese jeden kámen té barvy: na vybrané pole, a když už tam leží, co nejblíž k němu, nejdřív do stejné řady.
export const smiPosta = (g, i) => volnyKamen(g, i) && !A.mokre(g, i);
const nejcastejsi = (g) => { const n = Array(g.barev).fill(0); for (const x of g.b) if (A.kamen(x) && x.c >= 0) n[x.c]++; return n.indexOf(Math.max(...n)); };
// Co hráč nevybral, doplní hra: pole u nejbližší drúzy, kterou chce cíl, a její barva; jinak pole u skály, která drží věc, a nejčastější barva.
export function cilPosty(g, o, p) { if (o && smiPosta(g, o.kam) && o.barva >= 0 && o.barva < g.barev) return { kam: o.kam, barva: o.barva }; const druza = A.prekazkyCile(g).filter((i) => g.b[i]?.prekazka === 'druza'), cile = druza.length ? druza : [...A.drzaky(g)], cil = nejblizsi(p, cile), kam = nejblizsi(cil ?? p, [...Array(SQ).keys()].filter((i) => smiPosta(g, i))); return kam === undefined ? null : { kam, barva: druza.length ? g.b[cil].barva : nejcastejsi(g) }; }
export function dones(g, { kam, barva }) { const cil = [...Array(SQ).keys()].filter((i) => smiPosta(g, i) && dalka(i, kam) <= 3 && g.b[i].c !== barva).sort((a, b) => dalka(a, kam) - dalka(b, kam) || (R(a) !== R(kam)) - (R(b) !== R(kam)) || a - b)[0]; if (cil === undefined) return []; const drzi = new Set([...Array(SQ).keys()].filter((i) => dalka(i, kam) < dalka(cil, kam) || i === cil));
  const vrch = Array.from({ length: N }, (_, c) => { for (let r = 0; r < N; r++) if (g.b[at(r, c)]) return at(r, c); return -1; }), zdroj = [...Array(SQ).keys()].filter((i) => smiPosta(g, i) && g.b[i].c === barva && !drzi.has(i) && vrch[C(i)] >= 0 && Array.from({ length: R(i) - R(vrch[C(i)]) }, (_, k) => at(R(vrch[C(i)]) + k, C(i))).every((j) => !!A.volny(g.b[j]) && !A.jeDzban(g.b[j]))), z = zdroj.sort((a, b) => R(a) - R(b) || dalka(a, kam) - dalka(b, kam) || a - b)[0]; if (z === undefined) return [];
  [g.b[cil], g.b[z]] = [g.b[z], g.b[cil]]; g.stat.posta = (g.stat.posta ?? 0) + 1; A.hlas(g, 'posta', { z, kam: cil, barva, pole: [z, cil] }); return [cil]; }
