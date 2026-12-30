// On üçüncü turda yükseltilen İstanbul türbelerinin ortak araçları: yıpranmış küfeki (renk ve kabartma birlikte), saydam kir ve kabuk lekeleri, basık sivri kemer, çıplak dallı küçük ağaç.
// Kaplamaların tamamı çizimdir. M(u, h, d): u cepheye bakanın sağına, h yukarı, d bakana doğru (metre).
import { doku, rasgele, tuval } from "./dokular.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { PI } from "./cimcime-ortak.js";
import { cubuk } from "./hudayi.js";
import { yaprakla } from "./sahabe-ortak.js";
import { D4 } from "./vezir-ortak.js";
import { izM } from "./bulut-b-ortak.js";

const dort = (L, n, m, f) => { for (const ox of [-n, 0, n]) for (const oy of [-m, 0, m]) for (const x of L) { x.save(); x.translate(ox, oy); f(x, x === L[0]); x.restore(); } };
/* ---------- Yıpranmış küfeki (4 m kare, döşenir) ---------- */
// tarak: yatay tarak izlerinin gücü, oyuk: iri aşınma yuvalarının yoğunluğu, kir: koyu kabuk, sari: pas rengi leke. [renk, kabartma]
export function yipranT(tohum, { tarak = 1, oyuk = 1, kir = 1, sari = 1, zemin = "#f1ede5" } = {}) {
  const n = 1024, [c, x] = tuval(n), [k, y] = tuval(n), r = rasgele(tohum); x.fillStyle = zemin; x.fillRect(0, 0, n, n); y.fillStyle = "#b4b4b4"; y.fillRect(0, 0, n, n);
  for (let i = 0; i < 150; i++) { const X = r() * n, Y = r() * n, a = 30 + r() * 120, e = 0.35 + r() * 0.5, t = r(), z = t < 0.45 ? "70,66,60" : t < 0.45 + 0.2 * sari ? "176,140,84" : "255,253,246", o = t < 0.45 ? 0.1 * kir : 0.11; dort([x], n, n, () => { x.translate(X, Y); x.scale(1, e); const g = x.createRadialGradient(0, 0, 0, 0, 0, a); g.addColorStop(0, `rgba(${z},${o})`); g.addColorStop(1, `rgba(${z},0)`); x.fillStyle = g; x.fillRect(-a, -a, 2 * a, 2 * a); }); }
  // Tarak izi: hafif eğik, kesik kesik ince çizgiler
  for (let i = 0; i < 9000; i++) { const X = r() * n, Y = r() * n, w = 6 + r() ** 2 * 60, e = (r() - 0.5) * 3, o = tarak * (0.05 + r() * 0.15); x.fillStyle = r() < 0.66 ? `rgba(64,57,48,${o})` : `rgba(255,252,242,${o * 1.3})`; y.fillStyle = r() < 0.7 ? `rgba(20,20,20,${o * 1.7})` : `rgba(255,255,255,${o * 1.3})`; const q = 0.8 + r() * 1.5; for (const z of [x, y]) for (const O of [0, -n]) { z.beginPath(); z.moveTo(X + O, Y); z.lineTo(X + O + w, Y + e); z.lineTo(X + O + w * 0.8, Y + e + q); z.lineTo(X + O, Y + q); z.fill(); } }
  // Gözenek kümeleri: taşın yumuşak damarlarında toplanan yuvalar
  for (let i = 0; i < 230 * oyuk; i++) { const X = r() * n, Y = r() * n, a = 18 + r() ** 1.5 * 100, m = 10 + r() * 34; for (let j = 0; j < m; j++) { const u = X + (r() + r() - 1) * a, v = Y + (r() + r() - 1) * a * 0.32, p = 0.7 + r() ** 5 * 3.6, o = 0.08 + r() * 0.24; for (const [z, col] of [[x, `rgba(72,63,52,${o})`], [y, `rgba(0,0,0,${Math.min(1, o * 2.6)})`]]) { z.fillStyle = col; z.beginPath(); z.ellipse((u + n) % n, (v + n) % n, p * (1 + r()), p * 0.75, 0, 0, 7); z.fill(); } } }
  for (let i = 0; i < 22000; i++) { const X = r() * n, Y = r() * n, d = r() < 0.7, s = 1 + r() * 1.8; x.fillStyle = d ? `rgba(58,52,44,${0.08 + r() * 0.2})` : "rgba(255,252,242,.22)"; y.fillStyle = d ? "rgba(0,0,0,.3)" : "rgba(255,255,255,.25)"; x.fillRect(X, Y, s, s); y.fillRect(X, Y, s, s); }
  return [c, k];
}
/* ---------- Saydam kabuk lekesi (4 m kare, döşenir): kenarı ufalanan koyu öbekler ---------- */
export function kabukT(tohum, { z = "44,42,38", n: adet = 26, guc = 1 } = {}) { const n = 1024, [c, x] = tuval(n), r = rasgele(tohum); x.clearRect(0, 0, n, n);
  for (let i = 0; i < adet; i++) { const X = r() * n, Y = r() * n, a = 40 + r() ** 1.6 * 170, e = 0.3 + r() * 0.7, m = 60 + a * 3.2; dort([x], n, n, () => { x.translate(X, Y); x.scale(1, e); const g = x.createRadialGradient(0, 0, 0, 0, 0, a); g.addColorStop(0, `rgba(${z},${0.24 * guc})`); g.addColorStop(0.6, `rgba(${z},${0.11 * guc})`); g.addColorStop(1, `rgba(${z},0)`); x.fillStyle = g; x.fillRect(-a, -a, 2 * a, 2 * a); });
    for (let j = 0; j < m; j++) { const f = r() * 2 * PI, q = Math.sqrt(r()) * a * 1.05, s = 0.8 + r() ** 4 * 5; x.fillStyle = `rgba(${z},${guc * (0.05 + r() * 0.22)})`; x.beginPath(); x.ellipse((X + Math.cos(f) * q + n) % n, (Y + Math.sin(f) * q * e + n) % n, s * 1.4, s * 0.8, 0, 0, 7); x.fill(); } } return c; }
// sik: dokunun kaç kat sıklaştırılacağı (1: 4 m kare)
export const yipranM = ([c, k], cep, o = {}, g = 6, sik = 1) => { const d = (t) => (t.repeat.set(sik, sik), t); return Mt({ map: d(doku(c, { tam: true })), roughness: 0.97, ...(cep ? {} : { bumpMap: d(doku(k, { renk: false })), bumpScale: g }), ...o }); };
// Yıpranmış küfeki ve üstüne serilen kabuk lekesi; genelM'nin ek malzemelerine katılır. ad+Tas ile ad+Kufeki aynı taştır
export const yipranik = (on, cep, Y, tohum, { tas = {}, leke = {}, g = 6, sik = 1 } = {}) => { const m = yipranM(yipranT(tohum, tas).map(Y), cep, {}, g, sik); return { [on + "Tas"]: m, [on + "Kufeki"]: m, [on + "Kabuk"]: izM(Y(kabukT(tohum + 1, leke))) }; };
// Yüze serilen leke: pencere ve kapı boşlukları dışarıda bırakılarak dikdörtgenler hâlinde
export const lekeSer = (T, ad, M, a, b, h0, h1, d, { s = 4, u0 = 0, k = [1, 1, 1], bos = [] } = {}) => { const X = [...new Set([a, b, ...bos.flatMap((z) => [z[0], z[1]])])].filter((v) => v >= a && v <= b).sort((p, q) => p - q); for (let i = 1; i < X.length; i++) { const m = (X[i] + X[i - 1]) / 2, B = bos.filter((z) => z[0] < m && z[1] > m).sort((p, q) => p[2] - q[2]); let h = h0; for (const z of [...B, [0, 0, h1, h1]]) { if (z[2] > h + 0.02) T.pano(ad, M, D4(X[i - 1], X[i], h, Math.min(h1, z[2])), d, k, (u, v) => [(u + u0) / s, v / s]); h = Math.max(h, z[3]); } } };
/* ---------- Basık sivri kemer: omuzlar dolgun, tepe belirgin uçlu ---------- */
export const basF = (W, H, uc = 0.5) => (s) => { const q = Math.min(1, Math.abs(s) / W); return H * (uc * (1 - q) + (1 - uc) * Math.sqrt(1 - q * q)); };
export const basN = (W, H, y, x = 0, n = 24, uc = 0.5) => { const f = basF(W, H, uc); return Array.from({ length: n + 1 }, (_, i) => { const t = -1 + (2 * i) / n, s = Math.sin((t * PI) / 2) * W; return [x + s, y + f(s)]; }); };
/* ---------- Küçük bahçe ağacı: çok gövdeli, ince dallı; istenirse seyrek yapraklı ---------- */
export function dalAgac(S, ad, yap, p, z, { H = 3.5, g = 0.05, h0 = 0.35, kol = 4, kat = 3, ac = 0.6, yay = 0, r, c = [0.2, 0.17, 0.14], n = 0, L, boy = 0.05 }) { const U = [], cep = !!S.cep, R = [Math.cos(r() * 6), Math.sin(r() * 6)];
  const dal = (a, y, l, q, k) => { let b = a, w = y; const m = k > 1 ? 3 : 2; for (let i = 0; i < m; i++) { const e = [b[0] + (w[0] * l) / m, b[1] + (w[1] * l) / m, b[2] + (w[2] * l) / m]; cubuk(S, ad, b, e, q * (1 - i * 0.16), c, k > 1 ? 6 : 3); b = e; w = [w[0] + (r() - 0.5) * 0.4, w[1] + (r() - 0.5) * 0.4, w[2] + 0.12 - yay * 0.3 + (r() - 0.5) * 0.25]; const d = Math.hypot(...w); w = w.map((v) => v / d); if (k < 2) U.push([b, w]); }
    if (k <= 0) return; const N = cep ? 2 : k === kat ? kol : 3, f0 = r() * 6; for (let i = 0; i < N; i++) { const f = f0 + (i / N) * 2 * PI + r() * 0.6, s = ac * (0.75 + r() * 0.5); dal(b, [w[0] * (1 - s * 0.5) + Math.cos(f) * s, w[1] * (1 - s * 0.5) + Math.sin(f) * s, w[2] * (1 - s * 0.45)].map((v, _, A) => v / Math.hypot(...A)), l * (0.62 + r() * 0.2), q * 0.55, k - 1); } };
  dal([p[0], p[1], z - 0.05], [R[0] * 0.05, R[1] * 0.05, 1], H * h0, g, kat); if (n) yaprakla(S, yap, () => { const [b, w] = U[(r() * U.length) | 0], t = r() * 0.35; return [[b[0] - w[0] * t + (r() - 0.5) * 0.1, b[1] - w[1] * t + (r() - 0.5) * 0.1, b[2] - w[2] * t - r() * 0.06], [Math.cos(r() * 6), Math.sin(r() * 6)]]; }, n, r, L, boy, true); }
