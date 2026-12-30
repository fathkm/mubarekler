// Amasya'daki üç komşu türbenin (Halîfet Gazi, Kadılar, Şâdgeldi Paşa) dokuları: oyma şeritleri, bezeme levhaları, moloz duvar, tuğla, döşeme. Tamamı çizim.
import * as THREE from "three";
import { doku, rasgele, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { blok } from "./bursa-ortak.js";
import { ciz, lekele } from "./fatih.js";
import { gozenekDoku } from "./uc-kumbetler-orgu.js";
import { oyma, bant, hat, dal, palmet, daire, dolu, kirp, SERIT, cerceve } from "./hudavend-hatun-oyma.js";

export const SK = { burma: 0, yildizli: 1, rumi: 2, gecme: 3 }, KS = 4; // oyma şeritleri (sıra, sütunce için burma başta)
export const PK = { semse: 0, sekiz: 1, muhur: 2, ag: 3, dallar: 4, kilit: 5, cark: 6, kivrim: 7 }, PX = 4, PY = 2; // tek levhalar
const PI2 = Math.PI * 2, gr = (v) => `rgb(${v},${v},${v})`;

/* ---------- Oyma şeritleri ---------- */
// Cephenin iki yanındaki yüksek kuşak: bir sütunda çapraz, ötekinde kırık çizgi; aralarını dik kollar bağlar (düzen fotoğraftan)
function yildizli(x, X, W, H) {
  const n = 5, p = H / n, a = W / 3, h = p / 2, en = W * 0.05, B = (L) => bant(x, L, en, { oluk: 0.22, alt: 30 });
  for (let k = -1; k <= n; k++) for (let c = -1; c <= 3; c++) {
    const A = X + (c + 0.5) * a, Y = (k + 0.25) * p + (c & 1 ? h : 0); // çaprazın ortası; alt sırada kırık çizgi
    B([[A - a / 2, Y - h * 0.14], [A + a / 2, Y + h * 0.14]]); B([[A - a / 2, Y + h * 0.14], [A + a / 2, Y - h * 0.14]]);
    for (const s of [-1, 1]) { B([[A + (s * a) / 2, Y + h * 0.14], [A + (s * a) / 2, Y + h * 0.86]]); B([[A - (s * a) / 2, Y + h * 0.5], [A - s * a * 0.24, Y + h * 0.5], [A + s * a * 0.24, Y + h * 1.5], [A + (s * a) / 2, Y + h * 1.5]]); }
  }
}
const seritler = () => oyma(256 * KS, 1024, (x) => ["burma", "yildizli", "rumi", "gecme"].forEach((a, i) => kirp(x, i * 256, 0, 256, 1024, () => { dolu(x, i * 256, 0, 256, 1024, 80); (a === "yildizli" ? yildizli : SERIT[a])(x, i * 256, 256, 1024); if (i) cerceve(x, i * 256, 256, 1024, i === 1 ? 5 : 9); })), { tohum: 1209, zemin: 80, dip: 0.44, isik: 1.05, leke: 0.25 });

/* ---------- Tek levhalar ---------- */
const levhalar = () => oyma(512 * PX, 512 * PY, (x, W, h, r) => {
  const Q = 512, c = 256, don = (t, q) => [c + q * Math.cos(t), c + q * Math.sin(t)];
  const P = (k, f) => kirp(x, (k % PX) * Q, ((k / PX) | 0) * Q, Q, Q, () => { x.save(); x.translate((k % PX) * Q, ((k / PX) | 0) * Q); f(); x.restore(); }), cok = (n, q, f = 0) => Array.from({ length: n }, (_, i) => don(f + (i / n) * PI2, q));
  P(0, () => { dolu(x, 0, 0, Q, Q, 205); daire(x, c, c, 250, 120); for (let i = 0; i < 16; i++) { const t = (i / 16) * PI2; x.save(); x.translate(...don(t, 140)); x.rotate(t); for (const [k, v] of [[1.08, 70], [1, 190], [0.72, 235], [0.4, 150]]) { x.fillStyle = gr(v); x.beginPath(); x.ellipse(0, 0, 108 * k, 25 * k, 0, 0, 7); x.fill(); } x.restore(); } daire(x, c, c, 44, 70); daire(x, c, c, 34, 215); });
  P(1, () => { dolu(x, 0, 0, Q, Q, 205); daire(x, c, c, 236, 120); for (const f of [0, Math.PI / 4]) bant(x, cok(4, 232, f), 30, { kap: true, oluk: 0.25, alt: 60 }); bant(x, cok(8, 120, Math.PI / 8), 22, { kap: true, oluk: 0.25 }); for (let i = 0; i < 8; i++) bant(x, [don((i / 8) * PI2 + Math.PI / 8, 120), don((i / 8) * PI2 + Math.PI / 8, 172)], 18, { oluk: 0.25 }); daire(x, c, c, 58, 175); });
  P(2, () => { dolu(x, 0, 0, Q, Q, 205); for (const f of [Math.PI / 6, -Math.PI / 6]) bant(x, cok(3, 244, f), 32, { kap: true, oluk: 0.25, alt: 80 }); daire(x, c, c, 46, 130); daire(x, c, c, 30, 215); });
  P(3, () => { dolu(x, 0, 0, Q, Q, 90); for (let j = -1; j < 4; j++) for (let i = -1; i < 4; i++) { const a = (i + 0.5 + (j & 1) * 0.5) * 176, b = (j + 0.5) * 152, S = []; for (let k = 0; k < 20; k++) { const q = k % 2 ? 46 : 78, t = (k / 20) * PI2; S.push([a + q * Math.cos(t), b + q * Math.sin(t)]); } bant(x, S, 12, { kap: true, oluk: 0.25 }); for (let k = 0; k < 6; k++) { const t = (k * Math.PI) / 3; bant(x, [[a + 78 * Math.cos(t), b + 78 * Math.sin(t)], [a + 102 * Math.cos(t), b + 102 * Math.sin(t)]], 11, { oluk: 0.25 }); } } dolu(x, 0, 0, Q, 14, 230); dolu(x, 0, Q - 14, Q, 14, 230); dolu(x, 0, 0, 14, Q, 230); dolu(x, Q - 14, 0, 14, Q, 230); });
  P(4, () => { dolu(x, 0, 0, Q, Q, 85); for (const s of [-1, 1]) { for (const e of [-1, 1]) dal(x, c + s * 104, c + e * 112, 92, s > 0 ? 2.6 : 0.54, s * e, 17, { tur: 5, n: 3 }); bant(x, [[c, 500], [c + s * 60, 400], [c - s * 52, 256], [c + s * 60, 112], [c, 12]], 18, { oluk: 0.25 }); } palmet(x, c, 170, -Math.PI / 2, 92, 5); palmet(x, c, 440, -Math.PI / 2, 80, 5); for (const [a, b, w, k] of [[0, 0, Q, 12], [0, Q - 12, Q, 12], [0, 0, 12, Q], [Q - 12, 0, 12, Q]]) dolu(x, a, b, w, k, 235); });
  P(5, () => { dolu(x, 0, 0, Q, Q, 95); for (let j = -1; j < 7; j++) for (let i = -1; i < 7; i++) { const a = (i + (j & 1) * 0.5) * 92, b = j * 80, s = (i + j) & 1 ? 1 : -1; bant(x, [[a - 40, b - 30], [a, b - 10 * s], [a + 40, b - 30]], 15, { oluk: 0.25 }); bant(x, [[a, b - 10 * s], [a, b + 44]], 15, { oluk: 0.25 }); bant(x, [[a - 40, b + 40], [a - 14, b + 20], [a + 18, b + 34]], 13); } });
  P(6, () => { dolu(x, 0, 0, Q, Q, 205); daire(x, c, c, 238, 110); for (let i = 0; i < 12; i++) { const t = (i / 12) * PI2; bant(x, [don(t, 40), don(t + 0.2, 130), don(t, 222)], 20, { oluk: 0.25 }); } bant(x, cok(48, 226), 22, { kap: true, alt: 60 }); bant(x, cok(6, 128), 16, { kap: true, oluk: 0.25 }); bant(x, cok(6, 128, Math.PI / 6), 16, { kap: true, oluk: 0.25 }); daire(x, c, c, 34, 210); });
  P(7, () => { dolu(x, 0, 0, Q, Q, 85); for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { dal(x, 86 + i * 170, 86 + j * 170, 82, i * 1.7 + j, (i + j) % 2 ? 1 : -1, 14, { tur: 5.4, n: 3 }); } for (const s of [170, 340]) { hat(x, [[s, 0], [s, Q]], 9, 190); } });
}, { tohum: 1210, zemin: 90, dip: 0.44, isik: 1.05, leke: 0.2 });

/* ---------- Moloz duvar (4 m, dikişsiz): köşeli kırık taşlar, içeri kaçmış açık harç. Her nokta en yakın taş çekirdeğine bağlanır ---------- */
const moloz = (tohum, SU, SR, renkler, harc, koyu, fark = 0.3, kat = 1) => {
  const n = 512, N = n * kat, r = rasgele(tohum), [c, x] = tuval(N), [k, y] = tuval(N), A = x.createImageData(N, N), K = y.createImageData(N, N), ax = 0.72, T = [];
  for (let j = 0; j < SR; j++) for (let i = 0; i < SU; i++) { const q = new THREE.Color(renkler[(r() * renkler.length) | 0]), v = 1 - fark / 2 + r() * fark; T.push([(i + (j & 1) * 0.5 + 0.12 + r() * 0.76) * (n / SU), (j + 0.18 + r() * 0.64) * (n / SR), Math.sqrt(q.r) * v * 255, Math.sqrt(q.g) * v * 255, Math.sqrt(q.b) * v * 255, 0.62 + r() * 0.38, (r() - 0.5) * 0.03, (r() - 0.5) * 0.03, r() * r() * 7]); }
  const G = Array.from({ length: 64 * 64 }, () => r()), gr2 = (a, b) => { const i = Math.floor(a), j = Math.floor(b), u = a - i, v = b - j, g = (p, q) => G[(p & 63) + (q & 63) * 64]; return (g(i, j) * (1 - u) + g(i + 1, j) * u) * (1 - v) + (g(i, j + 1) * (1 - u) + g(i + 1, j + 1) * u) * v; }, H = new THREE.Color(harc), hr = [Math.sqrt(H.r) * 255, Math.sqrt(H.g) * 255, Math.sqrt(H.b) * 255];
  for (let Yn = 0; Yn < N; Yn++) for (let Xn = 0; Xn < N; Xn++) {
    const X = Xn / kat, Y = Yn / kat, w = (gr2(X / 16, Y / 16) - 0.5) * 8 + (gr2(X / 3, Y / 3) - 0.5) * 2.4, px = X + w, py = Y + (gr2(X / 16 + 31, Y / 16 + 17) - 0.5) * 8; let a = 1e9, b2 = 1e9, m = null, mx = 0, my = 0; const J = Math.floor((py / n) * SR), I = Math.floor((px / n) * SU);
    for (let j = J - 1; j <= J + 1; j++) for (let i = I - 2; i <= I + 1; i++) { const t = T[((j + SR) % SR) * SU + ((i + SU) % SU)], ox = Math.floor(i / SU) * n, oy = Math.floor(j / SR) * n, dx = (px - t[0] - ox) * ax, dy = py - t[1] - oy, d = Math.sqrt(dx * dx + dy * dy) + t[8] * 0.6; if (d < a) { b2 = a; a = d; m = t; mx = dx; my = dy; } else if (d < b2) b2 = d; }
    const e = b2 - a - 2.2 - gr2(X / 4 + 9, Y / 4) * 2.4, u = Math.max(0, Math.min(1, e / (kat > 1 ? 2.6 : 5))), s = u * u * (3 - 2 * u), ince = kat > 1 ? 0.5 * gr2(X / 1.5, Y / 1.5) + 0.5 * gr2(X * 1.3, Y * 1.3) : gr2(X / 1.5, Y / 1.5), kaba = gr2(X / 13, Y / 13), z = s * m[5] * (0.9 + mx * m[6] + my * m[7]) + ince * 0.1, h = Math.max(0, Math.min(255, 40 + 190 * z)), i4 = (Yn * N + Xn) * 4, tn = (kat > 1 ? 0.66 + 0.5 * ince + 0.2 * kaba : 0.8 + 0.22 * ince + 0.2 * kaba) * (0.86 + 0.14 * Math.min(1, e / 12)), hk = koyu + 0.35 * kaba + 0.2 * ince;
    for (let q = 0; q < 3; q++) { A.data[i4 + q] = hr[q] * hk * (1 - s) + m[2 + q] * tn * s; K.data[i4 + q] = h; } A.data[i4 + 3] = K.data[i4 + 3] = 255;
  }
  x.putImageData(A, 0, 0); y.putImageData(K, 0, 0); return [c, k];
};
/* ---------- İnce tuğla sıraları, kalın harç (2 m) ---------- */
const tugla = () => oyma(1024, 1024, (x, w, h, r) => { const n = 30, b = h / n; for (let j = 0; j < n; j++) { let a = -r() * 160; while (a < w) { const l = 110 + r() * 110, v = 130 + r() * 110, dy = (r() - 0.5) * 7, kr = r() < 0.18 ? 0.4 : 1; for (const [k, z] of [[0, 0.7], [2, 1]]) { x.fillStyle = gr((v * z * kr) | 0); x.fillRect(a + 4 + k, j * b + 9 + k + dy, l - 9 - 2 * k, b * (0.5 + r() * 0.14) - 2 * k); } a += l; } } }, { zemin: 118, dip: 0.55, tohum: 71, isik: 0.8, ton: [255, 248, 238], sonra: (x, y, w, h) => { const r = rasgele(72), n = 30, b = h / n; for (let j = 0; j < n; j++) for (let a = -20; a < w; ) { const l = 60 + r() * 140; x.globalAlpha = 0.55 + r() * 0.2; x.fillStyle = ["#6f5145", "#61463b", "#7d6153", "#5d4a41", "#786457"][(r() * 5) | 0]; x.fillRect(a, j * b + 9, l, b * 0.6); a += l; } x.globalAlpha = 1; } });
/* ---------- Sokağın kilitli parke taşı (1,6 m) ve bahçenin levha döşemesi ---------- */
const parke = () => ciz(512, 512, "#6f6a63", (x, w, h, r) => { const a = 64, b = 32; for (let j = 0; j < 16; j++) for (let i = -1; i < 9; i++) { const X = i * a + (j & 1) * 32, Y = j * b, v = 0.86 + r() * 0.22; for (const o of [0]) { x.fillStyle = `rgb(${(150 * v) | 0},${(145 * v) | 0},${(137 * v) | 0})`; x.beginPath(); const z = 5; x.moveTo(X + 2 + o, Y + 2); for (let k = 0; k <= 4; k++) x.lineTo(X + 2 + (k * (a - 4)) / 4, Y + 2 + (k % 2 ? z : 0)); for (let k = 4; k >= 0; k--) x.lineTo(X + 2 + (k * (a - 4)) / 4, Y + b - 2 + (k % 2 ? z : 0)); x.fill(); } } lekele(x, w, h, 73, 0.16); });
const yaprak = () => { const [c, x] = tuval(256), r = rasgele(79); x.clearRect(0, 0, 256, 256); for (let i = 0; i < 74; i++) { const a = r() * PI2, q = 108 * Math.sqrt(r()), v = 150 + r() * 105; x.save(); x.translate(128 + q * Math.cos(a), 128 + q * Math.sin(a)); x.rotate(r() * 6.28); x.fillStyle = gr(v | 0); x.beginPath(); x.moveTo(0, 17); x.quadraticCurveTo(-19, 9, -14, -5); x.quadraticCurveTo(-6, -4, 0, -19); x.quadraticCurveTo(6, -4, 14, -5); x.quadraticCurveTo(19, 9, 0, 17); x.fill(); x.restore(); } return c; };
const igne = () => { const [c, x] = tuval(256), r = rasgele(83); x.clearRect(0, 0, 256, 256); for (let k = 0; k < 11; k++) { const a = r() * PI2, A = 20 + r() * 84, X = 128 + Math.cos(a) * A * 0.8, Y = 128 + Math.sin(a) * A * 0.8, t = r() * PI2; for (let i = 0; i < 34; i++) { const s = (i / 34) * 62 - 31, e = i % 2 ? 1 : -1, v = 140 + r() * 115; x.strokeStyle = gr(v | 0); x.lineWidth = 2.2; x.beginPath(); const p = X + Math.cos(t) * s, q = Y + Math.sin(t) * s, u = t + e * (0.9 + r() * 0.5), l = 13 + r() * 9; x.moveTo(p, q); x.lineTo(p + Math.cos(u) * l, q + Math.sin(u) * l); x.stroke(); } } return c; };

let onb = null; unutulacak(() => (onb = null));
const kucult = (c, k) => { const [y, x] = tuval(Math.round(c.width * k), Math.round(c.height * k)); x.imageSmoothingQuality = "high"; x.drawImage(c, 0, 0, y.width, y.height); return y; };
import { kapiMalzeme, lahitMalzeme, toprakDoku } from "./amasya-uclu-kapi.js";
export function auMalzeme(cep) {
  if (onb) return onb; const Y = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.94, ...o }), gz = gozenekDoku(), [oc, ok] = seritler(), [pc, pk] = levhalar(), kb = cep ? 0.5 : 0.75;
  const kab = ([c, k], o, g) => Y({ map: doku(kucult(c, cep ? 0.75 : 1)), bumpMap: doku(kucult(k, kb), { renk: false }), bumpScale: g, ...o });
  const molMat = ([c, k], g) => isle(Y({ map: doku(c), bumpMap: doku(k, { renk: false }), bumpScale: g }), "puruzlu", { uv: [4, 4], guc: 0.45, kabart: 0.9, doy: 0.15 });
  return (onb = {
    auKapi: kapiMalzeme(cep), auLahit: lahitMalzeme(), auToprak: Y({ map: doku(toprakDoku()), roughness: 1 }),
    auTas: isle(Y({ map: gz }), "tas", { uv: [4, 4], guc: 0.7, kabart: 1.0, doy: 0.12, buyut: 0.6 }), auSilme: isle(Y({ map: gz }), "puruzlu", { uv: [4, 4], guc: 0.4, kabart: 0.5, doy: 0.08 }),
    auOyma: Y({ map: doku(kucult(oc, 0.75), { tam: true }), bumpMap: doku(ok, { renk: false }), bumpScale: 3.2 }), auPano: Y({ map: doku(kucult(pc, 0.75), { tam: true, tekrar: false }), bumpMap: doku(kucult(pk, 0.75), { renk: false, tekrar: false }), bumpScale: 3.2 }),
    auMoloz: molMat(moloz(1213, 11, 15, ["#cfc7b9", "#c0b6a5", "#d9d2c6", "#b5aa97", "#c8bca8", "#d3c9b7"], "#cfc6b7", 0.56, 0.3, cep ? 1 : 2), 5), auIcMoloz: molMat(moloz(1214, 17, 25, ["#cbc1ae", "#c2b7a2", "#d2c9b8", "#b9ad97", "#c8bba3", "#cfc4af", "#bfa98f"], "#d8cdb9", 0.74, 0.34, cep ? 1 : 2), 4.2),
    auTugla: kab(tugla(), {}, 3), auDoseme: isle(Y({ map: doku(blok(1215, ["#b9b6b0", "#aeaaa4", "#c4c1bb", "#a29e98"], { sira: 9, w0: 0.7, w1: 1.1, derz: "#7f7a73", dg: 3, yas: 0.2 })), roughness: 0.88 }), "puruzlu", { uv: [4, 4], guc: 0.35, kabart: 0.4, doy: 0.06, dik: false }),
    auParke: Y({ map: doku(parke()), roughness: 0.93 }), auKara: Y({ color: "#0d0c0b", roughness: 0.6 }), auDemir: Y({ color: "#17181a", roughness: 0.5, metalness: 0.45 }), auPas: Y({ color: "#7a4632", roughness: 0.75, metalness: 0.15 }), auFener: Y({ color: "#dfe3e3", roughness: 0.35, metalness: 0.2 }),
    auYaprak: Y({ map: doku(yaprak(), { tekrar: false }), alphaTest: 0.42, roughness: 0.8 }), auIgne: Y({ map: doku(igne(), { tekrar: false }), alphaTest: 0.36, roughness: 0.9 }), auDal: Y({ roughness: 1 }), auOt: Y({ roughness: 1 })
  });
}
