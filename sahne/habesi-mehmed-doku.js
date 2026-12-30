// Hâbeşî Mehmed Ağa Türbesi'nin kaplamaları (tamamı çizim): küfeki, mermer söve, kitabe yerinde kıvrım dal, yosunlu arnavut kaldırımı.
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { dalLevha, genelM, izM, kabartM, parkeB, tekD } from "./bulut-b-ortak.js";
import { kabukT, yipranik } from "./bulut-b13-ortak.js";

export const R = {
  tas: T_(["#e8dfcd", "#dfd5c2", "#efe6d5", "#d3c8b3", "#e2d2b4", "#d8d0c2", "#e6dbc6"]), camiT: T_(["#d2c6b4", "#c4b8a5", "#dccfbe"]), derz: renk("#a59c8b"), silme: renk("#ddd2c0"), mermer: T_(["#f0ebdf", "#e7e2d4", "#f4f0e5"]), petek: renk("#f0eadd"), kapi: renk("#6a2414"), demir: renk("#241a18"), siva: renk("#cfc7ba"), tugla: T_(["#a5674f", "#94573f", "#b37a62"]), tuglaD: renk("#c8b9a6"),
  kursun: renk("#5b5c61"), kursunU: renk("#8d939c"), kursunK: T_(["#74675f", "#7d6d5e"]), altin: renk("#d6b45e"), bord: T_(["#93906f", "#86845f", "#a09c80"]), kuru: T_(["#b9a071", "#a08457", "#cdb98e"]), yol: T_(["#f3f4d8"]), toprak: renk("#4b4232"), cimen: renk("#5d7a30"), ot: T_(["#6c9c36", "#82ae44", "#56842c"]), cit: T_(["#5c8a30", "#79a43e", "#47732a", "#3a6222", "#8fb04a"]), camK: T_(["#557f33", "#6b9440", "#41692a"])
};
export const haMalzeme = (cep) => genelM("ha", cep, 2501, (Y) => ({ ...yipranik("ha", cep, Y, 2541, { tas: { kir: 0.9, oyuk: 0.9 }, leke: { n: 20, guc: 0.62, z: "58,52,44" } }), haYosunL: izM(Y(kabukT(2551, { z: "84,112,34", n: 34, guc: 1.25 }))), haLambaC: Mt({ color: "#e9e6da", roughness: 0.35 }), haKitabe: tekD(Y(dalLevha(1024, 512, "#d3d4d5", "#bcbec1", 7))), haParke: kabartM(parkeB(2519, { sira: 24, C: [136, 135, 130], derz: "#5f7034", en: 1.05, oyn: 0.3 }).map(Y), cep) }));
