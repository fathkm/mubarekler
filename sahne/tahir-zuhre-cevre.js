// Tahir ile Zühre Mescidi'nin avlusu: sokak duvarı, demir parmaklık ve kapı, saksılar, ağaç tarhları, revaklı alçak ek yapı. Dayanak: Commons fotoğrafları; fotoğrafta görünmeyen derinlikler tahmindir.
import { renk, B } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { kemerN } from "./bursa-ortak.js";
import { O, R } from "./tahir-zuhre-doku.js";
import { kar } from "./tahir-zuhre-orgu.js";

export function tzCevre(S, o) {
  const { P, W, G, AV, TK } = o, { Y, moloz, kutu, pano, yanlar } = TK, r = rasgele(1272), cep = !!S.cep, e = [P(1, 0)[0] - P(0, 0)[0], P(1, 0)[1] - P(0, 0)[1]], n = [-e[1], e[0]], dm = R.demir;
  // Duvar parçası: p→q (a, b), iki yüzü moloz taş, üstü taş harpuşta ve demir parmaklık
  function duvar(p, q, h0, H, { par = 0.86, kal = 0.42, ton = B } = {}) {
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], m = [d[1], -d[0]], K = R.kes.slice(0, 4).concat(R.molS.slice(5, 7)), M = (u, h, z = 0) => W(p[0] + d[0] * u + m[0] * (z + kal / 2), p[1] + d[1] * u + m[1] * (z + kal / 2), h), N = (u, h, z = 0) => W(q[0] - d[0] * u - m[0] * (z + kal / 2), q[1] - d[1] * u - m[1] * (z + kal / 2), h); void ton;
    for (const F of [M, N]) moloz(F, h0, H - 0.17, 0, l, K, R.molHarc, { boy: [0.2, 0.32], en: [0.28, 0.62] }); for (const [F, s] of [[M, 1], [N, 1]]) { void s; Y("Duz").dort(F(0, h0, -kal), F(0, h0, 0), F(0, H - 0.17, 0), F(0, H - 0.17, -kal), [0, 0, 0.1, 0, 0.1, 0.4, 0, 0.4], R.siva); } const c = Math.max(1, Math.round(l / 1.1)); for (let i = 0; i < c; i++) kutu("tzTas", M, (l * (i + 0.5)) / c, H - 0.17, l / c - 0.01, 0.17, -kal - 0.07, 0.07, kar(R.mermer, 0.86 + r() * 0.12));
    if (par) { const z = -kal / 2; for (const h of [0.12, par - 0.12]) cubuk(S, "tzDemir", M(0, H + h, z), M(l, H + h, z), 0.013, dm, 4); const t = Math.round(l / (cep ? 0.24 : 0.135)); for (let i = 0; i <= t; i++) { const u = (l * i) / t; cubuk(S, "tzDemir", M(u, H, z), M(u, H + par, z), 0.0085, dm, 4); if (!cep) cubuk(S, "tzDemir", M(u, H + par, z), M(u, H + par + 0.07, z), 0.004, dm, 4); } }
    (S.duvarHat ||= []).push([P(...p), P(...q)]);
  }
  duvar([0.02, 0], [2.87, 0], -0.2, 1.6); duvar([4.17, 0], [AV.a1, 0], -0.2, 1.6); duvar([AV.a1, 0], [AV.a1, AV.b1 + 2], -0.2, 1.6, { par: 0.5 }); duvar([-O.L - 0.1, AV.b1], [-O.L - 0.1, O.MB], -0.2, 1.35); duvar([AV.a1, AV.b1 + 2.6], [-O.L, AV.b1 + 2.6], -0.2, 1.7, { par: 0 });
  // Kapı: iki siyah direk, açık demir kanat, avluya inen üç basamak
  for (const a of [2.93, 4.1]) S.kutu("tzDemir", P(a, 0), e, G - 0.1, 0.06, 0.06, 3.0, dm); cubuk(S, "tzDemir", W(2.93, 0, 2.86), W(4.1, 0, 2.86), 0.02, dm, 5); { const V = (s, h) => W(2.95 + 0.12 * s, 0.05 + 1.05 * s, h); for (const h of [0.55, 1.35, 2.45]) cubuk(S, "tzDemir", V(0, h), V(1, h), 0.016, dm, 4); for (let i = 0; i <= 9; i++) cubuk(S, "tzDemir", V(i / 9, 0.55), V(i / 9, i % 9 ? 2.6 : 2.5), 0.009, dm, 4); }
  for (let i = 0; i < 3; i++) S.kutu("tzTas", P(3.52, 0.18 + i * 0.33 - 0.3), e, G - 0.2, 1.24, 0.36, 0.2 + 0.72 - i * 0.24, kar(R.mermer, 0.9)); 
  // Kaldırım kenarı (sokak)
  for (const [p, q] of [[[-12.4, -1.75], [9, -1.75]], [[-12.45, -1.75], [-12.45, 15]]]) { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), m = Math.round(l / 1); for (let i = 0; i < m; i++) { const a = p[0] + ((q[0] - p[0]) * (i + 0.5)) / m, b = p[1] + ((q[1] - p[1]) * (i + 0.5)) / m, c = P(a, b), z = S.h(...c); S.kutu("tzTas", c, p[1] === q[1] ? e : n, z - 0.2, l / m - 0.01, 0.16, 0.28, kar(R.mermer, 0.68 + r() * 0.12)); } }

  /* ---------- Saksılar ---------- */
  const yes = [renk("#5b6e3b"), renk("#6d7d45"), renk("#4c5f35"), renk("#83894e")];
  const ayakli = (a, b, k = 1) => { const c = P(a, b), z = G; S.torna("tzKiremit", c, [[0.17, z], [0.16, z + 0.05], [0.07, z + 0.12], [0.06, z + 0.2], [0.2, z + 0.27], [0.25, z + 0.42], [0.27, z + 0.44], [0.27, z + 0.49], [0.23, z + 0.49], [0.02, z + 0.45]].map(([q, h]) => [q * k, z + (h - z) * k]), 20, R.saksi); ot(Y("Duz"), [...c, z + 0.44 * k], 0.24, r, yes, 16); };
  ayakli(0.62, 3.05, 1.1); ayakli(0.75, 8.0, 1.1); { const c = P(0.42, 1.0); S.kutu("tzBoya", c, n, G, 0.85, 0.3, 0.3, renk("#7d4a94")); ot(Y("Duz"), [...c, G + 0.28], 0.22, r, yes, 14); }
  // Tuğla çerçeveli ağaç tarhları ve kademeli beton çiçeklik
  for (const [a, b] of [[4.7, 3.1], [4.8, 8.8], [4.9, 12.6]]) { for (const [da, db, u, l] of [[0, -0.5, e, 1.12], [0, 0.5, e, 1.12], [-0.5, 0, n, 0.88], [0.5, 0, n, 0.88]]) S.kutu("tzTugla", P(a + da, b + db), u, G - 0.05, l, 0.12, 0.27, kar(R.tug[(r() * 6) | 0], 0.95)); S.kutu("tzDuz", P(a, b), e, G, 0.9, 0.9, 0.14, renk("#5a4a39")); for (let i = 0; i < 4; i++) { const c = P(a + (r() - 0.5) * 0.7, b + (r() - 0.5) * 0.7); ot(Y("Duz"), [...c, G + 0.14], 0.2, r, yes, 7); } }
  for (let k = 0; k < 2; k++) S.kutu("tzDuz", P(5.75 + k * 0.05, 6), n, G, 4.4 - k * 0.0, 0.5 - k * 0.22, 0.32 + k * 0.28, kar(R.siva, 0.95)); for (let i = 0; i < 9; i++) { const c = P(5.8, 4.1 + i * 0.47); ot(Y("Duz"), [...c, G + 0.58], 0.3, r, yes, 9); }
  // Bank
  { const c = P(3.6, 10.6), z = G, g = renk("#2f6a4a"); for (let i = 0; i < 4; i++) S.kutu("tzAhsap", [c[0] + n[0] * i * 0.11, c[1] + n[1] * i * 0.11], e, z + 0.42, 1.6, 0.09, 0.035, g); for (let i = 0; i < 3; i++) S.kutu("tzAhsap", [c[0] + n[0] * 0.42, c[1] + n[1] * 0.42], e, z + 0.55 + i * 0.13, 1.6, 0.035, 0.09, g); for (const s of [-0.65, 0.65]) { S.kutu("tzDemir", [c[0] + e[0] * s + n[0] * 0.17, c[1] + e[1] * s + n[1] * 0.17], n, z, 0.44, 0.05, 0.42, dm); S.kutu("tzDemir", [c[0] + e[0] * s + n[0] * 0.44, c[1] + e[1] * s + n[1] * 0.44], n, z, 0.04, 0.05, 0.92, dm); } }

  /* ---------- Kuzeydeki revaklı alçak ek yapı ---------- */
  { const a0 = -2.2, a1 = 5.8, b0 = 15.2, b1 = 17.7, l = a1 - a0, M = (u, h, d = 0) => W(a0 + u, b0 - d, h), c = renk("#cfcabd"), H = 2.6, D = []; const m = 4; for (let i = 0; i < m; i++) { const x = (l * (i + 0.5)) / m, w = 1.5; D.push([[x - w / 2, 0.02], [x + w / 2, 0.02], ...kemerN(w / 2, 0.55, 1.55, 14, x).reverse()]); } pano("tzDuz", M, [[0, 0], [l, 0], [l, H], [0, H]], 0, c, undefined, D); for (const q of D) yanlar("tzDuz", M, q.slice(1).concat([q[0]]), 0, -0.28, kar(c, 0.8)); pano("tzDuz", M, [[0, 0], [l, 0], [l, H], [0, H]], -1.5, kar(c, 0.6)); for (let i = 0; i < m; i++) { kutu("tzAhsap", M, (l * (i + 0.5)) / m, 0, 0.85, 1.95, -1.5, -1.46, renk("#6e5a44")); } for (const s of [0, l]) S.kutu("tzDuz", P(a0 + s, (b0 + b1) / 2), n, G, b1 - b0, 0.2, H, c); S.kutu("tzDuz", P((a0 + a1) / 2, b1), e, G, l, 0.2, H + 0.55, c);
    // alaturka kiremit
    const V = (u, k, z = 0) => W(a0 - 0.25 + u, b0 - 0.4 + (b1 - b0 + 0.55) * k, H - 0.12 + 0.78 * k + z), nn = Math.round((l + 0.5) / (cep ? 0.44 : 0.22)); Y("Kiremit").dort(V(0, 0), V(l + 0.5, 0), V(l + 0.5, 1), V(0, 1), [0, 0, 2, 0, 2, 1, 0, 1], renk("#7c4431")); for (let i = 0; i < nn; i++) for (let j = 0; j < (cep ? 1 : 7); j++) { const jn = cep ? 1 : 7, u = ((i + 0.5) * (l + 0.5)) / nn, q = 0.082, c2 = kar(renk("#a65a3d"), 0.8 + r() * 0.35), f = (t, k, z) => V(u - Math.cos(t) * q * (cep ? 2 : 1), k, Math.sin(t) * q * 0.8 + z); for (let s = 0; s < 4; s++) { const t0 = (s / 4) * Math.PI, t1 = ((s + 1) / 4) * Math.PI; Y("Kiremit").dort(f(t0, j / jn, 0.02), f(t1, j / jn, 0.02), f(t1, (j + 1.06) / jn, 0), f(t0, (j + 1.06) / jn, 0), [0, 0, 0.05, 0, 0.05, 0.1, 0, 0.1], c2); } }
    (S.duvarHat ||= []).push([P(a0, b0), P(a1, b0)]); }
  // Avlu kapısının yanından tırmanan kış asması: ince dallar
  if (!cep) for (let i = 0; i < 16; i++) { let a = 4.5 + r() * 1.7, b = 0.02, h = 1.62, p = W(a, b, h); for (let j = 0; j < 8; j++) { a += (r() - 0.5) * 0.35; h += 0.02 + r() * 0.17; const q = W(Math.min(6.2, Math.max(4.25, a)), b + (r() - 0.5) * 0.12, h); cubuk(S, "tzDuz", p, q, 0.006, renk("#6b5644"), 4); p = q; } }

}
