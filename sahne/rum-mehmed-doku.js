// Rum Mehmed Paşa Türbesi (Üsküdar): renkler ve kaplamalar (tamamı çizim). Dayanak: Ahmet Yurtbakan'ın Commons'taki fotoğrafı (10.10.2025, CC BY-SA 4.0).
import { doku } from "./dokular.js";
import { T_ } from "./bursevi-hayrani-doku.js";
import { levhaM } from "./cimcime-ortak.js";
import { soMalzeme } from "./surici-orgu.js";
import { tasYuz } from "./hazire-tas-ortak.js";
import { renk } from "./yapi.js";
import { kufekiT, kufekiM, mermerM, gecmeT } from "./pasa-ortak.js";

export const R = {
  tas: T_(["#b3aca0", "#aea79b", "#b7b0a4", "#aaa398", "#b1a99c", "#b5ada0", "#ada598", "#bab2a5"]), yeni: T_(["#beb8ae", "#b9b3a9", "#c2bcb2"]), harc: renk("#95908a"), silme: renk("#b3aea6"), pano: renk("#b9b4ab"), sove: renk("#b5b0a7"), petek: renk("#c3beb4"), mer: T_(["#c9c6c0", "#bfbcb6", "#d0cdc7"]),
  kursun: renk("#8fa0a6"), kursunK: renk("#3e444b"), demir: renk("#241f1c"), ahsap: renk("#8a4526"), kapi: renk("#5a3220"), beton: renk("#b7b4ae"), yol: renk("#c0bdb6"),
  moloz: T_(["#a88f7c", "#9c8372", "#b59f8b", "#94796a", "#ab9684", "#bda995"]), molozH: renk("#a5907e"), harp: renk("#b9ad9d"), alcak: T_(["#b7a598", "#ab998c", "#c2b2a4"]), mezar: T_(["#a5a196", "#98948a", "#b1ada2"]), korku: renk("#25292b"),
  cim: T_(["#34491f", "#3e5426", "#2c401a", "#4a5f2d"]), ot: T_(["#4a6a2c", "#567634", "#3d5822", "#66823e"]), cali: T_(["#3d5a34", "#4b6b3d", "#33502f", "#5b7a48"]), sari: T_(["#a08a3e", "#8d7a3a", "#6f7a34"])
};
export const rmMalzeme = (cep) => soMalzeme("rm", cep, 1471, (Y) => { const m = doku(Y(kufekiT(1472)), { tam: true }); return { rmTas: kufekiM(m), rmDuz: kufekiM(m), rmMermer: mermerM(Y, 1473, "#efedea", 0.9), rmKanat: levhaM(gecmeT(320, 640, 1474, "#2b1710", [112, 64, 40]), cep, { roughness: 0.7 }), ...tasYuz("rm", cep) }; });
