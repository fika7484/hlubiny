// Strážní stroje na konci oblastí: data a pravidla souboje podle docs/navrh/bossove.md. Bez obrazu. Jádro (jadro.mjs) sem hlásí střely a konce tahů, stav boje leží v g.boss.
// Stroj stojí nad deskou. Co hráč spojí nebo smete, vystřelí nahoru do dílu nad sebou: sloupce 0–2 levá ruka, 3–5 střed (přilba, pod ní srdce), 6–8 pravá ruka. Chybějící ruka pustí střely na střed.
const N = 9, C = (i) => i % N, skala = (x) => x?.k === 's', kamen = (x) => x?.k === 'g';
export const STROP = 20, ZASYPU = 12, ZA_SUD = 6, ZA_KANARKA = 3; // nejvíc střel z jednoho tahu · nejvíc polí zasypaných strojem naráz · síla výbuchu sudu a kanárka, který letí na stroj
export const DILY = ['leva', 'prilba', 'srdce', 'prava'];

// Zvláštnosti: každá je samostatná část a boss si je jen vybere v datech. plan vybere cíl předem (svítí celou dobu), uder ho provede a vrátí změněná pole.
// p = { g, nahoda() → 0–1, drzaky() → pole skal, které drží věci, novaSkala(zvlast) }
const rada = (p, delka, krok = 1) => { let nej = null; for (let n = 0; n < 8; n++) { const r = Math.floor(p.nahoda() * 5), c = Math.floor(p.nahoda() * (N + 1 - delka)), o = []; for (let i = 0; i < delka; i += krok) o.push(r * N + c + i); const volno = o.filter((i) => kamen(p.g.b[i])).length; if (!nej || volno > nej.volno) nej = { o, volno }; if (volno === o.length) break; } return nej.o; }; // míří tam, kde leží kameny, ne na skálu, sud nebo věc
const zasypanych = (g) => g.b.reduce((a, x) => a + (skala(x) && x.odStroje ? 1 : 0), 0);
const jeho = (x) => skala(x) && x.odStroje && x.t < 3;
// Položí skálu na kameny. Jakmile jich od stroje leží plný počet, dál jen přidává ránu těm, které už leží. Power-up, sud ani věc nikdy nezničí.
function poloz(p, pole, zvlast = {}) { const o = []; for (const i of pole) { const x = p.g.b[i]; if (kamen(x) && zasypanych(p.g) < ZASYPU) p.g.b[i] = p.novaSkala({ odStroje: true, ...zvlast }); else if (jeho(x)) p.g.b[i] = { ...x, t: x.t + 1, max: Math.max(x.max, x.t + 1) }; else continue; o.push(i); } return o; }
const kam = (p, delka, krok) => { if (zasypanych(p.g) >= ZASYPU) { const s = p.g.b.map((_, i) => i).filter((i) => jeho(p.g.b[i])); if (s.length) { const od = Math.floor(p.nahoda() * s.length); return [...s.slice(od), ...s.slice(0, od)].slice(0, Math.ceil(delka / (krok ?? 1))); } } return rada(p, delka, krok); };
export const ZVLASTNOSTI = {
  zasyp: { co: 'zasype svítící pole skálou', plan: (p) => kam(p, 3), uder: (p, pole) => poloz(p, pole) },
  vyhoz: { co: 'vyhodí na svítící pole skálu', plan: (p) => kam(p, 2), uder: (p, pole) => poloz(p, pole) },
  zpevni: { co: 'zpevní svítící skály', plan: (p) => { const d = p.drzaky(), s = p.g.b.map((x, i) => i).filter((i) => skala(p.g.b[i]) && !p.g.b[i].vrata && p.g.b[i].t < 3); return s.sort((a, b) => d.has(b) - d.has(a) || a - b).slice(0, 3); }, uder: (p, pole) => pole.filter((i) => { const x = p.g.b[i]; if (!skala(x) || x.vrata || x.t >= 3) return false; p.g.b[i] = { ...x, t: x.t + 1, max: Math.max(x.max, x.t + 1) }; return true; }) },
  klice: { co: 'praští do svítících polí a nechá na nich železná vrata', plan: (p) => kam(p, 5, 2), uder: (p, pole) => poloz(p, pole, { vrata: true }) },
};
// Štít není úder: stojí před jednou částí těla a po pár tazích se přesune. Dokud žije ruka, která ho drží, obyčejné střely do kryté části neublíží.
const STIT = { poradi: [1, 0, 1, 2], tahu: 3 };
export const PRUBOJNE = 'power-up, vytažená věc a sud'; // co štítem projde

const V = (typ, jmeno, x, y, w, h) => ({ typ, jmeno, x, y, w, h });
// Souboj je mise s klíčem boss. Pořadí v seznamu = číslo oblasti. dily: výdrž; utoky: díl → [zvláštnost, po kolika tazích]; stit: díl, který štít drží.
export const BOSSOVE = [
  { id: 'B1', oblast: 1, po: '32', jmeno: 'Závorník', namape: 'Stojí před bránou a dál nikoho nepustí. Rozeber ho díl po dílu.', hloubka: 320, tahy: 22, barev: 5, uci: 'Každý spojený kámen vystřelí nahoru do dílu nad sebou, věc vytažená ze skály udeří mnohem víc. Svítící pole ukazují, kam udeří stroj, a číslo, za kolik tahů.', nahore: 'Závorník zhasl a Krystalová brána za ním povolila. Klepání té noci znělo jinak.',
    bezVyrobku: true, mapa: ['.........', '.........', '.........', '.........', '.........', '.........', 'kkkkhkkkh', 'k11khk22k', 'h11hkh22k'],
    veci: [V('kotva', 'kotva', 1, 7, 2, 2), V('kladka', 'kladka', 6, 7, 2, 2)],
    boss: { klic: 'zavornik', dily: { leva: 26, prilba: 58, srdce: 80, prava: 26 }, utoky: { leva: ['zasyp', 3], prava: ['zpevni', 4], srdce: ['vyhoz', 3] } } },
  { id: 'B2', oblast: 2, po: '64', jmeno: 'Zámečník', namape: 'Hlídá bránu s obřím štítem ve tvaru zámku. Rozeber ho díl po dílu.', hloubka: 640, tahy: 22, barev: 5, nabijeni: 6, bezVyrobku: true, uci: 'Štít kryje vždy jednu část stroje a přesouvá se. Projde jím jen power-up, vytažená věc a výbuch sudu. Pěst nechá na svítících polích železná vrata.', nahore: 'Zámečník sklopil štít a zámek za ním cvakl. Zespoda je slyšet voda.',
    mapa: ['.........', '.........', '.........', '.........', '.........', '.........', 'kk#kkk#kk', 'k11kkk22k', 'k11hkh22k'],
    veci: [V('retezove-kolo', 'řetězové kolo', 1, 7, 2, 2), V('kotva', 'kotva', 6, 7, 2, 2)], sudy: [{ x: 4, y: 3, naboj: 1 }],
    boss: { klic: 'zamecnik', dily: { leva: 24, prilba: 34, srdce: 42, prava: 23 }, utoky: { prava: ['klice', 3] }, stit: 'leva' } },
];
export const bossOblasti = (n) => BOSSOVE.find((b) => b.oblast === n) ?? null, jeBoss = (m) => !!m?.boss;

// ---------- stav boje ----------
export function novyBoj(def, p) { const b = { klic: def.klic, dily: Object.fromEntries(DILY.map((d) => [d, { hp: def.dily[d], max: def.dily[d] }])), utoky: {}, stit: def.stit ? { drzi: def.stit, krok: 0, kryje: STIT.poradi[0], za: STIT.tahu } : null, strel: 0, padlo: [], zraneni: 0 };
  p.g.boss = b; for (const [d, [co, takt]] of Object.entries(def.utoky)) b.utoky[d] = { co, takt, za: takt, pole: null }; for (const d of Object.keys(b.utoky)) if (utoci(b, d)) naplanuj(p, d); return b; }
export const klonBoje = (b) => b && { ...b, dily: Object.fromEntries(Object.entries(b.dily).map(([k, v]) => [k, { ...v }])), utoky: Object.fromEntries(Object.entries(b.utoky).map(([k, v]) => [k, { ...v }])), stit: b.stit && { ...b.stit }, padlo: b.padlo.slice() };
export const zije = (b, d) => b.dily[d].hp > 0, utoci = (b, d) => zije(b, d) && (d !== 'srdce' || !zije(b, 'prilba'));
export const porazen = (b) => !zije(b, 'srdce');
const naplanuj = (p, d) => { const u = p.g.boss.utoky[d]; u.pole = ZVLASTNOSTI[u.co].plan(p); };
// Do kterého dílu letí střela ze sloupce a jestli ho kryje štít.
export const cast = (d) => d === 'leva' ? 0 : d === 'prava' ? 2 : 1;
export function dilNad(b, sloupec) { const t = Math.floor(sloupec / 3); return t === 0 && zije(b, 'leva') ? 'leva' : t === 2 && zije(b, 'prava') ? 'prava' : zije(b, 'prilba') ? 'prilba' : 'srdce'; }
export const kryty = (b, d) => !!b.stit && zije(b, b.stit.drzi) && cast(d) === b.stit.kryje;
export const pristeKryje = (b) => STIT.poradi[(b.stit.krok + 1) % STIT.poradi.length];

// n střel ze sloupce; prubojna projde štítem. Co díl nepotřebuje, letí dál na střed. Vrací, co se stalo, pro záznam: [{ dil, n, kryto?, padl?, barvy? }]
// barvy: ke každé střele barva kamene, ze kterého vznikla (null = z věci nebo sudu). Dnešním strojům je jedno, jakou barvou je hráč trefí.
export function strela(g, sloupec, n, prubojna = false, barvy = null) { const b = g.boss, o = []; let od = 0; const jake = (k) => barvy ? { barvy: barvy.slice(od, od += k) } : {}; for (n = Math.min(n, STROP - b.strel); n > 0 && !porazen(b);) { const d = dilNad(b, sloupec), x = b.dily[d]; if (!prubojna && kryty(b, d)) { b.strel += n; o.push({ dil: d, n, kryto: true, ...jake(n) }); break; }
    const k = Math.min(n, x.hp); x.hp -= k; b.strel += k; b.zraneni += k; n -= k; o.push({ dil: d, n: k, ...(x.hp <= 0 ? { padl: true } : {}), ...jake(k) }); if (x.hp <= 0) padDilu(b, d); } return o; }
function padDilu(b, d) { b.padlo.push(d); delete b.utoky[d]; for (const u of Object.values(b.utoky)) { u.takt = Math.max(2, u.takt - 1); u.za = Math.min(u.za, u.takt); } } // zbylé díly zrychlí o tah
export const zacatekTahu = (g) => { g.boss.strel = 0; };
// Konec tahu, až všechno dopadlo: přesun štítu a údery, kterým došel odpočet. zaznam(typ, info) volá jádro po každé změně desky.
export function konecTahu(p, zaznam) { const b = p.g.boss; if (porazen(b)) return;
  if (b.stit && zije(b, b.stit.drzi) && --b.stit.za <= 0) { b.stit.krok = (b.stit.krok + 1) % STIT.poradi.length; b.stit.kryje = STIT.poradi[b.stit.krok]; b.stit.za = STIT.tahu; zaznam('stit', { kryje: b.stit.kryje }); }
  for (const d of DILY) { const u = b.utoky[d]; if (!u || !utoci(b, d)) continue; if (!u.pole) { naplanuj(p, d); u.za = u.takt; continue; } /* srdce se odkrylo v tomhle tahu: teprve si vybere cíl */ if (--u.za > 0) continue;
    const pole = ZVLASTNOSTI[u.co].uder(p, u.pole); zaznam('uderStroje', { dil: d, co: u.co, pole }); naplanuj(p, d); u.za = u.takt; } }
// Cena pro bota a kanárka: kolik boje ještě zbývá. Ruce mají menší váhu než střed, přes který se vyhrává.
export const VAHY = { bod: 4.5, ruce: .75 }; // měření zkouší i hráče, který si rukou nevšímá (ruce: 0)
export const cenaBoje = (b) => -VAHY.bod * (b.dily.prilba.hp + 1.1 * b.dily.srdce.hp + VAHY.ruce * (b.dily.leva.hp + b.dily.prava.hp));
