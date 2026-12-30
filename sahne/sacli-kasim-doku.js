// Saçlı Kasım Efendi Türbesi (Fatih): renkler ve kaplamalar (tamamı çizim). Dayanak: Commons'taki tek serbest lisanslı fotoğraf (vlyalcin, CC BY-SA 4.0).
import { T_, Mt } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { isle } from "./foto.js";
import { doku, tuval } from "./dokular.js";
import { sekizMalzeme } from "./sekiz-ortak.js";
import { kirM } from "./bulut-d-ortak.js";

export const R = {
  yesil: renk("#b0ba84"), yesilK: renk("#a2ab78"), bahce: renk("#a6af80"), pembe: renk("#caa3a4"), beyaz: renk("#d9d7cf"), siva: renk("#b7b4a6"), demir: renk("#4fa99c"), cam: renk("#12505c"), oluk: renk("#c6c8c8"), kiremit: T_(["#b2694c", "#a45b42", "#bd7a5a", "#94523d"]),
  tas: T_(["#a8a496", "#bdb9aa", "#8f8b7e"]), harc: renk("#9a9688"), bordur: T_(["#8f8f8c", "#9d9c98", "#7f7f7d"]), kaldirim: T_(["#a89c98", "#b0a5a0", "#9d918e"]), yaprak: T_(["#4a6b2c", "#587b36", "#3e5b25"]), baba: renk("#e09408"), bordo: renk("#6e3437"), bordoK: renk("#58292d"), gri: renk("#7d8386"), duvar: renk("#d4d0c6"), dograma: renk("#e8e9e8"), koyu: renk("#3b3835"),
  ot: T_(["#6f8a3f", "#8a9a4c", "#5b7434", "#a59a58"]), kuru: T_(["#b39a5e", "#a48b52", "#c2ab70"]), defne: T_(["#2f4a22", "#3b5a2a", "#27401d", "#4a6a34"]), sari: T_(["#7c9a3c", "#93ad4a", "#678633"]), kabuk: renk("#5e5243")
};
// Köşedeki beyaz levha: yazısı fotoğraftan okunur, aynen alındı
const levhaT = () => { const [c, x] = tuval(512, 320); x.fillStyle = "#dfe0d6"; x.fillRect(0, 0, 512, 320); x.strokeStyle = "#8f9089"; x.lineWidth = 5; x.strokeRect(6, 6, 500, 308); x.fillStyle = "#101114"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = "900 58px Arial"; x.lineWidth = 5; x.strokeStyle = "#101114"; x.lineJoin = "round"; x.strokeText("SAÇLI KASIM DEDE", 256, 82, 450); x.fillText("SAÇLI KASIM DEDE", 256, 82, 450); x.font = "900 58px Arial"; x.strokeText("(HZ.)", 256, 160); x.fillText("(HZ.)", 256, 160); x.font = "900 50px Arial"; x.strokeText("RUHUNA FATİHA", 256, 236, 400); x.fillText("RUHUNA FATİHA", 256, 236, 400); for (const [a, b] of [[28, 28], [484, 28], [28, 292], [484, 292]]) { x.beginPath(); x.arc(a, b, 8, 0, 7); x.fill(); } return c; };
export const saMalzeme = (cep) => sekizMalzeme("sa", cep, 1573, { guc: 1.1 }, () => ({
  saSiva: isle(Mt({ roughness: 0.95 }), "puruzlu", { uv: [1.7, 1.7], guc: 0.2, kabart: 0.75, doy: 0.03 }), saKaba: isle(Mt({ roughness: 1 }), "puruzlu", { uv: [1.1, 1.1], guc: 0.45, kabart: 1.6, doy: 0.04 }), saYer: isle(Mt({ roughness: 0.92 }), "puruzlu", { uv: [1.5, 1.5], guc: 0.35, kabart: 0.5, doy: 0.03 }),
  saOluk: Mt({ roughness: 0.5 }), saCam: Mt({ color: "#0e4753", roughness: 0.2, metalness: 0.15 }), saLevha: Mt({ map: doku(levhaT(), { tam: true }), roughness: 0.5 }), saOt: Mt({ roughness: 0.9, side: 2 }),
  saKir: kirM(cep, 1574, { ust: 0.14, ustB: 0.06, akinti: 0.08, leke: 0.12, dip: 0.34, dipB: 0.14, renk: [92, 94, 66], yosun: [92, 98, 62] }), saKirK: kirM(cep, 1575, { ust: 0.35, ustB: 0.2, akinti: 0.2, leke: 0.2, dip: 0.45, dipB: 0.22, renk: [78, 72, 52], yosun: [80, 82, 48] })
}));
