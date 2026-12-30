// d işinin Ahlat kümbetleri için ortak gövde: kare taban, kesik köşe, sekiz kenarlı taş külah; kutu ve ot yardımcıları.
import { kar, PI } from "./cimcime-ortak.js";

// N(u,h,d) yüzünde her yönü kapalı kutu; ölçek N'den gelir
export const kut = (y, N, u0, u1, h0, h1, d0, d1, c, e = 1) => { const p = (u, h, d) => N(u, h, d), f = (a, b, q, r, w, h, k) => y.dort(a, b, q, r, [u0 / e, h0 / e, u0 / e + w / e, h0 / e, u0 / e + w / e, h0 / e + h / e, u0 / e, h0 / e + h / e], kar(c, k)); f(p(u0, h0, d1), p(u1, h0, d1), p(u1, h1, d1), p(u0, h1, d1), u1 - u0, h1 - h0, 1); f(p(u1, h0, d0), p(u0, h0, d0), p(u0, h1, d0), p(u1, h1, d0), u1 - u0, h1 - h0, 0.9); f(p(u1, h0, d1), p(u1, h0, d0), p(u1, h1, d0), p(u1, h1, d1), d1 - d0, h1 - h0, 0.9); f(p(u0, h0, d0), p(u0, h0, d1), p(u0, h1, d1), p(u0, h1, d0), d1 - d0, h1 - h0, 0.9); f(p(u0, h1, d1), p(u1, h1, d1), p(u1, h1, d0), p(u0, h1, d0), u1 - u0, d1 - d0, 1.06); f(p(u0, h0, d0), p(u1, h0, d0), p(u1, h0, d1), p(u0, h0, d1), u1 - u0, d1 - d0, 0.6); };
// g: {px, W, S, T, h0, h1, HK, HE, HA, e, k (kalınlık), ILK, SON, delik:[çokgenler], tas, yan, kesik}
export function kesikKumbet(K, g) {
  const { Y, pano } = K, { px, W, S, T, h0, h1, HK, HE, HA, e, ILK, SON, tas, yan = tas, kesik = tas } = g, yon = [[1, 0], [0, 1], [-1, 0], [0, -1]], uh = (h) => (h - ILK) / (SON - ILK);
  const yuz = yon.map(([tx, ty]) => (u, h, d = 0) => W(tx * u - ty * (S + d), ty * u + tx * (S + d), h));
  for (let i = 0; i < 4; i++) {
    const [tx, ty] = yon[i], G = (u, v, h) => W(tx * u - ty * v, ty * u + tx * v, h), N = yuz[i], on = i === 0;
    pano(px + (on ? "On" : "Yan"), N, [[-S, h0], [S, h0], [S, h1], [T, HK], [-T, HK], [-S, h1]], 0, on ? tas : yan, (u, h) => [(u + S) / (2 * S) + i * 0.27, uh(h)], on ? g.delik || [] : []);
    // Kesik köşe: düz taş üçgen ve kenarındaki kabartma
    const L = Math.hypot(S - T, S - T) / 4, z = Math.hypot(HK - h1, (S - T) / 1.41) / 4; Y("Kesik").dort(G(S, S, h1), G(S, T, HK), G(T, S, HK), G(T, S, HK), [0.5, 0, 0.5 + L / 2, z, 0.5 - L / 2, z, 0.5 - L / 2, z], kesik);
    for (const s of [-1, 1]) { const a = [s * S, h1], b = [s * T, HK], l = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], w = 0.13, nx = -s * Math.abs(t[1]), ny = -Math.abs(t[0]), y = Y("Tas"), p = (q, o_, d) => N(a[0] + t[0] * q + nx * o_, a[1] + t[1] * q + ny * o_, d), D = 0.055, D4_ = (A, B, C, E, k) => (s > 0 ? y.dort(B, A, E, C, [0, 0, l, 0, l, 0.1, 0, 0.1], kar(kesik, k)) : y.dort(A, B, C, E, [0, 0, l, 0, l, 0.1, 0, 0.1], kar(kesik, k))); D4_(p(0, w, D), p(l, w, D), p(l, 0, D), p(0, 0, D), 1.0); D4_(p(0, w, 0), p(l, w, 0), p(l, w, D), p(0, w, D), 0.62); D4_(p(0, 0, D), p(l, 0, D), p(l, 0, -0.02), p(0, 0, -0.02), 1.0); }
  }
  // Sekizgen: köşeler
  const kose = (q) => { const t = (T / S) * q; return [[-t, q], [t, q], [q, t], [q, -t], [t, -q], [-t, -q], [-q, -t], [-q, t]]; }, hal = (q0, z0, q1, z1, ad, c, uvf) => { const A = kose(q0), B = kose(q1); for (let i = 0; i < 8; i++) { const j = (i + 1) % 8, l = Math.hypot(A[j][0] - A[i][0], A[j][1] - A[i][1]); Y(ad).dort(W(...A[i], z0), W(...A[j], z0), W(...B[j], z1), W(...B[i], z1), uvf(i, l), c); } }, E = S + e;
  if (HE > HK + 0.05) { hal(S, HK, S + 0.05, HK, "Tas", kar(tas, 0.6), () => [0, 0, 1, 0, 1, 0.05, 0, 0.05]); hal(S + 0.05, HK, S + 0.05, HE, "Yan", tas, (i, l) => [i * 0.23, uh(HK) - 0.4, i * 0.23 + l / (2 * S), uh(HK) - 0.4, i * 0.23 + l / (2 * S), uh(HE) - 0.4, i * 0.23, uh(HE) - 0.4]); }
  hal(S, HE - 0.02, E, HE, "Tas", kar(tas, 0.55), () => [0, 0, 1, 0, 1, 0.1, 0, 0.1]); hal(E, HE, E + 0.03, HE + 0.09, "Tas", kar(kesik, 1.05), (i, l) => [i, 0, i + l, 0, i + l, 0.1, i, 0.1]);
  { const A = kose(E + 0.03), t = W(0, 0, HA), eg = Math.hypot(HA - HE, E), n = 8; for (let i = 0; i < 8; i++) { const j = (i + 1) % 8, l = Math.hypot(A[j][0] - A[i][0], A[j][1] - A[i][1]); for (let k = 0; k < n; k++) { const a = k / n, b = (k + 1) / n, p = (s, q) => W(A[s][0] * (1 - q), A[s][1] * (1 - q), HE + 0.09 + (HA - HE - 0.09) * q), u = (s, q) => [i * 0.37 + ((s ? 1 : -1) * l * (1 - q)) / 8, (eg * q) / 4]; const L = [...u(0, a), ...u(1, a), ...u(1, b), ...u(0, b)]; Y("Kul").dort(p(i, a), p(j, a), b < 1 ? p(j, b) : t, b < 1 ? p(i, b) : t, L, kar(g.kulah || tas, 1)); } } }
  return { yuz };
}
// Ot demetleri: yer(r) -> [a,b,boy] | null
export const otlar = (K, W, Zd, r, n, yer, R, ad = "Ot", s = 1) => { const y = K.Y(ad); for (let i = 0; i < n; i++) { const p = yer(r); if (!p) continue; const [a, b, h] = p, f = r() * 6.28, w = (0.004 + r() * 0.007) * s, dx = Math.cos(f) * w, dy = Math.sin(f) * w, lx = (r() - 0.5) * h * 1.3, ly = (r() - 0.5) * h * 1.3, z = Zd(a, b) - 0.01; y.dort(W(a - dx, b - dy, z), W(a + dx, b + dy, z), W(a + lx, b + ly, z + h), W(a + lx, b + ly, z + h), [0, 0, 1, 0, 1, 1, 0, 1], kar(R[(r() * R.length) | 0], 0.75 + 0.45 * r())); } };
