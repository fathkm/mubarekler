// Bayram Paşa Türbesi (Haseki): renkler ve kaplamalar (tamamı çizim). Dayanak: Canercangul'un Commons'taki iki fotoğrafı (23.12.2023, CC BY-SA 4.0).
import { doku } from "./dokular.js";
import { T_ } from "./bursevi-hayrani-doku.js";
import { soMalzeme } from "./surici-orgu.js";
import { renk } from "./yapi.js";
import { kufekiT, kufekiM, mermerM, levhaYer, yerM } from "./pasa-ortak.js";

export const R = {
  tas: T_(["#bfb39f", "#b8ac98", "#c5b9a5", "#b2a691", "#bcb09b", "#c2b59f", "#baad96"]), harc: renk("#a39b8d"), silme: renk("#b0a48e"), mer: T_(["#cec7b9", "#c4bdaf", "#d6cfc1"]), merK: T_(["#a9a8a6", "#cfcbc3", "#b7b5b1", "#d4d0c8"]), petek: renk("#c9c3b6"),
  kursun: renk("#a3a8ad"), kursunK: renk("#4b4d50"), demir: renk("#1d1a18"), tunc: renk("#7a5230"), kapi: renk("#4a2a1c"), dograma: renk("#5c3d28"), bilezik: renk("#3b3733"), siva: renk("#cfc4a2"), sacak: renk("#8f8a80"), kiremit: T_(["#8f5a45", "#9c6650", "#7f4f3e"]),
  parke: renk("#d3b8ae"), bordur: T_(["#9b9185", "#8f867b", "#a59b8e"]), asfalt: renk("#4b4d4f"), sari: renk("#d6ac1e"), cizgi: renk("#c39a3a"), yosun: T_(["#6d7340", "#5c6334", "#7b7f4c"]), ot: T_(["#4f7a2c", "#628c38", "#416826"]), sarma: T_(["#3a4f2c", "#475e34", "#2f4225", "#57693a"]), duvar: T_(["#b3a994", "#a99f8a", "#bdb39e"]), kepenk: renk("#6b3326")
};
export const bpMalzeme = (cep) => soMalzeme("bp", cep, 1635, (Y) => { const m = doku(Y(kufekiT(1636)), { tam: true }); return { bpTas: kufekiM(m), bpDuz: kufekiM(m), bpMermer: mermerM(Y, 1637, "#efeeea", 1.15), bpParke: yerM(Y, levhaYer(1638, [156, 112, 98], { en: 18, boy: 36, fark: 0.18 })), bpYan: yerM(Y, levhaYer(1639, [150, 148, 142], { en: 14, boy: 22, fark: 0.16 })) }; });
