// Podoba bagru na malbách, kde je žlutý bagr namalovaný přímo v obraze: menu, městečko a první úsek mapy dolu. Pro žlutého se nic nekreslí.
// Jiná podoba: nejdřív záplata bez bagru (bez-bagru-<místo>), na ni bagr té podoby (bagr-<podoba> na šířku, bagr-<podoba>-vyska). Strojovna má bagr rozebraný, proto má každá podoba vlastní díl.
// zaplata = kam patří, vypisuje ji nastroje/bagr-mista.py; kam = [x, y, měřítko] bagru. Souřadnice jsou v bodech malby.
export const MISTA_BAGRU = {
  'menu-hlavni': { zaplata: [1007, 409], tvar: '-vyska', kam: [964, 382, 1.062] }, 'menu-hlavni-vyska': { zaplata: [249, 591], tvar: '-vyska', kam: [213, 550, .945] },
  mesto: { zaplata: [250, 426], tvar: '', kam: [272.6, 425, .4185] }, 'mesto-vyska': { zaplata: [141, 666], tvar: '', kam: [164, 714, .29] }, 'dul-0': { zaplata: [826, 441], tvar: '', kam: [826, 437, .3066] },
  'detail-strojovna': { dil: '-strojovna', kam: [6, 150], jen: ['med'] }, // nová malba z 29. 12. 2026; ostatní podoby na ni teprve přibudou, do té doby je ve Strojovně žlutý
};
export const obrazkyMista = (misto, podoba) => { const m = MISTA_BAGRU[misto]; return m.dil ? [`bagr-${podoba}${m.dil}`] : [`bez-bagru-${misto}`, `bagr-${podoba}${m.tvar}`]; };
// Vrátí, jestli se jiná podoba nakreslila. Dokud se obrázky nenačtou, zůstane vidět žlutý bagr z malby.
export function kresliPodobu(cx, K, misto, podoba) { const m = MISTA_BAGRU[misto]; if (!podoba || !m || m.jen && !m.jen.includes(podoba)) return false; const o = obrazkyMista(misto, podoba); let chybi = false; for (const n of o) if (!K.OBR[n]) { K.nactiObr?.(n); chybi = true; } if (chybi) return false;
  if (m.dil) { cx.drawImage(K.OBR[o[0]], m.kam[0], m.kam[1]); return true; } const b = K.OBR[o[1]], [x, y, s] = m.kam; cx.drawImage(K.OBR[o[0]], ...m.zaplata); cx.drawImage(b, x, y, b.width * s, b.height * s); return true; }
