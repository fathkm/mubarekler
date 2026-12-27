// Halime Hatun Kümbeti'nin içi: üstte sade on iki kenarlı oda, altta tonozlu mezar odası. Commons fotoğraflarına göre.
import * as THREE from "three";
import { rasgele } from "./dokular.js";
import { isle } from "./foto.js";
import { PI2, yon, duzM, donelM, tasDuvar, profil, ag } from "./uc-kumbetler-orgu.js";
import { cubuk } from "./hudayi.js";
import { HL } from "./halime-hatun.js";
import { B, renk } from "./yapi.js";

const TAS = ["#c6b8a8", "#bfb0a0", "#ccbfb0", "#b9aa9a", "#c3b5a5"].map((c) => renk(c)), GRI = ["#aa9f92", "#9d9286", "#b4a99c", "#a3988b"].map((c) => renk(c)), DR = Math.PI / 180, kar = (c, k) => c.map((v) => v * k), T15 = Math.tan(15 * DR);
export function hlIcMalzeme(gz) {
  const Y = (o) => { const m = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.95, ...o }); m.onBeforeCompile = (h) => { h.fragmentShader = h.fragmentShader.replace("#include <lights_fragment_begin>", THREE.ShaderChunk.lights_fragment_begin.replace("#if ( NUM_HEMI_LIGHTS > 0 )", "#if 0")); }; return m; };
  return { icHlTas: isle(Y({ map: gz }), "tas", { uv: [4, 4], guc: 0.6, kabart: 0.9, doy: 0.08, buyut: 0.6 }), icHlDemir: Y({ color: "#241f1c", roughness: 0.6, metalness: 0.3 }) };
}
export function hlIc(S, o) {
  const { G, P } = o, { C, A0, AP, IC, KRIPT: KR, SU } = HL, Y = S.b("icHlTas"), r = rasgele(1336), ts = (k = 1, L = TAS) => kar(L[(r() * L.length) | 0], (1.02 + r() * 0.14) * k), w = IC * T15;
  /* Türbe odası */
  const H = [0.04, 0.42, 0.8, 1.18, 1.56, 1.94, 2.32, 2.7, 3.05], acik = (u) => 1.29 + 0.09 * Math.sqrt(Math.max(0, 1 - (u / 0.335) ** 2));
  for (let i = 0; i < 12; i++) {
    const F = duzM(C, A0 + i * 30 * DR, IC, G), M = (u, h, d = 0) => F(-u * (1 - d / IC), h, -d), ac = i % 3 === 0; tasDuvar(Y, M, H, () => [-w, w], { r, en: [0.35, 0.8], g: 0.002, gu: 0.002, dd: 0.008, delik: ac ? [{ u0: -0.335, u1: 0.335, alt: i ? 0.05 : -9, ust: acik }] : [], renk: () => ts(r() < 0.1 ? 0.85 : 1) });
    if (ac) for (let k = 0; k < 10; k++) { const a = -0.335 + k * 0.067, b = a + 0.067; Y.dort(M(a, acik(a)), M(b, acik(b)), M(b, 1.29, -0.12), M(a, 1.29, -0.12), [0, 0, 0.02, 0, 0.02, 0.03, 0, 0.03], ts(0.7)); }
    profil(Y, M, [[-w, 3.05], [w, 3.05]], [[0, 0, 0.7], [0.01, 0.03], [0.08, 0.05, 1.08], [0.1, 0.1, 1.1], [0.2, 0.12, 1.1], [0.21, 0.02, 1]], ts(1.1)); Y.dort(M(-w, 3.25, 0.1), M(w, 3.25, 0.1), M(w, 3.25, -0.05), M(-w, 3.25, -0.05), [0, 0, 0.3, 0, 0.3, 0.05, 0, 0.05], ts());
    // Köşede küçük yelpaze
    const a = A0 + (i * 30 + 15) * DR, n = yon(a), t = [-n[1], n[0]], q = IC / Math.cos(15 * DR), K = (u, h, d) => [C[0] + n[0] * (q - d) - t[0] * u, C[1] + n[1] * (q - d) - t[1] * u, G + h]; ag(Y, (e, j) => { const f = (e / 20) * Math.PI, s = 0.03 + 0.97 * (j / 5), y = s * (1 - 0.12 * Math.abs(Math.sin(f * 5)) * s); return K(0.19 * Math.cos(f) * y, 2.74 + 0.27 * Math.sin(f) * y, 0.015 + 0.1 * s ** 1.6 + Math.abs(0.19 * Math.cos(f) * y) * 0.27 + 0.015 * Math.abs(Math.cos(f * 5)) * Math.sin(Math.PI * s)); }, 20, 5, (e, j) => kar(TAS[2], 0.75 + 0.45 * Math.abs(Math.cos((e / 20) * Math.PI * 5)) * (j / 5)));
  }
  // Kubbe: içe bakan yarım yay, tepesinde anahtar taşı boşluğu
  { const R = 2.62, h0 = 3.24, HB = 2.35, n = 12, YAY = Array.from({ length: n + 1 }, (_, k) => { const t = (1 - k / n) * 1.52; return [R * Math.cos(t), h0 + HB * Math.sin(t)]; }), M = donelM(C, YAY, G), L = 11; tasDuvar(Y, M, Array.from({ length: L + 1 }, (_, k) => (M.boy * k) / L), () => [0, PI2], { don: "a", r, gu: 0.001, g: 0.003, dd: 0.01, en: (j) => { const q = Math.max(0.25, M.r((M.boy * (j + 0.5)) / L)); return [Math.min(1, 0.32 / q), Math.min(1.4, 0.6 / q)]; }, renk: () => ts(0.8, r() < 0.35 ? GRI : TAS) }); S.torna("icHlTas", C, [[2.95, G + 3.25], [R - 0.02, G + 3.25]], 48, TAS[1]); S.torna("icHlTas", C, [[0.16, G + h0 + HB - 0.02], [0.13, G + h0 + HB + 0.25], [0.001, G + h0 + HB + 0.26]], 14, kar(TAS[0], 0.25)); }
  // Döşeme
  { const tb = Array.from({ length: 12 }, (_, k) => { const n = yon(A0 + (-k * 30 + 15) * DR), q = IC / Math.cos(15 * DR); return [C[0] + n[0] * q, C[1] + n[1] * q]; }); Y.duz(tb, null, G + 0.03, kar(TAS[1], 0.5)); const q = 0.62, X = IC / Math.cos(15 * DR); for (let j = -5; j < 5; j++) { const y0 = j * q, y1 = y0 + q, en = (y) => { let x = X; const ic = (u) => { for (let i = 0; i < 12; i++) { const n = yon(i * 30 * DR); if (n[0] * u + n[1] * y > IC) return false; } return true; }; while (x > 0 && !ic(x)) x -= 0.02; return x; }, a = en(y0), b = en(y1); if (Math.max(a, b) < 0.1) continue; let x = -X + r() * 0.3; while (x < X) { const e = x + 0.6 + r() * 0.45, k = (u, m) => Math.max(-m, Math.min(m, u)), p = [[k(x + 0.004, a), y0 + 0.004], [k(e - 0.004, a), y0 + 0.004], [k(e - 0.004, b), y1 - 0.004], [k(x + 0.004, b), y1 - 0.004]]; if (p[1][0] - p[0][0] > 0.02 || p[2][0] - p[3][0] > 0.02) Y.dort(...p.map((s) => [...P(-s[0], s[1]), G + 0.036]), p.flatMap((s) => [s[0] / 4, s[1] / 4]), ts(0.92)); x = e; } } }
  // İçeri açılmış demir parmaklıklı kanat
  { const F = duzM(C, A0, 0, G), a = 1.25, Q = (t, h) => F(0.33 - Math.cos(a) * t, h, IC - 0.03 - Math.sin(a) * t); for (let k = 0; k <= 5; k++) cubuk(S, "icHlDemir", Q(k * 0.125, 0.08), Q(k * 0.125, 1.24), 0.012, B, 5); for (let k = 0; k <= 7; k++) cubuk(S, "icHlDemir", Q(0, 0.08 + k * 0.166), Q(0.625, 0.08 + k * 0.166), 0.011, B, 5); }

  /* Mezar odası: doğu-batı eksenli beşik tonoz */
  const A = 2.7, HS = -1.2, HT = 0.68, ton = (d) => HS + HT * Math.sqrt(Math.max(0, 1 - (d / A) ** 2)), HK = [KR - 0.28, KR, -2.36, -1.97, -1.58, HS, -0.84, -0.5], V = (u, d, h) => [...P(u, d), G + h], pen = { u0: -0.1, u1: 0.1, alt: -1.78, ust: () => -1.3 }, k1 = 0.95;
  const yanU = () => [-A - 0.06, A + 0.06];
  for (const e of [-1, 1]) { // doğu ve batı duvarı
    const M = (u, h, d = 0) => V(e * (A - d), -e * u, h); tasDuvar(Y, M, HK, yanU, { r, en: [0.4, 0.95], g: 0.003, delik: e < 0 ? [pen, { u0: SU - 0.32, u1: SU + 0.32, alt: KR, ust: () => -1.5 }] : [pen], renk: () => ts(k1 * (r() < 0.2 ? 0.75 : 1)) });
    const N = (u, h, d = 0) => V(-u, e * (A - d), h); tasDuvar(Y, N, HK.slice(0, 6), () => [-A - 0.06, A + 0.06], { r, en: [0.4, 0.95], g: 0.003, delik: e < 0 ? [{ ...pen }] : [], renk: () => ts(k1 * (r() < 0.2 ? 0.75 : 1)) });
  }
  { const n = 14; for (let j = 0; j < n; j++) { let x = -A; const f = (t) => [A * Math.cos(t), HS + HT * Math.sin(t)], a = f((j / n) * Math.PI + 0.002), b = f(((j + 1) / n) * Math.PI - 0.002); while (x < A) { const e = Math.min(A, x + 0.5 + r() * 0.5), c = ts(0.88 * k1, r() < 0.2 ? GRI : TAS); Y.dort(V(x + 0.003, a[0], a[1]), V(e - 0.003, a[0], a[1]), V(e - 0.003, b[0], b[1]), V(x + 0.003, b[0], b[1]), [x / 4, j / 8, e / 4, j / 8, e / 4, (j + 1) / 8, x / 4, (j + 1) / 8], c); x = e; } } for (let j = 0; j < 28; j++) { const f = (t) => [(A + 0.02) * Math.cos(t), HS + 0.012 + (HT + 0.012) * Math.sin(t)], a = f((j / 28) * Math.PI), b = f(((j + 1) / 28) * Math.PI); Y.dort(V(-A, ...a), V(A, ...a), V(A, ...b), V(-A, ...b), [0, 0, 1, 0, 1, 0.1, 0, 0.1], kar(TAS[1], 0.4)); } }
  // Mazgallar dışa daralır
  for (const M of [(u, h, d) => V(-(A + d), u, h), (u, h, d) => V(A + d, u, h), (u, h, d) => V(u, -(A + d), h)]) { const L = [[0.1, -1.78], [0.1, -1.3], [-0.1, -1.3], [-0.1, -1.78], [0.1, -1.78]]; for (let k = 1; k < 5; k++) Y.dort(M(...L[k - 1], 0), M(...L[k], 0), M(L[k][0] * 0.9, L[k][1], AP - A - 0.85), M(L[k - 1][0] * 0.9, L[k - 1][1], AP - A - 0.85), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], ts(0.9)); }
  // Kapı geçidi
  { const M = (u, h, d) => V(-(A + d), SU + u, h), D = HL.KB - A - 0.02, z = ts(0.85); for (const e of [-1, 1]) Y.dort(M(e * 0.32, KR, 0), M(e * 0.32, KR, D), M(e * 0.32, -1.5, D), M(e * 0.32, -1.5, 0), [0, 0, 0.25, 0, 0.25, 0.3, 0, 0.3], z); Y.dort(M(-0.32, -1.5, 0), M(0.32, -1.5, 0), M(0.32, -1.5, D), M(-0.32, -1.5, D), [0, 0, 0.16, 0, 0.16, 0.25, 0, 0.25], kar(z, 0.8)); }
  // Döşeme, köşedeki çukur ve kabir
  { const pu = 0.95, pd = -0.65, by = KR - 0.27, q4 = (u0, u1, d0, d1, h, c) => Y.dort(V(u1, d0, h), V(u0, d0, h), V(u0, d1, h), V(u1, d1, h), [u1 / 4, d0 / 4, u0 / 4, d0 / 4, u0 / 4, d1 / 4, u1 / 4, d1 / 4], c); const s = 0.9; for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { const u0 = -A + i * s, d0 = -A + j * s, L = [[u0, Math.min(A, u0 + s), d0, Math.min(A, d0 + s)]].flatMap(([a, b, c, d]) => (b <= pu || c >= pd ? [[a, b, c, d]] : [[a, Math.min(b, pu), c, d], [Math.max(a, pu), b, Math.max(c, pd), d]])).filter(([a, b, c, d]) => b - a > 0.02 && d - c > 0.02); for (const [a, b, c, d] of L) q4(a + 0.004, b - 0.004, c + 0.004, d - 0.004, KR, ts(1.02 * k1)); }
    q4(-A, pu, -A, A, KR - 0.008, ts(0.45)); q4(pu, A, pd, A, KR - 0.008, ts(0.45)); q4(-A - 1.1, -A, SU - 0.32, SU + 0.32, KR, ts(0.9)); q4(pu, A, -A, pd, by, ts(0.55)); Y.dort(V(pu, -A, by), V(pu, pd, by), V(pu, pd, KR), V(pu, -A, KR), [0, 0, 0.5, 0, 0.5, 0.07, 0, 0.07], ts(0.8)); Y.dort(V(pu, pd, by), V(A, pd, by), V(A, pd, KR), V(pu, pd, KR), [0, 0, 0.4, 0, 0.4, 0.07, 0, 0.07], ts(0.8));
    const t = o.on, u = [-t[1], t[0]]; S.kutu("icHlTas", P(1.75, -1.85), u, G + by, 1.35, 0.62, 0.24, kar(GRI[3], 1.25)); // başlıklar yazısız küçük taşlardır
    for (const [a, b, h, q] of [[2.5, -1.85, 0.62, 0.11], [1.02, -1.85, 0.34, 0.1]]) S.kademe("icHlTas", P(a, b), [[q, G + by], [q * 0.95, G + by + h * 0.6], [q * 0.7, G + by + h * 0.68], [q * 1.02, G + by + h * 0.8], [q * 0.8, G + by + h * 0.95], [0.01, G + by + h]], 10, ts(1.05)); for (let k = 0; k < 14; k++) { const e = 0.05 + r() * 0.09; S.kutu("icHlTas", P(pu + 0.2 + r() * 1.4, -A + 0.15 + r() * 1.7), yon(r() * 6), G + by, e * 1.6, e, e * 0.7, ts(0.8)); } }
}
export function hlCanli(o, S, K, sahne) {
  const M = o.icMalzeme(), g = o.G, KR = HL.KRIPT, T = (u, d, h) => { const p = o.P(u, d); return [p[0], g + h, -p[1]]; }, isik = new THREE.SpotLight("#fff3de", 0, 12, 1.2, 0.9, 1.3); isik.position.set(...T(-0.9, 1.2, 4.6)); isik.target.position.set(...T(0.3, -0.8, 0)); isik.castShadow = true; isik.shadow.mapSize.set(1024, 1024); isik.shadow.camera.near = 0.2; isik.shadow.camera.far = 9; isik.shadow.bias = -0.0015; isik.shadow.normalBias = 0.02; isik.shadow.radius = 4; K.add(isik, isik.target);
  // [renk, sağa, öne, kot, güç, erim, kat]
  const L = [["#fbf1e0", 0, 0, 2.6, 3.2, 9, 1], ["#f4eadb", 0, 0, 4.7, 1.2, 6, 1], ["#ffe3bd", -1.5, 1, KR + 1.7, 2.1, 7, 0], ["#fff0dc", 1.2, -0.2, KR + 1.6, 1.6, 6, 0]].map(([c, x, y, h, k, m, kt]) => { const l = new THREE.PointLight(c, 0, m, 1.35); l.position.set(...T(x, y, h)); Object.assign(l.userData, { k, kt }); K.add(l); return l; }); let ust = 1;
  return {
    isik, dolgu: L[0], icerde(x, y, h) { const [u, d] = o.icOl(x, y), e = Math.hypot(u, d); ust = h > g ? 1 : 0; const z = ust ? h < g + 6 && (e < 2.8 || (Math.abs(u) < 0.42 && d > 0 && d < 3.3)) : h > g - 3.2 && ((Math.abs(u) < 2.75 && Math.abs(d) < 2.75) || (Math.abs(d - HL.SU) < 0.4 && u < 0 && u > -3.6)); return z; },
    zaman(z) { const e = z.gece > 0.7 ? 0.8 : z.gece > 0.1 ? 0.95 : 1; isik.userData.g = 5 * e; for (const l of L) l.userData.g = l.userData.k * e; },
    yak(a) { isik.intensity = a && ust ? isik.userData.g ?? 5 : 0; for (const l of L) l.intensity = a && l.userData.kt === ust ? l.userData.g ?? l.userData.k : 0; },
    ortam() { const rt = (this.rt ||= new THREE.WebGLCubeRenderTarget(128, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter })), kam = (this.kam ||= new THREE.CubeCamera(0.12, 60, rt)); kam.position.set(...T(0.3, 0.3, 2)); sahne.s.add(kam); const Q = Object.entries(M).filter(([a, m]) => a.startsWith("ic") && m.isMaterial).map((q) => q[1]); for (let i = 0; i < 2; i++) { kam.update(sahne.g, sahne.s); const p = sahne.pm.fromCubemap(rt.texture); for (const q of Q) { q.envMap = p.texture; q.envMapIntensity = i ? 0.55 : 0.8; q.needsUpdate = !this.pm1; } this.pm0?.dispose(); this.pm0 = p; } this.pm1 = true; sahne.s.remove(kam); }
  };
}
