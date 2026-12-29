// Ahmed Pîr Edirnevî Türbesi: renkler ve levhalar (tamamı çizim). Renkler Karakalem ve Canercangul'un Commons'taki fotoğraflarından (CC BY-SA 4.0).
import { doku, rasgele, tuval } from "./dokular.js";
import { levhaM } from "./cimcime-ortak.js";
import { eskit, yaz } from "./bursa-ortak.js";
import { isle } from "./foto.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { soMalzeme } from "./surici-orgu.js";
import { tasYuz } from "./hazire-tas-ortak.js";
import { renk } from "./yapi.js";

export const R = {
  tas: T_(["#c3c1b9", "#b9b7ae", "#cac8c1", "#b2b0a6", "#bebbb1"]), harc: renk("#8f8b82"), tugla: T_(["#a0705f", "#956555", "#a97968", "#8d5f50"]), tuglaH: renk("#bb9c8c"), sove: T_(["#a5a39c", "#9b9992", "#aeaca5"]), silme: renk("#b5b2a8"), petek: renk("#dcdbd5"),
  kursun: renk("#8d9298"), kursunK: renk("#33363a"), demir: renk("#23282a"), ahsap: renk("#4d3022"), duvar: T_(["#96938a", "#8a877e", "#a09d94", "#7f7c73"]), duvarH: renk("#5f5c55"), harp: renk("#6f6d67"),
  kaldirim: renk("#7f828b"), sahide: T_(["#a9a79f", "#9a9890", "#b5b3ab"]), koyu: T_(["#75736b", "#696760"]), pirinc: renk("#8a7440"), ot: T_(["#5f7a3a", "#728a46", "#4f6a33"]), toprak: renk("#5f5646")
};
// Kapının üstündeki âyet: Hattat Hâmid'in levhasındaki metin (İsrâ, 14), Commons'taki yakın çekimden okundu ve Kur'an metniyle karşılaştırıldı
const ayet = () => { const [c, x] = tuval(1024, 320); x.fillStyle = "#4c625f"; x.fillRect(0, 0, 1024, 320); eskit(c, x, 1592, 0.16); x.strokeStyle = "#2f3b36"; x.lineWidth = 12; x.strokeRect(4, 4, 1016, 312);
  yaz(x, "اقْرَأْ كِتَابَكَ كَفَىٰ بِنَفْسِكَ", 512, 118, 860, 98, "#c9a03f", "rgba(18,26,22,.6)"); yaz(x, "الْيَوْمَ عَلَيْكَ حَسِيبًا", 512, 232, 760, 98, "#c9a03f", "rgba(18,26,22,.6)"); return c; };
const kaldirim = () => { const n = 512, [c, x] = tuval(n), r = rasgele(75); x.fillStyle = "#6f6f70"; x.fillRect(0, 0, n, n); const w = n / 4, h = n / 8; for (let j = 0; j < 8; j++) for (let i = -1; i < 4; i++) { const k = 206 + r() * 36, X = (i + (j & 1) * 0.5) * w; x.fillStyle = `rgb(${k},${k},${k + 3})`; for (const d of [0, n]) x.fillRect(X + d + 1.6, j * h + 1.6, w - 3.2, h - 3.2); } eskit(c, x, 76, 0.16); return c; };
export const apMalzeme = (cep) => soMalzeme("pe", cep, 1592, (Y) => ({ ...tasYuz("pe", cep), peAyet: levhaM(ayet(), cep, { roughness: 0.6 }), peDoseme: isle(Mt({ map: doku(Y(kaldirim()), { tam: true }), roughness: 0.93 }), "puruzlu", { uv: [4, 4], guc: 0.35, kabart: 0.5, doy: 0.04 }) }));
