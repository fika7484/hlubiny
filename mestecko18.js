// Co v obraze městečka přinese osmnáctá oblast: Hvězdárna na nejvyšší terase U řeky, před ní velký dalekohled, a Hvězdářka, která po nákupu vyjde ven. Pole popisuje mestecko2.mjs, mestecko3.mjs a mestecko4.mjs. Soubor zatím nikdo nečte.
// Místo domu je u části města v mestecko11.mjs (CAST_U_REKY), rám se srovná podle hotové kresby. Sova přijde z tajných dveří po misi 559 a patří do tajne.mjs, návrh místa: na šířku [812, 286, 40], na výšku [606, 402, 36].
export const MESTECKO18 = { cast: 'ureky',
  domy: [
    { id: 'hvezdarna', klic: 'hvezdarna1', siroky: true, svetla: [], hlava: 150, jmeno: 'HVĚZDÁRNA', detail: 'detail-hvezdarna', postava: { obr: 'remeslnik-hvezdarka', ram: [148, 156, 471, 785] }, kusy: [{ obr: 'dum-hvezdarna-dalekohled', stred: [.62, .22], v: .32, houpe: 4, okolo: [.2, .8] }], kdo: 'Hvězdářka', rec: 'Od dalekohledu teď nemůžu. Jedna hvězda na mě mrkla a já nevím, co odpovědět.' },
  ],
  lide: [
    ['hvezdarka', [1010, 288, 74], [806, 404, 66], 'nakup:hvezdarka', ['Támhle svítí Hostinský. Nejjasnější bývá před večeří.']],
  ],
};
// Obrázky zóny pro městečko a nákupy, význam jako v mestecko4.mjs. npc-sova je odměna z tajných dveří.
export const OBRAZKY_MESTA18 = ['iridium', 'dum-hvezdarna', 'dum-hvezdarna-dalekohled', 'detail-hvezdarna', 'remeslnik-hvezdarka', 'npc-hvezdarka', 'portret-hvezdarka', 'npc-sova', 'velky-dalekohled', 'zahrada-meteoritu', 'hvezdna-louka',
  'stavba-vrtak5', 'stavba-hvezdarna1', 'stavba-dalekohled', 'stavba-sonar5', 'stavba-meteorit-vyrobek', 'stavba-nastavec-ozvena', 'stavba-meteority', 'stavba-dynamit5', 'stavba-protizavazi', 'stavba-feda2', 'stavba-hvezdarna2', 'stavba-nocni-louka', 'stavba-podkova3'];
