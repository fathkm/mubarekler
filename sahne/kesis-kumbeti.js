// KEŞİŞ KÜMBETİ (Ahlat, Bitlis): köşeleri pahlı kare kaide, on iki kenarlı gövde, taş külah. Kimin için yapıldığı bilinmiyor.
// Dayanak: Commons'taki iki fotoğraf. İki kamera ile yapı ortak çözüldü (hata çoğu noktada 0–8 piksel); ölçek haritadaki 6,9 m kare kaideden. Yön: kaide izinden ve fotoğraftaki ışıktan; pencereli yüzler güneye ve batıya bakıyor.
// Var olan: taş sıraları, sığ kemerli yüz panoları, burmalı köşeler, bel ve saçak kuşakları, batı ve güney yüzdeki mukarnaslı pencereler, kaidedeki dar delikler, külahın çubukları, bilgi levhası.
// Tahmin: doğu ve kuzey yüzler (görünen yüzlerin eşi sayıldı; giriş bu yanlarda olabilir), mukarnasın ayrıntısı. İçin fotoğrafı yok, çizilmedi. Güneydeki ağaç yapıyı örttüğü için yana alındı.
// Yerel eksen: a güney yüze bakana göre sağa (doğuya), b güneye; (0, 0) kümbetin ortası; h = 0 kaide dibi.
import { agacEkle } from "./bulut-a-ortak.js";
import { cevreEkle, yesillik } from "./bulut-d-cevre.js";
import { cubuk } from "./hudayi.js";
import { kar, PI } from "./cimcime-ortak.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { D4, kapa, duvarSil } from "./vezir-ortak.js";
import { otlar } from "./sekiz-ortak.js";
import { kirSer } from "./bulut-d-ortak.js";
import { obek } from "./bulut-d-bursa.js";
import { altigenOrgu } from "./bulut-d-tas32.js";
import { kpMalzeme, R, EY, H0, H1 } from "./kesis-kumbeti-doku.js";

const RG = 3.57, RE = 3.8, KA = 3.58, HB = 2.45, HS = 8.86, HT = 13.52, uv = [0, 0, 1, 0, 1, 1, 0, 1], yum = (t) => { const q = Math.min(1, Math.max(0, t)); return q * q * (3 - 2 * q); };
const ko = (k, q = RG) => { const f = ((k * 30 - 15) * PI) / 180; return [Math.sin(f) * q, Math.cos(f) * q]; }; // k = 0: güney yüzün sol köşesi
export function kesisKumbeti(S) {
  const X = eksen(S, [0, 0], 174.5, [10, 14], -0.12), { ab, W, P, g } = X, cep = !!S.cep, ham = X.yer;
  const Z = (a, b) => { const [x, y] = P(a, b), q = Math.hypot(a, b), k = yum((q - 4) / 11); return (S.ham(x, y) - g - 0.04) * k - 0.02 * (1 - k); };
  X.yer = (x, y, h) => { const [a, b] = ab(x, y), q = Math.hypot(a, b), z = ham(x, y, h); return q > 21 ? z : g + Z(a, b) - 0.26 * yum((21 - q) / 3); };
  const o = sahneO(S, X, {
    merkez: P(0, 0), yari: 6, tepe: 13.8, vakit: "ogle", icKat: g, icMalzeme: () => kpMalzeme(S.cep), hedefKay: [0, 0], bakisAyar: { u: -0.55, e: 0.02, d: 18.7, dik: { s: -0.5, e: 0.03, d: 22 } }, yayDar: [-6, 10], alttan: 1,
    serbest: (x, y) => { const [a, b] = ab(x, y); return Math.max(Math.abs(a), Math.abs(b)) < 4 ? false : Math.hypot(a, b) < 21 ? true : undefined; },
    dolu: [X.pol([[-3.9, 3.9], [3.9, 3.9], [3.9, -3.9], [-3.9, -3.9]].map((p) => [...p]))], sil: (k) => { const [a, b] = ab(...k.m); return Math.hypot(a, b) < 9; }, alan: [],
    agac: [["cinar", -10.8, 2.6, 0.85], ["cinar", 11, -9, 1.05], ["cinar", -13, -8, 1.1], ["uzak", 14, -13, 1], ["cinar", 3, -16, 0.7], ["uzak", -7, -18, 1], ["cam", 19, -3, 0.7], ["uzak", -19, -14, 1.1], ["uzak", 20, -15, 1.1]].map(([t, a, b, k]) => [t, ...P(a, b), k]), yuru: [...P(-8, 12), ...P(3, 9)]
  });
  o.ziyaret = () => [
    { yol: [W(-10.5, 16, 1.4), W(-6.5, 11.5, 1.6)], bak: W(0, 0, 6.6), ad: "Keşiş Kümbeti", yazi: "Kimin için yapıldığı bilinmez; sahibini bildiren bir yazı yoktur. Yapı özelliklerine bakılarak on dördüncü yüzyıla tarihlenir. Tek Kümbet diye de anılır." },
    { yol: [W(-9.5, 5, 1.65), W(-7.4, 2.2, 1.65)], bak: W(-3.4, 0.2, 4.7), ad: "Batı penceresi", yazi: "On iki yüzün her birinde sığ, kemerli bir pano vardır; köşeler burma gibi işlenmiştir. Pencerenin üstünü küçük mukarnas gözleri örter. Güney ve batı yüzler fotoğraflardan alındı; doğu ve kuzey yüzler onların eşi sayıldı." },
    { yol: [W(0.6, 9.2, 1.45), W(1.4, 7.4, 1.5)], bak: W(-0.4, 3.4, 2.1), ad: "Kaide", yazi: "Kare kaide, köşeleri üçgen yüzeylerle kesilerek on iki kenarlı gövdeye bağlanır. Dar delikler alttaki mezar odasına ışık verir. İçin fotoğrafı bulunmadığından içi gösterilmedi. Yatan her kim ise ruhuna bir Fâtiha okunur." }
  ];
  o.insan = () => []; duvarSil(S, (x, y) => Math.hypot(...ab(x, y)) < 14); takimla(S, "kp", o, R.silme, R.harc, 2213); const { r, T_: K } = o, { Y, pano, yanlar, kutu } = K, hat = X.hat, bant = (N, u0, u1, h0, h1, z0, z1, c, ad = "kpEski") => kutu(ad, N, (u0 + u1) / 2, h0, u1 - u0, h1 - h0, z0, z1, c);
  const halka = (ad, L, renk, U = (i, k, e, h) => [k * e, h]) => { for (let i = 0; i + 1 < L.length; i++) for (let k = 0; k < 12; k++) { const [r0, h0] = L[i], [r1, h1] = L[i + 1], p = ko(k, r0), q = ko(k + 1, r0), s = ko(k + 1, r1), t = ko(k, r1), e = EY; Y(ad).dort(W(...p, h0), W(...q, h0), W(...s, h1), W(...t, h1), [...U(i, k, e, h0, 0), ...U(i, k + 1, e, h0, 0), ...U(i, k + 1, e, h1 + (h1 === h0 ? 0.05 : 0), 1), ...U(i, k, e, h1 + (h1 === h0 ? 0.05 : 0), 1)], typeof renk === "function" ? renk(i, k) : renk); } };
  const M = EY / 2, sag = [[0.724, 2.98], [0.724, 7.12], [0.654, 7.12], [0.65, 7.26], [0.6, 7.42], [0.52, 7.54], [0.4, 7.62], [0.23, 7.66], [0.23, 7.73]], cer = [...sag.map(([u, h]) => [M + u, h]), ...[...sag].reverse().map(([u, h]) => [M - u, h])], sol = cer; void sol;

  function govde() {
    for (let k = 0; k < 12; k++) {
      const N = hat(ko(k), ko(k + 1)), l = N.l, sf = [2, 0, 3, 1][k % 4] + (k > 5 ? 0.13 : 0), uw = (u, h) => [(u + sf * EY) / (EY * 4), (h - H0) / (H1 - H0)], pen = k % 3 === 0;
      pano("kpGovde", N, D4(0, l, 2.96, 8.26), 0, R.yuz, uw, [cer]); yanlar("kpEski", N, kapa(cer), 0, -0.07, R.silmeK);
      const nis = [[M - 0.55, 2.99], [M + 0.55, 2.99], [M + 0.55, 5.37], [M - 0.55, 5.37]], huc = [[M - 0.5, 5.42], [M + 0.5, 5.42], [M + 0.5, 5.6], [M + 0.36, 5.84], [M + 0.3, 5.86], [M + 0.27, 6.1], [M + 0.14, 6.27], [M + 0.05, 6.33], [M + 0.05, 6.56], [M, 6.62], [M - 0.05, 6.56], [M - 0.05, 6.33], [M - 0.14, 6.27], [M - 0.27, 6.1], [M - 0.3, 5.86], [M - 0.36, 5.84], [M - 0.5, 5.6]], I = (u, h, d = 0) => N(u, h, d - 0.07);
      pano("kpGovde", I, cer, 0, R.ic, uw, pen ? [nis, huc] : undefined); kirSer(K, "kpKir", N, [0, l, 2.98, 8.26], [cer], k * 0.17, 0.005, 5);
      if (pen) pencere(I, nis, huc);
      for (const [u0, u1] of [[0, 0.055], [l - 0.055, l]]) { pano("kpBurma", N, D4(u0, u1, 3.0, 8.24), 0.012, R.yuz, (u, h) => [((u - u0) / 0.055) * (u0 ? 1 : -1), h / 0.11]); const e = u0 ? u0 : u1; Y("Eski").dort(...(u0 ? [N(e, 3, 0), N(e, 3, 0.012), N(e, 8.24, 0.012), N(e, 8.24, 0)] : [N(e, 3, 0.012), N(e, 3, 0), N(e, 8.24, 0), N(e, 8.24, 0.012)]), uv, R.silmeK); }
    }
    // Bel kuşağı ve silmesi
    const d = (e) => RG + e / Math.cos(PI / 12); if (cep) halka("Orgu", [[d(0.03), HB], [d(0.03), 2.86]], R.yuz, (i, k, e, h) => [k * 4, (h - HB) / 0.41]); else { halka("Eski", [[d(0.0), HB], [d(0.0), 2.86]], kar(R.silme, 0.5)); for (let k = 0; k < 12; k++) { const N = hat(ko(k, d(0)), ko(k + 1, d(0))); altigenOrgu(Y("Eski"), N, N.l, [HB + 0.01, 2.85], 4, 3, { D: 0.04, w: 0.036, c: R.silme }); } } halka("Eski", [[d(0), HB], [d(0.03), HB]], R.silmeK); halka("Eski", [[d(0.03), 2.86], [d(0.085), 2.885], [d(0.085), 2.915], [d(0.055), 2.93], [d(0.055), 2.95], [d(0.075), 2.965], [d(0.075), 2.995], [d(-0.08), 3.0]], (i) => kar(R.silme, [0.6, 1, 0.8, 0.7, 0.9, 1.05, 1.02][i]));
    // Saçak altı: silme, kafes kuşak, silme, dilimli kuşak
    halka("Eski", [[d(0), 8.22], [d(0.03), 8.235], [d(0.03), 8.29]], (i) => kar(R.silme, i ? 1 : 0.7)); halka("Kafes", [[d(0.015), 8.29], [d(0.015), 8.55]], R.yuz, (i, k, e, h) => [k * 7, (h - 8.29) / 0.26]); halka("Eski", [[d(0.015), 8.55], [d(0.05), 8.565], [d(0.05), 8.62], [d(0.035), 8.63], [d(0.075), 8.69]], (i) => kar(R.silme, [0.65, 1.02, 0.8, 0.9][i])); halka("Pul", [[d(0.075), 8.69], [d(0.09), 8.8]], R.yuz, (i, k, e, h) => [k * 2, (h - 8.69) / 0.11]);
    halka("Eski", [[d(0.09), 8.8], [d(0.2), 8.82], [RE, 8.86], [RE, 8.93]], (i) => kar(R.silme, i < 2 ? 0.5 : 0.95));
  }
  function pencere(I, nis, huc) {
    // Derin pencere: demir parmaklık, üstünde düz taş, onun üstünde üç kademeli mukarnas
    const D = -0.44, p0 = M - 0.5, p1 = M + 0.5, B = D4(p0, p1, 3.0, 4.42); yanlar("kpEski", I, kapa(nis), 0, D, R.silme); pano("kpEski", I, nis, D, R.silme, (u, h) => [u / 1.5, h / 1.5], [B]); yanlar("kpEski", I, kapa(B), D, D - 0.25, kar(R.silme, 0.7)); pano("kpYer", I, B, D - 0.24, R.oyuk); for (let i = 1; i < 9; i++) cubuk(S, "kpDemir", I(p0 + i * 0.111, 3.0, D - 0.06), I(p0 + i * 0.111, 4.42, D - 0.06), 0.011, R.demir, 6); for (let j = 1; j < 11; j++) cubuk(S, "kpDemir", I(p0, 3.0 + j * 0.13, D - 0.05), I(p1, 3.0 + j * 0.13, D - 0.05), 0.01, R.demir, 6);
    { const q = 9; for (let i = 0; i < q; i++) { const F = (t) => [p0 - 0.05 + 1.1 * t, 5.37 - 0.2 * Math.pow(Math.abs(2 * t - 1), 2.2)], a = F(i / q), b = F((i + 1) / q); Y("Eski").dort(I(a[0], a[1], -0.05), I(b[0], b[1], -0.05), I(b[0], 5.37, -0.05), I(a[0], 5.37, -0.05), [a[0], a[1], b[0], b[1], b[0], 5.37, a[0], 5.37], R.silme); Y("Eski").dort(I(b[0], b[1], D), I(b[0], b[1], -0.05), I(a[0], a[1], -0.05), I(a[0], a[1], D), [b[0], 0, b[0], 0.4, a[0], 0.4, a[0], 0], kar(R.silme, 0.75)); } } bant(I, p0 - 0.05, p1 + 0.05, 5.36, 5.42, -0.3, 0.03, R.silme);
    yanlar("kpEski", I, kapa(huc), 0, -0.34, kar(R.silme, 0.82)); pano("kpEski", I, huc, -0.34, kar(R.silme, 0.8), (u, h) => [u / 1.5, h / 1.5]);
    const goz = (u, h, w, y, d0, d1) => { const n = 8, m = 4; ag(Y("Eski"), (i, j) => { const f = PI * (1 - i / n), t = j / m, q = t < 0.55 ? 1 : Math.sqrt(Math.max(0, 1 - ((t - 0.55) / 0.45) ** 2)); return I(u + (w / 2) * Math.cos(f) * q, h + y * t, d0 - (d0 - d1) * Math.sin(f) * q); }, n, m, (i, j) => kar(R.silme, 0.72 + 0.06 * j), (i, j) => [i * 0.05, j * 0.05]); };
    for (const u of [-0.32, 0, 0.32]) goz(M + u, 5.43, 0.31, 0.38, -0.12, -0.3); bant(I, M - 0.42, M + 0.42, 5.8, 5.86, -0.34, -0.06, R.silme); for (const u of [-0.15, 0.15]) goz(M + u, 5.86, 0.27, 0.34, -0.08, -0.28); bant(I, M - 0.17, M + 0.17, 6.2, 6.25, -0.34, -0.05, R.silme); goz(M, 6.25, 0.1, 0.33, -0.05, -0.2);
    // Dıştaki sivri çerçeve çizgisi
    const L = [[0.62, 5.5], [0.62, 5.95], [0.54, 6.25], [0.36, 6.52], [0.16, 6.72], [0, 6.86]]; for (const s of [-1, 1]) for (let i = 0; i + 1 < L.length; i++) cubuk(S, "kpEski", I(M + s * L[i][0], L[i][1], 0), I(M + s * L[i + 1][0], L[i + 1][1], 0), 0.013, R.harc, 5);
  }
  function kaide() {
    const A = KA, zem = -0.6, eg = 0.06; for (let c = 0; c < 4; c++) {
      const k = c * 3, don = (p) => { let q = p; for (let i = 0; i < c; i++) q = [q[1], -q[0]]; return q; }, p = ko(k), q = ko(k + 1), a = don([-A, A]), b = don([A, A]), a2 = don([-A - eg, A + eg]), b2 = don([A + eg, A + eg]), N = hat(a, b), h2 = 0, UV = (v, h) => { const n = c % 2 ? v[1] : v[0]; return [n / 3 + c * 0.3, h / 3]; };
      // Pencereli yüzün altındaki yamuk; ortasında dar delik
      const V = (u, h, d = 0) => { const t = (h - h2) / (HB - h2), m = A - (A - RG * Math.cos(PI / 12)) * t; const n = [Math.sin((c * PI) / 2), Math.cos((c * PI) / 2)], s = [n[1], -n[0]]; return W(n[0] * (m + d) + s[0] * u, n[1] * (m + d) + s[1] * u, h); }, dl = D4(-0.11, 0.11, 0.63, 1.12); pano("kpTaban", V, [[-A, h2], [A, h2], [M, HB], [-M, HB]], 0, R.taban, (u, h) => [u / 3 + c * 0.3 + 0.5, h / 3], [dl]); yanlar("kpEski", V, kapa(dl), 0, -0.4, R.silmeK); pano("kpYer", V, dl, -0.38, R.oyuk);
      { let z; for (let i = 0; i <= 12; i++) { const f = PI * 1.12 - (PI * 1.24 * i) / 12, w = V(Math.cos(f) * 0.17, 1.42 + Math.sin(f) * 0.17, 0.004); if (z) cubuk(S, "kpEski", z, w, 0.011, R.harc, 5); z = w; } }
      Y("Taban").dort(W(...a2, zem), W(...b2, zem), W(...b, h2), W(...a, h2), [0, 0.8, 2.4, 0.8, 2.4, 1, 0, 1], R.taban);
      // Köşe pahı: tepesi kaide köşesinde iki üçgen
      const s0 = ko(k + 1), s1 = ko(k + 2), s2 = ko(k + 3); for (const [m, n] of [[s0, s1], [s1, s2]]) { const u0 = m === s0 ? 0 : 0.6; Y("Pah").dort(W(...b, h2), W(...n, HB), W(...m, HB), W(...m, HB), [0.6, 0, u0 + 0.6, HB / 2.4, u0, HB / 2.4, u0, HB / 2.4], R.pah); } void UV; void p; void q;
    }
  }
  function kulah() {
    const T = W(0, 0, HT), n = 6; for (let k = 0; k < 12; k++) { const p = ko(k, RE), q = ko(k + 1, RE), L = (v, t) => [v[0] * (1 - t), v[1] * (1 - t)], H = (t) => HS + 0.07 + (HT - HS - 0.07) * t, l = 1.96; for (let j = 0; j < n; j++) { const a = j / n, b = (j + 1) / n, m = l / 2 + k * 0.7; Y("Kulah").dort(W(...L(p, a), H(a)), W(...L(q, a), H(a)), W(...L(q, b), H(b)), W(...L(p, b), H(b)), [(m - (l / 2) * (1 - a)) / 3, (a * 6) / 3, (m + (l / 2) * (1 - a)) / 3, (a * 6) / 3, (m + (l / 2) * (1 - b)) / 3, (b * 6) / 3, (m - (l / 2) * (1 - b)) / 3, (b * 6) / 3], kar(R.kulah, 0.98 + 0.03 * ((k * 5) % 3))); }
      // Çubuklar: köşe ve orta çubuk tepeye, aradakiler yarı yola kadar
      for (const [s, t1] of [[0, 0.985], [0.25, 0.7], [0.5, 0.94], [0.75, 0.7]]) { const v = [p[0] + (q[0] - p[0]) * s, p[1] + (q[1] - p[1]) * s], m = 5; for (let j = 0; j < m; j++) { const a = (t1 * j) / m, b = (t1 * (j + 1)) / m; cubuk(S, "kpEski", W(...L(v, a - (j ? 0 : 0.012)), H(a) + 0.012), W(...L(v, b), H(b) + 0.012), 0.048 * (1 - 0.35 * a), kar(R.cubuk, 0.95 + r() * 0.12), 7); } } }
    S.torna("kpEski", P(0, 0), [[0.1, HT - 0.12], [0.07, HT], [0.03, HT + 0.07], [0.001, HT + 0.1]].map(([a, h]) => [a, g + h]), 10, R.cubuk); void T;
  }
  function yer() {
    const n = cep ? 26 : 46, G = 20.4; ag(Y("Zemin"), (i, j) => { const a = G - (2 * G * i) / n, b = -G + (2 * G * j) / n, q = Math.max(1, Math.hypot(a, b) / G); return W(a / q, b / q, Z(a / q, b / q)); }, n, n, R.zemin, (i, j) => [(i / n) * 13, (j / n) * 13]);
    // Bilgi levhası: yeri iki fotoğraftan kesiştirildi
    const c = [2.6, 5.42], z = Z(...c), N0 = hat([c[0] - 0.37, c[1] + 0.03], [c[0] + 0.37, c[1] - 0.03]); cubuk(S, "kpDemir", W(...c, z - 0.2), W(...c, 1.84), 0.03, R.direk, 8); pano("kpLevha", N0, D4(0, N0.l, 1.35, 1.82), 0.045, R.levha, (u, h) => [u / N0.l, (h - 1.35) / 0.47]); kutu("kpDemir", N0, N0.l / 2, 1.35, N0.l, 0.47, 0.03, 0.044, R.arka);
    const bos = (a, b) => Math.max(Math.abs(a), Math.abs(b)) < 3.62, at = (w) => { for (let i = 0; i < 9; i++) { const f = w() * 6.283, q = 3.6 + 14.5 * w() ** 0.8, a = Math.sin(f) * q, b = Math.cos(f) * q; if (!bos(a, b)) return [a, b, Z(a, b)]; } return [9, 9, Z(9, 9)]; };
    otlar(S, o, "kp", cep ? 5000 : 17000, at, R.ot, { boy: [0.1, 0.34] }); otlar(S, o, "kp", cep ? 700 : 2000, at, R.kuru, { boy: [0.12, 0.42] });
    // Külahtaki otlar: fotoğrafta güneydoğu yamacında kümelenmiş
    otlar(S, o, "kp", cep ? 250 : 800, (w) => { const f = 0.35 + w() * 2.1, t = 0.05 + w() * 0.62, q = (RE - 0.05) * (1 - t); return [Math.sin(f) * q * 0.985, Math.cos(f) * q * 0.985, HS + 0.05 + (HT - HS) * t]; }, R.cati, { boy: [0.05, 0.26] });
    const B = []; for (const [a0, a1, b0, b1, m] of [[-16, -9, -12, -3, 12], [6, 15, -15, -6, 12], [-6, 5, -17, -9, 10]]) for (let i = 0; i < m; i++) { const a = a0 + r() * (a1 - a0), b = b0 + r() * (b1 - b0), q = 0.5 + r() * 0.7, v = q * (0.7 + r() * 0.5); B.push([a, b, Z(a, b) + v * 0.6, q, v]); } obek(S, W, "kpYaprak", B, 15000, r, R.cali, 0.09, true, 22);
  }
  o.yap = () => { kaide(); govde(); kulah(); yer(); bosalt(S, o, [[-8, 8, -8, 8]]); };
  // Kümbetin dibindeki ve kavakların altındaki çalılar
  cevreEkle(S, o, (q) => { agacEkle(S, [["cinar", ...P(1.3, 8.0), 0.62, "kavak"], ["cinar", ...P(3.3, 6.9), 0.68, "kavak"], ["cinar", ...P(5.0, 5.6), 0.6, "kavak"]]); for (const [a, b, R, H, n] of [[4.9, 2.6, 0.8, 0.9, 600], [5.8, 4.4, 0.9, 1.0, 700], [-5.0, 2.0, 0.8, 0.8, 550], [-7.2, 4.4, 1.0, 1.1, 750], [7.4, 6.2, 1.0, 1.0, 700], [-9.4, 5.6, 0.9, 0.9, 600]]) yesillik(S, P(a, b), g + Z(a, b) - 0.05, { R, H, n, K: ["#4c6a2e", "#5f8038", "#3b5525"] }, q); });
  return o;
}
