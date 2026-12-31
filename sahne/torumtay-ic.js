// Torumtay Türbesi'nin üst katı: sivri beşik tonozlu tek salon, doğu-batı doğrultusunda dizili sandukalar.
// Dayanak: Dosseman'ın iç fotoğrafları (2022 sonrası beyaz sıvalı, cam korkuluklu hâli).
import { icIsikla, icEk, temas, odaTemas, duvarTemas } from "./bulut-d-ic34.js";
import * as THREE from "three";
import { renk, B } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { yuz, sekilN, dortN } from "./bursa-ortak.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { kemer, kemerYol, FL, DX } from "./torumtay.js";
import { toMalzeme } from "./torumtay-doku.js";

const X = 3.1, Y0 = -6.2, Y1 = 6.4, SP = 2.95, RI = 3.35, T_ = (L) => L.map((c) => renk(c)), TS = T_(["#a79c90", "#978b80", "#b3a89c"]);
export function toIc(S, o) {
  const { G, SAN } = o, g = G + FL, w = (x, y, h) => [x, y, g + h], f = kemer(X, SP, RI);
  S.b("icToYer").dort(w(-X, Y0, 0), w(X, Y0, 0), w(X, Y1, 0), w(-X, Y1, 0), [-X / 4, Y0 / 4, X / 4, Y0 / 4, X / 4, Y1 / 4, -X / 4, Y1 / 4], B);
  { const yol = kemerYol(X, SP, RI, 40); ag(S.b("icToSiva"), (i, j) => w(yol[i][0], Y0 + ((Y1 - Y0) * j) / 10, yol[i][1]), 40, 10, B, (i, j) => [i * 0.06, j * 0.31]); }
  const uc = (F, L) => { const y = kemerYol(X, SP, RI, 30).slice(1, -1).reverse(); F.yuzey("icToSiva", sekilN([[-X, 0], [X, 0], [X, SP], ...y, [-X, SP]], L.map(({ x, w: W, y: a, h, k }) => (k ? [[x - W / 2, a], [x + W / 2, a], ...kemerYol(W / 2, a + h - k, k, 10).slice(1, -1).reverse(), [x - W / 2, a + h - k]] : dortN(x - W / 2, x + W / 2, a, a + h)))), 0, 0.25); };
  // Pencere girintisi: eğik yan yüzler, taş hatıl, ahşap doğrama ve demir
  const oyuk = (F, x, W, a, h, { der = 1.05, dar = 0.14, kapi = false } = {}) => {
    const V = (u, y, z) => F.V(x + u, y, -z), i = W / 2, d = W / 2 - dar, t = a + h, q = (A, Bb, C, D, ad = "icToSiva", c = B) => S.b(ad).dort(A, Bb, C, D, [0, 0, 0.27, 0, 0.27, 0.45, 0, 0.45], c); for (const e of [-1, 1]) q(V(e * i, a, 0), V(e * d, a, der), V(e * d, t, der), V(e * i, t, 0), kapi ? "icToKapiSiva" : "icToSiva"); q(V(-i, t, 0), V(i, t, 0), V(d, t, der), V(-d, t, der), "icToTas", TS[0]); q(V(-i, a, 0), V(i, a, 0), V(d, a, der), V(-d, a, der), kapi ? "icToYer" : "icToSiva"); F.kutu("icToTas", x, t - 0.24, 0.005, W + 0.14, 0.26, 0.05, TS[1]);
    if (kapi) return; const H = h - 0.26; F.dik("icToGun", x - d, x + d, a, a + H, -der + 0.02); F.dik("icToTas", x - d, x + d, a + H, t, -der + 0.03, [0, 0, 0.3, 0.1], TS[0]); for (const e of [-1, 0, 1]) F.kutu("icToAhsap", x + e * (d - 0.035), a, -der + 0.12, e ? 0.07 : 0.08, H, 0.07); for (const y of [0, 0.5, 0.95]) F.kutu("icToAhsap", x, a + H * y, -der + 0.12, 2 * d, 0.07, 0.06); const n = 9; for (let k = 1; k < n; k++) F.kutu("icToDemir", x - d + (2 * d * k) / n, a, -der + 0.05, 0.016, H, 0.016); for (let k = 1; k < 9; k++) F.kutu("icToDemir", x, a + (H * k) / 9, -der + 0.05, 2 * d, 0.016, 0.016);
  };
  const FS = yuz(S, [X, Y0], [-X, Y0], g), FN = yuz(S, [-X, Y1], [X, Y1], g), FB = yuz(S, [-X, Y0], [-X, Y1], g), FD = yuz(S, [X, Y1], [X, Y0], g), xb = (y) => y - (Y0 + Y1) / 2, xd = (y) => (Y0 + Y1) / 2 - y, yan = Y1 - Y0;
  uc(FS, [{ x: 0, w: 1.5, y: 0.62, h: 2.2 }, { x: 0, w: 0.72, y: 5.0, h: 1.0, k: 0.36 }]); oyuk(FS, 0, 1.5, 0.62, 2.2, { der: 0.8 }); uc(FN, [{ x: 0, w: 1.4, y: 0.78, h: 1.95 }]); oyuk(FN, 0, 1.4, 0.78, 1.95);
  { const y = [[-0.36, 5], ...kemerYol(0.36, 5.64, 0.36, 10), [0.36, 5]]; ag(S.b("icToSiva"), (i, j) => FS.V(y[i][0], y[i][1], -0.9 * j), y.length - 1, 1, B); FS.dik("icToGun", -0.36, 0.36, 5, 6, -0.88); FS.dik("icToSiva", -0.36, 0.36, 4.9, 5.0, -0.02); }
  const duvar = (F, L, ad = "icToSiva") => F.yuzey(ad, sekilN(dortN(-yan / 2, yan / 2, 0, SP), L), 0, 0.25); duvar(FB, [dortN(xb(-2.75) - 0.65, xb(-2.75) + 0.65, 0.85, 2.85), [[xb(3.2) - 0.4, 0.25], [xb(3.2) + 0.4, 0.25], [xb(3.2) + 0.4, 1.35], ...kemerYol(0.4, 1.35, 0.42, 10).slice(1, -1).reverse().map(([a, b]) => [a + xb(3.2), b]), [xb(3.2) - 0.4, 1.35]]]); oyuk(FB, xb(-2.75), 1.3, 0.85, 2.0, { der: 0.9 });
  { const a = xb(3.2), L = [[-0.4, 0.25], ...kemerYol(0.4, 1.35, 0.42, 10), [0.4, 0.25]]; ag(S.b("icToSiva"), (i, j) => FB.V(a + L[i][0], L[i][1], -0.55 * j), L.length - 1, 1, renk("#d9d8d4")); FB.dik("icToSiva", a - 0.42, a + 0.42, 0.2, 1.8, -0.54, [0, 0, 0.2, 0.4], renk("#c9c8c4")); FB.dik("icToTas", a - 0.4, a + 0.4, 0.2, 0.26, -0.1, [0, 0, 0.2, 0.02], TS[0]); }
  duvar(FD, [dortN(xd(-2.75) - 0.65, xd(-2.75) + 0.65, 0.85, 2.85), dortN(xd(DX) - 0.62, xd(DX) + 0.62, 0.001, 2.35)], "icToKapiSiva"); oyuk(FD, xd(-2.75), 1.3, 0.85, 2.0, { der: 0.9 }); oyuk(FD, xd(DX), 1.24, 0.001, 2.349, { der: 1.12, dar: 0.1, kapi: true });
  // Kapı kanadı: içeri açılmış
  { const c = [4.15, DX + 0.5]; S.kutu("icToAhsap", [3.72, DX + 0.5], [1, 0], g + 0.02, 0.92, 0.06, 1.95); for (const h of [0.2, 1.05]) S.kutu("icToAhsap", [3.72, DX + 0.46], [1, 0], g + h, 0.7, 0.05, 0.72, renk("#c7a68c")); }
  for (const [F, x] of [[FB, xb(-1.2)], [FB, xb(1.2)], [FD, xd(-1.2)], [FD, xd(1.2)]]) { F.kutu("icToSiva", x, SP - 0.03, 0.02, 1, 0.03, 0.04); fener(F, x); }
  for (const F of [FB, FD]) F.kutu("icToSiva", 0, SP - 0.04, 0.02, yan, 0.05, 0.05, renk("#efefec"));
  function fener(F, x) { // bakır duvar feneri
    const c = F.at(x, 0.2), y = g + 2.25; cubuk(S, "icToBakir", [...F.at(x, 0), y + 0.32], [...c, y + 0.36], 0.012, B, 6); F.kutu("icToBakir", x, 2.4, 0.01, 0.07, 0.26, 0.02); S.torna("icToBakir", c, [[0.004, y - 0.1], [0.03, y - 0.06], [0.06, y], [0.065, y + 0.01]], 12); S.torna("icKureTo", c, [[0.055, y + 0.01], [0.075, y + 0.09], [0.055, y + 0.18]], 14); for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.283; cubuk(S, "icToBakir", [c[0] + 0.062 * Math.cos(a), c[1] + 0.062 * Math.sin(a), y], [c[0] + 0.062 * Math.cos(a), c[1] + 0.062 * Math.sin(a), y + 0.19], 0.005, B, 4); } S.torna("icToBakir", c, [[0.075, y + 0.18], [0.045, y + 0.25], [0.02, y + 0.3], [0.012, y + 0.37]], 12); }

  /* ---- Sandukalar: beyaz kaide, yuvarlak sırtlı gövde, yeşil örtü ---- */
  const AK = renk("#ebebe8");
  SAN.forEach(([y, L], i) => (i === 3 ? torumtayS(y, L) : sanduka(-0.35, y, L, 0.5, i === 4 ? 0.95 : 1))); sanduka(2.0, -4.6, 0.72, 0.34, 0.7);
  { for (const [y, L] of SAN) temas(S, "icToTemas", w, [-0.35 - L - 0.12, -0.35 + L + 0.12, y - 0.62, y + 0.62], 0.012, 0.4); temas(S, "icToTemas", w, [1.16, 2.84, -5.06, -4.14], 0.012, 0.3); odaTemas(S, "icToTemas", w, [-X, X, Y0, Y1], 0.01, 0.8); for (const F of [FS, FN]) duvarTemas(S, "icToTemas", (u, h, d) => F.V(u, h, d), [-X, X, 0, SP], { yan: 0.7, alt: 0.5, ust: 0 }); for (const F of [FB, FD]) duvarTemas(S, "icToTemas", (u, h, d) => F.V(u, h, d), [-yan / 2, yan / 2, 0, SP], { yan: 0.7, alt: 0, ust: 0 }); }
  function sanduka(x, y, L, W, k) {
    S.kutu("icToSiva", [x, y], [1, 0], g, 2 * L + 0.24, 2 * W + 0.24, 0.42 * k, AK); const kes = Array.from({ length: 19 }, (_, i) => { const t = (i / 18) * 2 - 1, e = Math.abs(t); return e > 0.72 ? [Math.sign(t) * W, 0.42 * k + 0.32 * k * ((1 - e) / 0.28)] : [Math.sign(t) * W * (1 - (1 - e / 0.72) ** 1.7), 0.74 * k + 0.5 * k * (1 - (e / 0.72) ** 1.9)]; });
    ag(S.b("icToSiva"), (i, j) => w(x - L + 2 * L * j, y + kes[i][0], kes[i][1]), 18, 1, AK); for (const e of [-1, 1]) { const Y = S.b("icToSiva"); for (let i = 0; i < 18; i++) Y.dort(w(x + e * L, y, 0.42 * k), w(x + e * L, y + kes[i][0], kes[i][1]), w(x + e * L, y + kes[i + 1][0], kes[i + 1][1]), w(x + e * L, y + kes[i + 1][0], kes[i + 1][1]), [0, 0, 0.1, 0, 0.1, 0.1, 0.1, 0.1], AK); }
    ortu(kes, x, y, L, 2, 16);
  }
  function ortu(kes, x, y, L, a, b, k = 1) { const n = b - a, m = 24, Lo = L - 0.08; let boy = [0]; for (let i = a; i < b; i++) boy.push(boy.at(-1) + Math.hypot(kes[i + 1][0] - kes[i][0], kes[i + 1][1] - kes[i][1])); ag(S.b("icToOrtu"), (i, j) => { const q = kes[a + i], p = kes[Math.max(0, a + i - 1)], z = kes[Math.min(kes.length - 1, a + i + 1)], nx = -(z[1] - p[1]), nh = z[0] - p[0], l = Math.hypot(nx, nh) || 1, kn = Math.abs(i / n - 0.5) * 2, d = 0.016 + (kn > 0.7 ? 0.012 * Math.sin(j * 1.9 + a) * (kn - 0.7) * 3 : 0); return w(x - Lo + (2 * Lo * j) / m, y + q[0] + (nx / l) * d, q[1] + (nh / l) * d - (kn > 0.95 ? 0.02 * Math.abs(Math.sin(j * 0.9)) : 0)); }, n, m, B, (i, j) => [(j / m) * 2 * Lo / 1.25, boy[i] / 1.25]); for (const j of [0.0, 0.62]) ag(S.b("icToTas"), (i, z) => { const q = kes[a + i]; return w(x - Lo + 2 * Lo * j + z * 0.025, y + q[0] * 1.045, q[1] + 0.022); }, n, 1, renk("#cbbf83")); }
  function torumtayS(y, L) { // beşik çatılı, alınları mavi-boz ve yaldızlı kabartma
    const W = 0.56, x = -0.35, kes = [[-W, 0.12], [-W, 0.55], [-W, 0.95], [-W - 0.05, 0.98], [-W / 2, 1.17], [0, 1.38], [W / 2, 1.17], [W + 0.05, 0.98], [W, 0.95], [W, 0.55], [W, 0.12]]; S.kutu("icToTas", [x, y], [1, 0], g, 2 * L + 0.2, 2 * W + 0.2, 0.12, TS[2]); ag(S.b("icToTas"), (i, j) => w(x - L + 2 * L * j, y + kes[i][0], kes[i][1]), 10, 1, renk("#6b7f88"));
    for (const e of [-1, 1]) { const Y = S.b("icToAlin"), P = [[-W, 0.12], [W, 0.12], [W, 0.96], [0, 1.37], [-W, 0.96]], uv = ([a, h]) => [0.5 + (e * a) / (2 * W), (h - 0.12) / 1.25], m = [0, 0.6]; for (let i = 0; i < 5; i++) { const p = P[i], q = P[(i + 1) % 5]; Y.dort(w(x + e * L, y + m[0], m[1]), w(x + e * L, y + p[0], p[1]), w(x + e * L, y + q[0], q[1]), w(x + e * L, y + q[0], q[1]), [...uv(m), ...uv(p), ...uv(q), ...uv(q)], B); } for (let i = 0; i < 6; i++) { const a = y - 0.4 + i * 0.16; S.b("icToSiva").geo(new THREE.SphereGeometry(0.045, 10, 6), new THREE.Matrix4().makeScale(0.6, 1, 1).setPosition(x + e * L, g + 0.795, -a), renk("#c0a45c"), 0.01); } }
    ortu(kes, x, y, L, 2, 8);
  }
  // Batıdaki cam korkuluk
  { const x = -1.98, a = -5.4, b = 5.0, n = 6; for (let i = 0; i < n; i++) { const p = a + ((b - a) * i) / n + 0.02, q = a + ((b - a) * (i + 1)) / n - 0.02; S.b("icKristalTo").dort(w(x, p, 0.06), w(x, q, 0.06), w(x, q, 0.98), w(x, p, 0.98), [0, 0, 1, 0, 1, 1, 0, 1], B); } S.kutu("icToAhsap", [x, (a + b) / 2], [0, 1], g, b - a, 0.09, 0.1, renk("#e8c9a4")); cubuk(S, "icToBakir", w(x, a, 0.985), w(x, b, 0.985), 0.008, renk("#cfd8d6"), 6); }
  // Künye: yalnız adı
  S.levha("SEYFEDDİN TORUMTAY", [1.02, -2.02], [1, 0], g + 0.42, 0.5, 0.12, "#1d4f86", "#ffffff"); cubuk(S, "icToBakir", w(1.0, -2.02, 0), w(1.0, -2.02, 0.42), 0.012, B, 6);
}

export function toCanli(o, S, K, sahne) {
  const M = toMalzeme(), g = o.G + FL, isik = new THREE.SpotLight("#fff6ea", 0, 16, 1.25, 0.9, 1.3); isik.position.set(1.6, g + 5.3, -3.2); isik.target.position.set(-0.4, g, 1.2); isik.castShadow = true; isik.shadow.mapSize.set(1024, 1024); isik.shadow.camera.near = 0.5; isik.shadow.camera.far = 14; isik.shadow.bias = -0.0015; isik.shadow.normalBias = 0.02; isik.shadow.radius = 5; K.add(isik, isik.target);
  const L = [["#f3f6ff", 0, 3.4, 4.2, 9, 13], ["#f6f7ff", 0, -4.2, 4.0, 9, 12]].map(([r, x, y, h, k, m]) => { const l = new THREE.PointLight(r, 0, m, 1.3); l.position.set(x, g + h, -y); l.userData.k = k; K.add(l); return l; });
  return icIsikla({
    isik, dolgu: L[0], icerde(x, y, h) { return h > g - 0.6 && h < g + 6.6 && ((Math.abs(x) < 3.12 && y > -6.3 && y < 6.45) || (x > 0 && x < 4.6 && Math.abs(y - DX) < 0.62)); },
    zaman(z) { const e = z.gece > 0.7 ? 0.8 : 1; isik.userData.g = 11 * e; for (const l of L) l.userData.g = l.userData.k * e; M.icToGun.emissiveIntensity = z.gece > 0.7 ? 0.03 : 1.1; },
    yak(a) { isik.intensity = a ? isik.userData.g ?? 11 : 0; for (const l of L) l.intensity = a ? l.userData.g ?? l.userData.k : 0; },
    ortam() { const rt = (this.rt ||= new THREE.WebGLCubeRenderTarget(256, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter })), kam = (this.kam ||= new THREE.CubeCamera(0.15, 60, rt)); kam.position.set(1.4, g + 2.6, 0.5); sahne.s.add(kam); const Q = Object.entries(M).filter(([a, m]) => a.startsWith("ic") && m.isMaterial).map((q) => q[1]); for (let i = 0; i < 2; i++) { kam.update(sahne.g, sahne.s); const p = sahne.pm.fromCubemap(rt.texture); for (const q of Q) { q.envMap = p.texture; q.envMapIntensity = i ? 1 : 0.9; q.needsUpdate = !this.pm1; } this.pm0?.dispose(); this.pm0 = p; } this.pm1 = true; sahne.s.remove(kam); }
  }, M, "icTo", { cevre: 0.62, dolgu: 0.62, ana: 1.4 });
}
