// Pravidla osmnácté zóny: Kometa a Souhvězdí. Slovní znění je v docs/navrh/oblast-18.md (K1 až K6, S1 až S5). Žádný obraz.
// Soubor nic nedováží: vnitřek jádra mu předá jadro.mjs přes pripoj(), jinak by se moduly točily v kruhu. Hra i testy volají všechno odsud přes jadro.mjs.
//   mise.komety = [{ draha: [[x, y], …], kde? }]  tři až šest stanovišť v pořadí letu, kde = nad kterým začíná (jinak nad prvním)
//   mise.souhvezdi = [{ hvezdy: [[x, y], …], cary? }]  tři až pět hvězd, cary = dvojice pořadí hvězd [[0, 1], [1, 2]]; bez nich je obrazec uzavřený dokola
//   g.komety = [{ n, draha: [pole], kde, jich, trefena?, trefy? }], trefené stanoviště z dráhy zmizí a zůstane v trefy · g.souhvezdi = [{ n, hvezdy: [pole], sviti: [dílků], ted: [rozsvícena v tomhle tahu], cary, pole: [pole na čarách], hotove? }]
//   g.naNebi = číslo tahu, dokud běží tah (nářadí, výrobky a parťáci tah nestojí, takže nic netrefí ani nerozsvítí), jinak 0
//   Všechno se jen nahrazuje, nikdy nemění na místě, klon stavu je mělký.
let A;
export const pripoj = (vnitrek) => { A = vnitrek; };
const N = 9, SQ = 81, R = (i) => (i / N) | 0, C = (i) => i % N, vDesce = (x, y) => Number.isInteger(x) && Number.isInteger(y) && x >= 0 && y >= 0 && x < N && y < N;
const dal = (a, b) => Math.max(Math.abs(R(a) - R(b)), Math.abs(C(a) - C(b))), okoli = (z, od, po) => [...Array(SQ).keys()].filter((i) => dal(i, z) >= od && dal(i, z) <= po), skala = (x) => x?.k === 's';
export const jeHvezda = (x) => x?.prekazka === 'hvezda';
export const RAN_KOMETY = 3, RAN_CARY = 3, NEJVIC_STANOVIST = 6, NEJVIC_SOUHVEZDI = 2;

// ---------- začátek mise ----------
export function zalozNebe(g, mise, zabrano) {
  if (mise.boss || mise.duel || mise.hlavolam) throw new Error('kometa ani souhvězdí nesmí být v souboji ani v hlavolamu'); g.naNebi = 0;
  if (mise.souhvezdi?.length) { if (mise.souhvezdi.length > NEJVIC_SOUHVEZDI) throw new Error('souhvězdí smějí být v misi nejvýš dvě'); g.maSouhvezdi = true; g.souhvezdi = mise.souhvezdi.map(({ hvezdy, cary }, n) => { const kde = `souhvězdí ${n + 1}`, m = hvezdy?.length; if (!(m >= 3 && m <= 5)) throw new Error(`${kde}: hvězd má být tři až pět`);
    const pole = hvezdy.map(([x, y]) => { const i = y * N + x, p = g.b[i]; if (!vDesce(x, y) || zabrano.has(i) || (p && p.k !== 'g' && p.k !== 's') || p?.vrata || p?.uvnitr || p?.prekazka || p?.ruda || p?.retez || g.stavidla?.includes(i) || g.sita?.includes(i)) throw new Error(`${kde}: hvězda na [${x},${y}] nemá místo`); g.b[i] = { k: 's', t: 1, max: 1, ruda: 0, uvnitr: null, v: i % 9, id: g.dalsiId++, prekazka: 'hvezda', souhvezdi: n }; zabrano.add(i); return i; });
    const dvojice = cary ?? pole.map((_, k) => [k, (k + 1) % m]); if (!dvojice.length || dvojice.some(([a, b]) => a === b || !(a >= 0 && a < m && b >= 0 && b < m)) || pole.some((_, k) => !dvojice.some((d) => d.includes(k)))) throw new Error(`${kde}: čáry mají spojovat všechny hvězdy a jen je`);
    return { n, hvezdy: pole, sviti: pole.map(() => 0), ted: pole.map(() => false), cary: dvojice.map((d) => d.slice()), pole: [...new Set(dvojice.flatMap(([a, b]) => A.spojnice(pole[a], pole[b])))].filter((i) => !pole.includes(i)) }; }); }
  if (mise.komety?.length) { const vzato = new Set(); g.maKomety = true; g.komety = mise.komety.map(({ draha, kde = 0 }, n) => { const jm = `kometa ${n + 1}`; if (!(draha?.length >= 3 && draha.length <= NEJVIC_STANOVIST)) throw new Error(`${jm}: dráha má mít tři až šest stanovišť`); if (!(Number.isInteger(kde) && kde >= 0 && kde < draha.length)) throw new Error(`${jm}: začíná mimo dráhu`);
    const pole = draha.map(([x, y]) => { const i = y * N + x, p = g.b[i]; if (!vDesce(x, y) || p?.k === 'v' || p?.k === 'kos' || p?.k === 'drez' || A.sklouzne(p)) throw new Error(`${jm}: stanoviště na [${x},${y}] nemá místo`); if (vzato.has(i)) throw new Error(`${jm}: stanoviště na [${x},${y}] je v misi dvakrát`); vzato.add(i); return i; }); return { n, draha: pole, kde, jich: pole.length }; }); if (vzato.size > NEJVIC_STANOVIST) throw new Error('stanovišť smí být v misi dohromady nejvýš šest'); } }
// Až s hotovou deskou: co cíle chtějí a jestli nic neleží za sklem dvojčete.
export function zkontrolujNebe(g) { for (const c of g.cile) { if (c.typ === 'kratery') { const je = (g.komety ?? []).reduce((a, k) => a + k.jich, 0); if (c.n > je - 1) throw new Error(`cíl kratery ${c.n}, ale stanovišť je ${je}; jedno musí jít vynechat`); } if (c.typ === 'souhvezdi' && c.n > (g.souhvezdi?.length ?? 0)) throw new Error(`cíl souhvezdi ${c.n}, ale souhvězdí je jen ${g.souhvezdi?.length ?? 0}`); }
  if (g.dvojce && [...(g.komety ?? []).flatMap((k) => k.draha), ...(g.souhvezdi ?? []).flatMap((q) => q.hvezdy)].some((i) => A.zaSklem(g, i))) throw new Error('za sklem dvojčete nesmí být stanoviště ani hvězda'); }

// ---------- kometa ----------
// Nad kterým polem kometa právě je; null = odletěla, nebo v tomhle tahu už spadla.
export const nadCim = (k) => k.draha.length && !k.trefena ? k.draha[k.kde] : null;
// Za kolik tahů bude nad stanovištěm číslo j ve své dráze. Nula = je tam teď.
export const zaKolik = (k, j) => (j - k.kde + k.draha.length) % k.draha.length + (k.trefena ? 1 : 0);
export const dosahKomety = (z) => ({ pole: okoli(z, 0, 1), kruh: okoli(z, 2, 2) });
// Tři rány v poli 3 × 3, jedna skále na šestnácti polích kolem, dohromady jeden zásah. Kruh nebere nic než skálu a kvádr neláme.
function spadni(g, n, chranene) { const k = g.komety.find((q) => q.n === n), z = nadCim(k), draha = k.draha.filter((i) => i !== z), { pole, kruh: okolo } = dosahKomety(z), kruh = okolo.filter((i) => skala(g.b[i]) && g.b[i].prekazka !== 'kvadr'), sily = new Map([...pole.map((i) => [i, RAN_KOMETY]), ...kruh.map((i) => [i, 1])]), retez = [], pred = g.zdroj, odkryto = A.odkryteVeci(g).size;
  g.komety = g.komety.map((q) => q.n === n ? { ...q, draha, kde: draha.length ? q.kde % draha.length : 0, trefy: [...(q.trefy ?? []), z], trefena: true } : q);
  g.zdroj = 'kometa'; for (const i of chranene) if (A.moc(g.b[i])) g.b[i] = { ...g.b[i], odolna: true }; /* power-up z toho spojení a ten, který hráč právě táhne */ if (g.maNastrahy) A.chytne(g, pole); A.uklid(g, [...sily.keys()], sily, retez);
  const t = g.naNebi, uz = g.stat.kometaTah; g.stat.krateru = (g.stat.krateru ?? 0) + 1; if (uz !== t) { g.stat.kometaRad = uz === t - 1 ? g.stat.kometaRad + 1 : 1; g.stat.kometaTah = t; A.nejvic(g, 'nejKometaRad', g.stat.kometaRad); } A.nejvic(g, 'dopademVeci', A.odkryteVeci(g).size - odkryto);
  A.pokrok(g, 'kratery', 1, z); A.zapis(g, 'kometaDopad', { z, pole, kruh, kometa: n }); if (g.souhvezdi) rozzni(g, pole);
  const dalsi = [...(g.maPlyn ? A.mraky(g, pole) : []), ...retez]; if (dalsi.length) A.retezec(g, dalsi); for (const i of chranene) if (g.b[i]?.odolna) { const { odolna, ...x } = g.b[i]; g.b[i] = x; } g.zdroj = pred; }

// ---------- souhvězdí ----------
// Rozsvítí tmavé i svítící hvězdy na polích; když svítí celé souhvězdí, hned vzplane.
function rozzni(g, pole) { const nove = []; g.souhvezdi = g.souhvezdi.map((q) => { if (q.hotove || !q.hvezdy.some((i) => pole.includes(i))) return q; const ma = q.hvezdy.map((i) => pole.includes(i)); q.hvezdy.forEach((i, k) => { if (ma[k]) nove.push({ i, n: q.n, nova: !q.sviti[k] }); }); return { ...q, sviti: q.sviti.map((s, k) => ma[k] ? q.hvezdy.length : s), ted: q.ted.map((s, k) => s || ma[k]), zbyva: Math.min(...q.sviti.map((s, k) => s && !ma[k] && !q.ted[k] ? s : 9)) }; });
  if (!nove.length) return; A.zapis(g, 'hvezdy', { z: nove[0].i, pole: nove.map((h) => h.i), nove }); for (const q of g.souhvezdi) if (!q.hotove && q.sviti.every((s) => s > 0)) vzplan(g, q); }
// Hvězdy zmizí a skála na čarách dostane tři rány jako od Blesku. Jen skála, kameny zůstanou, a plyn se nezapálí, protože mraky zapaluje až řetěz power-upů.
function vzplan(g, q) { for (const i of q.hvezdy) g.b[i] = null; g.souhvezdi = g.souhvezdi.map((s) => s.n === q.n ? { ...s, hotove: true } : s); const pole = q.pole.filter((i) => skala(g.b[i])), pred = g.zdroj; g.zdroj = 'blesk'; A.zasah(g, new Map(pole.map((i) => [i, RAN_CARY])), 'blesk'); g.zdroj = pred;
  g.stat.souhvezdi = (g.stat.souhvezdi ?? 0) + 1; A.nejvic(g, 'nejSouhvezdi', q.hvezdy.length); if (q.zbyva === 1) g.stat.souhvezdiTesne = (g.stat.souhvezdiTesne ?? 0) + 1; A.pokrok(g, 'souhvezdi', 1, q.hvezdy[0]); A.zapis(g, 'souhvezdi', { z: q.hvezdy[0], pole, hvezdy: q.hvezdy, cary: q.cary, n: q.n }); }

// ---------- kdy se co stane ----------
// Hned po každém spojení v tahu, i v lavině: nejdřív svítí hvězdy vedle něj, potom dopadnou komety, zleva.
export function poSpojeni(g, sk, tah, jak, nove) { const spojene = new Set(sk.flatMap((s) => [...s.p]));
  const trefene = (g.komety ?? []).map((k) => ({ n: k.n, z: nadCim(k) })).filter(({ z }) => z !== null && spojene.has(z)).sort((a, b) => C(a.z) - C(b.z) || R(a.z) - R(b.z));
  if (g.souhvezdi) { const u = (s) => vedle(g, s.p); A.nejvic(g, 'nejHvezd', Math.max(...sk.map((s) => u(s).filter((i) => tmava(g, i)).length))); const pole = [...new Set(sk.flatMap(u))]; if (pole.length) rozzni(g, pole); }
  if (!trefene.length) return; A.nejvic(g, 'nejKomet', Math.max(...sk.map((s) => trefene.filter(({ z }) => s.p.has(z)).length))); const chranene = [...nove.map(([i]) => i), ...(jak === 'vymena' ? tah.slice(0, 2) : jak === 'jizda' ? tah.slice(0, 1) : []), ...(g.dvojTah ?? [])]; for (const { n } of trefene) spadni(g, n, chranene); }
const vedle = (g, pole) => [...new Set([...pole].flatMap((i) => A.SOUSEDI[i].filter((j) => jeHvezda(g.b[j]))))], tmava = (g, i) => { const q = g.souhvezdi.find((s) => !s.hotove && s.hvezdy.includes(i)); return !!q && !q.sviti[q.hvezdy.indexOf(i)]; };
// Úplný konec tahu: hvězdám, které se teď nerozsvítily, ubude dílek a kometa přeletí. Trefená se objeví nad dalším stanovištěm, žádné tedy nepřeskočí.
export function konecNebe(g) { g.naNebi = 0; if (g.stav !== 'hraje') return; const zhasle = [], lety = []; let zmena = false;
  if (g.souhvezdi?.some((q) => !q.hotove && q.sviti.some(Boolean))) { zmena = true; g.souhvezdi = g.souhvezdi.map((q) => q.hotove ? q : { ...q, ted: q.ted.map(() => false), sviti: q.sviti.map((s, k) => { if (!s || q.ted[k]) return s; if (s === 1) zhasle.push(q.hvezdy[k]); return s - 1; }) }); if (zhasle.length) g.stat.zhaslo = (g.stat.zhaslo ?? 0) + zhasle.length; }
  if (g.komety?.some((k) => k.draha.length || k.trefena)) { zmena = true; g.komety = g.komety.map((k) => { if (!k.draha.length) return { ...k, trefena: false }; const { trefena, ...q } = k, kam = trefena ? k.kde : (k.kde + 1) % k.draha.length; lety.push({ kometa: k.n, od: trefena ? null : k.draha[k.kde], kam: k.draha[kam] }); return { ...q, kde: kam }; }); }
  if (zmena) A.zapis(g, 'nebe', { zhasle, lety }); }
// Výdřeva: deska se schovala uvnitř zacniTah, takže si nese značky běžícího tahu. Bez toho by nářadí po vrácení platilo jako tah a konec mise by se do dalšího tahu nezkoušel.
export function poVraceni(z) { delete z.naKonec; if (z.naNebi) z.naNebi = 0; if (z.stroj.protizavazi > 0) z.tahem = null; return z; }
export const stavNebe = (g) => ({ ...(g.komety ? { komety: g.komety } : {}), ...(g.souhvezdi ? { souhvezdi: g.souhvezdi } : {}) });

// ---------- náhled a dotyk ----------
// Co udělá výměna a a b hned svým prvním spojením: { komety: [{ n, z, pole, kruh }], hvezdy: [pole], vzplane: [{ n, pole }] }. Laviny neslibuje a co je pod tmou, neříká.
export function nahledNebe(g, a, b) { if (!g.komety && !g.souhvezdi) return null; const k = A.poPohybu(g, a, b), sk = k ? A.S(k) : []; if (!sk.length) return null; const spojene = new Set(sk.flatMap((s) => [...s.p])), komety = (g.komety ?? []).filter((q) => spojene.has(nadCim(q))).map((q) => ({ n: q.n, z: nadCim(q), ...dosahKomety(nadCim(q)) }));
  const hvezdy = g.souhvezdi ? [...new Set([...vedle(k, spojene), ...komety.flatMap((q) => q.pole.filter((i) => jeHvezda(g.b[i])))])] : []; return { komety, hvezdy, vzplane: (g.souhvezdi ?? []).filter((q) => !q.hotove && q.hvezdy.some((i) => hvezdy.includes(i)) && q.hvezdy.every((i, j) => q.sviti[j] || hvezdy.includes(i))).map(({ n, pole }) => ({ n, pole })) }; }
// Hvězda na poli i: { n, k: kolikátá, sviti, z: kolik dílků má }.
export function hvezdaNa(g, i) { const q = g.souhvezdi?.find((s) => !s.hotove && s.hvezdy.includes(i)); if (!q) return null; const k = q.hvezdy.indexOf(i); return { n: q.n, k, sviti: q.sviti[k], z: q.hvezdy.length }; }

// ---------- bot a míření ----------
const chce = (g, typ) => g.cile.some((c) => c.typ === typ && c.ma < c.n);
// Jde jedinou výměnou složit trojici přes pole p? Kámen na řetězu smí být její částí, jen se nehýbe.
export function hotoveSpojeni(g, p) { const b = g.b, barva = (i) => b[i]?.k === 'g' && !b[i].zmrzly && b[i].c >= 0 ? b[i].c : -1, hne = (i) => A.volny(b[i]) && !A.nejdeHnout(g, i); return A.trojice(p).some((T) => T.some((q) => { const [x, y] = T.filter((i) => i !== q), c = barva(x); return c >= 0 && barva(y) === c && hne(q) && A.SOUSEDI[q].some((r) => !T.includes(r) && barva(r) === c && hne(r)); })); }
const svitiSe = (g, i) => A.SOUSEDI[i].some((j) => hotoveSpojeni(g, j));
// Cena pro bota: spojení, které čeká, až kometa přiletí, a hvězdy, které svítí nebo mají spojení hotové. Začít svítit se vyplatí, až je připraveno všechno; to rozhodne bot18.mjs.
const CEKA_KOMETU = [7, 5, 3.5], VAHA_HVEZDY = 5;
export function cenaNebe(g) { let s = 0; if (g.komety) { const w = chce(g, 'kratery') ? 1 : .25; for (const k of g.komety) { const uz = k.draha.length; for (let n = 0; n < Math.min(3, uz); n++) if (hotoveSpojeni(g, k.draha[(k.kde + n) % uz])) s += w * CEKA_KOMETU[n]; } }
  if (g.souhvezdi) { const w = chce(g, 'souhvezdi') ? 1 : .3; for (const q of g.souhvezdi) if (!q.hotove) s += w * VAHA_HVEZDY * q.hvezdy.filter((i, k) => q.sviti[k] > 1 || svitiSe(g, i)).length; } return s; }
// Skála, kterou je potřeba odklidit, aby šlo spojovat na stanovišti a u hvězd; míří na ni power-upy, nářadí i nápověda.
export function skalyNebe(g) { const o = new Set(), uklidit = (i) => { if (skala(g.b[i]) && !A.sklouzne(g.b[i])) o.add(i); }, jde = (i) => A.trojice(i).some((t) => t.every((q) => A.volny(g.b[q])));
  if (g.komety && chce(g, 'kratery')) { const c = g.cile.find((q) => q.typ === 'kratery'), vse = g.komety.flatMap((k) => k.draha), volne = vse.filter(jde); if (volne.length < c.n - c.ma) for (const i of vse) if (!volne.includes(i)) [i, ...A.SOUSEDI[i]].forEach(uklidit); }
  if (g.souhvezdi && chce(g, 'souhvezdi')) for (const q of g.souhvezdi) if (!q.hotove) for (const i of q.hvezdy) if (!A.SOUSEDI[i].some(jde)) A.SOUSEDI[i].forEach(uklidit); return [...o]; }

// ---------- kontrola desky ----------
// Na hotové desce má vrátit prázdný seznam. Zavřené pole = hvězda, pec a věc; obyčejnou skálu hráč odklidí.
export function chybyNebe(g) { const o = [], jm = (i) => `[${C(i)},${R(i)}]`, zavre = (i) => jeHvezda(g.b[i]) || g.b[i]?.prekazka === 'pec', projde = (i) => !zavre(i) && !['v', 'kos', 'drez', 't'].includes(g.b[i]?.k), pritok = (i) => { for (let q = i; q >= 0; q -= N) if (zavre(q)) return false; return true; }, tvary = (i) => A.trojice(i).filter((t) => t.every(projde));
  const stan = (g.komety ?? []).flatMap((k) => k.draha); for (const i of stan) { if (tvary(i).length < 2) o.push(`přes stanoviště ${jm(i)} nevedou dvě různé trojice`); if (!pritok(i)) o.push(`sloupec stanoviště ${jm(i)} nemá přítok shora`); for (const v of g.veci) { if (v.ujede && R(i) >= v.y && R(i) < v.y + v.h && Math.sign(C(i) - v.x) === v.ujede) o.push(`stanoviště ${jm(i)} leží na dráze vozíku`); if (v.sklad && A.mistoSudu(g, v) === i) o.push(`stanoviště ${jm(i)} leží u výstupu skladu`); } }
  if (stan.length && stan.filter((i) => A.trojice(i).some((t) => t.every((q) => A.volny(g.b[q])))).length < 2) o.push('od začátku jdou trefit méně než dvě stanoviště');
  for (const q of g.souhvezdi ?? []) for (const i of q.hvezdy) { const strany = A.SOUSEDI[i].filter((j) => projde(j) && tvary(j).length); if (strany.length < 2) o.push(`hvězda ${jm(i)} nemá dvě strany, kde se vejde trojice`); else if (!strany.some(pritok)) o.push(`u hvězdy ${jm(i)} nemá žádná strana přítok shora`); }
  const n = g.cile.find((c) => c.typ === 'souhvezdi')?.n ?? 0; if (n < (g.souhvezdi?.length ?? 0)) for (const v of g.veci) if (A.drzi(g, v).some((i) => jeHvezda(g.b[i]))) o.push(`věc ${v.typ} drží hvězda souhvězdí, které cíl nechce`); return o; }

// ================ nákupy osmnácté zóny ================
// Vrták 5 a Sonar 5 mají čtyři rány v tabulce power-upů (powerupy.mjs). Průběžný dynamit (stroj.dilna 5) nic navíc nedělá, dynamit věcmi prochází od první Dílny.
const dalka = (a, b) => Math.abs(R(a) - R(b)) + Math.abs(C(a) - C(b)), nejblizsi = (i, pole) => pole.slice().sort((a, b) => dalka(a, i) - dalka(b, i) || R(a) - R(b) || C(a) - C(b));
// Sonar 5: sebraný kámen, který ležel sonaru nejblíž, zůstane duhový; při shodě výš, potom víc vlevo. Jen samotný sonar, ne dvojice.
export function duhovyPoSonaru(g, z, sebrane) { const i = nejblizsi(z, sebrane.filter((j) => !g.b[j]))[0]; if (i === undefined) return; g.b[i] = { k: 'g', c: -2, duha: true, id: g.dalsiId++ }; g.stat.duhovych = (g.stat.duhovych ?? 0) + 1; }
// Tichá ozvěna: skála, která se stranou dotýká některé věci. Prázdné = není u čeho, dva sonary pak udeří jako bez nástavce.
export const skalaUVeci = (g) => [...new Set(g.veci.filter((v) => !v.venku).flatMap((v) => A.polickaVeci(v)).flatMap((i) => A.SOUSEDI[i]))].filter((i) => skala(g.b[i])).sort((a, b) => a - b);
export const RAN_OZVENY = 3;
// Protizávaží a Féďův podkop: jakou silou věc udeří. zaklad už má Podvozek, nabitý power-up i strop čtyř ran.
export const NEJVIC_PADU = 6;
export function silaVeci(g, v, zaklad) { const s = zaklad + (v.podkop ?? 0); return g.druhaVec !== undefined && g.druhaVec === v.i ? Math.min(NEJVIC_PADU, 2 * s) : s; }
// Volá se u každé uvolněné věci, i té na trámu. Počítá se jen uvnitř tahu; co uvolní nářadí mezi tahy, je vždycky první.
export function uvolnena(g, vi) { if (!(g.stroj.protizavazi > 0)) return; const n = (g.tahem?.uvolneno ?? 0) + 1; if (g.tahem) g.tahem = { ...g.tahem, uvolneno: n }; g.druhaVec = n === 2 ? vi : -1; if (n === 2) g.stat.protizavazi = (g.stat.protizavazi ?? 0) + 1; }
export const PODKOP = 2, cilPodkopu = (g, i) => { const v = g.b[i]?.k === 'v' ? g.veci[g.b[i].i] : null; return v && g.stroj.feda >= 2 && !v.venku && !v.podkop && !A.odkryteVeci(g).has(v.i) ? A.polickaVeci(v) : null; };
// Podkova 3: power-up ze skály vyskočí na místo nejbližšího kamene (při shodě výš, potom víc vlevo). Vedle jiného power-upu jen jednou za misi, stejně jako hák a Jonáš; potom bere nejbližší kámen, který vedle žádného není. Co je pod tmou, neprozradí.
export function zeSkaly(g, i) { const x = g.b[i]; if (!(g.stroj.podkova >= 3) || g.stav !== 'hraje' || !skala(x) || x.prekazka || !x.uvnitr || x.uvnitr === 'sud' || A.jeTma(g, i)) return null; const kam = nejblizsi(i, [...Array(SQ).keys()].filter((j) => A.jeMisto(g, j) && !(g.stat.pritazeno && A.uPowerupu(g, -1, j))))[0]; return kam === undefined ? null : [i, kam]; }
export function vytahni(g, [i, kam]) { const x = g.b[i]; if (A.uPowerupu(g, -1, kam)) g.stat.pritazeno = 1; g.b[kam] = A.novyPowerup(g, x.uvnitr, x.smer ? { smer: x.smer } : {}); const { smer, ...y } = x; g.b[i] = { ...y, uvnitr: null }; g.stat.zeSkaly = (g.stat.zeSkaly ?? 0) + 1; A.zapis(g, 'zeSkaly', { z: i, kam, pole: [i, kam] }); }
// Kapesní meteorit: g.meteority = [{ i, za }], dopadne na konci druhého tahu na ukázané pole a dvě pod ním. Bere jen skálu, sud, řetěz a led, kameny nechá. Brouka nepustí a plyn nezapálí, je to výrobek.
export const TAHU_METEORITU = 2, RAN_METEORITU = 2, drahaMeteoritu = (i) => [i, i + N, i + 2 * N].filter((j) => j < SQ);
const zasahne = (g, j) => { const x = g.b[j]; return (skala(x) && A.bere(x, 'meteorit')) || x?.k === 'sud' || A.stoji(x); };
export function cilMeteoritu(g, i) { if (!(i >= 0 && i < SQ) || g.tahy < TAHU_METEORITU) return null; const p = drahaMeteoritu(i); return p.some((j) => zasahne(g, j)) ? p : null; }
export function hodMeteorit(g, i) { g.meteority = [...(g.meteority ?? []), { i, za: TAHU_METEORITU }]; g.stat.meteoritu = (g.stat.meteoritu ?? 0) + 1; A.zapis(g, 'meteoritCeka', { z: i, pole: drahaMeteoritu(i), za: TAHU_METEORITU }); }
export function dopadMeteoritu(g) { const ted = g.meteority.filter((m) => m.za <= 1); g.meteority = g.meteority.filter((m) => m.za > 1).map((m) => ({ ...m, za: m.za - 1 })); for (const { i } of ted) { const pole = drahaMeteoritu(i).filter((j) => zasahne(g, j)); for (const j of pole) if (g.b[j]?.k === 'sud') A.zapal(g, j, 'meteorit'); A.zasah(g, new Map(pole.map((j) => [j, RAN_METEORITU])), 'meteorit'); A.zapis(g, 'meteorit', { z: i, pole: drahaMeteoritu(i) }); A.ustal(g); A.seber(g); } if (ted.length) g.predTahem = g.stat.rozbito; }
// Hvězdárna: hráč si před misí vybere ze dvou rozložení kamenů. Skála, věci, cíle i kameny, které teprve spadnou, jsou v obou stejné.
// Čím je rozložení špatné: málo prvních tahů, trefa komety prvním tahem, nebo souhvězdí hotové už ve druhém.
export function chybyRozlozeni(g, nejmenTahu = 8) { const tahy = A.tahyNaDesce(g, true); if (tahy.length < nejmenTahu) return ['málo tahů']; if (!g.komety && !g.souhvezdi) return []; for (const [a, b] of tahy) { const n = nahledNebe(g, a, b); if (n?.komety.length) return ['kometu jde trefit prvním tahem']; if (!n?.hvezdy.length) continue; if (n.vzplane.length) return ['souhvězdí jde dokončit prvním tahem']; const k = A.klon(g); k.slepy = true; if (A.prohod(k, a, b) && k.stav === 'hraje' && A.tahyNaDesce(k, true).some(([c, d]) => nahledNebe(k, c, d)?.vzplane.length)) return ['souhvězdí jde dokončit druhým tahem']; } return []; }
// Číslo druhého rozložení pro J.zacni(mise, { rozlozeni }), nebo nula, když se žádné dobré nenašlo; hra pak nic nenabídne.
export function druheRozlozeni(mise, volby = {}) { const stejne = JSON.stringify(A.zacni(mise, volby).b.map((x) => x?.k === 'g' ? x.c : -1)); for (let k = 1; k <= 40; k++) { const g = A.zacni(mise, { ...volby, rozlozeni: k, zaznam: false }); if (!chybyRozlozeni(g, mise.nejmenTahu ?? 8).length && JSON.stringify(g.b.map((x) => x?.k === 'g' ? x.c : -1)) !== stejne) return k; } return 0; }
// Hvězdárna 2: jednou před prvním tahem si dva kameny vymění místo, když se tím nic nespojí a na desce zůstane tah.
const jdeSHnout = (g, i) => A.jeMisto(g, i) && g.b[i].c >= 0 && !g.b[i].houba;
export const jdeProhazovat = (g) => g.stav === 'hraje' && g.stroj.hvezdarna >= 2 && !g.stat.tahu && !g.stat.naradi && !g.stat.prohozenoPred && !g.hlavolam;
export function jdeProhoditPred(g, i, j) { if (!jdeProhazovat(g) || i === j || !jdeSHnout(g, i) || !jdeSHnout(g, j) || g.b[i].c === g.b[j].c) return false; const k = { ...g, b: g.b.slice() }; [k.b[i], k.b[j]] = [k.b[j], k.b[i]]; return !A.S(k).length && A.maTah(k); }
export function prohodPred(g, i, j) { if (!jdeProhoditPred(g, i, j)) return false; g.stat.prohozenoPred = 1; [g.b[i], g.b[j]] = [g.b[j], g.b[i]]; A.zapis(g, 'prohozenoPred', { z: i, kam: j, pole: [i, j] }); return true; }
