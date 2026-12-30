// Co v městečku přinese osmá oblast, Houbová jeskyně: nákupy a zakázky. Význam polí je popsaný v nakupy2.mjs a nakupy3.mjs, pole ceka v nakupy4.mjs. Soubor zatím nikdo nečte. Texty jsou od továrny Texty (docs/navrh/texty-nakupy-8.md).
// Pole dum, plan, po, zdarma a cena patří plánu (docs/navrh/nakupy.json): mění se tam a shodu hlídá node nastroje/tovarna-nakupu.mjs 8 kontrola.
// strida: na stejném místě se s jiným nákupem střídají, viz prekryty v mestecko.mjs. Žáby a led na jednom rybníku být nemůžou a o Kluziště hráč nesmí přijít.
export const NAKUPY8 = {
  kotel1: { dum: 'strojovna', rada: 'kotel', plan: '226', cena: { kobalt: 2, cin: 1 }, da: { stroj: { kotel: 1 } },
    jmeno: ['Kotel', 'Kotel'], popis: 'Po 6 odpálených power-upech ho polož a odpal. Spojení zesílí na 3 tahy.', dar: ['Kotel', 'na tři tahy přidá každému spojení ránu'],
    karta: { ikona: 'stavba-kotel1', titul: 'KOTEL', jak: 'Naplní ho šest odpálených power-upů. Pak ťukni na plný Kotel u rámu a na kámen. Položit ho je zdarma.', co: 'Při plnění Kotle se dvojice počítá za tři power-upy. Polož plný Kotel a začneš plnit další. Ten na desce odpal jako power-up. Nebouchne. Další tři tahy dá každé spojení o ránu víc.', ukazky: ['kotel1'], popisky: ['SPOJENÍ MAJÍ RÁNU NAVÍC'] } },
  sklenik1: { dum: 'sklenik', plan: '230A', cena: { kobalt: 8, cin: 4 },
    jmeno: ['Skleník', 'Skleník'], popis: 'Vypěstuješ výbušnou houbu. V misi poroste a po zásahu vybuchne.', dar: ['Výbušná houba', 'roste a po zásahu vybuchne'],
    karta: { ikona: 'stavba-sklenik1', titul: 'VÝBUŠNÁ HOUBA', jak: 'Vypěstuješ ji na kartě mise nebo tady ve Skleníku, stojí jeden díl. V misi ji zasaď na desku.', co: 'Roste čtyři tahy, ale vybuchne i malá. Stačí ji trefit nebo spojit kameny hned vedle ní. Čím je větší, tím větší je výbuch.', ukazky: ['houba'], popisky: ['SPOJENÍ VEDLE JI ODPÁLÍ'] } },
  korunka4: { dum: 'strojovna', rada: 'korunka', plan: '231A', po: 'korunka3', zdarma: true, cena: { kobalt: 0, cin: 0 }, da: { stroj: { korunka: 4 } },
    jmeno: ['Korunka 4', 'Korunku 4'], popis: 'Před prvním tahem prorazíš skálu až tři pole do hloubky.', dar: ['Korunka 4', 'vrt jde až tři pole do hloubky'],
    karta: { ikona: 'stavba-korunka4', titul: 'KORUNKA 4', jak: 'Před prvním tahem mise ťukni dvakrát na pole skály a dole vyber barvu.', co: 'Vrt projde až tři pole skály pod sebou. Skálu na tři rány ani vrata neprorazí. Co ve skále vězí, zůstane na místě. Do prvního prázdného pole přijde kámen vybrané barvy.', ukazky: ['korunka4'], popisky: ['TŘI POLE DO HLOUBKY'] } },
  'svitici-zahrada': { plan: '232', cena: { kobalt: 9, cin: 5 }, misto: { cast: 'zalavkou', s: [1550, 704, 84], v: [630, 1158, 46], obr: 'svitici-zahrada', spolu: [{ obr: 'terasa-pod-dum', vzadu: true, s: [1550, 734, 50] }] }, rika: [['stavba-svitici-zahrada', 'Houby se zhouply doleva. Potom doprava. Teď čekají, co ty.'], ['stavba-svitici-zahrada', 'Nejmenší houba svítí nejvíc. Zahradník jí na noc nasazuje ponožku.'], ['stavba-svitici-zahrada', 'Houby zhasly. Jen jedna ještě kouká, jestli se díváš.'], ['stavba-svitici-zahrada', 'V noci se tu dá číst. U strašidelných knížek ale houby zhasínají.']],
    jmeno: ['Svítící zahrada', 'Svítící zahradu'], popis: 'Za lávkou porostou houby, co v noci svítí. Ťukni a dozvíš se o nich víc.', dar: ['Svítící zahrada', 'houby za lávkou v noci svítí'],
    karta: { ikona: 'stavba-svitici-zahrada', titul: 'SVÍTÍCÍ ZAHRADA', jak: 'V městečku přejdi za lávku a ťukni na svítící houby.', co: 'Modré houby svítí celou noc. Když na ně ťukneš, dozvíš se, co zrovna dělají.', ukazky: [], obraz: 'mesto-lavka', vyrez: [0, 0.3, 1] } },
  sprahlo3: { dum: 'strojovna', rada: 'dvojice', plan: '240', po: 'dvojice2', treba: ['kotel1'], cena: { kobalt: 7, cin: 4 }, da: { stroj: { dvojice: 3 } },
    jmeno: ['Spřáhlo 3', 'Spřáhlo 3'], popis: 'Spojíš kotel s jiným power-upem. Vznikne stroj a třikrát pracuje sám.', dar: ['Spřáhlo 3', 'Kotel s jiným druhem power-upu tvoří stroj'],
    karta: { ikona: 'stavba-sprahlo3', titul: 'SPŘÁHLO 3', jak: 'Potřebuješ Kotel. Polož ho plný vedle jiného power-upu a přetáhni jeden na druhý.', co: 'Vznikne stroj. Stojí na místě a třikrát pracuje sám: hned a na konci dvou dalších tahů. Stroj s vrtákem pokaždé provrtá jinou řadu. Dva Kotle místo stroje dají tři tahy zdarma.', ukazky: ['sprahlo3'], popisky: ['STROJ PRACUJE SÁM'] } },
  vytrusy: { dum: 'sklenik', plan: '237A', po: 'sklenik1', cena: { kobalt: 5, cin: 3 },
    jmeno: ['Barvínek', 'Barvínek'], popis: 'Kytka, která umí barvit. Čtyři kameny kolem dostanou stejnou barvu.', dar: ['Barvínek', 'obarví čtyři kameny kolem vybraného'],
    karta: { ikona: 'stavba-vytrusy', titul: 'BARVÍNEK', jak: 'Vypěstuješ ho na kartě mise nebo tady ve Skleníku, stojí jeden díl. V misi vyber kámen.', co: 'Vybraný kámen zůstane, jaký je. Čtyři kameny kolem něj se obarví na jeho barvu.', ukazky: ['barvinek'], popisky: ['ČTYŘI KAMENY KOLEM'] } },
  houbarka: { obrazek: 'portret-houbarka', plan: '240A', cena: { kobalt: 6, cin: 3 }, misto: { cast: 'zalavkou', s: [1150, 692, 60], v: [319, 1371, 70], obr: 'houbarka-s-vozikem' }, rika: [['portret-houbarka', 'Tahle svítí a tahle kouše. Nebo obráceně? Půjč mi prst.'], ['portret-houbarka', 'Košík mám plný. Ta houba úplně dole mě kousla, tak je to ta pravá.'], ['portret-houbarka', 'Do polívky dávám jen ty, co neutečou.'], ['portret-houbarka', 'Vozík vrže schválně. Aspoň houby vědí, že jdu.']],
    jmeno: ['Houbařka', 'Houbařku'], popis: 'Přistěhuje se Houbařka. Ví, která houba svítí a která kouše.', dar: ['Houbařka', 'přijede do městečka s vozíkem'],
    karta: { ikona: 'portret-houbarka', titul: 'HOUBAŘKA', jak: 'Nic dělat nemusíš. Najdeš ji v městečku u jejího vozíku.', co: 'Je to nová obyvatelka městečka. Houby zná a ví, která svítí a která kouše.', ukazky: [], obraz: 'mesto-lavka', vyrez: [0, 0.3, 1] } },
  sklenik2: { dum: 'sklenik', plan: '234A', po: 'sklenik1', cena: { kobalt: 8, cin: 4 },
    jmeno: ['Skleník 2', 'Skleník 2'], popis: 'Vypěstuješ kanárčí houbu. Po zásahu z ní bude kanárek, z velké až dva.', dar: ['Kanárčí houba', 'po zásahu po ní zbude kanárek'], vNavodu: 'sklenik1',
    karta: { ikona: 'stavba-sklenik2', titul: 'KANÁRČÍ HOUBA', jak: 'Vypěstuješ ji na kartě mise nebo tady ve Skleníku, stojí jeden díl. V misi ji zasaď na desku.', co: 'Roste jako výbušná houba. Když dostane zásah, nevybuchne, ale nechá po sobě kanárka. Velká houba nechá dva, když má vedle sebe volné pole nebo kámen.', ukazky: ['kanarcihouba'], popisky: ['ZBUDE PO NÍ KANÁREK'] } },
  svetlomety2: { dum: 'strojovna', rada: 'svetlomety', plan: '243A', po: 'svetlomety1', zdarma: true, cena: { kobalt: 0, cin: 0 }, da: { stroj: { svetlomety: 2 } },
    jmeno: ['Světlomety 2', 'Světlomety 2'], popis: 'První power-up, který v misi složíš, bude o stupeň silnější.', dar: ['Světlomety 2', 'zesílí první power-up, který sám složíš'], vNavodu: 'svetlomety1',
    karta: { ikona: 'stavba-svetlomety2', titul: 'SVĚTLOMETY 2', jak: 'Fungují samy. Platí pro první power-up, který v misi složíš sám. Co vznikne samo z padajících kamenů, se nepočítá.', co: 'Tenhle power-up bude pracovat jako po dalším vylepšení. Když už lepší být nemůže, dá o ránu víc. Světlomety ti dál ukážou i místo, kde z příštích kamenů sám vznikne power-up.', ukazky: ['svetlomety2'], popisky: ['PRVNÍ JE SILNĚJŠÍ'] } },
  zabky: { plan: '245', po: 'rybnik', cena: { kobalt: 8, cin: 4 }, misto: { cast: 'zalavkou', s: [1220, 862, 74], v: [774, 1482, 76], obr: 'rybnik-zaby', zaby: [[.3, .4], [.72, .4], [.5, .66], [.82, .68]] }, nahradi: 'rybnik', strida: 'kluziste', rika: [['stavba-zabky', 'Kvak.'], ['stavba-zabky', 'Kvák. Tahle zpívá výš.'], ['stavba-zabky', 'Kvááák. Ta velká zpívá bas.'], ['stavba-zabky', 'Kvak, kvák, kvááák. Málem písnička.']],
    jmeno: ['Žabí koncert', 'Žabí koncert'], popis: 'Na rybníku se usídlí žáby. Každá má jiný tón a jde na ně hrát.', dar: ['Žabí koncert', 'na žáby u rybníka jde hrát'],
    karta: { ikona: 'stavba-zabky', titul: 'ŽABÍ KONCERT', jak: 'V městečku přejdi za lávku a ťukej na žáby na rybníku.', co: 'Každá žába zakváká jiným tónem. Když na ně ťukáš po sobě, hraješ písničku. Když máš i Kluziště, střídají se žáby s ledem po každé vyhrané misi.', ukazky: [], obraz: 'mesto-lavka', vyrez: [0, 0.3, 1] } },
  svetlice3: { dum: 'lamparna', plan: '252A', po: 'svetlice2', cena: { kobalt: 7, cin: 4 }, da: { stroj: { svetlice: 3 } },
    jmeno: ['Světlice 3', 'Světlici 3'], popis: 'Světlicí označíš tři skály. Kanárci na ně poletí postupně.', dar: ['Světlice 3', 'ukáže kanárkům tři skály po sobě'], vNavodu: 'lamparna1',
    karta: { naradi: 'svetlice', ikona: 'stavba-svetlice3', titul: 'SVĚTLICE 3', jak: 'Ťukni dole na světlici a pak na tři skály. Nakonec ťukni na jednu z nich znovu. Tah to nestojí.', co: 'Kanárci je berou v pořadí, v jakém je označíš: nejdřív první skálu, potom druhou a nakonec třetí. Potom začnou znovu.', ukazky: ['svetlice3'], popisky: ['TŘI SKÁLY PO SOBĚ'] } },
  'nastavec-drat': { dum: 'strojovna', rada: 'okenko', plan: '249A', po: 'okenko1', treba: ['blesk1', 'kanarek1'], cena: { kobalt: 8, cin: 4 }, da: { nastavec: 'drathnizda' },
    jmeno: ['Nástavec Drát s hnízdy', 'Nástavec Drát s hnízdy'], popis: 'Kanárek s Bleskem natáhne drát a na obou koncích nechá kanárka.', dar: ['Drát s hnízdy', 'na každém konci drátu zůstane kanárek'],
    karta: { ikona: 'stavba-nastavec-drat', titul: 'DRÁT S HNÍZDY', jak: 'Dej nástavec do okénka. V misi pak přetáhni kanárka na Blesk.', co: 'Kanárek s Bleskem natáhne drát. Na každém konci drátu zůstane jeden kanárek. Ostatní druhy dvojic nástavec nezmění.', ukazky: ['drathnizda'], popisky: ['DVA KANÁRCI ZŮSTANOU'] } },
  rysovna4: { dum: 'rysovna', plan: '252', po: 'rysovna3', cena: { kobalt: 5, cin: 3 }, ceka: 'čtyři překreslené mise R13 až R16',
    jmeno: ['Rýsovna 4', 'Rýsovnu 4'], popis: 'Čtyři staré mise se ti otevřou znovu, teď s vodou a houbami.', dar: ['Rýsovna 4', 'čtyři staré mise s vodou a houbami'],
    karta: { ikona: 'stavba-rysovna4', titul: 'RÝSOVNA 4', jak: 'Vyber si jednu z překreslených misí a zahraj si ji.', co: 'Otevřou se čtyři mise, které už znáš. Jsou překreslené, takže v nich teď najdeš vodu a houby.', ukazky: [], pomer: 0.52, obraz: 'detail-rysovna', vyrez: [0, 0.04, 1] } },
  vez5: { dum: 'vez', plan: '246', po: 'vez4', cena: { kobalt: 7, cin: 3 }, da: { stroj: { vez: 5 } },
    jmeno: ['Těžní věž 5', 'Těžní věž 5'], popis: 'Nad každým sloupcem uvidíš tři příští kameny místo dvou.', dar: ['Těžní věž 5', 'ukáže tři příští kameny místo dvou'], vNavodu: 'vez2',
    karta: { ikona: 'stavba-vez5', titul: 'TĚŽNÍ VĚŽ 5', jak: 'Funguje sama. Než zahraješ tah, podívej se nad desku.', co: 'Nad každým sloupcem vidíš tři kameny, které do něj spadnou jako další. Dřív byly vidět jen dva.', ukazky: [], obraz: 'detail-vez', vyrez: [0, 0, 1] } },
};
// Zakázky jsou z návrhu zóny (docs/navrh/oblast-8.md), rozdělené jako ve čtvrté. Čísla jsou odhad, dokud je nezměří bot na skutečných misích.
const vHoubach = (g) => parseInt(g?.id) >= 225 && parseInt(g.id) <= 256;
const BEZNE = [
  { id: 'kobalt100', kdo: 'Tavič', co: 'Vytěž celkem 100 kusů kobaltu.', dily: 4, kdy: '226', splni: (g, m) => m.pocty?.kobalt >= 100 },
  { id: 'trikotle', kdo: 'Hodinář', co: 'Slož tři různé dvojice s Kotlem, klidně ve víc misích.', dily: 4, kdy: '240', stoji: ['sprahlo3', 'kotel1'], splni: (g, m) => Object.keys(m?.kniha ?? {}).filter((k) => k.split('+').includes('kotel')).length >= 3 }, // čte Knihu dvojic, do ní se zapisuje po výhře
];
export const ZAKAZKY8_NOVE = [
  { id: 'kotel2x', kdo: 'Strojník', co: 'Naplň v jedné misi Kotel dvakrát.', dily: 2, kdy: '228', stoji: 'kotel1', splni: (g) => g?.stat.naplneno >= 2 },
  { id: 'foukskaly', kdo: 'Kovářka', co: 'Rozbij jedním fouknutím pýchavky tři skály.', dily: 2, kdy: '230', splni: (g) => g?.stat.nejFouknutim >= 3 },
  { id: 'tripychavky', kdo: 'Zahradník', co: 'Sfoukni jedním tahem tři pýchavky.', dily: 2, kdy: '232', splni: (g) => g?.stat.nejPychavek >= 3 },
  { id: 'pychavkapadem', kdo: 'Tesař', co: 'Shoď věc na pýchavku, ať vyfoukne výtrusy.', dily: 2, kdy: '234', splni: (g) => g?.stat.pychavekPadem > 0 },
  { id: 'mech12', kdo: 'Lampář', co: 'Rozsviť jedním tahem dvanáct polí mechu.', dily: 4, kdy: '248', splni: (g) => g?.stat.nejRozsviceno >= 12 },
  { id: 'mechtahy', kdo: 'Zahradník', co: 'Vyhraj misi s mechem a nech si aspoň čtyři tahy.', dily: 2, kdy: '250', splni: (g) => !!g?.maMech && g.tahy >= 4 },
];
export const MISTROVSKE8 = [
  { id: 'mHoubaTahy', kdo: 'Hostinský', co: 'Vyhraj v Houbové jeskyni, neber si výrobek a nech si aspoň devět tahů.', splni: (g) => vHoubach(g) && g.tahy >= 9 && !g.vyrobek },
  { id: 'mHoubaVrtaky', kdo: 'Strojník', co: 'Slož v Houbové jeskyni v jedné misi šest vrtáků.', splni: (g) => vHoubach(g) && g.stat.vyrobeno.vrtak >= 6 },
].map((z) => ({ dily: 4, kdy: '231', stoji: 'hostinec3', mistr: true, ...z }));
export const ZAKAZKY8 = [...BEZNE, ...ZAKAZKY8_NOVE, ...MISTROVSKE8];
