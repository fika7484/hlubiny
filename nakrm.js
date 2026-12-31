// Nakrm ho k prasknutí: souboj, ve kterém hráč plní strážci břicho (docs/navrh/souboj-nakrm.md). Zóny 11 až 15.
// Tady jsou jen pravidla nad stavem boje, bez obrazu. Jádro o nich neví: volá boss.mjs a ten sem předá, co se týká boje s druh: 'nakrm'.
// Z každého hráčova tahu spadne jeden kámen do sloupce břicha, který patří k třetině desky, kde hráč spojil. Power-up pošle barvu, které smetl nejvíc, z třetiny, kde vybuchl. Nářadí není tah: jen přerovná desku. Dva stejné vedle sebe nebo nad sebou zmizí a strážce ukousne roh desky.
export const N = 9, SLOUPCU = 3;
// Břicho: tři sloupce, pater = kolik kamenů se vejde do jednoho. Číslo přepíná jen měření.
export const BRICHO = { pater: 4 }, mist = () => SLOUPCU * BRICHO.pater;
// Kusy desky, které může strážce ulomit: v každé třetině jeden, všechny na horním kraji, odkud Beran naráží. Levý roh, prostředek kraje a pravý roh, každý má tři pole. Kdo přijde o všechny, prohrál. V kódu se jim říká rohy.
export const ROHY = [[0, 1, 9], [4, 3, 5], [8, 7, 17]], ROH_TRETINA = [0, 1, 2];
export const tretina = (i) => Math.floor(i % N / 3);
const nahoda = (b, n) => { b.semeno = Math.imul(b.semeno ^ b.semeno >>> 15, 0x2c1b3c6d) + 0x9e3779b9 >>> 0; return (b.semeno >>> 8) % n; }; // vlastní náhoda strážce, kameny pro hráče na ní nezávisí

// ---------- břicho ----------
// bricho[t] = kameny ve sloupci t odspodu nahoru, číslo barvy
export const snedeno = (b) => b.bricho.reduce((a, s) => a + s.length, 0), plny = (b, t) => b.bricho[t].length >= BRICHO.pater, porazen = (b) => snedeno(b) >= mist(), prohral = (b) => b.pryc.length >= ROHY.length;
// O který roh jde ve třetině t: vlastní, a když tam žádný nezbyl, nejbližší. −1 = už není žádný.
export const rohPro = (pryc, t) => [0, 1, 2].filter((r) => !pryc.includes(r)).sort((a, b) => Math.abs(ROH_TRETINA[a] - t) - Math.abs(ROH_TRETINA[b] - t) || a - b)[0] ?? -1;
// Obrana je u všech pěti strážců stejná: kolik svítících kamenů hráč smete, spojením, power-upem i nářadím dohromady. Od plan.stopka výš strážce zastaví úplně, od plan.aspon ho jen zbrzdí: zlatý kus desky praskne a prasklý se příště ulomí.
// Proti rozběhu tak jde vždycky něco dělat, ale ne vždycky zadarmo; bez toho pozorný hráč nemohl prohrát (měřeno 30. 12. 2026).
const okrajem = (b) => DOTYK.sikmo || b?.plan?.sch === 'silne'; // v Silném poli se nově spadlé kameny cítí i přes roh
// S čím by se kámen barvy potkal, kdyby teď spadl do sloupce t: [[sloupec, patro], …]. Prázdné = bezpečné místo.
// Dotyk rohem se nepočítá, stejně jako na desce. Volné místo má nejvýš tři sousedy a barev je pět, takže se do něj vždycky nějaká vejde a břicho se nemůže zaseknout. DOTYK.sikmo ho přidá, jen pro měření.
export const DOTYK = { sikmo: false };
export function potka(bricho, t, barva, sikmo = DOTYK.sikmo) { const v = bricho[t].length; if (v >= BRICHO.pater) return []; return okolo(t, v, sikmo).filter(([s, p]) => bricho[s]?.[p] === barva); }
// Kam kámen spadne: tam, kde je víc spojených kamenů. Půl na půl = vybere se strana, kde se nic nestane, jinak levá.
export function kamSpadne(bricho, pole, barva) { const n = [0, 0, 0]; for (const i of pole) n[tretina(i)]++; const nej = Math.max(...n), m = [0, 1, 2].filter((t) => n[t] === nej); return m.find((t) => bricho[t].length < BRICHO.pater && !potka(bricho, t, barva).length) ?? m.find((t) => !potka(bricho, t, barva).length) ?? m[0]; }
// Z jednoho tahu spadne vždycky jen jeden kámen. Když hráč spojí dvě skupiny naráz, je to ta s kamenem, kterým táhl (tazeny = pole, kde skončil).
export const vyberSousto = (bricho, skupiny, tazeny) => { const s = skupiny.find((x) => x.p.has(tazeny)) ?? skupiny[0]; return { t: kamSpadne(bricho, [...s.p], s.k), barva: s.k, s }; };
// Kámen spadne do sloupce t. Vrací, co se stalo: { t, patro, barva }, { t, barva, plno } nebo { …, zmizely: [[sloupec, patro], …], dal: [stejně zapsaná dvojice, která se potkala až klesnutím, …] }.
export function spadni(bricho, t, barva, sikmo = DOTYK.sikmo) { const patro = bricho[t].length; if (patro >= BRICHO.pater) return { t, barva, plno: true }; const s = potka(bricho, t, barva, sikmo); bricho[t].push(barva); if (!s.length) return { t, patro, barva }; const zmizely = [[t, patro], ...s], dal = []; vyndej(bricho, zmizely); for (let k = stejne(bricho); k; k = stejne(bricho)) { dal.push(k); vyndej(bricho, k); } return { t, patro, barva, zmizely, dal }; }
// Které kameny z břicha tímhle tahem zmizí, na místech, kde teď leží: první dotyk, další dvojice, které se potkají po sesunutí, i to, co způsobí strážcova změna. Příchozí kámen je 'novy'. Na obrazovce tak svítí všechno, o co hráč přijde (Codex, Hořák H07).
export function ktereZmizi(bricho, sousto, zmena) { const id = bricho.map((s, t) => s.map((_, p) => [t, p])), pryc = [], dopad = (x, kus) => { id[x.t].push(kus); for (const kde of x.zmizely ? [x.zmizely, ...x.dal] : []) { for (const [s, p] of kde) pryc.push(id[s][p]); vyndej(id, kde); } }; if (sousto && !sousto.plno && !sousto.pryc) dopad(sousto, 'novy'); if (zmena) { const kus = id[zmena.odkud ?? zmena.t].pop(); if (!zmena.vyskocil) dopad(zmena, kus); } return pryc; }
export const vyndej = (bricho, kde) => { for (const [s, p] of [...kde].sort((x, y) => y[1] - x[1])) bricho[s].splice(p, 1); }; // co leželo nad nimi, klesne
// Kam kámen opravdu dopadne, když strážce zrovna něco dělá: výhybka a magnet ho pošlou jinam, žhavý sloupec a plát ho dovnitř nepustí (pryc). odkud = pruh, ze kterého přiletěl, když skončil jinde.
export function dopadni(b, bricho, t, barva) { const p = b.plan, kam = p && SCHOPNOSTI[p.sch].kam?.(p, t, barva), cil = kam?.t ?? t; if (kam?.pryc) return { t, barva, pryc: kam.pryc }; const o = spadni(bricho, cil, barva, okrajem(b)); return cil === t ? o : { ...o, odkud: t }; }
// Dva stejné, kteří se potkali až klesnutím. Zmizí taky, ale druhý roh to nestojí.
function stejne(bricho) { for (let s = 0; s < SLOUPCU; s++) for (let p = 0; p < bricho[s].length; p++) { const c = bricho[s][p]; const k = okolo(s, p).find(([x, y]) => bricho[x]?.[y] === c); if (k) return [[s, p], k]; } return null; }
const okolo = (s, p, sikmo = DOTYK.sikmo) => [[s - 1, p], [s + 1, p], [s, p - 1], [s, p + 1], ...(sikmo ? [[s - 1, p - 1], [s + 1, p - 1], [s - 1, p + 1], [s + 1, p + 1]] : [])];

// ---------- který tah je bezpečný ----------
// Spojení na desce stejně, jak je hledá jádro (shluky), jen bez duhových kamenů. Shodu hlídá test.
export function spojeni(barvy, ctverce = true) { const casti = []; let out = []; for (let i = 0; i < 81; i++) { const k = barvy[i]; if (!(k >= 0)) continue; const r = Math.floor(i / N), c = i % N;
    if (!(c > 0 && barvy[i - 1] === k)) { let n = 1; while (c + n < N && barvy[i + n] === k) n++; if (n >= 3) casti.push([k, Array.from({ length: n }, (_, x) => i + x)]); }
    if (!(r > 0 && barvy[i - N] === k)) { let n = 1; while (r + n < N && barvy[i + n * N] === k) n++; if (n >= 3) casti.push([k, Array.from({ length: n }, (_, x) => i + x * N)]); }
    if (ctverce && r < N - 1 && c < N - 1 && barvy[i + 1] === k && barvy[i + N] === k && barvy[i + N + 1] === k) casti.push([k, [i, i + 1, i + N, i + N + 1]]); }
  for (const [k, pole] of casti) { const p = new Set(pole), s = out.filter((x) => x.k === k && pole.some((i) => x.p.has(i))); for (const o of s) o.p.forEach((i) => p.add(i)); out = out.filter((x) => !s.includes(x)); out.push({ k, p }); } return out; }
const hybny = (x) => (x?.k === 'g' || x?.k === 'p') && !x.retez && !x.zmrzly && !x.lep, barvyDesky = (g) => g.b.map((x) => x?.k === 'g' ? x.c : -9);
// Co pošle do břicha výměna, při které hráč táhne kámen z pole a na pole b: { a, b, t, barva, …, dotek, skupin }, nebo null, když se nic nespojí.
function vymena(g, barvy, ct, a, b) { [barvy[a], barvy[b]] = [barvy[b], barvy[a]]; const sk = spojeni(barvy, ct); [barvy[a], barvy[b]] = [barvy[b], barvy[a]]; if (!sk.length) return null; const bricho = g.boss.bricho.map((s) => s.slice()), { t, barva } = vyberSousto(bricho, sk, b), s = dopadni(g.boss, bricho, t, barva); return { a, b, ...s, dotek: !!s.zmizely, skupin: sk.length, smete: [...new Set(sk.flatMap((x) => [...x.p]))] }; }
const jdou = (g, a, b) => g.b[a]?.k === 'g' && g.b[b]?.k === 'g' && hybny(g.b[a]) && hybny(g.b[b]) && g.b[a].c !== g.b[b].c;
export const coSpadne = (g, a, b) => jdou(g, a, b) ? vymena(g, barvyDesky(g), g.umi.includes('kanarek'), a, b) : null;
// Všechny výměny, které na desce něco spojí. Když spojí dvě skupiny, záleží, kterým z obou kamenů hráč táhne, a výměna je tu dvakrát. Power-upy tu nejsou.
export function tahyDoBricha(g) { const barvy = barvyDesky(g), ct = g.umi.includes('kanarek'), o = []; for (let i = 0; i < 81; i++) for (const j of [i % N < N - 1 ? i + 1 : 81, i + N]) { if (j > 80 || !jdou(g, i, j)) continue; const x = vymena(g, barvy, ct, i, j); if (x) o.push(x); if (x?.skupin > 1) o.push(vymena(g, barvy, ct, j, i)); } return o; }
export const jeBezpecny = (g) => tahyDoBricha(g).some((x) => !x.dotek);
// První desku bere jádro z mise, ne ze semínka. Souboj má mít pokaždé jinou, proto se mise zakládá takhle: J.zacni(sDeskou(mise, seed), { seed, … }).
export const sDeskou = (mise, seed) => ({ ...mise, rozlozeni: seed });

// ---------- stav boje ----------
// plan = ohlášený rozběh { t: svítící třetina, za: za kolik hráčových tahů narazí, drzi: už ho zastavil } · klid = kolik tahů si ještě odpočine · naposled = kam se rozbíhal minule · pryc = ztracené rohy v pořadí · dotek = třetina, nad kterou se potkali dva stejní, nebo −1 · smeteno = co tímhle tahem smetl power-up: { t, pocty podle barev, pred: břicho před ním, o: co z toho spadlo } · vybuch = co spadlo z posledního power-upu, pro náhled pod prstem · spadlo = v tomhle tahu už něco spadlo
// Nářadí v tomhle souboji: po každém použití se čeká stejně dlouho. Jinde jezdí výtah podle pevného rozvrhu a po použití pak ukazuje pokaždé jiné číslo. b.naradi = od kolikátého tahu jde zase použít.
const tempo = (g) => g.nabijeni - (g.stroj.brasna >= 1 ? 1 : 0);
export const naradiZa = (g) => Math.max(0, g.boss.naradi - g.stat.tahu);
// Blesk bije jen do skály a ta tu není, tah s ním by propadl. Proto v tomhle souboji nevzniká. Platí na začátku i po návratu do rozehraného (hra.mjs, spust).
export const omezStroj = (stroj) => ({ ...stroj, blesk: 0 });
export function novy(def, g, semeno = g.rnd) { const d = def.nakrm; g.stroj = omezStroj(g.stroj); return { klic: def.klic, druh: 'nakrm', bricho: [[], [], []], pryc: [], praskle: [], sila: { ...d.sila }, pomoc: d.pomoc ?? 100, nejvic: 0, posledni: '', smeteno: null, vybuch: null, schopnosti: d.schopnosti.map((x) => x[0]), od: d.schopnosti.map((x) => x[1]), prvni: d.prvni, odpocinek: d.odpocinek.slice(), plan: null, klid: 0, naposled: -1, dotek: -1, spadlo: false, spojeno: false, kolo: 0, michano: 0, naradi: tempo(g), semeno: ((Number(semeno) || 1) ^ 0x5bd1e995) >>> 0, tahu: g.tahy }; }
export const klon = (b) => ({ ...b, bricho: b.bricho.map((s) => s.slice()), schopnosti: b.schopnosti.slice(), od: b.od.slice(), odpocinek: b.odpocinek.slice(), pryc: b.pryc.slice(), praskle: b.praskle.slice(), sila: { ...b.sila }, plan: b.plan && { ...b.plan, ...(b.plan.ids ? { ids: b.plan.ids.slice() } : {}) }, smeteno: b.smeteno && { ...b.smeteno, pocty: b.smeteno.pocty.slice() } });
export const schopnostTed = (b) => b.plan?.sch ?? b.schopnosti[0]; // která schopnost je právě ohlášená
export const zacatekTahu = (g) => { g.boss.spadlo = g.boss.spojeno = false; g.boss.smeteno = null; }; // dotek maže až konecTahu: tah nanečisto ho nevolá a bot by o ztraceném rohu nevěděl
// Co hráč sám spojil, tah = [kam táhl, odkud]. Lavinu sem jádro neposílá, ta do břicha nic nedá a nic nezastaví. Když táhl power-upem, pošle kámen až výbuch.
export function spojil(g, skupiny, tah = []) { const b = g.boss; pricti(g, b.plan, skupiny.flatMap((x) => [...x.p])); if (b.spojeno) return []; if (b.smeteno) { b.bricho = b.smeteno.pred; b.smeteno = null; b.dotek = -1; } /* co hráč sám spojil, má přednost před tím, co smetl power-up: barvu i místo vybírá spojením, i když v tomtéž tahu něco vybuchlo */ b.spojeno = true; const { t, barva, s } = vyberSousto(b.bricho, skupiny, tah[0]); return [['sousto', polkni(b, t, barva, [...s.p])]]; }
// Co smetl power-up. Jeden tah jich může smést víc po sobě, proto se kámen po každém výbuchu vybere znovu z celého součtu; do záznamu ho napíše až konecTahu. Nářadí není tah, do břicha nic nepošle a rozběh nezastaví.
export function smetl(g, pole, powerup, barvy) { const b = g.boss; if (!powerup) { const p = b.plan; if (!p || !SCHOPNOSTI[p.sch].pole) return []; pricti(g, p, pole); return [['ubral', { t: p.t, sm: p.sm }]]; } if (!barvy) return []; pricti(g, b.plan, pole); if (b.spojeno) return []; const q = b.smeteno ??= { t: tretina(g.mistoTahu ?? pole[0]), pocty: [], pred: b.bricho, z: g.mistoTahu ?? pole[0], o: null }; barvy.forEach((c) => { if (c >= 0) q.pocty[c] = (q.pocty[c] ?? 0) + 1; }); const nej = Math.max(0, ...q.pocty.filter(Boolean)); if (!nej) return [];
  const m = [...q.pocty.keys()].filter((c) => q.pocty[c] === nej), barva = m.find((c) => !potka(q.pred, q.t, c).length) ?? m[0]; /* stejně od dvou barev: ta, která se nepotká */ b.bricho = q.pred.map((s) => s.slice()); b.dotek = -1; b.vybuch = q.o = polkni(b, q.t, barva, [q.z]); return []; }
// Kolik kamenů potkání smazalo a jestli se dotkly jen rohem (Silné pole). Karta po prohře z toho řekne, co vzalo poslední kus desky (Codex, Kovaný potřetí X02).
const potkani = (o) => ({ jak: 'dotek', kolik: o.zmizely.length + 2 * (o.dal?.length ?? 0), rohem: o.zmizely.slice(1).every(([s, p]) => s !== o.t && p !== o.patro) });
function polkni(b, t, barva, z) { const o = { ...dopadni(b, b.bricho, t, barva), z }; b.spadlo = true; if (o.zmizely) { b.dotek = o.t; b.stret = potkani(o); } if (b.plan) o.sm = b.plan.sm; return o; }
// Každé nářadí spustí stejně dlouhé čekání na další kus, i to, které nic nesmete (brus, hák, podkova).
export const pouzito = (g) => { g.boss.naradi = g.stat.tahu + tempo(g); };
// Co se spojí jen díky nářadí nebo parťákovi, není tah: do břicha nic nespadne, svítící kameny se ale do obrany počítají.
export function spojiloNaradi(g, pole) { const p = g.boss.plan; if (!p || !SCHOPNOSTI[p.sch].pole) return []; pricti(g, p, pole); return [['ubral', { t: p.t, sm: p.sm }]]; }
// kolik svítících kamenů právě zmizelo; pole = co hráč smetl
function pricti(g, p, pole) { const je = p && SCHOPNOSTI[p.sch].pole; if (je) p.sm += pole.filter((i) => je(p, i, g)).length; }
// Kolik má hráč proti ohlášenému útoku splněno. U ohně a kladiva se to nečte z tahů, ale z desky a z břicha.
export const splneno = (g, p = g.boss.plan) => !p ? 0 : SCHOPNOSTI[p.sch].mer?.(p, g) ?? p.sm;
// Která pole desky teď svítí.
export const svitici = (g, p = g.boss.plan) => { const je = p && SCHOPNOSTI[p.sch]?.pole; return je ? [...Array(81).keys()].filter((i) => g.b[i]?.k !== 'b' && je(p, i, g)) : []; };

// ---------- schopnosti ----------
// Jeden řádek = jedna schopnost. Tři druhy: ulomi = na konci odpočtu vezme kus desky, dá se zastavit nebo zbrzdit · trva = platí hned od ohlášení po dobu odpočtu · bricho = na konci odpočtu změní svítící kámen v břiše, zakrytý kámen nechá být
// nachystej(g, n) = čím se ohlášení liší od obyčejného { sch, t, za, sm }, nebo null, když teď nemá smysl; n(k) = strážcova náhoda 0 až k − 1 · za = kolik hráčových tahů · pole(p, i, g) = které pole svítí · mer = vlastní měření obrany · stopka a aspon = kolik je potřeba na zastavení a na zbrzdění (stopku smí strážce přepsat v tabulce, sila) · cim = útok se ohlásí, i když ho obyčejné spojení nezbrzdí, ale s nářadím nebo power-upem na to hráč dosáhne · kam(p, t, barva) = kam kámen odletí · dopad(b, p) = co se stane v břiše
// vrchní kameny, které hráč může teď bezpečně zakrýt; na jiný se nic neohlásí, proti tomu by se nedalo bránit
const vrchni = (g, jde = () => true, b = g.boss, zakryje = tahyDoBricha(g).filter((x) => !x.dotek && !x.plno)) => [0, 1, 2].filter((t) => b.bricho[t].length && !plny(b, t) && zakryje.some((x) => x.t === t) && jde(t)).map((t) => ({ t, p: b.bricho[t].length - 1, c: b.bricho[t].at(-1) })), vedle = (t) => [t - 1, t + 1].filter((x) => x >= 0 && x < SLOUPCU), jedno = (m, n) => m.length ? m[n(m.length)] : null, volnySloupec = (b, n) => { const m = [0, 1, 2].filter((q) => !plny(b, q)); return m.length > 1 ? jedno(m, n) : null; }; // zavřít jde sloupec, jen když hráči zbývá ještě jiný
export const SCHOPNOSTI = {
  // 11 Beran. Rozběh míří jen na pruh, kde teď jde spojit bezpečně a kde je v břiše ještě místo, a z nich na ten, kde je bezpečných barev nejmíň.
  rozbeh: { druh: 'ulomi', za: 1, stopka: 10, aspon: 2, pole: (p, i) => tretina(i) === p.t, nachystej: (g, n) => { const b = g.boss, jde = tahyDoBricha(g).filter((x) => !x.dotek && !x.plno), barvy = bezpecneBarvy(b, g.barev), tesno = (t) => 100 * barvy[t].filter(Boolean).length + jde.filter((x) => x.t === t).length /* stejně barev: kde je míň tahů */, kde = [0, 1, 2].filter((t) => jde.some((x) => x.t === t)); if (!kde.length) return null; const nej = Math.min(...kde.map(tesno)), m = kde.filter((t) => tesno(t) === nej), jinde = m.filter((t) => t !== b.naposled); return { t: jedno(jinde.length ? jinde : m, n) }; } },
  // 12 Kolejník
  vyhybka: { druh: 'trva', za: 2, kam: (p, t) => t === p.t ? { t: p.kam } : null, nachystej: (g, n) => { const t = n(3); return { t, kam: jedno(vedle(t), n) }; } },
  prujezd: { druh: 'ulomi', za: 1, stopka: 5, aspon: 3, pole: (p, i) => Math.floor(i / N) === p.r, nachystej: (g, n) => ({ t: n(3), r: 3 + n(5) }) },
  naklon: { druh: 'bricho', za: 2, nachystej: (g, n) => { const b = g.boss, x = jedno(vrchni(g, (t) => vedle(t).some((q) => !plny(b, q))), n); return x && { ...x, kam: jedno(vedle(x.t).filter((q) => !plny(b, q)), n) }; }, dopad: (b, p) => { if (plny(b, p.kam)) return null; b.bricho[p.t].pop(); return { ...spadni(b.bricho, p.kam, p.c), odkud: p.t }; } },
  // 13 Hořák
  zhavy: { druh: 'trva', za: 2, kam: (p, t) => t === p.t ? { pryc: 'shorel' } : null, nachystej: (g, n) => { const t = volnySloupec(g.boss, n); return t === null ? null : { t }; } },
  ohen: { druh: 'ulomi', za: 1, stopka: 3, aspon: 1, pole: (p, i, g) => p.ids.includes(g.b[i]?.id), mer: (p, g) => p.ids.length - p.ids.filter((id) => g.b.some((x) => x?.id === id)).length, nachystej: (g, n) => { const t = n(3), m = [...Array(81).keys()].filter((i) => tretina(i) === t && i >= 2 * N && g.b[i]?.k === 'g'), ids = []; while (ids.length < 3 && m.length) ids.push(g.b[m.splice(n(m.length), 1)[0]].id); return ids.length < 3 ? null : { t, ids }; } },
  pretaveni: { druh: 'bricho', za: 2, nachystej: (g, n) => { const b = g.boss, x = jedno(vrchni(g), n); if (!x) return null; const jine = Array.from({ length: g.barev }, (_, c) => c).filter((c) => c !== x.c && !okolo(x.t, x.p).some(([s, q]) => b.bricho[s]?.[q] === c)); return jine.length ? { ...x, barva: jedno(jine, n) } : null; }, dopad: (b, p) => { b.bricho[p.t].pop(); return { ...spadni(b.bricho, p.t, p.barva), pretavil: p.c }; } },
  // 14 Magnetový král
  pritazlivost: { druh: 'trva', za: 2, kam: (p, t, barva) => barva === p.barva ? { t: p.t } : null, nachystej: (g, n) => { const t = jedno([0, 1, 2].filter((q) => !plny(g.boss, q)), n); return t === null ? null : { t, barva: n(g.barev) }; } },
  utrhne: { druh: 'ulomi', za: 1, stopka: 22, aspon: 10, cim: true, pole: () => true, nachystej: (g, n) => ({ t: n(3) }) }, // deset kamenů obyčejné spojení nesmete, proto cim
  silne: { druh: 'trva', za: 2, nachystej: (g) => snedeno(g.boss) ? { t: -1 } : null },
  // 15 Kovaný strážce
  plat: { druh: 'trva', za: 2, kam: (p, t) => t === p.t ? { pryc: 'plat' } : null, nachystej: (g, n) => { const t = volnySloupec(g.boss, n); return t === null ? null : { t }; } },
  kladivo: { druh: 'ulomi', za: 1, stopka: 6, aspon: 1, pole: (p, i) => tretina(i) === p.t && Math.floor(i / N) >= p.r && Math.floor(i / N) < p.r + 3, nachystej: (g, n) => ({ t: n(3), r: 2 + n(5) }) }, // stín kladiva: čtverec 3 × 3
  lis: { druh: 'bricho', za: 2, nachystej: (g, n) => jedno(vrchni(g), n), dopad: (b, p) => { b.bricho[p.t].pop(); return { t: p.t, patro: p.p, barva: p.c, vyskocil: true }; } },
};
const odemcene = (b) => b.schopnosti.filter((_, i) => b.nejvic >= b.od[i]); // co se jednou odemklo, zůstane, i když břicho zase kus vyprázdní
// Jde proti útoku něco dělat? Aspoň jedno bezpečné spojení musí smést tolik svítících kamenů, aby strážce zbrzdilo.
// S.cim: kolik kamenů hráč zvládne smést, když použije všechno, co má teď po ruce: nejlepší bezpečné spojení nebo power-up, a k tomu připravené nářadí. Power-upy zkusí jádro nanečisto (powerupy), nářadí je opatrný odhad.
const SMETE = { krumpac: (g) => Math.min(3, g.stroj.krumpac ?? 1), bomba: () => 9, dynamit: () => 15 }, dosah = (g, p, powerupy) => { const tah = Math.max(powerupy?.((k) => { k.boss.plan = { ...p, sm: 0 }; }, (k) => k.boss.plan?.sm ?? 0) ?? 0, ...tahyDoBricha(g).filter((x) => !x.dotek).map((x) => x.smete.length)), kus = naradiZa(g) <= 0 ? Math.max(0, ...Object.keys(SMETE).filter((d) => g.naradi[d] > 0).map((d) => SMETE[d](g))) : 0; return tah + kus; };
function jdeBranit(g, S, p, powerupy) { if (S.cim) return dosah(g, p, powerupy) >= S.aspon; return tahyDoBricha(g).some((x) => { if (x.dotek) return false; const h = { ...g, b: g.b.slice() }; [h.b[x.a], h.b[x.b]] = [h.b[x.b], h.b[x.a]]; return x.smete.filter((i) => S.pole(p, i, h)).length >= S.aspon; }); }
// Ohlásí další schopnost: ze všech odemčených náhodně, po pomocné vždycky útok na desku, po útoku pomocná v b.pomoc případech ze sta. Co by hráči nenechalo žádný bezpečný tah, se neohlásí.
function ohlas(g, powerupy) { const b = g.boss, n = (k) => nahoda(b, k), m = odemcene(b), utok = (s) => SCHOPNOSTI[s]?.druh === 'ulomi', jenUtok = !!b.posledni && (!utok(b.posledni) || (m.length > 1 && n(100) >= b.pomoc)), jine = m.filter((s) => jenUtok ? utok(s) : s !== b.posledni || m.length === 1), poradi = (jine.length ? jine : m).slice(); for (let i = poradi.length - 1; i > 0; i--) { const j = n(i + 1); [poradi[i], poradi[j]] = [poradi[j], poradi[i]]; } if (jine.length && jine.length < m.length) poradi.push(...m.filter((s) => utok(s) && !jine.includes(s))); /* dvakrát po sobě smí jen útok, pomocná schopnost by jinak mohla držet zavřený poslední sloupec navždy */
  for (const sch of poradi) { const S = SCHOPNOSTI[sch]; let x = null; for (let k = 0; k < 8 && !x; k++) { x = S.nachystej(g, n); if (x && S.druh === 'ulomi' && !jdeBranit(g, S, { sch, ...x }, powerupy)) x = null; } if (!x) continue; b.plan = { sch, za: S.za, sm: 0, ...(S.druh === 'ulomi' ? { stopka: b.sila[sch] ?? S.stopka, aspon: S.aspon } : {}), ...x }; if (S.druh === 'trva' && !jeBezpecny(g)) { b.plan = null; continue; } b.posledni = sch; if (sch === 'rozbeh') b.naposled = b.plan.t; return b.plan; } return null; }
export const druhSchopnosti = (p) => p ? SCHOPNOSTI[p.sch].druh : null;
export const zakryty = (b, p) => b.bricho[p.t].length > p.p + 1 || b.bricho[p.t][p.p] !== p.c; // svítící kámen v břiše už leží pod jiným, nebo tam není
// Změna v břiše už nemá co udělat: svítící kámen je zakrytý nebo pryč, nebo je plný sloupec, kam měl sjet. Schopnost tím hned končí, i když jí zbýval tah, a nevrátí se, ani kdyby hráč kámen zase odkryl. Co panel jednou řekne, to platí (rozhodnutí Řízení 31. 12. 2026, Codex L01 až L03).
export const marna = (b, p) => zakryty(b, p) || (p.sch === 'naklon' && plny(b, p.kam));
const dira = (i) => ({ k: 'b', co: 'dira', n: i });
function kousni(g, t) { const b = g.boss, roh = rohPro(b.pryc, t), pole = ROHY[roh]; b.pryc.push(roh); b.praskle = b.praskle.filter((r) => r !== roh); for (const i of pole) g.b[i] = dira(i); return { roh, pole }; }
// Jak hráčův tah dopadl: obrana, kousnutí, prohra. Za jeden tah přijde hráč nejvýš o jeden roh. Volá to konec tahu i náhled pod prstem (krmeni.mjs), aby se nikdy nerozešly. Vrací, co bylo ohlášené, nebo false, když je po boji.
export function vyhodnot(g, zaznam) { const b = g.boss; b.kolo++; g.tahy = b.tahu; if (b.smeteno?.o) zaznam('sousto', { ...b.smeteno.o, vybuch: true }); b.smeteno = null; if (porazen(b)) return false; const p = b.plan, dotek = b.dotek >= 0, oddech = () => { b.klid = b.odpocinek[nahoda(b, b.odpocinek.length)]; }; let roh = b.dotek, vzal = dotek ? b.stret : null; b.dotek = -1; /* třetina, jejíž roh přijde o život */
  b.nejvic = Math.max(b.nejvic, snedeno(b));
  if (p) { const S = SCHOPNOSTI[p.sch], sm = splneno(g, p); p.za--; p.sm = sm; const stoji = S.druh === 'ulomi' && sm >= p.stopka;
    if (stoji || p.za <= 0 || (S.druh === 'bricho' && marna(b, p))) { b.plan = null; oddech();
      if (S.druh === 'ulomi') { if (stoji || sm >= p.aspon) { const kus = rohPro(b.pryc, p.t), napul = !stoji; zaznam('zastaven', { sch: p.sch, t: p.t, napul, sm }); if (napul && roh < 0) { if (b.praskle.includes(kus)) { roh = p.t; vzal = { jak: p.sch }; } else { b.praskle.push(kus); zaznam('praskl', { t: p.t, roh: kus, pole: ROHY[kus] }); } } } else { if (roh < 0) { roh = p.t; vzal = { jak: p.sch }; } zaznam('naraz', { sch: p.sch, t: p.t }); } }
      else if (S.druh === 'bricho') { const o = marna(b, p) ? null : S.dopad(b, p); zaznam(o ? 'zmena' : 'ubranil', { ...p, ...o, sch: p.sch }); if (o?.zmizely && roh < 0) { roh = o.t; vzal = potkani(o); } }
      else zaznam('skoncila', { sch: p.sch }); } }
  if (roh >= 0) zaznam('kousnuti', { dotek, ...(p ? { sch: p.sch } : {}), t: roh, ...kousni(g, roh) }); if (prohral(b)) { b.vzal = vzal; g.stav = 'prohra'; g.tahy = 0; zaznam('prohra', {}); return false; } return p; }
// Konec hráčova tahu, až lavina dopadla. zaznam(typ, info) píše do záznamu pro obraz.
export function konecTahu({ g, nahoda: rnd, powerupy }, zaznam) { const b = g.boss, p = vyhodnot(g, zaznam); if (p === false) return;
  if (!jeBezpecny(g)) zamichej(g, rnd, zaznam);
  if (!p && b.klid > 0) b.klid--; if (!b.plan && !b.klid && b.kolo >= b.prvni && b.schopnosti.length && ohlas(g, powerupy)) zaznam('ohlas', { ...b.plan }); }
// Pojistka proti zaseknutí: když po tahu nezbyl jediný bezpečný tah, deska se zamíchá. Hráče to nic nestojí. Náhodné pořadí skoro vždycky obsahuje hotové spojení, proto se ta hned rozhazují po jednom kameni.
function zamichej(g, rnd, zaznam) { const kde = g.b.map((x, i) => i).filter((i) => g.b[i]?.k === 'g' && hybny(g.b[i])), puvodne = kde.map((i) => g.b[i]), ct = g.umi.includes('kanarek'), kterykoli = () => kde[Math.floor(rnd() * kde.length)], prohod = (i, j) => { [g.b[i], g.b[j]] = [g.b[j], g.b[i]]; };
  for (let pokus = 0; pokus < 100; pokus++) { for (let n = kde.length - 1; n > 0; n--) prohod(kde[n], kde[Math.floor(rnd() * (n + 1))]); let sk = spojeni(barvyDesky(g), ct); for (let krok = 0; sk.length && krok < 200; krok++) { const p = [...sk[0].p]; prohod(p[Math.floor(rnd() * p.length)], kterykoli()); sk = spojeni(barvyDesky(g), ct); } if (!sk.length && jeBezpecny(g)) { g.boss.michano++; zaznam('zamichani', {}); return; } }
  kde.forEach((i, n) => { g.b[i] = puvodne[n]; }); }

// ---------- pro obraz a bota ----------
// Co v tomhle souboji smete dynamit: sloupec a dolní polovina obou sousedních. Samotný sloupec už umí vrták.
export const tvarDynamitu = (i) => { const c = i % N; return [...Array(81).keys()].filter((q) => q % N === c || (Math.abs(q % N - c) === 1 && q >= 5 * N)); };
// Které barvy jsou teď v kterém sloupci bezpečné: [[true, …], …]; v plném sloupci všechny.
export const bezpecneBarvy = (b, barev) => b.bricho.map((_, t) => Array.from({ length: barev }, (_, c) => !potka(b.bricho, t, c, okrajem(b)).length));
// Cena pro bota: plné místo, roh a zastavený rozběh. Čím blíž je náraz, tím víc se vyplatí ho zastavit. vsima: 0 = hráč se v tomhle tahu na břicho nepodíval a hraje jen podle desky (jen pro měření).
export const VAHY = { vsima: 1, misto: 10, roh: 25, rozbeh: [0, 25, 8, 3], praskly: 12, volba: .4 };
const cenaObrany = (b, g) => { const p = b.plan; if (!p) return 0; const d = SCHOPNOSTI[p.sch].druh; if (d === 'bricho') return marna(b, p) ? 9 : 0; if (d !== 'ulomi') return 0; const sm = g ? splneno(g, p) : p.sm, blizko = p.za > 1 ? .7 : 1; if (sm >= p.stopka) return VAHY.rozbeh[1] * blizko; return blizko * (6 * Math.max(0, sm) / p.stopka + (sm >= p.aspon && !b.praskle.includes(rohPro(b.pryc, p.t)) ? VAHY.rozbeh[1] - VAHY.praskly : 0)); }; // zastavený, zbrzděný, nebo aspoň načatý
export const cena = (b, g) => !VAHY.vsima ? 0 : VAHY.misto * snedeno(b) - VAHY.roh * (b.pryc.length + (b.dotek >= 0 ? 1 : 0)) - VAHY.praskly * b.praskle.length + cenaObrany(b, g) + (g ? VAHY.volba * bezpecneBarvy(b, g.barev).flat().filter(Boolean).length : 0);
