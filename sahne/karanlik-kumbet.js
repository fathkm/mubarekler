// KARANLIK KÜMBET, EMİR SADREDDİN TÜRK BEY (Erzurum, 708/1308): köşeleri pahlı kare kaide, çifte sütunceli on ikigen gövde, saçak altında kırmızı taş geçme kuşak, taş külah.
// Dayanak: Dosseman'ın Commons'taki beş fotoğrafı (CC BY-SA 4.0). Oranlar iki fotoğrafın kamerası geri çözülerek bulundu, ölçek kaidede dua eden kişinin boyundan. Yönler KÜRE Ansiklopedi ve İl Kültür Müdürlüğü'nden.
// Yüzler k: 0 kapı (kuzey), sonra saat yönünde otuzar derece; 3 doğu, 6 güney (kitabeli pencere), 9 batı (boyalı menfez).
import * as THREE from "three";
import { renk, B } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { yum } from "./bursa-ortak.js";
import { tasDuvar, profil, duzM, silM, donelM, ag, ot } from "./uc-kumbetler-orgu.js";
import { goz, kusakYol } from "./hudavend-hatun-oyma.js";
import { takim, kf as sivriF, sirala } from "./tahir-zuhre-orgu.js";
import { kkMalzeme, A, R, SR, KS } from "./karanlik-kumbet-doku.js";

const PI = Math.PI, kar = (c, k) => c.map((v) => v * k), s2 = A.AP * Math.tan(PI / 12), DR = PI / 6;
// Mukarnaslı nişler: MK alt kot ve yarı en; cer: çevredeki kademeli alçak alan (yarı en, üst kot)
const PEN = { w: 0.33, a: 0.02, der: -0.46, MK: [[1.24, 0.33], [1.45, 0.315], [1.66, 0.275], [1.86, 0.23], [2.04, 0.195], [2.2, 0.12], [2.44, 0]], cer: [[0.355, 0.33, 2.17], [0.47, 0, 1.88], [0.56, 0, 1.74]], sy: [3, 4, 3, 2, 3, 1] };
const KAP = { w: 0.58, a: A.ESK, der: -0.64, MK: [[1.54, 0.58], [1.79, 0.545], [2.02, 0.455], [2.21, 0.36], [2.39, 0.27], [2.55, 0.15], [2.82, 0]], cer: [[0.65, 0.52, 2.42], [0.76, 0, 2.1], [0.87, 0, 1.82]], sy: [4, 5, 4, 3, 3, 1] };
// Yarım daireye yakın, tepesi hafif sivri kemer
const kf = (W, H, y) => (u) => { const q = Math.min(1, Math.abs(u) / W); return y + H * (0.9 * Math.sqrt(Math.max(0, 1 - q ** 2.1)) + 0.1 * (1 - q)); }, kemerN = (W, H, y = 0, n = 24) => { const f = kf(W, H, y); return Array.from({ length: n + 1 }, (_, i) => { const u = -W * Math.cos((PI * i) / n); return [u, i === 0 || i === n ? y : f(u)]; }); };
const nisF = ({ MK }) => (u) => { const a = Math.min(MK[0][1] - 1e-4, Math.abs(u)); let i = 0; while (i < 5 && a < MK[i + 1][1]) i++; const [h0, w0] = MK[i], [h1, w1] = MK[i + 1], t = (a - w1) / (w0 - w1); return i === 5 ? h0 + (h1 - h0) * (1 - a / w0) ** 0.7 : h0 + (h1 - h0) * Math.sqrt(Math.max(0, 1 - t ** 2.4)); };

export function karanlikKumbet(S) {
  const kay = S.t?.kay || [0, 0], C = [-kay[0], -kay[1]], yk = S.ham(...C), g = yk - A.ZEM, r = rasgele(708), cep = !!S.cep, P = (a, b) => [C[0] + a, C[1] + b], W = (a, b, h) => [...P(a, b), g + h]; // a doğu, b kuzey
  const Q = (a0, a1, b0, b1) => [P(a0, b0), P(a1, b0), P(a1, b1), P(a0, b1)], ab = (x, y) => [x - C[0], y - C[1]], SH = { a0: -0.8, a1: 3.7, b0: A.KB - 0.1, b1: 4.95, m0: 2.5, n: 9, e: 0.27 }; // kuzeydeki sahanlık ve basamak
  const serbest = (x, y) => { const [a, b] = ab(x, y); return Math.max(Math.abs(a), Math.abs(b)) < A.KB + 0.4 || (a > SH.a0 - 0.3 && a < SH.a1 + 0.3 && b > 0 && b < SH.b1 + 0.3) || (a > SH.m0 - 0.3 && a < SH.a1 + 0.3 && b > 0 && b < SH.b1 + SH.n * SH.e) || (Math.abs(a + 3.85) < 0.6 && b > 3 && b < 13) ? false : undefined; };
  const o = {
    A, C, g, P, W, ab, serbest, T: P, merkez: C, yari: 8, on: [0, 1], tepe: A.TEP - A.ZEM, vakit: "ogle", duz: [12, 30], hedefKay: [0, 0], dolu: [Q(-A.KB, A.KB, -A.KB, A.KB)], engeller: [], sil: (b) => Math.hypot(b.m[0] - C[0], b.m[1] - C[1]) < 6,
    alan: [["kaldirimZ", Q(-5.4, 4.6, -5.6, 9)], ["asfalt", [P(-16.5, -26), P(5, -29), P(5, -15.5), P(-2.5, -5.8), P(-5.6, -5.6), P(-6.4, 6), P(-12.5, 5), P(-13.5, -8), P(-18, -13)]]],
    agac: [["cinar", ...P(-1.2, 13.5), 0.62], ["cinar", ...P(2.2, 10.8), 0.55]], bakis: { u: [Math.sin((221 * PI) / 180), Math.cos((221 * PI) / 180)], e: 0.02, d: 22 }, yuru: [...P(-10.5, -13), ...P(-6.4, -1.5)], icMalzeme: () => kkMalzeme(S.cep)
  };
  o.ziyaret = () => [
    { yol: [W(-16, -20, 1.6), W(-13, -16, 0.4)], bak: W(0, 0, 4.4), ad: "Karanlık Kümbet", yazi: "Kümbeti 1308'de İlhanlı emîri Sadreddin Türk Bey yaptırdı. Kare kaidenin köşeleri üçgen pahlarla kesilir, üstünde on iki kenarlı gövde yükselir. Adının neden “Karanlık” olduğu bilinmiyor." },
    { yol: [W(-8.6, -8.2, -0.8), W(-6.6, -7.2, -0.8)], bak: W(-2.4, -2.6, 2.9), ad: "Çifte sütunceler", yazi: "On iki köşenin her birinde yan yana iki ince sütunce durur. Başlıklarından kalkan kemerler yüzleri çerçeveler. Kemerlerin üstünde gövde yuvarlağa döner." },
    { yol: [W(-7.6, -9.4, -0.8), W(-6.6, -11.2, -0.8)], bak: W(-1.6, -3.2, 4.9), ad: "Kırmızı taş kuşak", yazi: "Saçağın altında kırmızı taştan bir kuşak dolanır. Üzerine iç içe geçen uzun altıgenler oyulmuştur. Onun üstünde düz taş bir sıra ve dışa taşan saçak silmesi vardır." },
    { yol: [W(-1.6, -9.8, -0.8), W(0, -8.6, -0.8)], bak: W(0, -3.5, 2.5), ad: "Kitabeli pencere", yazi: "Güney penceresinin üstündeki mermer kitabe üç satırdır ve 708 (1308) yılını verir. Satırları fotoğraftan okuyamadığımız için modelde yerine bezeme koyduk. Üstündeki halkanın içinde beş köşeli bir yıldız vardır." },
    { yol: [W(-2.8, -7.6, -0.8), W(-2.4, -6.9, -0.8)], bak: W(-0.95, -3.4, 1.7), ad: "Karışan isim", yazi: "Bu levhada “Sadreddin Konevi Türbesi” yazar. Eski Erzurum Salnâmesi'nde geçen bu bilgi, isim benzerliğinden doğmuş bir yanlıştır. Konevî'nin türbesi Konya'dadır." },
    { yol: [W(-7, -3.2, -0.6), W(-6.1, 0, -0.75)], bak: W(-3.6, 0, -1.1), ad: "Boyalı menfez", yazi: "Kaidenin batı yüzünde alt kata açılan küçük bir hava deliği var. Çevresi sonradan yeşile boyanmış, sağına Allah, soluna Muhammed adı yazılmıştır. Alt katta iki mezar bulunur." },
    { yol: [W(-6.4, 3.4, -0.8), W(-1.6, 9.2, -0.8), W(0.5, 7.9, -0.8)], bak: W(0, 3.5, 1.1), ad: "Kapının önünde", yazi: "Kapı kuzeydedir ve yerden yüksektedir. Üstünü yelpaze oymalı mukarnas kapatır. Üst kattaki sanduka kaybolmuştur. İç fotoğraf bulamadığımız için ziyaret kapıda biter. Burada sessizce Fâtiha okunur." }
  ];
  o.insan = () => [[...P(-4.15, -0.75), S.h(...P(-4.15, -0.75)), P(-3.6, -0.6), "dua", cep ? "ceketli" : "amca", 1], [...P(-7.4, 3.6), S.h(...P(-7.4, 3.6)), P(-3, 1), "bagli", "hanim"]];
  o.yap = () => { kaide(); silme(); govde(); sutunceler(); ust(); kulah(); sahanlik(); bahce(); };
  const T = takim(S, "kk", { r, L: R.tas, dz: R.derz }), { Y, sec, kemer, pano, yanlar, kutu } = T, YZ = (k) => duzM(C, k * DR, A.AP, g), SZ = (k) => silM(C, k * DR, A.RS, g), uvK = (x0, x1, y0, y1, [a, b, c, d] = [0, 0, 1, 1]) => (u, h) => [a + ((c - a) * (u - x0)) / (x1 - x0), b + ((d - b) * (h - y0)) / (y1 - y0)];
  const tasR = (z) => (z() < 0.13 ? sec(R.acik, z) : sec(R.tas, z)), ton = (k, u, h) => (1 + 2 * Math.max(0, Math.cos(k * DR)) ** 2) * (1 - 0.14 * Math.exp(-Math.max(0, h) / 0.4)) * (0.95 + 0.06 * Math.sin(u * 2.3 + k * 1.9) * Math.sin(h * 1.4 + k)) * (1 - 0.2 * yum(4.85, 5.2, h));

  /* ================= Kaide: kare plan, köşelerde üçgen pah ================= */
  function kaide() {
    const w1 = 1.3, hA = -2.42, H = [-3.9, -3, A.ZEM, ...sirala(A.ZEM + 0.08, A.SIL, 0.305)], KP = KAP.w, ge = (h) => (h < hA ? A.KB : A.KB + ((w1 - A.KB) * (h - hA)) / (A.SIL - hA)), rn = (k, z, u, h) => { const b = k === 3 && Math.abs(u) < 0.6 && h < -1.5; return b ? kar(renk("#b9b6aa"), 0.9 + z() * 0.15) : kar(sec(R.kaide, z), (0.84 + z() * 0.24) * (0.8 + 0.2 * yum(-2.5, -2, h)) * (0.93 + 0.08 * Math.sin(u * 1.7 + h * 2 + k))); };
    for (let k = 0; k < 4; k++) { const M = duzM(C, (k * PI) / 2, A.KB, g), dl = k ? [{ u0: -0.14, u1: 0.14, alt: -1.4, ust: () => -1.05 }] : [{ u0: -KAP.w, u1: KAP.w, alt: A.ESK, ust: () => 9 }]; tasDuvar(Y("Tas"), M, H, (h) => [-ge(h), ge(h)], { r, en: [0.45, 1.05], g: 0.005, dd: 0.015, delik: dl, derz: R.derz, kal: () => (r() - 0.5) * 0.012, renk: (j, z, u, h) => rn(k, z, u, h) });
      if (k) { yanlar("kkDuz", M, [[-0.14, -1.4], [-0.14, -1.05], [0.14, -1.05], [0.14, -1.4], [-0.14, -1.4]], 0.004, -0.55, k === 3 ? renk("#6d9a4a") : kar(R.kaide[1], 0.55)); kutu("kkKara", M, 0, -1.45, 0.34, 0.5, -0.6, -0.54); }
      if (k === 3) pano("kkBoya", M, [[-0.6, -1.6], [0.6, -1.6], [0.6, -0.632], [-0.6, -0.632]], 0.009, B, uvK(-0.6, 0.6, -1.6, -0.632), [[[-0.14, -1.4], [0.14, -1.4], [0.14, -1.05], [-0.14, -1.05]]]); }
    // pahlar
    const d0 = A.KB * Math.SQRT2, d1 = ((A.KB + w1) / 2) * Math.SQRT2, yw = ((A.KB - w1) / 2) * Math.SQRT2, HB = A.SIL - hA, E = d0 - d1, L = Math.hypot(HB, E), nr = HB / L, nh = E / L; for (let k = 0; k < 4; k++) { const az = PI / 4 + (k * PI) / 2, n = [Math.sin(az), Math.cos(az)], M = (u, h, d = 0) => { const q = d0 - (E * (h - hA)) / HB + d * nr; return [C[0] + n[0] * q - n[1] * u, C[1] + n[1] * q + n[0] * u, g + h + d * nh]; }; tasDuvar(Y("Tas"), M, sirala(hA, A.SIL, 0.3), (h) => { const e = (yw * (h - hA)) / HB; return [-e, e]; }, { r, en: [0.4, 0.8], g: 0.004, dd: 0.012, derz: kar(R.derz, 1.06), kal: () => (r() - 0.5) * 0.008, renk: (j, z) => kar(sec(R.kaide, z), 0.78 + z() * 0.18) }); }
    Y("Duz").duz(Array.from({ length: 12 }, (_, i) => { const q = PI / 12 + i * DR, e = 3.7 / Math.cos(PI / 12); return P(-e * Math.sin(q), e * Math.cos(q)); }).concat([P(KP, 3.7), P(KP, 2.6), P(-KP, 2.6), P(-KP, 3.7)]), null, g - 0.05, R.silme);
  }
  /* ================= Kaide ile gövde arasındaki kalın silme ================= */
  function silme() {
    const K = [[0, -0.02, 1], [-0.03, 0.17, 1.12], [-0.12, 0.2, 1.05], [-0.2, 0.195, 0.9], [-0.225, 0.14, 0.62], [-0.27, 0.155, 0.85], [-0.33, 0.165, 0.95], [-0.39, 0.13, 0.75], [-0.41, 0.1, 0.6], [-0.5, 0.075, 0.8], [A.SIL, 0.02, 0.7], [A.SIL - 0.02, -0.12, 0.5]], f = (d) => (A.AP + d) * Math.tan(PI / 12);
    for (let k = 0; k < 12; k++) { const M = YZ(k), par = k ? [[-1, 1]] : [[-1, -KAP.w], [KAP.w, 1]]; for (const [p, q] of par) { const e = (v, d) => (Math.abs(v) === 1 ? v * f(d) : v), m = par.length > 1 ? 1 : 3, ton = Array.from({ length: m }, () => 0.86 + r() * 0.24); for (let i = 1; i < K.length; i++) { const [h0, d0] = K[i - 1], [h1, d1, z] = K[i]; for (let j = 0; j < m; j++) { const mx = (t, d) => e(p, d) + (e(q, d) - e(p, d)) * t, a = j / m, b = (j + 1) / m, x0 = mx(a, d1), x1 = mx(b, d1); Y("Duz").dort(M(x0, h1, d1), M(x1, h1, d1), M(mx(b, d0), h0, d0), M(mx(a, d0), h0, d0), [x0 / 4 + k * 0.3, h1 / 4, x1 / 4 + k * 0.3, h1 / 4, x1 / 4 + k * 0.3, h0 / 4 + 0.02, x0 / 4 + k * 0.3, h0 / 4 + 0.02], kar(R.silme, z * ton[j])); } }
        if (!k) { const x = Math.abs(p) === 1 ? q : p; for (let i = 1; i < K.length; i++) Y("Duz").dort(M(x, K[i][0], K[i][1]), M(x, K[i - 1][0], K[i - 1][1]), M(x, K[i - 1][0], -0.5), M(x, K[i][0], -0.5), [0, K[i][0] / 4, 0, K[i - 1][0] / 4, 0.15, K[i - 1][0] / 4, 0.15, K[i][0] / 4], kar(R.silme, 0.8)); }
      } }
  }
  /* ================= Gövde ================= */
  function govde() {
    const H = sirala(0, 3.96, 0.33);
    for (let k = 0; k < 12; k++) {
      const M = YZ(k), N = k === 0 ? KAP : k % 3 ? null : PEN, dl = N ? [{ u0: -N.cer[2][0], u1: N.cer[2][0], alt: -1, ust: cerU(N) }] : [];
      tasDuvar(Y("Tas"), M, H, () => [-s2, s2], { r, en: [0.32, 0.8], g: 0.008, dd: 0.016, delik: dl, derz: R.derz, kal: () => (r() - 0.5) * 0.03, renk: (j, z, u, h) => kar(tasR(z), (0.85 + z() * 0.2) * ton(k, u, h)) }); if (N) nis(k, M, N);
      // kemerin üstünde silindire dönen örgü
      const Z = SZ(k), q = (A.RS * PI) / 12, L = kemerN(0.8, 0.86, A.KEM, cep ? 20 : 36); tasDuvar(Y("Tas"), Z, [A.KEM, 3.27, 3.6, 3.93, 4.2, 4.45, A.K0], () => [-q, q], { r, en: [0.4, 0.9], g: 0.008, dd: 0.016, derz: R.derz, delik: [{ u0: -0.8, u1: 0.8, alt: -1, ust: kf(0.8, 0.86, A.KEM) }], kal: () => (r() - 0.5) * 0.008, renk: (j, z, u, h) => kar(tasR(z), (0.84 + z() * 0.24) * ton(k, u, h)) });
      yanlar("kkDuz", Z, L, 0.002, -0.16, kar(R.tas[3], 0.8)); profil(Y("Duz"), Z, L, [[0, -0.02, 0.6], [0, 0.04, 0.95], [0.03, 0.062, 1.05], [0.075, 0.066, 1.08], [0.115, 0.04, 0.9], [0.125, 0.02, 0.6], [0.15, 0.018, 0.9], [0.153, 0, 0.6]], (i) => kar(R.tas[(k * 5 + ((i / 5) | 0)) % 8], 1.02));
      for (let i = 0; i < 4; i++) { const u = (r() - 0.5) * 1.3, h = 0.4 + r() * 2.8; if (!N) kutu("kkKara", M, u, h, 0.03 + r() * 0.05, 0.015 + r() * 0.03, 0, 0.009); }
    }
    { const M = YZ(7), x = 0.13; kutu("kkDemir", M, x, 1.33, 0.44, 0.6, 0.01, 0.03, renk("#4c4836")); pano("kkLevha", M, [[x - 0.215, 1.335], [x + 0.215, 1.335], [x + 0.215, 1.925], [x - 0.215, 1.925]], 0.034, kar(B, 0.55), uvK(x - 0.215, x + 0.215, 1.335, 1.925)); }
    { const M = YZ(6); pano("kkKitabe", M, [[-0.29, 2.86], [0.29, 2.86], [0.29, 3.3], [-0.29, 3.3]], 0.02, R.mermer, uvK(-0.29, 0.29, 2.86, 3.3)); yanlar("kkDuz", M, [[-0.29, 2.86], [-0.29, 3.3], [0.29, 3.3], [0.29, 2.86], [-0.29, 2.86]], 0.02, -0.02, kar(R.mermer, 0.7)); disk(M, 0, 3.47, 0.13, [0.5, 0, 1, 1], R.tas[2]); }
  }
  const disk = (M, x, h, q, [a, b, c, d], cl) => ag(Y("Pano"), (i, j) => { const f = (i / 28) * 2 * PI, w = (q * j) / 3; return M(x + w * Math.cos(f), h + w * Math.sin(f), 0.012); }, 28, 3, cl, (i, j) => { const f = (i / 28) * 2 * PI, w = (0.5 * j) / 3; return [a + (c - a) * (0.5 + w * Math.cos(f)), b + (d - b) * (0.5 + w * Math.sin(f))]; });
  // Kademeli çevrenin üst çizgisi
  function cerU(N) { const [[w, H, y], [w1, , y1], [, , y2]] = N.cer; return (u) => { const a = Math.abs(u); return a < w ? sivriF(w, H, y)(u) : a < w1 ? y1 + 0.05 * Math.sqrt(Math.max(0, 1 - ((a - w) / (w1 - w)) ** 2)) : y2; }; }
  function nis(k, M, N) {
    const { w, a, der, MK, cer } = N, D = -0.035, F = (u, h, d = 0) => M(u, h, d + D), W2 = cer[2][0], cu = cerU(N), nf = nisF(N), h0 = MK[0][0], kp = k === 0, rs = [0.3, 0.6], yan = [];
    for (let i = 0; i <= 90; i++) { const u = -W2 + (2 * W2 * i) / 90; yan.push([u, cu(u)]); } yanlar("kkDuz", M, [[-W2, 0], ...yan, [W2, 0]], 0.003, D - 0.01, kar(R.tas[3], 0.6));
    tasDuvar(Y("Tas"), F, [kp ? -0.05 : 0, ...sirala(0, 3, 0.33).slice(1)], () => [-W2, W2], { r, en: rs, g: 0.004, dd: 0.012, derz: R.derz, delik: [{ u0: -w, u1: w, alt: -2, ust: nf }, { u0: -W2 - 0.01, u1: W2 + 0.01, alt: 9, ust: () => 9 }], renk: (j, z, u, h) => kar(tasR(z), (0.82 + z() * 0.22) * ton(k, u, h)) });
    // yan yüzler, arka duvar
    for (const e of [-1, 1]) tasDuvar(Y("Tas"), (u, h, d = 0) => F(e * (w + d), h, -u), sirala(a, h0 + 0.02, 0.36), () => [0, -der], { r, en: [0.4, 0.7], g: 0.003, dd: 0.008, derz: kar(R.derz, 0.6), renk: (j, z) => kar(sec(R.tas, z), (kp ? 2.3 : 0.74) + z() * 0.12) });
    const aw = kp ? 0.42 : 0.23, a0 = kp ? a : 0.14, a1 = kp ? 0.97 : 0.9, ak = (u) => a1 + (kp ? 0.03 : 0.07) * Math.sqrt(Math.max(0, 1 - (u / aw) ** 2)); tasDuvar(Y("Tas"), (u, h, d = 0) => F(u, h, d + der), sirala(a, h0 + 0.05, 0.36), () => [-w, w], { r, en: [0.35, 0.8], g: 0.003, dd: 0.008, derz: kar(R.derz, 0.6), delik: [{ u0: -aw, u1: aw, alt: a0 - (kp ? 1 : 0), ust: ak }], renk: (j, z) => kar(sec(R.tas, z), (kp ? 2.3 : 0.66) + z() * 0.12) });
    const oy = [[-aw, a0], ...Array.from({ length: 13 }, (_, i) => { const u = -aw + (2 * aw * i) / 12; return [u, ak(u)]; }), [aw, a0]]; yanlar("kkTas", F, [...oy, oy[0]], der, der - (kp ? 0.3 : 0.25), kar(R.tas[3], 0.5)); Y("Tas").dort(F(-w, a + 0.004, 0.13), F(w, a + 0.004, 0.13), F(w, a + 0.004, der - 0.2), F(-w, a + 0.004, der - 0.2), [0, 0, 0.3, 0, 0.3, 0.15, 0, 0.15], kp ? renk("#a9aca8") : R.silme);
    if (kp) for (const e of [-1, 1]) Y("Duz").dort(M(e * w, a, 0.075), M(e * w, a, -0.1), M(e * w, A.SIL + 0.02, -0.1), M(e * w, A.SIL + 0.02, 0.075), [0, 0, 0.04, 0, 0.04, 0.08, 0, 0.08], kar(R.tas[3], 1.2));
    if (kp) kapi(F, aw, a0, ak, der - 0.17); else { pano("kkKara", F, oy, der - 0.24); for (let i = 1; i < 4; i++) cubuk(S, "kkDemir", F(-aw + (i * aw) / 2, a0, der - 0.1), F(-aw + (i * aw) / 2, a1 + 0.05, der - 0.1), 0.011, renk("#3b3530"), 5); for (const h of [0.35, 0.6, 0.82]) cubuk(S, "kkDemir", F(-aw, h, der - 0.1), F(aw, h, der - 0.1), 0.011, renk("#3b3530"), 5); }
    // köşelerdeki gömme sütunceler
    for (const e of [-1, 1]) { const x = e * (w + (W2 - w) * 0.42), q = kp ? 0.062 : 0.048, b0 = kp ? 0 : 0.02, L = [[q * 1.4, b0], [q * 1.4, b0 + 0.09], [q, b0 + 0.13], [q, h0 - 0.12], [q * 1.25, h0 - 0.09], [q * 1.3, h0 - 0.02], [q * 0.4, h0]]; ag(Y("Duz"), (i, j) => { const f = (PI * i) / 10; return F(x - L[j][0] * Math.cos(f), L[j][1], L[j][0] * Math.sin(f) - 0.006); }, 10, L.length - 1, (i, j) => kar(R.tas[(k + j) % 8], 1), (i, j) => [i * 0.005, L[j][1] / 4]); if (kp) kutu("kkDuz", F, e * (W2 - 0.045), 0, 0.05, 1.72, -0.01, 0.028, R.tas[4]); }
    // mukarnas
    const pl = (d, q) => (u) => d * Math.sqrt(Math.max(0.02, 1 - 0.94 * Math.min(1, (u / q) ** 2))) - 0.01, DP = [der + 0.03, der * 0.86, der * 0.7, der * 0.56, der * 0.42, der * 0.24, -0.02], m0 = kar(R.tas[2], kp ? 2.7 : 0.8), n = cep ? 8 : 12, mm = cep ? 6 : 9;
    Y("Tas").dort(F(-w, h0, 0), F(w, h0, 0), F(w, h0, der), F(-w, h0, der), [0, 0, 0.3, 0, 0.3, 0.12, 0, 0.12], kar(m0, 0.45));
    for (let i = 0; i < 6; i++) { const [y0, q] = MK[i], y1 = MK[i + 1][0], c = N.sy[i]; for (let j = 0; j < c; j++) { const p = -q + (2 * q * j) / c, t = -q + (2 * q * (j + 1)) / c, um = (p + t) / 2, kz = kp && ((i === 1 && j === 3) || (i === 3 && j % 2 === 0)), cl = kz ? kar(renk("#8f7a66"), 1.9) : kar(m0, 0.9 + ((j * 3 + i) % 4) * 0.06), fa = pl(DP[i], q), fb = pl(DP[i + 1], q);
      if (kp && i < 2) { const N2 = 6, z = (t - p) * 0.46; for (let s = 0; s < N2; s++) { const x0 = um - z + (2 * z * s) / N2, x1 = um - z + (2 * z * (s + 1)) / N2; Y("Pano").dort(F(x0, y0 + 0.01, fa(x0)), F(x1, y0 + 0.01, fa(x1)), F(x1, y1 - 0.01, fb(x1) - 0.035), F(x0, y1 - 0.01, fb(x0) - 0.035), [(0.5 * s) / N2, 0.02, (0.5 * (s + 1)) / N2, 0.02, (0.5 * (s + 1)) / N2, 0.98, (0.5 * s) / N2, 0.98], kar(cl, 1.15)); } goz(ag, Y("Duz"), F, p, t, y0, y1 + 0.005, (u) => fa(u) - 0.05, fb, cl, { n, m: mm, ek: 0.02, w: 0.95 }); }
      else goz(ag, Y("Duz"), F, p, t, y0, i === 5 ? MK[6][0] - 0.03 : y1 + 0.008, fa, fb, cl, { n, m: mm, ek: i === 5 ? 0.02 : 0.05, w: 0.92, dilim: i === 4 ? 3 : 0 }); }
      if (i > 0 && i < 5) for (let j = 1; j < c; j++) { const u = -q + (2 * q * j) / c, z = pl(DP[i], q)(u) + 0.008, s = 0.028; for (const [x0, x1, t2] of [[-s, 0, 0.75], [0, s, 1]]) Y("Duz").dort(F(u, y0 - 0.05, z), F(u, y0 - 0.05, z), F(u + x1, y0 + 0.06, z + (x1 ? 0 : 0.03)), F(u + x0, y0 + 0.06, z + (x0 ? 0 : 0.03)), [0, 0, 0, 0, 0.02, 0.03, 0, 0.03], kar(m0, t2)); } }
    const NY = []; for (let i = 0; i <= 160; i++) { const u = -w + (2 * w * i) / 160; NY.push([u, nf(u)]); } yanlar("kkDuz", F, NY, 0.002, -0.07, kar(R.tas[3], 0.7));
  }
  // Dört tablalı ahşap kapı
  function kapi(F, w, a, ust, d) {
    const c = R.kapi, p = [[-w, a], ...Array.from({ length: 13 }, (_, i) => { const u = -w + (2 * w * i) / 12; return [u, ust(u)]; }), [w, a]]; pano("kkAhsap", F, p, d, c); for (const e of [-1, 1]) kutu("kkAhsap", F, e * (w - 0.03), a, 0.06, 1.88, d, d + 0.05, kar(c, 0.8)); kutu("kkAhsap", F, 0, 0.92, 2 * w, 0.06, d, d + 0.05, kar(c, 0.8)); kutu("kkDuz", F, 0, a, 2 * w, 0.05, d, d + 0.1, renk("#a9aca8"));
    for (const e of [-1, 1]) for (const [h, b] of [[a + 0.16, 0.78], [a + 1.06, 0.7]]) for (const [q, z, k] of [[0, 0.018, 0.55], [0.018, 0.026, 1.2], [0.04, 0.008, 0.62], [0.055, 0.014, 1.05]]) kutu("kkAhsap", F, e * 0.185, h + q, 0.29 - 2 * q, b - 2 * q, d, d + z, kar(c, k)); cubuk(S, "kkDemir", F(-0.16, 0.2, d + 0.05), F(-0.08, 0.08, d + 0.06), 0.012, renk("#2c2521"), 6); S.b("kkDemir").geo(new THREE.SphereGeometry(0.022, 10, 8), new THREE.Matrix4().makeTranslation(...((p) => [p[0], p[2], -p[1]])(F(-0.36, -0.08, d + 0.03))), renk("#5d4a2c"));
  }
  /* ================= Çifte sütunceler ================= */
  function sutunceler() {
    const tor = (c, L, N, cl) => { const f0 = r(); ag(Y("Duz"), (i, j) => { const f = (i / N) * 2 * PI; return [c[0] + L[j][0] * Math.sin(f), c[1] + L[j][0] * Math.cos(f), L[j][1]]; }, N, L.length - 1, cl, (i, j) => [f0 + (i / N) * 0.12, L[j][1] / 4]); };
    for (let k = 0; k < 12; k++) { const az = PI / 12 + k * DR, n = [Math.sin(az), Math.cos(az)], t = [-n[1], n[0]], q = (u, d) => [C[0] + n[0] * d + t[0] * u, C[1] + n[1] * d + t[1] * u], kt = (h, en, der, boy, z) => S.kutu("kkDuz", q(0, 3.6), t, g + h, en, der, boy, kar(R.tas[(k * 3) % 8], z), 0.85), N = cep ? 10 : 16;
      for (const e of [-1, 1]) { const c = q(e * 0.079, 3.625); tor(c, [[0.105, g + 0.02], [0.107, g + 0.1], [0.095, g + 0.125], [0.1, g + 0.15], [0.08, g + 0.175]], N, kar(R.tas[3], 1.0)); let h = 0.175; while (h < A.BAS) { const y = Math.min(A.BAS, h + 0.4 + r() * 0.35), z = A.BAS - y < 0.2 ? A.BAS : y; tor(c, [[0.074, g + h + 0.004], [0.076, g + h + 0.012], [0.076, g + z - 0.008], [0.074, g + z]], N, kar(R.tas[0], 0.94 + r() * 0.16)); h = z; } tor(c, [[0.076, g + A.BAS - 0.02], [0.092, g + A.BAS], [0.096, g + A.BAS + 0.05], [0.08, g + A.BAS + 0.06], [0.108, g + A.BAS + 0.085], [0.112, g + A.BAS + 0.15], [0.1, g + A.KEM + 0.02], [0.02, g + A.KEM + 0.03]], N, kar(R.tas[3], 1.1)); }
      kt(0, 0.33, 0.22, 0.045, 0.85); kt(A.BAS + 0.005, 0.2, 0.17, 0.05, 0.95); kt(A.BAS + 0.09, 0.24, 0.2, 0.09, 1); }
  }
  /* ================= Kırmızı kuşak, saçak silmesi, külah ================= */
  function ust() {
    const Z = (h, d) => (f) => [C[0] + Math.sin(f) * (A.RS + d), C[1] + Math.cos(f) * (A.RS + d), g + h], N = cep ? 72 : 144;
    for (let k = 0; k < 12; k++) { const M = SZ(k), q = (A.RS * PI) / 12, m = 8; for (let i = 0; i < m; i++) { const u0 = -q + (2 * q * i) / m, u1 = -q + (2 * q * (i + 1)) / m, eksik = k === 9 && i === 5; if (eksik) { kutu("kkKara", M, (u0 + u1) / 2, A.K0, u1 - u0, A.K1 - A.K0, -0.1, -0.08); continue; } kusakYol(Y("Serit"), M, [[u0, A.K0 + 0.012], [u1, A.K0 + 0.012]], A.K1 - A.K0 - 0.024, 0.016, SR.gecme, KS, kar(i % 3 ? R.kirmizi : renk("#7f6553"), 0.92 + ((i * 5 + k) % 4) * 0.06), { s0: 0 + ((k * 8 + i) * (u1 - u0)) }); } tasDuvar(Y("Tas"), M, [A.K1, 5.16], () => [-q, q], { r, en: [0.5, 0.95], g: 0.004, dd: 0.012, derz: kar(R.derz, 0.7), renk: (j, z) => kar(sec(R.tas, z), 0.72 + z() * 0.18) }); }
    ag(Y("Duz"), (i, j) => Z([A.K0 - 0.004, A.K0 + 0.012, A.K0 + 0.012, A.K1 - 0.012, A.K1 - 0.012, A.K1 + 0.004][j], [0, 0.02, -0.02, -0.02, 0.016, 0][j])((i / N) * 2 * PI), N, 5, kar(R.kirmizi, 0.45));
    const K = [[5.15, 0, 0.7], [5.155, 0.04, 0.8], [5.19, 0.05, 1], [5.2, 0.03, 0.6], [5.23, 0.05, 0.75], [5.28, 0.12, 0.8], [5.33, 0.22, 0.95], [5.345, 0.24, 0.7], [5.36, 0.3, 0.85], [A.SAC, 0.32, 1.1]]; for (let i = 1; i < K.length; i++) ag(Y("Duz"), (a, j) => Z(...K[i - 1 + j])((a / N) * 2 * PI), N, 1, (a) => kar(R.silme, K[i][2] * (0.9 + 0.14 * Math.sin(Math.floor((a / N) * 40) * 2.7))), (a, j) => [(a / N) * 6, K[i - 1 + j][0] / 4]);
  }
  function kulah() {
    const M = donelM(C, [[A.RS - 0.1, A.SAC - 0.001], [A.RSAC + 0.03, A.SAC], [A.RSAC + 0.035, A.SAC + 0.07], [0.12, A.TEP - 0.12]], g), L0 = A.RSAC + 0.13 - A.RS + 0.07, H = [L0, ...sirala(L0, M.boy, 0.37).slice(1)];
    tasDuvar(Y("Tas"), M, [0.001, L0 - 0.075, L0], () => [0, 2 * PI], { r, en: [0.16, 0.24], g: 0.002, gu: 0.001, dd: 0.012, don: true, derz: kar(R.derz, 0.5), renk: (j, z) => kar(sec(R.kulah, z), j ? 0.9 + z() * 0.2 : 0.55) });
    for (let j = 0; j + 1 < H.length; j++) { const q = M.r((H[j] + H[j + 1]) / 2), al = Math.max(0.09, 0.62 / Math.max(0.4, q)); tasDuvar(Y("Tas"), M, [H[j], H[j + 1]], () => [0, 2 * PI], { r, en: [al * 0.75, al * 1.35], g: 0.004, gu: 0.005 / Math.max(0.35, q), dd: 0.012, don: true, derz: kar(R.derz, 0.82), kal: () => (r() - 0.4) * 0.016, renk: (i, z, u) => kar(z() < 0.03 ? sec(R.acik, z) : sec(R.kulah, z), (0.8 + z() * 0.1) * (0.95 + 0.07 * Math.sin(u * 3 + j * 0.4))) }); }
    S.torna("kkDuz", C, [[0.135, g + A.TEP - 0.15], [0.125, g + A.TEP - 0.07], [0.075, g + A.TEP - 0.01], [0.003, g + A.TEP + 0.02]], 16, kar(R.kulah[1], 0.95));
  }
  /* ================= Kuzeyde mermer sahanlık, yeşil korkuluk, basamaklar ================= */
  function sahanlik() {
    const { a0, a1, b0, b1, m0, n, e } = SH, h = A.ESK, bz = (F, w, H) => tasDuvar(Y("Tas"), F, H, () => w, { r, en: [0.4, 0.8], g: 0.005, dd: 0.014, derz: R.derz, renk: (j, z) => kar(sec(R.duvar, z), 0.82 + z() * 0.2) }), K = sirala(-2.7, h - 0.06, 0.32);
    bz((u, y, d = 0) => W(-u, b1 + d, y), [-a1, -a0], K); bz((u, y, d = 0) => W(a0 - d, -u, y), [-b1, -b0], K); bz((u, y, d = 0) => W(a1 + d, u, y), [b0, b1], K); S.kutu("kkDuz", P((a0 + a1) / 2, (b0 + b1) / 2 + 0.03), [1, 0], g + h - 0.06, a1 - a0 + 0.1, b1 - b0 + 0.1, 0.06, renk("#b4b8b4"), 0.85);
    const dh = (h - A.ZEM) / n; for (let i = 1; i < n; i++) S.kutu("kkDuz", P((m0 + a1) / 2, b1 + (i - 0.5) * e), [1, 0], g + A.ZEM - 0.3, a1 - m0, e + 0.01, h - i * dh - A.ZEM + 0.3, kar(R.kaide[i % 5], 1), 0.85);
    const q = (p, s, w, c = R.yesil) => cubuk(S, "kkDemir", W(...p), W(...s), w, c, 7), kr = (p, s, m) => { q([p[0], p[1], p[2] + 0.92], [s[0], s[1], s[2] + 0.92], 0.032); q([p[0], p[1], p[2] + 0.09], [s[0], s[1], s[2] + 0.09], 0.016); for (let i = 0; i <= m; i++) { const v = p.map((x, j) => x + ((s[j] - x) * i) / m); if (cep) { q(v, [v[0], v[1], v[2] + 0.9], 0.012); continue; } const c = [v[0], v[1]]; ag(Y("Demir"), (a, j) => { const y = (j / 26) * 0.9, bur = y > 0.12 && y < 0.8 ? (y - 0.12) * 16 : y >= 0.8 ? 0.68 * 16 : 0, f = (a / 4) * 2 * PI + bur; return [P(...c)[0] + 0.014 * Math.cos(f), P(...c)[1] + 0.014 * Math.sin(f), g + v[2] + y]; }, 4, 26, R.yesil); } };
    kr([a0 + 0.04, b1 - 0.04, h], [m0, b1 - 0.04, h], 11); kr([a0 + 0.04, b1 - 0.04, h], [a0 + 0.04, b0 + 0.2, h], 4); for (const x of [m0, a1 - 0.04]) kr([x, b1, h], [x, b1 + n * e - 0.15, A.ZEM + dh * 0.4], 7); kr([a1 - 0.04, b0 + 0.2, h], [a1 - 0.04, b1, h], 4);
  }
  /* ================= Bahçe duvarı ve kemerli yeşil kapı ================= */
  function bahce() {
    const x = -3.85, z0 = A.ZEM, F = (u, h, d = 0) => W(x - d, -u, z0 + h), I = (u, h, d = 0) => W(x + 0.4 + d, u, z0 + h), y0 = 3.75, y1 = 13, k0 = 4.35, k1 = 5.55, km = (k0 + k1) / 2, kw = (k1 - k0) / 2, ds = { r, en: [0.3, 0.7], g: 0.007, dd: 0.018, derz: renk("#8c7c5c"), renk: (j, z, u, h) => kar(sec(R.duvar, z), (0.78 + z() * 0.26) * (h < 0.4 ? 0.86 : 1)) }, H = [-0.8, 0, ...sirala(0, 2.1, 0.262).slice(1)];
    for (const [M, s] of [[F, -1], [I, 1]]) { const L = (a, b) => (s < 0 ? [-b, -a] : [a, b]); tasDuvar(Y("Tas"), M, H, () => L(k1 + 0.4, y1), ds); const kn = [y0, k1 + 0.42]; tasDuvar(Y("Tas"), M, [-0.8, ...sirala(0, 3.05, 0.29)], (h) => { const a = Math.max(0, h - 2.1), q = 1.03 * Math.sqrt(Math.max(0, 1 - (a / 0.98) ** 2)); return L(Math.max(kn[0], km - q), Math.min(kn[1], km + q)); }, { ...ds, delik: [{ u0: (s < 0 ? -k1 : k0), u1: (s < 0 ? -k0 : k1), alt: -1, ust: (u) => 2.05 + Math.sqrt(Math.max(0, kw * kw - (s < 0 ? u + km : u - km) ** 2)) }] }); }
    const yay = Array.from({ length: 17 }, (_, i) => { const t = PI * (1 - i / 16); return [-km + kw * Math.cos(t), 2.05 + kw * Math.sin(t)]; }), YL = [[-k1, 0], ...yay, [-k0, 0]]; yanlar("kkTas", F, YL, 0, -0.4, kar(R.duvar[3], 0.85)); const ds2 = Array.from({ length: 19 }, (_, i) => { const t = PI * (1 - i / 18); return [-km + 1.03 * Math.cos(t), 2.1 + 0.98 * Math.sin(t)]; }); yanlar("kkTas", F, ds2, 0.05, -0.45, kar(R.duvar[2], 1)); S.kutu("kkTas", [W(x + 0.2, 0, 0)[0], C[1] + (k1 + 0.4 + y1) / 2], [0, 1], g + z0 + 2.1, y1 - k1 - 0.4, 0.52, 0.09, kar(R.duvar[1], 1), 0.8); S.kutu("kkTas", [W(x + 0.2, 0, 0)[0], C[1] + y1], [0, 1], g + z0 - 0.5, 0.42, 0.42, 2.7, kar(R.duvar[1], 0.95), 0.8);
    // demir kanat: altı sac, üstü kıvrımlı, kemerde ışınlar
    const c = R.kapiYesil, m = -0.2; kutu("kkDemir", F, -km, 0.03, 2 * kw - 0.02, 0.85, m - 0.01, m + 0.01, c); for (const e of [-1, 0, 1]) kutu("kkDemir", F, -km + e * (kw - 0.03), 0, 0.06, 2.05, m - 0.025, m + 0.025, kar(c, 0.85)); for (const h of [0.88, 2.03]) kutu("kkDemir", F, -km, h, 2 * kw, 0.05, m - 0.025, m + 0.025, kar(c, 0.85)); for (let i = 1; i < 8; i++) { const t = (PI * i) / 8; cubuk(S, "kkDemir", F(-km, 2.06, m), F(-km + kw * Math.cos(t), 2.05 + kw * Math.sin(t), m), 0.012, c, 5); }
    for (const e of [-1, 1]) for (let j = 0; j < 3; j++) { const X = -km + e * 0.3, h = 1.12 + j * 0.36, f = (t) => F(X + 0.15 * Math.cos(t), h + 0.17 * Math.sin(t), m), nn = 8; for (let i = 0; i < nn; i++) cubuk(S, "kkDemir", f((i / nn) * 2 * PI), f(((i + 1) / nn) * 2 * PI), 0.011, c, 4); for (const s of [-1, 1]) cubuk(S, "kkDemir", F(X - 0.27, h - s * 0.18, m), F(X + 0.27, h + s * 0.18, m), 0.009, c, 4); }
    const KO = ["#7e8447", "#6d7a3c", "#9aa05c"].map((v) => renk(v)); for (let i = 0; i < (cep ? 20 : 60); i++) { const kk = (r() * 3) | 0, u = (r() * 2 - 1) * A.KB, p = duzM(C, PI / 2 + (kk * PI) / 2, A.KB, g)(u, 0, 0.04 + r() * 0.1); ot(Y("Ot"), [p[0], p[1], S.h(p[0], p[1])], 0.06 + r() * 0.09, r, KO, 4); }
  }
  return o;
}
