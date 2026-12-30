// Kılıç Ali Paşa haziresindeki üç kabartmalı lahit ve kapının yanındaki sarı gül. Dayanak: Commons'taki serbest hazire fotoğrafı (Ahmet Yurtbakan, 2025); taşlardaki yazılar okunamadığı için yerleri boş kuşak bırakıldı.
import { tuval, rasgele } from "./dokular.js";
import { eskit } from "./bursa-ortak.js";
import { ag, duzM, ot } from "./uc-kumbetler-orgu.js";
import { PI, kar } from "./cimcime-ortak.js";
import { cubuk } from "./hudayi.js";
import { renk } from "./yapi.js";

const D4 = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]];
// Kabartma kaplaması (1024 kare): sol üçte bir dal panosu; sağda üstte ve altta iki rozet; ortada boş kuşaklı yazı yüzü
export const kabartma = () => { const [c, x] = tuval(1024), r = rasgele(1571); x.fillStyle = "#a9a59c"; x.fillRect(0, 0, 1024, 1024); eskit(c, x, 1572, 0.35);
  for (let i = 0; i < 5200; i++) { x.fillStyle = r() < 0.6 ? `rgba(50,48,42,${0.08 + r() * 0.2})` : `rgba(226,222,210,${0.1 + r() * 0.2})`; x.beginPath(); x.ellipse(r() * 1024, r() * 1024, 0.8 + r() * 3.4, 0.8 + r() * 2, 0, 0, 7); x.fill(); }
  // Her biçim üç kez: gölge, ışık, yüz
  const kab = (f) => { for (const [dx, dy, k] of [[4, 5, "rgba(38,36,31,.8)"], [-2.5, -3, "rgba(232,228,216,.95)"], [0, 0, "#b5b1a7"]]) { x.save(); x.translate(dx, dy); x.fillStyle = x.strokeStyle = k; f(); x.restore(); } };
  const yap = (X, Y, a, L, w) => { x.save(); x.translate(X, Y); x.rotate(a); x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(L * 0.25, -w, L * 0.8, -w * 0.9, L, w * 0.15); x.bezierCurveTo(L * 0.7, w * 0.35, L * 0.3, w * 0.6, 0, 0); x.fill(); x.restore(); };
  const cicek = (X, Y, R, n = 8) => { for (let i = 0; i < n; i++) { const a = (i / n) * 2 * PI; x.beginPath(); x.ellipse(X + Math.cos(a) * R * 0.6, Y + Math.sin(a) * R * 0.6, R * 0.42, R * 0.22, a, 0, 7); x.fill(); } };
  const cerceve = (a, b, w, h) => kab(() => { x.lineWidth = 9; x.strokeRect(a, b, w, h); });
  // Dal panosu
  { x.save(); cerceve(24, 24, 290, 976); const sap = (t) => [169 + Math.sin(t * PI * 4.5) * 46, 930 - t * 850]; kab(() => { x.lineWidth = 13; x.lineCap = "round"; x.beginPath(); for (let i = 0; i <= 90; i++) x.lineTo(...sap(i / 90)); x.stroke(); });
    for (let i = 0; i < 9; i++) { const t = 0.1 + i * 0.1, [X, Y] = sap(t), s = i % 2 ? 1 : -1; kab(() => { x.lineWidth = 9; x.beginPath(); for (let j = 0; j <= 40; j++) { const q = j / 40, a = -PI / 2 + s * (0.2 + q * 6.2), R = 50 * (1 - q * 0.78); x.lineTo(X + s * 52 * Math.min(1, q * 2.2) + Math.cos(a) * R * Math.min(1, q * 3), Y - 34 * Math.min(1, q * 2) + Math.sin(a) * R * Math.min(1, q * 3)); } x.stroke(); }); for (let j = 0; j < 5; j++) { const a = -PI / 2 + s * (-0.6 + j * 0.62); kab(() => yap(X + s * (30 + j * 8), Y - 28 + j * 10 - 14, a, 44 - j * 3, 13)); } if (i % 3 !== 2) { kab(() => cicek(X + s * 56, Y - 36, 24)); kab(() => { x.beginPath(); x.arc(X + s * 56, Y - 36, 7, 0, 7); x.fill(); }); } }
    for (const s of [-1, 1]) for (const [a, L] of [[-0.35, 88], [0.45, 74], [1.1, 58]]) kab(() => { x.save(); x.translate(169, 936); x.scale(s, 1); yap(0, 0, a, L, 17); x.restore(); }); x.restore(); }
  // Yazı yüzü: okunamadı, yalnız yatay kuşaklar
  { cerceve(364, 24, 270, 976); x.lineWidth = 3; for (let i = 1; i < 11; i++) { x.fillStyle = "rgba(52,48,42,.42)"; x.fillRect(376, 42 + i * 86, 246, 3); x.fillStyle = "rgba(226,222,210,.4)"; x.fillRect(376, 46 + i * 86, 246, 2); } }
  // Rozetler: ışınlı güneş ve oval taçyapraklı
  { cerceve(684, 24, 316, 460); const X = 842, Y = 254; for (const R of [128, 92, 34]) kab(() => { x.lineWidth = 8; x.beginPath(); x.arc(X, Y, R, 0, 7); x.stroke(); }); for (let i = 0; i < 32; i++) { const a = (i / 32) * 2 * PI; kab(() => { x.lineWidth = 6; x.beginPath(); x.moveTo(X + Math.cos(a) * 98, Y + Math.sin(a) * 98); x.lineTo(X + Math.cos(a) * 122, Y + Math.sin(a) * 122); x.stroke(); }); } kab(() => cicek(X, Y, 78, 12)); }
  { cerceve(684, 540, 316, 460); const X = 842, Y = 770; kab(() => { x.lineWidth = 10; x.beginPath(); x.ellipse(X, Y, 138, 118, 0, 0, 7); x.stroke(); }); for (let i = 0; i < 16; i++) { const a = ((i + 0.5) / 16) * 2 * PI; kab(() => { x.beginPath(); x.ellipse(X + Math.cos(a) * 76, Y + Math.sin(a) * 64, 40, 10, a, 0, 7); x.fill(); }); } kab(() => { x.beginPath(); x.arc(X, Y, 25, 0, 7); x.fill(); }); for (const p of [-1, 1]) for (const q of [-1, 1]) kab(() => yap(X + p * 148, Y + q * 205, Math.atan2(-q, -p), 62, 20)); }
  return c; };
const UV = { dal: [0.02, 0.31, 0.02, 0.98], bos: [0.35, 0.62, 0.02, 0.98], gunes: [0.664, 0.98, 0.526, 0.978], oval: [0.664, 0.98, 0.022, 0.474] };

export function mezarlar(S, o, { T, P, W, r }) {
  const { pano, yanlar } = T, cep = !!S.cep, u = o.on, v = [-u[1], u[0]], g = o.g, az = Math.atan2(u[0], u[1]), C = ["#a39f96", "#8f8c84", "#8a867d"].map((k) => renk(k)), OT = ["#5f7a34", "#7c8f45", "#4c6628", "#88773f"].map((k) => renk(k));
  const yuz = (M, a, b, h0, h1, d, k, c) => { const q = UV[k]; pano("klKabart", M, D4(a, b, h0, h1), d, c, (x, h) => [q[0] + ((x - a) / (b - a)) * (q[1] - q[0]), q[2] + ((h - h0) / (h1 - h0)) * (q[3] - q[2])]); };
  [[7.75, 0, "dal", "oval", 1.32], [8.85, 1, "bos", "gunes", 1.22], [9.95, 2, "bos", "gunes", 1.5]].forEach(([a, tur, on, roz, H]) => {
    const c = C[tur], b = 5.0, L = 1.85, En = 0.62, K = (da, db, l, w, h0, h1, k) => S.kutu("klDuz", P(a + da, b + db), v, g + h0, w, l, h1 - h0, k, 0.85); // l: boyunca, w: enine
    S.kutu("klDuz", P(a, b - L / 2), u, g - 0.15, L + 0.45, En + 0.34, 0.24, kar(c, 0.8), 0.85);
    // Açık lahit: iki uzun ve iki kısa yan, içi toprak
    for (const s of [-1, 1]) S.kutu("klDuz", P(a + s * (En / 2 - 0.045), b - L / 2), u, g + 0.09, L, 0.09, 0.5, c, 0.85); for (const y of [0.05, L - 0.05]) S.kutu("klDuz", P(a, b - y), v, g + 0.09, En, 0.1, 0.52, c, 0.85);
    for (const s of [-1, 1]) { const N = duzM(P(a, b - L / 2), az - (s * PI) / 2, En / 2, g); for (const x of [-0.45, 0.45]) yuz(N, x - 0.17, x + 0.17, 0.15, 0.53, 0.004, "gunes", kar(c, 1.25)); }
    S.b("klDuz").dort(W(a - En / 2 + 0.05, b - L + 0.05, 0.53), W(a + En / 2 - 0.05, b - L + 0.05, 0.53), W(a + En / 2 - 0.05, b - 0.05, 0.53), W(a - En / 2 + 0.05, b - 0.05, 0.53), [0, 0, 0.3, 0, 0.3, 1, 0, 1], renk("#5b4030")); for (let i = 0; i < (cep ? 8 : 22); i++) ot(S.b("klOt"), W(a + (r() - 0.5) * 0.4, b - 0.2 - r() * 1.4, 0.52), 0.12 + r() * 0.12, r, OT, 5);
    // Baş taşı
    const M = duzM(P(a, b), az, 0, g), w0 = 0.18, w1 = 0.21, d = 0.075, z0 = 0.62, z1 = z0 + H; yuz(M, -En / 2, En / 2, 0.09, 0.61, 0.008, roz, kar(c, 1.25)); K(0, 0, 0.2, 0.46, 0.6, 0.66, c); K(0, 0, 0.17, 0.42, 0.66, 0.7, kar(c, 1.08));
    const sek = [[-w0, z0], [w0, z0], [w1, z1], [-w1, z1]]; { const q = UV[on]; pano("klKabart", M, sek, d, kar(c, 1.3), (x, h) => { const t = (h - z0) / H, w = w0 + (w1 - w0) * t; return [q[0] + ((x + w) / (2 * w)) * (q[1] - q[0]), q[2] + t * (q[3] - q[2])]; }); } pano("klDuz", duzM(P(a, b), az + PI, 0, g), sek, d, c); yanlar("klDuz", M, [sek[0], sek[3], sek[2], sek[1], sek[0]], d, -d, c);
    K(0, 0, 0.22, 0.52, z1, z1 + 0.05, c);
    const t = P(a, b), y = g + z1 + 0.05;
    if (tur === 0) { // Yelpaze taçyapraklı tepelik
      S.torna("klDuz", t, [[0.16, y], [0.11, y + 0.05], [0.13, y + 0.09], [0.02, y + 0.12]], 14, c); for (let k = -3; k <= 3; k++) { const f = k * 0.36, l = 0.4 - Math.abs(k) * 0.035, n = cep ? 4 : 8; for (const s of [1, -1]) ag(S.b("klDuz"), (i, j) => { const q = j / n, e = (i / 4 - 0.5) * 2, gen = 0.062 * Math.sin(Math.min(1, q * 1.05 + 0.08) * PI) ** 0.7, x = Math.sin(f) * l * q + Math.cos(f) * e * gen * s, h = 0.07 + Math.cos(f) * l * q - Math.sin(f) * e * gen * s, z = s * (0.035 - 0.03 * e * e + (k % 2 ? 0.012 : 0)) + 0.05 * q * q; return [t[0] - v[0] * x + u[0] * z, t[1] - v[1] * x + u[1] * z, y + h]; }, 4, n, (i) => kar(c, i === 2 ? 0.8 : 1.12)); } }
    else if (tur === 1) { // Burmalı kavuk
      S.torna("klDuz", t, [[0.13, y], [0.12, y + 0.12], [0.1, y + 0.14]], 16, c); ag(S.b("klDuz"), (i, j) => { const f = -(i / (cep ? 34 : 102)) * 2 * PI, q = (j / 10) * PI, R = (0.09 + 0.135 * Math.sin(q)) * (1 + 0.06 * Math.sin(f * 17 + q * 3)); return [t[0] + Math.cos(f) * R, t[1] + Math.sin(f) * R, y + 0.27 - 0.17 * Math.cos(q)]; }, cep ? 34 : 102, 10, (i, j) => kar(c, 0.82 + 0.3 * (0.5 + 0.5 * Math.sin((i / (cep ? 34 : 102)) * -34 * PI + (j / 10) * PI * 3)))); S.torna("klDuz", t, [[0.14, y + 0.41], [0.12, y + 0.47], [0.01, y + 0.5]], 16, c); }
    else { S.torna("klDuz", t, [[0.12, y], [0.11, y + 0.06], [0.21, y + 0.12], [0.235, y + 0.19], [0.2, y + 0.26], [0.14, y + 0.29], [0.15, y + 0.33], [0.11, y + 0.39], [0.01, y + 0.42]], 18, kar(c, 0.9)); }
    // Ayak taşı
    const A = P(a, b - L); S.kutu("klDuz", A, v, g + 0.6, 0.27, 0.13, 1.0, kar(c, 1.15), 0.85); S.torna("klDuz", A, [[0.1, g + 1.6], [0.09, g + 1.66], [0.15, g + 1.7], [0.16, g + 1.84], [0.01, g + 1.87]], 12, c);
  });
  gul();
  // Kapının sağındaki sarı gül: seyrek dallı, yer yer goncalı
  function gul() { const YP = ["#2f4a26", "#43602f", "#55703a", "#6f6238"].map((k) => renk(k)), SAR = ["#e8b13c", "#f0c65a", "#d99a3e"].map((k) => renk(k)), D = renk("#5a4a36"); for (let i = 0; i < 9; i++) { const a = r() * 6.28, R = 0.25 + r() * 0.55, h = 1.8 + r() * 1.1; let p = W(2.95 + (r() - 0.5) * 0.3, 6.85 + (r() - 0.5) * 0.3, -0.05); for (let j = 1; j <= 4; j++) { const t = j / 4, q = W(2.95 + Math.cos(a) * R * t ** 1.4 + (r() - 0.5) * 0.12, 6.85 + Math.sin(a) * R * t ** 1.4 + (r() - 0.5) * 0.12, h * t); cubuk(S, "klOt", p, q, 0.014 * (1.3 - t * 0.8), D, 4); p = q; if (j > 1) for (let k = 0; k < (cep ? 14 : 34); k++) { const z = [0, 1, 2].map((m) => q[m] + (r() - 0.5) * 0.46), s = 0.028 + r() * 0.03, e = r() * 6.28, U = [Math.cos(e) * s * 1.4, Math.sin(e) * s * 1.4, (r() - 0.7) * s], V = [-Math.sin(e) * s * 0.75, Math.cos(e) * s * 0.75, (r() - 0.3) * s], g = (m, n) => z.map((v2, t2) => v2 + U[t2] * m + V[t2] * n), c = kar(YP[(r() * 4) | 0], 0.8 + r() * 0.4); S.b("klOt").dort(g(-1, 0), g(0, -1), g(1, 0), g(0, 1), [0, 0, 1, 0, 1, 1, 0, 1], c); } } if (i % 2) for (let j = 0; j < 2; j++) S.torna("klOt", [p[0], p[1]], [[0.012, p[2]], [0.05, p[2] + 0.03], [0.055, p[2] + 0.07], [0.02, p[2] + 0.1]], 8, SAR[i % 3]); } }
}
