// Jediný vypínač zkušebního provozu pro celou hru: web, Windows, Android i místní verzi.
// true = hra zapisuje, jak se hraje, a v menu je POSLAT ZÁZNAM. false = nic se nezapisuje, neukládá ani neposílá a v menu nic nepřibude. Do ostrého provozu se přepíná tady a nikde jinde.
export const ZKUSEBNI = true;
// Kam tlačítko záznam pošle: adresa webové aplikace z docs/navod-zaznam.md, začíná https://script.google.com/. Dokud je prázdná, záznam se ukládá a hráč si ho může uložit do souboru. Mail sem nikdy nepatří, repozitář webu je veřejný.
export const ADRESA = 'https://script.google.com/macros/s/AKfycbzRuP34l_hq94V7h-zdGF08mR6WucCHOqJMygNephvUn1UisgshxLokRICJ7P38njT_TA/exec';
export const provoz = () => ({ zkusebni: ZKUSEBNI, adresa: ADRESA, ...globalThis.HLUBINY_PROVOZ }); // HLUBINY_PROVOZ vkládá do stránky jen místní server a testy
