// RUM MEHMED PAŞA TÜRBESİ (Üsküdar; 15. yüzyıl): küfeki kesme taştan sekizgen gövde, her yüzde altta sivri alınlıklı dikdörtgen, üstte yuvarlak gözlü petek pencere; kasnaksız, geniş etekli kurşun kubbe.
// Dayanak: Ahmet Yurtbakan'ın Commons'taki 10.10.2025 tarihli fotoğrafı. Ölçüler tek fotoğrafın perspektif çözümünden; yön, cami duvarına koşut yüzden (OpenStreetMap). Haritadaki sekizgen gerçekte olduğundan küçüktür, fotoğraftaki ölçü kullanıldı.
// Tahminler: kuzeybatıdaki kapı yüzünün ayrıntısı (fotoğrafta yalnız kenarı görünür), arka yüzler, hazire taşlarının sayısı. İç mekânın serbest fotoğrafı bulunamadığından çizilmedi.
// Yerel eksen: x doğu, y kuzey; (0, 0) türbenin ortası.
import { yum } from "./bursa-ortak.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { duzM, ot } from "./uc-kumbetler-orgu.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { sivN, sivF } from "./ahmed-gazi-becin-ortak.js";
import { ayikla } from "./fatma-hanim-ortak.js";
import { cali } from "./bursevi-hayrani-doku.js";
import { PI, kar, yayN, kuzeyIsik, profil, kemerTas, aralikAc } from "./cimcime-ortak.js";
import { orgu, dik, kemB, eskime, silmeCok, kubbe, lokma } from "./surici-orgu.js";
import { D4, cevre } from "./pasa-ortak.js";
import { yuvarPetek, kapaF } from "./pasa-petek-ortak.js";
import { hazireTas } from "./hazire-tas-ortak.js";
import { rmMalzeme, R } from "./rum-mehmed-doku.js";

const D2 = PI / 180, KA = 324 * D2, n = [Math.sin(KA), Math.cos(KA)], t = [-n[1], n[0]], A = 3.5, RK = A / Math.cos(PI / 8), F2 = A * Math.tan(PI / 8), H = 7.7;
export function rumMehmed(S) {
  const P = (a, b) => [t[0] * a + n[0] * b, t[1] * a + n[1] * b], g = S.ham(4, 5) + 0.02, r = rasgele(1471), cep = !!S.cep, pol = (p) => p.map((q) => P(...q));
  const K8 = (q) => Array.from({ length: 8 }, (_, i) => { const f = KA + (i + 0.5) * (PI / 4); return [Math.sin(f) * q, Math.cos(f) * q]; }).reverse(), sek = (x, y) => { let m = -9; for (let k = 0; k < 8; k++) m = Math.max(m, x * Math.sin(KA + (k * PI) / 4) + y * Math.cos(KA + (k * PI) / 4)); return m; };
  const YOL = [P(-1.3, 3.7), P(1.1, 3.7), P(1.5, 5.4), [-0.6, 5.6], [3.2, 8.7], [8.2, 13.4], [6.6, 14.8], [-4.6, 6.2]], DV = [[-10, -10.4], [17, -9.6], [17, -9], [-10, -9.8]], AL = [[-6.3, -7], [-5.9, -7], [-5.9, 3.6], [-6.3, 3.6]];
  const o = {
    C: [0, 0], g, T: P, merkez: [0, 0], yari: 6.5, on: n, tepe: 10.9, vakit: "ogle", hedefKay: [1.5, -1.25], engeller: [], insanOto: 0, icKat: g, yama: { m: [0, 0], y: 18 }, icMalzeme: () => rmMalzeme(S.cep), yayDar: [-9, 4],
    yer: (x, y, h) => { const z = g - 0.04, d = Math.hypot(Math.max(0, -9 - x, x - 16), Math.max(0, -9.6 - y, y - 11)); return z + (h - z) * yum(0, 9, d); }, serbest: (x, y) => { if (sek(x, y) < A + 0.7 || (y < -8.6 && y > -11 && x < 17 && x > -10) || (x > -7 && x < -5.2 && y > -7.5 && y < 4)) return false; return undefined; },
    dolu: [K8(RK), DV, AL], sil: (b) => b.tur !== "cami" && Math.min(...b.p.map(([x, y]) => Math.hypot(x, y))) < 12, alan: [["zemin", [[-9.5, -9.8], [17, -9.6], [17, 13], [8, 13], [-6, 4.5]]], ["tasZ", YOL]],
    agac: [["cinar", 15.4, -2.2, 1.15], ["cinar", 10.6, -7.6, 1.25], ["cinar", 0.5, -13, 1.25], ["cinar", 5.5, -13.4, 1.35], ["cinar", 9.5, -14.5, 0.95], ["cinar", -4.5, -14, 0.9], ["servi", -9.4, -1.5, 1.5], ["servi", -8.8, -5, 1.4], ["servi", -11.8, 1, 1.6], ["cinar", -12.5, -7, 0.9], ["servi", -7.6, -8, 0.8], ["cinar", 13, -13.5, 0.8]], bakis: { u: n, e: 0.1, d: 14 }, yuru: [9, 7, 3, 3]
  };
  o.bakisSec = () => { const dikey = globalThis.innerWidth < globalThis.innerHeight * 0.8, f = 39 * D2; Object.assign(o.bakis, { u: [Math.sin(f), Math.cos(f)], e: 0.075, d: dikey ? 26 : 17.5 }); }; o.bakisSec();
  const M9 = duzM([0, 0], 9 * D2, A, g), M54 = duzM([0, 0], 54 * D2, A, g), W3 = (M, u, h, d) => M(u, h, d);
  o.ziyaret = () => [
    { yol: [[9.2, 11.6, g + 1.9], [8, 10, g + 1.75]], bak: [0.2, 0.2, g + 4.6], ad: "Rum Mehmed Paşa Türbesi", yazi: "Paşanın 1471-72 tarihli camisinin güneybatısındadır. Küfeki taşından yapılmıştır; sekiz kenarlı ve kubbelidir." },
    { yol: [W3(M54, 1.6, 1.75, 6), W3(M54, 1.0, 1.75, 4.6)], bak: W3(M54, 0.5, 3.0, 0), ad: "Alt pencere", yazi: "Her yüzde altlı üstlü iki pencere vardır. Alttaki dikdörtgendir ve demir parmaklıklıdır; üstünde sivri kemerli bir alınlık bulunur." },
    { yol: [W3(M9, 0.6, 1.8, 4.6), W3(M9, 0.2, 1.8, 3.9)], bak: W3(M9, 0, 5.7, 0), ad: "Üst pencere", yazi: "Üst sıradaki pencereler sivri kemerlidir. Taş şebekenin yuvarlak gözlerinden içeri ışık girer." },
    { yol: [[...P(-2.6, 6.4), g + 1.75], [...P(-0.3, 6.5), g + 1.8]], bak: [...P(0, A), g + 2.1], ad: "Kapı", yazi: "Türbenin mermer bir kapısı vardır. İçinin eskiden kalem işleriyle süslü olduğu anlaşılır. İçinin serbest fotoğrafı bulunamadığı için ziyaret burada biter. Paşanın Tire’de de bir türbesi vardır." }
  ];
  o.insan = () => [];
  const T = takim(S, "rm", { r, L: R.tas, dz: R.harc }), { Y, sec, pano, yanlar, kutu } = T, HT = hazireTas(S, "rm", T, r), KT = [...R.tas, ...R.tas, ...R.tas, R.yeni[0], R.yeni[1]];
  function yuz(k) {
    const kapi = k === 0, M = duzM([0, 0], KA + (k * PI) / 4, A, g), gor = k === 1 || k === 2 || k === 3 || k === 0, w = 0.37, p0 = 1.18, p1 = 2.53, pw = 0.62, a0 = 1.0, ay = 2.86, aH = 0.68, uw = 0.355, u0 = 4.94, uy = 6.12, uH = 0.51, q0 = eskime(r, { H, ak: 0.2, nem: 0.3, leke: 0.07, nemH: 1.3, akH: 2.2 }), kz = kuzeyIsik(KA + (k * PI) / 4, 0.42), ton = (u, h) => q0(u, h) * kz * (0.74 + 0.26 * yum(0.35, 1.0, h + 0.12 * Math.sin(u * 5 + k))), fU = sivF(uw, uH, 0, 0), fA = sivF(pw, aH, 0, 0), kw = 0.86;
    const del = [kemB(0, uw + 0.09, u0 - 0.06, uy, uH + 0.09, sivF(uw + 0.09, uH + 0.09, 0, 0))]; if (kapi) del.push(kemB(0, kw, 0, 2.55, 0.95, sivF(kw, 0.95, 0, 0))); else del.push(kemB(0, pw, a0, ay, aH, fA));
    orgu(Y("Tas"), Y("Harc"), M, { u0: -F2, u1: F2, h0: -0.3, h1: H, g: 0.007, kose: 0.016, oyn: 0.008, pah: 0.008, kal: [-0.004, 0.005], dip: -0.005, K: KT, harc: R.harc, ara: 0.12, delik: del, r, ton, ince: !cep && gor, boy: cep ? [0.3, 0.42] : gor ? [0.15, 0.27] : [0.24, 0.34], en: cep ? [0.6, 1.2] : gor ? [0.28, 0.85] : [0.5, 1.0] });
    // Onarımda yenilenen düzgün taşlar ve saçak altındaki açık renkli sıra
    if (!kapi && gor) for (const [a, b, h, q] of [[-0.62, 0.2, 4.62, 0.22], [-0.86, -0.1, 4.38, 0.22], [0.5, 0.98, 5.3, 0.21], [0.5, 1.22, 5.08, 0.2], [0.12, 0.7, 3.92, 0.2], [0.42, 0.95, 3.7, 0.21], [0.68, 1.06, 2.1, 0.24], [0.68, 1.12, 1.86, 0.22]]) { const s = k === 1 ? -1 : 1, x0 = Math.min(a * s, b * s), x1 = Math.max(a * s, b * s); T.kutu("rmDuz", M, (x0 + x1) / 2, h, x1 - x0 - 0.012, q - 0.012, -0.05, 0.008, kar(sec(R.yeni), 0.95 * kz)); }
    for (let u = -F2 + 0.01; u < F2 - 0.02;) { const L = Math.min(F2 - 0.01 - u, 0.6 + r() * 0.7); T.kutu("rmDuz", M, u + L / 2, H - 0.3, L - 0.012, 0.3, -0.05, 0.008, kar(sec(R.yeni), (0.86 + r() * 0.08) * kz)); u += L; }
    // Üst pencere: taş söve, geniş kemer taşları, yuvarlak gözlü petek
    const N = sivN(uw, uH, uy, 28, 0), N1 = sivN(uw + 0.095, uH + 0.1, uy, 28, 0), F = kapaF(N, u0), F1 = kapaF(N1, u0 - 0.065); pano("rmDuz", M, F1, 0.004, kar(R.sove, kz), undefined, [F]); yanlar("rmDuz", M, [...F, F[0]], 0.004, -0.2, kar(R.sove, 0.8)); yuvarPetek(T, "rm", M, F, sivF(uw, uH, uy, 0), 0, uw, u0, uy + uH, -0.11, kar(R.petek, kz), { p: 0.196, q: 0.335, a: 0.07, b: 0.072, cam: [1.7, 1.8, 1.9] });
    kemerTas(Y("Tas"), M, N1, sivN(uw + 0.29, uH + 0.3, uy, 28, 0), 9, 0.007, (i) => kar(sec(i % 3 ? R.tas : R.yeni), (0.98 + r() * 0.06) * kz), { dd: 0.008, bos: 0.003 });
    if (!kapi) { // Alt pencere: düz taş levha içinde, ahşap doğramalı
      const NA = sivN(pw, aH, ay, 28, 0), FA = kapaF(NA, a0); pano("rmDuz", M, FA, -0.03, kar(R.pano, kz), undefined, [D4(-w, w, p0, p1)]); yanlar("rmDuz", M, [...FA, FA[0]], 0.004, -0.03, kar(R.pano, 0.8)); kemerTas(Y("Tas"), M, NA, sivN(pw + 0.24, aH + 0.25, ay, 28, 0), 11, 0.006, () => kar(sec(R.tas), (0.97 + r() * 0.06) * kz), { dd: 0.008, bos: 0.003 });
      yanlar("rmDuz", M, [...D4(-w, w, p0, p1), [-w, p0]], -0.03, -0.3, kar(R.pano, 0.75)); pano("rmCam", M, D4(-w, w, p0, p1), -0.27); for (const u of [-w + 0.045, 0, w - 0.045]) kutu("rmBoya", M, u, p0, 0.085, p1 - p0, -0.26, -0.2, R.ahsap); for (const h of [p0, p0 + 0.42, p0 + 0.9, p1 - 0.08]) kutu("rmBoya", M, 0, h, 2 * w, 0.075, -0.26, -0.205, R.ahsap); lokma(S, "rmBoya", M, -w, w, p0, p1, -0.09, R.demir, { a: cep ? 0.24 : 0.148, q: 0.01, k: 0.02 });
    } else { // Kapı: sivri kemerli niş içinde mermer söveli, basık kemerli
      const NK = sivN(kw, 0.95, 2.55, 28, 0), FK = kapaF(NK, 0), w2 = 0.5, h0 = 0.42, y0 = 2.18, N2 = yayN(w2, 0.17, y0, 0.05, 16, 0), F3 = kapaF(N2, h0); yanlar("rmDuz", M, [...FK, FK[0]], 0, -0.16, kar(R.pano, 0.8)); pano("rmMermer", M, FK, -0.16, kar(R.mer[0], kz), undefined, [F3]); yanlar("rmMermer", M, [...F3, F3[0]], -0.16, -0.42, kar(R.mer[1], 0.85)); pano("rmKanat", M, F3, -0.36, [1, 1, 1], (u, h) => [(u + w2) / (2 * w2), (h - h0) / 1.94]); kutu("rmBoya", M, 0, h0, 0.05, 1.9, -0.36, -0.32, R.kapi);
      profil(Y("Mermer"), (u, h, d = 0) => M(u, h, d - 0.16), cevre(N2, h0), [[0, 0, 0.75], [0.015, 0.025], [0.09, 0.025, 1.04], [0.11, 0, 0.75]], R.mer[2]); kutu("rmMermer", M, 0, 2.56, 1.36, 0.3, -0.16, -0.135, R.mer[1]); kemerTas(Y("Tas"), M, NK, sivN(kw + 0.24, 1.2, 2.55, 28, 0), 13, 0.006, () => kar(sec(R.tas), (0.97 + r() * 0.06) * kz), { dd: 0.008, bos: 0.003 });
      for (const [d, h, L] of [[0.95, 0.2, 2.2], [0.45, 0.42, 1.9]]) S.kutu("rmDuz", P(0, A + d / 2 - 0.1), t, g - 0.2, L, d + 0.2, h + 0.2, R.beton, 0.8);
    }
  }
  function ust() {
    const p = K8(RK); silmeCok(Y("Duz"), p, g, [[0.62, -0.3, 0.75], [0.62, 0.05, 0.95], [0.3, 0.07, 1.02], [0.12, 0.08, 0.7], [0.1, 0.16, 0.9], [0, 0.18, 1]], R.beton);
    silmeCok(Y("Duz"), p, g + H, [[0, 0, 0.8], [0.03, 0.02, 0.85], [0.05, 0.08, 0.98], [0.14, 0.16, 0.9], [0.17, 0.2, 1]], R.silme); silmeCok(Y("Kursun"), p, g + H + 0.2, [[0.17, 0, 0.6], [0.29, -0.01, 0.7], [0.3, 0.08, 1], [0.25, 0.11, 1.3], [-0.35, 0.36, 2.0]], R.kursunK); { const q8 = K8(1), y = Y("Kursun"); for (let i = 0; i < 8; i++) { const a = q8[i], b = q8[(i + 1) % 8], L = (p, q, h) => [p[0] * q, p[1] * q, g + H + h], a0 = RK - 0.32, a1 = 2.72, m = 4; for (let j = 0; j < m; j++) { const f = j / m, e = (j + 1) / m, X = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; y.dort(L(X(f), a0, 0.55), L(X(e), a0, 0.55), L(X(e), a1, 0.74), L(X(f), a1, 0.74), [f, 0, e, 0, e, 0.3, f, 0.3], R.kursun); } } }
    const z = g + H + 0.5, Rk = 2.82, Hk = 2.08; kubbe(S, "rmKursun", [0, 0], z, Rk, Hk, 28, R.kursun, {}); for (const f of [0.3, 0.72, 1.12]) { const q = Rk * Math.cos(f), h = z + Hk * Math.sin(f); S.torna("rmKursun", [0, 0], [[q + 0.012, h - 0.015], [q + 0.017, h + 0.015]], cep ? 32 : 60, kar(R.kursun, 0.92)); }
    const y = z + Hk; S.torna("rmBoya", [0, 0], [[0.12, y - 0.02], [0.08, y + 0.06], [0.03, y + 0.12], [0.075, y + 0.2], [0.03, y + 0.29], [0.05, y + 0.36], [0.02, y + 0.42], [0.004, y + 0.62]], 12, renk2(0.5));
  }
  const renk2 = (k) => [0.42 * k, 0.4 * k, 0.33 * k];
  function cevreCiz() {
    // Güneydeki moloz istinat duvarı: açık renk harpuşta, üstünde demir parmaklık
    const y0 = -9.7, M = duzM([0, y0], 0, 0, g), h1 = 2.3; if (cep) orgu(Y("Tas"), Y("Harc"), M, { u0: -17, u1: 10, h0: -0.3, h1, boy: [0.3, 0.4], en: [0.4, 0.8], K: R.moloz, harc: R.molozH, r, g: 0.012, dip: -0.02 }); else T.moloz(M, -0.3, h1, -17, 10, R.moloz, R.molozH, { boy: [0.13, 0.28], en: [0.18, 0.5], ton: eskime(r, { H: h1, ak: 0.25, nem: 0.3, leke: 0.1, akH: 0.9 }) }); S.kutu("rmTas", [3.5, y0 - 0.3], [1, 0], g - 0.3, 27, 0.56, h1 + 0.28, R.moloz[1], 0.8);
    for (let x = -10; x < 16.9;) { const L = Math.min(17 - x, 0.8 + r() * 0.6); S.kutu("rmDuz", [x + L / 2, y0 - 0.26], [1, 0], g + h1, L - 0.01, 0.78, 0.13, kar(R.harp, 0.94 + r() * 0.1), 0.85); x += L; }
    const F = (x, h) => [x, y0 - 0.25, g + h1 + 0.13 + h], ad = cep ? 0.32 : 0.14; for (let x = -9.9; x <= 16.9; x += ad) cubuk(S, "rmBoya", F(x, 0), F(x, 0.95), 0.009, R.korku, 4); for (let x = -9.9; x <= 17; x += 2.24) cubuk(S, "rmBoya", F(x, 0), F(x, 1.08), 0.03, R.korku, 5); for (const h of [0.12, 0.9]) cubuk(S, "rmBoya", F(-9.9, h), F(16.9, h), 0.016, R.korku, 5);
    // Kapının ilerisindeki alçak taş duvar
    const Mb = duzM([-5.9, 0], PI / 2, 0, g); orgu(Y("Tas"), Y("Harc"), Mb, { u0: -7, u1: 3.6, h0: -0.2, h1: 0.72, boy: [0.2, 0.3], en: [0.35, 0.8], g: 0.008, kose: 0.02, oyn: 0.006, dip: -0.015, K: R.alcak, harc: R.harp, r, ince: !cep }); S.kutu("rmDuz", [-6.1, -1.7], [0, 1], g - 0.2, 10.6, 0.36, 0.9, R.alcak[1], 0.8); S.kutu("rmDuz", [-6.1, -1.7], [0, 1], g + 0.72, 10.7, 0.5, 0.1, kar(R.harp, 1.06), 0.9);
    // Mezar taşları
    const L = (x, y, az, H1, w, uc, ek = {}) => HT.levha([x, y], g, az * D2, { w, H: H1, e: 0.1, uc, cell: 0, c: sec(R.mezar), ...ek }); L(10.4, -4.6, 20, 1.75, 0.42, "sivri"); L(7.3, -5.6, 15, 1.55, 0.36, "sivri"); L(6.0, -5.9, 12, 1.7, 0.42, "yay"); L(8.4, -6.6, 25, 1.0, 0.4, "duz", { eg: 0.3, ey: -0.2 }); L(12.4, 0.4, 30, 1.6, 0.4, "omuz"); L(3.6, -7.2, 5, 1.3, 0.36, "sivri"); for (const [x, y, w, l] of [[9.4, -4.9, 1.0, 2.6], [6.6, -6.1, 1.9, 1.2]]) S.kutu("rmDuz", [x, y], [0.95, 0.3], g - 0.15, l, w, 0.27, R.mezar[1], 0.8);
    HT.sutun([-7.4, 1.6], g, 55 * D2, { R: 0.15, H: 1.75, bas: "kavuk", cell: 0, c: R.mezar[2] }); HT.sutun([-7.2, -0.9], g, 55 * D2, { R: 0.14, H: 1.6, bas: "duz", cell: 1, c: R.mezar[0] }); HT.sutun([-7.8, 3.0], g, 55 * D2, { R: 0.13, H: 1.55, bas: "kavuk", cell: 0, c: R.mezar[1] }); L(-8.4, 0.4, 60, 1.4, 0.4, "tac", { cell: 1 });
    // Sol öndeki iri çalı, çimen, beton geçit
    cali(S, "rmOt", [4.9, 1.4], g, 1.45, 2.1, 4600, R.cali, r); cali(S, "rmOt", [6.3, 0.2], g, 1.15, 1.4, 2300, R.cali, r); for (let i = 0; i < 7; i++) { const a = r() * 6.28; cubuk(S, "rmTas", [4.9, 1.4, g], [4.9 + Math.cos(a) * 0.8, 1.4 + Math.sin(a) * 0.8, g + 1.3], 0.025, R.moloz[3], 4); }
    Y("Duz").duz(YOL, null, g + 0.015, R.yol, 4); const ic = (x, y) => sek(x, y) > A + 0.75 && !(x < 0 && y > 2.5) && !(x > -6.5 && x < -5.5); for (let i = 0; i < (cep ? 5000 : 22000); i++) { const x = -5.4 + r() * 18, y = -9.3 + r() * 19; if (!ic(x, y) || (y > 4.5 && x < (y - 4.8) * 0.93)) continue; ot(Y("Ot"), [x, y, g - 0.03], 0.05 + r() * 0.07, r, r() < 0.06 ? R.sari : R.cim, 4); }
    // Çalının solunda ağaç altı: kuru yaprak rengi toprak ve sarmaşık; duvar önüne doğru
    Y("Duz").duz([[-9.4, -9.7], [17, -9.5], [17, 13], [8.4, 13], [3.2, 8.4], [-5.4, 1.6]], null, g - 0.028, R.toprak, 3); for (let i = 0; i < (cep ? 2600 : 11000); i++) { const x = 2 + r() * 15, y = -9.3 + r() * 22.2; if (!ic(x, y) || (y > 4.5 && x < (y - 4.8) * 0.93 + 0.1)) continue; const w = Math.min(1, Math.max(0, (x + y - 8) / 5)); if (r() < 0.55 * w) continue; ot(Y("Ot"), [x, y, g - 0.03], 0.05 + r() * 0.09, r, R.sarm, 4); }
  }
  o.yap = () => { const bos = (x, y) => x > -9 && x < 17 && y > -10.5 && y < 13 || (x > 0 && y > 0 && Math.hypot(x, y) < 26); aralikAc(S, o, bos); ayikla(S, o, (x, y) => !bos(x, y)); for (let k = 0; k < 8; k++) yuz(k); ust(); cevreCiz(); };
  return o;
}
