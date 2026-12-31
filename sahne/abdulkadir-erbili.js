// ABDÜLKĀDİR ERBİLÎ TÜRBESİ (Şanlıurfa, 58 Meydanı): eski tekke duvarı; kitâbeli demir pencere, yanında soğan kemerli taş çeşme.
// Dayanak: Commons'taki tek fotoğraf. Kamera çeşme, pencere ve duvar tepesiyle çözüldü (kalıntı çoğunlukla 1-4 piksel).
// Yer: duvarın 12 m'lik boyu, sola doğru kıvrılması ve soldaki beyaz ev, haritadaki yapının kuzeybatı yüzüne uyuyor; duvar oraya kondu.
// Tahmin: borunun sağında kalan duvar, dam, yapının öteki yüzleri. Dükkân tentesi, tabelalar, tel ve bayraklar konmadı.
import { yum } from "./bursa-ortak.js";
import { kar, aralikAc } from "./cimcime-ortak.js";
import { eksen, sahneO, bosalt, takimla, D4 } from "./sahabe-ortak.js";
import { duvarSil } from "./vezir-ortak.js";
import { T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { aMalzeme } from "./bulut-a-ortak.js";
import { cimen } from "./bulut-a-hazire.js";
import { cokgenOrgu } from "./bulut-a-orgu.js";
import { arac, u4 } from "./bulut-a-ege.js";
import { Mt } from "./bursevi-hayrani-doku.js";

const R = {
  tas: T_(["#978572", "#a08e7a", "#8c7c68", "#988978", "#a49583", "#867665"]), tasK: T_(["#867c6e", "#8f8375", "#7c7164", "#928574"]), derz: renk("#9e9589"), oyma: renk("#9b8b78"), oymaK: renk("#7f705d"), nis: T_(["#887e70", "#94887a", "#7e7366"]), kit: renk("#87857a"), kitK: renk("#908575"), lev: renk("#b7a35c"), dem: renk("#1b1a1a"), ic: renk("#0b0b0c"),
  parke: T_(["#565554", "#5e5c5a", "#4e4d4d", "#64615d"]), pder: renk("#3c3a37"), boru: renk("#54524e"), dam: renk("#9d9283"), ot: T_(["#56703a", "#6a8246"]), tup: renk("#6b6d6e")
};
const C0 = [-10.97, 0.56], HU = 4.85, HS = 4.75, CB = 0.63, CC = -1.27, AR = 3.7, BK = -2.75;
const EG = [[-2.54, 0], [-4, -0.1], [-5, -0.25], [-6.4, -0.6], [-7.9, -0.98], [-9.85, -1.5], [-10.6, -1.72]];
const zem = (a, b) => 0.13 * Math.min(1, Math.max(0, (1.1 - b) / 1.1, -a / 2.6));
const ay = (L) => [...L.slice(1).reverse().map(([x, h]) => [CC - x, h]), ...L.map(([x, h]) => [CC + x, h])];
const DIS = [[0, 3.97], [0.07, 3.8], [0.18, 3.65], [0.4, 3.46], [0.67, 3.3], [0.93, 3.08], [1.11, 2.85], [1.21, 2.58], [1.235, 2.3], [1.235, 0.2]], DIC = [[0, 3.68], [0.09, 3.54], [0.28, 3.4], [0.5, 3.28], [0.78, 3.08], [0.98, 2.82], [1.09, 2.5], [1.12, 2.3], [1.12, 0.3]], ZIN = [[0, 3.27], [0.2, 3.245], [0.39, 3.17], [0.58, 3.07], [0.74, 2.94], [0.9, 2.72], [0.98, 2.45], [1.0, 2.3], [1.0, 0.6]];
const IDS = [[0, 3.1], [0.06, 2.98], [0.2, 2.94], [0.4, 2.92], [0.55, 2.83], [0.62, 2.66], [0.76, 2.58], [0.85, 2.45], [0.87, 2.3], [0.87, 0.9], [0.83, 0.77]], ACK = [[0, 2.87], [0.05, 2.79], [0.2, 2.76], [0.35, 2.68], [0.42, 2.55], [0.54, 2.5], [0.63, 2.42], [0.69, 2.28], [0.69, 1.04]];

export function abdulkadirErbili(S) {
  const X = eksen(S, C0, 297, [6, 3], 0.1), { P, ab, W: V, g, hat, pol } = X, cep = !!S.cep, T0 = [-0.6, 0.3], kivrim = (a) => { if (a > -2.54) return 0; for (let i = 0; i + 1 < EG.length; i++) if (a >= EG[i + 1][0]) { const t = (a - EG[i][0]) / (EG[i + 1][0] - EG[i][0]); return EG[i][1] + t * (EG[i + 1][1] - EG[i][1]); } return EG.at(-1)[1]; }, onu = (a, b) => a > -10.6 && a < 5 && b > kivrim(a) && b < 6.4, icte = (a, b) => a > -10.6 && a < AR && b <= kivrim(a) && b > BK;
  // Haritadaki yapının ön kenarı, çizilen duvarın arkasına çekilir
  { const q = P(-3, -5), ic = (L) => { let c = false; for (let i = 0, j = L.length - 1; i < L.length; j = i++) if (L[i][1] > q[1] !== L[j][1] > q[1] && q[0] < ((L[j][0] - L[i][0]) * (q[1] - L[i][1])) / (L[j][1] - L[i][1]) + L[i][0]) c = !c; return c; }, B = S.binalar.find((b) => ic(b.p)); if (B) { B.p = B.p.map((p) => { const [a, b] = ab(p[0], p[1]); return P(Math.max(-9.8, a), Math.min(b, BK - 0.45)); }); B.kat = 1; } }
  const o = sahneO(S, X, {
    merkez: P(...T0), yari: 6, tepe: 4.9, vakit: "ogle", icMalzeme: () => aMalzeme("aerb", S.cep, 1898, () => ({ aerbYap: Mt({ roughness: 0.85, side: 2 }) })), hedefKay: [0, 0], bakisAyar: { u: 0.85, e: 0.0, d: 6.7, dik: { s: 0.62, e: 0.0, d: 7.6 } }, yayDar: [-2, 2], yama: { m: P(-3, 1), y: 26 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), a2 = Math.max(-10.6, Math.min(5, a)), b2 = Math.max(BK, Math.min(6.4, b)), d = Math.hypot(a - a2, b - b2), z = g - (d ? 0.03 : 0.2); return z + (h - z) * yum(0.2, 8, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (onu(a, b) && b > (a > -2.9 && a < 0.3 ? 1.1 : kivrim(a) + 0.5)) return true; return a > -10.8 && a < 5 && b > BK && b < 6.4 ? false : undefined; },
    dolu: [pol([[AR, 0], [AR, BK], [-10.6, BK], ...EG.slice().reverse(), [-2.54, CB], [0, CB], [0, 0]])], sil: () => false, alan: [["zemin", pol([[5, 6.4], [5, BK], [-10.6, BK], [-10.6, 6.4]])]], agac: [], yuru: [...P(-1, 4.5), ...P(2, 4)]
  });
  o.kamBos = (x, y) => (onu(...ab(x, y)) ? g + 0.9 : undefined);
  o.ziyaret = () => [
    { yol: [V(5.0, 5.2, 1.65), V(4.1, 4.5, 1.65)], bak: V(-0.6, 0.3, 2.1), ad: "58 Meydanı", yazi: "Şanlıurfa’da, 58 Meydanı’ndayız. Abdülkādir Erbilî ömrünün son kırk yılını Urfa’da geçirdi; son olarak Hacı Gazi Tekkesi’nin şeyhiydi. Kaynağa göre harap hâldeki tekkeyi vefatından kısa süre önce yeniden yaptırdı." },
    { yol: [V(0.4, 3.9, 1.65), V(-0.6, 3.3, 1.65)], bak: V(-1.27, 0.5, 2.1), ad: "Taş çeşme", yazi: "Duvara bitişik çeşmenin soğan biçimli kemeri ve dilimli nişi taştan oyulmuştur. İçindeki kitâbe fotoğrafta okunmadığı için boş bırakıldı." },
    { yol: [V(1.0, 2.6, 1.65), V(0.9, 1.9, 1.65)], bak: V(0.78, 0, 1.85), ad: "Kitâbeli pencere", yazi: "Demir pencerenin üstündeki kitâbe ve altındaki açıklama levhası da fotoğrafta okunmuyor; yerleri boş. İçerisi görünmediği için çizilmedi, ziyaret burada biter." },
    { yol: [V(1.0, 2.1, 1.65), V(0.6, 2.4, 1.65)], bak: V(0.78, 0, 1.6), ad: "Dua", yazi: "Kādirî, Nakşibendî ve Halvetî yollarından icazetli olan Abdülkādir Erbilî, tasavvufa dair çok sayıda eser yazdı ve 1898’de Urfa’da vefat etti. Ruhuna bir Fâtiha okuyalım." }
  ];
  o.insan = () => [];
  takimla(S, "aerb", o, R.oyma, R.derz, 1898); const { r, T_: T } = o, { Y, sec, pano, yanlar } = T, Q = arac(S, "aerb", X, C0, r, T), { kut, cb } = Q;
  const onM = (b) => (u, h, d) => V(u, b + d, h), solM = (a) => (u, h, d) => V(a - d, -u, h), sagM = (a) => (u, h, d) => V(a + d, -u, h);
  // Kesme taş sıraları; delikler [u0, u1, h0, h1]
  function sira(M, u0, u1, h0, h1, K, dl = [], { h = 0.3, en = [0.38, 0.85], cik = 0.006, dz = 0.016 } = {}) {
    pano("aerbHarc", M, D4(u0, u1, h0, h1), 0, R.derz, undefined, dl.map((d) => D4(Math.max(u0 + 0.001, d[0]), Math.min(u1 - 0.001, d[1]), Math.max(h0 + 0.001, d[2]), Math.min(h1 - 0.001, d[3])))); const n = Math.max(1, Math.round((h1 - h0) / h)), B = (h1 - h0) / n;
    for (let j = 0; j < n; j++) { const y0 = h0 + j * B, y1 = y0 + B; let ar = [[u0, u1]]; for (const d of dl) if (d[2] < y1 - 0.03 && d[3] > y0 + 0.03) ar = ar.flatMap(([a, b]) => [[a, Math.min(b, d[0])], [Math.max(a, d[1]), b]].filter(([p, q]) => q - p > 0.03)); for (const [a, b] of ar) { let u = a; while (u < b - 0.01) { let w = en[0] + r() * (en[1] - en[0]); if (b - u - w < en[0] * 0.7) w = b - u; const p = 0.5 * dz * (0.7 + r() * 0.8), c = kar(sec(K), 0.9 + r() * 0.18), z = cik + r() * 0.004, A = [[u + p, y0 + p], [u + w - p, y0 + p], [u + w - p, y1 - p], [u + p, y1 - p]], o2 = 0.008, D = [[u + p - o2, y0 + p - o2], [u + w - p + o2, y0 + p - o2], [u + w - p + o2, y1 - p + o2], [u + p - o2, y1 - p + o2]]; Y("Tas").dort(...A.map(([x, y]) => M(x, y, z)), [A[0][0], A[0][1], A[1][0], A[1][1], A[2][0], A[2][1], A[3][0], A[3][1]], c); for (let k = 0; k < 4; k++) { const q = (k + 1) % 4; Y("Tas").dort(M(...D[k], 0), M(...D[q], 0), M(...A[q], z), M(...A[k], z), [0, 0, w, 0, w, 0.02, 0, 0.02], kar(c, 0.86)); } u += w; } } }
  }
  const yol = (M, L, q, d, c) => { for (let i = 0; i + 1 < L.length; i++) { const f = ([u, h]) => { const p = M(u, h, d); return p; }; void f; cb("Tas", [...yerel(M, L[i], d)], [...yerel(M, L[i + 1], d)], q, c, 7); } }, yerel = (M, [u, h], d) => { const p = M(u, h, d), k = ab(p[0], p[1]); return [k[0], k[1], p[2] - g]; };
  function pencereDuvari() {
    // Dilimli kemerli niş: üst çizgisi
    const n0 = 0.19, n1 = 1.23, dil = [[n0, 2.88], [0.24, 2.9], [0.27, 2.95], [0.34, 2.955], [0.38, 3.0], [0.46, 3.0], [0.51, 3.05], [0.6, 3.045], [0.66, 3.08], [0.71, 3.17], [0.76, 3.08], [0.82, 3.045], [0.91, 3.05], [0.96, 3.0], [1.04, 3.0], [1.08, 2.955], [1.15, 2.95], [1.18, 2.9], [n1, 2.88]], F = onM(0), nis = [[n1, 0.93], ...dil.slice().reverse(), [n0, 0.93]].reverse(), A = [n0 - 0.0, n1 + 0.0, 0.93, 3.32];
    sira(F, 0, AR, -0.15, HU, R.tasK, [A], { h: 0.29 }); pano("aerbTas", F, [[n0, 2.88], ...dil.slice(1, -1), [n1, 2.88], [n1, 3.32], [n0, 3.32]], 0.008, R.tasK[1]); const ks = dil.map(([u, h]) => { const t = Math.abs(u - 0.71) / 0.52; return [u, 3.27 - 0.36 * t ** 2.1]; }); yol(F, ks, 0.014, 0.01, R.oymaK); yanlar("aerbTas", F, [...nis, nis[0]].reverse(), 0.006, -0.13, R.tasK[2]);
    const G = onM(-0.13), pw = [0.46, 1.09, 0.95, 2.08]; sira(G, n0, n1, 0.93, 3.2, R.tas, [pw], { h: 0.38, en: [0.3, 0.6] }); yanlar("aerbTas", G, [[pw[0], pw[2]], [pw[1], pw[2]], [pw[1], pw[3]], [pw[0], pw[3]], [pw[0], pw[2]]].reverse(), 0, -0.3, R.oymaK); pano("aerbCam", G, D4(...pw), -0.3, R.ic); const f = (u, h, e) => [u, -0.17 + e, h]; for (let i = 0; i <= 5; i++) cb("Demir", f(0.485 + i * 0.116, 0.95, 0), f(0.485 + i * 0.116, 2.08, 0), 0.0105, R.dem, 6); for (let i = 1; i < 8; i++) cb("Demir", f(0.46, 0.95 + i * 0.141, 0.014), f(1.09, 0.95 + i * 0.141, 0.014), 0.0105, R.dem, 6);
    kut("Tas", F, 0.1, 1.32, 0.8, 0.93, 0.045, R.tasK[0], -0.13); kut("Boya", G, 0.45, 1.11, 2.06, 2.39, 0.02, R.lev, 0.004); // yazısı okunmayan iki levha
    { const L = [[0.51, 2.41], [1.04, 2.41], [1.04, 2.86], [0.98, 2.99], [0.86, 3.07], [0.775, 3.1], [0.69, 3.07], [0.57, 2.99], [0.51, 2.86]]; pano("aerbTas", G, L, 0.02, R.kit); yanlar("aerbTas", G, [...L, L[0]], 0.02, 0, kar(R.kit, 0.8)); const I = L.map(([u, h]) => [0.775 + (u - 0.775) * 0.9, 2.74 + (h - 2.74) * 0.91]); yol(G, [...I, I[0]], 0.008, 0.02, kar(R.kit, 1.12)); }
    cb("Boya", [1.43, 0.06, 0.1], [1.43, 0.06, 4.2], 0.036, R.boru, 10); for (const h of [0.9, 2.35, 3.7]) S.torna("aerbDemir", P(1.43, 0.06), [[0.037, g + h], [0.054, g + h], [0.054, g + h + 0.03], [0.037, g + h + 0.03]], 10, R.dem);
  }
  function cesme() {
    const F = onM(CB), A = ay(ACK), a0 = -2.54, SE = 3.62, TE = 4.07; const kn = [CC - 0.69, CC + 0.69, 1.04, 2.9];
    // Ön yüz: niş boşluklu; taş sıraları nişin iki yanında ve altında
    pano("aerbTas", F, [[a0, -0.1], [0, -0.1], [0, SE], [CC, TE], [a0, SE]], 0, R.oyma, undefined, [A]); const cz = (p, q, k = 0.0035) => yol(F, [p, q], k, 0.0, kar(R.oymaK, 0.82)); for (let i = 0; i < 12; i++) { const h = 0.12 + i * 0.31; if (h < 1.0) cz([a0, h], [0, h]); else if (h < SE) { const w = h < 2.3 ? 0.69 : 0; if (w) { cz([a0, h], [CC - 0.88, h]); cz([CC + 0.88, h], [0, h]); } else { cz([a0, h], [CC - 1.2 + Math.max(0, h - 2.6) * 0.9, h]); cz([CC + 1.2 - Math.max(0, h - 2.6) * 0.9, h], [0, h]); } } for (let k = 0; k < 4 && h < 0.8; k++) { const u = a0 + 0.35 + ((k + (i % 2) / 2) * 0.62); if (u < -0.05) cz([u, h], [u, h + 0.31]); } }
    yanlar("aerbTas", F, [...A, A[0]].reverse(), 0, -0.38, R.oymaK); sira(onM(CB - 0.38), kn[0], kn[1], 1.04, 2.9, R.nis, [], { h: 0.31, en: [0.3, 0.55] }); Y("Tas").dort(V(kn[0], CB, 1.041), V(kn[1], CB, 1.041), V(kn[1], CB - 0.38, 1.06), V(kn[0], CB - 0.38, 1.06), u4, kar(R.oymaK, 0.8)); kut("Tas", onM(CB - 0.38), kn[0], kn[1], 1.8, 1.86, 0.05, R.nis[1], 0);
    { const G = onM(CB - 0.38), L = [[-1.6, 1.98], [-1.1, 1.98], [-1.1, 2.38], [-1.14, 2.5], [-1.24, 2.56], [-1.32, 2.58], [-1.35, 2.62], [-1.38, 2.58], [-1.46, 2.56], [-1.56, 2.5], [-1.6, 2.38]]; pano("aerbTas", G, L, 0.02, R.kitK); yanlar("aerbTas", G, [...L, L[0]], 0.02, 0, R.oymaK); yol(G, [...L, L[0]], 0.012, 0.02, kar(R.oyma, 1.05)); }
    { const p = [CC - 0.3, CB - 0.36]; cb("Demir", [p[0], p[1], 1.27], [p[0], p[1] + 0.09, 1.27], 0.013, R.tup, 7); cb("Demir", [p[0], p[1] + 0.09, 1.27], [p[0], p[1] + 0.11, 1.21], 0.011, R.tup, 7); cb("Demir", [p[0] - 0.035, p[1] + 0.05, 1.3], [p[0] + 0.035, p[1] + 0.05, 1.3], 0.007, R.tup, 6); }
    // Silmeler: dışta soğan kemer, arada zincir bezeme, içte dilimli kemer
    const D = ay(DIS), I = ay(DIC), Z = ay(ZIN), J = ay(IDS); const or = (P1, P2, t) => P1.map((p, i) => { const q = P2[Math.min(P2.length - 1, Math.round((i * (P2.length - 1)) / (P1.length - 1)))]; return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; }); const DO = ay(DIS.slice(0, 9).map((p, i) => [(p[0] + DIC[Math.min(8, i)][0]) / 2, (p[1] + DIC[Math.min(8, i)][1]) / 2]).concat([[1.178, 0.25]])); void or;
    yol(F, D, 0.045, 0.0, kar(R.oyma, 1.06)); yol(F, DO, 0.03, 0.0, R.oymaK); yol(F, I, 0.028, 0.0, R.oyma); yol(F, J, 0.032, 0.0, R.oyma); yol(F, ay(IDS.map((p, i) => { const q = ACK[Math.min(8, i)]; return i > 8 ? [0.79, 0.8] : [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; })), 0.05, 0.005, kar(R.oyma, 1.05)); yol(F, A, 0.022, 0.0, kar(R.oyma, 0.95)); yol(F, [[CC, 2.86], [CC, 3.14]], 0.03, 0.02, R.oyma); S.torna("aerbTas", P(CC, CB + 0.02), [[0.001, g + 3.96], [0.06, g + 3.99], [0.075, g + 4.04], [0.05, g + 4.1], [0.001, g + 4.12]], 10, R.oymaK);
    const bez = (L, ad = 0.085) => { for (let i = 0; i + 1 < L.length; i++) { const [p, q] = [L[i], L[i + 1]], l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.round(l / ad)), t = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], m = [-t[1], t[0]]; for (let k = 0; k < n; k++) { const s = ((k + 0.5) * l) / n, c = [p[0] + t[0] * s, p[1] + t[1] * s], w = 0.045, e = 0.034; for (const y of [-1, 1]) { const pt = [[c[0] - t[0] * w, c[1] - t[1] * w], [c[0] + m[0] * y * e + t[0] * 0.005, c[1] + m[1] * y * e + t[1] * 0.005], [c[0] + t[0] * w * 0.9, c[1] + t[1] * w * 0.9]]; yol(F, pt, 0.0125, 0.0, kar(R.oyma, 1.12)); } } } }; bez(Z); bez([[CC - 0.95, 0.58], [CC + 0.95, 0.58]]); for (const h of [0.52, 0.64]) yol(F, [[CC - 1.05, h], [CC + 1.05, h]], 0.01, 0, R.oymaK); kut("Tas", F, a0, 0, -0.1, 0.17, 0.03, R.oymaK, 0);
    // Yan yüzler ve sırtlı üst
    const YD = sagM(0); sira(YD, -CB, 0, -0.1, SE, R.tasK, [], { h: 0.33, en: [0.25, 0.5] }); sira(solM(a0), -CB, 0.1, -0.1, SE, R.tasK, [], { h: 0.33, en: [0.25, 0.5] }); for (const [p, q] of [[[a0, SE], [CC, TE]], [[CC, TE], [0, SE]]]) { Y("Tas").dort(V(p[0], CB + 0.03, p[1]), V(q[0], CB + 0.03, q[1]), V(q[0], -0.02, q[1]), V(p[0], -0.02, p[1]), u4, R.dam); yol(F, [p, q], 0.022, 0.01, kar(R.oymaK, 0.95)); }
  }
  function egriDuvar() {
    sira(onM(0), -2.6, 0.02, 3.3, HU, R.tas, [], { h: 0.3 });
    for (let i = EG.length - 1; i > 0; i--) { const p = EG[i], q = EG[i - 1], M = hat(p, q), l = M.l; if (i === 2) { const c = l * 0.45, w = 0.34, L = [[c - w, 1.07], [c + w, 1.07], [c + w, 2.36], [c + w * 0.8, 2.55], [c + w * 0.4, 2.67], [c, 2.7], [c - w * 0.4, 2.67], [c - w * 0.8, 2.55], [c - w, 2.36]]; const hm = HS; sira(M, 0, l, 0, hm, R.tas, [[c - w - 0.0, c + w, 1.07, 2.72]], {}); pano("aerbTas", M, D4(c - w, c + w, 1.07, 2.72), 0.004, R.tas[1], undefined, [L.map(([u, h]) => [Math.max(c - w + 0.002, Math.min(c + w - 0.002, u)), h + 0.002])]); yanlar("aerbTas", M, [...L, L[0]].reverse(), 0.004, -0.25, R.oymaK); pano("aerbCam", M, L, -0.25, R.ic); for (let k = 0; k <= 4; k++) { const u = c - w + 0.05 + (k * (2 * w - 0.1)) / 4, tp = 2.7 - 0.34 * Math.pow(Math.abs(u - c) / w, 2.4); cb("Demir", yerel(M, [u, 1.07], -0.06), yerel(M, [u, tp], -0.06), 0.01, R.dem, 5); } for (let k = 1; k < 9; k++) cb("Demir", yerel(M, [c - w, 1.07 + k * 0.165], -0.05), yerel(M, [c + w, 1.07 + k * 0.165], -0.05), 0.01, R.dem, 5); }
      else if (i === 5) { const c = l / 2, w = 0.82, K = Array.from({ length: 17 }, (_, k) => { const s = Math.cos((k / 16) * Math.PI); return [c + w * s, 2.45 + 1.22 * (1 - Math.abs(s)) ** 0.6]; }), L = [[c - w, 0.02], [c + w, 0.02], ...K]; sira(M, 0, l, 0, HS, R.tas, [[c - w, c + w, 0.0, 3.7]], {}); const ust = [[c - w, 2.45], ...K.slice().reverse(), [c + w, 3.72], [c - w, 3.72]]; pano("aerbTas", M, ust, 0.004, R.tas[4]); yanlar("aerbTas", M, [...L, L[0]].reverse(), 0.004, -0.55, R.tas[0]); sira(onArka(M, -0.55), c - w, c + w, 0, 3.72, R.tas); }
      else sira(M, 0, l, 0, HS, R.tas, [], {}); }
    kut("Tas", hat(EG[6], EG[5]), 0.1, 0.55, 3.95, 4.11, 0.22, R.tasK[2], 0);
    // Uçlar ve dam
    sira(hat([AR, 0], [AR, BK]), 0, -BK, -0.1, HU, R.tasK); sira(hat([-10.6, BK], EG[6]), 0, EG[6][1] - BK, 0, HS, R.tas); sira(hat([AR, BK], [-10.6, BK]), 0, AR + 10.6, 0, HS, R.tasK, [], { h: 0.45, en: [0.8, 1.4] });
    const kn = [[AR, 0, HU], [-2.54, 0, HU], ...EG.map(([a, b]) => [a, b, HS])]; for (let i = 0; i + 1 < kn.length; i++) { const p = kn[i], q = kn[i + 1]; if (Math.abs(p[0] - q[0]) < 0.01) continue; Y("Tas").dort(V(q[0], q[1], q[2]), V(p[0], p[1], p[2]), V(p[0], p[1] - 0.45, p[2]), V(q[0], q[1] - 0.45, q[2]), [0, 0, 2, 0, 2, 0.4, 0, 0.4], R.dam); Y("Harc").dort(V(q[0], q[1] - 0.45, q[2] - 0.2), V(p[0], p[1] - 0.45, p[2] - 0.2), V(p[0], BK, p[2] - 0.2), V(q[0], BK, q[2] - 0.2), u4, R.dam); }
  }
  const onArka = (M, k) => (u, h, d) => M(u, h, k + d);
  function zemin() {
    const M = (u, v, d) => V(-u, v, zem(-u, v) + d), B = 6.4; cokgenOrgu(T, "aerb", M, -5, 10.6, -2, B, { g: cep ? 0.34 : 0.21, h: cep ? 0.22 : 0.135, derz: 0.012, cik: 0.0, arka: false, K: R.parke, H: R.pder, oyn: 0.45, kal: 0.006 }, [], r); Q.ortu("Harc", -10.6, 5, -2, B, 0.4, (a, b) => [zem(a, b) - 0.004, R.pder], 2); // çeşme önündeki gevşek taşlar
    for (const [a, b, l, w, h, y] of [[-0.95, 0.92, 0.42, 0.24, 0.09, 0.1], [0.95, 0.5, 0.52, 0.26, 0.1, 0.25]]) { const c = Math.cos(y), s = Math.sin(y), F = (x, z, k) => V(a + x * c - z * s, b + x * s + z * c, k), z0 = zem(a, b) - 0.02, L = [[-l / 2, w / 2], [l / 2, w / 2], [l / 2, -w / 2], [-l / 2, -w / 2]]; for (let i = 0; i < 4; i++) { const p = L[i], q = L[(i + 1) % 4]; Y("Tas").dort(F(...p, z0), F(...q, z0), F(...q, z0 + h), F(...p, z0 + h), u4, R.tasK[2]); } Y("Tas").dort(...L.map((p) => F(...p, z0 + h)), u4, R.tasK[0]); }
    cimen(S, "aerbYap", V, cep ? 60 : 160, (k) => { const t = k(); return t < 0.6 ? [-0.75 + k() * 0.5, CB + 0.06 + k() * 0.12] : [-2.7 - k() * 0.5, 0.15 + k() * 0.45]; }, r, R.ot, [0.03, 0.13], () => 0.11);
  }
  o.yap = () => { const ic = (x, y) => { const q = ab(x, y); return onu(...q) || icte(...q); }; aralikAc(S, o, ic); duvarSil(S, ic); bosalt(S, o, [[-10.7, 5, BK, 6.4]]); pencereDuvari(); cesme(); egriDuvar(); zemin(); };
  return o;
}
