// Co se děje na nábřeží U řeky (zóna 17): světlo majáku, rybářské lodě a skokani. Kresby a ťuknutí odsud si bere pohyby.mjs, místa jsou u nákupů v nakupy17.mjs a ve VOLNE.
const TAU = Math.PI * 2, meze = (x) => Math.max(0, Math.min(1, x)), hladce = (k) => k * k * (3 - 2 * k), DEN = 86400;
export const jeVecer = (hodina) => hodina >= 18 || hodina < 6; 
export const vteriny = (d) => d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds() + d.getMilliseconds() / 1000; // kolikátá vteřina dne je

// ---------- maják ----------
// Konec kužele obchází po elipse celou část města, jednou za OBCHUZKA vteřin. Koho kužel zasáhne, ten je osvícený a ještě DOMAVA vteřin mává.
export const OBCHUZKA = 48, ROZEVRENI = .1, DOMAVA = 1.4, SILA_MAJAKU = { vecer: .78, den: .5 };
export function kuzel({ lampa: [x, y], obchuzka: [sx, sy, rx, ry] }, t) { const u = t / OBCHUZKA * TAU, X = sx + rx * Math.cos(u), Y = sy + ry * Math.sin(u); return { x, y, X, Y, uhel: Math.atan2(Y - y, X - x), delka: Math.hypot(X - x, Y - y) }; }
const vKuzelu = (k, x, y) => { const d = Math.hypot(x - k.x, y - k.y); let u = Math.atan2(y - k.y, x - k.x) - k.uhel; u -= TAU * Math.round(u / TAU); return d < k.delka * 1.08 && Math.abs(u) < ROZEVRENI; };
export function osviceny(misto, t, x, y) { for (let s = 0; s < DOMAVA; s += .1) if (vKuzelu(kuzel(misto, t - s), x, y)) return 1 - s / DOMAVA; return 0; } // 1 = svítí na něj právě teď, pak dohasíná do nuly

// ---------- rybářské lodě ----------
// Podle skutečných hodin: od šesti ráno krouží po vodě, od šesti večer stojí u nábřeží. Obě jsou na opačných koncích kruhu, a tak je vždycky aspoň jedna vidět, i když druhá odplula z obrazu.
export const KRUH = 72, VYPLUTI = 40; // jak dlouho trvá kolečko a jak dlouho lodě vyplouvají a přistávají; KRUH dělí půl dne beze zbytku, takže vyplouvají vždycky ze stejného místa
export const naVode = (s) => { const po = (od) => ((s - od) % DEN + DEN) % DEN, rano = po(6 * 3600), vecer = po(18 * 3600); return rano < DEN / 2 ? hladce(meze(rano / VYPLUTI)) : 1 - hladce(meze(vecer / VYPLUTI)); }; // 0 = u nábřeží, 1 = na vodě
export function kdeLode(misto, tvar, s) { const k = naVode(s), [sx, sy, rx, ry] = misto.okruh[tvar], f = s / KRUH * TAU + misto.okruh.od;
  return [[misto.obr, misto[tvar]], [misto.druha.obr, misto.druha[tvar]]].map(([obr, [x, y, v]], i) => { const a = f + i * Math.PI; return { obr, x: x + (sx + rx * Math.cos(a) - x) * k, y: y + (sy + ry * Math.sin(a) - y) * k, v, smer: k ? -Math.sin(a) : 1, k }; }); } // smer: kladný = pluje doprava

// ---------- skokani ----------
// Podoby skoku jdou po sobě stejně jako věty rika u nákupu: šipka (dopadne naplocho), salto a ten, co si to rozmyslí. Časy jsou ve vteřinách od ťuknutí.
export const SKOKY = [{ jak: 'sipka', let: .85, otoci: .3 }, { jak: 'salto', let: 1, otoci: 1.5 }, { jak: 'rozmysli' }];
export const STITEK_USTOUPI = { v: ['pristav'], s: [] }; // štítek domu, před kterým se na výšku skáče: po dobu skoku zmizí, jinak skokana zakryje (O04)
export const LEZE = 1, JDE = .6, VAHA = 1.6, SPLOUCHA = 1.3;
const dopadne = (s) => LEZE + JDE + s.let, konec = (s) => s.let ? dopadne(s) + SPLOUCHA : 2 * (LEZE + JDE) + VAHA, promluvi = (s) => s.let ? dopadne(s) + .5 : LEZE + JDE + .5;

// ctx: totéž, co má pohyby.mjs, a navíc osoba() = nakreslí člověka, zare() = světlo, skokan() = kdo je zrovna volný a nesedí v kavárně, ted() = skutečné hodiny
export function vytvorNabrezi({ cx, cas, tvar, obr, zvuk, osoba, zare, skokan, ted }) {
  const skok = { od: -99, n: -1, kdo: null, splouchl: true }, lodeTed = (misto) => kdeLode(misto, tvar, vteriny(ted())); let posledni = 0;
  const KRESBY = {
    majak(q) { const m = q[tvar], t = cas(), k = kuzel(m, t), a = jeVecer(ted().getHours()) ? SILA_MAJAKU.vecer : SILA_MAJAKU.den; cx.save(); cx.globalCompositeOperation = 'lighter';
      for (const [s, sila] of [[1, .1], [.66, .12], [.33, .13]]) { const l = cx.createRadialGradient(k.x, k.y, 0, k.x, k.y, k.delka); l.addColorStop(0, `rgba(255,240,190,${a * sila * 2.4})`); l.addColorStop(.45, `rgba(255,236,180,${a * sila * 1.7})`); l.addColorStop(.85, `rgba(255,236,180,${a * sila * 1.4})`); l.addColorStop(1, 'rgba(255,236,180,0)'); cx.fillStyle = l; cx.beginPath(); cx.moveTo(k.x, k.y); cx.arc(k.x, k.y, k.delka, k.uhel - ROZEVRENI * s, k.uhel + ROZEVRENI * s); cx.closePath(); cx.fill(); }
      zare(k.x, k.y, 46, '255,232,160', a * (.7 + .08 * Math.sin(t * 3))); cx.restore(); },
    lode(q) { const t = cas(); lodeTed(q).forEach((l, i) => { const o = obr(l.obr); if (!o) return; const w = l.v * o.width / o.height, s = Math.max(-1, Math.min(1, l.smer * 4)), klid = 1 - l.k; /* na kraji kruhu se loď plynule otočí */
      cx.save(); cx.translate(l.x, l.y + 1.2 * Math.sin(t * 1.6 + i * 2)); cx.rotate((.02 + .015 * l.k) * Math.sin(t * 1.3 + i * 2.4)); cx.scale(Math.sign(s || 1) * Math.max(.25, Math.abs(s)), 1); cx.drawImage(o, -w / 2, -l.v, w, l.v); cx.restore();
      cx.save(); cx.globalCompositeOperation = 'lighter'; if (jeVecer(ted().getHours())) zare(l.x, l.y - l.v * .35, l.v * .6, '255,190,90', .3 * klid + .05 * Math.sin(t * 2 + i)); cx.strokeStyle = `rgba(190,245,240,${.35 * l.k})`; cx.lineWidth = 1.2; for (const d of [.5, .8]) { cx.beginPath(); cx.moveTo(l.x - s * w * .4, l.y - 1); cx.lineTo(l.x - s * w * (.4 + d * .5), l.y + 3 * d); cx.stroke(); } cx.restore(); }); },
    // skokan na věži: [x, y] v podílu obrázku. zebrik: [dole, nahoře], prkno: konec prkna, voda: kam dopadne od paty věže v bodech obrazu
    skokan(q, x, y, w, h) { const s = cas() - skok.od, p = SKOKY[skok.n]; if (!p || s < 0 || s > konec(p)) return; const v = h * q.v[tvar], bod = ([a, b]) => [x + w * a, y + h * b], mezi = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], dole = bod(q.zebrik[0]), hore = bod(q.zebrik[1]), kraj = bod(q.prkno), [dx, dy] = q.voda[tvar], voda = [x + w / 2 + dx, y + h + dy], stoj = ([X, Y], az = {}) => osoba(skok.kdo, X, Y, v, az), kyv = .06 * Math.sin(cas() * 9);
      if (s < LEZE) return stoj(mezi(dole, hore, s / LEZE), { a: meze(s * 5), naklon: kyv }); if (s < LEZE + JDE) return stoj(mezi(hore, kraj, (s - LEZE) / JDE), { naklon: kyv * .5 });
      if (!p.let) { const z = s - LEZE - JDE; if (z < VAHA) return stoj(kraj, { naklon: .13 * Math.sin(z * 7) * meze(3 * (VAHA - z)), zrcadlo: Math.sin(z * 4) < -.3 ? -1 : 1 }); if (z < VAHA + JDE) return stoj(mezi(kraj, hore, (z - VAHA) / JDE), { zrcadlo: -1, naklon: kyv * .5 }); const d = (z - VAHA - JDE) / LEZE; return stoj(mezi(hore, dole, d), { a: meze((1 - d) * 5), naklon: kyv }); }
      const k = (s - LEZE - JDE) / p.let; if (k < 1) { const [X, Y] = mezi(kraj, voda, k), v2 = v / 2; cx.save(); cx.translate(X, Y - h * .16 * 4 * k * (1 - k) * (p.otoci > 1 ? 1.5 : 1) - v2 * (1 - k)); cx.rotate(TAU * p.otoci * hladce(k)); osoba(skok.kdo, 0, v2, v); cx.restore(); return; }
      if (!skok.splouchl) { skok.splouchl = true; zvuk?.('splouchnuti'); } const c = (s - dopadne(p)) / SPLOUCHA; cx.save(); cx.strokeStyle = `rgba(236,255,253,${1 - c})`; cx.lineWidth = 2.4; for (const d of [0, .22, .44]) if (c > d) { const r = v * 1.3 * (c - d); cx.beginPath(); cx.ellipse(voda[0], voda[1], r, r * .32, 0, 0, TAU); cx.stroke(); }
      cx.fillStyle = `rgba(244,255,254,${1 - c * .7})`; for (let i = 0; i < 16; i++) { const a = -Math.PI * (.12 + .76 * i / 15), r = v * (1 + .7 * ((i * 7) % 5) / 5), u = Math.min(1, .15 + c * 1.4); if (u >= 1) break; cx.beginPath(); cx.arc(voda[0] + Math.cos(a) * r * .55 * u, voda[1] + Math.sin(a) * r * u + r * 1.1 * u * u, v * .065, 0, TAU); cx.fill(); } cx.restore(); },
  };
  const TUK = {
    // nejbližší loď se zapamatuje, aby bublina visela nad ní; věty se střídají samy
    lode(misto, bod) { const d = lodeTed(misto).map((l) => Math.hypot(l.x - bod[0], l.y - l.v / 2 - bod[1])); posledni = d[1] < d[0] ? 1 : 0; return null; },
    // dokud jeden skáče, další nenastoupí; věta přijde, až je jasné, jak to dopadlo
    skokani() { const s = cas() - skok.od, p = SKOKY[skok.n]; if (!p || s < 0 || s > konec(p)) Object.assign(skok, { od: cas(), n: (skok.n + 1) % SKOKY.length, kdo: skokan(), splouchl: false }); return { n: skok.n, za: Math.max(0, promluvi(SKOKY[skok.n]) - (cas() - skok.od)) }; },
  };
  return { KRESBY, TUK,
    // průhlednost štítku domu: 1 = je vidět, 0 = právě kolem něj letí skokan
    stitek: (dum) => { if (!STITEK_USTOUPI[tvar].includes(dum)) return 1; const s = cas() - skok.od, p = SKOKY[skok.n]; return !p || s < 0 || s > konec(p) ? 1 : Math.max(meze(1 - s * 3), meze(1 - (konec(p) - s) * 3)); },
    // kde je věc, která se hýbe: [x, y paty, výška]; nic = stojí na místě z tabulky
    kde: (klic, misto) => { if (klic !== 'lode') return null; const l = lodeTed(misto)[posledni]; return [l.x, l.y, l.v]; },
    // trefil bod pohyblivou věc? null = nic pohyblivého to není
    trefa: (klic, misto, [x, y]) => klic !== 'lode' ? null : lodeTed(misto).some((l) => Math.abs(x - l.x) < Math.max(l.v * .7, 40) && y > l.y - l.v - 6 && y < l.y + 8),
  };
}
