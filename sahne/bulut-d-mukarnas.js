// Fotoğraftan kurulan mukarnas nişi: her göz keskin kenarlı sivri kemer, içi ortadan kırık iki yüz; üst sıra alttakinin önüne taşar, nişin dış çizgisi basamaklıdır.
import { ag, kar } from "./kayseri-kumbet-ortak.js";

// Tek göz. fa/fb: göz altında ve üstünde yüzün derinliği (u → d); ek: oyuk derinliği
export function mukGoz(Y, M, u0, u1, h0, h1, fa, fb, c, { m = 8, ek = 0.05, w = 0.86, yay = 0.45, tepe = 0.92, koyu = 0.3 } = {}) {
  const um = (u0 + u1) / 2, uy = (u1 - u0) / 2, en = (t) => (t <= yay ? w : t >= tepe ? 0 : w * Math.max(0, 1 - ((t - yay) / (tepe - yay)) ** 1.8)), yuz = (u, t) => { const q = Math.min(1, Math.max(0, (t - 0.4) / 0.6)), k = q * q * (3 - 2 * q); return fa(u) * (1 - k) + fb(u) * k; };
  const T = Array.from({ length: m + 1 }, (_, j) => (j < 2 ? (j * yay) / 2 : yay + ((tepe - yay) * (j - 1)) / (m - 2))).map((t, j) => (j === m ? 1 : t)), Q = [0, 0.05, 0.3, 0.65, 1], DR = [0, 0.55, 0.78, 0.92, 1], uv = (u, h) => [u / 4, h / 4];
  for (const e of [-1, 1]) { const P = (s, t, d) => { const u = um + e * s * uy; return M(u, h0 + (h1 - h0) * t, yuz(u, t) - d); }, sr = (i, n) => (e > 0 ? i : n - i), k = (s, t) => uv(um + e * s * uy, h0 + (h1 - h0) * t);
    ag(Y, (i, j) => { const s = en(T[j]) + (1 - en(T[j])) * sr(i, 1); return P(s, T[j], 0); }, 1, m, c, (i, j) => k(en(T[j]) + (1 - en(T[j])) * sr(i, 1), T[j]));
    const dr = (j) => ek * Math.min(1, en(T[j]) / (w * 0.45)); ag(Y, (i, j) => { const q = 4 - sr(i, 4); return P(en(T[j]) * (1 - Q[q]), T[j], dr(j) * DR[q]); }, 4, m - 1, (i, j) => { const q = 4 - sr(i, 4); return kar(c, 1 - koyu * (DR[q] < 0.5 ? 0.2 : 0.75) * (0.5 + 0.5 * T[j])); }, (i, j) => k(en(T[j]) * (1 - Q[4 - sr(i, 4)]), T[j])); }
  // altı: üst sıranın öne taşan tabanı
  const N = 8, U = (i) => u0 + ((u1 - u0) * i) / N, on = (u) => { const s = Math.abs(u - um) / uy; return fa(u) - (s < w ? ek * Math.min(1, (w - s) * 3) : 0); }; for (let i = 0; i < N; i++) { const a = U(i), b = U(i + 1); Y.dort(M(a, h0, fa(a) - ek - 0.12), M(b, h0, fa(b) - ek - 0.12), M(b, h0, on(b)), M(a, h0, on(a)), [0, 0, 0.03, 0, 0.03, 0.03, 0, 0.03], kar(c, 0.5)); }
}
// Basamaklı dış çizgi: nişin duvardaki kesiği
export const mukCizgi = (MK, x = 0) => { const s = []; for (let i = 0; i < MK.length - 1; i++) s.push([MK[i][1], MK[i][0]], [MK[i][1], MK[i + 1][0]]); const L = s.map(([w, y]) => [x - w, y]); return [...L, ...s.reverse().map(([w, y]) => [x + w, y])]; };
// MK: [yükseklik, yarı en] sıraları (son satır tepe); sy: sıradaki göz sayıları; der: nişin derinliği (eksi)
export function mukarnas(Y, M, MK, sy, der, c, { cep = false, ek = 0.05, us = 0.85, x = 0, kapan = 0.97, ton = 0.05, koyu = 0.3 } = {}) {
  const N = MK.length - 1, pl = (i) => (u) => der * (1 - (i / N) ** us) * Math.sqrt(Math.max(0.02, 1 - kapan * Math.min(1, ((u - x) / Math.max(0.02, MK[Math.min(i, N - 1)][1])) ** 2))) - 0.01;
  for (let i = 0; i < N; i++) { const [y0, q] = MK[i], y1 = MK[i + 1][0], k = sy[i], son = i === N - 1; for (let j = 0; j < k; j++) mukGoz(Y, M, x - q + (2 * q * j) / k, x - q + (2 * q * (j + 1)) / k, y0, y1, pl(i), pl(i + 1), kar(c, 1 - ton + ton * ((j * 5 + i * 3) % 3)), { m: cep ? 6 : 8, ek: son ? 0.02 : ek, koyu }); }
}
