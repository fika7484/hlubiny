// Co v obraze městečka přinese jedenáctá oblast: Lanovna, první dům třetí části U řeky, parťák Jonáš a horolezci. Pole popisuje mestecko2.mjs, mestecko3.mjs a mestecko4.mjs. Zapojuje ho řádek zóny v priprava.mjs.
// Místa jsou změřená na obou malbách, terasy ostatních domů má docs/zadani/malba-treti-cast.md. Čísla u kusy a postava jsou odhad, zpřesní se podle kresby domu.
import { CASTI_MESTA } from './mestocasti.js';
export const CAST_U_REKY = CASTI_MESTA.find((q) => q.id === 'ureky'); // malby a místa domů třetí části
export const MESTECKO11 = { cast: 'ureky',
  domy: [
    { id: 'lanovna', klic: 'lanovna1', siroky: true, svetla: [], hlava: 150, jmeno: 'LANOVNA', detail: 'detail-lanovna', postava: { obr: 'remeslnik-lanovkarka', ram: [148, 156, 471, 785] }, kusy: [{ obr: 'dum-lanovna-kolo', stred: [.5, .19], v: .26, toci: 6 }], kdo: 'Lanovkářka', rec: ['Hák přenese ledacos. Strážného ne, ten se drží plotu.', { po: '329', rec: 'Z kabinky se neplive. Pod tebou bydlí Strážný.' }] },
    { id: 'zlata-lod', klic: 'zlata-lod', siroky: true, svetla: [], hlava: 0, jmeno: 'ZLATÁ LOĎ', vlastni: true /* vnitřek přes celou obrazovku kreslí zlatalod.mjs */, kdo: 'Strážný', rec: ['Zatím hlídám pětadvacet prázdných podstavců. Ani jeden se nepokusil utéct.'] },
  ],
  lide: [
    ['lanovkarka', [392, 352, 71], [306, 438, 66], 'nakup:lanovna1', ['Zdravím shora! Počkej, já jsem dole. Po směně si to pletu.', { po: '337', rec: 'Shora jsem počítala komíny. Jeden mi pak zamával.' }]],
    ['jonas', [434, 350, 74], [338, 438, 66], 'nakup:jonas', ['Jednou jsem přitáhl celou horu. No dobře, byl to kopec.']],
    ['horolezci', [1590, 342, 72], [830, 892, 100], 'nakup:horolezci', ['Výhled je nádherný. Svačina zůstala dole.']],
  ],
  visi: ['horolezci'], // nestojí na zemi
  stoupa: { horolezci: { s: 2, v: 3 } }, // o kolik jsou výš po každé další oblasti, nahoře budou v pětadvacáté
  // Deset lamp třetí části, návrh designéra. Do řádku oblasti k nim patří lampy: { kolik: 10, kov: 'titan' }. Stejné číslo na šířku a na výšku je táž lampa, čísla navazují na čtvrtou zónu.
  lampy: { s: [[418, 789, 40, 822], [492, 789, 41, 822], [884, 789, 42, 822], [956, 789, 43, 822], [280, 462, 44, 495], [492, 367, 45, 400], [862, 327, 46, 360], [1150, 502, 47, 535], [1440, 688, 48, 721], [1590, 201, 49, 234]], v: [[440, 1313, 40, 1346], [516, 1313, 41, 1346], /* nad kolejemi */ [884, 1086, 42, 1119], [604, 1157, 43, 1190], [362, 600, 44, 633], [516, 470, 45, 503], [578, 830, 46, 863], [182, 1007, 47, 1040], [700, 1332, 48, 1365], [479, 359, 49, 392]] },
};
// Obrázky zóny pro městečko a nákupy, význam jako v mestecko4.mjs. hak: nářadí na lištu. socha-hornika-zula: žulová socha na návrší, litinovou uprostřed města přinese až zakladatel v patnácté zóně.
export const OBRAZKY_MESTA11 = ['titan', 'hak', 'kabinka', 'schody-reka-sirka', 'schody-reka-vyska', 'dum-lanovna', 'dum-lanovna-kolo', 'detail-lanovna', 'remeslnik-lanovkarka', 'npc-jonas', 'npc-horolezci', 'npc-lanovkarka', 'kabinka-kocour', 'kabinka-svacina', 'kabinka-pan', 'kabinka-holka', 'dum-zlata-lod', 'terasa-zlata-lod-sirka', 'terasa-zlata-lod-vyska', 'detail-zlata-lod', 'detail-zlata-lod-vyska', 'stipaci-klin', 'partak-jonas', 'portret-jonas', 'socha-hornika-zula',
  'stavba-lanovna1', 'stavba-kotel2', 'stavba-lanovka', 'stavba-titanovy-ram', 'stavba-stipaci-klin', 'stavba-socha-hornika', 'stavba-hak2', 'stavba-korunka5', 'stavba-nastavec-zila', 'stavba-zkusebna', 'stavba-schodiste', 'stavba-bomba5', 'stavba-horolezci', 'stavba-termoska', 'stavba-tesarna4', 'stavba-lafeta3'];
