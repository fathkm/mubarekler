// Tillo türbelerinin iç mekân araçları: oda duvarları, pencere, oyma ceviz sanduka ve ışık.
import * as THREE from "three";
import { renk, B, uz } from "./yapi.js";
import { yuz, sekilN, dortN } from "./bursa-ortak.js";
import { tilloMalzeme, kar } from "./tillo-doku.js";

const CV = renk("#4b3526"), CK = renk("#352417");
// Odanın duvarları içeriden. K: (a,b) → sahne; p saat yönünün tersine; del: [{c:[a,b], kenar, n:(x)=>noktalar, der, mal}]
export function odaDuvar(S, K, g, p, z0, z1, { ad = "icSiva", r = B, del = [], atla = [] } = {}) {
  return p.map((q, i) => { const s = p[(i + 1) % p.length], A = K(...s), Z = K(...q), F = yuz(S, A, Z, g); F.px = (c) => { const m = K(...c); return (m[0] - (A[0] + Z[0]) / 2) * F.d[0] + (m[1] - (A[1] + Z[1]) / 2) * F.d[1]; }; if (atla.includes(i)) return F;
    const D = del.filter((d) => d.kenar === i).map((d) => ({ ...d, N: d.n(F.px(d.c)) })); const ust = typeof z1 === "function" ? z1(i, F) : z1; F.yuzey(ad, sekilN(Array.isArray(ust) ? [[-F.l / 2, z0], [F.l / 2, z0], ...ust] : dortN(-F.l / 2, F.l / 2, z0, ust), D.map((d) => d.N)), 0, 0.5, r);
    for (const d of D) if (d.arka) { const [W, y, H] = d.arka, x = F.px(d.c); F.yuzey(d.ad || ad, sekilN(d.N, [dortN(x - W / 2, x + W / 2, y, y + H)]), -(d.der || 0.45), 0.5, d.r || r); }
    for (const d of D) d.N.forEach((a, k) => { const b = d.N[(k + 1) % d.N.length]; S.b(d.ad || ad).dort(F.V(...a, 0), F.V(...b, 0), F.V(...b, -(d.der || 0.45)), F.V(...a, -(d.der || 0.45)), [0, 0, 1, 0, 1, 0.3, 0, 0.3], d.r || r); }); return F; });
}
// Ahşap çerçeveli, parmaklıklı pencere; odanın içinden (F içe bakar), z geriye
export function icPencere(S, F, x, W, y, H, z, ahs = CV, par = renk("#9aa3a3")) {
  F.dik("icGun", x - W / 2, x + W / 2, y, y + H, z - 0.05); const q = (X, Y, w, h, d = 0.07, zz = z) => F.kutu("icCeviz", X, Y, zz, w, h, d, ahs); for (const s of [-1, 1]) q(x + s * (W / 2 - 0.04), y, 0.08, H); q(x, y, W, 0.08); q(x, y + H - 0.08, W, 0.08); q(x, y, 0.09, H); q(x, y + H * 0.7, W, 0.07); for (const s of [-1, 1]) q(x + (s * W) / 4, y + H * 0.35, W / 2, 0.03, 0.04);
  const n = Math.max(3, Math.round(W / 0.17)), m = Math.max(3, Math.round(H / 0.2)); for (let i = 1; i < n; i++) F.kutu("icMetal", x - W / 2 + (i * W) / n, y, z - 0.035, 0.016, H, 0.012, par); for (let j = 1; j < m; j++) F.kutu("icMetal", x, y + (j * H) / m, z - 0.035, W, 0.016, 0.012, par);
}
// Pahlı köşeli levha: F yüzünde
export function levhaP(F, ad, x, y, W, H, z = 0.02) { F.kutu("icCeviz", x, y, z / 2, W, H, z, CK); F.dik(ad, x - W / 2 + 0.01, x + W / 2 - 0.01, y + 0.01, y + H - 0.01, z + 0.006); }
/* Oyma ceviz sanduka. m: ortası, d: baştan ayağa birim yön, y: döşeme; baş -d ucundadır */
export function cevizSanduka(S, m, d, y, { L = 2.2, W = 0.8, H = 1.2, ka = 0.42, lev = "icL0", tepe = 0.72, kaide2 = 0, sol = 0 } = {}) {
  const n = [-d[1], d[0]], P = (s, q, h) => [m[0] + d[0] * s + n[0] * q, m[1] + d[1] * s + n[1] * q, y + h], halka = (l, w, h) => [P(-l, -w, h), P(l, -w, h), P(l, w, h), P(-l, w, h)], l2 = L / 2, w2 = W / 2;
  const kus = (ad, a, b, oran, r = B) => { for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, U = uz(a[i], a[j]), h = Math.hypot(uz(a[i], b[i]) * 0.7, b[i][2] - a[i][2]), k = oran ? Math.max(1, Math.round(U / (h * oran))) : U; S.b(ad).dort(a[i], a[j], b[j], b[i], [0, 0, k, 0, k, 1, 0, 1], r); } };
  let h = 0, e = 0.13; const bant = (dh, e0, e1, ad, or, r) => { kus(ad, halka(l2 + e0, w2 + e0, h), halka(l2 + e1, w2 + e1, h + dh), or, r); h += dh; };
  const sedef = () => { bant(0.02, e, e, "icCeviz", 0, CK); bant(0.032, e, e, "icSedef", 8); bant(0.02, e, e - 0.012, "icCeviz", 0, CK); e -= 0.012; };
  if (kaide2) { bant(0.05, 0.25, 0.25, "icCeviz", 0, CV); bant(kaide2, 0.21, 0.18, "icOymaD", 1); sedef(); }
  bant(0.04, e + 0.02, e + 0.02, "icCeviz", 0, CV); bant(0.03, e + 0.02, e, "icCeviz", 0, CK); bant(ka - 0.16, e, 0.03, "icOymaD", 1); e = 0.05; sedef(); const yB = H - h - 0.1; bant(0, e, -0.02, "icCeviz", 0, CK); bant(yB, -0.02, 0.035, "icOyma", 1.12); e = 0.06; bant(0.02, 0.03, 0.06, "icCeviz", 0, CV); sedef(); bant(0.03, 0.05, 0.075, "icCeviz", 0, CV);
  // beşik kapak
  const T = H + W * tepe, le = l2 + 0.05, we = w2 + 0.05, V2 = (s, q, z) => P(s, q, z), vk = 1.42, k = Math.max(1, Math.round((2 * le * vk) / (Math.hypot(we, T - H) * 1.05))); h = H;
  for (const s of [-1, 1]) { S.b("icOyma").dort(V2(-le * s, -we * s, H), V2(le * s, -we * s, H), V2(le * s, 0, T), V2(-le * s, 0, T), [0, 0, k, 0, k, vk, 0, vk]); S.b("icOyma").dort(V2(le * s, -we * s, H), V2(le * s, we * s, H), V2(le * s, 0, T), V2(le * s, 0, T), [-0.45, 0.02, 1.45, 0.02, 0.5, 1.45, 0.5, 1.45]);
    const cu = (a, b, q) => { const D = [0, 1, 2].map((i) => (a[i] + b[i]) / 2), l = Math.hypot(...a.map((x, i) => x - b[i])), dx = new THREE.Vector3(b[0] - a[0], b[2] - a[2], -(b[1] - a[1])).normalize(), M = new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), dx)).setPosition(D[0], D[2], -D[1]); S.b("icCeviz").geo(new THREE.BoxGeometry(l, q, q), M, CV, 1); };
    cu(V2(-le, s * we, H + 0.01), V2(le, s * we, H + 0.01), 0.06); cu(V2(s * le, -we, H + 0.01), V2(s * le, we, H + 0.01), 0.06); for (const q of [-1, 1]) cu(V2(s * le, q * we, H), V2(s * le, 0, T), 0.05); if (s > 0) cu(V2(-le, 0, T + 0.01), V2(le, 0, T + 0.01), 0.06); }
  // baş tepeliği: sırtı saran yapraklı boğum, yazılı top, yapraklı tomurcuk. Sırt yönünde basıktır
  { const q = W / 0.8, C = P(-l2 + 0.12, 0, T), M = 48, dn = (ad, kes, N, der, r = B) => { const Y = S.b(ad), pr = []; for (let i = 1; i < kes.length; i++) for (let j = 0; j < 4; j++) { const a = kes[Math.max(0, i - 2)], b = kes[i - 1], c = kes[i], e2 = kes[Math.min(kes.length - 1, i + 1)], t = j / 4; pr.push([0, 1, 2].map((k2) => 0.5 * (2 * b[k2] + (c[k2] - a[k2]) * t + (2 * a[k2] - 5 * b[k2] + 4 * c[k2] - e2[k2]) * t * t + (3 * b[k2] - a[k2] - 3 * c[k2] + e2[k2]) * t ** 3))); } pr.push(kes.at(-1));
      const nk = (i, [R, z, f]) => { const t = (i / M) * 6.28319, g = 1 - der * (0.5 + 0.5 * Math.cos(t * N)), a = Math.cos(t) * R * q * g, b = Math.sin(t) * R * q * f * g; return [C[0] + n[0] * a - d[0] * b, C[1] + n[1] * a - d[1] * b, C[2] + z]; }, z0 = kes[0][1], dz = kes.at(-1)[1] - z0;
      for (let j = 1; j < pr.length; j++) for (let i = 0; i < M; i++) { const v0 = (pr[j - 1][1] - z0) / dz, v1 = (pr[j][1] - z0) / dz, u = N ? N / M : 1 / M; Y.dort(nk(i, pr[j - 1]), nk(i + 1, pr[j - 1]), nk(i + 1, pr[j]), nk(i, pr[j]), [i * u, v0, (i + 1) * u, v0, (i + 1) * u, v1, i * u, v1], r); } };
    dn("icTuy", [[0.07, -0.4, 0.7], [0.17, -0.33, 0.62], [0.232, -0.2, 0.6], [0.235, -0.06, 0.62], [0.18, 0.06, 0.68], [0.1, 0.13, 0.8]], 12, 0.07); dn("icCeviz", [[0.1, 0.12, 0.8], [0.115, 0.135, 0.8], [0.1, 0.15, 0.8], [0.115, 0.165, 0.8], [0.1, 0.18, 0.8]], 0, 0, CV);
    dn("icTop", [[0.1, 0.18, 0.8], [0.15, 0.23, 0.76], [0.184, 0.3, 0.74], [0.174, 0.37, 0.74], [0.125, 0.425, 0.78], [0.072, 0.45, 0.85]], 0, 0); dn("icCeviz", [[0.072, 0.45, 0.85], [0.088, 0.465, 0.85], [0.072, 0.48, 0.85]], 0, 0, CV);
    dn("icTuy", [[0.075, 0.48, 0.88], [0.122, 0.53, 0.88], [0.138, 0.6, 0.88], [0.116, 0.68, 0.88], [0.062, 0.735, 0.9], [0.004, 0.76, 1]], 8, 0.06); }
  // ad levhası: kapağın sağ (ya da sol) eğiminde, baş ucuna yakın
  for (const sg of sol ? [1] : [-1]) { const s0 = -l2 + 0.42, W2 = 0.44, eg = Math.hypot(we, T - H), a0 = 0.28, a1 = a0 + 0.27 / eg, nz = [we / eg, (T - H) / eg], pt = (s, t, o) => V2(s, sg * (we * (1 - t) + nz[1] * o), H + (T - H) * t + nz[0] * o), X = sg < 0 ? [s0, s0 + W2] : [s0 + W2, s0]; const ky = []; for (const [cx, cy, b0] of [[0, 0, 1], [1, 0, 2], [1, 1, 3], [0, 1, 0]]) for (let i = 0; i <= 5; i++) { const t = ((b0 - i / 5) * Math.PI) / 2; ky.push([cx + Math.cos(t) * 0.09, cy + Math.sin(t) * 0.16]); } const yp = ([a, b], o) => pt(X[0] + (X[1] - X[0]) * a, a0 + (a1 - a0) * b, o), Yl = S.b(lev); ky.forEach((a, i) => { const b = ky[(i + 1) % ky.length]; Yl.dort(yp([0.5, 0.5], 0.035), yp(a, 0.035), yp(b, 0.035), yp(b, 0.035), [0.5, 0.5, ...a, ...b, ...b]); S.b("icCeviz").dort(yp(a, 0), yp(b, 0), yp(b, 0.04), yp(a, 0.04), [0, 0, 1, 0, 1, 1, 0, 1], CK); }); }
  return T;
}
// Işık: lambalar L = [{p:[a,b,h], g, r, m, golge}], icerde(a,b,h) → doğru/yanlış, ort: yansıma noktası
export function tilloCanli(o, K, sahne, { L, icerde, ort, menzil }) {
  const M = tilloMalzeme(), w = ([a, b, h]) => { const q = o.K(a, b); return [q[0], o.g + h, -q[1]]; }, isik = [];
  for (const l of L) { let q; if (l.golge) { q = new THREE.SpotLight(l.r || "#fff1e0", 0, l.m || 16, 1.36, 0.8, 1.05); q.castShadow = true; q.shadow.mapSize.set(1024, 1024); q.shadow.camera.near = 0.4; q.shadow.camera.far = 11; q.shadow.bias = -0.0015; q.shadow.normalBias = 0.03; q.shadow.radius = 5; q.target.position.set(...w([l.p[0] + 0.01, l.p[1], l.p[2] - 3])); K.add(q.target); q.target.updateMatrixWorld(); } else q = new THREE.PointLight(l.r || "#fff4e6", 0, l.m || 9, 1.1); q.position.set(...w(l.p)); q.userData.k = q.userData.g = l.g; K.add(q); isik.push(q); }
  return {
    isik: isik[0], dolgu: isik[1], icerde(x, y, h) { return h > o.g - 0.8 && h < o.g + menzil && icerde(...o.ab(x, y), h - o.g); },
    zaman(z) { const n = z.gece > 0.7 ? 1.1 : 1, e = z.gece > 0.7 ? 0.03 : z.gece > 0.1 ? 0.4 : 1; for (const q of isik) q.userData.g = q.userData.k * n; M.icGun.emissiveIntensity = 1.1 * e; },
    yak(a) { for (const q of isik) q.intensity = a ? q.userData.g : 0; },
    ortam() { const rt = (this.rt ||= new THREE.WebGLCubeRenderTarget(256, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter })), kam = (this.kam ||= new THREE.CubeCamera(0.15, 80, rt)); kam.position.set(...w(ort)); sahne.s.add(kam); const Q = Object.entries(M).filter(([k]) => k.startsWith("ic")).map((q) => q[1]); for (let i = 0; i < 2; i++) { kam.update(sahne.g, sahne.s); const p = sahne.pm.fromCubemap(rt.texture); for (const q of Q) { q.envMap = p.texture; q.envMapIntensity = i ? 1 : 0.8; q.needsUpdate = !this.pm1; } this.pm0?.dispose(); this.pm0 = p; } this.pm1 = true; sahne.s.remove(kam); }
  };
}
