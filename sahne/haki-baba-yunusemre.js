// HAKİ BABA KABRİ (Manisa, Yunusemre): ak badanalı büyük seki, taneli mozaik kapak, ortasında otlu toprak; çevresi traverten döşeli avlu.
// Dayanak: Commons'taki tek fotoğraf (Canercangul). Kamera sekinin iki yüzünden çözüldü (sapma en çok 6 piksel); boylar göz yüksekliğine göredir, yaklaşıktır.
// Yer ve yön: haritadaki nokta ve iz kullanıldı, yaklaşıktır. Uzun kenar izdeki yöndedir; fotoğrafta arkada yükselen basamaklı yamaç güneybatıda olduğundan levhalı dar yüz kuzeydoğuya konur.
// Tahminler: sekinin arka ve sol yüzü, parmaklığın gerisindeki setler. Avlu kenarındaki uzun yazılı levha okunmadığı için boş bırakıldı; sarı levhanın yazısı da çizilmedi.
// Yerel eksen: levhalı yüzle uzun yüzün köşesi; u bakanın sağı, d bakana doğru, h döşemeden.
import { yum } from "./bursa-ortak.js";
import { kar, PI } from "./cimcime-ortak.js";
import { eksen, sahneO, takimla, yaprakla, cimen } from "./sahabe-ortak.js";
import { agacEkle, arac } from "./bulut-b-ortak.js";
import { D4 } from "./vezir-ortak.js";
import { kutuK, cub } from "./bulut-b9-ortak.js";
import { yatay } from "./bulut-b10-ortak.js";
import { hkbMalzeme, R, MO } from "./haki-baba-yunusemre-doku.js";
import { cevre30, YES } from "./cevre30.js";

const AZ = 61, W = 2.96, L = 5.55, H = 1.02, T = 0.066, K = 0.036, UF = -4.5, DB = -10.2, UR = 5.2, DO = 7.4;
export function hakiBaba(S) {
  const X = eksen(S, [1.706, 2.638], AZ, [10, 10], 0.0), { P: PP, ab, W: I, g } = X, cep = !!S.cep, avlu = (a, b, k = 0) => a > UF - k && a < UR + k && b < DO + k && b > DB - k;
  const o = sahneO(S, X, {
    yari: 3.2, tepe: 1.6, vakit: "sabah", icMalzeme: () => hkbMalzeme(S.cep), icKat: g, merkez: PP(-W / 2, -L / 2), hedefKay: [0, 0], bakisAyar: { u: 0.62, e: 0.2, d: 7.6, dik: { s: 0.5, e: 0.24, d: 9.6 } }, alttan: 1, yayDar: [-2, 4], yama: { m: PP(0, -2), y: 26 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, UF - 0.3 - a, a - UR - 0.5), Math.max(0, DB - 0.2 - b, b - DO - 0.5)); return g - 0.06 + (h - g + 0.06) * yum(0.2, 7, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (avlu(a, b, 0.4)) return false; return a > -9 && a < 9 && b > -14 && b < 13 ? true : undefined; }, dolu: [X.Q(-W, 0, -L, 0)], sil: (q) => { const [a, b] = ab(...q.m); return avlu(a, b); }, alan: [], agac: [], yuru: [...PP(2.5, 3), ...PP(2.2, -4)]
  });
  o.ziyaret = () => [
    { yol: [I(3.4, 4.2, 1.8), I(2.0, 2.9, 1.68)], bak: I(-0.9, -0.9, 0.75), ad: "Haki Baba Kabri", yazi: "Kaynağa göre Haki Baba, Manisa’nın Saruhanoğulları’na geçmesinde payı olan dervişlerdendir; adını taşıyan mescidi 14. yüzyılda yaptırdığı kabul edilir. Kabir ak badanalı geniş bir sekidir, ortasında otlu toprak vardır. Yeri ve yönü yaklaşık, görünmeyen arka yüzleri sade çizildi." },
    { yol: [I(0.6, 2.4, 1.62), I(-0.35, 1.75, 1.45)], bak: I(-0.62, 0, 0.7), ad: "Levha", yazi: "Dar yüzdeki mermer levhada besmelenin altında “Haki Baba Sultan, ruhuna Fâtiha” yazar. Solundaki küçük eski levha da aynı adı taşır. Sarı levhanın yazısı fotoğrafta okunamadığı için boş bırakıldı. Fâtiha burada okunur." }
  ];
  o.insan = () => []; takimla(S, "hkb", o, R.tas, R.derz, 23003); const T_ = arac(S, o, "hkb"), { r, pano, yanlar, kutu, kure } = T_, b1 = [1, 1, 1], kt = kutuK(S, I), ust = yatay(T_, I), d1 = "hkbDuz", d2 = "hkbYag", F = (x, h, z = 0) => I(x, z, h), sv = (x, h) => [x / 2.5, h / 2.5];
  function seki() {
    const N = [[F, -W, 0], [(x, h, z = 0) => I(z, -x, h), 0, L], [(x, h, z = 0) => I(-x, -L - z, h), 0, W], [(x, h, z = 0) => I(-W - z, x, h), -L, 0]]; for (const [M, a, b] of N) { pano("hkbBadana", M, D4(a, b, 0.09, H - T), 0, R.ak, sv); kutu("hkbKufeki", M, (a + b) / 2, -0.05, b - a + 0.04, 0.14, -0.05, 0.022, kar(R.supur, 1.3)); }
    // Kapak: ak pervaz, üstü taneli mozaik, ortası açık
    const k = K, i0 = [-W + 0.68, -0.72], j0 = [-L + 0.55, -0.72]; for (const [u0, u1, d0, d1] of [[-W - k, k, j0[1], k], [-W - k, k, -L - k, j0[0]], [-W - k, i0[0], j0[0], j0[1]], [i0[1], k, j0[0], j0[1]]]) { kt("hkbBadana", u0, u1, d0, d1, H - T, H - 0.004, R.ak, 2.5); ust("hkbMozaik", [[u0, d0], [u1, d0], [u1, d1], [u0, d1]], H, kar(R.mozaik, 1.25), 1.2); } ust(d1, [[-W - k, -L - k], [k, -L - k], [k, k], [-W - k, k]], H - T, kar(R.ak, 0.6), 1, true);
    ust(d1, [[i0[0], j0[0]], [i0[1], j0[0]], [i0[1], j0[1]], [i0[0], j0[1]]], H - 0.05, R.toprak, 1);
    cimen(S, "hkbYaprak", (a, b, h) => I(a, b, h), 1500, (z) => { const a = i0[0] + 0.05 + z() * (i0[1] - i0[0] - 0.1), b = j0[0] + 0.05 + z() * (j0[1] - j0[0] - 0.1); return a < -1.5 && b > -1.9 ? null : [a, b, H - 0.05]; }, r, R.ot, [0.08, 0.2]);
    // İnce dallı çalı: yakın sol köşede
    { const u = -1.95, d = -1.3, n = cep ? 26 : 60; for (let i = 0; i < n; i++) { const f = r() * PI * 2, e = 0.15 + r() * 0.55, h = 0.55 + r() * 0.6, q = [u + Math.cos(f) * e * 0.35, d + Math.sin(f) * e * 0.35, H + h * 0.5], p = [u + Math.cos(f) * e, d + Math.sin(f) * e, H - 0.05 + h * (1 - e * 0.25)]; cub(S, "hkbYaprak", I, [u, d, H - 0.05], q, 0.006, [0.14, 0.11, 0.07], 4); cub(S, "hkbYaprak", I, q, p, 0.004, [0.13, 0.13, 0.07], 4); yaprakla(S, "hkbYaprak", (z) => { const t = z(), v = z() * 6.283; return [I(q[0] + (p[0] - q[0]) * t, q[1] + (p[1] - q[1]) * t, q[2] + (p[2] - q[2]) * t), [Math.cos(v), Math.sin(v)]]; }, 34, r, R.cali, 0.028, true); } }
    // Levhalar
    const lev = (ad, x0, x1, h0, h1, c) => { kutu(d1, F, (x0 + x1) / 2, h0, x1 - x0, h1 - h0, 0, 0.018, kar(c, 0.85)); if (ad) pano(ad, F, D4(x0, x1, h0, h1), 0.02, [0.92, 0.92, 0.92], (x, h) => [(x - x0) / (x1 - x0), (h - h0) / (h1 - h0)]); else pano(d2, F, D4(x0, x1, h0, h1), 0.02, c); }; lev("hkbLevhaA", -0.77, -0.135, 0.505, 0.935, [0.6, 0.6, 0.58]); lev("hkbLevhaB", -1.82, -1.5, 0.46, 0.69, [0.6, 0.6, 0.58]); lev(null, -1.5, -1.3, 0.64, 0.945, R.sari); for (const x of [-1.47, -1.33]) kure(d2, F, x, 0.92, 0.022, 0.008, [0.3, 0.2, 0.05], 6); }
  const fener = (u, d, h0, h1) => { const c = R.siyah, p = PP(u, d), y = g + h0; S.torna(d2, p, [[0.1, y], [0.1, y + 0.05], [0.055, y + 0.1], [0.05, y + 0.3], [0.036, y + 0.36], [0.036, g + h1 - 0.42], [0.06, g + h1 - 0.4], [0.05, g + h1 - 0.36]], 10, c); S.torna(d2, p, [[0.06, g + h1 - 0.36], [0.115, g + h1 - 0.14]], 6, R.cam); S.torna(d2, p, [[0.15, g + h1 - 0.14], [0.15, g + h1 - 0.12], [0.07, g + h1 - 0.05], [0.02, g + h1 - 0.03], [0.02, g + h1], [0.001, g + h1 + 0.01]], 12, c); };
  function cevre() {
    // Döşeme ve çevresindeki moloz duvarlar
    ust("hkbTra", [[UF, DB], [UR, DB], [UR, DO], [UF, DO]], 0, R.tra, 2.4);
    const duvar = (u0, u1, d0, d1, h) => { kt("hkbMoloz", u0, u1, d0, d1, -0.6, h - 0.09, R.tasD, MO[0]); kt("hkbMozaik", u0 - 0.05, u1 + 0.05, d0 - 0.05, d1 + 0.05, h - 0.09, h, kar(R.mozaik, 1.35), 1.2); }; duvar(-2.35, UR, DB - 0.3, DB, 1.2); duvar(UF - 0.2, -2.35, DB - 0.36, DB + 0.05, 2.05); kt("hkbKufeki", UF, UR, DB, DB + 0.05, -0.05, 0.1, R.supur, 2);
    // Solda ak ayaklar, aralarında siyah parmaklık; ikinci ve dördüncü ayak arasında yukarı çıkan basamak
    const ay = (d, h = 2.0, e = 0.24) => { kt("hkbBadana", UF - e, UF + e, d - e, d + e, -0.05, h - 0.07, R.ak, 2.5); kt("hkbMozaik", UF - e - 0.05, UF + e + 0.05, d - e - 0.05, d + e + 0.05, h - 0.07, h, kar(R.mozaik, 1.2), 1.2); }, D = [2.6, -0.4, -3.1, -5.4, -7.9]; D.forEach((d) => ay(d)); kt("hkbBadana", UF - 0.18, UF + 0.18, -5.4, DO, -0.05, 0.86, R.ak, 2.5); kt("hkbMozaik", UF - 0.22, UF + 0.22, -5.4, DO, 0.86, 0.92, kar(R.mozaik, 1.2), 1.2); const M = (x, h, z = 0) => I(UF + z, x, h); for (const [a, b] of [[-0.16, 2.36], [-2.86, -0.64], [-5.16, -3.34], [2.84, DO]]) { for (const h of [1.05, 1.78]) kutu(d2, M, (a + b) / 2, h, b - a, 0.03, -0.012, 0.012, R.siyah); const n = Math.round((b - a) / 0.17); for (let i = 1; i < n; i++) kutu(d2, M, a + ((b - a) * i) / n, 0.92, 0.018, 0.95, -0.009, 0.009, R.siyah); }
    for (let i = 0; i < 7; i++) kt("hkbKufeki", UF - 0.3 - (i + 1) * 0.36, UF - 0.3 - i * 0.36, -7.66, -5.64, -0.3, 0.17 * (i + 1), kar(R.supur, 1.35), 2); kt("hkbTra", UF - 0.3, UF, -7.66, -5.64, -0.05, 0.012, R.tra, 2.4); for (const d of [-7.9, -5.4]) kt("hkbMoloz", UF - 3.1, UF - 0.24, d - 0.18, d + 0.18, -0.4, 1.75, R.tasD, MO[0]);
    // Parmaklığın gerisinde iki kademeli set
    kt("hkbMoloz", UF - 1.5, UF - 1.2, -5.2, 5, -0.4, 1.35, R.tasD, MO[0]); kt("hkbMoloz", UF - 3.0, UF - 2.7, -5.2, 5, -0.4, 2.3, R.tasD, MO[0]); ust("hkbDuz", [[UF - 2.7, -5.2], [UF - 1.5, -5.2], [UF - 1.5, 5], [UF - 2.7, 5]], 1.3, R.toprak, 2); ust("hkbDuz", [[UF - 1.2, -5.2], [UF - 0.18, -5.2], [UF - 0.18, 5], [UF - 1.2, 5]], 0.86, R.toprak, 2);
    // Avlu kenarındaki yazılı levha: okunmadığı için boş
    kutu(d1, M, 0.25, 0.95, 0.75, 0.85, 0.2, 0.23, [0.62, 0.62, 0.6]); fener(UF + 0.35, -1.15, 0, 2.7); fener(-2.05, DB + 0.28, 0, 2.75);
    // Duvarın ve setin gerisindeki sık yeşillik
    for (const [u, d, q, h] of [[-4.6, -11.6, 0.9, 2.6], [-2.8, -11.5, 0.85, 2.2], [-1.0, -11.6, 0.9, 1.9], [0.8, -11.5, 0.9, 2.1], [2.6, -11.6, 0.9, 1.8], [4.4, -11.5, 0.85, 2.0], [-8.0, -3.2, 0.9, 3.2], [-8.0, 1.2, 0.9, 3.4]]) yaprakla(S, "hkbYaprak", (z) => { const t = z() * 6.283, f = Math.acos(1 - 1.8 * z()), e = q * (0.8 + 0.3 * z()); return [I(u + Math.cos(t) * Math.sin(f) * e, d + Math.sin(t) * Math.sin(f) * e * 0.75, h * 0.5 + Math.cos(f) * h * 0.5 * (0.8 + 0.3 * z())), [Math.cos(t), Math.sin(t)]]; }, 1300, r, R.defne, 0.11, true);
    // Ak kenarlı çiçeklik ve defne kümesi
    kt("hkbBadana", UF + 0.18, -1.0, 0.78, 0.9, -0.05, 0.14, R.ak, 2.5); kt("hkbBadana", -1.12, -1.0, 0.9, 3.4, -0.05, 0.14, R.ak, 2.5); ust("hkbDuz", [[UF + 0.18, 0.9], [-1.12, 0.9], [-1.12, 3.4], [UF + 0.18, 3.4]], 0.09, R.toprak, 2);
    for (const [u, d, q, h] of [[-2.9, 1.55, 0.5, 1.05], [-3.8, 2.5, 0.5, 1.3]]) { yaprakla(S, "hkbYaprak", (z) => { const t = z() * 6.283, v = z(), f = Math.acos(1 - 1.7 * v), e = q * (0.75 + 0.28 * z()); return [I(u + Math.cos(t) * Math.sin(f) * e, d + Math.sin(t) * Math.sin(f) * e, 0.12 + h * 0.5 + Math.cos(f) * h * 0.5 * (0.85 + 0.2 * z())), [Math.cos(t), Math.sin(t)]]; }, 1500, r, R.defne, 0.075, true); for (let i = 0; i < 7; i++) { const t = r() * 6.283; cub(S, "hkbYaprak", I, [u, d, 0.08], [u + Math.cos(t) * q * 0.6, d + Math.sin(t) * q * 0.6, h * 0.8], 0.012, [0.13, 0.1, 0.07], 5); } } }
  o.yap = () => { seki(); cevre(); agacEkle(S, [["ihlamur", ...PP(-8.8, -0.6), 0.95], ["karacam", ...PP(-9.6, -4.6), 0.85], ["ihlamur", ...PP(-9.2, -9.4), 1.05], ["ihlamur", ...PP(-5.6, -13), 1.05], ["ihlamur", ...PP(-1.8, -14.2), 0.95], ["ihlamur", ...PP(2.0, -13.4), 1.0], ["karacam", ...PP(5.8, -13.2), 0.8], ["ihlamur", ...PP(8.4, -10.5), 0.95], ["ihlamur", ...PP(-9, 4.5), 0.8], ["ihlamur", ...PP(-13, -13), 1.1], ["ihlamur", ...PP(-3.4, -18.5), 1.15], ["ihlamur", ...PP(3.6, -18), 1.1]]); };
  // Çevre (30. tur): yalnız fotoğraflarda görülen parçalar
  return cevre30(S, o, (A) => {
    // Parmaklığın ardını kapatan sık, koyu ağaçlık ve solda güneş alan sarı-yeşil taze yapraklar
    A.cit([[4.6, -9.9], [-3.6, -11.6], [-10.4, -7.4]], { w: 1.5, h: 2.7, sik: 170, b: 0.12, K: YES.simsir }); for (const [x, y] of [[1.6, -11.8], [-5.6, -11.9], [-9.4, -9.6]]) A.fidan([x, y], { H: 5.4, R: 2.0, n: 1500, b: 0.17, K: YES.simsir });
    A.fidan([5.9, -3.4], { H: 3.5, R: 1.15, n: 1900, b: 0.09, K: ["#a9c437", "#c0d24a", "#8fb032", "#7a9c2c"].map(A.renk) }); A.dokuk([3.4, 0.4], 2.2, 150);
  });
}
