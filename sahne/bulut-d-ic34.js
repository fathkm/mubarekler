// Türbe içleri için ortak ışık yardımcıları: zemine oturan eşyanın gölgesi, duvar köşelerinin koyulaşması, pencereden düşen gün ışığı, düz olmayan aydınlık
import * as THREE from "three";
import { tuval, doku } from "./dokular.js";
import { unutulacak } from "./foto.js";
import { canliYap } from "./barok-ortak.js";

const depo = new Map(); unutulacak(() => depo.clear()); const gecis = () => { const [c, x] = tuval(128, 8), g = x.createLinearGradient(0, 0, 128, 0); for (let i = 0; i <= 12; i++) { const t = i / 12; g.addColorStop(t, `rgba(0,0,0,${(1 - t) ** 2.2})`); } x.fillStyle = g; x.fillRect(0, 0, 128, 8); return c; };
const leke = () => { const [c, x] = tuval(128, 128), v = x.createImageData(128, 128); for (let j = 0; j < 128; j++) for (let i = 0; i < 128; i++) { const e = (q) => Math.min(1, Math.min(q, 127 - q) / 44), a = e(i) * e(j); v.data.set([255, 255, 255, 255 * a * a * (3 - 2 * a)], (j * 128 + i) * 4); } x.putImageData(v, 0, 0); return c; };
// Malzeme sözlüğüne eklenir: <on>Temas (koyu geçiş), <on>Huzme (ışık lekesi)
export const icEk = (on, { koyu = 0.62, huzme = 0.5, renk = "#ffe9c4" } = {}) => { if (depo.has(on)) return depo.get(on); const o = { side: THREE.DoubleSide, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }, M = {
  [on + "Temas"]: new THREE.MeshStandardMaterial({ ...o, map: doku(gecis(), { tekrar: false }), color: "#050302", roughness: 1, opacity: koyu }), [on + "Huzme"]: new THREE.MeshStandardMaterial({ ...o, map: doku(leke(), { tekrar: false }), color: "#000", roughness: 1, emissive: renk, emissiveIntensity: 1.15, opacity: huzme }) }; depo.set(on, M); return M; };
const D = [1, 1, 1];
// Dikdörtgen eşyanın çevresine yayılan gölge. V(u, v, h) -> dünya; e: yayılma
export function temas(S, ad, V, [u0, u1, v0, v1], h = 0.006, e = 0.32) {
  const y = S.b(ad), i = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], d = [[u0 - e, v0 - e], [u1 + e, v0 - e], [u1 + e, v1 + e], [u0 - e, v1 + e]]; for (let k = 0; k < 4; k++) { const m = (k + 1) % 4; y.dort(V(...i[k], h), V(...d[k], h), V(...d[m], h), V(...i[m], h), [0.01, 0.5, 0.99, 0.5, 0.99, 0.5, 0.01, 0.5], D); }
}
// Odanın kenarında zemini koyultur (dikdörtgen oda, içe doğru)
export function odaTemas(S, ad, V, [u0, u1, v0, v1], h = 0.005, e = 0.55) {
  const y = S.b(ad), i = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], d = [[u0 + e, v0 + e], [u1 - e, v0 + e], [u1 - e, v1 - e], [u0 + e, v1 - e]]; for (let k = 0; k < 4; k++) { const m = (k + 1) % 4; y.dort(V(...i[k], h), V(...i[m], h), V(...d[m], h), V(...d[k], h), [0.01, 0.5, 0.01, 0.5, 0.99, 0.5, 0.99, 0.5], D); }
}
// Duvar yüzünde koyulaşma. N(u, h, d); yan: iki uçta köşe, alt/ust: zemin ve tavan boyunca (0 = yok)
export function duvarTemas(S, ad, N, [u0, u1, h0, h1], { yan = 0.7, alt = 0.4, ust = 0.5, d = 0.004 } = {}) {
  const y = S.b(ad), q = (a, b, c, e) => y.dort(N(...a, d), N(...b, d), N(...c, d), N(...e, d), [0.01, 0.5, 0.99, 0.5, 0.99, 0.5, 0.01, 0.5], D);
  if (yan) { for (const [x, s] of [[u0, 1], [u1, -1]]) { const m = h0 + (h1 - h0) * 0.55; q([x, h0], [x + s * yan, h0], [x + s * yan, m], [x, m]); q([x, m], [x + s * yan, m], [x + s * 0.03, h1], [x, h1]); } } if (alt) q([u0, h0], [u0, h0 + alt], [u1, h0 + alt], [u1, h0]); if (ust) q([u0, h1], [u0, h1 - ust], [u1, h1 - ust], [u1, h1]);
}
// Dörtgen ışık lekesi
export const huzme = (S, ad, V, P, h = 0.008) => S.b(ad).dort(...P.map((p) => V(...p, h)), [0, 0, 1, 0, 1, 1, 0, 1], D);
// İç ışığı pencereden gelen yöne toplar: cevre = yansıyan dolgu, dolgu = nokta ışıklar, ana = gölge veren ışık (1 = eskisi)
export function icIsikla(c, M, on, { cevre = 0.6, dolgu = 0.6, ana = 1.3, sec = /^ic/ } = {}) {
  const ortam = c.ortam, zaman = c.zaman, hz = M[on + "Huzme"], h0 = hz?.opacity; if (c.dolgu) for (const l of c.dolgu.parent.children) if (l.isPointLight && l.userData.k) l.userData.k *= dolgu;
  c.ortam = function () { ortam.call(this); for (const [a, m] of Object.entries(M)) if (sec.test(a) && m.isMeshStandardMaterial) m.envMapIntensity = cevre; };
  c.zaman = function (z, y) { zaman.call(this, z, y); c.isik.userData.g *= ana; if (hz) hz.opacity = h0 * Math.max(0, 1 - z.gece * 1.4); }; return c;
}
// İç ışığı olmayan küçük türbeler için: W(a, b, h) yerel ölçüyü dünyaya çevirir, L içerinin sınırı [a0, a1, b0, b1, h0, h1]
export function basitIc(o, S, malz, on, W, L, { cevre = 0.7, dolgu = 1, ana = 1, ...a }) {
  o.icCanli = (K, s) => { const M = malz(S.cep), at = (...q) => { const p = W(...q); return [p[0], p[2], -p[1]]; }, O = W(0, 0, 0), A = W(1, 0, 0), B = W(0, 1, 0), ua = [A[0] - O[0], A[1] - O[1]], ub = [B[0] - O[0], B[1] - O[1]];
    return icIsikla(canliYap(S, K, s, M, { at, icerde: (x, y, h) => { const p = x - O[0], q = y - O[1], u = p * ua[0] + q * ua[1], v = p * ub[0] + q * ub[1]; return u > L[0] && u < L[1] && v > L[2] && v < L[3] && h > O[2] + L[4] && h < O[2] + L[5]; }, ...a }), M, on, { cevre, dolgu, ana }); };
}
