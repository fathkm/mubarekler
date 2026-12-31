// FATİH SULTAN MEHMED TÜRBESİ: giriş sundurması ve dalgalı saçağı. Kenar eğrisi iki fotoğraf birlikte çözülerek ölçüldü.
import * as THREE from "three";
import { renk, B, temel, cepheYap } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { yuz, sekilN } from "./bursa-ortak.js";

// Saçak kenarı: [öne uzaklık, yana uzaklık, yükseklik]; ön ortadan gövde duvarına
const KN = [[13.62, 0, 6.62], [13.95, 1.2, 6.6], [14.12, 2.35, 6.34], [14.0, 3.5, 6.04], [13.55, 4.5, 6.0], [12.6, 4.9, 6.14], [11.4, 4.95, 6.34], [10.2, 4.95, 6.38], [9.1, 5.05, 6.3], [8.2, 5.22, 6.5], [7.4, 5.4, 6.02], [6.4, 5.25, 5.62], [5.5, 4.72, 5.48]];
const egri = (() => { const c = new THREE.CatmullRomCurve3([...KN.slice(1).reverse().map(([a, b, h]) => new THREE.Vector3(a, -b, h)), ...KN.map((q) => new THREE.Vector3(...q))], false, "centripetal"); return (s) => c.getPoint((s + 12) / 24); })(); // s: -12..12

export function sundurma(S, { P, G, u, v, AP, BA, BW, GOVDE, T1, T2, yay }) {
  const a1 = AP + BA, BH = 5.6, YT = 0.9, W = [3.42, 2.42], yz = [[P(AP - 0.15, -BW / 2), P(a1, -BW / 2), 0], [P(a1, -BW / 2), P(a1, BW / 2), 1], [P(a1, BW / 2), P(AP - 0.15, BW / 2), 0]];
  S.b("fmTas").duz(GOVDE, null, G + 0.03, T2); temel(S, "fmTas", GOVDE, G, T1); S.silme("fmTas", GOVDE, G - 0.16, 0.3, 0.1, T2);
  yz.forEach(([a, b, on], i) => {
    const F = yuz(S, a, b, G), l = F.l, w = W[on ? 0 : 1], X = on ? 0 : (i ? -1 : 1) * (9.24 - (AP - 0.15 + a1) / 2), y = on ? 0.02 : YT, h = (on ? 5.12 : 5.05) - y, K = yay(w, y, h).map(([p, q]) => [p + X, q]);
    cepheYap(S, "fmTas", a, b, G, BH, [{ x: l / 2 + X, w, y, h, t: "yuvarlak", c: null, iz: "yok" }], { r: T1, kalin: 0.42, cam: false }); F.serit("fmTas", yay(w, 0, y + h).slice(2).map(([p, q]) => [p + X, q]).reverse(), -0.3, 0.035, { kapali: false, r: T2 });
    if (on) K.splice(1, 0, [-0.8, y], [-0.8, 2.2], [0.8, 2.2], [0.8, y]); // açık duran iki kanadın arası boştur
    F.pano(on ? "fmDogOn" : "fmDogYan", sekilN(K), -0.12, B); F.pano("fmCam", sekilN(K), -0.15, B); F.pano(on ? "fmDogOn" : "fmDogYan", sekilN(K), -0.18, B);
    if (on) for (const e of [-1, 1]) { F.kutu("fmTas", e * 1.32, 0, -0.16, 0.86, YT, 0.34, T1); F.kutu("fmTas", e * 1.32, YT - 0.08, -0.14, 0.92, 0.08, 0.42, T2); F.kutu("fmMaun", e * 0.86, 0, -0.15, 0.1, h - w / 2 + 0.02, 0.14); const q = F.at(e * 0.79, -0.58); S.kutu("fmMaun", q, F.n, G + 0.04, 0.78, 0.05, 2.12); for (const [k, m] of [[0.2, 0.55], [0.86, 0.55], [1.52, 0.5]]) S.kutu("fmMaun", F.at(e * 0.755, -0.58), F.n, G + k, 0.54, 0.03, m, renk("#c98a62")); }
    else { F.kutu("fmTas", X, YT - 0.1, 0.02, w + 0.16, 0.1, 0.46, T2); const e = i ? 1 : -1, k = X + (e * w) / 2; F.sek("fmTas", sekilN([[k, YT], [k, YT + 0.75], [k - e * 0.62, YT]]), -0.2, 0.2, T1); }
  });
  // Köşe sütunları: kare kaide, düz gövde, yaldızlı yapraklı başlık
  for (const b of [-1, 1]) for (const [a, tam] of [[a1 - 0.06, 1], [AP + 0.62, 0]]) { const c = P(a, b * (BW / 2 - (tam ? 0.06 : -0.02))), g = G; S.kutu("fmTas", c, u, g - 0.5, 0.8, 0.8, 0.72, T1); S.kutu("fmTas", c, u, g + 0.22, 0.7, 0.7, 0.58, T1); S.kutu("fmTas", c, u, g + 0.8, 0.8, 0.8, 0.1, T2);
    S.torna("fmAltin", c, [[0.28, g + 0.9], [0.29, g + 0.95], [0.24, g + 1]], 20, renk("#a8895a")); S.torna("fmTas", c, [[0.235, g + 0.98], [0.24, g + 1.1], [0.215, g + 3.5]], 24, T1, 1); S.torna("fmBas", c, [[0.23, g + 3.46], [0.25, g + 3.5], [0.225, g + 3.54], [0.24, g + 3.66], [0.29, g + 3.8], [0.36, g + 3.9]], 24); for (const [n, r, h, k] of [[10, 0.235, 3.64, 0.055], [10, 0.29, 3.79, 0.06]]) for (let i = 0; i < n; i++) { const t = ((i + (k > 0.057 ? 0.5 : 0)) / n) * 6.2832; S.b("fmBas").geo(new THREE.SphereGeometry(k, 7, 5), new THREE.Matrix4().makeRotationY(t).multiply(new THREE.Matrix4().makeScale(0.42, 1.9, 0.95)).setPosition(c[0] + Math.cos(t) * r, g + h, -(c[1] + Math.sin(t) * r))); } S.kutu("fmTas", c, u, g + 3.9, 0.82, 0.82, 0.12, T2); S.kutu("fmTas", c, u, g + 4.02, 0.7, 0.7, 0.3, T1); }

  // Saçak
  const M = 192, K = 9, tepe = [8.7, 0, 9.0], ic = (s) => { const t = Math.abs(s), e = Math.sign(s) || 1, b = BW / 2 + 0.02, q = (p, r, k) => [p[0] + (r[0] - p[0]) * k, p[1] + (r[1] - p[1]) * k, p[2] + (r[2] - p[2]) * k]; let r; if (t < 4.3) r = q([a1 + 0.02, 0, 5.56], [a1 + 0.02, b, 5.34], (t / 4.3) ** 1.4); else if (t < 9.6) r = q([a1 + 0.02, b, 5.34], [AP + 0.02, b, 5.46], (t - 4.3) / 5.3); else r = q([AP + 0.02, b, 5.46], [5.05, 4.35, 5.4], (t - 9.6) / 2.4); return [r[0], e * r[1], r[2]]; }, DN = ([a, b, h]) => [...P(a, b), G + h], kar = (p, q, t) => p.map((z, i) => z + (q[i] - z) * t);
  const D = [], I = []; for (let i = 0; i <= M; i++) { const s = -12 + (24 * i) / M, d = egri(s); D.push([d.x, d.y, d.z]); I.push(ic(s)); }
  const alt = (i, t) => { const r = kar(I[i], D[i], t); r[2] = I[i][2] + (D[i][2] - I[i][2]) * (0.45 * t + 0.55 * (1 - Math.cos(t * Math.PI)) / 2) + 0.1 * Math.sin(t * Math.PI); return DN(r); }, ust = (i, t) => { const d = [D[i][0], D[i][1], D[i][2] + 0.3], r = kar(d, tepe, t); r[2] = d[2] + (tepe[2] - d[2]) * (1.25 * t - 0.25 * t * t); return DN(r); };
  for (let i = 0; i < M; i++) {
    const U0 = 1 - i / M, U1 = 1 - (i + 1) / M; for (let k = 0; k < K; k++) { const a = k / K, b = (k + 1) / K; S.b("fmSacak").dort(alt(i, a), alt(i + 1, a), alt(i + 1, b), alt(i, b), [U0, a, U1, a, U1, b, U0, b]); S.b("kursun").dort(ust(i, a), ust(i + 1, a), ust(i + 1, b), ust(i, b), [i / 12, a * 2, (i + 1) / 12, a * 2, (i + 1) / 12, b * 2, i / 12, b * 2], KU); }
    const y = (q, h) => DN([q[0], q[1], q[2] + h]); S.b("kursun").dort(y(D[i], -0.03), y(D[i + 1], -0.03), y(D[i + 1], 0.3), y(D[i], 0.3), [i / 12, 0, (i + 1) / 12, 0, (i + 1) / 12, 0.2, i / 12, 0.2], renk("#55595f"));
    if (i % 6 === 3) { let p = null; for (let k = 0; k <= 8; k++) { const c = ust(i, k / 8.3); c[2] += 0.015; if (p) cubuk(S, "kursun", p, c, 0.028, [1.25, 1.22, 1.18], 5); p = c; } }
  }
  const t = P(tepe[0], 0), z = G + tepe[2]; S.torna("fmTasK", t, [[0.46, z - 0.16], [0.5, z - 0.02], [0.3, z + 0.12], [0.16, z + 0.2], [0.26, z + 0.38], [0.2, z + 0.52], [0.1, z + 0.6]], 20); S.alem(t, z + 0.5, 0.85);
  S.levha("FATİH SULTAN MEHMED HAN TÜRBESİ", P(a1 + 0.02, 0), u, G + 3.12, 1, 0.52, "#c8a23c", "#3a2a10"); cubuk(S, "demir", [...P(a1 + 0.9, 0.5), G + 5.75], [...P(a1 + 0.9, 0.5), G + 5.0], 0.012); S.torna("fmAltin", P(a1 + 0.9, 0.5), [[0.02, G + 4.8], [0.09, G + 4.86], [0.09, G + 4.96], [0.03, G + 5.02]], 12, renk("#c07a3a"));
}
const KU = [1.35, 1.33, 1.28];
