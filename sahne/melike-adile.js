// MELİKE ADİLE HATUN, ÇİFTE KÜMBET (Kayseri, 645/1247): kare kaide üstünde sekizgen kesme taş gövde, köşelerde oymalı sütunceler, güneybatıda taçkapı, basık piramit çatı.
// Dayanak: Ozlmktv'nin Commons'taki beş fotoğrafı (Nisan 2026, CC BY-SA 4.0); ölçüler iki fotoğrafın kamerası geri çözülerek bulundu (yüz eni 4 m). Yön ve plan KÜRE Ansiklopedi ile yayımlanmış plandan.
// Yüzler k: 0 kapı (güneybatı), sonra saat yönünde batı, kuzeybatı, kuzey, kuzeydoğu, doğu, güneydoğu (mihrap), güney.
import { cevre30 } from "./bulut-d-cevre30.js";
import * as THREE from "three";
import { renk, B } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { tasDal } from "./bulut-d-tas32.js";
import { yum, kemerN } from "./bursa-ortak.js";
import { tasDuvar, profil, duzM, ag, ot } from "./uc-kumbetler-orgu.js";
import { goz, kusakYol } from "./hudavend-hatun-oyma.js";
import { takim, kf, sirala } from "./tahir-zuhre-orgu.js";
import { maMalzeme, A, R, SR, KS } from "./melike-adile-doku.js";

const PI = Math.PI, T8 = Math.tan(PI / 8), s2 = A.AP * T8, kar = (c, k) => c.map((v) => v * k), AZ0 = (225 * PI) / 180;
const PENC = [1, 3, 5, 7], D1 = -0.045, D2 = -0.09; // pencereli yüzler, sağır kemerin iki kademesi
// Taçkapı nişinin mukarnas sıraları: alt kot, yarı en
const MK = [[2.75, 0.8], [3.08, 0.73], [3.38, 0.65], [3.68, 0.56], [3.96, 0.46], [4.2, 0.35], [4.42, 0.25], [4.86, 0]];
const nis = (u) => { const a = Math.min(0.7999, Math.abs(u)); let i = 0; while (i < 6 && a < MK[i + 1][1]) i++; const [h0, w0] = MK[i], [h1, w1] = MK[i + 1], t = (a - w1) / (w0 - w1); return i === 6 ? h0 + 0.44 * (1 - a / w0) ** 0.75 : h0 + (h1 - h0) * Math.sqrt(Math.max(0, 1 - t ** 2.4)); };

export function melikeAdile(S) {
  const kay = S.t?.kay || [0.5, 6], C = [kay[0], kay[1]], yk = S.ham(...C), g = yk + A.KH, r = rasgele(645), cep = !!S.cep, n = [Math.sin(AZ0), Math.cos(AZ0)], t = [-n[1], n[0]];
  const P = (a, b) => [C[0] + t[0] * a + n[0] * b, C[1] + t[1] * a + n[1] * b], W = (a, b, h) => [...P(a, b), yk + h], ab = (x, y) => { const X = x - C[0], Z = y - C[1]; return [X * t[0] + Z * t[1], X * n[0] + Z * n[1]]; }, Q = (a0, a1, b0, b1) => [P(a0, b0), P(a0, b1), P(a1, b1), P(a1, b0)].reverse(), KN = (e) => Q(-e, e, -e, e);
  const oct = (ap) => Array.from({ length: 8 }, (_, i) => { const q = PI / 8 + (i * PI) / 4, e = ap / Math.cos(PI / 8); return P(-e * Math.sin(q), e * Math.cos(q)); });
  const MR = { b0: 5.12, b1: 6.02, a0: -0.8, a1: 0.8, n: 8, e: 0.27 }, sol = MR.a0 - MR.n * MR.e; // demir merdiven kapıya bakana göre sola iner
  const serbest = (x, y) => { const [a, b] = ab(x, y); return Math.max(Math.abs(a), Math.abs(b)) < A.KB + 0.45 || (a > sol - 0.2 && a < MR.a1 + 0.3 && b > 0 && b < MR.b1 + 0.35) ? false : undefined; };
  const o = {
    A, C, g, P, W, ab, serbest, T: P, merkez: C, yari: 12, on: n, tepe: A.KH + A.TEP, vakit: "ogle", duz: [15, 34], hedefKay: [0, 0], dolu: [KN(A.KB)], engeller: [], sil: (b) => Math.hypot(b.m[0] - C[0], b.m[1] - C[1]) < 9,
    alan: [["cim", Q(-24, 24, -24, 24)], ["kaldirimZ", Q(-5, A.KB + 0.7, 8.6, 12)], ["kaldirimZ", Q(-1.4, 1.4, 12, 25)]],
    agac: [["cinar", C[0] + 8, C[1] - 33, 0.8], ["cinar", C[0] - 32, C[1] - 12, 0.75]],
    bakis: { u: [Math.sin(AZ0 - 0.4), Math.cos(AZ0 - 0.4)], e: 0.05, d: 21.5 }, yuru: [...P(3, 19), ...P(1.2, 8.6)], icMalzeme: () => maMalzeme(S.cep)
  };
  o.ziyaret = () => [
    { yol: [W(8.5, 20, 1.6), W(6, 16.5, 1.45)], bak: W(0, 1, 5.6), ad: "Çifte Kümbet", yazi: "Kümbette Selçuklu Sultanı I. Alâeddin Keykubad'ın eşi Melike Adile Hatun adına yapılmış mezar anıtını görüyorsunuz. Yapı 1247'de, kızları tarafından yaptırıldı. Yanındaki ikinci kümbet günümüze ulaşmadı." },
    { yol: [W(2.4, 13.4, 1.5), W(0.4, 11.4, 1.45)], bak: W(0, 4.8, 5.9), ad: "Taçkapı", yazi: "Güneybatı yüzünü baştan başa taçkapı kaplar. En dışta yarım yıldızlar, sonra on iki kollu yıldızlardan bir kuşak, içte ince geçmeler vardır. Kapıya bugün demir bir merdivenle çıkılır." },
    { yol: [W(-0.6, 12.6, 1.45), W(-1.3, 12.4, 1.45)], bak: W(0, 4.7, 6.85), ad: "Mermer kitabe ve mukarnas", yazi: "Beş satırlık mermer kitabe melikeyi 'zamanın Zübeyde'si' diye anar ve 645 (1247) yılını verir. Modelde ilk iki satır yazılıdır. Fotoğraftan doğrulayamadığımız üç satırın yerine bezeme kondu." },
    { yol: [W(-7, 11, 1.45), W(-11.2, 7.2, 1.45)], bak: W(-4.2, 2.2, 7.4), ad: "Köşe sütunceleri", yazi: "Sekiz köşenin her birinde geçme desenli ince bir sütunce, tepesinde yaprak dilimli bir başlık bulunur. Yüzlerde iki kademeli sivri kemerler vardır. Pencereler dar birer yarıktır." },
    { yol: [W(-12, -3, 3), W(-10.2, -12, 1.8)], bak: W(-0.6, -2, 4.7), ad: "Kuzey yüzü ve kaide", yazi: "Gövde alçak, kare bir kaidenin üstünde yükselir. Kaidenin içinde beşik tonozlu cenazelik vardır. Kuzey yüzünün alt bölümünde taşlar sonradan onarılmış, rengi açılmıştır." },
    { yol: [W(2.5, -13.5, 2.2), W(11, -9, 2.4), W(12.6, -2.5, 2)], bak: W(2, -0.4, 6.6), ad: "Yazı kuşağı ve çatı", yazi: "Saçağın altında gövdeyi saran bir yazı kuşağı var. Kaynaklar burada Âyetü'l-kürsî'nin yazılı olduğunu söyler. Fotoğraflardan okunamadığı için modelde yerine dal bezemesi kondu." },
    { yol: [W(10.8, 8, 1.5), W(1.6, 8.6, 1.45)], bak: W(0, 4.6, 3.6), ad: "Kapının önünde", yazi: "İçeride taçkapıya benzeyen küçük bir mihrap vardır. Serbestçe kullanılabilen iç fotoğraf bulamadığımız için ziyaret kapıda biter. Burada sessizce Fâtiha okunur." }
  ];
  o.insan = () => [[...P(3.4, 8.6), S.h(...P(3.4, 8.6)), P(0, 4), "dua", "hanim"], [...P(-4.6, 9.4), S.h(...P(-4.6, 9.4)), P(0, 4), "bagli", cep ? "ceketli" : "amca"]];
  o.yap = () => { kaide(); govde(); tackapi(); sutunceler(); sacak(); cati(); merdiven(); cevre(); };
  const T = takim(S, "ma", { r, L: R.tas, dz: R.derz }), { Y, sec, kemer, pano, yanlar, kutu } = T, YZ = (k) => duzM(C, AZ0 + (k * PI) / 4, A.AP, g), KZ = (k) => duzM(C, AZ0 + (k * PI) / 2, A.KB, g);
  // Çokgeni dolanan silme: kesit [[h, d, ton]..]; f: yarı en
  const halka = (ad, N, MF, f, L, c) => { for (let k = 0; k < N; k++) { const M = MF(k); for (let i = 1; i < L.length; i++) { const [h0, d0] = L[i - 1], [h1, d1, z = 1] = L[i], p = f(d0), q = f(d1), v = i * 0.05; Y(ad).dort(M(-p, h0, d0), M(p, h0, d0), M(q, h1, d1), M(-q, h1, d1), [-p / 4 + k, v, p / 4 + k, v, q / 4 + k, v + 0.05, -q / 4 + k, v + 0.05], kar(typeof c === "function" ? c(k) : c, z)); } } };
  const yarK = (L, d, q, z0, z1, m = 6) => Array.from({ length: m + 1 }, (_, i) => { const f = -PI / 2 + (PI * i) / m; return [L + q * Math.sin(f), d + q * Math.cos(f), z0 + ((z1 - z0) * i) / m]; });

  /* ================= Kaide ================= */
  function kaide() {
    const leke = (u, h, k) => (0.86 + 0.16 * Math.sin(u * 1.3 + k * 2) * Math.sin(h * 2.2 + k)) * (0.82 + 0.18 * yum(-2, -1.4, h));
    for (let k = 0; k < 4; k++) { const M = KZ(k), dl = k === 1 ? [{ u0: -0.45, u1: 0.45, alt: -1.9, ust: (u) => -0.95 + 0.14 * Math.sqrt(Math.max(0, 1 - (u / 0.45) ** 2)) }] : k === 3 ? [{ u0: -0.07, u1: 0.07, alt: -1.2, ust: () => -0.7 }] : k === 2 ? [{ u0: -0.2, u1: 0.22, alt: -0.9, ust: () => -0.87 }] : [];
      tasDuvar(Y("Kaide"), M, [-2.5, -1.62, -1.2, -0.79, -0.39], () => [-A.KB, A.KB], { r, en: [0.5, 1.15], g: 0.006, dd: 0.014, delik: dl, derz: kar(R.derz, 0.6), kal: () => (r() - 0.6) * 0.03, renk: (j, z, u, h) => kar(sec(R.kaide, z), (0.92 + z() * 0.14) * leke(u, h, k) * (h < -1.2 ? 0.88 : 1)) });
      if (k === 1) { yanlar("maKaide", M, [[-0.45, -1.95], [-0.45, -0.95], ...kemerN(0.45, 0.14, -0.95, 12), [0.45, -0.95], [0.45, -1.95]], 0, -0.4, kar(R.kaide[3], 0.7)); kutu("maDemir", M, 0, -2.1, 0.92, 1.3, -0.4, -0.36, renk("#3b3531")); for (const u of [-0.3, 0, 0.3]) kutu("maDemir", M, u, -2.1, 0.04, 1.28, -0.36, -0.34, renk("#4a423c")); for (const h of [-1.7, -1.25]) kutu("maDemir", M, 0, h, 0.9, 0.04, -0.36, -0.335, renk("#4a423c")); }
      if (k === 3) { yanlar("maKaide", M, [[-0.07, -1.2], [-0.07, -0.7], [0.07, -0.7], [0.07, -1.2], [-0.07, -1.2]], 0, -0.4, kar(R.kaide[3], 0.55)); kutu("maKara", M, 0, -1.25, 0.2, 0.6, -0.42, -0.4); } if (k === 2) { kutu("maKara", M, 0, -0.93, 0.5, 0.1, -0.12, -0.08); kutu("maDuz", M, -0.06, -0.86, 0.26, 0.24, -0.02, 0.012, renk("#a59b92")); } }
    // üst silme: yarım yuvarlak ve düz bantlar
    halka("Kaide", 4, KZ, (d) => A.KB + d, [[-0.39, 0], [-0.37, 0.05, 0.8], [-0.33, 0.055, 1], [-0.325, 0.025, 0.6], [-0.3, 0.025, 0.9], ...yarK(-0.215, 0.03, 0.08, 0.6, 1.1), [-0.12, 0.03, 0.8], [-0.115, 0.12, 0.6], [-0.02, 0.13, 1.08], [0, 0.115, 1.12]], (k) => kar(R.kaide[k], 1.02));
    for (let k = 0; k < 4; k++) { const M = KZ(k); let u = -A.KB; while (u < A.KB) { u += 0.7 + r() * 0.8; if (u < A.KB - 0.2) for (const [h, d, b] of [[-0.115, 0.131, 0.11], [-0.245, 0.1085, 0.06]]) kutu("maKara", M, u, h, 0.005, b, 0, d); } }
    Y("Duz").duz(KN(A.KB + 0.116), null, g - 0.004, R.kaide[4]); const m = 0.62; for (let i = -8; i < 8; i++) for (let j = -8; j < 8; j++) { const a = (i + 0.5) * m, b = (j + 0.5) * m; if (Math.abs(a) < 3.1 && Math.abs(b) < 3.1) continue; S.kutu("maKaide", P(a, b), [t[0], t[1]], g - 0.05, m - 0.012, m - 0.012, 0.053 + r() * 0.005, kar(sec(R.kaide), 0.95 + r() * 0.2), 0.8); }
  }
  /* ================= Gövde ================= */
  function govde() {
    const ton = (k, u, h) => (1 - 0.16 * Math.exp(-h / 0.4)) * (1 - 0.1 * yum(5.6, 7.2, h)) * (0.97 + 0.04 * Math.sin(u * 1.9 + k * 2.3) * Math.sin(h * 1.1 + k)) * (1 - 0.12 * Math.max(0, Math.sin(u * 5 + k)) * yum(3, 6, h)), H = [0, 0.43, ...sirala(0.43, 7.05, 0.44).slice(1)];
    const dv = (k, M, d, h0, h1, W1, delik) => tasDuvar(Y("Tas"), (u, h, z = 0) => M(u, h, z + d), H.filter((h) => h >= h0 - 0.01 && h <= h1 + 0.45), () => [-W1, W1], { r, en: [0.5, 1.05], g: 0.006, dd: 0.012, derz: kar(R.derz, 0.8), delik, kal: () => (r() - 0.35) * 0.026 * (r() < 0.12 ? 1.8 : 1), renk: (j, z, u, h) => { const y = k === 3 && h > 0.45 && h < 2.35 + 0.25 * Math.sin(u * 5) && u < 1.25; return kar(y ? sec(R.yama, z) : sec(R.tas, z), (0.965 + z() * 0.06) * ton(k, u, h)); } });
    for (let k = 0; k < 8; k++) {
      const M = YZ(k); if (k === 0) { dv(k, M, 0, 0, 7.05, s2, [{ u0: -1.93, u1: 1.93, alt: -1, ust: () => 7.04 }]); }
      else {
        const dis = { u0: -1.72, u1: 1.72, alt: 0.43, ust: kf(1.72, 1.75, 4.6) }, ic = { u0: -1.5, u1: 1.5, alt: 0.62, ust: kf(1.5, 1.53, 4.6) }; dv(k, M, 0, 0, 7.05, s2, [dis]); dv(k, M, D1, 0.43, 6.4, 1.74, [ic]);
        const pn = PENC.includes(k), pd = [{ u0: -0.36, u1: 0.3, alt: 4.74, ust: () => 5.74 }]; dv(k, M, D2, 0.43, 6.2, 1.52, pn ? pd : []); const DY = (w, b, H2) => [[-w, b], [-w, 4.6], ...kemerN(w, H2, 4.6, 40), [w, 4.6], [w, b], [-w, b]]; yanlar("maTas", M, DY(1.72, 0.43, 1.75), 0.002, D1 - 0.01, kar(R.tas[3], 0.62)); yanlar("maTas", M, DY(1.5, 0.62, 1.53), D1 + 0.002, D2 - 0.01, kar(R.tas[3], 0.62));
        const mk = (u, h, z = 0) => M(u, h, z + D1); kemer(mk, 0, 1.5, 1.53, 4.6, 0.215, { d: 0.004, K: R.tas.map((c) => kar(c, 0.93)), ad: "Tas", a: 0.62 }); if (pn) pencere(M);
      }
      // saçağın altındaki kuşak
      kusakYol(Y("Kusak"), M, [[-s2, 7.05], [s2, 7.05]], 0.45, 0.006, 0, 1, (u) => kar(sec(R.tas), 0.98), { s0: k * 0.7 }); if (!cep || k < 2 || k === 7) for (let i = 0, m = 10; i < m; i++) { const e = i % 2 ? 1 : -1; tasDal(S, "maDuz", M, -s2 + 0.12 + ((i + 0.1) * 2 * s2) / m, 7.275 - e * 0.13, 1.2 - e * 0.5, 0.44, e, 0.05, kar(sec(R.tas), 1.02), { e: 0.018, tur: 1.1, yap: 3 }); } let u = -s2; while (u < s2) { u += 0.8 + r() * 0.5; if (u < s2 - 0.3) kutu("maKara", M, u, 7.05, 0.009, 0.45, 0, 0.0085); }
    }
  }
  // Dar sivri yarık; çevresinde oyulmuş, köşesi dişli dikdörtgen alan
  function pencere(M) {
    const F = (u, h, z = 0) => M(u, h, z + D2 - 0.05), w = 0.1, h0 = 4.95, y = 5.3, L = [[-w, h0], [-w, y], ...kemerN(w, 0.13, y, 12), [w, y], [w, h0]]; tasDuvar(Y("Tas"), F, [4.72, 5.12, 5.5, 5.76], () => [-0.38, 0.32], { r, en: [0.3, 0.5], g: 0.004, dd: 0.012, derz: R.derz, delik: [{ u0: -w, u1: w, alt: h0, ust: kf(w, 0.13, y) }], renk: (j, z) => kar(sec(R.tas, z), 0.95 + z() * 0.12) });
    yanlar("maTas", M, [[-0.36, 4.74], [-0.36, 5.74], [0.3, 5.74], [0.3, 4.74], [-0.36, 4.74]], D2, D2 - 0.06, kar(R.tas[3], 0.55)); yanlar("maTas", F, [...L, L[0]], 0, -0.5, kar(R.tas[3], 0.5)); pano("maCam", F, L, -0.34);
  }
  /* ================= Köşe sütunceleri ================= */
  function sutunceler() {
    const N = cep ? 16 : 26; for (let k = 0; k < 8; k++) { const q = AZ0 + PI / 8 + (k * PI) / 4, e = A.AP / Math.cos(PI / 8) - 0.035, c = [C[0] + Math.sin(q) * e, C[1] + Math.cos(q) * e], Z = (f, w, h) => [c[0] + Math.sin(q + f) * w, c[1] + Math.cos(q + f) * w, g + h], R0 = 0.108, F = (i) => -2.2 + (4.4 * i) / N;
      const boy = 6.12 - 0.17, m = 12; ag(Y("Serit"), (i, j) => Z(F(i), R0, 0.17 + (boy * j) / m), N, m, (i, j) => kar(R.oyma, 0.92 + 0.08 * Math.sin(j * 1.7 + k)), (i, j) => [(SR.gecme + 0.012 + 0.976 * (i / N)) / KS, k * 0.31 + (j / m) * (boy / (4 * 0.36))]);
      // geçme kabartması: iki kolun birbirini aştığı örgü
      if (!cep || k === 0 || k === 7) for (const e of [0, 1, 2, 3]) { const L = [], q2 = cep ? 34 : 68, tm = 0.34; for (let i = 0; i <= q2; i++) { const z = (boy * i) / q2, f0 = ((z / tm) * PI * 2 + (e >> 1) * PI) * (e % 2 ? -1 : 1), f = Math.asin(Math.sin(f0)) * 1.12; L.push(Z(f, R0 + 0.006 + 0.007 * Math.cos(f0 * 2 + (e % 2) * PI), 0.17 + z)); } for (let i = 0; i < q2; i++) cubuk(S, "maDuz", L[i], L[i + 1], 0.0125, kar(R.oyma, 1.04), cep ? 3 : 4); }
      const tr = (L, c2, dl = 0) => ag(Y("Duz"), (i, j) => { const f = F(i); return Z(f, L[j][0] * (1 + dl * (L[j][2] || 0) * Math.abs(Math.cos(f * 5))), L[j][1]); }, N * (dl ? 2 : 1) > N ? N : N, L.length - 1, c2); tr([[0.15, 0], [0.15, 0.05], [0.125, 0.06], [0.14, 0.09], [0.125, 0.125], [0.115, 0.13], [0.118, 0.17], [0.108, 0.175]], R.tas[3]); tr([[0.108, 6.1], [0.128, 6.12], [0.128, 6.16], [0.112, 6.17], [0.112, 6.23]], R.tas[4]);
      // yaprak dilimli başlık
      const n2 = cep ? 40 : 88, BL = [[0.112, 6.22, 0], [0.122, 6.27, 0.12], [0.145, 6.34, 0.2], [0.172, 6.41, 0.24], [0.178, 6.46, 0.22], [0.16, 6.495, 0.16], [0.06, 6.5, 0]]; ag(Y("Duz"), (i, j) => { const f = -2.4 + (4.8 * i) / n2, d = Math.abs(Math.sin(f * 5)); return Z(f, BL[j][0] * (1 + BL[j][2] * (d ** 0.6 - 0.5)), BL[j][1] + (j > 3 && j < 6 ? 0.012 * d : 0)); }, n2, BL.length - 1, (i, j) => { const f = -2.4 + (4.8 * i) / n2; return kar(R.baslik, 0.55 + 0.75 * Math.abs(Math.sin(f * 5)) ** 0.7); }); }
  }
  /* ================= Taçkapı ================= */
  function tackapi() {
    const M = YZ(0), D0 = -0.1, F = (u, h, z = 0) => M(u, h, z + D0), oy = (u, h) => kar(R.oyma, 0.9 + 0.07 * Math.sin(h * 2.7 + u * 4)), b0 = 0.16, KZIL = (c, k) => [c[0] * k, c[1] * k * 0.9, c[2] * k * 0.84], yol = (x, y) => [[x, b0], [x, y], [-x, y], [-x, b0]], bz = kar(R.oyma, 0.9);
    pano("maDuz", M, [[-1.94, 0], [-1.13, 0], [-1.13, 6.21], [1.13, 6.21], [1.13, 0], [1.94, 0], [1.94, 7.05], [-1.94, 7.05]], -0.012, R.tas[1]); kutu("maTas", M, 1.42, 0, 1.02, 0.15, -0.02, 0.03, R.tas[3]); kutu("maTas", M, -1.42, 0, 1.02, 0.15, -0.02, 0.03, R.tas[3]);
    kusakYol(Y("Serit"), M, yol(1.9, 7.02), 0.19, 0.008, SR.yarim, KS, oy); kusakYol(Y("Yildiz"), M, yol(1.68, 6.8), 0.53, 0.01, 0, 1, oy); const eg = (x, y) => { const q = Math.max((Math.abs(x) - 0.92) / 0.2, (y - 6.0) / 0.2); return D0 + 0.1 * Math.min(1, Math.max(0, q)) ** 1.4; }; kusakYol(Y("Serit"), M, yol(1.12, 6.2), 0.2, eg, SR.gecme, KS, (u, h) => kar(oy(u, h), 0.92));
    for (const [x, y, e] of [[1.71, 6.83, 0.032], [1.15, 6.27, 0.032]]) profil(Y("Duz"), M, yol(x, y), [[0, 0.004, 0.6], [0.002, 0.026, 0.95], [e * 0.5, 0.034, 1.05], [e - 0.002, 0.026, 0.95], [e, 0.004, 0.55]], bz); for (const h of [1.15, 2.3, 3.35, 4.5, 5.6, 6.4]) for (const e of [-1, 1]) kutu("maKara", M, e * 1.4 + (r() - 0.5) * 0.02, h + r() * 0.2, 1.0, 0.007, 0, 0.0125); for (const u of [-0.75, 0.1, 0.9]) kutu("maKara", M, u, 6.22, 0.008, 0.8, 0, 0.0125);
    // iç alan: kesme taş, niş boşluğu, kitabe yeri
    tasDuvar(Y("Tas"), F, [0, 0.4, 0.8, 1.2, 1.62, 2.05, 2.5, 2.95, 3.4, 3.83, 4.27, 4.68, 5.06, 5.78, 6.02], () => [-0.94, 0.94], { r, en: [0.3, 0.6], g: 0.0035, dd: 0.011, derz: R.derz, delik: [{ u0: -0.8, u1: 0.8, alt: -1, ust: nis }, { u0: -0.86, u1: 0.86, alt: 5.08, ust: () => 5.68 }], renk: (j, z) => KZIL(sec(R.tas, z), 0.8 + z() * 0.1) });
    { const K = [[-0.86, 5.08], [0.86, 5.08], [0.86, 5.5], [0.835, 5.6], [0.76, 5.68], [-0.86, 5.68]]; pano("maKitabe", F, K, -0.012, R.mermer, (u, h) => [(u + 0.86) / 1.72, (h - 5.08) / 0.6]); pano("maDuz", F, [[-0.88, 5.06], [0.88, 5.06], [0.88, 5.7], [-0.88, 5.7]], -0.02, kar(R.tas[3], 0.6)); profil(Y("Duz"), F, [[0.862, 5.06], [0.862, 5.69], [-0.862, 5.69], [-0.862, 5.06]], [[0.004, -0.01, 0.5], [0, 0.03, 0.9], [-0.03, 0.045, 1.05], [-0.06, 0.03, 0.95], [-0.066, 0, 0.6]], bz); }
    // palmetli sivri kemer kuşağı ve rozetler
    const KY = [[0.915, 2.95], [0.915, 3.9], ...kemerN(0.915, 1.13, 3.92, 40).reverse(), [-0.915, 3.9], [-0.915, 2.95]]; kusakYol(Y("Serit"), F, KY, 0.105, 0.014, SR.rumi, KS, bz); yanlar("maDuz", F, KY, 0.014, -0.01, kar(R.tas[3], 0.6)); for (const e of [-1, 1]) { const x = e * 0.71, h = 3.95, q = 0.15; ag(Y("Pano"), (i, j) => { const f = (i / 28) * 2 * PI, w = (q * j) / 5; return F(x + w * Math.cos(f), h + w * Math.sin(f), 0.004 + 0.026 * Math.sqrt(1 - (j / 5) ** 4)); }, 28, 5, bz, (i, j) => { const f = (i / 28) * 2 * PI, w = (0.245 * j) / 5; return [0.25 + w * Math.cos(f), 0.5 + 2 * w * Math.sin(f)]; }); }
    // niş: yan duvarlar, arka duvar, basık kemerli kapı
    const ND = -0.66, KW = 0.58, ks = (u) => 1.62 + 0.34 * Math.sqrt(Math.max(0, 1 - (Math.abs(u) / KW) ** 2.6)), IY = [[-0.8, 0], [-0.8, 2.76]]; for (const e of [-1, 1]) { const Z = (u, h, d = 0) => F(e * (0.8 + d), h, -u); tasDuvar(Y("Tas"), Z, [0, 0.46, 0.92, 1.38, 1.84, 2.3, 2.77], () => [0, -ND], { r, en: [0.3, 0.66], g: 0.0035, dd: 0.01, derz: R.derz, renk: (j, z) => kar(sec(R.tas, z), 0.7 + z() * 0.12) }); }
    void IY; tasDuvar(Y("Tas"), (u, h, d = 0) => F(u, h, d + ND), [0, 0.42, 0.84, 1.26, 1.64, 2.04, 2.4, 2.77], () => [-0.8, 0.8], { r, en: [0.3, 0.7], g: 0.0035, dd: 0.01, derz: R.derz, delik: [{ u0: -KW, u1: KW, alt: -1, ust: ks }], renk: (j, z) => kar(sec(R.tas, z), 0.74 + z() * 0.12) });
    const KP = [[-KW, 0], ...Array.from({ length: 25 }, (_, i) => { const u = -KW + (2 * KW * i) / 24; return [u, ks(u)]; }), [KW, 0]]; yanlar("maTas", F, KP, ND, ND - 0.22, kar(R.tas[3], 0.55)); pano("maAhsap", F, KP, ND - 0.18, R.ahsap); for (const e of [-1, 1]) for (const [h, b] of [[0.14, 0.5], [0.74, 0.86]]) for (const [q, z, k] of [[0, 0.02, 0.8], [0.05, 0.012, 1.2]]) kutu("maAhsap", F, e * 0.29, h + q, 0.42 - 2 * q, b - 2 * q, ND - 0.18, ND - 0.18 + z + q * 0.3, kar(R.ahsap, k)); kutu("maAhsap", F, 0, 0, 0.05, 1.95, ND - 0.18, ND - 0.14, kar(R.ahsap, 0.7)); kutu("maDemir", F, 0.09, 0.98, 0.03, 0.12, ND - 0.18, ND - 0.13, renk("#8b7a58"));
    Y("Tas").dort(F(-0.8, 0.012, 0.12), F(0.8, 0.012, 0.12), F(0.8, 0.012, ND - 0.2), F(-0.8, 0.012, ND - 0.2), [0, 0, 0.4, 0, 0.4, 0.2, 0, 0.2], R.kaide[4]);
    // jamb köşelerinde küçük oymalı sütunceler
    for (const e of [-1, 1]) { const x = e * 0.79; ag(Y("Serit"), (i, j) => { const f = (i / 16) * 2 * PI; return F(x + 0.062 * Math.cos(f), 0.14 + (2.26 * j) / 6, -0.04 + 0.062 * Math.sin(f)); }, 16, 6, bz, (i, j) => [(SR.gecme + 0.012 + 0.976 * (i / 16)) / KS, (j / 6) * 2.3]); const L = [[0.075, 0], [0.075, 0.1], [0.062, 0.14]], U = [[0.062, 2.4], [0.075, 2.42], [0.066, 2.45], [0.07, 2.5], [0.092, 2.62], [0.096, 2.7], [0.075, 2.72], [0.085, 2.73], [0.085, 2.76]]; for (const q of [L, U]) ag(Y("Duz"), (i, j) => { const f = (i / 20) * 2 * PI, w = q[j][0] * (q === U && j > 2 && j < 5 ? 1 + 0.2 * (Math.abs(Math.sin(f * 4)) ** 0.7 - 0.6) : 1); return F(x + w * Math.cos(f), q[j][1], -0.04 + w * Math.sin(f)); }, 20, q.length - 1, (i) => kar(R.tas[2], q === U && i % 5 === 0 ? 0.62 : 0.92)); }
    // mukarnas: yedi sıra; ilk sırada dört kemerli palmet pano
    const DP = [-0.62, -0.55, -0.47, -0.385, -0.3, -0.215, -0.14, -0.05], SY = [4, 5, 4, 5, 4, 3, 1], pl = (d, w) => (u) => d * Math.sqrt(Math.max(0.02, 1 - 0.94 * Math.min(1, (u / w) ** 2))) - 0.01, m0 = KZIL(R.tas[1], 0.8); Y("Tas").dort(F(-0.8, 2.752, 0), F(0.8, 2.752, 0), F(0.8, 2.752, ND), F(-0.8, 2.752, ND), [0, 0, 0.4, 0, 0.4, 0.17, 0, 0.17], kar(m0, 0.42));
    for (let i = 0; i < 7; i++) { const [h0, w] = MK[i], h1 = MK[i + 1][0], c = SY[i], e = i === 6 ? 0.36 : 0; for (let k = 0; k < c; k++) { const a = -w + (2 * w * k) / c, b = -w + (2 * w * (k + 1)) / c, um = (a + b) / 2; goz(ag, Y("Duz"), F, a, b, h0, i === 6 ? 4.8 : h1 + 0.01, pl(DP[i], w), pl(DP[i + 1], w), kar(m0, 0.84 + ((k * 3 + i) % 4) * 0.045), { n: cep ? 8 : 14, m: cep ? 6 : 11, ek: 0.05, w: 0.92, dilim: i % 2 ? 3 : 0 }); void e;
        if (i === 0) { const q = pl(DP[0], w), z = (b - a) * 0.4, N = 6; for (let s = 0; s < N; s++) { const u0 = um - z + (2 * z * s) / N, u1 = um - z + (2 * z * (s + 1)) / N; Y("Pano").dort(F(u0, h0 + 0.01, q(u0) - 0.02), F(u1, h0 + 0.01, q(u1) - 0.02), F(u1, h0 + 0.29, q(u1) + 0.02), F(u0, h0 + 0.29, q(u0) + 0.02), [0.51 + (0.48 * s) / N, 0.02, 0.51 + (0.48 * (s + 1)) / N, 0.02, 0.51 + (0.48 * (s + 1)) / N, 0.98, 0.51 + (0.48 * s) / N, 0.98], kar(bz, 0.72)); } } }
      // sıralar arasında sarkan sivri uçlar
      if (i > 0 && i < 6) for (let k = 1; k < c; k++) { const u = -w + (2 * w * k) / c, z = pl(DP[i], w)(u) + 0.01, s = 0.045; for (const [x0, x1, t2] of [[-s, 0, 0.8], [0, s, 1.02]]) Y("Duz").dort(F(u, h0 - 0.075, z), F(u, h0 - 0.075, z), F(u + x1, h0 + 0.1, z + (x1 ? 0 : 0.045)), F(u + x0, h0 + 0.1, z + (x0 ? 0 : 0.045)), [0, 0, 0, 0, 0.03, 0.04, 0, 0.04], kar(m0, t2)); } }
    const NY = [[-0.8, 0]]; for (let i = 0; i <= 200; i++) { const u = -0.8 + (1.6 * i) / 200; NY.push([u, nis(u)]); } NY.push([0.8, 0]); yanlar("maTas", F, NY.slice(1, -1), 0.002, -0.07, kar(R.tas[3], 0.7));
  }
  /* ================= Saçak ve çatı ================= */
  function sacak() { halka("Duz", 8, YZ, (d) => (A.AP + d) * T8, [[7.5, 0], [7.515, 0.02, 0.6], ...yarK(7.585, 0.035, 0.07, 0.65, 1.1), [7.66, 0.045, 0.6], [7.7, 0.05, 0.75], [7.74, 0.12, 0.6], [7.75, 0.2, 0.65], [7.86, 0.215, 1.05], [A.KOR, 0.2, 1.1], [A.KOR, 0, 0.9]], (k) => kar(R.tas[(k * 3) % 8], 0.74)); for (let k = 0; k < 8; k++) { const M = YZ(k); let u = -s2; while (u < s2) { u += 0.75 + r() * 0.6; if (u < s2 - 0.15) { kutu("maKara", M, u, 7.52, 0.008, 0.13, 0, 0.107); kutu("maKara", M, u + 0.2, 7.76, 0.008, 0.1, 0, 0.214); } } } }
  function cati() { const R0 = A.AP + 0.19, H = A.TEP - A.KOR, L = Math.hypot(R0, H), nn = [H / L, R0 / L]; for (let k = 0; k < 8; k++) { const M0 = duzM(C, AZ0 + (k * PI) / 4, 0, g), M = (u, s, d = 0) => M0(u, A.KOR + (s / L) * H + d * nn[1], R0 * (1 - s / L) + d * nn[0]); tasDuvar(Y("Tas"), M, sirala(0, L - 0.12, 0.3), (s) => [-R0 * (1 - s / L) * T8, R0 * (1 - s / L) * T8], { r, en: [0.45, 0.95], g: 0.004, dd: 0.012, derz: kar(R.derz, 0.7), kal: (j) => 0.004 + r() * 0.006, renk: (j, z, u) => kar(sec(R.cati, z), 0.8 + z() * 0.16) }); const W1 = R0 * T8; for (const e of [-1, 1]) cubuk(S, "maDuz", M(e * W1, 0, 0), M(e * W1 * 0.02, L * 0.98, 0), 0.02, R.cati[0], 5); } S.torna("maDuz", C, [[0.13, g + A.TEP - 0.14], [0.09, g + A.TEP - 0.05], [0.004, g + A.TEP + 0.03]], 8, R.cati[2]); }

  /* ================= Demir merdiven ================= */
  function merdiven() {
    const { b0, b1, a0, a1, n: N, e } = MR, c = R.yesil, q = (p, s, w = 0.02) => cubuk(S, "maDemir", [...P(p[0], p[1]), g + p[2]], [...P(s[0], s[1]), g + s[2]], w, c, 6), kt = (a, b, h, L, W2, H, k = 1) => S.kutu("maDemir", P(a, b), [t[0], t[1]], g + h, L, W2, H, kar(renk("#6f7672"), k), 0.8), bm = (b0 + b1) / 2, Wd = b1 - b0, dh = A.KH / (N + 1);
    kt((a0 + a1) / 2, bm - 0.04, -0.03, a1 - a0, Wd + 0.12, 0.035); for (let i = 1; i <= N; i++) kt(a0 - (i - 0.5) * e, bm, -i * dh - 0.03, e + 0.02, Wd - 0.06, 0.035, 0.9 + (i % 2) * 0.1);
    for (const b of [b0, b1]) { cubuk(S, "maDemir", [...P(a0, b), g - 0.05], [...P(a0 - N * e - 0.1, b), g - A.KH - 0.02], 0.045, c, 4); q([a0, b, -0.04], [a1, b, -0.04], 0.035); } for (const a of [a0, a1]) for (const b of [b0 + 0.03, b1]) q([a, b, -0.03], [a, b, -A.KH - 0.1], 0.03);
    // korkuluk: ön ve sağ kenar, merdiven boyunca dış yan
    const kr = (p, s, m) => { for (const z of [0.95, 0.62, 0.3]) q([p[0], p[1], p[2] + z], [s[0], s[1], s[2] + z], z > 0.9 ? 0.024 : 0.014); for (let i = 0; i <= m; i++) { const k = i / m, v = p.map((x, j) => x + (s[j] - x) * k); q(v, [v[0], v[1], v[2] + 0.95], 0.02); } }; kr([a0, b1, 0], [a1, b1, 0], 2); kr([a1, b1, 0], [a1, b0 + 0.05, 0], 1); kr([a0, b1, 0], [a0 - N * e, b1, -A.KH + 0.1], 3); kr([a0, b0, 0], [a0 - N * e, b0, -A.KH + 0.1], 3);
  }
  /* ================= Kaide dibi: kuru ot, taşlar ================= */
  // Ladin: kat kat sarkan ince dallar
  function ladin(x, y, H, c0) {
    const z = S.h(x, y), K = cep ? 13 : 24, N = cep ? 8 : 15, Yk = S.b("maOt"); cubuk(S, "maAhsap", [x, y, z - 0.2], [x, y, z + H * 0.96], H * 0.014, renk("#5a4c40"), 6);
    for (let k = 0; k < K; k++) { const q = k / K, R1 = H * 0.24 * (1 - q) ** 0.85 + 0.06, h = z + H * (0.07 + 0.9 * q); for (let i = 0; i < N; i++) { const f = (i / N) * 2 * PI + k * 1.7 + r() * 0.3, L = R1 * (0.75 + r() * 0.4), cs = Math.cos(f), sn = Math.sin(f), g0 = 0.05 + L * 0.2, c = kar(c0, (0.55 + 0.35 * q) * (0.8 + r() * 0.4)), p = (e, w, d) => [x + cs * L * e - sn * w, y + sn * L * e + cs * w, h + d]; Yk.dort(p(0.05, -g0 * 0.3, 0.04), p(0.05, g0 * 0.3, 0.04), p(0.62, g0, -L * 0.16), p(0.62, -g0, -L * 0.16), [0, 0, 1, 0, 1, 1, 0, 1], kar(c, 0.7)); Yk.dort(p(0.62, -g0, -L * 0.16), p(0.62, g0, -L * 0.16), p(1.04, 0.02, -L * 0.22), p(1.04, -0.02, -L * 0.22), [0, 0, 1, 0, 1, 1, 0, 1], c); Yk.dort(p(0.3, 0, 0.03), p(0.55, 0, -L * 0.36), p(0.95, 0, -L * 0.38), p(1, 0, -L * 0.18), [0, 0, 1, 0, 1, 1, 0, 1], kar(c, 0.85)); } }
  }
  function cevre() {
    // ot bürümüş kilit taşı döşeme: seyrekleşen, çoğu yerde çimin altında kalan taşlar
    { const Yb = Y("Kaide"), PK = ["#a0958c", "#a99c92", "#958a80", "#aea59b"].map((c) => renk(c)), e0 = A.KB, bx = cep ? 0.3 : 0.24, by = bx / 2; for (const [a0, a1, b0, b1] of [[-e0 - 0.7, e0 + 4.2, -e0 - 5.4, -e0 - 1], [e0 + 1, e0 + 4.2, -e0 - 1, 12]]) for (let b = b0, j = 0; b < b1; b += by, j++) for (let a = a0 + (j % 2) * by; a < a1; a += bx) { const w = Math.sin(a * 0.9 + 1.7 * Math.sin(b * 0.7)) * Math.sin(b * 1.3 + a * 0.4), kn = Math.min(a - a0, a1 - a, b - b0, b1 - b); if (r() < 0.3 + 0.38 * w + 0.35 * yum(0.5, 0, kn)) continue; const q = (0.88 - 0.2 * Math.max(0, w)) / 2, [x, y] = P(a, b), z = S.h(x, y) + 0.022, u0 = r(), v0 = r(), N = (da, db) => [...P(a + da, b + db), z]; Yb.dort(N(-bx * q, by * q), N(bx * q, by * q), N(bx * q, -by * q), N(-bx * q, -by * q), [u0, v0, u0 + 0.06, v0, u0 + 0.06, v0 + 0.03, u0, v0 + 0.03], kar(sec(PK), 0.9 + r() * 0.2)); } }
    for (const [a, b, H, c] of [[15, -7, 7.2, "#5d7059"], [11, -15.5, 6.2, "#566b4c"], [19, -1.5, 5.4, "#64775f"], [-16.5, 6, 5.8, "#5f7462"], [-19.5, -1, 6.6, "#566b4c"]]) ladin(C[0] + a, C[1] + b, H, renk(c));
    const K = ["#a99a62", "#958a52", "#7e8447", "#b8aa78", "#6d7a3c"].map((c) => renk(c)), say = cep ? 90 : 300; for (let i = 0; i < say; i++) { const k = (r() * 4) | 0, u = (r() * 2 - 1) * (A.KB + 0.3), d = 0.06 + r() ** 1.6 * 0.6, M = KZ(k), p = M(u, 0, d); ot(Y("Ot"), [p[0], p[1], S.h(p[0], p[1])], 0.09 + r() * 0.13, r, K, 4); }
    for (const [k, u, b] of [[3, 0.6, 0.1], [3, 1.1, 0.08], [3, 1.75, 0.3], [2, -1.2, 0.12], [7, 1.0, 0.22], [1, -0.8, 0.2], [1, 1.4, 0.16]]) { const M = YZ(k), p = M(u, 0, 0.12); for (let i = 0; i < 3; i++) ot(Y("Ot"), [p[0] + (r() - 0.5) * 0.2, p[1] + (r() - 0.5) * 0.2, g], b, r, K, 5); }
    for (const [k, u, d, q] of [[2, 3.2, 1.0, 0.2], [2, 0.9, 0.62, 0.13], [2, 0.55, 0.75, 0.1], [2, -4.6, 0.7, 0.2], [2, -4.2, 0.2, 0.11]]) { const p = KZ(k)(u, 0, d), G = new THREE.IcosahedronGeometry(1, 1), V = G.attributes.position; for (let i = 0; i < V.count; i++) { const z = 0.86 + 0.2 * Math.sin(V.getX(i) * 3.1 + V.getY(i) * 4.3 + V.getZ(i) * 2.7 + u); V.setXYZ(i, V.getX(i) * z, V.getY(i) * z, V.getZ(i) * z); } G.computeVertexNormals(); Y("Kaide").geo(G, new THREE.Matrix4().compose(new THREE.Vector3(p[0], S.h(p[0], p[1]) + q * 0.5, -p[1]), new THREE.Quaternion().setFromEuler(new THREE.Euler(r(), r() * 6, r() * 0.5)), new THREE.Vector3(q, q * 1.1, q * 0.8)), renk("#aaa39a"), 0.3); }
  }
  return cevre30(S, o, "melike-adile-hatun");
}
