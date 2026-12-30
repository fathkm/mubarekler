// Hadım İbrahim Paşa Camii avlusu: taş hatıllı bahçe duvarı, park yönündeki moloz duvar, yeşil kanatlı sokak kapısı, hazire, taş yollar, güller ve lavanta
// Duvarların doğrultusu haritadan; kapının ve mezarların duvar boyundaki yeri kestirme. Mezar taşı yazıları işlenmedi.
import { rasgele } from "./dokular.js";
import { yum, dortN } from "./bursa-ortak.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { kar, ters, yayY, boru, cubuk, sekilN, renk, B, P2 } from "./barok-ortak.js";
import { lokma, kucukMezar, sahide, akar, nemli, YES } from "./fatma-sultan-mezar.js";

const TAS = renk("#ece4d6"), GRI = renk("#d9d1c2"), KOY = renk("#a89e8f"), SOK = (a) => 16.4 + (35.3 - a) * 0.467, KA = 20.5; // sokak duvarı çizgisi, kapı yeri
export function hiCevre(S, o) {
  const { P, V, Fy, Z, u, v } = o, r = rasgele(1551), g = (a, b) => S.h(...P(a, b)), hat = (...L) => (S.duvarHat ||= []).push(L.map((q) => P(...q)));
  const harp = (F, H, k) => { const l = F.l / 2, e = k / 2 + 0.12; F.kutu("mzDuz", 0, H, -k / 2, F.l + 0.02, 0.09, k + 0.24, GRI); for (const s of [-1, 1]) { const a = F.V(-l, H + 0.09, -k / 2 + s * e), b = F.V(l, H + 0.09, -k / 2 + s * e), c = F.V(l, H + 0.36, -k / 2), d = F.V(-l, H + 0.36, -k / 2); s > 0 ? S.b("mzDuz").dort(a, b, c, d, [0, 0, l, 0, l, 0.2, 0, 0.2], KOY) : S.b("mzDuz").dort(b, a, d, c, [0, 0, l, 0, l, 0.2, 0, 0.2], KOY); } };
  const dk = (a0, a1, b0, b1, h = 0.045) => { S.kutu("mzKara", P((a0 + a1) / 2, (b0 + b1) / 2), u, Z - 0.5, a1 - a0, b1 - b0, 0.5 + h - 0.008, GRI); S.b("hiDoseme").dort(V(a0, b0, h), V(a1, b0, h), V(a1, b1, h), V(a0, b1, h), [a0 / 2.6, b0 / 2.6, a1 / 2.6, b0 / 2.6, a1 / 2.6, b1 / 2.6, a0 / 2.6, b1 / 2.6], B); };
  // Duvar parçası: p->q yönünde dış yüz, k kalınlık, pencereler [x,w,y,h]
  const duvar = (p, q, H, ad, k, pen = [], g0 = Z) => { const F = Fy(p, q, g0), l = F.l / 2; F.sek(ad, sekilN(dortN(-l, l, -1.2, H), pen.map(([x, w, y, h]) => ters(dortN(x - w / 2, x + w / 2, y, y + h)))), -k, k, TAS); harp(F, H, k); akar(S, F, -l, l, H, 0.45); nemli(S, F, -l, l, -0.1, 0.8); { const G = Fy(q, p, g0); G.V && nemli(S, { dik: (ad, a, b, c, d2, z, uv) => G.dik(ad, a, b, c, d2, z + k, uv) }, -l, l, -0.1, 0.8); } for (const [x, w, y, h] of pen) { for (const z of [0, -k]) { const D = dortN(x - w / 2 - 0.09, x + w / 2 + 0.09, y - 0.09, y + h + 0.09); boru(S, "mzDuz", F, D, z, 0.05, GRI, true, 4); } lokma(S, F, x, w, y, h, -k / 2, Math.max(3, Math.round(w / 0.2)), Math.max(3, Math.round(h / 0.2)), { ad: "mzDemir", q: 0.014, top: 0.026 }); } hat(p, q); return F; };
  duvar([4.35, -3.95], [11.3, -3.95], 1.95, "hiHatil", 0.45); // türbe ile cami arasındaki hatıllı duvar
  { const b1 = SOK(-4.4); duvar([-4.4, b1], [-4.4, 3.9], 2.0, "hiMoloz", 0.5, [[(b1 - 3.9) / 2 - 2.6, 1.5, 0.75, 0.95], [(b1 - 3.9) / 2 - 9.5, 1.5, 0.75, 0.95]]); }
  sokak(); hazire(); yollar(); bahce();

  function sokak() {
    const kp = 1.75, nz = Math.hypot(1, 0.467), d = [1 / nz, -0.467 / nz], n = [0.467 / nz, 1 / nz], N = (a, t = 0, z = 0) => [a + d[0] * t + n[0] * z, SOK(a) + d[1] * t + n[1] * z];
    const par = (a0, a1, pen) => { const p = N(a1), q = N(a0), l = Math.hypot(p[0] - q[0], p[1] - q[1]); duvar(p, q, 2.6, "mzTas", 0.6, pen.map((e) => [l / 2 - e, 1.45, 0.95, 1.25])); };
    const e = (kp * d[0]); par(-4.6, KA - e, [2.4, 4.6]); par(KA + e, 40, [2.4, 8, 14]);
    // Taş söveli kapı, basık kemer, açık yeşil kanat
    const F = Fy(N(KA, kp, 0.12), N(KA, -kp, 0.12)), H = 3.85, w = 1.75, L = yayY(0, w, -0.05, 2.75, 0.36, 18), k = 0.85; F.sek("mzTas", sekilN([[-kp, -1], [-w / 2, -1], ...ters(L), [w / 2, -1], [kp, -1], [kp, H], [-kp, H]]), -k, k, TAS); for (const z of [0.006, -k - 0.006]) { boru(S, "mzDuz", F, yayY(0, w + 0.24, 0, 2.86, 0.36, 18).slice(1, -1), z, 0.05, GRI, false, 4); boru(S, "mzDuz", F, [[-kp + 0.25, 0], [-kp + 0.25, H - 0.25], [kp - 0.25, H - 0.25], [kp - 0.25, 0]], z, 0.045, GRI, false, 4); } F.kutu("mzDuz", 0, 3.0, 0.0, 1.7, 0.42, 0.05, GRI); for (const [y, h, q] of [[0, 0.12, 0.12], [0.12, 0.12, 0.24], [0.24, 0.08, 0.34]]) F.kutu("mzDuz", 0, H + y, -k / 2, 2 * kp + 2 * q, h, k + 2 * q, GRI);
    for (const s of [-1, 1]) { const G = Fy(N(KA, s * 0.87, -0.45), N(KA, s * 0.62, -1.3)); G.kutu("hiYesil", 0, 0.02, 0, G.l, 2.45, 0.07); for (const y of [0.2, 0.95, 1.7]) for (const z of [-0.04, 0.04]) G.kutu("hiYesil", 0, y, z, G.l - 0.22, 0.6, 0.03, kar(B, 1.25)); }
    const D = (a, z, h = 0.03) => { const q = N(a, 0, z); return [...P(...q), g(...q) + h]; }; for (let i = 0; i < 20; i++) { const a0 = -5 + i * 2.3, a1 = a0 + 2.3; S.b("mzKara").dort(D(a1, 1.7), D(a0, 1.7), D(a0, 0.05), D(a1, 0.05), [a1 / 2, 0, a0 / 2, 0, a0 / 2, 0.8, a1 / 2, 0.8], renk("#efeae0")); }
  }
  function hazire() { for (let i = 0; i < 15; i++) { const a = -2.6 + i * 1.32, b = SOK(a) - 2.5 - (i % 3) * 0.25; if (a > KA - 3.2) continue; kucukMezar(S, P, a, b, [-v[0], -v[1]], g(a, b), r, { s: 0.92 + r() * 0.16, tip: [3, 2, 0, 3, 5, 1, 2, 4][i % 8] }); if (i % 2) { const c = b - 3.0; kucukMezar(S, P, a, c, [-v[0], -v[1]], g(a, c), r, { s: 0.9, tip: [3, 0, 2, 1][i % 4] }); } } for (const [a, b, h] of [[0.2, 13.2, 1.2], [-1.6, 12.4, 1.0]]) sahide(S, P(a, b), v, g(a, b), h, { tip: 3, w: 0.46, r: renk("#d8d4cb") }); }
  function yollar() { dk(10.6, 33, 2.2, 7.6); dk(1.2, 10.6, 4.7, 6.6, 0.04); dk(KA - 1.4, KA + 1.4, 7.6, SOK(KA) - 0.5, 0.04); }
  function bahce() {
    const lav = (a, b) => { const h = g(a, b); for (let k = 0; k < 9; k++) { const x = a + (r() - 0.5) * 0.5, y = b + (r() - 0.5) * 0.5; ot(S.b("mzBitki"), [...P(x, y), h], 0.3 + r() * 0.2, r, [renk("#8d9a74"), renk("#a3ad86"), renk("#7a6f9a")], 8); } };
    for (let i = 0; i < 11; i++) lav(4.95 + r() * 0.7, -3.0 + i * 0.6);
    for (let i = 0; i < 22; i++) { const a = 11.5 + r() * 21, b = 8.4 + (r() < 0.5 ? r() * 1.4 : 0); if (Math.abs(a - KA) < 2) continue; const h = g(a, b), c = P(a, b), H = 0.6 + r() * 0.6; for (let k = 0; k < 9; k++) { const t = r() * P2, q = r() * 0.42, e = [c[0] + q * Math.cos(t), c[1] + q * Math.sin(t), h + H * (0.4 + r() * 0.6)]; cubuk(S, "mzBitki", [...c, h], e, 0.008, renk("#5a5a34"), 3); ot(S.b("mzBitki"), [e[0], e[1], e[2] - 0.12], 0.24, r, YES, 7); if (k % 2) S.torna("mzBitki", e.slice(0, 2), [[0.01, e[2]], [0.05, e[2] + 0.03], [0.045, e[2] + 0.07], [0.005, e[2] + 0.085]], 6, renk(["#c22c3c", "#e08a94", "#e9d9d0"][k % 3])); } }
    for (let i = 0; i < (S.cep ? 300 : 800); i++) { const a = -3.9 + r() * 14, b = 6.9 + r() * 16; if (b > SOK(a) - 0.7) continue; ot(S.b("mzBitki"), [...P(a, b), g(a, b)], 0.08 + r() * 0.15, r, YES, 6); }
    // Banklar ve tanıtım taşı
    for (const a of [15, 26.5]) { const c = P(a, 8.0), y = Z + 0.05; for (const s of [-0.7, 0.7]) S.kutu("mzDemir", P(a + s, 8.0), v, y - 0.05, 0.5, 0.06, 0.45); for (let i = 0; i < 3; i++) S.kutu("hiAhsap", P(a, 7.83 + i * 0.16), u, y + 0.4, 1.7, 0.12, 0.05); for (let i = 0; i < 2; i++) S.kutu("hiAhsap", P(a, 8.25), u, y + 0.58 + i * 0.17, 1.7, 0.04, 0.12); void c; }
    { const a = 29.5, b = 9.6, c = P(a, b), h = g(a, b); S.kutu("mzKara", c, u, h - 0.2, 0.9, 0.9, 0.4, GRI); const Y = S.b("mzMermer"), f = (k, q, z) => { const t = o.W0 + Math.PI / 4 + (k * Math.PI) / 2; return [c[0] + q * 1.414 * Math.cos(t), c[1] + q * 1.414 * Math.sin(t), h + z]; }; for (let k = 0; k < 4; k++) { Y.dort(f(k, 0.36, 0.2), f(k + 1, 0.36, 0.2), f(k + 1, 0.27, 1.75), f(k, 0.27, 1.75), [0, 0, 0.3, 0, 0.3, 0.8, 0, 0.8], B); const T = [...c, h + 2.0]; Y.dort(f(k, 0.27, 1.75), f(k + 1, 0.27, 1.75), T, T, [0, 0, 0.3, 0, 0.15, 0.2, 0.15, 0.2], B); } }
  }
}
hiCevre.hazirla = (S, o) => {
  const { ab, Z, cok, P } = o, uz = (a, b) => Math.hypot(Math.max(0, -5 - a, a - 40), Math.max(0, -21 - b, b - 33));
  o.yer = (x, y, h) => { const [a, b] = ab(x, y); return Z - 0.02 + (h - Z + 0.02) * yum(0, 18, uz(a, b)); };
  o.sil = (b) => { const [a, c] = ab(...b.m); return (a > -5 && a < 34 && c > -20 && c < SOK(a) - 0.5) || (b.minare && a > 8 && a < 34 && c > -22 && c < 6); };
  o.alan.push(["cim", cok([[-4.2, -3.9], [36, -3.9], [36, SOK(36) - 0.5], [-4.2, SOK(-4.2) - 0.5]])]);
  for (let i = 0; i < 8; i++) { const a = -4.4 + i * 5; o.dolu.push(cok([[a, SOK(a) - 0.7], [a + 5, SOK(a + 5) - 0.7], [a + 5, SOK(a + 5) + 0.2], [a, SOK(a) + 0.2]])); } o.dolu.push(cok([[-5, 3.6], [-4.3, 3.6], [-4.3, SOK(-4.3)], [-5, SOK(-4.3)]]));
  o.agac.push(...[["cam", 1.6, -9.5, 1.15], ["cam", 6.6, -9.2, 1.2], ["cam", -3.4, -11, 1.05], ["cinar", -2.4, 9.8, 0.85], ["cinar", 3.2, 20.2, 1.05], ["cam", 9, 17.5, 1.0], ["cinar", 26.5, 16.5, 0.6], ["servi", 34.6, 5, 0.85], ["cam", 34.8, -6, 1], ["cinar", 29.5, 14, 0.7], ["cinar", 8.3, -15.5, 0.9], ["cam", -7.6, -7.4, 1.15], ["cinar", 3.4, -12.6, 1.0], ["cinar", -0.6, -14.5, 1.1], ["cinar", -9.4, -2.4, 0.72], ["cinar", -10.2, 3.2, 0.68]].map(([t, a, b, k]) => [t, ...P(a, b), k]));
  o.cevreSerbest = (a, b) => { if (Math.abs(a + 4.65) < 0.7 && b > 3 && b < SOK(a)) return false; if (Math.abs(b + 4.1) < 0.65 && a > 4 && a < 12) return false; if (a > 10.8 && a < 31.6 && b > -19.4 && b < 2.7) return false; const s = SOK(a) - b; if (a > -5 && a < 41 && s > -0.5 && s < 1.3) return Math.abs(a - KA) < 0.6; if (a > -4 && a < 17.5 && s > 1 && s < 6.6) return false; return undefined; };
};
