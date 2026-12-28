// Pravidla městečka bez obrazu: co stojí kolik, odkud je plánek, co stavba dá do mise, zakázky, lampy a výrobky.
// Díl = 12 kusů a při stavbě se vytaví sám. V první oblasti je jediná ruda měď (m.kusy), od mise 33 k ní přibude železo (m.zelezo). Hotové díly (m.dily) ze zakázek platí za obojí.
import { OBLASTI, cisloOblasti, oblastCislo } from './oblasti.js'; import { NASTROJE, NOVY_STROJ } from './powerupy.js'; import { KOHO, KOVY, LIBOVOLNY, SUROVINY, VZACNE, ZAKLADNI, bezKovu, kusuRudy, pridejRudu, secti, sklad, soucet, vycet, zKovu } from './suroviny.js';
export const KUSU_NA_DIL = 12, OBLAST = 1;
// Nákupy a zakázky leží po oblastech v nakupy1.mjs, nakupy2.mjs… a sem přijdou z tabulky oblastí. Každý nákup se tu dozví, ze které oblasti je.
const NAKUPY = OBLASTI.map((o) => Object.fromEntries(Object.entries(o.nakupy ?? {}).map(([k, x]) => [k, { oblast: o.cislo, ...x }]))), VSE = Object.assign({}, ...NAKUPY);
export const [KUPY, KUPY2] = NAKUPY, JMENA = Object.fromEntries(Object.entries(VSE).map(([k, x]) => [k, x.jmeno])), POPIS = Object.fromEntries(Object.entries(VSE).filter(([, x]) => x.popis).map(([k, x]) => [k, x.popis])); // po oblastech, jméno [první pád, čtvrtý pád] a jedna věta o tom, co nákup dá
export const nakupy = () => Object.entries(VSE), poradiMise = (id) => parseInt(id) + (/A$/.test(id) ? .5 : 0); // všechny nákupy celé hry
export const kup = (klic) => VSE[klic];
export { kusuRudy };
// Druhá oblast začíná první výhrou v misi 33 nebo hlouběji (34 jde hrát i před 33): od té chvíle je železo, druhá čtvrť s lampami a její zakázky. Překreslené mise R1 až R8 patří do ní.
const dosel = (hotovo) => Math.max(0, ...Object.keys(hotovo).filter((id) => /^\d+$/.test(id) && hotovo[id]).map(Number)); // nejhlubší vyhraná mise hlavní cesty
export const oblastMise = cisloOblasti, dosazenaOblast = (hotovo) => { const n = dosel(hotovo); return n ? cisloOblasti({ id: String(n) }) : 1; }, druhaOblast = (hotovo) => dosazenaOblast(hotovo) > 1;
// Lampy na cestách: kolik jich která oblast do městečka přidá a čím se platí, je v tabulce oblastí (lampy). Číslují se za sebou: 0 až 9 první oblast, 10 až 19 druhá.
const LAMPY = OBLASTI.flatMap((o) => Array(o.lampy?.kolik ?? 0).fill({ oblast: o.cislo, kov: o.lampy?.kov })), lampDo = (n) => LAMPY.filter((l) => l.oblast <= n).length;
export const LAMPA = 8, LAMP = lampDo(1), LAMP2 = LAMPY.length; // cena lampy · kolik jich má první oblast · kolik celá hra
export const lampCelkem = (hotovo) => lampDo(dosazenaOblast(hotovo)), cenaLampy = (i) => ({ kov: LAMPY[i]?.kov ?? ZAKLADNI, kusu: LAMPA });
// Těžké mise bez vylepšení skoro nejdou, proto i opakovaná výhra dá trochu mědi. Kdo všechno utratil za lampy, si tak na stavbu vždycky vydělá.
export const OPAKOVANI = 4, prirustek = (zisk, rekord, poprve) => Math.max(poprve ? 0 : OPAKOVANI, zisk - rekord);
const zVzacnych = (f) => Object.fromEntries(KOVY.filter((k) => k !== ZAKLADNI).map((k) => [k, f(k)])); // kolik čeho hráč celkem vytloukl, měď se nepočítá
export const noveMesto = () => ({ ...sklad(() => 0), dily: 0, stoji: {}, lampy: [], zakazky: {}, odlozene: [], vymena: true, kniha: {}, tramy: 0, vyrobky: {}, vMisi: {}, brasna: null, pocty: { vrat: 0, ...zVzacnych(() => 0) }, klecRada: [] });
const slouc = (v, d) => { for (const k of ['stroj', 'naradi']) for (const [n, s] of Object.entries(d?.[k] ?? {})) v[k][n] = Math.max(v[k][n] ?? 0, s); };
// Výbava do mise: co stojí, co stroj umí od mise 24, a co v téhle misi mistři půjčí na zkoušku (prinasi).
export const ZAKLAD_STROJE = NOVY_STROJ; // nový stroj neumí ze spojení nic, všechno se odemyká
export function vybava(m, hotovo, mise = null) { const v = { stroj: { ...ZAKLAD_STROJE }, naradi: {} }; for (const [k, x] of Object.entries(VSE)) if (m.stoji[k]) slouc(v, x.da); slouc(v, mise?.prinasi); if (m.stoji.brasnarstvi) v.navic = { [brasna(m)]: 1 }; /* Brašnářství: o kus víc, přičte kusu() v mise.mjs */ return v; }
// Brašnářství: které nářadí má kus navíc. Změnit jde kdykoli zdarma, vybírá se z toho, co hráč má; dokud nevybere, je to krumpáč.
export const brasnaJde = (m) => NASTROJE.filter((n) => Object.entries(VSE).some(([k, x]) => m.stoji[k] && x.da?.naradi?.[n])), brasna = (m) => { const jde = brasnaJde(m); return jde.includes(m.brasna) ? m.brasna : jde[0] ?? 'krumpac'; };
export function zvolBrasnu(m, druh) { if (!m.stoji.brasnarstvi || !brasnaJde(m).includes(druh)) return false; m.brasna = druh; return true; }
export const pujceno = (m, hotovo, mise) => { const bez = vybava(m, hotovo); return ['stroj', 'naradi'].flatMap((k) => Object.entries(mise?.prinasi?.[k] ?? {}).filter(([n, s]) => (bez[k][n] ?? 0) < s).map(([n, s]) => ({ k, n, s }))); };
// cenaKovu = { surovina: kolik dílů } pro každý nákup, starý i nový; cena = jejich součet, 0 u dílu ze štoly
export const cenaKovu = (klic) => { const x = kup(klic); return x.zdarma ? bezKovu() : { ...bezKovu(), ...x.cena }; }, cena = (klic) => { const c = cenaKovu(klic); return soucet(c) + (c[LIBOVOLNY] ?? 0); };
export const dilyKovu = (m, kov) => Math.floor(kusuRudy(m, kov) / KUSU_NA_DIL); // kolik celých dílů suroviny leží v městečku
// čím jde zaplatit libovolný starší díl: všechno, co je běžnější než nejvzácnější surovina v ceně
export const starsiNezCena = (klic) => { const c = cenaKovu(klic), i = KOVY.findLastIndex((k) => c[k]); return i < 0 ? KOVY : KOVY.slice(0, i); };
// Kolik dílů schází z které rudy, a celkem, když se přičtou hotové díly. Hotový díl nahradí kteroukoli surovinu.
export function chybiNa(m, klic) { const c = cenaKovu(klic), x = zKovu((kov) => Math.max(0, c[kov] - dilyKovu(m, kov))), l = c[LIBOVOLNY] ? { [LIBOVOLNY]: Math.max(0, c[LIBOVOLNY] - starsiNezCena(klic).reduce((n, k) => n + Math.max(0, dilyKovu(m, k) - c[k]), 0)) } : {}; return { ...x, ...l, celkem: Math.max(0, soucet(x) + (l[LIBOVOLNY] ?? 0) - m.dily) }; }
// proč nejde postavit: 'mas' · 'plan' (chybí plánek) · 'po' (chybí nižší stupeň) · 'dily' · null = jde
export function brani(m, hotovo, klic) { const x = kup(klic); if (m.stoji[klic]) return 'mas'; if (!hotovo[x.plan]) return 'plan'; if (x.po && !x.zdarma && !m.stoji[x.po]) return 'po'; return chybiNa(m, klic).celkem ? 'dily' : null; }
// Od druhé oblasti se platí nejdřív rudou a hotové díly se šetří, protože nahradí i železo. V první oblasti jdou díly napřed jako dosud, měď se tam hodí na lampy.
// z = ze které suroviny vzít libovolný díl napřed, jinak ta, kterou je nejmíň škoda. Vrací, kolik dílů jde z které suroviny, kolik hotových dílů a co ještě schází.
export function rozpis(m, hotovo, klic, z = null) { const x = kup(klic), c = cenaKovu(klic), rudaNapred = x.oblast > 1 || druhaOblast(hotovo), kovy = bezKovu(), schazi = {}; let dily = m.dily; const zHotovych = (n) => { const d = Math.min(n, dily); dily -= d; return n - d; };
  for (const kov of VZACNE) if (c[kov]) { const zbyva = rudaNapred ? c[kov] : zHotovych(c[kov]), zRudy = Math.min(zbyva, dilyKovu(m, kov)), s = zHotovych(zbyva - zRudy); kovy[kov] += zRudy; if (s) schazi[kov] = s; }
  if (c[LIBOVOLNY]) { let n = c[LIBOVOLNY]; const jde = starsiNezCena(klic); for (const kov of [...jde.filter((k) => k === z), ...podleOblibenosti(m, hotovo, jde.filter((k) => k !== z), klic)]) { const d = Math.min(n, dilyKovu(m, kov) - kovy[kov]); kovy[kov] += d; n -= d; } n = zHotovych(n); if (n) schazi[LIBOVOLNY] = n; }
  return { kovy, dily: m.dily - dily, schazi }; }
// platba: { z: surovina na libovolný díl, doplatek: id z doplatky() }. Náhrada za chybějící surovinu se nikdy nevezme sama, hráč ji musí potvrdit.
export function postav(m, hotovo, klic, platba = {}) { const br = brani(m, hotovo, klic), q = br === 'dily' && platba.doplatek ? doplatky(m, hotovo, klic).find((d) => d.id === platba.doplatek) : null; if (br && !q) return false; const x = kup(klic), p = rozpis(m, hotovo, klic, platba.z); m.dily -= p.dily; for (const kov of KOVY) { const n = p.kovy[kov] + (q?.plati[kov] ?? 0); if (n) pridejRudu(m, kov, -n * KUSU_NA_DIL); }
  m.stoji[klic] = true; if (x.zdarma) for (const [k, y] of Object.entries(VSE)) if (y.da && pokryva(x.da, y.da)) m.stoji[k] = true; /* díl ze štoly nahradí i nižší stupně téhož, aby je hráč nekupoval zbytečně */ if (klic === 'proud') for (let i = 0; i < LAMP; i++) if (!m.lampy.includes(i)) m.lampy.push(i); return true; }
const pokryva = (a, b) => ['stroj', 'naradi'].every((k) => Object.entries(b[k] ?? {}).every(([n, s]) => (a[k]?.[n] ?? 0) >= s));
// Co v řadě stupňů nabídnout (klice odspodu): díl ze štoly hned, jak na něj je plánek, jinak nejnižší, který nestojí; null = stojí všechno.
export const dalsiStupen = (m, hotovo, klice) => klice.find((k) => kup(k).zdarma && !brani(m, hotovo, k)) ?? klice.find((k) => !m.stoji[k]) ?? null;
// Tavírna 2: 36 kusů mědi za 12 kusů železa, jen když si o to hráč řekne. jdeSmenit = kolikrát.
export const SMENA = { med: 36, zelezo: 12 }, jdeSmenit = (m) => m.stoji.tavirna2 ? Math.floor(m.kusy / SMENA.med) : 0;
export function smen(m) { if (!jdeSmenit(m)) return false; pridejRudu(m, 'med', -SMENA.med); pridejRudu(m, 'zelezo', SMENA.zelezo); return true; }
// ---------- na co suroviny čekají a čím jde nahradit, co chybí ----------
// nákupy, na které má hráč plánek, ještě nestojí a něco stojí
export const cekaji = (m, hotovo) => Object.keys(VSE).filter((k) => hotovo[VSE[k].plan] && !m.stoji[k] && !VSE[k].zdarma);
const potreba = (m, hotovo, krom) => { const p = bezKovu(); for (const n of cekaji(m, hotovo)) if (n !== krom) for (const [k, d] of Object.entries(VSE[n].cena ?? {})) if (k !== LIBOVOLNY) p[k] += d; return p; };
// Které suroviny je nejmíň škoda: napřed ty, které žádný nákup s plánkem nepotřebuje, od největší zásoby; potom ty, kterých po všech nákupech zbude nejvíc. Při shodě ta běžnější.
const podleOblibenosti = (m, hotovo, kovy, krom = null) => { const p = potreba(m, hotovo, krom), v = (k) => kusuRudy(m, k) - p[k] * KUSU_NA_DIL; return [...kovy].sort((a, b) => !!p[a] - !!p[b] || v(b) - v(a) || KOVY.indexOf(a) - KOVY.indexOf(b)); };
// Doplatit jde jen starší surovina, než je ta hlavní v oblasti, kam hráč došel: nemusí se pro ni vracet. Nejnovější se vždycky musí vytěžit. Vzácnější platí 1 : 1, z běžnější se taví 3 : 1 a k tomu musí stát Tavírna 2.
// Vrací nejvýš tři možnosti { id, typ: 'vzacnejsi' | 'taveni' | 'smes', plati: { surovina: dílů } } nad rámec toho, co z ceny jde zaplatit přímo.
export function doplatky(m, hotovo, klic) { if (brani(m, hotovo, klic) !== 'dily') return []; const r = rozpis(m, hotovo, klic), zde = KOVY.indexOf(hlavniDvojice(dosazenaOblast(hotovo))[0]), kde = (k) => k === LIBOVOLNY ? starsiNezCena(klic).length - .5 : KOVY.indexOf(k), chybi = Object.entries(r.schazi); if (chybi.some(([k]) => kde(k) >= zde)) return [];
  const volno = (k) => dilyKovu(m, k) - r.kovy[k], kurz = (z, k) => KOVY.indexOf(z) > kde(k) ? 1 : m.stoji.tavirna2 && k !== LIBOVOLNY ? SMENA.med / SMENA.zelezo : Infinity, zdroje = podleOblibenosti(m, hotovo, KOVY.filter((z) => volno(z) > 0 && !r.schazi[z]), klic), druh = (z) => chybi.every(([k]) => kurz(z, k) === 1) ? 'vzacnejsi' : chybi.every(([k]) => kurz(z, k) > 1) ? 'taveni' : 'smes';
  const samy = zdroje.map((z) => ({ id: z, typ: druh(z), n: chybi.reduce((a, [k, n]) => a + n * kurz(z, k), 0) })).filter((q) => q.n <= volno(q.id)), prvni = ['vzacnejsi', 'taveni'].map((t) => samy.find((q) => q.typ === t)).filter(Boolean), vyber = [...prvni, ...samy.filter((q) => !prvni.includes(q))].slice(0, 3).map(({ id, typ, n }) => ({ id, typ, plati: { [id]: n } })); if (vyber.length) return vyber;
  // žádná sama nestačí: složí se z více, napřed ze vzácnějších
  const plati = {}; for (let [k, n] of chybi) { for (const z of [1, 3].flatMap((c) => zdroje.filter((q) => kurz(q, k) === c))) { const d = Math.min(n, Math.floor((volno(z) - (plati[z] ?? 0)) / kurz(z, k))); if (d > 0) { plati[z] = (plati[z] ?? 0) + d * kurz(z, k); n -= d; } } if (n) return []; } return [{ id: 'smes', typ: 'smes', plati }]; }
// Které suroviny ukazuje lišta městečka a mapy: hlavní a vedlejší z oblasti hráče a k nim nejvýš jedna starší, která chybí na nejbližší nákup s plánkem.
const hlavniDvojice = (n) => Object.keys((oblastCislo(n) ?? OBLASTI.at(-1)).vynos).slice(0, 2);
const podleDostupnosti = (m, hotovo) => { const r = { null: 0, dily: 1, po: 2 }; return cekaji(m, hotovo).map((k) => [k, r[brani(m, hotovo, k)], chybiNa(m, k).celkem, cena(k)]).sort((a, b) => a[1] - b[1] || a[2] - b[2] || a[3] - b[3]).map(([k]) => k); };
export function vListe(m, hotovo, n = dosazenaOblast(hotovo)) { const zde = hlavniDvojice(n); for (const klic of podleDostupnosti(m, hotovo)) if (brani(m, hotovo, klic) === 'dily') { const c = chybiNa(m, klic), k = VZACNE.find((q) => c[q] && !zde.includes(q) && KOVY.indexOf(q) < KOVY.indexOf(zde[0])); if (k) return { kovy: [...zde, k], chybi: k }; } return { kovy: zde, chybi: null }; }
// Sklad: suroviny, které hráč už vytěžil, i když jich zrovna nemá nic · kde se těží, jen oblasti, kde už byl · na co se teď hodí, nejdřív to, co jde hned
export const vytezene = (m, hotovo) => KOVY.filter((k) => kusuRudy(m, k) > 0 || m.pocty?.[k] > 0 || kdeSeTezi(hotovo, k).length), kdeSeTezi = (hotovo, kov) => OBLASTI.filter((o) => o.cislo <= dosazenaOblast(hotovo) && o.vynos[kov]).map((o) => o.jmeno);
export const hodiSe = (m, hotovo, kov) => podleDostupnosti(m, hotovo).filter((k) => { const c = cenaKovu(k); return c[kov] > 0 || (c[LIBOVOLNY] > 0 && starsiNezCena(k).includes(kov)); }).slice(0, 3);
export function rozsvit(m, i) { const { kov, kusu: n } = cenaLampy(i); if (m.lampy.includes(i) || i >= LAMP2 || kusuRudy(m, kov) < n) return false; pridejRudu(m, kov, -n); m.lampy.push(i); return true; }
export const jdePostavit = (m, hotovo) => Object.keys(VSE).filter((k) => !brani(m, hotovo, k));
// Kolik kusů dá mise: 12 jistých za věci, dalších 12 podle toho, kolik rudy vyrubeš; zdvojená ruda z Klece dá nejvýš 6 navíc.
export const zisk = (ruda, celkem, strop = 18) => 12 + Math.min(strop, Math.round(12 * ruda / (celkem || 1))), stropRudy = (klec) => klec >= 2 ? 24 : 18; // Klec 2 zvedne strop z 18 na 24
// Čím mise platí, říká v tabulce oblastí vynos: z jistých 12 kusů je v druhé oblasti 8 železa a 4 mědi, z rudy stejně tak. Každá surovina se počítá podle toho, kolik ji hráč vyrubal; když v desce některá chybí, bere se podíl z veškeré rudy.
export const surovinyOblasti = (n) => KOVY.filter((k) => (oblastCislo(n) ?? OBLASTI.at(-1)).vynos[k]); // z čeho se v oblasti platí
const vynos = (mise) => oblastCislo(oblastMise(mise))?.vynos ?? OBLASTI.at(-1).vynos, hlavniKov = (mise) => Object.keys(vynos(mise))[0], jenMed = (mise) => Object.keys(vynos(mise)).join() === ZAKLADNI; // hlavní surovina oblasti je ve vynos první
export function ziskKovu(g, mise) { const v = vynos(mise), strop = stropRudy(g.stroj?.klec), celkem = g.rudaCelkemKovu ?? {}, podil = (k) => celkem[k] ? g.rudaKovu[k] / celkem[k] : g.rudaCelkem ? g.ruda / g.rudaCelkem : 0; return zKovu((k) => v[k] ? v[k] + Math.min(strop * v[k] / 12, Math.round(v[k] * podil(k))) : 0); }
// rozdělí n kusů v poměru výnosu oblasti; co zbude po zaokrouhlení, jde do poslední suroviny
const rozdel = (n, mise) => { const v = Object.entries(vynos(mise)), o = bezKovu(); let zbyva = n; v.forEach(([k, x], i) => { o[k] = i === v.length - 1 ? zbyva : Math.round(n * x / 12); zbyva -= o[k]; }); return o; };
// Co přibude proti rekordu. Opakovaná výhra dá aspoň 4 kusy hlavní suroviny oblasti, v první mědi, v druhé železa.
export const prirustekKovu = (zisk, rekord, poprve, mise) => zKovu((k) => k === hlavniKov(mise) ? prirustek(zisk[k], rekord[k], poprve) : Math.max(0, zisk[k] - rekord[k]));
export const rekordKovu = (h, mise) => h?.kovy ? { ...bezKovu(), ...h.kovy } : rozdel(h?.ruda ?? 0, mise);
// Všechno, co výhra změní v postupu: ruda, pečeti, rekord, zakázky. g = hra po závěrečném odstřelu, pred = {id, tahy, kusy, stat, vyrobek} těsně před ním, ukol = splněný Mistrův úkol.
// Vrací totéž, co dosud skládala hra.mjs (součty kusů), a navíc rozpis po kovech.
export function zapisVyhru(m, hotovo, mise, g, { ukol = false, pred }) { const stare = hotovo[mise.id], poprve = !stare, plna = !mise.boss && g.vyrubano >= g.rudaCelkem, z = ziskKovu(g, mise), r = rekordKovu(stare, mise), nove = [poprve, plna && !stare?.klec, ukol && !stare?.ukol], pribylo = prirustekKovu(z, r, poprve, mise), pecet = (n) => rozdel(n, mise), zaPeceti = secti(pecet(nove[1] ? m.stoji.klec ? 8 : 4 : 0), pecet(nove[2] ? 4 : 0)), kovy = zKovu((k) => Math.max(z[k], r[k]));
  for (const k of KOVY) pridejRudu(m, k, pribylo[k] + zaPeceti[k]); hotovo[mise.id] = { ruda: soucet(kovy), klec: plna || !!stare?.klec, ukol: ukol || !!stare?.ukol, ...(jenMed(mise) ? {} : { kovy }) };
  Object.assign(pred, { plna, vyrubanoKovu: g.vyrubanoKovu }); return { poprve, zisk: soucet(z), rekord: soucet(r), pribylo: soucet(pribylo), zaPeceti: soucet(zaPeceti), ziskKovu: z, rekordKovu: r, pribyloKovu: pribylo, zaPecetiKovu: zaPeceti, plna, ukol, nove, planky: poprve ? planky(mise.id) : [], zakazky: poVyhre(m, hotovo, pred).map((x) => x.co) }; }
// S výrobkem se úkol na tahy v záloze neuzná.
export const uznaUkol = (mise, g) => !(g.vyrobek && mise.ukol?.typ === 'zaloha');

// ---------- zakázky ----------
export const [ZAKAZKY, ZAKAZKY2] = OBLASTI.map((o) => o.zakazky ?? []);
const VSE_ZAKAZKY = OBLASTI.flatMap((o) => o.zakazky ?? []), zakazekDo = (n) => OBLASTI.filter((o) => o.cislo <= n).reduce((a, o) => a + (o.zakazky?.length ?? 0), 0);
export const zakazekCelkem = (hotovo) => zakazekDo(dosazenaOblast(hotovo)), chybiDodat = (m, z) => z.dej ? Math.max(0, z.dej - kusuRudy(m, z.kov ?? 'med')) : 0; // kolik kusů schází na odevzdání
// na tabuli visí tři, odložené jdou na konec fronty
export const visi = (m, hotovo) => { if (!m.stoji.hostinec1) return []; const o = m.odlozene ?? [], r = (z) => o.indexOf(z.id); return VSE_ZAKAZKY.filter((z) => m.zakazky[z.id] !== 'vzato' && (!z.kdy || hotovo[z.kdy]) && (!z.stoji || m.stoji[z.stoji])).sort((a, b) => r(a) - r(b)).slice(0, 3); };
// vyměnit jde jedna zakázka po každé výhře, zdarma
export function vymen(m, hotovo, id) { const z = visi(m, hotovo); if (!m.vymena || !z.some((x) => x.id === id) || m.zakazky[id] === 'splneno') return false; m.odlozene = [...(m.odlozene ?? []).filter((x) => x !== id), id]; if (visi(m, hotovo).some((x) => x.id === id)) return false; m.vymena = false; zkontroluj(m, hotovo); return true; }
// po výhře: co mise změnila v městečku; vrací nově splněné zakázky
export function poVyhre(m, hotovo, g) { m.vymena = true; for (const k of Object.keys(g.stat.dvojic)) m.kniha[k] = 1; if (g.stat.tramu) m.tramy++; m.pocty = { vrat: (m.pocty?.vrat ?? 0) + (g.stat.vrat ?? 0), ...zVzacnych((k) => (m.pocty?.[k] ?? 0) + (g.vyrubanoKovu?.[k] ?? 0)) }; if (druhaOblast(hotovo) && !/^B\d/.test(g.id)) m.klecRada = g.plna ? [...new Set([...(m.klecRada ?? []), g.id])].slice(-3) : []; return zkontroluj(m, hotovo, g); }
export function zkontroluj(m, hotovo, g = null) { return visi(m, hotovo).filter((z) => m.zakazky[z.id] !== 'splneno' && z.splni?.(g, m, hotovo) && (m.zakazky[z.id] = 'splneno')); }
// Lampa slíbená za zakázku: první zhasnutá ve své čtvrti, a když už tam svítí všechny, první ve druhé. undefined = svítí všechno, na co hráč zatím dosáhne.
const lampaZa = (m, hotovo, z) => { if (!z.lampa) return undefined; const vse = Array.from({ length: lampCelkem(hotovo) }, (_, k) => k).filter((k) => !m.lampy.includes(k)); return vse.find((k) => LAMPY[k].oblast === Number(z.lampa)) ?? vse[0]; };
const SLIB_LAMPY = ' Rozsvítí ti za to jednu lampu.';
export const textZakazky = (m, hotovo, z) => z.lampa && lampaZa(m, hotovo, z) === undefined ? z.co.replace(SLIB_LAMPY, '') : z.co; // co má stát na tabuli; lampu slíbí, jen když je co rozsvítit
export function vezmi(m, hotovo, id) { const z = visi(m, hotovo).find((x) => x.id === id); if (!z) return false; if (z.dej) { if (chybiDodat(m, z)) return false; pridejRudu(m, z.kov ?? ZAKLADNI, -z.dej); } else if (m.zakazky[id] !== 'splneno') return false; m.zakazky[id] = 'vzato'; m.dily += z.dily; const i = lampaZa(m, hotovo, z); if (i !== undefined) m.lampy.push(i); zkontroluj(m, hotovo); return true; }
export const planky = (idMise) => Object.keys(VSE).filter((k) => VSE[k].plan === idMise);

// ---------- Rýsovna: překreslené mise ----------
// Desky leží v mise2.mjs pod id R1 až R8, hlavní cesta je vynechává. Tady je jen to, který stupeň Rýsovny kterou otevře a podle které staré mise je nakreslená. Výhra se zapisuje do hotovo pod stejným id a platí jako mise druhé oblasti.
// Předlohy jsou samé mise z hlavní cesty, takže je v té době má hotové každý. R1–R4 dostanou vrata, R5–R8 i sudy.
export const PREKRESLENE = { R1: { dum: 'rysovna', puvodni: '9' }, R2: { dum: 'rysovna', puvodni: '14' }, R3: { dum: 'rysovna', puvodni: '16' }, R4: { dum: 'rysovna', puvodni: '22' }, R5: { dum: 'rysovna2', puvodni: '11' }, R6: { dum: 'rysovna2', puvodni: '18' }, R7: { dum: 'rysovna2', puvodni: '25' }, R8: { dum: 'rysovna2', puvodni: '31' } };
export const prekreslene = (m) => Object.keys(PREKRESLENE).filter((id) => m.stoji[PREKRESLENE[id].dum]); // které jsou otevřené, všechny naráz a v libovolném pořadí

// ---------- výrobky ----------
// m.vyrobky = {druh: kolik leží doma} · m.vMisi = {id mise: druh}, co je zrovna v rozehrané misi. Domy bez stoji má hráč od začátku. od = mise, od které jde vyrobit (stačí mít vyhranou předchozí nebo kteroukoli další na hlavní cestě).
// Jeden výrobek = jeden řádek: obr ikona · jmeno [první pád, čtvrtý pád] · kratce jméno do dlaždice a na lištu · popis jedna věta · dum, který ho naučí · cil: na co se používá (CILE ve vybava.mjs) · rada v misi
export const CENA_VYROBKU = KUSU_NA_DIL, VYROBKY = {
  svacina: { obr: 'svacina', jmeno: ['Svačina', 'Svačinu'], kratce: 'Svačina', popis: 'Dva tahy navíc.', dum: 'hostinec', stoji: 'hostinec2', od: 42, cil: 'sam', rada: 'Svačina už ti přidala dva tahy.' },
  mazivo: { obr: 'mazivo', jmeno: ['Mazivo', 'Mazivo'], kratce: 'Mazivo', popis: 'První vrták vezme dvě řady místo jedné.', dum: 'strojovna', od: 44, cil: 'sam', rada: 'Mazivo: první vrták, který vyjede, vezme i sousední řadu.' },
  olej: { obr: 'olej-na-panty', jmeno: ['Olej na panty', 'Olej na panty'], kratce: 'Olej', popis: 'Vyber vrata a otevře je i obyčejné spojení.', dum: 'kovarna', stoji: 'kovarna1', od: 48, cil: 'vrata', rada: 'Ťukni na vrata, která má otevřít i obyčejné spojení.' },
  vydreva: { obr: 'vydreva', jmeno: ['Výdřeva', 'Výdřevu'], kratce: 'Výdřeva', popis: 'Jednou vrátíš poslední tah.', dum: 'tesarna', stoji: 'tesarna1', od: 50, cil: 'tah', rada: 'Ťukni na výdřevu znovu a poslední tah se vrátí.' },
  bedna: { obr: 'bedna-ze-skladu', jmeno: ['Bedna ze skladu', 'Bednu ze skladu'], kratce: 'Bedna', popis: 'Do skály ti přibude nálož. Vykopej si ji.', dum: 'vez', od: 52, cil: 'sam', rada: 'Bedna přidala do skály nálož. Vykopej si ji.' },
  cocka: { obr: 'barvici-cocka', jmeno: ['Barvicí čočka', 'Barvicí čočku'], kratce: 'Čočka', popis: 'Jednou přebarvíš tři kameny, jak chceš.', dum: 'dilna', stoji: 'dilna1', od: 54, cil: 'kameny', rada: 'Ťukni až na tři kameny a dole vyber barvu.' },
  kara: { obr: 'sud-na-kare', jmeno: ['Sud na káře', 'Sud na káře'], kratce: 'Kára', popis: 'Vyber sloupec a spadne do něj sud s jedním nábojem.', dum: 'pracharna', stoji: 'pracharna1', od: 58, cil: 'sloupec', rada: 'Ťukni na sloupec, kam má sud spadnout.' },
  kyselina: { obr: 'kapka-kyseliny', jmeno: ['Kapka kyseliny', 'Kapku kyseliny'], kratce: 'Kyselina', popis: 'Třem skalám ubere po ráně. Vrata neotevře.', dum: 'tavirna', od: 62, cil: 'skaly', rada: 'Označ až tři skály. Ťukni na označenou a kyselina se použije.' },
};
const BEZ_VYROBKU = OBLASTI.flatMap((o) => o.mise.filter((x) => x.sloj || x.bezVyrobku).map((x) => x.id));
// Výrobek stojí jeden díl kterékoli suroviny. Předvybraná je ta s největší zásobou, kterou nepotřebuje žádný nákup s plánkem; v první oblasti je to vždycky měď.
export const platidla = (m, hotovo) => podleOblibenosti(m, hotovo, KOVY.filter((k) => kusuRudy(m, k) >= CENA_VYROBKU)), chybiNaVyrobek = (m) => Math.max(0, CENA_VYROBKU - Math.max(...KOVY.map((k) => kusuRudy(m, k))));
// proč nejde vyrobit: 'hostinec' (nestojí Hostinec 2) · 'mise' (ještě brzy) · 'dum' (nestojí dům) · 'med' (žádné suroviny není celý díl) · null = jde
export function braniVyrobit(m, hotovo, druh) { const x = VYROBKY[druh]; if (!m.stoji.hostinec2) return 'hostinec'; if (dosel(hotovo) < x.od - 1) return 'mise'; if (x.stoji && !m.stoji[x.stoji]) return 'dum'; return chybiNaVyrobek(m) ? 'med' : null; }
export function vyrob(m, hotovo, druh, kov = platidla(m, hotovo)[0]) { if (braniVyrobit(m, hotovo, druh) || !(kusuRudy(m, kov) >= CENA_VYROBKU)) return false; pridejRudu(m, kov, -CENA_VYROBKU); m.vyrobky = { ...m.vyrobky, [druh]: (m.vyrobky?.[druh] ?? 0) + 1 }; return true; }
// proč nejde vzít do nové mise: 'mise' (první oblast, tvrdé sloje a mise 64 jsou bez výrobků) · 'nema' (doma žádný neleží) · 'zbytecny' (olej do mise bez vrat) · null = jde
export function braniVzit(m, mise, druh) { if (oblastMise(mise) < 2 || mise.sloj || BEZ_VYROBKU.includes(mise.id)) return 'mise'; if (!(m.vyrobky?.[druh] > 0)) return 'nema'; return druh === 'olej' && !/[#=%]/.test((mise.mapa ?? []).join('')) ? 'zbytecny' : null; }
// Jediný krok spotřeby: volá se po každé odehrané akci, hned po změně g.stav. První tah výrobek odečte, prohra ho vrátí, výhra ho nechá propadnout; opakované volání nic nezmění.
// false = výrobek se nepodařilo odečíst (doma už není). Nestane se, když se mise zakládá jen s tím, co pustil braniVzit.
export function vyrobekPoTahu(m, id, g) { if (g.stav === 'prohra') { vratVyrobek(m, id); return true; } const druh = g.vyrobek?.druh; if (m.vMisi?.[id] !== druh) vratVyrobek(m, id); if (druh && m.vMisi?.[id] !== druh) { if (!(m.vyrobky?.[druh] > 0)) return false; m.vyrobky = { ...m.vyrobky, [druh]: m.vyrobky[druh] - 1 }; m.vMisi = { ...m.vMisi, [id]: druh }; } if (g.stav === 'vyhra') propadne(m, id); return true; }
const propadne = (m, id) => { const { [id]: druh, ...zbytek } = m.vMisi ?? {}; m.vMisi = zbytek; return druh ?? null; };
export function vratVyrobek(m, id) { const druh = propadne(m, id); if (druh) m.vyrobky = { ...m.vyrobky, [druh]: (m.vyrobky?.[druh] ?? 0) + 1 }; return druh; }
// Po každém smazání rozehrané desky (nový začátek, změněná nebo poškozená deska) i po načtení: výrobek z mise, která už rozehraná není, se vrátí domů.
export function srovnejVyrobky(m, rozehrane) { return Object.keys(m.vMisi ?? {}).filter((id) => !rozehrane?.[id]).map((id) => vratVyrobek(m, id)); }

// ---------- co hráči říct ----------
export const sklonuj = (n, a, b, c) => `${n === 0 ? 0 : n} ${n === 1 ? a : n >= 2 && n <= 4 ? b : c}`, ze = (n) => `${/^([23467]|1[23467]|4\d|[67]\d|1\d\d)$/.test(n) ? 'ze' : 'z'} ${n}`, dilu = (n) => n === 0 ? 'žádný díl' : sklonuj(n, 'díl', 'díly', 'dílů'), kusu = (n) => sklonuj(n, 'kus', 'kusy', 'kusů');
export const maDilu = (m) => m.dily + Math.floor(m.kusy / KUSU_NA_DIL);
// cena slovy: '4 díly', '5 dílů železa a 2 díly mědi', u štoly 'díly máš ze štoly'; chybiText říká, co ještě přinést
const poKovech = (x) => vycet([...VZACNE, LIBOVOLNY].filter((k) => x[k]).map((k) => `${dilu(x[k])} ${KOHO(k)}`));
export const cenaText = (klic) => { const x = kup(klic); return x.zdarma ? 'díly máš ze štoly' : x.oblast > 1 ? poKovech(x.cena) : dilu(cena(klic)); }, chybiText = (m, klic) => { const c = chybiNa(m, klic); return !c.celkem ? '' : kup(klic).oblast === 1 || m.dily ? dilu(c.celkem) : poKovech(c); };
// nejbližší stavba, na kterou má hráč plánek, ale ještě ne díly
export function nejbliz(m, hotovo) { const k = Object.keys(VSE).filter((x) => brani(m, hotovo, x) === 'dily').sort((a, b) => cena(a) - cena(b))[0]; if (!k) return null; const chybi = chybiNa(m, k); return { klic: k, ma: cena(k) - chybi.celkem, chce: cena(k), chybi }; }
// převod postupu z doby, kdy výbavu dávaly přímo mise: co už hráč používal, to stojí; Hostinec si postaví sám
export function prevedStary(hotovo, med) { const m = noveMesto(); for (const [k, x] of Object.entries(KUPY)) if (hotovo[x.plan] && !['hostinec1', 'proud'].includes(k)) m.stoji[k] = true; m.kusy = Math.max(0, Math.min(120, Math.floor(Number(med)) || 0)); return m; }
const objekt = (x) => x && typeof x === 'object' && !Array.isArray(x) ? x : {}, cislo = (x) => Number.isFinite(x) && x > 0 ? Math.floor(x) : 0;
const vyber = (x, f) => Object.fromEntries(Object.entries(objekt(x)).filter(([k, v]) => f(v, k))), pole = (x) => Array.isArray(x) ? x : [];
export function opravMesto(x) { const n = noveMesto(), s = objekt(x), p = objekt(s.pocty); return { ...n, ...s, ...sklad((k) => cislo(s[SUROVINY[k].sklad])), dily: cislo(s.dily), tramy: cislo(s.tramy), stoji: objekt(s.stoji), zakazky: vyber(s.zakazky, (v) => v === 'splneno' || v === 'vzato'), kniha: objekt(s.kniha), lampy: [...new Set(pole(s.lampy))].filter((i) => Number.isInteger(i) && i >= 0 && i < LAMP2), odlozene: pole(s.odlozene), vyrobky: Object.fromEntries(Object.keys(VYROBKY).map((d) => [d, cislo(objekt(s.vyrobky)[d])]).filter(([, v]) => v)), vMisi: vyber(s.vMisi, (v) => typeof v === 'string' && Object.hasOwn(VYROBKY, v)), brasna: typeof s.brasna === 'string' ? s.brasna : null, pocty: { vrat: cislo(p.vrat), ...zVzacnych((k) => cislo(p[k])) }, klecRada: pole(s.klecRada).filter((i) => typeof i === 'string') }; }
// Uložení verze 4: dvě rudy a výrobky. u = celé uložení už převedené na verzi 3, verze = jakou mělo při načtení. Starý postup má železo 0 a nic neztratí; poškozené části se opraví, ostatní zůstanou.
export function prevedUlozeni(u, verze = u.verze ?? 1) { u.mesto = opravMesto(u.mesto); if (!(verze >= 4)) Object.assign(u.mesto, zVzacnych(() => 0), { vyrobky: {}, vMisi: {} }); u.hotovo = objekt(u.hotovo);
  for (const [id, h] of Object.entries(u.hotovo)) { const x = objekt(h), k = objekt(x.kovy), mise = { id }; if (!h) { delete u.hotovo[id]; continue; } const kovy = jenMed(mise) ? null : x.kovy ? zKovu((q) => cislo(k[q])) : rozdel(cislo(x.ruda), mise); u.hotovo[id] = { ...x, ruda: kovy ? soucet(kovy) : cislo(x.ruda), ...(x.klec === undefined ? {} : { klec: !!x.klec }), ...(x.ukol === undefined ? {} : { ukol: !!x.ukol }), ...(kovy ? { kovy } : {}) }; }
  srovnejVyrobky(u.mesto, u.rozehrane = objekt(u.rozehrane)); u.verze = 4; return u; }
export { objekt };
