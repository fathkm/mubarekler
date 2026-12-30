// Kavsara (Kasvar) Mustafa Baba Türbesi (Üsküdar): renkler ve kaplamalar (tamamı çizim). Dayanak: Commons'taki fotoğraf (vlyalcin).
import { T_, Mt } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { isle } from "./foto.js";
import { doku, tuval } from "./dokular.js";
import { sekizMalzeme } from "./sekiz-ortak.js";
import { kirM } from "./bulut-d-ortak.js";

export const R = {
  govde: renk("#968c80"), govdeK: renk("#8b837a"), serit: renk("#838184"), ahsap: renk("#6e2f1d"), ahsapK: renk("#4a2018"), dograma: renk("#5f2219"), gri: renk("#5e6062"), griA: renk("#7c7e7f"), griK: renk("#5f6062"), dam: renk("#64676a"), mermer: renk("#b9b2aa"),
  cami: renk("#bdb2a3"), camiK: renk("#9f968a"), minare: renk("#bdbab1"), minareK: renk("#a5a29a"), demir: renk("#2c2d32"), boru: renk("#3a3d42"), beyaz: renk("#c9ccce"), koyu: renk("#5f636e"), koyuK: renk("#4a4d57"), kiremit: renk("#33363c"), kursun: renk("#6c7074"),
  tra: T_(["#b39f89", "#ab9780", "#b8a48f", "#a6927c", "#b09a83"]), traD: renk("#8f7f70"), harc: renk("#a29a92")
};
// Levhalar: yalnız açıkça okunan yazılar; pirinç levhanın küçük satırları okunamadığı için boş bırakıldı
const vida = (x, L, c) => { for (const [a, b] of L) { const g = x.createRadialGradient(a - 2, b - 2, 1, a, b, 9); g.addColorStop(0, "#f3f3f1"); g.addColorStop(1, c); x.fillStyle = g; x.beginPath(); x.arc(a, b, 8, 0, 7); x.fill(); } };
const pirinc = () => { const [c, x] = tuval(768, 448), g = x.createLinearGradient(0, 0, 768, 448); for (const [t, k] of [[0, "#b8902c"], [0.3, "#cfa93f"], [0.55, "#b58c2a"], [0.8, "#d0ac48"], [1, "#a88125"]]) g.addColorStop(t, k); x.fillStyle = g; x.fillRect(0, 0, 768, 448); x.globalAlpha = 0.1; for (let i = 0; i < 448; i += 2) { x.fillStyle = i % 4 ? "#6d4d10" : "#f3d880"; x.fillRect(0, i, 768, 1); } x.globalAlpha = 1; x.strokeStyle = "#54390c"; x.lineWidth = 3; x.beginPath(); const e = 16, q = 26; x.moveTo(e + q, e); x.lineTo(768 - e - q, e); x.quadraticCurveTo(768 - e - q, e + q, 768 - e, e + q); x.lineTo(768 - e, 448 - e - q); x.quadraticCurveTo(768 - e - q, 448 - e - q, 768 - e - q, 448 - e); x.lineTo(e + q, 448 - e); x.quadraticCurveTo(e + q, 448 - e - q, e, 448 - e - q); x.lineTo(e, e + q); x.quadraticCurveTo(e + q, e + q, e + q, e); x.stroke(); vida(x, [[22, 22], [746, 22], [22, 426], [746, 426]], "#7d5c18"); x.fillStyle = "#2b1c08"; x.textAlign = "center"; x.font = "700 50px 'Times New Roman', 'Liberation Serif', serif"; const t = "KAVSARA  MUSTAFA  BABA", m = x.measureText(t).width; x.save(); x.translate(384, 122); x.scale(560 / m, 1); x.fillText(t, 0, 0); x.restore(); return c; };
const isim = () => { const [c, x] = tuval(768, 512); x.fillStyle = "#0e0e10"; x.fillRect(0, 0, 768, 512); x.fillStyle = "#a9a39c"; x.fillRect(20, 20, 728, 472); const g = x.createLinearGradient(0, 0, 768, 512); g.addColorStop(0, "rgba(255,255,255,.16)"); g.addColorStop(0.5, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(70,74,84,.16)"); x.fillStyle = g; x.fillRect(20, 20, 728, 472); vida(x, [[46, 46], [722, 46], [46, 466], [722, 466]], "#77787a"); x.fillStyle = "#17181b"; x.textAlign = "center"; x.font = "600 62px Carlito, Calibri, 'Liberation Sans', Arial, sans-serif"; for (const [t, y, w] of [["MUSTAFA KAVSAR BABA", 232, 640], ["TÜRBESİ", 336, 224]]) { const m = x.measureText(t).width; x.save(); x.translate(384, y); x.scale(w / m, 1.18); x.lineWidth = 1.6; x.strokeStyle = "#17181b"; x.strokeText(t, 0, 0); x.fillText(t, 0, 0); x.restore(); } return c; };
export const kbMalzeme = (cep) => sekizMalzeme("kb", cep, 1067, { guc: 0.9 }, () => { const D = (c) => doku(c, { tam: true }); return {
  kbSiva: isle(Mt({ roughness: 0.95 }), "puruzlu", { uv: [2.4, 2.4], guc: 0.16, kabart: 0.5, doy: 0.02 }), kbYer: isle(Mt({ roughness: 0.85 }), "puruzlu", { uv: [1.1, 1.1], guc: 0.4, kabart: 0.35, doy: 0.05 }), kbBoya: Mt({ roughness: 0.6 }), kbDemir: Mt({ roughness: 0.5, metalness: 0.25 }), kbKara: Mt({ color: "#1c1d21", roughness: 0.9 }),
  kbCam: Mt({ color: "#343a42", roughness: 0.08, metalness: 0.35 }), kbPir: Mt({ map: D(pirinc()), roughness: 0.32, metalness: 0.45 }), kbIsim: Mt({ map: D(isim()), roughness: 0.35 }), kbOt: Mt({ roughness: 0.8, side: 2 }),
  kbKir: kirM(cep, 1068, { ust: 0.06, ustB: 0.08, akinti: 0.05, leke: 0.03, dip: 0.4, dipB: 0.1, renk: [70, 64, 58], yosun: [98, 82, 66] })
}; });
