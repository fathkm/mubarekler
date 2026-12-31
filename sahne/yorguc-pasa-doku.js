// Yörgüç Paşa İmareti taş dokusu: gözenekli küfeki (traverten); renk köşe rengiyle çarpılır. Kaynak: Commons'taki üç fotoğraf.
import { rasgele, tuval } from "./dokular.js";
export function travertenT(tohum) {
  const n = 1024, [c, x] = tuval(n), r = rasgele(tohum), D = (f) => { for (const a of [-n, 0, n]) for (const b of [-n, 0, n]) f(a, b); }; x.fillStyle = "#e9e6e0"; x.fillRect(0, 0, n, n);
  for (let i = 0; i < 90; i++) { const X = r() * n, Y = r() * n, q = 40 + r() * 130, k = r() < 0.55 ? "128,112,94" : "255,252,244", a = 0.05 + r() * 0.1; D((u, v) => { if (X + u + q < 0 || X + u - q > n || Y + v + q < 0 || Y + v - q > n) return; const G = x.createRadialGradient(X + u, Y + v, 0, X + u, Y + v, q); G.addColorStop(0, `rgba(${k},${a})`); G.addColorStop(1, `rgba(${k},0)`); x.fillStyle = G; x.fillRect(X + u - q, Y + v - q, 2 * q, 2 * q); }); }
  for (let i = 0; i < 26000; i++) { x.fillStyle = r() < 0.55 ? `rgba(110,96,80,${0.06 + r() * 0.12})` : "rgba(255,253,246,.2)"; x.fillRect(r() * n, r() * n, 1 + r() * 2.2, 1 + r() * 1.6); }
  // gözenekler: kümeler hâlinde, düzensiz kenarlı, altı aydınlık
  for (let k = 0; k < 150; k++) { const X = r() * n, Y = r() * n, m = 4 + r() * 16, w = 30 + r() * 120, h = 8 + r() * 46; for (let i = 0; i < m; i++) { const a = X + (r() - 0.5) * w, b = Y + (r() - 0.5) * h, q = 0.8 + r() ** 3 * 3.4, e = 0.4 + r() * 0.5, t = (r() - 0.5) * 0.8; D((u, v) => { const A = a + u, B = b + v; if (A < -20 || A > n + 20 || B < -20 || B > n + 20) return; x.fillStyle = "rgba(255,252,242,.35)"; x.beginPath(); x.ellipse(A, B + q * 0.5, q * 1.25, q * e, t, 0, 7); x.fill(); x.fillStyle = `rgba(74,60,46,${0.28 + (i % 5) * 0.07})`; x.beginPath(); x.ellipse(A, B, q * 1.2, q * e, t, 0, 7); x.fill(); }); } }
  // ince çatlaklar
  for (let i = 0; i < 12; i++) { let X = r() * n, Y = r() * n, t = r() * 6; x.strokeStyle = "rgba(96,82,66,.3)"; x.lineWidth = 0.8 + r(); x.beginPath(); x.moveTo(X, Y); for (let k = 0; k < 9; k++) { t += (r() - 0.5) * 0.9; X += Math.cos(t) * 13; Y += Math.sin(t) * 13; x.lineTo(X, Y); } x.stroke(); }
  return c;
}
