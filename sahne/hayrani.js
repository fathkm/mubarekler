// SEYYİD MAHMUD HAYRÂNÎ TÜRBESİ (Akşehir): moloz ve devşirme taştan kare gövde, üstünde tuğladan on altı dilimli gövde ve külah, sırlı tuğla ve çini parçaları
// Dayanak: Commons fotoğrafları (Nabbegat 2025, CC BY-SA 4.0; Nedim Ardoğa 2013, CC BY-SA 3.0) ve KÜRE Ansiklopedi. Kameralar fotoğraflardan geri çözülüp ölçüler çıkarıldı (ölçek: motosiklet boyu, kapı).
// Yerel eksen K(x, y): türbenin ortasından x kapının baktığı doğuya, y kuzeye, metre. h: meydandan (g) yükseklik.
import * as THREE from "three";
import { renk, B, uz, ccw, icinde } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { yuz, yum, sekilN, dortN, kemerN } from "./bursa-ortak.js";
import { tasDuvar, profil, ag, yayN } from "./uc-kumbetler-orgu.js";
import { cokGur } from "./halime-hatun-doga.js";
import { kar, T_ } from "./bursevi-hayrani-doku.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { hyMalzeme } from "./hayrani-doku.js";
import { hyIc, hyCanli } from "./hayrani-ic.js";
import { cevre30, YES } from "./cevre30.js";
import { renkAyar } from "./renk31.js";

const PI = Math.PI, U = [0.899, 0.438], V = [-0.438, 0.899];
export const HX = 4.15, HY = 4.3, HD = 5.33, KAT = 0.5; // yarı en, yarı boy, kare gövdenin boyu, iç zemin
const AP = 3.2, SN = AP * Math.tan(PI / 16), H0 = 5.4, HP = 7.55, HU = 8.34, HL = 8.5; // onaltıgenin apotemi, yarı kenarı, tabanı, panolar, üçgenler, dilimlerin başı
const PR = [[3.12, HL], [3.08, 9.4], [3.02, 10.3], [2.97, 10.75], [2.82, 11.08], [2.56, 11.5], [2.22, 12.35], [1.87, 13.15], [1.5, 13.88], [1.14, 14.5], [0.78, 15.08], [0.38, 15.62], [0.09, 15.95]]; // fotoğraftaki siluetten
const TUG = T_(["#aa8f80", "#a28778", "#b19a8b", "#9c8072", "#a88d7e", "#b59f91"]), HARC = renk("#d2bfae"), KUL = T_(["#9c7d71", "#917568", "#a2867a", "#8a6d61", "#987b6e"]), HARK = renk("#a38a79"), KSER = renk("#d2ad92"), SIVA = T_(["#e2c39c", "#dab990", "#e8cba6"]);
const MOL = T_(["#a38c7c", "#978172", "#ad9a8a", "#887467", "#9f8877", "#b4a392", "#937a6b", "#7f7068", "#a6917d", "#8e7364"]), MHARC = renk("#9b8877");
const FIR = T_(["#86bab0", "#6aa9a8", "#a3c9bd"]), LAC = T_(["#1f2236", "#24202c", "#1b2138"]), AK = T_(["#d2cfbf", "#c5c4b4"]);
const AHS = renk("#5e3c28"), MER = renk("#dcd4c2"), DEV = T_(["#8f8b84", "#b8a88c", "#c9bda6", "#9a8468"]);

export function hayrani(S) {
  const K = (x, y) => [x * U[0] + y * V[0], x * U[1] + y * V[1]], ab = (x, y) => [x * U[0] + y * U[1], x * V[0] + y * V[1]], g = S.ham(...K(6, 0)), w = (x, y, h) => [...K(x, y), g + h], wi = (x, y, h) => [...K(x, y), g + KAT + h], r = rasgele(667), eng = [], cep = S.cep;
  const dk = (a, b, c, d) => ccw([K(a, c), K(b, c), K(b, d), K(a, d)]), gov = dk(-HX, HX, -HY, HY), TR = 1.0;
  // Meydan ile türbeyi saran geçit düz; çevresindeki park bir metre yüksektir
  const DUZ = [[-7, -5.6], [4.4, -5.6], [4.4, -10], [8, -16], [14, -24], [34, -26], [34, 26], [6.4, 24], [5.8, 12], [4.9, 6.4], [-7, 6.4]];
  const uzk = (x, y) => { let m = 99; DUZ.forEach((a, i) => { const b = DUZ[(i + 1) % DUZ.length], l = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2, t = Math.max(0, Math.min(1, ((x - a[0]) * (b[0] - a[0]) + (y - a[1]) * (b[1] - a[1])) / l)); m = Math.min(m, Math.hypot(a[0] + (b[0] - a[0]) * t - x, a[1] + (b[1] - a[1]) * t - y)); }); return m; };
  const yer = (X, Y, h) => { const [x, y] = ab(X, Y), d = Math.hypot(x, y); if (d > 44) return h; let z = 0; if (x > 2.6 && x < 4.45 && y > -10 && y < -7.8) z = (TR * (4.4 - x)) / 1.8 - 0.15; else if (!icinde(DUZ, x, y)) z = TR * yum(0.05, 0.4, uzk(x, y)); const k = yum(15, 40, d); return (g + z) * (1 - k) + h * k; };
  const serbest = (X, Y) => { const [x, y] = ab(X, Y); if (Math.abs(x) > HX + 0.3 || Math.abs(y) > HY + 0.3) return undefined; if (x > 2.4 && x < HX + 0.9 && Math.abs(y) < 0.4) return true; const a = Math.abs(x), b = Math.abs(y); if ((a < 2.45 && b < 2.45) || (a < 2.95 && b < 0.95) || (b < 3.05 && a < 0.95)) return !eng.some(([p, q, s, t]) => x > p - 0.25 && x < q + 0.25 && y > s - 0.25 && y < t + 0.25); return false; };
  const o = {
    merkez: [0, 0], yari: 7, on: U, yer, serbest, icKat: g + KAT, P: g + KAT, g, K, ab, eng, T: K, icMerkez: [0, 0], tepe: 15.5, vakit: "sabah", hedefKay: [0, 0], dolu: [gov], engeller: [],
    sil: (b) => Math.hypot(...b.m) < 6.5 || (b.ek && Math.hypot(...b.m) < 17), alan: [["cim", ccw([[-30, -30], [16, -30], [16, 30], [-30, 30]].map((q) => K(...q)))], ["mermerZ", ccw(DUZ.map((q) => K(...q)))], ["mermerZ", dk(-8, 2.6, -10, -7.8)]],
    agac: [[-11, -9, 1.25], [-14, -3, 1.35], [-12.5, 4, 1.2], [-10.5, 10, 1.3], [-4, 12.5, 1.15], [2, 14, 1.2], [1.2, 10.6, 0.95], [-17, 11, 1.4], [-18, -11, 1.35], [-8, -15, 1.3], [-1.5, -17, 1.1], [4, -22, 1.2], [-21, 1, 1.4], [-3, 20, 1.3], [3, 21, 1.1], [-12, 20, 1.35], [-13, -21, 1.3], [-22, -19, 1.4], [-24, 9, 1.4], [3.2, 28, 1.2]].map(([x, y, s]) => ["cam", ...K(x, y), s]),
    bakis: { u: K(0.9, -0.44), e: 0.08, d: 20 }, yuru: [...K(10, -1.5), ...K(4.2, 0)], icMalzeme: hyMalzeme, icCanli: (Q, sahne) => hyCanli(o, S, Q, sahne),
    insan: () => [[...K(1.5, -0.9), g + KAT, K(-0.6, -0.5), "dua", "amca", 1], [...K(-0.6, 1.75), g + KAT, K(-0.6, -0.4), "bagli", "hanim", 1], [...K(7.6, 2.2), g, K(0, 0), "bagli", "genc"]]
  };
  o.ziyaret = () => [
    { yol: [w(24, -13, 5.2), w(17.5, -9.5, 2.6)], bak: w(0, 0, 7.4), ad: "Seyyid Mahmud Hayrânî Türbesi", yazi: "Seyyid Mahmud Hayrânî 13. yüzyılda Akşehir'de yaşadı ve hicrî 667'de (1268-69) vefat etti. Türbenin altı kare taş gövde, üstü on altı dilimli tuğla gövde ve külahtır." },
    { yol: [w(15, -6, 1.7), w(13, -4, 1.7)], bak: w(0, 0, 9.3), ad: "Dilimli gövde ve çiniler", yazi: "Dilimlerin arası dar şeritlerle, üstü firuze ve lacivert sırlı tuğla kuşaklarla süslüdür. Panolardaki çini parçalarının Akşehir Sarayı'nın yıkıntılarından toplandığı düşünülür." },
    { yol: [w(9, 0.6, 1.9), w(7.4, 0.2, 1.75)], bak: w(4.1, 0.1, 2.35), ad: "Kapı ve onarım kitabesi", yazi: "Kapı doğudadır. Üstündeki kitabe türbenin 812'de (1409-10) torunları tarafından yenilendiğini bildirir. Yazı fotoğraflarda okunmadığı için modelde levha boş bırakıldı. Özgün ahşap kapı kanadı müzededir." },
    { yol: [w(5.4, 0.1, 1.9), wi(3.75, 0.1, 1.62), wi(3.2, 0.2, 1.62)], bak: wi(-1.2, -0.35, 0.95), ad: "İçeride", yazi: "Köşelerdeki ayaklara oturan dört geniş kemer tuğla kubbeyi taşır. Üç duvarda birer pencere vardır; zemine halılar serilmiştir. Güney penceresinin içinde yazılı bir mezar taşı durur." },
    { yol: [wi(1.5, 1.5, 1.66), wi(0.4, 1.75, 1.7)], bak: wi(-0.75, -0.4, 0.75), ad: "Sandukalar", yazi: "Seyyid Mahmud Hayrânî burada kardeşi Ahmed ve torunlarından Seyyid Ali ile birlikte yatar. Yeşil örtülü üç sanduka sonradan yapılmıştır. Burada ayakta, sessizce Fâtiha okunur." },
    { yol: [wi(1.2, 1.6, 1.6), wi(1.7, 1.2, 1.5)], bak: wi(-0.7, -0.6, 4.7), ad: "Tuğla kubbe", yazi: "Kubbe ve ona geçişi sağlayan köşe üçgenleri tuğladandır. Oymalı özgün ahşap sandukalar 20. yüzyıl başında çalınmış, sonra ele geçirilmiştir; bugün Türk ve İslâm Eserleri Müzesi'ndedir." },
    { yol: [wi(2.1, 0.5, 1.62), wi(3.6, 0, 1.7), w(6.4, 0.3, 2), w(10, 5, 1.8), w(14, 10, 1.75)], bak: w(0, 0, 8), ad: "Meydandan bakış", yazi: "Türbe bir zamanlar zâviye, mescid, hamam ve çeşmeyle birlikteydi. Bunlardan yalnız Ferruh Şah Mescidi günümüze ulaştı." }
  ];
  o.yap = () => { if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => Math.hypot(x, y) > 26); kare(); onaltigen(); dilimler(); cevre(); hyIc(S, o); };
  const Y = (ad) => S.b(ad), sec = (L) => L[(r() * L.length) | 0], F4 = { d: yuz(S, K(HX, -HY), K(HX, HY), g), k: yuz(S, K(HX, HY), K(-HX, HY), g), b: yuz(S, K(-HX, HY), K(-HX, -HY), g), g: yuz(S, K(-HX, -HY), K(HX, -HY), g) }; o.F4 = F4;

  /* ================= Kare taş gövde ================= */
  function kare() {
    const PW = 0.52, py0 = 0.86, py1 = 2.2;
    for (const [ad, F] of Object.entries(F4)) {
      const h2 = F.l / 2, kapi = ad === "d", e = ad === "d" || ad === "b" ? 0 : 0.012, d = kapi ? dortN(-0.58, 0.58, KAT, KAT + 2.0) : dortN(-PW, PW, py0, py1); F.sek("hyHarc", sekilN(dortN(-h2 + e, h2 - e, -1, HD), [d]), -0.5, 0.5, MHARC);
      // Devşirme taşlar: fotoğraftaki yerlerinde
      const DT = { d: [[1.835, 0.73, 0.24, 0.92, 2], [3.78, 1.7, 0.8, 0.46, 3], [-2.65, 2.33, 1.3, 0.22, 1], [-3.48, 0.8, 0.44, 0.23, 2], [3.0, 2.42, 1.8, 0.07, 2], [0.95, 0.95, 0.5, 0.12, 2], [-4.12, 0.75, 0.16, 1.7, 2], [4.12, 1.1, 0.18, 0.9, 2], [-3.72, 4.25, 0.5, 0.36, 1]], g: [[3.55, 4.1, 0.78, 0.66, 0], [2.35, 4.05, 0.72, 0.4, 2], [3.75, 3.05, 0.5, 0.42, 1], [3.78, 2.2, 0.46, 0.46, 1], [3.7, 0.7, 0.6, 0.9, 1], [1.6, 2.6, 0.9, 0.18, 1], [-1.9, 1.9, 1.0, 0.2, 2]], b: [[-2.35, 2.42 - 0.85, 0.72, 0.8, 1], [-2.1, 0.75, 0.8, 0.5, 2], [2.35, 1.3, 1.05, 0.88, 0], [2.35, 0.6, 1.0, 0.62, 2], [-1.6, 1.5, 0.35, 0.62, 3]], k: [[2.6, 1.3, 0.8, 0.5, 1], [-2.9, 0.9, 0.7, 0.8, 2], [-3.6, 3.2, 0.7, 0.4, 0]] }[ad];
      // Tek tek moloz taşlar: açıklığın iki yanı, altı ve üstü ayrı örülür; devşirme taşların yeri boş kalır
      { const TK = takim(S, "hy", { r, L: TUG, dz: HARC }), pw = kapi ? 0.67 : PW + 0.01, ya = kapi ? 2.7 : 2.34, u = h2 - 0.02, bos = (x, z) => DT.some(([X, Y0, W, H]) => Math.abs(x - X) < W / 2 + 0.03 && z > Y0 - 0.03 && z < Y0 + H + 0.03) || (kapi && x > -0.16 && x < 0.52 && z > 2.7 && z < 3.5), M = (a, b, c = 0) => F.V(a, b, c + 0.006), op = { boy: [0.1, 0.24], en: [0.16, 0.5], bos, ad: "Tas" };
        const or = (z0, z1, a, b) => TK.moloz(M, z0, z1, a, b, MOL, MHARC, { ...op, harcsiz: 1 }); or(-0.12, ya, -u, -pw); or(-0.12, ya, pw, u); if (!kapi) or(-0.12, py0 - 0.02, -pw, pw); or(ya, HD - 0.03, -u, u); }
      // Atkı taşı gibi uzanan ahşap hatıllar
      F.kutu("hyAhsap", kapi ? 0.08 : 0, kapi ? 2.52 : 2.2, -0.05, kapi ? 3.13 : 2.0, kapi ? 0.17 : 0.13, 0.22, AHS); if (!kapi) { for (const s of [-1, 1]) for (const [y, L] of [[1.0, 0.4], [1.45, 0.3], [1.85, 0.35]]) if (ad !== "k" || s > 0 || y < 1.2) F.kutu("hyAhsap", s * (PW + L / 2 + 0.03), y, -0.03, L, 0.07, 0.1, AHS);
        for (const s of [-1, 1]) F.kutu("hyAhsap", s * (PW - 0.045), py0, -0.16, 0.09, py1 - py0, 0.12, AHS); for (const [y, h] of [[py0, 0.09], [py1 - 0.09, 0.09], [1.72, 0.06]]) F.kutu("hyAhsap", 0, y, -0.16, 2 * PW, h, 0.1, AHS); F.kutu("hyAhsap", 0, py0, -0.16, 0.08, py1 - py0, 0.09, AHS); F.yuzey("isikCam", sekilN(d), -0.22, 1); for (let i = 1; i < 7; i++) cubuk(S, "hyDemir", F.V(-PW + i * 0.149, py0, -0.07), F.V(-PW + i * 0.149, py1, -0.07), 0.009, renk("#2a2523"), 5); for (let i = 1; i < 9; i++) cubuk(S, "hyDemir", F.V(-PW, py0 + i * 0.149, -0.07), F.V(PW, py0 + i * 0.149, -0.07), 0.009, renk("#2a2523"), 5); }
      for (const [x, y, W, H, c] of DT) { const n = 10, p = []; for (let i = 0; i < 4; i++) { const [a, b] = [[-1, -1], [1, -1], [1, 1], [-1, 1]][i], [s, t] = [[-1, -1], [1, -1], [1, 1], [-1, 1]][(i + 1) % 4]; for (let k = 0; k < n / 2; k++) { const q = k / (n / 2), m = 0.985 + r() * 0.03; p.push([x + ((a + (s - a) * q) * W * m) / 2, y + H / 2 + ((b + (t - b) * q) * H * m) / 2]); } } F.sek("hyTas", sekilN(p), -0.02, 0.034 + r() * 0.012, kar(DEV[c], 0.94 + r() * 0.1)); }
    }
    { const F = F4.d; // kapı: ahşap kasa, içe açık iki kanat, basamaklar
      for (const s of [-1, 1]) F.kutu("hyAhsap", s * 0.62, KAT, -0.07, 0.1, 2.04, 0.2, AHS); F.sek("hyAhsap", sekilN([[-0.67, 2.44], [0.67, 2.44], [0.67, 2.54], [0, 2.62], [-0.67, 2.54]]), -0.14, 0.18, AHS); for (const [x, y, L, H] of [[-1.13, 1.13, 0.92, 0.08], [-0.77, 1.9, 0.2, 0.19], [0.75, 2.06, 0.17, 0.17], [0.74, 0.86, 0.17, 0.26], [-0.82, 0.92, 0.26, 0.28]]) F.kutu("hyAhsap", x, y, -0.02, L, H, 0.1, AHS);
      for (const s of [-1, 1]) { const a = s < 0 ? 1.42 : 1.5, m0 = F.at(s * 0.56, -0.2), d = [-F.d[0] * s * Math.cos(a) - F.n[0] * Math.sin(a), -F.d[1] * s * Math.cos(a) - F.n[1] * Math.sin(a)], G = yuz(S, m0, [m0[0] + d[0] * 0.55, m0[1] + d[1] * 0.55], g), KP = renk("#7c4a34"); G.kutu("hyAhsap", 0, KAT + 0.02, 0, 0.55, 1.93, 0.05, KP); for (const z of [-1, 1]) for (const [y, h] of [[0.14, 0.78], [1.02, 0.3], [1.42, 0.42]]) { G.sek("hyAhsap", sekilN(dortN(-0.2, 0.2, KAT + y, KAT + y + h), [dortN(-0.155, 0.155, KAT + y + 0.045, KAT + y + h - 0.045)]), z > 0 ? 0.025 : -0.043, 0.018, kar(KP, 0.72)); } cubuk(S, "hyDemir", G.V(0.2, KAT + 0.98, 0.06), G.V(0.08, KAT + 0.98, 0.07), 0.013, renk("#a8a49c"), 6); }
      F.kutu("hyMermer", 0, KAT - 0.16, 0.0, 1.5, 0.16, 0.34, MER); F.kutu("hyMermer", 0, KAT - 0.02, -0.5, 1.16, 0.02, 0.9, MER); F.kutu("hyTas", -0.28, -0.2, 0.34, 2.8, 0.54, 0.68, renk("#7d726a")); F.kutu("hyTas", -0.28, -0.2, 0.52, 2.86, 0.36, 1.04, renk("#85796f"));
      F.kutu("hyMermer", 0.18, 2.75, 0.0, 0.58, 0.72, 0.06, renk("#b9a27c")); F.pano("hyKitabe", sekilN(dortN(-0.09, 0.45, 2.77, 3.45)), 0.034); cubuk(S, "hyDemir", F.V(0.5, HD, 0.03), F.V(0.46, 2.72, 0.03), 0.008, renk("#22201f"), 4); }
    // Koyu saçak kapağı ve hafif eğimli dam
    S.silme("hyTas", gov, g + HD - 0.02, 0.06, 0.05, renk("#a8947a")); S.silme("hyDemir", gov, g + HD + 0.04, 0.13, 0.12, renk("#2b2c2f")); const N = 64; ag(Y("hyDuz"), (i, j) => { const t = (i / N) * 2 * PI, c = Math.cos(t), s = Math.sin(t), q = Math.min((HX + 0.12) / (Math.abs(c) || 1e-6), (HY + 0.12) / (Math.abs(s) || 1e-6)), R = j ? 3.1 : q; return [...K(R * c, R * s), g + HD + (j ? 0.34 : 0.17)]; }, N, 1, renk("#8d8375"));
  }

  /* ================= Tuğla onaltıgen ================= */
  const tetha = (i) => ((i + 0.5) * PI) / 8, yn = (t) => K(Math.cos(t), Math.sin(t)); // i: doğudan kuzeye doğru sayılan dilim
  const MM = (i) => { const n = yn(tetha(i)), t = [-n[1], n[0]]; return (u, h, d = 0) => [n[0] * (AP + d) + t[0] * u, n[1] * (AP + d) + t[1] * u, g + h]; };
  function onaltigen() {
    const NW = 0.335, y0 = 6.98, H = 0.36, ky = (u) => { const s = Math.min(1, Math.abs(u) / NW); return y0 + H * (0.66 * Math.sqrt(Math.max(0, 1 - s ** 2.6)) + 0.34 * (1 - s)); }, ters = (h) => { if (h <= y0) return NW; let a = 0, b = NW; for (let k = 0; k < 18; k++) { const m = (a + b) / 2; if (ky(m) > h) a = m; else b = m; } return a; }, rows = (a, b) => { const n = Math.round((b - a) / 0.084); return Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n); };
    for (let i = 0; i < 16; i++) {
      const M = MM(i), rk = (k = 1) => () => kar(sec(TUG), (0.93 + r() * 0.12) * k), O = { r, en: [0.19, 0.27], g: 0.013, gu: 0.016, dd: 0.014, derz: HARC };
      tasDuvar(Y("hyTugla"), M, rows(H0, HP), () => [-SN, SN], { ...O, delik: [{ u0: -NW, u1: NW, alt: H0 - 1, ust: ky }], renk: rk() }); const MI = (u, h, d = 0) => M(u, h, d - 0.055); tasDuvar(Y("hyTugla"), MI, rows(H0, y0 + H - 0.004), (h) => { const q = Math.max(0.012, ters(h)); return [-q, q]; }, { ...O, renk: rk(0.95) });
      const yol = [[-NW, H0], ...kemerN(NW, H, y0, 16), [NW, H0]]; for (let k = 1; k < yol.length; k++) Y("hyTugla").dort(M(...yol[k - 1], 0), M(...yol[k], 0), M(...yol[k], -0.06), M(...yol[k - 1], -0.06), [0, 0, 0.1, 0, 0.1, 0.02, 0, 0.02], kar(HARC, 0.68)); profil(Y("hyTugla"), M, [[-NW - 0.035, H0], [-NW - 0.035, HP - 0.02], [NW + 0.035, HP - 0.02], [NW + 0.035, H0]], [[-0.012, 0], [-0.012, 0.012], [0.012, 0.012], [0.012, 0]], kar(TUG[3], 0.85));
      // Üçgen alınlıklar
      tasDuvar(Y("hyTugla"), (u, h, d = 0) => M(u, h, d - 0.02), rows(HP, HU - 0.12), (h) => { const q = Math.max(0.01, (SN - 0.1) * (1 - (h - HP) / (HU - 0.11 - HP))); return [-q, q]; }, { ...O, renk: rk(0.98) }); profil(Y("hyTugla"), M, [[SN, HP], [0, HU], [-SN, HP]], [[-0.005, -0.1, 0.7], [-0.005, 0.03, 0.9], [0.045, 0.034, 1.05], [0.05, 0.018, 0.75], [0.095, 0.018, 1], [0.1, -0.03, 0.6]], TUG[2]); profil(Y("hyTugla"), M, [[-SN, HP - 0.01], [SN, HP - 0.01]], [[0, 0, 0.7], [0, 0.022, 0.95], [0.045, 0.022, 1.05], [0.045, -0.02, 0.7]], TUG[5]);
      // Üçgenlerin arasından dilimlere kıvrılan yüzey
      ag(Y("hyOrgu"), (a, j) => { const t = -1 + a / 6, k = j / 5, p = M(t * SN, HP + (HU - HP) * (1 - Math.abs(t)), -0.01), q = nokta(i, t, 0, -0.012), e = Math.sin((k * PI) / 2); return [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, p[2] + (q[2] - p[2]) * (k * 0.4 + e * 0.6)]; }, 12, 5, (a, j) => kar(renk("#dcbba2"), 0.72 + 0.28 * (1 - Math.abs(-1 + a / 6)) + 0.04 * j), (a, j) => { const k = j / 5, z0 = HP + (HU - HP) * (1 - Math.abs(-1 + a / 6)); return [a * 0.053, (z0 + (HL - z0) * (k * 0.4 + 0.6 * Math.sin((k * PI) / 2))) / 2 + (1 - Math.abs(-1 + a / 6)) * k * 0.08]; });
      cini(i, MI, ky, NW);
    }
  }
  // Panolardaki çini parçaları (fotoğrafta görülen doğu ve güney panoları)
  function cini(i, M, ky, NW) {
    const kare2 = (no, u, h, W, H, d = 0.01) => { const a = no % 4, b = no >> 2, e = 0.004, u0 = a / 4 + e, u1 = (a + 1) / 4 - e, v1 = 1 - b / 2 - e, v0 = 1 - (b + 1) / 2 + e; Y("hyCini").dort(M(u - W / 2, h - H / 2, d), M(u + W / 2, h - H / 2, d), M(u + W / 2, h + H / 2, d), M(u - W / 2, h + H / 2, d), [u0, v0, u1, v0, u1, v1, u0, v1]); };
    if (i === 0) { kare2(0, 0, 6.88, 0.65, 0.5); kare2(1, 0, 6.53, 0.46, 0.46); } if (i === 1) { kare2(2, 0, 7.12, 0.24, 0.23); kare2(3, 0, 6.78, 0.44, 0.42); } if (i === 2) kare2(7, 0, 6.8, 0.17, 0.17); if (i === 3) kare2(7, 0.02, 6.82, 0.14, 0.14); if (i === 15) { kare2(4, 0, 6.9, 0.65, 0.42); kare2(1, 0, 6.52, 0.46, 0.46); } if (i === 13 || i === 12) kare2(6, 0, 6.88, 0.33, 0.33); if (i === 11) kare2(2, 0, 6.86, 0.24, 0.23);
    if (i === 14) { kare2(4, 0, 6.88, 0.65, 0.46); const a = kemerN(NW - 0.015, 0.35, 6.98, 16), b = kemerN(NW - 0.1, 0.265, 6.98, 16); for (let k = 1; k < a.length; k++) Y("hySir").dort(M(...a[k - 1], 0.012), M(...a[k], 0.012), M(...b[k], 0.012), M(...b[k - 1], 0.012), [0, 0, 1, 0, 1, 1, 0, 1], kar(k % 3 ? FIR[1] : AK[0], 0.95)); }
  }

  /* ================= Dilimli gövde ve külah ================= */
  const L_ = [0]; for (let i = 1; i < PR.length; i++) L_.push(L_[i - 1] + uz(PR[i - 1], PR[i])); const BOY = L_.at(-1);
  function kes(s) { let i = 1; while (i < PR.length - 1 && L_[i] < s) i++; const l = L_[i] - L_[i - 1], k = (s - L_[i - 1]) / l, a = PR[i - 1], b = PR[i]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, (b[1] - a[1]) / l, -(b[0] - a[0]) / l]; }
  // t: dilim içinde -1..1; son onda birler dilimler arasındaki düz şerittir
  function nokta(i, t, s, d = 0) { const [R, h, nr, nh] = kes(s), q = Math.min(1, Math.abs(t) / 0.9), a = tetha(i) + (t * PI) / 16, e = R * (0.78 + 0.22 * Math.sqrt(Math.max(0, 1 - q * q))) + d * nr, n = yn(a); return [n[0] * e, n[1] * e, g + h + d * nh]; }
  // Sırlı tuğla desenleri; j: sıra, c: sıradaki tuğla
  // [dilim içindeki yer, renk, en] listesi döner
  const tekrar = (bas, ara, L = []) => { for (let t = -0.88 + (((bas % ara) + ara) % ara); t < 0.86; t += ara) L.push(t); return L; };
  function desen(i, j) {
    const A = AK, F = FIR, K2 = LAC;
    if (i === 1) return tekrar(j * 0.075, 0.45).map((t) => [t, r() < 0.75 ? A : F, 0.12]); if (i === 13) return tekrar(j * 0.075, 0.45).map((t) => [t, F, 0.09]);
    if (i === 15) { const k = ((j % 8) / 8) * 0.45; return [k, -k, 0.9 - k, k - 0.9].map((t) => [t, F, 0.075]); }
    if (i === 0) return [1, 2, 6, 7].includes(j) ? tekrar(0.03, 0.125).map((t) => [t, j < 3 ? (r() < 0.55 ? K2 : F) : r() < 0.6 ? A : K2, 0.095]) : j > 8 ? tekrar(j % 2 ? 0.1 : 0.3, 0.4).map((t) => [t, A, 0.13]) : [];
    if (i === 14) return j % 2 ? [-0.6, -0.3, 0, 0.3, 0.6].map((t) => [t, K2, 0.055]) : []; if (i === 11) return j % 3 ? [-0.55, -0.18, 0.18, 0.55].map((t) => [t, K2, 0.05]) : [];
    if (i === 12) { if (j < 8) { const k = (j % 5) * 0.09; return [k, -k, 0.45 + k, -0.45 - k].map((t) => [t, K2, 0.07]); } return j % 2 ? tekrar(j % 4 === 1 ? 0.1 : 0.28, 0.36).map((t) => [t, K2, 0.06]) : []; }
    if (i > 3 && i < 11) { const k = ((j % 12) / 12) * 0.9; return [k, -k, 0.9 - k, k - 0.9].map((t) => [t, F, 0.075]); } return j % 4 === 1 ? [[-0.3, A, 0.1]] : [];
  }
  function dilimler() {
    const DS = 0.0845, sira = Math.round(BOY / DS), ds = BOY / sira;
    for (let i = 0; i < 16; i++) {
      ag(Y("hyTugla"), (a, j) => nokta(i, -1 + a / 6, (BOY * j) / 34, -0.014), 12, 34, (a, j) => kar((BOY * j) / 34 > 2.6 ? HARK : HARC, 0.62 + 0.38 * Math.sqrt(Math.max(0, 1 - ((a - 6) / 6) ** 2))), (a, j) => [a * 0.03, j * 0.06]);
      for (let j = 0; j < sira; j++) {
        const s0 = j * ds + 0.012, s1 = (j + 1) * ds - 0.015, sm = (s0 + s1) / 2, [R, h] = kes(sm), yay = ((R * PI) / 8) * 1.22, n = Math.max(1, Math.round(yay / 0.225)), kay = n > 1 && j % 2 ? 0.5 : 0, kul = h > 11.3, band = h > 10.16 && h < 10.345;
        for (let c = 0; c < n + (kay ? 1 : 0); c++) {
          let t0 = -0.9 + (1.8 * (c - kay)) / n, t1 = t0 + 1.8 / n; t0 = Math.max(-0.9, t0) + 0.035 / n; t1 = Math.min(0.9, t1) - 0.035 / n; if (t1 - t0 < 0.02) continue;
          const tm = (t0 + t1) / 2, gr = cokGur(tm * 1.7 + i * 5.3, h * 1.9, 3), siv = h > 10.45 && h < 11.4 + (gr - 0.5) * 0.7 && gr + (h > 10.4 ? 0.14 : 0) > 0.42; let col, ad = "hyTugla", d = (r() - 0.5) * 0.012 + (kul ? 0.006 : 0);
          if (band && !(i === 2 ? r() < 0.75 : r() < 0.08)) { col = kar(sec(i % 2 ? (r() < 0.55 ? FIR : AK) : LAC), 0.9 + r() * 0.2); ad = "hySir"; d = 0.008; } else if (siv) { col = kar(sec(SIVA), 0.97 + r() * 0.05); d = 0.012; t0 -= 0.05 / n; t1 += 0.05 / n; }
          else { col = kar(sec(kul ? KUL : TUG), (0.92 + r() * 0.14) * (i > 3 && i < 11 && !kul ? 1.08 : 1) * (0.9 + 0.2 * gr)); }
          const bol = cep ? 1 : Math.max(1, Math.round((t1 - t0) / 0.24)); for (let b = 0; b < bol; b++) { const a = t0 + ((t1 - t0) * b) / bol, e = t0 + ((t1 - t0) * (b + 1)) / bol, sA = siv ? s0 - 0.01 : s0, sB = siv ? s1 + 0.012 : s1, p = [nokta(i, a, sA, d), nokta(i, e, sA, d), nokta(i, e, sB, d), nokta(i, a, sB, d)], uv = [tm + a * 0.1, sm * 0.25, tm + e * 0.1, sm * 0.25, tm + e * 0.1, sm * 0.25 + 0.016, tm + a * 0.1, sm * 0.25 + 0.016]; Y(ad).dort(...p, uv, col); if (!cep) { const q = [nokta(i, a, s0, -0.014), nokta(i, e, s0, -0.014), nokta(i, e, s1, -0.014), nokta(i, a, s1, -0.014)], kk = kar(col, 0.55); Y("hyTugla").dort(q[0], q[1], p[1], p[0], uv, kk); Y("hyTugla").dort(p[3], p[2], q[2], q[3], uv, kar(col, 0.8)); } }
        }
        if (!kul && h < 10.1) for (const [t, L, e] of desen(i, j)) if (Math.abs(t) < 0.88 && r() > 0.12) Y("hySir").dort(nokta(i, t - e / 2, s0, 0.012), nokta(i, t + e / 2, s0, 0.012), nokta(i, t + e / 2, s1, 0.012), nokta(i, t - e / 2, s1, 0.012), [0, 0, 1, 0, 1, 1, 0, 1], kar(sec(L), 0.85 + r() * 0.25));
        // Dilimler arasındaki sırlı şerit
        { const i2 = (i + 1) % 16, tur = i % 2, yok = kul ? r() < 0.78 : r() < 0.14, col = yok ? kar(kul ? KSER : HARC, kul ? 1 : 0.8) : kar(tur ? (j % 2 ? sec(FIR) : sec(AK)) : j % 2 ? sec(LAC) : sec(TUG), 0.85 + r() * 0.2); if (R > 0.25) { const p = (x, s, d) => nokta(x > 0 ? i : i2, x, s, d); Y(yok ? "hyTugla" : "hySir").dort(p(0.905, s0, 0.004), p(-0.905, s0, 0.004), p(-0.905, s1, 0.004), p(0.905, s1, 0.004), [0, sm / 4, 0.03, sm / 4, 0.03, sm / 4 + 0.016, 0, sm / 4 + 0.016], col); } }
      }
    }
    const T = [0, 0], y = g + PR.at(-1)[1]; S.torna("hyDemir", T, [[0.17, y - 0.16], [0.1, y + 0.02], [0.03, y + 0.1]], 14, renk("#4a4744")); S.torna("altin", T, [[0.02, y + 0.08], [0.07, y + 0.16], [0.075, y + 0.21], [0.02, y + 0.28], [0.045, y + 0.34], [0.045, y + 0.37], [0.012, y + 0.42], [0.01, y + 0.5]], 12); S.b("altin").geo(new THREE.TorusGeometry(0.055, 0.011, 6, 18, 4.7), new THREE.Matrix4().makeTranslation(0, y + 0.56, 0).multiply(new THREE.Matrix4().makeRotationY(0.45)).multiply(new THREE.Matrix4().makeRotationZ(PI / 2 + 0.78)));
  }

  /* ================= Meydan ve park ================= */
  function cevre() {
    const SET = renk("#ffffff"), BEY = renk("#e2ddd2"), set = (p, q, H = TR + 0.24) => { const a = K(...p), b = K(...q), L = uz(a, b), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; S.kutu("hySet", m, d, g - 0.6, L + 0.4, 0.42, H + 0.6, SET); S.kutu("hyMermer", m, d, g + H, L + 0.5, 0.54, 0.09, BEY); (S.duvarHat ||= []).push([a, b]); };
    set([-7, -5.6], [4.2, -5.6]); set([4.4, -5.6], [4.4, -7.75]); set([4.4, -10.05], [8, -16]); set([8, -16], [14, -24]); set([-7, -5.4], [-7, 6.2]); set([-7, 6.4], [4.7, 6.4]); set([4.9, 6.4], [5.8, 12]); set([5.8, 12], [6.4, 24]); set([2.7, -7.78], [4.2, -7.78], 1.24); set([2.7, -10.02], [4.2, -10.02], 1.24);
    for (let i = 0; i < 6; i++) S.kutu("hyMermer", K(4.4 - (i + 0.5) * 0.3, -8.9), U, g - 0.4, 0.31, 2.0, 0.4 + ((i + 1) * TR) / 6, kar(BEY, 0.86 + (i % 2) * 0.05));
    // Lambalar, turuncu çöp kovaları, turkuaz bilgi levhası, parktaki ahşap çit
    for (const [x, y] of [[3.2, -11.6], [2.2, 8.6], [15, 9], [-8.6, -8]]) { const q = K(x, y), z = S.h(...q); S.torna("hyDemir", q, [[0.08, z - 0.2], [0.075, z + 0.5], [0.045, z + 0.55], [0.04, z + 3.9]], 10, renk("#8d979b")); S.torna("fener", q, [[0.1, z + 3.92], [0.17, z + 4.25]], 8); S.torna("hyDemir", q, [[0.2, z + 4.25], [0.02, z + 4.42]], 8, renk("#6e777b")); S.lambaNok.push([...q, z + 4.1]); }
    for (const [x, y] of [[5.2, -10.9], [-9.5, -6.6], [8, 13]]) { const q = K(x, y), z = S.h(...q), M = renk("#2f4c86"); for (const s of [-0.24, 0.24]) cubuk(S, "hyDemir", [q[0] + V[0] * s, q[1] + V[1] * s, z], [q[0] + V[0] * s, q[1] + V[1] * s, z + 0.95], 0.02, M); for (let i = 0; i < 8; i++) { const f = (k) => { const t = (k / 8) * PI; return [q[0] + V[0] * 0.24 * Math.cos(t), q[1] + V[1] * 0.24 * Math.cos(t), z + 0.95 + 0.2 * Math.sin(t)]; }; cubuk(S, "hyDemir", f(i), f(i + 1), 0.02, M); } S.torna("hyDuz", q, [[0.13, z + 0.36], [0.17, z + 0.38], [0.18, z + 0.86], [0.165, z + 0.88], [0.01, z + 0.84]], 14, renk("#e0632a")); }
    { const F = yuz(S, K(5.75, 5.0), K(5.75, 5.9), g), TK = renk("#1f8f8a"), kn = [[-0.45, 0.75], [0.45, 0.75], [0.45, 1.75], ...yayN(0, 1.75, 0.45, 25, 155, 10).map(([a, b]) => [a, b - 0.02]), [-0.45, 1.75]]; F.sek("hyDuz", sekilN(kn), -0.05, 0.1, TK); F.sek("hyDuz", sekilN(dortN(-0.36, 0.36, 0.86, 1.72)), 0.05, 0.012, renk("#eef1ee")); for (let i = 0; i < 9; i++) F.kutu("hyDuz", 0, 1.56 - i * 0.075, 0.064, i ? 0.6 - (i % 3) * 0.05 : 0.42, i ? 0.02 : 0.04, 0.004, renk("#4a5a5a")); F.kutu("hyDuz", 0, -0.2, 0, 0.16, 0.98, 0.08, TK); F.kutu("hyDuz", 0, 2.12, 0, 0.16, 0.18, 0.08, TK); }
    const CIT = renk("#6b5a48"), cit = (p, q) => { const a = K(...p), b = K(...q), L = uz(a, b), n = Math.max(1, Math.round(L / 2.2)), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; for (let i = 0; i <= n; i++) { const m = [a[0] + d[0] * L * (i / n), a[1] + d[1] * L * (i / n)], z = S.h(...m); S.kutu("hyAhsap", m, d, z - 0.3, 0.12, 0.12, 1.35, CIT); if (i < n) { const e = [a[0] + d[0] * L * ((i + 1) / n), a[1] + d[1] * L * ((i + 1) / n)], z2 = S.h(...e); for (const h of [0.3, 0.6, 0.9]) cubuk(S, "hyAhsap", [...m, z + h], [...e, z2 + h], 0.055, CIT, 5); } } }; cit([-13, -13], [-13, 12]); cit([-13, 12], [-4, 16]);
    S.kutu("hyMermer", K(-3, -8.6), U, S.h(...K(-3, -8.6)) - 0.1, 1.5, 0.7, 0.42, renk("#d9d4c8"));
  }
  // Çevre (30. tur): yalnız fotoğraflarda görülen parçalar
  o.agac = [...(o.agac || []), ["cam", -9.6, -9.4, 0.85], ["cam", -10.4, 8.8, 0.9], ["cam", -13.6, 1.6, 0.95]]; renkAyar(o, { hyTugla: [0.88, 0.739, 0.81], hyHarc: [0.95, 0.874, 0.902] }); // 31. tur: fotoğraftan ölçülen renk
  return cevre30(S, o, (A) => {
    // Yamacın ve bahçenin koyu ibreli ağaçları, alçak duvar dibinde çalı
    for (const [x, y] of [[6.4, -8.8], [8.0, -7.8], [4.8, -9.4]]) A.cali([x, y], { R: 0.7, H: 0.9, n: 560, b: 0.07, K: YES.simsir });
  });
}
