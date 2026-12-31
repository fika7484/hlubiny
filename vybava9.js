// Výbava deváté oblasti, Zlatá žíla: ukázky ke kartám nákupů (nakupy9.mjs založí Městečko, texty jsou v docs/navrh/texty-nakupy-9.md) a karty jejích výrobků. Co věci dělají, je v jadro.mjs, náhradní kresba v nahrady4.mjs.
export const KARTY_VYBAVY9 = {
  'vyrobek-panev': { ikona: 'ryzovaci-panev', titul: 'RÝŽOVACÍ PÁNEV', jak: 'Ťukni na pánev a pak dvakrát na řadu desky. Tah to nestojí a platí do konce mise.', co: 'Každý kus rudy, který vytěžíš ve vybrané řadě, se počítá jako dva. Jen do bedny, která chce jednu surovinu, se počítá jednou. Ruda z ostatních řad se počítá jako dřív.', ukazky: ['panev'], popisky: ['RUDA Z ŘADY SE POČÍTÁ DVAKRÁT'] },
};
export const OBRAZKY_VYBAVY9 = ['ryzovaci-panev']; // zatím je kreslí nahrady4.mjs
export const UKAZKY_VYBAVY9 = {
  zlaceni: { dosyp: 538, okno: [1, 1, 7, 6], nastavec: 'zlaceni', kroky: [['tah', [3, 3], [3, 4], {zlato: 2}]], mapa: ['mcfmzzffc', 'cyccfcyzf', 'fmmcffycy', 'fycvbymzz', 'zfmzfmmfy', 'hhhhhhhhh', 'kkkkkkkkk', 'mycmzfzcf', 'fmfcycmym'] },
  zatacka: { dosyp: 422, okno: [1, 1, 7, 7], nastavec: 'zatacka', stroj: { tyc: 1, vrtak: 2 }, kroky: [['tah', [2, 2], [2, 3], {cil: 41}]], mapa: ['fmmfymycm', 'zfzcffmfc', 'ycqumymyy', 'fcmmzyfym', 'kkkkkckkk', 'kkkkkkkkk', 'kkkkkkkkk', 'fmmcyffzc', 'ccymffzyy'] },
  vrtak3: { dosyp: 505, okno: [2, 2, 6, 5], stroj: { vrtak: 3, tyc: 1 }, kroky: [['odpal', [4, 2]]], mapa: ['zzyczmmzm', 'mfzzyccyz', 'czyfymzzc', 'ycmzfmkkf', 'fzucmckcy', 'fcfzcmkkm', 'kkkkkkkkk', 'ymczzfcmc', 'ymczfycmy'] },
  blesk3: { dosyp: 439, okno: [0, 1, 9, 8], stroj: { blesk: 3 }, tvrda: [[0, 5, 3], [8, 5, 3], [2, 7, 3], [6, 7, 3], [4, 6, 3]], kroky: [['odpal', [2, 4]]], mapa: ['yyccmyccm', 'zmzcmcyff', 'czyylyfzm', 'fycmzcfcy', 'mcyfcmzzf', 'hhhhhhhhh', 'hhhhhhhhh', 'hhhhhhhhh', 'mfmfccmym'] },
  panev: { dosyp: 253, okno: [1, 2, 7, 5], pruh: 'ruda', vyrobek: 'panev', stroj: { tyc: 1, vrtak: 2 }, kroky: [['vyrobek', {rada: 5}], ['odpal', [5, 1]]], mapa: ['myyfmfzfz', 'cfcycymmc', 'ccfzyyfyf', 'zzyfcmyyf', 'fmymmyycc', 'fumHHHkkk', 'kkkkkkkkk', 'yzczfyyfm', 'cyzyzzycm'] },
  dynamit4: { dosyp: 610, okno: [1, 2, 7, 6], stroj: { dilna: 4 }, kroky: [['nastroj', 'dynamit', [5, 4]]], mapa: ['ycczffcmc', 'zmzycmmcy', 'czcymccym', 'zccfzmzfc', 'kkkkkkkkk', 'kkkkkkkkk', 'kkkkkkkkk', 'czmzyyzfy', 'fmfmcyyyf'] },
  pruzina: { dosyp: 600, okno: [1, 1, 7, 7], stroj: { pruzina: 1, prach: 1 }, kroky: [['tah', [3, 3], [3, 4]]], mapa: ['zymmffyff', 'zzcmyyfmy', 'mfzfcymzy', 'fmcvucfzc', 'cmccffcmy', 'hhhhhhhhh', 'hhhhhhhhh', 'kkkkkkkkk', 'mczzfymcz'] },
  krumpac5: { dosyp: 873, okno: [2, 2, 5, 5], rychle: true, stroj: { krumpac: 5, tyc: 1 }, kroky: [['nastroj', 'krumpac', [3, 4]], ['odpal', [3, 4]]], mapa: ['cycfyzyym', 'zmfymffyf', 'zfcymzzcy', 'ffzfvfcmc', 'fyymmzyzy', 'kkkkkkkkk', 'kkkkkkkkk', 'czffmmczm', 'zffmzmfmm'] },
};
