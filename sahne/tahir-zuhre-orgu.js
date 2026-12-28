// Tuğla, moloz ve kesme taş örgüsü için ortak araçlar: Tahir ile Zühre Mescidi ve Ulvi Sultan modelleri kullanır.
// M(u, h, d): u dışarıdan (içeride: odadan) bakana göre sağa, h yukarı, d bakana doğru; metre → [x, y, yükseklik]
import * as THREE from "three";
import { B } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { kemerN } from "./bursa-ortak.js";
import { tasDuvar } from "./uc-kumbetler-orgu.js";

export const kar = (c, k) => c.map((v) => v * k), PI2 = Math.PI * 2;
// kemerN ile aynı eğrinin u'daki yüksekliği
export const kf = (W, H, y, x = 0) => (u) => { const s = Math.min(1, Math.abs(u - x) / W); return y + H * (0.66 * Math.sqrt(Math.max(0, 1 - s ** 2.6)) + 0.34 * (1 - s)); };
export const sirala = (h0, h1, s) => { const n = Math.max(1, Math.round((h1 - h0) / s)); return Array.from({ length: n + 1 }, (_, i) => h0 + ((h1 - h0) * i) / n); };
export const kemerYol = (x, w, y0, H, y) => [[x + w / 2, y0], ...kemerN(w / 2, H, y, 24, x).reverse(), [x - w / 2, y0]]; // sağ alttan sol alta

// on: malzeme öneki (dış ve iç için ayrı takım kurulur); en az şu adlar gerekir: Tugla, Orgu, Tas, Duz, Kara, Cam, Demir
export function takim(S, on, { r, L, dz, s = 0.078, en = [0.2, 0.27], g = 0.011, dik = 0.006, orguTon = 1, hepOrgu = false }) {
  const cep = !!S.cep, Y = (ad) => S.b(on + ad), sec = (K, z = r) => K[(z() * K.length) | 0], ort = L.reduce((a, c) => a.map((v, i) => v + c[i] / L.length), [0, 0, 0]);
  // Tek tek tuğla; telefonda aynı örgü dokudan gelir
  function tugla(M, h0, h1, U, { delik = [], ton = () => 1, sr = s, K = L, dd = 0.014 } = {}) {
    if (cep || hepOrgu) { const H = sirala(h0, h1, 0.5); tasDuvar(Y("Orgu"), M, H, U, { r: () => 0.5, en: (j) => { const [a, b] = U(H[j] + 1e-3), w = Math.min(0.8, Math.max(0.02, b - a)); return [w, w]; }, g: 0, gu: 0, dd: 0.02, delik, renk: (j, z, u, h) => kar(ort, orguTon * ton(u, h)) }); return; }
    tasDuvar(Y("Tugla"), M, sirala(h0, h1, sr), U, { r, en, g, gu: dik, dd, delik, derz: dz, kal: () => (r() - 0.5) * 0.012, renk: (j, z, u, h) => kar(sec(K, z), (0.86 + z() * 0.26) * ton(u, h)) });
  }
  // Işınsal dizili kemer tuğlaları
  function kemer(M, x, W, H, y, e, { d = 0.016, K = L, ad = "Tugla", a = 0.075, boy = 0 } = {}) {
    const p = kemerN(W, H, y, 60, x), q = kemerN(W + e, H + e, y, 60, x), Z = [0]; if (boy) { for (const T of [p, q]) { T.unshift([T[0][0], y - boy]); T.push([T.at(-1)[0], y - boy]); } } const N = p.length - 1; for (let i = 1; i <= N; i++) Z.push(Z[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]));
    const n = Math.round(Z[N] / a), at = (P, s) => { let i = 1; while (i < N && Z[i] < s) i++; const k = (s - Z[i - 1]) / (Z[i] - Z[i - 1]); return [0, 1].map((t) => P[i - 1][t] + (P[i][t] - P[i - 1][t]) * k); }, uv = [0, 0, 0.05, 0, 0.05, 0.02, 0, 0.02];
    for (let i = 0; i < n; i++) { const s0 = (Z[N] * (i + 0.09)) / n, s1 = (Z[N] * (i + 0.91)) / n, k = [at(p, s0), at(q, s0), at(q, s1), at(p, s1)], c = kar(sec(K), 0.86 + r() * 0.24), V = k.map(([b, h]) => M(b, h, d)), A = k.map(([b, h]) => M(b, h, d - 0.03)); Y(ad).dort(V[3], V[2], V[1], V[0], uv, c); for (let j = 0; j < 4; j++) { const f = (j + 1) % 4; Y(ad).dort(A[j], A[f], V[f], V[j], uv, kar(c, 0.6)); } }
    for (let i = 1; i <= N; i++) Y("Duz").dort(M(...p[i - 1], d - 0.012), M(...q[i - 1], d - 0.012), M(...q[i], d - 0.012), M(...p[i], d - 0.012), uv, dz);
  }
  // Moloz taş: düzensiz sıralar, köşeleri yuvarlanmış taşlar, geniş açık renk harç
  function moloz(M, h0, h1, u0, u1, K, harc, { boy = [0.2, 0.34], en = [0.22, 0.6], bos = () => false, ton = () => 1, ad = "Tas" } = {}) {
    Y("Duz").dort(M(u0, h0, -0.012), M(u1, h0, -0.012), M(u1, h1, -0.012), M(u0, h1, -0.012), [u0 / 4, h0 / 4, u1 / 4, h0 / 4, u1 / 4, h1 / 4, u0 / 4, h1 / 4], harc);
    let h = h0; while (h < h1 - 0.05) { let q = boy[0] + r() * (boy[1] - boy[0]); if (h + q > h1 - 0.12) q = h1 - h; let u = u0; while (u < u1 - 0.02) { let w = en[0] + r() * (en[1] - en[0]); if (u + w > u1 - 0.16) w = u1 - u;
        const iki = q > 0.24 && r() < 0.22 ? [[h, q * 0.5], [h + q * 0.5, q * 0.5]] : [[h, q]]; for (const [y, b] of iki) { const x = u + w / 2, z = y + b / 2; if (bos(x, z, w / 2, b / 2)) continue; const a = w / 2 - 0.006 - r() * 0.011, t = b / 2 - 0.006 - r() * 0.011, c = kar(sec(K), (0.82 + r() * 0.34) * ton(x, z)), dd = 0.004 + r() * 0.022, n = 8, us = [r(), r()], P = [], Q = [];
          for (let i = 0; i < n; i++) { const f = ((i + 0.5) / n) * PI2, cs = Math.cos(f), sn = Math.sin(f), e = 1 - r() * 0.15, X = x + Math.sign(cs) * Math.abs(cs) ** 0.42 * a * e, Z = z + Math.sign(sn) * Math.abs(sn) ** 0.42 * t * e; P.push([X, Z]); Q.push(M(x + (X - x) * 0.9, z + (Z - z) * 0.86, dd)); }
          const uv = (i) => [us[0] + P[i][0] / 4, us[1] + P[i][1] / 4]; for (let i = 1; i + 1 < n; i += 2) { const k = [0, i, i + 1, Math.min(i + 2, n - 1)]; Y(ad).dort(...k.map((j) => Q[j]), k.flatMap(uv), c); } for (let i = 0; i < n; i++) { const j = (i + 1) % n; Y(ad).dort(M(...P[i], -0.012), M(...P[j], -0.012), Q[j], Q[i], [...uv(i), ...uv(j), ...uv(j), ...uv(i)], kar(c, 0.86)); } }
        u += w; } h += q; }
  }
  // İri kesme (devşirme) taşlar
  const kesme = (M, H, U, K, o = {}) => tasDuvar(Y("Tas"), M, H, U, { r, en: [0.45, 0.95], g: 0.009, gu: 0.009, dd: 0.014, kal: () => (r() - 0.4) * 0.014, renk: (j, z, u, h) => kar(sec(K, z), (0.84 + z() * 0.28) * (o.ton?.(u, h) ?? 1)), ...o });
  // Düz çokgen; uvF(u, h) verilmezse 4 m'de bir
  function pano(ad, M, p, d, c = B, uvF = (u, h) => [u / 4, h / 4], delik = []) {
    const V2 = (q) => q.map(([a, b]) => new THREE.Vector2(a, b)), A = V2(p), D = delik.map(V2); if (THREE.ShapeUtils.isClockWise(A)) A.reverse(); for (const q of D) if (!THREE.ShapeUtils.isClockWise(q)) q.reverse(); const T = THREE.ShapeUtils.triangulateShape(A, D), H = [A, ...D].flat(), y = S.b(ad), b = y.p.length / 3, o = M(0, 0, 0), k = M(0, 0, 1), n = [k[0] - o[0], k[2] - o[2], o[1] - k[1]];
    for (const q of H) y.v(...M(q.x, q.y, d), n, ...uvF(q.x, q.y), c); for (const t of T) y.i.push(...t.map((i) => i + b));
  }
  const kutuUv = (x0, x1, y0, y1) => (u, h) => [(u - x0) / (x1 - x0), (h - y0) / (y1 - y0)];
  const yanlar = (ad, M, yol, d0, d1, c, uvF) => { let q = 0; for (let i = 1; i < yol.length; i++) { const a = yol[i - 1], b = yol[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 1e-5) continue; const uv = uvF ? uvF(q, q + l) : [0, q / 4, 0, (q + l) / 4, (d0 - d1) / 4, (q + l) / 4, (d0 - d1) / 4, q / 4]; S.b(ad).dort(M(...a, d0), M(...b, d0), M(...b, d1), M(...a, d1), uv, c); q += l; } };
  function kutu(ad, M, u, h, w, b, d0, d1, c = B, koyu = 0.86) { const p = M(u, 0, (d0 + d1) / 2), q = M(u + 1, 0, (d0 + d1) / 2); S.kutu(ad, [p[0], p[1]], [q[0] - p[0], q[1] - p[1]], M(u, h, 0)[2], w, Math.abs(d1 - d0), b, c, koyu); }
  // Izgaralı (küçük camlı) kemerli pencere: beyaz çerçeve, nx x ny göz. d: çerçeve yüzü
  function gozlu(M, x, w, y0, H, y, nx, ny, d, c, { cam = on + "Cam", cr = B, kal = 0.03, cita = 0.028, ad = on + "Duz" } = {}) {
    const f = kf(w / 2, H, y, x), p = [[x - w / 2, y0], [x + w / 2, y0], ...kemerN(w / 2, H, y, 24, x).reverse()]; pano(cam, M, p, d - 0.02, cr, (u, h) => [(u - x) * 2, h * 2]); const e = 0.045, ic = [[x - w / 2 + e, y0 + e], [x + w / 2 - e, y0 + e], ...kemerN(w / 2 - e, H - e, y, 24, x).reverse()]; pano(ad, M, p, d + kal * 0.4, c, undefined, [ic]); yanlar(ad, M, [...ic, ic[0]], d + kal * 0.4, d - 0.02, kar(c, 0.8));
    for (let i = 1; i < nx; i++) { const u = x - w / 2 + (w * i) / nx; kutu(ad, M, u, y0, cita, f(u) - y0 - 0.02, d - 0.02, d + kal * 0.3, c); } const Ht = y + H; for (let j = 1; j < ny; j++) { const h = y0 + ((Ht - y0) * j) / ny; let q = w / 2; while (q > 0.03 && f(x + q) < h + 0.02) q -= 0.01; if (q > 0.05) kutu(ad, M, x, h - cita / 2, q * 2 - 0.03, cita, d - 0.02, d + kal * 0.3, c); }
  }
  function izgara(M, x0, x1, h0, h1, d, { a = 0.13, b = 0.16, q = 0.009, c = [0.05, 0.045, 0.04], ust = null, ad = on + "Demir" } = {}) { const n = Math.max(1, Math.round((x1 - x0) / a)), m = Math.max(1, Math.round((h1 - h0) / b)), tp = ust || (() => h1); for (let i = 0; i <= n; i++) { const u = Math.min(x1 - 0.01, Math.max(x0 + 0.01, x0 + ((x1 - x0) * i) / n)); cubuk(S, ad, M(u, h0, d), M(u, tp(u), d), q, c, 5); } for (let j = 0; j <= m; j++) { const h = h0 + ((h1 - h0) * j) / m; let w = (x1 - x0) / 2; const o = (x0 + x1) / 2; while (ust && w > 0.03 && ust(o + w) < h) w -= 0.01; cubuk(S, ad, M(o - w, h, d + 0.012), M(o + w, h, d + 0.012), q, c, 5); } }
  return { Y, sec, r, cep, ort, tugla, kemer, moloz, kesme, pano, kutuUv, yanlar, kutu, gozlu, izgara };
}
// Kurşun kaplı kubbe ya da külah üstündeki kabarık dikişler: profil P=[[r,h]..], açı listesi
export function dikis(S, ad, C, P, n, c, { q = 0.022, faz = 0, kabar = 0.012, i0 = 0 } = {}) { for (let i = 0; i < n; i++) { const t = faz + (i / n) * PI2, d = [Math.cos(t), Math.sin(t)]; for (let j = i0 + 1; j < P.length; j++) { const a = P[j - 1], b = P[j]; if (b[0] < 0.12) break; cubuk(S, ad, [C[0] + d[0] * (a[0] + kabar), C[1] + d[1] * (a[0] + kabar), a[1]], [C[0] + d[0] * (b[0] + kabar), C[1] + d[1] * (b[0] + kabar), b[1]], q, c, 4); } } }
