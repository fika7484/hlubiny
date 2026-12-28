// Dlaždice skály a ruda na ní. Skála a ruda jsou zvlášť: ruda je průhledný obrázek ruda-<surovina><číslo>, který se kreslí přes skálu té oblasti, ve které leží. Rudu vyrábí nastroje/ruda.py.
import { SUROVINY } from './suroviny.js'; import { PREKAZKY } from './prekazky.js';
export const SKALA = { hlina: ['sut', 4], kamen: ['kamen', 9] }; // obrázky skály [začátek jména, kolik je podob]; oblast s jinou skálou si v tabulce oblastí napíše vlastní
const POD_RUDOU = { hlina: [0, 1, 2, 3, 0], kamen: [0, 3, 4, 7, 5] }; // které podoby skály jsou pod pěti tvary rudy; klidnější, aby ruda vynikla
// Překážka z tabulky (prekazky.mjs) může mít obrázek přes skálu, vrstva. Obrázky jednoho pole odspodu. x = skála na desce { max: tvrdost, ruda, kov }, v = které číslo podoby má.
export const vrstvySkaly = (x, v, skala = SKALA) => { const n = x.prekazka && PREKAZKY[x.prekazka]?.vrstva; return [...holaSkala(x, v, skala), ...(n ? [n] : [])]; };
function holaSkala(x, v, skala) { const druh = x.max === 1 ? 'hlina' : 'kamen', S = SUROVINY[x.kov ?? (x.ruda ? 'med' : null)]; if (!S || !x.ruda) return [`${skala[druh][0]}${v % skala[druh][1]}`]; const n = v % 5, pod = S.ruda?.pod ?? druh; return [`${skala[pod][0]}${POD_RUDOU[pod][n] % skala[pod][1]}`, `ruda-${x.kov ?? 'med'}${n + (S.ruda?.tvaru === 10 && druh === 'kamen' ? 5 : 0)}`]; }
export const obrazkySkaly = (skala = SKALA) => Object.values(skala).flatMap(([n, k]) => Array.from({ length: k }, (_, i) => `${n}${i}`)), obrazkyRudy = (kov) => Array.from({ length: SUROVINY[kov].ruda?.tvaru ?? 5 }, (_, i) => `ruda-${kov}${i}`);
