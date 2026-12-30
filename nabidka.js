// Připomene hráči vylepšení, na které už má plánek i suroviny a nekoupil ho: na kartě mise v mapě dolu a po prohře. Vždy jen jedno, to nejužitečnější. Sama nic nekupuje.
// Kolikrát hráč co odmítl, je v uložení: u.mesto.odmitnuto = { klíč nákupu: počet }. Po dvou odmítnutích je ticho až do další prohry.
import * as M from './stavba.js';
export const ODMITNUTI = 2;
// uzitek v tabulce nákupů: o kolik procentních bodů častěji s ním vyhrál průměrný bot (300 her na misi, 29. 12. 2026). Kdo pole nemá, počítá se za nulu. uzitek: false = nepřipomínat, misi vyhrát nepomůže (klec, výhled z věže).
export const jeVybava = (x) => x.uzitek !== false && (x.uzitek !== undefined || !!x.da?.naradi || !!x.da?.stroj);
// Co mění hraní, i když to nic nepřičítá do stroje: k výbavě ještě nástavec, parťák a výrobek. Po prohře se nic jiného neradí, ozdoby a stavby jen do městečka počkají (kontrola zóny 5).
export const pomuzeVMisi = (k) => { const x = M.kup(k); return !!x && x.uzitek !== false && (jeVybava(x) || !!x.da?.nastavec || !!x.da?.partak || Object.values(M.VYROBKY).some((v) => v.stoji === k)); };
// co by teď hráči pomohlo, od nejužitečnějšího: nejdřív s čím tahle mise počítá, pak co má zaplacené ze štoly, pak podle změřeného užitku
export function kandidati(u, mise = null) { const hodnota = ([, x]) => (mise && x.uciV === mise.id && !u.hotovo[mise.id] ? 2000 : 0) + (x.zdarma ? 1000 : 0) + (x.uzitek ?? 0); return M.nakupy().filter(([k, x]) => jeVybava(x) && !M.brani(u.mesto, u.hotovo, k)).sort((a, b) => hodnota(b) - hodnota(a)).map(([k]) => k); }
export function nabidka(u, mise = null) { const k = kandidati(u, mise)[0]; return k && !((u.mesto.odmitnuto?.[k] ?? 0) >= ODMITNUTI) ? k : null; } // odmítl-li hráč to nejlepší, nic horšího se mu místo toho nevnucuje
export function odmitni(u, klic) { u.mesto.odmitnuto = { ...u.mesto.odmitnuto, [klic]: (u.mesto.odmitnuto?.[klic] ?? 0) + 1 }; }
export function poProhre(u) { delete u.mesto.odmitnuto; }
// Po prohře se strážcem: vylepšení ze štoly, kterou hráč vynechal, když by proti strážci pomohlo víc než to, co si může koupit hned. Kdo štoly má, nic takového neuvidí.
// strazci v tabulce nákupů: o kolik procentních bodů častěji s ním strážce porazí bot, který hraje jen povinné mise (nastroje/strazce-hraci.mjs, 29. 12. 2026). Kdo pole nemá, neporadí se.
export function zeStoly(u, mise) { if (!mise?.boss) return null; const kam = M.poradiMise(mise.po), v = M.nakupy().filter(([k, x]) => x.strazci > 0 && /A$/.test(x.plan) && !u.hotovo[x.plan] && !u.mesto.stoji[k] && M.poradiMise(x.plan) < kam && (!x.po || u.mesto.stoji[x.po])).sort((a, b) => b[1].strazci - a[1].strazci); return v[0]?.[0] ?? null; }
// co na kartu po prohře: { klic, stola } — stola je mise, ve které leží plánek, null = jde koupit rovnou
export function poPorazce(u, mise) { const k = nabidka(u, mise), s = zeStoly(u, mise); if (s && !((u.mesto.odmitnuto?.[s] ?? 0) >= ODMITNUTI) && (!k || M.kup(s).strazci > (M.kup(k).strazci ?? 0))) return { klic: s, stola: M.kup(s).plan }; return k ? { klic: k, stola: null } : null; }
export const slova = (klic, stola = null) => { const x = M.kup(klic); if (stola) return { nadpis: 'CO BY POMOHLO', veta: `Proti strážnímu stroji ti nejvíc chybí ${M.JMENA[klic][0]}. Plánek je ve štole ${stola}.`, tlacitko: `DO ŠTOLY ${stola}` }; return { nadpis: x.zdarma ? 'MŮŽEŠ SI POSTAVIT' : 'MŮŽEŠ SI KOUPIT', veta: `${x.dar[0]}: ${x.dar[1]}.`, tlacitko: x.zdarma ? 'JÍT POSTAVIT' : 'JÍT NAKOUPIT' }; };
