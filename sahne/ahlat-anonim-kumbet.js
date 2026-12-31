// ANONİM KÜMBET (Ahlat): kesik köşeli kare gövde, alçak sekizgen kuşak, sekiz kenarlı taş külah.
// Dayanak: Commons'taki tek fotoğraf (Volker Höhfeld, 1991, CC BY-SA 4.0). Kamerası çözüldü, ön yüzün taş sıraları ölçüldü.
// Var olan: iki demirli pencereli yüz, kemer aynaları, sarı levha, kesik köşeler, kuşak, külah, tahta peyke ve iki sandalye, ağaçlar.
// Tahmin: yönü (güney sayıldı), öteki üç yüz (sade taş), külahın dalların arkasında kalan ucu.
// Çizilmeyen: kemer aynalarındaki dönen dilimli kabartma (düz yuvarlak bırakıldı) ve levhanın okunmayan yazısı.
import { cevre30 } from "./bulut-d-cevre30.js";
import { cubuk } from "./hudayi.js";
import { kar, PI } from "./cimcime-ortak.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { D4, kapa, duvarSil } from "./vezir-ortak.js";
import { kesikKumbet, kut, otlar } from "./bulut-d-ahlat.js";
import { tasKab } from "./bulut-d-tas32.js";
import { mkMalzeme, R, S0, ILK, SON, BLOK } from "./ahlat-anonim-kumbet-doku.js";

const S = S0, T = 0.414 * S, HK = 5.59, HE = 6.59, HA = 13.24, uv = [0, 0, 1, 0, 1, 1, 0, 1], yum = (t) => { const q = Math.min(1, Math.max(0, t)); return q * q * (3 - 2 * q); };
// Pencereler: açıklık, niş, taş, yuvarlak
const PE = [{ u0: -1.91, u1: -1.18, h0: 1.24, h1: 2.37, n0: -2.02, n1: -1.08, y: 2.42, t: 2.83, s: [-2.15, -1.0, 2.36, 2.94], m: [-1.56, 2.6, 0.2] }, { u0: 1.23, u1: 1.95, h0: 1.28, h1: 2.42, n0: 1.14, n1: 2.03, y: 2.46, t: 2.86, s: [0.95, 2.17, 2.4, 2.95], m: [1.57, 2.63, 0.19] }];
const nis = (p, n = 16) => { const m = (p.n0 + p.n1) / 2, q = (p.n1 - p.n0) / 2; return [[p.n0, p.h0], [p.n1, p.h0], ...Array.from({ length: n + 1 }, (_, i) => { const f = (i / n) * PI; return [m + Math.cos(f) * q, p.y + Math.sin(f) * (p.t - p.y)]; })]; };
export function ahlatAnonimKumbet(Sh) {
  const X = eksen(Sh, [0, 0], 180, [6, 6], 0.02), { ab, W, P, g } = X, cep = !!Sh.cep, ham = X.yer, uz = (a, b) => Math.max(0, Math.hypot(a, b) - 7);
  const Zd = (a, b) => { const q = yum(uz(a, b) / 10), y = 0.03 * Math.sin(a * 0.9) * Math.sin(b * 0.8); return y + (Sh.ham(...P(a, b)) - g + 0.05 - y) * q; };
  X.yer = (x, y, h) => { const [a, b] = ab(x, y), q = uz(a, b); return q > 11 ? ham(x, y, h) : g + Zd(a, b) - 0.35 * yum((11 - q) / 2); };
  const o = sahneO(Sh, X, {
    merkez: P(0, 0), yari: 6, tepe: 13.6, vakit: "ogle", icKat: g, icMalzeme: () => mkMalzeme(Sh.cep), hedefKay: [0, 0], bakisAyar: { u: -0.18, e: 0.05, d: 19.5, dik: { s: -0.1, e: 0.06, d: 28 } }, yayDar: [-8, 8], alttan: 1,
    serbest: (x, y) => { const [a, b] = ab(x, y); if (Math.abs(a) < S + 0.4 && Math.abs(b) < S + 0.4) return false; if (a > -1 && a < 3.4 && b > 0 && b < 5.3) return false; return Math.hypot(a, b) < 17 ? true : undefined; },
    dolu: [X.pol([[-S, -S], [S, -S], [S, S], [-S, S]])], sil: (q) => { const [a, b] = ab(...q.m); return Math.hypot(a, b) < 9; }, alan: [], agac: [["cinar", ...P(-9.5, -1), 1.15], ["cinar", ...P(-8, -8), 1.2], ["cinar", ...P(-1.5, -11.5), 1.25], ["cinar", ...P(6.5, -10), 1.2], ["cinar", ...P(9.5, -3.5), 1.05], ["cinar", ...P(12.5, -9), 1.1], ["cinar", ...P(-14, -5), 1.1], ["cinar", ...P(-12.5, -12), 1.2]], yuru: [...P(-1, 14), ...P(0, 9)]
  });
  o.ziyaret = () => [
    { yol: [W(-5.5, 16.5, Zd(-5.5, 16.5) + 1.65), W(-4.2, 14, Zd(-4.2, 14) + 1.65)], bak: W(0, 0, 5.2), ad: "Anonim Kümbet", yazi: "Kitabesi bulunmadığı için kimin için yapıldığı bilinmiyor; bu yüzden adsız anlamında anonim denir. Kare gövdenin köşeleri kesilerek sekiz kenara dönülür, üstünü taş bir külah örter." },
    { yol: [W(-1.2, 9, 1.65), W(-1.3, 6.9, 1.65)], bak: W(-1.3, 3.95, 2.1), ad: "Pencereler", yazi: "İki pencerenin üstünde yuvarlak kabartmalı sığ kemerler vardır. Kabartmanın dilimleri ile yandaki sarı levhanın yazısı çizilmedi; ikisi de düz bırakıldı. İçerisi fotoğraflarda görünmez." },
    { yol: [W(5.5, 10.5, Zd(5.5, 10.5) + 1.65), W(6.3, 9.0, Zd(6.3, 9) + 1.65)], bak: W(2.2, 1.8, 5.0), ad: "Köşe ve kuşak", yazi: "Kesik köşenin üstünde alçak bir sekizgen kuşak, onun üstünde külahın saçağı görülür. Yalnız bu yüzü gösteren fotoğraf bulunduğu için öteki yüzler sade taş bırakıldı; kapının hangi yanda olduğu bilinmiyor." }
  ];
  o.insan = () => []; duvarSil(Sh, (x, y) => { const [a, b] = ab(x, y); return Math.hypot(a, b) < 12; }); takimla(Sh, "mk", o, R.kesik, R.kesik, 3720); const { r, T_: K } = o, { Y, pano, yanlar } = K;
  const cub = (p, q, kal, c, n = 6) => cubuk(Sh, "mkDuzB", p, q, kal, c, n);

  const kabaOn = (N, H1, bos) => { const sn = (h) => (h <= H1 ? S : S - ((S - T) * (h - H1)) / (HK - H1)) - 0.16, L = []; for (const [h0, h1, D] of BLOK) for (const [a, b] of D) { let P = [[Math.max(a, -sn(h1)), Math.min(b, sn(h1))]]; for (const [p, q, c, d] of bos) if (h0 < d - 0.03 && h1 > c + 0.03) P = P.flatMap(([u, v]) => (u < q && v > p ? [[u, p - 0.01], [q + 0.01, v]] : [[u, v]])); for (const [u, v] of P) if (v - u > 0.1) L.push([u, v, h0, h1]); }
    tasKab(Y("On"), N, L, (u, h) => [(u + S) / (2 * S), (h - ILK) / (SON - ILK)], R.tas, r, { d: [0.004, 0.032], e: 0.01, pah: 0.02 }); }; // ön yüzün taşları ayrı ölçüde taşar
  function turbe() {
    const { yuz: [N] } = kesikKumbet(K, { px: "mk", W, S, T, h0: ILK, h1: 3.24, HK, HE, HA, e: 0.16, ILK, SON, tas: R.tas, kesik: R.kesik, kulah: R.kulah, delik: PE.map((p) => nis(p)) });
    kabaOn(N, 3.24, PE.map((p) => p.s.slice(0, 2).concat([p.h0 - 0.02, p.s[3]])));
    for (const p of PE) {
      const L = nis(p), m = (p.u0 + p.u1) / 2, d = -0.1, pe = D4(p.u0, p.u1, p.h0, p.h1); yanlar("mkTas", N, kapa(L), 0.02, d, kar(R.sove, 0.8)); pano("mkTas", N, L, d, R.sove, (u, h) => [u, h], [pe]);
      { const [a, b, c, e] = p.s, U = L.filter(([, h]) => h >= p.y - 1e-6), q = [[a, c], [p.n0, c], [p.n0, p.y], ...U.slice().reverse().filter(([u]) => u > p.n0 + 1e-3 && u < p.n1 - 1e-3), [p.n1, p.y], [p.n1, c], [b, c], [b, e], [a, e]]; pano("mkTas", N, q, 0.045, R.sove, (u, h) => [u, h]); yanlar("mkTas", N, kapa([[a, c], [b, c], [b, e], [a, e]]), 0.045, 0, kar(R.sove, 0.7)); }
      { const [cu, ch, q] = p.m, n = 36, D = (s) => Array.from({ length: n }, (_, i) => [cu + Math.cos((i / n) * 2 * PI) * q * s, ch + Math.sin((i / n) * 2 * PI) * q * s]); pano("mkTas", N, D(1), d + 0.07, kar(R.sove, 1.02), (u, h) => [u + 0.3, h]); yanlar("mkTas", N, kapa(D(1)), d + 0.07, d, kar(R.sove, 0.65)); ag(Y("Tas"), (i, j) => { const f = (i / n) * 2 * PI, t = (j / 6) * PI, e = q - 0.02 + 0.018 * Math.cos(t); return N(cu + Math.cos(f) * e, ch + Math.sin(f) * e, d + 0.07 + 0.02 * Math.sin(t)); }, n, 6, () => kar(R.sove, 1.08), (i, j) => [i / 20, j / 20]); }
      yanlar("mkTas", N, kapa(pe), d, -0.55, kar(R.sove, 0.62)); pano("mkDuzB", N, pe, -0.55, R.kara); const c = kar(R.demir, 0.8), x = (i) => p.u0 + ((p.u1 - p.u0) * i) / 4, y = (j) => p.h0 + ((p.h1 - p.h0) * j) / 6; for (let i = 1; i < 4; i++) cub(N(x(i), p.h0, -0.2), N(x(i), p.h1, -0.2), 0.011, c); for (let j = 1; j < 6; j++) { cub(N(p.u0, y(j), -0.2), N(p.u1, y(j), -0.2), 0.011, c); for (let i = 1; i < 4; i++) kut(Y("DuzB"), N, x(i) - 0.02, x(i) + 0.02, y(j) - 0.02, y(j) + 0.02, -0.22, -0.18, kar(c, 1.2)); }
      kut(Y("Tas"), N, p.u0 - 0.1, p.u1 + 0.25, p.h0 - 0.2, p.h0, -0.1, 0.04, kar(R.sove, 0.95));
    }
    kut(Y("DuzB"), N, 2.24, 2.87, 2.2, 2.64, 0.005, 0.045, R.levha);
  }
  function esya() {
    const t = (i) => R.tahta[i % 3], N = (u, h, d) => W(u, S + d, h), y = Y("DuzB"), z = 0.02; for (let i = 0; i < 4; i++) kut(y, N, -0.85, 1.45, 0.42 + z, 0.465 + z, 0.22 + i * 0.1, 0.31 + i * 0.1, kar(t(i), 0.9 + 0.1 * r())); for (const u of [-0.72, 1.32]) { for (const d of [0.25, 0.55]) kut(y, N, u - 0.035, u + 0.035, -0.05, 0.42 + z, d - 0.03, d + 0.03, t(1)); kut(y, N, u - 0.03, u + 0.03, 0.34, 0.42, 0.25, 0.55, t(1)); cub(N(u, 0.08, 0.4), N(u + (u < 0 ? 0.32 : -0.32), 0.42, 0.4), 0.022, t(0)); }
    for (const [u, e] of [[1.86, 0], [2.34, 0.05]]) { const d0 = 0.28 + e, d1 = 0.68 + e; for (const s of [-0.18, 0.18]) { kut(y, N, u + s - 0.02, u + s + 0.02, -0.05, 0.92, d0 - 0.02, d0 + 0.02, t(0)); kut(y, N, u + s - 0.02, u + s + 0.02, -0.05, 0.45, d1 - 0.02, d1 + 0.02, t(0)); kut(y, N, u + s - 0.012, u + s + 0.012, 0.2, 0.235, d0, d1, t(1)); } kut(y, N, u - 0.21, u + 0.21, 0.44, 0.475, d0 - 0.02, d1 + 0.03, t(2)); for (const h of [0.6, 0.72, 0.84]) kut(y, N, u - 0.18, u + 0.18, h, h + 0.06, d0 - 0.012, d0 + 0.012, t(2)); kut(y, N, u - 0.18, u + 0.18, 0.2, 0.235, d1 - 0.012, d1 + 0.012, t(1)); }
  }
  function cevre() {
    const e = 17.5, n = 60; ag(Y("Cim"), (i, j) => { const a = e - (2 * e * i) / n, b = -e + (2 * e * j) / n; return W(a, b, Zd(a, b)); }, n, n, (i, j) => { const q = 0.9 + 0.1 * Math.sin(i * 0.8 + j * 0.5); return [q, q, q]; }, (i, j) => [(e - (2 * e * i) / n) / 2.6, (-e + (2 * e * j) / n) / 2.6]);
    const yb = (a) => 10.6 - 0.12 * a + 0.4 * Math.sin(a * 0.4), m = 60; ag(Y("Toprak"), (i, j) => { const a = 17 - (34 * i) / m, w = 1.25 + 0.25 * Math.sin(a * 1.3), b = yb(a) + (j / 4 - 0.5) * 2 * w; return W(a, b, Zd(a, b) + 0.03 * Math.sin((j / 4) * PI) - (j % 4 ? 0 : 0.03)); }, m, 4, () => [1, 1, 1], (i, j) => [(17 - (34 * i) / m) / 2.6, j * 0.25]);
    const M = cep ? 0.2 : 1; otlar(K, W, Zd, r, 42000 * M, (q) => { const f = q() * 6.28, l = 16.5 * Math.sqrt(q()), a = Math.cos(f) * l, b = Math.sin(f) * l; if ((Math.abs(a) < S + 0.05 && Math.abs(b) < S + 0.05) || Math.abs(b - yb(a)) < 1.15) return null; const dip = Math.max(Math.abs(a), Math.abs(b)) < S + 0.8; return [a, b, (dip ? 0.12 : 0.05) + (dip ? 0.35 : 0.13) * q()]; }, [...R.ot, ...R.kuru]);
  }
  o.yap = () => { turbe(); esya(); cevre(); bosalt(Sh, o, [[-16.5, 16.5, -16.5, 16.5]]); };
  return cevre30(Sh, o, "ahlat-anonim-kumbet");
}
