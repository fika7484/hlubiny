// Výbava šesté oblasti, Ledová stříbrnice: ukázky ke kartám nákupů (nakupy6.mjs) a karty jejích výrobků. Co věci dělají, je v jadro.mjs, klín a nástavce mají řádky v powerupy.mjs, výrobky ve stavba.mjs a náhradní kresba je v nahrady4.mjs.
export const KARTY_VYBAVY6 = {
  'vyrobek-sane': { ikona: 'sane', titul: 'SÁNĚ', jak: 'Vezmi si je na kartě mise před začátkem. Pracují samy.', co: 'První power-up, který posuneš do strany, sjede řadou až k překážce a tam se odpálí.', ukazky: ['sane'], popisky: ['SJEDE AŽ K PŘEKÁŽCE'] },
  'vyrobek-drat': { ikona: 'stribrny-drat', titul: 'STŘÍBRNÝ DRÁT', jak: 'Vezmi si ho na kartě mise před začátkem. Pracuje sám.', co: 'První dvojice power-upů, kterou v misi složíš, tě nebude stát tah.', ukazky: ['drat'], popisky: ['DVOJICE BEZ TAHU'] },
};
export const OBRAZKY_VYBAVY6 = ['klin', 'sane', 'stribrny-drat']; // zatím je kreslí nahrady4.mjs
export const UKAZKY_VYBAVY6 = {
  dvetrasy: { dosyp: 483, okno: [1, 1, 7, 6], nastavec: 'dvetrasy', kroky: [['tah', [3, 3], [3, 4]]], mapa: ['mcfmmzzfm', 'fyccymccz', 'cmmfcyfcy', 'mmcvvcczz', 'fyzcmyzzy', 'kkhhkhhkk', 'kkkhkhkkk', 'mymyzmmyz', 'cyfmyzzfc'] },
  nalet: { dosyp: 213, okno: [1, 1, 8, 8], nastavec: 'nalet', veci: [['lucerna', 2, 7, 1, 1]], kroky: [['tah', [2, 3], [2, 4]]], mapa: ['yfmffyzym', 'mfczccmcz', 'yzfqbcycm', 'cyccymzfc', 'fzymzzfyc', 'hhhhhhhhh', 'hhhhhhhhh', 'kk1kkkkkk', 'kkkkkkkkk'] },
  hejno: { dosyp: 495, okno: [1, 1, 7, 6], nastavec: 'hejno', kroky: [['tah', [2, 3], [2, 4], {cil: 51}]], mapa: ['zmfmyzcmy', 'ymcyzcyym', 'yfzqqcfyf', 'mcyfcyyfc', 'mymzzfmfz', 'kkkkkk%kk', 'kkkkkkkkk', 'mccfyczmy', 'myyczzfmf'] },
  propad: { dosyp: 894, okno: [1, 1, 7, 6], nastavec: 'propad', stroj: { prach: 1 }, kroky: [['tah', [4, 2], [4, 3], {strana: 1}]], mapa: ['zymccfmfy', 'cyyzfmmzc', 'zmfmcycyc', 'zzcffmzfz', 'mcbbcfczc', 'kkhhhhhhk', 'kkkkkkkkk', 'ymmyfzcyy', 'zfccmcmmf'] },
  klin: { dosyp: 548, okno: [2, 1, 5, 7], rychle: true, kroky: [['nastroj', 'klin', [2, 4]], ['odpal', [5, 4]]], mapa: ['fmyycmmyc', 'cczmzymzy', 'myfmccfmm', 'fymcyfyzc', 'yzcycfzym', 'cfkkumkfz', 'kkkkhkkkk', 'kkkkkkkkk', 'zcfcfzcfm'] },
  klin2: { dosyp: 37, okno: [2, 2, 5, 5], rychle: true, stroj: { klin: 2 }, kroky: [['nastroj', 'klin', [2, 4]], ['tah', [2, 4], [3, 4]]], mapa: ['cmmcyzzyc', 'ccfmyzfcm', 'zyymcfcyc', 'yyfzyzzyc', 'czmzczmcf', 'kkkkkkkkk', 'kkkkkkkkk', 'fyyzfmycy', 'fmfcfczzy'] },
  hlavice: { dosyp: 505, okno: [1, 2, 7, 5], stroj: { tepla: 1, tyc: 1 }, prekazky: { retez: [[3, 4], [5, 4]] }, kroky: [['odpal', [4, 1]]], mapa: ['ymcymycmz', 'yzzcmmfym', 'ccfmcyfzz', 'zfczfymyf', 'yuyymcfhk', 'kkkkkkkkk', 'kkkkkkkkk', 'yczzmyfyy', 'mzfmyzcmy'] },
  kridla: { dosyp: 568, okno: [1, 2, 7, 5], stroj: { stribrna: 1, kridla: 0 }, prekazky: { retez: [[3, 4]] }, kroky: [['odpal', [4, 1], {cil: 43}]], mapa: ['mzcmcfcmm', 'mmffmcmfz', 'yfyzzfmzf', 'ffmmcfcyf', 'yqcyk#kkk', 'kkkkkkkkk', 'kkkkkkkkk', 'zymzmzyyy', 'fmyfmcyzz'] },
  sane: { dosyp: 860, okno: [1, 2, 7, 5], vyrobek: 'sane', stroj: { prach: 1 }, kroky: [['tah', [4, 1], [4, 2]]], mapa: ['myycmmycc', 'czmzymzym', 'yfmccfmmf', 'ymcyfyzcy', 'zbcycfzkk', 'kkkkkhhhk', 'kkkkkkkkk', 'ymcfmfzzc', 'fcfzcfmfc'] },
  drat: { dosyp: 560, okno: [2, 2, 5, 5], pruh: 'tahy', vyrobek: 'drat', kroky: [['tah', [3, 3], [3, 4]]], mapa: ['fzyzyzzyc', 'mzfcyccfy', 'cfmffmfyc', 'cycbvzymz', 'zmyyzcmzm', 'kkhhhhhkk', 'kkkkkkkkk', 'fzymmzyzc', 'ymzzfyycf'] },
};
