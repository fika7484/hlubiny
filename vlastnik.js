// Komu záznam hraní patří: kód hráče a v každém profilu číslo hry. Jediná pravda je klíč KDO v localStorage, společný všem oknům. Odeslat, opakovat, uložit do souboru i zapsat do fronty jde jen řádek, u kterého sedí kód, profil i číslo hry.
// Klíč má kolem sta znaků a při nedostatku místa jde pryč jako úplně poslední (zaznam.mjs, uvolni). Když zmizí i on, vznikne nový kód a staré řádky už nikomu neodpovídají: radši přijít o záznam než poslat cizí. Kopie v databázi schválně není, po nepovedeném zápisu by v ní zůstal smazaný hráč.
// { kod, prezdivky: { n }, hry: { n: číslo }, drive: { n: [dřívější čísla téhož hráče, profil nikdo nesmazal] }, pryc: [čísla smazaných her], cisti: [profily, kde se po smazání ještě neuklidilo] }
export const KDO = 'hlubiny-hrani-kdo'; const kopie = (x) => JSON.parse(JSON.stringify(x)), objekt = (x) => x && typeof x === 'object' && !Array.isArray(x) ? x : {}, pole = (x) => Array.isArray(x) ? x : [];
// profily = čísla her z dřívější verze, která je měla ve stavu záznamu; pryc = tamtéž čísla smazaných her
export function vytvorVlastnika({ cti, pis, smazKlic, nahodny }, { profily = {}, pryc = [] } = {}) {
  let naDisku = false, pusteny = false; const disk = () => { const d = cti(KDO, null); return d?.kod ? { kod: d.kod, prezdivky: objekt(d.prezdivky ?? (d.prezdivka ? { 1: String(d.prezdivka) } : {})), hry: objekt(d.hry), drive: objekt(d.drive), pryc: pole(d.pryc), cisti: pole(d.cisti) } : null; }, napis = (k) => { const ok = pis(KDO, k) !== false; naDisku ||= ok; return ok; }, nova = () => ({ kod: nahodny(), prezdivky: {}, hry: {}, drive: {}, pryc: [], cisti: [] });
  let ja = disk(); naDisku = !!ja; if (!ja) napis(ja = nova()); else if (!cti(KDO, {}).hry) { for (const [n, p] of Object.entries(objekt(profily))) if (p?.hra) ja.hry[n] = p.hra; ja.pryc = [...pryc]; napis(ja); }
  // změna v paměti i na disku; cizí okno, které mezitím o profil přišlo, přitom na disk svoje staré údaje nevrátí
  const zmen = (f) => { f(ja); const d = disk(); if (d?.kod === ja.kod) { f(d); napis(d); } };
  const hra = (n) => { if (!ja.hry[n]) { const d = disk(), id = nahodny(6); ja.hry[n] = d?.kod === ja.kod && d.hry[n] ? d.hry[n] : id; zmen((k) => { k.hry[n] ??= id; }); } return ja.hry[n]; };
  // { hrac, hra } profilu n, když v něm podle společného klíče pořád hraje tenhle hráč, jinak null. Prohlížeč, který si nic nepamatuje, má jen tohle okno a jeho paměť.
  const ted = (n) => { const h = hra(n), d = disk(); return (d ? d.kod === ja.kod && d.hry[n] === h : !naDisku) ? { hrac: ja.kod, hra: h, hry: [h, ...pole(ja.drive[n])] } : null; };
  return { kod: () => ja.kod, hra, ted, moje(r) { const v = r?.profil ? ted(r.profil) : null; return !!v && r.hrac === v.hrac && v.hry.includes(r.hra); },
    prezdivka: (n) => ja.prezdivky[n] ?? '', prejmenuj(n, s) { if (ted(n)) zmen((k) => { k.prezdivky[n] = s; }); },
    // V profilu n začíná nový hráč. Když se nové číslo nepovede zapsat, staré nesmí na disku zůstat.
    vymen(n, muj) { const id = nahodny(6), f = (k) => { if (k.hry[n]) k.pryc = [...new Set([...k.pryc, k.hry[n]])].slice(-20); k.hry[n] = id; delete k.prezdivky[n]; delete k.drive[n]; k.cisti = [...new Set([...k.cisti, n])]; }; f(ja); const d = disk(); if (d) f(d); const k = d ?? ja; if (!napis(k)) { smazKlic(KDO); naDisku = false; } if (muj) ja = kopie(k); },
    // jiné číslo hry, ale profil nikdo nesmazal (poškozený postup začal od nuly): co se zapsalo pod starým, patří pořád témuž hráči
    precisluj(n) { const id = nahodny(6); zmen((k) => { if (k.hry[n]) k.drive[n] = [...pole(k.drive[n]), k.hry[n]].slice(-5); k.hry[n] = id; }); },
    // okno si z disku načetlo jiný postup: od teď patří tomu, kdo je na disku. Když to nejde zjistit, je to někdo nový.
    prevezmi() { const d = disk(); if (d) { ja = d; naDisku = true; } else { ja = nova(); naDisku = false; } },
    // Postup hry se nevejde: klíč se pustí, a když to zápisu nepomohlo, hned se vrátí. Obojí v jednom kroku, jiné okno se mezi to nedostane.
    pust() { if (!disk()) return false; smazKlic(KDO); naDisku = false; pusteny = true; queueMicrotask(() => { pusteny = false; }); return true; }, vrat() { if (pusteny && !disk()) napis(ja); pusteny = false; },
    // úklid po smazání: pryč jde všechno, co v profilu nepatří dnešní hře, ať to má jakékoli číslo
    kUklizeni: () => ({ hry: [...ja.pryc], profily: [...ja.cisti] }), uklidit({ hry, profily }, r) { const n = r.profil ?? 1, k = disk() ?? ja; return hry.includes(r.hra) || profily.includes(n) && ![k.hry[n], ...pole(k.drive[n])].includes(r.hra); },
    uklizeno: ({ hry, profily }) => zmen((k) => { k.pryc = k.pryc.filter((x) => !hry.includes(x)); k.cisti = k.cisti.filter((x) => !profily.includes(x)); }) }; }
