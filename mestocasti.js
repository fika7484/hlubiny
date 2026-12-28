// Tabulka částí města. Městečko poroste po částech, každá má vlastní malbu a mezi částmi se přechází tažením do strany nebo šipkou u kraje. Nová část = nový řádek tady a dvě malby.
//   id: pod čím na ni ukazují domy, lampy a nákupy · jmeno: co se hráči ukáže při přechodu; nesmí prozradit příběh, tedy žádná půlka ani druhé město · od: od které oblasti je vidět, dřív o ní hráč neví. Na žádné stavbě nezávisí.
//   obraz: malba na šířku (s, 1672 × 941) a na výšku (v, 941 × 1672) · zacatek: totéž rozbořené, má ho jen první část, protože její domy jsou namalované přímo v obraze
//   mista: kde v obraze stojí domy a jejich štítky, { s: { dům: { obr, ram, stitek, obrys } }, v: … }. Dům, který tu žádná část nemá, stojí v první; jeho místo je v mestecko.mjs nebo mestecko2.mjs.
// Další pole (lampy, kouř, lidé) mají soubory mestecko<číslo>.mjs, do jiné než první části je pošle jejich pole cast. Věc na ulici má místo přímo u nákupu: misto: { cast, s: [x, y nohou, výška], v: …, obr }. U krajů malby nechat 150 bodů volných, jsou tam šipky.
export const CASTI_MESTA = [
  { id: 'uveze', jmeno: 'U věže', od: 1, obraz: { s: 'mesto', v: 'mesto-vyska' }, zacatek: { s: 'mesto-zacatek', v: 'mesto-zacatek-vyska' } },
  { id: 'zalavkou', jmeno: 'Za lávkou', od: 3, obraz: { s: 'mesto-lavka', v: 'mesto-lavka-vyska' } }, // sedm prázdných teras; malby leží v hra/grafika/oblast3 a do vydání se přibalí, až třetí oblast bude
];
export const poradiCasti = (id) => Math.max(0, CASTI_MESTA.findIndex((c) => c.id === id)); // neznámá nebo chybějící část = první, nic se neztratí
export const castDomu = (dum) => Math.max(0, CASTI_MESTA.findIndex((c) => c.mista?.s?.[dum] || c.mista?.v?.[dum]));
