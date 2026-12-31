// HAMDULLAH EL-ENSÂRÎ MAKAMI (Toklu Dede Haziresi, Ayvansaray): Ebû Şeybe el-Hudrî Türbesi'ne bitişik oda. Dışı ve çevresi ebu-seybe.js'ten gelir; burada kapısı açılır ve odanın içi eklenir.
// Dayanak: Commons'ta Sadrettin'in 28 Ekim 2023 tarihli kapı ve iç fotoğrafı (CC BY-SA 4.0).
// Oda: ölçüler ve eğik duvarlar iç fotoğrafın kamera çözümünden; görünmeyen güney duvarı kestirme. Örtü yazısı bitişikteki Ebû Şeybe örtüsüyle harf harf aynıdır, oradaki iz kullanılır.
import { ebuSeybe, KW, KH, HA, HB } from "./ebu-seybe.js";
import { hmIc, hmCanli, hmMalzeme, HF } from "./hamdullah-ic.js";
import { cubuk } from "./hudayi.js";
import { kar } from "./cimcime-ortak.js";
import { R } from "./ebu-seybe-doku.js";
import { D4 } from "./sahabe-ortak.js";
import { cevre30, YES } from "./cevre30.js";

const KB = HB + 1.15; // kapının yeri
export function hamdullah(S) {
  const o = ebuSeybe(S), { P, W, ab } = o, eskiYap = o.yap, eskiSer = o.serbest, M = P(-3.6, -6), cep = !!S.cep;
  Object.assign(o, { merkez: M, icMerkez: P(-2.4, -6), yari: 7, on: [P(-1, 0)[0] - P(0, 0)[0], P(-1, 0)[1] - P(0, 0)[1]], yuru: [...P(-6, 1.5), ...P(-5.7, -5.4)], icMalzeme: () => { const q = hmMalzeme(S.cep); q.ebMermerKapi ||= q.ebMermer; return q; }, icCanli: (K, sahne) => hmCanli(o, S, K, sahne) });
  Object.defineProperty(o, "icKat", { get: () => o.g + HF });
  // Batıdan, kapının açıldığı yandan bakış
  o.agac = o.agac.map(([t, x, y, s]) => (Math.hypot(x - P(-12.6, -3.5)[0], y - P(-12.6, -3.5)[1]) < 0.1 ? [t, ...P(-13.4, 2.6), s] : [t, x, y, s]));
  o.bakisSec = () => { const dik = globalThis.innerWidth < globalThis.innerHeight * 0.8, a = -1, b = dik ? 0.72 : 0.42, l = Math.hypot(a, b), s = P(a / l, b / l), z = P(0, 0); o.bakis = { u: [s[0] - z[0], s[1] - z[1]], e: dik ? 0.2 : 0.24, d: dik ? 14.5 : 11 }; }; o.bakisSec(); o.yayDar = [-8, 0];
  o.serbest = (x, y) => { const [a, b] = ab(x, y); if (a > -3.45 && a < -2.42 - (-8.9 - b) * 0.3 && b > -9.3 && b < -3.6 && !(a < -1.35 && b > -5.8 && b < -4.15)) return true; if (Math.abs(b - KB) < 0.35 && a > HA - 1 && a < -3.3) return true; return eskiSer(x, y); };
  o.ziyaret = () => [
    { yol: [W(-8.6, 3.6, 2.2), W(-7.9, 0.6, 2.05)], bak: W(-4.2, -7.4, 1.8), ad: "Hamdullah el-Ensârî Makamı", yazi: "Ebû Şeybe el-Hudrî Türbesi'nin yanındadır; duvarı sura yaslanır, ikisi aynı çatı altındadır. İlk türbeyi 1454'te Fatih Sultan Mehmed'in yaptırdığı nakledilir." },
    { yol: [W(-6.25, -2.6, 1.8), W(-6.1, -4.4, 1.77), W(-5.85, -5.9, 1.75)], bak: W(HA, KB, 2.55), ad: "Kapı ve kitâbe", yazi: "Kitâbe türbeyi “Ensârî-i Gâzî”nin kabri diye anar ve 1835'te yenilendiğini söyler. Metni Esad Efendi, yazısı Yesârîzâde Mustafa İzzet Efendi'nindir; burada yerine dal bezemesi çizildi." },
    { yol: [W(-5.75, KB, 1.75), W(-4.3, KB, HF + 1.6), W(-3.2, KB + 0.05, HF + 1.62), W(-2.35, -7.2, HF + 1.6), W(-1.5, -5.9, HF + 1.6), W(-1.18, -4.95, HF + 1.6), W(-1.2, -3.9, HF + 1.56), W(-1.67, -3.6, HF + 1.5)], bak: W(-2.3, -6.2, HF + 1.38), ad: "Türbenin içi", yazi: "Yeşil örtülü sandukanın ucunda mermer bir sütun durur. Sağdaki duvar surun taşlarıdır. Örtüde “Allah’tan başka ilâh yoktur, O apaçık gerçek hükümdardır” ve “Muhammed, sözünde duran, güvenilir Allah elçisidir” anlamındaki Arapça ibareler işlidir." },
    { yol: [W(-1.2, -4.6, HF + 1.6), W(-1.5, -5.7, HF + 1.6), W(-1.95, -6.9, HF + 1.6)], bak: W(-2.9, -4.7, HF + 1.0), ad: "Dua", yazi: "Kabir taşında “Hamid el-Ensârî” yazar; halk arasında Ahmed el-Ensârî adıyla da tanınır. Burası makam olarak ziyaret edilir. Burada sessizce Fâtiha okunur." }
  ];
  o.insan = () => [[...P(-4.95, -3.9), o.g, P(HA, KB), "dua", cep ? "ceketli" : "amca", 1]];
  o.yap = () => {
    eskiYap();
    // Ortak sahnede kapalı duran kanatları söküp açık olarak yeniden tak
    const kes = (ad, b0, b1, h0, h1, a1) => { const Y = S.y[ad]; if (!Y) return; const ic = (i) => { const [a, b] = ab(Y.p[i * 3], -Y.p[i * 3 + 2]), h = Y.p[i * 3 + 1] - o.g; return a > HA - 0.02 && a < a1 && b > b0 && b < b1 && h > h0 && h < h1; }, J = []; for (let i = 0; i < Y.i.length; i += 3) if (!(ic(Y.i[i]) && ic(Y.i[i + 1]) && ic(Y.i[i + 2]))) J.push(Y.i[i], Y.i[i + 1], Y.i[i + 2]); Y.i = J; };
    kes("ebAhsap", KB - KW / 2 + 0.001 - 0.01, KB + KW / 2 + 0.01, 0.19, 0.2 + KH + 0.02, HA + 0.27); kes("ebMermer", KB - 0.2, KB + 0.2, 1.1, 1.5, HA + 0.28);
    const { pano, kutu } = o.T_, c = R.kapi, kanat = (F) => { for (const z of [0, 0.045]) pano("icEbAhsap", F, D4(0, KW / 2, 0, KH - 0.04), z, c); for (const [h, q] of [[0.18, 0.5], [0.8, 0.28], [1.2, 0.8]]) for (const [z0, z1] of [[-0.015, 0], [0.045, 0.06]]) { kutu("icEbAhsap", F, KW / 4, h, KW / 2 - 0.16, q, z0, z1, kar(c, 0.74)); kutu("icEbAhsap", F, KW / 4, h + 0.05, KW / 2 - 0.26, q - 0.1, z0 - 0.006, z1 + 0.006, kar(c, 1.1)); } };
    for (const s of [-1, 1]) kanat((u, h, z = 0) => W(HA + 0.36 + u, KB + s * (KW / 2 - 0.03 - z), 0.2 + h)); for (const s of [-1, 1]) kutu("ebAhsap", o.Hm, KB + s * (KW / 2 - 0.03), 0.2, 0.06, KH, -0.32, -0.2, R.dograma); cubuk(S, "ebMermer", W(HA + 0.8, KB - KW / 2 + 0.05, 1.2), W(HA + 0.8, KB - KW / 2 + 0.14, 1.2), 0.02, [0.75, 0.58, 0.26], 6);
    // Oda kuzeyde eski dış çizginin ötesine, bahçe duvarının arkasına uzanır: araya giren uç yüzü sök, bahçe duvarının iç yüzünü incelt, uzantıyı dışarıdan kapat
    kes("ebSiva", HB - 0.02, HB + 0.02, -1, 6, 3.2); const UZ = 1.1; // fotoğrafta kapının solunda sıva sürer; bahçe duvarı, saçak ucu ve levha o kadar geriden başlar
    for (const ad in S.y) { if (ad.startsWith("ic")) continue; const Y = S.y[ad], p = Y.p; for (let i = 0; i < p.length; i += 3) { let [a, b] = ab(p[i], -p[i + 2]), h = p[i + 1] - o.g, f = 0; if (b > HB - 0.35 && b < HB + 0.3 && a < HA + 0.02 && a > HA - 0.72 && (ad === "ebLevha" || (ad === "ebDemir" && a < HA - 0.5) || (ad === "ebDemir" && b < HB + 0.18 && b > HB + 0.02 && a > HA - 0.14))) { b -= ad === "ebDemir" && a > HA - 0.2 ? UZ : 0.3; f = 1; } else if (h > 3.72 && b < HB - 0.3 && b > HB - 0.9 && a > HA - 1.2 && a < 4) { b -= UZ - 0.2; f = 1; } else if (h < 4 && b < HB + 0.05 && b > HB - 5.4 && a > -5.2 && a < -3) { if (b > HB - 0.12) { b -= UZ; f = 1; } if (a > -4.1) { a = -4.12; f = 1; } } if (f) { const q = W(a, b, 0); p[i] = q[0]; p[i + 2] = -q[1]; } } }
    pano("ebSiva", o.Hm, D4(HB - UZ, HB, -0.3, 4.3), 0, R.siva); pano("ebSiva", o.Hm, D4(HB - UZ, HB, 0, 0.16), 0.006, kar(R.siva, 0.72)); pano("ebSiva", (u, h, z = 0) => W(-u, HB - z, h), D4(-3, 1.9, -0.3, 4.3), 0, kar(R.siva, 0.96));
    { const U = HF + 3.75, K = [[HA, HB], [HA, HB - 1.7], [-1.9, HB - 0.1], [-1.9, HB + 0.4]]; for (let i = 0; i < 2; i++) { const [p, q] = [K[i], K[i + 1]], l = Math.hypot(q[0] - p[0], q[1] - p[1]); pano("ebSiva", (u, h, z = 0) => W(q[0] + ((p[0] - q[0]) * u) / l, q[1] + ((p[1] - q[1]) * u) / l, h), D4(0, l, -0.3, U), 0, kar(R.siva, 0.96)); } S.b("ebSiva").duz(K.map((p) => P(...p)).reverse(), null, o.g + U, R.siva, 4); }
    hmIc(S, o);
  };
  // Çevre (30. tur): yalnız fotoğraflarda görülen parçalar
  o.agac = [...(o.agac || []), ["servi", -13.6, 10.6, 0.6], ["servi", -11.8, 13.6, 0.65]]; return cevre30(S, o, (A) => {
    // Hazirede çiçekli kabir toprakları ve ince uzun serviler
    for (const [x, y] of [[-9.8, 8.0], [-7.6, 9.8], [-9.0, 5.4], [-11.4, 7.0]]) A.cali([x, y], { R: 0.45, H: 0.55, n: 420, b: 0.05, cicek: ["#c8325a", "#e07a94", "#efe7da"].map(A.renk), co: 0.18 });
  });
}
