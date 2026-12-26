// Bursa türbelerinin ortak araçları: yüzeye yerleştirme, sivri kemer, kuşak şeridi ve elle çizilen çini dokuları
import * as THREE from "three";
import { gurultu, rasgele, tuval } from "./dokular.js";
import { B, uz } from "./yapi.js";

export const yum = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/* ---------- Biçimler ---------- */
// Dört merkezli sivri kemer: soldan sağa nokta dizisi. W yarım açıklık, H yükseklik
export const kemerN = (W, H, y = 0, n = 24, x = 0) => Array.from({ length: n + 1 }, (_, i) => { const f = Math.PI * (1 - i / n), s = Math.abs(Math.cos(f)); return [x + W * Math.cos(f), y + H * (0.66 * Math.sqrt(Math.max(0, 1 - s ** 2.6)) + 0.34 * (1 - s))]; });
export const sekilN = (p, delik = []) => { const s = new THREE.Shape(p.map((q) => new THREE.Vector2(...q))); for (const d of delik) s.holes.push(new THREE.Path(d.map((q) => new THREE.Vector2(...q)))); return s; };
export const dortN = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
// a→b yüzü (dışı sağda). Konumlar yüzün ortasından ölçülür: X sağa, Y yukarı, Z dışa
export function yuz(S, a, b, g) {
  const l = uz(a, b), d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n = [d[1], -d[0]], o = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], at = (x, z = 0) => [o[0] + d[0] * x + n[0] * z, o[1] + d[1] * x + n[1] * z], V = (x, y, z = 0) => [...at(x, z), g + y];
  const mat = (x, y, z) => { const p = at(x, z); return new THREE.Matrix4().makeBasis(new THREE.Vector3(d[0], 0, -d[1]), new THREE.Vector3(0, 1, 0), new THREE.Vector3(n[0], 0, -n[1])).setPosition(p[0], g + y, -p[1]); };
  return {
    l, d, n, at, V, mat, g,
    // Kalınlığı olan parça; uv metre çarpanı
    sek(ad, sh, z, kal, r = B, uv = 0.25) { S.b(ad).geo(new THREE.ExtrudeGeometry(sh, { depth: kal, bevelEnabled: false, curveSegments: 14 }), mat(0, 0, z), r, uv); },
    // Tek yüzlü pano: doku panonun kutusuna bir kez (ya da k kez) oturur
    pano(ad, sh, z, r = B, k = [1, 1]) { const q = new THREE.ShapeGeometry(sh, 14); q.computeBoundingBox(); const { min, max } = q.boundingBox, U = q.attributes.uv, P = q.attributes.position; for (let i = 0; i < P.count; i++) U.setXY(i, ((P.getX(i) - min.x) / (max.x - min.x)) * k[0], ((P.getY(i) - min.y) / (max.y - min.y)) * k[1]); S.b(ad).geo(q, mat(0, 0, z), r, 1); },
    yuzey(ad, sh, z, uv, r = B) { S.b(ad).geo(new THREE.ShapeGeometry(sh, 14), mat(0, 0, z), r, uv); },
    kutu(ad, x, y, z, L, H, K, r = B) { S.kutu(ad, at(x, z), d, g + y, L, K, H, r, 1); },
    dik(ad, x0, x1, y0, y1, z, uv = [0, 0, 1, 1], r = B) { S.b(ad).dort(V(x0, y0, z), V(x1, y0, z), V(x1, y1, z), V(x0, y1, z), [uv[0], uv[1], uv[2], uv[1], uv[2], uv[3], uv[0], uv[3]], r); },
    // Yol boyunca kuşak. Yol saat yönünün tersineyse şerit içeride kalır
    serit(ad, p, en, z, { kapali = true, oran = 4, r = B } = {}) {
      const N = p.length, ic = p.map((b, i) => { const a = kapali || i ? p[(i + N - 1) % N] : null, c = kapali || i < N - 1 ? p[(i + 1) % N] : null, nor = (p1, p2) => { const L = uz(p1, p2) || 1; return [-(p2[1] - p1[1]) / L, (p2[0] - p1[0]) / L]; }, n1 = a ? nor(a, b) : nor(b, c), n2 = c ? nor(b, c) : n1, k = Math.max(0.4, 1 + n1[0] * n2[0] + n1[1] * n2[1]); return [b[0] + ((n1[0] + n2[0]) / k) * en, b[1] + ((n1[1] + n2[1]) / k) * en]; }); let u = 0;
      for (let i = 0; i < (kapali ? N : N - 1); i++) { const j = (i + 1) % N, L = uz(p[i], p[j]) / (en * oran); if (L < 1e-4) continue; S.b(ad).dort(V(...p[i], z), V(...p[j], z), V(...ic[j], z), V(...ic[i], z), [u, 0, u + L, 0, u + L, 1, u, 1], r); u += L; }
    }
  };
}
// Kubbe içi: doku düzlemsel oturur (göbek tam ortada)
export function icKubbe(S, ad, m, y, r, H, r0 = B, N = 56, K = 12) {
  const Y = S.b(ad), bas = Y.p.length / 3; for (let k = 0; k <= K; k++) { const e = (k / K) * (Math.PI / 2), q = r * Math.cos(e), z = H * Math.sin(e); for (let i = 0; i <= N; i++) { const t = (i / N) * 6.283185, c = Math.cos(t), s = Math.sin(t); Y.v(m[0] + c * q, m[1] + s * q, y + z, [-c * Math.cos(e), -Math.sin(e) * (r / H) * 0.7 - 0.05, s * Math.cos(e)], 0.5 + (c * q) / r / 2, 0.5 + (s * q) / r / 2, r0); } }
  for (let k = 0; k < K; k++) for (let i = 0; i < N; i++) { const p = bas + k * (N + 1) + i, z = p + N + 1; Y.i.push(p, z, z + 1, p, z + 1, p + 1); }
}
// İki halka arasını kıvrımlı Türk üçgenleriyle dolduran kuşak. alt(t), ust(t): 0..1 → [x, y, h]
export function turkUcgen(S, ad, alt, ust, n, der, merkez, { r = B, atla = () => false, cizgi } = {}) {
  const ic = (p, k) => { const d = [merkez[0] - p[0], merkez[1] - p[1]], l = Math.hypot(...d) || 1; return [p[0] + (d[0] / l) * k, p[1] + (d[1] / l) * k, p[2]]; }, Y = S.b(ad), uc = (a, b, c, k) => { const m = ic([(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3, (a[2] + b[2] + c[2]) / 3], k); for (const [p, q] of [[a, b], [b, c], [c, a]]) Y.dort(p, q, m, m, [0, 0, 0.3, 0, 0.15, 0.3, 0.15, 0.3], r); };
  for (let i = 0; i < n; i++) { if (atla((i + 0.5) / n)) continue; const a = alt(i / n), b = alt((i + 1) / n), c = ust((i + 0.5) / n), d = ust((i + 1.5) / n); uc(a, b, c, der); uc(b, d, c, -der); cizgi?.(a, c); cizgi?.(b, c); }
}

/* ---------- Çizim ---------- */
// Kıvrık dal: sarmal dal, üstünde rûmî yapraklar ve ortasında çiçek
export function sarma(x, X, Y, R, yon, { dal, yaprak, cicek, kalin = 3.4, bas = 0, tur = 9.5 }) {
  const nk = (t) => { const q = R * (1 - t * 0.8), a = bas + yon * t * tur; return [X + Math.cos(a) * q, Y + Math.sin(a) * q, a]; }; x.strokeStyle = dal; x.lineWidth = kalin; x.beginPath(); for (let i = 0; i <= 50; i++) { const [p, q] = nk(i / 50); x.lineTo(p, q); } x.stroke(); const s = R / 58;
  for (let i = 1; i < 15; i++) { const [p, q, a] = nk(i / 15); x.save(); x.translate(p, q); x.rotate(a + yon * (i % 2 ? 0.5 : 2.4)); x.scale(s, s); x.fillStyle = yaprak[i % yaprak.length]; x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(6, -13, 18, -15, 31, -6); x.bezierCurveTo(21, -6, 14, 2, 0, 0); x.fill(); x.restore(); }
  gul(x, X, Y, R * 0.24, cicek, bas);
}
export function gul(x, X, Y, R, c, a = 0) { for (let i = 0; i < 8; i++) { const t = a + (i / 8) * 6.2832; x.fillStyle = c[i % 2]; x.beginPath(); x.ellipse(X + Math.cos(t) * R * 0.62, Y + Math.sin(t) * R * 0.62, R * 0.46, R * 0.27, t, 0, 7); x.fill(); } x.fillStyle = c[2]; x.beginPath(); x.arc(X, Y, R * 0.3, 0, 7); x.fill(); }
// Döşenebilir kıvrık dallı zemin (n x n)
export function dalliZemin(x, w, h, R, tohum, K) { const r = rasgele(tohum), a = w / Math.max(1, Math.round(w / (R * 1.9))), b = h / Math.max(1, Math.round(h / (R * 1.9))); for (let j = 0, k = 0; j * b < h; j++) for (let i = 0; i * a < w; i++, k++) { const X = (i + 0.5) * a, Y = (j + 0.5) * b, bas = r() * 6.28; sarma(x, X, Y, R, (i + j) % 2 ? 1 : -1, { ...K, bas }); } for (let j = 0; j * b <= h + 1; j++) for (let i = 0; i * a <= w + 1; i++) gul(x, i * a, j * b, R * 0.2, K.cicek, 0.3); }
export function yaz(x, t, X, Y, en, boy, r, golge) { x.save(); x.direction = "rtl"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = `700 ${boy}px Amiri, "Traditional Arabic", serif`; const g = x.measureText(t).width; x.translate(X, Y); if (g > en) x.scale(en / g, 1); if (golge) { x.fillStyle = golge; x.fillText(t, 3, 4); } x.fillStyle = r; x.fillText(t, 0, 0); x.restore(); }
export function eskit(c, x, tohum, g = 0.12) { const n = 256, v = gurultu(n, tohum), [k, y] = tuval(n), o = y.createImageData(n, n); for (let i = 0; i < n * n; i++) { const a = (v[i] - 0.5) * 2; o.data.set(a > 0 ? [255, 252, 244, a * 255 * g] : [30, 34, 40, -a * 255 * g * 1.3], i * 4); } y.putImageData(o, 0, 0); x.drawImage(k, 0, 0, c.width, c.height); }
// Kesme taş/mermer blokları: 4 m'lik döşenebilir örgü
export function blok(tohum, renkler, { sira = 8, w0 = 0.7, w1 = 1.5, derz = "#8b857a", dg = 3, yas = 0.16, n = 1024, damar = 0 } = {}) {
  const [c, x] = tuval(n), r = rasgele(tohum), M = n / 4, h = n / sira; x.fillStyle = derz; x.fillRect(0, 0, n, n); const kr = (h2, k) => "#" + new THREE.Color(h2).multiplyScalar(k).getHexString();
  for (let j = 0; j < sira; j++) { const w = []; let t = 0; while (t < 4 - w0 * 0.7) { const q = w0 + r() * (w1 - w0); w.push(q); t += q; } let X = r() * n; for (const q of w) { const W = ((q * 4) / t) * M, k = kr(renkler[(r() * renkler.length) | 0], 0.92 + r() * 0.13); for (const o of [0, -n]) { x.fillStyle = k; x.fillRect(X + o + dg / 2, j * h + dg / 2, W - dg, h - dg); x.save(); x.beginPath(); x.rect(X + o + dg / 2, j * h + dg / 2, W - dg, h - dg); x.clip(); const e = rasgele(tohum + j * 31 + ((X * 7) | 0)); for (let i = 0; i < damar; i++) { x.strokeStyle = `rgba(${e() < 0.6 ? "120,122,128" : "255,255,255"},${0.1 + e() * 0.2})`; x.lineWidth = 1 + e() * 4; const y = j * h + e() * h; x.beginPath(); x.moveTo(X + o - 10, y); x.bezierCurveTo(X + o + W * 0.3, y + (e() - 0.5) * 50, X + o + W * 0.6, y + (e() - 0.5) * 50, X + o + W + 10, y + (e() - 0.5) * 70); x.stroke(); } x.restore(); } X = (X + W) % n; } }
  eskit(c, x, tohum + 5, yas); return c;
}
// Çokgen kesitli, istenen açıdan başlayan kademeli yüzey (torna'nın döndürülebileni)
export function cokTorna(S, ad, m, kesit, n, faz, r = B, uv = 0.25) { const Y = S.b(ad), nk = (q, i) => { const t = faz + (i / n) * 6.283185; return [m[0] + q * Math.cos(t), m[1] + q * Math.sin(t)]; }; let v = 0; for (let k = 1; k < kesit.length; k++) { const [q0, h0] = kesit[k - 1], [q1, h1] = kesit[k], dv = Math.hypot(q1 - q0, h1 - h0) * uv; for (let i = 0; i < n; i++) { const w0 = 2 * q0 * Math.sin(Math.PI / n) * uv, w1 = 2 * q1 * Math.sin(Math.PI / n) * uv; Y.dort([...nk(q0, i), h0], [...nk(q0, i + 1), h0], [...nk(q1, i + 1), h1], [...nk(q1, i), h1], [0, v, w0, v, (w0 + w1) / 2, v + dv, (w0 - w1) / 2, v + dv], r); } v += dv; } }
