// Ayvansaray, Eyüp ve Eğrikapı'daki sahabe makamlarının (Kâ'b bin Mâlik, Ebü'd-Derdâ, Muhammed el-Ensârî, Abdüssâdık Âmir) ortak araçları.
// Yerel eksen: b yüzden dışarı, a yüze bakanın sağına, h döşemeden yukarı (metre). M(u, h, z): u sağa, z dışa.
import { rasgele, tuval } from "./dokular.js";
import { eskit, yum } from "./bursa-ortak.js";
import { lekele } from "./fatih.js";
import { ag, ot } from "./uc-kumbetler-orgu.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { ayikla } from "./fatma-hanim-ortak.js";
import { egik, kiremit, mahya } from "./ahmed-gazi-becin-ortak.js";
import { cubuk } from "./hudayi.js";
import { kar, PI } from "./cimcime-ortak.js";

export const D4 = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]], B1 = [1, 1, 1], cev = (p) => [...p, p[0]].reverse();
export const icinde = (p, x, y) => { let v = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > y !== p[j][1] > y && x < ((p[j][0] - p[i][0]) * (y - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) v = !v; return v; };
// C orta, az cephenin baktığı yön (kuzeyden saat yönüne, derece); duz [yarı en, yarı boy]: bu kadar yer düz tutulur
export function eksen(S, C, az, duz, kot = 0.08) {
  const f = (az * PI) / 180, n = [Math.sin(f), Math.cos(f)], t = [-n[1], n[0]], P = (a, b) => [C[0] + t[0] * a + n[0] * b, C[1] + t[1] * a + n[1] * b], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * t[0] + Y * t[1], X * n[0] + Y * n[1]]; }, g = S.ham(...C) + kot, W = (a, b, h) => [...P(a, b), g + h];
  const hat = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], M = (u, h, z = 0) => W(p[0] + d[0] * u - d[1] * z, p[1] + d[1] * u + d[0] * z, h); M.l = l; return M; };
  // Dört dış yüz: ön, sağ, arka, sol
  const yuzler = (a0, a1, b0, b1) => [hat([a0, b1], [a1, b1]), hat([a1, b1], [a1, b0]), hat([a1, b0], [a0, b0]), hat([a0, b0], [a0, b1])], Q = (a0, a1, b0, b1) => [P(a0, b0), P(a1, b0), P(a1, b1), P(a0, b1)];
  return { C, n, t, P, ab, g, W, hat, yuzler, Q, pol: (L) => L.map((q) => P(...q)), yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, Math.abs(a) - duz[0]), Math.max(0, Math.abs(b) - duz[1])); return g - 0.03 + (h - g + 0.03) * yum(0, 12, d); } };
}
// Sahnenin ortak alanları; k: cephenin sağına kayan bakış (tan)
export const sahneO = (S, X, ek) => { const o = { ...X, T: X.P, merkez: X.C, on: X.n, vakit: "ogle", hedefKay: [0, 0], engeller: [], insanOto: 0, agac: [], alan: [], dolu: [], sil: () => false, ...ek }; const { u, e, d, dik } = ek.bakisAyar, sec = () => { const D = globalThis.innerWidth < globalThis.innerHeight * 0.8, s = D ? dik?.s ?? u * 0.6 : u, l = Math.hypot(1, s); o.bakis = { u: [(X.n[0] + X.t[0] * s) / l, (X.n[1] + X.t[1] * s) / l], e: D ? dik?.e ?? e + 0.12 : e, d: D ? dik?.d ?? d * 1.5 : d }; }; sec(); o.bakisSec = sec; return o; };
// Kutunun içinde rastgele ağaç, lamba, mezar durmaz: [a0, a1, b0, b1]
export const bosalt = (S, o, L) => ayikla(S, o, (x, y) => { const [a, b] = o.ab(x, y); return !L.some((q) => a > q[0] && a < q[1] && b > q[2] && b < q[3]); });
export const takimla = (S, on, o, L, derz, tohum) => { const r = rasgele(tohum), T = takim(S, on, { r, L, dz: derz }); return Object.assign(o, { r, T_: T }); };

// Dört yana kırma (m0 < m1: mahya uçları) alaturka kiremit çatı; bm mahyanın yeri. uc: false → o yan beşik biter
export function kirmaCati(S, o, on, [a0, a1, b0, b1], h, yk, [m0, m1], bm, K, { arka = true, en = 0.21, boy = 0.36 } = {}) {
  const { W, r, T_: { Y, sec } } = o, cep = !!S.cep, rk = (z) => kar(sec(K, z), 0.84 + z() * 0.24), ince = cep ? { en: 0.32, boy: 0.56, k: 4 } : { en, boy, k: 5 }, kaba = { en: 0.34, boy: 0.6, k: 4 }, T0 = W(m0, bm, h + yk), T1 = W(m1, bm, h + yk), ot = W((m0 + m1) / 2, bm, h + yk);
  const yuz = (p, q, tp, ust, k) => { const M = egik(W(...p, h), W(...q, h), tp), l = M.l / 2; kiremit(Y("Kiremit"), M, M.L, (u) => l + (ust - l) * Math.min(1, u / M.L), r, rk, k); }, ky = (m1 - m0) / 2;
  yuz([a0, b1], [a1, b1], ot, ky, ince); if (arka) yuz([a1, b0], [a0, b0], ot, ky, kaba); if (m0 > a0 + 0.1) yuz([a0, b0], [a0, b1], T0, 0.02, ince); if (m1 < a1 - 0.1) yuz([a1, b1], [a1, b0], T1, 0.02, ince);
  for (const [p, q] of [[[a0, b1], T0], [[a0, b0], T0], [[a1, b1], T1], [[a1, b0], T1]]) mahya(S, on + "Kiremit", W(...p, h + 0.05), q, r, rk); mahya(S, on + "Kiremit", T0, T1, r, rk);
}
/* ---------- Bezeme (okunamayan ya da doğrulanamayan yazının yerine) ---------- */
const yap = (x, X, Y, a, L, q) => { x.save(); x.translate(X, Y); x.rotate(a); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(L * 0.45, -q, L, 0); x.quadraticCurveTo(L * 0.45, q, 0, 0); x.fill(); x.restore(); };
export const dalga = (x, x0, x1, y0, ge, n, L, q) => { const w = x1 - x0, Y = (X) => y0 + Math.sin(((X - x0) / w) * 6.2832 * n) * ge; x.beginPath(); for (let X = x0; X <= x1; X += 4) X === x0 ? x.moveTo(X, Y(X)) : x.lineTo(X, Y(X)); x.stroke();
  // Sarılan kıvrımlar, aralarında zeytin dalı gibi tek tek yapraklar ve küçük tomurcuklar
  for (let i = 0; i < 2 * n; i++) { const X = x0 + ((i + 0.5) / (2 * n)) * w, s = i % 2 ? -1 : 1; x.beginPath(); for (let k = 0; k <= 22; k++) { const a = -s * 1.571 + s * k * 0.24, z = L * 0.5 * (1 - k / 27); const PX = X + Math.cos(a) * z, PY = y0 - s * L * 0.02 + Math.sin(a) * z; k ? x.lineTo(PX, PY) : x.moveTo(PX, PY); } x.stroke(); x.beginPath(); x.arc(X, y0, q * 0.75, 0, 7); x.fill(); const Z = x0 + (i / (2 * n)) * w; if (i) for (const k of [-1, 1]) yap(x, Z, y0, k * 1.571 + s * 0.5, L * 0.7, q * 0.8); } };
export const gulce = (x, X, Y, R, n = 8) => { for (let i = 0; i < n; i++) yap(x, X, Y, (i / n) * 6.2832 + 0.2, R, R * 0.26); x.lineWidth = Math.max(2, R * 0.06); x.beginPath(); x.arc(X, Y, R * 1.12, 0, 7); x.stroke(); };
// Yaldızlı kitabe: satir satır, iki sütun; zemin koyu, dallar altın
export const kitabeT = (w, h, satir, zemin, altin) => { const [c, x] = tuval(w, h), k = 10, sh = (h - 2 * k) / satir, m = w / 2; x.fillStyle = zemin; x.fillRect(0, 0, w, h); eskit(c, x, 1835, 0.12); x.strokeStyle = x.fillStyle = altin; x.lineWidth = 9; x.strokeRect(5, 5, w - 10, h - 10); x.lineWidth = 3; x.beginPath(); x.moveTo(m, k); x.lineTo(m, h - k); for (let i = 1; i < satir; i++) { x.moveTo(k, k + i * sh); x.lineTo(w - k, k + i * sh); } x.stroke(); x.lineWidth = 2.5; for (let i = 0; i < satir; i++) for (const [a, b] of [[k + 8, m - 8], [m + 8, w - k - 8]]) dalga(x, a, b, k + (i + 0.5) * sh, sh * 0.3, 6, sh * 0.5, sh * 0.11); return c; };
export const madalyonT = (n, zemin, altin) => { const [c, x] = tuval(n, n); x.fillStyle = zemin; x.fillRect(0, 0, n, n); x.fillStyle = x.strokeStyle = altin; gulce(x, n / 2, n / 2, n * 0.3, 10); return c; };
/* ---------- Bitki ---------- */
// Bir hacmin yüzünü örten yapraklar: F(i) → [konum, dış yön]
export function yaprakla(S, ad, F, n, r, L, boy = 0.09, ince) { const Y = S.b(ad), N = Math.round(S.cep ? n * 0.4 : n); for (let i = 0; i < N; i++) { const [p, d] = F(r), s = boy * (0.7 + r() * 0.7) * (S.cep ? 1.5 : 1), t = r() * 6.283, u = [-d[1], d[0]], C = Math.cos(t) * s, D = Math.sin(t) * s, e = 0.02 + r() * 0.1, q = [p[0] + d[0] * e, p[1] + d[1] * e, p[2]], V = (a, b, k) => [q[0] + u[0] * a + d[0] * k, q[1] + u[1] * a + d[1] * k, q[2] + b], c = kar(L[(r() * L.length) | 0], 0.6 + r() * 0.6); if (ince) { const n = r() * 0.5 + 0.3, U = (a, b, k) => V(C * a - D * b, D * a + C * b, k); for (const y of [1, -1]) { const k = kar(c, y > 0 ? 1.08 : 0.9), A = [U(-1, 0, 0), U(-0.35, 0.42 * y, 0.03 * n), U(0.4, 0.34 * y, 0.03 * n), U(1.05, 0, -0.05 * n)]; if (y > 0) A.reverse(); Y.dort(...A, [0, 0, 1, 0, 1, 1, 0, 1], k); } continue; } Y.dort(V(-C, -D, 0.04), V(D * 0.6, -C * 0.6, 0), V(C, D, -0.03), V(-D * 0.6, C * 0.6, 0), [0, 0, 1, 0, 1, 1, 0, 1], c); } }
export function cimen(S, ad, W, n, nerede, r, L, boy = [0.08, 0.2]) { const N = Math.round(S.cep ? n * 0.35 : n); for (let i = 0; i < N; i++) { const q = nerede(r); if (q) ot(S.b(ad), W(...q), boy[0] + r() * (boy[1] - boy[0]), r, L, 4); } }
/* ---------- Levha, doku ---------- */
// İki tuvali aynı 4 m'lik kalıpta: aşağıya doğru koyulaşan nem ve üstten akıntı duvar boyunca köşe rengiyle verilir
export const nem = (h, H, u = 0) => (0.74 + 0.26 * yum(0, 0.75, h + 0.12 * Math.sin(u * 2.3) + 0.07 * Math.sin(u * 5.1))) * (1 - 0.1 * yum(H - 0.7, H, h + 0.18 * Math.sin(u * 3.1))) * (0.96 + 0.05 * Math.sin(u * 1.3 + h * 1.7));
// Geniş yüz: köşe rengi noktadan noktaya değişir (nem, akıntı); delikler için parçalar halinde çağrılır
export const yuzey = (Y, M, u0, u1, h0, h1, z, renk, { ad = 0.5, uv = 4, kay = 0 } = {}) => { if (u1 - u0 < 0.004 || h1 - h0 < 0.004) return; const N = Math.max(1, Math.round((u1 - u0) / ad)), K = Math.max(1, Math.round((h1 - h0) / ad)), X = (i) => u0 + ((u1 - u0) * i) / N, H = (j) => h0 + ((h1 - h0) * j) / K; ag(Y, (i, j) => M(X(i), H(j), z), N, K, (i, j) => renk(X(i), H(j)), (i, j) => [X(i) / uv + kay, H(j) / uv]); };
// Dikdörtgen boşluklu geniş yüz: L = [[u0, u1, h0, h1]..] soldan sağa
export const delikli = (Y, M, u0, u1, h0, h1, z, renk, L, o) => { let e = u0; for (const [a, b, c, d] of L) { yuzey(Y, M, e, a, h0, h1, z, renk, o); yuzey(Y, M, a, b, h0, c, z, renk, o); yuzey(Y, M, a, b, d, h1, z, renk, o); e = b; } yuzey(Y, M, e, u1, h0, h1, z, renk, o); };
// Dalgalı demir parmaklık: yan yana mekik gözler; köşelerde kare levha, istenirse kesişmelerde topuz
export function mekik(S, ad, M, x0, x1, h0, h1, z, { n = 5, p = 0.4, q = 0.013, c, topuz, topuzAd = ad, kose = 0.12, tb = 0.021 }) {
  const s = (x1 - x0) / n, m = Math.round((h1 - h0) / p), b = (h1 - h0) / m, kd = S.cep ? 3 : 6, kn = S.cep ? 4 : 5;
  for (let i = 0; i < n; i++) for (const y of [-1, 1]) { const x = x0 + (i + 0.5) * s; let e = null; for (let j = 0; j <= m * kd; j++) { const k = M(x + y * (s / 2 - q) * Math.sin((j / kd) * PI), h0 + (j / kd) * b, z + y * 0.006); if (e) cubuk(S, ad, e, k, q, c, kn); e = k; } }
  for (const [a, d, e, f] of [[x0, h0, x1, h0], [x0, h1, x1, h1], [x0, h0, x0, h1], [x1, h0, x1, h1]]) cubuk(S, ad, M(a, d, z), M(e, f, z), q * 1.4, c, kn);
  if (kose) for (const x of [x0 + kose / 2, x1 - kose / 2]) for (const h of [h0 + kose / 2, h1 - kose / 2]) { const k = kose / 2; S.b(ad).dort(M(x - k, h - k, z + 0.012), M(x + k, h - k, z + 0.012), M(x + k, h + k, z + 0.012), M(x - k, h + k, z + 0.012), [0, 0, 1, 0, 1, 1, 0, 1], c); }
  if (topuz) for (let j = 0; j <= m * 2; j++) for (let i = 0; i <= (j % 2 ? n : n - 1); i++) { const x = j % 2 ? x0 + i * s : x0 + (i + 0.5) * s, h = h0 + (j * b) / 2, t = tb; if (j === 0 || j === m * 2 || (j % 2 && (i === 0 || i === n))) continue; cubuk(S, topuzAd, M(x, h, z - 0.01), M(x, h, z + 0.03), t, topuz, 6); cubuk(S, topuzAd, M(x, h, z + 0.03), M(x, h, z + 0.042), t * 0.55, topuz, 5); S.b(topuzAd).dort(M(x - t * 0.6, h - t * 0.6, z + 0.042), M(x + t * 0.6, h - t * 0.6, z + 0.042), M(x + t * 0.6, h + t * 0.6, z + 0.042), M(x - t * 0.6, h + t * 0.6, z + 0.042), [0, 0, 1, 0, 1, 1, 0, 1], topuz); }
}
// Yatay sıralı moloz taş duvar dokusu (4 m): [renk, kabartma]. İki yönde dikişsiz
export function siraMoloz(tohum, tas, harc, { sira = 24, w0 = 0.12, w1 = 0.4, bos = 0.1, kes = 0 } = {}) {
  const n = 1024, r = rasgele(tohum), [c, x] = tuval(n, n), [k, y] = tuval(n, n); x.fillStyle = harc; x.fillRect(0, 0, n, n); y.fillStyle = "#5a5a5a"; y.fillRect(0, 0, n, n);
  for (let i = 0; i < 16000; i++) { const a = r(), X = r() * n, Y = r() * n, q = 1 + r() * 3; x.fillStyle = a < 0.45 ? "rgba(70,40,32,.16)" : a < 0.8 ? "rgba(230,190,170,.14)" : "rgba(200,196,186,.22)"; x.fillRect(X, Y, q, q); y.fillStyle = a < 0.5 ? "rgba(30,30,30,.3)" : "rgba(130,130,130,.3)"; y.fillRect(X, Y, q, q); }
  lekele(x, n, n, tohum + 1, 0.2);
  const H = Array.from({ length: sira }, () => 0.6 + r() * 0.8), top = H.reduce((a, b) => a + b); let Y0 = 0;
  for (const hh of H) { const h = (hh / top) * n; let X = 0; const bas = r() * n; while (X < n - 14) { let w = (w0 + (w1 - w0) * r() ** 1.5) * 256; if (n - X - w < w0 * 200) w = n - X; if (r() < bos) { X += w * 0.5; continue; }
      const q = 2.5 + r() * 4, sh = h * (kes ? 0.86 + r() * 0.16 : 0.76 + r() * 0.3), dy = (h - sh) * (r() - 0.2) + (r() - 0.5) * 5, m = kes ? 26 : 11, us = kes ? 0.14 : 0.42, N = []; for (let i = 0; i < m; i++) { const a = (i / m) * 6.2832 + 0.2, C = Math.cos(a), D = Math.sin(a), e = kes ? 0.955 + r() * 0.055 : 0.9 + r() * 0.14; N.push([Math.sign(C) * Math.abs(C) ** us * (w / 2 - q) * e, Math.sign(D) * Math.abs(D) ** us * (sh / 2 - q) * e]); }
      const cx = bas + X + w / 2, cy = Y0 + dy + sh / 2, t = tas[(r() * tas.length) | 0], ay = 0.86 + r() * 0.26, ben = Array.from({ length: kes ? 90 : 9 }, () => [(r() - 0.5) * w, (r() - 0.5) * sh, kes ? 0.6 + r() ** 4 * 5 : 2 + r() * 9, r()]);
      for (const ox of [0, -n]) for (const oy of [0, -n, n]) { const px = cx + ox, py = cy + oy; if (px + w < 0 || px - w > n || py + sh < 0 || py - sh > n) continue; const yol = (X_, e) => { X_.beginPath(); for (let i = 0; i <= m; i++) { const a = N[i % m], b = N[(i + 1) % m]; X_.quadraticCurveTo(px + a[0] * e, py + a[1] * e, px + ((a[0] + b[0]) / 2) * e, py + ((a[1] + b[1]) / 2) * e); } X_.closePath(); };
        x.save(); x.translate(1, 2); yol(x, 1.03); x.fillStyle = kes ? "rgba(70,54,40,.22)" : "rgba(52,32,27,.45)"; x.fill(); x.restore(); yol(x, 1); x.fillStyle = t; x.fill(); x.save(); x.clip(); x.fillStyle = ay > 1 ? `rgba(255,250,240,${(ay - 1) * 1.2})` : `rgba(40,34,30,${(1 - ay) * 1.4})`; x.fillRect(px - w, py - sh, 2 * w, 2 * sh); for (const [a, b, z, g] of ben) { x.fillStyle = g < 0.5 ? "rgba(60,50,44,.2)" : g < 0.8 ? "rgba(240,234,222,.2)" : "rgba(96,104,76,.22)"; x.beginPath(); x.ellipse(px + a, py + b, z * 1.5, z * 0.7, g * 3, 0, 7); x.fill(); } x.restore();
        yol(y, 1); y.fillStyle = "#a8a8a8"; y.fill(); yol(y, kes ? 0.97 : 0.86); y.fillStyle = `rgb(${190 + ay * 40 | 0},${190 + ay * 40 | 0},${190 + ay * 40 | 0})`; y.fill(); for (const [a, b, z, g] of ben) { y.fillStyle = g < 0.6 ? "rgba(110,110,110,.35)" : "rgba(250,250,250,.2)"; y.beginPath(); y.ellipse(px + a * 0.7, py + b * 0.7, z, z * 0.6, g * 3, 0, 7); y.fill(); } }
      X += w; } Y0 += h; }
  return [c, k];
}
