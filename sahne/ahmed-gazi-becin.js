// AHMED GAZİ MEDRESESİ VE TÜRBESİ (Beçin, Milas; 1375-76): Gotik havalı iç içe kemerli taçkapı, dikdörtgen avlu, beşik tonozlu odalar, avluya açılan kubbeli türbe eyvanı.
// Dayanak: Commons'taki otuz dört serbest fotoğraf (Dosseman 2007, Ugurbey09 havadan, 2014 ve onarım sonrası kareler). Avlu ölçüsü 9,10 x 12,50 m Dosseman'ın açıklamasından, dış çizgi haritadaki bina sınırından; yükseklikler fotoğraf oranından.
// K(a, b): a doğu, b kuzey; (0, 0) güney duvarının ortası. h: kapı önünden metre.
import { renk, B } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { yum, cokTorna } from "./bursa-ortak.js";
import { tasDuvar, ag, ot } from "./uc-kumbetler-orgu.js";
import { arac, PI2 } from "./burmali-minare-ortak.js";
import { kar, sivF, sivN, tonoz, kemerTas, egik, kiremit, mahya, ortu } from "./ahmed-gazi-becin-ortak.js";
import { agMalzeme, Z, R } from "./ahmed-gazi-becin-doku.js";

const PI = Math.PI, UX = 0.9927, UY = 0.1211, CX = -39, CY = 3.9;
export function ahmedGaziBecin(S, odak) {
  const kay = S.t?.kay || [-39.1, 0.7], O = [CX - kay[0], CY - kay[1]], K = (a, b) => [O[0] + a * UX - b * UY, O[1] + a * UY + b * UX], ab = (x, y) => { const X = x - O[0], Y0 = y - O[1]; return [X * UX + Y0 * UY, -X * UY + Y0 * UX]; }, U = [UX, UY];
  const g = S.ham(...K(0, 6)) + 0.1, r = rasgele(1375), P = arac(S, { K, U, g, r, n: { tas: "agTas", silme: "agSilme", demir: "agDemir", ahsap: "agAhsap" }, pal: R.yeni, koyu: R.koyu, derz: R.derz, sira: 0.3 }), { cep, Y, sec, w, dk, DZ, kut, kutK, orgu, yan, levha, yuzN, cerc, KV, izgara } = P;
  const SU = [15.2, 25.5, 14.4, 27], icin = (a, b, q, d = 0) => a > q[0] - d && a < q[1] + d && b > q[2] - d && b < q[3] + d;
  const yer = (x, y, h) => { if (Math.abs(x) > 130 || Math.abs(y) > 130) return h; const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, -16 - a, a - 27), Math.max(0, -14 - b, b - 28)), su = icin(a, b, SU, 0.1) ? -1.2 : 0; return d > 30 ? h : g + su - 0.02 + (h - g) * yum(0, 30, d); };
  const CELL = [-11.5, -6.9, 8.25, 10.95]; let kat = g;
  const serbest = (x, y) => {
    const [a, b] = ab(x, y); kat = S.h(x, y); if (icin(a, b, SU, 0.5)) return false; if (Math.abs(a) > 14 || b < -3.2 || b > 26) return;
    if (Math.abs(a) < 0.55 && b > -1.5 && b < 2.2) { kat = g + 0.18; return true; } if (Math.abs(a) < 2.0 && b > -1.5 && b < 0.6) { kat = g + 0.14; return true; } if (Math.abs(a) < 2.1 && b > 2.1 && b < Z.B0 + 0.4) { kat = g + 0.18; return true; }
    if (Math.abs(a) < Z.AV - 0.3 && b > Z.B0 + 0.3 && b < Z.B1 - 1.0) { kat = g + Z.AF; return true; } if (Math.abs(a) < 2.55 && b >= Z.B1 - 1.0 && b < 16) { kat = g + (b < Z.B1 - 0.5 ? 0.38 : Z.F); return true; }
    if (Math.abs(a) < Z.AI - 0.3 && b >= 16 && b < 22.3) { kat = g + Z.F; return !(Math.abs(a) < 1.75 && b > 17.7 && b < 21.0); }
    if (b > 9.3 && b < 9.9 && a > -7.2 && a < -5.9) { kat = g + Z.AF; return true; } if (icin(a, b, CELL, -0.3)) { kat = g + Z.AF; return true; }
    if (icin(a, b, [-Z.A, Z.A, 0, Z.BB], 0.35) || icin(a, b, [-Z.GP, Z.GP, Z.P0, 1], 0.3) || icin(a, b, [Z.BA, Z.KD, 15, Z.N], 0.35) || icin(a, b, [6, Z.A, 15, Z.DB], 0.35)) return false;
  };
  const o = {
    g, K, ab, U, w, r, P, serbest, yer, get icKat() { return kat; }, T: (a, b) => K(a, b), merkez: K(0, 9), yari: 16, on: [UY, -UX], tepe: 12.2, vakit: "ogle", duz: [30, 52], icMerkez: K(0, 19), hedefKay: [0, 0],
    dolu: [dk(-Z.A, Z.A, 0, Z.BB), dk(-Z.GP, Z.GP, Z.P0, 0.5), dk(6, Z.A, 15, Z.DB), dk(Z.BA, Z.KD, 15, Z.N)], engeller: [], sil: (b) => Math.hypot(b.m[0] - K(-1, 11)[0], b.m[1] - K(-1, 11)[1]) < 9,
    alan: [["toprak", dk(-14, 15, -16, -0.2)], ["toprak", dk(Z.A, 14.6, -0.2, 14)]],
    agac: [["cinar", -17.5, 3, 1.05], ["cinar", -19, 10, 1.15], ["cinar", -16.5, 18, 1.1], ["cinar", -13, 27.5, 1.2], ["cinar", -4, 30, 1.1], ["cinar", -23, 16, 1.2], ["cinar", -22, -2, 1.0], ["servi", -15, 33, 1.5], ["cinar", 5, 33, 0.95], ["cinar", 29.5, 20, 0.5], ["cinar", 31, 9, 0.55], ["cinar", 28, 31, 0.5], ["cinar", 24, 3, 0.42], ["cinar", 14, 31, 0.5]].map(([t, a, b, k]) => [t, ...K(a, b), k]),
    yayDar: [-15, 12], bakis: { u: [K(0.62, -0.785)[0] - K(0, 0)[0], K(0.62, -0.785)[1] - K(0, 0)[1]], e: 0.36, d: 37 }, yuru: [...K(3, -13), ...K(0, -1)], icMalzeme: () => agMalzeme(cep)
  };
  o.ziyaret = () => [
    { yol: [w(13, -17, 9), w(4.2, -12.5, 2.2)], bak: w(-0.3, 0, 3.7), ad: "Ahmed Gazi Medresesi", yazi: "Menteşe beyi Ahmed Gazi yaptırdı. Kapıdaki kitabeye göre yapım yılı 777, yani 1375-76'dır. Ahmed Gazi beyliğin merkezini buraya, Beçin'e taşımış ve kasabayı imar etmişti." },
    { yol: [w(1.4, -5.6, 1.75), w(0.7, -4.6, 1.72)], bak: w(0, 1, 3.3), ad: "Taçkapı", yazi: "İç içe iki sivri kemer kademe kademe içeri çekilir. Bu düzen Selçuklu kapılarına benzemez, Batı'daki Gotik üslubu andırır." },
    { yol: [w(0, -1.5, 1.8), w(0, 2.6, 1.8), w(-1.6, 6.3, 1.8)], bak: w(1.2, 14.3, 3.5), ad: "Avlu", yazi: "Girişten dikdörtgen bir avluya çıkılır. Avlunun çevresinde beşik tonozlu on oda bulunur. Önlerinde revak yoktur." },
    { yol: [w(-3.6, 9.4, 1.8), w(-6.5, 9.6, 1.75), w(-7.7, 9.6, 1.75)], bak: w(-11.4, 9.3, 1.75), ad: "Öğrenci odası", yazi: "Odaların üstü taş beşik tonozla örtülüdür. Ortalama bir oda böyle bir kapı ve dar bir pencereyle ışık alırdı. Odanın içini gösteren serbest bir fotoğraf bulamadığımız için burası tarife göre yapıldı." },
    { yol: [w(-6.5, 9.6, 1.75), w(-2, 8.6, 1.85), w(0, 7.0, 1.85)], bak: w(0, 14.3, 3.9), ad: "Türbe eyvanı", yazi: "Medresenin dershanesi olması gereken kubbeli büyük eyvan türbeye çevrilmiştir. Kemerin iki yanındaki mermer levhalarda asıl yapıda sancak tutan iki aslan kabartması vardır. Modelde bu levhalar düz bırakıldı." },
    { yol: [w(0.6, 13.2, 2.1), w(0.9, 15.4, 2.3), w(1.1, 16.3, 2.3)], bak: w(-0.3, 19.6, 1.1), ad: "İki kabir", yazi: "Yazılı baş ve ayak taşlarından biri Ahmed Gazi'nin 1391 yılının Temmuz ayında vefat ettiğini bildirir. Öteki kabrin kime ait olduğu kesin bilinmez. Halk burayı Beçin Dedesi adıyla ziyaret eder." },
    { yol: [w(2.4, 16.4, 2.2)], bak: w(-0.9, 20.2, 8.4), ad: "Kubbe", yazi: "Kare mekândan kubbeye köşelerdeki pandantiflerle geçilir. Kubbenin eteği taş, göbeği tuğla örgüdür." },
    { yol: [w(1.6, 15, 2.3), w(0, 11, 1.9), w(0, 2.6, 1.85), w(0, -3.4, 1.8), w(14.2, -3, 3), w(24, -2.5, 7.5)], bak: w(3.5, 12, 3.6), ad: "Doğu yanı", yazi: "Medresenin doğusunda büyük bir havuz, duvarın ucunda sivri kemerli bir çeşme nişi vardır. Arkada Milas ovası uzanır." }
  ];
  o.insan = () => [[...K(-1.2, 16.9), g + Z.F, K(-0.3, 19.5), "dua", "amca", 1], [...K(3.6, 9.2), g + Z.AF, K(0, 14), "bagli", "genc", 1], [...K(-3.6, -4.6), g, K(0, 0), "bagli", cep ? "genc" : "ceketli"]];

  const IX = { p: [...R.pembe, ...R.yeni.slice(0, 4), ...R.pembe, R.eski[0], R.eski[4]], ton: 0.98 }, ESKI = { p: [...R.eski, ...R.yeni.slice(0, 2)], kaba: 0.012 };
  function slit(M, x, h, e = 0.3, b = 0.78) { yan("agTas", M, [[x - e / 2, h], [x + e / 2, h], [x + e / 2, h + b], [x - e / 2, h + b], [x - e / 2, h]], 0, -0.4, kar(R.yeni[1], 0.65)); levha("agKara", M, x - e / 2, x + e / 2, h, h + b, -0.38); return { u0: x - e / 2, u1: x + e / 2, alt: h, ust: () => h + b }; }
  const oluk = (M, x, h) => { kut("agSilme", M, x, h, 0.3, 0.26, -0.1, 0.42, R.yeni[2]); kut("agKara", M, x, h + 0.09, 0.13, 0.12, 0.3, 0.425); };
  const duvar = (p, q, H, delik = [], op = {}) => { const M = DZ(p, q), l = M.l / 2; orgu(M, [-0.3, 0, H], () => [-l, l], delik.map((f) => (typeof f === "function" ? f(M) : f)), { ...IX, ...op }); return M; };
  const korkuluk = (a0, b0, a1, b1, h = Z.C, e = 0.4, H = Z.W - Z.C) => kutK("agSilme", (a0 + a1) / 2, (b0 + b1) / 2, h, Math.abs(a1 - a0) + e, Math.abs(b1 - b0) + e, H, kar(R.pembe[2], 1.02));
  const moloz = (p, q, h0, H, delik = []) => { const M = DZ(p, q), l = M.l / 2; yuzN("agMoloz", M, [[-l, h0], [l, h0], [l, H], [-l, H]], 0, 0.25, B, delik); return M; };

  o.yap = () => { kanatlar(); tacKapi(); eyvan(); avlu(); oda(); turbe(); turbeIc(); kabirler(); cevre(); };

  function kanatlar() {
    for (const s of [-1, 1]) { const M = s < 0 ? DZ([-Z.A, 0], [-Z.GP, 0]) : DZ([Z.GP, 0], [Z.A, 0]), l = M.l / 2, x = (d) => -s * (l - d); orgu(M, [-0.3, 0, Z.W - 0.12], () => [-l, l], [slit(M, x(1.05), 1.55), slit(M, x(4.85), 1.55)], IX); for (const d of [1.65, 6.4]) oluk(M, x(d), 3.05); }
    const dg = DZ([Z.A, 0], [Z.A, Z.DB]), bt = DZ([-Z.A, Z.BB], [-Z.A, 0]); for (const [M, X] of [[dg, [-6.2, -0.4, 5.6]], [bt, [-4.8, 0.6, 5.2]]]) { const l = M.l / 2; orgu(M, [-0.3, 0, Z.W - 0.12], () => [-l, l], X.map((x) => slit(M, x, 1.7)), IX); for (const x of X) oluk(M, x + 1.8, 3.05); }
    duvar([Z.A, Z.DB], [Z.KD, Z.DB], Z.W - 0.12); duvar([Z.BA, Z.BB], [-Z.A, Z.BB], Z.W - 0.12);
    // kuzeydeki moloz taş odalar
    moloz([Z.KD, Z.DB], [Z.KD, Z.N], -0.5, 4.15); moloz([Z.KD, Z.N], [Z.T, Z.N], -0.5, 4.15); moloz([-Z.T, Z.N], [Z.BA, Z.N], -0.5, 4.15); moloz([Z.BA, Z.N], [Z.BA, Z.BB], -0.5, 4.15);
    // dam: düz döşeme, taş korkuluk
    for (const [a0, a1, b0, b1, h] of [[Z.GP, Z.A, 0, Z.B0, 0], [-Z.A, -Z.GP, 0, Z.B0, 0], [Z.AV, Z.A, Z.B0, Z.DB, 0], [-Z.A, -Z.AV, Z.B0, Z.BB, 0], [Z.T, Z.AV, Z.B1, Z.DB, 0], [-Z.AV, -Z.T, Z.B1, Z.BB, 0], [Z.T, Z.KD, Z.DB, Z.N, 0.5], [Z.BA, -Z.T, Z.BB, Z.N, 0.5]]) { const q = dk(a0, a1, b0, b1); Y("agCati").duz(q, null, g + Z.C + h); }
    const e = 0.2, A = Z.A - e; for (const s of [-1, 1]) { korkuluk(s * (Z.GP + 0.02), e, s * A, e); korkuluk(s * A, e, s * A, (s > 0 ? Z.DB : Z.BB) - e); korkuluk(s * (Z.GP + 0.1), Z.B0 - e, s * (Z.AV + e), Z.B0 - e); korkuluk(s * (Z.AV + e), Z.B0 - e, s * (Z.AV + e), Z.B1 + e); korkuluk(s * (Z.T + 0.2), Z.B1 + e, s * (Z.AV + e), Z.B1 + e); }
    korkuluk(Z.KD + e, Z.DB - e, A, Z.DB - e); korkuluk(-A, Z.BB - e, Z.BA - e, Z.BB - e); for (const [a, b0] of [[Z.KD - e, Z.DB + e], [Z.BA + e, Z.BB + e]]) { korkuluk(a, b0, a, Z.N - e, Z.C + 0.5, 0.4, 0.24); korkuluk(Math.sign(a) * (Z.T + 0.2), Z.N - e, a, Z.N - e, Z.C + 0.5, 0.4, 0.24); korkuluk(Math.sign(a) * (Z.T + 0.2), b0, a, b0, Z.C - 0.05, 0.4, 0.79); }
    // bacalar
    for (const [a, b] of [[9.4, 2.2], [7.6, 6.6], [7.6, 9.8], [7.6, 13.0], [8.0, 16.6], [-10.2, 2.0], [-7.6, 7.2], [-7.6, 11.0], [-7.8, 14.2], [10.9, 9.2]]) { kutK("agSilme", a, b, Z.C - 0.05, 0.52, 0.52, 1.05, R.yeni[(a * 7 + 99) % 6 | 0]); kutK("agKara", a, b, Z.C + 0.86, 0.54, 0.34, 0.1); kutK("agSilme", a, b, Z.C + 1.0, 0.7, 0.7, 0.13, R.pembe[1]); }
    // duvar dibindeki alçak taş sekisi
    for (const [a, b, L, W] of [[-8.3, -0.2, 8.4, 0.4], [8.3, -0.2, 8.4, 0.4], [Z.A + 0.2, 9, 0.4, 18.8], [-Z.A - 0.2, 7.7, 0.4, 16]]) kutK("agSilme", a, b, -0.3, L, W, 0.4, kar(R.yeni[2], 0.97));
  }

  // Kemer kemer içeri çekilen yarım yuvarlak silmeler: yol sol alttan sağ alta, e yolun soluna (dışa)
  const kemerYol = (W, H, y, h0, n = 40) => { const j = Math.max(2, Math.round((y - h0) / 0.32)), L = Array.from({ length: j }, (_, i) => h0 + ((y - h0) * i) / j); return [...L.map((h) => [-W, h]), ...sivN(W, H, y, n), ...L.slice().reverse().map((h) => [W, h])]; };
  const taneli = (p, t = 1) => { const m = new Map(); return (i) => { const k = i >> 1; if (!m.has(k)) m.set(k, kar(sec(p), t * (0.92 + r() * 0.14))); return m.get(k); }; };
  function tacKapi() {
    const M = DZ([-Z.GP, Z.P0], [Z.GP, Z.P0]), W = 2.34, ky = 3.78, kh = 2.72, D = 1.9, mix = { p: [...R.yeni, ...R.eski, ...R.yeni], kaba: 0.012, kirli: 0.05 };
    const ton = (h) => (h > 5.6 + 0.4 * Math.sin(h * 5) ? R.yeni : [...R.eski, ...R.yeni.slice(0, 3)]), Fd = sivF(W, kh, ky);
    for (const [h0, h1] of [[-0.3, 5.7], [5.7, Z.PH]]) orgu(M, [h0, ...(h0 < 0 ? [0, 0.3] : []), h1], () => [-Z.GP, Z.GP], [{ u0: -W, u1: W, alt: -1, ust: Fd }], { ...mix, p: ton(h1) });
    for (const s of [-1, 1]) { const N = s > 0 ? DZ([Z.GP, Z.P0], [Z.GP, Z.P1]) : DZ([-Z.GP, Z.P1], [-Z.GP, Z.P0]); orgu(N, [-0.3, 0, 5.7], () => [-N.l / 2, N.l / 2], [], { ...mix, p: ton(1) }); orgu(N, [5.7, Z.PH], () => [-N.l / 2, N.l / 2], [], { ...mix, p: R.yeni }); }
    duvar([Z.GP, Z.P1], [-Z.GP, Z.P1], Z.PH, [{ u0: -5, u1: 5, alt: -1, ust: () => Z.EH - 0.4 }]); Y("agCati").duz(dk(-Z.GP, Z.GP, Z.P0, Z.P1), null, g + Z.PH - 0.35); for (const [a0, b0, a1, b1] of [[-Z.GP + 0.17, Z.P0 + 0.17, Z.GP - 0.17, Z.P0 + 0.17], [Z.GP - 0.17, Z.P0 + 0.17, Z.GP - 0.17, Z.P1 - 0.17], [Z.GP - 0.17, Z.P1 - 0.17, -Z.GP + 0.17, Z.P1 - 0.17], [-Z.GP + 0.17, Z.P1 - 0.17, -Z.GP + 0.17, Z.P0 + 0.17]]) korkuluk(a0, b0, a1, b1, Z.PH - 0.36, 0.36, 0.42);
    // dış kemer: üç yuvarlak silme, ayaklarda demet sütunlar
    const cR = taneli([...R.yeni, ...R.eski.slice(0, 3)]); for (const [c, q, k] of [[0.1, 0.1, 0.07], [0.33, 0.1, 0.075], [0.56, 0.085, 0.09]]) cerc(M, kemerYol(W + c, kh + c, ky, 0.3), KV(q, k), cR);
    for (const s of [-1, 1]) { for (const [x, q] of [[0.78, 0.07], [0.96, 0.09]]) cerc(M, Array.from({ length: 12 }, (_, i) => [s * (W + x), 0.3 + (i * 3.4) / 11]), KV(q, 0.06), cR); kut("agSilme", M, s * (W + 0.95), 3.66, 1.72, 0.09, 0, 0.13, R.yeni[4]); kut("agSilme", M, s * (W + 0.95), 3.75, 1.78, 0.06, 0, 0.17, R.eski[0]); kut("agMermer", M, s * (W + 0.88), -0.1, 1.8, 0.4, -0.05, 0.13, R.mavi[s > 0 ? 0 : 1]); }
    // dikdörtgen çerçeve silmesi: iki yanda kısa dirsekle içeri kırılır
    for (const [d, z] of [[0, 0.05], [0.17, 0.035]]) { const x = 3.02 - d, y = 7.5 - d; cerc(M, [[-x, 3.85], [-x, 6.55], [-x - 0.09, 6.6], [-x - 0.09, y], [x + 0.09, y], [x + 0.09, 6.6], [x, 6.55], [x, 3.85]], KV(0.05, z), R.yeni[3]); }
    // girinti: yan yüzler, kemer karnı, arka duvar
    const go = { r, derz: R.derzE, renk: (t, z) => kar(sec(ton(Math.abs(t - 0.5) < 0.2 ? 6.4 : 2), z), (0.8 - 0.1 * (1 - Math.abs(t - 0.5) * 2)) * (0.92 + z() * 0.14)) }; tonoz(Y("agTas"), M, [[-W, 0.1], [-W, ky], ...sivN(W, kh, ky, 28), [W, ky], [W, 0.1]].filter((p, i, L) => !i || Math.hypot(p[0] - L[i - 1][0], p[1] - L[i - 1][1]) > 1e-4), 0, -D, go);
    const w0 = 1.86, y0 = 2.78, h0 = 2.2, n = 5, dz = 0.09, dr = 0.195, rk = w0 - n * dr, z1 = -D - n * dz; orgu(M, [0.1, ky + kh], () => [-W, W], [{ u0: -w0, u1: w0, alt: -1, ust: sivF(w0, h0, y0) }], { p: ton(1), d0: -D, ton: 0.86, kirli: 0 });
    const kes = []; for (let k = 0; k < n; k++) { const e = -k * dr, z = -D - k * dz; kes.push([e, z, 0.7], [e - 0.025, z + 0.045, 0.95], [e - 0.075, z + 0.062, 1.08], [e - 0.125, z + 0.045, 1], [e - 0.15, z, 0.72], [e - 0.165, z - 0.03, 0.55], [e - dr, z - dz, 0.62]); } cerc(M, kemerYol(w0, h0, y0, 0.14, 44), kes, taneli([...R.yeni, ...R.eski.slice(0, 4)], 0.97));
    for (const s of [-1, 1]) for (let k = 0; k < n; k++) { const x = s * (w0 - k * dr - 0.09); kut("agSilme", M, x, 2.7, 0.2, 0.1, -D - k * dz - 0.1, -D - k * dz + 0.095, R.yeni[(k * 2) % 6]); kut("agSilme", M, x, 0.12, 0.2, 0.14, -D - k * dz - 0.1, -D - k * dz + 0.08, R.eski[k]); }
    // alınlık, mermer kitabe, mermer söve ve kapı
    const dk2 = 0.7, dh = 2.5, tz = z1 + 0.01; orgu(M, [dh + 0.25, y0 + h0], () => [-rk - 0.02, rk + 0.02], [{ u0: -9, u1: 9, alt: 99, ust: () => 100 }], { p: R.yeni, d0: tz, ton: 0.9 }); levha("agKitabe", M, -0.31, 0.31, y0 + 0.12, y0 + 0.98, tz + 0.03, R.mermer[1]); cerc(M, [[-0.31, y0 + 0.1], [-0.31, y0 + 0.98], [0.31, y0 + 0.98], [0.31, y0 + 0.1], [-0.31, y0 + 0.1]], [[0, tz, 0.7], [0, tz + 0.045, 1], [0.04, tz + 0.045, 1], [0.045, tz, 0.7]], R.mermer[0], "agMermer");
    for (const s of [-1, 1]) { kut("agMermer", M, s * (dk2 + 0.12), 0.12, 0.25, dh - 0.1, z1 - 0.42, z1 + 0.1, R.mermer[s > 0 ? 0 : 2]); kut("agMermer", M, s * (dk2 + 0.03), 0.12, 0.05, dh - 0.1, z1 + 0.05, z1 + 0.13, R.mermer[0]); } kut("agMermer", M, 0, dh, 2 * dk2 + 0.5, 0.26, z1 - 0.42, z1 + 0.11, R.mermer[0]); kut("agMermer", M, 0, dh + 0.24, 2 * dk2 + 0.62, 0.09, z1 - 0.1, z1 + 0.17, R.mermer[2]); kut("agMermer", M, 0, 0, 2 * dk2 + 0.5, 0.18, z1 - 0.45, z1 + 0.2, R.mavi[2]);
    // içeri açılmış iki ahşap kanat
    for (const s of [-1, 1]) { const b = Z.P0 - z1 + 0.42, N = s > 0 ? DZ([dk2 - 0.02, b + 0.7], [dk2 - 0.02, b]) : DZ([-dk2 + 0.02, b], [-dk2 + 0.02, b + 0.7]); kut("agAhsap", N, 0, 0.2, 0.7, dh - 0.22, -0.035, 0.035, R.ahsap); for (const h of [0.45, 1.3, 2.15]) kut("agDemir", N, 0, h, 0.66, 0.05, 0.03, 0.045, R.demir); S.torna("agDemir", N.at(s * 0.2, 0.05), [[0.03, g + 1.18], [0.05, g + 1.21], [0.03, g + 1.24]], 10, R.demir); }
    // girintinin iki yanında küçük nişler
    for (const s of [-1, 1]) { const N = s > 0 ? DZ([W, Z.P0 + 1.15], [W, Z.P0 + 0.45]) : DZ([-W, Z.P0 + 0.45], [-W, Z.P0 + 1.15]), L = sivN(0.24, 0.34, 1.7, 14); yuzN("agKara", N, [[-0.24, 0.62], ...L, [0.24, 0.62]], 0.006, 1); yuzN("agTas", N, [[-0.2, 0.66], ...sivN(0.2, 0.28, 1.68, 14), [0.2, 0.66]], 0.009, 0.25, kar(R.eski[3], 0.62)); cerc(N, [[-0.24, 0.6], ...L, [0.24, 0.6]], [[0, 0, 0.7], [0, 0.025, 1], [0.06, 0.025, 1], [0.07, 0, 0.7]], R.yeni[1]); }
    // kapı önü sekisi ve ziyaret levhası
    kutK("agZemin", 0, -2.05, -0.3, 9.4, 2.1, 0.42); kutK("agZemin", 0, Z.P0 + 1.0, -0.2, 2 * W, 2.0, 0.34); { const N = DZ([4.7, -2.6], [5.8, -2.6]); for (const x of [-0.42, 0.42]) kut("agDemir", N, x, -0.2, 0.05, 2.0, -0.03, 0.03, R.demir); kut("agDemir", N, 0, 0.8, 1.02, 0.98, -0.03, 0.01, R.demir); levha("agLevha", N, -0.48, 0.48, 0.84, 1.74, 0.014); }
  }

  function eyvan() {
    const W = 2.45, ky = 2.7, kh = 2.6, b0 = 1.95, N = DZ([Z.GP, Z.B0], [-Z.GP, Z.B0]), F = sivF(W, kh, ky), pal = [...R.eski, ...R.yeni];
    orgu(N, [-0.2, Z.AF, Z.EH - 0.1], () => [-Z.GP, Z.GP], [{ u0: -W, u1: W, alt: -1, ust: F }], { p: pal, kaba: 0.01 }); kemerTas(Y("agTas"), N, W, kh, ky, 0.36, 0, 21, () => kar(sec(R.yeni), 0.94 + r() * 0.1)); for (const s of [-1, 1]) kut("agMermer", N, s * (W + 0.18), ky - 0.16, 0.5, 0.17, -0.3, 0.07, R.mavi[2]);
    tonoz(Y("agTas"), N, [[-W, Z.AF], [-W, ky - 0.01], ...sivN(W, kh, ky, 24), [W, ky - 0.01], [W, Z.AF]], 0, -(Z.B0 - b0), { r, derz: R.derzE, renk: (t, z) => kar(sec(pal, z), (0.74 - 0.12 * (1 - Math.abs(t - 0.5) * 2)) * (0.9 + z() * 0.16)) });
    orgu(N, [Z.AF, ky + kh], () => [-W, W], [{ u0: -0.78, u1: 0.78, alt: -1, ust: (x) => 2.55 + 0.12 * (1 - (x / 0.78) ** 2) }], { p: pal, d0: -(Z.B0 - b0), ton: 0.72 }); kutK("agZemin", 0, (b0 + Z.B0) / 2, -0.2, 2 * W, Z.B0 - b0 + 0.7, 0.38); kutK("agMermer", 0, Z.B0 + 0.36, -0.2, 2 * W + 0.3, 0.3, 0.37, R.mavi[2]);
    for (const s of [-1, 1]) { const M = s > 0 ? DZ([Z.GP, Z.P1], [Z.GP, Z.B0]) : DZ([-Z.GP, Z.B0], [-Z.GP, Z.P1]); orgu(M, [Z.W - 0.5, Z.EH - 0.1], () => [-M.l / 2, M.l / 2], [], IX); oluk(M, 0.2, 5.0); korkuluk(s * (Z.GP - 0.2), Z.P1 + 0.1, s * (Z.GP - 0.2), Z.B0 - 0.2, Z.EH - 0.35, 0.4, 0.36); } korkuluk(-Z.GP + 0.2, Z.B0 - 0.2, Z.GP - 0.2, Z.B0 - 0.2, Z.EH - 0.35, 0.4, 0.36); Y("agCati").duz(dk(-Z.GP, Z.GP, Z.P1, Z.B0), null, g + Z.EH - 0.3);
  }

  const bas = (x, w, h, k = 0.1) => ({ u0: x - w / 2, u1: x + w / 2, alt: -1, ust: (u) => h + k * (1 - ((u - x) / (w / 2)) ** 2) });
  function kapiCiz(M, x, w, h, k = 0.1, der = 0.42) { const L = [[x - w / 2, Z.AF], [x - w / 2, h], [x - w / 4, h + k * 0.75], [x, h + k], [x + w / 4, h + k * 0.75], [x + w / 2, h], [x + w / 2, Z.AF]]; yan("agTas", M, L, 0, -der, (i) => kar(R.eski[i % 7], 0.75)); yuzN("agAhsap", M, L, -der + 0.04, 0.5, R.ahsap); for (const y of [0.5, 1.25]) kut("agDemir", M, x, y, w - 0.06, 0.05, -der + 0.04, -der + 0.055, R.demir); }
  function avlu() {
    const H = Z.W - 0.12, pal = { p: [...R.eski, ...R.pembe, ...R.yeni], kaba: 0.012, kirli: 0.2 }, dY = [-2.9, 0.15, 3.0];
    const E = DZ([Z.AV, Z.B1], [Z.AV, Z.B0]), Bt = DZ([-Z.AV, Z.B0], [-Z.AV, Z.B1]); for (const M of [E, Bt]) { const l = M.l / 2; orgu(M, [-0.2, Z.AF, H], () => [-l, l], dY.map((x) => bas(M === Bt && x === 0.15 ? 9.6 - (Z.B0 + Z.B1) / 2 : x, 0.86, 1.86)), pal); for (const x of dY) if (M !== Bt || x !== 0.15) kapiCiz(M, x, 0.86, 1.86); }
    // giriş cephesinin iç yüzü: dama çıkan merdiven nişi ve birer oda kapısı
    for (const s of [-1, 1]) { const M = s > 0 ? DZ([Z.AV, Z.B0], [Z.GP, Z.B0]) : DZ([-Z.GP, Z.B0], [-Z.AV, Z.B0]), l = M.l / 2, x = -s * 0.36, W = 0.52, F = sivF(W, 0.7, 2.45, x); orgu(M, [-0.2, Z.AF, H], () => [-l, l], [{ u0: x - W, u1: x + W, alt: -1, ust: F }], pal); const L = [[x - W, Z.AF], ...sivN(W, 0.7, 2.45, 16, x), [x + W, Z.AF]]; yan("agTas", M, L, 0, -1.5, (i) => kar(R.eski[i % 7], 0.72)); yuzN("agTas", M, L, -1.5, 0.25, kar(R.eski[3], 0.5)); for (let i = 0; i < 7; i++) kut("agSilme", M, x, 0, 2 * W, Z.AF + 0.24 * (i + 1), -1.5, -0.05 - i * 0.2, kar(R.mavi[i % 3], 0.9)); kemerTas(Y("agTas"), M, W, 0.7, 2.45, 0.2, 0, 9, () => kar(sec(R.yeni), 0.9 + r() * 0.12), { x }); }
    // türbenin iki yanındaki mermer söveli, demir parmaklıklı kapılar
    for (const s of [-1, 1]) { const M = s > 0 ? DZ([Z.T, Z.B1], [Z.AV, Z.B1]) : DZ([-Z.AV, Z.B1], [-Z.T, Z.B1]), l = M.l / 2, W = 0.44, F = sivF(W, 0.5, 1.65), L = [[-W, Z.AF], ...sivN(W, 0.5, 1.65, 14), [W, Z.AF]]; orgu(M, [-0.2, Z.AF, H], () => [-l, l], [{ u0: -W, u1: W, alt: -1, ust: F }], pal); yan("agTas", M, L, 0, -0.6, kar(R.eski[1], 0.7)); yuzN("agKara", M, L, -0.58, 1); izgara(M, 0, Z.AF, 2 * W, 1.9, -0.18, { ara: 0.13, q: 0.012, ust: F }); cerc(M, [[-W, Z.AF], ...sivN(W, 0.5, 1.65, 14), [W, Z.AF]], [[0, 0, 0.7], [0, 0.03, 1], [0.13, 0.03, 1], [0.15, 0, 0.7]], R.mermer[1], "agMermer"); cerc(M, [[-0.6, Z.AF], [-0.6, 2.42], [0.6, 2.42], [0.6, Z.AF]], KV(0.045, 0.03), R.yeni[2]); }
    // döşeme: aralarında ot biten taş plakalar
    { const n = 4, m = 3; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a0 = -Z.AV + (i * 2 * Z.AV) / n, a1 = a0 + (2 * Z.AV) / n, b0 = Z.B0 + ((Z.B1 - Z.B0) * j) / m, b1 = b0 + (Z.B1 - Z.B0) / m; Y("agZemin").dort(w(a0, b0, Z.AF), w(a1, b0, Z.AF), w(a1, b1, Z.AF), w(a0, b1, Z.AF), [a0 / 4, b0 / 4, a1 / 4, b0 / 4, a1 / 4, b1 / 4, a0 / 4, b1 / 4]); } }
    const OT = ["#7d9440", "#92a852", "#667f33"].map(renk); for (let i = 0; i < (cep ? 50 : 170); i++) { const s = r() < 0.5 ? -1 : 1, a = s * (Z.AV - 0.1 - r() ** 3 * 2.5), b = Z.B0 + 0.4 + r() * 8.3; if (Math.abs(b - 9.6) < 0.6) continue; ot(Y("agBitki"), w(a, b, Z.AF), 0.05 + r() * 0.09, r, OT, 3); }
    // duvar dibinde mermer parçalar ve taş tekne
    for (const [a, b, L, W2, h, t] of [[-5.6, 7.6, 0.5, 0.35, 0.4, 0], [-5.75, 11.2, 0.3, 0.62, 0.45, 1], [5.7, 8.1, 0.34, 0.7, 0.5, 0], [5.75, 11.0, 0.4, 0.4, 0.7, 2]]) kutK("agMermer", a, b, Z.AF - 0.02, L, W2, h, R.mavi[t]); S.torna("agMermer", K(-5.6, 6.5), [[0.2, g + Z.AF], [0.32, g + 0.35], [0.36, g + 0.6], [0.29, g + 0.6], [0.24, g + 0.42], [0.01, g + 0.4]], 20, R.mavi[2]);
  }

  // Gezilen oda: beşik tonoz, dar pencere
  function oda() {
    const [a0, a1, b0, b1] = CELL, W = (b1 - b0) / 2, bm = (b0 + b1) / 2, l = a1 - a0, pal = [...R.eski, ...R.pembe], N = DZ([a0, b0], [a0, b1]) /* arka duvar odaya bakar */, D2 = DZ([-Z.AV, Z.B0], [-Z.AV, Z.B1]), x9 = 9.6 - (Z.B0 + Z.B1) / 2;
    yan("agTas", D2, [[x9 - 0.43, Z.AF], [x9 - 0.43, 1.86], [x9, 1.96], [x9 + 0.43, 1.86], [x9 + 0.43, Z.AF]], 0, -0.7, kar(R.eski[2], 0.8)); const T = DZ([a1, b1], [a1, b0]);
    tonoz(Y("agTas"), T, [[-W, Z.AF], [-W, 1.6], ...sivN(W, 1.45, 1.61, 18), [W, 1.6], [W, Z.AF]], 0, l, { r, derz: R.derzE, renk: (t, z) => kar(sec(pal, z), 0.62 * (0.88 + z() * 0.2)) });
    const F = sivF(W, 1.45, 1.6), uc = (Q, delik, c) => orgu(Q, [Z.AF, 3.05], (h) => { let e = W; if (h > 1.6) { e = 0; while (e < W && F(e) > h - 0.34) e += 0.02; } return [-Math.max(0.02, e), Math.max(0.02, e)]; }, delik, { p: pal, ton: c, kirli: 0.1 }); uc(N, [{ u0: -0.15, u1: 0.15, alt: 1.5, ust: () => 2.2 }], 0.7); uc(T, [bas(0, 0.86, 1.86)], 0.55); levha("agBoya", N, -0.16, 0.16, 1.49, 2.21, -0.3, renk("#dfe6ea")); yan("agTas", N, [[-0.15, 1.5], [0.15, 1.5], [0.15, 2.2], [-0.15, 2.2], [-0.15, 1.5]], 0, -0.3, R.eski[2]);
    Y("agZemin").dort(w(a0, b0, Z.AF + 0.01), w(-Z.AV, b0, Z.AF + 0.01), w(-Z.AV, b1, Z.AF + 0.01), w(a0, b1, Z.AF + 0.01), [a0 / 4, b0 / 4, -1.56, b0 / 4, -1.56, b1 / 4, a0 / 4, b1 / 4], [0.7, 0.68, 0.64]); { kutK("agSilme", a0 + 0.35, bm, Z.AF, 0.7, 2 * W - 0.1, 0.4, kar(R.eski[0], 0.75)); }
  }

  function turbe() {
    const M = DZ([-Z.T, Z.B1], [Z.T, Z.B1]), W = 2.86, ky = 2.95, kh = 3.5, F = sivF(W, kh, ky), pal = [...R.eski, ...R.pembe, ...R.yeni];
    orgu(M, [-0.2, Z.AF, 7.35], () => [-Z.T, Z.T], [{ u0: -W, u1: W, alt: -1, ust: F }], { p: pal, kaba: 0.014, kirli: 0.1 }); orgu(M, [7.35, Z.TH - 0.05], () => [-Z.T, Z.T], [], { p: R.yeni });
    // kemer: dışta kalın kaval, arada diş dizili kuşak, içte ince silme
    const t = taneli(pal, 0.98); cerc(M, sivN(W, kh, ky, 48), [[0, -0.02, 0.7], [0.0, 0.03, 0.95], [0.05, 0.06, 1.05], [0.1, 0.03, 0.8], [0.13, 0.012, 0.6], [0.3, 0.012, 0.95], [0.32, 0.05, 0.9], [0.38, 0.085, 1.08], [0.45, 0.07, 1], [0.48, 0.02, 0.55], [0.52, 0.1, 0.85], [0.6, 0.17, 1.05], [0.7, 0.15, 0.95], [0.74, 0, 0.55]], t);
    { const L = sivN(W + 0.215, kh + 0.215, ky, 120); for (let i = 3; i < 118; i += 1) { const a = L[i], b = L[i + 1], c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...d) * 0.36, e = [d[0] / Math.hypot(...d), d[1] / Math.hypot(...d)], n = [-e[1], e[0]], f = (u, v, z) => M(c[0] + e[0] * u + n[0] * v, c[1] + e[1] * u + n[1] * v, z), q = 0.05, T = f(0, 0, 0.06), co = R.yeni[i % 6]; const p = [f(-l, 0, 0.012), f(0, -q, 0.012), f(l, 0, 0.012), f(0, q, 0.012)]; for (let k = 0; k < 4; k++) Y("agSilme").dort(p[k], p[(k + 1) % 4], T, T, [0, 0, 0.05, 0, 0.02, 0.05, 0.02, 0.05], co); } }
    // ayaklar: mavi-gri mermer, silmeli başlık; dış kavalın dibinde konsol
    for (const s of [-1, 1]) { const x = s * (W + 0.36); kut("agMermer", M, x, -0.1, 0.76, ky - 0.18, -0.9, 0.06, R.mavi[s > 0 ? 0 : 2]); kut("agMermer", M, x, ky - 0.3, 0.84, 0.1, -0.95, 0.1, R.mavi[1]); kut("agMermer", M, x, ky - 0.2, 0.94, 0.1, -1.0, 0.16, R.mavi[2]); kut("agMermer", M, x, ky - 0.1, 1.04, 0.11, -1.02, 0.2, R.mavi[0]); kut("agSilme", M, s * (W + 0.62), ky + 0.0, 0.2, 0.3, 0, 0.2, R.yeni[1]); }
    // çerçeve: iki yanda ince düşey silmeler, üstte üç sıra kalın yatay silme
    for (const d of [0, 0.15, 0.3]) for (const s of [-1, 1]) cerc(M, Array.from({ length: 16 }, (_, i) => [s * (4.12 - d), Z.AF + 0.1 + (i * (7.55 - d - Z.AF)) / 15]), KV(0.05, 0.045), taneli(pal)); for (const [y, q, z] of [[7.14, 0.06, 0.06], [7.32, 0.06, 0.07], [7.52, 0.07, 0.08], [7.68, 0.045, 0.05]]) cerc(M, Array.from({ length: 27 }, (_, i) => [-4.12 + (i * 8.24) / 26, y]), KV(q, z), taneli(R.pembe, 0.95));
    // Asıl yapıda aslan kabartmalı iki mermer levha: hayvan figürü çizilmedi, çerçeveli düz taş bırakıldı
    for (const s of [-1, 1]) { const x = s * 2.92, y0 = 5.75, y1 = 6.85, e = 0.29; levha("agMermer", M, x - e, x + e, y0, y1, 0.02, R.mermer[1]); cerc(M, [[x - e, y0], [x - e, y1], [x + e, y1], [x + e, y0], [x - e, y0]], [[-0.06, 0.02, 0.75], [-0.055, 0.045, 1], [0, 0.045, 1], [0.005, 0, 0.6]], R.mermer[0], "agMermer"); }
    // yan ve arka yüzler
    const yn = { p: [...R.gri, ...R.yeni.slice(0, 2)], en: cep ? [0.4, 0.8] : [0.28, 0.6], kaba: 0.016 }; orgu(DZ([Z.T, Z.B1], [Z.T, Z.N]), [Z.C, Z.TH - 0.05], () => [-4.75, 4.75], [], yn); orgu(DZ([-Z.T, Z.N], [-Z.T, Z.B1]), [Z.C, Z.TH - 0.05], () => [-4.75, 4.75], [], yn); { const N = DZ([Z.T, Z.N], [-Z.T, Z.N]); orgu(N, [-0.4, Z.TH - 0.05], () => [-Z.T, Z.T], [{ u0: -0.45, u1: 0.45, alt: Z.F, ust: () => 2.55 }], yn); kut("agAhsap", N, 0, Z.F, 0.9, 1.93, -0.32, -0.26, R.ahsap); kut("agSilme", N, 0, 2.55, 1.3, 0.24, -0.3, 0.02, R.gri[2]); kut("agSilme", N, 0, -0.3, 1.5, 0.75, 0, 0.6, R.gri[0]); }
    // kiremit saçak, sekizgen kasnak, kiremit örtü
    const kr = (z) => kar(sec(R.kiremit, z), 0.86 + z() * 0.28), y0 = g + Z.TH, bC = (Z.B1 + Z.N) / 2, c = K(0, bC), E = 5.02, IN = 3.5, rs = 0.62, kn = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; for (const q of [-1, 1]) { kutK("agSilme", 0, bC + q * 4.23, Z.TH - 0.06, 9.78, 1.26, 0.07, R.yeni[2]); kutK("agSilme", q * 4.26, bC, Z.TH - 0.06, 1.26, 7.2, 0.07, R.yeni[2]); }
    kn.forEach((p, i) => { const q = kn[(i + 1) % 4], M2 = egik([...K(p[0] * E, bC + p[1] * E), y0 + 0.03], [...K(q[0] * E, bC + q[1] * E), y0 + 0.03], [...K(((p[0] + q[0]) / 2) * IN, bC + ((p[1] + q[1]) / 2) * IN), y0 + rs]); kiremit(Y("agKiremit"), M2, M2.L, (h) => E - (E - IN) * Math.max(0, h / M2.L), r, kr, { k: cep ? 4 : 6 }); mahya(S, "agKiremit", [...K(p[0] * E, bC + p[1] * E), y0 + 0.08], [...K(p[0] * IN, bC + p[1] * IN), y0 + rs + 0.03], r, kr); });
    const q8 = (i, a) => { const t = PI / 8 + (i * PI) / 4; return [(a / Math.cos(PI / 8)) * Math.cos(t), bC + (a / Math.cos(PI / 8)) * Math.sin(t)]; }, AK = 3.68, h1 = 10.12, AE = 3.98; for (let i = 0; i < 8; i++) { const N = DZ(q8(i, AK), q8(i + 1, AK)); orgu(N, [Z.TH + 0.2, h1], () => [-N.l / 2, N.l / 2], i % 2 ? [{ u0: -0.12, u1: 0.12, alt: 9.45, ust: () => 9.75 }] : [], { p: [...R.yeni, ...R.pembe], kirli: 0 }); if (i % 2) levha("agKara", N, -0.13, 0.13, 9.44, 9.76, -0.1); const a = q8(i, AE), b = q8(i + 1, AE), M2 = egik([...K(...a), g + h1 + 0.02], [...K(...b), g + h1 + 0.02], [...c, g + h1 + 1.62]); kiremit(Y("agKiremit"), M2, M2.L - 0.12, (h) => (M2.l / 2) * (1 - Math.max(0, h) / M2.L), r, kr, { k: cep ? 4 : 6 }); mahya(S, "agKiremit", [...K(...a), g + h1 + 0.07], [...c, g + h1 + 1.66], r, kr); }
    cokTorna(S, "agSilme", c, [[(AK) / Math.cos(PI / 8), g + h1 - 0.1], [(AE - 0.05) / Math.cos(PI / 8), g + h1], [AK - 0.05, g + h1 + 0.01]], 8, Math.atan2(UY, UX) + PI / 8, R.yeni[1]); S.torna("agMermer", c, [[0.26, g + 11.68], [0.2, g + 11.82], [0.09, g + 11.9], [0.15, g + 12.0], [0.08, g + 12.12], [0.01, g + 12.3]], 14, R.mermer[1]);
  }

  /* ---------- Türbenin içi: kare mekân, pandantif, taş etekli tuğla göbekli kubbe ---------- */
  function turbeIc() {
    const A = Z.AI, bC = 19.15, hs = Z.HS, pal = [...R.yeni, ...R.eski, ...R.pembe], C = K(0, bC), kos = [[-A, -A], [A, -A], [A, A], [-A, A]], W = 2.86, FO = sivF(W, 3.5, 2.95), to = (h) => 0.8 - 0.012 * h, dz0 = R.derzE;
    kos.forEach((p, i) => { const q = kos[(i + 1) % 4], M = DZ([q[0], bC + q[1]], [p[0], bC + p[1]]), gn = i === 0, kz = i === 2, H = P.sirala([Z.F, hs, hs + A * 0.985]), yar = (h) => (h < hs ? A : Math.sqrt(Math.max(0.01, A * A - (h - hs) ** 2)));
      const dl = gn ? [{ u0: -W, u1: W, alt: -1, ust: FO }] : kz ? [{ u0: -0.45, u1: 0.45, alt: 0, ust: (x) => 2.5 + 0.08 * (1 - (x / 0.45) ** 2) }] : [{ u0: -0.3, u1: 0.3, alt: 1.3, ust: () => 2.12 }];
      tasDuvar(Y("agTas"), M, H, (h) => [-yar(h), yar(h)], { r, en: cep ? [0.6, 1.1] : [0.4, 0.85], g: 0.0035, dd: 0.01, delik: dl, derz: dz0, renk: (j, z, u, h) => kar(sec(h > 2.2 && h < 6 && z() < 0.7 ? R.yeni : pal, z), to(h) * (0.9 + z() * 0.16)) });
      if (!gn) cerc(M, [[-A + 0.12, Z.F + 0.05], [-A + 0.12, hs], ...sivN(A - 0.12, A - 0.1, hs, 36).slice(1, -1), [A - 0.12, hs], [A - 0.12, Z.F + 0.05]], KV(0.09, 0.07), taneli(R.yeni, 0.82));
      if (kz) { const L = [[-0.45, Z.F], [-0.45, 2.5], [0, 2.58], [0.45, 2.5], [0.45, Z.F]]; yan("agTas", M, L, 0, -0.3, kar(R.yeni[1], 0.6)); yuzN("agAhsap", M, L, -0.28, 0.5, renk("#7d3422")); for (const h of [0.95, 2.15]) kut("agAhsap", M, 0, h, 0.82, 0.1, -0.28, -0.24, renk("#5f2415")); { const p = M(-0.36, 1.02, -0.25), e = M(0.36, 2.16, -0.25); cubuk(S, "agAhsap", p, e, 0.035, renk("#5f2415"), 5); } }
      else if (!gn) { yan("agTas", M, [[-0.3, 1.3], [0.3, 1.3], [0.3, 2.12], [-0.3, 2.12], [-0.3, 1.3]], 0, -0.4, kar(R.eski[0], 0.6)); levha("agTas", M, -0.3, 0.3, 1.3, 2.12, -0.4, kar(R.eski[1], 0.45)); kut("agMermer", M, 0, 2.12, 0.8, 0.12, -0.3, 0.02, R.mermer[1]); } });
    // ön kemerin kalınlığı
    tonoz(Y("agTas"), DZ([-Z.T, Z.B1], [Z.T, Z.B1]), sivN(W, 3.5, 2.95, 32), 0, -(bC - A - Z.B1), { r, derz: R.derz, renk: (t, z) => kar(sec(R.mavi, z), 0.98 + z() * 0.14), en: [0.5, 1.2] }); for (const s of [-1, 1]) { const N = s > 0 ? DZ([W, bC - A], [W, Z.B1]) : DZ([-W, Z.B1], [-W, bC - A]); orgu(N, [Z.F, 2.95], () => [-N.l / 2, N.l / 2], [], { p: R.mavi, ton: 0.95 }); }
    // pandantifler: tek küre yüzeyi
    for (let k = 0; k < 4; k++) { const M = (u, h, d = 0) => { const e = Math.min(A, h - hs), q = Math.sqrt(2 * A * A - e * e) + d, t = PI / 4 + (k * PI) / 2 - u / A; return [...K(q * Math.cos(t), bC + q * Math.sin(t)), g + h]; }, y = (h) => { const e = Math.max(0.001, Math.min(A, h - hs)), q = Math.sqrt(2 * A * A - e * e); return A * Math.max(0.002, PI / 4 - Math.acos(Math.min(1, A / q))); }; tasDuvar(Y("agTas"), M, P.sirala([hs + 0.03, hs + A], 0.27), (h) => [-y(h), y(h)], { r, en: [0.35, 0.7], g: 0.004, dd: 0.01, derz: dz0, renk: (j, z) => kar(sec(pal, z), 0.72 + z() * 0.14) }); }
    // bilezik ve kubbe
    const hk = hs + A, HK = 3.25, ic2 = (P2, c) => S.torna("agSilme", C, P2.map(([a, h]) => [a, g + h]), 56, c); ic2([[A, hk - 0.1], [A - 0.1, hk - 0.05], [A - 0.12, hk + 0.03], [A - 0.03, hk + 0.08], [A, hk + 0.09]], kar(R.yeni[2], 0.8));
    const on = (t) => [A * Math.cos(t), hk + 0.05 + HK * Math.sin(t)], tg = 0.88, NT = 11, dom = (t0, t1, n, f) => { const [q0, h0] = on(t0), [q1, h1] = on(t1), kd = r(), bs = 0.006; for (let i = 0; i < n; i++) { const a = ((i + kd) / n) * PI2, b = ((i + 1 + kd) / n) * PI2, e = bs / q0, u = r(), v = r(), p = (t, q, h) => [C[0] + q * Math.cos(t), C[1] + q * Math.sin(t), g + h], c = f(), m = (h1 - h0) * 0.03; Y(t0 < tg ? "agTas" : "agTugla").dort(p(b - e, q0, h0 + m), p(a + e, q0, h0 + m), p(a + e, q1, h1 - m), p(b - e, q1, h1 - m), [u, v, u + 0.1, v, u + 0.1, v + 0.07, u, v + 0.07], c); } }; for (let j = 0; j < NT; j++) dom((tg * j) / NT, (tg * (j + 1)) / NT, Math.round((cep ? 34 : 52) * Math.cos((tg * j) / NT)), () => kar(sec(pal), (0.55 + 0.02 * j) * (0.88 + r() * 0.2))); const NB = cep ? 16 : 30, t1 = PI / 2 - 0.045; for (let j = 0; j < NB; j++) { const a = tg + ((t1 - tg) * j) / NB; dom(a, tg + ((t1 - tg) * (j + 1)) / NB, Math.max(6, Math.round((2 * PI * A * Math.cos(a)) / (cep ? 0.36 : 0.24))), () => kar(sec(R.tugla), 0.72 + r() * 0.34)); }
    { const k = []; for (let i = 0; i <= 24; i++) { const [q, h] = on((i / 24) * (PI / 2)); k.push([Math.max(0.01, q + 0.02), g + h + 0.03]); } S.torna("agSilme", C, k, 40, kar(R.derz, 0.5)); S.torna("agMermer", C, [[0.19, g + hk + HK + 0.0], [0.17, g + hk + HK - 0.02], [0.01, g + hk + HK - 0.02]], 16, R.mermer[1]); }
    for (let i = 0; i < 4; i++) { const t = (i * PI) / 2 + PI / 2, q = A - 0.06; const d = [Math.cos(t), Math.sin(t)], p = K(q * d[0], bC + q * d[1]), m = K(q * d[0] - d[1], bC + q * d[1] + d[0]); S.kutu("agKara", p, [m[0] - p[0], m[1] - p[1]], g + hk + 0.32, 0.28, 0.16, 0.3); }
    // döşeme ve ön basamak
    Y("agZemin").dort(w(-A, Z.B1, Z.F), w(A, Z.B1, Z.F), w(A, bC + A, Z.F), w(-A, bC + A, Z.F), [-A / 4, 3.6, A / 4, 3.6, A / 4, 5.7, -A / 4, 5.7]); kutK("agMermer", 0, Z.B1 - 0.2, -0.1, 2 * W + 1.3, 0.5, Z.F + 0.1, R.mavi[2]); for (const [a, L] of [[-1.7, 1.6], [0.1, 1.8], [1.9, 1.6]]) kutK("agMermer", a, Z.B1 - 0.62, -0.1, L, 0.4, 0.48, R.mavi[(L * 10) % 3 | 0]);
  }

  function kabirler() {
    const c1 = renk("#a8232c"), ye = renk("#17683f"), mv = renk("#4a63a8"), F = Z.F; kutK("agMermer", 0, 19.35, F, 3.35, 3.05, 0.22, kar(R.mermer[1], 0.96)); kutK("agMermer", 0, 19.35, F + 0.2, 3.45, 3.15, 0.05, R.mermer[0]);
    for (const [b, f, uc] of [[18.55, (u) => (u < 0.09 || u > 0.9 ? ye : c1), 0], [20.15, (u) => (u < 0.14 ? c1 : u < 0.34 ? mv : u > 0.93 ? mv : ye), 1]]) {
      kutK("agMermer", 0, b, F + 0.24, 2.25, 0.82, 0.3, R.mermer[2]); ortu(Y("agKumas"), ag, (x, z) => K(x, b + z), 2.3, 0.98, 0.42, g + F + 0.28, f, { n: cep ? 18 : 34, m: cep ? 10 : 18 });
      for (const s of [-1, 1]) { const x = s * 1.36, H = s < 0 ? 1.42 : 1.28; kutK("agMermer", x, b, F + 0.2, 0.13, 0.36, H, R.mermer[1]); S.torna("agMermer", K(x, b), [[0.17, g + F + H + 0.18], [0.15, g + F + H + 0.3], [0.07, g + F + H + 0.42], [0.01, g + F + H + 0.46]], 12, R.mermer[0]); const cl = uc ? renk("#2f9c9c") : s < 0 ? renk("#9fae5a") : renk("#c8b9b4"); S.torna("agKumas", K(x, b), [[0.2, g + F + H - 0.12], [0.235, g + F + H], [0.21, g + F + H + 0.1], [0.24, g + F + H + 0.2], [0.17, g + F + H + 0.33], [0.05, g + F + H + 0.43]], 14, cl); for (const h of [-0.02, 0.14]) S.torna("agKumas", K(x, b), [[0.235, g + F + H + h], [0.255, g + F + H + h + 0.03], [0.235, g + F + H + h + 0.06]], 14, uc ? renk("#8e2434") : kar(cl, 0.72)); }
    }
  }

  function cevre() {
    // kapının önündeki ve doğu yanındaki çakıllı düzlük; kenarı düz çizgi olmasın diye dalgalı
    for (const [a0, a1, b0, b1, n, m] of [[-13.5, 17, -12.5, 0.05, 30, 12], [Z.A - 0.05, 16.2, 0, 15, 4, 14]]) ag(Y("agToprak"), (i, j) => { const u = i / n, v = j / m, q = 0.9 * Math.sin(i * 1.9 + j) + 0.7 * Math.sin(j * 2.3 + i * 0.6), a = a0 + (a1 - a0) * u + (n > 9 ? (i === 0 ? q - Math.cos(v * 3) : i === n ? q : 0) : i === n ? q * 0.5 : 0), b = b0 + (b1 - b0) * v + (j === 0 && n > 9 ? q : 0), p = K(a, b); return [...p, S.h(...p) + 0.035]; }, n, m, () => [0.95, 0.93, 0.9], (i, j) => [(a0 + ((a1 - a0) * i) / n) / 4, (b0 + ((b1 - b0) * j) / m) / 4]);
    // doğudaki büyük havuz, taş kenarı ve çeşme nişi
    const [a0, a1, b0, b1] = SU, hs = -0.25; Y("agSu").dort(w(a0, b0, hs), w(a1, b0, hs), w(a1, b1, hs), w(a0, b1, hs), [0, 0, 1, 0, 1, 1, 0, 1]); for (const [a, b, L, W] of [[(a0 + a1) / 2, b0, a1 - a0 + 0.6, 0.6], [(a0 + a1) / 2, b1, a1 - a0 + 0.6, 0.6], [a0, (b0 + b1) / 2, 0.6, b1 - b0], [a1, (b0 + b1) / 2, 0.6, b1 - b0]]) kutK("agSilme", a, b, -1.4, L, W, 1.52, R.gri[(L * 3) % 5 | 0]);
    { const M = DZ([Z.KD + 0.9, 19.4], [Z.KD + 0.9, 23.4]), l = 2.0, W = 0.95, F = sivF(W, 1.15, 0.95), L = [[-W, -0.3], ...sivN(W, 1.15, 0.95, 18), [W, -0.3]]; yuzN("agMoloz", M, [[-l, -0.5], [l, -0.5], [l, 2.55], [-l, 2.55]], 0, 0.25, B, [L]); yan("agTas", M, L, 0, -0.7, kar(R.gri[0], 0.7)); yuzN("agTas", M, L, -0.7, 0.25, kar(R.gri[1], 0.6)); kemerTas(Y("agTas"), M, W, 1.15, 0.95, 0.26, 0, 13, () => kar(sec(R.gri), 0.95 + r() * 0.12)); for (const [p, q] of [[[Z.KD, 19.4], [Z.KD + 0.9, 19.4]], [[Z.KD + 0.9, 23.4], [Z.KD, 23.4]]]) moloz(p, q, -0.5, 2.55); Y("agCati").duz(dk(Z.KD, Z.KD + 0.9, 19.4, 23.4), null, g + 2.55); kut("agSilme", M, 0, -0.3, 2 * W, 0.7, -0.7, -0.1, R.gri[2]); }
    // ahşap korkuluk, yıkık moloz duvar parçaları
    for (let i = 0; i < 8; i++) { const a = a0 - 0.75, b = b0 + 0.3 + i * 1.7; kutK("agAhsap", a, b, -0.3, 0.1, 0.1, 1.25, renk("#5a4636")); if (i) for (const h of [0.45, 0.85]) cubuk(S, "agAhsap", w(a, b - 1.7, h), w(a, b, h), 0.035, renk("#64503e"), 5); }
    { const n = cep ? 60 : 170, T = R.gri; for (let i = 0; i < n; i++) { const t = r(), a = 14 + t * 14, b = -9 - t * 3 + (r() - 0.5) * 0.9, q = 0.14 + r() * 0.2; S.kutu("agSilme", K(a, b), [Math.cos(r() * 6), Math.sin(r() * 6)], S.h(...K(a, b)) - 0.1 + (r() ** 2) * 0.5, q * 1.7, q * 1.2, q, kar(sec(T), 0.85 + r() * 0.3)); } }
    // duvar diplerinde kuru ot
    const OT = ["#8d8a4a", "#a39a5c", "#74803c"].map(renk); for (let i = 0; i < (cep ? 160 : 560); i++) { const v = r(), [a, b] = v < 0.5 ? [(r() < 0.5 ? -1 : 1) * (4.7 + r() * 8), -0.5 - r() ** 2 * 2.6] : v < 0.8 ? [Z.A + 0.5 + r() * 2.2, r() * 24] : [-Z.A - 0.5 - r() * 2.5, r() * 18]; if (icin(a, b, SU, 0.4)) continue; const p = K(a, b); ot(Y("agBitki"), [...p, S.h(...p)], 0.07 + r() * 0.13, r, OT, 4); }
  }
  if (odak) Object.assign(o, odak(o, S)); return o;
}
