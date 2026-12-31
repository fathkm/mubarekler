// Konya'nın Beşyol'undaki iki komşu kümbet: ölçüler, renkler ve kaplamalar (tamamı çizim).
// Renk ve ölçü dayanağı: Dosseman'ın Commons'taki serbest lisanslı fotoğrafları (2008) ve tuğla sırası boyları (A. A. Yasa, Vakıflar Dergisi 45, 2016).
import * as THREE from "three";
import { doku, rasgele, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { lekele } from "./fatih.js";
import { renk } from "./yapi.js";
import { gozenekDoku } from "./uc-kumbetler-orgu.js";
import { dogaMalzeme } from "./halime-hatun-doga.js";

export const kar = (c, k) => c.map((v) => v * k), T_ = (L) => L.map((c) => renk(c)), PI2 = Math.PI * 2;
const an = (d) => (d * Math.PI) / 180;
/* Taş-tuğla kümbet (A). h: çukur avlunun döşemesinden metre */
export const A = { C: [0, 0], az: an(202), S: 2.95, AP: 3.56, POD: 1.5, TB: 1.85, ES: 1.75, SIL: 5.76, FR: 7.0, SAC: 7.8, TEP: 14.15, ON: 4.9, SR: 0.057, CUK: 1.95, a0: -7.2, a1: 6.6, b0: -6.8, b1: 13.2 };
/* Tuğla kümbet (B). h: gövdenin oturduğu döşemeden metre */
export const KB = { C: [-47.7, -69.3], az: an(62), S: 3.42, AP: 4.128, TB: 0.92, SAC: 7.52, TEP: 16.9, SR: 0.066, KW: 0.72, KH: 3.13, HR: 7.7, ALT: 0.3, UST: 0.86 };

// Güneşte boz kahve: rengi soldurup (s) koyult (k)
const sol = (L, s, k) => L.map((c) => { const g = c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11; return c.map((v) => (v + (g - v) * s) * k); });
export const R = {
  tugA: sol(T_(["#caa67d", "#c39c73", "#d1ae87", "#bb946d", "#c79f78", "#cdaa82", "#b68c69", "#bd956e"]), 0.42, 0.95), dzA: renk("#7f6d59"),
  tugB: sol(T_(["#d6c4a8", "#cfbda0", "#dccbb1", "#c9b599", "#d2c0a4", "#d9c7ac", "#cab49a", "#d1bea4"]), 0.24, 0.9), dzB: renk("#a18c6f"),
  kulA: sol(T_(["#b1a290", "#a59685", "#bcae9d", "#9d8e7d", "#ab9c8a", "#b3a695", "#948575", "#c1b3a2"]), 0.5, 1.0), kulB: sol(T_(["#f5ead7", "#ede1cd", "#f9f0de", "#e6d9c3", "#f1e6d2", "#f6ecd9", "#e0d1ba", "#ece0cc"]), 0.26, 0.97),
  kahve: sol(T_(["#a08363", "#977a5b", "#a88b6b", "#8f7255", "#9d8062", "#b09473"]), 0.45, 0.78), harcA: renk("#a6937c"), sari: sol(T_(["#c3a684", "#ba9d7b", "#ccb08e", "#b59776"]), 0.4, 0.8),
  beyaz: T_(["#fbf0dd", "#f3e8d4", "#fdf5e6", "#ebdfca", "#f7ecd8"]), eski: T_(["#c8b596", "#bda786", "#d3c2a5", "#a98c69", "#c4ad8c", "#b69c79", "#cfbd9f", "#9c7a56"]), harcE: renk("#b9a68c"),
  temB: T_(["#e2d5bd", "#d8c8ac", "#e9dec9", "#cdb795", "#ddceb3"]), kapi: renk("#5c3a26")
};

/* ---------- Çizimler ---------- */
// 2 m'lik döşenebilir tuğla örgü (32 sıra): telefonda ve uzaktaki kümbette tek tek tuğla yerine
const orgu = (kab) => { const n = 1024, [c, x] = tuval(n), r = rasgele(4401), h = n / 32; x.fillStyle = kab ? "#262626" : "#c0b3a4"; x.fillRect(0, 0, n, n); for (let j = 0; j < 32; j++) { const m = 9, w = n / m; for (let i = 0; i < m; i++) { const X = (i + (j % 2) * 0.5) * w + (r() - 0.5) * 14, v = 206 + r() * 49, y = j * h + 5 + r() * 2, b = h - 11 - r() * 3; for (const o of [0, -n]) { x.fillStyle = kab ? `rgb(${v},${v},${v})` : `rgb(${v},${v * 0.985},${v * 0.965})`; x.beginPath(); x.roundRect(X + o + 4, y, w - 8, b, 6); x.fill(); } } } if (!kab) lekele(x, n, n, 4402, 0.14); return c; };
// Kemerli kör nişlerin içi: soluk harç ağına oturmuş, şaşırtmalı kahverengi taşlar (2,4 m kare)
const petek = (kab) => { const n = 1024, [c, x] = tuval(n), r = rasgele(4403), K = ["#7c6857", "#847060", "#735f50", "#8b7766", "#806c5b", "#8f7b69"]; x.fillStyle = kab ? "#9a9a9a" : "#a18d77"; x.fillRect(0, 0, n, n); if (!kab) lekele(x, n, n, 4404, 0.2);
  const N = 8, M = 8, w = n / N, h = n / M; for (let j = 0; j < M * 2; j++) for (let i = -1; i <= N; i++) { const X = (i + (j % 2) * 0.5) * w + w * 0.25 + (r() - 0.5) * 5, Y = (j * h) / 2 + h * 0.25 + (r() - 0.5) * 5, a = w * (0.255 + r() * 0.04), b = h * (0.3 + r() * 0.05), v = 60 + r() * 50; x.fillStyle = kab ? `rgb(${v},${v},${v})` : K[(r() * 6) | 0]; x.beginPath(); for (let k = 0; k < 6; k++) { const t = (k / 6) * PI2 + Math.PI / 6 + (r() - 0.5) * 0.12; x.lineTo(X + Math.cos(t) * a, Y + Math.sin(t) * b); } x.closePath(); x.lineJoin = "round"; x.lineWidth = 9; x.strokeStyle = x.fillStyle; x.stroke(); x.fill(); }
  if (!kab) lekele(x, n, n, 4405, 0.22); return c; };
// Saçak altındaki taş kuşak: iki sıra uzun taş arasında, harca gömülü küçük köşeli taşlar ve aralarında dik taşlar
const kusak = (kab) => { const W = 1536, H = 416, [c, x] = tuval(W, H), r = rasgele(4406), K = ["#83705f", "#8a7664", "#7a6757", "#907c69"], boya = () => { const v = 120 + r() * 50; x.fillStyle = kab ? `rgb(${v},${v},${v})` : K[(r() * 4) | 0]; }, tas = (X, Y, w, h) => { boya(); x.beginPath(); x.roundRect(X + 4, Y + 4, w - 8, h - 8, 5); x.fill(); }, cok = (X, Y, a, b, n, t) => { boya(); x.beginPath(); for (let k = 0; k < n; k++) { const f = t + (k / n) * PI2, q = 0.86 + r() * 0.22; x.lineTo(X + Math.cos(f) * a * q, Y + Math.sin(f) * b * q); } x.closePath(); x.fill(); };
  x.fillStyle = kab ? "#747474" : "#95816c"; x.fillRect(0, 0, W, H); for (const [y, h] of [[0, 92], [H - 78, 78]]) { let X = -r() * 90; while (X < W) { const w = 150 + r() * 260; tas(X, y, w, h); X += w; } } for (const X of [0, W - 44]) tas(X, 92, 44, H - 170);
  const y0 = 98, y1 = H - 84, hh = y1 - y0, u = (W - 92) / 5; for (let i = 0; i < 5; i++) { const X = 46 + i * u, g = u - 56, cx = X + g / 2, cy = (y0 + y1) / 2; if (i < 4) tas(X + g + 4, y0, 48, hh); for (const [a, b, p, q, n] of [[-0.31, -0.28, 46, 48, 5], [0.3, -0.29, 44, 46, 5], [-0.31, 0.28, 45, 47, 5], [0.31, 0.28, 47, 46, 5], [0, -0.36, 30, 24, 4], [0, 0.36, 31, 24, 5], [0, 0, 38, 40, 4]]) cok(cx + a * g + (r() - 0.5) * 12, cy + b * hh + (r() - 0.5) * 12, p, q, n, r() * 6); }
  if (!kab) { for (let i = 0; i < 5200; i++) { x.fillStyle = r() < 0.6 ? "rgba(60,46,34,.14)" : "rgba(236,222,200,.16)"; x.fillRect(r() * W, r() * H, 1 + r() * 5, 1 + r() * 3); } lekele(x, W, H, 4407, 0.26); } return c; };
// Tuğla kümbetin kapatılmış açıklığı: devşirme parçalar fotoğraftaki yerlerinde (1,36 x 1,2 m). Oyma parçanın yazısı okunamadığı için yüzü boş bırakıldı.
const devsir = (kab) => { const W = 680, H = 1000, [c, x] = tuval(W, H), r = rasgele(4408); x.fillStyle = kab ? "#8c8c8c" : "#b9a588"; x.fillRect(0, 0, W, H); x.fillStyle = kab ? "#969696" : "#ddd5c4"; x.beginPath(); for (const [X, Y] of [[0, 560], [90, 578], [180, 570], [300, 566], [304, 800], [530, 830], [600, 700], [680, 640], [680, 1000], [0, 1000]]) x.lineTo(X, Y); x.fill(); for (let i = 0; i < 16000; i++) { const v = r(); x.fillStyle = kab ? `rgba(${v < 0.5 ? "0,0,0" : "255,255,255"},${r() * 0.16})` : v < 0.5 ? `rgba(110,86,60,${r() * 0.16})` : `rgba(255,250,238,${r() * 0.2})`; x.beginPath(); x.ellipse(r() * W, r() * H, 1 + r() * 7, 0.6 + r() * 2.4, (r() - 0.5) * 0.9, 0, 7); x.fill(); } x.fillStyle = kab ? "#5a5a5a" : "rgba(110,104,96,0.5)"; for (const q of [[0, 706, 304, 2.5], [238, 590, 2.5, 116], [304, 590, 2.5, 400], [600, 706, 80, 2.5]]) x.fillRect(...q);
  const par = (X, Y, w, h, f, t = 0.16, v = 190) => { x.fillStyle = kab ? `rgb(${v},${v},${v})` : f; x.beginPath(); let ko = 0; for (let k = 0; k < 90; k++) { const a = (k / 90) * PI2; ko = ko * 0.72 + (r() - 0.5) * t * 0.62; const q = 1 - t * 0.35 + ko; x.lineTo(X + w / 2 + Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** 0.4 * (w / 2) * q, Y + h / 2 + Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** 0.4 * (h / 2) * q); } x.closePath(); x.fill(); if (!kab) { x.save(); x.clip(); for (let i = 0; i < (w * h) / 34; i++) { x.fillStyle = r() < 0.6 ? `rgba(60,44,30,${r() * 0.2})` : `rgba(255,246,230,${r() * 0.2})`; x.beginPath(); x.ellipse(X + r() * w, Y + r() * h, 1 + r() * 6, 1 + r() * 3, r() * 3, 0, 7); x.fill(); } x.restore(); } };
  for (const [X, Y, w, h, f] of [[50, 6, 95, 24, "#8a7264"], [165, 6, 95, 26, "#8e7464"], [275, 4, 80, 40, "#87705f"], [470, 6, 110, 34, "#8f7665"], [270, 52, 380, 26, "#8d7260"], [245, 118, 190, 122, "#847868"], [468, 122, 190, 104, "#b09a78"], [112, 262, 256, 48, "#8f8779"], [385, 250, 235, 54, "#d8cbb4"], [28, 344, 420, 28, "#8d736c"], [520, 340, 130, 18, "#8b6a58"], [22, 380, 165, 48, "#86705f"], [230, 380, 250, 38, "#937668"], [490, 382, 170, 40, "#927a69"], [60, 432, 236, 40, "#8a7360"], [24, 476, 240, 98, "#efe6d3"], [303, 428, 172, 502, "#e3d5b8"], [488, 424, 52, 30, "#7a6450"], [476, 467, 54, 443, "#9c8271"], [534, 420, 144, 390, "#a08c6c"], [540, 790, 106, 150, "#d3c4a6"], [42, 605, 165, 90, "#92796a"], [252, 602, 38, 94, "#7d6a58"], [10, 727, 170, 140, "#807160"], [182, 735, 110, 210, "#d2c6b0"], [24, 905, 128, 62, "#c4b3a0"]]) par(X, Y, w, h, f);
  // oyma parça: yazısı okunamadı, yalnız kenar çizgisi
  par(12, 60, 226, 196, "#a08d76", 0.03, 150); x.strokeStyle = kab ? "#6a6a6a" : "rgba(84,68,52,.55)"; x.lineWidth = 5; x.strokeRect(36, 82, 178, 152);
  if (!kab) lekele(x, W, H, 4419, 0.14); return c; };
// Türbe kapılarının önündeki eski taş örgü: iri gözenekli, sararmış taşlar
// Eski duvar: kenarları aşınmış, yer yer dökülüp oyulmuş açık taşlar; derzler sıvanmış, sıralar kayık
const eskiTas = (kab) => { const n = 1024, [c, x] = tuval(n), r = rasgele(4410), K = ["#cdc2ac", "#c6baa3", "#d3c8b3", "#c0b39b", "#c9bda6", "#b3a48c", "#cfc4af", "#bdaf97", "#8f7e66"], H = [118, 84, 132, 96, 110, 78, 126, 88, 104, 88]; x.fillStyle = kab ? "#747474" : "#b8ab95"; x.fillRect(0, 0, n, n); let y = 0;
  for (const q of H) { let X = r() * 120; const x0 = X; while (X < n + x0 - 60) { const w = Math.min(70 + r() ** 1.5 * 230, n + x0 - X), v = 150 + r() * 60, f = K[(r() * (r() < 0.25 ? 9 : 8)) | 0], dy = (r() - 0.5) * 12, P = [], m = 7; for (const [a, b, e, g] of [[0, 0, 1, 0], [1, 0, 0, 1], [1, 1, -1, 0], [0, 1, 0, -1]]) for (let k = 0; k < m; k++) { const t = k / m, kose = Math.min(t, 1 - t) < 0.08 ? 6 : 0; P.push([(a + e * t) * w + (a ? -1 : 1) * (4 + kose + r() * 6) * (e ? 0.6 : 1), dy + (b + g * t) * q + (b ? -1 : 1) * (4 + kose + r() * 6) * (g ? 0.6 : 1)]); }
      const T = rasgele((X * 13 + y) | 0), oy = Array.from({ length: 2 + (T() * 5) | 0 }, () => [T() * w, T() * q, 5 + T() ** 2 * 26, 4 + T() ** 2 * 15, T() * 3]), bn = Array.from({ length: (w * q) / 46 }, () => [T(), T() * w, T() * q, 0.6 + T() ** 3 * 5, 0.6 + T() ** 3 * 3.4, T()]);
      for (const o of [0, -n]) { x.save(); x.translate(X + o, y); x.beginPath(); P.forEach(([a, b], k) => (k ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); x.fillStyle = kab ? `rgb(${v},${v},${v})` : f; x.fill(); if (!kab) { x.strokeStyle = "rgba(92,72,50,.42)"; x.lineWidth = 2.6; x.stroke(); } x.clip(); for (const [s, a, b, e, g, z] of bn) { x.fillStyle = kab ? `rgba(0,0,0,${0.1 + z * 0.35})` : s < 0.55 ? `rgba(96,74,50,${0.06 + z * 0.24})` : `rgba(255,248,232,${z * 0.36})`; x.beginPath(); x.ellipse(a, b, e, g, z * 3, 0, 7); x.fill(); } for (const [a, b, e, g, z] of oy) { x.fillStyle = kab ? "rgba(20,20,20,.55)" : "rgba(84,64,44,.34)"; x.beginPath(); x.ellipse(a, b, e, g, z, 0, 7); x.fill(); x.fillStyle = kab ? "rgba(0,0,0,.3)" : "rgba(60,44,30,.3)"; x.beginPath(); x.ellipse(a - e * 0.1, b - g * 0.25, e * 0.7, g * 0.6, z, 0, 7); x.fill(); } x.restore(); }
      X += w; } y += q; }
  if (!kab) lekele(x, n, n, 4411, 0.24); return c; };

let onb = null; unutulacak(() => (onb = null));
export function kiMalzeme(cep) {
  if (onb) return onb; const Y = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.94, ...o }), gz = gozenekDoku(), kis = (c) => { if (!cep) return c; const [y, x] = tuval(c.width / 2, c.height / 2); x.drawImage(c, 0, 0, y.width, y.height); return y; };
  const iki = (c, o) => { const t = doku(kis(c), o); t.repeat.set(2, 2); return t; }, cift = (f, m, b, o = {}) => Y({ map: m(f(0)), bumpMap: m(f(1), { renk: false }), bumpScale: b, ...o }), tek = (c, o) => doku(kis(c), { tekrar: false, ...o }), dos = (c, o) => doku(kis(c), o);
  return (onb = { ...dogaMalzeme(),
    kiOrgu: cift(orgu, iki, 2.6), kiPetek: cift(petek, dos, 2), kiKusak: cift(kusak, tek, 2.4), kiDevsir: cift(devsir, tek, 2.2), kiEski: cift(eskiTas, iki, 2.4),
    kiTugla: isle(Y({ map: gz }), "puruzlu", { uv: [4, 4], guc: 0.7, kabart: 0.9, doy: 0.1 }), kiTas: isle(Y({ map: gz }), "tas", { uv: [4, 4], guc: 0.7, kabart: 1, doy: 0.12, buyut: 0.6 }), kiBeyaz: isle(Y({ map: gz, roughness: 0.85 }), "puruzlu", { uv: [4, 4], guc: 0.14, kabart: 0.3, doy: 0.05 }),
    kiAhsap: isle(Y({ map: gz, roughness: 0.6 }), "ahsap", { uv: [1.6, 1.6], guc: 0.5, kabart: 0.4, doy: 0.1 }), kiDemir: Y({ roughness: 0.5, metalness: 0.4 }), kiDuz: Y({ roughness: 0.75 }), kiKara: Y({ color: "#0e0c0b", roughness: 0.35 })
  });
}
