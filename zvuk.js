// Hudba a nahrané zvuky. Skladby a zvuky vyrábí nastroje/hudba, tady se jen přehrávají. Dokud nahrávka není načtená, hraje místo ní jednoduchý tón z hra.mjs.
// Smyčka: [taktů, úderů za minutu]. V souboru je před ní a za ní půl vteřiny navíc, aby šev nebyl slyšet v žádném prohlížeči.
import { OBLASTI } from './oblasti.js';
export const SMYCKY = { hlavni: [64, 112], mise1: [64, 104], mise2: [56, 92], mise3: [64, 120], tezka: [64, 126], mestecko: [48, 88] }, OKRAJ = .5;
export const ZNELKY = { vyhra: 6, prohra: 6 };
export const VZORKY = { spoj: 1, spoj4: 1, spoj5: 1, skala: 3, kamen: 3, dopad: 3, med: 2, vrtak: 2, vybuch: 2, megavybuch: 1, bomba: 1, dynamit: 1, let: 2, klovnuti: 1, vec: 1, uder: 2, tram: 1, dvojice: 1, nic: 1, neplatny: 1, klik: 1, zpet: 1, prohoz: 2, tahNavic: 1, blesk: 2, krumpac: 2, sonar: 1, stroj: 1, bagr: 1, bagrVrta: 1, lampa: 1, stavba: 1, vytah: 1, lano: 1, mince: 1, maloTahu: 1, pecet: 1, odpocet: 2, zamichani: 1, odemceno: 1, bublina: 1, dvere: 1, kaskada: 1, vznikVrtak: 1, vznikKanarek: 1, vznikNaloz: 1, vznikSonar: 1, klepani: 2 };
const HLAS = { spoj: .5, spoj4: .55, spoj5: .6, skala: .4, kamen: .5, dopad: .22, med: .4, vrtak: .5, vybuch: .7, megavybuch: .85, bomba: .75, dynamit: .8, let: .4, klovnuti: .5, vec: .6, uder: .65, tram: .55, dvojice: .6, nic: .35, neplatny: .35, klik: .3, zpet: .3, prohoz: .25, tahNavic: .5, blesk: .5, krumpac: .6, sonar: .5, stroj: .6, bagr: .5, bagrVrta: .6, lampa: .5, stavba: .6, vytah: .4, lano: .55, mince: .5, maloTahu: .5, pecet: .6, odpocet: .45, zamichani: .45, odemceno: .7, bublina: .3, dvere: .4, kaskada: .5, vznikVrtak: .55, vznikKanarek: .55, vznikNaloz: .55, vznikSonar: .6, klepani: .75 };
// Skladby dalších oblastí mají noty zvlášť, mimo skladatel.py. Jejich délky i náhrady jsou v tabulce oblastí (hudba).
const SMYCKY_OBLASTI = Object.assign({}, ...OBLASTI.map((o) => o.hudba.smycky ?? {}));
export const DESKY = { deska1: [48, 88] }; // desky do gramofonu z tajných levelů
// Zvuky, které přinesla oblast, jsou v tabulce oblastí (zvuky). Rozbalí se, až je potřebuje mise nebo městečko, ve kterém hráč je.
const ZVUKY_OBLASTI = Object.assign({}, ...OBLASTI.flatMap((o) => Object.values(o.zvuky ?? {})));
export const VZORKY_OBLASTI = Object.fromEntries(Object.entries(ZVUKY_OBLASTI).map(([n, [kolik]]) => [n, kolik]));
for (const [n, [, hlas]] of Object.entries(ZVUKY_OBLASTI)) HLAS[n] = hlas;
export const zvukyOblasti = (cisla, kde) => OBLASTI.filter((o) => cisla.includes(o.cislo)).flatMap((o) => Object.keys(o.zvuky?.[kde] ?? {})); // kde = 'mise' nebo 'mestecko'
// Souboje se strážními stroji. Nahrají se, až boj začne, aby se s každým dalším strojem neprodlužovalo spuštění hry. Který stroj co hraje, je v souboj.mjs.
export const VZORKY_BOJE = { bossStrela: 3, bossZasah: 3, bossPad: 2, bossZhasne: 1, zavMach: 2, zavUder: 2, zavZpevni: 2, zamMach: 2, zamUder: 2, zamStit: 2, zamKryto: 2 };
Object.assign(HLAS, { bossStrela: .3, bossZasah: .45, bossPad: .75, bossZhasne: .8, zavMach: .45, zavUder: .7, zavZpevni: .6, zamMach: .5, zamUder: .65, zamStit: .55, zamKryto: .5 });
const POZDEJI = { ...VZORKY_BOJE, ...VZORKY_OBLASTI };
export const delkaSmycky = (n) => { const s = SMYCKY[n] ?? SMYCKY_OBLASTI[n] ?? DESKY[n]; return s[0] * 240 / s[1]; };
// hlasitost hudby i zvuků je číslo od 0 do 1, ucho ji vnímá na druhou
// nacti(jméno) vrátí zakódovaný soubor (ArrayBuffer), nebo null; stav() říká, co má hráč zapnuté
export function vytvorZvuk({ nacti, stav }) {
  let ac = null, hudba = null, efekty = null, hraje = null, chce = null, zni = null, nacita = null, dozniva = null; const vzorky = {}, zabalene = new Map(), kde = {}, posledni = {}, nejde = {}; // nejde: kdy se skladba nenačetla, zkusí se znovu až za půl minuty
  const hlasHudby = () => Math.min(1, Math.max(0, stav().hudba || 0)) ** 1.5, hlasZvuku = () => Math.min(1, Math.max(0, Number(stav().zvuk) || 0)) ** 1.5;
  // Rozbalená skladba zabere asi 50 MB, zabalená necelé 2. V paměti proto zůstávají zabalené soubory, ať se nestahují znovu, a rozbalená je jen ta, co hraje. Nejdéle nehraná z příliš mnoha se zapomene.
  async function rozbal(n) { const b = zabalene.get(n) ?? await nacti(n); if (!b) return null; zabalene.delete(n); zabalene.set(n, b); if (zabalene.size > 12) zabalene.delete(zabalene.keys().next().value); return ac.decodeAudioData(b.slice?.(0) ?? b); } // rozbalením se původní data spotřebují, proto kopie
  async function dekoduj(n) { const b = await nacti(n); return b ? ac.decodeAudioData(b) : null; }
  function probud() { if (!ac) { try { ac = new (globalThis.AudioContext || globalThis.webkitAudioContext)(); } catch { return null; } hudba = ac.createGain(); hudba.gain.value = hlasHudby(); hudba.connect(ac.destination); efekty = ac.createGain(); efekty.connect(ac.destination);
      for (const [n, k] of Object.entries(VZORKY)) for (let i = 1; i <= k; i++) dekoduj(`${n}${i}`).then((b) => { if (b) (vzorky[n] ??= []).push(b); }).catch(() => {}); for (const n of Object.keys(ZNELKY)) dekoduj(n).then((b) => { if (b) vzorky[n] = [b]; }).catch(() => {});
      globalThis.document?.addEventListener?.('visibilitychange', () => { if (document.hidden) ac.suspend(); else ac.resume(); }); }
    if (!globalThis.document?.hidden) ac.resume?.(); return ac; }
  // nahraje zvuky, které hra potřebuje jen někde; podruhé už nic nedělá
  const chystano = new Set(); function priprav(jmena) { if (!ac) return; for (const n of jmena) { if (chystano.has(n) || !POZDEJI[n]) continue; chystano.add(n); for (let i = 1; i <= POZDEJI[n]; i++) dekoduj(`${n}${i}`).then((b) => { if (b) (vzorky[n] ??= []).push(b); }).catch(() => {}); } }
  // vrátí false, když nahrávka ještě není; hra pak zahraje náhradní tón
  function zvuk(n, { vyska = 1, hlas = 1, kdy = 0 } = {}) { const v = vzorky[n]; if (!ac || !stav().zvuk) return false; if (!v?.length) { priprav([n]); return false; } if (ac.currentTime - (posledni[n] ?? -9) < .035) return true; posledni[n] = ac.currentTime; const s = ac.createBufferSource(), a = ac.createGain(); s.buffer = v[Math.floor(Math.random() * v.length)]; s.playbackRate.value = vyska; a.gain.value = (HLAS[n] ?? .5) * hlas * hlasZvuku() * 1.4; s.connect(a).connect(efekty); s.start(ac.currentTime + kdy); return true; }
  function zastav(x, za = .9) { const t = ac.currentTime; dozniva = { b: x.b, do: t + za + .05 }; x.s.onended = () => { try { x.s.disconnect(); x.s.buffer = null; } catch { /* uvolní se samo */ } }; kde[x.n] = (x.od + (t - x.start)) % delkaSmycky(x.n); x.a.gain.cancelScheduledValues(t); x.a.gain.setValueAtTime(x.a.gain.value, t); x.a.gain.linearRampToValueAtTime(0, t + za); x.s.stop(t + za + .05); }
  // co má právě hrát; volá se každý snímek, stejná skladba nic nedělá. Vrátíš-li se na obrazovku, skladba pokračuje, kde přestala.
  // Nová se rozbaluje, dokud stará hraje, a teprve potom se prolnou, takže není ticho. Další se začne rozbalovat, až ta stará dozní: víc než dvě v paměti nikdy nejsou.
  function skladba(n) { if (!ac) return; const t = ac.currentTime; if (dozniva && t >= dozniva.do) dozniva = null; chce = n; if (!n || !stav().hudba) { if (hraje) { zastav(hraje, n ? .2 : .9); hraje = null; } return; } if (hraje?.n === n || nacita || dozniva || t < (nejde[n] ?? -1)) return;
    const pust = (b) => { if (hraje) zastav(hraje); const s = ac.createBufferSource(), a = ac.createGain(), t = ac.currentTime + .05, od = kde[n] ?? 0; s.buffer = b; s.loop = true; s.loopStart = OKRAJ; s.loopEnd = OKRAJ + delkaSmycky(n); a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(1, t + (od ? .9 : .08)); s.connect(a).connect(hudba); s.start(t, OKRAJ + od); hraje = { n, s, a, b, start: t, od }; };
    nacita = n; const pak = (b) => { nacita = null; if (!b) nejde[n] = ac.currentTime + 30; if (b && chce === n && stav().hudba) pust(b); else if (chce !== n) skladba(chce); }; rozbal(n).catch(() => null).then(pak); }
  // znělka: hudba na chvíli ustoupí a pak se vrátí
  function znelka(n) { if (!ac) return false; const nahrano = !!vzorky[n]?.length, t = ac.currentTime; if (stav().hudba && nahrano) { const s = ac.createBufferSource(), a = ac.createGain(); s.buffer = vzorky[n][0]; a.gain.value = hlasHudby() * 1.05; s.connect(a).connect(ac.destination); s.start(t); zni = { s, a, konec: t + s.buffer.duration }; const ztlum = t + ZNELKY[n]; hudba.gain.cancelScheduledValues(t); hudba.gain.setTargetAtTime(hlasHudby() * .06, t, .08); hudba.gain.setTargetAtTime(hlasHudby(), ztlum, .7); return true; } return false; }
  // skladba oblasti podle místa: kde = 'mise' nebo 'mapa', poradi = pořadí mise, skladby se střídají. Když se nahrávka nenačetla, vrátí náhradu z první oblasti, aby nebylo ticho.
  function skladbaOblasti({ hudba: h }, kde, poradi = 0) { const n = kde === 'mapa' ? h.mapa : h.mise[poradi % h.mise.length]; return n in nejde ? h.nahrada?.[n] ?? n : n; }
  function hlasitost() { if (!ac) return; const t = ac.currentTime; if (zni && t < zni.konec) { zni.a.gain.setTargetAtTime(hlasHudby(), t, .08); if (!stav().hudba) { zni.s.stop(t + .4); zni = null; } } hudba.gain.cancelScheduledValues(t); hudba.gain.setTargetAtTime(hlasHudby(), t, .1); if (chce) skladba(chce); }
  const deska = (n) => DESKY[n] && !(n in nejde) ? n : null; // když se deska nenačte, hraje původní skladba
  return { probud, zvuk, priprav, skladba, skladbaOblasti, deska, znelka, hlasitost, kontext: () => ac, ladeni: () => ({ hraje: hraje?.n ?? null, chce, vzorku: Object.keys(vzorky).length, rozbalene: [hraje, dozniva && ac.currentTime < dozniva.do ? dozniva : null].filter(Boolean).length + (nacita ? 1 : 0), zabalene: [...zabalene.keys()] }) };
}
