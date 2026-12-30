// Ağaçlar: tür tür iskelet ve yaprak kartları. Üç düzey aynı tohumdan çıkar: 0 yakın, 1 telefonda yakın, 2 orta uzaklık (gövde ve yaprak tek parça).
import * as THREE from "three";

/* Dallanan taç: H gövde boyu, R gövde yarıçapı, n dal sayıları, L dal boyları, aci dalların açılması, k yaprak kartı boyu, m uç başına kart, dik yukarı yönelme, my taç merkezi, ry/rx taç yarıçapı
   Tek gövdeli (direk): H bütün boy, h0 tacın başladığı oran, N dal sayısı, kat halkadaki dal sayısı (0: dağınık), rx taç yarıçapı, prof taç kesiti (0 alt, 1 tepe), e dalın ufka göre açısı, sark dalın sarkması, ara kart aralığı
   d: yaprak dokusundaki göz; kab: kabuk rengi (doğrusal) */
export const TUR = {
  cinar: { d: 0, H: 3.1, R: 0.33, n: [6, 4, 3], L: [3, 1.75, 0.95], aci: [0.42, 1.12], k: 1.2, m: 4, dik: 0.16, my: 6.8, rx: 4, ry: 3.5, kab: [0.3, 0.27, 0.2] },
  ihlamur: { d: 1, H: 2.6, R: 0.28, n: [6, 4, 3], L: [2.7, 1.5, 0.85], aci: [0.25, 1.05], k: 1.1, m: 4, dik: 0.24, my: 6, rx: 3.3, ry: 3.4, kab: [0.17, 0.14, 0.11] },
  cam: { d: 5, H: 5.6, R: 0.27, n: [7, 4, 2], L: [2.6, 1.4, 0.7], aci: [0.7, 1.35], k: 1.15, m: 5, dik: 0.1, my: 7.6, rx: 3.6, ry: 1.9, kab: [0.24, 0.14, 0.09] },
  mese: { d: 2, H: 1.7, R: 0.26, n: [6, 4, 3], L: [2.3, 1.45, 0.85], aci: [0.45, 1.3], k: 1.1, m: 4, dik: 0.12, my: 4.3, rx: 3.5, ry: 2.6, kab: [0.13, 0.11, 0.09] },
  zeytin: { d: 3, H: 1.05, R: 0.27, n: [5, 4, 3], L: [1.45, 0.95, 0.6], aci: [0.35, 1.2], k: 0.86, m: 4, dik: 0.14, my: 2.9, rx: 2.2, ry: 1.7, kab: [0.2, 0.18, 0.15] },
  badem: { d: 4, H: 1.15, R: 0.13, n: [6, 4, 2], L: [1.5, 0.95, 0.55], aci: [0.3, 1.05], k: 0.86, m: 4, dik: 0.2, my: 3, rx: 2.1, ry: 1.7, kab: [0.14, 0.12, 0.1] },
  gurgen: { d: 1, H: 11.2, R: 0.25, h0: 0.13, N: 52, kat: 0, rx: 3.9, prof: (t) => Math.pow(Math.sin(Math.min(1, t * 0.86 + 0.16) * Math.PI), 0.6), e: (t) => 0.5 + t * 0.65, sark: -0.1, ara: 0.8, k: 1.45, kab: [0.12, 0.112, 0.095] },
  kavak: { d: 4, H: 15, R: 0.2, h0: 0.1, N: 50, kat: 0, rx: 1.25, prof: (t) => Math.pow(Math.sin(Math.min(1, t * 0.9 + 0.12) * Math.PI), 0.55), e: () => 1.2, sark: -0.05, ara: 0.8, k: 1.25, kab: [0.34, 0.33, 0.28] },
  karacam: { d: 6, H: 12.5, R: 0.25, h0: 0.3, N: 48, kat: 5, rx: 3.1, prof: (t) => (t < 0.18 ? 0.72 + t * 1.5 : 1.08 * Math.pow(1 - (t - 0.18) / 0.86, 0.72)), e: (t) => 0.02 + t * 0.55, sark: 0.05, ara: 0.62, k: 1.2, kab: [0.13, 0.1, 0.085] },
  kizilcam: { d: 5, H: 10.5, R: 0.23, h0: 0.32, N: 34, kat: 0, rx: 3, prof: (t) => 0.95 * Math.pow(Math.sin(Math.min(1, t * 0.8 + 0.22) * Math.PI), 0.55), e: (t) => 0.18 + t * 0.7, sark: -0.12, ara: 0.6, k: 1.2, kab: [0.25, 0.14, 0.09] },
  ladin: { d: 6, H: 16, R: 0.24, h0: 0.08, N: 66, kat: 6, rx: 2.7, prof: (t) => Math.pow(1 - t * 0.97, 0.82), e: (t) => -0.12 + t * 0.6, sark: 0.22, ara: 0.66, k: 1.15, kab: [0.14, 0.11, 0.09] },
  servi: { d: 7, kab: [0.15, 0.12, 0.1] },
  cali: { d: 2, kab: [0.13, 0.11, 0.09] },
  geven: { d: 4, kab: [0.16, 0.14, 0.11] },
};
const zar = (t) => () => { t = (t + 0x6d2b79f5) | 0; let x = Math.imul(t ^ (t >>> 15), 1 | t); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
const V = THREE.Vector3, al = (g, ad, D, n) => g.setAttribute(ad, new THREE.Float32BufferAttribute(D, n));
// Yaprak dokusu 4 x 2 gözdür; (u, v) göz içinde, v yukarı
export const goz = (d, u, v) => [((d % 4) + 0.012 + u * 0.976) / 4, ((d >> 2) + 0.012 + (1 - v) * 0.976) / 2];

class Kap { // köşe toplayıcı: gövde ve yaprak ayrı ayrı ya da tek parça
  constructor() { this.P = []; this.N = []; this.U = []; this.C = []; this.I = []; }
  /** Boru: noktalar boyunca incelen halka dizisi. kab verilirse köşe rengi kabuktur ve doku okunmaz (u = 9) */
  boru(L, rad, kenar, kab) {
    const { P, N, U, C, I } = this, ilk = P.length / 3, d = new V(), a = new V(), b = new V(), yon = new V(0.31, 0.12, 0.94); let boy = 0;
    L.forEach((p, i) => {
      d.subVectors(L[Math.min(i + 1, L.length - 1)], L[Math.max(i - 1, 0)]).normalize(); a.crossVectors(d, yon).normalize(); b.crossVectors(d, a); if (i) boy += p.distanceTo(L[i - 1]);
      for (let k = 0; k <= kenar; k++) { const f = (k / kenar) * 6.28318, x = Math.cos(f), z = Math.sin(f), q = rad[i], nx = a.x * x + b.x * z, ny = a.y * x + b.y * z, nz = a.z * x + b.z * z; P.push(p.x + nx * q, p.y + ny * q, p.z + nz * q); N.push(nx, ny, nz); if (kab) { U.push(9, 9); C.push(...kab); } else { U.push(k / kenar, boy * 0.35); C.push(1, 1, 1); } }
    });
    for (let i = 0; i < L.length - 1; i++) for (let k = 0; k < kenar; k++) { const o = ilk + i * (kenar + 1) + k, u = o + kenar + 1; I.push(o, o + 1, u, u, o + 1, u + 1); }
  }
  /** Kart: c orta, a yukarı, b yan, B boy; n(köşe) normali yazar; k gölge */
  kart(c, a, b, B, d, k, sari, nrm) {
    const { P, N, U, C, I } = this, s = P.length / 3, q = new V(), n = new V();
    for (const [x, y] of [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]]) { q.copy(c).addScaledVector(b, x * B).addScaledVector(a, y * B); P.push(q.x, q.y, q.z); U.push(...goz(d, x + 0.5, y + 0.5)); nrm(q, n); n.normalize(); N.push(n.x, n.y, n.z); C.push(k * (1 + sari), k, k * (1 - Math.abs(sari))); }
    I.push(s, s + 1, s + 2, s, s + 2, s + 3);
  }
  geo() { const g = new THREE.BufferGeometry(); al(g, "position", this.P, 3); al(g, "normal", this.N, 3); al(g, "uv", this.U, 2); al(g, "color", this.C, 3); g.setIndex(this.I); return g; }
}

/** [gövde, yaprak]; düzey 2'de [tek parça] */
export function agacKur(ad, tohum = 1, duzey = 0) {
  if (ad === "servi") return serviKur(tohum, duzey); if (ad === "cali" || ad === "geven") return caliKur(ad, tohum, duzey);
  const t = TUR[ad], r = zar(tohum * 7919 + ad.length * 131 + ad.charCodeAt(1)), Y = new Kap(), G = duzey === 2 ? Y : new Kap(), kab = duzey === 2 ? t.kab : null;
  (t.prof ? direk : yayvan)(t, r, G, Y, kab, duzey); return duzey === 2 ? [Y.geo()] : [G.geo(), Y.geo()];
}

function yayvan(t, r, G, Y, kab, duzey) {
  const uc = [], orta = duzey === 2;
  const buyu = (p, d, boy, rad, der) => {
    const say = der === 0 ? 4 : 3, L = [p.clone()], R = [rad], q = p.clone(), y = d.clone();
    for (let i = 1; i <= say; i++) { y.x += (r() - 0.5) * 0.34; y.z += (r() - 0.5) * 0.34; y.y += (r() - 0.5) * 0.2 + t.dik; y.normalize(); q.addScaledVector(y, boy / say); L.push(q.clone()); R.push(rad * (1 - (0.55 * i) / say)); }
    if (orta ? der === 0 : der < 2 || duzey === 0) G.boru(orta ? [L[0], L[2], L[4]] : L, orta ? [R[0], R[2], R[4]] : R, orta ? 3 : der === 0 ? 6 : der === 1 ? 4 : 3, kab);
    if (der === 2) { uc.push([L[2], y.clone(), 0], [L[3], y.clone(), 1]); return; }
    const n = t.n[der + 1], bas = r() * 6.283;
    for (let i = 0; i < n; i++) {
      const s = i === n - 1 ? 1 : 0.42 + (0.5 * i) / n + r() * 0.08, j = Math.min(say - 1, (s * say) | 0), kk = s * say - j, yer = L[j].clone().lerp(L[j + 1], kk);
      const f = bas + i * 2.4 + r() * 0.5, e = (i === n - 1 ? 0.25 : 0.62) + r() * 0.35, yan = new V(Math.cos(f), 0.1, Math.sin(f)); yan.addScaledVector(y, -yan.dot(y)).normalize();
      buyu(yer, y.clone().multiplyScalar(Math.cos(e)).addScaledVector(yan, Math.sin(e)).normalize(), t.L[der + 1] * (0.8 + r() * 0.4), Math.max(0.012, rad * (der ? 0.34 : 0.42)), der + 1);
    }
  };
  // Gövde: dipte kök yayvanlığı, hafif eğri
  const ex = (r() - 0.5) * 0.5, ez = (r() - 0.5) * 0.5, B = [-0.5, 0.05, 0.5, t.H * 0.45, t.H * 0.8, t.H * 1.2].map((y) => new V(ex * (y / t.H) ** 2, y, ez * (y / t.H) ** 2)); G.boru(B, [1.75, 1.45, 1.08, 0.94, 0.88, 0.5].map((k) => k * t.R), orta ? 5 : 9, kab);
  const bas = r() * 6.283;
  for (let i = 0; i < t.n[0]; i++) { const f = bas + (i / t.n[0]) * 6.283 + (r() - 0.5) * 0.5, son = i === t.n[0] - 1, a = son ? 0.1 : t.aci[0] + (t.aci[1] - t.aci[0]) * (1 - i / t.n[0]) * (0.8 + r() * 0.3), yer = B[3].clone().lerp(B[5], son ? 1 : 0.45 + (0.5 * i) / t.n[0]); buyu(yer, new V(Math.cos(f) * Math.sin(a), Math.cos(a), Math.sin(f) * Math.sin(a)), t.L[0] * (0.82 + r() * 0.36), t.R * 0.46, 0); }
  // Yapraklar: her dal ucunda birkaç kart; tacın içi ve altı gölgeli, üstü ve dışı açık
  const M = new V(0, t.my, 0), a = new V(), b = new V(), c = new V(), o = new V(), say = orta ? 4 : duzey ? 3 : t.m, bk = orta ? 1.04 : duzey ? 1.12 : 1;
  for (const [p, d, son] of uc) {
    const ton = 0.82 + r() * 0.34, sari = (r() - 0.5) * 0.14; if (orta && !son) continue;
    for (let i = 0; i < say; i++) {
      c.set((r() - 0.5) * 0.85, (r() - 0.4) * 0.6, (r() - 0.5) * 0.85).multiplyScalar(t.k * 0.9).add(p); const B = t.k * (0.75 + r() * 0.5) * bk;
      a.copy(d).addScaledVector(o.set(r() - 0.5, r() - 0.6, r() - 0.5), 1.3).normalize(); b.set(r() - 0.5, (r() - 0.5) * 0.7, r() - 0.5).cross(a).normalize();
      o.subVectors(c, M); const dis = Math.min(1.2, Math.hypot(o.x / t.rx, o.y / t.ry, o.z / t.rx)), ust = Math.max(-1, Math.min(1, o.y / t.ry)), k = ton * (0.5 + 0.44 * dis * dis) * (0.86 + 0.2 * ust), ox = o.x / t.rx, oy = o.y / t.ry, oz = o.z / t.rx;
      Y.kart(c, a, b, B, t.d, k, sari, (q, n) => { n.subVectors(q, p).multiplyScalar(0.8 / bk); n.x += ox; n.y += oy + 0.3; n.z += oz; });
    }
  }
}

function direk(t, r, G, Y, kab, duzey) {
  const orta = duzey === 2, H = t.H, ex = (r() - 0.5) * 0.7, ez = (r() - 0.5) * 0.7, gov = (y) => new V(ex * Math.sin((y / H) * 2.6), y, ez * Math.sin((y / H) * 2.2)), L = [-0.5, 0.05, 0.6, H * 0.25, H * 0.5, H * 0.75, H * 0.97];
  G.boru(L.map(gov), [1.7, 1.35, 1.03, 0.85, 0.62, 0.35, 0.06].map((k) => k * t.R), orta ? 4 : 8, kab);
  const a = new V(), b = new V(), c = new V(), y = new V(), N = orta ? Math.round(t.N * 0.8) : t.N, W = t.kat ? Math.ceil(N / t.kat) : 0, bas = r() * 6.28, bk = orta ? 1.42 : duzey ? 1.35 : 1, ara = t.ara * (orta ? 1.8 : duzey ? 1.55 : 1), igne = t.d >= 5;
  for (let i = 0; i < N; i++) {
    const u = t.kat ? Math.min(0.99, (Math.floor(i / t.kat) + 0.35 + r() * 0.4) / W) : (i + r() * 0.8) / N, h = H * (t.h0 + (1 - t.h0) * u), pr = Math.max(0.1, t.prof(u)) * t.rx, l = pr * (0.72 + r() * 0.42), f = bas + (t.kat ? (i % t.kat) * (6.283 / t.kat) + Math.floor(i / t.kat) * 0.9 + (r() - 0.5) * 0.5 : i * 2.39996 + r() * 0.6), e = t.e(u) + (r() - 0.5) * 0.24, p = gov(Math.min(h, H * 0.96));
    const ce = Math.cos(e), se = Math.sin(e), fx = Math.cos(f), fz = Math.sin(f), S = l / Math.max(0.35, ce), nok = (k) => new V(p.x + fx * ce * S * k, p.y + se * S * k - t.sark * S * k * k, p.z + fz * ce * S * k);
    if (!orta || i % 3 === 0) G.boru([nok(0), nok(0.5), nok(1)], [0.16, 0.1, 0.03].map((k) => k * t.R * (1.35 - u * 0.7)), 3, kab);
    const say = Math.max(orta ? 1 : 2, Math.round((S * (igne ? 0.85 : 0.75)) / ara) + 1), ton = 0.76 + r() * 0.44, sari = (r() - 0.5) * 0.12;
    for (let j = 0; j < say; j++) {
      const k = say === 1 ? 0.72 : 0.3 + (0.74 * (j + r() * 0.3)) / (say - 0.4), B = t.k * (0.8 + r() * 0.42) * bk * (igne ? 1.08 - 0.35 * u : 1); c.copy(nok(k)); y.copy(nok(k + 0.1)).sub(c).normalize();
      c.x += (r() - 0.5) * 0.4 * t.k; c.y += (r() - 0.4) * 0.35 * t.k; c.z += (r() - 0.5) * 0.4 * t.k;
      if (igne) { a.copy(y).addScaledVector(b.set(r() - 0.5, r() - 0.35, r() - 0.5), 0.7).normalize(); b.set(-fz, (r() - 0.5) * 2.2, fx).cross(a).cross(a).normalize(); if (r() < 0.35) b.cross(a).normalize(); }
      else { a.copy(y).addScaledVector(b.set(r() - 0.5, r() - 0.5, r() - 0.5), 1.3).normalize(); b.set(r() - 0.5, (r() - 0.5) * 0.7, r() - 0.5).cross(a).normalize(); }
      const dx = c.x - p.x, dz = c.z - p.z, dis = Math.min(1.15, Math.hypot(dx, dz) / pr), g = ton * (0.48 + 0.46 * dis * dis) * (0.84 + 0.22 * u), yy = (u - 0.4) * 0.7 + 0.3, mx = dx / pr, mz = dz / pr;
      Y.kart(c, a, b, B, t.d, g, sari, (q, n) => { n.set((q.x - c.x) * 0.55 + mx, (q.y - c.y) * 0.55 + yy, (q.z - c.z) * 0.55 + mz); });
    }
  }
}

// Servi: dik duran ince sürgünler, sivri tepe; içi sık ve karanlık
function serviKur(tohum, duzey) {
  const r = zar(tohum * 104729), Y = new Kap(), G = duzey === 2 ? Y : new Kap(), kab = TUR.servi.kab, n = duzey === 2 ? 130 : duzey ? 230 : 430, bk = duzey === 2 ? 1.5 : duzey ? 1.3 : 1, c = new V(), a = new V(), b = new V();
  const en = (t) => 0.92 * Math.pow(Math.sin(Math.min(1, t * 0.93 + 0.1) * Math.PI), 0.62) * (1.12 - t * 0.6);
  G.boru([-0.4, 0.4, 2].map((y) => new V(0, y, 0)), [0.22, 0.17, 0.15], 6, duzey === 2 ? kab : null);
  { const L = Array.from({ length: 8 }, (_, i) => i / 7); Y.boru(L.map((t) => new V(0, 0.9 + t * 10.2, 0)), L.map((t) => (t === 1 ? 0.01 : 0.56 * en(t))), duzey === 2 ? 6 : 8, [0.018, 0.026, 0.009]); }
  for (let i = 0; i < n; i++) {
    const t = Math.pow((i + r()) / n, 0.92), f = i * 2.39996 + r() * 0.7, ic = r() < 0.22 ? 0.55 : 0.8 + r() * 0.24, q = en(t) * ic * (1 + 0.1 * Math.sin(f * 3 + t * 21)), B = 0.98 * (1.1 - t * 0.5) * bk, g = f + 1.5708 + (r() - 0.5) * 1.7, k = (0.3 + 0.62 * ((ic - 0.5) / 0.54)) * (0.86 + r() * 0.24) * (0.82 + 0.2 * t), fx = Math.cos(f), fz = Math.sin(f);
    c.set(fx * q, 1 + t * 10.5, fz * q); a.set(fx * (0.12 + r() * 0.2), 1, fz * (0.12 + r() * 0.2)).normalize(); b.set(Math.cos(g), 0, Math.sin(g)); Y.kart(c, a, b, B, 7, k, 0, (p, m) => m.set(fx + (p.x - c.x) * 0.8, 0.3, fz + (p.z - c.z) * 0.8));
  }
  return duzey === 2 ? [Y.geo()] : [G.geo(), Y.geo()];
}
// Çalı (bodur meşe, maki) ve geven yastığı: gövdesiz, yere oturan kubbe
function caliKur(ad, tohum, duzey) {
  const r = zar(tohum * 6151 + ad.length), Y = new Kap(), gv = ad === "geven", n = duzey === 2 ? 12 : duzey ? 22 : 40, bk = duzey === 2 ? 1.5 : duzey ? 1.2 : 1, W = gv ? 0.7 : 0.95, h = gv ? 0.42 : 1.15, c = new V(), a = new V(), b = new V();
  for (let i = 0; i < n; i++) {
    const u = 0.04 + 0.9 * ((i + r()) / n), f = i * 2.39996 + r() * 0.5, q = Math.sqrt(1 - u * u) * (0.62 + r() * 0.36), fx = Math.cos(f), fz = Math.sin(f), yk = 1 + 0.24 * Math.sin(f * 2 + tohum); c.set(fx * q * W * yk, u * h * 0.85 * (0.8 + r() * 0.35) + 0.08, fz * q * W * yk);
    a.set(fx * 0.6 + (r() - 0.5) * 0.7, 1, fz * 0.6 + (r() - 0.5) * 0.7).normalize(); b.set(r() - 0.5, (r() - 0.5) * 0.4, r() - 0.5).cross(a).normalize(); const k = (0.42 + 0.55 * u) * (0.85 + r() * 0.3); Y.kart(c, a, b, (gv ? 0.5 : 0.8) * (0.8 + r() * 0.4) * bk, TUR[ad].d, k, (r() - 0.5) * 0.12, (p, m) => m.set(p.x / W, p.y / h * 0.6 + 0.35, p.z / W));
  }
  if (duzey === 2) return [Y.geo()]; const G = new Kap(); for (let i = 0; i < 4; i++) { const f = i * 1.7 + r(); G.boru([new V(0, -0.1, 0), new V(Math.cos(f) * W * 0.5, h * 0.55, Math.sin(f) * W * 0.5)], [0.035, 0.012], 3); } return [G.geo(), Y.geo()];
}
