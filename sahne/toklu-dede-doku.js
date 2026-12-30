// Toklu Dede Haziresi'nin mezar taşları: renkler ve kaplamalar (tamamı çizim). Dayanak: Canercangul'un Commons'taki fotoğrafı.
import { T_, Mt } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { isle } from "./foto.js";
import { doku, rasgele, tuval } from "./dokular.js";
import { sekizMalzeme } from "./sekiz-ortak.js";

const G_ = (h, k) => renk(h).map((v) => v * k);
export const R = {
  mermer: G_("#c6c3b8", 1.42), mermerK: G_("#8f8f8b", 1.08), kaide: G_("#a09c90", 1.15), koyu: G_("#6d6f70", 1.0), harc: renk("#8b8478"), govde: G_("#74604f", 1.2), toprak: G_("#5d5340", 1.0), cim: [1, 1, 1],
  servi: T_(["#4a5e34", "#5a713c", "#3a4c28", "#6a8248"]), ot: T_(["#56793a", "#6a8f45", "#40602c", "#7ea257"]), kuru: T_(["#7d5a44", "#93694c", "#5f4536"]), genis: T_(["#3f6a3f", "#54804c", "#2f5432"])
};
const mermer = (t, zem, koyu, k) => () => { const n = 1024, [c, x] = tuval(n), r = rasgele(t); x.fillStyle = zem; x.fillRect(0, 0, n, n); for (let i = 0; i < 34000; i++) { x.fillStyle = r() < 0.55 ? `rgba(${koyu},${r() * k})` : `rgba(255,255,252,${r() * k})`; x.fillRect(r() * n, r() * n, 1 + r() * 3, 1 + r() * 3); } x.filter = "blur(10px)"; for (let i = 0; i < 60; i++) { x.fillStyle = r() < 0.6 ? `rgba(${koyu},${r() * k * 0.7})` : `rgba(255,255,250,${r() * k * 0.7})`; x.beginPath(); x.ellipse(r() * n, r() * n, 14 + r() * 50, 60 + r() * 240, (r() - 0.5) * 0.3, 0, 7); x.fill(); } x.filter = "blur(2px)"; for (let i = 0; i < 16; i++) { x.strokeStyle = `rgba(96,100,104,${0.05 + r() * 0.12})`; x.lineWidth = 2 + r() * 7; const a = r() * n; x.beginPath(); x.moveTo(a, -20); x.bezierCurveTo(a + 60 * (r() - 0.5), n * 0.3, a + 180 * (r() - 0.5), n * 0.6, a + 200 * (r() - 0.5), n + 20); x.stroke(); } x.filter = "none"; return c; };
const cim = () => { const n = 1024, [c, x] = tuval(n), r = rasgele(1455); x.fillStyle = "#4e5a34"; x.fillRect(0, 0, n, n); for (let i = 0; i < 60; i++) { x.fillStyle = r() < 0.4 ? "rgba(84,70,48,.35)" : "rgba(86,112,52,.3)"; x.beginPath(); x.ellipse(r() * n, r() * n, 30 + r() * 110, 20 + r() * 70, r() * 3, 0, 7); x.fill(); } for (let i = 0; i < 42000; i++) { const a = r() * n, b = r() * n, l = 4 + r() * 12, f = (r() - 0.5) * 2.4 - 1.57; x.strokeStyle = [`rgba(112,146,70,`, `rgba(70,98,44,`, `rgba(48,60,32,`, `rgba(120,102,70,`][(r() * 3.35) | 0] + (0.3 + r() * 0.5) + ")"; x.lineWidth = 1 + r() * 1.4; x.beginPath(); x.moveTo(a, b); x.lineTo(a + Math.cos(f) * l, b + Math.sin(f) * l); x.stroke(); } return c; };
export const tdMalzeme = (cep) => sekizMalzeme("td", cep, 1456, { guc: 0.9 }, () => ({
  tdMermer: Mt({ map: doku(mermer(1457, "#dcdcd7", "84,84,80", 0.2)()), roughness: 0.72 }), tdKaba: Mt({ map: doku(mermer(1458, "#cfcbc0", "70,64,52", 0.36)()), roughness: 0.92 }), tdCim: Mt({ map: doku(cim()), roughness: 0.98 }), tdKabuk: isle(Mt({ roughness: 0.95 }), "puruzlu", { uv: [1, 1], guc: 0.8, kabart: 1.2, doy: 0.03 }), tdOt: Mt({ roughness: 0.65, side: 2 })
}));
