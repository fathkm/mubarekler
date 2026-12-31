// Türbe çevresinde fotoğraflarda görülen sade sokak parçaları: aydınlatma direği, demir baba, yazısız tanıtım levhası, dalları budanmış ağaç, komşu yapının cephesi.
// V(a, b, h): yerel eksenden dünya konumu; M(u, h, d): yüze bakanın sağına, yukarı, bakana doğru (metre). Yalnız sahnenin genel malzemeleri (duz, demir) kullanılır.
import { renk } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { kar, PI } from "./cimcime-ortak.js";

const DM = renk("#25292a");
// Sokak direği: tek ya da çift kollu; kol [a, b] doğrultusunda uzanır. Gece ışığı da buradan gelir
export function direk(S, V, a, b, { H = 6.5, kol = [[1, 0]], L = 1.1, q = 0.075, c = DM, h0 = 0 } = {}) {
  const n = S.cep ? 6 : 10, p = V(a, b, h0); S.torna("demir", p.slice(0, 2), [[q * 2.1, p[2] - 0.2], [q * 2.1, p[2] + 0.35], [q * 1.35, p[2] + 0.45], [q, p[2] + H * 0.5], [q * 0.7, p[2] + H]], n, c);
  for (const [x, y] of kol) { cubuk(S, "demir", V(a, b, h0 + H - 0.35), V(a + x * L * 0.55, b + y * L * 0.55, h0 + H + 0.12), q * 0.5, c, 6); const u = V(a + x * L, b + y * L, h0 + H + 0.16); cubuk(S, "demir", V(a + x * L * 0.5, b + y * L * 0.5, h0 + H + 0.1), u, q * 1.15, c, 6); S.lambaNok?.push([u[0], u[1], u[2] - 0.1]); }
}
// Demir baba
export const baba = (S, V, L, { H = 0.85, q = 0.055, c = DM, h0 = 0 } = {}) => { for (const [a, b] of L) { const p = V(a, b, h0); S.torna("demir", p.slice(0, 2), [[q * 1.5, p[2] - 0.1], [q * 1.5, p[2] + 0.08], [q, p[2] + 0.12], [q, p[2] + H - 0.12], [q * 1.35, p[2] + H - 0.1], [q * 1.2, p[2] + H - 0.02], [0.002, p[2] + H]], S.cep ? 6 : 10, c); } };
const uv = [0, 0, 1, 0, 1, 1, 0, 1];
const yuz = (S, ad, M, x0, x1, y0, y1, d, c) => S.b(ad).dort(M(x0, y0, d), M(x1, y0, d), M(x1, y1, d), M(x0, y1, d), uv, c);
export const kutuM = (S, ad, M, x0, x1, y0, y1, d0, d1, c) => { yuz(S, ad, M, x0, x1, y0, y1, d1, c); const y = S.b(ad), k = kar(c, 0.8); y.dort(M(x1, y0, d1), M(x1, y0, d0), M(x1, y1, d0), M(x1, y1, d1), uv, k); y.dort(M(x0, y0, d0), M(x0, y0, d1), M(x0, y1, d1), M(x0, y1, d0), uv, k); y.dort(M(x0, y1, d1), M(x1, y1, d1), M(x1, y1, d0), M(x0, y1, d0), uv, kar(c, 1.04)); y.dort(M(x0, y0, d0), M(x1, y0, d0), M(x1, y0, d1), M(x0, y0, d1), uv, kar(c, 0.55)); yuz(S, ad, (u, h, d) => M(x0 + x1 - u, h, d), x0, x1, y0, y1, d0, k); };
// Yazısı okunamayan levha: düz yüz, ince çerçeve; ayakları yere iner
export function levha(S, M, x, y0, w, h, { c = renk("#dcd6c4"), cer = renk("#8b8a84"), ayak = 1, kal = 0.06, d = 0 } = {}) {
  kutuM(S, "duz", M, x - w / 2, x + w / 2, y0, y0 + h, d - kal, d, c); for (const [a, b, e, f] of [[x - w / 2 - 0.03, x + w / 2 + 0.03, y0 - 0.03, y0 + 0.02], [x - w / 2 - 0.03, x + w / 2 + 0.03, y0 + h - 0.02, y0 + h + 0.03], [x - w / 2 - 0.03, x - w / 2 + 0.02, y0, y0 + h], [x + w / 2 - 0.02, x + w / 2 + 0.03, y0, y0 + h]]) kutuM(S, "demir", M, a, b, e, f, d - kal - 0.01, d + 0.012, cer);
  if (ayak && y0 > 0.06) for (const s of [-1, 1]) kutuM(S, "demir", M, x + s * w * 0.4 - 0.03, x + s * w * 0.4 + 0.03, -0.15, y0, d - kal, d - 0.005, cer);
}
// Dalları kısa budanmış ya da yapraksız ağaç; p: dip [a, b, h]
export function budanmis(S, V, [a, b, h], { H = 7, q = 0.24, k = 3, c = renk("#5d5248"), r, ince = 0.62 } = {}) {
  const dal = (p, d, l, w, s) => { let e = p; const m = s > 0 ? 3 : 2; for (let i = 0; i < m; i++) { const z = e.map((v, j) => v + (d[j] * l) / m); cubuk(S, "duz", V(...e), V(...z), w * (1 - 0.13 * i), kar(c, 0.8 + r() * 0.35), s > 1 ? 7 : s ? 4 : 3); e = z; d = [d[0] + (r() - 0.5) * 0.25, d[1] + (r() - 0.5) * 0.25, d[2] + 0.06]; const n = Math.hypot(...d); d = d.map((v) => v / n); } if (s > 0) { const n = 3, f0 = r() * 6.28; for (let i = 0; i < n; i++) { const f = f0 + (i / n) * 2 * PI + (r() - 0.5) * 0.6, m = 0.42 + r() * 0.35, y = [d[0] + Math.cos(f) * m, d[1] + Math.sin(f) * m, d[2]], t = Math.hypot(...y); dal(e, y.map((v) => v / t), l * (0.55 + r() * 0.3), w * ince, s - 1); } } };
  dal([a, b, h - 0.15], [(r() - 0.5) * 0.06, (r() - 0.5) * 0.06, 1], H * 0.42, q, S.cep ? Math.min(2, k) : k);
}
// Komşu yapının bakana dönük sade cephesi ve gövdesi: q köşeleri [a, b] (dışarıdan bakana göre soldan sağa ön yüz, sonra arka), H saçak
export function komsuYapi(S, hat, Q, H, { c, kat = [], pen = [0.9, 1.4], ara = 2.6, cer = renk("#e9e4d8"), cam = renk("#20282d"), cati = renk("#8f5a47"), silme = [], kemer = 0, h0 = -0.6 }) {
  Q.forEach((p, i) => { const M = hat(p, Q[(i + 1) % 4]), l = M.l; yuz(S, "duz", M, 0, l, h0, H, 0, c); if (i === 2) return; for (const y of silme) kutuM(S, "duz", M, -0.08, l + 0.08, y, y + 0.22, -0.02, 0.14, kar(cer, 0.92)); kutuM(S, "duz", M, -0.3, l + 0.3, H - 0.05, H + 0.2, -0.3, 0.32, kar(cer, 0.95));
    const n = Math.max(1, Math.round(l / ara)); for (const y of kat) for (let k = 0; k < n; k++) { const x = ((k + 0.5) * l) / n, w = pen[0] / 2; kutuM(S, "duz", M, x - w - 0.12, x + w + 0.12, y - 0.1, y + pen[1] + 0.12, -0.02, 0.05, cer); yuz(S, "duz", M, x - w, x + w, y, y + pen[1], 0.055, cam); if (kemer) { const m = 8, Y = S.b("duz"); for (let j = 0; j < m; j++) { const f = (j / m) * PI, g = ((j + 1) / m) * PI, F = (t, e) => [x + Math.cos(t) * (w + e), y + pen[1] + Math.sin(t) * (w + e)]; for (const [e, d, col] of [[0.12, 0.05, cer], [0, 0.06, cam]]) Y.dort(M(x, y + pen[1], d), M(...F(f, e), d), M(...F(g, e), d), M(x, y + pen[1], d), uv, col); } } for (const u of [x - 0.02]) kutuM(S, "duz", M, u, u + 0.04, y, y + pen[1] + (kemer ? w * 0.95 : 0), 0.055, 0.08, cer); if (!S.cep) kutuM(S, "duz", M, x - w, x + w, y + pen[1] * 0.62, y + pen[1] * 0.62 + 0.04, 0.055, 0.08, cer); } });
  const O = (p, k, z) => { const m = [0, 1].map((j) => Q.reduce((s, q) => s + q[j], 0) / 4), d = p.map((v, j) => v - m[j]), L = hat(Q[0], Q[1]); void L; return [m[0] + d[0] * k, m[1] + d[1] * k, z]; }, W = (p) => { const M = hat([p[0], p[1]], [p[0] + 1, p[1]]); return M(0, p[2], 0); }; for (let i = 0; i < 4; i++) { const a = Q[i], b = Q[(i + 1) % 4]; S.b("duz").dort(W(O(a, 1.03, H + 0.2)), W(O(b, 1.03, H + 0.2)), W(O(b, 0.45, H + 1.7)), W(O(a, 0.45, H + 1.7)), uv, kar(cati, 0.9 + 0.1 * (i % 2))); } S.b("duz").dort(...Q.map((p) => W(O(p, 0.45, H + 1.7))), uv, cati);
}
