// Co v městečku samo jezdí: kabinky lanovky, vlak a drezína. Nová věc = nový řádek v tabulce; když jede jinak než dosavadní, k tomu nový druh ve vytvorJizdy dole. Koupit se dá v nakupy<číslo>.mjs, koleje jsou vrstva v promeny.mjs.
//   klic: nákup, který ji přinese · cast: část města · druh: lano (kabinky na laně), vlak, drezina · obr: obrázek · s, v: místa na šířku a na výšku
//   lano: v = výška kabinky, lana = [smysl jízdy, body, kterými lano vede], prohyb = o kolik se prověsí nejdelší kus · zaves = kde kabinka visí, v podílu obrázku
//   vlak: kolej = výška kolejí, v = výška lokomotivy a vagonu, vagonu = kolik jich táhne, konec = kde čelo zastaví, vraci = dál koleje nevedou a vlak couvá zpátky · zastavi: nákup, bez kterého tu nestaví · naklad: co veze, pořadí jako věty rika u nákupu
//   drezina: stoji = kde čeká [x, y], v = výška, vraci jako u vlaku
export const JIZDY = [
  { klic: 'lanovka', cast: 'ureky', druh: 'lano', obr: 'kabinka', zaves: [.49, .01], rychlost: 24, rozestup: 460,
    s: { v: 48, prohyb: 34, lana: [[-1, [[-60, 96], [290, 143], [1732, 84]]], [1, [[-60, 124], [290, 170], [1732, 112]]]] }, v: { v: 46, prohyb: 20, lana: [[-1, [[-60, 206], [202, 234], [1001, 186]]], [1, [[-60, 236], [202, 262], [1001, 216]]]] } },
  { klic: 'vlacek', cast: 'ureky', druh: 'vlak', obr: 'vlacek-lokomotiva', vagon: 'vlacek-vagon', rychlost: 95, prestavka: 12, stani: 5, zastavi: 'nadrazi', naklad: ['melouny', 'slama', 'zidle', 'kolace'],
    s: { kolej: 838, v: [74, 48], vagonu: 3, konec: 590 }, v: { kolej: 1372, v: [62, 40], vagonu: 2, konec: 626, vraci: true } },
  { klic: 'drezina', cast: 'ureky', druh: 'drezina', obr: 'drezina', rychlost: 150,
    s: { kolej: 838, stoji: [1200, 856], v: 56 }, v: { kolej: 1372, stoji: [498, 1404], v: 48, vraci: true } },
];
const mekce = (k) => k * k * (3 - 2 * k), TAU = Math.PI * 2, OPATRNOST = 24, DRZI = 6;
// Kudy vlak pojede: [odkud, kam, jak dlouho]; stání má obě místa stejná. x je čelo lokomotivy.
export function trasaVlaku(q, m, sirka, delka, stavi) { const od = -40, ven = m.vraci ? od : sirka + delka + 40, cas = (a, b) => Math.abs(b - a) / q.rychlost; if (!m.vraci && !stavi) return [[od, ven, cas(od, ven)]]; return [[od, m.konec, cas(od, m.konec) * 1.3], [m.konec, m.konec, q.stani], [m.konec, ven, cas(m.konec, ven) * 1.3]]; }
export function vCase(trasa, t) { for (const [a, b, d] of trasa) { if (t < d) return { x: a + (b - a) * (trasa.length > 1 ? mekce(t / d) : t / d), smer: Math.sign(b - a) }; t -= d; } return null; }
// Místo na laně: x zadané, y podle úseku, nejdelší úsek se prověsí
export function naLane(body, x, prohyb) { const nej = Math.max(...body.slice(1).map((b, i) => b[0] - body[i][0])); for (let i = 1; i < body.length; i++) { const [a, c] = body[i - 1], [b, d] = body[i]; if (x > b && i < body.length - 1) continue; const k = (x - a) / (b - a); return c + (d - c) * k + 4 * k * (1 - k) * prohyb * (b - a) / nej; } return body.at(-1)[1]; }

// K: cx, obr(jméno) vrátí obrázek nebo nic, cas(), tvar 's' nebo 'v', sirka obrazu, videt(klic) průhlednost koupené věci, 0 = nemá ji
export function vytvorJizdy({ cx, obr, cas, tvar, sirka, videt }) {
  const stav = {}, tady = (cast) => JIZDY.filter((q) => q.cast === cast && videt(q.klic) > 0), kusy = {};
  // Po návratu do městečka začíná vlak znovu, hráč na něj nemá čekat víc než pár vteřin
  function hodiny(q) { const t = cas(), s = stav[q.klic] ??= { od: t - 1, posl: t, kolikaty: 0 }; if (t - s.posl > 2 || t < s.posl) s.od = t; s.posl = t; return s; }
  const sir = (o, v) => v * o.width / o.height, kresli = (o, x, y, v) => cx.drawImage(o, x, y, sir(o, v), v);
  function naklad(druh, x, y, w) { cx.save(); cx.lineWidth = 1.2; const r = w * .1;
    if (druh === 'melouny') for (let i = 0; i < 5; i++) { const X = x + w * (.16 + i * .17), Y = y - (i % 2 ? r * .5 : 0); cx.fillStyle = '#3f8f3a'; cx.strokeStyle = '#1d4f22'; cx.beginPath(); cx.arc(X, Y, r, 0, TAU); cx.fill(); cx.stroke(); for (const d of [-.45, .15]) { cx.beginPath(); cx.ellipse(X, Y, r * Math.abs(d), r, 0, -1.5, 1.5, d < 0); cx.stroke(); } }
    if (druh === 'slama') { cx.fillStyle = '#d9a83c'; cx.strokeStyle = '#8f6418'; cx.beginPath(); cx.ellipse(x + w / 2, y + r * .4, w * .4, r * 2, 0, Math.PI, 0); cx.fill(); for (let i = 0; i < 14; i++) { const X = x + w * (.14 + i * .055), h = r * (1.1 + .9 * Math.sin(i * 2.4) ** 2); cx.beginPath(); cx.moveTo(X, y); cx.lineTo(X + r * Math.sin(i * 1.7) * .6, y - h); cx.stroke(); } }
    if (druh === 'zidle') { cx.strokeStyle = '#8a5528'; cx.lineWidth = 2.4; for (let i = 0; i < 3; i++) { const X = x + w * (.17 + i * .25), s = r * 1.5; cx.beginPath(); cx.moveTo(X, y - s * .2); cx.lineTo(X + s, y - s * .2); for (const d of [0, 1]) { cx.moveTo(X + d * s, y - s * .2); cx.lineTo(X + d * s, y - s * 1.4); } cx.moveTo(X + s, y - s * .2); cx.lineTo(X + s * 1.12, y + r); cx.stroke(); } }
    if (druh === 'kolace') for (let i = 0; i < 4; i++) { const X = x + w * (.2 + i * .2); cx.fillStyle = '#c98a44'; cx.strokeStyle = '#6f431b'; cx.beginPath(); cx.ellipse(X, y - r * .2, r * 1.05, r * .6, 0, 0, TAU); cx.fill(); cx.stroke(); cx.fillStyle = i % 2 ? '#7a2f63' : '#b4342e'; cx.beginPath(); cx.ellipse(X, y - r * .36, r * .6, r * .28, 0, 0, TAU); cx.fill(); }
    cx.restore(); }
  function lano(q) { const m = q[tvar], o = obr(q.obr), t = cas(), ven = kusy[q.klic] = [];
    for (const [smer, body] of m.lana) { const a = body[0][0], b = body.at(-1)[0], y = (x) => naLane(body, x, m.prohyb); cx.lineWidth = 2; cx.strokeStyle = 'rgba(16,12,28,.9)'; cx.beginPath(); for (let x = a; x <= b; x += 12) cx.lineTo(x, y(x)); cx.stroke(); cx.lineWidth = .7; cx.strokeStyle = 'rgba(214,190,170,.6)'; cx.stroke();
      if (!o) continue; const n = Math.ceil((b - a) / q.rozestup), d = n * q.rozestup; for (let i = 0; i < n; i++) { const p = (((i + (smer > 0 ? 0 : .5)) * q.rozestup + smer * t * q.rychlost) % d + d) % d, x = a + p; if (x > b) continue; const Y = y(x), w = sir(o, m.v); cx.save(); cx.translate(x, Y); cx.rotate(.045 * Math.sin(t * 1.1 + i * 2 + smer)); kresli(o, -q.zaves[0] * w, -q.zaves[1] * m.v, m.v); cx.restore(); ven.push([x, Y + m.v, m.v, w]); } } }
  function vlak(q) { const m = q[tvar], l = obr(q.obr), w = obr(q.vagon); kusy[q.klic] = []; if (!l || !w) return; const s = hodiny(q), [vl, vw] = m.v, sl = sir(l, vl), sw = sir(w, vw), delka = sl + m.vagonu * sw, trasa = trasaVlaku(q, m, sirka, delka, videt(q.zastavi) > 0), doba = trasa.reduce((a, x) => a + x[2], 0); let t = cas() - s.od; while (t > doba + q.prestavka) { s.od += doba + q.prestavka; t -= doba + q.prestavka; s.kolikaty++; }
    const ted = vCase(trasa, t); s.jede = !!ted; if (!ted) return; const { x, smer } = ted, y = m.kolej, druh = q.naklad[s.kolikaty % q.naklad.length], trese = smer ? .6 * Math.sin(cas() * 17) : 0;
    for (let i = m.vagonu - 1; i >= 0; i--) { const X = x - sl - (i + 1) * sw; naklad(druh, X, y - vw * .9, sw); kresli(w, X, y - vw + trese * (i % 2 ? 1 : -1), vw); }
    kresli(l, x - sl, y - vl + trese, vl); for (let i = 0; i < 6; i++) { const k = ((cas() * (smer ? .55 : .3) + i / 6) % 1), X = x - sl * .24 - smer * k * 46 + 5 * Math.sin(i * 3 + k * 5); cx.fillStyle = `rgba(206,196,220,${.42 * (1 - k)})`; cx.beginPath(); cx.arc(X, y - vl - k * 44, 4 + k * 13, 0, TAU); cx.fill(); }
    kusy[q.klic] = [[x - delka / 2, y, vl, delka]]; }
  function drezina(q) { const m = q[tvar], o = obr(q.obr); kusy[q.klic] = []; if (!o) return; const [x0, y0] = m.stoji, w = sir(o, m.v), s = stav[q.klic] ??= {}; let x = x0, y = y0, uhel = 0;
    if (s.od !== undefined) { const kraj = m.vraci ? -w : sirka + w, zpet = m.vraci ? kraj : -w, d1 = Math.abs(kraj - x0), d2 = Math.abs(x0 - zpet), p = (cas() - s.od) * q.rychlost, k = Math.min(1, p / 60); if (p >= d1 + d2) delete s.od; else { const zbyva = d1 + d2 - p; x = p < d1 ? x0 + Math.sign(kraj - x0) * p : zpet + Math.sign(x0 - zpet) * (p - d1); y = y0 + (m.kolej - y0) * Math.min(k, zbyva / 60); uhel = .02 * Math.sin(cas() * 11); } }
    cx.save(); cx.translate(x, y); cx.rotate(uhel); kresli(o, -w / 2, -m.v, m.v); cx.restore(); kusy[q.klic] = [[x, y, m.v, w]]; }
  const KRESLI = { lano, vlak, drezina }, projdi = (cast, druhy) => { for (const q of tady(cast)) if (druhy(q)) { cx.save(); cx.globalAlpha *= videt(q.klic); KRESLI[q.druh](q); cx.restore(); } };
  return {
    nahore: (cast) => projdi(cast, (q) => q.druh === 'lano'), // za domy
    dole: (cast) => projdi(cast, (q) => q.druh !== 'lano'), // na kolejích: přes to, co stojí za nimi, a pod vším, co stojí blíž
    kolej: (cast) => tady(cast).find((q) => q[tvar].kolej)?.[tvar].kolej ?? null,
    vede: (klic) => JIZDY.some((q) => q.klic === klic), // kreslí se tady, ne mezi věcmi na ulici
    pod: ([x, y], cast) => tady(cast).findLast((q) => kusy[q.klic]?.some(([X, Y, v, w]) => Math.abs(x - X) < Math.max(w / 2, 30) && y > Y - Math.max(v, 50) && y < Y + 8))?.klic ?? null,
    kde: (klic) => kusy[klic]?.[0]?.slice(0, 3) ?? null,
    veta: (klic) => { const q = JIZDY.find((x) => x.klic === klic); return q?.naklad ? (stav[klic]?.kolikaty ?? 0) % q.naklad.length : null; },
    // Závora: 0 = dole, 1 = nahoře. Dole je, když něco jede, a hlídač ji spustí i pro jistotu, každých OPATRNOST vteřin na DRZI vteřin.
    zavora: () => { const t = cas(), z = stav.zavora ??= { k: 0, t }, jede = JIZDY.some((q) => stav[q.klic]?.jede || (q.druh === 'drezina' && stav[q.klic]?.od !== undefined)), kam = jede || t % OPATRNOST < DRZI ? 0 : 1, krok = Math.min(.1, Math.max(0, t - z.t)) / 1.4; z.t = t; z.k = kam > z.k ? Math.min(kam, z.k + krok) : Math.max(kam, z.k - krok); return mekce(z.k); },
    rozjed: (klic) => { const q = JIZDY.find((x) => x.klic === klic); if (q?.druh !== 'drezina' || stav[klic]?.od !== undefined || JIZDY.some((x) => x.druh === 'vlak' && stav[x.klic]?.jede)) return false; stav[klic] = { od: cas() }; return true; }, // když jede vlak, drezína počká
  };
}
