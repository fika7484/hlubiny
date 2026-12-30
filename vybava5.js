// Výbava páté oblasti, Zatopené sloje: ukázky ke kartám nákupů (nakupy5.mjs) a karty jejích výrobků. Co věci dělají, je v jadro.mjs, hadice má řádek v powerupy.mjs, výrobky ve stavba.mjs a náhradní kresba je v nahrady4.mjs.
export const KARTY_VYBAVY5 = {
  'vyrobek-plovak': { ikona: 'plovak', titul: 'PLOVÁK', jak: 'V misi ťukni na plovák vedle nářadí a pak dvakrát na power-up. Tah to nestojí.', co: 'Power-up si vymění místo s nejvyšším kamenem svého sloupce, pokud mu v cestě nestojí skála. Jde to i pod vodou.', ukazky: ['plovak'], popisky: ['POWER-UP VYPLAVE NAHORU'] },
  'vyrobek-pistalka': { ikona: 'pistalka', titul: 'CÍNOVÁ PÍŠŤALKA', jak: 'V misi ťukni dvakrát na píšťalku vedle nářadí. Tah to nestojí.', co: 'Všichni kanárci na desce vyletí najednou. Jde to jednou.', ukazky: ['pistalka'], popisky: ['KANÁRCI VYLETÍ NARÁZ'] },
};
export const OBRAZKY_VYBAVY5 = ['hadice', 'plovak', 'pistalka']; // zatím je kreslí nahrady4.mjs
export const UKAZKY_VYBAVY5 = {
  hadice1: { dosyp: 736, okno: [2, 2, 5, 5], rychle: true, kroky: [['nastroj', 'hadice', [5, 4]], ['odpal', [3, 3]]], mapa: ['fcmyfzzmm', 'ccffzcmyc', 'mfcfzfcyy', 'cffvfymzc', 'ccfczmyfy', 'kkkkkkkkk', 'kkkkkkkkk', 'mfmmfcmzy', 'cmffyzfmy'] },
  hadice2: { dosyp: 504, okno: [1, 2, 7, 5], rychle: true, stroj: { hadice: 2 }, kroky: [['nastroj', 'hadice', [5, 4]], ['odpal', [3, 4]]], mapa: ['fmcffmzym', 'zzyzycyyz', 'zfzzfczzy', 'myfmvmzyy', 'mmfmzfmcm', 'kkkkkkkkk', 'kkkkkkkkk', 'cfzmzymmf', 'fczfmzzzc'] },
  cerpadlo: { dosyp: 354, okno: [2, 2, 5, 6], rychle: true, voda: 4, stroj: { cerpadlo: 1, prach: 1 }, kroky: [['cerpej', [7, 4]], ['odpal', [5, 4]]], mapa: ['zyffyfcfc', 'mfyzmymff', 'mfzyzyycc', 'yzfmczfzz', 'ymmfzfmff', 'mcfybymyf', 'kkkhhhkkk', 'kkkkkkkkk', 'mcyfyycmf'] },
  podvozek4: { dosyp: 605, okno: [2, 1, 5, 7], rychle: true, stroj: { podvozek: 4, prach: 0 }, veci: [['lucerna', 4, 4, 1, 1]], kroky: [['nastroj', 'krumpac', [4, 3]]], mapa: ['zcffmfczf', 'mfzfbmmyc', 'fcycczymf', 'fyccbycmf', 'kkkk1fmzz', 'kkkkkkkkk', 'kkkkkkkkk', 'zzfcymfyf', 'zcmffmmzf'] },
  plovak: { dosyp: 245, okno: [2, 2, 5, 5], voda: 4, vyrobek: 'plovak', rychle: true, kroky: [['vyrobek', {i: [6, 4]}], ['odpal', [2, 4]]], mapa: ['mmzczmfmc', 'ycychzzcf', 'fmzfzmccf', 'czcymmyfz', 'cyyzfccmc', 'kkkmmfkkk', 'kkkcbykkk', 'kkkkkkkkk', 'cfymmzfcz'] },
  nepromokavy: { dosyp: 644, okno: [2, 2, 5, 6], voda: 5, stroj: { nepromokavy: 1 }, kroky: [['odpal', [5, 4]]], mapa: ['mzmzfmcff', 'yczcmczyf', 'yzccmczfz', 'fyzycmmcy', 'kkhhhhhkk', 'kkhhbhhkk', 'kkhhhhhkk', 'kkkhhhkkk', 'zfcfczcyz'] },
  lafeta3: { dosyp: 157, okno: [2, 2, 5, 5], rychle: true, stroj: { lafeta: 3, prach: 1 }, kroky: [['posun', [4, 3], [4, 4]], ['odpal', [4, 4]]], mapa: ['yczymmfzz', 'zczffcmcc', 'zzcmyzccm', 'ycczmzymz', 'yzmbzfmzm', 'kkkhhhkkk', 'kkkkkkkkk', 'ccfmzcmcm', 'zmyyzyycc'] },
  pistalka: { dosyp: 714, okno: [1, 2, 7, 5], vyrobek: 'pistalka', stroj: { kridla: 0 }, kroky: [['vyrobek', {}]], mapa: ['zzyymzmcf', 'fmmfyfczz', 'cmyfzczyf', 'fcqyqyqzc', 'fccfyfmzm', 'hhhhhhhhh', 'kkkkkkkkk', 'cycyzyyfm', 'myzymfzzf'] },
  brus3: { dosyp: 474, okno: [2, 2, 5, 5], stroj: { brus: 3 }, kroky: [['nastroj', 'brus', [4, 4]]], mapa: ['zmfyczfcm', 'yymfzzmym', 'ccmymfmmf', 'fcczcyfyy', 'fmfyzyczc', 'yykkkkkff', 'fmkkkkkyf', 'fzyfcmccy', 'zfmyzycmy'] },
};
