// Tabulka překážek: jeden řádek = jedna překážka. Karta před první misí, téma v návodu, řádek v seznamu Co je v misi, karta po podržení prstu, druh cíle i obrázky do paměti se skládají odsud.
// Nová překážka = nový řádek na konec. Co dělá na desce, je v jadro.mjs. V misi se zapíše polem prekazky, viz níž; písmena mapy zůstávají surovinám.
//   klíč: karta má jméno novinka-<klíč>, karta cíle novinka-cil-<typ> · jm: celé jméno · kratce: na dlaždici v návodu, nejvýš 9 znaků · rodina: klíč do RODINY · veta: jedna věta do seznamu, neradí řešení
//   jen: karta se před misí ukáže jen v oblasti s tímhle číslem (kdo je dál, překážku dávno zná)
//   mise(m, z): je v misi m? z = mapa mise v jednom řetězci · lezi(m, z): totéž pro seznam, když se karta váže na něco jiného · pole(x, v): je na poli x? v = věc, která na něm leží. Obojí se nepíše u překážek z pole prekazky, ty se poznají samy.
//   deska: jaká skála z překážky na desce bude, { t: kolik ran, … } · vrstva: obrázek, který se kreslí přes skálu · obrazky: co má být v paměti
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
export const polePrekazek = (m) => Object.entries(m.prekazky ?? {}).flatMap(([k, pole]) => { const P = PREKAZKY[k]; if (!P?.deska) throw new Error(`neznámá překážka ${k}`); return pole.map(([x, y, o = {}]) => { if (!(x >= 0 && x < 9 && y >= 0 && y < 9)) throw new Error(`${k}: pole [${x},${y}] je mimo desku`); const d = { ...P.deska, ...o }; return { i: y * 9 + x, x: { ...d, max: d.max ?? d.t, prekazka: k } }; }); });

// ---------- tabulka ----------
const P = 'mzfcyzfyc', PAD = [P, P], CIL = ['CO MÁŠ UDĚLAT', 'JAK NA TO'];
export const PREKAZKY = {
  powerup: { jm: 'Zasypaný power-up', kratce: 'VE SKÁLE', rodina: 'pomaha', jen: 1, veta: 'Rozbij skálu a power-up je tvůj.',
    mise: (m, z) => /[VPNwnpU]/.test(z), lezi: (m, z) => /[VPNwnpSdBLU]/.test(z), pole: (x) => x.k === 's' && !!x.uvnitr && x.uvnitr !== 'sud',
    karta: { ikona: 'vrtak', titul: 'ZASYPANÝ POWER-UP', nadpisy: ['CO TO JE', 'JAK HO DOSTANEŠ'], jak: 'Některá skála má v sobě hotový power-up.', co: 'Rozbij ji a power-up je tvůj. Odpálíš ho dvěma ťuknutími, kanárkovi mezi nimi vyber cíl.', ukazky: ['zasypanyVrtak'], popisky: ['ROZBIJ SKÁLU A ODPAL HO'] },
    ukazky: {
      zasypanyVrtak: { dosyp: 297, okno: [2, 3, 5, 5], rychle: true, stroj: { tyc: 0 }, mapa: ['ymfcmmycm', 'mfmyzmzyy', 'fmmccyymy', 'fzyzzczcf', 'zcfzmzcmc', 'zcfhVhzfy', 'ffczhyfyy', 'fmfchcfzm', 'zfmzfmzcc'], kroky: [['tah', [3, 4], [4, 4]], ['odpal', [5, 4]]] },
    } },
  nyt: { jm: 'Tvrdá skála', kratce: 'TVRDÁ', rodina: 'brani', jen: 1, veta: 'Kolik má nýtů, tolik ran vydrží.',
    mise: (m, z) => /[kK]/.test(z), lezi: (m, z) => /[kwnpdL]/.test(z) || Object.keys(rudyMise(m)).some((c) => rudyMise(m)[c].t > 1 && z.includes(c)), pole: (x) => x.k === 's' && x.max > 1 && !x.vrata && !x.ruda && !x.uvnitr && !x.prekazka,
    karta: { ikona: 'kamen0', titul: 'TVRDÁ SKÁLA', nadpisy: ['CO JE ZAČ', 'KOLIK VYDRŽÍ'], jak: 'Pozná se podle nýtů a je tvrdší než hlína. Jedno spojení ji jen načne.', co: 'Kolik ran ještě vydrží, ukazují nýty v rozích.', ukazky: ['nytDvakrat'], popisky: ['DVA NÝTY, DVĚ RÁNY'] },
    ukazky: {
      nytDvakrat: { dosyp: 145, okno: [2, 2, 5, 5], rychle: true, mapa: ['yzfyyzccf', 'zfmzzcyym', 'cfcczcfcy', 'cmzzczmcm', 'fcfcycmyy', 'fmzkkkzmf', 'mcmzfyfyf', 'zffzzcyzc', 'czfccmffm'], kroky: [['tah', [3, 4], [4, 4]], ['tah', [3, 4], [4, 4]]] },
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
    karta: { ikona: 'zelezo', titul: 'ŽELEZO A VÝTAH', nadpisy: ['NOVÁ RUDA', 'NÁŘADÍ JEZDÍ VÝTAHEM'], jak: 'Železo těžíš stejně jako měď. V městečku za něj postavíš lepší výbavu.', co: 'Každých šest tahů ti výtah přiveze jeden kus nářadí. Co nepoužiješ, to na tebe počká.', ukazky: ['zelezoSloz', 'vytahKus'], popisky: ['ROZBIJ SKÁLU SE ŽELEZEM', 'POČKEJ NA VÝTAH'] },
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
  vrata: { jm: 'Železná vrata', kratce: 'VRATA', rodina: 'brani', veta: 'Obyčejné spojení po nich sklouzne.',
    obrazky: ['vrata1', 'vrata2', 'vrata3', 'vrata1-praskla', 'vrata2-praskla', 'vrata3-praskla'],
    mise: (m, z) => /[#=%]/.test(z), pole: (x) => !!x.vrata && !x.dno && x.kridlo === undefined,
    karta: { ikona: 'vrata1', pomer: .95, titul: 'ŽELEZNÁ VRATA', nadpisy: ['CO NA NĚ NEPLATÍ', 'CO JE OTEVŘE'], jak: 'Spojení kamenů po vratech jen sklouzne.', co: 'Power-up, pád věci nebo nářadí. Kolik mají zámků, tolik ran vydrží.', ukazky: ['vrataSpojeni', 'vrataVrtak'], popisky: ['SPOJENÍ SKLOUZNE', 'VRTÁK PRORAZÍ'] },
    ukazky: {
      vrataSpojeni: { dosyp: 3, okno: [2, 2, 5, 5], jako: 'zelezoSloz', pruh: null, mapa: [...PAD, 'zymfcymzf', 'fcyzmfcym', 'yzmmyczfc', 'cf##hfyzm', 'mzkkkmfcy', 'zfczfyzmf', 'ymfcyzcfz'] },
      vrataVrtak: { dosyp: 1, okno: [2, 2, 5, 5], mapa: [...PAD, 'zymfcymzf', 'fcmykkkym', 'ymuf##hfc', 'cfyzkkkzm', 'mzfczmfcy', 'zfczfyzmf', 'ymfcyzcfz'], kroky: [['odpal', [4, 2]]] },
      vrataPad: { okno: [2, 2, 5, 6], veci: [['kotva', 3, 3, 2, 2]], mapa: [...PAD, 'zymhcymzf', 'fcm11fcym', 'ymz11czfc', 'cfk##kyzm', 'mzkhhkfcy', 'zfczfyzmf', 'ymfcyzcfz'], kroky: [['nastroj', 'krumpac', [2, 3]]] },
    },
    cil: { typ: 'vrata', obr: 'vrata1', jm: 'VRATA', delej: 'proraz', kolik: (n) => n < 5 ? ['žádná vrata', 'jedna vrata', 'dvoje vrata', 'troje vrata', 'čtvery vrata'][n] : `${n} vrat`,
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
  kridla: { jm: 'Dvoukřídlá vrata', kratce: 'KŘÍDLA', rodina: 'brani', veta: 'Jedna vrata přes víc polí, otevřou se naráz.',
    obrazky: ['kridlo-leve', 'kridlo-stredni', 'kridlo-prave', 'kridlo-horni', 'kridlo-prostredni', 'kridlo-dolni'],
    mise: (m) => !!m.kridla?.length, pole: (x) => x.kridlo !== undefined,
    karta: { ikona: 'kridlo-stredni', pomer: .95, titul: 'DVOUKŘÍDLÁ VRATA', nadpisy: ['JAK JE POZNÁŠ', 'JAK JE OTEVŘEŠ'], jak: 'Jedna vrata přes dvě nebo tři pole. Drží je společný rám.', co: 'Zásah do kteréhokoli pole platí pro celá vrata. Kolik svítí kuliček, tolik ran vydrží. V cíli mise se počítají jako jedna.', ukazky: ['kridlaRana', 'kridlaSvisle'], popisky: ['STAČÍ JEDNO POLE', 'STOJÍ I SVISLE'] },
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
    karta: { ikona: 'propadliste', pomer: .95, titul: 'PROPADLIŠTĚ', nadpisy: ['JAK HO POZNÁŠ', 'CO HO OTEVŘE'], jak: 'Vrata v podlaze se šipkou dolů. Power-up ani nářadí na něj nestačí.', co: 'Pád věci. Vydrží dvě rány. Čím víc polí má věc na výšku, tím silněji udeří.', ukazky: ['dnoSklouzne', 'dnoPad'], popisky: ['NÁLOŽ SKLOUZNE', 'PÁD HO PRORAZÍ'] },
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
};
for (const [k, p] of Object.entries(PREKAZKY)) { p.mise ??= (m) => !!m.prekazky?.[k]?.length; p.pole ??= (x) => x.prekazka === k; }

// ---------- co se z tabulky skládá ----------
export const karta = (k) => `novinka-${k}`, kartaCile = (typ) => `novinka-cil-${typ}`;
const SEZNAM = Object.entries(PREKAZKY), S_CILEM = SEZNAM.filter(([, p]) => p.cil?.karta);
export const KARTY = Object.fromEntries(SEZNAM.flatMap(([k, p]) => [[karta(k), p.karta], ...(p.cil?.karta ? [[kartaCile(p.cil.typ), p.cil.karta]] : [])]));
export const UKAZKY_PREKAZEK = Object.assign({}, ...SEZNAM.flatMap(([, p]) => [p.ukazky ?? {}, p.cil?.ukazky ?? {}]));
// Poznávání podle klíče karty: { karta: { je(m): potká ji hráč v misi m?, jen } }, v pořadí, ve kterém se karty před misí ukazují
export const PRVEK = Object.fromEntries(SEZNAM.flatMap(([k, p]) => [[karta(k), { je: (m) => p.mise(m, m.mapa.join('')), jen: p.jen }], ...(p.cil?.karta ? [[kartaCile(p.cil.typ), { je: (m) => !!m.cile?.some((c) => c.typ === p.cil.typ) }]] : [])]));
// Druhy cílů: obr a jm do panelu, ukol(5) = „proraz 5 vrat“, co(5) = „5 vrat“, ruda = surovina. Cíl může být každá surovina a co přinesla překážka.
export const CILE = { ...Object.fromEntries(KOVY.map((k) => { const s = SUROVINY[k], co = (n) => `${n} ${s.koho}`; return [k, { obr: s.obr, jm: s.jm.toUpperCase(), ruda: true, ukol: (n) => `vytluč ${co(n)}`, co }]; })), ...Object.fromEntries(SEZNAM.filter(([, p]) => p.cil?.kolik).map(([, { cil: c }]) => [c.typ, { obr: c.obr, jm: c.jm, ukol: (n) => `${c.delej} ${c.kolik(n)}`, co: c.kolik }])) };
// Která karta patří k cíli; surovina bez vlastní karty má kartu první rudy, která se vytloukala, pravidlo je stejné.
export const kartaProCil = (typ) => S_CILEM.some(([, p]) => p.cil.typ === typ) ? kartaCile(typ) : CILE[typ]?.ruda ? kartaCile(S_CILEM.find(([, p]) => CILE[p.cil.typ]?.ruda)[1].cil.typ) : null;
// Překážky, které v misi opravdu leží, a ta, která je na jednom poli (x = pole desky, v = věc na něm).
export const vMisi = (m) => { const z = m.mapa.join(''); return SEZNAM.filter(([, p]) => (p.lezi ?? p.mise)(m, z)); }, naPoli = (x, v) => SEZNAM.find(([, p]) => p.pole(x, v))?.[0] ?? null;
export const obrazkyPrekazek = (m) => { const z = m.mapa.join(''); return SEZNAM.filter(([, p]) => p.obrazky && p.mise(m, z)).flatMap(([, p]) => p.obrazky); };
