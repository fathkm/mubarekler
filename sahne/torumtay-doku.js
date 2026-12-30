// Torumtay Türbesi'nin dokuları: yüksek kabartma yükseklikleri, oyma şeritleri, bezeme levhaları, iç kaplamalar. Tamamı çizim.
import * as THREE from "three";
import { doku, rasgele, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { blok, gul } from "./bursa-ortak.js";
import { ciz, lekele } from "./fatih.js";
import { tufDoku } from "./bulut-d-ortak.js";
import { oyma, bant, hat, dal, dallar, palmet, daire, dolu, kirp, seritTuval } from "./hudavend-hatun-oyma.js";

export const SK = { palmetli: 0, rumi: 1, yildiz: 2, gecme: 3, orgu: 4, burma: 5 }, KS = 6; // oyma şeritleri
export const PK = { gulce: 0, arabesk: 1, satir: 2, madalyon: 3 }, KP = 4; // tek levhalar
const PI2 = Math.PI * 2;

/* ---------- Yüksek kabartma: tuvalden okunan yükseklik ---------- */
const top = (x, X, Y, a, b, t = 0, v = 255) => { x.save(); x.translate(X, Y); x.rotate(t); x.scale(a, b); const g = x.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, `rgb(${v},${v},${v})`); g.addColorStop(0.7, `rgb(${v * 0.8 | 0},${v * 0.8 | 0},${v * 0.8 | 0})`); g.addColorStop(1, `rgb(${v * 0.45 | 0},${v * 0.45 | 0},${v * 0.45 | 0})`); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 1, 0, 7); x.fill(); x.restore(); };
// Sivri uçlu, ortası damarlı yaprak: dipten (X, Y) yukarı, t kadar yatık
const yap = (x, X, Y, a, boy, t, v) => { x.save(); x.translate(X, Y); x.rotate(t); const g = x.createLinearGradient(-a, 0, a, 0); g.addColorStop(0, `rgb(${v * 0.5 | 0},${v * 0.5 | 0},${v * 0.5 | 0})`); g.addColorStop(0.45, `rgb(${v},${v},${v})`); g.addColorStop(0.55, `rgb(${v},${v},${v})`); g.addColorStop(1, `rgb(${v * 0.5 | 0},${v * 0.5 | 0},${v * 0.5 | 0})`); x.fillStyle = g; x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(-a * 1.3, -boy * 0.3, -a * 0.9, -boy * 0.7, 0, -boy); x.bezierCurveTo(a * 0.9, -boy * 0.7, a * 1.3, -boy * 0.3, 0, 0); x.fill(); x.restore(); };
// Sivri göz ağı: her gözün içinde üç yapraklı palmet, düğümlerde üç yapraklı ince palmetler
function gozAgi(x, w, h, n, m) {
  const p = w / n, q = h / m; for (let j = -1; j <= m; j++) for (let i = -1; i <= n; i++) {
    const X = (i + 0.5 + (j & 1) * 0.5) * p, Y = (j + 0.5) * q, L = []; for (let k = 0; k <= 16; k++) { const t = k / 16; L.push([X - p * 0.25 * (1 - Math.cos(2 * Math.PI * t)), Y + q - t * q * 2]); } const R = L.map(([a, b]) => [2 * X - a, b]);
    for (const l of [L, R]) { hat(x, l, p * 0.13, 90); hat(x, l, p * 0.09, 215); hat(x, l, p * 0.03, 150); }
    // yuvarlak kıvrım yok: üç sivri yapraklı palmet
    yap(x, X, Y + q * 0.35, p * 0.12, q * 0.85, 0, 245); for (const e of [-1, 1]) { yap(x, X + e * p * 0.05, Y + q * 0.3, p * 0.09, q * 0.5, e * 0.85, 225); yap(x, X + e * p * 0.04, Y + q * 0.24, p * 0.06, q * 0.24, e * 1.7, 180); } hat(x, [[X, Y + q * 0.2], [X, Y + q * 0.42]], p * 0.055, 180);
    yap(x, X + p * 0.5, Y + q * 0.28, p * 0.05, q * 0.3, 0, 200);
  }
}
const okuyucu = (w, h, f, yum = 2) => { const [, x] = tuval(w, h); x.fillStyle = "#000"; x.fillRect(0, 0, w, h); f(x, w, h); const a = x.getImageData(0, 0, w, h).data, H = new Float32Array(w * h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let s = 0, n = 0; for (let b = -yum; b <= yum; b++) for (let c = -yum; c <= yum; c++) { const J = j + b, I = i + c; if (J < 0 || I < 0 || J >= h || I >= w) continue; s += a[(J * w + I) * 4]; n++; } H[j * w + i] = s / n / 255; } return (s, t) => H[Math.min(h - 1, Math.max(0, Math.round((1 - t) * (h - 1)))) * w + Math.min(w - 1, Math.max(0, Math.round(s * (w - 1))))]; };
export const kabartilar = () => ({
  pano: okuyucu(384, 384, (x, w, h) => gozAgi(x, w, h, 4, 5)),
  kule: okuyucu(900, 360, (x, w, h) => { gozAgi(x, w, h, 10, 3); for (let i = 0; i < 24; i++) top(x, (i + 0.5) * w / 24, h - 12, w / 46, 16, 0, 210); }),
  ayak: okuyucu(128, 512, (x, w, h) => { for (let j = 0; j < 5; j++) { const Y = (j + 0.55) * h / 5; yap(x, w / 2, Y + 34, 24, 78, 0, 240); for (const s of [-1, 1]) { yap(x, w / 2 + s * 8, Y + 34, 18, 66, s * 0.75, 215); yap(x, w / 2 + s * 8, Y + 38, 13, 50, s * 1.35, 190); } hat(x, [[8, Y + 44], [w / 2, Y + 30], [w - 8, Y + 44]], 9, 170); } })
});

/* ---------- Oyma levhalar ---------- */
const levhalar = () => oyma(2048, 512, (x, W, h, r) => {
  const Q = 512, P = (k, f) => kirp(x, k * Q, 0, Q, h, () => { x.save(); x.translate(k * Q, 0); dolu(x, 0, 0, Q, Q, 80); f(); x.restore(); }), c = Q / 2;
  P(0, () => { daire(x, c, c, 250, 230); daire(x, c, c, 226, 60); for (let i = 0; i < 12; i++) { const t = i * PI2 / 12, L = Array.from({ length: 25 }, (_, k) => { const a = (k / 24) * PI2; return [c + 112 * Math.cos(t) + 112 * Math.cos(a), c + 112 * Math.sin(t) + 112 * Math.sin(a)]; }); bant(x, L, 15, { kap: true, alt: 60 }); } const L = Array.from({ length: 40 }, (_, k) => [c + 214 * Math.cos(k * PI2 / 40), c + 214 * Math.sin(k * PI2 / 40)]); bant(x, L, 16, { kap: true }); daire(x, c, c, 26, 220); });
  const arab = (cx, cy, k) => { for (const s of [-1, 1]) { dal(x, cx + s * 118 * k, cy + 92 * k, 96 * k, s > 0 ? 2.6 : 0.54, s, 13 * k); dal(x, cx + s * 100 * k, cy - 70 * k, 84 * k, s > 0 ? -2.2 : -0.94, -s, 12 * k); bant(x, [[cx, cy + 226 * k], [cx + s * 50 * k, cy + 120 * k], [cx - s * 44 * k, cy], [cx + s * 34 * k, cy - 110 * k], [cx, cy - 214 * k]], 13 * k); } palmet(x, cx, cy - 120 * k, -Math.PI / 2, 80 * k, 5); palmet(x, cx, cy + 40 * k, -Math.PI / 2, 66 * k, 5); };
  P(1, () => arab(c, c, 1));
  P(2, () => { for (let j = 0; j < 4; j++) { dallar(x, 18, 18 + j * 121, Q - 36, 108, 54, 9, r); dolu(x, 12, 12 + j * 121, Q - 24, 7, 235); } dolu(x, 0, 0, Q, 12, 240); dolu(x, 0, Q - 14, Q, 14, 240); dolu(x, 0, 0, 13, Q, 240); dolu(x, Q - 13, 0, 13, Q, 240); });
  P(3, () => { daire(x, c, c, 252, 235); daire(x, c, c, 224, 62); x.save(); x.beginPath(); x.arc(c, c, 222, 0, 7); x.clip(); for (let i = 0; i < 6; i++) dal(x, c + 128 * Math.cos(i * PI2 / 6), c + 128 * Math.sin(i * PI2 / 6), 74, i * PI2 / 6, i % 2 ? 1 : -1, 10); palmet(x, c, c + 34, -Math.PI / 2, 84, 7); x.restore(); });
}, { tohum: 1278, zemin: 80, dip: 0.4, isik: 1.1, leke: 0.2 });

/* ---------- İç kaplamalar ---------- */
const siva = () => ciz(512, 512, "#e9e9e7", (x, w, h) => lekele(x, w, h, 77, 0.06));
// Yapraklı dal: yol boyunca karşılıklı sivri yapraklar
const yaprakli = (x, L, ara, boy, c, c2) => { x.strokeStyle = c; x.lineWidth = boy * 0.16; x.lineJoin = "round"; x.beginPath(); L.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); let k = 0; for (let i = 1; i < L.length; i++) { const [a, b] = L[i - 1], [d, e] = L[i], u = Math.hypot(d - a, e - b), t = Math.atan2(e - b, d - a); for (let q = ara / 2; q < u; q += ara, k++) for (const s of [-1, 1]) { x.save(); x.translate(a + ((d - a) * q) / u, b + ((e - b) * q) / u); x.rotate(t + s * 0.85); x.fillStyle = k % 2 ? c : c2; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(boy * 0.5, -boy * 0.32, boy, 0); x.quadraticCurveTo(boy * 0.5, boy * 0.32, 0, 0); x.fill(); x.restore(); } } };
// Yeşil örtü: kumaştaki yazılar okunamadığı için zikzak kuşakların içi yapraklı dalla dolduruldu
const ortu = () => ciz(1024, 1024, "#3f4632", (x, w, h) => { const zz = (y, en, f) => { x.strokeStyle = f; x.lineWidth = en; x.lineJoin = "miter"; x.beginPath(); for (let i = -1; i <= 9; i++) x.lineTo(i * 128, y + (i & 1 ? -78 : 0)); x.stroke(); }, yol = (y) => Array.from({ length: 11 }, (_, i) => [(i - 1) * 128, y + ((i - 1) & 1 ? -78 : 0)]); for (let j = -1; j < 7; j++) { const Y = j * 170.667 + 96; zz(Y, 104, "#394030"); yaprakli(x, yol(Y - 20), 29, 27, "#c6bd94", "#b1a87f"); yaprakli(x, yol(Y + 20), 29, 27, "#b1a87f", "#c6bd94"); for (const s of [-1, 1]) { zz(Y + s * 50, 6, "#c6bd94"); zz(Y + s * 60, 2.5, "#a79e76"); } zz(Y + 85, 14, "#8f8a66"); zz(Y + 85, 6, "#444b36"); } });
// Torumtay'ın sandukasının alın levhası: mavi-boz zemin, yaldızlı kabartma dallar, bir sıra gülçe (yazı satırlarının yerinde bezeme)
const alin = () => ciz(1024, 1024, "#5d7480", (x, w, h, r) => { lekele(x, w, h, 78, 0.16); const A = "#b79a52", A2 = "#d0b878", dalga = (a, b, y, g, n) => Array.from({ length: 41 }, (_, i) => [a + ((b - a) * i) / 40, y + g * Math.sin((i / 40) * Math.PI * n)]); for (const Y of [600, 790]) { x.strokeStyle = A; x.lineWidth = 12; x.strokeRect(70, Y, w - 140, 170); yaprakli(x, dalga(100, w - 100, Y + 85, 38, 7), 17, 42, "#8da0a6", "#a3b3b7"); } x.fillStyle = A; x.fillRect(60, 566, w - 120, 14); x.fillRect(60, 404, w - 120, 14); for (let i = 0; i < 6; i++) gul(x, 145 + i * 147, 492, 56, [A2, A, "#6b5a2e"], i * 0.4); for (const s of [-1, 1]) yaprakli(x, Array.from({ length: 30 }, (_, i) => { const t = i / 29; return [w / 2 + s * (40 + 330 * t), 215 + 150 * t - 45 * Math.sin(t * Math.PI * 2)]; }), 14, 46, A, A2); gul(x, w / 2, 170, 60, [A2, A, "#6b5a2e"]); });

let onb = null; unutulacak(() => (onb = null));
// Renk dokusu telefonda belleği aşmasın diye küçültülür; kabartma dokusu tam boy kalır
const kucult = (c, k = 0.7) => { const [y, x] = tuval(Math.round(c.width * k), Math.round(c.height * k)); x.imageSmoothingQuality = "high"; x.drawImage(c, 0, 0, y.width, y.height); return y; };
export function toMalzeme() {
  if (onb) return onb; const Y = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.93, ...o }), gz = tufDoku(1.6, 1279), gm = tufDoku(0.5, 1280), [oc, ok] = seritTuval(["palmetli", "rumi", "yildiz", "gecme", "orgu", "burma"], 256, 1024, 1267, { dip: 0.4 }), [pc, pk] = levhalar();
  const ic = (o) => { const m = Y(o); m.onBeforeCompile = (h) => { h.fragmentShader = h.fragmentShader.replace("#include <lights_fragment_begin>", THREE.ShaderChunk.lights_fragment_begin.replace("#if ( NUM_HEMI_LIGHTS > 0 )", "#if 0")); }; return m; };
  return (onb = { 
    toTas: isle(Y({ map: gz }), "tas", { uv: [4, 4], guc: 0.45, kabart: 1.8, doy: 0.08, buyut: 0.6 }), toMer: isle(Y({ map: gm, roughness: 0.75 }), "puruzlu", { uv: [4, 4], guc: 0.3, kabart: 0.35, doy: 0.06 }), toSilme: isle(Y({ map: gz }), "puruzlu", { uv: [4, 4], guc: 0.4, kabart: 0.55, doy: 0.08 }),
    toOyma: Y({ map: doku(kucult(oc), { tam: true }), bumpMap: doku(ok, { renk: false }), bumpScale: 3 }), toPano: Y({ map: doku(kucult(pc), { tam: true, tekrar: false }), bumpMap: doku(pk, { renk: false, tekrar: false }), bumpScale: 3 }),
    toDuvar: isle(Y({ map: doku(blok(1268, ["#bdb099", "#b0a28b", "#c7bba6", "#a79983", "#b9a892"], { sira: 9, w0: 0.5, w1: 1.1, derz: "#8d8270", dg: 3, yas: 0.3 })) }), "tas", { uv: [4, 4], guc: 0.7, kabart: 1, doy: 0.1 }),
    toDoseme: isle(Y({ map: doku(blok(1270, ["#c9c3b7", "#beb7aa", "#d3cdc2", "#b5ada0"], { sira: 9, w0: 0.5, w1: 1.1, derz: "#8f887c", dg: 3, yas: 0.25 })), roughness: 0.85 }), "puruzlu", { uv: [4, 4], guc: 0.35, kabart: 0.4, doy: 0.08, dik: false }),
    toKara: Y({ color: "#0b0c0d", roughness: 0.25 }), toDemir: Y({ color: "#1b1b1c", roughness: 0.5, metalness: 0.45 }), toAhsap: Y({ color: "#6d4128", roughness: 0.6 }), toKaya: Y({ roughness: 1 }), toYaprak: Y({ roughness: 0.85 }), toCini: Y({ roughness: 0.3 }),
    icToSiva: ic({ map: doku(siva()), roughness: 0.95 }), icToYer: isle(ic({ map: doku(blok(1271, ["#9a9088", "#8b8179", "#a89e95", "#7f756d", "#948a86"], { sira: 9, w0: 0.45, w1: 0.95, derz: "#77706a", dg: 5, yas: 0.35 })), roughness: 0.92 }), "tas", { uv: [4, 4], guc: 0.7, kabart: 0.9, doy: 0.15, dik: false }), icToTas: ic({ map: gz, roughness: 0.9 }), icToOrtu: ic({ map: doku(ortu()), roughness: 0.8 }), icToAlin: ic({ map: doku(alin(), { tekrar: false }), roughness: 0.6 }), icToAhsap: ic({ color: "#4a2c1c", roughness: 0.55 }), icToGun: ic({ color: "#ffffff", emissive: "#eaf1fa", emissiveIntensity: 1.1 }), icToDemir: ic({ color: "#2a2422", roughness: 0.5, metalness: 0.4 }), icToBakir: ic({ color: "#6b4a30", roughness: 0.4, metalness: 0.7 }), icKureTo: ic({ color: "#fff3dc", emissive: "#ffd9a0", emissiveIntensity: 1.5 }),
    icKristalTo: new THREE.MeshStandardMaterial({ color: "#cfe6e2", transparent: true, opacity: 0.12, roughness: 0.05, metalness: 0.2, vertexColors: true, side: THREE.DoubleSide, depthWrite: false }) });
}
