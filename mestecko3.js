// Co v obraze městečka přibylo s třetí oblastí: část Za lávkou s Brusírnou na první terase. Pole popisuje mestecko2.mjs, místo Brusírny je v mestocasti.mjs. siroky: lešení stojí přes celý dům i na šířku. Zbylých šest teras čeká na další domy.
export const MESTECKO3 = { cast: 'zalavkou',
  domy: [
    { id: 'brusirna', klic: 'brusirna1', siroky: true, svetla: [[109, 180, 110, 0, .22], [70, 310, 150, 1, .2], [510, 340, 90, 1, .14]], hlava: 205, jmeno: 'BRUSÍRNA', detail: 'detail-brusirna', kdo: 'Brusič', rec: 'S kamenem se nesmí spěchat. Otáčím ho, dokud se nezableskne, a tam začnu brousit.' },
  ],
  // lampy stojí na krajích teras, uprostřed zůstává místo pro domy
  lampy: { s: [[528, 652, 20, 684], [702, 586, 21, 618], [998, 586, 22, 618], [1160, 652, 23, 684], [1468, 652, 24, 684], [136, 336, 25, 366], [408, 336, 26, 366], [500, 260, 27, 290], [1180, 260, 28, 290], [1566, 336, 29, 366]], v: [[316, 1090, 20, 1126], [292, 900, 21, 938], [584, 900, 22, 938], [600, 1116, 23, 1152], [852, 1116, 24, 1152], [84, 1420, 25, 1458], [318, 660, 26, 696], [304, 366, 27, 400], [582, 444, 28, 478], [604, 716, 29, 752]] },
  kominy: { s: [[327, 459, 'brusirna']], v: [[143, 937, 'brusirna']] },
  // brusič přijde se stánkem; co říká, je u nákupu (rika), každé ťuknutí další větu
  lide: [['brusic', [975, 834, 128], [626, 1442, 150], 'nakup:stanek-krystaly', '']],
};
