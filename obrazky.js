// Kde leží který obrázek (hra/grafika). Obrázky, které přinesla oblast, má v tabulce oblastí (obrazky) a leží ve složce oblast<číslo>; ostatní pozná podle začátku jména.
// V sestavené hře leží všechny vedle sebe, tam se tohle nepoužije.
import { OBLASTI, cisloOblasti } from './oblasti.js'; import { BOSSOVE } from './boss.js'; import { SUROVINY } from './suroviny.js'; import { CASTI_MESTA } from './mestocasti.js'; import { PREKAZKY, obrazkyPrekazek, rudyMise } from './prekazky.js'; import { SKALA, obrazkyRudy, obrazkySkaly } from './skala.js'; import { VYROBKY, kup, surovinyOblasti } from './stavba.js'; import { S_OBRAZKEM } from './powerupy.js'; import { OBRAZKY_ZON } from './obrazkyzon.js';
const SLOZKY = [[/^(mesto|detail-|ozdoba-|vitrina-)/, 'mestecko'], [/^dul-/, 'dul'], [/^menu-/, 'menu'], [/^(boss|brani|schopnost|krmeni)-/, 'bossove'], [/^(bagr|bez-bagru)-/, 'bagr'], [/^r-/, 'rozhrani'], [/^(npc|portret)-/, 'postavy'], [/^stavba-/, 'stavby'], [/^tajn/, 'tajne'], [/^ruda-/, 'ruda'], [/^skala[345]-/, 'oblast4'], [/^(vlacek-|ikona-vlacek$)/, 'oblast12'] /* díly vláčku potřebuje i Rýsovna a pozdější zóny */, [/^(nebe|souhvezdi)-/, 'oblast18'] /* nebe z dalekohledu: načte se, až ho hráč otevře, a jen souhvězdí dohraných oblastí */];
const KDE = new Map([...Object.entries(OBRAZKY_ZON).flatMap(([c, l]) => l.map((n) => [n, +c])) /* i zóna, jejíž řádek v tabulce ještě není; ostatní řádky mají přednost */, ...CASTI_MESTA.filter((c) => c.od > 1).flatMap((c) => Object.values(c.obraz).map((n) => [n, c.od])), ...OBLASTI.flatMap((o) => (o.obrazky ?? []).map((n) => [n, o.cislo]))]); // malba další části města patří oblasti, se kterou přijde
export const oblastObrazku = (n) => KDE.get(n) ?? null; // která oblast obrázek přinesla; null = patří celé hře
export function cestaObrazku(n) { const o = oblastObrazku(n), s = o ? `oblast${o}` : SLOZKY.find(([r]) => r.test(n))?.[1]; return `grafika/${s ? `${s}/` : ''}${n}.png`; }

// ---------- náhrady za obrázky, které ještě nejsou nakreslené ----------
// Jediné místo, kde se nahrazují: jméno, které hra chce → hotový obrázek, který se zatím ukáže. Až relace Obrázky dodá skutečný, smaže se jeho řádek a jméno přijde do pole obrazky v řádku oblasti (oblasti.mjs). Prázdná tabulka = nic nechybí, hlídá to test.
// Krystaly drúz tu nejsou, ty si náhradu kreslí v druza.mjs.
export const NAHRADY = {}; // zapisuje se jako 'jmeno-ktere-chybi': 'jmeno-hotoveho'
export const skutecny = (n) => NAHRADY[n] ?? n;

// ---------- co je kdy v paměti ----------
// Co ke které misi patří, se čte z její desky, takže nová mise nikam nic dopisovat nemusí. Obrázek, na který se tu zapomene, si hra řekne sama, až ho má nakreslit (obr v hra.mjs).
export function obrazkyMise(m) { if (m.boss?.propadni) return []; /* šachta nemá mapu ani věci, její obrázky zná sachta.mjs */ const z = m.mapa.join(''), utoky = Object.values(m.boss?.utoky ?? {}).map((u) => u[0]); return [...m.veci.map((v) => v.typ), ...obrazkyPrekazek(m), ...(m.prinasi?.stroj?.jadro || m.chce?.stroj === 'jadro' ? ['jadro'] : []) /* Tavicí jádro na desce nebo na liště: hotové v mapě smí ležet jen v takové misi */, ...(utoky.includes('klice') ? PREKAZKY.vrata.obrazky : []), ...[...new Set(Object.entries(rudyMise(m)).filter(([q]) => z.includes(q)).map(([, r]) => r.kov))].flatMap((k) => obrazkyRudy(k))]; }
// Bez čeho se deska nespustí: kameny, skála, power-upy, co na ní leží, a pozadí. Všechno ostatní se smí doplnit až za hry.
export const bezCeho = (m, o, kameny) => [...new Set([...kameny, ...S_OBRAZKEM, ...obrazkySkaly(o.vzhled.skala), ...(m.mapa && m.veci ? obrazkyMise(m) : []), ...surovinyOblasti(o.cislo).map((k) => SUROVINY[k].obr) /* panel nad deskou */, ...vzhledOblasti(o)])];
export const vzhledOblasti = (o) => [o.vzhled.sirka, o.vzhled.vyska];
// všechno, co oblast potřebuje: pozadí, skálu, desky svých misí a strážního stroje, suroviny, výrobky do mise a co přinesla do městečka
export const obrazkyOblasti = (o) => [...new Set([...vzhledOblasti(o), ...(o.vzhled.skala === SKALA ? [] : obrazkySkaly(o.vzhled.skala)), ...[...o.mise, ...BOSSOVE.filter((b) => b.oblast === o.cislo)].flatMap(obrazkyMise), ...surovinyOblasti(o.cislo).map((k) => SUROVINY[k].obr), ...(o.cislo > 1 ? Object.values(VYROBKY).filter((v) => (!v.stoji || kup(v.stoji)) && cisloOblasti({ id: `${v.od}` }) <= o.cislo).map((v) => v.obr) : []), ...(o.obrazky ?? [])])];
// Ze kterých oblastí je v misi něco vidět: vlastní, a každá, jejíž obrázek na desce leží. Podle toho se připraví i jejich zvuky.
// Překážka, kterou zatím kreslí jen kód (kvádr, znělec, kapky kovu, kelímek), obrázek nemá, patří proto oblasti, ve které se objevila poprvé. Bez toho by v pozdější misi napoprvé zazněl náhradní tón.
const prekazkyMise = (m) => { const z = m.mapa.join(''); return Object.entries(PREKAZKY).filter(([, p]) => p.mise?.(m, z)).map(([k]) => k); }; let prvni = null;
const oblastPrekazky = (k) => (prvni ??= new Map([...OBLASTI].sort((a, b) => b.cislo - a.cislo).flatMap((o) => o.mise.flatMap((m) => prekazkyMise(m).map((q) => [q, o.cislo > 1 ? o.cislo : null /* co je už v první, patří celé hře */]))))).get(k);
export const oblastiMise = (m, navic = []) => [...new Set([cisloOblasti(m), ...[...(m.mapa && m.veci ? obrazkyMise(m) : []), ...navic].map(oblastObrazku), ...(m.mapa && m.veci ? prekazkyMise(m).map(oblastPrekazky) : [])])].filter(Boolean);
export const pobliz = (c) => OBLASTI.filter((o) => Math.abs(o.cislo - c) <= 1); // v paměti je oblast, kde hráč je, a dvě sousední
// Velké malby vzdálených oblastí se pouští, jedna zabere asi 6 MB. Drobné obrázky do desky zůstávají, celá oblast jich má pár MB.
export const VELKE = new Set(OBLASTI.flatMap((o) => [...vzhledOblasti(o), ...(o.obrazky ?? []).filter((n) => n.startsWith('detail-'))]).concat('nebe-sirka', 'nebe-vyska'));
export const pustit = (c) => { const chci = new Set(pobliz(c).flatMap(obrazkyOblasti)); return [...VELKE].filter((n) => !chci.has(n)); };
