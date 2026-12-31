// HATTAT MUSTAFA RÂKIM EFENDİ TÜRBESİ (Karagümrük, Fatih): kesme taş cephede mermer söveli üç pencere, yaldızlı tepelik ve kitabe kuşağı, solda öne çıkan yuvarlak köşeli bölüm, sağda geride kemerli kapı, ortada kurşun kubbe.
// Dayanak: Commons'taki iki serbest fotoğraf (Karakalem, Canercangul). Ölçüler iki fotoğrafın ortak kamera çözümünden, ölçek ve yön haritadaki 7,2 m'lik sınırdan (yaklaşık 5 derece, 0,3 m yanılabilir).
// Tahminler: arka ve sol yüzler, damın arkası, kapının iki yanındaki duvarların uzantısı, ahşap evin görünmeyen yüzleri. İçinin fotoğrafı bulunamadığı için içi yapılmadı. Kitabe birebir doğrulanamadığı için yerine kıvrık dal kabartması kondu.
// Yerel eksen: a cepheye bakanın sağına (kuzeybatı), b sokağa (kuzeydoğu), h yukarı; (0, 0) ana cepheyle öne çıkan bölümün birleştiği iç köşe.
import { yum } from "./bursa-ortak.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { kar, PI, profil, yayN, yayF, kemerTas, aralikAc } from "./cimcime-ortak.js";
import { ot, ag } from "./uc-kumbetler-orgu.js";
import { orgu, dik, kemB, eskime, silmeCok, kubbe } from "./surici-orgu.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { D4, kapa, almasik, ahsapYuz, cali } from "./vezir-ortak.js";
import { mrMalzeme, R } from "./mustafa-rakim-doku.js";
import { sokakK, agacKoy } from "./cevre-k.js";

const AZ = 39.5, D = PI / 180, n0 = [Math.sin(AZ * D), Math.cos(AZ * D)], t0 = [-n0[1], n0[0]], OR = [1.73, -1.94], C0 = [-(t0[0] * OR[0] + n0[0] * OR[1]), -(t0[1] * OR[0] + n0[1] * OR[1])]; // haritadaki sınırın ortası (0, 0)'a gelsin
const A0 = -1.87, A1 = 5.33, BP = 1.66, BA = -6.1, BK = -1.2, HK = 0.92, HS = 3.42, HC = 5.06, AK = 7.4; // sol uç, sağ uç, çıkma, arka, kapı düzlemi; kaide, kat silmesi, saçak kotları; kapı bölümünün sağ ucu
const PEN = [[0.79, 0.46], [2.35, 0.46], [3.9, 0.46]], SUT = [1.57, 3.125], P0 = 1.16, P1 = 2.76, KUB = [2.2, -3.4], EV = [[7.55, 2.1], [8.7, 5.6], [9.2, 11.2], [15.5, 10.2], [14, 0.2]];
const yay = (m, q, f0, f1, n) => Array.from({ length: n + 1 }, (_, i) => { const f = (f0 + ((f1 - f0) * i) / n) * D; return [m[0] + Math.sin(f) * q, m[1] + Math.cos(f) * q]; });
const DIS = [[A0, BP], ...yay([-0.36, BP - 0.36], 0.36, 0, 90, 3), [0, 0], ...yay([A1 - 0.2, -0.2], 0.2, 0, 90, 2), [A1, BA], [A0, BA]]; // gövdenin dış çizgisi, cepheye bakana göre soldan sağa

const EGIM = (b) => -0.42 * yum(3, 11, b); // sokak karşı yana doğru hafifçe alçalır (kamera yüksekliklerinden)
export function mustafaRakim(S) {
  const X = eksen(S, C0, AZ, [12, 12], 0.06), { P, ab, W, g, hat, pol, Q } = X, cep = !!S.cep, evP = EV;
  const o = sahneO(S, X, {
    yari: 6, tepe: 7.7, vakit: "ogle", icMalzeme: () => mrMalzeme(S.cep), icKat: g, merkez: P(1.9, -1.2), hedefKay: [n0[0] * 1.7 + t0[0] * 0.35, n0[1] * 1.7 + t0[1] * 0.35], bakisAyar: { u: 0.13, e: 0.09, d: 11, dik: { s: 0.1, e: 0.12, d: 17 } }, yayDar: [-5, 6], yama: { m: P(2, 4), y: 16 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, -9 - a, a - 13), Math.max(0, -7 - b, b - 14)); const z = g - 0.04 + EGIM(b); return z + (h - z) * yum(0, 11, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (b > -9 && b < BP + 0.35 && a > -14 && a < 0.35) return false; if (b > -9 && b < 0.4 && a >= 0.35 && a < 17) return false; if (a > -4 && a < 0 && b < 2.4 && b > 0) return false; if (a > 5.9 + b * 0.2 && b > 0.9 && b < 12 && a < 17) return false; if (a > -8 && a < 7 && b < 13) return true; return undefined; },
    dolu: [pol([[A0, BP], [0, BP], [0, 0], [A1, 0], [A1, BA], [A0, BA]]), Q(-14, A0, 0.4, 2.2), Q(A1, AK + 0.2, -2.3, -0.2), pol(evP)], sil: (b) => { const [a, c] = ab(...b.m); return Math.hypot(...b.m) < 6 || (a > 4 && a < 13 && c > -21 && c < -10 && b.A < 200) /* iki fotoğrafta da kubbenin ardında yüksek yapı yok */ || (a > 3 && a < 17 && c > 0 && c < 13); },
    alan: [["tasZ", Q(-9, 9, -1.4, 13)]], agac: [["cinar", ...P(-7.5, -5.2), 0.8]], yuru: [...P(3.4, 10), ...P(2, 1)]
  });
  const V = (a, b, h) => W(a, b, h);
  o.ziyaret = () => [
    { yol: [V(4.6, 11.2, 1.75), V(3.4, 8.8, 1.7)], bak: V(1.9, 0, 2.5), ad: "Hattat Mustafa Râkım Efendi Türbesi", yazi: "Karagümrük’te, Atik Ali Paşa Camii’nin yanındadır. Hattatın hanımı Emine Hanım yaptırmıştır. Kesme taştandır ve kubbelidir; cephesinde mermer çerçeveli üç pencere vardır. Arkada kalan yüzleri görünmediği için yaklaşık çizildi." },
    { yol: [V(2.9, 6.4, 1.7), V(2.4, 4.7, 1.7)], bak: V(2.3, 0, 4.15), ad: "Yaldızlı kitabe kuşağı", yazi: "Pencerelerin üstünde yaldızlı bir celî sülüs kitabe, onun üstünde yapraklı bir tepelik yer alır. Kitabe harf harf doğrulanamadığı için burada yazının yerine sade dal bezemesi çizildi. Kitabeyi öğrencisi Hâşim Efendi’nin yazıp hocasının adını koyduğu anlatılır." },
    { yol: [V(4.3, 4.6, 1.7), V(5.2, 2.9, 1.7)], bak: V(6.5, BK, 1.95), ad: "Kapı ve medrese duvarı", yazi: "Geride kalan kemerli ahşap kapının üstünde taş örgü kavisle alçalır. Yandaki taş ve tuğla sıralı duvar sokak boyunca uzanır. Türbenin yanındaki medresenin bugün yalnız dış duvarları kalmıştır." },
    { yol: [V(3.6, 2.8, 1.7), V(2.35, 1.35, 1.65)], bak: V(2.35, -0.3, 1.85), ad: "Pencerenin önünde", yazi: "Büyük hattat 25 Mart 1826’da vefat etti. İçeride onun ahşap sandukası ile öğrencisi Mehmed Hâşim Efendi’nin mermer lahdi bulunur. İçinin fotoğrafı bulunamadığı için ziyaret pencerenin önünde biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  takimla(S, "mr", o, R.tas, R.harc, 1826); const { r, T_: T } = o, { Y, sec, pano, yanlar, kutu } = T, PL = (a, b, h = 0) => W(a, b, h);
  // Verilen sıra kotlarıyla taş örgü: komşu yüzlerde sıralar aynı hizada kalır
  const or = (M, u0, u1, H, delik = [], ek = {}) => { const L = [...new Set([...H, ...delik.flatMap((d) => [d.h0, ...(d.y === undefined ? [d.h1] : [])])])].filter((h) => h >= H[0] && h <= H.at(-1)).sort((a, b) => a - b); for (let i = 1; i < L.length; i++) orgu(Y("Tas"), Y("Harc"), M, { u0, u1, h0: L[i - 1], h1: L[i], boy: delik.some((d) => d.y !== undefined && d.h0 < L[i] && d.h1 > L[i - 1]) ? [0.15, 0.2] : [2, 2.1], en: cep ? [0.7, 1.3] : [0.42, 1.05], g: 0.0014, kose: 0.006, oyn: 0.0018, pah: 0.004, kal: [-0.002, 0.004], dip: -0.005, K: R.tas, harc: R.harc, ara: 0.045, delik, r, ince: !cep, ...ek }); };
  const SK = [-0.3, 0.3, 0.6, HK], SO = [HK + 0.1, 1.31, 1.6, 1.92, 2.24, 2.58, 2.93, HS], SU = [HS + 0.2, 3.92, 4.21, 4.5, 4.78, HC + 0.04];
  // Akıntı ve rutubet izleri: gövdenin ön yüzleri boyunca kesintisiz
  const izler = () => { const K = [...DIS.slice(0, 9), [A1, -3.5]]; let u0 = 0; for (let i = 1; i < K.length; i++) { const Z = hat(K[i - 1], K[i]); for (const [m, a, b, w] of [["mrIz", 2.3, HS - 0.02, 5.3], ["mrIz", HS + 0.22, HC - 0.01, 9.1], ["mrNem", -0.02, HK - 0.02, 6.1]]) { const e = u0; pano(m, Z, D4(0, Z.l, a, b), 0.009, m === "mrIz" && a > 3 ? [1.6, 1.5, 1.4] : [1, 1, 1], (u, h) => [(e + u) / w, (h - a) / (b - a)]); } u0 += Z.l; } };
  const ton1 = eskime(r, { H: HS, ak: 0.44, nem: 0.1, leke: 0.09, nemH: 1.4, akH: 0.8 }), ton2 = eskime(r, { H: HC, ak: 0.16, nem: 0, leke: 0.08, akH: 1.2 }), ton3 = eskime(r, { H: HK, ak: 0.4, nem: 0.34, leke: 0.12, nemH: 0.5, akH: 0.6 }), sut = (u) => SUT.reduce((m, x) => Math.max(m, 1 - Math.abs(u - x) / 0.32), 0);
  const uc = (M, u0, u1, del = [], ek = {}) => { or(M, u0, u1, SK, [], { K: R.kaide, ton: ton3, ...ek }); or(M, u0, u1, SO, del, { ton: ton1, ...ek }); or(M, u0, u1, SU, [], { ton: ton2, ...ek }); };

  /* ---------- Demir parmaklık: ince çubuklar, enli kuşaklar, kıvrımlar, mızrak uçları ---------- */
  const kiv = (M, x, h, q, s, d, tur = 1.35, bas = 0) => { let e = null; const n = cep ? 6 : 17; for (let i = 0; i <= n; i++) { const f = bas + s * (i / n) * tur * 2 * PI, z = q * (1 - 0.62 * (i / n)), k = M(x + Math.cos(f) * z, h + Math.sin(f) * z, d); if (e) cubuk(S, "mrBoya", e, k, 0.0055, R.demir, 4); e = k; } };
  function parmaklik(M, x, w, h0, h1, d) {
    const c = R.demir, H = h1 - h0, m = 8, s = (2 * w) / m, k1 = h0 + H * 0.35, k2 = h0 + H * 0.67; for (let i = 0; i <= m; i++) cubuk(S, "mrBoya", M(x - w + i * s, h0, d), M(x - w + i * s, h1, d), 0.0075, c, 5);
    for (const [h, b] of [[k1, 0.045], [k2, 0.045], [h0 + 0.012, 0.022], [h1 - 0.03, 0.022]]) kutu("mrBoya", M, x, h - b / 2, 2 * w, b, d - 0.012, d + 0.014, c);
    for (let i = 0; i < m; i++) { const u = x - w + (i + 0.5) * s, y = i % 2 ? 1 : -1, q = s * 0.44; kiv(M, u, h1 - 0.075, q, y, d, 1.35, -PI / 2); kiv(M, u, k2 + 0.07, q, -y, d, 1.35, PI / 2); if (!cep) { kiv(M, u, h0 + 0.07, q, -y, d, 1.35, PI / 2); kiv(M, u, h0 + H * 0.16, q, y, d, 1.35, PI / 2); kiv(M, u, k1 - 0.07, q, y, d, 1.35, -PI / 2); kiv(M, u, k1 + 0.075, q, -y, d, 1.35, PI / 2); kiv(M, u, k1 + 0.17, q * 0.9, y, d, 1.2, -PI / 2); }
      if (i) { const v = x - w + i * s, b = k1 + H * 0.13 + (i % 2) * 0.05; cubuk(S, "mrBoya", M(v, b, d + 0.012), M(v, b + 0.07, d + 0.012), 0.013, c, 5); cubuk(S, "mrBoya", M(v, b + 0.07, d + 0.012), M(v, b + 0.13, d + 0.012), 0.006, c, 4); } }
  }
  /* ---------- Mermer çerçeveli pencere ---------- */
  function pencere(M, x, w) {
    const dz = "mrMermer", c = () => kar(sec(R.mermer), 0.97 + r() * 0.05), z = -0.2, sv = 0.13;
    yanlar(dz, M, [...kapa(D4(x - w, x + w, P0, P1))], 0.03, z - 0.06, kar(R.mermer[1], 0.72));
    for (const e of [-1, 1]) { kutu(dz, M, x + e * (w + sv / 2), P0, sv, P1 - P0 + sv, -0.02, 0.03, c()); kutu(dz, M, x + e * (w + sv - 0.022), P0 - 0.02, 0.044, P1 - P0 + sv + 0.06, 0.0, 0.052, c()); kutu(dz, M, x + e * (w + 0.018), P0, 0.026, P1 - P0, 0, 0.04, c()); }
    kutu(dz, M, x, P1, 2 * w, sv, -0.02, 0.03, c()); kutu(dz, M, x, P1 + sv - 0.012, 2 * (w + sv) + 0.05, 0.045, 0, 0.065, c()); kutu(dz, M, x, P1, 2 * w, 0.026, 0, 0.04, c()); kutu(dz, M, x, P0 - 0.13, 2 * (w + sv) + 0.02, 0.13, -0.02, 0.045, c());
    // Kızıl ahşap doğrama, ardında camların yansıması
    const a = R.dograma, H = P1 - P0, yt = P0 + H * 0.67; pano("mrCamY", M, D4(x - w, x + w, P0, P1), z - 0.03, [1.05, 1.02, 1], (u, h) => [(u - x + w) / (2 * w), (h - P0) / H]);
    for (const [u, b] of [[-w + 0.05, 0.1], [w - 0.05, 0.1], [0, 0.13], [-w * 0.5 - 0.17, 0.05], [-w * 0.5 + 0.13, 0.05], [w * 0.5 - 0.13, 0.05], [w * 0.5 + 0.17, 0.05]]) kutu("mrAhsap", M, x + u, P0, b, H, z - 0.03, z + (b > 0.09 ? 0.04 : 0.02), kar(a, b > 0.09 ? 1.05 : 0.85)); for (const [h, b] of [[P0, 0.16], [yt - 0.04, 0.09], [P1 - 0.09, 0.09]]) kutu("mrAhsap", M, x, h, 2 * w, b, z - 0.03, z + 0.03, a); cubuk(S, "mrAhsap", M(x, P0, z + 0.045), M(x, P1, z + 0.045), 0.012, kar(a, 0.7), 5);
    parmaklik(M, x, w - 0.004, P0, P1, -0.045);
  }
  /* ---------- Kemer aynası: düz mermer yarım daire, çevresinde taş kemer ---------- */
  const ayna = (M, x, y, w, H) => { const N = yayN(w, H, y, 0, 24, x), N2 = yayN(w + 0.19, H + 0.15, y, 0, 24, x); pano("mrMermer", M, N.slice().reverse(), -0.018, sec(R.alinlik)); yanlar("mrDuz", M, N, 0.006, -0.018, kar(R.tas[1], 0.62)); kemerTas(Y("Tas"), M, N, N2, 9, 0.006, () => kar(R.tas[3], 0.86 + r() * 0.07), { dd: 0.012, bos: 0.0018, derz: kar(R.harc, 0.95) }); };

  function cephe() {
    const M = hat([0, 0], [A1 - 0.2, 0]), L = M.l, x0 = PEN[0][0] - 0.61, x1 = PEN[2][0] + 0.61, yA = 2.93;
    uc(M, 0, L, [dik((x0 + x1) / 2, (x1 - x0) / 2, HK + 0.1, yA), dik((x0 - 0.05 + x1 + 0.05) / 2, (x1 - x0) / 2 + 0.05, yA, HS)]);
    // Kemer aynalarının sırası: tek parça yüz, akıntı izleri köşe renginden
    { const N = PEN.map(([x]) => yayN(0.385, 0.36, yA + 0.02, 0, 20, x)), H = [yA, HS], b0 = x0 - 0.05, b1 = x1 + 0.05; pano("mrTas", M, D4(b0, b1, ...H), 0, kar(R.tas[3], 0.86), undefined, N); PEN.forEach(([x]) => ayna(M, x, yA + 0.02, 0.385, 0.36));
      // Sütunların üstünde kat silmesine çıkan küçük taş ayaklar: yağmur izleriyle kararmış
      SUT.forEach((x, i) => { const c = kar(R.silme, i ? 0.5 : 1.02), z = (h) => g + h, p = M(x, 0, 0).slice(0, 2); S.torna("mrDuz", p, [[0.085, z(yA)], [0.08, z(HS - 0.1)], [0.1, z(HS - 0.05)], [0.14, z(HS + 0.03)]], 18, c, 1); S.torna("mrDuz", p, [[0.17, z(HS + 0.04)], [0.2, z(HS + 0.09)], [0.205, z(HS + 0.15)], [0.15, z(HS + 0.19)], [0.02, z(HS + 0.2)]], 18, kar(R.silme, i ? 0.56 : 0.86), 1); }); }
    pano("mrMermer", M, D4(x0, x1, HK + 0.09, yA), 0.0, R.mermer[1], undefined, PEN.map(([x, w]) => D4(x - w, x + w, P0, P1))); PEN.forEach(([x, w]) => pencere(M, x, w));
    // Pencere aralarındaki yarım yuvarlak mermer sütunlar
    for (const x of SUT) { const p = M(x, 0, 0.015).slice(0, 2), q = 0.105, z = (h) => g + h; kutu("mrMermer", M, x, HK + 0.1, 0.27, 0.16, 0, 0.13, R.mermer[1]); S.torna("mrMermer", p, [[q + 0.025, z(1.16)], [q + 0.03, z(1.19)], [q + 0.012, z(1.215)], [q, z(1.24)], [q, z(2.72)], [q + 0.02, z(2.735)], [q + 0.02, z(2.76)], [q, z(2.775)], [q + 0.005, z(2.82)], [q + 0.045, z(2.87)]], 24, R.mermer[2], 1); kutu("mrMermer", M, x, 2.87, 0.31, 0.075, 0, 0.17, R.mermer[2]); }
    kusak(M); // Küçük tanıtım levhası (boş)
    kutu("mrBoya", M, 4.74, 1.4, 0.2, 0.27, 0.0, 0.018, R.beyaz);
  }
  /* ---------- Yaldızlı kuşak ve tepelik ---------- */
  // Sırtlı yaprak: kökten uca, iki yanı aşağı kırık
  const yaprak = (M, x, h, f, L, w, d, c = R.altin) => { const C = Math.cos(f), K = Math.sin(f), n = cep ? 3 : 6, at = (s, e, z) => M(x + C * s * L - K * e, h + K * s * L + C * e, d + z), y = Y("Yaldiz"); for (let i = 0; i < n; i++) { const p = i / n, q = (i + 1) / n, B = (s) => w * Math.sin(PI * Math.min(1, s * 0.92 + 0.06)) ** 0.8, Z = (s) => 0.03 * Math.sin(PI * (0.15 + s * 0.8)); y.dort(at(p, -B(p), 0), at(q, -B(q), 0), at(q, 0, Z(q)), at(p, 0, Z(p)), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], kar(c, 0.86)); y.dort(at(p, 0, Z(p)), at(q, 0, Z(q)), at(q, B(q), 0), at(p, B(p), 0), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], kar(c, 1.08)); } };
  const tel = (M, L, q, d, c = R.altin) => { for (let i = 1; i < L.length; i++) cubuk(S, "mrYaldiz", M(...L[i - 1], d), M(...L[i], d), typeof q === "function" ? q(i / L.length) : q, c, cep ? 4 : 7); };
  function kusak(M) {
    const x0 = 0.42, x1 = 4.24, h0 = 3.65, h1 = 4.2, m = (x0 + x1) / 2, e = 0.36; kutu("mrMermer", M, m, h0, x1 - x0 - 0.1, h1 - h0, 0, 0.03, R.tas[1]); pano("mrKusak", M, D4(x0 + e, x1 - e, h0 + 0.01, h1 - 0.02), 0.034, [1, 1, 1], (u, h) => [(u - x0 - e) / (x1 - x0 - 2 * e), (h - h0) / (h1 - h0)]);
    kutu("mrDuz", M, m, h1, x1 - x0 + 0.02, 0.035, 0, 0.055, R.tas[1]); tel(M, [[x0 + 0.02, h1 + 0.04], [x1 - 0.02, h1 + 0.04]], 0.011, 0.05);
    // Uçlarda S kıvrımlı konsollar: iki paralel şerit, uçlarda top; sağdaki soldakinin aynası (fotoğraftan izlendi)
    const top = (u, h, q, d, c = R.altin) => { const p = M(u, h, d); S.torna("mrYaldiz", p.slice(0, 2), Array.from({ length: 7 }, (_, i) => { const f = (i / 6 - 0.5) * PI; return [Math.max(0.002, Math.cos(f) * q), g + h + Math.sin(f) * q]; }), 12, c); }, egri = (K, n) => { const L = []; for (let i = 0; i + 1 < K.length; i++) { const a = K[Math.max(0, i - 1)], b = K[i], c = K[i + 1], e = K[Math.min(K.length - 1, i + 2)]; for (let t = 0; t < n; t++) { const z = t / n, w = [-z + 2 * z * z - z ** 3, 2 - 5 * z * z + 3 * z ** 3, z + 4 * z * z - 3 * z ** 3, z ** 3 - z * z]; L.push([0, 1].map((k) => 0.5 * (w[0] * a[k] + w[1] * b[k] + w[2] * c[k] + w[3] * e[k]))); } } L.push(K.at(-1)); return L; };
    for (const s of [-1, 1]) { const m = (K) => egri(K, cep ? 2 : 5).map(([X, Y]) => [s < 0 ? x0 + (X - 40) * 0.00223 : x1 - (X - 40) * 0.00223, h1 + 0.03 - (Y - 985) * 0.00245]); tel(M, m([[88, 1034], [98, 1012], [120, 1014], [126, 1045], [100, 1085], [60, 1118], [36, 1160], [48, 1200], [84, 1214], [120, 1208]]), 0.017, 0.045); tel(M, m([[146, 1002], [152, 1040], [122, 1088], [82, 1126], [68, 1160], [84, 1184], [104, 1180]]), 0.013, 0.04); tel(M, m([[36, 985], [192, 985]]), 0.016, 0.055); for (const [X, Y, k] of [[68, 1032, 0.047], [118, 1190, 0.043]]) { const [p] = m([[X, Y], [X, Y]]); top(p[0], p[1], k, 0.035); } }
    // Tepelik: ince mermer zemin, yaprak çerçeveli oval madalyon, iki yana inen yaprak dalları, tepede yelpaze (biçimler fotoğraftan izlendi)
    const Xo = 2.27, tp = (s, X, Y) => [Xo + s * (915 - X) * 0.00098, 4.97 - (Y - 100) * 0.00105], y = tp(1, 915, 540)[1], ra = 0.205, rb = 0.152; pano("mrMermer", M, [[Xo - 0.86, 4.24], [Xo + 0.86, 4.24], ...Array.from({ length: 17 }, (_, i) => { const f = (i / 16) * PI; return [Xo + Math.cos(f) * 0.84, 4.26 + Math.sin(f) ** 1.3 * 0.6]; })], 0.008, R.mermer[0]);
    const ov = (a, b) => Array.from({ length: 33 }, (_, i) => { const f = (i / 32) * 2 * PI; return [Xo + Math.cos(f) * a, y + Math.sin(f) * b]; }); pano("mrMermer", M, ov(ra, rb).slice(0, 32), 0.03, R.mermer[1]); tel(M, ov(ra, rb), 0.012, 0.035);
    for (const s of [-1, 1]) {
      const T1 = (K, q, d = 0.045) => tel(M, egri(K.map(([X, Y]) => tp(s, X, Y)), cep ? 2 : 4), q, d), yp = (a, b, w, d = 0.04, k = 1) => { const p = tp(s, ...a), e = tp(s, ...b); yaprak(M, p[0], p[1], Math.atan2(e[1] - p[1], e[0] - p[0]), Math.hypot(e[0] - p[0], e[1] - p[1]), w, d, kar(R.altin, k * (0.95 + r() * 0.1))); };
      // Dal ve yaprakları
      T1([[860, 285], [740, 290], [620, 350], [500, 450], [390, 560], [300, 670], [262, 728]], 0.014, 0.04);
      for (const [a, b, w] of [[[840, 268], [632, 200], 0.03], [[730, 268], [452, 348], 0.034], [[620, 335], [356, 446], 0.034], [[500, 430], [246, 556], 0.033], [[390, 540], [180, 668], 0.03], [[655, 325], [584, 474], 0.034], [[570, 395], [450, 560], 0.036], [[460, 495], [372, 620], 0.034], [[360, 580], [280, 745], 0.033]]) yp(a, b, w);
      T1([[262, 728], [236, 774], [180, 788], [120, 774], [78, 738]], 0.022); T1([[242, 742], [204, 750], [178, 726], [184, 690]], 0.016); T1([[110, 742], [150, 758], [196, 762]], 0.012);
      // Madalyonun çevresi: üstte C kıvrımı, yanda ve altta uzun yapraklar
      T1([[862, 356], [822, 312], [765, 294], [708, 312], [668, 352], [648, 398], [684, 424]], 0.024); yp([672, 420], [656, 640], 0.03); yp([700, 440], [716, 690], 0.022, 0.05, 1.08); yp([646, 616], [800, 712], 0.026); yp([704, 730], [905, 742], 0.028);
    }
    for (let i = -3; i <= 3; i++) { const p = tp(1, 915, 300); yaprak(M, p[0], p[1], PI / 2 - i * 0.3, 0.21 - Math.abs(i) * 0.008, 0.03, 0.05); } { const p = tp(1, 915, 335), b = tp(1, 915, 752); top(p[0], p[1], 0.036, 0.055, kar(R.altin, 0.92)); top(b[0], b[1], 0.026, 0.045); }
  }
  /* ---------- Soldaki çıkma ---------- */
  function cikma() {
    const M = hat([A0, BP], [-0.36, BP]), x = 0.68, w = 0.385, a = 1.24, b = 2.8; uc(M, 0, M.l, [dik(x, w, a, b), dik(x, 0.62, b, b + 0.2), dik(x, 0.6, b + 0.2, HS)]);
    pano("mrTas", M, D4(0.08, x + 0.6, b + 0.2, HS), 0, kar(R.tas[3], 0.92), undefined, [yayN(0.41, 0.36, b + 0.215, 0, 20, x)]); ayna(M, x, b + 0.215, 0.41, 0.36); kutu("mrTas", M, x, b, 1.24, 0.2, -0.3, 0.016, R.tas[0]); for (const e of [-1, 1]) kutu("mrDuz", M, x + e * (w + 0.07), a, 0.14, b - a, -0.3, 0.008, R.tas[4]); kutu("mrDuz", M, x, a - 0.14, 2 * w + 0.3, 0.14, -0.3, 0.02, R.tas[2]); parmaklik(M, x, w, a, b, -0.06);
    // Açık pencerenin ardı: taş ve tuğla sıralı avlu duvarı, koyu kapı (yaklaşık)
    { const I = hat([-3, 0.1], [1.2, 0.1]); almasik(T, I, 0.6, 2.95, 0, 3.4, { tas: R.ic, tugla: R.icT, harc: R.ic[1], boyT: 0.2, bant: 0.12 }); pano("mrKara", I, D4(2.05, 2.3, 0, 1.75), 0.03); for (const e of [0, 1]) kutu("mrAhsap", M, x - 0.29 + e * 0.17, a, 0.16, b - a, -0.36, -0.32, kar(R.panjur, 1 + e * 0.12)); }
    const K = [[-0.36, BP], ...DIS.slice(2, 5)]; for (let i = 1; i < K.length; i++) { const Z = hat(K[i - 1], K[i]); uc(Z, 0, Z.l, [], { en: [0.4, 0.5] }); } const Z = hat([0, BP - 0.36], [0, 0]); uc(Z, 0, Z.l); // yuvarlatılmış köşe, yan yüz
  }
  function govde() {
    { const K = DIS.slice(6, 9); for (let i = 1; i < K.length; i++) { const Z = hat(K[i - 1], K[i]); uc(Z, 0, Z.l, [], { en: [0.4, 0.5] }); } } const Y1 = hat([A1, -0.2], [A1, BA]), Y2 = hat([A1, BA], [A0, BA]), Y3 = hat([A0, BA], [A0, BP]); uc(Y1, 0, Y1.l); for (const Z of [Y2, Y3]) uc(Z, 0, Z.l, [], { en: [0.8, 1.3], ince: false });
    const p = pol(DIS), z = Y("Duz"); silmeCok(z, p, g, [[0, HK - 0.03, 0.6], [0.05, HK, 0.8], [0.095, HK + 0.03], [0.095, HK + 0.075, 1.1], [0.05, HK + 0.11, 1.15], [0, HK + 0.12]], kar(R.silme, 1.02));
    silmeCok(z, p, g, [[0, HS - 0.03, 0.5], [0.05, HS, 0.66], [0.07, HS + 0.05, 0.8], [0.145, HS + 0.08, 0.72], [0.155, HS + 0.15, 1.02], [0.1, HS + 0.19, 1.1], [0, HS + 0.22, 1]], R.silme);
    silmeCok(z, p, g, [[0, HC - 0.02, 0.8], [0.02, HC, 0.92], [0.03, HC + 0.03, 0.95], [0.07, HC + 0.08, 0.98], [0.115, HC + 0.105, 1], [0.12, HC + 0.14, 1.03]], R.sacak); silmeCok(Y("Kursun"), p, g, [[0.12, HC + 0.135, 0.7], [0.17, HC + 0.135, 0.8], [0.175, HC + 0.2, 1], [0.1, HC + 0.225, 1.4]], R.kursunK);
    Y("Kursun").duz(pol(DIS), null, g + HC + 0.22, kar(R.kursun, 0.85), 4);
    const c = P(...KUB); S.torna("mrKursun", c, [[2.7, g + HC + 0.2], [2.64, g + HC + 0.3], [2.58, g + HC + 0.33]], 60, kar(R.kursun, 0.8), 6); kubbe(S, "mrKursun", c, g + 5.09, 2.58, 2.58, 26, R.kursun, { ara: 1 }); const h = g + 7.64; S.torna("mrBoya", c, [[0.12, h - 0.02], [0.07, h + 0.06], [0.03, h + 0.1], [0.075, h + 0.17], [0.03, h + 0.23], [0.05, h + 0.29], [0.018, h + 0.34], [0.012, h + 0.42]], 12, kar(R.altin, 0.55)); // hilal: ince halka, ağzı yukarı
    { let e = null; for (let i = 0; i <= 14; i++) { const f = (-0.5 + (i / 14 - 0.5) * 1.6) * PI, k = [c[0] + t0[0] * Math.cos(f) * 0.07, c[1] + t0[1] * Math.cos(f) * 0.07, h + 0.49 + Math.sin(f) * 0.07]; if (e) cubuk(S, "mrBoya", e, k, 0.013 - Math.abs(i - 7) * 0.0012, kar(R.altin, 0.55), 6); e = k; } }
  }
  /* ---------- Sağda, geride kapı bölümü ---------- */
  const ust = (a) => 3.92 + 0.74 * Math.max(0, 1 - (a - A1) / (AK - A1)) ** 1.9;
  function kapi() {
    const M = hat([A1 - 0.1, BK], [AK, BK]), L = M.l, U = (a) => a - A1 + 0.1, x = U(6.17), w = 0.6, h0 = 0.24, ky = 1.86, K = R.kapiTas, ek = { K, ton: eskime(r, { H: 3.2, ak: 0.3, nem: 0.2, leke: 0.08, akH: 1 }) }, f = yayF(w + 0.02, w + 0.02, 0, 0);
    or(M, 0, L, [-0.3, 0.3, 0.62, 0.95, 1.28, 1.62, 1.86, 2.2, 2.55, 2.88, 3.17], [kemB(x, w + 0.02, 0.3, ky, w + 0.02, f)], ek);
    const eg = Array.from({ length: 25 }, (_, i) => { const u = L - (L * i) / 24; return [u, ust(u + A1 - 0.1)]; }); pano("mrTas", M, [[0, 3.17], [L, 3.17], ...eg], 0, K[0]); for (const h of [3.52, 3.86]) kutu("mrHarc", M, L / 2, h, L, 0.006, 0, 0.003, kar(R.harc, 0.9)); for (const [u, a, b] of [[0.7, 3.2, 3.5], [1.5, 3.2, 3.5], [1.1, 3.53, 3.85], [1.8, 3.53, 3.85]]) kutu("mrHarc", M, u, a, 0.006, b - a, 0, 0.003, kar(R.harc, 0.9));
    profil(Y("Duz"), M, eg, [[0.02, 0, 0.8], [-0.0, 0.04], [-0.06, 0.12], [-0.11, 0.17, 1.03]], R.sacak); profil(Y("Kursun"), M, eg, [[-0.1, -0.5, 1.2], [-0.12, 0.2, 1.2], [-0.05, 0.235, 0.8], [-0.04, 0.17, 0.6]], R.kursunK);
    kutu("mrDuz", M, L / 2, 3.14, L + 0.02, 0.05, -0.1, 0.06, kar(R.silme, 1.25)); kutu("mrDuz", M, L / 2 + 0.01, 3.19, L + 0.04, 0.05, -0.1, 0.12, kar(R.silme, 1.35)); kutu("mrDuz", M, L / 2, 3.24, L + 0.02, 0.035, -0.1, 0.07, kar(R.silme, 1.4)); const E = hat([AK, BK], [AK, BK - 0.75]); or(E, 0, E.l, [-0.3, 0.3, 0.62, 0.95, 1.28, 1.62, 1.97, 2.3, 2.62, 2.92, 3.17, 3.52, 3.92], [], ek);
    // Taş söve ve yuvarlak kemer, üzengide küçük silme
    const N = yayN(w, w, ky, 0, 28, x), N2 = yayN(w + 0.27, w + 0.27, ky, 0, 28, x), yol = [[x - w, h0], ...N, [x + w, h0]]; kemerTas(Y("Duz"), M, N, N2, 11, 0.045, () => kar(sec(K), 0.98 + r() * 0.06), { dd: 0.05, bos: 0.001, derz: kar(K[1], 0.72) }); for (const e of [-1, 1]) for (const [a, b] of [[h0, 0.86], [0.86, 1.42], [1.42, ky]]) kutu("mrDuz", M, x + e * (w + 0.135), a + 0.002, 0.27, b - a - 0.004, -0.05, 0.045, kar(sec(K), 0.98 + r() * 0.05));
    profil(Y("Duz"), M, [[x - w - 0.27, h0], ...N2, [x + w + 0.27, h0]], [[-0.03, 0.045, 0.8], [-0.02, 0.075], [0.02, 0.075, 1.05], [0.05, 0, 0.75]], K[2]); yanlar("mrDuz", M, yol, 0.045, -0.3, kar(K[1], 0.8)); for (const e of [-1, 1]) kutu("mrDuz", M, x + e * (w + 0.1), ky - 0.06, 0.26, 0.08, -0.2, 0.085, K[2]);
    // Ahşap kapı: üstte kemerli ayna, geniş ve dar tablalar
    { const z = -0.24, c = R.kapi, F = [[x - w, h0], [x + w, h0], ...N.slice().reverse()]; pano("mrAhsap", M, F, z, c); const B = (u, h, a, b, d = 0.03, k = 1.04) => kutu("mrAhsap", M, u, h, a, b, z, z + d, kar(c, k)); for (const e of [-1, 1]) B(x + e * (w - 0.055), h0, 0.11, ky - h0); for (const [h, b] of [[h0, 0.12], [0.86, 0.12], [ky - 0.05, 0.12]]) B(x, h, 2 * w, b); profil(Y("Ahsap"), M, N, [[0, z + 0.03], [-0.08, z + 0.03], [-0.09, z, 0.7]], c); for (const [a, b] of [[h0 + 0.14, 0.84], [1.0, ky - 0.07]]) { const q = D4(x - w + 0.15, x + w - 0.15, a, b); profil(Y("Ahsap"), M, kapa(q), [[0, z + 0.004, 0.6], [0.015, z + 0.022], [0.035, z + 0.022, 1.1], [0.05, z + 0.004, 0.7]], R.kapiK); } S.torna("mrBoya", M(x - w + 0.1, 0, z + 0.06).slice(0, 2), [[0.004, g + 1.12], [0.028, g + 1.14], [0.028, g + 1.17], [0.004, g + 1.19]], 10, R.demir); }
    kutu("mrBoya", M, x - 0.48, 2.73, 0.15, 0.1, 0.05, 0.065, R.kirmizi); // sokak kapı numarası (yazısız)
    for (const [a0, a1, b1, h] of [[5.42, 7.35, -0.2, 0.13], [5.5, 7.05, -0.72, 0.25]]) { const n = 2; for (let i = 0; i < n; i++) { const l = (a1 - a0) / n; S.kutu("mrDuz", P(a0 + (i + 0.5) * l, (BK + b1) / 2), t0, g - 0.2, l - 0.006, b1 - BK, h + 0.2, kar(sec(R.kapiBas), 0.96 + r() * 0.06), 0.75); } }
  }
  /* ---------- Demir korkuluk: uçları dışa kıvrık çubuklar ---------- */
  const korkuluk = (M, u0, u1, h, H, d, ara = 0.11) => { const n = Math.round((u1 - u0) / (cep ? ara * 2 : ara)); for (let i = 0; i <= n; i++) { const u = u0 + ((u1 - u0) * i) / n; cubuk(S, "mrBoya", M(u, h, d), M(u, h + H - 0.1, d), 0.008, R.demir, 4); cubuk(S, "mrBoya", M(u, h + H - 0.1, d), M(u, h + H, d + 0.07), 0.007, R.demir, 4); } for (const z of [0.08, H - 0.13]) kutu("mrBoya", M, (u0 + u1) / 2, h + z, u1 - u0, 0.03, d - 0.008, d + 0.012, R.demir); for (let u = u0; u <= u1 + 0.01; u += (u1 - u0) / Math.max(1, Math.round((u1 - u0) / 2))) kutu("mrBoya", M, u, h - 0.05, 0.045, H, d - 0.022, d + 0.022, R.demir); };
  function sagDuvar() {
    const f = 14 * D, p = [AK - 0.02, BK - 0.05], L = 9, q = [p[0] + Math.cos(f) * L, p[1] + Math.sin(f) * L], M = hat(p, q), H = 1.97, ton = eskime(r, { H, ak: 0.2, nem: 0.3, leke: 0.1, nemH: 0.6, akH: 0.6 }); almasik(T, M, 0, L, -0.1, H, { tas: R.sagTas, tugla: R.sagTugla, harc: R.duvHarc, boyT: 0.145, bant: 0.115, ton }); for (let i = 0; i < 9; i++) kutu("mrDuz", M, i + 0.5, H, 0.992, 0.11, -0.5, 0.04, kar(sec(R.kapiTas), 0.95)); korkuluk(M, 0.05, L, H + 0.11, 0.95, -0.06);
    // Duvarın ardındaki basit yapı: gri yüz, koyu kızıl çatı kenarı
    const B = hat([8.6, -7.5], [16.5, -6]); pano("mrSiva", B, D4(0, B.l, 0, 3.7), 0, R.gri); kutu("mrBoya", B, B.l / 2, 3.7, B.l + 0.6, 0.26, -5, 0.4, R.cati);
  }
  function solDuvar() {
    const M = hat([-4.7, BP - 0.04], [A0, BP - 0.04]), L = M.l, ton = eskime(r, { H: HS, ak: 0.3, nem: 0.24, leke: 0.12, akH: 1 }), ka = { tas: R.solTas, tugla: R.tugla, harc: R.duvHarc, ton }; almasik(T, M, 0, L, 0, HS - 0.02, { ...ka, boyT: 0.235, bant: 0.15 }); profil(Y("Duz"), M, [[0, HS - 0.02], [L, HS - 0.02]], [[0, 0, 0.7], [0.04, 0.1, 0.8], [0.12, 0.13], [0.16, 0.08, 1.1], [0.17, -0.5, 1.05]], R.silme); korkuluk(M, L - 1.15, L - 0.04, HS + 0.15, 1.0, -0.12, 0.125);
    // Daha soldaki alçak duvar ve arkasındaki dam
    const N = hat([-15, 0.7], [-4.7, 0.7]), E = hat([-4.7, 0.2], [-4.7, BP - 0.04]); almasik(T, E, 0, E.l, 0, HS - 0.02, { ...ka, boyT: 0.235, bant: 0.15 }); const Pn = [2.2, 5.0, 7.8].map((x) => dik(x, 0.45, 1.1, 2.3)); almasik(T, N, 0, N.l, 0, 2.95, { ...ka, boyT: 0.25, bant: 0.14, delik: Pn }); for (const x of [2.2, 5.0, 7.8]) { pano("mrCam", N, D4(x - 0.45, x + 0.45, 1.1, 2.3), -0.2); for (const e of [-1, 1]) kutu("mrDuz", N, x + e * 0.5, 1.0, 0.14, 1.4, -0.2, 0.03, R.tas[5]); kutu("mrDuz", N, x, 2.3, 1.14, 0.14, -0.2, 0.03, R.tas[5]); kutu("mrDuz", N, x, 1.0, 1.14, 0.12, -0.2, 0.05, R.tas[5]); for (let i = 1; i < 7; i++) cubuk(S, "mrBoya", N(x - 0.45 + i * 0.129, 1.1, -0.05), N(x - 0.45 + i * 0.129, 2.3, -0.05), 0.008, R.demir, 4); }
    kutu("mrDuz", N, N.l / 2, 2.95, N.l + 0.1, 0.12, -0.3, 0.14, R.silme); { const a = N(-0.1, 3.07, 0.25), b = N(N.l, 3.07, 0.25), c = N(N.l, 3.9, -3), d = N(-0.1, 3.9, -3); Y("Kursun").dort(a, b, c, d, [0, 0, 2.5, 0, 2.5, 0.8, 0, 0.8], R.kursunK); }
    // Pencerenin solundaki harap taş yığını: eski duvarın kalan ucu, üstünde kurumuş otlar
    { const z0 = -3.35, z1 = A0 - 0.02, b1 = 2.12, F = hat([z0, b1], [z1, b1]), G = hat([z1, b1], [z1, BP - 0.1]), l = F.l, rr = rasgele(12); let h = -0.1; const sr = [0.42, 0.26, 0.34, 0.24, 0.32, 0.2]; sr.forEach((q, i) => { const cek = 0.05 + (i % 2) * 0.05 + rr() * 0.05, ek = { boy: [2, 2.1], en: [0.3, 0.75], g: 0.005, kose: 0.035, oyn: 0.012, pah: 0.03, kal: [-0.02, 0.04], dip: -0.03, K: R.harap, harc: kar(R.duvHarc, 0.85), ara: 0.16, delik: [], r, ince: true }, m = (Z) => (u, y, d = 0) => Z(u, y, d - cek); orgu(Y("Tas"), Y("Harc"), m(F), { ...ek, u0: i * 0.03, u1: l - 0.02, h0: h, h1: h + q }); orgu(Y("Tas"), Y("Harc"), m(G), { ...ek, u0: 0.05, u1: G.l, h0: h, h1: h + q }); h += q; if (i % 2) for (const [Z, w] of [[F, l], [G, G.l]]) orgu(Y("Tugla"), Y("Harc"), Z, { u0: 0.04, u1: w - 0.02, h0: h, h1: h + 0.055, boy: [1, 1.1], en: [0.2, 0.34], g: 0.006, kose: 0.012, oyn: 0.008, pah: 0.008, kal: [-0.05, -0.01], dip: -0.08, K: R.tugla, harc: R.duvHarc, ara: 0.24, r, delik: [] }), (h += 0.055); });
      // Tepedeki iri, yuvarlanmış taş
      const c = [(z0 + z1) / 2 + 0.06, 1.88], kaya = (m, y, ra, rb, rh, th) => { const q = rasgele(th), K = Array.from({ length: 9 * 15 }, () => 0.93 + q() * 0.12); ag(Y("Tas"), (i, j) => { const e = (j / 8 - 0.5) * PI, f = -((i % 14) / 14) * 2 * PI, k = K[j * 15 + (i % 14)], C = Math.cos(e), us = (v, s = 0.55) => Math.sign(v) * Math.abs(v) ** s; return V(m[0] + us(Math.sin(f)) * us(C, 0.6) * ra * k, m[1] + us(Math.cos(f)) * us(C, 0.6) * rb * k, y + us(Math.sin(e), 0.7) * rh * k); }, 14, 8, (i, j) => kar(R.harap[1], 0.62 + 0.32 * (j / 8)), (i, j) => [i * 0.05, j * 0.05]); }; kaya([c[0] + 0.1, 1.78], 2.06, 0.5, 0.27, 0.24, 3); kaya([c[0] - 0.4, 1.8], 1.98, 0.3, 0.24, 0.17, 5);
      for (const [a, b, h, q, H] of [[-2.25, 1.74, 2.3, 0.3, 0.3], [-2.75, 1.74, 2.26, 0.34, 0.3], [-3.1, 1.76, 2.1, 0.24, 0.24]]) cali(S, "mr", P(a, b), g + h, { R: q, H, n: 380, L: R.kuru, r, boy: 0.02, ic: kar(R.kuru[2], 0.5) }); for (let i = 0; i < (cep ? 20 : 90); i++) ot(Y("Ot"), V(-3.3 + r() * 1.4, 1.75 + r() * 0.35, 2.2 + r() * 0.12), 0.1 + r() * 0.22, r, R.kuru, 5); }
    // Sola çıkan basamaklar
    for (const [a, h] of [[-0.52, 0.15], [-0.95, 0.3], [-1.55, 0.45]]) for (let b = 1.78; b < 7.4; b += 1.4) S.kutu("mrDuz", P((a - 9) / 2, b + 0.7), t0, g - 0.1, a + 9, 1.392, h + 0.1, kar(sec(R.basamak), 0.95 + r() * 0.1), 0.6);
  }
  /* ---------- Sağdaki ahşap ev: mor sıvalı alt kat, öne taşan pembemsi beyaz üst katlar ---------- */
  function ev() {
    const H0 = 1.62, H1 = 4.2, H2 = 7.1, A = EV[0], B = EV[1], C = EV[2], M = hat(A, B), N = hat(B, C), al = (Z, del = []) => pano("mrSiva", Z, D4(0, Z.l, -0.7, H0 + 0.02), 0, R.evAlt, undefined, del), sf = (Z, x0, x1, h0, h1) => { pano("mrCam", Z, D4(x0, x1, h0, h1), -0.16); for (const [x, h, w, b] of [[(x0 + x1) / 2, h0 - 0.1, x1 - x0 + 0.24, 0.1], [(x0 + x1) / 2, h1, x1 - x0 + 0.24, 0.1], [x0 - 0.05, h0, 0.1, h1 - h0], [x1 + 0.05, h0, 0.1, h1 - h0]]) kutu("mrDuz", Z, x, h, w, b, -0.16, 0.05, R.evKir); };
    // Alt kat: mor sıva, küçük parmaklıklı pencere, eski ahşap kapı
    al(M, [D4(1.55, 2.35, 0.25, 1.4)]); sf(M, 1.55, 2.35, 0.25, 1.4); for (let i = 1; i < 7; i++) cubuk(S, "mrBoya", M(1.55 + i * 0.114, 0.25, 0.03), M(1.55 + i * 0.114, 1.4, 0.03), 0.008, R.demir, 4); pano("mrSiva", N, D4(0, N.l, -0.7, H1), 0, kar(R.evAlt, 1), undefined, [D4(0.75, 1.75, -0.35, 1.75), D4(0, N.l, 2.45, H1)]);
    pano("mrAhsap", N, D4(0.75, 1.75, -0.35, 1.75), -0.2, kar(R.evKapi, 0.45)); for (const [x, h, w, b, z] of [[0.68, -0.35, 0.2, 2.2, 0.07], [1.82, -0.35, 0.2, 2.2, 0.07], [1.25, 1.75, 1.36, 0.2, 0.07], [1.25, 1.95, 1.5, 0.14, 0.12]]) kutu("mrAhsap", N, x, h, w, b, -0.2, z, R.evKapi); for (let i = 1; i < 4; i++) cubuk(S, "mrBoya", N(0.75 + i * 0.25, -0.3, -0.12), N(0.75 + i * 0.25, 1.7, -0.12), 0.01, R.demir, 4); for (const Z of [hat(EV[4], A), hat(C, EV[3])]) al(Z);
    for (const Z of [M, N]) kutu("mrDuz", Z, Z.l / 2, -0.7, Z.l, 0.62, 0, 0.55, R.kaldirim[0], 0.7);
    // Üst katlar: türbe yanındaki uçta sokağa taşan çıkma, ikinci katta bir adım daha uzun
    const F = [6.6, 2.55], G = [7.88, 5.55], G2 = [8.32, 6.58], arka = [EV[3], [14, 0], [7.3, 0.55]], K1 = [F, G, [8.72, 5.35], [9.2, 11.3], ...arka], K2 = [F, G2, [8.86, 6.45], [9.2, 11.3], ...arka], kc = { c: R.ev, cer: R.evKir, sira: 0.17 }, pn = (l, m, w, h, b) => Array.from({ length: m }, (_, i) => [(l * (i + 0.5)) / m, h, w, b]);
    const yuz = (K, h0, h1, L) => K.forEach((a, i) => { const Z = hat(a, K[(i + 1) % K.length]), del = L[i] ? L[i](Z.l) : []; ahsapYuz(S, T, "mr", Z, 0, Z.l, h0, h1, del, kc); kutu("mrDuz", Z, Z.l / 2, h0 - 0.05, Z.l + 0.05, 0.11, 0, 0.05, kar(R.ev, 1.02)); if (!cep && i < 3 && h0 < 2) for (const [x, h, w, b] of del) { for (let j = 0; j <= 7; j++) cubuk(S, "mrBoya", Z(x - w / 2 + (j * w) / 7, h, 0.13), Z(x - w / 2 + (j * w) / 7, h + b, 0.13), 0.008, R.demir, 4); for (const y of [0.05, b - 0.05]) cubuk(S, "mrBoya", Z(x - w / 2, h + y, 0.14), Z(x + w / 2, h + y, 0.14), 0.01, R.demir, 4); } for (const x of [0.03, Z.l - 0.03]) kutu("mrDuz", Z, x, h0, 0.09, h1 - h0, 0, 0.035, kar(R.ev, 1.03)); });
    yuz(K1, H0, H1, [(l) => pn(l, 2, 0.8, 2.3, 1.45), (l) => pn(l, 1, 0.56, 2.3, 1.4), (l) => [[0.95, 2.45, 0.95, 1.4], [3.2, 2.45, 0.95, 1.4]], 0, 0, (l) => pn(l, 3, 0.8, 2.3, 1.4), (l) => pn(l, 1, 0.7, 2.3, 1.4)]); yuz(K2, H1, H2, [(l) => pn(l, 3, 0.75, 4.9, 1.5), 0, (l) => pn(l, 2, 0.9, 4.9, 1.5), 0, 0, (l) => pn(l, 3, 0.8, 4.9, 1.5), (l) => pn(l, 1, 0.7, 4.9, 1.5)]);
    const cc = (K) => pol(K); for (const [K, h] of [[K1, H0 - 0.05], [K2, H1 - 0.05]]) Y("Duz").duz(cc(K), null, g + h, kar(R.ev, 0.9), 4); silmeCok(Y("Duz"), cc(K2), g, [[0, H2 - 0.12, 0.85], [0.08, H2, 0.9], [0.5, H2 + 0.03, 0.8], [0.52, H2 + 0.14, 0.6]], R.ev); silmeCok(Y("Kiremit"), cc(K2), g, [[0.52, H2 + 0.14], [-2.2, H2 + 1.3]], R.cati, R.cati);
    for (const [x, e] of [[0.35, 0.85], [2.95, 0.85]]) { const p = M(x, 0.75, 0.03), q = M(x - 0.25, H0, e); cubuk(S, "mrAhsap", p, q, 0.06, kar(R.evAh, 0.95), 4); }
  }
  function sokak() {
    for (const [a0, a1, b0, b1] of [[-0.5, 10.4, -1.6, 3], [-9, -0.5, 1.6, 3], [-9, 10.4, 3, 13]]) { const n = b1 > 3 ? 14 : 1; for (let i = 0; i < n; i++) { const p = b0 + ((b1 - b0) * i) / n, q = b0 + ((b1 - b0) * (i + 1)) / n, k = [[a0, q], [a1, q], [a1, p], [a0, p]]; Y("Parke").dort(...k.reverse().map(([a, b]) => W(a, b, 0.004 + EGIM(b))), k.flatMap(([a, b]) => [a / 8, b / 8])); } }
    // Cephe dibinde alçak taş bordür; diplerinde otlar
    const B = [[-0.6, BP + 0.34], ...yay([-0.36, BP - 0.36], 0.7, 8, 90, 4), [0.36, 0.36], [A1 - 0.05, 0.34]]; for (let i = 1; i < B.length; i++) { const Z = hat(B[i - 1], B[i]), m = Math.max(1, Math.round(Z.l / 0.8)); for (let j = 0; j < m; j++) kutu("mrDuz", Z, ((j + 0.5) * Z.l) / m, -0.1, Z.l / m + 0.02, 0.2 + r() * 0.025, -0.4, 0, kar(sec(R.kaldirim), 0.95 + r() * 0.1), 0.7); }
    for (const [a, b, m] of [[0.16, 0.5, 26], [0.24, 1.2, 14], [5.4, 0.4, 16], [7.5, -0.7, 12]]) for (let i = 0; i < m; i++) ot(Y("Ot"), V(a + (r() - 0.5) * 0.3, b + (r() - 0.5) * 0.14, 0), 0.1 + r() * 0.2, r, R.ot, 5); const N = cep ? 60 : 300; for (let i = 0; i < N; i++) { const k = r(), a = k < 0.6 ? 0.3 + r() * 5.2 : k < 0.8 ? 5.4 + r() * 2.2 : 7.4 + r() * 5, b = k < 0.6 ? 0.36 + r() * 0.08 : k < 0.8 ? -0.42 + r() * 0.1 : BK + 0.1 + (a - 7.4) * 0.25 + r() * 0.3, s = Math.max(0, Math.sin(a * 5.1) * Math.sin(a * 2.3 + 1)); if (r() > s + 0.25) continue; ot(Y("Ot"), V(a, b, 0), 0.05 + r() ** 2 * 0.17, r, R.ot, 5); } for (const [a, b, q, H] of [[8.3, -1.1, 0.4, 0.3]]) cali(S, "mr", P(a, b), g, { R: q, H, n: 260, L: R.ot, r, boy: 0.018 });
  }
  o.yap = () => {
    const bos = (x, y) => { const [a, b] = ab(x, y); return a > -11 && a < 19 && b > -9 && b < 24; }; aralikAc(S, o, bos); bosalt(S, o, [[-11, 19, -9, 24]]);
    { const eski = S.serpistir; if (eski) S.serpistir = function (b) { const d = eski.call(this, b); d.agac.cinar = [...(d.agac.cinar || [])]; return d; }; } // sokağın solundaki uzun kavak
    cephe(); cikma(); govde(); izler(); S.kutu("mrHarc", P(0.002, 0.002), t0, g, 0.024, 0.024, HC + 0.04, kar(R.harc, 0.72)); /* iç köşenin derzi */ kapi(); sagDuvar(); solDuvar(); ev(); sokak();
  };
  // Sokağın solundaki sık yapraklı uzun kavak, dibindeki korkuluk; döşemedeki rögar kapağı ve bordür otları
  { const once = o.yap; o.yap = () => { once(); const A2 = sokakK(S, 522); agacKoy(S, [["cinar", P(-4.3, 3.0), 0.95, "kavak"], ["cinar", P(-4.15, 2.75), 0.86, "kavak"], ["cinar", P(-4.45, 2.8), 0.9, "kavak"], ["cinar", P(-4.2, 3.2), 0.8, "kavak"]]); A2.blok("duz", P(1.6, 5.2), t0, g + 0.004, 1.15, 0.8, 0.014, "#4a4742"); A2.blok("duz", P(1.6, 5.2), t0, g + 0.012, 1.02, 0.68, 0.01, "#35332f"); A2.yaprak(P, 260, (q) => [-3 + q() * 9, 0.5 + q() * 8], ["#b08a34", "#c9a548", "#8c6a2c", "#a8743a"], { boy: 0.05, z: g + 0.02 }); A2.otK(P, 60, (q) => [-0.6 + q() * 5.4, 0.12 + q() * 0.18], ["#5d7a35", "#8a8a4a"], { boy: [0.06, 0.2], z: g }); }; }
  return o;
}
