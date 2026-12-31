// 32. tur ortak parçaları: duvardan tek tek taşan kesme taşlar ve genç melez çamı.
import { rasgele } from "./dokular.js";
import { kar } from "./cimcime-ortak.js";
import { cubuk } from "./hudayi.js";
import { ag } from "./uc-kumbetler-orgu.js";
// L: [u0, u1, h0, h1, renk?]; her taşın yüzü hafif eğik, kenarları pahlı. d: [az, çok] taşma; uvf(u, h) yüzün kendi kaplaması
export function tasKab(y, N, L, uvf, c, r, { d = [0.008, 0.035], e = 0.007, pah = 0.012 } = {}) {
  for (const [u0, u1, h0, h1, k = 1] of L) {
    const z = d[0] + (d[1] - d[0]) * r() ** 1.6, q = () => Math.max(0.004, z + (r() - 0.5) * z * 0.6), A = [[u0 + e, h0 + e], [u1 - e, h0 + e], [u1 - e, h1 - e], [u0 + e, h1 - e]].map(([u, h]) => [u + (r() - 0.5) * e, h + (r() - 0.5) * e]), m = [(u0 + u1) / 2, (h0 + h1) / 2], B = A.map(([u, h]) => [u + Math.sign(m[0] - u) * pah, h + Math.sign(m[1] - h) * pah, q()]), t = Array.isArray(k) ? k : kar(c, k), uv = (P) => P.flatMap((p) => uvf(p[0], p[1]));
    y.dort(...B.map((p) => N(...p)), uv(B), t);
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; y.dort(N(...A[i], -0.01), N(...A[j], -0.01), N(...B[j]), N(...B[i]), uv([A[i], A[j], B[j], B[i]]), kar(t, i === 0 ? 0.5 : i === 2 ? 1.08 : 0.72)); }
  }
}
// Sıralı taş dizisi: hs sıra sınırları, [w0, w1] taş enleri; bos: üstüne taş konmayacak dikdörtgenler
export function diz(l, hs, [w0, w1], r, bos = [], ton = () => 1) {
  const L = [], icte = (a, b, c, d) => bos.some(([u0, u1, h0, h1]) => a < u1 - 0.005 && b > u0 + 0.005 && c < h1 - 0.005 && d > h0 + 0.005);
  for (let i = 0; i + 1 < hs.length; i++) { let u = 0, w = w0 * (0.4 + r()); while (u < l - 0.01) { let v = u + w; if (l - v < w0 * 0.5) v = l; const k = ton((u + v) / 2, (hs[i] + hs[i + 1]) / 2, r); if (k && !icte(u, v, hs[i], hs[i + 1])) L.push([u, v, hs[i], hs[i + 1], k]); u = v; w = w0 + r() * (w1 - w0); } }
  return L;
}
// Genç melez çamı: ince gövde, kat kat yatay dallar, dala dizilmiş iğne demetleri
export function melez(S, ad, dal, p, H, R, r, K, sap) {
  const y = S.b(ad), kat = S.cep ? 11 : 17, uv = [0, 0, 1, 0, 1, 1, 0, 1]; cubuk(S, dal, [p[0], p[1], p[2] - 0.05], [p[0] + 0.03, p[1], p[2] + H], 0.022, sap, 6);
  for (let i = 0; i < kat; i++) { const t0 = 0.1 + 0.88 * (i / (kat - 1)), n = t0 > 0.9 ? 4 : 7; for (let j = 0; j < n; j++) { const t = Math.min(0.99, t0 + (r() - 0.5) * 0.075);
    const f = i * 1.1 + (j / n) * 6.283 + r() * 0.5, l = R * (1 - t) ** 0.75 * (0.7 + 0.5 * r()) + 0.06, d = [Math.sin(f), Math.cos(f)], up = 0.2 + 0.45 * t + r() * 0.25, Q = (s) => [p[0] + d[0] * l * s, p[1] + d[1] * l * s, p[2] + H * t + l * (up * s - 0.28 * s * s)];
    if (!S.cep) cubuk(S, dal, Q(0), Q(1), 0.006, sap, 3); const m = Math.max(3, Math.round((l / 0.05) * (S.cep ? 0.55 : 1))); for (let k = 1; k <= m; k++) { const b = Q(k / m), c = K[(r() * K.length) | 0]; for (let z = 0; z < (S.cep ? 2 : 4); z++) { const a = f + (r() - 0.5) * 2.4, e = (r() - 0.25) * 1.1, u = 0.06 + r() * 0.07, w = 0.009, x = [Math.sin(a) * Math.cos(e) * u, Math.cos(a) * Math.cos(e) * u, Math.sin(e) * u], s = [Math.cos(a) * w, -Math.sin(a) * w]; y.dort([b[0] - s[0], b[1] - s[1], b[2]], [b[0] + s[0], b[1] + s[1], b[2]], [b[0] + x[0] + s[0], b[1] + x[1] + s[1], b[2] + x[2]], [b[0] + x[0] - s[0], b[1] + x[1] - s[1], b[2] + x[2]], uv, kar(c, 0.7 + 0.5 * r())); } } } }
}
// Kabarık taş yaprak: (x, y) dibinden a yönünde (0 = yukarı, + sağa) L boyunda, uca doğru k kadar kıvrılan, orta damarı oyuk yaprak
export function tasYaprak(y, N, x, h, a, L, W, D, k, c, { n = 4, m = 7, d0 = 0.01, sivri = 1.2 } = {}) {
  const P = []; let u = x, v = h, f = a; for (let j = 0; j <= m; j++) { P.push([u, v, f]); f += k / m; u += (Math.sin(f) * L) / m; v += (Math.cos(f) * L) / m; }
  ag(y, (i, j) => { const [p, q, g] = P[j], t = (i / n) * 2 - 1, s = j / m, e = W * Math.sin(Math.PI * Math.min(1, 0.14 + 0.86 * s ** (1 / sivri))) ** 0.7; return N(p + Math.cos(g) * t * e, q - Math.sin(g) * t * e, d0 + D * (Math.abs(t) === 1 ? 0 : 1 - 0.35 * (1 - Math.abs(t))) * (0.45 + 0.55 * Math.sin(Math.PI * (0.12 + 0.76 * s)))); }, n, m, (i, j) => kar(c, (Math.abs((i / n) * 2 - 1) === 1 ? 0.42 : i === n / 2 ? 0.8 : 1.1) * (0.85 + 0.2 * (j / m))));
}
// Sivri kemerli dal ağı ve gözlerindeki üç dilimli palmetler. K: [u0, u1, h0, h1], n × m göz; kal(s, t): 0 ise dökülmüş
export function dalAgi(S, ad, N, [u0, u1, h0, h1], n, m, D, c, { kal = () => 1, q = 0.028, zemin = 0.42 } = {}) {
  const y = S.b(ad), p = (u1 - u0) / n, s = (h1 - h0) / m, cep = S.cep, K = cep ? 5 : 8, X = Math.max(4, Math.round((u1 - u0) / 0.3)), T = (u) => (u - u0) / (u1 - u0), H = (h) => (h - h0) / (h1 - h0);
  ag(y, (i, j) => N(u0 + ((u1 - u0) * i) / X, h0 + ((h1 - h0) * j) / 3, 0.006), X, 3, (i, j) => kar(c, kal(i / X, j / 3) ? zemin : 0.85), (i, j) => [((u1 - u0) * i) / X / 4, ((h1 - h0) * j) / 12]);
  const git = (u) => Math.min(u1 - q, Math.max(u0 + q, u));
  for (let i = 0; i <= n; i++) for (const e of [-1, 1]) for (let j = 0; j < m * K; j++) { const f = (t) => { const w = Math.cos((Math.PI * t) / K); return [git(u0 + i * p + e * p * 0.5 * (0.5 - 0.5 * Math.sign(w) * Math.abs(w) ** 0.8)), h0 + (s * t) / K]; }, a = f(j), b = f(j + 1); if ((a[0] === b[0] && (e > 0 || a[0] < u0 + q || a[0] > u1 - q) && i % n) || !kal(T(a[0]), H(b[1]))) continue; cubuk(S, ad, N(...a, D * 0.5 + 0.018 * e * Math.sin((Math.PI * j) / K)), N(...b, D * 0.5 + 0.018 * e * Math.sin((Math.PI * (j + 1)) / K)), q, kar(c, 1.05), cep ? 4 : 6); }
  for (let j = 0; j < m; j++) for (let i = 0; i <= n; i++) { const od = j % 2, uc = od ? u0 + (i + 0.5) * p : u0 + i * p, hc = h0 + j * s + s * 0.12; if (uc < u0 + p * 0.3 || uc > u1 - p * 0.3 || !kal(T(uc), H(hc + s * 0.75))) continue; const o = { n: 4, m: cep ? 4 : 7 }; tasYaprak(y, N, uc, hc + s * 0.1, 0, s * 0.72, p * 0.13, D, 0, kar(c, 1.12), o); for (const e of [-1, 1]) { tasYaprak(y, N, uc + e * p * 0.05, hc + s * 0.06, e * 0.35, s * 0.62, p * 0.1, D * 0.85, e * 2.0, c, o); if (!cep) tasYaprak(y, N, uc, hc, e * 1.2, s * 0.3, p * 0.08, D * 0.6, -e * 0.9, kar(c, 0.95), o); } }
}
// Kıvrık dal: (x, y) dibinden a yönünde başlayıp içe sarılan, sırtından yapraklar çıkan kabarık taş dal; s = ±1 sarım yönü
export function tasDal(S, ad, N, x, h, a, L, s, D, c, { tur = 1.35, e = 0.022, yap = 4 } = {}) {
  const y = S.b(ad), cep = S.cep, m = cep ? 9 : 20; let u = x, v = h, f = a; const P = [[u, v, f]]; for (let i = 0; i < m; i++) { const t = i / m; f += (s * tur * 2 * Math.PI * (0.35 + 1.3 * t)) / m; const l = (L * (1.5 - t)) / m; u += Math.sin(f) * l; v += Math.cos(f) * l; P.push([u, v, f]); }
  for (let i = 0; i < m; i++) cubuk(S, ad, N(P[i][0], P[i][1], D * 0.45), N(P[i + 1][0], P[i + 1][1], D * 0.45), e * (1 - 0.35 * (i / m)), c, cep ? 4 : 5);
  for (let k = 0; k < yap; k++) { const [p, q, g] = P[Math.round(((k + 0.6) / yap) * m * 0.72)], w = L * (0.3 - 0.03 * k); tasYaprak(y, N, p, q, g - s * 0.95, w, w * 0.3, D, -s * 0.9, c, { n: 2, m: cep ? 3 : 5 }); }
  const o = P[m], w = L * 0.2; for (let k = 0; k < (cep ? 3 : 5); k++) tasYaprak(y, N, o[0], o[1], (k * 2 * Math.PI) / (cep ? 3 : 5), w * 0.75, w * 0.28, D, 0, c, { n: 2, m: 3 });
}
// Geçme halkalı mermer şebeke: [x0, x1] × [y0, y1] içinde kalan halka parçaları, ön yüzü ve iki yanı olan şerit. H: [x, y, yarıçap]
export function halkaSebeke(S, ad, N, [x0, x1, y0, y1], H, { e = 0.03, der = 0.09, c = [1, 1, 1], n = 40 } = {}) {
  const y = S.b(ad), ic = ([a, b]) => a >= x0 - 0.001 && a <= x1 + 0.001 && b >= y0 - 0.001 && b <= y1 + 0.001, sk = ([a, b]) => [Math.max(x0, Math.min(x1, a)), Math.max(y0, Math.min(y1, b))], uv = ([a, b]) => [a / 4, b / 4]; if (S.cep) n = Math.round(n * 0.5);
  H.forEach(([cx, cy, R], q) => { const k = 0.97 + 0.03 * (q % 2), z = (q % 2) * 0.006; for (let i = 0; i < n; i++) { const p = [i, i + 1].map((j) => { const t = (j / n) * 2 * Math.PI; return [R - e, R - e * 0.45, R + e * 0.45, R + e].map((r) => [cx + r * Math.cos(t), cy + r * Math.sin(t)]); }); if (!p.some((P) => ic(P[1]) || ic(P[2]))) continue; const [A, B] = p.map((P) => P.map(sk)), d4 = (a, b, za, zb, k2) => y.dort(N(...B[a], za), N(...A[a], za), N(...A[b], zb), N(...B[b], zb), [...uv(B[a]), ...uv(A[a]), ...uv(A[b]), ...uv(B[b])], kar(c, k * k2)); d4(1, 2, z, z, 1.04); d4(0, 1, z - 0.014, z, 0.86); d4(2, 3, z, z - 0.014, 0.9); const s4 = (a, ters, k2) => y.dort(...(ters ? [N(...A[a], z - 0.014), N(...B[a], z - 0.014), N(...B[a], -der), N(...A[a], -der)] : [N(...B[a], z - 0.014), N(...A[a], z - 0.014), N(...A[a], -der), N(...B[a], -der)]), [0, 0, 0.1, 0, 0.1, 0.02, 0, 0.02], kar(c, k2)); s4(0, true, 0.6); s4(3, false, 0.66); } });
}
// Yol boyunca bükülen demir çubuk
export const demirYol = (S, ad, N, L, r, c, k = 5) => { for (let i = 1; i < L.length; i++) cubuk(S, ad, N(...L[i - 1]), N(...L[i]), r, c, S.cep ? 3 : k); };
// Köşeleri yuvarlak, yüzü bombeli iri taşlar. L: [u0, u1, h0, h1, renk?]; D: taşma; uvf: yüzün kendi kaplaması
export function tasKabart(y, N, L, uvf, c, r, { D = 0.05, us = 6, n = 5, m = 4, tas = 0.35 } = {}) {
  for (const [u0, u1, h0, h1, k = 1] of L) {
    const d = D * (1 - tas + 2 * tas * r()), eu = (r() - 0.5) * 0.5, eh = (r() - 0.5) * 0.5, C = Array.from({ length: 4 }, () => 1 - r() * 0.09), q = (i, n0) => { const t = i / n0; return n0 < 4 ? t : t < 0.5 ? 0.5 * (2 * t) ** 1.9 : 1 - 0.5 * (2 - 2 * t) ** 1.9; };
    const T = (i, j) => { const s = q(i, n) * 2 - 1, t = q(j, m) * 2 - 1, k2 = C[(s > 0 ? 1 : 0) + (t > 0 ? 2 : 0)], z = 1 - (1 - k2) * Math.abs(s * t) ** 2, w = Math.max(0, (1 - Math.abs(s) ** us) * (1 - Math.abs(t) ** us)) ** 0.5; return [(u0 + u1) / 2 + (s * z * (u1 - u0)) / 2, (h0 + h1) / 2 + (t * z * (h1 - h0)) / 2, -0.004 + d * w * (1 + 0.35 * (eu * s + eh * t)), w]; };
    ag(y, (i, j) => { const p = T(i, j); return N(p[0], p[1], p[2]); }, n, m, (i, j) => kar(Array.isArray(k) ? k : kar(c, k), T(i, j)[3] < 0.2 ? 0.62 : 1), (i, j) => uvf(...T(i, j)));
  }
}
// Örgü işlevini sarar: her taş ayrı ölçüde taşar, tonu ayrılır, derz derinleşir (üçgen eklemez). D: en çok taşma, T: ton oynaklığı
export function kabaOrgu(f, D = 0.035, { T = 0.12, dd = 0.018, seyrek = 0.1, derz = 0.8 } = {}) {
  const r = rasgele(3307); return (Y, M, H, U, a) => { const k0 = a.kal, c0 = a.renk; return f(Y, M, H, U, { ...a, dd: Math.max(dd, a.dd || 0), derz: a.derz ? kar(a.derz, derz) : a.derz, kal: (...q) => (k0 ? k0(...q) : 0) + D * (r() ** 1.5 * (r() < seyrek ? 1.6 : 1) - 0.25), renk: (...q) => kar(c0(...q), 1 - T * 0.6 + T * 1.2 * r()) }); };
}
export const kabaKal = (D = 0.035) => { const r = rasgele(3308); return () => D * (r() ** 1.5 * (r() < 0.1 ? 1.6 : 1) - 0.25); };
// "surici" örgüsü için aynı iş: taşma payı ve ton oynaklığı artar
export const kabaSur = (f, D = 0.035, ara = 0.2) => (Y, YH, M, a) => f(Y, YH, M, { ...a, kal: [a.kal?.[0] ?? 0, Math.max(a.kal?.[1] ?? 0, D)], pah: Math.max(a.pah ?? 0.012, 0.016), ara: Math.max(a.ara ?? 0.1, ara) });
// Kaplamadaki taşların yerini önceden belirler: [t0, t1, alt, üst] (t: kaplama eni içinde 0…1)
export const siraDiz = (BLOK, seed, [az, cok] = [0.044, 0.103]) => { const r = rasgele(seed), D = []; for (const [h0, h1] of BLOK) { let q = 0; while (q < 0.9999) { let w = az + r() * (cok - az); if (1 - q - w < az * 0.9) w = 1 - q; D.push([q, q + w, h0, h1]); q += w; } } return D; };
// O taşları bir yüze taşır: k = kaplama eninin metresi, kay = kaplama kayması. Yamuk yüzde sinir(h) -> [sol, sağ]
export function yuzDiz(D, k, kay, sinir, [h0, h1], bos = []) {
  const L = []; for (const [t0, t1, a, b] of D) { const y0 = Math.max(a, h0), y1 = Math.min(b, h1); if (y1 - y0 < 0.08) continue; const A = sinir(y0), B = sinir(y1), s0 = Math.max(A[0], B[0]), s1 = Math.min(A[1], B[1]);
    for (let m = Math.floor(kay + s0 / k) - 1; m <= Math.ceil(kay + s1 / k); m++) { const u0 = Math.max(s0, (t0 + m - kay) * k), u1 = Math.min(s1, (t1 + m - kay) * k); if (u1 - u0 < 0.08 || bos.some(([p, q, c, d]) => u0 < q && u1 > p && y0 < d && y1 > c)) continue; L.push([u0, u1, y0, y1]); } }
  return L;
}
// İç içe geçen uzun altıgen örgü: l boyunda n göz, [h0, h1] arasında m sıra; önü ve iki yanı olan çıtalar
export function altigenOrgu(y, N, l, [h0, h1], n, m, { D = 0.022, w = 0.03, c = [1, 1, 1], uvk = 1 } = {}) {
  const p = l / n, H = (h1 - h0) / (m + 0.35), gir = (u) => Math.max(0, Math.min(l, u)), cita = (a, b, z) => { const u0 = gir(a[0]), u1 = gir(b[0]); if (Math.abs(u1 - u0) < 0.004) return; const v = (u) => a[1] + ((b[1] - a[1]) * (u - a[0])) / (b[0] - a[0]), P = u0 < u1 ? [[u0, v(u0)], [u1, v(u1)]] : [[u1, v(u1)], [u0, v(u0)]], f = w / 2, d4 = (A, B, e0, e1, z0, z1, k) => y.dort(N(A[0], A[1] + e0, z0), N(B[0], B[1] + e0, z0), N(B[0], B[1] + e1, z1), N(A[0], A[1] + e1, z1), [A[0] / uvk, A[1] / uvk, B[0] / uvk, B[1] / uvk, B[0] / uvk, (B[1] + w) / uvk, A[0] / uvk, (A[1] + w) / uvk], kar(c, k)); d4(...P, -f, f, z, z, 1.05); d4(...P, f, f, z, 0, 1.1); d4(...P, -f, -f, 0, z, 0.55); };
  for (let j = 0; j < m; j++) for (let i = -1; i <= n; i++) { const x = (i + (j % 2) * 0.5) * p, y0 = h0 + H * (j + 0.67), a = H * 0.62, q = p * 0.24, z = D * (0.75 + 0.25 * ((i + j) & 1)); const L = [[x - q * 0.5, y0], [x + q * 0.5, y0 + a], [x + p - q * 0.5, y0 + a], [x + p + q * 0.5, y0], [x + p - q * 0.5, y0 - a], [x + q * 0.5, y0 - a], [x - q * 0.5, y0]].map(([u, h]) => [u, Math.max(h0 + w / 2, Math.min(h1 - w / 2, h))]); for (let t = 0; t < 6; t++) cita(L[t], L[t + 1], z); }
}
// Dilimli taş gül: göbek, iki sıra yaprak ve dış halka
export function tasGul(y, N, cu, ch, q, c, { n = 12, D = 0.04, z = 0.04 } = {}) {
  const halka = (r0, r1, d, k, m = 28) => { for (let i = 0; i < m; i++) { const f = (i / m) * 6.2832, g = ((i + 1) / m) * 6.2832, p = (a, r, e) => N(cu + Math.cos(a) * r, ch + Math.sin(a) * r, z + e); y.dort(p(f, r0, d), p(f, r1, d), p(g, r1, d), p(g, r0, d), [0, 0, 0.05, 0, 0.05, 0.05, 0, 0.05], kar(c, k)); y.dort(p(g, r0, d), p(g, r0, 0), p(f, r0, 0), p(f, r0, d), [0, 0, 0.05, 0, 0.05, 0.05, 0, 0.05], kar(c, k * 0.6)); } };
  halka(q * 0.86, q, D * 0.9, 1.05); halka(0, q * 0.86, 0.001, 0.5); halka(0.001, q * 0.14, D, 1.1, 10);
  for (let i = 0; i < n; i++) { const a = (i / n) * 6.2832; tasYaprak(y, N, cu + Math.sin(a) * q * 0.17, ch + Math.cos(a) * q * 0.17, a, q * 0.68, q * 0.15, D, 0, c, { n: 2, m: 5, d0: z, sivri: 0.8 }); }
}
// Dört metrelik karo kaplamanın taş yerleri, karo oranında: her sıra (üstten) { x: başlangıç, w: [enler] }
export const karoDiz = (seed, { sira, en }) => { const r = rasgele(seed); return Array.from({ length: sira }, () => { const w = []; let t = 0; while (t < 1) { const q = (en[0] + r() * (en[1] - en[0])) / 4; w.push(q); t += q; } return { x: r() * 0.03, w: w.map((q) => q / t) }; }); };
const icinde = (P, u, h) => { let v = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if (P[i][1] > h !== P[j][1] > h && u < ((P[j][0] - P[i][0]) * (h - P[i][1])) / (P[j][1] - P[i][1]) + P[i][0]) v = !v; return v; };
// pano işlevini sarar: karo kaplamalı düz duvara, kaplamadaki taşların tam üstüne taşan taşlar koyar. tur: { malzeme: { D, ...tasKab seçenekleri, kabarik, on(N, poli) } }
export function tasliPano(K, pano, tur) {
  const r = rasgele(3311); return (ad, N, P, d, c, uvf, bos) => {
    pano(ad, N, P, d, c, uvf, bos); const T = tur[ad]; if (!T || !uvf) return; const { D, kabarik, golge, boy = [0.004, 0.035], enAz = 0.09, ...o } = T, a = uvf(0, 0), b = uvf(1, 1), su = b[0] - a[0], sv = b[1] - a[1], us = P.map((p) => p[0]), hs = P.map((p) => p[1]), u0 = Math.min(...us), u1 = Math.max(...us), h0 = Math.min(...hs), h1 = Math.max(...hs), n = D.length, L = [], M = (u, h, z = 0) => N(u, h, z + (d || 0));
    const uy = (p, q, e, f) => { for (let i = 0; i <= 4; i++) for (let j = 0; j <= 2; j++) { const u = p + ((q - p) * (i * 0.94 + 0.12)) / 4, h = e + ((f - e) * (j * 0.9 + 0.1)) / 2; if (!icinde(P, u, h)) return false; if ((bos || []).some((B) => icinde(B, u, h))) return false; } return true; };
    for (let k = Math.floor((a[1] + sv * h0) * n) - 1; k <= Math.ceil((a[1] + sv * h1) * n); k++) { const e = Math.max(h0, (k / n - a[1]) / sv), f = Math.min(h1, ((k + 1) / n - a[1]) / sv); if (f - e < 0.07) continue; const S = D[(((n - 1 - k) % n) + n) % n]; for (let m = Math.floor(a[0] + su * u0) - 1; m <= Math.ceil(a[0] + su * u1); m++) { let x = m + S.x; for (const w of S.w) { let p = Math.max(u0, (x - a[0]) / su), q = Math.min(u1, (x + w - a[0]) / su); x += w; if (q - p < enAz) continue; if (uy(p, q, e, f)) { L.push([p, q, e, f]); continue; } const g = (p + q) / 2; for (const [s, t] of [[p, g], [g, q]]) if (t - s > enAz && uy(s, t, e, f)) L.push([s, t, e, f]); } } }
    if (kabarik) tasKabart(K.Y(ad.replace(/^[a-z]+/, "") + (golge ? "Golge" : "")), M, L, uvf, c, r, { D: kabarik, n: 4, m: 3, ...o }); else tasKab(K.Y(ad.replace(/^[a-z]+/, "")), M, L, uvf, c, r, { d: boy, ...o });
  };
}
