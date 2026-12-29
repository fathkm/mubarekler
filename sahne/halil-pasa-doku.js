// Halil Paşa Türbesi (Üsküdar): renkler ve kaplamalar (tamamı çizim). Dayanak: Ahmet Yurtbakan'ın Commons'taki fotoğrafı (18.10.2025, CC BY-SA 4.0).
import { doku } from "./dokular.js";
import { T_ } from "./bursevi-hayrani-doku.js";
import { levhaM } from "./cimcime-ortak.js";
import { soMalzeme } from "./surici-orgu.js";
import { renk } from "./yapi.js";
import { kufekiT, kufekiM, mermerM, dalli, levhaYer, yerM } from "./pasa-ortak.js";

export const R = {
  tas: T_(["#c3b6a3", "#bdb09d", "#c8bca9", "#b9ac99", "#c0b4a2", "#c6b8a3", "#beb09a", "#cbbfad"]), alt: T_(["#b8aa95", "#b0a28d", "#beb19d", "#aa9c88", "#b5a791", "#c0b29a"]), harc: renk("#a79a88"), silme: renk("#b3a693"), sove: renk("#cbc3b5"), alin: renk("#dcd6ca"), petek: renk("#e2ded4"), mer: T_(["#d6d1c7", "#cbc6bc", "#dedad0"]),
  kursun: renk("#7d848a"), kursunK: renk("#4a4a47"), demir: renk("#1e1c1a"), dograma: renk("#3a2f28"), yesil: renk("#1f4438"), yesilA: renk("#2a5747"), altin: renk("#b79a55"), tugla: renk("#a0563f"), yer: renk("#e2ded2"), kald: renk("#c4bfb0"), bordur: T_(["#8b8a83", "#7f7e78", "#96958d"]), ot: T_(["#5f7a35", "#6f8a40", "#4d662c", "#8a8f4a"]), baba: renk("#b9b7b0")
};
export const hpMalzeme = (cep) => soMalzeme("hp", cep, 1626, (Y) => { const m = doku(Y(kufekiT(1627)), { tam: true }); return { hpTas: kufekiM(m), hpDuz: kufekiM(m), hpMermer: mermerM(Y, 1628, "#efede8", 0.8), hpYol: yerM(Y, levhaYer(1629, [186, 182, 172], { en: 24, boy: 34, fark: 0.18 })), hpKald: yerM(Y, levhaYer(1630, [186, 180, 166], { en: 32, boy: 36, fark: 0.22 })), hpYazi: levhaM(dalli(640, 160, 1631, "#8b8478", "#cdb277", "rgba(50,40,24,.5)", 26), cep, { roughness: 0.55 }) }; });
