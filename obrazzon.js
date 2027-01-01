// Jak vypadají zóny, které se teprve vyrábějí: mapa, pozadí, závěr a seznam obrázků. Mise, nákupy a výnos mají v priprava.mjs. Zóna bez řádku si vzhled půjčuje od třetí.
// Texty závěrů jsou z docs/navrh/pribeh.md. Mapy vyrábí nastroje/mapy-zon.py, seznam obrázků nastroje/obrazky-zon.py.
import { OBRAZKY_ZON } from './obrazkyzon.js'; import { VETY } from './reci.js'; import { MAPA4 } from './mapa4.js'; import { MAPA5 } from './mapa5.js'; import { MAPA6 } from './mapa6.js'; import { MAPA7 } from './mapa7.js'; import { MAPA8 } from './mapa8.js'; import { MAPA9 } from './mapa9.js'; import { MAPA10 } from './mapa10.js'; import { MAPA11 } from './mapa11.js'; import { MAPA12 } from './mapa12.js'; import { MAPA13 } from './mapa13.js'; import { MAPA14 } from './mapa14.js'; import { MAPA15 } from './mapa15.js'; import { MAPA16 } from './mapa16.js'; import { MAPA17 } from './mapa17.js'; import { MAPA18 } from './mapa18.js';
// zóny, jejichž závěr má dvě malby přes celou obrazovku (konec-<klíč>-sirka a -vyska) jako první dvě; ostatní mají zatím jeden čtverec
const MALBY = new Set(['sloj', 'zatopene', 'led', 'plyn', 'houby', 'zlato', 'les', 'zula', 'draha', 'vyhen', 'magnet', 'pece', 'sklo', 'more', 'krater']);
const radek = (klic, svetlo, mapa, text, slovo, nadpis) => ({ mapa, vzhled: { sirka: `scena-${klic}`, vyska: `mise-vyska-${klic}`, svetlo }, konec: { ...(MALBY.has(klic) ? { malba: `konec-${klic}` } : { motiv: `konec-${klic}` }), text, slovo, nadpis } });
export const OBRAZ_ZON = {
  4: radek('sloj', '#ffe9b8', MAPA4, 'Někdo tu počítal zámky. Všechny si odškrtl.', 'je', 'UHELNÁ SLOJ JE TVOJE'),
  5: radek('zatopene', '#dfe0c0', MAPA5, 'Pod vodou stojí ulice. Na žádné mapě není.', 'voda,', 'ZATOPENÉ SLOJE JSOU TVOJE'),
  6: radek('led', '#e8edf2', MAPA6, 'V ledu vězí zvon. Zvoník tvrdí, že mu žádný nechybí.', 'tma', 'LEDOVÁ STŘÍBRNICE JE TVOJE'),
  7: radek('plyn', '#ffe0b0', MAPA7, 'Dvířka klece jsou otevřená. Někdo pustil kanárka ven.', 'a', 'PLYNOVÉ KAPSY JSOU TVOJE'),
  8: radek('houby', '#a8c4ff', MAPA8, 'Prostřeno pro dva. Druhý hrnek nikdo nepoužil.', 'něco,', 'HOUBOVÁ JESKYNĚ JE TVOJE'),
  9: radek('zlato', '#ffdf9a', MAPA9, 'Kdo tudy utíkal, neměl čas se pro zlato shýbnout.', 'co', 'ZLATÁ ŽÍLA JE TVOJE'),
  10: radek('les', '#e6dcb0', MAPA10, 'Do kmene jsou vyřezaná jména. Jedno někdo vyškrábal.', 'klepe.', 'ZKAMENĚLÝ LES JE TVŮJ'),
  11: radek('zula', '#dfe4f2', MAPA11, 'Někdo tu na klepání odpovídal. Kladivem, celé noci.', 'Kdo', 'ŽULOVÉ ŽEBRO JE TVOJE'),
  12: radek('draha', '#ffe0a8', MAPA12, 'Vlak s kufry stojí tam, kde ho nechali. Nikdy neodjel.', 'otevře,', 'DŮLNÍ DRÁHA JE TVOJE'),
  13: radek('vyhen', '#ffc0a0', MAPA13, 'Páka brány je na naší straně. Zamkli jsme ji my.', 'už', 'RUBÍNOVÁ VÝHEŇ JE TVOJE'),
  14: radek('magnet', '#cdd6ff', MAPA14, 'Celá směna tu zahodila krumpáče a utekla.', 'ji', 'MAGNETOVÁ DUTINA JE TVOJE'),
  15: radek('pece', '#ffdcb8', MAPA15, 'Rozkaz zní: nikoho nepustit. Podepsalo se pod něj celé městečko.', 'nezavře.', 'PECE OBRŮ JSOU TVOJE'),
  16: radek('sklo', '#f3e2c6', MAPA16, 'Na dalším zámku je jiné písmo. A v černém skle se mihla cizí lucerna.', 'Až', 'SOPEČNÉ SKLO JE TVOJE'),
  17: radek('more', '#d8ecf6', MAPA17, 'Voda opadla. Podle čar na skále teprve nedávno.', 'voda', 'PODZEMNÍ MOŘE JE TVOJE'),
  18: radek('krater', '#dfe3ff', MAPA18, 'Od brány sem vede lano. Někdo za něj z druhé strany zatahal.', 'jednou', 'KRÁTER JE TVŮJ'),
};
// co z toho patří do řádku zóny v oblasti.mjs; věty Zvoníka a mapy jsou v reci.mjs
export const obrazZony = (z) => { const o = OBRAZ_ZON[z.cislo], v = VETY[z.cislo]; return { obrazky: OBRAZKY_ZON[z.cislo], ...(o && { ...o, mapa: o.mapa(z.mise), konec: { ...o.konec, ...(v && { cela: v.cela }) } }), ...(v && { zvonik: { uBrany: v.uBrany, potom: v.potom } }) }; };
