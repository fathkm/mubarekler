// MAHPERİ HUNAT HATUN KÜMBETİ (Kayseri): Hunat Hatun Külliyesi'nde cami ile medresenin arasındaki kapalı avluda sekizgen Selçuklu kümbeti.
// Dayanak: Commons fotoğrafları (CC BY-SA), Charles Texier'nin gravür ve planı (1839-49), harita sınırları, KÜRE Ansiklopedi "Huand Hatun Külliyesi" maddesi (M. Çayırdağ).
// Ölçüler gravürdeki oran ile fotoğraflardan çözüldü. Avludan görünmeyen yüzler, görünen iki yüzün düzeniyle; iç mekân yalnız yazılı tarife göre tahminle kuruldu.
// Yüz takımı: u dışarıdan bakana göre sağa, h gövde tabanından yukarı, d dışa. Külliye takımı: a doğuya, b kuzeye (medrese duvarına paralel).
import { renk, ccw } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { yum } from "./bursa-ortak.js";
import { yon, duzM, silM, tasDuvar, profil, ag } from "./uc-kumbetler-orgu.js";
import { goz, gozler, kusakYol } from "./hudavend-hatun-oyma.js";
import { mhMalzeme, MK, KM } from "./mahperi-hunat-doku.js";
import { mhIc, mhCanli } from "./mahperi-hunat-ic.js";
import { mhCevre } from "./mahperi-hunat-cevre.js";

const DR = Math.PI / 180, T22 = Math.tan(22.5 * DR), kar = (c, k) => c.map((v) => v * k), RENK = (L) => L.map((c) => renk(c));
// C merkez, A0 batı yüzünün yönü, AP yüzlerin uzaklığı, RS köşe sütuncesi, IC iç duvar, GH gövde tabanı, HS saçak, HT tepe, KA kaide yarı genişliği
export const MH = { C: [-0.2, 0.65], A0: 254 * DR, AP: 3.72, RS: 0.24, IC: 3.05, GH: 4.07, HS: 6.0, HT: 12.8, KA: 4.05, ZEM: 0.05, KW: 0.46 };
const bazalt = (L, s, k) => L.map((c) => { const g = c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11; return c.map((v) => (v + (g - v) * s) * k); });
export const TAS = bazalt(RENK(["#8d867b", "#857e74", "#968e81", "#7e776d", "#9a9082", "#8a8175", "#918677"]), 0.45, 0.84), SICAK = bazalt(RENK(["#9c8570", "#a08c74", "#94806c"]), 0.62, 0.82), MER = RENK(["#c3c0b8", "#b8b5ad", "#cdcac2", "#aeaba4"]), KUL = RENK(["#c2beb5", "#b4afa5", "#cbc7be", "#aaa59b", "#bdb7ab"]);
export const siv = (w, y, h) => { const R = (w * w + h * h) / (2 * w), c = R - w; return (u) => y + Math.sqrt(Math.max(0, R * R - (Math.abs(u) + c) ** 2)); };
export const sivYol = (w, y, h, n = 14, alt = null) => { const R = (w * w + h * h) / (2 * w), c = R - w, a1 = Math.acos(c / R), L = Array.from({ length: n + 1 }, (_, i) => { const a = (a1 * i) / n; return [R * Math.cos(a) - c, y + R * Math.sin(a)]; }); L[n][0] = 0; const T = [...L, ...L.slice(0, -1).reverse().map(([u, v]) => [-u, v])]; return alt === null ? T : [[w, alt], ...T, [-w, alt]]; };

export function mahperiHunat(S) {
  const { C, A0, AP, RS, KA, GH } = MH, Z0 = S.ham(...C) + 0.05, G = Z0 + GH, r = rasgele(635), e = yon(A0 + Math.PI), n = [-e[1], e[0]], P = (a, b) => [C[0] + e[0] * a + n[0] * b, C[1] + e[1] * a + n[1] * b], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * e[0] + Y * e[1], X * n[0] + Y * n[1]]; }, w = (a, b, h) => [...P(a, b), Z0 + h], D = (a0, b0, a1, b1) => ccw([P(a0, b0), P(a1, b0), P(a1, b1), P(a0, b1)]);
  let kat = Z0; // yürüyenin bastığı kat: koridor basamaklarında yükselir
  const icte = (a, b) => (Math.max(...Array.from({ length: 8 }, (_, i) => a * Math.cos(i * 45 * DR) + b * Math.sin(i * 45 * DR))) < 2.7 ? 1 : Math.abs(a) < 0.42 && b > 2.4 && b < 15.9 ? 2 : b > 15.2 && b < 16 && a > -8.2 && a < 0.42 ? 3 : 0), basamak = (b) => (b < 7.5 ? GH + MH.ZEM : b > 14.6 ? 0.04 : 0.04 + ((14.6 - b) / 7.1) * (GH + MH.ZEM - 0.04));
  const serbest = (x, y) => { const [a, b] = ab(x, y), k = icte(a, b); if (!k) { kat = Z0; return undefined; } if (k === 1 && b < -0.6 && Math.abs(a) < 2.0 && b > -2.35) return false; kat = Z0 + (k === 1 ? GH + MH.ZEM : k === 2 ? basamak(b) : 0.04); return true; };
  const o = {
    merkez: C, yari: 11, on: yon(A0), P, ab, w, G, Z0, r, e, n, tepe: GH + MH.HT + 0.2, vakit: "ogle", serbest, get icKat() { return kat; }, icMerkez: C, T: P, basamak,
    // Külliye düz bir alanda durur
    yer: (x, y, h) => Z0 + (h - Z0) * yum(62, 105, Math.hypot(x - C[0], y - C[1])), duz: [62, 105],
    sil: (b) => /Hunat/.test(b.ad || "") || Math.hypot(b.m[0] - C[0], b.m[1] - C[1]) < 7,
    dolu: [D(-KA - 0.3, -KA - 0.3, KA + 0.3, KA + 0.3), D(-14.2, -5.4, -12.4, 6.2), D(-14.4, -52.2, 34.2, -5.4), D(6, -5.5, 34.4, 5.8), D(-40, 28.6, 4.9, 38.4), D(-40, 6.1, -30, 20.6), D(-40, 23.6, -30, 28.7), D(-30, 6.1, 4.9, 10.4), D(-7.3, 10.4, 4.9, 28.7), ccw([[-50.8, -24.6], [-37.9, -54.5], [-13.4, -44.1], [-13.3, -35.8], [-22.3, -15.2], [-37.8, -21.9], [-38.9, -19.4]].map((q) => P(...q)))],
    alan: [["tasZ", D(-62, -14, -13, 7)], ["tasZ", D(-62, 7, -39, 46)], ["tasZ", D(-30, 14, -7, 29)]], agac: [["cinar", ...P(-52, 26), 0.75], ["cinar", ...P(-55, 10), 0.7], ["cinar", ...P(-50, 41), 0.8], ["cinar", ...P(-57, -8), 0.7]],
    bakis: { u: yon(A0 + 3 * DR), e: 0.5, d: 23 }, yuru: [...P(-34, -1.5), ...P(-14.5, 0)], engeller: [], icMalzeme: () => mhMalzeme(S.cep), icCanli: (K, sahne) => mhCanli(o, S, K, sahne)
  };
  const ig = (a, b, h) => [...P(a, b), G + MH.ZEM + h];
  o.ziyaret = () => [
    { yol: [w(-34, 1.5, 2.2), w(-27, -0.8, 1.8)], bak: w(-6, -2, 7.4), ad: "Hunat Hatun Külliyesi", yazi: "Sağda 635/1238'de tamamlanan cami, solda medrese var. Kümbet ikisinin arasındaki duvarın ardında kalır; meydandan yalnız külâhı görünür." },
    { yol: [w(-24, 1, 1.7), w(-9.4, 4.2, 1.75)], bak: w(-1.2, 0.2, 8.0), ad: "Avludaki kümbet", yazi: "Mahperi Huand Hatun, Selçuklu sultanı I. Alâeddin Keykubad'ın eşi, II. Gıyâseddin Keyhusrev'in annesidir. Kümbetin yapım tarihi yazılı değildir." },
    { yol: [w(-9.4, 2.4, 1.7), w(-8.4, 1.4, 1.7)], bak: w(-4.2, 0.2, 3.6), ad: "Mukarnaslı mermer kaide", yazi: "Alttaki kare kaide, sıra sıra taşan mermer mukarnasla genişler. Mezarın kendisi bu bölümün içindeki kapalı alt kattadır." },
    { yol: [w(-9.4, 0.6, 1.7), w(-10.2, -1.6, 1.7)], bak: w(-3.7, 0.0, 7.2), ad: "Bezemeli yüzler", yazi: "Her yüzde sivri kemeri iki geçme kuşak çevirir. İkiz pencereyi ince mermer bir sütunce ayırır; köşelerde bezemeli sütunceler yükselir." },
    { yol: [w(-11, 0.2, 1.7), w(-11.6, 1.2, 1.75)], bak: w(-3.7, 0.4, 8.7), ad: "Âyetü'l-Kürsî", yazi: "Kemerlerin üstünde gövdeyi dolanan kabartma yazı Âyetü'l-Kürsî'dir. Yukarıda bir sıra mukarnas ve zincir bezemeli saçak uzanır." },
    { yol: [w(-18.5, 19.6, 1.7), w(-12.4, 16.6, 1.7)], bak: w(-7.3, 15.7, 2.1), ad: "Medresedeki kapı", yazi: "Kümbetin meydana açılan bir kapısı yoktur. Medrese avlusunda, büyük eyvanın yanındaki bu kapıdan basamaklı bir geçitle çıkılır." },
    { yol: [w(-8, 15.6, 1.7), w(-0.6, 15.6, 1.7), w(0, 14.6, 1.8), w(0, 10.5, o.basamak(10.5) + 1.62)], bak: w(0, 6, GH + 1.3), ad: "Basamaklı geçit", yazi: "Medrese kapısından başlayan basamaklar, avlunun üstünden geçen örtülü bir koridorla kümbetin üst kat kapısına çıkar. Geçidin içi yazılı tarife göre kuruldu." },
    { yol: [w(0, 7.4, GH + 1.7), ig(0, 3.3, 1.65), ig(0.12, 2.0, 1.65)], bak: ig(-0.25, -1.6, 0.85), ad: "Üst kat", yazi: "Burada üç sembolik sanduka var. Mermer olanı eski bir lahit kapağından işlenmiştir ve Mahperi Huand Hatun'undur; biri torunu Selçuk Hatun'a aittir." },
    { yol: [ig(1.3, 1.5, 1.65), ig(1.7, 1.2, 1.5)], bak: ig(-0.9, -1.4, 3.4), ad: "Mihrap ve kubbe", yazi: "Güneyde mihrap, üstte kubbe bulunur; kubbe dışarıda taş külâhın altında kalır. Serbest iç fotoğraf bulunamadığı için oda yazılı tarife göre kuruldu." }
  ];
  o.insan = () => [[...P(-22, 1.5), Z0, P(-13, 1), "dua", "amca"], [...P(-24, -6), Z0, P(-13, -10), "bagli", "hanim"], [...P(-17.5, 17.8), Z0, P(-7, 15), "dua", "genc"]];
  o.yap = () => { kaide(); for (let i = 0; i < 8; i++) yuzey(i); koseler(); sacak(); kulah(); mhCevre(S, o); mhIc(S, o); };

  const Y = (a) => S.b(a), sec = (L, z = r) => L[(z() * L.length) | 0], ts = (k = 1, z = r) => kar(z() < 0.16 ? sec(SICAK, z) : sec(TAS, z), (0.92 + z() * 0.14) * k), SW = AP * T22, N0 = S.cep ? 6 : 9, M0 = S.cep ? 5 : 7;
  const yuzM = (i, A = AP) => { const M = duzM(C, A0 + i * 45 * DR, A, G); return M; }, oy = (M, yol, en, d, k, c, s) => kusakYol(Y("mhOyma"), M, yol, en, d, MK[k], KM, c, { s0: s || 0 });
  const q4 = (ad, M, u0, u1, h0, h1, d, c, uv) => Y(ad).dort(M(u0, h0, d), M(u1, h0, d), M(u1, h1, d), M(u0, h1, d), uv || [u0 / 4, h0 / 4, u1 / 4, h0 / 4, u1 / 4, h1 / 4, u0 / 4, h1 / 4], c);

  /* ================= Kare kaide ve mermer mukarnas ================= */
  function kaide() {
    for (let k = 0; k < 4; k++) {
      const F = duzM(C, A0 + k * 90 * DR, KA, Z0), M = (u, h, d = 0) => F(u * (1 + d / KA), h, d), mc = (z = r) => kar(sec(MER, z), 0.86 + z() * 0.16), y = Y("mhMermer");
      // Kalın kaide duvarının iç yüzü (dışarıdan görünmez; yürüyüş yolu kaideyi dolu sayar)
      Y("mhTas").dort(M(KA, -0.4, -1.1), M(-KA, -0.4, -1.1), M(-KA, 3.7, -1.1), M(KA, 3.7, -1.1), [0, 0, 2, 0, 2, 1, 0, 1], TAS[3]);
      tasDuvar(Y("mhTas"), M, [-0.4, 0.12, 0.5, 0.9, 1.3, 1.7, 2.1], () => [-KA, KA], { r, en: [0.6, 1.2], g: 0.007, gu: 0.007, dd: 0.028, kal: () => (r() - 0.5) * 0.02, renk: (j) => ts(j < 2 ? 0.84 : 0.95) }); profil(y, M, [[-KA, 2.1], [KA, 2.1]], [[0, 0, 0.6], [0.01, 0.03, 0.95], [0.06, 0.035, 1]], mc());
      const sira = [[2.15, 2.52, 0.0, 0.14, 0], [2.52, 2.93, 0.12, 0.29, 1], [2.93, 3.35, 0.27, 0.45, 0]], en = 0.58, N = Math.round((2 * KA) / en), b = (2 * KA) / N;
      sira.forEach(([h0, h1, d0, d1, kay], j) => { for (let i = 0; i < N + kay; i++) { const u0 = Math.max(-KA, -KA + (i - kay / 2) * b), u1 = Math.min(KA, -KA + (i + 1 - kay / 2) * b), c = mc(); goz(ag, y, M, u0, u1, h0, h1, d0, d1, c, { ek: 0.11, w: 0.9, n: N0, m: M0, tepe: 0.95, yay: 0.35 }); if (j && u1 - u0 > 0.3) yaprak(y, M, (u0 + u1) / 2, h0 - 0.02, h1 - 0.05, d0 - 0.07, 0.12, kar(c, 0.86), 1.45); } });
      // Üst sıra: küçük sivri nişler, her üçüncüsü iri ve derin
      { const h0 = 3.35, h1 = 3.79, n3 = 7, B = (2 * KA) / n3; for (let q = 0; q < n3; q++) { const u = -KA + q * B, c = mc(), W = B * 0.42, s = (B - W) / 2; goz(ag, y, M, u, u + W, h0, h1, 0.46, 0.485, c, { ek: 0.24, w: 0.84, n: N0 + 2, m: M0 + 1, tepe: 0.9, yay: 0.5 }); for (const t of [0, 1]) goz(ag, y, M, u + W + t * s, u + W + (t + 1) * s, h0, h1, 0.46, 0.485, mc(), { ek: 0.04, w: 0.62, n: N0, m: M0 + 1, tepe: 0.82, yay: 0.5 }); } }
      // Koyu taş silme ve düz üst yüz
      const K = [[0, 0.44, 0.5], [0.0, 0.485, 0.8], [0.03, 0.53, 1], [0.07, 0.555, 1.05], [0.105, 0.54, 0.9], [0.115, 0.5, 0.4], [0.145, 0.5, 0.5], [0.155, 0.56, 1], [0.19, 0.585, 1], [0.2, 0.6, 0.6], [0.28, 0.6, 1]]; for (let i = 0; i < 6; i++) { const u0 = -KA + (i * KA) / 3, u1 = u0 + KA / 3, z = kar(ts(), 0.84), dh = 3.79 + (r() - 0.5) * 0.008; profil(y === null ? y : Y("mhSilme"), M, [[u0 + 0.002, dh], [u1 - 0.002, dh]], K, z); Y("mhSilme").dort(M(u0, GH, 0.6), M(u1, GH, 0.6), M(u1, GH + 0.004, -1.6), M(u0, GH + 0.004, -1.6), [u0 / 4, 0, u1 / 4, 0, u1 / 4, 0.55, u0 / 4, 0.55], z); }
    }
  }
  // Mukarnas gözünün içindeki sivri, kırık yüzlü yaprak
  function yaprak(y, M, u, h0, h1, d, g, c, gen = 1) { const m = h0 + (h1 - h0) * 0.42, w2 = (h1 - h0) * 0.24 * gen, T = (a, b, q) => M(u + a, b, d + q), uv = [0, 0, 0.03, 0, 0.03, 0.05, 0, 0.05]; for (const s of [-1, 1]) { y.dort(...(s > 0 ? [T(0, h0, g * 1.5), T(w2, m, 0.01), T(0, h1, 0.05), T(0, m, g * 1.35)] : [T(0, h0, g * 1.5), T(0, m, g * 1.35), T(0, h1, 0.05), T(-w2, m, 0.01)]), uv, kar(c, s > 0 ? 0.92 : 0.7)); y.dort(...(s > 0 ? [T(0, h0, g * 1.4), T(w2 * 1.9, h0 + (m - h0) * 0.95, g * 0.6), T(w2 * 1.35, m, 0.0), T(w2 * 0.5, h0 + (m - h0) * 0.7, g * 0.6)] : [T(0, h0, g * 1.4), T(-w2 * 0.5, h0 + (m - h0) * 0.7, g * 0.6), T(-w2 * 1.35, m, 0.0), T(-w2 * 1.9, h0 + (m - h0) * 0.95, g * 0.6)]), uv, kar(c, s > 0 ? 0.8 : 0.62)); } }

  /* ================= Sekiz yüz ================= */
  const KY = 3.0, w1 = 0.92, h1 = 1.2, R1 = (w1 * w1 + h1 * h1) / (2 * w1), cx = R1 - w1, oth = (q) => Math.sqrt((R1 + q) ** 2 - cx * cx); // kuşaklar aynı merkezli yaylar
  function yuzey(i) {
    const M = yuzM(i), sl = Y("mhSilme"), kapi = i === 2, mihrapYuzu = i === 6, pen = !kapi && !mihrapYuzu, ic = siv(w1 + 0.1, KY, oth(0.1)), pw = 0.21, pf = siv(pw, 3.0, 0.31), Dp = -0.1;
    const delik = kapi ? [{ u0: -MH.KW, u1: MH.KW, alt: -9, ust: () => 2.1 }] : pen ? [{ u0: -pw, u1: pw, alt: 2.44, ust: pf }] : [], H = [0.48, 0.95, 1.42, 1.9, 2.36, 2.82, 3.28, 3.72, 4.32];
    tasDuvar(Y("mhTas"), (u, h, d = 0) => M(u, h, d + Dp), H, () => [-w1 - 0.06, w1 + 0.06], { r, en: [0.5, 1.0], g: 0.007, gu: 0.007, dd: 0.026, kal: () => (r() - 0.5) * 0.018, delik, derz: renk("#6f685e"), renk: (j) => ts(1.04 - (j < 2 ? 0.05 : 0)) });
    // Niş dibindeki eşik: duvarla taban silmesi arasını kapatır
    for (const [a, b] of kapi ? [[-w1 - 0.06, -MH.KW], [MH.KW, w1 + 0.06]] : [[-w1 - 0.06, w1 + 0.06]]) sl.dort(M(a, 0.484, 0.03), M(b, 0.484, 0.03), M(b, 0.484, Dp - 0.04), M(a, 0.484, Dp - 0.04), [a / 4, 0, b / 4, 0, b / 4, 0.05, a / 4, 0.05], TAS[2]);
    // İki geçme kuşak: içteki bir kat içeride
    const kademe2 = (j) => (u, h) => { const z = Math.floor(h * 1.55 + (u > 0 ? 3 : 0) + j * 5); return kar(TAS[(z * 5 + i * 3) % 7], 1.14 + 0.12 * Math.sin(z * 7.3)); };
    oy(M, sivYol(w1 + 0.2, KY, oth(0.2), 14, 0.48), 0.205, -0.045, "ince", kademe2(0)); oy(M, sivYol(w1 + 0.42, KY, oth(0.42), 14, 0.48), 0.215, 0, "iri", kademe2(1));
    profil(sl, M, sivYol(w1, KY, h1, 14, 0.48), [[0.0, Dp, 0.5], [0, -0.045, 0.75]], TAS[0]); profil(sl, M, sivYol(w1 + 0.2, KY, oth(0.2), 14, 0.48), [[0, -0.045, 0.45], [0, 0.006, 0.8], [-0.008, 0.006, 1]], TAS[0]);
    // Kemer köşelikleri: batı yüzünde basamaklı, kuzeybatıda kancalı geçme; ötekiler sırayla
    { const N = 40, ust = 4.7, f = siv(w1 + 0.41, KY, oth(0.41)), v0 = i % 2 ? 0 : 0.5, uvK = (u, h) => [0.5 + u / 3.08, v0 + 0.004 + ((h - 3.16) / 1.54) * 0.49]; for (let k = 0; k < N; k++) { const a = -SW + (2 * SW * k) / N, b = a + (2 * SW) / N, ya = Math.max(3.17, Math.abs(a) < w1 + 0.41 ? f(a) : 3.17), yb = Math.max(3.17, Math.abs(b) < w1 + 0.41 ? f(b) : 3.17); Y("mhKose").dort(M(a, ya, 0.001), M(b, yb, 0.001), M(b, ust, 0.001), M(a, ust, 0.001), [...uvK(a, ya), ...uvK(b, yb), ...uvK(b, ust), ...uvK(a, ust)], kar(TAS[((k / 8) | 0) % 7], 1.26)); } }
    // Yazı kuşağı: sütunceler arası
    { const a = SW - RS * 0.82, v = 1 - (i + 1) / 8; for (let k = 0; k < 4; k++) { const u0 = -a + (a * k) / 2, u1 = u0 + a / 2; Y("mhYazi").dort(M(u0, 4.7, 0.004), M(u1, 4.7, 0.004), M(u1, 5.17, 0.004), M(u0, 5.17, 0.004), [k / 4, v, (k + 1) / 4, v, (k + 1) / 4, v + 0.125, k / 4, v + 0.125], kar(TAS[(k * 3 + i) % 7], 1.24)); } }
    // Kıvrık dallı aralık ve yelpaze yapraklı mukarnas
    { const a = SW - RS * 0.7; oy(M, [[-a, 5.17], [a, 5.17]], 0.17, 0.004, "dal", kar(TAS[2], 1.15)); gozler(ag, sl, M, -a, a, 0.29, 5.29, 5.46, 0.02, 0.13, () => ts(1.1), { ek: 0.05, w: 0.88, n: N0, m: M0, dilim: 2.4 }); gozler(ag, sl, M, -a, a, 0.29, 5.46, 5.64, 0.12, 0.2, () => ts(1.12), { ek: 0.12, w: 0.62, n: N0, m: M0, tepe: 0.96 }); const nn = Math.round((2 * a) / 0.29); for (let k = 0; k < nn; k++) yaprak(sl, M, -a + (2 * a * (k + 0.5)) / nn, 5.29, 5.47, 0.05, 0.07, ts(1.12)); }
    if (pen) pencere(M, pw, pf, Dp); void ic;
  }
  /* İkiz pencere */
  function pencere(M, w, f, Dp) {
    const sl = Y("mhSilme"), d1 = Dp - 0.27, z = kar(TAS[2], 1.05), L = [[w, 2.44], ...sivYol(w, 3.0, 0.31, 10), [-w, 2.44]]; for (let k = 1; k < L.length; k++) { const [a, b] = [L[k - 1], L[k]]; sl.dort(M(...a, d1), M(...b, d1), M(...b, Dp), M(...a, Dp), [0, a[1] / 4, 0, b[1] / 4, 0.07, b[1] / 4, 0.07, a[1] / 4], kar(z, 0.8)); } sl.dort(M(-w, 2.44, Dp), M(w, 2.44, Dp), M(w, 2.44, d1), M(-w, 2.44, d1), [0, 0, 0.1, 0, 0.1, 0.07, 0, 0.07], z);
    // Oymalı alınlık: iki küçük kemerin üstü
    { const N = 28, d = Dp - 0.035, y0 = (u) => { const q = Math.abs(Math.abs(u) - 0.115) / 0.088; return q >= 1 ? 2.98 : 2.98 + 0.15 * (0.55 * Math.sqrt(1 - q * q) + 0.45 * (1 - q)); }; for (let k = 0; k < N; k++) { const a = -w + (2 * w * k) / N, b = a + (2 * w) / N, ya = y0(a), yb = y0(b), ta = Math.max(ya, f(a)), tb = Math.max(yb, f(b)), U = (u) => (MK.dal + 0.06 + (0.88 * (u + w)) / (2 * w)) / KM; Y("mhOyma").dort(M(a, ya, d), M(b, yb, d), M(b, tb, d), M(a, ta, d), [U(a), ya, U(b), yb, U(b), tb, U(a), ta], kar(TAS[4], 1.15)); sl.dort(M(a, ya, d - 0.1), M(b, yb, d - 0.1), M(b, yb, d), M(a, ya, d), [0, 0, 0.01, 0, 0.01, 0.03, 0, 0.03], kar(z, 0.5)); } }
    // Mermer sütunce: kaideli, başlıklı, pahlı
    { const mr = MER[2], y = Y("mhMermer"), m = Dp - 0.075, kt = (h0, h1, q0, q1) => { const F = (q) => [[-q, m + q], [q, m + q], [q, m - q], [-q, m - q]]; const A = F(q0), B2 = F(q1); for (let k = 0; k < 4; k++) { const a = A[k], b = A[(k + 1) % 4], c = B2[(k + 1) % 4], d = B2[k]; y.dort(M(a[0], h0, a[1]), M(b[0], h0, b[1]), M(c[0], h1, c[1]), M(d[0], h1, d[1]), [0, h0 / 4, q0 / 2, h0 / 4, q0 / 2, h1 / 4, 0, h1 / 4], kar(mr, 1.12)); } }; kt(2.44, 2.5, 0.062, 0.062); kt(2.5, 2.545, 0.062, 0.036); kt(2.545, 2.86, 0.036, 0.036); kt(2.86, 2.885, 0.036, 0.055); kt(2.885, 2.91, 0.055, 0.055); kt(2.91, 2.925, 0.044, 0.044); kt(2.925, 2.985, 0.066, 0.07); }
    q4("mhKara", M, -w, w, 2.44, 3.32, d1 + 0.01, [1, 1, 1]); for (const [a, b] of [[-w, -w + 0.035], [-0.02, 0.02], [w - 0.035, w]]) q4("mhAhsap", M, a, b, 2.44, 3.3, d1 + 0.03, [1, 1, 1]);
    // Sivri alınlık çerçevesi
    const u = 0.33; oy(M, [[u + 0.03, 2.93], ...sivYol(u, 3.0, 0.45, 9)].concat([[-u - 0.03, 2.93]]), 0.105, Dp + 0.03, "dal", kar(TAS[2], 1.22)); profil(sl, M, [[u + 0.03, 2.93], ...sivYol(u, 3.0, 0.45, 9), [-u - 0.03, 2.93]], [[0, Dp, 0.55], [0, Dp + 0.03, 1]], TAS[1]);
  }

  /* ================= Yüzleri ve köşe sütuncelerini birlikte dolanan silme ================= */
  // K: [[d, h, ton, serit]..]; köşede sütuncenin çevresinde yuvarlak döner
  function tur(ad, K, renkF, kes = 0) {
    const n = S.cep ? 10 : 16, uz = SW / 2; for (let i = 0; i < 8; i++) { const M = yuzM(i), a0 = A0 + i * 45 * DR, vy = a0 + 22.5 * DR, R = AP / Math.cos(22.5 * DR), v = yon(vy), V = [C[0] + v[0] * R, C[1] + v[1] * R], z = renkF(i);
      for (let k = 1; k < K.length; k++) { const p = K[k - 1], q = K[k], t = q[2] ?? 1, sr = q[3], al = (d) => Math.acos(Math.min(1, d / (RS + d))), c = kar(z, t), up = (d) => SW - (RS + d) * Math.sin(al(d)), U0 = sr !== undefined ? (MK[sr] + 0.02) / KM : 0, U1 = sr !== undefined ? (MK[sr] + 0.98) / KM : 0, l4 = 4 * Math.max(0.05, q[1] - p[1]), uv = (s0, s1) => (sr !== undefined ? [U0, s0 / l4, U0, s1 / l4, U1, s1 / l4, U1, s0 / l4] : [s0 / 4, p[1] / 4, s1 / 4, p[1] / 4, s1 / 4, (q[1] + Math.abs(q[0] - p[0])) / 4, s0 / 4, (q[1] + Math.abs(q[0] - p[0])) / 4]);
        const par = kes && i === 2 ? [[-1, -kes], [kes, 1]] : [[-1, 1]]; for (const [s0, s1] of par) { const A = (s, d) => (s === -1 ? -up(d) : s === 1 ? up(d) : s), nn = kes && i === 2 ? 1 : 3; for (let j = 0; j < nn; j++) { const L = (d, x) => A(s0, d) + ((A(s1, d) - A(s0, d)) * x) / nn; Y(ad).dort(M(L(p[0], j), p[1], p[0]), M(L(p[0], j + 1), p[1], p[0]), M(L(q[0], j + 1), q[1], q[0]), M(L(q[0], j), q[1], q[0]), uv(L(p[0], j) + uz * 2, L(p[0], j + 1) + uz * 2), kar(c, 0.96 + 0.08 * ((j + i) % 2))); } }
        // yay: komşu yüze doğru (saat yönünde artan açı, u azalır)
        const F = (j, d, h) => { const x = al(d), a = a0 - x + ((45 * DR + 2 * x) * j) / n, y = yon(a); return [V[0] + y[0] * (RS + d), V[1] + y[1] * (RS + d), G + h]; }, bo = (RS + (p[0] + q[0]) / 2) * (45 * DR + 2 * al((p[0] + q[0]) / 2)); ag(Y(ad), (j, m) => F(n - j, ...(m ? q : p)), n, 1, c, (j, m) => { const s = (j / n) * bo; return sr !== undefined ? [m ? U1 : U0, s / l4] : [s / 4, (m ? q : p)[1] / 4]; }); } }
  }
  function koseler() {
    // Alt silme: sütunce kaideleri çan biçiminde döner
    const kc = (i) => kar(TAS[(i * 3 + 2) % 7], 1.02); tur("mhSilme", [[0.24, 0], [0.24, 0.13, 0.85], [0.215, 0.145, 0.6], [0.19, 0.2, 0.95], [0.155, 0.27, 1], [0.15, 0.285, 0.5], [0.175, 0.3, 0.9], [0.18, 0.325, 1.05], [0.165, 0.35, 0.9], [0.1, 0.36, 0.55], [0.06, 0.42, 0.95], [0.03, 0.485, 1], [0.0, 0.495, 0.7]], kc, 0.62);
    for (let i = 0; i < 8; i++) { const vy = A0 + (i + 0.5) * 45 * DR, R = AP / Math.cos(22.5 * DR), v = yon(vy), V = [C[0] + v[0] * R, C[1] + v[1] * R], M = silM(V, vy, RS, G), sl = Y("mhSilme"), yarim = RS * 2.02, k = i === 0 ? "anahtar" : "yildiz", nn = S.cep ? 6 : 9;
      for (const e2 of [0, 1]) { const u0 = e2 ? 0 : -yarim, U = (j) => (MK[k] + 0.012 + (0.976 * j) / nn) / KM; for (let b = 0; b < 7; b++) { const h0 = 0.49 + b * 0.6, h1b = h0 + 0.594, z = kar(TAS[(b * 3 + i * 2) % 7], 1.2 + 0.1 * Math.sin(b * 5 + i)); ag(Y("mhOyma"), (j, m) => M(u0 + (yarim * j) / nn, m ? h1b : h0, i === 0 ? 0.02 : 0), nn, 1, z, (j, m) => [U(j), (m ? h1b : h0) / (4 * yarim)]); } ag(Y("mhOyma"), (j, m) => M(u0 + (yarim * j) / nn, m ? 5.17 : 4.71, 0.012), nn, 1, kar(TAS[4], 1.15), (j, m) => [(MK.dal + 0.03 + (0.94 * j) / nn) / KM, (m ? 5.17 : 4.71) / (4 * yarim)]); }
      ag(sl, (j, m) => M(-yarim + (yarim * j) / nn, [4.685, 4.69, 4.705, 4.712][m], [0, 0.028, 0.028, 0.01][m]), 2 * nn, 3, TAS[2]);
      // Mukarnas başlık
      gozler(ag, sl, M, -yarim, yarim, 0.2, 5.17, 5.36, 0.0, 0.07, () => ts(1.12), { ek: 0.03, w: 0.86, n: N0, m: M0, dilim: 1.6 }); gozler(ag, sl, M, -yarim * 0.98, yarim * 0.98, 0.2, 5.36, 5.64, 0.07, 0.2, () => ts(1.12), { ek: 0.06, w: 0.86, n: N0, m: M0 }); for (let q = 0; q < 5; q++) yaprak(sl, M, (q - 2) * 0.195, 5.37, 5.6, 0.05, 0.065, ts(1.1));
    }
  }
  function sacak() { tur("mhSilme", [[0.1, 5.635], [0.2, 5.64, 0.6], [0.215, 5.66, 1], [0.25, 5.7, 1.05], [0.262, 5.73, 0.9], [0.24, 5.742, 0.45], [0.255, 5.752, 0.8]], (i) => kar(TAS[(i * 5) % 7], 0.96)); tur("mhOyma", [[0.262, 5.752], [0.262, 5.885, 1, "zincir"]], () => kar(TAS[2], 1.12)); tur("mhSilme", [[0.262, 5.885], [0.3, 5.892, 0.55], [0.325, 5.915, 1], [0.33, 5.95, 1.05], [0.32, 5.985, 1], [0.29, 6.0, 1.05], [0.0, 6.02, 1.1]], (i) => kar(TAS[(i * 2 + 1) % 7], 0.98)); }

  /* ================= Taş külâh ================= */
  function kulah() {
    const q = AP + 0.24, HS = MH.HS, HT = MH.HT, L = Math.hypot(q, HT - HS), cs = q / L, sn = (HT - HS) / L, N = 20, H = Array.from({ length: N + 1 }, (_, k) => (L * 0.992 * k) / N);
    for (let i = 0; i < 8; i++) { const nn = yon(A0 + i * 45 * DR), t = [-nn[1], nn[0]], M = (u, s, d = 0) => { const e2 = q - s * cs + d * sn, k = e2 > 0.02 ? e2 / Math.max(0.02, q - s * cs) : 1; return [C[0] + nn[0] * e2 + t[0] * u * k, C[1] + nn[1] * e2 + t[1] * u * k, G + HS + s * sn + d * cs]; }; tasDuvar(Y("mhTas"), M, H, (s) => { const a = (q - s * cs) * T22; return [-a, a]; }, { r, en: [0.45, 1.0], g: 0.003, gu: 0.003, dd: 0.008, renk: (j, z) => kar(z() < 0.1 ? sec(TAS, z) : sec(KUL, z), (0.86 + z() * 0.14) * (j < 3 ? 0.93 : 1)) }); }
    // Köşelerdeki küçük konik kabarıklar
    for (let i = 0; i < 8; i++) { const v = yon(A0 + (i + 0.5) * 45 * DR), R = AP / Math.cos(22.5 * DR); S.torna("mhSilme", [C[0] + v[0] * R, C[1] + v[1] * R], [[0.52, G + HS + 0.015], [0.34, G + HS + 0.2], [0.02, G + HS + 0.62]], 16, kar(KUL[1], 0.94)); }
    S.torna("mhTas", C, [[0.07, G + HT - 0.12], [0.05, G + HT - 0.02], [0.005, G + HT + 0.03]], 8, KUL[0]);
  }
  return o;
}
