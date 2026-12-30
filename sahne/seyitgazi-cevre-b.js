// Seyyid Battal Gazi Külliyesi'nin var olan modelini, külliyenin içindeki başka bir türbeye çevre yapar. O modele dokunulmaz: kendi koordinatında kurulur, sonra bu kaydın koordinatına kaydırılır.
// kay: bu kaydın sahnedeki yeri. Dönen: plan(x, y) (külliyenin harita düzlemi → yerel), kur(at): külliyeyi kurar; at(ad, köşeler) doğru dönerse o yüzey konmaz, { ad, ters } dönerse başka kaplamaya geçer (köşeler harita düzleminde, [x, y, avludan yükseklik])
import { Yigin } from "./sehir.js";
import { battalGazi, battalMalzeme } from "./battal-gazi.js";
import { battalIcMalzeme } from "./battal-gazi-ic.js";

export { battalMalzeme };
export function kulliye(S, kay) {
  const K = [5.2, 10.5], dx = K[0] + kay[0], dy = K[1] + kay[1], ile = (x, y) => [x - dx, y - dy], geri = (x, y) => [x + dx, y + dy], S2 = Object.create(S);
  S2.y = {}; S2.b = (ad) => (S2.y[ad] ||= new Yigin()); S2.ham = (x, y) => S.ham(...ile(x, y)); S2.h = (x, y) => S.h(...ile(x, y)); S2.levhalar = []; S2.ekAgac = S.ekAgac?.map(([t, x, y, ...k]) => [t, ...geri(x, y), ...k]);
  const B = battalGazi(S2), P = (L) => L.map((q) => ile(...q)), plan = (x, y) => [x - kay[0], y - kay[1]], gp = (x, y) => [x + kay[0], y + kay[1]];
  return { B, g: B.g, plan, gp, yer: (x, y, h) => B.yer(...geri(x, y), h), sil: (b) => B.sil({ ...b, m: geri(...b.m) }), dolu: B.dolu.map(P), alan: B.alan.map(([a, p]) => [a, P(p)]), agac: B.agac.map(([t, x, y, s]) => [t, ...ile(x, y), s]),
    kur(at = () => false) { B.yap(); if (S2.ekAgac) S.ekAgac = S2.ekAgac.map(([t, x, y, ...k]) => [t, ...ile(x, y), ...k]); const ic = battalIcMalzeme();
      for (const [ad, y] of Object.entries(S2.y)) { if (ad in ic) continue; const Y = S.b(ad), b = Y.p.length / 3, n = y.p.length / 3; for (let i = 0; i < n; i++) Y.p.push(y.p[i * 3] - dx, y.p[i * 3 + 1], y.p[i * 3 + 2] + dy); for (const k of ["n", "u", "c"]) for (const v of y[k]) Y[k].push(v); const V = (i) => [y.p[i * 3] - K[0], -y.p[i * 3 + 2] - K[1], y.p[i * 3 + 1] - B.g]; for (let i = 0; i < y.i.length; i += 3) { const t = [y.i[i], y.i[i + 1], y.i[i + 2]]; const c = at(ad, t.map(V)); if (!c) Y.i.push(...t.map((q) => q + b)); else if (c.ad) { const Z = S.b(c.ad), z = Z.p.length / 3; for (const q of c.ters ? [t[0], t[2], t[1]] : t) { Z.p.push(y.p[q * 3] - dx, y.p[q * 3 + 1], y.p[q * 3 + 2] + dy); for (const [k, m] of [["n", 3], ["u", 2], ["c", 3]]) for (let j = 0; j < m; j++) Z[k].push(y[k][q * m + j]); } Z.i.push(z, z + 1, z + 2); } } } } };
}
