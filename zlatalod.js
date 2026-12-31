// Zlatá loď u řeky, dům pro všech pětadvacet zlatých sošek. Postaví se sama po misi 346, koupit nejde, proto není mezi nákupy (docs/navrh/zlate-sosky.md, schválilo Řízení 29. 12. 2026).
// Od té chvíle se sošky stěhují z Vitríny v Hostinci sem. Sošku, cedulku i zvětšení kreslí polička ze sosky.mjs, tady jsou jen místa a co se kolem řekne. Bez ukládání.
export const LOD = { klic: 'zlata-lod', dum: 'zlata-lod', po: '346' };
export const stojiLod = (m) => !!m.stoji[LOD.klic], maStat = (m, hotovo) => !stojiLod(m) && !!hotovo[LOD.po];
export const KARTA_LODI = { 'zlata-lod': { ikona: 'dum-zlata-lod', pomer: .5, titul: 'ZLATÁ LOĎ', jak: 'V městečku přejdi k řece. Zlatá loď je dům, který má místo střechy loď. Ťukni na něj.', co: 'Je tu místo pro zlatou sošku z každé z pětadvaceti oblastí. Co už stálo ve vitríně, čeká tady na tebe. Sošku koupit nejde. Dostaneš ji, když jsou v oblasti zlaté všechny mise, i ve štolách.', ukazky: [], obraz: 'mesto-reka',
  scena: { cast: 'ureky', obr: 'dum-zlata-lod', s: [1523, 494, 97], v: [771, 1036, 117], spolu: [{ obr: 'terasa-zlata-lod-sirka', vzadu: true, s: [1440, 528, 83] }, { obr: 'terasa-zlata-lod-vyska', vzadu: true, v: [775, 1078, 100] }] } } };
export const VETY_LODI = {
  strazny: { nic: 'Zatím hlídám pětadvacet prázdných podstavců. Ani jeden se nepokusil utéct.', nektere: 'Zlaté sošky hlídám jedním okem a prázdné podstavce druhým. Mrkat nemůžu.', vsechny: 'Všechny podstavce jsou plné. Hlídám je oběma očima a spím s otevřenými.' },
  hostinsky: { sosky: 'Sošky se odstěhovaly a já mám ve vitríně zase sušenky. Teda měl. Ještě ráno.', bezSosek: 'Podstavce pro sošky se odstěhovaly a já mám ve vitríně zase sušenky. Teda měl. Ještě ráno.' },
  zlata: 'Všechny mise jsou zlaté. Ve Zlaté lodi máš zlatou sošku, kterou nejde koupit.',
};
export const rekneStrazny = (kolik) => VETY_LODI.strazny[!kolik ? 'nic' : kolik >= 25 ? 'vsechny' : 'nektere'];
// Kam stoupnou sošky v malbě vnitřku: číslo zóny = pořadí, poslední stojí na konci chodby. Přeměřeno na hotových malbách (grafika-zdroje/oblast11/zlata-lod-mista.json). v: výška sošky, cedulka: [o kolik pod patou, šířka, výška]
const rada = (xs, y) => xs.map((x) => [x, y]), SX = [110, 280, 450, 620, 1052, 1222, 1392, 1562], VX = [98, 274, 667, 843];
export const VNITREK = {
  s: { obr: 'detail-zlata-lod', w: 1672, h: 941, v: 210, cedulka: [15, 116, 26], pata: [...rada(SX, 330), ...rada(SX, 595), ...rada(SX, 860), [836, 595]] },
  v: { obr: 'detail-zlata-lod-vyska', w: 941, h: 1672, v: 218, cedulka: [15, 128, 28], pata: [...rada(VX, 340), ...rada(VX, 585), ...rada(VX, 830), ...rada(VX, 1075), ...rada(VX, 1320), ...rada(VX, 1565), [470, 585]] },
};
// K = kreslení hry · cx · obr(jméno) · policka = sosky.mjs · zpet() zavře dům
export function vytvorLod({ K, cx, obr, policka, zpet }) {
  // kde na obrazovce malba leží; na výšku pod lištou, dole zbude místo na Strážného a tlačítko
  const misto = (V) => { const q = VNITREK[V ? 'v' : 's'], s = V ? Math.min(1, (K.H - 156 - 196) / q.h) : 1; return { ...q, s, x: V ? (K.W - q.w * s) / 2 : 0, y: V ? 156 : 0 }; };
  const napis = (text, x, y, sir, v, krok) => { const r = K.radky(`„${text}“`, sir, v); r.forEach((q, i) => K.text(q, x, y + i * krok, v, { kam: 'center', barva: '#eadfc6' })); return r.length; };
  function kresli(V, k) { const q = misto(V), klik = k > .95, o = obr(q.obr), n = policka.ma().length, velka = policka.zvetsena() !== null; cx.save(); cx.globalAlpha = k; cx.fillStyle = '#0b0716'; cx.fillRect(0, 0, K.W, K.H); if (o) cx.drawImage(o, q.x, q.y, q.w * q.s, q.h * q.s); policka.dopocti();
    q.pata.forEach(([x, y], i) => { const z = i + 1, X = q.x + x * q.s, Y = q.y + y * q.s, v = q.v * q.s, d = policka.druh(z); policka.soska(z, X, Y, v); if (d === 'podstavec') K.text('?', X, Y - v * .32, 44 * q.s, { kam: 'center', tuk: 700, barva: 'rgba(214,190,140,.55)' }); else { const [cy, cw, ch] = q.cedulka; policka.cedulka(z, X, Y + cy * q.s, cw * q.s, ch * q.s); if (klik && !velka) K.tlacitka().push({ x: X - v * .42, y: Y - v, w: v * .84, h: v + 28 * q.s, f: () => policka.zvetsi(z) }); } });
    if (V) { const y = q.y + q.h * q.s; K.text('ZLATÁ LOĎ', K.W / 2, y + 34, 30, { kam: 'center', tuk: 700, mezery: 4, barva: '#ffdf8e' }); napis(rekneStrazny(n), K.W / 2, y + 66, K.W - 80, 25, 31); K.tlacitko(K.W / 2 - 190, K.H - 84, 380, 72, '◀  MĚSTEČKO', klik && !velka ? zpet : () => {}, { v: 24 }); }
    else { K.panel(696, 648, 280, 276); K.text('ZLATÁ LOĎ', 836, 690, 25, { kam: 'center', tuk: 700, mezery: 3, barva: '#ffdf8e' }); K.text('STRÁŽNÝ', 836, 714, 13, { kam: 'center', mezery: 2.4, barva: '#7fdcd5' }); napis(rekneStrazny(n), 836, 742, 236, 16.5, 22); K.tlacitko(724, 850, 224, 60, '◀  MĚSTEČKO', klik && !velka ? zpet : () => {}, { v: 18 }); }
    if (velka) { cx.fillStyle = 'rgba(4,6,14,.78)'; cx.fillRect(0, 0, K.W, K.H); const w = V ? K.W - 60 : 760, h = V ? 520 : 440, x = (K.W - w) / 2, y = (K.H - h) / 2; K.panel(x, y, w, h); if (klik) K.tlacitka().length = 0; policka.kresliZvetsenou(x + 34, y + 20, w - 68, h - 40, false); if (klik) K.tlacitka().push({ x: 0, y: 0, w: K.W, h: K.H, f: () => policka.zmensi() }); }
    cx.restore(); }
  return { kresli, misto };
}
