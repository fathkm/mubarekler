// ALİ CAFER KÜMBETİ, Kayseri, 14. yüzyıl ortası: park içinde, profilli kare kaide üstünde sekizgen gövde, taş külah; kuzeyde iki yanı pencereli, üstü açık giriş eyvanı ve dokuz sıra mukarnaslı taçkapı.
// Dayanak: Dosseman'ın Commons'taki yirmi fotoğrafı (CC BY-SA 4.0). Kaidenin 10 m'lik kenarı belediye envanterinden; öteki ölçüler üç fotoğrafın kamerası bu kenara göre çözülerek bulundu. Yeri haritadan, yönü yakındaki kümbetlerin kıblesinden alındı.
// Saçaktaki yazı kuşağı baştan sona okunamadığı için yerine kıvrık dal kondu. Duvardaki sprey boya yazılar yapılmadı. İç fotoğraf bulunamadı; ziyaret kapıda biter.
import { cevre30 } from "./bulut-d-cevre30.js";
import { mukarnas, mukCizgi } from "./bulut-d-mukarnas.js";
import { acMalzeme } from "./kayseri-kumbet-ali-cafer-doku.js";
import { kur, beyazLevha, seyrelt, sivriF, sivriN, kemerYolu, cerceveYolu, lekeTon, T_, kar, sirala, yum, renk, B, YESIL, profil, cubuk, ofset, DR } from "./kayseri-kumbet-ortak.js";
import { tuval } from "./dokular.js";
import { eskit } from "./bursa-ortak.js";
import { kabaKal } from "./bulut-d-tas32.js";

const GOVDE = T_(["#947c5c", "#8e7658", "#9a8162", "#897154", "#9e8565", "#91795b"]), KUL = T_(["#73685b", "#796e60", "#6e6356", "#7e7364", "#71665a"]), KACIK = T_(["#a69883", "#9d8f7b"]), KAIDE = T_(["#8e7c67", "#867560", "#97856f", "#826e59", "#7a6c5b", "#93816b"]), EYV = T_(["#8f816e", "#887c6a", "#978975", "#837664", "#928471"]), NEM = T_(["#7c674e", "#756048", "#846d53"]);
const AP = 4.5, KH = 2.02, KB = 5, PD = 5.88, IU = 1.85, OU = 2.88, FD = 9.35, ET = 5.26, DW = 7.6, TU = 1.14, TH = 1.075, TEP = 17.95;
const MK = [[2.372, 0.654], [2.549, 0.651], [2.716, 0.647], [2.865, 0.623], [3.042, 0.544], [3.247, 0.412], [3.414, 0.316], [3.591, 0.228], [3.77, 0.065], [3.92, 0]], NIS = { w: 0.6, a: 0.3, h1: 2.372, der: -0.62 }, KW = 0.34, KU = (u) => 1.5 + 0.14 * Math.sqrt(Math.max(0, 1 - (u / KW) ** 2));
const turkuaz = () => { const [c, x] = tuval(512, 256); x.fillStyle = "#4fa9b4"; x.fillRect(0, 0, 512, 256); x.strokeStyle = "#d9eef0"; x.lineWidth = 5; x.strokeRect(8, 8, 496, 240); x.fillStyle = "#eef7f6"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = "700 84px Arial, sans-serif"; x.fillText("ALİ CAFER", 256, 78, 450); x.fillText("HAZRETLERİ", 256, 180, 450); eskit(c, x, 3851, 0.14); return c; };
const kapiLafz = () => { const [c, x] = tuval(512, 1024); x.fillStyle = "#1c1f20"; x.fillRect(0, 0, 512, 1024); x.fillStyle = "#e4e4df"; x.textAlign = "center"; x.textBaseline = "middle"; x.direction = "rtl"; x.font = "400 190px Amiri, serif"; x.fillText("الله", 262, 250, 210); x.fillStyle = "#c9c9c4"; x.fillRect(336, 392, 40, 24); eskit(c, x, 3852, 0.12); return c; };

export function aliCafer(S) {
  const C = [5.6, 9.2], A = -10, g = S.ham(...C) + 0.03, K = kur(S, { C, A, g, tohum: 1350, derz: renk("#857a6e"), tas: GOVDE }), { Y, sec, P, r, kenar, orgu: orguDuz, silme, kutu, yanlar, pano, cep, W: N, ic } = K, G = g + KH, p8 = K.cokgen(8, AP), kd = K.kare(KB, KB), gc = (z = r) => kar(sec(GOVDE, z), 0.986 + z() * 0.067);
  const kk = kabaKal(0.045), orgu = (M, H, U, c, a = {}) => orguDuz(M, H, U, (...q) => kar(c(...q), 0.92 + 0.16 * r()), { kal: kk, ...a, dd: Math.max(a.dd || 0, 0.02) }); // taşlar tek tek taşar
  const mal = () => acMalzeme(S.cep, { kyLevha: () => beyazLevha("ALİ CAFER KÜMBETİ", "ALİ CAFER TOMB"), kyTabela: turkuaz, kyLafz: kapiLafz });
  const serbest = (X, Z) => { const [u, d] = ic(X, Z); return (Math.abs(u) < KB + 0.6 && Math.abs(d) < KB + 0.6) || (Math.abs(u) < OU + 0.35 && d > 0 && d < FD + 0.4) ? false : undefined; };
  const o = {
    merkez: C, yari: 8.6, on: K.n0, serbest, ic, P, T: P, tepe: KH + TEP, vakit: "ogle", engeller: [], dolu: [kd, [P(-OU, FD), P(OU, FD), P(OU, 4.8), P(-OU, 4.8)]], yer: (x, y, h) => g + (h - g) * yum(15, 42, Math.hypot(x - C[0], y - C[1])),
    sil: (b) => Math.hypot(b.m[0] - C[0], b.m[1] - C[1]) < 9 || /Ali Cafer/i.test(b.ad || ""),
    alan: [["tasZ", [P(-7.4, 12), P(7.4, 12), P(7.4, -7.2), P(-7.4, -7.2)]], ["tasZ", [P(-1.6, 11.9), P(1.6, 11.9), P(3.4, 29), P(0.4, 29)]], ["tasZ", [P(7.3, 3), P(7.3, 5.2), P(24, 9.5), P(24, 7.3)]]],
    agac: [["cinar", ...P(-11, 6.5), 1.05], ["cinar", ...P(-12.5, -2), 0.95], ["cinar", ...P(11.5, -13), 0.95], ["cinar", ...P(-9, 19), 1.1], ["cam", ...P(-21, 13), 0.85], ["cinar", ...P(21, -10), 0.85], ["cinar", ...P(-15, 12), 1], ["cinar", ...P(6, 31), 0.95], ["cam", ...P(-18, 4), 0.8]],
    bakis: { u: K.n0.map((v, i) => v * Math.cos(0.86) + K.t0[i] * Math.sin(0.86)), e: 0.05, d: 23 }, yuru: [...P(1, 20), ...P(0, 9.3)], icMalzeme: mal
  };
  seyrelt(S, o, 17);
  o.ziyaret = () => [
    { yol: [N(17, 19, 3), N(14, 16, 2.4)], bak: N(0, 0, 8), ad: "Ali Cafer Kümbeti", yazi: "Kümbet bir parkın içindedir. On metre kenarlı, silmeli kare bir kaidenin üstünde sekizgen gövde yükselir; üstünü sekiz yüzlü taş külah örter. Belediye envanteri yapıyı 1350'li yıllara tarihler." },
    { yol: [N(3, 17.5, 2), N(0.5, 14, 2)], bak: N(0, 5.8, 4.6), ad: "Giriş eyvanı", yazi: "Kapının önünde basamaklarla çıkılan, iki yanı pencereli bir giriş bölümü vardır. Kayseri'deki öteki kümbetlerden onu bu bölüm ayırır." },
    { yol: [N(0.8, 12.4, 1.9), N(0.7, 11.2, 1.9)], bak: N(0, 5.8, 5.55), ad: "Dokuz sıra mukarnas", yazi: "Taçkapının nişini tepeye doğru daralan dokuz sıra mukarnas doldurur. İki yandaki sütuncelerin başlıkları da mukarnaslıdır. Kapının üstündeki levhada “Ali Cafer Hazretleri” yazar." },
    { yol: [N(11.6, 3, 1.7), N(11.2, -0.8, 1.65)], bak: N(4.5, 0, 4.3), ad: "Batı penceresi", yazi: "Pencerenin üstündeki sivri kemerin içine kıvrık dallar oyulmuştur. Doğu yüzünde bunun eşi vardır." },
    { yol: [N(5.4, -11.8, 1.7), N(1.4, -11.6, 1.65)], bak: N(0, -4.5, 4.3), ad: "Güney penceresi", yazi: "En süslü pencere güneydekidir. Çevresini kalın bir silme ile küçük mukarnas gözlerinden oluşan bir kuşak dolanır." },
    { yol: [N(-3, -13.6, 1.7), N(-6.6, -14.6, 1.65)], bak: N(-1.8, -1.8, 12.4), ad: "Yazı kuşağı ve külah", yazi: "Külahın altında gövdeyi kabartma bir yazı kuşağı dolanır. Fotoğraflarda baştan sona okuyamadığımız için modelde yerine kıvrık dallar koyduk. Külahtaki açık renkli taşlar onarımdandır." },
    { yol: [N(3, 15, 2.2), N(0, 11.6, 1.9)], bak: N(0, 5.8, 3.7), ad: "Kapının önünde", yazi: "Burada yatan kişinin kimliği kesin değildir. Adı Eretnaoğulları'ndan Cafer Bey'i akla getirir, fakat bunu doğrulayan bir belge yoktur. İç fotoğraf bulamadığımız için ziyaret kapıda biter. Ruhuna Fâtiha." }
  ];
  o.insan = () => [[...P(1.6, 11.3), S.h(...P(1.6, 11.3)), P(0, 4), "dua", "amca"], [...P(-3.4, 11.4), S.h(...P(-3.4, 11.4)), P(0, 4), "bagli", "hanim"]];
  o.yap = () => { kaide(); govde(); sacak(); eyvan(); tackapi(); cevre(); };

  function kaide() {
    const c = (z) => kar(sec(KAIDE, z), 0.908 + z() * 0.125); silme(kd, g, [[0.34, -0.6], [0.34, 0.3, 0.95], [0.3, 0.36, 1.05], [0.17, 0.52, 1], [0.13, 0.54, 0.6], [0.12, 0.63, 0.9], [-0.02, 0.66, 0.9]], c, { blok: 0.95, ad: "Tas" });
    for (let k = 0; k < 4; k++) { const M = kenar(kd[k], kd[(k + 1) % 4]); orgu(M, [0.64, 0.95, 1.27, 1.6], [-KB, KB], (z, u, h) => kar(c(z), 0.94), { en: [0.5, 1.15], kal: () => (r() - 0.5) * 0.03 }); K.eskime(M, [-KB, KB], { alt: 0.64, boy2: 0.6, ust: 1.6, boy: 0.4, d: 0.03 }); if (k === 2) kutu("kyKara", M, 1.4, 0.86, 0.3, 0.14, -0.05, 0.02); }
    silme(kd, g, [[0, 1.580, 0.6], [0.05, 1.607, 0.95], [0.06, 1.673, 0.75], [0.12, 1.767, 1], [0.16, 1.793, 0.65], [0.18, 1.873, 1.08], [0.16, 1.980, 1.1], [0.08, KH, 1], [-0.1, KH + 0.004, 0.95]], (z) => kar(sec(KAIDE.slice(0, 3), z), 0.957 + z() * 0.106), { blok: 1.1 });
    orgu((u, h, d = 0) => N(-u, h, KH + d), sirala(-KB, KB, 0.62), [-KB, KB], (z) => kar(sec(KAIDE, z), 0.787 + z() * 0.086), { en: [0.5, 1.1], dd: 0.01 });
  }
  function govde() {
    const s = AP * Math.tan(22.5 * DR), H = sirala(0.2, 7.9, 0.335); silme(p8, G, [[0.17, 0], [0.17, 0.09, 0.9], [0.1, 0.14, 1.05], [0.05, 0.21, 0.95], [0, 0.23, 0.8]], (z) => kar(sec(NEM, z), 1.102 + z() * 0.096), { blok: 0.8, bos: (j) => (j ? null : [-1.4, 1.4]) });
    for (let k = 0; k < 8; k++) { const M = kenar(p8[k], p8[(k + 1) % 8], G), t = lekeTon(k * 1.7, 0.22, 0.9), pen = k === 2 || k === 4 || k === 6;
      orgu(M, H, [-s, s], (z, u, h) => kar(sec(z() < yum(2.2, 0.4, h + Math.sin(u * 2 + k) * 0.35) ? NEM : GOVDE, z), (0.969 + z() * 0.053) * t(u, h)), { en: [0.4, 0.95], delik: pen ? [{ u0: -0.5, u1: 0.5, alt: 0.45, ust: () => 1.88 }] : k ? [] : [{ u0: -1.5, u1: 1.5, alt: -9, ust: () => 5 }] });
      K.eskime(M, [-s, s], { ust: 7.9, boy: 1.5, alt: k ? 0.22 : null, boy2: 1.3, bosA: pen ? [-0.5, 0.5] : null });
      // Yüzü çevreleyen kaval silme
      profil(Y("Duz"), M, k === 1 ? [[s - 0.15, 0.24], [s - 0.15, 7.7], [-s + 0.15, 7.7], [-s + 0.15, 6.4], [-s + 1.95, 6.4], [-s + 1.95, 0.24]] : k === 7 ? [[s - 1.95, 0.24], [s - 1.95, 6.4], [s - 0.15, 6.4], [s - 0.15, 7.7], [-s + 0.15, 7.7], [-s + 0.15, 0.24]] : k ? [[s - 0.15, 0.24], [s - 0.15, 7.7], [-s + 0.15, 7.7], [-s + 0.15, 0.24]] : [[s - 0.15, 5.6], [s - 0.15, 7.7], [-s + 0.15, 7.7], [-s + 0.15, 5.6]], [[-0.075, 0.002, 0.6], [-0.06, 0.03, 0.95], [-0.03, 0.06, 1.1], [0.005, 0.055, 1.1], [0.03, 0.02, 0.8], [0.04, 0.002, 0.55]], kar(GOVDE[(k * 2) % 6], 1.03));
      if (pen) pencere(k, M); if (k === 6 || k === 2) { kutu("kyKara", M, 0.02, 5.9, 0.07, 0.55, -0.1, 0.004); }
      if (k === 3) K.levha("kyLevha", M, -0.1, 1.55, 0.5, 0.36, 0.03); }
  }
  function pencere(k, M) {
    const c = gc(), y0 = 0.45, y1 = 1.88, guney = k === 4; K.pencere(M, 0, 0.5, y0, y1, c, { cr: renk("#2f5a47"), a: 0.115, b: 0.36, der: -0.42 }); profil(Y("Duz"), M, [[0.5, y0], [0.5, y1], [-0.5, y1], [-0.5, y0], [0.5, y0]], [[0, 0.001, 0.8], [0, 0.012], [-0.09, 0.012, 1.1], [-0.09, 0.001, 0.8]], kar(renk("#a59a8d"), 1.02));
    // Kemerli alınlık ve içindeki oyma dallar
    const W1 = 0.52, H1 = 0.58, yb = 2.32, p = [[-W1, yb], [W1, yb], ...sivriN(W1, H1, yb, 26).reverse().slice(1, -1)]; K.parcaPano(M, p, 0.012, "dal", kar(c, 1.02), [-W1, W1, yb, yb + H1]); profil(Y("Duz"), M, kemerYolu(W1, H1, yb, yb, 26), [[-0.045, 0.002, 0.7], [-0.04, 0.03, 1.05], [0, 0.032, 1.05], [0.008, 0.004, 0.55]], c); profil(Y("Duz"), M, [[-W1 - 0.04, yb], [W1 + 0.04, yb]], [[-0.03, 0.002, 0.7], [-0.025, 0.03], [0, 0.03, 1.05], [0.004, 0.004, 0.6]], c);
    profil(Y("Duz"), M, kemerYolu(0.76, 0.94, yb + 0.02, guney ? 2.2 : 1.7, 30), [[-0.05, 0.002, 0.6], [-0.045, guney ? 0.012 : 0.05, 1.05], [0.03, guney ? 0.012 : 0.05, 1.08], [0.045, 0.002, 0.5]], c);
    if (guney) { // kalın kaval, mukarnas dizisi ve ince dilimli kuşak
      const y = cerceveYolu(1.38, 0.26, 4.1); profil(Y("Duz"), M, y, [[-0.05, 0.002, 0.6], [-0.04, 0.05], [0, 0.085, 1.12], [0.05, 0.075, 1.1], [0.08, 0.02, 0.6], [0.09, 0.004, 0.7]], kar(c, 1.08)); K.gozSerit(M, cerceveYolu(1.28, 0.26, 4), 0.17, 0.105, 0.012, 0.1, kar(c, 1.02), { ek: 0.03 }); K.gozSerit(M, cerceveYolu(1.03, 0.26, 3.75), 0.1, 0.13, 0.004, 0.035, kar(c, 0.98), { ek: 0.012 });
    } else for (const [w, t, d] of [[1.42, 4.02, 0.05], [1.3, 3.9, 0.038], [1.18, 3.78, 0.026]]) profil(Y("Duz"), M, cerceveYolu(w, 0.26, t), [[-0.01, 0.002, 0.55], [0, d], [0.05, d + 0.012, 1.1], [0.085, d - 0.01, 0.9], [0.1, 0.002, 0.6]], kar(c, 1.03));
  }
  function sacak() {
    const c = (z) => kar(sec(GOVDE, z), 0.902 + z() * 0.077); silme(p8, G, [[0, 7.86, 0.6], [0.05, 7.88, 0.9], [0.1, 7.94, 1.1], [0.1, 8.01, 1.1], [0.05, 8.06, 0.75], [0.07, 8.08, 0.6], [0.12, 8.14, 1.05], [0.1, 8.2, 1], [0.035, 8.23, 0.8]], c, { blok: 0.9 });
    const q = ofset(p8, 0.035), q2 = ofset(p8, 0.06); for (let k = 0; k < 8; k++) { const M = kenar(q[k], q[(k + 1) % 8], G); orgu(M, [8.22, 8.55], [-M.w, M.w], (z) => kar(c(z), 0.98), { en: [0.5, 1] }); kutu("kyKara", M, 0, 8.55, 2 * M.w, 0.37, -0.03, -0.012, kar(B, 1)); K.serit(M, [[-M.w, 8.55], [M.w, 8.55]], 0.36, 0.008, "sik", kar(GOVDE[k % 6], 0.95), k * 0.7); }
    silme(q2, G, [[-0.03, 8.9, 0.6], [0.0, 8.905, 0.9], [0.01, 8.96, 1], [0.05, 8.98, 0.6], [0.1, 9.03, 1.05], [0.1, 9.1, 1.05], [0.05, 9.14, 0.7], [0.14, 9.16, 0.7], [0.15, 9.21, 0.9], [-0.1, 9.22, 0.8]], (z) => kar(sec(GOVDE, z), 0.86 + z() * 0.077), { blok: 0.9 });
    K.kulah(8, AP + 0.2, KH + 9.2, KH + TEP, (z) => kar(sec(z() < 0.03 ? KACIK : KUL, z), 0.93 + z() * 0.08), { sira: 0.34, en: [0.45, 1.15] });
  }
  /* ================= Giriş eyvanı ================= */
  function eyvan() {
    const c = (z, u, h) => kar(sec(h < 0.5 ? KAIDE : EYV, z), 0.917 + z() * 0.106), HU = sirala(KH, KH + ET, 0.365), HA = [-0.6, 0, 0.34, 0.68, 1.02, 1.36, 1.69, KH], pw = { w: 0.36, y0: KH + 0.32, y1: KH + 1.72 };
    for (const e of [-1, 1]) { const D0 = 3.45, dis = e > 0 ? kenar(P(OU, FD), P(OU, D0)) : kenar(P(-OU, D0), P(-OU, FD)), icy = e > 0 ? kenar(P(IU, PD - 0.1), P(IU, FD)) : kenar(P(-IU, FD), P(-IU, PD - 0.1)), on = e > 0 ? kenar(P(IU, FD), P(OU, FD)) : kenar(P(-OU, FD), P(-IU, FD)), xd = -(DW - (FD + D0) / 2) * e, xi = (DW - (FD + PD - 0.1) / 2) * e, dl = (x) => [{ u0: x - pw.w, u1: x + pw.w, alt: pw.y0, ust: () => pw.y1 }], t = lekeTon(e + 3, 0.1);
      const cc = (z, u, h) => kar(c(z, u, h), t(u, h - KH) * (1 - 0.14 * yum(KH + 3.6, KH + ET, h) * (0.5 + 0.5 * Math.sin(u * 3.1 + e)))); orgu(dis, HU, [-dis.w, dis.w], (z, u, h) => { const x = e * u + (h - KH - 2.2) * -0.28 + (z() - 0.5) * 0.3; return x > 0.1 ? kar(sec(GOVDE, z), (0.916 + z() * 0.067) * t(u, h)) : cc(z, u, h); }, { en: [0.45, 1], delik: dl(xd) }); orgu(icy, [...HA, ...HU.slice(1)], [-icy.w, icy.w], cc, { en: [0.45, 1], delik: dl(xi) }); orgu(on, HU, [-on.w, on.w], cc, { en: [0.4, 0.95] });
      K.eskime(dis, [-dis.w, dis.w], { ust: KH + ET, boy: 2.2 }); K.eskime(icy, [-icy.w, icy.w], { ust: KH + ET, boy: 1.8 }); K.eskime(on, [-on.w, on.w], { ust: KH + ET, boy: 2 }); K.eskime(dis, [-dis.w - 0.1, dis.w + 0.1], { alt: 0, boy2: 1, d: 0.125 }); K.eskime(on, [-on.w - 0.1, on.w + 0.1], { alt: 0, boy2: 1, d: 0.125 });
      const alt = (M, q = 0) => (u, h, d = 0) => M(u, h, d + 0.1 + q * 0); for (const [M, w] of [[dis, dis.w], [on, on.w]]) { orgu(alt(M), HA, [-w - 0.1, w + 0.1], cc, { en: [0.45, 0.95] }); }
      const cer = e > 0 ? [P(IU, FD), P(OU, FD), P(OU, D0), P(IU, D0)] : [P(-OU, FD), P(-IU, FD), P(-IU, D0), P(-OU, D0)]; silme(cer, g, [[0.1, KH - 0.1, 0.7], [0.14, KH - 0.07, 1.05], [0.14, KH, 1.08], [0, KH + 0.03, 0.9]], (z) => kar(sec(EYV, z), 0.947 + z() * 0.086), { bos: (j) => (j === (e > 0 ? 3 : 1) ? [-9, 9] : null) });
      Y("Tas").duz(cer, null, g + KH + ET, kar(EYV[3], 0.8)); silme(cer, g, [[0, KH + ET - 0.03, 0.8], [0.03, KH + ET - 0.02, 0.9], [0.03, KH + ET + 0.05, 0.85], [-0.2, KH + ET + 0.06, 0.8]], (z) => kar(sec(EYV, z), 0.772 + z() * 0.096));
      // karşılıklı pencere boşluğu
      const q = [[xd - pw.w, pw.y0], [xd + pw.w, pw.y0], [xd + pw.w, pw.y1], [xd - pw.w, pw.y1], [xd - pw.w, pw.y0]]; yanlar("kyDuz", dis, q, 0, -(OU - IU), kar(EYV[1], 0.85)); K.izgara(dis, xd - pw.w, xd + pw.w, pw.y0, pw.y1, -0.45, { a: 0.12, b: 0.38, q: 0.011, c: renk("#2f7a55") });
      for (const [M, x] of [[dis, xd], [icy, xi]]) profil(Y("Duz"), M, cerceveYolu(0.62, KH + 1.35, KH + 2.24, x), [[-0.03, 0.002, 0.6], [-0.02, 0.045, 1.05], [0.03, 0.045, 1.05], [0.05, 0.002, 0.55]], kar(EYV[2], 1)); }
    // Basamaklar ve sahanlık
    const bz = renk("#8c8a88"), n = 7, rh = KH / n; for (let i = 0; i < n; i++) { const d1 = FD - 0.35 - i * 0.36; for (let q = 0; q < 3; q++) S.kutu("kyTas", P((q - 1) * 1.23, (d1 + PD - 0.1) / 2), K.t0, g - 0.3, 1.225, d1 - PD + 0.1, 0.3 + (i + 1) * rh, kar(bz, 0.88 + r() * 0.2), 0.7); }
    S.kutu("kyDuz", P(0, PD + 0.22), K.t0, G, 1.5, 0.44, 0.16, renk("#cdccc6")); K.otlar(Array.from({ length: cep ? 14 : 40 }, () => { const i = (r() * 7) | 0; return [...P((r() < 0.5 ? -1 : 1) * (0.5 + r() * 1.05), FD - 0.38 - i * 0.36), g + i * rh]; }), YESIL, 0.13);
    // Yeşil demir parmaklık ve kapısı
    const ys = renk("#2f8f66"); K.cit([P(-IU, FD - 0.12), P(IU, FD - 0.12)], 1.55, ys, { ara: 0.2, direk: 1.62 }); cubuk(S, "kyDemir", N(-0.62, FD - 0.12, 0.05), N(-0.62, FD - 0.12, 1.5), 0.026, ys, 6); cubuk(S, "kyDemir", N(0.42, FD - 0.12, 0.05), N(0.42, FD - 0.12, 1.5), 0.026, ys, 6); S.kutu("kyDemir", P(0.42, FD - 0.06), K.t0, g + 0.8, 0.07, 0.04, 0.09, renk("#c9ccc9"));
  }
  /* ================= Mukarnaslı taçkapı ================= */
  function tackapi() {
    const M0 = kenar(P(-IU, PD), P(IU, PD), G), M = (u, h, d = 0) => M0(u * TU, h * TH, d), I1 = IU / TU, c = (z = r) => kar(sec(GOVDE, z), 1.15 + z() * 0.077), c0 = kar(GOVDE[2], 1.17), t = lekeTon(5, 0.3, 0.7), W = 0.76, KH1 = 0.82, KY = 3.22;
    orgu(M, sirala(0, 4.82, 0.31), [-I1, I1], (z, u, h) => kar(sec(h < 1 ? NEM : GOVDE, z), (1.15 + z() * 0.077) * t(u, h)), { en: [0.35, 0.8], delik: [{ u0: -W, u1: W, alt: -9, ust: sivriF(W, KH1, KY) }] });
    const kv = mukCizgi(MK); pano("kyTas", M, [[-W, 0], [-NIS.w, 0], ...kv, [NIS.w, 0], [W, 0], ...sivriN(W, KH1, KY, 40).reverse()], -0.035, c0); yanlar("kyDuz", M, sivriN(W, KH1, KY, 40), 0.002, -0.04, kar(c0, 0.55)); yanlar("kyDuz", M, kv, -0.035, -0.1, kar(c0, 0.65));
    profil(Y("Duz"), M, kemerYolu(W, KH1, KY, 2.62, 40), [[-0.075, 0.002, 0.6], [-0.06, 0.035, 1.05], [-0.01, 0.04, 1.1], [0, 0, 0.8], [0.004, -0.034, 0.6]], c0);
    mukarnas(Y("Duz"), M, MK, [7, 8, 10, 8, 7, 6, 4, 1, 1], NIS.der, kar(renk("#a88f70"), 1.06), { cep, ek: 0.05 }); const nk = K.nis(M, { ...NIS, a: 0, kapi: { w: KW, f: KU } }, (z) => kar(sec(NEM, z), 1.147 + z() * 0.086));
    // Eşik, kapı, beyaz lento, tabela
    const F = nk.F; kutu("kyDuz", F, 0, 0, 2 * KW, 0.3, -0.32, 0.03, renk("#50705f")); kutu("kyDuz", M, 0, 0, 1.14, 0.18, NIS.der, 0.02, renk("#6f7a70")); pano("kyLafz", F, [[-KW, 0.3], [KW, 0.3], ...Array.from({ length: 13 }, (_, i) => { const u = KW * (1 - i / 6); return [u, KU(u)]; })], -0.17, B, K.kutuUv(-KW, KW, 0.3, 1.64)); kutu("kyDuz", F, 0, 2.2, 2 * NIS.w - 0.01, 0.23, -0.01, 0.025, renk("#d3cfc7")); K.levha("kyTabela", F, 0.02, 1.86, 0.48, 0.24, 0.05, renk("#3d8791"));
    for (const e of [-1, 1]) { K.sutunce(M, e * 0.69, 0.015, 0.055, 0.02, 2.3, c0); K.baslik(M, e * 0.72, 0.32, 2.28, 2.63, 0.02, 0.17, kar(c0, 1.05), 3); K.sutunce(M, e * 1.45, 0.04, 0.075, 0.02, 3.9, c0); K.baslik(M, e * 1.45, 0.24, 3.88, 4.2, 0.03, 0.14, c0, 2); }
    // Kapıyı dolanan düşey silmeler
    for (const [w, y, d] of [[0.99, 4.12, 0.03], [1.13, 4.2, 0.05], [1.28, 4.28, 0.05]]) profil(Y("Duz"), M, cerceveYolu(w, 0.05, y), [[-0.045, 0.002, 0.55], [-0.03, d], [0.01, d + 0.008, 1.1], [0.035, d * 0.4, 0.75], [0.045, 0.002, 0.6]], c0);
    // Aşınmış üst taşlar ve damı
    for (let x = -I1; x < I1 - 0.05; ) { const w = Math.min(I1 - x, 0.4 + r() * 0.35); kutu("kyTas", M, x + w / 2, 4.81, w - 0.012, 0.24 + r() * 0.07, -0.4, 0.1 + r() * 0.05, c()); x += w; } orgu((u, h, d = 0) => N(-u, 4.9 + h, KH + 5.2 + d), [-0.6, 0, 0.5, 1], [-IU, IU], (z) => kar(c(z), 0.8)); K.otlar(Array.from({ length: cep ? 16 : 44 }, () => [...P((r() * 2 - 1) * 1.45, 4.6 + r() * 1.1), G + 5.25]), T_(["#8d9a4c", "#a3ab5c", "#7b8a42"]), 0.42);
  }
  function cevre() {
    K.otlar(Array.from({ length: cep ? 26 : 80 }, () => { const k = (r() * 4) | 0, M = kenar(kd[k], kd[(k + 1) % 4]), q = M((r() * 2 - 1) * KB, 0, 0.4 + r() * 0.06); return [q[0], q[1]]; }), YESIL, 0.1);
    K.bank(P(9.2, -3), K.n0, renk("#7d5b3f")); K.bank(P(-9.2, 1.5), K.n0.map((v) => -v), renk("#7d5b3f"));
    // Kırmızı ayaklı yeşil çöp kovası
    { const q = P(4.8, 11.2), y = S.h(...q), k = renk("#b03a35"); for (const e of [-1, 1]) { const at = (t) => [q[0] + K.t0[0] * e * 0.17 * Math.cos(t), q[1] + K.t0[1] * e * 0.17 * Math.cos(t), y + 0.78 + 0.2 * Math.sin(t)]; cubuk(S, "kyDemir", [q[0] + K.t0[0] * e * 0.17, q[1] + K.t0[1] * e * 0.17, y], at(0), 0.022, k, 6); for (let i = 0; i < 5; i++) cubuk(S, "kyDemir", at((i * Math.PI) / 10), at(((i + 1) * Math.PI) / 10), 0.022, k, 6); } S.torna("kyDemir", q, [[0.02, y + 0.26], [0.12, y + 0.27], [0.145, y + 0.7], [0.15, y + 0.7], [0.13, y + 0.69], [0.11, y + 0.3]], 14, renk("#2e8a4c")); }
  }
  return cevre30(S, o, "ali-cafer");
}
