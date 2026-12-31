// ARAP BABA MESCİDİ VE TÜRBESİ (Harput, Elazığ): sarı kesme taş kare gövde, dilimli kurşun kubbe, tuğla örgülü kesik minare.
// Dayanak: Haluk Comertel'in Commons'taki tek fotoğrafı (CC BY 3.0) ve haritadaki iz. Kamera kuzey ve batı yüze göre çözüldü.
// Kubbe fotoğrafta kurşunludur. Tahminler: görünmeyen doğu ve güney yüzleri, taç kapının alçak duvar arkasında kalan alt kısmı.
// Yerel eksen: kuzeybatı köşe (0, 0); a sağa (batı), b kuzeye; gövde a -8,42..0, b -6,94..0; h yukarı (0 = minare dibindeki avlu).
import { cubuk } from "./hudayi.js";
import { kar, PI, aralikAc } from "./cimcime-ortak.js";
import { eksen, sahneO, takimla, bosalt } from "./sahabe-ortak.js";
import { D4 } from "./vezir-ortak.js";
import { ayikla } from "./fatma-hanim-ortak.js";
import { isle } from "./foto.js";
import { doku, tuval, rasgele } from "./dokular.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { kursunCiz, kursunKubbe } from "./hamza-bey-orgu.js";
import { bcMalzeme, inceTas, iz, molozT, plakaT, yolBosalt, yaprakKume, seritOt, dqYap, kabaYap } from "./bulut-c-ortak.js";
import { turler } from "./bulut-c-cevre.js";

const AZ = 350, G = 8.42, D = 6.94, H = 2.92, MN = [1.0, -4.2], MR = 1.11, AL = -2.9;
// Tuğla örgü: ince yatık tuğlalar, derin yatay derz (yükseklik haritası için gri eşi)
const tuglaT = (kab) => { const n = 2048, h = 1024, [c, x] = tuval(n, h), r = rasgele(1361), s = 44, sh = h / s, K = [[168, 116, 74], [156, 106, 66], [176, 124, 80], [146, 96, 60], [162, 110, 70], [182, 132, 88]]; x.fillStyle = kab ? "#303030" : "#6b4a30"; x.fillRect(0, 0, n, h); for (let j = 0; j < s; j++) { let u = -r() * 80; while (u < n) { const w = 56 + r() * 34, q = K[(r() * K.length) | 0], k = 0.88 + r() * 0.22, p = 5 + r() * 3; for (const o of [0, n]) { x.fillStyle = kab ? `rgb(${190 + r() * 50},${190},${190})` : `rgb(${q.map((v) => (v * k) | 0)})`; x.fillRect(u + 1.5 - (o && u + w > n ? n : 0), j * sh + p / 2, w - 3, sh - p); if (u + w <= n) break; } u += w; } } if (!kab) for (let i = 0; i < 9000; i++) { x.fillStyle = r() < 0.5 ? `rgba(70,40,22,${r() * 0.3})` : `rgba(228,184,140,${r() * 0.22})`; x.fillRect(r() * n, r() * h, 2 + r() * 9, 1 + r() * 3); } return c; };
const malzeme = (cep) => bcMalzeme("ar", cep, 1360, { mermer: {}, ek: (Y) => { const P = (c, uv, g, k, o = {}) => isle(Mt({ map: doku(Y(c), { tam: true }), roughness: 0.95, ...o }), "puruzlu", { uv, guc: g, kabart: k, doy: 0.02, dik: false }); return {
  arOyuk: P(inceTas(1363, 0.6), [1, 1], 0.75, 2.6), arDuz: P(inceTas(1364, 0.35), [1.1, 1.1], 0.4, 1.2), arHarc: Mt({ roughness: 1 }), arKur: Mt({ map: doku(Y(kursunCiz(1365)), { tam: true }), roughness: 0.5, metalness: 0.25 }), arTug: Mt({ map: doku(Y(tuglaT()), { tam: true }), bumpMap: doku(Y(tuglaT(1)), { tam: true }), bumpScale: 3, roughness: 0.95 }),
  arMol: Mt({ map: doku(Y(molozT(1362, 5.2, 1.04, 2560, 512, 0.27, 0.19, ["#a8977a", "#8f7f64", "#b8a888", "#9c8a6a", "#7f735e"], { harc: "#b3a07f", pay: 0.03, tugla: 0 })), { tam: true }), roughness: 0.95 }), arYer: P(plakaT(1366, [[196, 188, 172], [184, 176, 160], [206, 198, 184]], { m: 3.2, sira: 0.4, en: [0.4, 0.8], derz: "#9a907c", oyn: 0.06 }), [3.2, 3.2], 0.4, 0.8), arSiva: Mt({ roughness: 0.95 }), arBoya: Mt({ roughness: 0.6 }), arMet: Mt({ roughness: 0.55, metalness: 0.35 }), arYap: Mt({ roughness: 0.9, side: 2 }) }; } });
const SA = T_(["#b09469", "#9f855d", "#bca176", "#947853", "#a98d66", "#b59972", "#8c724e"]), BA = T_(["#c6ac83", "#bca176", "#cdb68f", "#b2976d", "#c0a67d"]), MO = T_(["#7d4432", "#6d3829", "#8a5240", "#5f3024"]), YS = T_(["#b69b6f", "#aa8f62", "#c0a67d", "#9d8661"]), BE = T_(["#fffaf0", "#f6efe0", "#fffdf6"]), SR = T_(["#dcbc86", "#d1af78", "#e4c896"]), YE = T_(["#56762f", "#6a8a3c", "#45602a"]);

export function arapBaba(S) {
  const X = eksen(S, [-3.7, 6.2], AZ, [4.2, 3.5], 0.3), { P, ab, W: V, g } = X, cep = !!S.cep, lr = (a, b, t) => a + (b - a) * t, yum = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
  // avlu: gövde köşesinden sağdaki ak kapaklı duvara
  const AV = [[-0.1, 0.02], [2.95, 4.35], [5.8, 2.1], [10, -1.2], [10, -8.2], [-0.1, -8.2]], ici = (L, a, b) => { let c = false; for (let i = 0, j = L.length - 1; i < L.length; j = i++) if (L[i][1] > b !== L[j][1] > b && a < ((L[j][0] - L[i][0]) * (b - L[i][1])) / (L[j][1] - L[i][1]) + L[i][0]) c = !c; return c; };
  const yerH = (a, b, h) => { const on = lr(-0.62, -0.28, yum((a + 3) / 7)), y = lr(-1.5, -2.5, yum((-a - 2) / 9)); if (ici(AV, a, b)) return -0.35; if (b > 4.05 && a > -3.6) { const t = yum((Math.max(Math.hypot(a - 6, b - 9) - 11, 0)) / 9); return lr(on, h - g, t); } const q = yum(Math.max(Math.abs(a + 3.5) - 9, b - 9, -b - 11, 0) / 8), z = b > -1 ? lr(y, on, yum((b - 3.4 + Math.max(0, -a - 3) * -0.6) / 6)) : a > 0 && b < -9.6 ? 0.9 : y; return lr(z, h - g, q); };
  const o = sahneO(S, X, {
    yari: 6, tepe: 5.9, vakit: "ogle", icMalzeme: () => malzeme(cep), icKat: g, merkez: P(-3, -3), hedefKay: [0, 0], bakisAyar: { u: 0.6, e: 0.2, d: 16.5, dik: { s: 0.56, e: 0.15, d: 23 } }, yayDar: [-6, 4], yama: { m: P(-1, 1), y: 17 },
    yer: (x, y, h) => { const [a, b] = ab(x, y); return g + yerH(a, b, h); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (a > -G - 0.3 && a < 0.3 && b < 0.3 && b > -D - 0.3) return false; if (Math.hypot(a - MN[0], b - MN[1]) < MR + 0.35) return false; if (ici(AV, a, b)) return a > 0.3 && b < 1.2 && b > -7.5 && a < 8; if (b < 4.8 && b > -9 && a < 7 && a > -11) return false; return undefined; },
    dolu: [], sil: (z) => { const m = z.m || [99, 99], [a, b] = ab(...m); return a > -12 && a < 12 && b > -14 && b < 5; }, alan: [], agac: [["cinar", ...P(3.4, -11.5), 1.2, "mese"], ["cinar", ...P(7, -13), 1.2, "mese"]], yuru: [...P(5, 10), ...P(12, 14)]
  });
  o.alttan = 1; o.insan = () => [];
  o.ziyaret = () => [
    { yol: [V(9.4, 12.6, 1.6), V(8, 10.6, 1.6)], bak: V(-2.6, -3, 2.3), ad: "Arap Baba Mescidi ve Türbesi", yazi: "Harput'ta sarı kesme taştan bir mescit; üstünü dilimli kurşun bir kubbe örter. Kaynağa göre türbe mescidin altındadır ve yapı 1279-80 yıllarına tarihlenir. Fotoğraf kuzey ve batı yüzünü gösterir; öteki iki yüz yaklaşık ve sade çizildi." },
    { yol: [V(3.6, 0.7, 1.6), V(2.9, -0.5, 1.6)], bak: V(-0.3, -2.05, 1.05), ad: "Taç kapı", yazi: "Kapı girintisinin iki yanındaki koyu kırmızı taşlar özgün işten kalmış görünür. Kemer ve içindeki oyuk zamanla aşınmıştır. Alçak duvarın arkasında kalan alt kısım fotoğrafta görünmediği için sade bırakıldı." },
    { yol: [V(5.6, -0.4, 1.6), V(4.6, -1.3, 1.6)], bak: V(1, -4.2, 1.5), ad: "Tuğla minare", yazi: "Minarenin yalnız alt kısmı ayaktadır: taş kaide üzerinde sık yatay sıralı tuğla gövde, üstünde alçak kurşun külah. Kaynak minarenin çinili olduğunu söyler; bu fotoğrafta çini seçilmediği için çizilmedi." },
    { yol: [V(-0.6, 8.4, 1.4), V(-1.6, 7.2, 1.3)], bak: V(-4.4, 0, -0.1), ad: "Kuzey duvarı", yazi: "Taş sıraları arasındaki derzler açık renkle doldurulmuştur. Zemin burada iner; aşağıdaki küçük pencere alt kata bakar. Alt katın içi görülmediği için çizilmedi. Arap Baba'nın kim olduğu kesin bilinmez. Bir Fâtiha okunur." }
  ];
  takimla(S, "ar", o, SA, renk("#d9c39a"), 1360); const { r, T_: T } = o, { pano, kutu, yanlar } = T, dq = dqYap(S), ton = (c, k = 0.07) => kar(c, 1 - k + r() * 2 * k), HR = renk("#dcc296"), kaba = kabaYap(dq, r, T.sec, (c, k = 0.04) => kar(c, 1 - k + r() * 2 * k), HR, { ad: "arOyuk", harcAd: "arHarc", cep });
  const KZ = (u, h, d) => V(u - G, d, h), BT = (u, h, d) => V(d, -u, h), GN = (u, h, d) => V(-u, -D - d, h), DG = (u, h, d) => V(-G - d, u - D, h);
  const SS = []; for (let h = AL; h < H - 0.4; h += 0.308 + r() * 0.03) SS.push(h); SS.push(H - 0.29, H); const S9 = [...SS.filter((h) => Math.abs(h + 1.05) > 0.12 && Math.abs(h + 0.33) > 0.12), -1.05, -0.33].sort((p, q) => p - q);
  function govde() {
    const P0 = [3.42, 4.17, -1.05, -0.33];
    kaba(KZ, KZ(4, 1, 40), () => 0, () => G, S9, () => SA, { en: [0.3, 0.62], bos: [P0] });
    kaba(GN, GN(4, 1, 40), () => 0, () => G, SS, () => SA, { en: [0.35, 0.7] }); kaba(DG, DG(4, 1, 40), () => 0, () => D, SS, () => SA, { en: [0.35, 0.7] });
    // küçük pencere: koyu boşluk, ahşap kasa
    yanlar("arDuz", KZ, D4(...P0), 0, -0.4, ton(SA[1])); pano("arBoya", KZ, D4(...P0), -0.28, [0.02, 0.02, 0.024]); const AH = renk("#6b4527"); for (const u of [3.45, 3.795, 4.14]) kutu("arBoya", KZ, u, -1.05, 0.05, 0.72, -0.2, -0.12, AH); for (const h of [-1.05, -0.38]) kutu("arBoya", KZ, 3.795, h, 0.75, 0.05, -0.2, -0.12, AH);
    // batı yüzü: üstte sıralı taş, taç kapı çevresi ayrı
    const u0 = 0.53, u1 = 3.34, ust = 1.88, SB = [-0.35, ...SS.filter((h) => h > -0.2)], BK = BT(3, 1, 40), KB = (u, h) => (r() < 0.25 ? SA : BA), S1 = SB.filter((h) => h < ust - 0.12).concat([ust]), S2 = [ust, ...SB.filter((h) => h > ust + 0.12)];
    kaba(BT, BK, () => 0, () => u0, S1, KB, { en: [0.25, 0.5] }); kaba(BT, BK, () => u1, () => D, S1, KB, { en: [0.3, 0.6] }); kaba(BT, BK, () => 0, () => D, S2, KB, { en: [0.28, 0.55] });
    // taç kapı: kırmızı taş zemin (yalnız kemer yukarısı), sarı taştan geniş pahlı kemer, içeride küçük oyuk
    const Y1 = (t) => { const m = 2.085, w = 1.255; return t < 0.5 ? [m - w * KY(t * 2), KH(t * 2, -0.35, 1.82)] : [m + w * KY(2 - t * 2), KH(2 - t * 2, -0.35, 1.82)]; }, KY = (s) => { const q = Math.max(0, (s - 0.42) / 0.58); return Math.pow(Math.max(0, 1 - Math.pow(Math.min(1, q), 1.9)), 0.62); }, KH = (s, a, b) => a + (b - a) * (s < 0.42 ? (s / 0.42) * 0.5 : 0.5 + 0.5 * Math.pow(Math.max(0, (s - 0.42) / 0.58), 0.9)), Y2 = (t) => { const m = 2.2, w = 0.84, s = t < 0.5 ? t * 2 : 2 - t * 2; return [m + (t < 0.5 ? -1 : 1) * w * KY(s), KH(s, -0.35, 1.33)]; };
    const N = cep ? 24 : 56, dA = Array.from({ length: N + 1 }, (_, i) => Y1(i / N)), dB = Array.from({ length: N + 1 }, (_, i) => Y2(i / N)), enA = (h, y) => { let b = 2.085; for (let i = 1; i <= N; i++) { const p = dA[i - 1], q = dA[i], lo = Math.min(p[1], q[1]), hi = Math.max(p[1], q[1]); if (h >= lo && h <= hi && hi > lo && (y < 0) === (i <= N / 2)) b = lr(p[0], q[0], (h - p[1]) / (q[1] - p[1])); } return h < -0.34 ? (y < 0 ? 0.83 : 3.34) : b; };
    for (const [s0, s1, K, e] of [[-0.35, 0.74, YS, [0.3, 0.5]], [0.74, ust, MO, [0.14, 0.3]]]) { const Z = [s0]; while (Z[Z.length - 1] < s1 - 0.3) Z.push(Z[Z.length - 1] + 0.26 + r() * 0.1); Z.push(s1); kaba(BT, BK, () => u0, (h) => enA(h, -1), Z, () => K, { en: e, d0: -0.012 }); kaba(BT, BK, (h) => enA(h, 1), () => u1, Z, () => K, { en: e, d0: -0.012 }); }
    kutu("arDuz", BT, u0 + 0.03, 0.72, 0.07, ust - 0.72, -0.01, 0.02, ton(BA[2])); kutu("arDuz", BT, u1 - 0.03, 0.72, 0.07, ust - 0.72, -0.01, 0.02, ton(BA[1]));
    // pahlı kemer halkası: iki kademe, taş taş
    const ort = dA.map((p, i) => [lr(p[0], dB[i][0], 0.42), lr(p[1], dB[i][1], 0.42)]), bak = BT(2.1, 0.8, 6); let u = 0, c = ton(YS[0]), say = 0; for (let i = 1; i <= N; i++) { if (--say < 0) { say = 1 + ((r() * 4) | 0); c = ton(T.sec(YS), 0.1); } const w = Math.hypot(dA[i][0] - dA[i - 1][0], dA[i][1] - dA[i - 1][1]), k = (L, d, j) => BT(L[j][0], L[j][1], d), uv = (d0, d1) => [[u, d0], [u + w, d0], [u + w, d1], [u, d1]]; dq("arOyuk", [k(dA, 0.03, i - 1), k(dA, 0.03, i), k(ort, 0.02, i), k(ort, 0.02, i - 1)], c, bak, uv(0, 0.3)); dq("arOyuk", [k(dA, 0.03, i - 1), k(dA, 0.03, i), k(dA, -0.02, i), k(dA, -0.02, i - 1)], kar(c, 0.8), BT(2.1, 9, 0), uv(0, 0.05)); dq("arOyuk", [k(ort, 0.02, i - 1), k(ort, 0.02, i), k(dB, -0.3, i), k(dB, -0.3, i - 1)], kar(c, 0.94), bak, uv(0.3, 0.7)); dq("arOyuk", [k(dB, -0.3, i - 1), k(dB, -0.3, i), k(dB, -0.85, i), k(dB, -0.85, i - 1)], kar(c, 0.85), BT(2.2, 0.4, -0.5), uv(0, 0.55)); u += w; }
    // oyuğun arkası: iri taşlar
    { const enB = (h, y) => { const s = (h + 0.35) / 1.68; let w = 0.84; for (let i = 0; i <= 200; i++) { const t = i / 200; if (KH(t, -0.35, 1.33) >= h) { w = 0.84 * KY(t); break; } if (i === 200) w = 0; } return 2.2 + y * w; }; kaba(BT, bak, (h) => enB(h, -1), (h) => enB(h, 1), [-0.35, 0.18, 0.56, 0.8, 0.94, 1.1, 1.22, 1.32], () => SA, { en: [0.4, 0.75], d0: -0.85 }); }
    // köşede aşınmış pilye ve ak harç yaması
    kutu("arOyuk", BT, 0.2, -0.35, 0.36, 1.85, 0, 0.06, ton(YS[3])); kutu("arOyuk", BT, 0.2, 1.5, 0.42, 0.26, 0, 0.075, ton(SA[3]));
    { const L = [[-0.12, -0.6], [-0.42, -0.6], [-0.4, -0.3], [-0.28, -0.1], [-0.3, 0.2], [-0.52, 0.42], [-0.45, 0.62], [-0.7, 0.8], [-0.62, 1.1], [-0.76, 1.32], [-0.55, 1.5], [-0.2, 1.46], [-0.1, 1.1], [-0.16, 0.7], [-0.05, 0.3], [-0.14, -0.1]]; pano("arSiva", KZ, L.map(([a, h]) => [a + G, h]).reverse(), 0.006, renk("#c4a777")); for (const [a, h, w, e] of [[-0.55, 1.1, 0.26, 0.24], [-0.4, 0.74, 0.3, 0.2], [-0.36, 0.02, 0.2, 0.24]]) kutu("arOyuk", KZ, a + G, h, w, e, 0, 0.014, ton(SA[3])); }
    // eğri büğrü bant: güneşte akmış saçak altı
    for (const [M, l] of [[KZ, G], [BT, D], [GN, G], [DG, D]]) { iz(T, "arNem", M, D4(0, l, H - 0.6, H), H, H - 0.6, 0.008, { en: 4, kay: l, c: [0.6, 0.52, 0.44] }); iz(T, "arNem", M, D4(0, l, M === BT ? -0.35 : -2.4, M === BT ? 0.2 : -1), M === BT ? -0.35 : -2.4, M === BT ? 0.2 : -1, 0.008, { en: 4, kay: l + 1, c: [0.7, 0.62, 0.52] }); }
  }
  const KU = renk("#a3b1c4"), KK = renk("#5c6572");
  function ortu() {
    for (const [M, l] of [[KZ, G], [BT, D], [GN, G], [DG, D]]) { kutu("arKur", M, l / 2, H - 0.01, l + 0.42, 0.22, -0.3, 0.21, KK); kutu("arKur", M, l / 2, H - 0.05, l + 0.2, 0.05, -0.2, 0.1, renk("#8a7a5e")); }
    const m = P(-G / 2, -D / 2), p = [[-G - 0.21, 0.21], [0.21, 0.21], [0.21, -D - 0.21], [-G - 0.21, -D - 0.21]].map((q) => P(...q)); kursunKubbe(S, "arKur", m, g + H + 0.21, { p, r: 3.02, H: 2.4, n: 22, etek: 0.36, us: 2.2, ek: [0.2, 0.42, 0.66], cita: 0.032, c: KU, K: cep ? 8 : 16 });
    const AM = renk("#5d5a3c"); S.torna("arMet", m, [[0.13, g + 5.86], [0.13, g + 5.94], [0.05, g + 6], [0.04, g + 6.1], [0.1, g + 6.18], [0.11, g + 6.24], [0.04, g + 6.33], [0.035, g + 6.42], [0.085, g + 6.49], [0.085, g + 6.55], [0.03, g + 6.63], [0.028, g + 6.7], [0.055, g + 6.75], [0.02, g + 6.81], [0.015, g + 6.86]], cep ? 8 : 14, AM);
    const hi = []; for (let i = 0; i <= 20; i++) hi.push(lr(-2.55, 2.55, i / 20)); const M = (u, h) => V(-G / 2 + u * 0.8, -D / 2 - u * 0.6, h); for (let i = 1; i <= 20; i++) { const q = (f) => M(Math.sin(f) * 0.095, 6.96 - Math.cos(f) * 0.095); cubuk(S, "arMet", q(hi[i - 1]), q(hi[i]), 0.012 * (1.2 - Math.abs(i - 10) / 11), AM, 5); }
  }
  function minare() {
    const c = P(...MN), n = cep ? 24 : 64, z = (R, f, h) => V(MN[0] + R * Math.sin(f), MN[1] + R * Math.cos(f), h), boru = (ad, R, h0, h1, ck, uvf) => { for (let i = 0; i < n; i++) { const f = (i / n) * 2 * PI, e = ((i + 1) / n) * 2 * PI; dq(ad, [z(R, f, h0), z(R, e, h0), z(R, e, h1), z(R, f, h1)], ck, z(9, (f + e) / 2, h0), uvf(i / n, (i + 1) / n, h0, h1)); } };
    boru("arTug", MR, 0.72, 3.32, [1, 1, 1], (p, q, a, b) => [[p * 2, 0], [q * 2, 0], [q * 2, 1], [p * 2, 1]]);
    const kv = (R) => (u, h, d) => z(R + d, u / MR, h), Q = kv(MR), top = 2 * PI * MR; // taş kaide sıraları
    const SK = [-0.35, 0.12, 0.42, 0.76]; for (let i = 1; i < SK.length; i++) { let u = r() * 0.3, u9 = u + top; while (u < u9 - 0.05) { const w = Math.min(u9 - u, 0.3 + r() * 0.35), ck = ton(T.sec(YS), 0.12), m = 4; for (let k = 0; k < m; k++) { const a = u + 0.008 + ((w - 0.016) * k) / m, b = u + 0.008 + ((w - 0.016) * (k + 1)) / m; dq("arOyuk", [Q(a, SK[i - 1] + 0.008, 0.03), Q(b, SK[i - 1] + 0.008, 0.03), Q(b, SK[i] - 0.008, 0.03), Q(a, SK[i] - 0.008, 0.03)], kar(ck, 0.86), Q((a + b) / 2, SK[i], 9), [[a, SK[i - 1]], [b, SK[i - 1]], [b, SK[i]], [a, SK[i]]]); } u += w; } } boru("arHarc", MR + 0.018, -0.35, 0.77, renk("#a38658"), () => undefined); 
    // pembemsi sıva yaması (fotoğrafta sağ alt)
    { const f0 = 0.55, f1 = 1.95, m = 16; for (let k = 0; k < m; k++) { const a = lr(f0, f1, k / m), b = lr(f0, f1, (k + 1) / m), t = (f) => 0.78 + 0.05 * Math.sin(f * 7); dq("arSiva", [z(MR + 0.045, a, -0.02), z(MR + 0.045, b, -0.02), z(MR + 0.045, b, t(b)), z(MR + 0.045, a, t(a))], renk("#dcc0a4"), z(9, a, 0.4)); } }
    boru("arSiva", MR + 0.22, -0.35, 0.03, renk("#6e6250"), () => undefined); for (let i = 0; i < n; i++) { const f = (i / n) * 2 * PI, e = ((i + 1) / n) * 2 * PI; dq("arSiva", [z(MR + 0.22, f, 0.03), z(MR + 0.22, e, 0.03), z(MR, e, 0.05), z(MR, f, 0.05)], renk("#6e6250"), z(1, f, 40)); }
    // alçak sekiz dilimli kurşun külah
    const R = 1.46; for (let i = 0; i < 12; i++) { const f = ((i + 0.3) / 12) * 2 * PI, e = ((i + 1.3) / 12) * 2 * PI; dq("arKur", [z(R, f, 3.26), z(R, e, 3.26), z(R, e, 3.4), z(R, f, 3.4)], KK, z(9, (f + e) / 2, 3.3), [[0, 0], [0.7, 0], [0.7, 0.12], [0, 0.12]]); dq("arKur", [z(R, f, 3.26), z(R, e, 3.26), z(MR - 0.05, e, 3.3), z(MR - 0.05, f, 3.3)], kar(KK, 0.6), z(0, 0, -9)); dq("arKur", [z(R, f, 3.4), z(R, e, 3.4), z(0.02, e, 4.02), z(0.02, f, 4.02)], KU, z(0, 0, 40), [[0, 0], [0.7, 0], [0.36, 1.5], [0.34, 1.5]]); cubuk(S, "arKur", z(R, f, 3.41), z(0.02, f, 4.03), 0.018, KU, 5); }
    S.torna("arMet", c, [[0.06, g + 4], [0.05, g + 4.06], [0.001, g + 4.09]], 8, KK);
  }
  // Alçak duvarlar: moloz gövde, ak taş kapak; avlu ve sokak döşemesi
  const kosu = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), t = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], n = [-t[1], t[0]]; return [(u, h, d) => V(p[0] + t[0] * u + n[0] * d, p[1] + t[1] * u + n[1] * d, h), l]; };
  function duvar(p, q, h0, h1, { ad = "arMol", c = [1, 1, 1], kl = 0.42, kap = 0.15, cik = 0.06, ks = 0, K = BE } = {}) {
    const [M, l] = kosu(p, q); pano(ad, M, D4(0, l, h0, h1 - kap), 0, c, (u, h) => [u / 5.2 + ks, h / 1.04 + ks]); pano(ad, (u, h, d) => M(l - u, h, -kl - d), D4(0, l, h0 - 1.6, h1 - kap), 0, c, (u, h) => [u / 5.2 + ks, h / 1.04 + ks]); pano(ad, (u, h, d) => M(-d, h, u - kl), D4(0, kl, h0 - 1, h1 - kap), 0, c, (u, h) => [u / 5.2, h / 1.04]); pano(ad, (u, h, d) => M(l + d, h, -u), D4(0, kl, h0 - 1, h1 - kap), 0, c, (u, h) => [u / 5.2, h / 1.04]);
    for (let u = -0.04; u < l + 0.03; ) { const w = Math.min(l + 0.04 - u, 0.8 + r() * 0.5); kutu("arDuz", M, u + w / 2, h1 - kap, w - 0.008, kap, -kl - cik, cik, ton(T.sec(K), 0.05)); u += w; } iz(T, "arNem", M, D4(0, l, h0, h0 + 0.4), h0, h0 + 0.4, 0.008, { en: 4, kay: ks, c: [0.75, 0.7, 0.6] });
  }
  function cevre() {
    const z = (ad, L, h, c, uv = L) => dq(ad, L.map((q) => V(...q, h)), c, V(0, 0, h + 30), uv); { const AA = [-4.4, -2.2, -1, 0, 1, 2, 3, 4, 14]; for (let i = 1; i < 9; i++) { const [p, q] = [AA[i - 1], AA[i]], y = (a) => lr(-0.62, -0.28, yum((a + 3) / 7)) + 0.035; dq("arYer", [V(p, 4.03, y(p)), V(q, 4.03, y(q)), V(q, 17.5, y(q)), V(p, 17.5, y(p))], [1, 1, 1], V(p, 9, 40), [[p, 4], [q, 4], [q, 17.5], [p, 17.5]]); } }
    dq("arYer", [V(-0.86, -1.3, -0.01), V(0, -0.8, -0.01), V(0, -3.36, -0.01), V(-0.86, -3.1, -0.01)], [0.9, 0.86, 0.8], V(0, -2, 40), [[0, 0], [1, 0], [1, 2.5], [0, 2.5]]);
    S.b("arYer").duz(AV.map((q) => P(...q)), null, g - 0.012, [1, 1, 1]);
    const [ME, le] = kosu([-0.1, 0.02], [2.95, 4.35]); pano("arMol", ME, D4(0, le, -2.4, -0.012), 0.005, [1, 1, 1], (u, h) => [u / 5.2, h / 1.04]);
    // önde iki ak kapaklı duvar
    duvar([2.62, 4.02], [-1.45, 4.02], -0.8, 0, { ks: 0.2 }); duvar([9.6, -0.95], [2.95, 4.52], -0.55, 0.55, { ks: 0.55 });
    // solda inen ak bordür
    { const [M, l] = kosu([-3, 7.6], [-9.5, 4.2]); for (let u = 0; u < l; u += 1.1) { const h = lr(-0.62, -1.6, u / l); kutu("arDuz", M, u + 0.55, h - 0.5, 1.09, 0.62, -0.3, 0, ton(BE[1])); } }
    // arkada avluyu çeviren sarı taş duvar, üstünde koyu duvar ve korkuluk
    { const [M, l] = kosu([10, -8.2], [0.2, -8.2]), S3 = [-0.35, 0, 0.3, 0.62, 0.95]; kaba(M, M(3, 1, 40), () => 0, () => l, S3, () => SR, { en: [0.3, 0.6] }); kutu("arDuz", M, l / 2, 0.95, l, 0.1, -0.5, 0.06, BE[0]); pano("arSiva", M, D4(0, l, 1, 1.68), -0.4, renk("#8b7a62")); kutu("arDuz", M, l / 2, 1.66, l, 0.1, -0.8, -0.34, renk("#c9b591")); const YK = renk("#dfe0d6"); for (const h of [1.92, 2.3]) kutu("arMet", M, l / 2, h, l, 0.035, -0.56, -0.53, YK); for (let u = 0; u < l; u += cep ? 0.4 : 0.14) kutu("arMet", M, u, 1.76, 0.014, 0.55, -0.552, -0.538, YK); }
    for (const [a, b, n] of [[1.2, 4.1, 26], [-1.2, 4.3, 18], [5.2, 2.9, 12], [-2.6, 7.6, 14]]) { yaprakKume(S, "arYap", V, [a, b + 0.16, -0.42], 0.26, 0.24, n * 8, YE, 0.045, r, {}); seritOt(S, "arYap", V, [a, b + 0.14, -0.62], 0.3, n, YE, r, { w: 0.008 }); }
    for (let i = 0; i < 24; i++) { const a = lr(-1.4, 9, r()), b = a < 2.6 ? 4.06 : lr(4.5, -0.9, (a - 2.95) / 6.65) + 0.05; seritOt(S, "arYap", V, [a, b, yerH(a, b + 0.2, g)], 0.1 + r() * 0.14, 8, YE, r, { w: 0.005, yat: 0.8, m: 3 }); }
  }
  o.yap = () => { turler(S, o); const bos = (x, y) => { const [a, b] = ab(x, y); return a > -13 && a < 12 && b > -11 && b < 20; }; aralikAc(S, o, bos); bosalt(S, o, [[-10, 11, -9, 5]]); ayikla(S, o, (x, y) => !bos(x, y)); yolBosalt(S, (x, y) => { const [a, b] = ab(x, y); return a > -9.5 && a < 11 && b > -9 && b < 18; }, { ot: 1 }); govde(); ortu(); minare(); cevre(); };
  return o;
}
