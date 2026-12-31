// AHİ MUHYİDDİN ZAVİYESİ (Tokat): traverten kesme taştan ön kütle, gri mermer çerçeveli türbe penceresi, ahşap dikmeler üstünde yükseltilmiş kiremit çatı; arkada moloz duvarlı bölüm.
// Dayanak: Commons'taki tek serbest fotoğraf. Kamera 0,3 piksel hatayla çözüldü; ön kütle (8,6 x 8,5 m, saçaklı 9,9 m) haritadaki izle tutuyor.
// Yön: soldaki yüksek yol, istinat duvarı ve apartmanlarla güney yüz olarak yerleştirildi (yaklaşık). Yapı kaydın noktasının 14 m doğusundadır.
// Yan ve arka yüzler, çatının arkası, içerisi ve çini mozaikli sağır pencereler fotoğrafta görünmüyor: yüzler sade, içi yok. Kitabeler okunmadığı için boş.
// Yerel eksen: (0,0) ön yüzün sağ köşesi, u sağa, d dışarı, h zeminden metre; yapı eksi u ve eksi d yönünde.
import { rasgele, doku } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { ayikla, T_ } from "./fatma-hanim-ortak.js";
import { kar, PI, aralikAc } from "./cimcime-ortak.js";
import { soMalzeme } from "./surici-orgu.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { kufekiM, kufekiT } from "./pasa-ortak.js";
import { yonV } from "./dort-turbe-ortak.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { cepheM, sarmal, kiremitYuz } from "./bulut-k-ortak.js";
import { mezarTakim } from "./bulut-k-mezar.js";
import { almasik, yuzN } from "./bulut-k-almasik.js";
import { molozTakim, kemerP } from "./bulut-k-moloz.js";
import { cali as cali30, turler as turler30 } from "./bulut-c-cevre.js";

const AZ = 199, O0 = [17.38, -3.85], W = 8.6, DB = -8.5, HT = 5.66, HC = 5.97, CO = 0.206, EO = 0.67, HE = 6.95, HR = 9.1, XC = -4.24;
const KU = 3.17, KD = -13.93, KB = -19, KL = -7.5, KH = 8.05; // arkadaki bölüm
const R = { tas: T_(["#c3bcac", "#cec8b9", "#b5ad9b", "#d6d0c1", "#bcb3a2", "#c8c0ae"]), kir: T_(["#ad9f88", "#b8a68c", "#a3967f"]), der: T_(["#8f887a"])[0], mer: T_(["#9ba1aa", "#a6acb4", "#9197a1", "#adb1b7"]), merA: T_(["#b9bcc0"])[0], kit: T_(["#d2cdbf"])[0], moloz: T_(["#b29a80", "#c2a98c", "#a08870", "#b8937a", "#a99278", "#c9b394"]), harc: T_(["#9c8870"])[0], kose: T_(["#c9c0b0", "#d3cbbb", "#bdb2a0"]), ahs: T_(["#3a261c", "#432d21", "#312018"]), bor: T_(["#43191a"])[0], kir2: T_(["#a65a3d", "#b56a4a", "#94503a", "#8a4b38", "#bd7a58"]), yer: T_(["#b89a78", "#c4a888", "#ab8d6c", "#bca184"]), kara: T_(["#151413"])[0], dem: T_(["#3d3d3e"])[0], bet: T_(["#8f8b83"])[0], ot: T_(["#4c7a34", "#5b8c3c", "#3f6b2c", "#6b9a48"]) };
const malz = (cep) => soMalzeme("amz", cep, 3101, (Y) => ({ amzTas: kufekiM(doku(Y(kufekiT(3103, 2.4)), { tam: true })), amzMermer: kufekiM(doku(Y(kufekiT(3107, 1)), { tam: true })), amzAhsap: Mt({ roughness: 0.8 }), amzDemir: Mt({ roughness: 0.6, metalness: 0.2 }), amzOt: Mt({ roughness: 0.95, side: 2 }) }));

export function ahiMuhyiddinZaviyesi(S) {
  const cep = !!S.cep, r = rasgele(3105), g = S.ham(12, -6) + 0.05, M = cepheM(O0, AZ, g), Q = M.q, ters = M.ters, Wp = (u, d, h) => M(u, h, d), dikMi = () => globalThis.innerWidth < globalThis.innerHeight * 0.8, kis = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, orta = Q(-4.3, -4), dg = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]], UV = [0, 0, 1, 0, 1, 1, 0, 1];
  const duvU = (d) => -10.7 + (d - 0.77) * 0.4385, W0 = 8, W1 = -16, HW = 1.88, yuk = (u, d) => u < duvU(d) - 0.25 && d < W0 + 0.5, yapi = (u, d, e = 0) => (u > -W - e && u < e && d < e && d > DB - e) || (u > KL - e && u < KU + e && d < KD + e && d > KB - e);
  const yolu = (u, d) => (d < 1.35 && d > -14 && u > duvU(d) && u < 0) || (u >= 0 && u < 1.35 && d < 1.35 && d > KD) || (u > -3.75 && u < -2.45 && d >= 1.35 && d < 9), pad = (u, d) => u > duvU(d) && u < 10 && d < 13 && d > -21;
  const o = {
    C: orta, g, W: (x, y, h) => [x, y, g + h], F: 0, T: (x, y) => [x, y], merkez: orta, yari: 8, on: yonV(AZ - 14), tepe: 8.4, alttan: 1, vakit: "ogle", hedefKay: [0, 0], engeller: [], insanOto: 0, icMalzeme: () => malz(cep), yama: { m: orta, y: 34 }, yayDar: [-3, 4],
    yer: (x, y, h) => { const [u, d] = ters(x, y), e = Math.max(u - 10, d - 13, -21 - d, 0), z = g - (yolu(u, d) ? 0.06 : 0) + (yuk(u, d) ? 1.5 * kis((duvU(d) - 0.25 - u) / 1.2) : 0), f = Math.max(e, u < duvU(d) ? (duvU(d) - u) - 3 : 0), q = kis(f / 11); return z + (h - z) * q; },
    serbest: (x, y) => { const [u, d] = ters(x, y); if (yapi(u, d, 0.35) || (d < W0 && Math.abs(u - duvU(d)) < 0.5)) return false; return undefined; },
    dolu: [[Q(-W, 0), Q(0, 0), Q(0, DB), Q(-W, DB)], [Q(KL, KD), Q(KU, KD), Q(KU, KB), Q(KL, KB)]], alan: [["cim", [Q(-8, 13), Q(10, 13), Q(10, -21), Q(-8, -21)]], ["zemin", [Q(-14.5, 1.35), Q(1.35, 1.35), Q(1.35, -14), Q(-17, -14)]], ["zemin", [Q(-3.75, 9), Q(-2.45, 9), Q(-2.45, 1.2), Q(-3.75, 1.2)]]],
    agac: [["cinar", ...Q(7.4, -15.5), 1.25, "ihlamur"], ["cinar", ...Q(5.8, -20), 1.5, "ihlamur"], ["cinar", ...Q(11, -10.5), 1.2, "ihlamur"], ["cinar", ...Q(12, -16), 1.4, "ihlamur"]], sil: (b) => { const [u, d] = ters(...b.m); return Math.hypot(u + 4.3, d + 4.3) < 4 || Math.hypot(b.m[0] - 14, b.m[1] - 17.7) < 3; }, yuru: [...Q(5.5, 11), ...Q(6.5, 2)]
  };
  o.bakisSec = () => { const k = dikMi(); o.bakis = { u: yonV(AZ - (k ? 10 : 14)), e: 0.06, d: k ? 25 : 16.5 }; }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [Wp(3, 11, 1.65), Wp(0.8, 8.2, 1.65)], bak: M(-4.2, 3, 0), ad: "Ahi Muhyiddin Zaviyesi", yazi: "Kaynağa göre 1317’de yapılan zaviyenin ortasında kubbeli bir sofa, güneyinde tonozlu bir eyvan, doğusunda ve batısında odalar vardır. Bu plan türünün bilinen en eski örneği sayılır. Yapının yönü ve arka bölümü yaklaşık çizildi." },
    { yol: [Wp(0.8, 8.2, 1.65), Wp(-3.1, 6, 1.65), Wp(-3.4, 3.8, 1.65)], bak: M(-4.24, 3, 0), ad: "Mermer pencere", yazi: "Gri mermer çerçevenin iki yanında ince sütunceler, üstünde sivri kemer ve iki yazı levhası vardır. Yazılar fotoğraftan okunamadığı için levhalar boş bırakıldı." },
    { yol: [Wp(-3.4, 3.8, 1.65), Wp(-4.1, 1.6, 1.7)], bak: M(-4.24, 2.2, -0.5), ad: "Türbe", yazi: "Kaynağa göre batıdaki türbe kubbelidir; sağır pencereleri firuze ve patlıcan moru çini mozaikle süslüdür. İçerinin fotoğrafı bulunmadığından ziyaret pencerede biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  const T = takim(S, "amz", { r, L: R.kir2, dz: R.der }), { Y, pano, yanlar, sec } = T, { bx } = almasik(S, T, { tas: R.tas, tugla: R.kir2, harc: R.der }), X = molozTakim(S, T, { on: "amz" }), Z = mezarTakim(S, "amz", M, T, r);
  o.yap = () => { turler30(S, o); const bos = (x, y) => { const [u, d] = ters(x, y); return yolu(u, d) || yapi(u, d, 0.1); }, agacsiz = (x, y) => { const [u, d] = ters(x, y); return yapi(u, d, 2) || (d > -9 && d < 24 && u > -14 && u < 14) || (d < W0 && Math.abs(u - duvU(d)) < 1.5); }; aralikAc(S, o, bos); if (S.serpistir) { const e = S.serpistir; S.serpistir = function (b) { const d = e.call(this, b); if (d.ot) d.ot = d.ot.filter(([x, y]) => !bos(x, y) && !pad(...ters(x, y))); if (d.cimen) d.cimen = d.cimen.filter(([x, y]) => !bos(x, y)).map((q) => (pad(...ters(q[0], q[1])) ? [q[0], q[1], q[2] * 0.35, ...q.slice(3)] : q)); return d; }; } ayikla(S, o, (x, y) => !agacsiz(x, y)); govde(); pencere(); cati(); arka(); cevre(); cevre30Yap(); };
  function cevre30Yap() { // 30. tur: fotoğraftaki çevre
    const K30 = { ...o, P: Q, ab: ters, g }, kahve = T_(["#4f453c", "#5c5147", "#43392f"]);
    cali30(S, K30, "amzOt", 5.2, -9.5, -0.1, [1.3, 1.6, 2.6], T_(["#2f4a26", "#3a5a2e", "#263d1f"]), r, 3000);
  }
  const F = (s, h, k = 0) => M(s, h, k), sira = [0.33, 0.36, 0.38, 0.34, 0.4, 0.36, 0.33, 0.37, 0.35, 0.38];
  const P0 = [-5.655, -2.9, 1.19, 4.89]; // mermer çerçevenin dışı
  function govde() {
    const K = [[-W, 0], [0, 0], [0, DB], [-W, DB]]; for (let i = 0; i < 4; i++) { const N = i ? yuzN(M, K[i], K[(i + 1) % 4]) : F, a = i ? 0 : -W, b = i ? N.l : 0; X.kesme(N, { P: dg(a, b, -0.4, HT), delik: i ? [] : [dg(...P0)], sira: [0.42, ...sira], harc: R.der, en: [0.3, 0.72], ara: 0.0045, renk: (s, h) => (h < 0.9 && r() < 0.6 ? sec(R.kir) : sec(R.tas)) });
      // Travertenin gözenekleri
      if (i < 2) for (let n = 0; n < (cep ? 250 : 1100); n++) { const s = a + 0.1 + r() * (b - a - 0.2), h = 0.1 + r() * (HT - 0.2), w = 0.01 + r() * r() * 0.05, y = 0.003 + r() * 0.008; if (!i && s > P0[0] - 0.08 && s < P0[1] + 0.05 && h > P0[2] - 0.03 && h < P0[3] + 0.08) continue; pano("amzKara", N, [[s - w, h], [s, h - y], [s + w, h + y * 0.3], [s, h + y]], 0.004, kar(r() < 0.5 ? R.kir[2] : R.der, 1.35)); }
      // Taş saçak silmesi
      const pr = [[0, HT], [0.03, HT + 0.02], [0.045, HT + 0.07], [0.1, HT + 0.1], [0.17, HT + 0.17], [CO, HT + 0.22], [CO, HC]], c = kar(R.tas[1], 0.9), p = K[i], q = K[(i + 1) % 4], ex = (v, e) => [v[0] < -1 ? v[0] - e : v[0] + e, v[1] > -1 ? v[1] + e : v[1] - e]; for (let j = 1; j < pr.length; j++) { const [e0, h0] = pr[j - 1], [e1, h1] = pr[j], a0 = ex(p, e0), b0 = ex(q, e0), a1 = ex(p, e1), b1 = ex(q, e1), l = 8.6; Y("Tas").dort(M(a0[0], h0, a0[1]), M(b0[0], h0, b0[1]), M(b1[0], h1, b1[1]), M(a1[0], h1, a1[1]), [0, h0, l * 0.5, h0, l * 0.5, h1, 0, h1], kar(c, j % 2 ? 1 : 0.92)); } }
    Y("Tas").dort(M(-W - CO, HC, CO), M(CO, HC, CO), M(CO, HC, DB - CO), M(-W - CO, HC, DB - CO), [0, 0, 4, 0, 4, 4, 0, 4], kar(R.tas[2], 0.8));
  }
  function pencere() {
    const [a, b, c, d] = P0, w = 0.79, KM = kemerP(XC, w, c, 3.47, 0.7, 26), ND = -0.36, ha = c + 0.0; void ha; const blk = (N, P, D, k, en) => X.kesme(N, { P, delik: D, sira: [0.42, 0.36, 0.44, 0.4, 0.38], harc: kar(R.der, 0.85), en: en || [0.35, 0.8], k, ad: "Mermer", ara: 0.003, renk: () => sec(R.mer) });
    // Üç kademeli çerçeve ve kemerli yüz
    const D1 = [a + 0.165, b - 0.12, c + 0.1, 4.7], D2 = [a + 0.385, b - 0.3, c + 0.1, 4.515]; blk(F, dg(a, b, c, d), [dg(...D1)], 0.012, [0.5, 1.1]); yanlar("amzMermer", F, [...dg(...D1), [D1[0], D1[2]]].reverse(), 0.012, -0.04, kar(R.mer[2], 0.7)); blk(F, dg(...D1), [dg(...D2)], -0.03, [0.5, 1.1]); yanlar("amzMermer", F, [...dg(...D2), [D2[0], D2[2]]].reverse(), -0.03, -0.075, kar(R.mer[2], 0.65)); blk(F, dg(...D2), [KM], -0.07);
    // Kemer taşları ve kilit taşı
    { const I = kemerP(XC, w, 3.3, 3.47, 0.7, 14).slice(2), O = kemerP(XC, w + 0.27, 3.3, 3.47, 0.98, 14).slice(2); for (let i = 0; i + 2 < I.length; i += 2) { const kl = i === 6, P = [I[i], I[i + 1], I[i + 2], O[i + 2], O[i + 1], O[i]]; pano("amzMermer", F, P.map(([s, h]) => { const m = P.reduce((t, p) => [t[0] + p[0] / 6, t[1] + p[1] / 6], [0, 0]); return [m[0] + (s - m[0]) * 0.985, m[1] + (h - m[1]) * 0.99]; }), -0.062, kl ? R.kit : kar(sec(R.mer), 0.97), (s, h) => [s * 0.6, h * 0.6]); } const KT = [[XC - 0.17, 4.13], [XC + 0.17, 4.13], [XC + 0.21, 4.49], [XC - 0.21, 4.49]]; pano("amzMermer", F, KT, -0.055, kar(R.kit, 0.95), (s, h) => [s * 0.6, h * 0.6]); yanlar("amzMermer", F, [...KT, KT[0]].reverse(), -0.055, -0.07, kar(R.mer[2], 0.7)); }
    // Üstteki ince taş çıkıntı ve eşik
    bx("Tas", F, a - 0.03, b + 0.03, d, d + 0.05, 0, 0.055, R.kir[0]); bx("Mermer", F, a + 0.02, b - 0.02, c - 0.02, c + 0.1, -0.1, 0.02, R.mer[1]);
    // Niş: yan yüzler, arka duvar
    yanlar("amzMermer", F, [...KM, KM[0]].reverse(), -0.07, ND, kar(R.mer[0], 0.9)); const G = (s, h, k = 0) => F(s, h, ND + k), WP = [XC - 0.53, XC + 0.53, 1.4, 2.97]; blk(G, dg(XC - w - 0.02, XC + w + 0.02, c, 4.2), [dg(...WP)], 0); bx("Mermer", G, XC - w, XC + w, 2.98, 3.31, 0, 0.012, R.mer[1]); bx("Mermer", G, WP[0] - 0.05, WP[1] + 0.05, 1.2, 1.4, -0.1, 0.05, R.mer[3]);
    // Alt kuşak: okunmayan yazı yerine kıvrım dal; üst levha boş
    { const x0 = XC - 0.45, n = 6, p = 0.9 / n, hm = 3.145; for (let i = 0; i < n; i++) { const L = sarmal(x0 + (i + 0.5) * p, hm, 0.055, i % 2 ? PI : 0, 1.2, i % 2 ? -1 : 1, 18); for (let j = 1; j < L.length; j++) cubuk(S, "amzMermer", G(...L[j - 1], 0.014), G(...L[j], 0.014), 0.006, kar(R.mer[3], 1.05), 4); } for (const h of [3.045, 3.245]) bx("Mermer", G, x0, x0 + 0.9, h, h + 0.008, 0.012, 0.018, R.mer[3]); }
    bx("Mermer", G, XC - 0.39, XC + 0.37, 3.34, 3.93, 0, 0.02, R.kit); for (const [p, q, e, f] of [[-0.39, 0.37, 3.34, 3.36], [-0.39, 0.37, 3.91, 3.93], [-0.39, -0.37, 3.34, 3.93], [0.35, 0.37, 3.34, 3.93], [-0.37, 0.35, 3.625, 3.635]]) bx("Mermer", G, XC + p, XC + q, e, f, 0.02, 0.03, kar(R.kit, 0.92));
    // Pencere boşluğu, camlı doğrama, lokmalı parmaklık
    const E = dg(...WP); yanlar("amzMermer", G, [...E, E[0]].reverse(), 0, -0.42, kar(R.mer[2], 0.7)); pano("amzCam", G, E, -0.42, R.kara); for (const [p, q, e, f] of [[WP[0], WP[0] + 0.06, 1.4, 2.97], [WP[1] - 0.06, WP[1], 1.4, 2.97], [XC - 0.05, XC + 0.05, 1.4, 2.97], [WP[0], WP[1], 1.4, 1.47], [WP[0], WP[1], 2.42, 2.48], [WP[0], WP[1], 2.9, 2.97]]) bx("Ahsap", G, p, q, e, f, -0.42, -0.36, R.bor);
    for (let i = 0; i < 3; i++) cubuk(S, "amzDemir", G(XC - 0.24 + i * 0.262, 1.4, -0.06), G(XC - 0.24 + i * 0.262, 2.97, -0.06), 0.012, R.dem, 6); for (let j = 0; j < 5; j++) { const h = 1.67 + j * 0.265; cubuk(S, "amzDemir", G(WP[0], h, -0.06), G(WP[1], h, -0.06), 0.012, R.dem, 6); for (let i = 0; i < 3; i++) { const p = G(XC - 0.24 + i * 0.262, h, -0.06); S.torna("amzDemir", [p[0], p[1]], [[0.002, p[2] - 0.028], [0.024, p[2] - 0.01], [0.024, p[2] + 0.01], [0.002, p[2] + 0.028]], 8, R.dem); } }
    // Köşe sütunceleri
    for (const s of [-1, 1]) { const u = XC + s * 0.875, k = -0.03; Z.sil("Mermer", u, k, [[0.17, 1.21], [0.18, 1.28], [0.15, 1.4], [0.11, 1.5], [0.13, 1.53], [0.13, 1.57], [0.095, 1.6], [0.085, 1.64], [0.085, 2.74], [0.105, 2.77], [0.115, 2.8], [0.1, 2.84], [0.105, 2.9], [0.13, 3.0], [0.165, 3.08]], R.merA, 18); Z.blok("Mermer", u - 0.175, u + 0.175, k - 0.15, k + 0.15, 3.08, 3.14, R.merA); }
  }
  function cati() {
    const x0 = -W - EO, x1 = EO, y0 = EO, y1 = DB - EO, tp = [-W / 2, DB / 2], K = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
    // Dikmeler, payandalar, kirişler
    const us = [-W + 0.05, -6.62, -4.76, -2.48, -0.2], ds = [-0.35, -2.6, -4.5, -6.4, DB + 0.35], dk = (u, d) => Z.blok("Ahsap", u - 0.06, u + 0.06, d - 0.06, d + 0.06, HC, HE - 0.1, sec(R.ahs)); for (const u of us) for (const d of [-0.35, DB + 0.35]) { dk(u, d); for (const s of [-1, 1]) { const v = u + s * 0.5; if (v > -W && v < 0) cubuk(S, "amzAhsap", M(u + s * 0.05, HC + 0.12, d), M(v, HE - 0.12, d), 0.04, R.ahs[1], 5); } } for (const d of ds.slice(1, -1)) for (const u of [us[0], us[4]]) dk(u, d); for (const d of [-0.35, DB + 0.35]) Z.blok("Ahsap", -W, 0, d - 0.07, d + 0.07, HE - 0.2, HE - 0.08, R.ahs[0]); for (const u of [us[0], us[4]]) Z.blok("Ahsap", u - 0.07, u + 0.07, DB + 0.3, -0.3, HE - 0.2, HE - 0.08, R.ahs[0]);
    Y("Ahsap").dort(M(x0, HE - 0.08, y1), M(x1, HE - 0.08, y1), M(x1, HE - 0.08, y0), M(x0, HE - 0.08, y0), UV, kar(R.ahs[2], 0.8)); for (let i = 0; i <= 22; i++) { const u = x0 + 0.1 + ((x1 - x0 - 0.2) * i) / 22; for (const [p, q] of [[y0 - 0.02, -0.4], [DB + 0.4, y1 + 0.02]]) Z.blok("Ahsap", u - 0.035, u + 0.035, q, p, HE - 0.15, HE - 0.08, R.ahs[i % 3]); } for (let i = 1; i < 21; i++) { const d = y1 + 0.1 + ((y0 - y1 - 0.2) * i) / 21; for (const [p, q] of [[x0 + 0.02, -W + 0.1], [-0.1, x1 - 0.02]]) Z.blok("Ahsap", p, q, d - 0.035, d + 0.035, HE - 0.15, HE - 0.08, R.ahs[i % 3]); }
    // Bordo alın tahtası, oluk, kiremit
    for (let i = 0; i < 4; i++) { const a = K[i], b = K[(i + 1) % 4], N = yuzN(M, a, b); bx("Ahsap", N, 0, N.l, HE - 0.13, HE + 0.05, -0.05, 0.02, R.bor); bx("Ahsap", N, -0.04, N.l + 0.04, HE + 0.0, HE + 0.05, 0.02, 0.08, kar(R.bor, 0.9)); const A3 = M(a[0], HE + 0.05, a[1]), B3 = M(b[0], HE + 0.05, b[1]), C3 = M(tp[0], HR, tp[1]); kiremitYuz(S, "amzKiremit", A3, B3, C3, C3, R.kir2, r, { en: 0.215, q: 0.06 }); cubuk(S, "amzKiremit", A3, C3, 0.09, R.kir2[2], 7); }
    // Sağ köşede yağmur borusu
    { const L = [[EO - 0.06, HE - 0.02, 0.1], [EO - 0.06, 6.3, 0.1], [CO + 0.1, 6.0, 0.02], [CO + 0.08, 5.6, 0.02], [0.1, 5.4, -0.04], [0.1, 0.25, -0.04]]; for (let i = 1; i < L.length; i++) cubuk(S, "amzAhsap", M(...L[i - 1]), M(...L[i]), 0.05, R.bor, 8); for (const h of [1.5, 3.2, 4.8]) Z.blok("Ahsap", 0, 0.16, -0.1, 0.02, h, h + 0.04, kar(R.bor, 0.8)); }
  }
  function arka() {
    const K = [[KL, KD], [KU, KD], [KU, KB], [KL, KB]]; for (let i = 0; i < 4; i++) { const N = yuzN(M, K[i], K[(i + 1) % 4]), l = N.l, x = KU - KL, sag = i === 0, P = sag ? [[-KL - 0.9, 1.41], [-KL + 0.13, 1.41], [-KL + 0.13, 3.3], [-KL - 0.9, 3.3]] : null; X.duvar(N, { P: dg(0, sag ? l - 0.28 : l, -0.4, KH), delik: P ? [P] : [], tas: R.moloz, tugla: R.kir2, harc: R.harc, boy: [0.14, 0.27], en: [0.16, 0.42] }); void x;
      if (sag) { let h = -0.4, j = 0; while (h < KH - 0.05) { const q = Math.min(KH - h, 0.3 + r() * 0.1), w = j % 2 ? 0.34 : 0.62; X.kesme((s, y, k = 0) => N(s, y, k + 0.012), { P: dg(l - w, l, h, h + q), sira: [q], harc: R.der, en: [0.7, 0.8], renk: () => sec(R.kose) }); h += q; j++; } yanlar("amzTas", N, [...P, P[0]].reverse(), 0, -0.4, kar(R.harc, 0.8)); pano("amzCam", N, P, -0.4, R.kara); for (let v = 1; v < 4; v++) cubuk(S, "amzDemir", N(P[0][0] + v * 0.2575, 1.41, -0.1), N(P[0][0] + v * 0.2575, 3.3, -0.1), 0.012, R.dem, 5); for (let v = 1; v < 7; v++) cubuk(S, "amzDemir", N(P[0][0], 1.41 + v * 0.27, -0.1), N(P[1][0], 1.41 + v * 0.27, -0.1), 0.012, R.dem, 5); }
      bx("Beton", N, -0.2, l + 0.2, KH, KH + 0.09, -0.1, 0.12, R.bet); bx("Beton", N, -0.28, l + 0.28, KH + 0.09, KH + 0.24, -0.1, 0.2, kar(R.bet, 0.85)); }
    Y("Beton").dort(M(KL - 0.2, KH + 0.24, KD + 0.2), M(KU + 0.2, KH + 0.24, KD + 0.2), M(KU + 0.2, KH + 0.24, KB - 0.2), M(KL - 0.2, KH + 0.24, KB - 0.2), UV, R.bet);
    // Arka bahçe duvarı
    const N = yuzN(M, [KU, -20.5], [9.5, -17]); X.duvar(N, { P: dg(0, N.l, -0.6, 1.9), tas: R.moloz, tugla: R.kir2, harc: R.harc, boy: [0.16, 0.3], en: [0.2, 0.5] }); bx("Beton", N, 0, N.l, 1.9, 1.98, -0.3, 0.05, R.bet);
  }
  function cevre() {
    // Pişmiş toprak renkli döşeme
    const e = 0.005, a = 0.42, b = 0.3; for (let i = -42; i < 5; i++) for (let j = -48; j < 32; j++) { const u = i * a, d = j * b, m = [u + a / 2, d + b / 2]; if (!yolu(...m) || yapi(m[0], m[1], -0.25) || (d > 1.3 && (u < -3.8 || u > -2.5))) continue; if (d < DB - 0.3 && u < -1 && d < -13.6) continue; Y("Beton").dort(M(u + e, 0, d + b - e), M(u + a - e, 0, d + b - e), M(u + a - e, 0, d + e), M(u + e, 0, d + e), [u, d, u + a, d, u + a, d + b, u, d + b].map((v) => v * 0.4), kar(sec(R.yer), 0.92 + r() * 0.14)); Y("Harc").dort(M(u, -0.006, d + b), M(u + a, -0.006, d + b), M(u + a, -0.006, d), M(u, -0.006, d), UV, kar(R.harc, 0.8)); }
    // Solda istinat duvarı ve korkuluk
    { const N = yuzN(M, [duvU(W1), W1], [duvU(W0), W0]), l = N.l; X.duvar(N, { P: dg(0, l, -0.6, HW - 0.08), tas: R.moloz, tugla: R.kir2, harc: R.harc, boy: [0.14, 0.28], en: [0.2, 0.5] }); bx("Beton", N, 0, l, HW - 0.08, HW, -0.42, 0.05, R.bet); X.duvar((s, h, k = 0) => N(l - s, h, -0.38 - k), { P: dg(0, l, 0.8, HW - 0.08), tas: R.moloz, tugla: R.kir2, harc: R.harc, boy: [0.2, 0.3], en: [0.3, 0.6] }); { const E = yuzN(M, [duvU(W0), W0], [duvU(W0) - 0.4, W0 + 0.02]); X.duvar(E, { P: dg(0, E.l, -0.6, HW - 0.08), tas: R.moloz, tugla: R.kir2, harc: R.harc }); } for (const h of [0.12, 0.72]) cubuk(S, "amzDemir", N(0, HW + h, -0.18), N(l, HW + h, -0.18), 0.022, R.kara, 5); for (let s = 0.05; s < l; s += cep ? 0.3 : 0.14) { const dr = Math.round(s / 0.14) % 14 === 0; cubuk(S, "amzDemir", N(s, HW, -0.18), N(s, HW + (dr ? 0.82 : 0.72), -0.18), dr ? 0.03 : 0.009, R.kara, 5); } }
    for (let i = 0; i < (cep ? 700 : 3600); i++) { const f = r() < 0.6, u = f ? -9 + r() * 14 : 1.3 + r() * 8, d = f ? 1.3 + r() * 5 : -13.5 + r() * 16; if (yolu(u, d) || yapi(u, d, 0.1) || (d < W0 && u < duvU(d) + 0.2)) continue; ot(Y("Ot"), M(u, -0.01, d), 0.07 + r() * 0.13, r, R.ot, 5); }
  }
  return o;
}
