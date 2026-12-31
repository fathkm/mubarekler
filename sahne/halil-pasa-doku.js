// Halil Paşa Türbesi (Üsküdar): renkler ve kaplamalar (tamamı çizim). Dayanak: Ahmet Yurtbakan'ın Commons'taki fotoğrafı (18.10.2025, CC BY-SA 4.0).
import { doku, tuval } from "./dokular.js";
import { T_ } from "./bursevi-hayrani-doku.js";
import { levhaM } from "./cimcime-ortak.js";
import { soMalzeme } from "./surici-orgu.js";
import { renk } from "./yapi.js";
import { kufekiT, kufekiM, mermerM, dalli, levhaYer, yerM } from "./pasa-ortak.js";

export const R = {
  tas: T_(["#b7ac9a", "#b2a795", "#bcb1a0", "#aea392", "#b6ab99", "#b9ad9a", "#b0a593", "#beb4a4"]), alt: T_(["#aca08f", "#a69a89", "#b1a594", "#a29685", "#aa9e8d", "#b3a794"]), harc: renk("#ab9880"), silme: renk("#b0a088"), sove: renk("#c9bda9"), alin: renk("#d6ccba"), petek: renk("#ebe7dd"), mer: T_(["#c6b8a2", "#bdae97", "#cdc0ab"]),
  kursun: renk("#7d848a"), kursunK: renk("#4a4a47"), demir: renk("#1e1c1a"), dograma: renk("#3a2f28"), yesil: renk("#10291f"), yesilA: renk("#183a2d"), altin: renk("#b79a55"), tugla: renk("#a0563f"), yer: [0.62, 0.68, 0.86], kald: renk("#c9c6b6"), bordur: T_(["#8b8a83", "#7f7e78", "#96958d"]), ot: T_(["#5f7a35", "#6f8a40", "#4d662c", "#8a8f4a"]), baba: renk("#b9b7b0")
};
// Fotoğrafta okunan sokak levhası
const sokakT = () => { const [c, x] = tuval(256, 118); x.fillStyle = "#e9e4da"; x.fillRect(0, 0, 256, 118); x.fillStyle = "#8c2b2c"; x.fillRect(0, 0, 256, 88); x.fillStyle = "#efe6dc"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = "700 40px Arial, sans-serif"; x.fillText("AÇIK TÜRBE", 128, 46, 236); return c; };
export const hpMalzeme = (cep) => soMalzeme("hp", cep, 1626, (Y) => { const m = doku(Y(kufekiT(1627)), { tam: true }); return { hpTas: kufekiM(m), hpDuz: kufekiM(m), hpMermer: mermerM(Y, 1628, "#efede8", 0.8), hpYol: yerM(Y, levhaYer(1629, [160, 159, 148], { en: 30, boy: 40, fark: 0.16 })), hpKald: yerM(Y, levhaYer(1630, [178, 174, 158], { en: 34, boy: 38, fark: 0.18 })), hpLevha: levhaM(sokakT(), cep, { roughness: 0.5 }), hpYazi: levhaM(dalli(640, 160, 1631, "#8b8478", "#cdb277", "rgba(50,40,24,.5)", 26), cep, { roughness: 0.55 }) }; });
