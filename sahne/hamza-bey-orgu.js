// Bursa'nın dört küçük türbesinin (Hamza Bey, Pîr Emîr, Timurtaş Paşa, Pars Bey) ortak araçları:
// kabartılı taş-tuğla örgüsü, tek tek taşlı kemer, testere dişi saçak, dilimli kurşun kubbe, demir şebeke, yaprak öbekleri.
import * as THREE from "three";
import { B, uz, renk, ofset } from "./yapi.js";
import { doku, gurultu, rasgele, tuval } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { sekilN, eskit } from "./bursa-ortak.js";

export const PI2 = Math.PI * 2, D2 = Math.PI / 180;
export const T_ = (L) => L.map((c) => renk(c));
// Kenarları t0 yönünden başlayan düzgün çokgen; 0. kenarın dışı t0'a bakar
export const cokg = (m, ap, n, t0) => Array.from({ length: n }, (_, k) => { const t = t0 + (k - 0.5) * (PI2 / n), r = ap / Math.cos(Math.PI / n); return [m[0] + r * Math.cos(t), m[1] + r * Math.sin(t)]; });
// Tepesi köşeli Osmanlı sivri kemeri: soldan sağa. W yarım açıklık, H yükseklik
export const sivri = (W, H, y = 0, n = 20, x = 0) => Array.from({ length: n + 1 }, (_, i) => { const f = Math.PI * (1 - i / n), s = Math.abs(Math.cos(f)); return [x + W * Math.cos(f), y + H * (0.64 * Math.sqrt(Math.max(0, 1 - s ** 2.5)) + 0.36 * (1 - s))]; });
export const basik = (W, s, y, n = 12, x = 0) => Array.from({ length: n + 1 }, (_, i) => { const t = -1 + (2 * i) / n; return [x + t * W, y + s * (1 - t * t)]; });
// Kemer çizgisini tabana kadar indirip kapalı boşluk yapar (saat yönünün tersine)
export const boslukN = (kem, y0) => [[kem[0][0], y0], [kem.at(-1)[0], y0], ...kem.slice().reverse()];

/* ---------- Kabartı ---------- */
export function kabartDoku(h, guc = 2.2) { // gri tonlu yükseklik resminden normal haritası, dikişsiz
  const w = h.width, H = h.height, g = h.getContext("2d").getImageData(0, 0, w, H).data, [c, x] = tuval(w, H), o = x.createImageData(w, H), v = (i, j) => g[(((j + H) % H) * w + ((i + w) % w)) * 4] / 255;
  for (let j = 0; j < H; j++) for (let i = 0; i < w; i++) { const a = (v(i - 1, j) - v(i + 1, j)) * guc, b = (v(i, j + 1) - v(i, j - 1)) * guc, l = Math.hypot(a, b, 1), k = (j * w + i) * 4; o.data[k] = (a / l) * 127.5 + 127.5; o.data[k + 1] = (b / l) * 127.5 + 127.5; o.data[k + 2] = (1 / l) * 127.5 + 127.5; o.data[k + 3] = 255; }
  x.putImageData(o, 0, 0); return doku(c, { renk: false });
}
const carp = (h, k) => "#" + new THREE.Color(h).multiplyScalar(k).getHexString();
/* Almaşık örgü. kat: resimdeki dönem sayısı, tasS: bir dönemdeki taş sırası, tasP: taşların payı, tug: tuğla sırası
   kaba: taşın biçimsizliği, dikT: taş aralarına dik tuğla konma olasılığı, delik: küfeki gözenekleri */
export function almasik({ tohum, n = 1024, kat = 8, tasS = 1, tasP = 0.58, tug = 2, tas, tugla, derz, kaba = 0.4, dikT = 0.8, w0 = 90, w1 = 190, delik = 0, tugK = 0.62, tugW = 100, kir = 0.16, yakin = 0.5, cesit = 0 }) { // yakin: taş tonlarını ortalamaya çekme payı, cesit: boy ve biçim çeşitliliği (yuvarlak köşe, ince taş, üst üste iki yassı taş)
  const kis = (L, k) => { const C = L.map((h) => new THREE.Color(h)), o = C.reduce((a, q) => a.add(q), new THREE.Color(0, 0, 0)).multiplyScalar(1 / C.length); return C.map((q) => "#" + q.lerp(o, k).getHexString()); }; tas = kis(tas, yakin); tugla = kis(tugla, 0.4);
  const [c, x] = tuval(n), [hc, hx] = tuval(n), r = rasgele(tohum), P = n / kat, ht = (P * tasP) / tasS, hb = (P * (1 - tasP)) / tug; x.fillStyle = derz; x.fillRect(0, 0, n, n); hx.fillStyle = "#6e6e6e"; hx.fillRect(0, 0, n, n);
  const sec = (L) => L[(r() * L.length) | 0], sar = (X, W, f) => { for (const o of X + W > n ? [0, -n] : [0]) f(X + o); };
  const tuglaCiz = (X, Y, W, H) => { const k = carp(sec(tugla), 0.9 + r() * 0.17), e = r() * 1.6, v = (150 + r() * 40) | 0; sar(X, W, (q) => { x.fillStyle = k; x.beginPath(); x.roundRect(q, Y + e, W, H - e, 1.8); x.fill(); hx.fillStyle = `rgb(${v},${v},${v})`; hx.beginPath(); hx.roundRect(q, Y + e, W, H - e, 1.8); hx.fill(); }); };
  const tasCiz = (X, Y, W, H) => { // eğri kenarlı moloz ya da kesme taş; içi damarlı ve gözenekli
    if (cesit && H > 45) { if (r() < cesit * 0.22) { const h = H * (0.4 + r() * 0.16); tasCiz(X + r() * W * 0.1, Y, W * (0.8 + r() * 0.1), h - 2); tasCiz(X + r() * W * 0.12, Y + h + 2, W * (0.74 + r() * 0.14), H - h - 2); return; } const u = r() * cesit * 0.24 * H, l = r() * cesit * 0.16 * H, s = r() * cesit * 0.16 * W; Y += u; H -= u + l; X += s * r(); W -= s; }
    const k = sec(tas), a = kaba * H * 0.2, N = 5, p = []; for (let i = 0; i < N; i++) p.push([(i / N) * W + r() * a, r() * a]); for (let i = 0; i < 3; i++) p.push([W - r() * a, (i / 3) * H + r() * a]); for (let i = 0; i < N; i++) p.push([W - (i / N) * W - r() * a, H - r() * a]); for (let i = 0; i < 3; i++) p.push([r() * a, H - (i / 3) * H - r() * a]);
    if (cesit) { const e0 = r(), e1 = r(); for (const q of p) { const t = (2 * q[0]) / W - 1, yu = Math.abs(t) ** 3 * (t < 0 ? 0.5 + e0 : 0.5 + e1) * cesit * 0.2 * H; q[1] += q[1] < H / 2 ? yu : -yu; } }
    const kenar = new Path2D(); p.forEach((e, i) => { const f = p[(i + 1) % p.length]; i ? kenar.quadraticCurveTo(...e, (e[0] + f[0]) / 2, (e[1] + f[1]) / 2) : kenar.moveTo((e[0] + f[0]) / 2, (e[1] + f[1]) / 2); }); kenar.closePath();
    const v = 185 + r() * 45, ek = Array.from({ length: 14 + delik * 26 }, () => [r() * W, r() * H, r(), r(), r()]), ton = 0.92 + r() * 0.15;
    sar(X, W, (q) => { for (const [y, dolgu] of [[x, carp(k, ton)], [hx, `rgb(${v},${v},${v})`]]) { y.save(); y.translate(q, Y); y.beginPath(); p.forEach((e, i) => { const f = p[(i + 1) % p.length]; i ? y.quadraticCurveTo(...e, (e[0] + f[0]) / 2, (e[1] + f[1]) / 2) : y.moveTo((e[0] + f[0]) / 2, (e[1] + f[1]) / 2); }); y.closePath(); y.fillStyle = dolgu; y.fill(); y.clip();
      ek.forEach(([a0, b0, s, t, u], i) => { const d = i < 14; if (d) { y.strokeStyle = y === x ? `rgba(${t < 0.55 ? "30,26,20" : "246,240,224"},${0.04 + u * 0.09})` : `rgba(${t < 0.55 ? "60,60,60" : "255,255,255"},.16)`; y.lineWidth = 1 + u * 3; y.beginPath(); y.moveTo(a0 - 30, b0); y.quadraticCurveTo(a0, b0 + (s - 0.5) * 16, a0 + 34, b0 + (t - 0.5) * 12); y.stroke(); } else { y.fillStyle = y === x ? `rgba(44,34,20,${0.3 + u * 0.4})` : "rgba(30,30,30,.75)"; y.beginPath(); y.ellipse(a0, b0, (1 + s * 3.4) * Math.min(1, 0.35 + delik * 0.25), (1 + t * 2.2) * Math.min(1, 0.35 + delik * 0.25), u * 3, 0, 7); y.fill(); } }); if (y === x) { y.lineJoin = "round"; y.strokeStyle = "rgba(58,48,36,.2)"; y.lineWidth = 7; y.stroke(kenar); y.setLineDash([9 + 20 * ek[0][2], 26 + 40 * ek[1][2]]); y.strokeStyle = "rgba(236,222,196,.34)"; y.lineWidth = 6; y.stroke(kenar); y.setLineDash([]); } y.restore(); } });
  };
  for (let j = 0; j < kat; j++) { const y0 = j * P;
    for (let q = 0; q < tasS; q++) { const w = []; let t = 0; while (t < n - w0 * 0.7) { const e = w0 + r() * (w1 - w0); w.push(e); t += e; } let X = r() * n; for (const e of w) { const W = (e * n) / t, d = r() < dikT ? 1 : 0, bosl = 5 + kaba * 5, Y = y0 + q * ht; X %= n; tasCiz(X + bosl / 2, Y + 3 + kaba * 3 * r(), W - bosl - d * 17, ht - 6 - kaba * 5); if (d) tuglaCiz((X + W - 15) % n, Y + 4, 9, ht - 7); X += W; } }
    for (let i = 0; i < tug; i++) { const N = Math.round(n / tugW), W = n / N, o = r() * W; for (let a = 0; a < N; a++) tuglaCiz((a * W + o) % n, y0 + ht * tasS + i * hb + (hb * (1 - tugK)) / 2, W - 5 - r() * 3, hb * tugK); } }
  const v = gurultu(256, tohum + 3), [k2, z] = tuval(256), o = z.createImageData(256, 256); for (let i = 0; i < 65536; i++) { const a = (v[i] - 0.5) * 2; o.data.set(a > 0 ? [255, 255, 255, a * 90] : [0, 0, 0, -a * 90], i * 4); } z.putImageData(o, 0, 0); hx.drawImage(k2, 0, 0, n, n); eskit(c, x, tohum + 5, kir); return [c, hc];
}
// Örgü malzemesi: renk + kendi kabartısı
export const orguMat = (D, [c, h], guc = 2.4, ek = {}) => D({ map: doku(c), normalMap: kabartDoku(h, guc), roughness: 0.95, ...ek });
export const D = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.88, ...o });
export function benek(tohum = 9, g = 0.2, n = 256) { const [c, x] = tuval(n), r = rasgele(tohum); x.fillStyle = "#fff"; x.fillRect(0, 0, n, n); for (let i = 0; i < 700; i++) { x.fillStyle = `rgba(${r() < 0.7 ? "60,50,38" : "255,252,240"},${r() * g * 1.6})`; x.beginPath(); x.ellipse(r() * n, r() * n, 0.5 + r() * 3, 0.5 + r() * 1.6, r() * 3, 0, 7); x.fill(); } eskit(c, x, tohum, g); return c; }
export function mermerCiz(tohum, zemin = "#e4e3de", koyu = "110,118,128") { const n = 512, [c, x] = tuval(n), r = rasgele(tohum); x.fillStyle = zemin; x.fillRect(0, 0, n, n); for (let i = 0; i < 46; i++) { const y = r() * n, e = r(); for (const o of [0, -n, n]) { x.strokeStyle = `rgba(${koyu},${0.04 + e * 0.12})`; x.lineWidth = 2 + e * 16; x.beginPath(); x.moveTo(-20, y + o); x.bezierCurveTo(n * 0.3, y + o + 26 * (e - 0.5), n * 0.6, y + o - 30 * (e - 0.5), n + 20, y + o); x.stroke(); } } eskit(c, x, tohum + 1, 0.1); return c; }
export function kursunCiz(tohum) { const n = 512, [c, x] = tuval(n), r = rasgele(tohum); x.fillStyle = "#c3c8cb"; x.fillRect(0, 0, n, n); for (let i = 0; i < 240; i++) { const X = r() * n, Y = r() * n, g = x.createLinearGradient(0, Y, 0, Y + 60 + r() * 180), k = r() < 0.55 ? "70,78,86" : "245,248,248", a = r() * 0.16; g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(1, `rgba(${k},0)`); x.fillStyle = g; x.fillRect(X, Y, 3 + r() * 26, 240); } eskit(c, x, tohum + 1, 0.22); return c; }

/* ---------- Kemer: taşları tek tek ---------- */
// kem: iç çizgi, en: bant eni, desen: [[yay boyu, renkler, taş mı]...] sırayla döner; üst üste ortadan simetrik dizilir
export function kemerTasli(F, ad, kem, en, z, desen, r, { derz = B, derzAd = ad, kal = 0.02, pay = 0.012, taban = 0 } = {}) {
  const L = [0]; for (let i = 1; i < kem.length; i++) L.push(L[i - 1] + uz(kem[i - 1], kem[i])); const T = L.at(-1), nk = (s, d) => { s = Math.max(0, Math.min(T, s)); let i = 1; while (i < L.length - 1 && L[i] < s) i++; const a = kem[i - 1], b = kem[i], t = (s - L[i - 1]) / (L[i] - L[i - 1] || 1), l = uz(a, b) || 1; let nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l; if (Math.abs(s - T / 2) < 1e-6) { nx = 0; ny = 1.12; } return [a[0] + (b[0] - a[0]) * t + nx * d, a[1] + (b[1] - a[1]) * t + ny * d]; };
  const dis = Array.from({ length: 33 }, (_, i) => nk((T * i) / 32, en)), icK = Array.from({ length: 33 }, (_, i) => nk((T * i) / 32, 0)); if (taban) { dis.unshift([dis[0][0], dis[0][1] - taban]); dis.push([dis.at(-1)[0], dis.at(-1)[1] - taban]); icK.unshift([icK[0][0], icK[0][1] - taban]); icK.push([icK.at(-1)[0], icK.at(-1)[1] - taban]); }
  F.sek(derzAd, sekilN([...icK, ...dis.slice().reverse()]), z - 0.05, 0.05, derz, 0.5);
  for (const s of [-1, 1]) { let u = 0, i = 0; while (u < T / 2 - 0.02) { const [w, R] = desen[i++ % desen.length], a = T / 2 + s * u, b = T / 2 + s * Math.min(T / 2, u + w), e = s * pay * 0.5, ton = 0.91 + r() * 0.16, c = R[(r() * R.length) | 0].map((q) => q * ton), p = [nk(a + e, pay), nk(b - e, pay), nk(b - e, en - pay), nk(a + e, en - pay)]; if (s < 0) p.reverse(); u += w; if (Math.abs(b - a) < pay * 1.5) continue; const V = p.map((q) => F.V(...q, z + kal)), W = p.map((q) => F.V(...q, z)), uv = [0, 0, w, 0, w, en, 0, en]; S4(F.S, ad, V, uv, c); for (let k = 0; k < 4; k++) S4(F.S, ad, [W[k], W[(k + 1) % 4], V[(k + 1) % 4], V[k]], uv, c.map((q) => q * 0.8)); } }
  return dis;
}
const S4 = (S, ad, v, uv, c) => S.b(ad).dort(...v, uv, c);
/* ---------- Testere dişi saçak ---------- */
// p çokgeninin çevresinde sira kat diş; her kat bir öncekinden dışarı taşar. Bittiği yüksekliği döndürür
export function kirpiSacak(S, ad, p, y, { sira = 3, dis = 0.115, h = 0.075, ara = 0.045, cik = 0.075, tas0 = 0.02, renkler, r, koyu = 0.2, derz }) {
  for (let k = 0; k < sira; k++) {
    const d0 = tas0 + k * cik, q = ofset(p, d0), sR = renkler[(r() * renkler.length) | 0], dR = derz || sR; S.silme(ad, p, y, ara, d0 + 0.004, dR); y += ara;
    q.forEach((a, i) => { const b = q[(i + 1) % q.length], L = uz(a, b), n = Math.max(1, Math.round(L / dis)), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], N = [u[1], -u[0]], w = L / n, e = cik + 0.03, Y = S.b(ad); Y.dort([...a, y], [...b, y], [...b, y + h], [...a, y + h], [0, 0, L, 0, L, h, 0, h], sR.map((c) => c * koyu));
      for (let j = 0; j < n; j++) { const c = renkler[(r() * renkler.length) | 0], P = (t, o) => [a[0] + u[0] * t + N[0] * o, a[1] + u[1] * t + N[1] * o], A = P(j * w, 0.002), Z = P((j + 1) * w, 0.002), O = P((j + 0.5) * w, e); Y.dort([...A, y], [...O, y], [...O, y + h], [...A, y + h], [0, 0, w, 0, w, h, 0, h], c); Y.dort([...O, y], [...Z, y], [...Z, y + h], [...O, y + h], [0, 0, w, 0, w, h, 0, h], c.map((v) => v * 0.55)); Y.dort([...Z, y], [...O, y], [...A, y], [...A, y], [0, 0, w, 0, w, h, 0, h], c.map((v) => v * 0.45)); } });
    y += h;
  }
  const son = tas0 + sira * cik; S.silme(ad, p, y, ara, son, derz || renkler[0]); return [y + ara, son];
}
/* ---------- Dilimli kurşun kubbe ---------- */
// p: saçak çokgeni (varsa etek ona iner), r H: kubbe, n: dilim, ek: yatay ek yeri (0..1)
export function kursunKubbe(S, ad, m, y, { p, r, H, n = 24, etek = 0.35, ek = [0.36], cita = 0.028, c = B, us = 1, K = 12, sivri: sv = 0 }) {
  const Y = S.b(ad), yon = (t) => [Math.cos(t), Math.sin(t)], ucta = (t) => { const [cx, sy] = yon(t); let en = 1e9; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length], ex = b[0] - a[0], ey = b[1] - a[1], q = cx * ey - sy * ex; if (Math.abs(q) < 1e-9) continue; const s = ((a[0] - m[0]) * ey - (a[1] - m[1]) * ex) / q, k = ((a[0] - m[0]) * sy - (a[1] - m[1]) * cx) / q; if (s > 0 && k >= -1e-6 && k <= 1 + 1e-6) en = Math.min(en, s); } return en; };
  const N = n * 4, prof = (t) => { const L = []; if (p) { const u = ucta(t); for (let i = 0; i < 5; i++) { const f = i / 5; L.push([u + (r - u) * f, y + etek * f ** us]); } } const y1 = y + (p ? etek : 0); for (let i = 0; i <= K; i++) { const a = (i / K) * (Math.PI / 2); L.push([Math.max(0.012, r * Math.cos(a)), y1 + H * (Math.sin(a) + sv * (1 - Math.cos(a)) * 0.12)]); } return L; };
  const P = Array.from({ length: N + 1 }, (_, i) => prof((i / N) * PI2)), J = P[0].length, i0 = Y.p.length / 3;
  for (let i = 0; i <= N; i++) { const t = (i / N) * PI2, [cx, sy] = yon(t); let v = 0; for (let j = 0; j < J; j++) { const a = P[i][Math.max(0, j - 1)], b = P[i][Math.min(J - 1, j + 1)]; let nr = b[1] - a[1], ny = a[0] - b[0]; const l = Math.hypot(nr, ny) || 1; if (j) v += uz(P[i][j], P[i][j - 1]); Y.v(m[0] + cx * P[i][j][0], m[1] + sy * P[i][j][0], P[i][j][1], [(cx * nr) / l, ny / l, (-sy * nr) / l], (i / 4) * 0.37, v * 0.25, c); } }
  for (let i = 0; i < N; i++) for (let j = 0; j < J - 1; j++) { const a = i0 + i * J + j; Y.i.push(a, a + J, a + J + 1, a, a + J + 1, a + 1); }
  const kc = c.map((q) => q * 0.86), nk = (i, j) => { const t = (i / N) * PI2; return [m[0] + Math.cos(t) * P[i][j][0], m[1] + Math.sin(t) * P[i][j][0], P[i][j][1]]; };
  for (let i = 0; i < N; i += 4) for (let j = 0; j < J - 2; j++) cubuk(S, ad, nk(i, j), nk(i, j + 1), cita * (j > J - 5 ? 0.7 : 1), kc, 5);
  for (const e of ek) { const j = J - 1 - K + Math.round(e * K); for (let i = 0; i < N; i++) cubuk(S, ad, nk(i, j), nk(i + 1, j), cita * 0.55, kc, 4); }
  return y + (p ? etek : 0) + H * (1 + sv * 0.12);
}
/* ---------- Demir ---------- */
// Geçmeli şebeke; ust(x): boşluğun üst çizgisi. topuz: kesişmelere düğüm
export function sebeke(F, ad, x0, x1, y0, ust, z, { ax = 0.17, ay = 0.17, k = 0.011, c, topuz = 0, tc = c, tAd = ad, atla } = {}) {
  const S = F.S, n = Math.max(2, Math.round((x1 - x0) / ax)), X = Array.from({ length: n - 1 }, (_, i) => x0 + ((i + 1) * (x1 - x0)) / n), top = Math.max(...X.map(ust)), m = Math.max(1, Math.round((top - y0) / ay) - 1), Y = Array.from({ length: m }, (_, i) => y0 + ((i + 0.6) * (top - y0)) / (m + 0.2));
  for (const x of X) { const u = ust(x); if (atla) { let b = null; for (const y of [y0, ...Y, u]) { const g = atla(x, y); if (!g && b === null) b = y; if ((g || y === u) && b !== null) { if (y > b) cubuk(S, ad, F.V(x, b, z), F.V(x, y, z), k, c, 5); b = null; } } } else cubuk(S, ad, F.V(x, y0, z), F.V(x, u, z), k, c, 5); }
  for (const y of Y) { let a = null; const G = [x0, ...X, x1]; for (let i = 0; i < G.length; i++) { const g = y > ust(Math.max(x0, Math.min(x1, G[i]))) || atla?.(G[i], y); if (!g && a === null) a = G[i]; if ((g || i === G.length - 1) && a !== null) { const b = g ? G[i] : G[i]; if (b > a) cubuk(S, ad, F.V(a, y, z + k), F.V(b, y, z + k), k, c, 5); a = null; } } if (topuz) for (const x of X) if (y < ust(x) - 0.03 && !atla?.(x, y)) kurecik(S, tAd, F.V(x, y, z + k), topuz, tc); }
}
export function kurecik(S, ad, [x, y, h], q, c, n = 6) { S.torna(ad, [x, y], [[0.002, h - q], [q * 0.75, h - q * 0.62], [q, h], [q * 0.75, h + q * 0.62], [0.002, h + q]], n, c); }
export function yuzS(S, F) { F.S = S; return F; }
/* ---------- Bitki ---------- */
export function yaprakAt(S, ad, r, L) { return (z, e, c = L[(r() * L.length) | 0]) => { const a = r() * PI2, q = Math.acos(2 * r() - 1), t = r() * PI2, U = [Math.sin(q) * Math.cos(a), Math.sin(q) * Math.sin(a), Math.cos(q)], k = Math.abs(U[2]) > 0.8 ? [1, 0, 0] : [0, 0, 1], V = [U[1] * k[2] - U[2] * k[1], U[2] * k[0] - U[0] * k[2], U[0] * k[1] - U[1] * k[0]], W = [U[1] * V[2] - U[2] * V[1], U[2] * V[0] - U[0] * V[2], U[0] * V[1] - U[1] * V[0]], n = [0, 1, 2].map((i) => V[i] * Math.cos(t) + W[i] * Math.sin(t)), p = (s, m) => [0, 1, 2].map((i) => z[i] + e * (U[i] * s + n[i] * m)); S.b(ad).dort(p(-1, 0), p(0, -0.5), p(1, 0), p(0, 0.5), [0, 0, 1, 0, 1, 1, 0, 1], c); }; }
export const obek = (at, r, p, y, R, h, n) => { for (let i = 0; i < n; i++) { const a = r() * PI2, f = Math.acos(1 - r() * 1.3), q = R * (0.5 + 0.5 * r()); at([p[0] + q * Math.sin(f) * Math.cos(a), p[1] + q * Math.sin(f) * Math.sin(a), y + h * (0.32 + 0.68 * Math.cos(f)) * (0.55 + 0.45 * r())], R * (0.13 + r() * 0.12)); } };
export { ofset };
/* ---------- Pencere ---------- */
// Mermer söveli, demir şebekeli alt pencere. x orta, W yarı en, z söve yüzü
export function altPencere(F, { x = 0, W, y0, y1, z, sov = 0.1, cik = 0.03, der = 0.2, mer = "hbMermer", merR = B, demir = "hbDemir", c, topuz = 0, tc, ax = 0.17, ay = 0.2, cam = "hbCam", ahs = "hbAhsap", ahsR, k = 0.011 }) {
  const dis = [[x - W - sov, y0 - sov], [x + W + sov, y0 - sov], [x + W + sov, y1 + sov], [x - W - sov, y1 + sov]], ic = [[x - W, y0], [x + W, y0], [x + W, y1], [x - W, y1]]; F.sek(mer, sekilN(dis, [ic]), z - der, der + cik, merR, 0.5);
  F.dik(cam, x - W, x + W, y0, y1, z - der + 0.02, [0, 0, 1, 1]); if (ahsR) { const q = (a, b, w, h) => F.kutu(ahs, a, b, z - der + 0.05, w, h, 0.05, ahsR); for (const s of [-1, 1]) { q(x + s * (W - 0.035), y0, 0.07, y1 - y0); q(x + s * 0.03, y0, 0.05, y1 - y0); } for (const y of [y0, y0 + (y1 - y0) * 0.62, y1 - 0.07]) q(x, y, 2 * W, 0.07); }
  sebeke(F, demir, x - W, x + W, y0, () => y1, z - der * 0.35, { ax, ay, k, c, topuz, tc });
}
/* ---------- Eskime ---------- */
// Saydam kir örtüsü: üst yarısı saçak altından akan izler, alt yarısı tabandan yükselen nem ve solgun lekeler
export function eskimeMat(tohum = 77) {
  const w = 1024, h = 512, [c, x] = tuval(w, h), r = rasgele(tohum); x.clearRect(0, 0, w, h); const yay = (X, W, f) => { for (const o of [0, -w, w]) if (X + o + W > 0 && X + o - W < w) f(X + o); };
  x.save(); x.beginPath(); x.rect(0, 0, w, 250); x.clip(); { const g = x.createLinearGradient(0, 0, 0, 90); g.addColorStop(0, "rgba(38,34,28,.42)"); g.addColorStop(1, "rgba(38,34,28,0)"); x.fillStyle = g; x.fillRect(0, 0, w, 90); } for (let i = 0; i < 150; i++) { const X = r() * w, L = 40 + r() ** 1.6 * 205, W = 2 + r() * 15, a = 0.05 + r() * 0.17, k = r() < 0.8 ? "36,33,28" : "214,208,192"; yay(X, W, (q) => { const g = x.createLinearGradient(0, 0, 0, L); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(0.6, `rgba(${k},${a * 0.6})`); g.addColorStop(1, `rgba(${k},0)`); x.fillStyle = g; x.beginPath(); x.moveTo(q - W / 2, 0); x.lineTo(q + W / 2, 0); x.lineTo(q + W * 0.15, L); x.lineTo(q - W * 0.15, L); x.fill(); }); } x.restore();
  x.save(); x.beginPath(); x.rect(0, 262, w, 250); x.clip(); for (let i = 0; i < 210; i++) { const X = r() * w, R = 16 + r() * 62, Y = 512 - r() ** 2 * 190, k = r() < 0.62 ? "44,42,32" : r() < 0.5 ? "70,80,52" : "222,214,196", a = (0.05 + r() * 0.13) * Math.min(1, (Y - 262) / 120); yay(X, R, (q) => { const g = x.createRadialGradient(q, Y, 0, q, Y, R); g.addColorStop(0, `rgba(${k},${Math.max(0, a)})`); g.addColorStop(1, `rgba(${k},0)`); x.fillStyle = g; x.fillRect(q - R, Math.max(262, Y - R), 2 * R, 2 * R); }); } { const g = x.createLinearGradient(0, 400, 0, 512); g.addColorStop(0, "rgba(40,38,28,0)"); g.addColorStop(1, "rgba(40,38,28,.46)"); x.fillStyle = g; x.fillRect(0, 400, w, 112); } x.restore();
  const t = doku(c); return new THREE.MeshStandardMaterial({ map: t, vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, roughness: 1, side: THREE.DoubleSide });
}
let kay = 0; // her yüzde başka yerden başlasın
export const akinti = (F, ad, x0, x1, ust, boy, z = 0) => { kay = (kay + 0.371) % 1; F.dik(ad, x0, x1, ust - boy, ust, z + 0.006, [kay, 0.52, kay + (x1 - x0) / 4, 1]); };
export const nem = (F, ad, x0, x1, alt, boy, z = 0) => { kay = (kay + 0.371) % 1; F.dik(ad, x0, x1, alt, alt + boy, z + 0.006, [kay, 0, kay + (x1 - x0) / 4, 0.48]); };
