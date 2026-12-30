// Fronta záznamu hraní: řádky čekají tady, dokud nepřijde potvrzení, že dorazily. Každý má uid a podruhé se nezaloží.
// Řádek se hned zapíše vedle postupu do localStorage, aby ho nezničilo zavření hry, a odtud se přestěhuje do IndexedDB. Ta má vlastní místo, takže záznam neubírá místo uloženému postupu.
// Bez IndexedDB (same = true, nebo ji prohlížeč nedovolí) zůstává všechno v localStorage nejvýš do NEJVIC znaků. Co se nevejde, se nezapíše a hra to řekne (varovani); už zapsané řádky se nikdy neosekávají ani nemažou.
export const FRONTA = 'hlubiny-hrani-ceka', NEJVIC = 1e6, DOCHAZI = .7; const DB = 'hlubiny-hrani', SKLAD = 'radky';
export function vytvorFrontu({ cti, pis, smazKlic, same = false, lhuta = 12e3 }) { // lhuta: jak dlouho smí databáze mlčet
  let vPameti = null, vDb = 0, db = null, bezDb = same, stehuje = null, pocet = null, plno = false, delka = null, vazne = false; // vazne: databáze je, ale zápis do ní selhal (plný disk), počítá se jako žádná
  const jenTady = () => bezDb || vazne; // vPameti: seznam, když se do localStorage nevejde
  const predsin = () => vPameti ?? cti(FRONTA, []), zapis = (f) => { pocet = delka = null; if (vPameti) { vPameti = f; return; } if (!f.length) smazKlic(FRONTA); if ((f.length || cti(FRONTA, []).length) && !pis(FRONTA, f)) vPameti = f; };
  const cekej = (q) => new Promise((ok, ne) => { q.onsuccess = () => ok(q.result); q.onerror = () => ne(q.error); });
  const otevri = () => db ??= new Promise((ok) => { let q; const nejde = () => { bezDb = true; ok(null); }; try { if (same || !globalThis.indexedDB) return nejde(); q = indexedDB.open(DB, 1); } catch { return nejde(); } const hodiny = setTimeout(nejde, 8000); q.onupgradeneeded = () => q.result.createObjectStore(SKLAD, { keyPath: 'uid' }); q.onerror = nejde; q.onblocked = nejde; q.onsuccess = () => { globalThis.clearTimeout?.(hodiny); bezDb = false; q.result.onversionchange = () => { q.result.close(); db = null; }; q.result.onclose = () => { db = null; }; ok(q.result); }; });
  // celá změna najednou: buď se zapíše všechno, nebo nic
  // iPhone po návratu z pozadí někdy databázi odpojí, proto se jednou otevře znovu
  const prace = async (jak, f) => { try { return await jednou(jak, f); } catch (e) { db = null; if (e?.vyprselo) throw e; return jednou(jak, f); } };
  // když databáze mlčí, práce se přeruší: řádky zůstanou, kde jsou, a příště se otevře znovu
  async function jednou(jak, f) { const d = await otevri(); if (!d) return null; let hodiny; const t = d.transaction(SKLAD, jak), konec = new Promise((ok, ne) => { t.oncomplete = () => ok(true); t.onerror = t.onabort = () => ne(t.error ?? new Error('zápis se nepovedl')); }), v = f(t.objectStore(SKLAD)), prace = async () => { const r = typeof v?.then === 'function' ? await v : v ? await cekej(v) : true; await konec; return r; }; konec.catch(() => {}); try { return await Promise.race([prace(), new Promise((_, ne) => { hodiny = setTimeout(() => { ne(Object.assign(new Error('databáze neodpovídá'), { vyprselo: true })); try { t.abort(); } catch { /* už skončila */ } }, lhuta); })]); } finally { clearTimeout(hodiny); } }
  const spocti = async () => { try { vDb = await prace('readonly', (s) => s.count()) ?? 0; pocet = null; } catch { /* zůstane poslední známý počet */ } };
  // z předsíně do databáze; co mezitím přibylo, zůstane na příště. Když předsíň držela paměť, smyčka na konci uklidí i starou kopii vedle postupu.
  function prestehuj() { return stehuje ??= (async () => { try { for (let f = predsin(); f.length; f = predsin()) { if (!await prace('readwrite', (s) => { for (const r of f) s.put(r); })) break; vazne = plno = false; const hotove = new Set(f.map((r) => r.uid)); zapis(predsin().filter((r) => !hotove.has(r.uid))); if (!predsin().length) vPameti = null; } await spocti(); } catch (e) { vazne = true; console.warn('záznam hraní počká v paměti prohlížeče:', e); } finally { stehuje = null; } })(); }
  // projde databázi po jednom řádku, ať se dlouhý záznam nenačítá celý najednou; f vrátí false, když už nic nechce
  const projdiDb = (f) => prace('readonly', (s) => new Promise((ok, ne) => { const q = s.openCursor(); q.onerror = () => ne(q.error); q.onsuccess = () => { const c = q.result; if (!c || f(c.value) === false) return ok(true); c.continue(); }; }));
  // přísně: nepřečtená databáze je chyba. Jinak stačí předsíň, jen mlčící databáze je chyba vždycky, aby odesílání skončilo a šlo zkusit znovu.
  async function projdi(f, prisne = false) { await prestehuj(); const byl = new Set(); let dal = true; const g = (r) => { if (byl.has(r.uid)) return true; byl.add(r.uid); return dal = f(r) !== false; }; for (const r of predsin()) if (!g(r)) return; try { await projdiDb(g); } catch (e) { if (prisne || e?.vyprselo) throw e; } void dal; }
  const kolikZnaku = () => delka ??= JSON.stringify(predsin()).length; // ptá se na to každý snímek menu
  return {
    // false = už není kam zapsat, řádek se nezaložil
    pridej(r) { const f = predsin().filter((x) => x.uid !== r.uid); if (jenTady() && JSON.stringify(f).length + JSON.stringify(r).length + 1 > NEJVIC) { plno = true; return Promise.resolve(false); } zapis([...f, r]); return prestehuj(); },
    projdi, async vse() { const o = []; await projdi((r) => { o.push(r); }); return o; },
    // nejvýš tolik řádků, kolik se vejde do znaků; vzdy aspoň jeden
    async davka(znaku, chce = () => true) { const o = []; let n = 0; await projdi((r) => { if (!chce(r)) return true; const d = JSON.stringify(r).length + 1; if (o.length && n + d > znaku) return false; o.push(r); n += d; return true; }); return o; },
    async podle(uid) { const u = new Set(uid), o = []; await projdi((r) => { if (u.has(r.uid)) o.push(r); return o.length < u.size; }); return o; },
    predsin,
    async smaz(uid) { const u = new Set(uid), nechat = (r) => !u.has(r.uid), vedle = vPameti ? cti(FRONTA, []) : []; zapis(predsin().filter(nechat)); if (vedle.length) { const z = vedle.filter(nechat); if (!z.length) smazKlic(FRONTA); else if (z.length < vedle.length) pis(FRONTA, z); } /* když fronta žije v paměti, zůstává vedle postupu starší kopie: potvrzené řádky musí zmizet i z ní, jinak by se po novém otevření poslaly znovu */ if (vPameti && !vPameti.length) vPameti = null; plno = false; if (same) return; try { await prace('readwrite', (s) => { for (const k of u) s.delete(k); }); } finally { await spocti(); } },
    ceka: () => (pocet ??= predsin().length) + vDb, // ptá se na to každý snímek menu
    // co má hráč vědět: 'plno' nic dalšího se nezapisuje · 'nejde' záznam drží jen do zavření hry · 'dochazi' místo skoro došlo
    varovani: () => plno ? 'plno' : jenTady() && vPameti?.length ? 'nejde' : jenTady() && !same && kolikZnaku() > NEJVIC * DOCHAZI ? 'dochazi' : null,
    // když se nevejde postup hry, záznam mu uvolní místo a dál čeká jen v paměti a v databázi
    uvolni() { const f = predsin(); if (vPameti && !cti(FRONTA, []).length) return false; if (!cti(FRONTA, []).length) return false; vPameti = f; smazKlic(FRONTA); prestehuj(); return true; },
    zacni: () => prestehuj() }; }
