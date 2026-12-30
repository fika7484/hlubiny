// Co se kolem partií děje: nákupy, zakázky, výrobky, mise na 100 %, vynechané štoly, jak dlouho se hraje, přeskočená výuka, odmítnuté upozornění na nákup a pády hry.
// Nákup se nehlásí z místa, kde se kupuje. Po každém uložení se porovná městečko s tím, jaké bylo předtím, takže se zapíše všechno, i co do hry teprve přibude. Do hry samotné nesahá, jen čte.
import * as M from './stavba.js'; import { KOVY, kusuRudy } from './suroviny.js'; import { NA_MAPE, podleId } from './mise.js';
import { vytvorVlastnika } from './vlastnik.js';
export const STAV = 'hlubiny-hrani-stav'; const PAUZA = 5 * 60e3, ZAPIS = 15; // delší odchod než PAUZA = nové hraní · po kolika sekundách se čas hraní zapisuje
export const nahodny = (n = 10) => { const b = new Uint8Array(n); if (globalThis.crypto?.getRandomValues) crypto.getRandomValues(b); else { let h = (Date.now() ^ performance.now() * 4096) >>> 0; b.forEach((_, i) => { h = Math.imul(h ^ h >>> 15, 0x2c1b3c6d) + 0x9e3779b9 >>> 0; b[i] = h >>> 11; }); } return [...b].map((x) => '0123456789abcdefghjkmnpqrstvwxyz'[x & 31]).join(''); }; // vlastní náhoda, ta ve hře se nesmí posunout ani o krok
const kopie = (x) => JSON.parse(JSON.stringify(x ?? null)), nova = (a, b) => Object.keys(b ?? {}).filter((k) => b[k] && !a?.[k]);
const zasoba = (m) => ({ ...Object.fromEntries(KOVY.map((k) => [k, kusuRudy(m, k)]).filter(([, n]) => n)), ...(m.dily ? { dily: m.dily } : {}) }), rozdil = (a, b) => Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map((k) => [k, (a[k] ?? 0) - (b[k] ?? 0)]).filter(([, n]) => n));
const nejhloub = (hotovo) => Object.keys(hotovo).filter((id) => /^\d+$/.test(id)).sort((a, b) => b - a)[0] ?? null; // když hra poslední výhru ještě neviděla
// Mise na 100 %: plná klec a k tomu Mistrův úkol, když ho mise má.
export const naSto = (id, h) => !!h?.klec && (!!h.ukol || !podleId(id)?.ukol);
// Štoly, které hráč minul: vyhrál misi hlouběji na hlavní cestě a štolu pod dřívější misí ještě nemá.
export const minuteStoly = (hotovo, vyhrana) => /^\d+$/.test(vyhrana) ? NA_MAPE.filter((m) => m.stola && !hotovo[m.id] && parseInt(m.id) < +vyhrana && hotovo[parseInt(m.id)]).map((m) => m.id) : [];
// Pád: jen druh chyby a místa v kódu hry. Text chyby se nezapisuje, mohlo by v něm být cokoli, i adresa nebo jméno.
export function popisPadu(e) { const x = e?.reason ?? e?.error, druh = /^(\w{0,30}Error|DOMException)$/.test(x?.name ?? '') ? x.name : 'neznámá chyba', kde = [...String(x?.stack ?? '').matchAll(/([\w-]{1,40}\.(?:mjs|js|html))[^\s:)]*:(\d+):(\d+)/g)].map((m) => `${m[1]}:${m[2]}:${m[3]}`); if (!kde.length && Number.isFinite(e?.lineno)) kde.push(`${/([\w-]{1,40}\.(?:mjs|js|html))[^/\\]*$/.exec(String(e.filename ?? ''))?.[1] ?? 'hra'}:${e.lineno}:${e.colno ?? 0}`); return { druh, misto: kde.slice(0, 6) }; }
// na co má hráč zrovna dost: stavby, zakázky k vyzvednutí, výrobky a lampa
export function dostupne(m, hotovo) { const l = Array.from({ length: M.lampCelkem(hotovo) }, (_, i) => i).find((i) => !m.lampy.includes(i)), c = l === undefined ? null : M.cenaLampy(l); return [...M.jdePostavit(m, hotovo), ...M.visi(m, hotovo).filter((z) => z.dej ? !M.chybiDodat(m, z) : m.zakazky[z.id] === 'splneno').map((z) => `zakazka:${z.id}`), ...M.vyrobkyHry().filter((d) => !M.braniVyrobit(m, hotovo, d)).map((d) => `vyrobek:${d}`), ...(c && kusuRudy(m, c.kov) >= c.kusu ? ['lampa'] : [])]; }
// Co se v městečku změnilo mezi a a b. Seznam { druh, co, jmeno, … }
export function zmeny(a, b, vyhra = false) { const o = [], ruda = rozdil(zasoba(a), zasoba(b));
  const stavby = nova(a.stoji, b.stoji), hlavni = stavby.find((k) => M.kup(k)?.zdarma) ?? stavby[0]; for (const k of stavby) o.push({ druh: 'stavba', co: k, jmeno: M.JMENA[k]?.[0] ?? k, ...(k !== hlavni && M.kup(hlavni)?.zdarma ? { spolu: hlavni } : {}) }); // díl ze štoly nahradí i nižší stupně
  const zakazky = Object.keys(b.zakazky ?? {}).filter((k) => b.zakazky[k] !== a.zakazky?.[k]); for (const k of zakazky) o.push({ druh: b.zakazky[k] === 'vzato' ? 'zakazka' : 'zakazka-splnena', co: k });
  if (!stavby.length && !zakazky.some((k) => b.zakazky[k] === 'vzato')) for (const i of (b.lampy ?? []).filter((i) => !a.lampy?.includes(i))) o.push({ druh: 'lampa', co: `lampa ${i}` }); // rozsvícené stavbou nebo zakázkou nejsou nákup
  if (!vyhra) for (const [k, n] of Object.entries(b.vyrobky ?? {})) if (n > (a.vyrobky?.[k] ?? 0) && Object.values(ruda).some((x) => x > 0)) o.push({ druh: 'vyrobek', co: k, jmeno: M.VYROBKY[k]?.jmeno[0] ?? k }); // výrobek vrácený z mise nic nestojí
  if ((b.odlozene ?? []).join() !== (a.odlozene ?? []).join() && !b.vymena && a.vymena) o.push({ druh: 'zakazka-odlozena', co: b.odlozene.at(-1) });
  if (!o.length && !vyhra && Object.values(ruda).some((x) => x > 0) && Object.values(ruda).some((x) => x < 0)) o.push({ druh: 'smena', co: 'tavirna' });
  return o; }
// Dosavadní postup v kostce: hotové mise s pečetěmi, pokusy, co stojí a co leží doma
export function kostka(u) { const m = u.mesto ?? {}; return { hotovo: Object.fromEntries(Object.entries(u.hotovo ?? {}).map(([id, h]) => [id, `${h?.klec ? 'k' : ''}${h?.ukol ? 'u' : ''}`])), pokusy: kopie(u.pokusy ?? {}), stoji: Object.keys(m.stoji ?? {}).filter((k) => m.stoji[k]), lampy: m.lampy?.length ?? 0, zakazky: kopie(m.zakazky ?? {}), zasoba: zasoba(m), vyrobky: kopie(m.vyrobky ?? {}), rozehrane: Object.keys(u.rozehrane ?? {}), ...(u.rekordy ? { rekordy: kopie(u.rekordy) } : {}), vyuka: kopie(u.vyuka ?? {}), kdy: u.kdy ?? null }; }

// K jako u záznamu: { postup(), profil(), postupy(), mise(), verze() } · pridej(řádek)
export function vytvorUdalosti(K, { cti, pis, smazKlic, pridej, ted = Date.now }) {
  let S = cti(STAV, {}), ref = null, stare = null, text = '', chyb = new Set(), naposledy = 0, nezapsano = 0; S = S && typeof S === 'object' && !Array.isArray(S) ? S : {}; S.profily ??= {};
  const V = vytvorVlastnika({ cti, pis, smazKlic, nahodny }, S); delete S.pryc;
  const zapis = () => { nezapsano = 0; if (V.ted(K.profil())) pis(STAV, S); } /* okno, které o profil přišlo, stav nového hráče nepřepíše */, iso = (t = ted()) => new Date(t).toISOString(), P = (n = K.profil()) => { const hra = V.hra(n); if (S.profily[n]?.hra !== hra) S.profily[n] = { hra, muze: {}, posledni: null, her: 0, hral: 0 }; return S.profily[n]; };
  const radek = (typ, o) => { const kdy = iso(); pridej({ typ, uid: `${typ}/${V.kod()}/${nahodny()}`, kdy, profil: K.profil(), hra: P().hra, ...o }); };
  // ---------- městečko ----------
  const pecete = (u) => Object.fromEntries(Object.entries(u.hotovo).map(([k, h]) => [k, naSto(k, h) ? 2 : 1])), otiskMesta = (u) => JSON.stringify([u.mesto, u.vyuka, Object.keys(u.hotovo).length, Object.values(u.hotovo).filter((h) => h?.klec).length, Object.values(u.hotovo).filter((h) => h?.ukol).length]);
  function hlidej(u, p, co = null) { const n = ted(), d = new Set(dostupne(u.mesto, u.hotovo)); for (const k of Object.keys(p.muze)) if (!d.has(k) || k === co) delete p.muze[k]; for (const k of d) p.muze[k] ??= [n, p.her, Math.round(p.hral)]; }
  // jiný profil, nová hra nebo nahraná záloha: porovnává se od toho, co v nich leží teď
  function zaklad(u) { if (ref) V.prevezmi(); ref = u; const n = Object.keys(u.hotovo).length; let p = P(); if (n < (p.hotovo ?? 0) && !n) { V.precisluj(K.profil()); p = P(); p.videl = 1; } p.hotovo = n; if (S.hrani && S.hrani.hra !== p.hra) { zavri('jiný profil'); otevri(); } stare = kopie({ mesto: u.mesto, vyuka: u.vyuka, hotovo: pecete(u) }); p.minute ??= Object.keys(u.hotovo).flatMap((id) => minuteStoly(u.hotovo, id)); /* co minul dřív, je vidět ve stavu */ text = otiskMesta(u); hlidej(u, p); zapis(); }
  function ulozeno() { const u = K.postup(); if (!u?.mesto) return; if (u !== ref) return zaklad(u); const t = otiskMesta(u); if (t === text) return; const p = P(), vyhry = nova(stare.hotovo, u.hotovo), pred = zasoba(stare.mesto), po = zasoba(u.mesto), a = stare; if (vyhry.length) p.posledni = vyhry.at(-1);
    text = t; stare = kopie({ mesto: u.mesto, vyuka: u.vyuka, hotovo: pecete(u) }); p.hotovo = Object.keys(u.hotovo).length;
    for (const [id, n] of Object.entries(stare.hotovo)) if (n === 2 && a.hotovo[id] !== 2) radek('sto', { mise: id, poprve: !a.hotovo[id], pokus: u.pokusy?.[id] ?? null, hotovo: p.hotovo });
    for (const id of vyhry) for (const s of minuteStoly(u.hotovo, id)) if (!p.minute?.includes(s)) { (p.minute ??= []).push(s); radek('vynechal', { mise: s, poMisi: id }); }
    const co = zmeny(a.mesto, u.mesto, vyhry.length > 0), klic = (z) => z.druh === 'stavba' ? z.co : z.druh === 'lampa' ? 'lampa' : `${z.druh}:${z.co}`; let koupeno = null;
    for (const z of co) { const m = p.muze[klic(z)], placene = !z.druh.startsWith('zakazka-'); if (z.druh === 'vyrobek' || z.druh === 'lampa') koupeno = klic(z); radek('nakup', { ...z, poMisi: p.posledni ?? nejhloub(u.hotovo), hotovo: p.hotovo, ...(placene ? { pred, po, cena: rozdil(pred, po) } : {}), ...(m && placene ? { melOd: iso(m[0]), cekal: { minut: Math.round((ted() - m[0]) / 6e4), partii: p.her - m[1], hrani: Math.round((p.hral - m[2]) / 60) } } : {}) }); }
    for (const [k, n] of Object.entries(u.mesto.odmitnuto ?? {})) if (n > (a.mesto.odmitnuto?.[k] ?? 0)) radek('odmitl', { mise: K.mise()?.id ?? null, nakupy: [k], nabidka: true }); // nabídka na mapě a po prohře, nabidka.mjs
    for (const c of nova(a.vyuka, u.vyuka)) if (u.vyuka[c] === 'preskoceno') radek('preskoceno', { co: `výuka ${c}` });
    hlidej(u, p, koupeno); zapis(); }
  // ---------- jak dlouho se hraje ----------
  const radekHrani = (h) => ({ typ: 'hrani', uid: `hrani/${h.id}/${Math.round(h.sekund)}/${h.konec ?? 'trva'}`, id: h.id, kdy: h.zacatek, zacatek: h.zacatek, naposledy: h.naposledy, minut: Math.round(h.sekund / 6) / 10, partii: h.partii, profil: h.profil, hra: h.hra, verze: h.verze, ...(h.konec ? { konec: h.konec } : {}) });
  function zavri(konec) { const h = S.hrani; if (!h) return; S.hrani = null; h.konec = konec; if (h.sekund >= 1) pridej(radekHrani(h)); }
  function otevri() { S.hrani = { id: nahodny(), zacatek: iso(), naposledy: iso(), sekund: 0, partii: 0, profil: K.profil(), hra: P().hra, verze: K.verze(), stav: 'hraje' }; zapis(); }
  function odejdi() { const h = S.hrani; if (!h) return; h.stav = 'pryc'; h.naposledy = iso(); zapis(); }
  function vratSe() { const h = S.hrani; if (h && ted() - Date.parse(h.naposledy) > PAUZA) zavri('zavreno'); if (!S.hrani) return otevri(); S.hrani.stav = 'hraje'; S.hrani.naposledy = iso(); }
  // ---------- pády ----------
  function pad(e) { const x = popisPadu(e), k = JSON.stringify(x); if ((e?.target?.tagName && !e.error) || chyb.has(k) || chyb.size >= 20) return; chyb.add(k); radek('pad', { ...x, mise: K.mise()?.id ?? null, verze: K.verze() }); }
  return {
    kod: V.kod, /* na profil se neptá, jde i při startu hry */ moje: V.moje, vlastnik: (n = K.profil()) => V.ted(n), pustKlic: V.pust, vratKlic: V.vrat, kdo: () => ({ kod: V.kod(), prezdivka: V.prezdivka(K.profil()) }), prezdivka(s) { V.prejmenuj(K.profil(), String(s ?? '').trim().slice(0, 40)); } /* každý profil má svou přezdívku, v jednom zařízení hraje víc lidí */, radek, ulozeno, pad, odejdi, vratSe, zapis,
    zacni() { const h = S.hrani; if (h?.stav === 'hraje') { zavri('bez zavření'); } /* „bez zavření“: hra spadla, systém ji zabil nebo se vypnul počítač */ (K.postupy?.() ?? []).forEach((u, i) => { if (!u || S.profily[i + 1]?.videl) return; const p = P(i + 1); p.videl = 1; if (Object.keys(u.hotovo ?? {}).length || Object.keys(u.rozehrane ?? {}).length) pridej({ typ: 'stav', uid: `stav/${V.kod()}/${p.hra}/pred`, kdy: iso(), kdyz: 'před záznamem', profil: i + 1, hra: p.hra, ...kostka({ ...u, kdy: null }), ulozeno: u.kdy ?? null }); }); vratSe(); zapis(); }, // obnovená stránka nebo krátké zavření je pořád totéž hraní
    // každý snímek; skrytá stránka nekreslí, takže se počítá jen čas, kdy byla hra vidět
    snimek(t) { if (K.postup() !== ref && K.postup()?.mesto) zaklad(K.postup()); const dt = (t - naposledy) / 1000; naposledy = t; const h = S.hrani; if (!h || !(dt > 0 && dt < 2)) return; h.sekund += dt; P().hral += dt; nezapsano += dt; if (nezapsano >= ZAPIS) { h.naposledy = iso(); zapis(); } },
    partie() { P().her++; if (S.hrani) S.hrani.partii++; zapis(); },
    // Profil někdo smazal nebo nahradil: začíná v něm nový hráč. Dostane nové číslo hry a prázdnou přezdívku a staré číslo se vyřadí, takže z něj nic neodejde, ani kdyby se řádky nepodařilo smazat hned.
    novyHrac(n) { V.vymen(n, n === K.profil()); P(n).videl = 1; if (S.hrani?.profil === n) S.hrani = null; if (n === K.profil()) ref = null; if (S.hrani) zapis(); else otevri(); },
    kUklizeni: V.kUklizeni, uklidit: V.uklidit, uklizeno: V.uklizeno,
    hra: () => P().hra, cii: () => ({ profil: K.profil(), hra: P().hra }), kUlozeni: () => S.hrani && S.hrani.sekund >= 1 ? radekHrani(S.hrani) : null,
    // dosavadní postup profilu, který se posílá; ostatní profily zůstávají v zařízení
    stav: (id) => { const u = K.postup(), n = K.profil(); return u && (Object.keys(u.hotovo ?? {}).length || Object.keys(u.rozehrane ?? {}).length) ? { typ: 'stav', uid: `stav/${V.kod()}/${P(n).hra}/${id}`, kdy: iso(), kdyz: 'při odeslání', profil: n, hra: P(n).hra, ...kostka({ ...u, kdy: null }), ulozeno: u.kdy ?? null } : null; } }; }
