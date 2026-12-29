// HAMDULLAH EL-ENSÂRÎ MAKAMI (Toklu Dede Haziresi, Ayvansaray): Ebû Şeybe el-Hudrî Türbesi'ne bitişik oda. Dışı ve çevresi ebu-seybe.js'ten gelir; burada kapısı açılır ve odanın içi eklenir.
// Dayanak: Commons'ta Sadrettin'in 28 Ekim 2023 tarihli kapı ve iç fotoğrafı (CC BY-SA 4.0).
// Tahminler: odanın boyu dış ölçülerden, taş duvarın eğimi ve görünmeyen güney duvarı kestirme. Örtüdeki yazı birebir doğrulanmadığı için yerine dal işlemesi kondu.
import { ebuSeybe, KW, KH, HA, HB } from "./ebu-seybe.js";
import { hmIc, hmCanli, hmMalzeme, HF } from "./hamdullah-ic.js";
import { cubuk } from "./hudayi.js";
import { kar } from "./cimcime-ortak.js";
import { R } from "./ebu-seybe-doku.js";
import { D4 } from "./sahabe-ortak.js";

const KB = HB + 1.15; // kapının yeri
export function hamdullah(S) {
  const o = ebuSeybe(S), { P, W, ab } = o, eskiYap = o.yap, eskiSer = o.serbest, M = P(-3.6, -6), cep = !!S.cep;
  Object.assign(o, { merkez: M, icMerkez: P(-0.9, -6.2), yari: 7, on: [P(-1, 0)[0] - P(0, 0)[0], P(-1, 0)[1] - P(0, 0)[1]], yuru: [...P(-6, 1.5), ...P(-5.7, -5.4)], icMalzeme: () => hmMalzeme(S.cep), icCanli: (K, sahne) => hmCanli(o, S, K, sahne) });
  Object.defineProperty(o, "icKat", { get: () => o.g + HF });
  // Batıdan, kapının açıldığı yandan bakış
  o.bakisSec = () => { const dik = globalThis.innerWidth < globalThis.innerHeight * 0.8, a = -1, b = dik ? 0.72 : 0.42, l = Math.hypot(a, b), s = P(a / l, b / l), z = P(0, 0); o.bakis = { u: [s[0] - z[0], s[1] - z[1]], e: dik ? 0.2 : 0.24, d: dik ? 14.5 : 11 }; }; o.bakisSec(); o.yayDar = [-8, 0];
  o.serbest = (x, y) => { const [a, b] = ab(x, y); if (a > -3.45 && a < 1.9 && b > -8.5 && b < -3.95 && !(a > -3.0 && a < 1.2 && b > -7.0 && b < -5.0)) return true; if (Math.abs(b - KB) < 0.35 && a > HA - 1 && a < -3.3) return true; return eskiSer(x, y); };
  o.ziyaret = () => [
    { yol: [W(-8.6, 3.6, 2.2), W(-7.9, 0.6, 2.05)], bak: W(-4.2, -7.4, 1.8), ad: "Hamdullah el-Ensârî Makamı", yazi: "Ebû Şeybe el-Hudrî Türbesi'nin yanındadır; duvarı sura yaslanır, ikisi aynı çatı altındadır. İlk türbeyi 1454'te Fatih Sultan Mehmed'in yaptırdığı nakledilir." },
    { yol: [W(-6.25, -2.6, 1.8), W(-6.1, -4.4, 1.77), W(-5.85, -5.9, 1.75)], bak: W(HA, KB, 2.55), ad: "Kapı ve kitâbe", yazi: "Kitâbe türbeyi “Ensârî-i Gâzî”nin kabri diye anar ve 1835'te yenilendiğini söyler. Metni Esad Efendi, yazısı Yesârîzâde Mustafa İzzet Efendi'nindir; burada yerine dal bezemesi çizildi." },
    { yol: [W(-5.75, KB, 1.75), W(-4.3, KB, HF + 1.6), W(-3.3, KB + 0.05, HF + 1.62), W(-3.2, -4.6, HF + 1.62), W(-2.9, -4.05, HF + 1.66)], bak: W(0.2, -7.0, HF + 1.35), ad: "Türbenin içi", yazi: "Yeşil örtülü sandukanın ucunda mermer bir sütun durur. Sağdaki duvar surun taşlarıdır. Örtüdeki sırma yazıların yerine dallar çizildi." },
    { yol: [W(-0.6, -4.1, HF + 1.62), W(1.35, -4.2, HF + 1.64)], bak: W(-2.5, -6.7, HF + 1.3), ad: "Dua", yazi: "Kabir taşında “Hamid el-Ensârî” yazar; halk arasında Ahmed el-Ensârî adıyla da tanınır. Burası makam olarak ziyaret edilir. Burada sessizce Fâtiha okunur." }
  ];
  o.insan = () => [[...P(-4.95, -3.9), o.g, P(HA, KB), "dua", cep ? "ceketli" : "amca", 1]];
  o.yap = () => {
    eskiYap();
    // Ortak sahnede kapalı duran kanatları söküp açık olarak yeniden tak
    const kes = (ad, b0, b1, h0, h1, a1) => { const Y = S.y[ad]; if (!Y) return; const ic = (i) => { const [a, b] = ab(Y.p[i * 3], -Y.p[i * 3 + 2]), h = Y.p[i * 3 + 1] - o.g; return a > HA - 0.02 && a < a1 && b > b0 && b < b1 && h > h0 && h < h1; }, J = []; for (let i = 0; i < Y.i.length; i += 3) if (!(ic(Y.i[i]) && ic(Y.i[i + 1]) && ic(Y.i[i + 2]))) J.push(Y.i[i], Y.i[i + 1], Y.i[i + 2]); Y.i = J; };
    kes("ebAhsap", KB - KW / 2 + 0.001 - 0.01, KB + KW / 2 + 0.01, 0.19, 0.2 + KH + 0.02, HA + 0.27); kes("ebMermer", KB - 0.2, KB + 0.2, 1.1, 1.5, HA + 0.28);
    const { pano, kutu } = o.T_, c = R.kapi, kanat = (F) => { for (const z of [0, 0.045]) pano("ebAhsap", F, D4(0, KW / 2, 0, KH - 0.04), z, c); for (const [h, q] of [[0.18, 0.5], [0.8, 0.28], [1.2, 0.8]]) for (const [z0, z1] of [[-0.015, 0], [0.045, 0.06]]) { kutu("ebAhsap", F, KW / 4, h, KW / 2 - 0.16, q, z0, z1, kar(c, 0.74)); kutu("ebAhsap", F, KW / 4, h + 0.05, KW / 2 - 0.26, q - 0.1, z0 - 0.006, z1 + 0.006, kar(c, 1.1)); } };
    for (const s of [-1, 1]) kanat((u, h, z = 0) => W(HA + 0.36 + u, KB + s * (KW / 2 - 0.03 - z), 0.2 + h)); for (const s of [-1, 1]) kutu("ebAhsap", o.Hm, KB + s * (KW / 2 - 0.03), 0.2, 0.06, KH, -0.32, -0.2, R.dograma); cubuk(S, "ebMermer", W(HA + 0.8, KB - KW / 2 + 0.05, 1.2), W(HA + 0.8, KB - KW / 2 + 0.14, 1.2), 0.02, [0.75, 0.58, 0.26], 6);
    hmIc(S, o);
  };
  return o;
}
