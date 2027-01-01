// Zóny, které se teprve vyrábějí. Hráč z nich nic neuvidí: do tabulky oblastí a surovin je přidá jen proměnná HLUBINY_ZONY=1, kterou nastavují měřicí nástroje a testy.
// Hotová zóna se přestěhuje do oblasti.mjs a suroviny.mjs a odsud zmizí. Vzhled, hudbu a texty zatím půjčuje třetí zóna, vlastní je doplní jejich továrny.
import { HUDBA_ZON } from './hudbazon.js'; import { MESTECKO4, OBRAZKY_MESTA4 } from './mestecko4.js'; import { MESTECKO5, OBRAZKY_MESTA5 } from './mestecko5.js'; import { MESTECKO6, OBRAZKY_MESTA6 } from './mestecko6.js';
import { MESTECKO7, OBRAZKY_MESTA7 } from './mestecko7.js'; import { MESTECKO8, OBRAZKY_MESTA8 } from './mestecko8.js'; import { MESTECKO9, OBRAZKY_MESTA9 } from './mestecko9.js'; import { MESTECKO10, OBRAZKY_MESTA10 } from './mestecko10.js';
import { UHLI1 } from './mise4.js'; import { UHLI2 } from './mise4b.js'; import { UHLI3 } from './mise4c.js'; import { UHLI4 } from './mise4d.js';
import { VODA1 } from './mise5.js'; import { VODA2 } from './mise5b.js'; import { VODA3 } from './mise5c.js'; import { VODA4 } from './mise5d.js';
import { LED1 } from './mise6.js'; import { LED2 } from './mise6b.js'; import { LED3 } from './mise6c.js'; import { LED4 } from './mise6d.js';
import { TAJNE4 } from './tajne4.js'; import { TAJNE5 } from './tajne5.js'; import { TAJNE6 } from './tajne6.js'; import { TAJNE7 } from './tajne7.js'; import { TAJNE8 } from './tajne8.js'; import { TAJNE9 } from './tajne9.js'; import { TAJNE10 } from './tajne10.js'; import { TAJNE11 } from './tajne11.js'; import { TAJNE12 } from './tajne12.js'; import { TAJNE13 } from './tajne13.js'; import { TAJNE14 } from './tajne14.js'; import { TAJNE15 } from './tajne15.js'; import { TAJNE16 } from './tajne16.js'; import { TAJNE17 } from './tajne17.js'; import { TAJNE18 } from './tajne18.js'; import { MESTECKO16, OBRAZKY_MESTA16 } from './mestecko16.js'; import { MESTECKO17, OBRAZKY_MESTA17 } from './mestecko17.js';
import { NAKUPY4, ZAKAZKY4 } from './nakupy4.js'; import { NAKUPY5, ZAKAZKY5 } from './nakupy5.js'; import { NAKUPY6, ZAKAZKY6 } from './nakupy6.js';
import { NAKUPY7, ZAKAZKY7 } from './nakupy7.js'; import { PLYN1 } from './mise7.js'; import { PLYN2 } from './mise7b.js'; import { PLYN3 } from './mise7c.js'; import { PLYN4 } from './mise7d.js';
import { NAKUPY8, ZAKAZKY8 } from './nakupy8.js'; import { HOUBY1 } from './mise8.js'; import { HOUBY2 } from './mise8b.js'; import { HOUBY3 } from './mise8c.js'; import { HOUBY4 } from './mise8d.js';
import { NAKUPY9, ZAKAZKY9 } from './nakupy9.js'; import { ZLATO1 } from './mise9.js'; import { ZLATO2 } from './mise9b.js'; import { ZLATO3 } from './mise9c.js'; import { ZLATO4 } from './mise9d.js';
import { NAKUPY10, ZAKAZKY10 } from './nakupy10.js'; import { JANTAR1 } from './mise10.js'; import { JANTAR2 } from './mise10b.js'; import { JANTAR3 } from './mise10c.js'; import { JANTAR4 } from './mise10d.js';
import { NAKUPY11, ZAKAZKY11 } from './nakupy11.js'; import { MESTECKO11, OBRAZKY_MESTA11 } from './mestecko11.js'; import { TITAN1 } from './mise11.js'; import { TITAN2 } from './mise11b.js'; import { TITAN3 } from './mise11c.js'; import { TITAN4 } from './mise11d.js';
import { NAKUPY13, ZAKAZKY13 } from './nakupy13.js'; import { MESTECKO13, OBRAZKY_MESTA13 } from './mestecko13.js'; import { RUBIN1 } from './mise13.js'; import { RUBIN2 } from './mise13b.js'; import { RUBIN3 } from './mise13c.js'; import { RUBIN4 } from './mise13d.js';
import { WOLFRAM1 } from './mise15.js'; import { WOLFRAM2 } from './mise15b.js'; import { WOLFRAM3 } from './mise15c.js'; import { WOLFRAM4 } from './mise15d.js';
import { MAGNET1 } from './mise14.js'; import { MAGNET2 } from './mise14b.js'; import { MAGNET3 } from './mise14c.js'; import { MAGNET4 } from './mise14d.js';
import { NAKUPY14, ZAKAZKY14 } from './nakupy14.js'; import { MESTECKO14, OBRAZKY_MESTA14 } from './mestecko14.js'; import { NAKUPY15, ZAKAZKY15 } from './nakupy15.js'; import { MESTECKO15, OBRAZKY_MESTA15 } from './mestecko15.js';
import { SKLO1 } from './mise16.js'; import { SKLO2 } from './mise16b.js'; import { SKLO3 } from './mise16c.js'; import { SKLO4 } from './mise16d.js';
import { SAFIR1 } from './mise17.js'; import { SAFIR2 } from './mise17b.js'; import { SAFIR3 } from './mise17c.js'; import { SAFIR4 } from './mise17d.js';
import { KRATER1 as IRIDIUM1 } from './mise18.js'; import { KRATER2 as IRIDIUM2 } from './mise18b.js'; import { IRIDIUM3 } from './mise18c.js'; import { IRIDIUM4 } from './mise18d.js'; import { NAKUPY18, ZAKAZKY18 } from './nakupy18.js'; import { MESTECKO18, OBRAZKY_MESTA18 } from './mestecko18.js';
import { NAKUPY16, ZAKAZKY16 } from './nakupy16.js'; import { NAKUPY17, ZAKAZKY17 } from './nakupy17.js';
import { NAKUPY12, ZAKAZKY12 } from './nakupy12.js'; import { MESTECKO12, OBRAZKY_MESTA12 } from './mestecko12.js'; import { PLATINA1 } from './mise12.js'; import { PLATINA2 } from './mise12b.js'; import { PLATINA3 } from './mise12c.js'; import { PLATINA4 } from './mise12d.js';
export const SE_ZONAMI = !!globalThis.process?.env?.HLUBINY_ZONY;
// Poslední zóna zapnutá pro hráče. Zapíná se jen celá zóna a odspodu, bez mezery; vypnout ji jde snížením čísla.
export const ZAPNUTO_DO = +(globalThis.process?.env?.HLUBINY_DO ?? 18), jeZapnuta = (z) => SE_ZONAMI || z.cislo <= ZAPNUTO_DO;
const cislo = (id) => parseInt(id) + (/A$/.test(id) ? .5 : 0), sloz = (...d) => { const vse = d.flat(); return vse.filter((m) => !m.stola || vse.some((x) => `${x.id}A` === m.id)).sort((a, b) => cislo(a.id) - cislo(b.id)); }; // štola čeká na svou hlavní misi
export const MISE4 = sloz(UHLI1, UHLI2, UHLI3, UHLI4), MISE5 = sloz(VODA1, VODA2, VODA3, VODA4), MISE6 = sloz(LED1, LED2, LED3, LED4), MISE7 = sloz(PLYN1, PLYN2, PLYN3, PLYN4), MISE8 = sloz(HOUBY1, HOUBY2, HOUBY3, HOUBY4), MISE9 = sloz(ZLATO1, ZLATO2, ZLATO3, ZLATO4), MISE10 = sloz(JANTAR1, JANTAR2, JANTAR3, JANTAR4), MISE11 = sloz(TITAN1, TITAN2, TITAN3, TITAN4), MISE12 = sloz(PLATINA1, PLATINA2, PLATINA3, PLATINA4), MISE13 = sloz(RUBIN1, RUBIN2, RUBIN3, RUBIN4), MISE14 = sloz(MAGNET1, MAGNET2, MAGNET3, MAGNET4), MISE15 = sloz(WOLFRAM1, WOLFRAM2, WOLFRAM3, WOLFRAM4), MISE16 = sloz(SKLO1, SKLO2, SKLO3, SKLO4), MISE17 = sloz(SAFIR1, SAFIR2, SAFIR3, SAFIR4), MISE18 = sloz(IRIDIUM1, IRIDIUM2, IRIDIUM3, IRIDIUM4); // na pravidla vláčku čeká dvacet misí zóny 12 a 387, 406 a 467
export const ZONY_NAVIC = [
  { cislo: 4, jmeno: 'Uhelná sloj', mise: MISE4, mestecko: MESTECKO4, obrazkyMesta: OBRAZKY_MESTA4, lampy: { kolik: 10, kov: 'uhli' }, nakupy: NAKUPY4, zakazky: ZAKAZKY4, tajne: TAJNE4, vynos: { uhli: 8, zelezo: 4 }, nabijeni: 6 },
  { cislo: 5, jmeno: 'Zatopené sloje', mise: MISE5, mestecko: MESTECKO5, obrazkyMesta: OBRAZKY_MESTA5, nakupy: NAKUPY5, zakazky: ZAKAZKY5, tajne: TAJNE5, vynos: { cin: 8, med: 4 }, nabijeni: 6 },
  { cislo: 6, jmeno: 'Ledová stříbrnice', mise: MISE6, mestecko: MESTECKO6, obrazkyMesta: OBRAZKY_MESTA6, nakupy: NAKUPY6, zakazky: ZAKAZKY6, tajne: TAJNE6, vynos: { stribro: 8, krystal: 4 }, nabijeni: 6 },
  { cislo: 7, jmeno: 'Plynové kapsy', mise: MISE7, mestecko: MESTECKO7, obrazkyMesta: OBRAZKY_MESTA7, nakupy: NAKUPY7, zakazky: ZAKAZKY7, tajne: TAJNE7, vynos: { sira: 8, uhli: 4 }, nabijeni: 6 },
  { cislo: 8, jmeno: 'Houbová jeskyně', mise: MISE8, mestecko: MESTECKO8, obrazkyMesta: OBRAZKY_MESTA8, nakupy: NAKUPY8, zakazky: ZAKAZKY8, tajne: TAJNE8, vynos: { kobalt: 8, cin: 4 }, nabijeni: 6 },
  { cislo: 9, jmeno: 'Zlatá žíla', mise: MISE9, mestecko: MESTECKO9, obrazkyMesta: OBRAZKY_MESTA9, nakupy: NAKUPY9, zakazky: ZAKAZKY9, tajne: TAJNE9, vynos: { zlato: 8, stribro: 4 }, nabijeni: 6 },
  { cislo: 10, jmeno: 'Zkamenělý les', mise: MISE10, mestecko: MESTECKO10, obrazkyMesta: OBRAZKY_MESTA10, nakupy: NAKUPY10, zakazky: ZAKAZKY10, tajne: TAJNE10, vynos: { jantar: 8, med: 4 }, nabijeni: 6 },
  { cislo: 11, jmeno: 'Žulové žebro', mise: MISE11, mestecko: MESTECKO11, obrazkyMesta: OBRAZKY_MESTA11, lampy: { kolik: 10, kov: 'titan' }, nakupy: NAKUPY11, zakazky: ZAKAZKY11, tajne: TAJNE11, vynos: { titan: 8, zelezo: 4 }, nabijeni: 6 },
  { cislo: 12, jmeno: 'Důlní dráha', mise: MISE12, mestecko: MESTECKO12, obrazkyMesta: OBRAZKY_MESTA12, nakupy: NAKUPY12, zakazky: ZAKAZKY12, tajne: TAJNE12, vynos: { platina: 8, uhli: 4 }, nabijeni: 6 },
  { cislo: 13, jmeno: 'Rubínová výheň', mise: MISE13, mestecko: MESTECKO13, obrazkyMesta: OBRAZKY_MESTA13, nakupy: NAKUPY13, zakazky: ZAKAZKY13, tajne: TAJNE13, vynos: { rubin: 8, zlato: 4 }, nabijeni: 6 },
  { cislo: 14, jmeno: 'Magnetová dutina', mise: MISE14, mestecko: MESTECKO14, obrazkyMesta: OBRAZKY_MESTA14, nakupy: NAKUPY14, zakazky: ZAKAZKY14, tajne: TAJNE14, vynos: { magnetit: 8, kobalt: 4 }, nabijeni: 6 },
  { cislo: 15, jmeno: 'Pece obrů', mise: MISE15, mestecko: MESTECKO15, obrazkyMesta: OBRAZKY_MESTA15, nakupy: NAKUPY15, zakazky: ZAKAZKY15, tajne: TAJNE15, vynos: { wolfram: 8, uhli: 4 }, nabijeni: 6 },
  { cislo: 16, jmeno: 'Sopečné sklo', mise: MISE16, mestecko: MESTECKO16, obrazkyMesta: OBRAZKY_MESTA16, nakupy: NAKUPY16, zakazky: ZAKAZKY16, tajne: TAJNE16, vynos: { obsidian: 8, sira: 4 }, nabijeni: 6 },
  { cislo: 17, jmeno: 'Podzemní moře', mise: MISE17, mestecko: MESTECKO17, obrazkyMesta: OBRAZKY_MESTA17, nakupy: NAKUPY17, zakazky: ZAKAZKY17, tajne: TAJNE17, vynos: { safir: 8, cin: 4 }, nabijeni: 6 },
  { cislo: 18, jmeno: 'Kráter', mise: MISE18, mestecko: MESTECKO18, obrazkyMesta: OBRAZKY_MESTA18, nakupy: NAKUPY18, zakazky: ZAKAZKY18, tajne: TAJNE18, vynos: { iridium: 8, titan: 4 }, nabijeni: 6 },
];
for (const z of ZONY_NAVIC) Object.assign(z, HUDBA_ZON[z.cislo] ?? {}); // vlastní hudba a zvuky. Při stěhování zóny do oblasti.mjs stačí do jejího řádku napsat ...HUDBA_ZON[číslo]
// Písmena v mapě jim dává pole rudy v misi: rudy: ['uhli', 'zelezo'] znamená H a K uhlí, e a E železo.
export const SUROVINY_NAVIC = {
  uhli: { jm: 'Uhlí', koho: 'uhlí', co: 'uhlí', rozbita: 'uhlí rozbité', sklad: 'uhli', znaky: '', obr: 'uhli', ruda: { tvaru: 5 } },
  cin: { jm: 'Cín', koho: 'cínu', co: 'cín', rozbita: 'cín rozbitý', sklad: 'cin', znaky: '', obr: 'cin', ruda: { tvaru: 5 } },
  stribro: { jm: 'Stříbro', koho: 'stříbra', co: 'stříbro', rozbita: 'stříbro rozbité', sklad: 'stribro', znaky: '', obr: 'stribro', ruda: { tvaru: 5 } },
  sira: { jm: 'Síra', koho: 'síry', co: 'síru', rozbita: 'síra rozbitá', sklad: 'sira', znaky: '', obr: 'sira', ruda: { tvaru: 5 } },
  kobalt: { jm: 'Kobalt', koho: 'kobaltu', co: 'kobalt', rozbita: 'kobalt rozbitý', sklad: 'kobalt', znaky: '', obr: 'kobalt', ruda: { tvaru: 5 } },
  zlato: { jm: 'Zlato', koho: 'zlata', co: 'zlato', rozbita: 'zlato rozbité', sklad: 'zlato', znaky: '', obr: 'zlato', ruda: { tvaru: 5 } },
  jantar: { jm: 'Jantar', koho: 'jantaru', co: 'jantar', rozbita: 'jantar rozbitý', sklad: 'jantar', znaky: '', obr: 'jantar', ruda: { tvaru: 5 } },
  titan: { jm: 'Titan', koho: 'titanu', co: 'titan', rozbita: 'titan rozbitý', sklad: 'titan', znaky: '', obr: 'titan', ruda: { tvaru: 5 } },
  platina: { jm: 'Platina', koho: 'platiny', co: 'platinu', rozbita: 'platina rozbitá', sklad: 'platina', znaky: '', obr: 'platina', ruda: { tvaru: 5 } },
  rubin: { jm: 'Rubín', koho: 'rubínu', co: 'rubín', rozbita: 'rubín rozbitý', sklad: 'rubin', znaky: '', obr: 'rubin', ruda: { tvaru: 5 } },
  magnetit: { jm: 'Magnetit', koho: 'magnetitu', co: 'magnetit', rozbita: 'magnetit rozbitý', sklad: 'magnetit', znaky: '', obr: 'magnetit', ruda: { tvaru: 5 } },
  wolfram: { jm: 'Wolfram', koho: 'wolframu', co: 'wolfram', rozbita: 'wolfram rozbitý', sklad: 'wolfram', znaky: '', obr: 'wolfram', ruda: { tvaru: 5 } },
  obsidian: { jm: 'Obsidián', koho: 'obsidiánu', co: 'obsidián', rozbita: 'obsidián rozbitý', sklad: 'obsidian', znaky: '', obr: 'obsidian', ruda: { tvaru: 5 } },
  safir: { jm: 'Safír', koho: 'safíru', co: 'safír', rozbita: 'safír rozbitý', sklad: 'safir', znaky: '', obr: 'safir', ruda: { tvaru: 5 } },
  iridium: { jm: 'Iridium', koho: 'iridia', co: 'iridium', rozbita: 'iridium rozbité', sklad: 'iridium', znaky: '', obr: 'iridium', ruda: { tvaru: 5 } },


};
