// Mapa dolu: třetí oblast, Krystalová dutina. Význam polí je v mapa2.mjs. Kde která mise leží, je z rozvrhu, podle kterého se malovaly úseky: python nastroje/obrazky.py rozvrh 3.
// Desítky misí se přidávají postupně (mise3b až mise3d), mapa se podle nich složí sama: ukáže jen úseky, ve kterých už nějaká mise leží. Poslední mise zóny je vždycky v šachtě pod branou, takže dokud chybí 96, stojí tam zatím ta poslední hotová.
import { MISE3 } from './mise3.js';
const MISTA = {
  '65': [1, 560, 100, 1010, 290], '66': [1, 1115, 100, 1640, 290], '67': [1, 40, 110, 320, 300], '67A': [1, 40, 400, 320, 600], '68': [1, 560, 390, 850, 570], '69': [1, 950, 390, 1230, 570], '70': [1, 1335, 390, 1640, 835], '71A': [1, 560, 670, 1225, 835], '71': [1, 335, 772, 525, 900],
  '72': [2, 560, 95, 1215, 285], '73': [2, 1320, 95, 1640, 565], '74': [2, 40, 100, 320, 400], '74A': [2, 560, 385, 830, 565], '75': [2, 925, 385, 1225, 565], '76': [2, 40, 505, 320, 835], '77': [2, 560, 665, 1010, 835], '77A': [2, 1110, 665, 1640, 835],
  '78': [3, 40, 100, 320, 460], '79': [3, 560, 100, 1000, 290], '80': [3, 1100, 100, 1640, 500], '80A': [3, 560, 390, 1000, 565], '81': [3, 40, 565, 320, 835], '82': [3, 1235, 600, 1640, 840], '83A': [3, 560, 665, 1135, 835], '83': [3, 335, 772, 525, 900],
  '84': [4, 560, 95, 1180, 290], '85': [4, 1285, 95, 1640, 480], '86': [4, 40, 105, 320, 300], '87': [4, 40, 410, 320, 700], '88': [4, 560, 390, 1040, 570], '89': [4, 560, 670, 1030, 840], '89A': [4, 1135, 590, 1640, 840],
  '90': [5, 40, 100, 320, 290], '91': [5, 560, 100, 1180, 290], '92': [5, 1285, 100, 1640, 500], '92A': [5, 560, 390, 1025, 570], '93': [5, 40, 395, 320, 590], '94': [5, 1120, 610, 1640, 850], '95': [5, 560, 670, 1015, 845], '96': [5, 335, 700, 525, 850],
}, SACHTA = MISTA['96'].slice(1), USEKY = ['dul-13', 'dul-14', 'dul-15', 'dul-16', 'dul-17'], POPREDI = [['dul-popredi-f', 'p', 394], ['dul-popredi-e', 'l', 954], ['dul-popredi-f', 'p', 1534], ['dul-popredi-e', 'l', 2014], ['dul-popredi-f', 'p', 2654], ['dul-popredi-e', 'l', 3164], ['dul-popredi-f', 'p', 3654], ['dul-popredi-e', 'l', 4164]];
export function slozMapu(mise) { const jsou = mise.filter((m) => MISTA[m.id]), posledni = jsou.filter((m) => !m.stola).at(-1).id, useku = Math.max(...jsou.map((m) => MISTA[m.id][0])), mista = Object.fromEntries(Object.entries(MISTA).filter(([id]) => jsou.some((m) => m.id === id)));
  mista[posledni] = [useku, ...SACHTA]; return {
    useky: USEKY.slice(0, useku), tunely: true, mista, polohy: {}, dno: 'dul-dno-dutina', ztmaveni: 'rgb(84,122,150)', // zavřené jeskyně jsou modrošedé, ne fialové
    zatka: ['dul-zatka-c', 206], brana: ['dul-brana-c', 218], popredi: POPREDI.filter(([, , y]) => y < useku * 941 - 300), lampy: USEKY.slice(0, useku).map(() => []) }; } // lampy: v dutině svítí krystaly
export const MAPA3 = slozMapu(MISE3);
