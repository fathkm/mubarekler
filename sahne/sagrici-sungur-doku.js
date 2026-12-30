// Esîrî Mehmed Efendi (Esir Dede): renkler ve kaplamalar (tamamı çizim). Dayanak: Tarihi Bursa Semtleri'nin Commons'taki fotoğrafı.
import { T_, Mt } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { isle } from "./foto.js";
import { doku, rasgele, tuval } from "./dokular.js";
import { sekizMalzeme } from "./sekiz-ortak.js";
import { kirM } from "./bulut-d-ortak.js";
import { almasikT, eskiT, kiremitT } from "./bulut-d-bursa.js";

const G_ = (h, k) => renk(h).map((v) => v * k);
export const HD = 4.4; // duvar örgüsünün boyu
export const R = {
  yuz: [1.27, 1.2, 1.06], tas: G_("#9c8b82", 1.05), harc: G_("#dccbc3", 1.02), tugla: T_(["#96604f", "#8a5546", "#a56d5a", "#7d4f42"]), sove: G_("#d6c6b4", 1.2), kirpi: G_("#6a5f50", 1.0), kirpi2: G_("#3f3833", 1), levha: [1.05, 1.05, 1.05],
  yosun: T_(["#7a8060", "#888c70", "#6d7356", "#96977f"]), kapi: G_("#2a4796", 1.05), kapi2: G_("#223c80", 1), parmak: G_("#26334f", 1), kagit: G_("#dedcd8", 1), oyuk: renk("#151617"), kaldirim: G_("#aeaa9c", 1.12), bordur: G_("#a5a294", 1.15), asfalt: [1.04, 1, 0.94], yesil: G_("#47996e", 1), beyaz: G_("#e8e9e6", 1.05), beton: G_("#9c9c98", 1), beton2: G_("#7e7d79", 1), sundurma: G_("#33363a", 1), kepenk: G_("#8f8d86", 1), kepenkA: G_("#4a4a48", 1), demir: G_("#2b3550", 1), boru: G_("#7c7768", 1), tekne: G_("#b0ada3", 1), kir: G_("#6d6d5b", 1),
  ot: T_(["#5f8a3c", "#74a04a", "#4c7232", "#88ac5a"])
};
// Taş ve tuğla sıraları fotoğraftan alttan üste sayıldı
const orgu = almasikT(1801, [["tas", 0.42], ["tug", 0.06], ["tas", 0.5], ["tug", 0.085], ["tas", 0.36], ["tug", 0.085], ["tas", 0.31], ["tug", 0.08], ["tas", 0.31], ["tug", 0.06], ["tas", 0.27], ["tug", 0.08], ["tug", 0.08], ["tas", 0.32], ["tug", 0.075], ["tas", 0.42], ["tug", 0.075], ["tug", 0.075], ["tas", 0.28], ["tug", 0.08], ["tas", 0.41]], { tas: ["#ab9b8c", "#9f8d7e", "#b7a797", "#8f7e70", "#beaf9f"], tug: ["#97695a", "#8c5f50", "#a27464", "#835a4c"], harc: "#d6c6b8", en: [0.15, 0.27], dik: 0.8, tugla: 13, derz: 11, k: 0.62, n: 1536 });
const levhaT = () => { const [c, x] = tuval(1024, 210); x.fillStyle = "#22242a"; x.fillRect(0, 0, 1024, 210); x.strokeStyle = "#3b3a36"; x.lineWidth = 8; x.strokeRect(10, 10, 1004, 190); x.textAlign = "center"; x.textBaseline = "middle"; x.font = '700 142px Arial, "Liberation Sans", sans-serif'; const m = x.measureText("ESİR DEDE").width; for (const [d, k] of [[4, "#6b5a2e"], [0, "#c3ae6c"]]) { x.save(); x.translate(512 + d, 108 + d); x.scale(880 / m, 1); x.fillStyle = k; x.fillText("ESİR DEDE", 0, 0); x.restore(); } return c; };
// Yamalı, çatlak eski asfalt
const asfaltT = () => { const n = 1024, [c, x] = tuval(n, n), r = rasgele(1803); x.fillStyle = "#989492"; x.fillRect(0, 0, n, n); x.filter = "blur(3px)"; for (let i = 0; i < 46; i++) { const a = r() * n, b = r() * n, w = 30 + r() * 130, h = 20 + r() * 80; x.fillStyle = r() < 0.5 ? "rgba(96,93,92,.24)" : "rgba(172,166,160,.24)"; for (const d of [0, n, -n]) { x.beginPath(); for (let q = 0; q < 14; q++) { const f = (q / 14) * 6.283, e = 0.6 + r() * 0.5; x[q ? "lineTo" : "moveTo"](a + d + Math.cos(f) * w * e, b + Math.sin(f) * h * e); } x.fill(); } } x.filter = "none"; for (let i = 0; i < 60000; i++) { x.fillStyle = r() < 0.55 ? `rgba(40,38,38,${r() * 0.4})` : `rgba(226,220,214,${r() * 0.4})`; x.fillRect(r() * n, r() * n, 1 + r() * 2, 1 + r() * 2); } x.strokeStyle = "rgba(46,44,42,.5)"; for (let i = 0; i < 16; i++) { let a = r() * n, b = r() * n; x.lineWidth = 1 + r() * 2; x.beginPath(); x.moveTo(a, b); for (let q = 0; q < 9; q++) { a += (r() - 0.5) * 90; b += (r() - 0.5) * 90; x.lineTo(a, b); } x.stroke(); } return c; };
export const edMalzeme = (cep) => sekizMalzeme("ed", cep, 1800, { guc: 0.9 }, () => ({
  edOrgu: Mt({ map: doku(orgu()), roughness: 0.94 }), edEski: Mt({ map: doku(eskiT(1804, "#dcd5cc", "92,78,66", 0.3)()), roughness: 0.93 }), edBeton: Mt({ map: doku(eskiT(1805, "#e4e2de", "74,72,68", 0.34, { damar: 14 })()), roughness: 0.95 }), edSiva: Mt({ map: doku(eskiT(1806, "#efefec", "120,116,106", 0.1, { damar: 5 })()), roughness: 0.95 }), edAsfalt: Mt({ map: doku(asfaltT()), roughness: 0.96 }), edKiremit: Mt({ map: doku(kiremitT(1807, [150, 104, 84])()), roughness: 0.95 }),
  edLevha: Mt({ map: doku(levhaT(), { tekrar: false }), roughness: 0.5 }), edKir: kirM(cep, 1808, { ust: 0.3, akinti: 0.3, leke: 0.14, dip: 0.7, renk: [60, 50, 42], yosun: [92, 104, 56] }), edYer: isle(Mt({ roughness: 0.98 }), "puruzlu", { uv: [1, 1], guc: 0.7, kabart: 0.7, doy: 0.05 }), edDemir: Mt({ roughness: 0.42, metalness: 0.25 }), edKabuk: isle(Mt({ roughness: 0.95 }), "puruzlu", { uv: [1, 1], guc: 0.8, kabart: 1.2, doy: 0.03 }), edOt: Mt({ roughness: 0.6, side: 2 })
}));
