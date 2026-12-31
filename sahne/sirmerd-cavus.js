// ŞİRMERD ÇAVUŞ TÜRBESİ (Aksaray, Murad Paşa Camii avlusu): dört kesme taş ayak üstünde sivri kemerli açık türbe, silmeli düz saçak, kaburgalı basık kubbe, içinde iki mermer sanduka.
// Dayanak: Commons'taki tek serbest fotoğraf. Ölçüler fotoğrafın kamera çözümünden; ölçek, bir kenarın yaklaşık 4 m olmasına göre.
// Tahminler: fotoğrafta görünmeyen güneydoğu ve güneybatı yüzler görünenlerin eşi sayıldı; avluyu saran duvarın görünmeyen parçaları sadeleştirildi. Taşlardaki yazılar okunamadığı için yazı konmadı.
// Yerel eksen: a kuzeybatı yüzüne bakanın sağına (güneybatı), b yüzden dışarı (kuzeybatı), h yukarı; (0, 0) türbenin ortası.
import { yum } from "./bursa-ortak.js";
import { cubuk } from "./hudayi.js";
import { kar, PI, profil, yayN, yayF, kemerTas, aralikAc } from "./cimcime-ortak.js";
import { ot, ag } from "./uc-kumbetler-orgu.js";
import { eskime, silmeCok } from "./surici-orgu.js";
import { tonoz } from "./ahmed-gazi-becin-ortak.js";
import { eksen, sahneO, bosalt, takimla, icinde } from "./sahabe-ortak.js";
import { D4 } from "./vezir-ortak.js";
import { hazireTas, tasYuz } from "./hazire-tas-ortak.js";
import { T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { doku } from "./dokular.js";
import { isle } from "./foto.js";
import { aMalzeme, siraOrgu, iz, pandantif, alem, agacEkle, taneT, surgunM, igneliAgac } from "./bulut-a-ortak.js";

const R = { tas: T_(["#e0ceb2", "#d9c6aa", "#e6d5ba", "#d1bea2", "#ddcaae"]), harc: renk("#b9a588"), silme: renk("#cbb797"), kubbe: renk("#b7aa95"), kaburga: renk("#a19480"), ic: T_(["#d8c09a", "#ccb38d", "#e0caa5"]), mermer: T_(["#cfc9bd", "#c4beb2", "#d6d0c5"]), sahide: T_(["#b7a68e", "#a99a83"]), bakir: renk("#b3694a"), demir: renk("#1d2724"), beton: T_(["#b9b4aa", "#aca79e", "#c3beb4"]), duvar: T_(["#c0b19b", "#b0a18c", "#ccbea8"]), krem: renk("#d9cfb8"), ot: T_(["#6c7a3e", "#7f8a4a", "#58682f"]) };
const HY = 2, PD = 0.05, IC = 1.39, W = 1.36, YS = 1.81, HK = 1.51, SV = 0.34, HP = 3.74, HT = 4.3; // yarı en, pano girintisi, iç yarı en, kemer yarı açıklığı, üzengi, kemer yüksekliği, sivrilik, pano üstü, saçak üstü
const KESIT = [[2.0, 4.31], [1.93, 4.36], [1.82, 4.47], [1.7, 4.64], [1.58, 4.8], [1.44, 4.95], [1.25, 5.13], [1.05, 5.3], [0.83, 5.46], [0.6, 5.6], [0.36, 5.71], [0.16, 5.77], [0.05, 5.785]];
const DUVAR = [[9.5, 0.6], [5.25, -1], [3.46, -1.65], [1.6, -4.8], [-0.3, -8], [-6.5, -9.6], [-13, -11]];

export function sirmerdCavus(S) {
  const X = eksen(S, [0, 0], 332, [13, 13], 0.06), { P, ab, W: V, g, hat, pol, t } = X, cep = !!S.cep, CAMI = [[-10.5, 3.1], [-19, 4.5], [-22, -9.5], [-34, 4], [-6.6, 24.8]];
  const o = sahneO(S, X, {
    yari: 2.6, tepe: 6.6, vakit: "ogle", icMalzeme: () => aMalzeme("sc", S.cep, 1520, (Y) => ({ ...tasYuz("sc", S.cep), ...surgunM("sc"), scBeton: isle(Mt({ map: doku(Y(taneT(1541, "#b7b1a7", ["rgba(70,64,58,.35)", "rgba(240,234,222,.4)", "rgba(120,104,88,.35)"])), { tam: true }), roughness: 0.97 }), "puruzlu", { uv: [4, 4], guc: 0.3, kabart: 0.6, doy: 0.04 }) })), icKat: g,
    hedefKay: [0, 0], bakisAyar: { u: -0.45, e: 0.03, d: 10.6, dik: { s: -0.6, e: 0.06, d: 15 } }, yayDar: [-5, 6], yama: { m: P(0, 1), y: 18 },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (Math.max(Math.abs(a), Math.abs(b)) < 2.35) { const p = Math.abs(a), q = Math.abs(b); return !(p > IC - 0.3 && q > IC - 0.3) && !(p < 1.35 && q > 0.25 && q < 1.65); } if (b < -1.4 - Math.max(0, 3.4 - a) * 1.55 || (a > 3.3 && b < 0)) return false; return a > -10 && a < 9 && b < 15 ? true : undefined; },
    dolu: [pol([[-HY, HY], [HY, HY], [HY, -HY], [-HY, -HY]])], alan: [["tasZ", pol([[-9, 14], [9, 14], [9, -1], [3.4, -1.8], [-0.4, -8], [-9, -9.6]])]], agac: [], yuru: [...P(-2, 9), ...P(-3, 4)]
  });
  o.ziyaret = () => [
    { yol: [V(-7.2, 12, 1.8), V(-6.2, 10.2, 1.65)], bak: V(0, 0, 2.35), ad: "Şirmerd Çavuş Türbesi", yazi: "Aksaray’da, Murad Paşa Camii’nin avlusundadır. Dört taş ayak üstünde kubbeli, yanları açık bir türbedir. Şirmerd Çavuş klasik devir askerlerindendir; mescidi de aynı adı taşır." },
    { yol: [V(-4.6, 7.6, 1.7), V(-1.2, 5.2, 1.6)], bak: V(0.1, 1.9, 2.5), ad: "Sivri kemerler", yazi: "Kesme taş ayakları sivri kemerler bağlar. Kemerleri demir çubuklar gerer. Taş yüzler yüzyılların yağmuruyla kararmıştır. Fotoğrafta görünmeyen arka yüzler, görünen yüzlerin eşi sayılarak yaklaşık çizildi." },
    { yol: [V(-3.6, 3.4, 1.65), V(-2.9, 1.0, 1.6)], bak: V(0.2, -0.1, 1.05), ad: "İki sanduka", yazi: "Kubbenin altında iki mermer sanduka yan yana durur. Baş ve ayak uçlarında uzun şahideler vardır. Yazıları fotoğraftan okunamadığı için burada yerine sade dal bezemesi çizildi. Burada ayakta, sessizce bir Fâtiha okunur." },
    { yol: [V(-3.0, 0.4, 1.6), V(-1.75, 0.0, 1.55)], bak: V(0.55, 0.45, 3.35), ad: "Kubbenin içi", yazi: "Kare yapıdan yuvarlak kubbeye köşelerdeki üçgen kavislerle geçilir. Kubbenin içinin yalnız alt parçası fotoğrafta görünür; üstü yaklaşık çizildi. Şirmerd Çavuş’un hayatı hakkında güvenilir bilgi bulunamadı." }
  ];
  o.insan = () => [];
  takimla(S, "sc", o, R.tas, R.harc, 1520); const { r, T_: T } = o, { Y, sec, pano, kutu } = T, ko = { K: R.tas, harc: R.harc };
  const KY = [[-HY, HY], [HY, HY], [HY, -HY], [-HY, -HY]], SIRA = [-0.3, 0.32, 0.66, 0.98, 1.3, 1.58, YS, 2.12, 2.44, 2.76, 3.08, 3.4, HP], N = (w, H, n = 32) => yayN(w, H, YS, SV, n, HY);

  function yuz(i) {
    const M = hat(KY[i], KY[(i + 1) % 4]), D = (u, h, d = 0) => M(u, h, d - PD), on = i === 0 || i === 3, G = 0.33, ton = eskime(r, { H: HP, ak: on ? 0.62 : 0.5, nem: 0.26, leke: 0.16, nemH: 0.9, akH: 1.7 });
    // Kemerli pano: taşlar kemer kuşağının altına girer
    const f = yayF(W + G * 0.62, HK + G * 0.62, 0, SV, 0), w0 = W + 0.045, kb = { h0: -0.3, h1: YS + HK + G * 0.62, y: YS, w: (h) => { if (h <= YS + 0.01) return [HY - w0, HY + w0]; let a = 0, b = W + G * 0.62; for (let k = 0; k < 18; k++) { const m = (a + b) / 2; f(m) > h - YS ? (a = m) : (b = m); } return [HY - a, HY + a]; } };
    siraOrgu(T, D, 0.26, 2 * HY - 0.26, SIRA, { ...ko, delik: [kb], ton }); siraOrgu(T, M, 0, 0.27, SIRA, { ...ko, ton, en: [0.4, 0.5] }); siraOrgu(T, M, 2 * HY - 0.27, 2 * HY, SIRA, { ...ko, ton, en: [0.4, 0.5] });
    pano("scDuz", D, [[0.27, YS], ...N(W + G * 0.5, HK + G * 0.5), [2 * HY - 0.27, YS], [2 * HY - 0.27, HP], [0.27, HP]], -0.01, kar(R.tas[1], 0.94));
    // Kemer kuşağı ve onu çeviren ince silme
    const A = N(W, HK), B = N(W + G, HK + G); kemerTas(Y("Tas"), D, A, B, 15, 0.022, () => kar(sec(R.tas), 0.9 + r() * 0.14), { dd: 0.02, bos: 0.0022, derz: kar(R.harc, 0.8) }); profil(Y("Duz"), D, [[HY - W - G, YS - 0.02], ...B, [HY + W + G, YS - 0.02]], [[-0.02, 0.022, 0.85], [-0.012, 0.048], [0.026, 0.046, 1.02], [0.045, 0.0, 0.62]], R.silme);
    for (const e of [-1, 1]) kutu("scDuz", D, HY + e * (W + G / 2 + 0.03), YS - 0.05, G + 0.09, 0.035, 0, 0.045, kar(R.silme, 0.94));
    // Köşe şeridiyle pano arasındaki dikey ve yatay silme
    profil(Y("Duz"), M, [[0.27, -0.05], [0.27, HP], [2 * HY - 0.27, HP], [2 * HY - 0.27, -0.05]], [[0.002, 0, 0.9], [-0.03, 0.0, 1.03], [-0.045, -0.028, 0.72], [-0.075, -0.02, 1.0], [-0.1, -PD, 0.66]], R.silme);
    siraOrgu(T, M, 0, 2 * HY, [HP, 4.04], { ...ko, ton: (u, h) => ton(u, h) * 0.95, en: [0.6, 1.2] });
    // Kemerin altı ve ayakların iç yüzleri
    tonoz(Y("Tas"), D, A, 0.02, -(HY - PD - IC), { r, renk: () => kar(sec(R.ic), 0.9 + r() * 0.12), derz: kar(R.harc, 0.75), en: [0.3, 0.6], sira: 0.3 });
    { const Z = -(HY - IC) + PD, ic = (u, h, d = 0) => D(2 * HY - u, h, Z - d); pano("scTas", ic, [[HY - IC, YS], ...N(W, HK), [HY + IC, YS], [HY + IC, YS + 1.72], [HY - IC, YS + 1.72]], 0, R.ic[1]); }
    for (const [h, b, e] of [[YS - 0.24, 0.07, 0.012], [YS - 0.17, 0.07, 0.03], [YS - 0.1, 0.1, 0.055]]) for (const s of [-1, 1]) kutu("scDuz", D, HY + s * (W + 0.045 - e / 2), h, e, b, -(HY - PD - IC) - 0.02, 0.012, kar(R.ic[0], 1.02));
    // Demir gergi
    cubuk(S, "scBoya", D(HY - W, YS + 0.03, -0.12), D(HY + W, YS + 0.03, -0.12), 0.022, R.demir, 8);
    iz(T, "sc", M, 0, 2 * HY, 2.5, 4.03, { d: 0.006, kay: i * 1.7, k: 0.8, w: 4, delik: [[[0.27, 2.51], [2 * HY - 0.27, 2.51], [2 * HY - 0.27, HP], [0.27, HP]]] }); iz(T, "sc", D, 0.36, 2 * HY - 0.36, YS + HK * 0.62, HP - 0.05, { d: 0.02, kay: i * 2.3, w: 5, delik: [[...N(W + G + 0.05, HK + G + 0.05).filter(([, h]) => h > YS + HK * 0.63).slice(1, -1)]].map((q) => [[q[0][0], YS + HK * 0.62 + 0.002], ...q, [q.at(-1)[0], YS + HK * 0.62 + 0.002]]) }); for (const [a, b] of [[0, 0.27], [2 * HY - 0.27, 2 * HY]]) iz(T, "sc", M, a, b, -0.02, 1.1, { ad: "Nem", d: 0.008, kay: i, w: 5 });
  }
  function govde() {
    for (let i = 0; i < 4; i++) yuz(i);
    const w = W + 0.045, z = HY - PD, S1 = SIRA.filter((h) => h <= YS + 0.01), on = eskime(r, { H: 3, ak: 0.1, nem: 0.2, leke: 0.1, nemH: 0.8 });
    for (const x of [-1, 1]) for (const y of [-1, 1]) { const ek = { K: R.tas, harc: R.harc, ton: on, en: [0.4, 0.7] }, A = [[x * w, y * IC], [x * w, y * z]], B = [[x * z, y * w], [x * IC, y * w]]; for (const [p, q] of [x * y > 0 ? (x > 0 ? A : A) : [A[1], A[0]], x * y > 0 ? B : [B[1], B[0]]]) { const Z = x > 0 ? hat(p, q) : hat(p, q); siraOrgu(T, Z, 0, Z.l, S1, ek); } }
    pandantif(S, "scKav", V, { q: IC, yb: YS, H: 1.56, HK: 0.9, renk: (f, k) => kar(R.ic[(Math.floor(f * 3.2) + Math.floor(k * 5)) % 3], (k > 1 ? 1.2 : 1.12) + 0.05 * Math.sin(f * 9 + Math.floor(k * 6) * 2)) });
    const p = pol(KY); silmeCok(Y("Duz"), p, g, [[0, 4.03, 0.8], [0.015, 4.05, 0.86], [0.03, 4.1, 0.84], [0.07, 4.15, 0.8], [0.125, 4.18, 0.78], [0.13, 4.2, 0.7], [0.17, 4.21, 0.62], [0.172, 4.285, 0.95], [0.13, HT, 0.9]], R.silme, kar(R.kubbe, 0.95)); for (let i = 0; i < 4; i++) iz(T, "sc", hat(KY[i], KY[(i + 1) % 4]), 0, 2 * HY, 3.3, 4.035, { d: 0.009, kay: 2 + i * 2.1, w: 7, delik: [[[0.27, 3.31], [2 * HY - 0.27, 3.31], [2 * HY - 0.27, HP], [0.27, HP]]] });
  }
  function kubbe() {
    const n = 16, m = KESIT.length - 1, k = cep ? 3 : 6, C = P(0, 0), at = (t, j, e = 0) => { const [q, h] = KESIT[j], kare = Math.min(1.12, 1 / Math.max(Math.abs(Math.cos(t)), Math.abs(Math.sin(t)))), s = Math.max(0, 1 - j / 4), R1 = q * (1 + (kare - 1) * s); return V(Math.cos(t) * (R1 + e), Math.sin(t) * (R1 + e), h + e * 0.5); };
    ag(Y("Duz"), (i, j) => { const t = (i / (n * k)) * 2 * PI, y = Math.abs(((i / k) % 1) - 0.5) * 2; return at(t, j, -0.035 * (1 - y * y) * Math.min(1, KESIT[j][0])); }, n * k, m, (i, j) => kar(R.kubbe, (0.86 + 0.14 * Math.sin(Math.floor(i / k) * 2.7 + 1) * 0.6 + (j < 3 ? -0.1 : 0.04))), (i, j) => [((i / (n * k)) * 9) / 4, j * 0.045]);
    for (let i = 0; i < n; i++) { const t = (i / n) * 2 * PI; for (let j = 1; j <= m - 1; j++) cubuk(S, "scDuz", at(t, j - 1, 0.0), at(t, j, 0.0), 0.046 * (0.55 + 0.45 * Math.min(1, KESIT[j][0])), R.kaburga, 7); }
    for (const [h, q] of [[4.72, 1.645], [5.3, 1.05]]) S.torna("scDuz", C, [[q + 0.005, g + h - 0.02], [q + 0.018, g + h], [q - 0.01, g + h + 0.022]], cep ? 32 : 64, kar(R.kubbe, 0.72), 6);
    alem(S, "scBoya", C, g + 5.76, 0.8, [[0.14, 0], [0.12, 0.05], [0.06, 0.08], [0.09, 0.13], [0.13, 0.2], [0.125, 0.25], [0.07, 0.31], [0.05, 0.36], [0.075, 0.4], [0.14, 0.47], [0.145, 0.53], [0.09, 0.61], [0.05, 0.65], [0.09, 0.7], [0.1, 0.74], [0.06, 0.79], [0.03, 0.83]], R.bakir, t, { q: 0.12, k: 0.026, ac: 0.8 });
  }
  function sandukalar() {
    const H = hazireTas(S, "sc", T, r), u = t, dz = "scMermer";
    for (const [b, a0, a1, ko2] of [[0.93, -1.22, 0.97, 0], [-0.9, -1.24, 0.95, 1]]) { const x = (a0 + a1) / 2, l = a1 - a0, c = R.mermer, k = (h, q, e, z) => S.kutu(dz, P(x, b), u, g + h, l + e, 0.92 + e, q, z, 0.8); k(-0.05, 0.15, 0.1, kar(c[1], 0.86)); k(0.1, 0.05, 0.05, kar(c[1], 0.78)); k(0.15, 0.53, 0, c[ko2]); k(0.68, 0.04, 0.03, kar(c[1], 0.9)); k(0.72, 0.065, 0.07, kar(c[2], 0.92));
      // Üstü toprak dolu çerçeve
      Y("Duz").dort(V(a0 + 0.14, b + 0.33, 0.79), V(a1 - 0.14, b + 0.33, 0.79), V(a1 - 0.14, b - 0.33, 0.79), V(a0 + 0.14, b - 0.33, 0.79), [0, 0, 0.5, 0, 0.5, 0.15, 0, 0.15], renk("#6f6350")); for (let i = 0; i < (cep ? 10 : 34); i++) ot(Y("Ot"), V(a0 + 0.2 + r() * (l - 0.4), b + (r() - 0.5) * 0.55, 0.78), 0.05 + r() * 0.09, r, R.ot, 4);
      for (const [a, h, w, uc, az] of [[a1 - 0.13, ko2 ? 1.18 : 1.12, 0.4, ko2 ? "sivri" : "duz", 242], [a0 + 0.13, 1.0, 0.36, "yay", 62]]) H.levha(P(a, b), g + 0.76, (az * PI) / 180, { w, H: h, e: 0.13, uc, cell: ko2 ? 1 : 0, c: kar(R.sahide[ko2], 1), eg: 0, ey: 0 }); }
  }
  function cevre() {
    // Yıkanmış çakıllı beton levhalar: türbeye çapraz uzanan derzler
    const f = 0.36, C = Math.cos(f), D = Math.sin(f), w = 3.1, q = 3.9, ic = (a, b) => a > -14 && a < 10 && b < 17 && b > -13 && !icinde(CAMI, a, b) && !icinde([...DUVAR, [-13, -40], [40, -40], [40, 0.6]], a, b);
    for (let i = -7; i < 7; i++) for (let j = -6; j < 7; j++) { const c = kar(sec(R.beton), 0.94 + r() * 0.1), n = 3; for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) { const z = (s, v) => { const X = (i + s) * w + 0.6 + (s === 0 ? 0.011 : s === 1 ? -0.011 : 0), Z = (j + v) * q + 1 + (v === 0 ? 0.011 : v === 1 ? -0.011 : 0); return [X * C - Z * D, X * D + Z * C]; }, k = [z(x / n, y / n), z((x + 1) / n, y / n), z((x + 1) / n, (y + 1) / n), z(x / n, (y + 1) / n)]; if (!k.every(([a, b]) => ic(a, b))) continue; Y("Beton").dort(...k.slice().reverse().map(([a, b]) => V(a, b, 0.0)), k.slice().reverse().flatMap(([a, b]) => [a / 4, b / 4]), c); } }
    { const p = [[-14, 17], [10, 17], [10, 0.6], [5.2, -1], [3.4, -1.7], [-0.3, -8], [-6.5, -9.6], [-10, -10]]; Y("Beton").duz(pol(p), null, g - 0.02, kar(R.beton[1], 0.4), 4); }
    // Avlu duvarı: babalı, alçak taş duvar; batıda demir parmaklık
    const K = R.duvar; for (let i = 0; i < DUVAR.length; i++) { const [a, b] = DUVAR[i], H = i < 3 ? 2.72 : 2.5; if (i) { const M = hat([DUVAR[i][0], DUVAR[i][1]], [DUVAR[i - 1][0], DUVAR[i - 1][1]]), L = M.l, h = 1.42, ton = eskime(r, { H: h, ak: 0.3, nem: 0.3, leke: 0.14, nemH: 0.5, akH: 0.7 }); siraOrgu(T, M, 0, L, [-0.3, 0.36, 0.72, 1.06, h], { K, harc: kar(R.harc, 0.7), ton, kose: 0.02, g: 0.005 }); kutu("scDuz", M, L / 2, h, L, 0.12, -0.42, 0.06, kar(K[2], 1.02)); { const A = hat([DUVAR[i - 1][0], DUVAR[i - 1][1]], [DUVAR[i][0], DUVAR[i][1]]); siraOrgu(T, (u, y, d = 0) => A(u, y, d + 0.36), 0, L, [-0.3, 0.5, 1.0, h], { K, harc: kar(R.harc, 0.8) }); }
        if (i > 3) { for (let u = 0.35; u < L - 0.3; u += 0.13) cubuk(S, "scBoya", M(u, h + 0.1, -0.18), M(u, 2.75, -0.18), 0.009, R.demir, 4); for (const y of [h + 0.2, 2.7]) cubuk(S, "scBoya", M(0, y, -0.18), M(L, y, -0.18), 0.014, R.demir, 5); kutu("scDuz", M, L / 2, 2.8, L, 0.26, -0.42, 0.06, R.krem); } }
      const c = P(a, b), u = [t[0] * 0.94 + X.n[0] * 0.34, t[1] * 0.94 + X.n[1] * 0.34]; let h = -0.3; for (const q of [0.62, 0.5, 0.46, 0.5, 0.48, H - 2.26]) { S.kutu("scTas", c, u, g + h, 0.54, 0.54, q - 0.006, kar(sec(K), 0.94 + r() * 0.1), 0.8); h += q; } S.kutu("scDuz", c, u, g + H, 0.64, 0.64, 0.09, K[2], 0.8);
      { const B = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => [c[0] + (u[0] * x - u[1] * y) * 0.31, c[1] + (u[1] * x + u[0] * y) * 0.31, g + H + 0.09]), z = [...c, g + H + 0.34]; for (let j = 0; j < 4; j++) Y("Duz").dort(B[j], B[(j + 1) % 4], z, z, [0, 0, 0.15, 0, 0.08, 0.08, 0.08, 0.08], kar(K[1], 0.95)); } }
  }
  o.yap = () => {
    const bos = (x, y) => { const [a, b] = ab(x, y); return a > -14 && a < 12 && b > -14 && b < 20; }; aralikAc(S, o, bos); bosalt(S, o, [[-14, 9, -10, 18]]);
    agacEkle(S, [["cinar", ...P(-9, -13), 0.8, "ihlamur"], ["cinar", ...P(12, 3), 0.8, "ihlamur"]]);
    govde(); kubbe(); sandukalar(); cevre(); igneliAgac(S, "sc", P(2.6, -5.2), g, { H: 14.5, R: 3.1, alt: 0.16, n: 4200, boy: 0.85, r, L: T_(["#3f5a2c", "#365027", "#4a6632", "#2f4624"]), kabuk: renk("#5b4636") });
  };
  void D4; void yum;
  return o;
}
