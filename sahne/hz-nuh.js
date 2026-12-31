// HZ. NÛH TÜRBESİ (Cizre, Şırnak): Hz. Nuh Camii'nin avlusunda, dışı çini kaplı, sekizgen külâhlı makam yapısı.
// Dayanak: Commons'taki on serbest lisanslı fotoğraf (Joaoleitao ve MikaelF 2009, "Grab-noah-cizre-1862"), OpenStreetMap avlu ve cami sınırı.
// Yer, türbe cephesiyle caminin minare kaidesinin fotoğraftaki uzaklığından; yükseklikler avludaki insanların boyundan çözüldü.
// Yerel eksen: a türbenin avluya bakan yüzünün yönü (batı-kuzeybatı), b dışarıdan bakana göre sağ (güney). h avlu döşemesinden metre.
import { icIsik } from "./bulut-k-isik.js";
import * as THREE from "three";
import { renk, B, ofset, cepheYap } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { yuz, sekilN, dortN, cokTorna, yum } from "./bursa-ortak.js";
import { nhMalzeme } from "./hz-nuh-doku.js";
import { cevre30 } from "./cevre30.js";

const PI = Math.PI, HW = 4, HI = 3.65, FL = -0.85, GO = 0.12, SIL = 4.45, UST = 6.84, HC = 7.26, HS = 7.5; // dış ve iç yarı en, iç zemin, pano girintisi, pencere altı ve üstü, saçak
const KA = [1.45, 2.95], KM_ = 2.2, KW = 0.55, KH = 1.28; // merdiven çukuru, kapı ekseni, yarı eni, üstü
const BEY = renk("#e9e7df"), YES = renk("#2f9a3c"), DUV = renk("#b39079"), kar = (c, k) => c.map((x) => x * k);

export function hzNuh(S) {
  const u = [-0.9168, 0.3995], v = [-0.3995, -0.9168], C = [-7.9, 2.6], P = (a, b) => [C[0] + u[0] * a + v[0] * b, C[1] + u[1] * a + v[1] * b], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * u[0] + Y * u[1], X * v[0] + Y * v[1]]; };
  const G = S.ham(...P(12, 0)) + 0.05, W = (a, b, h) => [...P(a, b), G + h], cok = (L) => L.map((q) => P(...q)), dort = (a0, a1, b0, b1) => cok([[a0, b0], [a1, b0], [a1, b1], [a0, b1]]), Fy = (p, q, g = G) => yuz(S, P(...p), P(...q), g), r = rasgele(1518); let kat = G, cep = !!S.cep; // telefon bilgisi kurucudan sonra gelir
  const AVLU = [[-9, -16], [25, -16.2], [37.7, -4.6], [40, 8], [40, 30], [20.5, 30], [20.5, 21.7], [-9, 21.7]];
  const serbest = (x, y) => {
    const [a, b] = ab(x, y), A = Math.abs(a), Bb = Math.abs(b); kat = G; if (A > 6 || Bb > 7.2) return undefined;
    if (A < HI - 0.3 && Bb < HI - 0.3) { kat = G + FL; return b < -0.98; }
    if (Math.abs(a - KM_) < 0.3 && b < -HI + 0.4 && b > -4.75) { kat = G + FL; return true; }
    if (a > KA[0] + 0.3 && a < KA[1] - 0.3 && b <= -4.7 && b > -6.3) { kat = G + Math.min(0, FL * (1 - (-4.75 - b) / 1.2)); return true; }
    if (A < HW + 0.35 && Bb < HW + 0.35) return false; if (a > KA[0] - 0.4 && a < KA[1] + 0.4 && b > -6.1 && b < -HW) return false; return undefined;
  };
  const o = {
    merkez: C, yari: 5.6, on: u, P, T: P, ab, G, serbest, get icKat() { return kat; }, icMerkez: C, tepe: 12.6, vakit: "ogle",
    yer: (x, y, h) => { const [a, b] = ab(x, y); if ((Math.abs(a) < HI + 0.5 && Math.abs(b) < HI + 0.5) || (a > KA[0] - 0.5 && a < KA[1] + 0.5 && b > -6.4 && b < -3)) return G + FL - 0.35; const d = Math.hypot(Math.max(0, -9 - a, a - 40), Math.max(0, -16 - b, b - 30)); return G + (h - G) * yum(0, 16, d); },
    sil: (b) => /Nuh/.test(b.ad || "") || (() => { const [p, q] = ab(...b.m); return p > -9 && p < 40 && q > -16 && q < 28; })(),
    dolu: [dort(-HW, HW, -HW, HW), dort(20.5, 38.5, 9.4, 28.2), dort(20.5, 25, 7.2, 10), dort(34, 38.5, 7.2, 10), dort(-9, 0.4, -15.9, -4.9), dort(0.4, 15, -15.9, -12.4), dort(10.6, 15, -12.4, -10.6), dort(-9.2, -8.7, -4.9, 21.8), dort(26, 33, 7.2, 9.5)],
    alan: [["tasDoseme", cok(AVLU)]], agac: [["cinar", ...P(-5.6, 6.2), 0.55], ["cinar", ...P(-7.2, 8.6), 0.6], ["cinar", ...P(-7, 12.4), 0.5]], yama: { m: C, y: 12 },
    bakis: { u: [u[0] * 0.96 + v[0] * 0.28, u[1] * 0.96 + v[1] * 0.28], e: 0.1, d: 18.5 }, yayDar: [-15, 5], yuru: [...P(16, -1.5), ...P(4, -1)], engeller: [], icMalzeme: () => nhMalzeme(S.cep), icCanli: (Kk, sahne) => { const n = Kk.children.length, q = W(0, -1, FL + 2); return icIsik(nhCanli(o, S, Kk, sahne), Kk, n, nhMalzeme(S.cep), { orta: [q[0], q[2], -q[1]], cam: ["icNhGun"], guc: 7, renk: "#eef1f6", noktaRenk: "#fdf0dc", spot: 0.4, nokta: 0.4, ortam: 0.6, taban: 0.05, ton: { icNhCini: [0.86, 0.86, 0.88], icNhMese: [0.55, 0.45, 0.4], icNhKafes: [0.6, 0.5, 0.44], icNhHali: [1, 0.95, 0.88], icNhOrtu: [0.9, 1.15, 0.95] } }); }
  };
  o.ziyaret = () => [
    { yol: [W(27, 2.2, 5), W(21, 1.2, 2.2)], bak: W(4, 0.3, 5.2), ad: "Hz. Nûh Türbesi", yazi: "Cizre'de Nûh aleyhisselâma nispet edilen makam. Kabrinin yeri kesin olarak bilinmez; burası rivayetlerden birine dayanan ziyaret yeridir. Külâhlı yapı ile cami aynı avluyu paylaşır." },
    { yol: [W(13.5, -1.6, 1.9), W(11.2, -0.6, 1.9)], bak: W(4, 0, 3.6), ad: "Çini kaplı cephe", yazi: "Dış duvarlar baştan sona mavi-beyaz çiniyle kaplıdır. Üstteki iki büyük pencerenin köşeleri eğik kesilmiştir. Yarım daire içindeki iki levhada kelime-i tevhid ile Hz. Muhammed'in adı yazılıdır; aslında yazılar aynalı istiftir." },
    { yol: [W(9.5, -8.6, 1.8), W(8.0, -9.6, 1.8)], bak: W(1.2, -6.4, 1.6), ad: "Hûd sûresi, 44. âyet", yazi: "Yan terasın duvarındaki mermer levhada, geminin Cûdî'ye oturduğunu bildiren âyetin sonu ve Türkçe anlamı yazılıdır." },
    { yol: [W(4.6, -8.2, 1.7), W(2.2, -7.4, 1.6)], bak: W(KM_, -4, 0.4), ad: "Kapı", yazi: "Küçük tonozlu gölgeliğin altından birkaç basamakla aşağı inilir. Türbenin zemini avludan alçaktadır." },
    { yol: [W(KM_, -5.6, 1.35), W(KM_, -4.0, FL + 1.65), W(1.9, -2.9, FL + 1.7)], bak: W(-2.2, 0.2, FL + 1.1), ad: "Makamın içi", yazi: "Çok uzun sanduka yeşil örtüyle kaplıdır ve camekân içindedir. Önünde oyma kafesli, kakma süslü ahşap korkuluk uzanır. Örtüye Fâtiha sûresi işlenmiştir." },
    { yol: [W(-0.8, -2.8, FL + 1.75), W(-2.7, -2.9, FL + 1.8)], bak: W(0.6, 1.4, FL + 3.0), ad: "Çini duvarlar", yazi: "İç duvarlar lâleli ve mavi çiçekli çinilerle, köşeler kırmızı-mavi geometrik kuşaklarla kaplıdır. Üstte çepeçevre büyük pencereler yer alır." },
    { yol: [W(-1.4, -3.0, FL + 1.7), W(0.9, -3.1, FL + 1.65)], bak: W(-0.2, 0.4, 8.2), ad: "Avize ve külâh", yazi: "Ortadan büyük bir avize sarkar. Tavandaki sekizgen açıklık, dışarıdan görülen külâhın altına açılır." }
  ];
  o.insan = () => [[...P(8.5, 2.2), G, P(4, 0), "dua", "amca", 1], [...P(10.4, -2.6), G, P(4, -1), "bagli", "genc"], [...P(-1.6, -2.7), G + FL, P(-1.4, 0), "dua", "amca"]];
  o.yap = () => { cep = !!S.cep; zemin(); govde(); cati(); kapi(); teras(); cevre(); cami(); ic(); };

  /* ================= Ortak parçalar ================= */
  // Kuşak: (x0,y0)→(x1,y1) ekseni boyunca, eni w. Desen boy yönünde akar
  const kusak = (F, ad, x0, y0, x1, y1, w, z, c = B) => { const L = Math.hypot(x1 - x0, y1 - y0), d = [(x1 - x0) / L, (y1 - y0) / L], n = [-d[1] * w / 2, d[0] * w / 2], t = Math.max(1, Math.round(L / w / (ad === "nhKusak" || ad === "icNhKusak" ? 2 : ad === "icNhTepelik" || ad === "nhZincir" || ad === "icNhRumi" ? 2 : 4) * 2) / 2); S.b(ad).dort(F.V(x0 - n[0], y0 - n[1], z), F.V(x1 - n[0], y1 - n[1], z), F.V(x1 + n[0], y1 + n[1], z), F.V(x0 + n[0], y0 + n[1], z), [0, 0, t, 0, t, 1, 0, 1], c); };
  const cubukK = (F, ad, p, q, k, c = B) => cubuk(S, ad, F.V(...p), F.V(...q), k, c, 4);
  // Yarım pencere (s: hangi yan). Dış köşesi eğik kesik
  const X0 = 0.2, X1 = 3.54, KY = 5.0, KX = 1.62, pencP = (s, e = 0) => { const L = [[X0 + e, SIL + e], [X1 - e, SIL + e], [X1 - e, KY - e * 0.4], [KX - e * 0.4, UST - e], [X0 + e, UST - e]].map(([x, y]) => [s * x, y]); return s > 0 ? L : L.reverse(); };
  const egik = (x) => (x < KX ? UST : UST - ((x - KX) / (X1 - KX)) * (UST - KY));
  function pencere(F, s, z, ad = "nhAhsap") {
    F.yuzey("camInh", sekilN(pencP(s)), z, 0.2); const k = 0.05, L = pencP(s, 0.045); for (let i = 0; i < 5; i++) cubukK(F, ad, [...L[i], z], [...L[(i + 1) % 5], z], k + 0.012);
    for (const x of [0.84, 1.5, 2.15, 2.8]) F.kutu(ad, s * x, SIL, z, x === 1.5 ? 0.13 : 0.07, egik(x) - SIL - 0.03, 0.09); for (const y of [4.97, 5.92]) { const x1 = y <= KY ? X1 : KX + ((UST - y) / (UST - KY)) * (X1 - KX); F.kutu(ad, (s * (X0 + x1)) / 2, y, z, x1 - X0 - 0.03, 0.075, 0.09); }
  }
  const YUZ = [[[HW, -HW], [HW, HW]], [[-HW, -HW], [HW, -HW]], [[-HW, HW], [-HW, -HW]], [[HW, HW], [-HW, HW]]]; // batı (ön), kuzey (kapı), doğu, güney

  /* ================= Avlu döşemesi ================= */
  function zemin() {
    const y = G + 0.03, d = HW - 0.02; S.b("nhYer").duz(cok(AVLU), [cok([[-d, -d], [-d, d], [d, d], [d, -d], [KA[1], -d], [KA[1], -6], [KA[0], -6], [KA[0], -d]])], y);
    for (const b of [-9, -2.5, 4.5, 11]) S.kutu("nhDuz", P(12, b), u, G, b < 0 || b > 10 ? 15 : 15, 0.22, 0.036, renk("#a9a59b"));
  }

  /* ================= Çinili gövde ================= */
  function govde() {
    YUZ.forEach(([p, q], k) => {
      const F = Fy(p, q), z = -GO, kn = k === 1 ? { x0: KM_ - KW, x1: KM_ + KW, y: KH } : null;
      for (const s of [-1, 1]) {
        kusak(F, "nhKusak", s * (HW - 0.22), -0.5, s * (HW - 0.22), HC, 0.44, 0);
        // Alt pano: kapı yüzünde boşluklu
        const D = dortN(s > 0 ? 0.18 : -3.56, s > 0 ? 3.56 : -0.18, -1.2, 4.07); F.yuzey("nhCini", sekilN(D, kn && s > 0 ? [dortN(kn.x0, kn.x1, -1.19, kn.y)] : []), z, 1 / 0.84);
        if (kn && s > 0) { kusak(F, "nhKusak", 0.18, 0.18, kn.x0, 0.18, 0.36, z + 0.006); kusak(F, "nhKusak", kn.x1, 0.18, 3.56, 0.18, 0.36, z + 0.006); } else kusak(F, "nhKusak", s > 0 ? 0.18 : -3.56, 0.18, s > 0 ? 3.56 : -0.18, 0.18, 0.36, z + 0.006);
        kusak(F, "nhKusak", s > 0 ? 0.18 : -3.56, 4.25, s > 0 ? 3.56 : -0.18, 4.25, 0.37, z + 0.004); F.yuzey("nhDuz", sekilN([[Math.min(s * 0.18, s * 3.56), 4.06], [Math.max(s * 0.18, s * 3.56), 4.06], [Math.max(s * 0.18, s * 3.56), SIL + 0.02], [Math.min(s * 0.18, s * 3.56), SIL + 0.02]]), z - 0.002, 0.25, renk("#5a68a8"));
        for (const x of [0.18, 3.56]) F.kutu("nhDuz", s * x, -0.5, -0.01, 0.045, HC + 0.4, 0.05, renk("#e9edf5")); for (const [a, b, y] of [[0.18, 3.56, 4.05], [0.18, 3.56, 4.43], ...(kn && s > 0 ? [[0.18, kn.x0, 0.37], [kn.x1, 3.56, 0.37]] : [[0.18, 3.56, 0.37]])]) F.kutu("nhDuz", (s * (a + b)) / 2, y, z + 0.012, b - a, 0.035, 0.05, renk("#e9edf5"));
        F.kutu("nhAhsap", s * 1.87, SIL - 0.03, z - 0.02, 3.4, 0.06, 0.2);
        // Köşe üçgeni: zincir, kuşak, ortada geometrik pano
        const U = [[3.56, KY - 0.06], [3.56, 6.9], [KX - 0.1, 6.9]], yon = (L) => { const M = L.map(([x, y]) => [s * x, y]); return s > 0 ? M : M.reverse(); }, T0 = yon(U), T1 = ofset(T0, -0.2), T2 = ofset(T0, -0.42); F.yuzey("nhDuz", sekilN(T0), z - 0.004, 1, renk("#3a4590"));
        for (let i = 0; i < 3; i++) { const a = T0[i], b = T0[(i + 1) % 3], a1 = T1[i], b1 = T1[(i + 1) % 3], a2 = T2[i], b2 = T2[(i + 1) % 3], m = (p1, q1) => [(p1[0] + q1[0]) / 2, (p1[1] + q1[1]) / 2], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n1 = Math.max(1, Math.round(L / 0.4)), n2 = Math.max(1, Math.round(L / 0.44 / 2 * 2) / 2); void m; S.b("nhZincir").dort(F.V(...a, z + 0.01), F.V(...b, z + 0.01), F.V(...b1, z + 0.01), F.V(...a1, z + 0.01), [0, 0, n1, 0, n1 - 0.3, 1, 0.3, 1]); S.b("nhKusak").dort(F.V(...a1, z + 0.012), F.V(...b1, z + 0.012), F.V(...b2, z + 0.012), F.V(...a2, z + 0.012), [0, 0, n2, 0, n2 - 0.2, 1, 0.2, 1]); cubukK(F, "nhDuz", [...a2, z + 0.015], [...b2, z + 0.015], 0.02, renk("#1f7a72")); }
        F.yuzey("nhGirih", sekilN(T2), z + 0.006, 1 / 0.42); pencere(F, s, z - 0.03);
        // Girinti yanları
        for (const [x, w0, w1] of [[s * 0.18, 0, 6.9], [s * 3.56, 0, 6.9]]) S.b("nhZincir").dort(F.V(x, w0, 0), F.V(x, w0, z), F.V(x, w1, z), F.V(x, w1, 0), [0, 0, 0, 1, 26, 1, 26, 0]);
      }
      S.b("nhZincir").dort(F.V(-3.56, 6.88, 0), F.V(3.56, 6.88, 0), F.V(3.56, 6.88, z), F.V(-3.56, 6.88, z), [0, 0, 26, 0, 26, 1, 0, 1], kar(B, 0.8));
      kusak(F, "nhKusak", 0, -0.5, 0, 6.9, 0.36, 0.004); kusak(F, "nhKusak", -3.56, 7.07, 3.56, 7.07, 0.38, 0.002);
      // Saçak: çinili alın ve altı
      const e = 0.34, l = HW + e; S.b("nhAlt").dort(F.V(-HW, HC, 0), F.V(HW, HC, 0), F.V(l, HC + 0.1, e), F.V(-l, HC + 0.1, e), [0, 0, 32, 0, 33, 1.5, -1, 1.5], kar(B, 0.85)); S.b("nhSacak").dort(F.V(-l, HC + 0.1, e), F.V(l, HC + 0.1, e), F.V(l, HS + 0.06, e), F.V(-l, HS + 0.06, e), [0, 0, 21, 0, 21, 1, 0, 1]);
      if (k === 0) { for (const [x, ad] of [[-2.0, "nhMuhammed"], [1.86, "nhTevhid"]]) F.dik(ad, x - 0.56, x + 0.56, 2.26, 3.0, z + 0.012); S.levha("Erkekler Ziyareti", F.at(-HW + 0.23, 0.0), F.n, G + 1.86, 0.42, 0.14, "#efece4", "#b3202a"); }
    });
  }
  function cati() {
    S.b("nhDuz").duz(ofset(dort(-HW, HW, -HW, HW), 0.33), null, G + HS + 0.055, renk("#8b867b")); const f = Math.atan2(u[1], u[0]) + PI / 8, k8 = Math.cos(PI / 8), R = 3.5 / k8, y = G + HS;
    cokTorna(S, "nhSiva", C, [[R, y], [R, y + 0.5]], 8, f, renk("#e4dfd2")); cokTorna(S, "nhSiva", C, [[R, y + 0.44], [R + 0.12, y + 0.52], [R + 0.12, y + 0.6], [R + 0.26, y + 0.68], [R + 0.26, y + 0.8], [R - 0.05, y + 0.82]], 8, f, renk("#d8d1c0"));
    const y0 = y + 0.78, y1 = G + 11.95, R0 = R + 0.12, T = (i, t) => { const a = f + (i / 8) * 2 * PI, q = R0 * (1 - t); return [C[0] + q * Math.cos(a), C[1] + q * Math.sin(a), y0 + (y1 - y0) * t]; };
    for (let i = 0; i < 8; i++) { S.b("nhKulah").dort(T(i, 0), T(i + 1, 0), T(i + 1, 0.8), T(i, 0.8), [0, 0, 3, 0, 1.8, 4, 1.2, 4], kar(B, 0.95 + 0.06 * Math.sin(i * 2.3))); S.b("nhMetal").dort(T(i, 0.8), T(i + 1, 0.8), T(i + 1, 1), T(i, 1), [0, 0, 1, 0, 1, 1, 0, 1], renk("#a9b8b6")); cubuk(S, "nhMetal", T(i, 0), T(i, 1), 0.035, renk("#5d5a52"), 5); cubuk(S, "nhMetal", T(i, 0.8), T(i + 1, 0.8), 0.03, renk("#5d5a52"), 5); cubuk(S, "nhMetal", T(i, 0.0), T(i + 1, 0), 0.05, renk("#6c675d"), 5);
      for (const w of [0.33, 0.67]) { const m = (t) => { const a = T(i, t), b = T(i + 1, t); return a.map((q, z) => q + (b[z] - q) * w); }; cubuk(S, "nhMetal", m(0.01), m(0.8), 0.016, renk("#5f5b52"), 4); } }
    S.torna("nhMetal", C, [[0.09, y1 - 0.12], [0.05, y1 + 0.05], [0.14, y1 + 0.16], [0.05, y1 + 0.28], [0.04, y1 + 0.34], [0.115, y1 + 0.44], [0.04, y1 + 0.54], [0.09, y1 + 0.63], [0.03, y1 + 0.72], [0.02, y1 + 0.95], [0.004, y1 + 1.2]], 14, renk("#7d5a34"));
  }

  /* ================= İniş ve gölgelik ================= */
  // Beyaz bombeli babalar, aralarda yeşil direk. p,q: [a,b]; h0,h1 uç kotları
  function korkuluk(p, q, h0, h1 = h0, { ara = 0.24, dir = 3.2, uc = 1 } = {}) {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.round(L / ara)), at = (t) => P(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t), h = (t) => G + h0 + (h1 - h0) * t, m = Math.max(1, Math.round(L / dir)), kb = cep ? 6 : 9;
    for (const [y, k] of [[0.05, 0.07], [0.86, 0.075]]) { const a = at(0), b = at(1), dl = [b[0] - a[0], b[1] - a[1]].map((z) => z / L), nn = [dl[1], -dl[0]], Y = S.b("nhDuz"), f = (t, w, z) => { const c = at(t); return [c[0] + nn[0] * w, c[1] + nn[1] * w, h(t) + y + z]; }; for (const [w0, z0, w1, z1] of [[k, -0.05, k, 0.05], [k, 0.05, -k, 0.05], [-k, 0.05, -k, -0.05], [-k, -0.05, k, -0.05]]) Y.dort(f(0, w0, z0), f(1, w0, z0), f(1, w1, z1), f(0, w1, z1), [0, 0, 1, 0, 1, 1, 0, 1], BEY); }
    for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; if (Array.from({ length: m + 1 }, (_, z) => z / m).some((z) => Math.abs(z - t) * L < 0.14 && (uc || (z > 0 && z < 1)))) continue; const y = h(t); S.torna("nhDuz", at(t), [[0.065, y + 0.1], [0.065, y + 0.2], [0.04, y + 0.25], [0.078, y + 0.4], [0.06, y + 0.52], [0.035, y + 0.62], [0.06, y + 0.7], [0.06, y + 0.82]], kb, BEY); }
    for (let i = uc ? 0 : 1; i <= (uc ? m : m - 1); i++) { const c = at(i / m), y = h(i / m); S.kutu("nhDuz", c, u, y - 0.02, 0.17, 0.17, 1.0, YES); S.kutu("nhDuz", c, u, y + 0.98, 0.25, 0.25, 0.07, YES); S.kutu("nhDuz", c, u, y - 0.02, 0.23, 0.23, 0.1, YES); }
  }
  const saksi = (a, b, h = 0, r0 = 0.26, bit = 1) => { const c = P(a, b), y = G + h; S.torna("nhDuz", c, [[r0 * 0.75, y], [r0, y + 0.3], [r0 * 1.12, y + 0.31], [r0 * 1.12, y + 0.38], [r0 * 0.9, y + 0.38]], 14, renk(bit > 1 ? "#d9691e" : "#e4e1d8")); S.torna("nhDuz", c, [[r0 * 1.0, y + 0.28], [r0 * 1.13, y + 0.31]], 14, YES); const n = bit > 1 ? 14 : 22; for (let i = 0; i < n; i++) { const t = r() * 6.28, L = (bit > 1 ? 0.8 : 0.35) * (0.7 + r() * 0.5), k = 0.3 + r() * 0.7, Y = S.b("nhDuz"), p = (s, w) => [c[0] + Math.cos(t) * L * s * k - Math.sin(t) * w, c[1] + Math.sin(t) * L * s * k + Math.cos(t) * w, y + 0.36 + L * (s * 1.15 - s * s * 0.75 * k)]; for (let j = 0; j < 4; j++) Y.dort(p(j / 4, -0.035 * (1 - j / 5)), p(j / 4, 0.035 * (1 - j / 5)), p((j + 1) / 4, 0.035 * (1 - (j + 1) / 4.1)), p((j + 1) / 4, -0.035 * (1 - (j + 1) / 4.1)), [0, 0, 1, 0, 1, 1, 0, 1], kar(renk("#4d7a35"), 0.75 + r() * 0.5)); } };
  function kapi() {
    const F = Fy([-HW, -HW], [HW, -HW]), n = 5, b0 = -5.95, der = 0.26, m = renk("#cfcabd"), am = (KA[0] + KA[1]) / 2, en = KA[1] - KA[0]; for (let i = 0; i < n; i++) S.kutu("nhDuz", P(am, b0 + (i + 0.5) * der), u, G + FL - 0.4, en, der + 0.01, 0.4 - (FL * (n - 1 - i)) / n, kar(m, 0.94 + (i % 2) * 0.05));
    S.kutu("nhDuz", P(am, -4.3), u, G + FL - 0.2, en, 0.75, 0.2, m); for (const a of KA) S.kutu("nhSiva", P(a, -5.0), v, G + FL - 0.4, 2.02, 0.1, 0.4 - FL + 0.09, renk("#c9c0ae")); S.kutu("nhSiva", P(am, -4.0 - 0.02), u, G + FL - 0.4, en, 0.06, 0.4, renk("#c9c0ae"));
    for (const a of KA) korkuluk([a, -4.15], [a, -6.05], 0.06, 0.06, { dir: 2 });
    // Kasa ve kapı aralığı (duvar kalınlığı); kanat içeri açık
    for (const s of [-1, 1]) { F.kutu("nhAhsap", KM_ + s * (KW - 0.03), FL, -GO - 0.02, 0.09, KH - FL, 0.16); S.b("nhSiva").dort(W(KM_ + s * KW, -HW + GO, FL), W(KM_ + s * KW, -HI, FL), W(KM_ + s * KW, -HI, KH), W(KM_ + s * KW, -HW + GO, KH), [0, 0, 0.1, 0, 0.1, 0.5, 0, 0.5], renk("#cfc8b8")); } F.kutu("nhAhsap", KM_, KH - 0.06, -GO - 0.02, 2 * KW, 0.09, 0.16); S.b("nhSiva").dort(W(KM_ - KW, -HW + GO, KH), W(KM_ + KW, -HW + GO, KH), W(KM_ + KW, -HI, KH), W(KM_ - KW, -HI, KH), [0, 0, 1, 0, 1, 1, 0, 1], renk("#bdb6a6")); S.kutu("nhDuz", P(KM_, -3.8), u, G + FL - 0.05, 2 * KW, 0.45, 0.052, m);
    // Tonozlu naylon gölgelik
    const a0 = 0.5, a1 = 3.75, N = 14, zf = 1.85, K = (i) => { const t = i / N; return [a0 + (a1 - a0) * t, 2.02 + 0.72 * Math.sin(t * PI) ** 0.85]; }, DM = renk("#a98a4c");
    for (let i = 0; i < N; i++) { const p = K(i), q = K(i + 1); S.b("nhNaylon").dort(W(p[0], -HW - 0.02, p[1]), W(q[0], -HW - 0.02, q[1]), W(q[0], -HW - zf, q[1]), W(p[0], -HW - zf, p[1]), [i / N, 0, (i + 1) / N, 0, (i + 1) / N, 1, i / N, 1]); S.b("nhNaylon").dort(W(p[0], -HW - zf, 2.0), W(q[0], -HW - zf, 2.0), W(q[0], -HW - zf, q[1]), W(p[0], -HW - zf, p[1]), [0, 0, 1, 0, 1, 1, 0, 1]); for (const b of [-HW - 0.05, -HW - zf]) cubuk(S, "nhMetal", W(p[0], b, p[1]), W(q[0], b, q[1]), 0.022, DM, 5); }
    for (const a of [a0, a1]) { cubuk(S, "nhMetal", W(a, -HW - zf, 0), W(a, -HW - zf, 2.04), 0.028, DM, 6); cubuk(S, "nhMetal", W(a, -HW - 0.02, 2.0), W(a, -HW - zf, 2.0), 0.024, DM, 5); } cubuk(S, "nhMetal", W(a0, -HW - zf, 2.0), W(a1, -HW - zf, 2.0), 0.024, DM, 5);
    saksi(4.35, -4.9); saksi(3.5, -6.7, 0, 0.3, 2); saksi(4.5, -0.1, 0, 0.3);
  }

  /* ================= Teras, merdiven, çevre duvarları ================= */
  function teras() {
    const T = 2.2, dl = (p, q, h0, h1, c = DUV) => Fy(p, q).yuzey("nhSiva", sekilN(dortN(-Math.hypot(q[0] - p[0], q[1] - p[1]) / 2, Math.hypot(q[0] - p[0], q[1] - p[1]) / 2, h0, h1)), 0, 0.25, c);
    const KEN = [[0.4, -4.05], [0.4, -12.4], [10.6, -12.4], [10.6, -10.6], [15, -10.6], [15, -15.9], [-8.9, -15.9], [-8.9, -4.05]]; for (let i = 0; i < KEN.length; i++) { const p = KEN[i], q = KEN[(i + 1) % KEN.length]; dl(q, p, -0.6, T); }
    S.b("nhYer").duz(cok(KEN).reverse(), null, G + T, kar(B, 0.98)); for (const [p, q] of [[[0.3, -4.9], [0.3, -12.3]], [[0.3, -12.3], [10.5, -12.3]], [[14.9, -10.7], [14.9, -15.8]]]) korkuluk(p, q, T); korkuluk([10.7, -10.7], [12.1, -10.7], T, T, { dir: 1.4 });
    // Merdiven: avludan terasa
    { const n = 13, b0 = -5.3, bn = -10.6, a = 13.2, w = 1.9, c = renk("#c6c0b4"); for (let i = 0; i < n; i++) S.kutu("nhDuz", P(a, b0 + ((bn - b0) * (i + 0.5)) / n), u, G + Math.max(0, ((i - 1.4) * T) / n), w, (b0 - bn) / n + 0.01, ((i + 1) * T) / n - Math.max(0, ((i - 1.4) * T) / n), kar(c, 0.95 + (i % 2) * 0.05)); for (const s of [-1, 1]) { const A = a + s * w / 2, Y = S.b("nhDuz"); Y.dort(W(A, b0 + 0.05, 0), W(A, bn, T - 0.3), W(A, bn, T + 0.1), W(A, b0 + 0.05, 0.3), [0, 0, 1, 0, 1, 1, 0, 1], renk("#ddd6c8")); korkuluk([A, b0], [A, bn], 0.2, T + 0.02, { dir: 6 }); } saksi(14.6, -4.7, 0, 0.2, 2); }
    // İki kubbeli, camlı revak
    { const a = -0.9, F = Fy([a, -12.2], [a, -4.9], G + T), l = F.l, X = [1.75, 4.55]; cepheYap(S, "nhSiva", P(a, -12.2), P(a, -4.9), G + T, 2.5, [...X.map((x) => ({ x, w: 2.35, y: 0.02, h: 1.85, t: "basik", c: null, iz: "yok" })), { x: 6.62, w: 1.15, y: 0.02, h: 2.05, t: "duz", c: "#efece6", iz: "yok" }], { r: renk("#c6a184"), kalin: 0.3, cam: false }); for (const x of [...X.map((z) => [z - l / 2, 2.35, 2]), [6.62 - l / 2, 1.15, 2.05]]) { F.dik("nhKoyu", x[0] - x[1] / 2, x[0] + x[1] / 2, 0, x[2] + 0.15, -0.24); for (const t of [-0.49, -0.17, 0.17, 0.49]) F.kutu("nhDuz", x[0] + t * x[1], 0, -0.2, 0.07, x[2] - (Math.abs(t) > 0.4 ? 0.35 : 0.0), 0.07, BEY); F.kutu("nhDuz", x[0], 0.75, -0.2, x[1], 0.08, 0.07, BEY); F.kutu("nhDuz", x[0], 1.4, -0.2, x[1], 0.06, 0.07, BEY); }
      F.kutu("nhDuz", 0, 2.5, 0.05, l + 0.5, 0.14, 1.0, renk("#dcc9b4")); S.b("nhSiva").duz(dort(-8.9, a, -12.2, -4.9), null, G + T + 2.55, renk("#bdb3a4")); dl([a, -4.9], [-8.9, -4.9], T, T + 2.5, renk("#c6a184")); dl([-8.9, -12.2], [a, -12.2], T, T + 2.5, renk("#c6a184"));
      for (const x of X) { const c = P(-2.4, -12.2 + x), y = G + T + 2.62; S.torna("nhMetal", c, [[1.32, y], [1.32, y + 0.14], [1.28, y + 0.16]], 28, renk("#b9bcbc")); S.torna("nhMetal", c, Array.from({ length: 9 }, (_, i) => { const t = (i / 8) * PI / 2; return [Math.max(0.01, 1.26 * Math.cos(t)), y + 0.15 + 1.0 * Math.sin(t)]; }), 28, renk("#c3c7c8")); for (let i = 0; i < 14; i++) { const t = (i / 14) * 2 * PI, q = (e) => [c[0] + 1.27 * Math.cos(e) * Math.cos(t), c[1] + 1.27 * Math.cos(e) * Math.sin(t), y + 0.15 + 1.01 * Math.sin(e)]; for (let j = 0; j < 4; j++) cubuk(S, "nhMetal", q((j / 4) * 1.5), q(((j + 1) / 4) * 1.5), 0.018, renk("#989c9d"), 4); } S.torna("nhMetal", c, [[0.05, y + 1.1], [0.07, y + 1.25], [0.02, y + 1.35], [0.005, y + 1.6]], 8, renk("#8a6a36")); } }
    // Âyet levhası
    { const F = Fy([0.4, -9], [0.4, -6.6]); F.kutu("nhDuz", 0, 1.48, 0.02, 1.52, 0.56, 0.05, renk("#c4c3bc")); F.dik("nhHud", -0.75, 0.75, 1.49, 2.03, 0.05); }
    // Doğu ve güney duvarları
    for (const [p, q, h] of [[[-8.95, 9.2], [-8.95, -15.9], 5.9], [[-8.95, 21.8], [-8.95, 9.2], 3.5]]) { const c = P((p[0] + q[0]) / 2 - 0.12, (p[1] + q[1]) / 2), L = Math.abs(p[1] - q[1]); S.kutu("nhSiva", c, v, G - 1, L, 0.28, h + 1, DUV); S.kutu("nhDuz", c, v, G + h, L + 0.1, 0.4, 0.08, renk("#a88670")); }
    S.kutu("nhSiva", P(6, 21.75), u, G - 1, 30, 0.28, 3.9, DUV); S.kutu("nhSiva", P(8, -16.05), u, G - 1, 34, 0.28, 1 + T + 0.3, DUV); korkuluk([15.1, -16.05], [25, -16.05], T + 0.32); { const m = [31.35, -10.4], L = Math.hypot(12.7, 11.6), d = [P(...m), P(m[0] + 12.7 / L, m[1] + 11.6 / L)], e = [d[1][0] - d[0][0], d[1][1] - d[0][1]]; S.kutu("nhSiva", d[0], e, G - 1.2, L, 0.28, 1.75, DUV); korkuluk([25, -16.2], [37.7, -4.6], 0.56); }
  }

  /* ================= Kemerli kubbeli geçit, şadırvan revakı ================= */
  function kemerDuvar(p, q, h, kem, c, kal = 0.4, ad = "nhSiva") { const L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.round(L / kem)), w = L / n, y = h * 0.58; Fy(p, q).sek(ad, sekilN([[-L / 2, h], [-L / 2, 0], ...Array.from({ length: n }, (_, i) => { const x = -L / 2 + (i + 0.5) * w, a = w / 2 - 0.26; return [[x - a, 0], ...Array.from({ length: 13 }, (_, k) => { const t = PI - (k / 12) * PI; return [x + a * Math.cos(t), y + (h - 0.45 - y) * Math.sin(t)]; }), [x + a, 0]]; }).flat(), [L / 2, 0], [L / 2, h]].reverse()), -kal, kal, c); }
  const kubbecik = (a, b, y, R, H, c = [2.5, 2.42, 2.25]) => { const m = P(a, b); S.torna("nhKulah", m, [[R + 0.14, G + y], [R + 0.14, G + y + 0.18], [R, G + y + 0.2], ...Array.from({ length: 10 }, (_, i) => { const t = (i / 9) * PI / 2; return [Math.max(0.01, R * Math.cos(t)), G + y + 0.2 + H * Math.sin(t)]; })], cep ? 24 : 36, c, 6, 0.5); const N = Math.round(R * 7) + 4; if (R > 1.2) for (let i = 0; i < N; i++) { const t = (i / N) * 2 * PI, q = (e) => [m[0] + (R + 0.01) * Math.cos(e) * Math.cos(t), m[1] + (R + 0.01) * Math.cos(e) * Math.sin(t), G + y + 0.2 + (H + 0.01) * Math.sin(e)]; for (let j = 0; j < 5; j++) cubuk(S, "nhMetal", q((j / 5) * 1.48), q(((j + 1) / 5) * 1.48), 0.02, kar(c, 0.8), 4); } const t = G + y + 0.2 + H; S.torna("nhMetal", m, [[0.06, t - 0.04], [0.1, t + 0.14], [0.03, t + 0.28], [0.07, t + 0.42], [0.02, t + 0.55], [0.004, t + 0.95]], 8, renk("#4f4636")); };
  function cevre() {
    const K = renk("#c9a888"), Q = [[13.4, 9.4], [20.4, 9.4], [20.4, 14.4], [13.4, 14.4]]; for (const [i, n] of [[0, 3.5], [1, 5], [2, 3.5], [3, 5]]) kemerDuvar(Q[(i + 1) % 4], Q[i], 3.55, n, K); S.kutu("nhSiva", P(16.9, 11.9), u, G + 3.5, 7.9, 5.9, 0.22, renk("#d8c4ac")); S.b("nhYer").duz(dort(13.2, 20.5, 9.2, 14.6), null, G + 0.05); kubbecik(16.2, 11.9, 3.72, 2.2, 1.75);
    const M = [[1.5, 15.2], [11, 15.2], [11, 20.6], [1.5, 20.6]]; kemerDuvar(M[1], M[0], 3.1, 3.1, K); kemerDuvar(M[0], M[3], 3.1, 2.7, K); kemerDuvar(M[2], M[1], 3.1, 2.7, K); S.kutu("nhSiva", P(6.25, 17.9), u, G + 3.1, 10.2, 6.0, 0.2, renk("#d8c4ac")); for (const a of [3.9, 8.6]) kubbecik(a, 17.6, 3.3, 1.75, 1.35);
    // Şadırvan
    { const c = P(6.25, 17.9); S.torna("nhTas", c, [[1.1, G], [1.1, G + 1.1], [1.2, G + 1.12], [1.2, G + 1.22], [0.05, G + 1.25]], 10, B); for (let i = 0; i < 8; i++) { const t = (i / 8) * 2 * PI; S.torna("nhTas", [c[0] + 1.75 * Math.cos(t), c[1] + 1.75 * Math.sin(t)], [[0.18, G], [0.18, G + 0.42], [0.01, G + 0.43]], 10, kar(B, 0.9)); } }
    for (const [a, b] of [[17.5, 6.9], [9, -11.4], [27.6, 5.9]]) { const c = P(a, b), y = G; S.torna("nhDuz", c, [[0.12, y], [0.12, y + 0.35], [0.05, y + 0.42], [0.045, y + 2.7]], 10, BEY); S.torna("nhDuz", c, [[0.125, y], [0.125, y + 0.33]], 10, YES); for (const [dx, dz] of [[0, 0.35], [0.28, 0], [-0.28, 0]]) { const m = [c[0] + u[0] * dx, c[1] + u[1] * dx], h = y + 2.7 + dz; S.torna("fener", m, [[0.02, h - 0.02], [0.13, h + 0.07], [0.15, h + 0.15], [0.12, h + 0.25], [0.01, h + 0.3]], 10); cubuk(S, "nhDuz", [...c, y + 2.6], [...m, h], 0.02, BEY, 5); } S.lambaNok.push([...c, y + 2.9]); }
  }

  /* ================= Hz. Nuh Camii ================= */
  function cami() {
    const A0 = 20.5, A1 = 38.5, B0 = 9.5, B1 = 28.2, H = 7.0, KP = renk("#d8c3a6"), pen = (L, k) => Array.from({ length: k }, (_, i) => ({ x: (L * (i + 0.5)) / k, w: 0.95, t: "yuvarlak", c: "#e6d9c4", cg: 0.12, iz: "surme" })).flatMap((q) => [{ ...q, y: 1.5, h: 1.7 }, { ...q, y: 4.0, h: 1.7 }]);
    const duv = (p, q, k, D) => cepheYap(S, "nhTas", P(...p), P(...q), G - 0.6, H + 0.6, (D || pen(Math.hypot(q[0] - p[0], q[1] - p[1]), k)).map((z) => ({ ...z, y: z.y + 0.6 })), { r: B, kalin: 0.35 });
    duv([A0, B1], [A0, B0], 5); duv([A1, B0], [A1, B1], 5); duv([A1, B1], [A0, B1], 5);
    duv([A0, B0], [A1, B0], 0, [{ x: 7.2, w: 2.9, y: 2.0, h: 2.35, t: "duz", c: "#eeeae0", iz: "yok" }, { x: 10.8, w: 2.9, y: 2.0, h: 2.35, t: "duz", c: "#eeeae0", iz: "yok" }, ...[6.3, 9, 11.7].map((x) => ({ x, w: 0.95, y: 4.95, h: 1.5, t: "yuvarlak", c: "#e6d9c4", cg: 0.12, iz: "surme" })), ...[1.6, 16.4].flatMap((x) => [{ x, w: 0.9, y: 1.4, h: 1.6, t: "yuvarlak", c: "#e6d9c4", cg: 0.12, iz: "surme" }])]);
    S.kutu("nhDuz", P((A0 + A1) / 2, (B0 + B1) / 2), u, G + H, A1 - A0 + 0.6, B1 - B0 + 0.6, 0.28, KP); const F = Fy([A0, B0], [A1, B0]); for (const x of [-1.8, 1.8]) { for (let i = 0; i <= 4; i++) F.kutu("nhDuz", x - 1.42 + i * 0.71, 2, -0.18, 0.06, 2.35, 0.06, BEY); F.kutu("nhDuz", x, 3.5, -0.18, 2.9, 0.06, 0.06, BEY); }
    F.kutu("nhTas", 0, 4.5, 0.55, 8.6, 0.16, 1.4); F.kutu("nhTas", 0, 4.66, 1.2, 8.6, 0.55, 0.12, KP); F.kutu("nhTas", 0, 6.7, 0.7, 9.4, 0.5, 2.0);
    // Çift kollu giriş merdiveni
    { const a = 29.5, b = 8.6, c = renk("#cbbfa9"), h = 2.0; S.kutu("nhTas", P(a, b), u, G - 0.3, 5.6, 1.8, h + 0.3); for (const s of [-1, 1]) for (let i = 0; i < 11; i++) S.kutu("nhDuz", P(a + s * (2.8 + (i + 0.5) * 0.27), b - 0.1), u, G - 0.2, 0.275, 1.6, h + 0.2 - ((i + 1) * h) / 12, kar(c, 0.96 + (i % 2) * 0.05)); korkuluk([a - 2.75, b - 0.95], [a + 2.75, b - 0.95], h, h, { dir: 2.8 }); for (const s of [-1, 1]) korkuluk([a + s * 5.8, b - 0.95], [a + s * 2.8, b - 0.95], 0.15, h, { dir: 4 }); }
    // Orta küp, kasnak, kubbe, yarım kubbeler
    const am = 29.5, bm = 18.8, kr = renk("#e0bf98"), y1 = 11.0; for (const [p, q] of [[[am - 5.6, bm + 5.6], [am - 5.6, bm - 5.6]], [[am - 5.6, bm - 5.6], [am + 5.6, bm - 5.6]], [[am + 5.6, bm - 5.6], [am + 5.6, bm + 5.6]], [[am + 5.6, bm + 5.6], [am - 5.6, bm + 5.6]]]) Fy(p, q).yuzey("nhTas", sekilN(dortN(-5.6, 5.6, H, y1)), 0, 0.25, kr); S.kutu("nhDuz", P(am, bm), u, G + y1, 11.7, 11.7, 0.25, KP);
    const c = P(am, bm), nk = 24, Rk = 4.9; cokTorna(S, "nhTas", c, [[Rk, G + y1 + 0.2], [Rk, G + y1 + 2.1]], nk, 0, kr); cokTorna(S, "nhDuz", c, [[Rk, G + y1 + 2.05], [Rk + 0.25, G + y1 + 2.15], [Rk + 0.25, G + y1 + 2.32], [Rk, G + y1 + 2.36]], nk, 0, KP); for (let i = 0; i < nk; i++) { const t = ((i + 0.5) / nk) * 2 * PI, d = [Math.cos(t), Math.sin(t)], m = [c[0] + d[0] * Rk * 0.996, c[1] + d[1] * Rk * 0.996], s = [-d[1], d[0]], f = yuz(S, [m[0] - s[0] * 0.3, m[1] - s[1] * 0.3], [m[0] + s[0] * 0.3, m[1] + s[1] * 0.3], G + y1); f.dik("nhKoyu", -0.3, 0.3, 0.65, 1.75, 0.02); for (const [a, b] of [[-0.3, 0.3], [0.3, -0.3]]) for (const z of [0.65, 1.2]) cubuk(S, "nhDuz", f.V(a, z, 0.04), f.V(b, z + 0.55, 0.04), 0.03, KP, 4); }
    kubbecik(am, bm, y1 + 2.3, 4.75, 2.6); const kg = [2.5, 2.42, 2.25]; for (const [da, db] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { const m = P(am + da * 5.55, bm + db * 5.55), Y = S.b("nhKulah"), t0 = Math.atan2(u[1] * da + v[1] * db, u[0] * da + v[0] * db), R = 3.45, h = 2.7, N = cep ? 14 : 22, M = 7, p = (i, j) => { const t = t0 - PI / 2 + (i / N) * PI, e = (j / M) * PI / 2; return [m[0] + R * Math.cos(e) * Math.cos(t), m[1] + R * Math.cos(e) * Math.sin(t), G + H + 1.0 + h * Math.sin(e)]; }; for (let i = 0; i < N; i++) { for (let j = 0; j < M; j++) Y.dort(p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1), [i / 3, j / 3, (i + 1) / 3, j / 3, (i + 1) / 3, (j + 1) / 3, i / 3, (j + 1) / 3], kg); const a = p(i, 0), b = p(i + 1, 0); S.b("nhTas").dort([a[0], a[1], G + H + 0.2], [b[0], b[1], G + H + 0.2], b, a, [i / 8, 0, (i + 1) / 8, 0, (i + 1) / 8, 0.2, i / 8, 0.2], kr); if (i % 2) for (let j = 0; j < 4; j++) cubuk(S, "nhMetal", p(i, j * 1.5), p(i, j * 1.5 + 1.5), 0.022, kar(kg, 0.8), 4); } }
    for (const s of [-1, 1]) for (const z of [-1, 1]) kubbecik(am + s * 6.9, bm + z * 7.1, H + 0.3, 1.75, 1.25);
    // Minareler
    for (const a of [22.6, 36.4]) { const b = 9.0, m = P(a, b), q = 1.22, f = Math.atan2(u[1], u[0]); S.kutu("nhTas", P(a, 8.7), u, G - 0.5, 4.4, 3.2, 3.2, B); for (const [x0, y0, x1, y0b] of [[a - 2.2, 7.1, a + 2.2, 7.1], [a - 2.2, 10.3, a - 2.2, 7.1], [a + 2.2, 7.1, a + 2.2, 10.3]]) { const f2 = Fy([x0, y0], [x1, y0b]); f2.kutu("nhMinare", 0, 2.7, -0.08, f2.l + 0.1, 0.14, 0.24); f2.kutu("nhMinare", 0, 3.25, -0.08, f2.l + 0.1, 0.16, 0.26); const n = Math.round(f2.l / 0.32); for (let i = 0; i <= n; i++) f2.kutu("nhMinare", -f2.l / 2 + (i * f2.l) / n, 2.82, -0.08, 0.14, 0.45, 0.14); }
      cokTorna(S, "nhMinare", m, [[q * 1.5, G + 2.6], [q * 1.42, G + 8.0], [q * 1.0, G + 10.2]], 8, f + PI / 8); cokTorna(S, "nhMinare", m, [[q * 1.05, G + 10.1], [q * 1.05, G + 10.4], [q * 0.92, G + 10.5], [q * 0.8, G + 19.4]], 16, f); const s = G + 19.3; S.torna("nhMinare", m, [[q * 0.8, s], [q * 0.92, s + 0.15], [q * 0.9, s + 0.35], [q * 1.05, s + 0.6], [q * 1.05, s + 0.75], [q * 1.25, s + 1.05], [q * 1.3, s + 1.3], [q * 1.3, s + 1.42], [q * 0.7, s + 1.44]], 20, B, 2); for (let i = 0; i < 20; i++) { const t = (i / 20) * 2 * PI; S.torna("nhMinare", [m[0] + q * 1.22 * Math.cos(t), m[1] + q * 1.22 * Math.sin(t)], [[0.08, s + 1.4], [0.06, s + 2.2]], 5); } S.torna("nhMinare", m, [[q * 1.28, s + 2.2], [q * 1.28, s + 2.35], [q * 1.14, s + 2.35], [q * 1.14, s + 2.2]], 20);
      cokTorna(S, "nhMinare", m, [[q * 0.7, s + 1.4], [q * 0.66, s + 7.2]], 16, f); S.torna("nhMinare", m, [[q * 0.68, s + 7.0], [q * 0.85, s + 7.2], [q * 0.85, s + 7.4]], 16); S.torna("nhKulah", m, [[q * 0.88, s + 7.4], [q * 0.45, s + 9.4], [0.03, s + 11.6]], 16, [2.5, 2.42, 2.25], 4); S.alem(m, s + 11.3, 0.7); }
  }

  /* ================= İç ================= */
  function ic() {
    const y = FL, I = [[[HI, HI], [HI, -HI]], [[HI, -HI], [-HI, -HI]], [[-HI, -HI], [-HI, HI]], [[-HI, HI], [HI, HI]]], SV = renk("#ece7da"), t = 0.29; // batı, kuzey, doğu, güney duvarlarının iç yüzü
    S.b("icNhHali").dort(W(-HI, -HI, y), W(HI, -HI, y), W(HI, HI, y), W(-HI, HI, y), [0, 0, 3.65, 0, 3.65, 3.65, 0, 3.65]);
    I.forEach(([p, q], k) => {
      const F = Fy(p, q), kp = k === 1, D = kp ? [dortN(-KM_ - KW, -KM_ + KW, y + 0.002, KH)] : []; F.yuzey("icNhCini", sekilN(dortN(-HI, HI, y, SIL), D), 0, 1 / 0.8); // iç yüzde x = ters yön
      for (const s of [-1, 1]) kusak(F, "icNhKusak", s * (HI - 0.15), y, s * (HI - 0.15), SIL - 0.24, 0.3, 0.006); kusak(F, "icNhKusak", 0, y, 0, SIL - 0.24, 0.32, 0.006); kusak(F, "icNhTepelik", -HI, SIL - 0.12, HI, SIL - 0.12, 0.24, 0.008); if (kp) { kusak(F, "icNhTepelik", -HI, y + 0.12, -KM_ - KW - 0.08, y + 0.12, 0.24, 0.008); kusak(F, "icNhTepelik", -KM_ + KW + 0.08, y + 0.12, HI, y + 0.12, 0.24, 0.008); } else kusak(F, "icNhTepelik", -HI, y + 0.12, HI, y + 0.12, 0.24, 0.008);
      // Pencere kuşağı: sıva ayaklar, eğik köşeler, derin denizlik
      const del = [1, -1].map((s) => pencP(s)); F.yuzey("icNhSiva", sekilN(dortN(-HI, HI, SIL, HS - 0.35), del), 0, 0.25, SV); for (const s of [-1, 1]) { const L = pencP(s); for (let i = 0; i < L.length; i++) { const a = L[i], b = L[(i + 1) % L.length]; S.b("icNhSiva").dort(F.V(...a, 0), F.V(...b, 0), F.V(...b, -t + 0.12), F.V(...a, -t + 0.12), [0, 0, 1, 0, 1, 0.1, 0, 0.1], kar(SV, 0.96)); } const T = ofset([[3.56, KY - 0.06], [3.56, 6.9], [KX - 0.1, 6.9]].map(([a, b]) => [s * a, b])[s > 0 ? "slice" : "reverse"](), -0.09); for (let i = 0; i < 3; i++) cubukK(F, "icNhDuz", [...T[i], 0.004], [...T[(i + 1) % 3], 0.004], 0.012, renk("#1e1e22")); F.dik("icNhMadal", s * 2.92 - 0.3, s * 2.92 + 0.3, 6.02, 6.6, 0.01); }
      if (k !== 1) for (const s of k ? [-1, 1] : [-1]) F.dik("icNhBesmele", s * 1.9 - 0.62, s * 1.9 + 0.62, 3.3, 3.65, 0.012); else F.dik("icNhBesmele", 1.9 - 0.62, 1.9 + 0.62, 3.3, 3.65, 0.012);
    });
    // Tavan, sekizgen açıklık, çinili bilezik ve külâh içi
    const ht = HS - 0.36, f = Math.atan2(u[1], u[0]) + PI / 8, R = 3.2 / Math.cos(PI / 8), sek = Array.from({ length: 8 }, (_, i) => { const a = f + (i / 8) * 2 * PI; return [C[0] + R * Math.cos(a), C[1] + R * Math.sin(a)]; });
    S.b("icNhSiva").duz(dort(-HI, HI, -HI, HI), [sek.slice().reverse()], G + ht, SV); for (let i = 0; i < 8; i++) { const a = sek[(i + 1) % 8], b = sek[i]; S.b("icNhRumi").dort([...a, G + ht], [...b, G + ht], [...b, G + ht + 0.62], [...a, G + ht + 0.62], [0, 0, 2, 0, 2, 1, 0, 1]); cubuk(S, "icNhSiva", [...a, G + ht], [...b, G + ht], 0.05, SV, 6); }
    cokTorna(S, "icNhSiva", C, [[R, G + ht + 0.6], [R - 0.12, G + ht + 0.7], [0.75, G + 11.0]], 8, f, kar(SV, 0.94)); cokTorna(S, "icNhGun", C, [[0.75, G + 11.0], [0.02, G + 11.7]], 8, f); for (const s of [-1, 1]) for (const z of [-1, 1]) S.b("icNhMadal").dort(W(s * 3.1 - 0.3, z * 3.1 - 0.3, ht - 0.01), W(s * 3.1 + 0.3, z * 3.1 - 0.3, ht - 0.01), W(s * 3.1 + 0.3, z * 3.1 + 0.3, ht - 0.01), W(s * 3.1 - 0.3, z * 3.1 + 0.3, ht - 0.01), [0, 0, 1, 0, 1, 1, 0, 1]);
    // İçeri açık kanat (batı duvarına yaslı) ve doğu ucunda kadınlar tarafının kapısı
    { const F = Fy([HI, HI], [HI, -HI]); F.dik("icNhKapi", 2.5, 3.52, y + 0.03, KH - 0.05, 0.1); F.kutu("icNhMese", 3.01, y + 0.03, 0.05, 1.02, KH - 0.08 - y, 0.08); const K = Fy([-HI, HI], [HI, HI]), x = -2.75; K.kutu("icNhMese", x, y, 0.02, 1.16, 2.2, 0.08); K.dik("icNhKapi2", x - 0.46, x + 0.46, y + 0.02, y + 2.06, 0.075); K.kutu("icNhPirinc", x + 0.36, y + 1.0, 0.1, 0.12, 0.025, 0.03); K.kutu("icNhMese", x, y + 2.16, 0.04, 1.26, 0.09, 0.14); }
    camekan(y); sanduka(y); avizeNh();
  }
  // Oyma kafesli korkuluk + koyu çerçeveli camekân
  function camekan(y) {
    const a0 = -3.12, a1 = 3.12, b0 = -0.62, b1 = 1.82, hk = 0.68, hc = 1.92; for (const [p, q, n] of [[[a0, b0], [a1, b0], 3], [[a1, b1], [a0, b1], 3], [[a0, b1], [a0, b0], 1], [[a1, b0], [a1, b1], 1]]) {
      const F = Fy(p, q, G + y), l = F.l, w = l / n; for (let i = 0; i < n; i++) { const x = -l / 2 + (i + 0.5) * w, e = w / 2; for (const [h0, h1] of [[0.03, 0.13], [hk - 0.14, hk - 0.02]]) { F.kutu("icNhMese", x, h0, 0, w, h1 - h0, 0.07); F.dik("icNhKakma", x - e, x + e, h0 + 0.005, h1 - 0.005, 0.037, [0, 0, w / 0.42, 1]); } for (const s of [-1, 1]) { F.kutu("icNhMese", x + s * (e - 0.11), 0.1, 0, 0.12, hk - 0.2, 0.066); const X = x + s * (e - 0.11); S.b("icNhKakma").dort(F.V(X - 0.055, 0.12, 0.035), F.V(X + 0.055, 0.12, 0.035), F.V(X + 0.055, hk - 0.14, 0.035), F.V(X - 0.055, hk - 0.14, 0.035), [0, 0, 0, 1, 1.1, 1, 1.1, 0]); } const xk = e - 0.17; F.dik("icNhKafes", x - xk, x + xk, 0.13, hk - 0.14, 0.012, [0, 0, xk / 0.82, 1]); F.dik("icNhKafes", x - xk, x + xk, 0.13, hk - 0.14, -0.012, [0, 0, xk / 0.82, 1], kar(B, 0.6)); F.kutu("icNhMese", x, hk - 0.03, 0, w, 0.04, 0.1); }
      for (let i = 0; i <= n; i++) { const x = -l / 2 + i * w; F.kutu("icNhMese", x, 0, 0.01, 0.13, hk + 0.06, 0.13); S.b("icNhKakma").dort(F.V(x - 0.05, 0.03, 0.078), F.V(x + 0.05, 0.03, 0.078), F.V(x + 0.05, hk, 0.078), F.V(x - 0.05, hk, 0.078), [0, 0, 0, 1, 1.4, 1, 1.4, 0]); F.kutu("icNhMese", x, hk + 0.05, 0.01, 0.17, 0.035, 0.17, renk("#a5692f")); F.kutu("icNhMese", x, hk + 0.085, 0.01, 0.1, 0.03, 0.1, renk("#a5692f")); }
      const z = -0.09; F.kutu("icNhKoyu", 0, hk, z, l - 0.1, 0.09, 0.07); F.kutu("icNhKoyu", 0, hc - 0.09, z, l - 0.1, 0.09, 0.08); const m = n === 1 ? 2 : 6; for (let i = 0; i <= m; i++) F.kutu("icNhKoyu", -l / 2 + 0.09 + ((l - 0.18) * i) / m + (i % 2 && n > 1 ? 0.18 : 0), hk, z, 0.08, hc - hk, 0.075); F.dik("icKristalCam", -l / 2 + 0.1, l / 2 - 0.1, hk + 0.05, hc - 0.05, z);
    }
    // Üstte çatkı üçgenleri
    for (const a of [-2.55, -0.95, 0.65, 2.3]) for (const s of [-1, 1]) cubuk(S, "icNhKoyu", W(a, 0.6 + s * 1.12, y + hc - 0.03), W(a, 0.6, y + hc + 0.7), 0.042, B, 4);
    // Duvara kadar buzlu camlı bölme
    for (const s of [-1, 1]) { const F = Fy([s > 0 ? 3.12 : -HI, b0], [s > 0 ? HI : -3.12, b0], G + y), l = F.l; F.dik("icKristalBuz", -l / 2, l / 2, 0.1, 1.86, -0.09); for (const h of [0.05, 0.95, 1.83]) F.kutu("icNhKoyu", 0, h, -0.09, l, 0.07, 0.06); for (const e of [-1, 1]) F.kutu("icNhKoyu", e * (l / 2 - 0.04), 0.05, -0.09, 0.07, 1.85, 0.065); }
  }
  // Uzun sanduka: dik yanlı, eğimli iki yüzeyi sırtta düz birleşir; uçları pahlı
  function sanduka(y) {
    const b = 0.6, a0 = -2.75, a1 = 2.75, w = 0.8, h1 = 0.98, h2 = 1.42, sr = 0.2, U = 0.62, N = cep ? 22 : 44, dal = (t, k) => 0.022 * Math.sin(t * 37 + k) * Math.sin(t * 11);
    S.kutu("icNhKoyu", P(0, b), u, G + y, 6.0, 2.1, 0.06, renk("#6a5a4a")); for (const s of [-1, 1]) for (let i = 0; i < N; i++) { const t0 = i / N, t1 = (i + 1) / N, A = (t) => a0 + (a1 - a0) * t, sir = (t) => { const e = Math.min(1, Math.min(t, 1 - t) * (a1 - a0) / U); return h1 + (h2 - h1) * e; }, U1 = (t) => (s < 0 ? t : 1 - t), Y = S.b("icNhOrtu"), q = (t) => [[b + s * (w + 0.05 + dal(t, 1)), 0.05, 0], [b + s * (w + 0.01 + dal(t, 0) * 0.5), h1 * 0.6, 0.27], [b + s * w, h1, 0.52], [b + s * sr, sir(t), 0.97], [b, sir(t) + 0.02, 1]], p = q(t0), r1 = q(t1); for (let j = 0; j < 4; j++) Y.dort(W(A(t0), p[j][0], y + p[j][1]), W(A(t1), r1[j][0], y + r1[j][1]), W(A(t1), r1[j + 1][0], y + r1[j + 1][1]), W(A(t0), p[j + 1][0], y + p[j + 1][1]), [U1(t0), p[j][2], U1(t1), p[j][2], U1(t1), p[j + 1][2], U1(t0), p[j + 1][2]], kar(B, j === 0 ? 0.86 : 1)); }
    for (const a of [a0, a1]) { const Y = S.b("icNhKumas"); Y.dort(W(a, b - w - 0.05, y + 0.05), W(a, b + w + 0.05, y + 0.05), W(a, b + w, y + h1), W(a, b - w, y + h1), [0, 0, 1, 0, 1, 1, 0, 1], kar(B, 0.9)); cubuk(S, "icNhPirinc", W(a + Math.sign(a) * 0.012, b - w, y + 0.27 * 0 + 0.62), W(a + Math.sign(a) * 0.012, b + w, y + 0.62), 0.012, B, 5); }
    // Altın renkli küçük tel çiçekler
    for (const a of [-2.3, -1.1, 0.2, 1.4, 2.4]) { const c = [a, -0.4]; for (let i = 0; i < 5; i++) { const t = (i - 2) * 0.35, e = W(c[0] + 0.12 * Math.sin(t) * 1.6, c[1], y + 0.3 + 0.18 * Math.cos(t)); cubuk(S, "icNhPirinc", W(...c, y + 0.07), e, 0.005, B, 4); S.torna("icNhPirinc", e, [[0.004, e[2] - 0.02], [0.03, e[2]], [0.004, e[2] + 0.02]], 6); } }
  }
  // Üç katlı kristal avize
  function avizeNh() {
    const c = P(0.1, -0.05), y = G + 2.12; cubuk(S, "icNhPirinc", [...c, y + 1.3], [...c, G + 11.2], 0.012, B, 5); S.torna("icNhPirinc", c, [[0.02, y - 0.22], [0.09, y - 0.12], [0.05, y - 0.02], [0.13, y + 0.1], [0.06, y + 0.3], [0.045, y + 0.55], [0.09, y + 0.66], [0.04, y + 0.8], [0.035, y + 1.05], [0.07, y + 1.15], [0.02, y + 1.32]], 16);
    [[0.95, 0.12, 14], [0.62, 0.55, 10], [0.34, 0.95, 6]].forEach(([R, h, n], k) => { for (let i = 0; i < 40; i++) { const p = (j) => { const t = (j / 40) * 2 * PI; return [c[0] + R * 0.86 * Math.cos(t), c[1] + R * 0.86 * Math.sin(t), y + h - 0.06]; }; if (k < 2) cubuk(S, "icNhPirinc", p(i), p(i + 1), 0.013, B, 5); }
      for (let i = 0; i < n; i++) { const t = (i / n) * 2 * PI + k * 0.2, d = [Math.cos(t), Math.sin(t)], q = (s) => [c[0] + d[0] * R * s, c[1] + d[1] * R * s, y + h - 0.17 * Math.sin(s * PI) + (s > 0.8 ? (s - 0.8) * 0.4 : 0)]; for (let j = 0; j < 6; j++) cubuk(S, "icNhPirinc", q(0.05 + (j / 6) * 0.95), q(0.05 + ((j + 1) / 6) * 0.95), 0.011, B, 5); const e = q(1); S.torna("icNhPirinc", e, [[0.01, e[2]], [0.06, e[2] + 0.02], [0.065, e[2] + 0.035], [0.02, e[2] + 0.04]], 10); S.torna("icKureNh", e, [[0.018, e[2] + 0.04], [0.022, e[2] + 0.1], [0.004, e[2] + 0.17]], 8); if (i % 3 === 0) S.torna("icNhDuz", e, [[0.02, e[2] + 0.18], [0.035, e[2] + 0.21], [0.01, e[2] + 0.25]], 8, renk("#1f8a5c")); }
      const m = cep ? 26 : 56; for (const [s, L] of [[0.86, 0.16], [0.6, 0.24], [1, 0.1]]) for (let i = 0; i < m * (0.4 + R * 0.6); i++) { const t = (i / (m * (0.4 + R * 0.6))) * 2 * PI, x = c[0] + R * s * Math.cos(t), z = c[1] + R * s * Math.sin(t), t0 = y + h - 0.07 - (s < 0.7 ? 0.1 : 0); for (let j = 0; j < 3; j++) S.torna("icKristalNh", [x, z], [[0.002, t0 - j * L * 0.34], [0.013, t0 - (j + 0.5) * L * 0.34], [0.002, t0 - (j + 1) * L * 0.34]], 4); } });
  }
  // Çevre (30. tur): yalnız fotoğraflarda görülen parçalar
  return cevre30(S, o, (A) => {
    // Avludaki saksılı küçük palmiyeler ve yapraklı saksılar
    for (const [x, y] of [[-12.6, 8.6], [-13.4, -2.6]]) { const z = A.saksi([x, y], { R: 0.42, H: 0.5, c: "#a4583a" }); A.palmiye([x, y], 1.1, z); } for (const [x, y] of [[-11.4, 9.9], [-14.2, -4.6]]) { const z = A.saksi([x, y], { R: 0.3, H: 0.36, c: "#a4583a" }); A.cali([x, y], { R: 0.36, H: 0.55, n: 280, b: 0.06, z }); }
  });
}

export function nhCanli(o, S, K, sahne) {
  const M = nhMalzeme(S.cep), g = o.G + FL, at = (a, b, h) => { const p = o.P(a, b); return [p[0], g + h, -p[1]]; }, isik = new THREE.SpotLight("#fff6ea", 0, 22, 1.15, 0.9, 1.2); isik.position.set(...at(0.6, -1.2, 9.2)); isik.target.position.set(...at(-0.2, -0.2, 0)); isik.castShadow = true; isik.shadow.mapSize.set(1024, 1024); isik.shadow.camera.near = 0.5; isik.shadow.camera.far = 14; isik.shadow.bias = -0.0015; isik.shadow.normalBias = 0.02; isik.shadow.radius = 5; K.add(isik, isik.target);
  const L = [["#fff8ee", [0, -1.8, 5.8], 7, 14], ["#ffeccc", [0.1, 0.1, 4.4], 3.5, 9], ["#f4f7ff", [0, 2.7, 4.8], 3, 9]].map(([r, p, k, m]) => { const l = new THREE.PointLight(r, 0, m, 1.25); l.position.set(...at(...p)); l.userData.k = k; K.add(l); return l; });
  return {
    isik, dolgu: L[0], icerde(x, y, h) { const [a, b] = o.ab(x, y); return h > g - 0.5 && h < g + 12 && ((Math.abs(a) < HI + 0.02 && Math.abs(b) < HI + 0.02) || (Math.abs(a - KM_) < KW && b > -HW + 0.05 && b < 0 && h < o.G + KH)); },
    zaman(z) { const gc = z.gece > 0.7, e = gc ? 0.95 : 1; isik.userData.g = 15 * e; for (const l of L) l.userData.g = l.userData.k * e; M.icNhGun.emissiveIntensity = gc ? 0.03 : 0.9; M.icKureNh.emissiveIntensity = gc ? 2 : 1.2; },
    yak(a) { isik.intensity = a ? isik.userData.g ?? 15 : 0; for (const l of L) l.intensity = a ? l.userData.g ?? l.userData.k : 0; },
    ortam() { const rt = (this.rt ||= new THREE.WebGLCubeRenderTarget(S.cep ? 128 : 256, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter })), kam = (this.kam ||= new THREE.CubeCamera(0.15, 80, rt)); kam.position.set(...at(-0.4, -2.2, 2.6)); sahne.s.add(kam); const Q = Object.entries(M).filter(([a, m]) => a.startsWith("ic") && m.isMaterial).map((q) => q[1]); for (let i = 0; i < 2; i++) { kam.update(sahne.g, sahne.s); const p = sahne.pm.fromCubemap(rt.texture); for (const q of Q) { q.envMap = p.texture; q.envMapIntensity = i ? 1 : 0.9; q.needsUpdate = !this.pm1; } this.pm0?.dispose(); this.pm0 = p; } this.pm1 = true; sahne.s.remove(kam); }
  };
}
