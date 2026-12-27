// Taş taş örülen yüzeyler: her taş ayrı geometri, derzi gerçek girinti. Üç Kümbetler ve Yıldırım Bayezid modelleri kullanır.
// M(u, h, d): yüzey haritası; u dışarıdan bakana göre sağa, h yukarı, d dışa (metre) → [x, y, yükseklik]
import { doku, rasgele, tuval } from "./dokular.js";
import { eskit } from "./bursa-ortak.js";

export const PI2 = Math.PI * 2;
/* ---------- Haritalar ---------- */
export const yon = (a) => [Math.sin(a), Math.cos(a)]; // a: kuzeyden saat yönüne (radyan)
export const duzM = (C, a, A, g) => { const n = yon(a), t = [-n[1], n[0]]; return (u, h, d = 0) => [C[0] + n[0] * (A + d) + t[0] * u, C[1] + n[1] * (A + d) + t[1] * u, g + h]; };
export const silM = (C, a0, R, g) => (u, h, d = 0) => { const n = yon(a0 - u / R); return [C[0] + n[0] * (R + d), C[1] + n[1] * (R + d), g + h]; };
// Dönel yüzey: P = [[r, h]..]; u açıyı 0..2pi, h yay uzunluğunu verir
export const donelM = (C, P, g) => { const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const nok = (s) => { let i = 1; while (i < P.length - 1 && L[i] < s) i++; const k = (s - L[i - 1]) / (L[i] - L[i - 1]), a = P[i - 1], b = P[i], l = L[i] - L[i - 1]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, (b[1] - a[1]) / l, -(b[0] - a[0]) / l]; }; const M = (u, s, d = 0) => { const [r, h, nr, nh] = nok(s), n = yon(-u), q = Math.max(0, r + nr * d); return [C[0] + n[0] * q, C[1] + n[1] * q, g + h + nh * d]; }; M.boy = L.at(-1); M.r = (s) => nok(s)[0]; M.h = (s) => nok(s)[1]; return M; };

/* ---------- Taş örgü ---------- */
const kirp = (p, a, b, c) => { const o = []; for (let i = 0; i < p.length; i++) { const q = p[i], s = p[(i + 1) % p.length], x = a * q[0] + b * q[1] + c, y = a * s[0] + b * s[1] + c; if (x >= 0) o.push(q); if (x >= 0 !== y >= 0) { const k = x / (x - y); o.push([q[0] + (s[0] - q[0]) * k, q[1] + (s[1] - q[1]) * k]); } } return o; };
// H: sıra kotları; U(h) → [sol, sağ]; en: taş boyu aralığı ya da (sıra) → [en az, en çok]
// delik: [{u0, u1, alt, ust(u)}]; renk(sıra, r, u, h) → [r,g,b]; don: kapalı halka
export function tasDuvar(Y, M, H, U, { delik = [], renk, en = [0.45, 0.8], g = 0.005, gu = g, dd = 0.012, r, don = false, kal = null, derz = null }) {
  for (let j = 0; j + 1 < H.length; j++) {
    const h0 = H[j], h1 = H[j + 1], e = 1e-4, [L0, R0] = U(h0 + e), [L1, R1] = U(h1 - e), X0 = Math.min(L0, L1), X1 = Math.max(R0, R1); if (X1 - X0 < 0.01) continue;
    const [w0, w1] = typeof en === "function" ? en(j) : en, w = []; let t = 0; while (t < X1 - X0 - w0 * 0.5) { const q = w0 + r() * (w1 - w0); w.push(q); t += q; } const k = (X1 - X0) / t; let x = X0, on = null; const kay = don ? r() * w[0] * k : 0;
    if (!don && w.length > 1) { const q = (r() - 0.5) * 0.5 * w0; w[0] += q; w[w.length - 1] -= q; }
    for (const q of w) { const a = x + kay, b = x + q * k + kay; x += q * k; const c = renk(j, r, (a + b) / 2, (h0 + h1) / 2), uk = [r(), r()], T = kal ? kal(j, r) : 0; parca(a, b, h0, h1, 0, null, c, uk, T); }
    function parca(a, b, y0, y1, d, kutu, c, uk, T) {
      for (let i = d; i < delik.length; i++) { const D = delik[i]; let u0 = D.u0, u1 = D.u1; if (don) { const m = Math.round(((a + b) / 2 - (u0 + u1) / 2) / (X1 - X0)) * (X1 - X0); u0 += m; u1 += m; } if (b <= u0 + e || a >= u1 - e || y1 <= D.alt + e) continue; const kx = (u) => D.ust(u - (u0 - D.u0)), N = 12, tepe = Math.max(...Array.from({ length: N + 1 }, (_, z) => kx(u0 + ((u1 - u0) * z) / N))); if (y0 >= tepe - e) continue;
        if (a < u0 - e) parca(a, u0, y0, y1, i + 1, null, c, uk, T); if (b > u1 + e) parca(u1, b, y0, y1, i + 1, null, c, uk, T); const p = Math.max(a, u0), q = Math.min(b, u1); if (y0 < D.alt - e) parca(p, q, y0, D.alt, i + 1, null, c, uk, T);
        const n = Math.max(1, Math.ceil(((q - p) / (u1 - u0)) * 14)); for (let z = 0; z < n; z++) { let f = p + ((q - p) * z) / n, s = p + ((q - p) * (z + 1)) / n, m0 = Math.max(y0, kx(f + 1e-6)), m1 = Math.max(y0, kx(s - 1e-6)); if (m0 >= y1 - e && m1 >= y1 - e) continue; if (m1 > y1) { s = f + ((s - f) * (y1 - m0)) / (m1 - m0); m1 = y1; } else if (m0 > y1) { f = s - ((s - f) * (y1 - m1)) / (m0 - m1); m0 = y1; } bas([[f, Math.min(m0, y1)], [s, Math.min(m1, y1)], [s, y1], [f, y1]], [p, q, -9, y1], c, uk, T); } return; }
      bas([[a, y0], [b, y0], [b, y1], [a, y1]], [a, b, y0, y1], c, uk, T);
    }
    function bas(P, [ka, kb, k0, k1], c, uk, T) {
      if (!don) { P = kirp(P, 1, -(L1 - L0) / (h1 - h0), -L0 + (h0 * (L1 - L0)) / (h1 - h0)); P = kirp(P, -1, (R1 - R0) / (h1 - h0), R0 - (h0 * (R1 - R0)) / (h1 - h0)); } if (P.length < 3) return;
      const I = P.map(([u, h]) => [Math.min(kb - gu, Math.max(ka + gu, u)), Math.min(k1 - g, Math.max(k0 + g, h))]), O = I.map(([u, h]) => M(u, h, T)), uv = (q) => [q[0] * 0.25 * (don === "a" ? 4 : 1) + uk[0], q[1] / 4 + uk[1]];
      for (let i = 1; i + 1 < P.length; i += 2) { const s = [0, i, i + 1, Math.min(i + 2, P.length - 1)]; Y.dort(...s.map((z) => O[z]), s.flatMap((z) => uv(I[z])), c); }
      const ck = derz || c.map((v) => v * 0.62);
      // Harç yüzeyi: derzlerin buluştuğu köşelerde siyah nokta kalmasın
      const mu = (ka + kb) / 2, mh = (P[0][1] + P[P.length >> 1][1]) / 2, G = P.map(([u, h]) => M(u + Math.sign(u - mu) * 0.0012, h + Math.sign(h - mh) * 0.0012, -dd * 1.5)); for (let i = 1; i + 1 < P.length; i += 2) { const s = [0, i, i + 1, Math.min(i + 2, P.length - 1)]; Y.dort(...s.map((z) => G[z]), s.flatMap((z) => uv(P[z])), ck); }
      for (let i = 0; i < P.length; i++) { const z = (i + 1) % P.length, yan = (v, a) => Math.abs(P[i][v] - a) < 1e-5 && Math.abs(P[z][v] - a) < 1e-5; if (yan(0, ka) || yan(0, kb) || yan(1, k0) || yan(1, k1)) Y.dort(M(...P[i], -dd), M(...P[z], -dd), O[z], O[i], [...uv(P[i]), ...uv(P[z]), ...uv(P[z]), ...uv(P[i])], ck); }
    }
  }
}

/* ---------- Silme: yol boyunca kesit ---------- */
// yol: [[u,h]..]; kesit: [[e, d, ton]..], e yolun soluna; koy: komşu yüzle gönye (tan yarım açı)
export function profil(Y, M, yol, kesit, renk, { kapali = false, gonye = 0 } = {}) {
  const N = yol.length, nr = yol.map((p, i) => { const a = kapali || i ? yol[(i + N - 1) % N] : null, b = kapali || i < N - 1 ? yol[(i + 1) % N] : null, f = (s, t) => { const l = Math.hypot(t[0] - s[0], t[1] - s[1]) || 1; return [-(t[1] - s[1]) / l, (t[0] - s[0]) / l]; }, n1 = a ? f(a, p) : f(p, b), n2 = b ? f(p, b) : n1, k = Math.max(0.35, 1 + n1[0] * n2[0] + n1[1] * n2[1]); return [(n1[0] + n2[0]) / k, (n1[1] + n2[1]) / k]; });
  const nk = (i, [e, d]) => { let u = yol[i][0] + nr[i][0] * e; let h = yol[i][1] + nr[i][1] * e; if (gonye && !kapali && (i === 0 || i === N - 1)) { u = yol[i][0] + (i ? 1 : -1) * d * gonye; h = yol[i][1] + e / Math.max(0.3, nr[i][1]); } return M(u, h, d); }; let s = 0;
  for (let i = 0; i < (kapali ? N : N - 1); i++) { const j = (i + 1) % N, l = Math.hypot(yol[j][0] - yol[i][0], yol[j][1] - yol[i][1]), c = typeof renk === "function" ? renk(i) : renk; for (let k = 1; k < kesit.length; k++) { const p = kesit[k - 1], q = kesit[k], f = q[2] ?? 1; Y.dort(nk(i, p), nk(j, p), nk(j, q), nk(i, q), [s / 4, k * 0.03, (s + l) / 4, k * 0.03, (s + l) / 4, k * 0.03 + 0.03, s / 4, k * 0.03 + 0.03], c.map((v) => v * f)); } s += l; }
}
// Yay: [cx, cy] ortalı r yarıçaplı, a0'dan a1'e (derece, matematik yönü)
export const yayN = (cx, cy, r, a0, a1, n) => Array.from({ length: n + 1 }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });

/* ---------- Yumuşak yüzeyli ağ ---------- */
// F(i, j) → [x, y, h]; n x m göz; renk(i, j) ya da sabit; uvF(i, j)
export function ag(Y, F, n, m, renk, uvF = (i, j) => [i * 0.03, j * 0.03]) {
  const Z = []; for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) Z.push(F(i, j)); const at = (i, j) => Z[j * (n + 1) + i], s = Y.p.length / 3, C = typeof renk === "function" ? renk : () => renk;
  for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const a = at(Math.max(0, i - 1), j), b = at(Math.min(n, i + 1), j), e = at(i, Math.max(0, j - 1)), f = at(i, Math.min(m, j + 1)), p = [b[0] - a[0], b[2] - a[2], a[1] - b[1]], q = [f[0] - e[0], f[2] - e[2], e[1] - f[1]], v = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], l = Math.hypot(...v) || 1; Y.v(...at(i, j), v.map((o) => o / l), ...uvF(i, j), C(i, j)); }
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = s + j * (n + 1) + i, b = a + n + 1; Y.i.push(a, a + 1, b + 1, a, b + 1, b); }
}
// Ot öbeği: birkaç yaprak
export function ot(Y, p, boy, r, renkler, n = 9) { n *= 2; for (let i = 0; i < n; i++) { const a = r() * PI2, e = boy * (0.25 + r() * 0.5), h = boy * (0.6 + r() * 0.6), w = 0.003 + boy * 0.014, s = [Math.cos(a), Math.sin(a)], b = [p[0] + s[0] * boy * 0.15 * r(), p[1] + s[1] * boy * 0.15 * r()], c = renkler[(r() * renkler.length) | 0]; Y.dort([b[0] - s[1] * w, b[1] + s[0] * w, p[2] - 0.02], [b[0] + s[1] * w, b[1] - s[0] * w, p[2] - 0.02], [b[0] + s[0] * e, b[1] + s[1] * e, p[2] + h], [b[0] + s[0] * e, b[1] + s[1] * e, p[2] + h], [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], c); } }
// Gözenekli açık taş dokusu; rengi köşe rengi verir
let gz = null; export const gozenek = () => { if (gz) return gz; const [c, x] = tuval(512), r = rasgele(2301); x.fillStyle = "#e9e7e3"; x.fillRect(0, 0, 512, 512); eskit(c, x, 2302, 0.3); for (let i = 0; i < 2600; i++) { const q = 0.32 + r() ** 9 * 0.8; x.fillStyle = r() < 0.72 ? `rgba(52,44,38,${0.15 + r() * 0.35})` : `rgba(255,250,240,${0.2 + r() * 0.4})`; x.beginPath(); x.ellipse(r() * 512, r() * 512, q, q * (0.6 + r() * 0.4), r() * 3, 0, 7); x.fill(); } return (gz = c); };
export const gozenekDoku = () => doku(gozenek());

// Düz yüzlü parçalarda kaplamayı gerçek konumdan yeniden oturtur (ince silmelerde uzama olmasın)
export function uvDuzelt(Y) { const N = Y.n, P = Y.p; for (let i = 0; i + 3 < P.length / 3; ) { const a = i * 3; let ay = true; for (let k = 3; k < 12; k++) if (N[a + k] !== N[a + (k % 3)]) { ay = false; break; } if (!ay) { i++; continue; } const [x, y, z] = [N[a], N[a + 1], N[a + 2]], l = Math.hypot(x, z), yat = Math.abs(y) > 0.75; for (let k = 0; k < 4; k++) { const b = a + k * 3; Y.u[(i + k) * 2] = (yat ? P[b] : (-P[b] * z + P[b + 2] * x) / l) / 4; Y.u[(i + k) * 2 + 1] = (yat ? P[b + 2] : P[b + 1]) / 4; } i += 4; } }
