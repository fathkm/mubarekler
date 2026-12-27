// Türbe modellerinin ortak yapı araçları: gerçek boşluklu duvar, parmaklık, lahit, bahçe duvarı...
// Yerel düzlem: x doğu, y kuzey, metre. S: Sehir nesnesi.
import * as THREE from "three";

export const renk = (h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
export const B = [1, 1, 1];
export const uz = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
export const alan = (p) => { let s = 0; for (let i = 0, j = p.length - 1; i < p.length; j = i++) s += p[j][0] * p[i][1] - p[i][0] * p[j][1]; return s / 2; };
export const ccw = (p) => (alan(p) < 0 ? p.slice().reverse() : p);
export const orta = (p) => p.reduce((s, q) => [s[0] + q[0] / p.length, s[1] + q[1] / p.length], [0, 0]);

/* ---------- Gerçek boşluklu cephe ---------- */
export function sekil(P, x, w, y, h, t) {
  const l = x - w / 2, r = x + w / 2; P.moveTo(l, y); P.lineTo(r, y);
  if (t === "yuvarlak") { P.lineTo(r, y + h - w / 2); P.absarc(x, y + h - w / 2, w / 2, 0, Math.PI, false); }
  else if (t === "basik") { const s = w * 0.2; P.lineTo(r, y + h - s); P.quadraticCurveTo(x, y + h + s, l, y + h - s); }
  else if (t === "sivri") { P.lineTo(r, y + h - w * 0.62); P.quadraticCurveTo(r - w * 0.04, y + h - w * 0.2, x, y + h); P.quadraticCurveTo(l + w * 0.04, y + h - w * 0.2, l, y + h - w * 0.62); }
  else { P.lineTo(r, y + h); P.lineTo(l, y + h); }
  P.closePath(); return P;
}
// Kapı ve pencere boşluğunun yan yüzlerinde taş sıraları yatay kalsın (varsayılan kaplama sıraları dikine çevirir)
const SOVE = {
  generateTopUV: (g, v, a, b, c) => [a, b, c].map((i) => new THREE.Vector2(v[i * 3], v[i * 3 + 1])),
  generateSideWallUV: (g, v, a, b, c, d) => { const dik = Math.abs(v[a * 3 + 1] - v[b * 3 + 1]) > Math.abs(v[a * 3] - v[b * 3]) * 0.8; return [a, b, c, d].map((i) => (dik ? new THREE.Vector2(v[i * 3] + v[i * 3 + 2], v[i * 3 + 1]) : new THREE.Vector2(v[i * 3], v[i * 3 + 1] + v[i * 3 + 2]))); },
};
// a→b duvarı; dış yüz sağ tarafta. L: [{x,w,y,h,t,c,cg,iz,ir,kr}]
export function cepheYap(S, ad, a, b, g, H, L, { r = B, uv = 0.25, kalin = 0.35, cam = true, camAd = "isikCam" } = {}) {
  const l = uz(a, b), d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n = [d[1], -d[0]], at = (x, o) => [a[0] + d[0] * x + n[0] * o, a[1] + d[1] * x + n[1] * o];
  const mat = (o) => { const m = new THREE.Matrix4().makeBasis(new THREE.Vector3(d[0], 0, -d[1]), new THREE.Vector3(0, 1, 0), new THREE.Vector3(n[0], 0, -n[1])), p = at(0, o); return m.setPosition(p[0], g, -p[1]); };
  const s = new THREE.Shape([[0, 0], [l, 0], [l, H], [0, H]].map((q) => new THREE.Vector2(...q)));
  for (const q of L) s.holes.push(sekil(new THREE.Path(), q.x, q.w, q.y, q.h, q.t));
  S.b(ad).geo(new THREE.ExtrudeGeometry(s, { depth: kalin, bevelEnabled: false, curveSegments: 10, UVGenerator: SOVE }), mat(-kalin), r, uv);
  if (cam && L.length) S.b(camAd).dort([...at(0.15, -kalin + 0.02), g], [...at(l - 0.15, -kalin + 0.02), g], [...at(l - 0.15, -kalin + 0.02), g + H], [...at(0.15, -kalin + 0.02), g + H], [0, 0, 1, 0, 1, 1, 0, 1]);
  for (const q of L) {
    const { x, w, y, h, t = "duz", c = "#f4efe4", cg = 0.16, cm = "duz", iz = "surme", ir = "#1f2626", kr = "#5a3a22", cik = 0.08 } = q, K = (X, Y, W, Hh, z, D, rr, m = "duz") => S.kutu(m, at(X, z), d, g + Y, W, D, Hh, renk(rr), 1);
    if (c) { const f = sekil(new THREE.Shape(), x, w + 2 * cg, iz === "kapi" ? y : y - cg, h + cg * (iz === "kapi" ? 1 : 2), t); f.holes.push(sekil(new THREE.Path(), x, w - 0.016, y + (iz === "kapi" ? 0.001 : 0.008), h - (iz === "kapi" ? 0.009 : 0.016), t)); S.b(cm).geo(new THREE.ExtrudeGeometry(f, { depth: kalin * 0.5 + cik, bevelEnabled: false, curveSegments: 10 }), mat(-kalin * 0.5), renk(c), 0.25); if (q.denizlik) K(x, y - cg - 0.08, w + 2 * cg + 0.24, 0.1, cik + 0.05, 0.3, c, cm); }
    const ust = (X) => { const u = Math.abs(X - x) / (w / 2); return t === "yuvarlak" ? h - w / 2 + (w / 2) * Math.sqrt(Math.max(0, 1 - u * u)) : t === "sivri" ? h - w * 0.62 * Math.pow(u, 1.5) : t === "basik" ? h - w * 0.2 * u * u : h; };
    if (iz === "surme") { const z = -kalin * 0.55; for (const e of [-1, 1]) K(x + e * (w / 2 - 0.03), y, 0.06, ust(x + e * w * 0.47), z, 0.07, c); K(x, y, w, 0.07, z, 0.07, c); K(x, y + h * 0.5, w, 0.07, z + 0.02, 0.07, c); if (t === "duz") K(x, y + h - 0.06, w, 0.06, z, 0.07, c); K(x, y, 0.045, ust(x), z, 0.05, c); if (h > 1.5) K(x, y + h * 0.75, w, 0.04, z, 0.05, c); if (h > 1.5) K(x, y + h * 0.25, w, 0.04, z, 0.05, c); }
    else if (iz === "dokme") { const z = -0.06, m = Math.max(3, Math.round(w / 0.19)); for (let i = 0; i <= m; i++) { const X = x - w / 2 + (i * w) / m; K(X, y, 0.026, ust(X), z, 0.026, ir, "demir"); } for (const e of [0.06, 0.33, 0.6]) K(x, y + h * e, w, 0.035, z, 0.03, ir, "demir"); for (let i = 0; i < m; i++) for (const e of [0.2, 0.47]) S.b("demir").geo(new THREE.TorusGeometry((w / m) * 0.46, 0.012, 4, 12), mat(z).multiply(new THREE.Matrix4().makeTranslation(x - w / 2 + ((i + 0.5) * w) / m, y + h * e, 0)), renk(ir)); if (t === "yuvarlak") for (const e of [0.3, 0.17]) S.b("demir").geo(new THREE.TorusGeometry(w * e, 0.014, 4, 18, Math.PI), mat(z).multiply(new THREE.Matrix4().makeTranslation(x, y + h - w / 2, 0)), renk(ir)); }
    else if (iz === "lokma") { const z = -0.08, ara = q.ara || 0.22, m = Math.max(2, Math.round(w / ara)); for (let i = 1; i < m; i++) { const X = x - w / 2 + (i * w) / m; K(X, y, 0.03, ust(X), z, 0.03, ir, "demir"); } for (let Y = ara; Y < h - 0.05; Y += ara) { let W = w; if (t !== "duz") { let e = 0; while (e < w / 2 && ust(x + e) > Y) e += 0.03; W = e * 2; } K(x, y + Y, W, 0.03, z, 0.03, ir, "demir"); } }
    else if (iz === "kapi") { const z = -kalin * 0.6; for (const e of w > 1.15 ? [-1, 1] : [0]) { const W = w > 1.15 ? w / 2 - 0.02 : w; K(x + (e * w) / 4, y, W, ust(x + w * 0.42), z, 0.09, kr); if (t !== "duz") K(x + (e * w) / 8, y, W * 0.45, ust(x + w * 0.2), z, 0.085, kr); for (const [p, k] of [[0.08, 0.26], [0.42, 0.24], [0.72, 0.18]]) K(x + (e * w) / 4, y + h * p, W * 0.66, h * k, z + 0.05, 0.05, q.kr2 || kr); } }
  }
  return { at, d, n, l };
}
export const dizi = (L, n, o, kenar = 0.5) => Array.from({ length: n }, (_, i) => ({ x: kenar + ((i + 0.5) * (L - 2 * kenar)) / n, ...o }));
export function govde(S, ad, p, g, H, spec, o) { p = ccw(p); p.forEach((a, i) => { const b = p[(i + 1) % p.length], L = uz(a, b); if (L > 0.3) cepheYap(S, ad, a, b, g, H, spec(i, L, a, b) || [], o); }); return p; }
export const kutuP = (m, u, L, W) => { const v = [-u[1], u[0]]; return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [m[0] + (u[0] * a * L) / 2 + (v[0] * b * W) / 2, m[1] + (u[1] * a * L) / 2 + (v[1] * b * W) / 2]); };
export const temel = (S, ad, p, g, r = B) => { const dip = Math.min(...p.map((q) => S.h(...q))) - 1.5; S.duvar(ad, ccw(p), dip, g + 0.02, { genis: 4, aralik: 1, kat: 1, katYuk: 4, duzAd: ad, r }); };
export function direkHat(S, p, y, H, r = "#1f2b28") { S.korkuluk(p, y, H, 0.17, renk(r)); }
// Eğimli arazide izleyen bahçe duvarı + üstünde parmaklık
export function bahce(S, ad, p, H, { par = 0, r = B, kalin = 0.45, parR = "#1f2b28", harpusta = "mermer" } = {}) {
  (S.duvarHat ||= []).push(p.map((q) => [q[0], q[1]]));
  for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i], L = uz(a, b), n = Math.max(1, Math.round(L / 3)), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; for (let k = 0; k < n; k++) { const c = [a[0] + u[0] * L * ((k + 0.5) / n), a[1] + u[1] * L * ((k + 0.5) / n)], y = S.h(...c), h = L / n / 2; S.kutu(ad, c, u, y - 1.3, L / n + 0.04, kalin, H + 1.3, r); S.kutu(harpusta, c, u, y + H, L / n + 0.06, kalin + 0.16, 0.1); if (par) direkHat(S, [[c[0] - u[0] * h, c[1] - u[1] * h], [c[0] + u[0] * h, c[1] + u[1] * h]], y + H + 0.1, par, parR); } }
}
export function lahit(S, m, u, y, { L = 2.3, W = 0.85, H = 0.55, bas = 1.9, kavuk = true, r = "#e4ddcf" } = {}) {
  const t = renk(r); S.kutu("mermer", m, u, y - 0.4, L + 0.5, W + 0.45, 0.55, t); S.kutu("mermer", m, u, y + 0.15, L, W, H, t); S.kutu("mermer", m, u, y + 0.15 + H, L + 0.14, W + 0.14, 0.1, t); S.b("toprakK").dort(...kutuP(m, u, L - 0.5, W - 0.35).map((q) => [...q, y + 0.27 + H]), [0, 0, 1, 0, 1, 1, 0, 1]);
  for (const s of [-1, 1]) { const q = [m[0] + (u[0] * s * L) / 2, m[1] + (u[1] * s * L) / 2], T = s < 0 ? bas : bas * 0.86; S.torna("mermer", q, [[0.15, y + H], [0.17, y + T * 0.6], [0.15, y + T]], 14, t); if (s < 0 && kavuk) S.torna("mermer", q, [[0.13, y + T], [0.27, y + T + 0.08], [0.3, y + T + 0.22], [0.24, y + T + 0.38], [0.1, y + T + 0.48], [0.01, y + T + 0.52]], 16, t); else S.torna("mermer", q, [[0.15, y + T], [0.2, y + T + 0.06], [0.01, y + T + 0.24]], 14, t); }
}
export function metalCati(S, k, y, o = {}) { return S.kirma(k, y, { ad: "metal", baca: false, egim: 0.34, tasma: 0.45, ...o }); }
const onde = (S, m) => { const b = S.asil?.bakis; if (!b) return false; const l = Math.hypot(...b.u), k = S.asil.hedefKay || [0, 0], c = [0, 1].map((i) => S.merkez[i] + k[i] + (b.u[i] / l) * b.d * Math.cos(b.e)), x = m[0] - c[0], y = m[1] - c[1], i = -(x * b.u[0] + y * b.u[1]) / l; return i > -1 && i < 9 && Math.abs(x * b.u[1] - y * b.u[0]) / l < 1 + i * 0.75; }; // açılış karesinin önüne düşen direk konmaz
export const feneri = (S, m) => { if (onde(S, m)) return; const y = S.h(...m); S.kademe("demir", m, [[0.17, y - 0.2], [0.17, y + 0.5], [0.07, y + 0.62], [0.055, y + 3.3]], 10, renk("#1b2222")); for (const e of [-0.32, 0.32]) { const q = [m[0] + e, m[1]]; S.kutu("demir", [m[0] + e / 2, m[1]], [1, 0], y + 3.15, 0.36, 0.04, 0.04, renk("#1b2222"), 1); S.torna("fener", q, [[0.09, y + 3.2], [0.16, y + 3.55], [0.14, y + 3.58]], 8); S.torna("demir", q, [[0.18, y + 3.57], [0.01, y + 3.78]], 8, renk("#1b2222")); } S.lambaNok.push([...m, y + 3.4]); };

export const kusak = (S, a, b, y, h) => { const k = Math.max(1, Math.round(uz(a, b) / (h * 4))); S.b("altinKusak").dort([...a, y], [...b, y], [...b, y + h], [...a, y + h], [0, 0, k, 0, k, 1, 0, 1]); };


export function ofset(p, d) { // çokgeni dışa (d>0) ya da içe kaydır; p saat yönünün tersine
  return p.map((b, i) => { const a = p[(i + p.length - 1) % p.length], c = p[(i + 1) % p.length], L1 = uz(a, b) || 1, L2 = uz(b, c) || 1, n1 = [(b[1] - a[1]) / L1, -(b[0] - a[0]) / L1], n2 = [(c[1] - b[1]) / L2, -(c[0] - b[0]) / L2], k = Math.max(0.35, 1 + n1[0] * n2[0] + n1[1] * n2[1]); return [b[0] + ((n1[0] + n2[0]) / k) * d, b[1] + ((n1[1] + n2[1]) / k) * d]; });
}
export const icinde = (p, x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > y !== p[j][1] > y && x < ((p[j][0] - p[i][0]) * (y - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
export const cokgenP = (m, r, n, faz = 0) => Array.from({ length: n }, (_, i) => { const a = faz + (i / n) * 6.283185; return [m[0] + r * Math.cos(a), m[1] + r * Math.sin(a)]; });
