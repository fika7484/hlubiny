// Tabulka surovin. Pořadí řádků = pořadí, ve kterém se na ně ve hře narazí, od běžné po vzácnou. Nová surovina = nový řádek a obrázky (pět tvarů rudy a ikona), pravidla ani obrazovky se nemění.
//   jm: jméno na panelu · koho: „8 kusů …“ · co: „rozbij …“ · rozbita: do věty „Pozor, … nářadím se nepočítá“ · znaky: dva znaky do mapy mise, ruda v hlíně a v kameni
//   sklad: pod čím leží v městečku (u mědi z dob, kdy byla jediná) · obr: ikona, siroka = není čtverec, ale výřez z mockupu 54 × 42
//   ruda: { tvaru: 5, nebo 10 = v kameni jiné tvary než v hlíně, pod: 'kamen' = leží vždycky v kameni jako na mockupu }
import { SE_ZONAMI, SUROVINY_NAVIC, ZONY_NAVIC, jeZapnuta } from './priprava.js';
export const SUROVINY = {
  med: { jm: 'Měď', koho: 'mědi', co: 'měď', rozbita: 'měď rozbitá', sklad: 'kusy', znaky: 'HK', obr: 'r-med', siroka: true, ruda: { tvaru: 5, pod: 'kamen' } },
  zelezo: { jm: 'Železo', koho: 'železa', co: 'železo', rozbita: 'železo rozbité', sklad: 'zelezo', znaky: 'eE', obr: 'zelezo', ruda: { tvaru: 10 } },
  krystal: { jm: 'Krystal', koho: 'krystalu', co: 'krystal', rozbita: 'krystal rozbitý', sklad: 'krystal', znaky: 'gG', obr: 'krystal', ruda: { tvaru: 5 } },
};
if (SE_ZONAMI) Object.assign(SUROVINY, SUROVINY_NAVIC); else for (const z of ZONY_NAVIC) if (jeZapnuta(z)) for (const k of Object.keys(z.vynos)) if (SUROVINY_NAVIC[k]) SUROVINY[k] ??= SUROVINY_NAVIC[k]; // suroviny zón, které se teprve vyrábějí
export const KOVY = Object.keys(SUROVINY), VZACNE = [...KOVY].reverse(), ZAKLADNI = KOVY[0]; // VZACNE: od nejvzácnější, tak se vypisují a platí ceny
export const zKovu = (f) => Object.fromEntries(KOVY.map((k) => [k, f(k)])), bezKovu = () => zKovu(() => 0), soucet = (x) => KOVY.reduce((n, k) => n + (x[k] ?? 0), 0), secti = (...a) => zKovu((k) => a.reduce((n, x) => n + (x[k] ?? 0), 0));
// kolik suroviny v městečku leží; přidat (záporné číslo = odebrat); celý sklad, jak je uložený
export const kusuRudy = (m, kov) => m[SUROVINY[kov].sklad] ?? 0, pridejRudu = (m, kov, n) => { m[SUROVINY[kov].sklad] = kusuRudy(m, kov) + n; }, sklad = (f) => Object.fromEntries(KOVY.map((k) => [SUROVINY[k].sklad, f(k)]));
// cena smí mít i klíč libovolny: tolik dílů kterékoli suroviny starší, než je ta hlavní v ceně
export const LIBOVOLNY = 'libovolny', KOHO = (k) => k === LIBOVOLNY ? 'kterékoli starší suroviny' : SUROVINY[k].koho;
// výčet slovy: „a, b a c“
export const vycet = (a) => a.length > 1 ? `${a.slice(0, -1).join(', ')} a ${a.at(-1)}` : a[0] ?? '';
