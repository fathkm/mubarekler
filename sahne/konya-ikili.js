// KALENDER BABA ve KESİKBAŞ (Konya, Beşyol; Ankara yolunun başı): aynı parktaki iki sekizgen kümbet tek sahnede. Kayıttan açılan türbe ortaya gelir.
// Dayanak: Dosseman'ın Commons'taki beş fotoğrafı (2008, CC BY-SA 4.0). Ölçüler, tuğla sırası boyu (A. A. Yasa, Vakıflar Dergisi 45) fotoğrafta sayılarak ve mercek bilgisinden çıkarıldı.
// Yer: tuğla kümbet haritadaki sınırdan (OSM), taş-tuğla kümbet Vikiveri noktasından; aradaki 84 m, 3964 numaralı fotoğraftaki görünen genişlikle uyuşur. Yönler gölge ve bakış açısından kestirildi.
// ADLAR: Commons ve Vikiveri taş-tuğla olanı Kalender Baba, tuğla olanı Kesikbaş sayar; OSM tuğla olana Kalender Baba der. Kesin değildir.
// h: A için çukur avlunun, B için gövdenin oturduğu döşemeden metre. u: dışarıdan bakana göre sağ, d: dışa.
import { renk, B } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { kemerN, yum } from "./bursa-ortak.js";
import { tasDuvar, profil, duzM } from "./uc-kumbetler-orgu.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { gozler } from "./hudavend-hatun-oyma.js";
import { kiMalzeme, A, KB, R, kar } from "./konya-ikili-doku.js";
import { kiCevre } from "./konya-ikili-cevre.js";
import { cevre30, YES } from "./cevre30.js";
import { renkAyar } from "./renk31.js";

const PI = Math.PI, T8 = Math.tan(PI / 8), an = (d) => (d * PI) / 180;
// Sivri kemerin u'daki yüksekliği (kemerN ile aynı eğri)
const kf = (W, H, y) => (u) => { const s = Math.min(1, Math.abs(u) / W); return y + H * (0.66 * Math.sqrt(Math.max(0, 1 - s ** 2.6)) + 0.34 * (1 - s)); };
// Kapının geniş kemeri: yarım daireye çok yakın, tepesi hafif sivri
const yarK = (W, H, y) => (u) => { const s = Math.min(1, Math.abs(u) / W); return y + H * (0.95 * Math.sqrt(Math.max(0, 1 - s * s)) + 0.05 * (1 - s)); };
const yarN = (W, H, y, n) => Array.from({ length: n + 1 }, (_, i) => { const u = -W * Math.cos((PI * i) / n); return [u, yarK(W, H, y)(u)]; });
// Üç kademeli dilimli niş ağzı (mukarnaslı kapı)
const nisUst = (u) => { const a = Math.abs(u), k = (x0, x1, h, H) => h + H * Math.sqrt(Math.max(0, 1 - ((a - x0) / (x1 - x0)) ** 2)); return A.ES + (a <= 0.21 ? k(0, 0.21, 2.6, 0.24) : a <= 0.37 ? k(0.21, 0.37, 2.34, 0.17) : k(0.37, 0.5, 2.06, 0.16)); };

export function konyaIkili(S, odak) {
  const kay = S.t?.kay || [0, 0], D = (x, y) => [x - kay[0], y - kay[1]], K = (x, y) => D(x - 47.7, y - 69.3); // D: sahne ekseni, K: tuğla kümbet ortada
  const CA = D(...A.C), CB = D(...KB.C), GA = S.ham(...CA) + 0.05 - A.CUK, GB = S.ham(...CB) + 0.12, r = rasgele(1318);
  const nA = [Math.sin(A.az), Math.cos(A.az)], tA = [-nA[1], nA[0]], nB = [Math.sin(KB.az), Math.cos(KB.az)], tB = [-nB[1], nB[0]];
  const PA = (a, b) => [CA[0] + tA[0] * a + nA[0] * b, CA[1] + tA[1] * a + nA[1] * b], abA = (x, y) => { const X = x - CA[0], Y = y - CA[1]; return [X * tA[0] + Y * tA[1], X * nA[0] + Y * nA[1]]; };
  const PB = (a, b) => [CB[0] + tB[0] * a + nB[0] * b, CB[1] + tB[1] * a + nB[1] * b], abB = (x, y) => { const X = x - CB[0], Y = y - CB[1]; return [X * tB[0] + Y * tB[1], X * nB[0] + Y * nB[1]]; };
  const WA = (a, b, h) => [...PA(a, b), GA + h], WB = (a, b, h) => [...PB(a, b), GB + h], QA = (a0, a1, b0, b1) => [PA(a0, b0), PA(a1, b0), PA(a1, b1), PA(a0, b1)];
  const sek = (P, ap) => Array.from({ length: 8 }, (_, i) => { const t = PI / 8 + (i * PI) / 4, q = ap / Math.cos(PI / 8); return P(q * Math.sin(t), q * Math.cos(t)); });
  // Tuğla kümbetin arkasını saran çukur: ön (b>0) düzlük, arkada bahçe yüksektir. 1: arka yarı, 0: ön
  const arka = (a, b) => yum(0.36, 0.72, 0.5 - (0.5 * (b * 0.92 - a * 0.39)) / (Math.hypot(a, b) || 1)), ST = { a0: 3.4, a1: 5.4, L: 3.0 }; // ST: çukura inen basamaklar
  function yer(x, y, h) {
    const [a, b] = abA(x, y), g0 = GA + A.CUK; if (Math.abs(a) < 30 && Math.abs(b) < 34) {
      if (a > ST.a0 && a < ST.a1 && b >= A.b1 && b < A.b1 + ST.L) return GA + (A.CUK * (b - A.b1)) / ST.L - 0.12;
      const d = Math.max(A.a0 - a, a - A.a1, A.b0 - b, b - A.b1); if (d < 0.08) return GA; if (d < 0.48) return GA + (A.CUK * (d - 0.08)) / 0.4; return g0 + (h - g0) * yum(4, 16, d); }
    const [p, q] = abB(x, y), m = Math.hypot(p, q); if (m > 32) return h; const w = arka(p, q), dis = GB - KB.ALT + (KB.UST + KB.ALT) * w; if (m < KB.AP) return GB; const ic = GB - KB.ALT * (1 - w), z = m < KB.HR + 0.05 ? ic : m < KB.HR + 0.45 ? ic + ((dis - ic) * (m - KB.HR - 0.05)) / 0.4 : dis; return z + (h - z) * yum(12, 30, m);
  }
  let kat = 0; const sekUz = (a, b) => Math.max(Math.abs(a), Math.abs(b), (Math.abs(a) + Math.abs(b)) * Math.SQRT1_2);
  const serbest = (x, y) => {
    const [a, b] = abA(x, y); kat = S.h(x, y); if (a > A.a0 - 0.9 && a < A.a1 + 0.9 && b > A.b0 - 0.9 && b < A.b1 + 0.9) {
      if (a > ST.a0 + 0.2 && a < ST.a1 - 0.2 && b > A.b1 - 1) return true; if (a < A.a0 + 0.35 || a > A.a1 - 0.35 || b < A.b0 + 0.35 || b > A.b1 - 0.35) return false; const m = Math.abs(a);
      if (b > A.ON + 0.1 && b < A.ON + 5.3 && m > 2.4 && m < 3.7) return false; if (b > A.ON + 0.05 && b < A.ON + 0.85) { if (m < 1.1) { kat = GA + A.ES - 0.05; return b > A.ON + 0.25; } if (m < 2.7) { kat = GA + (A.ES - 0.05) * Math.max(0, 1 - (m - 1.1) / 1.6); return true; } } return !(m < 4.5 && b > -4.75 && b < A.ON + 0.3); }
    const [p, q] = abB(x, y), m = sekUz(p, q); if (m < 9) { if (m < KB.AP + 1.5) kat = Math.max(kat, GB - (m > KB.AP + 1 ? 0.15 : 0)); if (m < KB.AP + 0.4) return false; const c = Math.hypot(p, q); if (arka(p, q) > 0.25 && c > KB.HR - 0.4 && c < KB.HR + 0.8) return false; return true; } return undefined;
  };
  const o = {
    A, KB, kay, D, K, CA, CB, GA, GB, PA, PB, WA, WB, QA, abA, abB, nA, tA, nB, tB, ST, arka, r, serbest, yer, get icKat() { return kat; }, get cep() { return !!S.cep; },
    yama: { m: K(24, 34.6), y: 49 }, T: PA, odakta: "kalender-baba", dolu: [[[3, 36], [29.1, 59.8], [14, 75], [-12, 48]].map((q) => K(...q)), QA(-4.05, 4.05, -4.3, A.ON), sek(PB, KB.AP)], engeller: [], vakit: "ogle", insanOto: 0,
    merkez: CA, yari: 7, on: nA, tepe: A.TEP, bakis: { u: [-0.74, -0.67], e: 0.24, d: 17 }, yuru: [...PA(4.4, 12.4), ...PA(0, 4)],
    sil: (b) => { const x = b.m[0] + kay[0], y = b.m[1] + kay[1]; return /Kalender Baba|Kesikba/.test(b.ad || "") || Math.hypot(x - A.C[0], y - A.C[1]) < 13 || Math.hypot(x - KB.C[0], y - KB.C[1]) < 9 || (x > -52 && x < -26 && y > -27 && y < 2) || (b.ek && x > -75 && x < -48 && y > -40 && y < -18); }, // son iki bölge: lokanta ve haritaya sonradan eklenmiş eski yapı
    icMalzeme: () => kiMalzeme(S.cep)
  };
  o.alan = [
    ["cim", [[-27, -28], [18, -31], [33, -3], [40, 15], [10, 19], [-21, 22], [-36, 3]].map((q) => K(...q))], ["cim", [[13, 28], [46, 23], [57, 60], [58, 82], [38, 84], [34, 60]].map((q) => K(...q))],
    ["kaldirimZ", [[7.6, 5], [8.8, 2], [24, 17], [30, 22], [41, 51], [38.4, 52.4], [27.4, 24.5], [21.6, 19.4]].map((q) => K(...q))], ["kaldirimZ", [[5, -7.4], [7.2, -8.4], [9.2, -1], [7.8, 5], [5.4, 7.6]].map((q) => K(...q))], ["kaldirimZ", [[8.6, -4.4], [35.5, -9], [36.2, -6.6], [9.2, -2]].map((q) => K(...q))],
    ["tasZ", [[2, 28], [13, 28], [33, 60], [36, 74], [30, 76], [24, 62], [6, 38]].map((q) => K(...q))], ["kaldirimZ", Array.from({ length: 40 }, (_, i) => PB(8.15 * Math.sin((i * PI) / 20), 8.15 * Math.cos((i * PI) / 20)))], ["kaldirimZ", QA(A.a0 - 0.6, A.a1 + 0.6, A.b0 - 0.6, A.b1 + 0.6)], ["kaldirimZ", QA(-1.5, 6, A.b1, A.b1 + 6)]
  ];
  o.agac = [["cam", 1.5, 26, 1.25], ["cam", 4.6, 29.5, 1.15], ["cam", 31, 46, 0.5], ["cam", 36.5, 44, 0.62], ["cinar", 54, 78, 0.8], ["cinar", 55.5, 58, 0.75], ["cinar", 36, 83, 0.9], ["cinar", 46, 85, 0.85], ["cinar", 1, -17, 0.95], ["cinar", 4, 13.5, 0.72], ["cinar", -17, 9, 0.8], ["cam", 13.5, -15, 0.6], ["cinar", 29, -14, 0.8], ["cinar", 34, 8, 0.75]].map(([t, x, y, s]) => [t, ...K(x, y), s]);
  o.insan = () => (o.odakta === "kesikbas" ? [[...PB(1.9, 7.2), S.h(...PB(1.9, 7.2)), PB(0, 3), "dua", S.cep ? "ceketli" : "amca", 1], [...PB(5.6, 7.4), S.h(...PB(5.6, 7.4)), PB(0, 1), "bagli", "hanim"]] : [[...PA(-1.9, 10.4), GA, PA(0, 4), "dua", S.cep ? "ceketli" : "amca", 1], [...PA(-2.4, 9.3), GA, PA(0, 4), "dua", "hanim"]]);
  o.yap = () => { if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => { const [X, Y] = [x + kay[0], y + kay[1]]; if (X > -30 && X < 58 && Y > -30 && Y < 84) return false; const [a, b] = abA(x, y), c = abB(x, y); return !(Math.abs(a) < 12 && b > -11 && b < 20) && Math.hypot(...c) > 13; }); if (S.serpistir) { const eski = S.serpistir, el = new Set(o.agac.map((q) => q[1] + "_" + q[2])), uz = ([x, y]) => { const X = x + kay[0], Y = y + kay[1]; return !(X > -30 && X < 58 && Y > -30 && Y < 84); }; // parktaki ağaç ve fenerler yalnız fotoğraftan
      S.serpistir = function (b) { const d = eski.call(this, b); for (const k of ["cinar", "servi", "cam"]) if (d.agac?.[k]) d.agac[k] = d.agac[k].filter((q) => el.has(q[0] + "_" + q[1]) || uz(q)); if (d.lamba) d.lamba = d.lamba.filter(uz); if (d.yeni) d.yeni = d.yeni.filter(uz); return d; }; }
    kumbetA(); kumbetB(); kiCevre(S, o, { kutu, serit, yanlar, kar }); };

  /* ================= Ortak örgü araçları ================= */
  const Y = (ad) => S.b(ad), sec = (L, z = r) => L[(z() * L.length) | 0], sirala = (h0, h1, s) => { const n = Math.max(1, Math.round((h1 - h0) / s)); return Array.from({ length: n + 1 }, (_, i) => h0 + ((h1 - h0) * i) / n); };
  const ince = (t) => !S.cep && o.odakta === t; // yalnız ortadaki kümbetin tuğlaları tek tek örülür; öteki 84 m uzaktadır
  function tugla(t, M, h0, h1, U, { delik = [], L, dz, s, en = [0.17, 0.25], ton = () => 1, g = 0.01 }) {
    if (!ince(t)) { const o2 = L.reduce((a, c) => a.map((v, i) => v + c[i] / L.length), [0, 0, 0]); const HH = sirala(h0, h1, 0.5); tasDuvar(Y("kiOrgu"), M, HH, U, { r: () => 0.5, en: (j) => { const [a, b] = U(HH[j] + 1e-3), w = Math.min(0.8, Math.max(0.02, b - a)); return [w, w]; }, /* dar şeritler de dolsun */ g: 0, gu: 0, dd: 0.02, delik, renk: (j, z, u, h) => kar(o2, 1.12 * ton(u, h)) }); return; }
    tasDuvar(Y("kiTugla"), M, sirala(h0, h1, s), U, { r, en, g, gu: 0.006, dd: 0.016, delik, derz: dz, kal: () => (r() - 0.5) * 0.011, renk: (j, z, u, h) => kar(sec(L, z), (0.92 + z() * 0.16) * ton(u, h)) });
  }
  // Kemeri çeviren, ışınsal dizili tuğlalar
  function kemerTugla(M, W, H, y, en, L, d = 0.016, ad = "kiTugla") { const p = kemerN(W, H, y, 60), q = kemerN(W + en, H + en, y, 60), Z = [0]; for (let i = 1; i <= 60; i++) Z.push(Z[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1])); const n = Math.round(Z[60] / 0.075), at = (P, s) => { let i = 1; while (i < 60 && Z[i] < s) i++; const k = (s - Z[i - 1]) / (Z[i] - Z[i - 1]); return [0, 1].map((e) => P[i - 1][e] + (P[i][e] - P[i - 1][e]) * k); };
    for (let i = 0; i < n; i++) { const s0 = (Z[60] * (i + 0.1)) / n, s1 = (Z[60] * (i + 0.9)) / n, k = [at(p, s0), at(q, s0), at(q, s1), at(p, s1)], c = kar(sec(L), 0.88 + r() * 0.2), V = k.map(([a, b]) => M(a, b, d)), N = k.map(([a, b]) => M(a, b, -0.02)), uv = [0, 0, 0.05, 0, 0.05, 0.02, 0, 0.02]; Y(ad).dort(V[3], V[2], V[1], V[0], uv, c); for (let j = 0; j < 4; j++) { const e = (j + 1) % 4; Y(ad).dort(N[j], N[e], V[e], V[j], uv, kar(c, 0.6)); } } }
  // Dik sütunlar halinde yüzey: alt(u), ust(u) arası; uv metreye bağlı
  function serit(ad, M, u0, u1, alt, ust, d, c = B, n = 12, uv = 0.25) { const f = (q) => (typeof q === "function" ? q : () => q), a = f(alt), b = f(ust), e = 1e-4; for (let i = 0; i < n; i++) { const p = u0 + ((u1 - u0) * i) / n, q = u0 + ((u1 - u0) * (i + 1)) / n, k = [a(p + e), a(q - e), b(q - e), b(p + e)]; if (k[2] <= k[1] && k[3] <= k[0]) continue; Y(ad).dort(M(p, k[0], d), M(q, k[1], d), M(q, Math.max(k[1], k[2]), d), M(p, Math.max(k[0], k[3]), d), [p * uv, k[0] * uv, q * uv, k[1] * uv, q * uv, k[2] * uv, p * uv, k[3] * uv], c); } }
  // Açıklığın yan yüzleri: yol boyunca d0'dan d1'e
  function yanlar(ad, M, yol, d0, d1, c) { let s = 0; for (let i = 1; i < yol.length; i++) { const a = yol[i - 1], b = yol[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); Y(ad).dort(M(...a, d0), M(...b, d0), M(...b, d1), M(...a, d1), [0, s / 4, 0, (s + l) / 4, (d0 - d1) / 4, (s + l) / 4, (d0 - d1) / 4, s / 4], c); s += l; } }
  // M düzleminde kutu: u ortası, alt kot, en, boy, d0..d1
  function kutu(ad, M, u, h, en, boy, d0, d1, c = B) { const p = M(u, 0, (d0 + d1) / 2), q = M(u + 1, 0, (d0 + d1) / 2); S.kutu(ad, [p[0], p[1]], [q[0] - p[0], q[1] - p[1]], M(u, h, 0)[2], en, Math.abs(d1 - d0), boy, c, 0.85); }
  // Sekizgen halka: kesit [[apotem, h]..]
  function halka(ad, C, az, g, kesit, c, uv = 0.25) { let v = 0; for (let i = 1; i < kesit.length; i++) { const [p, h] = kesit[i - 1], [q, k] = kesit[i], l = Math.hypot(q - p, k - h); for (let f = 0; f < 8; f++) { const M = duzM(C, az + (f * PI) / 4, 0, g); Y(ad).dort(M(-p * T8, h, p), M(p * T8, h, p), M(q * T8, k, q), M(-q * T8, k, q), [-p * T8 * uv, v, p * T8 * uv, v, q * T8 * uv, v + l * uv, -q * T8 * uv, v + l * uv], typeof c === "function" ? c(f) : c); } v += l * uv; } }
  // Tuğla külah: her yüz ayrı eğik düzlem, sıralar yatay
  function kulah(t, C, az, g, ap, h0, h1, L, dz, s, ton) { const E = Math.hypot(ap, h1 - h0), ca = ap / E, sa = (h1 - h0) / E; for (let f = 0; f < 8; f++) { const M0 = duzM(C, az + (f * PI) / 4, 0, g), M = (u, q, d = 0) => M0(u, h0 + q * sa + d * ca, ap - q * ca + d * sa); tugla(t, M, 0, E - 0.02, (q) => { const w = Math.max(0.004, (ap - q * ca) * T8); return [-w, w]; }, { L, dz, s, en: [0.2, 0.36], g: 0.007, ton: (u, q) => ton(f, u, q) }); } const T = [...C, g + h1]; cubuk(S, "kiDemir", [T[0], T[1], T[2] - 0.15], [T[0], T[1], T[2] + 0.5], 0.014, renk("#2c2a28"), 6); }

  /* ================= A: taş ve tuğla kümbet, mukarnaslı kapı ================= */
  function kumbetA() {
    const s = A.S / 2, bt = { L: R.tugA, dz: R.dzA, s: A.SR }, t = "kalender-baba", KI = [renk("#9a8773"), renk("#8f7c69"), renk("#a5927c")];
    // Kaide platformu
    for (const [p, q, L] of [[[-4.05, A.ON], [-4.05, -4.3], 9.2], [[-4.05, -4.3], [4.05, -4.3], 8.1], [[4.05, -4.3], [4.05, A.ON], 9.2], [[4.05, A.ON], [-4.05, A.ON], 8.1]]) { const n = [q[1] - p[1], -(q[0] - p[0])].map((v) => v / L), M = (u, h, d = 0) => WA((p[0] + q[0]) / 2 + ((q[0] - p[0]) / L) * u + n[0] * d, (p[1] + q[1]) / 2 + ((q[1] - p[1]) / L) * u + n[1] * d, h), I = (u, h, d) => M(-u, h, -d); void I; const W = WA(0, 0, 0), dis = Math.hypot(M(0, 0, 1)[0] - W[0], M(0, 0, 1)[1] - W[1]) > Math.hypot(M(0, 0, -1)[0] - W[0], M(0, 0, -1)[1] - W[1]) ? 1 : -1, N = (u, h, d = 0) => M(u, h, d * dis);
      for (const [x0, x1] of L < 9 && p[1] > 0 ? [[-L / 2, -3.3], [3.3, L / 2]] : [[-L / 2, L / 2]]) { serit("kiEski", N, x0, x1, -0.4, A.POD - 0.1, 0, [0.97, 0.95, 0.92], 6); kutu("kiBeyaz", N, (x0 + x1) / 2, A.POD - 0.1, x1 - x0 + 0.14, 0.1, -0.5, 0.07, R.beyaz[0]); } /* önde kapı çıkıntısı oturur */ for (const e of [-1, 1]) kutu("kiBeyaz", N, e * (L / 2 - 0.2), -0.2, 0.42, 0.62, -0.3, 0.015, R.beyaz[1]); }
    Y("kiBeyaz").duz(QA(-4, 4, -4.2, A.ON), null, GA + A.POD - 0.004, R.beyaz[3]);
    for (let k = 0; k < 8; k++) {
      const M = duzM(CA, A.az + (k * PI) / 4, A.AP, GA), y1 = k === 1, y7 = k === 7;
      if (k) { tasDuvar(Y("kiBeyaz"), M, [A.POD, A.TB], () => [-s - 0.012, s + 0.012], { r, en: [0.5, 1.1], g: 0.004, dd: 0.03, kal: () => 0.03, renk: (j, z) => kar(R.temB[(z() * 5) | 0], 0.92 + z() * 0.1) }); Y("kiBeyaz").dort(M(-s, A.TB, 0.03), M(s, A.TB, 0.03), M(s, A.TB, -0.05), M(-s, A.TB, -0.05), [0, 0, 0.7, 0, 0.7, 0.02, 0, 0.02], R.temB[2]); }
      if (!k) { serit("kiEski", M, -s, s, A.TB, A.SIL, 0, [0.84, 0.8, 0.75], 2); kutu("kiTas", M, 0, A.SIL - 0.03, A.S + 0.1, 0.1, -0.05, 0.07, renk("#a99a90")); }
      else if (y1 || y7) { // kapının iki yanındaki yüzler: taş örgü, dış köşede tuğla şerit
        const e = y1 ? -1 : 1, u0 = Math.min(e * s, e * (s - 0.36)), u1 = u0 + 0.36; tugla(t, M, A.TB, A.SIL, () => [u0, u1], { ...bt, ton: is });
        const v = y1 ? [u1, s] : [-s, u0]; tasDuvar(Y("kiTas"), M, sirala(A.TB, A.SIL, 0.196), () => v, { r, en: [0.24, 0.56], g: 0.024, gu: 0.022, dd: 0.034, kal: () => (r() - 0.3) * 0.024, derz: R.harcA, renk: (j, z, u, h) => kar(sec(z() < 0.72 ? R.kahve : R.sari, z), (0.9 + z() * 0.2) * is(u, h)) });
        profil(Y("kiTugla"), M, [[y1 ? u1 : u0, A.TB], [y1 ? u1 : u0, A.SIL]], [[-0.02, 0], [-0.02, 0.012], [0.02, 0.012], [0.02, 0]], kar(R.dzA, 0.8));
      } else { // kör kemerli yüzler
        const W = s - 0.37, H = 1.5, y0 = 3.72, d = -0.075, ust = kf(W, H, y0); tugla(t, M, A.TB, A.SIL, () => [-s, s], { ...bt, ton: is, delik: [{ u0: -W, u1: W, alt: A.TB, ust }] }); kemerTugla(M, W, H, y0, 0.17, R.tugA);
        const pw = 0.21, p0 = 4.2, p1 = 5.06; serit("kiPetek", M, -W, -pw, A.TB, ust, d, B, 8, 1 / 2.4); serit("kiPetek", M, pw, W, A.TB, ust, d, B, 8, 1 / 2.4); serit("kiPetek", M, -pw, pw, A.TB, p0, d, B, 1, 1 / 2.4); serit("kiPetek", M, -pw, pw, p1, ust, d, B, 4, 1 / 2.4);
        yanlar("kiTugla", M, [[-W, A.TB], ...kemerN(W, H, y0, 24), [W, A.TB]], 0, d, kar(R.tugA[1], 0.62)); Y("kiBeyaz").dort(M(-W, A.TB, 0), M(W, A.TB, 0), M(W, A.TB, d), M(-W, A.TB, d), [0, 0, 0.5, 0, 0.5, 0.02, 0, 0.02], R.temB[1]);
        const sw = 0.075, u2 = kf(sw, 0.09, 4.76); for (const [a, b, q, z] of [[-pw, -sw, p0, p1], [sw, pw, p0, p1], [-sw, sw, p0, 4.3], [-sw, sw, u2, p1]]) serit("kiBeyaz", M, a, b, q, z, -0.02, R.beyaz[2], 4); yanlar("kiBeyaz", M, [[-pw, p0], [-pw, p1], [pw, p1], [pw, p0], [-pw, p0]], -0.02, d, kar(R.beyaz[3], 0.7)); yanlar("kiBeyaz", M, [[-sw, 4.3], ...kemerN(sw, 0.09, 4.76, 8), [sw, 4.3]], -0.02, -0.3, kar(R.beyaz[3], 0.5)); serit("kiKara", M, -sw - 0.02, sw + 0.02, 4.28, 4.9, -0.28, B, 1);
      }
      tugla(t, M, A.SIL, A.FR, () => [-s, s], { ...bt, ton: is }); Y("kiKusak").dort(M(-s, A.FR, 0.004), M(s, A.FR, 0.004), M(s, A.SAC, 0.004), M(-s, A.SAC, 0.004), [0, 0, 1, 0, 1, 1, 0, 1], [1.08, 1.05, 1.02]);
    }
    halka("kiTugla", CA, A.az, GA, [[A.AP, A.SAC - 0.02], [A.AP + 0.1, A.SAC], [A.AP + 0.1, A.SAC + 0.05], [A.AP + 0.14, A.SAC + 0.055], [A.AP + 0.14, A.SAC + 0.11], [A.AP + 0.05, A.SAC + 0.14]], () => kar(sec(KI), 0.95));
    kulah(t, CA, A.az, GA, A.AP + 0.1, A.SAC + 0.1, A.TEP, R.kulA, renk("#84705a"), 0.057, (f, u, q) => 0.93 + 0.1 * Math.sin(u * 2.1 + f * 1.7 + q) * Math.sin(q * 1.3 + f) - 0.12 * Math.max(0, Math.sin(q * 0.9 + f * 2.3) - 0.72));
    kapiA();
  }
  // Tabana doğru is ve nem koyuluğu
  function is(u, h) { return 1 - 0.24 * Math.exp(-(((h - 2.35) / 0.55) ** 2)) * (0.7 + 0.3 * Math.sin(u * 5)); }

  function kapiA() {
    const M = duzM(CA, A.az, A.ON, GA), E = A.ES, GE = A.ON - A.AP, U1 = 2.35, U2 = 3.3, H1 = E + 3.55, H2 = E + 1.65, AW = 1.86, AH = 2.12, AY = E + 1.42, ust = yarK(AW, AH, AY), byz = (j, z) => kar(R.beyaz[(z() * 5) | 0], 0.93 + z() * 0.1), bz = { r, g: 0.007, gu: 0.006, dd: 0.022, kal: () => (r() - 0.5) * 0.012, renk: byz, en: [0.42, 0.95] };
    // Yeni kesme taştan kademeli duvar; ortası kemerin içi için boş
    const oyuk = [{ u0: -AW, u1: AW, alt: -1, ust }]; tasDuvar(Y("kiBeyaz"), M, sirala(0, H2, 0.31), () => [-U2, U2], { ...bz, delik: oyuk }); tasDuvar(Y("kiBeyaz"), M, sirala(H2, H1, 0.317), () => [-U1, U1], { ...bz, delik: oyuk });
    for (const e of [-1, 1]) { const N = (u) => (q, h, d = 0) => M(e * (u + d), h, -GE / 2 - q * e); tasDuvar(Y("kiBeyaz"), N(U2), sirala(A.POD, H2, 0.31), () => [-GE / 2, GE / 2], bz); tasDuvar(Y("kiBeyaz"), N(U1), sirala(H2, H1, 0.317), () => [-GE / 2, GE / 2], bz); kutu("kiBeyaz", M, e * 1.9, H1, 1.08, 0.1, -GE, 0.06, R.beyaz[2]); kutu("kiBeyaz", M, e * 2.85, H2, 1.04, 0.1, -GE, 0.06, R.beyaz[2]);
      for (const [u, h] of [[2.24, 3.12], [2.24, 2.56], [2.24, 2.02], [2.24, 1.42], [2.4, 0.84], [2.4, 0.34], [3.19, 1.2], [3.19, 0.72], [3.19, 0.22]]) kutu("kiBeyaz", M, e * u, E + h, 0.2, 0.25, 0, 0.2, kar(sec(R.beyaz), 1.02)); }
    // Kemerin içi: eski duvar, tepede yeni taş
    const nw = 0.5, cw = 0.42, cu = yarK(cw, 0.42, 0.9), YT = E + 2.72, eT = [0.98, 0.96, 0.92], dol = (u) => Math.min(YT, ust(u)); serit("kiEski", M, -AW, -nw, 0, dol, 0.004, eT, 14); serit("kiEski", M, nw, AW, 0, dol, 0.004, eT, 14); serit("kiEski", M, -nw, -cw, 0, E, 0.004, eT, 1); serit("kiEski", M, cw, nw, 0, E, 0.004, eT, 1); serit("kiEski", M, -cw, cw, cu, E, 0.004, eT, 10); serit("kiEski", M, -nw, nw, (u) => Math.min(YT, nisUst(u)), YT, 0.004, eT, 40);
    tasDuvar(Y("kiBeyaz"), M, sirala(YT, AY + AH + 0.02, 0.3), (h) => { let u = AW; while (u > 0.02 && ust(u) < h - 0.02) u -= 0.01; return [-u, u]; }, { ...bz, delik: [{ u0: -0.23, u1: 0.23, alt: YT - 1, ust: nisUst }] });
    { const p = yarN(AW, AH, AY, 21); profil(Y("kiBeyaz"), M, p, [[0, -0.06, 0.6], [0.03, 0.03, 0.85], [0.05, 0.03, 0.7], [0.07, 0.12, 0.95], [0.21, 0.13, 1.04], [0.23, 0.08, 0.7], [0.28, 0.08, 1.0], [0.28, -GE, 0.9]], (i) => kar(R.beyaz[(i * 3) % 5], 0.98 + (i % 2) * 0.05)); for (const e of [-1, 1]) Y("kiBeyaz").dort(M(e * AW, AY, -0.02), M(e * (AW + 0.28), AY, -0.02), M(e * (AW + 0.28), AY, 0.075), M(e * AW, AY, 0.075), [0, 0, 0.07, 0, 0.07, 0.02, 0, 0.02], kar(R.beyaz[1], 0.7)); }
    // Beyaz dikdörtgen çerçeve
    profil(Y("kiBeyaz"), M, [[-0.7, E + 0.5], [-0.7, E + 2.98], [0.7, E + 2.98], [0.7, E + 0.5]], [[0, 0, 0.6], [0, 0.03, 0.85], [0.045, 0.035, 0.95], [0.05, 0.06, 1], [0.13, 0.06, 1.04], [0.13, 0, 0.75]], R.beyaz[2]);
    // Niş: yanlar, arka duvar ve kapı kanadı
    const nd = -0.56, ts = renk("#c6ad8c"), nY = [[-nw, E]]; for (let i = 0; i <= 60; i++) { const u = -nw + (2 * nw * i) / 60; nY.push([u, nisUst(u)]); } nY.push([nw, E]); yanlar("kiTas", M, nY, 0.004, nd, kar(ts, 0.86)); Y("kiBeyaz").dort(M(-nw, E, 0.02), M(nw, E, 0.02), M(nw, E, nd - 0.2), M(-nw, E, nd - 0.2), [0, 0, 0.25, 0, 0.25, 0.2, 0, 0.2], R.eski[4]);
    profil(Y("kiTas"), M, nY.slice(1, -1), [[0, 0.004, 0.8], [0, 0.02, 1], [0.03, 0.02, 1.05], [0.035, 0.004, 0.7]], ts);
    const kw = 0.43, ku = yarK(kw, 0.46, E + 1.06), kH = E + 1.66; serit("kiTas", M, -nw, -kw, E, kH, nd, kar(ts, 0.92), 1); serit("kiTas", M, kw, nw, E, kH, nd, kar(ts, 0.92), 1); serit("kiTas", M, -kw, kw, ku, kH, nd, kar(ts, 0.92), 16); yanlar("kiTas", M, [[-kw, E], ...yarN(kw, 0.46, E + 1.06, 20), [kw, E]], nd, nd - 0.16, kar(ts, 0.7)); profil(Y("kiTas"), M, [[-nw, kH], [nw, kH]], [[0, nd, 0.6], [0.03, nd + 0.07, 0.85], [0.08, nd + 0.08, 1.02], [0.1, nd, 0.8]], ts); kutu("kiTas", M, 0, kH - 0.03, 1, 0.03, nd - 0.02, nd + 0.04, kar(ts, 0.75));
    for (const e of [-1, 1]) { kutu("kiTas", M, e * 0.45, E, 0.14, 0.42, nd, 0.02, kar(R.eski[1], 1.02)); kutu("kiTas", M, e * 0.475, E + 1.0, 0.07, 0.09, nd, nd + 0.12, kar(ts, 0.85));
      const p = M(e * 0.56, 0, 0.02); S.torna("kiBeyaz", [p[0], p[1]], [[0.055, GA + E + 0.44], [0.055, GA + E + 0.5], [0.04, GA + E + 0.53], [0.034, GA + E + 0.56], [0.034, GA + E + 1.22], [0.05, GA + E + 1.27], [0.055, GA + E + 1.33], [0.01, GA + E + 1.335]], 10, R.beyaz[3]); }
    // Mukarnas: üç sıra göz ve tepede dilimli istiridye
    const mk = (i) => kar(ts, 1.12 + ((i * 7) % 5) * 0.03); gozler(ag, Y("kiTas"), M, -0.5, 0.5, 0.2, E + 1.75, E + 2.08, nd + 0.02, nd + 0.18, mk, { ek: 0.015, w: 0.97 }); gozler(ag, Y("kiTas"), M, -0.5, 0.5, 0.25, E + 2.05, E + 2.36, nd + 0.17, nd + 0.32, mk, { ek: 0.02, w: 0.97 }); gozler(ag, Y("kiTas"), M, -0.375, 0.375, 0.25, E + 2.33, E + 2.6, nd + 0.31, nd + 0.44, mk, { ek: 0.02, w: 0.97 }); // tepedeki istiridye: dipten açılan dokuz dilim
    ag(Y("kiTas"), (i, j) => { const t = PI * (1 - i / 54), q = j / 8, dl = 1 - 0.13 * Math.abs(Math.sin(t * 4.5)) * (0.3 + 0.7 * q), z = Math.sqrt(Math.max(0, 1 - q * q)); return M(0.225 * q * dl * Math.cos(t), E + 2.585 + 0.265 * q * dl * Math.sin(t), -0.01 - 0.2 * z); }, 54, 8, (i, j) => kar(ts, (0.72 + 0.42 * (j / 8)) * (0.7 + 0.42 * Math.abs(Math.sin((PI * (1 - i / 54)) * 4.5)))));
    { const q = M(0.04, 0, nd + 0.205); S.levha("33", [q[0], q[1]], nA, GA + E + 1.8, 0.1, 0.07, "#2c4fa3", "#eef2ff"); }
    { const d = nd - 0.13; serit("kiAhsap", M, -kw, kw, E, ku, d, kar(R.kapi, 0.75), 16); for (const e of [-1, 1]) { for (const [h, b] of [[0.08, 0.36], [0.52, 0.42], [1.02, 0.24]]) { kutu("kiAhsap", M, e * 0.215, E + h, 0.33, b, d, d + 0.018, R.kapi); kutu("kiAhsap", M, e * 0.215, E + h + 0.045, 0.23, b - 0.09, d, d + 0.03, kar(R.kapi, 1.25)); } } kutu("kiAhsap", M, 0, E, 0.035, 1.5, d, d + 0.035, kar(R.kapi, 0.9)); const p = M(0.05, 0, d + 0.03), q = M(0.05, 0, d + 0.08); cubuk(S, "kiDemir", [p[0], p[1], GA + E + 0.78], [q[0], q[1], GA + E + 0.78], 0.022, renk("#c9a24a"), 10); }
    // Alttaki mezar odasının demir kapısı
    yanlar("kiEski", M, [[-cw, 0], ...yarN(cw, 0.42, 0.9, 16), [cw, 0]], 0.004, -0.14, [0.7, 0.66, 0.6]); serit("kiDemir", M, -cw, cw, 0, cu, -0.12, renk("#1b1b1c"), 14); kutu("kiDemir", M, 0, 0.66, 0.8, 0.05, -0.12, -0.09, renk("#2b2b2c")); for (let i = -5; i <= 5; i++) kutu("kiDemir", M, i * 0.07, 0.7, 0.014, cu(i * 0.07) - 0.74, -0.12, -0.095, renk("#3a3a3b"));
    // Sahanlık, iki yana inen konsollu basamaklar
    const dz = 0.78, sh = E - 0.05; kutu("kiBeyaz", M, 0, sh - 0.24, 2.24, 0.24, 0, dz + 0.05, R.beyaz[2]); for (const e of [-1, 1]) { kutu("kiBeyaz", M, e * 0.78, 0, 0.64, sh - 0.24, 0, dz - 0.04, R.beyaz[3]); const ri = sh / 7; for (let i = 1; i < 7; i++) { const u = 1.12 + (i - 0.5) * 0.265, top = sh - ri * i; if (i < 3) kutu("kiBeyaz", M, e * (u - 0.09), top - 0.235, 0.45, 0.235, 0, dz, R.beyaz[i]); else kutu("kiBeyaz", M, e * u, 0, 0.265, top, 0, dz, R.beyaz[i % 5]); } }
    // Önde uzanan, beşik örtülü taş korkuluk duvarları
    for (const e of [-1, 1]) for (const [d0, d1, h] of [[0, 1.2, 1.74], [1.2, 2.15, 1.42], [2.15, 5.1, 1.08]]) { const u = e * 3.03; kutu("kiEski", M, u, -0.3, 0.6, h + 0.3, d0, d1, [0.97, 0.95, 0.92]); const V = (a, q, z) => M(u + a, h + z, q), w = 0.38, D0 = d0 ? d0 - 0.05 : 0, D1 = d1 + 0.06, n = Math.max(1, Math.round((D1 - D0) / 0.55)); for (let i = 0; i < n; i++) { const p = D0 + ((D1 - D0) * i) / n + (i ? 0.003 : 0), q = D0 + ((D1 - D0) * (i + 1)) / n, c = R.beyaz[(i * 2 + (e > 0)) % 5], uv = [p / 4, 0, q / 4, 0, q / 4, 0.1, p / 4, 0.1]; for (const s of [-1, 1]) { Y("kiBeyaz").dort(V(s * w, p, 0.09), V(s * w, q, 0.09), V(0, q, 0.29), V(0, p, 0.29), uv, c); Y("kiBeyaz").dort(V(s * w, p, 0), V(s * w, q, 0), V(s * w, q, 0.09), V(s * w, p, 0.09), uv, kar(c, 0.96)); } } for (const q of [D0, D1]) { Y("kiBeyaz").dort(V(-w, q, 0), V(w, q, 0), V(w, q, 0.09), V(-w, q, 0.09), [0, 0, 0.2, 0, 0.2, 0.02, 0, 0.02], R.beyaz[1]); Y("kiBeyaz").dort(V(-w, q, 0.09), V(w, q, 0.09), V(0, q, 0.29), V(0, q, 0.29), [0, 0, 0.2, 0, 0.1, 0.05, 0.1, 0.05], R.beyaz[1]); } Y("kiBeyaz").dort(V(-w, D0, 0), V(-w, D1, 0), V(w, D1, 0), V(w, D0, 0), [0, 0, 0.5, 0, 0.5, 0.2, 0, 0.2], kar(R.beyaz[3], 0.6)); }
  }

  /* ================= B: bütünüyle tuğla kümbet ================= */
  function kumbetB() {
    const s = KB.S / 2, t = "kesikbas", bt = { L: R.tugB, dz: R.dzB, s: KB.SR, en: [0.19, 0.26], g: 0.0125 }, W = KB.KW, H = 0.72, y0 = KB.KH - H, ku = kf(W, H, y0), wy = 5.12, ww = 0.135, wu = kf(ww, 0.15, 5.74), PU = [-0.53, 0.83];
    for (let k = 0; k < 8; k++) {
      const M = duzM(CB, KB.az + (k * PI) / 4, KB.AP, GB), pen = { u0: -ww, u1: ww, alt: wy, ust: wu }, dl = k === 0 ? [{ u0: -W, u1: W, alt: 0, ust: ku }, pen] : k === 5 ? [pen, { u0: PU[0], u1: PU[1], alt: 0, ust: () => 2.1 }] : [pen];
      tugla(t, M, k ? KB.TB : 0, KB.SAC, () => [-s, s], { ...bt, delik: dl }); kemerTugla(M, ww, 0.15, 5.74, 0.075, R.tugB, 0.01);
      yanlar("kiTugla", M, [[-ww, wy], ...kemerN(ww, 0.15, 5.74, 10), [ww, wy], [-ww, wy]], 0, -0.24, kar(R.tugB[1], 0.55)); serit("kiKara", M, -ww, ww, wy, wu, -0.2, B, 4); for (let i = 0; i < 12; i++) kutu("kiDuz", M, 0, wy + 0.03 + i * 0.056, 2 * ww - 0.03, 0.03, -0.19, -0.13, renk("#4a3128")); for (const e of [-1, 1]) kutu("kiDuz", M, e * (ww - 0.012), wy, 0.024, 0.64, -0.19, -0.11, renk("#4a3128")); kutu("kiDuz", M, 0, wy - 0.05, 0.36, 0.05, -0.1, 0.012, renk("#9d7c66"));
      if (k) { // kaba gözenekli beyaz taş taban
        tasDuvar(Y("kiTas"), M, k === 5 ? [0, 0.3, 0.55, 0.78] : [0, 0.78], () => [-s - 0.02, s + 0.02], { r, delik: k === 5 ? [{ u0: PU[0], u1: PU[1], alt: -1, ust: () => 3 }] : [], en: k === 5 ? [0.3, 0.7] : [0.7, 1.6], g: 0.004, dd: 0.02, kal: () => 0.045 + r() * 0.01, derz: renk("#a39a8b"), renk: (j, z) => kar(k === 5 && z() < 0.55 ? kar(sec(R.eski, z), 0.8) : R.temB[(z() * 5) | 0], 0.92 + z() * 0.12) }); for (const [x0, x1] of k === 5 ? [[-s, PU[0]], [PU[1], s]] : [[-s, s]]) { kutu("kiTas", M, (x0 + x1) / 2, 0.78, x1 - x0 + (k === 5 ? 0 : 0.06), 0.115, -0.05, 0.075, R.temB[2]); Y("kiTas").dort(M(x0, 0.895, 0.075), M(x1, 0.895, 0.075), M(x1, 0.93, 0), M(x0, 0.93, 0), [0, 0, 0.8, 0, 0.8, 0.02, 0, 0.02], R.temB[0]); }
      } else for (const e of [-1, 1]) { kutu("kiTas", M, e * (s - 0.09), 0, 0.2, 0.86, -0.05, 0.04, kar(R.temB[3], 0.92)); kutu("kiTas", M, e * (s - 0.1), 0.86, 0.25, 0.09, -0.05, 0.065, R.temB[1]); kutu("kiTas", M, e * (s - 0.085), 0.95, 0.18, 1.12, -0.05, 0.02, kar(R.tugB[3], 0.95)); }
      if (k === 5) { Y("kiDevsir").dort(M(PU[0], 0, 0.006), M(PU[1], 0, 0.006), M(PU[1], 2.1, 0.006), M(PU[0], 2.1, 0.006), [0, 0, 1, 0, 1, 1, 0, 1], [1.05, 1.03, 1]); }
      if (k === 1) kutu("kiTas", M, s - 0.09, 0.95, 0.18, 1.12, -0.05, 0.02, kar(R.tugB[3], 0.95)); if (k === 7) kutu("kiTas", M, -s + 0.09, 0.95, 0.18, 1.12, -0.05, 0.02, kar(R.tugB[3], 0.92));
    }
    halka("kiTas", CB, KB.az, GB, [[KB.AP, KB.SAC - 0.04], [KB.AP + 0.09, KB.SAC], [KB.AP + 0.13, KB.SAC + 0.05], [KB.AP + 0.13, KB.SAC + 0.17], [KB.AP + 0.06, KB.SAC + 0.2]], (f) => kar(renk("#b7a48c"), 0.96 + (f % 3) * 0.03));
    kulah(t, CB, KB.az, GB, KB.AP + 0.12, KB.SAC + 0.16, KB.TEP, R.kulB, renk("#b59f7e"), 0.062, (f, u, q) => 1 + 0.04 * Math.sin(q * 1.7 + f * 2 + u));
    // Kapı: sivri tuğla kemer, içeride koyu cam üzerine kıvrımlı demir çubuklar
    const M = duzM(CB, KB.az, KB.AP, GB), d = -0.34, DM = renk("#3f3732"); kemerTugla(M, W, H, y0, 0.17, R.tugB, 0.014); for (const e of [-1, 1]) tugla(t, (u, h, z = 0) => M(e * (W + 0.001), h, z - 0.17 - u * -e), 0, y0, () => [-0.17, 0.17], { ...bt, ton: () => 0.8 }); yanlar("kiTugla", M, kemerN(W, H, y0, 24), 0, d, kar(R.tugB[1], 0.66)); serit("kiDuz", M, -W, W, 0, ku, d - 0.05, renk("#2b2724"), 18);
    for (const h of [0.02, 0.5, 1.12, 1.66, 2.1, 2.44]) kutu("kiDuz", M, 0, h, 2 * W, h > 2 && h < 2.2 ? 0.08 : 0.045, d - 0.02, d + 0.03, DM); for (const u of [-W + 0.03, 0, W - 0.03]) kutu("kiDuz", M, u, 0, u ? 0.055 : 0.08, u ? y0 : 2.1, d - 0.02, d + 0.035, DM); for (const e of [-1, 1]) kutu("kiDuz", M, e * 0.36, 0.06, 0.62, 0.44, d - 0.02, d + 0.01, kar(DM, 1.15));
    for (let i = -6; i <= 6; i++) { if (!i) continue; const u = i * 0.104, h1 = ku(u) - 0.02, n = Math.round((h1 - 0.52) / (S.cep ? 0.16 : 0.08)); for (let q = 0; q < n; q++) { const f = (z) => { const h = 0.52 + ((h1 - 0.52) * z) / n; return M(u + 0.012 * Math.sin(h * 9), h, d + 0.02); }; cubuk(S, "kiDuz", f(q), f(q + 1)  , 0.013, DM, 4); } }
    kutu("kiDuz", M, -W - 0.13, 1.72, 0.12, 0.08, -0.01, 0.012, renk("#3a4fb0"));
    // Önde iki basamaklı sekizgen taban
    halka("kiBeyaz", CB, KB.az, GB, [[KB.AP - 0.1, 0.004], [KB.AP + 1.0, 0.004], [KB.AP + 1.0, -0.15], [KB.AP + 1.35, -0.15], [KB.AP + 1.35, -0.5]], (f) => R.beyaz[f % 5]);
  }

  if (odak) Object.assign(o, odak(o));
  o.ziyaret ||= () => [
    { yol: [WA(-15, 13, 3.6), WA(-10.5, 11.6, 3.6), WA(-8.9, 9.6, 3.6)], bak: WA(-0.4, 1.4, 4.9), ad: "Kalender Baba Türbesi", yazi: "Beşyol'daki iki kümbetten taş ve tuğla karışık olanı. Kitabesi yoktur; yanındaki Kesikbaş ile adları kaynaklarda sık sık yer değiştirir. Burada fotoğrafların yayımlandığı adlandırmaya uyuldu." },
    { yol: [WA(4.4, 17.4, 3.6), WA(4.4, 16.2, 3.5), WA(4.4, 12.4, 1.7), WA(-0.4, 10.4, 1.7)], bak: WA(0, 4.9, 3.9), ad: "Kapı cephesi", yazi: "Geniş kemerin içindeki sararmış taşlar eski duvardan kalmadır; beyaz taşlar onarımda eklenmiştir. Kenarlardan dışarı taşan taş dişler de onarımın izidir." },
    { yol: [WA(0.9, 9.4, 1.65), WA(0.35, 7.6, 1.7)], bak: WA(0, 4.4, 3.95), ad: "Mukarnaslı niş", yazi: "Kapının üstünü sıra sıra küçük taş gözlerden oluşan mukarnas örter; en tepede istiridye kabuğu gibi dilimli bir yuva vardır. Niş ince beyaz bir çerçeve içindedir." },
    { yol: [WA(1.4, 8.6, 1.6), WA(0.5, 8.3, 1.62)], bak: WA(0, 4.8, 0.85), ad: "Mezar odasının kapısı", yazi: "Sahanlığın altındaki alçak demir kapı, bu tür kümbetlerde kabrin bulunduğu alt kata açılır. Üst kapıya iki yandan küçük merdivenlerle çıkılır." },
    { yol: [WA(4.4, 12.4, 1.65), WA(4.4, 17.4, 3.6), WA(-9.4, 15, 3.6), WA(-9.2, 3.4, 3.6), WA(-8.9, 0.2, 3.6)], bak: WA(-3.2, -0.6, 4.6), ad: "Kör kemerler", yazi: "Arka yüzlerde birer sivri kemer vardır. İçleri açık harca oturtulmuş kahverengi taşlarla petek gibi örülmüş, ortalarına mermer çerçeveli birer mazgal pencere açılmıştır." },
    { yol: [WA(-10.6, 6.8, 3.6), WA(-9.4, 7.6, 3.6)], bak: WA(-1.2, 1.4, 7.6), ad: "Saçak kuşağı ve külah", yazi: "Saçağın altını, harca gömülü küçük taşlarla bezeli bir kuşak dolanır. Üstte sekiz yüzlü sivri tuğla külah yükselir." }
  ];
  // Çevre (30. tur): yalnız fotoğraflarda görülen parçalar
  if (S.t?.id === "kesikbas") renkAyar(o, { kiTugla: [0.846, 0.938, 0.948] }); // 31. tur: fotoğraftan ölçülen renk
  return cevre30(S, o, (A) => {
    // Kesikbaş'ın önündeki gül bahçesi: pembe-kırmızı güller, gümüşî ibreli ve yuvarlak budanmış çalı
    if (S.t?.id === "kalender-baba") {
    // Kümbetin sağ arkasındaki koyu ağaçlar, alçak taş duvarların dibinde kuru ot
    for (const [x, y, H, R] of [[60.5, 66.5, 5.4, 1.9], [62.5, 72.5, 5.8, 2.0]]) A.fidan([x, y], { H, R, n: 3000, b: 0.12, K: YES.simsir }); for (const [x, y] of [[41.2, 66.2], [43.6, 73.6], [38.4, 62.6]]) A.kilic([x, y], { H: 0.2, n: 18, K: YES.kuru });
    }
    if (S.t?.id !== "kesikbas") return; const GL = ["#c2334f", "#d8607a", "#a82339"].map(A.renk), GM = ["#6f8676", "#7f9686", "#5d7465"].map(A.renk);
    for (const [x, y, R, H] of [[13.6, -5.7, 0.55, 1.0], [12.9, -1.3, 0.5, 0.9], [12.4, 1.2, 0.55, 1.05], [12.0, 5.6, 0.5, 0.95], [14.4, -3.2, 0.5, 0.85], [11.2, 8.4, 0.55, 1.0]]) A.cali([x, y], { R, H, n: 620, b: 0.06, cicek: GL, co: 0.07 });
    A.ladin([10.2, -10.4], { R: 1.25, H: 4.4, n: 1500, b: 0.11, govde: 0.3, K: GM }); A.top([11.8, -8.8], { R: 0.85, H: 1.5, n: 1100, b: 0.06, K: GM }); A.cit([[8.4, -8.6], [9.4, -5.2]], { w: 0.55, h: 0.7, sik: 260, b: 0.06 });
  });
}

/* Aynı sahne, tuğla kümbetten açılır */
export const KI_ODAK = {
  "kalender-baba": () => ({}),
  "kesikbas": (o) => { const { WB, PB, CB, nB } = o; return {
    odakta: "kesikbas", vakit: "sabah", merkez: CB, on: nB, tepe: KB.TEP, yari: 6, T: PB, bakis: { u: [0.985, 0.17], e: 0.05, d: 26 }, yuru: [...PB(-3.5, 14), ...PB(0, 4)],
    ziyaret: () => [
      { yol: [WB(-9, 21, 1.8), WB(-6, 16.5, 1.8), WB(-4.4, 14.2, 1.55)], bak: WB(0, 0, 6.2), ad: "Kesikbaş Türbesi", yazi: "Beşyol'daki iki kümbetten bütünüyle tuğla görüneni. Kitabesi yoktur, kimin yattığı bilinmez. Adı yanındaki Kalender Baba ile kaynaklarda sık sık yer değiştirir; haritalarda bu yapıya Kalender Baba da denir." },
      { yol: [WB(-1.4, 9.4, 1.4), WB(-0.5, 7.4, 1.35)], bak: WB(0, 3.9, 1.95), ad: "Kapı", yazi: "Sivri tuğla kemerli kapıya geniş taş bir sahanlıktan girilir. Kapı fotoğraflarda kapalıdır, içerisi görülmediği için ziyaret dışarıda sürer." },
      { yol: [WB(6.4, 7.2, 1.5), WB(6.8, 3.4, 1.4)], bak: WB(2.4, 1.2, 6), ad: "Tuğla gövde", yazi: "Taş tabanın üstünde sekiz yüz de tuğladır; her yüzün yukarısında kemerli küçük bir pencere vardır. Sivri külah da tuğlayla örülmüştür." },
      { yol: [WB(6.6, -2.4, 1.6), WB(4.6, -5.3, 1.55)], bak: WB(2.6, -2.9, 1.4), ad: "Devşirme taşlar", yazi: "Arka yüzlerden birinde tuğlanın arasına türlü eski taşlar örülmüştür. Aralarında oyma bir parça da vardır; üstündeki yazı seçilemediği için boş bırakıldı." },
      { yol: [WB(-1.2, -6.6, 1.65), WB(-4.6, -5.4, 1.6)], bak: [...o.PA(0, 0), o.GA + 6], ad: "Yandaki kümbet", yazi: "Türbenin arkasını yarım daire bir duvar sarar. Parkın öbür ucundaki kümbet Kalender Baba diye anılır; buradaki kalenderhaneden bugün yalnız bu iki türbenin kaldığı söylenir." }
    ] }; }
};
