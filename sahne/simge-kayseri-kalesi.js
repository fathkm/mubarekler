// Kayseri Kalesi (iç kale), şehir simgesi: 100 m ile 2,6 km arasından görünen surlar ve burçlar.
// Dayanak: sur hattı ve her burcun yeri, eni, çıkıntısı OpenStreetMap (doğudaki alçak kapı bölümünün oturumu Microsoft bina haritası); dendan biçimi, taş rengi ve yükseklik oranları Wikimedia Commons fotoğraflarından
// ("Kayseri Castle - 2014.10", "Kayseri Fortress Exterior South side in 2024 8236", "Kayseri along city walls 2425", "Fortress of Kayseri 01"). Yükseklikler (sur 11,5 m, burç 15-18 m, kapı bölümü 7,5 m) ve kapının yeri tahmindir.
// Kalenin içi boş bırakılır; Kaleiçi Fatih Camii'ni harita çizer. Eksenler: x doğu, y kuzey; (0,0) kalenin ortası.
import { takim, simgeAg, CAMI, rk, kar, ofset } from "./simge-yap.js";

const TAS = [0.57, 0.54, 0.51], TAS2 = [0.52, 0.49, 0.465], AK = [0.68, 0.65, 0.61], KOYU = rk("#191817"), DIP = -6, HS = 11.5, KAL = 2.6;
const O = (l) => l.map(([x, y]) => [x - 45, y - 92]);
// Sur hattı (burçlar olmadan), saat yönünün tersine
const SUR = O([[-48.2, 85.8], [-49.9, 68.8], [-44.9, 61.4], [-31.8, 59.6], [-16.2, 59.3], [0.9, 57], [18, 54.7], [33.8, 51.4], [43.5, 48.8], [57.8, 47.5], [70.7, 47.6], [85.9, 47.6], [107.2, 46], [116, 46.6], [136, 50.2], [135.4, 54.1], [128.9, 63.1], [121.6, 73.1], [113.8, 79.8], [98.5, 98], [93.7, 104.7], [78.7, 122.6], [71.4, 123.6], [52, 125.5], [38.1, 127.1], [22.4, 128.8], [6.5, 130.4], [-4.1, 132.9], [-20.3, 134.4], [-39.5, 141.5], [-46.1, 119.2], [-47.4, 106.6]]);
// Burçlar: [yükseklik, içte başlangıç, dış, dış, içte bitiş]
const BURC = [[16.5, [-47.4, 106.6], [-56.8, 107.5], [-58.8, 86.9], [-48.2, 85.8]], [15, [-49.9, 68.8], [-53.1, 68.6], [-54.3, 59.6], [-45.3, 58.4]], [18, [-31.8, 59.6], [-33.3, 48.8], [-17.9, 46.8], [-16.2, 59.3]], [15, [18, 54.7], [17.3, 49.6], [22.7, 48.8], [23.2, 52.8]], [15, [33.8, 51.4], [33.1, 45.8], [36.7, 45.3], [37.3, 49.7]], [15, [43.5, 48.8], [44.2, 44.4], [50, 44.2], [50.2, 47.8]], [15, [57.8, 47.5], [57.6, 43.7], [63.1, 43.5], [63.3, 47.9]], [15, [70.7, 47.6], [70.5, 42.5], [75.8, 42.3], [76, 47.9]], [15, [85.9, 47.6], [85.7, 42.2], [90.8, 42], [90.3, 46.3]], [16, [107.2, 46], [108.5, 38.6], [117.2, 40.1], [116, 46.6]], [18, [136, 50.2], [141.5, 47], [148.3, 52], [143.6, 58.5], [136.2, 53.1]], [7.5, [135.5, 63.3], [143.2, 67.5], [137.6, 77.6], [129.9, 73.4]], [15.5, [121.6, 73.1], [126.7, 79.5], [121.2, 86], [113.8, 79.8]], [15.5, [98.5, 98], [106.9, 105], [101.5, 111.3], [93.7, 104.7]], [15.5, [78.7, 122.6], [81.8, 129.7], [75.2, 132.5], [71.4, 123.6]], [15, [52, 125.5], [52.6, 130.8], [48.7, 131.2], [48.2, 126.1]], [15, [28.1, 128.1], [28.6, 132.9], [22.8, 133.4], [22.4, 128.8]], [16, [6.5, 130.4], [7.3, 138.5], [-3.5, 139.6], [-4.1, 132.9]], [17.5, [-20.3, 134.4], [-19.1, 146.6], [-38.8, 148.6], [-39.5, 141.5]], [16, [-39.5, 141.5], [-52, 142.8], [-54.2, 120], [-46.1, 119.2]]];

export function kayseriKalesi({ yakin, sade, sahne }) {
  const t = takim(sade), { S, D, yuz, uc, yan, kapak, at, delikli, kusak } = t;
  // Dendanlar: sivri sırtlı taş dişler ve arkalarındaki alçak korkuluk; ic: kalınlık içeri doğru
  const dendan = (a, b, h) => { const [L, q] = at(a, b), E = 0.5, n = Math.max(1, Math.round(L / 2)), s = L / n, w = s * 0.3; yuz(S, q(0, h), q(L, h), q(L, h + 0.55), q(0, h + 0.55), TAS); yuz(S, q(L, h, -E), q(0, h, -E), q(0, h + 0.55, -E), q(L, h + 0.55, -E), TAS2); yuz(S, q(0, h + 0.55), q(L, h + 0.55), q(L, h + 0.55, -E), q(0, h + 0.55, -E), AK);
    for (let i = 0; i < n; i++) { const x0 = (i + 0.5) * s - w, x1 = x0 + 2 * w, y0 = h + 0.55, y1 = h + 1.35, y2 = h + 1.75; yuz(S, q(x0, y0), q(x1, y0), q(x1, y1), q(x0, y1), TAS); yuz(S, q(x1, y0, -E), q(x0, y0, -E), q(x0, y1, -E), q(x1, y1, -E), TAS2); if (sade) continue; yuz(S, q(x1, y0), q(x1, y0, -E), q(x1, y1, -E), q(x1, y1), TAS2); yuz(S, q(x0, y0, -E), q(x0, y0), q(x0, y1), q(x0, y1, -E), TAS2); const o = -E / 2; yuz(S, q(x0, y1), q(x1, y1), q(x1, y2, o), q(x0, y2, o), AK); yuz(S, q(x1, y1, -E), q(x0, y1, -E), q(x0, y2, o), q(x1, y2, o), AK); uc(S, q(x1, y1), q(x1, y1, -E), q(x1, y2, o), TAS); uc(S, q(x0, y1, -E), q(x0, y1), q(x0, y2, o), TAS); } };

  /* --- Surlar: dış yüz, seğirdim yolu, iç yüz; kuzeyde kemerli kapı --- */
  const ic = ofset(SUR, -KAL), KAPI = 25; // kapının açıldığı kenar
  SUR.forEach((a, i) => { const j = (i + 1) % SUR.length, b = SUR[j], L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = i === KAPI ? [[L / 2, 0, 3.6, 5, 1, KOYU, 0.3]] : []; yuz(S, [...a, DIP], [...b, DIP], [...b, 0], [...a, 0], TAS2); delikli(S, a, b, [0, HS], k, TAS, 1.6); if (k.length && yakin) kusak(S, a, b, k[0], 0.5, 0.08, AK);
    const c = ic[i], d = ic[j], M = Math.hypot(d[0] - c[0], d[1] - c[1]); delikli(S, d, c, [DIP, HS], i === KAPI ? [[M / 2, 0, 3.6, 5, 1, KOYU, 0.3]] : [], TAS2, 0.8); yuz(S, [...a, HS], [...b, HS], [...d, HS], [...c, HS], TAS2); dendan(a, b, HS); });

  /* --- Burçlar --- */
  for (const [h, ...n] of BURC) { const p = O(n), m = p.length - 1, g = (a, b, k) => { const l = Math.hypot(a[0] - b[0], a[1] - b[1]); return [a[0] + ((a[0] - b[0]) / l) * k, a[1] + ((a[1] - b[1]) / l) * k]; }, T = [g(p[0], p[1], 3.2), ...p.slice(1, m), g(p[m], p[m - 1], 3.2)];
    const alt = T.map((v, i) => { const [x, y] = ofset(T, 0.45)[i]; return i && i < T.length - 1 ? [x, y] : v; }); yan(S, alt, DIP, 0, TAS2); yan(S, alt, 0, h * 0.45, TAS2, T); T.forEach((a, i) => { const b = T[(i + 1) % T.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); delikli(S, a, b, [h * 0.45, h], L > 4 ? [[L / 2, h * 0.68, 0.55, 1.1, 0, KOYU, 0.3]] : [], TAS, 0.35); dendan(a, b, h); }); kapak(S, T, h, TAS2); }
  return simgeAg(t, sahne, ...CAMI);
}
