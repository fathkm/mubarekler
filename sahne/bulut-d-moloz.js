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
// Aynı kaplamadaki taşların yeri: moloz() ile aynı sayılar çekilir, her taşın çokgeni kaplama oranında (0…1) döner
export const molozYer = (tohum, SU, SR, renkSay) => {
  const n = 512, r = rasgele(tohum), ax = 0.72, T = []; for (let j = 0; j < SR; j++) for (let i = 0; i < SU; i++) { for (let q = 0; q < 2; q++) r(); const x = (i + (j & 1) * 0.5 + 0.12 + r() * 0.76) * (n / SU), y = (j + 0.18 + r() * 0.64) * (n / SR); r(); r(); r(); const k = r() * r() * 7 * 0.6; T.push([x * ax, y, k]); }
  return T.map((t, s) => { const j0 = (s / SU) | 0, i0 = s % SU; let P = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [t[0] + a * 40, t[1] + b * 40]);
    for (let dj = -2; dj <= 2; dj++) for (let di = -3; di <= 3; di++) { if (!di && !dj) continue; const i = i0 + di, j = j0 + dj, q = T[((j + SR) % SR) * SU + ((i + SU) % SU)], X = q[0] + Math.floor(i / SU) * n * ax, Y = q[1] + Math.floor(j / SR) * n, vx = X - t[0], vy = Y - t[1], L = Math.hypot(vx, vy), d = L / 2 + (q[2] - t[2]) / 2 - 1.3, f = (p) => ((p[0] - t[0]) * vx + (p[1] - t[1]) * vy) / L - d, O = []; P.forEach((p, m) => { const e = P[(m + 1) % P.length], a = f(p), b = f(e); if (a <= 0) O.push(p); if (a < 0 !== b < 0) { const z = a / (a - b); O.push([p[0] + (e[0] - p[0]) * z, p[1] + (e[1] - p[1]) * z]); } }); P = O; if (P.length < 3) break; }
    return P.length < 3 ? null : { m: [t[0] / ax / n, 1 - t[1] / n], P: P.map((p) => [p[0] / ax / n, 1 - p[1] / n]) }; }).filter(Boolean);
};
// Kaplamadaki moloz taşları dikdörtgen yüzde kabartır. k: metre başına kaplama oranı; D: en çok taşma; bos: [[u,h]…] delikler
export const molozKabart = (y, N, YER, [u0, u1, h0, h1], k, c, r, { D = 0.05, bos = [], enAz = 0.075 } = {}) => {
  const ic = bos.map((B) => [Math.min(...B.map((p) => p[0])) - 0.02, Math.max(...B.map((p) => p[0])) + 0.02, Math.min(...B.map((p) => p[1])) - 0.02, Math.max(...B.map((p) => p[1])) + 0.02]);
  for (let a = Math.floor(u0 * k); a <= Math.floor(u1 * k); a++) for (let b = Math.floor(h0 * k); b <= Math.floor(h1 * k); b++) for (const t of YER) { const g = (p) => [(p[0] + a) / k, (p[1] + b) / k], P = t.P.map(g), us = P.map((p) => p[0]), hs = P.map((p) => p[1]), q = [Math.min(...us), Math.max(...us), Math.min(...hs), Math.max(...hs)]; if (q[0] < u0 || q[1] > u1 || q[2] < h0 || q[3] > h1 || q[1] - q[0] < enAz || q[3] - q[2] < enAz || ic.some((B) => q[0] < B[1] && q[1] > B[0] && q[2] < B[3] && q[3] > B[2])) continue;
    if (P.reduce((s, p, i) => { const e = P[(i + 1) % P.length]; return s + p[0] * e[1] - e[0] * p[1]; }, 0) < 0) P.reverse();
    const nP = P.length, m = P.reduce((s, p) => [s[0] + p[0] / nP, s[1] + p[1] / nP], [0, 0]), d = D * (0.35 + 0.65 * r()), eu = (r() - 0.5) * 0.5, eh = (r() - 0.5) * 0.5, s0 = y.p.length / 3;
    const o = N(...m, 0), fark = (p) => { const v = p.map((x, i) => x - o[i]), l = Math.hypot(...v) || 1; return v.map((x) => x / l); }, U = fark(N(m[0] + 0.1, m[1], 0)), H = fark(N(m[0], m[1] + 0.1, 0)), W = fark(N(m[0], m[1], 0.1));
    const ko = (x, h, z, e, f) => { const a = x - m[0], b = h - m[1], l = Math.hypot(a, b) || 1, v = [0, 1, 2].map((i) => W[i] + ((U[i] * a + H[i] * b) / l) * e), L = Math.hypot(...v); y.v(...N(x, h, z * (1 + (eu * a) / (q[1] - q[0]) + (eh * b) / (q[3] - q[2]))), [v[0] / L, v[2] / L, -v[1] / L], x * k, h * k, [c[0] * f, c[1] * f, c[2] * f]); };
    for (const [s, z, e, f] of [[1, -0.004, 2, 0.55], [0.9, d * 0.75, 0.9, 0.95], [0.6, d, 0.25, 1]]) for (const p of P) ko(m[0] + (p[0] - m[0]) * s, m[1] + (p[1] - m[1]) * s, z, e, f); ko(...m, d * 1.02, 0, 1);
    for (let i = 0; i < nP; i++) { const j = (i + 1) % nP; for (let e = 0; e < 2; e++) { const A = s0 + e * nP; y.i.push(A + i, A + j, A + nP + i, A + j, A + nP + j, A + nP + i); } y.i.push(s0 + 2 * nP + i, s0 + 2 * nP + j, s0 + 3 * nP); }
  }
};
