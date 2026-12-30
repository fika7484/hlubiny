// Co v obraze městečka přinese pátá oblast: Vodárna na horní levé terase Za lávkou, hned vedle vodopádu, a mlynář. Pole popisuje mestecko2.mjs, mestecko3.mjs a mestecko4.mjs. Soubor zatím nikdo nečte.
export const MESTECKO5 = { cast: 'zalavkou',
  domy: [
    { id: 'vodarna', klic: 'vodarna1', siroky: true, svetla: [[108, 120, 110, 0, .24], [100, 260, 160, 1, .18]], hlava: 150, jmeno: 'VODÁRNA', detail: 'detail-vodarna', postava: { obr: 'remeslnik-vodarka', ram: [148, 156, 471, 785] }, kusy: [{ obr: 'dum-vodarna-kolo', stred: [.855, .725], v: .31, toci: 4 }], kdo: 'Vodařka', rec: ['Slyším kapat kohoutek. U mě to není. Běž se podívat domů.', { po: '139', rec: 'Kolik vody jsi dole pustil? Stačí mi to zhruba. Třeba na kapku přesně.' }, { po: '168', rec: 'Led nekape a neteče. Tak má voda vypadat. Jen se špatně pije.' }] },
  ],
  kominy: { s: [], v: [] },
  lide: [['mlynar', [600, 852, 118], [212, 1478, 110], 'nakup:mlyn', ['Kolo se točí, mouka se sype. Co víc si přát?', { po: '149', rec: 'Mouku mám všude. I v kapse, i v botě, i v dopisech.' }, { po: '156', rec: 'Když je kolo potichu, neusnu. Zvláštní, viď?' }]]],
};
// Obrázky, které zóna přinesla do městečka a k nákupům; leží v hra/grafika/oblast5. V řádku oblasti: obrazky: [...co přinesly mise, ...OBRAZKY_MESTA5]. Jsou tu i ty, které se teprve kreslí; co chybí, vypíše node nastroje/tovarna-nakupu.mjs 5 kontrola.
export const OBRAZKY_MESTA5 = ['cin', 'hadice', 'dum-vodarna', 'dum-vodarna-kolo', 'detail-vodarna', 'remeslnik-vodarka', 'kasna', 'rybnik', 'vodni-mlyn', 'vodni-mlyn-kolo', 'most-bronzovy-sirka', 'most-bronzovy-vyska', 'npc-mlynar',
  'stavba-vodarna1', 'stavba-cerpadlo', 'stavba-kasna', 'stavba-podvozek4', 'stavba-plovak', 'stavba-mlyn', 'stavba-hadice2', 'stavba-nepromokavy-prach', 'stavba-rybnik', 'stavba-pistalka', 'stavba-brus3', 'stavba-bronzovy-most'];
