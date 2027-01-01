// Noční nebe z velkého dalekohledu u Hvězdárny: za každou dohranou oblast jedno souhvězdí. Kreslí jen obraz, okno a tlačítka mu dává mestecko.mjs.
// Obloha i s rámem jsou malby nebe-sirka a nebe-vyska, každé souhvězdí je vlastní obrázek. Všechno leží v hra/grafika/oblast18 (složku podle jména zná obrazky.mjs) a načítá se, až když hráč nebe otevře.
// Nová oblast = řádek v tabulce: číslo oblasti: [jméno, obrázek]. Co hráč ještě nedohrál, se nikde neukáže a jeho obrázek si hra ani nevyžádá.
export const SOUHVEZDI = {
  1: ['Těžní kolo', 'souhvezdi-01'],
  2: ['Vozík', 'souhvezdi-02'],
  3: ['Krystaly', 'souhvezdi-03'],
  4: ['Kahan', 'souhvezdi-04'],
  5: ['Vodní kolo', 'souhvezdi-05'],
  6: ['Rampouchy', 'souhvezdi-06'],
  7: ['Kanárek', 'souhvezdi-07'],
  8: ['Houba', 'souhvezdi-08'],
  9: ['Koš', 'souhvezdi-09'],
  10: ['Smrk', 'souhvezdi-10'],
  11: ['Lanovka', 'souhvezdi-11'],
  12: ['Lokomotiva', 'souhvezdi-12'],
  13: ['Kelímek', 'souhvezdi-13'],
  14: ['Magnet', 'souhvezdi-14'],
  15: ['Kovadlina', 'souhvezdi-15'],
  16: ['Zrcadlo', 'souhvezdi-16'],
  17: ['Krab', 'souhvezdi-17'],
  18: ['Kometa', 'souhvezdi-18'],







};
export const OBLOHA = { s: 'nebe-sirka', v: 'nebe-vyska' };
const clamp = (x) => Math.max(0, Math.min(1, x)), hladce = (x) => x * x * (3 - 2 * x), nahoda = (n) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
// kde na obloze které souhvězdí je: políčka jdou po řadách a každé je o kousek jinde, ať to není tabulka. a = strana obrázku, w a h = políčko, popis = kde pod obrázkem leží jméno
export function mistaNebe(kolik, [x, y, w, h], naVysku) { const sl = naVysku ? 5 : 9, rad = Math.ceil(kolik / sl), W = w / sl, H = h / rad, pismo = naVysku ? 26 : 19, a = Math.min(W * .94, H - pismo * 1.5); return Array.from({ length: kolik }, (_, i) => { const r = Math.floor(i / sl), vRade = Math.min(sl, kolik - r * sl), Y = y + H * r + (nahoda(i + 40) - .5) * H * .05; return { x: x + (w - vRade * W) / 2 + W * (i % sl + .5) + (nahoda(i) - .5) * W * .05, y: Y + H * .04 + a / 2, a, w: W, h: H, pismo, popis: Y + H * .04 + a + pismo * .7 }; }); }
// Malba oblohy s rámem do okna: rohy a kování uprostřed stran drží tvar, natáhne se jen nebe a rám mezi nimi. Na šířku má okno stejný poměr stran jako malba.
const ROH = 130, KOVANI = 80;
export function dilyOblohy([vyska, sirka], [w, h]) { const m = w / sirka, pevne = (2 * ROH + KOVANI) * m, volne = (vyska - 2 * ROH - KOVANI) / 2, V = (h - pevne) / 2, D = []; let z = 0, k = 0; for (const [a, b] of [[ROH, ROH * m], [volne, V], [KOVANI, KOVANI * m], [volne, V], [ROH, ROH * m]]) { D.push([z, a, k, b]); z += a; k += b; } return D; }

// okno: celý obdélník s rámem · ram: kam se kladou souhvězdí · obr(jméno): obrázek, nebo nic, dokud se nenačte · dohrane: čísla dohraných oblastí · celkem: kolik jich na nebi může být · od: jak dlouho už se nebe rozsvěcí · vyber: číslo oblasti, na kterou hráč ťukl · tlacitko(místo, číslo)
export function kresliNebe({ cx, text, obr, cas, od, okno: [X, Y, W, H], ram, naVysku, dohrane, celkem, vyber, tlacitko }) {
  const M = mistaNebe(celkem, ram, naVysku), obloha = obr(OBLOHA[naVysku ? 'v' : 's']); cx.save();
  if (obloha) for (const [z, a, k, b] of dilyOblohy([obloha.height, obloha.width], [W, H])) cx.drawImage(obloha, 0, z, obloha.width, a, X, Y + k, W, b + (Y + k + b < Y + H - 1 ? .6 : 0));
  else { const l = cx.createLinearGradient(0, Y, 0, Y + H); l.addColorStop(0, '#020823'); l.addColorStop(.6, '#0a1140'); l.addColorStop(1, '#241c60'); cx.fillStyle = l; cx.strokeStyle = '#8a4a22'; cx.lineWidth = 12; cx.beginPath(); cx.roundRect(X + 8, Y + 8, W - 16, H - 16, 50); cx.fill(); cx.stroke(); } // náhrada, než se malba načte
  const zare = (x, y, r, b, a) => { const g = cx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${b},${a})`); g.addColorStop(1, `rgba(${b},0)`); cx.fillStyle = g; cx.fillRect(x - r, y - r, 2 * r, 2 * r); };
  dohrane.forEach((c, i) => { const s = SOUHVEZDI[c], m = M[c - 1]; if (!s || !m) return; const posledni = i === dohrane.length - 1, k = clamp((od - .25 - i * .07) / (posledni ? 1.8 : .7)), on = vyber === c, o = obr(s[1]), a = m.a * (on ? 1.05 : 1), x = m.x - a / 2, y = m.y - a / 2;
    if (k > 0) { cx.save(); cx.globalCompositeOperation = 'lighter'; if (on) zare(m.x, m.y, a * .62, '255,190,80', .42); else if (posledni) zare(m.x, m.y, a * .56, '90,140,255', .3);
      if (!o) zare(m.x, m.y, a * .16, '190,215,255', .8 * k); // náhrada: jedna hvězda, než se obrázek načte
      else { cx.beginPath(); cx.rect(x, y, a * k, a); cx.clip(); cx.globalAlpha *= hladce(k) * (on ? 1 : .9 + .1 * Math.sin(cas * 1.6 + c * 2)); cx.drawImage(o, x, y, a, a); if (on || posledni) { cx.globalAlpha *= on ? .8 : .35; cx.drawImage(o, x, y, a, a); } } cx.restore();
      if (o && k < 1) { cx.save(); cx.globalCompositeOperation = 'lighter'; zare(x + a * k, m.y, a * .2, '200,225,255', .45 * Math.sin(Math.PI * k)); cx.restore(); } } // světlo, které souhvězdí zleva doprava kreslí
    cx.save(); cx.globalAlpha *= k; text(s[0], m.x, m.popis, m.pismo, { kam: 'center', tuk: on ? 700 : 600, max: m.w - 6, barva: on ? '#ffe2a0' : '#d6e0ff' }); cx.restore(); tlacitko({ x: m.x - m.w / 2, y: m.y - m.a / 2, w: m.w, h: m.h }, c); });
  cx.restore();
}
