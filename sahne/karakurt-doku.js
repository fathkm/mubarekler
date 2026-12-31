// Karakurt Türbesi (Karalar, Kırşehir): renkler ve kaplamalar (tamamı çizim). Renkler Buzancar'ın gölgeli fotoğrafından ölçüldü, ışığa göre açıldı.
import { renk } from "./yapi.js";
import { sekizMalzeme } from "./sekiz-ortak.js";
import { M, kuruotT, ortakM, siraT } from "./bulut-d-ahlat-doku.js";
import { siraDiz } from "./bulut-d-tas32.js";

const G_ = (h, k = 1) => renk(h).map((v) => v * k);
const KT = ["#957a5b", "#9d8262", "#8c7155", "#a48a6a", "#87705a", "#967c5f", "#90795f", "#9b7d5c"]; export const ILK = -1.5, SON = 5.1; const BLOK = Array.from({ length: 22 }, (_, i) => [SON - (i + 1) * 0.3, SON - i * 0.3, KT.map((q) => [0, 1, q])]);
export const DIZ = siraDiz(BLOK, 4107, [0.075, 0.15]);
export const R = { tas: [1, 1, 1], koyu: [0.72, 0.68, 0.62], kursun: G_("#54504a"), demir: G_("#26241f"), kara: G_("#0e0c0a"), direk: G_("#5a5147"), beyaz: G_("#b9b7ae"), kulube: G_("#a89478"), ot: ["#66743c", "#788448", "#546332", "#8d8752", "#48572c"].map((h) => G_(h)), kuru: ["#b9a670", "#a8935c", "#c7b684"].map((h) => G_(h)) };
export const kqMalzeme = (cep) => sekizMalzeme("kq", cep, 4100, { guc: 0.6 }, () => ({
  kqYan: M(siraT(BLOK, 1.78, ILK, SON, 4101, 1.0, "#c9b594", 2048, DIZ)), kqCim: M(kuruotT(4103, "#8b8a56", ["#a39a62", "#7d8a4c", "#6a7a40", "#b9a670", "#8f8a58"])), kqToprak: M(kuruotT(4104, "#a57a58", ["#b98c68", "#8f6a4a", "#a39a62", "#c09a76", "#7d8050"])), ...ortakM("kq", cep, 4110, "#9b8462", { ust: 0.5, akinti: 0.45, leke: 0.35, dip: 0.3, renk: [44, 36, 28], yosun: [64, 60, 40] })
}));
