// MİRZA MUHAMMED KÜMBETİ (Ahlat): alçak kare gövde, kesik köşeler, sekiz kenarlı yüksek taş külah; yanında camisi ve iki şerefeli taş minaresi.
// Dayanak: Commons'taki tek fotoğraf (Dosseman, CC BY-SA 4.0). Kamerası çözüldü; cami haritada güneydoğuda olduğundan görünen yüz batı yüzüdür.
// Var olan: batı yüzünün taşları, kesik köşeler, külah ve başlığı, çukur avlunun alçak duvarları, moloz bahçe duvarı, tabela, minare, caminin batı duvarı.
// Tahmin: boyu (tabela ve taş sırasına göre 7 m kare; haritadaki 9,5 m avluyu da kapsıyor sayıldı), öteki üç yüz (sade taş), caminin öteki yüzleri.
// Ölçü birimi: fotoğraf çözümünün birimi; k ile metreye çevrilir. b öne (batı), a sağa (güney); h = 0 türbenin dibi.
import { cevre30 } from "./bulut-d-cevre30.js";
import { cubuk } from "./hudayi.js";
import { kar, PI } from "./cimcime-ortak.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { D4, duvarSil } from "./vezir-ortak.js";
import { obek } from "./bulut-d-bursa.js";
import { kesikKumbet, kut, otlar } from "./bulut-d-ahlat.js";
import { tasKab } from "./bulut-d-tas32.js";
import { zmMalzeme, R, S0, ILK, SON, BLOK } from "./mirza-muhammet-kumbeti-doku.js";

const k = 0.75, S = S0, T = 2.18, HE = 3.9, HA = 12.06, uv = [0, 0, 1, 0, 1, 1, 0, 1], yum = (t) => { const q = Math.min(1, Math.max(0, t)); return q * q * (3 - 2 * q); };
export function mirzaMuhammetKumbeti(Sh) {
  const X = eksen(Sh, [0, 0], 270, [11, 11], 0), { g } = X, P = (a, b) => X.P(a * k, b * k), W = (a, b, h) => X.W(a * k, b * k, h * k), ab = (x, y) => X.ab(x, y).map((v) => v / k), cep = !!Sh.cep, ham = X.yer;
  // Dikdörtgen yer: a −13…27, b −27…24
  const kn = (a, b) => Math.max(-13 - a, a - 27, -27 - b, b - 24, 0), duz = (a, b) => 0.35 * yum((b - 8.2) / 1.2) + 0.9 * yum((b - 9.5) / 13) + 0.35 * yum((a - 7.2) / 0.6) * (1 - yum((b - 8.2) / 1.2));
  const Zd = (a, b) => { const e = Math.max(-13 + 7 - a, a - 21, -21 - b, b - 17, 0), q = yum(e / 6), z = duz(a, b); return z + ((Sh.ham(...P(a, b)) - g) / k + 0.06 - z) * q; };
  X.yer = (x, y, h) => { const [a, b] = ab(x, y), q = kn(a, b); return q > 0 ? ham(x, y, h) : g + (Zd(a, b) - 0.5) * k; };
  const o = sahneO(Sh, X, {
    merkez: P(0, 0), yari: 6, tepe: 9.6, vakit: "ogle", icKat: g, icMalzeme: () => zmMalzeme(Sh.cep), hedefKay: [0, 0], bakisAyar: { u: -0.22, e: 0.07, d: 15, dik: { s: -0.1, e: 0.08, d: 24 } }, yayDar: [-8, 8], alttan: 1,
    serbest: (x, y) => { const [a, b] = ab(x, y); if (a > -S - 0.5 && a < 9 && b > -S - 0.5 && b < 9) return false; if (a > 7.6 && a < 23 && b < -4.4) return false; if (a > 8 && b > 1 && b < 8) return false; return kn(a, b) <= 0 ? true : undefined; },
    dolu: [X.pol([[-S * k, -S * k], [S * k, -S * k], [S * k, S * k], [-S * k, S * k]]), X.pol([[8 * k, -24 * k], [22.2 * k, -24 * k], [22.2 * k, -5 * k], [8 * k, -5 * k]])], sil: (q) => { const [a, b] = ab(...q.m); return a > -9 && a < 29 && b > -24 && b < 14; }, alan: [], agac: [["cinar", ...P(-9, -10), 1], ["cam", ...P(-6.5, -13), 1], ["cinar", ...P(-3, -17), 1.1], ["cinar", ...P(5, -19), 0.8], ["uzak", ...P(26, -26), 1], ["cam", ...P(25.5, -9), 0.8], ["cam", ...P(27, -14), 0.9]], yuru: [...P(-4, 22), ...P(-2, 13)]
  });
  o.ziyaret = () => [
    { yol: [W(-9, 24, 2.2 + Zd(-9, 22)), W(-7.5, 19.5, 2.2 + Zd(-7.5, 19.5))], bak: W(1.5, 0, 6), ad: "Mirza Muhammed Kümbeti", yazi: "Alçak kare gövdenin köşeleri kesilerek sekiz kenara dönülür; üstünü gövdeden yüksek bir taş külah örter. Yandaki tabelada türbenin adı yazar; altındaki satırlar fotoğrafta okunmadığı için boş bırakıldı." },
    { yol: [W(-1.5, 15, 2.2 + Zd(-1.5, 15)), W(-0.4, 11.2, 2.2 + Zd(-0.4, 11.2))], bak: W(0.4, 3, 3.0), ad: "Batı yüzü", yazi: "Kahverengi ve kızıl Ahlat taşından örülen bu yüzde kapı ya da pencere yoktur. Öteki yüzler fotoğraflarda görünmediği için sade taş bırakıldı; kapısının yeri ve içi bilinmiyor." },
    { yol: [W(4, 18, 2.2 + Zd(4, 18)), W(5.5, 15.5, 2.2 + Zd(5.5, 15.5))], bak: W(11, -5, 11), ad: "Cami ve minare", yazi: "Türbenin yanında bir cami ile iki şerefeli taş minaresi vardır. Caminin yalnız yola bakan duvarı fotoğrafta görünür; öteki yanları sade çizildi." }
  ];
  o.insan = () => []; duvarSil(Sh, (x, y) => { const [a, b] = ab(x, y); return kn(a, b) <= 0; }); takimla(Sh, "zm", o, R.kesik, R.kesik, 3620); const { r, T_: K } = o, { Y, pano } = K;
  const cub = (ad, p, q, kal, c, n = 6) => cubuk(Sh, "zm" + ad, p, q, kal, c, n), torna = (ad, a, b, L, n, c, uk, vk) => Sh.torna("zm" + ad, P(a, b), L.map(([q, h]) => [q * k, g + h * k]), n, c, uk, vk);
  const N0 = (B, s = 1) => (u, h, d = 0) => W(u, B + d * s, h);

  function turbe() {
    kesikKumbet(K, { px: "zm", W, S, T, h0: ILK, h1: 1.5, HK: 3.82, HE, HA, e: 0.32, ILK, SON, tas: R.tas, kesik: R.kesik, kulah: [0.86, 0.83, 0.79] });
    { const N = N0(S), sn = (h) => (h <= 1.5 ? S : S - ((S - T) * (h - 1.5)) / (3.82 - 1.5)) - 0.2, L = []; for (const [h0, h1, D] of BLOK) for (const [a, b] of D) { const h2 = Math.min(h1, 3.8), u = Math.max(a, -sn(h2)), v = Math.min(b, sn(h2)); if (v - u > 0.12 && h2 - h0 > 0.1) L.push([u, v, h0, h2]); } tasKab(Y("On"), N, L, (u, h) => [(u + S) / (2 * S), (h - ILK) / (SON - ILK)], R.tas, r, { d: [0.005, 0.045], e: 0.013, pah: 0.026 }); } // ön yüzün taşları ayrı ölçüde taşar
    torna("Tas", 0, 0, [[0.36, HA - 0.62], [0.36, HA - 0.25], [0.42, HA - 0.22], [0.42, HA - 0.08], [0.35, HA - 0.05], [0.35, HA + 0.1], [0.42, HA + 0.13], [0.42, HA + 0.27], [0.36, HA + 0.3], [0.36, HA + 0.46], [0.02, HA + 0.5]], 16, kar(R.tas, 0.8), 2, 3);
  }
  function minare() {
    const A = 11.9, B = -7, H = 1.95, N = [(u, h, d = 0) => W(A + u, B + H + d, h), (u, h, d = 0) => W(A + H + d, B - u, h), (u, h, d = 0) => W(A - u, B - H - d, h), (u, h, d = 0) => W(A - H - d, B + u, h)];
    for (const n of N) { pano("zmMin", n, D4(-H, H, -0.5, 3.45), 0, kar(R.tas, 1.05), (u, h) => [u / 4.6, h / 4.6]); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const u = s * (H - 0.3); pano("zmDuzB", n, D4(u - 0.29, u + 0.29, 0.15 + i * 0.95, 0.6 + i * 0.95), 0.012, kar(R.beyaz, 0.78)); } kut(Y("Tas"), n, -H, H, 3.3, 3.45, 0, 0.06, kar(R.tas, 1.1)); for (const s of [-1, 1]) kut(Y("Tas"), n, s > 0 ? H - 0.12 : -H, s > 0 ? H : -H + 0.12, -0.4, 3.3, 0, 0.05, kar(R.tas, 1.0)); }
    // Kareden sekizgene geçiş
    { const q1 = 1.78, t = 0.414 * q1, kB = [[-H, H], [H, H], [H, -H], [-H, -H]], kT = [[[-q1, t], [-t, q1]], [[t, q1], [q1, t]], [[q1, -t], [t, -q1]], [[-t, -q1], [-q1, -t]]], G = (p, h) => W(A + p[0], B + p[1], h), y = Y("Tas"); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; y.dort(G(kB[i], 3.45), G(kB[j], 3.45), G(kT[j][0], 5.2), G(kT[i][1], 5.2), [0, 0, 2, 0, 1.4, 1, 0.6, 1], kar(R.tas, 1.25)); y.dort(G(kB[i], 3.45), G(kT[i][1], 5.2), G(kT[i][0], 5.2), G(kT[i][0], 5.2), [0.5, 0, 1, 1, 0, 1, 0, 1], kar(R.tas, 1.1)); } }
    torna("Tas", A, B, [[1.93, 5.2], [1.95, 5.42], [1.8, 5.46]], 8, kar(R.tas, 1.15), 4, 1);
    { const n = cep ? 40 : 90; ag(Y("Tas"), (i, j) => { const f = (i / n) * 2 * PI, t = (j / 8) * 2 * PI, q = 1.74 + 0.13 * (1 + 0.25 * Math.sin(t + i * 1.4)) * Math.cos(t); return W(A - Math.cos(f) * q, B + Math.sin(f) * q, 5.6 + Math.sin(t) * 0.15); }, n, 8, (i, j) => kar(R.tas, 1.0 + 0.2 * Math.sin((j / 8) * 2 * PI + i * 1.4)), (i, j) => [i / 10, j / 10]); }
    const sf = (z0, z1, q0, q1) => torna("Min", A, B, [[q0, z0], [q1, z1]], 40, kar(R.tas, 1.0), 2.4, (z1 - z0) / 4.6); sf(5.6, 12.7, 1.72, 1.7); torna("Tas", A, B, [[1.74, 12.7], [1.78, 12.75], [1.78, 13.25], [1.72, 13.3]], 40, kar(R.tas, 1.35), 6, 0.3); sf(13.3, 23.2, 1.69, 1.63);
    const ser = (z, q, d) => { torna("Tas", A, B, [[q, z], [q + 0.06, z + 0.1], [q + 0.02, z + 0.5], [q + 0.14, z + 0.6], [q + 0.16, z + 0.95], [q + 0.36, z + 1.05], [q + 0.38, z + 1.35], [d - 0.12, z + 1.5], [d - 0.08, z + 1.85], [d, z + 1.95], [d, z + 3.05], [d - 0.16, z + 3.05], [d - 0.16, z + 2.1], [q - 0.1, z + 2.1]], 40, kar(R.tas, 1.05), 10, 2); const m = 48; for (let i = 0; i < m; i++) { const f = (i / m) * 2 * PI, c = Math.cos(f), s = Math.sin(f), G = (q0, w, h) => W(A + c * q0 - s * w, B + s * q0 + c * w, h); for (const [e, h] of [[q + 0.2, z + 0.72], [q + 0.42, z + 1.13]]) Y("Tas").dort(G(e, 0.07, h), G(e, -0.07, h), G(e + 0.05, -0.05, h + 0.2), G(e + 0.05, 0.05, h + 0.2), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], kar(R.tas, 1.3)); }
      for (let i = 0; i < 12; i++) { const f = (i / 12) * 2 * PI + 0.2, c = Math.cos(f), s = Math.sin(f), n = 10; ag(Y("DuzB"), (j, t) => { const w = (j / n) * 2 * PI, e = t * 0.12; return W(A + c * (d + 0.012) - s * Math.cos(w) * e, B + s * (d + 0.012) + c * Math.cos(w) * e, z + 2.55 + Math.sin(w) * e); }, n, 1, () => R.siyah, () => [0, 0]); } };
    ser(23.2, 1.63, 2.35); sf(25.4, 33.4, 1.52, 1.48); ser(33.4, 1.48, 2.2); sf(35.6, 39.4, 1.38, 1.36); torna("Tas", A, B, [[1.36, 39.4], [1.47, 39.5], [1.47, 39.62]], 40, kar(R.tas, 1.1), 6, 0.2); torna("Min", A, B, [[1.46, 39.62], [0.06, 45.6]], 40, kar(R.tas, 0.95), 2, 1.3); torna("DuzB", A, B, [[0.05, 45.5], [0.05, 45.8], [0.14, 45.95], [0.05, 46.1], [0.1, 46.3], [0.04, 46.4], [0.01, 47.1]], 10, R.siyah, 1, 1);
  }
  function cami() {
    const a0 = 8, a1 = 22.2, b0 = -24, b1 = -6.5, HS = 6.25, u0 = 15.05, u1 = 16.7, p0 = 1.55, p1 = 3.45, N = [N0(b1), (u, h, d = 0) => W(a1 + d, -u, h), (u, h, d = 0) => W(-u, b0 - d, h), (u, h, d = 0) => W(a0 - d, u, h)], L = [[a0, a1], [-b1, -b0], [-a1, -a0], [b0, b1]], f = (u, h) => [u / 9.4, (h - ILK) / (SON - ILK)];
    N.forEach((n, i) => pano("zmYan", n, D4(L[i][0], L[i][1], -0.5, HS), 0, kar(R.tas, 1.08), f, i ? [] : [D4(u0, u1, p0, p1)])); const M0 = N[0], y = Y("Tas");
    for (const u of [a0, a1 - 0.28]) kut(y, M0, u, u + 0.28, -0.4, HS, 0, 0.06, kar(R.tas, 1.15)); kut(y, M0, a0, a1, HS - 0.55, HS - 0.1, 0, 0.04, kar(R.tas, 0.95)); kut(y, M0, a0, a1, -0.4, 0.75, 0, 0.05, kar(R.tas, 1.35));
    kut(y, M0, u0 - 0.42, u1 + 0.42, p1 + 0.22, p1 + 0.38, 0, 0.07, kar(R.tas, 1.1)); kut(y, M0, u0 - 0.42, u0 - 0.28, p0 - 0.3, p1 + 0.22, 0, 0.06, kar(R.tas, 1.0)); kut(y, M0, u1 + 0.28, u1 + 0.42, p0 - 0.3, p1 + 0.22, 0, 0.06, kar(R.tas, 1.0)); kut(y, M0, u0 - 0.5, u1 + 0.5, p0 - 0.42, p0 - 0.28, 0, 0.12, kar(R.tas, 1.2)); kut(Y("DuzB"), M0, u0, u1, p0 - 0.12, p0, -0.2, 0.05, R.beyaz);
    pano("zmDuzB", M0, D4(u0, u1, p0, p1), -0.28, R.cam); for (const [a, b, c, d] of [[u0, u1, p0, p0 + 0.1], [u0, u1, p1 - 0.1, p1], [u0, u0 + 0.1, p0, p1], [u1 - 0.1, u1, p0, p1], [(u0 + u1) / 2 - 0.05, (u0 + u1) / 2 + 0.05, p0, p1], [u0, u1, p0 + 0.75, p0 + 0.83]]) kut(Y("DuzB"), M0, a, b, c, d, -0.28, -0.2, R.beyaz); for (const [a, b, c, d] of [[u0, p0, u0, p1], [u1, p0, u1, p1]]) kut(Y("Tas"), M0, a - 0.01, a + 0.01, p0, p1, -0.28, 0, kar(R.tas, 0.7));
    { const n = 5, m = 6, sx = (u1 - u0) / n, sy = (p1 - p0) / m; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const cx = u0 + (i + 0.5) * sx, cy = p0 + (j + 0.5) * sy, q = [[cx, cy + sy / 2], [cx + sx / 2, cy], [cx, cy - sy / 2], [cx - sx / 2, cy]]; for (let t = 0; t < 4; t++) cub("DuzB", M0(...q[t], -0.06), M0(...q[(t + 1) % 4], -0.06), 0.012, R.demir, 4); } }
    // Ahşap saçak ve kırma çinko çatı
    const c = 0.55, A0 = a0 - c, A1 = a1 + c, B0 = b0 - c, B1 = b1 + c, HT = 9.4, my = (b0 + b1) / 2, C = [[A0, B1], [A1, B1], [A1, B0], [A0, B0]], hw = 7.1, sr = [[a0 + hw, my], [a1 - hw + 0.01, my]], V = (p, h) => W(p[0], p[1], h), y2 = Y("Cinko"), dl = (p, q, s, t) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), w = Math.hypot(s[0] - q[0], s[1] - q[1]); y2.dort(V(p, HS + 0.12), V(q, HS + 0.12), V(s, HT), V(t, HT), [0, 0, l / 3, 0, (l + Math.hypot(s[0] - t[0], s[1] - t[1])) / 6, w / 3, (l - Math.hypot(s[0] - t[0], s[1] - t[1])) / 6, w / 3], [1, 1, 1]); }; dl(C[0], C[1], sr[1], sr[0]); dl(C[1], C[2], sr[1], sr[1]); dl(C[2], C[3], sr[0], sr[1]); dl(C[3], C[0], sr[0], sr[0]);
    for (let i = 0; i < 4; i++) { const p = C[i], q = C[(i + 1) % 4]; Y("DuzB").dort(V(p, HS - 0.06), V(q, HS - 0.06), V(q, HS + 0.13), V(p, HS + 0.13), uv, R.ahsap); } Y("DuzB").dort(V(C[3], HS - 0.05), V(C[2], HS - 0.05), V(C[1], HS - 0.05), V(C[0], HS - 0.05), uv, kar(R.ahsap, 0.6)); torna("Cinko", 16, -9.2, [[0.36, 6.6], [0.36, 8.2], [0.3, 8.22], [0.14, 8.25], [0.14, 9.3], [0.18, 9.32], [0.18, 9.5]], 14, [0.85, 0.78, 0.7], 1, 1);
  }
  function cevre() {
    const zem = (a0, a1, b0, b1, n, m, ad, c, uk, e = 0) => ag(Y(ad), (i, j) => { const a = a1 - ((a1 - a0) * i) / n, b = b0 + ((b1 - b0) * j) / m; return W(a, b, Zd(a, b) + e); }, n, m, (i, j) => { const q = 0.92 + 0.08 * Math.sin(i * 0.7 + j * 0.45); return kar(c, q); }, (i, j) => [(a1 - ((a1 - a0) * i) / n) / uk, (b0 + ((b1 - b0) * j) / m) / uk]);
    zem(-13, 27, -27, 24, 60, 76, "Cim", [0.9, 0.9, 0.9], 3.4); zem(-3.4, 24, 9.0, 21, 48, 24, "Cakil", [1, 1, 1], 3, 0.035); zem(7.9, 23, -6.4, 8.9, 30, 24, "Cakil", [1.02, 1.02, 1.02], 3, 0.035);
    // Çukur avlunun alçak duvarları ve moloz bahçe duvarı
    const duv = (p, q, ust, kal, ad, c, kp) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), t = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], N = (u, h, d = 0) => W(p[0] + t[0] * u - t[1] * d, p[1] + t[1] * u + t[0] * d, h), H = kal / 2; pano("zm" + ad, N, D4(0, l, -0.5, ust), H, c, (u, h) => [u / 3, h / 3]); pano("zm" + ad, (u, h, d) => N(l - u, h, -d), D4(0, l, -0.5, ust), H, c, (u, h) => [u / 3, h / 3]); kut(Y("Tas"), N, 0, 0.02, -0.5, ust, -H, H, c); kut(Y("Tas"), N, l - 0.02, l, -0.5, ust, -H, H, c); const n = Math.ceil(l / 1.1); for (let i = 0; i < n; i++) kut(Y("Tas"), N, (i * l) / n + 0.01, ((i + 1) * l) / n - 0.01, ust, ust + kp, -H - 0.07, H + 0.07, kar(R.kesik, 0.85 + 0.2 * r())); };
    duv([8.6, 8.3], [-6.4, 8.9], 0.72, 0.42, "Tas", kar(R.tas, 0.95), 0.14); duv([7.2, 8.2], [7.2, -4.6], 0.72, 0.36, "Tas", kar(R.tas, 0.9), 0.14); duv([-6.4, 8.9], [-8.6, -6], 1.5, 0.45, "Duv", kar(R.tas, 0.95), 0.14); duv([26.5, 1.4], [9.9, 6.4], 1.55, 0.45, "Duv", R.tas, 0.16); { const N = (u, h, d = 0) => W(9.45 + u, 6.6 + d, h); kut(Y("Tas"), N, -0.42, 0.42, -0.3, 1.95, -0.42, 0.42, kar(R.tas, 0.72)); kut(Y("Tas"), N, -0.5, 0.5, 1.95, 2.1, -0.5, 0.5, kar(R.tas, 0.8)); }
    // Tabela: solda, türbenin önünü kapatmayacak yerde
    { const a = -5.5, b = 10.5, z = Zd(a, b); cub("DuzB", W(a, b, z - 0.1), W(a, b, z + 2.9), 0.03, R.siyah, 8); const N = (u, h, d = 0) => W(a + u * 0.97 - d * 0.24, b + 0.05 + u * 0.24 + d * 0.97, z + h); kut(Y("DuzB"), N, -0.72, 0.72, 1.95, 2.93, -0.02, 0.02, kar(R.beyaz, 0.8)); pano("zmLev", N, D4(-0.72, 0.72, 1.95, 2.93), 0.025, [1, 1, 1], (u, h) => [(u + 0.72) / 1.44, (h - 1.95) / 0.98]); }
    const bos = (a, b) => (Math.abs(a) < S + 0.05 && Math.abs(b) < S + 0.05) || (a > 7.8 && b < 8.9) || (a > 7 && a < 7.5 && b < 8.5), M = cep ? 0.2 : 1;
    otlar(K, W, Zd, r, 26000 * M, (q) => { const a = -12.5 + q() * 9.3, b = 2 + q() * 20; return bos(a, b) || (Math.abs(b - 8.8) < 0.25 && a > -6.5) ? null : [a, b, 0.12 + 0.42 * q() * (0.4 + 0.6 * Math.abs(Math.sin(a * 1.3 + b)))]; }, R.kuru, "Ot", 1.4); otlar(K, W, Zd, r, 9000 * M, (q) => { const a = -6 + q() * 13, b = -5 + q() * 13.4; return bos(a, b) ? null : [a, b, 0.12 + 0.35 * q()]; }, R.ot, "Ot", 1.4);
    const KU = [[-1.6, 9.6, 1], [0.1, 9.5, 0.9], [2.6, 9.4, 0.9], [4.0, 9.3, 0.8], [-0.4, 11.8, 0.9], [1.4, 11.1, 0.7], [6.2, 9.2, 0.8], [8.8, 9.3, 1], [11, 9.6, 0.5], [12.5, 9.4, 0.6], [3.2, 12, 0.5], [-2.6, 12.6, 1]]; otlar(K, W, Zd, r, 9000 * M, (q) => { const [a, b, h] = KU[(q() * KU.length) | 0], f = q() * 6.28, e = 0.75 * Math.sqrt(q()); return [a + Math.cos(f) * e, b + Math.sin(f) * e * 0.6, (0.12 + 0.6 * q() * q()) * h]; }, R.ot, "Ot", 1.5);
    obek(Sh, W, "zmOt", KU.map(([a, b, h]) => [a, b, Zd(a, b) + 0.22 * h, 0.42 * h, 0.26 * h]), cep ? 300 : 1300, r, R.ot, 0.05, true, 12);
  }
  o.yap = () => { turbe(); minare(); cami(); cevre(); bosalt(Sh, o, [[-13 * k, 27 * k, -27 * k, 24 * k]]); };
  return cevre30(Sh, o, "mirza-muhammet-kumbeti");
}
