// AHİ ŞERAFEDDİN TÜRBESİ, dış malzemeler. Okunamayan kitabelerin yerinde kabartma bezeme vardır
import * as THREE from "three";
import { doku } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { sarma, gul } from "./bursa-ortak.js";
import { ciz, lekele } from "./fatih.js";
import { ahiIcMalzeme } from "./ahi-serafeddin-ic.js";

const tasC = () => ciz(512, 512, "#f2f0ec", (x, w, h, r) => { lekele(x, w, h, 161, 0.3); for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(${r() < 0.55 ? "44,34,32" : "255,252,246"},${0.08 + r() * 0.22})`; x.beginPath(); x.ellipse(r() * w, r() * h, 0.8 + r() * 3.2, 0.7 + r() * 2.2, r() * 3, 0, 7); x.fill(); } });
const mermerC = () => ciz(512, 512, "#e9e7e1", (x, w, h, r) => { lekele(x, w, h, 163, 0.16); for (let i = 0; i < 46; i++) { x.strokeStyle = `rgba(${r() < 0.7 ? "120,120,124" : "255,255,252"},${0.05 + r() * 0.16})`; x.lineWidth = 1 + r() * r() * 9; const y = r() * h, a = r() * w; x.beginPath(); x.moveTo(a, y); x.bezierCurveTo(a + 60, y + (r() - 0.5) * 60, a + 130, y + (r() - 0.5) * 60, a + 210, y + (r() - 0.5) * 90); x.stroke(); } for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(80,70,56,${0.08 + r() * 0.2})`; x.beginPath(); x.ellipse(r() * w, r() * h, 1 + r() * 4, 1 + r() * 2.5, r() * 3, 0, 7); x.fill(); } });
// Sıralı örgü: 4 m'de bir yinelenir. K: [yükseklik payı, en az en, en çok en, renkler]
const orguC = (derz, K, N = 1024) => ciz(N, N, derz, (x, _w, _h, r) => { const n = 1024; x.scale(N / n, N / n);
  const top = K.reduce((s, k) => s + k[0], 0); let y = 0; for (const [h0, w0, w1, C] of K) {
    const h = (h0 / top) * n, L = []; let X = 0, q = 0; while (X < n - w0 * 150) { const w = (w0 + r() * (w1 - w0)) * 256; L.push(w); X += w; } const p = Math.min(3, h * 0.11);
    for (const w of L) { const W = (w / X) * n; x.fillStyle = C[(r() * C.length) | 0]; x.beginPath(); x.moveTo(q + p + r() * 2, y + p + r()); x.lineTo(q + W - p - r() * 2, y + p + r()); x.lineTo(q + W - p - r() * 2, y + h - p - r()); x.lineTo(q + p + r() * 2, y + h - p - r()); x.fill(); x.fillStyle = `rgba(${r() < 0.5 ? "255,240,220" : "20,12,10"},${r() * 0.12})`; x.fill(); q += W; } y += h;
  } lekele(x, n, n, 167, 0.16);
});
const TUG = ["#b06f55", "#a5644c", "#bd7d62", "#98583f", "#c48b70", "#ad7259"], MOR = ["#7d6a66", "#8f7a74", "#6f5e5b", "#9a8780", "#86736d"];
const almasikC = () => orguC("#c4ae98", Array.from({ length: 7 }, () => [[0.27, 0.28, 0.6, MOR], [0.07, 0.2, 0.34, TUG], [0.07, 0.2, 0.34, TUG], [0.17, 0.25, 0.55, MOR]]).flat(), 512);
const tuglaC = () => orguC("#cdb9a5", Array.from({ length: 48 }, (_, i) => [1, 0.2, 0.26, i % 5 === 2 ? [...TUG, ...TUG, "#3f9a94"] : i % 11 === 7 ? [...TUG, "#2f8f8c"] : TUG]));
const molozC = () => orguC("#b39c8a", Array.from({ length: 19 }, (_, i) => [i % 6 === 5 ? 0.35 : 0.7 + (i % 3) * 0.25, 0.16, 0.55, i % 6 === 5 ? TUG : ["#857a74", "#948a83", "#776c68", "#a59b92", "#8d7f76", "#6d6562", "#9b8a80", "#d9d4ca"]]), 512);
const portalC = () => orguC("#b6b0a4", Array.from({ length: 9 }, () => [1, 0.5, 1.1, ["#e6e3dc", "#dcd9d3", "#efece5", "#d3d3d1", "#e0dcd0"]]), 512);
const ortuC = () => ciz(512, 128, "#d9d0c6", (x, w, h, r) => { let X = 0; while (X < w) { const W = 16 + r() * 22; x.fillStyle = `rgba(${r() < 0.5 ? "255,246,232" : "70,40,28"},${r() * 0.3})`; x.fillRect(X, 0, W, h); x.fillStyle = "rgba(60,38,28,.26)"; x.fillRect(X + W - 1.2, 0, 1.2, h); X += W; } });
const kitabeC = () => ciz(512, 384, "#e8e3d8", (x, w, h) => { for (let j = 0; j < 4; j++) { x.fillStyle = "#a89f8f"; x.fillRect(0, j * 96 + 6, w, 84); for (let i = 0; i < 9; i++) sarma(x, 30 + i * 57, j * 96 + 48, 32, i % 2 ? 1 : -1, { dal: "#f6f2ea", yaprak: ["#f4efe5", "#e9e2d5"], cicek: ["#f8f4ec", "#e6decf", "#a89f8f"], kalin: 7 }); } lekele(x, w, h, 171, 0.08); });
const kilimC = () => ciz(768, 384, "#7a1f1f", (x, w, h) => { [["#8a2222", "#e2cfa4", "#22355c"], ["#d8cdb4", "#2b2a2c", "#8a2222"], ["#6e1a26", "#d9b56a", "#e6dcc6"]].forEach((C, k) => { const X = k * 256; x.fillStyle = C[0]; x.fillRect(X, 0, 256, h); x.strokeStyle = C[1]; x.lineWidth = 10; x.strokeRect(X + 14, 14, 228, h - 28); for (let j = 0; j < 3; j++) { const Y = 74 + j * 118; for (const [s, c] of [[84, 1], [60, 2], [36, 0], [16, 1]]) { x.fillStyle = C[c]; x.beginPath(); x.moveTo(X + 128, Y - s * 0.62); x.lineTo(X + 128 + s, Y); x.lineTo(X + 128, Y + s * 0.62); x.lineTo(X + 128 - s, Y); x.fill(); } for (const q of [40, 216]) gul(x, X + q, Y + 58, 13, [C[1], C[2], C[0]]); } }); });
const cesmeC = () => ciz(512, 320, "#e9e6de", (x, w, h) => { for (const s of [-1, 1]) for (const [a, b, R] of [[60, 230, 56], [140, 250, 44], [90, 120, 40], [170, 170, 34]]) sarma(x, w / 2 + s * a, b, R, s, { dal: "#a9a294", yaprak: ["#c9c3b6", "#b3ac9d"], cicek: ["#d8d3c8", "#b3ac9d", "#8d8678"], kalin: 9 }); x.fillStyle = "#55504a"; x.beginPath(); x.arc(w / 2, 170, 20, 0, 7); x.fill(); lekele(x, w, h, 173, 0.14); });
const kapiC = (ze, ko, ac, n) => ciz(512, 768, ze, (x, w, h, r) => { for (let i = 0; i < 160; i++) { x.fillStyle = `rgba(${r() < 0.6 ? "18,8,4" : "180,110,70"},${0.05 + r() * 0.1})`; x.fillRect(r() * w, 0, 1 + r() * 4, h); } for (const X of [0, 256]) for (const [y0, y1] of n) { x.fillStyle = ko; x.fillRect(X + 34, y0 * h, 188, (y1 - y0) * h); x.fillStyle = ac; x.fillRect(X + 48, y0 * h + 14, 160, (y1 - y0) * h - 28); x.strokeStyle = ko; x.lineWidth = 4; x.strokeRect(X + 66, y0 * h + 32, 124, (y1 - y0) * h - 64); } x.fillStyle = ko; x.fillRect(252, 0, 8, h); x.fillStyle = "#c9a050"; for (const X of [236, 276]) { x.beginPath(); x.arc(X, h * 0.52, 7, 0, 7); x.fill(); } });
const doseC = () => ciz(512, 512, "#8d8680", (x, n) => { for (let j = 0; j < 6; j++) for (let i = 0; i < 4; i++) { const X = i * 128 + (j % 2) * 64, Y = j * 85.3; for (const q of [X, X - n]) { x.fillStyle = ["#a29b94", "#b0a9a1", "#99928c"][(i * 5 + j * 3) % 3]; x.fillRect(q + 2, Y + 2, 124, 81.3); } } lekele(x, n, n, 177, 0.2); });
const ahsapC = () => ciz(256, 256, "#eadfd4", (x, w, h, r) => { for (let i = 0; i < 130; i++) { x.fillStyle = `rgba(40,18,8,${0.05 + r() * 0.16})`; x.fillRect(0, r() * h, w, 1 + r() * 3); } });

let onb = null; unutulacak(() => (onb = null));
export function ahiMalzeme() {
  if (onb) return onb; const D = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.9, ...o }), tk = (c) => doku(c, { tekrar: false }), al = ciz(128, 128, "#ffffff", (x, w, h) => lekele(x, w, h, 179, 0.2)), R = (c, f, uv, guc, kabart, doy, ek) => isle(D({ map: doku(c), ...ek }), f, { uv: [uv, uv], guc, kabart, doy, dik: false });
  onb = {
    ...ahiIcMalzeme(), ahTas: R(tasC(), "puruzlu", 2, 0.35, 1.1, 0.2), ahMermer: R(mermerC(), "puruzlu", 4, 0.2, 0.5, 0.1, { roughness: 0.72 }), ahHarc: R(al, "siva", 4, 0.4, 1, 0.4), ahAlmasik: R(almasikC(), "puruzlu", 3, 0.25, 0.8, 0.2), ahTugla: R(al, "puruzlu", 1, 0.3, 0.7, 0.3), ahTug: R(tuglaC(), "puruzlu", 4, 0.25, 0.7, 0.2),
    ahOrtu: R(ortuC(), "puruzlu", 1, 0.35, 0.8, 0.3), ahMoloz: R(molozC(), "moloz", 4, 0.25, 0.8, 0.2), ahPortal: R(portalC(), "mermer", 4, 0.3, 0.6, 0.1, { roughness: 0.75 }), ahAlci: D({ color: "#e6e2d8" }), ahFiruze: D({ color: "#2f9a98", roughness: 0.25 }), ahKoyu: D({ color: "#141210" }), ahSiva: R(ciz(128, 128, "#ffffff", (x, w, h) => lekele(x, w, h, 181, 0.05)), "siva", 4, 0.3, 0.7, 0.2), ahKum: R(al, "tas", 4, 0.35, 0.6, 0.3),
    ahAhsap: R(ahsapC(), "ahsap", 2, 0.5, 0.6, 0.3, { roughness: 0.6 }), ahKitabe: D({ map: tk(kitabeC()), roughness: 0.7 }), ahKilim: D({ map: tk(kilimC()), roughness: 1 }), ahCesme: D({ map: tk(cesmeC()), roughness: 0.7 }), ahKapi: D({ map: tk(kapiC("#5a2d1c", "#331509", "#6d3a26", [[0.06, 0.32], [0.38, 0.72], [0.78, 0.95]])), roughness: 0.55 }), ahKapi2: D({ map: tk(kapiC("#3f1f16", "#220d08", "#4e2a1f", [[0.2, 0.46], [0.5, 0.6], [0.64, 0.92]])), roughness: 0.5 }), ahDose: D({ map: doku(doseC()) })
  };
  return onb;
}
