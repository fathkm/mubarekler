// ULAŞ BABA TÜRBESİ (Konya, 13. yy): Sille taşı ve travertenin dama gibi örüldüğü sekizgen gövde, tuğla kasnak, sekiz kenarlı sivri tuğla külah.
// Dayanak: Commons'taki altı fotoğraf. Ölçüler Ulas-5 ve Ulas-1 karelerinin kamerası geri çözülerek bulundu; ölçek göz yüksekliği kabulüne dayanır (kestirme).
// Kapı doğudadır, pencereler kuzey, güney ve batıdadır (yazılı kaynak). İç mekân fotoğrafı bulunmadığından gezinti kapıda biter.
// Yerel eksen P(u, v): u kapıya bakana göre sağa (kuzey), v içeriye (batı); h zeminden metre. Yüzler k: 0 kapı (doğu), 2 güney, 4 batı, 6 kuzey.
import { renk } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { duzM, profil, ot, yayN } from "./uc-kumbetler-orgu.js";
import { eksen, sekizde, araclar, sivri, yolN, kotlar, kar, agacAc, duvarAc, eskit, oynak, PI, DR, T8 } from "./ulas-baba-orgu.js";
import { ubMalzeme, A, R, PU, PV } from "./ulas-baba-doku.js";
import { cevre30, YES } from "./cevre30.js";
import { renkAyar } from "./renk31.js";

const AZ = PI / 2, T = A.AP * T8, YK = [0.55, 1.0, 1.5, 1.785, 2.2, 2.62, 3.04, 3.47, 3.89, 4.31, 4.71, 5.17, A.TAS], TR = [0.06, 0.1, 0.22, 0.86, 0.14, 0.3, 0.22, 0.34, 0.26, 0.36, 0.24, 0.8]; // sıra kotları ve sıradaki traverten payı
// Fotoğrafta görünen yüzlerin taşları tek tek: üstten alta sıralar, her taşın sağ ucu (yüz eni 630) ve cinsi (T traverten, S Sille, D koyu Sille). 5 kuzeybatı, 4 batı, 0 doğu
const TASLAR = {
  5: "165T 272T 415T 545T 630T/93T 255S 387S 515S 630T/55S 145S 310S 475S 630S/70T 170T 310T 518S 630T/42S 140S 235T 380S 408S 547T 630S/88T 268S 375T 527S 630T/40S 64T 228S 356T 535S 630S/87S 170T 400S 530S 630S/42S 225T 327T 440T 547T 630T/62D 200D 270T 480D 630D/95S 250T 420T 600T 630S",
  4: "45T 168T 288T 400T 535T 630T/38T 192S 368S 512S 630T/35S 310S 455S 630S/40T 138T 310S 508S 630T/100S 242T 380S 420T 568S 630T/110T 284S 395T 535S 630T/68S 242S 400S 520S 630S/128S 315S 470S 630S/40T 170T 460S 560T 630S/165D 460S 630S/70T 170S 460S 545S 630S",
  0: "35T 182T 302T 408T 530T 630T/65S 228S 365S 590S 630T/38S 168S 310T 495S 630S/143S 310S 505S 630S/50S 140T 315S 505S 630S/60S 165S 470S 560S 630S/90S 165S 485S 580T 630S/110S 165S 520S 630S/70T 165S 470S 590S 630S/100D 165S 510S 630D/165S 470S 630S"
};
export function ulasBaba(S) {
  const C = [0, 0], X = eksen(S, C, AZ), { g, n, t, P, W, uv } = X, r = rasgele(1291), I = araclar(S, r), { Y, sec, kutu, orgu, levha } = I, cep = !!S.cep;
  const cok = (a) => Array.from({ length: 8 }, (_, i) => { const q = a / Math.cos(PI / 8), f = PI / 8 + i * DR; return [q * Math.cos(f), q * Math.sin(f)]; }), kare = A.AP + 0.02;
  const DU = [[7.6, 9.9], [-10.6, 5.2], [-9.1, -7.9], [7.2, -9.0]], CEV = [DU[0], DU[1], DU[2], DU[3]]; // haritadaki alçak duvar
  const o = {
    A, C, g, P, W, uv, T: P, merkez: C, yari: 5, yayDar: [-8, 8], on: n, tepe: A.TEP, vakit: "sabah", insanOto: 0, duz: [16, 30], hedefKay: [0, 0], dolu: [cok(A.AP)], engeller: [], sil: (b) => Math.hypot(...b.m) < 6,
    alan: [["kaldirimZ", CEV]], agac: [["cam", -14.5, 11.5, 0.7]], bakis: { u: [n[0] - t[0] * 0.62, n[1] - t[1] * 0.62], e: 0.03, d: 20 }, yuru: [...P(0.6, -11), ...P(0, -7)], icMalzeme: () => ubMalzeme()
  };
  o.serbest = (x, y) => { const q = uv(x, y); if (Math.max(Math.abs(q[0]), Math.abs(q[1])) < kare + 0.35 || (Math.abs(q[0]) < 1.6 && q[1] < 0 && q[1] > -A.AP - 1.5)) return false; for (let i = 1; i < DU.length; i++) { const a = DU[i - 1], b = DU[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), s = ((x - a[0]) * (b[0] - a[0]) + (y - a[1]) * (b[1] - a[1])) / l / l; if (s > 0 && s < 1 && Math.hypot(a[0] + (b[0] - a[0]) * s - x, a[1] + (b[1] - a[1]) * s - y) < 0.45) return false; } };
  o.ziyaret = () => [
    { yol: [W(-9, -17, 3.4), W(-8, -15.2, 2.6)], bak: W(0, 0, 6.9), ad: "Ulaş Baba Türbesi", yazi: "Yapının kitabesi yoktur; biçimine bakılarak 13. yüzyıla verilir. Sekizgen gövde kare bir kaide üstünde yükselir, üstünü sekiz kenarlı sivri bir tuğla külah örter." },
    { yol: [W(-9, -4.4, 1.9), W(-9.4, -1.4, 1.8)], bak: W(-2.2, -1, 3.2), ad: "İki renk taş", yazi: "Duvarlar kızıl kahve Sille taşı ile sarımtırak beyaz taşın karışık dizilmesiyle örülmüştür. Alttaki mermer çerçeveli pencerelerin lokmalı demir parmaklığı vardır; üstte her yüzde ince bir mazgal açılır." },
    { yol: [W(2.6, -10.6, 1.8), W(0.9, -8.3, 1.75)], bak: W(0, -4.3, 2.0), ad: "Mermer kapı", yazi: "Kapı doğudadır; iki yandan üçer basamakla çıkılır. Sivri kemerin üstündeki yarım nar kabartması türbenin en dikkat çeken süsüdür." },
    { yol: [W(0.3, -7.1, 1.65)], bak: W(0, -4.2, 1.5), ad: "Kapının önünde", yazi: "Tabelasında cuma günleri açık olduğu yazılıdır. İçerinin serbestçe kullanılabilen bir fotoğrafı bulunmadığından gezinti burada, kapının önünde biter. Burada sessizce Fâtiha okunur." }
  ];
  o.insan = () => [[...P(2.6, -7.4), g, P(0, -4), "dua", "amca", 1]];
  agacAc(S, o, 13); duvarAc(S, C, 15);
  o.yap = () => { for (let k = 0; k < 8; k++) yuz(k); kapi(); basamak(); I.kulah("ubTugla", X, AZ, A.AP + 0.06, A.SAC + 0.02, A.TEP - A.SAC, { renkler: R.kul, derz: R.tugHarc, q: 0.078, koyu: (k, u, s) => (s < 0.5 ? 0.86 : 1) }); sirt(); alem(); eskit(S, ["ubTas"], { g, cek: 0.2, ust: A.TAS, alt: 1.5, nem: 0.26, akinti: 0.24 }); eskit(S, ["ubTugla"], { g, cek: 0.42, ust: A.SAC, akinti: 0.2, leke: 0.24, solgun: 0.05 }); cevre(); eskit(S, ["ubBeton"], { g, cek: 0.2, ust: 1.2, alt: 0.6 }); };

  const tasRenk = (h, p) => { const f = h < 1.6 ? 0.8 + h * 0.12 : 1; return kar(r() < p ? sec(R.trav) : sec(h < 1.5 && r() < 0.7 ? R.sillKoyu : R.sille), (0.88 + r() * 0.2) * f); };
  function yuz(k) {
    const M = duzM(C, AZ + k * DR, A.AP, g), ana = k % 2 === 0, kp = k === 0, pn = ana && !kp, ma = { u0: -0.062, u1: 0.062, alt: 3.76, ust: (u) => 4.6 + 0.12 * (1 - Math.abs(u) / 0.062) }, dl = [ma]; if (pn) dl.push({ u0: -0.8, u1: 0.8, alt: 0.55, ust: () => 2.29 }); if (kp) dl.push({ u0: -0.85, u1: 0.85, alt: -1, ust: () => 3.65 });
    const op = { delik: dl, en: [0.42, 1.05], g: 0.007, gu: 0.006, dd: 0.02, derz: R.harc, kal: () => (r() - 0.5) * 0.02 };
    const L = TASLAR[k]?.split("/"), Mo = oynak(M, T, 0.013, k), nr = YK.length - 1; if (L) L.forEach((s, i) => { let a = -T; const j = nr - 1 - i; for (const q of s.split(" ")) { const b = -T + (parseInt(q) / 630) * 2 * T, c = q.at(-1), f = YK[j] < 1.6 ? 0.8 + YK[j] * 0.12 : 1; orgu("ubTas", Mo, [YK[j], YK[j + 1]], [a, b], () => kar(sec(c === "T" ? R.trav : c === "D" ? R.sillKoyu : R.sille), (0.92 + r() * 0.14) * f), { ...op, en: [b - a, b - a] }); a = b; } });
    orgu("ubTas", Mo, L ? YK.slice(0, nr - L.length + 1) : YK, [-T, T], (j, z, u, h) => tasRenk(h, TR[j]), op);
    if (ana) orgu("ubTas", M, [-0.6, 0.02, 0.29, A.KB], [-kare, kare], (j, z, u, h) => tasRenk(h, 0.12), op);
    else { // kare kaidenin köşesi: sekizgene yaslanan iki eğik üçgen
      const a = k * DR + AZ, b = [Math.sin(a), Math.cos(a)], ko = [C[0] + b[0] * kare * Math.SQRT2, C[1] + b[1] * kare * Math.SQRT2, g + A.KB], te = M(0, A.KU + 0.1, 0.02); for (const s of [-1, 1]) { const e = M(s * T, A.KB, 0.0), N = cep ? 3 : 6; for (let i = 0; i < N; i++) { const L = (f, w) => [0, 1, 2].map((z) => (te[z] * (1 - f) + (e[z] * (1 - w) + ko[z] * w) * f)), f0 = i / N, f1 = (i + 1) / N - 0.006, m = Math.max(1, Math.round((i + 1) / 2)); for (let j = 0; j < m; j++) { const w0 = j / m + 0.003, w1 = (j + 1) / m - 0.003, q = [L(f0, w0), L(f0, w1), L(f1, w1), L(f1, w0)]; Y("ubTas").dort(...q, [f0 * 0.6 + j * 0.3, w0 * 0.4, f0 * 0.6 + j * 0.3, w1 * 0.4, f1 * 0.6 + j * 0.3, w1 * 0.4, f1 * 0.6 + j * 0.3, w0 * 0.4], kar(r() < 0.3 ? sec(R.trav) : sec(R.sillKoyu), 0.95 + r() * 0.2)); } } const d = 0.008, z = (p) => [p[0], p[1], p[2] - d]; Y("ubTas").dort(z(te), z(e), z(ko), z(ko), [0, 0, 0.5, 0, 0.5, 0.3, 0.5, 0.3], kar(R.harc, 0.7)); }
    }
    // Mazgal
    { const y = [[-0.062, 3.76], [0.062, 3.76], [0.062, 4.6], [0, 4.72], [-0.062, 4.6]]; I.cevre("ubTas", M, y, 0, -0.45, kar(R.sille[1], 0.55)); levha("ubKara", M, y, [], -0.44, [1, 1, 1]); }
    // Taş silme, tuğla kasnak
    profil(Y("ubTas"), M, [[-T, A.TAS], [T, A.TAS]], [[0, 0, 0.7], [0.0, 0.035, 0.75], [0.05, 0.045, 0.95], [0.06, 0.075, 0.8], [0.1, 0.105, 1], [0.15, 0.115, 1.08], [0.19, 0.1, 1.05], [0.2, 0.125, 0.85], [0.27, 0.14, 1.08], [0.29, 0.13, 1.1], [0.31, -0.02, 1.05]], (i) => R.silme[(k + i) % 3], { gonye: T8 });
    const tb = (j, z, u, h) => kar(sec(R.tug), 0.86 + r() * 0.24), H = kotlar(A.KS, A.SAC, cep ? 0.14 : 0.07), nh = H.length - 1, to = { en: [0.18, 0.27], g: 0.006, gu: 0.004, dd: 0.01, derz: R.tugHarc, kal: () => (r() - 0.5) * 0.008 }, a0 = cep ? 1 : 2, ic = T - 0.24;
    orgu("ubTugla", M, H.slice(0, a0 + 1), [-T, T], tb, to); orgu("ubTugla", M, H.slice(nh - a0), [-T, T], tb, to); for (const s of [-1, 1]) orgu("ubTugla", M, H.slice(a0, nh - a0 + 1), s < 0 ? [-T, -ic] : [ic, T], tb, to); const G = (u, h, d) => M(u, h, d - 0.045); orgu("ubTugla", G, H.slice(a0, nh - a0 + 1), [-ic, ic], (j, z, u, h) => kar(tb(), 0.95), to); { const q = I.dik(-ic, ic, H[a0], H[nh - a0]); I.cevre("ubTugla", M, q, 0, -0.06, kar(R.tug[1], 0.7)); }
    orgu("ubTugla", (u, h, d) => M(u, h, d + 0.035), [A.SAC - 0.065, A.SAC + 0.005], [-T - 0.014, T + 0.014], tb, to); { const e = T + 0.014, h = A.SAC - 0.065; Y("ubTugla").dort(M(-T, h, -0.02), M(T, h, -0.02), M(e, h, 0.035), M(-e, h, 0.035), [0, 0, 1, 0, 1, 0.02, 0, 0.02], kar(R.tug[1], 0.5)); }
    if (pn) pencere(M);
  }
  function pencere(M) {
    const a = 0.43, y0 = 0.78, y1 = 2.03, c = () => kar(sec(R.mermer), 0.92 + r() * 0.12), D = 0.055; // mermer çerçeve dört parça
    kutu("ubMermer", M, -0.8, 0.8, y1, 2.29, -0.3, D, c()); kutu("ubMermer", M, -0.8, -a, y0, y1 - 0.004, -0.3, D - 0.004, c()); kutu("ubMermer", M, a, 0.8, y0, y1 - 0.004, -0.3, D - 0.003, c()); kutu("ubMermer", M, -0.82, 0.82, 0.55, y0 - 0.004, -0.3, D + 0.035, c());
    levha("ubTas", M, [[-0.19, 2.3], [0.19, 2.3], [0.36, 2.68], [-0.36, 2.68]], [], 0.006, kar(R.trav[2], 1.05)); I.cevre("ubTas", M, [[-0.19, 2.3], [0.19, 2.3], [0.36, 2.68], [-0.36, 2.68]], -0.01, 0.006, kar(R.harc, 0.7));
    for (const [e, f, q] of [[-a, y0, 0.72], [a, y0, 0.72]]) Y("ubMermer").dort(M(e, f, -0.28), M(e, y1, -0.28), M(e, y1, -0.5), M(e, f, -0.5), [0, 0, 0.3, 0, 0.3, 0.05, 0, 0.05], kar(R.mermer[1], q)); Y("ubKara").dort(M(-a, y0, -0.46), M(a, y0, -0.46), M(a, y1, -0.46), M(-a, y1, -0.46), [0, 0, 1, 0, 1, 1, 0, 1], [1, 1, 1]);
    for (const [x0, x1, h0, h1] of [[-a, -a + 0.07, y0, y1], [a - 0.07, a, y0, y1], [-a, a, y1 - 0.07, y1], [-a, a, y0, y0 + 0.07], [-0.035, 0.035, y0, y1], [-a, a, 1.6, 1.65]]) kutu("ubAhsap", M, x0, x1, h0, h1, -0.45, -0.4, kar(R.pas, 1.1)); I.lokma("ubDemir", M, -a, a, y0, y1, 7, 9, -0.05, kar(R.pas, 1.25), 0.012);
  }

  /* ================= Doğu kapısı: tek parça gibi duran mermer levha ================= */
  function kapi() {
    const M = duzM(C, AZ, A.AP, g), D = 0.035, uvP = (u, h) => [PU(u), PV(h)], ak = [0.84, 0.82, 0.775], pl = (q, z0, z1, c) => q.forEach((p, i) => { const s = q[(i + 1) % q.length]; Y("ubPano").dort(M(...p, z0), M(...s, z0), M(...s, z1), M(...p, z1), [...uvP(...p), ...uvP(...s), ...uvP(...s), ...uvP(...p)], c); });
    const sp = 1.55, ko = 0.62, ki = 0.44, fo = sivri(ko, 0.8, sp, 1.14), fi = sivri(ki, 0.63, sp, 1.14), N = cep ? 16 : 34, LO = yolN(ko, fo, N), LI = yolN(ki, fi, N); LO.unshift([-ko, 0.0]); LO.push([ko, 0.0]); LI.unshift([-ki, 0.0]); LI.push([ki, 0.0]);
    // Yarım nar: üstte yıldız uçları, altta kemerli göz
    const ya = yayN(0, 2.8, 0.5, 0, 74, cep ? 8 : 16).map(([x, y]) => [x, 2.8 + (y - 2.8) * 0.92]), sag = [...ya, [0.115, 3.27], [0.28, 3.47], [0.075, 3.475], [0, 3.61]], sol = sag.slice(0, -1).reverse().map(([x, y]) => [-x, y]), NAR = [...sag, ...sol];
    levha("ubPano", M, [[-0.85, 0], [-0.85, 3.65], [0.85, 3.65], [0.85, 0], [ko, 0], ...LO.slice(1, -1).reverse(), [-ko, 0]], [NAR], D, ak, uvP); pl([[-0.85, 0], [-0.85, 3.65], [0.85, 3.65], [0.85, 0]], -0.08, D, [0.8, 0.79, 0.77]);
    // Göz çevresindeki eğik pah ve içerlek alan
    { const m = [0, 3.05], ic = NAR.map(([x, y], i) => { const a = NAR[(i + NAR.length - 1) % NAR.length], b = NAR[(i + 1) % NAR.length], f = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [-(q[1] - p[1]) / l, (q[0] - p[0]) / l]; }, n1 = f(a, [x, y]), n2 = f([x, y], b), k = Math.max(0.55, 1 + n1[0] * n2[0] + n1[1] * n2[1]); return [x + ((n1[0] + n2[0]) / k) * 0.07, y + ((n1[1] + n2[1]) / k) * 0.07]; }); void m; NAR.forEach((p, i) => { const j = (i + 1) % NAR.length; for (const [q, w, z0, z1, k] of [[0, 0.4, D, D - 0.02, 1.05], [0.4, 0.55, D - 0.02, D - 0.06, 0.55], [0.55, 1, D - 0.06, D - 0.085, 0.82]]) { const e = (s, f) => [NAR[s][0] + (ic[s][0] - NAR[s][0]) * f, NAR[s][1] + (ic[s][1] - NAR[s][1]) * f], L = [e(i, q), e(j, q), e(j, w), e(i, w)]; Y("ubPano").dort(M(...L[0], z0), M(...L[1], z0), M(...L[2], z1), M(...L[3], z1), L.flatMap((v) => uvP(...v)), [k, k, k]); } }); levha("ubPano", M, ic, [], D - 0.085, [0.84, 0.81, 0.76], uvP); kutu("ubMermer", M, -0.52, 0.52, 2.765, 2.79, D - 0.01, D + 0.012, R.mermer[2]); }
    // Kemer silmesi: kademeli içe iner, dipte ayağa oturur
    const Z = [[0, D, 1], [0.05, D + 0.035, 0.92], [0.22, D + 0.045, 1.08], [0.36, D + 0.02, 0.84], [0.4, D - 0.03, 0.62], [0.55, D - 0.035, 0.98], [0.68, D - 0.05, 0.9], [0.72, D - 0.1, 0.62], [0.88, D - 0.11, 0.98], [1, D - 0.13, 0.9], [1, -0.34, 0.6]]; for (let i = 1; i < LO.length; i++) for (let k = 1; k < Z.length; k++) { const q = (j, f) => [LO[j][0] + (LI[j][0] - LO[j][0]) * f, LO[j][1] + (LI[j][1] - LO[j][1]) * f], a = Z[k - 1], b = Z[k], L = [q(i - 1, a[0]), q(i, a[0]), q(i, b[0]), q(i - 1, b[0])]; Y("ubPano").dort(M(...L[0], a[1]), M(...L[1], a[1]), M(...L[2], b[1]), M(...L[3], b[1]), L.flatMap((v) => uvP(...v)), [b[2] * 0.93, b[2] * 0.87, b[2] * 0.79]); }
    for (const s of [-1, 1]) kutu("ubPano", (u, h, d) => M(u, h, d), s < 0 ? -ko : ki, s < 0 ? -ki : ko, 0.0, A.ES + 0.09, -0.3, D + 0.045, [0.86, 0.81, 0.74]);
    // Ahşap kapı: dört sütun, üç sıra ayna
    const z = -0.24, ys = A.ES + 0.02, w = 0.45, ah = (k) => kar(R.ahsap, k); kutu("ubAhsap", M, -w, w, ys, 2.3, z - 0.05, z, ah(0.72)); const U = [-0.43, -0.215, 0, 0.215, 0.43], HH = [[ys + 0.1, 1.07], [1.14, 1.44], [1.5, 2.3]]; for (const u of U) kutu("ubAhsap", M, u - (Math.abs(u) > 0.4 ? 0.05 : 0.024), u + (Math.abs(u) > 0.4 ? 0.05 : 0.024), ys, 2.3, z, z + 0.022, ah(1)); for (const [a, b] of [[ys, ys + 0.1], [1.07, 1.14], [1.44, 1.5]]) kutu("ubAhsap", M, -w, w, a, b, z, z + 0.024, ah(1.04));
    for (let i = 0; i < 4; i++) for (const [a, b] of HH) kutu("ubAhsap", M, U[i] + (i ? 0.05 : 0.08), U[i + 1] - (i < 3 ? 0.05 : 0.08), a + 0.03, b - 0.03, z, z + 0.01, ah(0.78 + r() * 0.1));
    kutu("ubDemir", M, -0.405, -0.37, 1.2, 1.42, z + 0.022, z + 0.03, kar(R.demir, 1.4)); { const p = M(-0.19, 1.105, z + 0.07), q = M(-0.19, 1.105, z + 0.02); I.cubuk("ubPirinc", q, p, 0.012, ak, 8); const e = [p[0] - q[0], p[1] - q[1]].map((v) => v / 0.05); for (const [a, b, d0, d1] of [[0.012, 0.03, 0, 0.012], [0.03, 0.03, 0.012, 0.03], [0.03, 0.01, 0.03, 0.044]]) for (let i = 0; i < 12; i++) { const f = (j, q, d) => { const s = (j * PI) / 6; return M(-0.19 + Math.cos(s) * q, 1.105 + Math.sin(s) * q, z + 0.055 + d); }; Y("ubPirinc").dort(f(i, a, d0), f(i + 1, a, d0), f(i + 1, b, d1), f(i, b, d1), [0, 0, 1, 0, 1, 1, 0, 1], ak); } void e; }
    kutu("ubBeton", M, -ki, ki, 0, A.ES, -0.4, D, renk("#8b93a6"));
    // Tabela ve kapı numarası
    for (const [ad, a, b, e, f] of [["ubLevha", 0.96, 1.56, 1.8, 2.1], ["ubNo", 0.91, 1.09, 2.14, 2.265]]) { kutu("ubDemir", M, a, b, e, f, 0, 0.018, [0.7, 0.7, 0.7]); Y(ad).dort(M(a, e, 0.0195), M(b, e, 0.0195), M(b, f, 0.0195), M(a, f, 0.0195), [0, 0, 1, 0, 1, 1, 0, 1], ak); }
  }
  // İki yandan üçer basamak: ölçüler kestirme
  function basamak() {
    const M = duzM(C, AZ, A.AP, g), B = 0.95, bas = (a, b, y0, y1) => { kutu("ubTas", M, a, b, y0, y1 - 0.05, 0.0, B - 0.03, kar(sec(R.sille), 1.0)); profil(Y("ubTas"), M, [[a, y1 - 0.05], [b, y1 - 0.05]], [[0, B - 0.03, 0.7], [0.012, B, 0.9], [0.035, B + 0.012, 1.05], [0.05, B, 1.05]], sec(R.trav)); kutu("ubTas", M, a, b, y1 - 0.05, y1, 0, B, kar(sec(R.trav), 0.96)); };
    bas(-0.72, 0.72, -0.4, A.ES - 0.005); for (const s of [-1, 1]) for (const [i, y] of [[0, 0.28], [1, 0.14]]) { const a = 0.72 + i * 0.32, b = a + 0.32 + (i ? 0 : 0); bas(s < 0 ? -b : a, s < 0 ? -a : b, -0.4, y); }
  }
  // Külah ve kasnak köşelerinde dik tuğla sırtlar (33. tur)
  function sirt() { const K = 1 / Math.cos(PI / 8); for (let k = 0; k < 8; k++) { const f = AZ + (k + 0.5) * DR, q = (a, h) => [Math.sin(f) * a, Math.cos(f) * a, g + h]; I.cubuk("ubTugla", q((A.AP + 0.06) * K, A.SAC + 0.02), q(0.06, A.TEP - 0.1), 0.045, kar(R.kul[1], 1.08), 5); I.cubuk("ubTugla", q((A.AP + 0.01) * K, A.KS), q((A.AP + 0.01) * K, A.SAC - 0.06), 0.035, kar(R.tug[0], 0.95), 5); } }
  function alem() { const y = g + A.TEP; S.torna("ubTugla", C, [[0.12, y - 0.24], [0.1, y - 0.06], [0.03, y + 0.03]], 8, R.kul[1]); S.torna("ubDemir", C, [[0.03, y - 0.05], [0.028, y + 0.12], [0.012, y + 0.14], [0.01, y + 0.75], [0.002, y + 0.8]], 8, kar(R.demir, 2.2));
    // Paratoner iletkeni: uçtan kuzeydoğu köşesine iner
    const f = AZ - (3 * PI) / 8, q = (a, h) => [Math.sin(f) * a, Math.cos(f) * a, g + h], K = 1 / Math.cos(PI / 8); I.cubuk("ubDemir", q(0.05, A.TEP + 0.1), q((A.AP + 0.1) * K, A.SAC + 0.05), 0.012, kar(R.demir, 1.6), 5); I.cubuk("ubDemir", q((A.AP + 0.1) * K, A.SAC + 0.05), q((A.AP + 0.17) * K, A.TAS + 0.2), 0.012, kar(R.demir, 1.6), 5); I.cubuk("ubDemir", q((A.AP + 0.17) * K, A.TAS + 0.2), q((A.AP + 0.03) * K, 0.6), 0.012, kar(R.demir, 1.6), 5); }
  /* ================= Alçak beton duvar, babalar, demir çit ================= */
  function cevre() {
    const zem = (p) => S.h(...p) - 0; for (let i = 1; i < DU.length; i++) { const a = DU[i - 1], b = DU[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n = Math.round(l / 3.4), at = (s) => [a[0] + u[0] * s, a[1] + u[1] * s]; (S.duvarHat ||= []).push([a, b]);
      for (let k = 0; k <= n; k++) { const p = at((l * k) / n), y = zem(p); if (k === n && i < DU.length - 1) continue; const c = sec(R.beton); S.kutu("ubBeton", p, u, y - 0.4, 0.36, 0.36, 1.62, kar(c, 0.96)); S.kutu("ubBeton", p, u, y + 1.22, 0.44, 0.44, 0.07, kar(c, 1.05)); if (k < n) { const e = l / n - 0.36, m = at((l * (k + 0.5)) / n), z = zem(m), w = [at((l * k) / n + 0.18), at((l * (k + 1)) / n - 0.18)]; S.kutu("ubBeton", m, u, z - 0.4, e, 0.2, 0.86, sec(R.beton)); S.kutu("ubBeton", m, u, z + 0.46, e, 0.28, 0.06, kar(sec(R.beton), 1.04)); I.cit("ubDemir", w[0], w[1], 0.52, 0.68, R.demir, { yer: (x, y) => S.h(x, y), ara: 0.125, uc: 0.09 }); } } }
    const L = [renk("#7d8a4a"), renk("#8f9656"), renk("#6b7a3f")]; for (let i = 0; i < (cep ? 10 : 34); i++) { const a = r() * 6.28, s = kare + 0.12 + r() * 0.3, q = [Math.sin(a), Math.cos(a)], m = Math.max(Math.abs(q[0]), Math.abs(q[1])), p = [(q[0] / m) * s, (q[1] / m) * s]; if (p[0] > 3.5 && Math.abs(p[1]) < 1.6) continue; ot(Y("ubOt"), [...p, S.h(...p)], 0.08 + r() * 0.14, r, L, 5); }
  }
  // Çevre (30. tur): yalnız fotoğraflarda görülen parçalar
  renkAyar(o, { ubTas: [0.968, 0.854, 0.669], ubTugla: [0.966, 0.902, 0.754] }); // 31. tur: fotoğraftan ölçülen renk
  return cevre30(S, o, (A) => {
    // Solda yatay bantlı, koyu camlı yüksek iş binası; önde demir parmaklıklı alçak duvarın dibinde ot
    { const m = [-14, -7.5], u = [0.94, -0.34], z = S.h(...m) - 0.3, B = A.renk("#b9b6a6"), C = A.renk("#1b333b"), n = A.cep ? 5 : 7; S.kutu("cvoTas", m, u, z, 9, 8, n * 3.3, C, 0.9); for (let i = 0; i <= n; i++) S.kutu("cvoTas", m, u, z + i * 3.3 - 0.45, 9.3, 8.3, 0.95, B, 0.9);
      for (let i = 0; i < 8; i++) S.kutu("cvoDemir", [m[0] + u[0] * (i * 1.12 - 3.92), m[1] + u[1] * (i * 1.12 - 3.92)], u, z, 0.09, 8.1, n * 3.3, A.renk("#8f988f"), 0.9);
      for (let i = 0; i < 7; i++) S.kutu("cvoDemir", [m[0] - u[1] * (i * 1.14 - 3.42), m[1] + u[0] * (i * 1.14 - 3.42)], u, z, 9.1, 0.09, n * 3.3, A.renk("#8f988f"), 0.9); }
    for (const [x, y] of [[4.4, -5.0], [2.0, -6.2], [7.2, -2.6]]) A.kilic([x, y], { H: 0.18, n: 14 });
  });
}
