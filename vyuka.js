// Výuka: bubliny, které představí jednu část hry po druhé. Každá část se přeskakuje zvlášť, přeskočení jedné nechá ostatní být.
// Kroky: nadpis, text · kde: [x, y, š, v] zvýrazněné místo nebo funkce · klik: krok čeká, až hráč opravdu ťukne do zvýrazněného místa · hraje: hráč smí hrát, krok skončí podmínkou hotovo() · uzka: bublina se na šířku vejde vedle desky
// Na výšku leží všechno jinde: vyska je klíč místa, které dodá K.mista(klic), textVyska věta, která na šířku mluví o jiné straně
export const CASTI = { mesto: 'VÝUKU MĚSTA', budova: 'VÝUKU BUDOVY', dul: 'VÝUKU DOLU', mise: 'VÝUKU MISE', odemceni: 'NÁVOD' };
export function kroky(K) { const deska = [467, 69, 724, 681]; return {
  mesto: [
    { nadpis: 'TVOJE MĚSTEČKO', text: 'Kdysi tu žilo tři sta lidí. Teď svítí jen pár oken. Postavíš ho znovu z toho, co vytáhneš z dolu.' },
    { nadpis: 'DOMY', text: 'Rozbořené domy čekají na opravu. Na každý potřebuješ plánek z mise a měď. Opravený dům ti dá nářadí do dolu.', kde: [66, 524, 730, 306], vyska: 'domy' },
    { nadpis: 'MĚĎ A DÍLY', text: 'Tady vidíš, na kolik dílů máš měď. Dvanáct kusů je jeden díl a díly platíš stavby.', kde: K.mistoMedi, vyska: 'med' },
    { nadpis: 'STROJOVNA', text: 'Tvůj bagr zatím neumí skoro nic. Ve Strojovně ho naučíš power-upy: pomocníky, kteří vzniknou spojením čtyř a víc kamenů. Ťukni na ni.', kde: K.mistoStrojovny, klik: true },
  ],
  budova: [
    { nadpis: 'UVNITŘ BUDOVY', text: 'Vlevo je ten, kdo tu pracuje. Vpravo je všechno, co pro tebe umí udělat.', textVyska: 'Nahoře je ten, kdo tu pracuje. Pod ním je všechno, co pro tebe umí udělat.', kde: K.mistoPanelu, bublina: [330, 610], spod: true },
    { nadpis: 'VYLEPŠENÍ', text: 'Bagr se vylepšuje po částech. Zamčená část ti řekne, ve které misi leží plánek. Když máš plánek i díly, rozsvítí se.', kde: K.mistoPanelu, bublina: [330, 610], spod: true },
    { nadpis: 'POWER-UPY SE ODEMYKAJÍ', text: 'Čtyři kameny v řadě umí vyrobit vrták. Bagr to ale zatím nedovede. První plánek dostaneš hned za první misi.', kde: K.mistoRadku, bublina: [330, 610] },
    { nadpis: 'JDEME DOLŮ', text: 'Zatím nemáš plánek ani měď. Vrať se do městečka a sjeď do dolu.', kde: K.mistoZpet, klik: true },
  ],
  dul: [
    { nadpis: 'MAPA DOLU', text: 'Každá jeskyně je jedna mise. Jdeš shora dolů, mapu posouváš tažením.' },
    { nadpis: 'KDE JSI', text: 'Svítící jeskyně je na řadě. Se zámkem se otevře, až projdeš ty před ní. Fialové jsou odbočky s něčím navíc.', kde: K.mistoMise },
    { nadpis: 'CO TĚ ČEKÁ', text: 'Tady stojí, co v misi hledáš, jak na to a co za ni dostaneš.', kde: [344, 798, 760, 132], vyska: 'kartaDolu' },
    { nadpis: 'DO DOLU', text: 'Ťukni a sjedeme do první mise.', kde: [1100, 822, 224, 84], vyska: 'doDolu', klik: true },
  ],
  mise: [
    { nadpis: 'DESKA', text: 'Potáhni kámen na sousední pole, aby vznikla řada tří stejných. Spojení vedle skály ji rozdrtí.', kde: deska, vyska: 'deska', ukazka: 'sebrani' },
    { nadpis: 'CO HLEDÁŠ', text: 'Ve skále vězí věci. Rozbij skálu nad věcí a po jejích stranách, a věc se sebere sama. Když je máš všechny, mise je hotová.', kde: [50, 550, 314, 136], vyska: 'cil' },
    { nadpis: 'TAHY', text: 'Máš jen tolik tahů. Když dojdou dřív, než posbíráš všechno, o náklad přijdeš a zkusíš to znovu.', kde: [50, 277, 314, 76], vyska: 'tahy' },
    { nadpis: 'TVŮJ BAGR', text: 'Tady uvidíš power-upy, které bagr už umí, a kolik rudy jsi vyrubal.', textVyska: 'Tady uvidíš power-upy, které bagr už umí. Kolik rudy jsi vyrubal, stojí o kousek níž vpravo.', kde: [1296, 524, 356, 218], vyska: 'bagr', odstup: 146 },
    { nadpis: 'NÁŘADÍ', text: 'Na liště bude nářadí z městečka. Nestojí tah, ale na jeden tah smíš jen jeden kus.', kde: [588, 818, 498, 106], vyska: 'naradi' },
    { nadpis: 'CO JE CO', text: 'Podrž prst na čemkoli a ukáže se, co to je. Ťuknutí na panel s věcmi vypíše, co všechno v misi leží.', kde: deska, vyska: 'deska', uzka: true },
    { nadpis: 'ZKUS TO', text: 'Potáhni kámen, nebo ťukni na něj a pak na sousední. Když si nebudeš vědět rady, chvíli počkej a hra ti ukáže šipku.', kde: deska, vyska: 'deska', hraje: true, hotovo: K.udelalTah },
  ],
  odemceni: [
    { nadpis: 'MÁŠ PLÁNEK!', text: 'Za misi jsi dostal plánek na vrták. Ve Strojovně ho hned odemkneš. Ťukni na ni.', kde: K.mistoStrojovny, klik: true },
    { nadpis: 'ČÁSTI BAGRU', text: 'Vrták svítí, máš na něj plánek i díly. Ťukni na něj.', kde: K.mistoRadku, klik: true, bublina: [330, 610] },
    { nadpis: 'ODEMKNI VRTÁK', text: 'Ťukni na tlačítko. Potom ti ukážu, jak vrták složit a co umí.', kde: K.mistoTlacitka, klik: true, bublina: [330, 610] },
  ],
}; }
export function vytvorVyuku(K) { const { cx } = K, KROKY = kroky(K), hl = (t) => t * t * (3 - 2 * t); let cast = null, i = 0, od = 0;
  const stav = () => K.stavVyuky(), krok = () => cast ? KROKY[cast][i] : null, misto = (k) => K.naVysku && k?.vyska ? K.mista?.(k.vyska) ?? null : typeof k?.kde === 'function' ? k.kde() : k?.kde ?? null;
  function konec(jak) { if (!cast) return; stav()[cast] = jak; cast = null; K.uloz(); }
  function dal() { if (!cast) return; i++; od = K.cas(); if (i >= KROKY[cast].length) konec('hotovo'); }
  // spustí část, jen když ji hráč ještě neviděl ani nepřeskočil
  function zacni(c) { if (cast === c || !K.zapnuta() || stav()[c]) return false; if (cast) konec('hotovo'); cast = c; i = 0; od = K.cas(); return true; }
  // patří k obrazovce, na které hráč je; jinak se schová a počká
  function kresli() { const k = krok(); if (!k || !K.jeTady(cast)) return; if (k.hotovo?.()) return dal(); const { W, H } = K, t = K.cas() - od, a = Math.min(1, t * 4), m = misto(k), puvodni = K.tlacitka().slice();
    cx.save(); cx.globalAlpha = a * (k.hraje ? .0 : .66); cx.fillStyle = '#03060d'; cx.beginPath(); cx.rect(0, 0, W, H); if (m) cx.roundRect(m[0] - 8, m[1] - 8, m[2] + 16, m[3] + 16, 16); cx.fill('evenodd'); cx.restore();
    if (m) { cx.save(); cx.globalAlpha = a * (.65 + .35 * Math.sin(K.cas() * 4)); cx.strokeStyle = '#ffd98a'; cx.shadowColor = '#ffb545'; cx.shadowBlur = 18; cx.lineWidth = 3.5; cx.beginPath(); cx.roundRect(m[0] - 8, m[1] - 8, m[2] + 16, m[3] + 16, 16); cx.stroke(); cx.restore(); }
    if (K.naVysku) return bublinaVyska(k, m, a, puvodni);
    // bublina vedle zvýrazněného místa: vejde se vpravo, vlevo, pod ním, nebo nad ním
    const w = k.ukazka || k.hraje || k.uzka ? 430 : 500, r = K.radky(k.text, w - 56, 21), dem = k.ukazka ? 330 : 0, h = 74 + r.length * 28 + dem + 74, o = 26; let x = (W - w) / 2, y = (H - h) / 2, sm = null;
    if (m) { const st = (v, a1, b) => Math.max(a1, Math.min(b, v)); if (m[0] + m[2] + o + w < W - 10) { x = m[0] + m[2] + o; y = st(m[1] + m[3] / 2 - h / 2, 14, H - h - 14); sm = 'l'; } else if (m[0] - o - w > 10) { x = m[0] - o - w; y = st(m[1] + m[3] / 2 - h / 2, 14, H - h - 14); sm = 'p'; } else if (m[1] - o - h > 10) { y = m[1] - o - h; x = st(m[0] + m[2] / 2 - w / 2, 14, W - w - 14); sm = 'd'; } else { y = Math.min(H - h - 14, m[1] + m[3] + o); x = st(m[0] + m[2] / 2 - w / 2, 14, W - w - 14); sm = 'n'; } }
    if (k.bublina) [x, y] = k.bublina; cx.save(); cx.globalAlpha = a; cx.translate(0, (1 - hl(a)) * 16); K.panel(x, y, w, h); if (m && sm) { const cy = Math.max(y + 30, Math.min(y + h - 30, m[1] + m[3] / 2)), cxx = Math.max(x + 40, Math.min(x + w - 40, m[0] + m[2] / 2)); cx.fillStyle = '#c99556'; cx.beginPath(); if (sm === 'l') { cx.moveTo(x + 2, cy - 13); cx.lineTo(x - 20, cy); cx.lineTo(x + 2, cy + 13); } else if (sm === 'p') { cx.moveTo(x + w - 2, cy - 13); cx.lineTo(x + w + 20, cy); cx.lineTo(x + w - 2, cy + 13); } else if (sm === 'd') { cx.moveTo(cxx - 13, y + h - 2); cx.lineTo(cxx, y + h + 20); cx.lineTo(cxx + 13, y + h - 2); } else { cx.moveTo(cxx - 13, y + 2); cx.lineTo(cxx, y - 20); cx.lineTo(cxx + 13, y + 2); } cx.fill(); }
    K.text(k.nadpis, x + 28, y + 42, 23, { tuk: 700, mezery: 1.4, barva: '#ffd98a' }); r.forEach((q, n) => K.text(q, x + 28, y + 76 + n * 28, 21)); if (k.ukazka) K.ukazka(k.ukazka, x + 28, y + 72 + r.length * 28, w - 56, dem - 20, K.cas());
    const nuly = K.tlacitka(); nuly.length = 0; const n = KROKY[cast].length; for (let q = 0; q < n; q++) { cx.fillStyle = q === i ? '#5ffcf1' : 'rgba(150,175,195,.4)'; cx.beginPath(); cx.arc(x + w - 32 - (n - 1 - q) * 14, y + 35, q === i ? 5 : 3.5, 0, 7); cx.fill(); }
    const konci = i === n - 1; // poslední bublina už nemá co přeskočit, dá se jen zavřít
    if (konci) K.tlacitko(x + w - 166, y + h - 62, 148, 48, 'ZAVŘÍT', () => { K.klik?.('zpet'); konec('hotovo'); }, { v: 19 }); else { K.tlacitko(x + 16, y + h - 60, 190, 44, `PŘESKOČIT ${CASTI[cast]}`, () => { K.klik?.('zpet'); konec('preskoceno'); }, { v: 13 }); if (!k.klik && !k.hraje) K.tlacitko(x + w - 146, y + h - 62, 128, 48, 'DÁL', dal, { v: 19 }); } cx.restore();
    if (k.klik && m) { const a1 = m[0] + m[2] / 2, b1 = m[1] + m[3] / 2, q = puvodni.findLast((x) => a1 >= x.x && a1 <= x.x + x.w && b1 >= x.y && b1 <= x.y + x.h); nuly.push({ x: m[0], y: m[1], w: m[2], h: m[3], f: () => { dal(); if (q) q.f(); else K.tukSveta(a1, b1); } }); } // ťuknutí kamkoli do zvýrazněného místa udělá to, co je v jeho středu
    if (k.hraje) nuly.push(...puvodni); }
  // stejně dlouhé řádky, ať poslední slovo nezůstane samo; každá věta se počítá jen jednou
  const zlomene = new Map(); function rovne(s, w) { const k = `${w}|${s}`; if (zlomene.has(k)) return zlomene.get(k); let r = K.radky(s, w, 27); const n = r.length; for (let q = w - 20; n > 1 && q > w * .55; q -= 20) { const d = K.radky(s, q, 27); if (d.length > n) break; r = d; } zlomene.set(k, r); return r; }
  // na výšku: přes celou šířku nad zvýrazněným místem nebo pod ním, podle toho, kde je víc místa; bez místa dole na dosah palce
  function bublinaVyska(k, m, a, puvodni) { const { W, H } = K, x = 20, w = W - 40, o = 36, KR = 18, TL = 94, nad = m ? m[1] - o - KR : 0, pod = m ? H - m[1] - m[3] - o - KR : 0, dole = pod >= nad, volno = m ? Math.max(nad, pod) : H * .6, rada = 78 + 18 + TL + 26, sirsi = rovne(k.textVyska ?? k.text, w - 72), vedle = !!k.ukazka && volno - rada - sirsi.length * 37 - 20 < 330, /* na nízkém telefonu stojí ukázka vedle textu */ r = vedle ? rovne(k.textVyska ?? k.text, w - 72 - 320) : sirsi, demV = vedle ? Math.max(190, Math.min(340, volno - rada)) : 0, dem = k.ukazka && !vedle ? Math.max(230, Math.min(470, volno - rada - r.length * 37 - 20)) + 20 : 0, h = rada + Math.max(r.length * 37, demV) + dem;
    const y = k.spod ? H - KR - h : k.odstup ? m[1] + m[3] + o + k.odstup : m ? Math.max(KR, Math.min(H - KR - h, dole ? m[1] + m[3] + o : m[1] - o - h)) : Math.round((H - h) * .8), vejde = m && !k.spod && !k.odstup && (dole ? y >= m[1] + m[3] + o - 1 : y + h <= m[1] - o + 1); cx.save(); cx.globalAlpha = a; cx.translate(0, (1 - hl(a)) * 16); K.panel(x, y, w, h);
    if (vejde) { const c = Math.max(x + 44, Math.min(x + w - 44, m[0] + m[2] / 2)), q = dole ? y + 2 : y + h - 2, s = dole ? -26 : 26; cx.fillStyle = '#c99556'; cx.beginPath(); cx.moveTo(c - 18, q); cx.lineTo(c, q + s); cx.lineTo(c + 18, q); cx.fill(); }
    const n = KROKY[cast].length, konci = i === n - 1, B = y + h - TL - 26, nuly = K.tlacitka(); K.text(k.nadpis, x + 36, y + 58, 33, { tuk: 700, mezery: 1.4, max: w - 90 - n * 24, barva: '#ffd98a' }); for (let q = 0; q < n; q++) { cx.fillStyle = q === i ? '#5ffcf1' : 'rgba(150,175,195,.45)'; cx.beginPath(); cx.arc(x + w - 44 - (n - 1 - q) * 24, y + 47, q === i ? 9 : 6, 0, 7); cx.fill(); }
    r.forEach((q, j) => K.text(q, x + 36, y + 104 + j * 37, 27)); if (vedle) K.ukazka(k.ukazka, x + w - 36 - 296, y + 72, 296, demV, K.cas()); else if (k.ukazka) K.ukazka(k.ukazka, x + 36, y + 96 + r.length * 37, w - 72, dem - 24, K.cas());
    // tlačítka hry pod bublinou nesmí platit, jinak by ťuknutí na bublinu prošlo skrz
    nuly.length = 0; if (k.hraje) nuly.push(...puvodni.filter((q) => q.x + q.w < x || q.x > x + w || q.y + q.h < y || q.y > y + h)); if (k.klik && m) { const a1 = m[0] + m[2] / 2, b1 = m[1] + m[3] / 2, q = puvodni.findLast((c) => a1 >= c.x && a1 <= c.x + c.w && b1 >= c.y && b1 <= c.y + c.h); nuly.push({ x: m[0], y: m[1], w: m[2], h: m[3], f: () => { dal(); if (q) q.f(); else K.tukSveta(a1, b1); } }); }
    if (konci) K.tlacitko(x + w - 26 - 330, B, 330, TL, 'ZAVŘÍT', () => { K.klik?.('zpet'); konec('hotovo'); }, { v: 30 }); else { K.tlacitko(x + 26, B, 440, TL, `PŘESKOČIT ${CASTI[cast]}`, () => { K.klik?.('zpet'); konec('preskoceno'); }, { v: 24 }); if (!k.hraje && (!k.klik || !m)) K.tlacitko(x + w - 26 - 330, B, 330, TL, 'DÁL', dal, { v: 30 }); } cx.restore(); }
  // když výuka blokuje, ťuknutí jinam než na její tlačítka nic nedělá
  // hráč odešel z obrazovky: část se neztratí, příště začne od začátku
  const odloz = () => { cast = null; };
  const blokuje = () => { const k = krok(); return !!k && K.jeTady(cast) && !k.hraje; };
  return { zacni, odloz, kresli, blokuje, konec, dal, cast: () => cast, krok: () => i }; }
