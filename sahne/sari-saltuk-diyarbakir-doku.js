// Sarı Saltuk Türbesi (Diyarbakır) kaplamaları: gözenekli bazalt, kabartma kuşak, tente yazısı, halı, kumaş
import * as THREE from "three";
import { doku } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { ciz, lekele } from "./fatih.js";
import { gozenekDoku } from "./uc-kumbetler-orgu.js";
import { dogaMalzeme } from "./halime-hatun-doga.js";
import { yasli } from "./bulut-c-yas.js";
import { oyma, bant, hat, dolu, daire, palmet, dal } from "./hudavend-hatun-oyma.js";

// Kuşaktaki sülüs yazı fotoğraflardan güvenle okunamadı; yerine kıvrık dallı bezeme
const kusak = () => oyma(1024, 256, (x) => {
  dolu(x, 0, 0, 1024, 256, 105); for (const f of [0]) { const L = []; for (let i = 0; i <= 128; i++) L.push([i * 8, 128 + (f ? -1 : 1) * Math.sin((i / 128) * Math.PI * 8) * (f ? 52 : 74)]); bant(x, L, f ? 9 : 14); }
  for (let k = 0; k < 8; k++) { const X = (k + 0.5) * 128, s = k % 2 ? 1 : -1; for (const [e, u] of [[-40, 0.9], [0, 0], [40, -0.9]]) palmet(x, X + e, 128 - s * 6, (s > 0 ? 1.57 : -1.57) + s * u, 56, 5); for (const e of [-1, 1]) palmet(x, X + e * 46, 128 - s * 66, s > 0 ? -1.57 + e * 0.6 : 1.57 + e * 0.6, 58, 3); palmet(x, X + 64, 128, s > 0 ? 0.6 : -0.6, 50, 5); } for (let k = 0; k < 16; k++) { const X = k * 64 + 32, s = k % 2 ? 1 : -1; palmet(x, X, 128 + s * 100, s > 0 ? -1.2 : 1.2, 44, 3); daire(x, X + 20, 128 - s * 92, 9, 215); } hat(x, [[0, 8], [1024, 8]], 16, 230); hat(x, [[0, 248], [1024, 248]], 16, 230);
}, { zemin: 105, tohum: 1599, dip: 0.68, isik: 1.1, ton: [250, 243, 228] });
const tente = () => ciz(1024, 128, "#55585a", (x, w, h) => { lekele(x, w, h, 31, 0.12); x.fillStyle = "#e9e9e6"; x.font = "700 74px Arial"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("SARI SALTUK CAMİİ", w / 2, h / 2 + 4, w * 0.8); });
const yon = () => ciz(512, 256, "#f3f2ec", (x, w, h) => { x.strokeStyle = "#15171a"; x.lineWidth = 8; x.strokeRect(10, 10, w - 20, h - 20); x.fillStyle = "#15171a"; x.font = "500 66px Arial"; x.textAlign = "center"; x.fillText("Balıkçılarbaşı", w * 0.45, 104, 370); x.fillText("Melikahmet", w * 0.45, 198, 340); x.beginPath(); x.moveTo(440, 60); x.lineTo(484, 128); x.lineTo(440, 196); x.fill(); });
const girilmez = () => ciz(256, 256, "#c3201f", (x) => { x.strokeStyle = "#f4f4f2"; x.lineWidth = 10; x.beginPath(); x.arc(128, 128, 120, 0, 7); x.stroke(); x.fillStyle = "#f4f4f2"; x.fillRect(44, 104, 168, 48); });
const hali = (z, a, b, t) => ciz(512, 512, z, (x, w, h) => { lekele(x, w, h, t, 0.14); for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { const X = i * 64 + (j % 2) * 32 + 16, Y = j * 64 + 32; x.fillStyle = a; x.beginPath(); for (let k = 0; k < 8; k++) { const q = k % 2 ? 5 : 13, s = (k * Math.PI) / 4; x.lineTo(X + q * Math.cos(s), Y + q * Math.sin(s)); } x.fill(); x.fillStyle = b; x.fillRect(X - 3, Y - 3, 6, 6); } });
const seccade = () => ciz(256, 512, "#7c2a26", (x, w, h) => { x.strokeStyle = "#d2a452"; x.lineWidth = 10; x.strokeRect(16, 16, w - 32, h - 32); x.lineWidth = 3; x.strokeRect(34, 34, w - 68, h - 68); x.fillStyle = "#3c4a66"; x.beginPath(); x.moveTo(60, 460); x.lineTo(60, 190); x.quadraticCurveTo(70, 120, 128, 70); x.quadraticCurveTo(186, 120, 196, 190); x.lineTo(196, 460); x.fill(); });

let onb = null; unutulacak(() => (onb = null));
export function sdMalzeme() {
  if (onb) return onb; const D = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.92, ...o }), tk = (c) => doku(c, { tekrar: false }), gz = gozenekDoku(), [oc, ok] = kusak(), beyaz = doku(ciz(256, 256, "#ffffff", (x, w, h) => lekele(x, w, h, 71, 0.1)));
  const ic = (o) => { const m = D(o); m.onBeforeCompile = (h) => { h.fragmentShader = h.fragmentShader.replace("#include <lights_fragment_begin>", THREE.ShaderChunk.lights_fragment_begin.replace("#if ( NUM_HEMI_LIGHTS > 0 )", "#if 0")); }; return m; };
  const YAS = { sdKapiTas: { tane: 0.42, liken: 0.32, iz: 0.3, lk: [0.24, 0.22, 0.18] }, sdKapiAk: { tane: 0.45, liken: 0.62, iz: 0.42, lk: [0.13, 0.12, 0.1] }, sdTas: { tane: 0.42, liken: 0.32, iz: 0.3, lk: [0.24, 0.22, 0.18] }, sdAk: { tane: 0.45, liken: 0.62, iz: 0.42, lk: [0.13, 0.12, 0.1] }, sdOyma: { tane: 0.35, liken: 0.55, iz: 0.36, lk: [0.2, 0.18, 0.15] }, sdKiremit: { tane: 0.45, liken: 0.4, iz: 0.1, lk: [0.2, 0.17, 0.12] }, sdBoya: { tane: 0.3, liken: 0.3, iz: 0.3, lk: [0.24, 0.22, 0.18] }, icSdSiva: { tane: 0.14, liken: 0.3, iz: 0.16, lk: [0.3, 0.32, 0.31] }, icSdHali: { tane: 0.3, liken: 0.2, iz: 0, lk: [0.03, 0.13, 0.16] } };
  return (onb = yasli({
    ...dogaMalzeme(), sdTas: isle(D({ map: gz, roughness: 0.95 }), "tas", { uv: [3, 3], guc: 0.55, kabart: 1.5, doy: 0 }), sdAk: isle(D({ map: gz }), "tas", { uv: [3, 3], guc: 0.6, kabart: 1, doy: 0.15 }), sdKapiAk: isle(D({ map: gz }), "tas", { uv: [3, 3], guc: 0.6, kabart: 1, doy: 0.15 }), sdKapiTas: isle(D({ map: gz, roughness: 0.95 }), "tas", { uv: [3, 3], guc: 0.55, kabart: 1.5, doy: 0 }), sdOyma: D({ map: doku(oc), bumpMap: doku(ok, { renk: false }), bumpScale: 3.2, roughness: 0.9 }), sdKiremit: isle(D({ map: beyaz, roughness: 0.78 }), "puruzlu", { uv: [2, 2], guc: 0.35, kabart: 0.6, doy: 0 }),
    sdDemir: D({ roughness: 0.55, metalness: 0.35 }), sdDuz: D({ roughness: 0.75 }), sdKanat: D({ roughness: 0.75 }), sdKoyu: D({ color: "#0c0b0b", roughness: 1 }), sdTente: D({ map: tk(tente()), roughness: 0.8 }), sdYon: D({ map: tk(yon()), roughness: 0.5 }), sdGirme: D({ map: tk(girilmez()), roughness: 0.5 }), sdHali: D({ map: doku(hali("#7e2f1e", "#d9a545", "#f0d9a0", 33)), roughness: 1 }), sdToprak: isle(D({ map: beyaz, roughness: 1 }), "puruzlu", { uv: [2, 2], guc: 0.7, kabart: 1.5, doy: 0 }), sdOt: D({ roughness: 1 }), sdBoya: isle(D({ map: gz, roughness: 0.6 }), "puruzlu", { uv: [2, 2], guc: 0.3, kabart: 0.8, doy: 0 }), sdCam: D({ color: "#2a3236", roughness: 0.15, metalness: 0.4 }),
    icSdSiva: ic({ map: beyaz, roughness: 0.96 }), icSdTas: ic({ map: gz, bumpMap: gz, bumpScale: 1, roughness: 0.95 }), icSdHali: ic({ map: doku(hali("#1d7481", "#1a6975", "#237d8a", 35)), roughness: 1 }), icSdKumas: ic({ roughness: 0.52, metalness: 0.06 }), icSdDuz: ic({ roughness: 0.6 }), icSdSeccade: ic({ map: tk(seccade()), roughness: 1 }), icSdAhsap: ic({ roughness: 0.6 }), icSdIsik: ic({ emissive: new THREE.Color("#fff4dd"), emissiveIntensity: 0.7, roughness: 0.4 })
  }, YAS));
}
