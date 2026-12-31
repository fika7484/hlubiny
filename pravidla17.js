// Pravidla nákupů sedmnácté oblasti, Podzemní moře (docs/navrh/oblast-17.md, znění v docs/navrh/nakupy.json). Bez obrazu a bez jadro.mjs: jádro sem posílá hru a funkce, které potřebuje, jinak by se soubory načítaly dokola.
// Nádrž (stroj.nadrz): každá mise má o tah víc. Hlavolam a souboj dvou tahy nepočítají. g.tahuNavic je jen pro obraz, ať ukáže 19 z 19, a ne 19 z 18.
export function napustNadrz(g, mise) { if (!(g.stroj.nadrz > 0) || g.hlavolam || mise.duel) return; g.tahy++; g.tahuNavic = 1; }
// Klidná hlava (stroj.klid): g.klid = kolik tahů po sobě hráč neodpálil žádný power-up. Po třetím je čtvrtý zdarma, jednou za misi (g.stat.klid). Volný tah se přičte hned na konci třetího, takže platí, i když to byl poslední.
// Klid ruší jen power-up, který odpálí hráč: tahem, dvojicí, Tavicím jádrem 2, zvonem, minou, zápalkou nebo píšťalkou. Co odpálí pád věci, stroj z Kotle nebo strážce, klid neruší.
export const KLIDNYCH = 3;
export function strilelo(g) { if (g.tahem) g.tahem = { ...g.tahem, strilelo: 1 }; g.klid = 0; }
export const zbyvaKlidu = (g) => g.stroj.klid > 0 && !g.stat.klid && !g.hlavolam && !g.duel ? Math.max(0, KLIDNYCH - (g.klid ?? 0)) : null; // null = nemá ji, nebo už ji použil
// Volá ji konec tahu; mezi tahy a podruhé v témž tahu nedělá nic. Vrací true, když hráč dostal tah.
export function klidnyTah(g) { if (zbyvaKlidu(g) === null || !g.tahem || g.tahem.klid) return false; const { strilelo } = g.tahem; g.tahem = { ...g.tahem, klid: 1 }; g.klid = strilelo ? 0 : (g.klid ?? 0) + 1; if (g.klid < KLIDNYCH) return false; g.klid = 0; g.stat.klid = 1; g.tahy++; return true; }
const N = 9, R = (i) => (i / N) | 0, C = (i) => i % N, dal = (i, j) => Math.abs(R(i) - R(j)) + Math.abs(C(i) - C(j));
// Tavicí jádro 2 (stroj.jadro 2): jádro přetažené na jiný power-up, nebo naopak, z něj udělá tři stejné. Dva leží na polích obou, třetí na nejbližším volném kameni; při stejné vzdálenosti má přednost ten v jejich řadě (sloupci), potom nižší číslo pole. Neodpálí se samy.
export const kopirujeJadro = (g, x, y) => g.stroj.jadro >= 2 && !g.hlavolam && x?.k === 'p' && y?.k === 'p' && !x.mina && !y.mina && (x.t === 'jadro') !== (y.t === 'jadro') && x.t !== 'kotel' && y.t !== 'kotel';
export function tretiKopie(a, b, jeMisto) { const vRade = (j) => R(a) === R(b) ? R(j) === R(a) : C(j) === C(a), d = (j) => Math.min(dal(j, a), dal(j, b)); return Array.from({ length: N * N }, (_, j) => j).filter((j) => j !== a && j !== b && jeMisto(j)).sort((p, q) => d(p) - d(q) || vRade(q) - vRade(p) || p - q)[0] ?? null; }
// Co si kopie bere: druh, směr, sílu i přidané rány. Přivázaná bomba zůstane na původním, stejně jako u Obtisku.
export const otiskPowerupu = ({ id, bomba, barvaBomby, hakem, odolna, ...x }) => x;
// Emina výměna (stroj.ema 2, pouzijPartaka s o.vymena): všechny kameny barvy a dostanou barvu b a naopak, i ty na řetězu, v ledu, v bublině a pod vodou. Barvu b ještě nevybranou ukáže jen a. Duhový kámen, který už na desce leží, zůstane.
// Kámen i, na který hráč ťukl, se změní v duhový (Filip 29. 12. 2026). Musí být volný, stejně jako u první schopnosti. Bublina ani řetěz na něm proto být nemůžou, perla mu zůstane. Vydrží jedno spojení, i když má hráč Brus 3.
export const duhovyZ = (x) => ({ k: 'g', c: -2, duha: true, id: x.id, ...(x.perla ? { perla: true } : {}) });
export const poVymene = (deska, i, barva, pole) => { const b = deska.slice(), a = deska[i].c; for (const j of pole) b[j] = { ...b[j], c: b[j].c === barva ? a : barva }; b[i] = duhovyZ(deska[i]); return b; };
export const kamenyVymeny = (deska, a, b) => Array.from({ length: N * N }, (_, j) => j).filter((j) => deska[j]?.k === 'g' && (deska[j].c === a || (b !== undefined && deska[j].c === b)));
// Nástavec Změněná barva: pocty = kolik kamenů které barvy leží na desce, ne = barvy, které teď shora nepadají.
export const barvaMisto = (pocty, barva, na, ne) => { const jde = pocty.map((_, c) => c).filter((c) => c !== barva && !ne.includes(c)); return jde.includes(na) ? na : jde.sort((a, b) => pocty[b] - pocty[a] || a - b)[0]; };
// Perla (výrobek): kámen { perla: true } se ve spojení počítá za dva, na desce je nejvýš jedna (g.perla). Vydrží jedno spojení; zůstane-li kámen ležet (řetěz, Brus 3), perla je pryč. Výbuch ji smete i s kamenem.
// Kdo se ptá, jak velké spojení je, ptá se jen přes kolik (celé spojení) a delka (jedna řada), nikdy přes s.p.size a x.p.length. Pole v s.p je pořád každé jednou.
export const kolik = (s) => s.n ?? s.p.size, delka = (x) => x.n ?? x.p.length;
export const vaha = (deska, pole) => { let n = pole.size; for (const i of pole) if (deska[i]?.perla) n++; return n; };
export const sPerlou = (deska, spojeni) => spojeni.map((s) => { const perly = [...s.p].filter((i) => deska[i]?.perla); return perly.length ? { ...s, ...(s.pocty ? { pocty: perly.reduce((o, i) => ({ ...o, [deska[i].c]: (o[deska[i].c] ?? 0) + 1 }), { ...s.pocty }) } : {}) /* směs v šálivém světle počítá každou barvu zvlášť */, perly, n: s.p.size + perly.length, casti: s.casti.map((x) => { const k = x.p.filter((i) => perly.includes(i)).length; return k ? { ...x, n: x.p.length + k } : x; }) } : s; });
export const poleSpojeni = (s) => s.perly ? [...s.p, ...s.perly] : [...s.p]; // kámen s perlou střílí na strážce dvakrát
export function sundejPerlu(g, spojene) { for (const i of spojene) if (g.b[i]?.perla) { const { perla, ...x } = g.b[i]; g.b[i] = x; } if (!g.b.some((x) => x?.perla)) g.perla = null; }
// Podběrák (nářadí sit): g.podberak = { a, b, do, chyceno, ceka }. Do konce příštího tahu nic nespadne shora do sloupce a: nahoře zůstanou díry a co by do nich spadlo, jde hned na začátek zásoby sloupce b, v pořadí, v jakém by to padalo. Když b dolů nic nebere, počkají tam kameny i po konci tahu.
// diry = kolik polí má sloupec a teď prázdných · chyceno = kolik jich už podběrák vyřídil · ceka = kolik chycených ještě leží na začátku zásoby b. Vrací barvy, které chytil právě teď.
export function chytej(g, diry, vezmi) { const barvy = []; for (let n = g.podberak.chyceno; n < diry; n++) { const x = vezmi(), p = g.podberak; g.fronta[p.b].k.splice(p.ceka, 0, x); g.podberak = { ...p, ceka: p.ceka + 1, chyceno: p.chyceno + 1 }; barvy.push(x); } return barvy; }
// Podběrák 2 (stroj.sit 2): g.drzeny = { x: power-up, kam: sloupec, do }. V příštím tahu spadne do svého sloupce jako první věc shora; když tam žádná díra nevznikne, vrátí ho konec tahu (vysypPodberak v jadro.mjs).
export function pustDrzeny(g, c, novy) { if (!g.tahem || g.drzeny.kam !== c) return null; const { x } = g.drzeny; g.drzeny = null; return { ...x, novy }; }
// Tlakový plášť (stroj.plast) je celý v jadro.mjs: podPlastem, snizPlastem, suchyPrach, led ve silyDrahy, zastavi a usekni. Popel ve hře zatím není; až bude, patří sem stejná výjimka: power-up o něj neslábne a smete ho.
