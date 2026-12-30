// FATİH SULTAN MEHMED TÜRBESİ: iç mekânın fotoğraftan ölçülen parçaları (kristal avize, sarık, şamdan, perde, kapı tepeliği)
import * as THREE from "three";
import { renk, B } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { sekilN } from "./bursa-ortak.js";

const T2 = 6.2832;
// Kristal avize: altta kademeli damla külahı ve boncuklu çanak, iki kat uzun fanus. y: alt uç, tavan: zincirin bağlandığı yer
export function fmAvize(S, c, y, tavan) {
  const dam = new THREE.OctahedronGeometry(1, 0), kr = (r, t, h, a, b) => S.b("icFmKris").geo(dam.clone(), new THREE.Matrix4().makeRotationY(t).multiply(new THREE.Matrix4().makeScale(a, b, a)).setPosition(c[0] + r * Math.cos(t), h, -(c[1] + r * Math.sin(t)))), dizi = (n, r, h, a, b, f = 0) => { for (let i = 0; i < n; i++) kr(r, f + (i / n) * T2, h, a, b); };
  cubuk(S, "icFmMetal", [...c, tavan], [...c, y + 2.6], 0.02); S.torna("icFmKris", c, [[0.02, y], [0.06, y + 0.08], [0.02, y + 0.14]], 10);
  for (const [r, h, n] of [[0.07, 0.2, 6], [0.12, 0.31, 9], [0.17, 0.42, 12], [0.23, 0.53, 15], [0.29, 0.63, 18]]) { S.torna("icFmMetal", c, [[r, y + h + 0.045], [r + 0.012, y + h + 0.055], [r, y + h + 0.065]], 20); dizi(n, r, y + h, 0.018, 0.052, h); }
  S.torna("icFmIsil", c, [[0.02, y + 0.66], [0.3, y + 0.72], [0.52, y + 0.88], [0.62, y + 1.08], [0.6, y + 1.24], [0.3, y + 1.3]], 36); // ışığı içinde tutan çanak
  for (let k = 0; k < 6; k++) { const t = k / 5, h = y + 0.72 + t * 0.52, r = 0.34 + 0.36 * Math.sin(Math.min(1, t * 1.15) * 1.57); dizi(30, r, h, 0.022, 0.06, k * 0.1); } S.torna("icFmMetal", c, [[0.72, y + 1.27], [0.75, y + 1.29], [0.72, y + 1.31]], 40); dizi(36, 0.75, y + 1.2, 0.018, 0.075);
  S.torna("icFmKris", c, [[0.1, y + 1.3], [0.2, y + 1.45], [0.08, y + 1.62], [0.16, y + 1.8], [0.07, y + 2], [0.2, y + 2.16], [0.05, y + 2.35], [0.12, y + 2.5], [0.03, y + 2.65]], 20);
  for (const [n, R, h, f] of [[12, 1.02, 1.36, 0], [10, 0.66, 1.72, 0.3]]) for (let i = 0; i < n; i++) {
    const t = f + (i / n) * T2, d = [Math.cos(t), Math.sin(t)], w = (r, q) => [c[0] + d[0] * r, c[1] + d[1] * r, y + q]; let e = w(0.12, h + 0.1); for (let j = 1; j <= 7; j++) { const k = j / 7, z = w(0.12 + (R - 0.12) * k, h + 0.1 - 0.2 * Math.sin(k * 3.1416) + 0.02 * k); cubuk(S, "icFmKris", e, z, 0.016, B, 5); e = z; }
    const z = w(R, 0).slice(0, 2), q = y + h; S.torna("icFmKris", z, [[0.02, q + 0.04], [0.1, q + 0.12], [0.085, q + 0.13], [0.03, q + 0.14]], 12); S.torna("icFmFanus", z, [[0.045, q + 0.14], [0.07, q + 0.22], [0.056, q + 0.36], [0.062, q + 0.5], [0.095, q + 0.58]], 12); S.torna("icFmIsil", z, [[0.012, q + 0.14], [0.018, q + 0.3], [0.024, q + 0.36], [0.003, q + 0.44]], 6);
    for (let j = 0; j < 5; j++) { const a = (j / 5) * T2; S.b("icFmKris").geo(dam.clone(), new THREE.Matrix4().makeScale(0.013, 0.05, 0.013).setPosition(z[0] + 0.09 * Math.cos(a), q + 0.05, -(z[1] + 0.09 * Math.sin(a)))); } S.b("icFmKris").geo(dam.clone(), new THREE.Matrix4().makeScale(0.024, 0.075, 0.024).setPosition(z[0], q - 0.12, -z[1]));
  }
}

// Kavuk üstüne çapraz sarılmış beyaz sarık
export function fmSarik(S, c, y, u) {
  const g = new THREE.SphereGeometry(1, 72, 46), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const X = P.getX(i), Y = P.getY(i), Z = P.getZ(i), lat = Math.asin(Math.max(-1, Math.min(1, Y))), on = Z > 0 ? 1 : -1, f = lat * 9.5 + on * X * 4.6, k = Math.min(1, (1 - Math.abs(Y)) * 5), s = 1 + 0.075 * k * (Math.abs(Math.sin(f * 1.0)) - 0.5) * 2, b = 1 + 0.1 * (1 - Y * Y); P.setXYZ(i, X * s * 0.36 * b, Y * 0.33 * s, Z * s * 0.36 * b); } g.computeVertexNormals();
  S.b("icFmSarik").geo(g, new THREE.Matrix4().makeRotationY(Math.atan2(u[1], u[0])).multiply(new THREE.Matrix4().makeRotationZ(0.1)).setPosition(c[0], y + 0.27, -c[1]), B, 1);
}

// Baş ucundaki iri şamdan ve mum
export function fmSamdan(S, c, y) {
  S.kutu("icFmMermer", c, [1, 0], y, 0.42, 0.42, 0.08); S.torna("icFmMetal", c, [[0.19, y + 0.08], [0.2, y + 0.11], [0.12, y + 0.17], [0.06, y + 0.24], [0.045, y + 0.38], [0.085, y + 0.46], [0.045, y + 0.55], [0.04, y + 0.85], [0.075, y + 0.95], [0.05, y + 1.02], [0.045, y + 1.22], [0.09, y + 1.32], [0.11, y + 1.36], [0.1, y + 1.39]], 24); S.torna("icFmMum", c, [[0.078, y + 1.38], [0.068, y + 2.36], [0.01, y + 2.38]], 16);
}

// Ortadan ayrılıp yanlara bağlanan kadife perde, altın saçaklı kenar
export function fmPerde(S, F) {
  const Y1 = 3.62, YB = 1.12, Y0 = 0.05, K = 12, J = 12, ic = (y) => (y > YB ? 0.02 + 0.66 * ((Y1 - y) / (Y1 - YB)) ** 0.85 : 0.68 - 0.1 * Math.min(1, (YB - y) / 0.5)), ds = (y) => (y > YB ? 1.24 - 0.2 * Math.max(0, 1 - (y - YB) / 1.3) ** 1.5 : 1.04 + 0.16 * Math.min(1, (YB - y) / 0.6)), yy = (k) => Y1 - ((Y1 - Y0) * k) / K;
  for (const e of [-1, 1]) {
    const nk = (k, j) => { const y = yy(k), a = ic(y), b = ds(y), s = j / J, dar = Math.max(0, 1 - Math.abs(y - YB) / 0.8); return F.V(e * (a + (b - a) * s), y, 0.15 + (0.045 - 0.02 * dar) * Math.sin(s * 21 + 0.6 * Math.sin(k * 0.7)) + 0.05 * dar); };
    for (let k = 0; k < K; k++) { for (let j = 0; j < J; j++) S.b("icFmPerde").dort(nk(k + 1, j), nk(k + 1, j + 1), nk(k, j + 1), nk(k, j), [j / J, 1 - (k + 1) / K, (j + 1) / J, 1 - (k + 1) / K, (j + 1) / J, 1 - k / K, j / J, 1 - k / K]); const p = nk(k, 0), q = nk(k + 1, 0); cubuk(S, "icFmYaldiz", p, q, 0.022, B, 6); }
    cubuk(S, "icFmYaldiz", F.V(e * 0.62, YB + 0.02, 0.23), F.V(e * 1.12, YB + 0.22, 0.17), 0.022, B, 6); const p = F.V(e * 0.66, YB, 0.24); S.torna("icFmYaldiz", p.slice(0, 2), [[0.01, p[2] - 0.42], [0.045, p[2] - 0.4], [0.03, p[2] - 0.16], [0.045, p[2] - 0.08], [0.01, p[2]]], 10); for (let i = 0; i < 9; i++) cubuk(S, "icFmYaldiz", F.V(e * (0.62 + i * 0.07), 0.05, 0.2), F.V(e * (0.62 + i * 0.07), 0.14, 0.18), 0.016, B, 4);
  }
  cubuk(S, "icFmYaldiz", F.V(-1.42, 3.7, 0.2), F.V(1.42, 3.7, 0.2), 0.035, B, 8); F.kutu("icFmYaldiz", 0, 3.74, 0.1, 2.7, 0.07, 0.16); for (let i = 0; i < 42; i++) cubuk(S, "icFmYaldiz", F.V(-1.24 + i * 0.0605, 3.52, 0.215), F.V(-1.24 + i * 0.0605, 3.66, 0.215), 0.013, renk(i % 2 ? "#c79a4a" : "#8c6428"), 4);
}

// Mermer kapı çerçevesi ve yaldızlı barok tepelik
export function fmKapi(S, F, yay) {
  const mr = renk("#cdbfb4"), ko = renk("#d9cdc2"), k = (x, y, z, L, H, K, c = mr) => F.kutu("icFmMermer", x, y, z, L, H, K, c);
  F.sek("icFmMermer", sekilN([[-1.12, 0], [1.12, 0], [1.12, 3.75], [-1.12, 3.75]], [yay(1.42, 0.001, 3.1).slice().reverse()]), 0.0, 0.07, mr); F.serit("icFmMermer", yay(1.42, 0, 3.1).slice(1), -0.17, 0.09, { kapali: false, r: ko }); F.sek("icFmMermer", sekilN([[-0.13, 3.02], [0.13, 3.02], [0.2, 3.42], [-0.2, 3.42]]), 0.06, 0.08, ko);
  for (const e of [-1, 1]) { k(e * 1.38, 0, 0.13, 0.62, 0.16, 0.36); k(e * 1.38, 0.16, 0.12, 0.54, 0.72, 0.3); k(e * 1.38, 0.88, 0.14, 0.62, 0.1, 0.38, ko); k(e * 1.38, 0.98, 0.12, 0.5, 0.12, 0.3); k(e * 1.38, 1.1, 0.1, 0.42, 2.36, 0.24, ko); k(e * 1.38, 3.46, 0.12, 0.5, 0.1, 0.3); k(e * 1.38, 3.56, 0.13, 0.58, 0.12, 0.36, ko); k(e * 1.38, 3.68, 0.11, 0.46, 0.3, 0.28); k(e * 1.38, 3.98, 0.14, 0.62, 0.12, 0.4, ko); for (let i = 0; i < 12; i++) { const a = (i / 12) * 4.4, b = ((i + 1) / 12) * 4.4, n = (t) => F.V(e * (1.42 + 0.2 * (1 - t * 0.17) * Math.cos(t)), 4.3 + 0.2 * (1 - t * 0.17) * Math.sin(t), 0.2); cubuk(S, "icFmYaldiz", n(a), n(b), 0.045, B, 7); } }
  k(0, 3.72, 0.1, 2.4, 0.14, 0.22, ko); const h = [[1.2, 3.86], [1.22, 4.42], [1.1, 4.62], [0.96, 4.72], [0.9, 4.95], [0.78, 5.24], [0.58, 5.5], [0.3, 5.66], [0.16, 5.8], [0.12, 6.02], [0, 6.12]], s = [...h, ...h.slice(0, -1).reverse().map(([a, b]) => [-a, b])];
  F.sek("icFmMermer", sekilN(s), 0.02, 0.13, renk("#cbb07a")); F.serit("icFmYaldiz", s, 0.05, 0.165, { kapali: true }); for (let i = 1; i < h.length; i++) for (const e of [-1, 1]) cubuk(S, "icFmYaldiz", F.V(e * h[i - 1][0], h[i - 1][1], 0.15), F.V(e * h[i][0], h[i][1], 0.15), 0.038, B, 7);
  F.dik("icFmAyet", -1.06, 1.06, 3.99, 4.43, 0.17); const l = Array.from({ length: 21 }, (_, i) => { const t = (i / 20) * Math.PI; return [0.8 * Math.cos(t), 4.58 + 0.86 * Math.sin(t) ** 0.9]; }); F.pano("icFmLevha", sekilN(l), 0.17); F.serit("icFmYaldiz", l, 0.03, 0.18, { kapali: true });
  const p = F.at(0, 0.09), g = F.g; S.torna("icFmYaldiz", p, [[0.05, g + 6.08], [0.09, g + 6.2], [0.04, g + 6.32], [0.06, g + 6.42], [0.01, g + 6.62]], 12);
}
