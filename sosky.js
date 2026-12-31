// Zlaté sošky za zónu na 100 % (Filip 29. 12. 2026) a polička, na které stojí. Koupit nejdou a sílu nedají.
// Polička o Hostinci nic neví: dostane jen místo na obrazovce. Dnes ji ukazuje Vitrína v Hostinci (mestecko.mjs), později se celá přestěhuje do vlastní budovy.
import { dokonceni, miseZony, postupZony, zonaNaSto } from './dokonceni.js'; import { VETY_EKONOMIKY as VE, dopln } from './vetyekonomiky.js'; import { oblastCislo } from './oblasti.js';
export const ZON = 25;
// Kolik míst má polička, pro zóny od první. Deset: s jedenáctou zónou přijde vlastní budova. Soška z pozdější zóny se hráči započítá, jen se tu zatím neukáže.
export const MIST = 10;
// Ve Zlaté lodi (zlatalod.mjs) je místo pro všech ZON, polička to pozná podle mist().
// Kresba sošky je obrázek 300 × 420 i s podstavcem v grafika/mestecko. Jinou podobu = přepsat jeden řádek. Zóna bez řádku má náhradní pohár.
export const KRESBY = {
  1: 'ozdoba-1', // 1B kanárek
  2: 'ozdoba-2', // 2A vozík s rudou
  3: 'ozdoba-3', // 3B ladička s krystalem
  4: 'ozdoba-4', // lucerna
  5: 'ozdoba-5', // potápěčská přilba
  6: 'ozdoba-6', // vločka
  7: 'ozdoba-7', // větrák
  8: 'ozdoba-8', // houba
  9: 'ozdoba-9', // koš zlata
  10: 'ozdoba-10', // kostra ryby
  11: 'ozdoba-11', // kabinka lanovky
};
const PODSTAVEC = 'ozdoba-podstavec', POMER = 300 / 420;
// Kresba police: jedna má pět výklenků a dávají se pod sebe. Míry v bodech kresby: středy výklenků, pata a výška sošky, cedulka [střed y, šířka, výška]
const POLICE = { obr: 'vitrina-police', sklo: 'vitrina-sklo', w: 1280, h: 420, x: [162, 401, 641, 879, 1118], pata: 352, v: 284, cedulka: [389, 178, 52] }, POLIC = 2;
export const NA_LISTU = POLIC * POLICE.x.length, LISTU = Math.ceil(MIST / NA_LISTU);

// zlatá mise = plná klec a splněný úkol, když ho mise má; totéž počítá dokonceni.mjs, jen dráž
const jeZlata = (h, m) => !!h[m.id]?.klec && (!m.ukol || !!h[m.id].ukol);
export const ziskane = (hotovo, oblast) => { const v = []; for (let z = 1; z <= Math.min(ZON, oblast); z++) { const mise = miseZony(z); if (mise.length && mise.every((m) => jeZlata(hotovo, m)) && zonaNaSto(hotovo, z)) v.push(z); } return v; };
export const zlatych = (hotovo, zona) => { const v = miseZony(zona); return { ma: v.filter((m) => jeZlata(hotovo, m) && dokonceni(hotovo[m.id], m).cele).length, vsech: v.length }; };

// K = kreslení hry (text, radky, tlacitka) · cx, cas() · hotovo() vyhrané mise · oblast() kam hráč došel · obr(jméno) · videno(kolik), zapis(kolik) = kolik sošek už hráč ve vitríně viděl
export function vytvorPolicku({ K, cx, cas, hotovo, oblast, obr, videno, zapis, zvuk, mist = () => MIST }) {
  let stav = { t: -9, h: null }, zvetsena = null, prvni = -99; const tmave = {};
  // pečeti se počítají přes celé zóny, stačí jednou za chvíli
  const ted = () => { const h = hotovo(), o = oblast(); if (stav.h !== h || stav.o !== o || cas() - stav.t > 1 || cas() < stav.t) stav = { t: cas(), h, o, ma: ziskane(h, o), pocty: {} }; return stav; }, pocet = (z) => ted().pocty[z] ??= zlatych(hotovo(), z), jm = (z) => oblastCislo(z).jmeno;
  // procenta zón se počítají po jedné za snímek, ať se otevření Vitríny nezasekne; než jsou, zůstává na cedulce jen číslo zóny
  const procenta = {}; let kProcentum = null; const procent = (z) => { if (kProcentum !== ted()) { kProcentum = ted(); fronta = []; for (let i = 1; i <= Math.min(mist(), oblast()); i++) fronta.push(i); } return procenta[z]; }; let fronta = []; const dopocti = () => { const z = fronta.shift(); if (z) procenta[z] = postupZony(hotovo(), z).procento; };
  const ukazane = () => ted().ma.filter((z) => z <= mist());
  const druh = (z) => ted().ma.includes(z) ? 'zlata' : z <= oblast() ? 'obrys' : 'podstavec', nova = () => ukazane().length > videno();
  // tmavý obrys sošky, kterou hráč ještě nemá
  function obrys(n) { const o = obr(n); if (!o) return null; return tmave[n] ??= (() => { const c = document.createElement('canvas'); c.width = 300; c.height = 420; const q = c.getContext('2d'); q.drawImage(o, 0, 0, 300, 420); q.globalCompositeOperation = 'source-atop'; const l = q.createLinearGradient(0, 0, 300, 420); l.addColorStop(0, '#666f99'); l.addColorStop(.5, '#3d4569'); l.addColorStop(1, '#282d48'); q.fillStyle = l; q.fillRect(0, 0, 300, 420); return c; })(); }
  // náhradní pohár pro zónu, která kresbu ještě nemá; x a y = střed paty
  function pohar(v, zlaty) { const P = (f, b) => { cx.fillStyle = b; cx.beginPath(); f(); cx.fill(); }, b = zlaty ? '#f2b632' : '#46527c', k = zlaty ? '#6b625f' : '#2b3558'; P(() => { cx.rect(-v * .3, -v * .12, v * .6, v * .12); cx.rect(-v * .22, -v * .27, v * .44, v * .15); }, k); P(() => { cx.moveTo(-v * .24, -v * .96); cx.lineTo(v * .24, -v * .96); cx.bezierCurveTo(v * .24, -v * .6, v * .1, -v * .56, v * .05, -v * .5); cx.lineTo(v * .16, -v * .27); cx.lineTo(-v * .16, -v * .27); cx.lineTo(-v * .05, -v * .5); cx.bezierCurveTo(-v * .1, -v * .56, -v * .24, -v * .6, -v * .24, -v * .96); }, b); }
  function zare(x, y, r, a) { const g = cx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,205,90,${a})`); g.addColorStop(1, 'rgba(255,205,90,0)'); cx.save(); cx.globalCompositeOperation = 'lighter'; cx.fillStyle = g; cx.fillRect(x - r, y - r, 2 * r, 2 * r); cx.restore(); }
  // soška zóny z, x = střed, y = pata, v = výška
  function soska(z, x, y, v) { const d = druh(z), n = d === 'podstavec' ? PODSTAVEC : KRESBY[z]; if (d === 'zlata') zare(x, y - v * .6, v * .8, .34 + .08 * Math.sin(cas() * 2 + z)); cx.save(); const o = !n ? null : d === 'obrys' ? obrys(n) : obr(n); if (d === 'podstavec') cx.globalAlpha *= .5; if (o) cx.drawImage(o, x - v * POMER / 2, y - v, v * POMER, v); else if (d !== 'podstavec') { cx.translate(x, y); pohar(v, d === 'zlata'); } cx.restore(); }
  // náhrada, dokud se kresba police nenačte
  function police(x, y, w, h) { const o = obr(POLICE.obr); if (o) return cx.drawImage(o, x, y, w, h); cx.save(); cx.fillStyle = '#2a1a12'; cx.strokeStyle = '#7a4a24'; cx.lineWidth = 4; cx.beginPath(); cx.roundRect(x, y, w, h, 8); cx.fill(); cx.stroke(); cx.restore(); }
  // mosazná cedulka: číslo zóny a procento, při 100 % jen zlatě „100 %“; u zóny, kterou hráč neotevřel, zůstane prázdná z kresby
  function cedulka(z, x, y, w, h) { const p = procent(z), zlata = druh(z) === 'zlata'; cx.save(); const l = cx.createLinearGradient(0, y - h / 2, 0, y + h / 2); l.addColorStop(0, zlata ? '#fff0a8' : '#7a5530'); l.addColorStop(.5, zlata ? '#f4bd35' : '#5a3a1c'); l.addColorStop(1, zlata ? '#c07f12' : '#3a2310'); cx.fillStyle = l; cx.strokeStyle = zlata ? '#2a1707' : '#c99a5a'; cx.lineWidth = 2; cx.beginPath(); cx.roundRect(x - w / 2, y - h / 2, w, h, 5); cx.fill(); cx.stroke(); cx.restore(); K.text(zlata ? '100 %' : p === undefined ? `${z}` : `${z} · ${p} %`, x, y + 6.5, 18.5, { kam: 'center', tuk: 700, max: w - 8, barva: zlata ? '#2a1402' : '#ffe9b8', stin: 'transparent', mlha: 0 }); }
  function radky(slova, sir, v, X, Y, krok, o) { K.radky(slova, sir, v).forEach((r, i) => K.text(r, X, Y + i * krok, v, o)); return Y + K.radky(slova, sir, v).length * krok; }

  // jeden list v obdélníku x, y, w, h: police pod sebou, co největší, uprostřed
  function kresliList(list, x, y, w, h, klik) { const k = Math.min(w / POLICE.w, h / POLIC / POLICE.h), W = POLICE.w * k, H = POLICE.h * k, x0 = x + (w - W) / 2, y0 = y + (h - POLIC * H) / 2; dopocti();
    for (let r = 0; r < POLIC; r++) { const Y = y0 + r * H, prvni = list * NA_LISTU + r * POLICE.x.length + 1; if (prvni > MIST) break; police(x0, Y, W, H);
      const mista = POLICE.x.map((q, i) => [prvni + i, x0 + q * k]).filter(([z]) => z <= MIST); for (const [z, X] of mista) { cx.save(); cx.translate(X, Y + (POLICE.pata - 1) * k); cx.scale(92 * k, 13 * k); const l = cx.createRadialGradient(0, 0, 0, 0, 0, 1); l.addColorStop(0, 'rgba(10,4,2,.7)'); l.addColorStop(1, 'rgba(10,4,2,0)'); cx.fillStyle = l; cx.fillRect(-1, -1, 2, 2); cx.restore(); soska(z, X, Y + POLICE.pata * k, POLICE.v * k); }
      const s = obr(POLICE.sklo); if (s) cx.drawImage(s, x0, Y, W, H);
      const [cy, cw, ch] = POLICE.cedulka; for (const [z, X] of mista) { if (druh(z) === 'podstavec') continue; cedulka(z, X, Y + cy * k, cw * k, ch * k); if (klik) { const sir = 236 * k; K.tlacitka().push({ x: X - sir / 2, y: Y + 6 * k, w: sir, h: H - 12 * k, f: () => { zvetsena = z; zvuk?.('dvere'); } }); } } } }
  // zvětšená soška s větou; ťuknutí kamkoli ji zase zmenší
  function kresliZvetsenou(x, y, w, h, klik) { const z = zvetsena, d = druh(z), S = VE.sosky[z], co = { Oblast: jm(z), ...pocet(z) }, p = d === 'zlata' ? 100 : procent(z), v = Math.min(h - 24, 360), sx = x + v * POMER / 2 + 6; soska(z, sx, y + (h + v) / 2, v); const tx = x + v * POMER + 26, tw = w - v * POMER - 30; let Y = y + h * .3;
    Y = radky(d === 'zlata' && S ? S.jmeno : co.Oblast, tw, 30, tx, Y, 36, { tuk: 700, barva: d === 'zlata' ? '#ffdf8e' : '#dfe7ec' }) - 2; if (d === 'zlata') { Y = radky(dopln(VE.sosky.za, co), tw, 19, tx, Y, 25, { barva: '#7fdcd5' }) + 12; if (S) radky(S.veta, tw, 21, tx, Y, 29, { barva: '#dfe7ec' }); } else { if (p !== undefined) { K.text(`${p} %`, tx, Y + 14, 34, { tuk: 700, barva: '#e0ab63' }); K.text('věcí, rudy a úkolů', tx, Y + 38, 17, { max: tw, barva: '#9fb0be' }); Y += 66; } /* procento sčítá věci, rudu i úkoly, proto není stejné jako podíl zlatých misí */ radky(dopln(VE.sosky.prazdne, co).replace(' ze ', ' ze\u00a0'), tw, 21, tx, Y + 8, 29, { barva: '#dfe7ec' }); }
    if (klik) K.tlacitka().push({ x, y, w, h, f: () => { zvetsena = null; } }); }
  return {
    listu: LISTU, nova, druh, soska, cedulka, dopocti, kresliZvetsenou, zvetsi: (z) => { zvetsena = z; zvuk?.('dvere'); }, ma: () => ted().ma, ukazane, zvetsena: () => zvetsena, zmensi: () => { const byla = zvetsena !== null; zvetsena = null; return byla; },
    // hráč vitrínu otevřel: vrátí list, na kterém má začít, a zapamatuje si, co už viděl
otevri: () => { const u = ukazane(), n = nova(); zvetsena = null; if (n && !videno()) prvni = cas(); if (n) zapis(u.length); const z = n ? u.at(-1) : Math.min(mist(), oblast()); return Math.floor((z - 1) / NA_LISTU); },
    vetaHostitele: () => cas() - prvni < 30 && cas() >= prvni ? VE.sosky.hostinsky : null, // jednou, při první sošce, a jen chvíli
    kresli: (list, x, y, w, h, klik) => zvetsena === null ? kresliList(list, x, y, w, h, klik) : kresliZvetsenou(x, y, w, h, klik),
  };
}
