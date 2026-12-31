// Selçuklu Sultanları Türbesi'nin içi: sade kesme taş duvarlar, basamaklı çinili set üstünde sekiz sanduka. Bernard Gagnon'un ve 2345 numaralı Commons fotoğrafına göre.
// Doğu uçları kapı tarafındadır; sıra kuzeyden güneye: I. Alâeddin Keykubad, II. Kılıçarslan, I. Mesud, IV. Kılıçarslan, I. Keyhüsrev, II. Süleyman Şah; batıda III. ve II. Keyhüsrev.
// Tavan fotoğraflarda görünmüyor; sade taş kubbe tahmindir.
import * as THREE from "three";
import { renk, B } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { yon, duzM, tasDuvar, ag } from "./uc-kumbetler-orgu.js";
import { SS, C1, P, T18, kar } from "./selcuklu-sultanlari.js";
import { CN, KC } from "./selcuklu-sultanlari-doku.js";

const DR = Math.PI / 180, T_ = (L) => L.map((c) => renk(c)), TAS = T_(["#b5aca0", "#aaa195", "#c0b8ac", "#9f958a", "#b3a796"]), BEYAZ = renk("#d9d8d2"), DERZ = renk("#cfd3d0");
export function ssIc(S, o) {
  const { G } = o, { IC, AP, ZEM: Z0 } = SS, Y = S.b("icSsTas"), r = rasgele(1193), ts = (k = 1) => kar(TAS[(r() * TAS.length) | 0], (0.9 + r() * 0.18) * k), w = IC * T18, HD = 9.3;
  const H = Array.from({ length: 18 }, (_, i) => Z0 + (i * (HD - Z0)) / 17), kapi = (u) => { const x = Math.abs(u); return x < 0.2 ? 4.02 : 3.62 + 0.33 * Math.sqrt(Math.max(0, 1 - (x / 0.55) ** 2)); };
  for (let i = 0; i < 10; i++) {
    const F = duzM(C1, SS.A1 + i * 36 * DR, IC, G), M = (u, h, d = 0) => F(-u * (1 - d / IC), h, -d), dl = [];
    if (i === 0) dl.push({ u0: -0.55, u1: 0.55, alt: Z0, ust: kapi }, { u0: -0.3, u1: 0.3, alt: 6.76, ust: () => 7.61 }); if (i === 8) dl.push({ u0: -0.25, u1: 0.25, alt: 7.2, ust: () => 8 }); if (i === 4) dl.push({ u0: -0.72, u1: 0.72, alt: 2.95, ust: () => 4.1 });
    tasDuvar(i === 0 ? S.b("icSsTasKapi") : Y, M, H, () => [-w, w], { r, en: [0.35, 0.8], g: 0.002, dd: 0.008, delik: dl, renk: (j, z) => ts(z() < 0.12 ? 0.72 : z() < 0.1 ? 1.15 : 1) });
    // Üst pencerelerin pahlı içi
    if (i === 0 || i === 8) { const q = i ? 0.25 : 0.3, [a, b] = i ? [7.2, 8] : [6.76, 7.61], L = [[-q, a], [q, a], [q, b], [-q, b], [-q, a]]; for (let k = 1; k < 5; k++) Y.dort(M(...L[k - 1]), M(...L[k]), M(L[k][0] * 0.6, L[k][1], IC - AP + 0.1), M(L[k - 1][0] * 0.6, L[k - 1][1], IC - AP + 0.1), [0, 0, 0.1, 0, 0.1, 0.3, 0, 0.3], ts(0.8)); S.b("isikCam").dort(M(-q, a, -0.7), M(q, a, -0.7), M(q, b, -0.7), M(-q, b, -0.7), [0, 0, 1, 0, 1, 1, 0, 1]); }
    // Güneydeki ahşap kanatlı, tül perdeli pencere
    if (i === 4) { const A = renk("#33231a"), D = -0.1, bk = (u0, u1, h0, h1, d) => S.b("icSsAhsap").dort(M(u0, h0, d), M(u1, h0, d), M(u1, h1, d), M(u0, h1, d), [0, 0, 1, 0, 1, 1, 0, 1], A), L = [[-0.72, 2.95], [0.72, 2.95], [0.72, 4.1], [-0.72, 4.1], [-0.72, 2.95]]; for (let k = 1; k < 5; k++) Y.dort(M(...L[k - 1]), M(...L[k]), M(...L[k], D - 0.05), M(...L[k - 1], D - 0.05), [0, 0, 0.3, 0, 0.3, 0.03, 0, 0.03], ts(0.7));
      S.b("icSsBeyaz").dort(M(-0.72, 2.95, D - 0.03), M(0.72, 2.95, D - 0.03), M(0.72, 4.1, D - 0.03), M(-0.72, 4.1, D - 0.03), [0, 0, 1, 0, 1, 1, 0, 1], renk("#4c4a40")); const tl = renk("#6d6a5c"); for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) for (let k = 0; k < 5; k++) for (const s of [-1, 1]) { const u = (t) => -0.6 + a * 0.68 + t * 0.52, h = (t) => 3.07 + b * 0.55 + ((k + 0.5) / 5) * 0.4 + s * 0.05 * Math.sin(t * 12.57); for (let e = 0; e < 8; e++) cubuk(S, "icSsBeyaz", M(u(e / 8), h(e / 8), D - 0.02), M(u((e + 1) / 8), h((e + 1) / 8), D - 0.02), 0.005, tl, 3); }
      for (const [a, b, c, d] of [[-0.72, 0.72, 2.95, 3.05], [-0.72, 0.72, 4.0, 4.1], [-0.72, -0.62, 2.95, 4.1], [0.62, 0.72, 2.95, 4.1], [-0.07, 0.07, 2.95, 4.1], [-0.72, 0.72, 3.48, 3.58]]) bk(a, b, c, d, D); }
  }
  // Kubbe: halka halka taş
  { const N = 40, K = 14, HK = 3.1, F = (i, j) => { const t = (i / N) * 2 * Math.PI, e = (j / K) * Math.PI * 0.5, q0 = IC / Math.cos((((t / (36 * DR)) % 1) - 0.5) * 36 * DR), q = (q0 + (IC - q0) * Math.min(1, j / 3)) * Math.cos(e), n = yon(SS.A1 + 18 * DR - t); return [C1[0] + n[0] * q, C1[1] + n[1] * q, G + HD + HK * Math.sin(e)]; }; for (let j = 0; j < K; j++) for (let i = 0; i < N; i++) Y.dort(F(i, j), F(i + 1, j), F(i + 1, j + 1), F(i, j + 1), [i / 6, j / 8, (i + 1) / 6, j / 8, (i + 1) / 6, (j + 1) / 8, i / 6, (j + 1) / 8], ts(0.86)); }
  // Halı döşeme ve eşik
  { const p = Array.from({ length: 10 }, (_, i) => { const n = yon(SS.A1 + (18 - i * 36) * DR), q = (IC + 0.02) / Math.cos(18 * DR); return [C1[0] + n[0] * q, C1[1] + n[1] * q]; }); S.b("icSsHali").duz(p.reverse(), null, G + Z0, renk("#1f4763")); const K = o.Q; S.b("icSsHali").dort([...K(-0.55, IC - 0.02), G + Z0 + 0.002], [...K(0.55, IC - 0.02), G + Z0 + 0.002], [...K(0.55, AP - 0.5), G + Z0 + 0.002], [...K(-0.55, AP - 0.5), G + Z0 + 0.002], [0, 0, 0.3, 0, 0.3, 0.3, 0, 0.3], renk("#8d8172")); }

  /* ================= Çinili set ve sandukalar ================= */
  const V = (A, Z, h) => [...P(SS.c1[0] + A, SS.c1[1] + Z), G + Z0 + h], Q = S.b("icSsCini"), sat = (j, u0, u1) => { const a = 1 - (j + 1) / KC + 0.002, b = 1 - j / KC - 0.002; return [u0, a, u1, a, u1, b, u0, b]; };
  // Dikdörtgen yüz: a0→a1 kenarı boyunca, h0-h1 arasında sıra sıra çini
  const yuz = (p, q, h0, h1, sira, u0 = 0) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = sira.length, e = (h1 - h0) / n; sira.forEach((j, k) => Q.dort(V(...p, h0 + k * e), V(...q, h0 + k * e), V(...q, h0 + (k + 1) * e), V(...p, h0 + (k + 1) * e), sat(j, u0 + k * 0.23, u0 + k * 0.23 + l / (8 * e)), kar(B, 0.92 + r() * 0.12))); };
  const ustu = (a0, a1, z0, z1, h, j) => Q.dort(V(a0, z0, h), V(a1, z0, h), V(a1, z1, h), V(a0, z1, h), sat(j, 0, (a1 - a0) / (8 * Math.abs(z1 - z0))), B);
  const beyaz = (a0, a1, z0, z1, h0, h1) => { const b = S.b("icSsBeyaz"), c = [[a0, z0], [a1, z0], [a1, z1], [a0, z1]]; c.forEach((p, i) => { const q = c[(i + 1) % 4]; b.dort(V(...p, h0), V(...q, h0), V(...q, h1), V(...p, h1), [0, 0, 1, 0, 1, 1, 0, 1], kar(BEYAZ, 0.92)); }); b.dort(V(a0, z0, h1), V(a1, z0, h1), V(a1, z1, h1), V(a0, z1, h1), [0, 0, 1, 0, 1, 1, 0, 1], BEYAZ); };
  const derz = (p, q, k = 0.012) => cubuk(S, "icSsBeyaz", V(...p), V(...q), k, DERZ, 4);
  const set = (a0, a1, z0, z1, h, sira, ustJ) => { yuz([a1, z0], [a1, z1], 0, h, sira); yuz([a1, z1], [a0, z1], 0, h, sira, 0.4); yuz([a0, z1], [a0, z0], 0, h, sira, 0.2); const n = Math.max(1, Math.round((z1 - z0) / 0.3)); for (let k = 0; k < n; k++) ustu(a0, a1, z0 + ((z1 - z0) * k) / n, z0 + ((z1 - z0) * (k + 1)) / n, h, ustJ[k % ustJ.length]); derz([a1, z0, h], [a1, z1, h]); derz([a1, z1, h], [a0, z1, h]); derz([a1, z1, 0], [a1, z1, h]); };
  const DK = CN.dalKoyu, D = CN.dal, SL = CN.sultan;
  set(-1.05, 1.95, 1.02, 2.12, 0.5, [DK, DK], [D, DK, SL]); set(-1.05, 1.95, -0.77, 1.02, 0.74, [DK, DK, DK], [DK, D]); set(-1.05, 1.95, -2.62, -0.77, 1.0, [DK, DK, DK, D], [DK, D]); beyaz(-1.05, 1.95, -3.62, -2.62, 0, 1.1); beyaz(-3.7, -1.12, -1.95, 0.45, 0, 0.72);

  // Beşik örtülü sanduka: doğu ucu a1, eksen z
  const kemer = (w2, hb, hk, n = 12) => { const L = [[w2, 0], [w2, hb]]; for (let k = 1; k <= n; k++) { const t = (k / n) * Math.PI; L.push([w2 * Math.cos(t), hb + hk * Math.sin(t)]); } L.push([-w2, 0]); return L; };
  function sanduka(a1, z, h, L, { w2 = 0.36, hb = 0.15, hk = 0.44, tur = "cini", ana = 0, alt = CN.esma, ust = D, lv = 0, serit = 0, yazili = 0 } = {}) {
    const a0 = a1 - L, K = kemer(w2, hb, hk), N = K.length;
    if (tur === "ortu") { ag(S.b("icSsBeyaz"), (i, j) => V(a1 - (L * i) / 2, z + K[j][0], h + K[j][1]), 2, N - 1, BEYAZ); const y = K.map(([e, f]) => Math.hypot(e, f)); void y; let s = [0]; for (let k = 1; k < N; k++) s.push(s[k - 1] + Math.hypot(K[k][0] - K[k - 1][0], K[k][1] - K[k - 1][1])); const T = s[N - 1]; ag(S.b("icSsOrtu"), (i, j) => { const e = 1 + 0.03 + 0.006 * Math.sin(i * 1.7 + j), q = K[Math.max(1, Math.min(N - 2, j))]; return V(a1 - 0.05 - ((L - 0.1) * i) / 16, z + q[0] * e, h + Math.max(0.05, q[1] - (j === 1 ? 0.06 + 0.012 * Math.sin(i * 2.1) : 0)) * 1.02 + (j === 1 || j === N - 2 ? 0 : 0.008)); }, 16, N - 1, B, (i, j) => [i / 16, s[j] / T]); }
    else {
      const bant = (k0, k1, j, u0, u1, ters) => { const s = [0]; for (let k = k0 + 1; k <= k1; k++) s.push(s.at(-1) + Math.hypot(K[k][0] - K[k - 1][0], K[k][1] - K[k - 1][1])); const T = s.at(-1), [, a, , , , b] = sat(j, 0, 1), n = k1 - k0; ag(Q, (i, m) => V(a1 - (L * i) / 6, z + K[k0 + m][0], h + K[k0 + m][1]), 6, n, B, (i, m) => [ters ? u1 - ((u1 - u0) * i) / 6 : u0 + ((u1 - u0) * i) / 6, ters ? b - ((b - a) * s[m]) / T : a + ((b - a) * s[m]) / T]); for (const k of [k0, k1]) derz([a1, z + K[k][0], h + K[k][1]], [a0, z + K[k][0], h + K[k][1]], 0.008); };
      const F = tur === "firuze" ? CN.firuze : -1; bant(0, 1, F < 0 ? alt : F, 0, 1.5); bant(1, 6, F < 0 ? ana : F, 0.004, 0.996); bant(6, 9, F < 0 ? ust : F, 0, 1.1); bant(9, 13, F < 0 ? D : F, 0, 1, true); bant(13, 14, F < 0 ? DK : F, 0, 1.5, true);
      // Baş ucunu dolanan açık mavi şerit: Esmâ-i Hüsnâ, harflerin üstü ayak ucuna bakar
      if (serit) { const s = [0]; for (let k = 1; k < N; k++) s.push(s[k - 1] + Math.hypot(K[k][0] - K[k - 1][0], K[k][1] - K[k - 1][1])); const [, a, , , , b] = sat(CN.esma, 0, 1), O = (k, x) => V(a1 - x, z + K[k][0] * 1.012, h + K[k][1] * 1.01 + (k && k < N - 1 ? 0.002 : 0)); ag(Q, (i, m) => O(m, i * serit), 1, N - 1, B, (i, m) => [0.5 - s[m] / serit / 8, i ? b : a]); for (let k = 1; k < N; k++) derz(((q) => [a1 - serit, z + q[0], h + q[1]])(K[k - 1]), ((q) => [a1 - serit, z + q[0], h + q[1]])(K[k]), 0.009); }
    }
    for (const [a, e] of [[a1, 1], [a0, -1]]) { const yz = yazili && e > 0, X = tur === "ortu" ? S.b("icSsBeyaz") : yz ? S.b("icSsAlin") : Q, c = tur === "ortu" ? BEYAZ : B, j = tur === "firuze" ? CN.firuze : DK, uv = ([p, q]) => yz ? [0.5 - p / w2 / 2, q / (hb + hk)] : [(0.5 + p / w2 / 2) * 0.22 + 0.112, 1 - (j + 1) / KC + 0.004 + (q / (hb + hk)) * (1 / KC - 0.008)]; for (let k = 1; k + 1 < N; k++) X.dort(V(a, z + K[0][0], h), V(a, z + K[k][0], h + K[k][1]), V(a, z + K[k + 1][0], h + K[k + 1][1]), V(a, z + K[k + 1][0], h + K[k + 1][1]), [...uv(K[0]), ...uv(K[k]), ...uv(K[k + 1]), ...uv(K[k + 1])], c); for (let k = 1; k < N; k++) derz([a + e * 0.006, z + K[k - 1][0], h + K[k - 1][1]], [a + e * 0.006, z + K[k][0], h + K[k][1]], tur === "cini" ? 0.03 : 0.02); }
    { const e = 1 - 0.5, t = 3 - (lv >> 1), s = lv % 2, A = a1 - 0.03, hh = h + hb + hk - 0.02, lw = 0.17; void e; S.b("icSsLevha").dort(V(A, z + lw, hh), V(A, z - lw, hh), V(A - 0.05, z - lw, hh + 0.17), V(A - 0.05, z + lw, hh + 0.17), [s / 2 + 0.5, t / 4, s / 2, t / 4, s / 2, (t + 1) / 4, s / 2 + 0.5, (t + 1) / 4].map((v, i) => v), B); }
  }
  sanduka(1.62, 1.5, 0.5, 2.4, { ana: CN.kursi, w2: 0.42, hb: 0.17, hk: 0.42, lv: 0, serit: 0.2, yazili: 1 }); sanduka(1.6, 0.52, 0.74, 2.4, { serit: 0.18, hk: 0.38, ana: CN.bakara286, alt: SL, lv: 1, ust: DK }); sanduka(1.58, -0.34, 0.74, 2.4, { hk: 0.38, serit: 0.16, ana: D, alt: DK, lv: 2 }); sanduka(1.6, -1.2, 1.0, 2.4, { hk: 0.38, serit: 0.16, ana: CN.bakara256, alt: DK, lv: 3 }); sanduka(1.6, -2.06, 1.0, 2.4, { tur: "firuze", lv: 4 }); sanduka(1.6, -3.0, 1.1, 2.3, { tur: "ortu", lv: 5, w2: 0.33 });
  sanduka(-1.22, -1.4, 0.72, 2.3, { tur: "ortu", lv: 6 }); sanduka(-1.22, -0.12, 0.72, 2.3, { tur: "ortu", lv: 7, w2: 0.4 }); const yes = renk("#2f6b44"); for (const z of [-1.4, -0.12]) S.b("icSsAhsap") && S.kutu("icSsAhsap", V(-3.6, z, 0).slice(0, 2), [1, 0], G + Z0 + 0.72, 0.07, 0.1, 0.92, yes);
}

export function ssCanli(o, S, K, sahne) {
  const M = o.icMalzeme(), g = o.G + SS.ZEM, T = (A, Z, h) => { const p = P(SS.c1[0] + A, SS.c1[1] + Z); return [p[0], g + h, -p[1]]; }, isik = new THREE.SpotLight("#f8f4ec", 0, 14, 1.15, 0.9, 1.3); isik.position.set(...T(1.6, 2.6, 5.6)); isik.target.position.set(...T(0.1, -0.9, 0.6)); isik.castShadow = true; isik.shadow.mapSize.set(1024, 1024); isik.shadow.camera.near = 0.3; isik.shadow.camera.far = 11; isik.shadow.bias = -0.0015; isik.shadow.normalBias = 0.02; isik.shadow.radius = 4; K.add(isik, isik.target);
  const L = [["#eceff2", 0.6, 0.4, 3.4, 4.6, 11], ["#e6eef6", 1.7, 3, 2.1, 2.0, 7], ["#eeeae2", -1.2, -1.4, 5.6, 2.6, 10]].map(([c, x, y, h, k, m]) => { const l = new THREE.PointLight(c, 0, m, 1.35); l.position.set(...T(x, y, h)); l.userData.k = k; K.add(l); return l; });
  return {
    isik, dolgu: L[0], icerde(x, y, h) { const [u, d] = o.ud(x, y); return h > g - 0.3 && h < g + 9 && (Math.hypot(u, d) < SS.IC - 0.05 || (Math.abs(u) < 0.55 && d > 0 && d < SS.AP - 0.7)); },
    zaman(z) { const e = z.gece > 0.7 ? 0.8 : z.gece > 0.1 ? 0.95 : 1; isik.userData.g = 6 * e; for (const l of L) l.userData.g = l.userData.k * e; },
    yak(a) { isik.intensity = a ? isik.userData.g ?? 6 : 0; for (const l of L) l.intensity = a ? l.userData.g ?? l.userData.k : 0; },
    ortam() { const rt = (this.rt ||= new THREE.WebGLCubeRenderTarget(128, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter })), kam = (this.kam ||= new THREE.CubeCamera(0.12, 60, rt)); kam.position.set(...T(1.2, 2.6, 1.9)); sahne.s.add(kam); const Q = Object.entries(M).filter(([a, m]) => a.startsWith("ic") && m.isMaterial).map((q) => q[1]); for (let i = 0; i < 2; i++) { kam.update(sahne.g, sahne.s); const p = sahne.pm.fromCubemap(rt.texture); for (const q of Q) { q.envMap = p.texture; q.envMapIntensity = i ? 0.6 : 0.8; q.needsUpdate = !this.pm1; } this.pm0?.dispose(); this.pm0 = p; } this.pm1 = true; sahne.s.remove(kam); }
  };
}
