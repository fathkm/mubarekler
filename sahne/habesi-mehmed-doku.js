// Hâbeşî Mehmed Ağa Türbesi'nin kaplamaları (tamamı çizim): küfeki, mermer söve, kitabe yerinde kıvrım dal, yosunlu arnavut kaldırımı.
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { dalLevha, genelM, kabartM, parkeB, tekD } from "./bulut-b-ortak.js";

export const R = {
  tas: T_(["#ded3bf", "#d5c9b4", "#e6dccb", "#cbbfa9", "#dbcfba"]), camiT: T_(["#d2c6b4", "#c4b8a5", "#dccfbe"]), derz: renk("#bdb19c"), silme: renk("#ddd2c0"), mermer: T_(["#efece4", "#e6e3da", "#f4f1ea"]), petek: renk("#f0eadd"), kapi: renk("#5b1f12"), demir: renk("#241a18"), siva: renk("#cfc7ba"), tugla: T_(["#a5674f", "#94573f", "#b37a62"]), tuglaD: renk("#c8b9a6"),
  kursun: renk("#5b5c61"), kursunU: renk("#8d939c"), altin: renk("#d6b45e"), bord: T_(["#8b8a7a", "#7b7b6b", "#99978a"]), yol: T_(["#f3f4d8"]), toprak: renk("#4b4232"), cimen: renk("#4a5c2c"), ot: T_(["#57822f", "#6b9639", "#466d27"]), cit: T_(["#4c7a2a", "#628f35", "#3b6322", "#2f531c"]), camK: T_(["#46752f", "#56863a", "#386226"])
};
export const haMalzeme = (cep) => genelM("ha", cep, 2501, (Y) => ({ haLambaC: Mt({ color: "#e9e6da", roughness: 0.35 }), haKitabe: tekD(Y(dalLevha(1024, 512, "#c9cacb", "#9fa2a6", 7))), haParke: kabartM(parkeB(2519, { sira: 22, C: [132, 131, 124], derz: "#4d5535", en: 1.25 }).map(Y), cep) }));
