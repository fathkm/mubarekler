// Siyavuş Paşa Türbesi (Eyüpsultan): renkler ve kaplamalar (tamamı çizim). Dayanak: Karakalem'in Commons'taki iki fotoğrafı (CC BY-SA 4.0).
import { doku } from "./dokular.js";
import { levhaM } from "./cimcime-ortak.js";
import { kirM } from "./bulut-d-ortak.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { soMalzeme } from "./surici-orgu.js";
import { renk } from "./yapi.js";
import { kufekiT, kufekiM, mermerM, dalli, gecmeT, bresT, levhaYer, yerM } from "./pasa-ortak.js";

export const R = {
  tas: T_(["#c9beaa", "#c5baa6", "#cdc2af", "#c2b6a1", "#c8bca7", "#c4b9a7", "#cbbfaa", "#c7b89f", "#c1b7a6", "#cabda5"]), harc: renk("#b7ad9b"), silme: renk("#c3b8a4"), petek: renk("#e4e2dc"), alin: renk("#cfc4b1"),
  sove: T_(["#c9a79b", "#c39c90", "#cfb0a5"]), mermer: T_(["#d9d6cf", "#cfccc5", "#e0ddd6"]), kursun: renk("#6f7d90"), kursunK: renk("#3f434a"), demir: renk("#26221f"), ahsap: renk("#38241c"), kapi: renk("#c9b4a4"), kizil: T_(["#d6ccc2", "#cec3b8", "#dad1c8"]), yer: renk("#c4beb5"),
  duvar: T_(["#b7afa0", "#aca392", "#beb6a8", "#a39a88", "#b1a898", "#b4a78f"]), duvarH: renk("#978e7e"), harp: T_(["#8f887a", "#80796c", "#9a9385"]), basamak: T_(["#8f8f8d", "#a09f9b", "#868684"]),
  pembe: renk("#dfb3aa"), cumba: T_(["#c6bb9e", "#bdb193", "#cfc5ab"]), korkuluk: renk("#c3cad2"), ot: T_(["#6c8f3a", "#83a548", "#56772e", "#93ac58"]), ote: T_(["#79ab34", "#8cc040", "#639228", "#a0cc55"]), kirmizi: renk("#b3242a"), beyaz: renk("#e9e9e6"), pirinc: renk("#a98a4e")
};
export const syMalzeme = (cep) => soMalzeme("sy", cep, 1582, (Y) => { const m = doku(Y(kufekiT(1583)), { tam: true }); return {
  syTas: kufekiM(m), syDuz: kufekiM(m), syBres: yerM(Y, bresT(1593, "#c9a598", "214,202,190")), syDos: yerM(Y, levhaYer(1595, [146, 139, 130], { en: 9, boy: 18, fark: 0.12 })), syMermer: mermerM(Y, 1590, "#f0eeea", 1.3), syDamar: mermerM(Y, 1591, "#e2ddd3", 3.4), syCam: Mt({ color: "#17140f", roughness: 0.6 }),
  syKir: kirM(cep, 1601, { ust: 0.62, ustB: 0.1, akinti: 0.26, leke: 0.13, dip: 0.42, dipB: 0.07, renk: [96, 78, 56], yosun: [92, 82, 58] }), syKirK: kirM(cep, 1605, { ust: 0.95, ustB: 0.2, akinti: 0.55, leke: 0.36, dip: 0.5, dipB: 0.12, renk: [62, 55, 46], yosun: [82, 80, 56] }), syAlin: levhaM(dalli(768, 384, 1602, "#6d5a33", "#cdb277", "rgba(40,30,14,.55)", 34), cep, { roughness: 0.45, metalness: 0.25 }), syKanat: levhaM(gecmeT(320, 512, 1584, "#17100d", [62, 45, 36]), cep, { roughness: 0.7 })
}; });
