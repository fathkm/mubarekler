// NİZAMEDDİN YAĞIBASAN TÜRBESİ (Niksar): koyu gri kesme taştan sekizgen yapı; iki pembe tuğla kuşak, ahşap hatıllı kapı ve pencereler, alçak kurşun külah.
// Dayanak: Commons'taki tek serbest fotoğraf (kapılı yüz ve iki komşusu). Kamera 0,9 piksel hatayla çözüldü; ölçek kapı boyunun 2,2 m olduğu kabulünden.
// Yön: fotoğrafın ufkundaki tepe yükseklik verisiyle eşleştirildi, kapı kuzeydoğuya bakıyor (±5°). Haritada yapının izi yok; iki komşu yapının arasındaki boşluğa kondu (yaklaşık).
// Görünmeyen beş yüzden yalnız arkadakinin penceresi kapıdan seçiliyor; öbürleri sade. İçerisi karanlık: oda boş ve loş.
// Yerel eksen: (0,0) kapılı yüzün altının ortası, u sağa, d dışarı, h cephe zemininden metre.
import { rasgele, doku } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { ayikla, T_ } from "./fatma-hanim-ortak.js";
import { kar, aralikAc } from "./cimcime-ortak.js";
import { soMalzeme } from "./surici-orgu.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { kufekiM, kufekiT } from "./pasa-ortak.js";
import { yonV } from "./dort-turbe-ortak.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { cepheM } from "./bulut-k-ortak.js";
import { almasik, yuzN } from "./bulut-k-almasik.js";
import { molozTakim } from "./bulut-k-moloz.js";
import { doseme as doseme30, otsuz as otsuz30 } from "./bulut-c-cevre.js";

const AZ = 56, s0 = 2.23, t0 = 3.012, RA = s0 + t0, CD = -RA, MR = [2.6, -3.6], NN = yonV(AZ), O0 = [MR[0] + NN[0] * RA, MR[1] + NN[1] * RA], HT = 5.11, HE = 5.28, HA = 9.9, OV = 0.17;
const V8 = [[-s0, 0], [s0, 0], [RA, -t0], [RA, -t0 - 2 * s0], [s0, -2 * RA], [-s0, -2 * RA], [-RA, -t0 - 2 * s0], [-RA, -t0]]; // önden sağa doğru
const R = { tas: T_(["#66686b", "#707275", "#5d5f61", "#787a7c", "#6a6b6c", "#626467", "#717170"]), alt: T_(["#6c6c68", "#7b7767", "#66675f", "#757570"]), moloz: T_(["#6d5f52", "#5d534b", "#7b6b5b", "#50494a"]), der: T_(["#979896"])[0], tug: T_(["#9c5e55", "#a86c62", "#8f544c", "#ad776b"]), harc: T_(["#b1948a"])[0], ahs: T_(["#7c2f0c", "#7a2f0b", "#702808"]), cer: T_(["#5f240e", "#52200c"]), kur: T_(["#64625e"])[0], koyu: T_(["#2f2d2b"])[0], ic: T_(["#26221e"])[0], dem: T_(["#1c1c1e"])[0], sar: T_(["#c2a03c"])[0], mer: T_(["#d3cfc2", "#c8c7ba", "#dcd6c8", "#c3cbbf"]), gok: T_(["#cfdbe4"])[0], ot: T_(["#6f8a3a", "#8a9a48", "#5a7a30", "#a3a45a"]) };
const malz = (cep) => soMalzeme("nyb", cep, 3001, (Y) => ({ nybTas: kufekiM(doku(Y(kufekiT(3003, 1.8)), { tam: true })), nybAhsap: Mt({ roughness: 0.75 }), nybDemir: Mt({ roughness: 0.6, metalness: 0.2 }), nybLevha: Mt({ roughness: 0.45, metalness: 0.1 }), nybIc: Mt({ roughness: 0.95 }), nybGok: Mt({ roughness: 1, emissive: "#8ea3b2", emissiveIntensity: 0.6 }), nybOt: Mt({ roughness: 0.95, side: 2 }) }));

export function nizameddinYagibasan(S) {
  const cep = !!S.cep, r = rasgele(3005), g = S.ham(...O0) + 0.05, M = cepheM(O0, AZ, g), Q = M.q, ters = M.ters, Wp = (u, d, h) => M(u, h, d), dikMi = () => globalThis.innerWidth < globalThis.innerHeight * 0.8, kis = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, orta = Q(0, CD), dg = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]];
  const sek = (u, d) => Math.max(Math.abs(u), Math.abs(d - CD), (Math.abs(u) + Math.abs(d - CD)) * Math.SQRT1_2 * 1.0) - RA, yer0 = (u, d) => -0.09 - 0.42 * kis((u - 2.4) / 3) * kis((1.2 - d) / 4), dos = (u, d) => u > -7.2 && u < 3.9 && d < 1.05 && sek(u, d) > -0.2 && d > -4.2 && (u < 2.2 || d < 1.05);
  const o = {
    C: orta, g, W: (x, y, h) => [x, y, g + h], F: 0, T: (x, y) => [x, y], merkez: orta, yari: 7.5, on: yonV(AZ + 12), tepe: 9, alttan: 1, vakit: "sabah", hedefKay: [0, 0], engeller: [], insanOto: 0, icMalzeme: () => malz(cep), yama: { m: orta, y: 30 }, yayDar: [-4, 1],
    yer: (x, y, h) => { const [u, d] = ters(x, y), e = Math.max(sek(u, d) - 7, 0), q = kis(e / 17), z = g + yer0(u, d) - (dos(u, d) ? 0.05 : 0) - (sek(u, d) < -0.3 ? 0.4 : 0); return z + (h - z) * q; },
    serbest: (x, y) => { const [u, d] = ters(x, y); if (sek(u, d) < 0.35) return false; return undefined; }, dolu: [V8.map(([u, d]) => Q(u, d))],
    alan: [["zemin", [Q(-7.4, 1.05), Q(3.9, 1.05), Q(6.6, -3), Q(6.6, -9), Q(-7.4, -9)]], ["toprak", [Q(-9, 12), Q(12, 12), Q(12, 0.8), Q(-9, 0.8)]], ["toprak", [Q(6.4, 2), Q(16, 2), Q(16, -14), Q(6.4, -14)]]],
    agac: [["cinar", ...Q(9.5, -15), 0.6], ["cinar", ...Q(-11, -13), 0.7], ["cinar", ...Q(3, -16.5), 0.55]], sil: (b) => Math.hypot(b.m[0] - orta[0], b.m[1] - orta[1]) < 4.5, yuru: [...Q(-9, 9), ...Q(-10, 3)]
  };
  o.bakisSec = () => { const k = dikMi(); o.bakis = { u: yonV(AZ + (k ? 18 : 12)), e: 0.05, d: k ? 21 : 16.8 }; }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [Wp(-3.4, 8, 1.65), Wp(-1.4, 7.2, 1.65)], bak: M(0, 3, -1), ad: "Nizameddin Yağıbasan Türbesi", yazi: "Kaynağa göre Nizameddin Yağıbasan, Dânişmend Gazi’nin torunudur; Niksar’da ve Tokat’ta birer medrese yaptırmıştır. 4 Ağustos 1164’te Çankırı’da vefat etmiş, Niksar’daki medresesinin haziresine gömülmüştür." },
    { yol: [Wp(-1.4, 7.2, 1.65), Wp(-0.3, 4.2, 1.65)], bak: M(0.1, 1.9, 0), ad: "Sekizgen yapı", yazi: "Koyu gri taş duvarları iki pembe tuğla kuşak dolanır; kapı ve pencerelerin üstünde kalın ahşap hatıllar vardır. Haritada yapının izi bulunmadığından yeri yaklaşıktır; görünmeyen yüzler sade çizildi." },
    { yol: [Wp(-0.3, 4.2, 1.65), Wp(0.05, 1.3, 1.65)], bak: M(0.05, 1.35, -1.5), ad: "Kapı", yazi: "Fotoğrafta kapı açık, içerisi karanlıktır; yalnız karşıdaki pencere ve yeşil bir örtü seçilir. Kabrin biçimi görünmediği için çizilmedi, ziyaret kapıda biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  const T = takim(S, "nyb", { r, L: R.tug, dz: R.der }), { Y, pano, yanlar, sec } = T, { bx } = almasik(S, T, { tas: R.tas, tugla: R.tug, harc: R.der }), X = molozTakim(S, T, { on: "nyb" });
  o.yap = () => { const bos = (x, y) => { const [u, d] = ters(x, y); return dos(u, d) || sek(u, d) < 0.1; }, agacsiz = (x, y) => { const [u, d] = ters(x, y); return sek(u, d) < 1.6 || (d > -5 && d < 20 && u > -16 && u < 9); }; aralikAc(S, o, bos); if (S.serpistir) { const e = S.serpistir; S.serpistir = function (b) { const d = e.call(this, b); if (d.ot) d.ot = d.ot.filter(([x, y]) => !bos(x, y)); return d; }; } ayikla(S, o, (x, y) => !agacsiz(x, y)); duvarlar(); kapi(); cati(); ici(); taban(); cevre30Yap(); };
  function cevre30Yap() { // 30. tur: fotoğraftaki çevre
    const K30 = { ...o, P: Q, ab: ters, g }, kahve = T_(["#4f453c", "#5c5147", "#43392f"]);
    const hh = (u, d) => o.yer(...Q(u, d), S.ham(...Q(u, d))) - g + 0.07;
    otsuz30(S, K30, (u, d) => u > -8 && u < 8 && d > 0.8 && d < 13);
    doseme30(S, K30, "nybLevha", [-8, 8, 1.05, 13], 2, 1.5, hh, () => kar(T_(["#aeb0a9"])[0], 0.9 + r() * 0.12), { derz: 0.006 });
    const BO = T_(["#2f6fae", "#d9b21f", "#3f8a3f", "#b8322c", "#d9731e"]); for (let i = 0; i < 15; i++) { const u = -5.9 + i * 0.2, z = hh(u, 1.9); Z30(u, z, BO[i % 5]); }
    function Z30(u, z, c) { cubuk(S, "nybLevha", M(u, z - 0.05, 1.9), M(u, z + 0.86, 1.9), 0.065, c, 6); S.torna("nybLevha", Q(u, 1.9), [[0.065, g + z + 0.86], [0.001, g + z + 0.98]], 6, c); }
    for (const h of [0.25, 0.65]) cubuk(S, "nybLevha", M(-6, hh(-6, 1.95) + h, 1.97), M(-3, hh(-3, 1.95) + h, 1.97), 0.025, T_(["#d8d8d2"])[0], 5);
    for (const u of [-1.35, 0.95]) cubuk(S, "nybLevha", M(u, hh(u, 1.3) - 0.05, 1.3), M(u, hh(u, 1.3) + 1.0, 1.3), 0.075, T_(["#e2e2de"])[0], 12);
  }
  const NF = V8.map((p, i) => yuzN(M, p, V8[(i + 1) % 8])), JA = 1.557, JB = 3.036; // kapı boşluğu, ön yüzde
  function duvarlar() {
    const tas = (N, P, D, sira, ren) => X.kesme(N, { P, delik: D, sira, harc: R.der, en: [0.24, 0.62], ara: 0.0055, renk: ren || (() => sec(R.tas)), kal: 0.08 });
    for (let i = 0; i < 8; i++) {
      const N = NF[i], l = N.l, kp = i === 0, pn = i === 1 || i === 7 || i === 4, D = kp ? [dg(JA, JB, 0.1, 2.3)] : pn ? [dg(l / 2 - 0.51, l / 2 + 0.51, 0.99, 2.58)] : [], P = [[0.421, 0.673], [2.891, 3.147]];
      if (i === 1 || i === 2) { X.duvar(N, { P: i === 1 ? [[1.2, -0.8], [l, -0.8], [l, 0.16], [1.2, -0.08]] : dg(0, l, -0.8, 0.16), tas: R.moloz, tugla: R.tug, harc: R.harc, boy: [0.16, 0.24], en: [0.16, 0.34] }); tas(N, i === 1 ? [[0, -0.8], [1.2, -0.8], [1.2, -0.08], [l, 0.16], [l, 0.42], [0, 0.42]] : dg(0, l, 0.16, 0.42), [], [0.55, 0.32, 0.35]); } else tas(N, dg(0, l, -0.8, 0.42), D, [0.7, 0.28, 0.24], () => sec(R.alt));
      for (const [a, b] of P) for (const [p, q] of kp && a < 1 ? [[0, JA], [JB, l]] : [[0, l]]) X.duvar(N, { P: dg(p, q, a, b), delik: [], tas: R.tug, tugla: R.tug, harc: R.harc, boy: [0.0505, 0.0515], tug: () => 1, tb: 0.036, td: 0.0145, k: 0.002 });
      tas(N, dg(0, l, 0.673, 2.891), D, [0.347, 0.32, 0.32, 0.33, 0.31, 0.27, 0.321]); tas(N, dg(0, l, 3.147, HT - 0.02), D, [0.333, 0.32, 0.34, 0.33, 0.31, 0.31]);
      // Eğik taş saçak
      { const a = V8[i], b = V8[(i + 1) % 8], e = (p, k) => [p[0] * (1 + k / RA), CD + (p[1] - CD) * (1 + k / RA)], n = Math.round(l / 0.42), c0 = [e(a, 0), e(b, 0)], c1 = [e(a, 0.12), e(b, 0.12)], L = (p, t) => [p[0][0] + (p[1][0] - p[0][0]) * t, p[0][1] + (p[1][1] - p[0][1]) * t]; for (let j = 0; j < n; j++) { const f = (v, z) => (v + z) / n, q0 = L(c0, f(j, 0.02)), q1 = L(c0, f(j, 0.98)), w0 = L(c1, f(j, 0.02)), w1 = L(c1, f(j, 0.98)); Y("Tas").dort(M(q0[0], HT - 0.03, q0[1]), M(q1[0], HT - 0.03, q1[1]), M(w1[0], HT + 0.09, w1[1]), M(w0[0], HT + 0.09, w0[1]), [j, 0, j + 0.3, 0, j + 0.3, 0.1, j, 0.1], kar(sec(R.tas), 0.86)); } Y("Harc").dort(M(...[c0[0][0], HT - 0.03, c0[0][1]]), M(c0[1][0], HT - 0.03, c0[1][1]), M(c1[1][0], HT + 0.085, c1[1][1]), M(c1[0][0], HT + 0.085, c1[0][1]), [0, 0, 1, 0, 1, 0.1, 0, 0.1], R.der); }
      if (pn) pencere(N, l / 2);
    }
  }
  const hatil = (N, a, b, h0, h1) => { bx("Ahsap", N, a, b, h0, h1, -0.02, 0.012, R.ahs[1]); for (let i = 0; i < 16; i++) { const h = h0 + 0.02 + r() * (h1 - h0 - 0.04), s = a + r() * (b - a) * 0.7, w = 0.15 + r() * 0.5; Y("Ahsap").dort(N(s, h, 0.0135), N(Math.min(b - 0.01, s + w), h + (r() - 0.5) * 0.012, 0.0135), N(Math.min(b - 0.01, s + w), h + 0.004 + r() * 0.006, 0.0135), N(s, h + 0.004, 0.0135), [0, 0, 1, 0, 1, 1, 0, 1], kar(R.ahs[2], 0.55 + r() * 0.35)); } };
  function pencere(N, m) {
    const w = 0.51, h0 = 0.99, h1 = 2.58, D = dg(m - w, m + w, h0, h1); yanlar("nybTas", N, [...D, D[0]].reverse(), 0, -0.3, kar(R.tas[1], 0.8)); hatil(N, m - 0.96, m + 0.96, 2.59, 2.865); pano("nybCam", N, D, -0.27, kar(R.koyu, 1.2)); for (const [a, b, c, d] of [[m - w, m - w + 0.07, h0, h1], [m + w - 0.07, m + w, h0, h1], [m - w, m + w, h0, h0 + 0.07], [m - w, m + w, h1 - 0.07, h1], [m - 0.05, m + 0.05, h0, h1]]) bx("Ahsap", N, a, b, c, d, -0.27, -0.2, R.ahs[2]); for (const s of [-1, 1]) bx("Ahsap", N, m + s * 0.245 - 0.195, m + s * 0.245 + 0.195, h1 - 0.56, h1 - 0.52, -0.27, -0.215, R.ahs[2]);
    for (let i = 0; i <= 7; i++) { const s = m - w + 0.04 + (i * (2 * w - 0.08)) / 7; cubuk(S, "nybDemir", N(s, h0, -0.09), N(s, h1, -0.09), 0.0085, R.dem, 6); } for (let j = 1; j < 11; j++) { const h = h0 + (j * (h1 - h0)) / 11; cubuk(S, "nybDemir", N(m - w, h, -0.09), N(m + w, h, -0.09), 0.0075, R.dem, 5); if (!cep) for (let i = 0; i <= 7; i++) { const s = m - w + 0.04 + (i * (2 * w - 0.08)) / 7, p = N(s, h, -0.09); S.torna("nybDemir", [p[0], p[1]], [[0.002, p[2] - 0.015], [0.015, p[2]], [0.002, p[2] + 0.015]], 6, R.dem); } }
  }
  function kapi() {
    const N = NF[0], e = -0.36, h1 = 2.3; hatil(N, s0 - 0.957, s0 + 1.103, h1, 2.628);
    // Söve taşları, ahşap kasa, eşik
    for (const [a, b, s] of [[JA, JA + 0.07, 1], [JB, JB - 0.1, -1]]) { let h = 0.1; while (h < h1 - 0.01) { const q = Math.min(h1, h + 0.3 + r() * 0.05), c = kar(sec(R.tas), 0.72), p0 = N(a, h + 0.005, 0), p1 = N(b, h + 0.005, e), p2 = N(b, q - 0.005, e), p3 = N(a, q - 0.005, 0); Y("Tas").dort(...(s > 0 ? [p0, p1, p2, p3] : [p1, p0, p3, p2]), [h, 0, h, 0.35, q, 0.35, q, 0], c); h = q; } Y("Harc").dort(N(a - s * 0.004, 0.1, 0), N(b - s * 0.004, 0.1, e), N(b - s * 0.004, h1, e), N(a - s * 0.004, h1, 0), [0, 0, 0.3, 0, 0.3, 2, 0, 2], kar(R.der, 0.7)); }
    Y("Tas").dort(N(JA, 0.1, 0), N(JB, 0.1, 0), N(JB, 0.1, e), N(JA, 0.1, e), [0, 0, 1.5, 0, 1.5, 0.4, 0, 0.4], R.mer[1]); Y("Ahsap").dort(N(JA, h1, 0), N(JB, h1, 0), N(JB, h1, e), N(JA, h1, e), [0, 0, 1, 0, 1, 1, 0, 1], kar(R.cer[1], 0.6));
    const a = JA + 0.07, b = JB - 0.1; for (const [p, q, c, d] of [[a, a + 0.11, 0.1, h1], [b - 0.11, b, 0.1, h1], [a, b, h1 - 0.1, h1]]) { bx("Ahsap", N, p, q, c, d, e, e + 0.09, R.ahs[2]); } bx("Ahsap", N, a + 0.11, a + 0.135, 0.1, h1 - 0.1, e, e + 0.05, R.cer[0]); bx("Ahsap", N, b - 0.135, b - 0.11, 0.1, h1 - 0.1, e, e + 0.05, R.cer[0]); bx("Ahsap", N, a + 0.1, b - 0.1, 0.1, 0.19, e, e + 0.07, kar(R.ahs[0], 0.9));
    // İçeri açılmış kanat
    { const L = yuzN(M, [a + 0.15 - s0, e - 0.02], [a + 0.05 - s0, e - 0.95]); bx("Ahsap", L, 0, L.l, 0.19, h1 - 0.1, -0.02, 0.02, R.cer[1]); for (const [x0, x1, y0, y1] of [[0.12, 0.8, 0.35, 1.05], [0.12, 0.8, 1.2, 2.05]]) bx("Ahsap", L, x0, x1, y0, y1, 0.02, 0.035, R.cer[0]); }
    // Levha: yazısı okunmuyor, boş
    { const x0 = s0 + 1.04, x1 = s0 + 1.45, y0 = 1.32, y1 = 1.645; bx("Ahsap", N, x0, x1, y0, y1, 0, 0.03, R.cer[0]); bx("Levha", N, x0 + 0.05, x1 - 0.05, y0 + 0.05, y1 - 0.05, 0.03, 0.036, R.sar); for (const [p, q, c, d] of [[x0 + 0.06, x1 - 0.06, y0 + 0.062, y0 + 0.067], [x0 + 0.06, x1 - 0.06, y1 - 0.067, y1 - 0.062]]) bx("Levha", N, p, q, c, d, 0.036, 0.0375, kar(R.sar, 0.45)); }
  }
  function cati() {
    const k = 1 + OV / RA, K = V8.map(([u, d]) => [u * k, CD + (d - CD) * k]), tp = [0, HA, CD], ar = (p, q, t) => p.map((v, i) => v + (q[i] - v) * t);
    for (let i = 0; i < 8; i++) {
      const a = [K[i][0], HE, K[i][1]], b = [K[(i + 1) % 8][0], HE, K[(i + 1) % 8][1]], l = Math.hypot(b[0] - a[0], b[2] - a[2]), H = Math.hypot((a[0] + b[0]) / 2, (a[2] + b[2]) / 2 - CD, HA - HE), c = kar(R.kur, 0.96 + 0.06 * (i % 2)); Y("Kursun").dort(M(...a), M(...b), M(...tp), M(...tp), [0, 0, l / 3, 0, l / 6, H / 3, l / 6, H / 3], c); Y("Kursun").dort(M(a[0], HE - 0.075, a[2]), M(b[0], HE - 0.075, b[2]), M(...b), M(...a), [0, 0, l / 3, 0, l / 3, 0.03, 0, 0.03], kar(R.koyu, 0.9)); const z = (p) => [p[0] / k, HE - 0.075, CD + (p[2] - CD) / k]; Y("Kursun").dort(M(...z(a)), M(...z(b)), M(b[0], HE - 0.075, b[2]), M(a[0], HE - 0.075, a[2]), [0, 0, 1, 0, 1, 0.1, 0, 0.1], kar(R.koyu, 0.7));
      const yk = (p) => [p[0], p[1] + 0.014, p[2]], cu = (p, q, w, t = 1) => cubuk(S, "nybKursun", M(...yk(p)), M(...yk(q)), w, kar(R.kur, 0.86 * t), 5); cu(a, tp, 0.026); const n = 6; for (let j = 1; j < n; j++) { const s = j / n, t = 1 - Math.abs(2 * s - 1), p = ar(a, b, s), e = s <= 0.5 ? ar(a, tp, t === 0 ? 0 : 2 * s) : ar(b, tp, 2 * (1 - s)); cu(p, e, 0.02); } for (let m = 1; m < 7; m++) { const t = m / 7.2; const p = ar(a, tp, t), q = ar(b, tp, t); cu(p, q, 0.009, 0.95); }
    }
    const p = Q(0, CD); S.torna("nybKursun", p, [[0.12, g + HA - 0.09], [0.06, g + HA + 0.01], [0.004, g + HA + 0.04]], 12, R.kur);
  }
  function ici() {
    // Loş oda: yalnız kapıdan görünür; karşıda pencere
    const k = (RA - 0.62) / RA, K = V8.map(([u, d]) => [u * k, CD + (d - CD) * k]), F0 = 0.12, F1 = 3.6; for (let i = 0; i < 8; i++) { const N = yuzN(M, K[(i + 1) % 8], K[i]), l = N.l, D = i === 0 ? [dg(l / 2 - 0.76, l / 2 + 0.76, F0 + 0.001, 2.3)] : i === 4 ? [dg(l / 2 - 0.51, l / 2 + 0.51, 0.95, 2.5)] : []; pano("nybIc", N, dg(0, l, F0, F1), 0, R.ic, undefined, D); if (i === 4) { const m = l / 2, P = D[0]; yanlar("nybIc", N, [...P, P[0]].reverse(), 0, -0.25, kar(R.ic, 3)); pano("nybGok", N, P, -0.25, R.gok); for (const [a, b, c, d] of [[m - 0.51, m - 0.45, 0.95, 2.5], [m + 0.45, m + 0.51, 0.95, 2.5], [m - 0.51, m + 0.51, 0.95, 1.01], [m - 0.51, m + 0.51, 2.44, 2.5], [m - 0.045, m + 0.045, 0.95, 2.5]]) bx("Ahsap", N, a, b, c, d, -0.25, -0.2, kar(R.cer[1], 0.6)); for (const s of [-1, 1]) bx("Ahsap", N, m + s * 0.25 - 0.2, m + s * 0.25 + 0.2, 2.0, 2.04, -0.25, -0.21, kar(R.cer[1], 0.6)); for (let q = 1; q < 8; q++) cubuk(S, "nybDemir", N(m - 0.51 + q * 0.1275, 0.95, -0.24), N(m - 0.51 + q * 0.1275, 2.5, -0.24), 0.008, R.dem, 4); for (let q = 1; q < 10; q++) cubuk(S, "nybDemir", N(m - 0.51, 0.95 + q * 0.155, -0.24), N(m + 0.51, 0.95 + q * 0.155, -0.24), 0.008, R.dem, 4); bx("Tas", N, m - 0.56, m + 0.56, 0.89, 0.95, -0.02, 0.05, kar(R.mer[0], 0.8)); } }
    const n = K.length, c = [0, CD]; for (let i = 0; i < n; i++) { const a = K[i], b = K[(i + 1) % n]; Y("Ic").dort(M(a[0], F0, a[1]), M(b[0], F0, b[1]), M(c[0], F0, c[1]), M(c[0], F0, c[1]), [0, 0, 1, 0, 0.5, 1, 0.5, 1], T_(["#3a2320"])[0]); Y("Ic").dort(M(a[0], F1, a[1]), M(b[0], F1, b[1]), M(c[0], F1, c[1]), M(c[0], F1, c[1]), [0, 0, 1, 0, 0.5, 1, 0.5, 1], kar(R.ic, 0.8)); }
    // Duvar kalınlığı: kapı yanları
    for (const s of [-1, 1]) Y("Ic").dort(M(s * 0.76 + 0.06, 0.1, -0.36), M(s * 0.76 + 0.06, 0.1, -0.63), M(s * 0.76 + 0.06, 2.3, -0.63), M(s * 0.76 + 0.06, 2.3, -0.36), [0, 0, 1, 0, 1, 1, 0, 1], kar(R.ic, 0.8));
  }
  function taban() {
    // Açık renkli taş döşeme: önde şerit, sağda yüz boyunca alçalan kol
    const pl = 0.62, kes = (u, d) => u > -7 && u < 3.85 && d < 1 && d > -4 && sek(u, d) > -0.55 && !(u > 2.6 && d > 1.0 - (u - 2.6) * 0.8); for (let i = -12; i < 8; i++) for (let j = -7; j < 2; j++) { const a = i * pl, b = a + pl, c = j * pl * 0.62, d = c + pl * 0.62; if (!kes((a + b) / 2, (c + d) / 2)) continue; const e = 0.004, z = (u, v) => M(u, yer0(u, v), v); Y("Tas").dort(z(a + e, d - e), z(b - e, d - e), z(b - e, c + e), z(a + e, c + e), [a, c, b, c, b, d, a, d].map((v) => v * 0.7), kar(sec(R.mer), 0.94 + r() * 0.1)); const w = (u, v) => M(u, yer0(u, v) - 0.006, v); Y("Harc").dort(w(a, d), w(b, d), w(b, c), w(a, c), [0, 0, 1, 0, 1, 1, 0, 1], kar(R.der, 1.05)); }
    for (let i = 0; i < (cep ? 220 : 1100); i++) { const u = -9 + r() * 18, d = r() < 0.5 ? 1.2 + r() * 1.3 : -10 + r() * 11; if (sek(u, d) < 0.15 || dos(u, d) || (d > 1.1 && Math.abs(u) < 1.9)) continue; const p = Q(u, d); ot(Y("Ot"), [p[0], p[1], o.yer(p[0], p[1], S.ham(p[0], p[1])) - 0.01], 0.08 + r() * 0.16, r, R.ot, 6); }
  }
  return o;
}
