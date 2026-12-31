// HASAN PADİŞAH KÜMBETİ (Ahlat, Receb 673 / Ocak 1275): dört yüzü eğik kaide, on iki kenarlı kuşak, zincir şeritlerle sekize bölünen silindir gövde, ak taş kuşak, kaburgalı sivri külah.
// Dayanak: Commons'taki otuz dört serbest fotoğraf (Francesco Bini, Dosseman; CC BY-SA 4.0) ve KÜRE Ansiklopedi. Ölçüler fotoğraf oranından kestirildi.
// Kuzeyinde, külahı ve gövdesi yıkılmış Yarım Kümbet durur; o da kaidesiyle modellendi.
import { rasgele } from "./dokular.js";
import { renk } from "./yapi.js";
import { kemerN } from "./bursa-ortak.js";
import { profil, ag } from "./uc-kumbetler-orgu.js";
import { kusakYol } from "./hudavend-hatun-oyma.js";
import { kf, sirala } from "./tahir-zuhre-orgu.js";
import { kumbet, eskit, nisCizgi, kar, RLk, PI } from "./ahlat-ortak.js";
import { ahlatMalzeme, RENK, SR, SK, KS, PN } from "./ahlat-doku.js";

const A = { R: 4.1, AB: 4.24, AA: 4.85, BH: 0.46, KH: 2.6, N: 12, KOR: 7.55, KUL: 7.7, SR: 4.46 }, B = { R: 4.3, AB: 4.42, AA: 5.05, BH: 0.46, KH: 2.7, N: 12 };
const LK = [[1.92, 0.48], [2.24, 0.47], [2.52, 0.42], [2.8, 0.34], [3.06, 0.25], [3.32, 0.16], [3.7, 0]], LP = [[2.28, 0.44], [2.64, 0.41], [2.98, 0.33], [3.32, 0.2], [3.74, 0]];

export function ahlatHasan(S) {
  const kay = S.t?.kay || [0, 0], C = [kay[0], kay[1]], r = rasgele(1275), cep = !!S.cep, MAT = ([x, y, z]) => [x * 0.76, y * 0.93, z * 1.24], R = { ...RENK.hasan, tas: RENK.hasan.tas.map(MAT), kaide: RENK.hasan.kaide.map(MAT), kusak: RENK.hasan.kusak.map(MAT), oyma: MAT(RENK.hasan.oyma) }, YC = [C[0] - 3, C[1] + 25];
  // Haritadaki servis yolu kümbetin dibine giriyor: önünde kesilir
  for (const y of S.yollar) if (y.tur === "service") y.p = y.p.filter(([a, b]) => !(Math.abs(a) < 14 && Math.abs(b) < 40)); S.yollar = S.yollar.filter((y) => y.p.length > 1);
  const K = kumbet(S, { C, A, R, r, yk: S.ham(...C) }), Y2 = kumbet(S, { C: YC, A: B, R: { ...R, tas: RENK.timur.tas, kaide: RENK.timur.kaide }, r: rasgele(1276), yk: S.ham(...C) });
  const { P, W, G, ab, Q, g, yk, YM, Y, oyu, sec, kutu } = K, MB = { y: 0.72, n: 8, e: 0.38, b1: A.AA + 0.2 }; let kat = yk, mr, mr2;
  const uc = MB.y + MB.n * MB.e, L8 = (PI * A.R) / 8, dh = A.KH / 9;
  const serbest = (x, y) => {
    const [a, b] = ab(x, y); kat = S.h(x, y); if (Math.abs(a) < uc && b > A.AB + 0.25 && b < MB.b1 - 0.1) { kat = g + K.HT - (Math.abs(a) < MB.y ? 0 : Math.ceil((Math.abs(a) - MB.y) / MB.e) * dh); return true; }
    if (Math.max(Math.abs(a), Math.abs(b)) < A.AA + 0.4 || (Math.abs(a) < uc && b > 0 && b < MB.b1 + 0.35)) return false; if (a > 0 && a < A.AA + 2.4 && b > 0.9 && b < 4.9) return false;
    if (Math.max(Math.abs(x - YC[0]), Math.abs(y - YC[1])) < B.AA + 0.5) return false; return undefined;
  };
  const QY = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [YC[0] + a * B.AA, YC[1] + b * (B.AA + (b > 0 ? 0.4 : 0))]);
  const o = {
    merkez: C, yari: 7.5, on: [0, 1], serbest, T: P, P, W, get icKat() { return kat; }, icMerkez: C, tepe: A.KOR + A.KUL - K.H0, vakit: "sabah", duz: [36, 62], hedefKay: [0, 0], dolu: [Q(-A.AA, A.AA, -A.AA, MB.b1), QY], engeller: [], sil: (b) => Math.hypot(b.m[0] - C[0], b.m[1] - C[1]) < 12 || Math.hypot(b.m[0] - YC[0], b.m[1] - YC[1]) < 12,
    alan: [["#a8904f", Array.from({ length: 40 }, (_, i) => { const f = (i / 40) * 2 * PI, k = 1 + 0.07 * Math.sin(3 * f) + 0.06 * Math.sin(7 * f + 1) + 0.03 * Math.sin(13 * f); return P(29 * k * Math.sin(f), 8 + 34 * k * Math.cos(f)); })]],
    agac: [["cam", ...P(-19, 14), 0.5], ["cam", ...P(19, 9), 0.55], ["cinar", ...P(-23, 28), 0.8], ["cinar", ...P(-30, 6), 0.85]], bakis: { u: [Math.sin(0.24), Math.cos(0.24)], e: 0.035, d: 17 }, yuru: [...P(4, 15), ...P(0, 8)], icMalzeme: () => ahlatMalzeme(cep)
  };
  const ye = (p, h = 1.65) => [p[0], p[1], S.h(p[0], p[1]) + h]; // göz yerden
  o.ziyaret = () => [
    { yol: [W(12, 25, 4.8), W(9, 20, 3.2)], bak: W(0, 0, 7.4), ad: "Hasan Padişah Kümbeti", yazi: "Kapıdaki kitabeye göre kümbet, Ocak 1275'te Hüsâmeddin Hasan Aka'nın oğlu, emîrler emîri Mahmud için yapılmıştır. Ahlat'ta Ulu Kümbet'ten sonraki en büyük kümbettir." },
    { yol: [ye(W(5.4, 13, 0)), ye(W(1.6, 11.6, 0))], bak: G(0, 4.2, 1.6), ad: "Kuzeydeki kapı", yazi: "Kapıya iki yandan dar taş basamaklarla çıkılır. Nişi yedi sıra mukarnas doldurur, her gözün içine küçük bir palmet işlenmiştir. Burma sütunceler nişin iki yanında durur." },
    { yol: [ye(W(0.6, 12.6, 0)), ye(W(-1.2, 10.8, 0))], bak: G(0, 4.2, 3.6), ad: "Kitabe ve çerçeve", yazi: "Nişin üstündeki iki satırlık kitabe yapım tarihini verir. Yazıyı fotoğraflardan güvenle okuyamadığımız için modelde yerine dal bezemesi kondu." },
    { yol: [ye(W(7, 11, 0)), ye(W(9.6, 9, 0))], bak: YM(PI / 4)(0, 4.2), ad: "Zincir şeritler ve gülçeler", yazi: "Gövdeyi zincir örgülü şeritler sekiz bölüme ayırır. Her bölümün üstünde çift kemer, kemerlerin içinde birer gülçe vardır; toplamı on altıdır." },
    { yol: [W(10.4, 5.4, 2.4), W(9.6, 3.6, 1.8)], bak: W(4.6, 2.9, 0.9), ad: "Mezar katının kapısı", yazi: "Asıl kabirler alttaki kare odadadır; kapısı doğu yüzünün kuzey ucundadır. İçeride üç mezar bulunur, birinde vezir Hasan Ali yatar. Bu odanın serbest bir fotoğrafını bulamadığımız için içini modellemedik." },
    { yol: [ye(W(11.4, -3, 0)), ye(W(9.4, -9.4, 0)), ye(W(4, -12.6, 0))], bak: G(0, -3.6, 3.4), ad: "Güney penceresi", yazi: "Doğu, güney ve batıda mukarnaslı birer pencere açılır. Yapı büyük ölçüde yıkılmıştı; 1969'da başlayan onarımda kuzeydeki çeyrek dışında gövde ile külah yenilendi." },
    { yol: [W(-9.6, -8, 3.4), W(-12, 2, 3), W(-11, 14.6, 3.2)], bak: W(-3, 25, 1.9), ad: "Yarım Kümbet", yazi: "Kuzeydeki yapıdan bugün yalnız mezar katı ve gövdenin dibi kalmıştır; bu yüzden Yarım Kümbet denir." }
  ];
  o.insan = () => [[...P(3.4, 10.4), S.h(...P(3.4, 10.4)), P(0, 4), "dua", "hanim"], [...P(-3.2, 9.2), S.h(...P(-3.2, 9.2)), P(0, 4), "bagli", cep ? "ceketli" : "amca"]];
  o.yap = () => { taban(); govde(); kusaklar(); K.kulah({ SR: A.SR, KOR: A.KOR, KUL: A.KUL, n: 16, en: 0.7, liken: 0.32, kab: [{ n: 18, t0: 0, t1: 0.985, q: 0.075, c: 0.86 }, { n: 18, t0: 0, t1: 0.66, q: 0.075, faz: 0.5, c: 0.86 }] }); yarim(); const u = (q, C) => (x, y) => Math.max(Math.abs(x - C[0]), Math.abs(y - C[1])) < q; eskit(S, { ic: u(6.6, C), dip: yk, L: [[g + 7.0, 0.7, 0.55], [g + 6.0, 0.8, 0.3], [g + K.HT, 0.6, 0.4]] }); eskit(S, { ic: u(6.6, YC), dip: Y2.yk, L: [[Y2.g + Y2.HT, 0.6, 0.45], [Y2.g + 0.95, 0.4, 0.3]] }); cevre(); };

  function taban() {
    const mz = [K.mazgal(1, -0.2, -1.75), K.mazgal(2, 0, -1.75), K.mazgal(3, 0, -1.75)], kp = K.mezarKapi(1, 2.75, 0.4, 0.95); K.kaide({ 1: [mz[0].del, kp.del], 2: [mz[1].del], 3: [mz[2].del] }); mz.forEach((m) => K.mazgalYap(m, PN.gul)); K.mezarKapiYap(kp); mr = K.merdiven(MB); { const L = (u, h, d = 0.03) => G(-u, MB.b1 + d, h), h0 = K.HT - 1.0, h1 = K.HT - 0.56; for (const [p, d, c] of [[0.02, 0.028, "#5d5236"], [0, 0.034, "#d9bd62"]]) S.b("atDuz").dort(L(0.4 - p, h0 - p, d), L(0.98 + p, h0 - p, d), L(0.98 + p, h1 + p, d), L(0.4 - p, h1 + p, d), [0, 0, 0.15, 0, 0.15, 0.1, 0, 0.1], renk(c)); } K.kusakN({ sr: SK.hasir, kapi: 0.5 });
    // kaidenin dibini dolanan basamak
    { const x = A.AA + 0.3; K.etek({ 0: [[-x, -uc - 0.05], [uc + 0.05, x]], 1: [[-x, -4.6], [-1.1, x]], 2: [[-x, x]], 3: [[-x, x]] }); }
    const x0 = A.AA - 0.2, x1 = A.AA + 1.9, y0 = 1.3, y1 = 4.4; K.duvarci(P(x0 + 0.2, y0), P(x1, y0), { H: 0.55, en: 0.34 }); K.duvarci(P(x1, y0 - 0.17), P(x1, y1 + 0.17), { H: 0.55, en: 0.34 }); K.duvarci(P(x1, y1), P(x0 + 0.2, y1), { H: 0.55, en: 0.34 });
  }
  function govde() {
    const SG = { w: 0.28, y: 0.04, s: 4.55, H: 0.3 }, ZB = 5.95;
    for (let k = 0; k < 8; k++) {
      const az = (k * PI) / 4, M = YM(az), dl = k % 2 ? [{ u0: -SG.w, u1: SG.w, alt: SG.y, ust: kf(SG.w, SG.H, SG.s) }] : [{ u0: -(k ? LP : LK)[0][1], u1: (k ? LP : LK)[0][1], alt: -1, ust: nisCizgi(k ? LP : LK) }]; K.govde(az, L8, 0, ZB, dl, { k });
      // bölmeler arasındaki zincir şerit
      const N = YM(az - PI / 8); kusakYol(Y("Serit"), N, [[0.13, 0.32], [0.13, ZB]], 0.26, 0.02, SR.zincir, KS, oyu, { s0: k * 0.3 }); for (const s of [-1, 1]) profil(Y("Duz"), N, s > 0 ? [[0.19, 0.06], [0.19, ZB]] : [[-0.19, ZB], [-0.19, 0.06]], RLk(1), oyu(k, s)); for (const s of [-1, 1]) profil(Y("Duz"), N, [[s * 0.15, 0.3], [-s * 0.15, 0.08]], RLk(0.9), oyu(k, 1)); kutu("atDuz", N, 0, 0.03, 0.42, 0.045, 0, 0.03, oyu(k, 2));
      kemerler(k, M, ZB); (k % 2 ? sagir : tac)(k, M, SG);
    }
  }
  function kemerler(k, M, ZB) {
    const c = oyu(k, 4), w = L8 - 0.19, x = (w + 0.17) / 2, q = (w - 0.17) / 2; for (const s of [-1, 1]) { profil(Y("Duz"), M, Array.from({ length: 29 }, (_, i) => { const f = (PI * i) / 28; return [s * x + q * Math.cos(f), 5.2 + 0.6 * Math.sin(f)]; }), RLk(1.1), c); K.gulce(M, s * x, 5.22, 0.16, [PN.gul, PN.yildiz, PN.halka, PN.cark][(k * 2 + (s > 0 ? 1 : 0)) % 4], c); K.gulce(M, s * x, 5.84, 0.055, PN.cark, c); }
    kusakYol(Y("Serit"), M, [[0.12, 4.98], [0.12, ZB]], 0.24, 0.02, SR.zincir, KS, oyu, { s0: 0.2 }); profil(Y("Duz"), M, [[0.17, ZB], [0.17, 5.1], [0.18, 4.96], [0.2, 4.9], [0.12, 4.88], [0.06, 4.82], [0, 4.72], [-0.06, 4.82], [-0.12, 4.88], [-0.2, 4.9], [-0.18, 4.96], [-0.17, 5.1], [-0.17, ZB]].reverse(), RLk(1), c);
  }
  // Üçgen kesitli ince niş; dipte zikzak
  function sagir(k, M, { w, y, s, H }) {
    const D = -0.24, dH = sirala(y, s, 0.41), kd = kf(w, H, s); for (const e of [-1, 1]) { const n = (u, h, d = 0) => M(e * u, h, D * (1 - u / w) + d), don = (p) => (e > 0 ? p : [p[1], p[0], p[3], p[2]]); for (let j = 0; j + 1 < dH.length; j++) { const p = [[0, dH[j] + 0.004], [w, dH[j] + 0.004], [w, dH[j + 1] - 0.004], [0, dH[j + 1] - 0.004]].map((q) => n(...q)), t = r(); Y("Tas").dort(...don(p), [t, 0, t + 0.09, 0, t + 0.09, 0.1, t, 0.1], kar(sec(R.tas), 0.9 + r() * 0.12)); } for (let z = 0; z < 5; z++) for (const x of [0.02, 0.15]) { const h = y + 0.1 + z * 0.16, p = [n(x, h, 0.012), n(x + 0.12, h + 0.09, 0.012), n(x + 0.12, h + 0.14, 0.012), n(x, h + 0.05, 0.012)]; Y("Duz").dort(...don(p), [0, 0, 0.03, 0, 0.03, 0.01, 0, 0.01], oyu(k, z)); } }
    ag(Y("Duz"), (i, j) => { const u = -w + (2 * w * i) / 16, t = j / 5; return M(u, s + (kd(u) - s) * t, D * (1 - Math.abs(u) / w) * (1 - t ** 1.6)); }, 16, 5, (i, j) => kar(R.tas[2], 0.62 + 0.3 * (j / 5))); Y("Duz").dort(M(-w, y, 0), M(w, y, 0), M(0, y, D), M(0, y, D), [0, 0, 0.1, 0, 0.05, 0.05, 0.05, 0.05], R.tas[1]);
    const yol = (q) => [[w + q, y], [w + q, s], ...kemerN(w + q, H + q * 1.05, s, 26).reverse().slice(1, -1), [-w - q, s], [-w - q, y]]; kusakYol(Y("Serit"), M, yol(0.13), 0.075, 0.014, SR.burma, KS, oyu); for (const q of [0.025, 0.155]) profil(Y("Duz"), M, yol(q), RLk(0.8), oyu(k, 1));
  }
  function tac(k, M) {
    if (k) { K.nis(M, { L: LP, SY: [4, 3, 3, 1], p: { w: 0.42, y: 0, u: 1.5 } }); K.cerceve(M, 0.82, 4.5, 0.16, k === 2 ? "Serit" : "Kusak", k === 2 ? SR.yildiz : SK.geo); K.silme(M, 0.85, 4.53, 0.9); K.silme(M, 0.655, 4.335, 0.6); K.sivri(M, 0.5, 0.72, 3.2, 1.8, 0.7); K.gulce(M, 0, 4.12, 0.15, k === 2 ? PN.cark : PN.halka, oyu(k, 1)); return; }
    K.nis(M, { L: LK, SY: [4, 5, 4, 3, 3, 1], p: { w: 0.4, y: -A.BH, u: 1.35 }, alt: -A.BH, kapi: "ahsap", ahsap: [0.12, 0.07, 0.055], ND: -0.5 });
    K.cerceve(M, 1.06, 4.62, 0.15, "Serit", SR.rumi); K.cerceve(M, 0.86, 4.4, 0.24, "Kusak", SK.geo); K.silme(M, 1.09, 4.65); K.silme(M, 0.885, 4.43, 1.1); K.silme(M, 0.6, 4.14, 0.6); K.panoD(M, -0.56, 0.56, 3.88, 4.12, PN.yazi, 0.012, kar(R.oyma, 1.04), { bol: 6, tk: 1 }); K.sivri(M, 0.54, 0.75, 3.0, 1.7, 0.6);
  }
  function kusaklar() {
    const t = R.tas[2]; K.kaval(5.96, 0, 0.022, t); K.halka(5.99, 0.21, 0.018, "Kusak", SK.hasir, oyu); K.kaval(6.22, 0.012, 0.02, t); K.akKusak(6.25, 6.68, 0.05); K.serit(6.68, 6.94, 0.03, 0.035, R.tas, 1, 1);
    const at = (z, j) => { const f = ((((z / PI) * 180) % 360) + 360) % 360; return j < 2 && Math.abs(f - 195) < 4.6; }; K.gozSira([[6.94, 7.18, 0.04, 0.12, 0, 0.8, 0.05, 0.4], [7.18, 7.44, 0.12, 0.2, 3]], 72, { atla: at }); K.isikDeligi((195 * PI) / 180, 6.94, 7.42, 0.29); K.kaval(7.455, 0.2, 0.016, t); K.serit(7.47, A.KOR, 0.2, 0.3, t, 0.75);
  }
  /* ---------- Yarım Kümbet ---------- */
  function yarim() {
    const Z = Y2, mz = [Z.mazgal(1, 0, -1.7), Z.mazgal(3, 0, -1.7)]; Z.kaide({ 1: [mz[0].del], 3: [mz[1].del] }, { leke: 0.8 }); mz.forEach((m) => Z.mazgalYap(m, null)); mr2 = Z.merdiven({ y: 0.8, n: 8, e: 0.4, b1: B.AA + 0.3 }); Z.kusakN({ sr: SK.hasir, kapi: 0.6 });
    // gövdeden kalan alçak halka: kuzey kapısı ve yıkık uçlar
    const D = PI / 180; for (const [a0, a1, H] of [[9, 62, 0.95], [62, 118, 0.7], [242, 298, 0.7], [298, 351, 0.95]]) { const a = ((a0 + a1) / 2) * D, w = ((a1 - a0) / 2) * D, M = Z.YM(a), I = (u, h, d = 0) => Z.YM(a + u / 3.45, 3.45 - d)(0, h), hs = sirala(0, H, 0.33); Z.govde(a, w * B.R, 0, H, [], { k: a0 }); for (let j = 0; j + 1 < hs.length; j++) for (let i = 0; i < 6; i++) { const t0 = -w * 3.45 + (2 * w * 3.45 * i) / 6, t1 = t0 + (2 * w * 3.45) / 6 - 0.006; Z.Y("Tas").dort(I(t0, hs[j]), I(t1, hs[j]), I(t1, hs[j + 1] - 0.005), I(t0, hs[j + 1] - 0.005), [t0 / 4, hs[j] / 4, t1 / 4, hs[j] / 4, t1 / 4, hs[j + 1] / 4, t0 / 4, hs[j + 1] / 4], kar(Z.sec(Z.R.tas), 0.85 + r() * 0.2)); }
      const at = (z, q, h) => Z.YM(a + z, q)(0, h); for (let i = 0; i < 6; i++) { const z0 = -w + (2 * w * i) / 6, z1 = -w + (2 * w * (i + 1)) / 6 - 0.002, c = kar(Z.sec(Z.R.pah), 0.9 + r() * 0.2); Z.Y("Kaide").dort(at(z0, 3.45, H), at(z1, 3.45, H), at(z1, B.R + 0.04, H), at(z0, B.R + 0.04, H), [0, 0, 0.2, 0, 0.2, 0.2, 0, 0.2], c); } for (const s of [-1, 1]) Z.Y("Tas").dort(at(s * w, 3.45, 0), at(s * w, B.R, 0), at(s * w, B.R, H), at(s * w, 3.45, H), [0, 0, 0.2, 0, 0.2, 0.2, 0, 0.2], kar(Z.R.tas[3], 0.85));
      if (H > 0.9) K.panoD(M, -0.3, 0.3, 0.12, 0.8, PN.dalli, 0.012, Z.oyu(a0, 1), { ust: kf(0.3, 0.24, 0.56) }), profil(Z.Y("Duz"), M, [[0.33, 0.1], [0.33, 0.56], ...kemerN(0.33, 0.27, 0.56, 18).reverse().slice(1, -1), [-0.33, 0.56], [-0.33, 0.1]], RLk(1), Z.oyu(a0, 2)); }
    for (let j = 0; j < 7; j++) { const q0 = Math.max(0.01, (B.R * j) / 7), q1 = (B.R * (j + 1)) / 7, m = Math.max(4, Math.round((2 * PI * q1) / 0.7)); for (let i = 0; i < m; i++) { const a = ((i + (j % 2) * 0.5) / m) * 2 * PI, b = a + (2 * PI) / m - 0.008 / q1, e = (z, q) => Z.YM(z, q)(0, 0.02); Z.Y("Kaide").dort(e(b, q0), e(a, q0), e(a, q1 - 0.008), e(b, q1 - 0.008), [r(), 0, r(), 0.1, 0.1, 0.1, 0, 0.1], kar(Z.sec(Z.R.kaide), 0.9 + r() * 0.2)); } }
  }
  /* ---------- Çevre: taş döşeme, eski mezar taşları, kuru ot ---------- */
  function cevre() {
    const x = A.AA, ic = (a, b) => Math.max(Math.abs(a), Math.abs(b)) < x + 0.2 || (Math.abs(a) < uc && b > 0 && b < MB.b1); K.doseme([[-x - 2, x + 2.4, -x - 2, x + 2.6], [-1.3, 1.3, x + 2.6, 14]], { atla: ic, k: 0.88 });
    const bos = (a, b) => Math.max(Math.abs(a), Math.abs(b)) > x + 3.4 && !(Math.abs(a + 3) < B.AA + 1.8 && Math.abs(b - 25) < B.AA + 2.4) && !(Math.abs(a) < 2 && b > 0 && b < 16) && !(a > 3 && a < 13 && b > 5); let n = 0; const kb = (189 * PI) / 180;
    for (let i = -9; i < 9; i++) for (let j = -7; j < 5; j++) { const a = i * 3 + (r() - 0.5) * 1.3, b = j * 2.9 + (r() - 0.5) * 1.1; if (r() < 0.45 || !bos(a, b)) continue; const p = P(a, b), t = r(); n++; if (t < 0.55) K.mezar(...p, kb + PI / 2 + (r() - 0.5) * 0.16, 1.8, 0.75, { bas: 0.6 + r() * 0.6, ayak: 0.35 + r() * 0.35 }); else K.mezarTasi(...p, kb + PI / 2 + (r() - 0.5) * 0.3, 0.45 + r() ** 1.5 * 0.95); }
    K.otlar(7000, (z) => { const a = (z() * 2 - 1) * 26, b = -22 + z() * 38; return bos(a, b) ? P(a, b) : null; }, { boy: [0.16, 0.46], d: 3 }); K.otlar(3400, (z) => { const a = (z() * 2 - 1) * 15, b = 8.6 + z() ** 1.5 * 15; return bos(a, b) || (Math.abs(a) > 1.8 && b > 8 && a < 3) || (a > 13) ? P(a, b) : null; }, { boy: [0.34, 0.72], d: 4 }); void mr; void mr2;
  }
  return o;
}
