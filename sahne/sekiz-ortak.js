// Hacı Ahmed Paşa, Hubbî Hatun, Mihrimah avlusundaki türbe ve Ayasofya Şehzadeler Türbesi modellerinin ortak araçları: sekizgen gövde, kurşun saçak, geri çekik kasnak, mekik petekli üst pencere, hazire duvarı.
// M(u, h, d): u dışarıdan bakana göre sağa, h yukarı, d dışa (metre)
import { ccw } from "./yapi.js";
import { sivF, sivN } from "./ahmed-gazi-becin-ortak.js";
import { kar, PI, kemerTas, yayF, yayN } from "./cimcime-ortak.js";
import { duzM, ag, ot } from "./uc-kumbetler-orgu.js";
import { kemB, eskime, silmeCok, kubbe, soMalzeme } from "./surici-orgu.js";
import { kapa, orguYap, duzT } from "./vezir-ortak.js";
import { kufekiT, kufekiM, mermerM, kasF, kasN } from "./pasa-ortak.js";
import { tasYuz } from "./hazire-tas-ortak.js";
import { yaprakla } from "./sahabe-ortak.js";
import { doku } from "./dokular.js";
import { isle } from "./foto.js";
import { Mt } from "./bursevi-hayrani-doku.js";

const D = PI / 180;
export const derece = D, T8 = Math.tan(PI / 8);
// Düzgün çokgenin köşeleri: a yüz uzaklığı, az0 ilk yüzün baktığı yön (derece)
export const cokgen = (n, a, az0, C = [0, 0]) => { const R = a / Math.cos(PI / n); return ccw(Array.from({ length: n }, (_, i) => { const f = az0 * D + ((i + 0.5) / n) * 2 * PI; return [C[0] + R * Math.sin(f), C[1] + R * Math.cos(f)]; })); };
/* ---------- Kurşun kaplı saçak: taş silme, taşan kurşun kenar, içeri yatan kurşun yüzey ---------- */
export function sacak(T, P, z, { tas, kursun, kursunK, cik = 0.2, boy = 0.3, ic = 0.5, egim = 0.22 }) {
  silmeCok(T.Y("Duz"), P, z, [[0, 0, 0.8], [cik * 0.18, boy * 0.12], [cik * 0.18, boy * 0.3], [cik * 0.5, boy * 0.55, 0.86], [cik * 0.82, boy * 0.74, 0.92], [cik * 0.86, boy]], tas);
  silmeCok(T.Y("Kursun"), P, z + boy, [[cik * 0.86, -0.01, 0.45], [cik + 0.05, -0.015, 0.45], [cik + 0.065, 0.075, 1], [cik + 0.01, 0.1, 1.15]], kursunK); silmeCok(T.Y("Kursun"), P, z + boy, [[cik + 0.01, 0.1, 0.8], [-ic, 0.1 + egim, 1]], kursun); return z + boy + 0.1 + egim;
}
// Kemer çizgisi. kas true: omuzları dolgun, ucu hafif çekik; "siv": iki merkezli sivri kemer; "bas": basık, ucu sivri kemer; false: ortak araçların kemeri
const ikiF = (w, H) => { const R = (w * w + H * H) / (2 * w); return (u) => Math.sqrt(Math.max(0, R * R - (Math.min(w, Math.abs(u)) + R - w) ** 2)); };
export const kemF = (kas, w, H) => (kas === "siv" ? ikiF(w, H) : kas === "bas" ? yayF(w, H, 0, 0.26) : kas ? kasF(w, H) : sivF(w, H)), kemN = (kas, w, H, y, n = 28, x = 0) => { if (kas === "bas") return yayN(w, H, y, 0.26, n, x); if (kas !== "siv") return kas ? kasN(w, H, y, n, x) : sivN(w, H, y, n, x); const f = ikiF(w, H); return Array.from({ length: n + 1 }, (_, i) => { const t = (2 * i) / n - 1, u = w * Math.sign(t) * (1 - (1 - Math.abs(t)) ** 1.7); return [x + u, i === 0 || i === n ? y : y + f(u)]; }); };
export const acik = (kas, x, w, a, y, H, n = 28) => [[x - w, a], [x + w, a], ...kemN(kas, w, H, y, n, x).slice().reverse()];
/* ---------- Petek: kenarda yarım kalan gözleri de olan mekik kafes ---------- */
// F: açıklığın çizgisi (dışbükeye yakın), d: kafesin yüzü; göz: yarı en q, yarı boy qy; p yan aralık, s sıra aralığı; yuv: gözün yuvarlaklığı
export function mekikKafes(T, on, M, F, d, { x = 0, a, ust, w, p, q, qy, s, c, kal = 0.05, kenar = 0.03, arka = "Kara", arkaR, dolgu = "Duz", yuv = 0.42 }) {
  const { pano, yanlar, cep } = T, D = [], m0 = [x, a + (ust - a) * 0.42], K = F.map(([u, h]) => { const l = Math.hypot(u - m0[0], h - m0[1]); return [m0[0] + (u - m0[0]) * (1 - kenar / l), m0[1] + (h - m0[1]) * (1 - kenar / l)]; }),
    kirp = (L) => { let R = L; for (let i = 0; i < K.length && R.length > 2; i++) { const A = K[i], B = K[(i + 1) % K.length]; if (Math.hypot(B[0] - A[0], B[1] - A[1]) < 1e-5) continue; const t = (v) => (B[0] - A[0]) * (v[1] - A[1]) - (B[1] - A[1]) * (v[0] - A[0]), yon = Math.sign(t(m0)), N = []; for (let j = 0; j < R.length; j++) { const P = R[j], Q = R[(j + 1) % R.length], tp = t(P) * yon, tq = t(Q) * yon; if (tp >= 0) N.push(P); if (tp >= 0 !== tq >= 0) { const e = tp / (tp - tq); N.push([P[0] + (Q[0] - P[0]) * e, P[1] + (Q[1] - P[1]) * e]); } } R = N; } return R; }, al = (L) => Math.abs(L.reduce((t, v, i) => { const z = L[(i + 1) % L.length]; return t + v[0] * z[1] - z[0] * v[1]; }, 0)) / 2;
  for (let j = 0, h = a + qy * 0.45; h < ust + qy; j++, h += s) for (let i = -Math.ceil(w / p) - 1; i <= Math.ceil(w / p) + 1; i++) { const u = x + (i + (j % 2) / 2) * p, G = cep ? [[u, h - qy], [u + q, h - qy * yuv], [u + q, h + qy * yuv], [u, h + qy], [u - q, h + qy * yuv], [u - q, h - qy * yuv]] : [[u, h - qy], [u + q * 0.66, h - qy * (0.42 + yuv * 0.62)], [u + q, h - qy * yuv * 0.62], [u + q, h + qy * yuv * 0.62], [u + q * 0.66, h + qy * (0.42 + yuv * 0.62)], [u, h + qy], [u - q * 0.66, h + qy * (0.42 + yuv * 0.62)], [u - q, h + qy * yuv * 0.62], [u - q, h - qy * yuv * 0.62], [u - q * 0.66, h - qy * (0.42 + yuv * 0.62)]], z = kirp(G); if (z.length > 2 && al(z) > q * qy * 0.16) D.push(z); }
  if (arka) pano(on + arka, M, F, d - kal - 0.03, arkaR); pano(on + dolgu, M, F, d, c, undefined, D); if (!cep) for (const z of D) yanlar(on + dolgu, M, kapa(z), d, d - kal, kar(c, 0.72));
}
/* ---------- Üst pencere: ışınsal kemer taşlı, mekik petekli ---------- */
export function mekikPen(T, on, M, { x = 0, w, a, y, H, g = 0.3, n = 9, der = 0.16, p = 0.25, q = 0.09, qy = 0.15, s = 0.2, yuv, c, cp, kenar = 0.035, fark = 0.05, cik = 0.01, dolgu = 0.12, arkaR, kas = false, k = 1.15, bos = 0.004 }) {
  const { sec, r } = T, F = acik(kas, x, w, a, y, H); T.yanlar(on + "Duz", M, kapa(F), 0.004, -der - 0.04, kar(cp, 0.92)); mekikKafes(T, on, M, F, -der, { x, a, ust: y + H, w, p, q, qy, s, yuv, c: cp, kenar, arkaR });
  T.yanlar(on + "Duz", M, kapa(acik(kas, x, w - 0.028, a + 0.028, y, H - 0.03)), -der + 0.03, -der, cp); { const G = w + g + dolgu * 0.8, N = kemN(kas, w + 0.004, H + 0.004, y, 28, x), t = y + H * 1 + g * k + dolgu; T.pano(on + "Tas", M, [[x - G, y], ...N, [x + G, y], [x + G, t], [x - G, t]], -0.004, c[0]); }
  const K1 = kemN(kas, w, H, y, 28, x), K2 = kemN("siv", w + g, H + g * k, y, 28, x); kemerTas(T.Y("Tas"), M, K1, K2, n, cik, () => kar(sec(c), 1.03 - fark / 2 + r() * fark), { dd: cik + 0.006, bos, derz: kar(c[0], 0.62) }); T.yanlar(on + "Duz", M, K2, cik, -0.004, kar(c[0], 0.8));
}
export const mekikBos = ({ x = 0, w, a, y, H, g = 0.3, kas = false, k = 1.15 }) => [{ h0: a, h1: y, w: () => [x - w, x + w] }, kemB(x, w + g, y, y, H + g * k, kemF("siv", w + g, H + g * k))];
/* ---------- Sekizgen gövde ---------- */
// yuz(k, {M, B, or}) → {bos: [...], ciz()} ; k = 0 az0 yönüne bakar, k arttıkça saat yönüne döner
export function sekizGovde(S, o, on, R, { a, az0, dip = -0.4, Hs, ak, Hk, kR, kH, kn, yuz, boy, en, esk = {}, sil = 0.28, cik = 0.2, kcik = 0.12, tw = 0, alem }) {
  const { r, T_: T, g } = o, { Y } = T, or = orguYap(T, on, R.tas, R.harc, { boy, en }), or0 = o.g, B = a * T8;
  for (let k = 0; k < 8; k++) { const M = duzM([0, 0], az0 * D + (k * PI) / 4, a, or0), z = yuz(k, { M, B, or }) || { bos: [] }; or(M, -B + 0.004, B - 0.004, dip, Hs - sil + 0.01, z.bos, { ton: eskime(r, { H: Hs - sil, ak: 0.26, nem: 0.24, nemH: 0.8, leke: 0.05, akH: 1.8, ...esk }) }); z.ciz?.(); }
  const h1 = sacak(T, cokgen(8, a, az0), g + Hs - sil, { tas: R.silme, kursun: R.kursun, kursunK: R.kursunK, cik, boy: sil, ic: a - ak - 0.02, egim: 0.2 });
  kasnak(S, o, on, R, { az0, ak, h0: Hs - 0.05, Hk, kR, kH, kn, boy, en, kcik, alem }); void h1; void tw; void Y;
}
// Geri çekik sekizgen kasnak, kurşun kenarı, dikişli kubbe, alem ([yarıçap, kubbe tepesinden yükseklik]..)
export function kasnak(S, o, on, R, { C = [0, 0], az0, ak, h0, Hk, kR, kH, kn, boy, en, kcik = 0.12, alem, dolgun = 0 }) {
  const { r, T_: T, g } = o, or = orguYap(T, on, R.tas, R.harc, { boy, en, ara: 0.055 }); for (let k = 0; k < 8; k++) { const M = duzM(C, az0 * D + (k * PI) / 4, ak, g), b = ak * T8; or(M, -b + 0.004, b - 0.004, h0, Hk - 0.24, [], { ton: eskime(r, { H: Hk - 0.24, ak: 0.24, nem: 0, leke: 0.05, akH: 0.8 }) }); }
  sacak(T, cokgen(8, ak, az0, C), g + Hk - 0.25, { tas: R.silme, kursun: R.kursun, kursunK: R.kursunK, cik: kcik, boy: 0.2, ic: ak - kR * 0.985, egim: 0.1 });
  S.torna(on + "Kursun", C, [[kR + 0.1, g + Hk + 0.02], [kR + 0.02, g + Hk + 0.1], [kR, g + Hk + 0.12]], 48, R.kursun); kubbe(S, on + "Kursun", C, g + Hk + 0.04, kR, kH, kn, R.kursun, { ara: 1, faz: az0 * D }); void dolgun;
  if (alem) S.torna(on + "Duz", C, alem.map(([q, h]) => [q, g + Hk + kH + h]), 14, R.alem || kar(R.kursun, 0.8));
}
/* ---------- Hazire duvarı: kesme taş, üstünde taşan harpuşta ---------- */
// M: X.hat(p, q); yk [alt, üst]; kal duvarın kalınlığı (dışarıdan içeri)
export function hazDuvar(T, on, M, [h0, h1], { kal = 0.4, tas, harc, har, boy = [0.3, 0.45], en = [0.5, 1.3], hb = 0.13, tas2 = 0.06, esk = {}, kirik = 0, uc = 0 }) {
  const L = M.l, { r } = T, or = orguYap(T, on, tas, harc, { boy, en }), M2 = (u, h, d = 0) => M(L - u, h, -kal - d); for (const m of [M, M2]) or(m, 0, L, h0, h1 - hb, [], { ton: eskime(r, { H: h1 - hb, ak: 0.42, nem: 0.4, nemH: 0.5, leke: 0.1, akH: 0.9, ...esk, }) });
  for (const [u, s] of [[0.0, -1], [L, 1]]) T.kutu(on + "Duz", M, u - s * 0.02, h0, 0.045, h1 - hb - h0, -kal, -0.004, tas[1]);
  let u = -uc; while (u < L + uc - 0.05) { let b = 0.9 + r() * 0.7; if (u + b > L + uc - 0.5) b = L + uc - u; const c = kar(har[(r() * har.length) | 0], 0.92 + r() * 0.14), k = kirik && r() < kirik ? 0.03 + r() * 0.03 : 0, e = 0.004; T.kutu(on + "Duz", M, u + b / 2, h1 - hb, b - 2 * e, hb - k, -kal - tas2, tas2 - k, c); u += b; }
}
/* ---------- Toprak yüzey: a, b yerel eksende; H(a, b) yükseklik; sag(b), sol(b) sınırlar ---------- */
export function toprak(S, o, ad, sol, sag, b0, b1, H, c, n = [30, 24]) { const [N, K] = S.cep ? n.map((v) => v >> 1) : n, F = o.r() * 5; ag(S.b(ad), (i, j) => { const b = b0 + ((b1 - b0) * j) / K, s = sol(b), e = sag(b), a = e + ((s - e) * i) / N; return o.W(a, b, H(a, b)); }, N, K, (i, j) => kar(c, 0.9 + 0.12 * Math.sin(i * 1.7 + F) * Math.sin(j * 1.3 + i * 0.6)), (i, j) => [(i / N) * 6, (j / K) * 4]); }
// Ot öbekleri ve saplı küçük sarı çiçekler
export function otlar(S, o, on, n, nerede, L, { boy = [0.08, 0.3], cicek = 0, cL, sap = 6 } = {}) {
  const { r } = o, N = Math.round(S.cep ? n * 0.35 : n), Y = S.b(on + "Ot"); for (let i = 0; i < N; i++) { const q = nerede(r); if (!q) continue; const h = boy[0] + r() ** 2 * (boy[1] - boy[0]), p = o.W(...q); ot(Y, p, h, r, L, sap); if (cL && r() < cicek) for (let k = 0; k < 4; k++) { const f = r() * 6.28, d = r() * 0.16, z = p[2] + h * (0.8 + r() * 0.7), e = 0.007 + r() * 0.007, x = p[0] + Math.sin(f) * d, y = p[1] + Math.cos(f) * d, C = kar(cL[(r() * cL.length) | 0], 0.85 + r() * 0.3), uv = [0, 0, 1, 0, 1, 1, 0, 1]; Y.dort([x - e, y, z], [x, y - e, z + 0.006], [x + e, y, z], [x, y + e, z + 0.006], uv, C); Y.dort([x - e, y - e * 0.4, z - e], [x + e, y + e * 0.4, z - e], [x + e, y + e * 0.4, z + e], [x - e, y - e * 0.4, z + e], uv, C); Y.dort([x + e, y + e * 0.4, z - e], [x - e, y - e * 0.4, z - e], [x - e, y - e * 0.4, z + e], [x + e, y + e * 0.4, z + e], uv, kar(C, 0.9)); } }
}
/* ---------- Çalı: koyu ve küçük iç gövde, çevresinde derinliğe dağılmış yapraklar ---------- */
export function calilik(S, on, p, z, { R = 0.6, H = 0.8, n = 900, L, r, boy = 0.034, sivri = 0, cicek, cN = 0, koyu = 0.28 }) {
  const f = r() * 6, k = (a, t) => 1 + 0.13 * Math.sin(a * 3 + f) + 0.1 * Math.sin(a * 5 + t * 6 + f), at = (a, t, q = 1) => { const e = R * k(a, t) * Math.cos(t) ** (0.7 + sivri) * q; return [p[0] + Math.sin(a) * e, p[1] + Math.cos(a) * e, z + H * Math.sin(t) * (1 + (k(a, t) - 1) * 0.6) * q]; }, Y = S.b(on + "Ot"), N = n;
  ag(Y, (i, j) => at(-(i / 12) * 2 * PI, (j / 5) * (PI / 2) * 0.99, 0.7), 12, 5, () => kar(L[0], koyu)); for (const [m, q, c] of [[0.35, 0.76, 0.5], [0.3, 0.88, 0.78], [0.35, 1, 1.08]]) yaprakla(S, on + "Ot", (w) => { const a = w() * 2 * PI, t = Math.asin(w()) * 0.98; return [at(a, t, q + (w() - 0.5) * 0.12), [Math.sin(a), Math.cos(a)]]; }, Math.round(N * m), r, L.map((v) => kar(v, c)), boy, true);
  if (cicek) yaprakla(S, on + "Ot", (w) => { const a = w() * 2 * PI, t = Math.asin(w()) * 0.98; return [at(a, t, 1.03 + w() * 0.2), [Math.sin(a), Math.cos(a)]]; }, cN, r, cicek, boy * 0.5, true);
}
/* ---------- Kaplamalar: gözenekli küfeki, mermer, kurşun; damar örgü sıralarını bozmaz ---------- */
export const sekizMalzeme = (on, cep, tohum, { guc = 1.2, mermer = "#f1f0ed", damar = 1 } = {}, ek = () => ({})) => soMalzeme(on, cep, tohum, (Y) => { const k = doku(Y(kufekiT(tohum + 1, guc)), { tam: true }); return { ...tasYuz(on, cep), [on + "Tas"]: kufekiM(k), [on + "Duz"]: kufekiM(k), [on + "Mermer"]: mermerM(Y, tohum + 2, mermer, damar), [on + "Ahsap"]: isle(Mt({ map: duzT(), roughness: 0.88 }), "ahsap", { uv: [2, 2], guc: 0.6, kabart: 0.7, doy: 0.08 }), ...ek(Y) }; });

