// Seyyid Burhâneddin Türbesi: dış ve iç dosyanın ortak ölçüleri ile küçük kurucuları
import { cubuk } from "./hudayi.js";
import { ag } from "./uc-kumbetler-orgu.js";

export const kar = (c, k) => c.map((v) => v * k), UV = [0, 0, 1, 0, 1, 1, 0, 1], B1 = [1, 1, 1];
// Dış ölçüler: KX kanat ucu, KY kanat yarı eni, OX ön çıkıntı yarı eni, OB ön yüz, GB güney kol ucu, AB alçak odanın ucu, SH saçak, MH mahya, F0 iç döşeme
export const D = { KX: 7.5, KY: 3.3, OX: 3.5, OB: 4.35, GX: 3.3, GB: -6.6, AB: -15.1, SH: 4.62, MH: 6.4, AS: 3.4, AM: 4.55, KR: 3.08, KK: 7.62, F0: 0.14 };
export const KP = { w: 0.65, y: 1.92, h: 2.57 }, PN = { x: 2.05, w: 0.42, y0: 1.08, y1: 2.78 }, UP = { w: 0.5, y0: 1.08, y1: 3.05 };
export const daire = (w, y) => (u) => y + Math.sqrt(Math.max(0, w * w - u * u));

/* Ortak kurucu: p'den q'ya (dıştan bakana göre soldan sağa) düşey yüz haritası ve örgü araçları */
export const araclar = (S, W, r) => {
  const Y = (ad) => S.b(ad), sec = (L) => L[(r() * L.length) | 0];
  const yz = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], M = (u, h, z = 0) => W(m[0] + d[0] * u + d[1] * z, m[1] + d[1] * u - d[0] * z, h); M.L = l / 2; return M; };
  const dilim = (a, b, s) => { const n = Math.max(1, Math.round((b - a) / s)); return Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n); };
  const kt = (ad, M, a, b, e, f, z0, z1, c) => { const q = [[a, e], [b, e], [b, f], [a, f]]; q.forEach((p, i) => { const s = q[(i + 1) % 4], l = Math.hypot(s[0] - p[0], s[1] - p[1]) / 4; Y(ad).dort(M(...p, z0), M(...s, z0), M(...s, z1), M(...p, z1), [0, 0, l, 0, l, 0.06, 0, 0.06], kar(c, i === 0 ? 0.7 : 0.9)); }); Y(ad).dort(...q.map((p) => M(...p, z1)), q.flatMap(([u, h]) => [u / 4, h / 4]), c); };
  const levha = (ad, M, a, b, e, f, z, c = B1, ters) => Y(ad).dort(M(a, e, z), M(b, e, z), M(b, f, z), M(a, f, z), ters ? [1, 0, 0, 0, 0, 1, 1, 1] : UV, c);
  // Yol boyunca açıklık yanağı
  const yanak = (ad, M, L, z0, z1, c, kap = false) => { for (let i = kap ? 0 : 1; i < L.length; i++) { const p = L[(i + L.length - 1) % L.length], q = L[i], l = Math.hypot(q[0] - p[0], q[1] - p[1]) / 4; Y(ad).dort(M(...p, z0), M(...q, z0), M(...q, z1), M(...p, z1), [0, 0, l, 0, l, 0.1, 0, 0.1], c); } };
  const yay = (w, y, n = 18, x = 0) => Array.from({ length: n + 1 }, (_, i) => { const t = (i / n) * Math.PI; return [x + w * Math.cos(t), y + w * Math.sin(t)]; });
  // Düzleme çizilmiş eğri altı dolgu
  const dolgu = (ad, M, x, w, y0, f, z, c, n = 16) => ag(Y(ad), (i, j) => { const u = -w * Math.cos((i / n) * Math.PI); return M(x + u, j ? f(u) : y0, z); }, n, 1, c, (i, j) => { const u = -w * Math.cos((i / n) * Math.PI); return [u / 4, (j ? f(u) : y0) / 4]; });
  const izgara = (ad, M, a, b, e, f, z, n, m, c, q = 0.011) => { for (let i = 0; i <= n; i++) { const u = a + ((b - a) * i) / n; cubuk(S, ad, M(u, e, z), M(u, f, z), q, c, 4); } for (let j = 0; j <= m; j++) { const h = e + ((f - e) * j) / m; cubuk(S, ad, M(a, h, z), M(b, h, z), q, c, 4); } };
  return { Y, sec, yz, dilim, kt, levha, yanak, yay, dolgu, izgara };
};
