// Co v obraze městečka přinese osmá oblast: Skleník na dolní pravé terase Za lávkou, svítící zahrada za ním a Houbařka s vozíkem. Pole popisuje mestecko2.mjs, mestecko3.mjs a mestecko4.mjs.
// Houbařka je i s vozíkem jeden obrázek u nákupu (nakupy8.mjs), její věty jsou tam v poli rika. Větrák sedí v horním okně kopule.
export const MESTECKO8 = { cast: 'zalavkou',
  domy: [
    { id: 'sklenik', klic: 'sklenik1', siroky: true, svetla: [[110, 130, 110, 0, .24], [465, 390, 80, 1, .2]], hlava: 150, jmeno: 'SKLENÍK', detail: 'detail-sklenik', postava: { obr: 'remeslnik-zahradnik', ram: [148, 156, 471, 785] }, kusy: [{ obr: 'dum-sklenik-vetrak', stred: [.5, .175], v: .11, toci: 6 }], kdo: 'Zahradník', rec: ['Houby rostou nejlíp, když je ticho. Když na ně někdo křičí, stydí se.', { po: '230', rec: 'Před spaním houbám čtu pohádku. Lampu nepotřebuju, na písmenka mi svítí ony.' }, { po: '247', rec: 'Mech se nerozbíjí, mech se hladí. Dobře, ty na něm spojuj kameny. To má taky rád.' }] },
  ],
  lide: [['zahradnik', [1451, 701, 74], [872, 1160, 70], 'nakup:sklenik1', ['Tuhle houbu venčím. Doma se nudí.', { po: '247', rec: 'Houba mi svítí na cestu. Aspoň nemusím venčit lampu.' }]]],
};
// Obrázky zóny pro městečko a nákupy, význam jako v mestecko4.mjs.
export const OBRAZKY_MESTA8 = ['kobalt', 'dum-sklenik', 'dum-sklenik-vetrak', 'detail-sklenik', 'remeslnik-zahradnik', 'npc-zahradnik', 'svitici-zahrada', 'houbarka-s-vozikem', 'portret-houbarka', 'rybnik-zaby',
  'stavba-kotel1', 'stavba-sklenik1', 'stavba-svitici-zahrada', 'stavba-korunka4', 'stavba-sprahlo3', 'stavba-vytrusy', 'stavba-sklenik2', 'stavba-svetlomety2', 'stavba-nastavec-drat', 'stavba-zabky', 'stavba-svetlice3', 'stavba-vez5', 'stavba-rysovna4'];
