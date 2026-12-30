// Bitlis, İhlâsiye Medresesi bahçesi: renkler ve kaplamalar (tamamı çizim). Renk dayanağı: Dosseman'ın Commons'taki serbest lisanslı fotoğrafları.
import { yaslandir } from "./kumbet-yas.js";
import * as THREE from "three";
import { doku, rasgele, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { lekele } from "./fatih.js";
import { renk } from "./yapi.js";
import { blok } from "./bursa-ortak.js";
import { gozenekDoku } from "./uc-kumbetler-orgu.js";
import { dogaMalzeme } from "./halime-hatun-doga.js";
import { seritTuval } from "./hudavend-hatun-oyma.js";

export const kar = (c, k) => c.map((v) => v * k), T_ = (L) => L.map((c) => renk(c)), B = [1, 1, 1];
export const R = {
  tas: T_(["#8d7a69", "#827060", "#97836f", "#7b6b5d", "#907c6a", "#877564", "#937a67", "#7f6f61"]), kizil: T_(["#977562", "#8d6c5a", "#9e7c68"]), koyu: T_(["#6e6053", "#65584d", "#776759"]),
  sicak: T_(["#967c69", "#8c7463", "#9d826e", "#856e5e", "#9b7a66", "#917968"]), med: T_(["#b9a287", "#ad967d", "#c4ad91", "#a48e77", "#b59b80", "#bfa78b", "#a8937c", "#b79a80"]), medK: T_(["#9a8773", "#8f7d6a", "#a5917c"]), pembe: T_(["#c39a80", "#b98f76", "#caa189"]),
  kulah: T_(["#7b6259", "#725b53", "#846a60", "#6d5750"]), beyaz: T_(["#d8ccb4", "#cbbea6", "#e0d5c0"]), ic: T_(["#8f897a", "#837d6f", "#9a9484", "#787266", "#928b7b"]), sari: T_(["#b79f77", "#ac946d", "#c1a982", "#a38b67", "#b59a70"]), pas: T_(["#867664", "#7a6a59", "#8f7e6a", "#80705c"]),
  metal: renk("#5c5f64"), doseme: renk("#cfccc7")
};
export const ADLAR = ["yildiz", "gecme", "rumi", "ag"], KS = 4;

const cakil = () => { const n = 512, [c, x] = tuval(n), r = rasgele(5101); x.fillStyle = "#8d8780"; x.fillRect(0, 0, n, n); for (let i = 0; i < 5200; i++) { const v = 130 + r() * 95, X = r() * n, Y = r() * n, q = 2.5 + r() * 4; for (const [a, b] of [[0, 0], [X > n - 9 ? -n : 0, Y > n - 9 ? -n : 0]]) { x.fillStyle = "rgba(40,36,32,0.45)"; x.beginPath(); x.ellipse(X + a + 1.3, Y + b + 1.6, q, q * 0.75, r() * 3, 0, 7); x.fill(); x.fillStyle = `rgb(${v},${v * 0.97},${v * 0.92})`; x.beginPath(); x.ellipse(X + a, Y + b, q, q * 0.72, r() * 3, 0, 7); x.fill(); } } return c; };
const toprak = () => { const n = 512, [c, x] = tuval(n); x.fillStyle = "#a48d72"; x.fillRect(0, 0, n, n); lekele(x, n, n, 5102, 0.4); const r = rasgele(5103); for (let i = 0; i < 1800; i++) { const v = r(); x.fillStyle = v < 0.6 ? `rgba(70,52,36,${r() * 0.4})` : `rgba(235,220,196,${r() * 0.45})`; x.beginPath(); x.ellipse(r() * n, r() * n, 1 + r() * 4, 1 + r() * 2.6, r() * 3, 0, 7); x.fill(); } return c; };
const moloz = () => { const n = 1024, [c, x] = tuval(n), r = rasgele(5104), K = ["#a29b93", "#948d86", "#aca59d", "#87807a", "#9a8f86"]; x.fillStyle = "#6f6963"; x.fillRect(0, 0, n, n); for (let j = 0; j < 11; j++) for (let i = 0; i < 9; i++) { const X = (i + (j % 2) * 0.5) * (n / 9) + (r() - 0.5) * 26, Y = (j + 0.5) * (n / 11) + (r() - 0.5) * 18, a = 44 + r() * 22, b = 34 + r() * 14, f = K[(r() * 5) | 0], u = Array.from({ length: 9 }, () => 0.82 + r() * 0.3); for (const o of [0, -n, n]) { x.fillStyle = f; x.beginPath(); for (let k = 0; k < 9; k++) { const t = (k / 9) * 6.283; x.lineTo(X + o + Math.cos(t) * a * u[k], Y + Math.sin(t) * b * u[k]); } x.closePath(); x.fill(); } } lekele(x, n, n, 5105, 0.3); return c; };
const cim = () => { const n = 512, [c, x] = tuval(n), r = rasgele(5120); x.fillStyle = "#6f7247"; x.fillRect(0, 0, n, n); for (let i = 0; i < 15000; i++) { const X = r() * n, Y = r() * n, v = r(); x.strokeStyle = v < 0.45 ? `rgba(66,78,38,${0.3 + r() * 0.4})` : v < 0.8 ? `rgba(140,142,86,${0.25 + r() * 0.4})` : `rgba(176,160,108,${0.2 + r() * 0.4})`; x.lineWidth = 1.4; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + (r() - 0.5) * 9, Y + (r() - 0.5) * 9); x.stroke(); } return c; };
// Örtü: siyah üstüne iri çiçek ve düz çizgili kumaşlar (dört göz)
const ortu = () => { const n = 1024, h = n / 2, [c, x] = tuval(n), r = rasgele(5106), cicek = (X, Y, zemin, K) => { x.save(); x.beginPath(); x.rect(X, Y, h, h); x.clip(); x.fillStyle = zemin; x.fillRect(X, Y, h, h); for (let i = 0; i < 190; i++) { const a = X + r() * h, b = Y + r() * h, q = 8 + r() * 9, k = K[(r() * K.length) | 0]; x.fillStyle = "#4d6a3a"; x.beginPath(); x.ellipse(a + q, b + q * 0.6, q * 0.7, q * 0.25, 0.7, 0, 7); x.fill(); x.fillStyle = k; for (let p = 0; p < 6; p++) { x.beginPath(); x.ellipse(a + Math.cos(p * 1.047) * q * 0.55, b + Math.sin(p * 1.047) * q * 0.55, q * 0.42, q * 0.3, p * 1.047, 0, 7); x.fill(); } x.fillStyle = "#e8c25a"; x.beginPath(); x.arc(a, b, q * 0.22, 0, 7); x.fill(); } x.restore(); };
  cicek(0, 0, "#1b1a1c", ["#a8352c", "#b9633a", "#b8963f", "#8f2f2a"]); cicek(h, 0, "#b3262c", ["#8c1a22", "#d9534f", "#2b2224"]); x.fillStyle = "#a9c9b4"; x.fillRect(0, h, h, h); for (let i = 0; i < 40; i++) { x.fillStyle = i % 2 ? "rgba(255,255,255,0.13)" : "rgba(60,100,80,0.12)"; x.fillRect(0, h + i * 13, h, 6); } cicek(h, h, "#e6e1d6", ["#a8b7a0", "#c8a9a0", "#b9b4a4"]); lekele(x, n, n, 5107, 0.12); return c; };
const yaprak = () => { const [c, x] = tuval(256), r = rasgele(5108); x.clearRect(0, 0, 256, 256); for (let i = 0; i < 95; i++) { const a = r() * 6.283, q = 110 * Math.sqrt(r()), v = 145 + r() * 110; x.save(); x.translate(128 + q * Math.cos(a), 128 + q * Math.sin(a)); x.rotate(r() * 6.28); x.fillStyle = `rgb(${v},${v},${v * 0.92})`; x.beginPath(); x.ellipse(0, 0, 14, 9, 0, 0, 7); x.fill(); x.restore(); } return c; };
const cicekN = () => { const [c, x] = tuval(128), r = rasgele(5109); x.clearRect(0, 0, 128, 128); for (let i = 0; i < 9; i++) { const X = 18 + r() * 92, Y = 18 + r() * 92, q = 11 + r() * 5; for (let p = 0; p < 8; p++) { const v = 200 + r() * 55; x.fillStyle = `rgb(${v},${v},${v})`; x.beginPath(); x.ellipse(X + Math.cos(p * 0.785) * q * 0.5, Y + Math.sin(p * 0.785) * q * 0.5, q * 0.5, q * 0.36, p * 0.785, 0, 7); x.fill(); } } return c; };

let onb = null; unutulacak(() => (onb = null));
export function biMalzeme(cep) {
  if (onb) return onb; const Y = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.94, ...o }), gz = gozenekDoku(), kc = (c, k = cep ? 0.5 : 1) => { if (k === 1) return c; const [y, x] = tuval(c.width * k, c.height * k); x.drawImage(c, 0, 0, y.width, y.height); return y; };
  const [oc, ok] = seritTuval(ADLAR), tas = (o) => isle(Y({ map: gz }), "tas", { uv: [4, 4], guc: 0.75, kabart: 1.1, doy: 0.14, buyut: 0.6, ...o }), silme = () => isle(Y({ map: gz }), "puruzlu", { uv: [4, 4], guc: 0.45, kabart: 0.6, doy: 0.08 });
  return (onb = { ...dogaMalzeme(),
    biTas: yaslandir(tas(), { keskin: 0.6, tane: 0.6, liken: 0.2, iz: 0.36, lk: [0.36, 0.35, 0.31] }), biSilme: yaslandir(silme(), { keskin: 0.6, tane: 0.5, liken: 0.2, iz: 0.2, lk: [0.38, 0.37, 0.33] }), icBiTas: yaslandir(tas({ kabart: 1.2 }), { keskin: 0.45, tane: 0.6, liken: 0.22, iz: 0.4, ton: [0.9, 0.98, 1.02], lk: [0.27, 0.27, 0.24] }), icBiSilme: yaslandir(silme(), { keskin: 0.45, tane: 0.45, liken: 0.18, iz: 0.2, lk: [0.3, 0.28, 0.24] }), biOyma: Y({ map: doku(kc(oc, 0.75), { tam: true }), bumpMap: doku(kc(ok, 0.75), { renk: false }), bumpScale: 3 }),
    biMoloz: isle(Y({ map: doku(kc(moloz())) }), "puruzlu", { uv: [3, 3], guc: 0.5, kabart: 1, doy: 0.1 }), biDoseme: isle(Y({ map: doku(kc(blok(5110, ["#9c9b9a", "#929191", "#a6a4a2", "#8a898a"], { sira: 14, w0: 0.7, w1: 1.1, derz: "#65635f", dg: 3, yas: 0.16 }))), roughness: 0.8 }), "puruzlu", { uv: [4, 4], guc: 0.3, kabart: 0.35, doy: 0.05, dik: false }),
    biCakil: Y({ map: doku(cakil()) }), icBiCakil: Y({ map: doku(cakil()) }), icBiToprak: Y({ map: doku(toprak()) }), biToprak: Y({ map: doku(toprak()) }), icBiOrtu: Y({ map: doku(kc(ortu()), { tekrar: false }), roughness: 0.95 }),
    biCim: Y({ map: doku(cim()) }), biKoyuCam: Y({ color: "#2c343b", roughness: 0.25, metalness: 0.2 }), biKara: Y({ color: "#0d0c0b", roughness: 0.6 }), biDemir: Y({ color: "#2a2624", roughness: 0.55, metalness: 0.4 }), biMetal: Y({ roughness: 0.55, metalness: 0.35 }), biDuz: Y({ roughness: 0.75 }), icBiGun: Y({ color: "#8f98a3", emissive: "#c9d6e6", emissiveIntensity: 0.35 }),
    biYaprak: Y({ map: doku(yaprak(), { tekrar: false }), alphaTest: 0.42, roughness: 0.85 }), biCicek: Y({ map: doku(cicekN(), { tekrar: false }), alphaTest: 0.42, roughness: 0.8 }), biDal: Y({ roughness: 1 }), biOt: Y({ roughness: 1 })
  });
}
