// Zámořský kupec (nákup kupec, zóna 17): po každých deseti nově vyhraných misích přiveze tři věci a hráč si jednu zdarma vybere. Žádné peníze ani čekání na čas.
// Stav je v uložení: mesto.kupec = { vyher: kolik nových výher se nasbíralo, kolikaty: kolikrát už si hráč vybral, nabidka: [{ typ, co, n }, …] }. Starší uložení ho nemá, to je totéž jako nula.
// Nabídka vznikne s desátou výhrou a hned se uloží, takže ji zavření ani znovunačtení hry nezmění. Výhry nad deset se počítají do další.
import * as M from './stavba.js'; import { oblastCislo } from './oblasti.js'; import { SUROVINY, pridejRudu } from './suroviny.js';
export const VYHER = 10; // z karty nákupu
// Co vozí: co = kterou věc přiveze pokolikáté, n = kolik jí je (odhad: dva díly rudy jsou asi jako jedna až dvě výhry). Další druh zboží = další řádek, nabídka je první tři, které jdou.
export const ZBOZI = {
  ruda: { n: 24, co: (m, h, k) => kovy(h)[k % 2] },
  vyrobek: { n: 2, co: (m, h, k) => { const z = znama(m, h); return z[(k * 5 + 2) % z.length]; } }, // jen co si hráč sám umí vyrobit, jinak by nevěděl, k čemu to je
  dily: { n: 1, co: () => 'dil' },
  druha: { typ: 'ruda', n: 24, co: (m, h, k) => kovy(h)[(k + 1) % 2] }, // náhrada, dokud hráč žádný výrobek neumí
};
const kovy = (h) => Object.keys(oblastCislo(M.dosazenaOblast(h)).vynos), znama = (m, h) => M.vyrobkyHry().filter((d) => [null, 'med'].includes(M.braniVyrobit(m, h, d)));
const nova = (m, h) => Object.entries(ZBOZI).map(([typ, z]) => ({ typ: z.typ ?? typ, co: z.co(m, h, m.kupec?.kolikaty ?? 0), n: z.n })).filter((q) => q.co).slice(0, 3);
export const kotvi = (m) => !!m.stoji.kupec && m.kupec?.nabidka?.length > 0, zbyva = (m) => Math.max(0, VYHER - (m.kupec?.vyher ?? 0));
function priprav(m, h) { if (!m.kupec.nabidka?.length && m.kupec.vyher >= VYHER) m.kupec.nabidka = nova(m, h); }
// Volá vysledek.mjs po první výhře v misi, nikdy po opakované. Počítá se až od koupě.
export function poNoveVyhre(m, h) { if (!m.stoji.kupec) return; m.kupec = { kolikaty: 0, ...m.kupec, vyher: (m.kupec?.vyher ?? 0) + 1 }; priprav(m, h); }
// Vybere věc číslo i z nabídky. Zbylé dvě kupec odveze a věc se připíše jen jednou, podruhé už tu nabídka není. Vrátí, co hráč dostal, nebo null.
export function vyber(m, h, i) { const q = kotvi(m) ? m.kupec.nabidka[i] : null; if (!q) return null; if (q.typ === 'ruda') pridejRudu(m, q.co, q.n); else if (q.typ === 'vyrobek') m.vyrobky = { ...m.vyrobky, [q.co]: (m.vyrobky?.[q.co] ?? 0) + q.n }; else m.dily += q.n; m.kupec = { vyher: Math.max(0, m.kupec.vyher - VYHER), kolikaty: (m.kupec.kolikaty ?? 0) + 1 }; priprav(m, h); return q; }

// ---------- co hráč vidí ----------
// NÁVRH TEXTŮ od Městečka, čeká na Texty: veta (řekne Zvoník), stav (na řádku v Přístavu), vzit, a popis u rudy. Jména a popisy výrobků, slova o dílech a hlášky „navíc“ a „doma máš“ hra už používá.
const velke = (s) => s[0].toUpperCase() + s.slice(1);
export const TEXTY = { veta: 'Zámořský kupec kotví u Přístavu. Běž si něco vybrat.', stav: (m) => kotvi(m) ? 'kotví u Přístavu' : `přijede za ${M.sklonuj(zbyva(m), 'novou výhru', 'nové výhry', 'nových výher')}`, vzit: 'VZÍT' };
export const popisVeci = ({ typ, co, n }) => typ === 'ruda' ? { obr: SUROVINY[co].obr, jmeno: `${velke(SUROVINY[co].co)}: ${M.kusu(n)}`, co: `Vydá to na ${M.dilu(Math.floor(n / M.KUSU_NA_DIL))}.` } : typ === 'vyrobek' ? { obr: M.VYROBKY[co].obr, ikona: `stavba-${M.VYROBKY[co].stoji}` /* několik výrobků ještě vlastní kresbu nemá */, jmeno: `${M.VYROBKY[co].jmeno[0]}: ${M.kusu(n)}`, co: M.VYROBKY[co].popis } : { obr: 'kolo', jmeno: `Hotový díl: ${M.kusu(n)}`, co: 'Zaplatíš jím místo dílu z kterékoli suroviny.' };
export const hlaskaPoVyberu = (m, { typ, co, n }) => typ === 'ruda' ? `Máš ${M.kusu(n)} ${SUROVINY[co].koho} navíc.` : typ === 'vyrobek' ? `${M.VYROBKY[co].jmeno[0]}: doma máš ${m.vyrobky[co]}.` : `Máš ${M.dilu(n)} navíc.`;
// Okno s nabídkou. x, y, w, h = rám, vzal(i) = hráč si vybral věc číslo i, zavri = křížek; V = na výšku
export function kresliNabidku({ K, V, ram: [x, y, w, h], nabidka, titul, rec, obr, vzal, zavri }) { const { cx } = K, postava = obr('npc-kupec'), pv = V ? 190 : 150, nad = V ? 226 : 178, bh = V ? 118 : 96, vR = (h - nad - bh - (V ? 40 : 30)) / nabidka.length, bw = V ? 220 : 190; if (postava) cx.drawImage(postava, x + (V ? 42 : 48), y + 24, pv * postava.width / postava.height, pv); const tx = x + (V ? 170 : 160), tw = w - (tx - x) - 36;
  K.text(titul, tx, y + (V ? 74 : 62), V ? 34 : 28, { tuk: 700, mezery: 2.2, max: tw }); K.radky(rec, tw, V ? 26 : 20).forEach((r, i) => K.text(r, tx, y + (V ? 122 : 100) + i * (V ? 34 : 27), V ? 26 : 20, { barva: '#d9cdb4' }));
  nabidka.forEach((q, i) => { const p = popisVeci(q), Y = y + nad + i * vR, v = vR - 10, st = Y + v / 2, IK = Math.min(v - 18, V ? 96 : 84), ix = x + 26 + 16, X = ix + IK + 18, sir = w - 52 - (X - x - 26) - bw - 30, o = obr(p.obr) ?? (p.ikona && obr(p.ikona)); cx.save(); cx.fillStyle = 'rgba(70,46,18,.55)'; cx.strokeStyle = '#e0ab63'; cx.lineWidth = 2; cx.beginPath(); cx.roundRect(x + 26, Y, w - 52, v, 10); cx.fill(); cx.stroke(); if (o) { const s = Math.min(IK / o.width, IK / o.height); cx.drawImage(o, ix + (IK - o.width * s) / 2, st - o.height * s / 2, o.width * s, o.height * s); } cx.restore(); const vJ = V ? 27 : 22, vP = V ? 22 : 17, rr = K.radky(p.co, sir, vP).slice(0, 3), od = st - (vJ + 6 + rr.length * (vP + 6)) / 2; K.text(p.jmeno, X, od + vJ, vJ, { tuk: 700, max: sir }); rr.forEach((r, n) => K.text(r, X, od + vJ + 6 + (n + 1) * (vP + 6) - 6, vP, { barva: '#c7d5df' })); const tv = Math.min(v - 12, V ? 112 : 96); K.tlacitko(x + w - 26 - bw - 10, st - tv / 2, bw, tv, TEXTY.vzit, () => vzal(i), { v: V ? 30 : 23 }); });
  K.tlacitko(x + w / 2 - (V ? 190 : 150), y + h - bh - 14, V ? 380 : 300, bh, 'ZAVŘÍT', zavri, { v: V ? 30 : 23 }); }
