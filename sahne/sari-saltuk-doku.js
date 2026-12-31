// Sarı Saltuk Türbesi (İznik): renkler ve kaplamalar (tamamı çizim). Renkler Commons fotoğraflarından (Acar54, CC BY-SA 3.0; İsosfer, CC BY-SA 4.0) ölçüldü.
import { doku, rasgele, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { eskit } from "./bursa-ortak.js";
import { renk } from "./yapi.js";
import { T_, D, almasik, orguMat, benek, mermerCiz, eskimeMat } from "./hamza-bey-orgu.js";

export const MD = 3.4;
export const R = {
  tas: T_(["#bcaa93", "#b09d86", "#c4b39d", "#a5937d"]), tugla: T_(["#93604b", "#855340", "#9e6b55", "#7a4b3a"]), dis: T_(["#855543", "#784a39", "#91604d"]), derz: renk("#b39d88"),
  pul: T_(["#a06a4c", "#935f45", "#ad7757", "#86583f", "#9a7058", "#8f6c56"]), ic: renk("#a39483"), dip: renk("#8d7f70"), zemin: renk("#b9b0a2"), beton: renk("#b7b0a4"), kiris: renk("#a5957f"), yesil: renk("#23483a"), hali: renk("#2f6b46"), ak: renk("#cfd3cf"), demir: renk("#5f7d74"), pas: renk("#7d5a43")
};
const TG = ["#93604b", "#855340", "#9e6b55", "#7a4b3a"], TS = ["#b7a587", "#aa987b", "#c0af92", "#9f8e73", "#b2a083"], ML = ["#8f7f70", "#7d6f62", "#a08d7c", "#8f7a69", "#a99783", "#75695c", "#9a8570"];
const CIZ = {
  duvar: () => almasik({ tohum: 1293, kat: 8, tasP: 0.56, tug: 3, tas: TS, tugla: TG, derz: "#ad9a80", kaba: 0.28, dikT: 0.9, w0: 96, w1: 178, delik: 1, tugK: 0.56, yakin: 0.35, kir: 0.26 }),
  moloz() { // sırasız moloz: köşeleri kırık, sık dizilmiş irili ufaklı taş, arada tuğla kırığı
    const n = 1024, [c, x] = tuval(n), [h, y] = tuval(n), r = rasgele(1294); x.fillStyle = "#8f7f6c"; x.fillRect(0, 0, n, n); y.fillStyle = "#3c3c3c"; y.fillRect(0, 0, n, n); let Y0 = 0; const sat = []; while (Y0 < n - 30) { let H = 58 + r() * 62; if (n - Y0 - H < 58) H = n - Y0; sat.push([Y0, H]); Y0 += H; }
    for (const [Y, H] of sat) { let X = r() * 80; const son = X + n; while (X < son - 8) { let W = 48 + r() * 128; if (son - X - W < 48) W = son - X; const iki = H > 84 && r() < 0.4, L = iki ? [[Y, H * 0.52], [Y + H * 0.52, H * 0.48]] : [[Y, H]]; for (const [y0, b] of L) { const tug = r() < 0.04, k = tug ? TG[(r() * 4) | 0] : ML[(r() * ML.length) | 0], v = (130 + r() * 95) | 0, N = 9, P = Array.from({ length: N }, (_, i) => { const t = (i / N) * 6.2832 + 0.35, q = 0.86 + r() * 0.2, s = 1 / Math.max(Math.abs(Math.cos(t)), Math.abs(Math.sin(t))) ** 0.72; return [W / 2 + (W / 2 - 3) * q * s * Math.cos(t), b / 2 + (b / 2 - 3) * q * s * Math.sin(t)]; }); for (const o of [0, -n]) for (const [z, f] of [[x, k], [y, `rgb(${v},${v},${v})`]]) { z.fillStyle = f; z.beginPath(); P.forEach(([a, e]) => z.lineTo(X + o + Math.max(2, Math.min(W - 2, a)), y0 + Math.max(2, Math.min(b - 2, e)))); z.fill(); } } X += W; } }
    for (let i = 0; i < 3200; i++) { const a = r() * 0.2, X = r() * n, Y = r() * n, q = 1 + r() * 7; x.fillStyle = `rgba(${r() < 0.6 ? "46,38,30" : "206,192,170"},${a})`; x.beginPath(); x.ellipse(X, Y, q, q * 0.6, r() * 3, 0, 7); x.fill(); y.fillStyle = `rgba(${r() < 0.5 ? "40,40,40" : "230,230,230"},${a})`; y.beginPath(); y.ellipse(X, Y, q, q * 0.6, r() * 3, 0, 7); y.fill(); } eskit(c, x, 1305, 0.24); return [c, h]; },
  siva() { const n = 512, [c, x] = tuval(n), r = rasgele(1295); x.fillStyle = "#e4ddd2"; x.fillRect(0, 0, n, n); for (let i = 0; i < 420; i++) { x.fillStyle = `rgba(${r() < 0.62 ? "88,72,58" : "250,244,232"},${r() * 0.11})`; x.beginPath(); x.ellipse(r() * n, r() * n, 4 + r() * 38, 3 + r() * 20, r() * 3, 0, 7); x.fill(); } eskit(c, x, 1296, 0.24); return c; },
  hali() { const n = 256, [c, x] = tuval(n), r = rasgele(1297); x.fillStyle = "#dfe8e0"; x.fillRect(0, 0, n, n); for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(${r() < 0.5 ? "20,46,30" : "240,255,240"},${r() * 0.2})`; x.fillRect(r() * n, r() * n, 1.5, 3); } return c; }
};
let onbellek = null; unutulacak(() => (onbellek = null));
export function ssMalzeme() {
  if (onbellek) return onbellek; const t = (c) => doku(c), tas = (m, o = {}) => isle(m, "tas", { uv: [MD, MD], guc: 0.3, kabart: 0.45, doy: 0.2, ...o });
  return (onbellek = {
    ssDuvar: tas(orguMat(D, CIZ.duvar(), 3)), ssMoloz: tas(orguMat(D, CIZ.moloz(), 3.6)), ssDuz: D({ map: t(benek(1298, 0.24)), roughness: 0.95 }), ssIc: isle(D({ map: t(CIZ.siva()), roughness: 0.96 }), "siva", { uv: [2, 2], guc: 0.45, kabart: 0.7, doy: 0.1 }), ssBeton: isle(D({ map: t(benek(1299, 0.18)), roughness: 0.95 }), "puruzlu", { uv: [2, 2], guc: 0.5, kabart: 0.7, doy: 0.1 }),
    ssPul: D({ map: t(benek(1300, 0.3)), roughness: 0.92 }), ssMer: D({ map: t(mermerCiz(1301)), roughness: 0.7 }), ssAhsap: isle(D({ map: t(benek(1302, 0.2)), roughness: 0.85 }), "ahsap", { uv: [1.5, 1.5], guc: 0.6, kabart: 0.6, doy: 0.1 }), ssBoya: D({ map: t(benek(1303, 0.1)), roughness: 0.55 }), ssHali: D({ map: t(CIZ.hali()), roughness: 1 }), ssDemir: D({ roughness: 0.6, metalness: 0.35 }), ssEski: eskimeMat(1304), ssYap: D({ roughness: 0.95 })
  });
}
