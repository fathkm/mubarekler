// Şah Hûban Hatun Türbesi: yatay damarlı, gözenekli küfeki taşı (tamamı çizim; dayanak Dosseman'ın Commons fotoğrafları, CC BY-SA 4.0). Öteki malzemeler ortak takımdan gelir.
import { isle, unutulacak } from "./foto.js";
import { doku, rasgele, tuval } from "./dokular.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { idMalzeme } from "./istanbul-dort-ortak.js";

const kufeki = () => {
  const n = 1024, [c, x] = tuval(n), r = rasgele(1579); x.fillStyle = "#f0efeb"; x.fillRect(0, 0, n, n);
  const el = (X, Y, a, b, f) => { x.fillStyle = f; for (const p of [0, -n, n]) for (const q of [0, -n, n]) { if (X + p + a < 0 || X + p - a > n || Y + q + b < 0 || Y + q - b > n) continue; x.beginPath(); x.ellipse(X + p, Y + q, a, b, 0, 0, 7); x.fill(); } };
  for (let i = 0; i < 420; i++) el(r() * n, r() * n, 40 + r() * 170, 2 + r() * 10, `rgba(${r() < 0.62 ? "112,104,92" : "255,254,250"},${0.03 + r() * 0.07})`); // damar
  for (let i = 0; i < 46; i++) el(r() * n, r() * n, 30 + r() * 70, 16 + r() * 50, `rgba(${r() < 0.7 ? "118,112,102" : "255,255,252"},${0.02 + r() * 0.045})`); // leke
  const bant = Array.from({ length: 30 }, () => [r() * n, r() * n, 60 + r() * 200, 5 + r() * 24]); // gözenekler kısa yatay kümeler hâlinde
  for (let i = 0; i < 15000; i++) { const b = bant[(r() ** 1.3 * 30) | 0], k = r() < 0.72, q = 0.45 + r() ** 7 * 1.7; el(k ? b[0] + (r() + r() - 1) * b[2] : r() * n, k ? b[1] + (r() + r() - 1) * b[3] : r() * n, q * (1.2 + r() * 1.8), q * 0.75, r() < 0.8 ? `rgba(92,86,78,${0.1 + r() * 0.27})` : `rgba(255,253,246,${0.2 + r() * 0.35})`); }
  return c;
};
let on = null; unutulacak(() => (on = null));
export const shMalzeme = () => (on ||= { ...idMalzeme(), shTas: isle(Mt({ map: doku(kufeki()), roughness: 0.94 }), "tas", { uv: [4, 4], guc: 0.36, kabart: 1.1, doy: 0.06 }) });
