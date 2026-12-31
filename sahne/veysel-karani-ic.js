// Veysel Karanî Türbesi'nin içi: çinili duvarlar, kalem işi kubbe, ahşap köşk ve oyma sanduka. Düzen yazılı tariften, ayrıntılar tahmindir.
import * as THREE from "three";
import { renk, B, cokgenP } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { yuz, sekilN, dortN, kemerN, cokTorna, icKubbe } from "./bursa-ortak.js";
import { kem } from "./battal-gazi-ortak.js";
import { VK, PEN, KP } from "./veysel-karani.js";

const PI = Math.PI;
export function veyselIc(S, o) {
  const { A, B: Bn, KAL, KAPI, KAT, TAV, KS, C, E } = VK, { T, t, G } = o, a = A - KAL, b = Bn - KAL, AH = renk("#c98f58"), AH2 = renk("#a86f40"), ACIK = renk("#e8d9b8"), Q = [T(-a, -b), T(a, -b), T(a, b), T(-a, b)], HC = 3.55;
  // Duvarlar: pencere üstüne kadar çini, yukarısı kalem işi
  for (let i = 0; i < 4; i++) {
    const F = yuz(S, Q[(i + 1) % 4], Q[i], G), h = F.l / 2, kz = i === 2, D = []; for (const x of kz ? [0] : [-4.3, 0, 4.3]) D.push({ ...PEN, x }); if (kz) for (const x of [-KAPI, KAPI]) D.push({ ...KP, x, kapi: 1 });
    F.yuzey("icVkCini", sekilN([[-h, 0.75], ...D.filter((d) => d.kapi).flatMap((d) => [[d.x - d.w, 0.75], ...kem(d.w, 0.75, d.y1, d.h, 14, d.x).slice(2).reverse(), [d.x + d.w, 0.75]]), [h, 0.75], [h, HC], [-h, HC]], D.filter((d) => !d.kapi).map((d) => kem(d.w, d.y0, d.y1, d.h, 14, d.x).reverse())), 0.012, 0.5); const par = kz ? [[-h, -KAPI - KP.w - 0.13], [-KAPI + KP.w + 0.13, KAPI - KP.w - 0.13], [KAPI + KP.w + 0.13, h]] : [[-h, h]];
    for (const [x0, x1] of par) { F.kutu("icVkMermer", (x0 + x1) / 2, KAT, 0.02, x1 - x0, 0.6, 0.05, renk("#e6e0d4")); F.serit("icVkKenar", [[x0, 0.76], [x1, 0.76]], 0.22, 0.02, { kapali: false }); }
    F.serit("icVkKenar", [[-h, HC], [h, HC]], 0.3, 0.02, { kapali: false }); F.dik("icVkKalem", -h, h, HC + 0.3, TAV, 0.012, [0, 0, F.l / 3, (TAV - HC - 0.3) / 3]); F.kutu("icVkSiva", 0, TAV - 0.12, 0.05, F.l, 0.12, 0.1, ACIK);
    for (const d of D) { const L = kem(d.w + (d.kapi ? 0.08 : 0), d.kapi ? KAT : d.y0, d.y1, d.h, 16, d.x); for (let j = d.kapi ? 2 : 1; j < L.length + (d.kapi ? 0 : 1); j++) cubuk(S, "icVkMermer", F.V(...L[(j - 1) % L.length], 0.02), F.V(...L[j % L.length], 0.02), 0.045, renk("#efe9dc"), 6); if (!d.kapi) F.pano("icVkGun", sekilN(kem(d.w, d.y0, d.y1, d.h, 14, d.x)), -0.38); }
  }
  // Halı ve düz tavan (ortası sekizgen açık)
  S.b("icVkHali").dort(t(-a, -b, KAT), t(a, -b, KAT), t(a, b, KAT), t(-a, b, KAT), [0, 0, 7, 0, 7, 7.65, 0, 7.65]);
  const K8 = 1 / Math.cos(PI / 8), ap = 5.85, sek = Array.from({ length: 8 }, (_, i) => [ap * K8 * Math.cos(PI / 8 + (i * PI) / 4), ap * K8 * Math.sin(PI / 8 + (i * PI) / 4)]), mt = new THREE.Matrix4().makeBasis(new THREE.Vector3(E[0], 0, -E[1]), new THREE.Vector3(-E[1], 0, -E[0]), new THREE.Vector3(0, 1, 0)).setPosition(C[0], G + TAV, -C[1]); S.b("icVkKalem").geo(new THREE.ShapeGeometry(sekilN(dortN(-a, a, -b, b), [sek.slice().reverse()])), mt, B, 1 / 3);
  // Kasnak, pencereler, kubbe
  const fz = Math.atan2(E[1], E[0]) + PI / 8, P = cokgenP(C, ap * K8, 8, fz); for (let i = 0; i < 8; i++) { const F = yuz(S, P[(i + 1) % 8], P[i], G), h = F.l / 2; F.dik("icVkKalem", -h, h, TAV, KS, 0, [0, 0, F.l / 3, (KS - TAV) / 3]); F.serit("icVkKenar", [[-h, TAV], [h, TAV]], 0.26, 0.02, { kapali: false }); F.pano("icVkGun", sekilN(kem(0.42, 6.12, 6.62, 0.42, 12)), 0.02); const L = kem(0.42, 6.12, 6.62, 0.42, 14); for (let j = 1; j <= L.length; j++) cubuk(S, "icVkMermer", F.V(...L[j - 1], 0.03), F.V(...L[j % L.length], 0.03), 0.045, renk("#efe9dc"), 5); }
  S.torna("icVkSiva", C, [[5.7, G + KS], [6.5, G + KS]], 48, ACIK); icKubbe(S, "icVkKubbe", C, G + KS, 5.75, 5.2, B, 56, 14); for (let i = 0; i < 56; i++) { const f = (q) => [C[0] + 5.72 * Math.cos((q / 56) * 2 * PI), C[1] + 5.72 * Math.sin((q / 56) * 2 * PI), G + KS + 0.03]; cubuk(S, "icVkSiva", f(i), f(i + 1), 0.07, ACIK, 5); }
  kosk(); sanduka(); avize();

  /* Köşk: köşelerde sepet örgülü, yanlarda çiçekli ikişer sütun; yuvarlak ve dilimli sivri kemerler */
  function kosk() {
    const X = 2.3, Y = 1.6, k = (L) => L.map(([r, h]) => [r, G + h]), yk = (x0, x1, dilim) => { const w = (x1 - x0) / 2 - 0.09, m = (x0 + x1) / 2; if (!dilim) return Array.from({ length: 17 }, (_, i) => [m - w * Math.cos((i / 16) * PI), 2.3 + Math.min(w, 0.5) * Math.sin((i / 16) * PI)]); return Array.from({ length: 41 }, (_, i) => { const f = PI * (1 - i / 40), s = Math.abs(Math.cos(f)), H = 0.62 * (0.6 * Math.sqrt(Math.max(0, 1 - s ** 2.4)) + 0.4 * (1 - s)); return [m + w * Math.cos(f) * (1 - 0.06 * Math.abs(Math.sin(f * 7))), 2.3 + H - 0.05 * Math.abs(Math.sin(f * 7))]; }); };
    S.kutu("icVkMermer", C, E, G + KAT, 2 * X + 0.6, 2 * Y + 0.6, 0.16, renk("#e9e3d6")); S.kutu("icVkMermer", C, E, G + KAT + 0.16, 2 * X + 0.36, 2 * Y + 0.36, 0.06, renk("#d9d1c0"));
    const kose = [T(-X, -Y), T(X, -Y), T(X, Y), T(-X, Y)]; for (const q of kose) { S.torna("icVkAhsap", q, k([[0.15, 0.36], [0.15, 0.5], [0.11, 0.56]]), 18, AH2); S.torna("icVkSepet", q, k([[0.105, 0.55], [0.105, 2.08]]), 20, B, 2, 2.6); S.torna("icVkAhsap", q, k([[0.11, 2.06], [0.13, 2.1], [0.11, 2.14], [0.17, 2.3]]), 18, AH2); }
    for (let i = 0; i < 4; i++) {
      const F = yuz(S, kose[i], kose[(i + 1) % 4], G), h = F.l / 2, s = h / 3, U = [-h, -s, s, h]; for (const x of [-s, s]) { const q = F.at(x); S.torna("icVkAhsap", q, k([[0.12, 0.36], [0.12, 0.48], [0.085, 0.53]]), 16, AH2); S.torna("icVkCicek", q, k([[0.08, 0.52], [0.08, 2.1]]), 18, B, 1, 1.6); S.torna("icVkAhsap", q, k([[0.085, 2.08], [0.1, 2.12], [0.085, 2.16], [0.14, 2.3]]), 16, AH2); }
      const ust = []; for (let j = 0; j < 3; j++) { ust.push([U[j], 2.28], ...yk(U[j], U[j + 1], j === 1)); } ust.push([h, 2.28], [h, 3.15], [-h, 3.15]); F.sek("icVkAhsap", sekilN(ust), -0.06, 0.12, AH); for (let j = 0; j < 3; j++) { const L = yk(U[j], U[j + 1], j === 1); for (const z of [0.065, -0.065]) for (let q = 1; q < L.length; q++) cubuk(S, "icVkAhsap", F.V(...L[q - 1], z), F.V(...L[q], z), 0.018, AH2, 5); }
      F.serit("icVkOymaS", [[-h, 2.96], [h, 2.96]], 0.19, 0.066, { kapali: false }); for (const [y, H, e, c] of [[3.15, 0.08, 0.17, AH2], [3.23, 0.09, 0.27, AH], [3.32, 0.06, 0.35, AH2]]) F.sek("icVkAhsap", sekilN(dortN(-h - e, h + e, y, y + H)), -0.09, 0.09 + e, c);
      // korkuluk
      for (let j = 0; j < 3; j++) { const x0 = U[j] + 0.1, x1 = U[j + 1] - 0.1, n = Math.round((x1 - x0) / 0.13); for (const y of [0.42, 1.12]) F.kutu("icVkAhsap", (x0 + x1) / 2, y, 0, x1 - x0, 0.07, 0.07, AH2); for (let q = 0; q < n; q++) { const p = F.at(x0 + ((q + 0.5) * (x1 - x0)) / n); S.torna("icVkAhsap", p, k([[0.018, 0.48], [0.028, 0.6], [0.016, 0.7], [0.03, 0.82], [0.016, 0.94], [0.026, 1.04], [0.018, 1.13]]), 8, AH); } }
    }
    S.kutu("icVkAhsap", C, E, G + 3.18, 2 * X, 2 * Y, 0.05, AH); // köşkün tavanı
  }
  function sanduka() { // baş batıda; yazı uydurulmadı, yüzler bitki bezemeli
    const y = G + KAT + 0.22, L = 2.7, W = 1.15; S.kutu("icVkAhsap", C, E, y, L + 0.24, W + 0.24, 0.12, AH2); S.kutu("icVkAhsap", C, E, y + 0.12, L, W, 0.9, AH); S.kutu("icVkAhsap", C, E, y + 1.02, L + 0.16, W + 0.16, 0.08, AH2);
    const c = [T(-L / 2, -W / 2), T(L / 2, -W / 2), T(L / 2, W / 2), T(-L / 2, W / 2)]; for (let i = 0; i < 4; i++) { const F = yuz(S, c[i], c[(i + 1) % 4], y), n = i % 2 ? 1 : 3; for (let j = 0; j < n; j++) { const w = F.l / n, x = -F.l / 2 + (j + 0.5) * w; F.pano("icVkOyma", sekilN(dortN(x - w / 2 + 0.07, x + w / 2 - 0.07, 0.2, 0.94)), 0.012); for (const q of [-1, 1]) F.kutu("icVkAhsap", x + q * (w / 2 - 0.04), 0.14, 0.015, 0.06, 0.86, 0.03, AH2); } }
    const u = y + 1.1, D = (p, uv) => S.b("icVkOyma").dort(...p.map(([a, b, h]) => [...T(a, b), u + h]), uv), l = L / 2, w = W / 2, H = 0.42; D([[-l, -w, 0], [l, -w, 0], [l - 0.1, 0, H], [-l + 0.1, 0, H]], [0, 0, 3, 0, 2.9, 1, 0.1, 1]); D([[l, w, 0], [-l, w, 0], [-l + 0.1, 0, H], [l - 0.1, 0, H]], [0, 0, 3, 0, 2.9, 1, 0.1, 1]); D([[l, -w, 0], [l, w, 0], [l - 0.1, 0, H], [l - 0.1, 0, H]], [0, 0, 1, 0, 0.5, 1, 0.5, 1]); D([[-l, w, 0], [-l, -w, 0], [-l + 0.1, 0, H], [-l + 0.1, 0, H]], [0, 0, 1, 0, 0.5, 1, 0.5, 1]); cubuk(S, "icVkAhsap", [...T(-l + 0.08, 0), u + H], [...T(l - 0.08, 0), u + H], 0.03, AH2, 8);
  }
  function avize() { const y = G + 5.5, h = (r, q, z) => [C[0] + r * Math.cos(q), C[1] + r * Math.sin(q), y + z]; cubuk(S, "icVkPirinc", [...C, G + KS + 5.15], [...C, y + 0.7], 0.018); for (const [r, z, n] of [[1.25, 0, 16], [0.75, 0.4, 10]]) { for (let i = 0; i < 48; i++) { const a0 = (i / 48) * 2 * PI, a1 = ((i + 1) / 48) * 2 * PI; cubuk(S, "icVkPirinc", h(r, a0, z), h(r, a1, z), 0.024); } for (let i = 0; i < 4; i++) cubuk(S, "icVkPirinc", h(r, (i * PI) / 2, z), h(0.01, 0, 0.75), 0.01); for (let i = 0; i < n; i++) { const p = h(r, (i / n) * 2 * PI, z); S.torna("icVkLamba", p, [[0.02, p[2] + 0.02], [0.055, p[2] + 0.08], [0.06, p[2] + 0.15], [0.01, p[2] + 0.22]], 10); } } }
}

export function veyselCanli(o, S, K, sahne) {
  const M = o.icMalzeme(), T = (a, b, h) => { const p = o.t(a, b, h); return [p[0], p[2], -p[1]]; }, isik = new THREE.SpotLight("#fff0d8", 0, 16, 1.0, 0.9, 1.3); isik.position.set(...T(-1.5, 3, 9)); isik.target.position.set(...T(0, 0, 0.6)); isik.castShadow = true; isik.shadow.mapSize.set(1024, 1024); isik.shadow.camera.near = 0.4; isik.shadow.camera.far = 14; isik.shadow.bias = -0.0015; isik.shadow.normalBias = 0.02; isik.shadow.radius = 4; K.add(isik, isik.target);
  const L = [["#fff1da", 0, 0, 5.1, 15, 16], ["#fff3e0", -4.6, 4.8, 3.2, 5, 11], ["#fff3e0", 4.6, -4.8, 3.2, 5, 11], ["#ffeccd", 0, 0, 2.95, 2.2, 4.5]].map(([c, a, b, h, k, m]) => { const l = new THREE.PointLight(c, 0, m, 1.35); l.position.set(...T(a, b, h)); l.userData.k = k; K.add(l); return l; });
  return {
    isik, dolgu: L[0], icerde(x, y, h) { const p = x - VK.C[0], q = y - VK.C[1], a = p * VK.E[0] + q * VK.E[1], b = -p * VK.E[1] + q * VK.E[0]; return h > o.G - 0.4 && h < o.G + 12.6 && Math.abs(a) < 7.05 && Math.abs(b) < 7.9; },
    zaman(z) { const e = z.gece > 0.7 ? 1.2 : z.gece > 0.1 ? 1.1 : 1; isik.userData.g = 14 * e; for (const l of L) l.userData.g = l.userData.k * e; M.icVkGun.emissiveIntensity = z.gece > 0.7 ? 0.03 : 0.8; },
    yak(v) { isik.intensity = v ? isik.userData.g ?? 14 : 0; for (const l of L) l.intensity = v ? l.userData.g ?? l.userData.k : 0; },
    ortam() { const rt = (this.rt ||= new THREE.WebGLCubeRenderTarget(128, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter })), kam = (this.kam ||= new THREE.CubeCamera(0.15, 60, rt)); kam.position.set(...T(-4, 3, 2.6)); sahne.s.add(kam); const Q = Object.entries(M).filter(([a, m]) => a.startsWith("ic") && m.isMaterial).map((q) => q[1]); for (let i = 0; i < 2; i++) { kam.update(sahne.g, sahne.s); const p = sahne.pm.fromCubemap(rt.texture); for (const q of Q) { q.envMap = p.texture; q.envMapIntensity = i ? 0.55 : 0.8; q.needsUpdate = !this.pm1; } this.pm0?.dispose(); this.pm0 = p; } this.pm1 = true; sahne.s.remove(kam); }
  };
}
