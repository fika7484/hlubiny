// Věty k ekonomice a k misím na 100 %. Znění mají Texty v docs/navrh/texty-ekonomika.md, sem se jen opisuje. Co je ve složených závorkách, doplní dopln().
export const dopln = (veta, co = {}) => veta.replace(/\{(\w+)\}/g, (cele, k) => co[k] ?? cele);
export const VETY_EKONOMIKY = {
  // mapa i karta mise u nepovinné štoly, dokud odměnu nemá; druh podle toho, co štola dává
  stola: {
    planek: 'Ve štole je plánek na {koho}.',
    partak: 'Ve štole na tebe čeká {kdo}.',
    nastavec: 'Ve štole je nástavec {jmeno}.',
    vyrobek: 'Ve štole je výrobek: {jmeno}.',
    dil: 'Ve štole leží díl tajemného stroje.',
    jinde: 'Nikde jinde v dole není.',           // druhý řádek pod kteroukoli z nich, sedí na věc i na parťáka
    mas: 'Odměnu z téhle štoly už máš.',
    // plánek odsud už hráč nepotřebuje, vyšší stupeň má z jiné štoly (stavba.mjs, nahrada)
    nahrada: 'Plánek odsud už nepotřebuješ, máš lepší. Za výhru dostaneš {dilu}.',
    nahradaKarta: ['NÁHRADA ZA PLÁNEK', '{dilu}', 'nahradí kteroukoli surovinu'],
    // řádek s plánkem na kartě před misí: ve štole a v hlavní misi
    predStolou: 'VE ŠTOLE JE PLÁNEK',
    predMisi: 'ZA VÝHRU DOSTANEŠ PLÁNEK',
  },
  // pokyn nad mapou, když jsou všechny mise vyhrané a zbývají pečeti: v zóně, na kterou se hráč dívá, nebo v jiné
  mapa: { zde: '{Oblast}: do sta procent chybí {peceti}', jinde: 'Do {Oblasti} pro {peceti}', jindeBezPadu: '{Oblast}: chybí {peceti}',
    koho: { 1: 'Staré štoly', 2: 'Rezavých chodeb', 3: 'Krystalové dutiny', 4: 'Uhelné sloje', 5: 'Zatopených slojí', 6: 'Ledové stříbrnice', 7: 'Plynových kapes', 8: 'Houbové jeskyně', 9: 'Zlaté žíly' } }, // oblast bez druhého pádu má náhradní větu
  // Strojovna a domy: u nákupu, ke kterému chybí plánek ze štoly
  obchod: 'Plánek leží ve štole {cislo}, {nazev}.',
  // vyhraná mise hraná znovu
  znovu: {
    predem: 'Už vyhráno. Dostaneš jen rudu navíc nebo novou pečeť.',
    nic: 'Výhra, ale bez rudy navíc a bez nové pečeti.',
    vic: 'Výhra, a tentokrát s něčím navíc.', // místo věty o plánku, který přišel už napoprvé
    navic: 'Rekord o {kolik}! To navíc je tvoje.',            // kolik = „3 kusy mědi“, proti nejlepší výhře
    pecet: 'Nová pečeť: {pecet}.',
    hotova: 'Mise je na 100 %. Hraješ už jen pro radost.',
  },
  // mise na 100 %
  mise: {
    nadpis: 'MISE NA 100 %',
    veta: 'Máš všechny její pečeti. Na mapě teď svítí zlatě.',
    chybi: 'Do 100 % chybí: {co}.',                          // co = „plná klec a mistrův úkol“
  },
  // celá oblast na 100 %
  oblast: {
    pocet: 'Zlaté mise: {ma} ze {vsech}',
    posledni: 'Chybí už jen jedna mise na 100 % a soška je tvoje.',
    nadpis: '{OBLAST} NA 100 %',
    veta: 'Všechny mise jsou zlaté. Ve vitríně v Hostinci máš zlatou sošku, kterou nejde koupit.',
    bezHostince: 'Všechny mise jsou zlaté a soška je tvoje. Až postavíš Hostinec, najdeš ji tam ve vitríně.',
    tlacitko: 'UKÁZAT SOŠKU',
  },
  // zlaté sošky ve Vitríně v Hostinci (docs/navrh/zlate-sosky.md), číslo = zóna
  sosky: {
    1: { jmeno: 'Zlatý kanárek', veta: 'Přinesl ho Chovatel. Je to prý jediný kanárek, který mu nikdy neuletí.' },
    2: { jmeno: 'Zlatý vozík', veta: 'Od Výhybkářky. Za celou cestu ani jednou nevykolejil. Nesla ho totiž v náručí.' },
    3: { jmeno: 'Zlatá ladička', veta: 'Od Muzikanta a Brusiče. Jeden vybral ladičku, druhý krystal a každý tvrdí, že to byl jeho nápad.' },
    4: { jmeno: 'Zlatá lucerna', veta: 'Od Lampáře. Třikrát ji zkoušel na noc zhasnout. Až pak si všiml, že je ze zlata.' },
    5: { jmeno: 'Zlatá potápěčská přilba', veta: 'Od Vodařky. Nasadila si ji na hlavu a konečně neslyšela kapat žádný kohoutek.' },
    6: { jmeno: 'Zlatá vločka', veta: 'Od Ledaře. Zapomněl ji přes noc u kamen. Ráno se divil, že z ní není louže.' },
    7: { jmeno: 'Zlatý větrák', veta: 'Od Strojníka. Foukat neumí. Kdo chce vánek, musí kolem něj běhat.' },
    8: { jmeno: 'Zlatá houba', veta: 'Od Zahradníka. Četl jí pohádku na dobrou noc. Usnul u toho on, houba ne.' },
    9: { jmeno: 'Zlatý košík', veta: 'Od Obchodnice. Horník jí za rohlíky zaplatil zlatem. Těžší nákup si domů nesla ona.' },
    10: { jmeno: 'Zlatá rybí kostra', veta: 'Od Horníka. Konečně chytil rybu! Jen ji cestou domů skoro celou snědl.' },
    11: { jmeno: 'Zlatá kabinka', veta: 'Od Posla. Chtěl se v ní svézt u okna. Okna našel dvě, dveře žádné.' },
    za: 'Za oblast {Oblast} na 100 %.',
    prazdne: 'Prázdné místo pro sošku za oblast {Oblast}. Zlaté mise: {ma} ze {vsech}.',
    hostinsky: 'První zlatá soška! Ve vitríně byly sušenky, tak jsem je kvůli ní musel sníst.', // jednou, když přijde první
  },
  // karta, která to vysvětlí jednou, po první dohrané misi pod 100 %
  karta: { titul: 'ZLATÉ MISE', nadpisy: ['JAK NA TO', 'CO ZA TO'],
    jak: 'Získej v misi všechny tři pečeti. Průraz je za výhru, plná klec za všechnu rudu v jednom pokusu.',
    co: 'Mise na mapě zezlátne. Pečeti můžeš sbírat postupně. Za všechny zlaté mise oblasti, i se štolami, dostaneš do vitríny v Hostinci zlatou sošku.',
    popisky: ['VYHRANÁ', 'NA 100 %'] },
};
