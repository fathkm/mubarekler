// Gazanfer Ağa Türbesi, iç: kaynaklarda üç sanduka, alt pencereler arasında dolaplar ve üst pencere çevresinde kalem işi izleri anlatılır; iç fotoğraf bulunamadığından renkler ve örtüler tahmindir.
import * as THREE from "three";
import { renk, B } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { yuz, sekilN, dortN, icKubbe, kemerN } from "./bursa-ortak.js";
import { ters } from "./iii-murad.js";
import { gaMalzeme } from "./gazanfer-doku.js";
import { FL, IA, KW, KH } from "./gazanfer.js";

const PI = Math.PI, SV = renk("#ece6d8"), MR = renk("#d9d6cd"), AH = renk("#7a4a26"), YE = renk("#355a4a"), kar = (c, k) => c.map((v) => v * k), ZK = 7.1;
const kem = (x, W, y0, yk, H, n = 16) => [[x - W, y0], [x + W, y0], ...kemerN(W, H, yk, n, x).reverse()];
export function gaIc(S, o) {
  const g = o.G + FL, D = o.onik(IA), cep = o.cep, w = (a, b, h) => [...o.P(a, b), g + h], C = o.merkez;
  S.b("icGaHali").duz(D, null, g, B, 1.3);
  for (let k = 0; k < 12; k++) {
    const F = yuz(S, D[(k + 1) % 12], D[k], g), l2 = F.l / 2, ust = kem(0, 0.57, 4.08, 5.12, 0.82), pen = [1, 2, 3, 4, 11].includes(k), W1 = 0.6, alt = k === 0 ? [[-KW - 0.05, 0.002], [KW + 0.05, 0.002], [KW + 0.05, KH - 0.2], [-KW - 0.05, KH - 0.2]] : kem(0, W1, pen ? 0.38 : 0.5, 2.05, 0.55), dr = pen ? 0.48 : 0.36;
    F.yuzey("icGaSiva", sekilN(dortN(-l2, l2, 0, ZK + 0.01), [ust, alt]), 0, 0.25, SV); F.kutu("icGaDuz", 0, 0, 0.01, F.l, 0.14, 0.02, renk("#8f8a7e")); F.kutu("icGaSiva", 0, 3.32, 0.03, F.l, 0.12, 0.1, kar(SV, 1.03)); F.kutu("icGaSiva", 0, ZK - 0.12, 0.04, F.l, 0.12, 0.14, kar(SV, 1.03));
    // Kalem işi kuşak ve üst pencere
    F.yuzey("icGaKalem", sekilN(dortN(-0.93, 0.93, 3.62, 6.62), [kem(0, 0.68, 3.95, 5.12, 0.98)]), 0.006, 1 / 1.05); F.serit("icGaDuz", ters(kem(0, 0.68, 3.95, 5.12, 0.98)), 0.03, 0.01, { r: renk("#9a4a38") }); F.serit("icGaDuz", dortN(-0.93, 0.93, 3.62, 6.62), 0.03, 0.01, { r: renk("#48617a") });
    const gec = (L, z0, z1, c, ad = "icGaSiva") => { for (let i = 0; i < L.length; i++) { const a = L[i], b = L[(i + 1) % L.length]; S.b(ad).dort(F.V(...a, z0), F.V(...b, z0), F.V(...b, z1), F.V(...a, z1), [0, 0, 0.3, 0, 0.3, 0.2, 0, 0.2], c); } }; gec(ust, 0, -0.42, kar(SV, 0.97)); F.yuzey("icGaPetek", sekilN(ust), -0.34, 1 / 0.3, SV); F.yuzey("icGaGun", sekilN(ust), -0.42, 1);
    if (!k) { F.serit("icGaMermer", ters(alt), 0.14, 0.012, { r: MR }); continue; }
    gec(alt, 0, -dr, kar(SV, 0.98)); F.yuzey("icGaSiva", sekilN(alt, pen ? [dortN(-0.5, 0.5, 0.52, 2.0)] : []), -dr, 0.25, kar(SV, 0.96)); F.serit("icGaDuz", ters(alt), 0.035, 0.008, { r: renk("#9a4a38") });
    if (pen) { F.dik("icGaGun", -0.5, 0.5, 0.52, 2.0, -dr - 0.06); for (let i = 0; i <= 7; i++) F.kutu("icGaDemir", -0.5 + i / 7, 0.52, -dr - 0.02, 0.022, 1.48, 0.022, renk("#2d5a55")); for (let j = 1; j < 10; j++) F.kutu("icGaDemir", 0, 0.52 + j * 0.148, -dr - 0.018, 1, 0.022, 0.022, renk("#2d5a55")); F.kutu("icGaMermer", 0, 0.36, -dr / 2, 1.24, 0.05, dr + 0.06, MR); }
    else { F.kutu("icGaAhsap", 0, 1.22, -dr / 2, 1.18, 0.035, dr - 0.04, AH); F.kutu("icGaMermer", 0, 0.48, -dr / 2, 1.24, 0.05, dr + 0.06, MR); if (k % 3 !== 1) for (let i = 0; i < 7; i++) F.kutu("icGaDuz", -0.42 + i * 0.075 + (k % 2) * 0.3, 1.255, -0.2, 0.05 + 0.012 * (i % 3), 0.2 + 0.03 * ((i * k) % 3), 0.15, [renk("#5b2a22"), renk("#2f4a3c"), renk("#6b5330"), renk("#27324a")][(i + k) % 4]); }
  }
  // Köşe geçişi ve kubbe
  const R = IA / Math.cos(PI / 12), N = 48; for (let i = 0; i < N; i++) { const f = (j) => (j / N) * 2 * PI, p = (j, h) => { const q = f(j), a = Math.cos(q), b = Math.sin(q), z = IA / o.uzak(a, b); return h ? w(3.66 * a, 3.66 * b, ZK + 0.35) : w(z * a, z * b, ZK - 0.02); }; S.b("icGaSiva").dort(p(i), p(i + 1), p(i + 1, 1), p(i, 1), [0, 0, 0.12, 0, 0.12, 0.1, 0, 0.1], SV); } void R;
  icKubbe(S, "icGaGobek", C, g + ZK + 0.34, 3.67, 2.75, B, cep ? 40 : 56, 14);
  // Sandukalar: kıbleye dik, başları batı-güneybatıda
  const kb = [0.907, -0.4216], ax = [0.4216, 0.907], sn = (q, L, W, H, buyuk) => { const v = (e, z, h) => w(kb[0] * q + ax[0] * e + kb[0] * z, kb[1] * q + ax[1] * e + kb[1] * z, h), Y = S.b("icGaOrtu"), u = (() => { const a = o.P(0, 0), b = o.P(...ax); return [b[0] - a[0], b[1] - a[1]]; })(), m = o.P(kb[0] * q, kb[1] * q); S.kutu("icGaAhsap", m, u, g, 2 * L + 0.3, 2 * W + 0.3, 0.1, AH); S.kutu("icGaAhsap", m, u, g + 0.1, 2 * L + 0.18, 2 * W + 0.18, 0.05, kar(AH, 1.2));
    const h1 = 0.62 * H, sr = (e) => H + (e < 0 ? 0.14 * -e / L : 0); for (const s of [-1, 1]) { const n = 12; for (let i = 0; i < n; i++) { const e0 = -L + (2 * L * i) / n, e1 = -L + (2 * L * (i + 1)) / n, d = (e) => 0.02 * Math.sin(e * 17); Y.dort(v(e0, s * (W + 0.03 + d(e0)), 0.15), v(e1, s * (W + 0.03 + d(e1)), 0.15), v(e1, s * W, h1), v(e0, s * W, h1), [e0 / 1, 0, e1 / 1, 0, e1 / 1, 0.5, e0 / 1, 0.5], kar(B, 0.92)); Y.dort(v(e0, s * W, h1), v(e1, s * W, h1), v(e1, 0, sr(e1)), v(e0, 0, sr(e0)), [e0 / 1, 0.5, e1 / 1, 0.5, e1 / 1, 1, e0 / 1, 1]); } } for (const e of [-L, L]) { Y.dort(v(e, -W - 0.03, 0.15), v(e, W + 0.03, 0.15), v(e, W, h1), v(e, -W, h1), [0, 0, 0.8, 0, 0.8, 0.5, 0, 0.5], kar(B, 0.88)); Y.dort(v(e, -W, h1), v(e, W, h1), v(e, 0, sr(e)), v(e, 0, sr(e)), [0, 0, 0.8, 0, 0.4, 0.4, 0.4, 0.4], kar(B, 0.92)); for (const s of [-1, 1]) cubuk(S, "icGaPirinc", v(e * 1.004, s * W, h1), v(e * 1.004, 0, sr(e)), 0.01, B, 4); }
    for (const s of [-1, 1]) cubuk(S, "icGaPirinc", v(-L, s * (W + 0.005), h1), v(L, s * (W + 0.005), h1), 0.01, B, 4);
    if (buyuk) { const c = v(-L - 0.02, 0, 0), y = c[2] + sr(-L); S.kutu("icGaAhsap", c, u, g + 0.1, 0.1, 0.12, sr(-L) + 0.18, AH); S.torna("icGaDuz", c, [[0.08, y + 0.12], [0.13, y + 0.14], [0.155, y + 0.2], [0.13, y + 0.245], [0.16, y + 0.29], [0.135, y + 0.34], [0.145, y + 0.39], [0.1, y + 0.45], [0.08, y + 0.46]], 18, renk("#f0ece0")); S.torna("icGaDuz", c, [[0.085, y + 0.42], [0.08, y + 0.56], [0.01, y + 0.61]], 14, renk("#2f5a44")); }
    // Alçak ahşap korkuluk
    const kose = [[-L - 0.32, -W - 0.26], [L + 0.32, -W - 0.26], [L + 0.32, W + 0.26], [-L - 0.32, W + 0.26]]; for (let i = 0; i < 4; i++) { const a = kose[i], b = kose[(i + 1) % 4], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(l / 0.13); for (const h of [0.06, 0.6]) cubuk(S, "icGaAhsap", v(...a, h), v(...b, h), 0.026, YE, 5); for (let j = 0; j < n; j++) { const z = j / n, p = v(a[0] + (b[0] - a[0]) * z, a[1] + (b[1] - a[1]) * z, 0); if (j) S.torna("icGaAhsap", p, [[0.012, g + 0.06], [0.022, g + 0.33], [0.012, g + 0.6]], 5, YE); else S.torna("icGaAhsap", p, [[0.035, g], [0.035, g + 0.66], [0.045, g + 0.7], [0.01, g + 0.77]], 8, YE); } } };
  sn(-1.95, 1.0, 0.36, 0.95); sn(-0.45, 1.25, 0.44, 1.18, 1); sn(1.05, 1.0, 0.36, 0.95);
  // Küçük avize
  const m = C, y = g + 3.6; cubuk(S, "icGaPirinc", [...m, y + 0.5], [...m, g + ZK + 3.0], 0.01, B, 5); S.torna("icGaPirinc", m, [[0.02, y - 0.12], [0.08, y], [0.04, y + 0.16], [0.07, y + 0.3], [0.02, y + 0.5]], 14); for (let i = 0; i < 8; i++) { const f = (i / 8) * 2 * PI, q = (z) => [m[0] + 0.48 * z * Math.cos(f), m[1] + 0.48 * z * Math.sin(f), y + 0.06 - 0.1 * Math.sin(z * PI) + 0.06 * z]; for (let j = 0; j < 4; j++) cubuk(S, "icGaPirinc", q(j / 4), q((j + 1) / 4), 0.01, B, 5); const e = q(1); S.torna("icGaPirinc", e, [[0.01, e[2]], [0.045, e[2] + 0.02], [0.02, e[2] + 0.05]], 10); S.torna("icGaKure", e, [[0.02, e[2] + 0.05], [0.026, e[2] + 0.1], [0.004, e[2] + 0.17]], 8); }
}

export function gaCanli(o, S, K, sahne) {
  const M = gaMalzeme(S.cep), g = o.G + FL, at = (a, b, h) => { const p = o.P(a, b); return [p[0], g + h, -p[1]]; }, isik = new THREE.SpotLight("#f6f4ee", 0, 18, 1.15, 0.9, 1.3); isik.position.set(...at(1.6, 2.4, 5.2)); isik.target.position.set(...at(-0.8, -0.6, 0)); isik.castShadow = true; isik.shadow.mapSize.set(1024, 1024); isik.shadow.camera.near = 0.4; isik.shadow.camera.far = 12; isik.shadow.bias = -0.0015; isik.shadow.normalBias = 0.02; isik.shadow.radius = 6; K.add(isik, isik.target);
  const L = [["#fbf5ea", [0.6, 0, 5.4], 6, 13], ["#ffe6bd", [0, 0, 3.5], 2.6, 9]].map(([r, p, k, m]) => { const l = new THREE.PointLight(r, 0, m, 1.3); l.position.set(...at(...p)); l.userData.k = k; K.add(l); return l; });
  return {
    isik, dolgu: L[0], icerde(x, y, h) { const [a, b] = o.ab(x, y); return h > g - 0.6 && h < g + 10 && (o.uzak(a, b) < IA + 0.02 || (a > 0 && a < 4.6 && Math.abs(b) < KW)); },
    zaman(z) { const e = z.gece > 0.7 ? 0.8 : 1; isik.userData.g = 9 * e; for (const l of L) l.userData.g = l.userData.k * e; M.icGaGun.emissiveIntensity = z.gece > 0.7 ? 0.03 : 1.1; },
    yak(a) { isik.intensity = a ? isik.userData.g ?? 9 : 0; for (const l of L) l.intensity = a ? l.userData.g ?? l.userData.k : 0; },
    ortam() { const rt = (this.rt ||= new THREE.WebGLCubeRenderTarget(S.cep ? 128 : 256, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter })), kam = (this.kam ||= new THREE.CubeCamera(0.15, 60, rt)); kam.position.set(...at(2.3, 0, 2.6)); sahne.s.add(kam); const Q = Object.entries(M).filter(([a, m]) => a.startsWith("ic") && m.isMaterial).map((q) => q[1]); for (let i = 0; i < 2; i++) { kam.update(sahne.g, sahne.s); const p = sahne.pm.fromCubemap(rt.texture); for (const q of Q) { q.envMap = p.texture; q.envMapIntensity = i ? 1 : 0.9; q.needsUpdate = !this.pm1; } this.pm0?.dispose(); this.pm0 = p; } this.pm1 = true; sahne.s.remove(kam); }
  };
}
