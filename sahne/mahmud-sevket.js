// MAHMUD ŞEVKET PAŞA TÜRBESİ (Şişli, Hürriyet Tepesi, 1913, Mimar Kemaleddin): yüksek zeminli, yanları açık, kubbeli mermer türbe.
// Dayanak: Commons'taki tek serbest fotoğraf (Hbasak, CC BY-SA 3.0). Kamera fotoğrafa oturtularak çözüldü; ölçek haritadaki 9,5 x 6,6 m sınırdan.
// K(a, b): a sütunlu ön yüze doğru (güneydoğu, anıt yönü), b fotoğrafın çekildiği basamaklı yüze doğru (batı-güneybatı); h zeminden metre.
import { rasgele } from "./dokular.js";
import { yum } from "./bursa-ortak.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { arac, kar } from "./burmali-minare-ortak.js";
import { cubuk } from "./hudayi.js";
import { dikis } from "./tahir-zuhre-orgu.js";
import { kemerTas, yayF, yayN } from "./cimcime-ortak.js";
import { ayikla, katman, dortgen, otlar, T_ } from "./fatma-hanim-ortak.js";
import { msMalzeme } from "./mahmud-sevket-doku.js";

const PI = Math.PI, C = 2.1, E = 2.58, I = 1.62, HP = 0.31, HD = 2.01, HS = 4.94, W = 1.55, HA = 5.5, HK = 1.68, RD = 2.3, HR = 8.9, HDK = 2.62, AP = 2.1;
const MER = T_(["#f2f3f1", "#e8eae8", "#f7f7f4", "#dfe2e0", "#ecebe6"]), ESK = T_(["#fbf7ec", "#f4efe2", "#fdfaf1", "#eee8da", "#f8f3e6"]), DERZ = T_(["#c3bfb1"])[0], IC = 0.4, SUT = T_(["#f0eee9"])[0], DEMIR = T_(["#d9d9d4"])[0];
// Köşeler yukarı doğru basamak basamak kesilir: [üst kot, köşe payı]
const KAT = [[HS, 0.02], [5.48, 0.02], [6.42, 0.16], [6.95, 0.42], [7.47, 0.7], [7.98, 0.98]];
export function mahmudSevket(S) {
  const O = [0.27, -0.64], U = [0.3907, -0.9205], V = [-0.9205, -0.3907], K = (a, b) => [O[0] + a * U[0] + b * V[0], O[1] + a * U[1] + b * V[1]], ab = (x, y) => { const X = x - O[0], Z = y - O[1]; return [X * U[0] + Z * U[1], X * V[0] + Z * V[1]]; };
  const g = S.ham(...O) + 0.04, r = rasgele(1913), ar = (t, p) => arac(S, { K, U, g, r, n: { tas: t, silme: t, demir: "msDem", ahsap: "msDem" }, pal: p, koyu: p, derz: DERZ, sira: 0.33 }), P = ar("msEski", ESK), P2 = ar("msMer", MER), { cep, Y, sec, w, dk, DZ, kutK, orgu, yan, levha, yuzN, cerc } = P;
  // Basamaklı yüzde taş kaide pay bırakır; kenarları b- yönünde ayna çevirir (katman saat yönünün tersini ister)
  const VV = (a0, b0) => (x, y, h) => w(a0 + x, b0 - y, h), BAS = 5, bb = (i) => 2.2 - (1.21 * i) / (BAS - 1), hh = (i) => HP + ((HD - HP) * (i + 1)) / BAS;
  const kot = (a, b) => { const x = Math.abs(b); if (a > -E && a < E && x < E && !(b > 0.99 && a > -1.82 && a < 1.45)) return HD; if (b > 0.99 && b < 2.2 && a > -1.82 && a < 1.45) { for (let i = BAS - 1; i >= 0; i--) if (b <= bb(i) + 1e-6) return hh(i); } if ((a > -5.1 && a < 3.7 && x < 2.45) || (a > -4.2 && a < 2.77 && x < 3.25)) return HP; if ((a > -5.4 && a < 4 && x < 2.76) || (a > -4.5 && a < 3.08 && x < 3.56)) return HP / 2; return 0; };
  let kat = g; const AN = [20, -47];
  const o = {
    g, K, ab, merkez: O, yari: 7, on: [V[0], V[1]], tepe: 13.2, vakit: "ogle", duz: [12, 30], T: (a, b) => K(a, b),
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, Math.abs(a) - 8), Math.max(0, Math.abs(b) - 9)); return d > 14 ? h : g + (h - g) * yum(0, 14, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y), A = Math.abs(a), Bb = Math.abs(b); kat = g + kot(a, b); if (Math.hypot(x - AN[0], y - AN[1]) < 9) return false; if (Bb < 3.2 && A < 3.7 || a < 0 && a > -4.9 && Bb < 2.3) { if (b > 0.95 && b < 3.7 && a > -1.3 && a < 1.3) return true; if (kat - g > 1.9 && A < 2.4 && Bb < 1.5) { for (const [m, e] of [[-0.1, 0.85], [-1.7, 0.75], [1.4, 0.65]]) if (Math.abs(a - m) < e && b < 1.05 && b > -1.6) return false; return true; } return false; } return true; },
    get icKat() { return kat; }, dolu: [dk(-5.4, 4, -3.6, 3.6)], sil: (b) => Math.hypot(b.m[0] - O[0], b.m[1] - O[1]) < 7, alan: [["toprak", dk(-13, 15, -13, 14)], ["cim", dk(-26, 24, -24, 24)], ["toprak", dk(-13, 15, -13, 14)], ["cim", dk(-13, 15, -13, 14)], ["kaldirimZ", dk(4, 26, -1.6, 4.4)]], engeller: [],
    agac: [["servi", -6.6, 1.2, 1.05], ["servi", -9.5, 2.6, 1.0], ["servi", 5, -3.4, 1.5], ["servi", 6.6, -4.6, 1.55], ["servi", -8.5, -4.4, 1.0], ["cam", -13, 5, 1.0], ["cam", 1.5, -13, 0.9], ["servi", -4, -16, 1.2], ["servi", -15, -9, 1.25], ["cam", 13, -9, 1.0], ["servi", 12, -6, 0.9]].map(([t, a, b, k]) => [t, ...K(a, b), k]),
    yayDar: [-14, 12], bakis: { u: [K(0.35, 0.94)[0] - O[0], K(0.35, 0.94)[1] - O[1]], e: 0.06, d: 17 }, hedefKay: [0, 0], yuru: [...K(9, 7.5), ...K(1.2, 6)], icMalzeme: () => msMalzeme(cep)
  };
  o.ziyaret = () => [
    { yol: [w(17, 1.2, 1.65), w(9, 4.2, 1.65), w(4.6, 8.6, 1.65)], bak: w(0, 0, 4.4), ad: "Mahmud Şevket Paşa Türbesi", yazi: "Türbe, Hürriyet Tepesi'nde, Abide-i Hürriyet anıtının kuzeybatısındadır. Mimar Kemaleddin'in eseridir ve 1913 yılında yapılmıştır. Yanları açık, üstü kubbeli bir mermer yapıdır." },
    { yol: [w(0.6, 6.4, 1.65), w(0, 4.2, 1.65)], bak: w(-0.1, 0.6, 2.9), ad: "Mermer basamaklar", yazi: "Zemin yerden epeyce yüksektir; altında mezar odası bulunur. Basamakların iki yanında, başlıkları küçük kubbe biçiminde mermer babalar durur." },
    { yol: [w(0.5, 3, 1.95), w(0.85, 2.15, hh(0) + 1.65)], bak: w(-0.3, 0, 2.95), ad: "Mermer sandukalar", yazi: "İçeride üç mermer sanduka vardır; ortadaki Mahmud Şevket Paşa'nındır. Baş taşındaki satırlar fotoğraftan okunamadığı için modelde yazı yerine boş çerçeve bırakıldı." },
    { yol: [w(0, 4.4, 1.65), w(4.6, 5.4, 1.65), w(7.6, 3.4, 1.65)], bak: w(0, 0, 4), ad: "Sütunlar ve kemerler", yazi: "Kubbeyi önde iki sütun, arkada iki taş ayak taşır; aralarını dört sivri kemer bağlar. Bu yüzün önü ile arkadaki yarım sekizgen çıkma fotoğrafta tam görünmediği için sade bırakıldı." }
  ];
  o.insan = () => [[...K(-5.5, 6.5), S.h(...K(-5.5, 6.5)), K(0, 0), "bagli", "amca"]];
  o.yap = () => { zemin(); for (const b of [-C, C]) { ayak(-C, b); sutun(C, b); } ust(); kubbe(); apsis(); babalar(); sandukalar(); gergi(); anit(); cevre(); ayikla(S, o, (x, y) => { const [a, b] = ab(x, y); return (a < -18 || a > 14 || b < -18 || b > 16) && Math.hypot(x - AN[0], y - AN[1]) > 27; }); };

  function zemin() {
    // Parke avlu, iki alçak basamak, yüksek döşeme, beş basamaklı merdiven
    Y("msPar").dort(w(-9, 13, 0.012), w(14, 13, 0.012), w(14, 3.4, 0.012), w(-9, 3.4, 0.012), [0, 0, 5.75, 0, 5.75, 2.4, 0, 2.4], ESK[0]); Y("msPar").dort(w(3.9, 3.4, 0.012), w(11, 3.4, 0.012), w(11, -1.4, 0.012), w(3.9, -1.4, 0.012), [0, 0, 1.78, 0, 1.78, 1.2, 0, 1.2], ESK[0]);
    const blokla = (a0, a1, b0, b1, h0, h1, k = 1) => { const bo = a1 - a0 > b1 - b0, L = bo ? a1 - a0 : b1 - b0, n = Math.max(1, Math.round(L / 1.35)); for (let i = 0; i < n; i++) { const s = (i + 0.5) / n, c = kar(sec(MER), k * (0.94 + r() * 0.08)), z = L / n - 0.008; bo ? kutK("msMer", a0 + L * s, (b0 + b1) / 2, h0, z, b1 - b0, h1 - h0, c) : kutK("msMer", (a0 + a1) / 2, b0 + L * s, h0, a1 - a0, z, h1 - h0, c); } };
    for (const [d, h0, h1, k] of [[0.31, -0.2, HP / 2, 0.78], [0, HP / 2, HP, 0.84]]) { blokla(-4.2 - d, 2.77 + d, 2.4, 3.25 + d, h0, h1, k); blokla(-4.2 - d, 2.77 + d, -3.25 - d, -2.4, h0, h1, k); blokla(2.6, 3.7 + d, -2.45 - d, 2.4 + d, h0, h1 - 0.003, k); blokla(-5.1 - d, -4.0, -2.45 - d, 2.45 + d, h0, h1 - 0.003, k); kutK("msMer", -0.7, 0, h0, 6.8, 4.9, h1 - h0 - 0.02, kar(MER[1], k)); }
    // Yüksek zeminin gövdesi: basamakların oturduğu boşluk dışında dolu
    const dv = (p, q) => { const M = DZ(p, q); P2.orgu(M, [HP, HD - 0.1], () => [-M.l / 2, M.l / 2], [], { p: MER, kirli: 0.1, en: [0.9, 1.6] }); P.yuzN("msMer", M, [[-M.l / 2, HD - 0.1], [M.l / 2, HD - 0.1], [M.l / 2, HD], [-M.l / 2, HD]], 0.03, 0.25, MER[2]); Y("msMer").dort(M(-M.l / 2, HD - 0.1, 0.03), M(M.l / 2, HD - 0.1, 0.03), M(M.l / 2, HD - 0.1, 0), M(-M.l / 2, HD - 0.1, 0), [0, 0, 1, 0, 1, 0.01, 0, 0.01], kar(MER[0], 0.6)); };
    dv([E, E], [E, -E]); dv([E, -E], [-E, -E]); dv([-E, E], [-1.82, E]); dv([1.45, E], [E, E]); for (const [a, s] of [[-1.82, 1], [1.45, -1]]) kutK("msMer", a - s * 0.03, 1.8, HP, 0.06, 1.55, HD - HP, MER[1]);
    // Döşeme levhaları
    for (const [a0, a1, b0, b1] of [[-E, E, -E, 0.99], [-E, -1.82, 0.99, E], [1.45, E, 0.99, E]]) { const n = Math.max(1, Math.round((a1 - a0) / 1.1)), m = Math.max(1, Math.round((b1 - b0) / 0.72)); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const e = (a1 - a0) / n, f = (b1 - b0) / m; kutK("msMer", a0 + (i + 0.5) * e, b0 + (j + 0.5) * f, HD - 0.1, e - 0.006, f - 0.006, 0.1, kar(sec(MER), 0.92 + r() * 0.08)); } }
    for (let i = 0; i < BAS; i++) { const b1 = bb(i), h1 = hh(i), L = 3.27, k = [0, 0.27 + r() * 0.12, 0.6 + r() * 0.12, 1]; for (let j = 0; j < 3; j++) { const c = kar(sec(MER), 0.92 + r() * 0.1), a0 = -1.82 + L * k[j], a1 = -1.82 + L * k[j + 1]; kutK("msMer", (a0 + a1) / 2, (b1 + 0.6) / 2, h1 - 0.345, a1 - a0 - 0.005, b1 - 0.6, 0.345, c); } kutK("msMer", -0.185, b1 - 0.004, h1 - 0.345, L, 0.018, 0.012, kar(MER[3], 0.42)); if (!cep) Y("vKir").dort(w(-1.82, b1 + 0.004, h1 - 0.34), w(1.45, b1 + 0.004, h1 - 0.34), w(1.45, b1 + 0.004, h1), w(-1.82, b1 + 0.004, h1), [0.13 * i, 0, 0.13 * i + 1.6, 0, 0.13 * i + 1.6, 1, 0.13 * i, 1], ESK[0]); }
    for (const [a, b] of [[-0.75, 2.78], [0.55, 2.8]]) S.torna("msMer", K(a, b), [[0.34, g + HP + 0.004], [0.01, g + HP + 0.005]], 24, kar(MER[3], 0.72));
  }
  const orguKutu = (a0, a1, b0, b1, H, o2 = {}, og = orgu) => { for (const [p, q] of [[[a0, b1], [a1, b1]], [[a1, b1], [a1, b0]], [[a1, b0], [a0, b0]], [[a0, b0], [a0, b1]]]) { const M = DZ(p, q); og(M, H, () => [-M.l / 2, M.l / 2], [], { kirli: 0.08, iz: 0.1, en: [0.5, 1.1], ...o2 }); } };
  // Kare kesitli silme: L [[kot, yarı ek, ton]..]
  const kareSil = (ad, a, b, x, y, L, c) => katman(Y(ad), VV(a, b), L.map(([h, d, t]) => [h, dortgen(x + d, y + d), t]), c, { ust: true });
  function ayak(a, b) {
    const s = Math.sign(b), x = (E - 1.48) / 2, y = (E - 1.6) / 2, ca = -(E + 1.48) / 2, cb = (s * (E + 1.6)) / 2;
    kareSil("msMer", ca, cb, x, y, [[2.2, 0.1, 0.96], [2.24, 0.1, 0.96], [2.3, 0.1, 1.04], [2.36, 0.06, 1.0], [2.42, 0.01, 0.86]], MER[0]); orguKutu(ca - x - 0.1, ca + x + 0.1, cb - y - 0.1, cb + y + 0.1, [HP, 0.9, 1.5, 2.2], { en: [0.7, 1.2] }, P2.orgu); orguKutu(ca - x, ca + x, cb - y, cb + y, [2.4, 4.36]); if (!cep) for (const [M, L] of [[DZ([ca - x, cb + y], [ca + x, cb + y]), x], [DZ([ca + x, cb + y], [ca + x, cb - y]), y], [DZ([ca + x, cb - y], [ca - x, cb - y]), x]]) levha("vKir", M, -L, L, 3.1, 4.36, 0.008, ESK[0], [0.1 + L, 0, 0.45 + L, 1]);
    kareSil("msEski", ca, cb, x, y, [[4.36, 0], [4.37, 0.03, 0.8], [4.42, 0.03, 1.04], [4.43, 0.012, 0.9]], ESK[2]); for (const [p, q] of [[[ca - x, cb + y], [ca + x, cb + y]], [[ca + x, cb + y], [ca + x, cb - y]], [[ca + x, cb - y], [ca - x, cb - y]], [[ca - x, cb - y], [ca - x, cb + y]]]) { const M = DZ(p, q); levha("msBant", M, -M.l / 2, M.l / 2, 4.43, 4.86, 0.012, ESK[2], [0, 0, M.l / 0.86, 1]); } kareSil("msEski", ca, cb, x, y, [[4.86, 0.012], [4.87, 0.035, 0.8], [4.93, 0.035, 1.05], [HS, 0, 0.9]], ESK[2]);
  }
  function sutun(a, b) {
    const p = K(a, b), n = cep ? 20 : 36, T = (ad, L, c, k = 1) => S.torna(ad, p, L.map(([q, h]) => [q, g + h]), n, c, 1.4 * k), R = 0.385;
    kareSil("msMer", a, b, 0.5, 0.5, [[HP, 0.02], [1.96, 0.02, 0.97], [2.03, -0.02, 1.02]], MER[1]); T("msMer", [[0.66, 1.62], [0.65, 1.9], [0.6, 2.12], [0.555, 2.24]], MER[0]); T("msMer", [[0.55, 2.23], [0.6, 2.27], [0.615, 2.33], [0.59, 2.4], [0.53, 2.44], [0.5, 2.46], [0.47, 2.52], [0.46, 2.56], [0.44, 2.6], [0.4, 2.61]], MER[2]); T("msSut", [[R, 2.6], [R * 1.005, 3.4], [R * 0.985, 4.23]], SUT);
    // Başlık: bilezik, sarkıt dizisi, köşeli tabla
    T("msEski", [[R, 4.22], [R + 0.04, 4.24], [R + 0.045, 4.28], [R + 0.01, 4.31], [R + 0.02, 4.42], [R + 0.09, 4.6]], ESK[0]); const m = 16; for (const [q0, h0, h1, d] of [[R + 0.02, 4.38, 4.56, 0.075], [R + 0.07, 4.5, 4.66, 0.085]]) for (let i = 0; i < m; i++) { const t = ((i + (d > 0.08 ? 0.5 : 0)) / m) * 2 * PI, z = PI / m, u = (f, q, h) => [p[0] + Math.cos(f) * q, p[1] + Math.sin(f) * q, g + h], c = kar(ESK[0], 0.98); const A = u(t, q0 + d * 0.35, h0), B1 = u(t - z, q0 + d, h1), B2 = u(t + z, q0 + d, h1), D1 = u(t - z, q0 - 0.02, h1 - 0.02), D2 = u(t + z, q0 - 0.02, h1 - 0.02); Y("msEski").dort(A, B2, B1, B1, [0, 0, 0.05, 0.05, 0, 0.05, 0, 0.05], c); Y("msEski").dort(A, B1, D1, D1, [0, 0, 0.05, 0.05, 0, 0.05, 0, 0.05], kar(c, 0.55)); Y("msEski").dort(A, D2, B2, B2, [0, 0, 0.05, 0.05, 0, 0.05, 0, 0.05], kar(c, 0.6)); }
    kareSil("msEski", a, b, 0.36, 0.36, [[4.6, 0.02], [4.66, 0.09, 0.8], [4.78, 0.12, 1.0], [4.8, 0.09, 0.8], [4.86, 0.13, 1.05], [4.91, 0.14, 1.06], [HS, 0.1, 1]], ESK[2]); for (const [x, y] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) { const M = DZ([a + x * 0.47 - y * 0.2, b + y * 0.47 + x * 0.2], [a + x * 0.47 + y * 0.2, b + y * 0.47 - x * 0.2]); for (let i = 0; i < 8; i++) { const t = (i / 8) * 2 * PI + 0.39; P.yuzN("msEski", M, Array.from({ length: 8 }, (_, j) => { const f = (j / 8) * 2 * PI, X = 0.018 * Math.cos(f), Z = 0.036 + 0.026 * Math.sin(f); return [X * Math.cos(t) - Z * Math.sin(t), 4.72 + X * Math.sin(t) + Z * Math.cos(t)]; }), 0.02, 0.25, ESK[2]); } }
  }
  const pay = (h) => { for (let i = 1; i < KAT.length; i++) if (h <= KAT[i][0]) return KAT[i][1]; return KAT.at(-1)[1]; };
  function ust() {
    const x0 = 0.05, f = yayF(W, HK, HA, 0.1, x0), n = cep ? 20 : 34, YAY = yayN(W, HK, HA, 0.1, n, x0), kot2 = [HS, 5.48, 6.42, 6.95, 7.47, 7.98];
    // u her yüzde sağa; sütun tarafı sağda ya da solda olduğuna göre kemer 5 cm kayar
    const YZ = [[[-E, E], [E, E], 1], [[E, E], [E, -E], 0], [[E, -E], [-E, -E], -1], [[-E, -E], [-E, E], 0]];
    YZ.forEach(([p, q, s], z) => {
      const M = DZ(p, q), Mi = DZ([q[0] * (I / E), q[1] * (I / E)], [p[0] * (I / E), p[1] * (I / E)]), kay = s * x0, F = (u) => f(u - kay + x0), D = [{ u0: kay - W, u1: kay + W, alt: 0, ust: F }], L = YAY.map(([u, h]) => [u - x0 + kay, h]), tam = [[kay - W, HS], ...L, [kay + W, HS]];
      orgu(M, kot2, (h) => { const e = E - pay(h); return [-e, e]; }, D, { iz: 0.22, kirli: 0, en: [0.55, 1.15], kaba: 0.004 });
      yan("msEski", M, tam.slice().reverse(), 0, I - E, (i) => kar(ESK[(i >> 2) % 5], 0.7));
      // Kemer yüzü ile dış silmesi; silme uçlarda yatay döner
      const dis = yayN(W + 0.46, HK + 0.42, HA, 0.1, n, kay); kemerTas(Y("msEski"), M, L, dis, 17, 0.018, (i) => kar(ESK[(i * 3) % 5], 1.0), { derz: DERZ, bos: 0.003 }); cerc(M, [[kay - W - 0.75, HA], ...yayN(W + 0.53, HK + 0.5, HA, 0.1, n, kay), [kay + W + 0.75, HA]].reverse(), [[-0.075, 0, 0.7], [-0.07, 0.035, 1.05], [-0.03, 0.04, 1.08], [-0.02, 0.015, 0.7], [0.02, 0.015, 0.75], [0.03, 0.05, 1.05], [0.075, 0.05, 1.08], [0.085, 0, 0.62]], ESK[2], "msEski");
      // Köşe kesimleri, sahanlıklar ve üstlerindeki küçük sivri taşlar
      const kv = (d, h, t) => { const [x, y] = q, sx = Math.sign(x), sy = Math.sign(y); return t ? w(sx * E, sy * (E - d), h) : w(sx * (E - d), sy * E, h); };
      for (let i = 1; i < KAT.length; i++) { const [h1, d] = KAT[i], h0 = KAT[i - 1][0], d0 = KAT[i - 1][1], c = kar(ESK[(i + z) % 5], 0.96), ters = z % 2 === 1, a = kv(d, h0, ters), b = kv(d, h0, !ters), t = d * 1.414; Y("msEski").dort(a, b, [...b.slice(0, 2), g + h1], [...a.slice(0, 2), g + h1], [0, h0 / 4, t / 4, h0 / 4, t / 4, h1 / 4, 0, h1 / 4], c);
        if (i > 1) { const a0 = kv(d0, h0, ters), b0 = kv(d0, h0, !ters); Y("msEski").dort(a0, b0, b, a, [0, 0, 0.2, 0, 0.2, 0.2, 0, 0.2], kar(ESK[2], 0.98)); if (i > 2 && !cep) { const or = [0, 1].map((j) => (a0[j] + b0[j]) / 2), ic = [0, 1].map((j) => (a[j] + b[j]) / 2), dx = [0, 1].map((j) => (b0[j] - a0[j]) * 0.34), T = [ic[0], ic[1], g + h0 + 0.42], A = [or[0] - dx[0], or[1] - dx[1], g + h0], B2 = [or[0] + dx[0], or[1] + dx[1], g + h0], m = [or[0] * 1.0 + (or[0] - ic[0]) * 0.02, or[1] + (or[1] - ic[1]) * 0.02, g + h0], uv = [0, 0, 0.1, 0, 0.05, 0.1, 0.05, 0.1]; Y("msEski").dort(A, m, T, T, uv, kar(ESK[0], 1.0)); Y("msEski").dort(m, B2, T, T, uv, kar(ESK[3], 0.92)); Y("msEski").dort(B2, [...ic, g + h0], T, T, uv, ESK[1]); Y("msEski").dort([...ic, g + h0], A, T, T, uv, ESK[1]); } } }
      // Üst silme: en üst kademe hafif taşar
      const e = E - KAT.at(-1)[1]; cerc(M, [[e, 7.93], [-e, 7.93]], [[-0.06, 0, 0.7], [-0.05, 0.045, 1.05], [0.05, 0.05, 1.08]], ESK[2], "msEski"); if (!cep) levha("vKir", M, -e, e, 7.2, 7.88, 0.006, ESK[0], [z * 0.3, 0, z * 0.3 + 0.9, 1]);
      if (z === 3) return; levha("msMer", Mi, -I, I, HS - 0.001, HS, 0, ESK[0]);
    });
    // Üst örtü: basamaklardan kasnağa
    const e = E, d = KAT.at(-1)[1], ok = dortgen(e, e, d); S.b("msEski").duz(ok.map(([x, y]) => K(x, -y)).reverse(), null, g + 7.98, kar(ESK[1], 0.9)); S.torna("msEski", K(0, 0), [[RD - 0.05, g + 7.95], [RD - 0.05, g + HR - 0.16], [RD + 0.03, g + HR - 0.12], [RD + 0.05, g + HR - 0.03], [RD, g + HR]], cep ? 32 : 64, ESK[0], 3.6);
    // İçeride küre bingiler ile iç kubbe
    const q = I * Math.SQRT2, nn = cep ? 12 : 22, mm = cep ? 5 : 9; for (let z = 0; z < 4; z++) ag(Y("msEski"), (i, j) => { const t = (z + i / nn) * (PI / 2), c = Math.cos(t), s = Math.sin(t), r0 = I / Math.max(Math.abs(c), Math.abs(s)), R = r0 + (I - r0) * (j / mm); return w(R * c, R * s, HA + Math.sqrt(Math.max(0, q * q - R * R))); }, nn, mm, kar(ESK[3], IC), (i, j) => [i * 0.03, j * 0.04]);
    S.torna("msEski", K(0, 0), [[I, g + HA + I], [I, g + 7.45], [I + 0.05, g + 7.47], [I + 0.05, g + 7.55], [I - 0.02, g + 7.58], ...Array.from({ length: 9 }, (_, i) => [Math.max(0.01, (I - 0.02) * Math.cos((i / 8) * (PI / 2))), g + 7.6 + 1.7 * Math.sin((i / 8) * (PI / 2))])], cep ? 24 : 44, kar(ESK[3], IC * 0.92), 2.6);
  }
  function kubbe() {
    const p = K(0, 0), L = Array.from({ length: 13 }, (_, i) => { const t = (i / 12) * (PI / 2); return [Math.max(0.02, (RD + 0.06) * Math.cos(t) ** 0.94), g + HR + 0.02 + HDK * Math.sin(t)]; }); S.torna("msKur", p, [[RD + 0.02, g + HR - 0.01], [RD + 0.12, g + HR - 0.01], [RD + 0.12, g + HR + 0.05], ...L], cep ? 40 : 72, T_(["#e4e6e6"])[0], 4); dikis(S, "msKur", p, L, 20, T_(["#b9bcbe"])[0], { q: 0.024, faz: 0.08 });
    S.torna("msDem", p, [[0.1, 0], [0.05, 0.08], [0.1, 0.18], [0.04, 0.28], [0.065, 0.36], [0.05, 0.46], [0.03, 0.62], [0.02, 0.7], [0.012, 1.25]].map(([a, h]) => [a, g + HR + HDK + h]), 12, T_(["#7d6a50"])[0]);
  }
  function apsis() {
    // Arkadaki yarım sekizgen çıkma: içi dolu görünen duvarlar, kurşun örtü
    const k = AP * Math.tan(PI / 8), Q = [[-E, AP], [-E - k, AP], [-E - AP, k], [-E - AP, -k], [-E - k, -AP], [-E, -AP]], t = 0.45, ic = (([a, b]) => [-E + (a + E) * (1 - t / AP), b * (1 - t / AP)]), H1 = 5.5;
    for (let i = 1; i < Q.length; i++) { const p = Q[i], q = Q[i - 1], M = DZ(p, q), l = M.l / 2, pen = i === 4, D = pen ? [{ u0: -0.3, u1: 0.3, alt: 2.6, ust: yayF(0.3, 0.34, 3.7, 0.1) }] : []; orgu(M, [HP, 2.3, 4.36], () => [-l, l], D, { iz: 0.12 }); levha("msBant", M, -l, l, 4.43, 4.86, 0.012, ESK[2], [0, 0, (2 * l) / 0.86, 1]); orgu(M, [4.9, H1], () => [-l, l], [], { kirli: 0 }); for (const [h, d] of [[4.4, 0.03], [4.9, 0.035], [H1, 0.1]]) cerc(M, [[l, h], [-l, h]], [[-0.05, 0, 0.7], [-0.045, d, 1.05], [0.045, d * 1.2, 1.08], [0.05, 0, 0.6]], ESK[2], "msEski"); cerc(M, [[l, 2.3], [-l, 2.3]], [[-0.07, 0, 0.8], [-0.06, 0.09, 1], [0.03, 0.08, 1.05], [0.07, 0, 0.8]], MER[2], "msMer");
      const N = DZ(ic(q), ic(p)), m = N.l / 2, D2 = pen ? [{ u0: -0.3, u1: 0.3, alt: 2.6, ust: yayF(0.3, 0.34, 3.7, 0.1) }] : []; orgu(N, [HD, 4.4, HA], () => [-m, m], D2, { ton: IC * 0.9, kirli: 0 }); if (pen) yan("msEski", M, [[-0.3, 2.6], [0.3, 2.6], ...yayN(0.3, 0.34, 3.7, 0.1, 12).reverse(), [-0.3, 2.6]], 0, -t, kar(ESK[1], 0.85)); }
    { const p = Q.map(ic); S.b("msMer").duz(p.map((q) => K(...q)), null, g + HD, kar(MER[1], 0.9)); }
    // Yarım kubbe: dışta kurşun, içte taş
    const n = cep ? 16 : 30, m = cep ? 7 : 12, yk = (A, H, h0) => (i, j) => { const f = PI / 2 + (i / n) * PI, u = (j / m) * (PI / 2), c = Math.cos(u) ** 0.9; const z = Math.cos(f), s = Math.sin(f), se = j < 2 ? 1 / Math.max(Math.abs(z), Math.abs(s), (Math.abs(z) + Math.abs(s)) / Math.SQRT2) : 1; return w(-E + z * A * c * se, s * A * c * se, h0 + H * Math.sin(u)); }; ag(Y("msKur"), yk(AP + 0.06, 1.8, H1 + 0.04), n, m, T_(["#dcdedf"])[0], (i, j) => [i * 0.05, j * 0.06]); ag(Y("msEski"), yk(I, 1.62, HA - 0.05), n, m, kar(ESK[3], IC * 0.9), (i, j) => [i * 0.04, j * 0.04]);
  }
  function baba(a, b) {
    const V0 = VV(a, b), c = sec(MER); katman(Y("msMer"), V0, [[HP - 0.01, dortgen(0.53, 0.53, 0.02)], [0.58, dortgen(0.53, 0.53, 0.02), 0.95], [0.6, dortgen(0.555, 0.555, 0.03), 0.8], [0.655, dortgen(0.555, 0.555, 0.03), 1.05], [0.7, dortgen(0.5, 0.5, 0.05), 0.95], [1.1, dortgen(0.472, 0.472, 0.07), 1], [1.38, dortgen(0.462, 0.462, 0.11), 1], [1.47, dortgen(0.462, 0.462, 0.2), 1.02]], c); const p = K(a, b), n = cep ? 18 : 32;
    S.torna("msMer", p, [[0.44, g + 1.44], [0.455, g + 1.52], [0.46, g + 1.6]], n, kar(c, 0.98)); S.kademe("msMer", p, [[0.46, g + 1.6], [0.475, g + 1.61], [0.475, g + 1.65], [0.49, g + 1.66], [0.495, g + 1.69], [0.505, g + 1.7], [0.508, g + 1.75], [0.49, g + 1.76]], n, kar(c, 0.86)); S.torna("msMer", p, [...Array.from({ length: 9 }, (_, i) => { const t = (i / 8) * (PI / 2); return [Math.max(0.01, 0.49 * Math.cos(t)), g + 1.76 + 0.39 * Math.sin(t) + 0.03 * (i / 8) ** 6]; })], n, MER[2], 1.5);
    if (cep) return; for (const [x, y] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) { const e = 0.505, M = DZ([a + x * e - y * 0.4, b + y * e + x * 0.4], [a + x * e + y * 0.4, b + y * e - x * 0.4]), N = (u, h, z = 0) => M(u, h, z - (h - 0.7) * 0.069 - 0.003); N.l = M.l; cerc(N, [[-0.32, 0.78], [-0.29, 1.12], [-0.22, 1.32], [0, 1.24], [0.22, 1.32], [0.29, 1.12], [0.32, 0.78], [-0.32, 0.78]], [[-0.016, 0, 0.62], [-0.008, 0.012, 1.02], [0.008, 0.012, 1.05], [0.016, 0, 0.7]], c, "msMer"); }
  }
  function babalar() {
    const L = [[-2.45, 2.7], [1.98, 2.7], [-2.45, -2.7], [1.98, -2.7], [3.14, 1.98], [3.14, -1.98]]; for (const q of L) baba(...q);
    // Babalar arasındaki alçak duvarlar: köşede gömme panolu, öbür yüzlerde düz
    for (const [a, b] of L.slice(0, 2)) if (!cep) S.torna("msMer", K(a, b), [[0.56, g + HP + 0.004], [0.75, g + HP + 0.003]], 24, kar(MER[3], 0.72)); const du = (p, q, t = 0.16) => { const M = DZ(p, q), l = M.l / 2; for (const [h0, h1, d, c] of [[HP, 0.62, 0.03, 0.96], [0.62, 0.68, 0.055, 1.04], [0.68, 1.42, 0, 1], [1.42, 1.5, 0.04, 1.05]]) P.kut("msMer", M, 0, h0, 2 * l, h1 - h0, -t, d, kar(MER[1], c)); const n = Math.max(1, Math.round((2 * l) / 1.05)); for (let i = 0; i < n; i++) { const u = -l + ((i + 0.5) * 2 * l) / n, e = l / n - 0.09; if (e > 0.06) cerc(M, [[u - e, 0.8], [u - e, 1.28], [u + e, 1.28], [u + e, 0.8], [u - e, 0.8]], [[-0.025, 0, 0.6], [-0.015, 0.02, 1.02], [0.015, 0.02, 1.05], [0.025, 0, 0.7]], MER[2], "msMer"); } };
    for (const s of [1, -1]) { const y = 2.42 * s, x = 2.86; s > 0 ? du([2.42, y], [x, y]) : du([x, y], [2.42, y]); } du([3.14, 1.5], [3.14, -1.5]); du([1.5, -2.7], [-1.95, -2.7]); for (const s of [1, -1]) kutK("msMer", 2.72, 2.2 * s, HP, 0.5, 0.42, 1.12, MER[1]); kutK("msMer", 2.8, 0, HP, 0.46, 4.3, 1.1, MER[3]); kutK("msMer", -0.2, -2.6, HP, 4.4, 0.2, 1.1, MER[3]);
  }
  function sandukalar() {
    // Ortadaki: sivri taçlı baş taşı, yan yüzleri iki gömme panolu gövde
    const a0 = -0.12, bF = 0.86, Q = [[-0.58, 0], [-0.58, 1.1], [-0.545, 1.17], [-0.36, 1.33], [-0.18, 1.5], [-0.12, 1.58], [-0.085, 1.7], [-0.055, 1.87], [-0.03, 1.92], [0, 1.94]], F = [...Q, ...Q.slice(0, -1).reverse().map(([x, h]) => [-x, h])].map(([x, h]) => [x, h + HD]), M = DZ([a0 - 1, bF], [a0 + 1, bF]), N = DZ([a0 + 1, bF - 0.2], [a0 - 1, bF - 0.2]);
    kutK("msMer", a0, -0.22, HD, 1.38, 2.3, 0.1, MER[1]); kareSil("msMer", a0, bF - 0.1, 0.6, 0.13, [[HD + 0.1, 0.08], [HD + 0.26, 0.07, 1], [HD + 0.31, 0.03, 1.04], [HD + 0.36, 0, 0.9]], MER[0]);
    for (const X of [M, N]) yuzN("msMer", X, F, 0, 0.5, MER[2]); yan("msMer", M, F.slice().reverse(), 0, -0.2, (i) => kar(MER[1], 0.94)); { const q = (u, h) => M(u, HD + h, 0.012), t = (h) => (h - 0.4) / 1.15; Y("msYaz").dort(q(-0.45, 0.4), q(0.45, 0.4), q(0.45, 1.13), q(-0.45, 1.13), [0, 0, 1, 0, 1, t(1.13), 0, t(1.13)], MER[2]); Y("msYaz").dort(q(-0.45, 1.13), q(0.45, 1.13), q(0.03, 1.535), q(-0.03, 1.535), [0, t(1.13), 1, t(1.13), 0.533, t(1.535), 0.467, t(1.535)], MER[2]); }
    { const z0 = -1.3, z1 = bF - 0.2, mb = (z0 + z1) / 2, L = (z1 - z0) / 2; kareSil("msMer", a0, mb, 0.52, L, [[HD + 0.1, 0.06], [HD + 0.28, 0.05, 1], [HD + 0.34, 0, 0.9], [HD + 0.82, 0, 1], [HD + 0.84, 0.05, 0.8], [HD + 0.92, 0.05, 1.05], [HD + 0.99, -0.02, 1.04]], MER[0]); for (const [p, q] of [[[a0 + 0.52, z1], [a0 + 0.52, z0]], [[a0 - 0.52, z0], [a0 - 0.52, z1]]]) { const D = DZ(p, q); for (const u of [-0.47, 0.47]) cerc(D, [[u - 0.38, HD + 0.42], [u - 0.38, HD + 0.74], [u + 0.38, HD + 0.74], [u + 0.38, HD + 0.42], [u - 0.38, HD + 0.42]], [[-0.022, 0, 0.55], [-0.01, 0.018, 1], [0.01, 0.018, 1.05], [0.022, 0, 0.6]], MER[2], "msMer"); } }
    // İki yandakiler: yanları içe eğik, sırtlı, kademeli mermer sandukalar
    for (const [a, e] of [[-1.72, 0.5], [1.4, 0.42]]) { const L = 1.0, k = [[0, 0.06], [0.12, 0.06, 0.95], [0.14, 0, 0.8], [0.3, -0.06, 1], [0.32, -0.03, 1.05], [0.38, -0.05, 1.04], [0.4, -0.1, 0.8], [0.6, -0.2, 1], [0.62, -0.18, 1.05], [0.67, -0.2, 1.04], [0.8, -e + 0.03, 1]]; katman(Y("msMer"), VV(a, -0.55), k.map(([h, d, t]) => [HD + h, dortgen(e + d, L + d * 0.7), t]), (j) => kar(MER[(j + 1) % 5], 0.96)); }
  }
  function gergi() { const q = 0.026, h = HS - 0.02; for (const [p, s] of [[[-1.5, C], [1.62, C]], [[-1.5, -C], [1.62, -C]], [[C, -1.62], [C, 1.62]], [[-C, -1.62], [-C, 1.62]]]) cubuk(S, "msDem", w(...p, h), w(...s, h), q, DEMIR, 6); }
  function anit() {
    // Abide-i Hürriyet: ayrı yapıdır; yalnız uzaktan seçilen ana kütlesi (üçgen taban, namlu biçimli gövde)
    const y = S.h(...AN), A = (R, h, f = -0.4) => Array.from({ length: 3 }, (_, i) => [AN[0] + R * Math.cos(f + (i * 2 * PI) / 3), AN[1] + R * Math.sin(f + (i * 2 * PI) / 3), y + h]), hal = (R0, h0, R1, h1, c, ad = "msMer") => { const P0 = A(R0, h0), P1 = A(R1, h1); for (let i = 0; i < 3; i++) { const j = (i + 1) % 3; Y(ad).dort(P0[i], P0[j], P1[j], P1[i], [0, 0, R0 * 0.43, 0, R0 * 0.43, (h1 - h0) / 4 + 0.05, 0, (h1 - h0) / 4 + 0.05], c); } };
    for (let i = 0; i < 4; i++) { hal(9 - i * 0.7, i * 0.32 - (i ? 0 : 0.5), 9 - i * 0.7, (i + 1) * 0.32, kar(MER[i % 5], 0.9)); hal(9 - i * 0.7, (i + 1) * 0.32, 8.3 - i * 0.7, (i + 1) * 0.32, MER[2]); } hal(5.2, 1.28, 4.6, 4.6, MER[1]); hal(4.9, 4.6, 4.9, 5, MER[2]); hal(4.9, 5, 1, 5.02, MER[2]); S.torna("msMer", AN, [[1.5, 5], [1.5, 5.6], [1.32, 5.8], [1.25, 8], [1.32, 8.05], [1.32, 8.4], [1.12, 8.5], [0.98, 11.6], [1.06, 11.7], [1.06, 12], [0.92, 12.1], [0.82, 14.6], [0.98, 14.8], [0.98, 15.3], [0.7, 15.35], [0.7, 15]].map(([a, h]) => [a, y + h]), 24, MER[1], 3);
  }
  function cevre() { otlar(S, "msYap", w, cep ? 260 : 1500, (z) => { const a = -11 + z() * 24, b = -11 + z() * 24; if (kot(a, b) > 0 || (b > 3.3 && b < 13.1 && a > -9.1) || (a > 3.8 && b > -1.5 && b < 3.5)) return; return [a, b, S.h(...K(a, b)) - g]; }, r, { boy: [0.05, 0.2] }); otlar(S, "msYap", w, cep ? 30 : 130, (z) => [-3 + z() * 6.2, 3.62 + z() ** 2 * 0.3, 0], r, { boy: [0.06, 0.22] }); }
  return o;
}
