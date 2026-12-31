// Noční nebe z velkého dalekohledu u Hvězdárny: za každou dohranou oblast jedno souhvězdí. Kreslí jen obraz, okno a tlačítka mu dává mestecko.mjs.
// Nová oblast = řádek v tabulce: číslo oblasti: [jméno, hvězdy [x, y] v podílu políčka, čáry mezi nimi podle pořadí od nuly]. Co hráč ještě nedohrál, se nikde neukáže.
export const SOUHVEZDI = {
  1: ['Krumpáč', [[.06, .4], [.5, .14], [.94, .4], [.5, .55], [.5, .95]], '0-1-2 1-3-4'],
  2: ['Ozubené kolo', [[.5, .04], [.88, .27], [.88, .73], [.5, .96], [.12, .73], [.12, .27], [.5, .5]], '0-1-2-3-4-5-0 1-6-4'],
  3: ['Krystal', [[.5, .03], [.82, .35], [.66, .96], [.34, .96], [.18, .35], [.5, .42]], '0-1-2-3-4-0 4-5-1 5-2'],
  4: ['Lucerna', [[.5, .03], [.27, .3], [.73, .3], [.8, .88], [.2, .88], [.5, .62]], '0-1-2-0 2-3-4-1'],
  5: ['Kapka', [[.5, .03], [.78, .5], [.7, .85], [.5, .97], [.3, .85], [.22, .5]], '0-1-2-3-4-5-0'],
  6: ['Vločka', [[.5, .5], [.5, .03], [.9, .27], [.9, .73], [.5, .97], [.1, .73], [.1, .27]], '1-0-4 2-0-5 3-0-6'],
  7: ['Zvon', [[.5, .04], [.72, .3], [.9, .8], [.1, .8], [.28, .3], [.5, .97]], '0-1-2-3-4-0 3-5-2'],
  8: ['Houba', [[.05, .5], [.28, .12], [.72, .12], [.95, .5], [.62, .5], [.66, .96], [.34, .96], [.38, .5]], '0-1-2-3-4-5-6-7-0'],
  9: ['Koruna', [[.12, .88], [.05, .28], [.32, .58], [.5, .12], [.68, .58], [.95, .28], [.88, .88]], '0-1-2-3-4-5-6-0'],
  10: ['List', [[.5, .02], [.82, .36], [.68, .72], [.32, .72], [.18, .36], [.5, .45], [.5, .98]], '0-1-2-6-3-4-0 0-5-6'],
  11: ['Hora', [[.02, .9], [.3, .38], [.44, .6], [.66, .08], [.98, .9]], '0-1-2-3-4-0'],
  12: ['Lokomotiva', [[.04, .8], [.04, .2], [.4, .2], [.4, .46], [.72, .46], [.72, .14], [.96, .46], [.96, .8]], '0-1-2-3-4-6-7-0 4-5'],
  13: ['Plamen', [[.55, .02], [.8, .48], [.72, .85], [.48, .98], [.24, .84], [.2, .5], [.38, .6]], '0-1-2-3-4-5-6-0'],
  14: ['Podkova', [[.24, .96], [.1, .55], [.24, .17], [.5, .04], [.76, .17], [.9, .55], [.76, .96]], '0-1-2-3-4-5-6'],
  15: ['Kladivo', [[.1, .12], [.78, .12], [.78, .4], [.44, .4], [.1, .4], [.44, .96]], '0-1-2-3-4-0 3-5'],
  16: ['Zrcadlo', [[.5, .03], [.8, .2], [.8, .48], [.5, .66], [.2, .48], [.2, .2], [.5, .97]], '0-1-2-3-4-5-0 3-6'],
  17: ['Loď', [[.03, .64], [.97, .64], [.76, .95], [.24, .95], [.48, .64], [.48, .04], [.86, .5]], '0-1-2-3-0 4-5-6-4'],
  18: ['Kometa', [[.86, .2], [.62, .3], [.32, .4], [.04, .46], [.56, .52], [.22, .8], [.76, .52], [.6, .95]], '0-1-2-3 0-4-5 0-6-7'],
  19: ['Růže', [[.5, .28], [.5, .02], [.78, .2], [.68, .5], [.32, .5], [.22, .2], [.5, .97], [.76, .74]], '1-2-3-4-5-1 0-3 0-4 3-6-7'],
  20: ['Džbán', [[.34, .04], [.66, .04], [.6, .28], [.86, .56], [.66, .96], [.34, .96], [.14, .56], [.4, .28]], '0-1-2-3-4-5-6-7-0'],
  21: ['Měsíc', [[.68, .03], [.32, .18], [.16, .5], [.32, .82], [.68, .97], [.48, .74], [.4, .5], [.48, .26]], '0-1-2-3-4-5-6-7-0'],
  22: ['Chrám', [[.5, .04], [.96, .36], [.04, .36], [.2, .36], [.2, .92], [.5, .36], [.5, .92], [.8, .36], [.8, .92]], '0-1-2-0 3-4-6-8-7 5-6'],
  23: ['Štít', [[.14, .08], [.5, .16], [.86, .08], [.84, .54], [.5, .97], [.16, .54]], '0-1-2-3-4-5-0 1-4'],
  24: ['Hvězda', [[.5, .02], [.62, .37], [.98, .38], [.69, .6], [.8, .96], [.5, .75], [.2, .96], [.31, .6], [.02, .38], [.38, .37]], '0-1-2-3-4-5-6-7-8-9-0'],
  25: ['Brána', [[.04, .95], [.08, .5], [.26, .17], [.5, .05], [.74, .17], [.92, .5], [.96, .95], [.5, .5]], '0-1-2-3-4-5-6 0-7-6'],
};
export const usecky = (cary) => cary.split(' ').flatMap((c) => { const b = c.split('-').map(Number); return b.slice(1).map((n, i) => [b[i], n]); });
const TAU = Math.PI * 2, clamp = (x) => Math.max(0, Math.min(1, x)), nahoda = (n) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
// kde na obloze které souhvězdí je: políčka jdou po řadách a každé je o kousek jinde, ať to není tabulka
export function mistaNebe(kolik, [x, y, w, h], naVysku) { const sl = naVysku ? 4 : 7, rad = Math.ceil(kolik / sl), W = w / sl, H = h / rad, a = Math.min(W, H) * .6; return Array.from({ length: kolik }, (_, i) => { const r = Math.floor(i / sl), vRade = Math.min(sl, kolik - r * sl); return { x: x + (w - vRade * W) / 2 + W * (i % sl + .5) + (nahoda(i) - .5) * W * .16, y: y + H * (r + .44) + (nahoda(i + 40) - .5) * H * .1, a, w: W, h: H }; }); }

// ram: obdélník oblohy · dohrane: čísla dohraných oblastí · celkem: kolik jich na nebi může být · od: jak dlouho je okno otevřené · vyber: číslo oblasti, na kterou hráč ťukl · tlacitko(místo, číslo)
export function kresliNebe({ cx, text, cas, od, ram, naVysku, dohrane, celkem, vyber, tlacitko }) {
  const [x, y, w, h] = ram, l = cx.createLinearGradient(0, y, 0, y + h), M = mistaNebe(celkem, ram, naVysku); cx.save(); cx.beginPath(); cx.roundRect(x, y, w, h, 12); cx.clip(); l.addColorStop(0, '#070a24'); l.addColorStop(.6, '#1a1650'); l.addColorStop(1, '#4a2a72'); cx.fillStyle = l; cx.fillRect(x, y, w, h);
  const zare = (X, Y, r, b, a) => { const g = cx.createRadialGradient(X, Y, 0, X, Y, r); g.addColorStop(0, `rgba(${b},${a})`); g.addColorStop(1, `rgba(${b},0)`); cx.fillStyle = g; cx.fillRect(X - r, Y - r, 2 * r, 2 * r); };
  cx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 9; i++) zare(x + w * i / 8, y + h * (.78 - .6 * i / 8 + .05 * Math.sin(i * 2)), Math.min(w, h) * .24, i % 2 ? '120,90,220' : '70,110,220', .12); // Mléčná dráha
  for (let i = 0; i < 190; i++) { const r = .5 + 1.1 * nahoda(i + 300) ** 3; cx.fillStyle = `rgba(214,222,255,${.2 + .4 * nahoda(i + 500) * (.7 + .3 * Math.sin(cas * (.6 + nahoda(i)) + i))})`; cx.beginPath(); cx.arc(x + w * nahoda(i), y + h * nahoda(i + 100), r, 0, TAU); cx.fill(); }
  dohrane.forEach((c, i) => { const s = SOUHVEZDI[c], m = M[c - 1]; if (!s || !m) return; const posledni = i === dohrane.length - 1, k = clamp((od - .25 - i * .07) / (posledni ? 1.6 : .5)), on = vyber === c, bod = ([a, b]) => [m.x + (a - .5) * m.a, m.y + (b - .5) * m.a], U = usecky(s[2]), svit = on ? 1 : posledni ? .8 : .55;
    cx.lineCap = 'round'; cx.lineWidth = on ? 2.6 : 1.7; cx.strokeStyle = on ? 'rgba(255,226,150,.95)' : `rgba(150,196,255,${svit})`; U.forEach(([p, q], n) => { const u = clamp(k * U.length - n); if (!u) return; const [a, b] = bod(s[1][p]), [e, f] = bod(s[1][q]); cx.beginPath(); cx.moveTo(a, b); cx.lineTo(a + (e - a) * u, b + (f - b) * u); cx.stroke(); });
    s[1].forEach((p, n) => { const [a, b] = bod(p), u = clamp(k * s[1].length * 1.2 - n) * (.86 + .14 * Math.sin(cas * 2.1 + n * 1.7 + c)), r = m.a * (n % 3 ? .026 : .038); zare(a, b, r * 5, on ? '255,214,120' : '140,196,255', .75 * u); cx.fillStyle = `rgba(255,255,255,${u})`; cx.beginPath(); cx.arc(a, b, r, 0, TAU); cx.fill(); });
    cx.save(); cx.globalCompositeOperation = 'source-over'; cx.globalAlpha *= k; text(s[0], m.x, m.y + m.a * .5 + (naVysku ? 34 : 25), naVysku ? 21 : 17, { kam: 'center', tuk: on ? 700 : 600, max: m.w - 8, barva: on ? '#ffe2a0' : '#c9d6ff' }); cx.restore(); tlacitko({ x: m.x - m.w / 2, y: m.y - m.h * .44, w: m.w, h: m.h }, c); });
  cx.restore(); cx.save(); cx.strokeStyle = 'rgba(205,160,95,.8)'; cx.lineWidth = 2; cx.beginPath(); cx.roundRect(x, y, w, h, 12); cx.stroke(); cx.restore();
}
