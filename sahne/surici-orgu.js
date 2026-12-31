// Zenbilli Ali Efendi, Seyyid Velâyet, Ümmî Sinan ve Şeyh Galib modellerinin ortak araçları: köşesi yıpranmış taş örgü, testere dişli saçak, silme, lokma parmaklık, kurşun kubbe.
// M(u, h, d): u dışarıdan bakana göre sağa, h yukarı, d dışa (metre) → [x, y, yükseklik]
import { doku, rasgele, tuval } from "./dokular.js";
import { isle } from "./foto.js";
import { eskit } from "./bursa-ortak.js";
import { malzeme, yarim, kar, PI } from "./cimcime-ortak.js";
import { yuzTas } from "./kesme-yuz-ortak.js";
import { Mt, sivaD } from "./bursevi-hayrani-doku.js";
import { dikis } from "./tahir-zuhre-orgu.js";
import { cubuk } from "./hudayi.js";
import { sivN } from "./ahmed-gazi-becin-ortak.js";
import { ofset } from "./yapi.js";

/* ---------- Taş örgü: her taş ayrı, köşesi kırık, derzi geride ---------- */
// delik: [{h0, h1, w(h) → [sol, sağ]}]; K: renkler; ton(u, h): eskime; kose: köşe kırığı; oyn: kenar oynaması
export function orgu(Y, YH, M, { u0, u1, h0, h1, boy, en, g = 0.01, kose = 0.02, oyn = 0.006, kal = [0, 0.012], dip = -0.014, delik = [], K, harc, ton = () => 1, ara = 0.1, pah = 0.012, ince = false, r }) {
  const o = M(0, 0, 0), a1 = M(1, 0, 0), a2 = M(0, 0, 1), eu = [a1[0] - o[0], a1[1] - o[1]], en3 = [a2[0] - o[0], a2[1] - o[1]], sec = (z) => K[(z() * K.length) | 0], cx0 = (x, y) => x + (y - x) * (0.3 + r() * 0.4);
  const dur = [...new Set(delik.flatMap((d) => [d.h0, d.h1, d.y ?? d.h0]))].filter((x) => x > h0 && x < h1).sort((a, b) => a - b); let h = h0;
  while (h < h1 - 0.005) {
    let q = boy[0] + r() * (boy[1] - boy[0]); const s = dur.find((d) => d > h + 0.01); if (s && h + q > s - boy[0] * 0.45) q = s - h; if (h + q > h1 - boy[0] * 0.45) q = h1 - h; const hm = h + q / 2;
    const L = delik.filter((d) => d.h0 < h + q - 0.004 && d.h1 > h + 0.004).map((d) => { const A = d.w(Math.min(d.h1, Math.max(d.h0, h + q * 0.12))), B = d.w(Math.min(d.h1, Math.max(d.h0, h + q * 0.88))); return [Math.min(A[0], B[0]), Math.max(A[1], B[1])]; }).filter((d) => d[1] > d[0]).sort((a, b) => a[0] - b[0]); let u = u0; const X = []; for (const [a, b] of L) { if (a > u + 0.015) X.push([u, a]); u = Math.max(u, b); } if (u < u1 - 0.015) X.push([u, u1]);
    for (const [a, b] of X) {
      const bh = kar(harc, ton((a + b) / 2, hm)); YH.dort(M(a, h, dip), M(b, h, dip), M(b, h + q, dip), M(a, h + q, dip), [a / 4, h / 4, b / 4, h / 4, b / 4, (h + q) / 4, a / 4, (h + q) / 4], bh);
      const w = []; let t = 0; while (t < b - a - en[0] * 0.5) { const z = en[0] + r() * (en[1] - en[0]); w.push(z); t += z; } if (!w.length) { w.push(b - a); t = b - a; } const k = (b - a) / t; let x = a; for (const z of w) { tas(x, x + z * k, h, h + q); x += z * k; }
    } h += q;
  }
  function tas(xa, xb, ya, yb) {
    const e = () => (r() - 0.5) * 2 * oyn, a = xa + g + Math.abs(e()), b = xb - g - Math.abs(e()), c = ya + g + Math.abs(e()), d = yb - g - Math.abs(e()); if (b - a < 0.008 || d - c < 0.008) return; const m = Math.min(b - a, d - c) * 0.42, ks = () => Math.min(m, kose * (0.4 + r() * 1.1)), [p, q, s, t] = [ks(), ks(), ks(), ks()], kl = kal[0] + r() * (kal[1] - kal[0]);
    const j = () => r() * oyn * 1.6, D = ince ? [[a + p, c], [cx0(a, b), c + j()], [b - q, c], [b, c + q], [b - j(), cx0(c, d)], [b, d - s], [b - s, d], [cx0(a, b), d - j()], [a + t, d], [a, d - t], [a + j(), cx0(c, d)], [a, c + p]] : [[a + p, c], [b - q, c], [b, c + q], [b, d - s], [b - s, d], [a + t, d], [a, d - t], [a, c + p]], N = D.length;
    const cx = (a + b) / 2, cy = (c + d) / 2, ic = Math.min(pah, m * 0.5), us = [r(), r()], v0 = Y.p.length / 3, base = kar(sec(r), 1 - ara / 2 + r() * ara);
    for (let i = 0; i < 2 * N; i++) { const f = i < N, [x, y] = D[i % N], dx = x - cx, dy = y - cy, X = f ? x - Math.sign(dx) * Math.min(ic, Math.abs(dx)) : x, Z = f ? y - Math.sign(dy) * Math.min(ic, Math.abs(dy)) : y, W = M(X, Z, f ? kl : dip); let nu = 0, nh = 0, nn = 1; if (!f) { nu = (dx / (b - a)) * 1.7; nh = (dy / (d - c)) * 1.7; nn = 0.75; const l = Math.hypot(nu, nh, nn); nu /= l; nh /= l; nn /= l; } Y.v(...W, [eu[0] * nu + en3[0] * nn, nh, -(eu[1] * nu + en3[1] * nn)], us[0] + X / 4, us[1] + Z / 4, base, ton(X, Z) * (f ? 1 : 0.8)); }
    for (let i = 1; i < N - 1; i++) Y.i.push(v0, v0 + i, v0 + i + 1); for (let i = 0; i < N; i++) { const k = (i + 1) % N; Y.i.push(v0 + N + i, v0 + N + k, v0 + k, v0 + N + i, v0 + k, v0 + i); }
  }
}
export const dik = (x, w, h0, h1) => ({ h0, h1, w: () => [x - w, x + w] }); // dikdörtgen boşluk (w yarım en)
// Sivri/yuvarlak kemerli boşluk: f(u) kemer eğrisi (üzengiden, merkezden), y: üzengi, H: kemer yüksekliği
export const kemB = (x, w, h0, y, H, f, w0 = w) => ({ h0, h1: y + H, y, w: (h) => { if (h <= y) return [x - w0, x + w0]; let a = 0, b = w; for (let i = 0; i < 18; i++) { const m = (a + b) / 2; f(m) > h - y ? (a = m) : (b = m); } return [x - a, x + a]; } });
// Kemer köşelerinde taş sıralarının bıraktığı basamaklı boşluğu örten düz dolgu
export const kemerDolgu = (T, ad, M, x, w, H, y, gen, c, d = -0.006, pay = 0.36) => { const G = w + gen + pay * 0.8, K = sivN(w + 0.004, H + 0.004, y, 24, x); T.pano(ad, M, [[x - G, y], ...K, [x + G, y], [x + G, y + H + gen + pay], [x - G, y + H + gen + pay]], d, c); };
/* Eskime: saçak altı akıntı, dipte nem, iri solgun lekeler */
export function eskime(r, { H, ak = 0.22, nem = 0.2, leke = 0.08, nemH = 0.7, akH = 2.4 } = {}) {
  const f = Array.from({ length: 8 }, () => r() * 9); return (u, h) => { const a = Math.max(0, Math.sin(u * 2.3 + f[0]) * Math.sin(u * 5.3 + f[1]) + 0.35 * Math.sin(u * 13 + f[2])), y = Math.min(1, Math.max(0, 1 - (H - h) / akH)); return (1 - ak * a * y ** 0.8) * (1 - nem * Math.max(0, 1 - Math.max(0, h) / (nemH * (0.8 + 0.4 * Math.sin(u * 1.7 + f[3]))))) * (1 + leke * Math.sin(u * 1.1 + f[4]) * Math.sin(h * 1.4 + u * 0.4 + f[5]) + leke * 0.6 * Math.sin(u * 3.1 + f[6]) * Math.sin(h * 3.7 + f[7])); };
}
/* ---------- Çokgen boyunca silme: L = [[dışa, h, ton]..] alttan üste ---------- */
export function silmeCok(Y, p, z, L, c, kap = null) { const R = L.map(([d]) => ofset(p, d)); for (let k = 1; k < L.length; k++) for (let i = 0; i < p.length; i++) { const j = (i + 1) % p.length, l = Math.hypot(p[j][0] - p[i][0], p[j][1] - p[i][1]) / 4; Y.dort([...R[k - 1][i], z + L[k - 1][1]], [...R[k - 1][j], z + L[k - 1][1]], [...R[k][j], z + L[k][1]], [...R[k][i], z + L[k][1]], [0, k * 0.05, l, k * 0.05, l, k * 0.05 + 0.05, 0, k * 0.05 + 0.05], kar(c, L[k][2] ?? 1)); } if (kap) Y.duz(R.at(-1), null, z + L.at(-1)[1], kap, 4); }
/* ---------- Testere dişi tuğla sırası ---------- */
export function testere(T, M, u0, u1, h, { d0 = 0, d1 = 0.1, b = 0.07, a = 0.13, K, ust = 0.03 }) { const { sec, r } = T, n = Math.round((u1 - u0) / (T.cep ? a * 1.6 : a)), w = (u1 - u0) / n, Y = T.Y("Tugla"), uv = [0, 0, 0.03, 0, 0.03, 0.02, 0, 0.02]; Y.dort(M(u0, h, d0), M(u1, h, d0), M(u1, h + b, d0), M(u0, h + b, d0), uv, kar(K[0], 0.4));
  for (let i = 0; i < n; i++) { const x = u0 + i * w, c = kar(sec(K), 0.86 + r() * 0.28), t = d1 - r() * 0.012, A = [x, d0], C = [x + w / 2, t], D = [x + w, d0]; Y.dort(M(A[0], h, A[1]), M(C[0], h, C[1]), M(C[0], h + b, C[1]), M(A[0], h + b, A[1]), uv, c); Y.dort(M(C[0], h, C[1]), M(D[0], h, D[1]), M(D[0], h + b, D[1]), M(C[0], h + b, C[1]), uv, kar(c, 0.8)); Y.dort(M(...[A[0], h, A[1]]), M(D[0], h, D[1]), M(C[0], h, C[1]), M(C[0], h, C[1]), uv, kar(c, 0.6)); }
  if (ust) { const c = kar(K[1], 0.85); Y.dort(M(u0, h + b, d1 + 0.02), M(u1, h + b, d1 + 0.02), M(u1, h + b + ust, d1 + 0.02), M(u0, h + b + ust, d1 + 0.02), [0, 0, (u1 - u0) / 4, 0, (u1 - u0) / 4, 0.01, 0, 0.01], c); Y.dort(M(u0, h + b, d0), M(u1, h + b, d0), M(u1, h + b, d1 + 0.02), M(u0, h + b, d1 + 0.02), uv, kar(c, 0.5)); } }
/* ---------- Lokmalı demir parmaklık ---------- */
export function lokma(S, ad, M, x0, x1, y0, y1, d, c, { a = 0.165, q = 0.012, k = 0.024 } = {}) { const nx = Math.max(2, Math.round((x1 - x0) / a)), ny = Math.max(2, Math.round((y1 - y0) / a)), X = (i) => x0 + ((x1 - x0) * i) / nx, Z = (j) => y0 + ((y1 - y0) * j) / ny; for (let i = 0; i <= nx; i++) cubuk(S, ad, M(X(i), y0, d), M(X(i), y1, d), q, c, 5); for (let j = 0; j <= ny; j++) cubuk(S, ad, M(x0, Z(j), d), M(x1, Z(j), d), q, c, 5); if (!S.cep) for (let i = 1; i < nx; i++) for (let j = 1; j < ny; j++) cubuk(S, ad, M(X(i), Z(j) - k, d), M(X(i), Z(j) + k, d), k, c, 6); }
/* ---------- Dikişli kurşun kubbe ---------- */
export function kubbe(S, ad, C, y, R, H, n, c, { faz = 0, bas = 0.04, ara = 0 } = {}) { const cep = !!S.cep, m = cep ? 9 : 14, P = Array.from({ length: m + 1 }, (_, i) => { const f = bas + (i / m) * (PI / 2 - bas); return [Math.max(0.004, R * Math.cos(f)), y + H * Math.sin(f)]; }); S.torna(ad, C, P, cep ? 32 : 60, c, 6, 0.6); dikis(S, ad, C, P, n, kar(c, 0.9), { q: 0.028, kabar: 0.012, faz }); if (ara) for (let i = 2; i < m - 2; i += 3) S.torna(ad, C, [[P[i][0] + 0.012, P[i][1] - 0.012], [P[i][0] + 0.016, P[i][1] + 0.012]], cep ? 32 : 60, kar(c, 0.84)); }
/* ---------- Kaplamalar ---------- */
const kursunT = (th) => { const [c, x] = tuval(512), r = rasgele(th); x.fillStyle = "#e8e9ea"; x.fillRect(0, 0, 512, 512); eskit(c, x, th + 1, 0.22); for (let i = 0; i < 160; i++) { x.fillStyle = r() < 0.5 ? "rgba(255,255,255,.1)" : "rgba(66,68,70,.08)"; const X = r() * 512, Y = r() * 512; x.fillRect(X, Y, 2 + r() * 8, 30 + r() * 120); } return c; };
const betonT = (th) => { const [c, x] = tuval(512), r = rasgele(th); x.fillStyle = "#e7e5df"; x.fillRect(0, 0, 512, 512); eskit(c, x, th + 1, 0.3); for (let i = 0; i < 2500; i++) { x.fillStyle = r() < 0.6 ? "rgba(50,46,40,.14)" : "rgba(255,255,250,.2)"; x.fillRect(r() * 512, r() * 512, 1 + r() * 2, 1 + r() * 2); } return c; };
export const duzDoku = () => { const [c, x] = tuval(64); x.fillStyle = "#f4f2ee"; x.fillRect(0, 0, 64, 64); return doku(c); };
export const soMalzeme = (on, cep, tohum, ek = () => ({})) => malzeme(on, cep, Object.assign(() => { const Y = yarim(cep), dz = duzDoku(), ku = { uv: [4, 4] }; return {
  ...yuzTas(on, cep, tohum, { damar: 12, nokta: 7000 }), [on + "Harc"]: isle(Mt({ map: dz, roughness: 1 }), "puruzlu", { ...ku, guc: 0.5, kabart: 1, doy: 0.06 }), [on + "Tugla"]: isle(Mt({ map: dz, roughness: 0.95 }), "puruzlu", { ...ku, guc: 0.5, kabart: 0.9, doy: 0.06 }), [on + "Kursun"]: Mt({ map: doku(Y(kursunT(tohum + 3)), { tam: true }), roughness: 0.7, metalness: 0.08 }), [on + "Beton"]: isle(Mt({ map: doku(Y(betonT(tohum + 5)), { tam: true }), roughness: 0.96 }), "puruzlu", { ...ku, guc: 0.4, kabart: 0.7, doy: 0.05 }),
  [on + "Siva"]: isle(Mt({ map: doku(Y(sivaD(tohum + 7, 0.05))), roughness: 0.95 }), "puruzlu", { ...ku, guc: 0.25, kabart: 0.5, doy: 0.02 }), [on + "Kiremit"]: Mt({ roughness: 0.92 }), [on + "Boya"]: Mt({ roughness: 0.55 }), [on + "Cam"]: Mt({ color: "#20262a", roughness: 0.22, metalness: 0.15 }), [on + "Kara"]: Mt({ color: "#0c0d0d", roughness: 1 }), ...ek(Y)
}; }, { kaynak: tohum + "|" + ek }));
