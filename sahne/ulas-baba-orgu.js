// Konya kümbetlerinin ortak işçiliği: yerel eksen, delikli yüzey, tuğla külah, demir çit, lokmalı parmaklık. Ulaş Baba, Tâcü'l-Vezîr ve Seyyid Tâceddin modelleri kullanır.
import * as THREE from "three";
import { cubuk } from "./hudayi.js";
import { duzM, tasDuvar } from "./uc-kumbetler-orgu.js";

export const PI = Math.PI, DR = PI / 4, T8 = Math.tan(PI / 8), kar = (c, k) => c.map((v) => v * k), kari = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
export const sivri = (W, H, y, e = 1.22) => { const Q = W * e, T = Math.sqrt(Q * Q - (Q - W) ** 2); return (u) => y + (H / T) * Math.sqrt(Math.max(0, Q * Q - (Math.min(W, Math.abs(u)) + Q - W) ** 2)); };
export const yolN = (W, f, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const u = -W * Math.cos((PI * i) / n); return [u, f(u)]; });
export const kotlar = (a, b, s) => { const m = Math.max(1, Math.round((b - a) / s)); return Array.from({ length: m + 1 }, (_, i) => a + ((b - a) * i) / m); };
// Az: kapı yüzünün kuzeyden saat yönüne açısı. u bakana göre sağa, v içeriye
export function eksen(S, C, AZ) {
  const g = S.ham(...C), n = [Math.sin(AZ), Math.cos(AZ)], t = [-n[1], n[0]], P = (u, v) => [C[0] + t[0] * u - n[0] * v, C[1] + t[1] * u - n[1] * v];
  return { C, g, n, t, P, W: (u, v, h) => [...P(u, v), g + h], uv: (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * t[0] + Y * t[1], -(X * n[0] + Y * n[1])]; } };
}
export const sekizde = ([u, v], a) => Math.max(Math.abs(u), Math.abs(v), (Math.abs(u) + Math.abs(v)) * Math.SQRT1_2) < a;
export function araclar(S, r) {
  const Y = (ad) => S.b(ad), cep = !!S.cep, sec = (L) => L[(r() * L.length) | 0];
  // Kenar yüzleri: q çokgeni z0'dan z1'e
  const cevre = (ad, M, q, z0, z1, c) => q.forEach((p, i) => { const s = q[(i + 1) % q.length], l = Math.hypot(s[0] - p[0], s[1] - p[1]) / 4, d = Math.abs(z1 - z0) / 4; Y(ad).dort(M(...p, z0), M(...s, z0), M(...s, z1), M(...p, z1), [0, 0, l, 0, l, d, 0, d], c); });
  // Delikli düz levha; uvF verilmezse metre
  const levha = (ad, M, dis, ic, d, c, uvF = (u, h) => [u / 4, h / 4]) => { const V = (p) => new THREE.Vector2(...p), d0 = dis.map(V), i0 = ic.map((q) => q.map(V)); if (THREE.ShapeUtils.area(d0) < 0) d0.reverse(); for (const q of i0) if (THREE.ShapeUtils.area(q) > 0) q.reverse(); const H = [...d0, ...i0.flat()]; for (const f of THREE.ShapeUtils.triangulateShape(d0, i0)) { const L = [f[0], f[1], f[2], f[2]].map((i) => H[i]); Y(ad).dort(...L.map((p) => M(p.x, p.y, d)), L.flatMap((p) => uvF(p.x, p.y)), typeof c === "function" ? c((L[0].x + L[1].x + L[2].x) / 3, (L[0].y + L[1].y + L[2].y) / 3) : c); } };
  const dik = (a, b, e, f) => [[a, e], [b, e], [b, f], [a, f]];
  function kutu(ad, M, a, b, e, f, z0, z1, c) { const q = dik(a, b, e, f), l = Math.abs(z1 - z0) / 4; q.forEach((p, i) => { const s = q[(i + 1) % 4], k = Math.hypot(s[0] - p[0], s[1] - p[1]) / 4; Y(ad).dort(M(...p, z0), M(...s, z0), M(...s, z1), M(...p, z1), [0, 0, k, 0, k, l, 0, l], kar(c, i === 2 ? 1.02 : i === 0 ? 0.62 : 0.86)); }); Y(ad).dort(M(a, e, z1), M(b, e, z1), M(b, f, z1), M(a, f, z1), [a / 4, e / 4, b / 4, e / 4, b / 4, f / 4, a / 4, f / 4], c); }
  /* Sekiz yüzlü tuğla külah: z0 saçak kotu, H yükseklik, E eteğin iç yarıçapı */
  function kulah(ad, X, AZ, E, z0, H, { renkler, derz, q = 0.08, en = [0.2, 0.3], koyu = () => 1 }) {
    const L = Math.hypot(H, E), nh = E / L, nr = H / L, m = Math.round(L / (cep ? 0.17 : q));
    for (let k = 0; k < 8; k++) { const az = AZ + k * DR, N = [Math.sin(az), Math.cos(az)], M = (u, s, d = 0) => { const a = E * (1 - s / L) + d * nr; return [X.C[0] + N[0] * a - N[1] * u, X.C[1] + N[1] * a + N[0] * u, X.g + z0 + (H * s) / L + d * nh]; }, ge = (s) => Math.max(0.004, E * (1 - s / L) * T8), J = kotlar(0, L, L / m); J[J.length - 1] = L - 0.02;
      tasDuvar(Y(ad), M, J, (s) => [-ge(s), ge(s)], { r, en: cep ? [0.4, 0.6] : en, g: 0.009, gu: 0.005, dd: 0.013, derz, kal: () => (r() - 0.45) * 0.014, renk: (j, z, u, s) => kar(sec(renkler), (0.84 + r() * 0.26) * (0.95 + 0.07 * Math.sin(u * 1.7 + s * 0.9 + k * 2)) * koyu(k, u, s)) }); }
  }
  // Düz tuğla/taş yüzey kısayolu
  const orgu = (ad, M, H, U, renk, ek) => tasDuvar(Y(ad), M, H, typeof U === "function" ? U : () => U, { r, renk, ...ek });
  /* Demir çit: dikmeler, iki yatay, mızrak uçları */
  function cit(ad, a, b, y, H, c, { ara = 0.13, bas = 0.09, uc = 0.1, yer = null } = {}) {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(2, Math.round(l / (cep ? ara * 2 : ara))), p = (s, h) => { const q = [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s]; return [...q, (yer ? yer(...q) : 0) + y + h]; }, k = Math.max(1, Math.round(l / 2.5));
    for (let i = 0; i < k; i++) for (const h of [bas, H - 0.14]) cubuk(S, ad, p(i / k, h), p((i + 1) / k, h), 0.016, c, 4);
    for (let i = 0; i <= n; i++) { cubuk(S, ad, p(i / n, 0), p(i / n, H), 0.009, c, 4); if (!cep && i < n) { const q = p(i / n, H); S.torna(ad, [q[0], q[1]], [[0.006, q[2] - 0.005], [0.024, q[2] + 0.025], [0.002, q[2] + uc]], 4, c); } }
  }
  /* Lokmalı parmaklık */
  function lokma(ad, M, a, b, e, f, nx, ny, d, c, q = 0.011) { for (let i = 1; i < nx; i++) { const u = a + ((b - a) * i) / nx; cubuk(S, ad, M(u, e, d), M(u, f, d), q, c, cep ? 4 : 6); } for (let j = 1; j < ny; j++) { const h = e + ((f - e) * j) / ny; cubuk(S, ad, M(a, h, d), M(b, h, d), q, c, cep ? 4 : 6); if (!cep) for (let i = 1; i < nx; i++) { const u = a + ((b - a) * i) / nx, k = q * 2.1; kutu(ad, M, u - k, u + k, h - k, h + k, d - k, d + k, c); } } }
  return { Y, sec, cevre, levha, dik, kutu, kulah, orgu, cit, lokma, cubuk: (...a) => cubuk(S, ...a), duzM };
}
// Elle konanlar dışındaki ağaçları yapının çevresinden ve açılış bakışının önünden kaldırır
export function agacAc(S, o, R) {
  const m = o.merkez, l = Math.hypot(...o.bakis.u), u = o.bakis.u.map((v) => v / l), el = new Set(o.agac.map((q) => q[1].toFixed(2) + "_" + q[2].toFixed(2))), uz = (x, y) => { const X = x - m[0], Z = y - m[1], b = X * u[0] + Z * u[1], a = Math.abs(X * u[1] - Z * u[0]); return Math.hypot(X, Z) > R && !(b > 0 && b < o.bakis.d + 4 && a < 7.5); };
  if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => uz(x, y)); if (!S.serpistir) return; const eski = S.serpistir;
  S.serpistir = function (b) { const d = eski.call(this, b); for (const k of ["cinar", "servi", "cam"]) if (d.agac?.[k]) d.agac[k] = d.agac[k].filter((q) => el.has(q[0].toFixed(2) + "_" + q[1].toFixed(2)) || uz(q[0], q[1])); return d; };
}
// Haritadaki çevre duvarlarının elle çizilen avluya (yarıçap R) giren parçalarını ayıklar
export function duvarAc(S, m, R) {
  if (!S.v?.duvar) return; const L = []; for (const [c, H, d] of S.v.duvar) for (let i = 2; i + 1 < d.length; i += 2) { const a = [d[i - 2], d[i - 1]], b = [d[i], d[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(l / 2)); let s = null; const p = (k) => [a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]; for (let k = 0; k <= n; k++) { const uzak = k < n && Math.hypot(p(k + 0.5)[0] - m[0], p(k + 0.5)[1] - m[1]) > R; if (uzak && s === null) s = k; if (!uzak && s !== null) { L.push([c, H, [...p(s), ...p(k)]]); s = null; } } }
  S.v = { ...S.v, duvar: L };
}
// Kenarı tırtıklı çokgen: dökük sıva sınırı
export const tirtik = (L, r, q = 0.05, a = 0.11) => L.flatMap((p, i) => { const s = L[(i + 1) % L.length], l = Math.hypot(s[0] - p[0], s[1] - p[1]), n = Math.max(1, Math.round(l / a)); return Array.from({ length: n }, (_, k) => { const t = (k + (k ? (r() - 0.5) * 0.5 : 0)) / n, e = k ? (r() - 0.5) * 2 * q : 0; return [p[0] + (s[0] - p[0]) * t - ((s[1] - p[1]) / l) * e, p[1] + (s[1] - p[1]) * t + ((s[0] - p[0]) / l) * e]; }); });
// Yavaş değişen leke gürültüsü (0..1)
export const benekli = (x, y, z) => 0.5 + 0.25 * (Math.sin(x * 1.9 + Math.sin(z * 1.3 + y) * 1.4 + 0.7) * Math.cos(y * 1.7 - z * 1.1) + Math.sin(x * 4.3 - y * 3.7 + z * 2.9 + Math.sin(x * 2.1 + z * 3.3)));
// Taş derzlerini hafifçe oynatır: bloklar kusursuz dikdörtgen kalmaz; yüzün kenarlarında (|u| = T) sıfırlanır
export const oynak = (M, T, q = 0.014, f = 0) => (u, h, d = 0) => { const k = q * Math.min(1, Math.max(0, (T - Math.abs(u)) / 0.35)); return M(u + k * Math.sin(h * 7.3 + u * 3.1 + f), h + k * 0.3 * Math.sin(u * 5.9 + h * 2.3 + f * 1.7), d); };
/* Eskitme: köşe renklerinde bloklar arası farkı ortalamaya çeker; saçak altı akıntısı, taban nemi, solgun leke ekler.
   bas: { ad: ilk köşe sırası }, cek: ortalamaya çekme, g: zemin kotu, ust: akıntının başladığı kot, alt: nemin bittiği yükseklik */
export function eskit(S, adlar, { bas = {}, cek = 0.35, g = 0, ust = 5, alt = 1.1, nem = 0.24, akinti = 0.22, leke = 0.14, nemRenk = [0.94, 1, 0.98], solgun = 0.1 } = {}) {
  for (const ad of adlar) { const y = S.b(ad), i0 = (bas[ad] || 0) * 3, N = y.c.length; if (N <= i0) continue; const o = [0, 0, 0]; for (let i = i0; i < N; i++) o[i % 3] += y.c[i]; for (let k = 0; k < 3; k++) o[k] /= (N - i0) / 3;
    for (let i = i0; i < N; i += 3) { const x = y.p[i], h = y.p[i + 1] - g, z = y.p[i + 2], n = benekli(x, z, h * 0.8), dik = Math.abs(y.n[i + 1]) < 0.5, s = benekli(x * 3.1, z * 3.1, h * 0.12), a = dik && h < ust && h > ust - 2.4 ? akinti * (1 - (ust - h) / 2.4) * Math.max(0, s * 1.7 - 0.45) : 0, b = Math.max(0, 1 - Math.max(0, h) / (alt * (0.6 + n * 0.8))) * nem, w = Math.max(0, n - 0.6) * solgun * 2.5; const m = (1 - a) * (1 - b) * (1 - leke / 2 + leke * n);
      for (let k = 0; k < 3; k++) { const c = y.c[i + k] * (1 - cek) + o[k] * cek; y.c[i + k] = (c + (0.62 - c) * w) * m * (b > 0.02 ? 1 + (nemRenk[k] - 1) * (b / nem) : 1); } } }
}
