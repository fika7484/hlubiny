// Náhrady za obrázky městečka, které ještě nejsou nakreslené. Jediné místo, kde se nahrazují: jméno, které hra chce → hotový obrázek, který se zatím ukáže, třeba 'stavba-sonar3': 'stavba-sonar2'.
// Až relace Obrázky soubor dodá, smaže se tady jeho řádek (a obrázek ze složky oblasti přijde do pole obrazky v oblasti.mjs). Hlídá to test. Dnes nic nechybí.
export const NAHRADY = {};
export const nahrada = (n) => NAHRADY[n] ?? n;
