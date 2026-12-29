// Molla Gürânî, Mehmed Nasûhî ve Seyyid Seyfullah hazirelerinin ortak mezar taşları: oyma yüzlü levha taşlar, yazılı görünüm yerine dal bezemeli sütunlar, burma ve düğmeli başlıklar.
// Taşlardaki yazılar okunamadığı için sahte yazı çizilmedi; satır bölmelerinin içi kıvrık dalla dolduruldu.
import { oymaM } from "./cimcime-ortak.js";
import { oyma, bant, hat, kirp, dolu, daire, palmet, dal } from "./hudavend-hatun-oyma.js";
import { duzM, ag } from "./uc-kumbetler-orgu.js";

const PI = Math.PI, kar = (c, k) => c.map((v) => v * k);
/* ---------- Oyma yüzler: 2 x 2 göz (0 satır bölmeli, 1 dal ve demet, 2 kaplı kaide, 3 dilimli taç) ---------- */
const yuzler = () => oyma(1024, 1024, (x) => {
  const G = 512, goz = (i, f) => { const X = (i % 2) * G, Y = (i >> 1) * G; kirp(x, X, Y, G, G, () => f(X, Y)); };
  // İnce kıvrık dal: dalın iki yanında seyrek küçük yaprak
  const dalga = (X0, X1, Y, b, en) => { const L = [], n = Math.max(2, Math.round((X1 - X0) / 66)), f = (t) => [X0 + (X1 - X0) * t, Y + Math.sin(t * n * PI) * b * 0.7]; for (let i = 0; i <= n * 8; i++) L.push(f(i / (n * 8))); hat(x, L, en * 0.62, 222); for (let i = 0; i < n * 3; i++) { const [a, c] = f((i + 0.5) / (n * 3)), s = i % 2 ? 1 : -1, z = [[9, 100], [7, 226]]; for (const [q, v] of z) { x.fillStyle = `rgb(${v},${v},${v})`; x.beginPath(); x.ellipse(a + 4, c + s * b * 0.62, q, q * 0.5, s * 0.7 + (i % 3) * 0.3, 0, 7); x.fill(); } } };
  goz(0, (X, Y) => { hat(x, [[X + 22, Y + 14], [X + 490, Y + 14], [X + 490, Y + 498], [X + 22, Y + 498]], 9, 205, true); for (let k = 0; k < 8; k++) { const y = Y + 24 + k * 59.5; if (k) hat(x, [[X + 30, y], [X + 482, y]], 4, 196); dalga(X + 48, X + 464, y + 30, 15, 7); } });
  goz(1, (X, Y) => { hat(x, [[X + 24, Y + 12], [X + 488, Y + 12], [X + 488, Y + 500], [X + 24, Y + 500]], 9, 200, true); bant(x, [[X + 256, Y + 490], [X + 250, Y + 360], [X + 262, Y + 230], [X + 256, Y + 110]], 12); for (let k = 0; k < 5; k++) for (const s of [-1, 1]) { const y = Y + 455 - k * 78, L = []; for (let i = 0; i <= 12; i++) { const t = i / 12; L.push([X + 256 + s * (170 - k * 12) * t, y - 95 * Math.sin(t * PI * 0.62)]); } bant(x, L, 9); palmet(x, ...L[12], s > 0 ? 0.5 : PI - 0.5, 62, 5); palmet(x, ...L[6], s > 0 ? -1.1 : PI + 1.1, 46, 3); } palmet(x, X + 256, Y + 130, -PI / 2, 96, 7); });
  goz(2, (X, Y) => { hat(x, [[X + 30, Y + 60], [X + 482, Y + 60]], 9, 205); hat(x, [[X + 30, Y + 14], [X + 482, Y + 14]], 9, 205); dalga(X + 40, X + 472, Y + 37, 9, 5); for (const s of [-1, 1]) { dal(x, X + 256 + s * 200, Y + 440, 34, s > 0 ? 0 : PI, s, 9, { n: 3 }); bant(x, [[X + 256 + s * 214, Y + 110], [X + 256 + s * 190, Y + 220], [X + 256 + s * 212, Y + 330], [X + 256 + s * 196, Y + 430]], 13); }
    // perde kıvrımı
    for (let i = 0; i < 9; i++) { const a = X + 70 + i * 41.5; for (const [w, v] of [[21, 70], [17, 200], [9, 240]]) { x.fillStyle = `rgb(${v},${v},${v})`; x.beginPath(); x.ellipse(a + 20, Y + 80, w, 58 + 14 * Math.abs(Math.cos(i * 0.9)), 0, 0, PI); x.fill(); } }
    // meyveli kap
    for (let j = 0; j < 4; j++) for (let i = 0; i < 9 - j * 2; i++) daire(x, X + 256 + (i - (8 - j * 2) / 2) * 27, Y + 268 - j * 21, 14, 215 + ((i + j) % 3) * 16);
    for (const [k, v] of [[1.03, 60], [1, 200]]) { x.fillStyle = `rgb(${v},${v},${v})`; x.beginPath(); x.moveTo(X + 256 - 150 * k, Y + 282); x.lineTo(X + 256 + 150 * k, Y + 282); x.bezierCurveTo(X + 256 + 120 * k, Y + 400 * 1, X + 296, Y + 405, X + 280, Y + 430); x.lineTo(X + 232, Y + 430); x.bezierCurveTo(X + 216, Y + 405, X + 256 - 120 * k, Y + 400, X + 256 - 150 * k, Y + 282); x.fill(); }
    for (let i = -5; i <= 5; i++) hat(x, [[X + 256 + i * 23, Y + 300], [X + 256 + i * 19, Y + 350], [X + 256 + i * 6, Y + 412]], 5, 120); hat(x, [[X + 100, Y + 284], [X + 412, Y + 284]], 15, 235); hat(x, [[X + 205, Y + 442], [X + 307, Y + 442]], 20, 225); });
  goz(3, (X, Y) => { for (let i = 0; i < 13; i++) { const u = -PI / 2 + (i - 6) * 0.27, L = []; for (let k = 6; k <= 10; k++) L.push([X + 256 + Math.cos(u) * 23.5 * k, Y + 262 + Math.sin(u) * 23.5 * k]); hat(x, L, 24, 205); hat(x, L, 7, 135); daire(x, X + 256 + Math.cos(u) * 226, Y + 262 + Math.sin(u) * 226, 15, 226); }
    // Tacın içinde çiçek demeti, iki yana açılan kıvrık yapraklar
    for (const [a, b, q] of [[0, -96, 44], [-74, -40, 38], [74, -40, 38], [0, -14, 46]]) for (let i = 0; i < 6; i++) { const u = (i / 6) * 2 * PI + 0.3, c = [X + 256 + a + Math.cos(u) * q * 0.55, Y + 262 + b + Math.sin(u) * q * 0.55]; daire(x, ...c, q * 0.38, 95); daire(x, ...c, q * 0.33, 214); } for (const [a, b, q] of [[0, -96, 11], [-74, -40, 10], [74, -40, 10], [0, -14, 12]]) daire(x, X + 256 + a, Y + 262 + b, q, 240);
    for (const s of [-1, 1]) { palmet(x, X + 256 + s * 60, Y + 330, s > 0 ? 0.25 : PI - 0.25, 120, 5); palmet(x, X + 256 + s * 130, Y + 250, s > 0 ? -0.5 : PI + 0.5, 80, 3); dal(x, X + 256 + s * 128, Y + 440, 58, s > 0 ? 2.6 : 0.54, s, 11, { n: 5 }); } });
}, { zemin: 168, dip: 0.7, isik: 0.6, tohum: 1488, leke: 0.5, yum: 2, ton: [252, 249, 242], sonra: (c, y, w, h, r) => {
  // Yağmur akıntısı, solgun ve koyu lekeler
  for (let i = 0; i < 260; i++) { const X = r() * w, Y = r() * h, b = 40 + r() * 220, q = 2 + r() * 12, g = c.createLinearGradient(0, Y, 0, Y + b), k = r() < 0.7 ? "46,44,36" : "255,252,240"; g.addColorStop(0, `rgba(${k},${0.05 + r() * 0.12})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(X, Y, q, b); } for (let i = 0; i < 900; i++) { c.fillStyle = r() < 0.7 ? "rgba(52,48,38,.12)" : "rgba(240,240,226,.16)"; c.beginPath(); c.ellipse(r() * w, r() * h, 1 + r() * 5, 1 + r() * 4, r() * 3, 0, 7); c.fill(); } } });
export const tasYuz = (on, cep) => ({ [on + "Oy"]: oymaM(yuzler(), cep, false, { roughness: 0.95, ...(cep ? {} : { bumpScale: 1.6 }) }) });

/* ---------- Taş biçimleri: x yarı en, H boy; sol alttan sağ alta kapalı eğri ---------- */
const simet = (L) => [...L, ...L.slice().reverse().filter(([a]) => a > 1e-6).map(([a, b]) => [-a, b])];
const UC = {
  duz: (x, H) => simet([[x * 0.9, -0.2], [x, H]]),
  sivri: (x, H) => simet([[x * 0.88, -0.2], [x, H - x * 0.75], [x * 0.98, H - x * 0.62], [0, H]]),
  omuz: (x, H) => simet([[x * 0.82, -0.2], [x, H - x * 1.05], [x * 0.96, H - x * 0.86], [x * 0.66, H - x * 0.74], [x * 0.6, H - x * 0.5], [x * 0.3, H - x * 0.26], [0, H]]),
  yay: (x, H) => simet([[x * 0.86, -0.2], [x, H - x], ...Array.from({ length: 7 }, (_, i) => { const a = (i / 6) * PI * 0.5; return [x * Math.cos(a), H - x + x * Math.sin(a)]; }).slice(1)]),
  // Işınsal dilimli taç: boyun darlığı, sonra dişli yarım daire
  tac: (x, H) => simet([[x * 0.74, -0.2], [x * 0.86, H - x * 1.85], [x * 0.98, H - x * 1.7], [x * 0.84, H - x * 1.45], ...Array.from({ length: 19 }, (_, i) => { const a = -0.35 + (i / 18) * (PI / 2 + 0.35), q = x * (0.93 + 0.07 * Math.abs(Math.sin(i * PI * 0.5))); return [q * Math.cos(a) * 1.02, H - x + q * Math.sin(a)]; })])
};
export function hazireTas(S, on, T, r) {
  const cep = !!S.cep, { pano, yanlar } = T, Y = (ad) => S.b(on + ad), ton = (c, h, H) => kar(c, 0.8 + 0.2 * Math.min(1, Math.max(0, h + 0.1) / Math.min(0.6, H)));
  const cerc = (p, y, az, eg, ey) => { const M = duzM(p, az, 0, y); return (u, h, d = 0) => M(u + h * eg, h, d + h * ey); }, uvG = (cell, x, h0, h1) => (u, h) => { const s = Math.min(1, Math.max(0, (u + x) / (2 * x))), t = Math.min(1, Math.max(0, (h - h0) / (h1 - h0))); return [((cell % 2) + 0.03 + s * 0.94) / 2, 1 - ((cell >> 1) + 0.985 - t * 0.97) / 2]; };
  // Yassı taş: ön yüzü oymalı. tacli taşta gövde ile taç ayrı göz kullanır
  function levha(p, y, az, { w = 0.44, H = 1.5, e = 0.1, uc = "omuz", cell = 0, c, eg = (r() - 0.5) * 0.07, ey = (r() - 0.5) * 0.06, kaide = 0 }) {
    const M = cerc(p, y, az, eg, ey), x = w / 2, E = UC[uc](x, H), k = kar(c, 1), hB = H - x * 1.75; const b0 = 0;
    if (uc === "tac") { const alt = E.filter(([, h]) => h <= hB + 0.03), us = E.filter(([, h]) => h >= hB - 0.12 * x); pano(on + "Oy", M, E, e / 2, k, uvG(cell, x, b0, H)); pano(on + "Oy", M, us.length > 4 ? us : E, e / 2 + 0.012, k, uvG(3, x, hB - x * 0.1, H)); void alt; } else pano(on + "Oy", M, E, e / 2, k, uvG(cell, x, b0, H));
    pano(on + "Duz", M, E, -e / 2, kar(k, 0.92)); yanlar(on + "Duz", M, [...E, E[0]], e / 2, -e / 2, kar(k, 0.86)); if (kaide) kaideT(p, y, az, w + 0.2, e + 0.26, kaide, c);
  }
  const kaideT = (p, y, az, w, d, h, c) => S.kutu(on + "Duz", p, [-Math.cos(az), Math.sin(az)], y - 0.25, w, d, h + 0.25, kar(c, 0.8), 0.8);
  // Sütun taş: ön yüzünde oyma şerit. bas: duz | kubbe | dugme | kavuk | fes
  function sutun(p, y, az, { R = 0.14, H = 1.6, bas = "duz", cell = 0, c, eg = (r() - 0.5) * 0.07, ey = (r() - 0.5) * 0.06, kaide = 0, inc = 0.12, dip = 0 }) {
    const M = cerc(p, y, az, eg, ey), n = cep ? 14 : 26, L = [[1 - inc, -0.2], [1 - inc, 0], [1 - inc * 0.4, H * 0.5], [1, H]]; const F = (Z, m, k) => ag(Y("Oy"), (i, j) => { const a = ((i / m) - 0.5) * 2 * PI, [q, h] = Z[j]; return M(R * q * Math.sin(a), h, R * q * Math.cos(a)); }, m, Z.length - 1, (i, j) => ton(kar(c, k), Z[j][1], H), (i, j) => { const s = Math.min(1, Math.max(0, ((i / m) - 0.5) * 1.9 + 0.5)); return [((cell % 2) + 0.03 + s * 0.94) / 2, 1 - ((cell >> 1) + 0.985 - (Math.max(0, Z[j][1]) / H) * 0.97) / 2]; }); F(L, n, 1);
    const D = (Z, k = 1, nn = n) => ag(Y("Duz"), (i, j) => { const a = (i / nn) * 2 * PI, [q, h] = Z[j]; return M(R * q * Math.sin(a), H + h * R, R * q * Math.cos(a)); }, nn, Z.length - 1, kar(c, k), (i, j) => [i / nn / 2, (H + Z[j][1] * R) / 4]);
    if (dip) ag(Y("Duz"), (i, j) => { const a = (i / n) * 2 * PI, [q, h] = [[1.12, 0], [1.16, 0.16], [0.98, 0.24], [1.04, 0.3], [0.95, 0.34]][j]; return M(R * q * Math.sin(a), h * R * 3, R * q * Math.cos(a)); }, n, 4, kar(c, 0.9));
    if (bas === "duz") D([[1, 0], [0.96, 0.05], [0.002, 0.09]], 1.02); else if (bas === "kubbe") D([[1, 0], [1.05, 0.08], [1.05, 0.2], [0.92, 0.24], [0.86, 0.5], [0.6, 0.86], [0.28, 1.04], [0.002, 1.1]]); else if (bas === "dugme") D([[1, 0], [0.7, 0.1], [0.62, 0.35], [1.12, 0.62], [1.2, 0.95], [0.95, 1.3], [0.5, 1.42], [0.62, 1.62], [0.72, 1.9], [0.5, 2.2], [0.2, 2.3], [0.002, 2.34]]); else if (bas === "fes") D([[1, 0], [0.72, 0.1], [0.68, 0.4], [1.02, 0.5], [0.94, 1.5], [0.86, 1.72], [0.002, 1.76]]);
    else if (bas === "kavuk") { D([[1, 0], [0.66, 0.1], [0.62, 0.42]]); sarik(M, H + 0.38 * R, R * 1.5, R * 1.35, c); D([[0.9, 1.5], [0.62, 1.72], [0.6, 2.0], [0.3, 2.2], [0.002, 2.24]]); }
    if (kaide) kaideT(p, y, az, R * 2 + 0.24, R * 2 + 0.24, kaide, c);
  }
  // Yatık dilimli sarık
  const sarik = (M, h0, R, H, c) => { const n = cep ? 30 : 66, m = 9; ag(Y("Duz"), (i, j) => { const q = j / m, a = (i / n) * 2 * PI, k = 0.86 + 0.14 * Math.abs(Math.sin((a * 11 - q * 9) / 2)) ** 0.7, s = R * (0.5 + 0.5 * Math.sin(PI * (0.06 + q * 0.86)) ** 0.7) * k; return M(s * Math.sin(a), h0 + H * q, s * Math.cos(a)); }, n, m, (i, j) => kar(c, 0.8 + 0.2 * Math.sin(PI * (j / m)))); };
  // Yumurta biçimli burma başlık: dilimler alttan tepeye dolanır
  function burma(M, h0, R, H, c, dl = 22) { const n = cep ? dl * 3 : dl * 6, m = cep ? 14 : 26; ag(Y("Duz"), (i, j) => { const q = j / m, a = (i / n) * 2 * PI, k = Math.abs(Math.sin((a * dl + q * PI * dl * 0.42) / 2)) ** 0.6, z = Math.sin(PI * Math.min(1, 0.09 + q * 0.91)) ** 0.62, s = R * z * (0.93 + 0.07 * k); return M(s * Math.sin(a), h0 + H * q, s * Math.cos(a)); }, n, m, (i, j) => { const a = (i / n) * 2 * PI, q = j / m, k = Math.abs(Math.sin((a * dl + q * PI * dl * 0.42) / 2)) ** 0.6; return kar(c, (0.58 + 0.44 * k) * (0.88 + 0.12 * q)); }, (i, j) => [i / n, j / m]); }
  return { levha, sutun, burma, sarik, kaideT, cerc, uvG, UC };
}
