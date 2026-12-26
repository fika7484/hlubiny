// Příběh Brána nad městečkem: texty úvodu, konce oblastí a řeči lidí. Celý návrh i s rozuzlením je v docs/navrh/pribeh.md. Bez obrazu a ukládání.
export const UVOD = [
  'Nad městečkem stojí brána, starší než všechny domy. Před dvaceti lety jedné noci zhasla, důl ztichl a kdo mohl, odešel.',
  'Teď z ní každou noc zní klepání. Pokaždé přesně pětadvacetkrát. Tolik má brána dílků a ke každému patří jeden zámek v hlubině.',
  'Vracíš se s jediným strojem, který se ještě hýbe. Je to starý důlní bagr. Zatím umí jen jezdit a tlačit.',
  'V dole leží měď, plánky i součástky. Postav z nich městečko znovu, probij se k zámkům a zjisti, kdo klepe.',
];
// Konec oblasti: po porážce jejího strážního stroje jeden obraz (menu-konec-1, …), krátký text a slovo ze zámku. Pořadí v seznamu = číslo oblasti.
export const KONCE = [
  { mise: 'B1', text: 'Na bráně svítí první dílek. Té noci zaklepala čtyřiadvacetkrát.', slovo: 'Neotvírejte.' },
  { mise: 'B2', text: 'Za vraty visel kabát vrátného. Dvacet let si pro něj nikdo nepřišel.', slovo: 'Za' },
];
export const obrazKonce = (i, naVysku) => `menu-konec-${i + 1}${naVysku ? '-vyska' : ''}`, konecMise = (id) => KONCE.findIndex((k) => k.mise === id);
// první dohraná oblast, jejíž obraz hráč ještě neviděl; -1 = žádná
export const dluznyKonec = (hotovo, videne) => KONCE.findIndex((k, i) => hotovo[k.mise] && !videne?.[i + 1]);
// Vzkaz na bráně: 25 zámků, u dohraných oblastí je slovo, u ostatních null. Kolik jich chybí, tolikrát brána zaklepe.
export const ZAMKU = 25, vzkaz = (hotovo) => Array.from({ length: ZAMKU }, (_, i) => KONCE[i] && hotovo[KONCE[i].mise] ? KONCE[i].slovo : null), nalezeno = (hotovo) => vzkaz(hotovo).filter(Boolean).length;
export const zbyva = (n) => n === 0 ? 'Všechny zámky jsou otevřené.' : n === 1 ? 'Zbývá poslední zámek.' : n < 5 ? `Zbývají ${n} zámky.` : `Zbývá ${n} zámků.`;
// Řeč podle postupu: text platí pořád, seznam po koncích oblastí [na začátku, po první, po druhé, …]; chybějící znamená beze změny.
export const recTed = (rec, hotovo) => { if (!Array.isArray(rec)) return rec; let r = rec[0]; KONCE.forEach((k, i) => { if (hotovo[k.mise] && rec[i + 1]) r = rec[i + 1]; }); return r; };
