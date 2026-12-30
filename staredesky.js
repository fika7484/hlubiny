// Desky ze starší vydané verze, které se od té doby změnily a hráč je může mít rozehrané. Slouží jen k dohrání: kdo misi vyhraje, prohraje nebo začne znovu, dostane dnešní desku.
// Nový řádek patří sem, když se ve vydání změní mapa nebo počet tahů mise, kterou má někdo rozehranou. Porovnává se otisk uložené partie.
import { otisk } from './vysledek.js';
export const STARE_DESKY = [
  // 0.8.0, rozehraná jedenáctka skutečné hráčky (hra/testy/postupy-08.json)
  { id: '11', tahy: 18, rozlozeni: 4499, prinasi: { naradi: { tram: 1 } },
    mapa: ['.........', '.........', '.........', 'khh11khkk', 'u.h11hkk2', 'kkkkKkhk2', 'HKkkkHKHk', '4k_33_hk5', '.........'],
    veci: [{ typ: 'kolo', jmeno: 'kolo v chodbě', x: 3, y: 3, w: 2, h: 2 }, { typ: 'pist', jmeno: 'píst na konci chodby', x: 8, y: 4, w: 1, h: 2 }, { typ: 'kolejnice', jmeno: 'kolejnice', x: 3, y: 7, w: 2, h: 1 }, { typ: 'bedna', jmeno: 'bedna hřebíků', x: 0, y: 7, w: 1, h: 1 }, { typ: 'lucerna', jmeno: 'lucerna tesaře', x: 8, y: 7, w: 1, h: 1 }] },
];
// Deska, na které se rozehraná partie r hrála: dnešní, stará z tabulky, nebo null, když už ji hra nezná.
export function deskaPartie(m, r) { if (!m || !r?.otisk) return null; if (r.otisk === otisk(m)) return m; const s = STARE_DESKY.find((q) => q.id === m.id && otisk({ ...m, ...q }) === r.otisk); return s ? { ...m, ...s } : null; }
