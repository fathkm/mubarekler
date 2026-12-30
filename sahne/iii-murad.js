// SULTAN III. MURAD TÜRBESİ (Ayasofya haziresi, Fatih/İstanbul; Mimar Davud Ağa ve Dalgıç Ahmed Ağa, 1595-1599)
// Dayanak: harita sınırı (OpenStreetMap), Commons'taki serbest lisanslı fotoğraflar, KÜRE Ansiklopedi "Murad III Türbesi" maddesi (İ. Orman). Yükseklikler fotoğraf oranından kestirildi.
// Yerel eksen: P(a,b) a kapının baktığı yön (kuzeydoğu), b dışarıdan bakana göre sağ. h avlu döşemesinden metre.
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
const RD = AP / K3, KT = 0.7, H = 13.05, PA = AP + 5.6, SK = 1.05, HP = 8.5, YK = 5.0; // köşe yarıçapı, revak yanı pahı, saçak, revak önü, seki, revak duvarı, kemer başlangıcı
export const BEY = renk("#dcdad4"), GRI = renk("#c2c1bd"), KUR = renk("#8f979d"), KURK = renk("#5b6268");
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
    if (a >= AP - 0.2 && a < PA + 0.4 && Bb < 5.3) return false; if (q > AP + 0.35) return undefined; if (q > IA - 0.35) return false; kat = G;
    for (let k = 0; k < 6; k++) { const t = ((k + 0.5) * Math.PI) / 3; if (Math.hypot(a - 7.6 * Math.cos(t), b - 7.6 * Math.sin(t)) < 0.7) return false; } return q > 6.05; };
  const o = {
    merkez: C, yari: 12.5, on: u, P, T: P, ab, G, Z, u, v, get cep() { return !!S.cep; }, serbest, get icKat() { return kat; }, icMerkez: C, tepe: 20.5, vakit: "sabah", eskiMezar: true, yer: (x, y, h) => Z + (h - Z) * yum(36, 62, Math.hypot(x - C[0], y - C[1])), duz: [36, 62],
    sil: (b) => /Selim Türbesi|Selim II|III\. Mura[dt]|III\. Mehme[dt]|Şehzadeler Türbesi/.test(b.ad || "") || Math.hypot(b.m[0] - C[0], b.m[1] - C[1]) < 11 || komsu(kay).some((q) => Math.hypot(b.m[0] - q[0], b.m[1] - q[1]) < 5),
    dolu: [D, cok([[AP - 0.3, -5.2], [PA + 0.2, -5.2], [PA + 0.2, 5.2], [AP - 0.3, 5.2]]), ...komsu(kay).map(([x, y, R]) => Array.from({ length: 8 }, (_, i) => [x + R * Math.cos((i + 0.5) * 0.7854), y + R * Math.sin((i + 0.5) * 0.7854)]))],
    alan: [["tasZ", cok([[-11.2, -34], [33, -40], [33, 22], [-11.2, 24]])]], agac: [["servi", ...P(-9.6, -14.5), 1.15], ["cinar", ...P(-17.5, 4), 1.05], ["cinar", ...P(-18, -9), 1], ["cinar", ...P(-17, 16), 0.95]],
    yayDar: [-8, 2], bakis: { u: [u[0] * 0.995 - v[0] * 0.09, u[1] * 0.995 - v[1] * 0.09], e: 0.13, d: 33 }, yuru: [...P(21, 1.5), ...P(14, 0)], engeller: [], icMalzeme: () => imMalzeme(S.cep), icCanli: (K, sahne) => imCanli(o, S, K, sahne)
  };
  const W = (a, b, h) => [...P(a, b), Z + h], I = (a, b, h) => [...P(a, b), G + h], halka = (t, q, h) => I(q * Math.cos(t), q * Math.sin(t), h), D_ = Math.PI / 180;
  o.ziyaret = () => [
    { yol: [W(24.5, 3.5, 2.6), W(22, 2.6, 1.8)], bak: W(9, 0.4, 6.8), ad: "Sultan III. Murad Türbesi", yazi: "Sultan III. Murad 1595'te vefat edince Ayasofya haziresine defnedildi. Türbesine Mimar Davud Ağa başladı, Dalgıç Ahmed Ağa 1599'da tamamladı." },
    { yol: [W(20, 0.6, 1.8), W(17.2, 0.3, 1.9)], bak: W(11, 0, 6.9), ad: "Üç gözlü revak", yazi: "Orta kemer yüksek, yanlardakiler alçaktır. Tavandaki lacivert kalem işleri ve kûfî yazılar 1978'de sıvanın altından çıkarıldı." },
    { yol: [W(14.2, 0.9, 2.25), W(12.9, 0.4, 2.3)], bak: W(AP, 3.3, 4.1), ad: "Çini panolardaki dualar", yazi: "Sağdaki panonun üstünde “Allah'ım, senden dünyada ve âhirette af ve âfiyet dilerim” duası, soldakinin üstünde “Sen affedicisin, affı seversin, beni affet” duası yazılıdır." },
    { yol: [W(13.6, -0.3, 2.25), W(13.5, 0, 2.25)], bak: W(AP, 0, 3.9), ad: "Kapı", yazi: "Kapı, mukarnaslı bir nişin içindedir. Sedef kakmalı ahşap kanatları Dalgıç Ahmed Ağa, madenî parçalarını İsmail adlı usta yaptı." },
    { yol: [W(10.4, 0, 2.2), I(7.4, 0, 1.6), I(6.9, 0.5, 1.75)], bak: I(-3, -0.4, 2.2), ad: "Huzura giriş", yazi: "Karşıdaki en büyük sanduka Sultan III. Murad'ındır. Eşi Safiye Sultan, şehzadeleri ve kızları da burada yatar. İçeride bugün elli sanduka vardır." },
    { yol: [I(7.0, 2.2, 1.7), halka(30 * D_, 8.75, 1.7), halka(48 * D_, 7.6, 1.8)], bak: halka(-92 * D_, 8.3, 3.7), ad: "Lacivert yazı kuşağı", yazi: "Beyaz celî sülüs yazı kapının solunda besmele ve Mülk sûresiyle başlar, bütün odayı dolaşır. Kapının sağında aynı sûrenin 22. âyeti okunur." },
    { yol: [halka(75 * D_, 7.8, 1.7), halka(90 * D_, 8.75, 1.7), halka(110 * D_, 6.75, 1.8)], bak: halka(140 * D_, 8.3, 2.5), ad: "İznik çinileri", yazi: "Pencerelerin arasını mercan kırmızısı madalyon zincirleri ve mavi hatâyîler süsler. Kapının karşısındaki üç duvarda altta üçer pencere vardır." },
    { yol: [halka(136 * D_, 7.5, 1.7), halka(150 * D_, 8.75, 1.65), halka(172 * D_, 7.0, 1.6)], bak: I(0.6, 0, 15), ad: "Kubbe", yazi: "Kubbeyi altı mermer sütun ve kırmızı-beyaz geçmeli kemerler taşır. Kalem işi göbekte Fâtiha sûresi yazılıdır. Dıştaki kurşun kaplı kubbe bundan ayrıdır." }
  ];
  o.insan = () => [[...P(17.9, -3.4), Z, P(10, 0), "dua", "amca", 1], [...P(20.4, -4.9), Z, P(10, 1), "bagli", "hanim"], [...P(18.6, 6.3), Z, P(9, 3), "dua", "genc"], [...halka(-24 * D_, 7.3, 0), P(-2, 0), "dua", "amca"]];
  o.yap = () => { cep = !!S.cep; if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => Math.hypot(x - C[0], y - C[1]) > 26); govde(); cati(); revak(); kapiDuvari(); imCevre(S, o, kay); imIc(S, o); for (const q of [[17, 8.6], [20, -8.5]]) feneri(S, P(...q)); };

  const Fy = (p, q, g = Z) => yuz(S, P(...p), P(...q), g), kar = (c, k) => c.map((x) => x * k), mu = (i) => 0.93 + 0.08 * Math.sin(i * 7.7), KIRB = (k) => (k % 2 ? "imBres" : "imMermer");
  function cerceve(F, x0, x1, y0, y1, L, ad = "imDuz", c = BEY) { for (const [p, e, z] of L) { const a = x0 + p, b = x1 - p, h0 = y0 + p, h1 = y1 - p; for (const X of [a + e / 2, b - e / 2]) F.kutu(ad, X, h0, z / 2, e, h1 - h0, z, c); for (const Yy of [h0, h1 - e]) F.kutu(ad, (a + b) / 2, Yy, z / 2, b - a - 2 * e, e, z, c); } }
  const petekli = (F, x, w, y, h) => { const L = kemerY(x, w, y, h); F.pano("imCam", sekilN(L), -0.34); F.pano("imPetek", sekilN(L), -0.22); };
  function altPencere(F, x) { cerceve(F, x - 0.85, x + 0.85, 1.0, 3.5, [[0, 0.1, 0.09], [0.1, 0.09, 0.05], [0.19, 0.06, 0.03]]); F.dik("imGolge", x - 0.6, x + 0.6, 1.25, 3.25, -0.5); const r = renk("#22292b"); for (let k = 0; k <= 7; k++) cubuk(S, "demir", F.V(x - 0.58 + (k * 1.16) / 7, 1.25, -0.1), F.V(x - 0.58 + (k * 1.16) / 7, 3.25, -0.1), 0.014, r, 5); for (let k = 1; k < 13; k++) cubuk(S, "demir", F.V(x - 0.6, 1.25 + k * 0.154, -0.1), F.V(x + 0.6, 1.25 + k * 0.154, -0.1), 0.014, r, 5); }
  // Üst pencere: düz çerçeve içinde dilimli kaş kemer silmesi
  function ustPencere(F, x, w, y, h) { petekli(F, x, w, y, h); cerceve(F, x - w / 2 - 0.3, x + w / 2 + 0.3, y - 0.24, y + h + 0.42, [[0, 0.07, 0.05], [0.07, 0.05, 0.025]]); for (const [e, r] of [[0.05, 0.03], [0.17, 0.045]]) { const W2 = w / 2 + e, y0 = y + h - w * 0.62, L = Array.from({ length: 29 }, (_, i) => { const t = -1 + i / 14, k = kemerN(W2, w * 0.62 + e, y0, 28, x)[i], d = e > 0.1 ? 0.03 * Math.abs(Math.sin(t * 9.42)) : 0; return [k[0], k[1] + d]; }); for (let k = 1; k < L.length; k++) cubuk(S, "imDuz", F.V(...L[k - 1], 0.01), F.V(...L[k], 0.01), r, BEY, 5); if (e < 0.1) for (const s of [-1, 1]) cubuk(S, "imDuz", F.V(x + s * W2, y, 0.01), F.V(x + s * W2, y0, 0.01), r, BEY, 5); } }

  function govde() {
    temel(S, "imTas", ofset(D, 0.26), Z + 0.02, GRI); for (const [d, y, h] of [[0.26, 0, 0.36], [0.3, 0.36, 0.08], [0.2, 0.44, 0.1], [0.1, 0.54, 0.08]]) S.silme("imMermer", D, Z + y, h, d, BEY);
    DV.forEach((p, i) => {
      const q = DV[(i + 1) % 8], F = Fy(p, q), l = F.l, k = YUZ[i]; if (k < 0) { cepheYap(S, "imTas", P(...p), P(...q), Z, H, [], { r: B, kalin: 0.6, cam: false }); return; }
      // Pencereler altıgen yüzün ortasına göre
      const n = altiYon(k), t = [-n[1], n[0]], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], ox = -(m[0] * t[0] + m[1] * t[1]);
      if (k === 0) { cepheYap(S, "imTas", P(...p), P(...q), Z, H, [{ x: l / 2, w: 2.5, y: KO, h: 5.95, t: "duz", c: null, iz: "yok" }, ...[[0, 0.86, 2.0], [-1.16, 0.78, 1.5], [1.16, 0.78, 1.5]].map(([x, w, h]) => ({ x: l / 2 + x, w, y: 9.6, h, t: "sivri", c: null, iz: "yok" }))], { r: B, kalin: 0.35, cam: false }); for (const [x, w, h] of [[0, 0.86, 2.0], [-1.16, 0.78, 1.5], [1.16, 0.78, 1.5]]) petekli(F, x, w, 9.6, h); kemerTas(F, KIRB, 0, 1.75, 2.15, 9.75, 0.004, 0.42, 21, (j) => kar(B, mu(j)), 0.03); return; }
      const X = [-2.95, 0, 2.95].map((x) => x + ox), L = X.flatMap((x) => [{ x: l / 2 + x, w: 1.2, y: 1.25, h: 2.0, t: "duz" }, { x: l / 2 + x, w: 1.3, y: 5.45, h: 2.55, t: "sivri" }, { x: l / 2 + x, w: 1.24, y: 9.45, h: 2.1, t: "sivri" }]).map((z) => ({ ...z, c: null, iz: "yok" }));
      cepheYap(S, "imTas", P(...p), P(...q), Z, H, L, { r: kar(B, mu(k)), kalin: 0.5, cam: false }); for (const x of X) { altPencere(F, x); ustPencere(F, x, 1.3, 5.45, 2.55); ustPencere(F, x, 1.24, 9.45, 2.1); }
    });
    // Köşelerde gömme yuvarlak ayaklar
    DV.forEach((p, i) => { const on = i < 3 || i === 7, r = on ? 0.17 : 0.33, m = P(p[0] * 0.992, p[1] * 0.992); S.torna("imMermer", m, [[r + 0.09, Z + 0.3], [r + 0.09, Z + 0.72], [r + 0.02, Z + 0.86], [r, Z + 0.95], [r, Z + 11.55], [r + 0.06, Z + 11.62], [r + 0.06, Z + 11.72], [r, Z + 11.78], [r, Z + 12.2]], cep ? 12 : 20, B, 0.6, 0.25); });
    // Mukarnaslı saçak ve palmetli taç
    DV.forEach((p, i) => { const q = DV[(i + 1) % 8], F = Fy(p, q), l = F.l / 2, M = (a, h, d) => F.V(a, h, d), k = cep ? { ek: 0.08, n: 5, m: 4 } : { ek: 0.08, n: 7, m: 5 }; F.kutu("imDuz", 0, 12.02, 0.03, 2 * l, 0.07, 0.1, BEY); gozler(ag, S.b("imDuz"), M, -l, l, 0.36, 12.1, 12.42, 0.02, 0.17, () => BEY, k); gozler(ag, S.b("imDuz"), M, -l, l, 0.3, 12.42, 12.72, 0.17, 0.34, () => BEY, k); });
    S.silme("imMermer", D, Z + 12.72, 0.12, 0.42, BEY); S.silme("imMermer", D, Z + 12.84, 0.1, 0.36, BEY); const T = ofset(D, 0.34); T.forEach((p, i) => { const q = T[(i + 1) % T.length], F = yuz(S, p, q, Z), n = Math.round(F.l / 0.46); for (let j = 0; j < n; j++) { const x = -F.l / 2 + ((j + 0.5) * F.l) / n, w = F.l / n / 2; F.sek("imDuz", sekilN([[x - w, 12.94], [x + w, 12.94], [x + w * 0.86, 13.08], [x + w * 0.5, 13.2], [x, 13.3], [x - w * 0.5, 13.2], [x - w * 0.86, 13.08]]), -0.1, 0.1, BEY); } });
  }
  function cati() {
    S.b("kursun").duz(ofset(D, 0.3), [Array.from({ length: 40 }, (_, i) => [C[0] + 7.9 * Math.cos((i * Math.PI) / 20), C[1] + 7.9 * Math.sin((i * Math.PI) / 20)])], Z + 12.98, KUR); const y = Z + 13.5, R = 8.1, HK = 5.9; S.torna("kursun", C, [[R + 0.35, Z + 12.98], [R + 0.3, Z + 13.35], [R + 0.05, Z + 13.52]], 64, KUR); S.kubbe(C, y, R, HK, cep ? 48 : 64); const nk = cep ? 40 : 60; for (let i = 0; i < nk; i++) { const t = (i / nk) * 6.28319, p = (e) => [C[0] + (R + 0.015) * Math.cos(e) * Math.cos(t), C[1] + (R + 0.015) * Math.cos(e) * Math.sin(t), y + (HK + 0.015) * Math.sin(e)]; for (let j = 0; j < 8; j++) cubuk(S, "kursun", p((j / 8) * 1.45), p(((j + 1) / 8) * 1.45), 0.03, KUR, 4); }
    for (let i = 0; i < 6; i++) for (const e of [-0.1, 0.1]) mazgal(C, W0 + (i * Math.PI) / 3 + e, R - 0.42, y - 0.05, 0.62, 1.55, 1.7); S.torna("altin", C, [[0.6, y + HK - 0.05], [0.62, y + HK + 0.2], [0.4, y + HK + 0.55], [0.12, y + HK + 0.75]], 18); S.alem(C, y + HK + 0.6, 1.1);
  }
  function mazgal(m, t, q, y, w, h, der) { const d = [Math.cos(t), Math.sin(t)], c = [m[0] + d[0] * (q + 0.42), m[1] + d[1] * (q + 0.42)], s = [-d[1], d[0]], F = yuz(S, [c[0] - s[0] * w, c[1] - s[1] * w], [c[0] + s[0] * w, c[1] + s[1] * w], y), L = kemerY(0, w * 0.7, 0.06, h - 0.2, 0.5, 10), Ld = kemerY(0, w, 0, h, 0.5, 10); F.sek("kursun", sekilN(Ld, [ters(kemerY(0, w * 0.7, 0.061, h - 0.2, 0.5, 10))]), -0.12, 0.14, renk("#737b81")); F.pano("imCam", sekilN(L), -0.12); F.pano("imPetek", sekilN(L), -0.06, B, [0.8, 0.7]); for (let k = 1; k < Ld.length; k++) S.b("kursun").dort(F.V(...Ld[k - 1], -0.1), F.V(...Ld[k], -0.1), F.V(...Ld[k], -der), F.V(...Ld[k - 1], -der), [0, k / 8, 0, (k + 1) / 8, 0.5, (k + 1) / 8, 0.5, k / 8], KUR); }

  // Mukarnaslı sütun başlığı; altında yaldızlı bilezik
  const baslik = (c, r, h0, h1, ad = "imDuz") => { S.torna("imAltin", c, [[r, Z + h0 - 0.12], [r + 0.05, Z + h0 - 0.09], [r + 0.01, Z + h0 - 0.05], [r + 0.05, Z + h0 - 0.01], [r, Z + h0 + 0.02]], 20); const H3 = h1 - h0 - 0.12; S.torna(ad, c, [[r, Z + h0], [r + 0.04, Z + h0 + H3 * 0.3], [r + 0.15, Z + h0 + H3]], 12, kar(BEY, 0.9)); for (let j = 0; j < 3; j++) { const n = 12, q = r + 0.01 + j * 0.05, w = 0.075 + j * 0.018; for (let k = 0; k < n; k++) { const t = W0 + ((k + (j % 2) * 0.5) / n) * 6.283; S.torna(ad, [c[0] + q * Math.cos(t), c[1] + q * Math.sin(t)], [[0.008, Z + h0 + H3 * (j * 0.3)], [w * 0.7, Z + h0 + H3 * (j * 0.3 + 0.2)], [w, Z + h0 + H3 * (j * 0.3 + 0.38)]], 5, BEY); } } S.kutu(ad, c, u, Z + h1 - 0.12, 2 * r + 0.34, 2 * r + 0.34, 0.12, BEY); };
  function revak() {
    const BV = [-4.42, -2.12, 2.12, 4.42], as = PA - 0.27, dik = (ad, a0, a1, b0, b1, h0, h1, c = B) => S.kutu(ad, P((a0 + a1) / 2, (b0 + b1) / 2), u, Z + h0, a1 - a0, b1 - b0, h1 - h0, c);
    for (const e of [-1, 1]) { const [b0, b1] = e < 0 ? [-4.85, -1.78] : [1.78, 4.85]; dik("imMermer", AP, PA + 0.12, b0, b1, -0.5, SK); dik("imMermer", AP, PA + 0.24, e < 0 ? b0 - 0.12 : b0, e < 0 ? b1 : b1 + 0.12, -0.5, 0.3); dik("imDuz", AP, PA + 0.16, e < 0 ? b0 - 0.04 : b0, e < 0 ? b1 : b1 + 0.04, SK - 0.09, SK - 0.02, BEY); }
    dik("imMermer", AP - 0.6, PA + 0.35, -1.78, 1.78, -0.5, KO); dik("imMermer", PA + 0.3, PA + 0.75, -2.2, 2.2, -0.5, 0.4); dik("imMermer", PA + 0.7, PA + 1.2, -2.7, 2.7, -0.5, 0.2);
    for (const b of BV) { const c = P(as, b), r = 0.235; S.torna("imAltin", c, [[r + 0.03, Z + SK], [r + 0.06, Z + SK + 0.05], [r + 0.02, Z + SK + 0.1]], 20); S.torna("imBres", c, [[r, Z + SK + 0.08], [r - 0.025, Z + 4.28]], 24, B, 2, 0.7); baslik(c, r - 0.02, 4.3, YK); }
    // Kemerli duvarlar: önde üç, yanlarda birer; içte iki ara kemer
    const duvar = (p, q, kem, kal, cam = 1) => { const F = Fy(p, q, Z), h = F.l / 2, L = [[-h, YK]]; for (const [x, W2, r] of kem) L.push(...kemerN(W2, r, YK, 24, x)); L.push([h, YK], [h, HP], [-h, HP]); F.sek("imMermer", sekilN(L), -kal, kal, B); const K = Fy(q, p, Z);
      for (const [x, W2, r, n] of kem) { kemerTas(F, KIRB, x, W2, r, YK, 0.004, 0.4, n, (k) => kar(B, mu(k)), 0.015); kemerTas(K, KIRB, -x, W2, r, YK, kal + 0.004, 0.4, n, (k) => kar(B, mu(k)), 0.015); const A = kemerN(W2 - 0.012, r - 0.012, YK, 24, x); for (let k = 1; k < A.length; k++) { const c = Math.min(n - 1, (((k - 0.5) / 24) * n) | 0); S.b(KIRB(c)).dort(F.V(...A[k - 1], 0.01), F.V(...A[k], 0.01), F.V(...A[k], -kal - 0.01), F.V(...A[k - 1], -kal - 0.01), [0, k / 9, 0, (k + 1) / 9, 0.2, (k + 1) / 9, 0.2, k / 9], kar(B, 0.92)); }
        if (cam) { const z = -kal / 2, A2 = kemerN(W2 - 0.05, r - 0.05, YK + 0.1, 24, x), sh = sekilN([[x - W2 + 0.05, YK + 0.1], ...A2, [x + W2 - 0.05, YK + 0.1]]); F.yuzey("imPetekT", sh, z, W2 > 1.5 ? 0.62 : 0.8); for (let k = 1; k < A2.length; k++) cubuk(S, "imDuz", F.V(...A2[k - 1], z), F.V(...A2[k], z), 0.055, renk("#f1efe8"), 4); F.kutu("imDuz", x, YK, z, 2 * W2 - 0.04, 0.14, 0.12, renk("#f1efe8")); if (W2 > 1.5) F.kutu("imDuz", x, YK + 0.1, z, 0.17, r - 0.15, 0.12, renk("#f1efe8")); F.kutu("imYesil", x, YK - 0.13, z, 2 * W2, 0.13, 0.16, renk("#6b3a28")); } } return F; };
    duvar([PA, -4.7], [PA, 4.7], [[-3.27, 0.86, 1.18, 13], [0, 1.83, 2.4, 25], [3.27, 0.86, 1.18, 13]], 0.5); const l = PA - 0.5 - AP, m = [0.08, l / 2 - 0.36, 2.4, 25], m2 = [-0.08, l / 2 - 0.36, 2.4, 25]; duvar([PA - 0.5, 4.7], [AP, 4.7], [m], 0.42); duvar([AP, -4.7], [PA - 0.5, -4.7], [m2], 0.42); duvar([PA - 0.5, 2.32], [AP, 2.32], [m], 0.4, 0); duvar([AP, -2.32], [PA - 0.5, -2.32], [m2], 0.4, 0);
    // Duvara yaslı gri mermer sütunlar
    for (const b of [-4.42, -2.12, 2.12, 4.42]) { const c = P(AP + 0.24, b); S.torna("imAltin", c, [[0.2, Z + SK], [0.23, Z + SK + 0.05], [0.19, Z + SK + 0.1]], 16); S.torna("imMermer", c, [[0.19, Z + SK + 0.05], [0.18, Z + 4.3]], 18, kar(B, 0.92), 1, 0.3); baslik(c, 0.18, 4.3, YK); }
    // Tavanlar: ortada aynalı tonoz, yanlarda düz
    { const a0 = AP + 0.02, a1 = PA - 0.5, b0 = 1.92, n = 16, h = (s, t) => { const q = Math.max(Math.abs(s), Math.abs(t)); return 7.7 + 0.72 * Math.sin(Math.min(1, (1 - q) / 0.34) * 1.5708); }; for (const e of [-1, 1]) { dik("imDuz", a0, a1, e * b0 - 0.06, e * b0 + 0.06, 7.52, 7.74, BEY); } for (const a of [a0 + 0.05, a1 - 0.05]) dik("imDuz", a - 0.05, a + 0.05, -b0, b0, 7.52, 7.74, BEY);
      ag(S.b("imTavan"), (i, j) => { const s = -1 + (2 * i) / n, t = -1 + (2 * j) / n; return W((a0 + a1) / 2 + (s * (a1 - a0)) / 2, t * b0, h(s, t) - 0.12); }, n, n, B, (i, j) => [j / n, 1 - i / n]);
      for (const e of [-1, 1]) { const q0 = e > 0 ? 2.32 : -4.28, q1 = q0 + 1.96, hh = 7.3; S.b("imYanT").dort(W(a0, q0, hh), W(a1, q0, hh), W(a1, q1, hh), W(a0, q1, hh), [0, 0, 0, 1, 1, 1, 1, 0], B); for (const b of [q0, q1]) dik("imDuz", a0, a1, b - 0.07, b + 0.07, 7.18, 7.3, BEY); } }
    // Gergiler
    const dem = (p, q, r = 0.035) => cubuk(S, "imYesil", p, q, r, B, 6); for (const b of BV) dem(W(as, b, YK + 0.02), W(AP + 0.2, b, YK + 0.02));
    // Çatı: kurşun kenarlı düz örtü ve ortadaki basık kubbe
    dik("imDuz", AP, PA + 0.1, -4.8, 4.8, HP - 0.12, HP, BEY); dik("kursun", AP, PA + 0.26, -4.96, 4.96, HP, HP + 0.12, KURK); { const c = P(AP + 2.55, 0); S.torna("kursun", c, [[2.3, Z + HP + 0.1], [2.25, Z + HP + 0.32], [2.15, Z + HP + 0.36]], 36, KUR); S.kubbe(c, Z + HP + 0.34, 2.15, 1.25, 36); S.torna("imDuz", c, [[0.2, Z + HP + 1.5], [0.06, Z + HP + 1.65], [0.14, Z + HP + 1.8], [0.05, Z + HP + 1.95], [0.09, Z + HP + 2.05], [0.01, Z + HP + 2.35]], 10, renk("#cfcac0")); for (let i = 0; i < 20; i++) { const t = (i / 20) * 6.28319, p = (q) => [c[0] + 2.165 * Math.cos(q) * Math.cos(t), c[1] + 2.165 * Math.cos(q) * Math.sin(t), Z + HP + 0.34 + 1.262 * Math.sin(q)]; for (let j = 0; j < 5; j++) cubuk(S, "kursun", p((j / 5) * 1.4), p(((j + 1) / 5) * 1.4), 0.022, KUR, 4); } }
    // Yan gözlerin mermer korkulukları ve sultanın adını taşıyan levha
    const kork = (p, q) => { const F = Fy(p, q, Z), l2 = F.l; F.kutu("imMermer", 0, SK, 0, l2, 0.62, 0.12); F.kutu("imDuz", 0, SK + 0.62, 0, l2, 0.09, 0.18, BEY); cerceve(F, -l2 / 2 + 0.12, l2 / 2 - 0.12, SK + 0.1, SK + 0.54, [[0, 0.03, 0.075]]); }; for (const e of [-1, 1]) { kork([as, e > 0 ? 2.36 : -4.18], [as, e > 0 ? 4.18 : -2.36]); e > 0 ? kork([as - 0.24, 4.42], [AP + 0.42, 4.42]) : kork([AP + 0.42, -4.42], [as - 0.24, -4.42]); }
    { const c = P(PA + 0.75, -3.6), F = yuz(S, P(PA + 0.75, -4.2), P(PA + 0.75, -3.0), Z); for (const e of [-0.32, 0.32]) cubuk(S, "demir", F.V(e, 0), F.V(e, 1.05), 0.02, renk("#17191b"), 6); S.b("imDuz").dort(F.V(-0.5, 1.0, 0.16), F.V(0.5, 1.0, 0.16), F.V(0.5, 1.52, -0.12), F.V(-0.5, 1.52, -0.12), [0, 0, 1, 0, 1, 1, 0, 1], renk("#d9d3b4")); S.levha("SULTAN III. MURAD TÜRBESİ", [c[0] + u[0] * 0.17, c[1] + u[1] * 0.17], u, Z + 0.88, 0.8, 0.1, "#d9d3b4", "#2a2620"); }
  }
  // Yaldızlı gülçe: ortadan dışa büyüyen, üst üste binen yapraklar
  function gulce(F, x, y, r, z) { S.b("imAltin").geo(diskG(r, 30), F.mat(x, y, z), kar(B, 0.6), 1); const el = (X, Y, a, b, t, zz, c) => F.yuzey("imAltin", sekilN(Array.from({ length: 10 }, (_, i) => { const q = (i / 10) * 6.2832, p = a * Math.cos(q), s = b * Math.sin(q); return [X + p * Math.cos(t) - s * Math.sin(t), Y + p * Math.sin(t) + s * Math.cos(t)]; })), zz, 1, c); [[20, 0.82], [18, 0.64], [15, 0.46], [11, 0.3], [7, 0.16]].forEach(([n, q], j) => { for (let k = 0; k < n; k++) { const t = ((k + (j % 2) * 0.5) / n) * 6.2832, b = (r * q * 3.3) / n, X = x + r * q * Math.cos(t), Y = y + r * q * Math.sin(t), h = z + 0.006 + j * 0.01; el(X, Y, r * 0.17, b, t, h + (k % 2) * 0.001, [0.42, 0.34, 0.22]); el(X - r * 0.012 * Math.cos(t), Y - r * 0.012 * Math.sin(t), r * 0.145, b * 0.84, t, h + 0.003 + (k % 2) * 0.001, k % 2 ? B : [0.9, 0.85, 0.78]); } }); }

  /* ---- Giriş duvarı ---- */
  function kapiDuvari() {
    const F = Fy([AP, -4.7], [AP, 4.7], Z), z0 = 0.015;
    for (const e of [-1, 1]) { // çini panolar ve dua yazılı alınlıklar; bakana göre sağda DUA[0], solda DUA[1]
      const X = e * 3.27, w = 0.76, y0 = SK + 0.36, y1 = 4.42; cerceve(F, X - w - 0.14, X + w + 0.14, y0 - 0.14, y1 + 0.14, [[0, 0.07, 0.08], [0.07, 0.07, 0.04]]); F.dik("imPano", X - w, X + w, y0, y1, z0); const L = kemerY(X, 1.62, 4.68, 1.2, 0.6, 16), k = e > 0 ? 0 : 1, q = new THREE.ShapeGeometry(sekilN(L), 14), U = q.attributes.uv, p = q.attributes.position; for (let i = 0; i < p.count; i++) U.setXY(i, (p.getX(i) - X + 0.81) / 1.62, 1 - (k + 1) / 2 + ((p.getY(i) - 4.68) / 1.2) * 0.5); S.b("imAlin").geo(q, F.mat(0, 0, z0), B, 1); bant(S, F, "imSerit", L, 0.12, z0 + 0.008, S_.kenar); kemerTas(F, KIRB, X, 0.83, 1.02, 4.88, 0.004, 0.32, 13, (j) => kar(B, mu(j)), 0.02);
    }
    // Taçkapı: iç içe silmeler, kademeli mukarnas niş, iki yaldızlı gülçe
    cerceve(F, -1.86, 1.86, KO, 7.35, [[0, 0.09, 0.12], [0.09, 0.08, 0.06], [0.24, 0.05, 0.04], [0.4, 0.04, 0.03]]); for (const e of [-1, 1]) F.kutu("imMermer", e * 1.62, KO, 0.06, 0.5, 0.35, 0.16);
    const y0 = 4.62, BS = [1.25, 1.06, 0.82, 0.58, 0.38, 0.2], hb = 0.3, L = [[1.25, y0 - 0.001]]; BS.forEach((w, i) => { L.push([w, y0 + i * hb], [w, y0 + (i + 1) * hb]); }); const sag = L.filter((q, i) => !i || Math.hypot(q[0] - L[i - 1][0], q[1] - L[i - 1][1]) > 0.002), sol = sag.map(([x, y]) => [-x, y]).reverse();
    F.sek("imMermer", sekilN([[1.26, y0 - 0.001], ...sag.slice(1), ...sol.slice(0, -1), [-1.26, y0 - 0.001], [-1.26, 6.56], [1.26, 6.56]]), -0.55, 0.552, B); // kademelerin çevresini dolduran ayna taşı
    F.kutu("imMermer", 0, y0, -0.68, 2.52, 1.94, 0.24); const M = (a, h, d) => F.V(a, h, d); BS.forEach((w, i) => { const d0 = -0.55 + (i / BS.length) * 0.52, d1 = -0.55 + ((i + 1) / BS.length) * 0.52; gozler(ag, S.b("imDuz"), M, -w, w, i > 4 ? 0.4 : 0.3, y0 + i * hb, y0 + (i + 1) * hb, d0, d1, () => kar(BEY, 0.82 + 0.03 * i), { ek: 0.08, n: 8, m: 5, dilim: i % 2 ? 0 : 5 }); });
    for (const e of [-1, 1]) gulce(F, e * 1.02, 6.1, 0.29, 0.015);
    const yT = KO + 2.75, kd = (w, h, y = KO, s = 0.42) => [[w, y], [w, y + h - s], [w * 0.82, y + h - s * 0.42], [w * 0.45, y + h - s * 0.1], [0, y + h], [-w * 0.45, y + h - s * 0.1], [-w * 0.82, y + h - s * 0.42], [-w, y + h - s], [-w, y]];
    F.sek("imMermer", sekilN([[-1.26, KO - 0.05], [1.26, KO - 0.05], [1.26, y0 + 0.02], [-1.26, y0 + 0.02]], [ters(kd(0.73, 2.75, KO - 0.04))]), -0.8, 0.25, B);
    const FK = (x, y, z = 0) => F.V(x, y, -0.55 + z), kk = (z) => ({ sek: (ad, sh, zz, kal, r) => F.sek(ad, sh, -0.55 + zz + z, kal, r), yuzey: (ad, sh, zz, uv, r) => F.yuzey(ad, sh, -0.55 + zz + z, uv, r) }); // niş düzlemi
    { const n = 11, w = 0.73, u0 = yT - 0.42, nk = (t, d) => { const a = Math.PI * (1 - t), c = Math.cos(a); return [(w + d) * c * 1.0, u0 + (0.42 + d * 0.95) * Math.sin(a) ** 0.8]; }; for (let k = 0; k < n; k++) { const t0 = k / n, t1 = (k + 1) / n, tm = (t0 + t1) / 2; kk(0).sek(k % 2 ? "imBres" : "imDuz", sekilN([nk(t0, 0.005), nk(tm, 0.005), nk(t1, 0.005), nk(t1, 0.4), nk(tm, 0.4), nk(t0, 0.4)]), 0.004, 0.02, k % 2 ? B : renk("#efe9da")); if (k % 2) kk(0).yuzey("imBres", sekilN([[-0.11, -0.05], [0.11, -0.05], [0, 0.17]].map(([x, y]) => { const p = nk(tm, 0.42 + y); return [p[0] + x * Math.sin(Math.PI * tm), p[1] - x * Math.cos(Math.PI * tm) * -1]; })), 0.03, 1); } }
    for (const [a, b] of [[FK(-1.05, 3.92, 0.02), FK(1.05, 3.92, 0.02)], [FK(-1.05, 4.5, 0.02), FK(1.05, 4.5, 0.02)], [FK(-1.05, 3.92, 0.02), FK(-1.05, 4.5, 0.02)], [FK(1.05, 3.92, 0.02), FK(1.05, 4.5, 0.02)]]) cubuk(S, "imDuz", a, b, 0.02, BEY, 4);
    for (const e of [-1, 1]) S.b("imKanat").dort([...P(AP - 0.75, e * 0.72), G + 0.01], [...P(AP - 1.5, e * 0.68), G + 0.01], [...P(AP - 1.5, e * 0.68), G + 2.3], [...P(AP - 0.75, e * 0.72), G + 2.3], [0, 0, 0.5, 0, 0.5, 1, 0, 1]);
    S.kutu("imMermer", P(AP - 0.5, 0), u, Z + KO, 1.0, 1.44, 0.012, BEY);
  }
  return o;
}
const DISK = new Map();
function diskG(r, n = 20) { const k = r + "-" + n; if (!DISK.has(k)) DISK.set(k, new THREE.CircleGeometry(r, n)); return DISK.get(k).clone(); }
