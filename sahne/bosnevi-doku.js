// Mehmed Tevfik Bosnevî kabri (Üsküdar, Nalçacı Halil Camii haziresi): renkler ve kaplamalar (tamamı çizim). Dayanak: Commons'taki fotoğraf (Ahmet Yurtbakan).
import { T_, Mt } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { isle } from "./foto.js";
import { doku, rasgele, tuval } from "./dokular.js";
import { sekizMalzeme } from "./sekiz-ortak.js";
import { kirM } from "./bulut-d-ortak.js";

export const R = {
  mer: T_(["#c4c1c9", "#cbc8cf", "#bfbdc6", "#c8c4c8"]), yan: T_(["#bab8be", "#c0bec3", "#b4b2b9"]), yanK: renk("#8b8d97"), harpusta: renk("#d2ced2"), beton: renk("#9b938d"), tas: renk("#b0b1b5"), tasL: renk("#a7abae"), yesil: renk("#1f3a30"), yesilK: renk("#172b24"),
  pembe: renk("#e0c3c2"), pembeK: renk("#c4a9a9"), beyaz: renk("#eceae8"), beyazK: renk("#cfcfd0"), kaide: renk("#d0cebb"), silme: renk("#9d9a8e"), ag: renk("#1d3f3d"), cam: renk("#3d4247"), boru: renk("#b7b0ab"),
  cakil: T_(["#6f6865", "#837b76", "#5b5453", "#968e88"]), zemin: renk("#5f5855"), toprak: renk("#4d433c"), cimen: renk("#5c6b3c"), yaprak: T_(["#b98a35", "#c79d49", "#a67a35", "#d0b066"]), govde: renk("#6b625c"), govdeK: renk("#6e5f56"), ot: T_(["#4d6b34", "#5f7d41", "#3f5a2d"]), koyuot: T_(["#2c3b2c", "#36482f", "#253324"]), gul: T_(["#4a6040", "#5a704a", "#3c5136"]), bej: renk("#c9b892"), dal: renk("#54473a")
};
// Parmaklıktaki iki sarı levha: yalnız açıkça okunan satırlar yazıldı; üstteki iki küçük satır okunamadığı için boş bırakıldı
const levha = (ad) => { const [c, x] = tuval(384, 512); x.fillStyle = "#c08d22"; x.fillRect(0, 0, 384, 512); const g = x.createLinearGradient(0, 0, 384, 512); g.addColorStop(0, "rgba(255,226,140,.22)"); g.addColorStop(1, "rgba(90,58,0,.2)"); x.fillStyle = g; x.fillRect(0, 0, 384, 512); x.strokeStyle = "rgba(80,52,8,.55)"; x.lineWidth = 3; x.strokeRect(4, 4, 376, 504);
  x.fillStyle = "#2a2018"; x.beginPath(); x.moveTo(138, 78); x.bezierCurveTo(136, 44, 166, 40, 192, 40); x.bezierCurveTo(220, 40, 250, 44, 248, 78); x.bezierCurveTo(246, 104, 222, 106, 192, 106); x.bezierCurveTo(162, 106, 140, 104, 138, 78); x.fill(); for (const [a, b] of [[14, 14], [370, 14], [14, 498], [370, 498]]) { x.beginPath(); x.arc(a, b, 4, 0, 7); x.fill(); }
  x.fillStyle = "#6e1f1c"; x.textAlign = "center"; x.textBaseline = "alphabetic"; for (const [t, y, w, h] of [[ad, 252, 212, 56], ["MEHMET", 318, 212, 56], ["EFENDİ", 394, 214, 66], ["HZ.", 456, 52, 38]]) { x.save(); x.font = "900 80px 'Arial Narrow', 'Liberation Sans Narrow', Arial, sans-serif"; const m = x.measureText(t).width; x.translate(198, y); x.scale(w / m, h / 58); x.lineJoin = "miter"; x.lineWidth = 9; x.strokeStyle = "#6e1f1c"; x.strokeText(t, 0, 0); x.fillText(t, 0, 0); x.restore(); } return c; };
// Çakıllı yol: koyu toprak üstünde üst üste binen küçük taşlar
const cakilT = (n) => { const [c, x] = tuval(n, n), r = rasgele(1867), k = n / 1024; x.fillStyle = "#4a423e"; x.fillRect(0, 0, n, n); const L = ["#6f6865", "#8a827d", "#5b5453", "#a39b95", "#7c7069", "#64605f"]; for (let i = 0; i < 9000; i++) { const X = r() * n, Y = r() * n, a = (3 + r() ** 2 * 8) * k, b = a * (0.55 + r() * 0.4), f = r() * 3.14; for (const [d, s] of [[1.6 * k, "rgba(22,18,16,.55)"], [0, L[(r() * L.length) | 0]]]) for (const u of [0, X < 20 * k ? n : X > n - 20 * k ? -n : 0]) for (const v of [0, Y < 20 * k ? n : Y > n - 20 * k ? -n : 0]) { x.fillStyle = s; x.beginPath(); x.ellipse(X + u + d, Y + v + d, a, b, f, 0, 7); x.fill(); } } return c; };
export const boMalzeme = (cep) => sekizMalzeme("bo", cep, 1866, { guc: 1.0 }, () => { const D = (c) => doku(c, { tam: true }); return {
  boSiva: isle(Mt({ roughness: 0.93 }), "puruzlu", { uv: [1.6, 1.6], guc: 0.08, kabart: 0.22, doy: 0.02 }), boYer: isle(Mt({ roughness: 0.95 }), "puruzlu", { uv: [0.7, 0.7], guc: 0.8, kabart: 0.8, doy: 0.05 }), boDuz2: Mt({ roughness: 0.6 }), boDemir: Mt({ roughness: 0.5, metalness: 0.25 }), boCam: Mt({ color: "#5a6067", roughness: 0.15, metalness: 0.3 }), boCak: Mt({ map: doku(cakilT(cep ? 512 : 1024), { tam: false }), roughness: 0.96 }), boOt: Mt({ roughness: 0.8, side: 2 }), boKabuk: isle(Mt({ roughness: 0.95 }), "puruzlu", { uv: [2.5, 2.5], guc: 0.7, kabart: 0.8, doy: 0.04 }),
  boL1: Mt({ map: D(levha("BOSNEVİ")), roughness: 0.45, metalness: 0.15 }), boL2: Mt({ map: D(levha("BOSNAVİ")), roughness: 0.45, metalness: 0.15 }),
  boKir: kirM(cep, 1867, { ust: 0.1, ustB: 0.12, akinti: 0.04, leke: 0, dip: 0.45, dipB: 0.12, renk: [84, 76, 78], yosun: [70, 66, 50] }), boDamar: kirM(cep, 1868, { ust: 0, akinti: 0.05, leke: 0.16, dip: 0.16, dipB: 0.1, renk: [84, 86, 96], yosun: [90, 84, 76] })
}; });
