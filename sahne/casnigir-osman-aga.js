// ÇAŞNİGÎR OSMAN AĞA TÜRBESİ (Fatih, Hoca Üveyz Camii'nin yanı): taş ve tuğla sıralı kare gövde, sekizgen kasnak, köşelerde küçük yarım kubbeler, kurşun kubbe; mermer söveli kapı ve iki pencere.
// Dayanak: Commons'taki tek serbest fotoğraf. Yer ve yön haritadaki bina sınırından, ölçüler fotoğrafın kamera çözümünden (ölçek sınırdaki 7,5 m'lik kenara göre).
// Tahminler: yan ve arka yüzler görünmüyor, sade almaşık örgüyle çizildi. İçinin fotoğrafı yok, içi yapılmadı. Kapı üstündeki kitabe doğrulanamadığı için yerine kıvrık dal kabartması kondu. Açılış bakışı kapanmasın diye öndeki iri ağaç gövdesi biraz sola alındı.
// Yerel eksen: a cepheye bakanın sağına (güneydoğu), b cepheden dışarı (güneybatı), h kapı eşiğinden yukarı; (0, 0) türbenin ortası.
import { yum } from "./bursa-ortak.js";
import { cubuk } from "./hudayi.js";
import { kar, PI, profil, aralikAc, levhaM } from "./cimcime-ortak.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { eskime, silmeCok, kubbe, dik, lokma, orgu } from "./surici-orgu.js";
import { sivN } from "./ahmed-gazi-becin-ortak.js";
import { kf } from "./tahir-zuhre-orgu.js";
import { eksen, sahneO, bosalt, takimla, dalga } from "./sahabe-ortak.js";
import { D4, duzT } from "./vezir-ortak.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { isle } from "./foto.js";
import { renk } from "./yapi.js";
import { doku, tuval } from "./dokular.js";
import { eskit } from "./bursa-ortak.js";
import { aMalzeme, siraOrgu, iz, agacEkle, yildizKafes, gurCali } from "./bulut-a-ortak.js";

const R = { tas: T_(["#b9b0a2", "#a79e91", "#c6beaf", "#989085", "#b1a99b"]), kesme: T_(["#c6bba4", "#b9ad97", "#d0c6b0"]), tugla: T_(["#7b4a45", "#6b3f3d", "#87544c", "#5f3836", "#74504a"]), harc: renk("#8d7770"), silme: renk("#cfc6b2"), mermer: T_(["#cfcfca", "#c5c6c2", "#d8d7d1"]), kursun: renk("#a9b4bf"), kursunK: renk("#363b44"), demir: renk("#1b2424"), dograma: renk("#8a3a22"), kapi: renk("#7e4321"), kapiK: renk("#7e3f1a"), kafes: renk("#e0d6c4"), beton: T_(["#a9a79c", "#9d9b90", "#b3b1a6"]), moloz: T_(["#857a6c", "#756b5e", "#958a7a", "#6b6257"]), sac: renk("#4f2a24"), toprak: renk("#6b5a48"), ot: T_(["#5f7f38", "#7b9a48", "#4c6b2d"]), yaprak: T_(["#3d5a2b", "#527236", "#2f4822"]), kabuk: renk("#40352f") };
const HY = 3.85, HS = 3.3, HT = 3.64, AP = 3.2, HK = 4.8; // yarı en, örgü üstü, saçak üstü, kasnak yarıçapı ve üst kotu
// Basık yay: yarı en w, yükselme H (tek merkezli)
const basF = (w, H, y) => { const q = (w * w + H * H) / (2 * H); return (u) => y + Math.sqrt(Math.max(0, q * q - u * u)) - q + H; }, basN = (w, H, y, n) => { const f = basF(w, H, y); return Array.from({ length: n + 1 }, (_, i) => { const u = -w + (2 * w * i) / n; return [u, f(u)]; }); };
const APT = [[-6.05, 2.7], [-5.2, 14], [-3.9, 21], [-7.6, 21.5], [-9.4, 5]]; // soldaki bitişik apartman: haritada türbenin köşesine taşıyor, fotoğraftaki yerine alındı
const KW = 0.8, KH = 2.44, KA = 0.51, PX = 2.14, PW = 0.52, PO = 0.335, P0 = 0.3, P1 = 1.72;

const kitabeT = () => { const [c, x] = tuval(1024, 256); x.fillStyle = "#dedcd6"; x.fillRect(0, 0, 1024, 256); eskit(c, x, 1601, 0.14); for (const [d, k] of [[4, "rgba(74,70,62,.95)"], [0, "#c4c0b6"]]) { x.save(); x.translate(d * 0.7, d); x.strokeStyle = x.fillStyle = k; x.lineWidth = 7; for (const [a, b] of [[34, 500], [524, 990]]) { x.beginPath(); x.roundRect(a, 26, b - a, 204, 26); x.stroke(); dalga(x, a + 30, b - 30, 128, 46, 5, 96, 17); } x.restore(); } return c; };

export function casnigirOsmanAga(S) {
  const X = eksen(S, [2.7, 4.45], 247.5, [12, 12], 0.32), { P, ab, W: V, g, hat, pol, t } = X, cep = !!S.cep, Z0 = -0.27;
  const o = sahneO(S, X, {
    yari: 4.6, tepe: 7.45, vakit: "ogle", icMalzeme: () => aMalzeme("co", S.cep, 1600, () => ({ coKitabe: levhaM(kitabeT(), S.cep, { roughness: 0.8 }), coYaprak: Mt({ roughness: 0.75, side: 2 }), coKabuk: isle(Mt({ map: duzT(), roughness: 1 }), "ahsap", { uv: [2, 2], guc: 1, kabart: 1.6, doy: 0.1 }) })), icKat: g,
    hedefKay: [X.n[0] * 2.2, X.n[1] * 2.2], bakisAyar: { u: 0.05, e: 0.045, d: 11.2, dik: { s: 0.05, e: 0.07, d: 13.5 } }, yayDar: [-1, 3], yama: { m: P(0, 3), y: 15 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, Math.abs(a) - 8), Math.max(0, -5 - b, b - 13)); return g + Z0 - 0.03 + (h - g - Z0 + 0.03) * yum(0, 9, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (Math.abs(a) < HY + 0.4 && b < HY + 0.4 && b > -HY - 0.4) return false; if (a < -3.6 && b > HY && b < 6.4) return false; if (Math.hypot(a + 4.0, b - 7.0) < 0.7) return false; return a > -4.4 && a < 6 && b < 13 && b > HY ? true : undefined; },
    dolu: [pol([[-HY, HY], [HY, HY], [HY, -HY], [-HY, -HY]]), pol(APT)], sil: (b) => Math.hypot(b.m[0] - 2.7, b.m[1] - 4.45) < 1.6 || Math.hypot(b.m[0] + 9.8, b.m[1] - 3.2) < 2, alan: [["toprak", pol([[-5.5, 13], [7, 13], [7, HY], [-5.5, HY]])]], agac: [], yuru: [...P(0.3, 11), ...P(0.2, 6.5)]
  });
  o.ziyaret = () => [
    { yol: [V(1.6, 13.2, 1.7), V(0.6, 11.4, 1.35)], bak: V(0, HY, 2.45), ad: "Çaşnigîr Osman Ağa Türbesi", yazi: "Fatih’te, Hoca Üveyz Camii’nin yanındadır. Çaşnigîr, padişahın sofrasından sorumlu saray görevlisidir. Türbe kare gövdeli ve kubbelidir. Görünmeyen yan ve arka yüzleri yaklaşık çizildi." },
    { yol: [V(1.4, 9.6, 1.5), V(2.0, 7.2, 1.45)], bak: V(PX, HY, 1.6), ad: "Taş ve tuğla sıralar", yazi: "Duvarda bir sıra taşı birkaç sıra tuğla izler. Mermer çerçeveli pencerenin üstünde, altı köşeli yıldızlardan örülmüş taş bir kafes vardır." },
    { yol: [V(1.6, 9.4, 1.7), V(0.6, 8.6, 1.75)], bak: V(0.5, 1.5, 4.9), ad: "Kasnak ve kubbe", yazi: "Kare gövdenin üstünde sekizgen bir kasnak yükselir. Köşelerde küçük yarım kubbeler durur. Hepsi kurşunla kaplıdır." },
    { yol: [V(0.3, 7.4, 1.5), V(0.0, 6.7, 1.45)], bak: V(0, HY, 1.8), ad: "Kapının önünde", yazi: "Kapının üstündeki kitabe harf harf doğrulanamadığı için burada yerine sade dal bezemesi çizildi. İçinin fotoğrafı bulunamadığı için ziyaret kapıda biter. Osman Ağa’nın hayatı hakkında güvenilir bilgi bulunamadı. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  takimla(S, "co", o, R.tas, R.harc, 1600); const { r, T_: T } = o, { Y, sec, pano, yanlar, kutu, kemer } = T;
  const KY = [[-HY, HY], [HY, HY], [HY, -HY], [-HY, -HY]], dz = "coDuz", mr = "coMermer", mc = () => kar(sec(R.mermer), 0.97 + r() * 0.05);
  // Kemerli boşluk: u ortası x, üzengi y
  const ke = (x, w, h0, y, H, w0 = w) => { const f = kf(w, H, 0); return { h0, h1: y + H, y, w: (h) => { if (h <= y) return [x - w0, x + w0]; let a = 0, b = w; for (let i = 0; i < 18; i++) { const m = (a + b) / 2; f(m) > h - y ? (a = m) : (b = m); } return [x - a, x + a]; } }; };

  // Bir sıra küçük taş, üç dört sıra ince tuğla; taşların arasına dik tuğla girer
  function duvarOr(M, u0, u1, h0, h1, { delik = [], ton, boyT = 0.15, bant = 0.135, en = [0.13, 0.36] }) {
    const n = Math.round((h1 - h0) / (boyT + bant)), k = (h1 - h0) / n, q = boyT / (boyT + bant), tk = { u0, u1, harc: R.harc, delik, r, ton, boy: [1, 1.1] };
    for (let i = 0; i < n; i++) { const a = h0 + i * k, b = a + k * q, m = cep ? 1 : bant > 0.15 ? 4 : 3, s = (k * (1 - q)) / m; orgu(Y("Tas"), Y("Harc"), M, { ...tk, h0: a, h1: b, en: cep ? [0.4, 0.8] : en, g: 0.013, kose: 0.03, oyn: 0.011, pah: 0.016, kal: [-0.006, 0.016], dip: -0.006, K: R.tas, ara: 0.2, ince: !cep }); for (let j = 0; j < m; j++) orgu(Y("Tugla"), Y("Harc"), M, { ...tk, h0: b + j * s, h1: b + (j + 1) * s, en: cep ? [1, 2] : [0.16, 0.36], g: 0.0055, kose: 0.01, oyn: 0.005, pah: 0.005, kal: [-0.004, 0.012], dip: -0.004, K: cep ? [kar(R.tugla[0], 1.05)] : R.tugla, ara: 0.3 }); }
  }
  function pencere(M, x) {
    const z = -0.24, a = 0.5, b = 1.56, w = PO; for (const e of [-1, 1]) { kutu(mr, M, x + e * (w + PW) / 2, P0, PW - w, P1 - P0, z, 0.03, mc()); kutu(mr, M, x + e * (PW - 0.022), P0, 0.044, P1 - P0, 0, 0.055, mc()); kutu(mr, M, x + e * (w + 0.06), a - 0.06, 0.02, b - a + 0.12, 0, 0.042, kar(mc(), 0.94)); } kutu(mr, M, x, P0, 2 * w, a - P0, z, 0.03, mc()); kutu(mr, M, x, b, 2 * w, P1 - b, z, 0.03, mc()); kutu(mr, M, x, P1 - 0.044, 2 * PW, 0.044, 0, 0.055, mc()); kutu(mr, M, x, P0, 2 * PW, 0.05, 0, 0.06, mc()); for (const h of [a - 0.06, b + 0.04]) kutu(mr, M, x, h, 2 * w + 0.12, 0.02, 0, 0.042, kar(mc(), 0.94));
    pano("coCam", M, D4(x - w, x + w, a, b), z + 0.02); for (const u of [-w + 0.035, w - 0.035, 0]) kutu("coAhsap", M, x + u, a, u ? 0.07 : 0.055, b - a, z + 0.02, z + 0.07, R.dograma); for (const h of [a, a + 0.76, b - 0.07]) kutu("coAhsap", M, x, h, 2 * w, 0.065, z + 0.02, z + 0.065, R.dograma); lokma(S, "coBoya", M, x - w, x + w, a, b, -0.05, R.demir, { a: 0.155, q: 0.011, k: 0.02 });
    // Sivri alınlık: mermer pervaz içinde yıldızlı kafes, çevresinde ışınsal tuğla
    const y = P1 + 0.02, G = (w2, H, n = 26) => [[x - w2, y], [x + w2, y], ...sivN(w2, H, y, n, x).reverse().slice(1, -1)], D = G(0.49, 0.56), I = G(0.415, 0.475); pano(dz, M, D, 0.012, R.kafes, undefined, [I.map(([u, h]) => [u, Math.max(h, y + 0.05)])]); yildizKafes(T, dz, "coKara", M, G(0.43, 0.49), I.map(([u, h]) => [u, Math.max(h, y + 0.05)]).filter((q, i, L) => !i || Math.hypot(q[0] - L[i - 1][0], q[1] - L[i - 1][1]) > 1e-4), { p: 0.153, o: [x, y + 0.235], d: -0.012, kal: 0.05, c: R.kafes });
    profil(Y("Duz"), M, sivN(0.45, 0.515, y, 26, x), [[-0.03, 0.012, 0.8], [-0.015, 0.03], [0.02, 0.03, 1.04], [0.045, 0.012, 0.85]], R.kafes); kemer(M, x, 0.5, 0.6, y, 0.21, { d: 0.022, K: R.tugla, ad: "Tugla", a: 0.062 });
  }
  function kapi(M) {
    const ky = 1.52, H = 0.19, z = -0.3; const F = (w, k, n = 22) => basN(w, k, ky, n), yol = [[-KA, 0], ...F(KA, H), [KA, 0]];
    pano(mr, M, [[-KW, 0], [-KW, 2.12], [KW, 2.12], [KW, 0], [KA, 0], ...F(KA, H).reverse(), [-KA, 0]], 0.05, R.mermer[1]); yanlar(mr, M, yol, 0.05, z, kar(R.mermer[1], 0.86)); for (const e of [-1, 1]) kutu(mr, M, e * KW, 0, 0.001, KH, -0.05, 0.05, R.mermer[1]);
    // Çerçeve silmeleri ve kapı kemerinin üstündeki kabartma kavis
    profil(Y("Mermer"), M, [[-KW + 0.03, 0], [-KW + 0.03, 2.1], [KW - 0.03, 2.1], [KW - 0.03, 0]], [[0.03, 0.05, 0.8], [0.02, 0.08], [-0.02, 0.082, 1.04], [-0.04, 0.056, 0.75], [-0.075, 0.06], [-0.09, 0.05, 0.7]], R.mermer[2]); profil(Y("Mermer"), M, basN(KA + 0.15, 0.31, ky + 0.02, 26), [[-0.01, 0.05, 0.75], [0.0, 0.062, 1.05], [0.03, 0.05, 0.85]], R.mermer[2]); for (const e of [-1, 1]) kutu(mr, M, e * (KA + 0.1), ky - 0.0, 0.1, 0.02, 0.04, 0.06, R.mermer[0]);
    // Kitabe levhası
    kutu(mr, M, 0, 2.12, 2 * KW, KH - 2.12, -0.05, 0.045, R.mermer[2]); pano("coKitabe", M, D4(-KW + 0.05, KW - 0.05, 2.145, KH - 0.03), 0.048, [1, 1, 1], (u, h) => [(u + KW - 0.05) / (2 * KW - 0.1), (h - 2.145) / (KH - 2.175)]);
    kutu(mr, M, 0, -0.12, 2 * KW + 0.06, 0.12, z, 0.14, R.mermer[1]);
    // Tablalı ahşap kapı: alt parçası nemden kararmış
    { const d = z + 0.04, f = basF(KA, H, ky), n = 12, ton = (h) => 0.42 + 0.58 * yum(0.1, 0.75, h); for (let i = 0; i < n; i++) { const a = -KA + (2 * KA * i) / n, b = a + (2 * KA) / n; for (const [h0, h1] of [[0, 0.3], [0.3, 0.8]]) Y("Ahsap").dort(M(a, h0, d), M(b, h0, d), M(b, h1, d), M(a, h1, d), [a / 2, h0 / 2, b / 2, h0 / 2, b / 2, h1 / 2, a / 2, h1 / 2], kar(R.kapiK, ton((h0 + h1) / 2))); Y("Ahsap").dort(M(a, 0.8, d), M(b, 0.8, d), M(b, f(b), d), M(a, f(a), d), [a / 2, 0.4, b / 2, 0.4, b / 2, 0.85, a / 2, 0.85], R.kapiK); }
      const B = (u, h, w, b, k = 1) => kutu("coAhsap", M, u, h, w, b, d, d + 0.035, kar(R.kapi, ton(h + b / 2) * k)); for (const s of [-1, 1]) { const x = s * KA * 0.5, q = KA - 0.012; for (const e of [-1, 1]) for (const [h, b] of [[0, 0.55], [0.55, 0.97]]) B(x + e * (q / 2 - 0.035), h, 0.07, e * s > 0 ? b - (h ? 0.02 : 0) : b + (h ? 0.1 : 0)); for (const [h, b] of [[0, 0.09], [0.3, 0.06], [0.79, 0.06], [0.97, 0.06], [ky - 0.04, 0.08]]) B(x, h, q, b); for (const [h, b] of [[0.36, 0.43], [1.03, ky - 1.07]]) B(x, h, 0.06, b);
        const L = [[x, 0.105, q - 0.15, 0.18], [x, 0.865, q - 0.15, 0.09]]; for (const e of [-1, 1]) L.push([x + e * 0.098, 0.375, 0.12, 0.4], [x + e * 0.098, 1.045, 0.12, ky - 1.1]); for (const [u, h, w, b] of L) { kutu("coAhsap", M, u, h, w, b, d, d + 0.02, kar(R.kapi, ton(h + b / 2) * 0.93)); kutu("coAhsap", M, u, h + 0.022, w - 0.044, b - 0.044, d, d + 0.034, kar(R.kapi, ton(h + b / 2) * 1.05)); } }
      cubuk(S, "coAhsap", M(0, 0.02, d + 0.045), M(0, ky + H - 0.02, d + 0.045), 0.022, kar(R.kapi, 0.86), 6); for (let i = 0; i < 5; i++) S.torna("coYaldiz", M(0.0, 0, d + 0.05).slice(0, 2), [[0.004, g + 0.9 + i * 0.14], [0.026, g + 0.93 + i * 0.14], [0.004, g + 0.96 + i * 0.14]], 8, kar(R.kapi, 0.7)); S.torna("coBoya", M(0.07, 0, d + 0.06).slice(0, 2), [[0.003, g + 0.72], [0.02, g + 0.735], [0.02, g + 0.75], [0.003, g + 0.765]], 8, R.demir); }
    for (const e of [-1, 1]) for (const k of [1, 1.25]) T.pano("coNem", M, e < 0 ? D4(-KW, -KA, 0, 0.9) : D4(KA, KW, 0, 0.9), 0.086 + k * 0.002, [k, k, k], (u, h) => [(u + 3 * k) / 4, h / 0.9]);
    kemer(M, 0, 0.72, 0.56, KH + 0.07, 0.2, { d: 0.026, K: R.tugla, ad: "Tugla", a: 0.066 });
  }
  function yuz(i) {
    const M0 = hat(KY[i], KY[(i + 1) % 4]), M = (u, h, d = 0) => M0(u + HY, h, d), on = i === 0, ton = eskime(r, { H: HS, ak: 0.34, nem: 0.42, leke: 0.16, nemH: 0.7, akH: 1.1 }), y = P1 + 0.02, KB = [ke(0, 0.82, KH + 0.05, KH + 0.07, 0.66)];
    const D = on ? [dik(0, KW, -0.3, KH), KB[0], ...[-PX, PX].flatMap((x) => [dik(x, PW, P0, P1), ke(x, 0.62, y - 0.01, y, 0.72, 0.62)])] : [];
    duvarOr(M, -HY + 0.36, HY - 0.36, -0.02, HS, { delik: D, ton }); orgu(Y("Tas"), Y("Harc"), M, { u0: -HY, u1: HY, h0: -0.45, h1: -0.02, boy: [0.2, 0.24], en: [0.3, 0.7], K: R.moloz, harc: kar(R.harc, 0.6), r, ton: () => 0.8 });
    // Kesme taş köşeler ve saçak altındaki iri taş sırası
    for (const s of [-1, 1]) siraOrgu(T, M, s < 0 ? -HY : HY - 0.36, s < 0 ? -HY + 0.36 : HY, [-0.3, 0.3, 0.62, 0.98, 1.3, 1.7, 2.06, 2.4, 2.78, 3.04, HS], { K: R.kesme, harc: R.harc, ton, en: [0.36, 0.4], kose: 0.02, oyn: 0.006 });
    orgu(Y("Tas"), Y("Harc"), M, { u0: -HY, u1: HY, h0: HS, h1: HS + 0.17, boy: [1, 1.1], en: [0.35, 0.8], g: 0.006, kose: 0.02, oyn: 0.006, K: R.kesme, harc: R.harc, ara: 0.12, r, ince: !cep, ton: () => 0.95 });
    if (on) { for (const x of [-PX, PX]) { pano("coHarc", M, [[x - 0.66, y], [x + 0.66, y], ...sivN(0.66, 0.8, y, 20, x).reverse().slice(1, -1)], -0.03, R.harc, undefined, [[[x - 0.47, y + 0.002], [x + 0.47, y + 0.002], ...sivN(0.47, 0.54, y + 0.002, 20, x).reverse().slice(1, -1)]]); pencere(M, x); } pano("coHarc", M, basN(0.94, 0.78, KH + 0.07, 22), -0.03, R.harc); pano("coHarc", M, D4(-0.8, 0.8, KH - 0.01, KH + 0.08), 0.0, R.harc); const f = kf(0.72, 0.56, KH + 0.07); for (let h = KH + 0.08; h < KH + 0.6; h += 0.047) { let a = 0.72; while (a > 0.02 && f(a) < h + 0.04) a -= 0.01; if (a > 0.05) orgu(Y("Tugla"), Y("Harc"), M, { u0: -a, u1: a, h0: h, h1: h + 0.045, boy: [1, 1.1], en: [0.2, 0.34], g: 0.005, kose: 0.008, oyn: 0.004, pah: 0.005, kal: [-0.02, -0.012], dip: -0.028, K: R.tugla.map((c) => kar(c, 1.08)), harc: R.harc, ara: 0.22, r }); } for (const x of [-PX, PX]) for (const e of [-1, 1]) for (const h of [P1 - 0.13, P1 - 0.078, P1 - 0.026]) kutu("coTugla", M, x + e * (PW + 0.095), h, 0.19, 0.045, -0.02, 0.014, sec(R.tugla)); kapi(M);
      // Kararmış iki küçük taş çıkıntı
      for (const x of [-1.95, 1.05]) { kutu("coTas", M, x, 2.74, 0.17, 0.2, -0.1, 0.13, renk("#3f3a35")); } }
    iz(T, "co", M, -HY, HY, 2.1, HS + 0.17, { d: 0.034, kay: i * 2.7, w: 7, delik: on ? [[...basN(0.95, 0.72, KH + 0.09, 14)], ...[-PX, PX].map((x) => basN(0.74, 0.5, 2.12, 12).map(([u, h]) => [u + x, h]))] : [] }); for (const [a, b] of on ? [[-HY, -KW - 0.02], [KW + 0.02, HY]] : [[-HY, HY]]) { iz(T, "co", M, a, b, -0.05, 0.62, { ad: "Yos", d: 0.03, kay: a, w: 5, k: 1.3 }); iz(T, "co", M, a, b, -0.05, 0.4, { ad: "Yos", d: 0.032, kay: a + 2, w: 6, k: 1.3 }); }
  }
  function ust() {
    const p = pol(KY); silmeCok(Y("Duz"), p, g, [[0, HS + 0.16, 0.8], [0.03, HS + 0.17, 0.9], [0.05, HS + 0.2], [0.1, HS + 0.235, 0.95], [0.11, HS + 0.25]], R.silme); silmeCok(Y("Kursun"), p, g, [[0.1, HS + 0.25, 0.7], [0.14, HS + 0.25, 0.8], [0.145, HT, 1], [0.1, HT + 0.03, 1.6], [0, HT + 0.05, 2]], R.kursunK); Y("Kursun").duz(pol(KY), null, g + HT + 0.05, kar(R.kursun, 0.8), 4);
    const s = AP * Math.tan(PI / 8), O = [[-s, AP], [s, AP], [AP, s], [AP, -s], [s, -AP], [-s, -AP], [-AP, -s], [-AP, s]], ton = eskime(r, { H: HK, ak: 0.2, nem: 0, leke: 0.1, akH: 0.5 });
    O.forEach((q, i) => { const M = hat(q, O[(i + 1) % 8]); duvarOr(M, 0, M.l, HT + 0.02, HK - 0.1, { boyT: 0.2, bant: 0.17, en: [0.35, 0.75], ton: (u, h) => ton(u + i * 3, h) }); orgu(Y("Duz"), Y("Harc"), M, { u0: 0, u1: M.l, h0: HK - 0.1, h1: HK, boy: [1, 1.1], en: [0.4, 0.8], g: 0.004, K: R.kesme, harc: R.harc, r }); });
    const q = pol(O); silmeCok(Y("Kursun"), q, g, [[0, HK - 0.02, 0.6], [0.15, HK, 0.8], [0.155, HK + 0.15, 1], [0.1, HK + 0.17, 1.5], [-0.5, HK + 0.26, 1.7]], R.kursunK); Y("Kursun").duz(q, null, g + HK + 0.18, kar(R.kursun, 0.8), 4);
    const C = P(0, 0); S.torna("coKursun", C, [[2.85, g + HK + 0.17], [2.68, g + HK + 0.22], [2.62, g + HK + 0.28]], 60, kar(R.kursun, 0.8), 6); kubbe(S, "coKursun", C, g + 4.98, 2.6, 2.44, 26, R.kursun, { ara: 1 });
    // Köşelerdeki küçük yarım kubbeler: kasnağın çapraz yüzüne yaslanır
    for (const [x, y] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { const m = P(x * 2.38, y * 2.38); kubbe(S, "coKursun", m, g + HT + 0.06, 0.84, 0.82, 12, kar(R.kursun, 0.95), { faz: 0.2 }); S.torna("coKursun", m, [[0.91, g + HT + 0.05], [0.88, g + HT + 0.1], [0.83, g + HT + 0.12]], 32, kar(R.kursunK, 1.4), 3); }
  }
  function onBahce() {
    const b1 = HY + 2.35, tab = (a0, a1, p, q, h, c, n = 1, m = 1) => { for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const w = (a1 - a0) / n, k = (q - p) / m; S.kutu("coBeton", P(a0 + (i + 0.5) * w, p + (j + 0.5) * k), t, g - 0.6, w - 0.012, k - 0.012, h + 0.6, kar(c || sec(R.beton), 0.94 + r() * 0.1), 0.7); } };
    tab(-3.95, -1.06, HY - 0.05, b1, -0.05, 0, 3, 2); tab(1.06, 6, HY - 0.05, b1, -0.05, 0, 4, 2); tab(-1.05, 1.05, HY - 0.05, b1 + 0.05, -0.075, 0, 2, 2); tab(-1.05, 1.05, b1 + 0.05, b1 + 1.6, -0.17, 0, 2, 1); tab(-0.95, 1.1, b1 + 1.6, 13, -0.235, 0, 2, 4);
    // Terasın kenar taşları, yolun iki yanında eğimli bordür
    for (const [a0, a1] of [[-3.95, -1.06], [1.06, 6]]) S.kutu("coDuz", P((a0 + a1) / 2, b1 + 0.07), t, g - 0.6, a1 - a0, 0.13, 0.565, kar(R.beton[1], 0.92), 0.7);
    for (const s of [-1, 1]) { const M = hat([s * 1.13 - 0.06, b1 + 0.14], [s * 1.13 + 0.06, b1 + 0.14]); for (let i = 0; i < 4; i++) kutu("coDuz", M, 0.06, -0.6, 0.13, 0.62 - i * 0.055, i * 0.42, (i + 1) * 0.42, kar(sec(R.beton), 0.95)); }
    Y("Beton").duz(pol([[-5.3, 14], [7, 14], [7, b1], [-6, b1]]), null, g + Z0 + 0.012, R.toprak, 4);
    // Küçük taş babalar
    for (const [a, b] of [[-1.27, b1 - 0.14], [1.27, b1 - 0.14], [-3.75, b1 - 0.12]]) { const c = R.kesme[1]; for (const [w, h, q] of [[0.2, -0.05, 0.17], [0.23, 0.12, 0.05], [0.16, 0.17, 0.035]]) S.kutu("coDuz", P(a, b), t, g + h, w, w, q, kar(c, 0.95), 0.8); }
    // Soldaki moloz duvar parçası, ardında kahverengi sac kapı
    { const a0 = -4.35, a1 = -3.87, bb = 5.75, ek = { K: R.moloz, harc: kar(R.harc, 0.85), r, boy: [0.13, 0.24], en: [0.16, 0.42], g: 0.008, kose: 0.03, oyn: 0.01, pah: 0.024, kal: [-0.01, 0.03], dip: -0.012, ara: 0.18, ince: !cep }, F = hat([a0, bb], [a1, bb]), G = hat([a1, bb], [a1, HY - 0.02]), K = hat([a0, HY], [a0, bb]); orgu(Y("Tas"), Y("Harc"), F, { ...ek, u0: 0, u1: F.l, h0: -0.5, h1: 1.52 }); for (const Z of [G, K]) for (const [p, q, h] of [[0, 0.6, 1.52], [0.6, 1.3, 1.66], [1.3, Z.l, 1.8]]) orgu(Y("Tas"), Y("Harc"), (u, y, d = 0) => (Z === G ? G(u, y, d) : K(Z.l - u, y, d)), { ...ek, u0: p, u1: q, h0: -0.5, h1: h }); for (const [p, q, h] of [[bb - 0.6, bb, 1.52], [bb - 1.3, bb - 0.6, 1.66], [HY, bb - 1.3, 1.8]]) S.kutu("coTas", P((a0 + a1) / 2, (p + q) / 2), t, g + h - 0.02, a1 - a0 + 0.04, q - p, 0.1, kar(sec(R.moloz), 1.02), 0.7);
      const Z = hat([-6.0, 4.3], [a0, 4.3]); kutu("coBoya", Z, Z.l / 2, -0.25, Z.l, 1.98, -0.04, 0, R.sac); for (let u = 0.06; u < Z.l; u += 0.115) kutu("coBoya", Z, u, -0.25, 0.035, 1.98, 0, 0.022, kar(R.sac, 0.86)); tab(-6.0, -4.36, 4.3, 7.6, -0.2, 0, 1, 3); }
    // İri ağaç gövdesi (yaprağı bakışı kapatmasın diye yukarıda), sağda gül ve defne çalıları, duvar dibinde sarmaşık
    { const p0 = [-4.0, 7.0], L = [[0, 0, 0.36], [0.03, 0.25, 0.27], [0.12, 1.2, 0.235], [0.33, 3.2, 0.215], [0.55, 5.6, 0.19], [0.6, 7.6, 0.15]]; for (let i = 1; i < L.length; i++) { const f = (q) => V(p0[0] + q[0], p0[1] - q[0] * 0.3, Z0 - 0.1 + q[1]); for (let k = 0; k < 4; k++) { const m = (s) => { const A = L[i - 1], B = L[i]; return [A[0] + (B[0] - A[0]) * s, A[1] + (B[1] - A[1]) * s, A[2] + (B[2] - A[2]) * s]; }, A = m(k / 4), B = m((k + 1) / 4); cubuk(S, "coKabuk", f(A), f([B[0], B[1] + 0.02]), A[2], R.kabuk, 14); } } }
    for (const [a, b, z, q, H, n, L, boy] of [[4.75, HY + 1.1, -0.1, 0.95, 2.6, 2600, R.yaprak, 0.06], [3.35, HY + 2.9, Z0, 0.55, 1.15, 700, R.ot, 0.05], [4.4, HY + 3.4, Z0, 0.8, 0.8, 800, R.ot, 0.05], [2.2, HY + 3.1, Z0, 0.4, 0.4, 380, R.ot, 0.04], [2.1, HY + 0.16, -0.06, 0.17, 0.28, 170, R.ot, 0.035], [2.5, HY + 0.16, -0.06, 0.14, 0.24, 130, R.ot, 0.035], [3.6, HY + 0.18, -0.06, 0.2, 0.3, 170, R.ot, 0.035], [-3.4, HY + 3.4, Z0, 0.5, 0.4, 300, R.yaprak, 0.05]]) gurCali(S, "coYaprak", P(a, b), g + z, { R: q, H, n: n * 2.2, L, r, boy: boy * 0.8 });
    for (const [a, b, h, q, H, n] of [[-5.0, 5.3, 3.2, 1.0, 2.2, 3800], [-4.7, 6.2, 5.0, 1.5, 1.9, 4500], [-5.3, 8.2, 5.6, 1.7, 2.2, 4200]]) gurCali(S, "coYaprak", P(a, b), g + h, { R: q, H, n, L: R.yaprak, r, boy: 0.065 });
    for (let i = 0; i < (cep ? 40 : 220); i++) { const s = r() < 0.5 ? -1 : 1, a = s * (1.3 + r() * 4.2), b = b1 + 0.3 + r() * 5; ot(Y("Ot"), V(a, b, Z0), 0.05 + r() ** 2 * 0.16, r, R.ot, 4); } for (let i = 0; i < (cep ? 20 : 90); i++) { const a = (r() < 0.5 ? -1 : 1) * (0.9 + r() * 2.9); ot(Y("Ot"), V(a, HY + 0.03 + r() * 0.05, -0.05), 0.03 + r() * 0.07, r, R.ot, 4); }
  }
  function apartman() {
    const H = 12.5; APT.forEach((q, i) => { const M = hat(q, APT[(i + 1) % APT.length]), pn = [], L = M.l, w = 1.1; for (let k = 0; k < 4; k++) for (let x = 1.7; x < L - 1; x += 3.1) if (k || i !== 4) pn.push([x, k ? 0.9 + k * 3 : 1.35, w, k ? 1.35 : 0.8]); const D = pn.map(([x, h, a, b]) => D4(x - a / 2, x + a / 2, h, h + b)); pano("coSiva", M, D4(0, L, -0.8, 2.55), 0, renk("#c9bea9"), undefined, D.filter((d) => d[0][1] < 2.5)); pano("coSiva", M, D4(0, L, 2.55, H), 0, renk("#8f8c86"), undefined, D.filter((d) => d[0][1] > 2.5)); kutu(dz, M, L / 2, 2.5, L, 0.1, -0.1, 0.05, renk("#7a756c")); iz(T, "co", M, 0, L, 2.6, 7, { kay: i, w: 8, d: 0.01, delik: D.filter((d) => d[0][1] > 2.7 && d[2][1] < 6.9) }); iz(T, "co", M, 0, L, -0.3, 0.9, { ad: "Nem", kay: i, w: 8, d: 0.01 });
      for (const [x, h, a, b] of pn) { pano("coCam", M, D4(x - a / 2, x + a / 2, h, h + b), -0.15); yanlar("coSiva", M, [...D4(x - a / 2, x + a / 2, h, h + b), [x - a / 2, h]], 0, -0.15, renk("#8a857c")); for (const [u, y, c, e] of [[-a / 2 + 0.03, 0, 0.06, b], [a / 2 - 0.03, 0, 0.06, b], [0, 0, 0.05, b], [0, 0, a, 0.06], [0, b - 0.06, a, 0.06]]) kutu("coBoya", M, x + u, h + y, c, e, -0.15, -0.09, renk("#d8d5cc")); kutu(dz, M, x, h - 0.07, a + 0.2, 0.07, -0.1, 0.08, renk("#a9a398")); if (h < 2.5) for (let j = 1; j < 9; j++) cubuk(S, "coBoya", M(x - a / 2 + (j * a) / 9, h, 0.02), M(x - a / 2 + (j * a) / 9, h + b, 0.02), 0.008, R.demir, 4); } });
    Y("Beton").duz(pol(APT), null, g + H, R.beton[1], 4); silmeCok(Y("Duz"), pol(APT), g, [[0, H - 0.1, 0.8], [0.35, H - 0.05, 0.8], [0.35, H + 0.15], [0, H + 0.16]], renk("#a9a59c"));
  }
  o.yap = () => {
    const bos = (x, y) => { const [a, b] = ab(x, y); return a > -7 && a < 8 && b > -5 && b < 15; }; aralikAc(S, o, bos); bosalt(S, o, [[-7, 8, -5, 15]]); agacEkle(S, [["cinar", ...P(6.9, 0.6), 0.86, "ihlamur"], ["cinar", ...P(8.4, 5.2), 0.8, "ihlamur"], ["cinar", ...P(-6.4, 0.6), 0.75, "ihlamur"]]);
    for (let i = 0; i < 4; i++) yuz(i); ust(); onBahce(); apartman();
  };
  return o;
}
