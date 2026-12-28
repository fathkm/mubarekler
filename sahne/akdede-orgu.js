// Ankara'daki dört modelin (Akdede Sultan, Karacabey, Tâceddin Sultan, Melike Hatun) ortak araçları: yerel eksen, eskime örtüsü, ot
import * as THREE from "three";
import { doku, rasgele, tuval, gurultu } from "./dokular.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { Mt } from "./bursevi-hayrani-doku.js";

export const PI = Math.PI, kar = (c, k) => c.map((v) => v * k), kari = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
export const gur = (x, y, t = 0) => 0.5 + 0.25 * Math.sin(x * 1.7 + 2.1 * Math.sin(y * 1.3 + t)) + 0.25 * Math.sin(y * 2.3 + 1.7 * Math.sin(x * 2.9 - t));
// Eksen: a, aci yönünde (doğudan saat yönünün tersine, radyan); b ona dik solda
export function eksen(O, aci) { const U = [Math.cos(aci), Math.sin(aci)], K = (a, b) => [O[0] + a * U[0] - b * U[1], O[1] + a * U[1] + b * U[0]], ab = (x, y) => { const X = x - O[0], Y = y - O[1]; return [X * U[0] + Y * U[1], -X * U[1] + Y * U[0]]; }; return { U, K, ab }; }
/* Eskime örtüsü: duvarın 2 cm önünde saydam tabaka. Üstte saçaktan inen akıntılar, altta yer nemi, aralarda solgun lekeler */
const kirT = (tohum, { ak = 1, nem = 1, sol = 1 } = {}) => {
  const n = 1024, h = 512, [c, x] = tuval(n, h), r = rasgele(tohum), g = gurultu(256, tohum + 3), [k, y] = tuval(256), d = y.createImageData(256, 256);
  for (let j = 0; j < 256; j++) for (let i = 0; i < 256; i++) { const v = g[j * 256 + i] - 0.5, z = (j * 256 + i) * 4, ust = Math.max(0, 1 - j / 46), alt = Math.max(0, 1 - (255 - j) / (30 + v * 55)); const koyu = Math.max(0, -v * 0.42 * sol) + ust * ust * (0.2 + v * 0.45) * ak + alt * (0.36 + v * 0.3) * nem, acik = Math.max(0, v - 0.08) * 0.62 * sol; d.data.set(koyu >= acik ? [44, 37, 30, Math.min(255, koyu * 255)] : [226, 216, 202, acik * 255], z); }
  y.putImageData(d, 0, 0); x.drawImage(k, 0, 0, n, h);
  for (let i = 0; i < 150 * ak; i++) { const X = r() * n, L = h * (0.06 + r() ** 2.4 * 0.62), e = 1.5 + r() ** 3 * 16, a = 0.05 + r() * 0.17, q = x.createLinearGradient(0, 0, 0, L), t = r() < 0.72 ? "38,33,28" : "222,214,202"; q.addColorStop(0, `rgba(${t},${a})`); q.addColorStop(0.4, `rgba(${t},${a * 0.75})`); q.addColorStop(1, `rgba(${t},0)`); x.fillStyle = q; for (const o of [0, -n]) x.fillRect(X + o, 0, e, L); }
  for (let i = 0; i < 70 * nem; i++) { const X = r() * n, L = h * (0.04 + r() * 0.13), e = 14 + r() * 70, q = x.createLinearGradient(0, h, 0, h - L); q.addColorStop(0, "rgba(206,198,184,0)"); q.addColorStop(0.55, `rgba(214,206,192,${0.06 + r() * 0.16})`); q.addColorStop(1, "rgba(214,206,192,0)"); x.fillStyle = q; for (const o of [0, -n]) x.fillRect(X + o, h - L, e, L); }
  return c; };
// Adı vK ile başlar: gölge düşürmez
export const kirMalzeme = (tohum = 7, o = {}) => Mt({ map: doku(kirT(tohum, o)), transparent: true, depthWrite: false, side: THREE.FrontSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 });
// M(u, h, d) düzlemine örtü; delik: [[u0, u1, h0, h1]]. Duvar dilimlere bölünür, açıklıklar boş kalır
export function kirOrt(S, ad, M, u0, u1, h0, h1, d = 0.02, delik = [], c = [1, 1, 1], faz = 0) {
  const X = [...new Set([u0, u1, ...delik.flatMap((q) => [q[0], q[1]])])].filter((v) => v >= u0 && v <= u1).sort((a, b) => a - b), v = (h) => 0.004 + (0.992 * (h - h0)) / (h1 - h0);
  for (let i = 1; i < X.length; i++) { const a = X[i - 1], b = X[i]; if (b - a < 0.01) continue; const m = (a + b) / 2; let P = [[h0, h1]]; for (const q of delik) if (m > q[0] && m < q[1]) P = P.flatMap(([y, z]) => [[y, Math.min(z, q[2])], [Math.max(y, q[3]), z]].filter(([y1, z1]) => z1 - y1 > 0.02)); for (const [y, z] of P) S.b(ad).dort(M(a, y, d), M(b, y, d), M(b, z, d), M(a, z, d), [a / 6 + faz, v(y), b / 6 + faz, v(y), b / 6 + faz, v(z), a / 6 + faz, v(z)], c); }
}
// Öbek öbek ot: P(r) → [x, y] ya da null
export function otluk(S, ad, P, n, r, boy, L, tel = 6, z = (x, y) => S.h(x, y)) { const N = Math.round(S.cep ? n * 0.42 : n); for (let i = 0; i < N; i++) { const p = P(r); if (p) ot(S.b(ad), [...p, z(...p)], (boy[0] + r() * (boy[1] - boy[0])) * (S.cep ? 1.25 : 1), r, L, tel); } }
