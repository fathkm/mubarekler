// Rum Mehmed Paşa Türbesi (Üsküdar): renkler ve kaplamalar (tamamı çizim). Dayanak: Ahmet Yurtbakan'ın Commons'taki fotoğrafı (10.10.2025, CC BY-SA 4.0).
import { doku } from "./dokular.js";
import { T_ } from "./bursevi-hayrani-doku.js";
import { levhaM } from "./cimcime-ortak.js";
import { soMalzeme } from "./surici-orgu.js";
import { tasYuz } from "./hazire-tas-ortak.js";
import { renk } from "./yapi.js";
import { kufekiT, kufekiM, mermerM, gecmeT } from "./pasa-ortak.js";
import { asinT } from "./bulut-a-tas.js";

export const R = {
  tas: T_(["#beb7ac", "#b3aca3", "#c6beb3", "#aaa39b", "#b9b1a6", "#beb4a8", "#b4ada4", "#c9c0b4"]), yeni: T_(["#ddd4c7", "#d6cdc0", "#e0d8cc"]), harc: renk("#bdb5aa"), silme: renk("#d2c9bd"), pano: renk("#d6cdc2"), sove: renk("#d3cabf"), petek: renk("#ddd5ca"), mer: T_(["#c9c6c0", "#bfbcb6", "#d0cdc7"]),
  kursun: renk("#b3c6c6"), kursunK: renk("#3e444b"), demir: renk("#241f1c"), ahsap: renk("#8a4526"), kapi: renk("#5a3220"), beton: renk("#b7b4ae"), yol: renk("#c0bdb6"),
  moloz: T_(["#a98572", "#9a7565", "#b8937e", "#8c6a5d", "#ad8b78", "#c0a48f"]), molozH: renk("#a5907e"), harp: renk("#b9ad9d"), alcak: T_(["#b7a598", "#ab998c", "#c2b2a4"]), mezar: T_(["#a5a196", "#98948a", "#b1ada2"]), korku: renk("#25292b"),
  cim: T_(["#34491f", "#3e5426", "#2c401a", "#4a5f2d"]), ot: T_(["#4a6a2c", "#567634", "#3d5822", "#66823e"]), cali: T_(["#35502f", "#41603a", "#2b452a", "#56734b"]), toprak: renk("#344316"), sarm: T_(["#3f5a2c", "#4f6b36", "#35502a", "#6d7a3c"]), sari: T_(["#a08a3e", "#8d7a3a", "#6f7a34"])
};
export const rmMalzeme = (cep) => soMalzeme("rm", cep, 1471, (Y) => { const m = doku(Y(kufekiT(1472)), { tam: true }); return { rmTas: kufekiM(doku(Y(asinT(1472)), { tam: true })), rmDuz: kufekiM(m), rmMermer: mermerM(Y, 1473, "#efedea", 0.9), rmKanat: levhaM(gecmeT(320, 640, 1474, "#2b1710", [112, 64, 40]), cep, { roughness: 0.7 }), ...tasYuz("rm", cep) }; });
