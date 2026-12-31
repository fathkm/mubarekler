// d işinin küçük yapıları için ortak yerel eksen ve sıva kaplaması.
// Yerel eksen: a cepheye bakanın sağı, b içeri, h yukarı (metre); (0, 0) cephe çizgisinde bir nokta.
import { doku, rasgele, tuval } from "./dokular.js";
import { isle } from "./foto.js";
import { eskit } from "./bursa-ortak.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { yarim } from "./cimcime-ortak.js";

// O: (0, 0) noktasının sahnedeki yeri, sag: a ekseninin yönü
export function eksen(S, O, sag, g = null) {
  const l = Math.hypot(...sag), e0 = sag.map((v) => v / l), n0 = [-e0[1], e0[0]], P = (a, b) => [O[0] + e0[0] * a + n0[0] * b, O[1] + e0[1] * a + n0[1] * b], G = g ?? S.ham(...P(0, -1)) + 0.05;
  const W = (a, b, h) => [...P(a, b), G + h], ab = (x, y) => { const p = x - O[0], q = y - O[1]; return [p * e0[0] + q * e0[1], p * n0[0] + q * n0[1]]; }, Dk = (a, b, c, d) => [P(a, c), P(b, c), P(b, d), P(a, d)];
  // p→q duvarı (yerel); dış yüz bakanın tarafında, u duvarın ortasından
  const duv = (p, q, h0 = 0) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], M = (u, h, z = 0) => W(p[0] + d[0] * (u + L / 2) + d[1] * z, p[1] + d[1] * (u + L / 2) - d[0] * z, h + h0); M.l = L; M.n = [d[1] * e0[0] - d[0] * n0[0], d[1] * e0[1] - d[0] * n0[1]]; return M; };
  return { e0, n0, P, W, ab, Dk, duv, g: G, on: [-n0[0], -n0[1]] };
}
export const D4 = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]];
// Pütürlü sıva: serpme taneler; rengi köşe rengi verir. iri: tane boyu
export const sivaM = (tohum, cep, { iri = 1, kabart = 2.2, eski = 0.12, ...o } = {}) => { const n = 512, [c, x] = tuval(n), [k, y] = tuval(n), r = rasgele(tohum); x.fillStyle = "#efeeec"; x.fillRect(0, 0, n, n); eskit(c, x, tohum + 1, eski); y.fillStyle = "#808080"; y.fillRect(0, 0, n, n);
  for (let i = 0; i < 5200 / iri; i++) { const a = r() * n, b = r() * n, q = (0.9 + r() * 2.6) * iri, v = r() < 0.55 ? 255 : 30, f = r() * 3; for (const [t, w, al] of [[y, v, 0.12 + r() * 0.3], [x, v > 99 ? 255 : 70, 0.05 + r() * 0.09]]) { t.fillStyle = `rgba(${w},${w},${w},${al})`; for (const dx of [-n, 0, n]) for (const dy of [-n, 0, n]) if (a + dx > -9 && a + dx < n + 9 && b + dy > -9 && b + dy < n + 9) { t.beginPath(); t.ellipse(a + dx, b + dy, q, q * 0.7, f, 0, 7); t.fill(); } } }
  return Mt({ map: doku(yarim(cep)(c)), ...(cep ? {} : { bumpMap: doku(k, { renk: false }), bumpScale: kabart }), roughness: 0.95, ...o }); };
export const metalM = (o = {}) => isle(Mt({ roughness: 0.7, metalness: 0.15, ...o }), "puruzlu", { uv: [1, 1], guc: 0.4, kabart: 0.4, doy: 0.05 });
// Sade kabir: taş çerçeve, toprak, baş taşı. m: orta, y0: üst kot, yon: baş ucuna doğru
export function sadeKabir(S, ad, m, yon, y, { L = 2, G = 0.8, H = 0.28, bas = 1, w = 0.32, kalin = 0.09, r = [0.8, 0.78, 0.73], baslik = null, toprak = "toprakK" } = {}) {
  const v = [-yon[1], yon[0]], o = (s, t) => [m[0] + yon[0] * s + v[0] * t, m[1] + yon[1] * s + v[1] * t]; for (const s of [-1, 1]) { S.kutu(ad, o(0, (s * (G - 0.1)) / 2), yon, y - 0.3, L, 0.1, H + 0.3, r); S.kutu(ad, o((s * (L - 0.1)) / 2, 0), v, y - 0.3, G, 0.1, H + 0.3, r); }
  S.b(toprak).dort(...[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [...o((a * (L - 0.16)) / 2, (b * (G - 0.16)) / 2), y + H - 0.05]), [0, 0, 1, 0, 1, 0.5, 0, 0.5]);
  const t = o(L / 2 - 0.02, 0); S.kutu(ad, t, v, y, w, kalin, bas, r); if (baslik) S.torna(ad, t, baslik.map(([q, h]) => [q, y + bas + h]), 14, r); else S.torna(ad, t, [[w * 0.46, y + bas - 0.02], [w * 0.3, y + bas + 0.07], [0.01, y + bas + 0.13]], 4, r);
}
