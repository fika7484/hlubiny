// Co bot umí navíc v osmnácté zóně: dokončit souhvězdí. Chystání samo je v ocenění desky (cenaNebe v pravidla18.mjs), tady se hledá pořadí, ve kterém připravená spojení zahrát, aby jedno nerozházelo druhé.
import * as J from './jadro.js';
const NEJVIC_ZKOUSEK = 120; // kolik tahů nanečisto smí jedno hledání stát (120 = všechna pořadí pěti hvězd)
// První tah řady, po které souhvězdí vzplane, nebo null. Zkouší se jen, když má každá tmavá hvězda spojení hotové. slepy(g) dá kopii, na které bot nevidí víc než hráč.
export function radaHvezd(g, slepy) { if (!g.souhvezdi || g.stav !== 'hraje') return null; let nej = null; const cil = g.cile.some((c) => c.typ === 'souhvezdi' && c.ma < c.n); if (!cil) return null;
  for (const q of g.souhvezdi) { if (q.hotove) continue; const tmave = q.hvezdy.filter((_, k) => !q.sviti[k]); if (!tmave.every((i) => J.SOUSEDI[i].some((j) => J.hotoveSpojeni(g, j)))) continue; let zkousek = 0;
    const jdi = (k, zbyva) => { const stav = k.souhvezdi[q.n]; if (stav.hotove) return []; if (!zbyva || k.stav !== 'hraje' || k.tahy <= 0) return null; const tma = stav.hvezdy.filter((_, n) => !stav.sviti[n]); if (tma.length > 2 * zbyva) return null;
      for (const [a, b] of J.tahyNaDesce(k, true)) { const n = J.nahledNebe(k, a, b); if (!n || !n.hvezdy.some((i) => tma.includes(i))) continue; if (++zkousek > NEJVIC_ZKOUSEK) return null; const dal = slepy(k); if (!J.prohod(dal, a, b)) continue; const o = jdi(dal, zbyva - 1); if (o) return [{ a, b }, ...o]; } return null; };
    const rada = jdi(slepy(g), Math.min(tmave.length, g.tahy)); if (rada && (!nej || rada.length < nej.length)) nej = rada; } return nej?.[0] ?? null; }

export function lepsiRozlozeni(mise, volby, ohodnot) { const k = J.druheRozlozeni(mise, volby); return k && ohodnot(J.zacni(mise, { ...volby, rozlozeni: k })) > ohodnot(J.zacni(mise, volby)) ? k : 0; }

export function prohozeniPred(g, slepy) { if (!J.jdeProhazovat(g)) return; const dulezite = new Set([...(g.komety ?? []).flatMap((k) => k.draha), ...(g.souhvezdi ?? []).flatMap((q) => q.hvezdy), ...J.drzaky(g)].flatMap((i) => [i, ...J.SOUSEDI[i]])), zaklad = J.vyhled(slepy(g)); let top = null; for (const i of dulezite) for (let j = 0; j < 81; j++) { if (!J.jdeProhoditPred(g, i, j)) continue; const k = slepy(g); [k.b[i], k.b[j]] = [k.b[j], k.b[i]]; const h = J.vyhled(k) - zaklad; if (h > .5 && (!top || h > top[0])) top = [h, i, j]; } if (top) J.prohodPred(g, top[1], top[2]); }
