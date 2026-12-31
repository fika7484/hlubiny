// Co platí pro mise všech oblastí: pořadí, výbava, nářadí do mise a Mistrovy úkoly. Desky leží po oblastech v mise1.mjs, mise2.mjs…, seznam oblastí v oblasti.mjs.
import { OBLASTI, cisloOblasti, hlavniOblasti, jePrekreslena, oblastCislo } from './oblasti.js';
import { BOSSOVE, CHYSTANI, SACHTY } from './boss.js'; import { braniVzit, nakupy } from './stavba.js'; import { MODULY, NARADI as TABULKA_NARADI, NASTROJE, NOVY_STROJ, POWERUPY, pole } from './powerupy.js';
export const MISE1 = OBLASTI[0].mise, NABIJENI = OBLASTI[1].nabijeni; // první oblast a tempo výtahu druhé, ptají se na ně měřicí nástroje a testy
export const MISE = OBLASTI.flatMap((o) => o.nabijeni ? o.mise.map((m) => ({ nabijeni: o.nabijeni, ...m })) : o.mise); // celá hra v pořadí
export const zPrvni = (id) => cisloOblasti({ id }) === 1; // leží mise v první oblasti?
export const podleId = (id) => MISE.find((m) => m.id === id) ?? [...BOSSOVE, ...CHYSTANI, ...SACHTY].find((m) => m.id === id); // souboje se strážními stroji nejsou mezi misemi, mají vlastní seznam
export const prekreslena = (m) => jePrekreslena(m?.id), NA_MAPE = MISE.filter((m) => !prekreslena(m)); // R1 až R8 se hrají z Rýsovny, na mapě dolu ani v jejích součtech nejsou
export const HLAVNI = NA_MAPE.filter((m) => !m.stola).map((m) => m.id); // pořadí hlavní cesty přes všechny oblasti; štoly a překreslené mise R1 až R8 na ní neleží
export const posledniVOblasti = (id) => hlavniOblasti(oblastCislo(cisloOblasti({ id }))).at(-1).id; // mise, kterou oblast končí (první oblast: 32)
// Těžké mise: bez vylepšení, na která už hráč dostal plánky, skoro nejdou. Hlídá to nastroje/krivka.mjs.
export const TEZKE = MISE.filter((m) => m.tezka).map((m) => m.id);
// Má hráč díl, bez kterého sloj skoro nejde? st = který stupeň modulu nebo stavby je potřeba, jinak druhý.
export const maDil = (m, v) => !m.chce || (m.chce.naradi ? (v.naradi[m.chce.naradi] ?? 0) >= (m.chce.st ?? 1) : (v.stroj[m.chce.stroj] ?? 0) >= (m.chce.st ?? 2));
// Výbava hráče, který hned kupuje, na co dostal plánek: účinek bere z tabulek nákupů (pole da), Brašnářství mu přidá krumpáč. K tomu patří, co půjčí rozehraná mise (prinasi). Pole dava u misí se nečte.
export const ZAKLAD = NOVY_STROJ; // nový stroj neumí ze spojení nic
export function vybava(jeHotova, mise = null, seznam = MISE) { const v = { stroj: { ...ZAKLAD }, naradi: {} }, pridej = (d) => { if (d?.navic) v.navic = d.navic; for (const k of ['stroj', 'naradi']) for (const [n, s] of Object.entries(d?.[k] ?? {})) v[k][n] = Math.max(v[k][n] ?? 0, s); };
  for (const [k, x] of nakupy()) if (jeHotova(x.plan)) { pridej(x.da); if (k === 'brasnarstvi') v.navic = { krumpac: 1 }; } pridej(mise?.prinasi); return v; }
export const NARADI = NASTROJE;
export { MODULY };
// Kolik kusů nářadí hráč do mise dostane. Mockup má na liště ×7, ×4 a ×3; tady počet roste se stavbami. Žádný stupeň nesmí počet snížit. Od druhé oblasti tempo drží NABIJENI, ne počty.
export const POCTY = pole(TABULKA_NARADI, 'kusu');
// v.navic = { druh: 1 }: Brašnářství přidá kus nářadí, které si hráč zvolil (plní ho vybava v stavba.mjs)
export const kusu = (n, v, mise = null) => { const p = POCTY[n], st = n === 'krumpac' ? v.stroj.krumpac ?? 1 : v.naradi[n]; return Math.min(p[Math.min(st, p.length) - 1] + (v.navic?.[n] ?? 0), mise?.pocty?.[n] ?? 9); }; // mise smí počet jen snížit, i s Brašnářstvím
// Do mise jdou všechny moduly, které hráč má, a tři druhy nářadí. Doporučenou sestavu má mise, jinak první tři v pořadí. chci = { naradi: [druhy], moduly: které ukázat první }.
// Do tvrdé sloje výtah bez potřebného dílu nářadí nepošle (od druhé oblasti), jinak by sloj držela jen naoko.
// osazene je vždy null: žádný modul nepracuje o stupeň níž. Pořadí v moduly zůstalo: první tři jsou ty, které obraz ukazoval dřív, čtvrtý je za nimi.
// Kde v řadě míst co leží. chci = [druh, nebo null pro místo, které hráč sám vyprázdnil], bez = co z výbavy vyndal: tím se prázdné místo samo nezaplní, novým nářadím ano. Míst je jen tolik, kolik má hráč druhů.
export const MIST_NARADI = 3;
export function rozloz(ma, chci, bez, kolik = MIST_NARADI) { const n = Math.min(kolik, ma.length), chce = (Array.isArray(chci) ? chci : []).filter((x, i, a) => x === null || (ma.includes(x) && a.indexOf(x) === i)), o = (chce.length > n ? chce.filter((x) => x !== null) : chce).slice(0, n), zbytek = ma.filter((x) => !o.includes(x) && !bez?.includes?.(x)); while (o.length < n) o.push(null); return o.map((x) => x ?? zbytek.shift() ?? null); }
export function sestava(mise, v, chci = mise.sestava) { const umi = MODULY.filter((m) => v.stroj[m] > 0).sort((a, b) => (v.stroj[b] ?? 1) - (v.stroj[a] ?? 1)), kusy = NARADI.filter((n) => v.naradi[n]), vyber = (vse, a) => [...(Array.isArray(a) ? a : a = []).filter((x) => vse.includes(x)), ...vse.filter((x) => !a.includes(x))];
  const mod = vyber(umi, chci?.moduly), nar = rozloz(kusy, chci?.naradi, chci?.bez).filter(Boolean); return { stroj: v.stroj, osazene: null, naradi: { ...Object.fromEntries(nar.map((n) => [n, mise.nabijeni && mise.sloj && !maDil(mise, v) ? 0 : kusu(n, v, mise)])), ...(v.naradi.korunka ? { korunka: mise.pocty?.korunka ?? (v.stroj.korunka >= 5 ? 2 : 1) } : {}) }, moduly: mod, kusy: nar }; }
// výbava běžného hráče, který hrál mise v pořadí seznamu; pro měření (seznam smí mít i mise, které ve hře ještě nejsou). Mise s po: '41' se počítá, jako by se hrála hned po ní.
export const obvykla = (id, bezDilu = false, seznam = MISE) => { const m = seznam.find((x) => x.id === id), n = m.po ? seznam.findIndex((x) => x.id === m.po) + 1 : seznam.indexOf(m); return { ...sestava(m, vybava((x) => { const k = seznam.findIndex((y) => y.id === x); return (k >= 0 && k < n && !(bezDilu && x === `${id}A`)) || (!bezDilu && m.sloj && x === `${id}A`); }, m, seznam)), ...(bezDilu ? { bezDilu: true } : {}) }; };
// ---------- Mistrův úkol (třetí pečeť) ----------
const JM = pole(POWERUPY, 'koho'), CIM = { ...pole(POWERUPY, 'cim'), dvojice: 'dvojicí', pad: 'pádem věci', sud: 'sudem', ventil: 'ventilem' };
const vrat = (n) => `${[, 'jedna', 'dvoje', 'troje', 'čtvera', 'patera', 'šestera'][n] ?? n} vrata`, sklon = (n, a, b, c) => n === 1 ? a : `${n} ${n < 5 ? b : c}`;
const jdeVzitVyrobek = (m) => !!m && !(parseInt(m.id) <= 42) /* výrobky začínají Hostincem 2 po misi 42, dřív o nich úkol nemluví */ && !m.bezVyrobku && !m.prinasi?.vyrobek && !braniVzit({ vyrobky: { svacina: 1 } }, m, 'svacina'); // pustí hra do téhle mise nějaký výrobek? Svačina se smí všude, kam vůbec něco
export const UKOLY = { // text a podmínka; ptá se na stav ve chvíli výhry, před závěrečným odstřelem
  zaloha: [(u, D, m) => `Vyhraj ${jdeVzitVyrobek(m) ? 'bez výrobku ' : ''}a nech si aspoň ${u.n} ${u.n < 5 ? 'tahy' : 'tahů'}.`, (g, u) => g.tahy >= u.n && (!g.vyrobek || !!g.vyrobek.pujceny)], // s výrobkem se neuzná: Svačina a Výdřeva by úkol koupily za měď
  bezNaradi: [() => 'Vyhraj a nepoužij nářadí.', (g) => !g.stat.naradi],
  dvojice: [(u, D) => `Slož dvojici ${D[u.klic]}.`, (g, u) => (g.stat.dvojic[u.klic] ?? 0) > 0],
  ruzneDvojice: [(u) => `Slož ${u.n} dvojice power-upů. Stejná se počítá jen jednou.`, (g, u) => Object.keys(g.stat.dvojic).length >= u.n],
  skalTah: [(u) => `Rozbij ${u.n} polí skály jedním tahem.`, (g, u) => g.stat.nejTah >= u.n],
  skalPad: [(u) => `Rozbij ${u.n} ${u.n < 5 ? 'pole' : 'polí'} skály jedním pádem věci.`, (g, u) => g.stat.nejPad >= u.n],
  nabito: [(u) => u.n > 1 ? `Uvolni ${u.n} věci, když je nad nimi ve sloupci power-up.` : 'Uvolni věc, když je nad ní ve sloupci power-up.', (g, u) => g.stat.nabito >= u.n],
  bezTypu: [(u) => `Vyhraj a nevyrob ani ${u.t === 'vrtak' ? 'jeden vrták' : u.t === 'naloz' ? 'jednu nálož' : `jednoho kanárka`}.`, (g, u) => !g.stat.vyrobeno[u.t]],
  vyrob: [(u) => `Vyrob ${u.n}× ${JM[u.t]}.`, (g, u) => (g.stat.vyrobeno[u.t] ?? 0) >= u.n],
  vlny: [(u) => `Zahraj tah, po kterém se kameny spojí ${u.n}krát za sebou.`, (g, u) => g.stat.vlna >= u.n],
  naposled: [(u, D, m) => `Nech si na konec: ${m.veci[u.vec].jmeno}.`, (g, u) => g.stat.poradi.at(-1) === u.vec],
  nejdriv: [(u, D, m) => `Jako první uvolni tuhle věc: ${m.veci[u.vec].jmeno}.`, (g, u) => g.stat.poradi[0] === u.vec],
  // druhá oblast; čím vrata padla, říká g.stat.vrata, dvoukřídlá se počítají jednou
  vrataCim: [(u) => `Otevři ${u.cim === 'ventil' && (u.n ?? 1) > 1 ? 'ventily' : CIM[u.cim]} aspoň ${vrat(u.n ?? 1)}.`, (g, u) => (g.stat.vrata?.[u.cim] ?? 0) >= (u.n ?? 1)],
  vrataTah: [(u) => `Otevři ${vrat(u.n)} jedním tahem.`, (g, u) => (g.stat.nejVrat ?? 0) >= u.n],
  sudu: [(u) => `Odpal ${sklon(u.n, 'jeden sud', 'sudy', 'sudů')}.`, (g, u) => (g.stat.sudu ?? 0) >= u.n],
  sudSkal: [(u) => `Rozbij ${sklon(u.n, 'jedno pole', 'pole', 'polí')} skály jedním výbuchem sudu.`, (g, u) => (g.stat.nejVybuch ?? 0) >= u.n],
  sudSudem: [(u) => `Zapal ${sklon(u.n, 'jeden sud', 'sudy', 'sudů')} jiným sudem.`, (g, u) => (g.stat.sudSudem ?? 0) >= u.n],
  odtazeny: [(u) => `Posuň zapálený sud a jeho výbuchem rozbij ${sklon(u.n, 'jedno pole', 'pole', 'polí')} skály.`, (g, u) => (g.stat.nejOdtazeny ?? 0) >= u.n],
};
// Za co byla odměna, dokud hráč o mistrových úkolech ještě neví (pečeti se ukážou až s desátou misí). Později se úkol jmenuje jménem.
const ZA_UKOL = { zaloha: 'za ušetřené tahy', vyrob: 'za výrobu power-upů', ruzneDvojice: 'za dvojice', nabito: 'za připravený power-up', bezNaradi: 'za hru bez nářadí', skalPad: 'za silný pád', skalTah: 'za silný zásah' };
export const zaUkol = (m, sPecetmi) => !sPecetmi && ZA_UKOL[m.ukol?.typ] || 'za mistrův úkol';
export const textUkolu = (m, D) => m.ukol ? UKOLY[m.ukol.typ][0](m.ukol, D, m) : null, splnil = (m, g) => !!m.ukol && UKOLY[m.ukol.typ][1](g, m.ukol);
