// SULTAN II. SELİM TÜRBESİ (Ayasofya haziresi, Fatih/İstanbul; Mimar Sinan, 1574-1577)
// Dayanak: harita sınırı (OpenStreetMap), Commons'taki serbest lisanslı fotoğraflar, KÜRE Ansiklopedi "II. Selim Türbesi" maddesi (Z. H. Kurtbil). Yükseklikler fotoğraf oranından kestirildi.
// Yerel eksen: P(a,b) a kapının baktığı yön (kuzeydoğu, Ayasofya), b onun solu (kuzeybatı, III. Murad Türbesi). h avlu döşemesinden metre.
import { renk, B, ccw, ofset, temel, cepheYap, feneri } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { yum, yuz, sekilN, dortN, kemerN } from "./bursa-ortak.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { gozler } from "./hudavend-hatun-oyma.js";
import { isMalzeme, SR, S_ } from "./ii-selim-doku.js";
import { isIc, isCanli } from "./ii-selim-ic.js";
import { isCevre, MURAD, MEHMED, SEHZ } from "./ii-selim-cevre.js";
import * as THREE from "three";

export const W0 = 0.906, KO = 0.62, IW = 7.7; // eksen, iç döşeme kotu, iç duvarın uzaklığı
const E = 10, Q = 7.5, PW = 4.85, PA = 13.85, SK = 0.88, HB = 4.45, H1 = 8.05, H2 = 11.8, RC = 0.9; // yarım genişlik, pah başı, revak yarı eni, revak önü, seki, kat silmesi, alt ve üst saçak, kapı girintisi
const TON = renk("#d6ccba");
export const BEY = renk("#dfd9cd"), GRI = renk("#c4c0b8"), KUR = renk("#8f979d");
// Yol boyunca şerit dokusunun k. sırası; yol saat yönünün tersineyse şerit içeride kalır
export function bant(S, F, ad, p, en, z, k, { kapali = true, oran = 8, r = B, ters = false } = {}) {
  const N = p.length, nor = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / L, (b[0] - a[0]) / L]; }, v0 = 1 - (k + 1) / SR + 0.004, v1 = 1 - k / SR - 0.004;
  const ic = p.map((q, i) => { const a = kapali || i ? p[(i + N - 1) % N] : null, c = kapali || i < N - 1 ? p[(i + 1) % N] : null, n1 = a ? nor(a, q) : nor(q, c), n2 = c ? nor(q, c) : n1, m = Math.max(0.4, 1 + n1[0] * n2[0] + n1[1] * n2[1]); return [q[0] + ((n1[0] + n2[0]) / m) * en, q[1] + ((n1[1] + n2[1]) / m) * en]; }); let u = 0;
  for (let i = 0; i < (kapali ? N : N - 1); i++) { const j = (i + 1) % N, L = Math.hypot(p[j][0] - p[i][0], p[j][1] - p[i][1]) / (en * oran); if (L < 1e-5) continue; const [a, b] = ters ? [v1, v0] : [v0, v1]; S.b(ad).dort(F.V(...p[i], z), F.V(...p[j], z), F.V(...ic[j], z), F.V(...ic[i], z), [u, a, u + L, a, u + L, b, u, b], r); u += L; }
}
export const kemerY = (x, w, y0, h, dik = 0.62, n = 14) => { const s = w * dik; return [[x + w / 2, y0], ...kemerN(w / 2, s, y0 + h - s, n, x).reverse(), [x - w / 2, y0]]; }; // sivri kemerli açıklık, saat yönünün tersine
export const ters = (L) => L.slice().reverse();
// Kemer taşları: açıklığın çevresinde iki renkli dilimler
export function kemerTas(F, ad, x, W, H, y, z, en, n, renkF, kal = 0) {
  const nk = (t, d) => { const q = kemerN(W, H, y, 60, x), i = Math.min(59, Math.floor(t * 60)), f = t * 60 - i, a = q[i], b = q[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, g = Math.min(1, Math.abs(t - 0.5) * 12); return [a[0] + (b[0] - a[0]) * f - ((b[1] - a[1]) / L) * d * g, a[1] + (b[1] - a[1]) * f + ((b[0] - a[0]) / L) * d * g + (1 - g) * d * 1.08]; };
  for (let k = 0; k < n; k++) { const t0 = k / n, t1 = (k + 1) / n, tm = (t0 + t1) / 2, L = [nk(t0, 0), nk(t0, en), nk(tm, en), nk(t1, en), nk(t1, 0), nk(tm, 0)].reverse(); if (kal) F.sek(ad(k), sekilN(L), z, kal, renkF(k)); else F.yuzey(ad(k), sekilN(L), z, 1, renkF(k)); }
}

export function iiSelim(S) {
  const u = [Math.cos(W0), Math.sin(W0)], v = [-u[1], u[0]], C = [0.03, -0.24], P = (a, b) => [C[0] + u[0] * a + v[0] * b, C[1] + u[1] * a + v[1] * b], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * u[0] + Y * u[1], X * v[0] + Y * v[1]]; };
  const Z = S.ham(...C) + 0.1, G = Z + KO, cok = (L) => ccw(L.map((q) => P(...q))), DV = [[E, -Q], [E, Q], [Q, E], [-Q, E], [-E, Q], [-E, -Q], [-Q, -E], [Q, -E]], D = DV.map((q) => P(...q));
  let kat = Z;
  const serbest = (x, y) => { const [a, b] = ab(x, y), A = Math.abs(a), Bb = Math.abs(b); kat = Z;
    if (a > IW - 0.35 && a < PA + 1.6 && Bb < (a < E + 0.1 ? 0.5 : 1.75)) { kat = a > PA + 0.35 ? Z + Math.max(0, KO - (a - PA - 0.35) * 0.62) : G; return true; }
    if (a >= E - 0.2 && a < PA + 0.4 && Bb < PW + 0.35) return false; if (A > E + 0.35 || Bb > E + 0.35 || A + Bb > E + Q + 0.45) return undefined; if (A > IW - 0.35 || Bb > IW - 0.35) return false; kat = G;
    for (let k = 0; k < 8; k++) { const t = ((k + 0.5) * Math.PI) / 4; if (Math.hypot(a - 5.9 * Math.cos(t), b - 5.9 * Math.sin(t)) < 0.62) return false; } return A > 5.05 || Bb > 5.15; };
  const revakP = cok([[E - 0.3, -PW - 0.2], [PA + 0.2, -PW - 0.2], [PA + 0.2, PW + 0.2], [E - 0.3, PW + 0.2]]);
  const o = {
    merkez: C, yari: 12.5, on: u, P, T: P, ab, G, Z, u, v, get cep() { return S.cep; }, serbest, get icKat() { return kat; }, icMerkez: C, tepe: 19.6, vakit: "sabah", eskiMezar: true, yer: (x, y, h) => Z + (h - Z) * yum(36, 62, Math.hypot(x - C[0], y - C[1])), duz: [36, 62],
    sil: (b) => /Selim Türbesi|III\. Murad|III\. Mehmet|Şehzadeler Türbesi/.test(b.ad || "") || Math.hypot(b.m[0] - C[0], b.m[1] - C[1]) < 11 || [MURAD, MEHMED, SEHZ].some((q) => { const p = P(...q); return Math.hypot(b.m[0] - p[0], b.m[1] - p[1]) < 5; }),
    dolu: [D, revakP, ...[[MURAD, 11], [MEHMED, 10.4], [SEHZ, 4.9]].map(([q, R]) => Array.from({ length: 8 }, (_, i) => P(q[0] + R * Math.cos((i + 0.5) * 0.7854), q[1] + R * Math.sin((i + 0.5) * 0.7854))))],
    alan: [["tasZ", cok([[-27, -36], [24.5, -36], [24.5, 40], [-27, 40]])], ["cim", cok([[-25, -9], [-14.5, -8], [-14.5, 4], [-25, 9]])], ["cim", cok([[13, 24], [22, 24], [22, 38], [6, 38], [6, 33]])]], agac: [["servi", ...P(-17, -5), 1.25], ["cinar", ...P(-20, 2), 0.95], ["cinar", ...P(15, 33), 1], ["servi", ...P(20.6, 27), 1.2], ["cam", ...P(9, 36), 0.9]],
    yayDar: [-7, 4], bakis: { u: P(0.7, 0.71).map((q, i) => q - C[i]), e: 0.27, d: 31 }, yuru: [...P(20.5, 3), ...P(14, 0)], engeller: [], icMalzeme: () => isMalzeme(S.cep), icCanli: (K, sahne) => isCanli(o, S, K, sahne)
  };
  const W = (a, b, h) => [...P(a, b), Z + h], I = (a, b, h) => [...P(a, b), G + h];
  o.ziyaret = () => [
    { yol: [W(22, 11.5, 2.2), W(20.5, 9.4, 1.8)], bak: W(6, 1.5, 6.2), ad: "Ayasofya'nın avlusu", yazi: "Mimar Sinan'ın yaptığı bu türbe, Ayasofya haziresindeki padişah türbelerinin ilkidir. Yapım 981'de (1573-74) başladı, 984'te (1576-77) bitti." },
    { yol: [W(21.5, 2.6, 1.8), W(20.2, 0.9, 1.75)], bak: W(12, 0, 3.7), ad: "Üç kemerli revak", yazi: "Kırmızı ve beyaz taşlı kemerleri dört sütun taşır. Sağdaki levhada “Lâ ilâhe illallah el-Melikü'l-Hakku'l-Mübîn” yazar." },
    { yol: [W(16.4, 0.5, 2.0), W(13.1, 0.3, 2.2)], bak: W(10, 3.3, 2.45), ad: "Çini panolar", yazi: "Kapının iki yanını İznik çinileri süsler. Soldaki pano 19. yüzyılda Fransa'ya götürüldü; aslı Louvre'da, buradaki bir kopyadır." },
    { yol: [W(13.4, -0.3, 2.15), W(13.2, 0, 2.15)], bak: W(9.1, 0, 2.75), ad: "Kapı", yazi: "Kapıyı çiniler ve renkli taş geçmeler çevirir. Yukarıda, revak kubbesinin kasnağında besmele levhası durur." },
    { yol: [W(10.6, 0, 2.2), I(6.6, 0, 1.6), I(6.4, 1.1, 1.65)], bak: I(-2.8, -0.6, 2.4), ad: "Huzura giriş", yazi: "Ortadaki en büyük sanduka Sultan II. Selim'indir. Yanında eşi Nurbânû Sultan, kızları, şehzadeleri ve III. Murad'ın çocukları yatar." },
    { yol: [I(6.2, 4.6, 1.7), I(5.0, 6.5, 1.7), I(0.5, 6.4, 1.8)], bak: I(-1.6, -7.6, 3.2), ad: "Lacivert yazı kuşağı", yazi: "Duvarları dolanan çini kuşakta Âyetü'l-Kürsî ve ardından gelen âyetler yazılıdır. Karşıda, iki pencerenin arasında sade mermer mihrap görülür." },
    { yol: [I(-3.6, 6.4, 1.8), I(-5.6, 6.3, 1.8), I(-5.2, 5.6, 1.75)], bak: I(-7.7, 0.2, 2.3), ad: "İznik çinileri", yazi: "Pencerelerin ve dolapların arasını beyaz zeminli İznik çinileri kaplar. Mavi, yeşil ve kabarık mercan kırmızısı bir aradadır." },
    { yol: [I(-6.4, 3.2, 1.7), I(-6.3, 0.4, 1.6)], bak: I(-0.6, 0.2, 12.5), ad: "Kubbe", yazi: "İç kubbeyi sekiz mermer sütun taşır; dıştaki ayrı bir kubbedir. Göbekte Ra'd sûresinden “Kulillâhu hâliku külli şey'” âyeti yazılıdır." }
  ];
  o.insan = () => [[...P(17.6, -3.2), Z, P(10, 0), "dua", "amca", 1], [...P(19.5, 4.8), Z, P(10, 1), "bagli", "hanim"], [...P(16.8, 7.5), Z, P(8, 6), "dua", "genc"], [...I(5.9, -4.2, 0), P(-2, 0), "dua", "amca"]];
  o.yap = () => { govde(); ust(); revak(); kapiDuvari(); isCevre(S, o); isIc(S, o); for (const q of [[13.5, 10.8], [15.5, -15.5]]) feneri(S, P(...q)); };

  const Fy = (p, q, g = Z) => yuz(S, P(...p), P(...q), g), kar = (c, k) => c.map((x) => x * k), mu = (i) => 0.94 + 0.07 * Math.sin(i * 7.7), KIRB = (k) => (k % 2 ? "isKirBr" : "isDuz");
  function cerceve(F, x0, x1, y0, y1, L, ad = "isDuz", c = BEY) { for (const [p, e, z] of L) { const a = x0 + p, b = x1 - p, h0 = y0 + p, h1 = y1 - p; for (const X of [a + e / 2, b - e / 2]) F.kutu(ad, X, h0, z / 2, e, h1 - h0, z, c); for (const Y of [h0, h1 - e]) F.kutu(ad, (a + b) / 2, Y, z / 2, b - a - 2 * e, e, z, c); } }
  // Yivi dönerek çıkan köşe sütuncesi, uçlarında kum saati
  function burma(m, r, h0, h1) {
    const kc = (y, s) => [[r * 1.45, y], [r * 1.5, y + s * 0.07], [r * 0.95, y + s * 0.16], [r * 0.8, y + s * 0.2], [r * 1.3, y + s * 0.31], [r * 1.35, y + s * 0.35], [r * 1.0, y + s * 0.4]]; S.torna("isDuz", m, kc(h0, 1), 14, TON); S.torna("isDuz", m, kc(h1, -1).reverse(), 14, TON);
    const n = S.cep ? 12 : 20, a0 = h0 + 0.38, a1 = h1 - 0.38, mm = Math.round((a1 - a0) / (S.cep ? 0.15 : 0.09)); ag(S.b("isDuz"), (i, j) => { const t = (i / n) * 6.28319, h = a0 + ((a1 - a0) * j) / mm, q = r * (1 + 0.17 * Math.cos(4 * t - h * 13)); return [m[0] + q * Math.cos(t), m[1] + q * Math.sin(t), h]; }, n, mm, (i, j) => kar(TON, 0.78 + 0.22 * Math.cos(4 * (i / n) * 6.28319 - (a0 + ((a1 - a0) * j) / mm) * 13)));
  }
  function petekli(F, x, w, y, h) { const L = kemerY(x, w, y, h); F.pano("isCam", sekilN(L), -0.34); F.pano("isPetek", sekilN(L), -0.2); }
  // Alt pencere: mermer söve, parmaklık, üstünde iki renkli kabartma kemer
  function altPencere(F, x, altin) {
    cerceve(F, x - 0.8, x + 0.8, 0.98, 3.52, [[0, 0.1, 0.1], [0.1, 0.09, 0.06], [0.19, 0.06, 0.03]]); F.dik("isGolge", x - 0.55, x + 0.55, 1.23, 3.27, -0.5);
    const r = altin ? B : renk("#22292b"), ad = altin ? "isAltin" : "demir", q = 0.013; for (let k = 0; k <= 7; k++) cubuk(S, ad, F.V(x - 0.53 + (k * 1.06) / 7, 1.23, -0.1), F.V(x - 0.53 + (k * 1.06) / 7, 3.27, -0.1), q, r, 5); for (let k = 1; k < 14; k++) cubuk(S, ad, F.V(x - 0.55, 1.23 + k * 0.146, -0.1), F.V(x + 0.55, 1.23 + k * 0.146, -0.1), q, r, 5);
    kemerTas(F, () => "isMermer", x, 0.56, 0.52, 3.62, 0.004, 0.2, 13, (k) => (k % 2 ? renk("#d9b6a4") : renk("#e9e4d8")), 0.025); for (const e of [-1, 1]) S.b("isMadal").geo(diskG(0.08), F.mat(x + e * 0.7, 4.24, 0.012), B, 1);
    const L = [[x + 0.8, 3.56], ...kemerN(0.8, 0.76, 3.6, 14, x).reverse(), [x - 0.8, 3.56]]; for (let k = 1; k < L.length; k++) cubuk(S, "isDuz", F.V(...L[k - 1], 0.01), F.V(...L[k], 0.01), 0.022, BEY, 5);
  }
  function ustPencere(F, x, w, y, h) { petekli(F, x, w, y, h); cerceve(F, x - w / 2 - 0.3, x + w / 2 + 0.3, y - 0.22, y + h + 0.38, [[0, 0.07, 0.06], [0.07, 0.05, 0.03]]); const L = kemerY(x, w + 0.14, y, h + 0.09); for (let k = 1; k < L.length; k++) cubuk(S, "isDuz", F.V(...L[k - 1], 0.01), F.V(...L[k], 0.01), 0.035, BEY, 5); for (const e of [-1, 1]) S.b("isMadal").geo(diskG(0.075), F.mat(x + e * (w / 2 + 0.1), y + h + 0.1, 0.012), B, 1); }

  function govde() {
    const G2 = GRI; temel(S, "isTas", ofset(D, 0.26), Z + 0.02, G2); for (const [d, y, h] of [[0.26, 0, 0.34], [0.3, 0.34, 0.08], [0.2, 0.42, 0.1], [0.1, 0.52, 0.08]]) S.silme("isMermer", D, Z + y, h, d, BEY);
    DV.forEach((p, i) => {
      const q = DV[(i + 1) % 8], F = Fy(p, q), l = F.l, on = i === 0, pah = i % 2, X = pah ? [] : on ? [-6.42, 6.42] : [-6.1, -1.3, 1.3, 6.1];
      const L = [...X.map((x) => ({ x: l / 2 + x, w: 1.1, y: 1.23, h: 2.04, t: "duz", c: null, iz: "yok" })), ...X.map((x) => ({ x: l / 2 + x, w: 0.92, y: 4.95, h: 2.05, t: "sivri", c: null, iz: "yok" }))]; if (on) L.push({ x: l / 2, w: 3.5, y: KO, h: 4.3, t: "duz", c: null, iz: "yok" });
      cepheYap(S, "isTas", P(...p), P(...q), Z, H1, L, { r: B, kalin: 0.6, cam: false }); for (const x of X) { altPencere(F, x, on); ustPencere(F, x, 0.92, 4.95, 2.05); } if (pah) S.b("isMadal").geo(diskG(0.44), F.mat(0, 6.85, 0.012), B, 1);
      // Kat silmesi: yaprak dizili yuvarlak
      const m = S.cep ? 4 : 6; for (const [xa, xb] of on ? [[-l / 2, -PW], [PW, l / 2]] : [[-l / 2, l / 2]]) { const n = Math.round((xb - xa) / (S.cep ? 0.2 : 0.11)); for (const h of [HB - 0.05, HB + 0.21]) F.kutu("isDuz", (xa + xb) / 2, h, 0.02, xb - xa + 0.06, 0.04, 0.08, BEY); ag(S.b("isDuz"), (s, k) => { const t = -1.45 + (k / m) * 2.9, x = xa + ((xb - xa) * s) / n, y = 1 + 0.14 * Math.sin((s * 6.283) / 3 + k * 1.5); return F.V(x, HB + 0.1 + 0.1 * y * Math.sin(t), 0.02 + 0.1 * y * Math.cos(t)); }, n, m, BEY); }
    });
    DV.forEach((p) => { const m = P(p[0] * 1.004, p[1] * 1.004); burma(m, 0.08, Z + 0.62, Z + HB - 0.06); burma(m, 0.075, Z + HB + 0.28, Z + H1 - 0.4); });
    for (const [y, h, d] of [[H1 - 0.34, 0.05, 0.05], [H1 - 0.29, 0.12, 0.12], [H1 - 0.17, 0.07, 0.2], [H1 - 0.1, 0.13, 0.28]]) S.silme("isMermer", D, Z + y, h, d, BEY); S.silme("kursun", D, Z + H1 + 0.03, 0.06, 0.34, renk("#5b6268"));
  }
  /* ---- Üst kat: haç kollarında üçlü pencere, pahlarda yarım kubbeler; önde yüksek kemerli kütle ---- */
  const TV = [], don = ([a, b], k) => (k === 0 ? [a, b] : k === 1 ? [-b, a] : k === 2 ? [-a, -b] : [b, -a]); for (let k = 0; k < 4; k++) for (const q of [[9.15, -2.6], [9.15, 2.6], [7.4, 5.02], [5.02, 7.4]]) TV.push(don(q, k));
  function ust() {
    const y0 = H1 + 0.09, UV = [[9.98, -5.0], [9.98, 5.0], [7.44, 5.0], ...TV.slice(3, 15), [7.44, -5.0]].filter((q, i, L) => !i || Math.hypot(q[0] - L[i - 1][0], q[1] - L[i - 1][1]) > 0.05), U = UV.map((q) => P(...q)); S.b("kursun").duz(ofset(D, 0.3), [ofset(TV.filter((q, i) => Math.hypot(q[0] - TV[(i + 1) % 16][0], q[1] - TV[(i + 1) % 16][1]) > 0.05).map((q) => P(...q)), -0.42)], Z + y0, KUR);
    TV.forEach((p, i) => { const q = TV[(i + 1) % 16], k = i % 4; if (Math.hypot(q[0] - p[0], q[1] - p[1]) < 0.05) return; const F = Fy(p, q, Z + y0), l = F.l, h = H2 - y0, pen = k === 0 ? [-1.55, 0, 1.55] : k === 2 ? [] : [0]; if (i === 1 || i === 15) return;
      cepheYap(S, "isTas", P(...p), P(...q), Z + y0, h, pen.map((x) => ({ x: l / 2 + x, w: k ? 0.86 : 0.8, y: 0.5, h: 1.72, t: "sivri", c: null, iz: "yok" })), { r: B, kalin: 0.4, cam: false }); for (const x of pen) { petekli(F, x, k ? 0.86 : 0.8, 0.5, 1.72); cerceve(F, x - 0.66, x + 0.66, 0.24, 2.44, [[0, 0.05, 0.05]]); } });
    for (const [y, h, d] of [[H2 - 0.52, 0.05, 0.05], [H2 - 0.47, 0.16, 0.1], [H2 - 0.31, 0.06, 0.2], [H2 - 0.25, 0.14, 0.24], [H2 - 0.11, 0.05, 0.36], [H2 - 0.06, 0.12, 0.42]]) S.silme("isMermer", U, Z + y, h, d, BEY); S.silme("kursun", U, Z + H2 + 0.06, 0.07, 0.48, renk("#5b6268")); S.b("kursun").duz(ofset(U, 0.4), [Array.from({ length: 24 }, (_, i) => [C[0] + 7.1 * Math.cos((i / 24) * 6.28319), C[1] + 7.1 * Math.sin((i / 24) * 6.28319)])], Z + H2 + 0.12, KUR);
    // Ön kütle: iki renkli büyük kemer revak çatısının üstünde açılır
    { const F = Fy([E - 0.02, -5], [E - 0.02, 5], Z), y1 = 6.95, ac = kemerY(0, 3.876, y1, 3.085, 0.52, 20), L = [[-5, y1], [5, y1], [5, H2], [-5, H2]]; F.sek("isTas", sekilN(L, [ters(kemerY(0, 3.9, y1 + 0.001, 3.1, 0.52, 20))]), -0.5, 0.5, B); kemerTas(F, KIRB, 0, 1.95, 2.028, y1 + 1.072, 0.004, 0.36, 25, () => B, 0.03); for (let k = 1; k < ac.length; k++) { const c = ((k * 25) / ac.length) | 0; S.b(KIRB(c)).dort(F.V(...ac[k - 1], 0), F.V(...ac[k], 0), F.V(...ac[k], -1.35), F.V(...ac[k - 1], -1.35), [0, k / 14, 0, (k + 1) / 14, 0.34, (k + 1) / 14, 0.34, k / 14], B); } for (const e of [-1, 1]) S.b("isMadal").geo(diskG(0.24), F.mat(e * 1.86, 10.2, 0.012), B, 1);
      for (const e of [-1, 1]) { const a = [e > 0 ? E - 0.02 : 7.44, e * 5], b = [e > 0 ? 7.44 : E - 0.02, e * 5], K = Fy(a, b, Z), l = K.l; cepheYap(S, "isTas", P(...a), P(...b), Z + 7.8, H2 - 7.8, [{ x: l / 2, w: 0.86, y: 1.34, h: 1.72, t: "sivri", c: null, iz: "yok" }], { r: B, kalin: 0.4, cam: false }); petekli(K, 0, 0.86, 9.14, 1.72); cerceve(K, -0.7, 0.7, 8.88, 11.1, [[0, 0.05, 0.05]]); burma(P(E + 0.01, e * 5.02), 0.075, Z + H1 + 0.15, Z + H2 - 0.55); } }
    // Pahların üstündeki yarım kubbeler ve üçer mazgal
    for (let k = 0; k < 4; k++) { const c = don([6.7, 6.7], k), c2 = P(...c), dA = W0 + Math.PI / 4 + (k * Math.PI) / 2, r = 2.25, h = 1.2, n = 16, m = 6; ag(S.b("kursun"), (i, j) => { const t = dA - 1.75 + (i / n) * 3.5, e = (j / m) * 1.5708; return [c2[0] + r * Math.cos(e) * Math.cos(t), c2[1] + r * Math.cos(e) * Math.sin(t), Z + y0 + 0.05 + h * Math.sin(e)]; }, n, m, KUR, (i, j) => [i / 4, j / 5]); for (const t of [-0.66, 0, 0.66]) mazgal(c2, dA + t, r - 0.2, Z + y0 + 0.02, t ? 0.5 : 0.58, t ? 1.1 : 1.32, 1.2); }
    // Büyük kurşun kubbe
    const y = Z + H2 + 0.1, R = 8.45, HK = 6.2; S.kubbe(P(0, 0), y, R, HK, 64); const nk = 60; for (let i = 0; i < nk; i++) { const t = (i / nk) * 6.28319, p = (e) => [C[0] + (R + 0.015) * Math.cos(e) * Math.cos(t), C[1] + (R + 0.015) * Math.cos(e) * Math.sin(t), y + (HK + 0.015) * Math.sin(e)]; for (let j = 0; j < 9; j++) cubuk(S, "kursun", p((j / 9) * 1.45), p(((j + 1) / 9) * 1.45), 0.03, KUR, 4); if (!S.cep) for (let j = 1; j < 8; j++) { const e = ((j + (i % 2) * 0.5) / 8) * 1.4, t2 = t + 6.28319 / nk, w = (a) => [C[0] + (R + 0.004) * Math.cos(e) * Math.cos(a), C[1] + (R + 0.004) * Math.cos(e) * Math.sin(a), y + (HK + 0.004) * Math.sin(e)]; if (e < 1.2 || i % 2) cubuk(S, "kursun", w(t), w(t2), 0.013, renk("#838c92"), 3); } }
    for (let i = 0; i < 8; i++) mazgal(C, W0 + (i * Math.PI) / 4, R - 0.42, y - 0.02, 0.86, 2.0, 1.9); S.torna("altin", C, [[0.5, y + HK - 0.05], [0.3, y + HK + 0.1], [0.14, y + HK + 0.2]], 16); S.alem(C, y + HK + 0.1, 0.9);
  }
  // Kurşun kaplı kemerli ışıklık
  function mazgal(m, t, q, y, w, h, der) { const d = [Math.cos(t), Math.sin(t)], c = [m[0] + d[0] * (q + 0.42), m[1] + d[1] * (q + 0.42)], s = [-d[1], d[0]], F = yuz(S, [c[0] - s[0] * w, c[1] - s[1] * w], [c[0] + s[0] * w, c[1] + s[1] * w], y), L = kemerY(0, w * 0.7, 0.06, h - 0.2, 0.5, 10), Ld = kemerY(0, w, 0, h, 0.5, 10); F.sek("kursun", sekilN(Ld, [ters(kemerY(0, w * 0.7, 0.061, h - 0.2, 0.5, 10))]), -0.12, 0.14, renk("#737b81")); F.pano("isCam", sekilN(L), -0.12); F.pano("isPetek", sekilN(L), -0.06, B, [0.8, 0.7]); for (let k = 1; k < Ld.length; k++) S.b("kursun").dort(F.V(...Ld[k - 1], -0.1), F.V(...Ld[k], -0.1), F.V(...Ld[k], -der), F.V(...Ld[k - 1], -der), [0, k / 8, 0, (k + 1) / 8, 0.5, (k + 1) / 8, 0.5, k / 8], KUR); }

  /* ---- Revak ---- */
  function revak() {
    const BV = [-4.52, -2.2, 2.2, 4.52], as = PA - 0.25, dik = (ad, a0, a1, b0, b1, h0, h1, c = B) => S.kutu(ad, P((a0 + a1) / 2, (b0 + b1) / 2), u, Z + h0, a1 - a0, b1 - b0, h1 - h0, c);
    // Seki, orta geçit ve basamaklar
    for (const e of [-1, 1]) { const [b0, b1] = e < 0 ? [-PW - 0.12, -1.85] : [1.85, PW + 0.12]; dik("isMermer", E, PA + 0.12, b0, b1, -0.5, SK); dik("isMermer", E, PA + 0.3, e < 0 ? b0 - 0.18 : b0, e < 0 ? b1 : b1 + 0.18, -0.5, 0.36); dik("isDuz", E, PA + 0.17, e < 0 ? b0 - 0.05 : b0, e < 0 ? b1 : b1 + 0.05, SK - 0.1, SK - 0.02, BEY); }
    dik("isMermer", E, PA + 0.35, -1.85, 1.85, -0.5, KO); S.b("isDoseme").dort([...P(E + 0.02, -1.84), Z + KO + 0.006], [...P(PA - 0.4, -1.84), Z + KO + 0.006], [...P(PA - 0.4, 1.84), Z + KO + 0.006], [...P(E + 0.02, 1.84), Z + KO + 0.006], [0, 0, 1, 0, 1, 1, 0, 1]); dik("isMermer", PA + 0.3, PA + 0.86, -2.4, 2.4, -0.5, 0.41); dik("isMermer", PA + 0.8, PA + 1.42, -3.0, 3.0, -0.5, 0.2);
    // Sütunlar
    for (const b of BV) { const ic = Math.abs(b) < 3, c = P(as, b), r = ic ? 0.235 : 0.215, ad = ic ? "isVerde" : "isMermer"; for (const h of [SK, 2.94]) S.torna("isAltin", c, [[r + 0.03, Z + h], [r + 0.055, Z + h + 0.05], [r + 0.03, Z + h + 0.1]], 20); S.torna(ad, c, [[r, Z + SK + 0.08], [r - 0.025, Z + 2.96]], 24, B, 2, 0.7);
      S.torna("isDuz", c, [[r, Z + 3.04], [r + 0.03, Z + 3.12], [r + 0.13, Z + 3.46]], ic ? 16 : 8, BEY); if (ic) for (const [h, q, w] of [[3.12, 0.25, 0.09], [3.3, 0.31, 0.1]]) for (let k = 0; k < 12; k++) { const t = W0 + ((k + (h > 3.2 ? 0.5 : 0)) / 12) * 6.283, x = [c[0] + q * Math.cos(t), c[1] + q * Math.sin(t)]; S.torna("isDuz", x, [[0.01, Z + h - 0.07], [w * 0.75, Z + h + 0.05], [w, Z + h + 0.13]], 6, BEY); } else for (let k = 0; k < 8; k++) { const t = W0 + ((k + 0.5) / 8) * 6.283; cubuk(S, "isDuz", [c[0] + (r + 0.01) * Math.cos(t - 0.39), c[1] + (r + 0.01) * Math.sin(t - 0.39), Z + 3.08], [c[0] + (r + 0.14) * Math.cos(t), c[1] + (r + 0.14) * Math.sin(t), Z + 3.44], 0.016, GRI, 4); }
      S.kutu("isDuz", c, u, Z + 3.46, 2 * r + 0.26, 2 * r + 0.26, 0.14, BEY); }
    // Kemerli duvarlar: ön yüz, iki yan ve içteki iki ara kemer
    const y1 = 3.6, HP = 6.22, duvar = (p, q, kem, kal, cift = true) => { const F = Fy(p, q, Z), h = F.l / 2, L = [[-h, y1]]; for (const [x, W2, r] of kem) L.push(...kemerN(W2, r, y1, 22, x)); L.push([h, y1], [h, HP], [-h, HP]); F.sek("isMermer", sekilN(L), -kal, kal, B); for (const [x, W2, r, n] of kem) { kemerTas(F, KIRB, x, W2, r, y1, 0.004, 0.36, n, (k) => kar(B, mu(k)), 0.012); if (cift) { const K = Fy(q, p, Z); kemerTas(K, KIRB, -x, W2, r, y1, kal + 0.004, 0.36, n, (k) => kar(B, mu(k)), 0.012); } const A = kemerN(W2 - 0.012, r - 0.012, y1, 22, x); for (let k = 1; k < A.length; k++) { const c = Math.min(n - 1, (((k - 0.5) / 22) * n) | 0); S.b(KIRB(c)).dort(F.V(...A[k - 1], 0.01), F.V(...A[k], 0.01), F.V(...A[k], -kal - 0.01), F.V(...A[k - 1], -kal - 0.01), [0, k / 9, 0, (k + 1) / 9, 0.2, (k + 1) / 9, 0.2, k / 9], kar(B, 0.92)); } } return F; };
    const F0 = duvar([PA, -PW], [PA, PW], [[-3.36, 0.94, 1.02, 15], [0, 1.88, 1.84, 27], [3.36, 0.94, 1.02, 15]], 0.46), yn = (b, q) => (q > 0 ? duvar([PA - 0.46, b], [E, b], [[0.02, 1.36, 1.45, 21]], 0.4) : duvar([E, b], [PA - 0.46, b], [[-0.02, 1.36, 1.45, 21]], 0.4)); yn(PW, 1); yn(-PW, -1); yn(2.4, 1); yn(-2.4, -1);
    // Duvara yaslı ayaklar
    for (const b of [-4.65, -2.2, 2.2, 4.65]) { dik("isMermer", E, E + 0.34, b - 0.21, b + 0.21, SK, 3.44); dik("isDuz", E, E + 0.42, b - 0.28, b + 0.28, 3.42, 3.61, BEY); }
    // Yazı levhaları ve gülçeler
    for (const [e, k] of [[1, 0], [-1, 1]]) { const x = e * 3.36; cerceve(F0, x - 1.22, x + 1.22, 4.94, 5.98, [[0, 0.09, 0.06]], "isKirBr", B); F0.dik("isLevha", x - 1.13, x + 1.13, 5.03, 5.89, 0.03, [0, 1 - (k + 1) / 3, 1, 1 - k / 3]); gulce(F0, e * 1.74, 5.5, 0.26, 0.01); } gulce(F0, 0, 5.72, 0.1, 0.03);
    // Demir gergi ve payandalar
    const dem = (p, q, r = 0.035) => cubuk(S, "isYesil", p, q, r, B, 6), V = (a, b, h) => [...P(a, b), Z + h]; for (let k = 1; k < 4; k++) dem(V(as, BV[k - 1], 3.64), V(as, BV[k], 3.64)); for (const b of BV) dem(V(as, b, 3.64), V(E, b, 3.64)); const OV = 2.7; for (const b of BV) dem(V(PA + 0.12, b, 3.69), V(PA + OV - 0.35, b * 1.06, 5.68)); for (const e of [-1, 1]) { dem(V(as, e * (PW + 0.08), 3.69), V(as + 0.4, e * (PW + OV - 0.35), 5.68)); dem(V(PA + 0.1, e * (PW + 0.08), 3.69), V(PA + OV - 0.5, e * (PW + OV - 0.5), 5.66)); dem(V(E + 0.35, e * (PW + 0.05), 3.69), V(E + 0.5, e * (PW + OV - 0.35), 5.68)); }
    // Saçak ve kurşun çatı
    { const k = [[E + 0.05, -PW - OV], [PA + OV, -PW - OV], [PA + OV, PW + OV], [E + 0.05, PW + OV]], i4 = [[E + 0.05, -PW], [PA, -PW], [PA, PW], [E + 0.05, PW]], t4 = [[E + 0.05, -2.2], [E + 3.3, -2.2], [E + 3.3, 2.2], [E + 0.05, 2.2]], p3 = (q, h) => [...P(...q), Z + h], y = 5.62, yt = 6.95;
      for (let i = 0; i < 3; i++) { const j = i + 1, L = Math.hypot(k[i][0] - k[j][0], k[i][1] - k[j][1]), yan = i === 1; S.b("isKafes").dort(p3(i4[j], HP), p3(i4[i], HP), p3(k[i], y), p3(k[j], y), [(L - (yan ? OV : i ? 0 : OV)) / 0.5, 0, (yan ? OV : i ? OV : 0) / 0.5, 0, 0, OV / 0.5, L / 0.5, OV / 0.5]); S.b("kursun").dort(p3(k[i], y + 0.2), p3(k[j], y + 0.2), p3(t4[j], yt), p3(t4[i], yt), [0, 0, L / 1.6, 0, L / 1.6 - 1, 1.5, 1, 1.5], KUR); S.b("isDuz").dort(p3(k[i], y - 0.04), p3(k[j], y - 0.04), p3(k[j], y + 0.18), p3(k[i], y + 0.18), [0, 0, 1, 0, 1, 0.05, 0, 0.05], renk("#dfd6c2")); S.b("kursun").dort(p3(k[i], y + 0.17), p3(k[j], y + 0.17), p3(k[j], y + 0.23), p3(k[i], y + 0.23), [0, 0, 1, 0, 1, 0.02, 0, 0.02], renk("#5b6268"));
        const N = Math.round(L / 0.52), f = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; for (let z = 0; z <= N; z++) cubuk(S, "kursun", p3(f(k[i], k[j], z / N), y + 0.22), p3(f(t4[i], t4[j], z / N), yt + 0.02), 0.026, KUR, 4); for (const t of [0.4]) cubuk(S, "isDuz", p3([i4[i][0] + (k[i][0] - i4[i][0]) * t, i4[i][1] + (k[i][1] - i4[i][1]) * t], HP - 0.6 * t - 0.03), p3([i4[j][0] + (k[j][0] - i4[j][0]) * t, i4[j][1] + (k[j][1] - i4[j][1]) * t], HP - 0.6 * t - 0.03), 0.085, renk("#eadfca"), 4); }
      S.b("kursun").duz(cok(t4), null, Z + yt, KUR); const c = P(E + 1.75, 0); S.torna("kursun", c, [[1.72, Z + yt - 0.15], [1.72, Z + yt + 0.12], [1.62, Z + yt + 0.16]], 32, KUR); S.kubbe(c, Z + yt + 0.14, 1.62, 1.05, 32); S.torna("kursun", c, [[0.2, Z + yt + 1.15], [0.06, Z + yt + 1.3], [0.13, Z + yt + 1.42], [0.05, Z + yt + 1.55], [0.09, Z + yt + 1.65], [0.01, Z + yt + 1.95]], 10, renk("#5b6268")); }
    // Yan gözlerin düz tavanı, orta gözün mukarnaslı kubbesi
    for (const e of [-1, 1]) S.b("isDuz").duz(cok([[E, e * 2.4], [PA - 0.4, e * 2.4], [PA - 0.4, e * (PW - 0.3)], [E, e * (PW - 0.3)]]), null, Z + 5.64, kar(BEY, 0.92));
    { const m = [(E + PA - 0.46) / 2, 0], c = P(...m), R = 1.62, hy = 5.8, K8 = Array.from({ length: 8 }, (_, i) => { const t = W0 + (i + 0.5) * 0.7854; return [c[0] + (R / 0.924) * Math.cos(t), c[1] + (R / 0.924) * Math.sin(t)]; });
      const n = 40; ag(S.b("isRevKub"), (i, j) => { const t = (i / n) * 6.28319, e = (j / 8) * 1.5708, k = ((((t - W0) % 0.7854) + 0.7854) % 0.7854) - 0.3927, q = (j ? R : (R + 0.01) / Math.cos(k)) * Math.cos(e); return [c[0] + q * Math.cos(t), c[1] + q * Math.sin(t), Z + hy + 0.95 * Math.sin(e)]; }, n, 8, B, (i, j) => { const t = (i / n) * 6.28319, q = 0.5 * Math.cos((j / 8) * 1.5708); return [0.5 + q * Math.cos(t), 0.5 + q * Math.sin(t)]; });
      S.b("isDuz").duz(cok([[E, -2.4], [PA - 0.4, -2.4], [PA - 0.4, 2.4], [E, 2.4]]), [K8], Z + hy + 0.01, BEY); K8.forEach((p, i) => { const q = K8[(i + 1) % 8], F = yuz(S, q, p, Z); if (i % 2 === 0) { gozler(ag, S.b("isDuz"), (x, h, d) => F.V(x, h, d), -F.l / 2, F.l / 2, F.l / 4, 5.2, 5.5, -0.62, -0.3, () => BEY, { ek: 0.1, n: 7, m: 5 }); gozler(ag, S.b("isDuz"), (x, h, d) => F.V(x, h, d), -F.l / 2, F.l / 2, F.l / 5, 5.5, 5.8, -0.3, 0.02, () => BEY, { ek: 0.1, n: 7, m: 5 }); } });
      cubuk(S, "demir", [...c, Z + 6.7], [...c, Z + 4.6], 0.008, B, 4); S.torna("isAltin", c, [[0.02, Z + 4.6], [0.09, Z + 4.48], [0.05, Z + 4.35], [0.12, Z + 4.26], [0.13, Z + 4.12], [0.04, Z + 4.0]], 14); }
    // Delikli mermer korkuluklar
    const kork = (p, q) => { const F = Fy(p, q, Z), l = F.l; F.dik("isAjur", -l / 2, l / 2, SK + 0.1, SK + 0.42, 0, [0, 0, l / 1.3, 1]); for (const [h, k] of [[SK, 0.1], [SK + 0.42, 0.08]]) F.kutu("isDuz", 0, h, 0, l, k, 0.16, BEY); for (const e of [-1, 1]) F.kutu("isDuz", e * (l / 2 - 0.05), SK, 0, 0.1, 0.46, 0.14, BEY); }; for (const e of [-1, 1]) { kork([as, e > 0 ? 2.45 : -4.28], [as, e > 0 ? 4.28 : -2.45]); e > 0 ? kork([as - 0.24, 4.6], [E + 0.36, 4.6]) : kork([E + 0.36, -4.6], [as - 0.24, -4.6]); }
  }
  function gulce(F, x, y, r, z) { S.b("isAltin").geo(diskG(r, 24), F.mat(x, y, z), B, 1); for (const [n, q, s] of [[16, 0.86, 0.12], [12, 0.58, 0.14], [6, 0.28, 0.14]]) for (let k = 0; k < n; k++) { const t = (k / n) * 6.2832; F.yuzey("isAltin", sekilN(Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * 6.2832; return [x + r * q * Math.cos(t) + r * s * Math.cos(a), y + r * q * Math.sin(t) + r * s * Math.sin(a)]; })), z + 0.012, 1, k % 2 ? B : [0.62, 0.55, 0.45]); } }

  /* ---- Giriş duvarı: çini panolar, alınlıklar, renkli taş kemerli kapı ---- */
  function kapiDuvari() {
    const F = Fy([E, -PW], [E, PW], Z), z0 = 0.015, a0 = E - RC, K = Fy([a0, -PW], [a0, PW], Z), RB = 1.75, RT = KO + 4.3;
    for (const e of [-1, 1]) { const X = e * 3.38, w = 0.68, y0 = 1.1, y1 = 3.12; cerceve(F, X - w - 0.13, X + w + 0.13, y0 - 0.13, y1 + 0.13, [[0, 0.07, 0.08], [0.07, 0.06, 0.04]]); F.dik("isPano", X - w, X + w, y0, y1, z0); F.kutu("isDuz", X, y1 + 0.13, 0.06, 1.8, 0.09, 0.12, BEY); const L = kemerY(X, 1.4, 3.36, 1.02, 0.6, 16); F.pano("isAlin", sekilN(L), z0); kemerTas(F, KIRB, X, 0.72, 0.86, 3.52, 0.004, 0.26, 15, (k) => kar(B, mu(k)), 0.02); }
    // Kapı duvardan içeridedir: girintinin yanları, üstü ve eşiği
    for (const e of [-1, 1]) { const p = [P(E, e * (RB - 0.02)), P(a0, e * (RB - 0.02))], q = e > 0 ? p : p.slice().reverse(); S.b("isMermer").dort([...q[0], Z + KO], [...q[1], Z + KO], [...q[1], Z + RT], [...q[0], Z + RT], [0, 0, 0.23, 0, 0.23, 1.1, 0, 1.1]); } S.b("isDuz").duz(cok([[a0, -RB], [E, -RB], [E, RB], [a0, RB]]), null, Z + RT - 0.004, kar(BEY, 0.8)); S.b("isMermer").dort([...P(a0, -RB), Z + KO + 0.004], [...P(E + 0.03, -RB), Z + KO + 0.004], [...P(E + 0.03, RB), Z + KO + 0.004], [...P(a0, RB), Z + KO + 0.004], [0, 0, 0.23, 0, 0.23, 0.9, 0, 0.9]);
    // Kapı: krem ve yeşil taşlı basık kemer, çevresinde mermer ve çini
    const ac = [[0.66, KO + 0.001], [0.66, KO + 1.62], ...kemerN(0.66, 0.5, KO + 1.62, 16).reverse().slice(1, -1), [-0.66, KO + 1.62], [-0.66, KO + 0.001]]; K.sek("isMermer", sekilN([[-RB, KO], [RB, KO], [RB, RT], [-RB, RT]], [ters(ac)]), -0.05, 0.05, B); K.sek("isDuz", sekilN([[-1.0, KO], [-0.66, KO], ...ters(ac).slice(1, -1), [0.66, KO], [1.0, KO], [1.0, 3.12], [-1.0, 3.12]]), 0, 0.05, BEY);
    kemerTas(K, (k) => (k % 2 ? "isVerde" : "isDuz"), 0, 0.665, 0.505, KO + 1.62, 0.056, 0.3, 11, (k) => (k % 2 ? renk("#8e9b90") : BEY), 0.012); for (const e of [-1, 1]) for (const [y, h] of [[KO + 0.02, 0.44], [KO + 0.98, 0.34]]) K.kutu("isVerde", e * 0.83, y, 0.04, 0.3, h, 0.05, renk("#a9b5ab")); for (let k = 1; k < ac.length; k++) S.b("isDuz").dort(K.V(...ac[k - 1], 0.05), K.V(...ac[k], 0.05), K.V(...ac[k], -0.12), K.V(...ac[k - 1], -0.12), [0, 0, 1, 0, 1, 1, 0, 1], kar(BEY, 0.85));
    bant(S, K, "isSerit", [[1.13, KO], [1.13, 3.25], [-1.13, 3.25], [-1.13, KO]], 0.13, z0 + 0.045, S_.bulut, { kapali: false }); K.dik("isSerit", -1.13, 1.13, 3.25, 3.45, z0 + 0.03, [0, 1 - 1 / SR + 0.004, 1.2, 0.996]);
    const L = kemerY(0, 2.2, 3.47, 1.2, 0.52, 18); K.pano("isKapiUst", sekilN(L), z0 + 0.02); bant(S, K, "isSerit", L, 0.08, z0 + 0.03, S_.bulut); kemerTas(K, KIRB, 0, 1.13, 1.12, 3.58, 0.004, 0.22, 17, (k) => kar(B, mu(k)), 0.025); for (const e of [-1, 1]) gulce(K, e * 1.4, 4.55, 0.1, 0.02); cerceve(K, -RB, RB, KO, RT, [[0, 0.1, 0.12], [0.1, 0.08, 0.07]]);
    for (const e of [-1, 1]) { const m = K.at(e * 1.4, 0.13), kc = (y, s) => [[0.12, y], [0.13, y + s * 0.07], [0.075, y + s * 0.18], [0.065, y + s * 0.22], [0.12, y + s * 0.33], [0.125, y + s * 0.37], [0.09, y + s * 0.42]]; S.torna("isDuz", m, kc(Z + KO + 0.3, 1), 14, BEY); S.torna("isDuz", m, kc(Z + 3.3, -1).reverse(), 14, BEY); S.torna("isVerde", m, [[0.085, Z + KO + 0.7], [0.085, Z + 2.9]], 16, B, 1, 0.7); K.kutu("isDuz", e * 1.4, KO, 0.13, 0.32, 0.3, 0.26, BEY); }
    // Besmele levhası orta gözün üstünde
    cerceve(F, -0.86, 0.86, 5.0, 5.6, [[0, 0.05, 0.06]], "isKirBr", B); F.dik("isLevha", -0.82, 0.82, 5.04, 5.56, 0.03, [0, 0, 1, 1 / 3]);
    // Açık kanatlar ve kapı geçidi
    for (const e of [-1, 1]) S.b("isKanat").dort([...P(a0 - 0.1, e * 0.63), G + 0.01], [...P(a0 - 0.74, e * 0.6), G + 0.01], [...P(a0 - 0.74, e * 0.6), G + 1.95], [...P(a0 - 0.1, e * 0.63), G + 1.95], [0, 0, 0.5, 0, 0.5, 1, 0, 1]);
  }
  return o;
}
const DISK = new Map();
function diskG(r, n = 20) { const k = r + "-" + n; if (!DISK.has(k)) DISK.set(k, new THREE.CircleGeometry(r, n)); return DISK.get(k).clone(); }
