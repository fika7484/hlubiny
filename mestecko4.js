// Co v obraze městečka přinese čtvrtá oblast: Lampárna na prostřední terase Za lávkou. Pole popisuje mestecko2.mjs a mestecko3.mjs, místo domu je v mestocasti.mjs. Soubor zatím nikdo nečte, do hry přijde polem mestecko v řádku oblasti.
// odejdou: { postava z ulice: nákup } = kdo s nákupem zmizí z ulice, protože má vlastní dům; na jeho místě pak stojí přístřešek s kamny
// kusy: pohyblivé části domu, postava: řemeslník zvlášť od místnosti (obojí kreslí mestecko.mjs) · čísla jsou změřená podle kresby
// Lampárna nemá komín, proto kominy nejsou
export const MESTECKO4 = { cast: 'zalavkou',
  domy: [
    { id: 'lamparna', klic: 'lamparna1', siroky: true, svetla: [[120, 320, 110, 0, .24], [686, 445, 80, 0, .2], [515, 215, 100, 0, .26]], hlava: 150, jmeno: 'LAMPÁRNA', detail: 'detail-lamparna', postava: { obr: 'remeslnik-lampar', ram: [148, 156, 471, 785] }, kusy: [{ obr: 'dum-lamparna-cocka', stred: [.498, .272], v: .125, houpe: 7, okolo: [.5, 1] }], kdo: 'Lampář', rec: ['Krystalové lampy svítí samy, světlice ne. O tu se starám já.', { po: '100', rec: 'Konečně pořádná tma! Promiň. Chtěl jsem říct, že mám zase práci.' }, { po: '114', rec: 'Dole je zase vidět a není v tom ani jeden krystal. Jen poctivé lampy.' }] },
  ],
  // deset lamp jako v každé zóně, čísla navazují na třetí: stojí u schodů a na okrajích, kde nepřekáží domům ani věcem na ulici
  lampy: { s: [[690, 770, 30, 803], [1092, 652, 31, 685], [650, 668, 32, 701], [1300, 468, 33, 501], [1206, 396, 34, 429], [1454, 498, 35, 531], [846, 262, 36, 295], [1250, 742, 37, 775], [1604, 770, 38, 803], [1476, 568, 39, 601]], v: [[264, 1288, 30, 1321], [538, 1192, 31, 1225], [686, 1236, 32, 1269], [640, 1010, 33, 1043], [214, 806, 34, 839], [732, 826, 35, 859], [424, 498, 36, 531], [860, 440, 37, 473], [58, 370, 38, 403], [896, 708, 39, 741]] },
  odejdou: { lampar: 'lamparna1' },
};
// Obrázky, které zóna přinesla do městečka a k nákupům; leží v hra/grafika/oblast4. V řádku oblasti: obrazky: [...co přinesly mise, ...OBRAZKY_MESTA4]. Jsou tu i ty, které se teprve kreslí; co chybí, vypíše node nastroje/tovarna-nakupu.mjs 4 kontrola.
export const OBRAZKY_MESTA4 = ['uhli', 'svetlice', 'dum-lamparna', 'dum-lamparna-cocka', 'detail-lamparna', 'remeslnik-lampar', 'uhelny-vozik', 'pristresek-kamna', 'dlazba-kolo-sirka', 'dlazba-kolo-vyska',
  'stavba-lamparna1', 'stavba-svetlomety1', 'stavba-kominy', 'stavba-blesk2', 'stavba-krumpac4', 'stavba-bomba3', 'stavba-uhelne-voziky', 'stavba-karbidka', 'stavba-korunka3', 'stavba-svetlice2', 'stavba-dlazba', 'stavba-ocelove-lano', 'stavba-kamna-hornici'];
