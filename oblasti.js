// Tabulka oblastí: jediné místo, kde se píše, čím se oblasti od sebe liší. Pořadí řádků = pořadí oblastí ve hře. Ostatní moduly se ptají sem a číslo oblasti nikde nezkoušejí natvrdo.
// Nová oblast = nový řádek tady a nové soubory mise<číslo>.mjs, mapa<číslo>.mjs a obrázky. Celý postup je v docs/prototyp.md, oddíl Jak přidat oblast.
import { MISE3 } from './mise3.js'; import { MAPA3 } from './mapa3.js'; import { MISE1 } from './mise1.js'; import { MISE2 } from './mise2.js'; import { MAPA1 } from './mapa1.js'; import { MAPA2 } from './mapa2.js'; import { NAKUPY1, ZAKAZKY1 } from './nakupy1.js'; import { NAKUPY2, ZAKAZKY2 } from './nakupy2.js'; import { MESTECKO2 } from './mestecko2.js'; import { SKALA } from './skala.js'; import { TAJNE3 } from './tajne3.js'; import { NAKUPY3, ZAKAZKY3 } from './nakupy3.js'; import { MESTECKO3 } from './mestecko3.js';
import { ZONY_NAVIC, jeZapnuta } from './priprava.js'; import { obrazZony } from './obrazzon.js'; import { HUDBA_ZON } from './hudbazon.js'; import { pridejNahravky } from './nahravky.js';

// Obrázky, které oblast přinesla: leží v hra/grafika/oblast<číslo> a do paměti se berou, až když jsou potřeba. Seznam hlídá test proti složce.
const OBRAZKY2 = ['vrata1', 'vrata2', 'vrata3', 'vrata1-praskla', 'vrata2-praskla', 'vrata3-praskla', 'propadliste', 'propadliste-praskle', 'kridlo-leve', 'kridlo-stredni', 'kridlo-prave', 'kridlo-horni', 'kridlo-prostredni', 'kridlo-dolni', 'sud0', 'sud1', 'sud2', 'sud-zapaleny', 'kotva', 'retezove-kolo', 'kovadlina', 'zelezna-truhla', 'rucni-pumpa', 'sklad-prachu', 'dulni-vozik', 'petrolejka', 'zamek', 'pojistny-ventil', 'klika-vyhybky', 'brana', 'zelezo', 'svacina', 'mazivo', 'olej-na-panty', 'vydreva', 'bedna-ze-skladu', 'barvici-cocka', 'sud-na-kare', 'kapka-kyseliny', 'scena-chodby', 'mise-vyska-chodby', 'dum-rysovna', 'dum-brasnarstvi', 'dum-rysovna-sirka', 'dum-brasnarstvi-sirka', 'detail-rysovna', 'detail-brasnarstvi', 'npc-vyhybkarka', 'npc-posel', 'parni-kladivo', 'stafetovy-kolik', 'raketnice', 'zavazi-na-lane', 'zavazi-male', 'zavora', 'propadliste3', 'propadliste3-praskle'];
const OBRAZKY3 = ['brus', 'dalekohled', 'detail-brusirna', 'druza-luzko', 'duhovy', 'dum-brusirna', 'kapesni-hodinky', 'varhanni-pistala', 'konec-dutina-sirka', 'konec-dutina-vyska', 'krystal', 'krystal-cervena', 'krystal-fialova', 'krystal-modra', 'krystal-prasknuti', 'krystal-prazdny', 'krystal-zelena', 'krystal-zluta', 'krystalova-lupa', 'ladicka', 'lampa-krystalova', 'lampa-krystalova-matova', 'lampa-krystalova-medova', 'lampa-krystalova-ruzova', 'mise-vyska-dutina', 'npc-brusic', 'npc-kocour', 'rukavice', 'scena-dutina', 'sklenena-koule', 'stanek-krystaly', 'strecha-sklenena-sirka', 'strecha-sklenena-vyska', 'velka-luzko'];
export const OBLASTI = [
  { cislo: 1, jmeno: 'Stará štola', mise: MISE1, mapa: MAPA1, nakupy: NAKUPY1, zakazky: ZAKAZKY1,
    vynos: { med: 12 }, lampy: { kolik: 10, kov: 'med' }, // vynos: z čeho je 12 jistých kusů za výhru a v jakém poměru platí ruda, hlavní surovina první, dohromady vždy 12 · lampy: kolik jich přibude na cestách městečka a čím se platí
    // panel: suroviny na panelu mise [která, ikona z mockupu]; bez něj se vypíší ty z vynos · sirka, vyska: pozadí misí · svetlo: barva, která prosvítá zdola prasklým dnem · bagr a boss: kde na pozadí stojí [x, y, velikost]
    panel: [['med', 'r-med'], ['zelezo', 'r-kov'], ['Krystal', 'r-krystal']], // tři jako na mockupu, i když krystal přijde až později
    vzhled: { sirka: 'scena', vyska: 'mise-vyska', svetlo: '#7fefe6', skala: SKALA, bagr: { sirka: [1215, 226, 1], vyska: [480, 262, 1] }, boss: { sirka: [1458, 500, .47], vyska: [660, 640] } },
    // hudba: tři skladby v misích jdou po sobě (zvuk.mjs, rada) a dohromady mají asi šest minut · mapa: na mapě dolu · tezka: v těžkých misích a tvrdých slojích, bez ní hraje společná · souboj: se strážním strojem, bez ní hraje ta pro těžké mise · smycky: [taktů, úderů za minutu] skladeb, které oblast přinesla · nahrada: co hraje, dokud nahrávka chybí
    hudba: { mise: ['mise1', 'mise2', 'mise3'], mapa: 'hlavni', tezka: 'tezka', souboj: 'boj1', smycky: { boj1: [56, 112] }, nahrada: { boj1: 'tezka' } },
    // zvuky: co oblast přinesla, zvlášť do misí a do městečka, jméno: [kolik nahrávek, hlasitost]. Rozbalí se, až je potřebuje mise nebo městečko, i v pozdější oblasti; bez řádku nic nepřibylo.
    // konec oblasti po porážce jejího strážního stroje: krátký text k obrazu (motiv: jméno čtvercového obrázku pro šířku i výšku · malba: dvě malby <jméno>-sirka a -vyska · bez obojího malby menu-konec-<číslo> a -vyska), slovo ze zámku, nadpis karty, a co řekne mapa, když je hotové úplně všechno
    konec: { text: 'Na bráně nad městečkem svítí první dílek. Té noci zaklepala čtyřiadvacetkrát.', slovo: 'Neotvírejte.', nadpis: 'STARÁ ŠTOLA JE TVOJE', cela: 'Starou štolu máš hotovou na sto procent' },
    // co řekne Zvoník v městečku: když je hotová poslední mise a u brány stojí strážní stroj, a potom, když padne a není co stavět
    zvonik: { uBrany: 'U brány dole něco stojí. Je to veliké a nechce to nikoho pustit.', potom: 'Krystalová brána je otevřená. Za ní rezaví staré chodby a v nich leží železo.' } },
  { cislo: 2, jmeno: 'Rezavé chodby', mise: MISE2, mapa: MAPA2, nakupy: NAKUPY2, zakazky: ZAKAZKY2, mestecko: MESTECKO2, obrazky: OBRAZKY2, vynos: { zelezo: 8, med: 4 }, lampy: { kolik: 10, kov: 'zelezo' }, nabijeni: 6, // nabijeni: po kolika tazích přijede výtahem kus nářadí
    vzhled: { sirka: 'scena-chodby', vyska: 'mise-vyska-chodby', svetlo: '#ffb56a', skala: SKALA, bagr: { sirka: [1215, 226, 1], vyska: [403, 218, .8] }, boss: { sirka: [1458, 500, .47], vyska: [560, 522] } },
    hudba: { mise: ['rezave1', 'rezave2', 'mise2'], mapa: 'mapa2', tezka: 'tezka', souboj: 'boj2', smycky: { rezave1: [48, 100], rezave2: [48, 112], mapa2: [48, 104], boj2: [64, 132] }, nahrada: { rezave1: 'mise1', rezave2: 'mise3', mapa2: 'hlavni', boj2: 'tezka' } },
    zvuky: { mise: { sklouz: [3, .35], vrata: [2, .65], naboj: [2, .45], knot: [2, .55], sud: [2, .8], vozik: [2, .45], ventil: [2, .55], sklad: [2, .5], pojistka: [2, .5], splneno: [2, .6], otoceni: [2, .5], olej: [2, .45], kyselina: [2, .5], cocka: [2, .5], kara: [2, .5], vraceni: [2, .5] } },
    konec: { text: 'Za poslední závorou visel kabát vrátného. Dvacet let si pro něj nikdo nepřišel.', slovo: 'Za', nadpis: 'REZAVÉ CHODBY JSOU TVOJE', cela: 'Obě oblasti máš hotové na sto procent' },
    zvonik: { uBrany: 'Závory povolily, ale brána drží. Někdo ji hlídá.', potom: 'Zámečník zhasl. Rezavé chodby jsou tvoje.' } },
  // Třetí zóna se vyrábí: zatím prvních deset misí. Nákupy a zakázky jsou celé, ty bez misí schovává veHre() ve stavba.mjs a otevřou se samy. Hudbu, zvuky a konec dopíšou jejich relace.
  { cislo: 3, jmeno: 'Krystalová dutina', mise: MISE3, mapa: MAPA3, nakupy: NAKUPY3, zakazky: ZAKAZKY3, mestecko: MESTECKO3, tajne: TAJNE3, obrazky: OBRAZKY3, vynos: { krystal: 8, zelezo: 4 }, lampy: { kolik: 10, kov: 'krystal' }, nabijeni: 6,
    vzhled: { sirka: 'scena-dutina', vyska: 'mise-vyska-dutina', svetlo: '#7fefe6', skala: SKALA, bagr: { sirka: [1215, 226, 1], vyska: [403, 218, .8] }, boss: { sirka: [1458, 500, .47], vyska: [560, 522] } },
    ...HUDBA_ZON[3], // hudba a zvuky, píše je nastroje/hudba/zona.py
    // slovo a věta konce jsou z návrhu, věty Zvoníka čekají na Texty
    konec: { malba: 'konec-dutina', text: 'Jedny stopy vedou dolů. Zpátky nevedou žádné.', slovo: 'bránou', nadpis: 'KRYSTALOVÁ DUTINA JE TVOJE', cela: 'Všechny tři oblasti máš hotové na sto procent' },
    zvonik: { uBrany: 'Brána stojí ve vodě a něco z té vody kouká. Dál tě to nepustí.', potom: 'Krystalová dutina je tvoje.' } },
];
// Zóny, které se teprve vyrábějí, přidají jen nástroje a testy (HLUBINY_ZONY=1, viz priprava.mjs). Hra je nevidí.
{ const v = OBLASTI.at(-1); for (const { obrazkyMesta, ...r } of ZONY_NAVIC) if (r.mise.length && jeZapnuta(r)) { const z = { ...obrazZony(r), ...r }; if (obrazkyMesta) z.obrazky = [...new Set([...(z.obrazky ?? []), ...obrazkyMesta])]; OBLASTI.push({ ...v, mapa: undefined, mestecko: undefined, tajne: undefined, obrazky: undefined, lampy: undefined, ...z, vzhled: { ...v.vzhled, ...z.vzhled }, konec: { ...v.konec, ...z.konec } }); } }

pridejNahravky(OBLASTI); // co přibylo nahrávací dávkou

// ---------- otázky na tabulku ----------
// Hlavní cesta jsou mise bez štol a bez překreslených (R1…). Kde oblast začíná a končí, se nepíše, plyne to z jejích misí.
export const jePrekreslena = (id) => /^R/.test(id ?? ''), hlavniOblasti = (o) => o.mise.filter((m) => !m.stola && !jePrekreslena(m.id)), prvniMise = (o) => hlavniOblasti(o)[0].id, posledniMise = (o) => hlavniOblasti(o).at(-1).id;
export const oblastCislo = (n) => OBLASTI.find((o) => o.cislo === n) ?? null, posledniOblast = () => OBLASTI.at(-1);
// Do které oblasti mise patří. Souboje a tajné levely mají číslo u sebe, B3 = strážní stroj třetí oblasti. Mise, která v tabulce není (zkoušená deska), se zařadí podle čísla.
const KDE = new Map(OBLASTI.flatMap((o) => o.mise.map((m) => [m.id, o.cislo])));
export function cisloOblasti(mise) { if (mise?.oblast) return mise.oblast; const id = mise?.id; return KDE.get(id) ?? (/^B\d/.test(id) ? +id.slice(1) : jePrekreslena(id) ? 2 : OBLASTI.findLast((o) => parseInt(id) >= parseInt(prvniMise(o)))?.cislo ?? 1); }

// ---------- číslování misí ----------
// Plány (docs/navrh/nakupy.json, docs/backlog/data.js) číslují 1 až 1 000 i se štolami, 40 misí na oblast. Hra čísluje jen hlavní cestu a štola má číslo své mise s A, takže mise 48 z plánu má ve hře číslo 39.
// Převádí se přes misto: { oblast, poradi: kolikátá v oblasti od 1, celkem: číslo v plánu }. Překreslené mise, souboje a mise, které ještě nejsou, vrátí null.
export const MISI_V_OBLASTI = 40; const vPoradi = (o) => o.mise.filter((m) => !jePrekreslena(m.id));
export const idMise = (oblast, poradi) => vPoradi(oblastCislo(oblast) ?? { mise: [] })[poradi - 1]?.id ?? null, idZPlanu = (celkem) => idMise(Math.ceil(celkem / MISI_V_OBLASTI), (celkem - 1) % MISI_V_OBLASTI + 1);
export function mistoMise(id) { for (const o of OBLASTI) { const i = vPoradi(o).findIndex((m) => m.id === `${id}`); if (i >= 0) return { oblast: o.cislo, poradi: i + 1, celkem: (o.cislo - 1) * MISI_V_OBLASTI + i + 1 }; } return null; }
