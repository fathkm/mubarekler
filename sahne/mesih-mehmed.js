// MESİH MEHMED PAŞA TÜRBESİ (Fatih, Karagümrük, 1586): cami avlusunun ortasında, şadırvan yerinde duran üstü açık, sekizgen, parmaklıklı mermer türbe.
// Dayanak: Commons'taki iki serbest fotoğraf (Özgür Arda BAYRAM, CC BY-SA 4.0). İki kamera da sekizgene oturtularak çözüldü; sekizgenin boyu ve avlunun sınırı haritadan.
// K(a, b): a fotoğrafa bakana göre sağa (güneybatı), b avlu kapısına doğru (kuzeybatı); cami b'nin eksi yönünde. h avlu zemininden metre.
import { rasgele } from "./dokular.js";
import { yum } from "./bursa-ortak.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { arac, kar } from "./burmali-minare-ortak.js";
import { cubuk } from "./hudayi.js";
import { kemerTas, yayF, yayN } from "./cimcime-ortak.js";
import { ayikla, katman, dortgen, otlar, T_ } from "./fatma-hanim-ortak.js";
import { mpMalzeme } from "./mesih-mehmed-doku.js";
import { sokakK, agacKoy } from "./cevre-k.js";

const PI = Math.PI, AP = 2.1, KN = AP * Math.tan(PI / 8), H1 = 0.32, H2 = 0.48, H3 = 1.94, H4 = 2.21, EKS = 1.24;
const MER = T_(["#fbf8f4", "#f1ebe4", "#fdfcf9", "#e9e2da", "#f5efe9"]), KES = T_(["#f6f3ee", "#ece7df", "#fbf9f5", "#e4dfd6", "#f0ebe3"]), DERZ = T_(["#c6c0b7"])[0], YES = T_(["#414f48"])[0], YES2 = T_(["#4d5e56"])[0], SV = T_(["#fbf6ee"])[0];
// Revak sütunlarının yerleri: a boyunca 3,38 m aralık (fotoğrafta okunan iki uç ve orta açıklıktan)
const SA = [-10.55, -7.18, -3.82, -0.45, 2.93, 6.3, 9.68], BN = 6.95, SB = [BN, 2.97, -1.02, -5], DUV = { a0: -13.9, a1: 13.5, b0: -9.4, b1: 9.65 }, KG = 1.75, SH = 2.12, UST = 4.6;
export function mesihMehmed(S) {
  const O = [6.27, -6.7], U = [-0.7293, -0.6842], V = [-0.6842, 0.7293], K = (a, b) => [O[0] + a * U[0] + b * V[0], O[1] + a * U[1] + b * V[1]], ab = (x, y) => { const X = x - O[0], Z = y - O[1]; return [X * U[0] + Z * U[1], X * V[0] + Z * V[1]]; };
  const g = S.ham(...O) + 0.05, r = rasgele(1592), P = arac(S, { K, U, g, r, n: { tas: "mpKes", silme: "mpMer", demir: "mpDem", ahsap: "mpAhs" }, pal: KES, koyu: KES, derz: DERZ, sira: 0.36 }), { cep, Y, sec, w, dk, DZ, kut, kutK, orgu, yan, levha, yuzN, cerc } = P;
  const VV = (a0, b0) => (x, y, h) => w(a0 + x, b0 - y, h), sek = (d) => { const A = AP + d, k = A * Math.tan(PI / 8); return [[-k, A], [k, A], [A, k], [A, -k], [k, -A], [-k, -A], [-A, -k], [-A, k]]; }, sm = (a, b) => Math.max(Math.abs(a), Math.abs(b), (Math.abs(a) + Math.abs(b)) / Math.SQRT2);
  const AG = [["cinar", 2.95, -0.75, 0.62], ["cinar", -4.9, -2.7, 0.72], ["cinar", 3.6, -2.7, 0.5]], ic = (a, b, d = 0) => a > DUV.a0 + d && a < DUV.a1 - d && b > DUV.b0 + d && b < DUV.b1 - d;
  let kat = g; const o = {
    g, K, ab, merkez: O, yari: 5, on: [V[0], V[1]], tepe: 2.9, vakit: "ogle", duz: [30, 60], T: (a, b) => K(a, b),
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, -15 - a, a - 15), Math.max(0, -40 - b, b - 12)); return d > 14 ? h : g + (h - g) * yum(0, 14, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); kat = S.h(x, y); if (b > 20 || Math.abs(a) > 20) return false; if (b > DUV.b1 - 0.2 && b < DUV.b1 + 1.1) return Math.abs(a - EKS) < KG / 2 - 0.2; if (b > 0 && b > DUV.b1) return Math.abs(a) < 9; if (!ic(a, b, 0.35) || sm(a, b) < AP + 0.4) return false; for (const s of SA) for (const t of [BN, -5]) if (Math.hypot(a - s, b - t) < 0.5) return false; for (const s of [SA[0], SA[6]]) for (const t of SB) if (Math.hypot(a - s, b - t) < 0.5) return false; for (const q of AG) if (Math.hypot(a - q[1], b - q[2]) < 0.5) return false; return true; },
    get icKat() { return kat; }, dolu: [dk(-14.7, 14.7, -37, 10.4)], sil: (b) => { const [a, c] = ab(...b.m); return a > -15 && a < 16 && c > -40 && c < 9.5 || /Mesih/.test(b.ad || ""); }, alan: [["tasDoseme", dk(-15, 15, -10, 13)]], engeller: [],
    agac: AG.map(([t, a, b, k]) => [t, ...K(a, b), k]), yayDar: [-6, 5], bakis: { u: [K(-0.04, 1)[0] - O[0], K(-0.04, 1)[1] - O[1]], e: 0.06, d: 6.1 }, kamBos: (x, y) => (ic(...ab(x, y)) ? g + 1.6 : undefined), hedefKay: [0, 0], yuru: [...K(EKS, 13), ...K(EKS, 8)], icMalzeme: () => mpMalzeme(cep)
  };
  o.ziyaret = () => [
    { yol: [w(EKS + 0.6, 13.2, 1.65), w(EKS, 11.6, 1.65)], bak: w(0.5, 0, 1.75), ad: "Avlu kapısı", yazi: "Türbe, 1586'da tamamlanan caminin revaklı avlusundadır. Avlunun ortasında şadırvan yerine Mesih Mehmed Paşa'nın türbesi bulunur." },
    { yol: [w(EKS, 9.6, 1.65), w(EKS, 7.4, 1.65), w(-0.2, 5.1, 1.65)], bak: w(0, 0, 1.3), ad: "Mesih Mehmed Paşa Türbesi", yazi: "Üstü açık türbe sekizgen bir kaide üzerinde yükselir. Her yüzünde demir parmaklıklı bir pencere vardır; köşelerini mermer dikmeler tutar, üstünü palmet desenli bir şerit çevirir." },
    { yol: [w(-0.1, 3.6, 1.62), w(-0.14, 2.75, 1.62)], bak: w(0, -0.3, 1.1), ad: "Parmaklığın önü", yazi: "İçeride mermer bir lahit ile yuvarlak gövdeli iki şahide görülür. Türbenin kapısı fotoğraflarda görünmediği için ziyaret parmaklığın önünde biter. Lahdin önüne dayalı levhalardaki yazılar modele konmadı." },
    { yol: [w(2.2, 4.2, 1.65), w(5.2, 3.4, 1.65)], bak: w(5.6, -6, 2.2), ad: "Revaklar", yazi: "Avluyu mermer sütunlu, sivri kemerli revaklar çevirir. Cami tarafındaki duvarda alçak kemerli nişler sıralanır. Avlunun fotoğrafta görünmeyen yanları ile cami kütlesi sade bırakıldı." }
  ];
  o.insan = () => [[...K(-6.4, 5.4), S.h(...K(-6.4, 5.4)), K(0, 0), "bagli", "amca"]];
  o.yap = () => { zemin(); turbe(); lahitler(); revaklar(); duvarlar(); cami(); bitkiler(); ayikla(S, o, (x, y) => { const [a, b] = ab(x, y); return a < -19 || a > 19 || b < -42 || b > 21; }); };

  function zemin() {
    const yer = (ad, a0, a1, b0, b1, h, c = KES[0]) => Y(ad).dort(w(a0, b1, h), w(a1, b1, h), w(a1, b0, h), w(a0, b0, h), [a0 / 4, b1 / 4, a1 / 4, b1 / 4, a1 / 4, b0 / 4, a0 / 4, b0 / 4], c);
    yer("mpTop", SA[0], SA[6], -5, BN, 0.02); yer("mpBet", SA[0], SA[6], 2.55, BN, 0.045, KES[1]); for (const [a0, a1, b0, b1] of [[DUV.a0, DUV.a1, BN, DUV.b1], [DUV.a0, DUV.a1, DUV.b0, -5], [DUV.a0, SA[0], -5, BN], [SA[6], DUV.a1, -5, BN]]) yer("mpBet", a0, a1, b0, b1, 0.06, KES[2]);
    // Soldaki beton yol ile bordürlü toprak tarh, sağda çapraz yol
    yer("mpBet", -3.5, -2.15, -5, 2.6, 0.045, KES[2]); { const q = [[2.35, 2.6], [3.9, 2.6], [8.2, -5], [6.6, -5]].map(([a, b]) => w(a, b, 0.045)); Y("mpBet").dort(...q, [0, 0, 0.4, 0, 0.4, 2, 0, 2], KES[2]); }
    yer("mpBet", -2.15, 2.4, 0.4, 2.56, 0.045, KES[2]); // fotoğrafta beton yol türbenin kaidesine dayanır
    kutK("mpBet", -5.5, 2.5, 0, 3.7, 0.2, 0.24, KES[1]); kutK("mpBet", -3.74, 0.4, 0, 0.2, 4.3, 0.24, KES[1]); kutK("mpTop", -5.6, 0.4, 0, 3.6, 4.1, 0.17, KES[0]);
  }
  function turbe() {
    const N = 8, pr = (d, h) => [h, sek(d)]; katman(Y("mpMer"), VV(0, 0), [pr(-0.35, 0.2), pr(0.03, 0.31), pr(0.075, H1 + 0.02), pr(0.075, H1 + 0.045), pr(0.02, H1 + 0.075), pr(0, H1 + 0.08)].slice(1).map(([h, p], i) => [h, p, [0.7, 0.7, 1.05, 1, 0.9][i]]), MER[1], { ust: false });
    for (let i = 0; i < N; i++) { const p = sek(0)[i], q = sek(0)[(i + 1) % N], M = DZ(p, q), l = KN, e = 0.7, t = 0.2, ton = [0, 1, 2, 3, 4][i % 5];
      { const M2 = DZ(sek(0.015)[i], sek(0.015)[(i + 1) % N]); P.yuzN("mpKof", M2, [[-M2.l / 2, -0.15], [M2.l / 2, -0.15], [M2.l / 2, H1], [-M2.l / 2, H1]], 0, 0.25, KES[ton]); }
      // Eşik, iki dikme, üst taş: kalın mermer çerçeve
      const yz = (a0, a1, h0, h1, z, c) => levha("mpMer", M, a0, a1, h0, h1, z, c, [a0 / 4 + i * 0.13, h0 / 4, a1 / 4 + i * 0.13, h1 / 4]); yz(-l, l, H1 + 0.075, H2, 0, MER[1]); yz(-l, l, H3, H4 - 0.09, 0, MER[2]); for (const s of [-1, 1]) { yz(Math.min(s * e, s * l), Math.max(s * e, s * l), H2, H3, 0, MER[ton]); }
      yan("mpMer", M, [[-e, H2], [e, H2], [e, H3], [-e, H3], [-e, H2]].reverse(), 0, -t, (j) => kar(MER[1], [1, 0.8, 0.92, 1.02, 0.92][j] || 0.9)); const Mi = DZ(sek(-t)[(i + 1) % N], sek(-t)[i]), li = Mi.l / 2, yi = (a0, a1, h0, h1, c) => levha("mpEski", Mi, a0, a1, h0, h1, 0, c, [a0 / 4 + i * 0.17, h0 / 4, a1 / 4 + i * 0.17, h1 / 4]); yi(-li, li, 0.1, H2, MER[1]); yi(-li, li, H3, H4, MER[1]); for (const s of [-1, 1]) yi(Math.min(s * e, s * li), Math.max(s * e, s * li), H2, H3, MER[2]);
      // Köşede ince yuvarlak sütunçe; altta ve üstte küçük bilezik
      const c = K(p[0] * 1.004, p[1] * 1.004); S.torna("mpMer", c, [[0.052, g + H2 - 0.03], [0.055, g + H2 + 0.02], [0.034, g + H2 + 0.05], [0.032, g + H3 - 0.09], [0.05, g + H3 - 0.05], [0.055, g + H3 + 0.01], [0.04, g + H3 + 0.03]], cep ? 8 : 14, MER[2]);
      // Silme ve palmet şeridi
      const Ms = DZ(sek(0.035)[i], sek(0.035)[(i + 1) % N]); levha("mpPal", Ms, -Ms.l / 2, Ms.l / 2, H4 - 0.12, H4, 0, MER[2], [0, 0, Math.round(Ms.l / 0.2) / 2, 1]);
      parmak(M, e, -0.075); }
    katman(Y("mpMer"), VV(0, 0), [[H4 - 0.17, sek(0)], [H4 - 0.15, sek(0.018), 0.8], [H4 - 0.135, sek(0.034), 1], [H4 - 0.118, sek(0.036), 1.05]], MER[1], { ust: false }); { const A = sek(0.035), B = sek(-0.2); for (let i = 0; i < N; i++) { const j = (i + 1) % N; Y("mpEski").dort(w(...A[i], H4), w(...A[j], H4), w(...B[j], H4), w(...B[i], H4), [0, 0, 0.45, 0, 0.42, 0.06, 0.03, 0.06], MER[2]); } }
    S.b("mpTop").duz(sek(-0.19).map((q) => K(...q)).reverse(), null, g + 0.34, KES[0]);
  }
  function parmak(M, e, z) {
    // Lokma parmaklık: sekizer dik ve yatay demir, düğüm yerleri kalın; uçları mermere oturan topuzlu
    const q = 0.0125, n = 8, m = 8; const X = (i) => -e + ((i + 0.5) * 2 * e) / n + 0.0, Hh = (j) => H2 + ((j + 0.55) * (H3 - H2)) / m; const yum_ = (x, h, s = 0.0165) => { if (cep) return; S.kutu("mpDem", M.at(x, z), M.d, g + h - s, 2 * s, 2 * s, 2 * s, YES2, 0.9); };
    for (let i = 0; i < n; i++) { const x = X(i); cubuk(S, "mpDem", M(x, H2, z), M(x, H3, z), q, YES, cep ? 4 : 6); yum_(x, H2 + 0.02, 0.02); yum_(x, H3 - 0.03, 0.02); } for (let j = 0; j < m; j++) { const h = Hh(j); cubuk(S, "mpDem", M(-e, h, z), M(e, h, z), q, YES, cep ? 4 : 6); yum_(-e + 0.025, h, 0.019); yum_(e - 0.025, h, 0.019); for (let i = 0; i < n; i++) yum_(X(i), h); }
  }
  function lahitler() {
    // Taş set, silmeli uzun mermer lahit, iki yuvarlak şahide, önde yazısız kırık levhalar
    const a0 = -0.04, b0 = -0.5; kutK("mpKof", a0, b0 + 0.02, 0.3, 3.1, 1.3, 0.21, kar(KES[1], 0.95)); const L = 1.41, B = 0.46, k = [[0.5, 0.06], [0.58, 0.06, 0.95], [0.61, 0.03, 0.8], [0.66, 0.03, 1.02], [0.69, -0.03, 0.8], [1.02, -0.03, 1], [1.045, 0.005, 0.75], [1.075, 0.01, 1.04], [1.085, 0.03, 0.8], [1.12, 0.035, 1.05], [1.13, 0.05, 0.8], [1.19, 0.055, 1.06], [1.2, 0.045, 1]]; katman(Y("mpEski"), VV(a0, b0), k.map(([h, d, t]) => [h, dortgen(L + d, B + d), t]), MER[1]); kutK("mpTop", a0, b0, 1.19, 2 * L - 0.22, 2 * B - 0.2, 0.022, KES[1]); for (const s of [-1, 1]) kutK("mpEski", a0 + s * (L - 0.1), b0 + B - 0.022, 0.7, 0.022, 0.02, 0.32, kar(MER[3], 0.6));
    const T = (a, R) => S.torna("mpEski", K(a, b0), R.map(([q, h]) => [q, g + h]), cep ? 14 : 26, MER[2]); T(-1.24, [[0.135, 1.19], [0.135, 1.25], [0.11, 1.28], [0.1, 1.32], [0.088, 1.36], [0.084, 1.95], [0.105, 1.97], [0.105, 2.0], [0.14, 2.03]]);
    { // dilimli başlık
      const n = cep ? 24 : 48, F = [[0.13, 2.02], [0.19, 2.06], [0.22, 2.13], [0.2, 2.2], [0.13, 2.25], [0.1, 2.3], [0.06, 2.36], [0.01, 2.38]]; for (let j = 1; j < F.length; j++) for (let i = 0; i < n; i++) { const c = K(-1.24, b0), f = (t, [q, h]) => { const R = q * (1 + (h < 2.27 ? 0.07 : 0) * Math.abs(Math.cos(t * 6))); return [c[0] + R * Math.cos(t), c[1] + R * Math.sin(t), g + h]; }, t0 = (i / n) * 2 * PI, t1 = ((i + 1) / n) * 2 * PI; Y("mpEski").dort(f(t0, F[j - 1]), f(t1, F[j - 1]), f(t1, F[j]), f(t0, F[j]), [i / n, F[j - 1][1] / 4, (i + 1) / n, F[j - 1][1] / 4, (i + 1) / n, F[j][1] / 4, i / n, F[j][1] / 4], MER[2]); } }
    T(1.14, [[0.205, 1.19], [0.2, 1.24], [0.175, 1.27], [0.165, 1.35], [0.17, 2.02], [0.19, 2.05], [0.19, 2.1], [0.16, 2.13], [0.13, 2.2], [0.05, 2.25], [0.01, 2.255]]);
    const lv = (a, en, bo, eg) => { const M = DZ([a - 1, 0.12], [a + 1, 0.12]), N = (u, h, z = 0) => M(u + h * eg, 0.51 + h, z - h * 0.28); const F = [[-en / 2, 0], [en / 2, 0], [en / 2, bo], [-en / 2, bo]]; Y("mpMer").dort(...F.map(([u, h]) => N(u, h, 0.035)), [0, 0, en / 4, 0, en / 4, bo / 4, 0, bo / 4], T_(["#ffffff"])[0]); for (let i = 0; i < 4; i++) { const p = F[i], q = F[(i + 1) % 4]; Y("mpMer").dort(N(...q, 0.035), N(...p, 0.035), N(...p, 0), N(...q, 0), [0, 0, 0.1, 0, 0.1, 0.01, 0, 0.01], kar(MER[1], 0.8)); } }; lv(-1.28, 0.33, 0.29, 0.05); lv(-0.72, 0.55, 0.35, 0); lv(0.02, 0.17, 0.33, 0.12); lv(0.37, 0.46, 0.34, 0.03);
  }
  const sutunM = (a, b) => { const p = K(a, b), n = cep ? 14 : 24; katman(Y("mpMer"), VV(a, b), [[0, dortgen(0.3)], [0.14, dortgen(0.3)], [0.16, dortgen(0.28), 0.85]], MER[1]); S.torna("mpMer", p, [[0.285, 0.15], [0.29, 0.2], [0.25, 0.25], [0.24, 0.3], [0.225, 0.33], [0.215, SH - 0.42], [0.24, SH - 0.4], [0.24, SH - 0.36], [0.215, SH - 0.34]].map(([q, h]) => [q, g + h]), n, MER[2], 1); katman(Y("mpMer"), VV(a, b), [[SH - 0.35, dortgen(0.2, 0.2, 0.1)], [SH - 0.12, dortgen(0.29, 0.29, 0.03), 0.96], [SH - 0.11, dortgen(0.31, 0.31, 0.02), 0.8], [SH, dortgen(0.31, 0.31, 0.02), 1.04]], MER[2]); };
  // Bir revak kolu: p→q avluya bakan yüz (dışarıdan bakana sağa); X sütun yerleri
  function kol(p, q, X, { yuksek = -1 } = {}) {
    const M = DZ(p, q), l = M.l / 2, t = 0.27, Mo = DZ(p, q), Dd = [], n = cep ? 14 : 24; for (let i = 1; i < X.length; i++) { const x = (X[i - 1] + X[i]) / 2, W = (X[i] - X[i - 1]) / 2 - 0.29; Dd.push({ x, W, H: W * 1.02, i }); } const del = (s) => Dd.map((D) => ({ u0: s * D.x - D.W, u1: s * D.x + D.W, alt: 0, ust: yayF(D.W, D.H, SH, 0.24, s * D.x) })), F = P.it(Mo, 0, t), N0 = DZ(q, p), G = P.it(N0, 0, t);
    for (const [Q, s] of [[F, 1], [G, -1]]) orgu(Q, [SH, SH + 1, UST], () => [-l, l], del(s), { kirli: 0, iz: 0.12, en: [0.6, 1.1] }); for (const D of Dd) { const L = yayN(D.W, D.H, SH, 0.24, n, D.x), dis = yayN(D.W + 0.3, D.H + 0.32, SH, 0.24, n, D.x); yan("mpKes", F, L.slice().reverse(), 0, -2 * t, (i) => kar(KES[(i >> 1) % 5], 0.86)); kemerTas(Y("mpKes"), F, L, dis, 13, 0.016, (i) => kar(KES[(i * 3) % 5], i % 2 ? 1.02 : 0.94), { derz: DERZ, bos: 0.003 }); cubuk(S, "mpDem", M(X[D.i - 1] + 0.28, SH - 0.05, 0), M(X[D.i] - 0.28, SH - 0.05, 0), 0.024, YES, 6); }
    cerc(F, [[l + 0.2, UST], [-l - 0.2, UST]], [[-0.12, 0, 0.7], [-0.1, 0.05, 1], [-0.02, 0.1, 1.05], [0.05, 0.16, 1.06], [0.09, 0.16, 1]], KES[2], "mpMer"); return { M, F, l };
  }
  function revaklar() {
    const [a0, a1, b0, b1] = [SA[0], SA[6], -5, BN], yk = (BN + 5) / 6, m = (a0 + a1) / 2; const cm = kol([a0, b0], [a1, b0], SA.map((a) => a - m)); kol([a1, b1], [a0, b1], SA.map((a) => m - a).reverse()); const o2 = 0.5; kol([a0, b1], [a0, b0], [-3 * yk, -yk, yk, 3 * yk]); kol([a1, b0], [a1, b1], [-3 * yk, -yk, yk, 3 * yk]);
    for (const a of SA) for (const b of [b0, b1]) sutunM(a, b); for (const a of [a0, a1]) for (const b of SB.slice(1, 3)) sutunM(a, b);
    // Cami yüzünün ortasındaki koyu, altın çerçeveli levha (yazısı okunamadı)
    { const F = cm.F, x = 0.38 - m; kut("mpMer", F, x, 3.72, 1.66, 0.62, 0, 0.04, MER[2]); levha("mpLev", F, x - 0.75, x + 0.75, 3.79, 4.27, 0.046, KES[2]); }
    // Kurşun örtü: revakların üstünde dışa hafif yükselen düz yüzeyler; altta sıvalı tavan
    const Z = UST + 0.1, Z2 = UST + 0.75, I = [[a0 + 0.42, b1 - 0.42], [a1 - 0.42, b1 - 0.42], [a1 - 0.42, b0 + 0.42], [a0 + 0.42, b0 + 0.42]], D = [[DUV.a0 - 0.8, DUV.b1 + 0.8], [DUV.a1 + 0.8, DUV.b1 + 0.8], [DUV.a1 + 0.8, DUV.b0], [DUV.a0 - 0.8, DUV.b0]]; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, L = Math.hypot(I[j][0] - I[i][0], I[j][1] - I[i][1]) / 4; Y("mpKur").dort(w(...I[i], Z), w(...I[j], Z), w(...D[j], Z2), w(...D[i], Z2), [0, 0, L, 0, L + 0.5, 1, -0.5, 1], KES[0]); Y("mpSiva").dort(w(...I[j], UST - 0.12), w(...I[i], UST - 0.12), w(...D[i], UST - 0.1), w(...D[j], UST - 0.1), [0, 0, L, 0, L + 0.5, 1, -0.5, 1], kar(SV, 0.92)); }
  }
  function duvarlar() {
    const { a0, a1, b0, b1 } = DUV, H = UST, y = 0.8, nis = (M, X, D, W, Hn, son = 0.32) => { const f = yayF(W, Hn, 1.12, 0.3), dl = X.map((x) => ({ u0: x - W, u1: x + W, alt: 0.3, ust: yayF(W, Hn, 1.12, 0.3, x) })); return dl; };
    // Cami duvarı: sıvalı, alçak kemerli nişler; cami kapısı iki fotoğrafta da görünmediği için çizilmedi
    { const M = DZ([a0, b0], [a1, b0]), m = (a0 + a1) / 2, X = []; for (let a = SA[0] - 2.4; a < SA[6] + 3.4; a += 1.6) if (a - 0.6 > a0 && a + 0.6 < a1) X.push(a - m); const l = M.l / 2, W = 0.47; sivaDuvar(M, l, X, W); for (const x of X) nisCiz(M, x, W);
    }
    // Yan duvarlar içte sıvalı, dışta taş
    for (const [p, q] of [[[a0, b1], [a0, b0]], [[a1, b0], [a1, b1]]]) { const M = DZ(p, q); sivaDuvar(M, M.l / 2, [], 0.4); const d = Math.sign(p[0]) * y, N = DZ([q[0] + d, q[1] + (q[1] > 0 ? y : 0)], [p[0] + d, p[1] + (p[1] > 0 ? y : 0)]); orgu(N, [-0.6, 0.4, H + 0.75], () => [-N.l / 2, N.l / 2], [], { kirli: 0.12 }); }
    // Avlu kapısı: boşluğu açık, iki kanadı içeriye dönük
    const M = DZ([a1, b1], [a0, b1]), m = (a0 + a1) / 2, k = m - EKS, l = M.l / 2, W = KG / 2, Hk = 2.35, kem = (x) => yayF(W, 0.75, Hk, 0.22, x), del = (x) => [{ u0: x - W, u1: x + W, alt: -1, ust: kem(x) }], N = DZ([a0 - y, b1 + y], [a1 + y, b1 + y]);
    orgu(M, [0, 1, H], () => [-l, l], del(k), { kirli: 0.05 }); orgu(N, [-0.6, 0.4, H + 0.75], () => [-N.l / 2, N.l / 2], del(EKS - m), { kirli: 0.14 }); { const x = EKS - m, L = yayN(W, 0.75, Hk, 0.22, 20, x); yan("mpKes", N, [[x + W, 0], ...L.slice().reverse(), [x - W, 0]], 0, -y, kar(KES[1], 0.9)); kemerTas(Y("mpKes"), N, L, yayN(W + 0.34, 1.09, Hk, 0.22, 20, x), 13, 0.02, (i) => kar(KES[(i * 3) % 5], 1), { derz: DERZ, bos: 0.003 }); kutK("mpMer", EKS, b1 + y / 2, -0.12, KG, y, 0.14, MER[1]); }
    for (const s of [-1, 1]) { const a = EKS + s * (W + 0.05); kutK("mpAhs", a, b1 - 0.44, 0.08, 0.05, 0.82, 2.2, T_(["#5b4030"])[0]); for (const h of [0.45, 1.75]) kutK("mpDem", a, b1 - 0.44, h, 0.062, 0.8, 0.05, T_(["#2a2a28"])[0]); }
  }
  function sivaDuvar(M, l, X, W) { const dl = X.map((x) => [[x - W, 0.32], ...yayN(W, 0.55, 1.12, 0.32, 12, x), [x + W, 0.32]]); yuzN("mpSiva", M, [[-l, 0], [l, 0], [l, UST], [-l, UST]], 0, 0.25, SV, dl); kut("mpMer", M, 0, 0, 2 * l, 0.1, 0, 0.03, KES[1]); }
  function nisCiz(M, x, W) { const L = [[x + W, 0.32], ...yayN(W, 0.55, 1.12, 0.32, 12, x).reverse(), [x - W, 0.32]]; yan("mpSiva", M, L, 0, -0.2, kar(SV, 0.8)); yuzN("mpSiva", M, L.slice().reverse(), -0.2, 0.25, kar(SV, 0.82)); kut("mpEski", M, x, 0.3, 2 * W + 0.04, 0.05, -0.2, 0.05, MER[1]); kut("mpEski", M, x, 0.35, 2 * W - 0.1, 0.42, -0.2, -0.15, MER[1]); if (!cep) cubuk(S, "mpDem", M(x, 0.66, -0.15), M(x, 0.66, -0.05), 0.014, T_(["#c9b98c"])[0], 6); }
  function cami() {
    // Cami: ayrı yapıdır; avlunun arkasında yalnız ana kütlesi (gövde, kasnak, kubbe, minare)
    const b0 = -36, b1 = -9.6, a0 = -13.9, a1 = 14.6, kutu = (x0, x1, y0, y1, h0, h1) => { for (const [p, q] of [[[x0, y1], [x1, y1]], [[x1, y1], [x1, y0]], [[x1, y0], [x0, y0]], [[x0, y0], [x0, y1]]]) { const M = DZ(p, q), l = M.l / 2; P.yuzN("mpKes", M, [[-l, h0], [l, h0], [l, h1], [-l, h1]], 0, 0.25, KES[1]); cerc(M, [[l + 0.1, h1], [-l - 0.1, h1]], [[-0.15, 0, 0.7], [0, 0.18, 1.05], [0.1, 0.18, 1]], KES[2], "mpMer"); } S.b("mpKur").duz(dk(x0, x1, y0, y1), null, g + h1 + 0.05, KES[0]); }; kutu(a0, a1, b0, b1 - 4.2, -1, 8.6); kutu(a0 + 5.5, a1 - 5.5, b0 + 3, b1 - 5.6, 8.6, 11.4);
    const c = K(0.35, -24.4); S.torna("mpKes", c, [[7, g + 11.4], [7, g + 13.6], [7.3, g + 13.7], [7.3, g + 13.9], [6.7, g + 14]], 48, KES[1], 11); S.torna("mpKur", c, Array.from({ length: 11 }, (_, i) => [Math.max(0.02, 6.7 * Math.cos((i / 10) * (PI / 2))), g + 14 + 5.6 * Math.sin((i / 10) * (PI / 2))]), 48, KES[0], 8);
    const mn = K(13.2, -15.4); S.torna("mpKes", mn, [[1.7, g], [1.7, g + 9], [1.25, g + 11], [1.2, g + 24], [1.75, g + 25.4], [1.8, g + 26.6], [1.7, g + 26.6], [0.95, g + 25.6], [0.95, g + 31], [1.15, g + 31.2]], 16, KES[2], 2.6); S.torna("mpKur", mn, [[1.2, g + 31.2], [0.05, g + 37]], 16, KES[1], 2); S.alem(mn, g + 36.9, 0.8);
  }
  function yigin(a, b, h, ra, rb, rh, n, L, bo = 0.13) { for (let i = 0; i < n; i++) { const t = r() * 2 * PI, u = r() * PI * 0.5, k = 0.72 + r() * 0.32, x = a + ra * k * Math.cos(t) * Math.cos(u * 0.9), y = b + rb * k * Math.sin(t) * Math.cos(u * 0.9), z = h + rh * k * Math.sin(u), f = r() * 6.28, s = bo * (0.6 + r() * 0.8), d = [Math.cos(f) * s, Math.sin(f) * s], e = [-d[1] * 0.7, d[0] * 0.7], eg = s * (r() - 0.65) * 1.2, A = w(x, y, z), q = (p, m, v) => [A[0] + d[0] * p + e[0] * m, A[1] + d[1] * p + e[1] * m, A[2] + v]; Y("mpYap").dort(q(-0.5, 0, 0), q(0.05, 0.5, eg * 0.4), q(0.6, 0, eg), q(0.05, -0.5, eg * 0.4), [0, 0, 1, 0, 1, 1, 0, 1], kar(sec(L), 0.62 + 0.5 * r() * (0.5 + z / 3))); } }
  function bitkiler() {
    const SAR = T_(["#3f5a30", "#4b6a38", "#35502a", "#58763f"]), TAZE = T_(["#8fb048", "#7da23f", "#a3c05a", "#6e9438"]), k = cep ? 0.3 : 1;
    // Solda sarmaşık kümesi ve gövdeye tırmanan dalları; içeride küçük çalılar ve çiçekli bitki
    yigin(-4.3, -0.4, 0.1, 1.15, 1.1, 1.25, 3000 * k, SAR, 0.15); yigin(-5.6, -0.2, 0.1, 1.2, 1.3, 1.15, 2600 * k, SAR, 0.15); yigin(-4.85, -2.4, 0.6, 0.55, 0.5, 2.0, 1300 * k, SAR, 0.14);
    for (const [a, b, q, h] of [[-1.35, 0.65, 0.4, 0.42], [-1.6, 0, 0.26, 0.5], [1.5, 0.62, 0.38, 0.36], [1.66, 0.05, 0.22, 0.42], [-1.0, 1.4, 0.3, 0.2]]) yigin(a, b, 0.36, q, q * 0.8, h, 150 * k, TAZE, 0.075); yigin(-0.92, -0.42, 1.22, 0.27, 0.24, 0.52, 170 * k, TAZE, 0.12); if (!cep) yigin(-0.92, -0.42, 1.5, 0.3, 0.26, 0.38, 46, T_(["#d0568a", "#c43f78", "#e07aa6"]), 0.05); cubuk(S, "mpYap", w(-0.92, -0.45, 1.2), w(-0.9, -0.42, 1.6), 0.012, SAR[1], 5);
    otlar(S, "mpYap", w, cep ? 120 : 620, (z) => { const a = SA[0] + 0.4 + z() * 19, b = -4.6 + z() * 7; if (sm(a, b) < AP + 0.15 || (a > -3.7 && a < -2 ) || (a > 2.2 && Math.abs(a - 3.1 - (2.6 - b) * 0.57) < 1.1)) return; if (z() < 0.4) return; return [a, b, 0.02]; }, r, { boy: [0.04, 0.16], L: TAZE }); otlar(S, "mpYap", w, cep ? 40 : 160, (z) => { const t = z() * 6.28, q = 1.1 + z() * 0.7; return [q * Math.cos(t), q * Math.sin(t), 0.35]; }, r, { boy: [0.05, 0.18], L: TAZE });
  }
  // Soldaki kırmızı ayaklı kutu, sağda ikinci ağaç ve toprağa düşen yapraklar
  { const once = o.yap; o.yap = () => { once(); const A2 = sokakK(S, 541); A2.blok("duz", K(-4.5, 1.35), U, g + 0.45, 0.42, 0.3, 0.62, "#b3262a"); for (const s of [-0.17, 0.17]) A2.blok("duz", K(-4.5 + s, 1.35), U, g, 0.04, 0.26, 0.46, "#8e1f22"); agacKoy(S, [["cinar", K(4.6, -1.5), 0.55, "ihlamur"]]); A2.yaprak(K, 160, (q) => [1.9 + q() * 4, -3 + q() * 5], ["#8a6a48", "#a08452"], { boy: 0.05, z: g + 0.03, disi: (a, b) => Math.hypot(a, b) < 2 }); }; }
  return o;
}
