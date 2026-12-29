// Hacı Ahmed Paşa Türbesi (Üsküdar, Doğancılar): renkler ve kaplamalar (tamamı çizim). Dayanak: Commons'taki serbest lisanslı fotoğraf.
import { T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { sekizMalzeme } from "./sekiz-ortak.js";

export const R = {
  tas: T_(["#cdb8a8", "#c9b4a4", "#d1bcac", "#c5b0a0", "#ccb6a5", "#d2beac"]), harc: renk("#a39385"), silme: renk("#c6b1a1"), alinlik: T_(["#dcd3cf", "#d5ccc8"]), sove: T_(["#d6ccc6", "#cfc5bf", "#dcd3cd"]), petek: renk("#d9cdc3"),
  kursun: renk("#98a0ab"), kursunK: renk("#50565e"), demir: renk("#26332f"), duvar: T_(["#dac8b3", "#d5c2ac", "#dfcebb", "#d0bda7"]), har: T_(["#a39b92", "#ada59c", "#98908a"]), mezar: T_(["#b3aba5", "#a7a09b", "#beb6af", "#9d9793"]), mermer: T_(["#beb7b0", "#b5aea7"]),
  ot: T_(["#6d8038", "#839144", "#566b2e", "#a3984f"]), kuru: T_(["#b59d6a", "#a68c58", "#c4ae7c"]), cicek: T_(["#e2cf2e", "#d4bd22"]), toprak: renk("#75675a"), kirmizi: renk("#a81f26"), levha: renk("#e6d9d2"), sivali: T_(["#d8cbb6"]), kiremit: T_(["#a45b41", "#b06a4c", "#97523b"]), citle: renk("#26352b")
};
export const haMalzeme = (cep) => sekizMalzeme("ha", cep, 1584, { guc: 1.35, mermer: "#f0eeec", damar: 1.3 });
