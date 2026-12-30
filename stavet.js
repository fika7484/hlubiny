// Co hráč může v městečku stavět, bez obrazu: seznam STAVĚT, kolíky na ulici, počty na štítcích domů a části bagru ve Strojovně. Kreslí to mestecko.mjs, ceny a placení jsou ve stavba.mjs.
import * as M from './stavba.js'; import { CASTI_BAGRU } from './powerupy.js'; import { castDomu, poradiCasti } from './mestocasti.js';
export const KOLIKU = 6; // tolik kolíků smí stát v jedné části města naráz, zbytek je v seznamu STAVĚT
export const naUlici = (klic) => !M.kup(klic).dum, castNakupu = (klic) => { const x = M.kup(klic); return x.dum ? castDomu(x.dum) : poradiCasti(x.misto?.cast); }; // ve které části města se kupuje
// Všechno, na co je plánek a ještě to nestojí: nejdřív co jde hned, potom od nejmenšího počtu chybějících dílů. Co čeká na nižší stupeň, jde až za to, čemu chybí stejně.
const RADA = { null: 0, dily: 1, po: 2 };
export const cekaNaStavbu = (m, hotovo) => M.nakupy().filter(([k, x]) => hotovo[x.plan] && !m.stoji[k]).map(([klic, x]) => { const proc = M.brani(m, hotovo, klic); return { klic, jde: proc === null, proc, chybi: M.chybiNa(m, klic).celkem, kdy: M.poradiMise(x.plan) }; })
  .sort((a, b) => b.jde - a.jde || a.chybi - b.chybi || RADA[a.proc] - RADA[b.proc] || a.kdy - b.kdy);
// Stačí díly na všechny tyhle nákupy naráz? Zkusí se to na kopii městečka.
export function naVsechny(m, hotovo, klice) { const z = structuredClone(m); return klice.every((k) => M.postav(z, hotovo, k)); }
export const koliky = (m, hotovo, cast) => cekaNaStavbu(m, hotovo).filter((q) => M.kup(q.klic).misto && naUlici(q.klic) && castNakupu(q.klic) === cast).slice(0, KOLIKU);
// kolik z objevených nákupů stojí; objevený = hráč na něj má plánek
export const objeveno = (m, hotovo, klice) => { const z = klice.filter((k) => m.stoji[k] || hotovo[M.kup(k).plan]); return { stoji: z.filter((k) => m.stoji[k]).length, z: z.length }; };
export const pocetText = ({ stoji, z }, ceka = false) => !z ? '' : stoji === z && !ceka ? '✓' : `${stoji}/${z}`; // ceka: v otevřené štole leží další plánek, fajfka by tvrdila, že je hotovo
// Části bagru a co do které patří, do oblasti n včetně. Nákup s řadou, kterou tabulka nezná, nebo úplně bez řady spadne do poslední části Další díly, aby ho hráč neztratil.
export function castiBagru(n, m = null) { const vse = M.nakupy().filter(([k, x]) => x.dum === 'strojovna' && (x.oblast <= n || m?.stoji[k])).sort((a, b) => M.poradiMise(a[1].plan) - M.poradiMise(b[1].plan)), znama = new Set(CASTI_BAGRU.flatMap((c) => c.rady)), klice = (f) => vse.filter(([, x]) => f(x.rada)).map(([k]) => k);
  return [...CASTI_BAGRU.map((c) => ({ ...c, klice: klice((r) => c.rady.includes(r)) })), { id: 'dalsi', jmeno: 'Další díly', ikona: 'podvozek', klice: klice((r) => !znama.has(r)) }].filter((c) => c.klice.length); }
// Listování: všechno, co se vejde na jednu stránku, zůstane na jedné; jinak ubude místo na šipky. Vrátí kusy na stránce, počet stránek a skutečné číslo stránky.
export function stranka(polozky, n, cela, sListovanim) { if (polozky.length <= cela) return { kusy: polozky, stran: 1, n: 0, od: 0 }; const stran = Math.ceil(polozky.length / sListovanim), i = Math.max(0, Math.min(stran - 1, n)); return { kusy: polozky.slice(i * sListovanim, (i + 1) * sListovanim), stran, n: i, od: i * sListovanim }; }
