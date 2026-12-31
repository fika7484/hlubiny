// Uložení postupu a jeho záloha do souboru. Bez obrazu: obrazovky zálohy jsou v zalohaobraz.mjs, co je v postupu, ví hra.mjs a stavba.mjs.
// Profil leží v paměti prohlížeče pod svým klíčem v jednom kusu i s rozehranými misemi, ve stejném tvaru jako ve verzi 0.7.3. Přečte ho proto i starší hra, když se k ní hráč vrátí.
// Obyčejný tah zapíše jen svou misi pod <klíč>-mise-<číslo>; k značí, ke kterému postupu patří. Jakmile se postup zapíše znovu, je v něm všechno a mise zvlášť už neplatí.
import { V_DESCE } from './boss.js'; import { celaSachta } from './propadni.js'; import * as J from './jadro.js'; import { KOVY, SUROVINY, VZACNE, ZAKLADNI, bezKovu, sklad } from './suroviny.js'; import { DRUHY, MODULY, NASTROJE } from './powerupy.js';
export const NEJVIC_ROZEHRANYCH = 20, klicMise = (klic, id) => `${klic}-mise-${id}`;
const objekt = (x) => x && typeof x === 'object' && !Array.isArray(x) ? x : {}, mapuj = (x, f) => Object.fromEntries(Object.entries(objekt(x)).map(([k, v]) => [k, f(v, k)]));

// ---------- jen nenulové suroviny ----------
// Surovin bude 24 a u každé mise by se zapisovaly samé nuly. Doplní se zase při čtení. Měď a železo zůstávají i s nulou: verze 0.7.3 je v rozehrané misi čeká a bez nich by počítala s prázdnem.
const VZDY = ['med', 'zelezo'], bezNul = (x) => Object.fromEntries(Object.entries(x).filter(([k, v]) => v || !KOVY.includes(k) || VZDY.includes(k))), jeSklad = new Set(KOVY.map((k) => SUROVINY[k].sklad)), poKovech = /Kovu$/;
const hra = (g, f) => mapuj(g, (v, k) => poKovech.test(k) && v && typeof v === 'object' ? f(v) : v), mise = (r, f) => r?.g && typeof r.g === 'object' ? { ...r, g: hra(r.g, f) } : r, sNulami = (x) => ({ ...bezKovu(), ...objekt(x) });
const zhusti = ({ kdy, rozehrane, ...u }) => { void kdy; void rozehrane; const m = u.mesto; return { ...u, ...(u.hotovo ? { hotovo: mapuj(u.hotovo, (h) => h?.kovy ? { ...h, kovy: bezNul(objekt(h.kovy)) } : h) } : {}), ...(m ? { mesto: { ...Object.fromEntries(Object.entries(m).filter(([k, v]) => v || !jeSklad.has(k))), ...(m.pocty ? { pocty: bezNul(objekt(m.pocty)) } : {}) } } : {}) }; };
const dopln = (u) => ({ ...u, ...(u.hotovo ? { hotovo: mapuj(u.hotovo, (h) => h?.kovy ? { ...h, kovy: sNulami(h.kovy) } : h) } : {}), ...(Object.keys(objekt(u.mesto)).length ? { mesto: { ...sklad(() => 0), ...u.mesto, ...(u.mesto.pocty ? { pocty: { ...Object.fromEntries(VZACNE.filter((k) => k !== ZAKLADNI).map((k) => [k, 0])), ...objekt(u.mesto.pocty) } } : {}) } } : {}), ...(u.rozehrane ? { rozehrane: mapuj(u.rozehrane, (r) => mise(r, sNulami)) } : {}) });
// celý postup jako jeden text, i s rozehranými misemi: takhle se odkládá stranou a takhle leží v souboru
export const celyText = (u, kdy = u.kdy) => JSON.stringify({ ...zhusti(u), ...(kdy ? { kdy } : {}), rozehrane: mapuj(u.rozehrane, (r) => mise(r, bezNul)) });

// ---------- paměť prohlížeče ----------
const seznam = (s) => Array.isArray(s?.rozehrane) ? s.rozehrane.map(String) : Object.keys(objekt(s?.rozehrane)), ctiJson = (t) => { try { return JSON.parse(t ?? 'null'); } catch { return undefined; } };
const HLAVICKA = /^\{"kdy":(\d+),"k":(\d+)/, tahK = (t, kdy) => { const h = HLAVICKA.exec(t ?? ''); return h && Number(h[2]) === kdy ? Number(h[1]) : 0; }; // čas tahu zapsaného zvlášť, 0 = k tomuhle postupu nepatří
// Složí postup zpátky do jednoho kusu. Poškozený hlavní text vyhodí chybu jako dřív, poškozená rozehraná mise se jen vynechá. null = prázdné místo.
// Zkušební verze 0.8 měla v postupu místo rozehraných misí jen jejich seznam; i ten se přečte.
export function slozPostup(cti, klic) { const s = JSON.parse(cti(klic) ?? 'null'); if (!s || typeof s !== 'object') return null; const jenSeznam = Array.isArray(s.rozehrane), ids = seznam(s); if (!ids.length) return dopln(jenSeznam ? { ...s, rozehrane: {} } : s);
  let kdy = s.kdy; const rozehrane = Object.fromEntries(ids.map((id) => { const t = cti(klicMise(klic, id)); if (!jenSeznam && !tahK(t, s.kdy)) return [id, s.rozehrane[id]]; const r = ctiJson(t); if (!r || typeof r !== 'object') return [id, jenSeznam ? null : s.rozehrane[id]]; if (r.kdy > (kdy ?? 0)) kdy = r.kdy; delete r.k; return [id, r]; }).filter(([, r]) => !jenSeznam || r)); return dopln({ ...s, ...(kdy ? { kdy } : {}), rozehrane }); }
// čas posledního uložení bez čtení celé rozehrané mise, pro seznam profilů
export const kdyUlozeno = (cti, klic, u) => Math.max(u?.kdy ?? 0, u?.posledni ? tahK(cti(klicMise(klic, u.posledni)), u.kdy) : 0);
// cti(klíč) vrátí text nebo null, pis(klíč, text) řekne, jestli se zápis opravdu povedl, smaz(klíč)
export function vytvorUloziste({ cti, pis, smaz }) { const stavy = new Map(); // klíč profilu → co jsme na disku naposledy viděli nebo zapsali: text postupu, jeho čas a obsah bez rozehraných misí, u misí text zapsaný zvlášť a objekt, ze kterého je
  const pamatuj = (klic, text) => { const u = ctiJson(text), s = { text, kdy: u?.kdy, ids: seznam(u), obsah: null, zapsane: new Map(), tahy: new Map() }; for (const id of s.ids) { const t = cti(klicMise(klic, id)); if (tahK(t, s.kdy)) s.tahy.set(id, t); } stavy.set(klic, s); return s; };
  // Přečte postup a zapamatuje si ho jako to, z čeho se hraje.
  function nacti(klic) { pamatuj(klic, cti(klic)); return slozPostup(cti, klic); }
  // Tentýž obsah s jiným časem (druhá karta postup jen znovu uložila nebo dopsala tahy) novější hra není. Porovnává se bez časů, bez nul a prázdných částí, které doplňuje až čtení.
  const jadro = (x) => Array.isArray(x) ? x.map((v) => jadro(v) ?? null) : x && typeof x === 'object' ? ((p) => p.length ? Object.fromEntries(p) : undefined)(Object.keys(x).filter((k) => k !== 'kdy').sort().map((k) => [k, jadro(x[k])]).filter(([, v]) => v !== undefined)) : x || undefined;
  function stejne(klic, s) { try { return JSON.stringify(jadro(slozPostup(cti, klic))) === JSON.stringify(jadro(slozPostup((k) => k === klic ? s.text : s.tahy.get(k.slice(klicMise(klic, '').length)) ?? null, klic))); } catch { return false; } }
  // Zapsal do profilu mezitím někdo jiný, třeba druhá karta nebo okno? Porovnává se text, ne jen čas: obyčejný tah hlavní postup nemění. Smazaná paměť ani nečitelný text novější hra nejsou, ty se zapíšou znovu.
  function jinde(klic) { const s = stavy.get(klic); if (!s) return false; const t = cti(klic); if (t === null) return false; if (t !== s.text) { if (ctiJson(t) === undefined) return false; if (!stejne(klic, s)) return true; pamatuj(klic, t); return false; } for (const id of s.ids) { const m = cti(klicMise(klic, id)); if (m !== null && m !== s.tahy.get(id) && tahK(m, s.kdy)) return true; } return false; }
  // Obyčejný tah zapíše jen svou misi. Všechno ostatní (výhra, nákup, začátek mise, tlačítko Uložit) je jeden zápis celého postupu, takže po vypnutí platí buď starý stav, nebo nový, nikdy směs.
  // Když mezitím zapsal někdo jiný, nezapíše nic a vrátí false; proč, řekne jinde().
  function uloz(klic, u, kdy) { if (jinde(klic)) return false; const s = stavy.get(klic) ?? pamatuj(klic, cti(klic)); let obsah, ceka; try { obsah = JSON.stringify({ ...zhusti(u), rozehrane: Object.keys(u.rozehrane) }); ceka = Object.entries(u.rozehrane).filter(([id, r]) => s.zapsane.get(id) !== r); const cas = (r, k) => { const { kdy: stare, k: _, ...zbytek } = mise(r, bezNul) ?? {}; return { ...k(stare), ...zbytek }; };
      if (ceka.length && s.obsah === obsah && s.text !== null && cti(klic) === s.text) { for (const [id, r] of ceka) { const text = JSON.stringify(cas(r, () => ({ kdy, k: s.kdy }))); if (!pis(klicMise(klic, id), text)) return false; s.tahy.set(id, text); s.zapsane.set(id, r); if (r) r.kdy = kdy; } return true; }
      const nove = new Set(ceka.map(([id]) => id)), text = JSON.stringify({ kdy, ...zhusti(u), rozehrane: mapuj(u.rozehrane, (r, id) => cas(r, (stare) => stare ? { kdy: stare } : nove.has(id) ? { kdy } : {})) }), stare = [...seznam(ctiJson(cti(klic))), ...s.tahy.keys()]; if (!pis(klic, text)) return false;
      for (const [, r] of ceka) if (r) r.kdy ??= kdy; /* nehraná mise si nechá svůj čas, jinak by se nepoznala nejstarší */ stavy.set(klic, { text, kdy, ids: Object.keys(u.rozehrane), obsah, zapsane: new Map(Object.entries(u.rozehrane)), tahy: new Map() }); uklid(klic, stare); return true; } catch { return false; } }
  const uklid = (klic, ids) => { for (const id of new Set(ids)) smaz(klicMise(klic, id)); };
  // leží některé tahy jen zvlášť? Při odchodu ze hry se dopíšou do postupu, aby je viděla i starší verze hry
  const maTahy = (klic) => !!stavy.get(klic)?.tahy.size;
  // Vymění celý profil jedním zápisem, takže platí buď starý, nebo nový, nikdy půl a půl. text je postup v jednom kusu, nebo 'null'.
  function prepis(klic, text) { const stare = seznam(ctiJson(cti(klic))); if (!pis(klic, text)) return false; uklid(klic, stare); pamatuj(klic, text); return true; }
  // celý profil v jednom kusu, jak leží na disku; poškozený text tak, jak je
  function celek(klic) { const t = cti(klic), u = ctiJson(t); return Array.isArray(u?.rozehrane) || seznam(u).some((id) => tahK(cti(klicMise(klic, id)), u.kdy)) ? celyText(slozPostup(cti, klic)) : t; }
  return { nacti, jinde, uloz, maTahy, prepis, celek }; }
// která rozehraná mise čeká nejdéle; mise z doby, kdy se čas nezapisoval, jsou nejstarší
export const nejstarsi = (rozehrane, krome = null) => Object.entries(rozehrane).filter(([id]) => id !== krome).sort(([, a], [, b]) => (a?.kdy ?? 0) - (b?.kdy ?? 0))[0]?.[0] ?? null;

// ---------- je rozehraná mise v pořádku? ----------
// Uložená i nahraná mise projde stejnou kontrolou. Co neprojde, začne se znovu, postup zůstane.
const cele = (x, od = 0, po = 1e9) => Number.isInteger(x) && x >= od && x <= po, cisla = (x) => Object.values(objekt(x)).every((v) => typeof v === 'number' ? Number.isFinite(v) : typeof v === 'boolean'), jmena = (x, ze) => Array.isArray(x) && x.every((n) => ze.includes(n));
const druh = (x) => x === null ? 'nic' : Array.isArray(x) ? 'pole' : typeof x, stejnyTvar = (g, vzor) => Object.entries(vzor).every(([k, v]) => v === null || k === 'zaznam' || g[k] === undefined || (druh(g[k]) === druh(v) && (typeof v !== 'number' || Number.isFinite(g[k])))); // co v uložené misi chybí, doplní hra sama
const vzory = new WeakMap(); // nová partie každé mise, podle které se tvar porovnává
export function celaHra(g, m) { if (m?.boss?.propadni) return celaSachta(g, m.boss.propadni); /* šachta není deska 9 × 9 */ if (g?.b?.length !== 81 || !['veci', 'tramy', 'fronta', 'kusy', 'moduly', 'umi'].every((k) => Array.isArray(g[k])) || !['stat', 'naradi', 'stroj', 'znam'].every((k) => g[k] && typeof g[k] === 'object')) return false;
  try { if (!(g.stav === 'hraje' || (g.stav === 'vyhra' && g.miri && !g.vysledek)) /* vyhráno, jen hráč ještě neukázal, kde má začít odstřel */ || !cele(g.tahy, 0, 999) || !cele(g.barev, 3, 5) || !['ruda', 'vyrubano', 'rudaCelkem', 'dalsiId'].every((k) => cele(g[k])) || !cisla(g.stroj) || !cisla(g.naradi) || !jmena(g.kusy, NASTROJE) || !jmena(g.moduly, MODULY) || !objekt(g.znam).naradi || !g.znam.stroj || !Array.isArray(g.stat.poradi) || g.boss?.klic !== m.boss?.klic) return false;
    if (!vzory.has(m)) vzory.set(m, J.zacni({ ...m, nejmenTahu: 0 }, { seed: 1 })); const vzor = vzory.get(m); if (!stejnyTvar(g, m.dvojce && g.dvojce === null ? { ...vzor, dvojce: null } /* poslední sklo už prasklo */ : vzor) || !stejnyTvar(g.stat, vzor.stat) || (g.boss && !stejnyTvar(g.boss, vzor.boss))) return false;
    if (g.verze === 2 && (![...g.hlasky ?? [], ...g.tramy, ...g.fronta].every((x) => x && typeof x === 'object') || (g.cile ?? []).length !== (m.cile ?? []).length || !(g.cile ?? []).every((c, i) => c?.typ === m.cile[i].typ && cele(c.ma) && cele(c.n)) || !(g.vyrobek === null || typeof g.vyrobek?.druh === 'string'))) return false;
    if (g.veci.length !== m.veci.length || !g.veci.every((v, i) => typeof v?.typ === 'string' && v.i === i && cele(v.x, 0, 8) && cele(v.y, 0, 8) && v.w === m.veci[i].w && v.h === m.veci[i].h)) return false; g.veci.forEach((v, i) => { const { typ, jmeno } = m.veci[i]; v.typ = typ; if (jmeno) v.jmeno = jmeno; }); // typ i jméno věci jsou jen obrázek a nápis (J01): když ho nová verze vymění (hodiny → tlakoměr), rozehraná mise pokračuje s novým
    if (!Array.isArray(g.b) || !g.b.every((x) => x === null || (typeof x === 'object' && typeof x.k === 'string' && (x.k === 'v' || x.k === 't' || cele(x.id) || (x.k === 'b' && !!g.boss && V_DESCE.includes(x.co) && cele(x.n, 0, 80))) && (x.k !== 'g' || cele(x.c, 0, 4) || (x.duha === true && x.c === -2)) && (x.k !== 'p' || DRUHY.includes(x.t)) && (x.k !== 'v' || cele(x.i, 0, g.veci.length - 1)) && (x.k !== 's' || (cele(x.t, 1, 9) && cele(x.max, 1, 9) && cele(x.ruda ?? 0) && (!x.ruda || !x.kov || KOVY.includes(x.kov))))))) return false;
    const k = J.klon(structuredClone(g)); k.slepy = true; J.volneVeci(k); const t = J.tahyNaDesce(k)[0]; if (t) J.prohod(k, ...t); return true; } catch { return false; } } // jeden tah nanečisto na kopii

// ---------- soubor ----------
// Jeden řádek textu: značka, tvar souboru, verze hry, čas, kontrolní součet a postup. Jen znaky, které přežijí zprávu i e-mail.
const ZNACKA = 'HLUBINY-ZALOHA', TVAR = 1;
export const NEJVETSI = 6e6;
export function soucet(s) { let c = -1; for (let i = 0; i < s.length; i++) { c ^= s.charCodeAt(i) & 255; for (let k = 0; k < 8; k++) c = c >>> 1 ^ (c & 1 ? 0xedb88320 : 0); } return ((c ^ -1) >>> 0).toString(16).padStart(8, '0'); } // CRC-32
const naText = (s) => { const b = new TextEncoder().encode(s); let r = ''; for (let i = 0; i < b.length; i += 8192) r += String.fromCharCode(...b.subarray(i, i + 8192)); return btoa(r); }, zTextu = (s) => new TextDecoder().decode(Uint8Array.from(atob(s), (z) => z.charCodeAt(0)));
export const jeNovejsi = (a, b) => { const [x, y] = [a, b].map((v) => String(v).split('.').map(Number)); for (let i = 0; i < 3; i++) if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) > (y[i] ?? 0); return false; };
export function zabal(postup, verzeHry, kdy) { const t = naText(postup); return `${ZNACKA} ${TVAR} ${verzeHry} ${kdy} ${soucet(`${TVAR} ${verzeHry} ${kdy} ${t}`)} ${t}`; }
// { postup, kdy } nebo { chyba }: 'cizi' = není to záloha Hlubin, 'poskozeny', 'novejsi' = z novější verze hry (verze říká ze které), 'velky'. Nic nemění a nic si nepamatuje.
export function rozbal(text, verzeHry, verzePostupu = Infinity) { const s = String(text ?? ''); if (s.length > NEJVETSI) return { chyba: 'velky' }; const q = s.replace(/^\uFEFF/, '').trim(); if (!q.startsWith(ZNACKA)) return { chyba: 'cizi' };
  if (Number(q.slice(ZNACKA.length).match(/^\s+(\d+)\s/)?.[1]) > TVAR) return { chyba: 'novejsi' }; const m = /^\S+\s+(\d+)\s+(\d+(?:\.\d+)*)\s+(\d+)\s+([0-9a-f]{8})\s+([A-Za-z0-9+/=\s]+)$/.exec(q), t = m?.[5].replace(/\s/g, ''); if (!m || soucet(`${m[1]} ${m[2]} ${m[3]} ${t}`) !== m[4]) return { chyba: 'poskozeny' };
  if (jeNovejsi(m[2], verzeHry)) return { chyba: 'novejsi', verze: m[2] }; try { const postup = JSON.parse(zTextu(t), (k, v) => k === '__proto__' ? undefined : v); if (!postup || typeof postup !== 'object' || Array.isArray(postup)) return { chyba: 'poskozeny' }; if (postup.verze > verzePostupu) return { chyba: 'novejsi', verze: m[2] }; return { postup: dopln(postup), kdy: Number(m[3]) }; } catch { return { chyba: 'poskozeny' }; } }

// ---------- jak soubor dostat ven a dovnitř ----------
// Android má vlastní obal (globalThis.HlubinyObal v Hlavni.java), protože jeho WebView soubory samo nestahuje ani nevybírá. Telefon s webem soubor sdílí, počítač a Windows verze ho stáhnou.
const obal = () => globalThis.HlubinyObal, slibi = {}; let pristi = 0;
const zObalu = (f) => new Promise((ok) => { const id = String(++pristi); slibi[id] = ok; f(id); });
globalThis.hlubinySoubor = (id, stav, text) => { const f = slibi[id]; delete slibi[id]; f?.([stav, text]); return !!f; };
const dotykem = () => !!globalThis.matchMedia?.('(pointer: coarse)').matches;
// vrátí 'ulozeno' (ví se to jistě), 'sdileno', 'stazeno' (prohlížeč neřekne, jestli se to povedlo), 'zruseno', 'nejde'
export async function ulozSoubor(jmeno, text) { if (obal()) return (await zObalu((id) => obal().uloz(id, jmeno, text)))[0]; const typ = 'text/plain';
  if (dotykem() && globalThis.File && navigator.share && navigator.canShare) { const f = new File([text], jmeno, { type: typ }); if (navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); return 'sdileno'; } catch (e) { if (e?.name === 'AbortError') return 'zruseno'; } } }
  try { const a = document.createElement('a'), u = URL.createObjectURL(new Blob([text], { type: typ })); a.href = u; a.download = jmeno; a.style.display = 'none'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); return 'stazeno'; } catch { return 'nejde'; } }
// Předat soubor dál, třeba do pošty. Android na to má v obalu systémové sdílení, telefon s prohlížečem navigator.share; kde nejde ani jedno, soubor se uloží.
export async function sdilejSoubor(jmeno, text) { if (typeof obal()?.sdilej === 'function') { const [r] = await zObalu((id) => obal().sdilej(id, jmeno, text)); if (r === 'sdileno') return r; } return ulozSoubor(jmeno, text); }
// vrátí ['vybrano', text], ['zruseno'], ['velky'] nebo ['nejde']
export async function vyberSoubor() { if (obal()) return zObalu((id) => obal().vyber(id)); try { const i = document.createElement('input'); i.type = 'file'; i.style.display = 'none'; document.body.append(i);
    return await new Promise((ok) => { const konec = (x) => { i.remove(); ok(x); }; i.addEventListener('cancel', () => konec(['zruseno'])); i.addEventListener('change', async () => { const f = i.files?.[0]; if (!f) return konec(['zruseno']); if (f.size > NEJVETSI) return konec(['velky']); try { konec(['vybrano', await new Response(f).text()]); } catch { konec(['nejde']); } }); i.click(); }); } catch { return ['nejde']; } }
export async function kopirujText(text) { if (obal()) return (await zObalu((id) => obal().kopiruj(id, text)))[0] === 'ulozeno'; try { await navigator.clipboard.writeText(text); return true; } catch { return false; } }
// text ze schránky umí bez ptaní jen obal pro Android; jinde se vkládá do políčka na obrazovce (null)
export const vlozText = async () => obal() ? await zObalu((id) => obal().vloz(id)) : null;
