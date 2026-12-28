// Kanûnî Sultan Süleyman ve Hürrem Sultan türbeleri (Fatih, Süleymaniye haziresi), hafif şehir simgeleri: komşu türbelerin sahnelerinden görünen sade dış görünüş.
// Dayanak: bütün ölçüler suleymaniye.js'teki ayrıntılı modelle aynı; o sahnelerde bu simgeler kapalıdır (simge.js, haric).
// Eksenler: (0,0) kubbenin altı; x camiyle aynı yön. Kanûnî'nin sundurması +x, Hürrem Sultan'ınki +y yönünde.
import { takim, simgeAg, CAMI, rk, kar, cok, dk, ofset } from "./simge-yap.js";

const MER = [1.1, 1.06, 1.0], MER2 = [0.97, 0.9, 0.85], TAS = [1.0, 0.98, 0.94], GOL = [0.5, 0.48, 0.46], PET = rk("#7a766e"), KOYU = rk("#2b2c2c"), ALT = rk("#d9a02a"), BIR = [1, 1, 1], KUR = [0.8, 0.82, 0.84], C = Math.cos(Math.PI / 8), DIP = -3, KAT = 0.75;
const oct = (ap) => cok([0, 0], ap / C, 8, Math.PI / 8);
const cift = (n, f) => Array.from({ length: n }, (_, i) => f(i));

export function kanuniSimge({ yakin, sade, sahne }) {
  const t = takim(sade), { S, K, D, yuz, yan, kapak, silme, sacak, delikli, kusak, kemerli, torna, kubbe, alem } = t, G = oct(7.8), P = oct(9.75), R = oct(9.35), U = oct(10.35);
  yan(S, P, DIP, KAT, MER2); kapak(S, P, KAT, MER2);
  G.forEach((a, i) => { const b = G[(i + 1) % 8], l = Math.hypot(b[0] - a[0], b[1] - a[1]), m = l / 2, gir = i === 7; // i=7: +x yüzü
    delikli(S, a, b, [KAT, 6], gir ? [[m, KAT + 0.02, 1.6, 2.6, 0, rk("#33261a"), 0.3]] : [-1.13, 1.13].map((x) => [m + x, 1.4, 1.15, 1.85, 0, KOYU, 0.35]), GOL.map((v, k) => v * [1.25, 1.2, 1.15][k]), 0.35);
    delikli(S, a, b, [6, 12.6], [[-1.24, 1.75], [0, 2.5], [1.24, 1.75]].map(([x, h]) => [m + x, 7.15, x ? 0.76 : 1, h, 2, PET, 0.6]), MER, 0.3); if (yakin) kusak(S, a, b, [m, 6.9, 4, 3.4, 2], 0.45, 0.08, MER2);
    const c = P[i], u = l * 9.35 / 7.8, r0 = R[i], r1 = R[(i + 1) % 8]; if (!gir) kemerli(S, r0, r1, [KAT, 4.6], cift(4, (k) => [(u * (k + 0.5)) / 4, KAT + 0.02, u / 4 - 0.4, 3.45, 2, null, 0]), MER, 0.32);
    const p = U[i], q = U[(i + 1) % 8], g0 = G[i], g1 = G[(i + 1) % 8]; yuz(K, [...p, 4.62], [...q, 4.62], [...g1, 5.95], [...g0, 5.95], BIR); yuz(K, [...p, 4.42], [...q, 4.42], [...q, 4.62], [...p, 4.62], KUR); yuz(S, [...q, 4.5], [...p, 4.5], [...g0, 4.6], [...g1, 4.6], GOL); });
  silme(S, G, 12.55, 0.5, 0.5, MER); yan(S, ofset(G, 0.45), 13.05, 13.6, MER2); { const i = ofset(G, 0.33); yan(S, i.slice().reverse(), 13.05, 13.6, MER2); } kapak(K, ofset(G, 0.4), 13.06, BIR);
  torna(K, [0, 0], [[7.75, 13.08], [7.5, 13.5], [7.3, 13.75]], 32, KUR, { uk: 12 }); kubbe([0, 0], 13.7, 7.35, 4.9, yakin ? 44 : 32, yakin ? 9 : 7); alem([0, 0], 18.5, 1.1, ALT);
  { // giriş sundurması
    const p = dk(7, 14.5, -4.9, 4.9), a = 14.05, b = 4.6; yan(S, p, DIP, KAT + 0.01, MER2); kapak(S, p, KAT + 0.01, MER2); kemerli(S, [a, -b], [a, b], [KAT, 5.2], [[1.62, KAT + 0.02, 2.35, 3.95, 2, null, 0], [4.6, KAT + 0.02, 2.7, 4.15, 2, null, 0], [7.58, KAT + 0.02, 2.35, 3.95, 2, null, 0]], MER, 0.4); for (const [c, d] of [[[9.3, -b], [a, -b]], [[a, b], [9.3, b]]]) kemerli(S, c, d, [KAT, 5.2], [[2.37, KAT + 0.02, 3.5, 4.1, 2, null, 0]], MER, 0.4);
    const z = (x, y, h) => [x, y, h], e = 15.7, f = 6.3, h = 5.12, k = 7.25; yuz(K, z(e, -f, h), z(e, f, h), z(8.6, 0.9, k), z(8.6, -0.9, k), BIR); yuz(K, z(7.6, -f, h), z(e, -f, h), z(8.6, -0.9, k), z(7.6, -0.9, k), BIR); yuz(K, z(e, f, h), z(7.6, f, h), z(7.6, 0.9, k), z(8.6, 0.9, k), BIR); yuz(K, z(8.6, -0.9, k), z(8.6, 0.9, k), z(7.6, 0.9, k), z(7.6, -0.9, k), BIR); const s = dk(7.6, e, -f, f); yan(K, s, h - 0.2, h, KUR); yuz(S, ...s.map((q) => [...q, h - 0.18]).reverse(), GOL); }
  return simgeAg(t, sahne, ...CAMI);
}

export function hurremSimge({ yakin, sade, sahne }) {
  const t = takim(sade), { S, K, D, yuz, yan, kapak, silme, delikli, kemerli, torna, kubbe, alem } = t, G = oct(6.24), HB = 10.1;
  yan(S, ofset(G, 0.25), DIP, 0.55, TAS); kapak(S, ofset(G, 0.25), 0.55, TAS);
  G.forEach((a, i) => { const b = G[(i + 1) % 8], m = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, gir = i === 1; delikli(S, a, b, [0.5, HB], [[m, 6.15, 1.12, 2.45, 2, PET, 0.6], gir ? [m, KAT, 1.2, 2.4, 0, rk("#33261a"), 0.3] : [m, 1.37, 1, 1.75, 0, KOYU, 0.35]], TAS, 0.35); });
  silme(S, G, HB - 0.15, 0.2, 0.18, MER); { const q = ofset(G, 0.34); yan(K, q, HB + 0.04, HB + 0.18, KUR); kapak(K, q, HB + 0.18, BIR); }
  torna(S, [0, 0], [[5.42, HB + 0.18], [5.42, HB + 1.55]], 32, MER, { uk: 8 }); torna(K, [0, 0], [[5.45, HB + 1.5], [5.7, HB + 1.55], [5.7, HB + 1.7], [5.2, HB + 1.95]], 32, KUR, { uk: 10, sert: 1 }); kubbe([0, 0], HB + 1.9, 5.2, 4.1, yakin ? 36 : 28, yakin ? 8 : 6); alem([0, 0], HB + 5.95, 0.9, rk("#d8d2c6"));
  { const a = 8.75, b = 2.72, p = dk(-2.95, 2.95, 6, 9); yan(S, p, DIP, KAT, MER2); kapak(S, p, KAT, MER2); kemerli(S, [b, a], [-b, a], [KAT, 4.75], [0.95, 2.72, 4.49].map((x) => [x, KAT + 0.02, 1.4, 3.43, 2, null, 0]), MER, 0.34); for (const [c, d] of [[[b, 6.2], [b, a]], [[-b, a], [-b, 6.2]]]) kemerli(S, c, d, [KAT, 4.75], [[1.27, KAT + 0.02, 1.6, 3.4, 2, null, 0]], MER, 0.3);
    const h = 4.72, k = 5.55, e = 10, f = 3.95, y0 = 5.64; yuz(K, [f, e, h], [-f, e, h], [-2.3, 6.24, k], [2.3, 6.24, k], BIR); yuz(K, [f, y0, h], [f, e, h], [2.3, 6.24, k], [2.3, y0, k], BIR); yuz(K, [-f, e, h], [-f, y0, h], [-2.3, y0, k], [-2.3, 6.24, k], BIR); const s = dk(-f, f, y0, e); yan(K, s, h - 0.15, h, KUR); yuz(S, ...s.map((q) => [...q, h - 0.13]).reverse(), GOL); }
  return simgeAg(t, sahne, ...CAMI);
}
