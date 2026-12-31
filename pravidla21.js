// Nákupy jednadvacáté zóny (docs/navrh/oblast-21.md, texty karet v texty-nakupy-21.md). Překážky zóny jsou zvlášť ve skritek.mjs a zavej.mjs. Žádný obraz.
// Soubor nic nedováží: vnitřek jádra mu předá jadro.mjs přes pripoj(). Všechno v partii se jen nahrazuje, klon stavu je mělký.
//   Kanárek 6 je v jádře u kanárka (o.cil3), tady je zbytek.
let A;
export const pripoj = (vnitrek) => { A = vnitrek; };
const N = 9, SQ = 81, R = (i) => (i / N) | 0, C = (i) => i % N, at = (r, c) => r * N + c, skala = (x) => x?.k === 's';

// ---------- Vrták 6 ----------
// Žíla = skály se stejnou rudou, které spolu sousedí stranou. Vrtáku stačí trefit jednu a vytěží všechny, ať vydrží cokoli. Zjistí se před zásahem, potom už první skály na desce nejsou.
const rudna = (x) => skala(x) && x.ruda > 0 && !x.vrata && !x.dno && !x.prekazka;
export function zilaZ(b, od) { const zila = new Set([...od].filter((i) => rudna(b[i]))); for (const i of zila) for (const j of A.SOUSEDI[i]) if (rudna(b[j]) && b[j].kov === b[i].kov) zila.add(j); return [...zila].sort((a, c) => a - c); }
export const zily = (g, pole) => g.stroj.vrtak >= 6 ? zilaZ(g.b, pole).map((i) => [i, g.b[i].id]) : null;
export function vytez(g, zila, drahou) { if (!zila?.length) return; const uz = new Set(drahou), zbyva = zila.filter(([i, id]) => g.b[i]?.id === id && skala(g.b[i])).map(([i]) => i); if (!zbyva.length) return; g.stat.zilou = (g.stat.zilou ?? 0) + zbyva.length; for (const i of zbyva) A.rozdrt(g, i, 'vrtak'); A.hlas(g, 'zila', { z: zbyva.find((i) => !uz.has(i)) ?? zbyva[0], pole: zbyva }); }
// Pole žíly navíc k dráze, pro náhled. b = deska, jak ji hráč vidí, takže tmavou rudu neprozradí.
export const zilaVDraze = (g, pole, b) => g.stroj.vrtak >= 6 ? zilaZ(b, pole).filter((i) => !pole.includes(i)) : [];

// ---------- Dvojitý dopad ----------
// Sloupce pod věcí, které po prvním úderu stojí na skále, se odrazí a dají první skále pod sebou ještě jednu ránu. Vedlejší sloupce z Podvozku 2 ne. Je to nový zásah, velké drúze tedy vezme další krystal.
export function cileOdrazu(g, pada) { const o = new Set(); for (const p of pada) { if (p.vedlejsi || p.pod || p.cil === null || !(p.sila > 0)) continue; for (let r = R(p.cil); r < N; r++) { const x = g.b[at(r, p.c)]; if (A.pevne(x)) break; if (skala(x)) { o.add(at(r, p.c)); break; } } } return [...o]; }
export function odraz(g, pada) { const cile = cileOdrazu(g, pada); if (!cile.length) return; g.stat.odrazu = (g.stat.odrazu ?? 0) + 1; A.uderPadem(g, new Map(cile.map((i) => [i, 1])), [], 'odraz'); }

// ---------- nástavec Měsíční pád ----------
// Sloupce, ve kterých po dvojici zůstala díra a nad ní něco leží, zůstanou viset do konce příštího tahu. Drží je stejné místo jako Ledový klín (g.kliny), jen s { visi: true }: nic nespadne ani nepřibude, prohazovat v nich jde.
export function zaves(g, pred, misto) { const uz = new Set((g.kliny ?? []).map((k) => k.c)), visi = []; for (let c = 0; c < N; c++) { if (uz.has(c)) continue; let dira = -1; for (let r = N - 1; r >= 0; r--) if (!g.b[at(r, c)] && (pred[at(r, c)] || misto.includes(at(r, c)))) { dira = r; break; } if (dira < 1) continue; for (let r = dira - 1; r >= 0; r--) if (A.volny(g.b[at(r, c)])) { visi.push(c); break; } } if (!visi.length) return; g.kliny = [...(g.kliny ?? []), ...visi.map((c) => ({ c, za: 2, visi: true }))]; g.ceka = true; A.pouzilNastavec(g, 'pad'); g.stat.viselo = (g.stat.viselo ?? 0) + visi.length; A.zapis(g, 'visi', { sloupce: visi }); }
export const visi = (g, c) => !!g.kliny?.some((k) => k.c === c && k.visi), ledovy = (g, c) => !!g.kliny?.some((k) => k.c === c && !k.visi);

// ---------- nástavec Otočný parní vrták ----------
// Stroj z Kotle a vrtáku vrtá ze svého místa jedním směrem a po každé práci se otočí o čtvrt kruhu po směru hodin. Poprvé míří po ose vrtáku: vodorovný doprava, svislý dolů.
const KOLEM = ['nahoru', 'vpravo', 'dolu', 'vlevo'];
export const prvniSmer = (smer) => smer === 'v' ? 'vpravo' : 'dolu', dalsiSmer = (kam) => KOLEM[(KOLEM.indexOf(kam) + 1) % 4];
// Co stroj provrtá příště: pole dráhy, jak je hráč vidí. Pro šipku na desce.
export function drahaStroje(g, i) { const x = g.b[i]; if (!x?.otocny) return null; const v = A.videt(g); return { smer: x.otocny, pole: [...A.silyDrahy(v, i, x.otocny, A.sila(v, 'vrtak', x), A.dosahVrtaku(v)).keys()] }; }

// ---------- Rózina snůška ----------
// Dva kanárci si sednou na dva volné kameny a čekají. Hráč je sám neodpálí, vyletí, až je zasáhne jiný power-up nebo se s ním spojí do dvojice.
export const smiSnuska = (g, i) => A.kamen(g.b[i]) && !A.stoji(g.b[i]) && !g.b[i].bublina && !g.b[i].houba && !A.mokre(g, i) && !A.zaSklem(g, i);
export function cilSnusky(g, i, k) { if (!(g.stroj.roza >= 2) || !smiSnuska(g, i)) return null; const pole = Array.from({ length: SQ }, (_, j) => j).filter((j) => j !== i && smiSnuska(g, j)); return !pole.length || (k !== undefined && !pole.includes(k)) ? null : k === undefined ? pole : [i, k]; }
export function snes(g, kam) { for (const i of kam) g.b[i] = A.novyPowerup(g, 'kanarek', { snuska: true }); g.stat.snuska = (g.stat.snuska ?? 0) + 1; }

// ---------- Měsíční prach (výrobek) ----------
// Třikrát za misi si místo vymění dva kameny, mezi kterými je jedno pole. Platí totéž co u obyčejné výměny: něco se musí spojit, stojí to tah a oba kameny musí jít uchopit (řetěz, led, voda, houba ani sklo je nepustí).
// Co leží mezi nimi, zůstane, kde bylo, ať je to cokoli. Přes zeď strážce se nesmí a po kolejích jede vždycky celý vláček.
export const KOLIKRAT = { 'mesicni-prach': 3 }; // výrobek, který jde použít víckrát než jednou
export const prachu = (g) => g.vyrobek?.druh === 'mesicni-prach' ? g.vyrobek.zbyva : 0;
const obJedno = (a, b) => (R(a) === R(b) && Math.abs(C(a) - C(b)) === 2) || (C(a) === C(b) && Math.abs(R(a) - R(b)) === 2);
export function smiPrach(g, a, b) { if (!(prachu(g) > 0) || g.stav !== 'hraje' || !(g.tahy > 0) || !(a >= 0 && a < SQ && b >= 0 && b < SQ) || !obJedno(a, b)) return false; const m = (a + b) / 2; return [a, b].every((i) => A.kamen(g.b[i]) && A.volny(g.b[i]) && !A.nejdeHnout(g, i)) && !A.usek(g, a, b) && !A.zed(g, a, m) && !A.zed(g, m, b); }
const spojiPrach = (g, a, b, pary) => { const k = A.poPohybu(g, a, b); for (const [x, y] of pary) [k.b[x], k.b[y]] = [k.b[y], k.b[x]]; return A.S(k); }, zaOknem = (g, a, b) => g.dvojce ? A.dvojnici(g, a, b) : [];
export function jdePrach(g, a, b) { if (!smiPrach(g, a, b)) return false; const pary = zaOknem(g, a, b); return pary.some(([x, y]) => [x, y].some((i) => !A.kamen(g.b[i]))) || spojiPrach(g, a, b, pary).length > 0; }
// Pole, která se výměnou hned spojí, podle toho, co hráč vidí.
export const nahledPrachu = (g, a, b) => jdePrach(g, a, b) ? [...new Set(spojiPrach(A.videt(g), a, b, zaOknem(g, a, b)).flatMap((s) => [...s.p]))] : [];
// Kam jde kámen z pole a prachem přehodit a všechny takové výměny na desce. Mezi obyčejné tahy se nepočítají, bez tahu se deska zamíchá, i když prach zbývá.
export const kamPrachem = (g, a) => prachu(g) > 0 ? [a - 18, a - 2, a + 2, a + 18].filter((b) => jdePrach(g, a, b)) : [];
export function tahyPrachem(g) { const o = []; if (prachu(g) > 0) for (let a = 0; a < SQ; a++) for (const b of [a + 2, a + 18]) if (jdePrach(g, a, b)) o.push([a, b]); return o; }
// Načatý prach se už domů nevrací (Hostinec 4 vrací jen nepoužité).
export function uberPrach(g) { g.vyrobek = { ...g.vyrobek, zbyva: g.vyrobek.zbyva - 1, nacaty: true }; g.stat.prachem = (g.stat.prachem ?? 0) + 1; }

// ---------- Setrvačník ----------
// První vytažená věc, která zabírá aspoň čtyři pole, vrátí tah. V souboji Kdo dřív se tahy nepočítají.
export const VELKA_VEC = 4;
export function roztoc(g, v) { if (!(g.stroj.setrvacnik > 0) || g.stat.setrvacnik || g.duel || A.polickaVeci(v).length < VELKA_VEC) return; g.stat.setrvacnik = 1; g.tahy++; A.zapis(g, 'setrvacnik', { vec: v.i, pole: A.polickaVeci(v) }); }

// ---------- Hvězdárna 3 ----------
// Ve druhém rozložení leží místo jednoho kamene vrták nebo nálož, podle toho, co hráč umí. Vybere se kámen, odkud power-up zasáhne aspoň jednu viditelnou skálu. Stejná mise a stejné rozložení = stejný power-up na stejném poli.
export function prichystej(g, mise, rozlozeni) { const druhy = ['vrtak', 'naloz'].filter((t) => g.umi.includes(t)); if (!druhy.length || g.hlavolam) return; const r = A.nahoda(((mise.rozlozeni ?? 1) + rozlozeni * 1009) * 7717 + 21), t = druhy[Math.floor(r() * druhy.length)], v = A.videt(g);
  const jde = Array.from({ length: SQ }, (_, i) => i).filter((i) => A.kamen(g.b[i]) && g.b[i].c >= 0 && !A.stoji(g.b[i]) && !g.b[i].bublina && !g.b[i].houba && !A.nejdeHnout(g, i)); if (!jde.length) return;
  const pole = ([i, smer]) => t === 'naloz' ? A.dosahNaloze(v, i) : [...A.silyDrahy(v, i, smer, A.sila(v, 'vrtak', { t, smer }), A.dosahVrtaku(v)).keys()], moznosti = jde.flatMap((i) => t === 'naloz' ? [[i]] : [[i, 'v'], [i, 's']]), uzitek = moznosti.filter((q) => pole(q).some((j) => skala(v.b[j]))), z = uzitek.length ? uzitek : moznosti, [i, smer] = z[Math.floor(r() * z.length)]; g.b[i] = A.novyPowerup(g, t, t === 'vrtak' ? { smer } : {}); g.pripraveny = i; }

// ---------- Podběrák 3 ----------
// Kameny chycené do dvou sloupců čekají u rámu: g.chycene = { barvy: [..], sloupce: [b, b2], dano: { sloupec: kolik } }. Hráč je po jednom rozděluje (zdarma), v tom pořadí spadnou. Co nerozdělí do příštího tahu, rozdělí se samo střídavě.
export function rozdel(g, n, c) { const q = g.chycene; if (!q || !(n >= 0 && n < q.barvy.length) || !q.sloupce.includes(c)) return false; const kde = q.dano[c] ?? 0; g.fronta[c].k.splice(Math.min(kde, g.fronta[c].k.length), 0, q.barvy[n]); const barvy = q.barvy.filter((_, k) => k !== n); g.chycene = barvy.length ? { ...q, barvy, dano: { ...q.dano, [c]: kde + 1 } } : null; g.stat.rozdelenych = (g.stat.rozdelenych ?? 0) + 1; return true; }
export function dorozdel(g) { for (let n = 0; g.chycene && n < 81; n++) { const { sloupce, dano } = g.chycene, [a, b] = sloupce; rozdel(g, 0, (dano[a] ?? 0) <= (dano[b] ?? 0) ? a : b); } }
