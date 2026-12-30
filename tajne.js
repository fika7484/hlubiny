// Tajné levely: hlavolamy za dveřmi v dole. Klíč leží v některé dřívější misi, deska je pevná a musí se vyčistit celá. Desky hledá a prověřuje nastroje/hlavolamy.mjs.
// Odměny nemění sílu hráče ani obtížnost misí. Bez obrazu, zvuku a ukládání.
import * as J from './jadro.js'; import { OBLASTI } from './oblasti.js';
const BARVA = 'mzyfc'; // modrý, zelený, žlutý, fialový, červený
// deska = sloupce odspodu, číslo je barva kamene a nic jiného na ní být nesmí (Filip 30. 12. 2026: jen obyčejné kameny); na desce 9 × 9 stojí uprostřed dole
const naMapu = (d) => Array.from({ length: 9 }, (_, r) => Array.from({ length: 9 }, (_, c) => { const q = d[c - Math.floor((9 - d.length) / 2)]?.[8 - r]; return q === undefined ? '_' : BARVA[q]; }).join(''));
// klic: mise, ve které klíč leží · dvere: [úsek mapy v té oblasti (od 1), střed x, střed y]
// vydani: kolikátá deska na těch dveřích už je (bez pole první). Rozehrané tahy platí jen pro desku, na které vznikly; po výměně desky zvyš číslo a hráč začne na nové, vyřešené dveře mu zůstanou.
// dava: { druh: odměna } podle druhů: dil = díl tajemného stroje · deska = hudba do gramofonu · obyvatel = postava, která se přistěhuje do městečka · bagr: 'dalsi' = další podoba bagru v pořadí. Která to je, záleží jen na tom, kolik jich hráč už má, takže navazují, i když některé dveře vynechá.
// Od třetí oblasti mají dveře a odměny vlastní soubor tajne<číslo>.mjs, který zapojí řádek oblasti (tajne). Dveře bez mise s klíčem se ve hře neukážou.
export const pripravDvere = (t) => ({ ...t, hlavolam: true, barev: 5, tahy: 999, umi: [], nejmenTahu: 0, veci: [], mapa: naMapu(t.deska) });
export const jeKlic = (v) => /(^|-)klic(-|$)/.test(v.typ); // klíče pozdějších oblastí mají vlastní obrázek i typ
export const dvereOblasti = (o) => (o.tajne?.dvere ?? []).filter((t) => !t.ceka && o.mise.some((m) => m.id === t.klic && m.veci.some(jeKlic)));
export const TAJNE = [
  { id: 'T1', hloubka: 100, oblast: 1, tezky: false, klic: '14', dvere: [2, 170, 128], jmeno: 'Zvoníkův zámek', deska: ['0022', '0201', '2012', '220', '122'], dava: { deska: 'deska1' } },
  { id: 'T2', hloubka: 190, oblast: 1, tezky: true, klic: '22', dvere: [3, 170, 745], jmeno: 'Zámek vodního kola', deska: ['030', '201310', '13300', '001230', '230', '1100'], dava: { dil: 'kolo' } },
  { id: 'T3', hloubka: 450, oblast: 2, tezky: false, klic: '40', dvere: [2, 1000, 590], jmeno: 'Zámečníkův trezor', vydani: 2, deska: ['0112', '1320', '23102', '3213', '3123'], dava: { bagr: 'dalsi' } },
  { id: 'T4', hloubka: 640, oblast: 2, tezky: true, klic: '53', dvere: [5, 170, 815], jmeno: 'Hodinářova skříň', vydani: 2, deska: ['1121', '013', '02133', '30123', '033', '0033'], dava: { dil: 'hodiny' } },
].concat(OBLASTI.flatMap(dvereOblasti)).map(pripravDvere);
export const tajna = (id) => TAJNE.find((t) => t.id === id);
// jm, co: jméno a věta na kartě · obr: obrázek · u dílu stroje misto [střed x, střed y, průměr] v obrázku stroje (podíl výšky), toci = točí se, kyve = kývá se kolem závěsu nahoře, cas = ručičky ukazují skutečný čas · kratce: jméno ve výběru
// podoba: true = podoba bagru, vydávají se shora dolů · obyvatel: { s: [x, y nohou, výška] v městečku na šířku, v: totéž na výšku, rec: co po ťuknutí řekne }, obr je pak postava npc-<jméno>
export const ODMENY = {
  deska1: { jm: 'Deska do gramofonu', co: 'Skladba Večer v městečku. V Hostinci si ji pustíš, kdy chceš.', obr: 'tajna-deska', kratce: 'Večer v městečku' },
  kolo: { jm: 'Vodní kolo', co: 'Díl tajemného stroje na náměstí. Už se točí.', obr: 'tajne-kolo', misto: [.21, .765, .4], toci: true },
  med: { jm: 'Měděný bagr', co: 'Měděné pláty, nové světlomety a obruče. Síla zůstává stejná.', obr: 'bagr-med-mapa', kratce: 'Měděný', podoba: true },
  hodiny: { jm: 'Hodiny', co: 'Díl tajemného stroje na náměstí. Ukazují skutečný čas.', obr: 'tajne-hodiny', misto: [.62, .401, .29], cas: true, zhasle: true /* dokud je hráč nemá, je v rámu tmavý ciferník bez ručiček, ne díra */ },
  ...Object.fromEntries(OBLASTI.flatMap((o) => { const d = dvereOblasti(o).flatMap((t) => Object.values(t.dava)); return Object.entries(o.tajne?.odmeny ?? {}).filter(([k, x]) => d.includes(k) || x.podoba && d.includes('dalsi')); })), // jen to, co dveře ve hře opravdu dávají
};
export const PODOBY_BAGRU = Object.keys(ODMENY).filter((k) => ODMENY[k].podoba), OBYVATELE = Object.keys(ODMENY).filter((k) => ODMENY[k].obyvatel), druhOdmeny = (t) => Object.keys(t.dava)[0];
// Dveře s podobou bagru v pořadí, v jakém je hráč vyřešil: první dají první podobu, další druhou. Starší postup pořadí nemá, tam platí pořadí dveří.
const poradiBagru = (p) => { const v = TAJNE.filter((t) => t.dava.bagr && p.vyreseno[t.id]).map((t) => t.id), o = [...new Set(p.poradi ?? [])].filter((id) => v.includes(id)); return [...o, ...v.filter((id) => !o.includes(id))]; };
// Co dveře daly, nebo co by daly teď. Bez postupu to, co dají hráči, který nic nevynechal.
export function odmena(t, stav = null) { if (!t.dava.bagr) return Object.values(t.dava)[0]; const o = stav ? poradiBagru(postupTajnych(stav)) : TAJNE.filter((q) => q.dava.bagr).map((q) => q.id), i = o.indexOf(t.id); return PODOBY_BAGRU[Math.min(i < 0 ? o.length : i, PODOBY_BAGRU.length - 1)]; }
export const ziskane = (stav, druh) => druh === 'bagr' ? PODOBY_BAGRU.slice(0, poradiBagru(postupTajnych(stav)).length) : TAJNE.filter((t) => t.dava[druh] && postupTajnych(stav).vyreseno[t.id]).map((t) => t.dava[druh]); // co hráč z daného druhu má
// postup: { vyreseno: { id: true }, tahy: { id: [[a, b], …] }, bagr, deska, poradi: [id dveří s podobou bagru], vydani: { id: na které desce jsou tahy } }; vydani je jen u vyměněných desek, starší uložené hry nemají nic
export const postupTajnych = (stav) => stav.tajne ??= { vyreseno: {}, tahy: {}, bagr: null, deska: null, poradi: [] };
// Srovná načtený postup, i poškozený: neplatné tahy zahodí a nechá nasazené jen to, co hráč opravdu získal.
export function opravTajne(s) { const O = (x) => x && typeof x === 'object' && !Array.isArray(x) ? x : {}, p = O(s), v = O(p.vyreseno), t = O(p.tahy), u = { vyreseno: {}, tahy: {}, bagr: null, deska: null, poradi: Array.isArray(p.poradi) ? p.poradi : [] }; for (const { id, vydani = 1 } of TAJNE) { if (v[id] === true) u.vyreseno[id] = true; if ((O(p.vydani)[id] ?? 1) === vydani && Array.isArray(t[id]) && t[id].length && t[id].every((x) => Array.isArray(x) && x.length === 2 && x.every((i) => Number.isInteger(i) && i >= 0 && i < 81))) { u.tahy[id] = t[id]; if (vydani > 1) (u.vydani ??= {})[id] = vydani; } } u.poradi = poradiBagru(u); for (const k of ['bagr', 'deska']) if (ziskane({ tajne: u }, k).includes(p[k])) u[k] = p[k]; return u; }
export const maKlic = (stav, t) => !!stav.hotovo[t.klic], stavDveri = (stav, t) => postupTajnych(stav).vyreseno[t.id] ? 'hotova' : maKlic(stav, t) ? 'jde' : 'ne';
export const ma = (stav, co) => TAJNE.some((t) => postupTajnych(stav).vyreseno[t.id] && odmena(t, stav) === co), klicZ = (idMise) => TAJNE.find((t) => t.klic === idMise);
// Deska po daných tazích. Nic v ní není náhoda, takže se dá kdykoli znovu složit; proto stačí ukládat tahy a vrácení tahu je o jeden kratší seznam.
export function deskaPo(t, tahy = [], zaznam = false) { const g = J.zacni(t, { seed: 1, zaznam }); for (const [a, b] of tahy) if (!J.prohod(g, a, b)) break; return g; }
export const zbyvaKamenu = (g) => g.b.filter((x) => x?.k === 'g').length, uvazl = (g) => g.stav === 'hraje' && !J.tahyNaDesce(g).length;
// Zapíše tah i výhru. Odměna je jednou; vrací true, když ji hráč právě dostal poprvé. Nový vzhled bagru se rovnou nasadí.
export function zapisTajnou(stav, t, g, tahy) { const p = postupTajnych(stav), hraje = g.stav !== 'vyhra' && tahy.length > 0; if (hraje) p.tahy[t.id] = tahy.map((x) => [...x]); else delete p.tahy[t.id];
  if (hraje && t.vydani) (p.vydani ??= {})[t.id] = t.vydani; else if (p.vydani) { delete p.vydani[t.id]; if (!Object.keys(p.vydani).length) delete p.vydani; } if (g.stav !== 'vyhra') return false; if (p.vyreseno[t.id]) return false; const drive = poradiBagru(p); p.vyreseno[t.id] = true; if (t.dava.bagr) { p.poradi = [...drive, t.id]; p.bagr = odmena(t, stav); } return true; }
export const dilu = (stav) => ziskane(stav, 'dil').length;
