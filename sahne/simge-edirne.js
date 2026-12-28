// Edirne Üç Şerefeli Cami (II. Murad, 1437-1447) ve Eski Cami (1403-1414), şehir simgeleri: yakından 2,6 km'ye kadar dış görünüş.
// Dayanak: yer, yön ve oturum OpenStreetMap; kubbe sayıları, revak düzeni, pencere ve minare biçimleri Wikimedia Commons fotoğraflarından ("Üç Şerefeli Mosque" ve "Old Mosque, Edirne" kategorileri; adlar raporda).
// Üç Şerefeli: ana kubbe 24 m, güneybatı minaresi 67 m (Vikipedi). Öteki yükseklikler fotoğraf oranından tahmindir: harim 13,5, avlu 9,9 m; baklavalı minare 52, burmalı 37, çubuklu 36 m; Eski Cami duvarı 13,6 m, minareleri 49 ve 42 m.
// Kitabe yerleri düz bırakılır. Eksenler: (0,0) yapının ortası, x avludan kıbleye, y kuzeydoğuya.
import { simgeAg, CAMI, rk, kar, cok, dk, ofset } from "./simge-yap.js";
import { medreseTakim } from "./simge-medrese.js";

const PI = Math.PI, TAS = [0.86, 0.735, 0.565], TAS2 = [0.74, 0.64, 0.5], MER = [1.12, 1.12, 1.11], GOL = [0.6, 0.55, 0.48], KIR = [0.42, 0.16, 0.12], TUG = [0.54, 0.29, 0.2], BIR = [1, 1, 1], KUL = [0.62, 0.65, 0.7], PET = rk("#8a8880"), KOYU = rk("#2b2c2c"), KAPI = rk("#4a3627"), ALT = rk("#d9a02a"), DIP = -7;
const dizi = (n, f) => Array.from({ length: n }, (_, i) => f(i));

// İki yapının ortak ayrıntıları
function edirneTakim(yakin, sade) {
  const t = medreseTakim(yakin, sade), { S, K, D, yuz, uc, at, delikli, torna, kubbeli, orgu } = t;
  // Kırmızı ve beyaz taşları dönüşümlü kemer halkası
  const halka = (q, x, y, g, u, en, n, o, c = [KIR, MER]) => { const P = (i, e) => { const a = PI * (1 - i / n); return q(x + (g + e) * Math.cos(a), y + (u + e) * Math.sin(a), o); }; for (let i = 0; i < n; i++) yuz(S, P(i, 0), P(i + 1, 0), P(i + 1, en), P(i, en), c[i % 2]); };
  const kutucuk = (q, x0, x1, y0, y1, o, r) => yuz(S, q(x0, y0, o), q(x1, y0, o), q(x1, y1, o), q(x0, y1, o), r);
  // Alt pencere: demir parmaklıklı dikdörtgen, mermer söve, sivri alınlık, kırmızı taş çerçeve
  const altP = (x, y = 1.9, w = 1.45, h = 2.3) => [x, y, w, h, 0, KOYU, 0.3], ustP = (x, y, w = 1.15, h = 2.1) => [x, y, w, h, 1, PET, 0.5];
  const altS = (a, b, [x, y, w, h], c = KIR) => { if (sade) return; const q = at(a, b)[1], g = w / 2, W = g + 0.85, T = y + h + 2.35; for (const s of [-1, 1]) { kutucuk(q, x + s * (W - 0.13) - 0.13, x + s * (W - 0.13) + 0.13, y - 0.35, T, 0.06, c); if (yakin) kutucuk(q, x + s * (g + 0.14) - 0.14, x + s * (g + 0.14) + 0.14, y - 0.2, y + h, 0.07, MER); } kutucuk(q, x - W + 0.26, x + W - 0.26, T - 0.26, T, 0.06, c); if (!yakin) return; kutucuk(q, x - g - 0.28, x + g + 0.28, y + h, y + h + 0.26, 0.08, MER); halka(q, x, y + h + 0.42, g, g * 1.25, 0.26, 10, 0.07, [c, c]); };
  const ustS = (a, b, [x, y, w, h]) => { if (yakin) halka(at(a, b)[1], x, y + h - w / 2, w / 2, w / 2, 0.42, 7, 0.06); };
  const duvar = (a, b, H, alt, ust, r, ek = [], c) => { orgu(a, b, ...H, [...alt, ...ust, ...ek], r, { d: 0.17, sira: 0.72, boy: 1.7, ic: 0.5 }); alt.forEach((w) => altS(a, b, w, c)); ust.forEach((w) => ustS(a, b, w)); };
  // Üçgen yüzlü geçiş (n köşeden n köşeye, yarım adım dönük)
  const ucgenli = (m, r0, h0, r1, h1, n, r) => { const a = cok(m, r0, n), b = cok(m, r1, n, PI / n); a.forEach((p, i) => { const j = (i + 1) % n; uc(S, [...p, h0], [...a[j], h0], [...b[i], h1], r); uc(S, [...a[j], h0], [...b[j], h1], [...b[i], h1], kar(r, 0.93)); }); };
  // Minare kaidesi: çokgen, yüzlerinde kemerli sağır nişler
  const kaide = (m, r, h0, h1, n, tas = TAS) => { const p = cok(m, r, n, PI / n); t.yan(S, ofset(p, 0.15), DIP, h0, TAS2); t.kapak(S, ofset(p, 0.15), h0, TAS2); p.forEach((a, i) => { const b = p[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]); delikli(S, a, b, [h0, h1], sade ? [] : [[L / 2, h0 + 0.35, L * 0.68, h1 - h0 - 0.75, 2, null, 0]], tas, 0.18); if (!sade) { const q = at(a, b)[1]; yuz(S, q(0, h0, -0.18), q(L, h0, -0.18), q(L, h1, -0.18), q(0, h1, -0.18), kar(tas, 0.9)); } }); t.silme(S, p, h1, 0.22, 0.14, kar(tas, 1.05)); t.kapak(S, ofset(p, 0.14), h1 + 0.22, tas); };
  const kucuk = (x, y, h, r, H, kas, al = 0.7) => kubbeli([x, y], h, r, H, kas, { n: yakin ? 24 : 14, k: yakin ? 6 : 4, ek: 0.3, renk: TAS, al: yakin ? al : 0, alR: ALT });
  return { ...t, halka, kutucuk, altP, ustP, altS, ustS, duvar, ucgenli, kaide, kucuk };
}

export function ucSerefeli({ yakin, sade, sahne }) {
  const t = edirneTakim(yakin, sade), { S, K, D, yuz, yan, kapak, kutu, silme, sacak, at, delikli, kemerli, torna, kubbe, alem, kubbeli, minare, halka, kutucuk, altP, ustP, duvar, ucgenli, kaide, kucuk } = t, nk = yakin ? 1 : 0;
  const X0 = -37.8, XI = -28, XA = -10.2, XH = 2, X1 = 30.4, Y0 = -34.1, Y1 = 30.1, I0 = -23.5, I1 = 20.1, HC = 9.9, HH = 13.5, F = 0.45, O = [16.2, -2], XP = -14.4;
  yan(S, ofset(dk(X0, X1, Y0, Y1), 0.18), DIP, 0.3, TAS2); kapak(S, ofset(dk(X0, X1, Y0, Y1), 0.18), 0.3, TAS2);

  /* --- Dış duvarlar --- */
  // Mermer taçkapı: iki renkli kemer, içinde basık kemerli açık geçit
  const kapi = (a, b, x, H, w = 5) => { const q = at(a, b)[1], g = 1.55; for (const s of [-1, 1]) kutucuk(q, x + (s < 0 ? -w / 2 : g), x + (s < 0 ? -g : w / 2), 0.3, 5.1, 0.14, MER); { const n = 14, P = (i) => { const f = PI * (1 - i / n); return [x + (g + 0.55) * Math.cos(f), 5.1 + (g + 0.55) * Math.sin(f)]; }; for (let i = 0; i < n; i++) { const [u, y] = P(i), [v, z] = P(i + 1); yuz(S, q(u, y, 0.14), q(v, z, 0.14), q(v, H, 0.14), q(u, H, 0.14), MER); } for (const s of [-1, 1]) { const u = x + s * (g + 0.55), v = x + (s * w) / 2; kutucuk(q, Math.min(u, v), Math.max(u, v), 5.1, H, 0.14, MER); } } halka(q, x, 5.1, g, g, 0.55, sade ? 8 : 15, 0.14); kutucuk(q, x - w / 2 - 0.2, x + w / 2 + 0.2, H, H + 0.3, 0.3, MER); yuz(S, q(x - w / 2, H, 0.14), q(x - w / 2, 0.3, 0.14), q(x - w / 2, 0.3), q(x - w / 2, H), MER); yuz(S, q(x + w / 2, 0.3, 0.14), q(x + w / 2, H, 0.14), q(x + w / 2, H), q(x + w / 2, 0.3), MER);
    const c = q(x - g, 0, -0.9).slice(0, 2), d = q(x + g, 0, -0.9).slice(0, 2); delikli(S, c, d, [0.3, 7], [[g, F, 2.2, 3.7, 1, null, 0]], kar(MER, 0.85), 0.5); if (yakin) halka(at(c, d)[1], g, F + 2.6, 1.1, 1.1, 0.4, 9, 0.05); };
  const delik = (x) => [x, F, 3.1, 6.2, 1, null, 0];
  for (const e of [-1, 1]) { const Y = e < 0 ? Y0 : Y1, ab = (x0, x1) => (e < 0 ? [[x0, Y], [x1, Y]] : [[x1, Y], [x0, Y]]), X = (x0, x1) => (x) => (e < 0 ? x - x0 : x1 - x);
    { const [a, b] = ab(X0, XA), f = X(X0, XA); duvar(a, b, [0.3, HC], [-32.4, -26.6, -20.8].map((x) => altP(f(x), 1.9, 1.6, 2.4)), [-32, -26, -19.8].map((x) => ustP(f(x), 7, 1.35)), TAS, [delik(f(XP))]); kapi(a, b, f(XP), 8.7); }
    { const [a, b] = ab(XA, X1), f = X(XA, X1); duvar(a, b, [0.3, HH], [-6.6, 17.4, 24.4].map((x) => altP(f(x))), [-7.8, -4.6, 3.6, 9.4, 16.8, 23.6].map((x) => ustP(f(x), 7.9, 1.2)), TAS, [[f(9.5), 0.9, 1.7, 3.2, 1, rk("#2f4a3c"), 0.1]]); if (!sade) { const q = at(a, b)[1], x = f(9.5); for (const s of [-1, 1]) kutucuk(q, x + s * 1.35 - 0.2, x + s * 1.35 + 0.2, 0.5, 5.2, 0.08, MER); kutucuk(q, x - 1.55, x + 1.55, 5.2, 5.5, 0.08, KIR); } }
    // merdiven
    for (let i = 0; i < 7; i++) { const d = 3.4 - i * 0.42; kutu(S, e < 0 ? dk(XP - 5.6 + i * 0.25, XP + 5.6 - i * 0.25, Y0 - d, Y0) : dk(XP - 5.6 + i * 0.25, XP + 5.6 - i * 0.25, Y1, Y1 + d), DIP, F - (6 - i) * 0.2, TAS2); }
    // avlu yan revakının içteki duvarı, geçidin arka yüzü
    const Yi = Y - e * 1.45; e < 0 ? delikli(S, [XA, Yi], [XI, Yi], [F, HC], [[XA - XP, F, 2.4, 3.9, 1, null, 0], ...[-26, -20.5].map((x) => [XA - x, 1.8, 1.3, 2.2, 0, KOYU, 0.2])], GOL, 0.5) : delikli(S, [XI, Yi], [XA, Yi], [F, HC], [[XP - XI, F, 2.4, 3.9, 1, null, 0], ...[-26, -20.5].map((x) => [x - XI, 1.8, 1.3, 2.2, 0, KOYU, 0.2])], GOL, 0.5); }
  { const f = (y) => Y1 - y, L = [-29, -22.8, -16.4, -10, 6, 12.4, 18.8, 25]; duvar([X0, Y1], [X0, Y0], [0.3, HC], L.map((y) => altP(f(y), 1.9, 1.6, 2.4)), L.map((y) => ustP(f(y), 7, 1.35)), TAS, [delik(f(-2))]); kapi([X0, Y1], [X0, Y0], f(-2), 9.2, 5.6); delikli(S, [X0 + 1.45, Y0], [X0 + 1.45, Y1], [F, HC], [[-2 - Y0, F, 2.4, 3.9, 1, null, 0]], GOL, 0.5); for (let i = 0; i < 7; i++) kutu(S, dk(X0 - 3.4 + i * 0.42, X0, -7.6 + i * 0.25, 3.6 - i * 0.25), DIP, F - (6 - i) * 0.2, TAS2); }
  // Kıble cephesi: ortada iki yuvarlak payanda
  { const f = (y) => y - Y0, L = [-29.5, -22.5, -15.2, -5, 1, 11.4, 18.6, 25.6]; duvar([X1, Y0], [X1, Y1], [0.3, HH], [-29.5, -20.5, -13.4, -5, 1, 9.6, 16.8, 25.6].map((y) => altP(f(y))), L.map((y) => ustP(f(y), 7.9, 1.2)), TAS); for (const s of [-1, 1]) { const m = [X1, -2 + s * 7.6]; torna(S, m, [[1.5, DIP], [1.5, 1.2], [1.3, 1.4], [1.3, 9.4], [1.5, 9.6], [1.5, 9.9], [0.05, 12.6]], 16, TAS2, { sert: 1, a0: -PI / 2, a1: PI / 2, uk: 2 }); } }
  silme(S, dk(XA, X1, Y0, Y1), HH - 0.3, 0.3, 0.22, TAS); sacak(dk(XA, X1, Y0, Y1), HH, 0.4);

  /* --- Avlu: 7 + 3 + 3 + 9 kubbe --- */
  kapak(S, dk(X0 + 0.3, XH, Y0 + 0.3, Y1 - 0.3), F, kar(TAS2, 1.02));
  for (const p of [dk(X0, XI, Y0, Y1), dk(XI, XA, Y0, I0), dk(XI, XA, I1, Y1)]) { silme(S, p, HC - 0.25, 0.25, 0.16, TAS); sacak(p, HC, 0.26); }
  const iki = (a, b, H, n, w, h, en = 0.6) => { const [L, q] = at(a, b), g = L / n, w0 = g - w, P = dizi(n, (i) => [g * (i + 0.5), F + 0.02, w0, h, 2, null, 0]); kemerli(S, a, b, H, P, TAS, 0.75); if (!sade) for (const [x, , , ] of P) { const u = (w0 / 2) * 1.12; halka(q, x, F + 0.02 + h - u, w0 / 2, u, en, yakin ? 15 : 9, 0.05); } };
  iki([XI, I0], [XI, I1], [F, HC], 7, 0.75, 6.9); iki([XA, I0], [XI, I0], [F, HC], 3, 0.75, 6.9); iki([XI, I1], [XA, I1], [F, HC], 3, 0.75, 6.9);
  { const L = Y1 - Y0, g = (I1 - I0) / 5, P = dizi(5, (i) => [Y1 - I1 + g * (i + 0.5), F + 0.02, g - 1.2, 9.8, 2, null, 0]); kemerli(S, [XA, Y1], [XA, Y0], [F, HH], P, TAS, 0.95); if (!sade) for (const [x] of P) { const w = (g - 1.2) / 2; halka(at([XA, Y1], [XA, Y0])[1], x, F + 0.02 + 9.8 - w * 1.12, w, w * 1.12, 0.75, yakin ? 19 : 11, 0.05); } // son cemaat yeri
    delikli(S, [XH, Y1 - 1], [XH, Y0 + 1], [F, HH], [[L / 2 - 1, F, 2.6, 5, 1, KAPI, 0.25], ...[-24, -13, 9, 20].map((y) => altP(Y1 - 1 - y, 1.8))], GOL, 0.4); }
  for (let i = 0; i < 7; i++) kucuk(-4.3, Y0 + 4.6 + i * ((Y1 - Y0 - 9.2) / 6), HH + 0.15, 3.35, 2.4, i === 3 ? 1.3 : 0.7);
  for (let i = 0; i < 9; i++) { const kose = i === 0 || i === 8; kucuk(-32.9, kose ? (i ? 25.1 : -28.8) : I0 + (i - 0.5) * ((I1 - I0) / 7), HC + 0.15, kose ? 3.3 : 2.65, kose ? 2.3 : 1.95, kose ? 0.7 : 0.5); }
  for (let i = 0; i < 3; i++) for (const y of [-28.8, 25.1]) kucuk(XI + 3 + i * 5.9, y, HC + 0.15, 2.65, 1.95, 0.5);
  { const m = [-19, -2]; for (const [r, h] of [[2.3, 0.75], [1.9, 1.45]]) kutu(S, cok(m, r, 8), F, h, MER); torna(S, m, [[0.25, 1.4], [0.25, 2], [0.8, 2.2], [0.8, 2.35], [0.02, 2.36]], 10, MER); }

  /* --- Harim örtüsü: altıgen kasnakta 24 metrelik kubbe, yanlarda ikişer kubbe --- */
  { const R = 14.75, H1 = 18.1, p = cok(O, R, 6, PI / 6); p.forEach((a, i) => { const b = p[(i + 1) % 6]; delikli(S, a, b, [HH, H1], [[R / 2, HH + 1.5, 1.15, 2, 1, PET, 0.55]], TAS, 0.45); t.ustS(a, b, [R / 2, HH + 1.5, 1.15, 2]); });
    silme(S, p, H1 - 0.25, 0.25, 0.25, TAS); { const q = ofset(p, 0.4), n = 48, d = cok(O, 12.5, n, PI / 6), k = (f) => { const c = ((f % 6) + 6) % 6, i = Math.floor(c), u = c - i, A = q[i], B = q[(i + 1) % 6]; return [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u]; }; yan(K, q, H1, H1 + 0.2, [0.9, 0.9, 0.9]); for (let i = 0; i < n; i++) { const a = k(i / 8), b = k((i + 1) / 8); yuz(K, [...a, H1 + 0.2], [...b, H1 + 0.2], [...d[(i + 1) % n], H1 + 1.1], [...d[i], H1 + 1.1], BIR); } }
    kubbe(O, H1 + 1.05, 12.45, 7.6, yakin ? 72 : 48, 11); alem([...O], H1 + 8.6, 1.35, ALT, 8);
    // kasnak köşelerindeki eğik payandalar
    p.forEach((c) => { const l = Math.hypot(c[0] - O[0], c[1] - O[1]), u = [(c[0] - O[0]) / l, (c[1] - O[1]) / l], P = (r, v) => [O[0] + u[0] * r - u[1] * v, O[1] + u[1] * r + u[0] * v], g = 0.75, r1 = 15.3, r0 = 10.6, A = P(r1, -g), B = P(r1, g), C = P(r0, g), E = P(r0, -g); yuz(S, [...A, HH], [...B, HH], [...B, 18.3], [...A, 18.3], TAS); yuz(S, [...B, HH], [...C, HH], [...C, 22.5], [...B, 18.3], TAS); yuz(S, [...E, HH], [...A, HH], [...A, 18.3], [...E, 22.5], TAS); const [a, b, d, e] = [P(r1 + 0.15, -g - 0.15), P(r1 + 0.15, g + 0.15), P(r0, g + 0.15), P(r0, -g - 0.15)]; yuz(K, [...a, 18.35], [...b, 18.35], [...d, 22.6], [...e, 22.6], BIR); yan(K, [a, b, d, e], 18.1, 18.35, [0.9, 0.9, 0.9], [a, b, d, e]); }); }
  for (const s of [-1, 1]) { const y = O[1] + s * 22.6; for (const x of [9.5, 22.9]) { const w = 6.45, c = 2.4, p = [[x - w + c, y - w], [x + w - c, y - w], [x + w, y - w + c], [x + w, y + w - c], [x + w - c, y + w], [x - w + c, y + w], [x - w, y + w - c], [x - w, y - w + c]], h1 = 15.6; p.forEach((a, i) => { const b = p[(i + 1) % 8], L = Math.hypot(b[0] - a[0], b[1] - a[1]), dis = (i === (s < 0 ? 0 : 4)) || (i === 2 && x > 16); delikli(S, a, b, [HH, h1], dis ? [[L / 2, HH + 0.35, 0.95, 1.5, 1, PET, 0.55]] : [], TAS, 0.35); if (dis) t.ustS(a, b, [L / 2, HH + 0.35, 0.95, 1.5]); }); sacak(p, h1, 0.35); kubbeli([x, y], h1 + 0.1, 5.6, 4, 0.55, { n: yakin ? 36 : 22, k: 7, ek: 0.3, renk: TAS, kos: 16, al: 0.9, alR: ALT }); }
    // kubbeler arasındaki kademeli dolgular ve üçgen boşluktaki küçük kubbe
    for (const x of [5.4, 27]) { const p = dk(x - 2.3, x + 2.3, O[1] + s * 14 - 2, O[1] + s * 14 + 2); yan(S, p, HH, 14.9, TAS); sacak(p, 14.9, 0.25); } { const p = cok([O[0], O[1] + s * 16.4], 2.1, 8, PI / 8); yan(S, p, HH, 15.4, TAS); kucuk(O[0], O[1] + s * 16.4, 15.4, 1.5, 1.05, 0.5, 0.6); } }

  /* --- Dört ayrı minare --- */
  const saft = (m, h0, h1, r0, r1) => (h) => { const k = r0 + ((r1 - r0) * (h - h0)) / (h1 - h0); return (a) => [m[0] + k * Math.cos(a), m[1] + k * Math.sin(a), h]; };
  { // 1. güneybatı: üç şerefeli; gövdenin altı kırmızı taş zikzak
    const m = [-2, -36.3]; kaide(m, 3.15, 0.6, 4.7, 16); ucgenli(m, 2.95, 4.9, 2.45, 9.1, 16, TAS); torna(S, m, [[2.5, 9], [2.58, 9.1], [2.58, 9.4], [2.42, 9.5]], 24, KIR, { sert: 1, uk: 4 });
    const h0 = 9.5, h1 = 23.8, P = saft(m, h0, h1, 2.42, 2.28), n = sade ? 16 : 24, per = sade ? 1.8 : 0.93, A = per * 0.72, k = (y) => Math.max(h0, Math.min(h1, y)); for (let y = h0 - A; y < h1; y += per) for (const [d0, d1, c] of [[0, per * 0.34, KIR], [per * 0.34, per, TAS]]) for (let i = 0; i < n; i++) { const z = (i % 2) * A, w = A - z, y0 = k(y + d0 + z), y1 = k(y + d0 + w), y2 = k(y + d1 + w), y3 = k(y + d1 + z); if (y3 - y0 < 0.005 && y2 - y1 < 0.005) continue; const a = (i / n) * 2 * PI, b = ((i + 1) / n) * 2 * PI; yuz(S, P(y0)(a), P(y1)(b), P(y2)(b), P(y3)(a), c); }
    minare(m, h1, 2.27, [25.9, 35.5, 45.2], 53.8, 65.3, { r1: TAS, ak: MER, n: yakin ? 20 : 14, nk, cik: 0.9, dar: 0.013, kul: KUL }); }
  { // 2. kuzeydoğu: baklavalı, iki şerefeli
    const m = [-3.2, 32.2]; kaide(m, 2.55, 0.6, 3.4, 12); ucgenli(m, 2.35, 3.6, 1.9, 7.2, 12, TAS); const h0 = 7.2, h1 = 23.4, P = saft(m, h0, h1, 1.86, 1.76), n = sade ? 14 : 24, N = Math.round((h1 - h0) / (sade ? 0.9 : 0.55)), s = (h1 - h0) / N, a = (i) => (i / n) * 2 * PI, V = (i, j) => P(h0 + Math.max(0, Math.min(N, j)) * s)(a(i));
    for (let j = 0; j <= N; j++) for (let i = j % 2; i < n; i += 2) { const c = j % 2 ? TAS : KIR; if (j > 0) t.uc(S, V(i - 1, j), V(i, j - 1), V(i + 1, j), c); if (j < N) t.uc(S, V(i - 1, j), V(i + 1, j), V(i, j + 1), c); } torna(S, m, [[1.8, h1 - 0.03], [1.95, h1 + 0.1], [1.95, h1 + 0.3], [1.7, h1 + 0.4]], 20, KIR, { sert: 1, uk: 3 });
    minare(m, h1 + 0.3, 1.74, [26, 34], 41.8, 49.8, { r1: TAS, ak: MER, n: yakin ? 18 : 13, nk, cik: 0.85, dar: 0.014, kul: KUL }); }
  { // 3. batı köşesi: burmalı, tek şerefeli
    const m = [X0 + 0.2, Y0 - 0.2]; kaide(m, 1.95, 0.3, 4.6, 8); ucgenli(m, 1.8, 4.8, 1.42, 7, 8, TAS); const h0 = 7, h1 = 18.9, L = sade ? 8 : 12, dl = yakin ? 6 : 3, n = L * dl, K1 = sade ? 10 : yakin ? 30 : 18, don = 2.3 * PI, R = (i, k) => { const f = (i % dl) / dl, g = dl === 6 ? [1.17, 0.96, 1.05, 1.13, 1.18, 1.2][i % dl] : [1.18, 0.98, 1.12][i % dl], h = h0 + ((h1 - h0) * k) / K1, uçta = Math.min(1, Math.min(k, K1 - k) / 1.5), r = 1.36 * (1 + (g - 1.08) * uçta), a = ((Math.floor(i / dl) + f) / L) * 2 * PI + (don * k) / K1; return [m[0] + r * Math.cos(a), m[1] + r * Math.sin(a), h]; };
    for (let k = 0; k < K1; k++) for (let i = 0; i < n; i++) yuz(S, R(i, k), R(i + 1, k), R(i + 1, k + 1), R(i, k + 1), i % dl === 0 ? KIR : kar(TAS, 0.97)); torna(S, m, [[1.42, h1 - 0.05], [1.55, h1 + 0.1], [1.55, h1 + 0.35], [1.4, h1 + 0.45]], 18, TAS, { sert: 1, uk: 3 });
    minare(m, h1 + 0.3, 1.38, [21.7], 28.4, 35, { r1: TAS, ak: MER, n: yakin ? 16 : 12, nk, cik: 0.85, dar: 0.008, kul: KUL }); }
  { // 4. kuzey köşesi: çubuklu, tek şerefeli
    const m = [X0 + 0.2, Y1 + 0.2]; kaide(m, 1.95, 0.3, 4.4, 8); ucgenli(m, 1.8, 4.6, 1.32, 6.8, 8, TAS); const n = sade ? 10 : 16, d = yakin ? 4 : 2; const hal = (R) => dizi(n * d, (i) => { const a = (i / (n * d)) * 2 * PI, r = R * (d === 4 ? [0.93, 1.02, 1.05, 1.02][i % 4] : [0.95, 1.05][i % 2]); return [m[0] + r * Math.cos(a), m[1] + r * Math.sin(a)]; }); yan(S, hal(1.3), 6.7, 19, kar(TAS, 1.06), hal(1.22)); torna(S, m, [[1.25, 18.95], [1.42, 19.1], [1.42, 19.3], [1.25, 19.4]], 16, TAS, { sert: 1, uk: 3 });
    minare(m, 19.2, 1.24, [21.6], 27.8, 34.2, { r1: kar(TAS, 1.04), ak: MER, n: yakin ? 16 : 12, nk, cik: 0.85, dar: 0.008, kul: KUL }); }
  return simgeAg(t, sahne, ...CAMI);
}

export function eskiCami({ yakin, sade, sahne }) {
  const t = edirneTakim(yakin, sade), { S, K, D, yuz, uc, yan, kapak, kutu, silme, sacak, at, delikli, torna, kubbe, alem, minare, kutucuk, altP, ustP, duvar, kucuk } = t, nk = yakin ? 1 : 0;
  const X0 = -30.1, XH = -19.6, X1 = 30.1, Y0 = -25.2, Y1 = 25.2, HH = 13.6, HP = 12.8, F = 0.3, KT = [0.76, 0.67, 0.55], TK = [0.43, 0.23, 0.18];
  yan(S, ofset(dk(X0, X1, Y0, Y1), 0.15), DIP, F, TAS2); kapak(S, ofset(dk(X0, X1, Y0, Y1), 0.15), F, TAS2);

  /* --- Harim duvarları --- */
  const ust = (x) => ustP(x, 7.8, 1.25, 2.3), alt = (x) => altP(x, 1.6, 1.3, 2.1);
  for (const e of [-1, 1]) { const [a, b, f] = e < 0 ? [[XH, Y0], [X1, Y0], (x) => x - XH] : [[X1, Y1], [XH, Y1], (x) => X1 - x], kx = -12; duvar(a, b, [F, HH], [-1.5, 5.2, 14.6, 21.6].map((x) => alt(f(x))), [-11.6, -4.6, 5.4, 12, 20, 26].map((x) => ust(f(x))), KT, [[f(kx), F, 1.9, 3.1, 1, KAPI, 0.12]], KIR);
    const q = at(a, b)[1], x = f(kx); if (e > 0) { // kapı üstündeki kurşun saçak
      const h = 5.1, P = [q(x - 3.6, h, 2.3), q(x + 3.6, h, 2.3), q(x + 2.6, h + 1.3), q(x - 2.6, h + 1.3)]; yuz(K, ...P, [0.62, 0.62, 0.62]); uc(K, P[1], q(x + 3.6, h), P[2], [0.6, 0.6, 0.6]); uc(K, q(x - 3.6, h), P[0], P[3], [0.6, 0.6, 0.6]); yuz(D, P[1], P[0], q(x - 3.6, h), q(x + 3.6, h), [0.2, 0.15, 0.11]); }
    else if (!sade) { for (const s of [-1, 1]) kutucuk(q, x + s * 1.6 - 0.25, x + s * 1.6 + 0.25, F, 5.6, 0.08, KIR); kutucuk(q, x - 1.85, x + 1.85, 5.6, 6, 0.08, MER); for (const d of [-1.2, 0, 1.2]) uc(S, q(x + d - 0.45, 6, 0.08), q(x + d + 0.45, 6, 0.08), q(x + d, d ? 6.7 : 7.1, 0.08), KIR); } }
  duvar([X1, Y0], [X1, Y1], [F, HH], [-20.5, -12, -4, 4, 12, 20.5].map((y) => alt(y - Y0)), [-20.5, -12, -4, 4, 12, 20.5].map((y) => ust(y - Y0)), KT, [], KIR);
  yan(S, dk(XH, X1, Y0, Y1), HP - 0.2, HP - 0.19, KT); silme(S, dk(XH, X1, Y0, Y1), HH - 0.35, 0.35, 0.25, KT); sacak(dk(XH, X1, Y0, Y1), HH, 0.4);

  /* --- Son cemaat yeri: taş ve tuğla sıraları, tuğla kemerler --- */
  // Duvar, kemerin iki yanında kesilen sıralar halinde örülür: üst üste binen yüzey olmaz
  const sirali = (a, b, hk, H, L, ic, e = 0.75) => { const [B, q] = at(a, b), n = sade ? 8 : 17, X = (g, u, y) => (y >= hk + u ? 0 : g * Math.sqrt(1 - ((y - hk) / u) ** 2)); let x0 = 0; for (const [x, g] of L) { yuz(S, q(x0, F), q(x - g, F), q(x - g, hk), q(x0, hk), KT); yuz(S, q(x - g, F), q(x - g, F, -ic), q(x - g, hk, -ic), q(x - g, hk), kar(KT, 0.85)); yuz(S, q(x + g, F, -ic), q(x + g, F), q(x + g, hk), q(x + g, hk, -ic), kar(KT, 0.85)); x0 = x + g; } yuz(S, q(x0, F), q(B, F), q(B, hk), q(x0, hk), KT);
    for (let j = 0; j < n; j++) { const y0 = hk + ((H - hk) * j) / n, y1 = hk + ((H - hk) * (j + 1)) / n, c = sade ? kar(KT, 0.88) : j % 2 ? KT : TK; let s0 = 0, s1 = 0; for (const [x, g] of [...L, [B, 0]]) { const u = g * 1.13, son = !g, o0 = son ? 0 : X(g + e, u + e, y0), o1 = son ? 0 : X(g + e, u + e, y1), i0 = son ? 0 : X(g, u, y0), i1 = son ? 0 : X(g, u, y1); yuz(S, q(s0, y0), q(x - o0, y0), q(x - o1, y1), q(s1, y1), c); if (o0 > 0) { yuz(S, q(x - o0, y0), q(x - i0, y0), q(x - i1, y1), q(x - o1, y1), TUG); yuz(S, q(x + i0, y0), q(x + o0, y0), q(x + o1, y1), q(x + i1, y1), TUG); } if (i0 > 0) { yuz(S, q(x - i0, y0), q(x - i0, y0, -ic), q(x - i1, y1, -ic), q(x - i1, y1), kar(TUG, 0.8)); yuz(S, q(x + i0, y0, -ic), q(x + i0, y0), q(x + i1, y1), q(x + i1, y1, -ic), kar(TUG, 0.8)); } s0 = x + o0; s1 = x + o1; } } };
  const g5 = (Y1 - Y0) / 5; sirali([X0, Y1], [X0, Y0], 6.5, HP, dizi(5, (i) => [g5 * (i + 0.5), 3.5]), 1.5); sirali([X0, Y0], [XH, Y0], 6.5, HP, [[4.9, 3.3]], 1.5); sirali([XH, Y1], [X0, Y1], 6.5, HP, [[XH - X0 - 4.9, 3.3]], 1.5);
  delikli(S, [XH + 0.02, Y1], [XH + 0.02, Y0], [F, HP], [[25.2, F, 2.6, 4.6, 1, KAPI, 0.2], ...[-17, -8.6, 8.6, 17].map((y) => alt(Y1 - y))], kar(KT, 0.84), 0.4); kapak(D, dk(X0 + 1, XH, Y0 + 1, Y1 - 1).reverse(), HP - 0.4, [0.42, 0.37, 0.31]); // tavan
  { const p = dk(X0, XH, Y0, Y1); silme(S, p, HP - 0.25, 0.25, 0.22, KT); sacak(p, HP, 0.35); for (let i = 0; i < 5; i++) kucuk(-24.9, Y0 + g5 * (i + 0.5), HP + 0.15, 4.35, i === 2 ? 3.5 : 2.5, i === 2 ? 0.9 : 0.25, 0.8); }
  { // öndeki taş kapı ve sundurma
    const x = X0 - 1.9, a = [x, 2.7], b = [x, -2.7]; delikli(S, a, b, [DIP, 5.4], [[2.7, F - 0.3, 2.1, 3.7, 1, null, 0]], KT, 1.2); for (const [u, v] of [[[x, -2.7], [X0, -2.7]], [[X0, 2.7], [x, 2.7]]]) yuz(S, [...u, DIP], [...v, DIP], [...v, 5.4], [...u, 5.4], KT); kapak(S, dk(x, X0, -2.7, 2.7), 5.4, KT); const p = dk(x, x + 1, -1.5, 1.5); kutu(S, p, 5.4, 6.4, KT);
    const y0 = 3, y1 = 23, s = [0.5, 0.5, 0.52]; yuz(K, [X0 - 5.6, y1, 3.1], [X0 - 5.6, y0, 3.1], [X0 - 0.1, y0, 5], [X0 - 0.1, y1, 5], s); yuz(D, [X0 - 5.6, y0, 3.08], [X0 - 5.6, y1, 3.08], [X0 - 0.1, y1, 4.9], [X0 - 0.1, y0, 4.9], [0.2, 0.15, 0.11]); if (!sade) for (let i = 0; i < 6; i++) torna(D, [X0 - 5.4, y0 + 0.2 + i * 3.92], [[0.09, DIP], [0.09, 3.1]], 5, [0.16, 0.12, 0.1]); }

  /* --- Dokuz kubbe: dış yüzleri taş, iç yüzleri tuğla kasnaklar; girişteki orta kubbede aydınlık feneri --- */
  for (const x of [-11.4, 5.1, 21.6]) for (const y of [-16.4, 0, 16.4]) { const orta = !y, r = 7.35, n = sade ? 12 : 24, h0 = HH + 0.1, h1 = orta ? 17.9 : 16.8, p = cok([x, y], r + 0.25, n, PI / n); if (orta) { const k = dk(x - 7.9, x + 7.9, -7.9, 7.9); yan(S, k, HH, 14.9, TUG); sacak(k, 14.9, 0.2); }
    p.forEach((a, i) => { const b = p[(i + 1) % n], o = [(a[0] + b[0]) / 2 - x, (a[1] + b[1]) / 2 - y], tas = !orta && (o[1] * y > r * 7 || (x > 20 && o[0] > r * 0.45)), L = Math.hypot(b[0] - a[0], b[1] - a[1]), pn = !sade && i % 6 === 5 % 6 && (tas || orta); delikli(S, a, b, [h0, h1], pn ? [[L / 2, h1 - 2.35, 0.85, 1.5, 1, PET, 0.55]] : [], tas ? KT : TUG, 0.3); }); silme(S, p, h1 - 0.15, 0.15, 0.12, TUG);
    const q = ofset(p, 0.35); yan(K, q, h1, h1 + 0.18, [0.9, 0.9, 0.9]); kapak(K, q, h1 + 0.18, BIR); kubbe([x, y], h1 + 0.18, r + 0.2, 4.15, yakin ? 40 : 26, 8);
    if (orta && x < 0) { const m = [x, y], h = h1 + 4.05, k = cok(m, 1.45, 8, PI / 8); yan(D, k, h - 0.3, h + 0.5, rk("#8a5b3a")); k.forEach((a, i) => { const b = k[(i + 1) % 8], L = Math.hypot(b[0] - a[0], b[1] - a[1]); delikli(D, a, b, [h + 0.5, h + 2.9], [[L / 2, h + 0.7, L * 0.62, 1.9, 1, rk("#39444c"), 0.6]], rk("#8a5b3a"), 0.12); }); torna(K, m, [[1.85, h + 2.85], [1.85, h + 3], [1.35, h + 3.6], [0.55, h + 4.2], [0.05, h + 5.3]], 16, KUL, { uk: 4 }); alem(m, h + 5.2, 0.5, ALT); } else alem([x, y], h1 + 4.25, 0.95, ALT); }

  /* --- Minareler --- */
  const kare = (m, g, h0, h1, h2, r) => { const k = dk(m[0] - g, m[0] + g, m[1] - g, m[1] + g), s = cok(m, r, 8, PI / 8); yan(S, k, h0, h1, KT); for (let i = 0; i < 4; i++) { const A = k[i], B = k[(i + 1) % 4], s0 = s[(i * 2 + 5) % 8], s1 = s[(i * 2 + 6) % 8], s2 = s[(i * 2 + 7) % 8]; yuz(S, [...A, h1], [...B, h1], [...s1, h2], [...s0, h2], KT); uc(S, [...B, h1], [...s2, h2], [...s1, h2], kar(KT, 0.93)); } };
  { const m = [-17.7, 23.1]; kare(m, 2, HH - 0.2, 16.6, 20.4, 1.5); torna(S, m, [[1.45, 20.35], [1.55, 20.5], [1.55, 20.75], [1.42, 20.85]], 18, TK, { sert: 1, uk: 3 }); minare(m, 20.8, 1.42, [27.4], 34.2, 41.6, { r1: KT, ak: MER, n: yakin ? 18 : 12, nk, cik: 0.95, dar: 0.006, kul: KUL }); }
  { const m = [-17.4, -27], g = 2.75, p = dk(m[0] - g, m[0] + g, m[1] - g, Y0 + 0.1); yan(S, ofset(p, 0.15), DIP, F, TAS2); if (!sade) { delikli(S, p[0], p[1], [F, 9.4], [[g, F + 0.6, 2.6, 3.1, 2, null, 0]], KT, 0.4); delikli(S, [p[0][0], p[0][1] + 0.4], [p[1][0], p[1][1] + 0.4], [F, 5], [], kar(KT, 0.88)); for (const i of [1, 3]) yuz(S, [...p[i], F], [...p[(i + 1) % 4], F], [...p[(i + 1) % 4], 9.4], [...p[i], 9.4], KT); for (const x of [-1, 1]) torna(S, [m[0] + x * g, m[1] - g], [[0.35, F], [0.35, 7.6], [0.45, 7.7], [0.45, 7.95], [0.02, 8.9]], 10, KT); } else yan(S, p, F, 9.4, KT); kare(m, g, 9.35, 9.6, 14.6, 1.95); for (const y of [14.7, 16.2]) torna(S, m, [[1.88, y], [1.96, y + 0.06], [1.96, y + 0.3], [1.86, y + 0.36]], 20, TK, { sert: 1, uk: 3 }); minare(m, 14.5, 1.88, [25.8, 34.4], 40.8, 49.2, { r1: KT, ak: MER, n: yakin ? 20 : 13, nk, cik: 1, dar: 0.01, kul: KUL }); }
  return simgeAg(t, sahne, ...CAMI);
}
