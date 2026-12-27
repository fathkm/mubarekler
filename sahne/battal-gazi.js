// SEYYİD BATTAL GAZİ TÜRBESİ (Seyitgazi, Eskişehir): sekizgen türbe, kemerli giriş, Mihaloğulları türbesi, cami ve külliye avlusu
// Dayanak: Wikimedia Commons'un serbest lisanslı fotoğrafları (dış, avlu, iç mekân, giriş levhasındaki plan) ve OSM külliye sınırı.
// Ölçüler: iki dış fotoğrafın bakış açısı OSM köşeleriyle çözüldü (saçak 11,6 m, kasnak 13,1 m, kubbe tepesi 18,9 m, sıra kemerler 5,35 m).
// Koordinat: R(x, y) külliyenin harita düzlemi (x doğu, y kuzey, metre); Q(a, b) girişin kuzeybatı köşesinden doğuya a, güneye b; I(a, b) türbe ortasından doğuya a, kuzeye b.
import * as THREE from "three";
import { renk, B, uz, ccw, icinde, cokgenP, ofset } from "./yapi.js";
import { doku, rasgele } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { cubuk } from "./hudayi.js";
import { yuz, sekilN, dortN, blok, kemerN, cokTorna, gul, sarma } from "./bursa-ortak.js";
import { ciz, lekele } from "./fatih.js";
import { BG, DEM, KURS, KURA, MER, KIZ, kem, yuvK, kemerTas, demirAg, kursunKubbe, egikKursun } from "./battal-gazi-ortak.js";
import { battalIc, battalIcMalzeme, battalCanli } from "./battal-gazi-ic.js";
import { battalKulliye, battalKulliyeMalzeme } from "./battal-gazi-kulliye.js";

const PI = Math.PI;
export function battalGazi(S) {
  const R = (x, y) => [x + 5.2, y + 10.5], rab = (x, y) => [x - 5.2, y - 10.5], C = R(-4.9, 1.7), P1 = [1, 18.9], e = [0.9902, -0.1399], n = [0.1399, 0.9902], Q = (a, b) => R(P1[0] + e[0] * a - n[0] * b, P1[1] + e[1] * a - n[1] * b), qab = (x, y) => { const [X, Y] = rab(x, y), u = X - P1[0], v = Y - P1[1]; return [u * e[0] + v * e[1], -(u * n[0] + v * n[1])]; };
  const e1 = [Math.cos(BG.FAZ), Math.sin(BG.FAZ)], n1 = [-e1[1], e1[0]], I = (a, b) => [C[0] + e1[0] * a + n1[0] * b, C[1] + e1[1] * a + n1[1] * b], iab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * e1[0] + Y * e1[1], X * n1[0] + Y * n1[1]]; };
  const g = S.ham(...R(4, 24)) + 0.4, sek8 = (ap) => cokgenP(C, ap * BG.KS, 8, BG.FAZ - PI / 8), sD = sek8(BG.AP), rp = (L) => ccw(L.map((q) => R(...q))), qp = (L) => ccw(L.map((q) => Q(...q))), w = (x, y, h) => [...R(x, y), g + h], qw = (a, b, h) => [...Q(a, b), g + h], iw = (a, b, h) => [...I(a, b), g + h], eng = [];
  // alanlar (harita düzlemi)
  const HOL = [[6.6, 5.8], [17.9, 5.8], [17.9, 18.9], [4.42, 18.9], [3.05, 13.4], [6.6, 13.4]], CAMI = [[-2.3, -7], [-4.9, -17.9], [9.7, -19.7], [13.2, -12.3], [23.1, 8.6], [19.4, 12], [2, 3]], KUZEY = [[-42, 45.9], [-41.3, 28.6], [8.3, 31.3], [21.7, 31.9], [32.6, 37.2], [32.8, 48.4]], DOGU = [[21.7, 31.9], [19.4, 16.3], [19.0, 12], [23.1, 8.6], [34.5, 7.3], [37.6, 36], [32.6, 37.2]], MED = [[-40.9, -12.2], [-15.4, -14.4], [-13.5, 6.3], [-38.8, 7.2]], UMM = [[-28.6, 6.4], [-20.6, 6.2], [-20.2, 13], [-28.2, 13.2]], AYNI = [[-20.2, 6.2], [-13.5, 6.2], [-13.4, 10], [-20, 10.2]];
  const BAHCE = [[-41.5, 17.6], [-17, 17.2], [-16.8, 10], [-20.2, 10], [-20.2, 6], [-41, 6]], TABAN = [[-41, 44.9], [-42, -14], [-15.4, -16], [-6, -23], [11, -24], [23.1, 8.6], [33.6, 8.4], [36.5, 35.4], [31.8, 47.3]];
  const mesafe = (p, x, y) => { let m = 1e9; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const a = p[j], b = p[i], X = b[0] - a[0], Y = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * X + (y - a[1]) * Y) / (X * X + Y * Y))); m = Math.min(m, Math.hypot(x - a[0] - X * t, y - a[1] - Y * t)); } return m; };
  const yer = (x, y, h) => {
    const [X, Y] = rab(x, y); if (icinde(TABAN, X, Y)) { if (icinde(BAHCE, X, Y) || (X < -17 && Y < 8)) return g + 1.5; if (X < -36 && Y > 17 && Y < 29) return g + Math.min(1.65, Math.max(0, (-36.2 - X) * 0.42)); if (Y < -3 && X < 10) return g + 0.9; if (X > -17.5 && X < -11 && Y < 6) return g + 0.9 * Math.min(1, (6 - Y) / 9); return g; }
    const d = mesafe(TABAN, X, Y); if (h < g - 0.5 && Y > 0) return h; const t = Math.min(1, d / 26), s = t * t * (3 - 2 * t); return g + 0.9 + (h - g - 0.9) * s;
  };
  let kat = BG.KAT; const icte = (a, b, q) => { let m = -1e9; for (let i = 0; i < 8; i++) m = Math.max(m, a * Math.cos((i * PI) / 4) + b * Math.sin((i * PI) / 4)); return m < q; };
  const serbest = (x, y) => {
    const [a, b] = iab(x, y); if (Math.hypot(a, b) < 9) { if (icte(a, b, 5.8)) { kat = BG.KAT; return !eng.some(([p, q, r, s]) => a > p && a < q && b > r && b < s); } if (a > 5.5 && a < 8.1 && Math.abs(b - BG.KB) < 0.42) { kat = a < 6.6 ? 1 : a < 6.95 ? 0.77 : a < 7.3 ? 0.54 : 0.3; return true; } if (icte(a, b, BG.AP + 0.1)) return false; }
    const [q, s] = qab(x, y); if (Math.abs(q - 9.3) < 0.5 && s > 4.2 && s < 6.6) { kat = s < 5 ? 0.15 : BG.HOL; return true; } if (icinde(HOL, q, s)) { kat = BG.HOL; return icinde(ofset(ccw(HOL), -0.35), q, s) && !(Math.abs(q - 6.9) < 0.75 && s > 13.2 && s < 14.6); }
  };
  const agac = [["cinar", 16.2, 26.6, 0.85], ["cinar", -13.5, 24.4, 0.8], ["cam", -20.5, 14.8, 0.95], ["cam", -24.8, 15.4, 0.6], ["servi", -33.2, 14.5, 0.55], ["cinar", -36.5, 12.4, 0.5], ["cinar", -11.6, -9, 0.72], ["cam", 21, -13, 1.1], ["cam", 27, -4, 1.2], ["cam", 41.5, 14, 1.1], ["cam", 43, 27, 1.25], ["cinar", 45, 20, 0.7], ["cam", 39, 53, 1.1], ["cam", 12, 55, 1], ["cinar", -6, 54, 0.8], ["cam", -24, 55, 1.1], ["cam", -47, 6, 0.9], ["cam", -47.5, -6, 1.05]].map(([t, x, y, s]) => [t, ...R(x, y), s]);
  const o = {
    merkez: C, T: I, yari: 8.2, on: [-0.2, 0.98], yer, serbest, get icKat() { return g + kat; }, P: g + BG.KAT, g, R, Q, I, qab, iab, e, n, e1, n1, sek8, eng, HOL, KUZEY, DOGU, MED, UMM, AYNI, BAHCE, CAMI, icMerkez: C, tepe: 19, vakit: "ogle",
    sil: (b) => { const [X, Y] = rab(...b.m); return X > -46 && X < 41 && Y > -24 && Y < 52; },
    dolu: [sek8(BG.AP + 0.1), qp(HOL), rp(CAMI), rp(KUZEY), rp(DOGU), rp(MED), rp(UMM), rp(AYNI), qp([[0.3, 7.6], [6.4, 7.6], [6.4, 13.4], [0.3, 13.4]]), qp([[6, 5.2], [18.6, 5.2], [18.6, 5.8], [6, 5.8]]), rp([[-42, 17.4], [-17, 17], [-17, 17.8], [-42, 18.2]]), rp([[-17.3, 10], [-16.8, 10], [-16.8, 17.8], [-17.3, 17.8]])],
    alan: [["andezitZ", rp([[-41.4, 28.8], [-41.8, 17.6], [-16.8, 17.2], [-16.6, 5], [-13, -3], [-9, 3], [-0.4, 7.4], [1, 18.9], [19.4, 16.3], [21.7, 32], [8.3, 31.4]])], ["tasZ", qp([[-0.2, -0.2], [18.8, -0.2], [18.8, 5.4], [6, 5.4], [6, 7.6], [-0.2, 7.6]])], ["cim", rp(BAHCE)], ["cim", rp([[-60, -14], [-15.4, -15], [-13.6, 4], [-9.5, -5.2], [-6.6, -7.2], [-8.6, -20], [30, -22], [30, -34], [-60, -34]])], ["tasZ", rp([[-9.4, -6], [-2.3, -7], [-4.9, -17.9], [9.7, -19.7], [11, -22.6], [-7.6, -20.4], [-7, -14]])], ["cim", rp([[38, 4], [58, 4], [58, 60], [-45, 60], [-45, 49], [34, 50]])]],
    yama: { m: R(-4, 12), y: 44 }, agac, bakis: { u: [-0.32, 0.95], e: 0.34, d: 36 }, yuru: [...R(-9, 25), ...Q(7.9, -3)], icMalzeme: battalMalzeme, icCanli: (K, sahne) => battalCanli(o, S, K, sahne)
  };
  o.ziyaret = () => [
    { yol: [w(-30, 22.6, 1.75), w(-19, 25.2, 1.75)], bak: w(-4, 6, 6.4), ad: "Külliye avlusu", yazi: "Seyitgazi'de, Üçler Tepesi'nin yamacındaki bu külliye sekiz yüz yılda oluştu. İlk cami 1207-08'de yapıldı. Bugünkü görünüm büyük ölçüde II. Bayezid döneminden, 1511'den kalır." },
    { yol: [w(-13, 20.4, 1.75), w(-6.5, 19.4, 1.75)], bak: w(-5.8, 6, 6.4), ad: "Sekizgen türbe", yazi: "Türbenin kesme taş duvarları on bir metreyi aşar, üstünü kurşun kaplı kubbe örter. Pencere üstündeki kitabe, Mihaloğlu Ali Bey'in 1464'te yaptırdığı onarımı anlatır." },
    { yol: [w(2, 22.4, 1.75), qw(7.9, -2, 1.75), qw(7.9, 2.2, 1.85)], bak: qw(9.4, 5.2, 2.7), ad: "Giriş", yazi: "Sivri kemerler gri mermer sütunlara oturur, tavan ince ahşap çıtalarla kaplıdır. Buradan önce ortak hole, oradan türbeye ve camiye geçilir." },
    { yol: [qw(9.3, 4.2, 1.9), qw(9.3, 7, 2.05), qw(10.6, 12, 2.05), qw(11, 15.8, 2.05)], bak: iw(6.8, -0.9, 2.2), ad: "Kubbeli hol", yazi: "Holün batısındaki taş çerçeveli kapı türbeye açılır. Birkaç basamakla sandukanın ayak ucuna çıkılır." },
    { yol: [qw(7.4, 16.5, 2.05), iw(7.8, BG.KB, 2.05), iw(6.4, BG.KB, 2.7), iw(4.9, 1.1, 2.7)], bak: iw(-1.6, -0.9, 1.7), ad: "Huzurda", yazi: "Seyyid Battal Gazi, 8. yüzyılda Emevî ordularıyla Bizans'a karşı savaşan bir kumandandır. Yeşil örtülü sandukası alışılmadık uzunluktadır, kaynaklar yedi buçuk ile sekiz metre arasında ölçü verir." },
    { yol: [iw(2.6, 3.4, 2.7), iw(-1.6, 3.9, 2.7)], bak: iw(-0.4, 1.4, 1.5), ad: "Yanındaki sanduka", yazi: "Kısa sanduka Elenora adıyla anılır. Rivayete göre bir Bizans prensesiydi, Battal Gazi'yi sevmiş ve onun yanına defnedilmiştir." },
    { yol: [iw(-3, 3.2, 2.7), iw(-2.4, 2.9, 2.75)], bak: iw(0.6, -5.4, 6.2), ad: "Mihrap ve kubbe", yazi: "İçerisi sade beyaz sıvadır. Güney duvarında basamaklı mihrap, yukarıda küçük ışık pencereleri ve bezemesiz kubbe görülür." },
    { yol: [iw(3.9, 1.2, 2.7), iw(6.4, BG.KB, 2.7), qw(7.6, 16.4, 2.05), qw(9.3, 7, 2.05), qw(9.3, 4.2, 1.9), qw(7.9, 2.2, 1.85), qw(7.9, -3, 1.75), w(3.5, 23.6, 1.75)], bak: w(20.4, 26, 3), ad: "Dergâh ve aşevi", yazi: "Doğudaki yedi kemerli yapı, 1511'de Mihaloğlu Mehmed Bey'in yaptırdığı dergâhtır. Kuzeyde aşevi, fırın ve semahane sıralanır, bacaları külliyenin en tanınan görüntüsüdür." }
  ];
  o.insan = () => [[...R(-9.6, 13.2), g, R(-5.6, 7), "dua", "amca"], [...R(-8.3, 13.6), g, R(-5.6, 7), "dua", "hanim"], [...Q(4.2, -4.4), g, Q(7.9, 3), "bagli", "genc"], [...I(1.2, -3.1), g + 1, I(0, -0.9), "dua", "amca", 1], [...I(-0.2, -3.3), g + 1, I(0, -0.9), "dua", "genc", 1], [...R(11, 26.4), g + 0.0, R(20, 25), "bagli", "hanim"]];
  o.yap = () => { if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y], i) => { const [X, Y] = rab(x, y); return mesafe(TABAN, X, Y) > 5 && !icinde(TABAN, X, Y) && (Math.hypot(X, Y) > 170 || i % 4 === 0); }); govde(); ustYapi(); revak(); mihaloglu(); battalKulliye(S, o); battalIc(S, o); };

  /* ================= Sekizgen gövde ================= */
  function govde() {
    const HK = 10.72, pb = sek8(BG.AP + 0.16), F0 = (i) => yuz(S, sD[i], sD[(i + 1) % 8], g);
    S.duvar("bgTas", pb, g - 2.5, g + 0.42, { genis: 4, aralik: 1, kat: 1, katYuk: 4, duzAd: "bgTas", r: renk("#ece5da") }); for (let i = 0; i < 8; i++) { const j = (i + 1) % 8; S.b("bgTas").dort([...pb[i], g + 0.42], [...pb[j], g + 0.42], [...sD[j], g + 0.52], [...sD[i], g + 0.52], [0, 0, 1.5, 0, 1.5, 0.05, 0, 0.05], renk("#e0d8cb")); }
    for (let i = 0; i < 8; i++) {
      const F = F0(i), h = F.l / 2; if (i === 0) { F.sek("bgTas", sekilN(dortN(-h, h, 0.4, HK), [dortN(BG.KB - 0.62, BG.KB + 0.62, 0.42, 2.72)]), -0.14, 0.14); continue; } // kapının yüzü: holün içinde kalır
      const PX = 2.22, P = dortN(-PX, PX, 0.98, 10.02), cer = (k, z, r) => { const L = dortN(-PX + k, PX - k, 0.98 + k, 10.02 - k); for (let q = 0; q < 4; q++) cubuk(S, "bgTas", F.V(...L[q], z), F.V(...L[(q + 1) % 4], z), r, renk("#ece3d6"), 6); };
      const pen = i === 2 || i === 3, x = i === 2 ? 0 : 0.2, W = 0.5, y0 = 1.92, y1 = 3.62; // kuzey ve kuzeybatı pencereleri
      F.sek("bgTas", sekilN(dortN(-h, h, 0.4, HK), [P]), -0.14, 0.14); F.sek("bgTas", sekilN(P, pen ? [dortN(x - W, x + W, y0, y1)] : []), -0.6, 0.47, renk("#f4efe6")); cer(0, -0.02, 0.045); cer(0.1, -0.07, 0.035); cer(0.24, -0.12, 0.028);
      if (!pen) continue; const z = -0.13, TW = 0.72, ty = 4.05, th = 1.0, mr = renk("#c9ccce");
      for (const [a, b, c, d] of [[x - W - 0.2, x - W, y0 - 0.18, y1 + 0.2], [x + W, x + W + 0.2, y0 - 0.18, y1 + 0.2], [x - W, x + W, y1, y1 + 0.2], [x - W, x + W, y0 - 0.18, y0]]) F.sek("bgMermer", sekilN(dortN(a, b, c, d)), -0.45, 0.45 + z + 0.05, mr);
      F.dik("bgKoyu", x - W, x + W, y0, y1, -0.56); F.dik("bgAhsap", x - W, x + W, y0, y1, -0.54, [0, 0, 1, 1], renk("#3a3026")); demirAg(S, F, x - W, x + W, y0, y1, -0.24, { ara: 0.165, r: 0.014 });
      // üstte sivri aynalık: mermer dikdörtgen, kırmızımsı kemer, içinde kitabe ya da küçük kemer
      F.sek("bgMermer", sekilN(dortN(x - 1.12, x + 1.12, ty - 0.1, ty + th + 0.34), [kem(TW + 0.23, ty - 0.09, ty, th + 0.2, 22, x)]), z - 0.02, 0.045, renk("#b9bfc4")); kemerTas(F, "bgTas", TW, th, ty, x, 0.22, 11, z - 0.02, 0.05, (q, r) => renk(["#d9b39f", "#cfa38d", "#e0bfad"][(r() * 3) | 0])); F.sek("bgMermer", sekilN(dortN(x - 0.95, x + 0.95, y1 + 0.2, ty - 0.08)), z - 0.02, 0.05, renk("#c3bcb0"));
      if (i === 2) F.pano("bgKitabe", sekilN(kem(TW, ty - 0.02, ty, th, 22, x)), z + 0.012); else { F.yuzey("bgTas", sekilN(kem(TW, ty - 0.02, ty, th, 22, x)), z + 0.008, 0.25, renk("#efe6d8")); const k = kemerN(0.42, 0.6, ty + 0.02, 14, x); for (let q = 1; q < k.length; q++) cubuk(S, "bgTas", F.V(...k[q - 1], z + 0.012), F.V(...k[q], z + 0.012), 0.022, renk("#e2d8c8"), 5); }
    }
    // avluya bırakılmış devşirme sütun parçaları ve banklar
    for (const [x, y, u, L, q] of [[-3.2, 10.1, 0.12, 1.7, 0.24], [-8.6, 9.6, 0.75, 1.5, 0.23], [-11.9, 7.6, 1.3, 1.2, 0.2]]) { const c = R(x, y), d = [Math.cos(u) * L / 2, Math.sin(u) * L / 2]; cubuk(S, "bgMermer", [c[0] - d[0], c[1] - d[1], g + q], [c[0] + d[0], c[1] + d[1], g + q], q, renk("#dcdad4"), 14); for (const s of [-1, 1]) S.b("bgMermer").geo(new THREE.CircleGeometry(q, 14), new THREE.Matrix4().makeRotationY(s * PI / 2 + u).setPosition(c[0] + s * d[0], g + q, -(c[1] + s * d[1])), renk("#cfccc4")); }
  }
  /* ================= Saçak, onaltıgen kasnak, kurşun kubbe ================= */
  function ustYapi() {
    const k = (L) => L.map(([a, h]) => [a * BG.KS, g + h]), f = BG.FAZ - PI / 8, A = BG.AP; cokTorna(S, "bgTas", C, k([[A, 10.7], [A + 0.05, 10.74], [A + 0.05, 10.9], [A + 0.16, 11.02], [A + 0.16, 11.14], [A + 0.3, 11.36], [A + 0.36, 11.42], [A + 0.36, 11.52]]), 8, f, renk("#fbf6ee")); cokTorna(S, "bgKursun", C, k([[A + 0.36, 11.5], [A + 0.44, 11.51], [A + 0.45, 11.62], [A + 0.4, 11.66], [A - 0.7, 12.0]]), 8, f, KURS);
    const K6 = 1 / Math.cos(PI / 16), AK = 6.95, k6 = (L) => L.map(([a, h]) => [a * K6, g + h]); cokTorna(S, "bgTas", C, k6([[AK, 11.7], [AK, 12.76], [AK + 0.06, 12.8], [AK + 0.14, 12.94], [AK + 0.16, 13.02]]), 16, BG.FAZ - PI / 16, renk("#fbf6ee")); cokTorna(S, "bgKursun", C, k6([[AK + 0.16, 13], [AK + 0.25, 13.01], [AK + 0.26, 13.11], [AK + 0.2, 13.15], [6.7, 13.24]]), 16, BG.FAZ - PI / 16, KURS);
    for (let i = 0; i < 8; i++) { const t = BG.FAZ + (i + 0.5) * PI / 4, c = [C[0] + (AK + 0.02) * Math.cos(t), C[1] + (AK + 0.02) * Math.sin(t)]; S.kutu("bgKoyu", c, [-Math.sin(t), Math.cos(t)], g + 12.12, 0.32, 0.04, 0.44, renk("#23211f")); }
    kursunKubbe(S, C, g + 13.2, 6.78, 5.68, 28, { kal: 0.04, alem: 0.62, N: 84 });
  }
  /* ================= Kemerli giriş (revak) ================= */
  function sutunla(c, y, H, r = 0.21) {
    S.kutu("bgMermer", c, e, y, r * 2.9, r * 2.9, 0.16, renk("#d6d4ce")); S.torna("bgMermer", c, [[r * 1.4, y + 0.16], [r * 1.42, y + 0.22], [r * 1.15, y + 0.28]], 18, MER); S.torna("bgSutun", c, [[r * 1.06, y + 0.27], [r, y + H * 0.45], [r * 0.93, y + H - 0.55]], 20, B, 1, 0.25);
    S.torna("bgBaslik", c, [[r * 0.98, y + H - 0.56], [r * 1.12, y + H - 0.52], [r * 1.0, y + H - 0.47]], 18, KIZ); { const y0 = y + H - 0.48, y1 = y + H - 0.1, m = 16, U = (t, k) => { const c2 = Math.cos(t), s2 = Math.sin(t), q = (r * 1.62) / Math.max(Math.abs(c2), Math.abs(s2)), a = r + (q - r) * k ** 1.3; return [c[0] + e[0] * a * c2 + n[0] * a * s2, c[1] + e[1] * a * c2 + n[1] * a * s2, y0 + (y1 - y0) * k]; }; for (let i = 0; i < m; i++) for (let j = 0; j < 3; j++) { const t0 = (i / m) * 2 * PI + PI / 4, t1 = ((i + 1) / m) * 2 * PI + PI / 4; S.b("bgBaslik").dort(U(t0, j / 3), U(t1, j / 3), U(t1, (j + 1) / 3), U(t0, (j + 1) / 3), [i / 4, j / 6, (i + 1) / 4, j / 6, (i + 1) / 4, (j + 1) / 6, i / 4, (j + 1) / 6], j === 1 ? renk("#c98a70") : KIZ); } }
    S.kutu("bgBaslik", c, e, y + H - 0.11, r * 3.5, r * 3.5, 0.12, renk("#c58f77"));
  }
  function revak() {
    const T = 5.28, SP = 2.78, D = 0.62, tg = (q, r) => { const z = r(); return renk(z < 0.55 ? "#c39581" : z < 0.8 ? "#cfa694" : "#b68672"); };
    const kenar = (a, b, x0, n, en, girAra) => { // kemer dizisi: köşe ayaklarından sonra n açıklık
      const F = yuz(S, a, b, g), h = F.l / 2, sh = [], L = Array.from({ length: n }, (_, i) => -h + x0 + (i + 0.5) * en), W = en / 2 - 0.19, H = Math.min(1.55, W * 1.22); sh.push([-h, SP]); for (const x of L) sh.push(...kemerN(W, H, SP, 20, x)); sh.push([h, SP], [h, T], [-h, T]);
      F.sek("bgAlma", sekilN(sh), -D, D); for (const [i, x] of L.entries()) {
        kemerTas(F, "bgTugla", W, H, SP, x, 0.27, 25, -0.02, 0.05, tg, 11 + i); if (i) sutunla(F.at(x - en / 2, -D / 2), g, SP);
        cubuk(S, "bgAhsap", F.V(x - W - 0.02, SP + 0.02, -D / 2), F.V(x + W + 0.02, SP + 0.02, -D / 2), 0.06, renk("#6d4a30"), 4);
        if (i !== girAra) { F.dik("bgCam", x - W - 0.05, x + W + 0.05, 0.05, SP - 0.05, -D / 2); for (const X of [x - W * 0.33, x + W * 0.33]) F.kutu("demir", X, 0.02, -D / 2, 0.03, SP - 0.05, 0.03, renk("#767b7d")); F.kutu("demir", x, 0.02, -D / 2, 2 * W, 0.05, 0.05, renk("#767b7d")); }
      }
      F.kutu("bgTas", 0, T - 0.1, 0.05, F.l + 0.2, 0.1, 0.14, renk("#ded3c2")); F.kutu("bgKursun", 0, T, 0.12, F.l + 0.5, 0.07, 0.34, KURS); return F;
    };
    const en = (18.58 - 1.05 - 0.75) / 6; kenar(Q(18.58, 0), Q(0, 0), 0.75, 6, en, 3); kenar(Q(0, 0), Q(0, 8), 1.05, 3, (8 - 1.05 - 0.4) / 3, 3);
    // köşe ayağı: altı mermer, üstü örme; doğu ucu ve güney ucu
    for (const [a, b, La, Lb] of [[0.525, 0.525, 1.05, 1.05], [18.2, 0.31, 0.75, 0.62], [0.31, 7.8, 0.62, 0.4]]) { S.kutu("bgMermer", Q(a, b), e, g - 0.4, La + 0.02, Lb + 0.02, 2.05, renk("#c9c6bf")); S.kutu("bgAlma", Q(a, b), e, g + 1.65, La, Lb, SP - 1.63); }
    S.kutu("bgTas", Q(9.3, 2.6), e, g - 0.5, 18.4, 5, 0.6, renk("#d8d0c4")); S.kutu("bgTas", Q(3.05, 5.2), e, g - 0.5, 5.9, 5, 0.59, renk("#d8d0c4"));
    // arka duvarlar ve çıtalı ahşap tavan
    const DV = renk("#efe8dc"), F1 = yuz(S, Q(18.7, 5.2), Q(6, 5.2), g), xq = (a) => 12.35 - a; { const PW = 1.72; F1.sek("bgKaplama", sekilN(dortN(-6.35, 6.35, -0.3, 7.0), [dortN(xq(9.3) - PW + 0.05, xq(9.3) + PW - 0.05, 0.1, 4.9), dortN(xq(14.1) - 0.5, xq(14.1) + 0.5, 1.3, 2.9)]), -0.6, 0.6, DV); pencere(F1, xq(14.1), 0.5, 1.3, 2.9); portal(F1, xq(9.3), PW); }
    const F2 = yuz(S, Q(6, 5.2), Q(6, 7.6), g); F2.sek("bgKaplama", sekilN(dortN(-1.2, 1.2, -0.3, 6.4), [dortN(-0.42, 0.42, 1.25, 2.85)]), -0.6, 0.6, DV); pencere(F2, 0, 0.42, 1.25, 2.85);
    const F3 = yuz(S, Q(6, 7.6), Q(0.3, 7.6), g); F3.sek("bgKaplama", sekilN(dortN(-2.85, 2.85, -0.3, 6.4), [dortN(-0.62, 0.62, 1.15, 2.75)]), -0.6, 0.6, DV); pencere(F3, 0, 0.62, 1.15, 2.75); S.kutu("bgKaplama", Q(18.45, 3), e, g + 4.1, 0.5, 5.8, 2.4, DV); 
    for (const [a, La] of [[3.2, 5.2]]) { S.kutu("bgTas", Q(a, 6.05), e, g, La, 0.24, 0.72, renk("#e4dfd6")); S.kutu("bgTas", Q(5.8, 6.8), e, g, 0.24, 1.6, 0.72, renk("#e4dfd6")); }
    const tv = (L, uv) => S.b("bgLata").dort(...L, uv); tv([qw(0.6, 0.6, 4.75), qw(18.2, 0.6, 4.75), qw(18.2, 5.2, 5.75), qw(5.2, 5.2, 5.75)], [0, 0, 8.8, 0, 8.8, 2.4, 2.3, 2.4]); tv([qw(0.6, 0.6, 4.75), qw(5.2, 5.2, 5.75), qw(5.2, 7.7, 5.75), qw(0.6, 7.7, 4.75)], [0, 0, 2.3, 2.4, 3.5, 2.4, 3.5, 0]);
    // kurşun etek çatı: kuzeye ve batıya akar
    egikKursun(S, qw(18.75, -0.3, T + 0.08), qw(-0.3, -0.3, T + 0.08), qw(18.75, 5.25, 6.75), qw(5.4, 5.25, 6.75)); egikKursun(S, qw(-0.3, -0.3, T + 0.08), qw(-0.3, 8, T + 0.08), qw(5.4, 5.25, 6.75), qw(5.4, 8, 6.75)); cubuk(S, "bgKursun", qw(-0.3, -0.3, T + 0.11), qw(5.4, 5.25, 6.78), 0.06, KURA, 6);
  }
  function pencere(F, x, W, y0, y1) { // demirli, taş söveli, sivri aynalıklı pencere
    const m = renk("#cbbfae"); for (const s of [-1, 1]) F.kutu("bgTas", x + s * (W + 0.09), y0 - 0.16, 0, 0.18, y1 - y0 + 0.34, 0.1, m); F.kutu("bgTas", x, y1, 0, 2 * W, 0.18, 0.1, m); F.kutu("bgTas", x, y0 - 0.16, 0.02, 2 * W, 0.16, 0.14, m); F.dik("bgKoyu", x - W, x + W, y0, y1, -0.5); F.dik("bgAhsap", x - W, x + W, y0, y1, -0.48, [0, 0, 1, 1], renk("#6b4a2e")); demirAg(S, F, x - W, x + W, y0, y1, -0.12, { ara: 0.17 });
    const k = kem(W + 0.12, y1 + 0.24, y1 + 0.3, W * 1.35, 16, x); F.yuzey("bgMermer", sekilN(k), 0.006, 0.25, renk("#efece4")); for (let i = 2; i < k.length; i++) cubuk(S, "bgTas", F.V(...k[i - 1], 0.01), F.V(...k[i], 0.01), 0.035, m, 5);
  }
  function portal(F, x, W) { // öne çıkan, silmeli taş taçkapı
    const G = renk("#d8cfc0"), M2 = renk("#c3bdb1"), NW = 1.12, NH = 3.55, D = 0.45, kt = (w0, y) => { const c = 0.42; return [[x - w0, 0.1], [x + w0, 0.1], [x + w0, y - c], [x + w0 - 0.1, y - 0.12], [x + w0 - c, y], [x - w0 + c, y], [x - w0 + 0.1, y - 0.12], [x - w0, y - c]]; };
    F.sek("bgKaplama", sekilN(dortN(x - W, x + W, -0.3, 5.2), [kt(NW, 0.1 + NH + 0.72)]), -0.62, 0.62 + D, renk("#efe7da")); for (const [k, z, r] of [[0.02, D, 0.06], [0.16, D, 0.035], [0.28, D, 0.05]]) { const L = [[x - W + k, 0.2], [x - W + k, 5.05 - k], [x + W - k, 5.05 - k], [x + W - k, 0.2]]; for (let i = 1; i < 4; i++) cubuk(S, "bgTas", F.V(...L[i - 1], z), F.V(...L[i], z), r, renk("#d2c7b6"), 6); }
    const ic = kt(NW, 4.37); for (let i = 2; i < ic.length; i++) cubuk(S, "bgTas", F.V(...ic[i - 1], D), F.V(...ic[i], D), 0.05, G, 6); cubuk(S, "bgTas", F.V(...ic[ic.length - 1], D), F.V(...ic[0], D), 0.05, G, 6);
    F.sek("bgMermer", sekilN(kt(NW, 4.36), [[[x - 0.76, 0.12], [x + 0.76, 0.12], [x + 0.76, 2.38], [x + 0.5, 2.52], [x, 2.58], [x - 0.5, 2.52], [x - 0.76, 2.38]]]), -0.58, 0.42, M2); for (const s of [-1, 1]) F.kutu("bgMermer", x + s * 0.93, 0.1, -0.12, 0.34, 2.62, 0.09, renk("#b9b3a7")); F.kutu("bgMermer", x, 2.72, -0.12, 2.2, 0.32, 0.09, renk("#bfb9ad"));
    { const k = Array.from({ length: 13 }, (_, i) => { const t = -1 + i / 6; return [x + t * 1.02, 2.72 + 0.42 * (1 - Math.abs(t) ** 2.2)]; }); for (let i = 1; i < 13; i++) cubuk(S, "bgMermer", F.V(...k[i - 1], -0.08), F.V(...k[i], -0.08), 0.045, renk("#c2bfb8"), 5); }
    F.dik("bgYazit", x - 0.5, x + 0.5, 3.42, 3.82, -0.135); for (const [y, H] of [[3.36, 0.05], [3.83, 0.05]]) F.kutu("bgMermer", x, y, -0.13, 1.14, H, 0.05, M2);
    for (const s of [-1, 1]) { const a = F.at(x + s * 0.74, -0.45), d = [F.n[0] * -0.72 + F.d[0] * s * 0.12, F.n[1] * -0.72 + F.d[1] * s * 0.12]; S.b("bgKapi").dort([...a, g + 0.32], [a[0] + d[0], a[1] + d[1], g + 0.32], [a[0] + d[0], a[1] + d[1], g + 2.42], [...a, g + 2.42], [0, 0, 1, 0, 1, 1, 0, 1]); }
    F.kutu("bgMermer", x, -0.1, 0.0, 1.9, 0.42, 1.3, renk("#c9c6be")); S.b("bgHaliK").dort(F.V(x - 0.95, 0.335, 0.62), F.V(x + 0.95, 0.335, 0.62), F.V(x + 0.95, 0.335, -0.1), F.V(x - 0.95, 0.335, -0.1), [0, 0, 1, 0, 1, 1, 0, 1]);
  }
  /* ================= Mihaloğulları türbesi: türbe ile giriş arasındaki küçük kubbeli oda ================= */
  function mihaloglu() {
    const p = qp([[0.3, 7.6], [6.2, 7.6], [6.2, 13.6], [0.3, 13.6]]), c = Q(3.2, 10.4), F = yuz(S, Q(0.3, 7.95), Q(0.3, 13.6), g); F.sek("bgKaplama", sekilN(dortN(-F.l / 2, F.l / 2, -0.4, 6.4)), -0.5, 0.5, renk("#efe8dc")); S.b("bgKursun").duz(ofset(p, 0.18), null, g + 6.42, KURS, 4); S.silme("bgTas", p, g + 6.24, 0.18, 0.16, renk("#ded3c2"));
    cokTorna(S, "bgTas", c, [[3.05, g + 6.4], [3.05, g + 6.95], [3.15, g + 7.02]], 8, BG.FAZ, renk("#fbf6ee")); kursunKubbe(S, c, g + 7.02, 2.85, 1.95, 16, { alem: 0.35, N: 40 });
  }
  return o;
}

/* ================= Dokular ================= */
/** Sık yatay sıralı ince taş: türbenin gövdesi */
const inceTas = () => { const c = blok(740, ["#cdc0ad", "#c6b8a4", "#d3c7b5", "#c0b19d", "#cabba7"], { sira: 12, w0: 0.6, w1: 1.6, derz: "#a79a88", dg: 1.4, yas: 0.13 }), x = c.getContext("2d"), n = c.width, r = rasgele(741); for (let i = 0; i < 1700; i++) { const y = r() * n, l = 40 + r() * 260, X = r() * n; x.strokeStyle = `rgba(${r() < 0.6 ? "92,78,62" : "232,220,200"},${0.05 + r() * 0.13})`; x.lineWidth = 0.6 + r() * 1.8; for (const o of [0, -n]) { x.beginPath(); x.moveTo(X + o, y); x.lineTo(X + o + l, y + (r() - 0.5) * 3); x.stroke(); } } return c; };
/** Almaşık örgü: iki sıra tuğla, bir sıra taş */
const almasikC = () => ciz(1024, 1024, "#d8c6b6", (x, w, h, r) => { const s = 1024 / 12; for (let j = 0; j < 12; j++) { const y = j * s, th = s * 0.56; for (let X = -r() * 60; X < w; ) { const l = 60 + r() * 95; x.fillStyle = ["#d5c5b3", "#ccb9a6", "#ddcfbf", "#c9b29f", "#d6bdac"][(r() * 5) | 0]; x.fillRect(X + 2, y + 2, l - 4, th - 3); X += l; } for (let k = 0; k < 2; k++) for (let X = -r() * 40; X < w; ) { const l = 58 + r() * 14; x.fillStyle = ["#cbab98", "#d0b3a1", "#c3a08c", "#d4baaa"][(r() * 4) | 0]; x.fillRect(X + 1.5, y + th + k * s * 0.22 + 2, l - 3, s * 0.22 - 4.5); X += l; } } lekele(x, w, h, 743, 0.14); });
const mermerC = () => ciz(512, 512, "#e9e8e4", (x, w, h, r) => { for (let i = 0; i < 70; i++) { x.strokeStyle = `rgba(${r() < 0.75 ? "128,128,126" : "255,255,255"},${0.03 + r() * 0.1})`; x.lineWidth = 1 + r() * r() * 8; const a = r() * w * 1.4 - w * 0.4, d = 150 + r() * 260; x.beginPath(); x.moveTo(a, -10); x.bezierCurveTo(a + d * 0.3, h * 0.3, a + d * 0.6, h * 0.65, a + d, h + 10); x.stroke(); } lekele(x, w, h, 131, 0.1); });
// Yeşil zeminli kitabeler: satırları okunamadığı için yazı değil, satır düzeninde kıvrık dallı bezeme
const kitabe = (w, h, n, kemerli) => ciz(w, h, "#2f5a44", (x) => { lekele(x, w, h, 745, 0.18); x.save(); if (kemerli) { x.beginPath(); for (let i = 0; i <= 50; i++) { const f = PI * (1 - i / 50), s = Math.abs(Math.cos(f)); x.lineTo(w / 2 + (w / 2 - 12) * Math.cos(f), h - (h - 14) * (0.66 * Math.sqrt(Math.max(0, 1 - s ** 2.6)) + 0.34 * (1 - s))); } x.clip(); } const s = h / n; for (let j = 0; j < n; j++) { const Y = h - (j + 0.5) * s; x.strokeStyle = "rgba(196,208,180,.85)"; x.lineWidth = 4; x.beginPath(); x.moveTo(0, Y + s / 2); x.lineTo(w, Y + s / 2); x.stroke(); const m = Math.round(w / (s * 0.86)); for (let i = 0; i < m; i++) sarma(x, (i + 0.5) * (w / m), Y, s * 0.4, (i + j) % 2 ? 1 : -1, { dal: "rgba(205,216,190,.9)", yaprak: ["rgba(214,224,200,.95)", "rgba(180,198,168,.9)"], cicek: ["#d6e0c8", "#b9c9ac", "#2f5a44"], kalin: 4, bas: i }); } x.restore(); });
const lataC = () => ciz(512, 512, "#7a5a34", (x, w, h, r) => { for (let i = 0; i < 32; i++) { const y = i * 16; x.fillStyle = ["#a98149", "#9c7440", "#b48c54", "#8f6a3a"][(r() * 4) | 0]; x.fillRect(0, y + 1, w, 11); x.fillStyle = "rgba(30,18,8,.75)"; x.fillRect(0, y + 12, w, 4); } for (const X of [0, 256]) { x.fillStyle = "#6a4a28"; x.fillRect(X, 0, 16, h); } });
const ahsapC = () => ciz(256, 256, "#efe4d8", (x, w, h, r) => { for (let i = 0; i < 130; i++) { x.fillStyle = `rgba(50,24,10,${0.04 + r() * 0.13})`; x.fillRect(r() * w, 0, 1 + r() * 3, h); } });
const kapiC = () => ciz(512, 1024, "#35543f", (x, w, h, r) => { for (let i = 0; i < 130; i++) { x.fillStyle = `rgba(${r() < 0.6 ? "10,24,16" : "140,170,140"},${0.05 + r() * 0.1})`; x.fillRect(r() * w, 0, 1 + r() * 4, h); } for (const [Y, H] of [[60, 230], [330, 330], [700, 250]]) { x.strokeStyle = "#1c3023"; x.lineWidth = 10; x.strokeRect(70, Y, w - 140, H); x.strokeStyle = "#5b7d64"; x.lineWidth = 4; x.strokeRect(84, Y + 14, w - 168, H - 28); gul(x, w / 2, Y + H / 2, 54, ["#6f9278", "#4b6d55", "#1c3023"]); } });
const kilimC = () => ciz(256, 128, "#5a2a28", (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = ["#7f3a30", "#2f4a58", "#a8843e", "#3e2a2a"][i % 4]; x.fillRect(i * 32, 8, 32, h - 16); for (let j = 0; j < 3; j++) { x.fillStyle = ["#d8c08a", "#8a3a30", "#2c4450"][(i + j) % 3]; x.beginPath(); x.moveTo(i * 32 + 16, 18 + j * 32); x.lineTo(i * 32 + 28, 32 + j * 32); x.lineTo(i * 32 + 16, 46 + j * 32); x.lineTo(i * 32 + 4, 32 + j * 32); x.fill(); } } });

let onb = null; unutulacak(() => (onb = null));
export function battalMalzeme() {
  if (onb) return onb; const D = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.86, ...o }), tk = (c) => doku(c, { tekrar: false });
  onb = {
    ...battalIcMalzeme(), ...battalKulliyeMalzeme(),
    bgTas: isle(D({ map: doku(inceTas()), roughness: 0.92 }), "tas", { uv: [4, 4], guc: 0.3, kabart: 0.7, doy: 0.2 }), bgKaplama: isle(D({ map: doku(blok(751, ["#cbbdaa", "#d4c8b7", "#c1b29e", "#d6cab9"], { sira: 9, w0: 0.7, w1: 1.5, derz: "#8c7d6b", dg: 2, yas: 0.15 })), roughness: 0.9 }), "tas", { uv: [4, 4], guc: 0.3, kabart: 0.6, doy: 0.2 }),
    bgAlma: isle(D({ map: doku(almasikC()), roughness: 0.93 }), "puruzlu", { uv: [4, 4], guc: 0.4, kabart: 0.8, doy: 0.2 }), bgTugla: isle(D({ map: doku(ciz(128, 128, "#ffffff", (x, w, h) => lekele(x, w, h, 752, 0.2))), roughness: 0.95 }), "puruzlu", { uv: [2, 2], guc: 0.5, kabart: 0.8, doy: 0.3 }),
    bgMermer: isle(D({ map: doku(mermerC()), roughness: 0.6 }), "puruzlu", { uv: [2, 2], guc: 0.2, kabart: 0.35, doy: 0.1 }), bgSutun: D({ map: doku(mermerC()), color: "#c4c6c6", roughness: 0.5 }), bgBaslik: isle(D({ map: doku(mermerC()), roughness: 0.85 }), "puruzlu", { uv: [1, 1], guc: 0.5, kabart: 0.9, doy: 0.2 }),
    bgKursun: isle(D({ map: doku(ciz(256, 256, "#ffffff", (x, w, h, r) => { lekele(x, w, h, 753, 0.22); for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(${r() < 0.5 ? "40,44,50" : "200,206,214"},${0.05 + r() * 0.1})`; x.fillRect(r() * w, r() * h, 2 + r() * 5, 20 + r() * 70); } })), roughness: 0.62, metalness: 0.25 }), "puruzlu", { uv: [4, 4], guc: 0.25, kabart: 0.3, doy: 0 }),
    bgKitabe: D({ map: tk(kitabe(640, 460, 5, 1)), roughness: 0.75 }), bgYazit: D({ map: tk(kitabe(640, 256, 2)), roughness: 0.75 }), bgLata: D({ map: doku(lataC()), roughness: 0.8 }), bgAhsap: isle(D({ map: doku(ahsapC()), roughness: 0.7 }), "ahsap", { uv: [2, 2], guc: 0.45, kabart: 0.5, doy: 0.3 }), bgKapi: D({ map: tk(kapiC()), roughness: 0.6 }), bgHaliK: D({ map: tk(kilimC()), roughness: 1 }),
    bgKoyu: D({ color: "#14120f", roughness: 1 }), bgCam: D({ color: "#cfdcda", transparent: true, opacity: 0.16, roughness: 0.08, metalness: 0.1, depthWrite: false })
  };
  return onb;
}
