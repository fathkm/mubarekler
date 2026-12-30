// Hançerli Sultan Türbesi'nin kaplamaları (tamamı çizim): yıpranmış küfeki, damarlı mermer, kaba arnavut kaldırımı, kitabe yerinde dal bezemesi.
import { T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { dalLevha, genelM, kabartM, parkeB, tekD } from "./bulut-b-ortak.js";

export const R = {
  tas: T_(["#d3c8b2", "#c7bca6", "#dbd1bb", "#bcb19b", "#cdc1a9"]), derz: renk("#a39a8a"), kemer: T_(["#d8ceb8", "#cdc3ad", "#dfd5c0"]), mermer: T_(["#ece8df", "#dfdbd2", "#f3f0e8"]), duv: T_(["#d0c4ac", "#c4b8a1", "#d9ceb8", "#b4a892", "#cabda2"]), duvD: renk("#aaa395"),
  demir: renk("#1f2321"), demirK: renk("#2a2f2b"), kursun: renk("#4d5055"), kursunU: renk("#98a1ab"), ic: renk("#b9b2a4"), yol: ["#ffffff"].map((c) => renk(c).map((v) => v * 1.25)), toprak: renk("#5a4c3b"), ot: T_(["#4f7a2f", "#66903f", "#3f6427"]), levha: renk("#e9e9e6"), kap: renk("#5a6630")
};
export const hsMalzeme = (cep) => genelM("hs", cep, 2701, (Y) => ({ hsKitabe: tekD(Y(dalLevha(1024, 160, "#d8d4cb", "#a8a49b", 9))), hsParke: kabartM(parkeB(2719, { sira: 15, C: [139, 137, 135], derz: "#4b4944", en: 1.15, oyn: 0.26 }).map(Y), cep) }), { iz: 1, nem: 1 });
