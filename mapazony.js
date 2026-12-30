// Společné složení mapy pro zóny od čtvrté dál: všechny mají stejnou šachtu, pět úseků a poslední misi v šachtě pod branou. Čím se liší, je v mapa<číslo>.mjs.
//   popredi: [skála vpravo, skála vlevo] · zatka a brana: obrázky v šachtě · dno: co je vidět pod posledním úsekem, dokud zóna níž není otevřená · ztmaveni: čím se násobí zavřené jeskyně · zare: barva světla kolem brány, bez ní tyrkysová
const VYSKY = [394, 954, 1534, 2014, 2654, 3164, 3654, 4164]; // kde stojí skály v popředí, vpravo a vlevo na střídačku
export function mapaZony(z, mise) {
  const jsou = mise.filter((m) => z.mista[m.id]), posledni = jsou.filter((m) => !m.stola).at(-1).id, sachta = Object.values(z.mista).filter((r) => r[1] === 335).at(-1).slice(1), useku = Math.max(...jsou.map((m) => z.mista[m.id][0])), mista = Object.fromEntries(Object.entries(z.mista).filter(([id]) => jsou.some((m) => m.id === id)));
  mista[posledni] = [useku, ...sachta]; const useky = z.useky.slice(0, useku);
  return { useky, tunely: true, mista, polohy: {}, dno: z.dno, ztmaveni: z.ztmaveni, zare: z.zare, zatka: [z.zatka, 206], brana: [z.brana, 218], popredi: VYSKY.map((y, i) => [z.popredi[i % 2], i % 2 ? 'l' : 'p', y]).filter(([, , y]) => y < useku * 941 - 300), lampy: useky.map(() => []) };
}
