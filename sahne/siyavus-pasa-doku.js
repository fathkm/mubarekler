// Siyavuş Paşa Türbesi (Eyüpsultan): renkler ve kaplamalar (tamamı çizim). Dayanak: Karakalem'in Commons'taki iki fotoğrafı (CC BY-SA 4.0).
import { doku } from "./dokular.js";
import { levhaM } from "./cimcime-ortak.js";
import { T_ } from "./bursevi-hayrani-doku.js";
import { soMalzeme } from "./surici-orgu.js";
import { renk } from "./yapi.js";
import { kufekiT, kufekiM, mermerM, dalli, gecmeT, bresT, levhaYer, yerM } from "./pasa-ortak.js";

export const R = {
  tas: T_(["#c4b9a5", "#bfb39e", "#c8bdaa", "#bbad97", "#c2b7a2", "#beb2a0", "#c6b9a3", "#c2b091", "#b7ac9c", "#c5b598"]), harc: renk("#ada595"), silme: renk("#bfb5a3"), petek: renk("#e4e2dc"), alin: renk("#d2cbbd"),
  sove: T_(["#c9a79b", "#c39c90", "#cfb0a5"]), mermer: T_(["#d9d6cf", "#cfccc5", "#e0ddd6"]), kursun: renk("#6f7d90"), kursunK: renk("#3f434a"), demir: renk("#26221f"), ahsap: renk("#43291f"), kapi: renk("#c9b4a4"), kizil: T_(["#d8d0cb", "#cfc5bf", "#dcd6d2"]), yer: renk("#d3c9bd"),
  duvar: T_(["#b9b2a6", "#aca498", "#c3bdb1", "#a0988b", "#b3ab9d"]), duvarH: renk("#8d867a"), harp: T_(["#a19a8e", "#938c80", "#ada69a"]), basamak: T_(["#8f8f8d", "#a09f9b", "#868684"]),
  pembe: renk("#dfb3aa"), cumba: T_(["#c9c0a8", "#c2b89f", "#d0c8b2"]), korkuluk: renk("#c3cad2"), ot: T_(["#6c8f3a", "#83a548", "#56772e", "#93ac58"]), ote: T_(["#6fa02f", "#82b53a", "#5c8a28"]), kirmizi: renk("#b3242a"), beyaz: renk("#e9e9e6"), pirinc: renk("#a98a4e")
};
export const syMalzeme = (cep) => soMalzeme("sy", cep, 1582, (Y) => { const m = doku(Y(kufekiT(1583)), { tam: true }); return {
  syTas: kufekiM(m), syDuz: kufekiM(m), syBres: yerM(Y, bresT(1593, "#c08c80", "216,203,194")), syDos: yerM(Y, levhaYer(1595)), syMermer: mermerM(Y, 1590, "#f0eeea", 1.3), syAlin: levhaM(dalli(768, 384, 1602, "#6d5a33", "#cdb277", "rgba(40,30,14,.55)", 34), cep, { roughness: 0.45, metalness: 0.25 }), syKanat: levhaM(gecmeT(320, 512, 1584, "#1d1411", [74, 52, 42]), cep, { roughness: 0.7 })
}; });
