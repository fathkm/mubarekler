// Moloz taş dokusu: hücre hücre taş, harç payı, taş taş ton farkı. [renk, yükseklik] tuvalleri döner; kat 2 ise 1024 piksel.
import * as THREE from "three";
import { rasgele, tuval } from "./dokular.js";

export const moloz = (tohum, SU, SR, renkler, harc, koyu, fark = 0.3, kat = 1, pay = 2.2) => {
  const n = 512, N = n * kat, r = rasgele(tohum), [c, x] = tuval(N), [k, y] = tuval(N), A = x.createImageData(N, N), K = y.createImageData(N, N), ax = 0.72, T = [];
  for (let j = 0; j < SR; j++) for (let i = 0; i < SU; i++) { const q = new THREE.Color(renkler[(r() * renkler.length) | 0]), v = 1 - fark / 2 + r() * fark; T.push([(i + (j & 1) * 0.5 + 0.12 + r() * 0.76) * (n / SU), (j + 0.18 + r() * 0.64) * (n / SR), Math.sqrt(q.r) * v * 255, Math.sqrt(q.g) * v * 255, Math.sqrt(q.b) * v * 255, 0.62 + r() * 0.38, (r() - 0.5) * 0.03, (r() - 0.5) * 0.03, r() * r() * 7]); }
  const G = Array.from({ length: 64 * 64 }, () => r()), gr2 = (a, b) => { const i = Math.floor(a), j = Math.floor(b), u = a - i, v = b - j, g = (p, q) => G[(p & 63) + (q & 63) * 64]; return (g(i, j) * (1 - u) + g(i + 1, j) * u) * (1 - v) + (g(i, j + 1) * (1 - u) + g(i + 1, j + 1) * u) * v; }, H = new THREE.Color(harc), hr = [Math.sqrt(H.r) * 255, Math.sqrt(H.g) * 255, Math.sqrt(H.b) * 255];
  for (let Yn = 0; Yn < N; Yn++) for (let Xn = 0; Xn < N; Xn++) {
    const X = Xn / kat, Y = Yn / kat, w = (gr2(X / 16, Y / 16) - 0.5) * 8 + (gr2(X / 3, Y / 3) - 0.5) * 2.4, px = X + w, py = Y + (gr2(X / 16 + 31, Y / 16 + 17) - 0.5) * 8; let a = 1e9, b2 = 1e9, m = null, mx = 0, my = 0; const J = Math.floor((py / n) * SR), I = Math.floor((px / n) * SU);
    for (let j = J - 1; j <= J + 1; j++) for (let i = I - 2; i <= I + 1; i++) { const t = T[((j + SR) % SR) * SU + ((i + SU) % SU)], ox = Math.floor(i / SU) * n, oy = Math.floor(j / SR) * n, dx = (px - t[0] - ox) * ax, dy = py - t[1] - oy, d = Math.sqrt(dx * dx + dy * dy) + t[8] * 0.6; if (d < a) { b2 = a; a = d; m = t; mx = dx; my = dy; } else if (d < b2) b2 = d; }
    const e = b2 - a - pay - gr2(X / 4 + 9, Y / 4) * (pay + 0.2), u = Math.max(0, Math.min(1, e / (kat > 1 ? 2.6 : 5))), s = u * u * (3 - 2 * u), ince = kat > 1 ? 0.5 * gr2(X / 1.5, Y / 1.5) + 0.5 * gr2(X * 1.3, Y * 1.3) : gr2(X / 1.5, Y / 1.5), kaba = gr2(X / 13, Y / 13), z = s * m[5] * (0.9 + mx * m[6] + my * m[7]) + ince * 0.1, h = Math.max(0, Math.min(255, 40 + 190 * z)), i4 = (Yn * N + Xn) * 4, tn = (kat > 1 ? 0.66 + 0.5 * ince + 0.2 * kaba : 0.8 + 0.22 * ince + 0.2 * kaba) * (0.86 + 0.14 * Math.min(1, e / 12)), hk = koyu + 0.35 * kaba + 0.2 * ince;
    for (let q = 0; q < 3; q++) { A.data[i4 + q] = hr[q] * hk * (1 - s) + m[2 + q] * tn * s; K.data[i4 + q] = h; } A.data[i4 + 3] = K.data[i4 + 3] = 255;
  }
  x.putImageData(A, 0, 0); y.putImageData(K, 0, 0); return [c, k];
};
