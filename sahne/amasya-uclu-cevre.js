// Üç türbenin çevresi: istinat duvarları, küçük bahçe, demir korkuluk, basamaklar, hazire, sokak döşemesi, park basamakları, ağaçlar. Fotoğraflardan; park kısmının ölçüsü tahminîdir.
import { renk } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { ag, ot } from "./uc-kumbetler-orgu.js";
import { cokGur } from "./halime-hatun-doga.js";
import { EYT, YENI, KOYU, kar, GL, guney, sokakH, batiX, duvarH, arkaY } from "./amasya-uclu.js";

const B = [1, 1, 1], PI = Math.PI, T = (L) => L.map((c) => renk(c));
export function auCevre(S, o) {
  const { P, w, r, Z, molozDuvar, Yb, MK, MS, kay } = o, zem = (x, y) => S.h(...P(x, y)) - Z, HR = renk("#dedbd4");
  const kt = (ad, x, y, U, h, L, W, H, c = B) => S.kutu(ad, P(x, y), U, Z + h, L, W, H, c), yonu = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l, l]; };

  // Beyaz harpuşta ve demir korkuluk
  function harpusta(L, H, { en = 0.5, korkuluk = true, parca = 1.1 } = {}) {
    for (let i = 1; i < L.length; i++) { const [ux, uy, l] = yonu(L[i - 1], L[i]), n = Math.max(1, Math.round(l / parca)); for (let k = 0; k < n; k++) { const t = ((k + 0.5) * l) / n, x = L[i - 1][0] + ux * t, y = L[i - 1][1] + uy * t; kt("auSilme", x, y, [ux, uy], H(x, y), l / n - 0.012, en, 0.08, kar(HR, 0.92 + r() * 0.1)); }
      if (!korkuluk) continue; const m = Math.round(l / 0.135), pt = (t, h, e = 0) => { const x = L[i - 1][0] + ux * t, y = L[i - 1][1] + uy * t; return w(x - uy * e, y + ux * e, H(x, y) + 0.08 + h); };
      for (const h of [0.1, 0.5, 0.72]) for (let k = 0; k < Math.ceil(l / 2); k++) cubuk(S, "auDemir", pt(k * (l / Math.ceil(l / 2)), h), pt((k + 1) * (l / Math.ceil(l / 2)), h), 0.014, B, 4);
      for (let k = 0; k <= m; k++) { const t = (k * l) / m, d = k % 12 === 0; cubuk(S, "auDemir", pt(t, 0), pt(t, d ? 0.98 : 0.86), d ? 0.036 : 0.009, B, 4); if (d) continue; const q = pt(t, 0.86); S.torna("auDemir", q, [[0.004, q[2]], [0.02, q[2] + 0.035], [0.002, q[2] + 0.1]], 4, B); if (k % 2) for (const e of [-1, 1]) for (let z = 0; z < 5; z++) { const f = (a) => pt(t + e * (0.032 + 0.026 * Math.cos(a)), 0.3 + e * 0.045 + 0.042 * Math.sin(a)); cubuk(S, "auDemir", f(-1.5 + z * 0.95), f(-1.5 + (z + 1) * 0.95), 0.006, B, 3); } } }
  }
  function duvarlar() {
    const gy = (x) => [x, guney(x) - 0.2], ust = () => GL + 0.06;
    // Bahçenin sokak duvarı: basamak boşluğunun iki yanında
    const D = [gy(0.55), gy(-2.5), gy(-5.0), gy(-7.45)], Bt = [gy(-9.05), gy(-10.2), gy(-11.5), gy(-14.7)]; molozDuvar(D, 0.42, ust, () => -0.7, { puruz: 0.05, ust: 0.02, tohum: 11 }); molozDuvar(Bt, 0.42, ust, () => -0.7, { puruz: 0.05, ust: 0.02, tohum: 12 }); harpusta(D, ust); harpusta(Bt, ust);
    for (const x of [-7.5, -9.0]) { const L = [[x, guney(x) - 0.2], [x, guney(x) - 2.35]]; molozDuvar(L, 0.36, ust, () => -0.7, { puruz: 0.04, ust: 0.02, tohum: x }); harpusta(L, ust, { en: 0.42 }); }
    // İki eyvanın arasındaki yüksek istinat duvarı
    molozDuvar([[0.4, arkaY(0.4)], [-3.6, arkaY(-3.6)], [-7.0, arkaY(-7.0)]], 0.6, (s) => 6.25 + 0.06 * s, () => 0.6, { puruz: 0.07, ust: 0.1, tohum: 13, kose: false });
    // Batı sınırı, hazirenin sokak duvarı
    const bt = [[-14.75, -4.5], [-15.3, -9.4], [-15.95, -14.6]]; molozDuvar(bt, 0.45, (s) => 2.75 + 0.33 * s, () => 0.6, { puruz: 0.06, ust: 0.04, tohum: 14 }); { harpusta(bt, (x, y) => 2.75 + 0.33 * Math.max(0, -4.5 - y) * 1.007, { korkuluk: false, parca: 0.8 }); }
    const hz = [-14.6, -17, -20, -23, -26, -30, -34, -39, -44.5].map((x) => [x, guney(x) - 0.25]), hh = (x) => duvarH(x) + 0.1; { const s = [0]; for (let i = 1; i < hz.length; i++) s.push(s[i - 1] + yonu(hz[i - 1], hz[i])[2]); const xs = (q) => { let i = 1; while (i < hz.length - 1 && s[i] < q) i++; return hz[i - 1][0] + ((hz[i][0] - hz[i - 1][0]) * (q - s[i - 1])) / (s[i] - s[i - 1]); }; molozDuvar(hz, 0.55, (q) => hh(xs(q)), (q) => sokakH(xs(q)) - 0.6, { puruz: 0.09, ust: 0.16, tohum: 15 }); }
  }
  function basamak() { const y0 = guney(-8.25), n = 7, h0 = sokakH(-8.25); for (let k = 0; k < n; k++) kt("auTas", -8.25, y0 - 0.02 - 0.15 - k * 0.3, [1, 0], h0 - 0.5, 1.26, 0.34, 0.5 + ((GL + 0.03 - h0) * (k + 1)) / n, kar(EYT[(k * 3) % 7], 0.92)); kt("auSilme", -8.25, y0 + 0.3, [1, 0], h0 - 0.3, 1.9, 0.5, 0.36, YENI[1]); }
  // Araziye oturan döşeme şeridi
  function serit(ad, L, en, c, uv, kalk = 0.035, h = zem) { for (let i = 1; i < L.length; i++) { const [ux, uy, l] = yonu(L[i - 1], L[i]), n = Math.max(1, Math.round(l / 0.5)), m = Math.max(1, Math.round(en / 0.7)); ag(Yb(ad), (a, b) => { const t = (l * a) / n, e = en * (0.5 - b / m), x = L[i - 1][0] + ux * t - uy * e, y = L[i - 1][1] + uy * t + ux * e; return w(x, y, h(x, y) + kalk); }, n, m, c, (a, b) => [((l * a) / n) / uv, ((en * b) / m) / uv]); } }
  function dosemeler() {
    const c = renk("#e9e7e2"), h = () => GL, D = (L, en) => { serit("auDoseme", L, en, c, 3, 0.05, h); for (const e of [-1, 1]) for (let i = 1; i < L.length; i++) { const [ux, uy, l] = yonu(L[i - 1], L[i]); kt("auSilme", (L[i - 1][0] + L[i][0]) / 2 - uy * e * (en / 2 + 0.05), (L[i - 1][1] + L[i][1]) / 2 + ux * e * (en / 2 + 0.05), [ux, uy], GL - 0.15, l, 0.09, 0.25, YENI[2]); } };
    D([[-8.25, -7.9], [-8.5, -11.15]], 1.35); const on = (u, d) => MS.at(u, d); D([on(-4.15, 0.85), on(4.1, 0.85)], 1.5); D([on(-4.2, 0.6), on(-6.75, 0.3)], 1.2); D([[-0.2, -8.0], [-0.95, -14.6]], 1.05); D([on(-6.8, 0.1), on(-6.95, -3.9)], 0.9);
    // Sokak: kilitli taş; kümbetin önünde kaldırım ve bordür
    ag(Yb("auParke"), (i, j) => { const x = -40 + i * 0.9, y0 = guney(x) + 0.02, y1 = x < -6 ? y0 + 5.0 : y0 + (x < 1 ? 5.0 - 0.02 * (x + 6) : 5.0), y = y0 + ((y1 - y0) * j) / 6; return w(x, y, sokakH(x) + 0.075 + 0.05 * Math.sin((j / 6) * PI)); }, 62, 6, (i, j) => kar(B, 0.86 + 0.22 * cokGur(i * 0.5, j * 0.9, 3)), (i, j) => [(i * 0.9) / 1.6, (j * 0.83) / 1.6]);
    { const L = []; for (let x = -13; x <= 12; x += 2.5) L.push([x, guney(x) + 5.35]); serit("auDoseme", L, 0.85, renk("#d6d2ca"), 3, 0.14, (x) => sokakH(x)); for (let i = 1; i < L.length; i++) { const [ux, uy, l] = yonu(L[i - 1], L[i]), x = (L[i - 1][0] + L[i][0]) / 2, y = (L[i - 1][1] + L[i][1]) / 2; kt("auSilme", x + uy * 0.45, y - ux * 0.45, [ux, uy], sokakH(x) - 0.2, l, 0.12, 0.36, HR); } }
  }
  function hazire() { // kuru otlar arasında eski mezar taşları (yazısız)
    for (let i = 0; i < (S.cep ? 20 : 34); i++) { const x = -18 - r() * 25, y = guney(x) - 1.6 - r() * 8, h = zem(x, y), c = kar(YENI[(r() * 4) | 0], 0.9 + r() * 0.2), a = r() * 0.5 - 0.25, U = [Math.cos(a), Math.sin(a)], b = 0.5 + r() * 0.6; kt("auTas", x, y, U, h - 0.2, 0.3 + r() * 0.12, 0.1, b + 0.2, c); if (r() < 0.5) S.torna("auSilme", P(x, y), [[0.05, Z + h + b - 0.02], [0.05, Z + h + b + 0.08], [0.12, Z + h + b + 0.13], [0.13, Z + h + b + 0.22], [0.06, Z + h + b + 0.32], [0.01, Z + h + b + 0.35]], 12, c); if (r() < 0.6) kt("auTas", x - U[1] * -0.8, y - 0.85, U, h - 0.2, 0.6, 1.5, 0.32, kar(c, 0.85)); }
  }
  function park() { // kümbetin batısı ve kuzeyi: basamaklı küçük meydan, devşirme bloklar, bank
    for (let k = 0; k < 5; k++) { const R = 4.2 + k * 0.85, C = [-14, 10.5], n = 14, h = zem(-14, 10.5) + 0.05; for (let i = 0; i < n; i++) { const a = 0.25 * PI + (i / n) * 1.15 * PI, x = C[0] + R * Math.cos(a), y = C[1] + R * Math.sin(a); kt("auTas", x, y, [-Math.sin(a), Math.cos(a)], h - 1.0, (R * 1.15 * PI) / n + 0.05, 0.86, 1.0 + 0.32 * (k + 1), kar(YENI[(i * 3 + k) % 4], 0.95)); } }
    for (let i = 0; i < 9; i++) { const x = -12.2 + i * 0.95 + r() * 0.3, y = guney(x) + 7.2 + r() * 0.8, a = r() * 0.6; kt("auTas", x, y, [Math.cos(a), Math.sin(a)], zem(x, y) - 0.2, 0.5 + r() * 0.5, 0.45 + r() * 0.2, 0.55 + r() * 0.4, renk("#d3cfc6")); }
    molozDuvar([[-19, 6.8], [-19.6, 12], [-18.6, 17.5]], 0.6, (s) => 0.5 + 0.1 * s, () => -2.4, { puruz: 0.1, ust: 0.12, tohum: 21 });
  }
  /* ---------- Ağaçlar, otlar ---------- */
  // Yaprak kartı: ışık, kartın değil tacın yüzeyine göre hesaplanır (N)
  const yap = (ad, p, s, c, yat = 1, N = null) => { const t = r() * 6.28, f = r() * 6.28, e = Math.acos(2 * r() - 1) * yat, n = [Math.sin(e) * Math.cos(f), Math.sin(e) * Math.sin(f), Math.cos(e)], a0 = Math.abs(n[2]) > 0.9 ? [1, 0, 0] : [-n[1], n[0], 0], l = Math.hypot(...a0), a = a0.map((v) => v / l), b = [n[1] * a[2] - n[2] * a[1], n[2] * a[0] - n[0] * a[2], n[0] * a[1] - n[1] * a[0]], C = Math.cos(t) * s, D = Math.sin(t) * s, A = a.map((v, i) => v * C + b[i] * D), V = a.map((v, i) => -v * D + b[i] * C), Y = Yb(ad), k = Y.p.length / 3, m = N || [n[0] * 0.4, n[1] * 0.4, 0.9], lm = Math.hypot(...m), q = [m[0] / lm, m[2] / lm, -m[1] / lm]; for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) Y.v(p[0] + A[0] * x + V[0] * y, p[1] + A[1] * x + V[1] * y, p[2] + A[2] * x + V[2] * y, q, (x + 1) / 2, (y + 1) / 2, c); Y.i.push(k, k + 1, k + 2, k, k + 2, k + 3); };
  const KB = T(["#6a5a48", "#5c4d3e", "#786753"]);
  function sedir(x, y, H, R, renkler, k = 1) { // mavi-yeşil iğneli, konik, dalları yukarı kıvrık
    const h = zem(x, y), n = Math.round((S.cep ? 800 : 1800) * k), g0 = H * 0.17; cubuk(S, "auDal", w(x, y, h - 0.3), w(x, y, h + H * 0.5), H * 0.021, KB[0], 8); cubuk(S, "auDal", w(x, y, h + H * 0.5), w(x + 0.05, y, h + H * 0.95), H * 0.011, KB[1], 6); const D = Array.from({ length: 34 }, (_, i) => { const t = Math.pow((i + r()) / 34, 0.85), a = i * 2.4 + r() * 0.6, l = R * (1 - t) ** 0.8 * (0.72 + r() * 0.42) + 0.12; return { t, a, l }; });
    for (const d of D) cubuk(S, "auDal", w(x, y, h + g0 + (H - g0) * d.t), w(x + Math.cos(d.a) * d.l * 0.85, y + Math.sin(d.a) * d.l * 0.85, h + g0 + (H - g0) * d.t + d.l * 0.16), 0.022, KB[1], 4);
    for (let i = 0; i < n; i++) { const d = D[(Math.pow(r(), 1.45) * 34) | 0], q = Math.pow(r(), 0.6), l = d.l * q, a = d.a + (r() - 0.5) * 0.75, z = h + g0 + (H - g0) * d.t + l * 0.18 + (r() - 0.5) * 0.4; yap("auIgne", w(x + Math.cos(a) * l, y + Math.sin(a) * l, z), 0.19 + r() * 0.12, kar(renkler[(r() * renkler.length) | 0], (0.45 + 0.6 * q) * (0.85 + r() * 0.3)), 1, [Math.cos(a), Math.sin(a), 0.55]); }
  }
  function ceviz(x, y, H, renkler, k = 1) { // yapraklı, seyrek taçlı
    const h = zem(x, y), uc = [], dal = (p, a, e, l, rr, s) => { const q = [p[0] + Math.cos(a) * Math.cos(e) * l, p[1] + Math.sin(a) * Math.cos(e) * l, p[2] + Math.sin(e) * l]; cubuk(S, "auDal", w(...p), w(...q), rr, KB[2], s > 2 ? 6 : 4); if (s <= 1) uc.push(q); if (!s) return; const n = s > 2 ? 4 : 3; for (let i = 0; i < n; i++) dal(q, a + (i / n) * 6.28 + r(), Math.max(0.35, e * 0.68 + (r() - 0.5) * 0.7), l * (0.62 + r() * 0.2), rr * 0.6, s - 1); }; dal([x, y, h - 0.2], r() * 6, 1.52, H * 0.34, H * 0.013, 3);
    const n = Math.round((S.cep ? 550 : 1300) * k); for (let i = 0; i < n; i++) { const c = uc[(r() * uc.length) | 0], q = 0.16 * H * Math.cbrt(r()), a = r() * 6.28, e = Math.asin(2 * r() - 1); yap("auYaprak", w(c[0] + q * Math.cos(a) * Math.cos(e), c[1] + q * Math.sin(a) * Math.cos(e), c[2] + q * Math.sin(e) * 0.7), 0.13 + r() * 0.09, kar(renkler[(r() * renkler.length) | 0], 0.62 + r() * 0.5), 0.7, [Math.cos(a) * Math.cos(e) + (c[0] - x) * 0.6, Math.sin(a) * Math.cos(e) + (c[1] - y) * 0.6, Math.sin(e) + 0.6]); }
  }
  function agaclar() {
    const mavi = T(["#8aa69b", "#7b988c", "#97b0a6", "#6d8a7c"]), yes = T(["#8fae4a", "#7d9c40", "#a3bd5c", "#6f8f3a"]), cam = T(["#5f7d4a", "#557343", "#6c8a55"]);
    sedir(-2.3, -8.2, 6.4, 2.2, mavi, 1.15); ceviz(-2.6, -12.9, 5.4, yes, 1.1); ceviz(-15.8, -16.6, 5.2, T(["#7c9a4a", "#6b893f"]), 0.7); sedir(-6.6, 6.6, 4.6, 1.35, cam, 0.8); sedir(-9.6, 13.4, 8.2, 2.3, mavi, 0.8); sedir(-5.2, 17.2, 9.0, 2.2, cam, 0.7); ceviz(1.6, 13.2, 5.6, yes, 0.8); ceviz(-22, 14, 6.5, T(["#7c9a4a", "#6b893f"]), 0.7);
  }
  function cali(x, y, R, H, c, n) { const h = zem(x, y); for (let i = 0; i < n; i++) { const a = r() * 6.28, q = R * Math.sqrt(r()), z = H * (1 - (q / R) ** 2) * (0.35 + 0.65 * r()); yap("auYaprak", w(x + q * Math.cos(a), y + q * Math.sin(a), h + z), 0.1 + r() * 0.09, kar(c[(r() * c.length) | 0], 0.55 + (0.55 * z) / H + r() * 0.2)); } }
  function otlar() {
    const Y = Yb("auOt"), yes = T(["#7d9a3e", "#6b8a34", "#90a84e", "#5f7c30"]), kuru = T(["#b7a56e", "#a59562", "#8f8f55", "#c2b27e"]), cl = T(["#5f7f3c", "#6e8f46", "#527034"]), k = S.cep ? 0.45 : 1, ek = (n, f, b, c, q = 6) => { for (let i = 0; i < n * k; i++) { const [x, y] = f(); if (Math.abs(x + 8.35) < 0.95 && y < -5.5) continue; ot(Y, w(x, y, zem(x, y) - 0.02), b * (0.6 + r() * 0.7), r, c, q); } };
    ek(1100, () => { const x = -5.3 + r() * 5.0; return [x, -7.3 - r() * 5.0]; }, 0.075, yes, 6); ek(420, () => { const x = -14 + r() * 6.2; return [x, guney(x) - 0.75 - r() * 3.6]; }, 0.24, yes); ek(420, () => { const x = -15.6 - r() * 28; return [x, guney(x) - 0.7 - r() * 9]; }, 0.4, kuru); ek(150, () => [-10.2 + r() * 6, 1.4 + r() * 8], 0.2, yes); ek(70, () => { const x = -4 + r() * 8; return [x, 0.2 - 0.17 * x - 1.2 + r() * 0.7]; }, 0.22, kuru);
    for (const [x, y, R, H, n] of [[-10.6, -9.6, 1.1, 0.75, 300], [-12.2, -10.0, 1.2, 0.8, 300], [-9.9, -7.6, 0.7, 0.7, 170], [-12.2, -8.0, 1.0, 0.8, 200], [-10.9, -7.1, 0.8, 0.6, 130], [-14.0, -9.0, 0.6, 0.9, 110], [-3.9, 1.0, 0.6, 0.6, 90], [-8.2, 4.6, 0.8, 0.7, 120], [4.9, 0.0, 0.4, 0.5, 60]]) cali(x, y, R, H, cl, n * k);
    for (let i = 0; i < 26; i++) { const t = r(), x = -7 + 7 * t; yap("auYaprak", w(x, arkaY(x) + 0.35 + r() * 0.12, 5.9 + r() * 0.55), 0.13, cl[(r() * 3) | 0]); }
  }
  function direk() { for (const [x, y, e] of [[9.6, -2.6, -1], [-12.6, 2.4, -1]]) { const h = zem(x, y); S.torna("auDemir", P(x, y), [[0.1, Z + h - 0.2], [0.09, Z + h + 0.6], [0.055, Z + h + 0.8], [0.045, Z + h + 5.4]], 10, [2.6, 2.7, 2.8]); cubuk(S, "auDemir", w(x, y, h + 5.35), w(x, y + e * 0.9, h + 5.6), 0.03, [2.6, 2.7, 2.8], 6); kt("auFener", x, y + e * 1.1, [0, 1], h + 5.52, 0.5, 0.2, 0.1); }
    { const x = -9.6, y = guney(x) + 0.35, z = Z + sokakH(x); S.torna("auPas", P(x, y), [[0.13, z], [0.13, z + 0.06], [0.07, z + 0.08], [0.07, z + 0.75], [0.1, z + 0.78], [0.1, z + 0.95], [0.03, z + 1.05]], 12, B); cubuk(S, "auPas", w(x - 0.2, y, sokakH(x) + 0.68), w(x + 0.2, y, sokakH(x) + 0.68), 0.05, B, 8); } }
  duvarlar(); basamak(); dosemeler(); hazire(); park(); agaclar(); otlar(); direk();
}
