// Seyyid Battal Gazi ve Şeyh Şaban-ı Veli modellerinin ortak parçaları: kemer taşı, demir parmaklık, çıtalı kurşun kubbe ve eğik kurşun örtü
import { renk } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { sekilN, kemerN } from "./bursa-ortak.js";

const PI = Math.PI, DR = PI / 180;
export const BG = { AP: 7.4, KS: 1 / Math.cos(PI / 8), FAZ: 5.5 * DR, IA: 6.1, HOL: 0.3, KAT: 1.0, HC: 11.6, KB: -1.15 }; // dış/iç apotem, dönüş, hol ve türbe zemini, saçak, iç kapı ekseni
export const DEM = renk("#1d1e1f"), KURS = renk("#66686a"), KURA = renk("#85888b"), MER = renk("#ffffff"), KIZ = renk("#bd8a76");
export const kem = (w, y0, y1, h, n = 20, x = 0) => [[x - w, y0], [x + w, y0], ...kemerN(w, h, y1, n, x).reverse()];
export const yuvK = (w, y0, y1, n = 14, x = 0) => [[x - w, y0], [x + w, y0], ...Array.from({ length: n + 1 }, (_, i) => [x + w * Math.cos((i / n) * PI), y1 + w * Math.sin((i / n) * PI)])];
/** Kemer taşları: iç eğri w/h, dış eğri en kadar büyük; taşlar tek tek */
export function kemerTas(F, ad, w, h, y, x, en, n, z, kal, sec, tohum = 7) {
  const M = n * 2, ic = kemerN(w, h, y, M, x), di = kemerN(w + en, h + en, y, M, x), r = rasgele(tohum);
  for (let q = 0; q < n; q++) { const L = [ic[q * 2], di[q * 2], di[q * 2 + 1], di[q * 2 + 2], ic[q * 2 + 2], ic[q * 2 + 1]], m = L.reduce((s, p) => [s[0] + p[0] / 6, s[1] + p[1] / 6], [0, 0]); F.sek(ad, sekilN(L.map(([a, b]) => [m[0] + (a - m[0]) * 0.95, m[1] + (b - m[1]) * 0.985])), z, kal + r() * 0.006, sec(q, r)); }
}
export function demirAg(S, F, x0, x1, y0, y1, z, { ara = 0.2, r = 0.012 } = {}) { const n = Math.max(2, Math.round((x1 - x0) / ara)), m = Math.max(2, Math.round((y1 - y0) / ara)); for (let k = 0; k < n; k++) { const x = x0 + ((k + 0.5) * (x1 - x0)) / n; cubuk(S, "demir", F.V(x, y0, z), F.V(x, y1, z), r, DEM, 5); } for (let j = 0; j < m; j++) { const y = y0 + ((j + 0.5) * (y1 - y0)) / m; cubuk(S, "demir", F.V(x0, y, z), F.V(x1, y, z), r, DEM, 5); } }
/** Çıtalı kurşun kubbe */
export function kursunKubbe(S, c, y0, r, H, n, { kal = 0.028, alem = 0.6, N = 56 } = {}) {
  const nk = (t) => { const e = (t * PI) / 2; return [Math.max(0.01, r * Math.cos(e)), y0 + H * Math.sin(e)]; }; S.torna("bgKursun", c, [[r + 0.1, y0 - 0.05], [r + 0.1, y0 + 0.05], ...Array.from({ length: 17 }, (_, i) => nk(i / 16))], N, KURS, Math.round(r * 1.6), 0.25);
  for (let i = 0; i < n; i++) { const t = ((i + 0.5) / n) * 2 * PI, z = (q) => { const [a, h] = nk(q); return [c[0] + (a + 0.012) * Math.cos(t), c[1] + (a + 0.012) * Math.sin(t), h + 0.012]; }; for (let q = 0; q < 8; q++) cubuk(S, "bgKursun", z(q / 8.4), z((q + 1) / 8.4), kal, KURA, 4); }
  if (alem) { const y = y0 + H, k = alem; S.torna("altin", c, [[0.3, -0.04], [0.24, 0.08], [0.1, 0.16], [0.09, 0.3], [0.24, 0.48], [0.24, 0.6], [0.08, 0.76], [0.06, 0.95], [0.14, 1.08], [0.13, 1.18], [0.04, 1.3], [0.02, 1.75]].map(([a, b]) => [a * k, y + b * k]), 14, renk("#c9a354")); }
}
/** Dikişli kurşun eğik örtü: alttan a0→a1, üstten b0→b1 (x, y, h) */
export function egikKursun(S, a0, a1, b0, b1, ara = 0.62) {
  const L = Math.hypot(a1[0] - a0[0], a1[1] - a0[1]), H = Math.hypot(b0[0] - a0[0], b0[1] - a0[1], b0[2] - a0[2]); S.b("bgKursun").dort(a0, a1, b1, b0, [0, 0, L / 4, 0, L / 4, H / 4, 0, H / 4], KURS);
  const n = Math.max(1, Math.round(L / ara)), ort = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t + 0.015]; for (let i = 0; i <= n; i++) cubuk(S, "bgKursun", ort(a0, a1, i / n), ort(b0, b1, i / n), 0.024, KURA, 4);
  cubuk(S, "bgKursun", ort(a0, a1, 0), ort(a0, a1, 1), 0.045, KURA, 5);
}
