// Sarı Saltuk Türbesi'nin içi: sekizgen beyaz oda, kubbe, köşe taşları, yeşil örtülü sanduka (2014 ve 2024 fotoğraflarına göre)
import { gunlu, yerLeke } from "./bulut-c-ic.js";
import * as THREE from "three";
import { renk, B } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { kemerN } from "./bursa-ortak.js";
import { ag, duzM } from "./uc-kumbetler-orgu.js";
import { cokGur } from "./halime-hatun-doga.js";
import { SD, BZ, bz, yuzAci } from "./sari-saltuk-diyarbakir.js";

const PI = Math.PI, kar = (c, k) => c.map((v) => v * k), BYZ = renk("#c2dad6"), YSL = renk("#2f9a55");
export function sdIc(S, o) {
  const { C, IA, A, KAT, FI } = SD, { G } = o, r = rasgele(1602), t8 = Math.tan(PI / 8), h2 = IA * t8, w = (x, y, h) => [C[0] + x, C[1] + y, G + KAT + h], HU = 2.95;
  const FA = (FI * PI) / 180, kose = (k, q) => { const a = FA + ((k + 0.5) * PI) / 4; return [(q / Math.cos(PI / 8)) * Math.cos(a), (q / Math.cos(PI / 8)) * Math.sin(a)]; };
  // döşeme halısı
  for (let k = 0; k < 8; k++) { const a = kose(k - 1, IA), b = kose(k, IA); S.b("icSdHali").dort(w(0, 0, 0), w(...a, 0), w(...b, 0), w(0, 0, 0), [0, 0, a[0] / 1.6, a[1] / 1.6, b[0] / 1.6, b[1] / 1.6, 0, 0], B); }
  for (let k = 0; k < 8; k++) {
    const D = duzM(C, yuzAci(k), IA, G + KAT), M = (u, h, d = 0) => D(-u, h, -d), kapi = k === 2, acik = k % 2 === 0, W = kapi ? 0.56 : 0.5, y0 = kapi ? 0 : 0.5, y1 = kapi ? 1.55 : 1.72, KH = kapi ? 0.55 : 0, P = (u0, u1, a, b, c) => { const n = Math.max(1, Math.round((u1 - u0) / 0.3)), m = Math.max(1, Math.round((b - a) / 0.3)); ag(S.b("icSdSiva"), (i, j) => M(u0 + ((u1 - u0) * i) / n, a + ((b - a) * j) / m), n, m, (i, j) => { const u = u0 + ((u1 - u0) * i) / n, h = a + ((b - a) * j) / m, g = cokGur(u * 0.9 + k * 5, h * 0.9, 3); return kar(c || BYZ, 0.9 + 0.12 * g - (h < 0.5 ? 0.1 * (1 - h / 0.5) * g : 0)); }, (i, j) => [i * 0.07, j * 0.07]); };
    if (!acik) P(-h2, h2, 0, HU); else {
      P(-h2, -W, 0, HU); P(W, h2, 0, HU); if (!kapi) { P(-W, W, 0, y0); P(-W, W, y1, HU); } else { const L = kemerN(W, KH, y1, 20); for (let i = 0; i < 20; i++) S.b("icSdSiva").dort(M(...L[i]), M(...L[i + 1]), M(L[i + 1][0], HU), M(L[i][0], HU), [L[i][0] / 4, 0, L[i + 1][0] / 4, 0, L[i + 1][0] / 4, 0.3, L[i][0] / 4, 0.3], kar(BYZ, 0.95)); }
      // taş söveler ve derin yuva
      const dr = -(A - 0.3 - IA) + 0.02, yn = (s) => (u, h, d = 0) => { const z = s < 0 ? -u : dr + u, p = M(s * W, h, z), q = M(s * W - s, h, z); return [p[0] + (q[0] - p[0]) * d, p[1] + (q[1] - p[1]) * d, p[2]]; }; for (const s of [-1, 1]) { bz(S, yn(s), y0, y1, () => [0, -dr], { r, sira: 0.32, en: [0.3, 0.45], ad: "icSdTas", ton: 0.95 }); }
      if (kapi) { const L = kemerN(W, KH, y1, 9), E = kemerN(W + 0.24, KH + 0.24, y1, 9); for (let i = 0; i < 9; i++) { const c = kar(BZ[i % 6], 0.9 + r() * 0.25), m = (a, b, t) => a.map((v, z) => v + (b[z] - v) * t); S.b("icSdTas").dort(M(...m(L[i], L[i + 1], 0.05), 0.012), M(...m(L[i], L[i + 1], 0.95), 0.012), M(...m(E[i], E[i + 1], 0.95), 0.012), M(...m(E[i], E[i + 1], 0.05), 0.012), [i * 0.1, 0, i * 0.1 + 0.08, 0, i * 0.1 + 0.08, 0.06, i * 0.1, 0.06], c); S.b("icSdTas").dort(M(...L[i], 0.012), M(...L[i + 1], 0.012), M(...L[i + 1], dr), M(...L[i], dr), [i * 0.1, 0, i * 0.1 + 0.08, 0, i * 0.1 + 0.08, 0.15, i * 0.1, 0.15], kar(c, 0.75)); } for (const s of [-1, 1]) bz(S, (u, h, d = 0) => M(s * (W + u), h, 0.012 + d), 0, y1, () => [0, 0.24], { r, sira: 0.31, ad: "icSdTas" }); for (const [a, b, c, d] of [[-W, -0.47, 0, y1 + KH], [0.47, W, 0, y1 + KH], [-0.47, 0.47, 1.84, y1 + KH]]) S.b("icSdSiva").dort(M(a, c, dr), M(b, c, dr), M(b, d, dr), M(a, d, dr), [0, 0, 0.1, 0, 0.1, 0.3, 0, 0.3], kar(BYZ, 0.8)); S.b("icSdTas").dort(M(-W, 0.002, 0), M(W, 0.002, 0), M(W, 0.002, dr), M(-W, 0.002, dr), [0, 0, 0.3, 0, 0.3, 0.2, 0, 0.2], kar(BZ[2], 1.1)); }
      else { for (const [a, b, c, d] of [[-W - 0.14, W + 0.14, y1, y1 + 0.2], [-W - 0.12, -W, y0, y1], [W, W + 0.12, y0, y1]]) o.kutuM("icSdTas", (u, h, e) => M(u, h, e), a, b, c, d, -0.02, 0.014, kar(BZ[(k + 2) % 6], 1)); for (const [h, k2] of [[y0, 1.1], [y1, 0.6]]) S.b("icSdTas").dort(M(-W, h, 0), M(W, h, 0), M(W, h, dr), M(-W, h, dr), [0, 0, 0.3, 0, 0.3, 0.2, 0, 0.2], kar(BZ[2], k2)); }
    }
    // köşede sıvadan taşan taş bingi
    { const p = kose(k, IA - 0.05), q = [Math.cos(FA + ((k + 0.5) * PI) / 4), Math.sin(FA + ((k + 0.5) * PI) / 4)]; S.kutu("icSdTas", [C[0] + p[0], C[1] + p[1]], [-q[1], q[0]], G + KAT + HU - 0.13, 0.34, 0.22, 0.24, renk("#8d867b"), 0.7); }
  }
  // sekizgenden daireye yumuşayan geçiş ve sade kubbe
  const N = 96, K8 = (t) => { const k = PI / 4, f = ((((t - FA + k / 2) % k) + k) % k) - k / 2; return IA / Math.cos(f); };
  ag(S.b("icSdSiva"), (i, j) => { const t = -(i / N) * 2 * PI, f = j / 30, h = HU + 2.85 * Math.sin(f * PI * 0.5), q0 = K8(t), b = Math.min(1, f * 4), q = (q0 + (IA * 1.01 - q0) * b * b * (3 - 2 * b)) * Math.cos(f * PI * 0.5); return w(q * Math.cos(t), q * Math.sin(t), h); }, N, 30, (i, j) => { const g = cokGur(Math.cos((i / N) * 2 * PI) * 2 + 5, Math.sin((i / N) * 2 * PI) * 2 + j * 0.12, 4); return kar(BYZ, 0.82 + 0.22 * g); }, (i, j) => [i / 16, j / 16]);
  sanduka(); esya();

  function sanduka() { // yüksek sanduka: örtü omuzlarda köşeli iner, baş ucu batıda
    const a0 = -1.35, a1 = 1.35, P = [[-0.72, 0.02], [-0.66, 0.6], [-0.58, 1.1], [-0.5, 1.4], [-0.44, 1.46], [-0.2, 1.52], [0, 1.54], [0.2, 1.52], [0.44, 1.46], [0.5, 1.4], [0.58, 1.1], [0.66, 0.6], [0.72, 0.02]], m = 12, n = 44, Y = S.b("icSdKumas"), kv = (i, j) => { const e = Math.max(0, Math.abs(j - 6) - 3) / 3; return (Math.sin(i * 0.8 + 1) * 0.02 + Math.sin(i * 0.31) * 0.025) * e; };
    ag(Y, (i, j) => { const [y, h] = P[j], x = a0 + ((a1 - a0) * i) / n; return w(x, y * (1 + 0.04 * (i / n)) + Math.sign(y) * kv(i, j), h); }, n, m, (i, j) => kar(YSL, 0.8 + 0.25 * Math.abs(Math.sin(i * 0.4 + j * 0.3)) + 4 * Math.max(0, kv(i, j))), (i, j) => [i * 0.05, j * 0.05]);
    for (const [x, e] of [[a0, -1], [a1, 1]]) { const mm = 14, k2 = 14; ag(Y, (i, j) => { const t = i / mm, v = j / k2, h = 1.5 * v, hw = ((q) => { let z = m; while (z > 7 && P[z - 1][1] < q) z--; const [u1, g1] = P[z], [u0, g0] = P[z - 1]; return u0 + ((u1 - u0) * (q - g0)) / (g1 - g0 || 1); })(Math.max(0.021, Math.min(1.519, h))) + 0.03, y = -hw + 2 * hw * t, kr = Math.abs(t - 0.5) * 2, g = 0.03 * Math.sin((t - 0.5) * 9 * (1.6 - v)) * (1 - v * 0.6) + 0.05 * (1 - v) * (1 - kr * kr); return w(x + e * (0.02 + g), y * (e > 0 ? 1.04 : 1), h + (v >= 1 ? 0.03 * (1 - kr) : 0)); }, mm, k2, (i, j) => kar(YSL, 0.72 + 0.34 * Math.abs(Math.sin(i * 0.75 + j * 0.14 * (i > 7 ? 1 : -1)))), (i, j) => [i * 0.05, j * 0.05]); }
    // sarılı yüksek sarık
    const bx = a0 + 0.3; ag(Y, (i, j) => { const t = (i / 28) * 2 * PI, v = j / 36, q = (0.2 + 0.035 * Math.sin(v * PI) + 0.004 * Math.sin(v * 41 + t * 2.0 + Math.sin(t * 3)) + 0.004 * Math.sin(v * 23 - t * 3)) * (j === 36 ? 0.02 : 1) * (v > 0.9 ? 0.93 : 1), dz = 0.03 * Math.sin(t + v * 5); return w(bx + q * Math.cos(t) * 0.95, q * Math.sin(t), 1.48 + 0.6 * v + dz * v); }, 28, 36, (i, j) => kar(renk("#3a9d66"), 0.8 + 0.28 * Math.abs(Math.sin(j * 1.3 + (i / 28) * 12))), (i, j) => [i * 0.05, j * 0.05]); ag(Y, (i, j) => { const t = (i / 28) * 2 * PI, f = (j / 8) * 2 * PI, q = 0.235 + 0.06 * Math.cos(f); return w(bx + q * Math.cos(t), q * Math.sin(t) * 1.1, 1.515 + 0.055 * Math.sin(f) + 0.02 * Math.sin(t * 2)); }, 28, 8, (i, j) => kar(renk("#3a9d66"), 0.75 + 0.3 * Math.abs(Math.sin(i * 0.5 + j))), (i, j) => [i * 0.05, j * 0.05]);
    // sarığa asılı tespihler
    const rk = ["#9a5f34", "#d9cdb4", "#b98a3f", "#2766c4", "#e6dcc8", "#6d4326", "#c7a067", "#2a1c18"].map(renk), O = new THREE.SphereGeometry(1, 6, 5); for (let k = 0; k < 13; k++) { const u = -0.17 + (k / 12) * 0.34, l = 0.45 + r() * 0.55, q = 0.0095 + r() * 0.005, c = rk[k % 8], n2 = Math.round((2 * l) / (q * 2.3)), g = 0.022 + r() * 0.03; for (let i = 0; i < n2; i++) { const t = i / n2, d = 1 - Math.abs(t - 0.5) * 2, y = u + (t < 0.5 ? -g : g) * Math.min(1, d * 5) * (d > 0.93 ? (1 - d) / 0.07 : 1), h = 1.56 - d * l, dx = -(h > 1.42 ? 0.23 - 0.29 : -0.0); void dx; S.b("icSdDuz").geo(O, new THREE.Matrix4().makeScale(q, q, q).setPosition(...(([X, Yy, H]) => [X, H, -Yy])(w(h > 1.46 ? a0 - 0.085 + ((h - 1.46) / 0.1) * 0.08 : a0 - 0.085 - (k % 3) * 0.012 - 0.06 * (1 - h / 1.5), y, h))), c); } }
  }
  function esya() {
    const Ya = S.b("icSdSeccade"), sc = (x, y, a) => { const e = [Math.cos(a), Math.sin(a)], n = [-e[1], e[0]], p = (u, v) => w(x + e[0] * u + n[0] * v, y + e[1] * u + n[1] * v, 0.012); Ya.dort(p(-0.55, 0.33), p(-0.55, -0.33), p(0.55, -0.33), p(0.55, 0.33), [0, 0, 1, 0, 1, 1, 0, 1], B); }; sc(-0.2, 1.75, -1.57); sc(0.75, 1.75, -1.57);
    // dürülü halılar (kuzeydoğu köşesi), kalorifer yerine katlı seccadeler, asma lamba
    for (const [x, y, q, H, c, e] of [[2.45, 1.05, 0.11, 1.9, "#8c7f6d", 0.1], [2.25, 1.35, 0.15, 2.0, "#3a4148", 0.06], [1.95, 1.62, 0.1, 1.85, "#a3876a", 0.16]]) cubuk(S, "icSdDuz", w(x - e * 2, y - e, 0), w(x, y, H), q, renk(c), 18);
    S.kutu("icSdDuz", [C[0] + 1.35, C[1] - 2.25], [0.7, 0.7], G + KAT, 0.75, 0.32, 0.62, renk("#d9d7d0"), 0.8); S.kutu("icSdDuz", [C[0] + 1.35, C[1] - 2.25], [0.7, 0.7], G + KAT + 0.62, 0.7, 0.36, 0.07, renk("#2b5f86"), 0.8); S.kutu("icSdDuz", [C[0] + 1.33, C[1] - 2.23], [0.7, 0.7], G + KAT + 0.69, 0.66, 0.34, 0.06, renk("#8a2f3e"), 0.8);
    cubuk(S, "icSdDuz", w(-0.1, 0.55, 2.75), w(-0.1, 0.55, 5.7), 0.008, renk("#4a4038"), 5); S.torna("icSdDuz", [C[0] - 0.1, C[1] + 0.55], [[0.02, G + KAT + 2.78], [0.045, G + KAT + 2.72], [0.03, G + KAT + 2.6], [0.05, G + KAT + 2.55], [0.17, G + KAT + 2.51], [0.17, G + KAT + 2.48]], 22, renk("#eceae4")); S.torna("icSdIsik", [C[0] - 0.1, C[1] + 0.55], [[0.16, G + KAT + 2.485], [0.13, G + KAT + 2.45], [0.03, G + KAT + 2.44], [0.001, G + KAT + 2.44]], 22, B);
    S.kutu("icSdAhsap", [C[0] - 1.9, C[1] - 2.2], [0.72, -0.69], G + KAT, 0.5, 0.36, 0.72, renk("#6b4428"), 0.8);
  }
}

export function sdCanli(o, S, K, sahne) {
  const M = o.icMalzeme(), C = SD.C, P = (x, y, h) => [C[0] + x, o.G + h, -(C[1] + y)], isik = new THREE.SpotLight("#fbf3e4", 0, 12, 1.25, 0.9, 1.3); isik.position.set(...P(-0.9, 0.9, 4.7)); isik.target.position.set(...P(0, -0.1, 0)); isik.castShadow = true; isik.shadow.mapSize.set(1024, 1024); isik.shadow.camera.near = 0.2; isik.shadow.camera.far = 9; isik.shadow.bias = -0.0015; isik.shadow.normalBias = 0.02; isik.shadow.radius = 4; K.add(isik, isik.target);
  const L = [["#eef4f2", -0.1, 0.55, 2.75, 1.9, 9], ["#e4f0f0", 0.4, -1.2, 4.3, 1.2, 8], ["#f4efe6", -2.0, -0.3, 2.3, 1.0, 6]].map(([c, x, y, h, k, m]) => { const l = new THREE.PointLight(c, 0, m, 1.35); l.position.set(...P(x, y, h)); l.userData.k = k; K.add(l); return l; });
  return gunlu({
    isik, dolgu: L[0], icerde(x, y, h) { const p = x - C[0], q = y - C[1], on = p * o.N[0] + q * o.N[1], yan = -p * o.N[1] + q * o.N[0]; return h < o.G + 5.9 && (Math.hypot(p, q) < 3.05 || (Math.abs(yan) < 0.55 && on > 2 && on < 3.4)); },
    zaman(z) { const e = z.gece > 0.7 ? 0.8 : z.gece > 0.1 ? 0.92 : 1; isik.userData.g = 4.6 * e; for (const l of L) l.userData.g = l.userData.k * e; },
    yak(a) { isik.intensity = a ? isik.userData.g ?? 5 : 0; for (const l of L) l.intensity = a ? l.userData.g ?? l.userData.k : 0; },
    ortam() { const rt = (this.rt ||= new THREE.WebGLCubeRenderTarget(128, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter })), kam = (this.kam ||= new THREE.CubeCamera(0.12, 60, rt)); kam.position.set(...P(-1.9, 1.2, 2)); sahne.s.add(kam); const Q = Object.entries(M).filter(([a, m]) => a.startsWith("ic") && m.isMaterial).map((q) => q[1]); for (let i = 0; i < 2; i++) { kam.update(sahne.g, sahne.s); const p = sahne.pm.fromCubemap(rt.texture); for (const q of Q) { q.envMap = p.texture; q.envMapIntensity = i ? 0.55 : 0.8; q.needsUpdate = !this.pm1; } this.pm0?.dispose(); this.pm0 = p; } this.pm1 = true; sahne.s.remove(kam); }
  }, K, null, { sahne, cevre: 0.34 });
}
