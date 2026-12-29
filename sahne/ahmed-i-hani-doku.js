// Ahmed-i Hânî Türbesi (Doğubayazıt): renkler ve kaplamalar (tamamı çizim). Dayanak: Commons'taki sekiz serbest fotoğraf (Mahmut Bozarslan/VOA, Dosseman ve diğerleri).
import { doku, rasgele, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { blok, eskit } from "./bursa-ortak.js";
import { Mt, Ic, T_, sivaD } from "./bursevi-hayrani-doku.js";
import { yarim } from "./cimcime-ortak.js";
import { kabart } from "./karamanoglu-ibrahim-doku.js";
import { renk } from "./yapi.js";

export const R = {
  krem: T_(["#cdbb9c", "#c4b192", "#d6c6a9", "#bfae90"]), koyu: T_(["#4b3d34", "#524237", "#463930", "#58473b"]), kizil: T_(["#74503d", "#6b4838", "#7c5642", "#644638"]), silme: renk("#d3c6a6"), derz: renk("#a89a84"), derzK: renk("#5f564d"),
  kursun: T_(["#6f757b", "#686e74", "#787e83"]), dograma: renk("#33251d"), kapi: renk("#4d2f1e"), demir: renk("#262322"), sac: renk("#6b7178"), kirmizi: renk("#7d2a2a"), beton: T_(["#a9a59b", "#b3afa5"]), saray: T_(["#bd9170", "#c79c79", "#b38665", "#cda584"]), sarayK: renk("#8e5a46"), cati: renk("#8f9498"), ahsap: renk("#4b2c1d"), ahsapA: renk("#6d3f26"), paravan: renk("#6e2c22")
};
export const D4 = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]], B = [1, 1, 1];
export const Z = { AL: -2.1, FL: -1.5, UK: 3.5, VK: 5.0, KK: 7.1, UM: [14, 5.05], VM: [4.75, 15.5], KM: [4.8, 4.95], KP: 16, SY: 0.42 }; // dış zemin, oda zemini, kolların ve köşe yapının duvar üstü, kubbe ortaları, kapı, taş sırası
const AK = "#e6e6e6", OR = "#b8b8b8";
const yaprak = (y, X, Y, q, a, c) => { y.save(); y.translate(X, Y); y.rotate(a); y.fillStyle = c; y.beginPath(); y.moveTo(0, 0); y.quadraticCurveTo(q * 0.5, -q * 0.45, q * 1.15, 0); y.quadraticCurveTo(q * 0.5, q * 0.45, 0, 0); y.fill(); y.restore(); };
// Oyma ahşap: dalgalı dal ve damla yaprak, kenarda düz pervaz
const oyma = () => kabart(1024, 512, (y) => { y.fillStyle = "#4a4a4a"; y.fillRect(0, 0, 1024, 512); y.strokeStyle = AK; y.lineWidth = 16; y.strokeRect(12, 12, 1000, 488); y.lineWidth = 5; y.strokeRect(40, 40, 944, 432); for (let j = 0; j < 4; j++) { const Y0 = 98 + j * 105; y.strokeStyle = OR; y.lineWidth = 9; y.beginPath(); for (let i = 0; i <= 110; i++) y.lineTo(56 + (i * 912) / 110, Y0 + 24 * Math.sin((i / 110) * Math.PI * 14 + j)); y.stroke(); for (let i = 0; i < 28; i++) { const s = i % 2 ? 1 : -1; yaprak(y, 70 + i * 32, Y0 + s * 10, 46, s * 0.85, i % 3 ? AK : OR); } } }, { ton: [150, 128, 116], derin: 0.6, tohum: 1707 });
const paravan = () => kabart(512, 512, (y) => { y.fillStyle = "#3a3a3a"; y.fillRect(0, 0, 512, 512); y.strokeStyle = AK; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const X = i * 128 + 64, Y = j * 128 + 64; y.lineWidth = 9; y.strokeRect(X - 56, Y - 56, 112, 112); y.lineWidth = 6; for (const q of [40, 24]) { y.beginPath(); for (let k = 0; k <= 4; k++) y.lineTo(X + q * Math.sin((k * Math.PI) / 2), Y + q * Math.cos((k * Math.PI) / 2)); y.stroke(); } } }, { ton: [200, 150, 138], derin: 0.6, tohum: 1708 });
const hali = () => { const [c, x] = tuval(512), r = rasgele(1709); x.fillStyle = "#6d1f2c"; x.fillRect(0, 0, 512, 512); x.fillStyle = "#26294f"; x.fillRect(0, 0, 512, 90); x.fillRect(0, 422, 512, 90); x.strokeStyle = "#c9a86b"; x.lineWidth = 6; for (const y of [96, 416]) { x.beginPath(); x.moveTo(0, y); x.lineTo(512, y); x.stroke(); } for (let i = 0; i < 4; i++) { const X = i * 128 + 64; x.strokeStyle = "#c9a86b"; x.lineWidth = 5; x.beginPath(); x.moveTo(X - 44, 400); x.lineTo(X - 44, 210); x.quadraticCurveTo(X - 44, 130, X, 118); x.quadraticCurveTo(X + 44, 130, X + 44, 210); x.lineTo(X + 44, 400); x.stroke(); x.fillStyle = "#31366b"; x.beginPath(); x.ellipse(X, 280, 16, 40, 0, 0, 7); x.fill(); } for (let i = 0; i < 9000; i++) { x.fillStyle = r() < 0.5 ? "rgba(0,0,0,.13)" : "rgba(255,220,200,.07)"; x.fillRect(r() * 512, r() * 512, 3, 2); } return c; };
// Bilgi panosu: metni okunamadığından yalnız satır izleri
const pano = (z, k) => { const [c, x] = tuval(384, 512), r = rasgele(1710); x.fillStyle = z; x.fillRect(0, 0, 384, 512); eskit(c, x, 1711, 0.25); x.strokeStyle = k; x.lineWidth = 6; x.strokeRect(16, 16, 352, 480); x.globalAlpha = 0.6; x.fillStyle = k; x.fillRect(96, 44, 192, 14); for (let j = 0; j < 22; j++) x.fillRect(44, 86 + j * 18, 250 + r() * 46, 5); x.globalAlpha = 1; return c; };
let onb = null; unutulacak(() => (onb = null));
export function ahMalzeme(cep) {
  if (onb) return onb; const D = (c, o = {}) => doku(yarim(cep)(c), { tam: true, ...o }), sv = doku(sivaD(1705, 0.08)), O = ([c, k], K, o = {}) => K({ map: D(c), ...(cep ? {} : { bumpMap: doku(k, { renk: false }), bumpScale: 3 }), ...o }), tas = (K, o) => isle(K({ map: sv, roughness: 0.95 }), "tas", { uv: [4, 4], guc: 0.55, kabart: 1.1, doy: 0.08, buyut: 0.6, ...o }), oy = oyma(), T = { tekrar: false };
  return (onb = {
    ahTas: tas(Mt), ahDuz: isle(Mt({ map: sv, roughness: 0.94 }), "puruzlu", { uv: [4, 4], guc: 0.4, kabart: 0.7, doy: 0.06 }), ahKursun: isle(Mt({ map: sv, roughness: 0.55, metalness: 0.3 }), "puruzlu", { uv: [3, 3], guc: 0.55, kabart: 0.3, doy: 0.08 }), ahAhsap: isle(Mt({ map: sv, roughness: 0.6 }), "ahsap", { uv: [2, 2], guc: 0.4, kabart: 0.4, doy: 0.1 }), ahDemir: Mt({ roughness: 0.5, metalness: 0.3 }), ahKara: Mt({ color: "#14110f" }), ahCam: Mt({ color: "#56656b", roughness: 0.32, metalness: 0.2 }), ahOt: Mt({ roughness: 1 }), ahDoseme: Mt({ map: D(blok(1712, ["#b9b5ab", "#b1ada3", "#c2beb4"], { sira: 6, w0: 0.7, w1: 1.1, derz: "#8d897f", dg: 3, yas: 0.25 })), roughness: 0.92 }),
    ahPanoS: Mt({ map: D(pano("#d9cda9", "#5d5136"), T), roughness: 0.5 }), ahPanoB: Mt({ map: D(pano("#8a4a34", "#3d1f17"), T), roughness: 0.5, metalness: 0.2 }), ahSaray: Mt({ map: D(blok(1713, ["#ffffff", "#f1ece6", "#e6dfd8", "#f7f3ee"], { sira: 10, w0: 0.4, w1: 0.9, derz: "#c9bfb4", dg: 2, yas: 0.35 })), roughness: 0.97 }),
    icAhTas: tas(Ic, { guc: 0.45, kabart: 0.8 }), icAhDuz: Ic({ map: sv, roughness: 0.9 }), icAhAhsap: isle(Ic({ map: sv, roughness: 0.45 }), "ahsap", { uv: [2, 2], guc: 0.4, kabart: 0.4, doy: 0.1, dik: false }), icAhOyma: O(oy, Ic, { roughness: 0.42 }), icAhParavan: O(paravan(), Ic, { roughness: 0.5 }), icAhHali: Ic({ map: D(hali()), roughness: 1 }), icAhGun: Ic({ emissive: "#e8eef2", emissiveIntensity: 1 }), icAhMermer: Ic({ map: sv, roughness: 0.5 })
  });
}
