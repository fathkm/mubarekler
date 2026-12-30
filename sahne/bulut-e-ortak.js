// Nalıncı Mimi Dede, Hüseyin Sâdık, Has Yunus Bey, Pertevniyal Valide Sultan ve Abdüsselâm Çelebi modellerinin ortak araçları.
// M(u, h, d): u dışarıdan bakana göre sağa, h yukarı, d bakana doğru (metre)
import { doku, rasgele, tuval } from "./dokular.js";
import { isle } from "./foto.js";
import { eskit } from "./bursa-ortak.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { cubuk } from "./hudayi.js";
import { kar, PI, levhaM } from "./cimcime-ortak.js";
import { orgu, soMalzeme } from "./surici-orgu.js";
import { D4, dalSerit } from "./vezir-ortak.js";

export const D = PI / 180;
/* ---------- Örgü: sıra kotları elle verilir, taşlar o sıralara dizilir ---------- */
// ek.ad: taşın malzeme adı ("Tas"); H: kot listesi
export const siraOr = (T, K, harc, M, u0, u1, H, delik = [], ek = {}) => {
  const L = [...new Set([...H, ...delik.flatMap((d) => [d.h0, ...(d.y === undefined ? [d.h1] : [])])])].filter((h) => h >= H[0] && h <= H.at(-1)).sort((a, b) => a - b), { ad = "Tas", ...e } = ek;
  for (let i = 1; i < L.length; i++) { const kemerli = delik.some((d) => d.y !== undefined && d.h0 < L[i] && d.h1 > L[i - 1] && d.y < L[i]); orgu(T.Y(ad), T.Y("Harc"), M, { u0, u1, h0: L[i - 1], h1: L[i], boy: kemerli ? [0.09, 0.12] : [2, 2.1], en: T.cep ? [0.6, 1.2] : [0.42, 1.0], g: 0.0016, kose: 0.007, oyn: 0.002, pah: 0.004, kal: [-0.002, 0.005], dip: -0.006, K, harc, ara: 0.05, delik, r: T.r, ince: !T.cep, ...e }); }
};
export const sirala = (h0, h1, L, r) => { const H = [h0]; while (H.at(-1) < h1 - 0.02) { let q = H.at(-1) + L[0] + r() * (L[1] - L[0]); if (q > h1 - L[0] * 0.6) q = h1; H.push(q); } return H; };
/* ---------- Topuzlu (lokmalı) demir parmaklık; ust(u): kemerli tepede çubuğun bittiği kot ---------- */
export function topuzlu(S, ad, M, x0, x1, y0, y1, d, c, { a = 0.17, b = a, q = 0.011, k = 0.026, ust = null, kenar = 0 } = {}) {
  const nx = Math.max(2, Math.round((x1 - x0) / a)), ny = Math.max(2, Math.round((y1 - y0) / b)), X = (i) => x0 + ((x1 - x0) * i) / nx, Z = (j) => y0 + ((y1 - y0) * j) / ny, tp = ust || (() => y1), Y = S.b(ad), cep = !!S.cep;
  for (let i = 0; i <= nx; i++) { const u = Math.min(x1 - 0.004, Math.max(x0 + 0.004, X(i))); if (tp(u) > y0 + 0.05) cubuk(S, ad, M(u, y0, d), M(u, Math.min(y1, tp(u)), d), i === 0 || i === nx ? q + kenar : q, c, 5); }
  for (let j = 0; j <= ny; j++) { const h = Z(j); let s = x0, e = x1; if (ust) { while (s < e && tp(s) < h) s += 0.01; while (e > s && tp(e) < h) e -= 0.01; } if (e - s > 0.05) cubuk(S, ad, M(s, h, d), M(e, h, d), j === 0 ? q + kenar : q, c, 5); }
  if (cep) return;
  // Topuz: sekiz yüzlü küçük küre
  for (let i = 1; i < nx; i++) for (let j = 1; j < ny; j++) { const u = X(i), h = Z(j); if (tp(u) < h + k) continue; const n = 6, hal = [[-1, 0.35], [-0.45, 1], [0.45, 1], [1, 0.35]].map(([y, w]) => Array.from({ length: n }, (_, z) => { const t = (z / n) * 2 * PI; return M(u + Math.cos(t) * w * k, h + y * k, d + Math.sin(t) * w * k); })); for (let y = 1; y < 4; y++) for (let z = 0; z < n; z++) { const f = (z + 1) % n; Y.dort(hal[y - 1][f], hal[y - 1][z], hal[y][z], hal[y][f], [0, 0, 0.02, 0, 0.02, 0.02, 0, 0.02], kar(c, 0.8 + y * 0.12)); } }
}
/* ---------- Kaplamalar ---------- */
// Küfeki taşı: ince gözenek, yatay aşınma çizgileri, belirsiz lekeler
export const kufekiT = (th = 1840, { cizgi = 3200, nokta = 26000, leke = 120 } = {}) => { const n = 1024, [c, x] = tuval(n), r = rasgele(th); x.fillStyle = "#f6f4ef"; x.fillRect(0, 0, n, n); const lek = (X, Y, a, b, k) => { for (const ox of [-n, 0, n]) for (const oy of [-n, 0, n]) { if (X + ox + a < 0 || X + ox - a > n || Y + oy + b < 0 || Y + oy - b > n) continue; x.save(); x.translate(X + ox, Y + oy); x.scale(1, b / a); const g = x.createRadialGradient(0, 0, 0, 0, 0, a); g.addColorStop(0, `rgba(${k})`); g.addColorStop(1, `rgba(${k.replace(/,[^,]*$/, ",0")})`); x.fillStyle = g; x.beginPath(); x.arc(0, 0, a, 0, 7); x.fill(); x.restore(); } };
  for (let i = 0; i < leke; i++) lek(r() * n, r() * n, 30 + r() * 90, 14 + r() * 40, r() < 0.55 ? "88,84,78,.13" : "255,252,244,.15");
  for (let i = 0; i < cizgi; i++) { const X = r() * n, Y = r() * n, w = 5 + r() ** 3 * 70; x.strokeStyle = `rgba(62,58,54,${0.06 + r() * 0.22})`; x.lineWidth = 0.6 + r() * 1.6; x.beginPath(); x.moveTo(X, Y); x.quadraticCurveTo(X + w / 2, Y + (r() - 0.5) * 5, X + w, Y + (r() - 0.5) * 4); x.stroke(); }
  for (let i = 0; i < nokta; i++) { const q = 0.5 + r() ** 7 * 2.4; x.fillStyle = r() < 0.68 ? `rgba(58,52,46,${0.08 + r() * 0.26})` : "rgba(255,253,246,.28)"; x.beginPath(); x.ellipse(r() * n, r() * n, q * 1.4, q * 0.8, 0, 0, 7); x.fill(); } return c; };
// Mermer: gri-mavi, eğik yumuşak damarlar
export const mermerT = (th = 1826, { damar = 90, kuv = 0.13 } = {}) => { const n = 1024, [c, x] = tuval(n), r = rasgele(th); x.fillStyle = "#f5f3ee"; x.fillRect(0, 0, n, n); for (let i = 0; i < damar; i++) { const X = r() * n, Y = r() * n, L = 180 + r() * 460, a = -1.05 + (r() - 0.5) * 0.5, w = 3 + r() ** 2 * 34, k = r() < 0.72 ? "112,113,117" : "255,255,255"; for (const ox of [-n, 0, n]) for (const oy of [-n, 0, n]) { x.save(); x.translate(X + ox, Y + oy); x.rotate(a); const g = x.createLinearGradient(0, -w, 0, w); g.addColorStop(0, `rgba(${k},0)`); g.addColorStop(0.5, `rgba(${k},${kuv})`); g.addColorStop(1, `rgba(${k},0)`); x.fillStyle = g; x.beginPath(); x.ellipse(0, 0, L / 2, w, 0, 0, 7); x.fill(); x.restore(); } } eskit(c, x, th + 1, 0.1); return c; };
// Yüzey izleri (saydam): silmeden inen kara akıntılar; nem > 0 ise zeminden çıkan rutubet
export const izT = (nem, th, { n = 420, kuv = 1 } = {}) => { const w = 2048, h = 512, [c, x] = tuval(w, h), r = rasgele(th); x.clearRect(0, 0, w, h);
  for (let i = 0; i < n; i++) { const X = r() * w, k = 0.5 + 0.5 * Math.sin(X * 0.011 + th) * Math.sin(X * 0.0037 + 2), L = h * (0.06 + r() ** 2.2 * 0.8) * (0.35 + k * 0.65), q = 2 + r() ** 2 * 17, g = x.createLinearGradient(0, 0, 0, L), o = (0.05 + r() * 0.15) * (0.3 + k) * kuv; g.addColorStop(0, `rgba(38,34,30,${o * 1.5})`); g.addColorStop(0.4, `rgba(46,41,36,${o})`); g.addColorStop(1, "rgba(60,54,46,0)"); x.fillStyle = g; for (const O of [-w, 0]) { x.beginPath(); x.moveTo(X + O, 0); x.lineTo(X + O + q, 0); x.quadraticCurveTo(X + O + q * 0.9, L * 0.7, X + O + q * 0.5, L); x.quadraticCurveTo(X + O + q * 0.1, L * 0.7, X + O, 0); x.fill(); } }
  for (let i = 0; i < 620 * nem; i++) { const X = r() * w, Y = h - r() ** 1.7 * h * 0.75, q = 14 + r() * 70, o = 0.03 + r() * 0.07; for (const O of [-w, 0, w]) { const g = x.createRadialGradient(X + O, Y, 0, X + O, Y, q); g.addColorStop(0, `rgba(40,37,33,${o})`); g.addColorStop(1, "rgba(40,37,33,0)"); x.fillStyle = g; x.fillRect(X + O - q, Y - q, 2 * q, 2 * q); } } return c; };
// Çakıl mozaik kaldırım (2 m)
export const cakilT = (zemin = "#8f8b84", L = ["#e9e5dc", "#dcd8cf", "#f2efe8", "#cfcac0"], th = 77) => { const n = 1024, [c, x] = tuval(n), r = rasgele(th), a = 30; x.fillStyle = zemin; x.fillRect(0, 0, n, n); for (let j = 0; j < 40; j++) for (let i = 0; i < 34; i++) { const X = (i + (j % 2) / 2 + (r() - 0.5) * 0.35) * a + 2, Y = (j + (r() - 0.5) * 0.3) * (n / 40), p = 11 + r() * 4, q = 9 + r() * 3.4, t = (r() - 0.5) * 1.6, k = L[(r() * L.length) | 0]; for (const ox of [-n, 0, n]) for (const oy of [-n, 0, n]) { if (X + ox < -20 || X + ox > n + 20 || Y + oy < -20 || Y + oy > n + 20) continue; x.fillStyle = "rgba(50,46,40,.45)"; x.beginPath(); x.ellipse(X + ox + 1, Y + oy + 2, p + 1, q + 1, t, 0, 7); x.fill(); x.fillStyle = k; x.beginPath(); x.ellipse(X + ox, Y + oy, p, q, t, 0, 7); x.fill(); x.fillStyle = "rgba(255,255,255,.35)"; x.beginPath(); x.ellipse(X + ox - 2, Y + oy - 3, p * 0.5, q * 0.4, t, 0, 7); x.fill(); } } eskit(c, x, th + 1, 0.12); return c; };
// Asfalt (4 m)
export const asfaltT = (th = 78) => { const n = 1024, [c, x] = tuval(n), r = rasgele(th); x.fillStyle = "#8a8a8b"; x.fillRect(0, 0, n, n); eskit(c, x, th + 1, 0.3); for (let i = 0; i < 42000; i++) { x.fillStyle = r() < 0.55 ? `rgba(34,34,36,${0.15 + r() * 0.35})` : `rgba(214,212,206,${0.1 + r() * 0.35})`; const q = 0.6 + r() * 1.7; x.fillRect(r() * n, r() * n, q, q); } return c; };
// Dikdörtgen kilit parke: L renkler, w0×h0 taş (piksel; 4 m = 1024)
export const parkeT = (L, derz, th, [a, b] = [51.2, 25.6]) => { const n = 1024, [c, x] = tuval(n), r = rasgele(th); x.fillStyle = derz; x.fillRect(0, 0, n, n); for (let j = 0; j * b < n - 1; j++) for (let i = 0; i * a < n - 1; i++) { const X = i * a + ((j % 2) * a) / 2, k = L[(r() * L.length) | 0]; for (const o of [0, -n]) { x.fillStyle = k; x.fillRect(X + o + 1.2, j * b + 1.2, a - 2.4, b - 2.4); x.fillStyle = `rgba(${r() < 0.5 ? "0,0,0" : "255,250,240"},${r() * 0.1})`; x.fillRect(X + o + 1.2, j * b + 1.2, a - 2.4, b - 2.4); } } for (let i = 0; i < 9000; i++) { x.fillStyle = r() < 0.6 ? "rgba(36,34,30,.14)" : "rgba(255,250,240,.12)"; x.fillRect(r() * n, r() * n, 1 + r() * 2.5, 1 + r() * 2.5); } eskit(c, x, th + 1, 0.2); return c; };
// Yaldızlı kitabenin yerine: iki sıra yalın dal (yazı değil)
export const dalLevhaT = (zemin, altin, { satir = 2, w = 1536, h = 256, n = 14, th = 5 } = {}) => { const [c, x] = tuval(w, h), k = 12, sh = (h - 2 * k) / satir; x.fillStyle = zemin; x.fillRect(0, 0, w, h); for (let i = 0; i < satir; i++) x.drawImage(dalSerit(w - 2 * k, sh | 0, null, altin, { n, boy: 0.44, kal: 0.22, cizgi: 4, dalga: 0.1, tohum: th + i }), k, k + i * sh); x.strokeStyle = altin; x.lineWidth = 6; x.strokeRect(5, 5, w - 10, h - 10); for (let i = 1; i < satir; i++) { x.beginPath(); x.moveTo(8, k + i * sh); x.lineTo(w - 8, k + i * sh); x.lineWidth = 3; x.stroke(); } return c; };
export const saydam = (c) => Mt({ map: doku(c, { tam: true }), transparent: true, depthWrite: false, roughness: 1, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
export const yerM = (c, ad = "puruzlu", o = {}) => isle(Mt({ map: doku(c, { tam: true }), roughness: 0.96 }), ad, { uv: [4, 4], guc: 0.3, kabart: 0.5, doy: 0.04, dik: false, ...o });
// Ortak takım: küfeki, mermer, izler, sokak; ek(Y) ile türbeye özgü olanlar eklenir
export const eMalzeme = (on, cep, th, ek = () => ({})) => soMalzeme(on, cep, th, (Y) => { const kf = doku(Y(kufekiT(th)), { tam: true }), t = (g) => isle(Mt({ map: kf, roughness: 0.94 }), "puruzlu", { uv: [4, 4], guc: g, kabart: 0.9, doy: 0.04 }); return {
  [on + "Tas"]: t(0.42), [on + "Duz"]: t(0.3), [on + "Mermer"]: isle(Mt({ map: doku(Y(mermerT(th + 1)), { tam: true }), roughness: 0.6 }), "mermer", { uv: [4, 4], guc: 0.25, kabart: 0.3, doy: 0.05 }), [on + "Iz"]: saydam(izT(0, th + 2)), [on + "Nem"]: saydam(izT(1, th + 3, { n: 60 })),
  [on + "Asfalt"]: yerM(Y(asfaltT(th + 4))), ...ek(Y)
}; });
export { levhaM };
/* ---------- Yer döşemesi: a, b dikdörtgeni; uv metre ---------- */
export const doseme = (Y, W, a0, a1, b0, b1, h, uv = 4, c = [1, 1, 1], m = 1) => { const f = typeof h === "function" ? h : () => h; for (let i = 0; i < m; i++) { const p = b0 + ((b1 - b0) * i) / m, q = b0 + ((b1 - b0) * (i + 1)) / m; Y.dort(...[[a0, p], [a0, q], [a1, q], [a1, p]].map(([a, b]) => W(a, b, f(a, b))), [a0 / uv, p / uv, a0 / uv, q / uv, a1 / uv, q / uv, a1 / uv, p / uv], c); } };
// Yüze akıntı ya da nem izi serer; w: dokunun yatayda kapladığı metre
export const izSer = (T, ad, M, u0, u1, h0, h1, { d = 0.009, w = 5.3, kay = 0, k = 1 } = {}) => T.pano(ad, M, D4(u0, u1, h0, h1), d, [k, k, k], (u, h) => [(kay + u) / w, (h - h0) / (h1 - h0)]);
/* ---------- Biçim yardımcıları ---------- */
// silmeCok dışa doğru büyüsün diye çokgeni saat yönünün tersine çevirir
export const ters = (p) => (p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0) < 0 ? p.slice().reverse() : p);
// Yüksekliği yarı eninden az olan basık sivri kemer: f(u) iç yüz kotu, N noktaları
export const basikF = (w, H, y = 0, x = 0, k = 0.42) => (u) => { const t = Math.min(1, Math.abs(u - x) / w); return y + H * (k * (1 - t) + (1 - k) * Math.sqrt(1 - t * t)); };
export const basikN = (w, H, y = 0, n = 24, x = 0, k = 0.42) => { const f = basikF(w, H, y, x, k); return Array.from({ length: n + 1 }, (_, i) => { const u = x - w * Math.cos((i / n) * PI); return [u, f(u)]; }); };
// Kemerli açıklığın çevresi: düz yüz, açıklık yolu ve sıraların derzleri; f: kemer kotu, w yarı en, y üzengi
// ad: "<önek>Tas" gibi tam malzeme adı
export function kemerYuz(T, ad, M, u0, u1, h0, h1, yol, { f, x, w, H = [], c, derz, d = 0.001, dik = [] }) {
  T.pano(ad, M, D4(u0, u1, h0, h1), d, c, undefined, [yol]); const q = (a, b, p, e) => T.pano(ad.replace(/[A-Z].*/, "Harc"), M, D4(a, b, p, e), d + 0.0015, derz);
  for (const h of H) { if (h <= h0 + 0.02 || h >= h1 - 0.02) continue; let s = 0; if (f(x) > h) { let a = 0, b = w; for (let i = 0; i < 16; i++) { const m = (a + b) / 2; f(x + m) > h ? (a = m) : (b = m); } s = a; } if (s > 0) { if (x - s - u0 > 0.02) q(u0, x - s, h - 0.002, h + 0.002); if (u1 - x - s > 0.02) q(x + s, u1, h - 0.002, h + 0.002); } else q(u0, u1, h - 0.002, h + 0.002); }
  for (const [u, a, b] of dik) q(u - 0.002, u + 0.002, a, b);
}
// Yatay aşınma: taşın katman yönünde uzanan koyu yarık ve kabuk kalkmaları (saydam, 2 m döner)
export const asinmaT = (th, { n = 260, kuv = 1 } = {}) => { const N = 1024, [c, x] = tuval(N), r = rasgele(th); x.clearRect(0, 0, N, N);
  for (let i = 0; i < n; i++) { const X = r() * N, Y = r() * N, L = 20 + r() ** 2.4 * 330, k = 0.4 + 0.6 * Math.max(0, Math.sin(X * 0.0123 + th) * Math.sin(Y * 0.0123 + 1.3)), o = (0.1 + r() * 0.34) * k * kuv, w = 1 + r() ** 3 * 5; for (const ox of [-N, 0, N]) for (const oy of [-N, 0, N]) { if (X + ox + L < 0 || X + ox > N || Y + oy < -20 || Y + oy > N + 20) continue; const q = rasgele(i + 9); x.beginPath(); x.moveTo(X + ox, Y + oy); const m = Math.max(3, (L / 14) | 0), U = []; for (let j = 1; j <= m; j++) { const t = j / m; U.push([X + ox + L * t, Y + oy + (q() - 0.5) * 5, w * Math.sin(t * PI) * (0.4 + q())]); } for (const [a, b] of U) x.lineTo(a, b); for (const [a, b, h] of U.reverse()) x.lineTo(a, b + h); x.fillStyle = `rgba(52,46,38,${o})`; x.fill(); x.fillStyle = `rgba(255,250,236,${o * 0.5})`; x.fillRect(X + ox + L * 0.1, Y + oy + w * 1.4 + 2, L * 0.7, 1.4); } }
  return c; };
/* ---------- Çapraz ahşap kafes: baklava örgülü yassı çubuklar ---------- */
export function kafes(Y, M, x0, x1, h0, h1, d, c, { a = 0.165, e = 0.022, k = 0.014 } = {}) {
  const w = x1 - x0, H = h1 - h0, uv = [0, 0, 0.3, 0, 0.3, 0.02, 0, 0.02], q = e * 0.354;
  for (const s of [1, -1]) for (let t = -H + a / 2; t < w; t += a) { let u0 = t, z0 = 0, u1 = t + H, z1 = H; if (u0 < 0) { z0 -= u0; u0 = 0; } if (u1 > w) { z1 -= u1 - w; u1 = w; } if (u1 - u0 < 0.02) continue; const X = (u) => (s > 0 ? x0 + u : x1 - u), z = d + (s > 0 ? k : 0), P = (u, h, o, y) => M(X(u) - s * o * q, h0 + h + o * q, y), dt = (A, m) => Y.dort(...(s > 0 ? A : [A[1], A[0], A[3], A[2]]), uv, kar(c, m)); dt([P(u0, z0, -1, z + k), P(u1, z1, -1, z + k), P(u1, z1, 1, z + k), P(u0, z0, 1, z + k)], s > 0 ? 1.05 : 0.9); dt([P(u0, z0, 1, z + k), P(u1, z1, 1, z + k), P(u1, z1, 1, z), P(u0, z0, 1, z)], 1.15); dt([P(u0, z0, -1, z), P(u1, z1, -1, z), P(u1, z1, -1, z + k), P(u0, z0, -1, z + k)], 0.55); }
}
// Duvar feneri: altı köşeli cam gövde, külah, kol; p: dünya noktası (gövdenin altı), n: duvardan dışarı birim yön
export function fener(S, dem, cam, p, n, c, { b = 1, kol = 0.2, asili = 0 } = {}) {
  const C = [p[0], p[1]], z = p[2], T = (ad, L, m = 1) => S.torna(ad, C, L.map(([a, h]) => [a * b, z + h * b]), 6, kar(c, m)); S.torna(cam, C, [[0.045, 0.02], [0.08, 0.2]].map(([a, h]) => [a * b, z + h * b]), 6, [1, 0.95, 0.82]); T(dem, [[0.004, -0.05], [0.02, -0.03], [0.05, 0], [0.055, 0.02], [0.04, 0.025]]); T(dem, [[0.09, 0.19], [0.105, 0.2], [0.1, 0.215], [0.05, 0.28], [0.025, 0.3], [0.03, 0.32], [0.004, 0.36]]);
  for (let i = 0; i < 6; i++) { const f = ((i + 0.5) / 6) * 2 * PI, q = (r, h) => [C[0] + Math.cos(f) * r * b, C[1] + Math.sin(f) * r * b, z + h * b]; cubuk(S, dem, q(0.047, 0.01), q(0.084, 0.2), 0.006 * b, c, 4); }
  if (asili) { cubuk(S, dem, [...C, z + 0.34 * b], [...C, z + asili], 0.009, c, 5); return; } const u = (r, h) => [C[0] - n[0] * r, C[1] - n[1] * r, z + h * b]; cubuk(S, dem, u(0, -0.04), u(kol * 0.55, -0.1), 0.014 * b, c, 5); cubuk(S, dem, u(kol * 0.55, -0.1), u(kol, 0.02), 0.014 * b, c, 5); cubuk(S, dem, u(kol * 0.98, -0.12), u(kol * 0.98, 0.12), 0.032 * b, c, 6);
}
// Fayans kaplama: L renkler, derz; 4×4 karo tek dokuda
export const karoT = (L, derz, th, { lek = 1, n = 1024, a = 4, b = 4, k = 5 } = {}) => { const [c, x] = tuval(n), r = rasgele(th), w = n / a, h = n / b; x.fillStyle = derz; x.fillRect(0, 0, n, n); for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) { x.save(); x.beginPath(); x.rect(i * w + k / 2, j * h + k / 2, w - k, h - k); x.clip(); x.fillStyle = L[(r() * L.length) | 0]; x.fillRect(i * w, j * h, w, h); for (let z = 0; z < 70 * lek; z++) { const X = (i + r()) * w, Y = (j + r()) * h, q = 12 + r() * 46, g = x.createRadialGradient(X, Y, 0, X, Y, q); const o = 0.05 + r() * 0.13; g.addColorStop(0, r() < 0.55 ? `rgba(16,44,24,${o})` : `rgba(178,214,160,${o * 0.9})`); g.addColorStop(1, "rgba(60,90,60,0)"); x.fillStyle = g; x.fillRect(X - q, Y - q, 2 * q, 2 * q); } x.strokeStyle = "rgba(255,255,255,.16)"; x.lineWidth = 3; x.strokeRect(i * w + k / 2 + 1, j * h + k / 2 + 1, w - k - 2, h - k - 2); x.restore(); } return c; };
