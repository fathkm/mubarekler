// ŞEHZADE MEHMED TÜRBESİ (Şehzade Camii haziresi, Fatih/İstanbul; Mimar Sinan, 1543-1544)
// Dayanak: türbedeki müze levhasının planı, Commons'taki serbest fotoğraflar (R. Prazeres, Dosseman; CC BY-SA) ve haritadaki hazire sınırı. Yükseklikler fotoğraf oranından kestirildi.
// Yerel eksen: P(a,b) a kapının baktığı yön (kuzeydoğu, caminin kıble duvarına koşut), b camiye doğru (kuzeybatı).
import { komsu } from "./bulut-c-cevre.js";
import { renk, B, ccw, ofset, cokgenP, temel, cepheYap, feneri } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { yuz, sekilN, dortN, kemerN } from "./bursa-ortak.js";
import { smMalzeme } from "./sehzade-mehmed-doku.js";
import { smIc, smCanli } from "./sehzade-mehmed-ic.js";
import { smCevre, CAMI_DOLU, KOMSU } from "./sehzade-mehmed-cevre.js";

export const N = 8, AP = 6.7, R = AP / Math.cos(Math.PI / 8), IA = 4.85, H = 10.1, W0 = 0.7714;
const BA = 2.55, BW = 5.7, BH = 5.15, ZR = -0.72; // revak: derinlik, en, yükseklik; avlu kotu
export const kemer = (w, y, h, n = 16) => { const r = w / 2, s = Math.min(h, r * 1.3); return [[-r, y], [r, y], ...kemerN(r, s, y + h - s, n).reverse()]; }; // sivri kemerli açıklık

export function sehzadeMehmed(S) {
  // Haritadaki nokta hazirenin kenarına düşüyor; türbe, hazire sınırına ve caminin eksenine göre 6,7 m doğuya alındı
  const u = [Math.cos(W0), Math.sin(W0)], v = [-u[1], u[0]], C = [6.7, 0.3], P = (a, b) => [C[0] + u[0] * a + v[0] * b, C[1] + u[1] * a + v[1] * b], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * u[0] + Y * u[1], X * v[0] + Y * v[1]]; };
  const D = cokgenP(C, R, N, W0 + Math.PI / N), G = S.ham(...C) + 1.15, a1 = AP + BA, cok = (a, b) => { let q = -9; for (let k = 0; k < N; k++) q = Math.max(q, a * Math.cos((k * Math.PI) / 4) + b * Math.sin((k * Math.PI) / 4)); return q; };
  const REV = ccw([P(AP - 1.6, -BW / 2), P(a1, -BW / 2), P(a1, BW / 2), P(AP - 1.6, BW / 2)]);
  const serbest = (x, y) => {
    const [a, b] = ab(x, y), q = cok(a, b); if (q > AP - 0.05 && a > 3 && a < a1 + 0.35 && Math.abs(b) < BW / 2 + 0.2) return a > a1 - 0.5 ? Math.abs(b) < 0.65 : Math.abs(b) < BW / 2 - 0.5 && q > AP + 0.3 ? true : Math.abs(b) < 0.55;
    if (q > AP + 0.65) return undefined; if (a > IA - 0.4 && Math.abs(b) < 0.5) return true; if (q > IA - 0.35) return false; return !(a > -1.85 && a < 2.2 && b > -4.2 && b < 3.7);
  };
  const o = {
    merkez: C, yari: 8.2, on: u, serbest, icKat: G + 0.3, tepe: 17.4, duz: [30, 48], icMerkez: C, dolu: [D, REV, ...CAMI_DOLU(P), ...KOMSU(P)], eskiMezar: true, P, ab, T: P, G, ZR, cok,
    yer: (x, y, b) => { const [a, c] = ab(x, y), d = Math.max(Math.hypot(x - C[0], y - C[1]) * 0.8, Math.abs(c + 4) * 0.7, Math.abs(a)), t = Math.min(1, Math.max(0, (d - 15) / 16)); return b + (G + ZR - b) * (1 - t * t * (3 - 2 * t)); },
    sil: (b) => /Damat İbrahim Paşa Camii|Şehzadebaşı Camii|Şehzade Mehmed? Camii/.test(b.ad || "") || Math.hypot(b.m[0] - C[0], b.m[1] - C[1]) < 24 || Math.hypot(b.m[0] - 49, b.m[1] + 28.4) < 14 || (([a, c]) => a > -52 && a < -26 && c > -56 && c < -14)(ab(...b.m)),
    alan: [["mezarlik", ccw([[-29.5, 38], [-20, 38], [1.4, 9], [23, 7.8], [24.3, -16], [-12.8, -24], [-18, -8.8], [-23, 8.7]].map((q) => P(...q)))], ["kaldirimZ", ccw([[-35, 42], [-29.6, 41], [-21.8, 8.7], [-16.8, -8.2], [-12, -22.4], [23, -15], [22.2, -5], [27, -5], [28, -19.6], [-15.5, -28.2], [-22, -10], [-27, 8]].map((q) => P(...q)))], ["tasZ", ccw([P(-9.4, -9.6), P(9, -10.5), P(9.4, -3.4), P(23.6, -3), P(23.4, 3.2), P(9.4, 3.6), P(4.4, 8.6), P(-4.6, 9.2), P(-9.6, 4.5)])], ["tasZ", ccw([P(-9.4, 4.4), P(-16, 14), P(-13.8, 15.4), P(-6.6, 7)])], ["cim", ccw([P(-17, 39), P(3, 11), P(24, 10), P(24, 39)])]],
    agac: [["servi", ...P(12.5, -8.5), 1.15], ["servi", ...P(-8, 13.6), 1.1], ["cinar", ...P(-2, -21), 1.05], ["cinar", ...P(-11, -14.5), 0.9], ["servi", ...P(19, -13), 1.3], ["cam", ...P(20.5, 17), 1], ["servi", ...P(-24, 17), 1.2], ["cinar", ...P(8, 27), 1], ["cinar", ...P(-6, 28), 0.85], ["cinar", ...P(10.6, 7.3), 0.34], ["cinar", ...P(16.4, 6.4), 0.3], ["cam", ...P(13.6, 7.0), 0.36]],
    vakit: "ogle", yayDar: [-20, 3], bakis: { u: P(1, 0.18).map((q, i) => q - P(0, 0)[i]), e: 0.12, d: 23.8 }, yuru: [...P(15.4, 0.6), ...P(11.4, 0)], engeller: [], icMalzeme: smMalzeme, icCanli: (K, sahne) => smCanli(o, S, K, sahne)
  };
  const W = (a, b, h) => [...P(a, b), G + h];
  o.ziyaret = () => [
    { yol: [W(20.5, 1.6, 1.9), W(18.2, 1.2, 1.2)], bak: W(4, 0, 5.4), ad: "Avludan", yazi: "Kanûnî Sultan Süleyman, 1543’te yirmi iki yaşında vefat eden oğlu için yaptırdı. Mimar Sinan’ın külliyede bitirdiği ilk yapıdır." },
    { yol: [W(13.5, 5.6, 1.4), W(9.6, 11.2, 1.7)], bak: W(3.4, 5.2, 5.6), ad: "Renkli taş cephe", yazi: "Her cephede altlı üstlü dörder pencere vardır. Kırmızı taş kakmalar ve dilimli kubbe, onu öteki türbelerden ayırır." },
    { yol: [W(12.2, 0.3, 1.2), W(9.0, -0.55, 1.62)], bak: W(6.6, 0.75, 2.4), ad: "Çinili giriş", yazi: "Kapının iki yanında renkli sır çini panolar bulunur. Üstlerinde “Lâ ilâhe illallah el-Melikü’l-Hakku’l-Mübîn” yazar." },
    { yol: [W(7.2, 0, 1.75), W(4.3, 0.2, 1.95)], bak: W(-0.5, 0.75, 1.5), ad: "Huzura giriş", yazi: "Ortada Şehzade Mehmed yatar. Sağında kardeşi Şehzade Cihangir, solunda kızı Hümâşah Sultan vardır; dördüncü kabrin sahibi bilinmiyor." },
    { yol: [W(3, 3.2, 1.95), W(1.4, 4.2, 1.9)], bak: W(-0.6, 0.7, 2.2), ad: "Taht biçimli ahşap", yazi: "Şehzadenin sandukası üstünde, sedef kakmalı dört ayak üzerinde kafesli bir ahşap taht durur." },
    { yol: [W(-1.6, 4.1, 1.95), W(-2.9, 1.8, 1.9)], bak: W(-3.2, -3.6, 4.1), ad: "Çini duvarlar", yazi: "Duvarları baştan başa sarı, yeşil ve lacivert renkli sır çiniler kaplar. Pencere alınlıklarında Âyetü’l-Kürsî, kuşakta esmâ-i hüsnâ yazılıdır." },
    { yol: [W(-3, 0.4, 1.9), W(-3.2, -0.6, 1.7)], bak: W(1.2, 0.3, 11.6), ad: "Vitraylar ve kubbe", yazi: "Üst sıradaki pencereler renkli camlıdır. Taş mukarnas kuşağın üstünde kalemişi bezeli kubbe yükselir." }
  ];
  o.insan = () => [[...P(3.3, -1.6), G + 0.3, P(0, -0.4), "dua", "amca", 1], [...P(13.2, 2.1), G + ZR, P(8, 0), "dua", "hanim"], [...P(17, -1.6), G + ZR, P(4, 0), "bagli", "genc"]];
  const T2 = renk("#ebe6dc"), KU = renk("#8f969c"), KZ = ["#8f5f50", "#7f5145", "#9d6a56", "#744a40", "#a5715b"].map(renk), r = rasgele(1543), kz = () => KZ[(r() * 5) | 0];
  const incelt = () => { if (!S.cep) return; const t = Object.getPrototypeOf(S).torna; S.torna = (ad, m, k, n, ...q) => t.call(S, ad, m, k, n > 40 ? Math.round(n * 0.65) : n > 9 ? Math.max(8, Math.round(n * 0.6)) : n, ...q); }; // telefonda yuvarlak parçalar daha az dilimle kurulur
  o.yap = () => { incelt(); if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => { const [a, b] = ab(x, y); return cok(a, b) > AP + 3.5 && !(a > 4 && a < 24 && Math.abs(b) < 5); }); dis(); ust(); revak(); smCevre(S, o); smIc(S, o); const X = { P, ab, g: S.ham(...C) }; komsu(S, X, [-46, -30, -52, -20], 0, 17.5, { yuz: "kamu", renk: [0.86, 0.87, 0.88], katYuk: 3.4 }); for (const q of [[13.5, -4.6], [21, 4.6]]) feneri(S, P(...q)); delete S.torna; };

  // Dört yanı silmeli çerçeve: [dıştan pay, genişlik, çıkıntı]
  function cerceve(F, x0, x1, y0, y1, L, ad = "smTas", c = T2) { for (const [p, e, z] of L) { const a = x0 + p, b = x1 - p, h0 = y0 + p, h1 = y1 - p; for (const X of [a + e / 2, b - e / 2]) F.kutu(ad, X, h0, z / 2, e, h1 - h0, z, c); for (const Y of [h0, h1 - e]) F.kutu(ad, (a + b) / 2, Y, z / 2, b - a - 2 * e, e, z, c); } }
  // Kırmızı kakma: uzun parça ve altı dilimli gül sırayla
  function kakma(F, a, b) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 0.45)), p = L / n, d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], q = (s, t) => [a[0] + d[0] * s - d[1] * t, a[1] + d[1] * s + d[0] * t];
    for (let i = 0; i < n; i++) { const s = (i + 0.36) * p, h = p * 0.31, w = 0.062, k = 0.022, par = [[-h + k, -w], [h - k, -w], [h - k, -w * 0.5], [h, 0], [h - k, w * 0.5], [h - k, w], [-h + k, w], [-h + k, w * 0.5], [-h, 0], [-h + k, -w * 0.5]].map(([x, y]) => q(s + x, y)); F.yuzey("smKir", sekilN(par), 0.012, 1, kz()); const c = (i + 0.86) * p, gl = Array.from({ length: 12 }, (_, m) => { const t = (m / 12) * 6.2832, z = m % 2 ? 0.045 : 0.062; return q(c + z * Math.cos(t), z * Math.sin(t)); }); F.yuzey("smKir", sekilN(gl), 0.012, 1, kz()); }
  }
  // Palmetli taç: tekrar eden taş oya
  function tac(F, x, y, w, h, z, kal) { const L = [[0, 0], [0, 0.42], [0.06, 0.52], [0.13, 0.5], [0.16, 0.41], [0.12, 0.33], [0.18, 0.27], [0.25, 0.33], [0.27, 0.45], [0.23, 0.55], [0.26, 0.67], [0.33, 0.7], [0.39, 0.62], [0.41, 0.72], [0.38, 0.8], [0.42, 0.9], [0.5, 1]], K = [...L, ...L.slice(0, -1).reverse().map(([a, b]) => [1 - a, b])].reverse().map(([a, b]) => [x + (a - 0.5) * w, y + b * h]), d = (cx, cy, rr) => Array.from({ length: 6 }, (_, i) => [x + (cx - 0.5) * w + rr * w * Math.cos(i * 1.047), y + cy * h + rr * w * Math.sin(i * 1.047)]); F.sek("smTas", sekilN(K, [d(0.38, 0.34, 0.065), d(0.62, 0.34, 0.065), d(0.5, 0.58, 0.05)]), z, kal, T2); }

  function dis() {
    for (const [d, y] of [[1.0, -0.42], [0.62, -0.18]]) { temel(S, "smTas", ofset(D, d), G + y, T2); S.b("smTas").duz(ofset(D, d), null, G + y + 0.02, T2); S.silme("smTas", ofset(D, d), G + y - 0.06, 0.08, 0.05, T2); }
    S.silme("smTas", D, G - 0.18, 0.2, 0.2, T2); S.silme("smTas", D, G + 0.02, 0.1, 0.12, T2);
    D.forEach((a, i) => {
      const b = D[(i + 1) % N], kapi = i === N - 1, F = yuz(S, a, b, G), l = F.l, hw = l / 2, X = [-1, 1];
      cepheYap(S, kapi ? "smTas" : "smTas", a, b, G, H + 1.1, [...(kapi ? [{ x: hw, w: 1.5, y: 0.02, h: 2.75, t: "yuvarlak", c: null, iz: "yok" }] : X.map((e) => ({ x: hw + e, w: 1.02, y: 0.95, h: 2.2, t: "duz", c: "#dccdb0", cm: "smMermer", cg: 0.17, cik: 0.05, iz: "yok" }))), ...X.map((e) => ({ x: hw + e, w: 1.02, y: 6.95, h: 2, t: "sivri", c: null, iz: "yok" }))], { r: B, kalin: 0.55, cam: false });
      // Köşe sütuncesi ve başlığı
      S.torna("smTas", a, [[0.36, G + 0.1], [0.36, G + 0.24], [0.27, G + 0.36], [0.255, G + H - 0.02]], 18, T2, 0.5); S.torna("smKir", a, [[0.27, G + H - 0.02], [0.27, G + H + 0.14]], 18, KZ[1]); S.torna("smTas", a, [[0.27, G + H + 0.14], [0.3, G + H + 0.3], [0.42, G + H + 0.62], [0.4, G + H + 0.7], [0.5, G + H + 0.86], [0.56, G + H + 1.08], [0.2, G + H + 1.1]], 18, T2);
      // Dıştaki büyük silme çerçevesi
      cerceve(F, -2.52, 2.52, 0.14, 9.98, [[0, 0.13, 0.15], [0.13, 0.09, 0.1], [0.22, 0.07, 0.05]]);
      for (let k = 0; k < 9; k++) F.kutu("smKir", -hw + 0.24 + ((k + 0.5) * (l - 0.48)) / 9, H - 0.02, 0.05, (l - 0.48) / 9 - 0.015, 0.15, 0.14, kz());
      const C3 = [[0, 0.07, 0.12], [0.07, 0.06, 0.08], [0.13, 0.05, 0.04]];
      for (const e of X) { // üst pencereler
        cerceve(F, e - 0.92, e + 0.92, 6.42, 9.5, C3); F.kutu("smTas", e, 6.4, 0.09, 1.96, 0.09, 0.18, T2);
        const sh = sekilN(dortN(e - 0.74, e + 0.74, 6.58, 9.33), [kemerDelik(e, 1.02, 6.95, 2)]); F.pano("smUst", sh, 0.02); F.pano("smCamD", sekilN(kemerDelik(e, 1.02, 6.95, 2).reverse()), -0.3); F.pano("smPetek", sekilN(kemerDelik(e, 1.02, 6.95, 2).reverse()), -0.16);
        { const L = kemerN(0.72, 0.98, 8.3, 14, e); for (let k = 1; k < L.length; k++) cubuk(S, "smTas", F.V(...L[k - 1], 0.02), F.V(...L[k], 0.02), 0.04, T2, 6); }
        if (kapi) continue; // alt pencere, benekli alınlık
        cerceve(F, e - 0.92, e + 0.92, 0.42, 5.06, C3); F.pano("smAlt", sekilN(dortN(e - 0.74, e + 0.74, 3.44, 4.88)), 0.02); { const L = [[e + 0.7, 3.46], ...kemerN(0.7, 0.98, 3.8, 18, e).reverse(), [e - 0.7, 3.46]]; for (const [q, z] of [[0.055, 0.03], [0.035, 0.05]]) for (let k = 1; k < L.length; k++) { const m = (p) => [e + (p[0] - e) * (q < 0.05 ? 0.88 : 1), 3.46 + (p[1] - 3.46) * (q < 0.05 ? 0.9 : 1)]; cubuk(S, "smTas", F.V(...m(L[k - 1]), z), F.V(...m(L[k]), z), q, T2, 6); } }
        F.dik("smGolge", e - 0.52, e + 0.52, 0.95, 3.15, -0.45); for (let k = 0; k <= 5; k++) cubuk(S, "demir", F.V(e - 0.45 + k * 0.18, 0.95, -0.14), F.V(e - 0.45 + k * 0.18, 3.15, -0.14), 0.017, renk("#20262a"), 6); for (let k = 1; k < 12; k++) cubuk(S, "demir", F.V(e - 0.51, 0.95 + k * 0.184, -0.14), F.V(e + 0.51, 0.95 + k * 0.184, -0.14), 0.017, renk("#20262a"), 6); F.kutu("smMermer", e, 0.68, 0.06, 1.5, 0.12, 0.2, T2);
      }
      if (i === 6) for (const s of [-1, 1]) { F.kutu("smYesil", 1 + s * 0.26, 0.97, -0.06, 0.5, 2.16, 0.05); for (const y of [1.1, 1.75, 2.4]) F.kutu("smYesil", 1 + s * 0.26, y, -0.03, 0.36, 0.5, 0.03); } // kapıya yakın pencerenin kapalı kepengi
      // Yazı panosu ve kırmızı kakma sıraları
      if (!kapi) { cerceve(F, -1.88, 1.88, 5.35, 6.13, [[0, 0.07, 0.11], [0.07, 0.05, 0.06]]); const s = i === 1 ? 1 : i === 0 ? 2 : 0; F.dik("smKit", -1.76, 1.76, 5.47, 6.01, 0.015, [0, 1 - (s + 1) / 3, 1, 1 - s / 3]); for (const y of [0.31, 5.2]) kakma(F, [-1.95, y], [1.95, y]); kakma(F, [0, 0.45], [0, 5.1]); }
      for (const y of [6.27, 9.62]) kakma(F, [-1.95, y], [1.95, y]); for (const e of X) kakma(F, [e * 2.08, kapi ? 6 : 0.32], [e * 2.08, 9.7]); kakma(F, [0, 6.4], [0, 9.55]);
      // Saçak: yaprak kuşağı, silmeler, palmetli taç
      const e0 = 0.05, e1 = 0.36, h0 = H + 0.14, h1 = H + 0.86, y0 = ofset(D, e0), y1 = ofset(D, e1), j = (i + 1) % N; S.b("smSacak").dort([...y0[i], G + h0], [...y0[j], G + h0], [...y1[j], G + h1], [...y1[i], G + h1], [0, 0, 2.5, 0, 2.5, 1, 0, 1], B);
      // yaprak kuşağı kabartması: her yüzde dik duran dolgun yapraklar, araları koyu
      { const M3 = (t, s, d) => { const f = (A, B) => A[0] + (B[0] - A[0]) * t, k = (A, B) => A[1] + (B[1] - A[1]) * t, x = f(y0[i], y0[j]) * (1 - s) + f(y1[i], y1[j]) * s, y = k(y0[i], y0[j]) * (1 - s) + k(y1[i], y1[j]) * s, nx = (a[0] + b[0]) / 2 - C[0], ny = (a[1] + b[1]) / 2 - C[1], q = Math.hypot(nx, ny); return [x + (nx / q) * d, y + (ny / q) * d, G + h0 + (h1 - h0) * s]; }, m = S.cep ? 10 : 18, gz = renk("#a39a8a"); for (let k = 0; k < m; k++) { const c0 = (k + 0.5) / m, e2 = 0.5 / m, Q = [[0, 0.1, 0.02], [0.7, 0.3, 0.05], [1, 0.55, 0.09], [0.62, 0.8, 0.13], [0, 0.95, 0.16]]; S.b("smTas").dort(M3(k / m, 0.03, 0.012), M3((k + 1) / m, 0.03, 0.012), M3((k + 1) / m, 0.97, 0.012), M3(k / m, 0.97, 0.012), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], gz); for (let z = 1; z < Q.length; z++) for (const s of [-1, 1]) { const [p0, s0, d0] = Q[z - 1], [p1, s1, d1] = Q[z], L4 = [M3(c0, s0, d0 + 0.05), M3(c0 + s * e2 * p0, s0, d0), M3(c0 + s * e2 * p1, s1, d1), M3(c0, s1, d1 + 0.05)]; S.b("smTas").dort(...(s > 0 ? L4 : [L4[1], L4[0], L4[3], L4[2]]), [0, 0, 0.05, 0, 0.05, 0.05, 0, 0.05], s > 0 ? T2 : T2.map((v) => v * 0.78)); } } }
      const Ft = yuz(S, ofset(D, 0.47)[i], ofset(D, 0.47)[j], G), n = 7, w = (Ft.l - 0.5) / n; for (let k = 0; k < n; k++) tac(Ft, -Ft.l / 2 + 0.25 + (k + 0.5) * w, H + 1.3, w, 0.78, -0.12, 0.17); Ft.kutu("smTas", 0, H + 1.06, -0.03, Ft.l - 0.2, 0.3, 0.2, T2); 
      { const d = [a[0] - C[0], a[1] - C[1]], q = Math.hypot(...d), t = [-d[1] / q, d[0] / q], m = [a[0] + (d[0] / q) * 0.5, a[1] + (d[1] / q) * 0.5], K = yuz(S, [m[0] - t[0], m[1] - t[1]], [m[0] + t[0], m[1] + t[1]], G); tac(K, 0, H + 1.06, 0.84, 0.98, -0.1, 0.18); }
    });
    for (const [y, h, d] of [[H + 0.86, 0.1, 0.42], [H + 0.96, 0.12, 0.52]]) S.silme("smTas", D, G + y, h, d, T2);
  }
  const kemerDelik = (e, w, y, h) => { const k = w * 0.62, L = [[e + w / 2, y], [e - w / 2, y], [e - w / 2, y + h - k]], n = 8, f = (t) => { const p = [w / 2, y + h - k], q = [w / 2 - w * 0.04, y + h - w * 0.2], s = [0, y + h]; return [(1 - t) ** 2 * p[0] + 2 * t * (1 - t) * q[0] + t * t * s[0], (1 - t) ** 2 * p[1] + 2 * t * (1 - t) * q[1] + t * t * s[1]]; }; for (let i = 1; i <= n; i++) { const p = f(i / n); L.push([e - p[0], p[1]]); } for (let i = n - 1; i >= 0; i--) { const p = f(i / n); L.push([e + p[0], p[1]]); } return L; };

  function ust() { // dilimli kasnak ve kubbe
    const y0 = G + H + 1.1, dk = ofset(D, 0.5), RK = 6.3, HK = 1.42; S.b("kursun").duz(dk, [cokgenP(C, RK - 0.5, 48, 0)], y0, KU); 
    const halka = (ad, n, alt, L, c) => { for (let k = 1; k < L.length; k++) for (let i = 0; i < n * alt; i++) { const f = (z, [q, h, b]) => { const t = (z / (n * alt)) * 6.28319, s = q + b * Math.sqrt(Math.abs(Math.sin((z / alt) * Math.PI))); return [C[0] + s * Math.cos(t), C[1] + s * Math.sin(t), h]; }, g = 0.62 + 0.38 * Math.sin(((i + 0.5) / alt) * Math.PI % Math.PI) ** 0.6; S.b(ad).dort(f(i, L[k - 1]), f(i + 1, L[k - 1]), f(i + 1, L[k]), f(i, L[k]), [i / 26, (k * 0.35) % 1, (i + 1) / 26, (k * 0.35) % 1, (i + 1) / 26, (k * 0.35) % 1 + 0.35, i / 26, (k * 0.35) % 1 + 0.35], c.map((q) => q * g)); } };
    halka("smTas", 52, 6, [[RK - 0.36, y0 - 0.05, 0.21], [RK - 0.36, y0 + HK * 0.6, 0.21], [RK - 0.3, y0 + HK * 0.66, 0.24], [RK - 0.3, y0 + HK * 0.74, 0.24], [RK - 0.36, y0 + HK * 0.8, 0.2], [RK - 0.16, y0 + HK * 0.9, 0.16], [RK - 0.02, y0 + HK, 0.09], [RK - 0.35, y0 + HK + 0.02, 0]], T2);
    for (let i = 0; i < 52; i++) { const t = ((i + 0.5) / 52) * 6.28319, q = RK + 0.05, w = 0.32, c = [C[0] + q * Math.cos(t), C[1] + q * Math.sin(t)], d = [-Math.sin(t) * w, Math.cos(t) * w], K = yuz(S, [c[0] - d[0], c[1] - d[1]], [c[0] + d[0], c[1] + d[1]], y0); tac(K, 0, HK - 0.04, 0.74, 0.44, -0.12, 0.12); }
    const n = 36, alt = 8, K = 16, r0 = 5.92, KH = 3.95, yb = y0 + HK, nk = (i, k, ek = 0) => { const t = (i / (n * alt)) * 6.283185, e = (k / K) * 1.5707, f = Math.sqrt(Math.abs(Math.sin((i / alt) * Math.PI))), q = r0 * Math.cos(e) * (1 + 0.085 * f) + ek * Math.cos(e), z = KH * Math.sin(e) + 0.34 * f * Math.sin(e) * Math.cos(e) ** 0.6 + ek * Math.sin(e); return [C[0] + Math.cos(t) * q, C[1] + Math.sin(t) * q, yb + z]; };
    for (let k = 0; k < K; k++) for (let i = 0; i < n * alt; i++) { const g = 0.4 + 0.66 * Math.abs(Math.sin(((i + 0.5) / alt) * Math.PI)) ** 0.7; S.b("kursun").dort(nk(i, k), nk(i + 1, k), nk(i + 1, k + 1), nk(i, k + 1), [i / 12, k / 3, (i + 1) / 12, k / 3, (i + 1) / 12, (k + 1) / 3, i / 12, (k + 1) / 3], [g, g * 1.01, g * 1.03]); }
    for (let i = 0; i < n; i++) for (let k = 0; k < K - 1; k++) cubuk(S, "kursun", nk((i + 0.5) * alt, k, 0.01), nk((i + 0.5) * alt, k + 1, 0.01), 0.022, KU, 4);
    S.torna("smTas", C, [[0.42, yb + KH - 0.05], [0.36, yb + KH + 0.08], [0.12, yb + KH + 0.16], [0.18, yb + KH + 0.34], [0.07, yb + KH + 0.5], [0.12, yb + KH + 0.64], [0.02, yb + KH + 1.05]], 16, T2);
  }

  function revak() {
    S.b("smDoseme").dort([...P(AP + 0.05, -BW / 2 + 0.5), G + 0.03], [...P(a1 - 0.35, -BW / 2 + 0.5), G + 0.03], [...P(a1 - 0.35, BW / 2 - 0.5), G + 0.03], [...P(AP + 0.05, BW / 2 - 0.5), G + 0.03], [0, 0, 0, 1, 1, 1, 1, 0], B); S.b("smMermer").duz(REV, null, G + 0.02, B); temel(S, "smMermer", REV, G, B); S.silme("smMermer", REV, G + ZR - 0.02, 0.2, 0.32, B);
    for (const [d, w, t] of [[0.95, 3.9, -0.5], [0.62, 3.1, -0.27], [0.3, 2.3, -0.06]]) S.kutu("smMermer", P(a1 + d - 0.2, 0), v, G + t - 0.5, w, 0.72, 0.5, T2);
    const seg = [[P(AP - 1.5, -BW / 2), P(a1, -BW / 2), 0], [P(a1, -BW / 2), P(a1, BW / 2), 1], [P(a1, BW / 2), P(AP - 1.5, BW / 2), 0]], tz = [renk("#d8cdb4"), renk("#b98d72"), renk("#cbbfa6"), renk("#a3a592")], KRM = [1, 0.86, 0.52];
    seg.forEach(([a, b, on], si) => {
      const F = yuz(S, a, b, G), l = F.l, ark = on ? [-1.84, 0, 1.84] : [si ? -0.68 : 0.68], w = on ? 1.42 : 1.75, top = 4.45; cepheYap(S, "smMermer", a, b, G, BH, ark.map((x) => ({ x: l / 2 + x, w, y: 0.02, h: top, t: "sivri", c: null, iz: "yok" })), { r: KRM, kalin: 0.42, cam: false });
      for (const X of ark) { const orta = on && !X, sh = sekilN(kemerDelik(X, w - 0.02, 0.02, top).reverse());
        { const s = 15, c = [X, 0.02 + top - w * 0.62], p = (t, q) => { const f = Math.PI * t, z = Math.abs(Math.cos(f)); return [c[0] - Math.cos(f) * (w / 2 + q), c[1] + w * (0.62 + q * 0.75) * (0.66 * Math.sqrt(Math.max(0, 1 - z ** 2.6)) + 0.34 * (1 - z))]; }; for (let k = 0; k < s; k++) { const t0 = k / s, t1 = (k + 0.98) / s; F.sek("smKir", sekilN([p(t0, 0), p(t0, 0.24), p((t0 + t1) / 2, 0.25), p(t1, 0.24), p(t1, 0), p((t0 + t1) / 2, 0)].reverse()), 0, 0.03, tz[orta ? (k % 2 ? 3 : 0) : k % 5 === 2 ? 1 : k % 2 ? 2 : 0]); } }
        const cs = orta ? sekilN(kemerDelik(X, w - 0.02, 0.02, top).reverse().map(([p, q]) => [p, Math.max(q, 2.55)])) : sh; /* orta gözde kapı açık: camlı doğrama kapının üstünden başlar */ F.pano("smDograma", cs, -0.24); F.pano("smCam", cs, -0.28); for (const e of [-1, 1]) F.kutu("smAhsap", X + e * (w / 2 - 0.05), 0.02, -0.24, 0.1, top - w * 0.6, 0.12); F.kutu("smAhsap", X, top - w * 0.62, -0.24, w, 0.13, 0.13);
        if (orta) { for (const e of [-1, 1]) S.kutu("smAhsap", F.at(e * (w / 2 - 0.05), -0.72), F.n, G + 0.04, 0.72, 0.05, 2.5); } else { F.kutu("smMermer", X, 0, -0.2, w, 0.62, 0.36); F.kutu("smAhsap", X, 0.62, -0.24, w, 0.48, 0.08); } }
      F.kutu("smMermer", 0, BH - 0.12, 0.05, l + 0.14, 0.12, 0.16, T2);
    });
    for (const [b, ad] of [[-BW / 2 + 0.16, "smVerde"], [-0.92, "smMermer"], [0.92, "smMermer"], [BW / 2 - 0.16, "smVerde"]]) { const c = P(a1 - 0.06, b), q = ad === "smVerde" ? 0.22 : 0.165; S.torna("smMermer", c, [[q + 0.08, G + 0.62], [q + 0.08, G + 0.7], [q + 0.02, G + 0.78]], 20, T2); S.torna(ad, c, [[q, G + 0.78], [q - 0.02, G + 3.12]], 22, B, 1, 0.5); S.torna("smAltin", c, [[q + 0.012, G + 3.12], [q + 0.025, G + 3.16], [q + 0.012, G + 3.2]], 20); S.torna("smMermer", c, [[q, G + 3.2], [q + 0.03, G + 3.3], [q + 0.13, G + 3.52], [q + 0.14, G + 3.56]], 8, T2); S.kutu("smMermer", c, u, G + 3.56, 2 * q + 0.32, 2 * q + 0.32, 0.12, T2); }
    // Geniş ahşap saçak, kurşun örtü
    { const e = 2.25, y = G + BH, a0 = AP - 1.2, k = ccw([P(a0, -BW / 2 - e), P(a1 + e * 0.72, -BW / 2 - e), P(a1 + e * 0.72, BW / 2 + e), P(a0, BW / 2 + e)]), i4 = ccw([P(a0, -BW / 2), P(a1, -BW / 2), P(a1, BW / 2), P(a0, BW / 2)]), t4 = ccw([P(a0, -BW / 2 + 0.7), P(AP + 0.1, -BW / 2 + 0.7), P(AP + 0.1, BW / 2 - 0.7), P(a0, BW / 2 - 0.7)]); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, L = Math.hypot(k[i][0] - k[j][0], k[i][1] - k[j][1]); S.b("smSacakA").dort([...i4[j], y - 0.5], [...i4[i], y - 0.5], [...k[i], y + 0.12], [...k[j], y + 0.12], [(L - e) / 1.4, 0, e / 1.4, 0, 0, 1, L / 1.4, 1]); S.b("kursun").dort([...k[i], y + 0.34], [...k[j], y + 0.34], [...t4[j], y + 1.18], [...t4[i], y + 1.18], [0, 0, L / 1.6, 0, L / 1.6 - 1, 1, 1, 1], KU); S.b("kursun").dort([...k[i], y + 0.12], [...k[j], y + 0.12], [...k[j], y + 0.34], [...k[i], y + 0.34], [0, 0, 1, 0, 1, 0.1, 0, 0.1], renk("#6d747a")); for (let z = 1; z < L / 0.62; z++) { const f = (p, q) => [p[0] + ((q[0] - p[0]) * z * 0.62) / L, p[1] + ((q[1] - p[1]) * z * 0.62) / L]; cubuk(S, "kursun", [...f(k[i], k[j]), y + 0.35], [...f(t4[i], t4[j]), y + 1.19], 0.022, KU, 4); } } S.b("smSacakA").duz(ofset(i4, -0.4).slice().reverse(), null, y - 0.3, renk("#c9b49a"), 1.4); }
    // Kapı duvarı: mermer kaplama, kitâbe nişi, çini panolar
    const F = yuz(S, D[N - 1], D[0], G), z = 0.09; F.sek("smMermer", sekilN(dortN(-2.45, 2.45, 0, BH - 0.35), [kapiDelik(1.5, 0.02, 2.75), dortN(-0.98, 0.98, 3.1, 4.35).reverse()]), 0, z, B); F.dik("smVerde", -0.98, 0.98, 3.1, 4.35, 0.01, [0, 0, 4, 2.6]); F.dik("smKapiKit", -0.72, 0.72, 3.28, 4.02, 0.03); F.kutu("smMermer", 0, 4.35, 0.1, 2.2, 0.12, 0.2, T2); for (const e of [-1, 1]) F.kutu("smMermer", e * 1.04, 0, 0.12, 0.11, 4.47, 0.24, T2);
    for (let k = 0; k < 11; k++) { const t0 = (k / 11) * Math.PI, t1 = ((k + 0.97) / 11) * Math.PI, q = (t, w) => [Math.cos(t) * w, 2.02 + Math.sin(t) * w]; F.sek("smKir", sekilN([q(t0, 0.75), q(t0, 0.96), q(t1, 0.96), q(t1, 0.75)]), z, 0.012, k % 2 ? renk("#5f7568") : renk("#dcdbd4")); }
    for (const e of [-1, 1]) { const X = e * 1.73, L = [[X + 0.56, 0.62], ...kemerN(0.56, 0.72, 3.72, 18, X).reverse(), [X - 0.56, 0.62]]; F.pano("smMermer", sekilN([[X - 0.56, 0.62], ...L.slice(0, -1)]), z + 0.004, renk("#efeee8")); F.dik("smPano", X - 0.45, X + 0.45, 0.72, 3.6, z + 0.012); F.dik("smPanoTac", X - 0.45, X + 0.45, 3.6, 4.32, z + 0.012); for (let k = 1; k < L.length; k++) cubuk(S, "smMermer", F.V(...L[k - 1], z + 0.02), F.V(...L[k], z + 0.02), 0.045, T2, 6); S.kutu("smMermer", P(AP + 1.05, e * (BW / 2 - 0.66)), u, G, 1.7, 0.5, 0.5, B); S.kutu("smYesil", P(AP - 0.5, e * 0.8), u, G + 0.32, 0.74, 0.06, 1.95, B); }
    S.kutu("smMermer", P(AP - 0.75, 0), v, G - 0.1, 1.5, 1.7, 0.4, B);
  }
  const kapiDelik = (w, y, h) => { const q = w / 2; return [[q, y], [-q, y], ...Array.from({ length: 13 }, (_, i) => { const t = Math.PI - (i / 12) * Math.PI; return [q * Math.cos(t), y + h - q + q * Math.sin(t)]; })]; };
  return o;
}
