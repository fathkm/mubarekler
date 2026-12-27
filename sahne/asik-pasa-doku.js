// Âşık Paşa Türbesi'nin malzemeleri: damarlı mermer, geçme bordürler, sivri kemerli küçük nişler ve levhalar
import * as THREE from "three";
import { doku, rasgele, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { gozenekDoku } from "./uc-kumbetler-orgu.js";
import { oyma, bant, hat, kirp, dolu, daire, palmet, cerceve } from "./hudavend-hatun-oyma.js";
import { eskit } from "./bursa-ortak.js";

export const AK = { zincir: 0, dugum: 1, nis: 2, boncuk: 3 }, AKS = 4;
// Kutu içinde seken çapraz bant: tek parça, sonsuz düğüm
const dugum = (x, X, Y, W, H, a, b, en) => { const L = [], p = W / a, q = H / b, n = 2 * a * b, u = (t, m) => { t %= 2 * m; return t > m ? 2 * m - t : t; }; for (let t = 0; t <= n; t++) { const i = u(t + 0.5, a), j = u(t + 0.5 + (a % 2 === b % 2 ? 1 : 0), b); L.push([X + i * p, Y + j * q]); } bant(x, L, en, { kap: true, oluk: 0.24 }); };
const CIZ = [
  (x, X, W, H) => { const p = H / 6, m = X + W / 2, R = p * 0.36; for (let k = 0; k <= 6; k++) { const Y = k * p; for (const e of [-1, 1]) { const L = []; for (let i = 0; i <= 26; i++) { const t = (i / 26) * Math.PI * 2; L.push([m + e * W * 0.2 + R * 0.78 * Math.cos(t), Y + p * 0.26 * e * 0.4 + R * Math.sin(t)]); } bant(x, L, W * 0.07, { kap: true, oluk: 0.22 }); } } for (const e of [-1, 1]) { const L = []; for (let i = 0; i <= 120; i++) L.push([m + e * W * 0.33 * Math.cos((i / 120) * 6 * Math.PI), (i / 120) * H]); bant(x, L, W * 0.07, { oluk: 0.22 }); } },
  (x, X, W, H) => { for (let k = 0; k < 3; k++) { const h = H / 3; dugum(x, X + W * 0.13, k * h + h * 0.05, W * 0.74, h * 0.72, 5, 8, W * 0.06); for (const e of [-1, 1]) { const L = []; for (let i = 0; i <= 20; i++) { const t = (i / 20) * Math.PI * 2; L.push([X + W / 2 + e * W * 0.17 + W * 0.15 * Math.cos(t), (k + 0.88) * h + W * 0.13 * Math.sin(t)]); } bant(x, L, W * 0.06, { kap: true, oluk: 0.22 }); } } },
  (x, X, W, H) => { const p = H / 8; x.save(); for (let k = 0; k < 8; k++) { const Y = (k + 0.5) * p, a = X + W * 0.12, b = X + W * 0.86; bant(x, [[a, Y - p * 0.38], [X + W * 0.52, Y - p * 0.38], [X + W * 0.74, Y - p * 0.22], [b, Y], [X + W * 0.74, Y + p * 0.22], [X + W * 0.52, Y + p * 0.38], [a, Y + p * 0.38]], W * 0.05); palmet(x, X + W * 0.3, Y, 0, W * 0.4, 5); } x.restore(); },
  (x, X, W, H) => { for (let k = 0; k < 20; k++) { daire(x, X + W / 2, (k + 0.5) * (H / 20), W * 0.09, 120); daire(x, X + W / 2, (k + 0.5) * (H / 20), W * 0.075, 245); } hat(x, [[X + W * 0.2, 0], [X + W * 0.2, H]], W * 0.06, 220); hat(x, [[X + W * 0.8, 0], [X + W * 0.8, H]], W * 0.06, 220); }
];
const serit = () => oyma(1024, 1024, (x) => CIZ.forEach((f, i) => kirp(x, i * 256, 0, 256, 1024, () => { dolu(x, i * 256, 0, 256, 1024, i === 3 ? 190 : 92); f(x, i * 256, 256, 1024); if (i < 2) cerceve(x, i * 256, 256, 1024, 7); })), { zemin: 95, tohum: 733, dip: 0.55 });
// Gri damarlı mermer
const damar = () => { const [c, x] = tuval(1024), r = rasgele(1332); x.fillStyle = "#e6e5e2"; x.fillRect(0, 0, 1024, 1024); x.filter = "blur(3px)"; for (let i = 0; i < 95; i++) { let a = -60, b = r() * 1100; const e = 1.5 + r() ** 3 * 22, k = -0.12 + r() * 0.3; x.strokeStyle = `rgba(${105 + r() * 30},${112 + r() * 30},${122 + r() * 26},${0.1 + r() * 0.24})`; x.lineWidth = e; x.beginPath(); x.moveTo(a, b); while (a < 1090) { a += 40 + r() * 60; b += 50 * k + (r() - 0.5) * 24; x.lineTo(a, b); } x.stroke(); } x.filter = "none"; eskit(c, x, 71, 0.2); return c; };
const levhalar = () => {
  const [c, x] = tuval(1024, 1024); x.fillStyle = "#111315"; x.fillRect(0, 0, 1024, 512); x.fillStyle = "#e4dfd2"; x.fillRect(26, 26, 972, 460); x.fillStyle = "#1b1a18"; x.textBaseline = "middle"; x.font = "700 52px 'Trebuchet MS', Arial, sans-serif";
  ["TÜRK DİLİNE KİMESNE BAKMAZ İDİ", "TÜRKLERE HER GİZ GÖNÜL AKMAZ İDİ", "TÜRK DAHİ BİLMEZ İDİ BU DİLLERİ", "İNCE YOLU OL ULU MENZİLLERİ"].forEach((m, i) => x.fillText(m, 54, 88 + i * 86, 916)); x.textAlign = "right"; x.fillText("ÂŞIK PAŞA", 900, 436); x.textAlign = "center";
  x.fillStyle = "#e2e1dd"; x.fillRect(0, 512, 1024, 512); x.fillStyle = "#4a4e55"; x.font = "700 40px 'Trebuchet MS', Arial, sans-serif"; for (const [m, y] of [["ÂŞIK PAŞA TÜRBESİ", 548], ["ÂŞIK PAŞA (1272 - 1333)", 790]]) x.fillText(m, 512, y, 800); const r = rasgele(5); x.fillStyle = "rgba(84,89,97,.62)"; for (let y = 590; y < 1000; y += 27) if (Math.abs(y - 790) > 24) for (let a = 60; a < 940; ) { const w = 18 + r() * 62; x.fillRect(a, y, Math.min(w, 964 - a), 9); a += w + 11; } return c;
};
export function asikIcY(o) { const m = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.92, ...o }); m.onBeforeCompile = (h) => { h.fragmentShader = h.fragmentShader.replace("#include <lights_fragment_begin>", THREE.ShaderChunk.lights_fragment_begin.replace("#if ( NUM_HEMI_LIGHTS > 0 )", "#if 0")); }; return m; }
let onb = null; unutulacak(() => (onb = null));
export function asikMalzeme() {
  if (onb) return onb; const Y = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.9, ...o }), gz = gozenekDoku(), [c, k] = serit(), oy = { map: doku(c, { tekrar: true, tam: true }), bumpMap: doku(k, { renk: false, tekrar: true }), bumpScale: 3 }, dm = doku(damar()), tas = (m, g = 0.5, kb = 0.8) => isle(m, "tas", { uv: [4, 4], guc: g, kabart: kb, doy: 0.08, buyut: 0.6 });
  return (onb = {
    apTas: tas(Y({ map: gz, roughness: 0.82 }), 0.42), apDamar: Y({ map: dm, roughness: 0.72 }), apSari: tas(Y({ map: gz }), 0.75, 1.2), apOyma: Y(oy), apKoyu: tas(Y({ map: gz }), 0.7, 1), apMoloz: isle(Y({ map: gz }), "moloz", { uv: [2, 2], guc: 0.9, kabart: 1.4 }),
    apYesil: Y({ color: "#0a5a38", roughness: 0.42, metalness: 0.15 }), apDemir: Y({ color: "#23282a", roughness: 0.5, metalness: 0.4 }), apKara: Y({ color: "#0b0b0a", roughness: 1 }), apLevha: Y({ map: doku(levhalar(), { tekrar: false, tam: true }), roughness: 0.55 }), apOt: Y({ roughness: 1 }),
    icApTas: tas(asikIcY({ map: gz }), 0.4), icApMermer: asikIcY({ map: gz, roughness: 0.45 }), icApGun: asikIcY({ color: "#ffffff", emissive: "#e6eef5", emissiveIntensity: 0.8 }), icApDemir: asikIcY({ color: "#0c5a38", roughness: 0.5 }), icApAhsap: isle(asikIcY({ map: gz, roughness: 0.6 }), "ahsap", { uv: [1, 1], guc: 0.6, kabart: 0.8 }), icApKumas: isle(asikIcY({ map: gz, roughness: 0.95 }), "kadife", { uv: [1, 1], guc: 0.6, kabart: 0.7 }), icApHali: isle(asikIcY({ map: gz, roughness: 1 }), "hali", { uv: [1, 1], guc: 0.7 }), icApOyma: asikIcY(oy), icApLamba: asikIcY({ color: "#fff4dc", emissive: "#ffe3b0", emissiveIntensity: 1.1 })
  });
}
