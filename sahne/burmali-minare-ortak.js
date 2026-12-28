// Amasya'daki Burmalı Minare Camii ile Yukarı Pîrler Türbesi modellerinin ortak yapı araçları: duvar düzlemi, taş örgü, silme, demirli pencere, bank, korkuluk
import * as THREE from "three";
import { renk, B, ccw } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { yuz } from "./bursa-ortak.js";
import { tasDuvar, profil } from "./uc-kumbetler-orgu.js";

export const kar = (c, k) => c.map((v) => v * k), T_ = (L) => L.map((c) => renk(c)), PI2 = Math.PI * 2;
// n: malzeme adları {tas, silme, demir, ahsap, cam, kara}; pal: taş renkleri
export function arac(S, { K, U, g, r, n, pal, koyu, derz, sira = 0.3 }) {
  const cep = !!S.cep, Y = (ad) => S.b(ad), sec = (L, z = r) => L[(z() * L.length) | 0], w = (a, b, h) => [...K(a, b), g + h], dk = (a0, a1, b0, b1) => ccw([K(a0, b0), K(a1, b0), K(a1, b1), K(a0, b1)]);
  // p→q saat yönünün tersine; u dışarıdan bakana göre sağa, z dışa
  const DZ = (p, q, y0 = 0) => { const A = K(...p), C = K(...q), l = Math.hypot(C[0] - A[0], C[1] - A[1]), d = [(C[0] - A[0]) / l, (C[1] - A[1]) / l], N = [d[1], -d[0]], m = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2], M = (x, h, z = 0) => [m[0] + d[0] * x + N[0] * z, m[1] + d[1] * x + N[1] * z, g + y0 + h]; M.l = l; M.d = d; M.n = N; M.at = (x, z = 0) => M(x, 0, z).slice(0, 2); M.y0 = y0; M.F = yuz(S, A, C, g + y0); return M; };
  const it = (M, x0, z0) => { const N = (x, h, z = 0) => M(x + x0, h, z + z0); return Object.assign(N, { l: M.l, d: M.d, n: M.n, at: (x, z = 0) => M.at(x + x0, z + z0), y0: M.y0 }); };
  const kut = (ad, M, x, h, en, boy, z0, z1, c = B) => S.kutu(ad, M.at(x, (z0 + z1) / 2), M.d, g + M.y0 + h, en, Math.abs(z1 - z0), boy, c, 0.88);
  const kutK = (ad, a, b, h, L, W, H, c = B) => S.kutu(ad, K(a, b), U, g + h, L, W, H, c, 0.88);
  const sirala = (L, q = cep ? sira * 1.25 : sira) => { const o = [L[0]]; for (let i = 1; i < L.length; i++) { const m = Math.max(1, Math.round((L[i] - L[i - 1]) / q)); for (let k = 1; k <= m; k++) o.push(L[i - 1] + ((L[i] - L[i - 1]) * k) / m); } return o; };
  const orgu = (M, H, X, delik = [], { ton = 1, ust = -9, en = cep ? [0.6, 1.2] : [0.45, 0.95], p = pal, kirli = 0.12, iz = 0, d0 = 0, kaba = 0.006 } = {}) => tasDuvar(Y(n.tas), d0 ? it(M, 0, d0) : M, sirala(H), typeof X === "function" ? X : () => X, { r, en, g: 0.0035, gu: 0.0035, dd: 0.011, delik, derz, kal: () => (r() - 0.5) * kaba, renk: (j, z, x, h) => { const k = ton * (0.92 + z() * 0.14) * (1 - kirli * Math.exp(-Math.max(0, h - Math.max(0, H[0])) / 0.7)) * (1 - iz * Math.max(0, Math.sin(x * 2.3 + M.l) * 0.7 + Math.sin(x * 5.1) * 0.4) * Math.exp(-(H.at(-1) - h) / 0.9)); return kar(h < ust || z() < 0.06 ? sec(koyu, z) : sec(p, z), k); } });
  const yan = (ad, M, L, z0, z1, c = B) => { let q = 0; for (let i = 1; i < L.length; i++) { const a = L[i - 1], b = L[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 1e-5) continue; Y(ad).dort(M(...a, z0), M(...b, z0), M(...b, z1), M(...a, z1), [0, q / 4, 0, (q + l) / 4, Math.abs(z1 - z0) / 4, (q + l) / 4, Math.abs(z1 - z0) / 4, q / 4], typeof c === "function" ? c(i) : c); q += l; } };
  const levha = (ad, M, x0, x1, h0, h1, z, c = B, uv = [0, 0, 1, 1]) => Y(ad).dort(M(x0, h0, z), M(x1, h0, z), M(x1, h1, z), M(x0, h1, z), [uv[0], uv[1], uv[2], uv[1], uv[2], uv[3], uv[0], uv[3]], c);
  // Eğrisi verilen yassı yüz (kapı kanadı, cam, alınlık); L u-h noktaları
  const yuzN = (ad, M, L, z, k = 0.25, c = B, delik = []) => { const T = THREE.ShapeUtils, V = (P) => P.map((q) => new THREE.Vector2(...q)), a = V(L), D = delik.map(V); if (T.isClockWise(a)) a.reverse(); D.forEach((q) => T.isClockWise(q) || q.reverse()); const N = [...a, ...D.flat()], y = Y(ad), s = y.p.length / 3, nn = [M.n[0], 0, -M.n[1]]; N.forEach((q) => y.v(...M(q.x, q.y, z), nn, q.x * k, q.y * k, c)); for (const t of T.triangulateShape(a, D)) y.i.push(s + t[0], s + t[1], s + t[2]); };
  const cerc = (M, L, kesit, c, ad = n.silme, o) => profil(Y(ad), M, L, kesit, c, o);
  const KV = (q, k = 0.03, d = 0) => [[-q, d, 0.6], [-q * 0.8, d + k, 0.95], [0, d + k * 1.35, 1.06], [q * 0.8, d + k, 0.95], [q, d, 0.65]]; // yuvarlak kaval
  const izgara = (M, x, h, en, boy, z, { ad = n.demir, c = renk("#1c1b1a"), ara = 0.14, q = 0.011, ust = null, dug = 1 } = {}) => { const m = Math.max(2, Math.round(en / ara)), k = Math.max(2, Math.round(boy / ara)); for (let i = 1; i < m; i++) { const u = x - en / 2 + (en * i) / m; cubuk(S, ad, M(u, h, z), M(u, ust ? ust(u) : h + boy, z), q, c, 5); } for (let j = 1; j < k; j++) { const y = h + (boy * j) / k; let e = en / 2; if (ust) while (e > 0.05 && ust(x + e) < y) e -= 0.02; cubuk(S, ad, M(x - e, y, z), M(x + e, y, z), q, c, 5); if (dug && !cep) for (let i = 1; i < m; i++) { const u = x - en / 2 + (en * i) / m; if (Math.abs(u - x) < e) S.kutu(ad, M.at(u, z), M.d, g + M.y0 + y - q * 1.7, q * 3.4, q * 3.4, q * 3.4, c, 1); } } };
  const bank = (a, b, t, h, c = renk("#6b4a35")) => { const o = K(a, b), e = Math.atan2(U[1], U[0]) + t, d = [Math.cos(e), Math.sin(e)], N = [-d[1], d[0]], at = (x, z) => [o[0] + d[0] * x + N[0] * z, o[1] + d[1] * x + N[1] * z], z0 = g + h, dm = renk("#1b1c1d"); for (let i = 0; i < 4; i++) S.kutu(n.ahsap, at(0, -0.2 + i * 0.115), d, z0 + 0.42, 1.6, 0.095, 0.035, kar(c, 0.94 + (i % 2) * 0.1)); for (let i = 0; i < 3; i++) S.kutu(n.ahsap, at(0, 0.25 + i * 0.03), d, z0 + 0.53 + i * 0.125, 1.6, 0.03, 0.1, kar(c, 0.95 + (i % 2) * 0.1)); for (const x of [-0.66, 0.66]) { const Q = (z, y) => [...at(x, z), z0 + y], P = [[-0.24, 0], [-0.17, 0.2], [-0.21, 0.42], [0.2, 0.42], [0.24, 0.2], [0.34, 0]]; for (let i = 1; i < P.length; i++) cubuk(S, n.demir, Q(...P[i - 1]), Q(...P[i]), 0.023, dm, 5); cubuk(S, n.demir, Q(0.2, 0.42), Q(0.35, 0.95), 0.023, dm, 5); const A = [[-0.21, 0.42], [-0.22, 0.6], [-0.12, 0.66], [0.27, 0.64]]; for (let i = 1; i < A.length; i++) cubuk(S, n.demir, Q(...A[i - 1]), Q(...A[i]), 0.018, dm, 5); } };
  return { cep, Y, sec, w, dk, DZ, it, kut, kutK, sirala, orgu, yan, levha, yuzN, cerc, KV, izgara, bank };
}
// Eğri boyunca sabit kalınlıkta dış eğri
export const ofs = (L, d) => L.map((p, i) => { const a = L[Math.max(0, i - 1)], b = L[Math.min(L.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [p[0] - ((b[1] - a[1]) / l) * d, p[1] + ((b[0] - a[0]) / l) * d]; });
// Yuvarlağa yakın, tepesi hafif sivri kemer (Amasya fotoğraflarındaki eğri)
const eg = (s) => 0.85 * Math.sqrt(Math.max(0, 1 - s ** 2.15)) + 0.15 * (1 - s);
export const kemerF = (W, H, y0, x0 = 0) => (x) => y0 + H * eg(Math.min(1, Math.abs(x - x0) / W));
export const kemerN = (W, H, y = 0, n = 24, x = 0) => Array.from({ length: n + 1 }, (_, i) => { const c = Math.cos(Math.PI * (1 - i / n)); return [x + W * c, y + H * eg(Math.abs(c))]; });
