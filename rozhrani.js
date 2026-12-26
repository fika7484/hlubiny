// Rámy, panely a ikony hry jako samostatné obrázky (hra/grafika/rozhrani). Pozadí misí je bez nich, takže jde vyměnit, aniž by se sáhlo na rozhraní, a naopak.
// kousek: místo v rozvržení na šířku [x, y, šířka, výška]; z týchž míst je z původní scény vystřihl nastroje/rozhrani.py
export const KUSY = {
  'r-ram': [428, 42, 795, 738], 'r-lista': [586, 818, 500, 104], 'r-titulek': [620, 2, 432, 46], 'r-hlavni-tlacitko': [1294, 832, 360, 82],
  'r-panel-hlava': [48, 77, 320, 187], 'r-panel-tahy': [48, 273, 320, 84], 'r-panel-suroviny': [48, 367, 320, 168], 'r-panel-cil': [48, 549, 320, 143], 'r-panel-moduly': [1290, 524, 342, 141], 'r-panel-naklad': [1290, 674, 342, 83],
  'r-ramecek': [50, 79, 315, 183], 'r-tlacitko-stred': [1392, 834, 200, 78], 'r-tlacitko-okraj': [1623, 834, 30, 78], 'r-okenko': [1317, 565, 83, 80],
  'r-hloubka': [84, 116, 50, 40], 'r-oblast': [70, 188, 64, 66], 'r-tahy': [72, 290, 34, 48], 'r-med': [78, 378, 54, 42], 'r-kov': [74, 425, 62, 48], 'r-krystal': [74, 475, 56, 50], 'r-svitek': [60, 564, 120, 110], 'r-bedna': [1312, 704, 64, 44], 'r-sipka': [1330, 852, 42, 36],
  'r-vrtak': [1326, 576, 64, 58], 'r-sonar': [1428, 576, 64, 58], 'r-naloz': [1529, 576, 64, 58], 'r-krumpac': [628, 832, 76, 74], 'r-bomba': [783, 832, 76, 74], 'r-dynamit': [944, 832, 76, 74],
};
// obrys, podle kterého má kousek průhledné okolí: osmiúhelník [vlevo, nahoře, vpravo, dole, zkosení], u rámu desky celý mnohoúhelník
export const OBRYSY = {
  'r-panel-hlava': [50.5, 79.5, 365, 262, 10], 'r-panel-tahy': [50.5, 276, 365, 354.5, 10], 'r-panel-suroviny': [50.5, 369, 365, 532, 10], 'r-panel-cil': [50.5, 551, 365, 690, 10], 'r-panel-moduly': [1292, 526, 1629.5, 662.5, 10], 'r-panel-naklad': [1292, 676.5, 1629.5, 754.5, 10],
  'r-lista': [588, 821, 1084, 919, 16], 'r-hlavni-tlacitko': [1297, 836, 1651, 909, 24], 'r-titulek': [695, 7, 977, 42, 17], 'r-okenko': [1318, 566, 1399, 644, 10],
  'r-ram': [[429.5, 66], [450, 42], [524.5, 42.5], [530, 50], [1088, 50], [1095, 43.5], [1200.5, 42], [1222.5, 66], [1222.5, 159], [1213, 168], [1212, 317], [1219.5, 320], [1219.5, 354], [1213, 359], [1213.5, 618], [1222, 627], [1222, 751], [1196.5, 779], [1095, 779], [1090, 773], [569, 773], [563, 779], [457, 779], [429, 751], [429, 627], [440, 617], [440, 360], [434, 354], [434, 322], [440, 317], [440, 168], [429, 159]],
};
// ikony, které v panelech nahrazuje hra: pod nimi nechá skript prázdnou plochu panelu
export const V_PANELU = { 'r-panel-hlava': ['r-hloubka', 'r-oblast'], 'r-panel-tahy': ['r-tahy'], 'r-panel-suroviny': [[74, 376, 276, 150]], 'r-panel-cil': ['r-svitek', [186, 615, 164, 11]], 'r-panel-moduly': [[1312, 562, 296, 88]], 'r-panel-naklad': ['r-bedna'], 'r-lista': [[620, 826, 108, 85], [782, 826, 108, 85], [943, 826, 108, 85]] };
export const jmenaRozhrani = Object.keys(KUSY);
export const kus = (cx, OBR, n, x = KUSY[n][0], y = KUSY[n][1], w = KUSY[n][2], h = KUSY[n][3]) => { if (OBR[n]) cx.drawImage(OBR[n], x, y, w, h); };
