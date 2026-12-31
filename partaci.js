// Tabulka parťáků do mise: kdo to je, čí kameny ho nabíjejí a co má hráč po ťuknutí na portrét udělat. Co na desce opravdu udělá, je v jadro.mjs (UCINKY_PARTAKU). Nový parťák = řádek tady, účinek tam a nákup v tabulce nákupů.
//   barva: číslo barvy kamene · cil: na co se používá (kamen, skala, vec) · vyberBarvu: po poli se vybírá ještě barva · nejde: proč teď nemá co dělat
export const PLNY_PARTAK = 12, POMOCI_ZA_MISI = 2; // kolik kamenů své barvy musí hráč spojit a kolikrát za misi pomůže (převzato z docs/navrh/mestecko.md, neměřené)
export const PARTACI = {
  bara: { jm: 'Bára', koho: 'Báru', role: 'střelmistrová', barva: 4, obr: 'partak-bara', cil: 'kamen', popis: 'Z vybraného kamene udělá nálož.', rada: 'Ťukni na kámen, ze kterého má Bára udělat nálož.', nejde: 'Tady to nejde. Vyber volný kámen, který nemá vedle sebe power-up.' },
  matous: { jm: 'Matouš', koho: 'Matouše', role: 'kovář', barva: 2, obr: 'partak-matous', cil: 'skala', popis: 'Udeří do skály a do čtyř skal kolem ní.', rada: 'Ťukni na skálu, do které má Matouš udeřit.', nejde: 'Matouš tluče jen do skály. Na brouka v jantaru ani na propadliště nesahá.' },
  ema: { jm: 'Ema', koho: 'Emu', role: 'geoložka', barva: 3, obr: 'partak-ema', cil: 'kamen', vyberBarvu: true, popis: 'Přebarví šest kamenů jedné barvy, jak chceš.', rada: 'Ťukni na kámen a dole vyber, jakou barvu má dostat.', nejde: 'Ema umí přebarvit jen volný barevný kámen.' },
  jonas: { jm: 'Jonáš', koho: 'Jonáše', role: 'lanař', barva: 0, obr: 'partak-jonas', cil: 'powerup', dvaCile: true, popis: 'Přitáhne power-up po laně k druhému.', rada: 'Ťukni na power-up, který má Jonáš přitáhnout.', nejde: 'Jonáš přitáhne jen power-up, a to jednou za misi. Druhý musí mít vedle sebe volný kámen.' }, // dvaCile: vybírá se nejdřív co, potom k čemu
  hedvika: { jm: 'Hedvika', koho: 'Hedviku', role: 'strojnice', barva: 0, obr: 'partak-hedvika', cil: 'powerup', vyberDruh: true, popis: 'Přestaví power-up na jiný druh.', rada: 'Ťukni na power-up a dole vyber, co z něj má být.', nejde: 'Hedvika umí přestavět jen power-up, který leží na desce.' }, // vyberDruh: po poli se vybírá nový druh

 // naKamen: druhé ťuknutí je kámen, na jehož místo power-up přijde
  feda: { jm: 'Féďa', koho: 'Féďu', role: 'krtek', barva: 1, obr: 'partak-feda', cil: 'vec', popis: 'Prokope se k věci. Dá ránu třem skálám na cestě.', rada: 'Ťukni na věc nebo kostru, ke které se má Féďa prokopat.', nejde: 'K tomuhle Féďa cestu nemá. Vyber věc nebo kostru, která ještě vězí ve skále.' },
};
