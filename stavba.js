// Pravidla městečka bez obrazu: co stojí kolik, odkud je plánek, co stavba dá do mise, zakázky, lampy a výrobky.
// Díl = 12 kusů a při stavbě se vytaví sám. V první oblasti je jediná ruda měď (m.kusy), od mise 33 k ní přibude železo (m.zelezo). Hotové díly (m.dily) ze zakázek platí za obojí.
export const KUSU_NA_DIL = 12, OBLAST = 1;
// plan: která výhra dá plánek · zdarma: štola dá s plánkem i díly · po: co musí stát dřív
// Plánky chodí po dvojicích, aby si hráč vybíral, co dřív.
export const KUPY = {
  vrtak1: { dilu: 1, plan: '1', da: { stroj: { vrtak: 1 } } }, kanarek1: { dilu: 1, plan: '2', da: { stroj: { kanarek: 1 } } }, naloz1: { dilu: 2, plan: '3', da: { stroj: { naloz: 1 } } }, dvojice1: { dilu: 2, plan: '4', da: { stroj: { dvojice: 1 } } }, tyc: { dilu: 3, plan: '5', po: 'vrtak1', da: { stroj: { tyc: 1 } } }, kridla: { dilu: 3, plan: '8', po: 'kanarek1', da: { stroj: { kridla: 1 } } }, prach: { dilu: 4, plan: '11', po: 'pracharna1', da: { stroj: { prach: 1 } } }, dvojice2: { dilu: 4, plan: '17', po: 'dvojice1', da: { stroj: { dvojice: 2 } } },
  hostinec1: { dilu: 4, plan: '4' }, kovarna1: { dilu: 6, plan: '7A', zdarma: true, da: { naradi: { krumpac: 1 } } }, pracharna1: { dilu: 8, plan: '10', da: { naradi: { bomba: 1 } } }, tesarna1: { dilu: 8, plan: '10', da: { naradi: { tram: 1 } } }, dilna1: { dilu: 10, plan: '26', da: { naradi: { dynamit: 1 } } },
  kovarna2: { dilu: 10, plan: '14', po: 'kovarna1', da: { stroj: { krumpac: 2 } } }, vez2: { dilu: 4, plan: '14', da: { stroj: { vez: 2 } } }, proud: { dilu: 8, plan: '29' },
  sonar: { dilu: 5, plan: '12', da: { stroj: { sonar: 1 } } }, klec: { dilu: 4, plan: '15', da: { stroj: { klec: 1 } } }, kanarek2: { dilu: 8, plan: '15', po: 'kridla', da: { stroj: { kanarek: 2 } } }, vrtak2: { dilu: 5, plan: '19A', po: 'tyc', zdarma: true, da: { stroj: { vrtak: 2 } } }, korunka: { dilu: 9, plan: '23', da: { naradi: { korunka: 1 } } }, podvozek: { dilu: 8, plan: '23', da: { stroj: { podvozek: 1 } } },
};
// Druhá oblast podle docs/navrh/oblast-2.md. cena je v dílech železa a mědi, dum říká, ve kterém domě se kupuje. Klíče v da odpovídají g.stroj v jadro.mjs.
// Proti návrhu stojí 13 nákupů o 2 díly železa víc a Tavírna 2 o díl mědi víc: v měření nástrojem ekonomika-oblast2.mjs měl hráč jinak hned na všechno a vybíral si jen v 5 misích.
// Díl ze štoly (zdarma) nečeká na nižší stupeň, jinak by se na tvrdé sloji šlo zaseknout.
export const KUPY2 = {
  tavirna2: { cena: { zelezo: 0, med: 4 }, plan: '33', dum: 'tavirna' }, bomba2: { cena: { zelezo: 7, med: 2 }, plan: '34', po: 'pracharna1', dum: 'pracharna', da: { stroj: { bomba: 2 } } }, podvozek2: { cena: { zelezo: 8, med: 1 }, plan: '38', po: 'podvozek', dum: 'strojovna', da: { stroj: { podvozek: 2 } } }, krumpac3: { cena: { zelezo: 0, med: 0 }, plan: '39A', zdarma: true, dum: 'kovarna', da: { naradi: { krumpac: 1 }, stroj: { krumpac: 3 } } },
  hostinec2: { cena: { zelezo: 4, med: 3 }, plan: '41', po: 'hostinec1', dum: 'hostinec' }, rysovna: { cena: { zelezo: 5, med: 2 }, plan: '41', dum: 'rysovna' }, sonar2: { cena: { zelezo: 7, med: 2 }, plan: '43', po: 'sonar', dum: 'strojovna', da: { stroj: { sonar: 2 } } }, tesarna2: { cena: { zelezo: 5, med: 2 }, plan: '43', po: 'tesarna1', dum: 'tesarna', da: { stroj: { tesarna: 2 } } },
  brasnarstvi: { cena: { zelezo: 8, med: 2 }, plan: '47', dum: 'brasnarstvi', da: { stroj: { brasna: 1 } } }, lafeta: { cena: { zelezo: 6, med: 1 }, plan: '47', dum: 'strojovna', da: { stroj: { lafeta: 1 } } }, dilna2: { cena: { zelezo: 8, med: 2 }, plan: '50', po: 'dilna1', dum: 'dilna', da: { stroj: { dilna: 2 } } }, brasnarstvi2: { cena: { zelezo: 8, med: 2 }, plan: '50', po: 'brasnarstvi', dum: 'brasnarstvi', da: { stroj: { brasna: 2 } } }, naloz2: { cena: { zelezo: 0, med: 0 }, plan: '51A', zdarma: true, dum: 'strojovna', da: { stroj: { naloz: 2 } } },
  korunka2: { cena: { zelezo: 7, med: 2 }, plan: '53', po: 'korunka', dum: 'strojovna', da: { stroj: { korunka: 2 } } }, klec2: { cena: { zelezo: 6, med: 1 }, plan: '53', po: 'klec', dum: 'strojovna', da: { stroj: { klec: 2 } } }, rysovna2: { cena: { zelezo: 6, med: 1 }, plan: '57', po: 'rysovna', dum: 'rysovna' }, lafeta2: { cena: { zelezo: 5, med: 2 }, plan: '60', po: 'lafeta', dum: 'strojovna', da: { stroj: { lafeta: 2 } } }, lavka: { cena: { zelezo: 4, med: 2 }, plan: '62', dum: 'mesto' },
};
const VSE = { ...KUPY, ...KUPY2 }; // obě tabulky dohromady; starý kód čte KUPY, nový ať se ptá přes kup(klic)
export const kup = (klic) => VSE[klic], kusuRudy = (m, kov) => (kov === 'zelezo' ? m.zelezo : m.kusy) ?? 0;
// Druhá oblast začíná první výhrou v misi 33 nebo hlouběji (34 jde hrát i před 33): od té chvíle je železo, druhá čtvrť s lampami a její zakázky. Překreslené mise R1 až R8 patří do ní.
const dosel = (hotovo) => Math.max(0, ...Object.keys(hotovo).filter((id) => /^\d+$/.test(id) && hotovo[id]).map(Number)); // nejhlubší vyhraná mise hlavní cesty
export const druhaOblast = (hotovo) => dosel(hotovo) >= 33, oblastMise = (mise) => mise?.oblast ?? (/^B\d/.test(mise?.id) ? +mise.id.slice(1) : /^R/.test(mise?.id) || parseInt(mise?.id) >= 33 ? 2 : 1);
export const LAMPA = 8, LAMP = 10, LAMP2 = 20; // lampy 0 až 9 stojí měď, 10 až 19 v druhé čtvrti železo
export const lampCelkem = (hotovo) => druhaOblast(hotovo) ? LAMP2 : LAMP, cenaLampy = (i) => ({ kov: i >= LAMP ? 'zelezo' : 'med', kusu: LAMPA });
// Těžké mise bez vylepšení skoro nejdou, proto i opakovaná výhra dá trochu mědi. Kdo všechno utratil za lampy, si tak na stavbu vždycky vydělá.
export const OPAKOVANI = 4, prirustek = (zisk, rekord, poprve) => Math.max(poprve ? 0 : OPAKOVANI, zisk - rekord);
export const noveMesto = () => ({ kusy: 0, zelezo: 0, dily: 0, stoji: {}, lampy: [], zakazky: {}, odlozene: [], vymena: true, kniha: {}, tramy: 0, vyrobky: {}, vMisi: {}, brasna: null, pocty: { vrat: 0, zelezo: 0 }, klecRada: [] });
const slouc = (v, d) => { for (const k of ['stroj', 'naradi']) for (const [n, s] of Object.entries(d?.[k] ?? {})) v[k][n] = Math.max(v[k][n] ?? 0, s); };
// Výbava do mise: co stojí, co stroj umí od mise 24, a co v téhle misi mistři půjčí na zkoušku (prinasi).
export const ZAKLAD_STROJE = { vrtak: 0, kanarek: 0, naloz: 0, sonar: 0, dvojice: 0, prach: 0, tyc: 0, kridla: 0 }; // nový stroj neumí ze spojení nic, všechno se odemyká
export function vybava(m, hotovo, mise = null) { const v = { stroj: { ...ZAKLAD_STROJE }, naradi: {} }; for (const [k, x] of Object.entries(VSE)) if (m.stoji[k]) slouc(v, x.da); slouc(v, mise?.prinasi); if (m.stoji.brasnarstvi) v.navic = { [brasna(m)]: 1 }; /* Brašnářství: o kus víc, přičte kusu() v mise.mjs */ return v; }
// Brašnářství: které nářadí má kus navíc. Změnit jde kdykoli zdarma, vybírá se z toho, co hráč má; dokud nevybere, je to krumpáč.
export const brasnaJde = (m) => ['krumpac', 'bomba', 'dynamit', 'tram'].filter((n) => Object.entries(VSE).some(([k, x]) => m.stoji[k] && x.da?.naradi?.[n])), brasna = (m) => { const jde = brasnaJde(m); return jde.includes(m.brasna) ? m.brasna : jde[0] ?? 'krumpac'; };
export function zvolBrasnu(m, druh) { if (!m.stoji.brasnarstvi || !brasnaJde(m).includes(druh)) return false; m.brasna = druh; return true; }
export const pujceno = (m, hotovo, mise) => { const bez = vybava(m, hotovo); return ['stroj', 'naradi'].flatMap((k) => Object.entries(mise?.prinasi?.[k] ?? {}).filter(([n, s]) => (bez[k][n] ?? 0) < s).map(([n, s]) => ({ k, n, s }))); };
// cenaKovu = {zelezo, med} v dílech pro každý nákup, starý i nový; cena = jejich součet, 0 u dílu ze štoly
export const cenaKovu = (klic) => { const x = kup(klic); return x.zdarma ? { zelezo: 0, med: 0 } : x.cena ? { ...x.cena } : { zelezo: 0, med: x.dilu }; }, cena = (klic) => { const c = cenaKovu(klic); return c.zelezo + c.med; };
// Kolik dílů schází z které rudy, a celkem, když se přičtou hotové díly. Hotový díl nahradí měď i železo.
export function chybiNa(m, klic) { const c = cenaKovu(klic), z = (kov) => Math.max(0, c[kov] - Math.floor(kusuRudy(m, kov) / KUSU_NA_DIL)), zelezo = z('zelezo'), med = z('med'); return { zelezo, med, celkem: Math.max(0, zelezo + med - m.dily) }; }
// proč nejde postavit: 'mas' · 'plan' (chybí plánek) · 'po' (chybí nižší stupeň) · 'dily' · null = jde
export function brani(m, hotovo, klic) { const x = kup(klic); if (m.stoji[klic]) return 'mas'; if (!hotovo[x.plan]) return 'plan'; if (x.po && !x.zdarma && !m.stoji[x.po]) return 'po'; return chybiNa(m, klic).celkem ? 'dily' : null; }
// Od druhé oblasti se platí nejdřív rudou a hotové díly se šetří, protože nahradí i železo. V první oblasti jdou díly napřed jako dosud, měď se tam hodí na lampy.
export function postav(m, hotovo, klic) { if (brani(m, hotovo, klic)) return false; const x = kup(klic), c = cenaKovu(klic), rudaNapred = !!x.cena || druhaOblast(hotovo); for (const kov of ['zelezo', 'med']) if (c[kov]) { const zDilu = rudaNapred ? Math.max(0, c[kov] - Math.floor(kusuRudy(m, kov) / KUSU_NA_DIL)) : Math.min(c[kov], m.dily); m.dily -= zDilu; m[kov === 'med' ? 'kusy' : kov] -= (c[kov] - zDilu) * KUSU_NA_DIL; }
  m.stoji[klic] = true; if (x.zdarma) for (const [k, y] of Object.entries(VSE)) if (y.da && pokryva(x.da, y.da)) m.stoji[k] = true; /* díl ze štoly nahradí i nižší stupně téhož, aby je hráč nekupoval zbytečně */ if (klic === 'proud') for (let i = 0; i < LAMP; i++) if (!m.lampy.includes(i)) m.lampy.push(i); return true; }
const pokryva = (a, b) => ['stroj', 'naradi'].every((k) => Object.entries(b[k] ?? {}).every(([n, s]) => (a[k]?.[n] ?? 0) >= s));
// Co v řadě stupňů nabídnout (klice odspodu): díl ze štoly hned, jak na něj je plánek, jinak nejnižší, který nestojí; null = stojí všechno.
export const dalsiStupen = (m, hotovo, klice) => klice.find((k) => kup(k).zdarma && !brani(m, hotovo, k)) ?? klice.find((k) => !m.stoji[k]) ?? null;
// Tavírna 2: 36 kusů mědi za 12 kusů železa, jen když si o to hráč řekne. jdeSmenit = kolikrát.
export const SMENA = { med: 36, zelezo: 12 }, jdeSmenit = (m) => m.stoji.tavirna2 ? Math.floor(m.kusy / SMENA.med) : 0;
export function smen(m) { if (!jdeSmenit(m)) return false; m.kusy -= SMENA.med; m.zelezo = kusuRudy(m, 'zelezo') + SMENA.zelezo; return true; }
export function rozsvit(m, i) { const { kov, kusu: n } = cenaLampy(i); if (m.lampy.includes(i) || i >= LAMP2 || kusuRudy(m, kov) < n) return false; m[kov === 'med' ? 'kusy' : kov] -= n; m.lampy.push(i); return true; }
export const jdePostavit = (m, hotovo) => Object.keys(VSE).filter((k) => !brani(m, hotovo, k));
// Kolik kusů dá mise: 12 jistých za věci, dalších 12 podle toho, kolik rudy vyrubeš; zdvojená ruda z Klece dá nejvýš 6 navíc.
export const zisk = (ruda, celkem, strop = 18) => 12 + Math.min(strop, Math.round(12 * ruda / (celkem || 1))), stropRudy = (klec) => klec >= 2 ? 24 : 18; // Klec 2 zvedne strop z 18 na 24
// Druhá oblast: z jistých 12 kusů je 8 železa a 4 mědi, z rudy stejně tak. Každý kov se počítá podle toho, kolik ho hráč vyrubal; když v desce jeden chybí, bere se podíl z veškeré rudy.
export function ziskKovu(g, mise) { const strop = stropRudy(g.stroj?.klec); if (oblastMise(mise) === 1) return { med: zisk(g.ruda, g.rudaCelkem, strop), zelezo: 0 }; const celkem = g.rudaCelkemKovu ?? {}, podil = (k) => celkem[k] ? g.rudaKovu[k] / celkem[k] : g.rudaCelkem ? g.ruda / g.rudaCelkem : 0; return { med: 4 + Math.min(strop / 3, Math.round(4 * podil('med'))), zelezo: 8 + Math.min(2 * strop / 3, Math.round(8 * podil('zelezo'))) }; }
const soucet = (x) => x.med + x.zelezo, natreti = (n) => ({ med: n - Math.round(2 * n / 3), zelezo: Math.round(2 * n / 3) }), secti = (...a) => ({ med: a.reduce((n, x) => n + x.med, 0), zelezo: a.reduce((n, x) => n + x.zelezo, 0) });
// Co přibude proti rekordu. Opakovaná výhra dá v druhé oblasti aspoň 4 železa, v první 4 mědi jako dosud.
export const prirustekKovu = (zisk, rekord, poprve, mise) => oblastMise(mise) === 1 ? { med: prirustek(zisk.med, rekord.med, poprve), zelezo: 0 } : { med: Math.max(0, zisk.med - rekord.med), zelezo: prirustek(zisk.zelezo, rekord.zelezo, poprve) };
export const rekordKovu = (h, mise) => h?.kovy ? { ...h.kovy } : oblastMise(mise) === 1 ? { med: h?.ruda ?? 0, zelezo: 0 } : natreti(h?.ruda ?? 0);
// Všechno, co výhra změní v postupu: ruda, pečeti, rekord, zakázky. g = hra po závěrečném odstřelu, pred = {id, tahy, kusy, stat, vyrobek} těsně před ním, ukol = splněný Mistrův úkol.
// Vrací totéž, co dosud skládala hra.mjs (součty kusů), a navíc rozpis po kovech.
export function zapisVyhru(m, hotovo, mise, g, { ukol = false, pred }) { const stare = hotovo[mise.id], poprve = !stare, plna = !mise.boss && g.vyrubano >= g.rudaCelkem, z = ziskKovu(g, mise), r = rekordKovu(stare, mise), nove = [poprve, plna && !stare?.klec, ukol && !stare?.ukol], pribylo = prirustekKovu(z, r, poprve, mise), pecet = (n) => oblastMise(mise) === 1 ? { med: n, zelezo: 0 } : natreti(n), zaPeceti = secti(pecet(nove[1] ? m.stoji.klec ? 8 : 4 : 0), pecet(nove[2] ? 4 : 0)), kovy = { med: Math.max(z.med, r.med), zelezo: Math.max(z.zelezo, r.zelezo) };
  m.kusy += pribylo.med + zaPeceti.med; m.zelezo = kusuRudy(m, 'zelezo') + pribylo.zelezo + zaPeceti.zelezo; hotovo[mise.id] = { ruda: soucet(kovy), klec: plna || !!stare?.klec, ukol: ukol || !!stare?.ukol, ...(oblastMise(mise) === 1 ? {} : { kovy }) };
  Object.assign(pred, { plna, vyrubanoKovu: g.vyrubanoKovu }); return { poprve, zisk: soucet(z), rekord: soucet(r), pribylo: soucet(pribylo), zaPeceti: soucet(zaPeceti), ziskKovu: z, rekordKovu: r, pribyloKovu: pribylo, zaPecetiKovu: zaPeceti, plna, ukol, nove, planky: poprve ? planky(mise.id) : [], zakazky: poVyhre(m, hotovo, pred).map((x) => x.co) }; }
// S výrobkem se úkol na tahy v záloze neuzná.
export const uznaUkol = (mise, g) => !(g.vyrobek && mise.ukol?.typ === 'zaloha');

// ---------- zakázky ----------
// kdy: mise, po jejíž výhře se zakázka může objevit · splni: podmínka ve chvíli výhry (g = hra, m = město, h = hotové mise) · dej: kolik kusů odnese
export const ZAKAZKY = [
  { id: 'mech', kdo: 'Zvoník', co: 'Dones měch z třetí mise.', dily: 1, splni: (g, m, h) => !!h['3'] },
  { id: 'zaloha', kdo: 'Hostinský', co: 'Vyhraj s pěti tahy v záloze.', dily: 1, splni: (g) => g && g.tahy >= 5 && !g.vyrobek },
  { id: 'kladivo', kdo: 'Kovářka', co: '30 mědi na nové kladivo. Rozsvítí ti za to jednu lampu.', dily: 2, dej: 30, lampa: true },
  { id: 'nalet', kdo: 'Kovářka', co: 'Slož Letecký nálet, nejsnáz v misi 5.', dily: 1, splni: (g) => g?.stat.dvojic['kanarek+naloz'] > 0 },
  { id: 'plna', kdo: 'Hostinský', co: 'Vyrubej v jedné misi všechnu rudu.', dily: 1, splni: (g) => !!g?.plna },
  { id: 'skaly', kdo: 'Kovářka', co: 'Rozbij osm skal jedním tahem.', dily: 1, splni: (g) => g?.stat.nejTah >= 8 },
  { id: 'kanarci', kdo: 'Holubář', co: 'Vyrob tři kanárky v jedné misi.', dily: 1, splni: (g) => g?.stat.vyrobeno.kanarek >= 3 },
  { id: 'nabity', kdo: 'Tesař', co: 'V jedné misi uvolni dvě věci, nad kterými čeká power-up.', dily: 1, splni: (g) => g?.stat.nabito >= 2 },
  { id: 'beznaradi', kdo: 'Zvoník', co: 'Vyhraj bez nářadí misi, do které sis nějaké vzal.', dily: 2, kdy: '8', splni: (g) => g && !g.stat.naradi && (g.kusy ?? []).length > 0 },
  { id: 'dvojice', kdo: 'Hodinář', co: 'Slož celkem pět různých dvojic.', dily: 1, splni: (g, m) => Object.keys(m.kniha).length >= 5 },
  { id: 'vlny', kdo: 'Učitelka', co: 'Udělej kaskádu o šesti vlnách.', dily: 1, splni: (g) => g?.stat.vlna >= 6 },
  { id: 'pad', kdo: 'Učitelka', co: 'Rozbij šest skal jedním pádem.', dily: 1, kdy: '12', splni: (g) => g?.stat.nejPad >= 6 },
  { id: 'hejno', kdo: 'Holubář', co: 'Slož Hejno: kanárka s kanárkem. Nejsnáz v misi 16.', dily: 1, kdy: '15', splni: (g) => g?.stat.dvojic['kanarek+kanarek'] > 0 },
  { id: 'tramy', kdo: 'Tesař', co: 'Použij trám ve třech vyhraných misích.', dily: 1, kdy: '11', splni: (g, m) => m.tramy >= 3 },
  { id: 'peceti', kdo: 'Učitelka', co: 'Získej dvacet pečetí Plná klec nebo Mistrův úkol.', dily: 2, kdy: '16', splni: (g, m, h) => Object.values(h).reduce((a, x) => a + !!x.klec + !!x.ukol, 0) >= 20 },
  { id: 'kolo', kdo: 'Hodinář', co: 'Vyhraj Zasypané kolo, misi 29, bez nářadí.', dily: 2, kdy: '28', splni: (g) => g?.id === '29' && !g.stat.naradi },
];
// Druhá oblast. Navíc: stoji = co musí v městečku stát · kov = čím se platí dej (jinak měď) · lampa: 2 = rozsvítí lampu v druhé čtvrti. Počítadla přes víc misí drží m.pocty a m.klecRada.
export const ZAKAZKY2 = [
  { id: 'kotva', kdo: 'Zvoník', co: 'Dones kotvu z mise 38.', dily: 1, kdy: '33', splni: (g, m, h) => !!h['38'] },
  { id: 'vratabez', kdo: 'Kovářka', co: 'Vyhraj misi s vraty bez nářadí.', dily: 1, kdy: '36', splni: (g) => g?.stat.vrat > 0 && !g.stat.naradi },
  { id: 'vratapad', kdo: 'Tesař', co: 'Otevři vrata pádem věci, třeba v misi 38.', dily: 1, kdy: '37', splni: (g) => g?.stat.vrata?.pad > 0 },
  { id: 'vratatri', kdo: 'Kovářka', co: 'Otevři troje vrata jedním tahem.', dily: 1, kdy: '40', splni: (g) => g?.stat.nejVrat >= 3 },
  { id: 'zelezo100', kdo: 'Tavič', co: 'Vytluč celkem 100 kusů železa.', dily: 1, kdy: '40', splni: (g, m) => m.pocty?.zelezo >= 100 },
  { id: 'vrataptak', kdo: 'Holubář', co: 'Otevři vrata kanárkem, nejsnáz v misi 42.', dily: 1, kdy: '41', splni: (g) => g?.stat.vrata?.kanarek > 0 },
  { id: 'prekreslene', kdo: 'Kreslířka', co: 'Vyhraj dvě překreslené mise.', dily: 1, kdy: '41', stoji: 'rysovna', splni: (g, m, h) => Object.keys(PREKRESLENE).filter((id) => h[id]).length >= 2 },
  { id: 'svyrobkem', kdo: 'Hostinský', co: 'Vyhraj s výrobkem a nech si aspoň jeden tah.', dily: 1, kdy: '41', stoji: 'hostinec2', splni: (g) => !!g?.vyrobek && g.tahy >= 1 },
  { id: 'vrat30', kdo: 'Kovářka', co: 'Proraz celkem 30 vrat.', dily: 2, kdy: '44', splni: (g, m) => m.pocty?.vrat >= 30 },
  { id: 'trikrat', kdo: 'Učitelka', co: 'Naplň klec ve třech různých misích po sobě.', dily: 1, kdy: '45', splni: (g, m) => m.klecRada?.length >= 3 },
  { id: 'lafetavrat', kdo: 'Strojník', co: 'Otoč Lafetou vrták a otevři jím vrata.', dily: 1, kdy: '47', stoji: 'lafeta', splni: (g) => g?.stat.lafetaVrat > 0 },
  { id: 'nalavku', kdo: 'Zvoník', co: '36 železa na novou lávku. Rozsvítí ti za to jednu lampu.', dily: 2, kdy: '48', dej: 36, kov: 'zelezo', lampa: 2 },
  { id: 'odtah', kdo: 'Prachmistrová', co: 'Odtáhni zapálený sud a rozbij jím pět skal.', dily: 2, kdy: '55', splni: (g) => g?.stat.nejOdtazeny >= 5 },
  { id: 'sudsudem', kdo: 'Prachmistrová', co: 'Zapal sud jiným sudem.', dily: 1, kdy: '57', splni: (g) => g?.stat.sudSudem > 0 },
  { id: 'kridlasudem', kdo: 'Střelmistrová', co: 'Otevři dvoukřídlá vrata sudem.', dily: 1, kdy: '57', splni: (g) => g?.stat.kridlaSudem > 0 },
  { id: 'zavory', kdo: 'Zvoník', co: 'Vyhraj Čtyři závory, misi 64.', dily: 2, kdy: '63', splni: (g, m, h) => !!h['64'] },
];
const VSE_ZAKAZKY = [...ZAKAZKY, ...ZAKAZKY2];
export const zakazekCelkem = (hotovo) => druhaOblast(hotovo) ? VSE_ZAKAZKY.length : ZAKAZKY.length, chybiDodat = (m, z) => z.dej ? Math.max(0, z.dej - kusuRudy(m, z.kov ?? 'med')) : 0; // kolik kusů schází na odevzdání
// na tabuli visí tři, odložené jdou na konec fronty
export const visi = (m, hotovo) => { if (!m.stoji.hostinec1) return []; const o = m.odlozene ?? [], r = (z) => o.indexOf(z.id); return VSE_ZAKAZKY.filter((z) => m.zakazky[z.id] !== 'vzato' && (!z.kdy || hotovo[z.kdy]) && (!z.stoji || m.stoji[z.stoji])).sort((a, b) => r(a) - r(b)).slice(0, 3); };
// vyměnit jde jedna zakázka po každé výhře, zdarma
export function vymen(m, hotovo, id) { const z = visi(m, hotovo); if (!m.vymena || !z.some((x) => x.id === id) || m.zakazky[id] === 'splneno') return false; m.odlozene = [...(m.odlozene ?? []).filter((x) => x !== id), id]; if (visi(m, hotovo).some((x) => x.id === id)) return false; m.vymena = false; zkontroluj(m, hotovo); return true; }
// po výhře: co mise změnila v městečku; vrací nově splněné zakázky
export function poVyhre(m, hotovo, g) { m.vymena = true; for (const k of Object.keys(g.stat.dvojic)) m.kniha[k] = 1; if (g.stat.tramu) m.tramy++; m.pocty = { vrat: (m.pocty?.vrat ?? 0) + (g.stat.vrat ?? 0), zelezo: (m.pocty?.zelezo ?? 0) + (g.vyrubanoKovu?.zelezo ?? 0) }; if (druhaOblast(hotovo) && !/^B\d/.test(g.id)) m.klecRada = g.plna ? [...new Set([...(m.klecRada ?? []), g.id])].slice(-3) : []; return zkontroluj(m, hotovo, g); }
export function zkontroluj(m, hotovo, g = null) { return visi(m, hotovo).filter((z) => m.zakazky[z.id] !== 'splneno' && z.splni?.(g, m, hotovo) && (m.zakazky[z.id] = 'splneno')); }
// Lampa slíbená za zakázku: první zhasnutá ve své čtvrti, a když už tam svítí všechny, první ve druhé. undefined = svítí všechno, na co hráč zatím dosáhne.
const lampaZa = (m, hotovo, z) => { if (!z.lampa) return undefined; const vse = Array.from({ length: lampCelkem(hotovo) }, (_, k) => k).filter((k) => !m.lampy.includes(k)); return vse.find((k) => k >= LAMP === (z.lampa === 2)) ?? vse[0]; };
const SLIB_LAMPY = ' Rozsvítí ti za to jednu lampu.';
export const textZakazky = (m, hotovo, z) => z.lampa && lampaZa(m, hotovo, z) === undefined ? z.co.replace(SLIB_LAMPY, '') : z.co; // co má stát na tabuli; lampu slíbí, jen když je co rozsvítit
export function vezmi(m, hotovo, id) { const z = visi(m, hotovo).find((x) => x.id === id); if (!z) return false; if (z.dej) { if (chybiDodat(m, z)) return false; m[z.kov ?? 'kusy'] -= z.dej; } else if (m.zakazky[id] !== 'splneno') return false; m.zakazky[id] = 'vzato'; m.dily += z.dily; const i = lampaZa(m, hotovo, z); if (i !== undefined) m.lampy.push(i); zkontroluj(m, hotovo); return true; }
export const planky = (idMise) => Object.keys(VSE).filter((k) => VSE[k].plan === idMise);

// ---------- Rýsovna: překreslené mise ----------
// Desky leží v mise2.mjs pod id R1 až R8, hlavní cesta je vynechává. Tady je jen to, který stupeň Rýsovny kterou otevře a podle které staré mise je nakreslená. Výhra se zapisuje do hotovo pod stejným id a platí jako mise druhé oblasti.
// Předlohy jsou samé mise z hlavní cesty, takže je v té době má hotové každý. R1–R4 dostanou vrata, R5–R8 i sudy.
export const PREKRESLENE = { R1: { dum: 'rysovna', puvodni: '9' }, R2: { dum: 'rysovna', puvodni: '14' }, R3: { dum: 'rysovna', puvodni: '16' }, R4: { dum: 'rysovna', puvodni: '22' }, R5: { dum: 'rysovna2', puvodni: '11' }, R6: { dum: 'rysovna2', puvodni: '18' }, R7: { dum: 'rysovna2', puvodni: '25' }, R8: { dum: 'rysovna2', puvodni: '31' } };
export const prekreslene = (m) => Object.keys(PREKRESLENE).filter((id) => m.stoji[PREKRESLENE[id].dum]); // které jsou otevřené, všechny naráz a v libovolném pořadí

// ---------- výrobky ----------
// m.vyrobky = {druh: kolik leží doma} · m.vMisi = {id mise: druh}, co je zrovna v rozehrané misi. Domy bez stoji má hráč od začátku. od = mise, od které jde vyrobit (stačí mít vyhranou předchozí nebo kteroukoli další na hlavní cestě).
export const CENA_VYROBKU = 12, VYROBKY = {
  svacina: { jmeno: ['Svačina', 'Svačinu'], popis: 'Dva tahy navíc.', dum: 'hostinec', stoji: 'hostinec2', od: 42 },
  mazivo: { jmeno: ['Mazivo', 'Mazivo'], popis: 'První vrták vezme dvě řady místo jedné.', dum: 'strojovna', od: 44 },
  olej: { jmeno: ['Olej na panty', 'Olej na panty'], popis: 'Vyber vrata a otevře je i obyčejné spojení.', dum: 'kovarna', stoji: 'kovarna1', od: 48 },
  vydreva: { jmeno: ['Výdřeva', 'Výdřevu'], popis: 'Jednou vrátíš poslední tah.', dum: 'tesarna', stoji: 'tesarna1', od: 50 },
  bedna: { jmeno: ['Bedna ze skladu', 'Bednu ze skladu'], popis: 'Do skály ti přibude nálož. Vykopej si ji.', dum: 'vez', od: 52 },
  cocka: { jmeno: ['Barvicí čočka', 'Barvicí čočku'], popis: 'Jednou přebarvíš tři kameny, jak chceš.', dum: 'dilna', stoji: 'dilna1', od: 54 },
  kara: { jmeno: ['Sud na káře', 'Sud na káře'], popis: 'Vyber sloupec a spadne do něj sud s jedním nábojem.', dum: 'pracharna', stoji: 'pracharna1', od: 58 },
  kyselina: { jmeno: ['Kapka kyseliny', 'Kapku kyseliny'], popis: 'Třem skalám ubere po ráně. Vrata neotevře.', dum: 'tavirna', od: 62 },
};
const BEZ_VYROBKU = ['39', '51', '64'];
// proč nejde vyrobit: 'hostinec' (nestojí Hostinec 2) · 'mise' (ještě brzy) · 'dum' (nestojí dům) · 'med' (málo mědi) · null = jde
export function braniVyrobit(m, hotovo, druh) { const x = VYROBKY[druh]; if (!m.stoji.hostinec2) return 'hostinec'; if (dosel(hotovo) < x.od - 1) return 'mise'; if (x.stoji && !m.stoji[x.stoji]) return 'dum'; return m.kusy < CENA_VYROBKU ? 'med' : null; }
export function vyrob(m, hotovo, druh) { if (braniVyrobit(m, hotovo, druh)) return false; m.kusy -= CENA_VYROBKU; m.vyrobky = { ...m.vyrobky, [druh]: (m.vyrobky?.[druh] ?? 0) + 1 }; return true; }
// proč nejde vzít do nové mise: 'mise' (první oblast, tvrdé sloje a mise 64 jsou bez výrobků) · 'nema' (doma žádný neleží) · 'zbytecny' (olej do mise bez vrat) · null = jde
export function braniVzit(m, mise, druh) { if (oblastMise(mise) < 2 || mise.sloj || BEZ_VYROBKU.includes(mise.id)) return 'mise'; if (!(m.vyrobky?.[druh] > 0)) return 'nema'; return druh === 'olej' && !/[#=%]/.test((mise.mapa ?? []).join('')) ? 'zbytecny' : null; }
// Jediný krok spotřeby: volá se po každé odehrané akci, hned po změně g.stav. První tah výrobek odečte, prohra ho vrátí, výhra ho nechá propadnout; opakované volání nic nezmění.
// false = výrobek se nepodařilo odečíst (doma už není). Nestane se, když se mise zakládá jen s tím, co pustil braniVzit.
export function vyrobekPoTahu(m, id, g) { if (g.stav === 'prohra') { vratVyrobek(m, id); return true; } const druh = g.vyrobek?.druh; if (m.vMisi?.[id] !== druh) vratVyrobek(m, id); if (druh && m.vMisi?.[id] !== druh) { if (!(m.vyrobky?.[druh] > 0)) return false; m.vyrobky = { ...m.vyrobky, [druh]: m.vyrobky[druh] - 1 }; m.vMisi = { ...m.vMisi, [id]: druh }; } if (g.stav === 'vyhra') propadne(m, id); return true; }
const propadne = (m, id) => { const { [id]: druh, ...zbytek } = m.vMisi ?? {}; m.vMisi = zbytek; return druh ?? null; };
export function vratVyrobek(m, id) { const druh = propadne(m, id); if (druh) m.vyrobky = { ...m.vyrobky, [druh]: (m.vyrobky?.[druh] ?? 0) + 1 }; return druh; }
// Po každém smazání rozehrané desky (nový začátek, změněná nebo poškozená deska) i po načtení: výrobek z mise, která už rozehraná není, se vrátí domů.
export function srovnejVyrobky(m, rozehrane) { return Object.keys(m.vMisi ?? {}).filter((id) => !rozehrane?.[id]).map((id) => vratVyrobek(m, id)); }

// ---------- co hráči říct ----------
export const JMENA = { vrtak1: ['Vrták', 'Vrták'], kanarek1: ['Kanárek', 'Kanárka'], naloz1: ['Nálož', 'Nálož'], dvojice1: ['Spřáhlo', 'Spřáhlo'], dvojice2: ['Spřáhlo 2', 'Spřáhlo 2'], prach: ['Jemný prach', 'Jemný prach'], tyc: ['Dlouhá tyč', 'Dlouhou tyč'], kridla: ['Silná křídla', 'Silná křídla'], hostinec1: ['Hostinec', 'Hostinec'], kovarna1: ['Kovárna', 'Kovárnu'], pracharna1: ['Prachárna', 'Prachárnu'], tesarna1: ['Tesárna', 'Tesárnu'], dilna1: ['Dílna střelmistra', 'Dílnu střelmistra'], kovarna2: ['Krumpáč 2', 'Krumpáč 2'], vez2: ['Těžní věž 2', 'Těžní věž 2'], sonar: ['Sonar', 'Sonar'], klec: ['Klec', 'Klec'], kanarek2: ['Kanárek 2', 'Kanárka 2'], vrtak2: ['Kalená hlavice', 'kalenou hlavici'], korunka: ['Korunka', 'Korunku'], podvozek: ['Podvozek', 'Podvozek'], proud: ['Kolo na těžní věži', 'kolo na těžní věž'],
  tavirna2: ['Tavírna 2', 'Tavírnu 2'], bomba2: ['Silná bomba', 'Silnou bombu'], podvozek2: ['Podvozek 2', 'Podvozek 2'], krumpac3: ['Širší krumpáč', 'Širší krumpáč'], hostinec2: ['Hostinec 2', 'Hostinec 2'], rysovna: ['Rýsovna', 'Rýsovnu'], sonar2: ['Sonar 2', 'Sonar 2'], tesarna2: ['Tesárna 2', 'Tesárnu 2'], brasnarstvi: ['Brašnářství', 'Brašnářství'], lafeta: ['Lafeta', 'Lafetu'], dilna2: ['Dílna střelmistra 2', 'Dílnu střelmistra 2'], brasnarstvi2: ['Brašnářství 2', 'Brašnářství 2'], naloz2: ['Silnější nálož', 'Silnější nálož'], korunka2: ['Korunka 2', 'Korunku 2'], klec2: ['Klec 2', 'Klec 2'], rysovna2: ['Rýsovna 2', 'Rýsovnu 2'], lafeta2: ['Lafeta 2', 'Lafetu 2'], lavka: ['Železná lávka', 'Železnou lávku'] };
// Jedna věta o tom, co nákup druhé oblasti dá.
export const POPIS = { tavirna2: 'Z 36 kusů mědi vytavíš 12 kusů železa, kdykoli si řekneš.', bomba2: 'Bomba ubere skále i vratům dvě rány místo jedné.', podvozek2: 'Věc při pádu udeří i do sousedních sloupců, o 1 slaběji.', krumpac3: 'Krumpáč vezme tři pole v řadě.', hostinec2: 'V domech ti vyrobí pomůcky. Jednu smíš vzít do mise.', rysovna: 'Otevře čtyři staré mise, překreslené s vraty.', sonar2: 'Barvu pro sonar si vybereš sám.', tesarna2: 'Na trám odložíš i sud nebo power-up.', brasnarstvi: 'Vybrané nářadí o kus víc a výtah po pěti tazích místo šesti.', lafeta: 'Jednou za misi otočíš hotový vrták. Nestojí to tah.', dilna2: 'Dynamit pustíš do sloupce, nebo do řady.', brasnarstvi2: 'Od druhého příjezdu výtahu použiješ v tahu dva kusy.', naloz2: 'Nálož ubere skále i vratům dvě rány.', korunka2: 'Korunka ubere ránu i dvěma skalám vedle.', klec2: 'Ruda z pádu se počítá třikrát a uneseš jí víc.', rysovna2: 'Otevře další čtyři staré mise, tentokrát se sudy.', lafeta2: 'Vrták otočíš dvakrát za misi.', lavka: 'Nová cesta v městečku a po ní dva noví lidé.' };
export const sklonuj = (n, a, b, c) => `${n === 0 ? 0 : n} ${n === 1 ? a : n >= 2 && n <= 4 ? b : c}`, dilu = (n) => n === 0 ? 'žádný díl' : sklonuj(n, 'díl', 'díly', 'dílů'), kusu = (n) => sklonuj(n, 'kus', 'kusy', 'kusů');
export const maDilu = (m) => m.dily + Math.floor(m.kusy / KUSU_NA_DIL);
// cena slovy: '4 díly', '5 dílů železa a 2 díly mědi', u štoly 'díly máš ze štoly'; chybiText říká, co ještě přinést
const dvaKovy = (x) => [x.zelezo && `${dilu(x.zelezo)} železa`, x.med && `${dilu(x.med)} mědi`].filter(Boolean).join(' a ');
export const cenaText = (klic) => { const x = kup(klic); return x.zdarma ? 'díly máš ze štoly' : x.cena ? dvaKovy(x.cena) : dilu(x.dilu); }, chybiText = (m, klic) => { const c = chybiNa(m, klic); return !c.celkem ? '' : !kup(klic).cena || m.dily ? dilu(c.celkem) : dvaKovy(c); };
// nejbližší stavba, na kterou má hráč plánek, ale ještě ne díly
export function nejbliz(m, hotovo) { const k = Object.keys(VSE).filter((x) => brani(m, hotovo, x) === 'dily').sort((a, b) => cena(a) - cena(b))[0]; if (!k) return null; const chybi = chybiNa(m, k); return { klic: k, ma: cena(k) - chybi.celkem, chce: cena(k), chybi }; }
// převod postupu z doby, kdy výbavu dávaly přímo mise: co už hráč používal, to stojí; Hostinec si postaví sám
export function prevedStary(hotovo, med) { const m = noveMesto(); for (const [k, x] of Object.entries(KUPY)) if (hotovo[x.plan] && !['hostinec1', 'proud'].includes(k)) m.stoji[k] = true; m.kusy = Math.max(0, Math.min(120, Math.floor(Number(med)) || 0)); return m; }
const objekt = (x) => x && typeof x === 'object' && !Array.isArray(x) ? x : {}, cislo = (x) => Number.isFinite(x) && x > 0 ? Math.floor(x) : 0;
const vyber = (x, f) => Object.fromEntries(Object.entries(objekt(x)).filter(([k, v]) => f(v, k))), pole = (x) => Array.isArray(x) ? x : [];
export function opravMesto(x) { const n = noveMesto(), s = objekt(x), p = objekt(s.pocty); return { ...n, ...s, kusy: cislo(s.kusy), zelezo: cislo(s.zelezo), dily: cislo(s.dily), tramy: cislo(s.tramy), stoji: objekt(s.stoji), zakazky: vyber(s.zakazky, (v) => v === 'splneno' || v === 'vzato'), kniha: objekt(s.kniha), lampy: [...new Set(pole(s.lampy))].filter((i) => Number.isInteger(i) && i >= 0 && i < LAMP2), odlozene: pole(s.odlozene), vyrobky: Object.fromEntries(Object.keys(VYROBKY).map((d) => [d, cislo(objekt(s.vyrobky)[d])]).filter(([, v]) => v)), vMisi: vyber(s.vMisi, (v) => typeof v === 'string' && Object.hasOwn(VYROBKY, v)), brasna: typeof s.brasna === 'string' ? s.brasna : null, pocty: { vrat: cislo(p.vrat), zelezo: cislo(p.zelezo) }, klecRada: pole(s.klecRada).filter((i) => typeof i === 'string') }; }
// Uložení verze 4: dvě rudy a výrobky. u = celé uložení už převedené na verzi 3, verze = jakou mělo při načtení. Starý postup má železo 0 a nic neztratí; poškozené části se opraví, ostatní zůstanou.
export function prevedUlozeni(u, verze = u.verze ?? 1) { u.mesto = opravMesto(u.mesto); if (!(verze >= 4)) Object.assign(u.mesto, { zelezo: 0, vyrobky: {}, vMisi: {} }); u.hotovo = objekt(u.hotovo);
  for (const [id, h] of Object.entries(u.hotovo)) { const x = objekt(h), k = objekt(x.kovy), mise = { id }; if (!h) { delete u.hotovo[id]; continue; } const kovy = oblastMise(mise) === 1 ? null : x.kovy ? { med: cislo(k.med), zelezo: cislo(k.zelezo) } : natreti(cislo(x.ruda)); u.hotovo[id] = { ...x, ruda: kovy ? soucet(kovy) : cislo(x.ruda), ...(x.klec === undefined ? {} : { klec: !!x.klec }), ...(x.ukol === undefined ? {} : { ukol: !!x.ukol }), ...(kovy ? { kovy } : {}) }; }
  srovnejVyrobky(u.mesto, u.rozehrane = objekt(u.rozehrane)); u.verze = 4; return u; }
export { objekt };
