// EMİR ALİ KÜMBETİ (Ahlat, 14. yüzyıl): kare planlı, güneyi geniş sivri kemerle açılan kümbet; köşe pahlarıyla sekizgene geçen gövde, piramit külah, önünde alçak duvarlı avlu.
// Dayanak: Commons'taki on serbest fotoğraf (Francesco Bini, Dosseman, Volker Höhfeld; CC BY-SA 4.0), yer ve yön için OSM sınırı. Kitabesi yoktur; yükseklikler fotoğraf oranından.
import { rasgele } from "./dokular.js";
import { kemerN, yum } from "./bursa-ortak.js";
import { tasDuvar, profil, ag } from "./uc-kumbetler-orgu.js";
import { kf, sirala } from "./tahir-zuhre-orgu.js";
import { cubuk } from "./hudayi.js";
import { kumbet, eskit, kar, RLk, PI } from "./ahlat-ortak.js";
import { ahlatMalzeme, RENK, PN } from "./ahlat-doku.js";

// Y yarı en, H0 pahın başladığı, H1 sekizgene vardığı kot; KW, KY, KH kemer; I iç yarı en
const E = { Y: 3.25, H0: 3.3, H1: 5.15, DR: 2.52, D0: 5.72, D1: 6.95, KUL: 3.1, SAC: 2.72, KW: 1.88, KY: 1.42, KH: 2.15, I: 2.46, KZ: 4.3, KB: 2.1 }, A = { R: 3, AB: 3.25, AA: 3.25, BH: 0, KH: 1e-3, N: 8 };
const TN8 = Math.tan(PI / 8), AV = { a: 3.05, w: 0.72, b1: -5.0, b2: -6.05, H1: 2.35, H2: 1.75, HO: 0.95 }, KP = { b: -4.05, w: 0.36, h: 1.5 };

export function ahlatEmirAli(S) {
  const kay = S.t?.kay || [0, 0], C = [kay[0], kay[1]], r = rasgele(1350), cep = !!S.cep, yk = S.ham(0, 0), R = RENK.ali;
  // Haritadaki yol avlu duvarının köşesine biniyor; fotoğraflarda önünden geçiyor
  for (const y of S.yollar) if (y.tur === "tertiary") y.tas = true;
  for (const y of S.yollar) y.p = y.p.map((q) => (Math.hypot(q[0] - 18.7, q[1] + 1.9) < 1.2 ? [19.4, -6.4] : Math.hypot(q[0] - 49.3, q[1] + 0.2) < 1.2 ? [49.6, -1.6] : q));
  const K = kumbet(S, { C, f0: -2.6 * PI / 180, A, R, r, yk }), { P, W, ab, Q, g, Y, DM, sec, kutu, yanlar, pano } = K, G = (a, b, h) => W(a, b, h); let kat = yk; const oy = (k = 1) => kar(R.oyma, k);
  const serbest = (x, y) => {
    const [a, b] = ab(x, y); kat = S.h(x, y); const q = Math.abs(a); if (q < 0.95 && b > -1.75 && b < 2.0) return false; if (q < E.I - 0.35 && b > -E.I && b < E.I - 0.35) return true; if (q < E.KW - 0.35 && b > -E.Y - 0.1 && b <= -E.I) return true; if (q < AV.a - AV.w / 2 - 0.3 && b > AV.b2 + 0.55 && b < -E.Y - 0.05) return true; if (a > 2 && a < AV.a + 0.8 && Math.abs(b - KP.b) < 0.2) return true;
    if (q < E.Y + 0.4 && b > AV.b2 - 0.6 && b < E.Y + 0.4) return false; return undefined;
  };
  const o = {
    merkez: C, yari: 6, on: [0, -1], serbest, T: P, P, W, get icKat() { return kat; }, icMerkez: C, tepe: E.D1 + E.KUL + 0.5, vakit: "ogle", duz: [22, 44], hedefKay: [0, 0], dolu: [Q(-E.Y, E.Y, -E.Y, E.Y), Q(-3.45, 3.45, AV.b2 - 0.3, -E.Y)], engeller: [], sil: (b) => Math.hypot(b.m[0] - C[0], b.m[1] - C[1]) < 7,
    alan: [["toprak", Q(-24, 22, -5.4, 30)], ["tasZ", Q(3.5, 5.6, -6.6, 3.4)]], agac: [["cam", ...P(-6.9, -3.2), 0.62], ["cam", ...P(7.6, -2.2), 0.66], ["cinar", ...P(-12, 8), 0.7], ["cinar", ...P(4, 15), 0.62], ["cinar", ...P(14, 8), 0.75], ["cinar", ...P(-7, 18), 0.7]], yayDar: [-5, 8], bakis: { u: [Math.sin(PI - 0.16), Math.cos(PI - 0.16)], e: 0.07, d: 18.5 }, yuru: [...P(5, -10), ...P(4.6, -4)], icMalzeme: () => ahlatMalzeme(cep)
  };
  o.ziyaret = () => [
    { yol: [W(3, -15, 3), W(1, -11.5, 2.5)], bak: W(0, 0, 4.2), ad: "Emir Ali Kümbeti", yazi: "Ahlat'ın yuvarlak kümbetlerinden ayrılır: gövdesi karedir ve güneyi geniş bir kemerle bütünüyle açıktır. Kitabesi yoktur; 14. yüzyıla tarihlenir." },
    { yol: [W(-1.6, -9, 2.6), W(-1.2, -7.2, 2.7)], bak: W(0, -3.2, 3.5), ad: "Büyük kemer", yazi: "Kemerin dışını boncuk gibi dizilmiş küçük dişler dolanır. İki yanında köşeli geçmelerle işlenmiş birer taş levha, tepesinde küçük bir pencere vardır." },
    { yol: [W(4.6, -8.6, 2.2), W(6.4, -5.4, 1.75)], bak: W(3.2, KP.b, 1.6), ad: "Avlu kapısı", yazi: "Avluya doğudaki dar kapıdan girilir. Üstündeki üç dilimli kemer, iki yanda küçük konsollara oturur." },
    { yol: [W(4.6, KP.b, 1.6), W(3, KP.b, 1.35), W(1.4, KP.b, 1.6), W(0.2, -4.4, 1.7)], bak: W(0, 2.4, 1.9), ad: "Açık türbe odası", yazi: "İçeride taş kenarlı, üstü toprak ve çakıl kaplı mezar alanı vardır. Duvarların kemer içlerinde kızıl ve ak taş sıraları birbirini izler." },
    { yol: [W(1.3, -2.9, 1.65), W(1.7, -1.9, 1.65)], bak: W(-0.7, 1.6, 3.4), ad: "Kemerler ve kubbe", yazi: "Dört duvardaki sivri kemerler köşelerden kubbeye geçişi sağlar. Kubbeyi dışarıdan sekiz yüzlü taş külah örter." },
    { yol: [W(1.4, -4, 1.65), W(3, KP.b, 1.35), W(4.6, KP.b, 1.65), W(8.6, 3, 2.6), W(9.4, 9, 3.2)], bak: W(0, 0, 4.4), ad: "Pahlı köşeler", yazi: "Kare gövdenin köşeleri yukarı doğru üçgen biçiminde eğilir ve sekizgen kasnağa varır. Kasnağın dibinde ince dişli bir silme dolaşır." }
  ];
  o.insan = () => [[...P(4.7, -6.6), S.h(...P(4.7, -6.6)), P(0, 0), "dua", "hanim"], [...P(-4.4, -7.4), S.h(...P(-4.4, -7.4)), P(0, 0), "bagli", cep ? "ceketli" : "amca"]];
  o.yap = () => { govde(); kemer(); kasnak(); kulah(); ic(); avlu(); eskit(S, { ic: (x, y) => { const [a, b] = ab(x, y); return Math.abs(a) < 3.9 && Math.abs(b) < 7; }, dip: yk, L: [[g + E.D1, 0.5, 0.5], [g + E.D0 - 0.1, 0.9, 0.5], [g + AV.H1, 0.6, 0.35], [g + 1.3, 0.35, 0.2]], liken: 1.3 }); cevre(); };

  const lk = (z, c, k) => { const b = sec(R.pah, z); return c.map((v, i) => v + (b[i] - v) * Math.min(1, Math.max(0, k))); }, orgu = (M, H, U, K2, x = {}) => tasDuvar(Y("Tas"), M, H, U, { r, en: [0.42, 0.95], g: 0.005, dd: 0.013, derz: R.derz, kal: () => (r() - 0.5) * 0.012, renk: (j, z, u, h) => lk(z, kar(sec(K2, z), (0.94 + z() * 0.11) * (0.86 + 0.14 * yum(-0.1, 0.8, h))), Math.sin(u * 2.1 + j) * Math.sin(h * 1.7 + u) * 0.5 + (z() - 0.62) * 0.3), ...x });
  const yw = (h) => (h < E.H0 ? E.Y : E.Y - ((E.Y - E.Y * TN8) * (h - E.H0)) / (E.H1 - E.H0)), KM = kf(E.KW, E.KH, E.KY);
  /* ---------- Gövde ---------- */
  function govde() {
    const H = [-0.8, ...sirala(0, E.H0, 0.42), ...sirala(E.H0, E.H1, 0.4).slice(1)]; for (let k = 0; k < 4; k++) orgu(DM((k * PI) / 2, E.Y), H, (h) => [-yw(h), yw(h)], k === 2 ? R.tas : R.duvar, { delik: k === 2 ? [{ u0: -E.KW, u1: E.KW, alt: -2, ust: KM }, { u0: -0.17, u1: 0.17, alt: 4.35, ust: () => 4.72 }] : [] });
    // köşe pahları: tabanı sekizgenin kenarı, ucu karenin köşesi
    for (let k = 0; k < 4; k++) { const f = K.f0 + (k * PI) / 2 + PI / 4, uz = E.Y * TN8, dg = (E.Y - uz) * Math.SQRT2 / 2, n = [Math.sin(f), Math.cos(f)], t = [n[1], -n[0]], s = E.H1 - E.H0, cs = Math.hypot(dg, s), eg = dg / s; const M = (u, h, d = 0) => { const q = E.Y + (E.H1 - h) * eg + (d * s) / cs; return [C[0] + n[0] * q - t[0] * u, C[1] + n[1] * q - t[1] * u, g + h + (d * dg) / cs]; }; orgu(M, sirala(E.H0, E.H1, 0.36), (h) => { const w = (uz * (h - E.H0)) / s; return [-w, w]; }, R.pah, { en: [0.4, 0.75] }); }
    // sekizgenden kasnağa geri çekilen eğik taşlar
    for (let k = 0; k < 8; k++) { const M = DM((k * PI) / 4, 0), F = (t, h, d) => M(t * d * TN8, h, d), n = 5; for (let j = 0; j < 2; j++) for (let i = 0; i < n; i++) { const a = -1 + (2 * i) / n + 0.004, b = -1 + (2 * (i + 1)) / n - 0.004, h0 = E.H1 + (j * (E.D0 - 0.12 - E.H1)) / 2, h1 = E.H1 + ((j + 1) * (E.D0 - 0.12 - E.H1)) / 2 - 0.006, d0 = E.Y + 0.02 - j * 0.3, d1 = d0 - 0.3, u = r(); Y("Kaide").dort(F(a, h0, d0), F(b, h0, d0), F(b, h1, d1), F(a, h1, d1), [u, 0, u + 0.14, 0, u + 0.14, 0.09, u, 0.09], kar(sec(R.pah), 0.88 + r() * 0.2)); } }
    // tepe penceresi
    { const M = DM(PI, E.Y), L = [[-0.17, 4.35], [-0.17, 4.72], [0.17, 4.72], [0.17, 4.35], [-0.17, 4.35]]; yanlar("atTas", M, L, 0, -0.45, kar(R.tas[1], 0.7)); pano("atCam", M, L.slice(0, 4), -0.4); }
    for (const s of [-1, 1]) { const M = DM(PI, E.Y), x = s * 1.78, h = 3.98; K.panoD(M, x - 0.3, x + 0.3, h - 0.23, h + 0.23, PN.labirent, 0.014, oy(1.06), { bol: 1 }); profil(Y("Duz"), M, [[x + 0.32, h - 0.25], [x + 0.32, h + 0.25], [x - 0.32, h + 0.25], [x - 0.32, h - 0.25]], RLk(0.6), oy(0.95), { kapali: true }); }
  }
  /* ---------- Güney kemeri ---------- */
  const yoly = (w, H, n) => [[-w, 0], [-w, E.KY], ...kemerN(w, H, E.KY, n).slice(1, -1), [w, E.KY], [w, 0]];
  function kemer() {
    const M = DM(PI, E.Y), n = 38, p = kemerN(E.KW, E.KH, E.KY, n), q = kemerN(E.KW + 0.4, E.KH + 0.46, E.KY, n), kc = R.duvar; for (let i = 0; i < 19; i++) { const a = i * 2, b = a + 2, c = kar(sec(kc), 0.9 + r() * 0.14), F = (z, d = 0.016) => M(z[0], z[1], d); Y("Tas").dort(F(p[b]), F(q[b]), F(q[a]), F(p[a]), [0, 0, 0.1, 0, 0.1, 0.07, 0, 0.07].map((v, k) => v + ((i * 7) % 9) * 0.09), c); }
    // kemer altı ve ayak yanları
    const y = yoly(E.KW, E.KH, n), dr = E.Y - E.I; for (let i = 1; i < y.length; i++) { const [a, b] = [y[i - 1], y[i]], uz = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.max(1, Math.round(uz / 0.42)); for (let j = 0; j < k; j++) for (let m = 0; m < 2; m++) { const F = (t, d) => M(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, d), d0 = 0.016 - (dr * m) / 2, d1 = d0 - dr / 2, t0 = j / k, t1 = (j + 1) / k; Y("Tas").dort(F(t0, d0), F(t1, d0), F(t1, d1), F(t0, d1), [0, t0, 0, t1, 0.1, t1, 0.1, t0].map((v) => v * 0.4 + ((i + m) % 7) * 0.1), kar(sec(kc), 0.78 + r() * 0.16)); } }
    // üzengi silmesi
    for (const s of [-1, 1]) for (const [h, d] of [[E.KY - 0.12, 0.03], [E.KY - 0.05, 0.05]]) kutu("atDuz", M, s * (E.KW + 0.2), h, 0.46, 0.06, -0.02, d, kar(R.duvar[1], 0.95));
    // dizi dizi küçük boğumlar
    const B = [[E.KW + 0.52, 1.1], [E.KW + 0.52, E.KY], ...kemerN(E.KW + 0.52, E.KH + 0.6, E.KY, 60).reverse().slice(1, -1), [-E.KW - 0.52, E.KY], [-E.KW - 0.52, 1.1]], Z = [0]; let uz = 0; for (let k = 1; k < B.length; k++) Z.push((uz += Math.hypot(B[k][0] - B[k - 1][0], B[k][1] - B[k - 1][1]))); const m = 46; for (let k = 0; k < m; k++) { const s = ((k + 0.5) / m) * uz; let j = 1; while (j < B.length - 1 && Z[j] < s) j++; const l = Z[j] - Z[j - 1], t = (s - Z[j - 1]) / l, c = [B[j - 1][0] + (B[j][0] - B[j - 1][0]) * t, B[j - 1][1] + (B[j][1] - B[j - 1][1]) * t], tx = [(B[j][0] - B[j - 1][0]) / l, (B[j][1] - B[j - 1][1]) / l], nx = [-tx[1], tx[0]], e = (uz / m) * 0.47, z = kar(sec(R.pah), 0.85 + r() * 0.15);
      ag(Y("Duz"), (i, q) => { const f = -PI / 2 + (PI * i) / 6, v = -1 + q / 2, w = 0.085 * Math.sqrt(Math.max(0, 1 - 0.8 * v * v)), sk = 0.035 * v; return M(c[0] + tx[0] * v * e + nx[0] * (w * Math.sin(f) + sk), c[1] + tx[1] * v * e + nx[1] * (w * Math.sin(f) + sk), w * Math.cos(f)); }, 6, 4, z); }
    profil(Y("Duz"), M, B.map(([a, b]) => [a * 1.055, b > E.KY ? E.KY + (b - E.KY) * 1.045 : b]), RLk(0.9), kar(R.pah[1], 0.9));
  }
  /* ---------- Kasnak ve külah ---------- */
  function kasnak() {
    for (let k = 0; k < 8; k++) { const az = (k * PI) / 4, w = E.DR * TN8, M = DM(az, E.DR), c = R.kasnak; orgu(M, sirala(E.D0, E.D1, 0.41), () => [-w, w], c, { en: [0.42, 0.85] });
      for (const [h0, h1, d0, d1, q] of [[E.D0 - 0.14, E.D0 - 0.06, 0.1, 0.13, 0.9], [E.D0 - 0.06, E.D0, 0.13, 0.02, 1.05]]) Y("Duz").dort(M(-(E.DR + d0) * TN8, h0, d0), M((E.DR + d0) * TN8, h0, d0), M((E.DR + d1) * TN8, h1, d1), M(-(E.DR + d1) * TN8, h1, d1), [0, 0, 0.5, 0, 0.5, 0.03, 0, 0.03], kar(R.pah[1], q)); const n = cep ? 10 : 14; for (let i = 0; i < n; i++) kutu("atDuz", M, -w + (2 * w * (i + 0.5)) / n, E.D0, ((2 * w) / n) * 0.55, 0.09, -0.02, 0.06, kar(sec(R.pah), 0.9 + r() * 0.15));
      kutu("atDuz", M, 0, E.D0 + 0.09, 2 * w + 0.03, 0.05, -0.02, 0.045, R.kasnak[1]); }
  }
  function kulah() {
    const N = 11, eg = (t) => E.SAC * (1 - t), h = (t) => E.D1 + 0.09 + E.KUL * t; for (let k = 0; k < 8; k++) { const M = DM((k * PI) / 4, 0), F = (x, t, d = 0) => M(x * (eg(t) + d) * TN8, h(t) + d * 0.6, eg(t) + d); for (let j = 0; j < N; j++) { const t0 = j / N, t1 = (j + 1) / N, w = 2 * eg(t0) * TN8, n = Math.max(1, Math.round(w / 0.55)), kd = n > 1 ? (j % 2 ? 0.25 : -0.05) : 0; let a = -1; for (let i = 0; i < n; i++) { const b = i === n - 1 ? 1 : -1 + (2 * (i + 1 + kd)) / n, f = 0.007 / Math.max(0.2, w), u = r() * 0.8, v = r(); Y("Kaide").dort(F(a + f, t0 + 0.002, 0.02), F(b - f, t0 + 0.002, 0.02), F(b - f, t1 - 0.002, 0.006), F(a + f, t1 - 0.002, 0.006), [u, v, u + (w * (b - a)) / 8, v, u + (w * (b - a)) / 8, v + 0.09, u, v + 0.09], kar(sec(R.kulah), 0.84 + r() * 0.24)); a = b; } }
      Y("Duz").dort(F(-1, 0, -0.012), F(1, 0, -0.012), F(0, 1, 0), F(0, 1, 0), [0, 0, 0.5, 0, 0.25, 0.8, 0.25, 0.8], kar(R.kulah[3], 0.55)); const L = E.SAC + 0.03, D = DM((k * PI) / 4, 0); Y("Duz").dort(D(-L * TN8, E.D1 - 0.02, L), D(L * TN8, E.D1 - 0.02, L), D(L * TN8, E.D1 + 0.1, L), D(-L * TN8, E.D1 + 0.1, L), [0, 0, 0.5, 0, 0.5, 0.03, 0, 0.03], kar(R.kulah[1], 0.95)); const z = E.DR; Y("Duz").dort(D(-z * TN8, E.D1 - 0.08, z), D(z * TN8, E.D1 - 0.08, z), D(L * TN8, E.D1 - 0.02, L), D(-L * TN8, E.D1 - 0.02, L), [0, 0, 0.5, 0, 0.5, 0.05, 0, 0.05], kar(R.kulah[1], 0.6));
      const n2 = cep ? 3 : 5; for (let j = 0; j < n2; j++) cubuk(S, "atKaide", F(1, j / n2, 0.012), F(1, (j + 1) / n2, 0.012), 0.035, kar(sec(R.kulah), 0.95), 5); }
    const T = g + E.D1 + 0.09 + E.KUL; S.torna("atDuz", C, [[0.17, T - 0.2], [0.13, T - 0.02], [0.11, T + 0.05], [0.17, T + 0.1], [0.18, T + 0.18], [0.11, T + 0.25], [0.1, T + 0.29], [0.15, T + 0.34], [0.14, T + 0.42], [0.06, T + 0.49], [0.004, T + 0.51]], cep ? 10 : 16, kar(R.kasnak[1], 0.95));
  }
  /* ---------- Türbe odası ---------- */
  function ic() {
    const I = E.I, SY = 1.5, HK = 2.45, kv = kf(I, HK, SY), Rk = kar(R.derz, 0.62); for (let k = 0; k < 4; k++) { const D = DM((k * PI) / 2, I), M = (u, h, d = 0) => D(-u, h, -d); tasDuvar(Y("Tas"), M, [-0.05, ...sirala(0, SY + HK, 0.33).slice(1)], () => [-I, I], { r, en: [0.36, 0.8], g: 0.005, dd: 0.011, derz: Rk, delik: k === 2 ? [{ u0: -E.KW, u1: E.KW, alt: -1, ust: KM }] : [], renk: (j, z, u, h) => { const t = z(); return h < 1.95 ? kar(R.ic[t < 0.5 ? 0 : t < 0.8 ? 5 : 1], 0.84 + z() * 0.24) : j % 3 === 1 ? kar(sec(R.akS, z), 0.62 + t * 0.16) : kar(sec(R.alS, z), 0.62 + t * 0.25); } });
      const y = [[I - 0.02, SY], ...kemerN(I - 0.02, HK, SY, 30).reverse().slice(1, -1), [-I + 0.02, SY]]; profil(Y("Duz"), M, y, [[0, 0, 0.6], [0.0, 0.1, 0.95], [0.2, 0.1, 1.0], [0.2, 0, 0.6]].map(([a, d, t]) => [a - 0.1, d, t]), kar(R.ic[2], 0.95));
      if (k !== 2) for (const x of k ? [0] : [-0.95, 0.95]) { const w = 0.14, f = kf(w, 0.17, 1.62, x); ag(Y("Duz"), (i, j) => { const u = x - w + (2 * w * i) / 8; return M(u, 1.42 + ((f(u) - 1.42) * j) / 3, 0.006); }, 8, 3, kar(R.ic[3], 0.35)); profil(Y("Duz"), M, [[x + w + 0.02, 1.4], [x + w + 0.02, 1.62], ...kemerN(w + 0.02, 0.19, 1.62, 10, x).reverse().slice(1, -1), [x - w - 0.02, 1.62], [x - w - 0.02, 1.4]], RLk(0.7), R.ic[2]); } }
    // köşe geçişleri ve kubbe: içeriden görünen örgü
    const at = (f, q, h) => [C[0] + Math.sin(K.f0 + f) * q, C[1] + Math.cos(K.f0 + f) * q, g + h], R1 = 2.34, n = 64, dort = (p, q, s, t, c) => { const u = r(), v = r(); Y("Tas").dort(q, p, t, s, [u, v, u + 0.09, v, u + 0.09, v + 0.08, u, v + 0.08], c); };
    const ge = (f, t) => { const m = ((f + PI / 4) % (PI / 2) + PI / 2) % (PI / 2) - PI / 4, q0 = I / Math.cos(m), h0 = kv(Math.max(-I, Math.min(I, I * Math.tan(m)))); return at(f, R1 + (q0 - R1) * (1 - t) ** 0.8, h0 + (E.KZ - h0) * t); }; for (let j = 0; j < 7; j++) for (let i = 0; i < n; i++) { const a = (i / n) * 2 * PI, b = ((i + 1) / n) * 2 * PI; dort(ge(a, j / 7), ge(b, j / 7), ge(b, (j + 1) / 7), ge(a, (j + 1) / 7), kar(R.ic[r() < 0.5 ? 0 : 5], 0.82 + r() * 0.16)); }
    for (let j = 0; j < 9; j++) { const e = (t) => [R1 * Math.cos((t * PI) / 2), E.KZ + E.KB * Math.sin((t * PI) / 2)], [q0, h0] = e(j / 9), [q1, h1] = e((j + 1) / 9), m = Math.max(8, Math.round((2 * PI * q0) / 0.42)); for (let i = 0; i < m; i++) { const a = ((i + j * 0.4) / m) * 2 * PI, b = a + (2 * PI) / m; dort(at(a, q0, h0), at(b, q0, h0), at(b, Math.max(0.01, q1), h1), at(a, Math.max(0.01, q1), h1), kar(R.ic[r() < 0.5 ? 0 : 5], 0.8 + r() * 0.2)); } }
    // zemin: döşeme ve çakıllı mezar alanı
    const mz = (a, b) => Math.abs(a) < 0.86 && b > -1.7 && b < 1.95, gd = R.kaide; { const s = 0.62; for (let a = -I; a < I - 0.05; a += s) for (let b = -E.Y; b < I - 0.05; b += s) { const p = Math.min(I, a + s), q = Math.min(I, b + s); if (mz((a + p) / 2, (b + q) / 2)) continue; const f = 0.006; Y("Kaide").dort(G(a + f, b + f, 0.04), G(p - f, b + f, 0.04), G(p - f, q - f, 0.04), G(a + f, q - f, 0.04), [a / 4, b / 4, p / 4, b / 4, p / 4, q / 4, a / 4, q / 4], kar(sec(gd), 0.86 + r() * 0.16)); } }
    for (let i = 0; i < 9; i++) for (let j = 0; j < 19; j++) { const a = -0.98 + i * 0.218, b = -1.85 + j * 0.206, z = (x, y) => 0.055 + 0.018 * Math.sin(x * 5 + y * 3) + 0.012 * Math.sin(y * 11 + x * 7), c = kar([0.42, 0.33, 0.21], 0.85 + r() * 0.2), p = a + 0.218, q = b + 0.206; Y("Kaide").dort(G(a, b, z(a, b)), G(p, b, z(p, b)), G(p, q, z(p, q)), G(a, q, z(a, q)), [a, b, p, b, p, q, a, q], c); }
    const ks = (a, b, l, w, h, yon) => S.kutu("atKaide", P(a, b), yon ? [Math.sin(K.f0), Math.cos(K.f0)] : [Math.cos(K.f0), -Math.sin(K.f0)], yk - 0.1, l, w, 0.1 + h, kar(sec(R.pah), 0.88 + r() * 0.16)); for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) ks(s * 0.98, -1.4 + i * 0.95, 0.93, 0.12, 0.13, true); for (let i = 0; i < 4; i++) ks(s * 1.0, -1.35 + i * 0.9, 0.1, 0.17, 0.27, true); } ks(0, 2.0, 2.05, 0.12, 0.2, false); for (const s of [-1, 1]) ks(s * 0.7, 1.99, 0.17, 0.13, 0.32, false);
    K.otlar(26, (z) => { const a = (z() * 2 - 1) * 0.8, b = -1.7 + z() * 1.6; return P(a, b); }, { boy: [0.06, 0.13], d: 4 });
  }
  /* ---------- Avlu ---------- */
  function avlu() {

    // sırtı kuzey güney uzanan beşik kapaklı duvar parçası
    const blok = (s, b0, b1, H, delik = null) => { const a0 = s * AV.a - AV.w / 2, a1 = s * AV.a + AV.w / 2, hs = [-0.6, ...sirala(0, H, 0.4)], bm = (b0 + b1) / 2, l = (b0 - b1) / 2, dg = (u, h, d = 0) => W(a1 + d, bm + u, h), bt = (u, h, d = 0) => W(a0 - d, bm - u, h), gn = (u, h, d = 0) => W((a0 + a1) / 2 + u, b1 - d, h), kz = (u, h, d = 0) => W((a0 + a1) / 2 - u, b0 + d, h), dl = (t) => (delik ? [{ u0: t * (delik.b - bm) - delik.w, u1: t * (delik.b - bm) + delik.w, alt: -1, ust: () => delik.h }] : []);
      orgu(dg, hs, () => [-l, l], R.tas, { delik: dl(1) }); orgu(bt, hs, () => [-l, l], R.tas, { delik: dl(-1) }); orgu(gn, hs, () => [-AV.w / 2, AV.w / 2], R.tas); orgu(kz, hs, () => [-AV.w / 2, AV.w / 2], R.tas);
      const e = AV.w / 2 + 0.09, am = (a0 + a1) / 2, hh = 0.14, sr = 0.62, F = (x, b, h) => W(am + x, b, H + h), z0 = b1 - 0.07, z1 = b0 + (b0 > -E.Y - 0.1 ? 0 : 0.02), n = 2, c = () => kar(sec(R.pah), 0.88 + r() * 0.2); for (let i = 0; i < n; i++) { const p = z0 + ((z1 - z0) * i) / n, q = z0 + ((z1 - z0) * (i + 1)) / n - 0.006; for (let j = 0; j < 2; j++) { const x0 = e * (1 - j / 2), x1 = e * (1 - (j + 1) / 2) + (j ? 0 : 0.004), h0 = hh + (sr * j) / 2, h1 = hh + (sr * (j + 1)) / 2; const u = r(); Y("Kaide").dort(F(x0, p, h0), F(x0, q, h0), F(x1, q, h1), F(x1, p, h1), [u, 0, u + 0.2, 0, u + 0.2, 0.09, u, 0.09], c()); Y("Kaide").dort(F(-x0, q, h0), F(-x0, p, h0), F(-x1, p, h1), F(-x1, q, h1), [u, 0, u + 0.2, 0, u + 0.2, 0.09, u, 0.09], c()); } Y("Kaide").dort(F(e, p, 0), F(e, q, 0), F(e, q, hh), F(e, p, hh), [0, 0, 0.2, 0, 0.2, 0.03, 0, 0.03], kar(R.pah[1], 0.85)); Y("Kaide").dort(F(-e, q, 0), F(-e, p, 0), F(-e, p, hh), F(-e, q, hh), [0, 0, 0.2, 0, 0.2, 0.03, 0, 0.03], kar(R.pah[1], 0.85)); }
      for (const [b, t] of [[z0, 1], [z1, -1]]) { const x = (v) => t * v, g0 = kar(sec(R.tas), 0.95); Y("Kaide").dort(F(x(-e), b, 0), F(x(e), b, 0), F(x(e), b, hh), F(x(-e), b, hh), [0, 0, 0.2, 0, 0.2, 0.03, 0, 0.03], g0); Y("Kaide").dort(F(x(-e), b, hh), F(x(e), b, hh), F(0, b, hh + sr), F(0, b, hh + sr), [0, 0, 0.2, 0, 0.1, 0.15, 0.1, 0.15], g0); }
      return dg; };
    const DG = blok(1, -E.Y, AV.b1, AV.H1, KP); blok(-1, -E.Y, AV.b1, AV.H1); for (const s of [-1, 1]) blok(s, AV.b1, AV.b2, AV.H2);
    // doğu kapısı: söveler, lento, üç dilimli kemer
    { const bm = (-E.Y + AV.b1) / 2, x = KP.b - bm, w = KP.w, M = (u, h, d = 0) => DG(x + u, h, d), L = [[-w, 0], [-w, KP.h], [w, KP.h], [w, 0]]; yanlar("atTas", M, L, 0, -AV.w, kar(R.tas[1], 0.72)); Y("Kaide").dort(M(-w, 0.03, 0.2), M(w, 0.03, 0.2), M(w, 0.03, -AV.w - 0.1), M(-w, 0.03, -AV.w - 0.1), [0, 0, 0.2, 0, 0.2, 0.2, 0, 0.2], R.kaide[2]);
      const c = kar(R.duvar[0], 0.98); kutu("atTas", M, 0, KP.h, 1.05, 0.3, -0.05, 0.035, R.tas[2]); const uc = [[0.58, 1.5], [0.6, 1.72], [0.55, 1.9], [0.43, 2.0], [0.3, 2.02], [0.28, 2.12], [0.2, 2.24], [0.1, 2.33], [0, 2.42]], yol = [...uc, ...uc.slice(0, -1).reverse().map(([a, b]) => [-a, b])]; profil(Y("Duz"), M, yol, [[-0.09, 0, 0.6], [-0.08, 0.05, 0.95], [0.03, 0.06, 1.05], [0.04, 0.025, 0.8]], c); profil(Y("Duz"), M, yol.map(([a, b]) => [a * 1.17, 1.5 + (b - 1.5) * 1.13]), RLk(1.4), kar(R.pah[0], 0.95)); ag(Y("Duz"), (i, j) => { const u = -0.24 + 0.06 * i, t = 2.3 - 1.35 * Math.abs(u); return M(u, 1.98 + (t - 1.98) * (j / 2), 0.006); }, 8, 2, kar(R.tas[3], 0.5)); kutu("atDuz", M, 0, 1.83, 0.42, 0.15, -0.02, 0.012, kar(R.pah[2], 1));
      for (const s of [-1, 1]) { kutu("atDuz", M, s * 0.6, 1.4, 0.26, 0.09, 0, 0.11, c); kutu("atDuz", M, s * 0.6, 1.32, 0.2, 0.08, 0, 0.07, kar(c, 0.9)); kutu("atTas", M, s * 0.6, 0, 0.16, 1.32, -0.02, 0.02, R.tas[4]); } }
    // öndeki alçak duvar: iki yana eğimli geniş kapak taşları
    K.duvarci(P(-3.42, AV.b2 - 0.28), P(3.42, AV.b2 - 0.28), { H: AV.HO - 0.42, en: 0.62, K: R.tas, egik: 0.42, tas: [0.6, 1.1] });
    K.doseme([[-AV.a + 0.3, AV.a - 0.3, AV.b2 + 0.05, -E.Y]], { K: R.kaide, k: 0.92 }); K.doseme([[AV.a + 0.5, AV.a + 2.4, -7, 3]], { K: R.kaide, k: 0.95 });
    // yandaki mezarlık duvarları, taş levha ve alçak demir kapı
    const D = { H: 0.62, en: 0.36, K: R.kaide, kapak: 0.12, tas: [0.6, 1.0] }; K.duvarci(P(-14, AV.b2 - 1.9), P(-3.5, AV.b2 - 0.35), D); K.duvarci(P(6.4, AV.b2 - 0.3), P(16, AV.b2 + 1.8), D); { const c = P(6.1, AV.b2 - 0.35), u = [Math.cos(K.f0), -Math.sin(K.f0)]; S.kutu("atKaide", c, u, yk - 0.2, 0.52, 0.42, 1.3, R.pah[1]); S.kutu("atKaide", c, u, yk + 1.1, 0.6, 0.5, 0.09, R.pah[2]); kutu("atKara", (x, h, d = 0) => W(6.1 + x, AV.b2 - 0.56 - d, h), 0, 0.72, 0.36, 0.28, 0, 0.012, [0.09, 0.09, 0.1]); }
    const F = (x, h) => W(x, AV.b2 - 0.35, h), ck = [0.03, 0.03, 0.032]; for (const [x0, x1] of [[3.55, 4.65], [4.72, 5.8]]) { for (const h of [0.12, 0.72]) cubuk(S, "atDemir", F(x0, h), F(x1, h), 0.018, ck, 6); for (let i = 0; i <= 8; i++) cubuk(S, "atDemir", F(x0 + ((x1 - x0) * i) / 8, 0.05), F(x0 + ((x1 - x0) * i) / 8, 0.74), i % 8 ? 0.009 : 0.022, ck, 5); }
  }
  function cevre() {
    const bos = (a, b) => (Math.abs(a) > E.Y + 0.3 || b > E.Y + 0.3) && !(a > 3 && a < 6 && b < 3.4) && b > AV.b2 + 0.9 && !(Math.abs(a) < 3.6 && b < 0); K.otlar(5200, (z) => { const a = -20 + z() * 40, b = -5 + z() * 28; return bos(a, b) ? P(a, b) : null; }, { boy: [0.18, 0.5], d: 3 });
    const kb = (189 * PI) / 180; for (let i = 0; i < 16; i++) { const a = -18 + r() * 34, b = 5 + r() * 15; K.mezarTasi(...P(a, b), kb + PI / 2 + (r() - 0.5) * 0.4, 0.3 + r() * 0.5, { sus: null }); }
  }
  return o;
}
