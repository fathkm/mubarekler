// Hançerli Sultan Türbesi'nin kaplamaları (tamamı çizim): yıpranmış küfeki, damarlı mermer, kaba arnavut kaldırımı, kitabe yerinde dal bezemesi.
import { T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { yipranik } from "./bulut-b13-ortak.js";
import { dalLevha, genelM, kabartM, parkeB, tekD } from "./bulut-b-ortak.js";

export const R = {
  tas: T_(["#c6c1b3", "#bab5a9", "#cfcabd", "#adaa9e", "#c6bca6", "#b7b5ad"]), derz: renk("#8f8778"), kemer: T_(["#cbc6b9", "#bfbaad", "#d2cdc1"]), mermer: T_(["#e2dccf", "#d6cebd", "#e8e3d8"]), duv: T_(["#bebaad", "#b1ada1", "#c8c4b8", "#a3a094", "#bcb4a0", "#abaaa4"]), duvD: renk("#8e8779"),
  demir: renk("#1f2321"), demirK: renk("#2a2f2b"), kursun: renk("#4d5055"), kursunU: renk("#98a1ab"), ic: renk("#b9b2a4"), yol: ["#ffffff"].map((c) => renk(c).map((v) => v * 1.25)), toprak: renk("#4b4135"), ot: T_(["#4f7a2f", "#66903f", "#3f6427"]), levha: renk("#e9e9e6"), kap: renk("#5a6630")
};
export const hsMalzeme = (cep) => genelM("hs", cep, 2701, (Y) => ({ ...yipranik("hs", cep, Y, 2741, { tas: { tarak: 1.25, oyuk: 1.7, kir: 1.4, sari: 0.8 }, leke: { n: 30, guc: 0.5, z: "50,46,40" }, g: 8, sik: 1.4 }), hsKitabe: tekD(Y(dalLevha(1024, 160, "#d8d4cb", "#a8a49b", 9))), hsParke: kabartM(parkeB(2719, { sira: 19, C: [124, 123, 122], derz: "#403f38", en: 1.35, oyn: 0.34 }).map(Y), cep) }), { iz: 1, nem: 1 });
