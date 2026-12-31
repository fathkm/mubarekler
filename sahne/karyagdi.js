// KARYAĞDI HATUN TÜRBESİ (Ankara, Ulus): bir sıra kesme taş, üç sıra tuğla örgülü sekizgen gövde, kurşun kubbe; çevresi mermer döşeli, meydandan alçak bir çukurdadır.
// Dayanak: Commons'taki yedi fotoğraf (Dosseman 2026, LoudHmen 2014, Nedim Ardoğa 2018; CC BY-SA 4.0), OpenStreetMap sınırı ve Ş. Akıncı'nın tezi (2008). Kamera fotoğraftan geri çözülüp ölçüler çıkarıldı (yüz eni 3,19 m).
// Yüzler k: 0 kapı (doğu), sonra saat yönünde güneydoğu, güney (mihrap, alt penceresi yok), güneybatı (Latin harfli levha), batı, kuzeybatı, kuzey, kuzeydoğu.
import * as THREE from "three";
import { renk, B } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { yum, kemerN } from "./bursa-ortak.js";
import { tasDuvar, profil, duzM, ag } from "./uc-kumbetler-orgu.js";
import { takim, dikis, kf } from "./tahir-zuhre-orgu.js";
import { khMalzeme, A, R } from "./karyagdi-doku.js";
import { khIc, khCanli } from "./karyagdi-ic.js";
import { cevre30, YES } from "./cevre30.js";
import { renkAyar } from "./renk31.js";

const PI = Math.PI, T8 = Math.tan(PI / 8), kar = (c, k) => c.map((v) => v * k), s2 = A.AP * T8;
export const PEN = { w: 0.95, h0: 1.26, h1: 2.66, W: 1.42 }, UST = { w: 0.62, h0: 4.0, y: 4.89, H: 0.31 }; // alt ve üst pencereler
export const ALT = [1, 3, 4, 5, 7], USTK = [1, 2, 3, 4, 5, 6, 7], AZ = (k) => PI / 2 + (k * PI) / 4;
// Kapının dolgun, ucu az sivri kemeri
const dolgun = (s) => 0.85 * Math.sqrt(Math.max(0, 1 - s ** 2.3)) + 0.15 * (1 - s), dkf = (W, H, y) => (u) => y + H * dolgun(Math.min(1, Math.abs(u) / W)), dkN = (W, H, y, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const f = Math.PI * (1 - i / n), c = Math.cos(f); return [W * c, y + H * dolgun(Math.abs(c))]; });
const CK = 5.55, AGIZ = 1.55; // çukurun iç teğet yarıçapı, merdiven ağzının yarı eni

export function karyagdi(S) {
  const kay = S.t?.kay || [1.5, -1.03], C = [kay[0] - 0.1, kay[1] - 0.03], mey = S.ham(...C) + 0.06, g = mey - A.DIP, r = rasgele(985), cep = !!S.cep, P = (a, b) => [C[0] + b, C[1] + a]; // a: kapıya bakana göre sağ (kuzey), b: kapıdan dışa (doğu)
  const W = (a, b, h) => [...P(a, b), g + h], ab = (x, y) => [y - C[1], x - C[0]], uzak = (a, b) => { let m = -99; for (let k = 0; k < 8; k++) { const t = (k * PI) / 4; m = Math.max(m, a * Math.sin(t) + b * Math.cos(t)); } return m; };
  const gb = [-Math.SQRT1_2, -Math.SQRT1_2], mer = (a, b) => { const q = a * gb[0] + b * gb[1], e = a * gb[1] - b * gb[0]; return [q, e]; }, NB = 5, BE = 0.34; // merdiven güneybatıda: q dışa, e yana
  const bas = (q) => Math.min(NB, Math.max(0, Math.floor((q - CK) / BE) + 1)) * (A.DIP / NB), RC = (n, k = 1) => Array.from({ length: 8 }, (_, i) => { const t = PI / 8 + (i * PI) / 4, e = n / Math.cos(PI / 8); return P(e * Math.sin(t) * k, e * Math.cos(t)); }).reverse();
  const yer = (x, y, h) => { const [a, b] = ab(x, y), m = uzak(a, b), [q, e] = mer(a, b); if (m < CK + 0.12 || (Math.abs(e) < AGIZ + 0.1 && q > 0 && q < CK + NB * BE)) return g - 0.12; const d = Math.hypot(a, b), k = yum(16, 34, d); return (mey - 0.025 + (m < CK + 1 || (Math.abs(e) < 2.9 && q > 0 && q < CK + NB * BE + 0.8) ? -0.3 : 0)) * (1 - k) + h * k; };
  const eng = []; let kat = g; const serbest = (x, y) => { const [a, b] = ab(x, y), m = uzak(a, b), [q, e] = mer(a, b); kat = mey;
    if (m > CK + 0.35 + (q > CK && Math.abs(e) < AGIZ ? 3 : 0)) return Math.abs(m - CK) < 0.7 ? false : undefined; if (q > CK - 0.1 && Math.abs(e) < AGIZ) { kat = g + bas(q); return Math.abs(e) < AGIZ - 0.3; } if (m > CK - 0.35) return false; kat = g; if (m > A.AP + 0.3) return Math.hypot(a - AG[0], b - AG[1]) > 0.7; kat = g + A.ICZ; if (b > A.IC - 0.35 && Math.abs(a) < 0.24) return true; return m < A.IC - 0.35 && !eng.some(([p, q2, s, t]) => a > p - 0.25 && a < q2 + 0.25 && b > s - 0.25 && b < t + 0.25); };
  const AG = [-2.8, -4.2]; // gövdenin dibindeki kesik gövdeli ağaç (a, b)
  const o = {
    A, C, g, mey, P, W, ab, uzak, eng, yer, serbest, get icKat() { return kat; }, T: (a, b) => P(a, b), merkez: C, yari: 6.4, on: [1, 0], tepe: 9.6, vakit: "sabah", hedefKay: [0, 0], icMerkez: C, yama: { m: C, y: 11 },
    dolu: [RC(A.AP)], engeller: [], sil: (b) => /karya/i.test(b.ad || "") || HAN(b), alan: [["mermerZ", RC(CK)], ["kaldirimZ", RC(15)]],
    agac: [["cinar", ...P(-12.5, 0.5), 0.85], ["cinar", ...P(-9.5, -7.5), 0.8], ["cam", ...P(-7.6, -9.8), 0.55], ["cinar", ...P(-15, 8), 0.8]],
    yayDar: [-14, 7], bakis: { u: [0.985, -0.17], e: 0.06, d: 13 }, yuru: [...P(-1.5, 12), ...P(0, 5)], icMalzeme: khMalzeme, icCanli: (K, sahne) => khCanli(o, S, K, sahne)
  };
  function HAN(b) { return b.d < 34 && b.d > 3 && b.m[1] > 4 && b.m[0] > -30 && b.m[0] < 30 && b.A > 30 && !b.tur; }
  o.ziyaret = () => [
    { yol: [W(-2.6, 14.5, 3.4), W(-1.2, 11.2, 2.6)], bak: W(0, 0, 3.9), ad: "Karyağdı Hatun Türbesi", yazi: "Karyağdı Hatun'un kim olduğu bilinmiyor. Onu tanıtan tek yazılı belge kapının üstündeki kitabedir. Türbe Ulus'ta, iş hanlarının arasındadır; çevresi meydandan alçakta kalır." },
    { yol: [W(-3.5, 11.5, 2.55), W(-6.6, 9.6, 2.55)], bak: W(0, 0, 4.6), ad: "Kar hasreti", yazi: "Halk arasında anlatılan rivayete göre hamile bir gelin ağustos sıcağında kar aşermiş, duası üzerine kar yağmış, karı yiyince hastalanıp vefat etmiş. Türbenin adı bu hikâyeye bağlanır." },
    { yol: [W(-6.6, 8.6, 2.5), W(-8.2, 3.2, 2.5)], bak: W(-2.6, 2.2, 3.3), ad: "Taş ve tuğla örgü", yazi: "Duvarlarda bir sıra kesme taş, üç sıra tuğla birbirini izler. Taşların arasına da dikine tuğla konmuştur. Üstte alçı şebekeli küçük pencereler, saçakta iki sıra dişli tuğla vardır." },
    { yol: [W(-9.8, -4.6, 2.6), W(-6.6, -6.4, 2.45)], bak: W(-2.6, -2.8, 2.9), ad: "Levha ve yaşlı ağaç", yazi: "Güneybatı penceresinin üstündeki levhada kitabenin Latin harfli okunuşu yazılıdır. Birkaç basamakla mermer döşeli çevreye inilir. Duvarın dibinde gövdesi budanmış yaşlı bir ağaç durur." },
    { yol: [W(-7.4, 1.5, 2.6), W(-5, 6.6, 2.6), W(-6.8, -5.0, 1.7), W(-4.7, 0, 1.68), W(-3.3, 3.5, 1.68), W(0.1, 5.1, 1.68)], bak: W(0, 3.7, 2.45), ad: "Kapı kitabesi", yazi: "Kitabe genç yaşta ölen nazik bir hanıma yakılmış ağıttır. Son mısrası hicrî 985 yılını (1577) verir. Modeldeki yazı, kitabenin yakın fotoğrafından iz sürülerek aktarılmıştır." },
    { yol: [W(0.1, 5.7, 2.25), W(0.1, 4.6, 1.75), W(0.12, 3.5, 1.68), W(0.95, 2.15, 1.66)], bak: W(-0.75, -1.0, 0.95), ad: "İçeride", yazi: "Kabrin çevresini yeşil atlasla kaplı, uçları üçgen alınlıklı bir korkuluk sarar. İçindeki siyah örtü sırma işlemelidir." },
    { yol: [W(1.5, 1.2, 1.75), W(1.55, 0.2, 1.75)], bak: W(-3.0, -0.35, 1.55), ad: "Mihrap yönü", yazi: "Güney duvarında siyah bir perde asılıdır, üstündeki çerçevede besmele yazar. Kaynaklara göre bu yönde küçük bir mihrap nişi vardır. Burada sessizce Fâtiha okunur." }
  ];
  o.insan = () => [[...P(-2.6, 4.75), g, P(0, 3.2), "dua", "hanim"], [...P(6.8, 7.4), mey, P(0, 3), "bagli", cep ? "ceketli" : "amca"], [...P(1.9, -1.4), g + A.ICZ, P(-0.4, -0.5), "dua", "genc", 1]];
  o.yap = () => { if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => Math.hypot(x - C[0], y - C[1]) > 13); govde(); kapi(); sacak(); kubbe(); cukur(); hanlar(); khIc(S, o); };
  const T = takim(S, "kh", { r, L: R.tug, dz: R.harc }), { Y, sec, kemer, pano, yanlar, kutu, izgara } = T, YZ = (k) => duzM(C, AZ(k), A.AP, g);

  /* ================= Almaşık örgü ================= */
  // Yarım metrelik takım: bir sıra taş (aralarında dik tuğla), üç sıra yatık tuğla
  function orgu(k, delik) {
    const M = YZ(k), kir = (u, h) => (1 - 0.2 * Math.exp(-h / 0.45)) * (1 - 0.12 * yum(4.9, 5.8, h)) * (0.95 + 0.08 * Math.sin(u * 2.3 + k * 1.7 + h)), tk = (z, u, h) => kar(sec(R.tas, z), (0.84 + z() * 0.32) * kir(u, h)), bk = (z, u, h) => kar(z() < 0.13 ? sec(R.tas, z) : sec(R.tug, z), (0.72 + z() * 0.3) * kir(u, h));
    tasDuvar(Y("Tas"), M, [0, 0.33], () => [-s2 - 0.012, s2 + 0.012], { r, en: [0.6, 1.1], g: 0.006, dd: 0.02, kal: () => 0.028, renk: (j, z) => kar(sec(R.kara, z), 0.8 + z() * 0.25), delik, derz: kar(R.harc, 0.6) });
    const dz = kar(R.harc, 0.88); let h = 0.34; for (let j = 0; h < A.SAC - 0.05; j++) {
      const kalan = A.SAC - h, tb = Math.min(0.225, kalan); // üç sıra tuğla
      tasDuvar(Y("Tug"), M, [0, 1, 2, 3].map((i) => h + (tb * i) / 3), () => [-s2, s2], { r, en: [0.2, 0.33], g: 0.0135, gu: 0.0095, dd: 0.028, derz: dz, delik, kal: () => (r() - 0.5) * 0.024, renk: (q, z, u, y) => bk(z, u, y) }); h += tb; if (h > A.SAC - 0.1) break;
      const t1 = Math.min(A.SAC, h + 0.27); let u = -s2, taslik = j % 2 === 0 || r() < 0.5; while (u < s2 - 0.01) { let w = taslik ? 0.22 + r() * 0.24 : 0.068; if (s2 - u - w < 0.13) w = s2 - u; const a = u, b = u + w, mi = taslik || w > 0.1; tasDuvar(Y(mi ? "Tas" : "Tug"), M, [h, t1], () => [a, b], { r, en: [w, w], g: 0.017, gu: 0.013, dd: 0.034, derz: dz, delik, kal: () => (r() - 0.35) * 0.034, renk: (q, z, x, y) => (mi ? tk(z, x, y) : bk(z, x, y)) }); u = b; taslik = !taslik; } h = t1;
    }
  }
  // Kemer taşları: koyu ve açık taş nöbetleşe
  const taslik = (M, x, w, H, y, e, d = 0.012, a = 0.15) => { kemer(M, x, w, H, y, e, { d, K: R.tas, ad: "Tas", a }); const q = kemerN(w + e, H + e, y, 30, x); profil(Y("Duz"), M, q, [[0, 0, 0.6], [0, 0.03, 1], [0.03, 0.03, 0.95], [0.035, 0, 0.55]], kar(R.tas[3], 0.95)); };
  function govde() {
    Y("Kara").duz(RC(A.AP - 0.3), null, g + 0.02, B);
    for (let k = 0; k < 8; k++) {
      const M = YZ(k), dl = []; if (k === 0) dl.push({ u0: -0.98, u1: 0.98, alt: -1, ust: dkf(0.98, 1.24, 2.41) });
      if (ALT.includes(k)) dl.push({ u0: -PEN.W / 2, u1: PEN.W / 2, alt: 1.0, ust: () => 2.88 }, { u0: -0.98, u1: 0.98, alt: 2.86, ust: kf(0.98, 1.0, 2.86) }); if (USTK.includes(k)) dl.push({ u0: -0.62, u1: 0.62, alt: 4.86, ust: kf(0.62, 0.62, 4.86) }, { u0: -UST.w / 2, u1: UST.w / 2, alt: UST.h0, ust: () => 4.88 });
      orgu(k, dl); if (ALT.includes(k)) altPencere(M, k); if (USTK.includes(k)) ustPencere(M, k);
    }
    for (let k = 0; k < 8; k++) { const M = YZ(k); for (const e of [-1, 1]) Y("Duz").dort(M(e * s2, 0, -0.02), M(e * (s2 + 0.004), 0, 0.001), M(e * (s2 + 0.004), A.SAC, 0.001), M(e * s2, A.SAC, -0.02), [0, 0, 0.02, 0, 0.02, 1.4, 0, 1.4], kar(R.harc, 0.7)); }
    // yeşil yön okları
    for (const [k, u, h] of [[1, -1.05, 1.55], [2, -1.25, 1.75], [2, -0.35, 1.78], [3, 1.3, 1.75]]) { const M = YZ(k), c = renk("#3c8a78"); pano("khBoya", M, [[u - 0.17, h - 0.025], [u + 0.04, h - 0.025], [u + 0.04, h - 0.07], [u + 0.18, h], [u + 0.04, h + 0.07], [u + 0.04, h + 0.025], [u - 0.17, h + 0.025]], 0.022, c); }
  }
  function altPencere(M, k) {
    const c = R.sove[k % 3], w = PEN.w / 2, W2 = PEN.W / 2, d = 0.02, pr = (x0, x1, h0, h1) => kutu("khDuz", M, (x0 + x1) / 2, h0, x1 - x0 - 0.006, h1 - h0 - 0.006, -0.34, d, kar(c, 0.9 + r() * 0.16)); pr(-W2, -w, 1.26, 2.66); pr(w, W2, 1.26, 2.66); pr(-W2, W2, 2.66, 2.88); pr(-W2, W2, 1.0, 1.26);
    // sağır sivri kemer ve tuğla aynası
    const f = kf(0.74, 0.74, 2.86), I = (u, h, z = 0) => M(u, h, z - 0.05), ters = (h) => { let a = 0, b = 0.74; for (let i = 0; i < 16; i++) { const m = (a + b) / 2; f(m) > h ? (a = m) : (b = m); } return Math.max(0.03, a); }, n = 8; tasDuvar(Y("Tug"), I, Array.from({ length: n + 1 }, (_, i) => 2.87 + (0.72 * i) / n), (h) => { const q = ters(h); return [-q, q]; }, { r, en: [0.19, 0.27], g: 0.012, gu: 0.01, dd: 0.012, derz: R.harc, renk: (j, z) => kar(sec(R.tug, z), 0.78 + z() * 0.25) });
    pano("khDuz", M, [[-0.74, 2.86], [0.74, 2.86], ...kemerN(0.74, 0.74, 2.86, 24).reverse()], -0.066, kar(R.harc, 0.85)); yanlar("khDuz", M, [[-0.74, 2.86], ...kemerN(0.74, 0.74, 2.86, 24), [0.74, 2.86]], 0.012, -0.066, kar(R.tas[1], 0.7)); taslik(M, 0, 0.74, 0.74, 2.86, 0.25, 0.035); profil(Y("Duz"), M, [[-0.99, 2.86], ...kemerN(0.99, 0.99, 2.861, cep ? 12 : 24), [0.99, 2.86]], [[0, 0, 0.45], [0, 0.055, 0.75], [0.035, 0.07, 1.02], [0.07, 0.045, 0.9], [0.08, 0, 0.5]], kar(R.tas[3], 0.95));
    // lokmalı demir, arkasında koyu kızıl doğrama
    izgara(M, -w, w, 1.26, 2.66, -0.07, { a: 0.135, b: 0.14, q: 0.0115, c: R.demir }); if (!cep) for (let i = 1; i < 7; i++) for (let j = 1; j < 10; j++) kutu("khDemir", M, -w + i * 0.1357, 1.26 + j * 0.14 - 0.017, 0.034, 0.034, -0.085, -0.045, R.demir); kutu("khDemir", M, 0, 2.2, 0.95, 0.05, -0.08, -0.04, R.demir);
    const ah = renk("#5a2a20"); for (const x of [-w + 0.05, 0, w - 0.05]) kutu("khAhsap", M, x, 1.26, 0.1, 1.4, -0.36, -0.29, ah); for (const h of [1.26, 1.58, 1.93, 2.26, 2.58]) kutu("khAhsap", M, 0, h, 0.95, 0.07, -0.355, -0.3, ah); kutu("khCam", M, 0, 1.2, 1.1, 1.52, -0.41, -0.4); // içerideki aydınlık cam dışarıdan görünmesin
    if (k === 3) { pano("khLevha", M, [[-0.52, 2.92], [0.52, 2.92], [0.52, 3.46], [-0.52, 3.46]], 0.03, B, (u, h) => [(u + 0.52) / 1.04, (h - 2.92) / 0.54]); }
    if (k === 1) for (const e of [-1, 1]) { const x = e * 0.42, n2 = 6; cubuk(S, "khDemir", M(x, 2.72, 0.05), M(x + 0.05 * e, 2.0, 0.09), 0.006, renk("#c9c4b8"), 4); ag(Y("Bayrak"), (i, j) => M(x + e * 0.02 + (j / 2) * 0.13 + 0.012 * Math.sin(i * 1.4), 2.7 - (i / n2) * 0.7 - j * 0.05, 0.06 + 0.02 * Math.sin(i * 1.1 + j * 2)), n2, 2, B, (i, j) => [i / n2, 1 - j / 2]); }
  }
  function ustPencere(M, k) { // alçı şebeke: altıgen dizilmiş yuvarlak gözler
    const w = UST.w / 2, d = -0.09, dis = [[-w, UST.h0], [w, UST.h0], ...kemerN(w, UST.H, UST.y, 16).reverse()], f = kf(w, UST.H, UST.y), H = [], a = 0.141, q = 0.054; for (let j = 0; j < 10; j++) for (let i = -2; i <= 2; i++) { const x = (i + (j & 1) * 0.5) * a, y = UST.h0 + 0.1 + j * a * 0.87; if (Math.abs(x) > w - q - 0.02 || y + q > f(Math.min(w, Math.abs(x) + q)) - 0.02) continue; H.push(Array.from({ length: 6 }, (_, z) => [x + q * Math.sin((z * PI) / 3), y + q * 1.1 * Math.cos((z * PI) / 3)])); }
    pano("khBoya", M, dis, d, R.beyaz, undefined, H); for (const p of H) yanlar("khBoya", M, [...p, p[0]], d, d - 0.05, kar(R.beyaz, 0.66)); pano("khCam", M, dis, d - 0.055, B); kutu("khKara", M, 0, 3.85, 1.34, 1.72, -0.21, -0.2); // gözlerin ardı
    yanlar("khDuz", M, [...dis, dis[0]], 0.012, d, kar(R.tas[1], 0.62)); pano("khDuz", M, [[-0.62, 4.86], ...kemerN(0.62, 0.62, 4.861, 24), [0.62, 4.86], [w, 4.86], ...kemerN(w, UST.H, UST.y, 16).reverse(), [-w, 4.86]], 0.002, kar(R.harc, 0.8)); taslik(M, 0, 0.33, 0.33, UST.y - 0.03, 0.27, 0.03, 0.13); profil(Y("Duz"), M, [[-0.61, UST.y - 0.03], ...kemerN(0.61, 0.61, UST.y - 0.029, cep ? 10 : 20), [0.61, UST.y - 0.03]], [[0, 0, 0.45], [0, 0.05, 0.75], [0.03, 0.06, 1.02], [0.055, 0, 0.5]], kar(R.tas[3], 0.95)); kutu("khTas", M, 0, UST.h0 - 0.13, 0.7, 0.13, -0.1, 0.012, R.tas[3]);
  }

  /* ================= Kapı ================= */
  function kapi() {
    const M = YZ(0), nd = -0.3, KZ = [[-0.98, 0], [-0.98, 2.41], ...dkN(0.98, 1.24, 2.41, 30), [0.98, 2.41], [0.98, 0]], i0 = 0.7, IK = dkN(i0, 0.88, 2.41, 80);
    // dilimli iç kenar: yan yana yarım yuvarlak kabarıklar
    const N = 17, dil = [], Z = [0]; for (let i = 1; i < IK.length; i++) Z.push(Z[i - 1] + Math.hypot(IK[i][0] - IK[i - 1][0], IK[i][1] - IK[i - 1][1])); const boy = Z.at(-1), at = (s) => { let i = 1; while (i < Z.length - 1 && Z[i] < s) i++; const k = (s - Z[i - 1]) / (Z[i] - Z[i - 1] || 1), p = IK[i - 1], q = IK[i]; return [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, q[1] - p[1], -(q[0] - p[0])]; };
    for (let j = 0; j < N; j++) for (let z = 0; z < 7; z++) { const t = z / 7, [x, y, nx, ny] = at((boy * (j + t)) / N), l = Math.hypot(nx, ny), e = 0.058 * Math.sin(PI * t) ** 0.7; dil.push([x + (nx / l) * e, y + (ny / l) * e]); } dil.push([i0, 2.41]);
    // kemer taşları: ortada kızıl kilit taşı
    const DS = dkN(0.96, 1.22, 2.41, 80), M9 = 9; for (let j = 0; j < M9; j++) { const a = Math.round((dil.length - 1) * (j / M9)), b = Math.round((dil.length - 1) * ((j + 1) / M9)), p = Math.round(80 * (j / M9)), q = Math.round(80 * ((j + 1) / M9)), c = j === 4 ? renk("#5a463c") : kar(R.tas[[3, 6, 2, 6, 0, 3, 6, 2, 3][j]], 1.0 + r() * 0.12), pol = [...dil.slice(a, b + 1), ...DS.slice(p, q + 1).reverse()], og = pol.reduce((s, v) => [s[0] + v[0] / pol.length, s[1] + v[1] / pol.length], [0, 0]); pano("khTas", M, pol.map(([x, y]) => [x + (og[0] - x) * 0.006, y + (og[1] - y) * 0.006]), 0.02, c); }
    pano("khDuz", M, [...dil, ...DS.slice().reverse()], 0.012, kar(R.harc, 0.7)); yanlar("khTas", M, dil.slice().reverse(), 0.02, nd, kar(R.tas[3], 0.82)); profil(Y("Duz"), M, KZ.slice(1, -1), [[-0.04, 0, 0.45], [-0.04, 0.08, 0.9], [0.0, 0.1, 1.05], [0.03, 0.07, 0.95], [0.04, 0, 0.5]], kar(R.tas[6], 0.9)); pano("khTas", M, Array.from({ length: 20 }, (_, i) => [0.075 * Math.cos((i / 20) * 2 * PI), 3.47 + 0.075 * Math.sin((i / 20) * 2 * PI)]), 0.03, renk("#5a453b"));
    // sövelerdeki iri taşlar
    for (const e of [-1, 1]) { let h = 0; for (const q of [0.52, 0.42, 0.5, 0.45, 0.52]) { kutu("khTas", M, e * 0.835, h, 0.27, q - 0.008, nd, 0.02, kar(sec(R.tas), 0.88 + r() * 0.2)); h += q; } }
    // iki yandaki oyma taş topuzlar
    for (const e of [-1, 1]) S.b("khTas").geo(new THREE.SphereGeometry(0.078, 14, 10), new THREE.Matrix4().makeTranslation(...((p) => [p[0], p[2], -p[1]])(M(e * 0.76, 3.52, 0.07))), kar(R.tas[6], 1.12), 0.5);
    const bs = (w, y, H, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const t = PI * (1 - i / n), c = Math.cos(t); return [w * Math.sign(c) * Math.abs(c) ** 0.8, y + H * Math.sin(t) ** 0.9]; });
    // ayna: pembe taş, kitabe, floresan lamba
    pano("khDuz", M, [[-i0 - 0.08, 0], [-0.6, 0], [-0.6, 1.78], ...bs(0.6, 1.78, 0.54), [0.6, 1.78], [0.6, 0], [i0 + 0.08, 0], [i0 + 0.08, 2.41], ...dkN(i0 + 0.08, 0.96, 2.41, 30).reverse(), [-i0 - 0.08, 2.41]], nd, R.sove[2]); for (const h of [2.46, 3.06]) kutu("khKara", M, 0, h, 1.3, 0.006, nd, nd + 0.002);
    kutu("khDuz", M, 0, 2.5, 1.17, 0.5, nd, nd + 0.025, kar(R.beyaz, 0.8)); pano("khKitabe", M, [[-0.565, 2.51], [0.565, 2.51], [0.565, 2.985], [-0.565, 2.985]], nd + 0.028, B, (u, h) => [(u + 0.565) / 1.13, (h - 2.51) / 0.475]); kutu("khBoya", M, 0.02, 3.07, 0.72, 0.16, nd, nd + 0.1, renk("#b9b184"));
    // yeşil boyalı basık kemerli kapı çerçevesi
    const IC = [[-0.46, 0.14], ...bs(0.46, 1.82, 0.25), [0.46, 0.14]]; pano("khBoya", M, [[-0.63, 0], [-0.63, 1.78], ...bs(0.63, 1.78, 0.58), [0.63, 1.78], [0.63, 0], [0.46, 0], ...IC.slice().reverse(), [-0.46, 0]], nd + 0.03, R.yesil); yanlar("khBoya", M, IC.slice().reverse(), nd + 0.03, -A.AP + A.IC, kar(R.yesil, 0.85)); yanlar("khBoya", M, [[-0.63, 0], [-0.63, 1.78], ...bs(0.63, 1.78, 0.58), [0.63, 1.78], [0.63, 0]].reverse(), nd + 0.03, nd, kar(R.yesil, 0.7));
    kutu("khMermer", M, 0, 0, 1.4, 0.14, -0.74, 0.12, kar(R.mermer, 0.82)); kutu("khBoya", M, -0.2, 2.16, 0.12, 0.09, nd + 0.03, nd + 0.045, renk("#262b33"));
    // dışa açılmış siyah demir kanatlar
    for (const e of [-1, 1]) { const m = M(e * 0.66, 0, nd + 0.06), a = e < 0 ? 0 : 0.62, d = M(e * 0.66 + e * Math.sin(a) * 0.62, 0, nd + 0.06 + Math.cos(a) * 0.62), l = Math.hypot(d[0] - m[0], d[1] - m[1]), G = (u, h, z = 0) => [m[0] + ((d[0] - m[0]) * u) / l - ((d[1] - m[1]) * z) / l, m[1] + ((d[1] - m[1]) * u) / l + ((d[0] - m[0]) * z) / l, g + h]; kutu("khDemir", G, 0.31, 0.16, 0.6, 2.2, -0.012, 0.012, renk("#17191a")); for (let i = 0; i < 5; i++) for (const z of [-0.02, 0.02]) kutu("khDemir", G, 0.04 + i * 0.135, 0.16, 0.025, 2.2, z - 0.008, z + 0.008, renk("#26292b")); for (let j = 0; j < 9; j++) kutu("khDemir", G, 0.31, 0.2 + j * 0.26, 0.6, 0.025, -0.03, 0.03, renk("#26292b")); }
    // sayaç kutusu, kablo, bilgi levhası
    kutu("khBoya", M, -1.18, 2.12, 0.29, 0.38, 0.01, 0.16, renk("#9d9a8c")); cubuk(S, "khDemir", M(-1.18, 2.5, 0.05), M(-1.22, 4.75, 0.03), 0.009, renk("#3a332e"), 4); cubuk(S, "khDemir", M(-1.03, 2.38, 0.04), M(-0.62, 2.4, 0.03), 0.008, renk("#b8b2a4"), 4); kutu("khBoya", M, -0.99 + 0.0, 1.36, 0.46, 0.36, 0.0, 0.035, renk("#127a5c")); pano("khTabela", M, [[-1.22, 1.36], [-0.76, 1.36], [-0.76, 1.72], [-1.22, 1.72]], 0.037, B, (u, h) => [(u + 1.22) / 0.46, (h - 1.36) / 0.36]);
  }

  /* ================= Saçak ve kubbe ================= */
  function sacak() { // iki sıra köşeli (dişli) tuğla, aralarında düz sıra
    for (let k = 0; k < 8; k++) { const M = YZ(k), e = (d) => (A.AP + d) * T8, sr = (h0, h1, d) => { const w = e(d); Y("Tug").dort(M(-w, h0, d), M(w, h0, d), M(w, h1, d), M(-w, h1, d), [0, 0, w / 2, 0, w / 2, 0.02, 0, 0.02], kar(R.tas[3], 0.85)); Y("Tug").dort(M(-e(0), h0, 0), M(e(0), h0, 0), M(w, h0, d), M(-w, h0, d), [0, 0, w / 2, 0, w / 2, 0.05, 0, 0.05], kar(R.tas[1], 0.5)); };
      let h = A.SAC - 0.02; for (const [d0, d1] of [[0.03, 0.14], [0.15, 0.27]]) { sr(h, h + 0.045, d0); h += 0.045; const n = 24, w = e(d0), p = (2 * w) / n; for (let i = 0; i < n; i++) { const x = -w + i * p, c = kar(sec(R.tug), 0.55 + r() * 0.35), V = [[x, d0], [x + p / 2, d1], [x + p, d0]]; for (let z = 0; z < 2; z++) Y("Tug").dort(M(V[z][0], h, V[z][1]), M(V[z + 1][0], h, V[z + 1][1]), M(V[z + 1][0], h + 0.075, V[z + 1][1]), M(V[z][0], h + 0.075, V[z][1]), [0, 0, 0.03, 0, 0.03, 0.02, 0, 0.02], c); Y("Tug").dort(M(V[0][0], h, d0), M(V[2][0], h, d0), M(V[1][0], h, d1), M(V[1][0], h, d1), [0, 0, 0.03, 0, 0.03, 0.02, 0, 0.02], kar(c, 0.6)); } h += 0.075; sr(h, h + 0.03, d1); h += 0.03; }
      // kurşun alın
      const w = e(0.34), v = e(0.0); Y("Kursun").dort(M(-w, h, 0.34), M(w, h, 0.34), M(w, h + 0.07, 0.34), M(-w, h + 0.07, 0.34), [0, 0, w / 2, 0, w / 2, 0.02, 0, 0.02], kar(R.kursun, 0.62)); Y("Kursun").dort(M(-v, h, 0), M(v, h, 0), M(w, h, 0.34), M(-w, h, 0.34), [0, 0, w / 2, 0, w / 2, 0.06, 0, 0.06], kar(R.kursun, 0.4)); o.kot = h + 0.07; }
  }
  // Etekte sekizgen, yukarıda yuvarlak: kurşun yüzey içbükey bir etekle kubbeye bağlanır
  function kubbe() {
    const N = cep ? 96 : 192, h0 = o.kot, H = A.KUB, m = cep ? 16 : 28, kes = [[1, 0], [0.945, 0.05], [0.885, 0.13], [0.83, 0.24], [0.78, 0.39]], R0 = A.AP + 0.34, RT = R0 * 0.78;
    const pr = (q) => { if (q < 0.25) { const x = (q / 0.25) * 4, i = Math.min(3, Math.floor(x)), t = x - i, a = kes[i], b = kes[i + 1]; return [a[0] + (b[0] - a[0]) * t, h0 + a[1] + (b[1] - a[1]) * t]; } const t0 = 0.56, t = t0 + ((q - 0.25) / 0.75) * (PI / 2 - t0) * 0.985, y1 = h0 + 0.39; return [(0.78 * Math.cos(t)) / Math.cos(t0), y1 + ((H - y1) * (Math.sin(t) - Math.sin(t0))) / (1 - Math.sin(t0))]; };
    const nk = (f, q) => { const [k, h] = pr(q), w = (((f % (PI / 4)) + PI / 4 + PI / 8) % (PI / 4)) - PI / 8, sek = 1 / Math.cos(w), y = yum(0, 0.27, q), R1 = k * R0 * (sek * (1 - y) + y * 1.02); return [C[0] + Math.cos(f) * R1, C[1] + Math.sin(f) * R1, g + h]; };
    ag(Y("Kursun"), (i, j) => nk((i / N) * 2 * PI, j / m), N, m, (i, j) => kar(R.kursun, 0.86 + 0.1 * Math.sin(i * 0.9) * Math.sin(i * 0.37 + 1) + 0.1 * (j / m)), (i, j) => [(i / N) * 6, (j / m) * 1.2]);
    const n = 32, J = cep ? 10 : 18; for (let i = 0; i < n; i++) { const f = ((i + 0.5) / n) * 2 * PI, son = i % 2 ? 0.74 : 0.97; let p = null; for (let j = 0; j <= J; j++) { const q = nk(f, (j / J) * son); q[2] += 0.012; if (p) cubuk(S, "khKursun", p, q, 0.03, kar(R.kursun, 1.12), 5); p = q; } }
    for (const t of [0.3, 0.68]) for (let i = 0; i < N; i += 2) { const p = nk((i / N) * 2 * PI, t), q = nk(((i + 2) / N) * 2 * PI, t); p[2] += 0.004; q[2] += 0.004; cubuk(S, "khKursun", p, q, 0.011, kar(R.kursun, 0.8), 4); } // yatay ek yerleri
    { const y = g + H, a = (L, n2 = 18) => S.torna("khPirinc", C, L.map(([q, h]) => [q * 1.06, y + h * 1.17]), n2, R.alem); a([[0.24, -0.06], [0.23, 0.02], [0.19, 0.13], [0.1, 0.21], [0.045, 0.24]]); a([[0.045, 0.24], [0.05, 0.27], [0.11, 0.32], [0.125, 0.38], [0.1, 0.44], [0.04, 0.48], [0.035, 0.52], [0.075, 0.57], [0.08, 0.61], [0.03, 0.67], [0.022, 0.76], [0.04, 0.79], [0.018, 0.83]]); S.b("khPirinc").geo(new THREE.TorusGeometry(0.085, 0.014, 7, 22, 4.9), new THREE.Matrix4().makeTranslation(C[0], y + 1.07, -C[1]).multiply(new THREE.Matrix4().makeRotationY(PI / 2)).multiply(new THREE.Matrix4().makeRotationZ(PI / 2 + 0.7)), R.alem); }
  }

  /* ================= Çukur, korkuluk, meydan ================= */
  function cukur() {
    // mermer döşeme: kareler
    const kr = 0.46; for (let i = -13; i < 13; i++) for (let j = -13; j < 13; j++) { const a = (i + 0.5) * kr, b = (j + 0.5) * kr, m = uzak(a, b); if (m > CK + 0.05 || m < A.AP - 0.3 || Math.hypot(a - AG[0], b - AG[1]) < 0.42) continue; S.kutu("khMermer", P(a, b), [1, 0], g - 0.06, kr - 0.006, kr - 0.006, 0.06 + r() * 0.002, kar(R.mermer, 0.86 + r() * 0.12), 0.8); } S.b("khDuz").duz(RC(CK + 0.1), null, g - 0.012, kar(R.harc, 0.8));
    // çevre duvarı, harpuşta, korkuluk; güneybatıda ağız
    const uc = (k) => { const M = duzM(C, AZ(k), CK, g), e = CK * T8; return [M, e]; }, DR = renk("#6d5148"), HP = renk("#8a7a72");
    for (let k = 0; k < 8; k++) { const [M, e] = uc(k), par = k === 3 ? [[-e, -AGIZ], [AGIZ, e]] : [[-e, e]]; for (const [p, q] of par) { if (q - p < 0.1) continue; kutu("khDuz", M, (p + q) / 2, -0.1, q - p + 0.1, A.DIP + 0.1, 0, 0.22, kar(DR, 0.95 + r() * 0.1)); kutu("khTas", M, (p + q) / 2, A.DIP - 0.02, q - p + 0.18, 0.12, -0.05, 0.34, HP); korkuluk(M, p + 0.06, q - 0.06, A.DIP + 0.1); } }
    { const M = duzM(C, AZ(3), CK, g), L = NB * BE; for (let i = 0; i < NB; i++) { kutu("khTas", M, 0, -0.1, 2 * AGIZ, ((i + 1) * A.DIP) / NB + 0.1, i * BE, (i + 1) * BE + 0.04, kar(HP, 0.95 + r() * 0.12)); }
      for (const e of [-1, 1]) { const Z = (u, h, d = 0) => M(e * (AGIZ + 0.05) + (e * d), h, u); kutu("khDuz", M, e * (AGIZ + 0.11), -0.1, 0.22, A.DIP + 0.1, -0.05, L + 0.1, DR); kutu("khTas", M, e * (AGIZ + 0.11), A.DIP - 0.02, 0.36, 0.12, -0.05, L + 0.2, HP); korkuluk(Z, 0.1, L + 0.05, A.DIP + 0.1); } }
    // meydan döşemesi: çukurun çevresinde taş sıraları, aralarında ot
    const t1 = 9.6; for (let i = -Math.ceil(t1 / 0.32); i < t1 / 0.32; i++) { const b = (i + 0.5) * 0.32; let a = -t1 - r() * 0.5; while (a < t1) { const w = 0.5 + r() * 0.5, m = a + w / 2, z = uzak(m, b), [q, e] = mer(m, b); a += w; if (z < CK + 0.34 + w * 0.42 || z > t1 || Math.hypot(m, b) > t1 + 0.3 || (Math.abs(e) < AGIZ + 0.5 && q > 0 && q < CK + NB * BE + 0.35)) continue; if (m > 5.2 && b < -1) continue; S.kutu("khTas", P(m, b), [0, 1], mey - 0.12, w - 0.012, 0.306, 0.12 + r() * 0.012, kar(renk(sec(["#9b8d86", "#a4968e", "#8f827c", "#978983"])), 0.9 + r() * 0.18), 0.8); } }
    // boş kalan kenarlar düz taş: ağız ve duvar dibi
    for (let k = 0; k < 8; k++) { if (k === 3) continue; const M = duzM(C, AZ(k), CK, g), e = CK * T8; Y("Tas").dort(M(-e - 0.1, A.DIP - 0.002, 0.3), M(e + 0.1, A.DIP - 0.002, 0.3), M(e + 0.4, A.DIP - 0.002, 1.05), M(-e - 0.4, A.DIP - 0.002, 1.05), [0, 0, 1, 0, 1, 0.2, 0, 0.2], renk("#8b7e77")); }
    { const M = duzM(C, AZ(3), CK, g), L = NB * BE; for (const e of [-1, 1]) Y("Tas").dort(M(e * (AGIZ + 0.15), A.DIP - 0.002, 0.2), M(e * 3.0, A.DIP - 0.002, 0.2), M(e * 3.0, A.DIP - 0.002, L + 1), M(e * (AGIZ + 0.15), A.DIP - 0.002, L + 1), [0, 0, 0.4, 0, 0.4, 0.6, 0, 0.6], renk("#8b7e77")); Y("Tas").dort(M(-AGIZ - 0.2, A.DIP - 0.003, L), M(AGIZ + 0.2, A.DIP - 0.003, L), M(AGIZ + 0.2, A.DIP - 0.003, L + 1), M(-AGIZ - 0.2, A.DIP - 0.003, L + 1), [0, 0, 0.8, 0, 0.8, 0.25, 0, 0.25], renk("#8b7e77")); }
    // iki beton saksı
    for (const [a, b] of [[1.1, 6.75], [4.6, 6.2]]) { S.kutu("khDuz", P(a, b), [0, 1], mey - 0.02, 0.95, 0.42, 0.36, renk("#b9b2a4")); S.kutu("khKara", P(a, b), [0, 1], mey + 0.3, 0.85, 0.32, 0.05); const L = ["#47602f", "#587338", "#3c5229"].map((c) => renk(c)); for (let i = 0; i < (cep ? 70 : 190); i++) { const f = r() * 6.28, q = Math.sqrt(r()) * 0.34, h = 0.36 + r() * 0.75, p = P(a + q * Math.cos(f), b + q * Math.sin(f) * 0.8), s = 0.05 + r() * 0.05, t = r() * 6.28, z = (r() - 0.5) * 0.1; Y("Boya").dort([p[0] - s * Math.cos(t), p[1] - s * Math.sin(t), mey + h - z], [p[0], p[1], mey + h - s], [p[0] + s * Math.cos(t), p[1] + s * Math.sin(t), mey + h + z], [p[0], p[1], mey + h + s], [0, 0, 1, 0, 1, 1, 0, 1], kar(sec(L), 0.7 + r() * 0.6)); } cubuk(S, "khAhsap", [...P(a, b), mey + 0.3], [...P(a + 0.05, b), mey + 1.0], 0.02, renk("#5a4634"), 5); }
    // yaşlı ağaç: boğumlu kalın gövde, budanmış iki ana dal, ince sürgünler
    { const p = P(...AG), n = cep ? 18 : 30, m = cep ? 12 : 24, kb = renk("#7f6d5c"), boru = (Q, rf, N, bg) => ag(Y("Kabuk"), (i, j) => { const f = (i / N) * 2 * PI, c = Q[j], q = rf(j / (Q.length - 1)) * (1 + 0.07 * Math.sin(f * 5 + j * 0.5) + 0.05 * Math.sin(f * 9 - j * 0.8) + bg * Math.sin(j * 1.9 + f)); return [c[0] + Math.cos(f) * q, c[1] + Math.sin(f) * q, c[2]]; }, N, Q.length - 1, (i, j) => kar(kb, 0.72 + 0.36 * Math.abs(Math.sin(i * 1.9 + j * 0.25))), (i, j) => [(i / N) * 1.6, j * 0.12]);
      boru(Array.from({ length: m + 1 }, (_, j) => [p[0] + 0.05 * Math.sin(j * 0.3), p[1], g - 0.05 + (2.55 * j) / m]), (k) => (0.3 + 0.27 * Math.exp(-k * 9) + 0.08 * yum(0.6, 0.85, k)) * Math.sqrt(1 - 0.97 * yum(0.86, 1, k)), n, 0.05); const uc = [];
      for (const [dx, dy, h, q, s] of [[-0.75, 0.35, 6.3, 0.23, 1], [0.15, -0.95, 7.2, 0.25, 2], [-0.35, -0.5, 5.2, 0.13, 3]]) { const N2 = 14, L = Array.from({ length: N2 + 1 }, (_, j) => { const t = j / N2; return [p[0] + dx * (t ** 0.8) + 0.13 * Math.sin(t * 6 + s * 2), p[1] + dy * (t ** 0.9) + 0.1 * Math.cos(t * 5 + s), g + 1.75 + (h - 1.75) * t]; }); boru(L, (k) => q * (1.12 - 0.42 * k + 0.12 * Math.sin(k * 15 + s)), cep ? 10 : 16, 0.06); for (const j of [6, 9, 11, 13, 14]) uc.push(L[j]); S.b("khKabuk").geo(new THREE.SphereGeometry(q * 0.78, 9, 7), new THREE.Matrix4().makeTranslation(L[N2][0], L[N2][2], -L[N2][1]), kb); }
      for (let z = 0; z < (cep ? 50 : 150); z++) { let a0 = sec(uc), f = r() * 6.28, ek = 0.35 + r() * 0.7, q = 0.014 + r() * 0.01; for (let y = 0; y < 5; y++) { const l = 0.3 + r() * 0.24, v = [a0[0] + Math.cos(f) * l * Math.cos(ek), a0[1] + Math.sin(f) * l * Math.cos(ek), a0[2] + l * Math.sin(ek)]; if (uzak(...ab(v[0], v[1])) < A.AP + 0.4 && v[2] < mey + 7.6) break; cubuk(S, "khKabuk", a0, v, q, kar(renk("#7a6c5c"), 0.8 + r() * 0.3), 3); a0 = v; f += (r() - 0.5) * 0.7; ek += (r() - 0.45) * 0.4; q *= 0.75; } } }
  }
  // Baklava desenli siyah demir korkuluk
  function korkuluk(M, p, q, h0) {
    const n = Math.max(1, Math.round((q - p) / 1.0)), w = (q - p) / n, H = 0.82, c = R.demir, d = 0.12, Q = (a, b, e = 0.017) => cubuk(S, "khDemir", M(a[0], h0 + a[1], d), M(b[0], h0 + b[1], d), e, c, 4); Q([p, H], [q, H], 0.022); Q([p, 0.1], [q, 0.1]);
    for (let i = 0; i <= n; i++) Q([p + i * w, -0.05], [p + i * w, H], 0.022); for (let i = 0; i < n; i++) { const x = p + (i + 0.5) * w, y = 0.46, a = Math.min(0.23, w * 0.3), b = 0.27, V = [[x - a, y], [x, y + b], [x + a, y], [x, y - b]]; for (let j = 0; j < 4; j++) Q(V[j], V[(j + 1) % 4]); Q([p + i * w, y], [x - a, y], 0.013); Q([x + a, y], [p + (i + 1) * w, y], 0.013); Q([x, y + b], [x, H], 0.013); Q([x, y - b], [x, 0.1], 0.013); }
  }
  /* ================= Çevredeki iş hanları ================= */
  // Fotoğrafta görünen dikey nervürlü kahverengi yüzler; kat sayısı fotoğraftan sayıldı, arka yüzler tahmin
  function hanlar() {
    const yap = (p, kat, zem = 3.6, kh2 = 3.05, c = renk("#a58264")) => { let al = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; al += a[0] * b[1] - b[0] * a[1]; } const L = al < 0 ? p.slice().reverse() : p, H = zem + kat * kh2, y0 = mey - 0.05;
      L.forEach((a, i) => { const b = L[(i + 1) % L.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 0.4) return; const d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n = [d[1], -d[0]], M = (u, h, z = 0) => [a[0] + d[0] * u + n[0] * z, a[1] + d[1] * u + n[1] * z, y0 + h], yak = Math.hypot((a[0] + b[0]) / 2 - C[0], (a[1] + b[1]) / 2 - C[1]) < 40;
        Y("Duz").dort(M(0, zem - 0.5), M(l, zem - 0.5), M(l, H + 0.9), M(0, H + 0.9), [0, 0, l / 4, 0, l / 4, H / 4, 0, H / 4], kar(c, 0.72)); Y("Cam").dort(M(0, 0, -0.25), M(l, 0, -0.25), M(l, zem - 0.5, -0.25), M(0, zem - 0.5, -0.25), [0, 0, 1, 0, 1, 1, 0, 1]); Y("Duz").dort(M(0, zem - 0.5, -0.25), M(l, zem - 0.5, -0.25), M(l, zem - 0.5, 0), M(0, zem - 0.5, 0), [0, 0, 1, 0, 1, 0.1, 0, 0.1], kar(c, 0.4));
        const m = Math.max(1, Math.round(l / 1.15)); for (let k = 0; k < kat; k++) { const h = zem + k * kh2 + 0.75; Y("Cam").dort(M(0.2, h, 0.02), M(l - 0.2, h, 0.02), M(l - 0.2, h + 1.7, 0.02), M(0.2, h + 1.7, 0.02), [0, 0, 1, 0, 1, 1, 0, 1]); if (yak) kutu("khBoya", M, l / 2, h + 0.82, l - 0.4, 0.06, 0.02, 0.05, renk("#4a4540")); }
        if (yak) for (let j = 0; j <= m; j++) kutu("khDuz", M, Math.min(l - 0.12, Math.max(0.12, (j * l) / m)), zem - 0.5, 0.24, H - zem + 1.4, 0, 0.36, kar(c, 0.96 + (j % 2) * 0.09)); kutu("khDuz", M, l / 2, H + 0.5, l, 0.5, 0, 0.42, kar(c, 0.9));
        if (yak) { const s = Math.max(1, Math.round(l / 4.6)); for (let j = 0; j < s; j++) { const x0 = (j * l) / s, w = l / s; kutu("khDuz", M, x0 + 0.2, 0, 0.4, zem - 0.5, -0.25, 0.05, kar(c, 0.8)); kutu("khBoya", M, x0 + w / 2 + 0.2, zem - 1.05, w - 0.5, 0.62, -0.2, 0.12, renk(["#d9661f", "#e8e4da", "#2a2c30", "#d8a91c", "#b32a24"][(j + i * 2) % 5])); } } });
      S.b("khDuz").duz(L, null, y0 + H + 0.3, renk("#7d766e")); };
    const V = o.hanP || []; V.sort((a, b) => a.d - b.d); V.forEach((b) => yap(b.p, b.A < 60 ? 1 : 7 - (b.d > 22 ? 1 : 0)));
  }
  const sl = o.sil; o.sil = (b) => { const e = sl(b); if (e && HAN(b)) (o.hanP ||= []).push(b); return e; }; if (S.t) o.hanP = [];
  // Çevre (30. tur): yalnız fotoğraflarda görülen parçalar
  renkAyar(o, { khDuz: [0.86, 1.05, 1.3] }); // 31. tur: fotoğraftan ölçülen renk
  return cevre30(S, o, (A) => {
    // Önündeki taş döşemenin derzlerinden çıkan ot, siyah demir banklar ve gür saksılar
    for (const [x, y] of [[9.0, -1.4], [9.8, 0.6], [10.6, -3.0], [9.4, 2.2], [10.2, -5.2], [11.2, 1.4], [8.8, -3.8], [11.0, -0.6]]) A.kilic([x, y], { H: 0.11, n: 12 }); for (const [x, y] of [[8.7, 4.6], [8.0, -8.2]]) A.bank([x, y], [-0.16, 0.99], { L: 1.7, ayak: "demir", c: "#1f2223", sirt: [-1, -0.16] }); A.dokuk([10, -1], 3, 120);
  });
}
