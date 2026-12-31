// BİTLİS, İHLÂSİYE MEDRESESİ BAHÇESİ: II. Şerefhan, Üç Bacılar, Ziyaeddin Han ve Veli Şemseddin türbeleri ile medrese tek sahnede.
// Dayanak: Dosseman'ın Commons fotoğrafları (CC BY-SA 4.0), OpenStreetMap bina sınırları. II. Şerefhan OSM'de yoktur; yeri ve ölçüsü altı fotoğrafın birlikte çözümünden bulundu.
// Yerel eksen: sahne dosyasının ekseni (x doğu, y kuzey, metre); kaydın kendi noktasına göre S.t.kay kadar kaydırılır. h: bahçe düzeyinden yükseklik.
import { icIsik } from "./bulut-k-isik.js";
import * as THREE from "three";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { tasDuvar as orgu, profil, ag } from "./uc-kumbetler-orgu.js";
import { cokGur } from "./halime-hatun-doga.js";
import { biMalzeme, R, B, kar } from "./bitlis-ihlasiye-doku.js";
import { biMedrese } from "./bitlis-ihlasiye-medrese.js";
import { biCevre } from "./bitlis-ihlasiye-cevre.js";
import { biIc, biCanli } from "./bitlis-ihlasiye-ic.js";
import { cevre30, YES } from "./cevre30.js";
import { renkAyar } from "./renk31.js";

const PI = Math.PI;
export const sinir = (x, a, b) => Math.max(a, Math.min(b, x)), yum = (a, b, x) => { const t = sinir((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const kemer = (w, y0, r) => { const q = (w * w + r * r) / (2 * w); return (u) => y0 + Math.sqrt(Math.max(0, q * q - (Math.abs(u) + q - w) ** 2)); };
export const kemerYol = (w, y0, r, n) => { const f = kemer(w, y0, r); return Array.from({ length: n + 1 }, (_, i) => { const u = -w * Math.cos((i / n) * PI); return [u, f(u)]; }); };
export const cerceveM = (C, U, w) => { const n = [U[1], -U[0]], M = (u, h, d = 0) => w(C[0] + U[0] * u + n[0] * d, C[1] + U[1] * u + n[1] * d, h); M.U = U; M.n = n; M.at = (u, d) => [C[0] + U[0] * u + n[0] * d, C[1] + U[1] * u + n[1] * d]; M.ters = (x, y) => [(x - C[0]) * U[0] + (y - C[1]) * U[1], (x - C[0]) * n[0] + (y - C[1]) * n[1]]; return M; };
export const don = (r) => [Math.cos(r), Math.sin(r)], tan8 = Math.tan(PI / 8);

/* Ölçüler (m). rot: radyan */
export const SER = { C: [-10.2, 3.1], rot: -0.11, A: 3.0, H: 3.25, TEP: 8.2, zem: -0.3, ic: 1.98 };
export const BAC = { C: [-0.8, 5.0], rot: -0.09, W: 2.12, L: 3.1, H: 4.1, zem: -0.35, kal: 0.62 };
export const ZIY = { C: [3.1, 14.0], rot: -0.05, b: 3.95, bk: 3.5, bu: 3.77, t: 3.8, tk: 0.5, tu: 2.7, H: 3.05, zem: -0.75, ic: 2.72 };
export const VEL = { C: [-30.9, 33.75], rot: 0.15, W: 6.6, D: 6.3, H: 6.6, Lw: 8.0, Hw: 4.35, s1: 7.4, hs: 4.15, p1: 8.7, hp: 2.72, dp: 1.05, y1: 4.7, hq: 2.36, kap: 1.27, u0: 0.42, u1: 5.55, y0: 2.88, r: 2.96 };
export const BAHCE = [[8.8, -7.0], [17.3, 23.7], [35, 23.2], [43.5, 51], [28, 60.5], [-24, 74], [-46, 82], [-57, 30], [-52, 21], [-38, 9.5], [-32, -4.2], [-20, -4.6]];
const icteP = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [d, e] = P[j]; if (b > y !== e > y && x < ((d - a) * (y - b)) / (e - b) + a) c = !c; } return c; };
const uzak = (P, x, y) => { let m = 1e9, mi = 0; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], dx = b[0] - a[0], dy = b[1] - a[1], t = sinir(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy), 0, 1), q = Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t); if (q < m) { m = q; mi = i; } } return [m, mi]; };

export function bitlisIhlasiye(S, odak) {
  const kay = S.t?.kay || [0, 0], P = (x, y) => [x - kay[0], y - kay[1]], ham = (x, y) => S.ham(x - kay[0], y - kay[1]), Z = ham(-6, 16) + 0.1, w = (x, y, h) => [x - kay[0], y - kay[1], Z + h], Yb = (a) => S.b(a), r = rasgele(1589);
  const MS = cerceveM(SER.C, don(SER.rot), w), MB = cerceveM(BAC.C, don(BAC.rot), w), MZ = cerceveM(ZIY.C, don(ZIY.rot), w), MV = cerceveM(VEL.C, don(VEL.rot), w);
  const plaza = (x, y) => -2.7 + 0.018 * Math.max(0, y) - 0.02 * Math.max(0, x - 20);
  function yerA(x, y, b) {
    const oz = b - Z;
    let [u, d] = MS.ters(x, y); if (Math.max(Math.abs(u), Math.abs(d), (Math.abs(u) + Math.abs(d)) / 1.414 - 0.3) < 2.62) return Z + SER.zem - 0.25;
    [u, d] = MB.ters(x, y); if (Math.abs(u) < 1.95 && Math.abs(d) < 2.95) return Z + BAC.zem - 0.25;
    [u, d] = MZ.ters(x, y); if (Math.max(Math.abs(u), Math.abs(d)) < 3.3) return Z + ZIY.zem - 0.3; if (Math.abs(u + 0.15) < 0.62 && d < -3.2 && d > -5.6) return Z + ZIY.zem - 0.1 + 0.72 * yum(-3.9, -5.6, d);
    const [q, k] = uzak(BAHCE, x, y); if (icteP(BAHCE, x, y) && (k <= 2 || k >= 10) && q < 1.9) return Z + (k <= 2 ? plaza(x, y) : -0.5 - 1.6 * yum(-24, 4, x)); if (icteP(BAHCE, x, y)) return Z + (k > 3 && k < 9 ? oz * 0.3 * (1 - yum(0, 12, q)) : 0);
    if (k <= 2) { const p = plaza(x, y); return Z + p + (oz - p) * yum(16, 70, q); }
    if (k >= 9) { const p = -0.5 - 1.6 * yum(-24, 4, x); return Z + p + (oz - p) * yum(5, 34, q); }
    return Z + oz * (0.3 + 0.7 * yum(0, 22, q));
  }
  const kose = (M, L) => L.map(([a, b]) => P(...M.at(a, b))), serV = [[1, tan8], [tan8, 1], [-tan8, 1], [-1, tan8], [-1, -tan8], [-tan8, -1], [tan8, -1], [1, -tan8]].map(([a, b]) => [a * SER.A, b * SER.A]);
  const dolu = [kose(MS, [[-3, -3], [3, -3], [3, 3], [-3, 3]]), kose(MB, [[-BAC.W, -BAC.L], [BAC.W, -BAC.L], [BAC.W, BAC.L], [-BAC.W, BAC.L]]), kose(MZ, [[-3.9, -3.9], [3.9, -3.9], [3.9, 3.9], [-3.9, 3.9]]), kose(MV, [[-VEL.Lw, 0], [VEL.p1, 0], [VEL.p1, -VEL.D], [2, -9], [-VEL.Lw, -9]]), [[-11.4, 30.6], [17.5, 28.4], [18.7, 52.3], [8.3, 58.5], [0.2, 58], [-9.6, 55.6]].map((q) => P(...q))];
  let kat = Z; const serbest = (X, Y) => { for (const p of dolu) if (icteP(p, X, Y)) return false; if (icteP(BAHCE, X + kay[0], Y + kay[1])) { kat = Z; return true; } };
  const o = {
    Z, w, P, kay, r, MS, MB, MZ, MV, ham, plaza, serbest, get icKat() { return kat; }, vakit: "ogle", eskiMezar: true, engeller: [], dolu, insanOto: 0,
    merkez: P(...SER.C), yari: 5, on: [0.75, -0.66], tepe: SER.TEP, T: (a, b) => P(SER.C[0] + a, SER.C[1] + b), bakis: { u: [-0.99, -0.157], e: 0.07, d: 12.8 }, yuru: [...P(-3.5, -4.5), ...P(-8, 2)],
    yama: { m: P(-6, 24), y: 46 }, yer: (X, Y, b) => yerA(X + kay[0], Y + kay[1], b), icMalzeme: () => biMalzeme(S.cep),
    sil: (b) => { const x = b.m[0] + kay[0], y = b.m[1] + kay[1]; return /İhlasiye/.test(b.ad || "") || b.tur === "turbe" || (x > -42 && x < 19 && y > 0 && y < 60 && true); },
    alan: [["cim", [[-46, 31], [-20, 27], [-19, 32], [-20, 46], [-48, 46]].map((q) => P(...q))], ["cim", [[8.6, -6.6], [17, 23.4], [16.5, 26], [-20, 28], [-52, 24], [-37, 10], [-31, -4], [-20, -4.3]].map((q) => P(...q))], ["cim", [[-12, 32], [-20, 30], [-50, 34], [-44, 70], [-24, 72], [26, 59], [40, 50], [34, 25], [20, 26], [20, 54], [8, 60], [-10, 57]].map((q) => P(...q))]],
    agac: [["cam", ...P(-44, 47), 0.9], ["cam", ...P(-40, 53), 1.0], ["cam", ...P(-47, 38), 0.85], ["cam", ...P(-15, 62), 1.0], ["cam", ...P(-8, 63), 0.9], ["cam", ...P(25, 52), 0.95], ["cam", ...P(28, 45), 0.85], ["cam", ...P(-29, 60), 0.9], ["cinar", ...P(-50, 28), 0.7], ["cinar", ...P(24, 33), 0.55]]
  };
  o.insan = () => { const q = (x, y, M, ...e) => [...P(x, y), Z, P(...M.at(0, 0)), ...e]; return o.odakta === "veli" ? [q(-27, 29.6, MV, "dua", S.cep ? "ceketli" : "amca", 1)] : [q(-3.6, 1.4, MS, "dua", S.cep ? "ceketli" : "amca", 1), q(2.2, 20.4, MZ, "dua", "hanim")]; };

  /* ---------- Taş örgü yardımcıları ---------- */
  const sirala = (a, b, ad = 0.36) => { const H = [a]; while (H.at(-1) < b - ad * 1.3) H.push(H.at(-1) + ad * (0.86 + r() * 0.28)); H.push(b); return H; };
  const tasRenk = (o1 = {}) => (j, z, u, h) => { const { L = R.tas, kz = 0.07, islak = 0.45, k = 1, dg = 0.35 } = o1, c = z() < kz ? R.kizil[(z() * 3) | 0] : h < islak ? R.koyu[(z() * 3) | 0] : L[(z() * L.length) | 0], g = cokGur(u * 0.5 + 7, h * 0.4 + j * 0.02, 3); return kar(c, k * (0.9 + z() * 0.12 + (g - 0.5) * dg)); };
  const duvar = (M, H, U, delik = [], e = {}) => orgu(Yb(e.ad || "biTas"), e.d ? (u, h, z = 0) => M(u, h, z + e.d) : M, H, U, { delik, r, en: S.cep ? [0.8, 1.3] : [0.5, 0.95], g: 0.007, dd: 0.024, kal: () => (r() - 0.5) * 0.02, renk: tasRenk(), ...e });
  // Kopmuş taş yüzleri (33. tur): düzensiz kenarlı, içi gölgeli küçük oyuklar; delikler atlanır
  const kopuk = (M, U, h0, h1, n, bos = [], c = R.koyu) => { for (let i = 0; i < (S.cep ? n / 3 : n); i++) { const h = h0 + r() * (h1 - h0), [a, b] = typeof U === "function" ? U(h) : U, u = a + 0.25 + r() * Math.max(0, b - a - 0.5), p = 0.06 + r() * 0.17, q = 0.035 + r() * 0.07; if (bos.some((d) => u > d.u0 - p && u < d.u1 + p && h > d.alt - q && h < d.ust((d.u0 + d.u1) / 2) + q + 0.25)) continue; const L = Array.from({ length: 12 }, (_, j) => { const t = (j / 12) * 2 * PI, k = 0.72 + r() * 0.42; return [Math.cos(t) * p * k, Math.sin(t) * q * k]; }), z = kar(c[(r() * 3) | 0], 0.62 + r() * 0.2); for (const [k, e, f, dh] of [[1, 0.0135, 1, 0], [0.74, 0.0155, 0.66, 0.012]]) for (let j = 1; j < 11; j++) dortM("biTas", M, [u + L[0][0] * k, h + L[0][1] * k + dh, e], [u + L[j][0] * k, h + L[j][1] * k + dh, e], [u + L[j + 1][0] * k, h + L[j + 1][1] * k + dh, e], [u + L[j + 1][0] * k, h + L[j + 1][1] * k + dh, e], kar(z, f)); } };
  const yan = (ad, M, yol, d0, d1, c, n = 1) => { const t = [0]; for (let i = 1; i < yol.length; i++) t.push(t[i - 1] + Math.hypot(yol[i][0] - yol[i - 1][0], yol[i][1] - yol[i - 1][1]) / 4); ag(Yb(ad), (i, j) => M(yol[i][0], yol[i][1], d0 + ((d1 - d0) * j) / n), yol.length - 1, n, c, (i, j) => [(j * (d0 - d1)) / n / 4, t[i]]); };
  // Köşeli deliğin yan yüzleri: her kenar ayrı düzlem
  const cerc = (ad, M, u0, u1, h0, h1, d0, d1, c) => { const q = [[u0, h0], [u0, h1], [u1, h1], [u1, h0], [u0, h0]]; for (let i = 0; i < 4; i++) yan(ad, M, [q[i], q[i + 1]], d0, d1, kar(c, i === 1 ? 0.7 : 1)); };
  const kutuM = (ad, M, u, h, d, en, der, boy, c = B) => S.kutu(ad, P(...M.at(u, d)), M.U, Z + h, en, der, boy, c);
  const dortM = (ad, M, a, b, c, d, r0 = B) => { const f = (q) => M(...q), l = Math.hypot(...[0, 1, 2].map((i) => f(b)[i] - f(a)[i])) / 4, m = Math.hypot(...[0, 1, 2].map((i) => f(d)[i] - f(a)[i])) / 4; Yb(ad).dort(f(a), f(b), f(c), f(d), [0, 0, l, 0, l, m, 0, m], r0); };
  // Kemer taşları: hafif çıkıntılı kuşak, taş taş renk değiştirir
  const kemerTas = (M, uc, w1, y0, rr, en, d = 0, L = R.tas, cik = 0.035, ay = 0, ad = "biSilme") => { const yol = [...(ay ? [[-w1, y0 - ay]] : []), ...kemerYol(w1, y0, rr, 24), ...(ay ? [[w1, y0 - ay]] : [])].map(([u, h]) => [u + uc, h]); profil(Yb(ad), M, yol, [[0, d - 0.02, 0.6], [0, d + cik, 1], [en, d + cik, 0.95], [en, d - 0.02, 0.6]], (i) => kar(L[((i >> 1) * 5) % L.length], 0.95)); };
  // Çokgen çevre silmesi: q -> köşe listesi (dışa öteleme), K: [[çıkma, h, ton]]
  const halka = (ad, cev, K, c) => { for (let k = 1; k < K.length; k++) { const A = cev(K[k - 1][0]), C = cev(K[k][0]), n = A.length; for (let i = 0; i < n; i++) { const j = (i + 1) % n, l = Math.hypot(A[j][0] - A[i][0], A[j][1] - A[i][1]) / 4; Yb(ad).dort(w(...A[i], K[k - 1][1]), w(...A[j], K[k - 1][1]), w(...C[j], K[k][1]), w(...C[i], K[k][1]), [0, k * 0.04, l, k * 0.04, l, k * 0.04 + 0.04, 0, k * 0.04 + 0.04], kar(typeof c === "function" ? c(i) : c, K[k][2] ?? 1)); } } };
  // Eğik (trapez ya da üçgen) yüz: sol ve sağ kenarın alt/üst noktaları [u,d] çerçevede; h0..h1
  const egik = (F, La, Lb, Ra, Rb, h0, h1) => {
    const g = (h) => { const t = (h - h0) / (h1 - h0), k = (a, b) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], l = k(La, Lb), q = k(Ra, Rb); return [l, q, Math.hypot(q[0] - l[0], q[1] - l[1])]; }, [l0, q0, W0] = g(h0 + (h1 - h0) * 0.3), y0 = [(q0[0] - l0[0]) / W0, (q0[1] - l0[1]) / W0]; let nx = [-y0[1], y0[0]]; if (nx[0] * (l0[0] + q0[0]) + nx[1] * (l0[1] + q0[1]) < 0) nx = nx.map((v) => -v);
    const M = (u, h, z = 0) => { const [l, q, W] = g(h), s = W < 0.05 ? y0 : [(q[0] - l[0]) / W, (q[1] - l[1]) / W]; return F((l[0] + q[0]) / 2 + s[0] * u + nx[0] * z, h, (l[1] + q[1]) / 2 + s[1] * u + nx[1] * z); }; M.gen = (h) => g(h)[2] / 2; M.U_ = (h) => { const a = g(h)[2] / 2; return [-a, a]; }; return M;
  };
  const parmak = (M, u0, u1, h0, h1, d, n, m, c = B, q = 0.011) => { for (let i = 0; i <= n; i++) { const u = u0 + ((u1 - u0) * i) / n; cubuk(S, "biDemir", M(u, h0, d), M(u, h1, d), q, c, 5); } for (let i = 0; i <= m; i++) { const h = h0 + ((h1 - h0) * i) / m; cubuk(S, "biDemir", M(u0, h, d), M(u1, h, d), q, c, 5); } };
  Object.assign(o, { k: { sirala, tasRenk, duvar, yan, cerc, kutuM, dortM, kemerTas, halka, egik, parmak, Yb, serV } });

  /* ================= II. Şerefhan ================= */
  const Fk = (C, rot, a) => (k) => { const n = don(rot + (k * PI) / 4), U = [-n[1], n[0]]; const M0 = cerceveM(C, U, w); const M = (u, h, d = 0) => M0(u, h, a + d); M.U = U; M.n = M0.n; M.at = (u, d) => M0.at(u, a + d); return M; }; // k: 0 doğu, 2 kuzey, 4 batı, 6 güney
  // Dört ana yüzdeki açıklıklar: [merkez u, yarı en, alt, üst]
  const SD = { 0: [0.1, 0.46, 0.0, 1.92], 2: [0, 0.46, 0.0, 0.72], 4: [0, 0.31, 0.02, 1.3], 6: [-0.1, 0.34, 0.08, 0.98] }; o.SD = SD;
  const sekiz = (C, rot, a) => (q) => Array.from({ length: 8 }, (_, i) => { const t = rot + ((i + 0.5) * PI) / 4, z = (a + q) / Math.cos(PI / 8); return [C[0] + z * Math.cos(t), C[1] + z * Math.sin(t)]; });
  function serefhan() {
    const { A, H, C, rot, TEP } = SER, F = Fk(C, rot, A), e = A * tan8, hs = [-0.7, ...sirala(0, H, 0.33)];
    for (let k = 0; k < 8; k++) { const M = F(k), q = SD[k], dl = q ? [{ u0: q[0] - q[1], u1: q[0] + q[1], alt: q[2], ust: () => q[3] }] : [];
      duvar(M, hs, () => [-e, e], dl, { renk: tasRenk({ L: k < 3 || k > 6 ? R.tas : R.tas, islak: 0.5 }) }); kopuk(M, [-e, e], 0.3, H - 0.4, 6, dl);
      if (q) { cerc("biTas", M, q[0] - q[1], q[0] + q[1], q[2], q[3], 0, -(A - SER.ic), kar(R.tas[3], 0.8)); kutuM("biSilme", M, q[0], q[3], -0.12, q[1] * 2 + 0.5, 0.27, 0.25, kar(R.koyu[k % 3], 1.05)); if (k !== 0) parmak(M, q[0] - q[1], q[0] + q[1], q[2], q[3], -0.35, 5, 4); }
      else { // köşe piramidi: karenin köşesinden sekizgene geçiş
        const t = 1.42, a = 0.98, uc = A * 1.414 - A - 0.08, F2 = (u, h, d) => M(u, h, d); for (const s of [-1, 1]) { const m = egik(F2, [s * a, 0], [0, 0.02], [0, uc], [0, 0.02], 0, t); duvar(m, [-0.4, 0.34, 0.68, 1.04, t], m.U_, [], { renk: tasRenk({ L: R.koyu.concat(R.tas), islak: 0.3 }) }); } }
    }
    const ev = sekiz(C, rot, A); halka("biSilme", ev, [[0, H - 0.3, 0.5], [0.055, H - 0.28, 0.95], [0.065, H - 0.18, 0.9], [0.03, H - 0.16, 0.5], [0.06, H - 0.06, 0.8], [0.16, H, 0.6], [0.21, H + 0.02, 0.9], [0.22, H + 0.14, 1.08], [0.1, H + 0.17, 1]], (i) => kar(R.tas[(i * 3) % 8], 0.92));
    // Külah: sekiz düz üçgen, ince derzli büyük taşlar
    const a = A + 0.14, h0 = H + 0.14, G = Fk(C, rot, 0), hk = sirala(h0, TEP - 0.12, 0.42); for (let k = 0; k < 8; k++) { const M0 = G(k), M = (u, h, z = 0) => M0(u, h + z * 0.5, a * (1 - (h - h0) / (TEP - h0)) + z * 0.86); duvar(M, hk, (h) => { const q = a * tan8 * (1 - (h - h0) / (TEP - h0)); return [-q, q]; }, [], { en: [0.55, 1.0], g: 0.006, dd: 0.02, kal: () => (r() - 0.5) * 0.016, renk: (j, z, u, h) => kar(R.kulah[(z() * 4) | 0], (0.86 + z() * 0.14) * (0.9 + 0.3 * cokGur(u * 0.7 + k * 3, h * 0.5, 3))) }); }
    for (let k = 0; k < 8; k++) { const q = (a * 1) / Math.cos(PI / 8), t = rot + ((k + 0.5) * PI) / 4; cubuk(S, "biSilme", w(C[0] + Math.cos(t) * q, C[1] + Math.sin(t) * q, h0 + 0.02), w(C[0] + Math.cos(t) * 0.05, C[1] + Math.sin(t) * 0.05, TEP - 0.12), 0.042, kar(R.kulah[k % 4], 1.05), 6); }
    S.torna("biSilme", P(...C), [[0.09, Z + TEP - 0.2], [0.05, Z + TEP - 0.04], [0.005, Z + TEP + 0.02]], 8, R.kulah[0]);
  }
  /* ================= Üç Bacılar ================= */
  function bacilar() {
    const { C, rot, W, L, H, kal } = BAC, hs = [-0.7, ...sirala(0, H, 0.38)], G = Fk(C, rot, 0), kw = 0.62, ky = 0.95, kr = 0.92; o.BK = { kw, ky, kr };
    for (const k of [0, 2, 4, 6]) { const dar = k === 2 || k === 6, a = dar ? L : W, g = dar ? W : L, M0 = G(k), M = (u, h, d = 0) => M0(u, h, a + d); M.U = M0.U; M.at = (u, d) => M0.at(u, a + d); const uc = dar ? [0] : [-1.25, 1.25], alt = dar ? 0.02 : 0.22, dl = uc.map((q) => { const f = kemer(kw, ky, kr); return { u0: q - kw, u1: q + kw, alt, ust: (u) => f(u - q) }; });
      duvar(M, hs, () => [-g, g], dl, { renk: (j, z, u, h) => { const c = tasRenk({ kz: 0.06, islak: 0 })(j, z, u, h), t = Math.max(0, 1 - Math.abs(Math.abs(u) - g) / 0.7) * yum(1.9, 0.3, h) * (z() < 0.6 ? 1 : 0.3); return h > H * 0.72 ? kar(c, 1.08) : c.map((v, i) => v + (R.beyaz[1][i] - v) * t * 0.42); } }); kopuk(M, [-g, g], 0.4, H - 0.3, dar ? 7 : 9, dl);
      for (const q of uc) { const yol = [[q - kw, alt], ...kemerYol(kw, ky, kr, 20).map(([u, h]) => [u + q, h]), [q + kw, alt]]; yan("biTas", M, yol, 0, -kal, (i) => kar(R.tas[(i * 3) % 8], 0.86), 2); dortM("biTas", M, [q - kw, alt, 0], [q + kw, alt, 0], [q + kw, alt, -kal], [q - kw, alt, -kal], kar(R.tas[2], 1.1)); kemerTas(M, q, kw, ky, kr, 0.2, 0, R.tas, 0.05, 0.0); profil(Yb("biSilme"), M, kemerYol(kw + 0.2, ky, kr + 0.24, 24).map(([u, h]) => [u + q, h]), [[0, 0, 0.5], [0, 0.1, 0.95], [0.035, 0.115, 1.08], [0.07, 0.1, 1.05], [0.085, 0, 0.55]], R.tas[2]); for (const s of [-1, 1]) kutuM("biSilme", M, q + s * (kw + 0.13), ky - 0.1, 0.04, 0.3, 0.12, 0.1, kar(R.tas[4], 1.02)); }
    }
    const cev = (q) => [[-W - q, -L - q], [W + q, -L - q], [W + q, L + q], [-W - q, L + q]].map(([a, b]) => MB.at(a, b)); halka("biSilme", cev, [[0, H - 0.16, 0.5], [0.05, H - 0.13, 0.9], [0.06, H - 0.05, 0.75], [0.14, H, 0.65], [0.18, H + 0.02, 0.95], [0.18, H + 0.15, 1.08], [-0.3, H + 0.2, 1]], kar(R.tas[1], 1.05)); Yb("biSilme").duz(cev(-0.3).map((q) => P(...q)), [], Z + H + 0.2, kar(R.tas[1], 0.95));
  }
  /* ================= Ziyaeddin Han ================= */
  const ZD = { 2: [0.15, 0.42, -0.6, 0.72], 0: [0, 0.14, 0.04, 0.4], 4: [0, 0.14, 0.02, 0.36], 6: [0, 0.13, 0.04, 0.4] }; o.ZD = ZD;
  function ziyaeddin() {
    const { C, rot, b, bk, bu, t, tk, tu, H } = ZIY, G = Fk(C, rot, 0), hs = [-0.75, ...sirala(0, H, 0.31)], uz = (f, g) => (h) => f + ((g - f) * h) / H; o.ZG = G;
    for (const k of [0, 2, 4, 6]) {
      const M = G(k), m = egik(M, [-bk, b], [-tk, t], [bk, b], [tk, t], 0, H), q = ZD[k], mz = [0, 0.06, 1.86, 2.24];
      duvar(m, hs, m.U_, [{ u0: q[0] - q[1], u1: q[0] + q[1], alt: q[2], ust: () => q[3] }, { u0: mz[0] - mz[1], u1: mz[0] + mz[1], alt: mz[2], ust: () => mz[3] }], { renk: tasRenk({ L: [R.ziya[0], R.ziya[4], R.ziya[0], R.ziya[1]], kz: 0.02, islak: 0.35, k: 0.93, dg: 0.18 }), en: S.cep ? [0.8, 1.3] : [0.5, 1.0] });
      kopuk(m, m.U_, 0.35, H - 0.3, 10, [{ u0: q[0] - q[1], u1: q[0] + q[1], alt: q[2], ust: () => q[3] }, { u0: -0.1, u1: 0.1, alt: 1.8, ust: () => 2.3 }], R.ziya);
      cerc("biTas", m, q[0] - q[1], q[0] + q[1], q[2], q[3], 0, k === 2 ? -1.22 : -0.62, kar(R.sicak[1], 0.72)); cerc("biTas", m, mz[0] - mz[1], mz[0] + mz[1], mz[2], mz[3], 0, -0.5, kar(R.koyu[0], 0.6)); dortM("biKara", m, [mz[0] - 0.1, mz[2], -0.48], [mz[0] + 0.1, mz[2], -0.48], [mz[0] + 0.1, mz[3], -0.48], [mz[0] - 0.1, mz[3], -0.48]); 
      // Köşe: tepesi geniş, dibi dar iki yüz, arada dik kenar
      const M2 = G(k), K0 = [bk, b], K1 = [bu, bu], K2 = [b, bk], T0 = [tk, t], T1 = [tu, tu], T2 = [t, tk]; for (const [a, d, e, f] of [[K0, T0, K1, T1], [K1, T1, K2, T2]]) { const n = egik(M2, a, d, e, f, 0, H); duvar(n, hs, n.U_, [], { renk: tasRenk({ L: R.ziya, kz: 0.03, islak: 0.2, k: 1.02 }), en: S.cep ? [0.8, 1.3] : [0.5, 1.0] }); }
    }
    // Üst silme ve düz dam
    const cev = (q) => [0, 1, 2, 3].flatMap((i) => { const s = (k) => (v) => { const a = (k * PI) / 2, c = Math.cos(a), z = Math.sin(a), f = 1 + q / 3.2; return MZ.at(...(([x, y]) => [x * c - y * z, x * z + y * c])([v[0] * f, v[1] * f])); }; return [[t, -tk], [t, tk], [tu, tu]].map(s(i)); }); halka("biSilme", cev, [[0, H - 0.12, 0.5], [0.05, H - 0.1, 0.9], [0.055, H - 0.03, 0.7], [0.13, H, 0.65], [0.17, H + 0.02, 0.95], [0.17, H + 0.16, 1.08], [-0.4, H + 0.21, 1]], kar(R.ziya[3], 1.05)); Yb("biSilme").duz(cev(-0.4).map((q) => P(...q)), [], Z + H + 0.2, kar(R.sicak[3], 0.95));
    // Kapı: aşağı inen küçük çukur ve dışa açılmış demir kanat
    const M = G(2), k0 = (u, h, d, en, der, boy, c) => { const N = cerceveM(C, M.U, w); kutuM("biSilme", N, u, h, d, en, der, boy, c); }; for (const s of [-1, 1]) k0(0.15 + s * 0.78, -1.2, b + 0.85, 0.2, 1.75, 1.3, R.metal.map((v) => v * 2)); for (let i = 0; i < 4; i++) k0(0.15, -1.2, b + 0.5 + i * 0.36, 1.36, 0.38, 0.56 + i * 0.18, kar(R.tas[2], 1.1)); k0(0.15, -1.1, b + 0.1, 1.36, 0.5, 0.42, kar(R.tas[1], 0.9));
    { const n = (h, s) => M(0.15 - 0.47 - 0.1 * s, h, b + 0.12 + s * 0.78); for (let i = 0; i <= 6; i++) cubuk(S, "biDemir", n(-0.55, i / 6), n(0.66, i / 6), 0.012, [3, 2, 1.6], 5); for (const h of [-0.55, -0.15, 0.25, 0.66]) cubuk(S, "biDemir", n(h, 0), n(h, 1), 0.016, [3, 2, 1.6], 5); }
    { const q = 1.5, d = b + 0.12; cubuk(S, "biDemir", M(q, 0, d), M(q, 0.75, d), 0.018, B, 6); kutuM("biDemir", M, q, 0.62, d, 0.44, 0.02, 0.36, B); dortM("biDuz", M, [q - 0.2, 0.7, d + 0.012], [q + 0.2, 0.7, d + 0.012], [q + 0.2, 0.74, d + 0.012], [q - 0.2, 0.74, d + 0.012], R.beyaz[2]); }
  }
  /* ================= Veli Şemseddin: eyvan ================= */
  function veli() {
    const V = VEL, M = MV, H = [-0.7, ...sirala(0, V.kap, 0.36), ...sirala(V.kap, V.Hw, 0.36).slice(1), ...sirala(V.Hw, V.H, 0.36).slice(1)], uc = (V.u0 + V.u1) / 2, hw = (V.u1 - V.u0) / 2, f = kemer(hw, V.y0, V.r), ta = tasRenk({ L: R.veli, kz: 0, islak: 0.4 });
    const karis = (j, z, u, h) => (h > V.H - 1.0 || h < 0.4 ? kar(R.veliK[(z() * 6) | 0], 0.86 + z() * 0.14) : z() < 0.05 ? kar(R.bazalt, 0.9 + z() * 0.3) : kar(ta(j, z, u, h), 0.86 + z() * 0.24));
    duvar(M, H, () => [0, V.W], [{ u0: V.u0, u1: V.u1, alt: -0.05, ust: (u) => f(u - uc) }], { renk: karis, en: S.cep ? [0.6, 1.1] : [0.22, 0.72], g: 0.009, dd: 0.024 }); kemerTas(M, uc, hw, V.y0, V.r, 0.3, 0, R.koyu, 0.02); kemerTas(M, uc, hw + 0.32, V.y0, V.r + 0.34, 0.22, 0, R.tas, 0.045);
    // Eyvanın içi: beşik tonoz, yan ve arka duvar, yükseltilmiş taş zemin
    const der = V.D - 0.75, iy = kemerYol(hw - 0.05, V.y0, V.r - 0.05, 22).map(([u, h]) => [u + uc, h]); yan("biTas", M, kemerYol(hw, V.y0, V.r, 22).map(([u, h]) => [u + uc, h]), 0.0, -0.5, (i) => kar(R.tas[(i * 3) % 8], 0.75)); profil(Yb("biTas"), M, iy, [[-0.02, -0.5, 0.6], [0.05, -0.5, 0.7]], R.koyu[1]);
    { const yol = kemerYol(hw, V.y0, V.r, 22); for (let i = 0; i < 22; i++) for (let j = 0, d = -0.5; d > -der + 0.02; j++) { const l = Math.min(0.55 + r() * 0.5, der + d); const a = yol[i], b = yol[i + 1], e = d - l; if (l > 0.01) { const c = kar(r() < 0.25 ? R.kizil[(r() * 3) | 0] : R.pas[(r() * 4) | 0], 0.7 + r() * 0.25); const y = [r(), r()]; Yb("biTas").dort(M(a[0] + uc, a[1], d), M(b[0] + uc, b[1], d), M(b[0] + uc, b[1], e), M(a[0] + uc, a[1], e), [y[0], y[1], y[0] + 0.08, y[1], y[0] + 0.08, y[1] + l / 4, y[0], y[1] + l / 4], c); } d = e; } }
    for (const [s, u] of [[1, V.u0], [-1, V.u1]]) { const MM = (a, h, d = 0) => M(u + s * d, h, -s * a - der / 2), pn = s < 0 ? [{ u0: -0.425, u1: 0.275, alt: V.kap, ust: () => 2.02 }] : []; duvar(MM, [-0.4, 0.3, 0.7, 1.0, V.kap, 1.6, 2.02, 2.24, 2.56, V.y0 + 0.04], () => (s > 0 ? [-der / 2, der / 2 + 0.12] : [-der / 2 - 0.12, der / 2]), pn, { renk: (j, z) => kar(z() < 0.12 ? R.bazalt : z() < 0.2 ? R.pas[(z() * 4) | 0] : R.veli[(z() * 6) | 0], 0.72 + z() * 0.3), en: S.cep ? [0.5, 0.9] : [0.24, 0.72], g: 0.011, dd: 0.026 }); if (s < 0) { const e = -(V.W - V.u1), q = [[-0.425, V.kap], [-0.425, 2.02], [0.275, 2.02], [0.275, V.kap]], k = [[-0.36, V.kap], [-0.36, 1.86], [0.06, 1.86], [0.06, V.kap]]; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; dortM("biTas", MM, [...q[i], 0], [...q[j], 0], [...k[j], e], [...k[i], e], kar(R.veli[i], i === 1 ? 0.6 : 0.95)); } // eşiksiz açıklık, üstünde uzun taş lento
        const LT = [[-0.6, 2.02], [0.52, 2.02], [0.52, 2.14], [-0.6, 2.14]]; dortM("biSilme", MM, ...LT.map((p) => [...p, 0.02]), kar(R.beyaz[2], 0.72)); dortM("biSilme", MM, [-0.6, 2.02, 0.02], [0.52, 2.02, 0.02], [0.52, 2.02, -0.2], [-0.6, 2.02, -0.2], kar(R.beyaz[2], 0.5)); dortM("biVeli", MM, [der / 2 - 0.96, 2.55, 0.016], [der / 2 - 0.03, 2.55, 0.016], [der / 2 - 0.03, 2.94, 0.016], [der / 2 - 0.96, 2.94, 0.016], [0.72, 0.72, 0.72]); veliUv(); } }
    { const N = (u, h, d = 0) => M(u, h, -der + d); duvar(N, [V.kap - 0.05, 1.6, 2.0, 2.3, 2.62, 2.95, 3.3, 3.65, 4.0, 4.35, 4.7, 5.05, 5.4, 5.86], (h) => { if (h <= V.y0) return [V.u0 - 0.1, V.u1 + 0.1]; let a = 0, b = hw; for (let i = 0; i < 14; i++) { const m = (a + b) / 2; f(m) > h ? (a = m) : (b = m); } return [uc - a - 0.08, uc + a + 0.08]; }, [], { renk: (j, z, u, h) => kar(z() < 0.2 ? R.koyu[(z() * 3) | 0] : R.veli[(z() * 6) | 0], 0.6 + z() * 0.2), en: S.cep ? [0.5, 0.9] : [0.26, 0.7], g: 0.01, dd: 0.022 }); }
    function veliUv() { const u = Yb("biVeli").u; if (u) for (let i = u.length - 8, k = [0, 0, 1, 0, 1, 1, 0, 1]; i < u.length; i++) u[i] = k[i % 8]; }
    // Set: önde taş duvar, solda basamaklı giriş
    const s0 = V.u0 + 0.95, Ms = (u, h, d = 0) => M(u, h, d - 0.28); duvar(Ms, [-0.5, 0.18, 0.55, 0.9, V.kap - 0.12], () => [s0, V.u1], [], { renk: tasRenk({ L: R.veliK, kz: 0.025, islak: 0.2, k: 0.92 }) }); kutuM("biSilme", M, (s0 + V.u1) / 2, V.kap - 0.12, -0.42, V.u1 - s0 + 0.04, 0.36, 0.13, kar(R.tas[2], 1.05)); dortM("biTas", M, [s0, -0.3, -0.28], [s0, V.kap, -0.28], [s0, V.kap, -2.3], [s0, -0.3, -2.3], R.tas[1]);
    for (let i = 0; i < 6; i++) kutuM("biSilme", M, s0 - 0.33, -0.4, -0.5 - i * 0.3, 0.66, 0.32, 0.4 + 0.12 + (i * (V.kap - 0.12)) / 5, kar(R.tas[(i * 3) % 8], 1));
    dortM("biDoseme", M, [s0 - 0.01, V.kap, -0.5], [V.u1, V.kap, -0.5], [V.u1, V.kap, -der], [s0 - 0.01, V.kap, -der], kar(R.veli[2], 1.45)); dortM("biDoseme", M, [V.u0, V.kap, -2.2], [s0, V.kap, -2.2], [s0, V.kap, -der], [V.u0, V.kap, -der], kar(R.veli[2], 1.45));
    // Üç açık mezar: taş çerçeve, içi toprak
    for (const [m, u0, u1] of [[-1.55, 3.0, 5.24], [-3.17, 2.95, 5.16], [-4.4, 3.05, 5.1]]) { const um = (u0 + u1) / 2, L = u1 - u0, c = () => kar(R.tas[(r() * 8) | 0], 0.98 + r() * 0.14); for (const s of [-1, 1]) { const y = 0.36 + r() * 0.24, a = L * y; kutuM("biSilme", M, u0 + a / 2, V.kap, m + s * 0.34, a - 0.008, 0.13, 0.15 + r() * 0.03, c()); kutuM("biSilme", M, u1 - (L - a) / 2, V.kap, m + s * 0.34 + (r() - 0.5) * 0.02, L - a - 0.008, 0.13, 0.15 + r() * 0.03, c()); kutuM("biSilme", M, um + s * (L / 2 - 0.065), V.kap, m, 0.13, 0.55, 0.15, c()); } dortM("biToprak", M, [u0 + 0.1, V.kap + 0.05, m + 0.29], [u1 - 0.1, V.kap + 0.05, m + 0.29], [u1 - 0.1, V.kap + 0.05, m - 0.29], [u0 + 0.1, V.kap + 0.05, m - 0.29], [0.56, 0.5, 0.45]); }
    S.torna("biSilme", P(...M.at(5.2, -1.55)), [[0.17, Z + V.kap], [0.16, Z + V.kap + 0.13], [0.09, Z + V.kap + 0.2], [0.004, Z + V.kap + 0.22]], 9, kar(R.beyaz[2], 0.85)); // baş ucundaki yuvarlak taş
    // Oymalı pano
    dortM("biVeli", M, [V.u1 + 0.06, 2.55, 0.016], [V.u1 + 0.98, 2.55, 0.016], [V.u1 + 0.98, 2.94, 0.016], [V.u1 + 0.06, 2.94, 0.016], [0.72, 0.72, 0.72]); veliUv();
    // Batı kanadı, arka kütle
    const dr = 9.0; duvar(M, H.filter((h) => h <= V.Hw + 0.01), () => [-V.Lw, 0], [{ u0: -4.55, u1: -4.37, alt: 1.55, ust: kemer(0.09, 1.95, 0.12) }, { u0: -7.85, u1: -7.2, alt: 2.65, ust: () => 2.9 }], { renk: karis, en: S.cep ? [0.7, 1.2] : [0.38, 0.85], g: 0.006, dd: 0.015 }); cerc("biTas", M, -4.55, -4.37, 1.55, 2.05, 0, -0.5, kar(R.koyu[1], 0.6)); dortM("biKara", M, [-4.6, 1.5, -0.45], [-4.3, 1.5, -0.45], [-4.3, 2.1, -0.45], [-4.6, 2.1, -0.45]); Yb("biOyma").dort(M(-7.85, 2.65, -0.012), M(-7.2, 2.65, -0.012), M(-7.2, 2.9, -0.012), M(-7.85, 2.9, -0.012), [0.26, 0, 0.26, 0.5, 0.49, 0.5, 0.49, 0], R.tas[3]);
    const yz = (A, C, hs, dl = [], kk = {}) => { const a = M.at(...A), b = M.at(...C), l = Math.hypot(b[0] - a[0], b[1] - a[1]), U = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], N = cerceveM(a, U, w); duvar(N, hs, () => [0, l], dl, { renk: tasRenk({ L: R.veliK, kz: 0.025, islak: 0.35, k: 0.93 }), ...kk }); return N; }, hw2 = H.filter((h) => h <= V.Hw + 0.01), arkH = [-0.7, ...sirala(0, 3.5, 0.37)];
    yz([-V.Lw, -dr], [-V.Lw, 0], hw2, [], {}); yz([2.6, -dr], [-V.Lw, -dr], hw2.map((h) => h * 0.8 - 0.05)); yz([2.6, -V.D], [2.6, -dr], arkH); yz([0, 0], [0, -V.D], H.filter((h) => h >= V.Hw - 0.8)).at; yz([V.W, -V.D], [0, -V.D], H.filter((h) => h > 3)); 
    yz([V.W, 0], [V.W, -V.D], H, [{ u0: der / 2 - 0.06, u1: der / 2 + 0.36, alt: V.kap, ust: () => 1.86 }]);
    // Doğudaki basamaklı ayaklar
    const ay = (u0, u1, d0, d1, h) => { const hh = [-0.7, ...sirala(0, h, 0.38)]; yz([u0, d0], [u1, d0], hh); yz([u1, d0], [u1, d1], hh); yz([u1, d1], [u0, d1], hh); kutuM("biSilme", M, (u0 + u1) / 2, h, (d0 + d1) / 2, u1 - u0 + 0.12, d0 - d1 + 0.12, 0.13, kar(R.tas[3], 1.05)); }; ay(V.W, V.s1, 0.002, -1.05, V.hs); ay(V.s1 - 0.55, V.p1, 0.006, -V.dp - 0.06, V.hp); ay(V.W, V.p1, -V.y1, -V.D, V.hq);
    kutuM("biSilme", M, (V.W + V.p1) / 2, -0.3, -V.D / 2 - 0.1, V.p1 - V.W - 0.15, V.y1 - V.dp, 0.42, kar(R.tas[1], 0.95));
    // Damlar: ince sac kenarlı, hafif eğimli
    const dam = (u0, u1, d0, d1, h, eg) => { const q = [[u0 - 0.16, d0 + 0.18], [u1 + 0.16, d0 + 0.18], [u1 + 0.16, d1 - 0.18], [u0 - 0.16, d1 - 0.18]], m = [(u0 + u1) / 2, (d0 + d1) / 2]; for (let i = 0; i < 4; i++) { const a = q[i], b = q[(i + 1) % 4]; dortM("biMetal", M, [a[0], h - 0.06, a[1]], [b[0], h - 0.06, b[1]], [b[0], h + 0.13, b[1]], [a[0], h + 0.13, a[1]], kar(R.metal, 0.8)); dortM("biMetal", M, [a[0], h + 0.13, a[1]], [b[0], h + 0.13, b[1]], [m[0], h + eg, m[1]], [m[0], h + eg, m[1]], R.metal); dortM("biMetal", M, [a[0], h - 0.05, a[1]], [b[0], h - 0.05, b[1]], [m[0], h - 0.05, m[1]], [m[0], h - 0.05, m[1]], kar(R.metal, 0.5)); } };
    dam(0, V.W, 0, -V.D, V.H, 0.55); dam(-V.Lw, -0.18, 0, -dr, V.Hw, 0.5); dam(0.1, 2.6, -V.D - 0.2, -dr, 3.55, 0.3);
  }

  o.yap = () => { serefhan(); bacilar(); ziyaeddin(); veli(); biMedrese(S, o); biCevre(S, o); biIc(S, o); if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => !icteP(BAHCE, x + kay[0], y + kay[1])); if (S.serpistir) { const eski = S.serpistir, el = new Set(o.agac.map((q) => q[1] + "_" + q[2])), uz = ([x, y]) => !icteP(BAHCE, x + kay[0], y + kay[1]); S.serpistir = function (b) { const d = eski.call(this, b); for (const k of ["cinar", "servi", "cam"]) if (d.agac?.[k]) d.agac[k] = d.agac[k].filter((q) => el.has(q[0] + "_" + q[1]) || uz(q)); if (d.cimen) d.cimen = d.cimen.filter(([x, y]) => !(icteP(BAHCE, x + kay[0], y + kay[1]) && !serbest(x, y))).map((q) => { const X = q[0] + kay[0], Y = q[1] + kay[1]; return icteP(BAHCE, X, Y) ? [q[0], q[1], q[2] * (Y < 1.5 ? 0.62 : 0.3), q[3]] : q; }); for (const k of ["lamba", "tas", "yeni"]) if (d[k]) d[k] = d[k].filter(uz); return d; }; } };
  o.icCanli = (K, sahne) =>  { const n = K.children.length, c = biCanli(o, S, K, sahne), q = o.icMerkez; if (o.odakta !== "ziya") return c; return icIsik(c, K, n, biMalzeme(S.cep), { cam: ["icBiGun"], orta: [q[0], o.Z + 1.5, -q[1]], guc: 16, renk: "#e9edf0", noktaRenk: "#f1e6d4", spot: 0.35, nokta: 0.4, ortam: 0.5, taban: 0.04, ton: { icBiSari: [0.6, 0.72, 1.12], icBiTas: [0.8, 0.86, 1.0], icBiToprak: [0.7, 0.72, 0.76], icBiOrtu: [0.75, 0.72, 0.72] } }); };
  const W = w;
  const s_ = (a, b, h) => MS(a, h, -b), z_ = (a, b, h) => MZ(a, h, -b), b_ = (a, b, h) => MB(a, h, -b), v_ = (u, d, h) => MV(u, h, d); // kuzey artı
  o.nok = { s_, z_, b_, v_ };
  const medDur = { yol: [W(-3, 21, 2.0), W(-1.5, 22.5, 1.8)], bak: W(3.2, 31, 3.6), ad: "İhlâsiye Medresesi", yazi: "Tabelasında 1216'da Selçuklular eliyle kurulduğu, 1589'da Bitlis hâkimi V. Şerefhan'ın onarttığı yazar. Taç kapısı, yuvarlak köşe kuleleri ve külahlı ayaklarıyla bahçenin kuzeyini kapatır." };
  o.ziyaret = () => [
    { yol: [W(-3.0, -6.4, 2.6), W(-8.0, -5.4, 1.75)], bak: s_(0, 0, 3.6), ad: "II. Şerefhan Türbesi", yazi: "Bitlis'i yöneten Şerefhanlar ailesinden II. Şerefhan'a verilir. Tabelasında vefatı 1421 diye geçer. Kitabesi yoktur; yapının 15. yüzyılın ikinci yarısında kurulduğu söylenir." },
    { yol: [s_(4.6, -4.6, 1.5), s_(4.9, -3.2, 1.3)], bak: s_(2.3, -2.3, 0.8), ad: "Köşe piramitleri", yazi: "Dıştan sekizgendir. Kare tabanın köşeleri küçük taş piramitlerle sekizgene bağlanır. Üstünü iri kesme taştan sivri bir külah örter." },
    medDur,
    { yol: [s_(4.8, 0.15, 1.6), s_(3.4, 0.1, 1.55), s_(2.4, 0.1, 1.4), s_(1.68, 0.12, 1.2)], bak: s_(-1.1, 0.0, 0.35), ad: "Türbenin içi", yazi: "Dar kapıdan bir basamak aşağı inilir. Dört geniş sivri kemerin taşıdığı küçük, kubbeli bir odadır. Çakıl serili zeminde taş bir çerçevenin içinde alçak mezar taşları sıralanır." },
    { yol: [s_(1.68, 0.12, 1.2), s_(1.45, 0.1, 1.2)], bak: s_(-0.5, 0.0, 4.2), ad: "Taş kubbe", yazi: "Küçük kubbe, içeriden bakılınca halka halka dizilmiş kesme taşlarla örülüdür; eteğini ince bir silme dolanır." }
  ];
  if (odak) Object.assign(o, odak(o, S));
  // Çevre (30. tur): yalnız fotoğraflarda görülen parçalar
  // Dört türbe aynı malzemeleri paylaşır: başka türbede verilen renk ve ışık, buraya gelince geri alınır
  { const M = biMalzeme(S.cep), eski = M.biRenk0 || Object.fromEntries(Object.entries(M).filter(([, m]) => m?.color).map(([a, m]) => [a, m.color.clone()])); if (!M.biRenk0) Object.defineProperty(M, "biRenk0", { value: eski }); for (const a in eski) { const m = M[a]; m.color.copy(eski[a]); delete m.userData.renk31; const u = m.userData.pIsik; if (u) { u.uPt.value = 0; u.uPk.value = 0; } } }
  if (S.t?.id === "ziyaettin-han") renkAyar(o, { biTas: [0.9, 1.02, 1.08], biSilme: [0.9, 1.02, 1.08] }); // 31. tur: fotoğrafta kırmızısı daha az, boz kahverengi
  if (S.t?.id === "veli-semseddin-han") renkAyar(o, { biTas: [0.86, 0.96, 1.04], biSilme: [0.86, 0.96, 1.04], biToprak: [0.42, 0.55, 0.72], biCakil: [0.42, 0.55, 0.72], icBiToprak: [0.42, 0.55, 0.72], icBiCakil: [0.42, 0.55, 0.72], biDoseme: [0.7, 0.82, 0.92] });
  return cevre30(S, o, (A) => {
    if (S.t?.id === "ziyaettin-han") {
    // Fotoğrafta bakımlı çim değil, kurumuş ot: taş eteğin dibinde yabani ot öbekleri
    for (const [x, y, R] of [[-4.6, 4.2, 0.4], [-6.1, 1.6, 0.35], [-2.6, 5.4, 0.35], [-7.4, 0.4, 0.4]]) A.cali([x, y], { R, H: R * 1.5, n: 300, b: 0.055, K: YES.kuru }); A.tarh([-1.2, 5.9], [-5.9, 2.4], 0.5, { h: 0.26, sik: 120, by: 0.045, K: YES.kuru }); A.dokuk([-5.4, 6], 3.4, 420);
    }
    if (S.t?.id === "veli-semseddin-han") {
    // Çimin kıyısındaki uzun saplı pembe çiçekler ve taş yol boyunca kırmızı çiçekli tarh
    const PB = ["#d9428c", "#ec86b6", "#f3cfe0"].map(A.renk), KR = ["#c8412a", "#e07a2c"].map(A.renk); for (const [x, y, H] of [[10.4, -6.6, 0.95], [9.6, -7.4, 0.85], [11.2, -5.8, 0.9], [8.6, -8.0, 0.8]]) A.cali([x, y], { R: 0.42, H, n: 300, b: 0.045, K: YES.acik, cicek: PB, co: 0.3 }); A.tarh([6.8, -10.4], [-1.6, -11.8], 0.7, { h: 0.4, sik: 130, by: 0.055, cicek: KR, co: 0.22 });
    }
  });
}

export const BI_ODAK = {
  "ii-serefhan": () => ({}),
  "uc-bacilar": (o) => { const { b_, s_, z_ } = o.nok, { P, MB } = o; return {
    odakta: "bacilar", merkez: P(...BAC.C), yari: 4.5, on: MB.n, tepe: BAC.H, T: (a, b) => P(...MB.at(a, b)), bakis: { u: [0.55, -0.83], e: 0.05, d: 9.6 }, yuru: [...P(1.5, -5), ...P(-0.5, 1)], icMerkez: P(...BAC.C),
    ziyaret: () => [
      { yol: [b_(5.5, -9.5, 2.6), b_(3.6, -7.4, 1.9)], bak: b_(0, 0, 1.9), ad: "Üç Bacılar Türbesi", yazi: "Tabelasında 15. yüzyıla tarihlenir. Dikdörtgen planlı, düz damlı, koyu kesme taştan bir yapıdır. II. Şerefhan'ın kızlarına ait sayılır; adları bilinmez." },
      { yol: [b_(-5.4, -2.6, 1.6), b_(-5.2, 0.6, 1.5)], bak: b_(-1.8, 0.2, 1.3), ad: "Sivri kemerler", yazi: "Dar yüzlerinde birer, uzun yüzlerinde ikişer sivri kemer vardır. Hepsi açıktır; içerisi dört yandan görünür." },
      { yol: [b_(0.3, -5.2, 1.6), b_(0, -3.65, 1.6)], bak: b_(0, 1.0, -0.05), ad: "Mezarlar", yazi: "Kemerin önünden bakınca içeride taş çerçeveler arasında mermer mezarlar sıralanır. Ortadaki uzun sandukanın gövdesi çatlamış. Üzerlerindeki yazılar fotoğraflardan okunamadığı için burada bezeme olarak çizildi." },
      { yol: [b_(-4.8, 5.6, 1.7), b_(-5.0, 8.4, 1.75)], bak: z_(0, 0, 1.6), ad: "Yandaki türbeler", yazi: "Kuzeyinde eğik duvarlı Ziyaeddin Han, batısında külahlı II. Şerefhan türbesi durur. Hepsi İhlâsiye Medresesi'nin bahçesindedir." }
    ] }; },
  "ziyaettin-han": (o) => { const { z_ } = o.nok, { P, MZ, w } = o; return {
    odakta: "ziya", yayDar: [-8, 8], merkez: P(...ZIY.C), yari: 5, on: [-0.65, 0.76], tepe: ZIY.H, T: (a, b) => P(...MZ.at(a, -b)), bakis: { u: [-0.68, 0.73], e: 0.05, d: 10.4 }, yuru: [...P(-6, 22), ...P(1, 18.5)],
    ziyaret: () => [
      { yol: [z_(-9.5, 9.5, 3.4), z_(-6.6, 7.2, 1.9)], bak: z_(0, 0, 1.6), ad: "Ziyaeddin Han Türbesi", yazi: "Şerefhanlar ailesinden Ziyaeddin Han'a verilir. Tabelasında vefatı 1394, yapımı 14. yüzyıl sonu ile 15. yüzyıl başı diye geçer." },
      { yol: [z_(-6.4, 4.6, 1.7), z_(-7.0, 1.6, 1.7)], bak: z_(-3.0, 0.4, 1.8), ad: "Köşe üçgenleri", yazi: "Altta kareye yakın duran duvarlar yukarı doğru çokgene döner. Köşelerde ters duran iri üçgenler belirir. Üstü külahsız, düz damla biter." },
      { yol: [w(-3, 21, 2.0), w(-1.5, 22.5, 1.8)], bak: w(3.2, 31, 3.6), ad: "İhlâsiye Medresesi", yazi: "Türbenin hemen kuzeyindeki medrese. Tabelasına göre 1216'da kuruldu, 1589'da V. Şerefhan onarttı." },
      { yol: [z_(-0.2, 7.6, 1.5), z_(-0.15, 5.4, 0.75), z_(-0.15, 3.6, 0.25), z_(0.0, 2.35, 0.5), z_(0.2, 1.75, 0.7)], bak: z_(-0.1, -1.4, 0.0), ad: "Türbenin içi", yazi: "Alçak kapıdan toprak zeminli yüksek bir odaya inilir. Uzun taş sandukalar yan yana dizilidir; bir bölümünün üstüne renkli kumaşlar örtülmüştür." },
      { yol: [z_(0.2, 1.75, 0.7), z_(0.15, 1.2, 0.75)], bak: z_(-1.1, -1.3, 2.2), ad: "Kemerli tonoz", yazi: "Geniş taş kuşaklar duvardan yükselip tepede birleşir. Köşelerde aralarında sivri kemerli girintiler kalır." }
    ] }; },
  "veli-semseddin-han": (o) => { const { v_ } = o.nok, { P, MV } = o; return {
    odakta: "veli", merkez: P(...MV.at(1.5, -3)), yari: 8, on: MV.n, tepe: VEL.H, T: (a, b) => P(...MV.at(a, -b)), yayDar: [-3, 5], bakis: { u: [0.883, -0.46], e: 0.12, d: 14 }, yuru: [...P(-24, 22), ...P(-28.5, 31)], icMerkez: P(...MV.at(2.5, -3)),
    ziyaret: () => [
      { yol: [v_(11, 9.5, 3.4), v_(8.0, 7.5, 1.9)], bak: v_(2.4, -1, 3.0), ad: "Veli Şemseddin Türbesi", yazi: "Medresenin batısında, büyük kemeriyle bahçeye açılan bir eyvan. Tabelasında 1421 tarihi yazar." },
      { yol: [v_(2.4, 4.6, 1.7), v_(1.0, 1.6, 1.7), v_(1.1, -1.5, 2.6), v_(1.7, -2.9, 2.92)], bak: v_(4.4, -2.9, 1.5), ad: "Eyvanın içi", yazi: "Yükseltilmiş taş zeminde, içleri toprak dolu üç açık mezar vardır. Üstünü sivri bir beşik tonoz örter." },
      { yol: [v_(7.0, 3.6, 1.8), v_(6.6, 2.6, 2.3)], bak: v_(6.0, 0, 2.75), ad: "Oymalı taş", yazi: "Kemerin sağında, duvara örülmüş geometrik oymalı küçük bir taş görülür." },
      { yol: [v_(-3.4, 6.6, 1.8), v_(-6.2, 5.4, 1.8)], bak: v_(-3.8, 0, 2.0), ad: "Batı kanadı", yazi: "Yandaki alçak bölümde çilehane hücreleri bulunduğu söylenir. İçinin fotoğrafı bulunmadığından ziyaret dışarıda biter." }
    ] }; }
};
