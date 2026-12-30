// TERZİZADE AHMET EFENDİ TÜRBESİ (Manisa): sokağın ortasında duran, açık yeşil badanalı kare türbe; sekizgen kasnak, kiremit örtü, kapı üstünde oluklu sac sundurma, solunda çeşme.
// Dayanak: Commons'taki tek fotoğraf (Canercangul). Kamera ön yüz, kasnak, kapı ve sekiden çözüldü (sapma en çok 10 piksel); ölçek göz yüksekliğindendir, yaklaşıktır.
// Yer ve yön: kaynak türbeyi sokağın ortasında anlatıyor, haritada ise güney ucu kapalı bir sokak boşluğu ve çevresinde tek parça blok var. Kapı bu boşluğa, kuzeye kondu; fotoğrafta türbenin sağından süren sokak için blok ikiye ayrıldı.
// Tahminler: yan ve arka yüzler, örtünün üstü, iki yandaki evlerin biçimi. İçi görülmediği için çizilmedi.
// Çizilmeyenler: insanlar, minderler, ayakkabılar, lambalar, kablolar, duvardaki basılı ziyaret kâğıdı. Okunamayan bilgi levhası boş.
// Yerel eksen: ön yüzün sol köşesi; u bakanın sağı, d bakana doğru, h sokak kotundan.
import { yum } from "./bursa-ortak.js";
import { kar, PI } from "./cimcime-ortak.js";
import { eksen, sahneO, takimla } from "./sahabe-ortak.js";
import { arac } from "./bulut-b-ortak.js";
import { D4 } from "./vezir-ortak.js";
import { kutuK } from "./bulut-b9-ortak.js";
import { yatay } from "./bulut-b10-ortak.js";
import { cift, kiremitli } from "./bulut-b11-ortak.js";
import { dilim, levhaKoy, yerAg, binaP } from "./bulut-b12-ortak.js";
import { tzdMalzeme, R } from "./terzizade-ahmet-efendi-doku.js";

const AZ = 358, XK = -4.2, L = 5.15, C = [L / 2, -L / 2], H = 2.66, A = 2.56, HK = 3.54, SK = 0.29;
export function terzizadeAhmet(S) {
  const a0 = (AZ * PI) / 180, t = [-Math.cos(a0), Math.sin(a0)], n0 = [Math.sin(a0), Math.cos(a0)], X = eksen(S, [XK - (C[0] * t[0] + C[1] * n0[0]), -(C[0] * t[1] + C[1] * n0[1])], AZ, [6, 8], 0.12), { P: PP, ab, W: I, g, hat } = X, cep = !!S.cep;
  // Tek parça blok yerine sokağın iki yanındaki evler
  { const B = (S.binalar || []).find((b) => b.ek && b.p.length > 14 && b.p.some((q) => Math.hypot(q[0] - 18.5, q[1] + 18.6) < 1.5)); if (B) S.binalar = [...S.binalar.filter((b) => b !== B), binaP(B, [[18.5, -18.6], [17.2, 20.2], [1.5, 19.7], [1.9, 5], [5.8, 5.2], [6.2, -8.3], [-0.1, -8.5], [-0.2, -5.2], [-6.6, -5.4], [-6.6, -19.4]], { h: 12.8, kat: 4 }), binaP(B, [[-10.2, -5.2], [-17.1, -5.4], [-17.6, 10.4], [-13.1, 10.6], [-13.3, 18.7], [-15.2, 18.7], [-15.9, 39.8], [-36.6, 39.1], [-36.1, 23.8], [-34.9, 23.8], [-33.6, -12.6], [-36.1, -12.7], [-35.7, -23.4], [-10.2, -22.5]], { h: 12.8, kat: 4 })]; }
  const ic = (a, b) => a > 0 && a < L && b < 0 && b > -L;
  const o = sahneO(S, X, {
    yari: 9, tepe: 4.9, vakit: "ogle", icMalzeme: () => tzdMalzeme(S.cep), icKat: g, merkez: PP(...C), hedefKay: [0, 0], bakisAyar: { u: -0.02, e: 0.03, d: 11.6, dik: { s: -0.02, e: 0.04, d: 14.5 } }, alttan: 1, yayDar: [-2, 2], yama: { m: PP(2.5, 2), y: 26 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, Math.abs(a - 2.5) - 6), Math.max(0, Math.abs(b) - 8)), z = g - 0.05; return z + (h - z) * yum(0, 9, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if ((a > -1.2 && a < 5.6 && b < 0.5 && b > -L) || (a > -1.2 && a < 0 && b < 0.9 && b > -0.3)) return false; return a > -2 && a < 8 && b < 14 && b > -7 ? true : undefined; }, dolu: [X.Q(0, L, -L, 0)], sil: () => false, alan: [], agac: [], yuru: [...PP(1, 6), ...PP(4, 5)]
  });
  o.ziyaret = () => [
    { yol: [I(3.4, 8.2, 1.65), I(2.8, 6.4, 1.6)], bak: I(2.5, -1.2, 1.9), ad: "Terzizade Ahmet Efendi Türbesi", yazi: "Kaynağa göre Terzizâde Ahmed Efendi 17. yüzyılda Manisa’da yaşamıştır; adı 1639 tarihli bir kayıtta geçer. Türbe Sevinç Sokağı’nın tam ortasında durur. Kare gövdenin üstünde sekizgen kasnak ve kiremit örtü vardır. Yan ve arka yüzler fotoğrafta görünmediği için sade çizildi; yönü yaklaşıktır." },
    { yol: [I(2.9, 4.0, 1.6), I(2.7, 2.9, 1.55)], bak: I(2.52, -0.2, 1.25), ad: "Kemerli kapı", yazi: "Kaynağa göre içeride iki kabir vardır ve birinin Ahmed Efendi’ye ait olduğu söylenir. Fotoğrafta içerisi karanlık olduğu için gösterilmedi. Kapının solundaki bilgi levhasının yazısı okunmadığından boş bırakıldı. Fâtiha burada okunur." }
  ];
  o.insan = () => []; takimla(S, "tzd", o, R.tas, R.derz, 36003); const T = arac(S, o, "tzd"), { r, pano, yanlar, kutu, tel } = T, kt = kutuK(S, I), ust = yatay(T, I), iki = cift(S), Bd = "tzdBadana", Dz = "tzdDuz", Yg = "tzdYag", K = "tzdKir", uv = (k) => (x, h) => [(x + k) / 3, h / 3], F = hat([0, 0], [L, 0]);
  const Q = [[0, 0], [L, 0], [L, -L], [0, -L]], P8 = Array.from({ length: 8 }, (_, i) => { const f = PI / 2 + PI / 8 - (i * PI) / 4, z = A / Math.cos(PI / 8); return [C[0] + z * Math.cos(f), C[1] + z * Math.sin(f)]; });
  function govde() { const c0 = 2.53, w = 0.44, yay = Array.from({ length: 15 }, (_, i) => { const f = (i / 14) * PI; return [c0 + w * Math.cos(f), 1.4 + 0.41 * Math.sin(f)]; }), kapi = [[c0 - w, 0.27], [c0 + w, 0.27], ...yay]; Q.forEach((p, i) => { const M = hat(p, Q[(i + 1) % 4]); pano(Bd, M, D4(0, L, -0.4, H), 0, R.duvar, uv(i * 1.9), i ? [] : [kapi]); });
    yanlar(Bd, F, [...kapi, kapi[0]].reverse(), -0.35, 0, kar(R.duvar, 0.6)); pano(Dz, F, D4(c0 - w - 0.05, c0 + w + 0.05, 0.2, 1.9), -0.34, R.karanlik); kt(Dz, c0 - w, c0 + w, -0.35, 0, 0.2, 0.275, kar(R.seki, 0.6), 2);
    // Yeşil kasa; sağ kanat kapalı, sol kanat içeri açık
    const ek = kapi.map(([x, h]) => [c0 + (x - c0) * 0.9, 0.27 + (h - 0.27) * 0.965]); pano(Yg, F, kapi, -0.06, R.yesil, undefined, [ek]); { const y2 = yay.filter(([x]) => x >= c0 + 0.02).map(([x, h]) => [c0 + (x - c0) * 0.9, 0.27 + (h - 0.27) * 0.965]), sg = [[c0 + 0.03, 0.27], [c0 + w * 0.9, 0.27], ...y2, [c0 + 0.03, 1.74]]; pano(Yg, F, sg, -0.12, R.yesil); const kc = sg.map(([x, h]) => [c0 + 0.225 + (x - c0 - 0.225) * 0.72, 1.0 + (h - 1.0) * 0.84]); pano(Yg, F, kc, -0.115, R.yesilK); for (const h of [0.72, 1.1]) kutu(Yg, F, c0 + 0.215, h, 0.33, 0.04, -0.118, -0.105, R.yesil); } tel(Yg, F, [[c0 + 0.03, 0.28], [c0 + 0.03, 1.74]], 0.014, -0.11, R.yesil, 6);
    levhaKoy(S, "tzdYazi", F, 2.32, 2.72, 1.835, 2.135, 0.012); kutu(Dz, F, 2.52, 1.83, 0.41, 0.31, 0, 0.011, R.levha); kutu(Yg, F, 1.78, 1.5, 0.39, 0.6, 0.006, 0.013, R.saydam); for (const a of [-0.17, 0.17]) for (const h of [1.53, 2.07]) T.kure(Yg, F, 1.78 + a, h, 0.017, 0.009, R.metal); }
  function kasnak() { const Y = P8.map((p, i) => hat(p, P8[(i + 1) % 8])); Y.forEach((M, i) => { pano(Bd, M, D4(0, M.l, H - 0.12, HK), 0.001, R.kasnak, uv(i * 1.3)); // Testere dişli ince saçak
      const n = Math.round(M.l / 0.15), w = M.l / n; kutu(Bd, M, M.l / 2, HK - 0.03, M.l + 0.1, 0.03, 0, 0.05, R.kasnak); for (let j = 0; j < n; j++) kutu(Bd, M, (j + 0.5) * w, HK, w * 0.6, 0.05, 0, 0.09, R.kasnak); kutu(Bd, M, M.l / 2, HK, M.l, 0.05, 0, 0.035, kar(R.kasnak, 0.55)); kutu(Bd, M, M.l / 2, HK + 0.05, M.l + 0.2, 0.03, 0, 0.12, R.kasnak); });
    const G = P8.map(([u, d]) => [C[0] + (u - C[0]) * 1.075, C[1] + (d - C[1]) * 1.075]); ust(Dz, P8.map(([u, d]) => [C[0] + (u - C[0]) * 1.04, C[1] + (d - C[1]) * 1.04]), HK + 0.08, R.kiremit[1], 1, true); kiremitli(S, K, I, G, HK + 0.095, C, 4.72, r, R.kiremit, { en: 0.19, q: 0.078, boy: 0.36 });
    // Dört köşede kareden sekizgene inen küçük kiremit örtüler
    for (const [i, [cu, cd]] of [[7, Q[0]], [1, Q[1]], [3, Q[2]], [5, Q[3]]]) { const a = P8[i], b = P8[(i + 1) % 8], l = Math.hypot(b[0] - a[0], b[1] - a[1]), w = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n = [-w[1], w[0]], s = Math.hypot(cu - (a[0] + b[0]) / 2, cd - (a[1] + b[1]) / 2) + 0.12, Fk = (x, q, z) => I(a[0] + w[0] * x + n[0] * q, a[1] + w[1] * x + n[1] * q, H + 0.28 - q * 0.24 + z); iki(K, [Fk(0, 0, 0), Fk(l / 2, s, 0), Fk(l, 0, 0), Fk(l, 0, 0)], null, kar(R.kiremit[1], 0.6)); dilim(S, K, Fk, l, (x) => s * (1 - Math.abs(x / l - 0.5) * 2), r, R.kiremit); } }
  // Kapı yüzündeki oluklu sac sundurma
  function sundurma() { const N = cep ? 90 : 220, x0 = -0.12, x1 = 5.02, V = (i, s) => { const x = x0 + ((x1 - x0) * i) / N, e = 0.022 * Math.sin((x / 0.115) * 2 * PI); return F(x, 2.74 - 0.27 * s + 0.018 * (x - 2.5) * s + e, 0.92 * s); }; for (let i = 0; i < N; i++) { iki(Dz, [V(i, 1), V(i + 1, 1), V(i + 1, 0), V(i, 0)], null, R.sac); } for (const x of [0.5, 1.6, 3.5, 4.7]) { tel(Yg, (a, h, z = 0) => F(x, h, a), [[0.0, 2.68], [0.85, 2.44]], 0.014, 0, R.metal, 5); tel(Yg, (a, h, z = 0) => F(x, h, a), [[0.0, 2.35], [0.45, 2.55]], 0.012, 0, R.metal, 5); tel(Yg, (a, h, z = 0) => F(x, h, a), [[0.01, 2.3], [0.01, 2.7]], 0.012, 0, R.metal, 5); } tel(Yg, F, [[x0, 2.42], [x1, 2.51]], 0.016, 0.86, R.metal, 5); }
  function cevre() { const c = R.seki, e = 0.52, D = -L + 0.4; // Seki: kapıda alçalan, sağ köşede dönen
    kt(Bd, 0, 2.03, 0, e, -0.2, SK - 0.03, c, 2); kt(Bd, 2.03, 3.1, 0, e, -0.2, 0.17, kar(c, 0.85), 2); kt(Bd, 3.1, L, 0, e, -0.2, SK + 0.03, c, 2); { const n = 8, m = [L, 0], v = (i) => { const f = PI / 2 - (i / n) * (PI / 2); return [m[0] + e * Math.cos(f), m[1] + e * Math.sin(f)]; }; for (let i = 0; i < n; i++) { const a = v(i), b = v(i + 1), h = SK + 0.03; iki(Bd, [I(...a, -0.2), I(...b, -0.2), I(...b, h), I(...a, h)], [i * 0.04, 0, i * 0.04 + 0.04, 0, i * 0.04 + 0.04, 0.2, i * 0.04, 0.2], kar(c, 0.95)); iki(Bd, [I(...a, h), I(...b, h), I(...m, h), I(...m, h)], null, c); } } kt(Bd, L, L + e, D, 0, -0.2, SK + 0.03, c, 2);
    // Sekinin üstündeki siyah parmaklık
    { const L2 = [[L + 0.03, -0.12], [L + e - 0.05, -0.12], [L + e - 0.05, D + 0.05]]; for (let k = 0; k < 2; k++) { const p = L2[k], q = L2[k + 1], M = hat(p, q), l = M.l, n = Math.max(3, Math.round(l / 0.13)); for (const h of [0.42, 1.3]) tel(Yg, M, [[0, h], [l, h]], 0.013, 0, R.metal, 5); for (let i = 0; i <= n; i++) tel(Yg, M, [[(i * l) / n, i % n ? 0.42 : 0.3], [(i * l) / n, i % n ? 1.3 : 1.36]], i % n ? 0.008 : 0.018, 0, R.metal, 5); } }
    // Çeşme: taş tekne, dik levha, kısa gövde
    kt(Bd, -1.15, 0, -0.15, 0.95, -0.2, 0.27, R.cesme, 1.4); kt(Bd, -0.15, -0.01, -0.12, 0.78, 0.27, 1.13, R.cesme, 1.4); kt(Dz, -0.5, -0.27, 0.05, 0.3, 0.27, 0.86, kar(R.metal, 1.2), 1); kt(Dz, -0.95, -0.3, 0.32, 0.8, 0.271, 0.276, kar(R.cesme, 0.5), 1); tel(Yg, (a, h, z = 0) => I(-0.385, 0.3 + a, h), [[0, 0.72], [0.09, 0.72], [0.09, 0.66]], 0.012, 0, [0.4, 0.4, 0.4], 6);
    yerAg(S, "tzdParke", I, [-2.1, 8.0, -7, 12], () => 0, ic, R.yer, { n: 26, k: 1.7 }); }
  o.yap = () => { govde(); kasnak(); sundurma(); cevre(); };
  return o;
}
