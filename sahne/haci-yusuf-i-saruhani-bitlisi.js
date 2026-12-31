// HACI YUSUF-İ SARUHANÎ TÜRBESİ (Bitlis): yamaca yaslanan, düz damlı küçük taş yapı; yanındaki basamaktan kapısına çıkılır.
// Dayanak: Commons'taki tek fotoğraf (Dosseman, CC BY-SA 4.0), sağ ön köşeden. Kamerası çözüldü.
// Var olan: uzun yüz, kapılı yüz, saçak, dökülmüş badana, boş levha, basamaklar, taş istinat duvarı, arkadaki beşik çatılı taş yapı, fidanlar.
// Tahmin: yönü (haritadaki 5,0 × 3,8 m'lik dikdörtgen ve yamacın eğimi), öteki iki yüz (sade taş), arkadaki yapının görünmeyen yanları.
// Ölçü birimi: fotoğraf çözümünün birimi; k ile metreye çevrilir. (0,0) ön köşe, a sağa, b öne; h = 0 basamağın hizası.
import { cevre30 } from "./bulut-d-cevre30.js";
import { cubuk } from "./hudayi.js";
import { kar, PI } from "./cimcime-ortak.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { D4, kapa, duvarSil } from "./vezir-ortak.js";
import { obek } from "./bulut-d-bursa.js";
import { kut, otlar } from "./bulut-d-ahlat.js";
import { tasKab, diz } from "./bulut-d-tas32.js";
import { hjMalzeme, R, ALT, UST, DZ } from "./haci-yusuf-i-saruhani-bitlisi-doku.js";

const k = 0.74, L = 7, B = 4.6, HS = 5.43, C = 0.17, KP = { u0: 1.98, u1: 2.76, h0: 1.18, h1: 3.08 }, yum = (t) => { const q = Math.min(1, Math.max(0, t)); return q * q * (3 - 2 * q); };
export function haciYusufSaruhani(Sh) {
  const X = eksen(Sh, [0, 0], 151, [8, 8], 1.2), { g } = X, P = (a, b) => X.P((a + 3.5) * k, (b + 2.3) * k), W = (a, b, h) => X.W((a + 3.5) * k, (b + 2.3) * k, h * k), ab = (x, y) => { const [a, b] = X.ab(x, y); return [a / k - 3.5, b / k - 2.3]; }, cep = !!Sh.cep, ham = X.yer;
  const uz = (a, b) => Math.max(-11 - a, a - 9, -8 - b, b - 9, 0);
  const duz = (a, b) => { const arka = yum((-B - b) / 1.2) * 3.6, sag = yum((a - 3.95) / 0.25) * yum((1.2 - b) / 0.35), ara = yum((a + 0.1) / 0.2) * yum((1.9 - b) / 1.6); return Math.max(-2.0 + arka * (0.6 + 0.4 * yum((a + 9) / 6)), -2.0 + sag * (4.15 + 0.1 * (a - 4)), a < 4 ? -2.0 + ara * 1.85 : -2); };
  const Zd = (a, b) => { const q = yum(uz(a, b) / 7), t = (Sh.ham(...P(a, b)) - g) / k + 0.1, z = Math.max(duz(a, b), b > 0 && !(a > 1.9 && a < 3.95 && b < 1.6) ? Math.min(t, -0.55) : -9); return z + (t - z) * q; };
  X.yer = (x, y, h) => { const [a, b] = ab(x, y), q = uz(a, b); return q > 7.5 ? ham(x, y, h) : g + (Zd(a, b) - 0.5 * yum((7.5 - q) / 2)) * k; };
  const icinde = (a, b) => uz(a, b) < 7.5;
  const o = sahneO(Sh, X, {
    merkez: X.P(0, 0), yari: 4.5, tepe: 6.2, vakit: "ogle", icKat: g, icMalzeme: () => hjMalzeme(Sh.cep), hedefKay: [0, 0], bakisAyar: { u: 0.72, e: 0.03, d: 11.8, dik: { s: 0.7, e: 0.05, d: 15 } }, yayDar: [-5, 2], alttan: 1,
    kamBos: (x, y) => { const [a, b] = ab(x, y); return b > 2.2 ? g + (Zd(a, b) + 1.9) * k : undefined; },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (a > -L - 0.6 && a < 0.6 && b > -B - 0.6 && b < 0.6) return false; if (a > 0 && a < 4.3 && b < 4.4 && b > -5) return false; if (a > 3.5 && b < 2.4 && b > 0.8) return false; return icinde(a, b) ? true : undefined; },
    dolu: [], sil: (q) => { const [a, b] = ab(...q.m); return a > -L - 2 && a < 5 && b > -B - 2 && b < 3; }, alan: [], agac: [["cinar", ...P(-4.5, -9.5), 1.15], ["cinar", ...P(-9.5, -8), 0.8], ["cinar", ...P(8, -6), 0.8], ["cinar", ...P(3.5, -12), 0.8]], yuru: [...P(5, 12), ...P(4, 8)]
  });
  o.ziyaret = () => [
    { yol: [W(8.4, 9.6, Zd(8.4, 9.6) + 2.25), W(6.8, 8, Zd(6.8, 8) + 2.25)], bak: W(-1, -0.5, 2.2), ad: "Hacı Yusuf-i Saruhanî", yazi: "Yamaca yaslanan, düz damlı küçük bir taş yapı. Yalnız bu köşeden çekilmiş fotoğrafı bulunduğu için arka ve sol yüzler sade bırakıldı. Yeri ve yönü de yaklaşıktır." },
    { yol: [W(2.9, 3.6, -1.1 + 2.25), W(2.9, 1.0, 0.1 + 2.25)], bak: W(0, -2.3, 2.1), ad: "Kapı", yazi: "Basamaklar, taş duvarın yanından kapıya çıkar. Kapının içerisi fotoğraflarda görünmediği için çizilmedi; ziyaret burada biter." },
    { yol: [W(-2.0, 6.4, Zd(-2, 6.4) + 2.25), W(-1.3, 5.2, Zd(-1.3, 5.2) + 2.25)], bak: W(-1.0, 0, 2.2), ad: "Levha", yazi: "Badanalı duvardaki küçük yeşil levhanın yazısı fotoğrafta okunmadığı için boş bırakıldı. Kaynağa göre Hacı Yusuf-i Saruhanî, Abdurrahman-ı Tâğî’nin halifelerinden bir müderristir ve 1873’te vefat etmiştir." }
  ];
  o.insan = () => []; duvarSil(Sh, (x, y) => { const [a, b] = ab(x, y); return uz(a, b) < 4; }); takimla(Sh, "hj", o, R.ust, R.ust, 3820); const { r, T_: K } = o, { Y, pano, yanlar } = K;
  const cub = (p, q, kal, c, n = 6) => cubuk(Sh, "hjDuzB", p, q, kal, c, n);
  const N = [(u, h, d = 0) => W(u, d, h), (u, h, d = 0) => W(d, -u, h), (u, h, d = 0) => W(-u, -B - d, h), (u, h, d = 0) => W(-L - d, u, h)], uh = (h) => (h - ALT) / (UST - ALT);

  function yapi() {
    const pe = D4(KP.u0, KP.u1, KP.h0, KP.h1); pano("hjSol", N[0], D4(-L, 0, ALT, UST), 0, R.tas, (u, h) => [(u + L) / L, uh(h)]); pano("hjSag", N[1], D4(0, B, ALT, UST), 0, R.tas, (u, h) => [u / B, uh(h)], [pe]);
    pano("hjUst", N[2], D4(0, L, ALT, UST), 0, R.tas, (u, h) => [u / 4, h / 4]); pano("hjUst", N[3], D4(-B, 0, ALT, UST), 0, R.tas, (u, h) => [u / 4, h / 4]);
    // Köşe badanası sağ yüzden sol yüze döner; saçak iki kuşak
    const hal = (c0, z0, c1, z1, ad, c, e = 2) => { const q = (m) => [[-L - m, m], [m, m], [m, -B - m], [-L - m, -B - m]], A = q(c0), D = q(c1); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, l = Math.hypot(A[j][0] - A[i][0], A[j][1] - A[i][1]); Y(ad).dort(W(...A[i], z0), W(...A[j], z0), W(...D[j], z1), W(...D[i], z1), [i, 0, i + l / e, 0, i + l / e, 0.12, i, 0.12], c); } };
    hal(0, UST, C, UST, "Tas", kar(R.ust, 0.55)); hal(C, UST, C + 0.02, UST + 0.17, "Ust", kar(R.ust, 0.98)); hal(C + 0.02, UST + 0.17, C - 0.03, UST + 0.19, "Tas", kar(R.ust, 0.5)); hal(C - 0.03, UST + 0.19, C - 0.05, HS - 0.03, "Ust", kar(R.ust, 0.86)); hal(C - 0.05, HS - 0.03, C - 0.25, HS + 0.02, "Ust", kar(R.ust, 1.1));
    { const m = C - 0.25, y = Y("Cim"); y.dort(W(-L - m, m, HS + 0.015), W(m, m, HS + 0.015), W(m, -B - m, HS + 0.015), W(-L - m, -B - m, HS + 0.015), [0, 0, 2.4, 0, 2.4, 1.6, 0, 1.6], [0.9, 0.86, 0.78]); }
    for (let i = 0; i < 46; i++) { const f = i < 26, u = f ? -L + (L + 0.1) * (i / 26) : 0, v = f ? 0 : -((i - 26) / 20) * B, w = 0.26, t = 0.02 + 0.06 * r(), y = Y("Ust"), N0 = f ? (a, h, d) => W(u + a, C - 0.06 + d, h) : (a, h, d) => W(C - 0.06 + d, v - a, h); kut(y, N0, 0, w, HS - 0.05, HS + t, -0.35, 0.0, kar(R.ust, 0.9 + 0.25 * r()), 2); }
    // Kapılı yüzün taşları: köşe badanası düz kalır, kapının solundaki taşlar yerinden oynamış, üst sıralar taşkın
    { const hs = [...DZ].reverse().filter((h) => h >= -0.75), kp = [KP.u0 - 0.02, KP.u1 + 0.02, KP.h0 - 0.18, KP.h1 + 0.02], uv = (u, h) => [u / B, uh(h)]; tasKab(Y("Sag"), N[1], diz(B, hs, [0.45, 1.0], r, [kp], (u, h, w) => (h > 3.75 ? 0.82 + 0.3 * w() : u < 0.82 ? 0 : 0.86 + 0.28 * w())), uv, R.tas, r, { d: [0.012, 0.09], e: 0.014, pah: 0.022 }); kut(Y("Sag"), (u, h, d) => N[1](u, h, d), KP.u0 - 0.34, KP.u1 + 0.3, KP.h1 + 0.02, KP.h1 + 0.42, 0, 0.07, kar(R.tas, 0.9), 4.6);
      tasKab(Y("Sol"), N[0], diz(L, DZ.slice(0, 6).reverse(), [0.5, 1.15], r, [], (u, h, w) => (h > 3.0 ? 0.84 + 0.28 * w() : 0)).filter((_, i) => !cep || i % 3 === 0).map((q) => [q[0] - L, q[1] - L, ...q.slice(2)]), (u, h) => [(u + L) / L, uh(h)], R.tas, r, { d: [0.006, 0.04], e: 0.009 }); }
    // Kapı: derin sövenin içinde boyalı sac kanat
    yanlar("hjTas", N[1], kapa(pe), 0, -0.5, kar(R.tas, 0.95)); const y = Y("DuzB"), n = N[1]; kut(y, n, KP.u0, KP.u1, KP.h0, KP.h1, -0.52, -0.46, R.kapi); for (const u of [KP.u0, KP.u1 - 0.07]) kut(y, n, u, u + 0.07, KP.h0, KP.h1, -0.46, -0.4, kar(R.kapi, 0.85)); kut(y, n, KP.u0, KP.u1, KP.h1 - 0.07, KP.h1, -0.46, -0.4, kar(R.kapi, 0.85)); for (const [a, b] of [[KP.h0 + 0.12, KP.h0 + 0.85], [KP.h0 + 0.97, KP.h1 - 0.2]]) { kut(y, n, KP.u0 + 0.16, KP.u1 - 0.16, a, b, -0.46, -0.44, kar(R.kapi, 0.92)); } kut(y, n, KP.u0 + 0.1, KP.u0 + 0.13, 2.0, 2.2, -0.46, -0.41, R.kara); kut(Y("Tas"), n, KP.u0 - 0.1, KP.u1 + 0.1, KP.h0 - 0.16, KP.h0, -0.5, 0.1, kar(R.basamak, 0.9));
    // Levha: okunmayan yazısı boş
    kut(y, N[0], -0.95, -0.27, 2.1, 2.5, 0, 0.03, kar(R.kara, 1.4)); kut(y, N[0], -0.925, -0.295, 2.125, 2.475, 0.03, 0.036, R.levha);
    // Uzun yüzün dibindeki taş set
    { let a = -L - 0.6; while (a < -0.2) { const w = 0.7 + r() * 0.7; kut(Y("Ust"), N[0], a, Math.min(a + w - 0.02, 0.1), -2.3, -0.75 - 0.14 * r(), 0, 0.42 + 0.06 * r(), kar(R.tas, 0.95 + 0.25 * r()), 3); a += w; } }
  }
  function basamak() {
    const y = Y("Tas"), n = (u, h, d) => W(u, d, h), a0 = 1.95, a1 = 3.92, by = (b0, b1, h, c) => { const m = 4, w = (a1 - a0) / m; for (let i = 0; i < m; i++) kut(y, n, a0 + i * w + 0.006, a0 + (i + 1) * w - 0.006, h - 0.6, h - 0.05, b0, b1, kar(R.basamak, c * (0.92 + 0.14 * r()))); kut(y, n, a0 - 0.05, a1 + 0.02, h - 0.05, h, b0, b1 + 0.05, kar(R.basamak, c * 1.08)); };
    by(-0.75, 1.6, 0.1, 1); for (let i = 1; i < 8; i++) by(1.6 + (i - 1) * 0.44, 1.6 + i * 0.44, 0.1 - i * 0.29, 1); kut(y, n, a0, a1, -0.6, 0.1, 0.0, 1.6, kar(R.basamak, 0.7));
    kut(Y("DuzB"), n, 1.1, 3.9, -0.4, 0.62, -1.3, -0.78, R.sac); kut(y, n, 0.02, 3.92, -0.4, 1.02, -4.2, -1.3, kar(R.basamak, 0.62)); kut(y, n, 0.1, 3.9, 0.62, 0.68, -1.3, -0.74, kar(R.basamak, 0.7));
    // Taş istinat duvarı: sağa doğru yükselir
    const l0 = 6.4, T = (a) => 2.25 + 0.16 * (a - 3.92) + 0.06 * Math.sin(a * 2.1), M = (u, h, d = 0) => W(u, 1.6 + d, h), poly = [[3.92, -2.4], [11, -2.4], ...Array.from({ length: 14 }, (_, i) => { const a = 11 - (7.08 * i) / 13; return [a, T(a)]; })]; pano("hjDuv", M, poly, 0, R.tas, (u, h) => [u / 3.4, h / 3.4]); pano("hjDuv", (u, h, d = 0) => W(3.92 - d, u, h), [[-5.2, -0.6], [1.6, -0.6], [1.6, T(3.92)], [-5.2, T(3.92) + 0.4]], 0, kar(R.tas, 0.85), (u, h) => [u / 3.4 + 0.3, h / 3.4]); for (let a = 3.92; a < 10.9; ) { const w = 0.45 + 0.6 * r(); if (a === 3.92) for (const [F, l, s] of [[(u, h, d) => M(3.92 + u, h, d), 7, 0], [(u, h, d) => W(3.92 - d, 1.6 - l0 + u, h), l0, 0.3]]) tasKab(Y("Duv"), F, diz(l, [-0.6, -0.1, 0.42, 0.9, 1.4, 1.86, 2.2], [0.4, 0.95], r, [], (u, h, q) => 0.78 + 0.4 * q()), (u, h) => [u / 3.4 + s, h / 3.4], R.tas, r, { d: [0.02, 0.12], e: 0.02, pah: 0.04 }); kut(Y("Ust"), M, a, Math.min(11, a + w - 0.03), T(a + w / 2) - 0.12, T(a + w / 2) + 0.06 + 0.08 * r(), -0.5, 0.03, kar(R.tas, 1.0 + 0.3 * r()), 3); a += w; }
  }
  function arkaYapi() { // arkadaki beşik çatılı taş yapı: yalnız çatı alınlığı görülüyor
    const a0 = -2.7, a1 = 0.95, b1 = -7.6, b0 = -11, hs = 6.6, ht = 8.6, m = (a0 + a1) / 2 + 0.35, n = (u, h, d = 0) => W(u, b1 + d, h); pano("hjUst", n, [[a0, 1], [a1, 1], [a1, hs], [m, ht], [a0, hs]], 0, kar(R.tas, 1.0), (u, h) => [u / 4, h / 4]); for (const [a, s] of [[a0, -1], [a1, 1]]) { pano("hjUst", (u, h, d = 0) => W(a + d * s, s > 0 ? -u : u, h), D4(...(s > 0 ? [-b1, -b0] : [b0, b1]), 1, hs), 0, kar(R.tas, 0.95), (u, h) => [u / 4, h / 4]); const y = Y("Ust"), q = [a + s * 0.16, hs - 0.1], c = kar(R.tas, 1.05), p = [W(q[0], b1 + 0.16, q[1]), W(m, b1 + 0.16, ht + 0.12), W(m, b0, ht + 0.12), W(q[0], b0, q[1])]; s > 0 ? y.dort(p[0], p[3], p[2], p[1], [0, 0, 0.9, 0, 0.9, 0.7, 0, 0.7], c) : y.dort(p[3], p[0], p[1], p[2], [0, 0, 0.9, 0, 0.9, 0.7, 0, 0.7], c); const e = [W(q[0], b1 + 0.16, q[1] - 0.22), W(m, b1 + 0.16, ht - 0.12)]; s > 0 ? y.dort(e[0], p[0], p[1], e[1], [0, 0, 0.06, 0, 0.06, 0.6, 0, 0.6], kar(c, 0.8)) : y.dort(p[0], e[0], e[1], p[1], [0, 0, 0.06, 0, 0.06, 0.6, 0, 0.6], kar(c, 0.8)); }
  }
  // Kokar ağaç fidanı: ince gövde, uzun tüysü yapraklar
  function fidan(a, b, z, boy, m, yay) {
    const y = Y("Yap"), eg = (r() - 0.5) * 0.25, G = (t) => [a + eg * t * t, b + 0.05 * t, z + boy * t]; for (let i = 0; i < 5; i++) cub(W(...G(i / 5)), W(...G((i + 1) / 5)), 0.028 * (1 - i * 0.14), R.sap, 6);
    for (let i = 0; i < m; i++) { const t = 0.3 + 0.7 * (i / (m - 1)), f = i * 2.4 + r() * 0.5, s = Math.sin(f) < -0.2 ? 0.55 : 1, L0 = yay * (0.75 + 0.4 * r()) * (1.15 - 0.45 * t) * s, up = 0.55 + 0.35 * r(), o0 = G(t), c = Math.cos(f), v = Math.sin(f), pt = (q) => [o0[0] + c * L0 * q, (b > 0 ? Math.max(0.06, o0[1] + v * L0 * q) : o0[1] + v * L0 * q), o0[2] + L0 * (up * q - 0.95 * q * q)], n = 16, kl = R.yap[(r() * 5) | 0]; let e = pt(0); for (let j = 1; j <= n; j++) { const p = pt(j / n), dx = [p[0] - e[0], p[1] - e[1]], l = Math.hypot(...dx) || 1, yn = [-dx[1] / l, dx[0] / l], w = 0.017; cub(W(...e), W(...p), 0.004, kar(R.sap, 1.1), 3); if (j > 1) for (const sd of [-1, 1]) { const bl = L0 * (0.36 - 0.14 * (j / n)) * (0.85 + 0.3 * r()), u = [dx[0] / l, dx[1] / l], ta = [p[0] + yn[0] * sd * bl + u[0] * bl * 0.35, p[1] + yn[1] * sd * bl + u[1] * bl * 0.35, p[2] - bl * 0.55], om = [p[0] + yn[0] * sd * bl * 0.45, p[1] + yn[1] * sd * bl * 0.45, p[2] - bl * 0.12], q = 0.042 + 0.03 * (1 - j / n); y.dort(W(...p), W(om[0] + u[0] * q, om[1] + u[1] * q, om[2]), W(...ta), W(om[0] - u[0] * q, om[1] - u[1] * q, om[2] - 0.01), [0, 0.5, 0.5, 1, 1, 0.5, 0.5, 0], kar(kl, 0.8 + 0.45 * r())); } e = p; } }
  }
  function cevre() {
    const e = [-18, 16, -15, 16], n = 90, m = 84; ag(Y("Cim"), (i, j) => { const a = e[1] - ((e[1] - e[0]) * i) / n, b = e[2] + ((e[3] - e[2]) * j) / m; return W(a, b, Zd(a, b)); }, n, m, (i, j) => { const q = 0.88 + 0.12 * Math.sin(i * 0.7 + j * 0.45); return [q, q, q]; }, (i, j) => [((e[1] - e[0]) * i) / n / -3.4, ((e[3] - e[2]) * j) / m / 3.4]);
    const Q = cep ? 0.22 : 1, bos = (a, b) => (a > -L - 0.1 && a < 0.1 && b > -B - 0.1 && b < 0.5) || (a > 1.85 && a < 4 && b < 4.7 && b > -4.5) || (a > 3.8 && b > 1.2 && b < 1.8); otlar(K, W, Zd, r, 26000 * Q, (q) => { const a = -14 + q() * 26, b = -9 + q() * 21; return bos(a, b) || uz(a, b) > 6 ? null : [a, b, (0.06 + 0.24 * q() * q()) * (Math.abs(b - 0.9) < 0.6 && a < 0 ? 1.8 : 1)]; }, [...R.ot, ...R.kuru], "Ot", 1.4);
    otlar(K, W, () => HS + 0.02, r, 2600 * Q, (q) => [-L + q() * L, -B + q() * B, 0.08 + 0.3 * q() * q()], [...R.kuru, ...R.ot], "Ot", 1.4);
    // Sağ yüzden sarkan kuru ot
    { const y = Y("Ot"); for (let i = 0; i < 700 * Q; i++) { const u = 1.15 + (r() + r() - 1) * 0.45, h = HS - 0.1 - r() * 0.75, l = 0.15 + r() * 0.35, w = 0.008, q = C + 0.04 + r() * 0.12, dx = (r() - 0.5) * 0.25; y.dort(N[1](u - w, h, q), N[1](u + w, h, q), N[1](u + dx, h - l, q + 0.06 * r()), N[1](u + dx, h - l, q), [0, 0, 1, 0, 1, 1, 0, 1], kar(R.kuru[(r() * 3) | 0], 0.6 + 0.4 * r())); } }
    fidan(-2.35, 0.75, -1.9, 4.5, cep ? 12 : 36, 1.75); fidan(-4.4, 0.85, -1.9, 3.3, cep ? 9 : 26, 1.6); fidan(-5.7, 0.7, -1.9, 2.5, cep ? 8 : 20, 1.25); fidan(-3.4, 0.6, -1.9, 2.0, cep ? 6 : 16, 1.1); if (!cep) fidan(-0.9, 0.6, -1.9, 2.3, 18, 1.0); fidan(3.55, -1.0, 0.6, 3.9, cep ? 9 : 34, 1.25); if (!cep) fidan(3.5, -1.9, 0.9, 3.0, 24, 1.2); if (!cep) fidan(3.0, -1.6, 0.7, 2.2, 18, 0.8); fidan(3.5, -4.3, 1.0, 2.7, cep ? 6 : 12, 0.85); fidan(2.4, -4.9, 1.0, 2.0, cep ? 5 : 10, 0.8);
    obek(Sh, W, "hjYap", [[-0.45, 0.6, -1.7, 0.45, 0.35], [0.7, 0.9, -0.9, 0.5, 0.4], [1.3, 0.6, 0.1, 0.5, 0.5], [1.5, -0.2, 0.3, 0.35, 0.3], [0.35, 0.35, -0.5, 0.35, 0.5], [0.55, -0.6, 0.15, 0.4, 0.35], [-3.2, 0.7, -1.8, 0.5, 0.3], [-6.4, 0.7, -1.7, 0.5, 0.4], [4.2, 1.8, -1.8, 0.5, 0.3]], cep ? 400 : 1900, r, R.yap, 0.05, true, 18); obek(Sh, W, "hjYap", [[-7.3, -0.2, 0.4, 0.5, 1.6], [-7.25, -0.6, 2.4, 0.45, 1.4], [-7.4, -1.3, 1.4, 0.4, 1.8], [-7.0, 0.05, 3.7, 0.4, 0.8]], cep ? 500 : 2100, r, R.yap, 0.06, true, 16);
  }
  o.yap = () => { yapi(); basamak(); arkaYapi(); cevre(); bosalt(Sh, o, [[-10 * k, 19 * k, -12 * k, 18 * k]]); };
  return cevre30(Sh, o, "haci-yusuf-i-saruhani-bitlisi");
}
