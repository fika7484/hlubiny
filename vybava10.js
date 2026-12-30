// Výbava desáté oblasti, Zkamenělý les: ukázky ke kartám nákupů i parťáků (nakupy10.mjs založí Městečko, texty jsou v docs/navrh/texty-nakupy-10.md) a karty jejích výrobků. Co věci dělají, je v jadro.mjs, náhradní kresba v nahrady4.mjs.
export const KARTY_VYBAVY10 = {
  'vyrobek-kapka': { ikona: 'jantarova-kapka', titul: 'JANTAROVÁ KAPKA', jak: 'Vezmi si ji na kartě mise před začátkem. Pracuje sama.', co: 'Když ti na konci vyhrané mise zůstane na desce power-up, kapka ho schová a příští misi s ním začneš. Schová jen jeden, ten nejsilnější.', ukazky: ['kapka'], popisky: ['POWER-UP Z MINULÉ MISE'] },
};
export const OBRAZKY_VYBAVY10 = ['jantarova-kapka', 'partak-bara', 'partak-matous', 'partak-ema', 'partak-feda']; // zatím je kreslí nahrady4.mjs
export const UKAZKY_VYBAVY10 = {
  tesarna4: { dosyp: 67, okno: [2, 1, 5, 6], rychle: true, stroj: { tesarna: 4 }, veci: [['lucerna', 4, 4, 1, 1]], kroky: [['nastroj', 'tram', [4, 4]], ['tah', [3, 6], [4, 6]], ['posunTram', null, 1], ['uvolni', [4, 5]]], mapa: ['mzyfmfzcz', 'zcyczzcyy', 'yycffyfmm', 'czfcymmzy', 'zfzy1hzmm', 'ymyfcyccy', 'kkkkkkkkk', 'kkkkkkkkk', 'mmcfzyzyf'] },
  feda: { dosyp: 21, okno: [2, 3, 5, 5], partak: 'feda', veci: [['lucerna', 4, 7, 1, 1]], kroky: [['partak', [7, 4]]], mapa: ['ffzyzyzzy', 'cmzfcyccf', 'ycfmffmfy', 'ccyczymzz', 'hhhhhhhhh', 'hhhhhhhhh', 'hhhhhhhhh', 'hhhh1hhhh', 'hhhhhhhhh'] },
  bara: { dosyp: 844, okno: [2, 2, 5, 5], rychle: true, partak: 'bara', stroj: { prach: 1 }, kroky: [['partak', [4, 4]], ['odpal', [4, 4]]], mapa: ['zycmzfcyc', 'cfycfmffm', 'fyccyczym', 'zzmyyzcmz', 'mfzymmzyz', 'hhhhhhhhh', 'kkkkkkkkk', 'cymzzfyyc', 'ffyfmzzfy'] },
  matous: { dosyp: 263, okno: [2, 3, 5, 5], partak: 'matous', kroky: [['partak', [5, 4]]], mapa: ['yffcyfyfz', 'yzmzccyff', 'zzcmzmzcm', 'cfyfmyzyz', 'kkkhhhkkk', 'kkkhhhkkk', 'kkkkhkkkk', 'ymczmfzmf', 'fmyzfmfyc'] },
  ema: { dosyp: 88, okno: [2, 2, 5, 5], partak: 'ema', kroky: [['partak', [4, 4], {barva: 1}]], mapa: ['fyzffyczc', 'cyffyffzf', 'czycfzmym', 'mfmymfczm', 'ffczycycf', 'cycymyzfz', 'yzfmmcycz', 'cffyzymfm', 'fzymcczyf'] },
  kanarek3: { dosyp: 6, okno: [2, 2, 5, 5], pruh: 'ruda', stroj: { kanarek: 3, kridla: 0 }, tvrda: [[4, 5, 5]], kroky: [['odpal', [3, 2], {cil: 49}]], mapa: ['yfcymzmzf', 'mzmfzccfz', 'zfmzccfzz', 'fyqmzmfmy', 'zcmcfccyf', 'kkkkHkkkk', 'kkkkkkkkk', 'myzfyzmmy', 'fycfmfzym'] },
  kapka: { dosyp: 254, okno: [2, 0, 5, 5], kapka: { t: 'naloz', c: 4 }, stroj: { prach: 1 }, kroky: [['odpal', [0, 4]]], mapa: ['fyyfyfccz', 'ycymmcymc', 'mzccfymyz', 'kkkkkkkkk', 'zzyzfccyf', 'mccymmzyz', 'cmzmczfzy', 'ffzyymcmz', 'myycycffz'] },
  pily: { dosyp: 649, okno: [1, 2, 7, 5], stroj: { pily: 1, tyc: 1 }, kroky: [['odpal', [4, 2]]], mapa: ['ycyfyycyz', 'zzcyzffyf', 'zmfymfycc', 'ffzhhhhhm', 'zcucyfzcm', 'mczhhhhhf', 'kkkkkkkkk', 'fyzcffzff', 'yyccyymyf'] },
  pousteni: { dosyp: 189, okno: [1, 2, 7, 5], nastavec: 'pousteni', stroj: { prach: 1, vrtak: 2 }, kroky: [['tah', [4, 1], [4, 2]]], mapa: ['fczffzmyz', 'cmfcmczyy', 'fymmczcmy', 'mmcchhhhk', 'fbuchhhhk', 'fmcyhhhhk', 'kkkkkkkkk', 'mfzyffyzy', 'yccycfycy'] },
};
