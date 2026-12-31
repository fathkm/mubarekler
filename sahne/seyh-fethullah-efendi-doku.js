// Şeyh Fethullah Efendi (Şahinbey, Gaziantep): renkler ve kaplamalar (tamamı çizim). Renkler Bjelica'nın fotoğrafından ölçüldü.
import { Mt } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { rasgele, tuval } from "./dokular.js";
import { sekizMalzeme } from "./sekiz-ortak.js";
import { M, ortakM } from "./bulut-d-ahlat-doku.js";
import { orgu } from "./mem-u-zin-doku.js";
import { karoDiz } from "./bulut-d-tas32.js";

const G_ = (h, k = 1) => renk(h).map((v) => v * k), L_ = (...a) => a.map((h) => G_(h));
export const R = { bir: [1, 1, 1], sicak: [1.95, 1.65, 1.2], serin: [1.72, 1.66, 1.52], dos: [1.5, 1.36, 1.16], tas: G_("#b3aa96"), koyu: G_("#211e1b"), mermer: [1.35, 1.25, 1.08], saksi: G_("#e8dcb8"), kenar: G_("#ebe6da"), gri: G_("#7d7e79"), sah: G_("#f6e6b8"), siyah: G_("#1c1d1c"), demir: G_("#2b2a28"), tahta: G_("#5e4838"), dograma: G_("#7a5636"), granit: [0.85, 0.84, 0.78], bazalt: G_("#46494a"), yosun: G_("#4a4436"), cuha: [1, 1, 1], dal: G_("#a98660"),
  cali: L_("#a9b43f", "#c0c552", "#8a9a35", "#6d7d2e", "#d2d06a"), gul: L_("#566a3a", "#667b42", "#44572f", "#7a8a4c"), suse: L_("#6d8450", "#5b7344", "#7f9560"), turuncu: L_("#d8702a", "#c95a22", "#e38a3c"), mor: L_("#5b4aa0", "#6d5cb4"), pembe: L_("#c8405a", "#d86a7c"), ot: L_("#5f7434", "#76863f") };
const PI = Math.PI, lek = (x, r, n, w, h, K, a, b, c = 1) => { for (let i = 0; i < n; i++) { x.fillStyle = `rgba(${K[(r() * K.length) | 0]},${r() * a})`; x.beginPath(); x.ellipse(r() * w, r() * h, b * (0.3 + r()), b * c * (0.2 + r() * 0.8), 0, 0, 7); x.fill(); } };
// Döşeme: bazalt ve beyaz mermer bantlar; kalıp a 3 m, b 1,68 m (üç bant çifti)
const dosT = () => { const w = 1536, h = 1024, [c, x] = tuval(w, h), r = rasgele(5003), s = h / 3; for (let k = 0; k < 3; k++) { const by = k * s, wb = s * 0.47; for (const [y0, dy, K, en] of [[by, wb, ["#ccd1d0", "#c3c9c8", "#d5d8d5", "#bcc3c2"], 300], [by + wb, s - wb, ["#6d7374", "#646a6b", "#767b7b", "#5e6465"], 380]]) { let u = -r() * en; const u0 = u; while (u < u0 + w + en) { const l = en * (0.8 + r() * 0.45), q = K[(r() * 4) | 0]; for (const o of [0, w]) { x.fillStyle = q; x.fillRect(u + o, y0, l, dy); } x.fillStyle = "rgba(40,42,42,.5)"; x.fillRect(u, y0, 3, dy); u += l; } x.fillStyle = "rgba(40,42,42,.45)"; x.fillRect(0, y0, w, 3); } } lek(x, r, 160, w, h, ["90,94,94", "200,204,202"], 0.12, 70, 0.4); lek(x, r, 9000, w, h, ["60,62,62", "224,226,222"], 0.2, 2.4); return c; };
// Damarlı beyaz mermer
const merT = () => { const n = 1024, [c, x] = tuval(n, n), r = rasgele(5004); x.fillStyle = "#e6e4dd"; x.fillRect(0, 0, n, n); lek(x, r, 80, n, n, ["214,212,204", "240,238,232", "204,200,190"], 0.3, 110); for (let i = 0; i < 44; i++) { let X = r() * n, Y = r() * n; const f = 0.9 + r() * 0.7; x.strokeStyle = `rgba(${r() < 0.6 ? "120,120,118" : "164,146,116"},${0.12 + r() * 0.3})`; x.lineWidth = 1 + r() * 3.5; x.beginPath(); x.moveTo(X, Y); for (let k = 0; k < 9; k++) x.lineTo((X += Math.cos(f) * 38 + (r() - 0.5) * 34), (Y += Math.sin(f) * 38 + (r() - 0.5) * 34)); x.stroke(); } lek(x, r, 3000, n, n, ["150,146,136"], 0.14, 1.8); return c; };
const graT = () => { const n = 512, [c, x] = tuval(n, n), r = rasgele(5005); x.fillStyle = "#7f8584"; x.fillRect(0, 0, n, n); lek(x, r, 15000, n, n, ["52,56,56", "206,208,204", "118,124,122", "232,232,228"], 0.75, 5); return c; };
const kabT = () => { const n = 512, [c, x] = tuval(n, n), r = rasgele(5006); x.fillStyle = "#f2efe6"; x.fillRect(0, 0, n, n); lek(x, r, 60, n, n, ["214,204,180", "250,248,240"], 0.3, 60); lek(x, r, 9000, n, n, ["176,164,136", "255,253,246", "196,186,160"], 0.4, 3); return c; };
// Kabir taşının örtüsü: üstte koyu yeşil, altta açık yeşil işlemeli kumaş
const cuhT = () => { const n = 1024, [c, x] = tuval(n, n), r = rasgele(5007); x.fillStyle = "#1f5a41"; x.fillRect(0, 0, n, n); x.fillStyle = "#5c7a3c"; x.fillRect(0, n * 0.52, n, n * 0.48); for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(${r() < 0.55 ? "10,34,24" : "120,170,120"},${r() * 0.22})`; x.fillRect(r() * n, r() * n, 4 + r() * 22, 120 + r() * 500); } for (let j = 0; j < 11; j++) for (let i = 0; i < 24; i++) { const X = (i + (j % 2) / 2) * (n / 24), Y = n * 0.55 + j * 42; x.fillStyle = "rgba(196,186,96,.5)"; for (let k = 0; k < 8; k++) { const f = (k / 8) * 2 * PI; x.beginPath(); x.ellipse(X + Math.cos(f) * 9, Y + Math.sin(f) * 9, 5, 2.6, f, 0, 7); x.fill(); } } x.fillStyle = "#c9b36a"; x.fillRect(0, n * 0.51, n, 12); x.fillRect(0, n * 0.965, n, 16); return c; };
const ahT = () => { const n = 512, [c, x] = tuval(n, n), r = rasgele(5008); x.fillStyle = "#f0e6dc"; x.fillRect(0, 0, n, n); for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${r() < 0.6 ? "120,96,78" : "255,246,236"},${r() * 0.22})`; x.fillRect(r() * n - 60, r() * n, 60 + r() * 260, 1 + r() * 3); } return c; };
export const DUVAR = karoDiz(5052, { sira: 11, en: [0.34, 0.85] });
export const fzMalzeme = (cep) => sekizMalzeme("fz", cep, 5000, { guc: 0.6 }, () => ({
  fzDuv: M(orgu(5002, { sira: 11, en: [0.34, 0.85], diz: DUVAR, K: ["#b6ac98", "#aea590", "#bcb3a0", "#a79d87", "#b9b1a0", "#a0957f"], harc: "#9b907b", derz: 0.006, oyna: 0.014, gol: 0.6, leke: 2 })),
  fzDos: M(dosT()), fzMer: M(merT()), fzGra: M(graT()), fzKab: M(kabT()), fzCuh: M(cuhT(), { side: 2 }), fzAhs: M(ahT()), fzMet: Mt({ roughness: 0.55, metalness: 0.35, side: 2 }), ...ortakM("fz", cep, 5012, "#aba18c")
}));
