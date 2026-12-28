// Kız Kulesi (Üsküdar, Salacak açığı): 2023 onarımından sonraki hâli. Yalnız uzaktan görülür, iki malzemeyle çizilir.
// Dayanak: Wikimedia Commons fotoğrafları (2023-2025) ve OpenStreetMap ada, kule, şerefe sınırları.
// Eksenler: x kabaca doğu, y kabaca kuzey (yapının kendi yönü), h deniz verisiyle aynı sıfırdan; (0,0) simge listesindeki nokta.
import { Yigin } from "./sehir.js";
import { foto } from "./foto.js";
import * as T3 from "three";

const rk = (h) => { const c = new T3.Color(h); return [c.r, c.g, c.b]; }, MO = [0.4301, 0.3114, 0.1878], tasR = (h) => rk(h).map((x, i) => x / MO[i]); // moloz fotoğrafının ortalama rengine bölünür
const TAS = tasR("#c6b496"), TAS2 = tasR("#b5a183"), TUGLA = tasR("#b98468"), BEYAZ = rk("#eae3d4"), KREM = rk("#ddd5c4"), RIHTIM = rk("#bdb5a5"), KOYU = rk("#2c2a27"), AHSAP = rk("#93602e"), CAM = rk("#1b2023"), KURSUN = rk("#565a5e"), DIKIS = rk("#3c4044"), DEMIR = rk("#4a4e50"), KIREMIT = rk("#8e3f29"), ALTIN = rk("#d9a02a"), AL = rk("#c4161c");
const Z = 1.55; // ada döşemesi (deniz 0,25)
const ADA = [[28.7, 5.2], [27.8, 8.4], [17.4, 7.9], [8.9, 20.1], [-20.4, 16], [-22.7, 14.2], [-21.8, -16.3], [-19.5, -21.3], [-16.4, -24.9], [23.3, -18.1], [19.2, 4.3]].map(([x, y]) => [x * 0.98755 + y * 0.1573, y * 0.98755 - x * 0.1573]);
const KM = [-4.87, -4.5]; // kule ortası

function kurAg(yakin) {
  const S = new Yigin(), D = new Yigin(); // S: moloz taş; D: düz renkli her şey (uv.x: gece ışığı)
  const yuz = (Y, a, b, c, d, r, isik = 0, koyu = 1) => Y.dort(a, b, c, d, Y === S ? (() => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = 0.4, u = (a[0] + a[1]) * k; return [u, a[2] * k, u + L * k, b[2] * k, u + L * k, c[2] * k, u, d[2] * k]; })() : [isik, 0, isik, 0, isik, 0, isik, 0], r, koyu);
  const uc = (Y, a, b, c, r, isik = 0) => yuz(Y, a, b, c, c, r, isik);
  const yan = (Y, p, h0, h1, r, isik = 0, q = p, koyu = 1) => p.forEach((a, i) => { const j = (i + 1) % p.length; yuz(Y, [...a, h0], [...p[j], h0], [...q[j], h1], [...q[i], h1], r, isik, koyu); }); // q: üst halka
  const kapak = (Y, p, h, r) => { const n = Y.u.length; Y.duz(p, null, h, r, 2.5); if (Y === D) for (let i = n; i < Y.u.length; i++) Y.u[i] = 0; };
  const dk = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], kutu = (Y, x0, x1, y0, y1, h0, h1, r, ust = 1, isik = 0) => { const p = dk(x0, x1, y0, y1); yan(Y, p, h0, h1, r, isik); if (ust) kapak(Y, p, h1, r); };
  const cok = (m, r, n = 8, f = 0) => Array.from({ length: n }, (_, i) => { const a = f + (i / n) * 2 * Math.PI; return [m[0] + r * Math.cos(a), m[1] + r * Math.sin(a)]; });
  // a -> b duvar yüzü (dışı sağda); delikler: [orta, alt, genişlik, yükseklik, kemerli]. Arkalarına koyu yüz konur; üst üste binen yüzey yok, uzakta titremez
  const delikli = (Y, a, b, h0, h1, L0, r, ic = 0.5, dolgu = KOYU, isik = 0, egim = 0) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [d[1], -d[0]], s = new T3.Shape([[0, h0], [L, h0], [L, h1], [0, h1]].map((q) => new T3.Vector2(...q))), at = (x, h, o = 0) => { const e = (egim * (h - h0)) / (h1 - h0); return [a[0] + d[0] * x - n[0] * (o + e), a[1] + d[1] * x - n[1] * (o + e), h]; };
    for (const [x, y, w, h, kemer] of L0) { const g = w / 2, k = kemer ? y + h - g : y + h, p = [[x - g, y], [x - g, k], ...(kemer ? [[x - g * 0.7, k + g * 0.7], [x, k + g], [x + g * 0.7, k + g * 0.7]] : []), [x + g, k], [x + g, y]]; s.holes.push(new T3.Path(p.map((q) => new T3.Vector2(...q)))); if (dolgu) yuz(D, at(x - g - 0.3, y - 0.2, ic), at(x + g + 0.3, y - 0.2, ic), at(x + g + 0.3, y + h + 0.2, ic), at(x - g - 0.3, y + h + 0.2, ic), dolgu, isik); }
    const g = new T3.ShapeGeometry(s), P = g.attributes.position, I = g.index.array, N = [n[0], 0, -n[1]], i0 = Y.p.length / 3, k = 0.4, u = (a[0] + a[1]) * k; for (let i = 0; i < P.count; i++) { const q = at(P.getX(i), P.getY(i)); Y.v(...q, N, Y === S ? u + P.getX(i) * k : 0, Y === S ? q[2] * k : 0, r); }
    for (let i = 0; i < I.length; i += 3) { const [A, B, C] = [I[i], I[i + 1], I[i + 2]]; (P.getX(B) - P.getX(A)) * (P.getY(C) - P.getY(A)) - (P.getX(C) - P.getX(A)) * (P.getY(B) - P.getY(A)) > 0 ? Y.i.push(i0 + A, i0 + B, i0 + C) : Y.i.push(i0 + A, i0 + C, i0 + B); } return at;
  };
  const cubuk = (Y, a, b, e, r) => { const d = [b[0] - a[0], b[1] - a[1]], L = Math.hypot(...d), n = [(d[1] / L) * e, (-d[0] / L) * e]; yuz(Y, [a[0] + n[0], a[1] + n[1], a[2] - e], [b[0] + n[0], b[1] + n[1], b[2] - e], [b[0] + n[0], b[1] + n[1], b[2] + e], [a[0] + n[0], a[1] + n[1], a[2] + e], r); yuz(Y, [b[0] - n[0], b[1] - n[1], b[2] - e], [a[0] - n[0], a[1] - n[1], a[2] - e], [a[0] - n[0], a[1] - n[1], a[2] + e], [b[0] - n[0], b[1] - n[1], b[2] + e], r); yuz(Y, [a[0] + n[0], a[1] + n[1], a[2] + e], [b[0] + n[0], b[1] + n[1], b[2] + e], [b[0] - n[0], b[1] - n[1], b[2] + e], [a[0] - n[0], a[1] - n[1], a[2] + e], r); };
  const torna = (Y, m, pr, n, r, isik = 0) => { for (let j = 1; j < pr.length; j++) { const [r0, h0] = pr[j - 1], [r1, h1] = pr[j], l = Math.hypot(r1 - r0, h1 - h0) || 1, i0 = Y.p.length / 3; for (let i = 0; i <= n; i++) { const a = (i / n) * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a), N = [((h1 - h0) / l) * c, (r0 - r1) / l, (-(h1 - h0) / l) * s]; Y.v(m[0] + r0 * c, m[1] + r0 * s, h0, N, isik, 0, r); Y.v(m[0] + r1 * c, m[1] + r1 * s, h1, N, isik, 0, r); } for (let i = 0; i < n; i++) { const q = i0 + i * 2; Y.i.push(q, q + 2, q + 3, q, q + 3, q + 1); } } };
  const korkuluk = (p, h, H) => p.forEach((a, i) => { const b = p[(i + 1) % p.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), ara = yakin ? 0.32 : 0.62, w = yakin ? 0.045 : 0.09, n = Math.round(L / ara), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; cubuk(D, [...a, h + H], [...b, h + H], 0.05, DEMIR); cubuk(D, [...a, h + 0.12], [...b, h + 0.12], 0.04, DEMIR); if (yakin) cubuk(D, [...a, h + H * 0.72], [...b, h + H * 0.72], 0.03, DEMIR); for (let k = 0; k < n; k++) { const x = (k * L) / n, o = k ? w : w * 1.6, q = [a[0] + d[0] * x, a[1] + d[1] * x], A = [q[0] - d[0] * o, q[1] - d[1] * o], B = [q[0] + d[0] * o, q[1] + d[1] * o]; yuz(D, [...A, h], [...B, h], [...B, h + H], [...A, h + H], DEMIR); yuz(D, [...B, h], [...A, h], [...A, h + H], [...B, h + H], DEMIR); } });

  /* Ada ve rıhtım */
  kapak(D, ADA, Z, RIHTIM); yan(D, ADA, -1.5, Z - 0.42, rk("#4f4a41"), 0, ADA, 0.6); yan(D, ADA, Z - 0.42, Z, rk("#a39b8b"));
  { let t = 5; const r = () => ((t = (t * 16807) % 2147483647) / 2147483647), KT = [rk("#6f6a62"), rk("#5f5b54"), rk("#7d776c"), rk("#5d6148")]; // kaya dolgu (kuzeydoğu, güneydoğu ve doğu kıyısı düz rıhtım): kuzey, batı ve güneybatı kıyısı
    for (const [i, son] of [[3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 0.42]]) { const a = ADA[i], b = ADA[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L]; for (let x = 0; x < L * son; x += yakin ? 1.25 : 1.7) for (const [o, h] of [[0.3, 1.15], [1.7, 0.42]]) { const q = 0.75 + r() * 0.65, e = o + r() * 0.8, g = new T3.IcosahedronGeometry(q, 0); g.scale(1, 0.62, 0.85).rotateY(r() * 6); D.geo(g, new T3.Matrix4().setPosition(a[0] + ((b[0] - a[0]) * x) / L + n[0] * e, h, -(a[1] + ((b[1] - a[1]) * x) / L + n[1] * e)), KT[h < 1 && r() < 0.45 ? 3 : (r() * 3) | 0], 0); } } }
  { // rıhtımı üst düzlükten ayıran alçak beton sıra
    const P = [[-17.6, -18.6], [18, -18.6], [18, 1.5], [15, 4.6], [6.5, 15.2], [-15.8, 15.2]], bas = [1, 1, 0, 1, 1]; P.slice(1).forEach((b, i) => { if (!bas[i]) return; const a = P[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [d[1] * 0.3, -d[0] * 0.3], N = Math.round(L / 4.4); for (let k = 0; k < N; k++) { if (i === 1 && k === 2) continue; const A = (k * L) / N + 0.08, B = ((k + 1) * L) / N - 0.08, q = [[a[0] + d[0] * A + n[0], a[1] + d[1] * A + n[1]], [a[0] + d[0] * B + n[0], a[1] + d[1] * B + n[1]], [a[0] + d[0] * B - n[0], a[1] + d[1] * B - n[1]], [a[0] + d[0] * A - n[0], a[1] + d[1] * A - n[1]]]; yan(D, q, Z, Z + 0.95, k % 2 ? KREM : BEYAZ); kapak(D, q, Z + 0.95, BEYAZ); } }); }

  /* Alt surlar */
  const X0 = -15.5, X1 = -1.65, Y0 = -7.5, Y1 = 10.7, W = 0.95, H = Z + 4.55, KX0 = -8.05, KY1 = -1.4;
  const maz = (n, L, o = 0) => Array.from({ length: n }, (_, i) => [(L * (i + 0.5)) / n + o, Z + 3.05, 0.34, 0.5]);
  delikli(S, [X0, Y1], [X0, Y0], Z - 0.2, H, [[4.6, Z, 0.95, 1.15, 1], [8.7, Z, 0.95, 1.15, 1], [12.3, Z, 1.35, 1.5, 1], ...maz(6, Y1 - Y0)], TAS); // batı
  delikli(S, [X0, Y0], [KX0, Y0], Z - 0.2, H, [[3.3, Z + 0.3, 1.05, 0.95, 1], [6.6, Z, 0.95, 2.3], ...maz(2, 5.4)], TAS); // güney
  delikli(S, [X1, Y1], [X0, Y1], Z - 0.2, H, maz(5, X1 - X0), TAS2); // kuzey
  yuz(S, [X1, KY1, Z - 0.2], [X1, Y1, Z - 0.2], [X1, Y1, H], [X1, KY1, H], TAS2); // doğu: köşkün arkası
  yan(S, dk(X0 + W, X1 - W, Y0 + W, Y1 - W).reverse(), Z, H, TAS2, 0, undefined, 0.6); // avlu yüzleri
  for (const p of [dk(X0, X0 + W, Y0, Y1), dk(X0 + W, X1 - W, Y1 - W, Y1), dk(X1 - W, X1, KY1, Y1), dk(X0 + W, KX0, Y0, Y0 + W)]) kapak(S, p, H, TUGLA);
  { // ahşap gezinti ve dendanlar
    kutu(D, X0 + W, X0 + W + 1.5, Y0 + W, Y1 - W, H - 1.25, H - 1.1, AHSAP); kutu(D, X0 + W + 1.5, X1 - W, Y1 - W - 1.5, Y1 - W, H - 1.25, H - 1.1, AHSAP);
    const dendan = (x, y, wx, wy) => { const h = H + 0.72, p = dk(x - wx / 2, x + wx / 2, y - wy / 2, y + wy / 2); yan(S, p, H, h, TAS); const q = dk(x - wx / 2 - 0.06, x + wx / 2 + 0.06, y - wy / 2 - 0.06, y + wy / 2 + 0.06), e = wx > wy ? dk(x - wx / 2 + 0.3, x + wx / 2 - 0.3, y - 0.02, y + 0.02) : dk(x - 0.02, x + 0.02, y - wy / 2 + 0.3, y + wy / 2 - 0.3); yan(S, q, h, h + 0.42, TUGLA, 0, e); };
    const K = 0.62; for (let i = 0; i < 10; i++) dendan(X0 + K / 2, Y0 + 0.72 + (i * (Y1 - Y0 - 1.44)) / 9, K, 1.22); for (let i = 1; i < 4; i++) dendan(X0 + 0.72 + i * 1.95, Y0 + K / 2, 1.22, K); for (let i = 1; i < 8; i++) dendan(X0 + 0.72 + (i * (X1 - X0 - 1.44)) / 7, Y1 - K / 2, 1.22, K); for (let i = 0; i < 6; i++) dendan(X1 - K / 2, KY1 + 0.9 + i * 1.95, K, 1.22); }

  /* Kule gövdesi */
  const hD = Z + 13.5, k0 = 3.22, k1 = 3.08, B = hD - 0.55, taban = [[-k0, -k0], [k0, -k0], [k0, k0], [-k0, k0]].map(([x, y]) => [KM[0] + x, KM[1] + y]);
  taban.forEach((a, i) => { const b = taban[(i + 1) % 4]; delikli(S, a, b, Z - 0.2, B, [[2.2, Z + 10.6, 0.5, 0.95, 1], [3.3, Z + 8.9, 0.22, 0.95], [3.1, Z + 6.1, 0.22, 0.7], ...(i === 3 ? [[3.2, Z + 3.4, 0.95, 2, 1]] : [])], TAS, 0.45, KOYU, 0, k0 - k1); });
  { // beyaz kaplı şerefe altı: her yüzün ortasında gövdeye sarkan üçgen
    const o = cok(KM, 4.3, 8), al = rk("#b9b4a8"), k = k1 + 0.03, kose = [[k, k], [-k, k], [-k, -k], [k, -k]];
    for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2, c = Math.round(Math.cos(a)), s = Math.round(Math.sin(a)), A = [KM[0] + c * k, KM[1] + s * k, B - 1.55], M = [...o[i * 2], B], P = [...o[(i * 2 + 7) % 8], B], N = [...o[(i * 2 + 1) % 8], B], kp = kose[(i + 3) % 4], kn = kose[i]; uc(D, A, M, P, al); uc(D, A, N, M, al); uc(D, A, P, [KM[0] + kp[0], KM[1] + kp[1], B], al); uc(D, A, [KM[0] + kn[0], KM[1] + kn[1], B], N, al); }
    yan(D, o, B, hD - 0.1, BEYAZ); const g = cok(KM, 4.42, 8); yan(D, g, hD - 0.1, hD + 0.06, DEMIR, 0); kapak(D, g, hD + 0.06, rk("#8d867a")); korkuluk(cok(KM, 4.32, 8), hD + 0.06, 1); }

  /* Sekizgen köşk katı */
  const hS = hD + 3.75, o = cok(KM, 3.05, 8); o.forEach((a, i) => { const b = o[(i + 1) % 8], L = Math.hypot(b[0] - a[0], b[1] - a[1]), at = delikli(D, a, b, hD, hS, [[L / 2, hD + 0.1, 1.2, 2.45]], BEYAZ, 0.16, null), x0 = L / 2 - 0.6, y0 = hD + 0.1, q = (x, y, w, h, r, e) => yuz(D, at(x0 + x, y0 + y, 0.16), at(x0 + x + w, y0 + y, 0.16), at(x0 + x + w, y0 + y + h, 0.16), at(x0 + x, y0 + y + h, 0.16), r, e);
    q(0, 0, 0.13, 2.45, AHSAP); q(1.07, 0, 0.13, 2.45, AHSAP); q(0.13, 2.32, 0.94, 0.13, AHSAP); q(0.13, 1.72, 0.94, 0.1, AHSAP); q(0.13, 0, 0.94, 0.35, AHSAP); q(0.55, 0.35, 0.1, 1.37, AHSAP); q(0.13, 0.35, 0.42, 1.37, CAM, 1); q(0.65, 0.35, 0.42, 1.37, CAM, 1); q(0.13, 1.82, 0.94, 0.5, CAM, 1);
    const n = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L], d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; for (const s of [0.02, L - 0.4]) { const c = (x, y) => [a[0] + d[0] * x + n[0] * y, a[1] + d[1] * x + n[1] * y], p = [c(s, -0.05), c(s + 0.38, -0.05), c(s + 0.38, 0.13), c(s, 0.13)].reverse(); yan(D, p, hD, hS, BEYAZ); } });
  { const e = (r) => cok(KM, r, 8); yan(D, e(3.24), hS - 0.35, hS - 0.18, BEYAZ); yan(D, e(3.24), hS - 0.18, hS + 0.12, BEYAZ, 0, e(3.52)); yan(D, e(3.52), hS + 0.12, hS + 0.24, KURSUN); }

  /* Kurşun külah: çan biçimli, dikişli, dört küçük tepe penceresi */
  const hK = hS + 0.24, pr = [[3.52, 0], [3.2, 0.12], [3.12, 0.45], [2.98, 0.95], [2.72, 1.5], [2.38, 1.98], [2.02, 2.42], [1.74, 2.85], [1.56, 3.3], [1.5, 3.62], [1.66, 3.8]].map(([r, h]) => [r, hK + h]), NS = yakin ? 24 : 16;
  torna(D, KM, pr, NS * 2, KURSUN);
  for (let i = 0; i < NS; i++) { const a = ((i + 0.5) / NS) * 2 * Math.PI, w = yakin ? 0.045 : 0.07, c = Math.cos(a), s = Math.sin(a), q = ([r, h], y, u) => [KM[0] + c * (r + u) - s * y, KM[1] + s * (r + u) + c * y, h]; for (let j = 2; j < pr.length - 1; j++) { yuz(D, q(pr[j - 1], -w, 0), q(pr[j - 1], 0, 0.07), q(pr[j], 0, 0.07), q(pr[j], -w, 0), DIKIS); yuz(D, q(pr[j - 1], 0, 0.07), q(pr[j - 1], w, 0), q(pr[j], w, 0), q(pr[j], 0, 0.07), DIKIS); } }
  for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2 + Math.PI / 4, c = Math.cos(a), s = Math.sin(a), at = (r, y, h) => [KM[0] + c * r - s * y, KM[1] + s * r + c * y, hK + h], K = [[-0.32, 2.05], [0.32, 2.05], [0.32, 2.6], [0.2, 2.82], [0, 2.9], [-0.2, 2.82], [-0.32, 2.6]]; K.forEach((p, j) => { const q = K[(j + 1) % K.length]; yuz(D, at(2.45, ...p), at(1.5, ...p), at(1.5, ...q), at(2.45, ...q), KURSUN); }); const m = at(2.44, 0, 2.45); K.forEach((p, j) => uc(D, m, at(2.44, ...p), at(2.44, ...K[(j + 1) % K.length]), CAM, 0.3)); }
  const hT = hK + 3.8; { const e = (r) => cok(KM, r, 8); yan(D, e(1.62), hT - 0.05, hT + 0.12, DIKIS, 0, e(1.92)); yan(D, e(1.92), hT + 0.12, hT + 0.3, DEMIR); kapak(D, e(1.92), hT + 0.3, KURSUN); korkuluk(e(1.84), hT + 0.3, 0.95); }

  /* Direk, alem ve bayrak */
  const hB = hT + 0.3, kare = (r) => cok(KM, r * 1.414, 4, Math.PI / 4), tepe = Z + 35.1; yan(D, kare(0.62), hB, hB + 1.35, BEYAZ); yan(D, kare(0.7), hB + 1.35, hB + 1.5, BEYAZ); yan(D, kare(0.7), hB + 1.5, hB + 2, BEYAZ, 0, kare(0.2));
  torna(D, KM, [[0.17, hB + 1.9], [0.11, tepe - 3.9]], 8, BEYAZ); torna(D, KM, [[0.11, 0], [0.3, 0.12], [0.44, 0.45], [0.34, 0.78], [0.13, 0.98], [0.16, 1.2], [0.3, 1.45], [0.27, 1.7], [0.1, 1.95], [0.12, 2.2], [0.2, 2.42], [0.12, 2.7], [0.06, 2.95], [0.01, 4]].map(([r, h]) => [r, tepe - 4 + h]), 10, ALTIN);
  { const x0 = KM[0] + 0.14, y0 = KM[1], h0 = tepe - 6.1, Gw = 2.25, Gh = 1.5, dl = (u) => 0.16 * Math.sin(u * 5.2) * Math.min(1, u * 2), at = (u, w, o = 0) => [x0 + u * Gw * 0.93, y0 + dl(u) + o + u * 0.5, h0 + w * Gh - u * u * 0.22]; // bayrak: ay ve yıldız kanunî oranlara yakın
    const dort = (a, b, c, d, r, o) => { yuz(D, at(...a, -o), at(...b, -o), at(...c, -o), at(...d, -o), r); yuz(D, at(...b, o), at(...a, o), at(...d, o), at(...c, o), r); };
    for (let i = 0; i < 8; i++) dort([i / 8, 0], [(i + 1) / 8, 0], [(i + 1) / 8, 1], [i / 8, 1], AL, 0);
    const oR = Gh / Gw, N = 12, ay = (t) => [[0.333 + 0.25 * oR * Math.cos(t), 0.5 + 0.25 * Math.sin(t)], [0.333 + 0.0625 * oR + 0.2 * oR * Math.cos(t), 0.5 + 0.2 * Math.sin(t)]]; for (let i = 0; i < N; i++) { const t0 = 0.55 + (i / N) * 5.18, t1 = 0.55 + ((i + 1) / N) * 5.18, [a, b] = ay(t0), [c, d] = ay(t1); dort(b, a, c, d, BEYAZ, 0.035); }
    const ym = [0.333 + 0.36 * oR, 0.5]; for (let i = 0; i < 5; i++) { const q = (r, a) => [ym[0] + r * oR * Math.cos(a), ym[1] + r * Math.sin(a)], a = Math.PI + (i * 2 * Math.PI) / 5; dort(ym, q(0.05, a - 0.628), q(0.125, a), q(0.05, a + 0.628), BEYAZ, 0.035); } }

  /* Doğudaki beyaz ahşap köşk (karşılama yapısı) */
  { const x0 = X1 + 0.02, x1 = 3.9, y0 = Y0, y1 = Y1, h1 = Z + 3.45, hm = Z + 4.75, xm = 0.7, hb = Z + 4.1, kap = 2.1 - y0; const pn = [1.7, 4, 6.3, 13.1, 15.1, 17].map((x) => [x, Z + 1.05, 1.35, 1.85]);
    const at = delikli(D, [x1, y0], [x1, y1], Z, h1, [...pn, [kap, Z + 0.3, 1.3, 2.3]], BEYAZ, 0.22, null), q = (x, y, w, h, r, o = 0.1, e = 0) => yuz(D, at(x, y, o), at(x + w, y, o), at(x + w, y + h, o), at(x, y + h, o), r, e);
    for (const [x, y, w, h] of pn) { q(x - w / 2, y, 0.42, h, AHSAP); q(x + w / 2 - 0.42, y, 0.42, h, AHSAP); q(x - 0.255, y, 0.51, h, CAM, 0.1, 1); uc(D, at(x - 0.75, y + h + 0.06, -0.06), at(x + 0.75, y + h + 0.06, -0.06), at(x, y + h + 0.42, -0.06), AHSAP); }
    q(kap - 0.65, Z + 0.3, 1.3, 2.3, AHSAP, 0.18); uc(D, at(kap - 0.95, Z + 2.68, -0.08), at(kap + 0.95, Z + 2.68, -0.08), at(kap, Z + 3.2, -0.08), KREM);
    for (const [y, s] of [[y0, 1], [y1, -1]]) { const p = [[x0, Z], [x1, Z], [x1, h1], [xm, hm], [x0, hb]].map(([x, h]) => [x, y, h]); for (let i = 1; i < 4; i++) s > 0 ? uc(D, p[0], p[i], p[i + 1], BEYAZ) : uc(D, p[0], p[i + 1], p[i], BEYAZ); }
    const ya = y0 - 0.55, yb = y1 + 0.55, xe = x1 + 0.7, he = h1 - 0.22; yuz(D, [xe, ya, he + 0.16], [xe, yb, he + 0.16], [xm, yb, hm + 0.16], [xm, ya, hm + 0.16], KIREMIT); yuz(D, [xm, ya, hm + 0.16], [xm, yb, hm + 0.16], [x0, yb, hb + 0.16], [x0, ya, hb + 0.16], KIREMIT); yuz(D, [xe, ya, he], [xe, yb, he], [xe, yb, he + 0.16], [xe, ya, he + 0.16], BEYAZ); yuz(D, [xe, yb, he], [xe, ya, he], [x1, ya, h1], [x1, yb, h1], rk("#a9a59a"));
    for (const [y, s] of [[ya, 1], [yb, -1]]) for (const [a, b] of [[[x0, hb], [xm, hm]], [[xm, hm], [xe, he]]]) { const P = [[a[0], y, a[1] - 0.05], [b[0], y, b[1] - 0.05], [b[0], y, b[1] + 0.17], [a[0], y, a[1] + 0.17]]; s > 0 ? yuz(D, ...P, BEYAZ) : yuz(D, P[1], P[0], P[3], P[2], BEYAZ); }
    { // iki mermer sütunlu giriş saçağı
      const c = y0 + kap, g = 1.75, xp = 6, hs = Z + 3.3, ht = Z + 4.45; for (const s of [-1, 1]) { torna(D, [xp - 0.45, c + s * 1.25], [[0.24, Z + 0.3], [0.19, Z + 0.5], [0.16, Z + 2.85], [0.27, Z + 3.1], [0.27, hs]], 8, rk("#cfccc4")); const A = [xp, c + s * g, hs], Bq = [xp, c, ht], C = [2.4, c, ht], E = [2.4, c + s * g, hs]; s < 0 ? yuz(D, A, Bq, C, E, KIREMIT) : yuz(D, Bq, A, E, C, KIREMIT); s < 0 ? yuz(D, E, C.map((v, i) => (i === 2 ? v - 0.16 : v)), Bq.map((v, i) => (i === 2 ? v - 0.16 : v)), A, BEYAZ) : yuz(D, A, Bq.map((v, i) => (i === 2 ? v - 0.16 : v)), C.map((v, i) => (i === 2 ? v - 0.16 : v)), E, BEYAZ); } uc(D, [xp - 0.03, c - g, hs - 0.06], [xp - 0.03, c + g, hs - 0.06], [xp - 0.03, c, ht - 0.03], BEYAZ); kutu(D, x1, xp, c - 1.6, c + 1.6, Z, Z + 0.3, rk("#cfccc4")); } }

  /* Kuzeybatı köşesindeki kırmızı kuşaklı fener */
  { const m = [-18.2, 14.4], k = (h) => 1.62 - (h / 5) * 0.75, f = (h) => cok(m, k(h) * 1.414, 4, Math.PI / 4); for (const [a, b, r] of [[0, 3.3, BEYAZ], [3.3, 4.15, AL], [4.15, 5, BEYAZ]]) yan(D, f(a), Z + a, Z + b, r, 0, f(b)); kapak(D, f(5), Z + 5, KREM); const u = f(5), v = f(6.1); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; cubuk(D, [...u[i], Z + 5], [...v[j], Z + 6.1], 0.045, BEYAZ); cubuk(D, [...u[j], Z + 5], [...v[i], Z + 6.1], 0.045, BEYAZ); cubuk(D, [...v[i], Z + 6.1], [...v[j], Z + 6.1], 0.06, BEYAZ); } torna(D, m, [[0.2, Z + 6.1], [0.2, Z + 6.6], [0.01, Z + 6.75]], 6, AL, 0.6); }
  return [S.kur(), D.kur()];
}

export function kizKulesi({ yakin, sahne }) {
  const g = new T3.Group(), M = (sahne.kkMat ||= (() => { // dokular foto.js'in ortak dokuları: ek bellek yok
    const gece = (m, ad, ek) => { m.onBeforeCompile = (h) => { h.uniforms.uGece = sahne.u.uGece; h.vertexShader = h.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vG;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvG=vec2(uv.x,position.y);"); h.fragmentShader = h.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec2 vG; uniform float uGece;").replace("#include <emissivemap_fragment>", ek); }; m.customProgramCacheKey = () => "kizkulesi-" + ad; return m; };
    const isik = "diffuseColor.rgb*vec3(1.,.93,.8)*uGece*.42*smoothstep(1.4,2.2,vG.y)*(1.-.75*smoothstep(24.,30.,vG.y))"; // gece projektörle aydınlanır
    return [gece(new T3.MeshStandardMaterial({ map: foto("moloz_r"), normalMap: foto("moloz_n"), vertexColors: true, roughness: 0.95 }), "tas", `totalEmissiveRadiance+=${isik};`), gece(new T3.MeshStandardMaterial({ vertexColors: true, roughness: 0.72 }), "duz", `totalEmissiveRadiance+=${isik}+vec3(1.,.62,.28)*vG.x*uGece*1.1;`)];
  })()); kurAg(yakin).forEach((a, i) => g.add(new T3.Mesh(a, M[i]))); return g;
}
