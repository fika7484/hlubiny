// Podoby bagru: kde jim svítí lampy, jak velká je jejich ikona a kterou pustit z paměti. Jméno, větu a pořadí má každá u svých tajných dveří (tajne.mjs a tajne<zóna>.mjs).
// Nová podoba = řádek tady, čtyři obrázky v grafika/bagr (bagr-<klíč>, -vyska, -mapa a -strojovna) a odměna za dveřmi její zóny.
// svetla: záře lamp v misi na šířku ('') a na výšku, [x, y, dosah, síla] v bodech obrázku · bezPresahu: ikona na mapu má jen velikost bagru, ostatní mají kolem místo na vysoké doplňky (PRESAH)
const SPICKA = [80, 232, 62, .36], svetla = (sirka, vyska) => ({ '': sirka, '-vyska': [...vyska, SPICKA] }); // SPICKA: záře u vrtáku, na výšku ji mají všechny stejnou
const PUVODNI = svetla([[200, 70, 42, .3], [256, 66, 42, .3]], [[306, 80, 66, .34], [362, 70, 60, .3]]);
export const BAGRY = {
  zluty: { zona: 1, svetla: PUVODNI }, // má ho každý od začátku, na mapě je to dul-vozidlo
  med: { zona: 2, bezPresahu: true, svetla: PUVODNI },
  lamparsky: { zona: 4, svetla: svetla([[199, 61, 34, .22], [233, 56, 34, .22], [267, 51, 34, .22]], [[302, 67, 52, .24], [346, 60, 52, .24], [390, 54, 52, .24]]) },
  plynarsky: { zona: 7, svetla: svetla([[208, 66, 42, .3], [259, 64, 42, .3]], [[318, 76, 64, .32], [369, 67, 64, .32]]) },
  lesni: { zona: 10, svetla: svetla([[216, 51, 40, .3], [248, 48, 40, .3]], [[324, 55, 60, .32], [365, 52, 60, .32]]) },
  vyhnovy: { zona: 13, svetla: svetla([[209, 69, 38, .3], [249, 66, 38, .3]], [[316, 78, 60, .32], [361, 71, 60, .32]]) },
  sopecny: { zona: 16, svetla: svetla([[212, 68, 38, .28], [259, 66, 38, .28]], [[327, 75, 58, .3], [372, 66, 58, .3]]) },




};
// Ze jména obrázku podoba, null = není to obrázek bagru. Tvar je '', '-vyska', '-mapa' nebo '-strojovna'.
export const podobaObrazku = (n) => String(n).match(/^bagr-([a-z-]+?)(-vyska|-mapa|-strojovna)?$/)?.slice(1, 3) ?? null;
// Které načtené obrázky pustit z paměti, když si hráč vezme jinou podobu. Žlutý zůstává, je to náhrada, než se jiná načte; ikony na mapu ukazuje výběr a jsou malé.
export const pustitBagry = (jmena, vybrana) => jmena.filter((n) => { const p = podobaObrazku(n); return p && p[0] !== 'zluty' && p[0] !== vybrana && p[1] !== '-mapa'; });
// Bagr sám má v ikoně 440 × 268 bodů. Ikony s přesahem mají plátno větší a bagr v něm leží od bodu x, y, takže stojí stejně velký na stejném místě a doplňky trčí ven.
const TELO = [440, 268], PRESAH = { w: 500, h: 340, x: 30, y: 72 }, sPresahem = (n) => { const p = podobaObrazku(n); return p?.[1] === '-mapa' && !BAGRY[p[0]]?.bezPresahu; };
// Kam nakreslit obrázek n, aby bagr sám zabral V × v kolem středu: [x středu, y středu, šířka, výška].
export function ramIkony(n, V, v) { if (!sPresahem(n)) return [0, 0, V, v]; const { w, h, x, y } = PRESAH, a = V / TELO[0], c = v / TELO[1]; return [(w / 2 - x - TELO[0] / 2) * a, (h / 2 - y - TELO[1] / 2) * c, w * a, h * c]; }
// Totéž, když má bagr délku v a výšku podle svého tvaru; o = načtený obrázek. Jiný obrázek než bagr se jen vejde do čtverce v × v.
export const ramNalezu = (n, o, v) => { if (sPresahem(n)) return ramIkony(n, v, v * TELO[1] / TELO[0]); const k = v / Math.max(o.width, o.height); return [0, 0, o.width * k, o.height * k]; };

// ---------- malby, kde je bagr namalovaný ----------
// Podoba bagru na malbách, kde je žlutý bagr namalovaný přímo v obraze: menu, městečko a první úsek mapy dolu. Pro žlutého se nic nekreslí.
// Jiná podoba: nejdřív záplata bez bagru (bez-bagru-<místo>), na ni bagr té podoby (bagr-<podoba> na šířku, bagr-<podoba>-vyska). Strojovna má bagr rozebraný, proto má každá podoba vlastní díl.
// zaplata = kam patří, vypisuje ji nastroje/bagr-mista.py; kam = [x, y, měřítko] bagru. Souřadnice jsou v bodech malby.
export const MISTA_BAGRU = {
  'menu-hlavni': { zaplata: [1007, 409], tvar: '-vyska', kam: [964, 382, 1.062] }, 'menu-hlavni-vyska': { zaplata: [249, 591], tvar: '-vyska', kam: [213, 550, .945] },
  mesto: { zaplata: [250, 426], tvar: '', kam: [272.6, 425, .4185] }, 'mesto-vyska': { zaplata: [141, 666], tvar: '', kam: [164, 714, .29] }, 'dul-0': { zaplata: [826, 441], tvar: '', kam: [826, 437, .3066] },
  'detail-strojovna': { dil: '-strojovna', kam: [6, 150] }, // nová malba z 29. 12. 2026, každá podoba na ni má vlastní díl
};
export const obrazkyMista = (misto, podoba) => { const m = MISTA_BAGRU[misto]; return m.dil ? [`bagr-${podoba}${m.dil}`] : [`bez-bagru-${misto}`, `bagr-${podoba}${m.tvar}`]; };
// Vrátí, jestli se jiná podoba nakreslila. Dokud se obrázky nenačtou, zůstane vidět žlutý bagr z malby.
export function kresliPodobu(cx, K, misto, podoba) { const m = MISTA_BAGRU[misto]; if (!podoba || !m) return false; const o = obrazkyMista(misto, podoba); let chybi = false; for (const n of o) if (!K.OBR[n]) { K.nactiObr?.(n); chybi = true; } if (chybi) return false;
  if (m.dil) { cx.drawImage(K.OBR[o[0]], m.kam[0], m.kam[1]); return true; } const b = K.OBR[o[1]], [x, y, s] = m.kam; cx.drawImage(K.OBR[o[0]], ...m.zaplata); cx.drawImage(b, x, y, b.width * s, b.height * s); return true; }
