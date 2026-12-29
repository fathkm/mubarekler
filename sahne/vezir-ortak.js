// Güzelce Ali Paşa, Ferhad Paşa, Cerrah Mehmed Paşa ve Koca Sinan Paşa türbelerinin ortak araçları: taş kafesli pencere, mermer söveli alt pencere, almaşık örgü, çokgen yüzleri, ahşap ev, gür çalı.
// M(u, h, d): u dışarıdan bakana göre sağa, h yukarı, d bakana doğru (metre)
import { cubuk } from "./hudayi.js";
import { ag, duzM } from "./uc-kumbetler-orgu.js";
import { kar, PI } from "./cimcime-ortak.js";
import { sivF, sivN } from "./ahmed-gazi-becin-ortak.js";
import { orgu, lokma } from "./surici-orgu.js";
import { yaprakla } from "./sahabe-ortak.js";
import { doku, rasgele, tuval } from "./dokular.js";

export const D4 = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]], kapa = (p) => [...p, p[0]];
export const duzT = () => { const [c, x] = tuval(64); x.fillStyle = "#f4f2ee"; x.fillRect(0, 0, 64, 64); return doku(c); };
// Kesme taş örgü; T: takım, on: önek
export const orguYap = (T, on, K, harc, taban) => (M, u0, u1, h0, h1, delik = [], ek = {}) => orgu(T.Y("Tas"), T.Y("Harc"), M, { u0, u1, h0, h1, g: 0.0025, kose: 0.004, oyn: 0.0015, pah: 0.004, kal: [-0.001, 0.005], dip: -0.008, K, harc, ara: 0.08, delik, r: T.r, ince: !T.cep, ...taban, ...ek });
// Kemerli pencerenin çizgisi: x orta, w yarım en, a eşik, y üzengi, H kemer yüksekliği (sol alttan başlayıp sağ alttan döner)
export const kemL = (x, w, a, y, H, n = 24) => [[x - w, a], [x + w, a], ...sivN(w, H, y, n, x).reverse()];
/* ---------- Taş kafes: şaşırtmalı altıgen düzende delikler ---------- */
export function petek(T, on, M, { x, w, a, y, H, d, p = 0.155, q = 0.058, c, kal = 0.05, kenar = 0.075, dolgu = "Duz", arka = "Kara", arkaR, kose = 9, n = 24, qy = 0, s: ss = 0 }) {
  const { pano, yanlar, cep } = T, F = kemL(x, w, a, y, H, n), f = sivF(w, H, y, x), D = [], m = cep ? 6 : kose, s = ss || p * 0.87, nj = Math.ceil((y + H - a) / s), ni = Math.ceil(w / p) + 1;
  for (let j = 0; j < nj; j++) for (let i = -ni; i <= ni; i++) { const u = x + (i + (j % 2) / 2) * p, h = a + kenar + (qy || q) * 0.6 + j * s; if (Math.abs(u - x) > w - kenar || h > f(u) - kenar || h > y + H - kenar * 1.3) continue; D.push(qy ? [[u, h - qy], [u + q, h - qy * 0.42], [u + q, h + qy * 0.42], [u, h + qy], [u - q, h + qy * 0.42], [u - q, h - qy * 0.42]] : Array.from({ length: m }, (_, z) => { const t = (z / m) * 2 * PI + (m === 6 ? PI / 6 : 0.5); return [u + q * Math.cos(t), h + q * Math.sin(t)]; })); }
  if (arka) pano(on + arka, M, F, d - kal - 0.04, arkaR); pano(on + dolgu, M, F, d, c, undefined, D); if (!cep) for (const z of D) yanlar(on + dolgu, M, kapa(z), d, d - kal, kar(c, 0.7));
}
/* ---------- Mermer söveli, demir parmaklıklı dikdörtgen pencere ---------- */
export function altPen(S, T, on, M, { x = 0, w, a, b, sv = 0.18, c, demir, dis = 0.035, dip = -0.3, ag: sik = 0.17, q = 0.013, k = 0.027, esik = 0.12, camAd = "Cam", ek }) {
  const { kutu, pano, yanlar, r } = T, C = () => kar(c[(r() * c.length) | 0], 0.96 + r() * 0.06), dz = on + "Duz";
  for (const e of [-1, 1]) { kutu(dz, M, x + e * (w + sv / 2), a, sv, b - a, dip, dis, C()); kutu(dz, M, x + e * (w + sv - 0.025), a - esik, 0.05, b - a + sv + esik, -0.05, dis + 0.025, C()); kutu(dz, M, x + e * (w + 0.02), a, 0.035, b - a, -0.1, dis + 0.012, C()); }
  kutu(dz, M, x, b, 2 * (w + sv), sv, dip, dis, C()); kutu(dz, M, x, b + sv - 0.05, 2 * (w + sv), 0.05, -0.05, dis + 0.025, C()); kutu(dz, M, x, b, 2 * w + 0.06, 0.035, -0.1, dis + 0.012, C()); kutu(dz, M, x, a - esik, 2 * (w + sv) + 0.04, esik, dip, dis + 0.04, C());
  if (camAd) pano(on + camAd, M, D4(x - w, x + w, a, b), dip + 0.03); lokma(S, on + "Boya", M, x - w, x + w, a, b, -0.03, demir, { a: sik, q, k }); ek?.(); void yanlar;
}
/* ---------- Bir sıra taş, iki sıra tuğla ---------- */
export function almasik(T, M, u0, u1, h0, h1, { delik = [], tas, tugla, harc, ton = () => 1, boyT = 0.29, bant = 0.15 }) {
  const { Y, r, cep, sec } = T, n = Math.max(1, Math.round((h1 - h0) / (boyT + bant))), k = (h1 - h0) / n;
  for (let i = 0; i < n; i++) { const a = h0 + i * k, b = a + k * (boyT / (boyT + bant)), c = a + k, o = { u0, u1, harc, delik, r, ton };
    orgu(Y("Tas"), Y("Harc"), M, { ...o, h0: a, h1: b, boy: [1, 1.1], en: cep ? [0.5, 1] : [0.28, 0.72], g: 0.008, kose: 0.022, oyn: 0.008, pah: 0.014, kal: [0, 0.014], dip: -0.004, K: tas, ara: 0.13, ince: !cep });
    if (cep) orgu(Y("Tugla"), Y("Harc"), M, { ...o, h0: b, h1: c, boy: [1, 1.1], en: [1.2, 2.2], g: 0.004, kal: [0, 0.004], dip: -0.004, K: [kar(sec(harc3(tugla, harc)), 1)], ara: 0.08 });
    else { const y = (c - b) / 7; for (const e of [0.9, 4]) orgu(Y("Tugla"), Y("Harc"), M, { ...o, h0: b + y * e, h1: b + y * (e + 2.1), boy: [1, 1.1], en: [0.2, 0.34], g: 0.005, kose: 0.008, oyn: 0.005, pah: 0.005, kal: [0.002, 0.012], dip: 0, K: tugla, ara: 0.24 }); for (const [p, q] of [[b, b + y * 0.9], [b + y * 3, b + y * 4], [b + y * 6.1, c]]) orgu(Y("Harc"), Y("Harc"), M, { ...o, h0: p, h1: q, boy: [1, 1.1], en: [3, 4], g: 0, kose: 0, oyn: 0, pah: 0, kal: [0, 0.002], dip: -0.004, K: [harc], ara: 0.04 }); } }
}
const harc3 = (t, h) => t.map((c) => c.map((v, i) => v * 0.45 + h[i] * 0.55));
/* ---------- Çokgen gövdenin yüzleri ---------- */
// n kenar, A: kenar ortasının uzaklığı, az0: ilk yüzün baktığı yön (kuzeyden saat yönüne)
export const yuzCok = (C, n, A, az0, g) => Array.from({ length: n }, (_, i) => Object.assign(duzM(C, az0 + (i / n) * 2 * PI, A, g), { az: az0 + (i / n) * 2 * PI }));
/* ---------- Ahşap kaplamalı ev yüzü: L = [[x, h, w, b]..] pencereler ---------- */
export function ahsapYuz(S, T, on, M, u0, u1, h0, h1, L, { c, cer, cam = "Cam", sira = 0.21 }) {
  const { kutu, pano, r, cep } = T, dz = on + "Duz", n = Math.max(1, Math.round((h1 - h0) / sira)), s = (h1 - h0) / n;
  pano(on + "Siva", M, D4(u0, u1, h0, h1), 0, kar(c, 0.72), undefined, L.map(([x, h, w, b]) => D4(x - w / 2, x + w / 2, h, h + b)));
  for (let i = 0; i < n; i++) { const a = h0 + i * s, bos = L.filter((q) => q[1] < a + s - 0.01 && q[1] + q[3] > a + 0.01).sort((p, q) => p[0] - q[0]); let e = u0; const X = []; for (const q of bos) { X.push([e, q[0] - q[2] / 2]); e = q[0] + q[2] / 2; } X.push([e, u1]); for (const [p, q] of X) { if (q - p < 0.03) continue; let z = p; while (z < q - 0.01) { let w = cep ? q - z : 1.6 + r() * 2.2; if (z + w > q - 0.5) w = q - z; const k = kar(c, 0.93 + r() * 0.09), v = [z / 4, a / 4, (z + w) / 4, a / 4, (z + w) / 4, (a + s) / 4, z / 4, (a + s) / 4], m = 0.003; T.Y("Siva").dort(M(z + m, a + 0.012, 0.03), M(z + w - m, a + 0.012, 0.03), M(z + w - m, a + s, 0.012), M(z + m, a + s, 0.012), v, k); T.Y("Siva").dort(M(z + m, a + 0.012, 0), M(z + w - m, a + 0.012, 0), M(z + w - m, a + 0.012, 0.03), M(z + m, a + 0.012, 0.03), v, kar(k, 0.5)); z += w; } } }
  for (const [x, h, w, b] of L) { const z = 0.1; for (const e of [-1, 1]) kutu(dz, M, x + e * (w / 2 + z / 2 - 0.02), h - 0.04, z, b + 0.08, -0.1, 0.06, cer); kutu(dz, M, x, h + b, w + 2 * z + 0.04, 0.11, -0.1, 0.075, cer); kutu(dz, M, x, h - 0.1, w + 2 * z + 0.06, 0.1, -0.1, 0.09, cer); pano(on + cam, M, D4(x - w / 2, x + w / 2, h, h + b), -0.12); const g = kar(cer, 1.05); for (const e of [-1, 1]) kutu(dz, M, x + e * (w / 2 - 0.03), h, 0.06, b, -0.12, -0.05, g); for (const y of [h, h + b / 2 - 0.03, h + b - 0.06]) kutu(dz, M, x, y, w, 0.06, -0.12, -0.045, g); kutu(dz, M, x, h, 0.035, b, -0.12, -0.06, g); }
}
/* ---------- Çalı: yaprakla örtülü tümsek ---------- */
export function cali(S, on, p, z, { R = 0.6, H = 0.8, n = 300, L, r, boy = 0.05, ic }) {
  const f = r() * 6, k = (a, t) => 1 + 0.13 * Math.sin(a * 3 + f) + 0.1 * Math.sin(a * 5 + t * 6 + f), at = (a, t, q = 1) => [p[0] + Math.sin(a) * R * k(a, t) * Math.cos(t) ** 0.7 * q, p[1] + Math.cos(a) * R * k(a, t) * Math.cos(t) ** 0.7 * q, z + H * Math.sin(t) * k(a, t) * q];
  ag(S.b(on + "Ot"), (i, j) => at(-(i / 14) * 2 * PI, (j / 5) * (PI / 2) * 0.99, 0.9), 14, 5, () => ic || kar(L[0], 0.45)); yaprakla(S, on + "Ot", (q) => { const a = q() * 2 * PI, t = Math.asin(q()) * 0.98; return [at(a, t), [Math.sin(a), Math.cos(a)]]; }, n, r, L, boy, true);
}
/* ---------- Dal bordürü: ince sap, iki yanda karşılıklı yalın yaprak ---------- */
export const dalSerit = (w, h, zemin, yap, { n = 8, boy = 0.62, kal = 0.2, cizgi = 3, dalga = 0.12, tohum = 3 } = {}) => { const [c, x] = tuval(w, h), r = rasgele(tohum); if (zemin) { x.fillStyle = zemin; x.fillRect(0, 0, w, h); } const f = (t) => h / 2 + Math.sin(t * 2 * PI * (n / 4)) * h * dalga; x.strokeStyle = yap; x.lineWidth = cizgi; x.beginPath(); for (let X = 0; X <= w; X += 4) X ? x.lineTo(X, f(X / w)) : x.moveTo(X, f(0)); x.stroke(); x.fillStyle = yap;
  for (let i = 0; i < n * 2; i++) { const t = (i + 0.5) / (n * 2), X = t * w, y = f(t), L = h * boy * (0.62 + r() * 0.18); for (const s of [-1, 1]) for (const [a, k] of [[0.95, 1], ...(i % 2 ? [] : [[0.35, 0.72]])]) { const A = s * a, C = Math.cos(A), D = Math.sin(A), l = L * k; for (const o of [-w, 0, w]) { x.beginPath(); x.moveTo(X + o, y); x.quadraticCurveTo(X + o + C * l * 0.5 - D * l * kal, y + D * l * 0.5 + C * l * kal, X + o + C * l, y + D * l); x.quadraticCurveTo(X + o + C * l * 0.5 + D * l * kal, y + D * l * 0.5 - C * l * kal, X + o, y); x.fill(); } } } return c; };
/* ---------- Geometrik şebeke: altıgenlerin çevresinde üçgen gözler ---------- */
export function sebeke(T, on, M, F, d, { x, a, tepe, w, p = 0.2, bar = 0.028, c, kal = 0.05, arkaR, arka = "Kara", dolgu = "Duz" }) {
  const { pano, yanlar, cep } = T, D = [], s = p * 0.866, m0 = [x, a + (tepe - a) * 0.4], K0 = F.map(([u, h]) => { const l = Math.hypot(u - m0[0], h - m0[1]); return [m0[0] + (u - m0[0]) * (1 - 0.05 / l), m0[1] + (h - m0[1]) * (1 - 0.05 / l)]; }),
    alanH = (q) => Math.abs(q.reduce((t, v, i) => { const z = q[(i + 1) % q.length]; return t + v[0] * z[1] - z[0] * v[1]; }, 0)) / 2,
    // Gözü kemerin içine kırpar (kemer çokgeni dışbükeydir)
    kirp = (q) => { let R = q; for (let i = 0; i < K0.length && R.length > 2; i++) { const A = K0[i], B = K0[(i + 1) % K0.length]; if (Math.hypot(B[0] - A[0], B[1] - A[1]) < 1e-6) continue; const t = (v) => (B[0] - A[0]) * (v[1] - A[1]) - (B[1] - A[1]) * (v[0] - A[0]), yon = Math.sign(t(m0)), N = []; for (let j = 0; j < R.length; j++) { const P = R[j], Q = R[(j + 1) % R.length], tp = t(P) * yon, tq = t(Q) * yon; if (tp >= 0) N.push(P); if (tp >= 0 !== tq >= 0) { const e = tp / (tp - tq); N.push([P[0] + (Q[0] - P[0]) * e, P[1] + (Q[1] - P[1]) * e]); } } R = N; } return R; },
    ekle = (q) => { const z = kirp(q); if (z.length > 2 && alanH(z) > p * p * 0.02) D.push(z); }, k = (P, e) => { const m = P.reduce((q, v) => [q[0] + v[0] / P.length, q[1] + v[1] / P.length], [0, 0]); return P.map((v) => { const l = Math.hypot(v[0] - m[0], v[1] - m[1]); return [m[0] + (v[0] - m[0]) * (1 - e / l), m[1] + (v[1] - m[1]) * (1 - e / l)]; }); };
  for (let j = 0; j * s < tepe - a + s; j++) for (let i = -Math.ceil(w / p) - 1; i <= Math.ceil(w / p) + 1; i++) { const u = x + (i + (j % 2) / 2) * p, h = a + 0.02 + j * s, r = p / 2; const H = k(Array.from({ length: 6 }, (_, z) => [u + r * Math.cos((z * PI) / 3), h + r * Math.sin((z * PI) / 3)]), bar * 0.7); ekle(H); for (const e of [-1, 1]) { const U = k([[u - r / 2 + (e < 0 ? 0 : 0), h + e * s / 2], [u + r / 2, h + e * s / 2], [u, h + e * s]].map(([a1, b1]) => [a1, b1]), bar); if (e > 0) ekle(U); } { const U = k([[u + r, h], [u + r + r / 2, h + s / 2], [u + r / 2, h + s / 2]], bar); ekle(U); } }
  if (arka) pano(on + arka, M, F, d - kal - 0.03, arkaR); pano(on + dolgu, M, F, d, c, undefined, D); if (!cep) for (const z of D) yanlar(on + dolgu, M, kapa(z), d, d - kal, kar(c, 0.7));
}
/* ---------- Köşe sütuncesi: kasnak kasnak taş, bilezikler ---------- */
export function sutunce(S, T, on, p, z0, z1, R, K, { boy = [0.5, 0.95], bilezik = [], ton = () => 1 } = {}) {
  const { r, sec, cep } = T, n = cep ? 10 : 16; let z = z0; while (z < z1 - 0.01) { let b = boy[0] + r() * (boy[1] - boy[0]); if (z + b > z1 - boy[0] * 0.6) b = z1 - z; const c = kar(sec(K), (0.95 + r() * 0.08) * ton(z)); S.torna(on + "Tas", p, [[R - 0.008, z], [R, z + 0.01], [R, z + b - 0.01], [R - 0.008, z + b]], n, c); z += b; }
  for (const [h, L, k = 1] of bilezik) S.torna(on + "Duz", p, L.map(([e, y]) => [R + e, h + y]), n, kar(sec(K), k));
}
/* ---------- Saçak altı mukarnas dişleri ve palmet tepelik ---------- */
export function disSira(T, on, M, u0, u1, h, { w = 0.13, b = 0.2, d0 = 0, d1 = 0.1, c }) { const { Y, cep } = T, n = Math.max(1, Math.round((u1 - u0) / (cep ? w * 1.7 : w))), q = (u1 - u0) / n, y = Y("Duz"), uv = [0, 0, 0.03, 0, 0.03, 0.04, 0, 0.04]; y.dort(M(u0, h, d0), M(u1, h, d0), M(u1, h + b, d1), M(u0, h + b, d1), uv, kar(c, 0.45));
  for (let i = 0; i < n; i++) { const x = u0 + (i + 0.5) * q, e = q * 0.4, A = [x - e, h + b * 0.42, d0 + 0.02], B = [x + e, h + b * 0.42, d0 + 0.02], C = [x, h, d0 + 0.03], z = d1 + 0.012; y.dort(M(...A), M(...B), M(x + e, h + b, z), M(x - e, h + b, z), uv, c); y.dort(M(...C), M(...B), M(...A), M(...A), uv, kar(c, 0.8)); if (cep) continue; y.dort(M(x + e, h + b * 0.42, d0 + 0.02), M(x + e, h + b * 0.42, d0 - 0.02), M(x + e, h + b, d1 - 0.05), M(x + e, h + b, z), uv, kar(c, 0.7)); y.dort(M(x - e, h + b * 0.42, d0 - 0.02), M(x - e, h + b * 0.42, d0 + 0.02), M(x - e, h + b, z), M(x - e, h + b, d1 - 0.05), uv, kar(c, 0.7)); } }
// Palmet: yarı en 1, boy 1 birim; alttan sola çıkar, tepede sivrilir, sağdan iner
const PAL = [[-1, 0], [-0.98, 0.3], [-0.7, 0.42], [-0.82, 0.62], [-0.46, 0.7], [0, 1], [0.46, 0.7], [0.82, 0.62], [0.7, 0.42], [0.98, 0.3], [1, 0]];
export function tepelik(T, on, M, u0, u1, h, { w = 0.2, b = 0.26, d = 0, kal = 0.09, c, taban = 0.1 }) { const { pano, yanlar, cep } = T, n = Math.max(1, Math.round((u1 - u0) / (cep ? w * 1.6 : w))), q = (u1 - u0) / n, P = [[u0, h]], K = cep ? PAL.filter((_, i) => i % 2 === 1 || i === 0 || i === 10) : PAL; for (let i = 0; i < n; i++) for (const [x, y] of K) P.push([u0 + (i + 0.5) * q + x * q * 0.48, h + taban + y * b]); P.push([u1, h]); P.reverse(); pano(on + "Duz", M, P, d, c); pano(on + "Duz", M, P, d - kal, kar(c, 0.8)); yanlar(on + "Duz", M, kapa(P), d, d - kal, kar(c, 0.85)); if (!cep) for (let i = 0; i < n; i++) { const x = u0 + (i + 0.5) * q; pano(on + "Duz", M, PAL.map(([e, y]) => [x + e * q * 0.27, h + taban * 0.7 + y * b * 0.72]).reverse(), d + 0.018, kar(c, 1.06)); } }
/* ---------- Haritadaki bahçe duvarlarından, elle kurulan yerin içinde kalan parçaları çıkarır ---------- */
export function duvarSil(S, ic) { if (!S.v?.duvar) return; S.v = { ...S.v, duvar: S.v.duvar.flatMap(([c, H, d, ...e]) => { const L = []; let k = null; for (let i = 2; i + 1 < d.length; i += 2) { const a = [d[i - 2], d[i - 1]], b = [d[i], d[i + 1]], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2)); for (let j = 0; j < n; j++) { const p = [0, 1].map((m) => a[m] + ((b[m] - a[m]) * j) / n), q = [0, 1].map((m) => a[m] + ((b[m] - a[m]) * (j + 1)) / n); if (ic((p[0] + q[0]) / 2, (p[1] + q[1]) / 2)) { k = null; continue; } if (!k) L.push((k = [...p])); if (j === n - 1) k.push(...q); else if (ic(q[0] + (q[0] - p[0]) / 2, q[1] + (q[1] - p[1]) / 2)) k.push(...q); } } return L.filter((q) => q.length > 3).map((q) => [c, H, q, ...e]); }) }; }
