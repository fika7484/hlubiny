// Zapojí do tabulky oblastí to, co přibylo nahrávací dávkou (davka.mjs). Co v ní není, se nezapojí a hra hraje jako dosud. Zóna, která není zapnutá, nic nepřidá, balík tedy neroste.
import { DAVKA } from './davka.js';
// Skladby, které nepatří do misí jedné zóny: od které zóny je hra potřebuje.
export const SPOLECNE = { uveze: 1, vecer: 1, hlavolam1: 1, hlavolam2: 1, hlavolam3: 2, zalavkou: 3, ureky: 11, finale: 25 };
export const HLAVOLAMY = ['hlavolam1', 'hlavolam2', 'hlavolam3'], CASTI = { uveze: ['mestecko', 'uveze'], zalavkou: ['zalavkou'], ureky: ['ureky'] };
// Věc v městečku → jméno její nahrávky: rybnik → ulRybnik, stary-klic → ulStaryKlic. Stejně to počítá nastroje/hudba/zony/zona101.py.
export const zvukVeci = (klic) => 'ul' + klic.split('-').map((q) => q.slice(0, 1).toUpperCase() + q.slice(1)).join('');
export function pridejNahravky(oblasti, D = DAVKA) {
  const byla = new Set(); for (const o of oblasti) { const h = o.hudba, c = o.cislo; if (!h || byla.has(h)) continue; byla.add(h); // rozdělaná zóna bez vlastní hudby má v tabulce tu od třetí, přepsala by jí ji
    const vezmi = (n, nahrada) => { if (!D.skladby[n]) return null; (h.smycky ??= {})[n] = D.skladby[n]; (h.nahrada ??= {})[n] = nahrada; return n; };
    for (const n of Object.keys(h.smycky ?? {})) if (D.skladby[n]) h.smycky[n] = D.skladby[n]; // vyměněná nahrávka má jinou délku
    // vlastní třetí skladba nastoupí místo té, kterou si zóna půjčovala; první zóna má tři odjakživa a jména končí číslicí 3
    const treti = c > 1 && vezmi(h.mise[0].replace(/1$/, '3'), 'mise1'); if (treti && !h.mise.includes(treti)) h.mise = [h.mise[0], treti, h.mise.find((n) => n === h.mise[0].replace(/1$/, '2')) ?? h.mise.at(-1)];
    const druha = vezmi(`boj${c}b`, 'tezka'), zaver = vezmi(`zaver${c}`, 'mise1'); if (druha) h.souboj2 = druha; if (zaver) h.zaver = zaver;
    for (const [n, od] of Object.entries(SPOLECNE)) if (od === c) vezmi(n, n === 'finale' ? 'tezka' : 'mise1');
    for (const [n, [kolik, hlas, zona, kde]] of Object.entries(D.zvuky)) if (zona === c) ((o.zvuky ??= {})[kde] ??= {})[n] = [kolik, hlas]; }
}
