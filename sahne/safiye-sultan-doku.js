// Safiye Sultan Türbesi (Kocamustafapaşa): renkler ve kaplamalar (tamamı çizim). Dayanak: Commons'taki serbest lisanslı fotoğraf.
import { T_, Mt } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { doku, rasgele, tuval } from "./dokular.js";
import { isle } from "./foto.js";
import { sekizMalzeme } from "./sekiz-ortak.js";
import { bresT } from "./pasa-ortak.js";
import { kirM } from "./bulut-d-ortak.js";

export const R = {
  tas: T_(["#c0b39b", "#b2a690", "#c9ba9e", "#a49b8b", "#c4b391", "#b8ab93", "#cdbfa5", "#9d9586"]), harc: renk("#b9ab94"), silme: renk("#bdb19b"), cerceve: renk("#c6b99f"), petek: renk("#eadfc8"), sove: T_(["#e4dac8", "#dacfbc"]),
  kursun: renk("#93a3b5"), kursunK: renk("#4a5563"), siva: renk("#dad3bf"), sivaK: renk("#cdcec4"), altin: renk("#c39a3a"), alem: renk("#d9b765"), mermer: T_(["#ddd3c0", "#d0c6b3"]), sutun: renk("#dfe3dc"), yesil: renk("#4f6a5a"), demir: renk("#15140f"), cit: renk("#d5cdb8"), gulce: renk("#6b4b31"),
  moloz: T_(["#a39b84", "#8f8870", "#b5ab93", "#7e7860", "#bcb198", "#77745a"]), molozH: renk("#6f6a58"), har: T_(["#bdb9ae", "#aeaa9f"]), mezar: T_(["#aca28f", "#9f9684", "#b6ab97", "#928a7a"]), toprak: renk("#6c6250"), ahsap: renk("#4a3021"), doseme: T_(["#8f8f8b", "#9c9c97", "#838380"]), ot: T_(["#5d7337", "#72853f", "#4b5f2c"])
};
// Beyaz döküm parmaklık: üstte ve altta kıvrımlı kuşak, ortada karşılıklı eğrilen çubuklar (saydam doku)
const citT = () => { const [c, x] = tuval(1024, 512); x.lineCap = "round"; const cz = (w, f) => { for (const [dy, r] of [[3, "#9c9a90"], [0, "#f4f2ea"]]) { x.save(); x.translate(0, dy); x.strokeStyle = r; x.lineWidth = w; x.beginPath(); f(); x.stroke(); x.restore(); } };
  const yay = (X, Y, R, a0, a1, s) => { for (let k = 0; k <= 26; k++) { const t = k / 26, a = a0 + (a1 - a0) * t, q = R * (1 - 0.72 * t); x[k ? "lineTo" : "moveTo"](X + Math.cos(a) * q * s, Y + Math.sin(a) * q); } };
  for (const Y of [14, 96, 416, 498]) cz(Y === 14 || Y === 498 ? 17 : 10, () => { x.moveTo(0, Y); x.lineTo(1024, Y); });
  for (const [y0, d] of [[55, 1], [457, -1]]) for (let i = 0; i < 4; i++) { const X = i * 256; for (const s of [1, -1]) { const m = X + 128; cz(9, () => { x.moveTo(m, y0 + d * 16); x.quadraticCurveTo(m + s * 34, y0 - d * 14, m + s * 72, y0 + d * 10); }); cz(8, () => yay(m + s * 92, y0 - 2, 26, Math.PI * 0.8, Math.PI * 4.0, s)); } cz(9, () => { x.arc(X, y0, 25, 0, 7); }); if (!i) cz(9, () => { x.arc(1024, y0, 25, 0, 7); }); }
  const n = 12, w = 1024 / n; for (let i = 0; i < n; i++) { const X = i * w, m = X + w / 2; for (const s of [-1, 1]) { cz(9, () => { x.moveTo(m + s * w * 0.42, 128); x.bezierCurveTo(m + s * w * 0.42, 190, m + s * w * 0.12, 200, m + s * w * 0.12, 256); x.bezierCurveTo(m + s * w * 0.12, 312, m + s * w * 0.42, 322, m + s * w * 0.42, 384); }); } cz(9, () => { x.arc(m, 128, w * 0.42, Math.PI, 2 * Math.PI); }); cz(9, () => { x.arc(m, 384, w * 0.42, 0, Math.PI); }); cz(6, () => { x.moveTo(X, 96); x.lineTo(X, 416); }); }
  for (let i = 1; i < n; i += 2) { const m = (i + 0.5) * w; x.fillStyle = "#6b4b31"; for (let k = 0; k < 8; k++) { const a = (k / 8) * 6.283; x.beginPath(); x.arc(m + Math.cos(a) * 13, 256 + Math.sin(a) * 13, 8, 0, 7); x.fill(); } x.fillStyle = "#8a6544"; x.beginPath(); x.arc(m, 256, 9, 0, 7); x.fill(); } return c; };
// Kapı üstündeki yarım daire mermer: beyaz zemine yeşil taş kakma, sade yaprak biçimleri
const kakmaT = () => { const [c, x] = tuval(512, 256), r = rasgele(5); x.fillStyle = "#d8d3c8"; x.fillRect(0, 0, 512, 256); for (let i = 0; i < 500; i++) { x.fillStyle = `rgba(120,116,104,${r() * 0.12})`; x.fillRect(r() * 512, r() * 256, 2 + r() * 26, 1 + r() * 2); } x.fillStyle = "#4f6a5c"; for (let i = 0; i < 5; i++) { const a = Math.PI * (0.1 + 0.2 * i), X = 256 + Math.cos(a) * 178, Y = 250 - Math.sin(a) * 178; x.save(); x.translate(X, Y); x.rotate(Math.PI / 2 - a); for (const [y, w, h] of [[-44, 30, 22], [-14, 22, 16], [16, 30, 22], [44, 18, 12]]) { x.beginPath(); x.ellipse(-w * 0.45, y, w * 0.62, h * 0.72, 0.5, 0, 7); x.ellipse(w * 0.45, y, w * 0.62, h * 0.72, -0.5, 0, 7); x.fill(); } x.restore(); } return c; };
export const sfMalzeme = (cep) => sekizMalzeme("sf", cep, 1605, { guc: 1.7, mermer: "#eeece6", damar: 1.5 }, (Y) => ({
  sfSutun: Mt({ map: doku(Y(bresT(1606, "#4d5f52", "188,200,186")), { tam: true }), roughness: 0.38 }), sfSiva: isle(Mt({ roughness: 0.94 }), "puruzlu", { uv: [2.6, 2.6], guc: 0.16, kabart: 0.35, doy: 0.02 }), sfOy: isle(Mt({ roughness: 0.92 }), "puruzlu", { uv: [1.2, 1.2], guc: 0.5, kabart: 0.9, doy: 0.05 }), sfAltin: Mt({ roughness: 0.42, metalness: 0.55 }), sfCit: Mt({ map: doku(Y(citT())), alphaTest: 0.45, roughness: 0.7 }), sfKakma: Mt({ map: doku(Y(kakmaT()), { tekrar: false, tam: true }), roughness: 0.6 }),
  sfKir: kirM(cep, 1607, { ust: 0.55, ustB: 0.16, akinti: 0.16, leke: 0.45, dip: 0.3, dipB: 0.1, renk: [66, 64, 62] }), sfYosun: kirM(cep, 1608, { ust: 0.2, akinti: 0.5, leke: 0.9, dip: 0.7, dipB: 0.4, renk: [52, 50, 34], yosun: [84, 92, 40] }), sfAhsap: isle(Mt({ roughness: 0.6 }), "ahsap", { uv: [2, 2], guc: 0.6, kabart: 0.7, doy: 0.1 })
}));
