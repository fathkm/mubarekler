// SADREDDİN KONEVÎ TÜRBESİ (Meram, Konya): caminin doğu duvarına bitişik, üç gözlü mermer revakla çevrili açık türbe; üstünde ahşap kafes külâh.
// Dayanak: Commons fotoğrafları (Cumadi 2026, CC BY 4.0; Hüseyin Öcal 2008, CC BY 3.0), caminin harita sınırı, Yıldırım-Üzüm 2010 (İSTEM 15), Vikipedi.
// Ölçüler: ön yüz fotoğrafının bakış açısı çözüldü (göz 1,6 m, korkuluk altı 0,85 m, mermer üst 2,85 m, külâh dibi 3,4 m, külâh tepesi 7,9 m).
// Yerel eksen: a doğuya (cami duvarından dışa), b kuzeye; ikisi de caminin duvarlarına koşut.
import * as THREE from "three";
import { renk, B } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { yuz, sekilN, dortN } from "./bursa-ortak.js";
import { skMalzeme } from "./sadreddin-konevi-doku.js";
import { kavak, dogaMalzeme } from "./halime-hatun-doga.js";
import { skCami } from "./sadreddin-konevi-cami.js";
import { cevre30, YES } from "./cevre30.js";

const DR = Math.PI / 180, PI2 = Math.PI * 2, U = [0.928, 0.3726], V_ = [-0.3726, 0.928], C = [-0.97, -0.63], P = 1.6, R = 2.4, IC = 0.14; // P göz aralığı, R direk ekseni, IC iç döşeme
export const KUTU = { b0: -20.4, b1: -2.62, k0: -11.1, k1: 10.2 }; // cami: a ve b sınırları

export function sadreddinKonevi(S) {
  const g = S.ham(...C) + 0.05, T = (a, b) => [C[0] + U[0] * a + V_[0] * b, C[1] + U[1] * a + V_[1] * b], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * U[0] + Y * U[1], X * V_[0] + Y * V_[1]]; }, w = (a, b, h) => [...T(a, b), g + h], r = rasgele(1274);
  const dg = (a0, a1, b0, b1) => [[a0, b0], [a1, b0], [a1, b1], [a0, b1]].map((q) => T(...q)); let ustte = 0;
  const serbest = (x, y) => { const [a, b] = ab(x, y);
    if (Math.abs(a) < 2.1 && Math.abs(b) < 2.1) { ustte = IC; return !(Math.abs(a) < 1.72 && b > -1.2 && b < 1.0); } if (Math.abs(a) < 0.45 && b >= 2.1 && b < 2.95) { ustte = 0.1; return true; }
    ustte = 0.03; if (Math.abs(a) < 2.85 && Math.abs(b) < 2.8) return false; if (a > KUTU.b0 - 0.3 && a < KUTU.b1 + 0.3 && b > KUTU.k0 - 0.3 && b < KUTU.k1 + 0.3) return false; if (b > 4.2 && b < 9 && a > -3 && a < 3.6) return false; if (a > -2.4 && a < 9 && b > -10.6 && b < 8.5) return true; return undefined; };
  const o = {
    merkez: C, yari: 3.6, on: [-V_[0], -V_[1]], T, ab, w, g, r, tepe: 9.1, vakit: "sabah", serbest, get icKat() { return g + ustte; }, duz: [22, 40], sil: (b) => /Sadrettin Konevi Cam/i.test(b.ad || ""), dolu: [dg(KUTU.b0, KUTU.b1, KUTU.k0, KUTU.k1), dg(-2.6, 2.6, -2.6, 2.6), dg(-2.6, 3.2, 4.6, 8.6)],
    alan: [["cim", dg(-2.4, 17, -11, 13)], ["kaldirimZ", dg(-2.5, 3.6, -11, 4.6)], ["kaldirimZ", dg(-22, 17.4, -14.6, -11.2)]], bakis: { u: T(0.3, -1).map((q, i) => q - C[i]), e: 0.12, d: 11.4 }, yuru: [...T(0.4, -8.5), ...T(0, -2.6)], icMalzeme: () => ({ ...dogaMalzeme(), ...skMalzeme(), skYahuKapi: skMalzeme().skYahu, skAltinKapi: skMalzeme().skAltin }),
    agac: [["cam", 5.6, 1.6, 0.62], ["cam", 6.8, -4.6, 0.6], ["cinar", 5.2, 6.8, 0.55], ["cam", 9.5, 5.5, 0.8], ["cam", 12, 1.5, 0.75], ["servi", 7.4, 10.6, 0.8], ["cinar", 12.5, 10, 0.8]].map(([k, a, b, s]) => [k, ...T(a, b), s])
  };
  o.ziyaret = () => [
    { yol: [w(0, -20.5, 3.2), w(-6, -19.6, 3.0)], bak: w(-12.6, -10.6, 3.4), ad: "Sadreddin Konevî Camii", yazi: "Kapıdaki kitâbe; cami, türbe ve kütüphanenin 673 (1274) yılında, Sadreddin Konevî'nin ashabından gönlü Allah'a yönelmiş fakir dervişler için yapıldığını söyler." },
    { yol: [w(-13.2, -17.5, 1.8), w(-14.2, -15, 1.75)], bak: w(-14.6, -11, 2.9), ad: "Kitâbeli kapı", yazi: "Kapının üstünde iki kitâbe vardır: biri yapım, öbürü onarım kitâbesi. İkincisi, cami ve türbenin II. Abdülhamid devrinde, vali Ferid Paşa eliyle onarıldığını bildirir (1899). Yazıları fotoğrafta okunamadığı için levhalar burada boş bırakıldı." },
    { yol: [w(0.6, -9.6, 1.65), w(0.05, -6.4, 1.6)], bak: w(0, 0, 3.6), ad: "Üstü açık türbe", yazi: "Türbe caminin doğusundadır. Gövdesi açıktır, alt kısmı delik işi mermerdir. Köşeli kasnağa oturan ahşap kafes külâh, Selçuklu kümbetlerinin biçimini hatırlatır." },
    { yol: [w(2.6, -6, 1.7), w(1.0, -4.6, 1.45)], bak: w(0.3, -2.4, 1.2), ad: "Mermer şebekeler", yazi: "Korkulukların altındaki mermer levhalar oyularak dantel gibi işlenmiştir. Ortadaki levhada Şeyh'in babasının Mecdüddin İshak olduğu, vefat tarihinin de 22 Temmuz 1274'e denk geldiği yazar." },
    { yol: [w(4.4, -3.4, 1.8), w(4.6, 3.3, 1.75), w(0.9, 3.45, 1.7), w(0, 3.1, 1.7), w(1.0, 1.6, 2.0)], bak: w(-0.3, -0.2, 0.9), ad: "Kabir", yazi: "Ortadaki mermer kabrin üstü toprak bırakılmış, çiçek dikilmiştir. Çevresini kıvrım kıvrım işlenmiş demir bir korkuluk kuşatır." },
    { yol: [w(1.9, 0.9, 1.8), w(1.8, -0.1, 2.12)], bak: w(-1.4, 0.1, 1.0), ad: "Hocasının yolunda", yazi: "Malatya'da doğan Sadreddin Konevî, Muhyiddin İbnü'l-Arabî'nin yanında yetişti ve hayatının büyük kısmını Konya'da ders vererek geçirdi. Kitaplarını buradaki kütüphaneye vakfetti." },
    { yol: [w(1.7, -1.75, 1.6), w(1.2, -1.75, 1.45)], bak: w(-0.1, 0.2, 5.4), ad: "Göğe açık kabir", yazi: "Külâh yalnız ahşap kafestir; yağmur ve güneş kabre ulaşır. Türbenin, Şeyh'in vasiyeti üzerine açık yapıldığı söylenir." }
  ];
  o.insan = () => [[...T(1.75, 1.7), g + IC, T(0, 0), "dua", "amca"], [...T(2.5, -4.3), g, T(0.6, 0), "dua", "hanim"], [...T(-9, -13), g, T(-14.6, -11), "bagli", "genc"]];
  o.yap = () => { revak(); kulah(); mezar(); zemin(); cevre(); skCami(S, o); S.lambaNok.push(w(0, 2.2, 2.6), w(3.4, -5, 3)); };
  const F = (p, q) => yuz(S, T(...p), T(...q), g), AJ = (i, k = 1) => [i / 4 + 0.002, 0, (i + 1) / 4 - 0.002, k];
  o.F = F;

  /* ================= Mermer revak ================= */
  function direk(a, b) { const d = U; S.kutu("skMermer", T(a, b), d, g - 0.35, 0.3, 0.3, 0.5, renk("#e4e6e8")); S.kutu("skMermer", T(a, b), d, g + 0.15, 0.24, 0.24, 1.72, renk("#f2f4f6")); S.kutu("skMermer", T(a, b), d, g + 1.8, 0.27, 0.27, 0.03, renk("#c9cdd0")); S.kutu("skMermer", T(a, b), d, g + 1.84, 0.31, 0.31, 0.06); S.kutu("skMermer", T(a, b), d, g + 0.15, 0.28, 0.28, 0.06, renk("#d3d7da")); S.kutu("skMermer", T(a, b), d, g + 1.9, 0.25, 0.25, 0.5); S.kutu("skMermer", T(a, b), d, g + 1.36, 0.262, 0.262, 0.05, renk("#e2e4e6")); }
  function revak() {
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if (i % 3 === 0 || j % 3 === 0) direk(-R + i * P, -R + j * P);
    const K = [[-R, -R], [R, -R], [R, R], [-R, R]];
    for (let s = 0; s < 4; s++) {
      const f = F(K[s], K[(s + 1) % 4]), kuzey = s === 2, bati = s === 3;
      // Üstteki silmeli mermer kiriş
      for (const [y, h, z] of [[2.39, 0.15, 0.27], [2.54, 0.04, 0.35], [2.58, 0.03, 0.3], [2.61, 0.1, 0.38], [2.71, 0.045, 0.48], [2.755, 0.1, 0.56]]) f.kutu("skMermer", 0, y, 0, f.l + z, h, z, renk(z > 0.42 ? "#e9ebec" : "#dadde0"));
      for (let i = 0; i < 3; i++) {
        const m = (i - 1) * P, k = P / 2 - 0.12;
        // İki yandan uzanan kemer parçaları, ortada açık aralık; üçgen ayna oyuğu
        for (const e of [-1, 1]) { const L = [[m + e * k, 1.86], [m + e * k, 2.4], [m + e * 0.19, 2.4], [m + e * 0.19, 2.36]]; for (let q = 0; q <= 12; q++) { const t = (q / 12) * Math.PI / 2; L.push([m + e * (0.22 + (k - 0.07 - 0.22) * Math.sin(t)), 1.93 + 0.4 * Math.cos(t) ** 0.85]); } L.push([m + e * (k - 0.07), 1.86]); f.sek("skMermer", sekilN(e > 0 ? L : L.slice().reverse()), -0.09, 0.18, renk("#eef0f1")); for (let q = 5; q < 17; q++) cubuk(S, "skMermer", f.V(L[q - 1][0] + e * 0.022, L[q - 1][1] + 0.02, 0.095), f.V(L[q][0] + e * 0.022, L[q][1] + 0.02, 0.095), 0.017, renk("#cfd3d6"), 5); const A = [[m + e * (k - 0.05), 2.02], [m + e * (k - 0.05), 2.35], [m + e * 0.29, 2.35]]; for (let q = 1; q < 6; q++) { const t = (q / 6) * Math.PI / 2; A.push([m + e * (0.29 + (k - 0.07 - 0.27) * Math.sin(t)), 2.0 + 0.31 * Math.cos(t)]); } for (const z of [0.092, -0.092]) f.yuzey("skMermer", sekilN(A), z, 0.25, renk("#c3c7ca")); }
        if (kuzey && i === 1) { kapi(f, m, k); continue; }
        // Alt duvar: çerçeveli delik işi levha
        const y0 = 0.14, y1 = 0.7, x0 = m - k + 0.11, x1 = m + k - 0.11; f.sek("skAk", sekilN(dortN(m - k, m + k, -0.35, 0.85), [dortN(x0, x1, y0, y1)]), -0.08, 0.16); f.kutu("skAk", m, 0.8, 0, 2 * k, 0.055, 0.2); for (const z of [0.082, -0.082]) f.serit("skAk", dortN(x0 - 0.03, x1 + 0.03, y0 - 0.03, y1 + 0.03), 0.03, z, { r: renk("#c9c6be") });
        const ds = [1, 0, 2, 3, 0, 2, 1, 3, 0, 3, 1, 2][s * 3 + i], n = 5, en = (x1 - x0) / n; for (const z of [0.035, 0.015, -0.015, -0.035]) for (let q = 0; q < n; q++) for (let c = 0; c < 2; c++) f.dik("skAjur", x0 + q * en, x0 + (q + 1) * en, y0 + (c * (y1 - y0)) / 2, y0 + ((c + 1) * (y1 - y0)) / 2, z, AJ(ds), Math.abs(z) < 0.02 ? renk("#8d8a84") : B);
        if (bati) { batiGoz(f, i, m, k); continue; }
        // Dövme demir korkuluk
        const fn = 4, fe = (2 * k) / fn; for (const z of [0.008, -0.008]) for (let q = 0; q < fn; q++) f.dik("skFer", m - k + q * fe, m - k + (q + 1) * fe, 0.86, 1.8, z, [0.001, 0, 0.499, 1]); for (const y of [0.87, 1.79]) cubuk(S, "skDemir", f.V(m - k, y), f.V(m + k, y), 0.017, B, 5); for (let q = 0; q <= 2 * fn; q++) cubuk(S, "skDemir", f.V(m - k + (q * fe) / 2, 0.86), f.V(m - k + (q * fe) / 2, 1.8), 0.0085, B, 4);
        if (s === 0 && i === 1) { f.kutu("skDemir", m, 1.125, 0.06, 1.13, 0.47, 0.03); f.dik("skLevha", m - 0.55, m + 0.55, 1.14, 1.58, 0.078); }
      }
    }
  }
  // Cami duvarına yaslanan batı gözleri: yanlarda sarı pano, ortada pirinç kafesli pencere
  function batiGoz(f, i, m, k) {
    f.kutu("skMermer", m, 0.84, 0.13, 2 * k + 0.24, 1.6, 0.05, renk("#d6d9db"));
    if (i !== 1) { f.kutu("skSari", m, 0.9, 0.06, 2 * k - 0.02, 1.48, 0.03); cubuk(S, "skSari", f.V(m - k, 2.28, 0.03), f.V(m + k, 2.28, 0.03), 0.018, B, 6); return; }
    f.kutu("skAhsap", m, 0.86, 0.07, 0.98, 1.36, 0.04, renk("#e0a35c")); f.kutu("skCam", m, 0.94, 0.05, 0.82, 1.2, 0.012); f.kutu("skAhsap", m, 0.94, 0.04, 0.05, 1.2, 0.03, renk("#e0a35c")); for (let q = 0; q <= 5; q++) cubuk(S, "skAltin", f.V(m - 0.42 + q * 0.168, 0.88, -0.04), f.V(m - 0.42 + q * 0.168, 2.2, -0.04), 0.009, B, 5); for (let q = 0; q <= 7; q++) cubuk(S, "skAltin", f.V(m - 0.42, 0.92 + q * 0.175, -0.04), f.V(m + 0.42, 0.92 + q * 0.175, -0.04), 0.009, B, 5);
  }
  function kapi(f, m, k) {
    f.kutu("skAk", m, -0.3, 0, 2 * k, 0.42, 0.34); for (const e of [-1, 1]) f.kutu("skAk", m + e * (k - 0.05), 0.12, 0, 0.1, 1.8, 0.16);
    // İki kanat dışarıya, yarı açık
    for (const e of [-1, 1]) { const W = k - 0.1, a = 1.18, x0 = m + e * W, Q = (t, y, z = 0) => f.V(x0 - e * t * Math.cos(a) + e * z * Math.sin(a), y, 0.05 + t * Math.sin(a) + z * Math.cos(a)); for (const z of [0, 0.03]) for (let q = 0; q < 8; q++) { const s0 = q / 8, s1 = (q + 1) / 8, H = (s) => 1.62 + 0.22 * Math.sin((s * Math.PI) / 2), u = (s) => (e < 0 === z > 0 ? s : 1 - s); /* yazı iki yüzden de düz okunur */ S.b("skYahuKapi").dort(Q(s0 * W, 0.16, z), Q(s1 * W, 0.16, z), Q(s1 * W, H(s1), z), Q(s0 * W, H(s0), z), [u(s0), 0, u(s1), 0, u(s1), H(s1) / 1.84, u(s0), H(s0) / 1.84]); } for (const [p, q] of [[[0, 0.16], [0, 1.64]], [[W, 0.16], [W, 1.84]], [[0, 0.16], [W, 0.16]]]) cubuk(S, "skAltinKapi", Q(...p, 0.015), Q(...q, 0.015), 0.018, B, 5); }
  }

  /* ================= Ahşap kasnak ve kafes külâh ================= */
  function kulah() {
    const h0 = 2.85, h1 = 3.36, AP = 2.42, sk = 2 * AP * Math.tan(22.5 * DR), kose = (i, q = AP) => { const t = (i * 45 + 22.5 - 90) * DR, e = q / Math.cos(22.5 * DR); return [e * Math.cos(t), e * Math.sin(t)]; }, AH = renk("#b0806c"), KY = renk("#8a6252");
    for (let i = 0; i < 8; i++) {
      const f = F(kose(i - 1), kose(i)), n = 3, p = sk / n; f.kutu("skAhsap", 0, h0, 0, sk + 0.06, 0.05, 0.13, KY); f.kutu("skAhsap", 0, h1, 0.02, sk + 0.1, 0.06, 0.2, AH); f.kutu("skAhsap", 0, h1 + 0.06, 0.05, sk + 0.16, 0.035, 0.28, KY);
      for (let q = 0; q <= n; q++) { const x = -sk / 2 + q * p; f.kutu("skAhsap", x, h0, 0, 0.115, h1 - h0, 0.115, AH); if (q < n) { const m = x + p / 2, e = p / 2 - 0.055; f.kutu("skAhsap", m, h0, 0, 0.035, h1 - h0, 0.05, KY); const L = [[-e, h1], [-e, h1 - 0.17], [-e + 0.035, h1 - 0.17]], say = 2, d = (2 * e - 0.07) / say; for (let c = 0; c < say; c++) for (let z = 1; z <= 10; z++) { const t = z / 10, X = -e + 0.035 + (c + t) * d; L.push([X, h1 - 0.17 + 0.105 * Math.sin(Math.PI * t) ** 0.55]); } L.push([e, h1 - 0.17], [e, h1]); f.sek("skAhsap", sekilN(L.map(([X, Y]) => [X + m, Y])), -0.015, 0.03, AH); } }
    }
    // On altı dilimli külâh: geniş çıtalar, yatay kuşaklar, dilimli kemercikler, tepede kapalı tahta
    const N = 16, R0 = 2.62, HB = 3.44, HT = 7.9, r1 = 0.07, faz = -85.2, L = Math.hypot(R0, HT - HB), cs = (R0 - r1) / L, sn = (HT - HB) / L;
    const K = (q, t, d = 0) => { const a = (faz + q * 22.5) * DR, tam = Math.floor(q), z = q - tam, e = R0 + (r1 - R0) * t + d * sn, a0 = (faz + tam * 22.5) * DR, a1 = a0 + 22.5 * DR; void a; return w(e * (Math.cos(a0) * (1 - z) + Math.cos(a1) * z), e * (Math.sin(a0) * (1 - z) + Math.sin(a1) * z), HB + (HT - HB) * t + d * cs); };
    const cita = (p, q, en, kal, c, ad = "skEski") => { // p→q dikdörtgen kesitli çıta; en yüzeyde, kal dışa
      const [q0, t0] = p, [q1, t1] = q, dik = Math.abs(q1 - q0) < 1e-6, Y = S.b(ad), g0 = (t) => en / 2 / ((R0 + (r1 - R0) * t) * 22.5 * DR + 1e-6), yt = en / 2 / L, A = dik ? [[q0 - g0(t0), t0], [q0 + g0(t0), t0], [q1 + g0(t1), t1], [q1 - g0(t1), t1]] : [[q0, t0 - yt], [q1, t1 - yt], [q1, t1 + yt], [q0, t0 + yt]], u = dik ? (t1 - t0) * L : 1, uv = dik ? [0, 0, 0, en / 2, u / 2, en / 2, u / 2, 0] : [0, 0, 0.3, 0, 0.3, en / 2, 0, en / 2];
      const D = A.map((s) => K(...s, kal / 2)), I = A.map((s) => K(...s, -kal / 2)); Y.dort(...D, uv, c); Y.dort(I[1], I[0], I[3], I[2], uv, c.map((v) => v * 0.6)); for (let z = 0; z < 4; z++) { const y = (z + 1) % 4; Y.dort(I[z], I[y], D[y], D[z], [0, 0, 0.3, 0, 0.3, 0.03, 0, 0.03], c.map((v) => v * 0.8)); } };
    const ton = () => { const k = 0.84 + r() * 0.3; return [k, k * 0.95, k * 0.92]; }, KS = [0.004, 0.124, 0.246, 0.372, 0.51, 0.654, 0.77];
    for (let i = 0; i < N; i++) {
      for (let z = 0; z < 5; z++) cita([i, z * 0.2], [i, (z + 1) * 0.2 * 0.998], z > 3 ? 0.07 : 0.17 - z * 0.012, 0.055, ton()); for (const t of KS) cita([i + 0.02, t], [i + 0.98, t], t < 0.01 ? 0.09 : 0.04, 0.035, ton()); cita([i + 0.5, 0], [i + 0.5, 0.372], 0.045, 0.032, ton());
      // İç kaburga: külâhı taşıyan koyu mertek
      cubuk(S, "skAhsap", K(i, 0.004, -0.1), K(i, 0.97, -0.06), 0.045, KY, 5);
      // Dilimli kemercikler
      const kem = (q0, q1, t, h) => { const n = 9; for (let z = 0; z < n; z++) { const s = (e) => q0 + (q1 - q0) * e, y = (e) => t - h * (1 - 0.72 * Math.abs(Math.sin(Math.PI * (e * 1.0))) ** 0.6 - 0.1 * Math.abs(Math.sin(3 * Math.PI * e))); const a = z / n, b = (z + 1) / n; for (const d of [0.012, -0.012]) S.b("skEski").dort(K(s(a), y(a), d), K(s(b), y(b), d), K(s(b), t, d), K(s(a), t, d), [a / 3, 0, b / 3, 0, b / 3, 0.06, a / 3, 0.06], renk("#c9bab4")); } }; kem(i + 0.04, i + 0.49, 0.372, 0.05); kem(i + 0.51, i + 0.96, 0.372, 0.05); kem(i + 0.1, i + 0.9, 0.77, 0.05);
      { const c = ton(); for (let z = 0; z < 4; z++) { const a = 0.77 + z * 0.0575, b = a + 0.056; for (const d of [0.01, -0.012]) S.b("skEski").dort(K(i, a, d), K(i + 1, a, d), K(i + 1, b, d), K(i, b, d), [0, z / 8, 0.2, z / 8, 0.2, (z + 1) / 8, 0, (z + 1) / 8], c.map((v) => v * (0.85 + r() * 0.2))); } }
      cubuk(S, "skAhsap", K(i, 0.004, 0), K(i + 1, 0.004, 0), 0.05, KY, 5);
    }
    const c = T(0, 0), q = (L2) => L2.map(([a, h]) => [a, g + h]); S.torna("skTunc", c, q([[0.12, 7.84], [0.085, 7.98], [0.035, 8.08], [0.035, 8.12], [0.075, 8.18], [0.035, 8.24], [0.035, 8.28], [0.085, 8.35], [0.035, 8.43], [0.035, 8.47], [0.07, 8.54], [0.03, 8.6], [0.03, 8.64], [0.055, 8.69], [0.022, 8.75], [0.018, 8.86]]), 14); S.b("skTunc").geo(new THREE.TorusGeometry(0.125, 0.02, 7, 24), new THREE.Matrix4().makeRotationY(Math.atan2(U[1], U[0])).setPosition(c[0], g + 8.99, -c[1]));
  }

  /* ================= Kabir ================= */
  function mezar() {
    const m = T(0, -0.1), L = 2.36, W = 1.06, y = g + IC, top = 0.6; S.kutu("skAk", m, U, y - 0.1, 3.02, 1.9, 0.18, renk("#efece4")); S.kutu("skAk", m, U, y + 0.1, L, W, top - 0.16, renk("#efe9dc"));
    const Q = (a, b, h) => w(a, b - 0.1, IC + h), hal = (x, z) => [[-x, -z], [x, -z], [x, z], [-x, z]], D = hal(L / 2 + 0.05, W / 2 + 0.05), I = hal(0.86, 0.33); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; S.b("skAk").dort(Q(...D[i], top), Q(...D[j], top), Q(...I[j], top), Q(...I[i], top), [D[i][0] / 4, D[i][1] / 4, D[j][0] / 4, D[j][1] / 4, I[j][0] / 4, I[j][1] / 4, I[i][0] / 4, I[i][1] / 4]); S.b("skAk").dort(Q(...D[i], top - 0.09), Q(...D[j], top - 0.09), Q(...D[j], top), Q(...D[i], top), [0, 0, 0.6, 0, 0.6, 0.02, 0, 0.02]); S.b("skAk").dort(Q(...I[j], top - 0.1), Q(...I[i], top - 0.1), Q(...I[i], top), Q(...I[j], top), [0, 0, 0.5, 0, 0.5, 0.02, 0, 0.02], renk("#a9a49a")); }
    S.b("skDuz").dort(Q(...I[0], top - 0.05), Q(...I[1], top - 0.05), Q(...I[2], top - 0.05), Q(...I[3], top - 0.05), [0, 0, 1, 0, 1, 1, 0, 1], renk("#5a4433"));
    // Yüzleri kırık, ortası geniş, yazısız taşlar
    for (const e of [-1, 1]) { const k = [[0.085, 0.0], [0.19, 0.34], [0.1, 0.62]], H = e > 0 ? 1.12 : 0.92, P4 = (q, h, f) => Array.from({ length: 4 }, (_, i) => { const t = (i * Math.PI) / 2 + f; return Q(e * 1.01 + q * Math.cos(t), q * Math.sin(t), top + h * H); }), A = P4(k[0][0] * 1.3, 0, Math.PI / 4), Bn = P4(k[1][0], k[1][1], 0), D2 = P4(k[2][0] * 1.2, k[2][1], Math.PI / 4), uv = [0, 0, 0.06, 0, 0.03, 0.1, 0.03, 0.1], c = renk("#f1eee6"), Y = S.b("skAk"); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; Y.dort(A[i], A[j], Bn[j], Bn[j], uv, c); Y.dort(Bn[i], A[i], Bn[j], Bn[j], uv, c); Y.dort(Bn[i], Bn[j], D2[i], D2[i], uv, c); Y.dort(Bn[j], D2[j], D2[i], D2[i], uv, c); } Y.dort(...D2, [0, 0, 0.05, 0, 0.05, 0.05, 0, 0.05], c); }
    // Korkuluk: kıvrımlı panolar, altın toplu dikmeler
    const X = 1.42, Z = 0.86, KK = hal(X, Z); for (let i = 0; i < 4; i++) { const p = KK[i], q = KK[(i + 1) % 4], f = F([p[0], p[1] - 0.1], [q[0], q[1] - 0.1]), n = Math.round(f.l / 0.44), en = f.l / n; for (const z of [0.007, -0.007]) for (let s = 0; s < n; s++) f.dik("skFer", -f.l / 2 + s * en, -f.l / 2 + (s + 1) * en, IC + 0.1, IC + 1.5, z, [0.501, 0, 0.999, 1]); for (const y2 of [0.1, 0.3, 1.26, 1.49]) f.kutu("skDemir", 0, IC + y2, 0, f.l, 0.016, 0.026); for (let s = 0; s <= 2 * n; s++) cubuk(S, "skDemir", f.V(-f.l / 2 + (s * en) / 2, IC + (s % 2 ? 0.3 : 0.1)), f.V(-f.l / 2 + (s * en) / 2, IC + (s % 2 ? 1.26 : 1.5)), 0.0095, B, 4); const c = T(p[0], p[1] - 0.1); S.kutu("skDemir", c, U, y + 0.05, 0.06, 0.06, 1.5); S.torna("skAltin", c, [[0.05, y + 1.55], [0.056, y + 1.565], [0.05, y + 1.58], [0.034, y + 1.59], [0.05, y + 1.612], [0.057, y + 1.645], [0.054, y + 1.675], [0.04, y + 1.705], [0.02, y + 1.718], [0.002, y + 1.721]], 14); }
    // Çiçek ve sardunyalar
    const YS = ["#7fae3f", "#6d9c38", "#93bb52", "#b9c987", "#5f8c34"].map(renk), CI = ["#c9434f", "#d9707c", "#d8d2c2"].map(renk); for (let i = 0; i < 520; i++) { const a = -0.8 + r() * 1.6, b = -0.28 + r() * 0.56, k = 0.5 + 0.5 * Math.sin(a * 4.1 + 1.3), h = top - 0.04 + r() ** 0.7 * (0.14 + 0.28 * k), e = 0.035 + r() * 0.035, t = r() * PI2, eg = 0.35 + r() * 0.7, c = [Math.cos(t), Math.sin(t)], n = [-c[1], c[0]], N = (x, z) => Q(a + c[0] * x * e + n[0] * z * e * Math.cos(eg), b + c[1] * x * e + n[1] * z * e * Math.cos(eg), h + z * e * Math.sin(eg)); S.b("skYaprak").dort(N(-1, -1), N(1, -1), N(1, 1), N(-1, 1), [0, 0, 1, 0, 1, 1, 0, 1], (i % 23 === 0 ? CI[i % 3] : YS[(r() * 5) | 0]).map((v) => v * (0.7 + 0.5 * (h - top + 0.05) / 0.4))); }
  }

  /* ================= Döşeme ve bahçe ================= */
  function duzlem(ad, a0, a1, b0, b1, h, c = B) { S.b(ad).dort(w(a0, b0, h), w(a1, b0, h), w(a1, b1, h), w(a0, b1, h), [a0 / 4, b0 / 4, a1 / 4, b0 / 4, a1 / 4, b1 / 4, a0 / 4, b1 / 4], c); }
  function zemin() { duzlem("skDoseme", -R, R, -R, R, IC); duzlem("skDoseme", -2.6, 3.4, 2.4, 4.7, 0.05, renk("#e6e2da")); S.kutu("skMermer", T(0, -2.64), U, g - 0.3, 5.5, 0.4, 0.36, renk("#d6d8da")); S.kutu("skMermer", T(2.64, 0), V_, g - 0.3, 5.5, 0.4, 0.36, renk("#d6d8da")); }
  function cevre() {
    // Bahçenin doğusundaki kavaklar (2008 fotoğrafı)
    for (const [u, v, h] of [[11.5, -7.4, 21], [14.2, -5.2, 23], [15.2, -8.6, 19]]) kavak(S, ...T(u, v), h, r);
    // Yol kıyısındaki alçak taş duvar ve üstündeki demir
    const hat = [[-2.4, -11.6], [1.4, -11.6]], ek = [[3.0, -11.6], [17, -11.6], [17, 13]]; const dv = (L) => { for (let i = 1; i < L.length; i++) { const p = L[i - 1], q = L[i], l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.round(l / 2.4)), d = i === 1 ? U : V_; for (let k = 0; k < n; k++) { const t = (k + 0.5) / n, m = T(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t), y = Math.min(S.h(...m), g + 0.2); S.kutu("skTas", m, d, y - 0.6, l / n + 0.01, 0.34, 1.35, renk("#e5c9b4")); S.kutu("skTas", m, d, y + 0.75, l / n + 0.01, 0.44, 0.09, renk("#f3e6d8")); const F2 = (x, h) => [m[0] + d[0] * x, m[1] + d[1] * x, y + 0.84 + h]; for (let z = 0; z < 16; z++) { const x = (-0.5 + (z + 0.5) / 16) * (l / n); cubuk(S, "skDemir", F2(x, 0), F2(x, 0.62), 0.009, B, 4); } for (const h of [0.08, 0.54]) cubuk(S, "skDemir", F2(-l / n / 2, h), F2(l / n / 2, h), 0.013, B, 4); } } }; dv(hat); dv(ek); for (const a of [1.4, 3.0]) { const m = T(a, -11.6), y = S.h(...m); S.kutu("skTas", m, U, y - 0.4, 0.45, 0.45, 2.1, renk("#e5c9b4")); S.kutu("skTas", m, U, y + 1.7, 0.56, 0.56, 0.1, renk("#f3e6d8")); }
  }
  // Çevre (30. tur): yalnız fotoğraflarda görülen parçalar
  o.agac = [...(o.agac || []), ["cam", 7.2, 6.0, 0.8]]; return cevre30(S, o, (A) => {
    // Açık türbenin çevresindeki gür çalılar ve sağdaki koyu ibreli ağaç
    for (const [x, y, R, H] of [[3.9, 2.2, 0.7, 1.0], [3.3, 4.6, 0.75, 1.1], [4.6, 0.4, 0.6, 0.8]]) A.cali([x, y], { R, H, n: 620, b: 0.07, K: YES.simsir });
  });
}
