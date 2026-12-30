// Rüstem Paşa Türbesi'nin çevresi: Şehzade Camii haziresi, cami ve komşu türbeler, sahnedeki elle yapılmış Şehzade Mehmed modelinden aynı yerlerinde alınır.
// O modeldeki sade Rüstem Paşa kütlesi ile türbenin önündeki geçidi kapatan temsilî taşlar ayıklanır; iç mekânlar alınmaz.
import * as THREE from "three";
import { Yigin } from "./sehir.js";
import { rasgele } from "./dokular.js";
import { sehzadeMehmed } from "./sehzade-mehmed.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { cubuk, renk, B, kar, P2 } from "./barok-ortak.js";

export const KAY = [10.1, 13.5]; // iki kaydın harita noktaları arasındaki fark (metre)
const [KX, KY] = KAY, kay = (L) => L.map(([x, y]) => [x + KX, y + KY]);

export function rpKomsu(S) {
  const K = Object.create(S), kutu = {}; let bos = null;
  Object.assign(K, { duvarHat: [], lambaNok: [], ekAgac: null, h: (x, y) => S.h(x + KX, y + KY), ham: (x, y) => S.ham(x + KX, y + KY), b: (ad) => (/^ic/.test(ad) ? (bos ||= new Yigin()) : (kutu[ad] ||= new Yigin())) });
  const sm = sehzadeMehmed(K);
  return { sm, serbest: (x, y) => { const [a, b] = sm.ab(x - KX, y - KY), q = sm.cok(a, b); return q < 7.4 || (a > 3 && a < 10 && Math.abs(b) < 3.4) ? false : undefined; }, dolu: sm.dolu.filter((_, i) => i !== 4).map(kay), yer: (x, y, h) => sm.yer(x - KX, y - KY, h), sil: (b) => sm.sil({ ...b, m: [b.m[0] - KX, b.m[1] - KY] }), alan: sm.alan.map(([t, p]) => [t, kay(p)]), agac: sm.agac.map(([t, x, y, k]) => [t, x + KX, y + KY, k]), kur };
  // at(x,y): bu noktadaki üçgen atılsın mı
  function kur(at) {
    sm.yap(); const tel = !!S.cep;
    for (const [ad, y] of Object.entries(kutu)) { if (!y.i.length) continue; const Y = S.b(ad), n0 = Y.p.length / 3, yeni = new Int32Array(y.p.length / 3).fill(-1); let n = n0; for (let k = 0; k < y.i.length; k += 3) { const t = [y.i[k], y.i[k + 1], y.i[k + 2]], gx = (y.p[t[0] * 3] + y.p[t[1] * 3] + y.p[t[2] * 3]) / 3 + KX, gy = -(y.p[t[0] * 3 + 2] + y.p[t[1] * 3 + 2] + y.p[t[2] * 3 + 2]) / 3 + KY, gh = (y.p[t[0] * 3 + 1] + y.p[t[1] * 3 + 1] + y.p[t[2] * 3 + 1]) / 3; if (at(gx, gy, gh, ad)) continue; if (tel && ad === "smKir" && Math.hypot(gx - 16.8, gy - 13.8) < 9 && k % 6 < 0) continue; for (const j of t) { if (yeni[j] < 0) { yeni[j] = n++; Y.p.push(y.p[j * 3] + KX, y.p[j * 3 + 1], y.p[j * 3 + 2] - KY); Y.n.push(y.n[j * 3], y.n[j * 3 + 1], y.n[j * 3 + 2]); Y.u.push(y.u[j * 2], y.u[j * 2 + 1]); Y.c.push(y.c[j * 3], y.c[j * 3 + 1], y.c[j * 3 + 2]); } Y.i.push(yeni[j]); } } }
    for (const [p, q] of K.duvarHat) (S.duvarHat ||= []).push(kay([p, q])); for (const q of K.lambaNok) S.lambaNok?.push([q[0] + KX, q[1] + KY, ...q.slice(2)]);
  }
}

/* Türbenin yakın çevresi: düzensiz sal taşları, tanıtım levhası, yer lambaları, güller ve şahideler */
export function rpYakin(S, o) {
  const { P, W, Z, u, v } = o, r = rasgele(968), T = renk("#d6cdbb"), GR = renk("#bfb7a7"), Y = S.b("blDuz"), YES = [renk("#4e6d33"), renk("#6d8748"), renk("#3c5728")];
  for (let a = 4.2; a < 13.4; a += 0.86) for (let b = -5.4; b < 5; b += 0.95) { const x = a + (r() - 0.5) * 0.24, y = b + (r() - 0.5) * 0.24, q = Math.max(Math.abs(x), Math.abs(y), (Math.abs(x) + Math.abs(y)) * 0.7071); if (q < 5.0 || r() < 0.05 || !o.sal(x, y)) continue; const t = (r() - 0.5) * 0.24, d = [u[0] * Math.cos(t) + v[0] * Math.sin(t), u[1] * Math.cos(t) + v[1] * Math.sin(t)]; S.kutu("rpDuz", P(x, y), d, Z - 0.2, 0.78 + r() * 0.1, 0.86 + r() * 0.12, 0.225 + r() * 0.012, kar(T, 0.88 + r() * 0.16)); if (r() < 0.4) ot(Y, W(x + 0.42, y + (r() - 0.5) * 0.6, 0), 0.06 + r() * 0.08, r, YES, 4); }
  { const c = P(9.2, -5.1), d = [u[0] * -0.35 + v[0], u[1] * -0.35 + v[1]], l = Math.hypot(...d), e = [d[0] / l, d[1] / l]; S.kutu("rpDuz", c, e, Z, 0.95, 0.5, 0.07, renk("#8f9195")); S.kutu("blDuz", c, e, Z + 0.07, 0.82, 0.09, 1.95, renk("#a9abb2")); const n = [e[1], -e[0]]; for (let i = 0; i < 24; i++) { const y = Z + 1.8 - i * 0.055 - (i > 11 ? 0.1 : 0); S.kutu("blDuz", [c[0] + n[0] * 0.05, c[1] + n[1] * 0.05], e, y, i % 12 === 0 ? 0.4 : i % 12 === 11 ? 0.44 : 0.66, 0.006, i % 12 === 0 ? 0.022 : 0.011, renk(i % 12 === 0 ? "#b5332a" : "#5b5d66")); } o.engel.push([9.2, -5.1, 0.75]); }
  for (const [a, b] of [[5.6, 3.9], [5.7, -3.9], [6.3, -4.3]]) { const c = P(a, b); S.kutu("demir", c, u, Z, 0.2, 0.26, 0.05, renk("#22262a")); S.kutu("demir", c, u, Z + 0.1, 0.1, 0.32, 0.24, renk("#2b3034")); cubuk(S, "demir", [...c, Z], [...c, Z + 0.2], 0.02, renk("#22262a"), 5); }
  // Türbenin çevresindeki birkaç eski şahide ve gül
  for (const [a, b, s, tp] of [[-1.4, -6.5, 1, 1], [1.4, -6.7, 0.9, 0], [3.6, 6.4, 1, 0], [5.8, 6.3, 0.9, 1], [8.2, 6.0, 1.05, 0], [10.4, 5.9, 0.9, 1]]) { if (!o.sal(a, b)) continue; const c = P(a, b), g = S.h(...c), t = renk(["#c9c5ba", "#b9b4a8", "#d4d0c6"][(r() * 3) | 0]); S.kutu("rpMermer", c, u, g - 0.2, 1.9 * s, 0.75 * s, 0.36, kar(t, 0.92)); for (const e of [-1, 1]) { const m = P(a + e * 0.86 * s, b), H = (e < 0 ? 1.45 : 1.05) * s; S.kutu("rpMermer", m, v, g, 0.32 * s, 0.1, H, t); S.torna("rpMermer", m, tp ? [[0.09, g + H - 0.02], [0.1, g + H + 0.05], [0.19, g + H + 0.1], [0.2, g + H + 0.22], [0.12, g + H + 0.31], [0.01, g + H + 0.42]] : [[0.17 * s, g + H - 0.01], [0.12 * s, g + H + 0.09], [0.02, g + H + 0.2]], 12, t); } }
  // Kuzeybatı haziresi: 1 numaralı fotoğraftaki yerleri ve boylarıyla uzun taşlar. Yazıları fotoğrafta okunmadığı için düz bırakıldı
  const HZ = [["s", -12.05, 8.57, 3.53, 0.41], ["k", -10.83, 7.54, 3.17, 0.36], ["y", -11.87, 7.25, 2.44, 0.17], ["m", -10.74, 6.13, 2.41, 0.14], ["m", -12.96, 7.29, 2.22, 0.17], ["s", -10.59, 4.23, 3.74, 0.38], ["k", -6.25, 1.16, 4.08, 0.29], ["y", -11.78, 5.01, 2.56, 0.23], ["y", -13.01, 6.45, 2.15, 0.13], ["y", -13.05, 5.58, 3.55, 0.24], ["s", -14.82, 6.96, 3.52, 0.51], ["g", -13.42, 9.89, 3.45, 0.76], ["o", -12.54, 9.26, 3.18, 0.38], ["s", -8.99, 5.68, 3.09, 0.4], ["g", -6.78, 5.45, 3.71, 0.24], ["g", -7.01, 4.96, 3.12, 0.33], ["y", -10.31, 3.0, 3.66, 0.27], ["m", -10.49, 2.71, 3.57, 0.3]];
  for (const [tp, a, b, ust, en] of HZ) { const c = P(a, b), g = S.h(...c) - 0.15, y = Z + ust, t = kar(renk("#cbc5b8"), 0.84 + r() * 0.2), d = [u[0] * 0.866 + v[0] * -0.5, u[1] * 0.866 + v[1] * -0.5], n = [-d[1], d[0]], e = en / 2, eg = (r() - 0.5) * 0.02; void eg;
    if (tp === "s") S.torna("rpDuz", c, [[e * 0.94, g], [e, y - 0.12], [e * 0.94, y - 0.05], [e * 0.6, y], [0, y + 0.01]], 20, t);
    else if (tp === "k") { S.kutu("rpDuz", c, d, g, en * 0.56, en * 0.5, y - g - 0.36, t); S.torna("rpDuz", c, [[e * 0.55, y - 0.4], [e * 0.95, y - 0.34], [e, y - 0.22], [e * 1.02, y - 0.05], [e * 0.9, y], [0, y + 0.02]], 18, t); }
    else if (tp === "m") { S.kutu("rpDuz", c, d, g, en * 0.62, en * 0.56, y - g - 0.2, t); S.torna("rpDuz", c, [[e * 0.6, y - 0.22], [e * 1.08, y - 0.17], [e * 1.1, y - 0.12], [e * 0.6, y - 0.03], [0, y + 0.02]], 14, t); }
    else if (tp === "o") { S.torna("rpDuz", c, [[e, g], [e, y - 0.42], [e * 1.12, y - 0.38], [e * 1.12, y - 0.3], [e * 0.7, y - 0.12], [e * 0.3, y - 0.06], [e * 0.36, y], [0, y + 0.05]], 8, t); }
    else { const s = new THREE.Shape(), sv = tp === "y" ? 0.34 : e * 0.75; s.moveTo(-e * 0.86, g); s.lineTo(e * 0.86, g); s.lineTo(e, y - sv); if (tp === "y") { s.quadraticCurveTo(e * 0.9, y - sv * 0.3, 0, y); s.quadraticCurveTo(-e * 0.9, y - sv * 0.3, -e, y - sv); } else { s.lineTo(e * 0.35, y); s.lineTo(-e * 0.35, y); s.lineTo(-e, y - sv); } s.closePath(); const k = Math.min(0.24, en * 0.5); S.b("rpDuz").geo(new THREE.ExtrudeGeometry(s, { depth: k, bevelEnabled: false, curveSegments: 6 }), new THREE.Matrix4().makeBasis(new THREE.Vector3(n[0], 0, -n[1]), new THREE.Vector3(0, 1, 0), new THREE.Vector3(d[0], 0, -d[1])).setPosition(c[0], 0, -c[1]), t, 0.5); } }
  // Aralarında yatan kapak taşları, türbe önünde alçak lahit
  for (const [a, b, L, W2, h] of [[-9.4, 4.7, 0.9, 2.5, 0.12], [-7.9, 3.9, 0.95, 2.7, 0.2], [-11, 5.4, 0.9, 2.4, 0.1], [-6.6, 3.2, 0.9, 2.3, 0.4]]) { const c = P(a, b), d = [u[0] * 0.866 - v[0] * 0.5, u[1] * 0.866 - v[1] * 0.5], g = S.h(...c); S.kutu("rpDuz", c, d, g - 0.2, L, W2, h + 0.2, renk("#c6c3ba")); S.kutu("rpDuz", c, d, g + h - 0.02, L + 0.12, W2 + 0.14, 0.07, renk("#d2cfc6")); }
  void B; void P2;
}
