// MEHMED İZZÎ BEDREDDİN: mermer yüzün dokusu (blok derzleri, yağmur izi, kaidede yosun) ve moloz duvar
import { rasgele, tuval } from "./dokular.js";
const PI = Math.PI;

// Tek yüz: en 6,96 m, kot -2,9..6,1 m. Üstte kesme mermer bloklar, altta yosunlu kaide
export function yuzT(cep) {
  const W = cep ? 896 : 1792, H = Math.round((W * 9) / 6.96), q = W / 6.96, [c, x] = tuval(W, H), r = rasgele(1920), Y = (h) => H - (h + 2.9) * q;
  x.fillStyle = "#d3d3cd"; x.fillRect(0, 0, W, H);
  const blok = (y0, y1, L, oy) => { let a = -r() * 0.4; while (a < 6.96) { const w = L * (0.7 + r() * 0.7), v = (r() - 0.5) * oy; x.fillStyle = v > 0 ? `rgba(248,247,242,${v})` : `rgba(112,114,108,${-v})`; x.fillRect(a * q, Y(y1), w * q, (y1 - y0) * q); for (let i = 0; i < 5; i++) { const e = a + r() * w, k = r() * 0.5; x.strokeStyle = `rgba(110,118,124,${0.05 + r() * 0.1})`; x.lineWidth = (0.01 + r() * 0.05) * q; x.save(); x.beginPath(); x.rect(a * q, Y(y1), w * q, (y1 - y0) * q); x.clip(); x.beginPath(); x.moveTo((e - k) * q, Y(y0)); x.lineTo((e + k) * q, Y(y1)); x.stroke(); x.restore(); } x.fillStyle = "rgba(78,76,68,.55)"; x.fillRect((a + w) * q, Y(y1), Math.max(1, 0.006 * q), (y1 - y0) * q); a += w; } x.fillStyle = "rgba(78,76,68,.5)"; x.fillRect(0, Y(y0), W, Math.max(1, 0.006 * q)); };
  for (const [a, b] of [[3.6, 3.98], [3.98, 4.36], [4.36, 4.74], [4.74, 5.1], [5.1, 5.45], [5.45, 6.1]]) blok(a, b, 1.15, 0.5); blok(0.8, 3.6, 1.7, 0.22); for (const [a, b] of [[-2.9, -2.2], [-2.2, -1.5], [-1.5, -0.7], [-0.7, 0.05], [0.05, 0.8]]) blok(a, b, 1.0, 0.45);
  // Yağmur izi: silmelerden aşağı ince, düzensiz şeritler
  const iz = (h, n, boy, k) => { for (let i = 0; i < n; i++) { const a = r() * W, l = boy * (0.2 + r()) * q, w = (0.01 + r() ** 2 * 0.09) * q, g = x.createLinearGradient(0, Y(h), 0, Y(h) + l), al = k * (0.3 + r() * 0.7), re = r() < 0.72 ? "84,82,72" : "132,100,66"; g.addColorStop(0, `rgba(${re},${al})`); g.addColorStop(1, `rgba(${re},0)`); x.fillStyle = g; x.beginPath(); x.moveTo(a - w / 2, Y(h)); x.lineTo(a + w / 2, Y(h)); x.lineTo(a + w * (r() - 0.3) * 0.6, Y(h) + l); x.closePath(); x.fill(); } };
  iz(6.1, 190, 0.7, 0.62); iz(5.44, 150, 1.1, 0.42); iz(3.55, 60, 0.9, 0.24); for (let i = 0; i < 420; i++) { const h = 3.6 + r() * 2.5, a = r() * W, s = (0.05 + r() * 0.3) * q; const g = x.createRadialGradient(a, Y(h), 0, a, Y(h), s); g.addColorStop(0, r() < 0.7 ? "rgba(92,90,80,.13)" : "rgba(140,116,84,.12)"); g.addColorStop(1, "rgba(92,90,80,0)"); x.fillStyle = g; x.fillRect(a - s, Y(h) - s, 2 * s, 2 * s); }
  // Kaide: benek benek yosun ve kararma
  { const [m, y] = tuval(W, H); for (let i = 0; i < 15000; i++) { const h = -2.9 + r() * 3.7, a = r() * W, s = (0.004 + r() ** 4 * 0.035) * q; y.fillStyle = r() < 0.6 ? `rgba(74,82,64,${0.04 + r() * 0.17})` : `rgba(52,54,48,${0.04 + r() * 0.16})`; y.beginPath(); y.ellipse(a, Y(h), s * (0.6 + r()), s * (0.7 + r() * 2.4), (r() - 0.5) * 0.5, 0, 7); y.fill(); } x.drawImage(m, 0, 0); } iz(0.8, 100, 1.6, 0.4);
  { const g = x.createLinearGradient(0, Y(0.8), 0, Y(-2.9)); g.addColorStop(0, "rgba(120,126,112,.1)"); g.addColorStop(1, "rgba(84,92,78,.4)"); x.fillStyle = g; x.fillRect(0, Y(0.8), W, H); }
  for (let i = 0; i < 9000; i++) { x.fillStyle = r() < 0.5 ? "rgba(60,58,50,.12)" : "rgba(255,255,255,.16)"; x.fillRect(r() * W, r() * H, 1 + r() * 2, 1 + r() * 2); } return c;
}

// 3 x 1,5 m moloz: irili ufaklı kırık taşlar, geniş pembe harç
export function molozI(cep) {
  const W = cep ? 1024 : 2048, H = W / 2, q = W / 3, [c, x] = tuval(W, H), r = rasgele(1921); x.fillStyle = "#ac968a"; x.fillRect(0, 0, W, H); const RENK = ["#a9a49a", "#979a98", "#b8ab98", "#8d9194", "#a58f80", "#bdb8ac", "#9d8a76", "#87857e", "#b29f92"];
  for (let i = 0; i < 14000; i++) { x.fillStyle = r() < 0.5 ? "rgba(120,88,78,.2)" : "rgba(222,204,194,.22)"; const s = 1 + r() * 4; x.fillRect(r() * W, r() * H, s, s); }
  const N = [], uy = (X, Y, R) => N.every(([a, b, z]) => { let d = Math.abs(a - X); d = Math.min(d, W - d); let e = Math.abs(b - Y); e = Math.min(e, H - e); return Math.hypot(d, e * 1.25) > (R + z) * 0.86; });
  for (const [R0, n] of [[0.14, 120], [0.1, 700], [0.07, 2600], [0.045, 7000], [0.028, 9000]]) for (let i = 0; i < n; i++) { const X = r() * W, Y = r() * H, R = R0 * q * (0.8 + r() * 0.4); if (uy(X, Y, R)) N.push([X, Y, R]); }
  for (const [X, Y, R] of N) { const n = 5 + ((r() * 3) | 0), P = Array.from({ length: n }, (_, i) => { const a = ((i + (r() - 0.5) * 0.5) / n) * 2 * PI, d = R * (0.86 + r() * 0.3); return [Math.cos(a) * d * 1.08, Math.sin(a) * d * 0.76]; }), k = RENK[(r() * RENK.length) | 0], t = (r() - 0.5) * 0.3;
    for (const ox of [-W, 0, W]) for (const oy of [-H, 0, H]) { if (X + ox < -R * 1.4 || X + ox > W + R * 1.4 || Y + oy < -R * 1.4 || Y + oy > H + R * 1.4) continue; const yol = (m = 1) => { x.beginPath(); P.forEach(([a, b], i) => { const [e, f] = P[(i + 1) % n]; i || x.moveTo(((a * 4 + P[n - 1][0]) / 5) * m, ((b * 4 + P[n - 1][1]) / 5) * m); x.lineTo(((a * 4 + P[(i + n - 1) % n][0]) / 5) * m, ((b * 4 + P[(i + n - 1) % n][1]) / 5) * m); x.quadraticCurveTo(a * m, b * m, ((a * 4 + e) / 5) * m, ((b * 4 + f) / 5) * m); }); x.closePath(); }; x.save(); x.translate(X + ox, Y + oy + 0.008 * q); x.rotate(t); yol(1.04); x.fillStyle = "rgba(74,52,46,.4)"; x.fill(); x.restore(); x.save(); x.translate(X + ox, Y + oy); x.rotate(t); yol(); x.fillStyle = k; x.fill(); x.clip(); const s = rasgele((X * 3 + Y) | 0); for (let i = 0; i < 40 + (R / q) ** 1.5 * 9000; i++) { x.fillStyle = s() < 0.5 ? `rgba(62,56,48,${0.08 + s() * 0.22})` : `rgba(238,234,224,${0.08 + s() * 0.2})`; x.beginPath(); x.ellipse((s() - 0.5) * R * 2.2, (s() - 0.5) * R * 1.7, (0.002 + s() ** 3 * 0.02) * q, (0.0012 + s() ** 2 * 0.004) * q, (s() - 0.5) * 0.7, 0, 7); x.fill(); } x.restore(); } }
  return c;
}
