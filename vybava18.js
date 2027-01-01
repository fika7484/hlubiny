
// Která ukázka patří ke kterému nákupu: vrtak5 → vrtak5 · sonar5 → sonar5 · nastavec-ozvena → ozvena · protizavazi → protizavazi · feda2 → podkop · podkova3 → podkova3 · meteorit-vyrobek → kapesniMeteorit. dynamit5 → dynamit5. Hvězdárna má na kartě obrázek domu.
export const KARTY_VYBAVY18 = {
  'vyrobek-kapesni-meteorit': { ikona: 'kapesni-meteorit', titul: 'KAPESNÍ METEORIT', jak: 'V misi ťukni na meteorit a pak dvakrát na pole desky. Tah to nestojí.', co: 'Za dva tahy zasáhne vybrané pole a až dvě pole pod ním. Každé skále dá dvě rány. Kameny nechá být.', ukazky: ['kapesniMeteorit'], popisky: ['DOPADNE ZA DVA TAHY'] },
};
export const OBRAZKY_VYBAVY18 = ['kapesni-meteorit']; 
export const UKAZKY_VYBAVY18 = {
  dynamit5: { dosyp: 610, okno: [1, 2, 7, 6], stroj: { dilna: 5 }, tvrda: [[4, 4, 3], [4, 6, 3], [1, 5, 3], [2, 5, 3], [3, 5, 3], [4, 5, 3], [5, 5, 3], [6, 5, 3], [7, 5, 3]], kroky: [['nastroj', 'dynamit', [5, 4]]], mapa: ['ycczffcmc', 'zmzycmmcy', 'czcymccym', 'zccfzmzfc', 'kkkkkkkkk', 'kkkkkkkkk', 'kkkkkkkkk', 'czmzyyzfy', 'fmfmcyyyf'] },
  vrtak5: { dosyp: 465, okno: [1, 1, 7, 5], rychle: true, stroj: { vrtak: 5, tyc: 1 }, tvrda: [[4, 3, 4], [4, 2, 4]], kroky: [['odpal', [4, 1], { zatacka: { pole: 40, kam: 31 } }]], mapa: ['zmfyfzyzc', 'mkkkkkkkm', 'kkkkkkkkk', 'kkkkkkkkk', 'fufmzzccf', 'kkkkkkkkk', 'kkkkkkkkk', 'kkkkkkkkk', 'ycyyzymcz'] },
  sonar5: { dosyp: 751, okno: [1, 1, 7, 6], stroj: { sonar: 5 }, tvrda: [[2, 5, 4], [3, 5, 4], [4, 5, 4], [5, 5, 4], [6, 5, 4]], kroky: [['odpal', [4, 4], { barva: 0 }]], mapa: ['cymyzfyff', 'zzffmzzfz', 'czmzyfzyy', 'cffcmmccz', 'mmczsycym', 'kkkkkkkkk', 'kkkkkkkkk', 'kkkkkkkkk', 'ffzcfymmc'] },
  protizavazi: { dosyp: 287, okno: [1, 2, 7, 6], rychle: true, stroj: { protizavazi: 1, podvozek: 1 }, veci: [['lucerna', 2, 5], ['hodiny', 6, 5]], tvrda: [[2, 6, 4], [6, 6, 4]], kroky: [['tah', [4, 5], [5, 5]]], mapa: ['myccfcmcz', 'fzczzfzzc', 'yyzyccmfc', 'ycmmyfcmz', 'cchzzyhyf', 'cf1ffz2my', 'kkkkkkkkk', 'kkkkkkkkk', 'mzzmmyfzf'] },
  podkop: { dosyp: 687, okno: [2, 2, 5, 6], rychle: true, partak: 'feda', stroj: { feda: 2, podvozek: 1 }, veci: [['lucerna', 4, 5]], tvrda: [[4, 6, 4]], kroky: [['partak', [5, 4], { podkop: true }], ['tah', [2, 3], [3, 3]]], mapa: ['zcfzzmyfy', 'zyzzyyczc', 'fmfmcymzf', 'ycycffymy', 'fcmmhzmfc', 'cyym1zcfy', 'kkkkkkkkk', 'kkkkkkkkk', 'fyfmzfczz'] },
  podkova3: { dosyp: 607, okno: [2, 2, 5, 6], rychle: true, stroj: { podkova: 3, prach: 1 }, kroky: [['nastroj', 'podkova', [6, 4]], ['odpal', [4, 4]]], mapa: ['cfmmczffz', 'zfyzyffcz', 'mmfccmzcm', 'mymfccmzf', 'fcyymmcyy', 'kkkkkkkkk', 'kkkkNkkkk', 'kkkkkkkkk', 'mzmyyzczf'] },
  kapesniMeteorit: { dosyp: 69, okno: [1, 2, 7, 6], rychle: true, vyrobek: 'kapesni-meteorit', kroky: [['vyrobek', { i: [5, 4] }], ['tah', [2, 1], [3, 1]], ['tah', [2, 4], [3, 4]]], mapa: ['fmymmzffc', 'ycfcyfcmf', 'fyymfmfyy', 'fmyyzffzz', 'yyfcycycz', 'kkkkkkkkk', 'kkkkkkkkk', 'kkkkkkkkk', 'fcmyyzfyy'] },
};
