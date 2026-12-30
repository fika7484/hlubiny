// Co v městečku přinese devátá oblast, Zlatá žíla: nákupy a zakázky. Význam polí je popsaný v nakupy2.mjs a nakupy3.mjs, pole ceka v nakupy4.mjs. Soubor zatím nikdo nečte. Texty jsou od továrny Texty (docs/navrh/texty-nakupy-9.md).
// Pole dum, plan, po, zdarma a cena patří plánu (docs/navrh/nakupy.json): mění se tam a shodu hlídá node nastroje/tovarna-nakupu.mjs 9 kontrola.
export const NAKUPY9 = {
  vrtak3: { dum: 'strojovna', rada: 'vrtak', plan: '258', po: 'vyhrivana-hlavice', cena: { zlato: 2, stribro: 1 }, da: { stroj: { vrtak: 3 } },
    jmeno: ['Vrták 3', 'Vrták 3'], popis: 'Každé skále v cestě dá tři rány, na obou koncích i skalám vedle.', dar: ['Vrták 3', 'tři rány, na obou koncích i skalám vedle'],
    karta: { vznik: true, ikona: 'stavba-vrtak3', titul: 'VRTÁK 3', jak: 'Vrták skládáš pořád stejně: čtyři kameny v řadě.', co: 'Každá skála, kterou vrták projíždí, dostane tři rány. Na obou koncích cesty dá tři rány i skálám po stranách.', ukazky: ['vrtak3'], popisky: ['ZASÁHNE I SKÁLY VEDLE KONCE'] } },
  'zlate-strechy': { plan: '260', cena: { zlato: 6, stribro: 3 }, misto: { cast: 'uveze', s: [340, 852], v: [200, 1312] },
    jmeno: ['Zlaté střechy', 'Zlaté střechy'], popis: 'Střechy budou mít nahoře zlatou hranu. Za soumraku se leskne nejdéle.', dar: ['Zlaté střechy', 'střechy se budou nahoře lesknout'],
    karta: { ikona: 'stavba-zlate-strechy', titul: 'ZLATÉ STŘECHY', jak: 'Nic dělat nemusíš. V městečku se podívej na střechy domů.', co: 'Zlatý je hřeben, tedy nejvyšší hrana střechy. Za soumraku se z celého městečka leskne nejdéle.', ukazky: [], scena: { cast: 'uveze', naKarte: [{ obr: 'zlaty-hreben-stred', hrebeny: true, s: [305, 165, 66], v: [146, 660, 66] }] } } },
  okenko2: { dum: 'strojovna', rada: 'okenko', plan: '259A', po: 'okenko1', cena: { zlato: 7, stribro: 3 }, da: { stroj: { okenko: 2 } },
    jmeno: ['Druhé okénko', 'Druhé okénko'], popis: 'Bagr unese dva různé nástavce najednou. Nástavec mění dvojice.', dar: ['Druhé okénko', 'bagr unese dva různé nástavce'],
    karta: { ikona: 'stavba-okenko2', titul: 'DRUHÉ OKÉNKO', jak: 'Na kartě mise nebo ve Strojovně ťukni na druhé okénko a vyber nástavec. Vyměníš ho zdarma.', co: 'V každém okénku je jiný nástavec a v misi fungují oba. Stejný nástavec do obou okének dát nejde.', ukazky: ['dvetrasy'], popisky: ['DVĚ OKÉNKA, DVĚ JINÉ DVOJICE'] } },
  blesk3: { dum: 'strojovna', rada: 'blesk', plan: '263A', po: 'blesk2', zdarma: true, cena: { zlato: 0, stribro: 0 }, da: { stroj: { blesk: 3 } },
    jmeno: ['Blesk 3', 'Blesk 3'], popis: 'Dá tři rány pěti nejtvrdším cílům z celé desky, skalám i vratům.', dar: ['Blesk 3', 'vybírá z celé desky a dá tři rány'],
    karta: { vznik: true, ikona: 'stavba-blesk3', titul: 'BLESK 3', jak: 'Blesk skládáš pořád stejně: jednou výměnou dvě trojice.', co: 'Dřív vybíral jen ze svého okolí. Teď si z celé desky vybere pět nejtvrdších cílů mezi skalami a vraty. Každému cíli dá tři rány.', ukazky: ['blesk3'], popisky: ['VYBÍRÁ Z CELÉ DESKY'] } },
  'nastavec-zlaceni': { dum: 'strojovna', rada: 'okenko', plan: '268', po: 'okenko1', cena: { zlato: 9, stribro: 4 }, da: { nastavec: 'zlaceni' },
    jmeno: ['Nástavec Zlacení', 'Nástavec Zlacení'], popis: 'Po dvojici bez Kotle zůstane kámen barvy, kterou si vybereš.', dar: ['Zlacení', 'po dvojici bez Kotle zůstane kámen tvojí barvy'],
    karta: { ikona: 'stavba-nastavec-zlaceni', titul: 'ZLACENÍ', jak: 'Dej nástavec do okénka. V misi pak přetáhni power-up na power-up.', co: 'Tenhle nástavec funguje u všech dvojic kromě těch s Kotlem. Po dvojici zůstane na desce jeden kámen barvy, kterou si vybereš. Druhému nástavci nepřekáží.', ukazky: ['zlaceni'], popisky: ['ZBUDE KÁMEN TVOJÍ BARVY'] } },
  kohout: { dum: 'vez', plan: '270', cena: { zlato: 6, stribro: 3 },
    jmeno: ['Zlatý kohout', 'Zlatého kohouta'], popis: 'Na těžní věži se bude otáčet kohout po větru. Ráno zakokrhá.', dar: ['Zlatý kohout', 'otáčí se po větru a ráno zakokrhá'],
    karta: { ikona: 'stavba-kohout', titul: 'ZLATÝ KOHOUT', jak: 'Nic dělat nemusíš. V městečku se podívej nahoru na těžní věž.', co: 'Kohout se otáčí podle toho, odkud fouká vítr. Ráno ho uslyšíš zakokrhat.', ukazky: [], scena: { cast: 'uveze', naKarte: [{ obr: 'zlaty-kohout', s: [774, 100, 44], v: [436, 373, 46] }] } } },
  panev: { dum: 'tavirna', plan: '269A', cena: { zlato: 6, stribro: 3 },
    jmeno: ['Rýžovací pánev', 'Rýžovací pánev'], popis: 'Naučíš se vyrábět pánev. Ruda z jedné řady se s ní počítá dvakrát.', dar: ['Rýžovací pánev', 'ruda z jedné řady se počítá dvakrát'],
    karta: { ikona: 'stavba-panev', titul: 'RÝŽOVACÍ PÁNEV', jak: 'Vyrobíš ji na kartě mise nebo tady v Tavírně, stojí jeden díl. Řadu si vybereš až v misi.', co: 'Ve vybrané řadě dostaneš za každý kus rudy dva. Do bedny, která chce jen jednu surovinu, se ale každý kus počítá jednou.', ukazky: ['panev'], popisky: ['RUDA Z ŘADY PLATÍ DVAKRÁT'] } },
  dynamit3: { dum: 'dilna', plan: '272A', po: 'dilna2', cena: { zlato: 9, stribro: 5 }, da: { stroj: { dilna: 3 } },
    jmeno: ['Závěsný dynamit', 'Závěsný dynamit'], popis: 'Dynamit pověsíš na věc ve skále. Až ji odkryješ, vybuchne pod ní.', dar: ['Závěsný dynamit', 'visí na věci, dokud ji neodkryješ'],
    karta: { naradi: 'dynamit', ikona: 'stavba-dynamit3', titul: 'ZÁVĚSNÝ DYNAMIT', jak: 'Ťukni na dynamit a pak dvakrát na věc, která ještě vězí ve skále. Tah to nestojí.', co: 'Dynamit zůstane viset na věci. Až ji odkryješ, vybuchne pod ní, ale plyn nezapálí. Do sloupce nebo do řady ho můžeš pustit jako dřív.', ukazky: ['dynamit3'], popisky: ['VYBUCHNE POD VĚCÍ'] } },
  'zlata-pruzina': { dum: 'strojovna', rada: 'dvojice', plan: '275A', po: 'dvojice2', zdarma: true, pusobiS: 'dvojice1', cena: { zlato: 0, stribro: 0 }, da: { stroj: { pruzina: 1 } },
    jmeno: ['Zlatá pružina', 'Zlatou pružinu'], popis: 'První dvojice bez Kotle zasáhne v misi o kus dál než obvykle.', dar: ['Zlatá pružina', 'první dvojice zasáhne o pole dál'],
    karta: { ikona: 'stavba-zlata-pruzina', titul: 'ZLATÁ PRUŽINA', jak: 'Funguje sama, jakmile máš Spřáhlo. Dvojici skládáš pořád stejně: přetáhni power-up na power-up.', co: 'První dvojice v misi zasáhne dál, ta s Kotlem se nepočítá. Výbuch je na každou stranu o pole větší, dráha z obou stran o pole širší a kanárek zasáhne i skály kolem cíle. Další už fungují jako dřív.', ukazky: ['pruzina'], popisky: ['PRVNÍ DVOJICE ZASÁHNE DÁL'] } },
  vitrina: { obrazek: 'stavba-stena-rekordu', dum: 'hostinec', plan: '266A', cena: { zlato: 6, stribro: 3 },
    jmeno: ['Stěna rekordů', 'Stěnu rekordů'], popis: 'V Hostinci budou na stěně viset v rámech tvoje tři rekordy.', dar: ['Stěna rekordů', 'v Hostinci uvidíš svoje tři rekordy'],
    karta: { ikona: 'stavba-stena-rekordu', titul: 'STĚNA REKORDŮ', jak: 'V městečku otevři Hostinec a ťukni dole na záložku STĚNA.', co: 'Najdeš na ní svou nejdelší lavinu, nejsilnější ránu a nejrychlejší výhru. Lavina je, když se po jednom tahu kameny spojují samy dál a dál.', ukazky: [], kresba: 'rekordy' } },
  'nastavec-zatacka': { dum: 'strojovna', rada: 'okenko', plan: '280', po: 'okenko1', treba: ['kanarek1', 'vrtak1'], cena: { zlato: 8, stribro: 4 }, da: { nastavec: 'zatacka' },
    jmeno: ['Nástavec Vrták do kříže', 'Nástavec Vrták do kříže'], popis: 'Když kanárek donese vrták, projede vrták celou řadu i celý sloupec.', dar: ['Vrták do kříže', 'vrták od kanárka projede řadu i sloupec'],
    karta: { ikona: 'stavba-nastavec-zatacka', titul: 'VRTÁK DO KŘÍŽE', jak: 'Dej nástavec do okénka. V misi pak přetáhni kanárka na vrták.', co: 'Kanárek vrták odnese a ten na novém místě projede řadu i sloupec. Kam má letět, mu můžeš ukázat. Ostatní dvojice zůstanou stejné.', ukazky: ['zatacka'], popisky: ['PROJEDE ŘADU I SLOUPEC'] } },
  lipa: { plan: '282', cena: { zlato: 6, stribro: 3 }, misto: { cast: 'zalavkou', s: [190, 502, 100], v: [414, 1222, 96], obr: 'lipa-s-lavickou', spolu: [{ obr: 'terasa-pod-dum', vzadu: true, s: [190, 526, 38], v: [410, 1246, 44] }] }, rika: [['stavba-lipa', 'První stařík: Můj krumpáč byl lepší než jeho.'], ['stavba-lipa', 'Druhý stařík: Ten lepší byl taky můj. Jen sis ho půjčil.'], ['stavba-lipa', 'První stařík: Půjčil? Dal jsi mi ho k narozeninám!'], ['stavba-lipa', 'Druhý stařík: K narozeninám jsem ti dal ten horší. Schválně.']],
    jmeno: ['Lípa s lavičkou', 'Lípu s lavičkou'], popis: 'Pod lípou budou sedět dva staříci a hádat se, čí krumpáč byl lepší.', dar: ['Lípa s lavičkou', 'dva staříci se pod ní hádají o krumpáč'],
    karta: { ikona: 'stavba-lipa', titul: 'LÍPA S LAVIČKOU', jak: 'V městečku přejdi za lávku. Lípa stojí u schodů. Ťukni na staříky a budou se hádat dál.', co: 'Na lavičce sedí dva staří kamarádi. Každý tvrdí, že jeho krumpáč byl lepší, a ani jeden neustoupí.', ukazky: [], obraz: 'mesto-lavka', vyrez: [0, 0.05, 1] } },
  krumpac5: { dum: 'kovarna', plan: '284A', po: 'krumpac4', cena: { zlato: 7, stribro: 3 }, da: { stroj: { krumpac: 5 } },
    jmeno: ['Krumpáč 5', 'Krumpáč 5'], popis: 'Vrták, Blesk, Nálož či Kanárek dá o ránu víc. Nejvýš čtyři.', dar: ['Krumpáč 5', 'posílí Vrták, Blesk, Nálož nebo Kanárka'],
    karta: { naradi: 'krumpac', ikona: 'stavba-krumpac5', titul: 'KRUMPÁČ 5', jak: 'Ťukni dole na krumpáč a pak dvakrát na hotový power-up. Tah to nestojí.', co: 'Funguje na Vrták, Blesk, Nálož a Kanárka. Až ten power-up odpálíš, dá skále o ránu víc než obvykle, nejvýš ale čtyři. Krumpáčem můžeš pořád bít i do skály a do rudy jako dřív.', ukazky: ['krumpac5'], popisky: ['POWER-UP DÁ O RÁNU VÍC'] } },
  dynamit4: { dum: 'dilna', plan: '281A', po: 'dynamit3', cena: { zlato: 8, stribro: 4 }, da: { stroj: { dilna: 4 } },
    jmeno: ['Dvojitý dynamit', 'Dvojitý dynamit'], popis: 'Dynamit zasáhne celou řadu i celý sloupec najednou.', dar: ['Dvojitý dynamit', 'zasáhne řadu i sloupec najednou'],
    karta: { naradi: 'dynamit', ikona: 'stavba-dynamit4', titul: 'DVOJITÝ DYNAMIT', jak: 'Ťukni dole na dynamit a pak dvakrát na pole desky. Tah to nestojí.', co: 'Výbuch zasáhne všechnu skálu v řadě i ve sloupci, které se na tom poli kříží. Dřív to byla jen řada, nebo jen sloupec.', ukazky: ['dynamit4'], popisky: ['ŘADA I SLOUPEC NAJEDNOU'] } },
  podium: { plan: '287', cena: { zlato: 6, stribro: 3 }, misto: { cast: 'zalavkou', s: [1490, 826, 125], v: [768, 1392, 132], obr: 'podium-s-kapelou', naKarte: [{ obr: 'tancici-par', v: [905, 1396, 74] }] /* na výšku tančí v ulici jen paní s klukem, pár by stál přes Houbařku; na kartě jsou */, /* tančí se, jen když hraje kapela */ spolu: [{ obr: 'tancici-par', houpe: 3, s: [1352, 826, 62] }, { obr: 'tancici-pani-a-kluk', houpe: -3, s: [1626, 826, 58], v: [557, 1484, 74] }] }, strida: 'zimni-trh', rika: [['stavba-podium', 'Umíme tři písničky. Čtvrtá je ta první, jen rychleji.'], ['stavba-podium', 'Bubeník má pauzu. Kocour mu usnul v bubnu.'], ['stavba-podium', 'Zahrajeme ti k narozeninám. Kolik slok ti je?'], ['stavba-podium', 'Harmonika má kašel. Dnes zpíváme bez ní.']],
    jmeno: ['Pódium', 'Pódium'], popis: 'Na pódiu bude hrát kapela a lidé kolem budou tančit.', dar: ['Pódium', 'hraje na něm kapela a lidé tančí'],
    karta: { ikona: 'stavba-podium', titul: 'PÓDIUM', jak: 'V městečku přejdi za lávku a ťukni na kapelu.', co: 'Pódium je vyvýšené místo, na kterém stojí kapela. Hraje a lidé kolem ní tančí. Když máš i Zimní trh, střídá se s ním na stejném místě.', ukazky: [], obraz: 'mesto-lavka', vyrez: [0, 0.3, 1] } },
};
// Zakázky jsou z návrhu zóny (docs/navrh/oblast-9.md), rozdělené jako ve čtvrté. Čísla jsou odhad, dokud je nezměří bot na skutečných misích.
const vZlate = (g) => parseInt(g?.id) >= 257 && parseInt(g.id) <= 288;
const BEZNE = [
  { id: 'zlato100', kdo: 'Tavič', co: 'Vytěž celkem 100 kusů zlata.', dily: 4, kdy: '258', splni: (g, m) => m.pocty?.zlato >= 100 },
];
export const ZAKAZKY9_NOVE = [
  { id: 'obanastavce', kdo: 'Hodinář', co: 'Vyhraj misi se dvěma nástavci a použij v ní oba.', dily: 2, kdy: '261', stoji: 'okenko2', splni: (g) => g?.stat.druhuNastavcu >= 2 },
  { id: 'kosempet', kdo: 'Kovářka', co: 'Proraz košem jedním pádem pět skal.', dily: 2, kdy: '268', splni: (g) => g?.stat.nejKosem >= 5 },
  { id: 'dvelana', kdo: 'Strojník', co: 'Přetni jedním tahem dvě lana.', dily: 2, kdy: '270', splni: (g) => g?.stat.nejLan >= 2 },
  { id: 'kosempropad', kdo: 'Tesař', co: 'Proraz košem všechna propadliště v jednom sloupci.', dily: 2, kdy: '271', splni: (g) => g?.stat.kosemPropadliste > 0 },
  { id: 'kosnadno', kdo: 'Prachmistrová', co: 'Ve třech různých misích nech koš dopadnout až na dno.', dily: 4, kdy: '274', splni: (g, m) => m?.pocty?.kosNaDno >= 3 },
  { id: 'ctyripisky', kdo: 'Vodařka', co: 'Vyplav na konci jednoho tahu písek ze čtyř polí.', dily: 2, kdy: '281', splni: (g) => g?.stat.nejPisku >= 4 },
  { id: 'koryto6', kdo: 'Vodařka', co: 'Doveď vodu až k sítu nejpozději šestým tahem.', dily: 4, kdy: '284', splni: (g) => g?.stat.korytoTah > 0 && g.stat.korytoTah <= 6 },
];
export const MISTROVSKE9 = [
  { id: 'mZlatoPad', kdo: 'Tesař', co: 'Rozbij ve Zlaté žíle deset polí skály jedním pádem věci.', splni: (g) => vZlate(g) && g.stat.nejPad >= 10 },
  { id: 'mZlatoKlec', kdo: 'Zvoník', co: 'Naplň ve Zlaté žíle klec a nepoužij nářadí.', splni: (g) => vZlate(g) && !!g.plna && !g.stat.naradi },
].map((z) => ({ dily: 4, kdy: '263', stoji: 'hostinec3', mistr: true, ...z }));
export const ZAKAZKY9 = [...BEZNE, ...ZAKAZKY9_NOVE, ...MISTROVSKE9];
