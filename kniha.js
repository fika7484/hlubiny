// Kniha dvojic v Hostinci: které dvojice power-upů hráč už složil a jejich ukázky. Dvojice se zapisují do m.kniha od první mise (poVyhre ve stavba.mjs), takže platí i ty složené před koupí.
// Nesložené dvojice se neukazují, jen pět míst pro dvojice s Bleskem čeká beze jména. Nová dvojice v jadro.mjs = nový řádek tady: co udělá a její ukázka, nebo jméno hotové.
import { DVOJICE } from './jadro.js'; import { POWERUPY } from './powerupy.js'; import { UKAZKY, VYSVETLENI } from './vysvetleni.js';
const P = 'mzfcyzfyc', S_VYSE = [P, P, 'zymfcymzf', 'fcmyzfcym'], KONEC = 'ymfcyzcfz', CELA = [0, 2, 9, 6], VEDLE = [[4, 3], [4, 4]], u = (mapa, [z, kam] = VEDLE, okno = CELA, dosyp = 1) => ({ dosyp, stroj: { tyc: 1 }, okno, mapa, krok: ['tah', z, kam] });
export const POPIS_DVOJIC = {
  'vrtak+vrtak': ['Vrták jede k cíli a cestou až dvakrát zatočí.', 'dvojiceVrtaky'],
  'naloz+vrtak': ['Vrták doveze nálož k nejbližší skále a tam vybuchne.', u([P, P, 'zymfcymzf', 'fcmyzfcym', 'ymzubczfc', 'cfyzcfyzm', 'mzkkkmfcy', 'zfkkkyzmf', KONEC], VEDLE, [1, 2, 7, 6])],
  'kanarek+vrtak': ['Kanárek odnese vrták tam, kde nejvíc pomůže, a ten se rozjede.', u([P, P, 'zymfcymzf', 'fquyzfcym', 'ymzfyczfc', 'cfyzcfyzm', 'hhhhhhhhh', 'zfczfyzmf', KONEC], [[3, 1], [3, 2]], CELA, 2)],
  'kanarek+kanarek': ['Vzlétnou tři kanárci a každý udeří jinam.', u([P, P, 'zymfcymzf', 'fcmqqfcym', 'ymzfyczfc', 'hhyzcfyhh', 'mzfczmfcy', 'zfchhyzmf', KONEC], [[3, 3], [3, 4]])],
  'kanarek+naloz': ['Kanárek shodí nálož na nejlepší místo.', 'dvojiceNalet'],
  'naloz+naloz': ['Tři výbuchy za sebou, každý o kus níž.', u([P, 'zymfcymzf', 'fcmbbfcym', 'ymkkkczfc', 'cfkkkfyzm', 'mzkkkmfcy', 'zfkkkyzmf', 'ymkkkzcfz', 'cfyzcfyzm'], [[2, 3], [2, 4]], [2, 1, 5, 8])],
  'sonar+vrtak': ['Až šest kamenů jedné barvy se změní ve vrtáky a hned vyjedou.', 'dvojiceSonar'],
  'naloz+sonar': ['Čtyři kameny jedné barvy se změní v miny. Odpálíš je ťuknutím, kdy chceš.', u([...S_VYSE, 'hhzsbczfc', 'cfyzcfyhh', 'mzhhzmfcy', 'zmczfyhhf', KONEC])],
  'kanarek+sonar': ['Až šest kamenů jedné barvy se změní v kanárky a rozletí se.', u([...S_VYSE, 'hhzsqczfc', 'cfyzcfyhh', 'mzhhzmfcy', 'zmczfyhhf', KONEC])],
  'sonar+sonar': ['Smete z desky všechny kameny a každá skála dostane ránu.', u([...S_VYSE, 'hhzssczfc', 'cfyzcfyhh', 'mzkkzmfcy', 'zmczfyhhf', KONEC], VEDLE, CELA, 8)],
  'blesk+kanarek': ['Kanárek natáhne drát mezi dvěma skalami. Výboj zasáhne všechno, co je na něm.', u([...S_VYSE, 'hhzlqczfc', 'cfyzcfyhh', 'mzhkkhfcy', 'zmczfyhhf', KONEC])],
  'blesk+vrtak': ['Prokouše se až devíti skalami, které leží vedle sebe.', 'dvojiceBlesk'],
  'blesk+naloz': ['Čtyři nejtvrdší skály se rozpadnou a na jejich místě vybuchne nálož.', { ...u([P, P, 'zymfcymzf', 'flbykfcym', 'ymzkIkzfc', 'cfykIkyzm', 'mzkhhkfcy', 'zmczfyczf', KONEC], [[3, 1], [3, 2]], [1, 1, 7, 7], 3), vec: ['pist', 4, 4, 1, 2] }],
  'blesk+sonar': ['Zasáhne až dvanáct stejně tvrdých skal naráz.', u([...S_VYSE, 'kkzlsczfc', 'cfyzcfykk', 'mzkkzmfcy', 'zmczfykkf', KONEC])],
  'blesk+blesk': ['Odpálí všechny power-upy na desce, a silněji. Když tam žádný není, zasáhne deset skal.', u([...S_VYSE, 'khzllczfc', 'cfbzcfyhk', 'mzkhzmfuy', 'zmczfykhf', KONEC])],
};
const sBleskem = (k) => k.split('+').includes('blesk'), KLICE = Object.keys(DVOJICE), MIST_BLESKU = KLICE.filter(sBleskem).length, DVA = { vrtak: 'dva vrtáky', kanarek: 'dva kanárky', naloz: 'dvě nálože', sonar: 'dva sonary', blesk: 'dva blesky' }, naSebe = (k) => { const [a, b] = k.split('+'); return `Přetáhni na sebe ${a === b ? DVA[a] : `${POWERUPY[a].koho} a ${POWERUPY[b].koho}`}.`; };
for (const [k, [co, uk]] of Object.entries(POPIS_DVOJIC)) { const jm = typeof uk === 'string' ? uk : `kniha-${k}`; if (jm !== uk) UKAZKY[jm] = uk; VYSVETLENI[`dvojice-${k}`] = { ikona: k.split('+')[0], titul: DVOJICE[k].toUpperCase(), jak: naSebe(k), co, ukazky: [jm], popisky: [DVOJICE[k].toUpperCase()] }; }
// Dlaždice: { klic } složená dvojice, { ceka: true } prázdné místo pro dvojici s Bleskem. Napřed bez Blesku, potom s ním, vždy v pořadí hry.
export function dlazdice(m) { const ma = KLICE.filter((k) => m.kniha?.[k]), blesk = ma.filter(sBleskem); return [...ma.filter((k) => !sBleskem(k)), ...blesk].map((klic) => ({ klic })).concat(Array.from({ length: MIST_BLESKU - blesk.length }, () => ({ ceka: true }))); }
export function vytvorKnihu(K) { const { cx } = K;
  const vyrez = (n, x, y, v) => K.obr(n, x, y, n === 'vrtak' ? v * .76 : v, v);
  function kresli(q, x, y, w, h) { const v = Math.min(52, h * .5), Y = y + h * .37, X = x + w / 2; cx.save(); cx.fillStyle = q.klic ? 'rgba(16,74,78,.55)' : 'rgba(10,22,36,.75)'; cx.strokeStyle = q.klic ? 'rgba(95,252,241,.65)' : 'rgba(130,140,155,.45)'; cx.lineWidth = 1.4; if (!q.klic) cx.setLineDash?.([7, 6]); cx.beginPath(); cx.roundRect(x, y, w, h, 10); cx.fill(); cx.stroke(); cx.restore();
    if (q.klic) { const [a, b] = q.klic.split('+'); vyrez(a, X - v * .62, Y, v); vyrez(b, X + v * .62, Y, v); K.text('+', X, Y + 7, 20, { kam: 'center', tuk: 700, barva: '#ffe2b0' }); } else { cx.save(); cx.globalAlpha *= .45; vyrez('blesk', X - v * .62, Y, v); cx.restore(); K.text('+', X, Y + 7, 20, { kam: 'center', barva: '#8fa5b5' }); K.text('?', X + v * .62, Y + 12, 34, { kam: 'center', tuk: 700, barva: '#8fa5b5' }); }
    K.text(q.klic ? DVOJICE[q.klic] : 'čeká na složení', X, y + h - 13, 17, { kam: 'center', tuk: q.klic ? 700 : 600, max: w - 14, barva: q.klic ? '#e9eef2' : '#9fb0be' }); }
  return { dlazdice, kresli }; }
