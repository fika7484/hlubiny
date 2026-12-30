// iPhone a iPad: hra běží v prohlížeči, nebo z ikony na ploše. V Safari může systém po týdnu bez hraní smazat postup i záznam, z plochy ne. Kdo hru na ploše nemá, dostane v menu radu.
// K tomu jedna věta, jestli už je hra stažená a poběží bez internetu. Jinde než v prohlížeči (Android, Windows) se neukáže nic.
const n = globalThis.navigator, obrazovka = (m) => !!globalThis.matchMedia?.(`(display-mode: ${m})`)?.matches;
export const jeApple = () => /iPhone|iPad|iPod/.test(n?.userAgent ?? '') || (n?.platform === 'MacIntel' && n.maxTouchPoints > 1); // iPad se hlásí jako Mac
export const zPlochy = () => n?.standalone === true || obrazovka('standalone') || obrazovka('fullscreen'), chybiPlocha = () => jeApple() && !zPlochy();
// Stažení se neodhaduje. Pracovník v obalu (balicky/apple/sw.js) ukládá soubory do skladu hlubiny-<verze>-<otisk>. Hned na začátku tam zapíše, kolik jich má být, a až když je má všechny, přidá značku s jejich počtem.
// Hra značky porovná s tím, co ve skladu opravdu leží. Starší pracovník první značku nepíše, pak se neví kolik z kolika a zůstává jen věta bez pruhu.
export const ZNACKA = 'hlubiny-stazeno', CELKEM = 'hlubiny-celkem';
async function sklady(ktere) { const o = [], C = globalThis.caches, cislo = async (c, z) => { const q = await c.match(z); return q ? Number(await q.text()) : null; };
  for (const k of await C?.keys() ?? []) { if (!k.startsWith('hlubiny-')) continue; const c = await C.open(k), vse = await cislo(c, ZNACKA), celkem = await cislo(c, CELKEM); if (ktere(k, vse, celkem)) o.push({ sklad: k, vse, celkem, kolik: (await c.keys()).length - (vse !== null) - (celkem !== null) }); } return o; }
// null = nedá se říct · stav 'stahuje' · 'stoji' = kus chybí a nikdo ho nestahuje · 'hotovo' = tahle verze je celá · 'nova' = novější čeká, nastoupí po zavření
// nova = stahuje se jen další verze, dnešní se hraje dál · kolik z celkem = soubory · opusteny = rozdělaný sklad, který už server nenabízí
export async function prubehStazeni(verze, opusteny = null) { const sw = n?.serviceWorker; if (!sw) return null; const r = await sw.getRegistration?.(), nova = !!r?.active; if (r?.waiting && nova) return { stav: 'nova' };
  const [kus] = await sklady((k, vse, celkem) => vse === null && celkem > 0 && k !== opusteny); if (r?.installing) return { stav: 'stahuje', nova, ...kus }; if (kus) return { stav: 'stoji', nova, ...kus };
  // Tahle verze už stažená byla, ale prohlížeč z ní nějaký soubor ztratil: není hotová, dokud ho pracovník nedoplní. ztraty = místo nové verze stačí oprava.
  const [diravy] = (await sklady((k, vse, celkem) => k.startsWith(`hlubiny-${verze}-`) && vse > 0 && celkem > 0)).filter((s) => s.kolik < s.vse); if (diravy && sw.controller) return { stav: 'stoji', nova: false, ztraty: true, ...diravy };
  if (!r) return null; if (!sw.controller) return nova ? null : { stav: 'stahuje', nova };
  return (await sklady((k, vse) => k.startsWith(`hlubiny-${verze}-`) && vse > 0)).some((s) => s.kolik >= s.vse) ? { stav: 'hotovo' } : null; }
export const zjistiStazeni = async (verze) => (await prubehStazeni(verze))?.stav ?? null;
let stazeni = null; const bezSite = () => n?.onLine === false;
// Pokračovat znamená požádat prohlížeč o pracovníka znovu, hotové soubory ten nechá ležet. true = už zase stahuje, false = server nic nového nemá
async function pokracuj(ztraty) { const sw = n.serviceWorker; if (ztraty) { sw.controller?.postMessage?.('oprav'); return true; } const r = await sw.getRegistration(); if (r?.installing) return true; if (!r?.active) { await sw.register('sw.js'); return true; } await r.update(); return !!(r.installing || r.waiting); }
export function hlidejStazeni(verze) { try { globalThis.document?.getElementById?.('plocha')?.remove?.(); /* starší rada z obalu, překrývala by menu i políčka */ if (jeApple()) n.storage?.persist?.().catch(() => {}); /* prosba, ať systém data nemaže; v Safari ji nemusí vyslyšet */ if (!n?.serviceWorker || globalThis.isSecureContext === false) return;
  const KROK = 15000, NEJDEL = 600000; let casovac = null, bezi = false, jeste = false, pauza = KROK, priste = 0, nejvic = -1, stal = false, stahoval = false, opusteny = null, slysi = null;
  // stojí a síť je: zkusí se to hned, potom po 15 s; když pokus začne a nic nepřibude, čeká se déle, ať se nestahuje dokola totéž
  const zkus = (s) => { if (bezSite() || Date.now() < priste) return; priste = Date.now() + pauza; pokracuj(s.ztraty).then((ano) => { if (ano) pauza = Math.min(pauza * 2, NEJDEL); else opusteny = s.sklad; }, () => { pauza = KROK; }); };
  const znovu = async () => { if (bezi) { jeste = true; return; } bezi = true; clearTimeout(casovac); const s = await prubehStazeni(verze, opusteny).catch(() => null), jede = s?.stav === 'stahuje', stoji = s?.stav === 'stoji';
    if (s?.kolik > nejvic) { nejvic = s.kolik; pauza = KROK; } if (stoji) zkus(s); else if (!jede) nejvic = -1;
    // zastavené se napíše, až když stojí i při druhém pohledu nebo je telefon bez sítě; při otevření hry se jen čeká, než se pracovník rozjede
    stazeni = s && { ...s, stav: jede && bezSite() && s.celkem ? 'stoji' : stoji && !stal && !bezSite() ? 'stahuje' : s.stav }; stal = stoji; if (jede || stoji) stahoval = true; else if (s) stahoval = false;
    const r = await n.serviceWorker.getRegistration?.().catch(() => null); if (r && r !== slysi) { slysi = r; r.addEventListener?.('updatefound', hned); }
    bezi = false; casovac = setTimeout(znovu, jeste ? 50 : stahoval ? 1000 : s ? 60000 : 4000); jeste = false; casovac?.unref?.(); };
  const hned = () => { znovu(); }, zpatky = () => { priste = 0; znovu(); }; globalThis.addEventListener?.('online', zpatky); globalThis.addEventListener?.('offline', hned); globalThis.document?.addEventListener?.('visibilitychange', () => { if (globalThis.document.visibilityState === 'visible') zpatky(); }); znovu(); } catch { /* bez hlášky se hraje dál */ } }
const VAROVANI = { plno: 'Záznam hraní je plný, další hraní se nezapisuje. Pošli ho, nebo ulož do souboru.', nejde: 'Záznam hraní se nemá kam uložit. Pošli ho, než hru zavřeš.', dochazi: 'Záznamu hraní dochází místo. Pošli ho, nebo ulož do souboru.' };
// Pruh v menu: { nadpis, podil 0 až 1, procenta, pod }. Sto procent nenapíše nikdy, celou hru ohlásí až věta, podle značky.
export function pruhMenu() { const { stav, nova, kolik, celkem } = stazeni ?? {}; if (!(celkem > 0) || (stav !== 'stahuje' && stav !== 'stoji')) return null; const p = Math.max(0, Math.min(99, Math.floor(kolik / celkem * 100))), stoji = stav === 'stoji';
  return { nadpis: stoji ? nova ? 'Nová verze čeká na internet' : 'Stahování se zastavilo' : nova ? 'Stahuje se nová verze' : 'Hra se stahuje do telefonu', podil: p / 100, procenta: `${p} %`, pod: nova ? 'Hrát můžeš dál.' : stoji ? 'Bude pokračovat samo, až bude internet.' : 'Nech ji otevřenou, dokud nebude 100 %.' }; }
export const vetaMenu = (zaznam = null) => { const s = stazeni?.stav; return VAROVANI[zaznam] ?? (s === 'stahuje' && !stazeni.celkem ? stazeni.nova ? 'Stahuje se nová verze.' : 'Hra se stahuje do telefonu. Nech ji chvíli otevřenou.' : s === 'nova' ? 'Nová verze je stažená. Zavři hru a otevři ji znovu.' : chybiPlocha() ? 'Dej si hru na plochu, ať se postup neztratí.' : s === 'hotovo' ? 'Hra je celá v telefonu. Internet už nepotřebuje.' : null); };

const PROC = 'Když se tu týden nehraje, může prohlížeč smazat postup i záznam hraní. Hra na ploše si všechno nechá.';
const KROKY = ['Ťukni dole na ULOŽIT POSTUP a soubor si nech.', 'Pošli z menu záznam hraní. Do hry na ploše se nepřenese.', 'V prohlížeči ťukni na Sdílet, čtvereček se šipkou nahoru, a vyber Přidat na plochu.', 'Otevři hru z nové ikony. V menu ťukni na NAČÍST HRU, ZÁLOHA, NAHRÁT ZE SOUBORU a vyber ten soubor.', 'Hotovo. Odteď hraj jen z ikony.'];
// N = { jdi, hlavicka, panelVyska } z menu · uloz = otevře zálohu právě hraného profilu
export function vytvorPlochu(K, N, uloz) { const zpet = (x, y, w, h, v) => K.tlacitko(x, y, w, h, '◀  ZPĚT', () => { K.klik('zpet'); N.jdi('hlavni'); }, { v });
  function text(x, y, w, v) { const vyska = v * 1.32; for (const q of K.radky(PROC, w, v)) { K.text(q, x, y, v, { barva: '#ffdba0' }); y += vyska; } y += v * .7; KROKY.forEach((s, i) => { K.text(`${i + 1}.`, x, y, v, { barva: '#ffd98a', tuk: 700 }); for (const q of K.radky(s, w - v * 1.6, v)) { K.text(q, x + v * 1.6, y, v); y += vyska; } y += v * .45; }); }
  function sirka() { const x = 316, y = 40, w = 1040, V = 92; N.hlavicka('HRA NA PLOCHU', x, y, w, 860); text(x + 40, y + 128, w - 80, 28); zpet(x + 36, y + 738, 230, V, 24); K.tlacitko(x + w - 36 - 460, y + 738, 460, V, 'ULOŽIT POSTUP', uloz, { v: 27 }); }
  function vyska() { const X = 60, w = K.W - 120, V = 118; const Y = N.panelVyska('HRA NA PLOCHU', K.H - 40); text(X, Y + 56, w, 34); zpet(X, K.H - 44 - V, w, V, 30); K.tlacitko(X, K.H - 44 - 2 * V - 20, w, V, 'ULOŽIT POSTUP', uloz, { v: 34 }); }
  return () => (K.naVysku ? vyska : sirka)(); }
