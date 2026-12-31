// ABDURRAHMAN PAŞA TÜRBESİ (Eyüpsultan): açık renk kesme küfeki taşından sekizgen gövde, yüzlerde ince silme çerçeve, iki sıra pencere, basık kurşun kubbe; iki taş döşeli yolun arasında, hazirenin ucunda.
// Dayanak: Commons'taki dört serbest fotoğraf (Karakalem 2026, Canercangul 2025). Ölçüler iki fotoğrafın birlikte perspektif çözümünden, taban ve yön OpenStreetMap'ten.
// Tahminler: güney ve doğu dışındaki beş yüz (fotoğrafı yok, görünen üç yüzün düzeniyle), hazire taşlarının sırası, batıdaki perde. İçin serbest fotoğrafı yok: çizilmedi.
// Yerel eksen: x doğu, y kuzey; (0, 0) türbenin ortası.
import { doku, rasgele, tuval } from "./dokular.js";
import { yum } from "./bursa-ortak.js";
import { renk, cokgenP } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { duzM, ot } from "./uc-kumbetler-orgu.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { ayikla } from "./fatma-hanim-ortak.js";
import { T_, Mt } from "./bursevi-hayrani-doku.js";
import { PI, kar, profil, aralikAc, levhaM } from "./cimcime-ortak.js";
import { orgu, dik, kemB, eskime, silmeCok, kubbe, soMalzeme } from "./surici-orgu.js";
import { cerceve, altPencere, silK, kufekiT, kufekiM, mermerM, yerM } from "./pasa-ortak.js";
import { cali } from "./vezir-ortak.js";
import { yuvarPetek, kapaF } from "./pasa-petek-ortak.js";
import { hazireTas, tasYuz } from "./hazire-tas-ortak.js";
import { kupTasT, sacPerde, mezarlar, yonV } from "./dort-turbe-ortak.js";
import { cevre30, YES } from "./cevre30.js";

const RK = 5.45, A = RK * Math.cos(PI / 8), HB = A * Math.tan(PI / 8), H = 7.8, AZ = 83.5; // köşe yarıçapı, yüz uzaklığı, yarım yüz, duvarın üstü, doğu yüzünün yönü
const R = {
  tas: T_(["#dfdace", "#dcd6c9", "#e2ddd2", "#dad3c5", "#ded9cd", "#d8d1c3"]), harc: renk("#c9c1b2"), silme: renk("#dcd6ca"), sove: T_(["#e2e3de", "#dcddd8", "#e6e6e2"]), petek: renk("#f8f6f1"), kursun: renk("#aeb4c0"), kursunK: renk("#4c4d53"), demir: renk("#2b2a28"), ahsap: renk("#8c3a28"),
  sac: renk("#a9adb3"), direk: T_(["#a39c92", "#b0a99f", "#97908a"]), yesil: renk("#3f5146"), topuz: renk("#a9aaa6"), alem: renk("#4a4d4c"), beyaz: renk("#e9e9e6"), mezar: T_(["#c9c8c4", "#bcbbb6", "#d5d4d0", "#aaa9a3"]), ot: T_(["#5f8a34", "#7a9c44", "#4d7328", "#8aa850"]), cali: T_(["#4f7a2c", "#658f38", "#41661f"]), duvar: T_(["#a49d92", "#b0a99e", "#989186"])
};
// Omuzları yuvarlak, tepesi düz çizgilerle sivrilen kemer
const sivF = (W, H, y = 0, x = 0) => (u) => { const s = Math.min(1, Math.abs(u - x) / W); return y + H * (0.64 * Math.sqrt(Math.max(0, 1 - s ** 2.6)) + 0.36 * (1 - s)); };
const sivN = (W, H, y = 0, n = 24, x = 0) => { const f = sivF(W, H, y, x), m = n >> 1; return Array.from({ length: n + 1 }, (_, i) => { const t = (i - m) / m, s = Math.sign(t) * Math.sin((Math.abs(t) * PI) / 2) * W; return [x + s, f(x + s)]; }); };
const levhaT = () => { const [c, x] = tuval(256, 320); x.fillStyle = "#ececea"; x.fillRect(0, 0, 256, 320); x.strokeStyle = "#9b9b98"; x.lineWidth = 4; x.strokeRect(5, 5, 246, 310); x.fillStyle = "#2c2c2b"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = "700 25px Arial, sans-serif"; x.fillText("ABDURRAHMAN PAŞA", 128, 120, 226); x.fillText("TÜRBESİ", 128, 160, 226); return c; };
export const apsMalzeme = (cep) => soMalzeme("aps", cep, 1653, (Y) => { const m = doku(Y(kufekiT(1654)), { tam: true }); return { ...tasYuz("aps", cep), apsTas: kufekiM(m), apsDuz: kufekiM(m), apsMermer: mermerM(Y, 1655, "#f2f1ee", 0.9), apsYol: yerM(Y, kupTasT(1656, [128, 123, 114], { sira: 34, en: [24, 50], renkO: 4 })), apsSac: Mt({ roughness: 0.42, metalness: 0.35 }), apsLevha: levhaM(levhaT(), cep, { roughness: 0.4 }) }; });

export function abdurrahmanPasa(S) {
  const C = [0, 0], g = S.ham(6, -5) + 0.03, W = (x, y, h) => [x, y, g + h], r = rasgele(1653), cep = !!S.cep, KZ = ((90 - AZ + 22.5) * PI) / 180, GOV = cokgenP(C, RK, 8, KZ);
  // Hazire perdesinin hattı: türbenin iki yanından başlar
  const DOGU = [[4.9, 2.9], [4.75, 6.0], [4.5, 11.5], [2.2, 20]], KAPI = [[4.72, 6.35], [4.64, 7.6]], BATI = [[-4.9, -2.4], [-12, -0.3], [-22, 2.6]];
  const hx = (y) => { for (let i = 1; i < DOGU.length; i++) if (y <= DOGU[i][1]) { const [a, b] = [DOGU[i - 1], DOGU[i]]; return a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]); } return 2; }, hy = (x) => { for (let i = 1; i < BATI.length; i++) if (x >= BATI[i][0]) { const [a, b] = [BATI[i - 1], BATI[i]]; return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]); } return 3; };
  const hazir = (x, y) => y > 2.6 ? x < hx(y) - 0.3 && y > (x < -4.9 ? hy(x) + 0.3 : 0) : x < -4.9 && y > hy(x) + 0.3;
  const yer = (x, y, h) => { const d = Math.hypot(Math.max(0, -14 - x, x - 17), Math.max(0, -17 - y, y - 13)), z = g - 0.04; return z + (h - z) * yum(0, 10, d); };
  const o = {
    C, g, W, T: (x, y) => [x, y], merkez: [0, 0], yari: 7, on: yonV(122), tepe: 12, vakit: "ogle", hedefKay: [0, 0], engeller: [], insanOto: 0, icKat: g, yama: { m: [0, -1], y: 17 }, icMalzeme: () => apsMalzeme(S.cep), yayDar: [-14, 16], yer,
    serbest: (x, y) => { if (Math.hypot(x, y) < 6.1) return false; if (hazir(x, y) && y < 22 && x > -23) return false; if (Math.abs(x - hx(y)) < 0.7 && y > 2.5 && y < 20) return false; return undefined; },
    dolu: [GOV], sil: (b) => { const [x, y] = b.m; return Math.hypot(x, y) < 6.5 || b.p.some(([a, c]) => a > -13 && a < 17.5 && c > -14 && c < 13) || b.p.some(([a, c]) => Math.hypot(a, c) < 6.2); },
    alan: [["tasZ", [[-14, -17], [15, -17], [14, -6], [9.5, 13], [4.6, 13], [4.8, 3], [-4.6, -2.6], [-14, 0.4]]], ["cim", [[-22, 2.8], [-5, -2], [4.6, 3], [4.4, 11.5], [2, 20], [-22, 20]]]],
    agac: [["servi", 13.6, 4.5, 1.25], ["servi", 13.2, 9.5, 1.15], ["servi", -9.4, 5.6, 1.2], ["servi", -5.5, 9.5, 1.05], ["servi", 0.4, 9.6, 1.0], ["servi", 1.6, 12.6, 1.15], ["servi", -1.4, 14.2, 1.1], ["servi", -3.4, 11.8, 1.05], ["servi", -1.6, 18, 1.2], ["servi", 1.2, 16.4, 1.15], ["servi", -12.5, 7.5, 1.0], ["servi", -10.5, 13.5, 1.1], ["servi", -17, 9, 0.95], ["servi", 0.2, 19.6, 1.15], ["servi", -5.6, 16.5, 1.1], ["servi", -8.6, 15, 1.05], ["cam", -8.5, 3.2, 0.6]], yuru: [13.5, -9, 0, 0]
  };
  o.bakisSec = () => { const dikey = globalThis.innerWidth < globalThis.innerHeight * 0.8; o.bakis = { u: yonV(dikey ? 130 : 124), e: dikey ? 0.14 : 0.07, d: dikey ? 27 : 17 }; }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [W(13.6, -9.4, 2.2), W(12.6, -8.6, 2.0)], bak: W(0, 0, 4.9), ad: "Abdurrahman Paşa Türbesi", yazi: "Sultan İbrahim devrinde sarayın Bâbüssaâde ağası, sonra Mısır valisi olan Abdurrahman Paşa ile Hazine Ağası Hasan Ağa’ya aittir. Kesme taştan, sekiz kenarlı ve kubbelidir. Güney ve doğu yüzleri fotoğraflara göre, görünmeyen arka yüzleri yaklaşık çizildi." },
    { yol: [W(9.4, -9.6, 1.8), W(8.2, -7.9, 1.75)], bak: W(...[yonV(128.5)[0] * A, yonV(128.5)[1] * A], 3.5), ad: "Pencereli yüz", yazi: "Her yüzü ince bir silme çevirir. Altta mermer çerçeveli, demir parmaklıklı dikdörtgen pencere; üstte sivri kemerli, yuvarlak gözlü pencere vardır." },
    { yol: [W(9.2, -1.5, 1.75), W(8.4, 5.2, 1.7)], bak: W(4.2, 7.1, 1.25), ad: "Hazire kapısı", yazi: "Türbenin yanındaki hazireye bu demir kapıdan bakılır. Mezar taşlarının sırası yaklaşık, üzerleri okunur yazı yerine bezemeyle çizildi. Türbede iki sanduka vardır; içinin serbest fotoğrafı bulunamadığı için ziyaret burada biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  const T = takim(S, "aps", { r, L: R.tas, dz: R.harc }), { Y, sec, pano, yanlar, kutu } = T, BO = cep ? { boy: [0.38, 0.52], en: [0.7, 1.5] } : { boy: [0.26, 0.42], en: [0.45, 1.25] };
  const sv = 0.21, pw = 0.59, p0 = 0.52, p1 = 2.54, uw = 0.57, u0 = 3.63, uy = 5.8, uH = 0.58;
  function yuzCiz(k) {
    const M = duzM(C, ((AZ + 45 * k) * PI) / 180, A, g), on = k < 3 || k === 7, f = sivF(uw, uH, uy), ton = eskime(r, { H, ak: 0.3, nem: 0.95, leke: 0.1, nemH: 0.8, akH: 1.6 });
    orgu(Y("Tas"), Y("Harc"), M, { u0: -HB, u1: HB, h0: -0.5, h1: H, g: 0.0055, kose: 0.012, oyn: 0.005, pah: 0.013, kal: [-0.008, 0.012], dip: -0.016, K: R.tas, harc: R.harc, ara: 0.03, r, ton, delik: [dik(0, pw + sv, p0 - sv * 0.95, p1 + sv), kemB(0, uw, u0, uy, uH, sivF(uw, uH), uw)], ...BO, ...(on || cep ? {} : { boy: [0.36, 0.48], en: [0.7, 1.4] }) });
    // Yüzü çeviren çift çizgili ince silme
    for (const [e, q, d] of [[0, 0.075, 0.075], [0.11, 0.04, 0.04]]) cerceve(Y("Duz"), M, -1.42 + e, 1.42 - e, 0.16 + e, 7.56 - e, q, d, R.silme, true);
    altPencere(S, T, "aps", M, 0, pw, p0, p1, { sv, cs: R.sove, demir: R.demir, ahsap: R.ahsap, d: 0.06, silme: 0.045, a: cep ? 0.24 : 0.15 });
    const N = sivN(uw, uH, uy), F = kapaF(N, u0); yanlar("apsDuz", M, [...F, F[0]], 0.0, -0.3, kar(R.silme, 0.86)); yuvarPetek(T, "aps", M, F, f, 0, uw, u0, uy + uH, -0.17, R.petek, { p: 0.228, q: 0.262, a: 0.074, b: 0.074, cam: [3.2, 3.2, 3.2] });
    if (!cep) for (let j = 0, h = u0 + 0.118; h < uy + uH - 0.1; h += 0.131, j++) for (let i = -3; i <= 3; i++) { const u = (i + (j % 2) / 2) * 0.228; if (Math.abs(u) > uw - 0.1 || h + 0.075 > f(u) - 0.018) continue; pano("apsBoya", M, Array.from({ length: 8 }, (_, q) => [u + 0.034 * Math.cos((q * PI) / 4), h + 0.034 * Math.sin((q * PI) / 4)]), -0.265, R.kursunK); }
    pano("apsDuz", M, N.concat([[uw, uy + uH + 0.02], [-uw, uy + uH + 0.02]]), -0.004, kar(R.silme, 0.98)); kutu("apsKursun", M, 0, u0 - 0.09, 2 * uw + 0.14, 0.08, -0.16, 0.05, kar(R.kursunK, 1.1));
    profil(Y("Duz"), M, sivN(0.98, 1.0, 5.72, 28), [[-0.02, 0, 0.6], [0, 0.045, 0.95], [0.045, 0.05, 1.04], [0.055, 0.02, 0.6], [0.085, 0.02, 1], [0.1, 0, 0.6]], R.silme); // kemerin üstündeki ikinci çizgi
  }
  function govde() {
    for (let k = 0; k < 8; k++) yuzCiz(k); const p = GOV, c = R.silme;
    silmeCok(Y("Duz"), p, g + H - 0.02, [[0, -0.14, 0.6], [0.06, -0.12, 0.95], [0.07, -0.05, 0.75], [0.05, 0.02, 0.6], [0.08, 0.1, 1.0], [0.12, 0.12, 0.7], [0.17, 0.2, 0.92], [0.2, 0.27, 1.0], [0.22, 0.28, 0.7], [0.25, 0.3, 0.85]], c);
    silmeCok(Y("Kursun"), p, g + H + 0.26, [[0.27, 0, 0.55], [0.31, 0.0, 0.5], [0.33, 0.14, 0.62], [0.31, 0.17, 0.85], [-1.2, 0.6, 1.25]], R.kursunK.map((v, i) => v * 0.55 + R.kursun[i] * 0.3)); Y("Kursun").duz(p.map(([x, y]) => [x * 0.8, y * 0.8]), null, g + H + 0.84, kar(R.kursun, 0.8), 4);
    for (let i = 0; i < 8; i++) { const a = p[i], b = p[(i + 1) % 8]; for (let q = 0; q < 7; q++) { const t = (q + 0.5) / 7, e = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], n = Math.hypot(...e); cubuk(S, "apsKursun", W(e[0] * (1 + 0.325 / n), e[1] * (1 + 0.325 / n), H + 0.27), W(e[0] * (1 + 0.325 / n), e[1] * (1 + 0.325 / n), H + 0.41), 0.012, kar(R.kursunK, 0.7), 4); cubuk(S, "apsKursun", W(e[0] * (1 + 0.31 / n), e[1] * (1 + 0.31 / n), H + 0.44), W(e[0] * (1 - 1.15 / n), e[1] * (1 - 1.15 / n), H + 0.86), 0.018, kar(R.kursun, 0.8), 4); } }
    const z = g + 8.55; kubbe(S, "apsKursun", C, z, 3.5, 2.74, 24, R.kursun); S.torna("apsKursun", C, [[3.26, z + 0.98], [3.28, z + 1.005], [3.24, z + 1.03]], cep ? 32 : 60, kar(R.kursun, 0.9)); S.torna("apsKursun", C, [[0.2, z + 2.7], [0.13, z + 2.78], [0.1, z + 2.9], [0.17, z + 2.98], [0.24, z + 3.1], [0.22, z + 3.22], [0.1, z + 3.32], [0.12, z + 3.38], [0.06, z + 3.44], [0.004, z + 3.5]], 16, R.alem);
  }
  const D0 = (x, y) => g + (yer(x, y, S.ham(x, y)) - g);
  function perde() {
    const hat = (a, b, sac = 1) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (sac) sacPerde(S, "apsSac", a, b, D0, 1.85, R.sac, r); const P = (t, h, d = 0) => { const x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t; return [x - ((b[1] - a[1]) / l) * d, y + ((b[0] - a[0]) / l) * d, D0(x, y) + h]; }, n = Math.round(l / 0.62); parmak(P, l, n); };
    // Sacın arkasından görünen, uçları sivri kemerli demir korkuluk
    const parmak = (P, l, n) => { for (const h of [1.95, 2.18]) cubuk(S, "apsBoya", P(0, h, 0.12), P(1, h, 0.12), 0.016, R.yesil, 5); for (let i = 0; i < n; i++) { const t0 = (i + 0.2) / n, t1 = (i + 0.62) / n, tm = (t0 + t1) / 2, Z = [[t0, 1.6], [t0, 2.3], [t0 + (tm - t0) * 0.35, 2.42], [tm, 2.5], [t1 - (t1 - tm) * 0.35, 2.42], [t1, 2.3], [t1, 1.6]]; for (let q = 1; q < Z.length; q++) cubuk(S, "apsBoya", P(Z[q - 1][0], Z[q - 1][1], 0.12), P(Z[q][0], Z[q][1], 0.12), 0.014, R.yesil, 5); if (!cep) for (const t of [t0, t1]) for (const h of [1.95, 2.18]) S.torna("apsBoya", P(t, 0, 0.12).slice(0, 2), [[0.004, P(t, h - 0.035, 0.12)[2]], [0.034, P(t, h - 0.018, 0.12)[2]], [0.034, P(t, h + 0.018, 0.12)[2]], [0.004, P(t, h + 0.035, 0.12)[2]]], 6, R.topuz); } };
    hat(DOGU[0], [KAPI[0][0], KAPI[0][1] - 0.22]); hat([KAPI[1][0], KAPI[1][1] + 0.22], DOGU[2]); hat(DOGU[2], DOGU[3]); for (let i = 1; i < BATI.length; i++) hat(BATI[i], BATI[i - 1]);
    // Kapı: başı yuvarlatılmış iki taş dikme, aralarında topuzlu demir kapı
    const a = KAPI[0], b = KAPI[1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], K = (u, h, d = 0) => { const x = a[0] + t[0] * u + t[1] * d, y = a[1] + t[1] * u - t[0] * d; return [x, y, g + h]; };
    for (const u of [-0.2, l + 0.2]) { const c = R.direk[u < 0 ? 0 : 1], p = K(u, 0, 0); S.kutu("apsTas", [p[0], p[1]], t, g - 0.3, 0.42, 0.42, 2.45, c, 0.85); S.torna("apsTas", [p[0], p[1]], [[0.27, g + 2.14], [0.25, g + 2.24], [0.2, g + 2.38], [0.11, g + 2.47], [0.004, g + 2.5]], cep ? 10 : 18, c); }
    for (const [u, h, w, q] of [[0.03, 0.06, 0.05, 2.02], [l - 0.03, 0.06, 0.05, 2.02], [l / 2, 0.06, l, 0.05], [l / 2, 2.04, l, 0.05]]) kutu("apsBoya", K, u, h, w, q, -0.02, 0.02, R.yesil); for (const h of [0.22, 0.36, 1.18, 1.32, 1.82, 1.96]) cubuk(S, "apsBoya", K(0, h), K(l, h), 0.011, R.yesil, 5); for (let i = 0; i < 6; i++) { const u = 0.12 + (i * (l - 0.24)) / 5, s = i % 2 ? -1 : 1, e = (l - 0.24) / 5; cubuk(S, "apsBoya", K(u, 0.08), K(u, 2.12), 0.012, R.yesil, 5); cubuk(S, "apsBoya", K(u, 2.12), K(u + (s * e) / 2, 2.26), 0.012, R.yesil, 5); for (const h of [0.22, 0.36, 1.18, 1.32, 1.82, 1.96]) S.torna("apsBoya", K(u, 0).slice(0, 2), [[0.004, g + h - 0.034], [0.034, g + h - 0.016], [0.034, g + h + 0.016], [0.004, g + h + 0.034]], 6, R.topuz); }
    pano("apsLevha", (u, h, d = 0) => K(l + 0.2 + u, h, 0.222 + d), [[-0.15, 1.42], [0.15, 1.42], [0.15, 1.8], [-0.15, 1.8]], 0, [1, 1, 1], (u, h) => [(u + 0.15) / 0.3, (h - 1.42) / 0.38]);
    kutu("apsTas", K, l / 2, -0.2, l + 0.1, 0.24, -0.28, 0.24, R.direk[1]);
  }
  function cevre2() {
    const p = [[-14, -17], [15, -17], [14, -6], [9.5, 13], [4.85, 13], [4.95, 2.9], [-4.95, -2.35], [-14, 0.3]]; Y("Yol").duz(p, null, g + 0.006, [1, 1, 1], 4);
    const Hz = hazireTas(S, "aps", T, r), z = D0; mezarlar(S, Hz, 46, (q) => { const x = -19 + q() * 23, y = -1 + q() * 17; return hazir(x, y) && Math.hypot(x, y) > 6.4 && !(x > 1.4 && Math.abs(y - 7) < 1.3) ? [x, y] : null; }, z, r, R.mezar, 150);
    // Doğudaki yol kenarı: alçak taş duvar, üstünde yeşil korkuluk
    for (const [a, b] of [[[13.0, 0.5], [9.9, 13]]]) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n = [-t[1], t[0]], M = (u, h, d = 0) => [a[0] + t[0] * u + n[0] * d, a[1] + t[1] * u + n[1] * d, D0(a[0] + t[0] * u, a[1] + t[1] * u) + h], Mi = (u, h, d = 0) => M(l - u, h, d); orgu(Y("Tas"), Y("Harc"), Mi, { u0: 0, u1: l, h0: -0.3, h1: 0.95, g: 0.006, kose: 0.02, oyn: 0.008, kal: [0, 0.012], K: R.duvar, harc: kar(R.harc, 0.8), ara: 0.16, r, boy: [0.28, 0.4], en: [0.4, 0.95] }); for (let u = 0; u < l - 0.1; u += 1.1) { const q = Math.min(1.1, l - u), c = M(u + q / 2, 0, -0.14); S.kutu("apsTas", [c[0], c[1]], t, c[2] + 0.95, q - 0.01, 0.42, 0.12, kar(sec(R.duvar), 1.08), 0.8); } for (const h of [1.2, 1.75]) cubuk(S, "apsBoya", M(0, h, -0.14), M(l, h, -0.14), 0.018, R.yesil, 5); for (let u = 0.1; u < l; u += cep ? 0.3 : 0.16) cubuk(S, "apsBoya", M(u, 1.05, -0.14), M(u, 1.85, -0.14), 0.011, R.yesil, 4); const s = M(0, 0, -0.14); S.kutu("apsTas", [s[0], s[1]], t, s[2] - 0.3, 0.44, 0.46, 2.3, R.direk[1], 0.8); }
    // Türbe dibindeki ve yol aralarındaki otlar
    for (let i = 0; i < (cep ? 260 : 2000); i++) { const f = (60 + r() * 185) * (PI / 180), e = A / Math.max(0.924, Math.cos((((f * 180) / PI - AZ + 22.5 + 360) % 45 - 22.5) * (PI / 180))) + 0.06 + r() ** 2 * 0.42; if (Math.sin(f * 3.1) + r() * 1.5 < 0.05) continue; ot(Y("Ot"), W(Math.sin(f) * e, Math.cos(f) * e, 0), 0.04 + r() ** 2 * 0.12, r, R.ot, 6); }
    for (const [f, q, h] of [[106, 0.2, 0.38], [139, 0.24, 0.42], [152, 0.16, 0.24], [160, 0.15, 0.22], [178, 0.17, 0.26]]) { const e = A / Math.cos((((f - AZ + 22.5 + 360) % 45) - 22.5) * (PI / 180)) + q * 0.75, a = (f * PI) / 180; cali(S, "aps", [Math.sin(a) * e, Math.cos(a) * e], g - 0.05, { R: q, H: h, n: cep ? 50 : 150, L: R.cali, r, boy: 0.055 }); }
    { const a = [13.4, -1.9], t = [-0.909, -0.416], n = [0.416, -0.909]; for (let s = 0; s < 9; s++) for (let u = 2 - r() * 0.6; u < 18;) { const bor = s < 2, q = bor ? 0.45 + r() * 0.5 : 0.95, w = bor ? 0.3 : 0.62, d = bor ? s * 0.32 + 0.15 : 0.98 + (s - 2) * 0.64, m = u + q / 2, k = 0.86 + r() * 0.2, x = a[0] + t[0] * m + n[0] * d, y = a[1] + t[1] * m + n[1] * d; u += q; if (Math.hypot(x, y) < 6.6 || y < -16.6) continue; S.kutu("apsTas", [x, y], t, g - 0.12, q - 0.02, w, 0.135, (bor ? [0.27, 0.25, 0.22] : [0.3, 0.3, 0.31]).map((v) => v * k), 0.9); } } // yolun taş bordürü ve ötesindeki plaka döşeme
    for (let i = 0; i < (cep ? 60 : 320); i++) { const t = r(), x = 11.3 - t * 14.5 + (r() - 0.5) * 0.4, y = -3.0 - t * 6.6 + Math.sin(t * 9) * 0.2 + (r() - 0.5) * 0.3; if (Math.sin(t * 40) + r() < 0.4) continue; ot(Y("Ot"), W(x, y, 0), 0.03 + r() ** 2 * 0.1, r, R.ot, 4); }
  }
  o.yap = () => { const bos = (x, y) => (x > -14 && x < 15 && y > -18 && y < 13) || (hazir(x, y) && x > -22 && y < 20); aralikAc(S, o, bos); ayikla(S, o, (x, y) => !bos(x, y)); govde(); perde(); cevre2(); };
  // Çevre (30. tur): yalnız fotoğraflarda görülen parçalar
  return cevre30(S, o, (A) => {
    // Mezarlığın arasından geçen Arnavut kaldırımı yol, iki kenarında ot, yol kenarında ahşap direk ve servi sırası
    A.serit("Arnavut", [11.6, -13], [7.2, 12.6], 4.6, { ust: 0.07, c: [2.6, 2.5, 2.35] }); A.tarh([5.3, 3.4], [4.9, 12.6], 0.45, { h: 0.22, sik: 110, by: 0.06, K: YES.acik }); A.tarh([11.6, 0.5], [9.7, 12.6], 0.8, { h: 0.3, sik: 110, by: 0.07, K: YES.acik });
    A.direkCubuk([11.9, 7.4, S.h(11.9, 7.4) - 0.1], [11.8, 7.4, S.h(11.9, 7.4) + 7.2], 0.075, "#4a3d31", "Ahsap", 8);
  });
}
