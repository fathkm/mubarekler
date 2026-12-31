// YARIM KÜMBET (Ahlat): gövdesi ve külahı yıkılmış kümbetin ayakta kalan kaidesi. Köşeleri kesilerek kareden on iki kenara geçer; üstte geçmeli bordür ve burma silme.
// Dayanak: Commons'taki tek fotoğraf (Dosseman, CC BY-SA 4.0). Kamerası çözüldü; ön yüzün taşları tek tek ölçüldü.
// Var olan: ön yüz, oymalı küçük pencere, yuvarlak kabartma, geçmeli bordür, burma silme, üstteki düz taş sırası ve içindeki çukur, taş yığını, kuru otlar.
// Tahmin: yönü (arazinin eğiminden), boyu (kaide 9,8 m sayıldı; komşu Hasan Padişah Kümbeti'nin kaidesine göre), öteki üç yüz (sade taş).
// Yerel eksen: (0,0) kaidenin ortası, b öne, a sağa; h = 0 ön yüzün dibi.
import { cevre30 } from "./bulut-d-cevre30.js";
import { cubuk } from "./hudayi.js";
import { kar, PI } from "./cimcime-ortak.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { D4, kapa, duvarSil } from "./vezir-ortak.js";
import { obek } from "./bulut-d-bursa.js";
import { altigenOrgu, tasGul, tasKab } from "./bulut-d-tas32.js";
import { yqMalzeme, R, BLOK } from "./yarim-kumbet-doku.js";

const Q = 4.9, T = 0.268 * Q, U = 0.732 * Q, H1 = 0.72, HK = 3.77, HB = 4.17, HR = 4.36, HU = 4.5, uv = [0, 0, 1, 0, 1, 1, 0, 1], yum = (t) => { const q = Math.min(1, Math.max(0, t)); return q * q * (3 - 2 * q); };
const ON2 = Array.from({ length: 12 }, (_, i) => { const f = ((i * 30 + 15) * PI) / 180, k = Q / Math.cos(PI / 12); return [Math.sin(f) * k, Math.cos(f) * k]; });
export function yarimKumbet(S) {
  const X = eksen(S, [0, 0], 270, [8, 8], 0.02), { ab, W, P, g, hat } = X, cep = !!S.cep, ham = X.yer, uz = (a, b) => Math.max(0, Math.hypot(a, b) - 9);
  const Zd = (a, b) => { const q = yum(uz(a, b) / 9), y = -0.02 + 0.05 * Math.sin(a * 0.9) * Math.sin(b * 0.8) + 0.14 * yum((b - 5.4) / 3); return y + (S.ham(...P(a, b)) - g + 0.05 - y) * q; };
  X.yer = (x, y, h) => { const [a, b] = ab(x, y), q = uz(a, b); return q > 9 ? ham(x, y, h) : g + Zd(a, b) - 0.35 * yum((9 - q) / 2); };
  const o = sahneO(S, X, {
    merkez: P(0, 0), yari: 7, tepe: 5.4, vakit: "ogle", icKat: g, icMalzeme: () => yqMalzeme(S.cep), hedefKay: [0, 0], bakisAyar: { u: 0.05, e: 0.1, d: 13.8, dik: { s: 0.05, e: 0.1, d: 21 } }, yayDar: [-8, 8], alttan: 1,
    serbest: (x, y) => { const [a, b] = ab(x, y); if (Math.abs(a) < Q + 0.4 && Math.abs(b) < Q + 0.4) return false; if (a > -6.6 && a < -2.4 && b > 4 && b < 7) return false; if (a > 5.6 && b < -2.2 && b > -4) return false; return Math.hypot(a, b) < 17 ? true : undefined; },
    dolu: [X.pol([[-Q, -Q], [Q, -Q], [Q, Q], [-Q, Q]])], sil: (k) => { const [a, b] = ab(...k.m); return Math.hypot(a, b) < 9; }, alan: [], agac: [["cinar", ...P(6, -24), 0.8], ["cinar", ...P(11, -21), 0.9], ["cinar", ...P(2, -29), 0.9], ["cinar", ...P(-13, -27), 1], ["cinar", ...P(-18, -24), 0.9], ["cinar", ...P(15, -15), 0.7]], yuru: [...P(1.2, 12), ...P(0.4, 9)]
  });
  o.ziyaret = () => [
    { yol: [W(2.4, 13.5, Zd(2.4, 13.5) + 1.65), W(1.2, 11.2, Zd(1.2, 11.2) + 1.65)], bak: W(0, 4.4, 2.1), ad: "Yarım Kümbet", yazi: "Gövdesi ve külahı bugün yoktur; ayakta yalnız kaidesi durur. Kare taban, köşeleri kesilerek yukarıda on iki kenara döner. Kimin için yapıldığı kaynaklarda söylenmez." },
    { yol: [W(0.6, 8.6, 1.65), W(0.1, 7.1, 1.65)], bak: W(-0.13, 4.9, 2.75), ad: "Oymalı pencere", yazi: "Mezar katına açılan küçük pencerenin çevresini kıvrık dallar ve bir sıra kabartma nokta çevirir. Üstünde yuvarlak bir kabartma vardır. İçerisi fotoğraflarda görünmediği için çizilmedi." },
    { yol: [W(5.6, 9.2, 1.65), W(6.8, 7.0, 1.65)], bak: W(3.2, 3.8, 3.2), ad: "Köşe ve bordür", yazi: "Kesik köşenin üstünde birbirine geçen uzun altıgenlerden bir bordür, onun üstünde burma bir silme dolaşır. Yalnız ön yüzü gösteren fotoğraf bulunduğu için öteki yüzler sade taş bırakıldı." }
  ];
  o.insan = () => []; duvarSil(S, (x, y) => { const [a, b] = ab(x, y); return Math.hypot(a, b) < 12; }); takimla(S, "yq", o, R.alem, R.alem, 3530); const { r, T_: K } = o, { Y, pano, yanlar, kutu } = K;
  const cub = (p, q, k, c, n = 6) => cubuk(S, "yqDuzB", p, q, k, c, n), uH = (h) => (h + 0.6) / 4.37;
  // Yüzün düzleminde çokgen: köşeleri üç boyutlu verilir
  const uc = (ad, A, B, C, c, ua, ub, ucc) => { const y = Y(ad); y.dort(W(...A), W(...B), W(...C), W(...C), [ua, uH(A[2]), ub, uH(B[2]), ucc, uH(C[2]), ucc, uH(C[2])], c); };
  const PN = [-0.34, 0.08, 1.96, 2.6], CR = [-0.81, 0.55, 1.95, 3.14];

  function kaide() {
    const yon = [[1, 0], [0, 1], [-1, 0], [0, -1]]; // yüzün sağ yönü
    for (let i = 0; i < 4; i++) {
      const [tx, ty] = yon[i], nx = -ty, ny = tx, N = (u, h, d = 0) => W(tx * u + nx * (Q + d), ty * u + ny * (Q + d), h), on = i === 0, ad = on ? "yqOn" : "yqYan", k = on ? 1 : 0.95, f = (u, h) => [(u + Q) / (2 * Q) + i * 0.27, uH(h)], c = kar(R.tas, k);
      pano(ad, N, [[-Q, -0.6], [Q, -0.6], [Q, H1], [T, HK], [-T, HK], [-Q, H1]], 0, c, f, on ? [D4(...[PN[0], PN[1], PN[2], PN[3]])] : []);
      if (on) { const sn = (h) => (h <= H1 ? Q : Q - ((Q - T) * (h - H1)) / (HK - H1)) - 0.03, L = []; for (const [h0, h1, D] of BLOK) for (const [a, b] of D) { const u0 = Math.max(a, -sn(h1)), u1 = Math.min(b, sn(h1)); if (u1 - u0 > 0.15 && !(u0 < CR[1] && u1 > CR[0] && h0 < CR[3] && h1 > CR[2]) && !(h0 > 3.1 && u0 > -0.7 && u1 < 0.4)) L.push([u0, u1, Math.max(h0, -0.3), h1]); }
        for (const [h0, h1, D] of BLOK) for (const [a, b] of D) for (const [u0, u1] of [[a, Math.min(b, CR[0] - 0.01)], [Math.max(a, CR[1] + 0.01), b]]) if (a < CR[1] && b > CR[0] && h0 < CR[3] - 0.05 && h1 > CR[2] + 0.05 && u1 - u0 > 0.15) L.push([u0, u1, h0, h1]);
        tasKab(Y("On"), N, L, f, c, r, { d: [0.006, 0.05], e: 0.014, pah: 0.03 }); }
      // Kesik köşe: iki üçgen
      const G = (u, v, h) => [tx * u + nx * v, ty * u + ny * v, h], ko = G(Q, Q, H1), a = G(T, Q, HK), b = G(U, U, HK), e = G(Q, T, HK), w = 0.13; uc("Yan", ko, b, a, kar(R.tas, 0.98), 0.3 + i * 0.2, 0.3 + w + i * 0.2, 0.3 - w + i * 0.2); uc("Yan", ko, e, b, kar(R.tas, 0.94), 0.7 + i * 0.2, 0.7 + w + i * 0.2, 0.7 - w + i * 0.2);
    }
    // Bordür, silmeler ve üst taş sırası
    for (let i = 0; i < 12; i++) {
      const p = ON2[(i + 11) % 12], q = ON2[i], N = hat(p, q), l = N.l, es = (k, a) => [a[0] * k, a[1] * k], hal = (z0, k0, z1, k1, ad, c, u) => { const a = es(k0, p), b = es(k0, q), d = es(k1, q), e = es(k1, p); Y(ad).dort(W(...a, z0), W(...b, z0), W(...d, z1), W(...e, z1), u, c); }, m = 0.035 / Q;
      hal(HK, 1, HK, 1 + m, "Tas", kar(R.tas, 0.6), [0, 0, 1, 0, 1, 0.05, 0, 0.05]); hal(HK, 1 + m, HB, 1 + m, (altigenOrgu(Y("Tas"), (u, h, d) => { const s = u / l, a = es(1 + m, p), b = es(1 + m, q); return W(a[0] + (b[0] - a[0]) * s + Math.sin((i * PI) / 6) * d, a[1] + (b[1] - a[1]) * s + Math.cos((i * PI) / 6) * d, h); }, l, [HK, HB], 4, 2, { D: 0.035, w: 0.045, c: kar(R.tas, 1.02) }), "Tas"), kar(R.tas, 0.5), [i * 1.25, 0, i * 1.25 + 1.25, 0, i * 1.25 + 1.25, 1, i * 1.25, 1]); hal(HB, 1 + m, HB + 0.04, 1 + 3.2 * m, "Tas", kar(R.tas, 0.75), [0, 0, 1, 0, 1, 0.05, 0, 0.05]); hal(HB + 0.12, 1 + 4.2 * m, HR, 1 + 4.6 * m, "Tas", kar(R.tas, 1.02), [i * 0.4, 0, i * 0.4 + 1, 0, i * 0.4 + 1, 0.06, i * 0.4, 0.06]); hal(HR, 1 + 4.6 * m, HR + 0.02, 1, "Tas", kar(R.tas, 1.15), [0, 0, 1, 0, 1, 0.1, 0, 0.1]); hal(HR, 1.0, HU, 1.0, "Tas", kar(R.tas, 1.08), [i * 0.3, 0.3, i * 0.3 + 1, 0.3, i * 0.3 + 1, 0.36, i * 0.3, 0.36]);
      // Burma silme
      const n = cep ? 50 : 110, k = 1 + 3.0 * m, a0 = es(k, p), b0 = es(k, q), H = hat(a0, b0), L = H.l; ag(Y("DuzB"), (x, j) => { const s = x / n, f = (j / 10) * 2 * PI, z = 0.055 * (1 + 0.24 * Math.sin(f + s * n * 0.9)); return H(L * s, HB + 0.075 + Math.sin(f) * z, Math.cos(f) * z); }, n, 10, (x, j) => kar(R.alem, 0.95 + 0.2 * Math.sin((j / 10) * 2 * PI + (x / n) * n * 0.9)), (x, j) => [x / 20, j / 10]);
      // Üst yüz: geniş taş kenar, içi çukur
      const ic = 0.8; hal(HU, 1.0, HU + 0.01, ic, "Tas", kar(R.tas, 1.35), [i * 0.5, 0, i * 0.5 + 0.9, 0, i * 0.5 + 0.8, 0.35, i * 0.5 + 0.1, 0.35]); { const a = es(ic, p), b = es(ic, q); Y("Tas").dort(W(...b, HU - 0.5), W(...a, HU - 0.5), W(...a, HU + 0.01), W(...b, HU + 0.01), [0, 0, 0.8, 0, 0.8, 0.2, 0, 0.2], kar(R.tas, 0.8)); Y("Cim").dort(W(...a, HU - 0.42), W(...b, HU - 0.42), W(0, 0, HU - 0.34), W(0, 0, HU - 0.34), [a[0] / 3, a[1] / 3, b[0] / 3, b[1] / 3, 0, 0, 0, 0], [0.8, 0.8, 0.8]); }
    }
  }
  function pencere() {
    const N = (u, h, d = 0) => W(u, Q + d, h), [u0, u1, h0, h1] = PN, m = (u0 + u1) / 2, A0 = CR[0], A1 = CR[1], C0 = CR[2], C1 = CR[3], pe = D4(u0, u1, h0, h1), uo = (u, h) => [u / 0.46, h / 0.46];
    yanlar("yqTas", N, kapa(pe), 0.03, -0.45, kar(R.tas, 0.55)); pano("yqDuzB", N, pe, -0.44, R.oyuk);
    pano("yqTas", N, D4(A0, A1, C0, C1), 0.012, kar(R.tas, 0.92), (u, h) => [u, h], [pe]); // çerçeve taşı
    const ser = (a, b, c, e, ad = "yqOyma", d = 0.03, k = 0.95) => { pano(ad, N, D4(a, b, c, e), d, kar(R.tas, k), uo); yanlar("yqTas", N, kapa(D4(a, b, c, e)), d, 0.01, kar(R.tas, 0.7)); }; ser(A0, A0 + 0.11, C0, C1); ser(A1 - 0.11, A1, C0, C1); ser(A0 + 0.11, A1 - 0.11, C1 - 0.07, C1); for (const u of [A0 + 0.115, A1 - 0.13]) kutu("yqTas", N, u + 0.007, C0, 0.018, C1 - C0 - 0.07, 0.01, 0.045, kar(R.tas, 1.05)); kutu("yqTas", N, m, C1 - 0.088, A1 - A0 - 0.24, 0.018, 0.01, 0.045, kar(R.tas, 1.05));
    // Kemer: köşe dolguları, nokta sırası, iç yay, sivri alınlık
    const hy = 2.62, Rk = 0.44, yay = (q, y0 = hy, n = 22) => Array.from({ length: n + 1 }, (_, i) => { const f = (i / n) * PI; return [m + Math.cos(f) * q, y0 + Math.sin(f) * q * 0.98]; });
    for (const s of [-1, 1]) { const L = yay(Rk + 0.02).filter(([u]) => (u - m) * s >= -1e-6), k = s > 0 ? L : L.slice().reverse(), x = s > 0 ? A1 - 0.13 : A0 + 0.13; const P0 = s > 0 ? [[m, hy + (Rk + 0.02) * 0.98], [x, C1 - 0.09]] : []; const po = s > 0 ? [...k, [m, C1 - 0.09], [x, C1 - 0.09], [x, hy]] : [...k, [x, hy], [x, C1 - 0.09], [m, C1 - 0.09]]; pano("yqOyma", N, s > 0 ? po.slice().reverse() : po.slice().reverse(), 0.026, kar(R.tas, 0.85), uo); }
    const bon = (u, h, q) => { const n = 8; ag(Y("DuzB"), (i, j) => { const f = (i / n) * 2 * PI, t = (j / 4) * (PI / 2); return N(u + Math.cos(f) * Math.cos(t) * q, h + Math.sin(f) * Math.cos(t) * q, 0.012 + Math.sin(t) * q * 0.9); }, n, 4, (i, j) => kar(R.alem, 0.8 + 0.12 * j), () => [0, 0]); };
    for (const q of [Rk - 0.02, Rk - 0.085]) for (const [u, h] of yay(q, hy, 17)) bon(u, h, 0.03); for (const s of [-1, 1]) for (let i = 0; i < 9; i++) for (const q of [Rk - 0.02, Rk - 0.085]) bon(m + s * q, C0 + 0.04 + i * 0.072, 0.027);
    const ha = (q, w, d, k) => { const L = yay(q), I = yay(q - w); for (let i = 0; i + 1 < L.length; i++) Y("Tas").dort(N(...L[i + 1], d), N(...L[i], d), N(...I[i], d), N(...I[i + 1], d), [0, 0, 0.05, 0, 0.05, 0.04, 0, 0.04], kar(R.tas, k)); yanlar("yqTas", N, L, d, 0.01, kar(R.tas, 0.7)); }; ha(0.32, 0.025, 0.035, 1.1); ha(0.27, 0.02, 0.03, 1.0);
    { const sv = [[u0 - 0.02, h1 + 0.01], [u1 + 0.02, h1 + 0.01], [u1 - 0.02, h1 + 0.1], [m + 0.08, h1 + 0.19], [m, h1 + 0.23], [m - 0.08, h1 + 0.19], [u0 + 0.02, h1 + 0.1]]; pano("yqOyma", N, sv, 0.022, kar(R.tas, 1.0), (u, h) => [u / 0.6, h / 0.6]); yanlar("yqTas", N, kapa(sv), 0.034, 0.01, kar(R.tas, 1.0)); }
    for (const s of [-1, 1]) { const a = s > 0 ? u1 + 0.015 : u0 - 0.13, b = s > 0 ? u1 + 0.13 : u0 - 0.015; ser(a, b, C0, hy, "yqOyma", 0.02, 0.9); }
    // Yuvarlak kabartma
    { const n = 40, u = -0.11, h = 3.46, q = 0.235, L = Array.from({ length: n }, (_, i) => [u + Math.cos((i / n) * 2 * PI) * q, h + Math.sin((i / n) * 2 * PI) * q]); tasGul(Y("Tas"), N, u, h, q, kar(R.tas, 1.08), { n: 12, D: 0.045, z: 0.05 }); yanlar("yqTas", N, kapa(L), 0.05, 0, kar(R.tas, 0.7)); }
    pano("yqOyma", N, [[-0.52, 3.2], [-0.42, 3.24], [-0.45, 3.42], [-0.42, 3.6], [-0.36, 3.72], [-0.52, 3.74]], 0.012, kar(R.tas, 0.8), uo);
  }
  function kayaC(a, b, z, L, don, c, tk) { // köşeli kırık taş
    const n = 6, h = [0, 0.6, 0.92], s = Array.from({ length: n * 3 }, () => 0.8 + 0.4 * tk()), p = (i, j) => { const f = ((i % n) / n) * 2 * PI + don, q = [1, 0.92, 0.62][j] * s[(i % n) + j * n]; return W(a + Math.cos(f) * q * L[0], b + Math.sin(f) * q * L[1], z - 0.12 + h[j] * L[2] * (0.85 + 0.25 * s[(i % n) + n])); }, y = Y("Tas"), t = W(a + (tk() - 0.5) * 0.2, b, z + L[2] * 0.98); for (let j = 0; j < 2; j++) for (let i = 0; i < n; i++) y.dort(p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1), [i * 0.3, j * 0.3, i * 0.3 + 0.3, j * 0.3, i * 0.3 + 0.3, j * 0.3 + 0.3, i * 0.3, j * 0.3 + 0.3], kar(c, 0.55 + 0.4 * tk())); for (let i = 0; i < n; i++) y.dort(p(i, 2), p(i + 1, 2), t, t, [0, 0, 0.3, 0, 0.3, 0.3, 0, 0.3], kar(c, 0.95)); }
  function cevre() {
    { const n = 60, e = 17.5; ag(Y("Cim"), (i, j) => { const a = e - (2 * e * i) / n, b = -e + (2 * e * j) / n; return W(a, b, Zd(a, b)); }, n, n, (i, j) => { const k = 0.9 + 0.1 * Math.sin(i * 0.8 + j * 0.5); return [k, k, k]; }, (i, j) => [(e - (2 * e * i) / n) / 2.6, (-e + (2 * e * j) / n) / 2.6]); }
    const KA = [[-4.9, 5.5, [0.8, 0.55, 0.85], 0.3, 1.0], [-4.0, 5.9, [0.7, 0.5, 1.0], 1.2, 1.15], [-3.15, 5.5, [0.6, 0.5, 0.95], 2.1, 1.2], [-5.6, 5.7, [0.6, 0.5, 0.6], 0.8, 0.95], [-5.5, 4.9, [0.5, 0.45, 0.8], 2.6, 1.0], [-3.9, 6.6, [0.42, 0.36, 0.5], 0.5, 1.05], [-4.7, 6.7, [0.5, 0.4, 0.42], 1.7, 0.9], [-0.4, 6.1, [0.45, 0.35, 0.5], 0.4, 1.0], [0.9, 7.9, [0.7, 0.4, 0.22], 0.2, 1.0]]; for (const [a, b, L, d, k] of KA) kayaC(a, b, Zd(a, b), L, d, [k * 0.98, k * 0.88, k * 0.78], r); kayaC(-0.62, 6.25, Zd(-0.62, 6.25), [0.24, 0.2, 0.42], 1, [1.6, 1.55, 1.45], r);
    // Kuru otlar
    { const y = Y("Ot"), N = cep ? 9000 : 50000; for (let i = 0; i < N; i++) { const e = r() < 0.55, f0 = r() * 6.28, q0 = e ? 0 : 17 * Math.sqrt(r()), a = e ? -8 + r() * 16 : Math.cos(f0) * q0, b = e ? 5 + r() * 7 : Math.sin(f0) * q0; if (Math.abs(a) < Q + 0.02 && Math.abs(b) < Q + 0.02) continue; const km = 0.5 + 0.5 * Math.sin(a * 1.7 + 1.1 * Math.sin(b * 1.9)) * Math.sin(b * 2.1 + a * 0.5), h = 0.08 + 0.36 * r() * (0.35 + km), f = r() * 6.28, w = 0.004 + r() * 0.007, dx = Math.cos(f) * w, dy = Math.sin(f) * w, lx = (r() - 0.5) * h * 1.3, ly = (r() - 0.5) * h * 1.3, z = Zd(a, b) - 0.01; y.dort(W(a - dx, b - dy, z), W(a + dx, b + dy, z), W(a + lx, b + ly, z + h), W(a + lx, b + ly, z + h), uv, kar(R.ot[(r() * 5) | 0], 0.75 + 0.45 * r())); }
      for (let i = 0; i < (cep ? 900 : 3600); i++) { const f0 = r() * 6.28, q0 = Q * 0.78 * Math.sqrt(r()), a = Math.cos(f0) * q0, b = Math.sin(f0) * q0, h = 0.25 + 0.5 * r() * (b < 0 ? 1 : 0.6), w = 0.006, lx = (r() - 0.5) * 0.3, ly = (r() - 0.5) * 0.3, z = HU - 0.42; y.dort(W(a - w, b, z), W(a + w, b, z), W(a + lx, b + ly, z + h), W(a + lx, b + ly, z + h), uv, kar(R.ot[(r() * 5) | 0], 0.8 + 0.4 * r())); } }
    // Sarı çiçekli çalılar ve sağ köşeden sarkan ot
    obek(S, W, "yqOt", [[1.3, 6.2, Zd(1.3, 6.2) + 0.4, 0.55, 0.4], [2.2, 6.0, Zd(2.2, 6) + 0.3, 0.6, 0.35], [-1.9, 5.8, Zd(-1.9, 5.8) + 0.45, 0.5, 0.45]], cep ? 260 : 1100, r, R.sari, 0.035, true, 8); for (let i = 0; i < (cep ? 900 : 4200); i++) { const h0 = 1.75 + r() * 0.95, u0 = 3.35 + (2.7 - h0) * 0.5 + (r() - 0.5) * 0.75, k0 = (HK - h0) / (HK - H1), v0 = U + (Q - U) * k0 + 0.05, f = r() * 6.28, e = 0.12 + r() * 0.3, w = 0.004 + r() * 0.006, p = [Math.min(u0, 4.6), v0 + 0.1 * r()], tp = p[1] + 0.05 + r() * 0.28; Y("Ot").dort(W(p[0] - w, p[1], h0), W(p[0] + w, p[1], h0), W(p[0] + Math.cos(f) * e, tp, h0 + Math.sin(f) * e - 0.1), W(p[0] + Math.cos(f) * e, tp, h0 + Math.sin(f) * e - 0.1), uv, kar(R.cali[(r() * 4) | 0], 0.75 + 0.5 * r())); } for (const [a, b, h] of [[-1.9, 5.8, 1.1], [1.3, 6.2, 0.9], [2.6, 6.8, 0.8], [-0.2, 7.2, 0.7]]) for (let i = 0; i < 16; i++) { const f = r() * 6.28, z = Zd(a, b), e = 0.1 + 0.4 * r(); cub(W(a, b, z - 0.05), W(a + Math.cos(f) * e, b + Math.sin(f) * e, z + h * (0.6 + 0.4 * r())), 0.006, kar(R.dal, 1.2), 4); }
    // Çevre duvarının parçaları
    for (const [p, q, h] of [[[-13.5, -6.5], [-6.6, -9.5], 1.0], [[6.0, -3.2], [13.5, -2.6], 1.55]]) { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.round(l / 0.55); for (let i = 0; i < n; i++) { const s = (i + 0.5) / n, a = p[0] + (q[0] - p[0]) * s, b = p[1] + (q[1] - p[1]) * s, t = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], z = Zd(a, b), N = (u, e, d = 0) => W(a + t[0] * u - t[1] * d, b + t[1] * u + t[0] * d, z + e), sn = Math.round(h / 0.3); for (let j = 0; j < sn; j++) kutu("yqTas", N, (j % 2) * 0.12 - 0.06, j * 0.3 - 0.05, l / n - 0.012, 0.29, -0.18, 0.18, kar(R.tas, 0.62 + 0.3 * r())); } }
  }
  o.yap = () => { kaide(); pencere(); cevre(); bosalt(S, o, [[-16.5, 16.5, -16.5, 16.5]]); };
  return cevre30(S, o, "yarim-kumbet");
}
