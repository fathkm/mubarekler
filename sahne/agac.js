// Yakındaki ağaçlar: gövdeden ince dala kadar büyütülen iskelet, yapraklar dal uçlarında
import * as THREE from "three";

const TUR = {
  // H gövde boyu, R gövde yarıçapı, n dal sayıları, L dal boyları, aci dalların açılması, k yaprak kartı boyu, m uç başına kart, dik yukarı yönelme, my taç merkezi, ry/rx taç yarıçapı
  cinar: { H: 3.1, R: 0.33, n: [6, 4, 3], L: [3, 1.75, 0.95], aci: [0.42, 1.12], k: 1.12, m: 4, dik: 0.16, my: 6.8, rx: 4, ry: 3.5 },
  ihlamur: { H: 2.6, R: 0.28, n: [6, 4, 3], L: [2.7, 1.5, 0.85], aci: [0.25, 1.05], k: 1.02, m: 4, dik: 0.24, my: 6, rx: 3.3, ry: 3.4 },
  cam: { H: 5.6, R: 0.27, n: [7, 4, 2], L: [2.6, 1.4, 0.7], aci: [0.7, 1.35], k: 1.15, m: 5, dik: 0.1, my: 7.6, rx: 3.6, ry: 1.9 },
};
const zar = (t) => () => { t = (t + 0x6d2b79f5) | 0; let x = Math.imul(t ^ (t >>> 15), 1 | t); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
const geo = (P, N, U, C, I) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); if (C) g.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); return g; };

export function agacKur(ad, tohum = 1, sade = false) {
  const t = TUR[ad], r = zar(tohum * 7919 + ad.length * 131), V = THREE.Vector3, P = [], N = [], U = [], I = [], uc = [];
  // Boru: noktalar boyunca incelen halka dizisi
  const boru = (L, rad, kenar) => {
    const ilk = P.length / 3, d = new V(), a = new V(), b = new V(), yon = new V(0.31, 0.12, 0.94); let boy = 0;
    L.forEach((p, i) => {
      d.subVectors(L[Math.min(i + 1, L.length - 1)], L[Math.max(i - 1, 0)]).normalize(); a.crossVectors(d, yon).normalize(); b.crossVectors(d, a); if (i) boy += p.distanceTo(L[i - 1]);
      for (let k = 0; k <= kenar; k++) { const f = (k / kenar) * 6.28318, x = Math.cos(f), z = Math.sin(f), q = rad[i]; const nx = a.x * x + b.x * z, ny = a.y * x + b.y * z, nz = a.z * x + b.z * z; P.push(p.x + nx * q, p.y + ny * q, p.z + nz * q); N.push(nx, ny, nz); U.push(k / kenar, boy * 0.35); }
    });
    for (let i = 0; i < L.length - 1; i++) for (let k = 0; k < kenar; k++) { const o = ilk + i * (kenar + 1) + k, u = o + kenar + 1; I.push(o, o + 1, u, u, o + 1, u + 1); }
  };
  const buyu = (p, d, boy, rad, der) => {
    const say = der === 0 ? 4 : 3, L = [p.clone()], R = [rad], q = p.clone(), y = d.clone();
    for (let i = 1; i <= say; i++) { y.x += (r() - 0.5) * 0.34; y.z += (r() - 0.5) * 0.34; y.y += (r() - 0.5) * 0.2 + t.dik; y.normalize(); q.addScaledVector(y, boy / say); L.push(q.clone()); R.push(rad * (1 - (0.55 * i) / say)); }
    if (der < 2 || !sade) boru(L, R, der === 0 ? 6 : der === 1 ? 4 : 3);
    if (der === 2) { uc.push([L[2], y.clone()], [L[3], y.clone()]); return; }
    const n = t.n[der + 1], bas = r() * 6.283;
    for (let i = 0; i < n; i++) {
      const s = i === n - 1 ? 1 : 0.42 + (0.5 * i) / n + r() * 0.08, j = Math.min(say - 1, (s * say) | 0), kk = s * say - j, yer = L[j].clone().lerp(L[j + 1], kk);
      const f = bas + i * 2.4 + r() * 0.5, e = (i === n - 1 ? 0.25 : 0.62) + r() * 0.35, yan = new V(Math.cos(f), 0.1, Math.sin(f)); yan.addScaledVector(y, -yan.dot(y)).normalize();
      buyu(yer, y.clone().multiplyScalar(Math.cos(e)).addScaledVector(yan, Math.sin(e)).normalize(), t.L[der + 1] * (0.8 + r() * 0.4), Math.max(0.012, rad * (der ? 0.34 : 0.42)), der + 1);
    }
  };
  // Gövde: dipte kök yayvanlığı, hafif eğri
  const ex = (r() - 0.5) * 0.35, ez = (r() - 0.5) * 0.35, G = [-0.5, 0.05, 0.5, t.H * 0.45, t.H * 0.8, t.H * 1.2].map((y) => new V(ex * (y / t.H) ** 2, y, ez * (y / t.H) ** 2)); boru(G, [1.75, 1.45, 1.08, 0.94, 0.88, 0.5].map((k) => k * t.R), 9);
  const bas = r() * 6.283;
  for (let i = 0; i < t.n[0]; i++) { const f = bas + (i / t.n[0]) * 6.283 + (r() - 0.5) * 0.5, son = i === t.n[0] - 1, a = son ? 0.1 : t.aci[0] + (t.aci[1] - t.aci[0]) * (1 - i / t.n[0]) * (0.8 + r() * 0.3), yer = G[3].clone().lerp(G[5], son ? 1 : 0.45 + (0.5 * i) / t.n[0]); buyu(yer, new V(Math.cos(f) * Math.sin(a), Math.cos(a), Math.sin(f) * Math.sin(a)), t.L[0] * (0.82 + r() * 0.36), t.R * 0.46, 0); }
  const govde = geo(P, N, U, null, I);

  // Yapraklar: her dal ucunda birkaç kart; tacın içi ve altı gölgeli, üstü ve dışı açık
  const YP = [], YN = [], YU = [], YC = [], YI = [], M = new V(0, t.my, 0), a = new V(), b = new V(), n = new V(), c = new V(), o = new V(), oz = new V();
  for (const [p, d] of uc) {
    const ton = 0.9 + r() * 0.2, sari = (r() - 0.5) * 0.14, kart = sade ? 2 : t.m;
    for (let i = 0; i < kart; i++) {
      c.set((r() - 0.5) * 0.85, (r() - 0.4) * 0.6, (r() - 0.5) * 0.85).add(p); const B = t.k * (0.75 + r() * 0.5) * (sade ? 1.4 : 1);
      // Kart dalın yönüne yakın uzanır, yüzü rastgele döner
      a.copy(d).addScaledVector(o.set(r() - 0.5, r() - 0.6, r() - 0.5), 1.3).normalize(); b.set(r() - 0.5, (r() - 0.5) * 0.7, r() - 0.5).cross(a).normalize();
      o.subVectors(c, M); const dis = Math.min(1.25, Math.hypot(o.x / t.rx, o.y / t.ry, o.z / t.rx)), ust = o.y / t.ry, k = ton * (0.36 + 0.5 * dis * dis) * (0.86 + 0.2 * Math.max(-1, Math.min(1, ust)));
      const s = YP.length / 3;
      for (const [x, y] of [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]]) {
        oz.copy(c).addScaledVector(b, x * B).addScaledVector(a, y * B); YP.push(oz.x, oz.y, oz.z); YU.push(x + 0.5, y + 0.5);
        n.subVectors(oz, p).multiplyScalar(0.8).addScaledVector(o, 1 / t.rx); n.y += 0.35; n.normalize(); YN.push(n.x, n.y, n.z); YC.push(k * (1 + sari), k, k * (1 - Math.abs(sari)));
      }
      YI.push(s, s + 1, s + 2, s, s + 2, s + 3);
    }
  }
  return [govde, geo(YP, YN, YU, YC, YI)];
}

// Servi: dik duran ince sürgünler, sivri tepe
export function serviKur(tohum = 1) {
  const r = zar(tohum * 104729), P = [], N = [], U = [], C = [], I = [];
  const en = (t) => 0.92 * Math.pow(Math.sin(Math.min(1, t * 0.93 + 0.1) * Math.PI), 0.62) * (1.12 - t * 0.6);
  for (let i = 0; i < 430; i++) {
    const t = Math.pow((i + r()) / 430, 0.92), f = i * 2.39996 + r() * 0.7, ic = r() < 0.22 ? 0.55 : 0.8 + r() * 0.24, q = en(t) * ic * (1 + 0.1 * Math.sin(f * 3 + t * 21)), x = Math.cos(f) * q, z = Math.sin(f) * q, y = 1 + t * 10.5, B = 0.95 * (1.1 - t * 0.5), W = B * 0.62;
    const g = f + 1.5708 + (r() - 0.5) * 1.7, bx = Math.cos(g), bz = Math.sin(g), eg = 0.12 + r() * 0.2, s = P.length / 3, k = (0.3 + 0.62 * ((ic - 0.5) / 0.54)) * (0.86 + r() * 0.24) * (0.82 + 0.2 * t);
    for (const [u, v] of [[-0.5, -0.4], [0.5, -0.4], [0.5, 0.6], [-0.5, 0.6]]) { const d = v * B * eg; P.push(x + bx * u * W + Math.cos(f) * d, y + v * B, z + bz * u * W + Math.sin(f) * d); U.push(u + 0.5, v + 0.4); const l = Math.hypot(Math.cos(f) + bx * u * 0.8, 0.3, Math.sin(f) + bz * u * 0.8); N.push((Math.cos(f) + bx * u * 0.8) / l, 0.3 / l, (Math.sin(f) + bz * u * 0.8) / l); C.push(k, k, k); }
    I.push(s, s + 1, s + 2, s, s + 2, s + 3);
  }
  return geo(P, N, U, C, I);
}
