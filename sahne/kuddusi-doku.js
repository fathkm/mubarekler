// Ahmed Kuddûsî Makamı (Bor): renkler ve kaplamalar (tamamı çizim). Renkler Commons fotoğrafından ölçüldü (Dosseman, 2019, CC BY-SA 4.0).
import { doku } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { blok } from "./bursa-ortak.js";
import { malzemeler, cz, leke, oval, renk, P2 } from "./barok-ortak.js";

export const TAS = renk("#e6dfda"), KORN = renk("#908b89"), TAMB = renk("#8e8c8e"), KIR = renk("#cc8571"), KUB = renk("#1c6238"), KAI = renk("#dcd7c9"), YES = renk("#4b8a58"), TRV = renk("#d3c8b6"), DEM = renk("#1b1d1f"), DOG = renk("#ad6430"), BRZ = renk("#54483e");
// Buzlu cam üstünde lacivert-kırmızı çiçekli süsleme; altta uzun pano, üstte yarım daire
const cam = () => cz(256, 640, "#a3bfc4", (x, w) => {
  const K = "#23333b", G = "#5e262b", kv = (X, Y, R, a, s) => { x.strokeStyle = K; x.lineWidth = 6; x.beginPath(); for (let i = 0; i <= 20; i++) { const t = a + s * (i / 20) * 4.6, q = R * (1 - i / 26); x.lineTo(X + q * Math.cos(t), Y + q * Math.sin(t)); } x.stroke(); }, yp = (X, Y, t, R, c = K) => { x.fillStyle = c; x.beginPath(); x.ellipse(X + R * 0.5 * Math.cos(t), Y + R * 0.5 * Math.sin(t), R * 0.55, R * 0.2, t, 0, 7); x.fill(); }, cic = (X, Y, R) => { for (let i = 0; i < 6; i++) yp(X, Y, (i / 6) * P2, R, i % 2 ? G : K); oval(x, X, Y, R * 0.25, R * 0.25, "#d8c9a0"); };
  x.strokeStyle = K; x.lineWidth = 5; x.strokeRect(12, 12, w - 24, 456);
  for (const s of [-1, 1]) { for (const [Y, R, a] of [[90, 44, 1.2], [180, 40, 4.6], [300, 40, 1.6], [390, 44, 5]]) kv(128 + s * 56, Y, R, s > 0 ? a : Math.PI - a, s); for (const Y of [60, 140, 240, 340, 420]) { yp(128 + s * 24, Y, s > 0 ? -0.6 : Math.PI + 0.6, 42); yp(128 + s * 70, Y + 26, s > 0 ? 0.7 : Math.PI - 0.7, 30); } }
  cic(128, 240, 56); cic(128, 70, 40); cic(128, 410, 40); for (const Y of [140, 330]) yp(128, Y, Math.PI / 2, 46, G);
  x.fillStyle = "#a3bfc4"; x.fillRect(0, 480, w, 160); cic(128, 572, 40); for (const s of [-1, 1]) { kv(128 + s * 66, 576, 38, s > 0 ? 3 : 0.2, s); yp(128 + s * 40, 600, s > 0 ? 0 : Math.PI, 60); }
}, 1849);
const tugla = () => cz(256, 256, "#4b2b22", (x, w, h, r) => { for (let j = 0; j < 8; j++) for (let i = -1; i < 3; i++) { x.fillStyle = ["#a2675a", "#96594a", "#ad7466", "#8d5445"][(r() * 4) | 0]; x.fillRect(i * 85.3 + (j % 2 ? 43 : 0) + 3, j * 32 + 3, 80, 27); } leke(x, w, h, 12, 0.18); });
const yaprak = () => cz(256, 256, "#3b5a28", (x, w, h, r) => { for (let i = 0; i < 1500; i++) { x.strokeStyle = ["#25401a", "#55803a", "#6d9a48", "#33521f", "#476f2e"][(r() * 5) | 0]; x.lineWidth = 2 + r() * 3; const X = r() * w, Y = r() * h, t = -1.57 + (r() - 0.5) * 1.6, l = 6 + r() * 14; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + l * Math.cos(t), Y + l * Math.sin(t)); x.stroke(); } });

let onb = null; unutulacak(() => (onb = null));
export function kbMalzeme(cep) {
  if (onb) return onb; const { Y, tek, M } = malzemeler(cep, { tas: { renk: ["#a39b95", "#968e89", "#ada59f", "#8d8580", "#9d938b"], derz: "#4a4441", sira: 12, yas: 0.34 } }), n = cep ? 512 : 1024;
  const t1 = doku(blok(1271, ["#a69e98", "#9a928d", "#b0a8a2", "#938b86", "#a1978f"], { sira: 12, w0: 0.42, w1: 0.85, derz: "#4b4542", dg: 3, yas: 0.3, n })), t2 = doku(blok(1272, ["#a69e98", "#a29a94", "#aca49e"], { sira: 1, w0: 3.9, w1: 4.1, derz: "#a29a94", dg: 0, yas: 0.42, n: 512 })), pu = (m, b, k) => isle(m, "puruzlu", { uv: [4, 4], guc: 0.75, kabart: b, doy: 0.06, buyut: 0.6, dik: k !== 0 });
  return (onb = { ...M, kbTas: pu(Y({ map: t1, roughness: 0.93 }), 1.1), kbDuz: pu(Y({ map: t2, roughness: 0.93 }), 1.1), kbTugla: pu(Y({ map: doku(tugla()), roughness: 0.92 }), 0.7), kbKirmizi: pu(Y({ map: t2, roughness: 0.92 }), 0.8), kbCam: Y({ map: tek(cam(), true), roughness: 0.4 }), kbTraverten: isle(Y({ map: M.blMermer.map, roughness: 0.7 }), "mermer", { uv: [4, 4], guc: 0.5, kabart: 0.2, doy: 0.4 }), kbBoya: Y({ roughness: 0.42 }), kbSiva: Y({ roughness: 0.9 }), kbDemir: Y({ roughness: 0.5, metalness: 0.4 }), kbVitrin: Y({ color: "#2b2f31", roughness: 0.2, metalness: 0.15 }), kbTuya: Y({ map: doku(yaprak()), roughness: 0.95 }), kbAhsap: isle(Y({ map: t2, roughness: 0.5 }), "ahsap", { uv: [2, 2], guc: 0.5, kabart: 0.3, doy: 0.1 }) });
}
