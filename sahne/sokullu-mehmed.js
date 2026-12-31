// SOKULLU MEHMED PAŞA TÜRBESİ (Eyüpsultan; Mimar Sinan, 1568-69): sekizgen küfeki gövde, her yüzde silmeli çerçeve içinde iki sıra pencere, kurşun kubbe; solunda kitabeli avlu kapısı, ardında kırmızı beyaz sıralı dershane.
// Dayanak: Karakalem'in Commons'taki iki fotoğrafı (CC BY-SA 4.0). Ölçüler ve kapının yeri iki fotoğrafın birlikte perspektif çözümünden; sekizgenin yeri ve yönü ile dershanenin ortası OpenStreetMap'ten. Kubbenin haritadaki yeri fotoğraftaki doğrultuyla 0,3 m içinde tutar.
// Tahminler: fotoğrafta görünmeyen beş yüz görünenlerin eşi; dershanenin arka tarafı, revak ve hazirenin arka duvarı yaklaşık. Kapı kilitli, içerinin serbest fotoğrafı yok: içerisi çizilmedi.
// K(a, b): (0,0) türbenin ortası; b içeri (batı-güneybatı), a caddeden bakana göre sağ. h: caddenin döşemesinden metre.
import { rasgele } from "./dokular.js";
import { yum } from "./bursa-ortak.js";
import { tasDuvar, ag } from "./uc-kumbetler-orgu.js";
import { arac, kar } from "./burmali-minare-ortak.js";
import { sivF, sivN, kemerTas } from "./ahmed-gazi-becin-ortak.js";
import { cubuk } from "./barok-ortak.js";
import { aralikAc } from "./cimcime-ortak.js";
import { duvarSil } from "./vezir-ortak.js";
import { dikTas, otlar } from "./fatma-hanim-ortak.js";
import { palmiye, yesil } from "./istanbul-dort-ortak.js";
import { smMalzeme, R } from "./sokullu-mehmed-doku.js";

const PI = Math.PI, C = [7.2, 2.4], A = 6.18, T8 = Math.tan(PI / 8), H = 10.03, UV = [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], DW = -2, G = -9.72, KD = -14.67, DM = [-16.1, 6.6];
const Q = { FW: 1.87, FT: 9.62, FB: 0.33, uw: 0.68, ub: 5.95, uy: 7.55, uh: 0.86, lw: 0.9, ly: 4.04, lh: 1.09, ww: 0.66, wb: 0.88, wt: 3.44, jw: 0.92, jb: 0.64, jt: 3.7 };
// Üst pencerenin kemeri: yuvarlak omuz, tepeye düz çıkan kollar
const KE = [[1, 0], [0.985, 0.12], [0.93, 0.25], [0.83, 0.4], [0.68, 0.56], [0.48, 0.73], [0.25, 0.88], [0, 1]], KN = (W, H, y) => [...KE.map(([a, b]) => [-a * W, y + b * H]), ...KE.slice(0, -1).reverse().map(([a, b]) => [a * W, y + b * H])], KF = (W, H, y) => (x) => { const u = Math.min(1, Math.abs(x) / W); let i = 1; while (i < 7 && KE[i][0] > u) i++; const [a, b] = KE[i - 1], [c, d] = KE[i]; return y + H * (b + ((d - b) * (a - u)) / (a - c)); };
const kare = (W, a, b, x = 0) => [[x - W, a], [x + W, a], [x + W, b], [x - W, b]];

export function sokulluMehmed(S) {
  const f = (71.5 * PI) / 180, U = [-Math.cos(f), Math.sin(f)], K = (a, b) => [C[0] + a * U[0] - b * U[1], C[1] + a * U[1] + b * U[0]], ab = (x, y) => { const X = x - C[0], Z = y - C[1]; return [X * U[0] + Z * U[1], -X * U[1] + Z * U[0]]; }, g = S.ham(...K(-2, -9)) + 0.06, r = rasgele(1568);
  const P = arac(S, { K, U, g, r, n: { tas: "smTas", silme: "smTas", demir: "smDemir", ahsap: "smAhsap", cam: "smKara", kara: "smKara" }, pal: R.tas, koyu: R.gri, derz: R.derz, sira: 0.36 }), { cep, Y, sec, w, dk, DZ, it, kut, kutK, yan, levha, yuzN, cerc, izgara } = P;
  const vv = (R0, i) => { const t = ((i - 0.5) * PI) / 4, q = R0 / Math.cos(PI / 8); return [q * Math.sin(t), -q * Math.cos(t)]; }, sek = (R0) => Array.from({ length: 8 }, (_, i) => vv(R0, i)), uz8 = (a, b) => Math.max(...Array.from({ length: 8 }, (_, i) => a * Math.sin((i * PI) / 4) - b * Math.cos((i * PI) / 4)));
  const ALAN = [-25, 7.2, -14, 17], icte = (a, b) => a > ALAN[0] && a < ALAN[1] && b > ALAN[2] && b < ALAN[3];
  const o = {
    C, g, K, ab, merkez: C, yari: 11, on: [-(K(0, 1)[0] - C[0]), -(K(0, 1)[1] - C[1])], tepe: 16, vakit: "ogle", hedefKay: [0, 0], engeller: [], insanOto: 0, insan: () => [], T: (a, b) => K(a, -b), icMerkez: C, icMalzeme: () => smMalzeme(cep), yayDar: [-6, 3],
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, ALAN[0] - a, a - 12), Math.max(0, -15 - b, b - 12)); return g - 0.03 + (h - g + 0.03) * yum(0, 12, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (uz8(a, b) < A + 0.4) return false; if (a > -25 && a < -5.5 && b > -2.7 && b < 16.5) return false; if (a > -70.6 && a < -25.3 && b > -11.2 && b < 18.5) return false; return undefined; },
    dolu: [sek(A + 0.06).map((p) => K(...p)), dk(-13.6, -5.9, DW, DW + 0.5), dk(-24.6, -11.9, DW, 16), dk(-70.3, -25.6, -10.9, 18.2)], sil: (b) => { const [a, c] = ab(...b.m); return (a > -24 && a < 6 && c > -4 && c < 15) || (a > -62 && a < -24 && c > -8 && c < 22) || (a > -8 && a < 4 && c < -14 && c > -40); /* karşıdaki yapının haritadaki sınırı fotoğrafın çekildiği yeri örtüyor */ },
    alan: [["tasZ", [[-26, -40], [14, -40], [14, -14], [-26, -14]].map((q) => K(...q))], ["tasZ", [[-25, -14], [7, -14], [12, -10], [12, 9], [5.2, 9], [6.3, 0], [6, -2], [-25, -2]].map((q) => K(...q))], ["cim", [[-11.9, -1.5], [-5.9, -1.5], [-6.3, 2.6], [-2.6, 6.3], [-2.6, 8.4], [-11.9, 8.4]].map((q) => K(...q))]],
    agac: [["cinar", ...K(12.2, -2.5), 1.45], ["cinar", ...K(12.5, 5.5), 1.3], ["cinar", ...K(16, -8.5), 1.35]], bakis: { u: [0, 1], e: 0.1, d: 20 }, yuru: [...K(10.5, -13), ...K(10, 5)]
  };
  o.bakisSec = () => { const dik = globalThis.innerWidth < globalThis.innerHeight * 0.8, s = dik ? 0.2 : 0.1, l = Math.hypot(1, s), n = K(s / l, -1 / l); Object.assign(o.bakis, { u: [n[0] - C[0], n[1] - C[1]], e: dik ? 0.13 : 0.1, d: dik ? 34 : 24.5 }); }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [w(7.6, -13.2, 1.7), w(4.6, -12.6, 1.7)], bak: w(-0.6, -2, 5.0), ad: "Sokullu Mehmed Paşa Türbesi", yazi: "Mimar Sinan’ın eseridir; medreseyle birlikte 1568-1569’da tamamlandı. Sokullu burayı genç yaşta kaybettiği oğulları için yaptırmıştı, 1579’da kendisi de yanlarına defnedildi." },
    { yol: [w(1.6, -11.8, 1.65), w(0.3, -10.6, 1.65)], bak: w(0, -A, 3.4), ad: "Pencereli yüz", yazi: "Her yüz silmeli bir taş çerçeveyle çevrilidir. Altta demir parmaklıklı pencere ile halkalı şebeke, üstte sivri kemerli petek pencere vardır. Bu yan ve soldaki yüz fotoğraftan, görünmeyen öteki yüzler onlara benzetilerek çizildi." },
    { yol: [w(-3.6, -10.8, 1.65), w(-6.4, -9.2, 1.6)], bak: w(-4.4, -4.4, 1.9), ad: "Küçük su nişi", yazi: "Soldaki yüzün eteğinde kemerli, küçük bir niş vardır. Yanındaki levhanın yazısı fotoğraftan okunamadığı için boş bırakıldı." },
    { yol: [w(-8.6, -8.6, 1.65), w(-9.7, -7.2, 1.6)], bak: w(G, DW, 2.3), ad: "Avlu kapısı", yazi: "Kapının üstünde yeşil zeminli, on iki bölmeli bir kitabe vardır. Yazısı okunup doğrulanamadığı için bölmeler boş bırakıldı. Soldaki kubbeli yapı medresenin dershanesidir; türbeye üç kemerli bir revakla bağlanır. Revak ile dershanenin arkası yaklaşık çizildi." },
    { yol: [w(-8.4, -5.8, 1.6), w(-7.7, -4.4, 1.6)], bak: w(-7.5, 0.6, 1.35), ad: "Hazire penceresi", yazi: "Demir parmaklığın ardında mezar taşları ve yeşillik görünür. Kapı fotoğraflarda kilitlidir, içerinin serbest fotoğrafı da bulunamadı; ziyaret burada biter. İçeride Sokullu ile yakınlarına ait on sekiz sanduka vardır. Burada bir Fâtiha okunur." }
  ];

  const tasR = (L, kir = 0.12) => (j, z, u, h) => kar(z() < 0.05 ? sec(R.sari, z) : z() < 0.12 ? sec(R.gri, z) : sec(L, z), (0.98 + z() * 0.03) * (1 - kir * Math.exp(-Math.max(0, h) / 0.6)));
  const ort = (M, kot, X, delik = [], { z = 0, en = [0.55, 1.25], renk = tasR(R.tas), ad = "smTas", derz = R.derz } = {}) => tasDuvar(Y(ad), z ? it(M, 0, z) : M, kot, typeof X === "function" ? X : () => X, { r, en: cep ? en.map((v) => v * 1.4) : en, g: 0.002, gu: 0.002, dd: 0.007, delik, derz, kal: () => (r() - 0.5) * 0.003, renk });
  const ks = (a, b, s = 0.36) => { const n = Math.max(1, Math.round((b - a) / (cep ? s * 1.5 : s))); return Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n); };
  const duvarR = (L = R.duvar) => (j, z, u, h) => kar(sec(L, z), (0.95 + z() * 0.07) * (0.8 + 0.2 * yum(0, 0.9, h)) * (1 - 0.12 * Math.max(0, Math.sin(u * 2.1) * 0.6 + Math.sin(u * 5.3) * 0.4)));

  /* ---------- Türbe ---------- */
  function yuz8(i) {
    const M = DZ(vv(A, i), vv(A, i + 1)), l = M.l / 2, on = i < 3 || i === 7; ort(M, ks(0, H), [-l, l], [{ u0: -Q.FW, u1: Q.FW, alt: Q.FB, ust: () => Q.FT }]);
    cerc(M, kare(Q.FW, Q.FB, Q.FT), [[0, 0, 0.75], [0.01, 0.02, 1.03], [0.045, 0.026, 1.05], [0.055, 0.0, 0.7], [0.1, -0.004, 1], [0.115, 0.012, 1.04], [0.16, 0.004, 0.98], [0.175, -0.05, 0.66]], () => kar(sec(r() < 0.5 ? R.gri : R.tas), 0.98), "smTas", { kapali: true });
    const W = Q.FW - 0.175, a0 = Q.FB + 0.175, a1 = Q.FT - 0.175, z = -0.05, N = it(M, 0, z), uF = KF(Q.uw + 0.09, Q.uh + 0.1, Q.uy), lF = sivF(Q.lw + 0.07, Q.lh + 0.07, Q.ly);
    ort(M, ks(a0, a1), [-W, W], [{ u0: -Q.uw - 0.09, u1: Q.uw + 0.09, alt: Q.ub, ust: uF }, { u0: -Q.lw - 0.07, u1: Q.lw + 0.07, alt: Q.ly - 0.07, ust: lF }, { u0: -Q.jw, u1: Q.jw, alt: Q.jb, ust: () => Q.jt }], { z });
    // Üst pencere: pahlı kemer ağzı, geride yuvarlak delikli petek
    { const d = [[-Q.uw - 0.09, Q.ub], ...KN(Q.uw + 0.09, Q.uh + 0.1, Q.uy), [Q.uw + 0.09, Q.ub]], e = [[-Q.uw, Q.ub], ...KN(Q.uw, Q.uh, Q.uy), [Q.uw, Q.ub]]; for (let k = 1; k < d.length; k++) Y("smTas").dort(N(...d[k - 1], 0), N(...d[k], 0), N(...e[k], -0.05), N(...e[k - 1], -0.05), UV, kar(R.tas[k % 6], 1.02)); yan("smTas", N, e, -0.05, -0.2, kar(R.tas[1], 0.9)); kut("smTas", M, 0, Q.ub - 0.07, 2 * Q.uw + 0.2, 0.075, -0.3, z + 0.012, R.tas[2]);
      const wy = 0.57, F = KF(wy, 0.76, Q.uy), L = [[-wy, Q.ub + 0.06], ...KN(wy, 0.76, Q.uy), [wy, Q.ub + 0.06]], D = [], q = 0.079, p = 0.19, v = 0.1645, n = cep ? 6 : 10; yuzN("smTas", N, e, -0.18, 0.25, kar(R.tas[0], 0.97), [L]); yan("smTas", N, [...L, L[0]], -0.18, -0.21, kar(R.tas[1], 0.8));
      for (let j = 0; j < 15; j++) for (let m = -3; m <= 3; m++) { const x = (m + (j % 2 ? 0.5 : 0)) * p, y = Q.ub + 0.165 + j * v; if (Math.abs(x) + q > wy - 0.006 || y + q > F(Math.abs(x) + q * 0.7) - 0.01) continue; D.push(Array.from({ length: n }, (_, s) => [x + q * Math.cos((s / n) * 2 * PI), y + q * Math.sin((s / n) * 2 * PI)])); }
      yuzN("smTas", N, L, -0.205, 0.25, R.sebeke, D); if (on || !cep) for (const d2 of D) yan("smTas", N, [...d2, d2[0]], -0.205, -0.25, kar(R.sebeke, 0.62)); yuzN("smKara", N, L, -0.27, 1); }
    // Alınlık: halka şebeke
    { const d = [[-Q.lw - 0.07, Q.ly - 0.07], ...sivN(Q.lw + 0.07, Q.lh + 0.07, Q.ly, 24), [Q.lw + 0.07, Q.ly - 0.07]], e = [[-Q.lw, Q.ly], ...sivN(Q.lw, Q.lh, Q.ly, 24), [Q.lw, Q.ly]]; yuzN("smTas", N, d, 0.012, 0.25, kar(R.tas[2], 1.0), [e]); yan("smTas", N, [...d, d[0]], 0.012, -0.01, kar(R.tas[0], 0.62)); yan("smTas", N, [...e, e[0]], 0.012, -0.1, kar(R.tas[1], 0.78)); yuzN("smSebeke", N, e, -0.07, 1 / 2.1, kar(R.sebeke, 1.02)); if (!cep) yuzN("smSebeke", N, e, -0.085, 1 / 2.1, kar(R.sebeke, 0.6)); yuzN("smKara", N, e, -0.16, 1); }
    // Alt pencere: silmeli söve, içeride ahşap kanat, önde demir parmaklık
    { cerc(N, kare(Q.jw, Q.jb, Q.jt), [[0, 0, 0.7], [0.012, 0.03, 1.03], [0.05, 0.036, 1.05], [0.062, 0.012, 0.7], [0.14, 0.01, 1], [0.15, 0.024, 1.03], [0.2, 0.02, 1]], () => sec(R.tas), "smTas", { kapali: true }); const x = Q.jw - 0.2, L = kare(Q.ww, Q.wb, Q.wt); yuzN("smTas", N, kare(x, Q.jb + 0.2, Q.jt - 0.2), 0.02, 0.25, R.tas[3], [L]); yan("smTas", N, [...L, L[0]], 0.02, -0.3, kar(R.tas[1], 0.72)); levha("smKara", N, -Q.ww, Q.ww, Q.wb, Q.wt, -0.3);
      for (const u of [-Q.ww + 0.05, 0, Q.ww - 0.05]) kut("smAhsap", N, u, Q.wb, u ? 0.09 : 0.12, Q.wt - Q.wb, -0.3, -0.24, R.ahsap); for (const h of [Q.wb, Q.wt - 0.56, Q.wt - 0.08]) kut("smAhsap", N, 0, h, 2 * Q.ww, 0.08, -0.3, -0.235, R.ahsap); izgara(N, 0, Q.wb, Q.ww * 2, Q.wt - Q.wb, -0.05, { ara: 0.148, q: 0.013, c: R.demir }); }
    // Kaide ve yağmur izi
    ort(M, [-0.7, -0.35, 0], [-l, l], [], { renk: tasR(R.kaide) }); { const e = (d) => l + d * T8, n = 5, nis = i === 7; for (let k = 0; k < n; k++) { const u = -e(0.05) + ((k + 0.5) * 2 * e(0.05)) / n; if (nis && k === 2) continue; kut("smEski", M, u, -0.6, (2 * e(0.05)) / n - 0.006, 0.86, -0.1, 0.05, kar(sec(R.kaide), 0.95 + r() * 0.1)); } }
    levha("smLeke", M, -l, l, H - 1.7, H, 0.03, [0.4, 0.38, 0.34], [0.1 * i, 0.4, 0.1 * i + 0.9, 1]);
    if (i === 7) nisler(M, N);
  }
  function nisler(M, N) { // soldaki yüzün eteğindeki kemerli su nişi ile küçük levha
    const w0 = 0.5, L = [[-0.3, -0.25], ...sivN(0.3, 0.24, 0.16, 14), [0.3, -0.25]]; yuzN("smEski", M, kare(w0 + 0.02, -0.4, 0.5), 0.09, 0.4, kar(R.kaide[1], 0.92), [L]); yan("smEski", M, [...L, L[0]], 0.09, -0.12, kar(R.kaide[1], 0.6)); yuzN("smEski", M, L, -0.1, 0.4, kar(R.kaide[1], 0.42)); for (const s of [-1, 1]) kut("smEski", M, s * (w0 + 0.01), -0.4, 0.03, 0.9, -0.05, 0.09, R.kaide[0]); kut("smEski", M, 0, 0.48, 2 * w0 + 0.05, 0.03, -0.05, 0.1, R.kaide[2]);
    kut("smDuz", N, -1.27, 2.35, 0.42, 0.5, 0, 0.02, R.levha);
  }
  function ust() {
    // Saçak: üst üste üç silme, üstünde kurşun kenar
    for (let i = 0; i < 8; i++) { const M = DZ(vv(A, i), vv(A, i + 1)), l = M.l / 2; cerc(M, [[-l, H - 0.12], [l, H - 0.12]], [[0, 0, 0.72], [0.03, 0.03, 1.02], [0.1, 0.05, 1.03], [0.12, 0.08, 0.72], [0.2, 0.14, 0.98], [0.3, 0.2, 1.03], [0.33, 0.25, 0.72], [0.42, 0.33, 1], [0.54, 0.36, 1.05]], () => sec(R.tas), "smTas", { gonye: T8 });
      const D = (R0, h0, R1, h1, c) => { const [p, q, s, t] = [vv(R0, i), vv(R0, i + 1), vv(R1, i + 1), vv(R1, i)]; Y("smKursun").dort(w(...p, h0), w(...q, h0), w(...s, h1), w(...t, h1), [0, 0, 0.5, 0, 0.5, 0.1, 0, 0.1], c); }; D(A + 0.3, H + 0.43, A + 0.42, H + 0.43, kar(R.kursun[3], 0.4)); D(A + 0.42, H + 0.43, A + 0.42, H + 0.5, kar(R.kursun[3], 0.55)); }
    kubbe([0, 0], (t) => { const q = ((t % (PI / 4)) + PI / 4) % (PI / 4) - PI / 8; return (A + 0.42) / Math.cos(q); }, H + 0.5, 5.4, H + 0.78, 4.8, 48, -PI / 8); alem([0, 0], H + 0.78 + 4.8, 1.3);
  }
  const alem = (c, h, L) => { S.torna("smKursun", K(...c), [[0.2, g + h - 0.06], [0.12, g + h + 0.06], [0.04, g + h + 0.12]], 12, R.kursun[0]); S.alem(K(...c), g + h + 0.08, L * 0.3); };
  // Etekten başlayıp kaburgalı kurşun levhalarla örtülen kubbe; sr(t) eteğin dış sınırı
  function kubbe(c, sr, hE, R0, h0, HK, n, T0) {
    const V = (t, q, h) => w(c[0] + q * Math.sin(t), c[1] - q * Math.cos(t), h), cy = (t) => { const e = 0.03 + t * (PI / 2 - 0.03); return [R0 * Math.cos(e), h0 + HK * Math.sin(e)]; }, nok = (t, v) => { if (v < 0) { const k = v + 1, a = sr(t - T0), [q, h] = cy(0); return V(t, a + (q - a) * k, hE + (h - hE) * k ** 1.4); } return V(t, ...cy(v)); };
    if (cep) n >>= 1; for (const [v0, v1, N] of [[-1, 0, n], [0, 0.42, n], [0.42, 0.8, n], [0.8, 1, n / 2]]) { const m = v0 < 0 ? 2 : cep ? 3 : 5; for (let i = 0; i < N; i++) { const a = T0 + (i / N) * 2 * PI, b = T0 + ((i + 1) / N) * 2 * PI, k = kar(sec(R.kursun), 0.95 + r() * 0.1); ag(Y("smKursun"), (x, j) => nok(a + ((b - a) * x) / 2, v0 + ((v1 - v0) * j) / m), 2, m, (x) => kar(k, x === 1 ? 1.02 : 0.95)); if (cep && i % 2) continue; for (let j = 0; j < m; j++) { const up = (p) => [p[0], p[1], p[2] + 0.012]; cubuk(S, "smKursun", up(nok(a, v0 + ((v1 - v0) * j) / m)), up(nok(a, Math.min(0.99, v0 + ((v1 - v0) * (j + 1)) / m))), 0.022, kar(k, 1.1), 4); } } }
  }

  /* ---------- Avlu duvarı ve kapılar ---------- */
  const DK = 0.5, WT = 2.62; // duvar kalınlığı, yüksekliği
  function pencere(x) { // iki yandaki düğümlü demir parmaklık, silmeli söve
    const M = DZ([x - 1, DW], [x + 1, DW]), L = kare(0.61, 0.47, 2.23); cerc(M, kare(0.73, 0.35, 2.35), [[0, 0, 0.7], [0.015, 0.03, 1], [0.06, 0.03, 1.03], [0.075, 0.008, 0.72], [0.12, 0.006, 1]], () => sec(R.duvar), "smEski", { kapali: true }); yan("smEski", M, [...L, L[0]], 0.006, -DK, kar(R.duvar[0], 0.72)); izgara(M, x * 0, 0.47, 1.22, 1.76, -0.16, { ara: 0.135, q: 0.013, c: R.demir, dug: 0 });
    if (!cep) for (let i = 1; i < 9; i++) for (let j = 1; j < 13; j++) { const u = -0.61 + (1.22 * i) / 9, h = 0.47 + (1.76 * j) / 13; cubuk(S, "smDemir", M(u, h, -0.185), M(u, h, -0.135), 0.026, R.demir, 6); }
  }
  function duvar(a0, a1, pen, { ustL = 1, h = WT } = {}) {
    const m = (a0 + a1) / 2, l = (a1 - a0) / 2; for (const s of [1, -1]) { const M = s > 0 ? DZ([a0, DW], [a1, DW]) : DZ([a1, DW + DK], [a0, DW + DK]); ort(M, ks(-0.4, h, 0.33), [-l, l], pen.map((x) => ({ u0: s * (x - m) - 0.61, u1: s * (x - m) + 0.61, alt: 0.47, ust: () => 2.23 })), { ad: "smEski", renk: duvarR(), derz: R.duvarD, en: [0.45, 1.1] }); }
    for (const x of pen) pencere(x); if (!ustL) return;
    // Eğik harpuşta
    const M = DZ([a0, DW], [a1, DW]), n = Math.max(1, Math.round((a1 - a0) / 0.7)); cerc(M, [[-l, h - 0.02], [l, h - 0.02]], [[0, 0, 0.7], [0.04, 0.06, 1], [0.1, 0.09, 1.03], [0.12, 0.12, 0.75], [0.17, 0.12, 1]], () => sec(R.cati), "smEski");
    for (let i = 0; i < n; i++) { const x0 = -l + (2 * l * i) / n + 0.003, x1 = -l + (2 * l * (i + 1)) / n - 0.003, c = kar(sec(R.cati), 0.95 + r() * 0.12), y0 = h + 0.15, y1 = h + 0.46; Y("smEski").dort(M(x0, y0, 0.12), M(x1, y0, 0.12), M(x1, y1, -DK / 2), M(x0, y1, -DK / 2), [x0 / 2, 0, x1 / 2, 0, x1 / 2, 0.2, x0 / 2, 0.2], c); Y("smEski").dort(M(x1, y0, -DK - 0.12), M(x0, y0, -DK - 0.12), M(x0, y1, -DK / 2), M(x1, y1, -DK / 2), [x1 / 2, 0, x0 / 2, 0, x0 / 2, 0.2, x1 / 2, 0.2], c); Y("smEski").dort(M(x0, h, -DK - 0.12), M(x1, h, -DK - 0.12), M(x1, y0, -DK - 0.12), M(x0, y0, -DK - 0.12), UV, kar(c, 0.8)); }
  }
  // Basık kemer: tepe hk, yarım en q, yay y'den başlar
  const basF = (q, y, k) => { const R0 = (q * q + k * k) / (2 * k); return (u) => y + k - R0 + Math.sqrt(Math.max(0, R0 * R0 - Math.min(q, Math.abs(u)) ** 2)); }, basN = (q, y, k, n = 16) => { const F = basF(q, y, k); return Array.from({ length: n + 1 }, (_, i) => { const u = -q + (2 * q * i) / n; return [u, F(u)]; }); };
  function kapi(x, { q, y, k, W, hs, ht, rw, bz, kit }) { // önü düz, üstü kesik piramit taş örtülü kapı
    const F0 = DW - 0.13, bk = DW + 0.72, F = basF(q, y, k), M = DZ([x - W, F0], [x + W, F0]), A0 = DZ([x + W, bk], [x - W, bk]), rk = duvarR(), O = { ad: "smEski", renk: rk, derz: R.duvarD, en: [0.45, 1] }, del = [{ u0: -q, u1: q, alt: -0.05, ust: F }]; ort(M, ks(-0.05, hs, 0.33), [-W, W], del, O); ort(A0, ks(-0.05, hs, 0.33), [-W, W], del, O); for (const [p, s] of [[[x + W, F0], [x + W, bk]], [[x - W, bk], [x - W, F0]]]) ort(DZ(p, s), ks(-0.4, hs, 0.33), [-(bk - F0) / 2, (bk - F0) / 2], [], O);
    // Kapı ağzı: yan yüzler geçidin içine bakar
    const D = bk - F0, L = [[-q, -0.05], ...basN(q, y, k), [q, -0.05]]; yan("smEski", M, L, 0, -D, (i) => kar(sec(R.duvar), 0.78));
    // Kemerin taş kuşağı ve silmesi
    const B = basN(q, y, k, 7), E = basN(q + 0.24, y + 0.02, k + 0.27, 7); for (let i = 0; i < 7; i++) { const c = kar(sec(R.duvar), 1.04 + r() * 0.06), z = 0.012, s = 0.003; Y("smEski").dort(M(B[i][0] + s, B[i][1], z), M(B[i + 1][0] - s, B[i + 1][1], z), M(E[i + 1][0] - s, E[i + 1][1], z), M(E[i][0] + s, E[i][1], z), [0, 0, 0.1, 0, 0.1, 0.12, 0, 0.12], c); } cerc(M, basN(q + 0.24, y + 0.02, k + 0.27, 18), [[0, 0.004, 0.65], [0.012, 0.03, 1.03], [0.045, 0.03, 1.02], [0.055, 0, 0.7]], R.duvar[2], "smEski");
    // Köşelerdeki ince sütunçe ve saçak silmesi
    for (const s of [-1, 1]) { const u = s * (W - 0.05); for (const [d, z, c] of [[0, 0.02, 1.05], [0.13, 0.012, 0.9]]) cubuk(S, "smEski", M(u - s * d, 0.12, z), M(u - s * d, hs - 0.12, z), 0.035 - d * 0.1, kar(R.duvar[2], c), 8); kut("smEski", M, u - s * 0.06, -0.05, 0.3, 0.2, -0.1, 0.06, R.duvar[3]); }
    for (const [m, l] of [[M, W], [A0, W], [DZ([x + W, F0], [x + W, bk]), D / 2], [DZ([x - W, bk], [x - W, F0]), D / 2]]) cerc(m, [[-l, hs - 0.2], [l, hs - 0.2]], [[0, 0, 0.7], [0.03, 0.03, 1], [0.08, 0.035, 1.02], [0.1, 0.07, 0.75], [0.17, 0.12, 1.02], [0.21, 0.12, 1.04]], () => sec(R.duvar), "smEski", { gonye: 1 });
    { const e = 0.12, a0 = F0 - e, a1 = bk + e, m0 = F0 + 0.62, m1 = bk - 0.12, V = (a, b, h) => w(x + a, b, h), h0 = hs + 0.01, X = W + e, uv = [0, 0, 0.6, 0, 0.6, 0.4, 0, 0.4]; for (const [p, q1, s, t, c] of [[V(-X, a0, h0), V(X, a0, h0), V(rw, m0, ht), V(-rw, m0, ht), 1], [V(X, a0, h0), V(X, a1, h0), V(rw, m1, ht), V(rw, m0, ht), 0.98], [V(X, a1, h0), V(-X, a1, h0), V(-rw, m1, ht), V(rw, m1, ht), 0.94], [V(-X, a1, h0), V(-X, a0, h0), V(-rw, m0, ht), V(-rw, m1, ht), 0.96], [V(-rw, m0, ht), V(rw, m0, ht), V(rw, m1, ht), V(-rw, m1, ht), 1.02]]) Y("smEski").dort(p, q1, s, t, uv, kar(R.cati[0], c * bz)); }
    if (kit) { const [a, b, c] = kit; levha("smKitabe", M, -a, a, b, c, 0.022); cerc(M, kare(a + 0.1, b - 0.09, c + 0.09), [[0, 0, 0.7], [0.012, 0.045, 1.02], [0.05, 0.045, 1.04], [0.065, 0.02, 0.7], [0.1, 0.02, 0.9]], R.duvar[2], "smEski", { kapali: true }); }
    // Eşik ve kilitli demir kanatlar: ortada çerçeve, üstte kemere uyan sabit bölüm
    kutK("smEski", x, DW - 0.1, -0.3, 2 * q + 0.1, 0.5, 0.33, R.duvar[1]); const N = it(M, 0, -0.3), ck = (p, q0, w0 = 0.022) => cubuk(S, "smDemir", p, q0, w0, R.demir, 6); izgara(N, 0, 0.05, 2 * q, y + k - 0.05, 0, { ara: 0.14, q: 0.011, c: R.demir, ust: F, dug: 0 }); for (const u of [-q + 0.025, -0.03, 0.03, q - 0.025]) ck(N(u, 0.05, 0), N(u, F(u) - 0.01, 0), 0.02); for (const h of [0.08, 1.05, y - 0.02]) ck(N(-q, h, 0), N(q, h, 0), 0.018); kut("smDemir", N, 0, 1.0, 0.13, 0.12, -0.02, 0.05, kar(R.demir, 1.5));
  }
  function onYuz() {
    duvar(-8.5, -5.95, [-7.61]); duvar(-13.6, -10.93, [-11.88]);
    kapi(G, { q: 0.69, y: 1.93, k: 0.3, W: 1.21, hs: 3.6, ht: 4.28, rw: 0.89, bz: 1, kit: [0.98, 2.7, 3.2] });
    kapi(KD, { q: 0.52, y: 1.94, k: 0.32, W: 1.05, hs: 3.16, ht: 3.66, rw: 0.7, bz: 0.86 });
    { const M = DZ([-14, DW], [-12.8, DW]); for (const [h, k] of [[1.6, 1], [1.13, 1.12]]) kut("smDuz", M, 0.13, h, 0.5, 0.4, 0, 0.03, kar(R.levha, k)); }
    yasla([-12.45, DW], 0.86, 0.5, 0.42, 1); { const M = DZ(vv(A, 0), vv(A, 1)); const p = [[-0.02, 0.66], [0.42, 0.62], [0.52, -0.02], [0.06, -0.02]], c = R.mermer[1], z = [0.07, 0.07, 0.42, 0.42], V = (i, d) => M(p[i][0], p[i][1] + d * 0.3, z[i] + d), y = Y("smEski"); y.dort(V(3, 0.06), V(2, 0.06), V(1, 0.06), V(0, 0.06), UV, kar(c, 1.05)); y.dort(V(2, 0), V(1, 0), V(1, 0.06), V(2, 0.06), UV, kar(c, 0.85)); y.dort(V(0, 0), V(3, 0), V(3, 0.06), V(0, 0.06), UV, kar(c, 0.85)); y.dort(V(1, 0), V(0, 0), V(0, 0.06), V(1, 0.06), UV, c); }
    // Bitişikteki alçak dükkân: tabelasız, kepengi kapalı
    const x0 = -24.6, x1 = -15.75, hD = 3.45; for (const [p, q] of [[[x0, DW], [x1, DW]], [[x0, 3], [x0, DW]], [[x1, 3], [x0, 3]]]) { const M = DZ(p, q); ort(M, ks(-0.4, hD, 0.4), [-M.l / 2, M.l / 2], [], { ad: "smEski", renk: duvarR(), derz: R.duvarD }); } { const M = DZ([x0, DW], [x1, DW]); for (const u of [-2.5, 1.6]) { kut("smDuz", M, u, 0, 3.3, 2.55, -0.05, 0.03, R.kepenk); if (!cep) for (let h = 0.08; h < 2.5; h += 0.1) kut("smDuz", M, u, h, 3.26, 0.055, 0.02, 0.05, kar(R.kepenk, 1.08)); } kut("smDuz", M, -0.45, 2.62, 7.9, 0.38, -0.02, 0.12, R.tente); kut("smKursun", M, 0, hD, M.l + 0.3, 0.1, -5.05, 0.15, kar(R.kursun[3], 0.7)); }
  }
  function yasla([a, b], en, boy, u, k) { const M = DZ([a - 1, b], [a + 1, b]), c = kar(R.mermer[1], 0.85 * k), z = (h) => 0.6 - h * 1.1, V = (x, h, d) => M(x + h * 0.9, h, z(h) + d), y = Y("smEski"), e = en / 2; y.dort(V(-e, 0, 0.07), V(e * 0.3, 0, 0.07), V(e, boy, 0.07), V(-e * 0.2, boy, 0.07), UV, c); y.dort(V(e * 0.3, 0, 0), V(e, boy, 0), V(e, boy, 0.07), V(e * 0.3, 0, 0.07), UV, kar(c, 0.8)); y.dort(V(-e * 0.2, boy, 0), V(-e, 0, 0), V(-e, 0, 0.07), V(-e * 0.2, boy, 0.07), UV, kar(c, 0.8)); y.dort(V(e, boy, 0), V(-e * 0.2, boy, 0), V(-e * 0.2, boy, 0.07), V(e, boy, 0.07), UV, kar(c, 1.1)); }

  /* ---------- Dershane, kubbeli küçük giriş, revak, hazire ---------- */
  const seritR = (j, z) => (j % 2 ? kar(sec(R.beyaz, z), 0.94 + z() * 0.1) : kar(sec(R.kirmizi, z), 0.95 + z() * 0.08));
  function dershane() {
    const [a, b] = DM, q = 4.15, h1 = 5.05, h2 = 6.62, sr = 3.72, S1 = { ad: "smEski", renk: seritR, derz: R.duvarD, en: [0.3, 0.8] }, kt = (x, y) => Array.from({ length: Math.round((y - x) / 0.285) + 1 }, (_, i, L) => x + (i * (y - x)) / Math.round((y - x) / 0.285));
    for (const [p, s, on] of [[[a - q, b - q], [a + q, b - q], 1], [[a + q, b - q], [a + q, b + q], 1], [[a + q, b + q], [a - q, b + q]], [[a - q, b + q], [a - q, b - q]]]) { const M = DZ(p, s), D = [-1.75, 1.75]; ort(M, kt(-0.3, h1), [-q, q], D.map((x) => ({ u0: x - 0.6, u1: x + 0.6, alt: 3.1, ust: (u) => sivF(0.6, 0.62, 4.0)(u - x) })), S1); for (const x of D) { const N = it(M, x, 0), L = [[-0.6, 3.1], ...sivN(0.6, 0.62, 4.0, 16), [0.6, 3.1]]; yan("smEski", N, [...L, L[0]], 0, -0.2, kar(R.beyaz[0], 0.7)); yuzN("smKara", N, L, -0.2, 1); kemerTas(Y("smEski"), N, 0.6, 0.62, 4.0, 0.22, 0.004, 9, () => kar(sec(R.kirmizi), 0.9)); } cerc(M, [[-q, h1 - 0.02], [q, h1 - 0.02]], [[0, 0, 0.7], [0.05, 0.09, 1], [0.1, 0.1, 1.02]], R.beyaz[0], "smEski", { gonye: 1 }); }
    kutK("smKursun", a, b, h1 + 0.08, 2 * q + 0.3, 2 * q + 0.3, 0.1, kar(R.kursun[3], 0.75));
    const v = (R0, i) => { const p = vv(R0, i); return [p[0] + a, p[1] + b]; }; for (let i = 0; i < 8; i++) { const M = DZ(v(sr, i), v(sr, i + 1)), l = M.l / 2; ort(M, kt(h1 + 0.1, h2), [-l, l], [], S1); cerc(M, [[-l, h2 - 0.03], [l, h2 - 0.03]], [[0, 0, 0.7], [0.05, 0.06, 1], [0.1, 0.08, 0.95], [0.13, 0.17, 0.72], [0.21, 0.22, 1]], () => sec(R.duvar), "smEski", { gonye: T8 }); }
    kubbe(DM, (t) => { const k = ((t % (PI / 4)) + PI / 4) % (PI / 4) - PI / 8; return (sr + 0.26) / Math.cos(k); }, h2 + 0.2, 2.95, h2 + 0.34, 2.32, 28, -PI / 8); alem(DM, h2 + 2.66, 1.1);
    // Kapının ardındaki küçük kubbeli giriş
    { const c = [-14.75, 0.55], e = 1.3, hE = 3.72; for (const [p, s] of [[[c[0] - e, c[1] - e], [c[0] + e, c[1] - e]], [[c[0] + e, c[1] - e], [c[0] + e, c[1] + e]], [[c[0] - e, c[1] + e], [c[0] - e, c[1] - e]]]) { const M = DZ(p, s), F = sivF(0.86, 0.95, 2.2); ort(M, ks(-0.3, hE, 0.33), [-e, e], [{ u0: -0.86, u1: 0.86, alt: -0.3, ust: F }], { ad: "smEski", renk: duvarR(R.beyaz), derz: R.duvarD }); yan("smEski", M, [[-0.86, -0.3], ...sivN(0.86, 0.95, 2.2, 16), [0.86, -0.3]], 0, -0.3, kar(R.beyaz[1], 0.7)); cerc(M, [[-e, hE - 0.06], [e, hE - 0.06]], [[0, 0, 0.7], [0.05, 0.08, 1], [0.1, 0.1, 1.02]], R.beyaz[1], "smEski", { gonye: 1 }); }
      kubbe(c, (t) => (e + 0.14) / Math.max(Math.abs(Math.cos(t)), Math.abs(Math.sin(t))), hE + 0.05, 1.15, hE + 0.12, 1.05, 16, 0); }
    // Arkadaki alçak bölüm (haritadaki sınıra kadar)
    kutu(-24.6, -11.95, 11.2, 16, 3.6);
  }
  function medrese() { // haritadaki avlulu plan; yükseklik ve küçük kubbeler yaklaşık
    for (const q of [[-70.3, -25.6, -10.9, -3.2], [-70.3, -25.6, 8, 18.2], [-70.3, -64.9, -3.2, 8], [-31.1, -25.6, -3.2, 8]]) kutu(...q, 4.3); const e = 2.2, KB = []; for (let a = -67.6; a < -26; a += 4.9) KB.push([a, -7], [a, 13]); for (const a of [-67.6, -28.4]) for (const b of [-1.2, 5.6]) KB.push([a, b]); for (const c of KB) kubbe(c, () => e, 4.4, 1.9, 4.6, 1.15, 12, 0);
  }
  function kutu(a0, a1, b0, b1, h) { for (const [p, q] of [[[a0, b0], [a1, b0]], [[a1, b0], [a1, b1]], [[a1, b1], [a0, b1]], [[a0, b1], [a0, b0]]]) { const M = DZ(p, q); ort(M, ks(-0.4, h, 0.42), [-M.l / 2, M.l / 2], [], { ad: "smEski", renk: duvarR(), derz: R.duvarD }); } kutK("smKursun", (a0 + a1) / 2, (b0 + b1) / 2, h, a1 - a0 + 0.3, b1 - b0 + 0.3, 0.12, kar(R.kursun[3], 0.75)); }
  function revak() { // türbe ile dershane arasında üç kemer; fotoğraflarda görünmez
    const a0 = -11.95, a1 = -3.1, b0 = 5.3, b1 = 8.3, h = 3.55, s = (a1 - a0) / 3, F = sivF(1.12, 1.0, 1.95), M = DZ([a0, b0], [a1, b0]), l = (a1 - a0) / 2, X = [-s, 0, s]; ort(M, ks(-0.3, h, 0.33), [-l, l], X.map((x) => ({ u0: x - 1.12, u1: x + 1.12, alt: -0.3, ust: (u) => F(u - x) }))); const Ar = DZ([a1, b0 + 0.45], [a0, b0 + 0.45]); ort(Ar, ks(-0.3, h, 0.4), [-l, l], X.map((x) => ({ u0: x - 1.12, u1: x + 1.12, alt: -0.3, ust: (u) => F(u - x) }))); for (const x of X) yan("smTas", it(M, x, 0), [[-1.12, -0.3], ...sivN(1.12, 1.0, 1.95, 18), [1.12, -0.3]], 0, -0.45, kar(R.tas[1], 0.82));
    for (const [p, q] of [[[a1, b1], [a0, b1]], [[a0, b1], [a1, b1]]]) { const D = DZ(p, q); ort(p[0] > q[0] ? D : it(D, 0, 0.3), ks(-0.3, h, 0.4), [-l, l]); } kutK("smKursun", (a0 + a1) / 2, (b0 + b1) / 2, h, a1 - a0 + 0.2, b1 - b0 + 0.4, 0.12, kar(R.kursun[3], 0.8));
  }
  function doseme() { for (const [a0, a1, b0, b1] of [[-25, 12, -15, -1.9], [0, 12, -1.9, 9]]) ag(Y("smYer"), (i, j) => w(a0 + ((a1 - a0) * i) / 6, b0 + ((b1 - b0) * j) / 4, 0), 6, 4, () => [1, 1, 1], (i, j) => [(a0 + ((a1 - a0) * i) / 6) / 4, (b0 + ((b1 - b0) * j) / 4) / 4]); }
  function hazire() {
    const z = S.h(...K(-8, 2)) - g, L = [[-7.9, -0.2, 1.05, "levha"], [-7.2, 0.7, 0.8, "kavuk"], [-8.8, 1.2, 0.9, "levha"], [-11.4, 0.1, 0.8, "levha"], [-10.9, 1.7, 1.0, "kavuk"], [-7.6, 2.5, 0.8, "silindir"], [-9.4, 3.2, 0.85, "levha"], [-11.2, 3.6, 0.7, "levha"], [-8.3, 4.1, 0.75, "levha"]];
    for (const [a, b, B, tip] of L) dikTas(S, "smEski", K(a, b), g + z, tip === "levha" ? K(0, 1).map((v, i) => v - C[i]) : U, { tip, H: B, w: 0.12, c: sec(R.mezar), r, cep, eg: (r() - 0.5) * 0.14, ey: (r() - 0.5) * 0.1 });
    for (const [a, b, q, h, n] of [[-6.9, 1.6, 0.6, 1.1, 1100], [-11.6, 1.0, 0.45, 1.3, 900], [-12.0, -0.6, 0.6, 1.5, 1300], [-8.4, 2.9, 0.5, 0.7, 700], [-10.2, 4.5, 0.7, 0.9, 900]]) yesil(S, K(a, b), g + z, q, h, n, r); otlar(S, "idYaprak", w, cep ? 160 : 700, (q) => [-11.8 + q() * 5.7, -1.3 + q() * 6.4, z], r, { boy: [0.05, 0.22] });
    palmiye(S, K(-8.5, 2.3), g + z, 4.1, r); palmiye(S, K(-7.0, 3.4), g + z, 3.5, r); // kapının üstüne ve solundaki duvara tutunmuş yeşillik
    for (const [a, b, h, q, H1, n] of [[KD - 0.5, DW + 0.2, 3.3, 0.6, 0.75, 1400], [KD + 0.4, DW + 0.3, 3.35, 0.5, 0.35, 800], [-15.9, DW + 0.4, 3.45, 0.6, 1.5, 2200], [-13.5, DW + 0.2, 2.85, 0.3, 0.3, 300]]) yesil(S, K(a, b), g + h, q, H1, n, r, ["#5f7a3c", "#75893f", "#4a6230"]);
  }
  const mn = S.minare; S.minare = function (c, ...q) { const [a, b] = ab(...c); return a > -70 && a < -20 && b > -14 && b < 28 ? undefined : mn.call(this, c, ...q); }; // medrese genel kalıpta cami sayılıyor; minaresi yok
  o.yap = () => { const ic = (x, y) => icte(...ab(x, y)); aralikAc(S, o, ic); duvarSil(S, ic); for (let i = 0; i < 8; i++) yuz8(i); ust(); doseme(); onYuz(); dershane(); medrese(); revak(); hazire(); };
  return o;
}
