// İSMAİL HAKKI BURSEVÎ (Bursa, Tuzpazarı): fevkanî tekke camisi, kıble tarafında yeşil demir şebekeli açık kabir ve hazire
// Dayanak: Commons fotoğrafları (Cumadi 2026, CC BY 4.0; 3210, kamu malı), OSM cami sınırı, KÜRE Ansiklopedi "İsmâil Hakkı Tekkesi". Ölçüler fotoğraftan oranlandı.
// Yerel eksen K(a, b): caminin ortasından a kıble duvarı boyunca doğuya, b kapıya (kuzeye) doğru, metre. h: kuzey avlusundan (g) yükseklik.
import * as THREE from "three";
import { renk, B, uz, ccw } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { yuz, yum, sekilN, dortN, kemerN } from "./bursa-ortak.js";
import { kar, T_, PI2, cali } from "./bursevi-hayrani-doku.js";
import { buMalzeme } from "./bursevi-doku.js";

const HA = 6.5, HB = 9.8, E = [0.957, 0.289], N = [-0.289, 0.957], C = [1.6, -1.075];
const FL = 2.72, SAC = 7.7; // kapı sahanlığı ve saçak
const G = { a0: -1.6, a1: 1.5, b0: -12.45, b1: -10.45, kd: 0.62 }; // şebekenin sınırı, mermer kaidenin boyu
const SV = renk("#7c8472"), SVK = renk("#9ba481"), YES = renk("#0d4a38"), KARA = renk("#17191b"), AH = renk("#cf9668"), DOG = renk("#bb7f52"), MER = renk("#e6dfcf"), TG = renk("#b4614c");
const YAP = T_(["#3f7a34", "#4f8f3e", "#5f9c48", "#356b2d"]), CIC = T_(["#c2357f", "#d8579a", "#e0a02e"]);

export function bursevi(S) {
  const K = (a, b) => [C[0] + a * E[0] + b * N[0], C[1] + a * E[1] + b * N[1]], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * E[0] + Y * E[1], X * N[0] + Y * N[1]]; }, dk = (a0, a1, b0, b1) => ccw([K(a0, b0), K(a1, b0), K(a1, b1), K(a0, b1)]);
  const g = S.ham(...K(0, 12)), gs = Math.max(0.6, Math.min(1.5, S.ham(...K(0, -11)) - g)), GP = g + gs, r = rasgele(1137), gov = dk(-HA, HA, -HB, HB), GM = [(G.a0 + G.a1) / 2, (G.b0 + G.b1) / 2];
  const w = (a, b, h) => [...K(a, b), g + h], wp = (a, b, h) => [...K(a, b), GP + h];
  const yer = (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, Math.abs(a) - 9), Math.max(0, Math.abs(b) - 15)); if (d > 12) return h; const z = g + gs * yum(7.5, -8.2, b); return d > 0 ? z + (h - z) * yum(0, 12, d) : z; };
  // Ziyaretçinin girebildiği yerler: kabrin çevresindeki dar yol
  const serbest = (x, y) => { const [a, b] = ab(x, y); if (a > G.a0 - 0.45 && a < G.a1 + 0.45 && b > G.b0 - 0.45 && b < G.b1 + 0.6) return false; if (Math.abs(a) < HA + 0.3 && b > -HB - 0.25 && b < HB + 2.1) return false; if (b < -12.75 && b > -13.7 && a > -9 && a < 9) return false; return undefined; };
  const o = {
    GP, merkez: K(...GM), yari: 5, on: E, yer, serbest, K, ab, T: K, g, tepe: 5, vakit: "sabah", hedefKay: [0, 0], engeller: [], dolu: [gov, dk(-8.5, 8.5, -13.6, -13)],
    sil: (b) => /Bursev/i.test(b.ad || "") || Math.hypot(b.m[0] - C[0], b.m[1] - C[1]) < 8, alan: [["andezitZ", dk(-8.6, 8.6, -13, 15)], ["andezitZ", dk(-3, 3, 14, 24)]],
    agac: [["cinar", ...K(-6.3, -15.6), 0.75], ["cinar", ...K(9.6, -14.8), 0.62], ["servi", ...K(-8.4, -11.2), 0.6], ["cinar", ...K(-10.6, 14), 0.7], ["servi", ...K(8.2, 13.4), 0.6]],
    bakis: { u: [E[0] - N[0] * 0.03, E[1] - N[1] * 0.03], e: 0.12, d: 7.8 }, yuru: [...K(4.6, -11.6), ...K(1, -11.4)], icMalzeme: buMalzeme,
    insan: () => [[...K(2.75, -10.35), GP, K(0, -11.4), "dua", "amca", 1], [...K(7.4, -12), GP, K(0, -11.4), "bagli", "hanim"]]
  };
  o.ziyaret = () => [
    { yol: [w(3.2, 21.5, 0), w(1.8, 18.4, 0)].map((p) => [p[0], p[1], S.h(p[0], p[1]) + 1.65]), bak: w(0, 9.6, 3.7), ad: "Tekke camisi", yazi: "İsmail Hakkı Bursevî, 1723'te kendi birikimiyle burada bir tekke ve cami yaptırdı. Bugünkü cami 1964'te, eski semâhânenin yerine yeniden yapıldı. İki yandan on altışar basamakla çıkılır." },
    { yol: [w(1.2, 14.4, 2.6), w(0, 13.4, 2.4)], bak: w(0, 9.8, 1.3), ad: "Merdiven altındaki çeşme", yazi: "Tuğla kemerli çeşme, külliyenin ilk hâlini koruyan tek yapısıdır. Kitabesindeki beyitleri İsmail Hakkı Bursevî yazmıştır." },
    { yol: [w(1.4, 15.4, 1.7), w(1.6, 16.2, 1.65)], bak: w(0, 9.8, 4.95), ad: "Kapı kitabesi", yazi: "Altı mısralık Arapça manzume Bursevî'nindir. Son mısra tarih düşürür: “Allah'ın evi tamamlandı; namaz kılın ve ibadet edin.” Hicrî 1135, milâdî 1723." },
    { yol: [w(9.5, 10, 4.4), w(9.4, -2, 4.4), wp(7.4, -10.6, 2.3), wp(4.6, -11.2, 1.7)], bak: wp(0.4, -11.45, 1.75), ad: "Bursevî Hazretleri'nin kabri", yazi: "Kabir caminin kıble tarafındadır. 1900'de onarıldı; mermer mezarın çevresine yeşil boyalı demir şebeke kondu. Burada ayakta, sessizce Fâtiha okunur." },
    { yol: [wp(3.5, -11.75, 1.55), wp(3.05, -11.85, 1.45)], bak: wp(1.55, -11.75, 1.05), ad: "Ayak ucundaki manzume", yazi: "Bu şiiri Bursevî, vefatından üç yıl önce Nakdü'l-hâl adlı eserinde yazdı. Son mısraının harfleri ebced hesabıyla 1137'yi, yani vefat ettiği hicrî yılı verir." },
    { yol: [wp(2.7, -12.75, 1.7), wp(1.2, -12.78, 1.78), wp(-0.4, -12.78, 1.8)], bak: wp(-0.95, -11.45, 2.35), ad: "Baş taşı", yazi: "Kavuklu baş taşı batı yönündedir. Yazıları altın yaldızlıdır; fotoğraflarda bütünüyle okunamadığı için modelde yerlerine bezeme çizildi." },
    { yol: [wp(-1.3, -12.75, 2.1), wp(-1.95, -12.7, 2.05)], bak: wp(-5, -11.6, 0.7), ad: "Hazire", yazi: "Hazirede on sekiz kabir vardır. Eşi Âişe Hanım, oğlu Mehmed Bahâeddin Efendi ve tekkenin şeyhlerinden çoğu burada yatar." },
    { yol: [wp(-1.4, -12.9, 1.8), wp(5, -16, 1.8), wp(9, -21, 1.85)], bak: w(0, -3, 4.5), ad: "Arka sokaktan", yazi: "Kiremit çatılı cami, arkasındaki dar bahçe ve şebekeli kabir Tuzpazarı'nın dar sokakları arasındadır." }
  ];
  o.yap = () => {
    S.yollar = S.yollar.map((y) => { const p = y.p.filter((q) => { const [a, b] = ab(...q); return Math.abs(a) > 9 || Math.abs(b) > 16; }); return p.length > 1 ? { ...y, p } : y; });
    govdeYap(); giris(); kabir(); hazire(); };

  const YZ = (p, q) => yuz(S, p, q, g), F4 = { k: YZ(K(HA, HB), K(-HA, HB)), b: YZ(K(-HA, HB), K(-HA, -HB)), g: YZ(K(-HA, -HB), K(HA, -HB)), d: YZ(K(HA, -HB), K(HA, HB)) };
  // Ahşap kasalı pencere
  function pencere(F, x, y, W, H, acik = 0) { const z = -0.16, q = (X, Y, L, h, d = 0.07) => F.kutu("buAhsap", X, Y, z, L, h, d, AH); for (const s of [-1, 1]) q(x + s * (W / 2 - 0.035), y, 0.07, H); for (const Y of [y, y + H - 0.07]) q(x, Y, W, 0.07); q(x, y, 0.06, H); q(x, y + H * 0.62, W, 0.05); F.yuzey("isikCam", sekilN(dortN(x - W / 2, x + W / 2, y, y + H)), z - 0.04, 1); F.kutu("buMermer", x, y - 0.05, 0.02, W + 0.14, 0.05, 0.26, MER); void acik; }
  const kemerli = (x, W, y, H) => [[x - W, y], [x + W, y], ...kemerN(W, W * 0.95, y + H - W * 0.95, 14, x).reverse()];

  /* ================= Cami gövdesi ================= */
  function govdeYap() {
    const L = { k: [[-4.9, FL + 0.95, 0.95, 1.35], [-2.9, FL + 0.95, 0.95, 1.35], [2.9, FL + 0.95, 0.95, 1.35], [4.9, FL + 0.95, 0.95, 1.35], ...[-4.9, -2.55, 0, 2.55, 4.9].map((x) => [x, FL + 3.42, 1.1, 1.05])] }; for (const y of ["b", "d"]) L[y] = [-7.6, -4.6, -1.6, 1.4, 4.4, 7.4].flatMap((x) => [[x, FL + 0.95, 1.05, 1.5], [x, FL + 3.42, 1.05, 1.05]]); L.g = [];
    for (const [ad, F] of Object.entries(F4)) {
      const h2 = F.l / 2, P = L[ad].map(([x, y, W, H]) => dortN(x - W / 2, x + W / 2, y, y + H)), kapi = ad === "k" ? [dortN(-0.84, 0.84, FL, FL + 2.2)] : [], pk = ad === "g" ? [-4.3, -1.6, 1.6, 4.3].map((x) => kemerli(x, 0.5, 4.75, 1.75)) : [];
      F.dik("buAlmasik", -h2, h2, -1.5, FL - 0.1, 0.02, [0, -0.62, F.l / 2.4, (FL - 0.1) / 2.4], ad === "g" ? SV : B);
      F.sek("buSiva", sekilN(dortN(-h2, h2, FL - 0.1, SAC), [...P, ...kapi, ...pk]), -0.3, 0.3, ad === "k" ? SVK : SV); for (const q of L[ad]) pencere(F, ...q);
      for (const x of ad === "g" ? [-4.3, -1.6, 1.6, 4.3] : []) { F.yuzey("buPetek", sekilN(kemerli(x, 0.5, 4.75, 1.75)), -0.14, 1.5); F.serit("buMermer", kemerli(x, 0.5, 4.75, 1.75), -0.07, 0.012, { r: MER }); F.kutu("buMermer", x, 4.68, 0.03, 1.2, 0.07, 0.14, MER); }
      if (ad === "g") F.dik("buSiva", -h2, h2, -1, FL, 0.03, [0, 0, 5, 1], kar(SV, 0.96));
    }
    // Profilli sıva saçak, oluk ve kiremit çatı; kuzeyde sahanlığı örten geniş çıkma
    const sc = [[0, 0.1, 0.08], [0.1, 0.08, 0.17], [0.18, 0.1, 0.3], [0.28, 0.07, 0.42]]; for (const [y, h, d] of sc) S.silme("buSiva", gov, g + SAC + y, h, d, kar(renk("#c9c4b4"), y ? 1 : 0.9));
    const CIK = 2.35, D = [K(-HA - 0.55, -HB - 0.55), K(HA + 0.55, -HB - 0.55), K(HA + 0.55, HB + CIK), K(-HA - 0.55, HB + CIK)], y0 = g + SAC + 0.36, m = [K(0, -HB + HA), K(0, HB + CIK - HA - 0.6)], T = g + SAC + 2.75, Q = (a, b, c, d, L) => S.b("kiremit").dort([...a, y0], [...b, y0], [...c, T], [...d, T], [0, 0, L / 2.4, 0, L / 2.4 - 2.6, 3, 2.6, 3], B); Q(D[0], D[1], m[0], m[0], 14); Q(D[1], D[2], m[1], m[0], 22.4); Q(D[2], D[3], m[1], m[1], 14); Q(D[3], D[0], m[0], m[1], 22.4);
    for (let i = 0; i < 4; i++) { const a = D[i], b = D[(i + 1) % 4]; S.kutu("buDemir", [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], [b[0] - a[0], b[1] - a[1]].map((v) => v / uz(a, b)), y0 - 0.12, uz(a, b), 0.12, 0.14, KARA); } cubuk(S, "kiremit", [...m[0], T], [...m[1], T], 0.1, B, 8); for (const [i, j] of [[0, 0], [1, 0], [2, 1], [3, 1]]) cubuk(S, "kiremit", [...D[i], y0 + 0.02], [...m[j], T], 0.09, B, 6);
    S.b("buLambri").dort([...K(HA + 0.5, HB), g + SAC], [...K(-HA - 0.5, HB), g + SAC], [...K(-HA - 0.5, HB + CIK - 0.05), g + SAC + 0.2], [...K(HA + 0.5, HB + CIK - 0.05), g + SAC + 0.2], [0, 0, 13.5, 0, 13.5, 2, 0, 2]);
  }

  /* ================= Kapı, sahanlık, çift merdiven, çeşme ================= */
  function giris() {
    const F = F4.k, D = 1.75, LS = 1.95, n = 16, ri = FL / n, tr = 0.275; // F.x: dışarıdan bakana göre sağ
    // Oyma ahşap taç ve kasa
    F.sek("buAhsap", sekilN([[-1.24, FL + 1.98], [1.24, FL + 1.98], [1.24, FL + 2.86], [-1.24, FL + 2.86]], [dortN(-1, 1, FL + 1.9, FL + 2.55)]), 0, 0.07, AH); for (let i = -7; i <= 7; i++) { const x = i * 0.155; F.sek("buAhsap", sekilN([[x - 0.06, FL + 2.84], [x + 0.06, FL + 2.84], [x + 0.06, FL + 2.72], [x + 0.03, FL + 2.66], [x, FL + 2.6], [x - 0.03, FL + 2.66], [x - 0.06, FL + 2.72]]), 0.07, 0.028, kar(AH, 1.25)); }
    const TAC = [[-1.27, FL + 2.9], [1.27, FL + 2.9], [1.27, FL + 3.0]]; for (let i = 0; i <= 28; i++) { const t = 1 - i / 14, u = t * 1.25; TAC.push([u, FL + 3.02 + 0.2 * (1 - Math.abs(t)) + 0.03 * Math.abs(Math.sin(t * 9.4))]); } F.sek("buAhsap", sekilN(TAC), 0, 0.075, kar(AH, 0.92)); F.pano("buOyma", sekilN(TAC), 0.08); F.kutu("buAhsap", 0, FL + 2.85, 0.05, 2.56, 0.05, 0.12, kar(AH, 1.1));
    for (const s of [-1, 1]) { F.kutu("buAhsap", s * 0.94, FL, -0.03, 0.2, 2.24, 0.24, AH); F.kutu("buAhsap", s * 0.42, FL, -0.2, 0.82, 2.2, 0.06, kar(AH, 0.95)); for (const [y, h] of [[0.1, 0.36], [0.54, 0.9], [1.54, 0.56]]) for (const e of h === 0.9 ? [-0.19, 0.19] : [0]) { const W = h === 0.9 ? 0.3 : 0.68; F.sek("buAhsap", sekilN(dortN(s * 0.42 + e - W / 2, s * 0.42 + e + W / 2, FL + y, FL + y + h), [dortN(s * 0.42 + e - W / 2 + 0.045, s * 0.42 + e + W / 2 - 0.045, FL + y + 0.045, FL + y + h - 0.045)]), -0.17, 0.025, kar(AH, 0.8)); } } F.kutu("buAhsap", 0, FL, -0.16, 0.07, 2.2, 0.06, kar(AH, 1.1)); cubuk(S, "buDemir", F.V(0.1, FL + 1.02, -0.13), F.V(0.26, FL + 1.02, -0.11), 0.014, KARA);
    F.kutu("buAhsap", 0, FL + 2.18, 0.05, 2.02, 0.4, 0.09, kar(AH, 0.8)); F.pano("buKitabe", sekilN(dortN(-0.97, 0.97, FL + 2.21, FL + 2.55)), 0.1);
    F.pano("buAd", sekilN(dortN(1.42, 2.28, FL + 1.55, FL + 1.98)), 0.05); F.kutu("buCam", 1.85, FL + 1.53, 0.02, 0.9, 0.47, 0.04); F.kutu("buMermer", -1.75, FL + 1.76, 0.02, 0.66, 0.24, 0.03, renk("#e8e6e2")); F.kutu("buMermer", -1.75, FL + 1.9, 0.03, 0.66, 0.1, 0.03, renk("#c02a3c")); F.kutu("buMermer", -1.78, FL + 0.72, 0.02, 0.72, 0.95, 0.04, renk("#c9cbc9")); F.kutu("buCam", -1.78, FL + 0.77, 0.045, 0.62, 0.85, 0.01);
    for (const s of [-1, 1]) F.kutu("buDemir", s * 1.65, FL + 3.55, 0.17, 0.34, 0.36, 0.3, KARA); F.kutu("buDemir", 0, FL + 4.62, 0.16, 0.46, 0.4, 0.16, KARA); F.kutu("fener", 0, FL + 4.67, 0.245, 0.34, 0.28, 0.01);
    // Sahanlık: altında çeşmenin tuğla kemeri
    const F2 = yuz(S, K(HA, HB + D), K(-HA, HB + D), g), W = 1.05, kn = kemerN(W, 0.72, 1.3, 20), ust = [[-LS, -1], [LS, -1], [LS, FL - 0.12], [-LS, FL - 0.12]], bos = [[-W, -0.4], [W, -0.4], ...kn.slice().reverse()]; F2.sek("buAlmasik", sekilN(ust, [bos]), -0.45, 0.45, B, 1 / 2.4); F2.serit("buAlmasik", kn.slice().reverse(), -0.26, 0.03, { kapali: false, oran: 2, r: TG });
    for (let i = 0; i < 27; i++) { const t = Math.PI * (1 - (i + 0.5) / 27), q = (R, k) => [R * Math.cos(t), 1.3 + k * Math.sin(t)]; const a = q(W + 0.02, 0.74), b = q(W + 0.3, 1.02), dt = 0.036, qq = (R, k, u) => [R * Math.cos(t + u), 1.3 + k * Math.sin(t + u)]; void a; void b; F2.yuzey("buSiva", sekilN([qq(W + 0.02, 0.74, dt), qq(W + 0.27, 0.99, dt), qq(W + 0.27, 0.99, -dt), qq(W + 0.02, 0.74, -dt)]), 0.012, 1, kar(TG, 0.88 + (i % 3) * 0.08)); }
    for (let i = 0; i < 13; i++) { const f = (R, k, u) => { const t = Math.PI * (1 - (i + u) / 13); return [R * Math.cos(t), 1.3 + k * Math.sin(t)]; }; F2.sek("buSiva", sekilN([f(W + 0.29, 1.01, 0.03), f(W + 0.345, 1.065, 0.03), f(W + 0.345, 1.065, 0.97), f(W + 0.29, 1.01, 0.97)]), 0, 0.035, kar(TG, 0.8 + (i % 4) * 0.07)); }
    F2.yuzey("buAlmasik", sekilN(bos), -0.44, 1 / 2.4, renk("#d8cfc4")); F2.kutu("buMermer", 0, 0.2, -0.38, 0.8, 1.32, 0.08, MER); F2.pano("buSahide", sekilN(dortN(-0.34, 0.34, 1.0, 1.46)), -0.335); F2.kutu("buMermer", 0, -0.2, -0.05, 1.7, 0.62, 0.62, MER); F2.kutu("buCam", 0, 0.42, -0.05, 1.4, 0.006, 0.4); cubuk(S, "buVarak", F2.V(0, 0.86, -0.34), F2.V(0, 0.86, -0.2), 0.022, B, 8); cubuk(S, "buVarak", F2.V(0, 0.87, -0.2), F2.V(0, 0.78, -0.18), 0.018, B, 8);
    S.kutu("buMermer", K(0, HB + D / 2 + 0.03), E, g + FL - 0.12, 2 * LS + 0.14, D + 0.12, 0.12, MER);
    for (const s of [-1, 1]) { for (let i = 1; i < n; i++) { const a = s * (LS + (i - 0.5) * tr), h = FL - i * ri; S.kutu("buSiva", K(a, HB + D / 2), E, g - 0.8, tr + 0.005, D - 0.1, h + 0.74, kar(MER, 0.7)); S.kutu("buMermer", K(a, HB + D / 2), E, g + h - 0.06, tr + 0.04, D + 0.06, 0.06, kar(MER, 0.96)); }
      { const L = [[s * LS, -0.8], [s * (LS + (n - 1) * tr), -0.8]]; for (let i = n - 1; i > 0; i--) L.push([s * (LS + i * tr), FL - i * ri - 0.05], [s * (LS + (i - 1) * tr), FL - i * ri - 0.05]); F2.yuzey("buAlmasik", sekilN(s > 0 ? L : L.reverse()), -0.03, 1 / 2.4, B); }
      ray([[s * LS, HB + D - 0.05, FL], [s * (LS + (n - 1) * tr), HB + D - 0.05, ri]]); }
    ray([[-LS, HB + D - 0.05, FL], [LS, HB + D - 0.05, FL]], 1);
    // Çatıyı taşıyan iki kare ahşap ayak: altı siyah demir pabuçlu
    for (const s of [-1, 1]) { S.kutu("buAhsap", K(s * 1.5, HB + D - 0.16), E, g + FL, 0.2, 0.2, SAC - FL + 0.12, DOG); S.kutu("buDemir", K(s * 1.5, HB + D - 0.16), E, g + FL, 0.25, 0.25, 0.94, KARA); } S.kutu("buAhsap", K(0, HB + D - 0.16), E, g + SAC - 0.1, 2 * HA + 0.6, 0.2, 0.24, DOG);
  }
  // Siyah demir korkuluk, çift sıra yaldızlı kıvrımlar
  function ray([p, q], duz) {
    const L = Math.hypot(q[0] - p[0], q[2] - p[2]), n = Math.round(L / 0.21), at = (t, h) => w(p[0] + (q[0] - p[0]) * t, p[1], p[2] + (q[2] - p[2]) * t + h); for (const h of [0.08, 0.98]) cubuk(S, "buDemir", at(0, h), at(1, h), h > 0.5 ? 0.024 : 0.014, KARA, 6);
    for (let i = 0; i <= n; i++) { const t = i / n, bel = (k) => 0.05 * Math.sin(k * Math.PI) * (duz ? 1 : 0.4); for (let k = 0; k < 3; k++) { const a = at(t, 0.08 + k * 0.3), b = at(t, 0.38 + k * 0.3); for (const [v, z] of [[a, k / 3], [b, (k + 1) / 3]]) { v[0] += N[0] * bel(1 - z); v[1] += N[1] * bel(1 - z); } cubuk(S, "buDemir", a, b, i % 6 ? 0.009 : 0.018, KARA, 5); } if (i < n) if (duz) { for (const h of [0.32, 0.84]) for (const e of [-1, 1]) { const c = at((i + 0.5) / n, h); halka([c[0] + E[0] * e * 0.042, c[1] + E[1] * e * 0.042, c[2]], 0.06, 0.0105, E, "buVarak", B, 4.5, e > 0 ? -2.25 : 0.89); } } else if (i % 2 === 0) for (const [h, R] of [[0.4, 0.095], [0.66, 0.095]]) for (const e of [-1, 1]) { const c = at((i + 0.5) / n, h); halka([c[0] + E[0] * e * 0.075, c[1] + E[1] * e * 0.075, c[2]], R, 0.011, E, "buVarak", B, 4.3, e > 0 ? -2.15 : 0.99); } }
  }
  // Dik halka: c merkezli, u ekseni boyunca
  function halka(c, R, k, u, ad, rk = B, yay = PI2, bas = 0) { const m = new THREE.Matrix4().makeBasis(new THREE.Vector3(u[0], 0, -u[1]), new THREE.Vector3(0, 1, 0), new THREE.Vector3(u[1], 0, u[0])).setPosition(c[0], c[2], -c[1]); if (bas) m.multiply(new THREE.Matrix4().makeRotationZ(bas)); S.b(ad).geo(new THREE.TorusGeometry(R, k, S.cep ? 4 : 6, S.cep ? 12 : 20, yay), m, rk, 1); }

  /* ================= Bursevî'nin kabri ================= */
  function kabir() {
    const { a0, a1, b0, b1, kd } = G, z0 = kd, cep = S.cep, P = (a, b, h) => wp(a, b, h), c4 = [[a1, b0], [a1, b1], [a0, b1], [a0, b0]], ka = a1 - a0, kb = b1 - b0;
    // Mermer kaide: köşe ayakları, aynalı panolar ve kalın başlık
    const kt = (m, en, boy, h, H, c = MER) => S.kutu("buMermer", K(...m), E, GP + h, en, boy, H, c); kt(GM, ka + 0.16, kb + 0.16, -0.5, kd + 0.36, kar(MER, 0.93)); kt(GM, ka + 0.34, kb + 0.34, kd - 0.15, 0.15); kt(GM, ka + 0.26, kb + 0.26, kd - 0.2, 0.05, kar(MER, 0.9)); kt(GM, ka + 0.36, kb + 0.36, -0.3, 0.4, kar(MER, 0.86)); for (const [a, b] of c4) { kt([a, b], 0.36, 0.36, -0.1, kd - 0.05); kt([a, b], 0.44, 0.44, kd - 0.15, 0.155); }
    for (const [i, p] of c4.entries()) { const q = c4[(i + 1) % 4], F = yuz(S, K(...p), K(...q), GP); F.serit("buMermer", dortN(-F.l / 2 + 0.3, F.l / 2 - 0.3, 0.13, kd - 0.24), 0.03, 0.092, { r: kar(MER, 0.8) }); }
    S.b("toprakK").duz(ccw([K(a0 + 0.35, b0 + 0.45), K(a1 - 0.5, b0 + 0.45), K(a1 - 0.5, b1 - 0.45), K(a0 + 0.35, b1 - 0.45)]), null, GP + kd + 0.012);
    // Şebeke: köşe babaları
    const cb = (a, b, q, rk = YES, k = 6) => cubuk(S, "buDemir", a, b, q, rk, cep ? 4 : k), prof = [[0.075, 0], [0.075, 0.16], [0.05, 0.18], [0.085, 0.26], [0.09, 0.31], [0.045, 0.4], [0.055, 0.42], [0.04, 0.46], [0.062, 0.62], [0.058, 0.75], [0.038, 0.86], [0.055, 0.88], [0.055, 0.93], [0.038, 0.95], [0.06, 1.12], [0.056, 1.25], [0.038, 1.5], [0.06, 1.53], [0.06, 1.58], [0.042, 1.62], [0.055, 1.72], [0.06, 1.8], [0.03, 1.84], [0.05, 1.92], [0.042, 2.02], [0.012, 2.15], [0.002, 2.18]]; for (const q of c4) S.torna("buDemir", K(...q), prof.map(([q2, h]) => [q2 * (h > 0.4 ? 0.84 : 0.95), GP + z0 + h]), cep ? 8 : 14, YES);
    const Rk = { dip: 0.02, alt: 0.21, orta: 0.84, hal: 1.58, ust: 1.77 };
    c4.forEach((p, i) => {
      const q = c4[(i + 1) % 4], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.round(L / 0.19), at = (t, h) => P(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, z0 + h), u = i % 2 ? E : N; for (const [ad, h] of Object.entries(Rk)) cb(at(0, h), at(1, h), ad === "ust" ? 0.022 : 0.014);
      for (let k = 0; k < n; k++) { const t = (k + 0.5) / n; if (k) { const s = k / n; cb(at(s, Rk.alt), at(s, 1.98), 0.013); const c = at(s, 0); S.torna("buVarak", c.slice(0, 2), [[0.026, c[2] + 1.97], [0.028, c[2] + 2.0], [0.018, c[2] + 2.03], [0.028, c[2] + 2.07], [0.002, c[2] + 2.27]], cep ? 4 : 6); }
        halka(at(t, (Rk.hal + Rk.ust) / 2), 0.07, 0.011, u, "buDemir", YES);
        // kısa çubuklar ve yaldızlı zambak uçları
        cb(at(t, Rk.alt), at(t, 1.0), 0.013); const c = at(t, 0); S.torna("buVarak", c.slice(0, 2), [[0.014, c[2] + 0.99], [0.028, c[2] + 1.0], [0.03, c[2] + 1.03], [0.017, c[2] + 1.045], [0.03, c[2] + 1.075], [0.034, c[2] + 1.095], [0.012, c[2] + 1.115], [0.022, c[2] + 1.15], [0.015, c[2] + 1.19], [0.002, c[2] + 1.25]], cep ? 5 : 8); for (const e of [-1, 1]) { const f = (x, h) => at(t + (e * x) / L, h), z = [[0.012, 1.09, 0.017], [0.045, 1.115, 0.015], [0.068, 1.105, 0.011], [0.082, 1.09, 0.004]]; for (let m = 1; m < 4; m++) cubuk(S, "buVarak", f(...z[m - 1]), f(...z[m]), z[m][2] + 0.002, B, cep ? 4 : 6); }
        // dipte yukarı açık, uçları içe kıvrık halkalar
        halka(at(t, 0.105), 0.07, 0.009, u, "buDemir", YES, 4.4, 2.51); if (!cep) for (const e of [-1, 1]) halka(at(t + (e * 0.036) / L, 0.142), 0.02, 0.008, u, "buDemir", YES, 4.6, e > 0 ? -0.6 : -0.9); }
      // Kubbe biçimli üst: kenardan dik çıkıp içe kıvrılan çubuklar ortadaki bilezikte toplanır
      const m = Math.round(L / 0.2), nk = cep ? 10 : 22; for (let k = 0; k <= m; k++) { const s = k / m, pa = p[0] + (q[0] - p[0]) * s, pb = p[1] + (q[1] - p[1]) * s, da = pa - GM[0], db = pb - GM[1], d = Math.hypot(da, db), yn = [da / d, db / d], R0 = 0.17, eg = [[0, 0], [0.01, 0.32], [0.06, 0.55], [0.15, 0.7], [0.26, 0.72], [0.4, 0.62], [0.56, 0.48], [0.7, 0.43], [0.81, 0.52], [0.875, 0.75], [0.925, 1.08], [0.965, 1.4], [0.985, 1.6], [0.955, 1.7], [0.92, 1.67]], V = eg.map(([f, h]) => new THREE.Vector2(d + (R0 - d) * f, h)), egri = new THREE.SplineCurve(V).getPoints(nk), W = (z) => P(GM[0] + yn[0] * z.x, GM[1] + yn[1] * z.x, z0 + Rk.ust + z.y); for (let j = 1; j < egri.length; j++) cb(W(egri[j - 1]), W(egri[j]), 0.0145, kar(YES, 1.1), 6); }
    });
    { const c = K(...GM), y = GP + z0 + Rk.ust; for (const [h, R] of [[1.56, 0.19]]) S.torna("buDemir", c, [[R, y + h], [R + 0.012, y + h + 0.015], [R, y + h + 0.03]], 24, YES); S.torna("buVarak", c, [[0.02, y + 1.62], [0.19, y + 1.66], [0.185, y + 1.7], [0.115, y + 1.92], [0.03, y + 2.2], [0.035, y + 2.23], [0.012, y + 2.26], [0.004, y + 2.29]], 26); halka([...c, y + 2.37], 0.085, 0.013, N, "buVarak", B, 4.7, 2.36); }
    // Baş taşı: kavuk, boyun ve yaldızlı çerçeveli gövde (yazılar yerine bezeme)
    const TS = renk("#a9ada9"), bt = [a0 + 0.62, GM[1]], q = K(...bt), T = (L, n = 26, rk = TS) => S.torna("buMermer", q, L.map(([a, h]) => [a, GP + z0 + h]), n, rk); S.kutu("buMermer", q, E, GP + z0 - 0.02, 0.17, 0.46, 1.66, TS); S.kutu("buMermer", q, E, GP + z0 + 1.64, 0.16, 0.36, 0.07, TS); { const F = yuz(S, K(bt[0] + 0.086, bt[1] - 0.23), K(bt[0] + 0.086, bt[1] + 0.23), GP); F.pano("buBastasi", sekilN(dortN(-0.215, 0.215, z0 + 0.45, z0 + 1.62)), 0.003); }
    T([[0.13, 1.68], [0.115, 1.78], [0.1, 1.88], [0.12, 1.9], [0.19, 1.905], [0.242, 1.94], [0.262, 1.99], [0.258, 2.05], [0.236, 2.12], [0.206, 2.19], [0.18, 2.24], [0.166, 2.29], [0.142, 2.35], [0.1, 2.395], [0.05, 2.418], [0.005, 2.425]]); for (const [t0, R, y0, y1] of [[0.4, 0.185, 2.14, 2.24], [2.6, 0.19, 2.12, 2.23], [4.6, 0.188, 2.13, 2.25]]) { let e = null; for (let k = 0; k <= 12; k++) { const t = t0 + k * 0.22, s = k / 12, h = y0 + (y1 - y0) * Math.sin(s * 3.14), rr = R + (2.24 - h) * 0.42 - 0.006, c = [q[0] + rr * Math.cos(t), q[1] + rr * Math.sin(t), GP + z0 + h]; if (e) cubuk(S, "buMermer", e, c, 0.011, TS, 5); e = c; } } for (let i = 0; i < 9; i++) { const t = i * 0.698, f = (r2, h) => [q[0] + r2 * Math.cos(t), q[1] + r2 * Math.sin(t), GP + z0 + h]; cubuk(S, "buMermer", f(0.162, 2.285), f(0.096, 2.39), 0.007, kar(TS, 0.8), 4); }
    // Ayak taşı: ince sütun, yaldızlı sivri başlık
    S.torna("buMermer", K(a1 - 0.62, GM[1]), [[0.1, GP + z0], [0.1, GP + z0 + 1.03], [0.105, GP + z0 + 1.05]], 18, renk("#d5d3cb")); S.torna("buVarak", K(a1 - 0.62, GM[1]), [[0.12, GP + z0 + 1.05], [0.105, GP + z0 + 1.08], [0.045, GP + z0 + 1.2], [0.003, GP + z0 + 1.28]], 18);
    for (let i = 0; i < 9; i++) cali(S, "buYap", K(a0 + 0.85 + r() * 1.35, GM[1] + (r() - 0.5) * 0.9), GP + z0, 0.3 + r() * 0.12, 0.7 + r() * 0.35, 110, YAP, r, CIC, 0.1);
    // Doğu yüzünde manzumenin mermer levhası ve yeşil bilgi levhası
    { const F = yuz(S, K(a1, b0), K(a1, b1), GP), X = 0.02, W2 = 0.53, y1 = z0 + 0.0, lv = [[X - W2, y1], [X + W2, y1], [X + W2, y1 + 0.665], [X + W2 - 0.05, y1 + 0.67], [X + W2 - 0.09, y1 + 0.71], [X - W2 + 0.09, y1 + 0.71], [X - W2 + 0.05, y1 + 0.67], [X - W2, y1 + 0.665]]; F.sek("buMermer", sekilN(lv), 0.05, 0.045, MER); F.pano("buManzume", sekilN(lv), 0.097); for (const [s, y] of [[-1, 0.4], [1, 0.38], [1, 0.05]]) F.kutu("buDemir", X + s * W2, y1 + y, 0.075, 0.07, 0.045, 0.07, YES);
      F.kutu("buCam", 0.62, z0 + 0.98, 0.045, 0.44, 0.64, 0.012, YES); F.pano("buBilgi", sekilN(dortN(0.405, 0.835, z0 + 0.985, z0 + 1.615)), 0.053); }
  }

  /* ================= Hazire ve bahçe duvarı ================= */
  function sahide(a, b, h, k, kavuk, yn = 1) { const p = K(a, b), T = kar(renk("#d6d4cc"), 0.9 + r() * 0.12), F = yuz(S, K(a + 0.05 * yn, b - 0.17 * k * yn), K(a + 0.05 * yn, b + 0.17 * k * yn), GP), W = 0.17 * k, y1 = h * (kavuk ? 0.78 : 0.8), sk = [[-W * 0.82, -0.2], [W * 0.82, -0.2], [W, y1], ...kemerN(W, kavuk ? 0.06 : 0.17 * k, y1, 12).reverse()]; F.sek("buMermer", sekilN(sk), -0.1, 0.1, T); F.pano("buSahide", sekilN([[-W * 0.8, h * 0.18], [W * 0.8, h * 0.18], [W * 0.92, y1], [-W * 0.92, y1]]), 0.003, T); if (kavuk) S.torna("buMermer", p, [[0.07, y1], [0.06, y1 + 0.1], [0.13, y1 + 0.14], [0.165, y1 + 0.2], [0.15, y1 + 0.27], [0.1, y1 + 0.3], [0.09, y1 + 0.4], [0.05, y1 + 0.44], [0.005, y1 + 0.45]].map(([q, z]) => [q * k, GP + (z - y1) * k + y1]), 16, T); }
  function hazire() {
    // Tarhlar: mermer kenarlı mezarlar, şahideler ve akşamsefaları
    const L = [[-3.0, -11.2, 1.35, 1, 1], [-3.0, -12.2, 1.2, 0.95, 0], [-4.35, -11.1, 1.45, 1, 1], [-4.35, -12.15, 1.15, 0.9, 1], [-5.7, -11.2, 1.3, 1, 0], [-5.7, -12.2, 1.2, 0.95, 1], [-7, -11.7, 1.35, 1, 1], [2.45, -12.55, 0.95, 1, 0], [4.7, -12.5, 1.25, 1, 1], [5.9, -12.5, 1.15, 0.95, 0], [7.1, -12.45, 1.3, 1, 1]];
    for (const [i, [a, b, h, k, kv]] of L.entries()) { const m = K(a + 0.5, b); if (a < 2 || a > 4) { S.kutu("buMermer", m, E, GP - 0.3, 1.18, 0.62, 0.46, kar(MER, 0.86)); S.b("toprakK").duz(dk(a + 0.02, a + 0.98, b - 0.22, b + 0.22), null, GP + 0.17); cali(S, "buYap", K(a + 0.5, b), GP + 0.12, 0.34, 0.42, 110, YAP, r, CIC, 0.14); } sahide(a, b, h, k, kv); if (i > 7) cali(S, "buYap", K(a + 0.9, b - 0.05), GP, 0.32, 0.55, 90, YAP, r, CIC, 0.16); }
    for (const [a, b] of [[2.75, -12.6], [3.45, -12.6], [4.1, -12.6]]) cali(S, "buYap", K(a, b), GP - 0.05, 0.36, 0.72, 170, YAP, r, CIC, 0.16);
    // Kaba taş duvar, tuğla sırası ve kiremit harpusta
    const F = yuz(S, K(8.6, -13), K(-8.6, -13), GP), H = 2.55; F.dik("buMoloz", -8.6, 8.6, -1, H, 0, [0, -0.25, 4.3, H / 4]); const A = yuz(S, K(-8.6, -13.5), K(8.6, -13.5), GP); A.dik("buMoloz", -8.6, 8.6, -2, H, 0, [0, -0.5, 4.3, H / 4]); for (const s of [-1, 1]) S.kutu("buMoloz", K(s * 8.62, -13.25), N, GP - 2, 0.5, 0.05, H + 2);
    for (const [y, d] of [[H, 0.03], [H + 0.07, 0.08]]) S.kutu("buSiva", K(0, -13.25), E, GP + y, 17.24, 0.5 + 2 * d, 0.07, kar(TG, 0.9)); const y0 = GP + H + 0.13, y1 = y0 + 0.24; for (const s of [-1, 1]) S.b("kiremit").dort([...K(-8.7, -13.25 + s * 0.42), y0], [...K(8.7, -13.25 + s * 0.42), y0], [...K(8.7, -13.25), y1], [...K(-8.7, -13.25), y1], [0, 0, 7.2, 0, 7.2, 0.35, 0, 0.35]); const nn = S.cep ? 40 : 87; for (let i = 0; i < nn; i++) { const a = -8.6 + (i * 17.2) / (nn - 1); for (const s of [-1, 1]) cubuk(S, "kiremit", [...K(a, -13.25 + s * 0.45), y0 + 0.01], [...K(a, -13.25), y1 + 0.02], 0.045, kar(renk("#ffe9dc"), 0.85 + r() * 0.2), 5); } cubuk(S, "kiremit", [...K(-8.7, -13.25), y1 + 0.03], [...K(8.7, -13.25), y1 + 0.03], 0.075, B, 8);
    (S.duvarHat ||= []).push([K(-8.6, -13.25), K(8.6, -13.25)]);
    // Caminin duvar dibindeki yağmur ızgarası ve su borusu
    S.kutu("buDemir", K(0, -9.98), E, GP + 0.005, 13, 0.22, 0.03, KARA); for (let i = 0; i < (S.cep ? 40 : 120); i++) S.kutu("buDemir", K(-6 + i * (S.cep ? 0.3 : 0.1), -9.98), E, GP + 0.036, 0.03, 0.2, 0.012, renk("#3a3d3f")); cubuk(S, "buDemir", wp(6.35, -9.92, 0), [...K(6.35, -9.92), g + SAC], 0.05, KARA, 8);
    S.lambaNok.push([...K(2.6, -10.2), GP + 2.6]); cubuk(S, "buDemir", wp(2.6, -9.8, 2.75), wp(2.6, -10.15, 2.75), 0.018, KARA); S.torna("fener", K(2.6, -10.15), [[0.05, GP + 2.5], [0.09, GP + 2.7]], 8); S.torna("buDemir", K(2.6, -10.15), [[0.12, GP + 2.7], [0.01, GP + 2.86]], 8, KARA);
  }
  return o;
}

