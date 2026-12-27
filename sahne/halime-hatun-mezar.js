// Gevaş tarihî mezarlığı: uzun dik şahideler, mukarnaslı tepeler, prizma biçimli sandukalar. Commons fotoğraflarından.
// Taşların yazıları tek tek okunmadığı için yazı yerlerine geometrik ve bitkisel bezeme kondu.
import { renk } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { yon, ag, ot } from "./uc-kumbetler-orgu.js";
import { goz } from "./hudavend-hatun-oyma.js";
const kar = (c, k) => c.map((v) => v * k), T_ = (L) => L.map((c) => renk(c));
const LIK = T_(["#bb9a80", "#b28a72", "#cdb9a2", "#c4ab93", "#a57a64", "#bfb5a6", "#d0c0ac", "#b9a68f"]);
// Eğik duran taşın yerel düzlemi: u sağa, h yukarı, d öne
const taban = (p, a, eg, yan) => { const n = yon(a), t = [-n[1], n[0]], U = [n[0] * eg + t[0] * yan, n[1] * eg + t[1] * yan]; return (u, h, d) => [p[0] + t[0] * u + n[0] * d + U[0] * h, p[1] + t[1] * u + n[1] * d + U[1] * h, p[2] + h - d * eg - u * yan]; };
export function sahide(S, p, a, { W, D, H, hc, ince, eg, yan, tepe }, r, uv, sUV) {
  const M = taban(p, a, eg, yan), Y = S.b("hlPano"), T = S.b("hlTas"), z = kar(LIK[(r() * LIK.length) | 0], 0.9 + r() * 0.25), w = (h) => (W / 2) * (0.94 + 0.08 * (h / H)), th = tepe ? H - W * 0.42 : H, q = (B, A, c, u) => B.dort(...A, u, c);
  for (const s of [1, -1]) { const X = (u, h) => M(s * u, h, (s * D) / 2), f = uv(hc); q(Y, [X(-w(0), -0.25), X(w(0), -0.25), X(w(0.12), 0.1), X(-w(0.12), 0.1)], kar(z, 0.75), [...f(0, 0), ...f(1, 0), ...f(1, 0.08), ...f(0, 0.08)]); const N = Math.max(1, Math.round(th / W / 1.05)); for (let i = 0; i < N; i++) { const h0 = 0.1 + ((th - 0.1) * i) / N, h1 = 0.1 + ((th - 0.1) * (i + 1)) / N; q(Y, [X(-w(h0), h0), X(w(h0), h0), X(w(h1), h1), X(-w(h1), h1)], z, [...f(0, 0), ...f(1, 0), ...f(1, 1), ...f(0, 1)]); }
    if (tepe) { const n2 = 5, dd = 0.03, Q = (u, h, d) => M(s * u, h, s * (D / 2 + d)); if (ince) for (let i = 0; i < n2; i++) goz(ag, S.b("hlSilme"), Q, -W / 2 + (W * i) / n2, -W / 2 + (W * (i + 1)) / n2, th, th + W * 0.28, 0, dd, z, { ek: 0.05, w: 0.86, n: 6, m: 5 }); else for (let i = 0; i < n2; i++) { const u0 = -W / 2 + (W * i) / n2, u1 = u0 + W / n2; q(T, [Q(u0, th, 0), Q(u1, th, 0), Q(u1, th + W * 0.28, dd), Q(u0, th + W * 0.28, dd)], kar(z, i % 2 ? 0.95 : 0.6), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1]); } q(T, [Q(-W / 2 - 0.01, th + W * 0.28, dd), Q(W / 2 + 0.01, th + W * 0.28, dd), Q(W / 2 + 0.01, H, dd), Q(-W / 2 - 0.01, H, dd)], z, [0, 0, 0.15, 0, 0.15, 0.05, 0, 0.05]); } }
  for (const s of [1, -1]) { const X = (d, h) => M(s * w(h), h, -s * d); q(S.b("hlDar"), [X(-D / 2, -0.25), X(D / 2, -0.25), X(D / 2, th), X(-D / 2, th)], kar(z, 0.92), sUV(D, th + 0.25)); if (tepe) q(T, [X(-D / 2 - 0.03, th), X(D / 2 + 0.03, th), X(D / 2 + 0.03, H), X(-D / 2 - 0.03, H)], z, [0, 0, 0.06, 0, 0.06, 0.05, 0, 0.05]); }
  const e = tepe ? 0.03 : 0, L = w(H) + (tepe ? 0.01 : 0); q(S.b("hlLiken"), [M(-L, H, D / 2 + e), M(L, H, D / 2 + e), M(L, H, -D / 2 - e), M(-L, H, -D / 2 - e)], [1, 0.95, 0.9], [0, 0, W, 0, W, D, 0, D]);
}
// Prizma sanduka: kaide, bezemeli gövde, eğik omuzlar, dar sırt
export function sanduka(S, p, a, { L, W, H }, r, sUV) {
  const M = taban(p, a, (r() - 0.5) * 0.05, (r() - 0.5) * 0.06), z = kar(LIK[(r() * LIK.length) | 0], 0.95 + r() * 0.2), K = [[W / 2 + 0.12, -0.25], [W / 2 + 0.12, 0.08], [W / 2, 0.1], [W / 2, H * 0.52], [W / 2 + 0.035, H * 0.56], [W / 2 + 0.035, H * 0.64], [W * 0.27, H], [-W * 0.27, H]];
  for (const s of [1, -1]) for (let i = 1; i < K.length - 1; i++) { const [e0, h0] = K[i - 1], [e1, h1] = K[i]; const des = i === 3 || i === 6; S.b(des ? "hlDar" : "hlTas").dort(M(-s * L / 2, h0, s * e0), M(s * L / 2, h0, s * e0), M(s * L / 2, h1, s * e1), M(-s * L / 2, h1, s * e1), des ? sUV(L, Math.hypot(e1 - e0, h1 - h0), 1) : [0, 0, L / 4, 0, L / 4, 0.05, 0, 0.05], z); }
  S.b("hlLiken").dort(M(-L / 2, H, W * 0.27), M(L / 2, H, W * 0.27), M(L / 2, H, -W * 0.27), M(-L / 2, H, -W * 0.27), [0, 0, L, 0, L, W * 0.6, 0, W * 0.6], [1, 0.96, 0.92]);
  for (const s of [1, -1]) for (let i = 1; i < K.length - 1; i++) S.b("hlTas").dort(M(s * L / 2, K[i - 1][1], s * -K[i - 1][0]), M(s * L / 2, K[i - 1][1], s * K[i - 1][0]), M(s * L / 2, K[i][1], s * K[i][0]), M(s * L / 2, K[i][1], s * -K[i][0]), [0, 0, 0.15, 0, 0.15, 0.1, 0, 0.1], kar(z, 0.85));
}
// Mezarlığın yerleşimi. bos(x, y): taş konabilir mi
export function mezarlik(S, C, bos, uv, sUV, KIB, say) {
  const r = rasgele(1358), E = yon(KIB + Math.PI / 2), K = yon(KIB), OT = T_(["#8d8447", "#a3954f", "#6f7a3a", "#b3a35c"]); let n = 0;
  for (let i = -16; i < 36; i++) for (let j = -9; j < 27; j++) { // sıralar kıbleye dik
    const g = r(), x = C[0] + E[0] * i * 3.1 + K[0] * -j * 2.7 + (r() - 0.5) * 1.3, y = C[1] + E[1] * i * 3.1 + K[1] * -j * 2.7 + (r() - 0.5) * 1.1, uz = Math.hypot(x - C[0], y - C[1]); if (g > say * (uz < 32 ? 1.35 : 1) || !bos(x, y)) continue; n++;
    const h = S.h(x, y), L = 1.5 + r() * 0.6, bas = [x + E[0] * L * 0.62, y + E[1] * L * 0.62], ayk = [x - E[0] * L * 0.62, y - E[1] * L * 0.62], ince = uz < 34, W = 0.42 + r() * 0.2, H = 0.85 + r() ** 1.6 * 1.45, eg = () => (r() - 0.5) * (r() < 0.25 ? 0.5 : 0.14);
    sahide(S, [...bas, S.h(...bas)], KIB - Math.PI / 2, { W, D: 0.17 + r() * 0.1, H, hc: [4, 5, 6, 7][(r() * 4) | 0], ince, eg: eg(), yan: eg() * 0.5, tepe: r() < 0.45 }, r, uv, sUV);
    if (r() < 0.5) sahide(S, [...ayk, S.h(...ayk)], KIB + Math.PI / 2, { W: W * 0.9, D: 0.17, H: H * (0.55 + r() * 0.35), hc: [4, 5, 6][(r() * 3) | 0], ince: false, eg: eg(), yan: eg() * 0.5, tepe: r() < 0.3 }, r, uv, sUV);
    if (r() < 0.42) sanduka(S, [x, y, h], KIB, { L, W: 0.55 + r() * 0.15, H: 0.42 + r() * 0.25 }, r, sUV);
    if (ince) for (let k = 0; k < 3; k++) ot(S.b("hlOt"), [bas[0] + (r() - 0.5) * 0.9, bas[1] + (r() - 0.5) * 0.9, h], 0.25 + r() * 0.35, r, OT, 5);
  } return n;
}
