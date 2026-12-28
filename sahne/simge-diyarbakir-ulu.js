// Diyarbakır Ulu Camii (1091-1092 onarımı ve sonrası), şehir simgesi: 270 m ile 2,6 km arasından görünen dış görünüş ve avlu.
// Dayanak: yer, yön, oturum, avlu ve iki şadırvanın yeri OpenStreetMap; cepheler, çatı düzeni ve minare Wikimedia Commons fotoğraflarından ("Diyarbakır Ulu Camii Courtyard in 2024 7141/7143",
// "Diyarbakır Ulu Camii General view from NE 047", "Great Mosque, Diyarbakir", "Diyarbakır Ulu Cami Minare"). Yükseklikler ve minarenin yeri fotoğraflardan orantıyla bulunan tahminlerdir.
// Eksenler: (0,0) harimin ortasındaki yüksek sahnın avlu yüzü, x doğuya, y avluya (kuzey).
import { takim, simgeAg, CAMI, rk, kar, cok, dk, ofset } from "./simge-yap.js";

const BAZ = [0.31, 0.305, 0.31], BAZ2 = [0.25, 0.247, 0.253], KIREC = [1.02, 0.93, 0.79], KR2 = [0.86, 0.78, 0.67], SUT = [1.08, 1.0, 0.9], KUR = [0.82, 0.84, 0.86], BIR = [1, 1, 1], KAFES = rk("#c4bfb2"), DEM = rk("#33353a"), GOLGE = rk("#1c1b1a"), MER = rk("#d8d2c6"), BEYAZ = [1.24, 1.24, 1.22];
const DIP = -6, YG = -20, HH = 6.9, HM = 10.6, GX = 5.6, HT = 11.3, HG = 14.9;

export function diyarbakirUluSimge({ yakin, sade, sahne, zemin }) {
  const t = takim(sade), { S, K, D, yuz, uc, yan, kapak, kutu, silme, sacak, at, delikli, kusak, kemerli, torna, alem } = t, dizi = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  // Beşik çatı: m(u, v) yerleşimi (dönme), mahya u boyunca; sc saçak taşması
  const besik = (m, u0, u1, v0, v1, h, hm, sc = 0.6) => { const o = (v0 + v1) / 2, e = (hm - h) / (o - v0), P = (u, v, y) => [...m(u, v), y], a = h - sc * e, [x0, x1, y0, y1] = [u0 - sc, u1 + sc, v0 - sc, v1 + sc]; yuz(K, P(x0, y0, a), P(x1, y0, a), P(x1, o, hm), P(x0, o, hm), BIR); yuz(K, P(x1, y1, a), P(x0, y1, a), P(x0, o, hm), P(x1, o, hm), BIR); for (const [p, q] of [[P(x0, y0, a), P(x1, y0, a)], [P(x1, y1, a), P(x0, y1, a)], [P(x1, y0, a), P(x1, o, hm)], [P(x1, o, hm), P(x1, y1, a)], [P(x0, y1, a), P(x0, o, hm)], [P(x0, o, hm), P(x0, y0, a)]]) yuz(K, [...p.slice(0, 2), p[2] - 0.22], [...q.slice(0, 2), q[2] - 0.22], q, p, KUR); yuz(D, P(x1, y0, a - 0.2), P(x0, y0, a - 0.2), P(x0, v0, h - 0.2), P(x1, v0, h - 0.2), rk("#4a4038")); yuz(D, P(x0, y1, a - 0.2), P(x1, y1, a - 0.2), P(x1, v1, h - 0.2), P(x0, v1, h - 0.2), rk("#4a4038")); };
  const duz = (u, v) => [u, v], dik = (u, v) => [-v, u], kirma = (p, h, y, ic) => { const q = ofset(p, 0.6); yan(K, q, h, h + 0.2, KUR); yan(K, q, h + 0.2, h + y, BIR, ofset(p, -ic)); kapak(K, ofset(p, -ic), h + y, BIR); };
  const serit = (a, b, y, h, r, cik = 0.04) => { const [L, q] = at(a, b); yuz(S, q(0, y, cik), q(L, y, cik), q(L, y + h, cik), q(0, y + h, cik), r); };

  /* --- Harim: iki yanda uzun kanat, ortada yüksek mihrap sahnı --- */
  for (const [x0, x1] of [[-40.6, -GX], [GX, 42]]) {
    const L = x1 - x0, bt = 32 - GX, n = 8, s = bt / n, xb = (i) => (x0 < 0 ? -32 : GX) + s * (i + 0.5), a = [x1, 0], b = [x0, 0]; yan(S, dk(x0, x1, YG, 0), DIP, 0, BAZ2);
    const L0 = dizi(n, (i) => xb(i)).flatMap((x, i) => [[x1 - x, 0.35, 1.75, 2.5, 0, DEM, 0.35], [x1 - x, 3.35, 2.1, 1.45, 1, DEM, 0.5]]); delikli(S, a, b, [0, HH], L0, BAZ, 0.4); if (yakin) for (const w of L0) if (w[4]) kusak(S, a, b, w, 0.32, 0.06, BAZ2); serit(a, b, 5.5, 0.42, KR2);
    const m = Math.round(L / 3.9); delikli(S, [x0, YG], [x1, YG], [0, HH], dizi(m, (i) => [((i + 0.5) * L) / m, 2.6, 1.6, 2.7, 1, KAFES, 0.5]), BAZ, 0.35);
    const o = YG / -2, ucg = [[0, 0], [-YG, 0], [-YG, HH], [o, HM], [0, HH]]; x0 < 0 ? delikli(S, [x0, 0], [x0, YG], ucg, [[4, 2.6, 1.5, 2.4, 1, KAFES, 0.4], [16, 2.6, 1.5, 2.4, 1, KAFES, 0.4]], BAZ, 0.35) : delikli(S, [x1, YG], [x1, 0], ucg, [[4, 2.6, 1.5, 2.4, 1, KAFES, 0.4], [16, 2.6, 1.5, 2.4, 1, KAFES, 0.4]], BAZ, 0.35);
    besik(duz, x0 < 0 ? x0 : GX - 0.4, x0 < 0 ? -GX + 0.4 : x1, YG, 0, HH + 0.1, HM);
  }
  { const y0 = YG - 0.9, y1 = 0.5, W = 2 * GX, U = [[0, 0], [W, 0], [W, HT], [GX, HG], [0, HT]]; yan(S, dk(-GX, GX, y0, y1), DIP, 0, BAZ2);
    const ust = [[GX - 2.6, 7.7, 1.25, 2.7, 1, KAFES, 0.55], [GX, 7.7, 1.25, 2.7, 1, KAFES, 0.55], [GX + 2.6, 7.7, 1.25, 2.7, 1, KAFES, 0.55], [GX - 1.35, 11.6, 0.75, 1.35, 1, KAFES, 0.45], [GX, 11.6, 0.8, 2.1, 1, KAFES, 0.45], [GX + 1.35, 11.6, 0.75, 1.35, 1, KAFES, 0.45]];
    delikli(S, [GX, y1], [-GX, y1], U, [...ust, [GX, 0.35, 2.2, 3.4, 1, DEM, 0.4], ...[2, W - 2].flatMap((x) => [[x, 0.35, 1.6, 2.4, 0, DEM, 0.35], [x, 3.35, 1.9, 1.4, 1, DEM, 0.45]])], BAZ, 0.4); delikli(S, [-GX, y0], [GX, y0], U, [...ust, [2.4, 2.6, 1.5, 2.6, 1, KAFES, 0.45], [W - 2.4, 2.6, 1.5, 2.6, 1, KAFES, 0.45]], BAZ, 0.4);
    for (const e of [1, -1]) { const a = [e * GX, e > 0 ? y0 : y1], b = [e * GX, e > 0 ? y1 : y0], L = y1 - y0; delikli(S, a, b, [0, HT], [[3.4, 8.3, 1.7, 2.3, 1, KAFES, 0.5], [L - 3.4, 8.3, 1.7, 2.3, 1, KAFES, 0.5]], BAZ, 0.35); }
    serit([GX, y1], [-GX, y1], 6.9, 0.35, KR2); besik(dik, y0, y1, -GX, GX, HT + 0.08, HG + 0.12, 0.45); }

  /* --- İki katlı doğu ve batı avlu cepheleri: devşirme sütunlar, kabartma kuşaklar --- */
  const katli = (a, b, n, r, sutun, bezeme) => { const [L, q] = at(a, b), s = L / n, N = yakin ? 8 : 6;
    delikli(S, a, b, [0, 9.6], dizi(n, (i) => [s * (i + 0.5), 0.1, 2.05, 3.75, 2, GOLGE, 0.28]).concat(dizi(n, (i) => [s * (i + 0.5), 6.1, 1.35, 1.95, 0, DEM, 0.45])), r, 0.7);
    if (yakin) dizi(n, (i) => kusak(S, a, b, [s * (i + 0.5), 0.1, 2.05, 3.75, 2], 0.25, 0.08, kar(r, 1.12)));
    for (const [y, h, c, k] of [[4.25, 0.36, 0.1, bezeme], [4.9, 0.32, 0.14, bezeme], [5.22, 0.26, 0.42, bezeme], [8.95, 0.65, 0.3, bezeme]]) { const p = [q(0, 0, c), q(L, 0, c), q(L, 0, -0.05), q(0, 0, -0.05)].map((x) => x.slice(0, 2)); yan(S, p, y, y + h, k); kapak(S, p, y + h, k); if (c > 0.2) yuz(S, q(0, y, -0.05), q(L, y, -0.05), q(L, y, c), q(0, y, c), kar(k, 0.7)); }
    for (let i = 0; i <= n; i++) { const m = q(Math.min(L - 0.3, Math.max(0.3, s * i)), 0, 0.36), z = m.slice(0, 2), kp = (g, y0, y1, k) => kutu(S, [q(s * i - g, 0, 0), q(s * i + g, 0, 0), q(s * i + g, 0, 0.36 + g), q(s * i - g, 0, 0.36 + g)].map((x) => x.slice(0, 2)), y0, y1, k); if (sade) continue;
      torna(S, z, [[0.27, 0], [0.24, 3.4]], N, sutun, { uk: 1 }); torna(S, z, [[0.24, 3.4], [0.42, 4]], N, bezeme, { uk: 1 }); kp(0.36, 4, 5.3, bezeme); torna(S, z, [[0.24, 5.5], [0.22, 8.2]], N, sutun, { uk: 1 }); torna(S, z, [[0.22, 8.2], [0.38, 8.75]], N, bezeme, { uk: 1 }); kp(0.33, 8.75, 9.6, bezeme); } };
  const blok = (p, h, r, atla = []) => { yan(S, p, DIP, 0, BAZ2); p.forEach((a, i) => { if (!atla.includes(i)) { const b = p[(i + 1) % p.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 4.5)); delikli(S, a, b, [0, h], L < 4 ? [] : dizi(n, (k) => [((k + 0.5) * L) / n, h > 8 ? 5.8 : 2.4, 1.1, 1.7, 0, DEM, 0.4]), r, 0.3); } }); };
  { const E = [[32, 0], [42, 0], [46.8, 0], [46.8, 30.4], [32, 30.4]]; blok(E, 9.6, BAZ, [4]); katli([32, 28.5], [32, 0], 10, BAZ, SUT, KIREC); yuz(S, [32, 30.4, 0], [32, 28.5, 0], [32, 28.5, 9.6], [32, 30.4, 9.6], BAZ); kirma(E, 9.55, 1.7, 4.5); }
  { const Wp = [[-41, 0], [-32, 0], [-27.3, 28.5], [-36.4, 28.5]]; blok(Wp, 9.6, BAZ, [1]); katli([-32, 0], [-27.3, 28.5], 9, KR2, SUT, KIREC); kirma(Wp, 9.55, 1.5, 3.4); }

  /* --- Kuzey kanadı: batıda çizgili duvarlı Şâfiîler bölümü, doğuda sütunlu revak, arkada Mesudiye Medresesi --- */
  { const a = [-27.3, 28.5], b = [1.5, 28.5], L = 28.8, n = 8, s = L / n, w = dizi(n, (i) => i).flatMap((i) => i === 3 ? [[s * 3.5, 0, 1.6, 2.6, 0, rk("#5a3626"), 0.3]] : [[s * (i + 0.5), 0.5, 1.45, 2.2, 0, DEM, 0.35], [s * (i + 0.5), 3.1, 1.75, 1.35, 2, DEM, 0.5]]), H = 6.2; // avluya (güneye) bakar
    delikli(S, a, b, [0, H], w, BAZ, 0.4); if (yakin) for (const k of w) if (k[4]) kusak(S, a, b, k, 0.3, 0.06, BAZ2); for (const [y, h] of [[4.75, 0.42], [5.4, 0.42]]) serit(a, b, y, h, KIREC);
    const q = [[-27.3, 28.5], [1.5, 28.5], [2.8, 38.2], [-33.5, 38.2]]; yan(S, q, DIP, 0, BAZ2); delikli(S, [2.8, 38.2], [-33.5, 38.2], [0, H], [], BAZ); yuz(S, [1.5, 28.5, 0], [2.8, 38.2, 0], [2.8, 38.2, H], [1.5, 28.5, H], BAZ); yuz(S, [-33.5, 38.2, 0], [-27.3, 28.5, 0], [-27.3, 28.5, H], [-33.5, 38.2, H], BAZ); kirma(q, H, 1.3, 3.2);
    // Kuzeybatıdaki avlulu bölüm: yalnız OpenStreetMap dış çizgisi ve iç avlusu
    const N = [[2.8, 38.2], [-3.1, 38.3], [-4.1, 53.8], [-9.7, 61.2], [-29, 60.4], [-29.5, 53.9], [-32, 52.2], [-34.4, 41.8], [-33.5, 38.2]].slice(1), ic = [[-21.6, 47.5], [-8.6, 47.5], [-8.6, 55.2], [-21.6, 55.2]]; blok(N, 5.4, BAZ); kapak(S, N, 5.4, BAZ2, [ic.slice().reverse()]); yan(S, ic.slice().reverse(), 0, 5.4, BAZ); kapak(S, ic, 0.05, BAZ2);
  }
  { const a = [1.5, 28.5], b = [32, 28.5], L = 30.5, n = 9, s = L / n, H = 6.2, w = dizi(n, (i) => [s * (i + 0.5), 0.02, s - 0.75, 4.5, 2, null, 0]); kemerli(S, a, b, [0, H], w, KIREC, 0.6); if (yakin) for (const k of w) kusak(S, a, b, k, 0.32, 0.06, KR2); serit(a, b, 5.35, 0.4, BAZ);
    if (!sade) for (let i = 1; i < n; i++) { torna(S, [1.5 + s * i, 28.42], [[0.3, 0], [0.27, 2.5], [0.46, 3]], yakin ? 8 : 6, SUT, { uk: 1 }); }
    yuz(S, [1.5, 33, 0], [35.5, 33, 0], [35.5, 33, H], [1.5, 33, H], BAZ2); sacak(dk(1.5, 32, 28.5, 33), H, 0.45); yan(S, dk(1.5, 32, 28.5, 33), DIP, 0, BAZ2);
    const M = [[3, 33], [35.5, 33], [35.2, 49.6], [2.6, 49.6]], ic = [[16.8, 36], [25.2, 36], [25.2, 43.4], [16.8, 43.4]], h = 8.8; blok(M, h, BAZ, []); kapak(S, M, h, kar(BAZ, 1.15), [ic.slice().reverse()]); yan(S, ic.slice().reverse(), 0, h, BAZ); kapak(S, ic, 0.05, BAZ2); silme(S, M, h, 0.25, 0.2, BAZ2); }

  /* --- Avlu döşemesi, iki şadırvan --- */
  let av = 0.3; for (let x = -30; x <= 32; x += 6) for (let y = 0; y <= 28; y += 4) av = Math.max(av, zemin(x, y) + 0.12); av = Math.min(av, 1.1); // arazi avlunun üstüne çıkmasın
  kapak(S, [[-32, 0], [32, 0], [32, 28.5], [-27.3, 28.5]], av, [0.27, 0.268, 0.274]);
  const sadirvan = (m, n, R, r, h, H, f, tb) => { const p = cok(m, R, n, f), q = cok(m, r, n, f); if (tb) kutu(S, ofset(p, -0.1), 0, tb, BAZ); yan(K, p, h, h + 0.16, KUR); const u = cok(m, R * 0.62, n, f), v = cok(m, 0.1, n, f); yan(K, p, h + 0.16, h + (H - h) * 0.3, BIR, u); yan(K, u, h + (H - h) * 0.3, H, BIR, v); kapak(D, p.slice().reverse(), h, rk("#4a4038")); for (const c of sade ? [] : q) { torna(S, c, [[0.24, tb || 0], [0.21, h - 0.5], [0.34, h]], yakin ? 8 : 6, SUT, { uk: 1 }); } if (!sade && n === 4) for (let i = 0; i < 4; i++) { const a = q[i], b = q[(i + 1) % 4]; for (const k of [1 / 3, 2 / 3]) torna(S, [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], [[0.24, tb], [0.21, h - 0.5], [0.34, h]], 6, SUT, { uk: 1 }); } const z = cok(m, r * 0.55, 8); kutu(S, z, 0, 1.0 + av + (tb || 0) * 0.3, BAZ); alem(m, H - 0.05, 0.5, MER); };
  sadirvan([2.7, 15.6], 8, 4, 2.95, 3.3, 9.3, Math.PI / 8, 0); sadirvan([-8.5, 15.8], 4, 5.1, 4.1, 3.6, 8.9, Math.PI / 4, 0.7 + av);

  /* --- Kare minare: açık taş kuşaklar, üstte beyaz silindir petek ve kurşun külah --- */
  { const m = [-20.4, YG - 3], kr = (g) => dk(m[0] - g, m[0] + g, m[1] - g, m[1] + g); let g = 2.75; const kat = [[DIP, 9.5], [9.5, 16.5], [16.5, 20.6], [20.6, 28.2]]; kat.forEach(([a, b], i) => { const p = kr(g), q = kr(g - 0.08); if (i === 3) { yan(S, p, a, 23.9, BAZ, kr(g - 0.03)); const c = kr(g - 0.03); c.forEach((A, k) => delikli(S, A, c[(k + 1) % 4], [23.9, b], [[g, 24.1, 1.2, 2.1, 1, GOLGE, 0.6]], BAZ, 0.5)); if (!sade) for (let k = 0; k < 4; k++) c.forEach((A, j) => { const B = c[(j + 1) % 4], z = at(A, B)[1], y = 24.1 + k * 0.62, G = 2 * g - 0.06; for (const [u, v] of [[0, g - 0.75], [g + 0.7, G]]) yuz(S, z(u, y, 0.02), z(v, y, 0.02), z(v, y + 0.28, 0.02), z(u, y + 0.28, 0.02), SUT); }); } else yan(S, p, a, b, BAZ, q); if (i < 3) { silme(S, q, b - 0.45, 0.45, 0.14, i ? KIREC : BAZ2); kapak(S, ofset(q, 0.14), b, BAZ2); } g -= 0.12; });
    const p = kr(g + 0.12); silme(S, p, 28.1, 0.55, 0.16, BAZ2); kapak(S, ofset(p, 0.16), 28.65, BAZ2); if (!sade) for (const k of [0, 1, 2, 3]) { const A = p[k], z = at(A, p[(k + 1) % 4]), n = 7; for (let i = 0; i < n; i++) { const u = ((i + 0.5) * z[0]) / n; kutu(S, [z[1](u - 0.2, 0, 0.1), z[1](u + 0.2, 0, 0.1), z[1](u + 0.2, 0, -0.2), z[1](u - 0.2, 0, -0.2)].map((x) => x.slice(0, 2)), 28.6, 29, BAZ2); } }
    delikli(D, [m[0] - 0.4, m[1] - 2.66], [m[0] + 0.4, m[1] - 2.66], [17.8, 18.6], [], MER); torna(S, m, [[1.02, 28.6], [0.98, 32.3]], 14, BEYAZ, { uk: 2 }); torna(K, m, [[1.18, 32.25], [1.0, 32.7], [0.5, 34], [0.04, 35]], 14, [0.6, 0.63, 0.7], { uk: 3 }); alem(m, 34.9, 0.55, MER); }
  return simgeAg(t, sahne, ...CAMI);
}
