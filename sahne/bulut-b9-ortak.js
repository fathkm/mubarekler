// Dokuzuncu turdaki yedi yerin ortak parçaları: kutu, düzlem levha, lokma parmaklık, sivri kemer, sade ev
import { cubuk } from "./pasa-ortak.js";
import { kar, PI } from "./cimcime-ortak.js";
import { D4 } from "./vezir-ortak.js";

export const kemerS = (w, h0, k, c = 0, m = 14) => { const L = []; if (k >= w) { const q = (w * w + k * k) / (2 * w); for (let i = 0; i <= m; i++) { const x = (i / m) * w; L.push([c - w + x, h0 + Math.sqrt(Math.max(0, q * q - (q - x) ** 2))]); } } else for (let i = 0; i <= m; i++) { const e = i / m, x = e * e * 0.5 + e * 0.5; L.push([c - w + x * w, h0 + k * (0.42 * x + 0.58 * Math.sqrt(1 - (1 - x) ** 2))]); } return [...L, ...L.slice(0, -1).reverse().map(([p, q]) => [2 * c - p, q])]; };
export const kemerY = (w, h0, k, c = 0, m = 24) => Array.from({ length: m + 1 }, (_, i) => { const e = PI - (i / m) * PI; return [c + w * Math.cos(e), h0 + k * Math.sin(e)]; });
// W: (u, d, h) → dünya. Eksene koşut kutu; yan yüzler m metrede bir döşenir
export const kutuK = (S, W) => (ad, u0, u1, d0, d1, h0, h1, c, m = 1.6, alt = false) => { const Y = S.b(ad), V = (p, q) => [p / m, q / m]; for (const [p, q] of [[[u0, d1], [u1, d1]], [[u1, d1], [u1, d0]], [[u1, d0], [u0, d0]], [[u0, d0], [u0, d1]]]) { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), e = (p[0] + p[1]) * 0.37 + h0 * 0.7; Y.dort(W(...p, h0), W(...q, h0), W(...q, h1), W(...p, h1), [...V(e, h0), ...V(e + l, h0), ...V(e + l, h1), ...V(e, h1)], kar(c, 0.95)); } const u4 = [...V(u0, -d1), ...V(u1, -d1), ...V(u1, -d0), ...V(u0, -d0)]; Y.dort(W(u0, d1, h1), W(u1, d1, h1), W(u1, d0, h1), W(u0, d0, h1), u4, c); if (alt) Y.dort(W(u0, d0, h0), W(u1, d0, h0), W(u1, d1, h0), W(u0, d1, h0), u4, kar(c, 0.7)); };
// Lokma parmaklık: düğümlü demir çubuklar
export function lokmaB(S, ad, T, M, x0, x1, h0, h1, z, nx, ny, c, q = 0.011) { const X = Array.from({ length: nx }, (_, i) => x0 + ((x1 - x0) * (i + 0.5)) / nx), H = Array.from({ length: ny }, (_, i) => h0 + ((h1 - h0) * (i + 0.5)) / ny); for (const x of X) T.tel(ad, M, [[x, h0], [x, h1]], q, z, c, 5); for (const h of H) T.tel(ad, M, [[x0, h], [x1, h]], q, z, c, 5); for (const x of X) for (const h of H) T.kure(ad, M, x, h, z, q * 2.1, c, S.cep ? 4 : 6); }
export const cub = (S, ad, W, a, b, q, c, n = 6) => cubuk(S, ad, W(...a), W(...b), q, c, n);
// Pencereli duvar: delikler [x0, x1, h0, h1]; derinlik z; arkası arka(M, delik)
export function duvarP(T, ad, M, dis, c, uv, P, z, arka, cy) { T.pano(ad, M, dis, 0, c, uv, P.map((p) => D4(...p))); for (const p of P) { const q = D4(...p); T.yanlar(ad, M, [q[0], q[3], q[2], q[1], q[0]], -z, 0, cy ?? kar(c, 0.9)); arka(M, p, -z); } }
