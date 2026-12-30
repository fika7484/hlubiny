// Co všechno jde v misi získat a kolik z toho hráč má. Podle toho je štítek na mapě dolu šedý, bronzový, nebo zlatý (Filip 29. 12. 2026).
// Počítají se dohromady věci, pole rudy a mistrův úkol. Ruda se bere z nejlepší výhry, úkol stačí splnit jednou. Bez obrazu a ukládání, stejně jako vysledek.mjs.
import * as J from './jadro.js'; import { MISE, prekreslena } from './mise.js'; import { oblastCislo } from './oblasti.js'; import { oblastMise, rekordKovu } from './stavba.js'; import { KOVY } from './suroviny.js';
const NA_POLE = 2; // kolik rudy je v jednom poli, HODNOTA_RUDY v jadro.mjs
const pamet = new WeakMap(), start = (m) => { let x = pamet.get(m); if (!x) { let g = null; try { g = J.zacni({ ...m, nejmenTahu: 0 }, { seed: 1 }); } catch { /* rozbitou desku hlídá kontrola misí, mapa kvůli ní nespadne */ } x = { ruda: Math.ceil((g?.rudaCelkem ?? 0) / NA_POLE), kovy: g?.rudaCelkemKovu ?? {} }; pamet.set(m, x); } return x; };
export function kolikJde(m) { if (m.boss) return { veci: 0, ruda: 0, ukol: 0, celkem: 0 }; const ruda = start(m).ruda, veci = m.veci.length, ukol = m.ukol ? 1 : 0; return { veci, ruda, ukol, celkem: veci + ruda + ukol }; }
// pole rudy vytěžená v právě vyhrané partii, i závěrečným odstřelem
export const poliRudy = (g, m) => { const vse = start(m).ruda; return g.vyrubano >= g.rudaCelkem ? vse : Math.min(Math.max(0, vse - 1), Math.floor(g.vyrubano / NA_POLE)); };
// Starý postup pole neuložil. Plná klec = všechna. Jinak se počet dopočítá z rekordu rudy: každá surovina dá jistý díl a k němu podle toho, kolik se jí vytěžilo; zaokrouhluje se ve prospěch hráče.
function zRekordu(h, m) { const { ruda, kovy } = start(m), v = oblastCislo(oblastMise(m))?.vynos ?? {}, r = rekordKovu(h, m), n = KOVY.reduce((a, k) => a + (v[k] && kovy[k] ? Math.min(1, Math.max(0, r[k] - v[k]) / v[k]) * kovy[k] / NA_POLE : 0), 0); return Math.min(Math.max(0, ruda - 1), Math.ceil(n - .01)); }
export const vytezenaPole = (h, m) => !h ? 0 : h.klec ? start(m).ruda : Math.min(start(m).ruda, Number.isInteger(h.pole) && h.pole >= 0 ? h.pole : zRekordu(h, m));
// h = řádek z hotovo, prázdný = mise ještě není vyhraná. Vrací { ma, celkem, cele, chybi: { ruda, ukol } }. Strážní stroj nemá co sbírat, vyhraný je celý.
export function dokonceni(h, m) { const k = kolikJde(m); if (!h) return { ma: 0, celkem: k.celkem, cele: false, chybi: { ruda: k.ruda, ukol: k.ukol } }; const ruda = vytezenaPole(h, m), ukol = k.ukol && h.ukol ? 1 : 0, ma = k.veci + ruda + ukol; return { ma, celkem: k.celkem, cele: ma >= k.celkem, chybi: { ruda: k.ruda - ruda, ukol: k.ukol - ukol } }; }
// Mise, které se do zóny počítají: hlavní cesta i štoly. Strážce a překreslené mise ne.
export const miseZony = (cislo) => MISE.filter((m) => !m.boss && !prekreslena(m) && oblastMise(m) === cislo);
// Je celá zóna zlatá? hotovo = stejný objekt, jaký hra ukládá. Podle toho dostane zlatou sošku (sosky.mjs).
export const zonaNaSto = (hotovo, cislo) => { const z = miseZony(cislo); return z.length > 0 && z.every((m) => dokonceni(hotovo[m.id], m).cele); };
// Kolik procent zóny hráč má: { ziskano, celkem, procento, hotova }. Sčítá stejná čísla, jaká jsou na štítcích misí, i ze štol; nevyhraná mise má nula.
// Zaokrouhluje se dolů. Hotová je podle zonaNaSto, tedy přesně tehdy, když je v městečku soška, a jen tehdy je tu 100. Používá ji mapa dolu i cedulky ve Vitríně.
export function postupZony(hotovo, cislo) { const z = miseZony(cislo).map((m) => dokonceni(hotovo[m.id], m)), ziskano = z.reduce((a, d) => a + d.ma, 0), celkem = z.reduce((a, d) => a + d.celkem, 0), hotova = zonaNaSto(hotovo, cislo); return { ziskano, celkem, procento: hotova ? 100 : celkem ? Math.min(99, Math.floor(100 * ziskano / celkem)) : 0, hotova }; }
export const zlatychVZone = (hotovo, cislo) => { const z = miseZony(cislo); return { ma: z.filter((m) => dokonceni(hotovo[m.id], m).cele).length, celkem: z.length }; };
