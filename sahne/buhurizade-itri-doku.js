// Buhûrîzâde Itrî'nin kabrinin kaplamaları (tamamı çizim): yağmur izli mermer, kırmızı ve gri kilit parke, eski döşeme taşı.
import { T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { genelM, kabartM, parkeB } from "./bulut-b-ortak.js";

export const R = {
  mermer: T_(["#d9d2c2", "#c9c1ae", "#e0dacb"]), mermerK: T_(["#a9a393", "#9a9484", "#b4ae9f"]), silme: renk("#b9b09b"), demir: renk("#36513f"), levha: renk("#2b2a2c"), tas: T_(["#a9a493", "#9a9584", "#b5b09f"]), duvar: T_(["#a59c8a", "#968d7b", "#b3aa97"]), duvarD: renk("#7d7565"),
  yol: T_(["#f2efea"]), teneke: T_(["#b9c1c8", "#a4adb5", "#c9d0d6"]), pas: renk("#6d3527"), direk: renk("#17181b"), toprak: renk("#4a4032"), ot: T_(["#35632a", "#477a33", "#284f20"]), otA: T_(["#437a2f", "#58913b", "#315f25"]), beton: renk("#c3bdb0")
};
export const itMalzeme = (cep) => genelM("it", cep, 2801, (Y) => ({ itParke: kabartM(parkeB(2811, { sira: 13, C: [150, 145, 142], derz: "#6d675f", en: 1.9, oyn: 0.14 }).map(Y), cep), itKizil: kabartM(parkeB(2813, { sira: 13, C: [152, 118, 112], derz: "#6d5f5a", en: 1.9, oyn: 0.14 }).map(Y), cep) }), { goz: 0.7, iz: 1.1, nem: 1 });
