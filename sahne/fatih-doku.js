// FATİH SULTAN MEHMED TÜRBESİ: fotoğraftan yeniden çizilen kaplamalar (mermer levha, saçak altı, şebeke, örtü, kalem işi)
import { rasgele, tuval } from "./dokular.js";
import { rumi as dal } from "./hudayi-ic.js";
import { sarma, gul, yaz, eskit } from "./bursa-ortak.js";

const ciz = (w, h, ta, f) => { const [c, x] = tuval(w, h); if (ta) { x.fillStyle = ta; x.fillRect(0, 0, w, h); } f(x, w, h, rasgele(1481)); return c; };
const T2 = 6.2832, yol = (x, p, kapa = true) => { x.beginPath(); p.forEach((q, i) => x[i ? "lineTo" : "moveTo"](...q)); if (kapa) x.closePath(); };

// Marmara mermeri levhalar: açık gri zeminde eğik duman damarları
export const mermer = () => ciz(2048, 2048, "#c9c7c0", (x, w, h, r) => {
  const N = 5, H = h / N; for (let j = 0; j < N; j++) { let X = -r() * 500; while (X < w) { const L = 380 + r() * 420, t = 172 + r() * 50; x.save(); x.beginPath(); x.rect(X, j * H, L, H); x.clip(); x.fillStyle = `rgb(${t | 0},${(t - 1) | 0},${(t - 6) | 0})`; x.fillRect(X, j * H, L, H); const e = (r() - 0.5) * 1.5, n = 12 + r() * 12; for (let i = 0; i < n; i++) { const kk = r(), Y = j * H - 200 + r() * (H + 400), g = 3 + r() * r() * 46; x.strokeStyle = kk < 0.62 ? `rgba(98,102,106,${0.06 + r() * 0.17})` : `rgba(244,244,240,${0.08 + r() * 0.2})`; x.lineWidth = g; x.beginPath(); for (let k = 0; k <= 10; k++) x.lineTo(X + (L * k) / 10, Y + e * L * (k / 10) + Math.sin(k * 0.9 + i) * 11 + (r() - 0.5) * 8); x.stroke(); } x.restore(); x.fillStyle = "rgba(96,96,92,.5)"; x.fillRect(X, j * H, 3, H); X += L; } x.fillStyle = "rgba(96,96,92,.5)"; x.fillRect(0, j * H, w, 3); }
  for (let i = 0; i < 34; i++) { const X = r() * w, Y = r() * h, g = x.createLinearGradient(0, Y, 0, Y + 420); g.addColorStop(0, "rgba(82,80,72,.13)"); g.addColorStop(1, "rgba(82,80,72,0)"); x.fillStyle = g; x.fillRect(X, Y, 12 + r() * 46, 420); } eskit(x.canvas, x, 53, 0.08);
});

// Saçak altı: fildişi silmeler, altın boncuk dizileri, oyma dallı panolar. Yatay eksen ön ortadan iki yana 12'şer birim
const oyma = (x, p, m, s, yelpaze) => { // çokgen içinde sık kabartma dal
  x.save(); yol(x, p); x.fillStyle = "#6e5731"; x.fill(); x.clip(); const X0 = Math.min(...p.map((q) => q[0])), X1 = Math.max(...p.map((q) => q[0])), Y0 = Math.min(...p.map((q) => q[1])), Y1 = Math.max(...p.map((q) => q[1])), a = 104 * s;
  for (let Y = Y0 - 20; Y < Y1 + a; Y += a * 0.82) for (let i = 0; m[0] + i * a - a < X1 || m[0] - i * a + a > X0; i++) for (const e of i ? [-1, 1] : [1]) sarma(x, m[0] + e * i * a, Y + (i % 2 ? a * 0.4 : 0), a * 0.5, e, { dal: "#a98a4c", yaprak: ["#c9ad72", "#9c7d42", "#dcc48d"], cicek: ["#c9ad72", "#c9ad72", "#7d6230"], kalin: 9 * s, bas: 1.2, tur: 7 });
  if (yelpaze) { const [X, Y] = m, R = 74 * s; x.fillStyle = "#4e3b1d"; x.beginPath(); x.ellipse(X, Y, R * 1.35, R * 0.98, 0, 0, 7); x.fill(); for (let i = 0; i < 9; i++) { const t = Math.PI * (1 + (i + 0.5) / 9); x.save(); x.translate(X, Y + R * 0.35); x.rotate(t + Math.PI / 2); x.fillStyle = i % 2 ? "#a98f56" : "#cdb67f"; x.beginPath(); x.ellipse(0, -R * 0.62, R * 0.17, R * 0.58, 0, 0, 7); x.fill(); x.restore(); } x.fillStyle = "#cbb27a"; x.beginPath(); x.ellipse(X, Y + R * 0.5, R * 0.62, R * 0.2, 0, 0, 7); x.fill(); }
  x.restore();
};
const boncuk = (x, p, g, kapa = true) => { yol(x, p, kapa); x.strokeStyle = "#6a5228"; x.lineWidth = g * 1.5; x.stroke(); x.setLineDash([g * 0.1, g * 1.25]); x.lineCap = "round"; x.strokeStyle = "#d9bf84"; x.lineWidth = g; x.stroke(); x.setLineDash([]); x.lineCap = "butt"; };
const buz = (p, k) => { const m = [0, 1].map((i) => p.reduce((t, q) => t + q[i], 0) / p.length); return p.map((q) => q.map((v, i) => m[i] + (v - m[i]) * k[i])); };
export const sacak = () => ciz(4096, 1024, "#c6b88f", (x, w, h, r) => {
  const X = (s) => w / 2 + (s * w) / 24, Y = (t) => h - t * h; // t: 0 duvar dibi, 1 dış kenar
  for (const [t, g, c] of [[0.985, 26, "#c8b88f"], [0.93, 5, "#8c7443"], [0.88, 7, "#efe5c8"], [0.845, 5, "#a08853"], [0.05, 30, "#b9a26c"], [0.1, 6, "#efe5c8"]]) { x.fillStyle = c; x.fillRect(0, Y(t) - g / 2, w, g); }
  for (const t of [0.955, 0.86, 0.025]) boncuk(x, [[0, Y(t)], [w, Y(t)]], 13, false);
  // Dış kenarda yatık yaprak dizisi
  for (let i = 0; i < 220; i++) { x.fillStyle = i % 2 ? "#a98c50" : "#c9b27c"; x.beginPath(); x.ellipse((i + 0.5) * (w / 220), Y(0.905), 9, 4.5, 0.5, 0, 7); x.fill(); }
  const pano = (c, m, s, y, d = 1) => { const p = c.map(([a, b]) => [X(a), Y(b)]); for (const [k, g, q] of [[1.0, 12, "#efe5c6"], [0.965, 5, "#9b824c"]]) { yol(x, buz(p, [k, k])); x.strokeStyle = q; x.lineWidth = g; x.stroke(); } boncuk(x, buz(p, [0.92, 0.9]), 12); const ic = buz(p, [0.84, 0.8]); oyma(x, ic, [X(m[0]), Y(m[1])], s, y); yol(x, ic); x.strokeStyle = "#ece0bd"; x.lineWidth = 4; x.stroke(); };
  for (const e of [-1, 1]) { const f = (l) => l.map(([a, b]) => [e * a, b]);
    for (const [a, b] of [[4.3, 1.9], [4.3, 6.7]]) for (const [k, g, c] of [[-0.09, 5, "#7d6636"], [0, 16, "#e6dab4"], [0.09, 5, "#7d6636"], [0.2, 4, "#9a8350"], [-0.2, 4, "#9a8350"]]) { x.strokeStyle = c; x.lineWidth = g; x.beginPath(); for (let i = 0; i <= 20; i++) { const t = i / 20; x.lineTo(X(e * (a + (b - a) * t ** 0.8 + k)), Y(0.04 + 0.78 * t)); } x.stroke(); }
    pano(f([[4.3, 0.14], [2.55, 0.62], [2.5, 0.8], [4.3, 0.82], [6.1, 0.8], [6.05, 0.62]]), [e * 4.3, 0.6], 1, true); // köşe
    pano(f([[1.62, 0.6], [2.95, 0.3], [3.75, 0.1], [2.5, 0.12], [1.62, 0.34]]), [e * 2.3, 0.35], 0.7); pano(f([[6.98, 0.6], [5.65, 0.3], [4.85, 0.1], [6.1, 0.12], [6.98, 0.34]]), [e * 6.3, 0.35], 0.7);
    pano(f([[7.05, 0.8], [9.75, 0.8], [9.75, 0.4], [8.4, 0.12], [7.05, 0.4]]), [e * 8.4, 0.55], 1, true); pano(f([[10, 0.8], [11.75, 0.8], [11.75, 0.16], [10, 0.32]]), [e * 10.85, 0.5], 0.8);
  }
  pano([[-1.62, 0.8], [1.62, 0.8], [1.55, 0.4], [0, 0.12], [-1.55, 0.4]], [0, 0.55], 1, true); eskit(x.canvas, x, 91, 0.16);
});

// Alt pencerelerin tunç şebekesi: ince düşey çubuk, altta üstte ve ortada kıvrımlı kuşak, kenarda ahşap çerçeve
export const demir = () => ciz(640, 1172, null, (x, w, h) => {
  x.fillStyle = "#8a4c1f"; x.fillRect(0, 0, w, 26); x.fillRect(0, h - 26, w, 26); x.fillRect(0, 0, 40, h); x.fillRect(w - 40, 0, 40, h); const cz = (c, l, f) => { x.strokeStyle = c; x.lineWidth = l; x.beginPath(); f(); x.stroke(); }; x.lineCap = "round";
  for (let i = 0; i <= 16; i++) cz("#6b5128", 11, () => { x.moveTo(62 + i * 32.2, 24); x.lineTo(62 + i * 32.2, h - 24); }); for (const Y of [40, 96, 250, 470, 700, 920, 1076, 1132]) cz("#6d5226", 10, () => { x.moveTo(40, Y); x.lineTo(w - 40, Y); });
  const ku = (Y, H, R, n) => { for (let i = 0; i < n; i++) { const X = 64 + (i + 0.5) * ((w - 128) / n); for (const s of [-1, 1]) for (const q of [-1, 1]) cz(q > 0 ? "#a88443" : "#8c6b33", 8, () => { for (let k = 0; k <= 22; k++) { const t = k / 22, a = -1.57 + s * t * 7, z = R * (1 - t * 0.78); x.lineTo(X + s * R * 0.98 + z * Math.cos(a) * 0.9, Y + q * H * 0.27 + q * z * Math.sin(a)); } }); x.fillStyle = "#c39b52"; x.beginPath(); x.ellipse(X, Y, 11, 17, 0, 0, 7); x.fill(); } };
  ku(172, 146, 33, 4); ku(585, 220, 38, 4); ku(998, 146, 33, 4);
});

// Sundurma doğramaları. on: ortası kapı boşluklu ön kemer; değilse yan kemer
export const dograma = (on, W, H) => ciz(1024, Math.round((1024 * H) / W), null, (x, w, h) => {
  const m = w / W, R = w / 2, kah = "#3f2110", acik = "#5e341b"; x.lineCap = "round"; const cz = (l, f, c = kah) => { x.strokeStyle = c; x.lineWidth = l * m; x.beginPath(); f(); x.stroke(); }, di = (X, a, b, l = 0.05, c) => cz(l, () => { x.moveTo(X * m, a); x.lineTo(X * m, b); }, c), ya = (Y, a, b, l = 0.05, c) => cz(l, () => { x.moveTo(a * m, Y); x.lineTo(b * m, Y); }, c), Y = (q) => h - q * m;
  const kem = (d) => { x.moveTo(R - d, R); x.arc(R, R, d, Math.PI, 0); }; for (const [d, l] of [[R - 0.06 * m, 0.13], [R * 0.7, 0.035], [R * 0.36, 0.035]]) cz(l, () => kem(d)); // kemer içi: birbirine geçen yaylar
  for (let i = 0; i <= 8; i++) { const t = Math.PI + (i * Math.PI) / 8; cz(0.035, () => { x.moveTo(R + R * 0.36 * Math.cos(t), R + R * 0.36 * Math.sin(t)); const u = t + 0.4; x.quadraticCurveTo(R + R * 0.62 * Math.cos(u), R + R * 0.62 * Math.sin(u), R + R * 0.94 * Math.cos(t), R + R * 0.94 * Math.sin(t)); }); cz(0.035, () => { x.moveTo(R + R * 0.36 * Math.cos(t), R + R * 0.36 * Math.sin(t)); const u = t - 0.4; x.quadraticCurveTo(R + R * 0.62 * Math.cos(u), R + R * 0.62 * Math.sin(u), R + R * 0.94 * Math.cos(t), R + R * 0.94 * Math.sin(t)); }); }
  const E = H - W / 2, dolap = (a, b, alt, ust) => { di(a, Y(ust), Y(alt), 0.1); di(b, Y(ust), Y(alt), 0.1); const n = 2, g = (b - a) / n, k = ust - alt; for (let i = 0; i < n; i++) { const o = a + g * (i + 0.5); for (const e of [-1, 1]) { di(o + e * g * 0.33, Y(ust), Y(alt), 0.022); } cz(0.045, () => x.ellipse(o * m, Y(alt + k * 0.42), g * 0.27 * m, k * 0.13 * m, 0, 0, 7)); cz(0.04, () => x.ellipse(o * m, Y(alt + k * 0.6), g * 0.12 * m, k * 0.045 * m, 0, 0, 7)); for (const q of [0.12, 0.84]) for (const e of [-1, 1]) cz(0.035, () => { for (let j = 0; j <= 18; j++) { const t = j / 18, A = -1.57 + e * t * 6, z = g * 0.22 * (1 - t * 0.75); x.lineTo((o + e * g * 0.2 + z * Math.cos(A)) * m, Y(alt + k * q) + z * Math.sin(A) * m); } }); if (i) di(a + g * i, Y(ust), Y(alt), 0.05, acik); } for (const q of [0.06, 0.24, 0.7]) ya(Y(alt + k * q), a, b, 0.045, acik); };
  ya(R, 0, W, 0.15); ya(R - 0.09 * m, 0, W, 0.03, acik);
  if (on) { dolap(0.09, W / 2 - 0.86, 0.88, E); dolap(W / 2 + 0.86, W - 0.09, 0.88, E); ya(Y(2.2), W / 2 - 0.86, W / 2 + 0.86, 0.12); for (const q of [-0.4, 0, 0.4]) di(W / 2 + q, R, Y(2.2), 0.05, acik); ya(Y(2.85), W / 2 - 0.86, W / 2 + 0.86, 0.05, acik); for (const e of [-1, 1]) di(W / 2 + e * 0.86, R, h, 0.13); } else { dolap(0.09, W / 2, 0.06, E); dolap(W / 2, W - 0.09, 0.06, E); ya(Y(0.06), 0, W, 0.14); }
});

// Gümüş şebeke: dipte kıvrımlı kuşak, birbirine geçen sivri kemerler, üstte dilimli taç ve tomurcuk uçlar (bir göz)
export const sebeke = () => ciz(256, 1024, null, (x, w, h) => {
  x.lineCap = "round"; const cz = (l, f, c = "#a09c98") => { x.strokeStyle = c; x.lineWidth = l; x.beginPath(); f(); x.stroke(); }, top = (X, Y, q, c = "#c9c6c1") => { x.fillStyle = c; x.beginPath(); x.arc(X, Y, q, 0, 7); x.fill(); };
  for (const Y of [1012, 890]) cz(18, () => { x.moveTo(0, Y); x.lineTo(w, Y); }); for (const X of [64, 192]) for (const s of [-1, 1]) cz(11, () => { for (let k = 0; k <= 20; k++) { const t = k / 20, a = 1.57 + s * t * 6.4, q = 40 * (1 - t * 0.75); x.lineTo(X + s * 20 + q * Math.cos(a), 948 + q * Math.sin(a) * 1.1); } });
  for (const X of [0, 128, 256]) { for (const s of [-1, 1]) cz(11, () => { x.moveTo(X, 880); x.quadraticCurveTo(X + s * 8, 790, X + s * 62, 770); }); cz(10, () => { x.moveTo(X, 880); x.lineTo(X, 740); }); top(X, 742, 15); } // alt kemercikler
  for (const X of [64, 192]) { cz(10, () => { x.moveTo(X, 770); x.lineTo(X - 44, 690); x.lineTo(X, 610); x.lineTo(X + 44, 690); x.closePath(); }); top(X, 690, 13); top(X, 604, 12); top(X, 772, 12); } cz(9, () => { x.moveTo(0, 690); x.lineTo(20, 690); x.moveTo(108, 690); x.lineTo(148, 690); x.moveTo(236, 690); x.lineTo(256, 690); });
  for (const X of [0, 128, 256]) { cz(15, () => { x.moveTo(X, 740); x.lineTo(X, 520); }); top(X, 640, 14); top(X, 520, 13); for (const s of [-1, 1]) cz(13, () => { x.moveTo(X, 520); x.bezierCurveTo(X, 430, X + s * 96, 420, X + s * 128, 322); }); } for (const X of [64, 192]) cz(10, () => { x.moveTo(X, 604); x.lineTo(X, 540); }); for (const X of [64, 192]) top(X, 534, 10);
  for (const Y of [318, 284]) cz(13, () => { x.moveTo(0, Y); x.lineTo(w, Y); }); for (let i = 0; i < 8; i++) top(16 + i * 32, 301, 9);
  for (const s of [-1, 1]) { cz(14, () => { x.moveTo(128 + s * 128, 268); x.quadraticCurveTo(128 + s * 50, 250, 128, 168); }); cz(10, () => { for (let k = 0; k <= 18; k++) { const t = k / 18, a = 1.57 + s * t * 6, q = 28 * (1 - t * 0.75); x.lineTo(128 + s * 40 + q * Math.cos(a), 244 + q * Math.sin(a)); } }); }
  cz(14, () => { x.moveTo(128, 170); x.lineTo(128, 110); }); top(128, 160, 17); x.fillStyle = "#bdb9b3"; for (const [a, H, g] of [[-0.75, 62, 15], [0.75, 62, 15], [0, 84, 17]]) { x.save(); x.translate(128, 122); x.rotate(a); x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(-g * 1.5, -H * 0.45, -g * 0.6, -H * 0.8, 0, -H); x.bezierCurveTo(g * 0.6, -H * 0.8, g * 1.5, -H * 0.45, 0, 0); x.fill(); x.restore(); }
});

// Örtünün sırtı: çift boncuk kenar arasında gümüş sırmalı sık dal. Fotoğraftaki celî satır harf harf okunamadığından yazı konmadı
export const ortu = () => ciz(2048, 640, "#0f0f10", (x, w, h) => {
  const s1 = "#a59c8b", s2 = "#857c6c"; for (let k = 0; k < 2; k++) for (let i = 0; i < 11; i++) { const X = (i + (k ? 1 : 0.5)) * (w / 11), Y = h / 2 + (k ? 74 : -74); if (X > w - 70) continue; sarma(x, X, Y, 108, (i + k) % 2 ? 1 : -1, { dal: s1, yaprak: [s1, s2, "#bcb3a1"], cicek: [s1, s1, "#5c554a"], kalin: 9, bas: i * 1.9 + k, tur: 7.6 }); }
  x.fillStyle = "#131314"; x.fillRect(0, 0, w, 92); x.fillRect(0, h - 92, w, 92); x.fillRect(0, 0, 62, h); x.fillRect(w - 62, 0, 62, h); for (const m of [14, 74]) { x.strokeStyle = s2; x.lineWidth = 7; x.strokeRect(m * 0.7, m, w - m * 1.4, h - 2 * m); } for (let i = 0; i < 62; i++) for (const Y of [44, h - 44]) { x.fillStyle = s1; x.beginPath(); x.ellipse(i * 33 + 18, Y, 11, 13, 0, 0, 7); x.fill(); x.fillStyle = "#131314"; x.beginPath(); x.arc(i * 33 + 18, Y, 4, 0, 7); x.fill(); } eskit(x.canvas, x, 12, 0.14);
});

// Kapı tepeliğindeki levha: fotoğrafta okunan satır
export const ayet = () => ciz(1536, 320, "#14150f", (x, w, h) => { x.strokeStyle = "#a88539"; x.lineWidth = 9; x.strokeRect(12, 12, w - 24, h - 24); yaz(x, "كل نفس ذائقة الموت", w / 2, h * 0.47, w * 0.86, 205, "#e6d6a4"); });
export const ustLevha = () => ciz(768, 512, "#14150f", (x, w, h) => { for (const s of [-1, 1]) for (const [a, Y, q] of [[104, 330, 84], [250, 390, 60], [96, 180, 52]]) sarma(x, w / 2 + s * a, Y, q, s, { dal: "#c2a35a", yaprak: ["#d9c07e", "#a88539"], cicek: ["#d9c07e", "#d9c07e", "#8a6a2a"], kalin: 6, bas: 1.4 }); });

// Duvar kalem işi: altın dallı kahve zemin, boz sütunceler, pencere arası pano. HT: duvar yüksekliği (m)
export const duvar = (HT) => ciz(1024, 2500, "#46311f", (x, w, h, r) => {
  const Y = (y) => h - (y / HT) * h, m = w / 3.93, bx = (a) => w / 2 + a * m, zem = (x0, y0, x1, y1, z, c, R) => { x.save(); x.beginPath(); x.rect(bx(x0), Y(y1), (x1 - x0) * m, ((y1 - y0) / HT) * h); x.clip(); x.fillStyle = z; x.fill(); for (let j = 0, q = Y(y1); q < Y(y0) + R; q += R * 1.55, j++) for (let i = -1; i * R * 1.9 < (x1 - x0) * m + R * 2; i++) { const X = bx(x0) + (i + (j % 2) / 2) * R * 1.9, e = (i + j) % 2 ? 1 : -1; sarma(x, X, q, R, e, { dal: c[0], yaprak: c, cicek: [c[1], c[1], c[0]], kalin: R * 0.07, bas: j + i * 2 }); } x.restore(); };
  zem(-1.97, 0.75, 1.97, HT, "#4a341d", ["#73562d", "#856432", "#5e4624"], 50);
  for (const s of [-1, 1]) { const a = s > 0 ? 1.32 : -1.62; zem(a, 0.75, a + 0.3, 7.6, "#4a463e", ["#736d60", "#857e6e", "#5f5a4e"], 20); for (const k of [0, 0.3]) { x.fillStyle = "#94703a"; x.fillRect(bx(a + k) - 6, Y(7.6), 12, h); x.fillStyle = "#2b1d0e"; x.fillRect(bx(a + k) + (k ? -10 : 7), Y(7.6), 4, h); } }
  const cer = (x0, y0, x1, y1, z) => { x.fillStyle = z; x.fillRect(bx(x0), Y(y1), (x1 - x0) * m, Y(y0) - Y(y1)); for (const [k, l, c] of [[0, 13, "#7c5f2f"], [13, 4, "#2b1a0b"], [22, 4, "#927238"]]) { x.strokeStyle = c; x.lineWidth = l; x.strokeRect(bx(x0) + k, Y(y1) + k, (x1 - x0) * m - 2 * k, Y(y0) - Y(y1) - 2 * k); } };
  cer(-0.82, 3.88, 0.82, 5.74, "#3d2416"); for (const s of [-1, 1]) for (const [a, y, R] of [[0.3, 5.2, 60], [0.56, 4.86, 40]]) sarma(x, bx(s * a), Y(y), R, s, { dal: "#8d6431", yaprak: ["#a8753a", "#8a3f22", "#7a5a2c"], cicek: ["#a8753a", "#a8753a", "#5e3015"], kalin: 5, bas: 0.8 }); gul(x, w / 2, Y(5.3), 30, ["#b08443", "#b08443", "#6e3a1c"]);
  cer(-0.66, 4.02, 0.66, 4.5, "#17150f"); for (let i = 0; i < 4; i++) sarma(x, bx(-0.42 + i * 0.28), Y(4.26), 30, i % 2 ? 1 : -1, { dal: "#a88a4e", yaprak: ["#c2a566", "#8f7440"], cicek: ["#c2a566", "#c2a566", "#6b5528"], kalin: 4, bas: i });
  cer(-1.2, 0.02, 1.2, 0.8, "#33210f"); for (const s of [-1, 1]) cer(s * 1.6 - 0.32, 0.02, s * 1.6 + 0.32, 0.8, "#33210f");
  x.strokeStyle = "#8a6a34"; x.lineWidth = 20; x.beginPath(); x.moveTo(bx(-1.02), Y(5.8)); x.lineTo(bx(-1.02), Y(7.5)); x.arc(w / 2, Y(7.5), 1.02 * m, Math.PI, 0); x.lineTo(bx(1.02), Y(5.8)); x.stroke(); x.strokeStyle = "#2b1a0b"; x.lineWidth = 5; x.stroke(); eskit(x.canvas, x, 71, 0.16);
});
