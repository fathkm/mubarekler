// Usta-Şâgird Kümbeti'nin içi: üstte yuvarlak ziyaret katı ve taş kubbe, altta manastır tonozlu mezar odası. Dayanak: Dosseman'ın 2006 ve 2010 iç fotoğrafları (Commons, CC BY-SA 4.0).
import { rasgele } from "./dokular.js";
import { yum, kemerN } from "./bursa-ortak.js";
import { tasDuvar, profil, duzM, ag, yon } from "./uc-kumbetler-orgu.js";
import { goz, kusakYol } from "./hudavend-hatun-oyma.js";
import { takim, kf, sirala } from "./tahir-zuhre-orgu.js";
import { canliYap } from "./barok-ortak.js";
import { usMalzeme, A, R, SR, KS } from "./usta-sagird-doku.js";
import { renk } from "./yapi.js";

const PI = Math.PI, kar = (c, k) => c.map((v) => v * k), KH = 7.5, DH = 2.7; // kubbenin başladığı kot ve yüksekliği
export function usIc(S, o) {
  const { C, g, yk } = o, r = rasgele(1273), cep = !!S.cep, T = takim(S, "icUs", { r, L: R.ic, dz: R.derzIc }), { Y, sec, pano, yanlar, kutu } = T, RI = A.RI, f0 = A.FI;
  // İçeriden bakana göre: u sağa, d odaya doğru
  const IM = (az) => (u, h, d = 0) => { const n = yon(az + u / RI); return [C[0] + n[0] * (RI - d), C[1] + n[1] * (RI - d), g + h]; }, L4 = (PI * RI) / 4;
  ust(); alt();
  function ust() {
    const H = sirala(f0, KH, 0.42);
    for (let k = 0; k < 4; k++) { // dört yön: kapı kuzey, pencereler doğu, güney, batı
      const M = IM((k * PI) / 2), kp = k === 0, gn = k === 2, w = kp ? 0.333 : 0.36, y0 = kp ? f0 - 0.2 : 0, y1 = kp ? 1.5 : 1.34, dl = [{ u0: -w, u1: w, alt: y0, ust: gn || kp ? () => y1 : kf(w, 0.22, y1) }]; if (gn) dl[0].ust = () => 1.72; if (k === 3) dl.push({ u0: 1.25, u1: 1.62, alt: 1.0, ust: () => 1.52 });
      tasDuvar(Y("Tas"), M, H, () => [-L4, L4], { r, en: [0.4, 0.85], g: 0.006, dd: 0.01, delik: dl, derz: R.derzIc, renk: (j, z, u, h) => kar(sec(R.ic, z), (0.84 + z() * 0.28) * (1 - 0.12 * Math.exp((f0 - h) / 0.4))) });
      const YN = [[-w, y0], ...(gn || kp ? [[-w, gn ? 1.72 : y1], [w, gn ? 1.72 : y1]] : [[-w, y1], ...kemerN(w, 0.22, y1, 12).slice(1, -1), [w, y1]]), [w, y0]]; yanlar("icUsTas", M, kp ? YN.slice().reverse() : YN, 0, -0.42, kar(R.ic[2], 0.95)); Y("Tas").dort(M(-w, y0, 0), M(w, y0, 0), M(w, y0, -0.45), M(-w, y0, -0.45), [0, 0, 0.2, 0, 0.2, 0.1, 0, 0.1], R.ic[4]);
      if (!kp) { const F = (u, h, d = 0) => M(u, h, d - 0.13), yu = gn ? 1.34 : y1 + 0.2; pano("icUsGun", F, [[-w, 0], [w, 0], [w, yu], [-w, yu]], -0.05); const a = [0.21, 0.13, 0.085]; for (const u of [-w + 0.04, w - 0.04]) kutu("icUsAhsap", F, u, 0, 0.08, yu, -0.04, 0.02, a); kutu("icUsAhsap", F, 0, 0.46, 0.055, yu - 0.46, -0.04, 0.02, a); for (const h of [0, 0.44, yu - 0.07]) kutu("icUsAhsap", F, 0, h, 2 * w, 0.07, -0.04, 0.02, a); for (let i = 1; i < 6; i++) { const u = -w + (2 * w * i) / 6; kutu("icUsKara", F, u, 0, 0.012, yu, -0.03, -0.022); } for (let j = 1; j < 9; j++) kutu("icUsKara", F, 0, (yu * j) / 9, 2 * w, 0.012, -0.03, -0.022); if (gn) kutu("icUsTas", M, 0, 1.34, 2 * w, 0.4, -0.45, -0.12, R.ic[5]); }
      if (k === 3) { const q = [[1.25, 1.0], [1.25, 1.52], [1.62, 1.52], [1.62, 1.0], [1.25, 1.0]]; yanlar("icUsTas", M, q, 0, -0.35, kar(R.ic[3], 0.8)); kutu("icUsKara", M, 1.435, 0.95, 0.45, 0.62, -0.37, -0.34); }
      if (gn) guney(M);
    }
    // döşeme, silme, kubbe
    { const N = 48; Y("Dos").duz(Array.from({ length: N }, (_, i) => [C[0] + (RI + 0.02) * Math.cos((i / N) * 2 * PI), C[1] + (RI + 0.02) * Math.sin((i / N) * 2 * PI)]), null, g + f0, [1, 1, 1]); const p = o.P(-0.41, RI - 0.05), q = o.P(0.41, RI + 0.52); Y("Dos").duz([p, [q[0], p[1]], q, [p[0], q[1]]], null, g + f0 - 0.004, [0.9, 0.9, 0.9]); }
    const hal = (q0, h0, q1, h1, c, n = 64) => { for (let i = 0; i < n; i++) { const e = (t, q, h) => [C[0] + q * Math.cos((t / n) * 2 * PI), C[1] + q * Math.sin((t / n) * 2 * PI), g + h], a = (i * 0.35) % 1; Y("Tas").dort(e(i + 1, q0, h0), e(i, q0, h0), e(i, q1, h1), e(i + 1, q1, h1), [a, 0, a + 0.09, 0, a + 0.09, 0.05, a, 0.05], c); } }; hal(RI, KH - 0.16, RI - 0.09, KH - 0.1, R.ic[2]); hal(RI - 0.09, KH - 0.1, RI - 0.1, KH, kar(R.ic[2], 1.1)); hal(RI - 0.1, KH, RI, KH + 0.01, kar(R.ic[2], 0.6));
    const KB = 11, on = (t) => [RI * Math.cos((t * PI) / 2), KH + DH * Math.sin((t * PI) / 2)]; for (let j = 0; j < KB; j++) { const [q0, h0] = on(j / KB), [q1, h1] = on((j + 1) / KB), hl = j === 6, n = hl ? 26 : Math.max(8, Math.round((2 * PI * q0) / (hl ? 0.6 : 0.42))), kd = r(); for (let i = 0; i < n; i++) { const a = ((i + kd + 0.012 * (4 / q0)) / n) * 2 * PI, b = ((i + 1 + kd - 0.012 * (4 / q0)) / n) * 2 * PI, e = (t, q, h) => [C[0] + q * Math.cos(t), C[1] + q * Math.sin(t), g + h], c = hl ? renk("#b9b2a8") : kar(j < 5 ? sec([renk("#8c5a3c"), renk("#95623f"), renk("#80543a"), R.ic[0]]) : sec(R.ic), 0.86 + r() * 0.26), u = r(), v = r(); Y("Tas").dort(e(b, q0, h0 + 0.006), e(a, q0, h0 + 0.006), e(a, Math.max(0.01, q1), h1 - 0.006), e(b, Math.max(0.01, q1), h1 - 0.006), [u, v, u + 0.1, v, u + 0.1, v + 0.1, u, v + 0.1], c); } }
    { const N = 40; ag(Y("Duz"), (i, j) => { const [q, h] = on(j / 12); return [C[0] + (q + 0.03) * Math.cos((-i / N) * 2 * PI), C[1] + (q + 0.03) * Math.sin((-i / N) * 2 * PI), g + h + 0.03]; }, N, 12, R.derzIc); }
    // güneybatıdaki saçak açıklığından gelen ışık
    { const M = IM((228 * PI) / 180); kutu("icUsKara", M, 0, 6.68, 0.66, 0.68, -0.02, 0.012); pano("icUsGun", M, [[-0.29, 6.72], [0.29, 6.72], [0.29, 7.32], [-0.29, 7.32]], 0.016); }
  }
  // Güney penceresi: iki sıra zencirek çerçeve, dört gözlü küçük mukarnas
  function guney(M0) {
    const M = (u, h, d = 0) => M0(u, h, d + 0.04);
    const c = kar(R.ic[4], 1.05), yol = (x, y) => [[x, 0.02], [x, y], [-x, y], [-x, 0.02]], RL = [[0, 0.002, 0.5], [0.004, 0.03, 0.9], [0.02, 0.04, 1.05], [0.036, 0.03, 0.9], [0.04, 0.002, 0.5]]; kusakYol(Y("Serit"), M, yol(0.9, 3.42), 0.17, 0.022, SR.zincir, KS, c); kusakYol(Y("Serit"), M, yol(0.68, 3.2), 0.17, 0.014, SR.zincir, KS, kar(c, 0.94)); for (const [x, y] of [[0.94, 3.46], [0.72, 3.24], [0.5, 3.02]]) profil(Y("Duz"), M, yol(x, y), RL, c);
    const tc = renk("#8f6b52"), pl = (d, w) => (u) => d * Math.sqrt(Math.max(0.05, 1 - 0.9 * Math.min(1, (u / w) ** 2))); pano("icUsDuz", M, [[-0.36, 1.7], [0.36, 1.7], [0.36, 2.02], [0.24, 2.12], [0.24, 2.36], [0.06, 2.44], [0.06, 2.6], [0, 2.68], [-0.06, 2.6], [-0.06, 2.44], [-0.24, 2.36], [-0.24, 2.12], [-0.36, 2.02]], 0.004, kar(tc, 0.5));
    for (let i = 0; i < 3; i++) goz(ag, Y("Duz"), M, -0.36 + 0.24 * i, -0.12 + 0.24 * i, 1.72, 2.06, pl(-0.02, 0.4), () => 0.03, tc, { n: 10, m: 8, ek: 0.1, w: 0.94 }); for (let i = 0; i < 2; i++) goz(ag, Y("Duz"), M, -0.25 + 0.25 * i, 0.25 * i, 2.08, 2.42, 0.01, 0.035, tc, { n: 10, m: 8, ek: 0.09, w: 0.94, dilim: 3 }); goz(ag, Y("Duz"), M, -0.07, 0.07, 2.46, 2.7, 0.01, 0.02, tc, { n: 8, m: 7, ek: 0.05, w: 0.9 });
  }
  /* ---------- Mezar odası ---------- */
  function alt() {
    const K = A.KI, y = yk, h1 = 1.4, H = 2.72, ton = (u, h, k) => 0.86 + 0.16 * Math.sin(u * 1.6 + k * 2) * Math.sin(h * 3 + k), is = (h) => 1 - 0.35 * yum(0.85, 1.0, h) * (1 - yum(1.3, 1.5, h));
    for (let k = 0; k < 4; k++) { const f = (k * PI) / 2, n = yon(f), t = [n[1], -n[0]], M = (u, h, d = 0) => [C[0] + n[0] * (K - d) + t[0] * u, C[1] + n[1] * (K - d) + t[1] * u, y + h], dl = k === 1 ? [{ u0: -0.42, u1: 0.42, alt: -1, ust: (u) => 1.74 + 0.0 * u }] : k === 2 || k === 3 ? [{ u0: -0.17, u1: 0.17, alt: 0.86, ust: () => 1.39 }] : [];
      tasDuvar(Y("Tas"), M, sirala(0, h1, 0.235), () => [-K, K], { r, en: [0.24, 0.52], g: 0.008, dd: 0.01, delik: dl, derz: kar(R.derzIc, 0.8), renk: (j, z, u, h) => { const c = h < 0.75 ? sec([R.alt[5], R.alt[0], R.alt[3], R.alt[2], R.alt[6]], z) : z() < 0.5 ? renk("#5a5049") : renk("#857a70"); return kar(c, (0.82 + z() * 0.3) * ton(u, h, k) * is(h)); } });
      // manastır tonozu: dört eğri yüz, köşegenlerde buluşur
      const N = 9, q = (i) => { const a = (i / N) * (PI / 2) * 0.86; return [K * (1 - Math.sin(0) - (1 - Math.cos(a)) * 1.0), h1 + (H - h1) * (Math.sin(a) / Math.sin((PI / 2) * 0.86))]; }; for (let i = 0; i < N; i++) { const [a, z0] = q(i), [b, z1] = q(i + 1), X = (u, h, d = 0) => { const s = (h - z0) / (z1 - z0), e = a + (b - a) * s; return [C[0] + n[0] * (e - d) + t[0] * u, C[1] + n[1] * (e - d) + t[1] * u, y + h - d * 0.6]; }; tasDuvar(Y("Tas"), X, [z0, z1], (h) => { const e = a + (b - a) * ((h - z0) / (z1 - z0)); return [-e, e]; }, { r, en: [0.24, 0.46], g: Math.min(0.007, (z1 - z0) * 0.12), gu: 0.008, dd: 0.006, derz: R.derzIc, delik: k === 1 && z0 < 1.74 ? [{ u0: -0.42, u1: 0.42, alt: -1, ust: () => 1.74 }] : [], renk: (j, z) => kar(sec(R.alt, z), 0.86 + z() * 0.28) }); if (i === N - 1 && k === 0) Y("Tas").dort(o.W(-b, -b, z1), o.W(-b, b, z1), o.W(b, b, z1), o.W(b, -b, z1), [0, 0, 0.4, 0, 0.4, 0.4, 0, 0.4], R.alt[3]); }
      if (k > 1) { const L = [[-0.17, 0.86], [-0.17, 1.39], [0.17, 1.39], [0.17, 0.86], [-0.17, 0.86]]; yanlar("icUsTas", M, L, 0, -0.6, kar(R.alt[2], 1.1)); pano("icUsGun", M, L.slice(0, 4), -0.5); }
    }
    Y("Dos").duz([o.P(-K, -K), o.P(K, -K), o.P(K, K), o.P(-K, K)], null, y + 0.03, [1, 1, 1]); Y("Dos").duz([o.P(K - 0.02, -0.42), o.P(A.AB, -0.42), o.P(A.AB, 0.42), o.P(K - 0.02, 0.42)], null, y + 0.028, [0.95, 0.95, 0.95]);
    // Üç kabir: taş sandık, ikisinin üstünde yeşil örtü
    for (const [a, b, L, w, ort] of [[-1.7, -2.45, 2.1, 0.95, 1], [1.05, -2.45, 2.0, 0.9, 0], [-1.35, 1.75, 2.15, 1.0, 1]]) { const c = o.P(a, b), kt = (X, Z, h, l, e, q, k, ad = "icUsDuz", ck = renk("#a5978a")) => S.kutu(ad, [c[0] + X, c[1] + Z], [1, 0], y + h, l, e, q, kar(ck, k), 0.8); for (const s of [-1, 1]) { kt(0, (s * (w - 0.14)) / 2, 0.03, L, 0.14, 0.42, 1 + s * 0.03); kt((s * (L - 0.14)) / 2, 0, 0.03, 0.14, w - 0.28, 0.42, s > 0 ? 0.92 : 1.04); } kt(0, 0, 0.03, L - 0.28, w - 0.28, 0.34, 0.8, "icUsDuz", renk("#8b7a66"));
      if (ort) { const n = 26, m = 14, X0 = L * 0.36, Z0 = w * 0.42; ag(S.b("icUsOrtu"), (i, j) => { const u = (i / n) * 2 - 1, v = (j / m) * 2 - 1, k = 1 + 0.05 * Math.sin(i * 1.7 + j) + 0.04 * Math.sin(j * 2.9); return [c[0] + u * X0 * k + 0.15 * a, c[1] + v * Z0 * k, y + 0.45 + 0.05 * (1 - Math.max(Math.abs(u), Math.abs(v)) ** 6) - 0.03 + 0.01 * Math.sin(i * 0.7 + j * 0.5) + 0.008 * Math.sin(j * 1.1 - i * 0.4)]; }, n, m, (i, j) => kar(renk("#4f8a62"), 0.85 + 0.2 * Math.sin(i * 1.1 + j * 0.8))); } }
  }
}
export function usCanli(o, S, K, sahne) {
  const M = usMalzeme(S.cep), at = (a, b, h) => { const q = o.G(a, b, h); return [q[0], q[2], -q[1]]; };
  return canliYap(S, K, sahne, M, { at, spot: [-1.6, -1.6, 7.2], hedef: [0.7, 0.5, A.FI], guc: 30, isik: [["#fff1df", [0, 0.3, 4.4], 9, 14], ["#eef2ff", [0, -2.3, 1.7], 2.2, 7], ["#ffeedd", [0.4, 0, A.YER + 2.0], 5, 8]], bas: [["icUsGun", 1.05]], kam: [0, 0, 2], icerde(x, y, h) { const [a, b] = o.ab(x, y); if (h > o.g + A.FI - 0.2 && h < o.g + 10) return Math.hypot(a, b) < A.RI + 0.2 || (Math.abs(a) < 0.5 && b > 0 && b < A.RI + 0.45); return h < o.g + A.FI - 0.3 && ((Math.abs(a) < A.KI + 0.1 && Math.abs(b) < A.KI + 0.1) || (Math.abs(b) < 0.5 && a > 0 && a < 4.3)); } });
}
