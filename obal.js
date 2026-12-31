// Obal pro iPhone, iPad a Mac. Hra tam běží jako webová aplikace: otevře se odkaz a v nabídce Sdílet se přidá na plochu.
// Načte se před hrou. Do hry samotné nesahá, jen doplňuje, co Safari neumí nebo dělá jinak než Android a Windows.
globalThis.hostitel = {};
(() => {
  // ---------- rozmazání na plátně ----------
  // Městečko si měkké okraje domů a lamp vyrábí přes ctx.filter = 'blur(…)'. Safari to má jen za vypínačem pro vývojáře,
  // bez náhrady by okraje byly ostré. Náhrada kreslí tvar mimo plátno a na jeho místo nechá dopadnout jen jeho stín:
  // stín s shadowBlur = 2 × poloměr je stejné Gaussovo rozmazání jako blur(poloměr).
  const P = CanvasRenderingContext2D.prototype;
  const umiRozmazat = () => { try { const c = document.createElement('canvas'); c.width = c.height = 24; const q = c.getContext('2d'); q.filter = 'blur(4px)'; q.fillRect(8, 8, 8, 8); return q.getImageData(3, 12, 1, 1).data[3] > 0; } catch { return false; } };
  if (!umiRozmazat()) {
    const stav = new WeakMap(), STAVBA = ['moveTo', 'lineTo', 'closePath', 'rect', 'roundRect', 'arc', 'arcTo', 'ellipse', 'quadraticCurveTo', 'bezierCurveTo'];
    const vypni = (q) => { if (!stav.has(q)) return; stav.delete(q); for (const n of [...STAVBA, 'beginPath', 'fill', 'stroke']) delete q[n]; };
    const zapni = (q, r, text) => {
      vypni(q); const s = { r, text, cesta: new Path2D() }; stav.set(q, s);
      q.beginPath = () => { s.cesta = new Path2D(); P.beginPath.call(q); };
      for (const n of STAVBA) q[n] = (...a) => { s.cesta[n](...a); }; // cesta se jen zapisuje, posune se až při kreslení
      const kresli = (jak, styl) => (...a) => {
        const zdroj = a[0] instanceof Path2D ? a.shift() : s.cesta, T = q.getTransform(), D = q.canvas.width + q.canvas.height + 1024;
        const p = new Path2D(); p.addPath(zdroj, T.inverse().multiply(new DOMMatrix().translate(-D, 0)).multiply(T)); // o D bodů plátna vlevo, ať je posun plátna jakýkoli
        const barva = q[styl]; q.save(); q.shadowColor = typeof barva === 'string' ? barva : '#000'; q.shadowBlur = 2 * s.r; q.shadowOffsetX = D; q.shadowOffsetY = 0; q[styl] = '#000'; P[jak].call(q, p, ...a); q.restore();
      };
      q.fill = kresli('fill', 'fillStyle'); q.stroke = kresli('stroke', 'strokeStyle');
    };
    Object.defineProperty(P, 'filter', { configurable: true, get() { return stav.get(this)?.text ?? 'none'; }, set(v) { const m = /^\s*blur\(\s*([\d.]+)px\s*\)\s*$/.exec(String(v)); if (m && +m[1] > 0) zapni(this, +m[1], String(v)); else vypni(this); } });
  }

  // ---------- telefon a tablet ----------
  const iOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); // iPad se hlásí jako Mac
  const naPlose = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches;
  // stažení dvěma prsty a dlouhý stisk nemají ve hře co dělat
  for (const n of ['gesturestart', 'gesturechange', 'gestureend', 'contextmenu']) document.addEventListener(n, (e) => e.preventDefault(), { passive: false });
  // po otočení a po návratu z pozadí hlásí Safari rozměry okna opožděně: hra si je přepočítá ještě jednou
  const srovnej = () => { for (const za of [60, 350, 900]) setTimeout(() => dispatchEvent(new Event('resize')), za); };
  addEventListener('orientationchange', srovnej); addEventListener('pageshow', srovnej);
  // displej při přemýšlení nad tahem nezhasne (Android to má v obalu)
  let zamek = null; const drz = async () => { try { if (!zamek && document.visibilityState === 'visible' && navigator.wakeLock) { zamek = await navigator.wakeLock.request('screen'); zamek.addEventListener('release', () => { zamek = null; }); } } catch { /* bez zámku se hraje dál */ } };
  addEventListener('pointerup', drz, { passive: true }); document.addEventListener('visibilitychange', drz);
  // hra z plochy si řekne o trvalé úložiště, ať systém postup nesmaže kvůli místu
  if (naPlose) navigator.storage?.persist?.().catch(() => {});
  // po prvním načtení jde hra spustit i bez sítě; jen přes https, jinak to prohlížeč nedovolí
  if ('serviceWorker' in navigator && isSecureContext) addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });

  // ---------- rada, jak hru přidat na plochu ----------
  // V Safari má hra lištu s adresou a postup neotevřené stránky Safari po týdnu maže. Z plochy běží přes celou obrazovku a postup zůstává.
  // Postup z prohlížeče se do ikony nepřenese, proto rada přijde hned při prvním otevření.
  const KLIC = 'hlubiny-apple-plocha', videl = () => { try { return !!localStorage.getItem(KLIC); } catch { return true; } };
  if (iOS && !naPlose && !videl()) addEventListener('DOMContentLoaded', () => {
    const r = document.createElement('div'); r.id = 'plocha';
    r.innerHTML = '<p><b>Hraj z plochy.</b> V nabídce Sdílet zvol „Přidat na plochu“ a hru pouštěj z ikony. Co odehraješ tady v prohlížeči, se tam nepřenese.</p><button type="button">ROZUMÍM</button>';
    r.querySelector('button').addEventListener('click', () => { try { localStorage.setItem(KLIC, '1'); } catch { /* příště se ukáže znovu */ } r.remove(); });
    document.body.append(r);
  });
})();

// Web na ploše telefonu: když se hra nemá odkud načíst, pomůže jedině internet. Sestavení to přidá za obal.js, do hry samotné se nesahá (nastroje/apple.mjs). Tentýž kód má v sobě i náhradní stránka pracovníka (sw-postup.js).
// Hláška platí i uprostřed hry, když chybí obrázek mise. Jakmile je hra zase dosažitelná, otevře se sama; nejvýš třikrát, aby se při rozbitém serveru netočila dokola.
// Když server mezitím vydal jinou verzi, chybějící kus staré už neexistuje: stáhne se celá nová a hra se otevře v ní. Postup zůstává, je uložený mimo soubory hry.
(() => {
  const VETY = { chybi: 'Hře chybí kousek. Připoj se na chvíli k internetu, doplní si ho a spustí se sama.', stahuje: 'Stahuje se nová verze hry. Nech ji otevřenou, spustí se sama.', okno: 'Nová verze hry je stažená. Zavři hru ve všech oknech a otevři ji znovu.' }, KLIC = 'hlubiny-apple-znovu', sw = globalThis.navigator?.serviceWorker;
  let stav = 'chybi', jina = false, psala = 0, dotek = 0, bezi = false, priste = 0; const rekni = (s) => { stav = s; const e = globalThis.nenacteno && document.getElementById('nahravam'); if (e) e.textContent = VETY[s]; };
  Object.defineProperty(globalThis, 'hraSeOdpojila', { configurable: true, get: () => () => { psala = Date.now(); return VETY[stav]; }, set() { /* úvodní stránka si sem dává větu pro Android a Windows */ } });
  const kolik = () => { try { return Number(sessionStorage.getItem(KLIC)) || 0; } catch { return 3; } }, zapis = (n) => { try { n ? sessionStorage.setItem(KLIC, n) : sessionStorage.removeItem(KLIC); } catch { /* bez počítadla se nezkouší */ } };
  // uvázla = nenačetla se vůbec, nebo jí chybí obrázek, který už server nemá, hláška je na obrazovce a nikdo zrovna nehraje
  const uvazla = () => globalThis.nenacteno || (jina && Date.now() - psala < 3000 && Date.now() - dotek > 4000);
  const zkus = async () => { if (bezi || !uvazla()) return; bezi = true; try {
    const r = await sw?.getRegistration?.(), ceka = () => r?.active && (r.waiting || r.installing);
    if (!ceka()) { if (Date.now() < priste) { bezi = false; return; } if (kolik() >= 3) priste = Date.now() + 60000; if (!(await fetch(`sw.js?over=${Date.now()}`, { cache: 'no-store' })).ok) throw new Error('server neodpovídá'); if (r?.active) await r.update(); }
    if (ceka()) { if (r.waiting) r.waiting.postMessage('nastup'); /* o otevření se postará controllerchange */ else rekni('stahuje'); }
    else if (globalThis.nenacteno && kolik() < 3) { zapis(kolik() + 1); location.reload(); return; }
  } catch { rekni('chybi'); /* pořád bez internetu */ } bezi = false; };
  // nová verze převzala otevřenou stránku: musí se hned otevřít celá znovu, aby v ní nezbylo nic ze staré
  let rizena = !!sw?.controller; sw?.addEventListener?.('controllerchange', () => { if (rizena) location.reload(); rizena = true; });
  sw?.addEventListener?.('message', (e) => { if (e.data === 'jine-okno') rekni('okno'); if (e.data === 'neuplna') rekni('stahuje'); if (e.data === 'jina-verze') { jina = globalThis.hraChybiKus = true; /* mise, která na obrázek čeká, to hned napíše (hra.mjs, kresliCekani) */ zkus(); } });
  addEventListener('pointerdown', () => { dotek = Date.now(); }, true);
  addEventListener('online', zkus); document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') zkus(); }); setInterval(zkus, 5000);
  addEventListener('load', () => { setTimeout(() => { if (!globalThis.nenacteno) zapis(0); }, 3000); });
})();
