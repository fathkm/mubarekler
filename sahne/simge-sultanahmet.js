// Sultanahmet Camii (Fatih, 1609-1617; Sedefkâr Mehmed Ağa), şehir simgesi: 100 m ile 2,6 km arasından görünen dış görünüş.
// Dayanak: plan, kubbe ve minare yerleri OpenStreetMap; kubbe tepesi 43 m, minareler 64 ve 54 m; kat düzeni ve şerefe sayıları (3-3-3-3-2-2) Wikimedia Commons fotoğraflarından.
// Eksenler: (0,0) ana kubbenin altı, x avludan kıbleye, y kuzeydoğuya (Sultan I. Ahmed'in türbesi o yanda).
import { takim, simgeAg, CAMI, rk, kar, cok, dk, ofset } from "./simge-yap.js";

const TAS = [0.92, 0.905, 0.88], TAS2 = [0.83, 0.81, 0.78], AK = [1.02, 1.0, 0.96], KUR = [0.8, 0.82, 0.84], GIR = [0.86, 0.84, 0.81], GOL = [0.5, 0.48, 0.46], PET = rk("#76726a"), KOYU = rk("#2b2c2c"), ALT = rk("#d9a02a"), MER = rk("#d8d2c6"), BIR = [1, 1, 1];
const DIP = -11, X1 = 27.2, Y1 = 27.9, YG = 32.2, HB = 18, X0 = -82.8, XI0 = -73.6, XI1 = -35.8, YA = 32.3, YI = 23.6, HA = 10, HS = 12.4, F = 0.6;

export function sultanahmetSimge({ yakin, sade, sahne }) {
  const t = takim(sade), { S, K, D, yuz, yan, kapak, kutu, silme, sacak, at, delikli, kusak, kemerli, torna, kubbe, alem, kubbeli, minare } = t, nk = yakin ? 1 : 0, cift = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const pen = (x, y, w, h) => [x, y, w, h, 2, PET, 0.55], alt = (x, y, w = 1.3, h = 2.3) => [x, y, w, h, 0, KOYU, 0.25];
  const kz = (k, u, v) => [[u, v], [-v, u], [-u, -v], [v, -u]][k]; // dört yöne çevir: u dışarı, v yana (saat yönünün tersi)
  const korkuluk = (a, b, h) => { const [L, q] = at(a, b), p = [q(0, 0), q(L, 0), q(L, 0, -0.3), q(0, 0, -0.3)].map((x) => x.slice(0, 2)); if (!yakin) return kutu(S, p, h, h + 0.95, AK); const n = Math.max(2, Math.round(L / 1.1)); kemerli(S, a, b, [h, h + 1], cift(n, (i) => [((i + 0.5) * L) / n, h + 0.18, (L / n) * 0.6, 0.6, 0]), AK, 0.26); kapak(S, p, h + 1, AK); };

  /* --- Harim gövdesi ve iki yandaki çift katlı galeriler --- */
  const G = dk(-X1, X1, -Y1, Y1); yan(S, G, DIP, 0, TAS2);
  for (const e of [-1, 1]) {
    const yd = (y, x0, x1) => (e < 0 ? [[x0, -y], [x1, -y], (x) => x - x0] : [[x1, y], [x0, y], (x) => x1 - x]), isn = (x0, x1, y0, y1) => (e > 0 ? dk(x0, x1, y0, y1) : dk(x0, x1, -y1, -y0)), [a, b, X] = yd(Y1, -X1, X1);
    delikli(S, a, b, [0, HB], [...[-22.5, -18.5, -13, -9, -4, 0, 4, 9, 13, 18.5, 22.5].map((x) => pen(X(x), 12.6, x % 4 ? 1.5 : 1.7, x % 4 ? 3 : 3.8))], TAS, 0.45);
    const x0 = -21, x1 = 21, L = x1 - x0, [c, d] = yd(YG, x0, x1), tab = isn(x0, x1, Y1, YG); yan(S, tab, DIP, F, AK); kapak(S, tab, F, AK); { const [p, q] = yd(Y1 + 0.35, x0, x1); delikli(S, p, q, [F, 10.4], [...cift(8, (i) => alt(((i + 0.5) * L) / 8, 1.8)), ...cift(12, (i) => alt(((i + 0.5) * L) / 12, 6.9, 1, 1.9))], GOL, 0.25); }
    kemerli(S, c, d, [F, 5.9], cift(9, (i) => [((i + 0.5) * L) / 9, F + 0.02, L / 9 - 0.55, 4.6, 2, null, 0]), AK, 0.45); kapak(S, tab, 5.9, AK); kemerli(S, c, d, [5.9, 9.4], cift(18, (i) => [((i + 0.5) * L) / 18, 6.7, L / 18 - 0.36, 2.2, 2, null, 0]), AK, 0.3);
    { const z = (x, y, h) => [x, e * y, h], P = [z(x0 - 0.5, YG + 1.2, 9.3), z(x1 + 0.5, YG + 1.2, 9.3), z(x1 + 0.5, Y1, 11.3), z(x0 - 0.5, Y1, 11.3)], o = e < 0 ? P : [P[1], P[0], P[3], P[2]]; yuz(K, ...o, BIR); yuz(D, ...o.map(([x, y, h]) => [x, y, h - 0.16]).reverse(), rk("#6b5a49")); yuz(K, [...o[0].slice(0, 2), 9.14], [...o[1].slice(0, 2), 9.14], o[1], o[0], KUR); }
    for (const [p0, p1] of [[-26.4, x0], [x1, 26.6]]) { const k = isn(p0, p1, Y1 - 0.1, YG + 0.4); yan(S, k, DIP, 11.6, TAS); silme(S, k, 11.6, 0.2, 0.2, AK); sacak(k, 11.8, 0.25); const m = [(p0 + p1) / 2, e * (Y1 + YG) / 2]; kubbeli(m, 12, 1.7, 1.5, 0.5, { n: 14, k: 4, ek: 0.2, renk: TAS, al: 0.6, alR: MER }); }
    korkuluk(...yd(Y1 + 0.15, -26.6, 26.6).slice(0, 2), HB + 0.35);
  }
  // Kıble duvarı: ortada mihrap çıkıntısı, dayanak ayakları
  delikli(S, [X1, -Y1], [X1, Y1], [0, HB], [-24, -20, -12, -8, -3.4, 0, 3.4, 8, 12, 20, 24].flatMap((y) => [...(Math.abs(y) > 4 ? [alt(y + Y1, 1.8), pen(y + Y1, 6.6, 1.3, 2.9)] : []), pen(y + Y1, 12.4, 1.4, 3.6)]), TAS, 0.45); for (const y of [-26.4, -16, 16, 26.4]) { const k = dk(X1 - 0.2, X1 + 2.2, y - 1.5, y + 1.5); yan(S, k, DIP, 16.4, TAS); sacak(k, 16.4, 0.2); }
  delikli(S, [-X1, Y1], [-X1, -Y1], [HA, HB], [-22, -16, -10, 10, 16, 22].map((y) => pen(Y1 - y, 13.4, 1.4, 2.8)), TAS, 0.45);
  silme(S, G, HB, 0.3, 0.4, AK); sacak(G, HB + 0.14, 0.42);

  /* --- Dört yarım kubbe, eksedralar, basamaklı kemerler --- */
  const T = 24.2, U = 15.9;
  for (let k = 0; k < 4; k++) {
    const m = kz(k, 15.4, 0), R = 10.6, N = yakin ? 18 : 14, f0 = -Math.PI / 2 + (k * Math.PI) / 2, P = (i, r = R) => { const a = f0 + (i / N) * Math.PI; return [m[0] + r * Math.cos(a), m[1] + r * Math.sin(a)]; }, yay = { a0: f0, a1: f0 + Math.PI };
    for (let i = 0; i < N; i++) { const a = P(i), b = P(i + 1); yuz(S, [...a, HB], [...b, HB], [...b, 21.6], [...a, 21.6], TAS); delikli(S, a, b, [21.6, 24.7], [pen(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, 22.1, 0.95, 2)], GIR, 0.3); }
    torna(K, m, [[R, 24.6], [R + 0.5, 24.7], [R + 0.5, 24.95], [R - 0.3, 25.3]], N * 2, KUR, { ...yay, uk: 9, sert: 1 }); kubbe(m, 25.2, R - 0.35, 4.6, 28, 7, yay);
    for (const [u, v, r] of k === 0 ? [[21.4, -9.6, 4.6], [21.4, 9.6, 4.6]] : [[21.4, -9.6, 4.6], [21.4, 9.6, 4.6], [23.2, 0, 4.3]]) kubbeli(kz(k, u, v), HB + 0.2, r, r * 0.6, 2.2, { kos: 12, n: 22, k: 5, ek: 0.35, pen: PET, renk: TAS });
    // basamaklı ağırlık kemeri
    const a = kz(k, U, -14.2), b = kz(k, U, 14.2), n = at(a, b)[1], W = 28.4, bas = [[14.2, 23.6], [12.6, 23.6], [12.6, 25], [11.2, 25], [11.2, 26.4], [9.8, 26.4], [9.8, 27.8], [8.2, 27.8], [8.2, 29.2], [6.2, 29.2], [6.2, 30.4]], O = [[0, HB], [W, HB], ...bas.map(([x, y]) => [W / 2 + x, y]), ...bas.slice().reverse().map(([x, y]) => [W / 2 - x, y])]; delikli(S, a, b, O, [], TAS); const ha = n(0, 0, -1.6).slice(0, 2), hb = n(W, 0, -1.6).slice(0, 2); delikli(S, hb, ha, O.map(([x, h]) => [W - x, h]).reverse(), [], TAS2);
    for (let i = 2; i < O.length - 1; i++) { const p = O[i], r = O[i + 1], yt = Math.abs(p[1] - r[1]) < 0.01; yuz(yt ? K : S, n(...p, 0), n(...p, -1.6), n(...r, -1.6), n(...r, 0), yt ? BIR : TAS); }
    // köşe: ağırlık kulesi ve küçük kubbe
    const q = kz(k, 15.8, 15.8), o = cok(q, 3.05, 8, Math.PI / 8); yan(S, o, HB, 30.4, TAS); silme(S, o, 26.6, 0.2, 0.12, AK); silme(S, o, 30.4, 0.25, 0.25, AK); kubbeli(q, 30.6, 2.8, 2.7, 0, { n: 20, k: 6, ek: 0.4, al: 0.85, alR: ALT }); kubbeli(kz(k, 22.2, 22.2), HB + 0.2, 3.7, 3.1, 2.4, { n: 22, k: 6, ek: 0.35, pen: PET, renk: TAS, al: 0.75, alR: MER });
    for (const v of [-13.2, 13.2]) { const c = kz(k, 21, v), z = cok(c, 1.15, 8, Math.PI / 8); yan(S, z, HB, 22.6, TAS); kubbeli(c, 22.6, 1.05, 1.1, 0, { n: 12, k: 4, ek: 0.2 }); }
  }
  kapak(K, dk(-14.4, 14.4, -14.4, 14.4), 23.4, BIR);

  /* --- Kasnak ve ana kubbe --- */
  { const N = 28, R = 12.5, o = [0, 0], y0 = 30.4, y1 = 35, kp = cok(o, R / Math.cos(Math.PI / N), N, Math.PI / N); torna(K, o, [[14.2, 23.4], [14.2, 29.7], [14.1, 29.9], [R - 0.1, 30.5]], 48, KUR, { uk: 22 });
    kp.forEach((a, i) => { const b = kp[(i + 1) % N]; delikli(S, a, b, [y0, y1], [pen(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, y0 + 0.8, 1.25, 3.2)], GIR, 0.35); }); for (let i = 0; i < N; i++) { const a = ((i + 0.5) / N) * 2 * Math.PI, u = [Math.cos(a), Math.sin(a)], k = [[R - 0.1, -0.4], [R + 1, -0.4], [R + 1, 0.4], [R - 0.1, 0.4]].map(([x, y]) => [u[0] * x - u[1] * y, u[1] * x + u[0] * y]); kutu(S, k, y0, y1 - 0.6, TAS, K, BIR); }
    torna(K, o, [[R, y1 - 0.2], [R + 0.85, y1], [R + 0.85, y1 + 0.25], [R - 0.2, y1 + 0.7]], 56, KUR, { uk: 26, sert: 1 }); kubbe(o, y1 + 0.6, R - 0.2, 7.5, yakin ? 84 : 56, 11); torna(D, o, [[1.25, 42.95], [0.95, 43.5], [0.35, 44.2], [0.14, 44.5], [0.55, 45], [0.55, 45.4], [0.13, 45.8], [0.36, 46.3], [0.1, 46.8], [0.22, 47.2], [0.02, 48.6]], 10, ALT); }

  /* --- Altı minare: harimin dört köşesinde üçer, avlu köşelerinde ikişer şerefe --- */
  const mn = (m, r, yB, ser, yK, tepe) => { const k = cok(m, r * 1.7, 8, Math.PI / 8); yan(S, k, DIP, yB * 0.75, TAS); silme(S, k, yB * 0.75, 0.25, 0.16, AK); yan(S, k, yB * 0.75 + 0.25, yB, TAS, cok(m, r * 1.05, 8, Math.PI / 8)); minare(m, yB, r, ser, yK, tepe, { r1: TAS, n: yakin ? 14 : 16, yiv: 1, nk, cik: 1.25, dar: 0.0028 }); };
  for (const x of [-26.6, 28.6]) for (const y of [-30.8, 30.2]) mn([x, y], 2.0, 14, [29, 38, 47], 53.6, 64); for (const y of [-31, 32]) mn([-82.2, y], 1.75, 11, [27.5, 36.5], 43.8, 54);

  /* --- Revaklı avlu: otuz kubbe --- */
  { const Av = dk(X0, -X1, -YA, YA); yan(S, Av, DIP, 0, TAS2); kapak(S, dk(X0 + 0.2, -X1, -YA + 0.2, YA - 0.2), F, kar(TAS2, 0.95));
    for (const e of [-1, 1]) { const [a, b] = e < 0 ? [[X0, -YA], [-X1, -YA]] : [[-X1, YA], [X0, YA]], L = -X1 - X0; delikli(S, a, b, [0, HA], cift(9, (i) => (i + 0.5) * (L / 9)).flatMap((x, i) => (i === 4 ? [[x, F, 2.8, 6, 2, rk("#4a3c2c"), 0.3]] : [alt(x, 1.8), pen(x, 6.1, 1.3, 2.4)])), TAS, 0.5); korkuluk(e < 0 ? [X0 + 2, -YA - 0.1] : [-X1 - 1, YA + 0.1], e < 0 ? [-X1 - 1, -YA - 0.1] : [X0 + 2, YA + 0.1], HA + 0.15);
      const g = e < 0 ? [[-X1, -YA + 0.6], [X0, -YA + 0.6]] : [[X0, YA - 0.6], [-X1, YA - 0.6]]; yuz(S, [...g[0], F], [...g[1], F], [...g[1], HA], [...g[0], HA], GOL);
      const h = e < 0 ? [[X0, -5.4], [X0, -YA]] : [[X0, YA], [X0, 5.4]]; delikli(S, ...h, [0, HA], cift(4, (i) => 2.6 + i * 6.6).flatMap((x) => [alt(x + (e < 0 ? 1.4 : 1.6), 1.8), pen(x + (e < 0 ? 1.4 : 1.6), 6.1, 1.3, 2.4)]), TAS, 0.5); korkuluk([h[0][0] - 0.1, h[0][1] - (e > 0 ? 2 : 0)], [h[1][0] - 0.1, h[1][1] + (e < 0 ? 2 : 0)], HA + 0.15); }
    yuz(S, [X0 + 0.6, -YA, F], [X0 + 0.6, YA, F], [X0 + 0.6, YA, HA], [X0 + 0.6, -YA, HA], GOL); delikli(S, [-X1 - 0.5, YA], [-X1 - 0.5, -YA], [F, HS], [[YA, F + 0.02, 3.4, 8.2, 2, rk("#4c473e"), 0.3], ...[-26, -19, -12, -6, 6, 12, 19, 26].map((y) => alt(y + YA, 1.8))], GOL, 0.35);
    for (const p of [dk(XI0, XI1, YI, YA), dk(XI0, XI1, -YA, -YI), dk(X0, XI0, -YA, YA)]) sacak(p, HA, 0.02); { const p = dk(XI1, -X1, -YA, YA); yan(S, p, HA - 0.3, HS, TAS); silme(S, p, HS - 0.2, 0.2, 0.25, AK); sacak(p, HS, 0.3); }
    const gy = (2 * YI) / 7, gx = (XI1 - XI0) / 6, A7 = (H) => cift(7, (i) => [gy * (i + 0.5), F + 0.02, gy - 0.85, H, 2, null, 0]), A6 = cift(6, (i) => [gx * (i + 0.5), F + 0.02, gx - 0.85, 7.8, 2, null, 0]);
    kemerli(S, [XI1, YI], [XI1, -YI], [F, HS], A7(9.4), TAS, 0.7); kemerli(S, [XI0, -YI], [XI0, YI], [F, HA], A7(7.8), TAS, 0.7); kemerli(S, [XI1, -YI], [XI0, -YI].map((v) => v), [F, HA], A6, TAS, 0.7); kemerli(S, [XI0, YI], [XI1, YI], [F, HA], A6, TAS, 0.7);
    const kb = (x, y, h, kas = 0.5, r = 2.6) => kubbeli([x, y], h + 0.12, r, 1.9, kas, { n: yakin ? 20 : 14, k: yakin ? 5 : 4, ek: 0.3, renk: TAS, al: nk * 0.65, alR: MER }); const yy = cift(9, (i) => (i === 0 ? -(YI + YA) / 2 : i === 8 ? (YI + YA) / 2 : -YI + gy * (i - 0.5)));
    yy.forEach((y, i) => { kb((XI1 - X1) / 2, y, HS, i === 4 ? 1.4 : 0.5, i === 4 ? 2.8 : 2.6); if (i !== 4) kb((X0 + XI0) / 2, y, HA); }); for (let i = 0; i < 6; i++) for (const e of [-1, 1]) kb(XI0 + gx * (i + 0.5), (e * (YI + YA)) / 2, HA);
    { // taçkapı
      const w = 5.4, d1 = X0 - 1.6, H = 15.4, Tk = dk(d1, XI0 - 1, -w, w); yan(S, Tk, DIP, 0, TAS2); delikli(S, [d1, w], [d1, -w], [0, H], [[w, F, 3.6, 10.6, 2, null, 0], alt(1.5, 7, 0.9, 1.7), alt(2 * w - 1.5, 7, 0.9, 1.7)], AK, 1.2); delikli(S, [d1 + 1.2, 2.3], [d1 + 1.2, -2.3], [0, 11.8], [[2.3, F, 2.5, 4.6, 1, KOYU, 0.3]], kar(GIR, 0.85), 0.4); kusak(S, [d1, w], [d1, -w], [w, F, 3.6, 10.6, 2], 0.6, 0.2, AK); for (const [a, b] of [[[d1, -w], [XI0 - 1, -w]], [[XI0 - 1, w], [d1, w]], [[XI0 - 1, -w], [XI0 - 1, w]]]) yuz(S, [...a, 0], [...b, 0], [...b, H], [...a, H], TAS); silme(S, Tk, H - 0.2, 0.25, 0.3, AK); sacak(Tk, H, 0.35); kubbeli([(d1 + XI0 - 1) / 2, 0], H + 0.15, 2.9, 2.5, 1.7, { n: 20, k: 6, ek: 0.35, renk: TAS, al: 0.8, alR: MER }); for (let i = 0; i < 4; i++) kutu(S, dk(d1 - 2 + i * 0.45, d1, -4 + i * 0.25, 4 - i * 0.25), DIP, -0.35 + i * 0.22, AK); }
    { const m = [(XI0 + XI1) / 2, 0], p = cok(m, 2.9, 6, 0.52); p.forEach((c, i) => { const d = p[(i + 1) % 6]; kemerli(S, c, d, [F, 5], [[Math.hypot(d[0] - c[0], d[1] - c[1]) / 2, F + 0.02, 2.2, 3.5, 2, null, 0]], AK, 0.3); }); torna(S, m, [[1.7, F], [1.7, 2.4], [1.3, 2.8]], 12, AK, { uk: 2 }); const q = ofset(p, 0.35); yan(K, q, 4.95, 5.2, KUR); kapak(K, q, 5.2, BIR); kubbe(m, 5.2, 2.6, 1.7, 18, 5); alem(m, 6.8, 0.7, MER); } }
  return simgeAg(t, sahne, ...CAMI);
}
