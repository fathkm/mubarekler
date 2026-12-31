// EMÎR BAYINDIR KÜMBETİ (Ahlat, 886 / 1481) ve yanındaki mescidi (882 / 1477-78): pahlı kaide, güneyi kısa sütunlu galeri olarak açılan silindir gövde, basık konik külah.
// Dayanak: Commons'taki elli beş serbest kümbet, yirmi serbest mescit fotoğrafı (Francesco Bini, Dosseman, Volker Höhfeld; CC BY-SA 4.0), KÜRE Ansiklopedi, yer ve yön için OSM sınırları.
import { rasgele } from "./dokular.js";
import { kemerN } from "./bursa-ortak.js";
import { profil, ag, tasDuvar } from "./uc-kumbetler-orgu.js";
import { goz, kusakYol } from "./hudavend-hatun-oyma.js";
import { kf, sirala } from "./tahir-zuhre-orgu.js";
import { kumbet, eskit, nisCizgi, kar, RLk, PI } from "./ahlat-ortak.js";
import { yuvarlakOda } from "./ahlat-ic.js";
import { ahlatMalzeme, RENK, SR, SK, KS, PN } from "./ahlat-doku.js";
import { mescit, MES } from "./ahlat-bayindir-mescit.js";
import { sokakK } from "./cevre-k.js";

const D = PI / 180, F0 = 39.1 * D;
export const A = { R: 3.8, AB: 3.93, AA: 4.55, BH: 0.5, KH: 2.75, N: 12, KOR: 6.62, KUL: 3.75, SR: 4.12, RI: 3.08, FI: -0.16, PAR: 1.72, SUT: 4.0 };
const L = [[2.72, 0.54], [3.06, 0.48], [3.4, 0.34], [3.7, 0.18], [4.14, 0]], KN = Array.from({ length: 8 }, (_, i) => (180 + (i - 3.5) * 25) * D), AC = Array.from({ length: 9 }, (_, i) => (180 + (i - 4) * 25) * D), UC = 67.5 * D;

export function ahlatBayindir(S) {
  const kay = S.t?.kay || [0, 0], C = [kay[0], kay[1]], r = rasgele(1481), cep = !!S.cep, yk = S.ham(0, 0), R = { ...RENK.bayindir, derz: kar(RENK.bayindir.derz, 1.5), kusak: RENK.bayindir.tas.slice(0, 3).map((c) => kar(c, 0.92)) };
  // Haritada yol kümbetin kaidesine biniyor; fotoğraflarda arada kaldırım ve alçak duvar var
  for (const y of S.yollar) y.p = y.p.map((q) => (Math.hypot(q[0] + 10.4, q[1] - 1.3) < 1 ? [-18.4, 4] : q));
  const K = kumbet(S, { C, f0: F0, A, R, r, yk }), { P, W, G, Q, ab, g, Y, YM, sec, oyu, kutu, yanlar, pano } = K, MR = { y: 0.72, n: 8, e: 0.34, b1: A.AA + 0.95 }; let kat = yk;
  const uc = MR.y + MR.n * MR.e, YD = [[-20.5, -36], [-13.9, 2], [-3.6, 17.4], [5, 30]];
  const serbest = (x, y) => {
    const [a, b] = ab(x, y), q = Math.hypot(a, b); kat = S.h(x, y); if (q < A.RI - 0.35) { kat = g + A.FI; return true; } if (Math.abs(a) < 0.3 && b > 0 && b < A.AB + 0.35) { kat = g + (b < 3.4 ? A.FI : K.HT); return true; }
    if (Math.abs(a) < uc && b > A.AB + 0.25 && b < MR.b1 - 0.1) { kat = g + K.HT - (Math.abs(a) < MR.y ? 0 : Math.ceil((Math.abs(a) - MR.y) / MR.e) * (A.KH / 9)); return true; }
    if (Math.max(Math.abs(a), Math.abs(b)) < A.AA + 0.4 || (Math.abs(a) < uc && b > 0 && b < MR.b1 + 0.3)) return false; if (a > 0 && a < A.AA + 2.2 && b > 0.8 && b < 4.9) return false;
    { const m = MES; if (Math.abs(a - m.e0) < m.ew - 0.5 && b > m.b2 + 0.3 && b < m.b3 + 0.4) return Math.abs(a - m.e0) < 1.75; if (a > m.a0 - 0.45 && a < m.a1 + 0.45 && b > m.b0 - 0.45 && b < m.b3 + 0.45) return false; if (Math.abs(a - m.am) < 1.5 && b > m.b0 - 1.9 && b < m.b0) return false; }
    for (let i = 1; i < YD.length; i++) { const p = YD[i - 1], s = YD[i], l = Math.hypot(s[0] - p[0], s[1] - p[1]), d = [(s[0] - p[0]) / l, (s[1] - p[1]) / l], t = (x - p[0]) * d[0] + (y - p[1]) * d[1]; if (t > -0.3 && t < l + 0.3 && Math.abs((x - p[0]) * d[1] - (y - p[1]) * d[0]) < 0.6) return false; } return undefined;
  };
  const kaldirim = (a, b) => { const p = [], q = []; YD.forEach((v, i) => { const u = YD[Math.max(0, i - 1)], w = YD[Math.min(YD.length - 1, i + 1)], l = Math.hypot(w[0] - u[0], w[1] - u[1]), n = [-(w[1] - u[1]) / l, (w[0] - u[0]) / l]; p.push([v[0] + n[0] * a, v[1] + n[1] * a]); q.unshift([v[0] + n[0] * b, v[1] + n[1] * b]); }); return [...p, ...q]; };
  const o = {
    merkez: C, yari: 7, on: [Math.sin(F0 + PI), Math.cos(F0 + PI)], serbest, T: P, P, W, get icKat() { return kat; }, icMerkez: C, tepe: A.KOR + A.KUL - K.H0, vakit: "ogle", duz: [34, 60], hedefKay: [1.4, 3], dolu: [Q(-A.AA, A.AA, -A.AA, MR.b1), Q(MES.a0, MES.a1, MES.b0, MES.b3)], engeller: [], sil: (b) => Math.hypot(b.m[0] - C[0], b.m[1] - C[1]) < 7 || Math.hypot(b.m[0] - 8.2, b.m[1] - 10.5) < 9,
    alan: [["toprak", [...YD, P(26, 26), P(26, -24)]], ["kaldirimZ", kaldirim(0.25, 1.9)]], agac: [["cinar", ...P(16, 9), 0.7], ["cinar", ...P(28, 12), 0.8]], yayDar: [-11, 14], bakis: { u: [Math.sin(F0 + PI + 20 * D), Math.cos(F0 + PI + 20 * D)], e: 0.06, d: 25 }, yuru: [...P(-3, -14), ...P(0, 0)], icMalzeme: () => ahlatMalzeme(cep)
  };
  const Z = (a, b, h = 1.7) => { const p = P(a, b); return [...p, S.h(...p) + h]; }; // yerden göz yüksekliği
  o.ziyaret = () => [
    { yol: [Z(-12, -22), Z(-8.4, -15)], bak: W(0.5, 1, 6), ad: "Emîr Bayındır Kümbeti", yazi: "Akkoyunlu beyi Emîr Bayındır Kasım 1481'de vefat etti; kümbeti eşi Şah Selime Hatun yaptırdı. Arkadaki mescidi ise kendisi, 1477-78'de yaptırmıştı." },
    { yol: [Z(-3.4, -10.4), Z(-1.2, -8.4)], bak: G(0, -3.6, 2.6), ad: "Sütunlu galeri", yazi: "Gövdenin güneyi kapalı değildir: sekiz kısa sütunun taşıdığı kemerler Van Gölü yönüne açılır. Anadolu kümbetleri arasında başka örneği bilinmez." },
    { yol: [Z(4.2, -8.2), Z(5.4, -6)], bak: YM(AC[2] - 0.05)(0, 0.85), ad: "Korkuluğun panoları", yazi: "Sütunların altındaki korkulukta küçük sivri nişler ve dal bezemeli panolar sıralanır. Onların altında burma bir ip ile altıgen geçmeli kuşak kaideyi dolanır." },
    { yol: [Z(6.8, 3), Z(5.6, 7.4), Z(0.9, 7.6)], bak: G(0, 3.6, 2.3), ad: "Kapı", yazi: "Kapı mescide bakar; basamaklar iki yandan çıkar. Mukarnaslı nişi geçme ve dal kuşakları çevirir. Hemen sağ alttaki alçak duvarlı çukurdan mezar katına inilir." },
    { yol: [G(0, 5, 1.2), G(0, 3.5, 1.3), G(0, 1.7, 1.45)], bak: G(-0.2, -3, 1.85), ad: "Ziyaret katı", yazi: "İçeride yuvarlak bir oda, taş bir kubbe ve sütunların arasından gelen ışık vardır. Emîr Bayındır ile 1488-89 kışında ölen oğlu Muhammed alttaki mezar odasında yatar; o oda modellenmedi." },
    { yol: [G(0.1, 3.3, 1.35), G(0, 5, 1.3), Z(-5.6, 7.4), Z(-7.4, 4.4)], bak: W(1.2, 9, 2.6), ad: "Mescidin kıble duvarı", yazi: "Mihrap dışarı yarım sekizgen bir çıkıntı yapar, üstünü küçük bir taş külah örter. Soldaki pencereyi sıra sıra ince dişli bir kemer dolanır. Bu alt pencereler sonradan açılmıştır." },
    { yol: [Z(-9.4, 12), Z(-7.4, 25), Z(MES.e0 - 1, MES.b3 + 8.4)], bak: W(MES.e0, MES.b2, 2.1), ad: "Eyvan", yazi: "Mescide beşik tonozlu bir eyvandan girilir. Yan duvarındaki taşta mimarın adı Baba Can olarak yazılıdır. Kemerin iki yanındaki kitabelerin yazısı modelde bezemeyle gösterildi, mescidin içi modellenmedi." }
  ];
  o.insan = () => [[...P(-6.6, -6.6), S.h(...P(-6.6, -6.6)), P(0, 0), "dua", "hanim"], [...P(MES.e0 - 3, MES.b3 + 4), S.h(...P(MES.e0 - 3, MES.b3 + 4)), P(0, 20), "bagli", cep ? "ceketli" : "amca"]];
  o.yap = () => { taban(); kapali(); korkuluk(); galeri(); kusaklar(); K.kulah({ SR: A.SR, KOR: A.KOR, KUL: A.KUL, n: 12, en: 0.55, liken: 0.75, tepe: [[0.3, -0.26], [0.27, -0.12], [0.2, -0.04], [0.24, 0.08], [0.23, 0.2], [0.13, 0.29], [0.004, 0.33]] }); oda(); mescit(S, K); eskit(S, { ic: (x, y) => { const [a, b] = ab(x, y); return b < 6 && Math.abs(a) < 7 && b > -6; }, dip: yk, L: [[g + 5.85, 0.6, 0.5], [g + 4.77, 0.5, 0.25], [g + A.PAR, 0.8, 0.45], [g + K.HT, 0.6, 0.45]] }); eskit(S, { ic: (x, y) => ab(x, y)[1] >= 6, dip: yk, L: [[yk + MES.H, 1.1, 0.5], [yk + MES.HE, 1, 0.35], [yk + 2.95, 0.5, 0.3], [yk + 0.95, 0.5, 0.45]], liken: 0.7 }); cevre(); };

  function taban() {
    const mz = [[1, 0.2], [2, 0], [3, 0]].map(([k, u]) => K.mazgal(k, u, k === 2 ? -3.05 : -2.35, 0.11, k === 2 ? 0.62 : 0.36)), kp = K.mezarKapi(1, 2.6, 0.38, 0.85); K.kaide({ 1: [mz[0].del, kp.del], 2: [mz[1].del], 3: [mz[2].del] }); mz.forEach((m) => { const { k, u, h, w, b } = m, M = K.KM(k); yanlar("atKaide", M, [[u - w, h], [u - w, h + b], [u + w, h + b], [u + w, h], [u - w, h]], 0, -0.5, kar(R.kaide[1], 0.5)); kutu("atKara", M, u, h - 0.05, 2 * w + 0.1, b + 0.1, -0.5, -0.46); }); K.mezarKapiYap(kp); K.merdiven(MR); K.kusakN({ sr: SK.geo, kapi: 0.55 });
    // fotoğraf 1: kaide üstünde şaşırtmalı uzun altıgen halkalardan geçme kuşak
    { const e = A.AB * Math.tan(PI / A.N), y0 = K.HT + 0.02, H = A.BH - 0.11, sn = 4, p = H / sn, l = e / 4, X = Y("Duz"), w = 0.014; for (let k = 0; k < A.N; k++) { const M = K.DM((k * 2 * PI) / A.N, A.AB), par = k ? [[-e, e]] : [[-e, -0.55], [0.55, e]]; for (const [a, b] of par) { if (b - a < 0.05) continue; X.dort(M(a, y0, 0.017), M(b, y0, 0.017), M(b, y0 + H, 0.017), M(a, y0 + H, 0.017), [0, 0, (b - a) / 4, 0, (b - a) / 4, 0.1, 0, 0.1], kar(R.tas[1], 0.6)); const dl = (u, v, d) => M(Math.max(a, Math.min(b, u)), Math.max(y0, Math.min(y0 + H, v)), d);
        for (let j = 0; j < sn; j++) for (let i = -1; i <= Math.ceil((b - a) / l); i++) { const c = a + (i + (j % 2) * 0.5 + 0.25) * l, m = y0 + (j + 0.5) * p, x = l * 0.36, z = l * 0.6, h = p * 0.4; if (c + z < a || c - z > b) continue; const P6 = [[c - x, m - h], [c + x, m - h], [c + z, m], [c + x, m + h], [c - x, m + h], [c - z, m]], t = kar(sec(R.tas), 0.98 + r() * 0.12); for (let q = 0; q < 6; q++) { const [u0, v0] = P6[q], [u1, v1] = P6[(q + 1) % 6], L2 = Math.hypot(u1 - u0, v1 - v0), nu = (-(v1 - v0) / L2) * w, nv = ((u1 - u0) / L2) * w; X.dort(dl(u0 - nu, v0 - nv, 0.026), dl(u1 - nu, v1 - nv, 0.026), dl(u1 + nu, v1 + nv, 0.03), dl(u0 + nu, v0 + nv, 0.03), [0, 0, 0.05, 0, 0.05, 0.01, 0, 0.01], t); } } } } }
    const x1 = A.AA + 1.9, w = { H: 0.6, en: 0.38, kapak: 0.1 }; K.duvarci(P(A.AA - 0.1, 1.1), P(x1, 1.1), w); K.duvarci(P(x1, 0.9), P(x1, 5.1), w); K.duvarci(P(x1, 4.9), P(uc + 0.1, 4.9), w);
  }
  /* ================= Kapalı kuzey yüzü ================= */
  const NC = nisCizgi(L), KZ = [[-24, 0.3], [24, 0.3], [-47, 0.36], [47, 0.36]];
  function kapali() {
    const w = UC * A.R, dl = [{ u0: -L[0][1], u1: L[0][1], alt: -1, ust: NC }, ...KZ.map(([d, q], i) => { const u = -d * D * A.R, s = i > 1 ? 0.15 : 0.13; return { u0: u - s, u1: u + s, alt: 0.42, ust: kf(s, 0.24, 3.1, u) }; })]; K.govde(0, w, 0, 4.75, dl, { s: 0.42, en: [0.36, 0.75] }); const M = YM(0), c = oyu(1, 2);
    K.nis(M, { L, SY: [4, 3, 2, 1], p: { w: 0.46, y: -A.BH, u: 1.9 }, alt: -A.BH, kapi: "acik", ND: -0.46, yazi: { h: 1.95, en: 0.5, ad: "Serit", sr: SR.yildiz } }); K.cerceve(M, 1.2, 4.62, 0.2, "Kusak", SK.dugum); K.cerceve(M, 0.94, 4.36, 0.2, "Serit", SR.rumi); K.silme(M, 1.24, 4.66, 1.2); K.silme(M, 0.98, 4.4, 1); K.silme(M, 0.71, 4.13, 0.8); K.sivri(M, 0.62, 0.95, 3.2, 1.9, 0.7);
    KZ.forEach(([d, q], i) => { const az = d * D, N = YM(az), s = i > 1 ? 0.15 : 0.13, k = kf(s, 0.24, 3.1), hs = sirala(0.42, 3.1, 0.42); // derin, üstü sivri dar niş
      ag(Y("Duz"), (a, j) => { const f = PI * (a / 10), u = -s * Math.cos(f), h = 0.42 + ((k(u) - 0.42) * j) / 8; return N(u, h, -0.15 * Math.sin(f) * (j === 8 ? 0.15 : 1)); }, 10, 8, (a, j) => kar(R.tas[4], 0.74 + 0.22 * Math.abs(a - 5) / 5)); void hs; Y("Duz").dort(N(-s, 0.42, 0), N(s, 0.42, 0), N(s, 0.42, -0.14), N(-s, 0.42, -0.14), [0, 0, 0.1, 0, 0.1, 0.05, 0, 0.05], R.tas[2]);
      profil(Y("Duz"), N, [[s + 0.03, 0.36], [s + 0.03, 3.1], ...kemerN(s + 0.03, 0.27, 3.1, 16).reverse().slice(1, -1), [-s - 0.03, 3.1], [-s - 0.03, 0.36]], RLk(0.8), c); if (i > 1) for (const [x, m] of [[q, 1.5], [q - 0.07, 0.9]]) profil(Y("Duz"), N, [[x, 0.14], [x, 3.95 - (q - x)], [-x, 3.95 - (q - x)], [-x, 0.14]], RLk(m), c); });
  }
  /* ================= Korkuluk ve panoları ================= */
  const TIP = ["oyuk", "dalli", "kucuk", "kucuk", "kucuk", "kucuk", "dalli", "oyuk"];
  function korkuluk() {
    const c = oyu(2, 1), w = (12.5 * D) * A.R; for (let i = 0; i < 8; i++) { const M = YM(KN[i]), t = TIP[i], X = { oyuk: [0.13, 0.4, 0.98, 0.4, 0.42], kucuk: [0.12, 0.42, 0.98, 0.38, 0.36] }[t], e0 = i === 0 ? w : w, dl = X ? [{ u0: -X[0], u1: X[0], alt: X[1], ust: (u) => X[2] + 0.29 * Math.max(0, 1 - Math.abs(u) / X[0]) ** 0.8 }] : [];
      tasDuvar(Y("Tas"), M, sirala(0, A.PAR, 0.43), () => [-w - (i === 7 ? w : 0), e0 + (i === 0 ? w : 0)], { r, en: [0.36, 0.75], g: 0.0035, dd: 0.011, derz: R.derz, delik: dl, renk: (j, z, u, h) => kar(sec(R.tas, z), (0.9 + z() * 0.14) * K.ton(i, u, h)) });
      if (X) { const [s, y, h, q] = X, ds = -0.11, pt = [[-s, y], [-s, h], [0, h + 0.29], [s, h], [s, y]]; // düz dipli panonun başı üç sıra küçük mukarnas
        yanlar("atDuz", M, [...pt, pt[0]], 0.002, ds, kar(R.tas[3], 0.72)); pano("atDuz", M, pt, ds, kar(R.tas[4], 0.62));
        [[3, 0, 0.1], [2, 0.095, 0.1], [1, 0.19, 0.09]].forEach(([n, dy, b], j) => { const W = s * (1 - dy / 0.33), en = (2 * W) / n; for (let z = 0; z < n; z++) goz(ag, Y("Duz"), M, -W + z * en, -W + (z + 1) * en, h - 0.02 + dy, h - 0.02 + dy + b, ds + 0.012 + j * 0.03, ds + 0.045 + j * 0.03, kar(R.tas[1], 0.95), { n: cep ? 4 : 8, m: cep ? 3 : 6, ek: 0.015, w: 0.85 }); });
        const ky = (x, H, b) => [[x, b], [x, h - 0.1], ...kemerN(x, H, h - 0.1, 20).reverse().slice(1, -1), [-x, h - 0.1], [-x, b]]; profil(Y("Duz"), M, ky(q, q * 1.5, 0.05), RLk(1.5), c); profil(Y("Duz"), M, ky(q - 0.055, q * 1.36, 0.05), RLk(0.6), kar(c, 0.92)); kusakYol(Y("Kusak"), M, ky(q - 0.125, q * 1.2, 0.05), 0.12, 0.014, SK.dugum, KS, () => kar(oyu(i, 1), 1.12)); profil(Y("Duz"), M, ky(s + 0.05, s * 2.7, 0.3), RLk(0.8), c); profil(Y("Duz"), M, [[-s - 0.05, 0.3], [s + 0.05, 0.3]], RLk(0.8), c); }
      else { K.silme(M, 0.52, A.PAR - 0.03, 1.8, 0.04, c); K.cerceve(M, 0.43, A.PAR - 0.13, 0.14, "Kusak", SK.dugum, 0.05); K.silme(M, 0.29, 1.42, 0.7, 0.05, c); K.panoD(M, -0.23, 0.23, 0.06, 0.72, PN.dalli, 0.012, c, { bol: 1 }); K.panoD(M, -0.23, 0.23, 0.72, 1.36, PN.dalli, 0.012, c, { ust: kf(0.23, 0.34, 1.0), bol: 12 }); profil(Y("Duz"), M, [[0.235, 1.0], ...kemerN(0.235, 0.34, 1.0, 20).reverse().slice(1, -1), [-0.235, 1.0]], RLk(0.7), c); } }
    // korkuluğun üst yüzü
    const n = 54; for (let i = 0; i < n; i++) { const a = PI - 112.5 * D + (225 * D * i) / n, b = PI - 112.5 * D + (225 * D * (i + 1)) / n, e = (z, q, h) => YM(z, q)(0, h), k = kar(sec(R.pah), 0.9 + r() * 0.15); Y("Kaide").dort(e(b, A.RI, A.PAR), e(a, A.RI, A.PAR), e(a, A.R + 0.01, A.PAR), e(b, A.R + 0.01, A.PAR), [0, 0, 0.07, 0, 0.07, 0.18, 0, 0.18], k); }
  }
  /* ================= Galeri: sütunlar, başlıklar, kemerler ================= */
  function galeri() {
    const RC = (A.R + A.RI) / 2, y0 = A.PAR, y1 = A.SUT; for (let i = 0; i < 8; i++) sutun(KN[i], RC, y0, y1); for (const s of [-1, 1]) sutun(PI + s * 110.5 * D, RC, y0, y1, true);
    const w = 112.5 * D * A.R, KE = 0.37, dl = AC.map((a, i) => { const u = -(a - PI) * A.R; return i === 0 || i === 8 ? { u0: u - 0.44, u1: u + 0.44, alt: 0, ust: () => 4.06 } : { u0: u - KE, u1: u + KE, alt: 0, ust: (x) => 4.0 + 0.46 * Math.sqrt(Math.max(0, 1 - ((x - u) / KE) ** 2)) }; });
    const ort = { r, en: [0.6, 1.2], g: 0.0035, dd: 0.01, derz: R.derz, renk: (j, z, u, h) => kar(sec(R.tas, z), 0.94 + z() * 0.12) }; tasDuvar(Y("Tas"), YM(PI), [3.985, 4.4, 4.75], () => [-w, w], { ...ort, delik: dl });
    const n = 90, e = (a, q, h) => YM(a, q)(0, h); for (let i = 0; i < n; i++) { const a = PI - 112.5 * D + (225 * D * i) / n, b = a + (225 * D) / n, m = (a + b) / 2; if (AC.some((z, k) => Math.abs(m - z) * A.R < (k % 8 ? KE : 0.44))) continue; Y("Tas").dort(e(a, A.RI, 3.985), e(b, A.RI, 3.985), e(b, A.R, 3.985), e(a, A.R, 3.985), [0, 0, 0.05, 0, 0.05, 0.18, 0, 0.18], kar(R.tas[3], 0.7)); }
    AC.forEach((a, i) => { const M = YM(a), uçta = i === 0 || i === 8, yol = uçta ? [[-0.44, 3.98], [-0.44, 4.06], [0.44, 4.06], [0.44, 3.98]] : Array.from({ length: 15 }, (_, k) => { const f = PI * (1 - k / 14); return [KE * Math.cos(f), 4.0 + 0.46 * Math.sin(f)]; }); yanlar("atTas", M, yol, 0, A.RI - A.R, kar(R.tas[1], 0.78)); if (uçta) { K.gulce(M, 0, 4.4, 0.15, PN.gul, oyu(i, 1)); profil(Y("Duz"), M, Array.from({ length: 21 }, (_, k) => { const f = (PI * k) / 20; return [0.48 * Math.cos(f), 4.08 + 0.56 * Math.sin(f)]; }), RLk(0.8), oyu(i, 2)); } else profil(Y("Duz"), M, Array.from({ length: 21 }, (_, k) => { const f = (PI * k) / 20; return [(KE + 0.12) * Math.cos(f), 4.02 + 0.6 * Math.sin(f)]; }), RLk(0.35), kar(R.tas[2], 0.95)); });
  }
  function sutun(az, RC, y0, y1, bitisik = false) {
    const c = YM(az, RC)(0, 0).slice(0, 2), q = bitisik ? 0.24 : 0.31, kc = kar(sec(R.tas), 0.98 + r() * 0.08), n = cep ? 14 : 24, h = (z) => g + z, yb = y1 - 0.56;
    S.torna("atDuz", c, [[q + 0.1, h(y0)], [q + 0.1, h(y0 + 0.07)], [q + 0.07, h(y0 + 0.09)], [q + 0.085, h(y0 + 0.14)], [q + 0.05, h(y0 + 0.2)], [q + 0.02, h(y0 + 0.23)], [q, h(y0 + 0.28)]], n, kar(R.tas[2], 1.04)); S.torna("atTas", c, [[q, h(y0 + 0.28)], [q * 0.985, h((y0 + yb) / 2)], [q * 0.97, h(yb)]], n, kc, 0.5);
    S.torna("atDuz", c, [[q * 0.97, h(yb)], [q + 0.03, h(yb + 0.015)], [q + 0.03, h(yb + 0.05)], [q, h(yb + 0.06)]], n, kc);
    // iki sıra gözlü başlık: yuvarlaktan kareye açılır
    const M = (u, v, d = 0) => { const a = az + PI - u / 1, k = 1; void k; return [c[0] + Math.sin(F0 + a) * d, c[1] + Math.cos(F0 + a) * d, h(v)]; }, N = 16, B0 = yb + 0.05, B1 = yb + 0.2, B2 = y1 - 0.13, kar2 = bitisik ? 0.3 : 0.39;
    // fotoğraf 1: altta kısa sivri yaprak sırası, üstünde kareye açılan iri içbükey yüzler
    for (let i = 0; i < N; i++) { const u0 = (i * 2 * PI) / N, u1 = u0 + (2 * PI) / N, um = (u0 + u1) / 2, k = kar(R.tas[2], 0.94 + (i % 3) * 0.04); Y("Duz").dort(M(u0, B0, q + 0.012), M(u1, B0, q + 0.012), M(u1, B0 + 0.09, q + 0.05), M(u0, B0 + 0.09, q + 0.05), [0, 0, 0.03, 0, 0.03, 0.03, 0, 0.03], kar(k, 0.8)); Y("Duz").dort(M(u0, B0 + 0.09, q + 0.05), M(u1, B0 + 0.09, q + 0.05), M(um, B1 + 0.05, q + 0.075), M(um, B1 + 0.05, q + 0.075), [0, 0, 0.03, 0, 0.03, 0.03, 0, 0.03], kar(k, 1.12)); }
    { const n2 = cep ? 24 : 48, m = 6, kare = (u) => { const t = ((((u % (PI / 2)) + PI / 2) % (PI / 2)) + 0) - PI / 4, e = Math.cos(PI / 4 - Math.abs(t)); void e; const w = ((u + PI / 4) % (PI / 2) + PI / 2) % (PI / 2) - PI / 4; return Math.min(1.3, 1 / Math.cos(w)) * kar2; }, rr = (i, j) => { const u = (i / n2) * 2 * PI, v = j / m, f = (u * 8) / (2 * PI) + 0.5, s = Math.abs(Math.sin(PI * f)); return q + 0.015 + (kare(u) - q - 0.015) * v ** 1.25 - 0.075 * s * Math.sin(PI * Math.min(1, v * 0.95)); }; ag(Y("Duz"), (i, j) => M((i / n2) * 2 * PI, B1 - 0.03 + ((B2 - B1 + 0.03) * j) / m, rr(i, j)), n2, m, (i, j) => { const s = Math.abs(Math.sin(PI * ((i / n2) * 8 + 0.5))); return kar(R.tas[2], 1.1 - 0.42 * s * Math.sin(PI * Math.min(1, (j / m) * 0.9)) - 0.08 * (j / m)); }, (i, j) => [i * 0.012, j * 0.012]); }
    const F = K.DM(az, 0), fr = [Math.sin(F0 + az), Math.cos(F0 + az)]; void F; S.kutu("atDuz", c, [-fr[1], fr[0]], h(y1 - 0.09), bitisik ? 0.66 : 0.86, 0.74, 0.1, kar(R.tas[2], 1.02), 0.9); S.kutu("atDuz", c, [-fr[1], fr[0]], h(y1 - 0.14), bitisik ? 0.6 : 0.78, 0.68, 0.05, kar(R.tas[3], 0.9), 0.8);
  }
  function kusaklar() {
    const t = R.tas[2]; K.kaval(4.76, 0, 0.022, t); K.halka(4.79, 0.3, 0.018, "Kusak", SK.dugum, oyu); K.kaval(5.12, 0.014, 0.022, t); K.serit(5.14, 5.24, 0.02, 0.03, t, 0.95); K.kaval(5.25, 0.03, 0.016, t); K.halka(5.27, 0.36, 0.045, "Serit", SR.rumi, (u) => kar(R.oyma, 1.04 + 0.05 * Math.sin(u))); K.kaval(5.65, 0.045, 0.02, t); K.serit(5.67, 5.8, 0.055, 0.06, t, 0.98);
    // fotoğraf 1: iki sıra dar, sığ göz; altta küçük üçgen uçlar, üstte ince kemercik dizisi ve düz taşma
    { const n = cep ? 80 : 128, en = K.tam / n; for (let i = 0; i < n; i++) { const M = K.YM(-(i * en) / A.R), k = kar(R.tas[i % 3], 0.9); Y("Duz").dort(M(-en * 0.5, 5.885, 0.075), M(0, 5.82, 0.066), M(0, 5.82, 0.066), M(en * 0.5, 5.885, 0.075), [0, 0, 0.02, 0, 0.02, 0.02, 0, 0.02], k); } }
    K.gozSira([[5.88, 6.12, 0.055, 0.115, 0, 0.78, 0.035, 0.35], [6.13, 6.3, 0.105, 0.15, 0, 0.8, 0.03, 0.2]], cep ? 80 : 128); K.serit(6.12, 6.135, 0.115, 0.13, t, 1.05); K.kaval(6.31, 0.15, 0.016, t); K.gozSira([[6.33, 6.45, 0.155, 0.17, 0, 0.7, 0.008, 0.2]], 96, { c: R.tas.slice(0, 3) }); K.kaval(6.46, 0.175, 0.012, t); K.serit(6.475, A.KOR, 0.18, 0.27, t, 0.62);
  }
  function oda() {
    const rk = R.tas.map((c) => kar(c, 0.86)), dz = kar(R.derz, 0.7), rI = A.RI, u = (d) => d * rI; yuvarlakOda(K, S, { on: "at", RI: rI, FI: A.FI, KH: 4.85, DH: 2.0, dos: null, renkler: rk, derz: dz, bolme: [{ az: 0, yw: UC, delik: [{ u0: -0.46, u1: 0.46, alt: -1, ust: () => 1.9 }] }, { az: PI, yw: 112.5 * D, h1: A.PAR }, { az: PI, yw: 112.5 * D, h0: 3.985, delik: AC.map((a, i) => { const c = u(a - PI), w = i % 8 ? 0.37 : 0.44; return { u0: c - w, u1: c + w, alt: 0, ust: i % 8 ? (x) => 4.0 + 0.46 * Math.sqrt(Math.max(0, 1 - ((x - c) / w) ** 2)) : () => 4.06 }; }) }] });
    // kapalı bölümün galeriye bakan uçları
    for (const s of [-1, 1]) { const e = (q, h) => YM(s * UC, q)(0, h), H = sirala(A.PAR, 3.985, 0.42); for (let i = 0; i + 1 < H.length; i++) { const p = [e(A.RI, H[i]), e(A.R, H[i]), e(A.R, H[i + 1] - 0.005), e(A.RI, H[i + 1] - 0.005)]; Y("Tas").dort(...(s > 0 ? [p[1], p[0], p[3], p[2]] : p), [0, 0, 0.18, 0, 0.18, 0.1, 0, 0.1], kar(sec(R.tas), 0.94)); } }
    { const y = A.FI - 0.003; Y("Kaide").dort(G(-0.46, A.RI - 0.04, y), G(0.46, A.RI - 0.04, y), G(0.46, A.R - 0.4, y), G(-0.46, A.R - 0.4, y), [0, 0, 0.2, 0, 0.2, 0.1, 0, 0.1], R.kaide[2]); Y("Kaide").dort(G(-0.46, A.R - 0.42, K.HT + 0.01), G(0.46, A.R - 0.42, K.HT + 0.01), G(0.46, A.R - 0.42, y), G(-0.46, A.R - 0.42, y), [0, 0, 0.2, 0, 0.2, 0.1, 0, 0.1], kar(R.kaide[2], 0.8)); }
    // Kapı boşluğunun iki yanı arkadan da kapalı: yürüyüş ızgarası boşluğu duvar içi saymasın
    for (const s of [-1, 1]) { const N = YM(0), x = s * 0.452, a = N(x, A.FI, -0.93), b = N(x, A.FI, 0.04), c = N(x, 1.9, 0.04), d = N(x, 1.9, -0.93), v = [0, 0, 0.2, 0, 0.2, 0.5, 0, 0.5], k = kar(R.tas[3], 0.75); Y("Tas").dort(a, b, c, d, v, k); Y("Tas").dort(a, d, c, b, v, k); }
    // güneydeki küçük niş
    const M = (a, h, d = 0) => { const z = K.f0 + PI + a / rI; return [C[0] + Math.sin(z) * (rI - d), C[1] + Math.cos(z) * (rI - d), g + h]; }, c = kar(rk[2], 1.05); ag(Y("Duz"), (a, j) => { const q = (a / 10) * 2 - 1, k = kf(0.19, 0.24, 0.95); return M(q * 0.19, 0.1 + ((k(q * 0.19) - 0.1) * j) / 6, 0.02); }, 10, 6, kar(rk[4], 0.45)); profil(Y("Duz"), M, [[0.22, 0.06], [0.22, 0.95], ...kemerN(0.22, 0.28, 0.95, 18).reverse().slice(1, -1), [-0.22, 0.95], [-0.22, 0.06]], RLk(1.3), c);
  }
  function cevre() {
    K.duvarci(YD[0], YD[1], { H: 0.62, en: 0.4, tas: [0.5, 0.95] }); K.duvarci(YD[1], YD[2], { H: 0.62, en: 0.4, tas: [0.5, 0.95] }); K.duvarci(YD[2], YD[3], { H: 0.62, en: 0.4, tas: [0.5, 0.95] });
    const bos = (a, b) => !(Math.max(Math.abs(a), Math.abs(b)) < A.AA + 0.15) && !(a > -4 && a < 9 && b > 0 && b < 26) && !(a > 0 && a < 7 && b > 0.6 && b < 5.4), ic = (x, y) => { let i = 1; while (i < YD.length - 1 && y > YD[i][1]) i++; const [p, q] = [YD[i - 1], YD[i]]; return x > p[0] + ((q[0] - p[0]) * (y - p[1])) / (q[1] - p[1]) + 0.4; }, kb = (189 * PI) / 180;
    for (let i = 0; i < 26; i++) { const a = 8 + r() * 15, b = -20 + r() * 38; if (bos(a, b)) K.mezarTasi(...P(a, b), kb + PI / 2 + (r() - 0.5) * 0.5, 0.25 + r() * 0.5, { sus: null }); }
    K.otlar(4800, (z) => { const a = -9 + z() * 32, b = -23 + z() * 46, p = P(a, b); return bos(a, b) && ic(...p) ? p : null; }, { boy: [0.12, 0.38], d: 3 });
  }
  // Kümbetin yanındaki iri ardıç öbekleri; yazın kurumuş otlar
  { const once = o.yap; o.yap = () => { once(); const A2 = sokakK(S, 503); for (const [a, b, R, H] of [[10.6, -1.6, 1.9, 3.1], [12.9, -0.2, 1.7, 2.7], [11.8, -3.6, 1.3, 2.0]]) A2.cali(P(a, b), R, H, { n: 390, boy: 0.29, c: ["#3c4a2b", "#4b5a33", "#2e3a22", "#5d6b3f"] }); A2.otK(P, 260, (q) => [-3 + q() * 27, -22 + q() * 42], ["#b09a5c", "#c4ae70", "#8f8148", "#a08d52"], { boy: [0.12, 0.4], disi: (a, b) => (Math.abs(a) < A.AA + 0.3 && Math.abs(b) < A.AA + 0.3) || (a > -4 && a < 9 && b > 0 && b < 26) || a < 2 + (-b) * 0.05 && b < -8 }); }; }
  return o;
}
