// 32. tur ortak parçaları: duvardan tek tek taşan kesme taşlar ve genç melez çamı.
import { kar } from "./cimcime-ortak.js";
import { cubuk } from "./hudayi.js";
// L: [u0, u1, h0, h1, renk?]; her taşın yüzü hafif eğik, kenarları pahlı. d: [az, çok] taşma; uvf(u, h) yüzün kendi kaplaması
export function tasKab(y, N, L, uvf, c, r, { d = [0.008, 0.035], e = 0.007, pah = 0.012 } = {}) {
  for (const [u0, u1, h0, h1, k = 1] of L) {
    const z = d[0] + (d[1] - d[0]) * r() ** 1.6, q = () => Math.max(0.004, z + (r() - 0.5) * z * 0.6), A = [[u0 + e, h0 + e], [u1 - e, h0 + e], [u1 - e, h1 - e], [u0 + e, h1 - e]].map(([u, h]) => [u + (r() - 0.5) * e, h + (r() - 0.5) * e]), m = [(u0 + u1) / 2, (h0 + h1) / 2], B = A.map(([u, h]) => [u + Math.sign(m[0] - u) * pah, h + Math.sign(m[1] - h) * pah, q()]), t = Array.isArray(k) ? k : kar(c, k), uv = (P) => P.flatMap((p) => uvf(p[0], p[1]));
    y.dort(...B.map((p) => N(...p)), uv(B), t);
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; y.dort(N(...A[i], -0.01), N(...A[j], -0.01), N(...B[j]), N(...B[i]), uv([A[i], A[j], B[j], B[i]]), kar(t, i === 0 ? 0.5 : i === 2 ? 1.08 : 0.72)); }
  }
}
// Sıralı taş dizisi: hs sıra sınırları, [w0, w1] taş enleri; bos: üstüne taş konmayacak dikdörtgenler
export function diz(l, hs, [w0, w1], r, bos = [], ton = () => 1) {
  const L = [], icte = (a, b, c, d) => bos.some(([u0, u1, h0, h1]) => a < u1 - 0.005 && b > u0 + 0.005 && c < h1 - 0.005 && d > h0 + 0.005);
  for (let i = 0; i + 1 < hs.length; i++) { let u = 0, w = w0 * (0.4 + r()); while (u < l - 0.01) { let v = u + w; if (l - v < w0 * 0.5) v = l; const k = ton((u + v) / 2, (hs[i] + hs[i + 1]) / 2, r); if (k && !icte(u, v, hs[i], hs[i + 1])) L.push([u, v, hs[i], hs[i + 1], k]); u = v; w = w0 + r() * (w1 - w0); } }
  return L;
}
// Genç melez çamı: ince gövde, kat kat yatay dallar, dala dizilmiş iğne demetleri
export function melez(S, ad, dal, p, H, R, r, K, sap) {
  const y = S.b(ad), kat = S.cep ? 11 : 17, uv = [0, 0, 1, 0, 1, 1, 0, 1]; cubuk(S, dal, [p[0], p[1], p[2] - 0.05], [p[0] + 0.03, p[1], p[2] + H], 0.022, sap, 6);
  for (let i = 0; i < kat; i++) { const t0 = 0.1 + 0.88 * (i / (kat - 1)), n = t0 > 0.9 ? 4 : 7; for (let j = 0; j < n; j++) { const t = Math.min(0.99, t0 + (r() - 0.5) * 0.075);
    const f = i * 1.1 + (j / n) * 6.283 + r() * 0.5, l = R * (1 - t) ** 0.75 * (0.7 + 0.5 * r()) + 0.06, d = [Math.sin(f), Math.cos(f)], up = 0.2 + 0.45 * t + r() * 0.25, Q = (s) => [p[0] + d[0] * l * s, p[1] + d[1] * l * s, p[2] + H * t + l * (up * s - 0.28 * s * s)];
    if (!S.cep) cubuk(S, dal, Q(0), Q(1), 0.006, sap, 3); const m = Math.max(3, Math.round((l / 0.05) * (S.cep ? 0.55 : 1))); for (let k = 1; k <= m; k++) { const b = Q(k / m), c = K[(r() * K.length) | 0]; for (let z = 0; z < (S.cep ? 2 : 4); z++) { const a = f + (r() - 0.5) * 2.4, e = (r() - 0.25) * 1.1, u = 0.06 + r() * 0.07, w = 0.009, x = [Math.sin(a) * Math.cos(e) * u, Math.cos(a) * Math.cos(e) * u, Math.sin(e) * u], s = [Math.cos(a) * w, -Math.sin(a) * w]; y.dort([b[0] - s[0], b[1] - s[1], b[2]], [b[0] + s[0], b[1] + s[1], b[2]], [b[0] + x[0] + s[0], b[1] + x[1] + s[1], b[2] + x[2]], [b[0] + x[0] - s[0], b[1] + x[1] - s[1], b[2] + x[2]], uv, kar(c, 0.7 + 0.5 * r())); } } } }
}
