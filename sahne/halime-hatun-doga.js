// Halime Hatun ve Selime Sultan sahnelerinin tabiatı: kavak, budanmış söğüt, uzak dağ sırtı, kaya bandı, peribacası.
import * as THREE from "three";
import { renk } from "./yapi.js";
import { doku, rasgele, tuval } from "./dokular.js";
import { PI2, yon, ag } from "./uc-kumbetler-orgu.js";

const kar = (c, k) => c.map((v) => v * k), kat = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), T_ = (L) => L.map((c) => renk(c));
/* ---------- Yumuşak gürültü ---------- */
const hs = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); };
export const gur = (x, y) => { const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b); return (hs(i, j) * (1 - u) + hs(i + 1, j) * u) * (1 - v) + (hs(i, j + 1) * (1 - u) + hs(i + 1, j + 1) * u) * v; };
export const cokGur = (x, y, n = 4) => { let s = 0, g = 0.5, k = 1; for (let i = 0; i < n; i++) { s += g * gur(x * k + i * 17.3, y * k - i * 9.1); g *= 0.5; k *= 2.03; } return s / (1 - 0.5 ** n); };

// Alanı sıfır olan üçgenlerin normali sıfır kalır; ekran kartında tanımsız sayıya dönüp yansıma haritasını karartır. Hepsi yukarı çevrilir.
export const normalOnar = (S, onek) => { for (const [ad, y] of Object.entries(S.y)) if (onek.test(ad)) { const N = y.n; for (let i = 0; i < N.length; i += 3) if (!(Math.hypot(N[i], N[i + 1], N[i + 2]) > 0.3)) { N[i] = 0; N[i + 1] = 1; N[i + 2] = 0; } } };
/* ---------- Malzemeler ---------- */
const yaprakN = () => { const [c, x] = tuval(256), r = rasgele(77); x.clearRect(0, 0, 256, 256); for (let i = 0; i < 120; i++) { const a = r() * PI2, q = 112 * Math.sqrt(r()), v = 150 + r() * 105; x.save(); x.translate(128 + q * Math.cos(a), 128 + q * Math.sin(a)); x.rotate(r() * 6.28); x.fillStyle = `rgb(${v * 0.97},${v},${v * 0.86})`; x.beginPath(); x.ellipse(0, 0, 13, 7.5, 0, 0, 7); x.fill(); x.restore(); } return c; };
export const dogaMalzeme = () => ({
  dgYaprak: new THREE.MeshStandardMaterial({ map: doku(yaprakN(), { tekrar: false }), alphaTest: 0.45, vertexColors: true, side: THREE.DoubleSide, roughness: 0.9 }),
  dgKabuk: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 }),
  dgDag: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, fog: false, side: THREE.DoubleSide })
});

/* ---------- Ağaçlar ---------- */
const yap = (Y, p, b, n, c, r) => { // yaprak öbeği: rastgele dönen kare, normali dışa
  const a = r() * PI2, e = (r() - 0.5) * 1.3, U = [Math.cos(a), Math.sin(a), 0], V = [-Math.sin(a) * Math.sin(e), Math.cos(a) * Math.sin(e), Math.cos(e)], l = Math.hypot(...n) || 1, N = [n[0] / l, n[2] / l, -n[1] / l], s = Y.p.length / 3; for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) Y.v(p[0] + (U[0] * i + V[0] * j) * b, p[1] + (U[1] * i + V[1] * j) * b, p[2] + (U[2] * i + V[2] * j) * b, N, (i + 1) / 2, (j + 1) / 2, c); Y.i.push(s, s + 1, s + 2, s, s + 2, s + 3);
};
const boru = (Y, a, b, q0, q1, c, n = 5) => { const v = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...v), w = v.map((k) => k / l), u = Math.abs(w[2]) > 0.95 ? [1, 0, 0] : [-w[1], w[0], 0], lu = Math.hypot(...u), U = u.map((k) => k / lu), V = [w[1] * U[2] - w[2] * U[1], w[2] * U[0] - w[0] * U[2], w[0] * U[1] - w[1] * U[0]], s = Y.p.length / 3; for (let i = 0; i <= n; i++) { const t = (i / n) * PI2, d = [0, 1, 2].map((k) => U[k] * Math.cos(t) + V[k] * Math.sin(t)); for (const [p, q] of [[a, q0], [b, q1]]) Y.v(p[0] + d[0] * q, p[1] + d[1] * q, p[2] + d[2] * q, [d[0], d[2], -d[1]], i / n, 0, c); } for (let i = 0; i < n; i++) { const e = s + i * 2; Y.i.push(e, e + 2, e + 3, e, e + 3, e + 1); } };
export const KAVAK = T_(["#8fae4c", "#9cb857", "#809f46", "#a7bd60"]), KAVAKK = T_(["#6a8a48", "#74954e", "#5e7e42", "#7e9c50"]), SOGUT = T_(["#7d9450", "#8a9e5a", "#6d8647"]), KABUK = T_(["#6d6455", "#5b5347", "#7b7160"]);
export function kavak(S, x, y, H, r, L = KAVAK, n = 74) { const h = S.h(x, y), Y = S.b("dgYaprak"), R = H * (0.062 + r() * 0.02), c = L[(r() * L.length) | 0]; boru(S.b("dgKabuk"), [x, y, h - 0.4], [x, y, h + H * 0.8], H * 0.012, H * 0.004, KABUK[(r() * 3) | 0]); for (let i = 0; i < n; i++) { const t = (i + r()) / n, z = 0.1 + 0.9 * t, q = R * (0.35 + 0.65 * Math.sqrt(r())) * Math.sin(Math.PI * Math.min(1, 0.16 + z * 0.8)) ** 0.7, a = r() * PI2, d = [Math.cos(a), Math.sin(a)]; yap(Y, [x + d[0] * q, y + d[1] * q, h + H * z], H * (0.05 + r() * 0.018), [d[0], d[1], 0.45], kar(c, (0.55 + 0.35 * (q / R) + 0.2 * z) * (0.85 + r() * 0.3)), r); } }
// Tepesi budanmış, sürgünleri yeniden uzamış söğüt
export function sogut(S, x, y, H, r, L = SOGUT, n = 80) { const h = S.h(x, y), Y = S.b("dgYaprak"), G = H * 0.3, c = L[(r() * L.length) | 0], kb = KABUK[(r() * 3) | 0], e = [(r() - 0.5) * 0.5, (r() - 0.5) * 0.5], T = [x + e[0], y + e[1], h + G]; boru(S.b("dgKabuk"), [x, y, h - 0.3], T, 0.24, 0.3, kb, 6); for (let k = 0; k < 7; k++) { const a = (k / 7) * PI2 + r(), q = H * 0.3; boru(S.b("dgKabuk"), T, [T[0] + Math.cos(a) * q, T[1] + Math.sin(a) * q, T[2] + H * 0.42], 0.07, 0.02, kb, 4); } for (let i = 0; i < n; i++) { const a = r() * PI2, u = r() * 1.7 - 0.7, w = Math.sqrt(Math.max(0, 1 - u * u)), q = H * 0.36 * (0.6 + 0.4 * r()), d = [Math.cos(a) * w, Math.sin(a) * w, u]; yap(Y, [T[0] + d[0] * q, T[1] + d[1] * q, T[2] + H * 0.33 + d[2] * q * 0.95], H * (0.075 + r() * 0.03), [d[0], d[1], d[2] + 0.35], kar(c, (0.62 + 0.28 * (u + 0.7)) * (0.85 + r() * 0.3)), r); } }

/* ---------- Uzak dağ sırtı ---------- */
// a0..a1: kuzeyden saat yönüne derece; yuk(a): tepe yüksekliği (metre, taban üstünde)
export function dagSirti(S, C, h0, a0, a1, yuk, { r0 = 2380, r1 = 4300, kar0 = 0.52, N = 150, M = 22, ton = ["#6f7752", "#8a7d62", "#7f756c"], pus = "#a9bbd2", pusk = 0.34, tohum = 1 } = {}) {
  const t = T_(ton), ps = renk(pus), b = renk("#f3f5f8"), P = (i, j) => { const a = a0 + ((a1 - a0) * i) / N, k = j / M, R = r0 + (r1 - r0) * k, n = yon((a * Math.PI) / 180), Z = yuk(a), sir = cokGur(a * 0.32 + tohum, k * 5, 5), oluk = Math.abs(cokGur(a * 0.62 + 40 + k * 1.2, k * 1.4 + tohum, 4) * 2 - 1); return [n, R, Z * Math.min(1, k * 1.06) ** 1.25 * (0.66 + 0.4 * sir + 0.42 * oluk * (0.35 + k * 0.65)) - (1 - k) ** 8 * 90, k, oluk]; };
  const F = (i, j) => { const [n, R, z] = P(i, j); return [C[0] + n[0] * R, C[1] + n[1] * R, h0 + z]; };
  ag(S.b("dgDag"), F, N, M, (i, j) => { const [, , z, , ol] = P(i, j), m = z / 640, g = cokGur(i * 0.7, j * 0.9 + 5, 3); let c = m < 0.3 ? kat(t[0], t[1], Math.max(0, m / 0.3)) : kat(t[1], t[2], Math.min(1, (m - 0.3) / 0.3)); c = kar(c, 0.8 + 0.35 * g); const kr = Math.max(0, Math.min(1, (m - kar0 + (g - 0.5) * 0.5 - (ol - 0.35) * 1.1) * 4)); return kat(kat(c, b, kr * 0.92), ps, pusk); });
}
