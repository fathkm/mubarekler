// AHİ ŞERAFEDDİN TÜRBESİ (Ankara, Samanpazarı): devşirme taşlı kare gövde, sekizgen kasnak ve tuğla külah; çevresinde avlu, zaviye ve Aslanhane Camii
// Dayanak: Wikimedia Commons'un serbest lisanslı fotoğrafları (türbe 2012 ve onarım sonrası, içi, zaviye 2023-2026, cami 2019-2023) ve OSM planı.
// Türbenin bugünkü hâli esas alındı: 2012 fotoğrafındaki metal külah onarımda tuğla örtüye çevrilmiştir. Yükseklikler fotoğraf oranındandır.
// Yerel eksen K(a, b): başlangıç türbenin ortası, a doğuya, b kapıya (kuzeye). M(s, n): caminin kuzey yüzü, s kuzeydoğu köşesinden batıya, n dışarı.
import * as THREE from "three";
import { renk, B, uz, ccw, icinde, cokgenP } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { yuz, yum, sekilN, dortN, kemerN, cokTorna } from "./bursa-ortak.js";
import { ahiIc, ahiCanli } from "./ahi-serafeddin-ic.js";
import { ahiMalzeme } from "./ahi-serafeddin-doku.js";
import { ahiCami } from "./ahi-serafeddin-cami.js";
import { cevre30, YES } from "./cevre30.js";
import { renkAyar } from "./renk31.js";

const KS = 1 / Math.cos(Math.PI / 8), HY = 3.85, DH = 4.9, OA = 3.5, OH = 6.8; // köşe katsayısı, kare yarısı, kare gövde üstü, sekizgen apotemi ve üstü
export const DEM = renk("#1f2021"), AH = renk("#6b3a22"), MER = renk("#f1efe8"), KC = renk("#e2b49c");
export const kemP = (w, y0, y1, h, n = 16, x = 0) => [[x - w, y0], [x + w, y0], ...kemerN(w, h, y1, n, x).reverse()];
export const yuvP = (w, y0, y1, n = 16, x = 0) => [[x - w, y0], [x + w, y0], ...Array.from({ length: n + 1 }, (_, i) => [x + w * Math.cos((i / n) * Math.PI), y1 + w * Math.sin((i / n) * Math.PI)])];

// Tek tek örülmüş taşlar: her taşın pahı, rengi ve çıkıntısı ayrıdır. dl: boş bırakılacak dikdörtgenler
export function orgu(S, F, ad, { x0, x1, y0, y1, sira = [0.3, 0.6], en = [0.4, 1.1], dl = [], ren, tohum = 1, z = 0, kab = 0.06, derz = 0.028, oyn = 0 }) {
  const r = rasgele(tohum), Y = S.b(ad), V = F.V; let y = y0;
  while (y < y1 - 0.06) {
    let h = Math.min(y1 - y, sira[0] + r() * (sira[1] - sira[0])); for (const d of dl) for (const e of [d[2], d[3]]) if (e > y + 0.05 && e < y + h) h = e - y; if (y1 - y - h < 0.16) h = y1 - y;
    let ara = [[x0, x1]]; for (const d of dl) if (Math.min(d[3], y + h) - Math.max(d[2], y) > 0.055) ara = ara.flatMap(([a, b]) => (d[1] <= a || d[0] >= b ? [[a, b]] : [[a, d[0]], [d[1], b]].filter(([p, q]) => q - p > 0.05)));
    for (const [a, b] of ara) {
      let x = a; while (x < b - 0.02) {
        let w = en[0] + r() * (en[1] - en[0]); if (b - x - w < en[0] * 0.7) w = b - x;
        const q = derz / 2, e = Math.min(0.022, w * 0.1), X0 = x + q, X1 = x + w - q, Y0 = y + q, Y1 = y + h - q, k = z + kab * (0.45 + r() * 0.75), c = ren(r, (X0 + X1) / 2, (Y0 + Y1) / 2), u = r() * 3, v = r() * 3, sp = oyn ? Array.from({ length: 4 }, () => [(r() - 0.5) * oyn, (r() - 0.5) * oyn]) : null, sap = ([p, s], i) => (sp ? [p + sp[i][0], s + sp[i][1]] : [p, s]), D = dortN(X0, X1, Y0, Y1).map(sap), I = dortN(X0 + e, X1 - e, Y0 + e, Y1 - e).map(sap).map(([p, s]) => [p + (r() - 0.5) * 0.012, s + (r() - 0.5) * 0.012]);
        Y.dort(...I.map((p) => V(...p, k)), [u, v, u + w * 0.5, v, u + w * 0.5, v + h * 0.5, u, v + h * 0.5], c); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; Y.dort(V(...D[i], z - 0.012), V(...D[j], z - 0.012), V(...I[j], k), V(...I[i], k), [u, v, u + 0.3, v, u + 0.3, v + 0.02, u, v + 0.02], c); } x += w;
      }
    } y += h;
  }
}
export const TB = ["#eeeae2", "#e2ded6", "#f4f1ea", "#d8d4cc"].map(renk), TK = ["#9c8a7b", "#8a786b", "#a89787", "#917f71", "#7d6c60"].map(renk), TR = ["#93604e", "#9c6a55", "#865645"].map(renk), TG = ["#99948d", "#aaa49b"].map(renk), sec = (r, L) => L[(r() * L.length) | 0];
export const karis = (ak, kz = 0.07) => (r, x, y) => { const q = r(), a = typeof ak === "function" ? ak(x, y) : ak; return q < a ? sec(r, TB) : q < a + kz ? sec(r, TR) : q < a + kz + 0.08 ? sec(r, TG) : sec(r, TK); };

// Eğimi izleyen demir korkuluk ve taş istinat duvarı
export function demirHat(S, p, q, y0, y1) { const L = uz(p, q), n = Math.max(2, Math.round(L / 0.15)), at = (t, h) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, y0 + (y1 - y0) * t + h]; for (const h of [0.1, 0.86]) cubuk(S, "demir", at(0, h), at(1, h), 0.016, DEM, 5); for (let i = 0; i <= n; i++) { const dr = i % 14 === 0 || i === n; cubuk(S, "demir", at(i / n, 0), at(i / n, dr ? 1.12 : 1.05), dr ? 0.026 : 0.009, DEM, dr ? 6 : 4); } }
export function tasHat(S, p, q, ust, { kal = 0.42, dem = true, dip = 1.4 } = {}) {
  (S.duvarHat ||= []).push([p, q]); const L = uz(p, q), u = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], n = Math.max(1, Math.round(L / 1.5));
  for (let i = 0; i < n; i++) { const c = [p[0] + u[0] * L * ((i + 0.5) / n), p[1] + u[1] * L * ((i + 0.5) / n)], y = ust(c), d = Math.min(S.h(c[0] - u[1] * 0.6, c[1] + u[0] * 0.6), S.h(c[0] + u[1] * 0.6, c[1] - u[0] * 0.6)) - dip; S.kutu("ahMoloz", c, u, d, L / n + 0.004, kal, y - d, renk(["#f0e6de", "#e6dbd2"][i % 2])); S.kutu("ahTas", c, u, y, L / n - 0.012, kal + 0.12, 0.1, TK[i % 5]); }
  if (dem) demirHat(S, p, q, ust(p) + 0.1, ust(q) + 0.1);
}
export function sokakFeneri(S, p, h, H = 3) { S.kademe("demir", p, [[0.09, h - 0.1], [0.09, h + 0.4], [0.045, h + 0.5], [0.04, h + H]], 8, DEM); S.torna("fener", p, [[0.08, h + H], [0.15, h + H + 0.32], [0.14, h + H + 0.34]], 6); S.torna("demir", p, [[0.17, h + H + 0.33], [0.02, h + H + 0.55]], 6, DEM); S.lambaNok.push([...p, h + H + 0.2]); }

export function ahiSerafeddin(S) {
  const T = [0.17, 0.02], A = [0.997, 0.078], N = [-0.078, 0.997], K = (a, b) => [T[0] + A[0] * a + N[0] * b, T[1] + A[1] * a + N[1] * b], ab = (x, y) => { const X = x - T[0], Y = y - T[1]; return [X * A[0] + Y * A[1], X * N[0] + Y * N[1]]; };
  const g = S.ham(0.4, 5) - 0.55, gG = g - 1.15, P = g + 0.2, faz = Math.atan2(N[1], N[0]) - Math.PI / 8, sek8 = (ap) => cokgenP(T, ap * KS, 8, faz), eng = [], w = (a, b, h) => [...K(a, b), g + h], kp = (L) => ccw(L.map((q) => K(...q)));
  const e1 = [-0.9963, 0.0859], en = [0.0859, 0.9963], M0 = [-13.1, -27.1], M = (s, n) => [M0[0] + e1[0] * s + en[0] * n, M0[1] + e1[1] * s + en[1] * n], mp = (s0, s1, n0, n1) => ccw([M(s0, n0), M(s1, n0), M(s1, n1), M(s0, n1)]), gm = S.ham(...M(11, 2)); // cami
  const avlu = ccw([[-6.7, -5.4], [-5.2, 0.7], [-5, 8.1], [6.3, 6.3], [7.7, -3.2], [12.4, -3.2], [10, -10.1], [-8.4, -11.5], [-9.6, -12.4], [-10.6, -5.2]]);
  const pm = (q, d) => [-12.7 + 0.547 * q - 0.837 * d, -18.2 - 0.837 * q - 0.547 * d], gz = S.ham(...pm(0, 4.2)) + 2.05, pp = (q0, q1, d0, d1) => ccw([pm(q0, d0), pm(q1, d0), pm(q1, d1), pm(q0, d1)]); // zaviye girişi: q güneydoğuya, d caddeye
  const kenar = (p, x, y) => { let m = 1e9; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const a = p[j], b = p[i], ex = b[0] - a[0], ey = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * ex + (y - a[1]) * ey) / (ex * ex + ey * ey))); m = Math.min(m, Math.hypot(a[0] + ex * t - x, a[1] + ey * t - y)); } return m; };
  const avluH = (x, y) => { const [a, b] = ab(x, y); if (Math.abs(a) < 3.3 && b > -3.2 && b < 4) return g; return gG - Math.max(0, -b - 5) * 0.05 + (g - gG) * yum(-4.4, 3.4, b); };
  const onM = ccw([M(-0.4, -1), M(26, -1), M(26, 7.4), M(6, 7.4), M(2.3, 3.2), M(-0.4, 1.6)]), yer = (x, y, h) => {
    if (Math.hypot(x, y) < 22) { const d = icinde(avlu, x, y) ? 0 : kenar(avlu, x, y); if (d < 0.9) return avluH(x, y) * (1 - d / 0.9) + h * (d / 0.9); }
    if (Math.hypot(x + 26, y + 26) < 24) { const d = icinde(onM, x, y) ? 0 : kenar(onM, x, y); if (d < 2.6) return gm + (h - gm) * yum(0, 2.6, d); } return h;
  };
  const kapiA = -1.42, serbest = (x, y) => { const [a, b] = ab(x, y); if (Math.abs(a) > 4.2 || Math.abs(b) > 4.6) return; if (Math.abs(a - kapiA) < 0.32 && b > 2.3 && b < 4.5) return true; if (Math.abs(a) < 2.72 && Math.abs(b) < 2.72) return !eng.some(([p, q, r, s]) => a > p && a < q && b > r && b < s); if (Math.abs(a) < HY && Math.abs(b) < HY) return false; };
  const wm = (s, n, h) => [...M(s, n), gm + h], hh = (x, y, e = 1.7) => [x, y, S.h(x, y) + e];
  const o = {
    merkez: T, T: K, yari: 5.2, on: [0.35, 0.94], yer, serbest, icKat: P, P, g, K, ab, A, N, M, e1, en, gm, pm, pp, gz, icMerkez: T, eng, faz, sek8, pen: [[0.6, 0.42, 1.25, 2.58], [0.7, 0.4, 0.75, 1.95], null, [-0.6, 0.36, 1.35, 2.35]], tepe: 12.6, vakit: "ogle", KS, HY, DH, OA, OH, kapiA,
    sil: (b) => Math.hypot(b.m[0] - T[0], b.m[1] - T[1]) < 4 || (b.m[0] > -20 && b.m[0] < 9 && b.m[1] > -31 && b.m[1] < -6 && b.A < 420) || (b.m[0] > -20 && b.m[0] < -9 && b.m[1] > -16 && b.m[1] < 1) || (b.A > 450 && Math.hypot(b.m[0] + 27, b.m[1] + 40) < 9) || Math.hypot(b.m[0] + 19.7, b.m[1] + 25.3) < 4,
    dolu: [kp([[-HY, -HY], [HY, -HY], [HY, HY], [-HY, HY]]), kp([[-3.2, -5.2], [2.9, -5.2], [2.9, -3.8], [-3.2, -3.8]]), kp([[-3.7, -6.6], [0.7, -6.6], [0.7, -5.2], [-3.7, -5.2]]), mp(0, 25.6, -28.5, 0), mp(3.2, 9.1, 0, 2.7), mp(9, 13.3, 0, 1.5), [[-19, -0.3], [-16.7, -15.6], [-9.8, -13.1], [-12.3, 0.6]], [[-8.6, -11.7], [-8.1, -18], [8.8, -16.6], [8, -10.3]], [[1.6, -16.8], [2.9, -28.6], [10.3, -27.1], [8.8, -16.6]], pp(-3.4, 3.4, -2.6, 2.4)],
    alan: [["andezitZ", avlu], ["molozZ", kp([[-4.6, -9], [-1.4, -9.4], [-1.2, -6.8], [-4.6, -6.8]])], ["cim", ccw([[-17, 29.5], [-3.4, 29.8], [-4, 18], [-5.4, 8.4], [-5.6, 0.9], [-18, 0.4]])], ["andezitZ", onM], ["molozZ", pp(-9, 9, 4.6, 9)], ["#8a6b52", cokgenP([-11, 11], 1.7, 18)], ["#8a6b52", cokgenP([-10.4, 15], 1.25, 18)]],
    yama: { m: [-8, -9], y: 27 }, agac: [["cinar", ...K(-4.2, -8.4), 0.62], ["cinar", 9.9, -5.2, 0.7], ["servi", -7.4, 3.9, 0.9], ["servi", -6.7, 6.6, 0.75], ["cinar", 9.6, 8.8, 0.6], ["cinar", -8.6, 9.4, 0.95], ["cinar", -13.6, 24, 0.7]],
    yayDar: [-9, 14], kamBos: (x, y) => Math.max(S.h(x, y), S.ham(x, y)) + 1.9, bakis: { u: [0.16, 0.987], e: 0.13, d: 17 }, yuru: [...K(4.8, 5.2), ...K(kapiA, 4.6)], icMalzeme: () => { const q = ahiMalzeme(); q.ahMermerKapi ||= q.ahMermer; q.ahHarcKapi ||= q.ahHarc; q.icAhHarcKapi ||= q.icAhHarc; return q; }, icCanli: (Q, sahne) => ahiCanli(o, S, Q, sahne)
  };
  o.ziyaret = () => [
    { yol: [hh(10.5, 19, 2.2), hh(7, 14, 1.8)], bak: w(0, 0, 5.4), ad: "Kale eteğindeki türbe", yazi: "Ahi Şerafeddin, Ankara ahilerinin önde gelen adlarındandı. Türbesi Samanpazarı'nda, kalenin güney eteğindedir." },
    { yol: [w(-0.2, 6.8, 1.75), w(-1, 6.3, 1.75)], bak: w(kapiA, HY, 1.9), ad: "Kapı", yazi: "Alçak kapının çerçevesi ve sövesi mermerdir. Gövdede andezit bloklarla eski yapılardan devşirilmiş mermerler yan yana örülmüştür." },
    { yol: [w(5.6, 4.6, 1.75), w(5.7, -5.6, 0.6), w(1.6, -8.2, 0.45)], bak: w(0.2, -HY, 3.4), ad: "Güney yüzü", yazi: "Pencerenin üstündeki küçük mermer kitabe 731 (1330-31) tarihlidir. Kare gövdenin üstünde sekizgen kasnak ve tuğla örtülü külah yükselir." },
    { yol: [w(5.6, -7.4, 0.5), w(5.9, -1, 1.1), w(5.4, 4.9, 1.7), w(0.6, 5.7, 1.75), w(kapiA, 5, 1.75), w(kapiA, 2.55, 1.85), w(-0.02, 2.0, 1.85), w(-0.02, 1.0, 1.7), w(0.35, 0.16, 1.66), w(2.3, 0.14, 1.72)], bak: w(-2.2, -0.12, 0.95), ad: "Huzurda", yazi: "İçeride yedi sanduka vardır. Ahi Şerafeddin'in oymalı ceviz sandukası 1933'te Etnografya Müzesi'ne taşındı. Burada ayakta, sessizce Fâtiha okunur." },
    { yol: [w(-1.42, 2.2, 1.85)], bak: w(0.3, -0.2, 8.6), ad: "Külahın içi", yazi: "Köşelerdeki tromplar kare odayı sekizgene çevirir. Külahın içi on altı dilimlidir. Küçük pencerelerden azar azar ışık girer." },
    { yol: [w(kapiA, 3.4, 1.85), w(kapiA, 5.1, 1.75), w(5.2, 5, 1.75), w(5.9, -1, 1.1), w(5.2, -8.2, 0.5), hh(-5.6, -14), hh(-5.6, -20.1)], bak: [-13.5, -22.6, gz + 3.2], ad: "Ahi zaviyesi ve Aslanhane Camii", yazi: "Türbenin güneyindeki zaviye onarılmıştır. Ahşap saçağını devşirme başlıklı mermer sütunlar taşır. Yanındaki Aslanhane Camii'nin içi ahşap direklidir. Tuğla gövdeli minaresi devşirme taşlardan bir kaideye oturur. Cami, adını zaviye duvarındaki aslan heykelinden almıştır." }
  ];
  o.insan = () => [[...K(-2.3, 5.5), S.h(...K(-2.3, 5.5)), K(kapiA, 3), "dua", "amca"], [...K(2.8, 5), S.h(...K(2.8, 5)), K(0, 0), "bagli", "hanim"], [...K(-2.2, 1.95), P, K(0.2, -0.8), "dua", "amca", 1], [...M(14.4, 5), gm, M(11, 0), "bagli", "genc"], [...M(9, 5.6), gm, M(11, 0), "bagli", "hanim"]];
  o.yap = () => { S.yollar = S.yollar.map((y) => (/residential|living|tertiary|unclassified/.test(y.tur) && y.p.some((p, i) => i && Array.from({ length: 9 }, (_, k) => k / 8).some((k) => { const a = y.p[i - 1], q = [a[0] + (p[0] - a[0]) * k, a[1] + (p[1] - a[1]) * k]; return icinde(onM, ...q) || kenar(onM, ...q) < 4; })) ? { ...y, tur: "service" } : y)); // caminin ön avlusuna araç konmasın
    if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => !icinde(avlu, x, y) && Math.hypot(x, y) > 12 && !icinde(onM, x, y)); govde(); koseler(); kasnak(); avluYap(); ahiCami(S, o); ahiIc(S, o); };

  /* ================= Kare gövde ================= */
  function govde() {
    const q = [[-HY, -HY], [HY, -HY], [HY, HY], [-HY, HY]].map((p) => K(...p)), KM = 0.85, dip = -2.4;
    for (let i = 0; i < 4; i++) { // 0 güney, 1 doğu, 2 kuzey (kapı), 3 batı
      const F = yuz(S, q[i], q[(i + 1) % 4], g), kz = i === 2, x = [0.6, 0.7, -kapiA, -0.6][i], p = o.pen[i]?.slice(1), fr = i === 3 ? 0.12 : 0.27, dl = kz ? [[x - 0.8, x + 0.8, -3, 2.78]] : [[x - p[0] - fr, x + p[0] + fr, p[1] - fr - 0.08, p[2] + fr]]; if (i === 0) dl.push([x - 0.36, x + 0.36, 3.3, 3.86]);
      F.sek(kz ? "ahHarcKapi" : "ahHarc", sekilN(dortN(-HY, HY, dip, DH), [kz ? kemP(0.44, 0.2, 1.38, 0.62, 16, x) : dortN(x - p[0], x + p[0], p[1], p[2])]), -KM, KM - 0.02, renk("#cbb49c"));
      const ren = [karis((X, y) => (y > 1.2 && y < 4.6 ? 0.66 : 0.36), 0.07), karis((X, y) => (y > 1.6 ? 0.24 : 0.04), 0.03), karis((X, y) => (y > 3 ? 0.18 : 0.03), 0.03), karis((X, y) => (y > 0.6 ? 0.62 : 0.4), 0.09)][i]; orgu(S, F, "ahTas", { x0: -HY, x1: HY, y0: dip, y1: DH, ren, tohum: 31 + i, dl, z: -0.01, kab: 0.034 });
      if (kz) { // öne taşan alt kademe, silmesi ve mermer kapı
        F.sek("ahHarc", sekilN(dortN(-HY, HY, -1, 2.72), [dortN(x - 0.79, x + 0.79, -0.9, 2.7)]), 0, 0.17, renk("#cbb49c")); orgu(S, F, "ahTas", { x0: -HY, x1: HY, y0: -0.7, y1: 2.72, ren: karis(0.05, 0), tohum: 78, dl, z: 0.18, kab: 0.034, en: [0.55, 1.25], sira: [0.42, 0.66] }); for (const s of [-1, 1]) { const V = F.V, X = s * HY; S.b("ahTas").dort(...(s > 0 ? [V(X, -1, 0.2), V(X, -1, -0.02), V(X, 2.72, -0.02), V(X, 2.72, 0.2)] : [V(X, -1, -0.02), V(X, -1, 0.2), V(X, 2.72, 0.2), V(X, 2.72, -0.02)]), [0, 0, 0.1, 0, 0.1, 1.8, 0, 1.8], TK[1]); }
        for (let k = 0, X = -HY; X < HY - 0.1; k++) { const L = [1.1, 0.8, 1.35, 0.95][k % 4], W = Math.min(L, HY - X), me = k % 4 === 1; F.kutu("ahTas", X + W / 2, 2.72, 0.12, W - 0.012, 0.13, 0.36, me ? TB[0] : TK[k % 5]); F.kutu("ahTas", X + W / 2, 2.85, 0.1, W - 0.012, 0.05, 0.26, me ? TB[1] : TK[(k + 2) % 5]); X += W; }
        const KP = kemP(0.44, 0.2, 1.38, 0.62, 18, x); F.sek("ahMermerKapi", sekilN(dortN(x - 0.8, x + 0.8, 0.12, 2.72), [KP]), -0.35, 0.56, MER); F.serit("ahMermer", dortN(x - 0.79, x + 0.79, 0.14, 2.7), 0.12, 0.225, { r: renk("#e4e1d8") }); F.serit("ahMermer", dortN(x - 0.63, x + 0.63, 0.14, 2.3), 0.05, 0.222, { r: renk("#d2cec3") }); F.kutu("ahMermer", x, 2.3, 0.225, 1.34, 0.06, 0.05, MER); for (let k = 2; k < KP.length; k++) cubuk(S, "ahMermerKapi", F.V(...KP[k - 1], 0.215), F.V(...KP[k], 0.215), 0.022, renk("#dedbd1"), 6);
        F.kutu("ahTas", x, -0.2, 0.6, 1.7, 0.32, 0.8, TK[2]); F.kutu("ahMermer", x, 0.1, 0.02, 1.2, 0.11, 0.8, renk("#d8d4c9")); { const m = F.at(x - 0.4, -0.78); S.kutu("ahAhsap", m, F.n, P, 0.8, 0.05, 1.68, renk("#4c3524")); for (const y of [0.3, 0.9, 1.4]) S.kutu("ahAhsap", m, F.n, P + y, 0.78, 0.075, 0.1, renk("#33221a")); }
      } else {
        const [W, y0, y1] = p, me = i !== 3; F.sek(me ? "ahMermer" : "ahTas", sekilN(dortN(x - W - fr, x + W + fr, y0 - fr, y1 + fr), [dortN(x - W, x + W, y0, y1)]), -0.3, 0.35, me ? MER : TK[2]);
        if (me) { F.serit("ahMermer", dortN(x - W - fr, x + W + fr, y0 - fr, y1 + fr), 0.07, 0.075, { r: renk("#dfdbd1") }); F.serit("ahMermer", dortN(x - W - 0.07, x + W + 0.07, y0 - 0.07, y1 + 0.07), 0.05, 0.066, { r: renk("#c9c4b8") }); F.kutu("ahMermer", x, y1 + fr - 0.05, 0.09, 2 * (W + fr) + 0.14, 0.09, 0.1, MER); F.kutu("ahMermer", x, y0 - fr - 0.07, 0.08, 2 * (W + fr) + 0.1, 0.09, 0.14, MER); }
        for (const [a0, a1, b0, b1] of [[x - W, x - W + 0.07, y0, y1], [x + W - 0.07, x + W, y0, y1], [x - W, x + W, y0, y0 + 0.07], [x - W, x + W, y1 - 0.07, y1], [x - 0.04, x + 0.04, y0, y1], [x - W, x + W, y0 + (y1 - y0) * 0.36, y0 + (y1 - y0) * 0.36 + 0.06]]) F.sek("ahAhsap", sekilN(dortN(a0, a1, b0, b1)), -0.42, 0.06, AH); F.dik("isikCam", x - W, x + W, y0, y1, -0.4);
        const n = 4, m = Math.round((y1 - y0) / 0.2), rg = i === 1 ? renk("#2f6b4a") : DEM; for (let k = 0; k < n; k++) cubuk(S, "duz", F.V(x - W + ((k + 0.5) * 2 * W) / n, y0, -0.06), F.V(x - W + ((k + 0.5) * 2 * W) / n, y1, -0.06), 0.011, rg, 6); for (let k = 0; k < m; k++) cubuk(S, "duz", F.V(x - W, y0 + ((k + 0.5) * (y1 - y0)) / m, -0.06), F.V(x + W, y0 + ((k + 0.5) * (y1 - y0)) / m, -0.06), 0.011, rg, 6);
        if (i === 0) { F.sek("ahMermer", sekilN(dortN(x - 0.35, x + 0.35, 3.31, 3.85)), -0.05, 0.07, MER); F.serit("ahMermer", dortN(x - 0.35, x + 0.35, 3.31, 3.85), 0.045, 0.05, { r: MER }); F.dik("ahKitabe", x - 0.3, x + 0.3, 3.36, 3.8, 0.026); }
      }
      // taç: güneyde ve batıda devşirme mermer silmeler
      const r = rasgele(60 + i); for (let X = -HY - 0.12; X < HY + 0.1; ) { const L = Math.min(0.7 + r() * 0.9, HY + 0.12 - X); if (L < 0.05) break; const mr = i === 0 || i === 3 ? r() < 0.8 : r() < 0.25, c = mr ? sec(r, TB) : sec(r, TK), d = (r() - 0.5) * 0.03; for (const [y, H, e] of [[DH - 0.02, 0.09, 0.07], [DH + 0.07, 0.08, 0.14], [DH + 0.15, 0.09, 0.2]]) F.kutu(mr ? "ahMermer" : "ahTas", X + L / 2, y + d, e / 2 - 0.15, L - 0.012, H, e + 0.3, c); X += L; }
    }
  }
  // Köşe taşları: iki yüzü birden dönen bütün bloklar
  function koseler() {
    const r = rasgele(303); for (const [a, b, ak] of [[-1, -1, 0.7], [1, -1, 0.5], [1, 1, 0.2], [-1, 1, 0.35]]) for (let y = -2.3, k = 0; y < DH - 0.03; k++) { const oneTas = b > 0 && y < 2.68, son = oneTas ? 2.7 : DH - 0.02, h = Math.min(son - y, 0.34 + r() * 0.24), H = son - y - h < 0.16 ? son - y : h, L = 0.5 + r() * 0.25, W = 0.42 + r() * 0.1, [la, lb] = k % 2 ? [L, W] : [W, L], ek = 0.034, by = HY + ek + (oneTas ? 0.19 : 0), c = r() < (y > 0.7 ? ak : ak * 0.4) ? sec(r, TB) : sec(r, TK); S.kutu("ahTas", K(a * (HY + ek - la / 2), b * (by - lb / 2)), A, g + y + 0.008, la, lb, H - 0.016, c); y += H; }
  }
  /* ================= Köşe örtüsü, sekizgen kasnak, külah ================= */
  function kasnak() {
    const o8 = sek8(OA), yk = DH + 0.2, kr = (t) => { const c = Math.cos(t), s = Math.sin(t), m = (HY + 0.02) / Math.max(Math.abs(c), Math.abs(s)); return K(c * m, s * m); }, ic = (t) => { const k = Math.PI / 4, e = ((((t + k / 2) % k) + k) % k) - k / 2, q = (OA - 0.03) / Math.cos(e); return K(q * Math.cos(t), q * Math.sin(t)); }, N8 = 32;
    for (let i = 0; i < N8; i++) { const t0 = (i / N8) * 6.2832 + Math.PI / 4, t1 = ((i + 1) / N8) * 6.2832 + Math.PI / 4; S.b("ahHarc").dort([...kr(t0), g + yk], [...kr(t1), g + yk], [...ic(t1), g + yk + 0.34], [...ic(t0), g + yk + 0.34], [t0, 0, t1, 0, t1, 0.4, t0, 0.4], renk("#a99a88")); }
    for (let i = 0; i < 8; i++) {
      const F = yuz(S, o8[i], o8[(i + 1) % 8], g), h = F.l / 2, pn = yuvP(0.24, DH + 0.72, DH + 1.24, 12); F.sek("ahAlmasik", sekilN(dortN(-h, h, DH + 0.1, OH), [pn]), -0.42, 0.42, B);
      for (let k = 0; k < 11; k++) { const t = (k / 10) * Math.PI, c = [Math.cos(t), Math.sin(t)], u = [-c[1] * 0.042, c[0] * 0.042], q = (R, s) => [R * c[0] + u[0] * s, DH + 1.24 + R * c[1] + u[1] * s]; F.sek("ahTugla", sekilN([q(0.255, -1), q(0.42, -1), q(0.42, 1), q(0.255, 1)]), -0.05, 0.068, renk(["#b9735a", "#c98268", "#a9654e"][k % 3])); }
      const D = []; for (let j = 0; j < 8; j++) for (let k = -1; k <= 1; k++) { const X = (k + (j % 2) / 2) * 0.15, Y = DH + 0.8 + j * 0.105; if (Math.abs(X) > 0.18 || Math.hypot(X, Math.max(0, Y - DH - 1.24)) > 0.185) continue; D.push(Array.from({ length: 6 }, (_, z) => [X + 0.048 * Math.cos(z * 1.0472 + 0.52), Y + 0.048 * Math.sin(z * 1.0472 + 0.52)])); } F.sek("ahAlci", sekilN(pn, D), -0.14, 0.04, B); F.yuzey("isikCam", sekilN(pn), -0.13, 1);
      // kirpi saçak: iki sıra testere dişi tuğla
      const u45 = [(F.d[0] + F.n[0]) * 0.7071, (F.d[1] + F.n[1]) * 0.7071], r = rasgele(i + 90); for (const [y, z] of [[OH, 0.05], [OH + 0.14, 0.13]]) { const L = F.l + z * 0.8, n = Math.round(L / 0.135); F.kutu("ahTugla", 0, y - 0.045, z / 2, L, 0.045, z + 0.06, renk("#c08a70")); for (let k = 0; k < n; k++) S.kutu("ahTugla", F.at(-L / 2 + ((k + 0.5) * L) / n, z - 0.02), u45, g + y, 0.095, 0.095, 0.095, renk(["#b9735a", "#a4604a", "#c98268", "#94543f"][(r() * 4) | 0])); }
    }
    // sıra sıra bindirilmiş ince tuğla örtü
    const y0 = g + OH + 0.26, H = 4.95, R0 = OA + 0.32, n = 62, KR = ["#dbbfa4", "#d4b79b", "#e0c7ae", "#ccae93", "#d8bca2"], f = (k) => R0 * (1 - k / n) + 0.02; cokTorna(S, "ahTugla", T, [[3.12 * KS, y0], [R0 * KS, y0], [R0 * KS, y0 + 0.02]], 8, faz, renk("#b08a74")); for (let j = 0; j < n; j++) { const a = (f(j) + 0.004) * KS, h0 = y0 + (j / n) * H; cokTorna(S, "ahOrtu", T, [[a, h0], [a, h0 + 0.035], [Math.max(0.01, f(j + 1) * KS), h0 + H / n + 0.004]], 8, faz, renk(KR[(j * 7) % 5]), 1); }
    const y = y0 + H, AL = renk("#dcb35c"); S.torna("altin", T, [[0.13, y - 0.12], [0.1, y + 0.03], [0.05, y + 0.1], [0.12, y + 0.2], [0.12, y + 0.27], [0.04, y + 0.36], [0.08, y + 0.44], [0.08, y + 0.49], [0.025, y + 0.57], [0.02, y + 0.86]], 14, AL); S.b("altin").geo(new THREE.TorusGeometry(0.11, 0.018, 7, 18, 4.9), new THREE.Matrix4().makeTranslation(T[0], y + 0.98, -T[1]).multiply(new THREE.Matrix4().makeRotationZ(Math.PI / 2 + 0.7)), AL);
  }
  /* ================= Avlu: istinat duvarı, demir korkuluk, mermer kabirler ================= */
  function avluYap() {
    const ust = (c) => Math.max(S.ham(...c), g - 0.4) + 0.62, W = [[-6.8, -5.6], [-5.2, 0.7], [-5, 8.2], [6.3, 6.4], [7.7, -3.3], [11.3, -3.3]]; for (let i = 1; i < W.length; i++) tasHat(S, W[i - 1], W[i], ust);
    const kabir = (a0, a1, b0, b1, y0, y1, t) => { // iri mermer bloklarla çevrili, üstü topraklı kabir
      const r = rasgele(t), k = kp([[a0, b0], [a1, b0], [a1, b1], [a0, b1]]); for (let i = 0; i < 4; i++) { const F = yuz(S, k[i], k[(i + 1) % 4], g); orgu(S, F, "ahMermer", { x0: -F.l / 2, x1: F.l / 2, y0, y1, sira: [y1 - y0, y1 - y0], en: [0.8, 1.5], ren: () => sec(r, TB), tohum: t + i, kab: 0.05, z: -0.03 }); F.sek("ahHarc", sekilN(dortN(-F.l / 2, F.l / 2, y0 - 0.5, y1 - 0.02)), -0.16, 0.12, renk("#b9b0a2")); F.kutu("ahTas", 0, y0 - 0.32, 0.04, F.l + 0.16, 0.32, 0.16, TK[1]); }
      S.b("toprakK").duz(kp([[a0 + 0.1, b0 + 0.1], [a1 - 0.1, b0 + 0.1], [a1 - 0.1, b1 - 0.1], [a0 + 0.1, b1 - 0.1]]), null, g + y1 - 0.1); for (let i = 0; i < 40; i++) { const c = K(a0 + 0.2 + r() * (a1 - a0 - 0.4), b0 + 0.2 + r() * (b1 - b0 - 0.4)), h = 0.08 + r() * 0.26; for (let q = 0; q < 5; q++) { const z = r() * 6.28; cubuk(S, "yesil", [...c, g + y1 - 0.1], [c[0] + Math.cos(z) * h * 0.5, c[1] + Math.sin(z) * h * 0.5, g + y1 - 0.1 + h], 0.012, renk(["#8fae78", "#a9b67c"][q % 2]), 3); } } };
    kabir(-3.2, 2.9, -5.15, -3.95, -0.75, 0.55, 5); kabir(-3.7, 0.7, -6.55, -5.25, -0.95, -0.3, 9);
    { const r = rasgele(12); for (let i = 0; i < 30; i++) { const c = K(-5.3 + r() * 1.5, -7.4 + r() * 3.4), z = r() * 3; S.kutu(i % 3 ? "ahMermer" : "ahTas", c, [Math.cos(z), Math.sin(z)], S.h(...c) - 0.06, 0.3 + r() * 0.5, 0.22 + r() * 0.22, 0.16 + r() * 0.24, i % 3 ? TB[i % 4] : TK[i % 5]); } } // avludaki eski taşlar
    { const c = K(-4.6, -4.2), y = S.h(...c); S.torna("ahMermer", c, [[0.2, y - 0.1], [0.2, y + 0.12], [0.16, y + 0.16], [0.15, y + 0.95], [0.17, y + 1]], 18, TB[0]); }
    for (const p of [[-6.2, -9.6], [6, 5]]) sokakFeneri(S, p, S.h(...p));
  }
  // Çevre (30. tur): yalnız fotoğraflarda görülen parçalar
  renkAyar(o, { ahOrtu: [0.903, 1.103, 1.302] }); // 31. tur: fotoğraftan ölçülen renk
  return cevre30(S, o, (A) => {
    // Çimdeki, beyaz taşla çevrili yuvarlak çiçek tarhları; güz yapraklı ağaçlar ve dökük yaprak
    const W = A.renk("#e9e6de"); for (const [x, y, R] of [[-6.6, 9.4, 1.3], [-8.6, 7.6, 0.95]]) { const n = Math.round(R * 11); A.yama("Toprak", Array.from({ length: 14 }, (_, i) => [x + R * Math.cos(i * 0.4488), y + R * Math.sin(i * 0.4488)]), { ust: 0.05, c: A.renk("#5d4a3a") }); for (let i = 0; i < n; i++) { const a = i * 6.283 / n, p = [x + R * Math.cos(a), y + R * Math.sin(a)]; S.kutu("cvoTas", p, [Math.cos(a), Math.sin(a)], S.h(...p) - 0.05, 0.22, 0.34, 0.17, W, 0.95); } }
    A.fidan([10.6, 1.4], { H: 5.6, R: 2.0, n: 3400, b: 0.11, K: ["#c99a1f", "#b57a22", "#a88f35", "#7f8a36"].map(A.renk) }); A.dokuk([-4, 11], 5, 420);
  });
}
