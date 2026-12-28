// Bursa Ulu Camii (1396-1399), şehir simgesi: 130 m ile 2,6 km arasından görünen dış görünüş.
// Dayanak: yer, yön ve oturum OpenStreetMap (yaklaşık 69 x 57 m, 5 x 4 = yirmi kubbe); cephe düzeni, kasnak basamakları, minareler Wikimedia Commons fotoğraflarından
// ("Tarihi Ulu Cami", "Bursa Ulu Cami 2024", "Bursa Ulu Cami Kaleden Görünümü", "BURSA ULUCAMİ KARLI VAKİTLER"). Yükseklikler fotoğraf oranından tahmindir (saçak 15,5 m, minare 49 m).
// Eksenler: (0,0) yapının ortası, x doğuya, y taçkapının baktığı kuzeye.
import { takim, simgeAg, CAMI, rk, kar, cok, dk, ofset } from "./simge-yap.js";

const TAS = [1.06, 0.95, 0.82], TAS2 = [0.95, 0.85, 0.74], GIR = [0.98, 0.87, 0.74], AK = [1.12, 1.1, 1.06], SARI = [1.24, 1.08, 0.74], TUG = [1.02, 0.74, 0.52], TUG2 = [0.9, 0.64, 0.45], KUR = [0.82, 0.84, 0.86], KAFES = rk("#8a857a"), KOYU = rk("#2b2c2c"), AHS = rk("#5a3a28"), CAM = rk("#8fa6b0"), MER = rk("#d8d2c6"), KUL = [0.62, 0.62, 0.52];
const W = 34.7, B = 28.6, H = 15.5, DIP = -8, GX = 13.1, GY = 13.5;

export function bursaUluSimge({ yakin, sade, sahne, zemin }) {
  const t = takim(sade), { S, K, D, yuz, uc, yan, kapak, kutu, silme, sacak, at, delikli, kusak, kemerli, torna, kubbe, alem, kubbeli } = t, dizi = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const G = dk(-W, W, -B, B); yan(S, G, DIP, 0, TAS2);
  const ince = yakin ? 0.32 : 0.24;

  /* --- Cepheler: her bölümde bir sivri sağır kemer, içinde üstte çift pencere, altta küçük nişler --- */
  const cephe = (a, b, orta, yer) => {
    const kw = 8.7, KM = orta.map((x) => [x, 1.4, kw, 12.9, 2, null, 0]); delikli(S, a, b, [0, H], KM, TAS, ince); const q = at(a, b)[1];
    for (const k of KM) { const x0 = k[0] - kw / 2, c = q(x0, 0, -ince).slice(0, 2), d = q(x0 + kw, 0, -ince).slice(0, 2), m = kw / 2; if (yakin) kusak(S, a, b, k, 0.4, 0.07, TAS2);
      const alt = yer === "kuzey" ? [[m, 2.1, 1.5, 2.6, 0, KOYU, 0.3]] : [[m - 2.2, 1.7, 1.7, 2.3, 1, KOYU, 0.25], [m + 2.2, 1.7, 1.7, 2.3, 1, KOYU, 0.25]];
      delikli(S, c, d, [1.3, 14.4], [[m - 1.75, 8, 1.75, 3.9, 1, KAFES, 0.55], [m + 1.75, 8, 1.75, 3.9, 1, KAFES, 0.55], ...alt], GIR, 0.3);
      if (yakin && yer === "kuzey") kusak(S, c, d, [m, 2, 2.5, 4.1, 2], 0.45, 0.16, TAS2); }
  };
  const bes = [-2, -1, 0, 1, 2].map((i) => i * GX), dort = [-1.5, -0.5, 0.5, 1.5].map((i) => i * GY);
  cephe([-W, -B], [W, -B], bes.map((x) => x + W), "guney"); cephe([W, -B], [W, B], dort.map((y) => y + B), "yan"); cephe([-W, B], [-W, -B], dort.map((y) => B - y), "yan"); cephe([W, B], [-W, B], bes.filter((x) => x).map((x) => W - x), "kuzey");
  silme(S, G, H - 0.25, 0.25, 0.3, TAS2); sacak(G, H + 0.03, 0.55);
  { const a = ofset(G, 0.5), b = ofset(G, -2.6); yan(K, a, H + 0.19, H + 1.15, [1, 1, 1], b); kapak(K, b, H + 1.15, [1, 1, 1]); }
  if (yakin) for (const [a, b, L] of [[[-W, -B], [W, -B], bes.map((x) => x + W + GX / 2)], [[-W, B], [-W, -B], dort.map((y) => B - y + GY / 2)], [[W, -B], [W, B], dort.map((y) => y + B + GY / 2)]]) { const q = at(a, b)[1]; for (const x of L.slice(0, -1)) kutu(S, [q(x - 0.16, 0, 0), q(x + 0.16, 0, 0), q(x + 0.16, 0, 0.95), q(x - 0.16, 0, 0.95)].map((p) => p.slice(0, 2)).reverse(), 13.4, 13.75, AK); } // çörtenler
  yan(S, ofset(dk(-W, W, B - 1, B), 0.35), DIP, 1.2, TAS2);

  /* --- Yirmi kubbe: orta dizi en yüksek, yanlara doğru basamaklı; girişten ikinci orta kubbe camlı --- */
  for (let i = -2; i <= 2; i++) for (let j = 0; j < 4; j++) {
    const m = [i * GX, dort[j]], a = Math.abs(i), kas = [4.5, 3.2, 2.3][a], r = 6.05, h = H + 0.55, cam = i === 0 && j === 2;
    if (!cam) { kubbeli(m, h, r, a ? 3.2 : 3.7, kas, { kos: 8, aci: Math.PI / 4, n: yakin ? 28 : 20, k: yakin ? 6 : 5, ek: 0.62, pen: KAFES, renk: SARI, al: 0.75, alR: MER }); continue; }
    const p = cok(m, r + 0.62, 8, Math.PI / 8), y = h + kas + 0.14; yan(S, p, h, h + kas, SARI); const q = ofset(p, 0.22); yan(K, q, h + kas - 0.08, y, KUR); kapak(K, q, y, KUR);
    torna(D, m, dizi(7, (k) => { const f = (k / 6) * (Math.PI / 2); return [Math.max(0.01, (r - 0.1) * Math.cos(f)), y + 3.9 * Math.sin(f)]; }), 24, CAM, { isik: 0.28 });
    if (!sade) for (let k = 0; k < 16; k++) { const f = (k / 16) * Math.PI * 2; torna(K, m, dizi(6, (n) => { const g = (n / 5) * 1.5; return [r * Math.cos(g), y + 4 * Math.sin(g)]; }), 1, KUR, { a0: f - 0.018, a1: f + 0.018 }); } alem(m, y + 3.9, 0.8, MER);
  }

  /* --- Taçkapı: mermer, saçaktan taşan yüksek kütle --- */
  { const w = 5.9, y1 = B + 1.7, HT = 16.6, T = dk(-w, w, B - 0.3, y1); yan(S, T, DIP, 0, AK); delikli(S, [w, y1], [-w, y1], [0, HT], [[w, 1.2, 5, 11.6, 2, null, 0], ...(yakin ? [1.25, 2 * w - 1.25].map((x) => [x, 1.6, 1.1, 3.4, 2, [0.62, 0.6, 0.57], 0.1]) : [])], AK, 1.5); delikli(S, [2.7, y1 - 1.5], [-2.7, y1 - 1.5], [0, 13.4], [[2.7, 1.2, 2.5, 4.4, 1, AHS, 0.35]], kar(AK, 0.84), 0.4); kusak(S, [w, y1], [-w, y1], [w, 1.2, 5, 11.6, 2], 0.6, 0.14, AK);
    for (const [a, b] of [[[w, B - 0.3], [w, y1]], [[-w, y1], [-w, B - 0.3]], [[-w, B - 2.5], [w, B - 2.5]]]) yuz(S, [...a, 0], [...b, 0], [...b, HT], [...a, HT], AK); for (const e of [-1, 1]) { const a = [e * w, B - 2.5], b = [e * w, B - 0.3], z = e > 0 ? [a, b] : [b, a]; yuz(S, [...z[0], H], [...z[1], H], [...z[1], HT], [...z[0], HT], AK); }
    const U = dk(-w, w, B - 2.5, y1); silme(S, U, HT - 0.2, 0.25, 0.22, AK); sacak(U, HT + 0.05, 0.3); if (yakin) { for (const [x, g] of [[0.35, 0.22], [2 * w - 0.35, 0.22]]) kutu(S, dk(w - x - g, w - x + g, y1, y1 + 0.1), 0.4, HT - 0.8, kar(AK, 0.9)); dizi(4, (i) => { const g = 2.5 - i * 0.55, y = 8.6 + i * 0.85; kutu(S, dk(-g, g, y1 - 1.5, y1 - 1.15 + i * 0.25), y, y + 0.85, kar(AK, 0.92 - i * 0.03)); }); /* mukarnaslı kavsara */ }
    const yer = zemin(0, y1 + 5), bs = Math.min(24, Math.max(6, Math.ceil((1.15 - yer) / 0.27))), ge = 0.34; // basamaklar yamaçta zemine kadar iner
    for (let i = 0; i < bs; i++) kutu(S, dk(-4, 4, y1, y1 + (bs - i) * ge), DIP - 2, 1.15 - (bs - 1 - i) * 0.27, AK); }
  for (const e of [-1, 1]) kapak(S, dk(e > 0 ? 5.9 : -W, e > 0 ? W : -5.9, B, B + 0.35), 1.2, TAS2);

  /* --- Tek şerefeli iki tuğla minare: batıdaki mermer kürsülü, doğudaki duvardan ayrı --- */
  for (const e of [-1, 1]) {
    const m = [e * 36.6, B + 0.6], n = 20, R = 2.3, yB = e < 0 ? 8.2 : 4.6, KR = e < 0 ? AK : TAS2, k0 = cok(m, 3.25, 8, Math.PI / 8), k1 = cok(m, R * 1.06, 8, Math.PI / 8);
    yan(S, k0, DIP, yB * 0.66, KR); silme(S, k0, yB * 0.66, 0.25, 0.14, KR); yan(S, k0, yB * 0.66 + 0.25, yB, KR, k1);
    const y1 = 30, yS = 32.6, r1 = 2.12, r2 = 1.55, yK = 40.6; torna(S, m, [[R, yB - 0.05], [r1, y1]], n, TUG, { uk: 4 });
    for (const y of [yB + 0.4, yB + 6.6, 28.9]) torna(S, m, [[R * 1.0, y], [R * 1.045, y + 0.1], [R * 1.045, y + 0.4], [R * 0.98, y + 0.5]], n, TUG2, { uk: 4, sert: 1 });
    const RS = 3.25; torna(S, m, yakin ? dizi(6, (j) => [[r1 + j * 0.19, y1 + j * 0.42], [r1 + (j + 1) * 0.19, y1 + j * 0.42 + 0.2]]).flat().concat([[RS, yS]]) : [[r1, y1], [r1 + 0.45, y1 + 1.1], [RS, yS - 0.25], [RS, yS]], n, TUG2, { uk: 4, sert: 1 });
    const o = cok(m, RS, n), ic = cok(m, RS - 0.16, n); kapak(S, o, yS, AK); yan(S, o, yS, yS + 1.15, AK); o.forEach((_, v) => { const w = (v + 1) % n; yuz(S, [...ic[w], yS], [...ic[v], yS], [...ic[v], yS + 1.15], [...ic[w], yS + 1.15], AK); yuz(S, [...o[v], yS + 1.15], [...o[w], yS + 1.15], [...ic[w], yS + 1.15], [...ic[v], yS + 1.15], AK); });
    torna(S, m, [[r2, yS], [r2 * 0.96, yK]], n, TUG, { uk: 3 }); { const g = (a) => [m[0] + (r2 + 0.05) * Math.cos(a), m[1] + (r2 + 0.05) * Math.sin(a)]; delikli(D, g(4.45), g(4.95), [yS, yS + 1.9], [], KOYU); }
    torna(S, m, [[r2 * 0.96, yK - 0.3], [1.95, yK], [1.95, yK + 0.3], [1.3, yK + 0.45]], n, TUG2, { uk: 3, sert: 1 }); // boğumlu taş külah
    torna(S, m, [[1.3, yK + 0.4], [1.62, yK + 1.1], [1.6, yK + 1.9], [1.05, yK + 3.1], [0.95, yK + 3.5], [1.25, yK + 3.8], [1.28, yK + 4.3], [0.8, yK + 5.2], [0.5, yK + 5.6], [0.45, yK + 5.9], [0.75, yK + 6.3], [0.68, yK + 6.8], [0.24, yK + 7.3], [0.12, yK + 7.7]], yakin ? 16 : 10, KUL, { uk: 3 }); alem(m, yK + 7.5, 0.6, MER);
  }

  /* --- Taçkapı önündeki iki şadırvan: sekiz ahşap direk, sivri tepeli kurşun kubbe --- */
  for (const m of [[-19.6, 42], [12.95, 42.8]]) {
    const z = zemin(...m), p = cok(m, 3.15, 8, Math.PI / 8), U = ofset(p, 0.55); if (!yakin && sade) { yan(D, p, z, z + 3.6, AHS); } else { p.forEach((c, i) => { const d = p[(i + 1) % 8]; kemerli(D, c, d, [z + 0.9, z + 3.7], [[Math.hypot(d[0] - c[0], d[1] - c[1]) / 2, z + 0.92, 1.85, 2.2, 1, null, 0]], AHS, 0.14); }); yan(S, p, z - 2, z + 0.95, AK); torna(S, m, [[1.5, z], [1.5, z + 1.5], [1.2, z + 1.7], [0.01, z + 1.75]], 10, AK, { uk: 2 }); }
    yan(D, U, z + 3.6, z + 4.05, MER); yan(K, U, z + 4.05, z + 4.55, [1, 1, 1], ofset(p, -0.2)); torna(K, m, [[2.75, z + 4.5], [2.6, z + 5.3], [1.9, z + 6.1], [0.9, z + 6.8], [0.35, z + 7.5], [0.04, z + 8.2]], 16, [1, 1, 1], { uk: 8 }); alem(m, z + 8, 0.4, MER);
  }
  return simgeAg(t, sahne, ...CAMI);
}
