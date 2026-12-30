// AHMED PÎR EDİRNEVÎ TÜRBESİ (Eyüpsultan): üç sıra tuğla, bir sıra kesme taşla örülü, düz saçaklı küçük türbe; solunda pencereli yüksek hazire duvarı, sağında alçak duvar.
// Dayanak: Commons'taki beş cephe fotoğrafı (Karakalem, Canercangul) ve kitabe yakın çekimi (Ali Osman Dilekoğlu); OpenStreetMap yapı sınırı (6,5 x 7,9 m). Yükseklikler cephe eninden ölçüldü.
// Tahminler: arka ve sol yüz, iki yandaki duvarların uzunluğu, hazirenin iç düzeni. İçinin serbest fotoğrafı bulunamadığı için içi yapılmadı.
// Yerel eksen: a cepheye bakanın sağına (kuzey), b sokağa (doğu); (0, 0) ön yüzün ortası, h kaldırımdan.
import { yum } from "./bursa-ortak.js";
import { rasgele } from "./dokular.js";
import { ccw } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { duzM, ot } from "./uc-kumbetler-orgu.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { sivF, sivN, kemerTas } from "./ahmed-gazi-becin-ortak.js";
import { ayikla } from "./fatma-hanim-ortak.js";
import { PI, kar, yayN, aralikAc } from "./cimcime-ortak.js";
import { orgu, dik, kemB, eskime, silmeCok, lokma } from "./surici-orgu.js";
import { kirSer } from "./bulut-d-ortak.js";
import { hazireTas } from "./hazire-tas-ortak.js";
import { kemerKose } from "./kemer-kose.js";
import { apMalzeme, R } from "./ahmed-pir-doku.js";

const AZ = (75.8 * PI) / 180, A = 3.25, DP = 7.9, H = 4.66, SOL = -17, SAG = 15; // H silmenin altı
// Örgü: [alt, üst, tuğla mı]
const SIRA = [[-0.5, 0.43, 0], [0.43, 0.67, 1], [0.67, 1.0, 0], [1.0, 1.23, 1], [1.23, 1.57, 0], [1.57, 1.8, 1], [1.8, 2.1, 0], [2.1, 2.33, 1], [2.33, 2.62, 0], [2.62, 2.85, 1], [2.85, 3.14, 0], [3.14, 3.37, 1], [3.37, 3.68, 0], [3.68, 3.91, 1], [3.91, 4.17, 0], [4.17, 4.4, 1], [4.4, H, 0]];
const D4 = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]];
export function ahmedPir(S) {
  const kay = S.t?.kay || [62, 47.7], n = [Math.sin(AZ), Math.cos(AZ)], t = [-n[1], n[0]], C = [65.8 - kay[0], 48.65 - kay[1]], P = (a, b) => [C[0] + t[0] * a + n[0] * b, C[1] + t[1] * a + n[1] * b], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * t[0] + Y * t[1], X * n[0] + Y * n[1]]; };
  const g = S.ham(...P(0, 2)) + 0.05, W = (a, b, h) => [...P(a, b), g + h], r = rasgele(1592), cep = !!S.cep, Q = (a0, a1, b0, b1) => ccw([P(a0, b0), P(a1, b0), P(a1, b1), P(a0, b1)]);
  const o = {
    C, g, P, W, T: P, merkez: P(0, -2.2), yari: 7, on: n, tepe: 5.9, vakit: "sabah", hedefKay: [0, 0], engeller: [], insanOto: 0, icKat: g, yama: { m: P(0, 1), y: 18 }, icMalzeme: () => apMalzeme(S.cep),
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, SOL - a, a - SAG), Math.max(0, -14 - b, b - 9)); return g - 0.04 + (h - g + 0.04) * yum(0, 9, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (Math.abs(a) < A + 0.4 && b > -DP - 0.4 && b < 0.45) return false; if (a > SOL && a < SAG && b > -14 && b < 0.45) return false; return undefined; },
    dolu: [Q(-A, A, -DP, 0)], sil: (b) => { const [a, c] = ab(...b.m); return a > SOL && a < SAG && c > -14 && c < 6; },
    alan: [["tasZ", Q(SOL - 2, SAG + 2, 0, 8.5)], ["mezarlik", Q(SOL, SAG, -14, -0.6)]], agac: [["cinar", ...P(-6.6, -4.6), 1.1], ["cinar", ...P(7.4, -5.8), 1.15], ["cinar", ...P(12.4, -8.4), 1.1], ["servi", ...P(5.4, -11.2), 1.0], ["cinar", ...P(-12.5, -6.5), 1.15], ["cinar", ...P(0.5, -12.4), 1.1], ["cinar", ...P(-7.5, -12), 1.1]],
    yayDar: [-8, 10], bakis: { u: n, e: 0.1, d: 13 }, yuru: [...P(5, 6), ...P(0, 5)]
  };
  o.bakisSec = () => { const dikey = globalThis.innerWidth < globalThis.innerHeight * 0.8, f = AZ - ((dikey ? 26 : 32) * PI) / 180; Object.assign(o.bakis, { u: [Math.sin(f), Math.cos(f)], e: 0.08, d: dikey ? 21 : 14.5 }); }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [W(7.4, 8, 1.75), W(5.2, 7.2, 1.7)], bak: W(0, -0.6, 2.4), ad: "Ahmed Pîr Edirnevî Türbesi", yazi: "Hubbî Hatun ve Vusûlî Efendi türbeleri ile Zal Mahmud Paşa Camii arasında, kare planlı küçük bir türbedir. Duvarları üç sıra tuğla, bir sıra kesme taşla örülmüştür." },
    { yol: [W(2.4, 5.8, 1.75), W(0.6, 4.3, 1.8)], bak: W(0.2, 0, 3.0), ad: "Ön yüz", yazi: "Altta demir parmaklıklı iki pencere ile kapı, üstte yuvarlak gözlü üç küçük pencere vardır. Türbe 1957’de onarılmıştır." },
    { yol: [W(-0.9, 3.4, 1.75), W(-1.6, 2.6, 1.75)], bak: W(-1.76, 0, 2.3), ad: "Kapının üstündeki âyet", yazi: "Kapının üstündeki âyeti Hattat Hâmid yazmıştır." },
    { yol: [W(-0.7, 2.4, 1.7), W(0.05, 1.7, 1.65)], bak: W(0.08, 0, 1.4), ad: "Pencerede", yazi: "İçeride tek kabir vardır. Sonradan konan kitabe burada Karabaş Ahmed Efendi’nin yattığını söyler; bu yüzden kabrin sahibi konusunda kaynaklar birleşmez. İçinin serbest fotoğrafı bulunamadığı için ziyaret pencerede biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  const T = takim(S, "pe", { r, L: R.tugla, dz: R.tuglaH }), { Y, sec, pano, yanlar, kutu } = T, HT = hazireTas(S, "pe", T, r), F = duzM(C, AZ, 0, g), SY = duzM(C, AZ - PI / 2, A, g), SO = duzM(C, AZ + PI / 2, A, g), AR = duzM(C, AZ + PI, DP, g);
  // Bir yüzü taş ve tuğla sıralarıyla örer
  function duvar(M, u0, u1, delik) {
    const E = eskime(r, { H, ak: 0.3, nem: 0.46, leke: 0.08, nemH: 0.55, akH: 1.6 });
    for (const [a, b, tg] of SIRA) { const m = tg ? { boy: [(b - a) / 3, (b - a) / 3], en: cep ? [0.4, 0.6] : [0.24, 0.42], g: 0.006, kose: 0.006, oyn: 0.0025, pah: 0.004, kal: [0.0, 0.005], dip: -0.006, K: R.tugla, harc: R.tuglaH, ara: 0.16 } : { boy: [Math.min(0.46, b - a), Math.min(0.5, b - a)], en: cep ? [0.7, 1.2] : [0.45, 1.05], g: 0.0028, kose: 0.006, oyn: 0.002, pah: 0.005, kal: [-0.002, 0.004], dip: -0.008, K: R.tas, harc: R.harc, ara: 0.09, ince: !cep }; orgu(Y(tg ? "Tugla" : "Tas"), Y("Harc"), M, { u0, u1, h0: a, h1: b, delik, r, ton: E, ...m }); }
  }
  const sv = 0.23, kSira = (h) => { const q = SIRA.find(([a, b]) => h >= a && h < b) || SIRA.at(-1); return [Math.max(q[0], uy), q[2] ? "Tugla" : "Tas", q[2] ? R.tugla[1] : R.tas[0]]; }, uw = 0.33, uy = 3.375, uH = 0.44, u0 = 3.0;
  const altD = (x, w = 0.46) => dik(x, w + sv, 0.44, 2.33), ustD = (x) => kemB(x, uw + 0.27, 2.85, uy, uH + 0.31, sivF(uw + 0.27, uH + 0.31), uw + 0.01);
  function altPen(M, x, w = 0.46) {
    const a = 0.68, b = 2.09, c = () => kar(sec(R.sove), 0.95 + r() * 0.07); for (const e of [-1, 1]) kutu("peTas", M, x + e * (w + sv / 2), a, sv, b - a, -0.3, 0.02, c()); kutu("peTas", M, x, b, 2 * (w + sv), 0.24, -0.3, 0.02, c()); kutu("peTas", M, x, a - 0.24, 2 * (w + sv), 0.24, -0.3, 0.02, c());
    for (const e of [-1, 1]) kutu("peTas", M, x + e * (w + 0.03), a, 0.06, b - a, -0.05, 0.03, kar(c(), 0.94)); kutu("peTas", M, x, b, 2 * w + 0.12, 0.06, -0.05, 0.03, kar(c(), 0.94));
    pano("peCam", M, D4(x - w, x + w, a, b), -0.27); for (const e of [-1, 1]) for (const [u, h, q, z] of [[0.95, a, 0.06, b - a], [0.05, a, 0.06, b - a], [0.5, a + 0.9, w, 0.05]]) kutu("peBoya", M, x + e * w * u, h, q, z, -0.26, -0.22, R.ahsap); lokma(S, "peBoya", M, x - w, x + w, a, b, -0.03, R.demir, { a: 0.155, q: 0.012, k: 0.025 });
  }
  function ustPen(M, x) {
    const L = [[x - uw, u0], [x + uw, u0], ...sivN(uw, uH, uy, 24, x).reverse()], d = -0.16, f = sivF(uw, uH, uy, x); yanlar("peTas", M, [...L, L[0]], 0.004, d - 0.1, R.tas[1]); pano("peCam", M, L, d - 0.09); kutu("peTas", M, x, 2.853, 2 * uw + 0.02, u0 - 2.853, -0.1, 0.002, R.tas[2]); kemerKose(Y, M, ustD(x), kSira);
    kemerTas(Y("Tas"), M, uw, uH, uy, 0.19, -0.002, 9, (i) => (i % 2 ? kar(sec(R.tas), 0.98) : kar(sec(R.tugla), 0.95 + r() * 0.1)), { x, d: 0.008 }); kemerTas(Y("Tugla"), M, uw + 0.2, uH + 0.21, uy, 0.055, 0.01, cep ? 14 : 40, () => kar(sec(R.tugla), 0.88 + r() * 0.2), { x, d: 0.012, bos: 0.004 });
    // Yuvarlak gözlü alçı şebeke
    const p = 0.176, q = 0.078, nn = cep ? 8 : 14, D = []; for (let j = 0; j < 7; j++) for (let i = -3; i <= 3; i++) { const u = x + (i + (j % 2) / 2) * p, h = u0 + 0.09 + j * p * 0.87; if (Math.abs(u - x) > uw - q * 0.98 || [-0.8, 0, 0.8].some((z) => h + q * Math.cos(z) > f(u + q * Math.sin(z)) - 0.012)) continue; D.push(Array.from({ length: nn }, (_, z) => { const s = (z / nn) * 2 * PI + 0.2; return [u + q * Math.cos(s), h + q * Math.sin(s)]; })); } pano("peDuz", M, L, d, R.petek, undefined, D); for (const s of D) yanlar("peDuz", M, [...s, s[0]], d, d - 0.05, kar(R.petek, 0.72));
  }
  const X3 = [-1.72, 0.05, 1.8], XP = [0.08, 1.88], KX = -1.76, KW = 0.46;
  function turbe() {
    duvar(F, -A, A, [...X3.map(ustD), ...XP.map((x) => altD(x)), dik(KX, KW + 0.23, -0.5, 2.85)]); XP.forEach((x) => altPen(F, x)); X3.forEach((x) => ustPen(F, x));
    duvar(SY, 0, DP, [ustD(DP / 2), altD(DP / 2)]); altPen(SY, DP / 2); ustPen(SY, DP / 2); duvar(SO, -DP, 0, []); duvar(AR, -A, A, []); kirSer(T, "peKir", F, [-A + 0.01, A - 0.01, 0, H], [...XP.map((x) => D4(x - 0.47, x + 0.47, 0.67, 2.1)), ...X3.map((x) => D4(x - uw - 0.02, x + uw + 0.02, u0 - 0.02, uy + uH)), D4(KX - KW - 0.02, KX + KW + 0.02, 0.001, 2.72)], 0.1, 0.034, 3.2); kirSer(T, "peKir", SY, [0.01, DP - 0.01, 0, H], [D4(DP / 2 - 0.47, DP / 2 + 0.47, 0.67, 2.1), D4(DP / 2 - uw - 0.02, DP / 2 + uw + 0.02, u0 - 0.02, uy + uH)], 0.6, 0.034, 3.2);
    // Kapı: taş söve, basık kemer, düz panolu ahşap kanat
    { const M = F, y = 1.96, ac = [[KX - KW, 0.02], [KX + KW, 0.02], ...yayN(KW, 0.13, y, 0, 16, KX).reverse()], c = R.sove; pano("peTas", M, D4(KX - KW - 0.23, KX + KW + 0.23, -0.3, 2.88), 0.02, c[2], undefined, [ac]); yanlar("peTas", M, [...ac, ac[0]], 0.02, -0.2, kar(c[1], 0.9)); yanlar("peTas", M, [[KX + KW + 0.23, -0.3], [KX + KW + 0.23, 2.88], [KX - KW - 0.23, 2.88], [KX - KW - 0.23, -0.3]], 0.02, -0.02, c[1]);
      for (let i = 0, L = yayN(KW + 0.03, 0.17, y + 0.04, 0, 16, KX); i < 16; i++) cubuk(S, "peTas", M(...L[i], 0.022), M(...L[i + 1], 0.022), 0.018, c[0], 5); for (const e of [-1, 1]) kutu("peTas", M, KX + e * (KW + 0.09), 0.1, 0.018, 2.0, 0, 0.028, c[0]); kutu("peTas", M, KX, 2.76, 2 * KW + 0.3, 0.03, 0, 0.05, c[2]); kutu("peTas", M, KX, 2.82, 2 * KW + 0.42, 0.03, 0, 0.06, c[2]);
      pano("peKanat", M, ac, -0.12, [1, 1, 1], (u, h) => [(u - KX + KW) / (2 * KW), (h - 0.02) / (y + 0.11)]); S.torna("peBoya", M(KX + KW - 0.09, 1.0, -0.09), [[0.028, g + 0.97], [0.03, g + 1.0], [0.004, g + 1.03]], 8, R.pirinc);
      kutu("peTas", M, KX, -0.12, 2 * KW + 0.1, 0.15, -0.25, 0.05, c[1]); const q = D4(KX - 0.48, KX + 0.48, 2.37, 2.67); pano("peAyet", M, q, 0.045, [1, 1, 1], (u, h) => [(u - KX + 0.48) / 0.96, (h - 2.37) / 0.3]); yanlar("peDuz", M, [...q, q[0]], 0.045, 0.02, R.koyu[0]); }
    // Kâğıt bilgi levhası (karekodu çizilmedi) ve pirinç levha
    { const x = -0.92, h = 2.35; kutu("peDuz", F, x, h, 0.23, 0.32, 0, 0.018, R.petek); kutu("peBoya", F, -0.79, 2.16, 0.22, 0.15, 0, 0.015, R.pirinc); }
    // Taş silme, kurşun etek, basık kırma çatı
    const p = Q(-A, A, -DP, 0); silmeCok(Y("Duz"), p, g + H, [[0, 0, 0.8], [0.02, 0.05], [0.035, 0.12, 0.92], [0.045, 0.14, 0.75], [0.08, 0.2], [0.1, 0.27, 0.95], [0.13, 0.29, 0.75], [0.14, 0.36, 1.05]], R.silme); silmeCok(Y("Kursun"), p, g + H + 0.36, [[0.1, 0, 0.7], [0.21, 0.0, 0.7], [0.22, 0.1, 1]], R.kursunK);
    const e = 0.22, z = g + H + 0.46, k = [P(A + e, e), P(-A - e, e), P(-A - e, -DP - e), P(A + e, -DP - e)], T0 = [...P(0, -A), z + 0.72], T1 = [...P(0, -DP + A), z + 0.72], V = (q) => [...q, z], ku = Y("Kursun"); for (const [p0, p1, q1, q0] of [[k[1], k[0], T0, T0], [k[0], k[3], T1, T0], [k[3], k[2], T1, T1], [k[2], k[1], T0, T1]]) { const l = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]); ku.dort(V(p0), V(p1), q1, q0, [0, 0, l / 4, 0, l / 4, 0.9, 0, 0.9], R.kursun); const m = Math.round(l / 0.8), bm = p0.map((v, i) => (v + p1[i]) / 2), dv = [0, 1].map((i) => (q0[i] + q1[i]) / 2 - bm[i]); for (let i = 1; i < m; i++) { const u = i / m, x = p0.map((v, j) => v + (p1[j] - v) * u), kk = Math.min(1, (Math.min(u, 1 - u) * l) / (A + e)); cubuk(S, "peKursun", [...x, z + 0.012], [x[0] + dv[0] * kk, x[1] + dv[1] * kk, z + 0.72 * kk + 0.012], 0.02, R.kursun, 4); } }
    for (const q of k) cubuk(S, "peKursun", V(q), Math.hypot(q[0] - T0[0], q[1] - T0[1]) < Math.hypot(q[0] - T1[0], q[1] - T1[1]) ? T0 : T1, 0.032, R.kursun, 6); cubuk(S, "peKursun", T0, T1, 0.035, R.kursun, 6);
    // Köşedeki alarm kutusu
    { const X = A - 0.27, L = (q) => Array.from({ length: 14 }, (_, j) => [X + q * Math.cos((j / 7) * PI), 4.42 + q * Math.sin((j / 7) * PI)]), d = L(0.14); pano("peDuz", F, d, 0.09, R.petek); yanlar("peDuz", F, [...d, d[0]], 0.09, 0, kar(R.petek, 0.8)); pano("peBoya", F, L(0.085), 0.095, [0.45, 0.05, 0.04]); }
  }
  // Yüksek hazire duvarı (sol) ve alçak duvar (sağ)
  function duvarlar() {
    const ek = { K: R.duvar, harc: R.duvarH, boy: cep ? [0.32, 0.42] : [0.26, 0.38], en: cep ? [0.6, 1.1] : [0.4, 1.0], g: 0.004, kose: 0.012, oyn: 0.005, kal: [-0.002, 0.008], dip: -0.012, ara: 0.12, ince: !cep, r }, HS = 2.72, PN = [[-5.05, 0.36, 0.42, 2.3], [-10.1, 0.36, 0.42, 2.3], [-12.0, 0.36, 0.42, 2.3], [-14.0, 0.36, 0.42, 2.3]], kx = -7.55, kw = 0.62;
    const E = eskime(r, { H: HS, ak: 0.5, nem: 0.36, leke: 0.12, akH: 1.5 }), arka = duzM(C, AZ + PI, 0.6, g), bo = [...PN.map(([x, w, a, b]) => dik(x, w + 0.17, a - 0.17, b + 0.2)), dik(kx, kw + 0.17, -0.5, 2.5)];
    orgu(Y("Tas"), Y("Harc"), F, { u0: SOL, u1: -A, h0: -0.5, h1: HS, ...ek, ton: E, delik: bo }); orgu(Y("Tas"), Y("Harc"), arka, { u0: A, u1: -SOL, h0: -0.3, h1: HS, ...ek, ince: false, ton: () => 0.9, delik: [...PN.map(([x, w, a, b]) => dik(-x, w, a, b)), dik(-kx, kw, -0.3, 2.3)] });
    for (const [x, w, a, b] of [...PN, [kx, kw, -0.1, 2.3]]) { const c = () => kar(sec(R.sove), 0.9 + r() * 0.08), kp = x === kx; for (const e of [-1, 1]) kutu("peTas", F, x + e * (w + 0.085), a, 0.17, b - a, -0.35, 0.025, c()); kutu("peTas", F, x, b, 2 * w + 0.34, 0.2, -0.35, 0.025, c()); if (!kp) kutu("peTas", F, x, a - 0.17, 2 * w + 0.34, 0.17, -0.35, 0.04, c()); yanlar("peTas", F, [[x - w, a], [x + w, a], [x + w, b], [x - w, b], [x - w, a]], -0.3, -0.6, R.duvar[0]); lokma(S, "peBoya", F, x - w, x + w, a, b, -0.12, R.demir, { a: 0.17, q: 0.012, k: 0.024 }); }
    // Harpuşta: üstü yuvarlatılmış, yosunlu iri taşlar
    const har = (M, a0, a1, h, kal, dis, yk) => { for (let u = a0; u < a1 - 0.02;) { const L = Math.min(a1 - u, 0.8 + r() * 0.7), x0 = u + 0.005, x1 = u + L - 0.005, c = kar(R.harp, 0.82 + r() * 0.3), K = [[dis, 0], [dis, 0.1], ...Array.from({ length: 7 }, (_, i) => { const f = (i / 6) * PI, m = (dis - kal) / 2; return [m + ((dis + kal) / 2) * Math.cos(f) * 0.97, 0.1 + yk * Math.sin(f) ** 0.75]; }), [-kal, 0.1], [-kal, 0]]; for (let i = 1; i < K.length; i++) Y("Tas").dort(M(x0, h + K[i - 1][1], K[i - 1][0]), M(x1, h + K[i - 1][1], K[i - 1][0]), M(x1, h + K[i][1], K[i][0]), M(x0, h + K[i][1], K[i][0]), [u / 4, i * 0.05, (u + L) / 4, i * 0.05, (u + L) / 4, i * 0.05 + 0.05, u / 4, i * 0.05 + 0.05], kar(c, i < 2 ? 0.72 : 0.88 + 0.03 * i)); for (const [x, s] of [[x0, 1], [x1, -1]]) for (let i = 1; i + 1 < K.length; i++) Y("Tas").dort(...(s > 0 ? [0, i + 1, i, i] : [0, i, i + 1, i + 1]).map((q) => M(x, h + K[q][1], K[q][0])), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], kar(c, 0.6)); u += L; } };
    har(F, SOL, -A, HS, 0.72, 0.12, 0.24); orgu(Y("Tas"), Y("Harc"), duzM(P(SOL, 0), AZ + PI / 2, 0, g), { u0: -0.6, u1: 0, h0: -0.4, h1: HS, ...ek });
    const F2 = duzM(C, AZ, 0.18, g), HA = 0.92, E2 = eskime(r, { H: HA, ak: 0.35, nem: 0.4, leke: 0.1, akH: 0.7 }); orgu(Y("Tas"), Y("Harc"), F2, { u0: A + 0.02, u1: SAG, h0: -0.5, h1: HA, ...ek, boy: [0.34, 0.46], en: [0.7, 1.5], ton: E2 }); orgu(Y("Tas"), Y("Harc"), duzM(C, AZ + PI, 0.42, g), { u0: -SAG, u1: -A, h0: -0.4, h1: HA, ...ek, ince: false, boy: [0.34, 0.46], en: [0.8, 1.5] }); har(F2, A + 0.02, SAG, HA, 0.66, 0.06, 0.16); orgu(Y("Tas"), Y("Harc"), duzM(P(A + 0.02, 0), AZ + PI / 2, 0, g), { u0: 0, u1: 0.18, h0: -0.3, h1: HA, ...ek, en: [0.1, 0.18] });
    kirSer(T, "peKirD", F, [SOL, -A - 0.01, 0, HS], [...PN.map(([x, w, a, b]) => D4(x - w - 0.02, x + w + 0.02, a - 0.02, b + 0.02)), D4(kx - kw - 0.02, kx + kw + 0.02, 0.001, 2.32)], 0.3, 0.045, 3.4); kirSer(T, "peKirD", F2, [A + 0.03, SAG, 0, HA], undefined, 0.7, 0.012, 2.6);
    // Kapının solundaki koyu demir direk
    { const q = P(-3.95, 0.62), c = [0.04, 0.04, 0.043]; S.torna("peBoya", q, [[0.2, g], [0.2, g + 0.06], [0.16, g + 0.12], [0.15, g + 0.6], [0.11, g + 0.72], [0.1, g + 0.9], [0.075, g + 0.98], [0.065, g + 4], [0.05, g + 7.4], [0.01, g + 7.45]], cep ? 10 : 16, c); }
    // Taş döşeme, duvar dibinde otlar
    Y("Doseme").duz(Q(SOL - 1, SAG + 1, 0, 8.2), null, g + 0.0, R.kaldirim, 2.4);
    for (let i = 0; i < (cep ? 30 : 170); i++) { const a = r() < 0.75 ? -A + 0.8 + r() * 12 : SOL + r() * 13; if (Math.abs(a - KX) < 0.8 || Math.abs(a - kx) < 0.8) continue; ot(Y("Ot"), W(a, (a > A ? 0.22 : 0.05) + r() ** 2 * 0.1, 0), 0.06 + r() ** 3 * 0.26, r, R.ot, 4); }
  }
  function hazire() {
    Y("Harc").duz(Q(SOL, -A, -14, -0.62), null, g + 0.03, R.toprak, 4); Y("Harc").duz(Q(A, SAG, -14, -0.4), null, g + 0.03, R.toprak, 4); Y("Harc").duz(Q(-A, A, -14, -DP), null, g + 0.03, R.toprak, 4);
    const y = g + 0.03, mr = () => kar(sec(r() < 0.35 ? R.koyu : R.sahide), 0.92 + r() * 0.14), lv = (a, b, q) => HT.levha(P(a, b), y, AZ, { c: mr(), ...q }), st = (a, b, q) => HT.sutun(P(a, b), y, AZ, { c: mr(), ...q });
    // Sağda duvarın ardından görünen taşlar
    lv(4.25, -1.2, { w: 0.42, H: 1.45, uc: "yay" }); lv(5.0, -1.6, { w: 0.36, H: 1.4, uc: "yay", cell: 1 }); lv(6.0, -1.1, { w: 0.34, H: 1.3, uc: "tac" }); lv(6.75, -1.5, { w: 0.62, H: 1.75, uc: "duz", cell: 1, e: 0.14 }); st(7.7, -1.3, { R: 0.13, H: 1.2, bas: "kavuk" }); lv(8.7, -1.9, { w: 0.4, H: 1.4, uc: "omuz" }); st(9.7, -1.4, { R: 0.14, H: 1.55 }); lv(10.9, -1.7, { w: 0.4, H: 1.35, uc: "tac" }); st(12.2, -1.5, { R: 0.13, H: 1.25, bas: "kavuk" });
    const L = []; for (let i = 0; i < 900 && L.length < (cep ? 16 : 40); i++) { const a = r() < 0.55 ? SOL + 0.8 + r() * 12.4 : A + 0.8 + r() * 10.4, b = -2.6 - r() * 10.6; if (L.some((q) => Math.hypot(q[0] - a, q[1] - b) < 1) || o.agac.some((q) => { const [x, z] = ab(q[1], q[2]); return Math.hypot(x - a, z - b) < 0.8; })) continue; L.push([a, b]); const h = 0.85 + r() * 0.6; if (r() < 0.45) st(a, b, { R: 0.11 + r() * 0.03, H: h, bas: r() < 0.7 ? "kavuk" : "duz" }); else lv(a, b, { w: 0.32 + r() * 0.12, H: h, uc: ["omuz", "yay", "tac", "sivri"][(r() * 4) | 0], cell: r() < 0.6 ? 0 : 1 }); }
    for (let i = 0; i < (cep ? 60 : 380); i++) { const a = r() < 0.5 ? SOL + r() * 13 : A + 0.2 + r() * 11, b = -0.8 - r() * 12; ot(Y("Ot"), W(a, b, 0.03), 0.06 + r() ** 2 * 0.2, r, R.ot, 4); }
  }
  o.yap = () => { const bos = (x, y) => { const [a, b] = ab(x, y); return a > SOL - 2 && a < SAG + 6 && b > -15 && b < 20; }; aralikAc(S, o, bos); ayikla(S, o, (x, y) => !bos(x, y)); turbe(); duvarlar(); hazire(); };
  return o;
}
