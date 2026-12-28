// Edirne Selimiye Camii (Mimar Sinan, 1568-1575), şehir simgesi: 50 m ile 2,6 km arasından görünen dış görünüş.
// Dayanak: yer, yön, kubbe merkezi ve oturum OpenStreetMap; ayak, minare, revak kubbesi yerleri avludaki plan levhasının fotoğrafından; cephe katları Wikimedia Commons fotoğraflarından
// ("Edirne Selimiye 024/028/029", "Edirne (15279589688)", "Edirne (15279651687)", "Edirne (15443130846)"). Kubbe içten 43,3 m, minareler 70,9 m; ara kat yükseklikleri fotoğraf oranından tahmindir.
// Eksenler: (0,0) ana kubbenin altı, x avludan kıbleye, y kuzeydoğuya.
import { takim, simgeAg, CAMI, rk, kar, cok, dk, ofset } from "./simge-yap.js";

const TAS = [1.03, 0.94, 0.8], TAS2 = [0.93, 0.85, 0.73], AK = [1.1, 1.03, 0.92], GIR = [0.96, 0.88, 0.75], GOL = [0.52, 0.48, 0.43], KIR = [0.88, 0.5, 0.42], KK = [0.5, 0.52, 0.57], KUR = [0.82, 0.84, 0.86], BIR = [1, 1, 1], PET = rk("#7b776d"), KOYU = rk("#2b2c2c"), KAPI = rk("#4a3627"), ALT = rk("#d9a02a"), MER = rk("#d8d2c6");
const PI = Math.PI, DIP = -8, HA = 20, HB = 26.9, HO = 33.6, HK = 17, BX = 20.5, BY = 23.7, YA = 28.6, F = 0.9, HR = 11.6, HS = 15.2, X0 = -65.4, XI0 = -55.2, XI1 = -33.4, XS = -23.6, YR = 29.2, YI = 17.6;

export function selimiyeSimge({ yakin, sade, sahne }) {
  const t = takim(sade), { S, K, D, yuz, yan, kapak, kutu, silme, sacak, at, delikli, kusak, kemerli, torna, kubbe, alem, kubbeli, minare } = t, nk = yakin ? 1 : 0, dizi = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const pen = (x, y, w, h) => [x, y, w, h, 1, PET, 0.55], alt = (x, y, w = 1.3, h = 2.3) => [x, y, w, h, 0, KOYU, 0.25];
  const kz = (k, u, v) => [[u, v], [-v, u], [-u, -v], [v, -u]][k], kk = (k, u0, u1, v0, v1) => [kz(k, u0, v0), kz(k, u1, v0), kz(k, u1, v1), kz(k, u0, v1)]; // u dışarı, v yana
  const korkuluk = (a, b, h) => { const [L, q] = at(a, b), p = [q(0, 0), q(L, 0), q(L, 0, -0.3), q(0, 0, -0.3)].map((x) => x.slice(0, 2)); if (!yakin) return kutu(S, p, h, h + 1, AK); const n = Math.max(2, Math.round(L / 1.1)); kemerli(S, a, b, [h, h + 1.05], dizi(n, (i) => [((i + 0.5) * L) / n, h + 0.18, (L / n) * 0.6, 0.62, 0]), AK, 0.26); kapak(S, p, h + 1.05, AK); };
  // Kemer içinde iki sıra pencereli alınlık: g yarım genişlik, y taban
  const alinlik = (a, b, H, L, r = TAS) => { const q = at(a, b)[1]; delikli(S, a, b, H, L.map(([x, g, y]) => [x, y, g * 2, g + 0.05, 1, null, 0]), r, 0.55); for (const [x, g, y] of L) { kusak(S, a, b, [x, y, g * 2, g + 0.05, 1], 0.75, 0.16, AK); const c = q(x - g, 0, -0.55).slice(0, 2), d = q(x + g, 0, -0.55).slice(0, 2), n = g > 4.6 ? 8 : 6, s = (g * 1.88) / n; delikli(S, c, d, [y - 0.1, y + g + 0.2], [...dizi(n, (i) => pen(g + (i - (n - 1) / 2) * s, y + 0.2, s * 0.64, 1.05)), ...dizi(n - 2, (i) => { const v = Math.abs(i - (n - 3) / 2); return pen(g + (i - (n - 3) / 2) * s, y + 1.75, s * 0.64, (v > 2 ? 1.15 : v > 1 ? 1.7 : 2.05) * (g / 5.1)); })], GIR, 0.32); } };

  /* --- Alt kütle: yan cephelerde üç sıra pencere, merdivenli kapılar, üstte korkuluk --- */
  { const x0 = -22.5, x1 = 21.6, L = x1 - x0;
    for (const e of [1, -1]) { const [a, b, X] = e < 0 ? [[x0, -YA], [x1, -YA], (x) => x - x0] : [[x1, YA], [x0, YA], (x) => x1 - x], kp = [-12.7, 10.3], bol = [-15.2, 0, 15.2]; yuz(S, [...a, DIP], [...b, DIP], [...b, 0], [...a, 0], TAS2);
      const ut = bol.flatMap((c) => [-3, 0, 3].map((d) => [X(c + d), 16.1, 2, 1.75, 1, PET, 0.5])), al = bol.flatMap((c) => [-3, 0, 3].map((d) => alt(X(c + d), 11.4, 1.3, 2.5))), zm = [-19.4, -5.6, -1.9, 1.9, 5.2, 17.6].flatMap((x) => [alt(X(x), 2.4, 1.4, 2.5), pen(X(x), 6.6, 1.4, 2.4)]);
      delikli(S, a, b, [0, HA], [...ut, ...al, ...zm, ...kp.map((x) => [X(x), F, 4, 7.8, 2, null, 0])], TAS, 0.5); if (yakin) for (const w of ut) kusak(S, a, b, w, 0.42, 0.06, KIR);
      const q = at(a, b)[1]; for (const x of kp) { delikli(S, q(X(x) - 2, 0, -0.5).slice(0, 2), q(X(x) + 2, 0, -0.5).slice(0, 2), [F - 0.1, 9], [[2, F, 2.1, 4, 1, KAPI, 0.35]], GIR, 0.3); for (let i = 0; i < 5; i++) kutu(S, e > 0 ? dk(x - 3 + i * 0.2, x + 3 - i * 0.2, YA, YA + 2.6 - i * 0.5) : dk(x - 3 + i * 0.2, x + 3 - i * 0.2, -YA - 2.6 + i * 0.5, -YA), DIP, 0.1 + i * 0.2, AK); }
      silme(S, e > 0 ? dk(x0, x1, YA - 1, YA) : dk(x0, x1, -YA, -YA + 1), HA - 0.25, 0.25, 0.2, AK); korkuluk(...(e < 0 ? [[x0, -YA - 0.05], [x1, -YA - 0.05]] : [[x1, YA + 0.05], [x0, YA + 0.05]]), HA);
      for (const c of [-7.3, 7.3]) { const p = kk(e > 0 ? 1 : 3, BY - 1, YA + 1.1, -c - 2.35, -c + 2.35); yan(S, p, DIP, 23.2, TAS); silme(S, p, 23.2, 0.25, 0.22, AK); sacak(p, 23.45, 0.3); const U = ofset(p, 0.2); yan(K, U, 23.6, 24.6, BIR, ofset(p, -2)); const m = [c, e * (YA + 1.1)], o = e < 0 ? [[m[0] - 2.35, m[1]], [m[0] + 2.35, m[1]]] : [[m[0] + 2.35, m[1]], [m[0] - 2.35, m[1]]]; if (yakin) { const z = at(...o)[1], ser = (x, y, w, h) => yuz(S, z(x, y, 0.03), z(x + w, y, 0.03), z(x + w, y + h, 0.03), z(x, y + h, 0.03), KIR); ser(1.25, 20.6, 2.2, 0.2); ser(1.25, 20.8, 0.2, 1); ser(3.25, 20.8, 0.2, 1); ser(1.45, 21.6, 0.7, 0.2); ser(2.55, 21.6, 0.7, 0.2); ser(2, 21.8, 0.2, 0.8); ser(2.5, 21.8, 0.2, 0.8); ser(2, 22.6, 0.7, 0.2); } delikli(D, at(...o)[1](1.75, 0, 0.03).slice(0, 2), at(...o)[1](2.95, 0, 0.03).slice(0, 2), [17.2, 19], [], PET); }
    }
    kapak(K, dk(x0, x1, -YA + 0.2, YA - 0.2), HA + 0.02, BIR);
    // Kıble yönündeki alçak odalar
    for (const e of [1, -1]) { const p = e > 0 ? dk(BX, 25, 8.5, 27) : dk(BX, 25, -27, -8.5); yan(S, p, DIP, 0, TAS2); delikli(S, [25, e > 0 ? 8.5 : -27], [25, e > 0 ? 27 : -8.5], [0, HK], [2.6, 6.8, 11, 15.4].flatMap((v) => [alt(v, 2.4), pen(v, 7.2, 1.35, 2.5), pen(v, 12.4, 1.35, 2.3)]), TAS, 0.45); p.forEach((c, i) => { const d = p[(i + 1) % 4]; if (i !== 1) yuz(S, [...c, 0], [...d, 0], [...d, HK], [...c, HK], TAS); }); silme(S, p, HK, 0.2, 0.2, AK); sacak(p, HK + 0.2, 0.28); }
  }

  /* --- Orta kat: dört yönde büyük kemerli alınlıklar --- */
  for (let k = 0; k < 4; k++) {
    const u = k % 2 ? BY : BX, w = k % 2 ? BX : BY, c = k % 2 ? 15 : 16.4, g = k % 2 ? 4.2 : 4.6, a = kz(k, u, -w), b = kz(k, u, w), y0 = k % 2 ? HA + 0.45 : k === 0 ? 18.6 : 20.45;
    yuz(S, [...a, 12], [...b, 12], [...b, k === 0 ? 17 : HA], [...a, k === 0 ? 17 : HA], TAS); alinlik(a, b, [k === 0 ? 17 : HA, HB], [[w - c, g, y0], ...(k ? [[w, 5.1, HA + 0.45]] : []), [w + c, g, y0]]);
    for (const v of [-7.3, 7.3]) { // iç payandalar: kademeli, kurşun örtülü
      const p = kk(k, 16, u + 0.5, v - 2.35, v + 2.35); if (k % 2 === 0) { yan(S, kk(k, 16, u + 2.2, v - 2.1, v + 2.1), 10, 22.5, TAS); sacak(kk(k, 16, u + 2.2, v - 2.1, v + 2.1), 22.5, 0.25); } const q = [kz(k, u + 0.5, v - 2.35), kz(k, u + 0.5, v + 2.35)]; yan(S, p, 22, HB, TAS); delikli(D, at(...q)[1](1.95, 0, 0.03).slice(0, 2), at(...q)[1](2.75, 0, 0.03).slice(0, 2), [24.7, 26], [], KOYU); silme(S, p, HB, 0.3, 0.35, AK); sacak(p, HB + 0.3, 0.42);
      const r = kk(k, 15.5, 20.2, v - 1.5, v + 1.5); yan(S, r, HB, 31.6, TAS); const z = ofset(r, 0.12), h = (i, y) => [...z[i], y]; yuz(K, h(1, 31.5), h(2, 31.5), h(3, 33.7), h(0, 33.7), BIR); yuz(S, h(0, 31.5), h(1, 31.5), h(1, 31.5), h(0, 33.7), TAS); yuz(S, h(2, 31.5), h(3, 31.5), h(3, 33.7), h(2, 31.5), TAS); }
  }
  { const G = dk(-BX, BX, -BY, BY); silme(S, G, HB, 0.3, 0.35, AK); sacak(G, HB + 0.16, 0.42); }

  /* --- Sekizgen gövde: dört yönde üst alınlıklar, köşegenlerde yarım kubbeler, köşelerde sekiz ağırlık kulesi --- */
  { const R8 = 18.7, p = cok([0, 0], R8, 8, PI / 8); p.forEach((a, i) => { const b = p[(i + 1) % 8], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (i % 2) alinlik(a, b, [HB, HO], [[L / 2, 5.1, HB + 0.4]]); else yuz(S, [...a, HB], [...b, HB], [...b, HO], [...a, HO], TAS); });
    silme(S, p, HO, 0.35, 0.4, AK); sacak(p, HO + 0.3, 0.45);
    for (let i = 0; i < 4; i++) { const f = PI / 4 + (i * PI) / 2, d = [Math.cos(f), Math.sin(f)]; kubbeli([d[0] * 16.2, d[1] * 16.2], HB + 0.3, 5.7, 2.9, 2.5, { kos: 16, n: 30, k: 6, ek: 0.35, pen: PET, renk: TAS });
      for (let j = 0; j < 5 * nk; j++) for (const e of [-1, 1]) { const v = 5.9 - j * 1.05, m = [d[0] * 17.9 - d[1] * v * e, d[1] * 17.9 + d[0] * v * e], q = [[-0.9, -0.53], [0.9, -0.53], [0.9, 0.53], [-0.9, 0.53]].map(([x, y]) => [m[0] + d[0] * x - d[1] * y, m[1] + d[1] * x + d[0] * y]); kutu(S, q, HB, 30.3 + j * 0.62, TAS2, K, BIR); } }
    for (const m of cok([0, 0], 18.35, 8, PI / 8)) { const o = cok(m, 2.15, 8, PI / 8); yan(S, cok(m, 2.35, 8, PI / 8), HB, HO + 0.4, TAS); yan(K, o, HO + 0.3, 38.6, KK); silme(K, o, 38.6, 0.2, 0.22, KUR); torna(K, m, [[2.42, 38.75], [2.2, 39.3], [1.65, 40.2], [0.95, 41.2], [0.3, 42.1], [0.04, 42.4]], 16, BIR, { uk: 6 }); alem(m, 42.2, 0.75, ALT); } }

  /* --- Kasnak ve 31 metrelik kubbe: 32 pencere --- */
  { const o = [0, 0], N = 40, R = 16.4, y1 = 37.9, kp = cok(o, R / Math.cos(PI / N), N, PI / 8 - PI / N + (2 * PI) / N / 2); kp.forEach((a, i) => { const b = kp[(i + 1) % N], l = Math.hypot(b[0] - a[0], b[1] - a[1]), kose = i % 5 === 4; kose ? yuz(K, [...a, HO], [...b, HO], [...b, y1], [...a, y1], KK) : delikli(K, a, b, [HO, y1], [pen(l / 2, HO + 0.55, 1.2, 3.1)], KK, 0.4);
      { const u = [a[0] / Math.hypot(...a), a[1] / Math.hypot(...a)], q = [[R - 0.1, -0.45], [R + 0.85, -0.45], [R + 0.85, 0.45], [R - 0.1, 0.45]].map(([x, y]) => [u[0] * x - u[1] * y, u[1] * x + u[0] * y]); kutu(K, q, HO, y1 + 0.1, KK, K, KUR); } });
    torna(K, o, [[R, y1 - 0.15], [R + 0.45, y1], [R + 0.45, y1 + 0.25], [15.4, y1 + 0.7]], 64, KUR, { uk: 28, sert: 1 }); kubbe(o, y1 + 0.55, 15.5, 6.9, yakin ? 96 : 64, 12);
    torna(D, o, [[1.5, 45.15], [1.1, 45.7], [0.4, 46.4], [0.16, 46.8], [0.62, 47.3], [0.62, 47.7], [0.15, 48.2], [0.42, 48.7], [0.12, 49.2], [0.26, 49.6], [0.02, 51.2]], 10, ALT); }

  /* --- Mihrap çıkıntısı ve yarım kubbesi --- */
  { const p = [[17, -9.2], [24.2, -9.2], [27.6, -5.9], [27.6, 5.9], [24.2, 9.2], [17, 9.2]]; yan(S, p, DIP, 0, TAS2); for (let i = 0; i < 5; i++) { const a = p[i], b = p[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), w = i === 2 ? [[2.6, 12.6, 2.6, 2.6, 2, PET, 0.5], [L - 2.6, 12.6, 2.6, 2.6, 2, PET, 0.5], alt(2.6, 3), alt(L - 2.6, 3), pen(2.6, 7.6, 1.4, 2.6), pen(L - 2.6, 7.6, 1.4, 2.6)] : i === 1 || i === 3 ? [alt(L / 2, 3), pen(L / 2, 7.6, 1.4, 2.6)] : []; delikli(S, a, b, [0, 19], w, TAS, 0.5); if (i === 2 && yakin) for (const q of w.slice(0, 2)) kusak(S, a, b, q, 0.7, 0.08, KIR); }
    silme(S, p, 19, 0.3, 0.35, AK); sacak(p, 19.25, 0.42); const m = [17.6, 0], N = 12, h = dizi(N + 1, (i) => { const f = -PI / 2 + (i / N) * PI; return [m[0] + 7.9 * Math.cos(f), m[1] + 7.9 * Math.sin(f)]; }); for (let i = 0; i < N; i++) delikli(S, h[i], h[i + 1], [19.4, 22.4], i % 2 ? [pen(1.03, 19.9, 0.95, 1.9)] : [], TAS, 0.3);
    const yay = { a0: -PI / 2, a1: PI / 2 }; torna(K, m, [[7.9, 22.3], [8.35, 22.4], [8.35, 22.65], [7.6, 22.95]], 24, KUR, { ...yay, uk: 7, sert: 1 }); kubbe(m, 22.85, 7.6, 3.5, 24, 6, yay); }

  /* --- Harimin dört köşesinde üçer şerefeli, yivli dört minare --- */
  for (const x of [-21.1, 21.1]) for (const y of [-27.8, 27.8]) { const m = [x, y], k = cok(m, 3.55, 8, PI / 8); yan(S, k, DIP, 19.4, TAS); silme(S, k, 19.4, 0.3, 0.2, AK); torna(S, m, [[3.3, 19.7], [2.75, 20.8], [2.2, 22.4]], 16, TAS, { uk: 4 }); minare(m, 22.3, 2.0, [30.2, 40, 49.6], 57.6, 69, { r1: TAS, n: yakin ? 16 : 14, yiv: 1, nk, cik: 1.3, dar: 0.0046, kul: [0.62, 0.65, 0.7] }); }

  /* --- Revaklı avlu: 5 + 6 + 7 = on sekiz kubbe --- */
  { const Av = dk(X0, XS, -YR, YR), C5 = [-23.6, -13.8, 0, 13.8, 23.6], C7 = [-23.5, -14.9, -7.5, 0, 7.5, 14.9, 23.5], C3 = [-36.8, -44.5, -52.2]; yan(S, Av, DIP, 0, TAS2); kapak(S, dk(X0 + 0.2, XS, -YR + 0.2, YR - 0.2), F, kar(TAS2, 0.95));
    for (const e of [-1, 1]) { const [a, b, X] = e < 0 ? [[X0, -YR], [XS, -YR], (x) => x - X0] : [[XS, YR], [X0, YR], (x) => XS - x]; delikli(S, a, b, [0, HR], [...[-61.6, -57.6, -52.2, -47, -42.4, -31, -27].flatMap((x) => [alt(X(x), 2.2), pen(X(x), 7, 1.3, 2.4)]), [X(-36.8), F, 3, 7, 2, KAPI, 0.3]], TAS, 0.5); for (let i = 0; i < 5; i++) kutu(S, e > 0 ? dk(-39.8 + i * 0.2, -33.8 - i * 0.2, YR, YR + 2.4 - i * 0.45) : dk(-39.8 + i * 0.2, -33.8 - i * 0.2, -YR - 2.4 + i * 0.45, -YR), DIP, 0.1 + i * 0.2, AK);
      yuz(S, ...((q) => [[...q[0], F], [...q[1], F], [...q[1], HR], [...q[0], HR]])(e < 0 ? [[XS, -YR + 0.6], [X0, -YR + 0.6]] : [[X0, YR - 0.6], [XS, YR - 0.6]]), GOL);
      const h = e < 0 ? [[X0, -4.4], [X0, -YR]] : [[X0, YR], [X0, 4.4]]; delikli(S, ...h, [0, HR], [3, 8.6, 14, 20.6].flatMap((v) => { const x = e > 0 ? YR - 4.4 - v : v; return [alt(x, 2.2), pen(x, 7, 1.3, 2.4)]; }), TAS, 0.5); }
    yuz(S, [X0 + 0.6, -YR, F], [X0 + 0.6, YR, F], [X0 + 0.6, YR, HR], [X0 + 0.6, -YR, HR], GOL); delikli(S, [XS - 0.3, YR], [XS - 0.3, -YR], [F, HS], [[YR, F + 0.02, 3.4, 9.5, 2, KAPI, 0.35], ...[-25, -21, -15.5, -11.5, 11.5, 15.5, 21, 25].map((y) => alt(y + YR, 2.1))], GOL, 0.35);
    for (const p of [dk(XI0, XI1, YI, YR), dk(XI0, XI1, -YR, -YI), dk(X0, XI0, -YR, YR)]) { silme(S, p, HR - 0.2, 0.2, 0.12, AK); sacak(p, HR, 0.16); } { const p = dk(XI1, XS + 1, -YR, YR); yan(S, p, HR - 0.3, HS, TAS); silme(S, p, HS - 0.2, 0.2, 0.25, AK); sacak(p, HS, 0.3); }
    const iki = (a, b, H, L) => { kemerli(S, a, b, H, L, TAS, 0.7); if (yakin) for (const w of L) kusak(S, a, b, w, 0.55, 0.05, KIR); }; // kırmızı-beyaz örgülü kemerler
    iki([XI1, YI], [XI1, -YI], [F, HS], [[3.75, F + 0.02, 6.4, 9.6, 2, null, 0], [9.6, F + 0.02, 3.6, 7.6, 2, null, 0], [YI, F + 0.02, 7.6, 11.4, 2, null, 0], [2 * YI - 9.6, F + 0.02, 3.6, 7.6, 2, null, 0], [2 * YI - 3.75, F + 0.02, 6.4, 9.6, 2, null, 0]]);
    const g5 = (2 * YI) / 5, g3 = (XI1 - XI0) / 3, A = (n, g) => dizi(n, (i) => [g * (i + 0.5), F + 0.02, g - 0.9, 8.6, 2, null, 0]); iki([XI0, -YI], [XI0, YI], [F, HR], A(5, g5)); iki([XI1, -YI], [XI0, -YI], [F, HR], A(3, g3)); iki([XI0, YI], [XI1, YI], [F, HR], A(3, g3));
    const kb = (x, y, h, r, H, kas) => kubbeli([x, y], h + 0.12, r, H, kas, { n: yakin ? 24 : 16, k: yakin ? 6 : 4, ek: 0.3, renk: TAS, al: nk * 0.7, alR: ALT }); for (const y of C5) kb(-28.4, y, HS, y ? 3.9 : 4.1, y ? 2.8 : 3.1, y ? 0.7 : 1.7); for (const y of C7) kb(-60.1, y, HR, 3.2, 2.3, y ? 0.6 : 1.4); for (const x of C3) for (const e of [-1, 1]) kb(x, e * 23.5, HR, 3.2, 2.3, 0.6);
    { // taçkapı ve ortadaki üstü açık şadırvan
      const w = 4.5, d1 = X0 - 1.3, H = 13.6, T = dk(d1, X0 + 1.5, -w, w); yan(S, T, DIP, 0, TAS2); delikli(S, [d1, w], [d1, -w], [0, H], [[w, F, 3.8, 9.8, 2, null, 0]], AK, 1.1); delikli(S, [d1 + 1.1, 2.2], [d1 + 1.1, -2.2], [0, 11], [[2.2, F, 2.4, 4.4, 1, KAPI, 0.3]], kar(GIR, 0.88), 0.4); kusak(S, [d1, w], [d1, -w], [w, F, 3.8, 9.8, 2], 0.55, 0.15, AK); for (const [a, b] of [[[d1, -w], [X0 + 1.5, -w]], [[X0 + 1.5, w], [d1, w]], [[X0 + 1.5, -w], [X0 + 1.5, w]]]) yuz(S, [...a, 0], [...b, 0], [...b, H], [...a, H], TAS); silme(S, T, H - 0.2, 0.25, 0.25, AK); sacak(T, H, 0.3); for (let i = 0; i < 5; i++) kutu(S, dk(d1 - 2.6 + i * 0.5, d1, -3.8 + i * 0.25, 3.8 - i * 0.25), DIP, 0.1 + i * 0.2, AK);
      const m = [-44.6, 0], p = cok(m, 3.1, 16); yan(S, p, F, F + 1.9, AK); silme(S, p, F + 1.9, 0.2, 0.15, AK); kapak(D, cok(m, 2.7, 16), F + 1.7, rk("#6d8a8f")); yan(S, cok(m, 2.7, 16).reverse(), F + 1.7, F + 2.1, AK); kapak(S, p, F + 1.68, AK); } }
  return simgeAg(t, sahne, ...CAMI);
}
