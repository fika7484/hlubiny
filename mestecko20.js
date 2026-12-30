// Co v obraze městečka přinese dvacátá oblast: Muzeum na pravé terase U řeky a vykopávky na kraji města. Pole popisuje mestecko2.mjs, mestecko3.mjs a mestecko4.mjs. Soubor zatím nikdo nečte.
// Místo domu je u části města v mestecko11.mjs (CAST_U_REKY). bez: dokud hráč nemá nákup klic, v domě nikdo nebydlí a mluví cedule na dveřích.
export const MESTECKO20 = { cast: 'ureky',
  domy: [
    { id: 'muzeum', klic: 'muzeum', siroky: true, svetla: [], hlava: 150, jmeno: 'MUZEUM', detail: 'detail-muzeum', postava: { obr: 'remeslnik-archeolozka', ram: [148, 156, 471, 785] }, kusy: [{ obr: 'dum-muzeum-cedule', stred: [.14, .56], v: .17, houpe: 5, okolo: [.5, 0] }], kdo: 'Archeoložka', rec: 'Tenhle hrnec je starší než nejstarší dům u nás! A tenhle střep je ještě starší!',
      bez: { klic: 'archeolozka', kdo: 'Cedule na dveřích', rec: 'Otevřeno. Nesahat, nefoukat, nekýchat. Kdo přinesl nový kus, smí kýchnout jednou. Učitelka' } },
  ],
  lide: [],
};
// Obrázky zóny pro městečko a nákupy, význam jako v mestecko4.mjs. vykopavky: odkrytá dílna, vykopavky-hlina: totéž místo zasypané, hra ho odkrývá.
export const OBRAZKY_MESTA20 = ['prasvit', 'dum-muzeum', 'dum-muzeum-cedule', 'detail-muzeum', 'remeslnik-archeolozka', 'portret-archeolozka', 'vykopavky', 'vykopavky-hlina', 'maska-smich', 'maska-mrak',
  'stavba-nastavec-zivot', 'stavba-naloz5', 'stavba-muzeum', 'stavba-jadro3', 'stavba-stara-mapa', 'stavba-hedvika2', 'stavba-vykopavky', 'stavba-nastavec-budka', 'stavba-svetelna-stopa', 'stavba-tesarna5', 'stavba-masky', 'stavba-zvon4', 'stavba-posledni-jiskra'];
