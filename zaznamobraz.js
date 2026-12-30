// Obrazovka POSLAT ZÁZNAM v menu, jen ve zkušebním provozu. Co se posílá a kam, ví zaznam.mjs a odeslani.mjs (K.posta); tady jsou věty, dvě políčka a tlačítka.
import { sdilejSoubor } from './zaloha.js'; import { nahodny } from './udalosti.js';
// Věty jsou z Továrny Texty. Hráč má vědět o všem, co odchází: přibude-li v záznamu něco nového, patří to i sem.
const CO = ['Pomůžeš vyladit hru. Autor hry dostane, jak se hraje v tomhle profilu: mise, pokusy, nákupy, postup, čas a každý tah, takže si partii může přehrát. I kde hra spadla.', 'K tomu přezdívka a vzkaz, když je napíšeš, typ a systém zařízení, velikost obrazovky, verze hry a náhodný kód, podle kterého se poznají další záznamy odsud. Přidají se i tvoje starší neodeslané záznamy. Bez tohohle tlačítka hra nic neposílá.'];
const MISTNI = ['Na tomhle počítači se hraní zapisuje samo a nikam ven to nejde.', 'Tady k tomu jde něco připsat.'];
const VETY = {
  bezadresy: ['', 'Odesílání zatím není zapnuté. Záznam jde uložit do souboru.'],
  bezinternetu: ['TEĎ TO NEJDE', 'Chybí internet. Záznam tu počká a nic se neztratí. Zkus to, až internet bude.'],
  nedorazilo: ['NEPOVEDLO SE', 'Záznam zůstal tady, nic se neztratilo.'],
  plno: ['TEĎ TO NEJDE', 'Dnes už se víc záznamů nevejde. Záznam tu počká, pošli ho zítra.'],
  nejde: ['NEPOVEDLO SE', 'Záznam zůstal tady, nic se neztratilo.'],
  neulozeno: ['TEĎ TO NEJDE', 'Záznam se nemá kam uložit. Ulož ho do souboru, než hru zavřeš.'], // paměť prohlížeče je plná a databáze nejde: slíbit, že počká, by nebyla pravda
};
VETY.bezzamku = VETY.neulozeno; // dvě okna se nemají jak domluvit, kdo posílá: radši soubor než totéž dvakrát
const JINDE = 'Záznam zrovna posílá jiné okno hry. Chvilku počkej.', HOTOVO = 'Soubor je hotový. Pošli ho tomu, od koho máš hru.', SOUBOR = { ulozeno: HOTOVO, sdileno: HOTOVO, stazeno: HOTOVO, zruseno: 'Nic se neuložilo.', nejde: 'Soubor uložit nejde.' };
const DALO_BY_SE = ['bezadresy', 'bezinternetu', 'nedorazilo', 'nejde', 'neulozeno', 'bezzamku']; // kdy nabídnout soubor
// sdílet soubor dovolí prohlížeč jen při skutečném ťuknutí, na iPhonu až s událostí click; hra reaguje o chvilku dřív
const poTuknuti = (f) => { let hotovo = false; const ted = () => { if (hotovo) return; hotovo = true; globalThis.removeEventListener?.('click', ted); f(); }; globalThis.addEventListener?.('click', ted); setTimeout(ted, 350); };

export function vytvorZaznamObraz(K, N) { const { posta: P } = K; let zprava = null, pole = null, vzkaz = '', cislo = nahodny(), zbyva = true, soubor = null, nabidni = false, pripravuje = 0, ci = null;
  const rekni = (text, dobra = false) => { const [nadpis, veta] = Array.isArray(text) ? text : ['', text]; zprava = veta ? { nadpis, text: veta, dobra } : null; };
  // soubor musí být připravený předem, po ťuknutí už prohlížeč na databázi nepočká
  const priprav = () => { const k = ++pripravuje; soubor = null; P.soubor(vzkaz, cislo).then((s) => { if (k === pripravuje) soubor = s; }).catch(() => {}); };
  const spocti = () => { P.zbyva?.().then((x) => { zbyva = x; }).catch(() => {}); };
  const otevri = () => { const p = P.profil?.() ?? null; if (ci !== null && ci !== p) { vzkaz = ''; cislo = nahodny(); } /* rozepsaný vzkaz patří hráči, který ho psal; po smazání profilu tu hraje někdo jiný */ ci = p; rekni(null); spocti(); nabidni = !P.mistni && !P.adresa; if (nabidni) { rekni(VETY.bezadresy); priprav(); } N.jdi('zaznam'); };
  const uschovej = () => { if (!pole) return; vzkaz = pole.vzkaz.value; P.prejmenuj(pole.jmeno.value); };
  async function posli() { if (P.bezi()) return; uschovej(); pusto(); rekni('Posílám…', true); const text = vzkaz, r = await P.posli(text, cislo); if (r.prevzato) { /* vzkaz už leží ve frontě se záznamem; další psaní bude nový vzkaz */ cislo = nahodny(); if (vzkaz === text) vzkaz = ''; if (pole && pole.vzkaz.value === text) pole.vzkaz.value = ''; } spocti();
    if (r.jak === 'ok') { nabidni = false; rekni(['DĚKUJEME!', P.mistni ? 'Vzkaz je zapsaný.' : 'Záznam dorazil.'], true); K.klik?.('spoj'); } else { rekni((P.mistni ? ['TEĎ TO NEJDE', 'Server neodpovídá. Zapíše se to při příštím spuštění.'] : ['nejde', 'plno'].includes(P.varovani?.()) ? VETY.neulozeno : VETY[r.jak]) ?? VETY.nejde); nabidni = !P.mistni && DALO_BY_SE.includes(r.jak); if (nabidni) priprav(); } }
  const uloz = () => { uschovej(); pusto(); if (!soubor) { rekni('Ještě chvilku, soubor se připravuje.'); return; } const text = soubor; poTuknuti(async () => { const r = await sdilejSoubor(P.jmenoSouboru(), text); rekni(SOUBOR[r] ?? SOUBOR.nejde, ['ulozeno', 'sdileno', 'stazeno'].includes(r)); }); };
  const pusto = () => { try { pole?.jmeno.blur(); pole?.vzkaz.blur(); } catch { /* nevadí */ } };

  // políčka jsou skutečná políčka prohlížeče položená přes plátno, jinak by se na telefonu neotevřela klávesnice
  function vyrob(druh, max, popis, hodnota) { const e = document.createElement(druh); e.maxLength = max; e.value = hodnota; e.placeholder = 'nemusíš vyplnit'; e.setAttribute('aria-label', popis); e.setAttribute('autocomplete', 'off'); e.spellcheck = false; Object.assign(e.style, { position: 'fixed', boxSizing: 'border-box', resize: 'none', margin: 0, color: '#e9eef2', background: 'rgba(18,34,54,.95)', border: '1px solid rgba(205,160,95,.7)', borderRadius: '8px', padding: '6px 12px', outline: 'none', userSelect: 'text', webkitUserSelect: 'text', touchAction: 'auto', fontFamily: 'Cabin, sans-serif', fontWeight: 600, zIndex: 5 });
    e.addEventListener('focus', () => { globalThis.hlubinyPise = true; }); e.addEventListener('blur', () => { globalThis.hlubinyPise = false; try { globalThis.scrollTo?.(0, 0); } catch { /* nevadí */ } setTimeout(() => globalThis.dispatchEvent?.(new Event('resize')), 250); }); e.addEventListener('keydown', (q) => { if (q.key !== 'Escape') q.stopPropagation(); }); e.addEventListener('change', () => { uschovej(); if (nabidni) priprav(); }); document.body.append(e); return e; }
  function policka(a, b) { try { pole ??= { jmeno: vyrob('input', 40, 'Přezdívka', P.prezdivka()), vzkaz: vyrob('textarea', 2000, 'Co tě bavilo nebo štvalo?', vzkaz) }; const r = K.plocha(), m = r.width / K.W; for (const [e, [x, y, w, h, v]] of [[pole.jmeno, a], [pole.vzkaz, b]]) Object.assign(e.style, { left: `${r.left + x * m}px`, top: `${r.top + y * m}px`, width: `${w * m}px`, height: `${h * m}px`, fontSize: `${Math.max(16, v * m)}px` }); } catch { /* bez políček jde poslat i tak */ } }
  const zavri = () => { if (!pole) return; uschovej(); pusto(); pole.jmeno.remove?.(); pole.vzkaz.remove?.(); pole = null; globalThis.hlubinyPise = false; };

  const radky = (s, x, y, w, v, barva, max = 9, tuk = 600) => { const r = K.radky(s, w, v).slice(0, max); r.forEach((q, i) => K.text(q, x + w / 2, y + i * v * 1.32, v, { kam: 'center', barva, max: w, tuk })); return r.length * v * 1.32; };
  const zpet = (x, y, w, h, v) => K.tlacitko(x, y, w, h, zprava?.dobra ? '◀  ZPĚT' : 'TEĎ NE', () => { K.klik('zpet'); N.jdi('hlavni'); }, { v }), napis = () => P.bezi() ? 'POSÍLÁM…' : P.mistni ? 'ZAPSAT VZKAZ' : zprava?.nadpis && !zprava.dobra ? 'ZKUSIT ZNOVU' : 'POSLAT', NADPIS = 'POSLAT ZÁZNAM HRANÍ';
  function stav(x, y, w, v, max) { const barva = !zprava ? '#ffdba0' : zprava.dobra ? '#8ffcf4' : '#ffb27a'; if (zprava?.nadpis) { K.text(zprava.nadpis, x + w / 2, y, v * 1.15, { kam: 'center', barva, tuk: 700, mezery: 1.4 }); y += v * 1.5; } const s = P.bezi() && P.jinde?.() ? JINDE : zprava?.text ?? (P.mistni || zbyva ? '' : 'Všechno už je odeslané.'); if (s) radky(s, x, y, w, v, barva, max); }
  const oCem = (x, y, w, v) => { const [a, b] = P.mistni ? MISTNI : CO; y += radky(a, x, y, w, v, '#e9eef2', 5) + v * .3; return y + radky(b, x, y, w, v * .88, '#a9bcc9', 4); };
  const JMENO = 'Přezdívka', VZKAZ = 'Co tě bavilo nebo štvalo?';
  function sirka() { const x = 316, w = 1040, y = 40, A = x + 36, S = w - 72, V = 92; N.hlavicka(NADPIS, x, y, w, 860); oCem(A, y + 114, S, 25); K.text(JMENO, A, y + 286, 25, { barva: '#ffd98a' }); K.text(VZKAZ, A, y + 392, 25, { barva: '#ffd98a' }); policka([A, y + 298, 460, 60, 25], [A, y + 404, S, 150, 25]); stav(A, y + 594, S, 25, 2);
    const Y = y + 860 - V - 30; if (nabidni) K.tlacitko(A + 246, Y, S - 246 - 356, V, 'ULOŽIT DO SOUBORU', uloz, { v: 24 }); zpet(A, Y, 230, V, 24); K.tlacitko(A + S - 340, Y, 340, V, napis(), posli, { v: 27 }); }
  // na výšku jsou políčka nahoře, spodní půlku obrazovky zakryje při psaní klávesnice
  function vyska() { const X = 60, w = K.W - 120, V = 118, mezi = 20; let Y = N.panelVyska(NADPIS, K.H - 40) + 46; K.text(JMENO, X, Y, 31, { barva: '#ffd98a' }); const a = [X, Y + 16, w, 80, 32]; Y += 148; K.text(VZKAZ, X, Y, 31, { barva: '#ffd98a', max: w }); policka(a, [X, Y + 16, w, 250, 32]); Y += 326; Y = oCem(X, Y, w, 32) + 40; stav(X, Y, w, 34, 3);
    Y = K.H - 20 - 24 - V; zpet(X, Y, w, V, 30); Y -= V + mezi; K.tlacitko(X, Y, w, V, napis(), posli, { v: 34 }); if (nabidni) K.tlacitko(X, Y - V - mezi, w, V, 'ULOŽIT DO SOUBORU', uloz, { v: 30 }); /* nad ním, aby se POSLAT pod prstem nehnulo */ }
  return { otevri, uklid: (kde) => { if (kde !== 'zaznam') zavri(); }, kresli: () => (K.naVysku ? vyska : sirka)() }; }
