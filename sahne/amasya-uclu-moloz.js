// Taş taş kabartmalı moloz yüz: her taş, dağınık çekirdeklerin komşuluk hücresinden kesilen köşeli bir kaya parçasıdır; aralarında geride kalan harç. (Kadılar'ın bahçe duvarları, fotoğraflardan)
import { renk } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cokGur } from "./halime-hatun-doga.js";

const TASLAR = ["#e6dece", "#d8cebc", "#efe9dc", "#cbbfa9", "#ddd1bb", "#e8dfcf", "#bfb09a", "#dcc7ad"], HARC = "#9a8e7e";
const kes = (Q, a, b, c) => { const O = []; for (let i = 0; i < Q.length; i++) { const p = Q[i], q = Q[(i + 1) % Q.length], d = a * p[0] + b * p[1] - c, e = a * q[0] + b * q[1] - c; if (d <= 0) O.push(p); if (d < 0 !== e < 0 && d !== e) { const t = d / (d - e); O.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } } return O; };
// M(u, h, d): yüz çerçevesi; ust(u): üst kenar; bos(u, h): açıklıklar (taş konmaz)
export function molozYuz(S, Y, M, [u0, u1], [h0, ust], { boy = 0.27, tohum = 1, bos = () => false, kaba = 0.05, geri = -0.03, harc = 0.012, ton = () => 1, renkler = TASLAR, harcRenk = HARC, delik = null } = {}) {
  const r = rasgele(4000 + tohum), k = S.cep ? boy * 1.3 : boy, a = k * 1.22, b = k * 0.86, T = renkler.map((c) => renk(c)), Hr = renk(harcRenk), hU = Math.max(ust(u0), ust(u1)), nu = Math.ceil((u1 - u0) / a), nh = Math.ceil((hU - h0) / b), P = [];
  const o = M(0, 0, 0), ex = M(1, 0, 0).map((v, i) => v - o[i]), ez = M(0, 0, 1).map((v, i) => v - o[i]), nor = (x, y, z) => { const l = Math.hypot(x, y, z), v = [ex[0] * x + ez[0] * z, ex[1] * x + ez[1] * z, y]; return [v[0] / l, v[2] / l, -v[1] / l]; };
  for (let j = -1; j <= nh; j++) { P[j + 1] = []; for (let i = -1; i <= nu; i++) { const kc = r() < 0.16 ? 1.3 : r() < 0.35 ? -0.7 : 0; P[j + 1][i + 1] = [u0 + (i + 0.5 + (j & 1) * 0.5 - 0.25 + (r() - 0.5) * 0.95) * a, h0 + (j + 0.5 + (r() - 0.5) * 0.8) * b, kc]; } }
  const isaret = Math.sign((ex[0] * 0 + 1) || 1);
  for (let j = 0; j < nh; j++) for (let i = 0; i < nu; i++) {
    const c = P[j + 1][i + 1]; if (c[0] < u0 + 0.03 || c[0] > u1 - 0.03 || c[1] < h0 || c[1] > ust(c[0]) - 0.04 || bos(c[0], c[1])) continue;
    let Q = [[u0, h0], [u1, h0], [u1, ust(u1)], [u0, ust(u0)]]; for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) { const q = P[j + 1 + y]?.[i + 1 + x]; if (!q || q === c) continue; const dx = q[0] - c[0], dy = q[1] - c[1], l = Math.hypot(dx, dy), g = l / 2 - harc - 0.012 * r() + (c[2] - q[2]) * k * 0.13; Q = kes(Q, dx / l, dy / l, (dx / l) * c[0] + (dy / l) * c[1] + g); if (Q.length < 3) break; }
    if (Q.length < 3) continue;
    // Köşeleri kır
    const K = []; for (let z = 0; z < Q.length; z++) { const p = Q[(z + Q.length - 1) % Q.length], q = Q[z], s = Q[(z + 1) % Q.length], f = 0.14 + r() * 0.17; K.push([q[0] + (p[0] - q[0]) * f, q[1] + (p[1] - q[1]) * f], [q[0] + (s[0] - q[0]) * f, q[1] + (s[1] - q[1]) * f]); }
    if (delik && K.some((q) => delik(q[0], q[1]))) continue;
    const m = K.reduce((s, q) => [s[0] + q[0] / K.length, s[1] + q[1] / K.length], [0, 0]), D = kaba * (0.45 + r() * 0.75), t = T[(r() * T.length) | 0], v = (0.8 + r() * 0.3) * ton(m[0], m[1]) * (0.88 + 0.24 * cokGur(m[0] * 0.8 + tohum, m[1] * 0.9, 3)), ex2 = (r() - 0.5) * 0.55, ey2 = (r() - 0.4) * 0.6, B = Y.p.length / 3, n = K.length;
    const koy = (q, d, N, w) => Y.v(...M(q[0], q[1], d), N, q[0] / 1.5, q[1] / 1.5, t.map((z) => z * v * w));
    koy(m, D, nor(ex2, ey2, 1), 1.04); for (const [f, d, w, e] of [[0.74, 0.95, 1, 0.16], [0.94, 0.62, 0.95, 0.9], [1, -0.1, 0.5, 3]]) for (const q of K) { const dx = q[0] - m[0], dy = q[1] - m[1], l = Math.hypot(dx, dy) || 1; koy([m[0] + dx * f, m[1] + dy * f], geri + (D - geri) * d + (f < 0.9 ? (r() - 0.5) * 0.012 : 0), nor((dx / l) * e + ex2, (dy / l) * e + ey2, 1), w); }
    for (let z = 0; z < n; z++) { const y = (z + 1) % n; Y.i.push(B, B + 1 + z, B + 1 + y); for (let q = 0; q < 2; q++) { const A = B + 1 + q * n, C = A + n; Y.i.push(A + z, C + z, C + y, A + z, C + y, A + y); } }
  }
  // Harç zemini: açıklıklara basmadan küçük gözlerle
  const gu = Math.ceil((u1 - u0) / 0.3), gh = Math.ceil((hU - h0) / 0.3); for (let j = 0; j < gh; j++) for (let i = 0; i < gu; i++) { const A = u0 + ((u1 - u0) * i) / gu, C = u0 + ((u1 - u0) * (i + 1)) / gu, h = (u, f) => Math.min(ust(u), h0 + ((hU - h0) * f) / gh), L = [[A, h(A, j)], [C, h(C, j)], [C, h(C, j + 1)], [A, h(A, j + 1)]]; if (L[2][1] - L[1][1] < 0.005 && L[3][1] - L[0][1] < 0.005) continue; if (delik && L.some((q) => delik(q[0], q[1]))) continue; const c = Hr.map((z) => z * (0.8 + 0.4 * cokGur(A * 1.7 + tohum, L[0][1] * 1.7, 3)) * ton(A, L[0][1])); Y.dort(...L.map((q) => M(q[0], q[1], geri)), L.flatMap((q) => [q[0] / 1.5, q[1] / 1.5]), c); }
}
