// ALİHAN DEDE TÜRBESİ (Tire, Yeni Cami'nin güneyi): sokak köşesindeki iki katlı eski zaviye yapısı; türbe alt kattadır.
// Dayanak: Commons'taki tek fotoğraf (sokağa bakan iki yüz ile köşe pahı). Kamera 18 noktadan çözüldü; yön ve yer, sokağın ucunda görünen
// Yeni Cami kubbesinden ve kavşaktan bulundu. Tahmin: arka yüzler, üst örtünün arkası, komşu evlerin görünmeyen yüzleri, sokağın devamı, içi.
// Yerel eksen: a ana yüze bakınca sağ, b sokağa doğru; başlangıç noktası ana yüzle pahın birleştiği köşe, h o köşenin dibinden yukarı.
import { yum } from "./bursa-ortak.js";
import { kar, PI, aralikAc } from "./cimcime-ortak.js";
import { eksen, sahneO, bosalt, takimla, D4 } from "./sahabe-ortak.js";
import { duvarSil } from "./vezir-ortak.js";
import { T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { cimen } from "./bulut-a-hazire.js";
import { cokgenOrgu } from "./bulut-a-orgu.js";
import { arac, u4 } from "./bulut-a-ege.js";
import { alMalzeme, ON, YAN } from "./alihan-dede-doku.js";
import { komsuYapi, direk } from "./bulut-a-cevre.js";

const R = {
  tas: T_(["#7a6552", "#6a5646", "#8b765f", "#5f5044", "#84694f", "#958470"]), har: renk("#6d5a48"), kir: T_(["#a5634a", "#92533f", "#b57654", "#7d4a3c", "#a87f62"]), ahs: renk("#4a3a30"), ahs2: T_(["#5b4a40", "#4c3d35", "#675548", "#54443b"]), bet: renk("#a59c86"), beyaz: renk("#d6d0c1"), koy: renk("#14100d"), dem: renk("#8fa59b"), sari: renk("#a99a6c"),
  mavi: renk("#73869c"), pembe: renk("#94777a"), kal: T_(["#8f8f8c", "#838381", "#9a9a96", "#787876"]), kd: renk("#62625f"), top: renk("#8c7a5e"), ot: T_(["#8a8a4c", "#6f7f3c"]), al: renk("#93453b"), tamb: renk("#8a6248"), kasa: renk("#d9d4c8")
};
const CX = 0.77, CY = 0.24, D = 4.49, W = 6.78, HT = 4.8, A0 = -7.5, A1 = 11.5, B0 = -21, B1 = 9;
const zz = (a, b) => 0.028 * Math.max(-3, Math.min(8, a)) + (b > 0 ? 0.045 * Math.min(8, b) : b > -4.73 ? 0.088 * b : -0.416 + 0.17 * (Math.max(-13, b) + 4.73));

export function alihanDede(S) {
  const X = eksen(S, [-15.3, -3.05], 153, [W / 2, D / 2], 0.1), { P, ab, W: V, g, hat, pol } = X, cep = !!S.cep, CC = [3, -2.3], ev = (a, b, k = 0) => a > -CX - k && a < W + k && b > -CY - D - k && b < k, alan = (a, b, k = 0) => a > A0 - k && a < A1 + k && b > B0 - k && b < B1 + k;
  const o = sahneO(S, X, {
    merkez: P(...CC), yari: 5.5, tepe: 8.2, alttan: 1, vakit: "ogle", icMalzeme: () => alMalzeme(S.cep), hedefKay: P(1.0, -1.6).map((v, i) => v - P(...CC)[i]), bakisAyar: { u: -0.6, e: 0.05, d: 13, dik: { s: -0.72, e: 0.06, d: 15 } }, yayDar: [-2, 2], yama: { m: P(2, -5), y: 36 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.max(A0 - a, a - A1, B0 - b, b - B1), z = g + zz(a, b) - (d < 0.3 ? 0.12 : 0); return z + (h - z) * yum(0.3, 6, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (ev(a, b, 0.35) || (a > -CX - 0.3 && b < -4)) return false; return alan(a, b) ? true : undefined; },
    dolu: [pol([[-CX, -CY], [0, 0], [W, 0], [W, -CY - D], [-CX, -CY - D]]), pol([[-CX, -4.8], [4, -4.8], [4, -20], [-CX, -20]])], sil: (q) => { const [a, b] = ab(...q.m); return alan(a, b, 1) || (a < -2 && a > -16 && b > 3 && b < 19) || (a > -4 && a < 9 && b > 3 && b < 13) || (a < -6 && a > -20 && b > -16 && b < 8); }, alan: [["zemin", pol([[A0, B1], [A1, B1], [A1, B0], [A0, B0]])]], agac: [], yuru: [...P(-3, 4), ...P(4, 3)]
  });
  o.ziyaret = () => [
    { yol: [V(-4.4, 7.2, 1.75), V(-3.2, 5.9, 1.75)], bak: V(1.8, -0.6, 2.7), ad: "Köşedeki eski yapı", yazi: "Tire’de, Yeni Cami’nin güneyindeki sokak köşesindeyiz. Bu iki katlı yapı eski bir zaviyedir; Alihan Dede’nin türbesi alt katındadır." },
    { yol: [V(0.2, 3.6, 1.75), V(0.9, 2.9, 1.75)], bak: V(0.9, 0, 1.7), ad: "Ahşap kapı", yazi: "Fotoğrafta ahşap kapı kapalıdır, üst katın pencereleri de tahtayla örtülüdür. İçerinin fotoğrafı olmadığı için ziyaret kapıda biter; içi çizilmedi." },
    { yol: [V(3.8, 3.6, 1.8), V(4.2, 2.8, 1.8)], bak: V(4.24, 0, 1.3), ad: "Alt kat penceresi", yazi: "Demir parmaklıklı küçük pencere alt kata açılır. Rivayete göre burada, 1330 yılında vefat eden oğlu Hoca Hasan da yatar." },
    { yol: [V(0.4, 5.4, 1.8), V(-0.6, 5.8, 1.8)], bak: V(3, -0.8, 3.6), ad: "Alihan Dede", yazi: "Alihan Dede’nin Horasan’dan geldiği anlatılır. Zaviyesiyle anılan bu derviş hakkında kaynaklarda başka ayrıntı bulunmaz." },
    { yol: [V(-2.4, 5.6, 1.8), V(-3.0, 6.2, 1.8)], bak: V(1.8, -0.6, 2.7), ad: "Dua", yazi: "Alihan Dede’ye ve oğluna bir Fâtiha okunur. Arka yüzler ile yanındaki evler sade ve yaklaşık çizildi." }
  ];
  o.insan = () => [];
  takimla(S, "al", o, R.tas, R.har, 1330); const { r, T_: T } = o, { Y, sec, pano, yanlar } = T, Q = arac(S, "al", X, [0, 0], r, T), { kut, cb } = Q, BIR = [1, 1, 1];
  const kesik = (u0, u1, h, q, f) => { const n = Math.round((u1 - u0) / 0.14), L = []; for (let i = 0; i <= n; i++) L.push([u0 + ((u1 - u0) * i) / n, h(u0 + ((u1 - u0) * i) / n) + (r() - 0.5) * q * f]); return L; };
  // Kutu: a0..a1, b0..b1, h0..h1; renk; sokağa bakan yüzleri
  const kutu = (a0, a1, b0, b1, h0, h1, c, ad = "alSiva") => { const K = [[a0, b1], [a1, b1], [a1, b0], [a0, b0]]; for (let i = 0; i < 4; i++) { const M = hat(K[i], K[(i + 1) % 4]); pano(ad, M, D4(0, M.l, h0, h1), 0, c); } };
  function cephe() {
    const M = hat([0, 0], [W, 0]), uv = (E, u0 = 0) => (u, h) => [(u + u0) / E.w, (h - E.h0) / (E.h1 - E.h0)];
    const KP = D4(0.13, 1.08, 0.35, 2.44), NS = D4(0.62, 1.07, 3.14, 3.79), AP = D4(3.92, 4.56, 0.39, 1.45), alt = kesik(0, W, (u) => (u < 1.2 ? 0.16 : u < 4.7 ? 0.3 : 0.62) + 0.1 * Math.sin(u * 2.7) + 0.07 * Math.sin(u * 6.1), 0.12, 1).map(([u, h]) => [u, u > 3.7 && u < 4.8 ? Math.min(h, 0.3) : h > 0.33 && u < 1.25 ? 0.2 : h]);
    // Sıvanın döküldüğü dipte moloz taş örgü
    cokgenOrgu(T, "al", M, 0, W, -0.35, 1.2, { g: 0.24, h: 0.09, derz: 0.01, cik: 0.0, kal: 0.03, cift: 0.2, H: R.har, K: R.tas }, [[0.1, 1.1, 0.3, 1.3], [3.8, 4.65, 0.3, 1.3]], r); pano("alHarc", M, D4(0.1, 1.1, 0.0, 0.36), 0.0, R.har);
    pano("alOn", M, [...alt, [W, HT + 0.1], [0, HT + 0.1]], 0.045, BIR, uv(ON), [KP, NS, AP]); for (let i = 0; i < alt.length - 1; i++) { const [p, q] = [alt[i], alt[i + 1]]; Y("Harc").dort(M(p[0], p[1], 0), M(q[0], q[1], 0), M(q[0], q[1], 0.045), M(p[0], p[1], 0.045), u4, R.har); }
    const oyuk = (L, d, c, dip, k) => { yanlar(k, M, [...L, L[0]].reverse(), 0.045, d, c); pano(dip[0], M, L, d, dip[1]); };
    // Kapı: dikey tahtalar, taş eşik, beton lento
    oyuk(KP, -0.14, kar(R.bet, 0.8), ["alAhsap", R.koy], "alSiva"); for (let i = 0; i < 9; i++) kut("Ahsap", M, 0.14 + i * 0.1035, 0.14 + (i + 1) * 0.1035 - 0.008, 0.37, 2.4, -0.09 - (i % 2) * 0.006, kar(sec(R.ahs2), 0.8 + r() * 0.15), -0.14); kut("Ahsap", M, 0.13, 1.08, 2.38, 2.44, -0.05, R.ahs, -0.14); for (const h of [0.75, 2.1]) kut("Demir", M, 1.0, 1.05, h, h + 0.13, -0.07, R.kasa, -0.09); kut("Mermer", M, 0.05, 1.14, 0.29, 0.37, 0.1, kar(R.beyaz, 0.85), -0.14); kut("Beton", M, -0.02, 1.22, 2.44, 2.66, 0.1, R.bet, 0.04); kut("Beton", M, 1.08, 1.2, 0.35, 2.44, 0.09, kar(R.bet, 1.08), 0.04); kut("Beton", M, 0, 0.13, 0.35, 2.44, 0.08, kar(R.bet, 0.85), 0.04); kut("Beton", M, -0.01, 1.16, 3.08, 3.14, 0.09, kar(R.bet, 0.92), 0.04);
    // Kapı üstündeki küçük pencere
    oyuk(NS, -0.45, kar(R.sari, 0.9), ["alSiva", kar(R.koy, 1.2)], "alSiva"); kut("Ahsap", M, 0.6, 1.1, 3.79, 3.84, 0.06, R.ahs, -0.3);
    // Tahtayla örtülü iki pencere
    for (const [u0, u1, h0, h1, e] of [[3.28, 4.34, 2.29, 3.52, 0.02], [4.85, 5.8, 2.18, 3.46, -0.03]]) { pano("alAhsap", M, D4(u0, u1, h0, h1), 0.05, R.koy); const n = 9; for (let i = 0; i < n; i++) { const a = h0 + ((h1 - h0) * i) / n, z = a + (h1 - h0) / n - 0.008, x = (r() - 0.5) * 0.03, L = [[u0 + x, a], [u1 + x + (r() - 0.5) * 0.03, a + e * 0.4], [u1 + x, z + e * 0.4], [u0 + x, z]], d = 0.07 + r() * 0.015; pano("alAhsap", M, L, d, kar(sec(R.ahs2), 0.72 + r() * 0.3), (u, h) => [h * 2, u * 0.7]); yanlar("alAhsap", M, [...L, L[0]], d, 0.045, R.ahs); } if (e > 0) kut("Ahsap", M, u0 - 0.03, u1 - 0.02, h1, h1 + 0.13, 0.065, kar(R.bet, 0.9), 0.04); }
    // Alt kat penceresi
    oyuk(AP, -0.2, R.beyaz, ["alCam", R.koy], "alSiva"); kut("Mermer", M, 3.86, 4.64, 0.3, 0.39, 0.09, R.beyaz, -0.1); const F = (u, h) => { const q = M(u, h, -0.02), [a, b] = ab(q[0], q[1]); return [a, b, h]; }; for (let i = 0; i <= 5; i++) cb("Demir", F(3.93 + i * 0.124, 0.39), F(3.93 + i * 0.124, 1.45), 0.008, R.dem, 5); for (let i = 0; i < 7; i++) cb("Demir", F(3.92, 0.46 + i * 0.152), F(4.56, 0.46 + i * 0.152), 0.008, R.dem, 5);
    // Sol yüz ve köşe pahı
    const L0 = hat([-CX, -CY - D], [-CX, -CY]), L1 = hat([-CX, -CY], [0, 0]); for (const [N, u0, dp] of [[L0, 0, (u) => -0.12 + 0.14 * Math.sin(u * 1.9) + 0.02 * u], [L1, D, (u) => 0.42 + 0.16 * Math.sin(u * 5 + 1)]]) { cokgenOrgu(T, "al", N, 0, N.l, -0.9, 0.85, { g: 0.24, h: 0.09, derz: 0.01, cik: 0, kal: 0.03, cift: 0.2, H: R.har, K: R.tas }, [], r); const e = kesik(0, N.l, dp, 0.1, 1); pano("alYan", N, [...e, [N.l, HT + 0.1], [0, HT + 0.1]], 0.045, BIR, uv(YAN, u0)); for (let i = 0; i < e.length - 1; i++) Y("Harc").dort(N(...e[i], 0), N(...e[i + 1], 0), N(...e[i + 1], 0.045), N(...e[i], 0.045), u4, R.har); }
    cb("Siva", [-CX, -CY, 1.2], [-CX, -CY, HT], 0.045, renk("#a69d86"), 8); cb("Siva", [0, 0, 1.2], [0, 0, 2.4], 0.05, renk("#9d927c"), 8); cb("Siva", [0, 0, 2.66], [0, 0, HT], 0.05, renk("#a3977f"), 8); cb("Demir", [-0.02, 0.1, 0], [-0.02, 0.1, 0.95], 0.018, renk("#8a7f74"), 6);
    for (const [p, q] of [[[W, 0], [W, -6.4]], [[W, -6.4], [1.9, -6.4]], [[1.9, -6.4], [1.9, -CY - D]], [[1.9, -CY - D], [-CX, -CY - D]]]) { const N = hat(p, q); pano("alSiva", N, D4(0, N.l, -0.9, HT + 0.1), 0, renk("#b5a994")); }
    // Çatı: ahşap saçak altı ve alaturka kiremit
    const z0 = HT + 0.02, e = 0.32, O = [[-CX - e, -CY - D - 0.25], [-CX - e, -CY + 0.12], [-0.18, e], [W + e, e], [W + e, -6.7]], I = [[1.8, -4.1], [1.8, -1.3], [1.8, -1.3], [6.3, -1.3], [6.3, -5.4]], E2 = { k: 0.19, boy: 0.33, kab: 0.06 }; for (let i = 0; i < 5; i++) { const j = (i + 1) % 5; Q.kiremit("Kiremit", [...O[i], z0 + 0.1], [...O[j], z0 + 0.1], [...I[j], z0 + 0.85], [...I[i], z0 + 0.85], R.kir, E2); const N = hat(O[i], O[j]); kut("Ahsap", N, 0, N.l, z0 - 0.02, z0 + 0.07, 0, R.ahs, -0.03); cb("Kiremit", [...O[i], z0 + 0.15], [...I[i], z0 + 0.9], 0.075, sec(R.kir), 8); }
    const G = O.map((p) => V(...p, z0)); for (let i = 1; i < 4; i++) Y("Ahsap").dort(G[0], G[i + 1], G[i], G[0], [0, 0, 2, 0, 2, 2, 0, 2], R.ahs2[1]); { const Z = I.map((p) => V(...p, z0 + 0.84)); Y("Harc").dort(Z[0], Z[1], Z[3], Z[4], u4, R.har); }
    // Alçak kasnak ve kiremit kaplı basık kubbe
    const C = [5.35, -3.55], KS = [[-2.5, 1.3], [-0.6, 2.05], [1.38, 2.52], [1.5, 0.6], [1.5, -2.2], [-1.2, -2.6], [-2.6, -2.2], [-2.75, -0.6]], sek = (k) => KS.map(([x, y]) => [C[0] + x * k, C[1] + y * k]), K = sek(1); for (let i = 0; i < 8; i++) { const N = hat(K[i], K[(i + 1) % 8]); if (N.l > 0.1) pano("alSiva", N, D4(0, N.l, z0, 6.2), 0, kar(R.tamb, i < 1 ? 1.3 : i === 1 ? 1.05 : 0.9)); }
    const Z = [[1.05, 6.16], [0.72, 6.84], [0.38, 7.42], [0.06, 7.8]]; for (let t = 0; t < 3; t++) { const A = sek(Z[t][0]), B = sek(Z[t + 1][0]); for (let i = 0; i < 8; i++) { const j = (i + 1) % 8; if (Math.hypot(A[i][0] - A[j][0], A[i][1] - A[j][1]) < 0.1) continue; Q.kiremit("Kiremit", [...A[i], Z[t][1]], [...A[j], Z[t][1]], [...B[j], Z[t + 1][1]], [...B[i], Z[t + 1][1]], R.kir, { ...E2, k: 0.19 * (t > 1 ? 0.8 : 1) }); } } { const A = sek(1.05).map((p) => V(...p, 6.15)); for (let i = 1; i < 7; i++) Y("Ahsap").dort(A[0], A[i + 1], A[i], A[0], u4, R.ahs); }
    S.torna("alMermer", P(...C), [[0.24, g + 7.7], [0.22, g + 7.82], [0.12, g + 7.86], [0.1, g + 7.94], [0.09, g + 8.26], [0.055, g + 8.32], [0.005, g + 8.33]], 14, R.beyaz);
  }
  function komsu() {
    // Sağdaki moloz bahçe duvarı
    const M = hat([W, -0.3], [W + 4.6, -0.3]); cokgenOrgu(T, "al", M, 0, 4.6, -0.2, 2.35, { g: 0.32, h: 0.11, derz: 0.012, cik: 0, kal: 0.05, cift: 0.2, H: kar(R.har, 0.7), renk: () => kar(sec(R.tas), 0.8) }, [], r); kut("Tas", M, 0, 4.6, 2.35, 2.42, 0.06, R.tas[0], -0.4); pano("alHarc", hat([W + 4.6, -0.7], [W, -0.7]), D4(0, 4.6, -0.8, 2.4), 0, R.har);
    // Arkadaki alçak mavi ev ve kiremitli pembe ev: sade
    kutu(-CX, 1.85, -12.6, -4.75, -2.1, 2.12, R.mavi); const N = hat([-CX, -12.6], [-CX, -4.75]); for (const [b, w, h0, h1] of [[-10.3, 0.55, 0.0, 1.5], [-6.3, 0.42, 0.35, 1.55]]) { const u = b + 12.6; kut("Ahsap", N, u - w - 0.06, u + w + 0.06, h0 - 0.06, h1 + 0.06, 0.03, kar(R.mavi, 1.2)); pano("alCam", N, D4(u - w, u + w, h0, h1), 0.035, R.koy); for (let i = 1; i < 6; i++) kut("Demir", N, u - w + (i * w) / 3 - 0.008, u - w + (i * w) / 3 + 0.008, h0, h1, 0.06, R.koy); } Q.kiremit("Kiremit", [-CX - 0.25, -12.6, 2.14], [-CX - 0.25, -4.75, 2.14], [1.85, -4.75, 2.8], [1.85, -12.6, 2.8], R.kir, { k: 0.21, boy: 0.36, kab: 0.06 });
    kutu(-CX, 6, -20.4, -12.8, -2.4, 4.4, R.pembe); const U = hat([-CX, -20.4], [-CX, -12.8]), Y2 = hat([-CX, -12.8], [6, -12.8]); for (const [Nn, L] of [[U, [1.6, 3.8, 6]], [Y2, [2, 4.8]]]) for (const u of L) for (const h of [-0.6, 2.3]) { if (Nn === Y2 && h < 0) continue; kut("Ahsap", Nn, u - 0.55, u + 0.55, h - 0.08, h + 1.38, 0.05, R.kasa); pano("alCam", Nn, D4(u - 0.45, u + 0.45, h, h + 1.3), 0.055, R.koy); kut("Ahsap", Nn, u - 0.03, u + 0.03, h, h + 1.3, 0.07, R.kasa); } kut("Beton", U, 0, U.l, 1.1, 1.3, 0.12, R.kasa); { const a0 = -CX - 0.45, a1 = 6.4, b0 = -20.8, b1 = -12.35, w = (a1 - a0) / 2, m = (a0 + a1) / 2, z = 4.4, E = [[a0, b1], [a1, b1], [a1, b0], [a0, b0]], t = [[m, b1 - w], [m, b1 - w], [m, b0 + w], [m, b0 + w]]; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; Q.kiremit("Kiremit", [...E[i], z], [...E[j], z], [...t[j], z + 1.5], [...t[i], z + 1.5], R.kir, { k: 0.22, boy: 0.38, kab: 0.06 }); } Y("Ahsap").dort(V(...E[3], z - 0.02), V(...E[2], z - 0.02), V(...E[1], z - 0.02), V(...E[0], z - 0.02), u4, R.kasa); }
  }
  function zemin() {
    const yol = (a, b) => a < -CX - 0.05 || b > 0.05, s = cep ? 0.24 : 0.17; for (let i = Math.floor(A0 / s); i * s < A1; i++) for (let j = Math.floor(B0 / s); j * s < B1; j++) { const a = (i + (j % 2 ? 0.5 : 0)) * s, b = j * s; if (!yol(a, b) || a < A0 || (a > -CX - 0.1 && a < 0.1 && b < 0.15 + a * 0.3 && b > -CY)) continue; const w = s * 0.475, l = s * 0.47, L = [[a - w, b - l], [a + w, b - l], [a + w, b + l], [a - w, b + l]]; Y("Tas").dort(...L.map(([x, y]) => V(x, y, zz(x, y) + 0.004 * r())), u4, kar(sec(R.kal), 0.92 + r() * 0.12)); }
    Q.ortu("Harc", A0, A1, B0, B1, 0.5, (a, b, u) => (!u && a > -CX + 0.4 && a < W - 0.4 && b < -0.6 && b > -4.4 ? null : [zz(a, b) - 0.012, yol(a, b) ? R.kd : R.top]), 2);
    cimen(S, "alYap", V, cep ? 150 : 500, (k) => (k() < 0.7 ? [k() * W, 0.04 + k() * 0.12] : [-CX - 0.05 - k() * 0.1, -k() * 4.6]), r, R.ot, [0.03, 0.14], zz); cimen(S, "alYap", V, cep ? 400 : 1400, (k) => [W + 0.3 + k() * 4, -1 - k() * 14], r, R.ot, [0.08, 0.3], zz);
  }
  o.yap = () => { const ic = (x, y) => alan(...ab(x, y)); aralikAc(S, o, ic); duvarSil(S, ic); bosalt(S, o, [[A0, A1, B0, B1]]); cephe(); komsu(); zemin();
    // Sokağın karşı yanındaki iki katlı koyu yeşil ev ile ardındaki kahverengi ev: fotoğrafta yalnız sokağa bakan yüzleri görünür, gerisi yaklaşık
    const E = (Q, z, H, c, ek) => komsuYapi(S, (p, q) => { const M = hat(p, q); return Object.assign((u, h, d) => M(u, h + z, d), { l: M.l }); }, Q, H, { c: renk(c), kat: [0.9, 3.7], pen: [0.85, 1.35], ara: 2.3, cati: renk("#8a5a47"), h0: -1.5, ...ek });
    E([[-7.9, 3.2], [-7.9, -5.4], [-15, -5.4], [-15, 3.2]], -0.3, 6.2, "#456b58", { cer: renk("#c9cdbf"), silme: [3.0] }); E([[-7.7, -5.6], [-7.7, -13], [-14, -13], [-14, -5.6]], -1.5, 5.8, "#8a6255", { cer: renk("#d8d0c2"), silme: [3.0] }); direk(S, V, -3.1, -9.5, { H: 6.5, q: 0.05, L: 0.6, h0: zz(-3.1, -9.5), c: renk("#9aa0a2") }); };
  return o;
}
