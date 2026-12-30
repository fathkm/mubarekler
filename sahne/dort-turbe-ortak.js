// Abdurrahman Paşa, Mirimiran Mehmed Ağa, Cenderecizade ve Zeynep Hanım - Yusuf Kâmil Paşa modellerinin ortak araçları: yer dokuları, oluklu sac ve tel çit, mezar taşı serpme.
import { tuval, rasgele } from "./dokular.js";
import { eskit } from "./bursa-ortak.js";
import { cubuk } from "./hudayi.js";
import { PI, kar } from "./cimcime-ortak.js";

export const yonV = (d) => [Math.sin((d * PI) / 180), Math.cos((d * PI) / 180)]; // pusula derecesi → [doğu, kuzey]
/* ---------- Yer dokuları (4 m'de bir yinelenir) ---------- */
// Küp taş sokak: düzensiz genişlikte sıralar
export const kupTasT = (tohum, z = [160, 152, 146], { sira = 24, en = [36, 66], derz = "#77706a", renkO = 9 } = {}) => {
  const n = 1024, [c, x] = tuval(n), r = rasgele(tohum), h = n / sira; x.fillStyle = derz; x.fillRect(0, 0, n, n);
  for (let j = 0; j < sira; j++) { let X = 0; const kay = r() * n; while (X < n - 8) { let w = en[0] + r() * (en[1] - en[0]); if (n - X - w < en[0] * 0.7) w = n - X; const t = 0.88 + r() * 0.22, k = (r() - 0.5) * renkO; x.fillStyle = `rgb(${z.map((v, q) => (v * t + (q ? -k : k)) | 0)})`; for (const o of [0, -n]) { x.beginPath(); x.roundRect(X + kay + o + 2, j * h + 2 + r() * 2, w - 4, h - 4 - r() * 2, 6); x.fill(); } X += w; } }
  for (let i = 0; i < 7000; i++) { x.fillStyle = r() < 0.6 ? "rgba(50,44,38,.13)" : "rgba(255,250,240,.12)"; x.fillRect(r() * n, r() * n, 1 + r() * 2.5, 1 + r() * 2.5); } eskit(c, x, tohum + 1, 0.3); return c;
};
// Sekizgen beton taş, aralarında küçük kızıl kareler
export const sekizTasT = (tohum, z = [112, 114, 116], kiz = [128, 98, 90], m = 14) => {
  const n = 1024, [c, x] = tuval(n), r = rasgele(tohum), a = n / m; x.fillStyle = "#57544f"; x.fillRect(0, 0, n, n); const cok = (X, Y, R, k, f, q) => { x.fillStyle = `rgb(${q})`; x.beginPath(); for (let i = 0; i < k; i++) x.lineTo(X + R * Math.cos(f + (i / k) * 2 * PI), Y + R * Math.sin(f + (i / k) * 2 * PI)); x.fill(); };
  for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) { const t = 0.88 + r() * 0.24; cok((i + 0.5) * a, (j + 0.5) * a, a * 0.505, 8, PI / 8, z.map((v) => (v * t) | 0)); const s = 0.85 + r() * 0.3; for (const [p, q] of [[i, j], [i ? -9 : m, j], [i, j ? -9 : m], [i ? -9 : m, j ? -9 : m]]) if (p >= 0 && q >= 0) cok(p * a, q * a, a * 0.24, 4, 0, kiz.map((v) => (v * s) | 0)); }
  for (let i = 0; i < 6000; i++) { x.fillStyle = r() < 0.6 ? "rgba(30,28,26,.14)" : "rgba(255,250,240,.1)"; x.fillRect(r() * n, r() * n, 1 + r() * 2, 1 + r() * 2); } eskit(c, x, tohum + 1, 0.3); return c;
};
/* ---------- Oluklu galvaniz sac perde ---------- */
export function sacPerde(S, ad, a, b, z, H, c, r) { // a, b: [x, y]; z(x, y) zemin
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n = [t[1], -t[0]], Y = S.b(ad), P = (u, d, h) => { const x = a[0] + t[0] * u + n[0] * d, y = a[1] + t[1] * u + n[1] * d; return [x, y, z(x, y) + h]; }, ad1 = 0.24, m = Math.max(1, Math.round(l / ad1)), k = l / m; let lv = 1, dh = 0;
  for (let i = 0; i < m; i++) { if (i % 4 === 0) { lv = 0.88 + r() * 0.2; dh = (r() - 0.5) * 0.09; } const u = i * k; for (const [p, q, d0, d1, s] of [[0, 0.42, 0, 0, 0.9], [0.42, 0.54, 0, 0.045, 0.72], [0.54, 0.88, 0.045, 0.045, 1.02], [0.88, 1, 0.045, 0, 1.1]]) Y.dort(P(u + p * k, d0, 0.03), P(u + q * k, d1, 0.03), P(u + q * k, d1, H + dh), P(u + p * k, d0, H + dh), [(u + p * k) / 4, 0, (u + q * k) / 4, 0, (u + q * k) / 4, H / 4, (u + p * k) / 4, H / 4], kar(c, s * lv)); }
}
/* ---------- Yeşil panel tel çit ---------- */
export function telCit(S, ad, a, b, z, H, c, { h0 = 0.05, ara = 0.075, dir = 2.4, kivrik = 1 } = {}) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), P = (u, h) => { const x = a[0] + ((b[0] - a[0]) * u) / l, y = a[1] + ((b[1] - a[1]) * u) / l; return [x, y, z(x, y) + h]; }, cep = !!S.cep, A = cep ? ara * 2 : ara, m = Math.round(l / A), q = cep ? 0.0055 : 0.0035;
  for (let i = 0; i <= m; i++) cubuk(S, ad, P((i * l) / m, h0), P((i * l) / m, H), q, c, 3); const nh = Math.round((H - h0) / 0.2); for (let j = 0; j <= nh; j++) { const h = h0 + ((H - h0) * j) / nh; cubuk(S, ad, P(0, h), P(l, h), kivrik && j % 4 === 2 ? 0.008 : 0.004, c, 3); }
  const d = Math.max(1, Math.round(l / dir)); for (let i = 0; i <= d; i++) cubuk(S, ad, P((i * l) / d, -0.1), P((i * l) / d, H + 0.06), 0.028, kar(c, 0.8), 6);
}
/* ---------- Hazire: alan içine serpilmiş eski mezar taşları ---------- */
// yer(r) → [x, y] ya da null; z(x, y) zemin; az: taşların baktığı yön (derece)
export function mezarlar(S, Hz, n, yer, z, r, K, az = 0, { boy = [0.9, 1.7] } = {}) {
  const N = Math.round(S.cep ? n * 0.4 : n), U = ["omuz", "tac"].filter((q) => Hz.UC[q]), f0 = (az * PI) / 180, L = [];
  for (let i = 0; i < N * 6 && L.length < N; i++) { const p = yer(r); if (!p || L.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < 0.75)) continue; L.push(p); const h = z(...p), H = boy[0] + r() * (boy[1] - boy[0]), c = kar(K[(r() * K.length) | 0], 0.86 + r() * 0.2), f = f0 + (r() - 0.5) * 0.16; if (r() < 0.52) Hz.sutun(p, h, f, { R: 0.1 + r() * 0.05, H, bas: ["duz", "duz", "kubbe", "fes", "kavuk"][(r() * 5) | 0], cell: (r() * 3) | 0, c }); else Hz.levha(p, h, f, { w: 0.34 + r() * 0.16, H, e: 0.09, uc: U[(r() * U.length) | 0], cell: (r() * 3) | 0, c }); }
}
/* ---------- Kesme taş duvar dokusu (4 m): düşük ton farkı, ince derz, akıntı lekeleri ---------- */
export const duvarT = (tohum, L, derz, { sira = 11, en = [120, 270], leke = 0.3, akinti = 26 } = {}) => {
  const n = 1024, [c, x] = tuval(n), r = rasgele(tohum), h = n / sira; x.fillStyle = derz; x.fillRect(0, 0, n, n);
  for (let j = 0; j < sira; j++) { const kay = r() * n; let X = 0; while (X < n - 6) { let w = en[0] + r() * (en[1] - en[0]); if (n - X - w < en[0] * 0.7) w = n - X; for (const o of [0, -n]) { x.fillStyle = L[(r() * L.length) | 0]; x.fillRect(X + kay + o + 1.2, j * h + 1.2, w - 2.4, h - 2.4); } X += w; } }
  for (let i = 0; i < 900; i++) { const w = 20 + r() * 150; x.fillStyle = r() < 0.55 ? `rgba(72,64,52,${0.03 + r() * 0.05})` : `rgba(255,252,244,${0.04 + r() * 0.07})`; x.beginPath(); x.ellipse(r() * n, r() * n, w / 2, 1.5 + r() * 9, (r() - 0.5) * 0.06, 0, 7); x.fill(); }
  for (let i = 0; i < 7000; i++) { x.fillStyle = r() < 0.65 ? "rgba(66,58,48,.16)" : "rgba(255,252,246,.2)"; x.fillRect(r() * n, r() * n, 1 + r() * 2.4, 1 + r() * 1.4); }
  for (let i = 0; i < akinti; i++) { const X = r() * n, y = r() * n, B = 120 + r() * 380, w = 8 + r() * 40; for (const v of [0, -n]) { const G = x.createLinearGradient(0, y + v, 0, y + v + B); G.addColorStop(0, "rgba(64,58,48,0)"); G.addColorStop(0.25, "rgba(64,58,48,.1)"); G.addColorStop(1, "rgba(64,58,48,0)"); x.fillStyle = G; x.fillRect(X, y + v, w, B); } }
  eskit(c, x, tohum + 1, leke); return c;
};
/* ---------- İçeriden bakan yüz: u sağa, h yukarı, d odaya doğru ---------- */
export const icYuz = (C, azD, A, z) => { const n = yonV(azD), s = [n[1], -n[0]]; return (u, h, d = 0) => [C[0] + n[0] * (A - d) + s[0] * u, C[1] + n[1] * (A - d) + s[1] * u, z + h]; };
/* ---------- Beşik örtülü sanduka: düz kumaş gövde, kenar şeritleri, üstüne serilmiş işlemeli örtü ---------- */
// V(s, t, h): s baştan ayağa (0..L), t yana, h tabandan. ortu: {s0, s1, sark, ad, uv, sacak}
export function besikSanduka(S, ad, V, { L, w, h, t, renk, serit, uc = renk, ortu, serAd = ad, kal = 0.012 }) {
  const Y = S.b(ad), K = [[-w, 0], [-w, h], [0, t], [w, h], [w, 0]], uv = (a, b) => [0, 0, a / 2, 0, a / 2, b / 2, 0, b / 2];
  for (let k = 0; k < 4; k++) { const b = Math.hypot(K[k + 1][0] - K[k][0], K[k + 1][1] - K[k][1]); Y.dort(V(0, ...K[k]), V(L, ...K[k]), V(L, ...K[k + 1]), V(0, ...K[k + 1]), uv(L, b), kar(renk, k === 1 || k === 2 ? 1.05 : 0.95)); }
  for (const s of [0, L]) { Y.dort(V(s, -w, 0), V(s, w, 0), V(s, w, h), V(s, -w, h), uv(2 * w, h), kar(uc, 0.95)); Y.dort(V(s, -w, h), V(s, w, h), V(s, 0, t), V(s, 0, t), uv(2 * w, t - h), kar(uc, 0.95)); if (serit) for (let k = 0; k < 4; k++) cubuk(S, serAd, V(s, ...K[k]), V(s, ...K[k + 1]), kal, serit, 5); }
  if (serit) for (const k of [1, 2, 3]) cubuk(S, serAd, V(0, ...K[k]), V(L, ...K[k]), kal, serit, 5);
  if (!ortu) return; const { s0, s1, sark, sacak, sacAd = ad, dis = 0, cent = 0 } = ortu, O = S.b(ortu.ad), e = 0.014, eg = Math.hypot(w, t - h), n = S.cep ? 10 : 26, top = eg + sark, u0 = (q) => q / (2 * top), P = (s, y) => { const q = Math.abs(y), z = Math.sign(y) || 1; if (q <= eg) return V(s, (z * w * q) / eg + z * e * 0.5, t - ((t - h) * q) / eg + e); const f = (q - eg) / sark; return V(s, z * (w + e + 0.006 + 0.014 * f * Math.abs(Math.sin(s * 9))), h + e - (q - eg)); };
  const YB = [-top, -eg - sark * 0.5, -eg, -eg / 2, 0, eg / 2, eg, eg + sark * 0.5, top]; for (let i = 0; i < n; i++) for (let j = 0; j + 1 < YB.length; j++) { const a = s0 + ((s1 - s0) * i) / n, b = s0 + ((s1 - s0) * (i + 1)) / n; O.dort(P(a, YB[j]), P(b, YB[j]), P(b, YB[j + 1]), P(a, YB[j + 1]), [i / n, u0(YB[j] + top), (i + 1) / n, u0(YB[j] + top), (i + 1) / n, u0(YB[j + 1] + top), i / n, u0(YB[j + 1] + top)], [1, 1, 1]); }
  // Kenar saçağı
  if (sacak) { const F = S.b(sacAd), m = Math.round((s1 - s0) / (S.cep ? 0.05 : 0.025)); for (const z of [-1, 1]) for (let i = 0; i < m; i++) { const a = s0 + ((s1 - s0) * i) / m, b = s0 + ((s1 - s0) * (i + (cent ? 1 : 0.7))) / m, A = P(a, z * top), B = P(b, z * top), q = dis || 0.05; F.dort(A, B, [B[0], B[1], B[2] - (cent ? 0 : q)], [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, A[2] - q], [0, 0, 1, 0, 1, 1, 0, 1], kar(sacak, 0.85 + 0.3 * ((i * 7) % 5) / 5)); } for (const s of [s0, s1]) { const m2 = Math.round((2 * top) / (S.cep ? 0.05 : 0.025)), d = s === s0 ? -0.008 : 0.008; for (let i = 0; i < m2; i++) { const a = P(s + d, -top + (2 * top * i) / m2), b = P(s + d, -top + (2 * top * (i + (cent ? 1 : 0.7))) / m2), q = dis || 0.05; F.dort(a, b, [b[0], b[1], b[2] - (cent ? 0 : q)], [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, a[2] - q], [0, 0, 1, 0, 1, 1, 0, 1], kar(sacak, 0.85 + 0.3 * ((i * 7) % 5) / 5)); } } }
}
// Yatay kutu: eksen V(s, t, h)
export const kutuV = (S, ad, V, s0, s1, t0, t1, h0, h1, c, uv = 4) => { const p = [[s0, t0], [s1, t0], [s1, t1], [s0, t1]], Y = S.b(ad); p.forEach((a, i) => { const b = p[(i + 1) % 4], l = Math.hypot(b[0] - a[0], b[1] - a[1]); Y.dort(V(...a, h0), V(...b, h0), V(...b, h1), V(...a, h1), [0, 0, l / uv, 0, l / uv, (h1 - h0) / uv, 0, (h1 - h0) / uv], kar(c, 0.9 + (i % 2) * 0.05)); }); Y.dort(...p.map((a) => V(...a, h1)), p.flatMap(([a, b]) => [a / uv, b / uv]), c); };
