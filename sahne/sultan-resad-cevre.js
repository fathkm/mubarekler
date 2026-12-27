// V. Mehmed Reşad Türbesi'nin çevresi: Reşadiye Mektebi ve kubbeli mescidi, servili yol, demir kapı, bahçe duvarı, şehzade mezarları.
// Okul sınırı OpenStreetMap'ten; kat yükseklikleri, pencere sayısı, mezarların sayısı ve yerleri Commons fotoğraflarından kestirildi.
import { renk, B, ofset, cepheYap, bahce } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { yuz, sekilN, dortN } from "./bursa-ortak.js";
import { kemerY, ters } from "./iii-murad.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { U, V } from "./sultan-resad-doku.js";

const PI = Math.PI, P2 = PI * 2, kar = (c, k) => c.map((v) => v * k), HARDAL = renk("#d8b27a"), SILME = renk("#e8d3a8"), DOG = "#5a3a26", DEM = renk("#1f2a26"), KUR = renk("#87909a");
const OK = [[-2.8, -13.8], [-2.8, -19.6], [-5.4, -19.6], [-5.4, -35], [-3, -35], [-3, -41.5], [10.4, -41.5], [10.4, -35], [12.6, -35], [12.6, -31], [14.6, -31], [14.6, -25], [27.2, -25], [27.2, -13.8]], ME = [36.9, -22.1];
export const rsSil = (b, a, c) => (a > -7 && a < 29 && c > -43 && c < -13 && !/ürbe/.test(b.ad || "")) || Math.hypot(a - ME[0], c - ME[1]) < 5;
export function rsCevre(S, o) {
  const { P, G, W, cep, kutu, Fs, cok, dort } = o, r = rasgele(1914), M = "rsMermer", yh = (a, b) => S.h(...P(a, b));
  okul(); mescit(); yol(); mezarlar(); duvarlar();

  /* ================= Reşadiye Mektebi ================= */
  function okul() {
    const g = G - 2.2, H = 11.4, p = cok(OK), n = p.length; // OK saat yönünün tersine
    for (let i = 0; i < n; i++) { const a = p[i], b = p[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]), on = i === n - 1, orta = i === 5, m = l < 3.2 ? (l > 2.2 ? 1 : 0) : Math.round(l / (on ? 2.5 : 2.7)), Hh = i >= 4 && i <= 6 ? H + 1.9 : H, L = []; for (let k = 0; k < m; k++) { const x = ((k + 0.5) * l) / m, kp = orta && k === (m >> 1); if (kp) L.push({ x, w: 1.7, y: 2.3, h: 3.3, t: "sivri", c: "#d9d6cd", cg: 0.34, cm: M, iz: "kapi", kr: "#3f281b" }); else L.push({ x, w: 1.15, y: 3.2, h: 2.35, t: "sivri", c: "#e8d3a8", cg: 0.13, iz: cep ? "surme" : "lokma", ara: 0.27, kr: DOG }); L.push({ x, w: 1.15, y: 7.35, h: 2.1, t: "duz", c: DOG, cg: 0.1, iz: "surme" }); }
      cepheYap(S, "rsSiva", a, b, g, Hh, L, { r: HARDAL, kalin: 0.4, camAd: "rsCam" }); const F = yuz(S, a, b, g); for (const [y, h, z, c] of [[0, 2.75, 0.1, renk("#bfb29a")], [6.55, 0.22, 0.12, SILME], [6.25, 0.1, 0.07, SILME], [10.1, 0.16, 0.08, SILME]]) F.kutu("rsSiva", 0, y, z / 2, l + 0.02, h, z, c); for (const x of [-l / 2 + 0.3, l / 2 - 0.3]) F.kutu("rsSiva", x, 2.75, 0.04, 0.55, H - 3, 0.1, SILME); if (orta) F.kutu("rsKabartma", 0, 10.6, 0.05, l * 0.8, 1.1, 0.1, renk("#8fb8bd"));
      // Geniş ahşap saçağın payandaları
      if (!cep) { const q = Math.max(2, Math.round(l / 1.3)); for (let j = 0; j <= q; j++) { const x = -l / 2 + (j * l) / q; F.kutu("rsAhsap", x, Hh - 0.14, 0.45, 0.1, 0.14, 0.9, renk("#5a3a26")); } } }
    const k = (a, b, u, L, W2, y, e = 0.4) => S.kirma({ m: P(a, b), u, L, W: W2 }, y, { tasma: 1.05, egim: e, baca: false }); k(12.2, -19.4, U, 30, 11.2, g + H); k(3.6, -27.3, V, 15.4, 18, g + H); k(3.7, -36.5, V, 10, 13.4, g + H + 1.9); { const Q = [[-3, -31.5], [-3, -41.5], [10.4, -41.5], [10.4, -31.5]], q = cok(Q); for (let i = 0; i < 4; i++) { const a = q[i], b = q[(i + 1) % 4], F = yuz(S, a, b, g); if (i !== 1) F.yuzey("rsSiva", sekilN(dortN(-F.l / 2, F.l / 2, H - 0.3, H + 1.9)), 0.01, 0.25, HARDAL); } }
    for (const [a, b, h] of [[4, -17.5, 2.6], [19, -21.5, 2.6], [8, -28, 3.6], [-1.5, -26, 2.4]]) { kutu("rsSiva", a, b, 9.2 + h - 1.4, 0.7, 0.7, 2.3, kar(HARDAL, 0.95)); kutu("rsSiva", a, b, 9.2 + h + 0.9, 0.9, 0.9, 0.14, SILME); }
    { const q = P(27.4, -14.6); cubuk(S, "rsDemir", [...q, G - 1], [...q, G + 9], 0.06, renk("#9a8a6a"), 6); }
  }
  /* ================= Kubbeli mescit ================= */
  function mescit() {
    const [a0, b0] = ME, c = P(a0, b0), g = yh(a0, b0), R = 6.3, p = Array.from({ length: 8 }, (_, k) => { const t = (k - 0.5) * PI / 4; return P(a0 + R * Math.cos(t), b0 + R * Math.sin(t)); }), H = 7.4; for (let k = 0; k < 8; k++) { const a = p[k], b = p[(k + 1) % 8], F = yuz(S, a, b, g), L = kemerY(0, 1.9, 1.6, 4.3, 0.6, 12); F.sek("rsSiva", sekilN(dortN(-F.l / 2, F.l / 2, -1.5, H), [ters(L)]), -0.4, 0.4, renk("#dcb873")); F.yuzey("rsCam", sekilN(L), -0.36, 1); F.sek("rsSiva", sekilN(kemerY(0, 2.4, 1.35, 4.8, 0.6, 12), [ters(L)]), 0, 0.08, SILME); for (const x of [-0.45, 0, 0.45]) F.kutu("rsAhsap", x, 1.6, -0.3, 0.07, x ? 3.6 : 4.1, 0.06, renk(DOG)); for (const y of [2.6, 3.7, 4.7]) F.kutu("rsAhsap", 0, y, -0.3, 1.8, 0.07, 0.06, renk(DOG)); for (const e of [-1, 1]) F.kutu("rsSiva", e * (F.l / 2 - 0.18), -1.5, 0.03, 0.36, H + 1.5, 0.12, SILME); F.kutu("rsSiva", 0, -1.5, 0.05, F.l, 2.1, 0.12, renk("#bfb29a")); }
    for (const [y, h, d] of [[6.6, 0.12, 0.08], [H - 0.2, 0.14, 0.16], [H - 0.06, 0.16, 0.32]]) S.silme("rsSiva", p, g + y, h, d, SILME); S.b("kursun").duz(ofset(p, 0.3), null, g + H + 0.1, KUR);
    const pr = [[5.35, H + 0.1], [5.35, H + 0.9], [5.5, H + 1.0], [5.62, H + 1.5], [5.5, H + 2.5], [4.95, H + 3.6], [3.9, H + 4.6], [2.5, H + 5.4], [1.2, H + 5.95], [0.4, H + 6.35], [0.15, H + 6.7]].map(([q, h]) => [q, g + h]); S.torna("kursun", c, pr, cep ? 32 : 56); for (let i = 0; i < 28; i++) { const f = (i / 28) * P2, q = ([R2, h]) => [c[0] + (R2 + 0.01) * Math.cos(f), c[1] + (R2 + 0.01) * Math.sin(f), h]; for (let j = 2; j < pr.length - 2; j++) cubuk(S, "rsDuz", q(pr[j]), q(pr[j + 1]), 0.03, KUR, 3); } S.alem(c, g + H + 6.6, 0.9);
    { const y = g; kutu("rsSiva", 29.4, -20.5, y - G - 1.5, 4.8, 5, 5.5 + 1.5, HARDAL); S.kirma({ m: P(29.4, -20.5), u: U, L: 4.8, W: 5 }, y + 5.5, { tasma: 0.4, egim: 0.3, baca: false }); }
  }
  /* ================= Servili yol, demir kapı ================= */
  function yol() {
    const y = (a, b) => yh(a, b) + 0.035, n = 26, A0 = 14.0, A1 = 46.6; for (let i = 0; i < n; i++) { const a = A0 + ((A1 - A0) * i) / n, b = A0 + ((A1 - A0) * (i + 1)) / n; S.b("rsYol").dort([...P(a, -1.6), y(a, -1.6)], [...P(b, -1.6), y(b, -1.6)], [...P(b, 1.6), y(b, 1.6)], [...P(a, 1.6), y(a, 1.6)], [a / 3.2, 0, b / 3.2, 0, b / 3.2, 1, a / 3.2, 1]); }
    for (const e of [-1, 1]) for (let i = 0; i < 16; i++) { const a = 14.6 + i * 2; kutu(M, a + 0.9, e * 1.72, yh(a + 0.9, e * 1.72) - G - 0.15, 1.96, 0.14, 0.27, kar(B, 0.85)); }
    const m = cep ? 80 : 190; for (let i = 0; i < m; i++) { const e = i % 2 ? 1 : -1, a = 14.6 + r() * 31, b = e * (1.95 + r() * 0.5), k = r() < 0.5; ot(S.b("rsOt"), [...P(a, b), yh(a, b)], 0.24 + r() * 0.2, r, k ? [renk("#b3202a"), renk("#c93a34"), renk("#3f5c2c")] : [renk("#4c6a34"), renk("#6b8a48"), renk("#35502a")], 6); }
    // Demir parmaklık: taş kaide, yuvarlak tepeli mermer babalar
    const AK = 47, eg = (b) => AK - 0.1 * b, par = (b0, b1) => { const l = Math.abs(b1 - b0), k = Math.round(l / 3.4); for (let i = 0; i < k; i++) { const p = b0 + ((b1 - b0) * i) / k, q = b0 + ((b1 - b0) * (i + 1)) / k, c = (p + q) / 2, z = yh(eg(c), c), F = yuz(S, P(eg(p), p), P(eg(q), q), z); F.kutu("rsTas", 0, -0.9, 0, F.l, 1.45, 0.42, kar(B, 0.92)); F.kutu(M, 0, 0.55, 0, F.l + 0.05, 0.12, 0.54, kar(B, 0.95)); for (const h of [0.85, 1.95]) F.kutu("rsDemir", 0, h, 0, F.l, 0.045, 0.045, DEM); const t = cep ? 9 : 20; for (let j = 0; j < t; j++) { const x = -F.l / 2 + ((j + 0.5) * F.l) / t; F.kutu("rsDemir", x, 0.67, 0, 0.025, 1.5, 0.025, DEM); if (!cep) F.kutu("rsDemir", x, 2.17, 0, 0.05, 0.05, 0.02, DEM); } babas(eg(p), p, 2.05, 0.4); } };
    const babas = (a, b, H, w) => { const z = yh(a, b) - G; kutu(M, a, b, z - 0.6, w + 0.12, w + 0.12, 1.1, kar(B, 0.95)); kutu(M, a, b, z + 0.5, w, w, H - 0.5, kar(B, 1.0)); kutu(M, a, b, z + H, w + 0.14, w + 0.14, 0.12, kar(B, 1.05)); S.torna(M, P(a, b), Array.from({ length: 7 }, (_, i) => [Math.max(0.01, (w / 2 + 0.03) * Math.cos((i / 6) * PI / 2)), G + z + H + 0.12 + (w / 2) * Math.sin((i / 6) * PI / 2)]), 16); };
    par(-2.0, -33); par(2.0, 29); for (const e of [-1, 1]) babas(eg(e * 2), e * 2, 2.75, 0.62);
    { const z = yh(47, 0); for (const e of [-1, 1]) { const p = (t, h) => [...P(47.05 - 1.55 * t * 0.92, e * (1.68 - 0.55 * t)), z + h]; for (const h of [0.15, 1.0, 2.0]) cubuk(S, "rsDemir", p(0, h), p(1, h + (h > 1.5 ? 0.25 : 0)), 0.028, DEM, 4); for (let i = 0; i <= 10; i++) cubuk(S, "rsDemir", p(i / 10, 0.1), p(i / 10, 2.15 + 0.25 * (i / 10)), 0.016, DEM, 4); } }
    // Tanıtım tabelası ve aydınlatma direği
    { const a = 45.6, b = 4.0, z = yh(a, b), F = yuz(S, P(a + 0.6, b - 0.55), P(a + 0.6, b + 0.55), z); F.kutu("rsDuz", 0, 0.75, -0.03, 1.16, 1.2, 0.05, renk("#c9ccca")); F.dik("rsYazi", -0.55, 0.55, 0.78, 1.92, 0.004, [1120 / 2048, 0, 1680 / 2048, 1 - 448 / 1024]); for (const x of [-0.5, 0.5]) F.kutu("rsDemir", x, -0.2, -0.05, 0.06, 2.1, 0.06, DEM); }
    for (const [a, b] of [[20.8, 4.6], [36.4, -4.6]]) { const q = P(a, b), z = yh(a, b); S.torna("rsDemir", q, [[0.14, z - 0.05], [0.13, z + 0.5], [0.06, z + 0.6], [0.05, z + 3.4], [0.12, z + 3.5]], 10, DEM); S.torna("rsDuz", q, [[0.1, z + 3.5], [0.2, z + 3.85], [0.18, z + 3.9]], 8, renk("#f2efe6")); S.torna("rsDemir", q, [[0.24, z + 3.9], [0.02, z + 4.12]], 8, DEM); S.lambaNok?.push([...q, z + 3.7]); }
  }
  /* ================= Şehzade mezarları ================= */
  function mezarlar() {
    const bas = [Math.cos(3.65), Math.sin(3.65)], sahide = (q, H, yes, z) => { const F = yuz(S, [q[0] + bas[1] * 0.24, q[1] - bas[0] * 0.24], [q[0] - bas[1] * 0.24, q[1] + bas[0] * 0.24], z), c = kar(B, 0.96 + r() * 0.1), L = [[-0.24, 0], [0.24, 0], [0.27, H * 0.86], [0.2, H * 0.92], [0.12, H * 0.94], [0, H], [-0.12, H * 0.94], [-0.2, H * 0.92], [-0.27, H * 0.86]]; F.sek(M, sekilN(L), -0.09, 0.18, c); for (const s of [1, -1]) { const E = s > 0 ? F : yuz(S, F.at(0.24), F.at(-0.24), z); if (yes) E.dik("rsYazi", -0.19, 0.19, H * 0.24, H * 0.82, 0.095, [1704 / 2048, 0.004, 2044 / 2048, 1 - 452 / 1024]); else { E.serit(M, dortN(-0.19, 0.19, H * 0.2, H * 0.82), 0.025, 0.1, { r: kar(B, 1.1) }); for (let j = 0; j < 6; j++) E.kutu(M, 0, H * (0.25 + j * 0.092), 0.095, 0.32, 0.012, 0.015, kar(B, 0.7)); } } S.torna(M, q, [[0.09, z + H - 0.08], [0.17, z + H + 0.0], [0.13, z + H + 0.06], [0.18, z + H + 0.14], [0.15, z + H + 0.24], [0.08, z + H + 0.3], [0.09, z + H + 0.35], [0.01, z + H + 0.44]], 14, c); };
    const mez = (a, b, H, yes, taban = 1) => { const q = P(a, b), z = yh(a, b); if (taban) { S.kutu("rsTas", q, bas, z - 0.5, 3.1, 1.75, 0.92, kar(B, 0.9)); S.kutu(M, q, bas, z + 0.42, 2.7, 1.3, 0.16, kar(B, 0.98)); S.kutu(M, q, bas, z + 0.58, 2.35, 0.95, 0.22, kar(B, 1.03)); } const y = z + (taban ? 0.78 : 0); for (const [e, k] of [[1, 1], [-1, 0.82]]) sahide([q[0] + bas[0] * e * 1.0, q[1] + bas[1] * e * 1.0], H * k, yes, y); };
    [[-13.6, -5.4, 1.9, 0], [-13.8, -1.6, 2.1, 0], [-13.6, 2.2, 1.75, 1], [-14.0, 5.6, 1.8, 1], [-17.8, -3.4, 1.9, 0], [-17.8, 0.4, 2.0, 1], [-17.9, 4.4, 2.15, 0], [-14.4, -9.2, 2.2, 0], [-18.2, 8.0, 2.1, 0]].forEach(([a, b, ...q]) => mez(a, b + 5, ...q)); const n = cep ? 40 : 90; for (let i = 0; i < n; i++) { const a = -11.4 - r() * 8.4, b = -6 + r() * 23; ot(S.b("rsOt"), [...P(a, b), yh(a, b)], 0.2 + r() * 0.5, r, [renk("#4c6a34"), renk("#7d8a48"), renk("#35502a")], 6); }
    // Taş plaklı patika
    for (let i = 0; i < 22; i++) { const t = i / 21, a = 10 - t * 31, b = 13.6 + 6.2 * Math.sin(Math.min(1, t * 1.15) * 1.57), z = yh(a, b); S.kutu("rsTas", P(a, b), [Math.cos(0.52 + (r() - 0.5) * 0.3), Math.sin(0.52 + (r() - 0.5) * 0.3)], z - 0.12, 0.74, 0.95 + r() * 0.35, 0.16, kar(B, 0.95 + r() * 0.15)); }
  }
  function duvarlar() {
    bahce(S, "rsTas", cok([[44, 21.6], [30, 21.6], [14, 21.6], [-2, 21.6], [-19.5, 21.6]]), 1.35, { r: kar(B, 0.95), kalin: 0.5, harpusta: "rsTas" });
    // Terasın dibinde taş kaldırım
    const T2 = cok([[11.2, -8.4], [11.2, -3.4], [5.7, -8.4]]); void T2; void dort; void Fs; void W; void sekilN;
  }
}
