// Duvar yaşlanması (32. tur): fotoğraftan ölçülen leke haritasıyla kara yosun ve liken, çatlak; aşınmış damarlı küfeki; sarmaşık yaprağı öbeği.
import { rasgele, tuval } from "./dokular.js";

// Sürekli gürültü (0..1), kenarları birbirine tutar
const guru = (tohum, k) => { const r = rasgele(tohum), G = Float32Array.from({ length: k * k }, () => r()); return (u, v) => { const x = (((u % 1) + 1) % 1) * k, y = (((v % 1) + 1) % 1) * k, i = x | 0, j = y | 0, a = x - i, b = y - j, p = a * a * (3 - 2 * a), q = b * b * (3 - 2 * b), g = (m, n) => G[((j + n) % k) * k + ((i + m) % k)]; return (g(0, 0) * (1 - p) + g(1, 0) * p) * (1 - q) + (g(0, 1) * (1 - p) + g(1, 1) * p) * q; }; };
// Rakam satırlarından (üstten alta, 0 temiz, 9 kara) 0..1 değer; v alttan yukarı
export const haritaF = (S) => { const m = S.length, n = S[0].length, g = (i, j) => +S[Math.max(0, Math.min(m - 1, j))][Math.max(0, Math.min(n - 1, i))] / 9; return (u, v) => { const x = u * n - 0.5, y = (1 - v) * m - 0.5, i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j; return (g(i, j) * (1 - a) + g(i + 1, j) * a) * (1 - b) + (g(i, j + 1) * (1 - a) + g(i + 1, j + 1) * a) * b; }; };
// Saydam leke örtüsü: f(u, v) yoğunluk, en ve boy metre, ak: açık liken pulları, catlak: [[u, v], ...] dizileri
export const lekeT = ({ f, en, boy, px = 230, tohum = 1, ton = [46, 44, 39], acik = [112, 106, 92], guc = 0.82, ak = 0, catlak = [], akis = 0.25 }) => {
  const w = Math.round(en * px), h = Math.round(boy * px), [c, x] = tuval(w, h), r = rasgele(tohum), A = guru(tohum + 1, 9), B = guru(tohum + 2, 31), D = guru(tohum + 3, 97), E = guru(tohum + 4, 211), im = x.createImageData(w, h), d = im.data;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const u = i / w, v = 1 - j / h, a0 = u * en, b0 = v * boy, a = (a0 * 0.83 + b0 * 0.56) / 5, b = (b0 * 0.83 - a0 * 0.56) / 5, n1 = A(a, b), n2 = B(a, b), n3 = D(a, b), n4 = E(a * 1.3, b * 1.3), n5 = r(), ak2 = B((a0 / 5) * 2.3, (b0 / 5) * 0.16 + 0.37), m = Math.max(0, f(u, v)) + (ak2 - 0.5) * akis;
    const t = m * 0.98 + (n1 - 0.5) * 0.2 + (n2 - 0.5) * 0.42 + (n3 - 0.5) * 0.72 + (n4 - 0.5) * 0.62 + (n5 - 0.5) * 0.2 - 0.47, s = Math.max(0, Math.min(1, t * 2.1)), y = Math.max(0, Math.min(1, m * 1.15 - 0.1)) * (0.26 + 0.26 * n3), k = Math.max(s * guc * (0.6 + 0.4 * n4), y), q = Math.min(1, s * 0.75 + n3 * 0.35), o = (j * w + i) * 4;
    for (let z = 0; z < 3; z++) d[o + z] = acik[z] + (ton[z] - acik[z]) * q; d[o + 3] = 255 * Math.min(1, k);
  }
  x.putImageData(im, 0, 0);
  for (let i = 0; i < ak * en * boy; i++) { const u = r(), v = r(), m = f(u, v); if (r() > m * 1.3 - 0.25) continue; const q = (0.004 + r() ** 3 * 0.022) * px; x.fillStyle = `rgba(${r() < 0.75 ? "206,202,188" : "186,176,132"},${0.45 + r() * 0.4})`; for (let z = 0; z < 4; z++) { x.beginPath(); x.ellipse(u * w + (r() - 0.5) * q * 1.6, (1 - v) * h + (r() - 0.5) * q * 1.6, q * (0.35 + r() * 0.5), q * (0.3 + r() * 0.4), r() * 3, 0, 7); x.fill(); } }
  x.lineCap = "round"; for (const P of catlak) for (let i = 1; i < P.length; i++) { const [a, b] = P[i - 1], [p, q] = P[i], n = 9; let X = a * w, Y = (1 - b) * h; for (let z = 1; z <= n; z++) { const X2 = (a + ((p - a) * z) / n) * w + (z < n ? (r() - 0.5) * px * 0.035 : 0), Y2 = (1 - b - ((q - b) * z) / n) * h; x.strokeStyle = "rgba(20,18,15,.9)"; x.lineWidth = px * (0.006 + r() * 0.012); x.beginPath(); x.moveTo(X, Y); x.lineTo(X2, Y2); x.stroke(); X = X2; Y = Y2; } }
  return c;
};
// Yatay damarlı, oyulmuş küfeki yüzü (döşenir; bir kenarı 4 m)
export const damarT = (tohum, g = 1) => {
  const n = 1024, [c, x] = tuval(n), r = rasgele(tohum), A = guru(tohum + 1, 6), B = guru(tohum + 2, 24), D = guru(tohum + 3, 180), im = x.createImageData(n, n), d = im.data;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const u = i / n, v = j / n, e = (A(u, v) - 0.5) * 0.02, s = B(u * 1, v * 4 + e) * 0.6 + D(u * 0.35 * 20 / 7, v * 2) * 0.4, t = 238 - 26 * g * (s - 0.35) - 14 * g * (A(u + 0.4, v * 2) - 0.5) - r() * 9, o = (j * n + i) * 4; d[o] = t; d[o + 1] = t - 1; d[o + 2] = t - 4; d[o + 3] = 255; }
  x.putImageData(im, 0, 0); x.lineCap = "round";
  // Kopuk damar yarıkları: öbek öbek, hafif eğik
  for (let i = 0; i < 330 * g; i++) { const X = r() * n, Y = r() * n, k = 3 + r() * 8, sk = r() < 0.16 ? 1 : 0.5, eg = (r() - 0.5) * 0.12, L = 34 + r() * 150; for (let q = 0; q < k; q++) { let a = X + (r() - 0.5) * 60, b = Y + (r() - 0.5) * 34; const m = 3 + ((r() * 4) | 0), l = (L * (0.3 + r() * 0.8)) / m; for (let z = 0; z < m; z++) { const a2 = a + l, b2 = b + l * eg + (r() - 0.5) * 4; for (const ox of [0, -n]) for (const oy of [0, -n, n]) { if (oy && b + oy < -9 && b + oy > n + 9) continue; x.strokeStyle = `rgba(56,48,38,${(0.2 + r() * 0.36) * g * (0.45 + 0.55 * sk)})`; x.lineWidth = 0.6 + r() ** 2 * 2.6 * sk; x.beginPath(); x.moveTo(a + ox, b + oy); x.lineTo(a2 + ox, b2 + oy); x.stroke(); x.strokeStyle = `rgba(255,252,242,${0.22 * g})`; x.lineWidth = 0.8; x.beginPath(); x.moveTo(a + ox, b + oy + 1.8); x.lineTo(a2 + ox, b2 + oy + 1.8); x.stroke(); } a = a2; b = b2; } } }
  // Oyuklar
  for (let i = 0; i < 7000; i++) { const q = 0.5 + r() ** 8 * 3.2, X = r() * n, Y = r() * n; x.fillStyle = `rgba(48,41,33,${(0.25 + r() * 0.45) * g})`; x.beginPath(); x.ellipse(X, Y, q * 1.5, q * 0.8, (r() - 0.5) * 0.5, 0, 7); x.fill(); if (q > 1.8) { x.fillStyle = `rgba(255,252,240,${0.35 * g})`; x.beginPath(); x.ellipse(X, Y + q * 0.95, q * 1.4, q * 0.3, 0, 0, 7); x.fill(); } }
  return c;
};
// Sarmaşık yaprakları: saydam zeminde beş dilimli yapraklar, damarları açık
export const sarmasikT = (tohum) => {
  const n = 256, [c, x] = tuval(n), r = rasgele(tohum); x.clearRect(0, 0, n, n);
  const L = Array.from({ length: 15 }, (_, i) => { const a = i * 2.4, q = i < 3 ? 14 + i * 8 : 30 + r() * 62; return [n / 2 + Math.cos(a) * q, n / 2 + Math.sin(a) * q, 26 + r() * 15, r() * 6.283, 0.62 + (i / 15) * 0.42]; });
  for (const [X, Y, q, f, k] of L) { x.save(); x.translate(X, Y); x.rotate(f); const U = [[0, 1.05], [0.95, 0.8], [1.75, 0.62], [-0.95, 0.8], [-1.75, 0.62]], D = [[-2.5, 0.42], [-1.75, 0.66], [-1.35, 0.4], [-0.92, 0.84], [-0.46, 0.45], [0, 1.08], [0.46, 0.45], [0.92, 0.84], [1.35, 0.4], [1.75, 0.66], [2.5, 0.42], [3.14, 0.16]]; const p = ([a, e]) => [Math.sin(a) * e * q, -Math.cos(a) * e * q]; x.fillStyle = `rgb(${(214 * k) | 0},${(228 * k) | 0},${(196 * k) | 0})`; x.beginPath(); D.forEach((d, i) => { const [a, b] = p(d); if (!i) x.moveTo(a, b); else { const [m, o] = p(D[i - 1]); x.quadraticCurveTo((a + m) * 0.54, (b + o) * 0.54, a, b); } }); x.closePath(); x.fill(); x.strokeStyle = `rgba(246,250,226,${0.6 * k})`; x.lineWidth = 1.5; for (const u of U) { const [a, b] = p([u[0], u[1] * 0.86]); x.beginPath(); x.moveTo(0, q * 0.12); x.lineTo(a, b); x.stroke(); } x.restore(); }
  return c;
};
