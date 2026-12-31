// Pravidla nákupů šestnácté oblasti: co v misi udělají Kotel 4, Dlouhé ostří, Těžký sesuv, Matoušova hřívna, Ledový klín 3, Světlice 4, Kapesní zrcadlo, Brus 4 a nástavce Vlastní minové pole a Odražené břity.
// Jádro sem vkládá jen krátká volání. Bez nákupu (g.stroj.x, nástavec, výrobek) se nesmí změnit nic. Znění je v docs/navrh/oblast-16.md, co návrh nechal otevřené, je v docs/predani/pravidla-zona16.md.
// Tenhle soubor nesmí importovat jadro.mjs, moduly by se točily v kruhu. Co z něj potřebuje, dostane na konci jádra přes napoj().
import { POWERUPY } from './powerupy.js';
let J = null;
export const napoj = (jadro) => { J = jadro; };

// ---------- Kotel 4 ----------
// Stroj z Kotle pracuje čtyřikrát místo třikrát: hned a na konci tří dalších tahů. celkem je jen pro kresbu, kolik okének má na štítku.
export const praceStroje = (g) => g.stroj.kotel >= 4 ? { zbyva: 4, celkem: 4 } : { zbyva: 3 };

// ---------- Dlouhé ostří ----------
// Obyčejná skála, o kterou se vrták zastavil: ne vrata, propadliště ani překážka (písek obyčejná skála je).
const obycejna = (x) => x?.k === 's' && !x.vrata && !x.dno && (!x.prekazka || x.prekazka === 'pisek');
// Volá se hned po každé jízdě vrtáku, i ve dvojici, s Mazivem a u Parního vrtáku. Co na dráze po jízdě ještě stojí, to ho zastavilo, a zbude tomu jediná rána.
// Zaražená nálož a Vrták po žíle se o tvrdou skálu nezastaví, tam ostří nic nedělá.
export function ostri(g, pole) { const kde = pole.filter((i) => obycejna(g.b[i]) && g.b[i].t > 1); if (!kde.length) return; for (const i of kde) g.b[i] = { ...g.b[i], t: 1 }; g.stat.ostrim = (g.stat.ostrim ?? 0) + kde.length; J.hlas(g, 'ostri', { z: kde[0], pole: kde }); }

// ---------- Těžký sesuv ----------
// Sloupec, který spadne aspoň o tři pole, dá skále, na kterou dopadne, jednu ránu. Výška se měří těsně před pádem stejně jako u skleněného patra (diraNad), počítají se i kameny, které teprve přibudou.
// Kameny dají skále totéž co obyčejné spojení vedle ní: vrata bez oleje, drúza, brouk ani patro z toho nic nemají.
export const VYSKA_SESUVU = 3;
export const cileSesuvu = (g, dosyp) => { const o = []; for (let i = J.N; i < J.SQ; i++) if (J.skala(g.b[i]) && J.bere(g.b[i], 'spojeni') && J.diraNad(g, i, dosyp) >= VYSKA_SESUVU) o.push(i); return o; };
export function sesuv(g, kam) { const pole = kam.filter((i) => J.skala(g.b[i])); if (!pole.length) return false; g.stat.sesuvu = (g.stat.sesuvu ?? 0) + pole.length; J.zasah(g, new Map(pole.map((i) => [i, 1])), 'sesuv'); J.zapis(g, 'sesuv', { z: pole[0], pole }); return true; }

// ---------- Matoušova hřívna ----------
// Místo skály a čtyř kolem ní dá Matouš jednu ránu všem skalám v jedné vodorovné řadě (o.radou). Bere totéž co jeho obyčejný úder a stojí stejný náboj.
export const radou = (g, o) => !!o.radou && g.partak?.kdo === 'matous' && g.stroj.matous >= 2;
export function radaMatouse(g, i) { const jde = (j) => J.skala(g.b[j]) && J.bere(g.b[j], 'partak'), od = i - i % J.N; return jde(i) ? Array.from({ length: J.N }, (_, s) => od + s).filter(jde) : null; }

// ---------- Ledový klín 3 ----------
// Power-up nebo dvojice, která zasáhne aspoň jedno pole přimrzlého sloupce, ho roztříští: sloupec hned roztaje a každá skála v obou vedlejších dostane jednu ránu. Nářadí, sud ani střepy samy další sloupec neroztříští.
export function roztristi(g, pole) { if (!POWERUPY[g.zdroj] && g.zdroj !== 'dvojice') return; const na = new Set(pole.map(J.C)), sloupce = g.kliny.filter((k) => !k.visi && na.has(k.c)).map((k) => k.c); if (!sloupce.length) return; g.kliny = g.kliny.filter((k) => k.visi || !na.has(k.c)); g.klinPraskl = true; g.stat.klinem = (g.stat.klinem ?? 0) + sloupce.length;
  for (const c of sloupce) { const kde = []; for (let i = 0; i < J.SQ; i++) if (Math.abs(J.C(i) - c) === 1 && J.skala(g.b[i]) && J.bere(g.b[i], 'klin') && J.mimoSklem(g, i)) kde.push(i); if (kde.length) J.zasah(g, new Map(kde.map((i) => [i, 1])), 'klin'); J.hlas(g, 'klinPraskl', { z: pole.find((i) => J.C(i) === c), sloupce: [c], pole: kde }); } }

// ---------- Světlice 4 ----------
// g.doletelo = { pole: kolik kanárků už k němu doletělo }, počítá se jen u označených polí (g.svetlic3) a nová světlice počítá od nuly. Po třetím tam vybuchne nálož, jakou stroj umí, a to pole zhasne.
// Skála se často rozbije dřív, než doletí třetí. Pole proto svítí dál a kanárci, kterým hráč neukázal jiný cíl, na něj doletí, až když žádná označená skála nestojí. Napřed na to, kde jich už bylo nejvíc.
export const KANARKU_NA_NALOZ = 3;
export function ceka(g) { let top = null; for (const i of g.svetlic3 ?? []) { const n = g.doletelo?.[i] ?? 0; if (n > 0 && (top === null || n > g.doletelo[top]) && !J.pevne(g.b[i])) top = i; } return top; }
export function priletel(g, i, retez) { if (!g.svetlic3?.includes(i)) return; const n = (g.doletelo?.[i] ?? 0) + 1; g.doletelo = { ...g.doletelo, [i]: n }; J.hlas(g, 'svetlicePocet', { z: i, n, zbyva: KANARKU_NA_NALOZ - n }); if (n < KANARKU_NA_NALOZ) return;
  const { [i]: _, ...zbytek } = g.doletelo; g.doletelo = zbytek; g.svetlic3 = g.svetlic3.filter((j) => j !== i); g.svetlice = g.svetlic3[0] ?? null; g.stat.svetliciVybuchlo = (g.stat.svetliciVybuchlo ?? 0) + 1; retez.push([i, { k: 'p', t: 'naloz', id: g.dalsiId++, mina: true }, {}]); /* mina: Kotel ani nic dalšího se z ní neplní, hráč ji neskládal */ }

// ---------- Kapesní zrcadlo (výrobek) ----------
// První výbuch v misi, tedy první power-up nebo dvojice, která do něčeho udeří, se hned zopakuje na druhé straně desky: stejná pole převrácená vlevo a vpravo, stejnou silou. Co z něj chytlo řetězem, se už neopakuje.
// Co je uprostřed, se neopakuje. Výbuch jen v prostředním sloupci zrcadlo nespotřebuje. Výbuch, který celý leží v něm, zrcadlo nespotřebuje a čeká na další, stejně jako Kotel, Tavicí jádro a položené miny, které samy do ničeho neudeří. Za sklo dvojčete zrcadlo jako každý výrobek nedosáhne.
// g.odraz = { g, pole: Map(pole -> síla), zdroj, prach } žije jen po dobu jednoho účinku. Kopie, na kterých si účinek hledá cíl, ho s ním sdílejí, proto si pamatuje, komu patří.
export const naproti = (i) => i - i % J.N + J.N - 1 - i % J.N;
export function zapisOdraz(g, pole, S) { const o = g.odraz; if (o.g !== g) return; o.zdroj ??= g.zdroj; for (const i of pole) { if (g.prach && J.mokre(g, i)) continue; o.pole.set(i, Math.max(o.pole.get(i) ?? 0, S.get ? S.get(i) ?? 1 : S)); } if (g.prach) o.prach = true; }
export function zrcadlem(g, z, retez, ucinek) { const o = g.odraz = { g, pole: new Map(), zdroj: null, prach: false }, v = ucinek(); g.odraz = null; const rany = new Map(); for (const [i, s] of o.pole) { const j = naproti(i); if (j !== i && J.mimoSklem(g, j) && !(o.prach && J.mokre(g, j))) rany.set(j, s); } if (!rany.size) return v;
  const pole = [...rany.keys()], pred = [g.zdroj, g.stopa]; g.zdroj = o.zdroj; g.stopa = null; /* odraz světlo po mechu nenese */ if (o.prach) J.prachem(g, () => J.uklid(g, pole, rany, retez)); else J.uklid(g, pole, rany, retez); [g.zdroj, g.stopa] = pred; J.spotrebuj(g, { z: naproti(z), pole }); g.stat.zrcadlem = (g.stat.zrcadlem ?? 0) + 1; J.zapis(g, 'zrcadlo', { z: naproti(z), od: z, pole, odkud: [...o.pole.keys()] }); if (Array.isArray(v)) v.push(...pole); return v; }

// ---------- Brus 4 ----------
// Se zvoleným směrem (o.smer 'v' nebo 's') vybrousí ze tří stejných kamenů do rohu vrták: vznikne z kamene, na který hráč ťukl, a zbylé dva zmizí. Bez směru dělá brus duhový kámen jako dřív.
// Kameny musí jít vzít do ruky: ne na řetězu, zmrzlé, s houbou, v bublině, pod vodou, na trati ani za sklem. Leží-li jich u sebe víc, má přednost roh pod prstem.
export const brousiVrtak = (g, o) => g.stroj.brus >= 4 && (o.smer === 'v' || o.smer === 's');
export function trojiceBrusu(g, i) { const c = g.b[i]?.c, jde = (j) => J.jeMisto(g, j) && g.b[j].c === c && c >= 0, kolmo = (a, b) => (Math.abs(a) === 1) !== (Math.abs(b) === 1); if (!jde(i) || g.hlavolam) return null; const u = J.SOUSEDI[i].filter(jde); for (const a of u) for (const b of u) if (a < b && kolmo(a - i, b - i)) return [i, a, b]; for (const a of u) for (const b of J.SOUSEDI[a]) if (b !== i && jde(b) && kolmo(a - i, b - a)) return [i, a, b]; return null; }
export function vybrousVrtak(g, i, pole, smer) { for (const j of pole) if (j !== i) g.b[j] = null; g.b[i] = J.novyPowerup(g, 'vrtak', { smer }); g.stat.vybrouseno = (g.stat.vybrouseno ?? 0) + 1; J.zapis(g, 'brusVrtak', { z: i, pole, smer }); }

// ---------- nástavec Vlastní minové pole ----------
// Sonar s náloží položí čtyři miny na kameny, které hráč ukázal (o.miny). Na barvě nezáleží. Mina si lehne jen na volný barevný kámen, ze kterého ji půjde odpálit: ne na řetěz, led, houbu ani bublinu, za sklo, a pod hladinu jen s Nepromokavým prachem.
// Co hráč neukázal nebo co mezitím nejde (Zvon opakuje dvojici na jiné desce), doplní hra: vždycky tam, kde mina vezme nejvíc skály, a skála u věci má přednost. Stejně hraje bot.
export const MIN = 4, smiMina = (g, i) => { const x = g.b[i]; return x?.k === 'g' && x.c >= 0 && !J.stoji(x) && !x.bublina && !x.houba && J.mimoSklem(g, i) && (!!g.stroj.nepromokavy || !J.mokre(g, i)); };
export const kolikMin = (g) => Math.min(MIN, Array.from({ length: J.SQ }, (_, i) => i).filter((i) => smiMina(g, i)).length);
export function mistaMin(g, miny = [], navic = 0) { const kde = [...new Set(miny ?? [])].filter((i) => smiMina(g, i)).slice(0, MIN); if (kde.length >= MIN) return kde; const V = J.videt(g).b, d = J.drzaky(g), S = Math.min(4, J.sila(g, 'naloz') + navic), bl = J.blizkoVeci(g), zb = V.map((x) => J.skala(x) && J.bere(x, 'naloz') ? x.t : 0), vezme = (i) => J.poleNaloze(g, i).reduce((a, j) => a + Math.min(S, zb[j]) * (d.has(j) ? 4 : 1), 0), uloz = (i) => { for (const j of J.poleNaloze(g, i)) zb[j] = Math.max(0, zb[j] - S); }; kde.forEach(uloz);
  while (kde.length < MIN) { let top = null; for (let i = 0; i < J.SQ; i++) { if (kde.includes(i) || !smiMina(g, i)) continue; const h = vezme(i) - bl(i) * .01; if (!top || h > top[0]) top = [h, i]; } if (!top) break; kde.push(top[1]); uloz(top[1]); } return kde; }

// ---------- nástavec Odražené břity ----------
// Platí pro každou dvojici s vrtákem (g.brity, jen po dobu dvojice): vrták, který dojede na kraj desky, se od něj odrazí a vrací se sousední řadou, tou, kde je víc skály. Stojí to stejnou sílu jako dopředu, zastaví ho stejné věci a každý vrták se vrátí jednou.
// Vrták, který jede na obě strany, si vybere jeden kraj. Zaražená nálož se vrací jen ke první skále a tam vybuchne, Vrták po žíle se odrazí, když žíla vede ven z desky. Strojů z Kotle a samotného vrtáku se nástavec netýká.
// Konec jízdy se zjišťuje, než jízda skálu ubere: g.navrat = [{ z: pole na kraji, d: krok ven z desky, s: síla }], samotný návrat přijde až po jejím záznamu.
const naKraji = (z, d) => Math.abs(d) === 1 ? z % J.N === (d > 0 ? J.N - 1 : 0) : (d > 0 ? z + J.N >= J.SQ : z < J.N), brzdi = (g, i) => J.stoji(g.b[i]) && !g.stroj.tepla;
const vedle = (z, d) => (Math.abs(d) === 1 ? [z - J.N, z + J.N] : [z % J.N ? z - 1 : -1, z % J.N < J.N - 1 ? z + 1 : -1]).filter((j) => j >= 0 && j < J.SQ);
export function konecRady(g, i, d, S, sily) { let z = i, s = S; for (let j = i; !naKraji(j, d);) { j += d; if (sily.has(j)) { z = j; s = sily.get(j); } } if (!naKraji(z, d) || (z !== i && J.zastavi(g, z, s))) return null; if (z !== i && brzdi(g, z)) s--; return s > 0 ? [{ z, d, s }] : null; }
export function konceDrahy(g, i, smer, S, sily) { const o = (smer === 'v' ? [-1, 1] : [-J.N, J.N]).flatMap((d) => konecRady(g, i, d, S, sily) ?? []); return o.length ? o : null; }
export function konecTrasy(g, pole, S, pruchozi = false) { const z = pole.at(-1), d = z - pole.at(-2); if (![1, J.N].includes(Math.abs(d)) || !naKraji(z, d) || (!pruchozi && J.zastavi(g, z, S))) return null; const s = S - (!pruchozi && brzdi(g, z) ? 1 : 0); return s > 0 ? [{ z, d, s }] : null; }
function zpet(g, j, d, S) { const sily = new Map(); let s = S; for (;;) { if (J.pevne(g.b[j])) break; sily.set(j, s); if (J.zastavi(g, j, s) || (brzdi(g, j) && --s <= 0) || naKraji(j, -d)) break; j -= d; } return sily; }
export function vratSe(g, retez) { const konce = g.navrat, V = J.videt(g).b; g.navrat = null; let top = null; for (const { z, d, s } of konce) for (const j of vedle(z, d)) { const sily = zpet(g, j, d, s), n = [...sily.keys()].filter((q) => J.skala(V[q])).length; if (sily.size && (!top || n > top.n)) top = { z, sily, n }; } if (!top) return null; const pole = [...top.sily.keys()]; J.uklid(g, pole, top.sily, retez); if (g.stroj.ostri > 0) ostri(g, pole); g.stat.odrazeno = (g.stat.odrazeno ?? 0) + 1; J.pouzilNastavec(g, 'brity'); J.zapis(g, 'trasa', { z: top.z, pole: [top.z, ...pole], odraz: true }); return pole.at(-1); }
// Zaražená nálož dojela na kraj a na skálu nenarazila: kudy pojede zpátky a kde vybuchne. null = vybuchne na kraji jako dřív.
export function kPrvniSkale(g, z, [r, c]) { const d = r * J.N + c; if (J.skala(g.b[z]) || !naKraji(z, d)) return null; let top = null; for (const od of vedle(z, d)) { const pole = []; let n = 0; for (let j = od, dal = true; !J.pevne(g.b[j]); j -= d) { if (dal) { pole.push(j); dal = !J.skala(g.b[j]); } if (J.skala(g.b[j])) n++; if (naKraji(j, -d)) break; } if (n && (!top || n > top.n)) top = { pole, n }; } if (!top) return null; g.stat.odrazeno = (g.stat.odrazeno ?? 0) + 1; J.pouzilNastavec(g, 'brity'); return top.pole; }
