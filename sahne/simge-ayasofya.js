// Ayasofya-i Kebir Camii (Fatih, 537), şehir simgesi: 100 m ile 2,6 km arasından görünen dış görünüş.
// Dayanak: plan ve ana yükseklikler OpenStreetMap; cephe düzeni ve payandalar vaftizhane-cevre.js ile aynı eksende; minarelerin farkı, aşı boyası ve pencereler Wikimedia Commons fotoğraflarından.
// Eksenler: (0,0) ana kubbenin altı, x batıdaki narteksten doğudaki apsise, y kuzeye. e = -1 güney (padişah türbelerinin olduğu yan), +1 kuzey.
import { takim, simgeAg, CAMI, rk, kar, cok, dk, ofset } from "./simge-yap.js";

const TAS = [0.98, 0.95, 0.9], TAS2 = [0.86, 0.82, 0.77], AK = [1.1, 1.07, 1.01], TUG = [0.98, 0.65, 0.53], KUR = [0.62, 0.64, 0.68], SIV = rk("#d9ab97"), SIV2 = rk("#c99682"), KIR = rk("#a84a2e"), KIR2 = rk("#7e2f1b"), KIZ = rk("#b8705a"), PET = rk("#6d6a66"), GOL = rk("#4a3b35"), KOYU = rk("#2c2a2a"), ALT = rk("#d9a02a"), MER = rk("#d8d2c6");
const DIP = -9, XB = -38.7, XD = 38.4, YG = 36.5, HY = 19, YN = 17.6, HN = 24.5, YK = 20.6, HK = 40.6;

export function ayasofyaSimge({ yakin, sade, sahne, zemin, komsu }) {
  const t = takim(sade), { S, K, D, yuz, uc, yan, kapak, kutu, silme, sacak, at, delikli, kusak, kemerli, torna, kubbe, alem, kubbeli, minare } = t, nk = yakin ? 1 : 0, BIR = [1, 1, 1];
  const yanD = (e, y, x0, x1) => (e < 0 ? [[x0, -y], [x1, -y], (x) => x - x0] : [[x1, y], [x0, y], (x) => x1 - x]), isn = (x0, x1, y0, y1, e) => (e > 0 ? dk(x0, x1, y0, y1) : dk(x0, x1, -y1, -y0));
  const pen = (x, y, w, h, r = PET) => [x, y, w, h, 1, r, 0.6], egik = (p, h0, h1, r = BIR) => { const [a, b, c, d] = p; yuz(K, [...a, h0], [...b, h0], [...c, h1], [...d, h1], r); }; // a-b saçak kenarı, c-d üst kenar
  // Yüzü yatık (şevli) payanda: g saçak yönü [ux,uy], taban d1, üst d0 kadar dışarıda
  const payanda = (a, b, d1, h0, h1, r = TAS, sv = 0.12) => { const [L, n] = at(a, b), T = (x, o, h) => n(x, h, o), e = d1 + (h0 - DIP) * sv, k = 0.4; yuz(S, T(-k, e, DIP), T(L + k, e, DIP), T(L, d1, h0), T(0, d1, h0), r); yuz(S, T(L + k, e, DIP), T(L + k, -0.3, DIP), T(L, -0.3, h1), T(L, d1, h0), kar(r, 0.95)); yuz(S, T(-k, -0.3, DIP), T(-k, e, DIP), T(0, d1, h0), T(0, -0.3, h1), kar(r, 0.95)); const z = 0.25; yuz(K, T(-z, d1 + z, h0 + 0.12), T(L + z, d1 + z, h0 + 0.12), T(L + z, -0.3, h1 + 0.15), T(-z, -0.3, h1 + 0.15), BIR); yuz(K, T(-z, d1 + z, h0 - 0.12), T(L + z, d1 + z, h0 - 0.12), T(L + z, d1 + z, h0 + 0.12), T(-z, d1 + z, h0 + 0.12), KUR); };

  /* --- Yan nefler ve galeriler: tuğla-taş örgü, iki sıra kemerli pencere --- */
  for (const e of [-1, 1]) {
    const [a, b, X] = yanD(e, YG, XB, XD), W = []; for (const [x0, x1, n] of e < 0 ? [[-37, -21, 3], [-11.6, -7.4, 1], [2.2, 9.2, 2], [18.4, 26.4, 2]] : [[-37, -20.5, 3], [-11.4, 9.6, 4], [18.6, 37, 3]]) for (let i = 0; i < n; i++) { const x = X(x0 + ((i + 0.5) * (x1 - x0)) / n); W.push(pen(x, 11.2, 3.5, 5.2), pen(x, 4.6, 3.2, 4)); }
    delikli(S, a, b, [0, HY], W, TUG, 0.55); if (yakin) for (const w of W) kusak(S, a, b, w, 0.45, 0.08, TAS); yuz(S, [...a, DIP], [...b, DIP], [...b, 0], [...a, 0], TAS2); silme(S, dk(XB, XD, -YG, YG), HY - 0.35, 0.3, 0.3, TAS);
    const c = yanD(e, YG + 0.45, XB, XD), d = yanD(e, YN, XB, XD); egik([c[0], c[1], d[1], d[0]], HY, 22.2); yuz(K, [...c[0], HY - 0.2], [...c[1], HY - 0.2], [...c[1], HY], [...c[0], HY], KUR);
    { const [p, q] = yanD(e, YN, XB, XD); delikli(D, p, q, [22, HN], [], SIV); }
    for (const [x0, x1, d1, h0, h1] of e < 0 ? [[-19.6, -11.4, 10, 8.4, 12.6], [-6.2, 2, 9.6, 10.6, 16.2], [9.3, 19.1, 8.6, 13, 17.5], [26.2, 38, 8.8, 12, 17]] : [[-40.2, -33.5, 11.5, 8, 13], [-21.6, -7, 11.5, 9, 16], [-3.8, 10.4, 8.5, 9, 15], [10.6, 20.7, 16, 9, 16]]) payanda(...yanD(e, YG, x0, x1).slice(0, 2), d1, h0, h1);

    /* Dört payanda kulesi: dış uçta yuvarlak alınlık */
    for (const [x0, x1] of [[-18.8, -11.6], [11.3, 18.2]]) {
      const r = (x1 - x0) / 2, H1 = 34.3, Y1 = 37, Y0 = Y1 - 5.2, N = yakin ? 14 : 10, k = isn(x0, x1, YK - 0.1, Y0, e); yan(D, k, HY - 1.5, 32.2, SIV); sacak(k, 32.2, 0.2);
      const [p, q] = yanD(e, Y1, x0, x1), n = at(p, q)[1], yay = Array.from({ length: N + 1 }, (_, i) => [r + r * Math.cos((i / N) * Math.PI), H1 + r * Math.sin((i / N) * Math.PI)]), on = [[0, HY - 1.5], [2 * r, HY - 1.5], ...yay];
      delikli(D, p, q, on, [...[21.6, 25.4, 29.2].map((y) => [r, y, 0.6, 1.3, 0, KOYU, 0]), [r, H1 - 0.6, 2.3, 2.3, 3, SIV2, 0]], SIV, 0.3); const yN = (x, h) => n(2 * r - x, h, -5.2); delikli(D, yN(0, 0).slice(0, 2), yN(2 * r, 0).slice(0, 2), [[0, 32], [2 * r, 32], ...yay], [], SIV2);
      for (const [f, g] of [[n(0, 0, -5.2), n(0, 0)], [n(2 * r, 0), n(2 * r, 0, -5.2)]]) delikli(D, f.slice(0, 2), g.slice(0, 2), [HY - 1.5, H1], [[2.6, 25, 0.5, 1.2, 0, KOYU, 0]], SIV, 0.25);
      for (let i = 0; i < N; i++) { const A = yay[i], B = yay[i + 1], z = (u, o) => n(r + (u[0] - r) * 1.05, H1 + (u[1] - H1) * 1.05, o); yuz(K, z(A, 0.2), z(A, -5.4), z(B, -5.4), z(B, 0.2), BIR); yuz(K, n(...A, 0.2), z(A, 0.2), z(B, 0.2), n(...B, 0.2), KUR); }
      const u = isn(x0 + 0.05, x1 - 0.05, YK - 0.1, 25.4, e); yan(D, u, 32, 36.6, SIV2); sacak(u, 36.6, 0.2); }

    /* Büyük kemer ve kızıl alınlık: altta yedi, üstte beş pencere */
    { const X0 = 19.5, [p, q] = yanD(e, YK, -X0, X0), n = at(p, q)[1], W1 = 20.8, k = [X0, 21, W1, 16.4, 1, null, 0]; delikli(D, p, q, [HY, HK], [k], SIV, 3.4, SIV2); kusak(D, p, q, k, 0.9, 0.25, SIV2);
      const f = n(X0 - W1 / 2 - 0.1, 0, -3.4).slice(0, 2), g = n(X0 + W1 / 2 + 0.1, 0, -3.4).slice(0, 2), m = W1 / 2 + 0.1, sir = [[7, 24.2, 2.7], [5, 29.6, 2.75]].flatMap(([N, y, a1]) => Array.from({ length: N }, (_, i) => [m + (i - (N - 1) / 2) * a1, y, 1.4, 3.1, 1, PET, 1.1])); delikli(D, f, g, [20.8, 37.6], sir, KIR, 0.4, KIR2); if (yakin) for (const w of sir) kusak(D, f, g, w, 0.2, 0.08, KIR2); const s = n(X0 - W1 / 2, 0, -3.3).slice(0, 2), s1 = n(X0 + W1 / 2, 0, -3.3).slice(0, 2), z = at(s, s1)[1]; yuz(K, z(0, 21.2, 3.3), z(W1, 21.2, 3.3), z(W1, 21.8), z(0, 21.8), BIR); }
  }
  for (const x of [-1, 1]) { const p = x < 0 ? [[-19.5, YK], [-19.5, -YK]] : [[19.5, -YK], [19.5, YK]]; delikli(D, ...p, [22, HK], [[2.1, 36.6, 1.1, 1.9, 1, KOYU, 0.3], [2 * YK - 2.1, 36.6, 1.1, 1.9, 1, KOYU, 0.3]], SIV, 0.4); }
  silme(D, dk(-19.5, 19.5, -YK, YK), HK - 0.5, 0.45, 0.35, SIV2); sacak(dk(-19.5, 19.5, -YK, YK), HK, 0.45);

  /* --- Orta nef, yarım kubbeler, eksedralar --- */
  kapak(K, dk(XB, XD, -YN, YN), HN, BIR);
  for (const s of [-1, 1]) {
    const m = [s * 18.6, 0], R = 16.3, N = yakin ? 22 : 18, f0 = s > 0 ? -Math.PI / 2 : Math.PI / 2, P = (i, r = R) => [m[0] + r * Math.cos(f0 + (i / N) * Math.PI), m[1] + r * Math.sin(f0 + (i / N) * Math.PI)], yay = { a0: f0, a1: f0 + Math.PI };
    for (let i = 0; i < N; i++) { const a = P(i), b = P(i + 1), l = Math.hypot(b[0] - a[0], b[1] - a[1]); delikli(D, a, b, [HN - 0.6, 30.6], [pen(l / 2, 27, 1.25, 2.6)], SIV, 0.45, SIV2); }
    torna(K, m, [[R + 0.05, 30.4], [R + 0.6, 30.5], [R + 0.6, 30.8], [R - 0.2, 31.3]], N * 2, [0.85, 0.85, 0.85], { ...yay, uk: 14, sert: 1 }); kubbe(m, 31.2, R - 0.2, 7.9, 36, 8, yay);
    for (const y of [-14.2, 14.2]) { const c = [s * 25.4, y], n = 12, r = 6.5, p = cok(c, r, n, Math.PI / n); p.forEach((a, i) => { const b = p[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]); delikli(D, a, b, [19.5, 26], [pen(l / 2, 22.9, 1.2, 2.2)], s > 0 ? SIV2 : SIV, 0.35, SIV2); }); torna(K, c, [[r - 0.1, 25.9], [r + 0.35, 26], [r + 0.35, 26.25], [r - 0.3, 26.6]], 24, KUR, { uk: 8, sert: 1 }); kubbe(c, 26.5, r - 0.3, 3.8, 24, 5); }
  }
  // Batı cephesi: yarım daire pencere ve iki merdiven kulesi
  { const p = [XB, YN], q = [XB, -YN], m = YN, N = 14, r = 8.4, yay = Array.from({ length: N + 1 }, (_, i) => [m + r * Math.cos((i / N) * Math.PI), 21.6 + r * Math.sin((i / N) * Math.PI)]), P = [[0, 19], [2 * m, 19], [2 * m, HN], [m + r * 0.94, HN], ...yay.filter(([, h]) => h > HN), [m - r * 0.94, HN], [0, HN]], w = [m, 21.4, 12, 6, 1, PET, 0.8];
    delikli(D, p, q, P, [w], SIV, 0.7, SIV2); kusak(D, p, q, w, 0.6, 0.15, SIV2); const n = at(p, q)[1]; for (const x of [-2.3, 2.3]) kutu(S, [n(m + x - 0.25, 0, -0.1), n(m + x + 0.25, 0, -0.1), n(m + x + 0.25, 0, -0.6), n(m + x - 0.25, 0, -0.6)].map((v) => v.slice(0, 2)), 21.4, 26.5, AK);
    const U = yay.filter(([, h]) => h > HN - 1); for (let i = 1; i < U.length; i++) { const z = (u, o) => n(u[0], u[1] + 0.2, o); yuz(K, z(U[i - 1], 0.3), z(U[i - 1], -12), z(U[i], -12), z(U[i], 0.3), BIR); }
    for (const y of [-10.2, 10.2]) { const c = [-35.4, y]; torna(D, c, [[1.75, HN - 0.2], [1.75, 31.4], [2, 31.6], [2, 31.9]], 14, SIV2); kubbe(c, 31.9, 1.95, 1.7, 14, 4); if (yakin) alem(c, 33.5, 0.7, MER); } }
  // Doğu: apsis
  { const c = [36.8, 0], n = 12, r = 7.2, p = Array.from({ length: n / 2 + 1 }, (_, i) => [c[0] + r * Math.cos(-Math.PI / 2 + (i / (n / 2)) * Math.PI), c[1] + r * Math.sin(-Math.PI / 2 + (i / (n / 2)) * Math.PI)]); delikli(D, [XD, -YN], [XD, YN], [HY - 2, HN], [], SIV2); for (let i = 1; i < p.length; i++) { const l = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); delikli(S, p[i - 1], p[i], [DIP, 16.6], [pen(l / 2, 10.6, 1.8, 4.4)], TUG, 0.5); delikli(D, p[i - 1], p[i], [16.6, 25.4], [pen(l / 2, 18, 1.7, 4)], KIZ, 0.5, SIV2); }
    torna(K, c, [[r - 0.1, 25.2], [r + 0.4, 25.3], [r + 0.4, 25.6], [r - 0.2, 26]], 20, KUR, { uk: 8, sert: 1, a0: -Math.PI / 2, a1: Math.PI / 2 }); kubbe(c, 25.9, r - 0.2, 4.2, 22, 5, { a0: -Math.PI / 2, a1: Math.PI / 2 }); }
  // Doğu duvarı ve şevli büyük taş payandalar
  delikli(S, [XD, -YG], [XD, YG], [0, HY], [-31, -24, -11.6, 11.6, 26, 32].flatMap((y) => [pen(y + YG, 11, 3, 5), pen(y + YG, 4.4, 2.8, 4)]), TUG, 0.55); yuz(S, [XD, -YG, DIP], [XD, YG, DIP], [XD, YG, 0], [XD, -YG, 0], TAS2);
  yuz(S, [XD, -YG, HY], [XD, -YN, HY], [XD, -YN, 22.2], [XD, -YG, HY], TUG); yuz(S, [XD, YN, HY], [XD, YG, HY], [XD, YG, HY], [XD, YN, 22.2], TUG);
  payanda([XD, 7.5], [XD, 22], 11.5, 13, 18.5, TAS, 0.2); payanda([XD, -22.5], [XD, -14.5], 9, 14, 19, TAS, 0.25);

  /* --- Kırk pencereli kasnak ve ana kubbe --- */
  { const N = 40, R = 17.4, o = [0, 0], y0 = HK + 0.1, y1 = 45.6, kp = cok(o, R / Math.cos(Math.PI / N), N, Math.PI / N); kp.forEach((a, i) => { const b = kp[(i + 1) % N]; delikli(D, a, b, [y0, y1], [pen(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, y0 + 0.9, 1.25, 3.2)], SIV2, 0.5, GOL); });
    for (let i = 0; i < N; i++) { const a = (i / N) * 2 * Math.PI + Math.PI / N, u = [Math.cos(a), Math.sin(a)], k = (x0, x1, w) => [[x0, -w], [x1, -w], [x1, w], [x0, w]].map(([x, y]) => [u[0] * x - u[1] * y, u[1] * x + u[0] * y]), p = k(R - 0.2, R + 1.75, 0.56); yan(K, p, y0, y1 - 0.9, KUR); const q = [...p.slice(1, 3).map((z) => [...z, y1 - 0.9]), ...[p[3], p[0]].map((z) => [...z, y1 + 0.1])]; yuz(K, ...q, [0.85, 0.85, 0.85]); uc(K, [...p[0], y1 - 0.9], [...p[1], y1 - 0.9], [...p[0], y1 + 0.1], KUR); uc(K, [...p[2], y1 - 0.9], [...p[3], y1 - 0.9], [...p[3], y1 + 0.1], KUR); }
    torna(K, o, [[R, y1 - 0.15], [R + 0.7, y1], [R + 0.7, y1 + 0.25], [R - 0.5, y1 + 0.8]], 80, [0.95, 0.95, 0.95], { uk: 30, sert: 1 }); kubbe(o, y1 + 0.7, R - 0.5, 9.9, yakin ? 80 : 60, 12); torna(D, o, [[1.1, 56], [0.7, 56.5], [0.18, 56.8], [0.8, 57.4], [0.8, 57.9], [0.16, 58.4], [0.5, 59], [0.12, 59.5], [0.3, 59.9], [0.02, 61.6]], 10, ALT); }

  /* --- İç ve dış narteks, batı payandaları --- */
  { const x0 = -49.6, x1 = XB, xd = -57.2, y0 = -29.1, y1 = 35.7, H0 = 18, H1 = 21.8; delikli(S, [x0, YG + 0.4], [x0, -YG], [0, H0], Array.from({ length: 9 }, (_, i) => pen(YG + 0.4 - (32 - i * 8), 11, 4, 4.8)), TUG, 0.6);
    for (const [a, b, l] of [[[x0, -YG], [x1, -YG], 1], [[x1, YG + 0.4], [x0, YG + 0.4], 0]]) delikli(S, a, b, [[0, DIP], [x1 - x0, DIP], ...(l ? [[x1 - x0, H1], [0, H0]] : [[x1 - x0, H0], [0, H1]])], [pen(5.4, 9.6, 3.2, 5), [3, 5, 1, 1.4, 0, KOYU, 0.4], [8, 5, 1, 1.4, 0, KOYU, 0.4]], TUG, 0.5);
    egik([[x0 - 0.4, YG + 0.8], [x0 - 0.4, -YG - 0.4], [x1, -YG - 0.4], [x1, YG + 0.8]], H0, H1); yuz(K, [x0 - 0.4, YG + 0.8, H0 - 0.25], [x0 - 0.4, -YG - 0.4, H0 - 0.25], [x0 - 0.4, -YG - 0.4, H0], [x0 - 0.4, YG + 0.8, H0], KUR); yuz(D, [x1, YG, H1 - 3], [x1, -YG, H1 - 3], [x1, -YG, H1 + 0.2], [x1, YG, H1 + 0.2], SIV2);
    delikli(S, [xd, y1], [xd, y0], [DIP, 9], [27, 18.5, 8.7, 1.4, -5.8, -16, -26].map((y, i) => [y1 - y, 0.1, i === 3 ? 3.4 : 2.6, i === 3 ? 6 : 5, 1, GOL, 0.4]), TUG, 0.6); yuz(S, [xd, y0, DIP], [x0, y0, DIP], [x0, y0, 10.4], [xd, y0, 9], TUG); yuz(S, [x0, y1, DIP], [xd, y1, DIP], [xd, y1, 9], [x0, y1, 10.4], TUG); egik([[xd - 0.4, y1], [xd - 0.4, y0], [x0, y0], [x0, y1]], 9, 10.6);
    for (const y of [27, 12.4, 5.1, -2.2, -9.2, -23.2]) for (const s of [-1, 1]) { const a = s < 0 ? [-62.3, y - 1.35] : [-49.7, y + 1.35], b = s < 0 ? [-49.7, y - 1.35] : [-62.3, y + 1.35], L = 12.6, P = [[0, DIP], [L, DIP], [L, 16.2], [6.4, 14.4], [6.4, 12.2], [0, 11]], f = ([x, h]) => (s < 0 ? [x, h] : [L - x, h]); delikli(S, a, b, s < 0 ? P : P.map(f).reverse(), [[f([7.4, 0])[0], 0.02, 5.6, 7, 1, null, 0]], TUG, s < 0 ? 2.7 : 0.01, TAS2); if (s > 0) continue; const z = (x, h, o) => [x - 62.3, y + o, h]; for (const [u, v] of [[[0, 11], [6.4, 12.2]], [[6.4, 14.4], [L, 16.2]]]) yuz(K, z(...u, -1.5), z(...v, -1.5), z(...v, 1.5), z(...u, 1.5), BIR); yuz(S, z(0, DIP, 1.35), z(0, DIP, -1.35), z(0, 11, -1.35), z(0, 11, 1.35), TAS); yuz(S, z(6.4, 12.2, 1.35), z(6.4, 12.2, -1.35), z(6.4, 14.4, -1.35), z(6.4, 14.4, 1.35), TAS); } }

  /* --- Dört ayrı minare: batıdakiler kalın ve yivli, güneydoğudaki tuğla, kuzeydoğudaki ince --- */
  const kaide = (m, h, d0, y0, y1, r, R = TAS) => { const p = dk(m[0] - h, m[0] + h, m[1] - h, m[1] + h), kose = (q, k) => q.flatMap(([x, y], i) => { const a = q[(i + 3) % 4], b = q[(i + 1) % 4]; return [[x + (a[0] - x) * k, y + (a[1] - y) * k], [x + (b[0] - x) * k, y + (b[1] - y) * k]]; }); yan(S, ofset(p, d0), DIP, y0, R, p); silme(S, p, y0 - 0.1, 0.35, 0.22, AK); yan(S, kose(p, 0.02), y0 + 0.25, y1, R, cok(m, r * 1.05, 8, Math.PI / 8 + Math.PI)); silme(S, cok(m, r * 1.02, 12), y1 - 0.2, 0.35, 0.22, AK); };
  for (const y of [-32.8, 39.4]) { const m = [-53.4, y]; kaide(m, 3.75, 0, 16.5, 29, 2.55, TAS); minare(m, 29.1, 2.55, [49.6], 60, 72.6, { r1: TAS, n: yakin ? 14 : 16, yiv: 1, nk, cik: 1.1, bant: rk("#4f8f95") }); }
  { const m = [43.2, -32.9], T = [1.0, 0.56, 0.4]; kaide(m, 3.75, 3.4, 20.6, 25.6, 2.1); minare(m, 25.6, 2.05, [50.2], 59.4, 72, { nk, n: 16, cik: 1.0, mal: [[S, T], [S, T]] }); torna(S, m, [[2.2, 25.6], [2.12, 30.4]], 16, AK, { uk: 4 }); } // kaidenin üstünde taş, sonra kızıl tuğla
  { const m = [52.8, 39.6]; kaide(m, 3, 0, 9, 22, 1.9, AK); minare(m, 22, 1.9, [50], 58.6, 72, { r1: AK, n: yakin ? 12 : 14, yiv: 1, nk, cik: 1.35 }); }

  // Hazine dairesi: kuzeydoğu köşesindeki yuvarlak tuğla yapı
  { const m = [30.4, 50.9], n = 16, p = cok(m, 7.7, n), z = zemin(...m); p.forEach((a, i) => { const b = p[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]); yuz(S, [...a, z - 4], [...b, z - 4], [...b, z], [...a, z], TAS2); delikli(S, a, b, [z, z + 10.5], i % 2 ? [pen(l / 2, z + 6.4, 1.2, 2.3), [l / 2, z + 2, 1, 1.7, 0, KOYU, 0.3]] : [], TUG, 0.4); }); silme(S, p, z + 10.4, 0.25, 0.25, TAS); torna(K, m, [[8.1, z + 10.6], [7.6, z + 11]], 24, KUR, { uk: 8 }); kubbe(m, z + 10.95, 7.6, 3.2, 24, 5); }

  // Eski vaftizhane (Sultan I. Mustafa ve Sultan İbrahim Türbesi): ölçüleri vaftizhane.js ile aynı; o türbenin kendi sahnesinde bu simge kapalıdır, ortak kalıbın çizdiği sahnede (komsu) yinelenmez
  if (!komsu(-27.7, -53.9)) { const m = [-27.7, -53.9], z = zemin(m[0] + 12, m[1]), p = [[7.8, -4.7], [7.8, 4.7], [4.7, 7.9], [-4.7, 7.9], [-7.8, 4.7], [-7.8, -4.7], [-4.7, -7.9], [4.7, -7.9]].map(([x, y]) => [m[0] + x, m[1] + y]); yan(S, p, z - 3, z, TAS2); p.forEach((a, i) => { const b = p[(i + 1) % 8], l = Math.hypot(b[0] - a[0], b[1] - a[1]); delikli(D, a, b, [z, z + 9.4], l > 6 ? [[l / 2 - 2.2, z + 1.5, 1.1, 1.9, 0, KOYU, 0.35], [l / 2 + 2.2, z + 1.5, 1.1, 1.9, 0, KOYU, 0.35], pen(l / 2, z + 5.4, 1.5, 2.6)] : [pen(l / 2, z + 5.4, 1.3, 2.4)], SIV, 0.35); }); silme(S, p, z + 9.2, 0.2, 0.2, TAS); sacak(p, z + 9.4, 0.25); torna(K, m, [[7.3, z + 9.55], [6.75, z + 9.75]], 28, KUR, { uk: 10 }); kubbe(m, z + 9.7, 6.75, 2.75, 28, 6); alem(m, z + 12.4, 0.5, MER); }

  /* --- Avludaki şadırvan (I. Mahmud): sekiz kemer, geniş kırık saçak, kubbe --- */
  { const m = [-61.8, -67.1], z = zemin(...m), a = Math.PI / 8, p = cok(m, 5.1, 8, a), q = cok(m, 8.6, 8, a), u = cok(m, 5.3, 8, a); kapak(S, cok(m, 6.6, 8, a), z + 0.3, AK); yan(S, cok(m, 6.6, 8, a), z - 2.5, z + 0.3, AK); torna(S, m, [[3, z], [3, z + 2.6], [2.5, z + 2.9], [2.4, z + 5]], 16, AK, { uk: 4 });
    p.forEach((c, i) => { const d = p[(i + 1) % 8], l = Math.hypot(d[0] - c[0], d[1] - c[1]); kemerli(S, c, d, [z + 0.3, z + 6], [[l / 2, z + 0.32, l - 0.7, 4.6, 2, null, 0]], AK, 0.35); yuz(K, [...q[i], z + 5.7], [...q[(i + 1) % 8], z + 5.7], [...u[(i + 1) % 8], z + 7], [...u[i], z + 7], BIR); yuz(D, [...q[(i + 1) % 8], z + 5.6], [...q[i], z + 5.6], [...p[i], z + 5.9], [...d, z + 5.9], rk("#b98a5a"), 0.15); }); torna(K, m, [[5.3, z + 7], [4.4, z + 7.5], [4.1, z + 7.6]], 16, KUR, { uk: 6 }); kubbe(m, z + 7.6, 4.1, 2.6, 20, 5); alem(m, z + 10.1, 0.9, ALT); }
  return simgeAg(t, sahne, ...CAMI);
}
