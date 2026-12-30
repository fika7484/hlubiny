// Výbava čtvrté oblasti, Uhelné sloje: ukázky ke kartám nákupů (nakupy4.mjs) a karty jejích výrobků. Co věci dělají, je v jadro.mjs, světlice má řádek v powerupy.mjs, výrobky ve stavba.mjs a náhradní kresba je v nahrady4.mjs.
export const KARTY_VYBAVY4 = {
  'vyrobek-karbidka': { ikona: 'karbidka', titul: 'KARBIDKA', jak: 'Vezmi si ji na kartě mise před začátkem. Pracuje sama.', co: 'Ve zhaslé chodbě hned uvidíš celou desku. Dílky na lampách nerozsvítí.', ukazky: ['karbidka'], popisky: ['TMA JE PRYČ'] },
  'vyrobek-termoska': { ikona: 'termoska', titul: 'TERMOSKA', jak: 'V misi ťukni dvakrát na termosku vedle nářadí. Tah to nestojí.', co: 'Kameny se zamíchají. Power-upy a kameny na řetězech zůstanou na místě. Jde to jednou.', ukazky: ['termoska'], popisky: ['KAMENY SE ZAMÍCHAJÍ'] },
};
export const OBRAZKY_VYBAVY4 = ['svetlice', 'karbidka', 'termoska']; // zatím je kreslí nahrady4.mjs
export const UKAZKY_VYBAVY4 = {
  svetlice1: { dosyp: 882, okno: [1, 2, 7, 5], rychle: true, kroky: [['nastroj', 'svetlice', [5, 6]], ['odpal', [3, 2]]], mapa: ['zzmmzyfzc', 'fzczyffzf', 'zmfmzzyfc', 'cmqyyfmff', 'zfcfmymzz', 'kkzmcfkkk', 'khhkhkkhk', 'cffzyfzcz', 'cyzmmyczc'] },
  svetlice2: { dosyp: 591, okno: [1, 2, 7, 5], stroj: { blesk: 2, svetlice: 2 }, rychle: true, kroky: [['nastroj', 'svetlice', [5, 6]], ['odpal', [3, 2]]], mapa: ['cmmcfzmyc', 'fyzymycym', 'cyfymymcf', 'zzlczmzff', 'mccyfyyfy', 'kkkhzkkkk', 'kkhkhkkkk', 'fcyzmymzc', 'mycycffcf'] },
  krumpac4: { dosyp: 672, okno: [2, 2, 5, 5], stroj: { krumpac: 4 }, kroky: [['nastroj', 'krumpac', [4, 4]]], mapa: ['yymzmcffm', 'mfyfczzcm', 'yfzczyffc', 'yyzKKhcfc', 'cfyhKkfmz', 'mchkKKhyc', 'yzkkhkkyy', 'fmmyzymfz', 'zffcyfmym'] },
  korunka3: { dosyp: 157, okno: [2, 2, 5, 5], stroj: { korunka: 3 }, kroky: [['nastroj', 'korunka', [4, 4], {barva: 4}]], mapa: ['cyfmcfcfm', 'zfyfcczzm', 'fmyfmzyfy', 'fyfzmzfyz', 'mzcchkcfc', 'myhhkhhyy', 'yykkkkkfz', 'zffyfzffm', 'cfcyffzfz'] },
  blesk2: { dosyp: 272, okno: [2, 2, 5, 5], stroj: { blesk: 2 }, kroky: [['odpal', [3, 4]]], mapa: ['fzcmmcfzm', 'cfyzczcfy', 'yfmzzcmfm', 'mzzmlmymz', 'yffycyczm', 'mfkkhkkzc', 'cchkhhhyc', 'mffmzmycm', 'yymcfzzcf'] },
  karbidka: { dosyp: 157, okno: [2, 2, 5, 5], vyrobek: 'karbidka', zacatek: true, tma: [[2, 5], [3, 5], [5, 5], [6, 5], [3, 4], [5, 4], [4, 6], [3, 6], [5, 6]], kroky: [['odpal', [5, 4]]], mapa: ['cyfmcfcfm', 'zfyfcczzm', 'fmyfmzyfy', 'fyfzmzfyz', 'mzkKhVkfc', 'myhhuKhyy', 'yykhKhkfz', 'zffyfzffm', 'cfcyffzfz'] },
  termoska: { dosyp: 689, okno: [2, 2, 5, 5], vyrobek: 'termoska', prekazky: { retez: [[3, 3]] }, rychle: true, kroky: [['vyrobek', {}], ['odpal', [4, 4]]], mapa: ['cczcmmccf', 'mzcycfyzy', 'ymzmfymff', 'yfzfcymzz', 'cyffbzffc', 'mchhhhhfy', 'ymkkkkkmz', 'yzyczffmm', 'czmzffmzm'] },
  svetlomety1: { dosyp: 704, okno: [2, 0, 5, 5], stroj: { svetlomety: 1, vez: 2 }, kroky: [['tah', [0, 6], [1, 6]]], mapa: ['mcfzcfzzm', 'ycyczffzz', 'fyzmfmcyz', 'czczycfmm', 'ccmcfczyc', 'fmcyfzmcy', 'ycfmcfcmf', 'zyycyfyym', 'fmczzcfzm'] },
  bomba3: { dosyp: 520, okno: [1, 2, 7, 5], stroj: { bomba: 3, kridla: 0 }, rychle: true, kroky: [['nastroj', 'bomba', [3, 2]], ['odpal', [3, 2], {cil: 50}]], mapa: ['yyfmffmyy', 'fzczzfyzy', 'mfmzmyzcf', 'fmqyfccfy', 'zmfzfcfym', 'kkckkhkkk', 'kkhkkkkkk', 'kkkkkkkkk', 'fmyccyymm'] },
};
