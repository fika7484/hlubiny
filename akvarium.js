// Akvárium v Hostinci (nákup akvarium, zóna 17): stojí na římse krbu za pultem a za každou dohranou oblast v něm plave jeden druh ryb.
// Další oblast = další řádek v RYBY. O Hostinci nic neví, mestecko.mjs mu jen řekne, kdy se má nakreslit a kam hráč ťukl.
//   oblast: po které oblasti přibude · v: jak je velká · telo: [hřbet, břicho] · svit: barva záře · tvar: výška těla proti délce · ocas: vidlice, vejir nebo srp · vzor: pruhy, tecky, cara nebo nic. Podoba ryb je kreslená kódem, vlastní obrázky nemají
export const RYBY = [
  { oblast: 1, v: 1, telo: ['#c4622c', '#ffc07a'], svit: '255,170,90', tvar: .52, ocas: 'vidlice', vzor: 'pruhy' },
  { oblast: 2, v: 1.1, telo: ['#7d8ea3', '#e2edf5'], svit: '190,220,255', tvar: .38, ocas: 'srp', vzor: 'cara' },
  { oblast: 3, v: .9, telo: ['#1f9fae', '#a8fff4'], svit: '110,255,240', tvar: .74, ocas: 'vejir' },
  { oblast: 4, v: 1.05, telo: ['#353a55', '#8c93b8'], svit: '255,196,90', tvar: .5, ocas: 'vidlice', vzor: 'tecky' },
  { oblast: 5, v: 1.2, telo: ['#5f86c8', '#d6e6ff'], svit: '150,190,255', tvar: .32, ocas: 'srp', vzor: 'cara' },
  { oblast: 6, v: .85, telo: ['#9fc3dc', '#ffffff'], svit: '215,240,255', tvar: .6, ocas: 'vejir', vzor: 'pruhy' },
  { oblast: 7, v: 1, telo: ['#c9a911', '#fff18a'], svit: '255,236,110', tvar: .8, ocas: 'vidlice', vzor: 'pruhy' },
  { oblast: 8, v: 1.05, telo: ['#3a4fd0', '#a9b8ff'], svit: '130,150,255', tvar: .56, ocas: 'vejir', vzor: 'tecky' },
  { oblast: 9, v: 1.15, telo: ['#d08a12', '#ffe27a'], svit: '255,214,90', tvar: .48, ocas: 'vejir' },
  { oblast: 10, v: .95, telo: ['#a8641c', '#ffb84d'], svit: '255,180,80', tvar: .66, ocas: 'srp', vzor: 'tecky' },
  { oblast: 11, v: 1.25, telo: ['#6f7488', '#d9d3ea'], svit: '205,195,255', tvar: .42, ocas: 'vidlice', vzor: 'pruhy' },
  { oblast: 12, v: .8, telo: ['#8fa3b5', '#f3fbff'], svit: '200,235,255', tvar: .3, ocas: 'srp', vzor: 'cara' },
  { oblast: 13, v: 1, telo: ['#b01638', '#ff8a8f'], svit: '255,90,110', tvar: .62, ocas: 'vejir', vzor: 'pruhy' },
  { oblast: 14, v: 1.1, telo: ['#45395f', '#a58be0'], svit: '180,130,255', tvar: .7, ocas: 'vidlice', vzor: 'cara' },
  { oblast: 15, v: 1.2, telo: ['#4f5a50', '#ff9a4a'], svit: '255,140,60', tvar: .5, ocas: 'srp', vzor: 'tecky' },
  { oblast: 16, v: .95, telo: ['#241c33', '#7f5fc0'], svit: '160,110,255', tvar: .46, ocas: 'vejir', vzor: 'cara' },
  { oblast: 17, v: 1.15, telo: ['#1553c8', '#7fd0ff'], svit: '80,170,255', tvar: .58, ocas: 'vidlice', vzor: 'pruhy' },
  { oblast: 18, v: .9, telo: ['#5d6f8f', '#c9b6ff'], svit: '190,170,255', tvar: .68, ocas: 'srp', vzor: 'tecky' },
  { oblast: 19, v: 1.05, telo: ['#4d8f1c', '#d8ff7a'], svit: '190,255,90', tvar: .54, ocas: 'vejir', vzor: 'cara' },
  { oblast: 20, v: 1.1, telo: ['#c9a24a', '#fff6cf'], svit: '255,246,190', tvar: .44, ocas: 'vidlice', vzor: 'tecky' },
];
// ram: kde stojí v malbě detail-hostinec [x, y, šířka, výška], na výšku je menší, protože vršek malby je pod lištou · sklo: vnitřek v podílu obrázku [x0, y0, x1, y1]
export const AKVARIUM = { obr: 'akvarium', ram: { s: [446, 104, 254, 169], v: [462, 130, 214, 143] }, sklo: [.09, .29, .91, .78], delka: .098 }, PRIPLAVE = .7, KOUKA = 3, ODPLAVE = 1.2;
const TAU = Math.PI * 2, meze = (x) => Math.max(0, Math.min(1, x)), hladce = (k) => k * k * (3 - 2 * k);
// jak moc jsou ryby u skla s vteřin po ťuknutí: 0 plavou po svém, 1 koukají na hráče
export const uSkla = (s) => s < 0 ? 0 : s < PRIPLAVE ? hladce(s / PRIPLAVE) : s < PRIPLAVE + KOUKA ? 1 : 1 - hladce(meze((s - PRIPLAVE - KOUKA) / ODPLAVE));
// kde ryba i z n plave: [x, y] v podílu skla a smer, kladný = doprava. kam: kam hráč ťukl
export function poloha(i, n, t, s = -1, kam = [.5, .5]) { const r = i * 2.399, w = .16 + .012 * (i * 7 % 11), a = t * w + r * 3, k = uSkla(s), x = .5 + .44 * Math.sin(a), y = .1 + .8 * ((i * .618 + .13) % 1) + .05 * Math.sin(t * .7 + r), R = .05 + .2 * Math.sqrt((i + .5) / Math.max(n, 6)), X = meze(kam[0] + R * .75 * Math.cos(r)), Y = meze(kam[1] + R * 1.5 * Math.sin(r)), kSklu = X > kam[0] ? -1 : 1; return { x: x + (X - x) * k, y: y + (Y - y) * k, smer: Math.max(-1, Math.min(1, Math.cos(a) * 4)) * (1 - k) + kSklu * k }; }
export function vytvorAkvarium({ cx, cas, tvar, obr, dohrane, zvuk }) {
  const tuk = { t: -99, kam: [.5, .5] }, zare = (x, y, r, b, a) => { const g = cx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${b},${a})`); g.addColorStop(1, `rgba(${b},0)`); cx.fillStyle = g; cx.fillRect(x - r, y - r, 2 * r, 2 * r); };
  const [x0, y0, W, H] = AKVARIUM.ram[tvar], [a0, b0, a1, b1] = AKVARIUM.sklo, DELKA = W * AKVARIUM.delka, S = [x0 + W * a0, y0 + H * b0, W * (a1 - a0), H * (b1 - b0)], ryby = () => { const d = new Set(dohrane()); return RYBY.filter((r) => d.has(r.oblast)); };
  function ryba(q, i, { x, y, smer }) { const t = cas(), l = DELKA * q.v, v = l * q.tvar / 2, mava = Math.sin(t * 5 + i * 1.7) * .28, s = Math.sign(smer || 1) * Math.max(.3, Math.abs(smer)); cx.save(); cx.translate(S[0] + S[2] * x, S[1] + S[3] * y); cx.save(); cx.globalCompositeOperation = 'lighter'; zare(0, 0, l * .85, q.svit, .42 + .08 * Math.sin(t * 1.8 + i)); cx.restore(); cx.scale(s, 1); cx.rotate(.05 * Math.sin(t * 1.4 + i)); cx.strokeStyle = 'rgba(16,12,34,.85)'; cx.lineWidth = 1.3; cx.lineJoin = 'round';
    const g = cx.createLinearGradient(0, -v, 0, v); g.addColorStop(0, q.telo[0]); g.addColorStop(1, q.telo[1]); cx.fillStyle = q.telo[0]; cx.save(); cx.translate(-l * .4, 0); cx.scale(1 - Math.abs(mava), 1); cx.beginPath(); cx.moveTo(l * .06, 0); if (q.ocas === 'vejir') { cx.lineTo(-l * .24, -v * .95); cx.quadraticCurveTo(-l * .36, 0, -l * .24, v * .95); } else if (q.ocas === 'srp') { cx.quadraticCurveTo(-l * .08, -v * .5, -l * .26, -v * 1.25); cx.quadraticCurveTo(-l * .1, 0, -l * .26, v * 1.25); cx.quadraticCurveTo(-l * .08, v * .5, l * .06, 0); } else { cx.lineTo(-l * .26, -v); cx.lineTo(-l * .15, 0); cx.lineTo(-l * .26, v); } cx.closePath(); cx.fill(); cx.stroke(); cx.restore();
    cx.beginPath(); cx.moveTo(-l * .12, -v * .8); cx.quadraticCurveTo(-l * .06, -v * 1.7, l * .16, -v * .8); cx.closePath(); cx.fill(); cx.stroke(); // hřbetní ploutev
    const telo = () => { cx.beginPath(); cx.moveTo(l * .5, 0); cx.bezierCurveTo(l * .3, -v * 1.25, -l * .15, -v * 1.2, -l * .42, 0); cx.bezierCurveTo(-l * .15, v * 1.2, l * .3, v * 1.25, l * .5, 0); cx.closePath(); }; cx.fillStyle = g; telo(); cx.fill(); cx.save(); telo(); cx.clip(); cx.fillStyle = cx.strokeStyle = `rgba(${q.svit},.85)`;
    if (q.vzor === 'pruhy') for (const d of [-.2, 0, .18]) cx.fillRect(l * d - l * .025, -v * 1.2, l * .055, v * 2.4); if (q.vzor === 'tecky') for (const [a, b] of [[-.2, -.1], [-.05, .3], [.02, -.35], [.14, .15], [-.1, -.45]]) { cx.beginPath(); cx.arc(l * a, v * b, l * .035, 0, TAU); cx.fill(); } if (q.vzor === 'cara') { cx.lineWidth = Math.max(1, v * .28); cx.beginPath(); cx.moveTo(-l * .42, 0); cx.quadraticCurveTo(0, -v * .3, l * .3, -v * .05); cx.stroke(); } cx.fillStyle = 'rgba(255,255,255,.28)'; cx.fillRect(-l * .3, -v * .75, l * .6, v * .22); cx.restore();
    cx.strokeStyle = 'rgba(16,12,34,.85)'; cx.lineWidth = 1.3; telo(); cx.stroke(); cx.fillStyle = '#fffbe8'; cx.beginPath(); cx.arc(l * .3, -v * .2, l * .062, 0, TAU); cx.fill(); cx.fillStyle = '#12101f'; cx.beginPath(); cx.arc(l * .315, -v * .2, l * .034, 0, TAU); cx.fill(); cx.restore(); }
  return { sklo: S, ryb: () => ryby().length,
    klepni: ([x, y]) => { Object.assign(tuk, { t: cas(), kam: [(x - S[0]) / S[2], (y - S[1]) / S[3]].map((k, i) => Math.max([.24, .36][i], Math.min([.76, .64][i], k || 0))) }); /* hejno se vejde celé, i když hráč ťukne do rohu */ zvuk?.('akvarium'); },
    kresli() { const o = obr(AKVARIUM.obr), t = cas(); if (!o) return; const R = ryby(), s = t - tuk.t; cx.save(); cx.fillStyle = 'rgba(8,5,20,.5)'; cx.beginPath(); cx.ellipse(x0 + W / 2, y0 + H - 3, W * .5, 7, 0, 0, TAU); cx.fill(); cx.drawImage(o, x0, y0, W, H); cx.beginPath(); cx.rect(...S); cx.clip(); cx.save(); cx.globalCompositeOperation = 'lighter'; zare(S[0] + S[2] / 2, S[1], S[2] * .6, '60,190,255', .3 + .04 * Math.sin(t * 1.1)); cx.restore();
      for (let i = 0; i < 7; i++) { const k = (t * .16 + i / 7) % 1; cx.strokeStyle = `rgba(200,240,255,${.6 * (1 - k)})`; cx.lineWidth = 1; cx.beginPath(); cx.arc(S[0] + S[2] * (.2 + .62 * (i % 2)) + 3 * Math.sin(t * 2 + i * 2), S[1] + S[3] * (1 - k), 1.4 + 1.6 * (i % 3) / 2, 0, TAU); cx.stroke(); } R.forEach((q, i) => ryba(q, i, poloha(i, R.length, t, s, tuk.kam)));
      if (s >= 0 && s < .8) { cx.strokeStyle = `rgba(230,250,255,${.8 * (1 - s / .8)})`; cx.lineWidth = 2; cx.beginPath(); cx.arc(S[0] + S[2] * tuk.kam[0], S[1] + S[3] * tuk.kam[1], 5 + 34 * s, 0, TAU); cx.stroke(); } cx.restore(); } };
}
