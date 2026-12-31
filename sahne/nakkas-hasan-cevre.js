// Nakkaş Hasan Paşa Türbesi'nin çevresi: cadde boyunca pencereli hazire duvarı, taçlı taş kapı, taş döşeli yol, mezar taşları, medrese duvarı.
// Duvar pencerelerinin sayısı ve kapı düzeni Commons fotoğraflarından; aralıklar bina sınırına oranlandı. Mezar taşlarının tek tek yeri kestirme, yazıları işlenmedi.
import { rasgele } from "./dokular.js";
import { yum, dortN } from "./bursa-ortak.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { kar, ters, boru, cubuk, sekilN, renk, B, P2 } from "./barok-ortak.js";
import { gulce, lokma, kucukMezar, lahitT, akar, nemli, YES } from "./fatma-sultan-mezar.js";
import { sokakK, agacKoy } from "./cevre-k.js";

const A = 4.45, TAS = renk("#d6ccba"), GRI = renk("#c8beac"), KOY = renk("#7d7466"), DW = -4.2, KP = [-18.55, -15.35], YL = [-18.2, -15.75]; // duvarın cadde yüzü, kapı, yol
const KA = 9.2, KE = 11.8; // arka yol (revak önü)

export function nkCevre(S, o) {
  const { P, V, Fy, Z, u, v } = o, r = rasgele(1622), g = (a, b) => S.h(...P(a, b)), hat = (...L) => (S.duvarHat ||= []).push(L.map((q) => P(...q)));
  duvarSira(-15.35, -A - 0.1, 6); duvarSira(A + 0.1, 17.0, 7); kapi(); medDuvar(); demirKapi(); yol(); mezarlar(); arka(); cadde(); sokak();

  // Yaşlılık lekesi: L dış çizgi, D boşluklar
  function yas(F, x0, x1, y0, y1, D = [], z = 0.012) { F.pano("nkLeke", sekilN(dortN(x0, x1, y0, y1), D), z, B, [(x1 - x0) / 4, (y1 - y0) / 4]); }
  // Lokmalı pencereli hazire duvarı
  function duvarSira(b0, b1, n) {
    const F = Fy([DW, b1], [DW, b0]), l = F.l, k = 0.5, p = (l - 0.3) / n, w = p - 0.52, y0 = 1.02, h = 1.84, HD = 3.12, X = Array.from({ length: n }, (_, i) => -l / 2 + 0.15 + (i + 0.5) * p); hat([DW - k / 2, b0], [DW - k / 2, b1]);
    F.sek("mzTas", sekilN(dortN(-l / 2, l / 2, -1, HD), X.map((x) => ters(dortN(x - w / 2, x + w / 2, y0, y0 + h)))), -k, k, TAS);
    for (const x of X) { for (const z of [0, 1]) { const G = z ? Fy([DW + k, b0], [DW + k, b1]) : F, s = z ? -1 : 1; boru(S, "mzDuz", G, dortN(s * x - w / 2 - 0.1, s * x + w / 2 + 0.1, y0 - 0.02, y0 + h + 0.1), 0.004, 0.035, GRI, true, 4); boru(S, "mzDuz", G, dortN(s * x - w / 2 - 0.2, s * x + w / 2 + 0.2, y0 - 0.02, y0 + h + 0.2), 0.002, 0.024, GRI, true, 4); G.kutu("mzDuz", s * x, y0 - 0.15, 0.06, w + 0.5, 0.15, 0.2, GRI); } lokma(S, F, x, w, y0, h, -0.22, 7, 10, { q: 0.014, top: 0.027 }); }
    for (const G of [F, Fy([DW + k, b0], [DW + k, b1])]) { akar(S, G, -l / 2, l / 2, HD, 0.26); akar(S, G, l / 2 - 0.4, -l / 2, HD, 0.18, 0.009); akar(S, G, -l / 2, l / 2, 0.88, 0.62); nemli(S, G, -l / 2, l / 2, -0.15, 1.0); nemli(S, G, l / 2, -l / 2, -0.15, 0.6, 0.009); for (const x of X) for (const e of [-1, 1]) akar(S, G, x + e * (w / 2 + 0.24) - 0.1, x + e * (w / 2 + 0.24) + 0.12, HD - 0.1, 0.9 + 0.8 * r(), 0.01); }
    yas(F, -l / 2, l / 2, -0.1, HD, X.map((x) => ters(dortN(x - w / 2, x + w / 2, y0, y0 + h)))); yas(Fy([DW + k, b0], [DW + k, b1]), -l / 2, l / 2, -0.1, HD, X.map((x) => ters(dortN(-x - w / 2, -x + w / 2, y0, y0 + h))));
    // Balıksırtı harpuşta
    F.kutu("mzDuz", 0, HD, -k / 2, l + 0.04, 0.1, k + 0.2, GRI); F.kutu("mzDuz", 0, HD + 0.1, -k / 2, l + 0.04, 0.09, k + 0.08, KOY); const Y = S.b("mzDuz"), e = k / 2 + 0.08; for (const s of [-1, 1]) { const a = F.V(-l / 2, HD + 0.19, -k / 2 + s * e), b = F.V(l / 2, HD + 0.19, -k / 2 + s * e), c = F.V(l / 2, HD + 0.4, -k / 2), d = F.V(-l / 2, HD + 0.4, -k / 2); s > 0 ? Y.dort(a, b, c, d, [0, 0, l / 2, 0, l / 2, 0.2, 0, 0.2], KOY) : Y.dort(b, a, d, c, [0, 0, l / 2, 0, l / 2, 0.2, 0, 0.2], KOY); }
    for (let i = 0; i < 26; i++) { const x = (r() - 0.5) * l, q = F.V(x, 0, 0.06); q[2] = S.h(q[0], q[1]); ot(S.b("mzBitki"), q, 0.08 + r() * 0.16, r, YES, 6); }
  }
  // Tepesinde ortası delikli yuvarlak palmetler, altında inci dizisi ve sarkıt sırası olan kapı (iç yüzü 4. fotoğrafta tam görünür)
  function kapi() {
    const [b0, b1] = KP, F = Fy([DW - 0.22, b1], [DW - 0.22, b0]), l = F.l / 2, H = 3.6, w = 1.52, k = 0.95, bas = (W2, y, rise, n = 18) => { const R = ((W2 / 2) ** 2 + rise ** 2) / (2 * rise), a = Math.asin(W2 / 2 / R); return Array.from({ length: n + 1 }, (_, i) => { const t = a - (2 * a * i) / n; return [R * Math.sin(t), y + rise - R + R * Math.cos(t)]; }); }, ic = bas(w, 2.16, 0.42), ds = bas(w + 0.44, 2.3, 0.56), KN = renk("#d9d0bf"), L = [[w / 2, -0.1], ...ic, [-w / 2, -0.1]];
    F.sek("mzTas", sekilN([[-l, -1], [-w / 2, -1], ...ters(L), [w / 2, -1], [l, -1], [l, H], [-l, H]]), -k, k, TAS); hat([DW, b0], [DW, b0 + 0.85]); hat([DW, b1 - 0.85], [DW, b1]);
    for (const G of [F, Fy([DW - 0.22 + k, b0], [DW - 0.22 + k, b1])]) {
      const n = 9, m = 18; for (let j = 0; j < n; j++) { const a = Math.round((j * m) / n), b = Math.round(((j + 1) * m) / n); G.sek("mzTas", sekilN([...ic.slice(a, b + 1), ...ters(ds.slice(a, b + 1))].reverse()), 0, 0.022, kar(KN, 0.94 + r() * 0.12), 0.5); }
      for (const [d, q] of [[0, 0.036], [0.07, 0.026]]) boru(S, "mzDuz", G, bas(w + 0.5 + 2 * d, 2.32, 0.6 + d), 0.026, q, GRI, false, 4);
      { const U = [[l, H], [-l, H], [-l, -0.1], [-w / 2, -0.1], ...ters(ic), [w / 2, -0.1], [l, -0.1]]; G.pano("nkLeke", sekilN(U), 0.024, B, [(2 * l) / 4, (H + 0.1) / 4]); }
      // İç içe iki dikdörtgen silme, kemer üstünde boş taş levha
      for (const [d, q] of [[0.42, 0.045], [0.5, 0.03]]) boru(S, "mzDuz", G, [[-l + d, 0], [-l + d, 3.42 - (d - 0.42)], [l - d, 3.42 - (d - 0.42)], [l - d, 0]], 0.004, q, GRI, false, 4); for (const s of [-1, 1]) boru(S, "mzDuz", G, [[s * 0.98, 2.3], [s * 0.98, 2.93], [s * 0.2, 2.93]], 0.004, 0.026, GRI, false, 4); G.kutu("mzDuz", 0, 3.0, 0, 1.92, 0.33, 0.025, kar(GRI, 1.03)); boru(S, "mzDuz", G, dortN(-0.97, 0.97, 2.99, 3.34), 0.012, 0.02, GRI, true, 4);
      akar(S, G, -l, l, H, 0.7); akar(S, G, l, -l, H, 0.4, 0.009); nemli(S, G, -l, -w / 2, -0.15, 1.3); nemli(S, G, w / 2, l, -0.15, 1.3);
    }
    const M = -k / 2; for (const [y, h, e, c] of [[-0.06, 0.07, 0.03, GRI], [0.01, 0.2, 0.02, KOY], [0.21, 0.05, 0.1, GRI], [0.26, 0.05, 0.13, KOY]]) F.kutu("mzDuz", 0, H + y, M, 2 * l + 2 * e, h, k + 2 * e, c);
    const yan = (e) => { const a0 = DW - 0.22 - e, a1 = DW - 0.22 + k + e; return [[[a0, b1 + e], [a0, b0 - e]], [[a1, b0 - e], [a1, b1 + e]], [[a0, b0 - e], [a1, b0 - e]], [[a1, b1 + e], [a0, b1 + e]]].map(([p, q]) => Fy(p, q)); };
    // Sarkıtlar ve inci dizisi
    for (const G of yan(0.06)) { const n = Math.round(G.l / 0.1); for (let i = 0; i < n; i++) { const q = G.V(((i + 0.5) / n - 0.5) * G.l, H, i % 2 ? 0.02 : -0.01); S.torna("mzDuz", q.slice(0, 2), [[0.012, q[2] + 0.07], [0.034, q[2] + 0.1], [0.045, q[2] + 0.16], [0.062, q[2] + 0.21]], 5, i % 2 ? KOY : GRI); } } if (!S.cep) for (const G of yan(0.14)) { const n = Math.round(G.l / 0.075); for (let i = 0; i < n; i++) { const q = G.V(((i + 0.5) / n - 0.5) * G.l, H + 0.285, 0); S.torna("mzDuz", q.slice(0, 2), [[0.003, q[2] - 0.03], [0.03, q[2]], [0.003, q[2] + 0.03]], 5, GRI); } }
    // Palmetler: delikli halka, iki yanında kıvrık yaprak, aralarında küçük dilim
    for (const G of yan(0.13)) { const n = Math.round(G.l / 0.225), t = G.l / n, y = H + 0.31; for (let i = 0; i < n; i++) { const x = -G.l / 2 + (i + 0.5) * t, k2 = 0.94 + r() * 0.12, N = 14, dis = Array.from({ length: N }, (_, j) => { const f = -1.1 + (j / (N - 1)) * (Math.PI + 2.2), q = 0.108 * (j % 3 === 1 ? 1.03 : 0.96); return [x + Math.cos(f) * q * k2, y + 0.115 + Math.sin(f) * q * k2]; }), ga = Array.from({ length: 9 }, (_, j) => [x + 0.046 * Math.cos((j / 9) * P2), y + 0.12 + 0.046 * Math.sin((j / 9) * P2)]); G.sek("mzDuz", sekilN(dis, [ters(ga)]), -0.13, 0.13, kar(GRI, k2)); boru(S, "mzDuz", G, Array.from({ length: 10 }, (_, j) => [x + 0.07 * Math.cos((j / 10) * P2), y + 0.12 + 0.07 * Math.sin((j / 10) * P2)]), 0.004, 0.02, kar(GRI, 1.06), true, 4); { const e = 0.94 + r() * 0.12; G.sek("mzDuz", sekilN([[x + t / 2 - 0.05, y], [x + t / 2 + 0.05, y], [x + t / 2 + 0.035, y + 0.1], [x + t / 2, y + 0.15], [x + t / 2 - 0.035, y + 0.1]]), -0.08, 0.1, kar(GRI, 0.85 * e)); } G.kutu("nkSiyah", x, y + 0.06, -0.12, 0.12, 0.12, 0.01); } }
    F.kutu("mzDuz", 0, H + 0.31, M, 2 * l + 0.1, 0.16, k + 0.1, KOY);
    // Taçta tutunan yabanî fidan
    { const c = V(DW + 0.1, KP[1] - 0.9, H + 0.45), RN = [renk("#5a7a36"), renk("#6f8c42"), renk("#8a9a4a")]; for (let i = 0; i < 16; i++) { const t = r() * P2, q = 0.3 + r() * 0.75, h = 0.35 + r() * 0.8, e2 = [c[0] + q * Math.cos(t), c[1] + q * Math.sin(t), c[2] + h]; cubuk(S, "mzBitki", c, e2, 0.009, renk("#5a4a34"), 4); for (let k2 = 0; k2 < 5; k2++) { const s = 0.4 + 0.6 * r(); ot(S.b("mzBitki"), [c[0] + (e2[0] - c[0]) * s, c[1] + (e2[1] - c[1]) * s, c[2] + h * s], 0.16, r, RN, 5); } } }
  }
  // Kapının güneyinde medreseye kadar yüksek duvar, silmeli büyük pencere
  function medDuvar() {
    const F = Fy([DW - 0.05, KP[0]], [DW - 0.05, -26.6]), l = F.l / 2, x = 0.1, w = 1.6, y = 0.95, h = 1.98; hat([DW - 0.3, KP[0]], [DW - 0.3, -26.6]); F.sek("mzTas", sekilN(dortN(-l, l, -1, 3.6), [ters(dortN(x - w / 2, x + w / 2, y, y + h))]), -0.6, 0.6, TAS); F.dik("nkSiyah", x - w / 2, x + w / 2, y, y + h, -0.25); lokma(S, F, x, w, y, h, -0.12, 9, 9, { q: 0.013, top: 0.024 }); for (const [d, q] of [[0.1, 0.045], [0.22, 0.03], [0.3, 0.022]]) boru(S, "mzDuz", F, dortN(x - w / 2 - d, x + w / 2 + d, y - d, y + h + d), 0.004, q, GRI, true, 4); yas(F, -l, l, -0.1, 3.6, [ters(dortN(x - w / 2, x + w / 2, y, y + h))]); akar(S, F, -l, l, 3.6, 0.9); akar(S, F, l, -l, 3.6, 0.5, 0.009); akar(S, F, -l, l, 0.8, 0.6); nemli(S, F, -l, l, -0.15, 1.1); nemli(S, F, l, -l, -0.15, 0.6, 0.009); F.kutu("mzDuz", 0, 3.6, -0.3, 2 * l, 0.12, 0.76, GRI); F.kutu("mzDuz", 0, 3.72, -0.3, 2 * l, 0.12, 0.5, KOY);
  }
  // Kuzeybatı ucundaki siyah demir kapı
  function demirKapi() { const F = Fy([DW - 0.2, 20.6], [DW - 0.2, 17.0]); hat([DW, 17], [DW, 20.6]); for (const s of [-1, 1]) { F.kutu("nkSiyah", s * 0.9, 0.05, 0, 1.72, 2.5, 0.05); for (let i = 0; i < 8; i++) F.kutu("nkSiyah", s * 0.9 + (i - 3.5) * 0.215, 0.05, 0.02, 0.02, 2.5, 0.05, kar(B, 1.3)); for (const y of [0.3, 1.3, 2.3]) F.kutu("nkSiyah", s * 0.9, y, 0.03, 1.7, 0.05, 0.05, kar(B, 1.4)); for (let i = 0; i < 9; i++) { const q = F.V(s * 0.9 + (i - 4) * 0.2, 2.55, 0); S.torna("nkSiyah", q.slice(0, 2), [[0.014, q[2]], [0.024, q[2] + 0.08], [0.003, q[2] + 0.24]], 5); } } S.duvar("mzTas", [[-4.3, 20.6], [-4.3, 28], [-4.75, 28], [-4.75, 20.6]].map((q) => P(...q)).reverse(), Z - 1, Z + 2.4, { genis: 4, aralik: 1, kat: 1, katYuk: 4, duzAd: "mzTas", r: TAS }); }
  function yol() {
    const dk = (a0, a1, b0, b1, h) => { const c = [(a0 + a1) / 2, (b0 + b1) / 2]; S.kutu("mzDuz", P(...c), u, Z - 0.6, a1 - a0, b1 - b0, 0.6 + h - 0.006, KOY); S.b("nkDoseme").dort(V(a0, b0, h), V(a1, b0, h), V(a1, b1, h), V(a0, b1, h), [a0 / 2.6, b0 / 2.6, a1 / 2.6, b0 / 2.6, a1 / 2.6, b1 / 2.6, a0 / 2.6, b1 / 2.6], B); };
    dk(DW - 0.9, KA, ...YL, 0.05); dk(KA, KE, YL[0], 5.4, 0.054); dk(8.0 + 0.95, KA, -1.5, 1.5, 0.05); dk(3.4, KA, -9.6, -7.4, 0.046);
    // Hazire tarafındaki sıvalı alçak duvar ve öbür yandaki yeşil tel örgü
    const F = Fy([DW + 0.4, YL[1] + 0.1], [6.6, YL[1] + 0.1]); hat([DW, YL[1] + 0.25], [6.6, YL[1] + 0.25]); F.sek("mzEski", sekilN(dortN(-F.l / 2, F.l / 2, -0.5, 1.5)), -0.34, 0.34, renk("#f1ebe0")); { const n = 6; for (let i = 0; i < n; i++) { const t0 = (i / n) * Math.PI, t1 = ((i + 1) / n) * Math.PI, q = (x, t) => F.V(x, 1.5 + 0.17 * Math.sin(t), -0.17 + 0.24 * Math.cos(t)); S.b("mzKara").dort(q(-F.l / 2, t0), q(F.l / 2, t0), q(F.l / 2, t1), q(-F.l / 2, t1), [0, 0, 5, 0, 5, 0.1, 0, 0.1], renk("#d9d2c6")); } }
    const G = Fy([DW + 0.4, YL[0] - 0.05], [KE, YL[0] - 0.05]); hat([DW, YL[0] - 0.1], [KE, YL[0] - 0.1]); G.dik("nkYesil", -G.l / 2, G.l / 2, 0.1, 1.85, 0); for (let i = 0; i <= 9; i++) cubuk(S, "nkYesil", G.V((i / 9 - 0.5) * G.l, 0, 0.03), G.V((i / 9 - 0.5) * G.l, 1.95, 0.03), 0.028, kar(B, 0.8), 6);
    for (let i = 0; i < 150; i++) { const s = r() < 0.5, a = s ? -4 + r() * 13 : KA + r() * 2.6, b = s ? (r() < 0.5 ? YL[0] : YL[1]) + (r() - 0.5) * 0.2 : YL[0] + r() * 23; ot(S.b("mzBitki"), V(a, b, 0.05), 0.06 + r() * 0.13, r, YES, 5); }
  }
  function mezarlar() {
    // Hazirenin taş bordürü ve sıralar; baş ucu güneybatıda
    for (const [p, q] of [[[-3.4, -5.6], [6.7, -5.6]], [[6.7, -5.6], [6.7, -7.2]]]) { const F = Fy(p, q); F.kutu("mzKara", 0, -0.3, 0, F.l, 0.48, 0.2, renk("#e2ddd4")); }
    for (const a of [-2.4, 0.5, 3.4]) for (let b = -14.4; b < -6; b += 1.18) { if (r() < 0.2) continue; const x = a + (r() - 0.5) * 0.7, y = b + (r() - 0.5) * 0.35; if (x > 2.6 && y > -10.2 && y < -6.9) continue; kucukMezar(S, P, x, y, u, g(x, y), r, { s: 0.85 + r() * 0.3, tip: [0, 0, 1, 1, 2, 3, 4, 5][(r() * 8) | 0] }); }
    for (const [a, b] of [[6.4, -13.6], [7.4, -11.8], [13.8, -6.4], [14.6, -3.4], [13.7, 2.6]]) kucukMezar(S, P, a, b, u, g(a, b), r, { s: 0.9 }); lahitT(S, (x, y, h) => V(0.8 + x, 11.4 + y, h), 0, { L: 1.9, W: 0.8, H: 0.55, r: renk("#d8d4cb"), r0: r, dal: false });
    // Yolun başındaki kesik ayak biçimli taş
    { const c = P(8.3, -7.6), T = [[0.46, 0], [0.36, 0.72]], Y = S.b("mzEski"); for (let i = 0; i < 4; i++) { const f = (k, [q, h]) => { const t = 0.561 + Math.PI / 4 + (k * Math.PI) / 2; return [c[0] + q * 1.414 * Math.cos(t), c[1] + q * 1.414 * Math.sin(t), Z + 0.05 + h]; }; Y.dort(f(i, T[0]), f(i + 1, T[0]), f(i + 1, T[1]), f(i, T[1]), [0, 0, 0.45, 0, 0.45, 0.35, 0, 0.35], GRI); } S.kutu("mzEski", c, u, Z + 0.74, 0.74, 0.74, 0.05, GRI); }
    for (let i = 0; i < (S.cep ? 260 : 700); i++) { const a = -3.6 + r() * 12.4, b = -15.2 + r() * 9.9; ot(S.b("mzBitki"), [...P(a, b), g(a, b)], 0.1 + r() * 0.2, r, YES, 6); }
    // Gül fidanı
    { const c = P(-2.2, -5.2), h0 = g(-2.2, -5.2); for (let i = 0; i < 26; i++) { const t = r() * P2, q = r() * 0.7, h = 0.4 + r() * 1.2, e = [c[0] + q * Math.cos(t), c[1] + q * Math.sin(t), h0 + h]; cubuk(S, "mzBitki", [...c, h0], e, 0.008, renk("#5a5a34"), 3); ot(S.b("mzBitki"), [e[0], e[1], e[2] - 0.1], 0.24, r, YES, 7); if (i % 3 === 0) S.torna("mzBitki", e.slice(0, 2), [[0.01, e[2]], [0.05, e[2] + 0.03], [0.04, e[2] + 0.07], [0.005, e[2] + 0.08]], 6, renk("#d9707e")); } }
  }
  function arka() { // revakın gerisindeki alçak bahçe duvarı
    const F = Fy([15.6, YL[0]], [15.6, 12]); hat([15.8, YL[0]], [15.8, 12]); F.sek("mzEski", sekilN(dortN(-F.l / 2, F.l / 2, -1, 1.7)), -0.35, 0.35, renk("#e9e2d6")); F.kutu("mzDuz", 0, 1.7, -0.17, F.l, 0.12, 0.5, KOY); { const G = Fy([-3.9, 17.4], [15.6, 17.4]); void G; }
  }
  // Kapının iki yanında siyah sarı bantlı üçlü babalar, direk dibinde mavi boyalı lastik saksı, duvarın arkasında koyu ağaçlar
  function sokak() {
    const A2 = sokakK(S, 41); for (const b of [-13.2, -20.9]) { const L = [-1, 0, 1].map((i) => P(-6.35, b + i * 0.85)), z = g(-6.35, b) + 0.04; S.kutu("duz", P(-6.35, b), v, z - 0.05, 2.2, 0.16, 0.11, renk("#26282a")); for (const p of L) A2.baba(p, { H: 0.78, R: 0.045, tip: "serit", c: "#1f2122", c2: "#e3b51f", z: z + 0.05 }); }
    { const p = P(-6.5, 11.5), z = g(-6.5, 11.5) + 0.04; S.torna("duz", p, [[0.24, z + 0.02], [0.34, z], [0.38, z + 0.1], [0.35, z + 0.22], [0.24, z + 0.24], [0.2, z + 0.14]], 18, renk("#2f6f9e")); S.torna("duz", p, [[0.2, z + 0.1], [0.23, z + 0.32], [0.19, z + 0.32], [0.004, z + 0.29]], 14, renk("#e6e2d8")); for (let i = 0; i < 9; i++) { const a = i * 0.7; cubuk(S, "duz", [...p, z + 0.29], [p[0] + 0.13 * Math.cos(a), p[1] + 0.13 * Math.sin(a), z + 0.62 + (i % 3) * 0.08], 0.008, renk("#4d6b34"), 4); } }
    agacKoy(S, [["cinar", P(1.5, 15.2), 1.5, "ihlamur"], ["cinar", P(5.6, 18), 1.35, "ihlamur"], ["cinar", P(6.8, -9), 1.3, "ihlamur"], ["cinar", P(2.2, -13.4), 1.15, "badem"], ["cam", P(9, -20), 0.8, "karacam"]]);
  }
  function cadde() { // kaldırım taşı ve cadde döşemesi
    const n = 24, b0 = -30, b1 = 24, y = (a, b) => g(a, b) + 0.03; for (let i = 0; i < n; i++) { const p = b0 + ((b1 - b0) * i) / n, q = b0 + ((b1 - b0) * (i + 1)) / n, f = (a, b, h = 0) => [...P(a, b), y(a, b) + h]; S.b("nkKaldirim").dort(f(-11.6, q), f(-11.6, p), f(-5.35, p), f(-5.35, q), [q / 2, 0, p / 2, 0, p / 2, 3.1, q / 2, 3.1], kar(B, 0.8)); S.kutu("mzEski", P(-5.12, (p + q) / 2), v, y(-5.1, (p + q) / 2) - 0.3, (b1 - b0) / n + 0.01, 0.44, 0.4, GRI); S.b("mzEski").dort(f(-4.95, q, 0.09), f(-4.95, p, 0.09), f(-3.9, p, 0.09), f(-3.9, q, 0.09), [q / 2, 0, p / 2, 0, p / 2, 0.5, q / 2, 0.5], KOY); }
    // Cadde lambası ve ferforje kol
    { const c = P(-5.5, 11.5), h = g(-5.5, 11.5), D = renk("#8f9498"); S.torna("mzMermer", c, [[0.09, h], [0.09, h + 1.1], [0.055, h + 1.15], [0.05, h + 7.6]], 10, D); cubuk(S, "mzMermer", [...c, h + 7.55], [...P(-7.2, 11.5), h + 7.9], 0.04, D, 6); S.kutu("mzMermer", P(-7.4, 11.5), u, h + 7.85, 0.6, 0.22, 0.09, D); S.lambaNok?.push([...P(-7.4, 11.5), h + 7.8]); }
  }
}
nkCevre.hazirla = (S, o) => {
  const { P, ab, Z, cok } = o; o.yol0 = Z - 0.1;
  // Türbenin önünde park etmiş araba ve sıradan lamba durmasın
  if (S.serpistir) { const eski = S.serpistir, uzak = ([x, y]) => { const [a, b] = ab(x, y); return !(a > -14 && a < 17 && b > -26 && b < 21); }; S.serpistir = function (q) { const t = eski.call(this, q); for (const k of ["araba", "lamba"]) if (t[k]) t[k] = t[k].filter(uzak); return t; }; }
  const uz = (a, b) => Math.hypot(Math.max(0, -12 - a, a - 16), Math.max(0, -29 - b, b - 22)); 
  o.yer = (x, y, h) => { const [a, b] = ab(x, y), z = a < DW - 0.6 ? Z - 0.12 : Z - 0.02; return z + (h - z) * yum(0, 16, uz(a, b)); };
  o.sil = (b) => { const [x, y] = ab(...b.m); return Math.hypot(x, y) < 6 || (b.ek && x > -4 && x < 16 && Math.abs(y) < 22); };
  const kt = (a0, a1, b0, b1) => cok([[a0, b0], [a1, b0], [a1, b1], [a0, b1]]);
  o.alan.push(["cim", kt(-3.9, 15.4, -15.3, 20)], ["kaldirimZ", kt(-12.4, -4.4, -34, 28)], ["tasZ", kt(-4.4, KE, ...YL)], ["tasZ", kt(KA, KE, YL[0], 5.4)]);
  o.dolu.push(kt(DW - 0.6, DW + 0.1, -26.6, KP[0]), kt(DW - 0.6, DW + 0.1, KP[1], -A), kt(DW - 0.6, DW + 0.1, A, 20.6));
  o.agac.push(...[["cinar", 1.6, -9.8, 1.5], ["cinar", 14.4, -14.8, 0.7], ["servi", 13.4, 6.6, 0.9], ["cinar", 7.4, 9.6, 0.95], ["cinar", 1.2, 14.4, 0.95], ["cinar", 11.6, 14, 0.9], ["cinar", 10, -21.5, 0.85]].map(([t, a, b, k]) => [t, ...P(a, b), k]));
  o.cevreSerbest = (a, b) => {
    if (b > YL[0] + 0.3 && b < YL[1] - 0.35 && a > -6 && a < KE) { if (Math.abs(a - DW - 0.25) < 0.9) return Math.abs(b + 16.95) < 0.4; return true; } if (a > KA + 0.1 && a < KE - 0.2 && b > YL[0] && b < 5) return true;
    if (a > DW - 0.75 && a < DW + 0.8 && b > -27 && b < 21) return false; if (a > DW && a < 8 && b > -15.6 && b < -5) return !(a < 6.6 && b < -5.5); if (a > 15) return false; return undefined;
  };
};
