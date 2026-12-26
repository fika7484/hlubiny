// Uzavření partie a dostupnost misí. Jediné místo s těmito pravidly: volá ho hra (hra.mjs) i průchody v nastroje/, aby simulace nemohla počítat jinak než hra.
// Bez obrazu, zvuku a ukládání. stav = postup hráče { mesto, hotovo, pokusy, rozehrane, seminko, volba, posledni }, stejný objekt, jaký hra ukládá.
import * as J from './jadro.js'; import { HLAVNI, maDil, podleId, posledniVOblasti, prekreslena, splnil } from './mise.js'; import * as M from './stavba.js'; import { bossOblasti, BOSSOVE } from './boss.js';
export const novyPostup = () => ({ hotovo: {}, mesto: M.noveMesto(), seminko: {}, pokusy: {}, rozehrane: {}, posledni: null, volba: {} });
export const otisk = (m) => `p6/${m.mapa.join('')}/${m.tahy}/${m.barev}${m.cile || m.sudy || m.kridla ? `/${JSON.stringify([m.cile, m.sudy, m.kridla])}` : ''}`;
export const vybavaHrace = (stav, m = null) => { const v = M.vybava(stav.mesto, stav.hotovo, m); if (v.navic) v.stroj.brasna = Math.max(1, v.stroj.brasna ?? 0); return v; }; // Brašnářství: kus navíc přidá sestava() v mise.mjs
export const hracMaDil = (stav, m) => maDil(m, vybavaHrace(stav, m));

// Volá se po každé akci hned po změně g.stav. Vyplácí se jen skutečná výhra a jen jednou (g.vysledek); prohra a rozehraná hra nedají nic.
export function zapisPartii(stav, mise, g) {
  if (!g.zacato) { g.zacato = true; stav.pokusy[mise.id] = (stav.pokusy[mise.id] ?? 0) + 1; delete stav.seminko[mise.id]; }
  if (g.stav === 'hraje') { stav.rozehrane[mise.id] = { otisk: otisk(mise), g: { ...g, zaznam: null } }; stav.posledni = mise.id; } else delete stav.rozehrane[mise.id];
  if (g.stav === 'vyhra' && !g.vysledek) { const tahZaznam = g.zaznam, zbylo = g.tahy, ukol = !mise.boss && splnil(mise, g) && M.uznaUkol(mise, g), pred = { id: mise.id, tahy: g.tahy, kusy: g.kusy, vyrobek: g.vyrobek, stat: JSON.parse(JSON.stringify(g.stat)) }; /* úkol a statistiky pro zakázky platí před závěrečným odstřelem, ruda a plný náklad až po něm */
    g.zaznam = []; if (zbylo > 0 && !mise.boss) J.odstrel(g); g.stav = 'vyhra'; const odstrel = g.zaznam; g.zaznam = tahZaznam; g.vysledek = { odstrel, zbylo, ...(mise.boss ? zapisSouboj : prekreslena(mise) ? zapisPrekreslenou : M.zapisVyhru)(stav.mesto, stav.hotovo, mise, g, { ukol, pred }) }; }
  M.vyrobekPoTahu(stav.mesto, mise.id, g); if (g.stav === 'vyhra') delete stav.volba.vyrobek; // první tah výrobek odečte, prohra ho vrátí domů, výhra ho nechá propadnout
  if (g.stav === 'prohra' && mise.sloj && !hracMaDil(stav, mise)) stav.seminko[mise.id] = g.seminko; } // stejná deska jen pro první návrat s dílem
// Překreslená mise z Rýsovny dá jen jednou díl a pečeť, žádnou rudu. Zakázky a počítadla vrat se zapíšou jako po každé výhře.
function zapisPrekreslenou(m, hotovo, mise, ...zbytek) { const pred = { kusy: m.kusy, zelezo: m.zelezo }, v = M.zapisVyhru(m, hotovo, mise, ...zbytek), nic = () => ({ med: 0, zelezo: 0 }); Object.assign(m, pred); if (v.poprve) m.dily++; Object.assign(hotovo[mise.id], { ruda: 0, kovy: nic() }); return { ...v, dil: v.poprve ? 1 : 0, zisk: 0, rekord: 0, pribylo: 0, zaPeceti: 0, ziskKovu: nic(), rekordKovu: nic(), pribyloKovu: nic(), zaPecetiKovu: nic(), nove: [v.poprve, false, false] }; }

// Souboj se strážním strojem nedá žádnou sílu: ani rudu, ani díl, ani pečeť. Otevře další oblast a příběh.
function zapisSouboj(m, hotovo, mise, ...zbytek) { const pred = { kusy: m.kusy, zelezo: m.zelezo }, v = M.zapisVyhru(m, hotovo, mise, ...zbytek), nic = () => ({ med: 0, zelezo: 0 }); Object.assign(m, pred); hotovo[mise.id] = { ruda: 0, klec: false, ukol: false, kovy: nic() }; return { ...v, zisk: 0, rekord: 0, pribylo: 0, zaPeceti: 0, ziskKovu: nic(), rekordKovu: nic(), pribyloKovu: nic(), zaPecetiKovu: nic(), nove: [v.poprve, false, false] }; }
// Který stroj teď hlídá bránu: poslední mise jeho oblasti je hotová a on ještě stojí. A stroj, který drží bránu do oblasti mise m.
export const strazny = (stav) => BOSSOVE.find((b) => stav.hotovo[b.po] && !stav.hotovo[b.id]) ?? null;
export const drziBranu = (stav, m) => { for (let n = 1; n < M.oblastMise(m); n++) { const b = bossOblasti(n); if (b && !stav.hotovo[b.id]) return b; } return null; };
// Smí hráč do mise? Od osmé mise jsou na hlavní cestě otevřené dvě; tvrdá sloj a poslední mise oblasti musí být hotová vždycky. Štola u sloje se otevře až po prvním pokusu o ni.
export function otevrenaMise(stav, m) { const ma = (id) => !!stav.hotovo[id]; if (ma(m.id)) return true; if (m.boss) return ma(m.po); if (drziBranu(stav, m)) return false; if (prekreslena(m)) return M.prekreslene(stav.mesto).includes(m.id); const patri = m.stola ? m.id.slice(0, -1) : m.id, i = HLAVNI.indexOf(patri), chybi = HLAVNI.slice(0, i).filter((id) => !ma(id)); if (m.stola && podleId(patri).sloj && !ma(patri) && !stav.pokusy[patri]) return false; return i < 7 ? !chybi.length : chybi.length <= 1 && !chybi.some((id) => podleId(id).sloj || id === posledniVOblasti(id)); }
