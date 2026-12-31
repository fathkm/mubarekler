// ÇİFTE KÜMBETLER (Ahlat): batıda Hüseyin Timur ile Esen Tekin Hatun (678 / 1279-80), doğuda Buğatay Aka ile Şîrin Hatun (680 / 1281) kümbeti.
// Dayanak: Commons'taki yirmi dokuz serbest fotoğraf (Francesco Bini, Dosseman; CC BY-SA 4.0), KÜRE Ansiklopedi, yer ve yön için OSM sınırları. Yükseklikler fotoğraf oranından.
// Küçük olan (ak kuşaklı) Hüseyin Timur, büyük olan (kemerli) Buğatay Aka kümbetidir.
import { rasgele } from "./dokular.js";
import { kemerN } from "./bursa-ortak.js";
import { profil } from "./uc-kumbetler-orgu.js";
import { kusakYol } from "./hudavend-hatun-oyma.js";
import { canliYap } from "./barok-ortak.js";
import { kumbet, eskit, nisCizgi, kar, RLk, PI } from "./ahlat-ortak.js";
import { yuvarlakOda } from "./ahlat-ic.js";
import { ahlatMalzeme, RENK, SR, SK, KS, PN } from "./ahlat-doku.js";

const D = PI / 180;
const A = { R: 3.85, AB: 3.98, AA: 4.5, BH: 0.42, KH: 2.75, N: 16, KOR: 6.35, KUL: 4.95, SR: 4.12, RI: 3.05, FI: -0.3 }, B = { R: 4.35, AB: 4.49, AA: 5.0, BH: 0.5, KH: 2.8, N: 12, KOR: 6.85, KUL: 5.6, SR: 4.66 };
const LA = [[2.2, 0.64], [2.72, 0.53], [3.2, 0.32], [3.86, 0]], LB = [[2.5, 0.57], [2.84, 0.5], [3.16, 0.37], [3.46, 0.2], [3.86, 0]];

// Fotoğraftaki derin gölgeli silme: iki yanında oyuk iz, ortada yüksek kaval
const RLg = (m = 1) => [[-0.03, 0.004, 0.3], [0, 0.004, 0.42], [0.006, 0.05, 0.62], [0.02, 0.062, 1.14], [0.038, 0.05, 1], [0.044, 0.004, 0.5], [0.072, 0.004, 0.3]].map(([e, d, t]) => [e * m, d * (0.55 + 0.45 * m), t]);
export const AC_ODAK = { "bugatay-aka-ve-sirin-hatun": true };

export function ahlatCifte(S, dogu) {
  const q0 = S.t?.kay || [0, 0], kay = dogu ? [q0[0] - 19.4, q0[1] - 3.9] : q0, C = [kay[0], kay[1]], CB = [C[0] + 19.4, C[1] + 3.9], r = rasgele(1280), cep = !!S.cep, yk = S.ham(...C);
  const T = kumbet(S, { C, f0: -14.6 * D, A, R: RENK.timur, r, yk }), K = kumbet(S, { C: CB, f0: -17 * D, A: B, R: RENK.bugatay, r: rasgele(1281), yk }), MT = { y: 0.72, n: 8, e: 0.36, b1: A.AA + 0.3 }, MK = { y: 0.75, n: 8, e: 0.4, b1: B.AA + 0.3 };
  const { P, W, G, Q, g } = T; let kat = yk; const kol = (Z, M, A, x, y) => { const [a, b] = Z.ab(x, y), uc = M.y + M.n * M.e; if (Math.abs(a) < uc && b > A.AB + 0.25 && b < M.b1 - 0.08) { kat = Z.g + Z.HT - (Math.abs(a) < M.y ? 0 : Math.ceil((Math.abs(a) - M.y) / M.e) * (A.KH / (M.n + 1))); return true; } if (Math.max(Math.abs(a), Math.abs(b)) < A.AA + 0.4 || (Math.abs(a) < uc && b > 0 && b < M.b1 + 0.35)) return false; if (a > 0 && a < A.AA + 2.5 && b > 0.8 && b < A.AA + 0.9) return false; return undefined; };
  const YD = [[-4.6, -20], [-14.2, 20.5], [-8.6, 22], [-4.2, 23.2], [36, 34], [44, -14]], yolda = (x, y, i, p = YD[i], q = YD[(i + 1) % YD.length]) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], t = (x - p[0]) * d[0] + (y - p[1]) * d[1]; return t > -0.4 && t < l + 0.4 && Math.abs((x - p[0]) * d[1] - (y - p[1]) * d[0]) < 0.6; };
  const serbest = (x, y) => {
    kat = S.h(x, y); const [a, b] = T.ab(x, y); if (Math.hypot(a, b) < A.RI - 0.35) { kat = g + A.FI; return true; } if (Math.abs(a) < 0.34 && b > 0 && b < A.AB + 0.35) { kat = g + (b < 3.3 ? A.FI : T.HT); return true; }
    const p = kol(T, MT, A, x, y), q = p === undefined ? kol(K, MK, B, x, y) : p; if (q !== undefined) return q; for (const i of [0, 1, 3, 4, 5]) if (yolda(x, y, i)) return false; return undefined;
  };
  const o = {
    merkez: [C[0] + 9.6, C[1] + 1.4], yari: 15, on: [0, 1], serbest, T: P, P, W, get icKat() { return kat; }, icMerkez: C, tepe: A.KOR + A.KUL - T.H0, vakit: dogu ? "sabah" : "ogle", duz: [34, 62], hedefKay: [-4, -0.5], dolu: [Q(-A.AA, A.AA, -A.AA, MT.b1), K.Q(-B.AA, B.AA, -B.AA, MK.b1)], engeller: [], sil: (b) => Math.hypot(b.m[0] - C[0], b.m[1] - C[1]) < 7 || Math.hypot(b.m[0] - CB[0], b.m[1] - CB[1]) < 7,
    alan: [["#a8904f", [...YD].reverse()]], agac: [["cinar", 38, -8, 0.7], ["cinar", 34, 22, 0.75], ["cinar", 40, 6, 0.7]], yayDar: [-20, 7], bakis: { u: [Math.sin(-27 * D), Math.cos(-27 * D)], e: 0.05, d: 30 }, yuru: [...P(0, 22), ...P(0, 8)],
    icMalzeme: () => ahlatMalzeme(cep, true), icCanli: (Z, sahne) => canli(Z, sahne)
  };
  const GK = K.G, WK = K.W;
  const ye = (p, h = 1.65) => [p[0], p[1], S.h(p[0], p[1]) + h]; // göz yerden
  o.ziyaret = () => [
    { yol: [ye([2, 34]), ye([4, 25])], bak: [8, 2, yk + 5.2], ad: "Çifte Kümbetler", yazi: "Sağdaki, ak taş kuşaklı kümbet Hüseyin Timur ile Esen Tekin Hatun'undur. Soldaki daha büyük kümbette Hüseyin Timur'un babası Buğatay Aka ile Şîrin Hatun yatar. İki yapı arka arkaya, 1279 ile 1281 arasında yapılmıştır." },
    { yol: [ye(W(4.4, 13, 0)), ye(W(1.2, 11, 0))], bak: G(0, 4, 1.9), ad: "Hüseyin Timur Kümbeti", yazi: "Hüseyin Timur Kasım 1279'da vefat etmiş, Esen Tekin Hatun onu üç ay sonra izlemiştir. Kuzeydeki kapıya iki yandan taş basamaklarla çıkılır; nişi mukarnasla örtülüdür." },
    { yol: [ye(W(-6, 11, 0)), ye(W(-8.6, 9.8, 0))], bak: T.YM(-PI / 4)(0, 4.4), ad: "Yıldızlı kuşaklar", yazi: "Gövdeyi silmeli dikdörtgenler on iki bölüme ayırır. Aralarındaki dar şeritlere ve saçağın altındaki kuşağa yıldızlı geçmeler oyulmuştur. Ak taş kuşaktaki yazıyı okuyamadığımız için yerine dal bezemesi kondu." },
    { yol: [W(-2, 8.6, 3.6), G(0, 5, 1.25), G(0, 3.6, 1.2), G(0.3, 1.4, 1.35)], bak: G(0, -3.1, 1.1), ad: "Ziyaret katı", yazi: "İçerisi yuvarlak ve sadedir; ışığı üç pencereden alır. Kabirler bu katta değil, alttaki mezar odasındadır. Kubbenin fotoğrafını bulamadık, öteki Ahlat kümbetlerine benzeterek çizdik." },
    { yol: [G(0.2, 2.4, 1.3), G(0, 4.8, 1.25), W(6.6, 9.6, 3.2), W(10, 4.6, 2.4)], bak: W(4.6, 2.6, 0.6), ad: "Mezar katının kapısı", yazi: "Asıl kabirlerin bulunduğu odaya doğu yüzünün kuzey ucundan, alçak duvarla çevrili çukurdan inilir. Çukur modelde olduğundan sığ gösterildi; odanın içini fotoğrafı bulunmadığı için modellemedik." },
    { yol: [[11.5, 15.5, yk + 2.6], WK(0.6, 12.4, 3)], bak: GK(0, 4.4, 2.6), ad: "Buğatay Aka Kümbeti", yazi: "Kitabesine göre Buğatay Aka ile Şîrin Hatun 1281'de vefat etmiştir. Bu kümbetin gövdesinde pencerelerin arasını çift çift kemerler doldurur; kemerlerin silmesi tepede bir halka çizer." },
    { yol: [ye([29.5, 13]), ye([31, 1]), ye([24.5, -9.5])], bak: GK(0, -4.4, 3.4), ad: "Güney yüzü", yazi: "Pencerelerin ve kapının nişleri mukarnaslıdır, çevrelerini geometrik geçmeler dolanır. Külahı kemer uçlu taş dilimler örter." }
  ];
  if (dogu) { // aynı yapı, doğudaki kümbet ortada
    const hepsi = o.ziyaret; Object.assign(o, { merkez: CB, yari: 9, tepe: B.KOR + B.KUL - K.H0, yayDar: [-12, 16], hedefKay: [0, 0], bakis: { u: [Math.sin(24 * D), Math.cos(24 * D)], e: 0.05, d: 20 }, yuru: [...K.P(-1, 22), ...K.P(0, 8.6)] });
    o.ziyaret = () => { const h = hepsi(); return [h[0], h[5], h[6]]; };
  }
  o.insan = () => [[...P(2.6, 10.8), S.h(...P(2.6, 10.8)), P(0, 4), "dua", "hanim"], [...K.P(-3, 11), S.h(...K.P(-3, 11)), K.P(0, 4), "bagli", cep ? "ceketli" : "amca"]];
  o.yap = () => { timur(); oda(); bugatay(); const u = (q, C) => (x, y) => Math.hypot(x - C[0], y - C[1]) < q; eskit(S, { ic: u(8, C), dip: yk, L: [[g + 6.1, 0.7, 0.5], [g + 4.9, 0.8, 0.35], [g + T.HT, 0.6, 0.45]] }); eskit(S, { ic: u(8.4, CB), dip: yk, L: [[K.g + 6.2, 0.8, 0.55], [K.g + 5.0, 0.7, 0.3], [K.g + K.HT, 0.6, 0.45]] }); cevre(); };

  const altKat = (Z, X, mz0, M) => { const mz = [[1, -0.2], [2, 0], [3, 0]].map(([k, u]) => Z.mazgal(k, u, Z.H0 + mz0, 0.13, 0.42)), kp = Z.mezarKapi(1, X.AA * 0.56, 0.4, 0.85); Z.kaide({ 1: [mz[0].del, kp.del], 2: [mz[1].del], 3: [mz[2].del] }); mz.forEach((m) => Z.mazgalYap(m, PN.gul)); Z.mezarKapiYap(kp); Z.merdiven(M); { const x = X.AA + 0.3, e = M.y + M.n * M.e + 0.05; Z.etek({ 0: [[-x, -e], ...(e < x ? [[e, x]] : [])].filter(([a, b]) => b - a > 0.2), 1: [[-0.9, x]], 2: [[-x, x]], 3: [[-x, x]] }); }
    const x1 = X.AA + 2, y0 = 1.1, y1 = X.AA + 0.35, w = { H: 0.62, en: 0.4, kapak: 0.1 }; Z.duvarci(Z.P(X.AA - 0.1, y0), Z.P(x1, y0), w); Z.duvarci(Z.P(x1, y0 - 0.2), Z.P(x1, y1 + 0.2), w); Z.duvarci(Z.P(x1, y1), Z.P(M.y + M.n * M.e + 0.1, y1), w); };
  const kapali = (Z, M, x0, x1, h0, h1, m, c) => profil(Z.Y("Duz"), M, [[x1, h0], [x1, h1], [x0, h1], [x0, h0]], RLg(m), c, { kapali: true });

  /* ================= Hüseyin Timur ve Esen Tekin ================= */
  function timur() {
    altKat(T, A, 0.75, MT); T.kusakN({ sr: SK.hasir, kapi: 0.6, ip: false, boy: 0.27 });
    const L4 = (PI * A.R) / 4, ZB = 4.86, dl = { u0: -LA[0][1], u1: LA[0][1], alt: -1, ust: nisCizgi(LA) }; for (let k = 0; k < 4; k++) { const az = (k * PI) / 2, M = T.YM(az), sm = (x, y, m) => profil(T.Y("Duz"), M, [[x, 0.06], [x, y], [-x, y], [-x, 0.06]], RLg(m), T.oyu(x, y)); T.govde(az, L4, 0, ZB, [dl], { k, s: 0.36, en: [0.34, 0.7] });
      T.nis(M, { L: LA, SY: [3, 2, 1], p: k ? { w: 0.5, y: 0.02, u: 1.56 } : { w: 0.46, y: -A.BH, u: 1.56 }, alt: k ? 0 : -A.BH, kapi: k ? null : "ahsapAcik", ahsap: k ? undefined : [0.16, 0.075, 0.045], ND: -0.46, yazi: { h: 1.62, en: 0.36, ad: "Kusak", sr: SK.geo }, sutun: false }); if (!k) T.yanlar("atTas", M, [[0.457, -A.BH], [0.457, 1.56], [-0.457, 1.56], [-0.457, -A.BH]], -0.46, -0.91, [0.36, 0.33, 0.29]);
      T.cerceve(M, 1.18, 4.5, 0.32, "Serit", SR.yildiz, 0.06); sm(1.33, 4.72, 1.5); sm(1.24, 4.62, 1); sm(0.86, 4.17, 0.8); T.sivri(M, 0.76, 1.05, 2.95, 1.9, 0.9);
      // iki yanda silmeli düz panolar, ortalarında yıldızlı şerit
      const N = T.YM(az + PI / 4), c = T.oyu(k, 2); for (const s of [-1, 1]) for (const [e, m] of [[0, 1.4], [0.075, 1], [0.13, 0.7]]) kapali(T, N, Math.min(s * (0.27 + e), s * (1.6 - e)), Math.max(s * (0.27 + e), s * (1.6 - e)), 0.52 + e, 4.7 - e, m, c); kusakYol(T.Y("Serit"), N, [[0.15, 0.2], [0.15, ZB]], 0.3, 0.02, SR.yildiz, KS, T.oyu, { s0: k * 0.4 }); for (const s of [-1, 1]) profil(T.Y("Duz"), N, s > 0 ? [[0.18, 0.18], [0.18, ZB]] : [[-0.18, ZB], [-0.18, 0.18]], RLk(0.8), c); T.kutu("atDuz", N, 0, 0.16, 0.4, 0.04, 0, 0.03, c); }
    const t = T.R.tas[2]; T.kaval(ZB, 0, 0.024, t); T.halka(ZB + 0.03, 0.37, 0.02, "Serit", SR.yildiz, T.oyu); T.kaval(5.27, 0.012, 0.02, t); T.akKusak(5.3, 5.7, 0.04); T.panoD(T.YM(0), -0.85, 0.85, 5.33, 5.67, PN.yazi, 0.052, kar(T.R.beyaz[1], 1.7), { bol: 14 }); T.kaval(5.72, 0.02, 0.02, t); T.halka(5.75, 0.27, 0.025, "Kusak", SK.hasir, T.oyu); T.kaval(6.04, 0.02, 0.018, t); T.serit(6.05, A.KOR, 0.03, 0.12, T.R.tas, 0.95, 1);
    T.isikDeligi(196 * D, 5.78, 6.16, 0.24); T.kulah({ SR: A.SR, KOR: A.KOR, KUL: A.KUL, n: 11, en: 0.72, liken: 0.55, kab: [{ n: 15, t0: 0, t1: 0.62, kemer: 0.09, q: 0.062 }, { n: 8, t0: 0.6, t1: 0.96, q: 0.055, faz: 0.25 }] });
  }
  function oda() {
    const RI = A.RI, w = 0.5, dl = (k) => [{ u0: -w, u1: w, alt: k ? 0.02 : A.FI - 0.2, ust: () => 1.56 }];
    const L = T.R.tas.map((c) => { const m = (c[0] + c[1] + c[2]) / 3; return c.map((v) => 0.8 * (v * 0.25 + m * [1.06, 0.99, 0.92][c.indexOf(v)] * 0.75)); }), { IM } = yuvarlakOda(T, S, { on: "icAt", RI, FI: A.FI, KH: 5.2, DH: 2.5, bolme: [0, 1, 2, 3].map((k) => ({ az: (k * PI) / 2, yw: PI / 4, delik: dl(k) })), renkler: L, derz: kar(T.R.derz, 0.7) });
    for (let k = 0; k < 4; k++) { const M = IM((k * PI) / 2), y0 = k ? 0.02 : A.FI; for (const [p, q] of [[[-w, y0], [-w, 1.56]], [[-w, 1.56], [w, 1.56]], [[w, 1.56], [w, y0]], [[w, y0], [-w, y0]]]) S.b("icAtTas").dort(M(...p, 0), M(...q, 0), M(...q, -0.36), M(...p, -0.36), [0, 0, 0.3, 0, 0.3, 0.1, 0, 0.1], kar(L[1], 0.95)); if (!k) continue;
      // sivri tepeli sığ niş pencerenin üstünde
      profil(S.b("icAtDuz"), M, [[0.56, 0.05], [0.56, 2.5], ...kemerN(0.56, 0.75, 2.5, 20).reverse().slice(1, -1), [-0.56, 2.5], [-0.56, 0.05]], RLk(1), kar(L[2], 0.95)); const DP = T.DM((k * PI) / 2, 3.1), F = (u, h, d = 0) => DP(-u, h, -d), a = [0.16, 0.09, 0.06]; T.pano("icAtGun", F, [[-w, 0.02], [w, 0.02], [w, 1.56], [-w, 1.56]], -0.075); for (const u of [-w + 0.03, w - 0.03]) T.kutu("icAtAhsap", F, u, 0.02, 0.06, 1.54, -0.06, 0.02, a); for (const h of [0.02, 0.44, 1.5]) T.kutu("icAtAhsap", F, 0, h, 2 * w, 0.06, -0.06, 0.02, a); for (let i = 1; i < 6; i++) T.kutu("icAtKara", F, -w + (w * i) / 3, 0.05, 0.014, 1.46, -0.045, -0.035); for (let i = 1; i < 9; i++) T.kutu("icAtKara", F, 0, 0.05 + i * 0.165, 2 * w, 0.014, -0.045, -0.035); }
    const n = 8; for (let i = 0; i < n; i++) S.b("icAtTas").dort(G(-0.46 + (0.92 * i) / n, RI - 0.03, A.FI - 0.004), G(-0.46 + (0.92 * (i + 1)) / n, RI - 0.03, A.FI - 0.004), G(-0.46 + (0.92 * (i + 1)) / n, RI + 0.42, A.FI - 0.004), G(-0.46 + (0.92 * i) / n, RI + 0.42, A.FI - 0.004), [0, 0, 0.03, 0, 0.03, 0.1, 0, 0.1], L[0]);
  }
  function canli(Z, sahne) {
    const at = (a, b, h) => { const q = G(a, b, h); return [q[0], q[2], -q[1]]; };
    return canliYap(S, Z, sahne, ahlatMalzeme(cep, true), { at, spot: [-1.3, 1.2, 5.6], hedef: [0.4, -0.6, A.FI], guc: 19, isik: [["#fff1df", [0, 0.2, 3.6], 7, 12], ["#eef2ff", [0, -2, 1.4], 2.2, 6]], bas: [["icAtGun", 1.05]], kam: [0, 0, 1.8], icerde(x, y, h) { const [a, b] = T.ab(x, y); return h > g + A.FI - 0.2 && h < g + 8 && (Math.hypot(a, b) < A.RI + 0.2 || (Math.abs(a) < 0.5 && b > 0 && b < A.RI + 0.42)); } });
  }
  /* ================= Buğatay Aka ve Şîrin Hatun ================= */
  function bugatay() {
    altKat(K, B, 0.8, MK); K.kusakN({ sr: SK.hasir, kapi: 0.62, boy: 0.38 });
    const L4 = (PI * B.R) / 4, ZB = 5.02, dl = { u0: -LB[0][1], u1: LB[0][1], alt: -1, ust: nisCizgi(LB) }, t = K.R.tas[2]; for (let k = 0; k < 4; k++) { const az = (k * PI) / 2, M = K.YM(az), sm = (x, y, m) => profil(K.Y("Duz"), M, [[x, 0.05], [x, y], [-x, y], [-x, 0.05]], RLg(m), K.oyu(x, y)); K.govde(az, L4, 0, ZB, [dl], { k: k + 4, s: 0.38, en: [0.36, 0.72] });
      K.nis(M, { L: LB, SY: [4, 3, 2, 1], p: k ? { w: 0.46, y: 0.02, u: 1.72 } : { w: 0.45, y: -B.BH, u: 1.6 }, alt: k ? 0 : -B.BH, kapi: k ? null : "ahsap", ahsap: [0.14, 0.08, 0.055], ND: -0.48, yazi: { h: 1.86, en: 0.44, ad: "Serit", sr: SR.yildiz } });
      K.cerceve(M, 1.02, 4.62, 0.3, "Serit", SR.rumi, 0.05); sm(1.16, 4.8, 1.3); sm(1.07, 4.69, 0.9); sm(0.72, 4.3, 0.8); K.sivri(M, 0.66, 0.95, 3.1, 1.9, 0.9); K.gulce(M, 0, 4.17, 0.1, PN.gul, K.oyu(k, 1));
      const N = K.YM(az + PI / 4), c = K.oyu(k, 2); kusakYol(K.Y("Serit"), N, [[0.1, 0.1], [0.1, ZB]], 0.2, 0.018, SR.yildiz, KS, K.oyu, { s0: k * 0.4 });
      for (const s of [-1, 1]) { const x = s * 1.18; for (const [w, m] of [[0.96, 1.7], [0.83, 1.2]]) profil(K.Y("Duz"), N, [[x + w, 0.1], [x + w, 3.52], ...kemerN(w, w * 0.98, 3.52, 28, x).reverse().slice(1, -1), [x - w, 3.52], [x - w, 0.1]], RLg(m), c); profil(K.Y("Duz"), N, [[x + 1.05, 0.08], [x + 1.05, 4.86], [x - 1.05, 4.86], [x - 1.05, 0.08]], RLg(1), c); for (const q of [0.15, 0.09]) profil(K.Y("Duz"), N, Array.from({ length: 20 }, (_, i) => [x + q * Math.cos((i / 20) * 2 * PI), 4.62 + q * Math.sin((i / 20) * 2 * PI)]), RLg(0.8), c, { kapali: true }); } }
    K.kaval(ZB, 0, 0.022, t); K.halka(ZB + 0.03, 0.4, 0.018, "Kusak", SK.geo, K.oyu); K.kaval(ZB + 0.45, 0.01, 0.022, t); K.serit(5.49, 6.08, 0.012, 0.02, K.R.tas, 1, 1); K.kaval(6.09, 0.015, 0.02, t); K.gozSira([[6.1, 6.4, 0.03, 0.12, 3, 0.8], [6.4, 6.7, 0.1, 0.18, 0]], 84); K.kaval(6.715, 0.18, 0.016, t); K.serit(6.73, B.KOR, 0.18, 0.26, t, 0.75);
    K.kulah({ SR: B.SR, KOR: B.KOR, KUL: B.KUL, n: 14, en: 0.6, liken: 0.75, kab: [{ n: 24, t0: 0, t1: 0.36, kemer: 0.07, q: 0.036 }, { n: 24, t0: 0.31, t1: 0.63, kemer: 0.06, q: 0.034, faz: 0.5 }, { n: 12, t0: 0.6, t1: 0.82, kemer: 0.05, q: 0.03 }] });
  }
  /* ================= Çevre ================= */
  function cevre() {
    for (const [Z, X, M] of [[T, A, MT], [K, B, MK]]) { const x = X.AA, uc = M.y + M.n * M.e, ic = (a, b) => Math.max(Math.abs(a), Math.abs(b)) < x + 0.1 || (Math.abs(a) < uc && b > 0 && b < M.b1); Z.doseme([[-x - 1.6, x + 3.4, -x - 1.6, x + 2.1]], { atla: ic, k: 0.92 }); }
    T.doseme([[-0.9, 0.9, A.AA + 2.1, 25.4]], { k: 0.9 });
    for (const i of [0, 1, 3, 4, 5]) T.duvarci(YD[i], YD[(i + 1) % YD.length], { H: 0.8, en: 0.42, K: RENK.timur.kaide, tas: [0.7, 1.3], sira: 0.4 });
    const bos = (x, y) => { const [a, b] = T.ab(x, y), [c, d] = K.ab(x, y); return Math.max(Math.abs(a), Math.abs(b)) > 8 && Math.max(Math.abs(c), Math.abs(d)) > 8.4 && !(Math.abs(a) < 1.6 && b > 0) && y < 24 + x * 0.27 && y > -17 + x * 0.12 && x > -4 - (y + 20) * 0.236 + 1 && x < 40 - (y + 14) * 0.16; }, kb = (189 * PI) / 180;
    for (let i = -5; i < 14; i++) for (let j = -6; j < 11; j++) { const x = i * 3 + (r() - 0.5) * 1.6, y = j * 2.9 + (r() - 0.5) * 1.4; if (r() < 0.55 || !bos(x, y)) continue; if (r() < 0.6) T.mezar(x, y, kb + PI / 2 + (r() - 0.5) * 0.24, 1.8, 0.8, { bas: r() < 0.5 ? 0.35 + r() * 0.5 : 0, ayak: r() < 0.4 ? 0.3 : 0 }); else T.mezarTasi(x, y, kb + PI / 2 + (r() - 0.5) * 0.4, 0.25 + r() ** 2 * 0.8); }
    // Fotoğrafta duvarın içi yazın kurumuş sarı ottur: araziyi izleyen ince zemin örtüsü
    { const Y = S.b("duz"), ad = cep ? 4 : 2, ic = (x, y) => { let k = false; for (let i = 0, j = YD.length - 1; i < YD.length; j = i++) { const [a, b] = YD[i], [c, d] = YD[j]; if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) k = !k; } return k; }, ton = (x, y) => { const k = 0.96 + 0.03 * Math.sin(x * 0.4 + Math.sin(y * 0.3) * 2) + 0.02 * Math.sin(y * 0.5 + x * 0.3); return [0.35 * k, 0.29 * k, 0.15 * k]; }, V = (x, y) => [x, y, S.h(x, y) + 0.03];
      for (let x = -15; x < 45; x += ad) for (let y = -20; y < 35; y += ad) if ([[x, y], [x + ad, y], [x + ad, y + ad], [x, y + ad]].every((q) => ic(...q))) Y.dort(V(x, y), V(x + ad, y), V(x + ad, y + ad), V(x, y + ad), [0, 0, 1, 0, 1, 1, 0, 1], ton(x, y)); }
    T.otlar(9500, (z) => { const x = -14 + z() * 56, y = -20 + z() * 52; return bos(x, y) ? [x, y] : null; }, { boy: [0.16, 0.5], d: 3 });
  }
  return o;
}
