// KARACA BEY TÜRBESİ, İÇ MEKÂN: krem sıvalı sekizgen oda, traverten seki üstünde yeşil atlasla örtülü, beşik tepeli üç sanduka.
// Dayanak: Dosseman'ın 2011 iç fotoğrafı (CC BY-SA 4.0). Kubbe içi, kapı yanındaki duvarlar ve sekinin güney ucu görünmüyor; sade bırakıldı (tahmin).
import * as THREE from "three";
import { renk, B } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { yum, icKubbe } from "./bursa-ortak.js";
import { duzM, ag } from "./uc-kumbetler-orgu.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { sivN } from "./ahmed-gazi-becin-ortak.js";
import { kar, PI } from "./akdede-orgu.js";
import { kcMalzeme, A } from "./karacabey-doku.js";
import { PEN, UST, AZ } from "./karacabey.js";

const SV = renk("#d2bfa9"), AH = renk("#5b4136"), YS = renk("#0c5a2c"), T8 = Math.tan(PI / 8), e8 = A.IC * T8, KY = 7.5;
const SX = [-1.95, 1.95], SY = [-3.05, 0.75], SH = 0.56, SAN = [-1.2, 0.02, 1.24]; // seki (a, b), yüksekliği, sandukaların a konumu
export function kcIc(S, o) {
  const { P, C, g } = o, r = rasgele(1444), cep = !!S.cep, w = (a, b, h) => [...P(a, b), g + h], T = takim(S, "ic", { r, L: [B], dz: B }), { pano, yanlar, kutu } = T, IM = (k) => { const M = duzM(C, AZ(k), A.IC, g); return (u, h, d = 0) => M(-u, h, -d); }, kal = A.AP - A.IC;
  const sek = (n) => Array.from({ length: 8 }, (_, i) => { const t = PI / 8 + (i * PI) / 4, q = n / Math.cos(PI / 8); return P(q * Math.sin(t), q * Math.cos(t)); }).reverse(); S.b("icHali").duz(sek(A.IC), null, g + 0.004, B, 1.1);
  for (let k = 0; k < 8; k++) {
    const M = IM(k), D = [], W = PEN.w + 0.13, y0 = PEN.h0 + 0.12, y1 = PEN.h1 + 0.08, ns = [[-W, y0], [W, y0], [W, y1 + 0.12], ...sivN(W, 0.56, y1 + 0.12, 16).reverse().slice(1)], U = UST.w + 0.05, uk = [[-U, UST.h0 - 0.05], [U, UST.h0 - 0.05], [U, UST.y], ...sivN(U, UST.H + 0.05, UST.y, 16).reverse().slice(1)];
    if (k) D.push(ns); D.push(uk); const kp = [[-0.56, 0], [-0.56, 1.86], ...Array.from({ length: 11 }, (_, i) => { const t = PI * (1 - (i + 1) / 12); return [0.56 * Math.cos(t), 1.86 + 0.25 * Math.sin(t)]; }), [0.56, 1.86], [0.56, 0]], dis = k ? [[-e8, 0], [e8, 0], [e8, KY], [-e8, KY]] : [[-e8, 0], ...kp, [e8, 0], [e8, KY], [-e8, KY]]; pano("icSiva", M, dis, 0, kar(SV, 0.97 + (k % 2) * 0.04), undefined, D); kutu("icTraverten", M, k ? 0 : -1.05, 0, k ? 2 * e8 : 0.9, 0.13, 0, 0.02, renk("#8b7566")); if (!k) kutu("icTraverten", M, 1.05, 0, 0.9, 0.13, 0, 0.02, renk("#8b7566")); if (!k) yanlar("icSiva", M, kp, 0, -0.68, kar(SV, 0.85));
    if (k) { // derin pencere nişi: ahşap hatılın üstü sağır sivri kemer
      const g1 = -kal + 0.55, w2 = PEN.w; yanlar("icSiva", M, [...ns, ns[0]], 0, g1, kar(SV, 0.97)); pano("icSiva", M, [[-W, y1], [W, y1], [W, y1 + 0.12], ...sivN(W, 0.56, y1 + 0.12, 16).reverse().slice(1)], -0.2, kar(SV, 0.93)); kutu("icAhsap", M, 0, y1 - 0.02, 2 * W, 0.045, g1, -0.12, kar(AH, 1.25)); kutu("icSiva", M, 0, y0 - 0.03, 2 * W + 0.02, 0.035, g1, 0.04, renk("#ddd6cb")); pano("icGun", M, [[-W, y0], [W, y0], [W, y1], [-W, y1]], g1, B, (u, h) => [u, h]);
      for (const s of [-1, 1]) kutu("icAhsap", M, s * (W - 0.045), y0, 0.09, y1 - y0, g1, g1 + 0.09, AH); for (const h of [y0, y1 - 0.1]) kutu("icAhsap", M, 0, h, 2 * W, 0.09, g1, g1 + 0.09, AH); for (let i = 1; i < 4; i++) cubuk(S, "icMetal", M(-W + (i * W) / 2, y0, g1 + 0.02), M(-W + (i * W) / 2, y1, g1 + 0.02), 0.009, renk("#4a4d4e"), 4); for (let i = 1; i < 6; i++) cubuk(S, "icMetal", M(-W, y0 + ((y1 - y0) * i) / 6, g1 + 0.02), M(W, y0 + ((y1 - y0) * i) / 6, g1 + 0.02), 0.009, renk("#4a4d4e"), 4); void w2; }
    { const g1 = -0.42, H = [], a = 0.155, q = 0.056; yanlar("icSiva", M, [...uk, uk[0]], 0, g1, kar(SV, 1.02)); pano("icGun", M, uk, g1 - 0.05, B); for (let j = 0; j < 14; j++) for (let i = -3; i <= 3; i++) { const x = (i + (j & 1) * 0.5) * a, y = UST.h0 + 0.12 + j * a * 0.74, y2 = UST.y + UST.H * Math.sqrt(Math.max(0, 1 - ((Math.abs(x) + q) / U) ** 2)); if (Math.abs(x) > U - q - 0.03 || y + q * 1.3 > y2 - 0.03) continue; H.push(Array.from({ length: 8 }, (_, z) => { const t = (z / 8) * 2 * PI; return [x + q * Math.cos(t), y + q * 1.3 * Math.sin(t)]; })); } pano("icSiva", M, uk, g1, renk("#ece9e2"), undefined, H); }
  }
  // Sekizgenden kubbeye yumuşak geçiş
  { const N = 64, m = 8, KR = A.IC - 0.05; ag(S.b("icSiva"), (i, j) => { const f = (i / N) * 2 * PI, v = (((f + PI / 8) % (PI / 4)) + PI / 4) % (PI / 4) - PI / 8, t = j / m, a = A.IC / Math.cos(v), q = a + (KR - a) * yum(0, 1, t); return w(q * Math.sin(f), q * Math.cos(f), KY + 0.55 * t); }, N, m, SV, (i, j) => [i / 8, j / 8]); icKubbe(S, "icSiva", C, g + KY + 0.55, KR, 2.6, kar(SV, 1.06)); }
  // Seki: traverten yüzler
  o.eng.push([SX[0], SX[1], SY[0], SY[1]]); const ek = [[SX[0], SY[0]], [SX[1], SY[0]], [SX[1], SY[1]], [SX[0], SY[1]]], TR = renk("#a98c74"); ek.forEach((p, i) => { const q = ek[(i + 1) % 4], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.round(L / 1.25); for (let k = 0; k < n; k++) { const f = (t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], a = f(k / n + 0.0015), b = f((k + 1) / n - 0.0015); S.b("icTraverten").dort(w(...b, 0), w(...a, 0), w(...a, SH), w(...b, SH), [r(), 0, r() * 0.1 + 0.3, 0, 0.3, 0.14, 0, 0.14], kar(TR, 0.94 + r() * 0.1)); } }); S.b("icTraverten").duz([P(SX[0], SY[0]), P(SX[1], SY[0]), P(SX[1], SY[1]), P(SX[0], SY[1])], null, g + SH - 0.02, kar(TR, 0.8));
  // Yeşil atlas: tek örtü sandukaların üstünden aşar, kıyılardan düzensiz sarkar
  { const nx = cep ? 90 : 210, ny = cep ? 70 : 160, x0 = SX[0] - 0.3, x1 = SX[1] + 0.3, y0 = SY[0] - 0.05, y1 = SY[1] + 0.32, bask = (a, b) => 0.5 + 0.5 * Math.sin(a * 3.1 + 2 * Math.sin(b * 1.9)) * Math.sin(b * 2.7 + 1.4 * Math.sin(a * 2.3)), kiv = (a, b) => 0.007 * Math.sin(b * 31 + 5 * Math.sin(a * 2.4)) * bask(a, b) + 0.006 * Math.sin(a * 24 + 4 * Math.sin(b * 3.1)) * bask(b, a), h = (a, b) => { let z = SH + 0.04; for (const q of SAN) { const on = Math.max(0, b - 0.0), arka = Math.max(0, -2.78 - b), t = Math.max(0, 0.72 - Math.abs(a - q) * 1.42 - on * 1.35 - arka * 2.4 - 0.03 * (b + 1.4)); z = Math.max(z, SH + 0.04 + (t < 0.12 ? (t * t) / 0.24 : t - 0.06)); } return z; };
    const F = (i, j) => { let a = x0 + ((x1 - x0) * i) / nx, b = y0 + ((y1 - y0) * j) / ny, d = 0, A2 = a, B2 = b; const sa = 0.22 + 0.13 * Math.sin(a * 2.7 + 1) * Math.sin(a * 1.1), sb = 0.2 + 0.1 * Math.sin(b * 3.3); if (b > SY[1] + 0.02) { const t = (b - SY[1] - 0.02) / 0.3; d += t * sa; B2 = SY[1] + 0.025 + 0.03 * Math.sin(a * 13 + 2 * Math.sin(a * 3)) * t + 0.03 * t; } if (a < SX[0] - 0.02) { const t = (SX[0] - 0.02 - a) / 0.28; d = Math.max(d, t * sb); A2 = SX[0] - 0.025 - 0.03 * t + 0.03 * Math.sin(b * 12) * t; } if (a > SX[1] + 0.02) { const t = (a - SX[1] - 0.02) / 0.28; d = Math.max(d, t * sb); A2 = SX[1] + 0.025 + 0.03 * t + 0.03 * Math.sin(b * 11) * t; } const y = h(a, b); return w(A2, B2, y + kiv(a, b) * (y > SH + 0.05 ? 0.8 : 1.2) - d); };
    ag(S.b("icSaten"), F, nx, ny, YS, (i, j) => [i / 20, j / 20]); }
  // Baş uçlarında sırma işlemeli koyu yeşil örtüler
  for (const q of SAN) for (const s of [-1, 1]) { const n = 10, m = 8, L = 1.02, z = (d) => SH + 0.71 - d * 1.42; ag(S.b("icOrtu"), (i, j) => { const b = -2.55 + (L * i) / n, d = 0.0 + (0.37 * j) / m; return w(q + s * d, b, z(d) - 0.03 * (b + 1.4) + 0.012 + 0.006 * Math.sin(i * 1.7 + j)); }, n, m, B, (i, j) => [i / n, 0.5 + (s * j) / m / 2]); for (const b of [-2.55, -2.55 + L]) for (const [d0, d1] of [[0, 0.37]]) cubuk(S, "icBoya", w(q + s * d0, b, z(d0) - 0.03 * (b + 1.4) + 0.018), w(q + s * d1, b, z(d1) - 0.03 * (b + 1.4) + 0.018), 0.012, renk("#a87c2e"), 5); }
  // Pencere önündeki levha, priz, kilimler
  { const M = IM(4); kutu("icBoya", M, 0.72, 0.62, 0.52, 0.39, 0.02, 0.035, renk("#155c34")); pano("icLevha", M, [[0.46, 0.62], [0.98, 0.62], [0.98, 1.01], [0.46, 1.01]], 0.037, B, (u, h) => [(u - 0.46) / 0.52, (h - 0.62) / 0.39]); kutu("icBoya", M, 1.05, 1.55, 0.09, 0.09, 0, 0.012, renk("#e6e4df")); }
  for (const [a, b, t, L, H] of [[-2.72, -0.3, 0.03, 2.6, 0.95], [-0.9, 1.95, 1.62, 2.4, 1.0], [2.75, -0.2, -0.04, 2.4, 0.9]]) { const c = Math.cos(t), s = Math.sin(t), G = (x, y) => w(a + x * c - y * s, b + x * s + y * c, 0.014); S.b("icKilim").dort(G(-H / 2, -L / 2), G(H / 2, -L / 2), G(H / 2, L / 2), G(-H / 2, L / 2), [0, 0, 1, 0, 1, 1, 0, 1], B); }
  for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) S.kutu("icTug", P(-1.75 + i * 0.44, 0.95 + j * 0.3 + (i % 2) * 0.05), [Math.cos(0.5), Math.sin(0.5)], g, 0.42, 0.27, 0.01, kar(renk("#6d4a3e"), 0.85 + r() * 0.25));
  // sade tek ampullü sarkıt (tahmin)
  cubuk(S, "icMetal", [...C, g + KY + 3.1], [...C, g + 3.6], 0.008, renk("#2b2b2b"), 5); S.torna("icMetal", C, [[0.02, g + 3.68], [0.05, g + 3.62], [0.055, g + 3.55]], 12, renk("#4a3a22")); S.torna("icAmpul", C, [[0.05, g + 3.55], [0.09, g + 3.46], [0.09, g + 3.38], [0.05, g + 3.3], [0.004, g + 3.28]], 16);
}
/* ================= Işık ================= */
export function kcCanli(o, S, Kk, sahne) {
  const M = kcMalzeme(), { g } = o, w = (a, b, h) => { const q = o.P(a, b); return [q[0], g + h, -q[1]]; }, isik = new THREE.SpotLight("#fff0dc", 0, 16, 1.3, 0.85, 1.05), dolgu = new THREE.PointLight("#f0f3ff", 0, 14, 1.0), yan = new THREE.PointLight("#fff1e0", 0, 14, 1.1), ey = new THREE.PointLight("#4dff86", 0, 4.5, 1.4);
  isik.castShadow = true; isik.shadow.mapSize.set(1024, 1024); isik.shadow.camera.near = 0.3; isik.shadow.camera.far = 10; isik.shadow.bias = -0.0015; isik.shadow.normalBias = 0.03; isik.shadow.radius = 5; isik.position.set(...w(-1.6, 1.2, 5.6)); isik.target.position.set(...w(0.3, -1, 0.4)); dolgu.position.set(...w(-2.2, -1.2, 2.4)); yan.position.set(...w(1.8, 1.9, 2.6)); ey.position.set(...w(-0.1, 5.0, 3.0)); ey.intensity = 1.6; Kk.add(isik, isik.target, dolgu, yan, ey); isik.target.updateMatrixWorld();
  return {
    isik, dolgu,
    icerde(x, y, h) { if (h < g - 0.4 || h > g + 11) return false; const [a, b] = o.ab(x, y); return o.uzak(a, b) < A.IC + 0.02 || (Math.abs(a) < 0.56 && b > 0 && b < A.IC + 0.4); },
    zaman(z) { const n = z.gece > 0.7, e = n ? 0.03 : z.gece > 0.1 ? 0.4 : 1; isik.userData.g = n ? 13 : 10; dolgu.userData.g = 4.4; yan.userData.g = 4.4; ey.intensity = n ? 4 : z.gece > 0.1 ? 2.6 : 1.2; M.icGun.emissiveIntensity = 1.05 * e; M.icAmpul.emissiveIntensity = n ? 1.6 : 0.4; },
    yak(a) { for (const l of [isik, dolgu, yan]) l.intensity = a ? l.userData.g ?? 6 : 0; },
    ortam() { const rt = (this.rt ||= new THREE.WebGLCubeRenderTarget(S.cep ? 128 : 256, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter })), kam = (this.kam ||= new THREE.CubeCamera(0.12, 60, rt)); kam.position.set(...w(0, 1.4, 2.4)); sahne.s.add(kam); const L = Object.entries(M).filter(([k]) => k.startsWith("ic")).map((q) => q[1]); for (let i = 0; i < 2; i++) { kam.update(sahne.g, sahne.s); const p = sahne.pm.fromCubemap(rt.texture); for (const q of L) { q.envMap = p.texture; q.envMapIntensity = i ? 1 : 0.8; q.needsUpdate = !this.pm1; } this.pm0?.dispose(); this.pm0 = p; } this.pm1 = true; sahne.s.remove(kam); }
  };
}
