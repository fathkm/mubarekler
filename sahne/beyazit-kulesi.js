// Beyazıt (Serasker) Yangın Kulesi, 1828: İstanbul Üniversitesi bahçesi. Şehir simgesi olarak 200 m ile 2,6 km arasından görülür.
// Dayanak: toplam yükseklik 85 m (OpenStreetMap); kesit, ufka yakın çekilmiş eski bir fotoğraftan (Commons, "Beyazıt Tower, İstanbul", 12967655285) oranlanarak, ayrıntılar 2005-2021 fotoğraflarından.
// Eksenler: (0,0) kule ortası, x ve y kaide kenarlarına koşut.
import { takim, simgeAg, rk, kar, cok, ofset } from "./simge-yap.js";

const TAS = [1.12, 1.11, 1.09], TAS2 = [1.0, 0.99, 0.97], KOYU = rk("#26282a"), AHSAP = rk("#8a5a34"), KURSUN = [0.62, 0.64, 0.67], BEYAZ = rk("#e6e6e2"), DEMIR = rk("#4b5054"), YESIL = rk("#5fa08a"), KIT = rk("#c9bfa8");

export function beyazitKulesi({ yakin, sahne }) {
  const t = takim(), { S, K, D, yuz, yan, kapak, silme, at, delikli, torna } = t, o = [0, 0], kare = (r) => cok(o, r * Math.SQRT2, 4, Math.PI / 4);
  /* Kaide */
  yan(S, kare(5.4), -4, 0.02, TAS2); yan(S, kare(5.4), 0, 8.1, TAS, kare(4.35)); silme(S, kare(4.35), 8.1, 0.4, 0.35, TAS); kapak(S, kare(4.7), 8.5, TAS2);
  { const y = (h) => 5.4 - (1.05 * h) / 8.1 + 0.06, P = [[-1.7, 3.6], [1.7, 3.6], [1.7, 5.7], [0.9, 6.0], [0, 6.35], [-0.9, 6.0], [-1.7, 5.7]].map(([x, h]) => [-y(h), -x, h]), m = [-y(4.8), 0, 4.8]; P.forEach((p, i) => yuz(D, m, p, P[(i + 1) % P.length], P[(i + 1) % P.length], KIT)); } // kitâbe levhası (yazısı uzaktan okunmaz)
  /* Yivli gövde: on iki çıkıntılı dilim. [yükseklik, dış yarıçap, yiv derinliği] */
  const N = 12, halka = (r, d) => { const p = []; for (let i = 0; i < N; i++) for (const [a, k] of [[-0.31, 0], [0.31, 0], [0.33, 1], [0.67, 1]]) { const f = ((i + a) / N) * 2 * Math.PI; p.push([(r - d * k) * Math.cos(f), (r - d * k) * Math.sin(f)]); } return p; };
  const PR = [[8.5, 4.35, 0], [9.3, 4.35, 0.02], [9.6, 4.65, 0.2], [10.4, 4.9, 0.24], [11.6, 4.72, 0.22], [13.2, 4.3, 0.2], [15.2, 4.05, 0.18], [16.2, 4.05, 0.18], [16.2, 4.3, 0.2], [16.8, 4.3, 0.2], [16.8, 4.02, 0.18], [36.3, 3.6, 0.18], [36.3, 3.9, 0.2], [36.9, 3.9, 0.2], [36.9, 3.62, 0.18], [38.9, 3.62, 0.18], [38.9, 3.82, 0.2], [39.3, 3.82, 0.2], [39.3, 3.62, 0.18], [40.8, 3.75, 0.18], [42.2, 4.1, 0.2], [43.6, 4.75, 0.24], [44.7, 5.1, 0.26], [45.8, 5.12, 0.24], [46.4, 4.95, 0.2], [46.4, 5.2, 0.05], [47, 5.25, 0]];
  for (let i = 1; i < PR.length; i++) { const [h0, r0, d0] = PR[i - 1], [h1, r1, d1] = PR[i], a = halka(r0, d0), b = halka(r1, d1); a.forEach((_, j) => { const k = (j + 1) % a.length; yuz(S, [...a[j], h0], [...a[k], h0], [...b[k], h1], [...b[j], h1], d0 + d1 < 0.1 ? TAS : j % 4 === 2 ? kar(TAS2, 0.82) : j % 2 ? kar(TAS, 0.62) : TAS); }); }
  for (const [f, h, r] of [[0, 20.5, 4.0], [0, 31.5, 3.76], [Math.PI, 25.5, 3.9], [Math.PI, 37.6, 3.66], [Math.PI / 2, 23, 3.95], [-Math.PI / 2, 29, 3.82], [-Math.PI / 2, 42.4, 4.3]]) { const c = Math.cos(f), s = Math.sin(f), q = (y, z) => [c * r - s * y, s * r + c * y, z]; yuz(D, q(-0.17, h), q(0.17, h), q(0.17, h + 0.95), q(-0.17, h + 0.95), KOYU); } // mazgallar
  /* Nöbet katı: kemerli pencereler ve saçak */
  { const n = 12, p = cok(o, 5.25, n, Math.PI / n); p.forEach((a, i) => { const b = p[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]); delikli(S, a, b, [47, 52.9], [[L / 2, 48.6, 1.12, 2.3, 1, rk("#3a3632"), 0.9]], TAS, 0.35); const q = at(a, b)[1], x = L / 2; for (const [u, v, w, h] of [[-0.56, 48.6, 0.13, 1.85], [0.43, 48.6, 0.13, 1.85], [-0.43, 49.6, 0.86, 0.1]]) yuz(D, q(x + u, v, -0.2), q(x + u + w, v, -0.2), q(x + u + w, v + h, -0.2), q(x + u, v + h, -0.2), AHSAP); });
    silme(S, p, 48.1, 0.25, 0.14, TAS); silme(S, p, 51.4, 0.2, 0.12, TAS); torna(S, o, [[5.2, 52.6], [5.75, 52.95], [6.15, 53.35], [6.2, 53.65]], 24, TAS2, { uk: 10, sert: 1 }); torna(K, o, [[6.2, 53.65], [6.24, 53.8], [3.8, 55.4]], 24, KURSUN, { uk: 8, sert: 1 }); }
  /* Çekilerek yükselen üç sekizgen kat: yuvarlak pencereler, çift sütunce, korkuluk */
  for (const [h0, h1, r0] of [[55.2, 61.3, 3.3], [61.3, 66.2, 2.85], [66.2, 70.7, 2.42]]) {
    const F = Math.PI / 8, a = cok(o, r0, 8, F), g = cok(o, r0 + 0.62, 8, F); silme(S, g, h0 + 0.02, 0.18, 0.18, TAS2); kapak(S, ofset(g, 0.18), h0 + 0.2, TAS2); // gezinti
    g.forEach((p, i) => { const q = g[(i + 1) % 8], [L, n] = at(p, q), k = 6; if (!yakin) { yuz(S, n(0, h0 + 0.2), n(L, h0 + 0.2), n(L, h0 + 1.15), n(0, h0 + 1.15), TAS); yuz(S, n(L, h0 + 0.2, -0.14), n(0, h0 + 0.2, -0.14), n(0, h0 + 1.15, -0.14), n(L, h0 + 1.15, -0.14), TAS2); } else t.kemerli(S, p, q, [h0 + 0.2, h0 + 1.15], Array.from({ length: k }, (_, j) => [((j + 0.5) * L) / k, h0 + 0.38, (L / k) * 0.62, 0.55, 0]), TAS, 0.14); yuz(S, n(0, h0 + 1.15), n(L, h0 + 1.15), n(L, h0 + 1.15, -0.14), n(0, h0 + 1.15, -0.14), TAS); });
    a.forEach((p, i) => { const q = a[(i + 1) % 8], [L, n] = at(p, q), w = L * 0.5; delikli(S, p, q, [h0 + 0.2, h1 - 0.35], [[L / 2, h0 + 1.75, w, w, 3, KOYU, 0.7]], kar(TAS2, 0.8), 0.28); for (const x of [0.02, L - L * 0.2]) { const e = L * 0.18, y0 = h0 + 0.2, y1 = h1 - 0.35, Z = 0.14; yuz(S, n(x, y0, Z), n(x + e, y0, Z), n(x + e, y1, Z), n(x, y1, Z), TAS); yuz(S, n(x, y0, 0), n(x, y0, Z), n(x, y1, Z), n(x, y1, 0), TAS2); yuz(S, n(x + e, y0, Z), n(x + e, y0, 0), n(x + e, y1, 0), n(x + e, y1, Z), TAS2); } });
    const u = cok(o, r0 + 0.1, 8, F); silme(S, u, h1 - 0.35, 0.3, 0.3, TAS); kapak(S, ofset(u, 0.3), h1 - 0.05, TAS2); }
  /* Tepe demirleri ve sancak direği */
  { const p = cok(o, 2.45, 8, Math.PI / 8), cb = (a, b, e, r) => { const d = [b[0] - a[0], b[1] - a[1]], L = Math.hypot(...d), n = [(d[1] / L) * e, (-d[0] / L) * e]; for (const s of [1, -1]) { const A = s > 0 ? a : b, B = s > 0 ? b : a; yuz(D, [A[0] + n[0] * s, A[1] + n[1] * s, A[2] - e], [B[0] + n[0] * s, B[1] + n[1] * s, B[2] - e], [B[0] + n[0] * s, B[1] + n[1] * s, B[2] + e], [A[0] + n[0] * s, A[1] + n[1] * s, A[2] + e], r); } };
    p.forEach((a, i) => { const b = p[(i + 1) % 8]; cb([...a, 71.9], [...b, 71.9], 0.05, DEMIR); cb([...a, 71.3], [...b, 71.3], 0.05, DEMIR); torna(D, a, [[0.05, 70.6], [0.05, i % 2 ? 72 : 74.4 + (i % 3)]], 4, i % 2 ? DEMIR : BEYAZ); });
    torna(S, o, [[0.75, 70.6], [0.6, 71.6], [0.3, 71.9]], 8, TAS, { sert: 1 }); torna(D, o, [[0.27, 71.6], [0.2, 77.5], [0.15, 82.4]], 8, BEYAZ); torna(D, o, [[0.16, 82.2], [0.4, 82.9], [0.3, 83.6], [0.14, 84.2], [0.01, 85]], 8, YESIL);
    cb([3.0, 0.6, 58.6], [6.6, 2.2, 57.3], 0.07, DEMIR); cb([-2.7, -0.6, 63.6], [-6.2, -1.8, 65.4], 0.07, DEMIR); } // işaret kolları
  return simgeAg(t, sahne, "beyazit", "vec3(.3,.75,1.)*.42*smoothstep(4.,12.,vG.y)"); // gece mavi ışık: yarın hava açık
}
