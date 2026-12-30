// Beşinci turun açık kabir ve hazire modellerinde ortak araçlar: kabartmalı mezar taşı levhası, sütun taş, başlıklar, çimen, süsen, demir parmaklık.
// Taş yüzündeki okunamayan yazının yerine sıra sıra dal bezemesi konur; harfe benzer iz yoktur.
import { cubuk } from "./hudayi.js";
import { kar, PI } from "./cimcime-ortak.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { orgu } from "./surici-orgu.js";
import { tuval, rasgele } from "./dokular.js";
import { eskit } from "./bursa-ortak.js";
import { dalBezeme, mermerT, gurCali } from "./bulut-a-ortak.js";

// Kabartma yüz: n sıra dal bezemesi, aralarında ince silme; üstte alınlık çiçeği. koyu: gölge, acik: kabartma rengi
export const satirT = (n, th, { w = 512, h = 1024, zemin = "#dedcd6", golge = "rgba(92,90,84,.75)", acik = "#efeee9", ust = 0.2, alt = 0.2, cizgi = true, alin = true } = {}) => { const [c, x] = tuval(w, h); x.drawImage(mermerT(th, { sik: 40, koyu: 0.1 }), 0, 0, w, h); x.globalAlpha = 0.45; x.fillStyle = zemin; x.fillRect(0, 0, w, h); x.globalAlpha = 1; const a = h * ust, s = (h * (1 - ust - alt)) / n; for (let i = 0; i <= n; i++) { const y = a + i * s; if (cizgi) { x.fillStyle = golge; x.fillRect(w * 0.06, y + 3, w * 0.88, 4); x.fillStyle = acik; x.fillRect(w * 0.06, y - 4, w * 0.88, 7); } if (i < n) dalBezeme(x, w / 2, y + s / 2, w * 0.4, Math.min(s * 0.72, w * 0.2), golge, acik); } if (alin) dalBezeme(x, w / 2, a * 0.62, w * 0.2, Math.min(a * 0.5, w * 0.16), golge, acik); eskit(c, x, th + 3, 0.12); return c; };

// Levha biçimleri: [0..1] x [0..1], sol alttan saat yönünün tersine
const yay = (f, n = 14) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
export const BICIM = {
  duz: () => [[0, 0], [1, 0], [1, 1], [0, 1]],
  sivri: () => [[0, 0], [1, 0], [1, 0.82], [0.93, 0.84], [0.5, 1], [0.07, 0.84], [0, 0.82]],
  kas: () => [[0, 0], [1, 0], ...yay((t) => [1 - 0.5 * t, 0.8 + 0.2 * (t < 0.62 ? Math.sin((t / 0.62) * PI * 0.5) * 0.72 : 0.72 + 0.28 * ((t - 0.62) / 0.38) ** 1.7)]), ...yay((t) => [0.5 - 0.5 * t, 0.8 + 0.2 * (1 - t < 0.62 ? Math.sin(((1 - t) / 0.62) * PI * 0.5) * 0.72 : 0.72 + 0.28 * ((0.38 - t) / 0.38) ** 1.7)]).slice(1)],
  yuvarlak: () => [[0, 0], [1, 0], ...yay((t) => [0.5 + 0.5 * Math.cos(t * PI), 0.84 + 0.16 * Math.sin(t * PI)], 18)],
  dilim: () => [[0, 0], [0.98, 0], [0.98, 0.8], ...yay((t) => { const f = t * PI, k = 1 + 0.05 * Math.abs(Math.sin(f * 4.5)); return [0.5 + 0.5 * k * Math.cos(f), 0.8 + 0.19 * k * Math.sin(f)]; }, 40), [0.02, 0.8]],
  barok: () => { const K = [[0.86, 0], [0.97, 0.05], [0.93, 0.13], [1, 0.22], [0.95, 0.32], [1, 0.42], [0.95, 0.52], [1, 0.6], [0.92, 0.68], [0.76, 0.74], [0.82, 0.8], [0.93, 0.85], [0.9, 0.91], [0.72, 0.95], [0.6, 0.98]], G = []; for (let i = 0; i < K.length - 1; i++) for (let j = 0; j < 4; j++) { const t = j / 4, s = t * t * (3 - 2 * t); G.push([K[i][0] + (K[i + 1][0] - K[i][0]) * s, K[i][1] + (K[i + 1][1] - K[i][1]) * t]); } G.push(K.at(-1)); return [...G, ...G.map(([u, h]) => [1 - u, h]).reverse()]; },
  dalgali: () => { const G = [[0.94, 0]]; for (let i = 1; i <= 30; i++) G.push([0.95 + 0.05 * Math.abs(Math.sin((i / 30) * PI * 7)), (i / 30) * 0.88]); G.push([0.86, 0.93], [0.7, 0.965], [0.66, 1]); return [...G, ...G.map(([u, h]) => [1 - u, h]).reverse()]; }
};
// Levha taş. V(a, b, h); y: yüzün baktığı yön (0 = bakana, radyan, sağa artar); w0: dipteki en oranı; yuz: ön yüz malzemesi (doku bir kez kaplar)
export function levhaTas(T, V, [a, b, z], { w, H, e = 0.08, y = 0, tip = "sivri", ad, yuz, c, w0 = 1, eg = 0 }) {
  const D = [Math.cos(y), -Math.sin(y)], N = [Math.sin(y), Math.cos(y)], M = (u, h, d = 0) => V(a + D[0] * u + N[0] * (d + eg * h), b + D[1] * u + N[1] * (d + eg * h), z + h), K = BICIM[tip]().map(([u, h]) => [(u - 0.5) * w * (w0 + (1 - w0) * Math.min(1, h * 1.2)), h * H]), G = K.map(([u, h]) => [-u, h]).reverse(), A = (u, h, d = 0) => M(-u, h, d);
  T.pano(yuz || ad, M, K, e / 2, yuz ? [1, 1, 1] : c, yuz ? (u, h) => [u / w + 0.5, h / H] : undefined); T.pano(ad, A, G, e / 2, kar(c, 0.92)); T.yanlar(ad, M, [...K, K[0]], e / 2, -e / 2, kar(c, 0.9)); return M;
}
// Dönel başlıklar ve sütun; hepsi (a, b) ekseninde, z kotundan başlar
export const BAS = {
  kure: (r) => [[r * 0.5, 0], [r * 0.46, r * 0.35], [r * 0.62, r * 0.5], [r * 0.92, r * 0.72], [r, r * 1.05], [r * 0.93, r * 1.4], [r * 0.7, r * 1.68], [r * 0.35, r * 1.8], [0.001, r * 1.83]],
  mantar: (r) => [[r * 0.45, 0], [r * 0.42, r * 0.4], [r * 0.95, r * 0.55], [r, r * 0.75], [r * 0.8, r * 1.0], [r * 0.4, r * 1.2], [r * 0.12, r * 1.36], [0.001, r * 1.4]],
  fes: (r) => [[r * 0.6, 0], [r * 0.6, r * 0.3], [r * 0.9, r * 0.34], [r * 1.0, r * 1.25], [r * 0.97, r * 1.33], [r * 0.2, r * 1.36], [0.001, r * 1.36]],
  dede: (r) => [[r * 0.55, 0], [r * 0.5, r * 0.25], [r * 0.95, r * 0.4], [r, r * 0.6], [r * 0.93, r * 0.95], [r * 0.9, r * 1.15], [r * 0.72, r * 1.75], [r * 0.45, r * 2.1], [0.001, r * 2.2]]
};
export const baslik = (S, ad, p, z, tip, r, c, n = 26) => S.torna(ad, p, BAS[tip](r).map(([q, h]) => [q, z + h]), S.cep ? 14 : n, c);
// Eğik (dört köşe kaide + sekiz köşe ya da yuvarlak) sütun taş
export const sutunTas = (S, ad, p, z, H, r0, r1, c, n = 26) => S.torna(ad, p, [[r0, z - 0.05], [r0, z], [r1, z + H]], S.cep ? 12 : n, c);
// Çimen: nerede(r) → [a, b] ya da null
export const cimen = (S, ad, V, n, nerede, r, L, [k0, k1] = [0.03, 0.09], zz = () => 0) => { const N = S.cep ? Math.round(n * 0.22) : n; for (let i = 0; i < N; i++) { const q = nerede(r); if (q) ot(S.b(ad), V(q[0], q[1], zz(...q)), k0 + r() * (k1 - k0), r, L, 4); } };
// Uçları mızraklı demir parmaklık: M(u, h, d)
export function mizrakli(S, ad, M, u0, u1, h0, h1, { ara = 0.13, q = 0.007, c, kusak = [0.12, 0.86], uc = 0.09, d = 0 }) { const n = Math.max(1, Math.round((u1 - u0) / ara)), Y = S.b(ad); for (const k of kusak) { const h = h0 + (h1 - h0) * k; cubuk(S, ad, M(u0, h, d), M(u1, h, d), q * 1.6, c, 5); } for (let i = 0; i <= n; i++) { const u = u0 + ((u1 - u0) * i) / n; cubuk(S, ad, M(u, h0, d), M(u, h1, d), q, c, S.cep ? 4 : 6); const w = q * 2.6; for (const [e, f] of [[1, 0], [0, 1]]) for (const s of [1, -1]) { const P = (k, h) => M(u + e * k * w * s, h1 + h, d + f * k * w * s); Y.dort(P(0, 0), P(1, uc * 0.3), P(0, uc), P(-1, uc * 0.3), [0, 0, 0.02, 0, 0.02, 0.02, 0, 0.02], c); } } }
export const G_ = (S, ad, P, g, r) => (a, b, z, q, h, n, K, by) => gurCali(S, ad, P(a, b), g + z, { R: q, H: h, n: S.cep ? Math.max(2, n >> 2) : n, L: K, r, boy: by });
// Yamalı moloz örgü: yüz rastgele bölünür, her göze bir taş konur (düzenli sıra görünmez). EN, BOY: en büyük taş
export function yamaOrgu(T, M, u0, u1, h0, h1, { EN = 0.5, BOY = 0.3, kucuk = 0.35, enAz = 0.035, K, harc, ...ek }) { const { Y, r, cep } = T, bol = (a, b, c, d) => { const w = b - a, h = d - c, A = w * h; if (w > EN || h > BOY || (r() < kucuk && A > enAz)) { const k = 0.34 + r() * 0.32; if (w / EN > (h / BOY) * (0.75 + r() * 0.5)) { bol(a, a + w * k, c, d); bol(a + w * k, b, c, d); } else { bol(a, b, c, c + h * k); bol(a, b, c + h * k, d); } return; } orgu(Y("Tas"), Y("Harc"), M, { u0: a, u1: b, h0: c, h1: d, boy: [3, 3.1], en: [3, 3.1], g: 0.007, kose: 0.024, oyn: 0.009, pah: 0.01, kal: [0, 0.012], dip: -0.006, K, harc, r, ince: !cep, ara: 0.24, ...ek }); }; for (let u = u0; u < u1 - 1e-6; ) { const w = u1 - u < 1.6 ? u1 - u : 0.9 + r() * 0.4; bol(u, u + w, h0, h1); u += w; } }
// Düz, gri kabuk: ince yatay çizgiler, dikey hafif lekeler
export const kabukT = () => { const n = 1024, [c, x] = tuval(n), r = rasgele(83); x.fillStyle = "#b3a79d"; x.fillRect(0, 0, n, n); for (let i = 0; i < 500; i++) { const X = r() * n, Y = r() * n, w = 20 + r() * 70, h = 60 + r() * 220; x.fillStyle = r() < 0.5 ? "rgba(214,204,194,.07)" : "rgba(96,80,72,.07)"; for (const k of [-n, 0, n]) { x.beginPath(); x.ellipse(X + k, Y, w, h, 0, 0, 7); x.fill(); } } for (let i = 0; i < 9000; i++) { const X = r() * n, Y = r() * n, w = 6 + r() * 46; x.fillStyle = r() < 0.62 ? `rgba(84,70,62,${0.08 + r() * 0.2})` : "rgba(226,218,208,.16)"; x.fillRect(X, Y, w, 1 + r() * 2.4); } eskit(c, x, 85, 0.1); return c; };
// Eğri gövde ve dal: L = [[a, b, h, yarıçap]..], yumuşak eğriyle birleşir
export const govdeCiz = (S, ad, V, c0) => (L, c = c0, kn = 14) => { const m = S.cep ? 2 : 5, Q = []; for (let i = 0; i < L.length - 1; i++) { const [p0, p1, p2, p3] = [L[Math.max(0, i - 1)], L[i], L[i + 1], L[Math.min(L.length - 1, i + 2)]]; for (let j = i ? 1 : 0; j <= m; j++) { const s = j / m; Q.push([0, 1, 2, 3].map((n) => 0.5 * (2 * p1[n] + (p2[n] - p0[n]) * s + (2 * p0[n] - 5 * p1[n] + 4 * p2[n] - p3[n]) * s * s + (3 * p1[n] - p0[n] - 3 * p2[n] + p3[n]) * s ** 3))); } } const y = S.b(ad), k = S.cep ? 8 : kn; for (let i = 1; i < Q.length; i++) { const A = Q[i - 1], B2 = Q[i]; for (let j = 0; j < k; j++) { const f = (n) => (n / k) * 2 * PI, N = ([a, b, z, q], n) => { const w = q * (1 + 0.05 * Math.sin(3 * f(n) + z * 0.8)); return V(a + Math.cos(f(n)) * w, b + Math.sin(f(n)) * w, z); }; y.dort(N(A, j), N(A, j + 1), N(B2, j + 1), N(B2, j), [(j / k) * 1.2, A[2] / 1.4, ((j + 1) / k) * 1.2, A[2] / 1.4, ((j + 1) / k) * 1.2, B2[2] / 1.4, (j / k) * 1.2, B2[2] / 1.4], c); } } };
