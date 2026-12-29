// Ümmî Sinan Türbesi (Düğmeciler, Eyüpsultan): renkler ve kaplamalar (tamamı çizim). Dayanak: Ali Osman Dilekoğlu'nun Commons'taki fotoğrafları (CC BY-SA 4.0).
import { doku, rasgele, tuval } from "./dokular.js";
import { levhaM } from "./cimcime-ortak.js";
import { eskit } from "./bursa-ortak.js";
import { isle } from "./foto.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { soMalzeme } from "./surici-orgu.js";
import { renk } from "./yapi.js";

export const R = {
  siva: renk("#98ca84"), sivaA: renk("#a2d28e"), tas: T_(["#a59278", "#b3a188", "#95836a", "#c0b098", "#8a7a64", "#ab997f"]), harc: renk("#8d7c66"), kiremit: ["#8d5a47", "#9b6a55", "#a5705a", "#7d4f40", "#b08069"].map((c) => renk(c)), oluk: renk("#b9b5b2"), demir: renk("#1d2220"), fener: renk("#20211f"), altin: renk("#c9ad5a"), perde: renk("#d9d6cd"),
  parkeA: renk("#94807a"), parkeB: renk("#aca797"), bordur: renk("#77767a"), sari: renk("#d9a43a"), pas: renk("#8f7d72"), kufeki: T_(["#cfc8ba", "#c4bcab", "#d8d1c4"]), ahsap: renk("#4a2f26"), ot: T_(["#5f7a3a", "#728a46", "#4f6a33"]), toprak: renk("#8a7a64"), dami: renk("#5a3a34")
};
// Dalgalı kenarlı kilit parke (2 m, döşenir)
const parke = () => { const n = 1024, [c, x] = tuval(n), r = rasgele(1568), w = n / 9, h = n / 18; x.fillStyle = "#8d8a86"; x.fillRect(0, 0, n, n); for (let j = -1; j <= 18; j++) for (let i = -1; i <= 9; i++) { const X = (i + (j & 1) * 0.5) * w, Y = j * h, k = 208 + r() * 36; for (const ox of [0]) { x.fillStyle = `rgb(${k},${k - 2},${k - 5})`; x.beginPath(); const e = 6, z = w * 0.09, P = [[0, 0], [0.25, 1], [0.5, 0], [0.75, -1], [1, 0]]; P.forEach(([t, s], q) => (q ? x.lineTo(X + ox + 2 + t * (w - 4), Y + 2 + s * e) : x.moveTo(X + ox + 2, Y + 2))); x.lineTo(X + ox + w - 2 - z, Y + h / 2); x.lineTo(X + ox + w - 2, Y + h - 2); P.slice().reverse().forEach(([t, s]) => x.lineTo(X + ox + 2 + t * (w - 4), Y + h - 2 + s * e)); x.lineTo(X + ox + 2 - z, Y + h / 2); x.closePath(); x.fill(); } } eskit(c, x, 1569, 0.25); for (let i = 0; i < 9000; i++) { x.fillStyle = r() < 0.6 ? "rgba(40,38,36,.14)" : "rgba(255,255,255,.12)"; x.fillRect(r() * n, r() * n, 2, 2); } return c; };
// Altın renkli levha: yazısı fotoğrafta okunmuyor, yerine ince bordür ve dal
const levha = () => { const [c, x] = tuval(512, 192), g = x.createLinearGradient(0, 0, 512, 192); g.addColorStop(0, "#cfae58"); g.addColorStop(0.5, "#ecd58c"); g.addColorStop(1, "#c2a04c"); x.fillStyle = g; x.fillRect(0, 0, 512, 192); x.strokeStyle = x.fillStyle = "#4a3c1c"; x.lineWidth = 4; x.strokeRect(12, 12, 488, 168); x.lineWidth = 3; x.beginPath(); for (let i = 0; i <= 80; i++) { const X = 60 + i * 4.9, y = 96 + Math.sin((i / 80) * Math.PI * 6) * 24; i ? x.lineTo(X, y) : x.moveTo(X, y); } x.stroke(); for (let i = 0; i < 6; i++) { const X = 92 + i * 65.4, y = 96; for (let q = 0; q < 6; q++) { const t = (q / 6) * 6.283; x.beginPath(); x.ellipse(X + Math.cos(t) * 13, y + Math.sin(t) * 13, 10, 5, t, 0, 7); x.fill(); } } return c; };
export const umsMalzeme = (cep) => soMalzeme("um", cep, 1568, (Y) => ({ umParke: isle(Mt({ map: doku(Y(parke()), { tam: true }), roughness: 0.95 }), "puruzlu", { uv: [4, 4], guc: 0.3, kabart: 0.6, doy: 0.04 }), umLevha: levhaM(levha(), cep, { roughness: 0.35, metalness: 0.4 }), umTul: Mt({ roughness: 0.95 }), umCam2: Mt({ color: "#8fa0a6", roughness: 0.2 }) }));
