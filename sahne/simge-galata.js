// Galata Kulesi, şehir simgesi: 250 m ile 2,6 km arasından görünen dış görünüş.
// Dayanak: yer ve dış çap OpenStreetMap; dış çap 16,45 m, tuğla kuşaklar 13,20 ve 17,17 m, külah pencerelerinin üstü 50,29 m, külah ucu 62,59 m, alem 7,41 m Vikipedi'deki yayımlanmış ölçülerdir. Öteki kat yükseklikleri, kemer ve pencere dizisi Wikimedia Commons fotoğraflarından
// ("Exterior of Galata Tower", "Galata Tower - Beyoğlu, İstanbul, Turkey - October 10, 2025 02", "Galata Tower (67m.)", "GALATA TACI") orantıyla bulundu; küçük mazgalların tek tek yeri ve kapının yönü tahmindir.
// Eksenler: (0,0) kulenin ortası, x doğu, y kuzey.
import { takim, simgeAg, CAMI, rk, kar, cok } from "./simge-yap.js";

const TAS = [0.9, 0.82, 0.7], ACIK = [1.03, 0.94, 0.79], AK = [1.05, 0.97, 0.84], TUG = [0.74, 0.5, 0.38], KUR = [0.92, 0.95, 0.98], CAM = rk("#33465a"), KOYU = rk("#191817"), DEM = rk("#26282b"), ALT = rk("#d9a02a"), DIP = -9;
const N = 56, R = 8.23, PI = Math.PI;

export function galataKulesi({ yakin, sade, sahne }) {
  const t = takim(sade), { S, K, D, yuz, yan, kapak, at, delikli, kusak, torna } = t, O = [0, 0], dizi = (n, f) => Array.from({ length: n }, (_, i) => f(i)), nk = yakin || !sade;
  let g0 = 7; const ras = () => (g0 = (g0 * 16807) % 2147483647) / 2147483647, ton = (r, d = 0.13) => { const k = 1 - d / 2 + ras() * d, s = (ras() - 0.5) * 0.05; return [r[0] * k + s, r[1] * k, r[2] * k - s]; };
  const hal = (r) => cok(O, r, N, -PI / N), r0 = (h) => R + (h < 6 ? (6 - h) * 0.05 : 0); // dipte hafif genişleme

  /* --- Moloz taş gövde: hafif renk oynamalı örgü, tuğla kuşaklar, mazgallar ve kemerli pencereler --- */
  const buyuk = [25.8, 28.6], kucuk = [29.1, 30.9], sira = [DIP, 0, 1.6, 3.2, 4.8, 6.4, 8, 9.7, 11.4, 13.05, 13.35, 15.2, 17.02, 17.32, 19, 20.7, 22.4, 24.1, ...buyuk, ...kucuk, 31.6];
  for (let j = 1; j < sira.length; j++) { const h0 = sira[j - 1], h1 = sira[j], a = hal(r0(h0)), b = hal(r0(h1)), kus = h1 - h0 < 0.4, bp = h0 === buyuk[0], kp = h0 === kucuk[0], bir = sade || (!yakin && !bp && !kp) ? 4 : 1;
    for (let i = 0; i < N; i += bir) { const k = (i + bir) % N, r = kus ? TUG : ton(TAS), A = a[i], B = a[k];
      if (nk && kp && i % 4 === 0) { delikli(S, A, B, [h0, h1], [[0.46, h0 + 0.25, 0.62, 1.25, 1, CAM, 0.6]], ton(TUG, 0.05), 0.45); continue; }
      if (nk && bp && i % 8 === 4) { delikli(S, A, B, [h0, h1], [[0.46, h0 + 0.3, 0.78, 2.1, 1, CAM, 0.6]], ton(TUG, 0.05), 0.5); continue; }
      if (yakin && !kus && h0 > 7 && h0 < 27 && (i * 7 + j * 13) % 53 === 0) { delikli(S, A, B, [h0, h1], [[0.46, h0 + 0.35, 0.3, 0.75, 0, KOYU, 0]], r, 0.4); continue; }
      yuz(S, [...A, h0], [...B, h0], [...b[k], h1], [...b[i], h1], r); } }
  /* --- Taşan silme, altında küçük konsollar --- */
  torna(S, O, [[R, 31.5], [R + 0.12, 32.1], [R + 0.42, 32.8], [R + 0.72, 33.35], [R + 0.72, 33.6], [R + 1, 33.75], [R + 1, 34.2], [R + 0.72, 34.5], [R + 0.4, 34.8]], N, ACIK, { uk: 12, sert: 1 });
  if (yakin) for (const [i, p] of cok(O, R + 0.6, 84).entries()) { const f = (i / 84) * 2 * PI, u = [Math.cos(f), Math.sin(f)], q = [[-0.3, -0.13], [0.26, -0.13], [0.26, 0.13], [-0.3, 0.13]].map(([x, y]) => [p[0] + u[0] * x - u[1] * y, p[1] + u[1] * x + u[0] * y]); yan(S, q, 33.15, 33.76, kar(ACIK, 0.92)); }

  /* --- On dört derin kemerli kat --- */
  { const n = 14, RK = R + 0.38, h0 = 34.8, h1 = 41.4, ic = R - 1.35;
    torna(S, O, [[RK, h0 - 0.02], [ic, h0]], N, ACIK, { uk: 10 });
    const c = cok(O, RK, n, PI / n); c.forEach((a, i) => { const b = c[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]), w = [L / 2, h0 + 0.01, 2.6, 5.3, 1, null, 0]; delikli(S, a, b, [h0, h1], [w], ton(ACIK, 0.07), 1.75, kar(TUG, 1.02)); if (!sade) kusak(S, a, b, w, 0.36, 0.07, AK);
      const q = at(a, b)[1]; // ayak başlıkları
      if (yakin) for (const [x0, x1] of [[0, L / 2 - 1.27], [L / 2 + 1.27, L]]) { const P = [q(x0, 0, 0), q(x1, 0, 0), q(x1, 0, 0.2), q(x0, 0, 0.2)].map((v) => v.slice(0, 2)), A = P.reduce((s, v, k) => s + v[0] * P[(k + 1) % 4][1] - P[(k + 1) % 4][0] * v[1], 0) > 0 ? P : P.reverse(); yan(S, A, h0 + 3.7, h0 + 4.02, AK); kapak(S, A, h0 + 4.02, AK); kapak(S, A.slice().reverse(), h0 + 3.7, kar(AK, 0.7)); }
      const d = q(0.2, 0, -1.72).slice(0, 2), e = q(L - 0.2, 0, -1.72).slice(0, 2); delikli(S, d, e, [h0, h1 - 0.4], [[(L - 0.4) / 2, h0 + 0.35, 1.5, 3.6, 1, CAM, 0.75]], kar(ACIK, 0.82), 0.25); });
    torna(S, O, [[RK - 0.12, h1 - 0.02], [RK + 0.25, h1 + 0.2], [R + 0.95, h1 + 0.35], [R + 0.95, h1 + 0.6], [R - 0.6, h1 + 0.62]], N, ACIK, { uk: 12, sert: 1 }); }

  /* --- Seyir balkonu ve demir korkuluğu --- */
  { const h = 42, r = R + 0.8, n = sade ? 0 : yakin ? 112 : 56; if (sade) torna(D, O, [[r, h + 0.85], [r, h + 1.1]], 24, DEM); else { for (const y of [0.12, 0.62, 1.12]) torna(D, O, [[r, h + y], [r + 0.03, h + y + 0.03], [r, h + y + 0.06], [r - 0.03, h + y + 0.03], [r, h + y]], N, DEM); for (const m of cok(O, r, n)) torna(D, m, [[0.022, h], [0.022, h + 1.15]], 3, DEM); } }

  /* --- Üst kasnak: kemerli kapı ve pencereler --- */
  { const n = 28, h0 = 42, h1 = 45.6, r = 7.6, c = cok(O, r, n, PI / n); c.forEach((a, i) => { const b = c[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]); delikli(S, a, b, [h0, h1], i % 2 && nk ? [[L / 2, h0 + 0.25, 1.05, 2.35, 1, CAM, 0.75]] : [], ton(ACIK, 0.06), 0.35); });
    torna(S, O, [[r, 44.7], [r + 0.18, 44.85], [r + 0.18, 45.1], [r, 45.2], [r, 45.5], [r + 0.5, 45.9], [r + 0.5, 46.15]], N, AK, { uk: 12, sert: 1 }); torna(K, O, [[r + 0.62, 46.1], [r + 0.62, 46.27], [r - 0.2, 46.55], [4.7, 47.3]], N, KUR, { uk: 14 }); }

  /* --- Kurşun külah, dibinde dört küçük çıkma pencere, altın alem --- */
  torna(K, O, [[5.05, 47], [4.75, 47.35], [4.05, 49.8], [3.05, 53], [1.75, 57.4], [0.5, 61.8], [0.3, 62.59]], sade ? 14 : 32, KUR, { uk: 12 });
  if (!sade) for (let i = 0; i < 4; i++) { const f = (i * PI) / 2, u = [Math.cos(f), Math.sin(f)], P = (x, y) => [u[0] * x - u[1] * y, u[1] * x + u[0] * y], q = [P(2.8, -0.46), P(4.95, -0.46), P(4.95, 0.46), P(2.8, 0.46)]; yan(K, q, 47.2, 49.85, KUR); kapak(K, q, 49.85, KUR); delikli(D, ...[P(4.97, -0.3), P(4.97, 0.3)], [47.9, 49.5], [], CAM); const T = [P(2.4, -0.55), P(5.1, -0.55), P(5.1, 0.55), P(2.4, 0.55)], m0 = P(2.4, 0), m1 = P(5.1, 0); yuz(K, [...T[0], 49.8], [...T[1], 49.8], [...m1, 50.29], [...m0, 50.29], KUR); yuz(K, [...T[2], 49.8], [...T[3], 49.8], [...m0, 50.29], [...m1, 50.29], KUR); t.uc(K, [...T[1], 49.8], [...T[2], 49.8], [...m1, 50.29], KUR); }
  torna(D, O, [[0.3, 62.5], [0.2, 62.8], [0.55, 63.3], [0.62, 63.7], [0.5, 64.1], [0.16, 64.5], [0.42, 65], [0.36, 66], [0.12, 67.2], [0.2, 67.5], [0.07, 67.9], [0.05, 69.5], [0.01, 70]], sade ? 6 : 12, ALT);

  /* --- Kapı: mermer merdivenli, düz söveli --- */
  { const f = -PI / 2, u = [Math.cos(f), Math.sin(f)], P = (x, y) => [u[0] * x - u[1] * y, u[1] * x + u[0] * y], w = 1.5, x1 = R + 0.75; yan(S, [P(R - 1, -w), P(x1, -w), P(x1, w), P(R - 1, w)], DIP, 2.2, AK); kapak(S, [P(R - 1, -w), P(x1 + 0.4, -w), P(x1 + 0.4, w), P(R - 1, w)], 2.2, AK); yan(S, [P(R - 1, -w), P(R + 0.45, -w), P(R + 0.45, w), P(R - 1, w)], 2.2, 6.1, AK); kapak(S, [P(R - 1, -w), P(R + 0.45, -w), P(R + 0.45, w), P(R - 1, w)], 6.1, AK); delikli(D, P(R + 0.47, -0.8), P(R + 0.47, 0.8), [2.2, 5.1], [], rk("#3a2a1e"));
    for (let i = 0; i < 11; i++) yan(S, [P(x1 + 0.4 + i * 0.3, -w), P(x1 + 0.7 + i * 0.3, -w), P(x1 + 0.7 + i * 0.3, w), P(x1 + 0.4 + i * 0.3, w)], DIP, 2 - i * 0.2, AK), kapak(S, [P(x1 + 0.4 + i * 0.3, -w), P(x1 + 0.7 + i * 0.3, -w), P(x1 + 0.7 + i * 0.3, w), P(x1 + 0.4 + i * 0.3, w)], 2 - i * 0.2, AK); }
  return simgeAg(t, sahne, ...CAMI);
}
