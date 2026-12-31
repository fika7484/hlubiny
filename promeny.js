// Viditelné proměny městečka, které nejsou domem ani věcí na ulici: mění něco, co v malbě už je. Pravidla jsou u nákupu, tady je jen kde a jak se to kreslí (mestecko.mjs). Další proměna = další záznam.
// STRECHA: skleněná střecha Strojovny, kreslí se přes malbu až po bagru. obr = obrázek, ram = kam v obraze patří [x, y, šířka, výška], jiskry = odkud létají, když jde na bagru něco vylepšit [x, y, šířka]
export const STRECHA = { klic: 'sklenena-strecha', s: { obr: 'strecha-sklenena-sirka', ram: [181, 336, 329, 109], jiskry: [352, 470, 60] }, v: { obr: 'strecha-sklenena-vyska', ram: [143, 599, 152, 91], jiskry: [222, 736, 40] } };
// KRYSTALOVE: lampy na hlavní cestě [od, do) a podoby, které se ťuknutím střídají [jméno, barva světla, obrázek lucerny]
export const KRYSTALOVE = { klic: 'krystalove-lampy', lampy: [0, 10], barvy: [['tyrkysová', '40,240,225', 'lampa-krystalova'], ['mátová', '120,255,170', 'lampa-krystalova-matova'], ['růžová', '255,120,190', 'lampa-krystalova-ruzova'], ['medová', '255,196,80', 'lampa-krystalova-medova']] };
// Svítící ulice: linky z průhledné malby se kreslí jako světlo (sviti). Od šesti večer do šesti ráno naplno, ve dne slabě.
export const silaSvetla = (hodina) => hodina >= 18 || hodina < 6 ? 1 : .6;
// VRSTVY: průhledná malba přes malbu části města, pod domy i lidmi. klic = nákup, který ji ukáže; nákup, který ve hře není, nekreslí nic. ram [x, y, šířka, výška] jako u střechy. Místa a velikost vypíše python nastroje/obrazky.py vyrob; jsou změřené podle kreseb.
export const VRSTVY = [
  { klic: 'dlazba', cast: 'uveze', s: { obr: 'dlazba-kolo-sirka', ram: [600, 773, 617, 125] }, v: { obr: 'dlazba-kolo-vyska', ram: [221, 1297, 498, 202] } },
  { klic: 'bronzovy-most', cast: 'zalavkou', s: { obr: 'most-bronzovy-sirka', ram: [0, 443, 224, 181] }, v: { obr: 'most-bronzovy-vyska', ram: [0, 1136, 89, 160] } },
  { klic: 'schodiste', cast: 'ureky', s: { obr: 'schody-reka-sirka', ram: [0, 0, 1672, 941] }, v: { obr: 'schody-reka-vyska', ram: [0, 0, 941, 1672] } }, // široké schody místo pěšin
  { klic: 'vlacek', cast: 'ureky', s: { obr: 'koleje-sirka', ram: [0, 0, 1672, 941] }, v: { obr: 'koleje-vyska', ram: [0, 0, 941, 1672] } }, // koleje pro vlak i drezínu, vozidla jsou v jizdy.mjs
  { klic: 'skleneny-chodnik', cast: 'uveze', s: { obr: 'leskle-namesti-sirka', ram: [536, 765, 758, 169] }, v: { obr: 'leskle-namesti-vyska', ram: [141, 1319, 649, 220] } }, // kameny ze sopečného skla v dlažbě
  { klic: 'svitici-ulice', cast: 'uveze', sviti: true, s: { obr: 'svitici-ulice-uveze-sirka', ram: [0, 0, 1672, 941] }, v: { obr: 'svitici-ulice-uveze-vyska', ram: [0, 0, 941, 1672] } }, // jeden nákup, tři části města
  { klic: 'svitici-ulice', cast: 'zalavkou', sviti: true, s: { obr: 'svitici-ulice-zalavkou-sirka', ram: [0, 0, 1672, 941] }, v: { obr: 'svitici-ulice-zalavkou-vyska', ram: [0, 0, 941, 1672] } },
  { klic: 'svitici-ulice', cast: 'ureky', sviti: true, s: { obr: 'svitici-ulice-ureky-sirka', ram: [0, 0, 1672, 941] }, v: { obr: 'svitici-ulice-ureky-vyska', ram: [0, 0, 941, 1672] } },
  { klic: 'komin-obru', cast: 'uveze', s: { obr: 'komin-obru-sirka', ram: [1553, 283, 67, 252] }, v: { obr: 'komin-obru-vyska', ram: [672, 501, 37, 116] } }, // třetí komín u Tavírny, kouř a jiskry jsou v pohyby.mjs
];
