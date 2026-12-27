// Gülçiçek Hatun Türbesi: kaplamalar (tamamı çizim) ve ortak ölçüler. Renkler Dosseman'ın Commons fotoğraflarından.
import * as THREE from "three";
import { doku, rasgele } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { ciz, lekele } from "./fatih.js";
import { gozenekDoku } from "./uc-kumbetler-orgu.js";

// Ortak ölçüler: a doğu, b kuzey (yapının ekseni); yükseklikler dış zeminden
export const DA = 4.2, BS = -6.2, BN = 2.2, BR = 6.2, FL = 0.45, FI = 0.65, HE = 5.0, HK = 8.4, IA = 3.2, IS = -5.2, IN = 1.2, BC = -2; // dış yarı en, güney yüz, kapı yüzü, revak ucu, revak ve iç zemin, saçaklar, iç sınırlar, iç orta
export const PD = [-3.65, -0.15], PG = [-1.75, 1.75], PK = [-2.15, 2.15], PY = 1.2, PH = 1.72; // pencere yerleri (yan, arka, ön), açıklığın altı ve boyu

// Yuvarlağa yakın, ucu hafif sivri kemer: soldan sağa nokta dizisi
export const kemerN = (W, H, y = 0, n = 24, x = 0) => Array.from({ length: n + 1 }, (_, i) => { const f = Math.PI * (1 - i / n), s = Math.abs(Math.cos(f)); return [x + W * Math.cos(f), y + H * (0.88 * Math.sqrt(Math.max(0, 1 - s ** 2.2)) + 0.12 * (1 - s))]; });

// Büyük ölçüde çizilip yarı boyda saklanan kaplama (telefon belleği için)
const yarim = (w, h, ta, f) => ciz(w / 2, h / 2, ta, (x, a, b, r) => { x.scale(0.5, 0.5); f(x, w, h, r); });

const TG = ["#a07a6a", "#ab8573", "#916a5a", "#b59080"], HR = "#e2ddd1";
// Tuğla hasır örgü (0,84 m)
const hasir = () => ciz(512, 512, HR, (x, w, h, r) => { const n = 4, k = w / n; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) for (let z = 0; z < 3; z++) { x.fillStyle = TG[(r() * 4) | 0]; const e = 5, t = k / 3; if ((i + j) % 2) x.fillRect(i * k + e, j * k + z * t + e, k - 2 * e, t - 2 * e); else x.fillRect(i * k + z * t + e, j * k + e, t - 2 * e, k - 2 * e); } lekele(x, w, h, 31, 0.25); });
// Altıgen taşlar, aralarında tuğla (0,9 m)
const altigen = () => yarim(512, 590, HR, (x, w, h, r) => { const R = 74, a = w / 3, b = h / 4; for (let j = -1; j < 5; j++) for (let i = -1; i < 4; i++) { const X = (i + (j & 1 ? 1 : 0.5)) * a, Y = (j + 0.5) * b; for (const [q, c] of [[R * 1.13, TG[(r() * 4) | 0]], [R * 0.93, HR], [R * 0.86, ["#c9bda4", "#b7aa90", "#d3c8b2"][(r() * 3) | 0]]]) { x.fillStyle = c; x.beginPath(); for (let k = 0; k < 6; k++) x.lineTo(X + q * 0.98 * Math.sin(k * 1.0472), Y + q * Math.cos(k * 1.0472)); x.fill(); } } lekele(x, w, h, 32, 0.2); });
// Beyaz harçlı moloz örgü, arada tuğla kırıkları (3 m)
const moloz = () => yarim(1024, 1024, "#dcd8cd", (x, w, h, r) => { const T = ["#85745f", "#97866f", "#6f6150", "#a89880", "#5f5243", "#8d7c65"]; for (let j = 0, Y = 0; j < 13; j++) { const b = h / 13; for (let X = -40 * r(); X < w; ) { const l = 50 + r() * 85, tg = r() < 0.2; for (const o of [0, -w, w]) { if (tg) { for (let k = 0; k < 2; k++) { x.fillStyle = TG[(j + k) % 4]; x.fillRect(X + o + 5, Y + 14 + k * 30, l - 10, 15); } continue; } const e = rasgele(((X * 91) | 0) + j * 7), m = [X + l / 2 + o, Y + b / 2]; x.fillStyle = T[(e() * 6) | 0]; x.beginPath(); for (let k = 0; k < 9; k++) { const t = (k / 9) * 6.283, z = 0.93 + e() * 0.15; x.lineTo(m[0] + Math.sign(Math.cos(t)) * Math.abs(Math.cos(t)) ** 0.65 * (l / 2 - 6) * z, m[1] + Math.sign(Math.sin(t)) * Math.abs(Math.sin(t)) ** 0.65 * (b / 2 - 6) * z); } x.closePath(); x.fill(); } X += l; } Y += b; } lekele(x, w, h, 33, 0.2); });
// Nane yeşili revak sıvası: kabarma, akıntı ve dökülme izleri (4 m)
const nane = () => yarim(1024, 1024, "#d3e2d8", (x, w, h, r) => { lekele(x, w, h, 34, 0.16); for (let i = 0; i < 26; i++) { const X = r() * w, Y = r() * h * 0.5, l = 80 + r() * 380, g = x.createLinearGradient(0, Y, 0, Y + l); g.addColorStop(0, "rgba(96,112,102,.07)"); g.addColorStop(1, "rgba(96,112,102,0)"); x.fillStyle = g; x.fillRect(X, Y, 6 + r() * 34, l); } for (let i = 0; i < 7; i++) { const X = r() * w, Y = h * (0.7 + r() * 0.25); x.fillStyle = i % 2 ? "rgba(176,150,128,.55)" : "rgba(214,218,208,.7)"; x.beginPath(); for (let k = 0; k < 11; k++) { const t = (k / 11) * 6.283, q = 18 + r() * 34; x.lineTo(X + Math.cos(t) * q * 1.4, Y + Math.sin(t) * q); } x.fill(); } });
const sivaI = () => yarim(512, 512, "#d6d1d7", (x, w, h) => lekele(x, w, h, 35, 0.07));
const beton = () => yarim(1024, 1024, "#8b8f8d", (x, w, h, r) => { lekele(x, w, h, 36, 0.3); lekele(x, w, h, 37, 0.24); x.strokeStyle = "rgba(60,64,62,.35)"; x.lineWidth = 2; for (let i = 0; i < 5; i++) { x.beginPath(); let X = r() * w, Y = r() * h; x.moveTo(X, Y); for (let k = 0; k < 6; k++) x.lineTo((X += (r() - 0.5) * 160), (Y += r() * 120)); x.stroke(); } });
const singil = () => yarim(512, 512, "#33443f", (x, w, h, r) => { const a = w / 6, b = h / 8; for (let j = 8; j >= -1; j--) for (let i = -1; i < 7; i++) { const X = (i + (j & 1 ? 0.5 : 0)) * a, Y = j * b; x.fillStyle = ["#4d625b", "#465a54", "#556b63", "#41544e"][(r() * 4) | 0]; x.strokeStyle = "#26342f"; x.lineWidth = 4; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + a, Y); x.lineTo(X + a, Y + b * 0.9); x.lineTo(X + a * 0.75, Y + b * 1.35); x.lineTo(X + a * 0.25, Y + b * 1.35); x.lineTo(X, Y + b * 0.9); x.closePath(); x.fill(); x.stroke(); } });
const lambri = () => yarim(512, 512, "#7fa892", (x, w, h) => { for (let i = 0; i < 16; i++) { x.fillStyle = "rgba(40,66,54,.35)"; x.fillRect(0, i * 32, w, 4); } lekele(x, w, h, 38, 0.1); });
const halic = () => yarim(512, 512, "#d8b9a6", (x, w, h, r) => { x.strokeStyle = "#bf9684"; x.lineWidth = 3; for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) { const X = i * 102 + 51, Y = j * 102 + 51; x.beginPath(); for (let k = 0; k <= 16; k++) { const t = (k / 16) * 6.283, q = 24 + 12 * Math.cos(4 * t); x.lineTo(X + q * Math.cos(t), Y + q * Math.sin(t)); } x.stroke(); } lekele(x, w, h, 39, 0.12); void r; });

let onb = null; unutulacak(() => (onb = null));
export function gcMalzeme() {
  if (onb) return onb; const Y = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.93, ...o }), gz = gozenekDoku();
  const ic = (o) => { const m = Y(o); m.onBeforeCompile = (h) => { h.fragmentShader = h.fragmentShader.replace("#include <lights_fragment_begin>", THREE.ShaderChunk.lights_fragment_begin.replace("#if ( NUM_HEMI_LIGHTS > 0 )", "#if 0")); }; return m; };
  return (onb = {
    gcTas: isle(Y({ map: gz }), "tas", { uv: [4, 4], guc: 0.85, kabart: 1.2, doy: 0.12, buyut: 0.6 }), gcTugla: isle(Y({ map: gz }), "puruzlu", { uv: [4, 4], guc: 0.5, kabart: 0.6, doy: 0.1 }), gcMermer: isle(Y({ map: gz, roughness: 0.6 }), "puruzlu", { uv: [4, 4], guc: 0.3, kabart: 0.3, doy: 0.05 }),
    gcHasir: Y({ map: doku(hasir()) }), gcAltigen: Y({ map: doku(altigen()) }), gcMoloz: isle(Y({ map: doku(moloz()) }), "tas", { uv: [3, 3], guc: 0.6, kabart: 0.9, doy: 0.1 }), gcNane: isle(Y({ map: doku(nane()) }), "siva", { uv: [4, 4], guc: 0.35, kabart: 0.5, doy: 0.05 }), gcBeton: Y({ map: doku(beton()) }), gcSingil: Y({ map: doku(singil()), roughness: 0.85 }), gcLambri: Y({ map: doku(lambri()) }), gcHali: Y({ map: doku(halic()), roughness: 1 }),
    gcKara: Y({ color: "#0d0e10", roughness: 0.22 }), gcDemir: Y({ color: "#3d2a24", roughness: 0.6, metalness: 0.35 }), gcAhsap: Y({ color: "#8d5a2a", roughness: 0.55 }), gcDuz: Y({ roughness: 0.7 }), gcOt: Y({ roughness: 0.9 }),
    icGcSiva: ic({ map: doku(sivaI()), roughness: 0.95 }), icGcYer: ic({ map: doku(beton()), roughness: 0.7 }), icGcSanduka: ic({ roughness: 0.42 }), icGcAhsap: ic({ color: "#a5673a", roughness: 0.5 }), icGcMermer: ic({ map: gz, color: "#c3c3c1", roughness: 0.6 }), icGcDemir: ic({ color: "#6d6f72", roughness: 0.6, metalness: 0.3 }), icGcGun: ic({ color: "#ffffff", emissive: "#f1f5fb", emissiveIntensity: 1.25 }), icGcKumas: ic({ color: "#155a49", roughness: 0.45 }), icGcDuz: ic({ roughness: 0.6 }), icGcKure: ic({ color: "#fff6e4", emissive: "#ffe6bd", emissiveIntensity: 1.6 })
  });
}
