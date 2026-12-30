// Hacı Bayram çevresini (cami, minare, türbe, Augustus Tapınağı) haci-bayram.js modelinden aynen alır; komşu türbelerin sahnesine taşır.
// Çizim ayrı bir yığında yapılır, istenmeyen üçgenler ayıklanır, kalanı bu sahnenin yerine kaydırılır. Ham düzlem: x doğu, y kuzey (Hacı Bayram kaydı 0, 0).
import { Yigin } from "./sehir.js";
import { haciBayram } from "./haci-bayram.js";

export function hbCevre(S, kay, zemin) {
  const [kx, ky] = kay, S2 = Object.create(S), kaydir = (L, y) => { const R = []; for (let i = 0; i < L.length; i += 2) R.push(L[i] + y * kx, L[i + 1] + y * ky); return R; };
  S2.y = {}; S2.ham = (x, y) => S.ham(x - kx, y - ky); S2.h = (x, y) => zemin?.(x, y) ?? S.h(x - kx, y - ky); S2.lambaNok = []; S2.ekAgac = []; S2.caliL = []; S2.serefe = []; S2.v = { ...S.v }; if (S.v?.agac) S2.v.agac = kaydir(S.v.agac, 1);
  const o = haciBayram(S2); if (S.v?.agac) S.v.agac = kaydir(S2.v.agac, -1);
  // at(ad, x, y, h): bu üçgen alınmasın mı
  o.tasi = (at) => { o.yap(); for (const [ad, k] of Object.entries(S2.y)) { const h = S.b(ad), yeni = new Map(), al = (i) => { let j = yeni.get(i); if (j === undefined) { j = h.p.length / 3; yeni.set(i, j); h.p.push(k.p[3 * i] - kx, k.p[3 * i + 1], k.p[3 * i + 2] + ky); for (let q = 0; q < 3; q++) { h.n.push(k.n[3 * i + q]); h.c.push(k.c[3 * i + q]); } h.u.push(k.u[2 * i], k.u[2 * i + 1]); } return j; }; for (let t = 0; t < k.i.length; t += 3) { const [a, b, c] = [k.i[t], k.i[t + 1], k.i[t + 2]], m = (q) => (k.p[3 * a + q] + k.p[3 * b + q] + k.p[3 * c + q]) / 3; if (at(ad, m(0), -m(2), m(1))) continue; h.i.push(al(a), al(b), al(c)); } } };
  return o;
}
