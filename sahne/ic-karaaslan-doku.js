// İç Karaaslan (Sâhib Ziyâeddin Karaaslan) Türbesi: ölçüler, renkler ve kaplamalar (tamamı çizim). Dayanak: Commons'taki dört fotoğraf (2008).
import * as THREE from "three";
import { doku, rasgele, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { renk } from "./yapi.js";
import { malzemeler, cz, leke } from "./barok-ortak.js";
import { gozenekDoku } from "./uc-kumbetler-orgu.js";

export const T_ = (L) => L.map((c) => renk(c));
// AP: sekizgenin iç teğeti, KE: yarı kenar, PI: köşe ayağının iç kenarı, BU: üst tuğla kuşağın altı, SH: saçak, TEP: külah ucu, AI: iç teğet, F0: iç döşeme
export const A = { AP: 3.5, PI: 1.19, BU: 5.86, SH: 6.4, TEP: 12.8, AI: 2.72, F0: 0.03, CK: 0.13, OD: 5.5, KS: 6.15, KH: 2.45 };
A.KE = A.AP * Math.tan(Math.PI / 8); A.IE = A.AI * Math.tan(Math.PI / 8);
export const DP = 0.3; // geçme desenin bir dönemi (metre)
export const R = {
  tas: T_(["#b7a68e", "#ad9c85", "#bfaf96", "#b1a088", "#a8967f"]), harc: renk("#8f7a5f"), desen: renk("#ffffff"),
  tug: T_(["#a88a69", "#9f8262", "#b0926f", "#987b5c", "#a58766", "#9c7d5f"]), kizil: renk("#9a6a4c"), tugHarc: renk("#8f7759"), kul: T_(["#c8baa3", "#bdae96", "#d2c5af", "#b2a38c", "#c3b49c"]), kulHarc: renk("#9e9585"),
  mer: T_(["#ad9d86", "#a09079", "#b8aa93", "#a5957e"]), merK: renk("#7f7156"), beyaz: T_(["#cfc3aa", "#c4b79c"]), pen: renk("#c3b9a5"), demir: renk("#1b1a19"),
  ic: T_(["#6f6358", "#60564c", "#7d7063", "#665c55", "#84786b", "#584f49", "#8a7e71"]), icTug: T_(["#8e7765", "#816b5a", "#9b8572"]), icHarc: renk("#978670"), doseme: T_(["#b4aaa0", "#a89e95", "#beb5aa", "#aea398"])
};
/* Kazılı geçme: kareler arasında yatay ve dikey uzun altıgenler. Bir dönemde bir kare, iki altıgen vardır; kare kenarı dönemin yarısıdır */
const CZ = 4;
const cizgiler = (f, n) => { const p = n / CZ, q = p / 4; for (let i = 0; i < CZ; i++) for (let j = 0; j < CZ; j++) { const X = (i + 0.5) * p, Y = (j + 0.5) * p; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { f([X + a * q, Y + b * q], [X + a * 2 * q, Y + b * 2 * q], a * b > 0); } f([X - q, Y - q], [X + q, Y - q]); f([X + q, Y - q], [X + q, Y + q]); f([X + q, Y + q], [X - q, Y + q]); f([X - q, Y + q], [X - q, Y - q]); } };
const desen = (kab) => { const n = 1024, [c, x] = tuval(n), r = rasgele(1232); x.lineCap = "round"; x.fillStyle = kab ? "#c4c4c4" : "#ab9068"; x.fillRect(0, 0, n, n);
  const p = n / CZ, q = p / 4, L = []; for (let i = 0; i < CZ; i++) for (let j = 0; j < CZ; j++) { const X = (i + 0.5) * p, Y = (j + 0.5) * p; L.push([[X - q, Y - q], [X + q, Y - q], [X + q, Y + q], [X - q, Y + q]]); L.push([[X + q, Y - q], [X + 2 * q, Y - 2 * q], [X + 3 * q, Y - q], [X + 3 * q, Y + q], [X + 2 * q, Y + 2 * q], [X + q, Y + q]]); L.push([[X - q, Y + q], [X + q, Y + q], [X + 2 * q, Y + 2 * q], [X + q, Y + 3 * q], [X - q, Y + 3 * q], [X - 2 * q, Y + 2 * q]]); }
  if (!kab) { for (const P of L) { const v = 0.9 + r() * 0.2, k = r(); x.fillStyle = `rgba(${k < 0.5 ? "146,120,86" : k < 0.8 ? "198,172,140" : "166,140,102"},${0.05 + Math.abs(v - 1) * 0.7})`; for (const a of [0, -n]) for (const b of [0, -n]) { x.beginPath(); for (const [X, Y] of P) x.lineTo(X + a, Y + b); x.fill(); } } leke(x, n, n, 77, 0.1); for (let i = 0; i < 9000; i++) { x.fillStyle = r() < 0.55 ? `rgba(96,74,54,${r() * 0.22})` : `rgba(255,244,226,${r() * 0.2})`; x.fillRect(r() * n, r() * n, 1 + r() * 3, 1 + r() * 2.4); } }
  const D = (a, b, kil) => { // kil: aslında bir çapraz yön derin, öteki kıl gibi incedir
    const e = () => (r() - 0.5) * 3.5, A0 = [a[0] + e(), a[1] + e()], B0 = [b[0] + e(), b[1] + e()], O = [(A0[0] + B0[0]) / 2 + e(), (A0[1] + B0[1]) / 2 + e()]; for (const u of [-n, 0, n]) for (const w of [-n, 0, n]) { const cek = (dx, dy, st, l) => { x.strokeStyle = st; x.lineWidth = l; x.beginPath(); x.moveTo(A0[0] + u + dx, A0[1] + w + dy); x.quadraticCurveTo(O[0] + u + dx, O[1] + w + dy, B0[0] + u + dx, B0[1] + w + dy); x.stroke(); }; if (kil) cek(0, 0, kab ? "#8a8a8a" : "rgba(98,74,52,.55)", 2.6); else if (kab) { cek(0, 0, "rgba(120,120,120,.6)", 15); cek(0, 0, "#1c1c1c", 9); } else { cek(2.5, 3.5, "rgba(240,227,206,.7)", 3.5); cek(0, 0, "rgba(76,55,37,.94)", 8); } } };
  if (kab) for (let i = 0; i < 16000; i++) { x.fillStyle = r() < 0.55 ? `rgba(70,70,70,${r() * 0.4})` : `rgba(255,255,255,${r() * 0.4})`; x.fillRect(r() * n, r() * n, 2 + r() * 5, 2 + r() * 4); } // yonulmuş taşın pürüzü
  cizgiler(D, n);
  for (let i = 0; i < 46; i++) { const P = L[(r() * L.length) | 0], m = P.reduce((s, z) => [s[0] + z[0] / P.length, s[1] + z[1] / P.length], [0, 0]), y = r() < 0.6, l = q * 0.85; x.strokeStyle = kab ? "#6a6a6a" : "rgba(104,82,60,.5)"; x.lineWidth = 3; x.beginPath(); x.moveTo(m[0] - (y ? l : 0), m[1] - (y ? 0 : l)); x.lineTo(m[0] + (y ? l : 0), m[1] + (y ? 0 : l)); x.stroke(); }
  return c; };
// Taç kapıdaki yağmur ve pas izleri; üstte beyaz silmeden sarkan açık akıntılar (0-3 m yükseklik, tam en)
const kapLeke = () => { const w = 512, h = 640, [c, x] = tuval(w, h), r = rasgele(1240), G = (X, e, y0, y1, st, a) => { const q = x.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, `rgba(${st},0)`); q.addColorStop(0.25, `rgba(${st},${a})`); q.addColorStop(0.75, `rgba(${st},${a * 0.8})`); q.addColorStop(1, `rgba(${st},0)`); x.fillStyle = q; x.fillRect(X - e / 2, y0, e, y1 - y0); x.fillRect(X - e / 4, y0, e / 2, y1 - y0); };
  for (let i = 0; i < 90; i++) { const X = r() * w, kn = Math.abs(X / w - 0.5); G(X, 8 + r() * 40, 60 + r() * 160, 330 + r() * 320, kn > 0.33 && r() < 0.45 ? "112,82,40" : "52,45,34", 0.08 + r() * 0.17); } for (let X = 0; X < w; X += 5) { const H = 74 + 26 * Math.sin(X * 0.09) * Math.sin(X * 0.031) + r() * 22, q = x.createLinearGradient(0, 0, 0, H); q.addColorStop(0, "rgba(214,204,182,.8)"); q.addColorStop(0.8, "rgba(208,196,172,.6)"); q.addColorStop(1, "rgba(208,196,172,0)"); x.fillStyle = q; x.fillRect(X, 0, 5.5, H); } return c; };
// Bahçenin kumlu, kuru toprağı
const kum = () => { const n = 512, [c, x] = tuval(n), r = rasgele(1241); x.fillStyle = "#bfa988"; x.fillRect(0, 0, n, n); leke(x, n, n, 1242, 0.16); for (let i = 0; i < 9000; i++) { const v = r(); x.fillStyle = v < 0.55 ? `rgba(98,78,54,${r() * 0.28})` : `rgba(240,226,198,${r() * 0.3})`; const q = 1 + r() ** 5 * 6; x.fillRect(r() * n, r() * n, q, q * 0.8); } return c; };
const tel = () => cz(256, 256, null, (x, w, h) => { x.strokeStyle = "#3b3a38"; x.lineWidth = 6; for (let i = -8; i <= 16; i++) for (const s of [1, -1]) { x.beginPath(); x.moveTo(i * 32, 0); x.lineTo(i * 32 + s * h * 0.62, h); x.stroke(); } });
// Solmuş örtü: enine renk şeritleri, lacivert yama, yıpranmış lifler
const ortu = () => cz(512, 512, "#66583f", (x, w, h, r) => { const K = ["#6e5e45", "#555d4c", "#725d41", "#5e4c3e", "#636145", "#69503f", "#585f51"]; for (let X = 0; X < w; ) { const l = 14 + r() * 42; x.fillStyle = K[(r() * K.length) | 0]; x.fillRect(X, 0, l, h); X += l; } x.fillStyle = "#1d2a47"; x.beginPath(); x.moveTo(150, 300); x.lineTo(396, 288); x.lineTo(410, 470); x.lineTo(260, 486); x.lineTo(236, 430); x.lineTo(160, 440); x.fill(); x.fillStyle = "#8c5a3a"; x.beginPath(); x.ellipse(250, 446, 34, 20, 0.4, 0, 7); x.fill(); x.fillStyle = "#6d2230"; x.fillRect(0, 484, w, 28); for (let i = 0; i < 9000; i++) { x.fillStyle = r() < 0.5 ? "rgba(30,24,16,.2)" : "rgba(216,200,168,.14)"; x.fillRect(r() * w, r() * h, 1 + r() * 7, 1.4); } leke(x, w, h, 6, 0.3); });

let onb = null; unutulacak(() => (onb = null));
export function ikMalzeme(cep) {
  if (onb) return onb; const { Y, ic, M, tek } = malzemeler(cep), gz = gozenekDoku(), kis = (c) => { if (!cep) return c; const [y, x] = tuval(512); x.drawImage(c, 0, 0, 512, 512); return y; };
  return (onb = { ...M, ikDesen: isle(Y({ map: doku(kis(desen(0))), bumpMap: doku(kis(desen(1)), { renk: false }), bumpScale: 5.5, roughness: 0.95 }), "puruzlu", { uv: [DP * CZ, DP * CZ], guc: 0.4, kabart: 0.5, doy: 0.05, dik: false }), ikTas: isle(Y({ map: gz, roughness: 0.94 }), "tas", { uv: [4, 4], guc: 0.45, kabart: 0.7, doy: 0.08, buyut: 0.7 }), ikTugla: isle(Y({ map: gz, roughness: 0.95 }), "puruzlu", { uv: [4, 4], guc: 0.4, kabart: 0.6, doy: 0.05 }), ikMermer: isle(Y({ map: gz, roughness: 0.75 }), "puruzlu", { uv: [4, 4], guc: 0.45, kabart: 0.35, doy: 0.05 }), ikDemir: Y({ roughness: 0.5, metalness: 0.35 }), ikTel: Y({ map: tek(tel()), alphaTest: 0.4, roughness: 0.6 }), ikKara: Y({ color: "#100e0c", roughness: 0.9 }), ikOt: Y({ roughness: 1 }), ikLeke: Y({ map: tek(kapLeke()), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), ikKum: Y({ map: doku(kum()), roughness: 1 }),
    icIkTas: isle(ic({ map: gz, roughness: 0.95 }), "tas", { uv: [4, 4], guc: 0.5, kabart: 0.9, doy: 0.08, buyut: 0.7 }), icIkDos: isle(ic({ map: gz, roughness: 0.75 }), "puruzlu", { uv: [4, 4], guc: 0.4, kabart: 0.3, doy: 0.05 }), icIkKadife: ic({ roughness: 0.96 }), icIkOrtu: ic({ map: doku(ortu()), roughness: 0.97 }), icIkSirma: ic({ color: "#c9a658", roughness: 0.4, metalness: 0.5 }), icIkAhsap: ic({ roughness: 0.55 }), icIkDemir: ic({ roughness: 0.4, metalness: 0.3 }), icIkGun: ic({ emissive: "#eef3fa", emissiveIntensity: 1.05 }) });
}
