// Beçin ve Tokat modellerinin (Ahmed Gazi, Sefer Paşa, Sünbül Baba) ortak yapı araçları: sivri kemer, taş taş örülen tonoz, eğik yüz, alaturka kiremit, düz taş levha
import { cubuk } from "./hudayi.js";
import { tasDuvar } from "./uc-kumbetler-orgu.js";
import { rasgele, tuval } from "./dokular.js";
import { lekele } from "./fatih.js";

export const kar = (c, k) => c.map((v) => v * k);
// İki merkezli sivri kemer: W yarı açıklık, H yükselme (H = W yarım daire)
export const sivF = (W, H, y = 0, x0 = 0) => { const R = (W * W + H * H) / (2 * W); return (x) => { const s = Math.min(W, Math.abs(x - x0)); return y + Math.sqrt(Math.max(0, R * R - (s + R - W) ** 2)); }; };
export const sivN = (W, H, y = 0, n = 24, x = 0) => { const R = (W * W + H * H) / (2 * W), t = Math.acos(Math.max(-1, Math.min(1, (R - W) / R))), m = n >> 1, o = []; for (let i = 0; i <= m; i++) { const a = (t * i) / m; o.push([x - (R * Math.cos(a) + W - R), y + R * Math.sin(a)]); } for (let i = m - 1; i >= 0; i--) { const a = (t * i) / m; o.push([x + R * Math.cos(a) + W - R, y + R * Math.sin(a)]); } return o; };
// Kemerin altı ya da tonoz: M duvar düzlemi, L kemer noktaları, z0'dan z1'e derinlik
export function tonoz(Y, M, L, z0, z1, { r, renk, derz, en = [0.4, 0.8], sira = 0.28, g = 0.004 }) {
  const T = [0]; for (let i = 1; i < L.length; i++) T.push(T[i - 1] + Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1])); const top = T.at(-1), n = Math.max(3, Math.round(top / sira));
  const nok = (s) => { let i = 1; while (i < L.length - 1 && T[i] < s) i++; const k = (s - T[i - 1]) / (T[i] - T[i - 1]), a = L[i - 1], b = L[i], l = T[i] - T[i - 1]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, (b[1] - a[1]) / l, -(b[0] - a[0]) / l]; }, ters = z1 < z0 ? -1 : 1;
  tasDuvar(Y, (u, h, d = 0) => { const [x, y, nx, ny] = nok(Math.max(0, Math.min(top, h))); return M(x + nx * d, y + ny * d, z0 + ters * u); }, Array.from({ length: n + 1 }, (_, i) => (top * i) / n), () => [0, Math.abs(z1 - z0)], { r, en, g, dd: 0.01, derz, renk: (j, z) => renk(j / n, z) });
}
// Kemer taşları: her biri ayrı renkli, yüzü z'de
export function kemerTas(Y, M, W, H, y, gen, z, n, renk, { d = 0.012, x = 0, bos = 0.005 } = {}) { const A = sivN(W, H, y, n * 4, x), B = sivN(W + gen, H + gen, y, n * 4, x); for (let i = 0; i < n; i++) { const c = renk(i); for (let k = 0; k < 4; k++) { const j = i * 4 + k, s = (P, q, e) => { const a = P[q], b = P[e]; return [a[0] + (b[0] - a[0]) * (bos * 6), a[1] + (b[1] - a[1]) * (bos * 6)]; }, a = k ? A[j] : s(A, j, j + 1), b = k < 3 ? A[j + 1] : s(A, j + 1, j), e = k ? B[j] : s(B, j, j + 1), f = k < 3 ? B[j + 1] : s(B, j + 1, j); Y.dort(M(...b, z + d), M(...a, z + d), M(...e, z + d), M(...f, z + d), [b[0] / 4 + i * 0.3, b[1] / 4, a[0] / 4 + i * 0.3, a[1] / 4, e[0] / 4 + i * 0.3, e[1] / 4, f[0] / 4 + i * 0.3, f[1] / 4], c); Y.dort(M(...f, z + d), M(...e, z + d), M(...e, z - 0.02), M(...f, z - 0.02), [0, 0, 0.1, 0, 0.1, 0.01, 0, 0.01], kar(c, 0.7)); } } }
// Eğik yüz: alt kenar A-C (3B), üst kenarının ortası t (3B); u sağa, h yüzey boyunca yukarı, z dışa
export function egik(A, C, t) { const l = Math.hypot(C[0] - A[0], C[1] - A[1]), d = [(C[0] - A[0]) / l, (C[1] - A[1]) / l, 0], m = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2, A[2]], e = [t[0] - m[0], t[1] - m[1], t[2] - m[2]], L = Math.hypot(...e), s = e.map((v) => v / L), n = [d[1] * s[2], -d[0] * s[2], d[0] * s[1] - d[1] * s[0]], M = (u, h, z = 0) => [0, 1, 2].map((i) => m[i] + d[i] * u + s[i] * h + n[i] * z); M.l = l; M.L = L; M.at = () => [0, 0]; return M; }
// Alaturka kiremit: M eğik yüz, U(h) → yarı genişlik; mahya M'nin iki yan kenarında
export function kiremit(Y, M, L, U, r, renk, { en = 0.21, boy = 0.36, q = 0.055, k = 6 } = {}) {
  const n = Math.max(2, Math.round((2 * U(0)) / en)), w = (2 * U(0)) / n, sat = Math.max(1, Math.round(L / boy)), b = L / sat;
  const Z = (x, on) => q * Math.abs(Math.sin(Math.PI * x)) ** 0.8 * (Math.floor(x) % 1 === 0 ? 1 : 1) + on;
  Y.dort(M(-U(0), 0, -0.02), M(U(0), 0, -0.02), M(U(L), L, -0.02), M(-U(L), L, -0.02), [0, 0, 1, 0, 1, 1, 0, 1], kar(renk(r), 0.45));
  for (let i = 0; i < n; i++) for (let j = 0; j < sat; j++) { const x0 = -U(0) + i * w, h0 = j * b - (j ? 0.03 : 0.05), h1 = (j + 1) * b, m = Math.max(Math.abs(x0), Math.abs(x0 + w)), e = U(h1); if (Math.min(Math.abs(x0), Math.abs(x0 + w)) >= e - 0.01 && x0 * (x0 + w) >= 0 && Math.min(Math.abs(x0), Math.abs(x0 + w)) >= U(j * b) - 0.02) continue; const kes = (u, h) => { const a = U(Math.max(0, h)); return Math.max(-a, Math.min(a, u)); }, c = renk(r), oy = (r() - 0.5) * 0.012, S = Y.p.length / 3;
    for (const [h, on] of [[h0, 0.03], [h1, 0]]) for (let z = 0; z <= k; z++) { const t = z / k, u = kes(x0 + w * t, h), y = Z(t, on + oy), a = Math.cos(Math.PI * t) * 0.9, o = M(0, 0, 0), dx = M(1, 0, 0).map((v, s) => v - o[s]), dz = M(0, 0, 1).map((v, s) => v - o[s]), N = dx.map((v, s) => -v * a + dz[s] * 0.75), l = Math.hypot(...N); Y.v(...M(u, h, y), [N[0] / l, N[2] / l, -N[1] / l], u, h * 0.5, kar(c, 0.55 + 0.5 * Math.sin(Math.PI * t))); }
    for (let z = 0; z < k; z++) { const a = S + z, d = a + k + 1; Y.i.push(a, a + 1, d + 1, a, d + 1, d); }
    if (m <= U(0) + 1e-6) for (let z = 0; z < k; z++) { const t = z / k, s = (z + 1) / k, a = kes(x0 + w * t, h0), d = kes(x0 + w * s, h0); Y.dort(M(a, h0, oy), M(d, h0, oy), M(d, h0, Z(s, 0.03 + oy)), M(a, h0, Z(t, 0.03 + oy)), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], kar(c, 0.62)); } }
}
export const mahya = (S, ad, a, b, r, renk, q = 0.075) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.max(1, Math.round(L / 0.36)), P = (t) => a.map((v, i) => v + (b[i] - v) * t); for (let i = 0; i < n; i++) cubuk(S, ad, P(i / n), P((i + 1.08) / n), q * (0.95 + r() * 0.1), renk(r), 8); };
// Kumaş örtü: sanduka üstünde, uçları sarkar; renk(i/n) boydan renk kuşağı
export function ortu(Y, ag, at, L, W, H, y, renk, { n = 30, m = 16 } = {}) { ag(Y, (i, j) => { const u = (i / n) * 2 - 1, t = (j / m) * Math.PI, k = 1 + 0.03 * Math.sin(i * 1.3 + j * 0.7) + 0.02 * Math.sin(i * 2.9), s = Math.abs(Math.sin(t)) ** 0.7; return [...at(u * (L / 2) * (1 + 0.02 * Math.sin(j)), -Math.cos(t) * (W / 2) * k * (1 + 0.12 * (1 - s))), y + H * s * k * (1 - 0.1 * u ** 6)]; }, n, m, (i, j) => kar(renk(i / n, j / m), 0.82 + 0.16 * Math.sin(i * 1.1 + j * 0.9) + 0.06 * Math.sin(j * 2.3))); }

// Kırma moloz örgü (4 m, döşenir): sıraya girmeyen köşeli taşlar, taşların kenarına taşan bol harç. kab: aynı taşların kabartma haritası
export function kirik(kab, { n = 1024, tohum = 1, tas, harc, q0 = 13, q1 = 34, us = 2.2, sik = 0.98, en = 1.3, boy = 0.86, dene = 9000 } = {}) {
  const [c, x] = tuval(n), r = rasgele(tohum), T = [], o = n / 1024; x.fillStyle = kab ? "rgb(86,86,86)" : harc; x.fillRect(0, 0, n, n); if (!kab) lekele(x, n, n, tohum + 1, 0.12); x.scale(o, o); const N = 1024, e = (a) => Math.abs(a) > N / 2 ? N - Math.abs(a) : Math.abs(a);
  for (let i = 0; i < dene; i++) { const k = 1 - i / dene, q = q0 + (q1 - q0) * r() ** us * k + (q1 - q0) * 0.35 * k, X = r() * N, Y = r() * N; if (T.every((t) => Math.hypot(e(X - t[0]) / en, e(Y - t[1]) / boy) > (q + t[2]) * sik)) T.push([X, Y, q]); }
  T.forEach(([X, Y, q], s) => { const z = rasgele(tohum * 977 + s * 31), m = 6 + ((z() * 4) | 0), d = (z() - 0.5) * 0.7, v = 135 + z() * 95, f = tas[(z() * tas.length) | 0], P = []; for (let i = 0; i < m; i++) { const a = ((i + (z() - 0.5) * 0.55) / m) * Math.PI * 2, k = 0.74 + z() * 0.46; P.push([Math.cos(a) * q * en * k, Math.sin(a) * q * boy * k]); }
    const nk = Array.from({ length: 6 + ((q * q) / 14 | 0) }, () => [z() - 0.5, z() - 0.5, z(), z()]), tr = [z(), z(), z()], yol = (k) => { x.beginPath(); P.forEach((p, i) => { const u = P[(i + 1) % m], w = 0.16; x.lineTo((p[0] * (1 - w) + u[0] * w) * k, (p[1] * (1 - w) + u[1] * w) * k); x.lineTo((p[0] * w + u[0] * (1 - w)) * k, (p[1] * w + u[1] * (1 - w)) * k); }); x.closePath(); };
    for (const ox of [-N, 0, N]) for (const oy of [-N, 0, N]) { if (X + ox < -60 || X + ox > N + 60 || Y + oy < -60 || Y + oy > N + 60) continue; x.save(); x.translate(X + ox, Y + oy); x.rotate(d);
      if (kab) { yol(1); x.fillStyle = `rgb(${v * 0.8},${v * 0.8},${v * 0.8})`; x.fill(); yol(0.82); x.fillStyle = `rgb(${v},${v},${v})`; x.fill(); } else { x.translate(1.2, 2.2); yol(1.03); x.fillStyle = "rgba(52,44,36,.34)"; x.fill(); x.translate(-1.2, -2.2); yol(1); x.fillStyle = f; x.fill(); }
      yol(1); x.clip(); for (const [a, h, t, g] of nk) { x.fillStyle = kab ? `rgba(${t < 0.5 ? "40,40,40" : "255,255,255"},${g * 0.25})` : t < 0.5 ? `rgba(58,46,36,${g * 0.3})` : `rgba(255,246,230,${g * 0.24})`; x.beginPath(); x.ellipse(a * q * 2.4, h * q * 1.7, 0.8 + g * q * 0.16, 0.8 + g * q * 0.07, t * 3, 0, 7); x.fill(); }
      if (!kab) { x.fillStyle = "rgba(255,248,232,.13)"; x.beginPath(); x.moveTo(-q * 2, -q * 2); x.lineTo(q * 2, -q * 2); x.lineTo(q * (tr[0] - 0.2), q * (tr[1] - 0.7)); x.fill(); x.globalAlpha = 0.55; x.strokeStyle = harc; x.lineWidth = 1 + tr[2] * 4; const i = (tr[1] * m) | 0; x.beginPath(); for (let j = 0; j < 4; j++) x.lineTo(...P[(i + j) % m]); x.stroke(); } x.restore(); } });
  return c;
}
