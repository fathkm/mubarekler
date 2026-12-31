// ŞEYH ŞABAN-I VELİ TÜRBESİ (Kastamonu): kare gövdeli, tek kubbeli taş türbe; avlu, hazire ve külliye yapıları
// Dayanak: Wikimedia Commons'un serbest lisanslı fotoğrafları (dış 1, iç 1, müze konağı 3; kapı ve pencere aralığından çekilmiş ayrıntılar) ve OSM bina sınırları.
// Ölçüler dış fotoğrafın bakış açısı OSM köşeleriyle çözülerek bulundu: alt gövde 3,8 m, kasnak 6,25 m, kubbe tepesi 10,8 m. Doğu ve güney cepheler hiçbir serbest fotoğrafta görünmüyor, sade tutuldu.
// Yerel eksen T(a, b): başlangıç türbenin ortası, a doğuya, b kuzeye, metre.
import { icIsik } from "./bulut-k-isik.js";
import * as THREE from "three";
import { renk, B, uz, ccw, icinde } from "./yapi.js";
import { doku, rasgele } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { cubuk } from "./hudayi.js";
import { yuz, sekilN, dortN, blok, kemerN, cokTorna, sarma } from "./bursa-ortak.js";
import { ciz, lekele } from "./fatih.js";
import { kem, kemerTas, demirAg, kursunKubbe, egikKursun, DEM, KURS, KURA } from "./battal-gazi-ortak.js";
import { sabanIc, sabanIcMalzeme, sabanCanli } from "./saban-veli-ic.js";
import { sabanCevre, sabanCevreMalzeme } from "./saban-veli-cevre.js";

const PI = Math.PI;
export const SV = { Y: 6.05, IA: 5.15, KAT: 0.1, HS: 3.8, KAPI: 4.37 }; // dış/iç yarım kenar, iç zemin, saçak, kapının kuzeye uzaklığı

/* Külliyede yatan kişinin kendi açılışı: ziyaret onun kabrinin yanından başlar, sonra türbenin öteki duraklarına geçer.
   Ömer Fuâdî: kaynaklara göre kabri türbenin içinde, kütüphaneye bitişik (güney) duvarın yanındadır. Hangi sandukanın onun olduğu bilinmiyor; metin bunu söyler. */
export const ODAK = {
  "omer-fuadi": (o, w, hm) => { const [turbe, kapi, huzur, kubbe, ...dis] = o.ziyaret(), K = SV.KAPI; return {
    ziyaret: () => [
      { yol: [w(-7.6, K, 1.7), w(-5.4, K, 1.6), w(-3.4, K, 1.75), w(1.6, 4.35, 1.75), w(3.9, 3.4, 1.8), w(4.45, -0.6, 1.85), w(4.35, -2.7, 1.8)], bak: w(0.4, -4.15, 0.75), ad: "Ömer Fuâdî", yazi: "Dergâhın beşinci şeyhi ve Şaban-ı Veli’nin menkıbelerini yazan Ömer Fuâdî 1636’da vefat etti. Kaynaklara göre kabri, kütüphaneye bitişik güney duvarının yanında, şeyhi Muhyiddin Efendi’nin yakınındadır. Buradaki sandukalardan hangisinin ona ait olduğu bilinmiyor. Burada bir Fâtiha okunur." },
      { ...huzur, yol: [w(4.4, -1.7, 1.82), w(4.45, -0.6, 1.85)] }, kubbe, ...dis, { ...kapi, yol: [hm(-9.4, 8.6), hm(-9.3, 4.6)] }, { ...turbe, yol: [hm(-11.6, 7.6), hm(-14.2, 10.2)] }
    ], insan: ((L) => () => L().filter((q, i) => i !== 3))(o.insan) }; }
};
export function sabanVeli(S) {
  const e = [0.9977, 0.067], n = [-0.067, 0.9977], C = [0, 0], T = (a, b) => [e[0] * a + n[0] * b, e[1] * a + n[1] * b], ab = (x, y) => [x * e[0] + y * e[1], x * n[0] + y * n[1]], g = S.ham(0, 0) - 0.1, w = (a, b, h) => [...T(a, b), g + h], Y = SV.Y, dk = (a0, a1, b0, b1) => ccw([[a0, b0], [a1, b0], [a1, b1], [a0, b1]].map((q) => T(...q))), eng = [];
  const CAMI = [[-48.5, 17], [-43.3, -9.6], [-28.8, -6.7], [-31.1, 5], [-26.1, 6], [-27.6, 13.6], [-32.7, 12.6], [-34.1, 19.8]], KA = [[-9.7, 23], [3.6, 25.1], [1.4, 39.7], [-11.6, 37.8]], KB = [[-32.2, 19.2], [-18.7, 20.9], [-20.6, 35.8], [-34.7, 34.1]], ORTA = [[-20.2, 32.9], [-11.3, 33.9], [-12.6, 42.2], [-22.3, 39.6]], AVLU = [[-23.5, -9], [15.5, -9.5], [15.5, 24], [4, 25.6], [-9.7, 23.6], [-18.7, 21.4], [-24, 19.8]], SET = [[-49.5, 18], [-44.4, -10.8], [-25.2, -7], [-25, 7], [-26.6, 14.4], [-31, 20.6]], HAZ = [[-15.5, -8.8], [14.6, -9.4], [14.6, -13.6], [-15.5, -12.6]];
  const mesafe = (p, x, y) => { let m = 1e9; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const a = p[j], b = p[i], X = b[0] - a[0], Z = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * X + (y - a[1]) * Z) / (X * X + Z * Z))); m = Math.min(m, Math.hypot(x - a[0] - X * t, y - a[1] - Z * t)); } return m; };
  const yer = (x, y, h) => { if (icinde(AVLU, x, y)) return g; if (icinde(SET, x, y)) return g + 1.9; const d1 = mesafe(AVLU, x, y), d2 = mesafe(SET, x, y), t1 = Math.min(1, d1 / 15), t2 = Math.min(1, d2 / 12), s = (t) => t * t * (3 - 2 * t); if (icinde(HAZ, x, y)) return g + 0.12; const a = g + (h - g) * s(t1), b = g + 1.9 + (h - g - 1.9) * s(t2), k = d1 / (d1 + d2 + 1e-6); return a * (1 - k) + b * k; };
  const serbest = (x, y) => { const [a, b] = ab(x, y); if (Math.max(Math.abs(a), Math.abs(b)) > Y + 0.4) return; if (Math.abs(a) < SV.IA - 0.25 && Math.abs(b) < SV.IA - 0.2) return !eng.some(([p, q, r, s]) => a > p && a < q && b > r && b < s); if (a < -SV.IA + 0.3 && a > -Y - 0.3 && Math.abs(b - SV.KAPI) < 0.36) return true; if (Math.max(Math.abs(a), Math.abs(b)) < Y) return false; };
  const mez = hazireListe(), agac = [["cam", -9.6, 0.6, 0.95], ["cam", -13.2, -1.4, 1.1], ["cam", -9.6, -3.6, 1.0], ["cam", -13.6, -7.4, 1.15], ["cam", -14.6, 2.2, 1.0], ["cam", -11.2, 17.4, 0.9], ["cinar", 4.6, 19.2, 0.62], ["cinar", 9.5, 17.6, 0.7], ["cam", 11.8, 12.5, 0.85], ["cam", 10.4, -11.4, 0.9], ["cinar", 2.2, -12.2, 0.6], ["cam", -36, 24, 1.0], ["cinar", 13, 3, 0.55], ["cam", -22.6, 17.6, 0.95]];
  const o = {
    merkez: C, T, yari: 6.6, on: [-0.95, 0.3], yer, serbest, icKat: g + SV.KAT, P: g + SV.KAT, g, e, n, ab, eng, dk, mez, CAMI, KA, KB, ORTA, SET, HAZ, icMerkez: C, tepe: 11.4, vakit: "ogle",
    sil: (b) => { const [x, y] = b.m; return (x > -50 && x < 7 && y > -11 && y < 43); },
    dolu: [dk(-Y, Y, -Y, Y), ccw(CAMI), ccw(KA), ccw(KB), ccw(ORTA), Array.from({ length: 8 }, (_, i) => [-14.2 + 2.6 * Math.cos(i * PI / 4), 21.4 + 2.6 * Math.sin(i * PI / 4)]), ...mez.map(([x, y]) => ccw([[x - 1.1, y - 0.5], [x + 1.1, y - 0.5], [x + 1.1, y + 0.5], [x - 1.1, y + 0.5]])), ccw([[-25.4, -7], [-24.6, -7], [-24.6, 7.4], [-25.4, 7.4]])],
    alan: [["andezitZ", ccw(AVLU)], ["cim", ccw([[-23, -9], [-23, -2], [-15.5, -2.2], [-15.5, -9]])], ["cim", dk(8.6, 14.6, -8.6, 20)], ["mezarlik", ccw(HAZ)], ["cim", ccw(SET)], ["tasZ", ccw([[-31, 5.4], [-25, 5.4], [-25, 14], [-31, 13]])], ["#a79c98", dk(-Y - 1.35, Y + 1.35, -Y - 1.35, Y + 1.35)], ...[-8.4, -13.8, -19].map((x) => ["#4e4a49", ccw([[x - 0.16, -2], [x + 0.16, -2], [x + 0.16, 20], [x - 0.16, 20]])]), ["#4e4a49", ccw([[-23, 8.5], [8, 9.2], [8, 9.55], [-23, 8.85]])]],
    yama: { m: [-2, 4], y: 22 }, agac, bakis: { u: [-0.77, 0.64], e: 0.16, d: 18.5 }, yuru: [-15.5, 11, ...T(-Y - 2.4, SV.KAPI)], icMalzeme: sabanMalzeme, icCanli: (K, sahne) => { const n = K.children.length, q = [...o.T(0, 0), g + 2]; return icIsik(sabanCanli(o, S, K, sahne), K, n, sabanMalzeme(), { orta: [q[0], q[2], -q[1]], cam: ["icSvIsik"], guc: 8, renk: "#eef1f4", noktaRenk: "#fbf0e0", spot: 0.35, nokta: 0.32, ortam: 0.5, taban: 0.055, ton: { icSvSiva: [0.74, 0.72, 0.7], icSvHali: [0.62, 0.66, 0.68], icSvSebeke: [0.45, 0.4, 0.36], icSvSal: [0.9, 0.86, 0.84], icSvOrtu: [0.9, 0.88, 0.86], icSvZikzak: [0.9, 0.88, 0.86] } }); }
  };
  const hm = (x, y, h = 1.75) => [x, y, S.h(x, y) + h];
  o.ziyaret = () => [
    { yol: [hm(-18.5, 12.5), hm(-14.2, 10.2)], bak: w(-1.5, 1, 4.4), ad: "Türbe", yazi: "Şeyh Şaban-ı Veli 1569'da Kastamonu'da vefat etti. Türbeyi Ömer Kethüdâ başlattı. Yarım kalan yapı iki yıl sonra âlimlerin ve şehir halkının katkısıyla 1611'de tamamlandı." },
    { yol: [hm(-11.6, 7.6), hm(-9.3, 4.6)], bak: w(-Y, 4.1, 1.9), ad: "Kapı", yazi: "Basık kemerli alçak kapının üstünde yeşil bir kitabe bulunur. Kapının önünde demir parmaklıklı ikinci bir kanat vardır." },
    { yol: [w(-7.6, SV.KAPI, 1.7), w(-5.4, SV.KAPI, 1.6), w(-3.4, SV.KAPI, 1.75), w(1.6, 4.35, 1.75), w(3.9, 3.4, 1.8), w(4.45, -0.6, 1.85)], bak: w(-2.6, 0.3, 1.35), ad: "Huzurda", yazi: "Halvetî yolunun Şabaniyye kolunu kuran Şeyh Şaban-ı Veli, koyu örtülü büyük sandukanın altında yatar. Sandukayı oymalı pirinç şebeke çevreler. Yanındaki küçük sandukalar yoluna bağlı kişilere aittir." },
    { yol: [w(4.5, 0.6, 1.85), w(4.3, 1.8, 1.9)], bak: w(-2.6, 1, 6.2), ad: "Kubbe", yazi: "Beyaz sıvalı duvarlar köşe geçişleriyle daireye döner. Yukarıdaki kafesli pencereler içeriye yumuşak bir ışık verir." },
    { yol: [w(1.6, 4.35, 1.75), w(-3.4, SV.KAPI, 1.75), w(-5.4, SV.KAPI, 1.6), w(-7.8, SV.KAPI, 1.7), hm(-10.4, 3.2), hm(-12.4, -5.6)], bak: [-2, -11.2, g + 0.8], ad: "Hazire", yazi: "Türbenin güneyindeki küçük hazirede kavuklu ve sade mezar taşları vardır. Taşların yazılarına göre burada 19. yüzyılda Kastamonu'da yetişen ve görev yapan birçok tanınmış kişi yatar." },
    { yol: [hm(-14.6, 0.5), hm(-16.8, 5.4), hm(-18.2, 6.6)], bak: [-24, 5.4, g + 1.5], ad: "Asâ suyu", yazi: "Külliyedeki suya asâ suyu denir. Mehmed Feyzi Efendi'den gelen rivayete göre bu suyun tadı ve kokusu zemzeme benzer. Buradaki çeşmenin yeri ve biçimi yaklaşıktır." },
    { yol: [hm(-17.4, 9.6), hm(-16.2, 12.6)], bak: [-29, 8.6, g + 5.2], ad: "Cami", yazi: "Seyyid Ahmed Sünnetî'nin 1490'dan önce yaptırdığı cami, 1580'de Şücâ Efendi tarafından büyütüldü. Yapı 1702, 1748 ve 1950'de onarım gördü. Caminin buradaki görünüşü yaklaşıktır." },
    { yol: [hm(-12, 11.6), hm(-5.8, 10.4)], bak: [-7, 25, g + 4.8], ad: "Şadırvan ve konaklar", yazi: "Şadırvanı 1900'de Fatma Hanım, konakları aynı yıl Azdavaylı Mahmut Paşa yaptırdı. Müzede Şaban-ı Veli'nin eşyası ile Kastamonulu hattatların eserleri sergilenir." }
  ];
  o.insan = () => [[...T(-7.9, 0.9), g, T(-6, 0.2), "dua", "amca"], [...T(-8.6, 5.9), g, T(-6, 4.3), "bagli", "hanim"], [...T(4.3, 0.9), g + SV.KAT, T(-2, 0.3), "dua", "amca", 1], [...T(4.35, -1.9), g + SV.KAT, T(-2, 0.3), "dua", "genc", 1], [-16.2, 15.4, g, [-14, 21], "bagli", "genc"], [-7.4, 12.2, g, [-5, 20], "bagli", "kiz"]];
  o.yap = () => { if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => !icinde(AVLU, x, y) && !icinde(SET, x, y) && !icinde(HAZ, x, y)); govde(); ustYapi(); sabanCevre(S, o); sabanIc(S, o); };

  /* ================= Alt gövde: sarı-kahve kesme taş, tuğla kemerli kapı ve pencere ================= */
  function govde() {
    const p = dk(-Y, Y, -Y, Y), TG = (q, r) => renk(["#b98a63", "#a97a56", "#c59a72", "#9f7452"][(r() * 4) | 0]), HS = SV.HS; S.duvar("svTas", dk(-Y - 0.07, Y + 0.07, -Y - 0.07, Y + 0.07), g - 1.6, g + 0.02, { genis: 4, aralik: 1, kat: 1, katYuk: 4, duzAd: "svTas", r: renk("#cfc3b0") });
    const yz = (a, b) => yuz(S, T(...a), T(...b), g), W = yz([-Y, Y], [-Y, -Y]), N = yz([Y, Y], [-Y, Y]), E = yz([Y, -Y], [Y, Y]), G = yz([-Y, -Y], [Y, -Y]), kal = 0.5;
    // batı: kapı, kitabe, tanıtım levhası, büyük demirli pencere
    const X = (u) => u - Y, dx = X(1.68), DW = 0.68, kap = [[dx - DW, 0.03], [dx + DW, 0.03], [dx + DW, 1.8], [dx + DW * 0.6, 1.96], [dx, 2.02], [dx - DW * 0.6, 1.96], [dx - DW, 1.8]], px = X(5.87), PW = 0.5, pen = dortN(px - PW, px + PW, 0.3, 1.86), tym = kem(0.62, 2.18, 2.3, 0.62, 20, px);
    W.sek("svTas", sekilN(dortN(-Y + 0.03, Y - 0.03, 0, HS), [kap, pen, tym]), -kal, kal); kemerTas(W, "svTugla", DW + 0.02, 0.24, 1.8, dx, 0.2, 13, -0.02, 0.045, () => renk("#cbb394"), 5); for (const s of [-1, 1]) W.kutu("svTugla", dx + s * (DW + 0.1), 0.02, 0.005, 0.2, 1.8, 0.05, renk("#c9b497"));
    { const k = kem(0.62, 2.21, 2.7, 0.56, 18, dx + 0.18); W.yuzey("svTas", sekilN(k), 0.004, 0.25, renk("#fff6e6")); kemerTas(W, "svTugla", 0.62, 0.56, 2.7, dx + 0.18, 0.13, 23, -0.03, 0.045, TG, 9); W.kutu("svTugla", dx + 0.2, 2.21, 0.01, 0.84, 0.52, 0.03, renk("#4e7a4a")); W.dik("svKitabe", dx - 0.19, dx + 0.59, 2.23, 2.71, 0.03); }
    { // kapı kanatları: içte ahşap, dışta kemerli demir parmaklık (açık)
      const a = W.V(dx + DW - 0.03, 0, -0.42), d = [W.n[0] * -0.86 + W.d[0] * -0.02, W.n[1] * -0.86 + W.d[1] * -0.02]; S.b("svAhsap").dort([a[0], a[1], g + 0.06], [a[0] + d[0] * 0.75, a[1] + d[1] * 0.75, g + 0.06], [a[0] + d[0] * 0.75, a[1] + d[1] * 0.75, g + 1.88], [a[0], a[1], g + 1.88], [0, 0, 0.5, 0, 0.5, 1, 0, 1], renk("#8f5a32"));
      const q0 = W.V(dx - DW, 0, 0.05), u = [W.d[0] * -0.62 + W.n[0] * 0.78, W.d[1] * -0.62 + W.n[1] * 0.78], P = (t, h) => [q0[0] + u[0] * t, q0[1] + u[1] * t, g + h], L = 1.0, H = (t) => 1.8 + 0.3 * Math.sin((t / L) * PI * 0.5 + 0.2); for (let i = 0; i <= 8; i++) { const t = (i / 8) * L; cubuk(S, "demir", P(t, 0.08), P(t, H(t)), i % 8 ? 0.011 : 0.022, DEM, 5); if (i) cubuk(S, "demir", P(((i - 1) / 8) * L, H(((i - 1) / 8) * L)), P(t, H(t)), 0.02, DEM, 5); } for (const h of [0.1, 0.6, 1.1, 1.6]) cubuk(S, "demir", P(0, h), P(L, h), 0.014, DEM, 5); }
    W.kutu("svMermer", dx, -0.25, 0.24, 1.9, 0.29, 0.6, renk("#bdb3aa")); W.kutu("svAk", X(3.7), 1.19, 0.02, 0.8, 0.94, 0.03); W.dik("svLevha", X(3.7) - 0.38, X(3.7) + 0.38, 1.21, 2.11, 0.038);
    for (const F of [W]) buyukPencere(F, px, PW, TG);
    // kuzey: kemerli küçük göz ve kare pencere
    { const a = dortN(0.62, 1.38, 0.85, 1.7), b = kem(0.2, 0.95, 1.2, 0.22, 10, -1.85); N.sek("svTas", sekilN(dortN(-Y, Y, 0, HS), [a, b]), -kal, kal); for (const [x0, x1, y0, y1] of [[0.62, 1.38, 0.85, 1.7]]) { for (const s of [x0 - 0.08, x1 + 0.08]) N.kutu("svMermer", s, y0 - 0.12, 0.0, 0.16, y1 - y0 + 0.24, 0.06, renk("#a5887a")); N.kutu("svMermer", 1, y1, 0, 0.76, 0.12, 0.06, renk("#a5887a")); N.kutu("svMermer", 1, y0 - 0.12, 0, 0.76, 0.12, 0.08, renk("#a5887a")); N.dik("svKoyu", x0, x1, y0, y1, -0.6); demirAg(S, N, x0, x1, y0, y1, -0.12, { ara: 0.15 }); } N.yuzey("svKoyu", sekilN(b), -0.5, 1); }
    // doğu ve güney: fotoğrafı yok; batıdakiyle aynı düzende birer pencere, doğuda kaynakta geçen kapalı kapı
    { const x = -0.6, a = dortN(x - PW, x + PW, 0.3, 1.86), t = kem(0.62, 2.18, 2.3, 0.62, 20, x), kd = kem(0.55, 0.03, 1.5, 0.3, 12, 3.6); E.sek("svTas", sekilN(dortN(-Y + 0.03, Y - 0.03, 0, HS), [a, t, kd]), -kal, kal); buyukPencere(E, x, PW, TG); E.yuzey("svAhsap", sekilN(kd), -0.35, 0.5, renk("#7a4a2c")); kemerTas(E, "svTugla", 0.56, 0.31, 1.5, 3.6, 0.2, 11, -0.02, 0.045, () => renk("#cbb394"), 6); G.sek("svTas", sekilN(dortN(-Y, Y, 0, HS), [dortN(-0.4, 0.4, 0.9, 1.8)]), -kal, kal); for (const s of [-0.48, 0.48]) G.kutu("svMermer", s, 0.78, 0, 0.16, 1.14, 0.06, renk("#a5887a")); for (const y of [0.78, 1.8]) G.kutu("svMermer", 0, y, 0, 0.8, 0.12, 0.06, renk("#a5887a")); G.dik("svKoyu", -0.4, 0.4, 0.9, 1.8, -0.6); demirAg(S, G, -0.4, 0.4, 0.9, 1.8, -0.12, { ara: 0.15 }); }
    for (const F of [W, N, E, G]) { F.kutu("svTas", 0, HS - 0.16, 0.07, 2 * Y + 0.28, 0.17, 0.16, renk("#d8ccb8")); }
    // kurşun etek
    const D = 0.34, ic = 4.95, y0 = HS + 0.02, y1 = HS + 0.62; for (const [a, b] of [[[-1, 1], [-1, -1]], [[1, 1], [-1, 1]], [[1, -1], [1, 1]], [[-1, -1], [1, -1]]]) { const k = Y + D; egikKursun(S, w(a[0] * k, a[1] * k, y0), w(b[0] * k, b[1] * k, y0), w(a[0] * ic, a[1] * ic, y1), w(b[0] * ic, b[1] * ic, y1), 0.75); } S.silme("bgKursun", p, g + HS - 0.02, 0.07, D, KURS);
  }
  function buyukPencere(F, px, PW, TG) { // kırmızımsı taş söve, demir parmaklık, üstünde yuvarlak delikli alçı kafes
    const M = renk("#a8857a"); for (const s of [-1, 1]) F.kutu("svMermer", px + s * (PW + 0.12), 0.08, 0.01, 0.24, 2.02, 0.09, M); F.kutu("svMermer", px, 1.86, 0.01, 2 * PW, 0.24, 0.09, M); F.kutu("svMermer", px, 0.06, 0.03, 2 * PW + 0.52, 0.24, 0.16, renk("#b39488")); F.dik("svKoyu", px - PW, px + PW, 0.3, 1.86, -0.66); F.dik("svAhsap", px - PW, px + PW, 0.3, 1.86, -0.6, [0, 0, 0.6, 1], renk("#6d4327")); demirAg(S, F, px - PW, px + PW, 0.3, 1.86, -0.1, { ara: 0.15, r: 0.012 });
    kafes(F, px, 0.62, 2.18, 2.3, 0.62, 0.125, -0.14); kemerTas(F, "svTugla", 0.63, 0.64, 2.3, px, 0.15, 25, -0.02, 0.04, TG, 21);
  }
  /** Yuvarlak delikli alçı kafes pencere */
  function kafes(F, x, W, y0, ys, H, ad, z) {
    const D = [], r = ad * 0.36, sy = ad * 0.87, ust = (q) => ys + H * (0.66 * Math.sqrt(Math.max(0, 1 - Math.min(1, Math.abs(q) / W) ** 2.6)) + 0.34 * (1 - Math.min(1, Math.abs(q) / W))); for (let j = 0; j < 16; j++) for (let k = -7; k <= 7; k++) { const q = (k + (j % 2) / 2) * ad, y = y0 + ad * 0.62 + j * sy; if (Math.abs(q) > W - r - 0.02 || y + r + 0.02 > ust(Math.abs(q) + r * 0.7)) continue; D.push([x + q, y]); }
    const K = kem(W, y0, ys, H, 20, x); F.sek("svAk", sekilN(K, D.map(([a, b]) => Array.from({ length: 8 }, (_, i) => [a + r * Math.cos(i * PI / 4), b + r * Math.sin(i * PI / 4)]))), z, 0.05, renk("#e9e3d8")); F.yuzey("svKoyu", sekilN(K), z - 0.03, 1);
  }
  /* ================= Kasnak, köşe ağırlıkları, kubbe ================= */
  function ustYapi() {
    const K8 = 1 / Math.cos(PI / 8), A = 5.0, f = Math.atan2(e[1], e[0]) + PI / 8, k = (L) => L.map(([a, h]) => [a * K8, g + h]), TG = (q, r) => renk(["#b98a63", "#a97a56", "#c59a72"][(r() * 3) | 0]); cokTorna(S, "svKasnak", C, k([[A, 4.2], [A, 6.02], [A + 0.08, 6.08], [A + 0.12, 6.2]]), 8, f); cokTorna(S, "bgKursun", C, k([[A + 0.12, 6.18], [A + 0.24, 6.19], [A + 0.24, 6.28], [4.86, 6.42]]), 8, f, KURS);
    for (const [a, b, c, d] of [[-A, 2, -A, -2], [2, A, -2, A], [A, -2, A, 2], [-2, -A, 2, -A]]) { const F = yuz(S, T(a, b), T(c, d), g); kafes(F, 0, 0.42, 4.5, 4.95, 0.46, 0.135, 0.012); kemerTas(F, "svTugla", 0.44, 0.48, 4.95, 0, 0.12, 19, 0.0, 0.045, TG, 33); }
    for (const [sa, sb] of [[-1, 1], [1, 1], [1, -1], [-1, -1]]) { // köşelerdeki kurşun külahlı ağırlık kütleleri
      const m = T(sa * 3.82, sb * 3.82), u = [e[0] * sa * -sb * 0.7071 + n[0] * 0.7071, e[1] * sa * -sb * 0.7071 + n[1] * 0.7071], v = [e[0] * sa * 0.7071 + n[0] * sb * 0.7071, e[1] * sa * 0.7071 + n[1] * sb * 0.7071], L = 1.95, D = 0.62, P = (q, d, h) => [m[0] + u[0] * q + v[0] * d, m[1] + u[1] * q + v[1] * d, g + h]; S.kutu("svKasnak", m, u, g + 4.1, 2 * L, 2 * D, 0.92); const L2 = L + 0.16, D2 = D + 0.16;
      for (const s of [-1, 1]) S.b("bgKursun").dort(P(s * L2, D2, 5.0), P(0, D2 * 0.86, 5.34), P(0, -D, 5.5), P(s * L2, -D, 5.12), [0, 0, 0.5, 0, 0.5, 0.3, 0, 0.3], KURS); for (const s of [-1, 1]) cubuk(S, "bgKursun", P(s * L2, D2, 5.0), P(0, D2 * 0.86, 5.34), 0.04, KURA, 5); cubuk(S, "bgKursun", P(0, D2 * 0.86, 5.34), P(0, -D, 5.5), 0.03, KURA, 5); S.b("bgKursun").dort(P(-L2, D2, 5.0), P(L2, D2, 5.0), P(0, D2 * 0.86, 5.34), P(0, D2 * 0.86, 5.34), [0, 0, 0.6, 0, 0.3, 0.1, 0.3, 0.1], KURS); }
    kursunKubbe(S, C, g + 6.4, 4.82, 4.4, 20, { kal: 0.022, alem: 0, N: 72 }); for (const t of [0.24, 0.47, 0.7]) { const q = (t * PI) / 2, r = 4.82 * Math.cos(q) + 0.012, y = g + 6.4 + 4.4 * Math.sin(q), m = 60; for (let i = 0; i < m; i++) { const a = (i / m) * 2 * PI, b = ((i + 1) / m) * 2 * PI; cubuk(S, "bgKursun", [r * Math.cos(a), r * Math.sin(a), y], [r * Math.cos(b), r * Math.sin(b), y], 0.018, KURA, 4); } }
    const y = g + 10.78, AM = renk("#3f4a50"); S.torna("svAlem", C, [[0.34, y - 0.04], [0.22, y + 0.08], [0.09, y + 0.16], [0.08, y + 0.3], [0.2, y + 0.42], [0.2, y + 0.52], [0.07, y + 0.66], [0.06, y + 0.82], [0.13, y + 0.92], [0.05, y + 1.04], [0.03, y + 1.34]], 14, AM); S.b("svAlem").geo(new THREE.TorusGeometry(0.13, 0.022, 7, 18, 4.9), new THREE.Matrix4().makeTranslation(0, y + 1.48, 0).multiply(new THREE.Matrix4().makeRotationZ(PI / 2 + 0.7)), AM);
  }
  const od = ODAK[S.t?.id]; if (od) Object.assign(o, od(o, w, hm));
  return o;
}
export function hazireListe() { const r = rasgele(1611), L = []; for (let i = 0; i < 11; i++) L.push([-13.6 + i * 2.6 + (r() - 0.5) * 0.4, -10.1 - (i % 2) * 1.75 + (r() - 0.5) * 0.3, i % 4, 0.9 + r() * 0.3]); return L.filter(([x, y]) => !(x > 9 && x < 11.8 && y < -11)); }

/* ================= Dokular ================= */
const tasC = () => { const c = blok(1611, ["#c3a275", "#b8966a", "#cfb086", "#a98659", "#bf9f78", "#b3956f", "#c9a77c"], { sira: 15, w0: 0.28, w1: 0.72, derz: "#93795a", dg: 3, yas: 0.2 }), x = c.getContext("2d"), n = c.width, r = rasgele(1612); for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${r() < 0.6 ? "96,70,42" : "236,214,176"},${0.06 + r() * 0.16})`; x.fillRect(r() * n, r() * n, 3 + r() * 26, 1 + r() * 5); } return c; };
const kasnakC = () => ciz(1024, 1024, "#ab9371", (x, w, h, r) => { const s = 1024 / 14; for (let j = 0; j < 14; j++) { const y = j * s, tug = j % 3 === 2; for (let X = -r() * 60; X < w; ) { const l = tug ? 58 + r() * 14 : 70 + r() * 110; x.fillStyle = tug ? ["#a8714e", "#b57f5a", "#9a6646"][(r() * 3) | 0] : ["#c0a077", "#b39268", "#ccb089", "#a98b63"][(r() * 4) | 0]; if (tug) for (const k of [0, 1]) x.fillRect(X + 2, y + 4 + k * s * 0.46, l - 4, s * 0.46 - 7); else x.fillRect(X + 2, y + 3, l - 4, s - 6); X += l; } } lekele(x, w, h, 1613, 0.16); });
// Kapı kitabesinin dört satırı okunamadı: yazı yerine satır düzeninde bezeme
const kitabeC = () => ciz(512, 320, "#4f7f4c", (x, w, h) => { lekele(x, w, h, 1614, 0.14); for (let j = 0; j < 4; j++) { const Y = (j + 0.5) * (h / 4); x.strokeStyle = "rgba(226,214,160,.9)"; x.lineWidth = 3; x.beginPath(); x.moveTo(12, Y + h / 8); x.lineTo(w - 12, Y + h / 8); x.stroke(); for (let i = 0; i < 8; i++) sarma(x, (i + 0.5) * (w / 8), Y, 27, (i + j) % 2 ? 1 : -1, { dal: "rgba(228,216,164,.95)", yaprak: ["rgba(232,222,176,.95)"], cicek: ["#e8dcaa", "#cdbf86", "#4f7f4c"], kalin: 3.4, bas: i }); } });
const levhaC = () => ciz(384, 452, "#f1efe8", (x, w, h, r) => { x.fillStyle = "#2a2a2c"; x.textAlign = "center"; x.font = "700 30px Georgia, serif"; x.fillText("ŞEYH ŞABAN-I VELİ", w / 2, 52); x.fillStyle = "rgba(60,60,64,.75)"; for (let i = 0; i < 20; i++) x.fillRect(30, 84 + i * 17, (w - 60) * (i % 6 === 5 ? 0.5 : 0.94 + r() * 0.06), 4); });

let onb = null; unutulacak(() => (onb = null));
export function sabanMalzeme() {
  if (onb) return onb; const D = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.88, ...o }), tk = (c) => doku(c, { tekrar: false }), leke = (t, a) => doku(ciz(256, 256, "#ffffff", (x, w, h) => lekele(x, w, h, t, a)));
  onb = {
    ...sabanIcMalzeme(), ...sabanCevreMalzeme(), svTas: isle(D({ map: doku(tasC()), roughness: 0.93 }), "tas", { uv: [4, 4], guc: 0.4, kabart: 0.85, doy: 0.3 }), svKasnak: isle(D({ map: doku(kasnakC()), roughness: 0.93 }), "moloz", { uv: [4, 4], guc: 0.25, kabart: 0.6, doy: 0.2 }), svTugla: isle(D({ map: leke(1615, 0.2), roughness: 0.95 }), "puruzlu", { uv: [2, 2], guc: 0.5, kabart: 0.8, doy: 0.3 }), svMermer: isle(D({ map: leke(1616, 0.25), roughness: 0.75 }), "puruzlu", { uv: [2, 2], guc: 0.35, kabart: 0.5, doy: 0.2 }), svAk: D({ color: "#ffffff", roughness: 0.9 }), svKoyu: D({ color: "#15120f", roughness: 1 }),
    svAhsap: isle(D({ map: doku(ciz(256, 256, "#efe4d8", (x, w, h, r) => { for (let i = 0; i < 130; i++) { x.fillStyle = `rgba(50,24,10,${0.04 + r() * 0.13})`; x.fillRect(r() * w, 0, 1 + r() * 3, h); } })), roughness: 0.62 }), "ahsap", { uv: [2, 2], guc: 0.45, kabart: 0.5, doy: 0.3 }), svKitabe: D({ map: tk(kitabeC()), roughness: 0.75 }), svLevha: D({ map: tk(levhaC()), roughness: 0.6 }), svAlem: D({ roughness: 0.5, metalness: 0.6 }),
    bgKursun: isle(D({ map: doku(ciz(256, 256, "#f0f4fb", (x, w, h, r) => { lekele(x, w, h, 1617, 0.26); for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(${r() < 0.5 ? "40,46,58" : "210,218,230"},${0.05 + r() * 0.1})`; x.fillRect(r() * w, r() * h, 2 + r() * 5, 20 + r() * 70); } })), roughness: 0.6, metalness: 0.25 }), "puruzlu", { uv: [4, 4], guc: 0.25, kabart: 0.3, doy: 0 })
  };
  return onb;
}
