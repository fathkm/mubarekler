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

export const R = {
  tugA: T_(["#caa67d", "#c39c73", "#d1ae87", "#bb946d", "#c79f78", "#cdaa82", "#b68c69", "#bd956e"]), dzA: renk("#ab8d6d"),
  tugB: T_(["#e0c294", "#dabb8c", "#e6ca9e", "#d4b385", "#ddbe90", "#e3c698", "#d6b187", "#dcbc90"]), dzB: renk("#bd9f77"),
  kulA: T_(["#b9a083", "#ad9478", "#c4ac90", "#a58c70", "#b39a7c", "#bba488", "#9c8369", "#c9b295"]), kulB: T_(["#fbe9c9", "#f4e0be", "#ffefd2", "#eed8b4", "#f8e5c4", "#fcebcc", "#e8d0aa", "#f3dfbe"]),
  kahve: T_(["#a08363", "#977a5b", "#a88b6b", "#8f7255", "#9d8062", "#b09473"]), harcA: renk("#bfa381"), sari: T_(["#c3a684", "#ba9d7b", "#ccb08e", "#b59776"]),
  beyaz: T_(["#fff0d4", "#f9e8ca", "#fff5df", "#f3e0c0", "#fdedcf"]), eski: T_(["#c8b596", "#bda786", "#d3c2a5", "#a98c69", "#c4ad8c", "#b69c79", "#cfbd9f", "#9c7a56"]), harcE: renk("#b9a68c"),
  temB: T_(["#e2d5bd", "#d8c8ac", "#e9dec9", "#cdb795", "#ddceb3"]), kapi: renk("#6e3a1e")
};

/* ---------- Çizimler ---------- */
// 2 m'lik döşenebilir tuğla örgü (32 sıra): telefonda ve uzaktaki kümbette tek tek tuğla yerine
const orgu = (kab) => { const n = 1024, [c, x] = tuval(n), r = rasgele(4401), h = n / 32; x.fillStyle = kab ? "#262626" : "#c0b3a4"; x.fillRect(0, 0, n, n); for (let j = 0; j < 32; j++) { const m = 9, w = n / m; for (let i = 0; i < m; i++) { const X = (i + (j % 2) * 0.5) * w + (r() - 0.5) * 14, v = 206 + r() * 49, y = j * h + 5 + r() * 2, b = h - 11 - r() * 3; for (const o of [0, -n]) { x.fillStyle = kab ? `rgb(${v},${v},${v})` : `rgb(${v},${v * 0.985},${v * 0.965})`; x.beginPath(); x.roundRect(X + o + 4, y, w - 8, b, 6); x.fill(); } } } if (!kab) lekele(x, n, n, 4402, 0.14); return c; };
// Kemerli kör nişlerin içi: soluk harç ağına oturmuş, şaşırtmalı kahverengi taşlar (2,4 m kare)
const petek = (kab) => { const n = 1024, [c, x] = tuval(n), r = rasgele(4403), K = ["#927358", "#9a7b5f", "#886a51", "#a08267", "#95765b", "#a4866a"]; x.fillStyle = kab ? "#9a9a9a" : "#bfa17f"; x.fillRect(0, 0, n, n); if (!kab) lekele(x, n, n, 4404, 0.2);
  const N = 8, M = 8, w = n / N, h = n / M; for (let j = 0; j < M * 2; j++) for (let i = -1; i <= N; i++) { const X = (i + (j % 2) * 0.5) * w + w * 0.25 + (r() - 0.5) * 5, Y = (j * h) / 2 + h * 0.25 + (r() - 0.5) * 5, a = w * (0.255 + r() * 0.04), b = h * (0.3 + r() * 0.05), v = 60 + r() * 50; x.fillStyle = kab ? `rgb(${v},${v},${v})` : K[(r() * 6) | 0]; x.beginPath(); for (let k = 0; k < 6; k++) { const t = (k / 6) * PI2 + Math.PI / 6 + (r() - 0.5) * 0.12; x.lineTo(X + Math.cos(t) * a, Y + Math.sin(t) * b); } x.closePath(); x.lineJoin = "round"; x.lineWidth = 9; x.strokeStyle = x.fillStyle; x.stroke(); x.fill(); }
  if (!kab) lekele(x, n, n, 4405, 0.22); return c; };
// Saçak altındaki taş-tuğla kuşak: bir yüz boyunca (2,95 x 0,8 m) beş çarpı örgülü göz, aralarında dik taşlar
const kusak = (kab) => { const W = 1536, H = 416, [c, x] = tuval(W, H), r = rasgele(4406), K = ["#a08064", "#a7876b", "#97775c", "#ad8e72"], tas = (X, Y, w, h) => { const v = 120 + r() * 60; x.fillStyle = kab ? `rgb(${v},${v},${v})` : K[(r() * 4) | 0]; x.beginPath(); x.roundRect(X + 3, Y + 3, w - 6, h - 6, 5); x.fill(); };
  x.fillStyle = kab ? "#6a6a6a" : "#b89a7b"; x.fillRect(0, 0, W, H); for (const [y, h] of [[0, 92], [H - 78, 78]]) { let X = -r() * 90; while (X < W) { const w = 70 + r() * 210; tas(X, y, w, h); X += w; } } for (const X of [0, W - 40]) tas(X, 92, 40, H - 170);
  const y0 = 98, y1 = H - 84, hh = y1 - y0, u = (W - 92) / 5; for (let i = 0; i < 5; i++) { const X = 46 + i * u, g = u - 52, cx = X + g / 2, cy = (y0 + y1) / 2; if (i < 4) tas(X + g + 4, y0, 44, hh);
    x.save(); x.beginPath(); x.rect(X, y0, g, hh); x.clip(); tas(X, y0, g, hh); const cz = (a, b, e, f, l, s) => { x.lineWidth = l; x.strokeStyle = s; x.beginPath(); x.moveTo(a, b); x.lineTo(e, f); x.stroke(); }, k = 26, sr = kab ? "#e6e6e6" : "#c5a786", dr = kab ? "#3a3a3a" : "#8a6c56"; for (const s of [-1, 1]) for (const o of [-1, 1]) { const f = (q, l, st) => cz(cx - s * g * 0.75 + o * q, cy - hh * 0.75, cx + s * g * 0.75 + o * q, cy + hh * 0.75, l, st); f(k + 8, 22, dr); f(k + 8, 15, sr); } x.restore();
    x.save(); x.translate(cx, cy); x.rotate(Math.PI / 4); tas(-19, -19, 38, 38); x.restore(); x.strokeStyle = kab ? "#dcdcdc" : "#c0a182"; x.lineWidth = 9; x.strokeRect(X + 4, y0 + 4, g - 8, hh - 8); }
  if (!kab) lekele(x, W, H, 4407, 0.26); return c; };
// Tuğla kümbetin kapatılmış açıklığı: devşirme parçalar fotoğraftaki yerlerinde (1,36 x 1,2 m). Oyma parçanın yazısı okunamadı, yerine örgü bezeme kondu.
const devsir = (kab) => { const W = 680, H = 1000, [c, x] = tuval(W, H), r = rasgele(4408); x.fillStyle = kab ? "#8c8c8c" : "#c7ab84"; x.fillRect(0, 0, W, H); x.fillStyle = kab ? "#969696" : "#ddd5c4"; x.beginPath(); for (const [X, Y] of [[0, 560], [90, 578], [180, 570], [300, 566], [304, 800], [530, 830], [600, 700], [680, 640], [680, 1000], [0, 1000]]) x.lineTo(X, Y); x.fill(); for (let i = 0; i < 16000; i++) { const v = r(); x.fillStyle = kab ? `rgba(${v < 0.5 ? "0,0,0" : "255,255,255"},${r() * 0.16})` : v < 0.5 ? `rgba(110,86,60,${r() * 0.16})` : `rgba(255,250,238,${r() * 0.2})`; x.beginPath(); x.ellipse(r() * W, r() * H, 1 + r() * 7, 0.6 + r() * 2.4, (r() - 0.5) * 0.9, 0, 7); x.fill(); } x.fillStyle = kab ? "#5a5a5a" : "rgba(110,104,96,0.5)"; for (const q of [[0, 706, 304, 2.5], [238, 590, 2.5, 116], [304, 590, 2.5, 400], [600, 706, 80, 2.5]]) x.fillRect(...q);
  const par = (X, Y, w, h, f, t = 0.16, v = 190) => { x.fillStyle = kab ? `rgb(${v},${v},${v})` : f; x.beginPath(); let ko = 0; for (let k = 0; k < 90; k++) { const a = (k / 90) * PI2; ko = ko * 0.72 + (r() - 0.5) * t * 0.62; const q = 1 - t * 0.35 + ko; x.lineTo(X + w / 2 + Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** 0.4 * (w / 2) * q, Y + h / 2 + Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** 0.4 * (h / 2) * q); } x.closePath(); x.fill(); if (!kab) { x.save(); x.clip(); for (let i = 0; i < (w * h) / 34; i++) { x.fillStyle = r() < 0.6 ? `rgba(60,44,30,${r() * 0.2})` : `rgba(255,246,230,${r() * 0.2})`; x.beginPath(); x.ellipse(X + r() * w, Y + r() * h, 1 + r() * 6, 1 + r() * 3, r() * 3, 0, 7); x.fill(); } x.restore(); } };
  for (const [X, Y, w, h, f] of [[50, 6, 95, 24, "#8a7264"], [165, 6, 95, 26, "#8e7464"], [275, 4, 80, 40, "#87705f"], [470, 6, 110, 34, "#8f7665"], [270, 52, 380, 26, "#8d7260"], [245, 118, 190, 122, "#847868"], [468, 122, 190, 104, "#b99a6c"], [112, 262, 256, 48, "#8f9284"], [385, 250, 235, 54, "#d8cbb4"], [28, 344, 420, 28, "#8d736c"], [520, 340, 130, 18, "#8b6a58"], [22, 380, 165, 48, "#86705f"], [230, 380, 250, 38, "#937668"], [490, 382, 170, 40, "#927a69"], [60, 432, 236, 40, "#937158"], [24, 476, 240, 98, "#efe6d3"], [303, 428, 172, 502, "#e3d5b8"], [488, 424, 52, 30, "#7a6450"], [476, 467, 54, 443, "#9c8271"], [534, 420, 144, 390, "#a98a5c"], [540, 790, 106, 150, "#d3c4a6"], [42, 605, 165, 90, "#92796a"], [252, 602, 38, 94, "#7d6a58"], [10, 727, 170, 140, "#807160"], [182, 735, 110, 210, "#d2c6b0"], [24, 905, 128, 62, "#c4b3a0"]]) par(X, Y, w, h, f);
  // oyma parça: köşeli çerçevede birbirine geçen dallar
  par(12, 60, 226, 196, "#a98f70", 0.03, 150); x.save(); x.beginPath(); x.rect(30, 74, 180, 170); x.clip(); x.fillStyle = kab ? "#2e2e2e" : "#6f5a44"; x.fillRect(30, 74, 180, 170); x.lineCap = "round"; for (const [l, s] of [[21, kab ? "#707070" : "#8a7256"], [13, kab ? "#c8c8c8" : "#b89c79"]]) { x.lineWidth = l; x.strokeStyle = s; for (const [cx, cy, q, a, b] of [[88, 170, 44, 0, 6.3], [150, 130, 36, 0, 6.3], [168, 214, 34, 2.4, 6.6], [60, 104, 34, -0.6, 3.4]]) { x.beginPath(); x.arc(cx, cy, q, a, b); x.stroke(); } x.beginPath(); x.moveTo(34, 236); x.bezierCurveTo(90, 190, 60, 130, 118, 82); x.moveTo(118, 240); x.bezierCurveTo(140, 180, 180, 180, 204, 92); x.stroke(); } x.restore();
  if (!kab) lekele(x, W, H, 4419, 0.14); return c; };
// Türbe kapılarının önündeki eski taş örgü: iri gözenekli, sararmış taşlar
const eskiTas = (kab) => { const n = 1024, [c, x] = tuval(n), r = rasgele(4410), K = ["#c6b595", "#b9a686", "#d2c4a9", "#b59d7a", "#c0ab8a", "#a68a68", "#cbbb9d", "#b5a07e"], H = [142, 88, 156, 104, 130, 84, 150, 78, 92]; x.fillStyle = kab ? "#8a8a8a" : "#b7a38a"; x.fillRect(0, 0, n, n); let y = 0; for (const q of H) { let X = r() * 120; const x0 = X; while (X < n + x0 - 60) { const w = Math.min(80 + r() ** 1.6 * 300, n + x0 - X), v = 110 + r() * 80, f = K[(r() * 8) | 0]; for (const o of [0, -n]) { x.save(); x.beginPath(); x.roundRect(X + o + 5 + r() * 5, y + 5 + r() * 5, w - 11 - r() * 5, q - 11 - r() * 5, 7); x.fillStyle = kab ? `rgb(${v},${v},${v})` : f; x.fill(); x.clip(); const e = rasgele((X * 13 + y) | 0); for (let i = 0; i < (w * q) / 42; i++) { const s = e(); x.fillStyle = kab ? `rgba(0,0,0,${0.15 + e() * 0.5})` : s < 0.62 ? `rgba(86,64,42,${0.1 + e() * 0.35})` : `rgba(255,248,232,${e() * 0.4})`; x.beginPath(); x.ellipse(X + o + e() * w, y + e() * q, 0.6 + e() ** 3 * 6, 0.6 + e() ** 3 * 4, e() * 3, 0, 7); x.fill(); } x.restore(); } X += w; } y += q; } if (!kab) lekele(x, n, n, 4411, 0.24); return c; };

let onb = null; unutulacak(() => (onb = null));
export function kiMalzeme(cep) {
  if (onb) return onb; const Y = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.94, ...o }), gz = gozenekDoku(), kis = (c) => { if (!cep) return c; const [y, x] = tuval(c.width / 2, c.height / 2); x.drawImage(c, 0, 0, y.width, y.height); return y; };
  const iki = (c, o) => { const t = doku(kis(c), o); t.repeat.set(2, 2); return t; }, cift = (f, m, b, o = {}) => Y({ map: m(f(0)), bumpMap: m(f(1), { renk: false }), bumpScale: b, ...o }), tek = (c, o) => doku(kis(c), { tekrar: false, ...o }), dos = (c, o) => doku(kis(c), o);
  return (onb = { ...dogaMalzeme(),
    kiOrgu: cift(orgu, iki, 2.6), kiPetek: cift(petek, dos, 2), kiKusak: cift(kusak, tek, 2.4), kiDevsir: cift(devsir, tek, 2.2), kiEski: cift(eskiTas, iki, 2.2),
    kiTugla: isle(Y({ map: gz }), "puruzlu", { uv: [4, 4], guc: 0.7, kabart: 0.9, doy: 0.1 }), kiTas: isle(Y({ map: gz }), "tas", { uv: [4, 4], guc: 0.7, kabart: 1, doy: 0.12, buyut: 0.6 }), kiBeyaz: isle(Y({ map: gz, roughness: 0.85 }), "puruzlu", { uv: [4, 4], guc: 0.14, kabart: 0.3, doy: 0.05 }),
    kiAhsap: isle(Y({ map: gz, roughness: 0.6 }), "ahsap", { uv: [1.6, 1.6], guc: 0.5, kabart: 0.4, doy: 0.1 }), kiDemir: Y({ roughness: 0.5, metalness: 0.4 }), kiDuz: Y({ roughness: 0.75 }), kiKara: Y({ color: "#0e0c0b", roughness: 0.35 })
  });
}
