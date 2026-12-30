// BEYLERBEYİ TÜRBESİ (Edirne, Beylerbeyi Camii haziresi, 1429 dolayı): sekizgen kesme taş gövde, kaburgalı kurşun kubbe, kuzeybatıda mukarnaslı kapı, kıble yüzünde tuğla dolgulu pencere.
// Dayanak: Commons'taki yedi serbest fotoğraf (Sadrettin, CC BY-SA 4.0). Ölçüler iki fotoğrafa birlikte oturtulan kamerayla bulundu; ölçek haritadaki sekizgenden.
// K(a, b): (0,0) türbenin ortası; b içeri doğru (kıble, güneydoğu), a kapıya bakana göre sağ (güneybatı). h: güneydoğu dibinden metre.
import { rasgele } from "./dokular.js";
import { yum } from "./bursa-ortak.js";
import { tasDuvar, ag } from "./uc-kumbetler-orgu.js";
import { gozler } from "./hudavend-hatun-oyma.js";
import { arac, kar } from "./burmali-minare-ortak.js";
import { sivF, sivN, kemerTas } from "./ahmed-gazi-becin-ortak.js";
import { minareYap, cubuk } from "./barok-ortak.js";
import { bsMalzeme, R } from "./beylerbeyi-sinan-doku.js";
import { ayikla, dikTas, otlar, ikiTas } from "./fatma-hanim-ortak.js";

const PI = Math.PI, A = 4.5, T8 = Math.tan(PI / 8), H = 6.95, UV = [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1];
const Q = { FW: 1.47, FT: 6.16, FB: 0.44, uw: 0.58, ut: 5.66, ub: 4.04, lw: 0.92, lt: 3.66, lb: 0.92, aw: 0.64, at: 3.16, ab: 1.24, ww: 0.4, wt: 2.55, wb: 1.39, PG: 1.2, PT: 5.0, PZ: 0.16, NW: 0.72, ND: 0.72, F: 0.56, MB: 2.9, kw: 0.47, ky: 1.98, kh: 0.62 };
export function beylerbeyiSinan(S) {
  const O = [0, 0], U = [-0.8192, -0.5736], K = (a, b) => [O[0] + a * U[0] - b * U[1], O[1] + a * U[1] + b * U[0]], ab = (x, y) => { const X = x - O[0], Z = y - O[1]; return [X * U[0] + Z * U[1], -X * U[1] + Z * U[0]]; }, g = S.ham(...O) + 0.1, r = rasgele(1429);
  const P = arac(S, { K, U, g, r, n: { tas: "bsTas", silme: "bsTas", demir: "bsDemir", ahsap: "bsKapi", cam: "bsKara", kara: "bsKara" }, pal: R.yeni, koyu: R.gri, derz: R.derz, sira: 0.38 }), { cep, Y, sec, w, dk, DZ, it, kut, kutK, yan, levha, yuzN, cerc, izgara } = P;
  const vv = (R0, i) => { const t = ((i - 0.5) * PI) / 4, q = R0 / Math.cos(PI / 8); return [q * Math.sin(t), -q * Math.cos(t)]; }, sek = (R0) => Array.from({ length: 8 }, (_, i) => vv(R0, i)), uz8 = (a, b) => Math.max(...Array.from({ length: 8 }, (_, i) => a * Math.sin((i * PI) / 4) - b * Math.cos((i * PI) / 4)));
  const zm = (a, b) => -0.04 - 0.28 * (1 - yum(-5, 1.5, b)); let kat = g;
  const o = {
    g, K, ab, merkez: O, yari: 9, on: [K(0, -1)[0] - O[0], K(0, -1)[1] - O[1]], tepe: 11.4, vakit: "ogle", duz: [12, 28], eskiMezar: true, T: (a, b) => K(a, b), icMerkez: O,
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.max(0, Math.hypot(a, b) - 9); return d > 15 ? h : g + zm(a, b) + (h - g - zm(a, b)) * yum(0, 15, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); kat = S.h(x, y); if (Math.abs(a) < 1.6 && b < -A && b > -A - 1.2) { kat = g + 0.3; return true; } return uz8(a, b) > A + 0.45 ? undefined : false; }, get icKat() { return kat; },
    dolu: [sek(A + 0.1).map((p) => K(...p))], engeller: [], sil: (b) => Math.hypot(b.m[0] - O[0], b.m[1] - O[1]) < 5, alan: [["mezarlik", dk(-13, 13, -11, 13)], ["kaldirimZ", dk(5, 26, -8.2, -6.4)]],
    agac: [["cinar", -8.5, -4.5, 0.85], ["cinar", -11, 9, 1.0], ["cinar", 9, 13, 0.9], ["cinar", -17, -3, 0.9], ["cam", 22, 24, 0.95], ["cam", 18, 27, 0.85], ["cam", 26, 21, 0.9]].map(([t, a, b, k]) => [t, ...K(a, b), k]),
    yayDar: [-15, 8], bakis: { u: [K(0.62, -0.79)[0] - O[0], K(0.62, -0.79)[1] - O[1]], e: 0.1, d: 21 }, yuru: [...K(3, -12), ...K(0, -4)], icMalzeme: () => bsMalzeme(cep)
  };
  o.ziyaret = () => [
    { yol: [w(17, -13.5, 3.4), w(9.5, -11.5, 2.2)], bak: w(0, 0, 4.4), ad: "Beylerbeyi Türbesi", yazi: "Türbe, Sinâneddin Yûsuf Paşa'nın 1429'da yaptırdığı Beylerbeyi Camii'nin haziresindedir. Kitabesi yoktur; camiyle aynı yılda yapıldığı düşünülür." },
    { yol: [w(1.0, -9.6, 1.5), w(0.35, -7.6, 1.75)], bak: w(0, -A, 2.9), ad: "Mukarnaslı kapı", yazi: "Kuzeybatıya bakan kapının üstü, yukarı doğru daralan mukarnas sıralarıyla örtülüdür. Alttaki gözenekli koyu taşlar eskidir, üstteki açık renkliler onarımda konmuştur." },
    { yol: [w(6.6, -7.2, 1.7), w(9.4, -1.2, 1.7)], bak: w(3.6, -1.2, 3.2), ad: "Pencereler", yazi: "Her yüzde altta demir parmaklıklı, üstte delikli şebekeli birer pencere vardır. Pencereler silmeli taş çerçevelerin içine alınmıştır." },
    { yol: [w(7.6, 7.2, 1.8), w(1.0, 9.4, 1.7)], bak: w(0, A, 2.6), ad: "Kıble yüzü", yazi: "Bu yüzdeki pencere sırlı ve sırsız tuğlayla kilim gibi örülmüştür. Kemerin kenarında firuze sır parçaları kalmıştır; Edirne türbeleri içinde başka örneği yoktur." },
    { yol: [w(-6, 11.5, 2.6), w(-13, 7, 3.6)], bak: w(0, 0, 4.2), ad: "Hazire", yazi: "Türbenin çevresi eski mezar taşlarıyla doludur. İçeriyi gösteren serbest bir fotoğraf bulamadığımız için ziyaret dışarıda biter." }
  ];
  o.insan = () => [[...K(2.6, -8.6), S.h(...K(2.6, -8.6)), K(0, -4), "dua", "amca"], [...K(12, -7.2), S.h(...K(12, -7.2)), K(0, 0), "bagli", "hanim"]];
  // Beylerbeyi Camii'nin tek minaresini aşağıda biz çiziyoruz; genel cami ikincisini eklemesin
  if (!S.bsMinare) { S.bsMinare = 1; const asıl = S.minare; S.minare = function (c, ...r) { return Math.hypot(c[0] + 2.5, c[1] + 44.4) < 26 ? undefined : asıl.call(this, c, ...r); }; }
  o.yap = () => { for (let i = 0; i < 8; i++) yuz8(i); kapi(); ust(); kaide(); hazire(); yol(); minare(); ayikla(S, o, (x, y) => { const [a, b] = ab(x, y); return Math.hypot(a, b) > 14 && !(b < -3 && a > -6 && a < 30 && b > -30) && !(Math.abs(b + 7.3) < 1.6 && a > 0 && a < 30); }); };

  // Taş rengi: aşağıda eski taşlar ağırlıkta, yukarıda onarım taşı; yüzden yüze sınır oynar
  const eskiK = (i) => (j, z, u, h) => { const s = 3.7 + 0.45 * Math.sin(i * 2.1) + 0.35 * Math.sin(u * 2.2 + i * 3), p = h > s ? 0.05 : h > s - 1 ? 0.62 : 0.76, k = (0.955 + z() * 0.075) * (1 - 0.13 * Math.exp(-Math.max(0, h) / 0.55)) * (1 - 0.07 * Math.exp(-Math.max(0, H - 0.25 - h) / 0.35)); if (z() > p) return kar(sec(R.yeni, z), k); const c = kar(z() < 0.68 ? sec(R.okra, z) : sec(R.gri, z), k); c.e = 1; return c; };
  const TS = () => ikiTas(Y("bsTas"), Y("bsEski")), KOT = Array.from({ length: 20 }, (_, i) => (i * H) / 19), HT = cep ? KOT.filter((_, i) => i % 2 === 0 || i === 19) : KOT;
  const ort = (M, kot, X, delik, i, d0 = 0, en = [0.5, 1.05]) => tasDuvar(TS(), d0 ? it(M, 0, d0) : M, kot, typeof X === "function" ? X : () => X, { r, en, g: 0.0025, gu: 0.0025, dd: 0.008, delik, derz: R.derz, kal: () => (r() - 0.5) * 0.004, renk: eskiK(i) });
  const kare = (W, a, b) => [[-W, a], [W, a], [W, b], [-W, b]], CK = (M, W, a, b, k, i) => cerc(M, kare(W, a, b), k, () => kar(sec(r() < 0.45 ? R.okra : R.yeni), 0.98), "bsTas", { kapali: true }), ara = (a, b) => HT.filter((h) => h > a + 0.12 && h < b - 0.12), kes = (a, b) => [a, ...ara(a, b), b];

  function yuz8(i) {
    const M = DZ(vv(A, i), vv(A, i + 1)), l = M.l / 2; ort(M, HT, [-l, l], [{ u0: -Q.FW, u1: Q.FW, alt: Q.FB, ust: () => Q.FT }], i);
    // büyük silmeli çerçeve
    CK(M, Q.FW, Q.FB, Q.FT, [[0, 0, 0.8], [0.012, 0.012, 1.05], [0.045, 0.012, 1.03], [0.055, -0.03, 0.62], [0.09, -0.035, 1], [0.1, -0.062, 0.6], [0.145, -0.062, 1.02], [0.165, -0.1, 0.62]], i);
    const W = Q.FW - 0.165, fa = Q.FB + 0.165, fu = Q.FT - 0.165, z = -0.1;
    if (i === 0) { ort(M, kes(Q.PT - 0.1, fu), [-W, W], [], i, z); for (const s of [-1, 1]) ort(M, kes(fa, Q.PT - 0.1), s > 0 ? [Q.PG - 0.1, W] : [-W, 0.1 - Q.PG], [], i, z); return; }
    ort(M, kes(fa, fu), [-W, W], [{ u0: -Q.uw, u1: Q.uw, alt: Q.ub, ust: () => Q.ut }, { u0: -Q.lw, u1: Q.lw, alt: Q.lb, ust: () => Q.lt }], i, z);
    const N = it(M, 0, z), k2 = [[0, 0, 0.8], [0.01, 0.01, 1.05], [0.035, 0.01, 1.02], [0.045, -0.025, 0.6], [0.075, -0.028, 1], [0.09, -0.06, 0.6]]; CK(N, Q.uw, Q.ub, Q.ut, k2, i); CK(N, Q.lw, Q.lb, Q.lt, k2, i);
    // üst pencere: sivri kemerli, delikli şebeke
    { const w2 = Q.uw - 0.09, b2 = Q.ub + 0.09, t2 = Q.ut - 0.09, wy = 0.27, y0 = 4.32, y1 = 4.94, L = [[-wy, y0], ...sivN(wy, 0.31, y1, 14), [wy, y0]], N2 = it(N, 0, -0.06), F = sivF(wy, 0.31, y1); yuzN("bsTas", N2, kare(w2, b2, t2), 0, 0.25, R.yeni[i % 5], [L]); yan("bsTas", N2, [...L, L[0]], 0, -0.13, kar(R.yeni[2], 0.8)); const D = []; const q = 0.052; for (let j = 0; j < 8; j++) for (let m = -2; m <= 2; m++) { const x = (m + (j % 2 ? 0.5 : 0)) * 0.132, y = y0 + 0.085 + j * 0.114; if (Math.abs(x) + q > wy - 0.012 || y + q > F(Math.abs(x) + q * 0.7) - 0.01) continue; D.push(Array.from({ length: cep ? 6 : 9 }, (_, s) => [x + q * Math.cos((s / (cep ? 6 : 9)) * 2 * PI), y + q * Math.sin((s / (cep ? 6 : 9)) * 2 * PI)])); } yuzN("bsTas", N2, L, -0.1, 0.25, R.petek, D); for (const d of D) yan("bsTas", N2, [...d, d[0]], -0.1, -0.15, kar(R.petek, 0.62)); yuzN("bsKara", N2, L, -0.16, 1); }
    const w3 = Q.lw - 0.09, a3 = Q.lb + 0.09, u3 = Q.lt - 0.09, N3 = it(N, 0, -0.06);
    if (i === 4) { // kıble: tuğla dolgulu sağır niş
      const wn = 0.52, y0 = 1.17, y1 = 2.56, L = [[-wn, y0], ...sivN(wn, 0.6, y1, 18), [wn, y0]], F = sivF(wn, 0.6, y1); ort(N3, kes(a3, u3), [-w3, w3], [{ u0: -wn, u1: wn, alt: y0, ust: F }], i); yan("bsEski", N3, [...L, L[0]], 0, -0.13, kar(R.okra[1], 0.75)); yuzN("bsKilim", N3, L, -0.12, 1); const y = Y("bsKilim"), n = L.length, s = y.u.length - n * 2; for (let k = 0; k < n; k++) { y.u[s + k * 2] = (y.u[s + k * 2] + wn) / (2 * wn); y.u[s + k * 2 + 1] = (y.u[s + k * 2 + 1] - y0) / (y1 + 0.6 - y0); } cerc(N3, L, [[0.1, 0.001, 0.7], [0.105, 0.012, 1], [0.13, 0.012, 1], [0.135, 0.001, 0.7]], R.okra[0], "bsTas"); return; }
    // alt pencere: açık taştan sivri kemerli sağır alan içinde demir parmaklık
    const La = [[-Q.aw, Q.ab], ...sivN(Q.aw, 0.68, 2.48, 20), [Q.aw, Q.ab]], F = sivF(Q.aw, 0.68, 2.48); ort(N3, kes(a3, u3), [-w3, w3], [{ u0: -Q.aw, u1: Q.aw, alt: Q.ab, ust: F }], i); yuzN("bsTas", N3, La, -0.008, 0.25, kar(R.mermer[i % 3], 1.0), [kare(Q.ww, Q.wb, Q.wt)]); yan("bsTas", N3, [...La, La[0]], 0, -0.008, kar(R.gri[0], 0.6)); yan("bsTas", N3, [...kare(Q.ww, Q.wb, Q.wt), [-Q.ww, Q.wb]], -0.008, -0.34, kar(R.mermer[1], 0.72)); levha("bsKara", N3, -Q.ww, Q.ww, Q.wb, Q.wt, -0.33); izgara(N3, 0, Q.wb, Q.ww * 2, Q.wt - Q.wb, -0.1, { ara: 0.135, q: 0.013, c: R.demir });
    levha("vKbs", N, -Q.lw - 0.1, Q.lw + 0.1, Q.ub - 0.55, Q.ub + 0.02, 0.006, [0.7, 0.7, 0.7], [0, 0.35, 1, 1]);
  }

  function kapi() {
    const M = DZ([-1, -A], [1, -A]), N0 = it(M, 0, Q.PZ), W = Q.NW, D = Q.ND, G = Q.PG, y0 = Q.MB, rh = 0.262, WK = [W, 0.66, 0.6, 0.5, 0.4, 0.29, 0.17, 0.02], us = (x) => { const s = Math.abs(x); let k = 0; while (k < 6 && s <= WK[k + 1]) k++; return y0 + (k + 1) * rh; };
    // ön yüz: iki silmeli şerit ve basamaklı niş ağzı
    ort(N0, [0.5, ...ara(0.5, Q.PT), Q.PT], [-G + 0.2, G - 0.2], [{ u0: -W, u1: W, alt: -1, ust: us }], 0, 0, [0.3, 0.6]);
    for (const s of [-1, 1]) for (let h = 0.5; h < Q.PT - 0.01; ) { const e = Math.min(Q.PT - h, 0.38), c = eskiK(0)(0, r, s, h + 0.2), L = [[G - 0.2, 0], [G - 0.185, 0.02], [G - 0.15, 0.02], [G - 0.135, 0], [G - 0.075, 0], [G - 0.06, -0.025], [G - 0.045, 0], [G, 0], [G, -0.3]]; for (let j = 1; j < L.length; j++) { const p = L[j - 1], q = L[j], k = [0.75, 1.03, 0.75, 1, 0.65, 0.8, 1, 0.88][j - 1], a = [s * p[0], p[1]], b = [s * q[0], q[1]], [m, n] = s > 0 ? [a, b] : [b, a], cc = kar(c, k); cc.e = c.e; TS().dort(N0(m[0], h + 0.003, m[1]), N0(n[0], h + 0.003, n[1]), N0(n[0], h + e - 0.003, n[1]), N0(m[0], h + e - 0.003, m[1]), [m[0] / 4 + h, h / 4, n[0] / 4 + h, h / 4, n[0] / 4 + h, (h + e) / 4, m[0] / 4 + h, (h + e) / 4], cc); } h += e; }
    cerc(N0, [[-G + 0.2, Q.PT - 0.14], [G - 0.2, Q.PT - 0.14]], [[0, 0, 0.7], [0.012, 0.02, 1], [0.045, 0.02, 1.03], [0.055, 0, 0.7]], R.yeni[1], "bsTas"); kut("bsTas", M, 0, Q.PT, 2 * G, 0.03, -0.12, Q.PZ, R.yeni[0]);
    // kurşun külah ve altındaki yağmur izleri
    kut("bsKursun", M, 0, Q.PT + 0.02, 2 * G + 0.16, 0.05, -0.1, Q.PZ + 0.1, kar(R.kursun[3], 0.42)); { const n = cep ? 12 : 26, X = G + 0.06; Y("bsKursun").dort(M(-X, Q.PT + 0.07, Q.PZ + 0.09), M(X, Q.PT + 0.07, Q.PZ + 0.09), M(X, Q.PT + 0.17, -0.1), M(-X, Q.PT + 0.17, -0.1), UV, R.kursun[1]); for (let i = 0; i <= n; i++) { const x = -X + (2 * X * i) / n; cubuk(S, "bsKursun", M(x, Q.PT + 0.075, Q.PZ + 0.09), M(x, Q.PT + 0.18, -0.1), 0.012, R.kursun[3], 4); } }
    for (const s of [-1, 1]) { const x = s * (G + 0.22); levha("vKbs", M, x - 0.19, x + 0.19, 2.6, Q.PT + 0.22, 0.02, [0.55, 0.55, 0.55]); } levha("vKbs", M, -G, G, Q.PT + 0.16, Q.PT + 0.62, -0.094, [0.6, 0.6, 0.6], [0, 1, 1, 0.2]); levha("vKbs", N0, -G, G, Q.PT - 0.5, Q.PT, 0.026, [0.9, 0.9, 0.9], [0, 0.4, 1, 1]);
    for (const s of [-1, 1]) { for (const [e, h0, h1, z, t] of [[0.5, -0.4, 0.26, 0.17, 0.8], [0.46, 0.26, 0.34, 0.14, 0.95], [0.42, 0.34, 0.44, 0.1, 0.88], [0.38, 0.44, 0.52, 0.05, 1]]) kut("bsEski", N0, s * (G - 0.2), h0, e, h1 - h0, -0.3, z, kar(R.yosun[s > 0 ? 0 : 2], t)); }
    // niş yanları, arka duvar
    const Z = Q.PZ, ky2 = y0 - 0.02, F = sivF(Q.kw, Q.kh, Q.ky), kb = -A - Z; for (const s of [-1, 1]) { const X = s > 0 ? DZ([W, kb + D], [W, kb]) : DZ([-W, kb], [-W, kb + D]); ort(X, [0.3, ...ara(0.3, y0), y0 + rh], [-D / 2, D / 2], [], 0, 0, [0.4, 0.9]); }
    const M2 = it(N0, 0, -D); yuzN("bsMermer", M2, [[-W, Q.F], [W, Q.F], [W, ky2 + 0.06], [-W, ky2 + 0.06]], 0, 0.5, R.boz[1], [[[-Q.kw, Q.F + 0.001], ...sivN(Q.kw, Q.kh, Q.ky, 18), [Q.kw, Q.F + 0.001]]]); kemerTas(Y("bsMermer"), M2, Q.kw, Q.kh, Q.ky, 0.16, 0, 6, (i) => R.mermer[i % 3], { d: 0.02 }); for (const s of [-1, 1]) kut("bsMermer", M2, s * (Q.kw + 0.09), Q.F, 0.18, Q.ky - Q.F, -0.05, 0.02, R.boz[s > 0 ? 0 : 2]);
    { const L = [[-Q.kw, Q.F], ...sivN(Q.kw, Q.kh, Q.ky, 18), [Q.kw, Q.F]], z = -0.13; yan("bsMermer", M2, L, 0.02, z, kar(R.boz[0], 0.85)); yuzN("bsKapi", M2, L, z, 1, kar(R.kapi, 0.9)); kut("bsKapi", M2, 0, Q.F, 0.05, F(0) - Q.F - 0.05, z, z + 0.05, R.kapi); for (const s of [-1, 1]) for (const [y, h] of [[0.1, 0.32], [0.52, 0.88], [1.5, 0.34]]) { const x = s * 0.235; for (const [e, hh, z0, k] of [[0.3, h, 0.012, 0.75], [0.24, h - 0.06, 0.028, 1.15], [0.16, h - 0.14, 0.04, 1.0]]) if (hh > 0) kut("bsKapi", M2, x, Q.F + y + (h - hh) / 2, e, hh, z, z + z0, kar(R.kapi, k)); } for (const s of [-1, 1]) cubuk(S, "bsDemir", M2(s * 0.06, Q.F + 1.0, z + 0.06), M2(s * 0.06, Q.F + 1.16, z + 0.06), 0.012, R.demir, 6); }
    kut("bsMermer", N0, 0, Q.F - 0.1, 2 * W, 0.1, -D - 0.2, -D + 0.16, R.mermer[1]); kut("bsEski", N0, 0, -0.4, 2 * W, 0.62 + 0.24, -D, -0.14, R.yosun[2]);
    // mukarnas sıraları: her sıra öncekinden dar ve öne taşkın
    const MR = [...R.yeni.slice(0, 4), R.okra[2]]; for (let k = 0; k < 7; k++) { const a = WK[k], q = (D * (a + 0.02)) / (W + 0.02), Lk = PI * (a + q) * 0.5, N = (u, h, d) => { const t = PI * (0.5 + u / Lk); return N0(-(a - d) * Math.cos(t), h, -Math.max(0, q - d * (q / a)) * Math.sin(t)); }, h0 = y0 + k * rh, c = (i) => kar(MR[(i * 3 + k) % 5], 0.93 - 0.015 * k); gozler(ag, Y("bsTas"), N, -Lk / 2, Lk / 2, k > 4 ? 0.2 : 0.29, h0, h0 + rh, 0, Math.max(0.05, a - WK[k + 1]), c, { n: cep ? 7 : 12, m: cep ? 5 : 8, ek: 0.02, dilim: k > 4 ? 4 : 0, tepe: 0.86 });
      const m = 18, z = Y("bsTas"), kc = kar(MR[k % 5], 0.45), a2 = a - WK[k + 1]; if (k < 6) for (let i = 0; i < m; i++) { const u0 = -Lk / 2 + (Lk * i) / m, u1 = -Lk / 2 + (Lk * (i + 1)) / m; for (const [d0, e0, d1, e1] of [[-0.055, h0 - 0.02, -0.055, h0 + rh + 0.012], [-0.055, h0 + rh + 0.012, a2 + 0.03, h0 + rh + 0.012]]) z.dort(N(u0, e0, d0), N(u1, e0, d0), N(u1, e1, d1), N(u0, e1, d1), UV, kc); }
      for (const s of [-1, 1]) if (k < 6) { const x = s * (a + WK[k + 1]) / 2; kut("bsTas", N0, x + s * 0.015, h0 + rh * 0.5, Math.abs(a - WK[k + 1]) + 0.03, rh * 0.5, -0.1, 0.004, R.yeni[(k * 2) % 5]); } }
    for (let i = 0; i < 24; i++) { const f = (j) => { const t = (PI * j) / 24, c = -Math.cos(t), z = Math.sin(t), k = 1 / Math.max(Math.abs(c), z); return [[c * W * 0.97, -z * D * 0.97], [c * k * W, -z * k * D]]; }, [p, p2] = f(i), [q, q2] = f(i + 1), n = (v) => N0(v[0], y0 + 0.004, v[1]); Y("bsTas").dort(n(p2), n(q2), n(q), n(p), UV, kar(R.yeni[1], 0.75)); }
    // aşınmış basamaklar
    for (const [a0, a1, b0, b1, h0, h1, k] of [[-1.75, 1.7, -A - 1.35, -A - Z + 0.05, -0.5, 0.3, 0], [-2.7, 1.95, -A - 1.85, -A - Z, -0.7, 0.0, 1], [-0.68, 0.7, -A - Z - 0.12, -A - Z + 0.4, 0.2, 0.44, 2]]) { const n = a1 - a0 > 2 ? 4 : 1; let a = a0; for (let i = 0; i < n; i++) { const e = (a1 - a0) / n + (i < n - 1 ? (r() - 0.5) * 0.3 : 0), z = i === n - 1 ? a1 : a + e; kutK("bsEski", (a + z) / 2, (b0 + b1) / 2, h0, z - a - 0.008, b1 - b0, h1 - h0 - r() * 0.012, kar(R.yosun[(i + k) % 3], 1 + r() * 0.08)); a = z; } }
  }

  function ust() {
    // saçak silmesi, kurşun kenar, kaburgalı kubbe
    for (let i = 0; i < 8; i++) { const M = DZ(vv(A, i), vv(A, i + 1)), l = M.l / 2; cerc(M, [[-l, H - 0.2], [l, H - 0.2]], [[0, 0, 0.7], [0.02, 0.02, 1], [0.06, 0.03, 1.02], [0.12, 0.085, 0.9], [0.16, 0.1, 1.03], [0.21, 0.105, 1]], () => sec(R.yeni), "bsTas", { gonye: T8 }); const D = (R0, h0, R1, h1, c, ad = "bsKursun") => { const [p, q, s, t] = [vv(R0, i), vv(R0, i + 1), vv(R1, i + 1), vv(R1, i)]; Y(ad).dort(w(...p, h0), w(...q, h0), w(...s, h1), w(...t, h1), [0, 0, 0.5, 0, 0.5, 0.1, 0, 0.1], c); }; D(A + 0.1, H + 0.01, A + 0.17, H + 0.01, kar(R.kursun[3], 0.3)); D(A + 0.17, H + 0.01, A + 0.17, H + 0.07, kar(R.kursun[3], 0.4)); }
    // sekizgenden daireye geçen etek, sonra üç kuşak levha
    const n = 48, R0 = 4.16, h0 = H + 0.42, HK = 3.55, cy = (t) => { const e = 0.04 + t * (PI / 2 - 0.04); return [R0 * Math.cos(e) ** 0.96, h0 + HK * (Math.sin(e) - 0.04)]; }, sr = (t) => { const f = ((t % (PI / 4)) + PI / 4) % (PI / 4) - PI / 8; return (A + 0.17) / Math.cos(f); }, V = (t, q, h) => w(q * Math.sin(t), -q * Math.cos(t), h), kr = Array.from({ length: 4 * n }, () => kar(sec(R.kursun), 0.93 + r() * 0.13));
    const T0 = -PI / 8, nok = (t, v) => { if (v < 0) { const k = (v + 1) ** 0.9, a = sr(t - T0), [q, h] = cy(0); return V(t, a + (q - a) * k, H + 0.07 + (h - H - 0.07) * k ** 1.5); } const [q, h] = cy(v); return V(t, q, h); };
    const KS = [[-1, 0.1, n, 0], [0.1, 0.4, n, 0.5], [0.4, 0.7, n, 0], [0.7, 1, n / 2, 0]]; KS.forEach(([v0, v1, N, f], s) => { const m = s ? (cep ? 3 : 5) : 5; for (let i = 0; i < N; i++) { const a = T0 + ((i + f) / N) * 2 * PI, b = T0 + ((i + 1 + f) / N) * 2 * PI, c = kr[(s * n + i) % kr.length]; ag(Y("bsKursun"), (x, j) => nok(a + ((b - a) * x) / 2, v0 + ((v1 - v0) * j) / m), 2, m, (x, j) => kar(c, x === 1 ? 1.03 : 0.93)); if (cep && i % 2 && s) continue; for (let j = 0; j < m; j++) { const up = (p) => [p[0], p[1], p[2] + 0.012]; cubuk(S, "bsKursun", up(nok(a, v0 + ((v1 - v0) * j) / m)), up(nok(a, Math.min(0.985, v0 + ((v1 - v0) * (j + 1)) / m))), 0.017, kar(c, 0.8), 4); } } if (s) for (let i = 0; i < 96; i++) { const a = (i / 96) * 2 * PI, b = ((i + 1) / 96) * 2 * PI; cubuk(S, "bsKursun", nok(a, v0), nok(b, v0), 0.011, kar(R.kursun[3], 0.72), 4); } });
    const t = w(0, 0, h0 + HK * 0.96); S.torna("bsKursun", K(0, 0), [[0.16, t[2] - 0.05], [0.1, t[2] + 0.06], [0.03, t[2] + 0.1]], 12, R.kursun[0]); S.alem(K(0, 0), t[2] + 0.04, 0.26);
  }
  function kaide() { // dip silmesi ve taş sekiler
    for (let i = 0; i < 8; i++) { const M = DZ(vv(A, i), vv(A, i + 1)), l = M.l / 2, e = (d) => l + d * T8; ort(M, [-1.0, -0.6, -0.25, 0], [-l, l], [], i); if (i) { const n = 4; cerc(M, [[-Q.FW, 0.3], [Q.FW, 0.3]], [[0, 0, 0.7], [0.02, 0.03, 1], [0.09, 0.03, 0.95], [0.11, 0, 0.7]], R.okra[1], "bsEski"); if (i > 1 && i < 7 && i !== 4) for (let k = 0; k < n; k++) kut("bsEski", M, -e(0.16) + ((k + 0.5) * 2 * e(0.16)) / n, -0.7, (2 * e(0.16)) / n - 0.01, 0.72 + r() * 0.02, 0, 0.32, kar(sec(R.yosun), 0.95 + r() * 0.12)); } levha("vKbs", M, -l, l, -0.3, 0.75, 0.012, [0.95, 0.9, 0.7], [0, 1, 1, 0]); }
  }
  function hazire() {
    const L = [], zz = rasgele(1445), bos = (a, b) => uz8(a, b) > A + 0.8 && !(Math.abs(b + 7.3) < 1.3 && a > -1) && !(Math.abs(a - 0.3) < 2.4 && b < -A) && !(a > 1.5 && a < 11 && b < -6 && b > -13.5 && zz() < 0.75) && L.every((q) => Math.hypot(q[0] - a, q[1] - b) > 0.95); for (let i = 0; i < 900 && L.length < (cep ? 60 : 120); i++) { const a = -13 + zz() * 26, b = -12 + zz() * 25; if (bos(a, b)) L.push([a, b]); }
    L.forEach(([a, b], i) => { const z = zz(), tip = z < 0.46 ? "levha" : z < 0.62 ? "kavuk" : z < 0.76 ? "silindir" : z < 0.88 ? "dort" : z < 0.95 ? "kirik" : "sekiz", p = K(a, b), t = 0.25 * (zz() - 0.5), u = [U[0] * Math.cos(t) - U[1] * Math.sin(t), U[1] * Math.cos(t) + U[0] * Math.sin(t)], v = tip === "levha" ? [-u[1], u[0]] : u; dikTas(S, "bsEski", p, S.h(...p), tip === "levha" ? u : v, { tip, H: 0.45 + zz() * 0.75, w: 0.1 + zz() * 0.05, c: kar(sec(R.mezar), 0.92 + zz() * 0.12), r, cep, eg: (zz() - 0.5) * 0.2, ey: (zz() - 0.5) * 0.14 }); });
    otlar(S, "bsBitki", w, cep ? 380 : 1900, (z) => { const a = -13 + z() * 26, b = -13 + z() * 26; if (uz8(a, b) < A + 0.4 || (Math.abs(b + 7.3) < 1.05 && a > 0.5) || (Math.abs(a) < 2.7 && b < -A && b > -6.6)) return; if (Math.sin(a * 0.8) + Math.sin(b * 0.9 + a * 0.3) < -0.5) return; return [a, b, S.h(...K(a, b)) - g]; }, r, { boy: [0.04, 0.16] });
  }
  function yol() { // beyaz bordürlü, serbest biçimli taş döşeli yol
    const n = 14, a0 = 1.2, a1 = 26, z = (a) => S.h(...K(a, -7.3)) - g + 0.035, b = (a) => -7.3 + 0.5 * Math.sin((a - 1) * 0.09); for (let i = 0; i < n; i++) { const p = a0 + ((a1 - a0) * i) / n, q = a0 + ((a1 - a0) * (i + 1)) / n; Y("bsYol").dort(w(p, b(p) - 0.85, z(p)), w(q, b(q) - 0.85, z(q)), w(q, b(q) + 0.85, z(q)), w(p, b(p) + 0.85, z(p)), [p / 4, 0, q / 4, 0, q / 4, 0.42, p / 4, 0.42], [1, 1, 1]); for (const s of [-1, 1]) { const M = DZ([p, b(p) + s * 0.9 - 0.05], [q, b(q) + s * 0.9 - 0.05]); kut("bsTas", M, 0, z((p + q) / 2) - 0.2, M.l + 0.01, 0.24, -0.1, 0, kar(R.mermer[1], 0.95)); } }
    Y("bsYol").dort(w(-0.6, -7.9, zm(0, -7) + 0.03), w(1.3, -8.15, zm(0, -7) + 0.035), w(1.3, -6.2, zm(0, -7) + 0.035), w(-0.6, -6.2, zm(0, -7) + 0.03), [0, 0, 0.47, 0, 0.47, 0.45, 0, 0.45], [1, 1, 1]);
  }
  function minare() { const c = [8.4, -34.4], y = S.h(...c); minareYap(S, c, y, { u: [0.92, 0.38], kaide: 2.9, hk: 7.2, hp: 9.4, r: 1.02, hs: 20.2, hg: 24.4, ht: 29, ad: "bsEski", ton: R.gri[1], n: cep ? 14 : 22, al: 0.45 }); }
  return o;
}
