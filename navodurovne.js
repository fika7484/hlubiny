// Karty návodu podle toho, co hráč opravdu vlastní: BLESK, VRTÁK, NÁLOŽ, PRACH a BOMBA (rozhodnutí Řízení z 30. 12. 2026). Texty drží továrna Texty, do návodu je zapojuje navod.mjs.
// kartaUrovne(tema, s) vrátí jednu kartu místo dnešní řady starých stupňů. s = g.stroj, tedy klíče jako v jadro.mjs. Věty se skládají, takže nový stupeň přidá jeden řádek.
// od = nákup, ze kterého si karta vezme ukázky; popisek patří ke druhé z nich, když jsou dvě. null = zůstává dnešní karta.
const ma = (s, k) => s[k] ?? 0, RAN = [null, 'jednu ránu', 'dvě rány', 'tři rány', 'čtyři rány'];
const dohromady = (...v) => v.filter(Boolean).join(' ');

const vrtak = (s) => { const v = ma(s, 'vrtak'), n = v >= 5 ? 4 : Math.min(3, v); if (!n) return null; return { titul: 'VRTÁK',
  jak: 'Slož čtyři stejné kameny v řadě. Nad sebou dají vrták do stran, vedle sebe vrták nahoru a dolů.',
  co: dohromady(ma(s, 'vrtak') >= 4 ? 'Ťukni na něj dvakrát, mezitím smíš označit, kde má zahnout.' : 'Ťukni na něj dvakrát, nebo ho potáhni na sousední pole.',
    `Dojede ${ma(s, 'tyc') ? 'až na kraj desky' : n === 1 ? 'až tři pole na každou stranu' : 'až pět polí na každou stranu'} a skále dá ${RAN[n]}${n >= 3 ? ', na konci i skalám vedle' : ''}. Skála, která to vydrží, ho zastaví${ma(s, 'ostri') ? ' a zbude jí jediná rána' : ''}.`,
    ma(s, 'tepla') && 'Led a řetězy cestou rozbije.', ma(s, 'pily') && 'Pily dají ránu i podél dráhy.'),
  od: v >= 5 ? 'vrtak5' : v >= 4 ? 'vrtak4' : n === 3 ? 'vrtak3' : ma(s, 'tyc') ? 'tyc' : n === 2 ? 'vrtak2' : 'vrtak1' }; };

const naloz = (s) => { const n = ma(s, 'naloz'); if (!n) return null; const tvar = n >= 3 ? 'do čtverce 5 × 5 polí, jen do rohů nedosáhne' : ma(s, 'prach') ? 'do čtverce 3 × 3 pole, i do rohů' : 'do kříže: nahoru, dolů a do stran'; return { titul: 'NÁLOŽ',
  jak: 'Slož tvar L nebo T: tři kameny vodorovně a tři svisle, které se potkají v jednom poli.',
  co: dohromady(`Ťukni na ni dvakrát. Vybuchne ${tvar}.`, `Skále i vratům dá ${RAN[n >= 5 ? 4 : n >= 4 ? 3 : Math.min(2, n)]}.`, n >= 4 && 'Kameny z okraje odhodí o pole dál.', n >= 5 && 'Sud nebo nálož zapálí, i když leží o pole dál.',
    ma(s, 'nepromokavy') && (n >= 3 ? 'Vybuchne i ve vodě.' : 'Vybuchne i ve vodě, tam do čtverce 5 × 5 polí bez rohů.')),
  od: n >= 5 ? 'naloz5' : n >= 4 ? 'naloz4' : n === 3 ? 'naloz3' : ma(s, 'nepromokavy') ? 'nepromokavy-prach' : ma(s, 'prach') ? 'prach' : n === 2 ? 'naloz2' : 'naloz1' }; };

const blesk = (s) => { const n = ma(s, 'blesk'); if (!n) return null; /* kdo ho skládat neumí, má dál kartu zaklad-blesk */ return { titul: 'BLESK',
  jak: 'Jednou výměnou udělej dvě trojice. Když druhá vznikne až po pádu kamenů, Blesk nevznikne.',
  co: dohromady(n >= 4 ? `Udeří do osmi skal nebo vrat z celé desky a každé dá ${RAN[n >= 5 ? 4 : 3]}. Začne u těch, které drží věci, potom bere nejtvrdší.${n >= 5 ? ' Nakonec udeří ještě jednou do té první.' : ''}` : `Udeří do ${n >= 2 ? 'pěti' : 'tří'} nejtvrdších skal nebo vrat${n === 3 ? ' z celé desky' : ', které má do tří polí kolem sebe,'} a každé dá ${RAN[n]}.`,
    'Za dvě trojice naráz dostaneš i tah zpět, nejvýš čtyřikrát za misi.', ma(s, 'dvojice') < 2 && 'Do dvojice s jiným power-upem ho spojí až Spřáhlo 2.'),
  od: `blesk${Math.min(5, n)}` }; };

const bomba = (s) => { const n = ma(s, 'bomba') || 1, barva = n >= 4; return { titul: 'BOMBA',
  jak: barva ? 'Ťukni dole na bombu, pak dvakrát na pole desky a vyber barvu. Tah to nestojí.' : 'Ťukni dole na bombu a pak dvakrát na místo, kam má dopadnout. Tah to nestojí.',
  co: dohromady(`Skále i vratům ve čtverci 3 × 3 pole dá ${RAN[barva ? 3 : Math.min(2, n)]}.`, barva && 'Zbudou po ní až tři kameny vybrané barvy.',
    n >= 3 && 'Můžeš ji položit i na power-up. Pojede s ním a vybuchne tam, kde dojede nebo doletí.'),
  od: ['pracharna1', 'pracharna1', 'bomba2', 'bomba3', 'bomba4'][Math.min(4, n)] }; };

// PRACH: kdo Nepromokavý prach nemá, vidí dnešní kartu novinka-mokryPrach beze změny.
const prach = (s) => ma(s, 'nepromokavy') ? { titul: 'PRACH VE VODĚ', nadpisy: ['CO VYBUCHNE', 'CO FUNGUJE DÁL'],
  jak: 'Nálož díky Nepromokavému prachu vybuchne i ve vodě. Bomba, dynamit ani sud pod vodou nevybuchnou.',
  co: 'Vrták, sonar, Blesk i kanárek fungují i pod vodou, jen je tam nepřetáhneš. U sonaru s volbou barvy vyber barvu a ťukni na ni znovu.',
  popisky: ['NÁLOŽ VYBUCHNE I VE VODĚ', 'VRTÁK JEDE I VE VODĚ'], od: ['nepromokavy', 'vrtakVeVode'] /* tady přímo ukázky */ } : null;

export const kartaUrovne = (tema, s) => ({ vrtak, naloz, blesk, bomba, prach })[tema](s);

// Kdo koupil Zvon bez Spřáhla nebo Jemný prach bez Nálože: jedna věta na konec textu „co“ na kartě té věci, dokud druhý nákup nestojí. Potom zmizí.
export const CEKA_NA = {
  zvonice1: { chybi: 'dvojice1', veta: 'Zazvoní, až postavíš Spřáhlo.' },
  zvon2: { chybi: 'dvojice1', veta: 'Zazvoní, až postavíš Spřáhlo.' },
  prach: { chybi: 'naloz1', veta: 'Nálož zatím neumíš složit, nejdřív ji odemkni ve Strojovně.' },
};
// Co karta tématu sama popisuje, tedy klíče stroje. Nákup, který dává jen tohle, už v tématu vlastní stránku nemá; co přibude jinam, řadí se za ni.
export const POPISUJE = { vrtak: ['vrtak', 'tyc', 'tepla', 'pily', 'ostri'], naloz: ['naloz', 'prach', 'nepromokavy'], blesk: ['blesk'], bomba: ['bomba'], prach: ['nepromokavy'] };
