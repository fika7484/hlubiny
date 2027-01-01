// Tabulka překážek: jeden řádek = jedna překážka. Karta před první misí, téma v návodu, řádek v seznamu Co je v misi, karta po podržení prstu, druh cíle i obrázky do paměti se skládají odsud.
// Nová překážka = nový řádek na konec. Co dělá na desce, je v jadro.mjs. V misi se zapíše polem prekazky, viz níž; písmena mapy zůstávají surovinám.
//   klíč: karta má jméno novinka-<klíč>, karta cíle novinka-cil-<typ> · jm: celé jméno · kratce: na dlaždici v návodu, nejvýš 9 znaků · rodina: klíč do RODINY · veta: jedna věta do seznamu, neradí řešení
//   jen: karta se před misí ukáže jen v oblasti s tímhle číslem (kdo je dál, překážku dávno zná)
//   mise(m, z): je v misi m? z = mapa mise v jednom řetězci · lezi(m, z): totéž pro seznam, když se karta váže na něco jiného · pole(x, v): je na poli x? v = věc, která na něm leží. Obojí se nepíše u překážek z pole prekazky, ty se poznají samy.
//   deska: jaká skála z překážky na desce bude, { t: kolik ran, … } · vrstva: obrázek, který se kreslí přes skálu, nebo funkce (skála) => [obrázky odspodu] · podklad: 'hlina' | 'kamen' | 'zadny' (celou se kreslí sama, pod ní je prázdno), která skála je pod ní (jinak podle tvrdosti) · obrazky: co má být v paměti
//   sloup: true = stojí od zapsaného pole až na dno, každé pole ví, kolik jich stojí (t) a kolikáté je ode dna (patro)
//   jenNavod: true = karta se před misí sama neukáže, jen v návodu a po podržení prstu
//   naKameni: true = neleží ve skále, ale na barevném kameni
//   uprav(údaje pole, mise, jméno pole): zkontroluje a doplní zápis jednoho pole · tvar: [šířka, výška], když zabírá víc polí; zapisuje se levý horní roh a každé pole dostane roh (pořadí) a velka (číslo kusu) · skryva: smí v ní být ukrytý power-up (písmeno mapy pod ní) · bezRudy: nesmí ležet na rudě · vNavodu: false = v kapitole Překážky nemá dlaždici
//   da, dar: co mise může půjčit a [jméno, co to umí] na úvodní kartu, jen u věci, kterou zatím neprodává žádný nákup
//   karta a ukazky: viz vysvetleni.mjs · cil: { typ, obr, jm, delej, kolik(n), karta, ukazky } druh cíle, který překážka přinesla; u suroviny stačí typ a karta
import { KOVY, SUROVINY } from './suroviny.js';
export const RODINY = { brani: 'BRÁNÍ', pomaha: 'POMÁHÁ', poradi: 'HÝBE SE', cil: 'ÚKOL', ruda: 'RUDA' };

// ---------- zápis mise ----------
// Suroviny v mapě: mise smí mít rudy: [až tři suroviny]. První má písmena H a K, druhá e a E, třetí g a G, vždy v hlíně a v kameni. Bez toho pole platí znaky z tabulky surovin.
export const PISMENA_RUD = ['HK', 'eE', 'gG'];
// { písmeno: { kov, t: tvrdost skály } }
export function rudyMise(m) { const o = {}, pridej = (kov, p) => [...(p ?? '')].forEach((c, i) => { o[c] = { kov, t: i + 1 }; }); if (!m?.rudy) { for (const k of KOVY) pridej(k, SUROVINY[k].znaky); return o; }
  if (!Array.isArray(m.rudy) || !m.rudy.length || m.rudy.length > PISMENA_RUD.length || new Set(m.rudy).size !== m.rudy.length) throw new Error('rudy: jedna až tři různé suroviny'); m.rudy.forEach((k, i) => { if (!SUROVINY[k]) throw new Error(`neznámá surovina ${k}`); pridej(k, PISMENA_RUD[i]); });
  const cizi = PISMENA_RUD.slice(m.rudy.length).join('').split('').find((c) => c && m.mapa.some((r) => r.includes(c))); if (cizi) throw new Error(`písmeno ${cizi} nemá v rudy surovinu`); return o; }
// Nové překážky: prekazky: { klíč: [[sloupec, řádek], …] }, stejně jako křídla a sudy. Pole smí být v mapě jen skála, volné pole nebo tečka; třetí údaj [sloupec, řádek, { … }] přepíše vlastnosti pro jedno pole.
// Vrátí [{ i: číslo pole, x: co na něm leží navíc }] pro jádro.
export const polePrekazek = (m) => Object.entries(m.prekazky ?? {}).flatMap(([k, pole]) => { const P = PREKAZKY[k]; if (!P?.deska) throw new Error(`neznámá překážka ${k}`); return pole.flatMap(([x, y, o = {}], n) => { const [sir, vys] = P.obdelnik ? [o.w, o.h ?? 1] : P.tvar ?? [1, 1]; if (!(x >= 0 && x + sir <= 9 && y >= 0 && y + vys <= 9)) throw new Error(`${k}: pole [${x},${y}] je mimo desku`); if (P.sloup) { P.uprav(o, m, `${k} na [${x},${y}]`, y); return Array.from({ length: 9 - y }, (_, r) => ({ i: (y + r) * 9 + x, x: { t: 9 - y, max: 9 - y, prekazka: k, patro: 9 - y - r } })); } const d = { ...P.deska, ...(P.uprav ? P.uprav(o, m, `${k} na [${x},${y}]`, y, x) : o) }; if (P.naKameni) return [{ i: y * 9 + x, x: d, naKameni: k }]; return Array.from({ length: sir * vys }, (_, r) => ({ i: (y + Math.floor(r / sir)) * 9 + x + r % sir, x: { ...d, max: d.max ?? d.t, prekazka: k, ...(P.tvar ? { velka: n, roh: r } : {}), ...(P.obdelnik ? { kus: n, ...(o.titan?.some(([a, b]) => b * sir + a === r) ? { zilka: true } : {}) } : {}) } })); }); });

// ---------- barevná drúza ----------
// Malá, jedno pole a jedna barva: prekazky: { druza: [[sloupec, řádek, { barva: 0 až 4 }], …] }
// Velká 2 × 2, čtyři krystaly čtyř různých barev: velkaDruza: [[sloupec, řádek, { barvy: [levý horní, pravý horní, levý dolní, pravý dolní] }], …], sloupec a řádek je levý horní roh.
// Barvy jdou jako v mapě: 0 modrá (m), 1 zelená (z), 2 žlutá (y), 3 fialová (f), 4 červená (c).
export const BARVY_DRUZ = [['modra', 'modrou', 'modré', 'modrých'], ['zelena', 'zelenou', 'zelené', 'zelených'], ['zluta', 'žlutou', 'žluté', 'žlutých'], ['fialova', 'fialovou', 'fialové', 'fialových'], ['cervena', 'červenou', 'červené', 'červených']];
// Devět obrázků: krystal se znakem v pěti barvách (společný pro malou i velkou), lůžko malé, lůžko velké přes 2 × 2 pole, prázdné místo po krystalu a prasknutí. Dokud nejsou nakreslené, kreslí je druza.mjs náhradou; pak stačí dát u obou drúz obrazky: OBRAZKY_DRUZ.
export const obrKrystalu = (c) => `krystal-${BARVY_DRUZ[c][0]}`, LUZKO = 'druza-luzko', LUZKO_VELKE = 'velka-luzko', PRAZDNY = 'krystal-prazdny', PRASKNUTI = 'krystal-prasknuti', OBRAZKY_DRUZ = [...BARVY_DRUZ.keys()].map(obrKrystalu).concat(LUZKO, LUZKO_VELKE, PRAZDNY, PRASKNUTI);
// Ikona do karet a cílů se skládá z nich (druza.mjs), kreslit ji není potřeba.
export const ikonaDruzy = (c) => `ikona-druza-${BARVY_DRUZ[c][0]}`, IKONA_VELKE = 'ikona-velka-druza', IKONA_DRUZ = 'ikona-druzy' /* víc barev: cíl, kterému na barvě nezáleží */, IKONY_DRUZ = [...BARVY_DRUZ.keys()].map(ikonaDruzy).concat(IKONA_VELKE, IKONA_DRUZ);
const barvaMise = (c, m) => Number.isInteger(c) && c >= 0 && c < (m.barev ?? 5), jen = (o, klic, kde) => { const cizi = Object.keys(o).filter((k) => k !== klic); if (cizi.length) throw new Error(`${kde}: neznámý údaj ${cizi.join(', ')}`); };
function upravDruzu(o, m, kde) { jen(o, 'barva', kde); if (!barvaMise(o.barva, m)) throw new Error(`${kde}: barva ${o.barva} není mezi barvami mise`); return { barva: o.barva }; }
function upravVelkou(o, m, kde) { jen(o, 'barvy', kde); const b = o.barvy; if (!Array.isArray(b) || b.length !== 4 || new Set(b).size !== 4) throw new Error(`${kde}: barvy musí být čtyři různé`); const zla = b.find((c) => !barvaMise(c, m)); if (zla !== undefined) throw new Error(`${kde}: barva ${zla} není mezi barvami mise`); return { barvy: b.slice() }; }
// ---------- řetěz ----------
// Kámen na řetězu: prekazky: { retez: [[sloupec, řádek, { barva: 0 až 4, skupina: 1 }], …] }, obojí nepovinné. Na tečce bez barvy ji vybere rozložení, na písmenu kamene platí jeho barva.
// Stejná skupina = jeden dlouhý řetěz přes dva až osm kamenů. Povolí-li jeden, povolí všechny.
function upravRetez(o, m, kde) { const cizi = Object.keys(o).filter((k) => !['barva', 'skupina'].includes(k)); if (cizi.length) throw new Error(`${kde}: neznámý údaj ${cizi.join(', ')}`); if (o.barva !== undefined && !barvaMise(o.barva, m)) throw new Error(`${kde}: barva ${o.barva} není mezi barvami mise`); if (o.skupina !== undefined) { const n = m.prekazky.retez.filter((q) => q[2]?.skupina === o.skupina).length; if (!Number.isInteger(o.skupina) || n < 2 || n > 8) throw new Error(`${kde}: dlouhý řetěz spojuje dva až osm kamenů se stejným číslem skupina`); } return { ...o }; }
const maRetez = (dlouhy) => (m) => !!m.prekazky?.retez?.some((r) => (r[2]?.skupina !== undefined) === dlouhy);
export const RETEZ = 'retez', IKONA_RETEZU = 'ikona-retez', IKONA_DLOUHEHO = 'ikona-dlouhy-retez';
// ---------- zhaslá chodba ----------
// Tma není překážka na poli, ale nad deskou, proto má vlastní zápis: tma: [[sloupec, řádek], …], jen na obyčejné skále a rudě, i s power-upem nebo sudem uvnitř.
// Lampa: prekazky: { lampa: [[sloupec, řádek], …] }, tři dílky, každá rána rozsvítí jeden.
export const TMA = 'tma', obrLampy = (sviti) => `lampa${sviti}`;
function upravLampu(o, m, kde) { jen(o, null, kde); return {}; }
// ---------- zatopené patro ----------
// voda: 4 = kolik spodních řad je zatopených, nebo nádrže voda: [[od sloupce, do sloupce (ten už ne), řad], …]. Nahoře zůstanou aspoň tři suché řady. Vrátí vždycky seznam nádrží.
export function upravVodu(v) { const n = Array.isArray(v) ? v : [[0, 9, v]]; let kam = 0; for (const [od, po, rad] of n) { if (!(od === kam && po > od && po <= 9 && Number.isInteger(rad) && rad >= 0 && rad <= 6)) throw new Error('voda: nádrže musí jít za sebou přes celou desku a mít nejvýš šest zatopených řad'); kam = po; } if (kam !== 9) throw new Error('voda: nádrže nepokryjí celou desku'); return n; }
// Výpusť: prekazky: { vypust: [[sloupec, řádek, { t: kolik ran, rad: o kolik řad voda klesne }], …] }, patří nádrži svého sloupce.
function upravVypust(o, m, kde) { const cizi = Object.keys(o).filter((k) => !['t', 'rad'].includes(k)); if (cizi.length) throw new Error(`${kde}: neznámý údaj ${cizi.join(', ')}`); if (!m.voda) throw new Error(`${kde}: výpusť bez vody nemá smysl`); if (!(Number.isInteger(o.rad) && o.rad >= 1 && o.rad <= 6) || ![1, 2, 3].includes(o.t ?? 1)) throw new Error(`${kde}: výpusť má číslo 1 až 6 a vydrží jednu až tři rány`); return { t: o.t ?? 1, max: o.t ?? 1, rad: o.rad }; }
export const VYPUST = 'vypust', IKONA_NADRZI = 'ikona-nadrze', IKONA_PRACHU = 'ikona-mokry-prach';
// ---------- mrazivá puklina ----------
// prekazky: { puklina: [[sloupec, řádek, { cesta: [[s, r], …], uvnitr: 'naloz', led: 2 }], …] }. cesta = nejvýš šest polí, kudy půjde mráz, první vedle pukliny a každé další vedle předchozího; cesty se nekříží. uvnitr = power-up, který po ní zbude (jinak nálož). led = kolik prvních polí cesty je zmrzlých od začátku.
const POWERUPY_PUKLINY = ['vrtak', 'kanarek', 'naloz', 'sonar', 'blesk'];
function upravPuklinu(o, m, kde, y, x) { const cizi = Object.keys(o).filter((k) => !['cesta', 'uvnitr', 'led', 'smer'].includes(k)); if (cizi.length) throw new Error(`${kde}: neznámý údaj ${cizi.join(', ')}`); const c = o.cesta, vedle = ([a, b], [s, r]) => Math.abs(a - s) + Math.abs(b - r) === 1; if (m.voda) throw new Error(`${kde}: puklina a voda se v jedné misi nepotkají`);
  if (!Array.isArray(c) || !c.length || c.length > 6 || !c.every(([s, r], n) => s >= 0 && s < 9 && r >= 0 && r < 9 && vedle([s, r], n ? c[n - 1] : [x, y]))) throw new Error(`${kde}: cesta má jedno až šest polí, první vedle pukliny a každé další vedle předchozího`); const vse = m.prekazky.puklina.flatMap((p) => [[p[0], p[1]], ...(p[2]?.cesta ?? [])]).map(String); if (new Set(vse).size !== vse.length) throw new Error(`${kde}: cesty se nesmí křížit`);
  if (!POWERUPY_PUKLINY.includes(o.uvnitr ?? 'naloz')) throw new Error(`${kde}: neznámý power-up ${o.uvnitr}`); if (!(Number.isInteger(o.led ?? 0) && (o.led ?? 0) >= 0 && (o.led ?? 0) <= c.length)) throw new Error(`${kde}: led smí být jen na cestě`); return { uvnitr: o.uvnitr ?? 'naloz', ...(o.uvnitr === 'vrtak' ? { smer: o.smer ?? 's' } : {}) }; }
export const obrPukliny = (t) => `puklina${t}`, LED_KAMEN = 'led-na-kameni', BILY_KAMEN = 'zbelaly-kamen', JINOVATKA = 'jinovatka', IKONA_ZMRZLEHO = 'ikona-zmrzly';
// ---------- ledový krápník ----------
// Sloup ledu ode dna: prekazky: { krapnik: [[sloupec, řádek vršku], …] }, vysoký tři až šest polí.
function upravKrapnik(o, m, kde, y) { jen(o, null, kde); if (9 - y < 3 || 9 - y > 6) throw new Error(`${kde}: krápník má tři až šest polí, tenhle má ${9 - y}`); }
export const LED_VRSEK = 'krapnik-vrsek', LED_STRED = 'krapnik-stred', LED_STRED2 = 'krapnik-stred2', LED_PATA = 'krapnik-pata', IKONA_KRAPNIKU = 'ikona-krapnik';
// ---------- pýchavka ----------
// prekazky: { pychavka: [[sloupec, řádek], …] }, houby: [[sloupec, řádek], …] = kameny zarostlé už od začátku mise. Směr fouknutí a let výtrusů jsou v jadro.mjs (drahaVytrusu).
// ---------- zlato na lanech a Náhon (zóna 9) ----------
// Koše: kose: [[sloupec, { skoby: [[x, y], …], zlato: 6 }], …]. Koš visí v horních dvou řadách, skoby dá do desky jádro (řádek skoba), tři nebo čtyři, každá v jiném sloupci.
// Náhon: stavidla: [[x, y]], sita: [[x, y]] (značky na poli, i pod skálou) a prekazky: { pisek: [[x, y, { t: 1 až 3 }]] }.
export const SKOBA = 'skoba', KOS = 'kos-se-zlatem', PISEK = 'zlaty-pisek', IKONA_NAHONU = 'ikona-nahon';
function upravPisek(o, m, kde) { jen(o, 't', kde); const t = o.t ?? 1; if (!(Number.isInteger(t) && t >= 1 && t <= 3)) throw new Error(`${kde}: písek vězí ve skále na 1 až 3 rány`); return { t }; }
// ---------- žulový kvádr a znělec (zóna 11) ----------
// prekazky: { kvadr: [[x, y, { w: 4, h: 5, titan: [[0, 1]] }]] }, x a y = levý horní roh, titan = žilky [sloupec, řádek] uvnitř kvádru. Půlení je v jadro.mjs (stipni), obdélníky drží g.kvadry.
const DILY_VLACKU = ['v', 's'].flatMap((s) => ['kolej', 'vozik', 'sprahlo'].map((n) => `vlacek-${n}-${s}`)), OBRAZKY_VLACKU = ['ikona-vlacek', 'vlacek-krizovatka', ...DILY_VLACKU, ...['konec', 'prerus', 'tunel', 'sipka'].flatMap((n) => ['vlevo', 'vpravo', 'nahore', 'dole'].map((s) => `vlacek-${n}-${s}`))];
export const IKONA_VLACKU = 'ikona-vlacek', IKONA_KVADRU = 'ikona-kvadr', ZULA = 'zula', ZNELEC = 'znelec', IKONA_DREZINY = 'ikona-drezina', BALVAN = 'visuty-balvan', JEZEK = 'jezek-hrebiky', PEC = 'pec', IKONA_PECE = 'ikona-pec', IKONA_KOVADLINY = 'ikona-kovadlina', IKONA_DVOJCETE = 'ikona-dvojce', IKONA_SKLA = 'ikona-sklo', PATRO = 'patro', SKEBLE = 'skeble1', KRAB = 'krab-zelezo', IKONA_BOJE = 'ikona-boje', IKONA_KOMETY = 'ikona-kometa', IKONA_KRATERU = 'krater-dopadu', IKONA_SOUHVEZDI = 'ikona-souhvezdi', KAPKA_KOVU = 'zhava-kapka', KELIMEK = 'kelimek' /* za ním počet ok, pomlčka a kolik jich je plných */, FORMA = 'forma-kolecko', CISLO_FORMY = 'forma-cislo-' /* číslo přes formu kreslí hra */;
// zóna 13: zhavy: [[x, y, číslo]] a zlab: sloupec v misi · prekazky: { kelimek: [[x, y, { oka: 3, plna: 1 }]], forma: [[x, y, { chce: 2 }]] }. Pravidla v jadro.mjs (tec, hod, obeh).
function upravKelimek(o, m, kde) { const cizi = Object.keys(o).find((k) => !['oka', 'plna'].includes(k)); if (cizi) throw new Error(`${kde}: neznámé pole ${cizi}`); const oka = o.oka ?? 3, plna = o.plna ?? 0; if (![2, 3].includes(oka) || !(plna >= 0 && plna < oka)) throw new Error(`${kde}: kelímek má dvě nebo tři oka a aspoň jedno prázdné`); return { oka, plna }; }
function upravPec(o, m, kde) { const cizi = Object.keys(o).find((k) => k !== 'barva'); if (cizi) throw new Error(`${kde}: neznámé pole ${cizi}`); if (o.barva !== undefined && !(Number.isInteger(o.barva) && o.barva >= 0 && o.barva < (m.barev ?? 5))) throw new Error(`${kde}: pec nezná barvu ${o.barva}`); return {}; }
const BARVA_KAMENU = [['modrý', 'modré', 'modrých'], ['zelený', 'zelené', 'zelených'], ['žlutý', 'žluté', 'žlutých'], ['fialový', 'fialové', 'fialových'], ['červený', 'červené', 'červených']], OBR_KAMENU = ['modry', 'zeleny', 'zluty', 'fialovy', 'cerveny'];
function upravFormu(o, m, kde) { const cizi = Object.keys(o).find((k) => k !== 'chce'); if (cizi) throw new Error(`${kde}: neznámé pole ${cizi}`); if (!(o.chce >= 1 && o.chce <= 9)) throw new Error(`${kde}: forma potřebuje chce 1 až 9`); return { chybi: o.chce, chce: o.chce }; } // znělec: prekazky: { znelec: [[x, y], …] } a v misi osa: 's' (svislá, přes pátý sloupec) nebo 'v' (vodorovná, přes pátou řadu)
function upravSkeble(o, m, kde) { const cizi = Object.keys(o).find((k) => !['n', 'zbyva', 'ruda'].includes(k)); if (cizi) throw new Error(`${kde}: neznámé pole ${cizi}`); if (!(o.n >= 3 && o.n <= 12)) throw new Error(`${kde}: číslo škeble je tři až dvanáct`); if (o.zbyva !== undefined && !(o.zbyva >= 3 && o.zbyva <= o.n)) throw new Error(`${kde}: načatá škeble smí mít tři až ${o.n}`); return { n: o.n, zbyva: o.zbyva ?? o.n, ...naklad(o, m, kde) }; }
function upravKraba(o, m, kde) { const cizi = Object.keys(o).find((k) => k !== 'ruda'); if (cizi) throw new Error(`${kde}: neznámé pole ${cizi}`); return naklad(o, m, kde); }
// ---------- odrážeč, kamenná růže a šálivé světlo (zóna 19) ----------
// Odrážeč: paprsek: sloupec, kterým světlo padá shora, a odrazece: [[x, y, sklon 1 doprava | -1 doleva], …] na volných polích, nejvýš dva (vicOdrazecu: true pustí víc odrážečů i růží). Růže: prekazky: { ruze: [[x, y, { listky: 1 až 3 }]] }, bez údaje dva lístky.
// Šálivé světlo: svity: [[x, y, { w, h, barvy: [a, b], dilky: 3 až 6 }], …], levý horní roh, 2 × 3 až 3 × 3 (výjimečně 4 × 4), nejvýš dvě. Pravidla v pravidla19.mjs, kresba ve svetlo.mjs.
export const OBRAZKY_DZBANU = ['dzban0', 'dzban1', 'dzban2'], OBRAZKY_POKLOPU = ['poklop2x2', 'poklop3x2', 'poklop3x3'], IKONA_POKLOPU = 'poklop2x2'; // zóna 20
export const ODRAZEC = 'odrazec', RUZE = 'kamenna-ruze-rozkvet', IKONA_SVETLA = 'ikona-svetlo', obrRuze = (x) => { const max = Math.min(3, x.max ?? 3); return x.t > 0 || max === 2 ? `kamenna-ruze${max}-${max - x.t}` : 'kamenna-ruze-rozkvet'; }; // růže a kolik lístků už je otevřených
function upravRuzi(o, m, kde) { const cizi = Object.keys(o).find((k) => k !== 'listky'); if (cizi) throw new Error(`${kde}: neznámé pole ${cizi}`); const t = o.listky ?? 2; if (![1, 2, 3].includes(t)) throw new Error(`${kde}: růže má jeden až tři lístky`); return { t }; }
const naklad = (o, m, kde) => { if (!o.ruda) return {}; if (!m.rudy?.[0]) throw new Error(`${kde}: s rudou uvnitř musí mít mise pole rudy`); return { ruda: o.ruda, kov: m.rudy[0] }; }; // kolik hlavní suroviny mise schovává
function upravPatro(o, m, kde) { const cizi = Object.keys(o).find((k) => !['w', 'cislo'].includes(k)); if (cizi) throw new Error(`${kde}: neznámé pole ${cizi}`); if (!(o.w >= 1 && o.w <= 5)) throw new Error(`${kde}: patro má šířku jedno až pět polí`); if (![2, 3, 4, 5].includes(o.cislo)) throw new Error(`${kde}: číslo patra je dva až pět`); return { t: o.cislo }; }
function upravKvadr(o, m, kde) { const cizi = Object.keys(o).find((k) => !['w', 'h', 'titan'].includes(k)); if (cizi) throw new Error(`${kde}: neznámé pole ${cizi}`); if (!(o.w >= 1 && o.h >= 1 && o.w * o.h >= 2)) throw new Error(`${kde}: kvádr potřebuje rozměry w a h, aspoň dvě pole`); if ((o.titan ?? []).some(([a, b]) => !(a >= 0 && a < o.w && b >= 0 && b < o.h))) throw new Error(`${kde}: žilka titanu leží mimo kvádr`); return {}; }
// ---------- brouk v jantaru a zkamenělina (zóna 10) ----------
// prekazky: { brouk: [[x, y, { barva }]] }, barva nepovinná (bez ní je jantar čirý). kostry: [[druh, x, y, { zrcadlo: true }], …], x a y = levý horní roh tvaru. Kostra leží pod skálou, aspoň jedno pole musí být od začátku odkryté.
export const BROUK = 'brouk', BROUK_BARVA = (c) => `brouk-${c}`, IKONA_KOSTRY = 'ikona-kostra';
export const KOSTRY = {
  ryba: { jm: 'ryba', pole: [[0, 0], [1, 0], [2, 0], [3, 0]] },
  zelva: { jm: 'želva', pole: [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1]] },
  ptakojester: { jm: 'ptakoještěr', pole: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [2, 1]] },
  jester: { jm: 'ještěr', pole: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [1, 1], [3, 1]] },
  dlouhokrk: { jm: 'dlouhokrký ještěr', pole: [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2], [1, 3], [2, 3], [3, 3], [4, 3]] },
};
function upravBrouka(o, m, kde) { jen(o, 'barva', kde); if (o.barva === undefined) return {}; if (!barvaMise(o.barva, m)) throw new Error(`${kde}: barva ${o.barva} není mezi barvami mise`); return { barva: o.barva }; }
// Svítící mech je podklad pole: mech: [[sloupec, řádek], …] jsou kořínky na začátku mise, cíl { typ: 'mech', n } počítá i je. Věc s poCilech: true pustí, až když jsou splněné všechny cíle.
export const IKONA_MECHU = 'ikona-mech', IKONA_NA_MECHU = 'ikona-na-mechu', PYCHAVKA = 'pychavka', HOUBA = 'houba-na-kameni', IKONA_HOUBY = 'ikona-houba';
// ---------- plynová kapsa ----------
// Kapsa, která syčí od začátku mise: pruduchy: [[sloupec, řádek, tlak], …], na volném poli.
// prekazky: { kapsa: [[sloupec, řádek, { tlak: 2 až 4 }], …] }. Tlak = kolik tahů z ní bude plyn utíkat, každý tah tři pole; bez něj tři. Pravidla mraku a jisker jsou v jadro.mjs.
function upravKapsu(o, m, kde) { jen(o, 'tlak', kde); const t = o.tlak ?? 3; if (!(Number.isInteger(t) && t >= 2 && t <= 4)) throw new Error(`${kde}: tlak má být 2 až 4`); if (m.prekazky.puklina?.length) throw new Error(`${kde}: kapsa a puklina v jedné misi být nesmějí`); return { tlak: t }; }
// Bubliny nejsou překážka na poli, ale pramen pod ním: prameny: [[sloupec, řádek], …], nejvýš čtyři, i pod skálou. Cíl { typ: 'bubliny', n: 4 }.
export const BUBLINA = 'bublina', IKONA_BUBLINY = 'ikona-bublina';
export const obrKapsy = (tlak) => `kapsa${tlak}`, PRUDUCH = 'pruduch';
const kolikDruz = (n, b) => { const j = n === 1 ? 1 : n < 5 ? 2 : 3; return `${n} ${b === undefined ? '' : `${BARVY_DRUZ[b][j]} `}${[, 'drúzu', 'drúzy', 'drúz'][j]}`; };

// ---------- závěj a cihly (zóna 21) ----------
// zaveje: [[[x, y], …], …], nejvýš tři, každá pět až osm polí, která spolu sousedí stranou. Na začátku na nich smí ležet jen kameny (i na řetězu) a sudy. Cihla vzniká ve hře, do mise se nepíše. Pravidla v zavej.mjs, kresba v zavejobraz.mjs.
export const CIHLA = 'zavej-cihla', ZAVEJ = 'zavej';

// ---------- skalní skřítek (zóna 21) ----------
// Nory: prekazky: { nora: [[x, y], …] }, dvě až čtyři, a skritci: [[x, y], …] = ve kterých norách sedí. Nejvýš dva, vicSkritku: true pustí tři. Aspoň jedna nora je prázdná a dvě nory nesousedí. Pravidla v skritek.mjs, kresba ve skritekobraz.mjs.
// Skřítci mají různé kapuce podle pořadí v zápisu, číslo obrázku je pořadí plus jedna.
export const SKRITEK = (n) => `skritek${n % 3 + 1}-kouka`, SKRITEK_CHYCENY = (n) => `skritek${n % 3 + 1}-chyceny`;

// ---------- tabulka ----------
const P = 'mzfcyzfyc', PAD = [P, P], CIL = ['CO MÁŠ UDĚLAT', 'JAK NA TO'];
// Karta železa říká, po kolika tazích jezdí výtah s nářadím; s Brašnářstvím a Ocelovým lanem jezdí častěji. prvni, dalsi = počty tahů podle hráčovy výbavy.
function vetaVytahu(prvni, dalsi) { const kazdych = { 4: 'Každé čtyři tahy', 5: 'Každých pět tahů', 6: 'Každých šest tahů' }[dalsi], po = { 3: 'třech', 4: 'čtyřech', 5: 'pěti' }; if (!kazdych) return null; return prvni < dalsi && po[prvni] ? `První kus nářadí ti výtah přiveze po ${po[prvni]} tazích, další vždy po ${dalsi === 6 ? 'šesti' : po[dalsi]}. Co nepoužiješ, to na tebe počká.` : `${kazdych} ti výtah přiveze jeden kus nářadí. Co nepoužiješ, to na tebe počká.`; }
export const PREKAZKY = {
  powerup: { jm: 'Zasypaný power-up', kratce: 'VE SKÁLE', rodina: 'pomaha', jen: 1, veta: 'Rozbij skálu a power-up je tvůj.',
    mise: (m, z) => /[VPNwnpU]/.test(z), lezi: (m, z) => /[VPNwnpSdBLU]/.test(z), pole: (x) => x.k === 's' && !!x.uvnitr && x.uvnitr !== 'sud' && !x.prekazka, /* power-up schovaný v drúze patří drúze, jejím klepnutím se otevře její karta */
    karta: { ikona: 'vrtak', titul: 'ZASYPANÝ POWER-UP', nadpisy: ['CO TO JE', 'JAK HO DOSTANEŠ'], jak: 'Některá skála má v sobě hotový power-up.', co: 'Rozbij ji a power-up je tvůj. Odpálíš ho dvěma ťuknutími. Kanárkovi mezi nimi můžeš ťuknout na cíl.', ukazky: ['zasypanyVrtak'], popisky: ['ROZBIJ SKÁLU A ODPAL HO'] },
    ukazky: {
      zasypanyVrtak: { dosyp: 297, okno: [2, 3, 5, 5], rychle: true, stroj: { tyc: 0 }, mapa: ['ymfcmmycm', 'mfmyzmzyy', 'fmmccyymy', 'fzyzzczcf', 'zcfzmzcmc', 'zcfhVhzfy', 'ffczhyfyy', 'fmfchcfzm', 'zfmzfmzcc'], kroky: [['tah', [3, 4], [4, 4]], ['odpal', [5, 4]]] },
    } },
  nyt: { jm: 'Tvrdá skála', kratce: 'TVRDÁ', rodina: 'brani', jen: 1, veta: 'Kolik má nýtů, tolik ran vydrží.',
    mise: (m, z) => /[kK]/.test(z), lezi: (m, z) => /[kwnpdL]/.test(z) || Object.keys(rudyMise(m)).some((c) => rudyMise(m)[c].t > 1 && z.includes(c)), pole: (x) => x.k === 's' && x.max === 2 && !x.vrata && !x.ruda && !x.uvnitr && !x.prekazka,
    karta: { ikona: 'kamen0', titul: 'TVRDÁ SKÁLA', nadpisy: ['CO JE ZAČ', 'KOLIK VYDRŽÍ'], jak: 'Pozná se podle nýtů v rozích. Jedno spojení ji jen načne.', co: 'Kolik má nýtů, tolik ran ještě potřebuje.', ukazky: ['nytDvakrat'], popisky: ['DVA NÝTY, DVĚ RÁNY'] },
    ukazky: {
      nytDvakrat: { dosyp: 145, okno: [2, 2, 5, 5], rychle: true, mapa: ['yzfyyzccf', 'zfmzzcyym', 'cfcczcfcy', 'cmzzczmcm', 'fcfcycmyy', 'fmzkkkzmf', 'mcmzfyfyf', 'zffzzcyzc', 'czfccmffm'], kroky: [['tah', [3, 4], [4, 4]], ['tah', [3, 4], [4, 4]]] },
    } },
  // Skála na tři, čtyři a pět ran: písmena t, r a x v mapě mise. Nic v ní neleží. Vzhled podle zbývajících ran je ve skala.mjs.
  pevna: { jm: 'Pevná skála', kratce: 'PEVNÁ', rodina: 'brani', veta: 'Vydrží tři až pět ran, kolik zbývá, ukazují nýty.', obrazky: [3, 4, 5].flatMap((t) => [`skala${t}-0`, `skala${t}-1`]), mise: (m, z) => /[trx]/.test(z), pole: (x) => x.k === 's' && x.max > 2 && !x.vrata && !x.ruda && !x.uvnitr && !x.prekazka,
    karta: { ikona: 'skala4-0', pomer: .95, titul: 'PEVNÁ SKÁLA', nadpisy: ['KOLIK VYDRŽÍ', 'JAK JI PRORAZÍŠ'], jak: 'Pevná skála má kování a vydrží tři až pět ran. Zbývající rány spočítáš podle nýtů.', co: 'Spojení tří kamenů dá jednu ránu. Čtyři nebo víc v jedné řadě dají dvě. Pády věcí a vylepšené power-upy dají i víc.', ukazky: ['pevnaCtyri'], popisky: ['ČTYŘI KAMENY, DVĚ RÁNY'] },
    ukazky: {
      pevnaCtyri: { dosyp: 805, okno: [2, 2, 5, 5], rychle: true, kroky: [['tah', [3, 4], [4, 4]], ['tah', [3, 4], [4, 4]]], mapa: ['zmmffzcmz', 'ycfczmccy', 'zczfmczcy', 'mmfycmyzz', 'zcfcfccyy', 'kkkktkkkk', 'kkkkkkkkk', 'kkkkkkkkk', 'yzfymfccm'] },
    } },
  bedna: { jm: 'Nákladní bedna', kratce: 'BEDNA', rodina: 'cil', jen: 1, veta: 'Odjede, až ji naplníš rudou.',
    mise: (m) => m.veci.some((v) => v.naplni), pole: (x, v) => !!v?.naplni,
    karta: { ikona: 'bedna', titul: 'NÁKLADNÍ BEDNA', nadpisy: ['CO CHCE', 'KDY ODJEDE'], jak: 'Bedna čeká na rudu. Počítá se všechna, kterou v misi vyrubeš.', co: 'Jakmile je plná a nedrží ji žádná skála, odjede sama.', ukazky: ['bednaPlna'], popisky: ['NAPLŇ JI RUDOU'] },
    ukazky: {
      bednaPlna: { dosyp: 167, okno: [2, 2, 5, 5], rychle: true, pruh: 'naklad', veci: [['bedna', 4, 5, 1, 1, { naplni: 6 }]], mapa: ['czcyyfzyy', 'cfmycyyfc', 'ffcmfzczz', 'fczmfczmy', 'cyyfyfyzf', 'fczH1HHcy', 'yccyhzmfm', 'mymyfmzyz', 'mfcmfzcfy'], kroky: [['tah', [3, 4], [4, 4]], ['tah', [3, 6], [4, 6]]] },
    } },
  kolo: { jm: 'Zasypané kolo', kratce: 'KOLO', rodina: 'pomaha', jen: 1, veta: 'Odkryté po každém tahu kope s tebou.',
    mise: (m) => m.veci.some((v) => v.kope), pole: (x, v) => !!v?.kope,
    karta: { ikona: 'stroj', titul: 'ZASYPANÉ KOLO', nadpisy: ['CO DĚLÁ', 'NA CO POZOR'], jak: 'Když ho odkryješ, po každém tahu samo rozbije kus skály.', co: 'Ven jde až jako poslední, po všech ostatních věcech.', ukazky: ['koloKope'], popisky: ['PO KAŽDÉM TAHU KOPE S TEBOU'] },
    ukazky: {
      koloKope: { dosyp: 214, okno: [2, 1, 5, 7], rychle: true, veci: [['stroj', 3, 4, 3, 3, { kope: 1, posledni: true }], ['lucerna', 4, 7, 1, 1]], mapa: ['cyfycyyzy', 'yyccycfzc', 'cmcyfymcf', 'ffmhhhcyy', 'cyy111czc', 'ccz111mfm', 'fcf111zyy', 'myyh2hcmy', 'yzmzkzfzc'], kroky: [['tah', [1, 4], [2, 4]], ['tah', [1, 4], [2, 4]]] },
    } },
  zelezo: { jm: 'Železo', kratce: 'ŽELEZO', rodina: 'ruda', veta: 'Vzácnější ruda na lepší výbavu.',
    mise: (m) => m.nabijeni > 0, lezi: (m, z) => Object.entries(rudyMise(m)).some(([c, r]) => r.kov === 'zelezo' && z.includes(c)), pole: (x) => x.k === 's' && x.kov === 'zelezo',
    karta: { ikona: 'zelezo', titul: 'ŽELEZO A VÝTAH', nadpisy: ['NOVÁ RUDA', 'NÁŘADÍ JEZDÍ VÝTAHEM'], jak: 'Železo těžíš stejně jako měď. V městečku za něj postavíš lepší výbavu.', co: 'Každých šest tahů ti výtah přiveze jeden kus nářadí. Co nepoužiješ, to na tebe počká.', coPodle: vetaVytahu, ukazky: ['zelezoSloz', 'vytahKus'], popisky: ['ROZBIJ SKÁLU SE ŽELEZEM', 'POČKEJ NA VÝTAH'] },
    ukazky: {
      zelezoSloz: { dosyp: 3, okno: [2, 2, 5, 5], pruh: 'zelezo', mapa: [...PAD, 'zymfcymzf', 'fcyzmfcym', 'yzmmyczfc', 'cfeeefyzm', 'mzkekmfcy', 'zfczfyzmf', 'ymfcyzcfz'], kroky: [['tah', [3, 4], [4, 4]]] },
      vytahKus: { dosyp: 1, okno: [2, 2, 5, 5], pruh: 'vytah', nabijeni: 6, uz: 3, rychle: true, mapa: ['ymfymccfm', 'mcyyfymmy', 'ycmzzmzzm', 'cyyfzzyzf', 'yfyzmzymc', 'mcczzfcyz', 'yzkkkkkfz', 'zfczfyzmf', 'ymfcyzcfz'], kroky: [['tah', [4, 5], [5, 5]], ['tah', [2, 5], [2, 6]], ['tah', [2, 4], [2, 5]], ['nastroj', 'krumpac', [6, 4]]] },
    },
    cil: { typ: 'zelezo',
      karta: { ikona: 'zelezo', titul: 'NOVÝ CÍL: VYTLUČ ŽELEZO', nadpisy: ['CO SE POČÍTÁ', 'NA CO POZOR'], jak: 'Železo, které rozbije power-up nebo pád věci.', co: 'Železo rozbité spojením nebo nářadím se nepočítá a je pryč.', ukazky: ['zelezoMoci', 'zelezoSpojenim'], popisky: ['VRTÁK SE POČÍTÁ', 'SPOJENÍ HO ZNIČÍ'] },
      ukazky: {
        zelezoMoci: { dosyp: 1, okno: [2, 2, 5, 5], pruh: 'cil', cile: [{ typ: 'zelezo', n: 4 }], mapa: [...PAD, 'zymfcymzf', 'fcmykkkym', 'ymufeezfc', 'cfyzkkkzm', 'mzfczmfcy', 'zfczfyzmf', 'ymfcyzcfz'], kroky: [['odpal', [4, 2]]] },
        zelezoSpojenim: { dosyp: 3, okno: [2, 2, 5, 5], jako: 'zelezoSloz', pruh: 'cil', cile: [{ typ: 'zelezo', n: 4 }], mapa: [...PAD, 'zymfcymzf', 'fcyzmfcym', 'yzmmyczfc', 'cfeekfyzm', 'mzkkkmfcy', 'zfczfyzmf', 'ymfcyzcfz'] },
      } } },
  vrata: { jm: 'Železná vrata', sklouz: 'Po vratech spojení sklouzne. Otevře je power-up, pád věci, nářadí nebo sud.', kratce: 'VRATA', rodina: 'brani', veta: 'Obyčejné spojení po nich sklouzne.',
    obrazky: ['vrata1', 'vrata2', 'vrata3', 'vrata1-praskla', 'vrata2-praskla', 'vrata3-praskla'],
    mise: (m, z) => /[#=%]/.test(z), pole: (x) => !!x.vrata && !x.dno && x.kridlo === undefined,
    karta: { ikona: 'vrata1', pomer: .95, titul: 'ŽELEZNÁ VRATA', nadpisy: ['CO NA NĚ NEPLATÍ', 'CO JE OTEVŘE'], jak: 'Spojení kamenů po vratech jen sklouzne.', co: 'Power-up, pád věci nebo nářadí. Kolik mají zámků, tolik ran potřebují.', ukazky: ['vrataSpojeni', 'vrataVrtak'], popisky: ['SPOJENÍ SKLOUZNE', 'VRTÁK PRORAZÍ'] },
    ukazky: {
      vrataSpojeni: { dosyp: 3, okno: [2, 2, 5, 5], jako: 'zelezoSloz', pruh: null, mapa: [...PAD, 'zymfcymzf', 'fcyzmfcym', 'yzmmyczfc', 'cf##hfyzm', 'mzkkkmfcy', 'zfczfyzmf', 'ymfcyzcfz'] },
      vrataVrtak: { dosyp: 1, okno: [2, 2, 5, 5], mapa: [...PAD, 'zymfcymzf', 'fcmykkkym', 'ymuf##hfc', 'cfyzkkkzm', 'mzfczmfcy', 'zfczfyzmf', 'ymfcyzcfz'], kroky: [['odpal', [4, 2]]] },
      vrataPad: { okno: [2, 2, 5, 6], veci: [['kotva', 3, 3, 2, 2]], mapa: [...PAD, 'zymhcymzf', 'fcm11fcym', 'ymz11czfc', 'cfk##kyzm', 'mzkhhkfcy', 'zfczfyzmf', 'ymfcyzcfz'], kroky: [['nastroj', 'krumpac', [2, 3]]] },
    },
    cil: { typ: 'vrata', obr: 'vrata1', jm: 'VRATA', delej: 'proraz', kolik: (n) => n < 5 ? ['žádná vrata', 'jedna vrata', 'dvoje vrata', 'troje vrata', 'čtvera vrata'][n] : `${n} vrat`,
      karta: { ikona: 'vrata1', pomer: .95, titul: 'NOVÝ CÍL: PRORAZ VRATA', nadpisy: CIL, jak: 'Otevři tolik vrat, kolik chce cíl mise. Která to budou, je na tobě.', co: 'Jedna rána může otevřít i víc vrat naráz. Ze skály musíš dostat i všechny věci.', ukazky: ['cilVrata', 'vrataPad'], popisky: ['DVOJE JEDNÍM VRTÁKEM', 'PÁD VĚCI JE PRORAZÍ'] },
      ukazky: {
        cilVrata: { okno: [2, 2, 5, 5], pruh: 'cil', cile: [{ typ: 'vrata', n: 2 }], stroj: { tyc: 1 }, mapa: [...PAD, 'zymfvymzf', 'fcmkzkcym', 'ymzk#kzfc', 'cfyzcfyzm', 'mzfk#kfcy', 'zfczfyzmf', 'ymfcyzcfz'], kroky: [['odpal', [2, 4]]] },
      } } },
  vozik: { jm: 'Důlní vozík', kratce: 'VOZÍK', rodina: 'poradi', veta: 'Popojede, když na něj dopadne věc.',
    mise: (m) => m.veci.some((v) => v.ujede), pole: (x, v) => !!v?.ujede,
    karta: { ikona: 'dulni-vozik', pomer: .95, titul: 'DŮLNÍ VOZÍK', nadpisy: ['CO DĚLÁ', 'NA CO POZOR'], jak: 'Když na něj dopadne věc, popojede o jedno pole. Šipka ukazuje kam.', co: 'Když mu v cestě stojí skála, zůstane stát na místě.', ukazky: ['vozikJede', 'vozikStoji'], popisky: ['POPOJEDE', 'SKÁLA HO DRŽÍ'] },
    ukazky: {
      vozikJede: { dosyp: 1, okno: [2, 2, 5, 6], veci: [['petrolejka', 3, 3], ['dulni-vozik', 3, 5, 1, 1, { ujede: 1 }]], mapa: [...PAD, 'zymhcymzf', 'fcm1zfcym', 'ymzfyczfc', 'cfk2ckyzm', 'mzkkkkfcy', 'zfczfyzmf', 'ymfcyzcfz'], kroky: [['nastroj', 'krumpac', [2, 3]]] },
      vozikStoji: { dosyp: 1, okno: [2, 2, 5, 6], jako: 'vozikJede', mapa: [...PAD, 'zymhcymzf', 'fcm1zfcym', 'ymzfyczfc', 'cfk2kfyzm', 'mzkkkkfcy', 'zfczfyzmf', 'ymfcyzcfz'] },
    } },
  kridla: { jm: 'Dvoukřídlá vrata', sklouz: 'Spojení po vratech sklouzne. Zasáhni kterékoli křídlo power-upem, rána platí pro celá vrata.', kratce: 'KŘÍDLA', rodina: 'brani', veta: 'Jedna vrata přes víc polí, otevřou se naráz.',
    obrazky: ['kridlo-leve', 'kridlo-stredni', 'kridlo-prave', 'kridlo-horni', 'kridlo-prostredni', 'kridlo-dolni'],
    mise: (m) => !!m.kridla?.length, pole: (x) => x.kridlo !== undefined,
    karta: { ikona: 'kridlo-stredni', pomer: .95, titul: 'DVOUKŘÍDLÁ VRATA', nadpisy: ['JAK JE POZNÁŠ', 'JAK JE OTEVŘEŠ'], jak: 'Jedna vrata přes dvě nebo tři pole. Drží je společný rám.', co: 'Zásah do kteréhokoli pole platí pro celá vrata. Kolik svítí kuliček, tolik ran vydrží. V cíli mise se počítají jako jedna.', ukazky: ['kridlaRana', 'kridlaSvisle'], popisky: ['ZASÁHNI KTERÉKOLI POLE', 'STOJÍ I SVISLE'] },
    ukazky: {
      kridlaRana: { dosyp: 1, okno: [2, 2, 5, 5], kridla: [[[3, 3], [4, 3], [5, 3]]], mapa: [...PAD, 'zykfcmkzf', 'fck###kym', 'ymzfyczfc', 'cfyvcfyzm', 'mzfczmfcy', 'zfczfyzmf', 'ymfcyzcfz'], kroky: [['odpal', [5, 3]]] },
      kridlaSvisle: { dosyp: 1, okno: [2, 2, 5, 5], kridla: [[[5, 3], [5, 4], [5, 5]]], mapa: [...PAD, 'zymfckkzf', 'fcmyz#kym', 'ymzfy#kfc', 'cfuzc#kzm', 'mzfczkkcy', 'zfczfyzmf', 'ymfcyzcfz'], kroky: [['odpal', [5, 2]]] },
    } },
  ventil: { jm: 'Pojistný ventil', kratce: 'VENTIL', rodina: 'pomaha', veta: 'Až ho odkryješ, otevře nejbližší vrata.',
    mise: (m) => m.veci.some((v) => v.ventil), pole: (x, v) => !!v?.ventil,
    karta: { ikona: 'pojistny-ventil', titul: 'POJISTNÝ VENTIL', nadpisy: ['JAK HO SPUSTÍŠ', 'CO UDĚLÁ'], jak: 'Odkryj ho jako každou jinou věc.', co: 'Otevře nejbližší vrata, i ta nejpevnější. Šipka ti předem ukáže která.', ukazky: ['ventilOtevre'], popisky: ['OTEVŘE NEJBLIŽŠÍ VRATA'] },
    ukazky: {
      ventilOtevre: { dosyp: 1, okno: [2, 2, 5, 6], veci: [['pojistny-ventil', 3, 4, 1, 1, { ventil: true }]], mapa: [P, 'mzfcmzfyc', 'zymmcymzf', 'fcyhzfcym', 'ymz1yczfc', 'cfkkcfyzm', 'mzkk=kfcy', 'zfkkkk=mf', 'ymfcyzcfz'], kroky: [['tah', [1, 4], [2, 4]]] },
    } },
  propadliste: { jm: 'Propadliště', kratce: 'PROPADLO', rodina: 'brani', veta: 'Vrata v podlaze. Power-up na ně nestačí.',
    obrazky: ['propadliste', 'propadliste-praskle'],
    mise: (m, z) => z.includes('~'), pole: (x) => !!x.dno,
    karta: { ikona: 'propadliste', pomer: .95, titul: 'PROPADLIŠTĚ', nadpisy: ['JAK HO POZNÁŠ', 'CO HO OTEVŘE'], jak: 'Vrata v podlaze se šipkou dolů. Power-up ani nářadí na něj nestačí.', co: 'Pád věci a výbuch sudu. Potřebuje dvě rány, někde i tři. Čím víc polí má věc na výšku, tím silněji udeří.', ukazky: ['dnoSklouzne', 'dnoPad'], popisky: ['NÁLOŽ SKLOUZNE', 'PÁD HO PRORAZÍ'] },
    ukazky: {
      dnoSklouzne: { dosyp: 1, okno: [2, 2, 5, 5], stroj: { prach: 0 }, mapa: [...PAD, 'zymfcymzf', 'fcmyzfcym', 'ymzhbhzfc', 'cfkk~kkzm', 'mzfkkkfcy', 'zfczfyzmf', 'ymfcyzcfz'], kroky: [['odpal', [4, 4]]] },
      dnoPad: { okno: [2, 2, 5, 6], jako: 'vrataPad', mapa: [...PAD, 'zymhcymzf', 'fcm11fcym', 'ymz11czfc', 'cfk~~kyzm', 'mzkhhkfcy', 'zfczfyzmf', 'ymfcyzcfz'] },
    } },
  sud: { jm: 'Sud s prachem', kratce: 'SUD', rodina: 'pomaha', veta: 'Třetí náboj zapálí knot a sud vybuchne.',
    obrazky: ['sud0', 'sud1', 'sud2', 'sud-zapaleny'],
    mise: (m) => !!m.sudy?.length || m.veci.some((v) => v.sklad), pole: (x) => x.k === 'sud' || x.uvnitr === 'sud',
    karta: { ikona: 'sud2', titul: 'SUD S PRACHEM', nadpisy: ['JAK HO ZAPÁLÍŠ', 'CO UDĚLÁ'], jak: 'Spojení nebo rána vedle sudu mu přidá náboj, jeden za tah. Třetí náboj zapálí knot.', co: 'Na konci dalšího tahu vybuchne a otevře i ta nejpevnější vrata. Tím tahem ho můžeš postrčit o pole, kam potřebuješ.', ukazky: ['sudNabij', 'sudPosun'], popisky: ['TŘETÍ NÁBOJ ZAPÁLÍ KNOT', 'POSTRČ HO K VRATŮM'] },
    ukazky: {
      sudNabij: { dosyp: 87, okno: [2, 2, 5, 5], sudy: [[4, 4, 2]], mapa: ['myfzccffm', 'ccffcffcy', 'ymcyfzmfy', 'ffmfmkkzm', 'mczmzkkcf', 'cyykkkkfc', 'yymmyfyym', 'zfczfyzmf', 'ymfcyzcfz'], kroky: [['tah', [3, 3], [4, 3]], ['tah', [2, 4], [3, 4]]] },
      sudPosun: { dosyp: 9, okno: [2, 2, 5, 5], sudy: [[4, 3, 2]], mapa: ['fcymfccmf', 'yczyfcmyz', 'zffzyfzfz', 'cyzmz%kfy', 'zcmyy%kym', 'myfmy%kzz', 'czzyckkmz', 'zfczfyzmf', 'ymfcyzcfz'], kroky: [['tah', [2, 4], [3, 4]], ['tah', [4, 3], [4, 4]]] },
    },
    cil: { typ: 'sudy', obr: 'sud-zapaleny', jm: 'SUDY', delej: 'odpal', kolik: (n) => `${n} ${n === 1 ? 'sud' : n > 1 && n < 5 ? 'sudy' : 'sudů'}`,
      karta: { ikona: 'sud-zapaleny', titul: 'NOVÝ CÍL: ODPAL SUDY', nadpisy: CIL, jak: 'Tolik sudů, kolik chce cíl mise, musí vybuchnout.', co: 'Výbuch zapálí i sud, který stojí hned vedle nebo našikmo. Vzdálený sud nechytne.', ukazky: ['cilSudy', 'sudDaleko'], popisky: ['SOUSEDNÍ SUD CHYTNE', 'VZDÁLENÝ SUD NECHYTNE'] },
      ukazky: {
        cilSudy: { dosyp: 883, okno: [2, 2, 5, 5], pruh: 'cil', cile: [{ typ: 'sudy', n: 2 }], sudy: [[4, 3, 2], [4, 4, 0]], mapa: ['mcymmzfzf', 'ffczyfmym', 'ycymfczyy', 'mcyffmfzz', 'cmzzcfkyf', 'fmkkkkkzc', 'zccmffyzf', 'zfczfyzmf', 'ymfcyzcfz'], kroky: [['tah', [3, 5], [3, 6]], ['tah', [3, 4], [3, 5]], ['tah', [3, 3], [3, 4]]] },
        sudDaleko: { dosyp: 68, okno: [2, 2, 5, 5], jako: 'cilSudy', sudy: [[4, 2, 2], [4, 5, 0]], mapa: ['ymccfymcy', 'zymzcmzzy', 'czmmfcffz', 'zmcfzcmmf', 'mcmfzffyc', 'cykkkkkfz', 'mcfyfmcyf', 'zfczfyzmf', 'ymfcyzcfz'], kroky: [['tah', [2, 3], [2, 4]], ['tah', [3, 4], [3, 5]]] },
      } } },
  sklad: { jm: 'Sklad prachu', kratce: 'SKLAD', rodina: 'pomaha', veta: 'Odkrytý pouští každý třetí tah nový sud.',
    mise: (m) => m.veci.some((v) => v.sklad), pole: (x, v) => !!v?.sklad,
    karta: { ikona: 'sklad-prachu', pomer: .5, titul: 'SKLAD PRACHU', nadpisy: ['CO DĚLÁ', 'NA CO POZOR'], jak: 'Když ho odkryješ, každý třetí tah pustí nový sud.', co: 'Rámeček ukazuje, kde sud vyjede. Sklad sám půjde ven jako poslední.', ukazky: ['skladPousti', 'sudPosun'], popisky: ['TŘETÍ TAH, NOVÝ SUD', 'SUD POSTRČ K VRATŮM'] },
    ukazky: {
      skladPousti: { dosyp: 1, okno: [2, 2, 5, 6], pruh: 'sklad', rychle: true, za: 3, veci: [['sklad-prachu', 3, 6, 2, 1, { sklad: true }]], mapa: ['ymfymccfm', 'mcyyfymmy', 'ycmzzmzzm', 'cyyfzzyzf', 'yfyzmzymc', 'mcczzfcyz', 'yzf11zyzy', 'zfkkkkkmf', 'ymfcyzcfz'], kroky: [['tah', [4, 5], [5, 5]], ['tah', [2, 5], [2, 6]], ['tah', [2, 4], [2, 5]]] },
    } },
  druza: { jm: 'Barevná drúza', kratce: 'DRÚZA', rodina: 'brani', veta: 'Rozbije ji spojení kamenů se stejným znakem.', obrazky: OBRAZKY_DRUZ, deska: { t: 1 }, uprav: upravDruzu, skryva: true, bezRudy: true, vrstva: (x) => [LUZKO, obrKrystalu(x.barva)], podklad: 'kamen',
    karta: { ikona: ikonaDruzy(0), pomer: .95, titul: 'BAREVNÁ DRÚZA', nadpisy: ['JAK JI ROZBIJEŠ', 'CO NA NI NEPLATÍ'], jak: 'Spoj hned vedle ní tři kameny se stejným znakem, jaký má drúza. Přes roh to nejde.', co: 'Jiná barva po ní sklouzne. Power-up, nářadí a pád věci ji rozbijí, ať má jakoukoli barvu.', ukazky: ['druzaJina', 'druzaPraskne'], popisky: ['JINÝ ZNAK SKLOUZNE', 'STEJNÝ ZNAK JI ROZBIJE'] },
    ukazky: {
      druzaJina: { dosyp: 533, okno: [2, 2, 5, 5], prekazky: { druza: [[4, 5, { barva: 0 }]] }, kroky: [['tah', [3, 4], [4, 4]]], mapa: ['cfcycymfz', 'cmmzfzczz', 'yycyyfmmy', 'yzzfyfzmf', 'fzmycyzfc', 'myfccyymm', 'cykkkkkyc', 'mcyffmymm', 'zmfcczycm'] },
      druzaPraskne: { dosyp: 280, okno: [2, 2, 5, 5], prekazky: { druza: [[4, 5, { barva: 0 }]] }, kroky: [['tah', [3, 4], [4, 4]]], mapa: ['zyzmmfmcz', 'ccffzycfy', 'zczcymzyc', 'yzfymfymc', 'fzfmymzmy', 'mfzmmzzcz', 'zfkkkkkff', 'mzfzfmfym', 'ymzfzymfm'] },
    },
    cil: { typ: 'druzy', obr: IKONA_DRUZ, jm: 'DRÚZY', delej: 'rozbij', kolik: kolikDruz, barevny: (b) => ({ obr: ikonaDruzy(b), jm: `${BARVY_DRUZ[b][2].toUpperCase()} DRÚZY` }),
      karta: { ikona: IKONA_DRUZ, pomer: .95, titul: 'NOVÝ CÍL: ROZBIJ DRÚZY', nadpisy: CIL, jak: 'Rozbij tolik drúz, kolik chce cíl mise. Když cíl říká i barvu, počítají se jen drúzy té barvy.', co: 'Počítá se každá, ať ji rozbije spojení, power-up, nářadí nebo pád. Ze skály musíš dostat i všechny věci.', ukazky: ['cilDruzy', 'cilDruzyVybuch'], popisky: ['DVĚ JEDNÍM SPOJENÍM', 'VÝBUCH SE TAKY POČÍTÁ'] },
      ukazky: {
        cilDruzy: { dosyp: 59, okno: [2, 2, 5, 5], pruh: 'cil', cile: [{ typ: 'druzy', n: 2 }], prekazky: { druza: [[3, 5, { barva: 0 }], [5, 5, { barva: 0 }]] }, kroky: [['tah', [3, 4], [4, 4]]], mapa: ['cmcmmfmcc', 'zmccfyzzy', 'ccfycffcc', 'ffmfmmzmz', 'czfmzmzfy', 'mzmfhzffy', 'cykkkkkzz', 'ymycfcyfc', 'zczcmymyf'] },
        cilDruzyVybuch: { dosyp: 679, stroj: { prach: 1 }, okno: [2, 2, 5, 5], pruh: 'cil', cile: [{ typ: 'druzy', n: 2 }], prekazky: { druza: [[3, 5, { barva: 2 }], [5, 5, { barva: 0 }]] }, kroky: [['odpal', [4, 4]]], mapa: ['cfmcmzmzf', 'yyffzfzfy', 'yfmfyzmfm', 'czmymczcz', 'mfzybmmcz', 'zzymhcfzf', 'fzkkkkkcf', 'ymfyyzyff', 'yzmccfcmc'] },
      } } },
  velkaDruza: { jm: 'Velká drúza', kratce: 'VELKÁ', rodina: 'brani', veta: 'Čtyři krystaly, každý povolí jen své barvě.', obrazky: OBRAZKY_DRUZ, deska: { t: 4 }, tvar: [2, 2], uprav: upravVelkou, bezRudy: true, podklad: 'kamen',
    vrstva: (x) => [...(x.roh ? [] : [LUZKO_VELKE]), x.barvy[x.roh] === null ? PRAZDNY : obrKrystalu(x.barvy[x.roh])],
    karta: { ikona: IKONA_VELKE, pomer: .95, titul: 'VELKÁ DRÚZA', nadpisy: ['JAK JI ROZBIJEŠ', 'KDY ZMIZÍ'], jak: 'Každý krystal praskne spojením své barvy kdekoli vedle drúzy. Power-up, nářadí a pád věci rozbijí jeden náhodný.', co: 'Až prasknou všechny čtyři. Do cíle se počítá jako jedna drúza.', ukazky: ['velkaBarva', 'velkaPowerup'], popisky: ['STEJNÁ BARVA ROZBIJE KRYSTAL', 'VÝBUCH VEZME JEDEN'] },
    ukazky: {
      velkaBarva: { dosyp: 328, rychle: true, okno: [2, 2, 5, 5], prekazky: { velkaDruza: [[3, 5, { barvy: [2, 1, 4, 0] }]] }, kroky: [['tah', [3, 4], [4, 4]], ['tah', [3, 4], [4, 4]]], mapa: ['fcmymyfmc', 'cmmfmcfzz', 'fzfyymmfz', 'zzmzmyzzy', 'mfymcmymm', 'fmfkkzmyz', 'czkkkkkzz', 'mccfmffmf', 'yfzfmzczf'] },
      velkaPowerup: { dosyp: 339, stroj: { prach: 1 }, okno: [2, 2, 5, 5], prekazky: { velkaDruza: [[3, 5, { barvy: [2, 1, 4, 0] }]] }, kroky: [['odpal', [4, 4]]], mapa: ['mmffmmzcy', 'yczmymmzm', 'fzmzmfyzz', 'zmcffzzyf', 'yzmmbyfzm', 'cczkkmyff', 'fykkkkkmm', 'zyfmczcmf', 'ymfccfycy'] },
    } },
  lampa: { jm: 'Zhaslá chodba', kratce: 'TMA', rodina: 'poradi', veta: 'Ve tmě nevidíš, co je ve skále a kolik ran vydrží.', obrazky: [TMA, ...[0, 1, 2, 3].map(obrLampy)], deska: { t: 3 }, uprav: upravLampu, bezRudy: true, podklad: 'kamen', vrstva: (x) => [obrLampy(x.max - x.t)], mise: (m) => !!m.tma?.length || !!m.prekazky?.lampa?.length, pole: (x) => x.prekazka === 'lampa',
    karta: { ikona: obrLampy(1), pomer: .95, titul: 'ZHASLÁ CHODBA', nadpisy: ['JAK SI ROZSVÍTÍŠ', 'CO VE TMĚ NEVIDÍŠ'], jak: 'Spoj kameny vedle lampy nebo ji zasáhni power-upem, krumpáčem či pádem věci. Rána přidá jeden dílek.', co: 'Nevidíš obsah ani výdrž skály. Každý dílek osvětlí větší kus chodby. Po třetím lampa zmizí, světlo zůstane. I potmě můžeš kopat. Pole rozsvítí první rána nebo světlice.', ukazky: ['lampaSviti', 'tmaRana'], popisky: ['KAŽDÁ RÁNA SVÍTÍ DÁL', 'RÁNA ROZSVÍTÍ I SKÁLU'] },
    ukazky: {
      lampaSviti: { dosyp: 254, okno: [2, 3, 5, 6], rychle: true, prekazky: { lampa: [[4, 5]] }, tma: [3, 4, 5, 6, 2].flatMap((x) => [5, 6, 7, 8].map((y) => [x, y])).filter(([x, y]) => x !== 4 || y !== 5), kroky: [['tah', [3, 4], [4, 4]], ['tah', [3, 4], [4, 4]]], mapa: ['fcfymmczz', 'yycyfmzcz', 'mzfmfyzmy', 'yfyfcfmcz', 'cfmmfzyym', 'kkkkkkkkk', 'khkVkkkkk', 'khkkhkkkk', 'kkkkkkkkk'] },
      tmaRana: { dosyp: 226, okno: [2, 2, 5, 5], tma: [2, 3, 4, 5, 6].flatMap((x) => [[x, 5], [x, 6]]), kroky: [['tah', [3, 4], [4, 4]]], mapa: ['yzfyyzzyc', 'zmmcmycyf', 'zyyfyzfzc', 'myczmycmz', 'czymcmczy', 'kkkKwkkkk', 'kkkkkkkkk', 'fcfmfzzcf', 'zfzymzycz'] },
    },
    cil: { typ: 'lampy', obr: obrLampy(3), jm: 'LAMPY', delej: 'rozsviť', kolik: (n) => `${n} ${n === 1 ? 'lampu' : n > 1 && n < 5 ? 'lampy' : 'lamp'}`,
      karta: { ikona: obrLampy(3), pomer: .95, titul: 'NOVÝ CÍL: ROZSVIŤ LAMPY', nadpisy: CIL, jak: 'Rozsviť všechny tři dílky na každé lampě. Každá rána rozsvítí jeden, ať je jakkoli silná.', co: 'Platí spojení vedle lampy, power-up, krumpáč i pád věci. Když svítí všechny tři dílky, lampa se započítá a zmizí. Světlo po ní zůstane.', ukazky: ['cilLampy', 'lampaSilna'], popisky: ['TŘI DÍLKY, TŘI RÁNY', 'SILNÁ RÁNA ROZSVÍTÍ JEDEN'] },
      ukazky: {
        cilLampy: { dosyp: 510, okno: [2, 2, 5, 5], rychle: true, pruh: 'cil', cile: [{ typ: 'lampy', n: 1 }], prekazky: { lampa: [[4, 5]] }, kroky: [['odpal', [5, 2]], ['odpal', [5, 6]], ['odpal', [3, 4]]], mapa: ['cfmyzyzmm', 'mzmzmccyy', 'zczymfycm', 'cmyyvcyzc', 'yymfmzfzz', 'fmufcmufy', 'kkkkkkkkk', 'fccmzzffm', 'czczmycmm'] },
        lampaSilna: { dosyp: 427, okno: [2, 2, 5, 5], pruh: 'cil', cile: [{ typ: 'lampy', n: 1 }], stroj: { naloz: 2 }, prekazky: { lampa: [[4, 5]] }, kroky: [['odpal', [4, 4]]], mapa: ['fymffzyzf', 'fmycmzcmy', 'ymfcmccfc', 'mymyczffz', 'fycmbyycy', 'kkkkkkkkk', 'kkkkkkkkk', 'ffzffcffz', 'mzffyfcyc'] },
      } } },
  retez: { jm: 'Řetěz', kratce: 'ŘETĚZ', rodina: 'brani', veta: 'Praskne, když jeho kámen zapojíš do spojení.', obrazky: [RETEZ, `${RETEZ}-praskly`, IKONA_RETEZU], naKameni: true, deska: { retez: true }, uprav: upravRetez, mise: maRetez(false), pole: (x) => !!x.retez && x.skupina === undefined,
    karta: { ikona: IKONA_RETEZU, pomer: .95, titul: 'ŘETĚZ', nadpisy: ['JAK HO PŘETRHNEŠ', 'CO DĚLÁ'], jak: 'Přiveď ke kameni na řetězu dva stejné a spoj je s ním. Řetěz praskne a kámen zůstane.', co: 'Kámen na řetězu neposuneš a sloupec nad ním nespadne. Spojení, které se ho jen dotkne, nestačí. Přetrhne ho i vrták, nálož, kanárek, krumpáč nebo pád věci. Blesk ne.', ukazky: ['retezSpojeni', 'retezDotek'], popisky: ['SPOJENÍ HO PŘETRHNE', 'POUHÝ DOTEK NESTAČÍ'] },
    ukazky: {
      retezSpojeni: { dosyp: 131, okno: [2, 2, 5, 5], prekazky: { retez: [[4, 4]] }, kroky: [['tah', [3, 5], [4, 5]]], mapa: ['fzymfzmcy', 'zyymzcyyz', 'mzmzyfymz', 'fymymmczf', 'zzfmmcfcy', 'ymcz_ymzz', 'fckkkkkcz', 'mcfcymyfz', 'zyzfyyccf'] },
      retezDotek: { dosyp: 62, okno: [2, 2, 5, 5], prekazky: { retez: [[4, 4]] }, kroky: [['tah', [4, 2], [3, 2]]], mapa: ['cycmzcfyz', 'mfmcyfcfy', 'cfmmymmcf', 'fzzmmzmyc', 'yfmffczyz', 'cfmc_ymcy', 'yzkkkkkcy', 'mmymycmyz', 'mcfzmzmzz'] },
    } },
  dlouhyRetez: { jm: 'Dlouhý řetěz', kratce: 'DLOUHÝ', rodina: 'brani', veta: 'Drží víc kamenů, stačí ho přetrhnout u jednoho.', obrazky: [RETEZ, IKONA_DLOUHEHO], mise: maRetez(true), pole: (x) => !!x.retez && x.skupina !== undefined,
    karta: { ikona: IKONA_DLOUHEHO, pomer: .95, titul: 'DLOUHÝ ŘETĚZ', nadpisy: ['JAK HO PŘETRHNEŠ', 'CO SE STANE'], jak: 'Zapoj do spojení kterýkoli z kamenů, které drží. Stačí jeden, na ostatních nezáleží.', co: 'Praskne celý řetěz a všechny jeho kameny se uvolní naráz. Každý z nich může mít jinou barvu.', ukazky: ['dlouhyRetezPraskne'], popisky: ['STAČÍ JEDEN KÁMEN, UVOLNÍ SE VŠECHNY'] },
    ukazky: {
      dlouhyRetezPraskne: { dosyp: 12, okno: [1, 2, 5, 5], prekazky: { retez: [[3, 4, { skupina: 1 }], [4, 4, { skupina: 1 }], [5, 4, { skupina: 1 }]] }, kroky: [['tah', [3, 2], [4, 2]]], mapa: ['fmfzcfcmz', 'mycymfmfy', 'fmfczyzmz', 'cfzfyfzzf', 'yzyzfcfmy', 'fzm___czf', 'ckkkkkkym', 'fczfyfzzy', 'yzfmzfccc'] },
    } },
  krapnik: { jm: 'Ledový krápník', kratce: 'KRÁPNÍK', rodina: 'brani', veta: 'Každá rána mu usekne pole nahoře.', obrazky: [LED_VRSEK, LED_STRED, LED_STRED2, LED_PATA, IKONA_KRAPNIKU], deska: {}, sloup: true, uprav: upravKrapnik, bezRudy: true, podklad: 'kamen', vrstva: (x) => [x.patro === x.t ? LED_VRSEK : x.patro === 1 ? LED_PATA : x.patro % 2 ? LED_STRED2 : LED_STRED],
    karta: { ikona: IKONA_KRAPNIKU, pomer: .95, titul: 'LEDOVÝ KRÁPNÍK', nadpisy: ['JAK HO ZKRÁTÍŠ', 'CO SE STANE'], jak: 'Spoj kameny hned vedle něj nebo nad ním. Platí i power-up, nářadí a pád věci.', co: 'Ubude vždycky shora, i když ho zasáhneš dole. Tři spojené kameny useknou jedno pole, čtyři dvě, nářadí vždycky jedno. Za jeden tah z něj ubudou nejvýš tři.', ukazky: ['krapnikDole', 'krapnikCtyri'], popisky: ['RÁNA DOLE, UBUDE NAHOŘE', 'ČTYŘI KAMENY, DVĚ POLE'] },
    cil: { typ: 'krapniky', obr: IKONA_KRAPNIKU, jm: 'KRÁPNÍKY', delej: 'rozbij', kolik: (n) => `${n} ${n === 1 ? 'krápník' : n < 5 ? 'krápníky' : 'krápníků'}`,
      karta: { ikona: IKONA_KRAPNIKU, pomer: .95, titul: 'NOVÝ CÍL: ROZBIJ KRÁPNÍKY', nadpisy: ['CO UDĚLAT', 'CO SE POČÍTÁ'], jak: 'Rozbij tolik ledových krápníků, kolik chce cíl mise.', co: 'Krápník se počítá, až zmizí celý. Ze skály musíš dostat i všechny věci.', ukazky: ['cilKrapnikZkraceny', 'cilKrapnik'], popisky: ['ZKRÁCENÝ SE NEPOČÍTÁ', 'POČÍTÁ SE, AŽ ZMIZÍ CELÝ'] },
      ukazky: {
        cilKrapnikZkraceny: { dosyp: 441, okno: [2, 2, 5, 7], pruh: 'cil', cile: [{ typ: 'krapniky', n: 1 }], prekazky: { krapnik: [[4, 6]] }, kroky: [['tah', [4, 3], [5, 3]]], mapa: ['zfcfymcyf', 'fccfymyyc', 'yzzmzzcfy', 'fycczczcy', 'fcfmfcczc', 'cfczmmymy', 'kkkkykkkk', 'kkkkzkkkk', 'kkkkzkkkk'] },
        cilKrapnik: { dosyp: 606, okno: [2, 2, 5, 7], pruh: 'cil', cile: [{ typ: 'krapniky', n: 1 }], stroj: { naloz: 4 }, prekazky: { krapnik: [[4, 6]] }, kroky: [['odpal', [6, 3]]], mapa: ['cycczcymf', 'ycfycmmcm', 'mmzmymymz', 'yzcmmfymz', 'zfyycfmzf', 'zczzcycfz', 'ccybzcmfc', 'kkkkykkkk', 'kkkkzkkkk'] },
      } },
    ukazky: {
      krapnikDole: { dosyp: 479, okno: [2, 2, 5, 7], prekazky: { krapnik: [[4, 4]] }, kroky: [['tah', [7, 2], [7, 3]]], mapa: ['mmzczzmcf', 'czfzmfzcc', 'cfccmccym', 'myyfyzfmz', 'czfczczfc', 'zyzmfmfyz', 'cyfzmccfy', 'mzzcczmmf', 'ccfzycmmm'] },
      krapnikCtyri: { dosyp: 150, okno: [2, 2, 5, 7], prekazky: { krapnik: [[4, 5]] }, kroky: [['tah', [3, 3], [4, 3]]], mapa: ['mmfmyyfyz', 'fyczyzccf', 'yfcyfcycy', 'fyymccmmc', 'zmmzmmymc', 'cfzmzyfzf', 'kkkkmkkkk', 'kkkkzkkkk', 'kkkkmkkkk'] },
    } },
  vypust: { jm: 'Výpusť', kratce: 'VÝPUSŤ', rodina: 'poradi', veta: 'Číslo říká, o kolik řad klesne voda.', obrazky: [VYPUST, `${VYPUST}-praskla`, 'prepazka'], deska: { t: 1 }, uprav: upravVypust, bezRudy: true, podklad: 'kamen', vrstva: VYPUST, mise: (m) => !!m.voda, lezi: (m) => !!m.prekazky?.vypust?.length, /* v seznamu jen tam, kde výpusť opravdu je */ pole: (x) => x.prekazka === 'vypust',
    karta: { ikona: VYPUST, pomer: .95, titul: 'VODA A VÝPUSŤ', nadpisy: ['CO JDE POD VODOU', 'JAK VODU PUSTÍŠ'], jak: 'Pod vodou kameny padají a spojují se, ale neprohodíš je. Spojení může sahat přes hladinu.', co: 'Spoj kameny vedle poklopu s číslem. To je výpusť. Číslo říká, o kolik řad voda klesne. O první řadu klesne na konci tahu, kdy výpusť praskne. Pak klesá o řadu za tah.', ukazky: ['vodaTrojice', 'vodaKlesa'], popisky: ['POD VODOU NEPROHODÍŠ', 'KAŽDÝ TAH O ŘADU NÍŽ'] },
    ukazky: {
      vodaTrojice: { dosyp: 851, okno: [2, 2, 5, 5], rychle: true, voda: 5, kroky: [['marne', [4, 4], [4, 5]], ['tah', [3, 4], [3, 5]]], mapa: ['cmffcyfzf', 'ymfzzfcyz', 'fzcfcmcyc', 'zfymmcfcz', 'zmyycyycz', 'kkmzcfykk', 'kkkkkkkkk', 'mzcfcmcmz', 'zzfycyfyz'] },
      vodaKlesa: { dosyp: 131, okno: [2, 2, 5, 6], rychle: true, voda: 3, prekazky: { vypust: [[4, 5, { rad: 2 }]] }, kroky: [['tah', [4, 4], [4, 5]], ['tah', [2, 5], [3, 5]]], mapa: ['fcfczmymm', 'mccmmzmcc', 'zmfmcfyyz', 'zyfyczczm', 'cmyyfyfcc', 'kkkkykkkk', 'kkkkkkkkk', 'kkkkkkkkk', 'mzyyccfcz'] },
    },
    cil: { typ: 'vypusti', obr: VYPUST, jm: 'VÝPUSTI', delej: 'otevři', kolik: (n) => `${n} ${n === 1 ? 'výpusť' : n > 1 && n < 5 ? 'výpusti' : 'výpustí'}`,
      karta: { ikona: VYPUST, pomer: .95, titul: 'NOVÝ CÍL: OTEVŘI VÝPUSTI', nadpisy: CIL, jak: 'Rozbij tolik výpustí, kolik chce cíl mise. Které to budou, je na tobě.', co: 'Když otevřeš dvě, jejich čísla se sečtou. Voda ale klesá pořád o jednu řadu za tah. Počítá se i výpusť, která už je na suchu.', ukazky: ['cilVypust', 'vypustiDve'], popisky: ['VYBER SI, KTEROU OTEVŘEŠ', 'DVĚ ČÍSLA SE SEČTOU'] },
      ukazky: {
        cilVypust: { dosyp: 630, okno: [2, 2, 5, 6], pruh: 'cil', cile: [{ typ: 'vypusti', n: 1 }], voda: 3, prekazky: { vypust: [[3, 5, { rad: 1 }], [5, 5, { rad: 3 }]] }, kroky: [['tah', [2, 5], [2, 6]]], mapa: ['zmccmcmyz', 'fzyycfyzc', 'mzfmfcymc', 'yffycyfcy', 'cfczmymff', 'kkkykmkkk', 'kkkkkkkkk', 'kkkkkkkkk', 'mccyffyzm'] },
        vypustiDve: { dosyp: 427, okno: [2, 2, 5, 6], pruh: 'cil', cile: [{ typ: 'vypusti', n: 2 }], voda: 3, prekazky: { vypust: [[3, 5, { rad: 1 }], [4, 5, { rad: 2 }]] }, kroky: [['tah', [4, 4], [4, 5]]], mapa: ['yzffmycmz', 'cmyymfcmc', 'cfcmymycz', 'ffzfycmyy', 'cyffzffcf', 'kkkfzkkkk', 'kkkkkkkkk', 'kkkkkkkkk', 'mzffyfcyc'] },
      } } },
  mokryPrach: { jm: 'Prach ve vodě', kratce: 'PRACH', rodina: 'poradi', veta: 'Prach ve vodě nechytne.', mise: (m, z) => !!m.voda && (!!m.sudy?.length || /[bNn]/.test(z) || !!m.prinasi?.naradi?.bomba), pole: () => false,
    karta: { ikona: IKONA_PRACHU, pomer: .95, titul: 'PRACH VE VODĚ', nadpisy: ['CO NEVYBUCHNE', 'CO FUNGUJE DÁL'], jak: 'Nálož, bomba, dynamit ani sud ve vodě nevybuchnou. Výbuch shora se zastaví na hladině.', co: 'Mokrá nálož počká, až oschne. Vrták, sonar, Blesk i kanárek fungují i pod vodou, jen je tam nepřetáhneš. U sonaru s volbou barvy vyber barvu a ťukni na ni znovu.', ukazky: ['prachHladina', 'vrtakVeVode'], popisky: ['MOKRÁ NÁLOŽ NEVYBUCHNE', 'VRTÁK JEDE I VE VODĚ'] },
    ukazky: {
      prachHladina: { dosyp: 129, okno: [2, 2, 5, 5], voda: 4, stroj: { prach: 1 }, kroky: [['odpal', [4, 4]]], mapa: ['cmycmczcm', 'yzyyzffzc', 'zfcmfmyyf', 'mcmfzzmfz', 'zyczbyzzm', 'kkzzbczkk', 'kkkkkkkkk', 'ymzcmzccy', 'ymczzyfcz'] },
      vrtakVeVode: { dosyp: 704, okno: [2, 2, 5, 5], voda: 4, kroky: [['odpal', [5, 4]]], mapa: ['zcfcmcmzz', 'zfycyfyzc', 'mczzcmfmz', 'cyzyzzfzf', 'mmfzzfcyc', 'kkhyufhkk', 'kkkkkkkkk', 'cfmzyzfzy', 'yyfmmzfym'] },
    } },
  mokrySud: { jm: 'Sud ve vodě', kratce: 'MOKRÝ SUD', rodina: 'poradi', veta: 'Ve vodě nebere náboje a nejde postrčit.', jenNavod: true, mise: (m) => !!m.voda && !!m.sudy?.length, lezi: () => false, pole: () => false,
    karta: { ikona: 'sud1', titul: 'SUD VE VODĚ', nadpisy: ['CO S NÍM NEJDE', 'KDYŽ HOŘÍ A SPADNE TAM'], jak: 'Pod hladinou nebere nové náboje a nejde postrčit. Ty, které už má, mu zůstanou.', co: 'Knot ve vodě zhasne a sudu zůstanou dva náboje. Až oschne, stačí jedno spojení vedle něj a knot znovu chytne.', ukazky: ['sudMokry', 'sudZhasne'], popisky: ['MOKRÝ SUD NÁBOJ NEBERE', 'VODA ZHASNE KNOT'] },
    ukazky: {
      sudMokry: { dosyp: 896, okno: [2, 2, 5, 5], voda: 4, sudy: [[5, 4, 1]], kroky: [['tah', [3, 4], [4, 4]]], mapa: ['fzyzfmzfc', 'zymyfmmyz', 'zcycmfzfm', 'ymzczcyzz', 'ccfycfzcy', 'kkkkmkkkk', 'kkkkkkkkk', 'yymcyzymy', 'yfymfmyfy'] },
      sudZhasne: { dosyp: 31, okno: [2, 2, 5, 5], rychle: true, voda: 4, sudy: [[4, 4, 2]], kroky: [['tah', [3, 5], [3, 6]], ['odpal', [5, 2]]], mapa: ['yfmzzfzmy', 'zcymzycfy', 'yccmyccmz', 'zzcffmfcy', 'ymzzfffcz', 'kkuzfzmkk', 'kkkkkkkkk', 'cfyyzcymz', 'zyfmmcccz'] },
    } },
  nadrze: { jm: 'Dvě nádrže', kratce: 'NÁDRŽE', rodina: 'poradi', veta: 'Každá strana přepážky má svou vodu.', obrazky: [IKONA_NADRZI], mise: (m) => Array.isArray(m.voda) && m.voda.length > 1, pole: () => false,
    karta: { ikona: IKONA_NADRZI, pomer: .95, titul: 'DVĚ NÁDRŽE', nadpisy: ['CO JE JINAK', 'CO JDE PŘES PŘEPÁŽKU'], jak: 'Přepážka dělí vodu na dvě nádrže. Číslo výpusti platí jen pro nádrž, ve které výpusť leží.', co: 'Kameny mezi nádržemi prohodíš, když jsou oba nad vodou. Samotná přepážka spojení ani power-up nezastaví. Pravidla pro vodu platí dál.', ukazky: ['nadrzeJedna', 'nadrzePres'], popisky: ['KAŽDÁ STRANA MÁ SVOU VODU', 'NAD VODOU JDE PROHODIT'] },
    ukazky: {
      nadrzeJedna: { dosyp: 768, okno: [2, 2, 5, 6], voda: [[0, 4, 3], [4, 9, 3]], prekazky: { vypust: [[3, 6, { rad: 2 }]] }, kroky: [['tah', [4, 3], [4, 4]]], mapa: ['fymymfccy', 'zfycmmycm', 'zzfyzmcfm', 'ycfyffycy', 'yyzmyzffz', 'mycymyfcy', 'kkkmkkkkk', 'kkkkkkkkk', 'cmffyfyyc'] },
      nadrzePres: { dosyp: 420, okno: [2, 2, 5, 6], voda: [[0, 4, 2], [4, 9, 3]], kroky: [['tah', [3, 3], [3, 4]]], mapa: ['ymfcmccfc', 'mymyczffz', 'fycmyycyf', 'fzffcffzm', 'zffyfcycy', 'mcyczfyym', 'kkkkkkkkk', 'kkkkkkkkk', 'ffzmfczzf'] },
    } },
  puklina: { jm: 'Mrazivá puklina', kratce: 'PUKLINA', rodina: 'poradi', veta: 'Každý třetí tah na její cestě může zmrznout kámen.', obrazky: [1, 2, 3].map(obrPukliny).concat(LED_KAMEN, JINOVATKA), deska: { t: 3 }, uprav: upravPuklinu, bezRudy: true, podklad: 'kamen', vrstva: (x) => [obrPukliny(Math.max(1, x.t))],
    karta: { ikona: obrPukliny(3), pomer: .95, titul: 'MRAZIVÁ PUKLINA', nadpisy: ['JAK JI ZAVŘEŠ', 'CO DĚLÁ'], jak: 'Dej jí tři rány spojením vedle ní, power-upem, nářadím či pádem věci. Nejvýš dvě za tah.', co: 'Jinovatka značí cestu. Každý třetí tah se jedna puklina pokusí zmrazit kámen. O tah dřív zbělá, a když ho odsuneš, mráz ho mine. Zmrzlý nespojíš, spoj vedle něj a led praskne. Zavřená puklina rozpustí svůj led a nechá power-up.', ukazky: ['puklinaMrazi', 'puklinaZavre'], popisky: ['BÍLÝ JEŠTĚ POSUNEŠ', 'TŘETÍ RÁNA JI ZAVŘE'] },
    ukazky: {
      puklinaMrazi: { dosyp: 172, okno: [2, 2, 5, 5], rychle: true, mraz: 2, prekazky: { puklina: [[4, 5, { cesta: [[4, 4], [3, 4], [3, 3]] }]] }, kroky: [['tah', [2, 2], [2, 3]], ['tah', [3, 4], [4, 4]]], mapa: ['cyzymmzmf', 'cmzfczyzy', 'mffzmyymy', 'fmfyzcczz', 'cmmzccmcf', 'kkkkckkkk', 'kkkkkkkkk', 'yczcmczmc', 'zfcycfyzz'] },
      puklinaZavre: { dosyp: 64, okno: [2, 2, 5, 5], ran: 1, prekazky: { puklina: [[4, 5, { cesta: [[5, 5], [5, 4], [5, 3]], led: 3 }]] }, kroky: [['tah', [4, 2], [5, 2]]], mapa: ['czmzfcyzc', 'myzccymyf', 'ymcmyffmm', 'fmmfmcmfz', 'cfmcczzfz', 'kkcffykkk', 'kkykkkkkk', 'cfmyfmzcy', 'fmccycfcz'] },
    },
    cil: { typ: 'pukliny', obr: obrPukliny(3), jm: 'PUKLINY', delej: 'zavři', kolik: (n) => `${n} ${n === 1 ? 'puklinu' : n > 1 && n < 5 ? 'pukliny' : 'puklin'}`,
      karta: { ikona: obrPukliny(3), pomer: .95, titul: 'NOVÝ CÍL: ZAVŘI PUKLINY', nadpisy: ['CO UDĚLAT', 'CO SE POČÍTÁ'], jak: 'Zavři tolik mrazivých puklin, kolik chce cíl mise. Každá potřebuje tři rány.', co: 'Puklina se počítá, až se zavře. Ze skály musíš dostat i všechny věci.', ukazky: ['cilPuklinyDve', 'cilPuklinyTri'], popisky: ['DVĚ RÁNY NESTAČÍ', 'PO TŘETÍ SE POČÍTÁ'] },
      ukazky: {
        cilPuklinyDve: { dosyp: 763, okno: [2, 2, 5, 5], rychle: true, pruh: 'cil', cile: [{ typ: 'pukliny', n: 1 }], prekazky: { puklina: [[4, 5, { cesta: [[4, 4]] }]] }, kroky: [['odpal', [5, 2]], ['odpal', [5, 6]]], mapa: ['zcfzffccf', 'myzmyzzmz', 'yffmyzymy', 'fmfccmmfm', 'mmzmyycyy', 'zzufcmumc', 'kkkkkkkkk', 'zffccmfmz', 'cyzyzmzmm'] },
        cilPuklinyTri: { dosyp: 118, okno: [2, 2, 5, 5], ran: 1, pruh: 'cil', cile: [{ typ: 'pukliny', n: 1 }], prekazky: { puklina: [[4, 5, { cesta: [[4, 4]] }]] }, kroky: [['odpal', [5, 2]]], mapa: ['ffmcczffm', 'mmyzcfmym', 'zzfmmyzzy', 'yfzmfccmz', 'ymyfmfmfy', 'mcucfzzff', 'kkkkkkkkk', 'zzmfzyymy', 'zyfymmfyz'] },
      } } },
  zmrzlyKamen: { jm: 'Zmrzlý kámen', kratce: 'LED', rodina: 'brani', veta: 'Uvolní ho jakékoli spojení vedle něj.', obrazky: [LED_KAMEN, IKONA_ZMRZLEHO], jenNavod: true, mise: (m) => !!m.prekazky?.puklina?.length, pole: (x) => !!x.zmrzly,
    karta: { ikona: IKONA_ZMRZLEHO, pomer: .95, titul: 'ZMRZLÝ KÁMEN', nadpisy: ['JAK HO UVOLNÍŠ', 'CO DĚLÁ'], jak: 'Spoj kameny hned vedle něj, na barvě nezáleží. Platí i nářadí, pád věci a power-up kromě Blesku.', co: 'Dokud je v ledu, neprohodíš ho, nespojíš ho a kameny nad ním nespadnou. Když led praskne, kámen zůstane na desce.', ukazky: ['ledSpojeni', 'ledVrtak'], popisky: ['SPOJENÍ VEDLE HO UVOLNÍ', 'LED PRASKNE, KÁMEN ZBUDE'] },
    ukazky: {
      ledSpojeni: { dosyp: 126, okno: [2, 2, 5, 5], prekazky: { puklina: [[4, 5, { cesta: [[4, 4]], led: 1 }]] }, kroky: [['tah', [2, 3], [3, 3]]], mapa: ['yczmccmcf', 'fzfyfyzmm', 'fyzmfmmzf', 'zymcmzfcz', 'cfzmzzcfz', 'kkkkckkkk', 'kkkkkkkkk', 'mmccyyzfy', 'mfmzyzfyc'] },
      ledVrtak: { dosyp: 362, okno: [2, 2, 5, 5], stroj: { vrtak: 2 }, prekazky: { puklina: [[4, 5, { cesta: [[4, 4]], led: 1 }]] }, kroky: [['odpal', [4, 2]]], mapa: ['yymzcczmm', 'zycmyccyf', 'mzzyffmzc', 'ffycmmfmc', 'zyuffyfcf', 'kkkkckkkk', 'kkkkkkkkk', 'mfyzmymff', 'mfzyzyycc'] },
    } },
  kapsa: { jm: 'Plynová kapsa', kratce: 'KAPSA', rodina: 'poradi', veta: 'Praskne a pustí plyn. Ten bouchne, až ho zapálíš.', obrazky: [2, 3, 4].map(obrKapsy).concat('pruduch'), deska: { t: 1 }, uprav: upravKapsu, bezRudy: true, podklad: 'kamen', vrstva: (x) => [obrKapsy(x.tlak)],
    karta: { ikona: obrKapsy(3), pomer: .95, titul: 'PLYNOVÁ KAPSA', nadpisy: ['CO UDĚLÁŠ', 'CO DĚLÁ PLYN'], jak: 'Spoj kameny vedle kapsy a začne z ní utíkat plyn. Potom ten mrak zapal, třeba vrtákem, Bleskem nebo náloží.', co: 'Každý tah zabere tři další pole, dílky na kapse říkají, kolikrát ještě. Mrak bouchne celý a zasáhne skálu kolem. Co ještě nevyteklo, zmizí. Kanárek, sonar ani padající věc plyn nezapálí.', ukazky: ['kapsaUnika', 'kapsaZapal'], popisky: ['KAŽDÝ TAH O TŘI POLE VÍC', 'VRTÁK ZAPÁLÍ CELÝ MRAK'] },
    ukazky: {
        kapsaUnika: { dosyp: 636, okno: [2, 2, 5, 5], rychle: true, prekazky: { kapsa: [[4, 5, { tlak: 3 }]] }, kroky: [['tah', [2, 3], [2, 4]], ['tah', [3, 2], [3, 3]]], mapa: ['yzmzmcmmz', 'mcmfmmfcm', 'zmccfmyyc', 'myfzcfmzz', 'yfzfccycy', 'kkkkkkkkk', 'kkkkkkkkk', 'kkkkkkkkk', 'zymfcyfcm'] },
        kapsaZapal: { dosyp: 823, okno: [1, 2, 7, 5], rychle: true, pruduchy: [[4, 4, 3]], kroky: [['tah', [2, 4], [2, 5]], ['odpal', [4, 1]]], mapa: ['zzfcycycc', 'ymzfcffzz', 'cfmmcyyzm', 'ycmfycffm', 'yufmycfzz', 'kkkhhhkkk', 'kkkkkkkkk', 'cyyzcmmyc', 'mfcyfyzym'] },
    },
    cil: { typ: 'plyn', obr: obrKapsy(2) /* jediná mise s tímhle cílem má kapsy na dva dílky */, jm: 'KAPSY', delej: 'spal plyn', kolik: (n) => ['z žádné kapsy', 'z jedné kapsy', 'ze dvou kapes', 'ze tří kapes', 'ze čtyř kapes', 'z pěti kapes', 'ze šesti kapes'][n] ?? `z kapes: ${n}`,
      karta: { ikona: obrKapsy(2), pomer: .95, titul: 'NOVÝ CÍL: SPAL PLYN Z KAPES', nadpisy: ['CO UDĚLAT', 'CO SE POČÍTÁ'], jak: 'Zapal plyn z tolika kapes, kolik chce cíl mise. Jestli po jedné, nebo víc najednou, je na tobě.', co: 'Kapsa se počítá, až její plyn bouchne, i když ho vyteklo jen málo. Mraky, které se dotýkají stranou, bouchnou spolu. Power-upy v mraku se odpálí taky. Ze skály musíš dostat i všechny věci.', ukazky: ['cilPlynSyci', 'cilPlynBouchl'], popisky: ['KAPSA JEN SYČÍ: NEPOČÍTÁ SE', 'PLYN BOUCHL: POČÍTÁ SE'] },
      ukazky: {
        cilPlynSyci: { dosyp: 492, okno: [2, 2, 5, 5], pruh: 'cil', cile: [{ typ: 'plyn', n: 1 }], prekazky: { kapsa: [[4, 5, { tlak: 2 }]] }, kroky: [['odpal', [3, 4], {cil: 49}]], mapa: ['fccmzmzzc', 'zzmymcmzz', 'zmcyyzfcf', 'yczfqyyzy', 'zfmmymcfc', 'kkkkkkkkk', 'kkkkkkkkk', 'ymfmfmmcm', 'fzzmzfymm'] },
      cilPlynBouchl: { dosyp: 755, okno: [2, 2, 5, 5], pruh: 'cil', cile: [{ typ: 'plyn', n: 1 }], pruduchy: [[4, 4, 2]], plyn: [[3, 4], [4, 4], [5, 4]], kroky: [['odpal', [3, 4]]], mapa: ['fmcmcmfyf', 'fymzfzzcf', 'mmfyfcymy', 'cfmyvzfyf', 'fzmfzfyzf', 'kkkkkkkkk', 'kkkkkkkkk', 'mmcfzmmcf', 'ycfccycmm'] },
    } } },
  pychavka: { jm: 'Pýchavka', sklouz: 'Pýchavku vyfoukne spojení hned vedle ní.', kratce: 'PÝCHAVKA', rodina: 'poradi', veta: 'Spoj kameny vedle ní. Vyfoukne na opačnou stranu.', obrazky: [PYCHAVKA, 'pychavka-splaskla'], deska: { t: 1 }, bezRudy: true, podklad: 'kamen', vrstva: () => [PYCHAVKA],
    karta: { ikona: PYCHAVKA, pomer: .95, titul: 'PÝCHAVKA', nadpisy: ['JAK JI SFOUKNEŠ', 'CO UDĚLAJÍ VÝTRUSY'], jak: 'Spoj kameny hned vedle ní. Výtrusy letí na opačnou stranu až tři pole. Dráhy uvidíš, když na ni ťukneš.', co: 'Výtrusy jsou prášek z hub. Každé skále v cestě dají ránu. Kameny zarostou houbou: neprohodíš je, ale dál padají a spojují se. Nálož, kanárek i krumpáč pýchavku jen rozbijí, výtrusy nevyletí.', ukazky: ['pychavkaFouka', 'pychavkaZaroste'], popisky: ['SPOJÍŠ VLEVO, LETÍ DOPRAVA', 'KÁMEN ZAROSTE HOUBOU'] },
    ukazky: {
      pychavkaFouka: { dosyp: 532, okno: [2, 2, 6, 5], rychle: true, prekazky: { pychavka: [[4, 5]] }, kroky: [['tah', [5, 2], [5, 3]]], mapa: ['fyyfmzcmm', 'zymyyccyy', 'cfcmycmmz', 'ymzzcyzff', 'fcfzkkkkk', 'yfzckkkkk', 'mcyfkkkkk', 'fmyccmcym', 'zyzcffycy'] },
      pychavkaZaroste: { dosyp: 289, okno: [1, 2, 7, 5], rychle: true, prekazky: { pychavka: [[4, 5]] }, kroky: [['tah', [5, 7], [6, 7]]], mapa: ['fmmyfcfzy', 'ffmmycmmf', 'mzzfmfczf', 'cfcmcmzcz', 'mfcymfzyf', 'cmzzkmmfm', 'ymffyzfmy', 'zzmzmyycf', 'fmyfcczmy'] },
    } },
  houbovyKamen: { jenNavod: true, jm: 'Houba na kameni', kratce: 'HOUBA', rodina: 'poradi', veta: 'Kámen s houbou neprohodíš, ale padá a spojuje se dál.', obrazky: [HOUBA, IKONA_HOUBY], mise: (m) => !!m.houby?.length || !!m.prekazky?.pychavka?.length, pole: (x) => !!x.houba,
    karta: { ikona: IKONA_HOUBY, pomer: .95, titul: 'HOUBA NA KAMENI', nadpisy: ['JAK JI SHODÍŠ', 'CO DĚLÁ'], jak: 'Spoj kameny hned vedle zarostlého, na barvě nezáleží. Houba spadne a kámen zůstane.', co: 'Zarostlý kámen neprohodíš, ani když táhneš sousedním. Padá ale jako ostatní, a když se sejde se dvěma stejnými, zmizí i s houbou. Houba se sama nešíří.', ukazky: ['houbaShozena', 'houbaSpojena'], popisky: ['SPOJENÍ VEDLE JI SHODÍ', 'SPOJÍ SE I S HOUBOU'] },
    ukazky: {
      houbaShozena: { dosyp: 402, okno: [2, 2, 5, 5], rychle: true, houby: [[4, 4], [4, 5]], kroky: [['tah', [3, 3], [4, 3]]], mapa: ['fcycmzcfm', 'mcyfyzycc', 'mmffcyfzy', 'fzyyzmfcy', 'mfcfcfcmm', 'ffmyzzfcc', 'mmzyyfmff', 'zzmczymff', 'ymffzcymc'] },
      houbaSpojena: { dosyp: 137, okno: [2, 2, 5, 5], rychle: true, houby: [[4, 5]], kroky: [['tah', [3, 4], [3, 5]]], mapa: ['yczcfmczy', 'yzmfcczyz', 'mmcmzzmzy', 'cfmzyfczc', 'mzmffmzfm', 'ffyyffzcz', 'cmzmmcfyf', 'myfccmczz', 'czcffczmf'] },
    } },
  skoba: { jm: 'Koš se zlatem', kratce: 'KOŠ', rodina: 'poradi', veta: 'Přetni lana. Koš spadne tam, kde drželo poslední.', obrazky: [SKOBA, `${SKOBA}-zamek`, KOS, 'kos-rozbity', 'zlato'], deska: { t: 1 }, bezRudy: true, podklad: 'kamen', vrstva: (x) => [x.zamek ? `${SKOBA}-zamek` : SKOBA], mise: (m) => !!m.kose?.length, pole: (x) => x.prekazka === 'skoba' || x.k === 'kos',
    karta: { ikona: KOS, pomer: .95, titul: 'KOŠ SE ZLATEM', nadpisy: ['JAK PŘETNEŠ LANO', 'KAM KOŠ SPADNE'], jak: 'Každé lano drží ve skále železná skoba. Spoj kameny vedle ní nebo ji tref power-upem či nářadím. Blesk ji mine.', co: 'Na posledním laně se koš zhoupne nad sloupec jeho skoby. Lano přetneš až dalším tahem. Koš prorazí i nejtvrdší skálu, věc ho zastaví. Ťukni na skobu a uvidíš dopad.', ukazky: ['kosLana', 'kosPad'], popisky: ['BEZ SKOBY LANO PRASKNE', 'POSLEDNÍ LANO URČÍ SLOUPEC'] },
    ukazky: {
      kosLana: { dosyp: 774, okno: [1, 0, 7, 7], rychle: true, kose: [[2, { skoby: [[3, 5], [6, 5]], zlato: 6 }]], kroky: [['odpal', [4, 3]]], mapa: ['fz_cfmfzm', 'mc_zmzyzz', 'mmzzfcfmc', 'zmfmycczf', 'mfybfyffy', 'myfzfzzzc', 'kkkkkkkkk', 'cfcfmczcz', 'yczfzfccm'] },
      kosPad: { dosyp: 834, okno: [1, 0, 7, 9], rychle: true, kose: [[2, { skoby: [[3, 5], [6, 5]], zlato: 6 }]], kroky: [['odpal', [4, 3]], ['odpal', [4, 6]]], mapa: ['yy_ffzyfm', 'ym_yzfmff', 'cyyfmycmm', 'mcmzyfmzc', 'cyfbyzbzf', 'fzmzmmcmf', 'kkkkkkkkk', 'kkkkkkkkk', 'ymcfcfyyf'] },
    },
    cil: { typ: 'kose', obr: KOS, jm: 'KOŠE', delej: 'spusť', kolik: (n) => `${n} ${n === 1 ? 'koš' : n > 1 && n < 5 ? 'koše' : 'košů'}`,
      karta: { ikona: KOS, pomer: .95, titul: 'NOVÝ CÍL: SPUSŤ KOŠE', nadpisy: ['CO UDĚLAT', 'CO SE POČÍTÁ'], jak: 'Přetni všechna lana tolika košům, kolik chce cíl mise. Ťukni na koš a uvidíš, která lana jsou jeho.', co: 'Koš se počítá, když spadne, i kdyby ho cestou něco zastavilo. Dokud visí, nepočítá se. Kolik zlata z něj dostaneš, má napsané na sobě. Ze skály musíš dostat i všechny věci.', ukazky: ['kosLana', 'kosPad'], popisky: ['VISÍ: NEPOČÍTÁ SE', 'SPADL: POČÍTÁ SE'] } } },
  pisek: { jm: 'Náhon', kratce: 'NÁHON', rodina: 'poradi', veta: 'Prokopej vodě cestu k sítu. Nahoru voda neteče.', obrazky: [PISEK, IKONA_NAHONU, 'stavidlo', 'sito', 'pisek-na-dne', 'nahon-koryto', 'nahon-voda', 'nahon-roh', 'zlato'], deska: { t: 1 }, uprav: upravPisek, bezRudy: true, podklad: 'kamen', vrstva: () => [PISEK], mise: (m) => !!m.stavidla?.length,
    karta: { ikona: IKONA_NAHONU, pomer: .95, titul: 'NOVÝ CÍL: VYPLAV PÍSEK', nadpisy: ['CO UDĚLAT', 'CO DĚLÁ VODA'], jak: 'Náhon je cesta pro vodu. Prokopej ji od stavidla, kde voda přitéká, až k sítu. Nahoru voda neteče.', co: 'Hotovou cestou teče voda napořád. Po každém tahu dá ránu skále s pískem vedle sebe. Volný písek odplaví do síta a počítá se. Hraješ jako na suchu. Ťukni na stavidlo nebo na písek a uvidíš, kam voda dosáhne.', ukazky: ['nahonCesta', 'nahonPlavi'], popisky: ['VODA TEČE AŽ K SÍTU', 'PÍSEK VEDLE ODPLAVÍ'] },
    ukazky: {
      nahonCesta: { dosyp: 505, okno: [1, 2, 7, 7], rychle: true, stavidla: [[2, 3]], sita: [[6, 7]], prekazky: { pisek: [[6, 5]] }, kroky: [['odpal', [4, 3]]], mapa: ['zzmyczfcm', 'zfymmfymc', 'yffmzyzzc', 'yymccmmyy', 'cfzbcczmf', 'hhhhhhhhh', 'kkkzcymcc', 'kkkyymcyf', 'mfmczyfzc'] },
      nahonPlavi: { dosyp: 673, okno: [2, 2, 5, 6], rychle: true, pruh: 'cil', cile: [{ typ: 'pisek', n: 2 }], stavidla: [[2, 2]], sita: [[6, 6]], prekazky: { pisek: [[3, 7], [5, 7, { t: 2 }]] }, kroky: [['tah', [2, 4], [2, 5]]], mapa: ['zcyfmczfy', 'zmyfcczcf', 'fczccffyf', 'cmczmfymy', 'ymmfymffz', 'yzffmycmz', 'cmyymfcmc', 'kkkkkkkkk', 'cfcmymycz'] },
    },
    cil: { typ: 'pisek', obr: PISEK, jm: 'PÍSEK', delej: 'vyplav', kolik: (n) => `${n} ${n > 0 && n < 5 ? 'pole' : 'polí'} písku` } },
  kvadr: { jm: 'Žulový kvádr', sklouz: 'Na kvádr tohle nestačí. Spoj kameny u něj, nebo ho zasáhni vrtákem či náloží.', kratce: 'KVÁDR', rodina: 'poradi', veta: 'Praskne rovně skrz a zůstane jen největší kus.', obrazky: ['kvadr', 'kvadr-titan', IKONA_KVADRU], deska: { t: 1 }, obdelnik: true, uprav: upravKvadr, bezRudy: true, podklad: 'kamen', vrstva: () => [ZULA],
    karta: { ikona: IKONA_KVADRU, pomer: .95, titul: 'ŽULOVÝ KVÁDR', nadpisy: ['CO SE STANE', 'ČÍM HO ZLOMÍŠ'], jak: 'Spoj kameny u kvádru a praskne od nich rovně skrz. Zůstane největší kus. Když jsou největší dva stejné, rozsype se všechno.', co: 'Vrták a výbuch lámou kvádr v místě zásahu. Bomba ani jiné nářadí, parťáci, kanárek a Blesk nezaberou. Než pustíš kámen, bílá čára ukáže, kde kvádr praskne. Co svítí, zůstane.', ukazky: ['kvadrKraj', 'kvadrPul'], popisky: ['NEJVĚTŠÍ KUS ZŮSTANE', 'NEJVĚTŠÍ JSOU DVA: NIC'] },
    ukazky: {
      kvadrKraj: { dosyp: 804, okno: [2, 2, 5, 5], rychle: true, prekazky: { kvadr: [[4, 2, { w: 2, h: 4 }]] }, kroky: [['tah', [3, 3], [4, 3]]], mapa: ['yfmzzfmmc', 'mmyyzmcmf', 'ymmzmmzzy', 'yfmyzcczc', 'cyymmfccy', 'zfcfymymf', 'myzzyymcy', 'kkkkkkkkk', 'zfzfyfmyz'] },
      kvadrPul: { dosyp: 472, okno: [2, 2, 5, 5], rychle: true, pruh: 'cil', cile: [{ typ: 'kvadry', n: 1 }], prekazky: { kvadr: [[4, 3, { w: 2, h: 3, titan: [[1, 1]] }]] }, kroky: [['tah', [4, 3], [5, 3]]], mapa: ['myzmfycym', 'fcfzzffcm', 'cmzfyczzy', 'ccmzfzcyf', 'myyczmmyc', 'ycmyyycfy', 'yyfmzffyc', 'kkkkkkkkk', 'ymfzczzyz'] },
    },
    cil: { typ: 'kvadry', obr: IKONA_KVADRU, jm: 'KVÁDRY', delej: 'rozlom', kolik: (n) => `${n} ${n === 1 ? 'kvádr' : n > 1 && n < 5 ? 'kvádry' : 'kvádrů'}`,
      karta: { ikona: IKONA_KVADRU, pomer: .95, titul: 'NOVÝ CÍL: ROZLOM KVÁDRY', nadpisy: ['CO UDĚLAT', 'CO SE POČÍTÁ'], jak: 'Rozlom tolik žulových kvádrů, kolik chce cíl mise. Každý se musí rozsypat celý.', co: 'Dokud z kvádru zbývá aspoň kousek, nepočítá se. Počítá se i ten, který rozlomí vrták, výbuch, lavina nebo pád věci. Ze skály musíš dostat i všechny věci.', ukazky: ['cilKvadrZbyl', 'kvadrPul'], popisky: ['KUS ZBYL: NEPOČÍTÁ SE', 'NEZBYLO NIC: POČÍTÁ SE'] },
      ukazky: {
        cilKvadrZbyl: { dosyp: 804, okno: [2, 2, 5, 5], rychle: true, pruh: 'cil', cile: [{ typ: 'kvadry', n: 1 }], prekazky: { kvadr: [[4, 2, { w: 2, h: 4 }]] }, kroky: [['tah', [3, 3], [4, 3]]], mapa: ['yfmzzfmmc', 'mmyyzmcmf', 'ymmzmmzzy', 'yfmyzcczc', 'cyymmfccy', 'zfcfymymf', 'myzzyymcy', 'kkkkkkkkk', 'zfzfyfmyz'] },
      } } },
  znelec: { jm: 'Znělec', sklouz: 'Znělec rozbije jen ozvěna spojení, které složíš přesně naproti.', kratce: 'ZNĚLEC', rodina: 'poradi', veta: 'Rozbije ho jen ozvěna spojení, které složíš přesně naproti.', obrazky: [ZNELEC, 'znelec-praskly', 'znacka-osy'], deska: { t: 1 }, bezRudy: true, podklad: 'kamen', vrstva: () => [ZNELEC],
    karta: { ikona: ZNELEC, pomer: .95, titul: 'ZNĚLEC', nadpisy: ['KDE SE OZVE', 'JAK HO ROZBIJEŠ'], jak: 'Ťukni na znělec. Ve druhé půlce desky se rozsvítí místo přesně naproti němu. Půlky dělí značky na rámu.', co: 'Spoj tam kameny. Ozvěna rozbije znělec, obyčejné skále dá jednu ránu. Ozve se jen spojení, které uděláš prstem. Lavina, power-up ani nářadí ozvěnu neudělají.', ukazky: ['znelecNaproti', 'znelecCil'], popisky: ['SPOJÍŠ TADY, OZVE SE TAM', 'ZNĚLEC ROZBIJE OZVĚNA'] },
    ukazky: {
      znelecNaproti: { dosyp: 898, okno: [1, 2, 7, 5], rychle: true, osa: 's', prekazky: { znelec: [[6, 4]] }, kroky: [['tah', [2, 2], [3, 2]]], mapa: ['fcmcfmzcy', 'fzmzmycmz', 'myzzcmcfm', 'yymyfzzmf', 'fzzyzycfc', 'zmzfmcczm', 'cyfyzmzcz', 'kkkkkkkkk', 'mzyfymmzm'] },
      znelecCil: { dosyp: 9, okno: [1, 2, 7, 5], rychle: true, osa: 's', pruh: 'cil', cile: [{ typ: 'znelce', n: 2 }], prekazky: { znelec: [[5, 5], [6, 5]] }, kroky: [['tah', [5, 2], [6, 2]]], mapa: ['mcyzmyzcy', 'zccmfycym', 'ymyzyzmcy', 'ccmcmfzcz', 'fycfcmyfy', 'myzyfzfzc', 'ycycmyfcy', 'kkkkkkkkk', 'mzzfycmff'] },
    },
    cil: { typ: 'znelce', obr: ZNELEC, jm: 'ZNĚLCE', delej: 'rozezni', kolik: (n) => `${n} ${n === 1 ? 'znělec' : n > 1 && n < 5 ? 'znělce' : 'znělců'}`,
      karta: { ikona: ZNELEC, pomer: .95, titul: 'NOVÝ CÍL: ROZEZNI ZNĚLCE', nadpisy: ['CO UDĚLAT', 'CO SE POČÍTÁ'], jak: 'Rozezni tolik znělců, kolik chce cíl mise. Spojuj kameny přesně naproti nim.', co: 'Znělec se počítá, až zazvoní a rozpadne se na střepy. Když jich jedno spojení rozezní víc, počítá se každý. Ze skály musíš dostat i všechny věci.', ukazky: ['cilZnelecStoji', 'znelecCil'], popisky: ['STOJÍ: NEPOČÍTÁ SE', 'ZAZVONIL: POČÍTÁ SE'] },
      ukazky: {
        cilZnelecStoji: { dosyp: 441, okno: [1, 2, 7, 5], rychle: true, osa: 's', pruh: 'cil', cile: [{ typ: 'znelce', n: 1 }], prekazky: { znelec: [[6, 4]] }, kroky: [['tah', [3, 1], [4, 1]]], mapa: ['fczzczmzc', 'mffmfczcz', 'yzcfymmzm', 'mcfmmzzyz', 'ymyfcffcc', 'mcmfmcczy', 'zccyfyfcm', 'kkkkkkkkk', 'cfmyzzcym'] },
      } } },
  // Osa napříč: v misi osa: 'v'. Na desce nic neleží, jen karta v první misi, kde ozvěna chodí nahoru a dolů.
  osaNapric: { jm: 'Osa napříč', kratce: 'NAPŘÍČ', rodina: 'poradi', veta: 'Co spojíš nahoře, ozve se dole. A naopak.', obrazky: ['znacka-osy'], mise: (m) => m.osa === 'v', pole: () => false,
    karta: { ikona: 'znacka-osy', pomer: .95, titul: 'OSA NAPŘÍČ', nadpisy: ['CO JE JINAK', 'CO PLATÍ DÁL'], jak: 'Osa je čára mezi značkami na rámu. Teď vede napříč: co spojíš nahoře, ozve se dole přesně naproti.', co: 'Platí to i zdola nahoru. Ťukni na znělec a rozsvítí se, kde máš spojit kameny. Řada přesně mezi značkami ozvěnu nemá.', ukazky: ['osaNahore', 'osaDole'], popisky: ['SPOJÍŠ NAHOŘE', 'OZVE SE DOLE'] },
    ukazky: {
      osaNahore: { dosyp: 539, okno: [1, 1, 7, 7], rychle: true, osa: 'v', kroky: [['tah', [1, 5], [2, 5]]], mapa: ['yffymfmyf', 'ycmcycczm', 'zfzccymmy', 'zzcffmyzm', 'fcyzczfyc', 'czyzycfzy', 'kkkkkkkkk', 'kkkkkkkkk', 'ymyfzfzmc'] },
      osaDole: { dosyp: 506, okno: [1, 1, 7, 7], rychle: true, osa: 'v', prekazky: { znelec: [[4, 6]] }, kroky: [['tah', [1, 3], [1, 4]]], mapa: ['yzcyymzzc', 'czyzmzmzc', 'mmzyzmfmy', 'fmzfzfcmc', 'yzfzfyzcy', 'yyfyzczcf', 'kkkkkkkkk', 'kkkkkkkkk', 'mmffmcmcz'] },
    } },
  // Drezína: dreziny: [[x, y, směr 1 | -1, zvednutá páka 0 levá | 1 pravá], …], x = levé ze dvou polí. Trať vede v řadě až ke kraji desky. Pravidla v jadro.mjs (pumpuj).
  drezina: { jm: 'Drezína', kratce: 'DREZÍNA', rodina: 'poradi', veta: 'Popojede, když spojíš kameny vedle zvednuté páky.', obrazky: ['drezina-leva', 'drezina-prava', 'trat-kolej', 'vlacek-tunel-vlevo', 'vlacek-tunel-vpravo', 'lucerna-trati0', 'lucerna-trati1', IKONA_DREZINY], mise: (m) => !!m.dreziny?.length, pole: (x) => x.k === 'drez',
    karta: { ikona: IKONA_DREZINY, pomer: .8, titul: 'DREZÍNA', nadpisy: ['JAK PUMPUJEŠ', 'KAM MÁ DOJET'], jak: 'Drezína je vozík se dvěma pákami. Spoj kameny jen u zvednuté páky. Drezína popojede o pole a zvedne se ta druhá.', co: 'Dojeď až do tunelu. Když drezína narazí do skály, dá jí ránu a nepopojede. Páky se i tak vymění. Při spojení u obou pák zůstane stát. Nářadí páku nestlačí.', ukazky: ['drezinaJede', 'drezinaObe'], popisky: ['ZVEDNUTÁ PÁKA: JEDE', 'OBĚ PÁKY: ZŮSTANE STÁT'] },
    ukazky: {
      drezinaJede: { dosyp: 660, okno: [1, 2, 8, 5], rychle: true, dreziny: [[2, 5, 1, 0]], kroky: [['tah', [3, 2], [4, 2]]], mapa: ['yyfymycmm', 'ccmfmczcy', 'mczcfmfyf', 'cyzcffcyf', 'zzymcmzmm', 'zc__cffyc', 'ycmyzmczy', 'kkkkkkkkk', 'mzfycmzyf'] },
      drezinaObe: { dosyp: 711, okno: [1, 2, 8, 5], rychle: true, dreziny: [[2, 5, 1, 0]], kroky: [['tah', [4, 4], [4, 5]]], mapa: ['mffzyzffm', 'ycmzcmyym', 'fcmccfcmy', 'myczffzfy', 'cmyycyffz', 'ff__cffzm', 'zffyfcycy', 'kkkkkkkkk', 'mcyczfyym'] },
    },
    cil: { typ: 'dreziny', obr: IKONA_DREZINY, jm: 'DREZÍNY', delej: 'vyprav', kolik: (n) => `${n} ${n === 1 ? 'drezínu' : n > 1 && n < 5 ? 'drezíny' : 'drezín'}` } },
  zhavyKov: { jm: 'Žhavý kov', obrazky: [KAPKA_KOVU, 'zhava-stopa', 'zlab-kovu', 'zlab-kovu-tece'], kratce: 'KOV', rodina: 'poradi', veta: 'Propálí se skálou, která nevydrží víc ran, než má číslo.', mise: (m) => !!m.zhavy?.length || !!m.prekazky?.kelimek?.length, pole: (x) => x.k === 'zhavy',
    karta: { ikona: KAPKA_KOVU, pomer: .95, titul: 'ŽHAVÝ KOV', nadpisy: ['KTEROU SKÁLOU PROJDE', 'JAK S NÍM HNEŠ'], jak: 'Číslo na kapce je její síla. Dvojka propálí skálu na jednu i dvě rány. Tvrdší ji zastaví. Skálou se číslo nemění.', co: 'Postrč kapku o jedno nebo dvě pole na kteroukoli stranu. Stojí to tah, i když se nic nespojí. Kameny nepropálí, na těch jen leží. Dole odteče a znovu kápne ze žlabu nahoře.', ukazky: ['kovPropal', 'kovObeh'], popisky: ['PROPÁLÍ SE SKÁLOU', 'ODTEČE A KÁPNE SHORA'] },
    ukazky: {
      kovPropal: { dosyp: 293, okno: [2, 2, 5, 6], rychle: true, zlab: 8, zhavy: [[3, 4, 2]], kroky: [['tah', [4, 3], [4, 4]]], mapa: ['ffyzmzymz', 'fyfcfmzyc', 'mcmzyczmm', 'mzcfyymfy', 'yzy_mzmff', 'kkk%hkkkk', 'kkkkkkkkk', 'kkk%%%kkk', 'czfyfzmmm'] },
      kovObeh: { dosyp: 41, okno: [2, 0, 5, 9], rychle: true, zlab: 4, zhavy: [[3, 8, 1]], kroky: [['tah', [8, 3], [8, 4]]], mapa: ['mfyfcymcf', 'zzffzzmzc', 'zmzyyffzf', 'mcmfzczmm', 'cyyzmyzcf', 'cmzfyfczm', 'zfmfzmffc', 'fycymmyfy', 'kky_fkkkk'] },
    } },
  slitiKovu: { jm: 'Slití kovu', kratce: 'SLITÍ', rodina: 'poradi', veta: 'Kapky vedle sebe se slijí a čísla se sečtou.', mise: (m) => (m.zhavy?.length ?? 0) + (m.prekazky?.kelimek?.length ?? 0) > 1, pole: () => false,
    karta: { ikona: KAPKA_KOVU, pomer: .95, titul: 'SLITÍ KOVU', nadpisy: ['KDY SE SLIJÍ', 'KDE KAPKA ZŮSTANE'], jak: 'Kapky, které dopadnou vedle sebe nebo na sebe, se slijí v jednu. Čísla se sečtou: jedna a dvě jsou tři.', co: 'Slitá kapka leží tam, kde byla ta nižší. Když byly stejně vysoko, leží na místě té s větším číslem, a když mají i čísla stejná, na místě té levé. Našikmo se neslijí a v letu taky ne.', ukazky: ['kovSlije', 'kovSilna'], popisky: ['ČÍSLA SE SEČTOU', 'SILNĚJŠÍ PROPÁLÍ TVRDŠÍ'] },
    ukazky: {
      kovSlije: { dosyp: 566, okno: [2, 2, 5, 5], rychle: true, zlab: 8, zhavy: [[2, 5, 1], [5, 5, 2]], kroky: [['tah', [5, 2], [5, 3], {dal: 2}]], mapa: ['ymcfymzmf', 'fyczcmycc', 'cyfyczyym', 'zcczmmzyc', 'myccyfmzz', 'yf_fm_zcf', 'fycmmfmcz', 'kkkkkkkkk', 'yffyfcfcm'] },
      kovSilna: { dosyp: 33, okno: [2, 2, 5, 6], rychle: true, zlab: 8, zhavy: [[2, 5, 1], [5, 5, 1]], kroky: [['tah', [5, 2], [5, 3], {dal: 2}]], mapa: ['cyyzfcmfc', 'zyzzyffzz', 'cmycfyccz', 'ffcmczmzy', 'cmmcyczcy', 'mc_cy_mzc', 'kkkkkkkkk', '%%%%%%%%%', 'cfzmzfccz'] },
    } },
  kelimek: { jm: 'Kelímek', sklouz: 'Kelímek rána nerozbije. Přetáhni do něj sousední kámen.', obrazky: [`${KELIMEK}2-0`, `${KELIMEK}2-1`, `${KELIMEK}3-0`, `${KELIMEK}3-1`, `${KELIMEK}3-2`], info: (x, sklonuj) => `Kelímek: přetáhni do něj sousední kámen. Ještě chce ${sklonuj(x.oka - x.plna, 'kámen', 'kameny', 'kamenů')}.`, roztekl: ['kelímek se roztekl', 'Ke kelímku už nemohl přijít žádný kámen, proto se roztekl sám.'], kratce: 'KELÍMEK', rodina: 'poradi', veta: 'Přetáhni do něj sousední kámen a roztaví se.', deska: { t: 1 }, uprav: upravKelimek, bezRudy: true, podklad: 'kamen', vrstva: (x) => [`${KELIMEK}${x.oka}-${x.plna}`],
    karta: { ikona: `${KELIMEK}3-1`, pomer: .95, titul: 'KELÍMEK', nadpisy: ['JAK HO NAPLNÍŠ', 'CO Z NĚJ BUDE'], jak: 'Přetáhni do něj kámen z pole vedle, nad ním nebo pod ním. Kámen zmizí a stojí to jeden tah.', co: 'Oko je díra na jeden kámen. Na barvě nezáleží a nic se spojit nemusí. Až budou všechna oka plná, kelímek se rozteče a zbude kapka. Kolik měl ok, takové má číslo. Power-up, duhový ani zmrzlý kámen nebere, a na řetězu taky ne.', ukazky: ['kelimekHod', 'kelimekPlny'], popisky: ['KÁMEN HOĎ DOVNITŘ', 'PLNÝ SE ROZTEČE'] },
    ukazky: {
      kelimekHod: { dosyp: 673, okno: [2, 2, 5, 5], rychle: true, zlab: 8, prekazky: { kelimek: [[4, 6, { oka: 3, plna: 0 }]] }, kroky: [['tah', [5, 4], [6, 4]]], mapa: ['zcyfmczfy', 'zmyfcczcf', 'fczccffyf', 'cmczmfymy', 'ymmfymffz', 'yzffmycmz', 'cmyymfcmc', 'kkkkkkkkk', 'cfcmymycz'] },
      kelimekPlny: { dosyp: 757, okno: [2, 2, 5, 6], rychle: true, zlab: 8, prekazky: { kelimek: [[4, 6, { oka: 2, plna: 1 }]] }, kroky: [['tah', [6, 3], [6, 4]]], mapa: ['fmcfmcmyz', 'yfzzmffym', 'yymfcymcm', 'zyzmcfzfy', 'mmcfmfyfz', 'cfcfmzycm', 'mcyyyccyf', 'kkkkkkkkk', 'yffycyyyf'] },
    } },
  forma: { jm: 'Forma', sklouz: 'Formu otevře jen žhavý kov, který se zastaví vedle ní.', obrazky: [FORMA, `${FORMA}-plna`, 'odlite-kolecko'], info: (x) => `Forma: dotkni se jí žhavým kovem. Ještě chce ${x.chybi}.`, kratce: 'FORMA', rodina: 'poradi', veta: 'Otevře ji jen žhavý kov a ten se v ní spotřebuje.', deska: { t: 1 }, uprav: upravFormu, bezRudy: true, podklad: 'kamen', vrstva: (x) => x.chybi ? [FORMA, `${CISLO_FORMY}${Math.min(9, x.chybi)}`] : [`${FORMA}-plna`],
    karta: { ikona: FORMA, pomer: .95, titul: 'FORMA', nadpisy: ['CO UDĚLÁŠ', 'KOLIK SI VEZME'], jak: 'Naplň kovem tolik forem, kolik chce cíl. Kapka se musí zastavit vedle formy, nad ní nebo pod ní.', co: 'Číslo říká, kolik kovu ještě chybí. Forma si vezme jen tolik. Zbytek zůstane jako menší kapka. Plnit můžeš i nadvakrát. Plná forma zmizí. Pomůže jen žhavý kov, ani bomba nestačí.', ukazky: ['formaVezme', 'formaCil'], popisky: ['VEZME SI, KOLIK CHCE', 'PLNÁ FORMA ZMIZÍ'] },
    ukazky: {
      formaVezme: { dosyp: 242, okno: [2, 2, 5, 5], rychle: true, zlab: 8, zhavy: [[3, 5, 3]], prekazky: { forma: [[5, 5, { chce: 2 }]] }, kroky: [['tah', [5, 3], [5, 4]]], mapa: ['ymfcmccfc', 'mymyczffz', 'fycmyycyf', 'fzffcffzm', 'zffyfcycy', 'mcy_czfyy', 'mffzmfczz', 'kkkkkkkkk', 'fyzmzyyzc'] },
      formaCil: { dosyp: 539, okno: [2, 2, 5, 5], rychle: true, pruh: 'cil', zlab: 8, zhavy: [[2, 5, 1], [6, 5, 1]], cile: [{ typ: 'formy', n: 1 }], prekazky: { forma: [[4, 5, { chce: 2 }]] }, kroky: [['tah', [5, 2], [5, 3]], ['tah', [5, 6], [5, 5]]], mapa: ['yfmmzmfmm', 'ffymmzzfc', 'czzcffcfc', 'zmzffmyyf', 'yzymymzyc', 'cm_fcc_cy', '%%%%%%%%%', 'kkkkkkkkk', 'fmcfcfmzf'] },
    },
    cil: { typ: 'formy', obr: FORMA, jm: 'FORMY', delej: 'naplň', kolik: (n) => `${n} ${n === 1 ? 'formu' : n > 1 && n < 5 ? 'formy' : 'forem'}` } },
  // Zóna 14. Balvany: balvany: [[x, y], …], ježci: jezci: [[x, y], …]. Obojí leží na volných polích, pravidla jsou v jadro.mjs (strc, kutalej).
  balvan: { jm: 'Visutý balvan', obrazky: [BALVAN, 'visuty-balvan-stin'], info: (kam) => kam.length ? 'Ťukni, kterým směrem má balvan letět, nebo ho tam potáhni prstem.' : 'Balvan je ze všech stran zavřený. Odkopej mu nejdřív rozlet.', nejde: 'Tady nemá balvan rozlet. Pošli ho nejdřív na druhou stranu.', kratce: 'BALVAN', rodina: 'poradi', veta: 'Strč do něj a poletí rovně, dokud do něčeho nenarazí.', mise: (m) => !!m.balvany?.length, pole: (x) => x.k === 'balvan',
    karta: { ikona: BALVAN, pomer: .95, titul: 'VISUTÝ BALVAN', nadpisy: ['KAM POLETÍ', 'KOLIK DÁ RAN'], jak: 'Táhni ho prstem nahoru, dolů, doleva nebo doprava. Kameny mu uhnou o pole zpátky, zastaví ho až překážka.', co: 'Skála na konci dostane tolik ran, kolik polí uletěl, nejvýš čtyři. Stojí to jeden tah, i když se nic nespojí. Když ho táhneš do skály hned vedle, jen cvakne a tah ti zůstane.', ukazky: ['balvanLet'], popisky: ['DLOUHÝ LET, VÍC RAN'] },
    ukazky: {
      balvanLet: { dosyp: 387, okno: [1, 2, 7, 5], balvany: [[1, 4]], tvrda: [[6, 4, 5]], kroky: [['tah', [4, 1], [4, 2]]], mapa: ['yczczcmff', 'fmyycymzm', 'mzyccmzmy', 'fcfcmffcc', 'm_zymzkmz', 'czzfyzyff', 'kkkkkkkkk', 'kkkkkkkkk', 'mmymmyzfz'] },
    } },
  dvaBalvany: { jm: 'Balvan do balvanu', kratce: 'BALVANY', rodina: 'poradi', veta: 'První zůstane, druhý letí dál a pole obou letů se sečtou.', mise: (m) => (m.balvany?.length ?? 0) > 1, pole: () => false,
    karta: { ikona: BALVAN, pomer: .95, titul: 'BALVAN DO BALVANU', nadpisy: ['CO SE STANE', 'KOLIK DAJÍ RAN'], jak: 'Strč jedním balvanem do druhého. První zůstane viset tam, kde narazil, a druhý letí dál stejným směrem.', co: 'Sečti pole obou letů. Tři a jedno dají čtyři rány, víc skála nedostane. Visí druhý těsně u skály? Pak se počítá jen let prvního. Stojí to jeden tah.', ukazky: ['balvanSkup'], popisky: ['POLE OBOU LETŮ SE SEČTOU'] },
    ukazky: {
      balvanSkup: { dosyp: 816, okno: [1, 2, 7, 5], balvany: [[1, 4], [5, 4]], tvrda: [[6, 4, 3]], kroky: [['tah', [4, 1], [4, 2]]], mapa: ['fmczfyzmy', 'fcczcffcz', 'ccffyfcmc', 'zmfymyymm', 'f_ymf_kfz', 'yzffmycmz', 'kkkkkkkkk', 'kkkkkkkkk', 'cmyymfcmc'] },
    } },
  jezek: { jm: 'Ježek z hřebíků', obrazky: [JEZEK, 'hreben-zuby'], info: 'Ježek: po každém tahu se překulí o pole k místu, kam kámen dotáhneš. Do skály v cestě píchne.', kratce: 'JEŽEK', rodina: 'poradi', veta: 'Po každém tahu se překulí o pole k místu tvého tahu.', mise: (m) => !!m.jezci?.length, pole: (x) => x.k === 'jezek',
    karta: { ikona: JEZEK, pomer: .95, titul: 'JEŽEK Z HŘEBÍKŮ', nadpisy: ['KAM SE PŘEKULÍ', 'CO UDĚLÁ SKÁLE'], jak: 'Po tahu popojde ježek o pole k místu, kam prstem dotáhneš kámen. S ježkem prstem nehneš, píchá.', co: 'Spočítej, kolik polí mu chybí do strany a kolik nahoru nebo dolů. Jde tím směrem, kde mu chybí víc, při shodě do strany. S kamenem si vymění místo. Skále dá jednu ránu a zůstane stát.', ukazky: ['jezekJde', 'jezekPich'], popisky: ['TÁHNEŠ SEM, JDE SEM', 'SKÁLU V CESTĚ PÍCHNE'] },
    ukazky: {
      jezekJde: { dosyp: 108, okno: [2, 2, 5, 5], rychle: true, jezci: [[3, 5]], kroky: [['tah', [3, 6], [4, 6]]], mapa: ['czzyfcyzc', 'zfcffcfyf', 'ccfzmyycz', 'czfzmffmf', 'ffcmzmyff', 'ymy_yzczc', 'kkkkkkkkk', 'kkkkkkkkk', 'mcffzymyz'] },
      jezekPich: { dosyp: 66, okno: [2, 2, 5, 5], rychle: true, jezci: [[3, 5]], tvrda: [[4, 5, 1]], kroky: [['tah', [3, 5], [3, 6]]], mapa: ['zcymyccfz', 'cmmzcmzmy', 'fyffymmcc', 'zffyfymmf', 'ymzmmycfc', 'fmf_kkkkk', 'kkkkkkkkk', 'kkkkkkkkk', 'fcyzyfyyf'] },
      jezekHreben: { dosyp: 338, okno: [0, 2, 6, 5], rychle: true, pruh: 'cil', cile: [{ typ: 'jezci', n: 1 }], jezci: [[3, 4]], kroky: [['tah', [2, 2], [3, 2]], ['tah', [3, 2], [3, 1]]], mapa: ['fzymmfzmy', 'mcffmffyy', 'cmfyzmfmc', 'yzmffmzzm', 'zmz_fymzm', 'cfmymcmmc', 'ccyfzfyfz', 'kkkkkkkkk', 'zcfcyffmf'] },
    },
    cil: { typ: 'jezci', obr: JEZEK, jm: 'JEŽCI', delej: 'přiveď k hřebenu', kolik: (n) => `${n} ${n === 1 ? 'ježka' : n > 1 && n < 5 ? 'ježky' : 'ježků'}`,
      karta: { ikona: JEZEK, pomer: .95, titul: 'NOVÝ CÍL: JEŽCI K HŘEBENU', nadpisy: ['CO UDĚLAT', 'CO SE POČÍTÁ'], jak: 'Přiveď tolik ježků, kolik chce cíl, k hřebenu. To jsou stříbrné zuby z magnetu na levém okraji desky.', co: 'Jakmile ježek vstoupí do jednoho ze dvou sloupců úplně vlevo, hřeben ho vtáhne a počítá se. Ježka voláš pořád stejně: tím, kam dotáhneš kámen. Ze skály musíš dostat i všechny věci.', ukazky: ['jezekHreben'], popisky: ['HŘEBEN HO VTÁHNE'] } } },
  // Zóna 15. Pec: prekazky: { pec: [[x, y, { barva: 0 až 4 }]] }, x a y = levý horní roh ze čtyř polí, barva jen když začíná nakrmená. Pravidla v jadro.mjs (nakrm, polykej).
  pec: { jm: 'Hladová pec', sklouz: 'Pec rána nerozbije. Polyká barvu, kterou spojíš hned vedle ní.', obrazky: ['pec-zavrena', 'pec-otevrena', 'popel-na-kameni', 'popel-chomac'], info: (p) => p.barva === null ? 'Pec: spoj kameny hned u ní a začne polykat jejich barvu.' : 'Pec polyká tuhle barvu a ta shora nepadá. Jiným spojením u ní barvu změníš.', kratce: 'PEC', rodina: 'poradi', veta: 'Polyká barvu, kterou u ní spojíš. Ta pak shora nepadá.', deska: { t: 1 }, tvar: [2, 2], uprav: upravPec, bezRudy: true, podklad: 'zadny', vrstva: () => [PEC],
    karta: { ikona: IKONA_PECE, pomer: .95, titul: 'HLADOVÁ PEC', nadpisy: ['ČÍM JI NAKRMÍŠ', 'CO PAK DĚLÁ'], jak: 'Spoj kameny hned vedle pece. Tím ji nakrmíš jejich barvou a ta barva od té chvíle shora nepadá.', co: 'Nakrmením jí jen vybereš barvu. Každý další tah pak spolkne nejbližší kámen té barvy, předem zešedne. Nakrm ji jinou a první zase padá. Power-up ani spojení po pádu nebo po Tavicím jádru ji nenakrmí.', ukazky: ['pecKrmi', 'pecPolyka'], popisky: ['SPOJÍŠ U NÍ, MÁ BARVU', 'KAŽDÝ TAH JEDEN KÁMEN'] },
    ukazky: {
      pecKrmi: { dosyp: 235, okno: [2, 2, 6, 5], rychle: true, prekazky: { pec: [[4, 4]] }, kroky: [['tah', [3, 6], [4, 6]]], mapa: ['mcycycymz', 'zcmycyzff', 'yzcmzymmz', 'mzzmffmyf', 'yccz__fyc', 'ycmm__ycz', 'kkkkkkkkk', 'kkkkkkkkk', 'zzmcfzcyf'] },
      pecPolyka: { dosyp: 567, okno: [2, 2, 6, 5], rychle: true, prekazky: { pec: [[4, 4, { barva: 2 }]] }, kroky: [['tah', [3, 6], [3, 7]]], mapa: ['czyzzfymf', 'zmyfczfcy', 'fcmczffcy', 'cmffmcczf', 'cymz__yfy', 'mfyy__zzc', 'kkkkkkkkk', 'kkkkkkkkk', 'zyccmmcmm'] },
      pecCil: { dosyp: 848, okno: [2, 2, 6, 5], rychle: true, pruh: 'cil', cile: [{ typ: 'sousta', barva: 4, n: 1 }], prekazky: { pec: [[4, 4, { barva: 4 }]] }, kroky: [['tah', [3, 2], [4, 2]]], mapa: ['zcczyfccz', 'ffmffccyz', 'yfmczfzzm', 'fcyycmymz', 'mzmz__czm', 'fzfz__mcf', 'kkkkkkkkk', 'kkkkkkkkk', 'mzffcmcyy'] },
    },
    cil: { typ: 'sousta', obr: IKONA_PECE, jm: 'DO PECE', delej: 'ať pec spolkne', kolik: (n, b) => { const k = n === 1 ? 0 : n > 1 && n < 5 ? 1 : 2; return `${n} ${b === undefined ? '' : `${BARVA_KAMENU[b][k]} `}${['kámen', 'kameny', 'kamenů'][k]}`; }, barevny: (b) => ({ obr: OBR_KAMENU[b], jm: 'DO PECE' }),
      karta: { ikona: IKONA_PECE, pomer: .95, titul: 'NOVÝ CÍL: NAKRM PEC', nadpisy: ['CO UDĚLÁŠ', 'CO SE POČÍTÁ'], jak: 'Pec musí spolknout tolik kamenů od každé barvy, kolik chce cíl mise. V cíli jsou vždycky dvě barvy.', co: 'Nakrm ji jednou barvou a potom druhou, na pořadí nezáleží. Počítají se jen kameny, které pec spolkne sama. Ty, které u ní spojíš, ne. Ze skály musíš dostat i všechny věci.', ukazky: ['pecCil'], popisky: ['SPOLKNUTÝ SE POČÍTÁ'] } } },
  // Kovadlina: kovadliny: [[x, y], …], levý horní roh z devíti polí. Je to podklad, na polích smí ležet kameny i skála. Pravidla v jadro.mjs (hromadka, kovej).
  kovadlina: { jm: 'Kovadlina', obrazky: ['kovadlina-deska', 'kovadlina-cislo', 'vykovany-plat', IKONA_KOVADLINY], hotovo: 'PLÁT!', kratce: 'KOVADLINA', rodina: 'poradi', veta: 'Nech na ní ležet pět kamenů stejné barvy.', mise: (m) => !!m.kovadliny?.length, pole: () => false,
    karta: { ikona: IKONA_KOVADLINY, pomer: .95, titul: 'KOVADLINA', nadpisy: ['CO NA NI NASTŘÁDÁŠ', 'KDY UDEŘÍ KLADIVO'], jak: 'Nastřádej na kovadlině aspoň pět kamenů jedné barvy. Nemusí být u sebe. Když je spojíš, zmizí, tak spojuj kolem nich.', co: 'Kameny počítej, až se po tahu zastaví. Na rámu sleduj počet kamenů. Je jich pět stejné barvy? Kladivo smete všechny kameny z kovadliny, vykove plát a skále na ní i hned vedle dá tři rány.', ukazky: ['kovadlinaUder'], popisky: ['PĚT STEJNÝCH A RÁNA'] },
    ukazky: {
      kovadlinaUder: { dosyp: 192, okno: [2, 2, 5, 6], rychle: true, kovadliny: [[3, 3]], kroky: [['tah', [4, 2], [5, 2]]], mapa: ['ycmymfccf', 'czmyczmfz', 'mczzyzzyc', 'zmczyyfmm', 'fcmfzmmzy', 'ymymzzcmz', 'kkkkkkkkk', 'kkkkkkkkk', 'mfzcfmczy'] },
      platCil: { dosyp: 677, okno: [2, 2, 5, 6], rychle: true, pruh: 'cil', cile: [{ typ: 'platy', n: 1 }], kovadliny: [[3, 3]], kroky: [['tah', [5, 5], [5, 6]]], mapa: ['ffzzmmzcz', 'ycmmyfzmm', 'zzmzfyymf', 'cczyyfmcm', 'zmzzmymyc', 'ccfyymzzm', 'kkkkkkkkk', 'kkkkkkkkk', 'zmfyyzmzf'] },
    },
    cil: { typ: 'platy', obr: 'vykovany-plat' /* nahoře se počítají pláty; kovadlina s kameny by se pletla s číslem na desce */, jm: 'PLÁTY', delej: 'vykovej', kolik: (n) => `${n} ${n === 1 ? 'plát' : n > 1 && n < 5 ? 'pláty' : 'plátů'}`,
      karta: { ikona: IKONA_KOVADLINY, pomer: .95, titul: 'NOVÝ CÍL: VYKOVEJ PLÁTY', nadpisy: ['CO UDĚLÁŠ', 'CO SE POČÍTÁ'], jak: 'Vykovej tolik plátů, kolik chce cíl mise. Za každý úder kladiva máš jeden.', co: 'Na barvě nezáleží, jen těch pět kamenů musí být stejných. Šest nebo sedm dá pořád jen jeden plát a jedna kovadlina udeří nejvýš jednou za tah. Ze skály musíš dostat i všechny věci.', ukazky: ['platCil'], popisky: ['JEDEN ÚDER, JEDEN PLÁT'] } } },
  // Zóna 17. Škeble: prekazky: { skeble: [[x, y, { n: 7, zbyva: 4, ruda: 3 }]] }, zbyva jen když začíná načatá, ruda = kolik hlavní suroviny je uvnitř. Pravidla v jadro.mjs (odecti).
  skeble: { jm: 'Škeble s číslem', obrazky: ['skeble0', 'skeble1', 'skeble2', 'skeble3'], sklouz: 'Škebli otevřeš, když její číslo klesne přesně na nulu.', info: (x, sklonuj) => `Škeble: spoj u ní přesně ${sklonuj(x.zbyva, 'kámen', 'kameny', 'kamenů')}. Když je to moc nebo zbude 1 či 2, začínáš od ${x.n}.`, kratce: 'ŠKEBLE', rodina: 'poradi', veta: 'Spoj u ní přesně tolik kamenů, kolik říká číslo.', deska: { t: 1 }, uprav: upravSkeble, bezRudy: true, podklad: 'kamen', vrstva: () => [],
    karta: { ikona: SKEBLE, pomer: .95, titul: 'ŠKEBLE S ČÍSLEM', nadpisy: ['CO UDĚLÁŠ', 'CO ZNAMENÁ ČÍSLO'], jak: 'Spoj kameny tak, aby se jí aspoň jeden dotkl. Kolik jich v tom spojení je, o tolik číslo klesne. Na nule se otevře.', co: 'Tolik kamenů škeble ještě chce. Počítá se celé spojení, i kameny dál od ní. Dáš moc, nebo zbude 1 či 2? Sklapne a vrátí se původní číslo. Spojení, které vznikne samo po pádu, power-up ani nářadí číslo nezmění.', ukazky: ['skebleOtevre', 'skebleSklapne'], popisky: ['PŘESNĚ NULA', 'MOC? ČÍSLO SE VRÁTÍ'] },
    ukazky: {
      skebleOtevre: { dosyp: 733, okno: [2, 2, 5, 5], rychle: true, prekazky: { skeble: [[4, 4, { n: 7 }]] }, kroky: [['tah', [3, 3], [4, 3]], ['tah', [2, 3], [3, 3]]], mapa: ['mcfycfmzy', 'zzmycfzfz', 'yzyfmzzcy', 'fmmfmzmyc', 'mmzmzyyfy', 'yzzfzzczm', 'kkkkkkkkk', 'kkkkkkkkk', 'yzfzcmzfz'] },
      skebleSklapne: { dosyp: 684, okno: [2, 2, 5, 5], rychle: true, prekazky: { skeble: [[4, 4, { n: 7, zbyva: 4 }]] }, kroky: [['tah', [2, 3], [3, 3]]], mapa: ['mzmzmzfym', 'zccmcyzzc', 'yfmyzffcm', 'cmffmmycy', 'cmfycyfmz', 'mccymmymm', 'kkkkkkkkk', 'kkkkkkkkk', 'cymcfyzzf'] },
    },
    cil: { typ: 'skeble', obr: SKEBLE, jm: 'ŠKEBLE', delej: 'otevři', kolik: (n) => `${n} ${n === 1 ? 'škebli' : n > 1 && n < 5 ? 'škeble' : 'škeblí'}`,
      karta: { ikona: SKEBLE, pomer: .95, titul: 'NOVÝ CÍL: OTEVŘI ŠKEBLE', nadpisy: ['CO UDĚLÁŠ', 'CO SE POČÍTÁ'], jak: 'Otevři tolik škeblí, kolik chce cíl mise. Každé musí číslo vyjít přesně na nulu.', co: 'Nezáleží na tom, jak velké číslo škeble měla. Když sklapne, nepočítá se, ale můžeš to zkusit znovu. Safíry z ní jedou rovnou do nákladu. Ze skály musíš dostat i všechny věci.', ukazky: ['skebleOtevre'], popisky: ['OTEVŘENÁ SE POČÍTÁ'] } } },
  // Krab poustevník: prekazky: { krab: [[x, y, { ruda: 2 }]] }. Bóje je v g.boje, síť v jadro.mjs (sit).
  krab: { jm: 'Krab poustevník', obrazky: ['krab-zelezo', 'krab-med', 'krab-cin', 'krab-safir', 'boje', 'sit-provaz', 'sit-uzel'], sklouz: 'Kraba chytíš do sítě mezi dvěma bójemi.', info: (g) => g.boje === null ? 'Krab: první tah nechá bóji. Druhý kolem něj natáhne síť.' : 'Krab: táhni tak, aby byl mezi bójí a místem, kde tah skončí.', kratce: 'KRAB', rodina: 'poradi', veta: 'Chytí ho síť mezi dvěma tvými tahy po sobě.', deska: { t: 1 }, uprav: upravKraba, bezRudy: true, podklad: 'kamen', vrstva: () => [],
    karta: { ikona: KRAB, pomer: .95, titul: 'KRAB A BÓJE', nadpisy: ['CO UDĚLÁŠ', 'CO SÍŤ CHYTÍ'], jak: 'Kam dotáhneš kámen, tam zůstane bóje. Dalším tahem se od ní natáhne síť tam, kam dotáhneš další kámen.', co: 'Kraby i za skálou. Bóje tvoří protější rohy a počítají se taky. Síť měří nejvýš 4 × 4 pole. Kam dosáhne, ukážou čtyři bledé značky. Po úlovku obě bóje zmizí, jinak zůstane nová. Bóji nechá i power-up, kde bouchl.', ukazky: ['krabSit'], popisky: ['DVA TAHY, JEDNA SÍŤ'] },
    ukazky: {
      krabSit: { dosyp: 260, okno: [2, 2, 5, 5], rychle: true, prekazky: { krab: [[4, 4]] }, kroky: [['tah', [2, 4], [3, 4]], ['tah', [4, 2], [5, 2]]], mapa: ['cfymyfzmc', 'fcmyzccff', 'zcycmzmmy', 'fyfmymfzc', 'myfzmmmcm', 'mfyfcymcf', 'kkkkkkkkk', 'kkkkkkkkk', 'zzffzzmzc'] },
      krabDva: { dosyp: 102, okno: [2, 2, 5, 5], rychle: true, pruh: 'cil', cile: [{ typ: 'krabi', n: 2 }], prekazky: { krab: [[3, 4], [5, 3]] }, kroky: [['tah', [2, 4], [2, 3]], ['tah', [4, 6], [5, 6]]], mapa: ['zczfymfcz', 'fcmmczfcy', 'cffyfcczz', 'fzzyfzzyf', 'zmzfmzccy', 'fcmzfyycc', 'kkkkkkkkk', 'kkkkkkkkk', 'fzyzfyycy'] },
    },
    cil: { typ: 'krabi', obr: KRAB, jm: 'KRABI', delej: 'chyť', kolik: (n) => `${n} ${n === 1 ? 'kraba' : n > 1 && n < 5 ? 'kraby' : 'krabů'}`,
      karta: { ikona: KRAB, pomer: .95, titul: 'NOVÝ CÍL: CHYŤ KRABY', nadpisy: ['CO UDĚLÁŠ', 'CO SE POČÍTÁ'], jak: 'Chyť do sítě tolik krabů, kolik chce cíl mise. Jedna síť jich může vzít i víc naráz.', co: 'Počítá se každý krab v síti. Po úlovku obě bóje zmizí a další tah položí zase první. Když síť nic nechytí, nová bóje zůstane. Ze skály musíš dostat i všechny věci.', ukazky: ['krabDva'], popisky: ['DVA NARÁZ'] } } },
  // Zóna 16. Skleněné patro: prekazky: { patro: [[x, y, { w: 1 až 5, cislo: 2 až 5 }]] }, x a y = levý kraj tabule. Pod ním bývá dutina, v mapě znak _. Pravidla v jadro.mjs (zmerPatra, propad).
  patro: { jm: 'Skleněné patro', sklouz: 'Rána po skle sklouzne. Udělej nad ním díru, ať kameny spadnou.', obrazky: ['sklenene-patro', 'sklenene-patro-jedno', 'sklenene-patro-praskliny', IKONA_SKLA], kratce: 'PATRO', rodina: 'poradi', veta: 'Udělej nad ním díru. Když do ní kameny spadnou, praskne.', deska: { t: 1 }, obdelnik: true, uprav: upravPatro, bezRudy: true, podklad: 'kamen', vrstva: () => [],
    karta: { ikona: 'ikona-patro', pomer: .95, titul: 'SKLENĚNÉ PATRO', nadpisy: ['CO UDĚLÁŠ', 'CO ZNAMENÁ ČÍSLO'], jak: 'Rány po skle sklouznou. Spoj kameny těsně nad ním a vznikne díra. Když je dost hluboká, padající kameny sklo prorazí.', co: 'Tolik prázdných polí hned nad sklem musí díra mít. Stačí jeden dost hluboký sloupec: praskne celé patro a kameny propadnou pod něj. Prorazí ho i věc, když dopadne aspoň s tolika ranami.', ukazky: ['patroPraskne'], popisky: ['DÍRA HLUBOKÁ TŘI POLE'] },
    ukazky: {
      patroPraskne: { dosyp: 637, okno: [2, 1, 5, 7], rychle: true, prekazky: { patro: [[3, 5, { w: 3, cislo: 3 }]] }, kroky: [['tah', [3, 5], [3, 6]]], mapa: ['zmyfzzymc', 'yfzyccymy', 'zyffcyfym', 'fzcffzyff', 'yzcmzyymc', 'kkkmzykkk', 'kkk___kkk', 'kkkkkkkkk', 'zzffymcmm'] },
      patroDve: { dosyp: 242, okno: [2, 0, 5, 9], rychle: true, pruh: 'cil', cile: [{ typ: 'skla', n: 2 }], prekazky: { patro: [[3, 3, { w: 3, cislo: 3 }], [3, 7, { w: 3, cislo: 4 }]] }, kroky: [['tah', [0, 3], [0, 4]]], mapa: ['cycfyzyym', 'zmfymffyf', 'zfcymzzcy', 'kkkffzkkk', 'kkk___kkk', 'kkk___kkk', 'kkk___kkk', 'kkkffckkk', 'kkk___kkk'] /* tři mezery a čtyřka jako v 488 (X08) */ },
    },
    cil: { typ: 'skla', obr: IKONA_SKLA, jm: 'SKLA', delej: 'rozbij', kolik: (n) => `${n} ${n === 1 ? 'sklo' : n > 1 && n < 5 ? 'skla' : 'skel'}`,
      karta: { ikona: IKONA_SKLA, pomer: .95, titul: 'NOVÝ CÍL: ROZBIJ SKLO', nadpisy: ['CO UDĚLÁŠ', 'CO SE POČÍTÁ'], jak: 'Rozbij tolik skel, kolik chce cíl mise. Za každé prasklé patro máš jedno.', co: 'Úzké i široké patro je pořád jen jedno sklo. Nezáleží na tom, jaké má číslo, ale prasknout musí celé. Ze skály musíš dostat i všechny věci.', ukazky: ['patroPraskne'], popisky: ['JEDNO PATRO, JEDNO SKLO'] } } },
  // druhá karta k témuž: přijde s první misí, kde leží dvě patra nad sebou
  patroPod: { jm: 'Patro pod patrem', kratce: 'PATRO', rodina: 'poradi', veta: 'Kameny propadnou dolů a s nimi může prasknout další patro.', mise: (m) => { const p = m.prekazky?.patro ?? []; return p.some(([x, y, a]) => p.some(([u, v, b]) => v > y && u < x + a.w && x < u + b.w)); }, lezi: () => false, pole: () => false,
    karta: { ikona: 'ikona-patro', pomer: .95, titul: 'PATRO POD PATREM', nadpisy: ['CO SE STANE', 'KDY PRASKNE I DOLNÍ'], jak: 'Rozbij horní patro. Kameny propadnou až na dolní a to může prasknout stejným tahem.', co: 'U dolního patra se díra měří znovu. Počítají se prázdná pole mezi patry a k nim jedno po horním patře. Je jich aspoň tolik, kolik ukazuje dolní číslo? Praskne taky.', ukazky: ['patroDve'], popisky: ['DVĚ PATRA NARÁZ'] } },
  // Zóna 12. Důlní vláček: koleje: [[x, y, délka 3 až 9, 'v' | 's'], …], x a y = levý nebo horní konec, nejvýš čtyři. Podklad pod poli, i pod skálou. Pravidla v jadro.mjs (vlacky, usek, rozjed), obraz ve vlacek.mjs.
  vlacek: { jm: 'Důlní vláček', kratce: 'VLÁČEK', rodina: 'poradi', veta: 'Kameny na koleji drží pohromadě a jedou všechny naráz.', obrazky: OBRAZKY_VLACKU, mise: (m) => !!m.koleje?.length, pole: () => false,
    karta: { ikona: IKONA_VLACKU, pomer: .95, titul: 'DŮLNÍ VLÁČEK', nadpisy: ['JAK S NÍM POJEDEŠ', 'CO SE STANE'], jak: 'Kameny na koleji drží pohromadě. Zatáhni za jeden podél koleje a celý vláček popojede o pole.', co: 'Jízda musí něco spojit. Jinak se vláček vrátí a tah ti zůstane. Kámen, který vyjede na konci, se tunelem vrátí na začátek. Napříč přes kolej prohodíš jen dva kameny, jako jinde.', ukazky: ['vlacekJede', 'vlacekNic'], popisky: ['JEDE CELÝ VLÁČEK', 'NIC SE NESPOJÍ, VRÁTÍ SE'] },
    ukazky: {
      vlacekJede: { dosyp: 237, okno: [1, 2, 7, 5], rychle: true, koleje: [[1, 4, 7, 'v']], kroky: [['tah', [4, 4], [4, 5]]], mapa: ['fyfzyczmy', 'mzzfmmfzm', 'cfyczzcyz', 'zczycczcc', 'mfyyfmcff', 'mzmzyczcz', 'kkkkkkkkk', 'kkkkkkkkk', 'mzyfyzfcy'] },
      vlacekNic: { dosyp: 142, okno: [1, 2, 7, 5], rychle: true, koleje: [[1, 4, 7, 'v']], kroky: [['marne', [4, 4], [4, 5]], ['tah', [4, 4], [4, 3]]], mapa: ['yzmzmczcc', 'yffyzyzmf', 'fymffmccy', 'cyfcyzcfy', 'cmzmcfmzf', 'fcmcczzym', 'kkkkkkkkk', 'kkkkkkkkk', 'zzmmyzyyf'] },
    } },
  // další karty k témuž: přijdou s první misí, kde vede kolej svisle a kde se dvě kříží
  vlacekSvisle: { jm: 'Svislá kolej', kratce: 'SVISLE', rodina: 'poradi', veta: 'Vláček jede i nahoru a dolů, spodní kámen vyjede nahoře.', mise: (m) => !!m.koleje?.some((k) => k[3] === 's'), lezi: () => false, pole: () => false,
    karta: { ikona: IKONA_VLACKU, pomer: .95, titul: 'SVISLÁ KOLEJ', nadpisy: ['CO JE JINAK', 'CO PLATÍ DÁL'], jak: 'Tahle kolej vede shora dolů. Zatáhni za jeden kámen nahoru nebo dolů a popojede celý vláček.', co: 'Jízda musí něco spojit. Kámen, který dole vyjede z koleje, se tunelem vrátí nahoru, a naopak. Když táhneš do strany, prohodíš jen dva kameny.', ukazky: ['vlacekSvisle'], popisky: ['SPODNÍ VYJEDE NAHOŘE'] },
    ukazky: {
      vlacekSvisle: { dosyp: 329, okno: [2, 1, 5, 6], rychle: true, koleje: [[4, 1, 6, 's']], kroky: [['tah', [3, 4], [4, 4]]], mapa: ['fmfyfzcmc', 'zfczczfmz', 'mccmfmczc', 'yzmffzzcy', 'ffzmccfyc', 'yfyzfzfzf', 'fcfmzmmyf', 'kkkkkkkkk', 'yyzmcfcmz'] },
    } },
  vlacekKrizi: { jm: 'Křižovatka', kratce: 'KŘÍŽENÍ', rodina: 'poradi', veta: 'Jede jen ten vláček, po jehož koleji táhneš.', mise: (m) => { const p = (m.koleje ?? []).map(([x, y, n, s]) => Array.from({ length: n }, (_, k) => `${x + (s === 'v' ? k : 0)},${y + (s === 's' ? k : 0)}`)); return p.some((a, i) => p.some((b, j) => j > i && a.some((q) => b.includes(q)))); }, lezi: () => false, pole: () => false,
    karta: { ikona: 'vlacek-krizovatka', pomer: .95, titul: 'KŘIŽOVATKA', nadpisy: ['KTERÝ POJEDE', 'CO SE ZMĚNÍ'], jak: 'Kámen na křížení patří dvěma vláčkům. Táhni do strany a pojede vodorovný, nahoru nebo dolů a pojede svislý.', co: 'Druhý vláček zůstane stát. Na křížení ale přijede jiný kámen a ten teď patří oběma. Jízda i tady musí něco spojit, jinak se vláček vrátí.', ukazky: ['vlacekKriz'], popisky: ['PŘIVEZE A ODVEZE'] },
    ukazky: {
      vlacekKriz: { dosyp: 706, okno: [2, 1, 5, 6], rychle: true, koleje: [[2, 3, 5, 'v'], [4, 1, 6, 's']], kroky: [['tah', [3, 3], [3, 4]], ['tah', [3, 4], [4, 4]]], mapa: ['fzfyzymzm', 'mcmccfzzc', 'czfzmcycf', 'mfzccmmzm', 'fyccfcmcm', 'yymfyzzmy', 'fzzfmyzzc', 'kkkkkkkkk', 'cmzycfmzm'] },
    } },
  
  kometa: { jm: 'Kometa', kratce: 'KOMETA', rodina: 'poradi', veta: 'Spoj kameny přímo pod ní a spadne.', obrazky: [IKONA_KOMETY, 'kometa', 'kometa-ohon', 'stanoviste-komety', 'stanoviste-komety-sviti', 'stitek-komety', 'krater-dopadu'], mise: (m) => !!m.komety?.length, pole: () => false,
    karta: { ikona: IKONA_KOMETY, pomer: .95, titul: 'KOMETA', nadpisy: ['JAK JI STÁHNEŠ', 'KDE BUDE PŘÍŠTĚ'], jak: 'Spoj kameny tak, aby jeden ležel pod kometou. Tam spadne. Skále ve čtverci 3 × 3 dá tři rány, o pole dál jednu.', co: 'Po každém tahu přeletí na další kroužek. Číslo na štítku říká, za kolik tahů tam bude. Jednička je hned příští tah. Dopad smete i kameny. Power-up ani nářadí kometu neshodí.', ukazky: ['kometaCeka'], popisky: ['AŽ PŘILETÍ, SPOJ POD NÍ'] },
    ukazky: {
      kometaCeka: { dosyp: 412, okno: [2, 2, 5, 5], rychle: true, komety: [{ draha: [[2, 3], [4, 4], [6, 3]] }], kroky: [['tah', [2, 5], [3, 5]], ['tah', [3, 4], [4, 4]]], mapa: ['ymyzmmfyz', 'myfcyfccz', 'ccfcffzzf', 'zfmyyzyfc', 'zmyymmymf', 'kkkkkkkkk', 'kkkkkkkkk', 'kkkkkkkkk', 'ffyccyccz'] },
      krateryCil: { dosyp: 372, okno: [2, 2, 5, 5], rychle: true, pruh: 'cil', cile: [{ typ: 'kratery', n: 1 }], komety: [{ draha: [[4, 4], [6, 3], [2, 3]] }], kroky: [['tah', [4, 2], [4, 3]]], mapa: ['mymmzyzfc', 'cmccfcyfc', 'czmymmfmz', 'yzcfzczzy', 'yccmccfmy', 'kkkkkkkkk', 'kkkkkkkkk', 'kkkkkkkkk', 'zymmcmmyc'] },
    },
    cil: { typ: 'kratery', obr: IKONA_KRATERU, jm: 'KRÁTERY', delej: 'vyhlub', kolik: (n) => `${n} ${n === 1 ? 'kráter' : n > 1 && n < 5 ? 'krátery' : 'kráterů'}`,
      karta: { ikona: IKONA_KRATERU, pomer: .95, titul: 'NOVÝ CÍL: VYHLUB KRÁTERY', nadpisy: ['CO UDĚLÁŠ', 'CO SE POČÍTÁ'], jak: 'Shoď kometu tolikrát, kolik kráterů chce cíl mise. Každý dopad vyhloubí jeden.', co: 'Po dopadu kroužek zmizí. V dalším tahu už kometa krouží nad ostatními. Kroužků je víc, než potřebuješ, takže některý smíš vynechat. Ze skály musíš dostat i všechny věci.', ukazky: ['krateryCil'], popisky: ['JEDEN DOPAD, JEDEN KRÁTER'] } } },
  // Souhvězdí: souhvezdi: [{ hvezdy: [[x, y], …], cary: [[0, 1], …] }], tři až pět hvězd, cary = které hvězdy spojuje čára (jinak dokola). Nejvýš dvě v misi.
  souhvezdi: { jm: 'Souhvězdí', sklouz: 'Hvězdu rána nerozsvítí. Spoj kameny hned vedle ní.', kratce: 'HVĚZDY', rodina: 'poradi', veta: 'Rozsviť jeho hvězdy tak, aby svítily všechny naráz.', obrazky: [IKONA_SOUHVEZDI, 'hvezda8', 'hvezda8-sviti', 'hvezda4', 'hvezda4-sviti'], mise: (m) => !!m.souhvezdi?.length, pole: (x) => x.prekazka === 'hvezda',
    karta: { ikona: IKONA_SOUHVEZDI, pomer: .95, titul: 'SOUHVĚZDÍ', nadpisy: ['JAK ROZSVÍTÍŠ HVĚZDU', 'CO ZNAMENAJÍ DÍLKY'], jak: 'Spoj kameny hned vedle hvězdy. Rozsvítí se, ale jen na chvíli. Power-up ani nářadí ji nerozsvítí.', co: 'Dílků je tolik, kolik má souhvězdí hvězd. Každý tah jeden zhasne, i poslední ještě platí. Nové spojení vedle hvězdy rozsvítí zase všechny. Až svítí celé souhvězdí, skála na jeho čarách dostane tři rány.', ukazky: ['hvezdaSviti', 'souhvezdiVzplane'], popisky: ['KAŽDÝ TAH ZHASNE DÍLEK', 'SVÍTÍ VŠECHNY NARÁZ'] },
    ukazky: {
      hvezdaSviti: { dosyp: 565, okno: [2, 2, 5, 5], rychle: true, souhvezdi: [{ hvezdy: [[2, 5], [6, 5], [4, 3]] }], kroky: [['tah', [4, 5], [4, 6]], ['tah', [2, 3], [2, 4]]], mapa: ['mzyycffyf', 'cymzcyfcy', 'zyfmyfmzy', 'mmffkzyfm', 'zzcyymycz', 'kkkkkkkkk', 'kkkkkkkkk', 'kkkkkkkkk', 'cyzyccfmz'] },
      souhvezdiVzplane: { dosyp: 74, okno: [2, 2, 5, 5], rychle: true, pruh: 'cil', cile: [{ typ: 'souhvezdi', n: 1 }], souhvezdi: [{ hvezdy: [[2, 5], [6, 5], [4, 3]] }], kroky: [['tah', [2, 2], [2, 3]], ['tah', [2, 5], [2, 6]], ['tah', [3, 3], [4, 3]]], mapa: ['fmymyfzmy', 'zffycffzm', 'fcmymmcfc', 'cfymkmfmf', 'fmmzcyffm', 'kkkkkkkkk', 'kkkkkkkkk', 'kkkkkkkkk', 'zffycymzm'] },
    },
    cil: { typ: 'souhvezdi', obr: IKONA_SOUHVEZDI, jm: 'SOUHVĚZDÍ', delej: 'rozsviť', kolik: (n) => `${n} souhvězdí`,
      karta: { ikona: IKONA_SOUHVEZDI, pomer: .95, titul: 'NOVÝ CÍL: ROZSVIŤ SOUHVĚZDÍ', nadpisy: ['CO UDĚLÁŠ', 'CO SE POČÍTÁ'], jak: 'Rozsviť tolik souhvězdí, kolik chce cíl mise. V každém musí svítit všechny jeho hvězdy naráz.', co: 'Jedna ti mezitím zhasla? Rozsviť ji znovu, zkoušet to můžeš, kolikrát chceš. Hotové souhvězdí se počítá jednou a jeho hvězdy ze skály zmizí. Ze skály musíš dostat i všechny věci.', ukazky: ['souhvezdiVzplane'], popisky: ['POČÍTÁ SE CELÉ'] } } },
  // Zóna 20. Kamenný poklop: poklopy: [{ x, y, w, h, ram: [x, y, šířka, výška], vyklenek: [x, y]? }], levé horní rohy, 2 × 2, 3 × 2 nebo 3 × 3, nejvýš dva. Leží nad deskou, co je pod ním, píše mapa jako vždycky. Pravidla v poklop.mjs, kresba v poklopobraz.mjs.

  // Křehký džbán: dzbany: [[x, y, { druh: 0 až 2 }?], …], nejvýš tři (vicDzbanu: true pustí víc), a police: [[x, y, šířka], …], řádek, na který mají dojet. Cíl dzbany je povinný. Pravidla v dzban.mjs, kresba v dzbanobraz.mjs.

  // Dvojče za sklem: dvojce: { okno: [x, y], sirka, vyska, skla: [[x, y, { znacek: 1 až 3 }]] }, x a y = levý horní roh, velikost 3 × 4, 4 × 3 nebo 4 × 4. Je to podklad jako kovadlina. Pravidla v jadro.mjs (dvojnici, dvojiTah).
  dvojce: { jm: 'Dvojče za sklem', obrazky: ['dvojce-okno', 'dvojce-sklo', 'dvojce-odlesk', IKONA_SKLA], info: 'Za sklo nedosáhneš. Pohne se s kamenem, který svítí v okně.', nejde: 'Za sklo nedosáhneš. Táhni v okně, tam se to zopakuje.', naradi: 'Nářadí za sklo nedosáhne.', prasklo: 'SKLO PRASKLO', kratce: 'DVOJČE', rodina: 'poradi', veta: 'Za sklem se opakuje každá výměna, kterou uděláš v okně.', mise: (m) => !!m.dvojce, pole: () => false,
    karta: { ikona: IKONA_DVOJCETE, pomer: .95, titul: 'DVOJČE ZA SKLEM', nadpisy: ['CO UDĚLÁŠ', 'KDY TAH PLATÍ'], jak: 'Prohoď dva kameny v okně bez skla. Za sklem se stejným směrem prohodí jejich dvojčata. Prstem na ně nedosáhneš.', co: 'Ťukni na kámen a uvidíš jeho dvojče. Táhneš doprava? I dvojče jede doprava. Stačí spojení na jedné straně. Výměna přes okraj okna se za sklem neopakuje.', ukazky: ['dvojceTam'], popisky: ['TÁHNEŠ TADY, SPOJÍ SE TAM'] },
    ukazky: {
      dvojceTam: { dosyp: 653, okno: [0, 0, 9, 5] /* i s řádkem nad okny: je v něm značka na rámu a třetí kámen spojení */, rychle: true, dvojce: { okno: [0, 1], sirka: 4, vyska: 4, skla: [[5, 1, { znacek: 1 }]] }, kroky: [['tah', [1, 1], [2, 1]]], mapa: ['ccmmfmcmz', 'mzmymffmc', 'fccmyfzfy', 'yzymcmcyy', 'ffcycfcym', 'yzmyzyycc', 'kkkkkkkkk', 'kkkkkkkkk', 'fyyzfmfzc'] },
      dvojceObe: { dosyp: 653, okno: [0, 0, 9, 5], rychle: true, pruh: 'cil', cile: [{ typ: 'skla', n: 1 }], dvojce: { okno: [0, 1], sirka: 4, vyska: 4, skla: [[5, 1, { znacek: 1 }]] }, kroky: [['tah', [2, 2], [2, 3]]], mapa: ['ccmmfmcmz', 'mzmymffmc', 'fccmyfzfy', 'yzymcmcyy', 'ffcycfcym', 'yzmyzyycc', 'kkkkkkkkk', 'kkkkkkkkk', 'fyyzfmfzc'] },
    },
  },
  // druhá karta k témuž: přijde s první misí, která chce sklo rozbít
  dvojcePraskne: { jm: 'Prasknutí skla', kratce: 'SKLO', rodina: 'poradi', veta: 'Spoj kámen i jeho dvojče. S poslední značkou sklo praskne.', mise: (m) => !!m.dvojce && !!m.cile?.some((c) => c.typ === 'skla'), lezi: () => false, pole: () => false,
    karta: { ikona: IKONA_SKLA, pomer: .95, titul: 'JAK PRASKNE SKLO', nadpisy: ['CO UDĚLÁŠ', 'KOLIKRÁT'], jak: 'Na platný tah stačí spojení na jedné straně. Aby sklo prasklo, musíš spojit kámen i jeho dvojče najednou.', co: 'Spojit se musí jeden z kamenů, které prohodíš, i jeho dvojče, a to jedním tahem. Pak zhasne jedna značka. Uvidíš to už při tažení. S poslední značkou sklo praskne a máš jedno sklo do cíle.', ukazky: ['dvojceObe'], popisky: ['TADY I ZA SKLEM NARÁZ'] } },
  // Zóna 19. Odrážeč: paprsek a odrazece v misi, růže v prekazky. Pravidla v pravidla19.mjs (paprsek, posvit).


  // Šálivé světlo: svity v misi. Je to podklad jako kovadlina, na polích smí ležet kameny i skála. Pravidla v pravidla19.mjs (seSvetlem, zhasniDilky).



  // Karta o plné noře se ukáže, až jsou v misi tři skřítci. V seznamu Co je v misi stačí dva.

  // Cihla je skála, která vzniká až ve hře (řádek kreslí její obrázek). Karta se ukáže, když je v misi poprvé závěj i skřítek.

  brouk: { jm: 'Brouk v jantaru', sklouz: 'Tohle brouka nepustí. Pustí ho druhé spojení stejné barvy vedle něj.', kratce: 'BROUK', rodina: 'poradi', veta: 'První spojení ho obarví, druhé stejné barvy ho pustí.', obrazky: [BROUK, 'brouk-leti', ...[0, 1, 2, 3, 4].map(BROUK_BARVA)], deska: { t: 1 }, uprav: upravBrouka, bezRudy: true, podklad: 'kamen', vrstva: (x) => [x.barva === undefined ? BROUK : BROUK_BARVA(x.barva)],
    karta: { ikona: BROUK_BARVA(0), pomer: .95, titul: 'BROUK V JANTARU', nadpisy: ['JAK BROUKA PUSTÍŠ', 'KDYŽ PŘIJDE JINÁ BARVA'], jak: 'U brouka v jantaru spoj kameny. Brouk dostane jejich barvu. Spoj vedle něj stejnou barvu znovu a odletí.', co: 'Jiná barva ho přebarví, jen když ji spojíš ty. Na velikosti spojení nezáleží. Power-up, sud i pád věci pustí brouka hned, i bez barvy. Nářadí ani rány parťáků na něj neplatí.', ukazky: ['broukObarvi', 'broukPusti'], popisky: ['PRVNÍ SPOJENÍ HO OBARVÍ', 'STEJNÁ BARVA HO PUSTÍ'] },
    ukazky: {
      broukObarvi: { dosyp: 449, okno: [2, 2, 5, 5], rychle: true, prekazky: { brouk: [[4, 5]] }, kroky: [['tah', [5, 2], [5, 3]]], mapa: ['fccfzzmzm', 'cymcfmzcy', 'fzymzcyzf', 'ymmzmcyfm', 'mymzyymyc', 'zfzmkzcfy', 'kkkkkkkkk', 'cmzzyzymf', 'fymzyfmym'] },
      broukPusti: { dosyp: 445, okno: [2, 2, 5, 5], rychle: true, pruh: 'cil', cile: [{ typ: 'brouci', n: 1 }], prekazky: { brouk: [[4, 5, { barva: 1 }]] }, kroky: [['tah', [4, 3], [4, 4]]], mapa: ['zczmzmzym', 'mfczfzcmf', 'cfzyzyycz', 'fcfyzfccz', 'cmfzczmmc', 'mfzzkcfzz', 'kkkkkkkkk', 'zmyzcmfcf', 'mycmfmzyz'] },
    },
    cil: { typ: 'brouci', obr: BROUK_BARVA(0), jm: 'BROUCI', delej: 'pusť', kolik: (n) => `${n} ${n === 1 ? 'brouka' : n > 1 && n < 5 ? 'brouky' : 'brouků'}`,
      karta: { ikona: BROUK_BARVA(0), pomer: .95, titul: 'NOVÝ CÍL: PUSŤ BROUKY', nadpisy: ['CO UDĚLAT', 'CO SE POČÍTÁ'], jak: 'Pusť z jantaru tolik brouků, kolik chce cíl mise. Které to budou, je na tobě.', co: 'Brouk se počítá, až jantar praskne a on vyletí. Dokud je jen obarvený, nepočítá se. Ze skály musíš dostat i všechny věci.', ukazky: ['broukObarvi', 'broukPusti'], popisky: ['OBARVENÝ SE NEPOČÍTÁ', 'POČÍTÁ SE, AŽ VYLETÍ'] } } },
  slityJantar: { jm: 'Slitý jantar', kratce: 'SLITÝ', rodina: 'poradi', veta: 'Brouci, kteří sedí hned vedle sebe, mají stejnou barvu.', obrazky: ['ikona-slity-jantar'], mise: (m) => { const b = m.prekazky?.brouk ?? []; return b.some(([x, y], n) => b.some(([a, d], k) => k > n && Math.abs(a - x) + Math.abs(d - y) === 1)); }, pole: () => false,
    karta: { ikona: 'ikona-slity-jantar', pomer: .95, titul: 'SLITÝ JANTAR', nadpisy: ['JAK HO OBARVÍŠ', 'JAK PUSTÍŠ BROUKY'], jak: 'Brouci hned vedle sebe mají společný jantar. Obarvi jednoho a barva proteče ke všem.', co: 'Stejnou barvu spoj znovu. Odletí jen brouci hned u spojení. Když spojíš vedle jantaru jinou barvu, přebarví se celý. Když se rozdělí, zbylé části si barvu nechají.', ukazky: ['slityObarvi', 'slityPusti'], popisky: ['BARVA PROTEČE KE VŠEM', 'LETÍ JEN BROUCI U SPOJENÍ'] },
    ukazky: {
      slityObarvi: { dosyp: 322, okno: [2, 2, 6, 5], rychle: true, prekazky: { brouk: [[4, 5], [5, 5], [6, 5]] }, kroky: [['tah', [4, 5], [4, 6]]], mapa: ['fycfymfyc', 'zfzycfyfc', 'ymmyfyymf', 'ccmcmfzyz', 'mcyyfmzmm', 'cfzmkkkmz', 'kkkkkkkkk', 'fmymyzyyz', 'czymccmyz'] },
      slityPusti: { dosyp: 90, okno: [2, 2, 6, 5], rychle: true, prekazky: { brouk: [[4, 5, { barva: 1 }], [5, 5, { barva: 1 }], [6, 5, { barva: 1 }]] }, kroky: [['tah', [4, 3], [5, 3]]], mapa: ['fyzmcffmf', 'cfmcyzzmy', 'yczcffmyy', 'zcyzyymfc', 'fmzyzyzcz', 'fcczkkkmz', 'kkkkkkkkk', 'mzmzzcyzf', 'ffcmzmfzc'] },
    } },
  kostra: { jm: 'Zkamenělina', kratce: 'KOSTRA', rodina: 'poradi', veta: 'Kost ukazuje, kudy dál. Odkryj celé zvíře a vstane.', obrazky: [IKONA_KOSTRY, 'kost-v', 'kost-s', 'kost-kloub'], obrazkyMise: (m) => m.kostry.map(([druh]) => `kostra-${druh}`), mise: (m) => !!m.kostry?.length, pole: () => false,
    karta: { ikona: IKONA_KOSTRY, pomer: .95, titul: 'NOVÝ CÍL: ODKRYJ KOSTRU', nadpisy: ['CO UDĚLÁŠ', 'JAK POZNÁŠ, KUDY DÁL'], jak: 'Ve skále leží kostra pravěkého zvířete. Rozbij všechnu skálu i vrata, která ji zakrývají, a zvíře vstane.', co: 'Světlý konec kosti ukazuje cestu. Až zvíře vstane, kameny nad ním spadnou na skálu. Čím vyšší tam zvíře bylo, tím větší rána. Ťukni na obrys u cílů a uvidíš, kde a jak silně kameny udeří.', ukazky: ['kostraKonec', 'kostraVstane'], popisky: ['KONEC KOSTI UKÁŽE CESTU', 'CELÉ ZVÍŘE VSTANE'] },
    ukazky: {
      kostraKonec: { dosyp: 198, okno: [2, 2, 5, 5], rychle: true, kostry: [['ryba', 2, 4]], kroky: [['tah', [3, 5], [3, 6]]], mapa: ['mcczffcfz', 'fzfzzczyz', 'zyymymmff', 'fzyzzmzzf', 'ffmhkkfmy', 'kkkkkkkkk', 'kkkkkkkkk', 'yfmmfmcmz', 'ymmyfymzc'] },
      kostraVstane: { dosyp: 673, okno: [2, 2, 5, 6], rychle: true, pruh: 'cil', cile: [{ typ: 'kostry', n: 1 }], kostry: [['zelva', 2, 4]], kroky: [['tah', [3, 2], [3, 3]]], mapa: ['yyffzzymz', 'zyfccfzyz', 'cczfcfmyy', 'mzmfzzmfy', 'myzmfycyz', 'zfzmhymzz', 'kkkkkkkkk', 'kkkkkkkkk', 'fczfzyzmz'] },
    },
    cil: { typ: 'kostry', obr: IKONA_KOSTRY, jm: 'KOSTRY', delej: 'odkryj', kolik: (n) => `${n} ${n === 1 ? 'kostru' : n > 1 && n < 5 ? 'kostry' : 'koster'}` } },
  mech: { jm: 'Svítící mech', kratce: 'MECH', rodina: 'poradi', veta: 'Doroste pod spojení, které má na mechu aspoň jeden kámen.', obrazky: [IKONA_MECHU], mise: (m) => !!m.mech?.length, pole: () => false,
    karta: { ikona: IKONA_MECHU, pomer: .95, titul: 'SVÍTÍCÍ MECH', nadpisy: ['JAK HO ROZŠÍŘÍŠ', 'CO CHCE CÍL'], jak: 'Zapoj do spojení aspoň jeden kámen, který leží na mechu. Mech doroste pod celé spojení.', co: 'Rozsviť tolik polí, kolik chce cíl. U rámu vidíš, kolik jich už svítí a kolik je potřeba. Mech nic neblokuje, ale pod skálou neroste. Když chybějí tři pole nebo míň, přidá po každém tahu jedno sám.', ukazky: ['mechDoroste', 'mechPodVsechny'], popisky: ['STAČÍ JEDEN KÁMEN NA MECHU', 'DOROSTE POD VŠECHNY'] },
    ukazky: {
      mechDoroste: { dosyp: 781, okno: [2, 2, 5, 5], rychle: true, mech: [[3, 4]], kroky: [['tah', [3, 2], [4, 2]]], mapa: ['yzcyfyfmc', 'cyzfcmfzz', 'yzzymczcm', 'mffcyfcyf', 'yzcffzffc', 'ffzyfcycf', 'fcffzzcyc', 'zzccffzzz', 'mzmcyczfz'] },
      mechPodVsechny: { dosyp: 585, okno: [2, 2, 5, 5], rychle: true, pruh: 'cil', cile: [{ typ: 'mech', n: 12 }], mech: [[3, 4], [4, 4]], kroky: [['tah', [4, 5], [5, 5]]], mapa: ['mymfmycmf', 'cmzzfzcmy', 'ycyzmzmfy', 'yzycfyymm', 'czfmycycf', 'zyzcfyzyc', 'zmffcmyyz', 'cmcyccyff', 'mycmyzmyy'] },
    },
    cil: { typ: 'mech', obr: IKONA_MECHU, jm: 'MECH', delej: 'rozsviť', kolik: (n) => `${n} ${n > 0 && n < 5 ? 'pole' : 'polí'} mechu` } }, // cíl vysvětluje už karta mechu
  mechPowerup: { jm: 'Power-up na mechu', kratce: 'NA MECHU', rodina: 'poradi', veta: 'Rozsvítí i pole, která zasáhne.', obrazky: [IKONA_NA_MECHU], mise: (m) => !!m.mech?.length, pole: () => false,
    karta: { ikona: IKONA_NA_MECHU, pomer: .95, titul: 'POWER-UP NA MECHU', nadpisy: ['JAK NA TO', 'CO SE ROZSVÍTÍ'], jak: 'Odpal power-up na mechu. U jednoho rozhoduje místo výbuchu, u dvojice stačí mech na jednom z obou polí.', co: 'Mech naroste na všechna zasažená pole, kde nezbude skála. Stejně funguje sud. Nářadí a power-up mimo mech rozbijí jen skálu.', ukazky: ['mechPowerupNa', 'mechPowerupVedle'], popisky: ['NA MECHU ROZSVÍTÍ POLE', 'VEDLE MECHU JEN BOUCHNE'] },
    ukazky: {
      mechPowerupNa: { dosyp: 212, okno: [2, 2, 5, 5], mech: [[3, 4], [4, 4]], kroky: [['odpal', [4, 4]]], mapa: ['mycmzmyzz', 'cmcfmyymy', 'fzzmffzzy', 'zycfczmzf', 'mcczbmcyf', 'yzmzczmzy', 'fymmzmczm', 'fcfzmmffz', 'ccmcfzfff'] },
      mechPowerupVedle: { dosyp: 95, okno: [2, 2, 5, 5], mech: [[2, 3], [2, 4]], kroky: [['odpal', [4, 4]]], mapa: ['fzffyczyf', 'ccmcmzmzz', 'zyfzccycm', 'cmfzfcfyz', 'ffycbzczc', 'fmcffzzyz', 'mffcymmzz', 'mmzzfzycc', 'fcyczfyzc'] },
    } },
  velkyMrak: { jm: 'Velký mrak', kratce: 'MRAK', rodina: 'poradi', veta: 'Od devíti polí udeří dvakrát silněji.', obrazky: ['ikona-velky-mrak'], mise: (m) => !!m.prekazky?.kapsa?.some((k) => (k[2]?.tlak ?? 3) >= 3), pole: () => false,
    karta: { ikona: 'ikona-velky-mrak', pomer: .95, titul: 'VELKÝ MRAK', nadpisy: ['KDY ŠKRTNOUT', 'CO DOKÁŽE'], jak: 'Čím víc plynu, tím větší rána. Když má mrak dvojitý okraj, udeří dvakrát silněji.', co: 'Dvojitý okraj má od devíti polí. Mraky, které se dotýkají stranou, bouchnou spolu a počítají se dohromady. Tečky ukazují, kam plyn poleze příště.', ukazky: ['mrakMaly', 'mrakVelky'], popisky: ['MALÝ MRAK: JEDNA RÁNA', 'DVOJITÝ OKRAJ: DVĚ RÁNY'] },
    ukazky: {
      mrakMaly: { dosyp: 49, okno: [2, 2, 5, 5], plyn: [[2, 4], [3, 4], [4, 4], [5, 4], [6, 4]], kroky: [['odpal', [3, 4]]], mapa: ['mcmyfcffy', 'yfcfyzfmy', 'mmyfzmycz', 'ffmyvycmy', 'fmfczzmff', 'kkkkkkkkk', 'kkkkkkkkk', 'yzfzfczzf', 'fmcyzfzcm'] },
      mrakVelky: { dosyp: 337, okno: [2, 2, 5, 5], plyn: [[2, 3], [2, 4], [3, 3], [3, 4], [4, 3], [4, 4], [5, 3], [5, 4], [6, 3], [6, 4]], kroky: [['odpal', [3, 4]]], mapa: ['myzczyffc', 'zmfyfczff', 'mmzmccfzc', 'zcmfvyzmm', 'zfczmfmzy', 'kkkkkkkkk', 'kkkkkkkkk', 'ccycfccfz', 'zycyzyymz'] },
    } },
  bubliny: { jm: 'Plynová bublina', kratce: 'BUBLINA', rodina: 'poradi', veta: 'Bublina stoupá. Spoj její barvu, než dopluje nahoru.', obrazky: ['pramen', IKONA_BUBLINY], mise: (m) => !!m.prameny?.length, pole: (x) => !!x.bublina,
    karta: { ikona: IKONA_BUBLINY, pomer: .95, titul: 'NOVÝ CÍL: CHYŤ BUBLINY', nadpisy: ['JAK JI CHYTÍŠ', 'CO DĚLÁ BUBLINA'], jak: 'Bublina je kámen, který stoupá. Prohazuj ho jako jiné a spoj ho s jeho barvou, než dopluje nahoru.', co: 'Každý tah stoupne o pole. Chytí ji i power-up. Když začne blikat, zbývá jeden tah. Pak praskne, nepočítá se a z pramene vypluje další, v barvě tvého posledního spojení.', ukazky: ['bublinaStoupa', 'bublinaChycena'], popisky: ['KAŽDÝ TAH O POLE VÝŠ', 'SPOJENÁ BUBLINA SE POČÍTÁ'] },
    ukazky: {
    bublinaStoupa: { dosyp: 237, okno: [2, 2, 5, 6], rychle: true, prameny: [[4, 7]], kroky: [['tah', [2, 6], [3, 6]], ['tah', [4, 3], [4, 4]], ['tah', [2, 3], [3, 3]]], mapa: ['yfmyycymf', 'cmcfmyfzm', 'mfzyzczyy', 'ymmffcyfz', 'czyfcyyfy', 'zzmcmyfzf', 'zyycmzmff', 'yczyzmzcy', 'ccfyzfyyf'] },
      bublinaChycena: { dosyp: 683, okno: [2, 2, 5, 6], rychle: true, pruh: 'cil', cile: [{ typ: 'bubliny', n: 1 }], prameny: [[4, 7]], kroky: [['tah', [2, 4], [3, 4]], ['tah', [3, 2], [4, 2]], ['tah', [8, 4], [8, 5]]], mapa: ['zfmccmfym', 'yzyfcffmz', 'fcmmzymzm', 'myzmccyfz', 'cfmczmcyz', 'cmyzyfcff', 'zcymcfmym', 'ymczfmffy', 'cymymcfcy'] },
    },
    cil: { typ: 'bubliny', obr: IKONA_BUBLINY, jm: 'BUBLINY', delej: 'chyť', kolik: (n) => `${n} ${n === 1 ? 'bublinu' : n > 1 && n < 5 ? 'bubliny' : 'bublin'}` } }, // cíl vysvětluje už karta bubliny
  blesk: { jm: 'Blesk', kratce: 'BLESK', rodina: 'pomaha', vNavodu: false, veta: 'Vznikne, když jedna výměna spojí dvě trojice.',
    da: { stroj: { blesk: 1 } }, dar: ['Blesk', 'power-up, udeří do tří nejtvrdších skal'],
    mise: (m) => (m.prinasi?.stroj?.blesk ?? 0) > 0, pole: () => false,
    karta: { ikona: 'blesk', titul: 'BLESK', nadpisy: ['JAK HO SLOŽÍŠ', 'CO UMÍ'], jak: 'Jednou výměnou udělej dvě trojice. Když druhá vznikne až po pádu kamenů, Blesk nevznikne.', co: 'Udeří do tří nejtvrdších skal nebo vrat, které má do tří polí kolem sebe. Za dvě trojice naráz dostaneš i tah zpět, nejvýš čtyřikrát za misi. Do dvojice s jiným power-upem ho spojí až Spřáhlo 2.', ukazky: ['bleskSloz', 'bleskPozde'], popisky: ['DVĚ TROJICE NARÁZ', 'DRUHÁ AŽ PO PÁDU: NIC'] },
    ukazky: {
      bleskSloz: { dosyp: 540, rychle: true, stroj: { blesk: 1 }, okno: [2, 2, 5, 5], kroky: [['tah', [3, 3], [3, 4]], ['odpal', [4, 4]]], mapa: ['myycfzyym', 'mzfzzyymm', 'zmzymmzzf', 'yfymyccfc', 'fcfymyczz', 'zzkffkkyy', 'zykkkkkmz', 'yffcymfmy', 'yfyfzczzf'] },
      bleskPozde: { dosyp: 226, stroj: { blesk: 1 }, okno: [2, 2, 5, 5], kroky: [['tah', [3, 4], [4, 4]]], mapa: ['mmzmymmfy', 'fczmmcffm', 'ccmyfymzf', 'yyfcmzycm', 'cczmfmyzy', 'zmczyymcz', 'mmkkkkkcz', 'fzcyzffmf', 'cycycyfcf'] },
    } },
};
for (const [k, p] of Object.entries(PREKAZKY)) { p.mise ??= (m) => !!m.prekazky?.[k]?.length; p.pole ??= (x) => x.prekazka === k; }

// ---------- co se z tabulky skládá ----------
export const karta = (k) => `novinka-${k}`, kartaCile = (typ) => `novinka-cil-${typ}`;
const SEZNAM = Object.entries(PREKAZKY), S_CILEM = SEZNAM.filter(([, p]) => p.cil?.karta);
export const KARTY = Object.fromEntries(SEZNAM.flatMap(([k, p]) => [[karta(k), p.karta], ...(p.cil?.karta ? [[kartaCile(p.cil.typ), p.cil.karta]] : [])]));
export const UKAZKY_PREKAZEK = Object.assign({}, ...SEZNAM.flatMap(([, p]) => [p.ukazky ?? {}, p.cil?.ukazky ?? {}]));
// Poznávání podle klíče karty: { karta: { je(m): potká ji hráč v misi m?, jen } }, v pořadí, ve kterém se karty před misí ukazují
export const PRVEK = Object.fromEntries(SEZNAM.flatMap(([k, p]) => [[karta(k), { je: (m) => p.mise(m, m.mapa.join('')), jen: p.jen, ...(p.jenNavod ? { jenNavod: true } : {}) }], ...(p.cil?.karta ? [[kartaCile(p.cil.typ), { je: (m) => !!m.cile?.some((c) => c.typ === p.cil.typ) }]] : [])]));
// Druhy cílů: obr a jm do panelu, ukol(5) = „proraz 5 vrat“, co(5) = „5 vrat“, ruda = surovina. Cíl může být každá surovina a co přinesla překážka.
// Cíl jen na jednu barvu (dnes drúzy, { typ: 'druzy', n: 3, barva: 0 }) má vlastní obrázek i jméno, proto se obrazovky ptají na popisCile(cíl), ne přímo na CILE[typ].
// věta po prohře: „Ještě musíš rozbít 1 drúzu.“ z rozkazu „rozbij 1 drúzu“. Nový cíl sem přidá svůj infinitiv, hlídá to vety-cilu.test.mjs.
const INFINITIVY = { vytluč: 'vytlouct', proraz: 'prorazit', odpal: 'odpálit', rozbij: 'rozbít', rozsviť: 'rozsvítit', otevři: 'otevřít', zavři: 'zavřít', spal: 'spálit', spusť: 'spustit', vyplav: 'vyplavit', rozlom: 'rozlomit', rozezni: 'rozeznít', vyprav: 'vypravit', naplň: 'naplnit', přiveď: 'přivést', vykovej: 'vykovat', chyť: 'chytit', pusť: 'pustit', odkryj: 'odkrýt', dones: 'donést', dostav: 'dostavět', nech: 'nechat', vyhlub: 'vyhloubit', vyčerpej: 'vyčerpat', zaklapni: 'zaklapnout' };
export const chybiDoCile = (c, n) => { const [prvni, ...dal] = popisCile(c).ukol(n).split(' '); return prvni === 'ať' ? `Ještě musí ${dal.join(' ').replace('spolkne', 'spolknout')}` : `Ještě musíš ${INFINITIVY[prvni]} ${dal.join(' ')}`; };
export const popisCile = (c) => { const p = CILE[c.typ], b = c.barva; if (c.tlak) return { ...p, obr: obrKapsy(c.tlak) }; /* kapsa v cíli má tolik dílků jako na desce */ return b === undefined ? p : { ...p, ...p.barevny?.(b), ukol: (n) => p.ukol(n, b), co: (n) => p.co(n, b) }; };
export const CILE = { ...Object.fromEntries(KOVY.map((k) => { const s = SUROVINY[k], co = (n) => `${n} ${s.koho}`; return [k, { obr: s.obr, jm: s.jm.toUpperCase(), ruda: true, ukol: (n) => `vytluč ${co(n)}`, co }]; })), ...Object.fromEntries(SEZNAM.filter(([, p]) => p.cil?.kolik).map(([, { cil: c }]) => [c.typ, { obr: c.obr, jm: c.jm, ukol: (n, b) => `${c.delej} ${c.kolik(n, b)}`, co: c.kolik, ...(c.barevny ? { barevny: c.barevny } : {}) }])) };
// Která karta patří k cíli; surovina bez vlastní karty má kartu první rudy, která se vytloukala, pravidlo je stejné.
export const kartaProCil = (typ) => S_CILEM.some(([, p]) => p.cil.typ === typ) ? kartaCile(typ) : CILE[typ]?.ruda ? kartaCile(S_CILEM.find(([, p]) => CILE[p.cil.typ]?.ruda)[1].cil.typ) : SEZNAM.filter(([, p]) => p.cil?.typ === typ).map(([k]) => karta(k))[0] ?? null; // cíl bez vlastní karty vysvětluje karta překážky
// Překážky, které v misi opravdu leží, a ta, která je na jednom poli (x = pole desky, v = věc na něm).
export const vMisi = (m) => { const z = m.mapa.join(''); return SEZNAM.filter(([, p]) => (p.lezi ?? p.mise)(m, z)); }, naPoli = (x, v) => SEZNAM.find(([, p]) => p.pole(x, v))?.[0] ?? null;
export const obrazkyPrekazek = (m) => { const z = m.mapa.join(''); return SEZNAM.filter(([, p]) => p.obrazky && p.mise(m, z)).flatMap(([, p]) => [...p.obrazky, ...(p.obrazkyMise?.(m) ?? [])]); }; // obrazkyMise: které navíc podle toho, co v misi opravdu je

// Co hra poradí, když rána po překážce sklouzne: pole sklouz v jejím řádku. Každá mluví jen o sobě (po kraba i skle se dřív radilo otevírat vrata). Propadliště má vlastní větu v hra.mjs, protože záleží na koši v misi; drúza, skoba, řetěz, puklina a krápník taky, neberou jen část ran.
export const VLASTNI_SKLOUZ = ['propadliste', 'druza', 'velkaDruza', 'skoba', 'retez', 'puklina', 'krapnik'];
export const radekSklouznuti = (x) => x?.prekazka ? { hvezda: 'souhvezdi' }[x.prekazka] ?? x.prekazka : x?.dno ? 'propadliste' : x?.vrata ? x.kridlo !== undefined ? 'kridla' : 'vrata' : null;
export const vetaSklouznuti = (x) => PREKAZKY[radekSklouznuti(x)]?.sklouz ?? null;
