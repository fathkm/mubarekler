// Sitte Melik Kümbeti'nin dokuları: sekizgen geçmeli taş oymalar, yıpranmış yazı kuşağının yerine kıvrık dal, traverten döşeme.
import * as THREE from "three";
import { doku } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { oyma, bant, hat, dallar, dolu, kirp, SERIT } from "./hudavend-hatun-oyma.js";
import { gozenekDoku } from "./uc-kumbetler-orgu.js";
import { blok } from "./bursa-ortak.js";

export const SK = { sekiz: 0, yazi: 1, ag: 2, yildiz: 3 }, KS = 4;
const G = 256, H = 1024;
// İki sekizgenin iç içe geçmesinden doğan sekiz kollu yıldızlar (portalin çerçevesi)
function sekiz(x, X, n) { const p = G / n, kare = (a, b, q, f) => Array.from({ length: 4 }, (_, k) => [a + q * Math.cos(f + (k * Math.PI) / 2), b + q * Math.sin(f + (k * Math.PI) / 2)]); for (let j = -1; j <= H / p; j++) for (let i = -1; i <= n; i++) for (const o of [0, 0.5]) { const a = X + (i + 0.5 + o) * p, b = (j + 0.5 + o) * p; for (const f of [0, Math.PI / 4]) bant(x, kare(a, b, p * 0.36, f), p * 0.062, { kap: true, oluk: 0.2 }); bant(x, Array.from({ length: 8 }, (_, k) => [a + p * 0.13 * Math.cos((k * Math.PI) / 4), b + p * 0.13 * Math.sin((k * Math.PI) / 4)]), p * 0.05, { kap: true }); } }
function gecme8(x, X, n) { const p = G / n, sek = (a, b, q, f) => Array.from({ length: 8 }, (_, k) => [a + q * Math.cos(f + (k * Math.PI) / 4), b + q * Math.sin(f + (k * Math.PI) / 4)]); for (let j = -1; j <= H / p; j++) for (let i = -1; i <= n; i++) for (const [o, q] of [[0, 0.5], [0.5, 0.5]]) { const a = X + (i + 0.5 + o) * p, b = (j + 0.5 + o) * p; bant(x, sek(a, b, p * q, Math.PI / 8), p * 0.085, { kap: true, oluk: 0.2 }); bant(x, sek(a, b, p * 0.2, 0), p * 0.06, { kap: true }); } }
// Okunamayan yazı kuşakları: yalnız kıvrık dal (yazı taklidi değildir)
function kusak(x, X, r) { dallar(x, X + 14, 0, G - 28, H, 56, 11, r); for (const e of [8, G - 8]) hat(x, [[X + e, 0], [X + e, H]], 12, 235); }
const atlas = () => oyma(G * KS, H, (x, w, h, r) => { for (let i = 0; i < KS; i++) kirp(x, i * G, 0, G, H, () => { dolu(x, i * G, 0, G, H, 62); if (i === 0) sekiz(x, 0, 1); if (i === 1) { dolu(x, G, 0, G, H, 120); kusak(x, G, r); } if (i === 2) { gecme8(x, 2 * G, 2); } if (i === 3) SERIT.yildiz(x, 3 * G, G, H, 4); }); }, { tohum: 1196, zemin: 62, dip: 0.4, isik: 1.1, leke: 0.25 });

let onb = null; unutulacak(() => (onb = null));
export function smMalzeme() {
  if (onb) return onb; const Y = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.94, ...o }), gz = gozenekDoku(), [c, k] = atlas();
  const ic = Y({ map: gz, emissive: "#6b5a44", emissiveIntensity: 0.05 }); ic.onBeforeCompile = (h) => { h.fragmentShader = h.fragmentShader.replace("#include <lights_fragment_begin>", THREE.ShaderChunk.lights_fragment_begin.replace("#if ( NUM_HEMI_LIGHTS > 0 )", "#if 0")); };
  return (onb = {
    smTas: isle(Y({ map: gz }), "tas", { uv: [4, 4], guc: 0.6, kabart: 0.9, doy: 0.1, buyut: 0.6 }), smSilme: isle(Y({ map: gz }), "puruzlu", { uv: [4, 4], guc: 0.35, kabart: 0.5, doy: 0.08 }), smOyma: Y({ map: doku(c, { tam: true }), bumpMap: doku(k, { renk: false }), bumpScale: 3 }),
    smIc: ic, smDemir: Y({ color: "#1c1b1a", roughness: 0.5, metalness: 0.4 }), smDag: Y({ roughness: 1, fog: false }), smKara: Y({ color: "#0c0b0a", roughness: 1 }), smYaprak: Y({ roughness: 0.85 }),
    smDoseme: isle(Y({ map: doku(blok(1197, ["#d6d0c4", "#cbc4b6", "#ddd8cd", "#c4bcae", "#d9d2c4"], { sira: 10, w0: 0.45, w1: 0.95, derz: "#a39c8f", dg: 3, yas: 0.25, damar: 2 })), roughness: 0.85 }), "puruzlu", { uv: [4, 4], guc: 0.35, kabart: 0.4, doy: 0.08, dik: false })
  });
}
