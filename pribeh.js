// Příběh Brána nad městečkem: texty úvodu, konce oblastí a řeči lidí. Celý návrh i s rozuzlením je v docs/navrh/pribeh.md. Bez obrazu a ukládání.
import { OBLASTI } from './oblasti.js';
export const UVOD = [
  'Nad městečkem stojí brána, starší než všechny domy. Před dvaceti lety jedné noci zhasla, důl ztichl a kdo mohl, odešel.',
  'Teď z ní každou noc zní klepání. Pokaždé přesně pětadvacetkrát. Tolik má brána dílků a ke každému patří jeden zámek v hlubině.',
  'Vracíš se s jediným strojem, který se ještě hýbe. Je to starý důlní bagr. Vrták má zaseknutý, zatím jen jezdí a tlačí.',
  'V dole leží měď, plánky i součástky. Postav z nich městečko znovu, probij se k zámkům a zjisti, kdo klepe.',
];
// Konec oblasti: po porážce jejího strážního stroje jeden obraz (menu-konec-1, …), krátký text a slovo ze zámku. Texty jsou v tabulce oblastí (oblasti.mjs).
export const KONCE = OBLASTI.map((o) => ({ mise: `B${o.cislo}`, text: o.konec.text, slovo: o.konec.slovo }));
export const obrazKonce = (i, naVysku) => OBLASTI[i].konec.malba ? `${OBLASTI[i].konec.malba}-${naVysku ? 'vyska' : 'sirka'}` : `menu-konec-${i + 1}${naVysku ? '-vyska' : ''}`, konecMise = (id) => KONCE.findIndex((k) => k.mise === id);
// první dohraná oblast, jejíž obraz hráč ještě neviděl; -1 = žádná
export const dluznyKonec = (hotovo, videne) => KONCE.findIndex((k, i) => hotovo[k.mise] && !videne?.[i + 1]);
// Vzkaz na bráně: 25 zámků, u dohraných oblastí je slovo, u ostatních null. Kolik jich chybí, tolikrát brána zaklepe.
export const ZAMKU = 25, vzkaz = (hotovo) => Array.from({ length: ZAMKU }, (_, i) => KONCE[i] && hotovo[KONCE[i].mise] ? KONCE[i].slovo : null), nalezeno = (hotovo) => vzkaz(hotovo).filter(Boolean).length;
export const zbyva = (n) => n === 0 ? 'Všechny zámky jsou otevřené.' : n === 1 ? 'Zbývá poslední zámek.' : n < 5 ? `Zbývají ${n} zámky.` : `Zbývá ${n} zámků.`;
// Řeč podle postupu: text platí pořád, seznam začíná větami po koncích oblastí [na začátku, po první, po druhé, …]; chybějící znamená beze změny.
// Za ně patří řeči po jednotlivých misích { po: '65', rec: '…' }, po strážním stroji { po: 'B3', … }. Platí poslední v seznamu, na kterou už došlo, proto se píšou v pořadí hráče a po nich už jen další { po }.
// Řeč vázaná na první misi oblasti platí od první výhry v té oblasti, i když hráč začal druhou misí a první nechal na potom.
const doslo = (po, hotovo) => !!hotovo[po] || (/^\d+$/.test(po) && po % 32 === 1 && Object.keys(hotovo).some((id) => parseInt(id) > po && parseInt(id) < +po + 32));
// stoji = co hráč postavil: řeč s polem nakup přijde až po zaplacení té věci; bez stoji se na to nehledí
export const recTed = (rec, hotovo, stoji = null) => !Array.isArray(rec) ? rec : rec.reduce((r, q, i) => !q ? r : q.po ? (doslo(q.po, hotovo) && (!q.nakup || !stoji || stoji[q.nakup]) ? q.rec : r) : !i || hotovo[KONCE[i - 1]?.mise] ? q : r, null);
