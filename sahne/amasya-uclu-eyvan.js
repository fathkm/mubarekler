// Kadılar ve Şâdgeldi Paşa türbeleri: önü geniş kemerle açık, moloz tonozlu iki eyvan; Kadılar'ın doğusundaki çeşme.
// Ayak izi OpenStreetMap'ten, yükseklik ve ayrıntı Commons fotoğraflarından (Dosseman). Sandukalardaki okunmayan yazıların yerinde bezeme var.
import * as THREE from "three";
import { renk } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { profil, ag } from "./uc-kumbetler-orgu.js";
import { cokGur } from "./halime-hatun-doga.js";
import { PK } from "./amasya-uclu-doku.js";
import { tasDuvar, yuzey, kemer, kemerYol, cerceveM, KAD, SAD, SANDUKA, EYT, KOYU, YENI, kar, GL } from "./amasya-uclu.js";

const B = [1, 1, 1], PI = Math.PI;
export function auEyvan(S, o) {
  const { P, w, r, MK, MS, Z, yanYuz, levha, kutuM, kara, Yb, sirala } = o, S1 = Yb("auSilme");
  const tas = (k = 1, eski = 0.035) => (j, z, u, h) => kar(z() < eski ? KOYU[(z() * 3) | 0] : EYT[(z() * 7) | 0], (0.86 + z() * 0.18) * k * (h < 1.4 ? 0.9 : 1));
  const duvar = (M, H, U, delik = [], ek = {}) => tasDuvar(Yb("auTas"), M, H, U, { r, en: [0.45, 0.95], g: 0.003, gu: 0.003, dd: 0.014, delik, renk: tas(), kal: () => (r() - 0.5) * 0.012, ...ek });

  // Ortak kabuk. yan: { e: ±1, d0, d1, h0, h1, kemer } yan duvar açıklıkları
  function kabuk(F, M, { dip, yanUst, acik = [], halka = 0.38, koseEn = 1.3 }) {
    const W2 = F.W / 2, f = kemer(F.a, F.hi, F.rise), kal = 0.92, b = F.a + 0.16, fi = kemer(b, F.hi, F.rise + 0.14), DB = -F.D + 0.85;
    duvar(M, sirala([dip, F.sill, F.hi, F.hi + F.rise, F.H], 0.42), () => [-W2, W2], [{ u0: -F.a, u1: F.a, alt: F.sill, ust: f }]);
    // Kemer taşları: ışınsal örgü; derzlerin arkasında koyu harç
    yanYuz("auTas", M, kemerYol(F.a + 0.012, F.hi, F.rise + 0.012, 40), 0.02, -kal, kar(KOYU[1], 0.6));
    { const n = 23, Y = Yb("auTas"), nk = (t, q) => { const y = kemerYol(F.a + q, F.hi, F.rise + q * 1.03, 92), i = t * 92, k = Math.min(91, Math.floor(i)), g = i - k; return [y[k][0] + (y[k + 1][0] - y[k][0]) * g, y[k][1] + (y[k + 1][1] - y[k][1]) * g]; }; for (let k = 0; k < n; k++) { const e = 0.0014, a = k / n + e, c = (k + 1) / n - e, h = halka * (0.94 + r() * 0.14), t = kar(r() < 0.05 ? KOYU[(r() * 3) | 0] : EYT[(r() * 7) | 0], 0.84 + r() * 0.16), D = 0.035, u0 = r(); const q = (i, j) => { const p = nk(a + ((c - a) * i) / 4, j ? h : -0.004); return M(p[0], p[1], D); }; ag(Y, q, 4, 1, t, (i, j) => [u0 + i * 0.025, u0 + j * 0.09]); const y0 = [], y1 = []; for (let i = 0; i <= 4; i++) { y0.push(nk(a + ((c - a) * i) / 4, -0.004)); y1.push(nk(a + ((c - a) * i) / 4, h)); } yanYuz("auTas", M, y0, D, -kal, kar(t, 0.82), 1); yanYuz("auTas", M, y1, D, 0, kar(t, 0.6)); } }
    for (const e of [-1, 1]) { const L = [[e * F.a, F.sill], [e * F.a, (F.sill + F.hi) / 2 - 0.01], [e * F.a, (F.sill + F.hi) / 2 + 0.01], [e * F.a, F.hi]]; yanYuz("auTas", M, L, 0, -kal, (i) => kar(EYT[i % 7], 0.8)); }
    kutuM("auTas", M, 0, F.sill - 0.22, -kal / 2 + 0.03, F.a * 2, kal + 0.08, 0.22, EYT[2]);
    // Ön duvarın üst silmesi ve arkaya dönen yüzü
    kutuM("auSilme", M, 0, F.H, -0.45, F.W + 0.24, 1.14, 0.13, kar(EYT[2], 0.93)); kutuM("auSilme", M, 0, F.H + 0.13, -0.45, F.W + 0.1, 1.0, 0.1, kar(EYT[5], 0.95)); duvar(cerceveM(M.at(0, -kal), [-M.U[0], -M.U[1]], w), sirala([yanUst - 0.5, F.H], 0.42), () => [-W2, W2]);
    // Yan duvarlar: köşede kesme taş, arkada moloz
    for (const e of [-1, 1]) {
      const Md = cerceveM(M.at(e * W2, 0), e > 0 ? M.n.map((v) => -v) : M.n, w), ds = e > 0 ? 1 : -1; // u ekseni: derinlik (e>0 → +, e<0 → -)
      const hs = sirala([dip, F.sill, F.hi, F.H], 0.42), dis = (h) => { const k = Math.round((h - dip) / 0.42), t = h > yanUst ? kal : koseEn + 0.36 * (k % 2) + 0.15 * ((k * 7) % 3); return ds > 0 ? [0, t] : [-t, 0]; }; duvar(Md, hs, dis);
      const del = acik.filter((q) => q.e === e).map((q) => { const m = (q.d0 + q.d1) / 2, g = (q.d1 - q.d0) / 2, ust = q.kemer ? kemerYol(g, q.h1 - q.kemer, q.kemer, 12).map(([u, h]) => [ds * m + u, h]) : [[ds * m - g, q.h1], [ds * m + g, q.h1]]; return { q, m: ds * m, g, L: [[ds * m - g, q.h0], ...ust, [ds * m + g, q.h0]] }; });
      const c = (u, h) => kar(renk("#efe8dc"), h < GL + 0.7 ? 0.82 : 1); yuzey(Yb("auMoloz"), Md, [[ds * 0.9, dip], [ds * F.D, dip], [ds * F.D, yanUst], [ds * 0.9, yanUst]], del.map((d) => d.L), -0.03, c);
      // Yüzden taşan iri taşlar
      for (let k = 0; k < (S.cep ? 90 : 170); k++) { const d = koseEn + 0.5 + r() * (F.D - koseEn - 0.8), h = GL + 0.1 + r() * (yanUst - GL - 0.3), g = 0.1 + r() * 0.13, y = 0.07 + r() * 0.07; if (del.some((x) => Math.abs(ds * d - x.m) < x.g + 0.5 && h > x.q.h0 - 0.3 && h < x.q.h1 + 0.35)) continue; const Q = [[-g, -y * 0.6], [-g * 0.5, -y], [g * 0.6, -y * 0.95], [g, -y * 0.3], [g * 0.9, y * 0.7], [g * 0.2, y], [-g * 0.8, y * 0.8]].map(([a, z]) => [ds * d + a * (0.85 + r() * 0.3), h + z * (0.85 + r() * 0.3)]), t = kar(EYT[(r() * 7) | 0], 0.88 + r() * 0.22), D = 0.02 + r() * 0.045; for (let i = 0; i < Q.length; i++) { const p = Q[i], s = Q[(i + 1) % Q.length], z = ([u, v], k2) => [ds * d + (u - ds * d) * k2, h + (v - h) * k2]; Yb("auTas").dort(Md(p[0], p[1], -0.04), Md(s[0], s[1], -0.04), Md(...z(s, 0.8), D), Md(...z(p, 0.8), D), [0, 0, 0.05, 0, 0.05, 0.02, 0, 0.02], kar(t, 0.8)); const a = z(p, 0.8), b2 = z(s, 0.8); Yb("auTas").dort(Md(ds * d, h, D), Md(...a, D), Md(...b2, D), Md(...b2, D), [d / 4, h / 4, a[0] / 4, a[1] / 4, b2[0] / 4, b2[1] / 4, b2[0] / 4, b2[1] / 4], t); } }
      for (const d of del) { const K = [...d.L, d.L[0]], kl = W2 - b; yanYuz("auIcMoloz", Md, K, -0.03, -kl, kar(EYT[2], 0.75)); d.Md = Md; d.q.ciz?.(Md, d, kl); }
      // İç yan duvar, üzengiye kadar
      const Mi = cerceveM(M.at(e * b, 0), M.n.map((v) => (e > 0 ? v : -v)), w), si = e > 0 ? -1 : 1; yuzey(Yb("auIcMoloz"), Mi, [[si * kal, F.zem - 0.1], [si * -DB, F.zem - 0.1], [si * -DB, F.hi], [si * kal, F.hi]], del.map((d) => d.L.map(([u, h]) => [si * Math.abs(u), h])), 0, (u, h) => kar(renk("#e9e4da"), h < F.zem + 0.4 ? 0.75 : 0.95));
    }
    // Moloz tonoz
    { const y = kemerYol(b, F.hi, F.rise + 0.14, 28), t = [0]; for (let i = 1; i < y.length; i++) t.push(t[i - 1] + Math.hypot(y[i][0] - y[i - 1][0], y[i][1] - y[i - 1][1])); const n = 22, L = -DB - kal; ag(Yb("auIcMoloz"), (i, j) => { const g = i && i < 28 ? (cokGur(i * 0.7, j * 0.8, 3) - 0.5) * 0.07 : 0, d = -kal - (L * j) / n; return M(y[i][0] * (1 - g / b), y[i][1] + g, d); }, 28, n, (i, j) => kar(renk("#e4dccd"), (0.72 + 0.16 * cokGur(i * 0.5, j * 0.4, 3)) * (1 - 0.12 * (j / n))), (i, j) => [((L * j) / n) / 4, t[i] / 4]); }
    // Arka duvar; örtü
    yuzey(Yb("auIcMoloz"), M, [[-b, F.zem - 0.1], [b, F.zem - 0.1], ...kemerYol(b, F.hi, F.rise + 0.14, 24).reverse()], [], DB, (u, h) => kar(renk("#e2d3b8"), h < F.zem + 0.5 ? 0.7 : 0.9)); yuzey(Yb("auMoloz"), M, [[-W2, dip], [W2, dip], [W2, yanUst], [-W2, yanUst]], [], -F.D, B);
    Yb("auSilme").dort(M(-b - 0.1, F.zem, -0.2), M(b + 0.1, F.zem, -0.2), M(b + 0.1, F.zem, DB), M(-b - 0.1, F.zem, DB), [0, 0, 1.4, 0, 1.4, 2, 0, 2], renk("#9b958c"));
    for (const e of [-1, 1]) Yb("auDoseme").dort(M(0, yanUst + 0.38, -kal), M(e * (W2 + 0.12), yanUst + 0.04, -kal), M(e * (W2 + 0.12), yanUst + 0.04, -F.D - 0.1), M(0, yanUst + 0.38, -F.D - 0.1), [0, 0, 1, 0, 1, 2, 0, 2], EYT[2]); for (const e of [-1, 1]) kutuM("auSilme", M, e * (W2 - 0.05), yanUst - 0.06, -(kal + F.D) / 2, 0.42, F.D - kal + 0.1, 0.11, kar(EYT[4], 0.9));
    return { b, DB, f, kal };
  }
  // Demir parmaklık: dikmeler, mızrak uçları, iki sıra küçük halka
  const parmaklik = (M, a, h0, boy, d, bos) => { const n = Math.round((2 * a) / bos); for (const h of [0.1, 0.56, boy - 0.18]) cubuk(S, "auDemir", M(-a, h0 + h * 1, d), M(a, h0 + h * 1, d), 0.016, B, 4); for (let i = 0; i <= n; i++) { const u = -a + (2 * a * i) / n, k = i % 9 === 0 ? 0.03 : 0.009; cubuk(S, "auDemir", M(u, h0, d), M(u, h0 + boy, d), k, B, 4); if (k < 0.02) { S.torna("auDemir", P(...M.at(u, d)), [[0.004, Z + h0 + boy - 0.02], [0.022, Z + h0 + boy + 0.02], [0.002, Z + h0 + boy + 0.1]], 4, B); if (i % 2) for (const e of [-1, 1]) { const H = h0 + 0.33 + (e > 0 ? 0.0 : 0), c = Array.from({ length: 7 }, (_, z) => { const t = -PI / 2 + (z / 6) * PI * 1.5; return [u + e * (0.035 + 0.03 * Math.cos(t)), H + e * 0.05 + 0.045 * Math.sin(t)]; }); for (let z = 1; z < c.length; z++) cubuk(S, "auDemir", M(...c[z - 1], d), M(...c[z], d), 0.006, B, 3); } } } };

  function kadilar() {
    const M = MK, F = KAD, pen = { e: 1, d0: 4.35, d1: 5.0, h0: 1.75, h1: 2.6, ciz(Md, d) { kara(Md, d.m - d.g, d.m + d.g, 1.75, 2.6, -0.75); for (let k = 0; k <= 5; k++) cubuk(S, "auPas", Md(d.m - d.g + (k * d.g) / 2.5, 1.75, -0.08), Md(d.m - d.g + (k * d.g) / 2.5, 2.6, -0.08), 0.01, B, 4); for (let k = 0; k < 6; k++) cubuk(S, "auPas", Md(d.m - d.g, 1.82 + k * 0.14, -0.07), Md(d.m + d.g, 1.82 + k * 0.14, -0.07), 0.008, B, 4); for (const [u, h, L, H] of [[d.m, 2.6, 1.0, 0.16], [d.m, 1.6, 0.95, 0.14]]) Yb("auSilme").dort(Md(u - L / 2, h, 0.03), Md(u + L / 2, h, 0.03), Md(u + L / 2, h + H, 0.03), Md(u - L / 2, h + H, 0.03), [0, 0, 0.2, 0, 0.2, 0.04, 0, 0.04], EYT[2]); } };
    const { b, DB } = kabuk(F, M, { dip: -0.9, yanUst: 6.2, acik: [pen] });
    // Alt sıradaki iri taşlar, köşe ayakları
    for (const e of [-1, 1]) { kutuM("auTas", M, e * (F.W / 2 - 0.42), -0.9, 0.08, 1.0, 0.3, 1.35, kar(KOYU[1], 1.05)); kutuM("auTas", M, e * (F.W / 2 - 0.5), 0.46, 0.05, 0.92, 0.2, 0.72, EYT[1]); } for (let u = -2.7; u < 2.7; ) { const l = 0.5 + r() * 0.5; kutuM("auTas", M, u + l / 2, -0.9, 0.0 + r() * 0.04, l - 0.02, 0.2, 1.0 + r() * 0.25, kar(EYT[(r() * 7) | 0], 0.85)); u += l; }
    parmaklik(M, F.a, F.sill, 1.65, -0.22, 0.13); cubuk(S, "auPas", M(-F.a, F.hi + 0.25, -0.5), M(F.a, F.hi + 0.25, -0.5), 0.07, [0.75, 0.7, 0.7], 4); cubuk(S, "auPas", M(-b, F.hi + 0.55, DB + 0.4), M(b, F.hi + 0.55, DB + 0.4), 0.07, [0.6, 0.55, 0.55], 4);
    for (const e of [-1, 1]) kutuM("auSilme", M, e * (b - 0.04), F.hi - 0.09, (DB - 0.92) / 2, 0.14, -DB - 0.92, 0.09, kar(EYT[1], 0.7)); // üzengi silmesi
    for (let k = 0; k < 5; k++) kutuM("auTugla", M, 0, F.hi + 0.45 + k * 0.11, DB + 0.02, b * 1.9, 0.05, 0.05, [0.8, 0.72, 0.66]); // arka duvardaki tuğla hatıllar
    kutuM("auSilme", M, 0.1, F.zem, -5.2, 3.6, 2.0, 0.42, renk("#e4e0d8")); kutuM("auSilme", M, 0.1, F.zem + 0.4, -5.2, 3.2, 1.6, 0.05, renk("#8f887e")); kutuM("auTas", M, 0.1, F.zem, -4.18, 3.64, 0.06, 0.2, KOYU[1]); // kireçli alçak seki
    for (const [u, d] of [[-0.9, -4.75], [0.9, -5.4]]) kutuM("auTas", M, u, F.zem + 0.42, d, 1.3, 0.42, 0.18, renk("#a9a196"));
    { const Mi = (a, h, d = 0) => M(-b + d, h, a); kara(Mi, -3.6, -2.95, F.zem, 2.95, 0.012); for (let k = 0; k < 6; k++) for (const a of [-3.7, -2.85]) S.kutu("auTas", P(...M.at(-b + 0.03, a)), M.U, Z + F.zem + k * 0.32, 0.1, 0.24, 0.3, EYT[(k * 3 + 1) % 7]); S.kutu("auTas", P(...M.at(-b + 0.05, -3.28)), M.U, Z + 3.0, 0.14, 1.2, 0.16, EYT[4]); }
  }

  function cesme() { // Kadılar'ın doğusuna bitişen, yüzü kuzeye bakan küçük çeşme
    const C = MK.at(-5.2, -0.72), M = cerceveM(C, MK.U, w), f = kemer(0.85, 1.55, 1.05), H = 3.25, zt = Z + 0; duvar(M, sirala([-0.9, 0.3, 1.55, 2.6, H], 0.4), () => [-1.5, 1.5], [{ u0: -0.85, u1: 0.85, alt: -0.3, ust: f }]);
    const y = [[-0.85, -0.3], [-0.85, 1.55], ...kemerYol(0.85, 1.55, 1.05, 18).slice(1, -1), [0.85, 1.55], [0.85, -0.3]]; yanYuz("auTas", M, y, 0, -0.34, kar(EYT[1], 0.75)); duvar(M, sirala([-0.3, 1.5, 1.7, 2.7], 0.55), () => [-0.86, 0.86], [], { d0: -0.34, en: [0.6, 1.0], renk: tas(0.9, 0) }); profil(S1, M, [[-0.86, 1.62], [0.86, 1.62]], [[0, -0.34, 0.6], [0, -0.28, 0.9], [0.08, -0.26, 1.05], [0.1, -0.34, 0.8]], EYT[2]);
    { const n = 13, K = kemerYol(0.86, 1.55, 1.06, n * 3), D = kemerYol(1.1, 1.55, 1.32, n * 3), T = kemerYol(1.16, 1.55, 1.39, n * 3); for (let k = 0; k < n; k++) { const t = kar(EYT[(r() * 7) | 0], 0.9 + r() * 0.12), e = 0.03; for (let i = 0; i < 3; i++) { const a = k * 3 + i; Yb("auTas").dort(M(...K[a], e), M(...K[a + 1], e), M(...D[a + 1], e), M(...D[a], e), [0.1 * k, 0, 0.1 * k + 0.05, 0, 0.1 * k + 0.05, 0.06, 0.1 * k, 0.06], t); } } profil(Yb("auTugla"), M, T, [[-0.045, 0, 0.6], [-0.045, 0.045, 1], [0.03, 0.045, 1], [0.03, 0, 0.6]], renk("#c9a28c")); }
    kutuM("auSilme", M, 0, H, -0.35, 3.1, 0.9, 0.13, EYT[2]); for (const e of [-1, 1]) { const Ms = cerceveM(M.at(e * 1.5, 0), e > 0 ? M.n.map((v) => -v) : M.n, w); yuzey(Yb("auMoloz"), Ms, [[0, -0.9], [-e * -0.9, -0.9], [-e * -0.9, H], [0, H]], [], 0); } yuzey(Yb("auMoloz"), M, [[-1.5, -0.9], [1.5, -0.9], [1.5, H], [-1.5, H]], [], -0.8);
    // Yalak, musluk, önündeki döşeme
    const y0 = -0.45, yh = 0.42; for (const [u, d, a, c] of [[0, 0.62, 2.2, 0.16], [-1.02, 0.25, 0.16, 0.9], [1.02, 0.25, 0.16, 0.9]]) kutuM("auTas", M, u, y0, d, a, c, yh - y0, kar(EYT[1], 0.86)); kutuM("auKara", M, 0, y0, 0.2, 1.9, 0.8, 0.58, renk("#55524a")); kutuM("auPas", M, 0, 0.92, -0.27, 0.05, 0.14, 0.05, [1.6, 1.5, 0.9]); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) kutuM("auSilme", M, -1.35 + i * 0.7, -0.5, 1.05 + j * 0.62, 0.68, 0.6, 0.55 + (S.cep ? 0 : 0), kar(EYT[(i * 3 + j) % 7], 0.92));
  }

  function sadgeldi() {
    const M = MS, F = SAD, kapi = { e: -1, d0: 2.85, d1: 3.75, h0: 1.93, h1: 3.95, kemer: 0.62, ciz(Md, d) {
      const K = kemerYol(d.g, 3.33, 0.62, 14).map(([u, h]) => [d.m + u, h]), ic = [[d.m - d.g, 1.93], ...K, [d.m + d.g, 1.93]]; profil(S1, Md, ic, [[-0.02, -0.12, 0.6], [-0.02, 0.05, 0.95], [0.05, 0.08, 1.05], [0.2, 0.08, 1], [0.24, 0.02, 0.7], [0.26, -0.05, 0.6]], EYT[2]); const dk = [[d.m - 0.95, 1.93], [d.m - 0.95, 4.4], [d.m + 0.95, 4.4], [d.m + 0.95, 1.93]]; profil(S1, Md, dk, [[-0.2, -0.04, 0.6], [-0.2, 0.05, 0.95], [0, 0.06, 1], [0.04, 0.02, 0.8], [0.05, -0.04, 0.6]], EYT[1]); yuzey(Yb("auTas"), Md, dk, [ic], 0.01, kar(EYT[4], 0.95));
      // İçeri açık demir kapı kanadı
      const u1 = d.m - d.g + 0.03, kp = (a, h) => Md(u1, h, -0.15 - a); for (let k = 0; k <= 7; k++) { const a = (k / 7) * 0.84; cubuk(S, "auDemir", kp(a, 1.98), kp(a, 3.3 + 0.55 * Math.sin((k / 7) * PI)), 0.011, B, 4); } for (const h of [2.05, 2.6, 3.25]) cubuk(S, "auDemir", kp(0, h), kp(0.84, h), 0.015, B, 4); } };
    const { b, DB } = kabuk(F, M, { dip: 0.5, yanUst: 6.95, acik: [kapi], koseEn: 1.5 });
    for (const e of [-1, 1]) { kutuM("auTas", M, e * (F.W / 2 - 0.55), 0.6, 0.06, 1.22, 0.34, 1.25, kar(EYT[1], 0.9)); kutuM("auTas", M, e * (F.W / 2 - 0.22), 1.86, 0.05, 0.56, 0.3, 0.5, kar(EYT[4], 0.95)); kutuM("auTas", M, e * (F.W / 2 - 0.86), 1.86, 0.03, 0.68, 0.3, 0.44, kar(EYT[6], 0.92)); } for (let u = -4.4; u < 4.3; ) { const l = 0.7 + r() * 0.7; kutuM("auTas", M, u + l / 2, 0.7, 0.12 + r() * 0.05, l - 0.02, 0.3, GL + 0.1 - 0.7 + r() * 0.12, kar(YENI[(r() * 4) | 0], 1.05)); u += l; }
    parmaklik(M, F.a, F.sill, 1.35, -0.2, 0.13); cubuk(S, "auPas", M(-F.a, F.hi + 0.95, -0.5), M(F.a, F.hi + 0.95, -0.5), 0.065, B, 4); cubuk(S, "auPas", M(-b, F.hi + 0.75, DB + 1.2), M(b, F.hi + 0.75, DB + 1.2), 0.065, [0.6, 0.55, 0.55], 4);
    for (const e of [-1, 1]) for (let k = 0; k < 3; k++) kutuM("auTugla", M, e * (b - 0.02), F.hi - 0.02 + k * 0.12, (DB - 0.92) / 2, 0.06, -DB - 0.92, 0.055, [0.85, 0.75, 0.7]);
    // Sandukalar
    const z0 = F.zem, mr = T(["#cfccc6", "#c2beb7", "#d9d6d0", "#b7b2aa"]); function T(L) { return L.map((c) => renk(c)); }
    const semer = (u, d, L, en, h0, h1, c, taslar) => { const K = [[-en / 2, 0], [-en / 2, h0], [-en / 5, h1], [en / 5, h1], [en / 2, h0], [en / 2, 0]]; ag(Yb("auSilme"), (i, j) => M(u + (j ? 1 : -1) * L / 2, z0 + K[i][1], d + K[i][0]), 5, 1, (i) => kar(c, 0.8 + 0.06 * i), (i, j) => [[0, h0, h0 + en * 0.32, h0 + en * 0.72, h0 + en * 1.04, 2 * h0 + en * 1.04][i] / 4 + u, (j * L) / 4]); for (const e of [-1, 1]) for (const [a, q, s, t] of [[0, 1, 4, 5], [1, 2, 3, 4]]) Yb("auSilme").dort(...[a, q, s, t].map((k) => M(u + (e * L) / 2, z0 + K[k][1], d + K[k][0])), [a, q, s, t].flatMap((k) => [K[k][0] / 4, K[k][1] / 4 + u]), kar(c, 0.88)); if (taslar) for (const e of [-1, 1]) { kutuM("auSilme", M, u + e * (L / 2 - 0.07), z0, d, 0.15, en * 0.92, h1 + 0.1, kar(c, 0.95)); S.b("auSilme").geo(...bas(u + e * (L / 2 - 0.07), h1 + 0.1, d, en * 0.42, 0.15), kar(c, 0.95)); } };
    const bas = (u, h, d, R, k) => { const g = new THREE.CylinderGeometry(R, R, k, 14, 1, false, 0, PI), m = new THREE.Matrix4(), p = M(u, z0 + h, d), X = new THREE.Vector3(M.n[0], 0, -M.n[1]), Y2 = new THREE.Vector3(M.U[0], 0, -M.U[1]); m.makeBasis(new THREE.Vector3().crossVectors(X, Y2), Y2, X.clone().negate()).setPosition(p[0], p[2], -p[1]); return [g, m]; };
    const Q = SANDUKA; semer(...Q[0].slice(0, 2), Q[0][2], 0.62, 0.42, 0.56, mr[0]); { const [u, d, L] = Q[0], Mo = (a, h, z = 0) => M(u + a, z0 + h, d + 0.31 + z); levha(Mo, [[-L / 2 + 0.06, 0.08], [0, 0.08], [0, 0.39], [-L / 2 + 0.06, 0.39]], 0.012, PK.dallar, kar(mr[1], 1.7)); levha(Mo, [[0, 0.08], [L / 2 - 0.06, 0.08], [L / 2 - 0.06, 0.39], [0, 0.39]], 0.012, PK.dallar, kar(mr[1], 1.7)); }
    kutuM("auSilme", M, -1.0, z0, Q[0][1], 0.17, 0.36, 0.62, mr[2]); semer(...Q[1].slice(0, 2), Q[1][2], 0.42, 0.14, 0.24, mr[2]); semer(...Q[2].slice(0, 2), Q[2][2], 0.45, 0.2, 0.3, mr[1], true); semer(...Q[3].slice(0, 2), Q[3][2], 0.45, 0.22, 0.32, mr[3], true); semer(...Q[4].slice(0, 2), Q[4][2], 0.42, 0.18, 0.26, mr[3]); kutuM("auSilme", M, Q[4][0] + 0.85, z0, Q[4][1], 0.16, 0.26, 0.42, kar(mr[3], 0.8)); kutuM("auTas", M, Q[5][0], z0, Q[5][1], Q[5][2], 0.6, 0.16, EYT[1]); kutuM("auTas", M, Q[5][0] + 0.04, z0 + 0.16, Q[5][1] + 0.05, Q[5][2] * 0.9, 0.5, 0.12, kar(EYT[4], 0.9));
    // Yan kapının sekisi ve basamağı
    kutuM("auDoseme", M, -5.35, GL + 0.33, -2.45, 2.7, 3.95, 0.13, B); kutuM("auMoloz", M, -5.35, 0.6, -2.45, 2.6, 3.85, GL + 0.33 - 0.6, B); kutuM("auDoseme", M, -5.0, 0.9, -0.28, 1.7, 0.36, GL + 0.24 - 0.9, B);
    // Doğu köşesindeki sarmaşık
    const YS = ["#4e6b2e", "#5b7a35", "#3f5a28", "#6d8a3e", "#486430"].map((c) => renk(c)), Y = Yb("auYaprak"), koy = (p, n, s, c) => { const t = r() * 6.28, a = [-n[1], n[0], 0], C = Math.cos(t), D = Math.sin(t), g = 0.35 * (r() - 0.3), A = [a[0] * C * s, a[1] * C * s, D * s], V = [-a[0] * D * s + n[0] * g * s, -a[1] * D * s + n[1] * g * s, C * s]; Y.dort(p.map((v, i) => v - A[i] - V[i]), p.map((v, i) => v + A[i] - V[i]), p.map((v, i) => v + A[i] + V[i]), p.map((v, i) => v - A[i] + V[i]), [0, 0, 1, 0, 1, 1, 0, 1], c); };
    const N = S.cep ? 750 : 1500; for (let i = 0; i < N; i++) { const h = GL + 0.05 + 6.35 * r(), t = (h - GL) / 6.4, on = r() < 0.62, en = on ? 0.45 + 1.0 * t + 0.35 * cokGur(h * 1.3, 2, 3) : 0.35 + 0.9 * t + 0.3 * cokGur(h * 1.1, 7, 3), q = r() * en, c = kar(YS[(r() * 5) | 0], 0.75 + r() * 0.5); if (on) { const u = -F.W / 2 + q - 0.05; if (Math.abs(u) < F.a && 0) continue; koy(M(u, h, 0.05 + r() * 0.16), M.n, 0.15 + r() * 0.08, c); } else koy(M(-F.W / 2 - 0.05 - r() * 0.16, h, -q), [-M.U[0], -M.U[1]], 0.15 + r() * 0.08, c); }
    for (let i = 0; i < 5; i++) { let p = M(-3.9 + i * 0.07, GL - 0.1, 0.1); for (let k = 1; k < 8; k++) { const n = M(-3.9 + i * 0.08 + 0.1 * Math.sin(k + i), GL + k * 0.6, 0.05); cubuk(S, "auDal", p, n, 0.03 - k * 0.003, renk("#5d4c3a"), 5); p = n; } }
  }
  kadilar(); cesme(); sadgeldi();
}
