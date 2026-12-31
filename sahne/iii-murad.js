// SULTAN III. MURAD TÜRBESİ (Ayasofya haziresi, Fatih/İstanbul; Mimar Davud Ağa ve Dalgıç Ahmed Ağa, 1595-1599)
// Dayanak: harita sınırı (OpenStreetMap), Commons'taki serbest lisanslı fotoğraflar, KÜRE Ansiklopedi "Murad III Türbesi" maddesi (İ. Orman). Yükseklikler fotoğraf oranından kestirildi.
// Yerel eksen: P(a,b) a kapının baktığı yön (kuzeydoğu), b dışarıdan bakana göre sağ. h avlu döşemesinden metre.
import { icIsik } from "./bulut-k-isik.js";
import * as THREE from "three";
import { renk, B, ccw, ofset, temel, cepheYap, feneri } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { yum, yuz, sekilN, dortN, kemerN } from "./bursa-ortak.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { gozler } from "./hudavend-hatun-oyma.js";
import { imMalzeme, SR, S_ } from "./iii-murad-doku.js";
import { imIc, imCanli } from "./iii-murad-ic.js";
import { imCevre, komsu } from "./iii-murad-cevre.js";

export const W0 = 0.895, KO = 0.6, AP = 9.35, IA = 8.35, K3 = Math.sqrt(3) / 2; // eksen, iç döşeme kotu, dış ve iç duvarın merkeze uzaklığı
const RD = AP / K3, KT = 0.7, H = 13.3, PA = AP + 4.9, SK = 1.15, HP = 8.1, YK = 4.65, BB = 4.6, BI = 2.28; // köşe yarıçapı, revak yanı pahı, saçak, revak önü, seki, revak duvarı, kemer başlangıcı
export const BEY = renk("#cbc6ba"), GRI = renk("#b5b2aa"), KUR = renk("#8f979d"), KURK = renk("#5b6268");
export const altiYon = (k) => { const t = (k * Math.PI) / 3; return [Math.cos(t), Math.sin(t)]; };
export const uzak6 = (a, b) => { let m = -1e9; for (let k = 0; k < 6; k++) { const [x, y] = altiYon(k); m = Math.max(m, a * x + b * y); } return m; };
// Yol boyunca şerit dokusunun k. sırası; yol saat yönünün tersineyse şerit içeride kalır
export function bant(S, F, ad, p, en, z, k, { kapali = true, oran = 8, r = B } = {}) {
  const N = p.length, nor = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / L, (b[0] - a[0]) / L]; }, v0 = 1 - (k + 1) / SR + 0.004, v1 = 1 - k / SR - 0.004;
  const ic = p.map((q, i) => { const a = kapali || i ? p[(i + N - 1) % N] : null, c = kapali || i < N - 1 ? p[(i + 1) % N] : null, n1 = a ? nor(a, q) : nor(q, c), n2 = c ? nor(q, c) : n1, m = Math.max(0.4, 1 + n1[0] * n2[0] + n1[1] * n2[1]); return [q[0] + ((n1[0] + n2[0]) / m) * en, q[1] + ((n1[1] + n2[1]) / m) * en]; }); let u = 0;
  for (let i = 0; i < (kapali ? N : N - 1); i++) { const j = (i + 1) % N, L = Math.hypot(p[j][0] - p[i][0], p[j][1] - p[i][1]) / (en * oran); if (L < 1e-5) continue; S.b(ad).dort(F.V(...p[i], z), F.V(...p[j], z), F.V(...ic[j], z), F.V(...ic[i], z), [u, v0, u + L, v0, u + L, v1, u, v1], r); u += L; }
}
export const kemerY = (x, w, y0, h, dik = 0.62, n = 14) => { const s = w * dik; return [[x + w / 2, y0], ...kemerN(w / 2, s, y0 + h - s, n, x).reverse(), [x - w / 2, y0]]; };
export const ters = (L) => L.slice().reverse();
// Kemer taşları: açıklığın çevresinde iki renkli dilimler
export function kemerTas(F, ad, x, W, Hh, y, z, en, n, renkF, kal = 0) {
  const nk = (t, d) => { const q = kemerN(W, Hh, y, 60, x), i = Math.min(59, Math.floor(t * 60)), f = t * 60 - i, a = q[i], b = q[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, g = Math.min(1, Math.abs(t - 0.5) * 12); return [a[0] + (b[0] - a[0]) * f - ((b[1] - a[1]) / L) * d * g, a[1] + (b[1] - a[1]) * f + ((b[0] - a[0]) / L) * d * g + (1 - g) * d * 1.08]; };
  for (let k = 0; k < n; k++) { const t0 = k / n, t1 = (k + 1) / n, tm = (t0 + t1) / 2, L = [nk(t0, 0), nk(t0, en), nk(tm, en), nk(t1, en), nk(t1, 0), nk(tm, 0)].reverse(); if (kal) F.sek(ad(k), sekilN(L), z, kal, renkF(k)); else F.yuzey(ad(k), sekilN(L), z, 1, renkF(k)); }
}

export function iiiMurad(S) {
  const kay = S.t?.kay || [2.7, -14.7], C = [2.7 - kay[0], -14.7 - kay[1]], u = [Math.cos(W0), Math.sin(W0)], v = [-u[1], u[0]], P = (a, b) => [C[0] + u[0] * a + v[0] * b, C[1] + u[1] * a + v[1] * b], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * u[0] + Y * u[1], X * v[0] + Y * v[1]]; };
  const Z = S.ham(...C) + 0.1, G = Z + KO, cok = (L) => ccw(L.map((q) => P(...q))), h2 = RD / 2, DV = [[AP, -h2 + KT], [AP, h2 - KT], [AP - KT * K3, h2 + KT / 2], [0, RD], [-AP, h2], [-AP, -h2], [0, -RD], [AP - KT * K3, -h2 - KT / 2]], D = DV.map((q) => P(...q)); let cep = !!S.cep; // telefon bilgisi kurucudan sonra gelir
  const YUZ = [0, -1, 1, 2, 3, 4, 5, -1]; // dış yüzlerin altıgendeki sırası; -1 pah
  let kat = Z;
  const serbest = (x, y) => { const [a, b] = ab(x, y), Bb = Math.abs(b), q = uzak6(a, b); kat = Z;
    if (a > IA - 0.35 && a < PA + 1.7 && Bb < (a < AP + 0.1 ? 0.45 : 1.6)) { kat = a > PA + 0.3 ? Z + Math.max(0, KO - (a - PA - 0.3) * 0.5) : G; return true; }
    if (a >= AP - 0.2 && a < PA + 0.4 && Bb < 5.3) return false; if (a > 5.7 && a < 6.4 && b > -0.4 && b < 0.85) { kat = G; return true; } if (q > AP + 0.35) return undefined; if (q > IA - 0.35) return false; kat = G;
    for (let k = 0; k < 6; k++) { const t = ((k + 0.5) * Math.PI) / 3; if (Math.hypot(a - 7.6 * Math.cos(t), b - 7.6 * Math.sin(t)) < 0.7) return false; } return q > 6.25; };
  const o = {
    merkez: C, yari: 12.5, on: u, P, T: P, ab, G, Z, u, v, get cep() { return !!S.cep; }, serbest, get icKat() { return kat; }, icMerkez: C, tepe: 21.4, vakit: "sabah", eskiMezar: true, yer: (x, y, h) => Z + (h - Z) * yum(36, 62, Math.hypot(x - C[0], y - C[1])), duz: [36, 62],
    sil: (b) => /Selim Türbesi|Selim II|III\. Mura[dt]|III\. Mehme[dt]|Şehzadeler Türbesi/.test(b.ad || "") || Math.hypot(b.m[0] - C[0], b.m[1] - C[1]) < 11 || komsu(kay).some((q) => Math.hypot(b.m[0] - q[0], b.m[1] - q[1]) < 5),
    dolu: [D, cok([[AP - 0.3, -5.2], [PA + 0.2, -5.2], [PA + 0.2, 5.2], [AP - 0.3, 5.2]]), ...komsu(kay).map(([x, y, R]) => Array.from({ length: 8 }, (_, i) => [x + R * Math.cos((i + 0.5) * 0.7854), y + R * Math.sin((i + 0.5) * 0.7854)]))],
    alan: [["tasZ", cok([[-11.2, -34], [33, -40], [33, 22], [-11.2, 24]])]], agac: [["servi", ...P(-14.6, 13), 1.15], ["cinar", ...P(-17.5, 4), 1.6], ["cinar", ...P(-18, -9), 1.6], ["cinar", ...P(-17, 16), 1.5]],
    yayDar: [-8, 2], bakis: { u: [u[0] * 0.995 - v[0] * 0.09, u[1] * 0.995 - v[1] * 0.09], e: 0.09, d: 33 }, yuru: [...P(21, 1.5), ...P(14, 0)], engeller: [], icMalzeme: () => imMalzeme(S.cep), icCanli: (K, s) => { const n = K.children.length; return icIsik(imCanli(o, S, K, s), K, n, imMalzeme(S.cep), { cam: ["icImGun", "icImVitray"], orta: [P(0, 0)[0], o.G + 4.5, -P(0, 0)[1]], guc: 9, renk: "#e8ecee", spot: 0.5, nokta: 0.24, ortam: 0.6 }); }
  };
  const W = (a, b, h) => [...P(a, b), Z + h], I = (a, b, h) => [...P(a, b), G + h], halka = (t, q, h) => I(q * Math.cos(t), q * Math.sin(t), h), D_ = Math.PI / 180;
  o.ziyaret = () => [
    { yol: [W(24.5, 3.5, 2.6), W(22, 2.6, 1.8)], bak: W(9, 0.4, 6.8), ad: "Sultan III. Murad Türbesi", yazi: "Sultan III. Murad 1595'te vefat edince Ayasofya haziresine defnedildi. Türbesine Mimar Davud Ağa başladı, Dalgıç Ahmed Ağa 1599'da tamamladı." },
    { yol: [W(20, 0.6, 1.8), W(17.2, 0.3, 1.9)], bak: W(11, 0, 6.9), ad: "Üç gözlü revak", yazi: "Orta kemer yüksek, yanlardakiler alçaktır. Tavandaki lacivert kalem işleri ve kûfî yazılar 1978'de sıvanın altından çıkarıldı." },
    { yol: [W(14.2, 0.9, 2.25), W(12.9, 0.4, 2.3)], bak: W(AP, 3.44, 3.9), ad: "Çini panolardaki dualar", yazi: "Sağdaki panonun üstünde “Allah'ım, senden dünyada ve âhirette af ve âfiyet dilerim” duası, soldakinin üstünde “Sen affedicisin, affı seversin, beni affet” duası yazılıdır." },
    { yol: [W(13.6, -0.3, 2.25), W(13.5, 0, 2.25)], bak: W(AP, 0, 3.9), ad: "Kapı", yazi: "Kapı, mukarnaslı bir nişin içindedir. Sedef kakmalı ahşap kanatları Dalgıç Ahmed Ağa, madenî parçalarını İsmail adlı usta yaptı." },
    { yol: [W(10.4, 0, 2.2), I(7.4, 0, 1.6), I(6.0, 0.3, 1.75)], bak: I(-3, -0.4, 2.4), ad: "Huzura giriş", yazi: "Karşıdaki en büyük sanduka Sultan III. Murad'ındır. Eşi Safiye Sultan, şehzadeleri ve kızları da burada yatar. İçeride bugün elli sanduka vardır." },
    { yol: [I(7.0, 2.2, 1.7), halka(30 * D_, 8.75, 1.7), halka(48 * D_, 7.6, 1.8)], bak: halka(-92 * D_, 8.3, 3.7), ad: "Lacivert yazı kuşağı", yazi: "Beyaz celî sülüs yazı kapının solunda besmele ve Mülk sûresiyle başlar, bütün odayı dolaşır. Kapının sağında aynı sûrenin 22. âyeti okunur." },
    { yol: [halka(75 * D_, 7.8, 1.7), halka(90 * D_, 8.75, 1.7), halka(110 * D_, 6.75, 1.8)], bak: halka(140 * D_, 8.3, 2.5), ad: "İznik çinileri", yazi: "Pencerelerin arasını mercan kırmızısı madalyon zincirleri ve mavi hatâyîler süsler. Kapının karşısındaki üç duvarda altta üçer pencere vardır." },
    { yol: [halka(136 * D_, 7.5, 1.7), halka(150 * D_, 8.75, 1.65), halka(172 * D_, 7.0, 1.6)], bak: I(0.6, 0, 15), ad: "Kubbe", yazi: "Kubbeyi altı mermer sütun ve kırmızı-beyaz geçmeli kemerler taşır. Kalem işi göbekte Fâtiha sûresi yazılıdır. Dıştaki kurşun kaplı kubbe bundan ayrıdır." }
  ];
  o.insan = () => [[...P(17.9, -3.4), Z, P(10, 0), "dua", "amca", 1], [...P(20.4, -4.9), Z, P(10, 1), "bagli", "hanim"], [...P(18.6, 6.3), Z, P(9, 3), "dua", "genc"], [...halka(96 * D_, 7.4, 0), P(-2, 0), "dua", "amca"]];
  o.yap = () => { cep = !!S.cep; if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => Math.hypot(x - C[0], y - C[1]) > 26); govde(); cati(); revak(); kapiDuvari(); imCevre(S, o, kay); imIc(S, o); for (const q of [[17, 8.6], [20, -8.5]]) feneri(S, P(...q)); };

  const Fy = (p, q, g = Z) => yuz(S, P(...p), P(...q), g), kar = (c, k) => c.map((x) => x * k), mu = (i) => 0.93 + 0.08 * Math.sin(i * 7.7), KIRB = (k) => (k % 2 ? "imBres" : "imMermer");
  function cerceve(F, x0, x1, y0, y1, L, ad = "imDuz", c = BEY) { for (const [p, e, z] of L) { const a = x0 + p, b = x1 - p, h0 = y0 + p, h1 = y1 - p; for (const X of [a + e / 2, b - e / 2]) F.kutu(ad, X, h0, z / 2, e, h1 - h0, z, c); for (const Yy of [h0, h1 - e]) F.kutu(ad, (a + b) / 2, Yy, z / 2, b - a - 2 * e, e, z, c); } }
  const petekli = (F, x, w, y, h) => { const L = kemerY(x, w, y, h); F.pano("imCam", sekilN(L), -0.34); F.pano("imPetek", sekilN(L), -0.22); };
  function altPencere(F, x) { cerceve(F, x - 0.84, x + 0.84, 1.18, 3.63, [[0, 0.1, 0.09], [0.1, 0.09, 0.05], [0.19, 0.06, 0.03]]); F.dik("imGolge", x - 0.6, x + 0.6, 1.4, 3.4, -0.5); const r = renk("#22292b"); for (let k = 0; k <= 7; k++) cubuk(S, "demir", F.V(x - 0.58 + (k * 1.16) / 7, 1.4, -0.1), F.V(x - 0.58 + (k * 1.16) / 7, 3.4, -0.1), 0.014, r, 5); for (let k = 1; k < 13; k++) cubuk(S, "demir", F.V(x - 0.6, 1.4 + k * 0.154, -0.1), F.V(x + 0.6, 1.4 + k * 0.154, -0.1), 0.014, r, 5); }
  // Üst pencere: düz çerçeve içinde dilimli kaş kemer silmesi
  function ustPencere(F, x, w, y, h) { petekli(F, x, w, y, h); cerceve(F, x - w / 2 - 0.3, x + w / 2 + 0.3, y - 0.24, y + h + 0.42, [[0, 0.07, 0.05], [0.07, 0.05, 0.025]]); for (const [e, r] of [[0.05, 0.03], [0.17, 0.045]]) { const W2 = w / 2 + e, y0 = y + h - w * 0.62, L = Array.from({ length: 29 }, (_, i) => { const t = -1 + i / 14, k = kemerN(W2, w * 0.62 + e, y0, 28, x)[i], d = e > 0.1 ? 0.03 * Math.abs(Math.sin(t * 9.42)) : 0; return [k[0], k[1] + d]; }); for (let k = 1; k < L.length; k++) cubuk(S, "imDuz", F.V(...L[k - 1], 0.01), F.V(...L[k], 0.01), r, BEY, 5); if (e < 0.1) for (const s of [-1, 1]) cubuk(S, "imDuz", F.V(x + s * W2, y, 0.01), F.V(x + s * W2, y0, 0.01), r, BEY, 5); } }

  function govde() {
    temel(S, "imTas", ofset(D, 0.26), Z + 0.02, GRI); for (const [d, y, h] of [[0.26, 0, 0.36], [0.3, 0.36, 0.08], [0.2, 0.44, 0.1], [0.1, 0.54, 0.08]]) S.silme("imMermer", D, Z + y, h, d, BEY);
    DV.forEach((p, i) => {
      const q = DV[(i + 1) % 8], F = Fy(p, q), l = F.l, k = YUZ[i]; if (k < 0) { cepheYap(S, "imTas", P(...p), P(...q), Z, H, [], { r: B, kalin: 0.6, cam: false }); return; }
      // Pencereler altıgen yüzün ortasına göre
      const n = altiYon(k), t = [-n[1], n[0]], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], ox = -(m[0] * t[0] + m[1] * t[1]);
      if (k === 0) { cepheYap(S, "imTas", P(...p), P(...q), Z, H, [{ x: l / 2, w: 2.46, y: KO, h: 6.3, t: "duz", c: null, iz: "yok" }, ...[[0, 0.86, 2.35], [-1.02, 0.8, 1.95], [1.02, 0.8, 1.95]].map(([x, w, h]) => ({ x: l / 2 + x, w, y: 9.1, h, t: "sivri", c: null, iz: "yok" }))], { r: B, kalin: 0.35, cam: false }); for (const [x, w, h] of [[0, 0.86, 2.35], [-1.02, 0.8, 1.95], [1.02, 0.8, 1.95]]) petekli(F, x, w, 9.1, h); kemerTas(F, KIRB, 0, 1.62, 2.45, 9.2, 0.004, 0.42, 21, (j) => kar(B, mu(j)), 0.03); return; }
      const X = [-2.5, 0, 2.5].map((x) => x + ox), L = X.flatMap((x) => [{ x: l / 2 + x, w: 1.2, y: 1.4, h: 2.0, t: "duz" }, { x: l / 2 + x, w: 1.13, y: 5.45, h: 2.48, t: "sivri" }, { x: l / 2 + x, w: 1.1, y: 9.3, h: 2.2, t: "sivri" }]).map((z) => ({ ...z, c: null, iz: "yok" }));
      cepheYap(S, "imTas", P(...p), P(...q), Z, H, L, { r: kar(B, mu(k)), kalin: 0.5, cam: false }); for (const x of X) { altPencere(F, x); ustPencere(F, x, 1.13, 5.45, 2.48); ustPencere(F, x, 1.1, 9.3, 2.2); }
    });
    // Köşelerde gömme yuvarlak ayaklar
    DV.forEach((p, i) => { const on = i < 3 || i === 7, r = on ? 0.17 : 0.33, m = P(p[0] * 0.992, p[1] * 0.992); S.torna("imMermer", m, [[r + 0.09, Z + 0.3], [r + 0.09, Z + 0.72], [r + 0.02, Z + 0.86], [r, Z + 0.95], [r, Z + 11.8], [r + 0.06, Z + 11.87], [r + 0.06, Z + 11.97], [r, Z + 12.03], [r, Z + 12.45]], cep ? 12 : 20, B, 0.6, 0.25); });
    // Mukarnaslı saçak ve palmetli taç
    DV.forEach((p, i) => { const q = DV[(i + 1) % 8], F = Fy(p, q), l = F.l / 2, M = (a, h, d) => F.V(a, h, d), k = cep ? { ek: 0.08, n: 5, m: 4 } : { ek: 0.08, n: 7, m: 5 }; F.kutu("imDuz", 0, 12.27, 0.03, 2 * l, 0.07, 0.1, BEY); gozler(ag, S.b("imDuz"), M, -l, l, 0.36, 12.35, 12.67, 0.02, 0.17, () => BEY, k); gozler(ag, S.b("imDuz"), M, -l, l, 0.3, 12.67, 12.97, 0.17, 0.34, () => BEY, k); });
    S.silme("imMermer", D, Z + 12.97, 0.12, 0.42, BEY); S.silme("imMermer", D, Z + 13.09, 0.1, 0.36, BEY); const T = ofset(D, 0.34); T.forEach((p, i) => { const q = T[(i + 1) % T.length], F = yuz(S, p, q, Z), n = Math.round(F.l / 0.46); for (let j = 0; j < n; j++) { const x = -F.l / 2 + ((j + 0.5) * F.l) / n, w = F.l / n / 2; F.sek("imDuz", sekilN([[x - w, 13.19], [x + w, 13.19], [x + w * 0.86, 13.33], [x + w * 0.5, 13.45], [x, 13.55], [x - w * 0.5, 13.45], [x - w * 0.86, 13.33]]), -0.1, 0.1, BEY); } });
  }
  function cati() {
    S.b("kursun").duz(ofset(D, 0.3), [Array.from({ length: 40 }, (_, i) => [C[0] + 8.4 * Math.cos((i * Math.PI) / 20), C[1] + 8.4 * Math.sin((i * Math.PI) / 20)])], Z + 13.23, KUR); const y = Z + 13.5, R = 8.8, HK = 6.2; S.torna("kursun", C, [[R + 0.35, Z + 13.23], [R + 0.3, Z + 13.55], [R + 0.05, Z + 13.68]], 64, KUR); S.kubbe(C, y, R, HK, cep ? 48 : 64); const nk = cep ? 40 : 60; for (let i = 0; i < nk; i++) { const t = (i / nk) * 6.28319, p = (e) => [C[0] + (R + 0.015) * Math.cos(e) * Math.cos(t), C[1] + (R + 0.015) * Math.cos(e) * Math.sin(t), y + (HK + 0.015) * Math.sin(e)]; for (let j = 0; j < 8; j++) cubuk(S, "kursun", p((j / 8) * 1.45), p(((j + 1) / 8) * 1.45), 0.03, KUR, 4); }
    for (let i = 0; i < 6; i++) for (const e of [-0.12, 0.12]) mazgal(C, W0 + ((i + 0.5) * Math.PI) / 3 + e, R - 0.42, y - 0.05, 0.72, 1.8, 1.9); S.torna("altin", C, [[0.6, y + HK - 0.05], [0.62, y + HK + 0.2], [0.4, y + HK + 0.55], [0.12, y + HK + 0.75]], 18); S.alem(C, y + HK + 0.6, 1.1);
  }
  function mazgal(m, t, q, y, w, h, der) { const d = [Math.cos(t), Math.sin(t)], c = [m[0] + d[0] * (q + 0.42), m[1] + d[1] * (q + 0.42)], s = [-d[1], d[0]], F = yuz(S, [c[0] - s[0] * w, c[1] - s[1] * w], [c[0] + s[0] * w, c[1] + s[1] * w], y), L = kemerY(0, w * 0.7, 0.06, h - 0.2, 0.5, 10), Ld = kemerY(0, w, 0, h, 0.5, 10); F.sek("kursun", sekilN(Ld, [ters(kemerY(0, w * 0.7, 0.061, h - 0.2, 0.5, 10))]), -0.12, 0.14, renk("#737b81")); F.pano("imCam", sekilN(L), -0.12); F.pano("imPetek", sekilN(L), -0.06, B, [0.8, 0.7]); for (let k = 1; k < Ld.length; k++) S.b("kursun").dort(F.V(...Ld[k - 1], -0.1), F.V(...Ld[k], -0.1), F.V(...Ld[k], -der), F.V(...Ld[k - 1], -der), [0, k / 8, 0, (k + 1) / 8, 0.5, (k + 1) / 8, 0.5, k / 8], KUR); }

  // Mukarnaslı sütun başlığı; altında yaldızlı bilezik
  const baslik = (c, r, h0, h1, ad = "imDuz") => { S.torna("imAltin", c, [[r, Z + h0 - 0.12], [r + 0.05, Z + h0 - 0.09], [r + 0.01, Z + h0 - 0.05], [r + 0.05, Z + h0 - 0.01], [r, Z + h0 + 0.02]], 20); const H3 = h1 - h0 - 0.12; S.torna(ad, c, [[r, Z + h0], [r + 0.04, Z + h0 + H3 * 0.3], [r + 0.15, Z + h0 + H3]], 12, kar(BEY, 0.9)); for (let j = 0; j < 3; j++) { const n = 12, q = r + 0.01 + j * 0.05, w = 0.075 + j * 0.018; for (let k = 0; k < n; k++) { const t = W0 + ((k + (j % 2) * 0.5) / n) * 6.283; S.torna(ad, [c[0] + q * Math.cos(t), c[1] + q * Math.sin(t)], [[0.008, Z + h0 + H3 * (j * 0.3)], [w * 0.7, Z + h0 + H3 * (j * 0.3 + 0.2)], [w, Z + h0 + H3 * (j * 0.3 + 0.38)]], 5, BEY); } } S.kutu(ad, c, u, Z + h1 - 0.12, 2 * r + 0.34, 2 * r + 0.34, 0.12, BEY); };
  function revak() {
    const BV = [-BB, -BI, BI, BB], as = PA - 0.27, dik = (ad, a0, a1, b0, b1, h0, h1, c = B) => S.kutu(ad, P((a0 + a1) / 2, (b0 + b1) / 2), u, Z + h0, a1 - a0, b1 - b0, h1 - h0, c);
    for (const e of [-1, 1]) { const [b0, b1] = e < 0 ? [-5.02, -1.93] : [1.93, 5.02]; dik("imMermer", AP, PA + 0.12, b0, b1, -0.5, SK); dik("imMermer", AP, PA + 0.24, e < 0 ? b0 - 0.12 : b0, e < 0 ? b1 : b1 + 0.12, -0.5, 0.3); dik("imDuz", AP, PA + 0.16, e < 0 ? b0 - 0.04 : b0, e < 0 ? b1 : b1 + 0.04, SK - 0.09, SK - 0.02, BEY); }
    dik("imMermer", AP - 0.6, PA + 0.35, -1.93, 1.93, -0.5, KO); dik("imMermer", PA + 0.3, PA + 0.75, -2.2, 2.2, -0.5, 0.4); dik("imMermer", PA + 0.7, PA + 1.2, -2.7, 2.7, -0.5, 0.2);
    for (const b of BV) { const c = P(as, b), r = 0.235; S.torna("imAltin", c, [[r + 0.03, Z + SK], [r + 0.06, Z + SK + 0.05], [r + 0.02, Z + SK + 0.1]], 20); S.torna("imBres", c, [[r, Z + SK + 0.08], [r - 0.025, Z + 3.95]], 24, B, 2, 0.7); baslik(c, r - 0.02, 3.97, YK); }
    // Kemerli duvarlar: önde üç, yanlarda birer; içte iki ara kemer
    const duvar = (p, q, kem, kal, cam = 1) => { const F = Fy(p, q, Z), h = F.l / 2, L = [[-h, YK]]; for (const [x, W2, r] of kem) L.push(...kemerN(W2, r, YK, 24, x)); L.push([h, YK], [h, HP], [-h, HP]); F.sek("imMermer", sekilN(L), -kal, kal, B); const K = Fy(q, p, Z);
      for (const [x, W2, r, n] of kem) { kemerTas(F, KIRB, x, W2, r, YK, 0.004, 0.4, n, (k) => kar(B, mu(k)), 0.015); kemerTas(K, KIRB, -x, W2, r, YK, kal + 0.004, 0.4, n, (k) => kar(B, mu(k)), 0.015); const A = kemerN(W2 - 0.012, r - 0.012, YK, 24, x); for (let k = 1; k < A.length; k++) { const c = Math.min(n - 1, (((k - 0.5) / 24) * n) | 0); S.b(KIRB(c)).dort(F.V(...A[k - 1], 0.01), F.V(...A[k], 0.01), F.V(...A[k], -kal - 0.01), F.V(...A[k - 1], -kal - 0.01), [0, k / 9, 0, (k + 1) / 9, 0.2, (k + 1) / 9, 0.2, k / 9], kar(B, 0.92)); }
        if (cam) { const z = -kal / 2, A2 = kemerN(W2 - 0.05, r - 0.05, YK + 0.1, 24, x), sh = sekilN([[x - W2 + 0.05, YK + 0.1], ...A2, [x + W2 - 0.05, YK + 0.1]]); F.yuzey("imPetekT", sh, z, W2 > 1.5 ? 0.62 : 0.8); for (let k = 1; k < A2.length; k++) cubuk(S, "imDuz", F.V(...A2[k - 1], z), F.V(...A2[k], z), 0.055, renk("#f1efe8"), 4); F.kutu("imDuz", x, YK, z, 2 * W2 - 0.04, 0.14, 0.12, renk("#f1efe8")); if (W2 > 1.5) F.kutu("imDuz", x, YK + 0.1, z, 0.17, r - 0.15, 0.12, renk("#f1efe8")); F.kutu("imYesil", x, YK - 0.13, z, 2 * W2, 0.13, 0.16, renk("#6b3a28")); } } return F; };
    const XR = (BB + BI) / 2, ED = BB + 0.28; duvar([PA, -ED], [PA, ED], [[-XR, 0.88, 1.12, 13], [0, 1.97, 2.55, 25], [XR, 0.88, 1.12, 13]], 0.5); const l = PA - 0.5 - AP, m = [0.08, l / 2 - 0.36, 2.4, 25], m2 = [-0.08, l / 2 - 0.36, 2.4, 25]; duvar([PA - 0.5, ED], [AP, ED], [m], 0.42); duvar([AP, -ED], [PA - 0.5, -ED], [m2], 0.42); duvar([PA - 0.5, BI + 0.2], [AP, BI + 0.2], [m], 0.4, 0); duvar([AP, -BI - 0.2], [PA - 0.5, -BI - 0.2], [m2], 0.4, 0);
    // Duvara yaslı gri mermer sütunlar
    for (const b of [-BB, -BI, BI, BB]) { const c = P(AP + 0.24, b); S.torna("imAltin", c, [[0.2, Z + SK], [0.23, Z + SK + 0.05], [0.19, Z + SK + 0.1]], 16); S.torna("imMermer", c, [[0.19, Z + SK + 0.05], [0.18, Z + 3.97]], 18, kar(B, 0.92), 1, 0.3); baslik(c, 0.18, 3.97, YK); }
    // Tavanlar: ortada aynalı tonoz, yanlarda düz
    { const a0 = AP + 0.02, a1 = PA - 0.5, b0 = 2.08, n = 16, h = (s, t) => { const q = Math.max(Math.abs(s), Math.abs(t)); return 7.6 + 0.42 * Math.sin(Math.min(1, (1 - q) / 0.34) * 1.5708); }; for (const e of [-1, 1]) { dik("imDuz", a0, a1, e * b0 - 0.06, e * b0 + 0.06, 7.36, 7.56, BEY); } for (const a of [a0 + 0.05, a1 - 0.05]) dik("imDuz", a - 0.05, a + 0.05, -b0, b0, 7.36, 7.56, BEY);
      ag(S.b("imTavan"), (i, j) => { const s = -1 + (2 * i) / n, t = -1 + (2 * j) / n; return W((a0 + a1) / 2 + (s * (a1 - a0)) / 2, t * b0, h(s, t) - 0.12); }, n, n, B, (i, j) => [j / n, 1 - i / n]);
      for (const e of [-1, 1]) { const q0 = e > 0 ? BI + 0.2 : -ED + 0.42, q1 = q0 + BB - BI - 0.34, hh = 7.2; S.b("imYanT").dort(W(a0, q0, hh), W(a1, q0, hh), W(a1, q1, hh), W(a0, q1, hh), [0, 0, 0, 1, 1, 1, 1, 0], B); for (const b of [q0, q1]) dik("imDuz", a0, a1, b - 0.07, b + 0.07, 7.08, 7.2, BEY); } }
    // Gergiler
    const dem = (p, q, r = 0.035) => cubuk(S, "imYesil", p, q, r, B, 6); for (const b of BV) dem(W(as, b, YK + 0.02), W(AP + 0.2, b, YK + 0.02));
    // Çatı: kurşun kenarlı düz örtü ve ortadaki basık kubbe
    dik("imDuz", AP, PA + 0.12, -ED - 0.1, ED + 0.1, HP - 0.1, HP, BEY); dik("kursun", AP, PA + 0.3, -ED - 0.3, ED + 0.3, HP, HP + 0.09, KURK);
    { // eğimli kurşun örtü ve ortasındaki basık kubbe
      const e = ED + 0.32, a1 = PA + 0.32, h0 = HP + 0.09, h1 = HP + 0.62, g = 2.12, a2 = AP + 4.4, c = P(AP + 2.3, 0), nk = [[AP, -e, h0], [a1, -e, h0], [a1, e, h0], [AP, e, h0]], ic = [[AP, -g, h1], [a2, -g, h1], [a2, g, h1], [AP, g, h1]], cz = (p, q, r) => cubuk(S, "kursun", W(...p), W(...q), r, KUR, 4), ar = (p, q, t) => p.map((x, i) => x + (q[i] - x) * t);
      for (let i = 0; i < 3; i++) { const L = Math.hypot(nk[i][0] - nk[i + 1][0], nk[i][1] - nk[i + 1][1]); S.b("kursun").dort(W(...nk[i]), W(...nk[i + 1]), W(...ic[i + 1]), W(...ic[i]), [0, 0, L / 1.6, 0, L / 1.6 - 1, 1.2, 1, 1.2], KUR); const m = Math.round(L / 0.62); for (let k = 0; k <= m; k++) cz(ar(nk[i], nk[i + 1], k / m), ar(ic[i], ic[i + 1], k / m), 0.022); }
      S.b("kursun").duz(ccw(ic.map((q) => P(q[0], q[1]))), null, Z + h1, KUR); S.torna("kursun", c, [[2.2, Z + h1], [2.12, Z + h1 + 0.1]], 36, KUR); S.kubbe(c, Z + h1 + 0.08, 2.1, 1.05, 36);
      S.torna("imDuz", c, [[0.2, Z + h1 + 1.1], [0.07, Z + h1 + 1.22], [0.16, Z + h1 + 1.36], [0.06, Z + h1 + 1.5], [0.12, Z + h1 + 1.62], [0.04, Z + h1 + 1.74], [0.01, Z + h1 + 2.0]], 12, renk("#cfcac0"));
      for (let i = 0; i < 20; i++) { const t = (i / 20) * 6.28319, p = (q) => [c[0] + 2.115 * Math.cos(q) * Math.cos(t), c[1] + 2.115 * Math.cos(q) * Math.sin(t), Z + h1 + 0.08 + 1.062 * Math.sin(q)]; for (let j = 0; j < 5; j++) cubuk(S, "kursun", p((j / 5) * 1.4), p(((j + 1) / 5) * 1.4), 0.022, KUR, 4); }
    }
    // Yan gözlerin mermer korkulukları ve sultanın adını taşıyan levha
    const kork = (p, q) => { const F = Fy(p, q, Z), l2 = F.l; F.kutu("imMermer", 0, SK, 0, l2, 0.62, 0.12); F.kutu("imDuz", 0, SK + 0.62, 0, l2, 0.09, 0.18, BEY); cerceve(F, -l2 / 2 + 0.12, l2 / 2 - 0.12, SK + 0.1, SK + 0.54, [[0, 0.03, 0.075]]); }; for (const e of [-1, 1]) { kork([as, e > 0 ? BI + 0.24 : -BB + 0.24], [as, e > 0 ? BB - 0.24 : -BI - 0.24]); e > 0 ? kork([as - 0.24, BB], [AP + 0.42, BB]) : kork([AP + 0.42, -BB], [as - 0.24, -BB]); }
    { const c = P(PA + 0.75, -3.6), F = yuz(S, P(PA + 0.75, -4.2), P(PA + 0.75, -3.0), Z); for (const e of [-0.32, 0.32]) cubuk(S, "demir", F.V(e, 0), F.V(e, 1.05), 0.02, renk("#17191b"), 6); S.b("imDuz").dort(F.V(-0.5, 1.0, 0.16), F.V(0.5, 1.0, 0.16), F.V(0.5, 1.52, -0.12), F.V(-0.5, 1.52, -0.12), [0, 0, 1, 0, 1, 1, 0, 1], renk("#d9d3b4")); S.levha("SULTAN III. MURAD TÜRBESİ", [c[0] + u[0] * 0.17, c[1] + u[1] * 0.17], u, Z + 0.88, 0.8, 0.1, "#d9d3b4", "#2a2620"); }
  }
  // Yaldızlı gülçe: ortadan dışa büyüyen, üst üste binen yapraklar
  function gulce(F, x, y, r, z) { S.b("imGul").geo(diskG(r, 30), F.mat(x, y, z), kar(B, 0.7), 1); const el = (X, Y, a, b, t, zz, c) => F.yuzey("imGul", sekilN(Array.from({ length: 10 }, (_, i) => { const q = (i / 10) * 6.2832, p = a * Math.cos(q), s = b * Math.sin(q); return [X + p * Math.cos(t) - s * Math.sin(t), Y + p * Math.sin(t) + s * Math.cos(t)]; })), zz, 1, c); [[20, 0.82], [18, 0.64], [15, 0.46], [11, 0.3], [7, 0.16]].forEach(([n, q], j) => { for (let k = 0; k < n; k++) { const t = ((k + (j % 2) * 0.5) / n) * 6.2832, b = (r * q * 3.3) / n, X = x + r * q * Math.cos(t), Y = y + r * q * Math.sin(t), h = z + 0.006 + j * 0.01; el(X, Y, r * 0.17, b, t, h + (k % 2) * 0.001, [0.6, 0.5, 0.34]); el(X - r * 0.012 * Math.cos(t), Y - r * 0.012 * Math.sin(t), r * 0.145, b * 0.84, t, h + 0.003 + (k % 2) * 0.001, k % 2 ? B : [0.9, 0.85, 0.78]); } }); }

  /* ---- Giriş duvarı ---- */
  function kapiDuvari() {
    const F = Fy([AP, -4.88], [AP, 4.88], Z), z0 = 0.015;
    for (const e of [-1, 1]) { // çini panolar ve dua yazılı alınlıklar; bakana göre sağda DUA[0], solda DUA[1]
      const X = (e * (BB + BI)) / 2, w = 0.76, y0 = SK + 0.3, y1 = 4.12; cerceve(F, X - w - 0.14, X + w + 0.14, y0 - 0.14, y1 + 0.14, [[0, 0.07, 0.08], [0.07, 0.07, 0.04]]); F.dik("imPano", X - w, X + w, y0, y1, z0); const L = kemerY(X, 1.62, 4.4, 1.2, 0.6, 16), k = e > 0 ? 0 : 1, q = new THREE.ShapeGeometry(sekilN(L), 14), U = q.attributes.uv, p = q.attributes.position; for (let i = 0; i < p.count; i++) U.setXY(i, (p.getX(i) - X + 0.81) / 1.62, 1 - (k + 1) / 2 + ((p.getY(i) - 4.4) / 1.2) * 0.5); S.b("imAlin").geo(q, F.mat(0, 0, z0), B, 1); bant(S, F, "imSerit", L, 0.12, z0 + 0.008, S_.kenar); kemerTas(F, KIRB, X, 0.83, 1.02, 4.6, 0.004, 0.32, 13, (j) => kar(B, mu(j)), 0.02);
    }
    // Taçkapı: iki ince sütunçe arasında iç içe silmeler, kademeli mukarnas niş, iki yaldızlı gülçe (ölçüler kapı fotoğrafından)
    cerceve(F, -1.64, 1.64, KO - 0.6, 7.3, [[0, 0.09, 0.1], [0.09, 0.05, 0.06], [0.19, 0.04, 0.045], [0.27, 0.025, 0.03]]); F.kutu("imMermer", 0, 7.3, 0.04, 4.0, 0.14, 0.12, BEY); F.kutu("imMermer", 0, 7.44, 0.05, 4.0, 0.05, 0.16, BEY);
    for (const e of [-1, 1]) { S.torna("imMermer", F.at(e * 1.84, 0.02), [[0.19, Z + KO], [0.19, Z + KO + 0.1], [0.14, Z + KO + 0.18], [0.15, Z + KO + 0.24], [0.115, Z + KO + 0.3], [0.11, Z + 7.0], [0.15, Z + 7.06], [0.12, Z + 7.12], [0.17, Z + 7.3], [0.18, Z + 7.46]], cep ? 12 : 20, B, 1, 0.4); F.kutu("imMermer", e * 1.44, KO, 0.05, 0.38, 0.38, 0.1); }
    const NW = 1.23, ND = 0.55, y0 = KO + 4.5, KD = [[0.97, 0.23], [0.7, 0.24], [0.59, 0.26], [0.4, 0.21], [0.27, 0.43], [0.13, 0.22]], sag = []; let yk = y0; for (const [w, h] of KD) { sag.push([w, yk], [w, yk + h]); yk += h; } sag.push([0.07, yk + 0.05]); const yt = yk + 0.1, sol = sag.map(([x, y]) => [-x, y]).reverse(), YOL = [[NW, KO + 0.4], [NW, y0], ...sag, [0, yt], ...sol, [-NW, y0], [-NW, KO + 0.4]];
    F.sek("imMermer", sekilN([[NW + 0.03, y0 - 0.001], ...sag, [0, yt], ...sol, [-NW - 0.03, y0 - 0.001], [-NW - 0.03, 6.95], [NW + 0.03, 6.95]]), -ND, ND + 0.002, B); // kademelerin çevresini dolduran ayna taşı
    for (const e of [-1, 1]) F.kutu("imMermer", e * (NW + 0.012), KO, -ND / 2, 0.03, y0 - KO, ND + 0.01, B);
    F.kutu("imMermer", 0, y0 - 0.02, -ND - 0.13, 2 * NW, 6.95 - y0, 0.24, kar(B, 0.8));
    for (const [d, e, k] of [[0.02, 0.022, 0.03], [0.075, 0.018, 0.022], [0.12, 0.014, 0.016]]) { const Q = YOL.map(([x, y]) => [x + Math.sign(x) * d, y + (y > KO + 1 ? d : 0)]); for (let i = 1; i < Q.length; i++) cubuk(S, "imDuz", F.V(...Q[i - 1], 0.006), F.V(...Q[i], 0.006), Math.max(e, k), kar(BEY, 0.94), 4); }
    { // mukarnas: her kademe öne taşar; iri yüzlü hücreler, aralarında üçgen yüzler ve sarkıtlar
      const M = (a, h, d) => F.V(a, h, d), n = [5, 4, 3, 3, 1, 1]; let h0 = y0; KD.forEach(([w, h], i) => { const d0 = -ND + (i / 6) * 0.5, d1 = -ND + ((i + 1) / 6) * 0.5, m = n[i], g = (2 * w) / m, ha = i ? h0 : h0 - 0.16; F.kutu("imMermer", 0, h0 + 0.001, (d0 - 0.02 - ND) / 2, 2 * w, h, ND + d0 - 0.02, kar(B, 0.8)); gozler(ag, S.b("imDuz"), M, -w, w, g, ha, h0 + h, d0, d1, (k) => kar(BEY, 0.8 + 0.05 * (i % 2)), { ek: 0.07, n: 8, m: 5 });
        for (let k = 0; k <= m; k++) { const x = -w + k * g, u = Math.min(0.12, g * 0.3), top = h0 + h * 0.96, orta = h0 + h * 0.25, b = i ? 0.02 : 0.2, q = [[x, orta - b, d0 + 0.03], [x - u, top, d1], [x + u, top, d1], [x, top, d1 + 0.05]].map((p) => [Math.max(-w, Math.min(w, p[0])), p[1], p[2]]); if (i < 4) for (const [a, c2, t] of [[q[0], q[1], 0.98], [q[2], q[0], 0.76]]) S.b("imDuz").dort(F.V(...a), F.V(...c2), F.V(...q[3]), F.V(...q[3]), [0, 0, 1, 0, 1, 1, 1, 1], kar(BEY, t)); }
        h0 += h; });
      const sark = (x, d, y, L, r) => S.torna("imDuz", F.at(x, d), [[0.006, Z + y - L], [r * 0.45, Z + y - L * 0.86], [r * 0.4, Z + y - L * 0.68], [r * 0.8, Z + y - L * 0.55], [r * 0.62, Z + y - L * 0.35], [r, Z + y]], 8, kar(BEY, 0.88)); for (const e of [-1, 1]) { sark(e * 0.75, -0.2, y0 + 0.14, 0.34, 0.1); sark(e * 0.44, -0.4, y0 + 0.1, 0.5, 0.06); for (const x of [0.3]) sark(e * x, -0.3, y0 + 0.2, 0.2, 0.06); } sark(0, -0.3, y0 + 0.2, 0.2, 0.06);
    }
    for (const e of [-1, 1]) gulce(F, e * 0.89, KO + 5.62, 0.28, 0.015);
    // Niş duvarı: basık kemerli kapı; kemerde krem zemine kakma kırmızı palmetler
    const DW = 0.74, yS = KO + 2.39, yA = KO + 2.73, yay = (w, ys, ya, n = 20) => { const s = ya - ys, R = (w * w + s * s) / (2 * s), t0 = Math.asin(w / R); return Array.from({ length: n + 1 }, (_, i) => { const t = -t0 + (2 * t0 * i) / n; return [R * Math.sin(t), ya - R + R * Math.cos(t)]; }); };
    F.sek("imMermer", sekilN([[-NW - 0.02, KO - 0.05], [NW + 0.02, KO - 0.05], [NW + 0.02, y0 + 0.02], [-NW - 0.02, y0 + 0.02]], [ters([[DW, KO - 0.04], ...yay(DW, yS, yA).reverse(), [-DW, KO - 0.04]])]), -ND - 0.25, 0.25, B);
    { const z = -ND, ic = yay(DW + 0.005, yS, yA + 0.005), dis = yay(0.93, yS + 0.24, yA + 0.47); F.sek("imDuz", sekilN([...ic, ...dis.slice().reverse()]), z, 0.012, renk("#e6dcc3"));
      const R0 = (DW * DW + 0.34 * 0.34) / 0.68, m = yA - R0, ko = (t, r) => [r * Math.sin(t), m + r * Math.cos(t)], T0 = Math.asin(DW / R0) * 0.9, sek2 = (L, k) => F.sek("imBres", sekilN(L), z + 0.012, 0.004, kar(B, k)); // palmet: iki yan dilim, sivri tepe
      for (let i = 0; i < 7; i++) { const t = -T0 + (2 * T0 * i) / 6, yr = (L) => L.map(([x, y]) => { const r = R0 + y, a = t + x / R0; return ko(a, r); }), P1 = [[0.02, 0.2], [0.05, 0.22], [0.045, 0.25], [0.09, 0.26], [0.115, 0.3], [0.1, 0.345], [0.075, 0.335], [0.06, 0.375], [0.03, 0.4], [0, 0.45]]; sek2(yr([...P1, ...P1.slice(0, -1).map(([x, y]) => [-x, y]).reverse()]), 0.94 + 0.08 * (i % 2)); const P2 = [[0.09, 0.012], [0.105, 0.07], [0.085, 0.13], [0.045, 0.165], [0.02, 0.19]]; sek2(yr([...P2, ...P2.map(([x, y]) => [-x, y]).reverse()]), 1.02 - 0.06 * (i % 2)); }
      const cz = (L, r = 0.012) => { for (let i = 1; i < L.length; i++) cubuk(S, "imDuz", F.V(...L[i - 1], z + 0.006), F.V(...L[i], z + 0.006), r, kar(BEY, 0.92), 4); }, k = 0.97; cz(yay(0.95, yS + 0.26, yA + 0.5)); cz([[-k, yS + 0.26], [-k, KO + 3.32], [k, KO + 3.32], [k, yS + 0.26]]); cz([[-k, KO + 3.4], [-k, KO + 3.97], [k, KO + 3.97], [k, KO + 3.4], [-k, KO + 3.4]]); cz([[-NW, KO + 4.12], [NW, KO + 4.12]], 0.02); cz([[-NW, KO + 4.17], [NW, KO + 4.17]]); for (const e of [-1, 1]) F.kutu("imMermer", e * (DW + 0.03), yS - 0.24, z + 0.02, 0.1, 0.24, 0.06, BEY); }
    for (const e of [-1, 1]) S.b("imKanat").dort([...P(AP - 0.75, e * 0.72), G + 0.01], [...P(AP - 1.5, e * 0.68), G + 0.01], [...P(AP - 1.5, e * 0.68), G + 2.3], [...P(AP - 0.75, e * 0.72), G + 2.3], [0, 0, 0.5, 0, 0.5, 1, 0, 1]);
    S.kutu("imMermer", P(AP - 0.5, 0), u, Z + KO, 1.0, 1.44, 0.012, BEY);
  }
  return o;
}
const DISK = new Map();
function diskG(r, n = 20) { const k = r + "-" + n; if (!DISK.has(k)) DISK.set(k, new THREE.CircleGeometry(r, n)); return DISK.get(k).clone(); }
