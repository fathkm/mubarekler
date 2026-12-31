// Bitlis kümbetlerinin ortak taş parçaları: çok kenarlı külah, mukarnas dolgulu niş, çerçeve bezemesi, dere yatağı.
import { B, renk } from "./yapi.js";
import { sekilN, dortN } from "./bursa-ortak.js";
import { sivri, PI2 } from "./hamza-bey-orgu.js";
import { R, MD } from "./memi-dede-doku.js";

export const kis = (c, k) => c.map((q) => q * k), UV = 1 / MD;
// n kenarlı taş külah. ap: saçakta iç yarıçap, t0: ilk yüzün yönü, kavis: eteğe doğru yayılma
export function kulah(S, ad, C, { n, t0, ap, y, H, kat = 18, kavis = 0.06, r = B, uc = 0.05, rnd = () => 0.5 }) {
  const Y = S.b(ad), t = Math.tan(Math.PI / n), q = (k) => ap * (1 - k) + uc * k - ap * kavis * Math.sin(Math.PI * k), L = Math.hypot(ap, H);
  for (let i = 0; i < n; i++) { const a = t0 + (i / n) * PI2, c = Math.cos(a), s = Math.sin(a), ton = 0.95 + 0.1 * rnd(), kay = i * 0.37; for (let j = 0; j < kat; j++) { const k0 = j / kat, k1 = (j + 1) / kat, q0 = q(k0), q1 = q(k1), P = (d, e, h) => [C[0] + c * d - s * e, C[1] + s * d + c * e, y + h * H], f = kis(r, ton * (1.02 - 0.1 * k0)); Y.dort(P(q0, -q0 * t, k0), P(q0, q0 * t, k0), P(q1, q1 * t, k1), P(q1, -q1 * t, k1), [kay - q0 * t * UV, k0 * L * UV, kay + q0 * t * UV, k0 * L * UV, kay + q1 * t * UV, k1 * L * UV, kay - q1 * t * UV, k1 * L * UV], f); } }
}
// Sivri kemerli nişin içini derine doğru daralan, uçları dilimli taş sıralarıyla doldurur
export function mukarnas(F, ad, W, H, y0, der, { kat = 5, r = R.tas[0], x = 0, dilim = 7 } = {}) {
  const yay = (f) => sivri(W * f, H * f, y0, 28, x); for (let j = 0; j < kat; j++) { const f0 = 1 - (j / kat) * 0.86 + 0.02, f1 = 1 - ((j + 1) / kat) * 0.86, dis = sivri(W * f0, H * f0, y0, 28, x), N = dilim * 6, ic = Array.from({ length: N + 1 }, (_, i) => { const k = i / N, g = Math.abs(Math.sin(k * dilim * Math.PI + (j % 2 ? Math.PI / 2 : 0))), p = yay(f1 + (f0 - f1) * 0.62 * g), u = k * 28, a = Math.min(27, u | 0), b = u - a; return [p[a][0] * (1 - b) + p[a + 1][0] * b, p[a][1] * (1 - b) + p[a + 1][1] * b]; }); ic[0][1] = ic[N][1] = y0;
    F.sek(ad, sekilN([...dis.slice().reverse(), ...ic]), (-der * (j + 1)) / kat, der / kat, kis(r, 1 - j * 0.06), 0.4); }
  F.yuzey(ad, sekilN(yay(0.4).reverse()), -der + 0.01, 0.4, kis(r, 0.62));
}
// Kapı çerçevesi: iki düşey, bir yatay kabartma kuşak ve iki yanında düz silme
// Yüzden taşan düz taş şerit: önü ve iki uzun yanı
export function yassi(F, ad, p, q, en, z, kal, r) {
  const L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = [(-(q[1] - p[1]) / L) * en, ((q[0] - p[0]) / L) * en], Y = F.S.b(ad), v = (a, s, h) => F.V(a[0] + s * n[0], a[1] + s * n[1], h), e = z + kal, U = [0, 0, L, 0, L, 0.06, 0, 0.06];
  Y.dort(v(p, -1, e), v(q, -1, e), v(q, 1, e), v(p, 1, e), U, r); Y.dort(v(p, -1, z), v(q, -1, z), v(q, -1, e), v(p, -1, e), U, kis(r, 0.8)); Y.dort(v(q, 1, z), v(p, 1, z), v(p, 1, e), v(q, 1, e), U, kis(r, 0.8));
}
// Çapraz geçmeli kabartma kuşak: her gözde iki verev şerit, biri ötekinin üstünden geçer
export function gecmeKusak(F, x0, x1, y0, y1, z, { nx, ny, en = 0.014, kal = 0.03, r = R.tas[2] } = {}) {
  const a = (x1 - x0) / nx, b = (y1 - y0) / ny; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const x = x0 + i * a, y = y0 + j * b, k = (i + j) % 2 ? 0.008 : 0; yassi(F, "mdDuz", [x, y], [x + a, y + b], en, z, kal + k, r); yassi(F, "mdDuz", [x + a, y], [x, y + b], en, z, kal + 0.008 - k, kis(r, 0.95)); }
}
// Burma (halat) silme: yarım yuvarlak gövdede yan yana verev boğumlar
export function halat(F, p, q, R0, z, { yon = 1, ad = 0.075, r = R.tas[2] } = {}) {
  const L = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], N = Math.max(1, Math.round(L / ad)), s = L / N, Y = F.S.b("mdDuz"), K = 4, P = (t, k, h) => { const f = (k / K - 0.5) * 2.9, e = Math.max(0, Math.min(L, t + yon * (k / K - 0.5) * s * 1.7)), u = (R0 + h) * Math.sin(f); return F.V(p[0] + d[0] * e - d[1] * u, p[1] + d[1] * e + d[0] * u, z + (R0 + h) * Math.cos(f)); };
  for (let i = 0; i <= N; i++) for (let k = 0; k < K; k++) { const t = i * s, h = R0 * 0.26, U = [0, 0, 0.05, 0, 0.05, 0.05, 0, 0.05]; Y.dort(P(t - s / 2, k, -h), P(t, k, h), P(t, k + 1, h), P(t - s / 2, k + 1, -h), U, kis(r, 0.86)); Y.dort(P(t, k, h), P(t + s / 2, k, -h), P(t + s / 2, k + 1, -h), P(t, k + 1, h), U, r); }
}
export function cerceve(F, x, y0, y1, en, z, { goz = 0, ad = "mdGecme", r = B, k = 0.5, silme = R.tas[2], kal = 0.05 } = {}) {
  F.sek("mdDuz", sekilN([[-x, y0], [-x + en, y0], [-x + en, y1 - en], [x - en, y1 - en], [x - en, y0], [x, y0], [x, y1], [-x, y1]]), z, kal, kis(silme, 0.8), 0.5); const b = 0.045, i0 = -x + b, i1 = -x + en - b, w = i1 - i0;
  if (goz) { const n = Math.round(w / goz), g = w / n, zz = z + kal, Y1 = y1 - en + b, m = Math.round((Y1 - y0) / g), c = Math.round((-2 * i0) / g), ko = kis(silme, 0.42); for (const q of [[i0, i1, y0, y1 - b], [-i1, -i0, y0, y1 - b], [i1, -i1, Y1, y1 - b]]) F.dik("mdDuz", ...q, zz + 0.002, [0, 0, 1, 1], ko); for (const q of [[i0, i1], [-i1, -i0]]) gecmeKusak(F, ...q, y0, Y1, zz, { nx: n, ny: m, en: g * 0.16, r: silme }); gecmeKusak(F, i0, -i0, Y1, y1 - b, zz, { nx: c, ny: n, en: g * 0.16, r: silme }); } else {
  F.dik(ad, i0, i1, y0, y1 - b, z + kal + 0.004, [0, 0, w / k, (y1 - b - y0) / k], r); F.dik(ad, -i1, -i0, y0, y1 - b, z + kal + 0.004, [0, 0, w / k, (y1 - b - y0) / k], r); F.dik(ad, i1, -i1, y1 - en + b, y1 - b, z + kal + 0.004, [0, 0, (-2 * i1) / k, w / k], r); }
  for (const s of [-1, 1]) { F.kutu("mdDuz", s * (x - b / 2), y0, z + kal, b, y1 - y0, 0.03, silme); F.kutu("mdDuz", s * (x - en + b / 2), y0, z + kal, b, y1 - en - y0 + b, 0.03, silme); } F.kutu("mdDuz", 0, y1 - b, z + kal, 2 * x, b, 0.03, silme); F.kutu("mdDuz", 0, y1 - en, z + kal, 2 * (x - en), b, 0.03, silme);
}
// Çukurdaki dere: eksen noktaları [x, y, yarı genişlik], su kotu
export function dere(S, yol, su, r, { tas = 160 } = {}) {
  const Y = S.b("mdSu"), M = S.b("mdDuz"); let L = 0; const N = yol.map((p, i) => { const a = yol[Math.max(0, i - 1)], b = yol[Math.min(yol.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; });
  for (let i = 1; i < yol.length; i++) { const a = yol[i - 1], b = yol[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), P = (p, n, k, h) => [p[0] + n[0] * p[2] * k, p[1] + n[1] * p[2] * k, su + h], n = N[i - 1], m = N[i]; Y.dort(P(a, n, 0.72, 0), P(a, n, -0.72, 0), P(b, m, -0.72, 0), P(b, m, 0.72, 0), [0, L / 5, 1, L / 5, 1, (L + l) / 5, 0, (L + l) / 5], B); for (const s of [-1, 1]) for (const [k0, k1, h0, h1, c] of [[0.6, 0.86, -0.12, 0.22, "#6f6552"], [0.86, 1.25, 0.22, 0.55, "#8a7c62"]]) M.dort(P(a, n, s * k0, h0), P(b, m, s * k0, h0), P(b, m, s * k1, h1), P(a, n, s * k1, h1), [0, L, 0, L + l, 0.6, L + l, 0.6, L], renk(c)); L += l; }
  for (let i = 0; i < tas; i++) { const j = 1 + ((r() * (yol.length - 1)) | 0), f = r(), a = yol[j - 1], b = yol[j], n = N[j], k = (r() < 0.75 ? (r() < 0.5 ? -1 : 1) * (0.55 + r() * 0.5) : (r() - 0.5) * 1.1), q = 0.08 + r() ** 2 * 0.32, p = [a[0] + (b[0] - a[0]) * f + n[0] * a[2] * k, a[1] + (b[1] - a[1]) * f + n[1] * a[2] * k], h = su + Math.max(0, Math.abs(k) - 0.66) * 1.0 - q * 0.3; S.torna("mdDuz", p, [[0.02, h], [q, h + q * 0.25], [q * 0.8, h + q * 0.7], [0.01, h + q * 0.85]], 5 + ((r() * 3) | 0), kis(R.acik[(r() * 2) | 0], 0.6 + r() * 0.5)); }
}
export const kemerDelik = (W, H, y0, ys, x = 0, n = 22) => [[x - W, y0], [x + W, y0], ...sivri(W, H, ys, n, x).reverse()];
export { sekilN, dortN };
