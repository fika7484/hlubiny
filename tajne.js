// Tajné levely: hlavolamy za dveřmi v dole. Klíč leží v některé dřívější misi, deska je pevná a musí se vyčistit celá. Desky hledá a prověřuje nastroje/hlavolamy.mjs.
// Odměny nemění sílu hráče ani obtížnost misí. Bez obrazu, zvuku a ukládání.
import * as J from './jadro.js';
const BARVA = 'mzyfc'; // modrý, zelený, žlutý, fialový, červený
// deska = sloupce odspodu, číslo je barva, # skála, kterou rozbije spojení vedle ní; na desce 9 × 9 stojí uprostřed dole
const naMapu = (d) => Array.from({ length: 9 }, (_, r) => Array.from({ length: 9 }, (_, c) => { const q = d[c - Math.floor((9 - d.length) / 2)]?.[8 - r]; return !q || q === '.' ? '_' : q === '#' ? 'h' : BARVA[q]; }).join(''));
// klic: mise, ve které klíč leží · dvere: [úsek mapy, střed x, střed y] · dava: odměna
export const TAJNE = [
  { id: 'T1', hloubka: 100, oblast: 1, tezky: false, klic: '14', dvere: [2, 170, 128], jmeno: 'Zvoníkův zámek', deska: ['0022', '0201', '2012', '220', '122'], dava: { deska: 'deska1' } },
  { id: 'T2', hloubka: 190, oblast: 1, tezky: true, klic: '22', dvere: [3, 170, 745], jmeno: 'Zámek vodního kola', deska: ['030', '201310', '13300', '001230', '230', '1100'], dava: { dil: 'kolo' } },
  { id: 'T3', hloubka: 450, oblast: 2, tezky: false, klic: '40', dvere: [7, 1000, 590], jmeno: 'Zámečníkův trezor', deska: ['23110', '02301', '01#30', '11213', '03131'], dava: { bagr: 'med' } },
  { id: 'T4', hloubka: 640, oblast: 2, tezky: true, klic: '53', dvere: [10, 170, 815], jmeno: 'Hodinářova skříň', deska: ['230', '103023', '302332', '2#0321', '13220', '23'], dava: { dil: 'hodiny' } },
].map((t) => ({ ...t, hlavolam: true, barev: 5, tahy: 999, umi: [], nejmenTahu: 0, veci: [], mapa: naMapu(t.deska) }));
export const tajna = (id) => TAJNE.find((t) => t.id === id);
export const ODMENY = { deska1: { jm: 'Deska do gramofonu', co: 'Večer v městečku. V Hostinci si ji pustíš, kdy chceš.' }, kolo: { jm: 'Vodní kolo', co: 'První díl tajemného stroje na náměstí. Už se točí.' }, med: { jm: 'Měděný bagr', co: 'Měděné pláty, nové světlomety a obruče. Síla zůstává stejná.' }, hodiny: { jm: 'Hodiny', co: 'Druhý díl tajemného stroje. Ukazují skutečný čas.' } };
export const DILU = 25; // kolik dílů má tajemný stroj v celé hře
export const odmena = (t) => Object.values(t.dava)[0];
// postup: { vyreseno: { id: true }, tahy: { id: [[a, b], …] }, bagr, deska }; starší uložené hry ho nemají
export const postupTajnych = (stav) => stav.tajne ??= { vyreseno: {}, tahy: {}, bagr: null, deska: null };
// Srovná načtený postup, i poškozený: neplatné tahy zahodí a nechá nasazené jen to, co hráč opravdu získal.
export function opravTajne(s) { const O = (x) => x && typeof x === 'object' && !Array.isArray(x) ? x : {}, p = O(s), v = O(p.vyreseno), t = O(p.tahy), u = { vyreseno: {}, tahy: {}, bagr: null, deska: null }; for (const { id, dava } of TAJNE) { if (v[id] === true) { u.vyreseno[id] = true; for (const k of ['bagr', 'deska']) if (dava[k] && p[k] === dava[k]) u[k] = dava[k]; } if (Array.isArray(t[id]) && t[id].length && t[id].every((x) => Array.isArray(x) && x.length === 2 && x.every((i) => Number.isInteger(i) && i >= 0 && i < 81))) u.tahy[id] = t[id]; } return u; }
export const maKlic = (stav, t) => !!stav.hotovo[t.klic], stavDveri = (stav, t) => postupTajnych(stav).vyreseno[t.id] ? 'hotova' : maKlic(stav, t) ? 'jde' : 'ne';
export const ma = (stav, co) => TAJNE.some((t) => odmena(t) === co && postupTajnych(stav).vyreseno[t.id]), klicZ = (idMise) => TAJNE.find((t) => t.klic === idMise);
// Deska po daných tazích. Nic v ní není náhoda, takže se dá kdykoli znovu složit; proto stačí ukládat tahy a vrácení tahu je o jeden kratší seznam.
export function deskaPo(t, tahy = [], zaznam = false) { const g = J.zacni(t, { seed: 1, zaznam }); for (const [a, b] of tahy) if (!J.prohod(g, a, b)) break; return g; }
export const zbyvaKamenu = (g) => g.b.filter((x) => x?.k === 'g').length, uvazl = (g) => g.stav === 'hraje' && !J.tahyNaDesce(g).length;
// Zapíše tah i výhru. Odměna je jednou; vrací true, když ji hráč právě dostal poprvé. Nový vzhled bagru se rovnou nasadí.
export function zapisTajnou(stav, t, g, tahy) { const p = postupTajnych(stav); if (g.stav !== 'vyhra') { if (tahy.length) p.tahy[t.id] = tahy.map((x) => [...x]); else delete p.tahy[t.id]; return false; } delete p.tahy[t.id]; if (p.vyreseno[t.id]) return false; p.vyreseno[t.id] = true; if (t.dava.bagr) p.bagr = t.dava.bagr; return true; }
export const dilu = (stav) => TAJNE.filter((t) => t.dava.dil && postupTajnych(stav).vyreseno[t.id]).length;
