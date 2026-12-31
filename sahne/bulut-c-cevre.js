// Türbenin çevresi (30. tur): sokaktaki komşu yapı, dikili araç, direk, ağaç türü ve yapraksız ağaç. Yalnız fotoğrafta görülen çevre için kullanılır.
import { kar } from "./cimcime-ortak.js";
import { tuval, rasgele } from "./dokular.js";

const alan2 = (p) => p.reduce((s, q, i) => { const n = p[(i + 1) % p.length]; return s + q[0] * n[1] - n[0] * q[1]; }, 0);
// Serpiştirme bitince: agac [[tür, a, b, boy]], araba [[a, b, [da, db]]], lamba [[a, b]]; sil(a, b): rastgele ağaç, araç ve lambanın durmayacağı yer. Türler: cinar ihlamur gurgen mese cam karacam kizilcam ladin kavak servi zeytin
export function cevre(S, o, { agac = [], araba = [], lamba = [], sil } = {}) {
  const P = (a, b) => o.P(a, b).slice(0, 2), IG = { servi: "servi", cam: "cam", karacam: "cam", kizilcam: "cam", ladin: "cam" };
  for (const [, a, b] of agac) (S.ekEngel ||= []).push(P(a, b)); if (!S.serpistir) return; const eski = S.serpistir;
  S.serpistir = function (bk) {
    const d = eski.call(this, bk);
    if (sil) { const tut = (q) => !sil(...o.ab(q[0], q[1])); for (const k of ["cinar", "servi", "cam"]) d.agac[k] = d.agac[k].filter((q) => !q[3] || tut(q)); for (const k of ["araba", "lamba"]) d[k] = d[k].filter(tut); }
    for (const [t, a, b, s] of agac) d.agac[IG[t] || "cinar"].push([...P(a, b), s, t]);
    for (const [a, b, [x, y]] of araba) { const p = P(a, b), q = P(a + x, b + y); d.araba.push([...p, Math.atan2(q[1] - p[1], q[0] - p[0])]); }
    for (const [a, b] of lamba) d.lamba.push(P(a, b)); return d;
  };
}
// Komşu yapı: L yerel köşeler ya da [a0, a1, b0, b1]; yuz: apartman ahsap tas modern kamu konak siva; cati: "duz" | "kirma"
export function komsu(S, o, L, h0, H, { yuz = "apartman", renk, cati = "duz", catiRenk, katYuk = 3.1, ku = 0, kv = 0, dukkan = 0, genis = 3, egim = 0.45, sacak = 0.45 } = {}) {
  const K = typeof L[0] === "number" ? [[L[0], L[2]], [L[1], L[2]], [L[1], L[3]], [L[0], L[3]]] : L; let p = K.map((q) => o.P(...q).slice(0, 2)); if (alan2(p) < 0) p = p.reverse(); const g = o.g, y0 = g + h0, y1 = y0 + H, dip = Math.min(...p.map((q) => S.ham(...q)), y0) - 0.6;
  S.duvar("siva", p, dip, y0 + 0.35, { genis: 4, aralik: 1, kat: 1, katYuk: 4, r: kar(renk, 0.72) }); if (dukkan) S.duvar("dukkan", p, y0 + 0.35, y0 + dukkan, { kat: 1, katYuk: dukkan, ku, koyu: 0.72 });
  S.duvar(yuz, p, y0 + Math.max(0.35, dukkan), y1, { r: renk, katYuk, ku, kv, genis }); S.silme("siva", p, y1 - 0.12, 0.14, 0.1, renk);
  if (cati === "kirma") { const m = [0, 1].map((i) => p.reduce((s, q) => s + q[i], 0) / p.length); let u = [p[1][0] - p[0][0], p[1][1] - p[0][1]], a = Math.hypot(...u), b = Math.hypot(p[2][0] - p[1][0], p[2][1] - p[1][1]); if (b > a) { u = [p[2][0] - p[1][0], p[2][1] - p[1][1]]; [a, b] = [b, a]; } S.kirma({ m, u: [u[0] / a, u[1] / a], L: a, W: b }, y1, { r: catiRenk || [1, 1, 1], baca: false, tasma: sacak, egim }); }
  else { S.b("siva").duz(p, null, y1 + 0.02, kar(renk, 0.7)); S.duvar("siva", p, y1, y1 + 0.55, { genis: 4, aralik: 1, kat: 1, katYuk: 4, r: renk, koyu: 1 }); }
}
// Yapraksız ağaç: gövde ve dört kat dal; ad düz renkli mat malzemenin adıdır
export function ciplak(S, o, ad, a, b, h0, boy, kalin, c, r, { dal = 3, yat = 0.55, kat = 4, ilk = 0.38 } = {}) {
  const Y = S.b(ad), K = S.cep ? Math.min(3, kat) : kat, W = (p) => [...o.P(p[0], p[1]).slice(0, 2), o.g + h0 + p[2]];
  const boru = (p, q, r0, r1, n) => { const d = [0, 1, 2].map((i) => q[i] - p[i]), l = Math.hypot(...d), z = d.map((v) => v / l), x = Math.abs(z[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1], e = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]], el = Math.hypot(...e), E = e.map((v) => v / el), F = [z[1] * E[2] - z[2] * E[1], z[2] * E[0] - z[0] * E[2], z[0] * E[1] - z[1] * E[0]], A = [], P0 = W(p);
    for (let i = 0; i <= n; i++) { const f = (i / n) * 6.2832, N = [0, 1, 2].map((k) => E[k] * Math.cos(f) + F[k] * Math.sin(f)), w0 = W(p.map((v, k) => v + N[k])), nn = [w0[0] - P0[0], w0[2] - P0[2], -(w0[1] - P0[1])], t = 0.82 + 0.18 * Math.cos(f * 2 + 1); A.push([Y.v(...W(p.map((v, k) => v + N[k] * r0)), nn, i / n, 0, c, t), Y.v(...W(q.map((v, k) => v + N[k] * r1)), nn, i / n, l, c, t)]); }
    for (let i = 0; i < n; i++) { const [u0, v0] = A[i], [u1, v1] = A[i + 1]; tersMi(Y, u0, u1, v1) ? Y.i.push(u0, v1, u1, u0, v0, v1) : Y.i.push(u0, u1, v1, u0, v1, v0); } };
  const cat = (p, yon, L, R, k) => { const m = k === 0 ? 1 : 2; let q = p, d = yon, R0 = R; for (let j = 0; j < m; j++) { const e = [0, 1, 2].map((i) => q[i] + d[i] * (L / m)); boru(q, e, R0, R0 * (m === 1 ? 0.78 : 0.84), k === 0 ? 8 : k === 1 ? 5 : 3); q = e; R0 *= m === 1 ? 0.78 : 0.84; d = nor([d[0] + (r() - 0.5) * 0.3, d[1] + (r() - 0.5) * 0.3, d[2] + 0.08]); if (k > 0 && k < K && j < m - 1) cat(q, sap(d, r, yat * 1.25), L * 0.62, R0 * 0.55, k + 1); }
    if (k >= K) return; const n = k === 0 ? dal + 1 : 2 + (r() < 0.35 ? 1 : 0), f0 = r() * 6.28; for (let i = 0; i < n; i++) cat(q, sap(d, r, yat * (0.6 + r() * 0.6), f0 + (i / n) * 6.28 + r() * 0.6), L * (k === 0 ? 0.62 : 0.72) * (0.8 + r() * 0.4), R0 * (n > 2 ? 0.62 : 0.72), k + 1); };
  cat([a, b, -0.1], nor([(r() - 0.5) * 0.12, (r() - 0.5) * 0.12, 1]), boy * ilk, kalin, 0);
}
const nor = (v) => { const l = Math.hypot(...v); return v.map((x) => x / l); };
const sap = (d, r, yat, f = r() * 6.28) => { const x = Math.abs(d[2]) > 0.95 ? [1, 0, 0] : [0, 0, 1], e = nor([d[1] * x[2] - d[2] * x[1], d[2] * x[0] - d[0] * x[2], d[0] * x[1] - d[1] * x[0]]), g = [d[1] * e[2] - d[2] * e[1], d[2] * e[0] - d[0] * e[2], d[0] * e[1] - d[1] * e[0]], s = Math.sin(yat), c = Math.cos(yat); return nor([0, 1, 2].map((i) => d[i] * c + (e[i] * Math.cos(f) + g[i] * Math.sin(f)) * s)); };
// Üçgenin dönüş yönü köşe diklerine ters mi
const tersMi = (Y, a, b, c) => { const p = (i) => [0, 1, 2].map((k) => Y.p[i * 3 + k]), A = p(a), B = p(b), C = p(c), u = B.map((v, i) => v - A[i]), w = C.map((v, i) => v - A[i]), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; return n[0] * Y.n[a * 3] + n[1] * Y.n[a * 3 + 1] + n[2] * Y.n[a * 3 + 2] < 0; };
// Düz direk: aydınlatma ya da elektrik direği, gövdesi yukarı doğru incelir
export function direk(S, o, ad, a, b, h0, H, r0, c) { S.torna(ad, o.P(a, b).slice(0, 2), [[r0, o.g + h0 - 0.2], [r0, o.g + h0 + 0.6], [r0 * 0.62, o.g + h0 + H], [0.001, o.g + h0 + H + 0.01]], S.cep ? 6 : 10, c); }
// Tüysü yapraklı hurma: kalın kısa gövde, yay gibi sarkan dallar
export function hurma(S, o, gAd, yAd, a, b, h0, H, r, { boy = 2.6, n = 30, c = [0.1, 0.16, 0.05], kalin = 0.3 } = {}) {
  const p = o.P(a, b).slice(0, 2), z = o.g + h0, m = S.cep ? 8 : 22, K = []; for (let j = 0; j <= m; j++) K.push([kalin * (1.12 - 0.25 * (j / m)) * (j % 2 ? 1.1 : 0.94), z - 0.15 + (H * j) / m]); S.torna(gAd, p, K, S.cep ? 7 : 11, [0.2, 0.15, 0.1]); const Y = S.b(yAd), N = S.cep ? n >> 1 : n;
  for (let i = 0; i < N; i++) { const f = i * 2.4 + r() * 0.2, e0 = 1.35 - (i / N) * 1.5, L = boy * (0.82 + r() * 0.3), C = Math.cos(f), D = Math.sin(f), q = (t) => { const e = e0 - t * 1.25; return [p[0] + C * L * t * Math.cos((e0 + e) / 2), p[1] + D * L * t * Math.cos((e0 + e) / 2), z + H + L * t * Math.sin((e0 + e) / 2)]; }, k = S.cep ? 7 : 11, t0 = 0.75 + r() * 0.45;
    for (let j = 1; j < k; j++) { const t = j / k, A = q(t), B2 = q(t + 0.07), w = 0.42 * Math.sin(Math.PI * Math.min(1, 0.18 + t * 0.82)) + 0.06; for (const s of [-1, 1]) { const u = [A[0] - D * s * w + C * w * 0.55, A[1] + C * s * w + D * w * 0.55, A[2] - w * 0.42], cc = kar(c, t0 * (0.8 + r() * 0.4)); Y.dort(A, B2, [u[0] + C * 0.02, u[1] + D * 0.02, u[2]], u, [0, 0, 1, 0, 1, 1, 0, 1], cc); Y.dort(u, [u[0] + C * 0.02, u[1] + D * 0.02, u[2]], B2, A, [0, 0, 1, 0, 1, 1, 0, 1], cc); } } }
}
// Komşu yapının düz sıva yüzlerini iki renge böler: h altı A, üstü B; silme ve saçak kendi renginde kalır
export function ikiRenk(k, Y, h, A, B) {
  const kes = (L, s) => { const R = []; L.forEach((a, i) => { const b = L[(i + 1) % L.length], x = (a[1] - h) * s, y = (b[1] - h) * s; if (x >= 0) R.push(a); if (x * y < 0) { const t = x / (x - y); R.push(a.map((v, j) => v + (b[j] - v) * t)); } }); return R; };
  const nok = (i) => [...k.p.slice(i * 3, i * 3 + 3), ...k.n.slice(i * 3, i * 3 + 3), ...k.u.slice(i * 2, i * 2 + 2), ...k.c.slice(i * 3, i * 3 + 3)];
  const ekle = (L, c) => { if (L.length < 3) return; const b = Y.p.length / 3; for (const q of L) { Y.p.push(q[0], q[1], q[2]); Y.n.push(q[3], q[4], q[5]); Y.u.push(q[6], q[7]); Y.c.push(...(c ? c.map((v, j) => v * Math.min(1.05, q[8 + j] / 0.86)) : q.slice(8, 11))); } for (let i = 2; i < L.length; i++) Y.i.push(b, b + i - 1, b + i); };
  for (let i = 0; i < k.i.length; i += 3) { const T = [nok(k.i[i]), nok(k.i[i + 1]), nok(k.i[i + 2])], y = T.map((q) => q[1]), a = Math.min(...y), b = Math.max(...y), dik = T.every((q) => Math.abs(q[4]) < 0.02); if (dik && (b - a > 1.2 || b < h + 2)) { ekle(kes(T, -1), A); ekle(kes(T, 1), B); } else ekle(T, null); }
}
// o.agac içinde beşinci öğe tür adıysa ağacı o türle çizdirir (çekirdek liste türü taşımaz)
export function turler(S, o) {
  const L = o.agac.filter((a) => a[4]), eski = S.serpistir; if (!L.length || !eski) return;
  S.serpistir = function (bk) { const d = eski.call(this, bk); for (const [t, x, y, , tur] of L) for (const q of d.agac[t] || []) if (Math.abs(q[0] - x) + Math.abs(q[1] - y) < 0.01) q[3] = tur; return d; };
}
// Yer örtüsü: [a0, a1, b0, b1] alanını en x boy taşlarla döşer; h(a, b) yükseklik, renk(i, j) taş rengi, test(a, b) taşın konacağı yer
export function doseme(S, o, ad, [a0, a1, b0, b1], en, boy, h, renk, { test, derz = 0.008, kay = 0, uv = 0.5 } = {}) {
  const Y = S.b(ad), V = (a, b) => [...o.P(a, b).slice(0, 2), o.g + (typeof h === "function" ? h(a, b) : h)]; let j = 0;
  for (let b = b0; b < b1 - 0.01; b += boy, j++) for (let a = a0 - (kay && j % 2 ? en * kay : 0), i = 0; a < a1 - 0.01; a += en, i++) { const x0 = Math.max(a, a0) + derz, x1 = Math.min(a + en, a1) - derz, y0 = b + derz, y1 = Math.min(b + boy, b1) - derz; if (x1 - x0 < 0.02 || (test && !test((x0 + x1) / 2, (y0 + y1) / 2))) continue; Y.dort(V(x0, y1), V(x1, y1), V(x1, y0), V(x0, y0), [x0, y0, x1, y0, x1, y1, x0, y1].map((v) => v * uv), renk(i, j)); }
}
// Alandaki çim ve ot serpiştirmesini kaldırır: test(a, b) doğruysa durmaz
export function otsuz(S, o, test) {
  if (!S.serpistir) return; const eski = S.serpistir;
  S.serpistir = function (bk) { const d = eski.call(this, bk); for (const k of ["ot", "cimen"]) if (d[k]) d[k] = d[k].filter((q) => !test(...o.ab(q[0], q[1]))); return d; };
}
// Yapraklı çalı: elips içinde küçük yaprak yüzleri
export function cali(S, o, ad, a, b, h0, [ra, rb, H], renk, r, n = 1500) {
  const Y = S.b(ad), N = S.cep ? Math.round(n * 0.3) : n, V = (x, y, h) => [...o.P(x, y).slice(0, 2), o.g + h];
  for (let i = 0; i < N; i++) { const f = r() * 6.2832, y = r(), q = Math.sqrt(Math.max(0.05, 1 - (y * 1.9 - 0.9) ** 2)) * (0.62 + 0.38 * Math.sqrt(r())) * (1 + 0.14 * Math.sin(f * 3 + a)), x = a + Math.cos(f) * ra * q, z = b + Math.sin(f) * rb * q, h = h0 + y * H, t = r() * 6.28, l = 0.028 + r() * 0.032, y1 = 0.35 + r() * 0.65, e = r() * 6.28, c = Math.cos(t) * l, s = Math.sin(t) * l, m = Math.cos(e) * l * 0.7, k = renk[(r() * renk.length) | 0]; Y.dort(V(x - c, z - s, h - l * 0.5 * y1), V(x - s * 0.5, z + c * 0.5 + m, h - l * y1), V(x + c, z + s, h + l * 0.5 * y1), V(x + s * 0.5, z - c * 0.5 + m, h + l * y1), [0, 0, 1, 0, 1, 1, 0, 1], k.map((v) => v * (0.55 + 0.5 * y + r() * 0.25))); }
}

// Kesme taşın yüzü (31. tur): bulut gibi iri leke yerine ince tane, gözenek, tarak izi ve silik akıntı. Renk taştan gelir, doku yalnız ton verir
export const tasY = (t, oyuk) => { const n = 1024, [c, x] = tuval(n), r = rasgele(t); x.fillStyle = "#dedad3"; x.fillRect(0, 0, n, n);
  for (let i = 0; i < 90; i++) { const a = r() * n, b = r() * n, s = 60 + r() * 130, g = x.createRadialGradient(a, b, 0, a, b, s); g.addColorStop(0, i % 2 ? "rgba(110,100,88,.07)" : "rgba(255,252,246,.09)"); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(a - s, b - s, 2 * s, 2 * s); }
  for (let i = 0; i < 26000; i++) { x.fillStyle = r() < 0.55 ? `rgba(66,58,50,${r() * 0.2})` : `rgba(255,252,246,${r() * 0.22})`; x.fillRect(r() * n, r() * n, 1 + r() * 2.5, 1 + r() * 2); }
  for (let i = 0; i < 700; i++) { x.fillStyle = `rgba(70,62,54,${0.03 + r() * 0.06})`; x.fillRect(r() * n, r() * n, 1 + r() * 2, 14 + r() * 60); }
  if (oyuk) for (let i = 0; i < 5200; i++) { const s = 0.7 + r() ** 4 * 3.6; x.fillStyle = i % 4 ? `rgba(48,42,36,${0.15 + r() * 0.35})` : `rgba(255,250,240,${0.12 + r() * 0.25})`; x.beginPath(); x.ellipse(r() * n, r() * n, s * (1 + r()), s * 0.7, r() * 3, 0, 7); x.fill(); }
  return c; };
// Malzemelere ölçülen renk katsayısı (doğrusal): fotoğraf / çizim
export const tonla = (M, adlar, [a, b, c]) => { for (const k of adlar) { const m = M[k]; if (m && !m.userData.ton31) { m.userData.ton31 = 1; m.color.setRGB(m.color.r * a, m.color.g * b, m.color.b * c); } } return M; };
