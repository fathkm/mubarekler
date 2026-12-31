// Gülçiçek Hatun Türbesi'nin içi: 6,40 m kenarlı süssüz oda, Türk üçgenleri, kubbe, dört yeşil sanduka.
// Dayanak: Dosseman'ın iç fotoğrafı ve KÜRE Ansiklopedi'deki tarif. Kubbenin iç fotoğrafı yok; sade sıvalı gösterildi.
import * as THREE from "three";
import { renk, B } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { yuz, sekilN, dortN, icKubbe, turkUcgen } from "./bursa-ortak.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { gcMalzeme, FL, FI, IA, IS, IN, BC, BN, PD, PG, PK, PY, PH, kemerN } from "./gulcicek-doku.js";

const ZU = 3.35, ZK = 4.55; // geçiş kuşağının altı ve üstü (iç zeminden)
export function gcIc(S, o) {
  const { P, G, SAN } = o, g = G + FI, w = (a, b, h) => [...P(a, b), g + h], uv4 = [0, 0, 0.25, 0, 0.25, 0.5, 0, 0.5];
  S.b("icGcYer").dort(w(-IA, IS, 0), w(IA, IS, 0), w(IA, IN, 0), w(-IA, IN, 0), [0, 0, 1.6, 0, 1.6, 1.6, 0, 1.6], B);
  // İç yüzler: dışı sağda sayılır, bu yüzden ters yönde dolaşılır
  const FD = yuz(S, P(IA, IN), P(IA, IS), g), FG = yuz(S, P(IA, IS), P(-IA, IS), g), FB = yuz(S, P(-IA, IS), P(-IA, IN), g), FN = yuz(S, P(-IA, IN), P(IA, IN), g), y0 = PY - FI, W2 = 0.62;
  const kem = (x, W, H, y, alt) => [[x - W, alt], [x + W, alt], ...kemerN(W, H, y, 20, x).reverse()], duvar = (F, L, kapi) => {
    F.yuzey("icGcSiva", sekilN(dortN(-IA, IA, 0, ZU + 0.02), [...L.map((x) => kem(x, W2, 0.62, y0 + PH + 0.2, y0 - 0.05)), ...(kapi ? [dortN(-0.56, 0.56, 0.002, 2.15)] : [])]), 0, 0.25);
    for (const x of L) nis(F, x);
  };
  // Pencere nişi: üstü sığ kemerli, altta derin; mermer söve, ahşap kanat
  function nis(F, x) {
    const V = (u, h, z) => F.V(x + u, h, -z), a = y0 - 0.05, t = y0 + PH + 0.12, k = kemerN(W2, 0.62, y0 + PH + 0.2, 20, 0), Y = S.b("icGcSiva"), D = 0.46, i2 = 0.53; for (let i = 0; i < 20; i++) Y.dort(V(...k[i], 0), V(...k[i + 1], 0), V(...k[i + 1], 0.045), V(...k[i], 0.045), uv4, renk("#ffffff")); F.yuzey("icGcSiva", sekilN([[x - W2, t], [x + W2, t], [x + W2, y0 + PH + 0.2], ...kemerN(W2, 0.62, y0 + PH + 0.2, 20, x).slice(1, -1).reverse(), [x - W2, y0 + PH + 0.2]]), -0.045, 0.25);
    for (const s of [-1, 1]) { Y.dort(V(s * W2, a, 0), V(s * i2, a, D), V(s * i2, t, D), V(s * W2, t, 0), uv4, B); S.b("icGcMermer").dort(V(s * i2, a, D - 0.12), V(s * 0.4, a, D - 0.02), V(s * 0.4, t, D - 0.02), V(s * i2, t, D - 0.12), uv4, B); } Y.dort(V(-W2, t, 0), V(W2, t, 0), V(i2, t, D), V(-i2, t, D), uv4, renk("#f1eff0")); Y.dort(V(-W2, a, 0), V(W2, a, 0), V(i2, a, D), V(-i2, a, D), uv4, B); S.b("icGcMermer").dort(V(-i2, t - 0.1, D - 0.1), V(i2, t - 0.1, D - 0.1), V(i2, t, D - 0.1), V(-i2, t, D - 0.1), uv4, B);
    F.dik("icGcGun", x - 0.42, x + 0.42, a, t, -D - 0.02); for (let i = 1; i < 6; i++) F.kutu("icGcDemir", x - 0.42 + i * 0.14, a, -D + 0.01, 0.02, t - a, 0.02); for (let j = 1; j < 13; j++) { const h = a + ((t - a) * j) / 13; F.kutu("icGcDemir", x, h, -D + 0.01, 0.84, 0.02, 0.02); for (let i = 1; i < 6; i++) F.kutu("icGcDemir", x - 0.42 + i * 0.14, h - 0.012, -D + 0.01, 0.042, 0.042, 0.042); }
    const ah = (u, h, L, H) => F.kutu("icGcAhsap", x + u, h, -D + 0.08, L, H, 0.06); for (const s of [-1, 1]) { ah(s * 0.385, a, 0.075, t - a - 0.02); ah(s * 0.045, a, 0.07, t - a - 0.02); } for (const q of [0, 0.32, 0.64, 0.955]) ah(0, a + q * (t - a), 0.8, 0.07); F.kutu("icGcDuz", x + 0.04, a + 0.85, -D + 0.125, 0.03, 0.16, 0.02, renk("#dcdcd8")); F.kutu("icGcDuz", x + 0.03, a + 0.93, -D + 0.15, 0.1, 0.022, 0.02, renk("#dcdcd8"));
  }
  duvar(FD, PD.map((b) => BC - b)); duvar(FB, PD.map((b) => b - BC)); duvar(FG, PG.map((a) => -a)); duvar(FN, PK, 1);
  // Kapı geçidi ve içeri açık iki kanat
  for (const s of [-1, 1]) { S.b("icGcMermer").dort(w(s * 0.56, IN, 0), w(s * 0.47, BN - 0.85, 0), w(s * 0.47, BN - 0.85, 2.15), w(s * 0.56, IN, 2.15), uv4, B); S.b("icGcSiva").dort(w(s * 0.465, BN - 0.85, 0), w(s * 0.465, BN - 0.42, 0), w(s * 0.465, BN - 0.42, 1.95), w(s * 0.465, BN - 0.85, 1.95), uv4, B); const c = P(s * 0.82, IN - 0.04); S.kutu("icGcAhsap", c, P(1, 0).map((v, i) => v - P(0, 0)[i]), g + 0.02, 0.45, 0.045, 1.82); for (const h of [0.12, 0.72, 1.28]) S.kutu("icGcAhsap", P(s * 0.82, IN - 0.07), P(1, 0).map((v, i) => v - P(0, 0)[i]), g + h, 0.33, 0.025, 0.42, renk("#e2c3a4")); }
  S.b("icGcSiva").dort(w(-0.56, IN, 2.15), w(0.56, IN, 2.15), w(0.47, BN - 0.42, 1.85), w(-0.47, BN - 0.42, 1.85), uv4, B); S.b("icGcMermer").dort(w(-0.56, IN - 0.02, 0.004), w(0.56, IN - 0.02, 0.004), w(0.56, IN + 0.06, 0.004), w(-0.56, IN + 0.06, 0.004), uv4, B); S.b("icGcMermer").dort(w(-0.56, IN + 0.06, -0.196), w(0.56, IN + 0.06, -0.196), w(0.47, BN + 0.02, -0.196), w(-0.47, BN + 0.02, -0.196), uv4, B); S.b("icGcMermer").dort(w(0.56, IN + 0.06, -0.2), w(-0.56, IN + 0.06, -0.2), w(-0.56, IN + 0.06, 0.004), w(0.56, IN + 0.06, 0.004), uv4, B); /* alçak lentonun altından geçilsin diye iç zemine kapının iç kenarında bir basamakla çıkılır */ void FL;
  // Türk üçgenleri ve kubbe
  const m = P(0, BC), kare = (t) => { const f = t * 2 * Math.PI + Math.PI / 4, c = Math.cos(f), s = Math.sin(f), k = IA / Math.max(Math.abs(c), Math.abs(s)); return w(c * k, BC + s * k, ZU); }, halk = (t) => { const f = t * 2 * Math.PI + Math.PI / 4; return w(3.12 * Math.cos(f), BC + 3.12 * Math.sin(f), ZK); };
  turkUcgen(S, "icGcSiva", kare, halk, 24, 0.09, m, {}); S.torna("icGcSiva", m, [[3.13, g + ZK - 0.03], [3.05, g + ZK], [3.05, g + ZK + 0.09], [3.12, g + ZK + 0.13]], 64, B, 5); icKubbe(S, "icGcSiva", m, g + ZK + 0.12, 3.12, 2.72, B, 56, 14);
  // Dört sanduka: dik kenarlı, sırtı sivri kemer kesitli, yeşil boyalı
  const YE = ["#46604f", "#474f4b", "#434f4a", "#495752"]; SAN.forEach((b, i) => sanduka(0.75, b, i === 0 ? 1.1 : 1.2, 0.54, i === 0 ? 0.92 : 0.86, renk(YE[i])));
  function sanduka(a, b, L, W, H, c) {
    const K = [[-W, 0], [-W, 0.33]]; for (let i = 1; i <= 16; i++) { const t = i / 16; K.push([-W * (1 - t) * (1 + 0.16 * t), 0.33 + (H - 0.33) * t ** 0.96]); } const Kt = [...K, ...K.slice(0, -1).reverse().map(([x, y]) => [-x, y])], N = Kt.length - 1; for (let i = 0; i < N; i++) S.b("icGcSanduka").dort(w(a - L, b + Kt[i][0], Kt[i][1]), w(a + L, b + Kt[i][0], Kt[i][1]), w(a + L, b + Kt[i + 1][0], Kt[i + 1][1]), w(a - L, b + Kt[i + 1][0], Kt[i + 1][1]), [0, 0, 0.5, 0, 0.5, 0.1, 0, 0.1], c.map((v) => v * (i < 18 ? 0.94 : 1.04))); for (const s of [-1, 1]) for (let i = 0; i < N; i++) S.b("icGcSanduka").dort(w(a + s * L, b, 0), w(a + s * L, b + Kt[i][0], Kt[i][1]), w(a + s * L, b + Kt[i + 1][0], Kt[i + 1][1]), w(a + s * L, b + Kt[i + 1][0], Kt[i + 1][1]), [0, 0, 0.1, 0, 0.1, 0.1, 0.1, 0.1], c.map((v) => v * 1.4));
    if (b < 0) { const x = a + L * 0.62; ag(S.b("icGcKumas"), (i, j) => { const q = Kt[2 + i], k = Math.max(0, 1 - Math.abs(i - (N - 4) / 2) / ((N - 4) / 2)); return w(x - 0.2 + j * 0.055 + 0.05 * Math.sin(i * 0.5 + j), b + q[0] * 1.02, q[1] + 0.012 + 0.008 * Math.sin(j * 2.1 + i) * (0.4 + k)); }, N - 4, 7, (i, j) => { const t = 0.85 + 0.25 * Math.sin(j * 2.1 + i * 0.4); return [t, t, t]; }); }
  }
  // Yerde katlanmış örtü
  ag(S.b("icGcKumas"), (i, j) => { const t = (i / 18) * 2 * Math.PI, q = j / 7; return w(-0.95 + 0.27 * (1 - q * 0.8) * Math.cos(t) * (1 + 0.1 * Math.sin(3 * t)), SAN[0] - 0.74 + 0.17 * (1 - q * 0.8) * Math.sin(t), 0.004 + 0.13 * Math.sin((q * Math.PI) / 2) + 0.01 * Math.sin(4 * t + j)); }, 18, 7, renk("#c9e4d6"));
  // Küçük çerçeveler: yazıları okunamadığından bezeme
  const cer = (F, x, h) => { F.kutu("icGcDuz", x, h, 0.012, 0.34, 0.24, 0.024, renk("#1d1a18")); F.kutu("icGcDuz", x, h + 0.02, 0.022, 0.3, 0.2, 0.012, renk("#7d4a35")); F.kutu("icGcDuz", x, h + 0.05, 0.03, 0.09, 0.14, 0.004, renk("#d2ab4e")); for (const s of [-1, 1]) F.kutu("icGcDuz", x + s * 0.1, h + 0.06, 0.03, 0.045, 0.1, 0.004, renk("#d9c7a2")); }; cer(FD, BC - (PD[0] + PD[1]) / 2, 1.85); cer(FD, -2.85, 1.95); cer(FN, -1.1, 1.75);
  // Kubbeden sarkan tek ampul
  cubuk(S, "icGcDemir", w(0, BC, 2.9), w(0, BC, ZK + 2.8), 0.008, B, 5); S.torna("icGcKure", P(0, BC), [[0.01, g + 2.68], [0.09, g + 2.74], [0.12, g + 2.83], [0.08, g + 2.93], [0.02, g + 2.96]], 16);
}

export function gcCanli(o, S, K, sahne) {
  const M = gcMalzeme(), g = o.G + FI, p = (a, b, h) => { const [x, y] = o.P(a, b); return [x, g + h, -y]; }, isik = new THREE.SpotLight("#f3f5ff", 0, 14, 1.2, 0.9, 1.3); isik.position.set(...p(2.6, 0.6, 3.4)); isik.target.position.set(...p(-0.6, -2.8, 0)); isik.castShadow = true; isik.shadow.mapSize.set(1024, 1024); isik.shadow.camera.near = 0.4; isik.shadow.camera.far = 12; isik.shadow.bias = -0.0015; isik.shadow.normalBias = 0.02; isik.shadow.radius = 6; K.add(isik, isik.target);
  const L = [["#f2f5ff", 0, -2, 4.6, 3.6, 12], ["#fdf6ec", -1.6, -0.2, 2.6, 2.2, 9]].map(([r, a, b, h, k, m]) => { const l = new THREE.PointLight(r, 0, m, 1.3); l.position.set(...p(a, b, h)); l.userData.k = k; K.add(l); return l; });
  return {
    isik, dolgu: L[0], icerde(x, y, h) { const [a, b] = o.ab(x, y); return h > g - 0.6 && h < g + 7.6 && ((Math.abs(a) < IA + 0.02 && b > IS && b < IN + 0.02) || (Math.abs(a) < 0.6 && b >= IN && b < BN - 0.3)); },
    zaman(z) { const e = z.gece > 0.7 ? 0.75 : 1; isik.userData.g = 4.2 * e; for (const l of L) l.userData.g = l.userData.k * e; M.icGcGun.emissiveIntensity = z.gece > 0.7 ? 0.03 : 1.25; },
    yak(a) { isik.intensity = a ? isik.userData.g ?? 9 : 0; for (const l of L) l.intensity = a ? l.userData.g ?? l.userData.k : 0; },
    ortam() { const rt = (this.rt ||= new THREE.WebGLCubeRenderTarget(256, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter })), kam = (this.kam ||= new THREE.CubeCamera(0.15, 60, rt)); kam.position.set(...p(-1.6, -1.4, 2.3)); sahne.s.add(kam); const Q = Object.entries(M).filter(([a, m]) => a.startsWith("ic") && m.isMaterial).map((q) => q[1]); for (let i = 0; i < 2; i++) { kam.update(sahne.g, sahne.s); const q2 = sahne.pm.fromCubemap(rt.texture); for (const q of Q) { q.envMap = q2.texture; q.envMapIntensity = i ? 1 : 0.9; q.needsUpdate = !this.pm1; } this.pm0?.dispose(); this.pm0 = q2; } this.pm1 = true; sahne.s.remove(kam); }
  };
}
