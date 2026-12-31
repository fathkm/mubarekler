// Zeynep Hanım ve Yusuf Kâmil Paşa Türbesi'nin içi. Dayanak: Commons'taki tek iç fotoğraf (girişten bakış).
// Tahminler: giriş yüzünün içi, tavanın üst bölümü. Kalem işleri tek tek kopya değil, aynı düzende çizimdir.
import { cubuk } from "./hudayi.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { canliYap } from "./barok-ortak.js";
import { PI, kar } from "./cimcime-ortak.js";
import { D4 } from "./pasa-ortak.js";
import { renk } from "./yapi.js";
import { silmeCok } from "./surici-orgu.js";
import { icYuz, besikSanduka, yonV } from "./dort-turbe-ortak.js";
import { zykMalzeme, R } from "./zeynep-kamil-doku.js";
import { C, AZ, F, Q, PW, P0, P1, KW, KH } from "./zeynep-kamil.js";

const A = 2.7, BA = 1.31, HD = 0.95, HW = 4.25, HF = 0.5, ZT = 5.06, HT = 1.55; // iç yarım en, ana yüzün yarım eni (sekizgen düzgün değil), süpürgelik üstü, friz altı ve boyu, tavan başı ve yüksekliği
const AC = (A + BA) / Math.SQRT2, BC = (A - BA) / Math.SQRT2; // çapraz yüzün uzaklığı ve yarım eni
export function icKur(S, o, T) {
  const cep = !!S.cep, { pano, yanlar, kutu } = T, G = (a) => "icZyk" + a, Y = (a) => S.b(G(a)), Z = o.g + F, sek = (q) => { const k = q / A, m = BA * k; return [[q, -m], [q, m], [m, q], [-m, q], [-q, m], [-q, -m], [-m, -q], [m, -q]].map(([a, b]) => Q(a, b)); }, ters = (q) => sek(q).reverse();
  Y("Hali").duz(sek(A + 0.02), null, Z + 0.004, R.hali, 1.5);
  // Saçaklı perde başlığı: dalgalı etek, üstte altın yaldızlı taç
  function baslik(M, w, t, b0, d) {
    const n = 24, ust = Array.from({ length: n + 1 }, (_, i) => { const x = -1 + (2 * i) / n; return [w * x, t + 0.15 * Math.exp(-((x / 0.42) ** 2)) + 0.03 * Math.cos(x * PI)]; }), alt = Array.from({ length: n + 1 }, (_, i) => { const x = -1 + (2 * i) / n, q = Math.abs(x); return [w * x, q > 0.8 ? b0 : t - 0.36 - 0.1 * Math.abs(Math.sin(q * 5.2)) - (b0 < t - 0.6 ? 0.16 * q : 0.08 * q)]; }), P = [...alt, ...[...ust].reverse()];
    pano(G("Kumas"), M, P, d, R.perde); yanlar(G("Kumas"), M, [...P, P[0]], d, 0.0, kar(R.perde, 0.75));
    for (let i = 1; i <= n; i++) { const c = (L, e, k, q, renk, ad) => cubuk(S, G(ad), M(L[i - 1][0], L[i - 1][1] + e, d + k), M(L[i][0], L[i][1] + e, d + k), q, renk, 5); c(ust, 0, 0, 0.034, R.altin, "Pirinc"); c(ust, -0.06, 0.01, 0.014, R.altinK, "Pirinc"); c(alt, 0, 0.006, 0.012, kar(R.sari, 0.9), "Kumas"); }
    for (const e of [-1, 0, 1]) for (let j = e ? 1 : 0; j < (e ? 5 : 1); j++) { const u = e * j * 0.062, R0 = 0.05 - j * 0.0065, k = M(u, t + 0.17 * Math.exp(-((u / w / 0.42) ** 2)) + 0.03 - j * 0.004, d + 0.015); S.torna(G("Pirinc"), [k[0], k[1]], [[0.004, k[2] - R0], [R0 * 0.75, k[2] - R0 * 0.6], [R0, k[2]], [R0 * 0.75, k[2] + R0 * 0.6], [0.004, k[2] + R0]], 8, kar(R.altin, j % 2 ? 0.8 : 1)); }
  }
  for (let i = 0; i < 8; i++) {
    const az = AZ - 45 * i, M = icYuz(C, az, i % 2 ? AC : A, Z), ana = i % 2 === 0, B = ana ? BA : BC, uvY = (u, h) => [(u + B) / (2 * B), (h - HD) / (HW - HD)], uvD = (u, h) => [(u + B) / (2 * B), h / HD], kapi = i === 2, h0 = P0 - F, h1 = P1 - F;
    if (kapi) { const w = KW + 0.04, D = [[-w, 0.002], [w, 0.002], [w, KH], [-w, KH]]; for (const [a, b] of [[-B, -w], [w, B]]) { pano(G("Dado"), M, D4(a, b, 0, HD), 0, [1, 1, 1], uvD); pano(G("Yuz"), M, D4(a, b, HD, HW), 0, [1, 1, 1], uvY); } pano(G("Yuz"), M, D4(-w, w, KH, HW), 0, [1, 1, 1], uvY); yanlar(G("Siva"), M, [D[1], D[2], D[3], D[0]], 0, -0.1, R.krem); baslik(M, w + 0.2, KH + 0.16, KH - 0.45, 0.12); }
    else if (ana) { // derin pencere: açık mavi yanlar, yeşil sürme çerçeve
      const w = PW + 0.04, D = D4(-w, w, h0, h1); pano(G("Dado"), M, D4(-B, B, 0, HD), 0, [1, 1, 1], uvD, [D4(-w, w, h0, HD - 0.001)]); pano(G("Yuz"), M, D4(-B, B, HD, HW), 0, [1, 1, 1], uvY, [D4(-w, w, HD + 0.001, h1)]); yanlar(G("Siva"), M, [...D, D[0]], 0, -0.235, R.mavi); pano(G("Bahce"), M, D, -0.235, [1, 1, 1], (u, h) => [(u + w) / (2 * w), (h - h0) / (h1 - h0)]);
      for (const x of [-w + 0.04, 0, w - 0.04]) kutu(G("Ahsap"), M, x, h0, x ? 0.08 : 0.04, h1 - h0, -0.23, -0.17, R.dograma); for (const h of [h0, h0 + 0.52, h0 + 1.02, h0 + 1.56, h1 - 0.08]) kutu(G("Ahsap"), M, 0, h, 2 * w, h === h0 + 1.02 ? 0.08 : 0.045, -0.23, -0.175, R.dograma); if (!cep) for (let j = 1; j < 9; j++) kutu(G("Demir"), M, -w + (j * 2 * w) / 9, h0, 0.014, h1 - h0, -0.233, -0.224, [0.75, 0.78, 0.76]); baslik(M, w + 0.2, 3.2, 2.2, 0.2);
    } else { // çapraz yüz: üstte boyalı pano, altta camlı göz
      const w = 0.42, a = HD + 0.02, b = 1.95, D = D4(-w, w, a, b); pano(G("Dado"), M, D4(-B, B, 0, HD), 0, [1, 1, 1], uvD); pano(G("Kose"), M, D4(-B, B, HD, HW), 0, [1, 1, 1], uvY, [D]); yanlar(G("Ahsap"), M, [...D, D[0]], 0, -0.3, R.morK); pano(G("Cam"), M, D, -0.24, [1, 1, 1]);
      for (const x of [-w + 0.03, 0, w - 0.03]) kutu(G("Ahsap"), M, x, a, 0.05, b - a, -0.24, -0.2, R.dograma); for (const h of [a, a + 0.45, b - 0.05]) kutu(G("Ahsap"), M, 0, h, 2 * w, 0.045, -0.24, -0.2, R.dograma); baslik(M, w + 0.16, 2.24, 1.5, 0.12);
    }
    // Süpürgelik, pencere altı silmesi, köşe çıtası, boyalı friz
    for (const [h, y, d, c] of [[0, 0.14, 0.03, R.morK], [HD - 0.06, 0.1, 0.05, R.mor], [HD, 0.03, 0.065, kar(R.mor, 1.15)]]) for (const [x0, x1] of kapi ? [[-B, -KW - 0.06], [KW + 0.06, B]] : [[-B, B]]) kutu(G("Siva"), M, (x0 + x1) / 2, h, x1 - x0, y, 0, d, c);
    cubuk(S, G("Siva"), M(B, HD, 0), M(B, HW, 0), 0.028, R.mor, 6); pano(G("Friz"), M, D4(-B, B, HW, HW + HF), 0, [1, 1, 1], (u, h) => [(u + B) / (2 * B), (h - HW) / HF]);
    // Tavan dilimi
    const n = cep ? 10 : 18, v = (j) => (j / n) * 1.5472, e = yonV(az), V = (x, j) => { const s = 0.94 * Math.cos(v(j)), q = (ana ? A : AC) * s, u = x * B * s; return [C[0] + e[0] * q + e[1] * u, C[1] + e[1] * q - e[0] * u, Z + ZT + HT * Math.sin(v(j))]; };
    ag(Y("Dilim"), (a, j) => V(a - 1, j), 2, n, () => [1, 1, 1], (a, j) => [0.5 + (a - 1) * 0.5 * Math.cos(v(j)), j / n]); for (let j = 1; j <= n; j++) cubuk(S, G("Siva"), V(1, j - 1), V(1, j), 0.022, R.mor, 5);
  }
  silmeCok(Y("Siva"), ters(A), Z + HW - 0.04, [[0, 0, 0.8], [0.03, 0.02, 0.9], [0.03, 0.04, 1]], R.mor); silmeCok(Y("Siva"), ters(A), Z + HW + HF, [[0, 0, 0.7], [0.05, 0.02, 0.8], [0.06, 0.09, 1], [0.1, 0.11, 0.8], [0.15, 0.17, 0.95], [0.16, 0.27, 1.05], [0.19, 0.29, 0.85], [0.17, 0.33, 1.1]], renk("#a08170"));
  { const h = Z + ZT + HT - 0.05; ag(Y("Gobek"), (i, j) => { const f = (i / 24) * 2 * PI, q = Math.max(0.002, j * 0.25); return [C[0] + Math.sin(f) * q, C[1] + Math.cos(f) * q, h - j * 0.012]; }, 24, 2, () => [1, 1, 1], (i, j) => [0.5 + (j / 4) * Math.sin((i / 24) * 2 * PI), 0.5 + (j / 4) * Math.cos((i / 24) * 2 * PI)]); }
  avize(S, Z + 2.66, Z + ZT + HT - 0.05);
  // Üç sanduka; başları güneybatıda
  const L = 2.8, w = 0.45, h = 0.92; for (const [ct, renk, ad] of [[-1.41, R.lac, "Levha1"], [0, R.bordo, "Levha2"], [1.37, R.visne, null]]) {
    const V = (s, q, y) => [...Q(-(ct + q), s - 1.93), Z + y], t = ad === "Levha2" ? 1.32 : 1.3; besikSanduka(S, G("Kumas"), V, { L, w, h: ad ? h : h + 0.04, t, renk, serit: R.serit, kal: 0.011, ortu: { s0: 0.0, s1: L + 0.03, sark: 0.07, ad: G("Ortu"), sacak: R.sari, dis: 0.045 } });
    if (ad) { const M = (u, y, d = 0) => V(L + 0.02 + d, u, y); pano(G(ad), M, D4(-0.14, 0.14, 0.88, 1.07), 0.012, [1, 1, 1], (u, y) => [(u + 0.14) / 0.28, (y - 0.88) / 0.19]); kutu(G("Pirinc"), M, 0, 0.872, 0.296, 0.206, 0, 0.01, R.pirinc); }
    if (ad === "Levha1") { const p = V(0.14, 0, t); S.torna(G("Kumas"), [p[0], p[1]], [[0.045, p[2] - 0.08], [0.045, p[2] + 0.05], [0.13, p[2] + 0.06], [0.095, p[2] + 0.21], [0.004, p[2] + 0.22]], 18, R.fes); }
  }
}
// Altı kollu küçük billur avize: fotoğrafta yaklaşık 60 cm çapında
function avize(S, y, tavan) {
  const kr = "icKristal", c = C, n = 6, B = [1, 1, 1]; cubuk(S, "icAltin", [...c, y + 0.62], [...c, tavan], 0.006, R.pirinc, 5); S.torna("icAltin", c, [[0.004, y + 0.9], [0.035, y + 0.92], [0.035, y + 0.96], [0.004, y + 0.99]], 12, R.pirinc);
  S.torna(kr, c, [[0.004, y - 0.05], [0.03, y - 0.02], [0.02, y + 0.02], [0.07, y + 0.07], [0.08, y + 0.11], [0.03, y + 0.16], [0.045, y + 0.24], [0.025, y + 0.32], [0.05, y + 0.42], [0.02, y + 0.5], [0.03, y + 0.6], [0.006, y + 0.63]], 14, B);
  for (let i = 0; i < n; i++) { const f = (i / n) * 2 * PI + 0.3, w = (q, h) => [c[0] + Math.cos(f) * q, c[1] + Math.sin(f) * q, y + h], yol = [[0.05, 0.12], [0.12, 0.05], [0.2, 0.04], [0.25, 0.1], [0.25, 0.18]]; for (let j = 1; j < yol.length; j++) cubuk(S, kr, w(...yol[j - 1]), w(...yol[j]), 0.009, B, 6); const p = w(0.25, 0.18), e = [p[0], p[1]];
    S.torna(kr, e, [[0.008, p[2] - 0.01], [0.042, p[2]], [0.045, p[2] + 0.012], [0.012, p[2] + 0.014]], 12, B); S.torna("icAlev", e, [[0.008, p[2] + 0.02], [0.014, p[2] + 0.05], [0.013, p[2] + 0.08], [0.003, p[2] + 0.12]], 8, B); S.torna(kr, e, [[0.022, p[2] + 0.015], [0.036, p[2] + 0.06], [0.028, p[2] + 0.12], [0.038, p[2] + 0.16]], 12, B);
    for (let j = 0; j < 5; j++) { const a = (j / 5) * 2 * PI, x = e[0] + Math.cos(a) * 0.04, z = e[1] + Math.sin(a) * 0.04; cubuk(S, kr, [x, z, p[2]], [x, z, p[2] - 0.075], 0.0045, B, 4); }
    const u = [[0.03, 0.5], [0.09, 0.58], [0.15, 0.55], [0.17, 0.47]]; for (let j = 1; j < u.length; j++) cubuk(S, kr, w(...u[j - 1]), w(...u[j]), 0.006, B, 5); const t = w(0.17, 0.47); cubuk(S, kr, t, [t[0], t[1], t[2] - 0.07], 0.006, B, 4); }
}
export function zykCanli(o, S, K, sahne) {
  const at = (a, b, h) => { const q = [...Q(a, b), o.g + F + h]; return [q[0], q[2], -q[1]]; };
  return canliYap(S, K, sahne, zykMalzeme(S.cep), { at, spot: [1.4, 1.7, 4.0], hedef: [0, -0.4, 0.8], guc: 8, isik: [["#fff0dc", [0, 0, 3.0], 3.6, 8], ["#f2f1ee", [0, 1.6, 2.4], 1.9, 6], ["#fff1dd", [0, 0, 4.4], 1.8, 5]], gun: ["icZykBahce"], bas: [["icAlev", 2.2]], kam: [0, 1.9, 1.7], icerde(x, y, h) { return Math.hypot(x - C[0], y - C[1]) < 3.3 && h > o.g + 0.4 && h < o.g + 7.4; } });
}
