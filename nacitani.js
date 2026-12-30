// Načítání obrázků a zvuků. Co se nepovede, zkouší se znovu s delšími přestávkami a doplní se, jakmile to jde. Když přestane odpovídat server, nezkouší se všechno, jen jediný dotaz, a po návratu se hned dotáhne zbytek.
// Zkušební verze si na pozadí stáhne všechno předem (predem), pozdější výpadek jí pak nevadí. V sestavené hře leží všechno uvnitř, tam se jen nikdy neozve odpojeno.
export const PAUZY = [1, 2, 4, 8, 15, 30, 60], NARAZ = 64, NARAZ_POZADI = 3, STROP = 45, STROP_DOTAZU = 20, VZDAT = 3; // vteřiny a počty; po VZDAT nezdarech, když server žije, na věc spuštění hry přestane čekat, zkouší se ale dál
export const pauza = (kolikrat, nejvic = 60) => Math.min(nejvic, PAUZY[Math.min(Math.max(1, kolikrat), PAUZY.length) - 1]);
const pozdeji = (s, f) => { const t = setTimeout(f, s * 1000); t?.unref?.(); return t; }, zrus = (t) => globalThis.clearTimeout?.(t), dekoduj = async (i) => { try { await i.decode?.(); } catch { /* nakreslí se i tak */ } }; // rozbalí obrázek předem, první nakreslení pak neškubne
const stahni = async (url, co) => { const o = await fetch(url); if (!o.ok) throw new Error(`${o.status}`); return o[co](); };

// kde(jméno) = adresa obrázku, hotov(jméno, obrázek), zvuky(jméno) = ArrayBuffer nebo null, sonda() = odpovídá server?, zmena(odpojeno)
export function vytvorNacitani({ kde, hotov, zvuky = null, sonda = null, zmena = () => {} }) {
  const prace = new Map(), fronta = [[], []], jede = [0, 0], doma = new Map(); let odpojeno = false, overuje = false; // doma: co je stažené předem, adresa → blob nebo data zvuku
  function pokracuj() { while (!odpojeno) { const p = fronta[0].length ? 0 : 1; if (!fronta[p].length || jede[p] >= (p ? NARAZ_POZADI : NARAZ)) return; const x = fronta[p].shift(); if (prace.get(x.klic) !== x) continue; jede[p]++; x.stav = 'jde'; Promise.resolve().then(x.delej).then((v) => v ?? null, () => null).then((v) => { jede[p]--; dokonci(x, v); pokracuj(); }); } }
  function dokonci(x, v) { if (prace.get(x.klic) !== x) return; if (v !== null) { prace.delete(x.klic); x.povedlo(v); for (const f of x.cekaji) f(); return; } x.kolik++; x.stav = 'ceka'; if (sonda) over(); else naplanuj(x); }
  function zarad(x) { x.stav = 'fronta'; fronta[x.pozadi ? 1 : 0].push(x); }
  function naplanuj(x) { if (x.kolik >= VZDAT) for (const f of x.cekaji.splice(0)) f(); x.stav = 'pauza'; pozdeji(pauza(x.kolik), () => { if (prace.get(x.klic) === x && x.stav === 'pauza') { zarad(x); pokracuj(); } }); }
  async function dotaz() { let t; try { return !!await Promise.race([sonda(), new Promise((ok) => { t = pozdeji(STROP_DOTAZU, () => ok(false)); })]); } catch { return false; } finally { zrus(t); } }
  // Něco se nepovedlo: je pryč celý server, nebo chybí jen ta jedna věc? Odpojeno se řekne až po dvou marných dotazech, aby jeden výpadek neplašil.
  async function over() { if (overuje) return; overuje = true; for (let n = 1; !await dotaz(); n++) { if (n === 2) { odpojeno = true; zmena(true); } await new Promise((ok) => { pozdeji(pauza(n, 15), ok); }); }
    overuje = false; const zpet = odpojeno; odpojeno = false; for (const x of prace.values()) if (zpet && ['ceka', 'pauza'].includes(x.stav)) { x.kolik = 0; zarad(x); } else if (x.stav === 'ceka') naplanuj(x); if (zpet) zmena(false); pokracuj(); }
  function pridej(klic, delej, povedlo, pozadi = false) { let x = prace.get(klic); if (!x) { x = { klic, delej, povedlo, pozadi, kolik: 0, cekaji: [] }; prace.set(klic, x); zarad(x); pokracuj(); } return x; }

  // Po stropu se zkusí druhý pokus, první se ale nezahazuje: na pomalém spojení může dorazit dřív.
  const zkusObrazek = (url, rozbal, pozde) => new Promise((ok) => { let po = false; const i = new Image(), t = pozdeji(STROP, () => { po = true; ok(null); }); i.onload = async () => { zrus(t); if (rozbal) await dekoduj(i); if (po) pozde(i); else ok(i); }; i.onerror = () => { zrus(t); ok(null); }; i.src = url; });
  function obrazek(n, rozbal = true) { const x = pridej(`o:${n}`, async () => { const url = kde(n), i = await zkusObrazek(doma.get(url) ?? url, rozbal, (i) => dokonci(x, i)); if (!i) doma.delete(url); return i; }, (i) => hotov(n, i)); return x; }
  const vsechny = (jmena, rozbal = true, kus = () => {}) => Promise.all(jmena.map((n) => new Promise((ok) => { obrazek(n, rozbal).cekaji.push(() => { kus(); ok(); }); })));
  const kopie = (n) => doma.get(`zvuk:${n}`)?.slice(0) ?? null; // rozbalením se data spotřebují
  // zvuk: slib se splní, až se opravdu načte. zvukHned: jediný pokus, null = teď nejde; skladbu mezitím zastoupí jiná.
  const zvuk = (n) => !zvuky ? Promise.resolve(null) : new Promise((ok) => { pridej(`z:${n}`, async () => kopie(n) ?? await zvuky(n), (b) => { for (const f of cekajiNaZvuk.get(n) ?? []) f(b); cekajiNaZvuk.delete(n); }); cekajiNaZvuk.set(n, [...(cekajiNaZvuk.get(n) ?? []), ok]); }), cekajiNaZvuk = new Map();
  async function zvukHned(n) { let b = kopie(n); if (b || !zvuky) return b; try { b = await zvuky(n); } catch { /* jako by nebyl */ } if (!b && sonda) over(); return b ?? null; }
  // seznam: [{ zvuk: jméno, url }] nebo [{ url }] u obrázku. Drží se zabalené, rozbalené by všechny malby zabraly přes gigabajt.
  const predem = (seznam) => seznam.forEach(({ url, zvuk: z }) => pridej(`p:${url}`, () => stahni(url, z ? 'arrayBuffer' : 'blob'), (d) => { doma.set(z ? `zvuk:${z}` : url, z ? d : URL.createObjectURL(d)); }, true));
  return { obrazek, vsechny, zvuk, zvukHned, predem, zapomen: (n) => { prace.delete(`o:${n}`); }, odpojeno: () => odpojeno, zbyva: () => prace.size, doma: () => doma.size };
}
