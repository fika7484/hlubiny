// Kde leží který obrázek (hra/grafika). Obrázky, které přinesla oblast, má v tabulce oblastí (obrazky) a leží ve složce oblast<číslo>; ostatní pozná podle začátku jména.
// V sestavené hře leží všechny vedle sebe, tam se tohle nepoužije.
import { OBLASTI, cisloOblasti } from './oblasti.js'; import { BOSSOVE } from './boss.js'; import { SUROVINY } from './suroviny.js'; import { CASTI_MESTA } from './mestocasti.js'; import { PREKAZKY, obrazkyPrekazek, rudyMise } from './prekazky.js'; import { SKALA, obrazkyRudy, obrazkySkaly } from './skala.js'; import { VYROBKY, surovinyOblasti } from './stavba.js';
const SLOZKY = [[/^(mesto|detail-)/, 'mestecko'], [/^dul-/, 'dul'], [/^menu-/, 'menu'], [/^boss-/, 'bossove'], [/^(bagr|bez-bagru)-/, 'bagr'], [/^r-/, 'rozhrani'], [/^(npc|portret)-/, 'postavy'], [/^stavba-/, 'stavby'], [/^tajn/, 'tajne'], [/^ruda-/, 'ruda']];
const KDE = new Map([...CASTI_MESTA.filter((c) => c.od > 1).flatMap((c) => Object.values(c.obraz).map((n) => [n, c.od])), ...OBLASTI.flatMap((o) => (o.obrazky ?? []).map((n) => [n, o.cislo]))]); // malba další části města patří oblasti, se kterou přijde
export const oblastObrazku = (n) => KDE.get(n) ?? null; // která oblast obrázek přinesla; null = patří celé hře
export function cestaObrazku(n) { const o = oblastObrazku(n), s = o ? `oblast${o}` : SLOZKY.find(([r]) => r.test(n))?.[1]; return `grafika/${s ? `${s}/` : ''}${n}.png`; }

// ---------- co je kdy v paměti ----------
// Co ke které misi patří, se čte z její desky, takže nová mise nikam nic dopisovat nemusí. Obrázek, na který se tu zapomene, si hra řekne sama, až ho má nakreslit (obr v hra.mjs).
export function obrazkyMise(m) { const z = m.mapa.join(''), utoky = Object.values(m.boss?.utoky ?? {}).map((u) => u[0]); return [...m.veci.map((v) => v.typ), ...obrazkyPrekazek(m), ...(utoky.includes('klice') ? PREKAZKY.vrata.obrazky : []), ...[...new Set(Object.entries(rudyMise(m)).filter(([q]) => z.includes(q)).map(([, r]) => r.kov))].flatMap((k) => obrazkyRudy(k))]; }
export const vzhledOblasti = (o) => [o.vzhled.sirka, o.vzhled.vyska];
// všechno, co oblast potřebuje: pozadí, skálu, desky svých misí a strážního stroje, suroviny, výrobky do mise a co přinesla do městečka
export const obrazkyOblasti = (o) => [...new Set([...vzhledOblasti(o), ...(o.vzhled.skala === SKALA ? [] : obrazkySkaly(o.vzhled.skala)), ...[...o.mise, ...BOSSOVE.filter((b) => b.oblast === o.cislo)].flatMap(obrazkyMise), ...surovinyOblasti(o.cislo).map((k) => SUROVINY[k].obr), ...(o.cislo > 1 ? Object.values(VYROBKY).map((v) => v.obr) : []), ...(o.obrazky ?? [])])];
// Ze kterých oblastí je v misi něco vidět: vlastní, a každá, jejíž obrázek na desce leží. Podle toho se připraví i jejich zvuky.
export const oblastiMise = (m, navic = []) => [...new Set([cisloOblasti(m), ...[...(m.mapa && m.veci ? obrazkyMise(m) : []), ...navic].map(oblastObrazku)])].filter(Boolean);
export const pobliz = (c) => OBLASTI.filter((o) => Math.abs(o.cislo - c) <= 1); // v paměti je oblast, kde hráč je, a dvě sousední
// Velké malby vzdálených oblastí se pouští, jedna zabere asi 6 MB. Drobné obrázky do desky zůstávají, celá oblast jich má pár MB.
export const VELKE = new Set(OBLASTI.flatMap((o) => [...vzhledOblasti(o), ...(o.obrazky ?? []).filter((n) => n.startsWith('detail-'))]));
export const pustit = (c) => { const chci = new Set(pobliz(c).flatMap(obrazkyOblasti)); return [...VELKE].filter((n) => !chci.has(n)); };
