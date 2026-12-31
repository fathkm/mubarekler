// MİRİMİRAN MEHMED AĞA TÜRBESİ (Eyüpsultan, 1589): on iki kenarlı kesme taş gövde, bir pencereli bir sağır yüz, köşelerde ince ayaklar, batıda mermer sütunlu giriş; içeride iki yeşil sanduka, demir halkalı avize, renkli camlar.
// Dayanak: Commons'taki on serbest fotoğraf (Dosseman 2015, Canercangul 2008 ve 2025, Karakalem 2026) ve türbe içindeki tanıtma levhası. Ölçüler üç dış fotoğrafın birlikte perspektif çözümünden, taban OpenStreetMap'ten.
// Tahminler: kurşun örtünün üstü (hiçbir fotoğrafta tam görünmüyor), doğu yüzleri, revakın kuzey köşesinin santimleri. Kapı üstündeki kitabe okunarak doğrulanamadığı için bezeme çizildi.
// Yerel eksen: x doğu, y kuzey; (0, 0) türbenin ortası.
import { rasgele } from "./dokular.js";
import { yum } from "./bursa-ortak.js";
import { cokgenP } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { duzM, ag, ot } from "./uc-kumbetler-orgu.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { ayikla } from "./fatma-hanim-ortak.js";
import { PI, kar, profil, yayF, yayN, aralikAc } from "./cimcime-ortak.js";
import { sivF, sivN } from "./ahmed-gazi-becin-ortak.js";
import { orgu, dik, kemB, eskime, silmeCok, kubbe, kemerDolgu } from "./surici-orgu.js";
import { D4, cerceve, altPencere, silK, cevre, mukarnasBas } from "./pasa-ortak.js";
import { yuvarPetek, kapaF } from "./pasa-petek-ortak.js";
import { hazireTas } from "./hazire-tas-ortak.js";
import { mezarlar, telCit, yonV } from "./dort-turbe-ortak.js";
import { mrmMalzeme, R } from "./mirimiran-doku.js";
import { icKur, mrmCanli } from "./mirimiran-ic.js";
import { cevre30, YES } from "./cevre30.js";

export const RK = 4.59, A = RK * Math.cos(PI / 12), HB = A * Math.tan(PI / 12), H = 7.0, AZ = 272.8, F = 0.36, SE = 0.36; // köşe yarıçapı, yüz uzaklığı, yarım yüz, silme altı, kapı yönü, iç döşeme, revak döşemesi
const X1 = 2.84, PW = 2.12, KH = 3.01; // revakın boyu, yarım eni, sütun üstü
export function mirimiran(S) {
  const C = [0, 0], g = S.ham(-1, -6) + 0.03, W = (x, y, h) => [x, y, g + h], r = rasgele(1589), cep = !!S.cep, GOV = cokgenP(C, RK, 12, ((90 - AZ + 15) * PI) / 180), nd = yonV(AZ), td = [-nd[1], nd[0]], Pk = (a, v) => [nd[0] * (A + a) + td[0] * v, nd[1] * (A + a) + td[1] * v], ab = (x, y) => [x * nd[0] + y * nd[1] - A, x * td[0] + y * td[1]]; // v: kapıya bakanın sağı (güney)
  const DU = [[-9.9, -5.6], [-10.6, 0], [-11.4, 4.6], [-12.4, 11]], dx = (y) => { for (let i = 1; i < DU.length; i++) if (y <= DU[i][1]) { const a = DU[i - 1], b = DU[i]; return a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]); } return -12.4; }, CIT = [[-3.95, -3.35], [-9.9, -5.45]];
  const yer = (x, y, h) => { const d = Math.hypot(Math.max(0, -10 - x, x - 14), Math.max(0, -16 - y, y - 13)), ar = x < dx(y) - 0.25 && y > -5 ? 0.85 * yum(0, 0.3, dx(y) - 0.25 - x) : 0, z = g - 0.04; return z + ar * (1 - yum(0, 9, d)) + (h - z) * yum(0, 9, d); };
  const o = {
    C, g, W, F, T: (x, y) => [x, y], merkez: [-0.8, 0], yari: 7, on: yonV(172), tepe: 11.5, vakit: "ogle", hedefKay: [0, 0], engeller: [], insanOto: 0, icKat: g + F, icMerkez: [0, 0], icMalzeme: () => mrmMalzeme(S.cep), icCanli: (K, s) => mrmCanli(o, S, K, s), yama: { m: [-1.5, 0], y: 18 }, yayDar: [-12, 7], yer, nd, td,
    serbest: (x, y) => { const q = Math.hypot(x, y), [a, v] = ab(x, y); if (q < 3.1) return !(q < 2.5); if (Math.abs(v) < 0.34 && a > -1.6 && a < 3.6) return true; if (q < 5) return false; if (a > -0.3 && a < X1 + 0.2 && Math.abs(v) < PW + 0.2) return false; if (Math.abs(x - dx(y)) < 0.6 && y > -5.4 && y < 12) return false; if (x < dx(y) && y > -5 && y < 12) return false; return undefined; },
    dolu: [GOV, [Pk(-0.3, -PW), Pk(X1, -PW), Pk(X1, PW), Pk(-0.3, PW)], [[-9.6, -5.6], [-10.3, 0], [-11.1, 4.6], [-11.6, 4.6], [-10.9, 0], [-10.2, -5.6]]], sil: (b) => { const [x, y] = b.m; return Math.hypot(x, y) < 6 || b.p.some(([p, q]) => Math.hypot(p, q) < 5.4 || (p > -8 && p < 4 && q > -13 && q < -3)); },
    alan: [["tasZ", [[-9, -16], [13, -16], [13, 1], [4, 2], [-4, -4], [-9, -5]]], ["tasZ", [[-9.8, -5.5], [4, -4], [5, 9], [-12, 10]]], ["cim", [[-10.2, -5.6], [-10.9, 0], [-11.6, 5], [-12.6, 11], [-22, 11], [-20, -5]]]],
    agac: [["servi", -14, 6.5, 1.05], ["servi", -16.5, 2.5, 1.1], ["servi", -12.8, 9.8, 0.95], ["cinar", -13.6, -1.6, 0.9], ["cinar", -18, -3, 1.0], ["cam", 8.6, 6.2, 0.85], ["servi", 11.5, 7.4, 1.0], ["servi", 6.4, 11.5, 1.05], ["cam", 13.6, 10.4, 0.9], ["servi", 9.6, 12.6, 1.1], ["cam", -8.2, 13.2, 0.62]], yuru: [3, -15.5, 0, 0]
  };
  o.bakisSec = () => { const dikey = globalThis.innerWidth < globalThis.innerHeight * 0.8; o.bakis = { u: yonV(dikey ? 182 : 186), e: dikey ? 0.16 : 0.09, d: dikey ? 27 : 17.5 }; }; o.bakisSec();
  const ka = (a, v, h) => W(...Pk(a, v), h);
  o.ziyaret = () => [
    { yol: [W(-1.4, -13.2, 2.1), W(-0.6, -12.2, 1.9)], bak: W(-1, 0, 4.1), ad: "Mirimiran Mehmed Ağa Türbesi", yazi: "Rumeli beylerbeyliğinden vezirliğe yükselen Mehmed Ağa’nın, 1589 tarihli türbesidir. Kesme taştan, on iki kenarlıdır; köşelerini ince ayaklar tutar. Kurşun örtünün üstü fotoğraflarda görünmediği için yaklaşık çizildi." },
    { yol: [W(1.9, -8.4, 1.75), W(2.1, -7.4, 1.7)], bak: W(1.2, -4.2, 3.3), ad: "Pencereli ve sağır yüzler", yazi: "Yüzler bir pencereli, bir sağır sıralanır. Altta mermer çerçeveli, demir parmaklıklı pencere, üstünde mermer alınlık; yukarıda yuvarlak gözlü taş pencere bulunur." },
    { yol: [W(-3.2, -8.2, 1.9), W(-6.75, -4.9, 1.8), W(-8.1, -2.4, 1.8), ka(4.1, 0, 1.75)], bak: ka(0, 0, 1.95), ad: "Sütunlu giriş", yazi: "Kapının önünde altı köşeli mermer sütunlara oturan küçük bir giriş vardır. Kemerleri dilimli, tavanı kalem işlidir. Kapı üstündeki kitabe okunarak doğrulanamadığından yeri yazısız bırakıldı." },
    { yol: [ka(2.2, 0, SE + 1.6), ka(0.2, 0, SE + 1.5), ka(-1.35, 0, F + 1.55), W(-2.35, 1.75, F + 1.62), W(-0.3, 3.0, F + 1.7), W(1.75, 2.35, F + 1.95)], bak: W(-0.25, -0.6, F + 1.2), ad: "Türbenin içi", yazi: "İki ahşap sandukadan birinin Mehmed Ağa’ya, ötekinin onunla birlikte idam edilen Başdefterdar Mahmud Efendi’ye ait olduğu kabul edilir. Örtülerin yazıları yerine bezeme çizildi. Burada bir Fâtiha okunur." },
    { yol: [W(1.3, 2.5, F + 1.5)], bak: W(0.1, 0.1, F + 8.2), ad: "Kubbe", yazi: "Kubbenin ortasında on iki dilimli kalem işi bir göbek, eteğinde palmet ve şemseler vardır. Üst pencereler renkli camlıdır. Halı ve örtüler 2015 tarihli fotoğrafa göre çizildi." }
  ];
  o.insan = () => [];
  const T = takim(S, "mrm", { r, L: R.tas, dz: R.harc }), { Y, sec, pano, yanlar, kutu } = T, BO = cep ? { boy: [0.38, 0.5], en: [0.7, 1.4] } : { boy: [0.26, 0.42], en: [0.45, 1.2] };
  const pw = 0.53, p0 = 0.6, p1 = 2.45, sv = 0.2, uw = 0.54, u0 = 4.17, uy = 5.82, uH = 0.57, aw = 0.72, ay = 2.74, aH = 0.88, dw = 0.52, dh = 2.3;
  function yuzCiz(k) {
    const az = AZ + 30 * k, M = duzM(C, (az * PI) / 180, A, g), pen = k % 2 === 0, kapi = k === 0, ton = eskime(r, { H, ak: 0.46, nem: 0.55, leke: 0.14, nemH: 0.7, akH: 1.7 }), D = [];
    if (kapi) D.push(dik(0, dw + 0.24, 0, dh + 0.24)); else if (pen) D.push(dik(0, pw + sv, p0 - sv * 0.95, p1 + sv), kemB(0, aw, ay, ay, aH, yayF(aw, aH, 0, 0.1))); D.push(kemB(0, uw, u0, uy, uH, yayF(uw, uH, 0, 0.04), uw));
    orgu(Y("Tas"), Y("Harc"), M, { u0: -HB, u1: HB, h0: -0.5, h1: H, g: 0.0055, kose: 0.012, oyn: 0.005, pah: 0.013, kal: [-0.008, 0.012], dip: -0.024, K: R.tas, harc: R.harc, ara: 0.035, r, ton, delik: D, ...BO });
    // Üst bölümü çeviren iki kademeli dikdörtgen silme
    cerceve(Y("Duz"), M, -0.83, 0.83, 3.95, 6.86, 0.12, 0.085, R.silme, true); kutu("mrmDuz", M, 0, 3.86, 1.8, 0.1, -0.05, 0.12, R.silme);
    const fu = yayF(uw, uH, uy, 0.04), N = yayN(uw, uH, uy, 0.04, 24), Fk = kapaF(N, u0); yanlar("mrmDuz", M, [...Fk, Fk[0]], 0.0, pen ? -0.3 : -0.17, kar(R.silme, 0.86));
    pano("mrmDuz", M, [...N, [uw, uy + uH + 0.03], [-uw, uy + uH + 0.03]], -0.004, R.silme); profil(Y("Duz"), M, cevre(yayN(uw + 0.02, uH + 0.02, uy, 0.04, 24), u0), silK(0.11, 0.07), R.silme);
    if (pen) yuvarPetek(T, "mrm", M, Fk, fu, 0, uw, u0, uy + uH, -0.16, R.petek, { p: 0.186, q: 0.29, a: 0.071, b: 0.071, cam: [1.3, 1.4, 1.5] }); else pano("mrmDuz", M, Fk, -0.165, R.nis);
    if (pen && !kapi) {
      altPencere(S, T, "mrm", M, 0, pw, p0, p1, { sv, cs: R.mermer, demir: R.demir, ahsap: R.ahsap, d: 0.06, silme: 0.05, a: cep ? 0.24 : 0.16 });
      kemerDolgu(T, "mrmTas", M, 0, aw, aH, ay, 0.07, R.tas[0], -0.004, 0.24); const Na = yayN(aw, aH, ay, 0.1, 28), Fa = [...Na].reverse(); pano("mrmMermer", M, Fa, -0.06, R.alin); yanlar("mrmDuz", M, Fa, 0.004, -0.06, kar(R.silme, 0.8)); profil(Y("Duz"), M, Na, silK(0.06, 0.045), R.silme); for (const h of [ay + 0.3, ay + 0.6]) { const w = aw * Math.sqrt(Math.max(0, 1 - ((h - ay) / aH) ** 2)) * 0.97; kutu("mrmDuz", M, 0, h, 2 * w, 0.006, -0.07, -0.056, kar(R.silme, 0.7)); }
    }
    if (kapi) kapiCiz(M);
    // Köşedeki yuvarlak ince ayak
    const f = ((az + 15) * PI) / 180, p = [Math.sin(f) * (RK - 0.09), Math.cos(f) * (RK - 0.09)]; for (let h = 0.16; h < H - 0.02;) { const b = Math.min(H - h, 0.34 + r() * 0.4), t = ton(HB, h + b / 2); S.torna("mrmTas", p, [[0.158, g + h], [0.162, g + h + 0.006], [0.162, g + h + b - 0.006], [0.158, g + h + b]], cep ? 10 : 18, kar(sec(R.tas), t * (0.97 + r() * 0.05))); h += b; }
  }
  function kapiCiz(M) { // kanatları içeri açılıp duvar oyuğuna yaslı, mermer söveli kapı; üstünde kitabe yeri
    const c = R.mermer, L = D4(-dw, dw, SE, dh); for (const e of [-1, 1]) kutu("mrmMermer", M, e * (dw + 0.12), 0, 0.24, dh + 0.24, -0.3, 0.05, c[0]); kutu("mrmMermer", M, 0, dh, 2 * dw, 0.24, -0.3, 0.05, c[1]); kutu("mrmMermer", M, 0, 0, 2 * dw + 0.1, SE, -0.95, 0.03, c[2]); yanlar("mrmDuz", M, [...L, L[0]], -0.3, -0.9, kar(R.silme, 0.8)); profil(Y("Duz"), (u, h, d = 0) => M(u, h, d + 0.05), [[-dw - 0.02, SE], [-dw - 0.02, dh + 0.02], [dw + 0.02, dh + 0.02], [dw + 0.02, SE]], silK(0.08, 0.02), c[2]);
    pano("mrmKitabe", M, D4(-0.62, 0.62, 2.68, 3.2), 0.03, [1, 1, 1], (u, h) => [(u + 0.62) / 1.24, (h - 2.68) / 0.52]); cerceve(Y("Duz"), (u, h, d = 0) => M(u, h, d), -0.7, 0.7, 2.62, 3.26, 0.08, 0.05, c[1], true);
    for (const e of [-1, 1]) { const N = (u, h, d = 0) => M(e * (0.612 - d), h, -0.375 - u); kutu("mrmBoya", N, 0.25, SE + 0.01, 0.5, dh - SE - 0.03, 0, 0.045, R.kapi); for (const [h0, b] of [[0.1, 0.5], [0.68, 0.62], [1.38, 0.44]]) kutu("mrmBoya", N, 0.25, SE + h0, 0.36, b, 0.045, 0.06, kar(R.kapi, 1.25)); }
  }
  function govde() {
    for (let k = 0; k < 12; k++) yuzCiz(k); const p = GOV, c = R.silme;
    silmeCok(Y("Duz"), p, g - 0.4, [[0.16, 0, 0.6], [0.16, 0.5, 0.72], [0.13, 0.55, 0.92], [0, 0.58, 0.95]], c);
    silmeCok(Y("Duz"), p, g + H - 0.02, [[0.0, 0, 0.75], [0.07, 0.03, 0.8], [0.09, 0.1, 1.0], [0.1, 0.14, 0.8], [0.12, 0.3, 1.0], [0.17, 0.33, 0.78], [0.25, 0.42, 0.95], [0.27, 0.52, 1.02], [0.28, 0.54, 0.8]], c);
    silmeCok(Y("Kursun"), p, g + H + 0.5, [[0.26, 0, 0.8], [0.36, 0.0, 0.8], [0.38, 0.06, 1.0], [0.34, 0.1, 1.3], [-1.2, 0.62, 2.2]], R.kursunK);
    // Saçak ucundaki dalgalı koyu kenar
    for (let i = 0; i < 12; i++) { const a = p[i], b = p[(i + 1) % 12], n = cep ? 9 : 17; for (let q = 0; q < n; q++) { const t = (q + 0.5) / n, e = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], l = Math.hypot(...e), U = (k, h) => W(e[0] * (1 + k / l), e[1] * (1 + k / l), h); cubuk(S, "mrmKursun", U(0.4, H + 0.555), U(0.02, H + 0.73), 0.036, kar(R.kursunK, 1.1), cep ? 4 : 6); } }
    // On iki kenarlı alçak kasnak ve üstündeki basık kubbe
    { const q = p.map(([x, y]) => [(x * 3.42) / RK, (y * 3.42) / RK]); silmeCok(Y("Kursun"), q, g + H + 0.8, [[0, 0, 0.9], [0, 0.85, 1.1], [0.1, 0.9, 1.0]], R.kursunK); silmeCok(Y("Kursun"), q, g + H + 1.7, [[0.08, 0, 0.8], [0.17, 0, 0.8], [0.18, 0.12, 1], [0.15, 0.15, 1.4], [-0.3, 0.3, 2.4]], R.kursunK); }
    const z = g + H + 1.86; kubbe(S, "mrmKursun", C, z, 3.22, 0.72, 24, R.kursun); S.torna("mrmPirinc", C, [[0.08, z + 0.7], [0.07, z + 1.0], [0.03, z + 1.06], [0.1, z + 1.18], [0.1, z + 1.24], [0.03, z + 1.34], [0.004, z + 1.6]], 12, R.altin);
    // Çevredeki dar taş kaldırım
    for (let i = 0; i < 12; i++) { const a = p[i], b = p[(i + 1) % 12], q = (t, k) => { const x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, l = Math.hypot(x, y); return [x * (1 + k / l), y * (1 + k / l)]; }; for (let j = 0; j < 3; j++) { const u = [q(j / 3 + 0.004, 0.14), q((j + 1) / 3 - 0.004, 0.14), q((j + 1) / 3 - 0.004, 0.8), q(j / 3 + 0.004, 0.8)], c2 = kar(sec(R.duvar), 0.66 + r() * 0.2), h = 0.06 + r() * 0.02; Y("Tas").duz([...u].reverse(), null, g + h, c2, 4); Y("Tas").dort(W(...u[3], h), W(...u[2], h), W(...u[2], -0.1), W(...u[3], -0.1), [0, 0, 0.2, 0, 0.2, 0.03, 0, 0.03], kar(c2, 0.7)); } }
    // Güney yüzündeki levhalar
    const L = duzM(C, ((AZ - 90) * PI) / 180, A, g); pano("mrmLevha", L, D4(-0.62, -0.26, 1.98, 2.2), 0.03, [1, 1, 1], (u, h) => [(u + 0.62) / 0.36, (h - 1.98) / 0.22]); kutu("mrmBoya", L, -0.44, 1.97, 0.38, 0.24, 0, 0.027, R.beyaz);
  }
  function revak() {
    const v0 = PW - 0.24, m = R.mermer, V = (u, v, h) => ka(u, v, h), K4 = (a0, a1, v0_, v1) => [Pk(a0, v0_), Pk(a1, v0_), Pk(a1, v1), Pk(a0, v1)], kasa = (ad, a0, a1, q0, q1, h0, h1, c) => { const p = [[a0, q0], [a1, q0], [a1, q1], [a0, q1]], y = Y(ad); p.forEach((a, i) => { const b = p[(i + 1) % 4], l = Math.hypot(b[0] - a[0], b[1] - a[1]) / 4; y.dort(V(...a, h0), V(...b, h0), V(...b, h1), V(...a, h1), [0, 0, l, 0, l, (h1 - h0) / 4, 0, (h1 - h0) / 4], kar(c, i % 2 ? 0.86 : 0.94)); }); y.dort(...p.map((a) => V(...a, h1)), p.flatMap(([a, b]) => [a / 4, b / 4]), c); };
    // Döşeme: iki yanda yüksek set, ortada alçak geçit
    for (const e of [-1, 1]) { const q = [0.5 * e, PW * e].sort((a, b) => a - b); kasa("Tas", -0.5, X1, ...q, -0.3, SE - 0.09, kar(R.duvar[1], 0.95)); for (let i = 0; i < 3; i++) kasa("Mermer", -0.5 + (i * (X1 + 0.5)) / 3, -0.5 + ((i + 1) * (X1 + 0.5)) / 3 - 0.008, ...q.map((z) => z + Math.sign(z) * (Math.abs(z) > 1 ? 0.04 : -0.01)), SE - 0.09, SE, sec(m)); } kasa("Mermer", -0.5, X1 - 0.12, -0.5, 0.5, -0.3, SE - 0.12, kar(m[1], 0.92)); kasa("Mermer", X1 - 0.14, X1 + 0.18, -0.5, 0.5, -0.3, 0.12, kar(m[0], 0.92));
    // Sütunlar: altı köşeli gövde, tunç bilezikler, mukarnaslı başlık
    const X = X1 - 0.3, su = [[1.36, -v0], [1.36, v0], [X, -v0], [X, -0.64], [X, 0.64], [X, v0]]; for (const [a, v] of su) sut(Pk(a, v), sec(R.sutun)); for (const e of [-1, 1]) { const q = Pk(0.03, e * v0); S.kutu("mrmMermer", q, td, g + SE, 0.24, 0.5, KH - SE - 0.4, kar(m[1], 1.02), 0.85); mukarnasBas(Y("Duz"), q, nd, g + KH - 0.4, g + KH, 0.13, 0.19, R.sutun[0], cep); }
    function sut(p, c) { const R0 = 0.118, n = 6, al = (a, b) => S.torna("mrmMermer", p, a, n, b); al([[R0 * 1.03, g + SE + 0.1], [R0, g + SE + 1.2], [R0 * 0.93, g + KH - 0.42]], c); S.torna("mrmBoya", p, [[R0 * 1.4, g + SE], [R0 * 1.42, g + SE + 0.05], [R0 * 1.2, g + SE + 0.08], [R0 * 1.16, g + SE + 0.12], [R0, g + SE + 0.13]], cep ? 10 : 18, R.bilezik); S.torna("mrmBoya", p, [[R0 * 0.95, g + KH - 0.5], [R0 * 1.14, g + KH - 0.48], [R0 * 1.14, g + KH - 0.42], [R0 * 0.95, g + KH - 0.4]], cep ? 10 : 18, R.bilezik); mukarnasBas(Y("Duz"), p, nd, g + KH - 0.41, g + KH, R0 * 0.95, 0.185, c, cep); }
    // Dilimli mermer kemerler
    const hat = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n = [-t[1], t[0]], N = (u, h, d = 0) => ka(a[0] + t[0] * u + n[0] * d, a[1] + t[1] * u + n[1] * d, h); N.l = l; return N; }, HU = 3.35, kem = (a, b, araliklar) => { const N = hat(a, b), alt = []; for (const [x0, x1] of araliklar) { alt.push([x0, KH]); const w = (x1 - x0) / 2, xm = (x0 + x1) / 2, H1 = Math.min(0.225, w * 0.5), Q = [[0, 0], [0.05, 0.12], [0.16, 0.3], [0.2, 0.22], [0.3, 0.52], [0.42, 0.72], [0.47, 0.6], [0.6, 0.84], [0.74, 0.97], [0.79, 0.86], [0.9, 1.0], [1, 1.16]]; for (const [s, h] of Q) alt.push([xm - w * (1 - s), KH + H1 * h]); for (const [s, h] of Q.slice(0, -1).reverse()) alt.push([xm + w * (1 - s), KH + H1 * h]); alt.push([x1, KH]); } const P = [[-0.1, KH], ...alt, [N.l + 0.1, KH], [N.l + 0.1, HU], [-0.1, HU]]; for (const d of [0.12, -0.12]) pano("mrmMermer", N, P, d, kar(m[2], d > 0 ? 1 : 0.94)); yanlar("mrmMermer", N, P.slice(0, -2).reverse(), 0.12, -0.12, kar(m[1], 0.85)); for (const d of [0.135, -0.135]) kutu("mrmDuz", N, N.l / 2, HU - 0.05, N.l + 0.3, 0.05, d - 0.03, d + 0.03, R.silme); };
    const y0 = 0.17, L2 = X; for (const e of [-1, 1]) kem([0, e * v0], [L2, e * v0], [[0.12, 1.36 - y0], [1.36 + y0, L2 - y0]]); kem([X, -v0], [X, v0], [[y0, v0 - 0.64 - y0], [v0 - 0.64 + y0, v0 + 0.64 - y0], [v0 + 0.64 + y0, 2 * v0 - y0]]);
    // Tavan ve kurşun çatı: dört yana yuvarlanan, duvara yaslanan örtü
    { const t = K4(-0.3, X, -v0, v0); Y("Tavan").dort(...t.map((q) => W(...q, HU - 0.03)), [0, 0, 1, 0, 1, 1.3, 0, 1.3], [1, 1, 1]); } const eA = X1 - 0.08, eV = PW + 0.0, n1 = cep ? 10 : 20, n2 = cep ? 14 : 28, hc = (a, v) => { const e = Math.max(0, Math.min(1, Math.min(eA - a, eV - Math.abs(v)) / 1.75)); return HU + 0.1 + 0.6 * Math.sin((e * PI) / 2) ** 0.92; }; ag(Y("Kursun"), (i, j) => { const a = -0.62 + ((eA + 0.62) * i) / n1, v = -eV + (2 * eV * j) / n2; return ka(a, v, hc(a, v)); }, n1, n2, () => R.kursun, (i, j) => [i / 8, j / 8]);
    for (let j = 1; j < 9; j++) { const v = -eV + (2 * eV * j) / 9; for (let i = 0; i < 10; i++) { const a = -0.5 + ((eA + 0.5) * i) / 10, b = -0.5 + ((eA + 0.5) * (i + 1)) / 10; cubuk(S, "mrmKursun", ka(a, v, hc(a, v) + 0.006), ka(b, v, hc(b, v) + 0.006), 0.014, kar(R.kursun, 0.86), 4); } }
    const kn = [[-0.55, -eV], [eA, -eV], [eA, eV], [-0.55, eV]]; for (let i = 0; i < 3; i++) { const a = kn[i], b = kn[i + 1]; for (const [h0, h1, k, d] of [[0, 0.11, 0.75, 0]]) Y("Kursun").dort(ka(...a, HU + h0 + d), ka(...b, HU + h0 + d), ka(...b, HU + h1), ka(...a, HU + h1), [0, 0, 0.6, 0, 0.6, 0.03, 0, 0.03], kar(R.kursunK, k * 1.7)); } Y("Kursun").dort(...kn.map((q) => ka(...q, HU)), [0, 0, 1, 0, 1, 1, 0, 1], kar(R.silme, 0.6));
  }
  const z0 = (x, y) => yer(x, y, S.ham(x, y));
  function avlu() {
    Y("Yol").duz([[-9.4, -16], [13.5, -16], [13.5, 1.5], [4.3, 1.9], [-3.8, -3.5], [-9.9, -5.55], [-9.9, -16]], null, g + 0.006, [1, 1, 1], 4); Y("Avlu").duz([[-9.9, -5.55], [-3.8, -3.5], [4.3, 1.9], [6, 10.5], [-12.3, 10.5], [-11.4, 4.6], [-10.6, 0]], null, g + 0.004, [1, 1, 1], 4);
    // Hazirenin alçak duvarı, üstünde tel çit
    for (let i = 1; i < DU.length; i++) { const a = DU[i - 1], b = DU[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n = [t[1], -t[0]]; orgu(Y("Tas"), Y("Harc"), (u, h, d = 0) => [a[0] + t[0] * u + n[0] * d, a[1] + t[1] * u + n[1] * d, g + h], { u0: 0, u1: l, h0: -0.3, h1: 1.12, g: 0.004, kose: 0.014, oyn: 0.005, kal: [0, 0.009], K: R.duvar, harc: R.duvarH, ara: 0.14, r, ton: eskime(r, { H: 1.12, ak: 0.35, nem: 0.3, leke: 0.1, akH: 0.8 }), boy: [0.26, 0.4], en: [0.45, 1.1] }); for (let u = 0; u < l - 0.05;) { const q = Math.min(l - u, 0.8 + r() * 0.5), c = [a[0] + t[0] * (u + q / 2) - n[0] * 0.18, a[1] + t[1] * (u + q / 2) - n[1] * 0.18]; S.kutu("mrmTas", c, t, g + 1.12, q - 0.01, 0.52, 0.13, kar(sec(R.harp), 0.9 + r() * 0.15), 0.78); u += q; } telCit(S, "mrmBoya", [a[0] - n[0] * 0.25, a[1] - n[1] * 0.25], [b[0] - n[0] * 0.25, b[1] - n[1] * 0.25], () => g + 1.22, 1.25, R.yesil, { ara: 0.1 }); }
    // Avluyu sokaktan ayıran tel çit; kapısı açık
    { const [a, b] = CIT, P = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], zz = () => g; telCit(S, "mrmBoya", P(0.02), P(0.4), zz, 1.95, R.yesil); telCit(S, "mrmBoya", P(0.94), P(1), zz, 1.95, R.yesil, { dir: 0.3 }); const p = P(0.94), q = [p[0] - 0.28, p[1] + 1.9]; telCit(S, "mrmBoya", p, q, zz, 2.05, R.yesil, { h0: 0.12, dir: 2.2 }); for (const h of [0.14, 2.05]) cubuk(S, "mrmBoya", [...p, g + h], [...q, g + h], 0.026, R.yesil, 5); }
    // Doğudaki avlu duvarı
    { const a = [4.35, 1.7], b = [13.5, 1.2], l = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], M = (u, h, d = 0) => [a[0] + t[0] * u + t[1] * d, a[1] + t[1] * u - t[0] * d, g + h]; orgu(Y("Tas"), Y("Harc"), M, { u0: 0, u1: l, h0: -0.3, h1: 1.95, g: 0.006, kose: 0.018, oyn: 0.007, kal: [0, 0.012], K: R.duvar, harc: R.duvarH, ara: 0.14, r, ton: eskime(r, { H: 1.95, ak: 0.4, nem: 0.25, leke: 0.1, akH: 1.2 }), boy: [0.28, 0.42], en: [0.45, 1.1] }); pano("mrmTas", M, D4(0, l, -0.3, 1.95), -0.42, R.duvar[0]); for (let u = 0; u < l - 0.05;) { const q = Math.min(l - u, 0.7 + r() * 0.5), c = M(u + q / 2, 0, -0.21); S.kutu("mrmTas", [c[0], c[1]], t, g + 1.95, q - 0.012, 0.62, 0.12, kar(sec(R.harp), 0.9 + r() * 0.12), 0.75); u += q; } }
    const Hz = hazireTas(S, "mrm", T, r); mezarlar(S, Hz, 34, (q) => { const x = -20 + q() * 12, y = -4.5 + q() * 15; return x < dx(y) - 0.9 ? [x, y] : null; }, z0, r, R.mezar, 150);
    for (let i = 0; i < (cep ? 90 : 480); i++) { const f = r() * 2 * PI, e = 4.72 + r() ** 1.5 * 0.85, x = Math.sin(f) * e, y = Math.cos(f) * e, [a, v] = ab(x, y); if ((a > 0 && Math.abs(v) < PW + 0.1) || Math.sin(f * 4.3) + r() * 1.6 < 0.4) continue; ot(Y("Ot"), W(x, y, 0), 0.04 + r() ** 2 * 0.2, r, R.ot, 5); }
    for (let i = 0; i < (cep ? 50 : 260); i++) { const x = -10.5 + r() * 15, y = -3 + r() * 13, [a, v] = ab(x, y); if (Math.hypot(x, y) < 5.6 || x < dx(y) + 0.3 || (a > -0.5 && Math.abs(v) < PW + 0.3)) continue; ot(Y("Ot"), W(x, y, 0), 0.03 + r() ** 2 * 0.12, r, R.ot, 4); }
  }
  o.yap = () => { const bos = (x, y) => x > -21 && x < 14 && y > -16.5 && y < 12; aralikAc(S, o, bos); ayikla(S, o, (x, y) => !bos(x, y)); govde(); revak(); avlu(); icKur(S, o, T); };
  // Çevre (30. tur): yalnız fotoğraflarda görülen parçalar
  return cevre30(S, o, (A) => {
    // Beyaz plastik sandalye, arkada koyu iğne yapraklılar, taban dibinde ot
    A.sandalye([5.0, -1.8], [0.2, -1], { c: "#e6e6e2" }); A.ladin([8.8, 9.4], { R: 2.6, H: 9.5, n: 2200, b: 0.25 }); A.ladin([14.6, 7.2], { R: 2.4, H: 8.5, n: 2000, b: 0.25 }); A.ladin([-15.4, -0.6], { R: 2.4, H: 8, n: 1800, b: 0.25 });
  });
}
