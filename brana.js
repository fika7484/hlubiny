// Brána nad městečkem v malbách: kde má 25 dílků a jak se rozsvítí. Malby ji mají zhasnutou, svítí jen tolik dílků, kolik oblastí je dohraných.
export const DILKU = 25;
// malba: střed x, y, poloměr x, y, půlka šířky dílku, úhly levé části oblouku od-do a pravé od-do (věžička mezi nimi zůstává volná). Změřeno z maleb proložením elipsy středy políček.
export const OBLOUKY = {
  'menu-hlavni': [900.2, 187.7, 74.2, 78.9, 5.4, 189, 261, 279, 351],
  'menu-hlavni-vyska': [255.8, 337.3, 66.4, 69.7, 5.2, 184, 261, 278, 357],
  scena: [1465.3, 137.3, 106.2, 106.2, 6.9, 164, 240, 267, 357],
  'mise-vyska': [446.2, 368, 116, 116, 6.6, 177, 243, 273, 356],
  mesto: [1456.2, 162.9, 91.3, 91.3, 6.5, 187, 242, 270, 343],
  'dul-0': [1344, 283, 93.9, 80, 4.6, 194, 285, 297, 336],
  'mesto-vyska': [794.7, 164, 64.2, 64.2, 4.7, 186, 246, 271, 353],
};
// brána zblízka: devět polí oblouku, jak jdou po sobě zleva zdola. Pole = roh vnější na začátku, vnější na konci, vnitřní na konci, vnitřní na začátku. První pole je za mlhou a nese jeden dílek, ostatní po třech.
export const ZBLIZKA = {
  'menu-uvod-2': [[[838, 490], [845, 464], [898, 473], [894, 499]], [[855, 439], [885, 373], [929, 384], [907, 449]], [[919, 351], [969, 281], [998, 311], [950, 366]], [[992, 265], [1057, 215], [1077, 249], [1018, 297]], [[1079, 206], [1158, 171], [1163, 210], [1090, 249]], [[1333, 137], [1423, 137], [1409, 190], [1328, 183]], [[1458, 147], [1529, 170], [1496, 221], [1433, 194]], [[1559, 199], [1639, 270], [1583, 305], [1532, 241]], [[1655, 300], [1700, 395], [1645, 396], [1618, 331]]],
  'menu-uvod-2-vyska': [[[89, 479], [98, 447], [154, 459], [147, 488]], [[123, 431], [150, 369], [200, 375], [173, 443]], [[171, 339], [231, 264], [271, 301], [215, 360]], [[258, 250], [330, 201], [353, 234], [285, 284]], [[356, 196], [432, 159], [439, 197], [370, 226]], [[603, 122], [694, 129], [677, 179], [600, 171]], [[726, 140], [800, 167], [764, 216], [701, 191]], [[829, 189], [909, 263], [853, 301], [801, 239]], [[924, 294], [975, 385], [914, 400], [880, 326]]],
};
const mezi = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
// i-tý dílek zleva zdola: čtyři rohy a střed v bodech malby
export function dilek(malba, i) {
  if (ZBLIZKA[malba]) { const [a, b, c, d] = ZBLIZKA[malba][Math.ceil(i / 3)], n = i ? 3 : 1, j = i ? (i - 1) % 3 : 0, u = (j + (j ? .07 : 0)) / n, v = (j + (j < n - 1 ? .93 : 1)) / n, rohy = [mezi(a, b, u), mezi(a, b, v), mezi(d, c, v), mezi(d, c, u)]; return { rohy, stred: mezi(mezi(rohy[0], rohy[2], .5), mezi(rohy[1], rohy[3], .5), .5) }; }
  const [x, y, rx, ry, p, a, b, c, d] = OBLOUKY[malba], vlevo = Math.round(DILKU * (b - a) / (b - a + d - c)), [od, az, j, n] = i < vlevo ? [a, b, i, vlevo] : [c, d, i - vlevo, DILKU - vlevo], krok = (az - od) / n;
  const bod = (u, q) => { const r = (od + krok * (j + u)) * Math.PI / 180; return [x + (rx + q) * Math.cos(r), y + (ry + q) * Math.sin(r)]; };
  return { rohy: [bod(.12, p), bod(.88, p), bod(.88, -p), bod(.12, -p)], stred: bod(.5, 0) };
}
// Světlo, které v pozadí mise pomalu sílí a slábne: malba → [vrstva, výřez v podílu obrázku, kde vůbec něco je, střed síly, o kolik se mění]. Vrstva je na černé nebo průhledná a přičítá se.
export const SVETLA = { 'scena-pece': ['svetlo-pece-sirka', [.08, 0, .3, .55], .3, .22], 'mise-vyska-pece': ['svetlo-pece-vyska', [0, 0, 1, .36], .5, .4] };
export function kresliSvetlo(cx, malba, obr, t) { const [n, [a, b, c, d], sila, zmena] = SVETLA[malba] ?? [null, []], o = n && obr[n]; if (!o) return; cx.save(); cx.globalCompositeOperation = 'lighter'; cx.globalAlpha = sila + zmena * Math.sin(t * .45); cx.drawImage(o, o.width * a, o.height * b, o.width * c, o.height * d, o.width * a, o.height * b, o.width * c, o.height * d); cx.restore(); }
export function kresliDilky(cx, malba, kolik, t) {
  const velka = !!ZBLIZKA[malba]; if (!(velka || OBLOUKY[malba]) || !(kolik > 0)) return; const z = velka ? 58 : OBLOUKY[malba][4] * 4; cx.save();
  for (let i = 0; i < Math.min(kolik, DILKU); i++) { const { rohy, stred: [x, y] } = dilek(malba, i), v = Math.sin(t * 1.6 + i); cx.globalCompositeOperation = velka ? 'multiply' : 'source-over'; cx.fillStyle = velka ? '#38dcd4' : `rgba(50,235,225,${.86 + .08 * v})`; cx.beginPath(); rohy.forEach((q, n) => cx[n ? 'lineTo' : 'moveTo'](...q)); cx.closePath(); cx.fill(); if (velka) { cx.globalCompositeOperation = 'lighter'; cx.fillStyle = `rgba(20,130,125,${.4 + .08 * v})`; cx.fill(); } // zblízka zůstane vidět kresba kamene
    const g = cx.createRadialGradient(x, y, 0, x, y, z); g.addColorStop(0, `rgba(60,240,235,${(velka ? .2 : .46) + .06 * v})`); g.addColorStop(1, 'rgba(60,240,235,0)'); cx.globalCompositeOperation = 'lighter'; cx.fillStyle = g; cx.fillRect(x - z, y - z, 2 * z, 2 * z); }
  cx.restore();
}
