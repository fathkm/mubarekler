// Hüsrev Paşa Türbesi'nin kaplamaları: yağmur izli küfeki taşı, oyma köşelikler, geçme yıldızlı kasnak, dilimli tepelikler
import { doku } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { blok, sarma } from "./bursa-ortak.js";
import { cz, leke, yol, malzemeler } from "./barok-ortak.js";

const TAS = "#b9b0a2", KO = "#5d564c", AC = "#d8d0c2";
const gozenek = (x, w, h, r, n = 2400) => { for (let i = 0; i < n; i++) { x.fillStyle = r() < 0.6 ? `rgba(58,50,42,${r() * 0.3})` : `rgba(246,240,228,${r() * 0.25})`; const q = 0.6 + r() * 2.6; x.fillRect(r() * w, r() * h, q * 1.6, q * 0.7); } };
// Oyma: aynı çizim önce koyu (gölge), sonra açık (yüzey) basılır
const oy = (f) => (x, w, h, r) => { x.save(); x.translate(3, 4); f(x, w, h, KO, KO); x.restore(); f(x, w, h, AC, "#c4bbac"); gozenek(x, w, h, r); };
const dallar = (n, m, R) => (x, w, h, a, b) => { for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) sarma(x, ((i + 0.5) * w) / n, ((j + 0.5) * h) / m, R, (i + j) % 2 ? 1 : -1, { dal: a, yaprak: [a, b], cicek: [a, b, a], kalin: R * 0.13, bas: i * 1.7 + j, tur: 8 }); };
const oyma = () => cz(512, 512, "#8b8274", oy(dallar(4, 4, 74)));
// Dilimli küçük tepelik: örgü kuşak, baklava ve iki kıvrım
const tepelik = () => cz(256, 384, "#9b9284", oy((x, w, h, a) => { x.strokeStyle = a; x.lineWidth = 15; x.lineCap = "round"; for (const s of [0, 1]) for (const y of [318, 270]) { x.beginPath(); for (let i = 0; i <= 32; i++) { const X = (i / 32) * w; x.lineTo(X, y + 22 * Math.sin((i / 32) * Math.PI * 2 + s * Math.PI)); } x.stroke(); } yol(x, [[w / 2, 214], [w / 2 + 24, 186], [w / 2, 156], [w / 2 - 24, 186]], a); for (const s of [-1, 1]) { x.beginPath(); x.moveTo(w / 2 + s * 14, 128); x.bezierCurveTo(w / 2 + s * 70, 90, w / 2 + s * 112, 130, w / 2 + s * 92, 166); x.bezierCurveTo(w / 2 + s * 78, 186, w / 2 + s * 56, 170, w / 2 + s * 66, 148); x.stroke(); } x.beginPath(); x.moveTo(w / 2 - 20, 96); x.lineTo(w / 2, 70); x.lineTo(w / 2 + 20, 96); x.stroke(); }));
// Kasnak yüzü: altıgen ve yıldızlardan geçme ağ; yer yer aşınmış
const gecme = () => cz(1024, 384, "#a89f91", (x, w, h, r) => { const f = (c, l) => { x.strokeStyle = c; x.lineWidth = l; const a = w / 12; for (let j = -1; j < 6; j++) for (let i = -1; i < 14; i++) { const X = i * a + (j % 2 ? a / 2 : 0), Y = j * a * 0.866 + 10; for (let k = 0; k < 6; k++) { const t = (k * Math.PI) / 3, R = a * 0.62; x.beginPath(); x.moveTo(X + R * Math.cos(t - 0.42), Y + R * Math.sin(t - 0.42)); x.lineTo(X + a * 0.27 * Math.cos(t), Y + a * 0.27 * Math.sin(t)); x.lineTo(X + R * Math.cos(t + 0.42), Y + R * Math.sin(t + 0.42)); x.stroke(); } } }; x.save(); x.translate(3, 4); f("#544d43", 9); x.restore(); f("#cfc6b8", 7); for (let i = 0; i < 26; i++) { x.fillStyle = `rgba(172,163,149,${0.3 + r() * 0.5})`; x.beginPath(); x.ellipse(r() * w, r() * h, 20 + r() * 70, 12 + r() * 36, r() * 3, 0, 7); x.fill(); } gozenek(x, w, h, r, 3000); leke(x, w, h, 5, 0.3); });
// Yağmur izi: üstten aşağı incelen saydam koyuluk
const iz = () => cz(256, 1024, null, (x, w, h, r) => { for (let i = 0; i < 150; i++) { const q = r() + r() - 1, X = w / 2 + q * w * 0.34, L = h * (0.25 + r() * 0.75 * (1 - Math.abs(q) * 0.7)), g = x.createLinearGradient(0, 0, 0, L), k = 0.07 + r() * 0.13; g.addColorStop(0, `rgba(26,24,20,${k})`); g.addColorStop(0.6, `rgba(30,28,23,${k * 0.7})`); g.addColorStop(1, "rgba(34,32,26,0)"); x.fillStyle = g; x.fillRect(X, 0, 3 + r() * 16, L); } });
const petek = () => cz(384, 840, null, (x, w, h) => { x.fillStyle = "#b5afa3"; x.fillRect(0, 0, w, h); x.globalCompositeOperation = "destination-out"; const a = w / 5, b = a * 0.88; for (let j = 0; j < 14; j++) for (let i = -1; i < 6; i++) { const X = (i + 0.5 + (j % 2) * 0.5) * a, Y = h - (j + 0.6) * b; x.beginPath(); for (let k = 0; k < 14; k++) { const t = (k / 14) * 6.2832; x.lineTo(X + a * 0.41 * Math.cos(t), Y + a * 0.41 * Math.sin(t)); } x.fill(); } });
const kapi = () => cz(512, 1024, "#4d2a14", (x, w, h, r) => { for (let i = 0; i < 380; i++) { x.fillStyle = `rgba(${r() < 0.6 ? "20,8,2" : "146,86,42"},${r() * 0.18})`; x.fillRect(r() * w, r() * h, 1 + r() * 3, 60 + r() * 200); } for (const s of [0, 1]) for (const [y, hh] of [[60, 220], [320, 400], [760, 200]]) { const X = s * 256 + 40; x.fillStyle = "#2c1406"; x.fillRect(X, y, 176, hh); x.fillStyle = "#633819"; x.fillRect(X + 14, y + 14, 148, hh - 28); } x.fillStyle = "#1f0e04"; x.fillRect(w / 2 - 3, 0, 6, h); });

let onb = null; unutulacak(() => (onb = null));
export function hpMalzeme(cep) {
  if (onb) return onb; const { Y, tek, M } = malzemeler(cep), n = cep ? 512 : 1024, P = (f) => tek(f()), pur = (m, uv, g = 0.5) => isle(Y(m), "puruzlu", { uv, guc: g, kabart: 0.5, doy: 0.06 });
  const ts = (t, renk, o) => doku(blok(t, renk, { w0: 0.5, w1: 1.2, damar: 3, n, ...o }));
  return (onb = { ...M,
    hpTas: pur({ map: ts(952, ["#bbb09c", "#aca08c", "#c9beaa", "#9e9380", "#b8a98f", "#a89f90"], { sira: 13, derz: "#847b6d", dg: 1.5, yas: 0.42 }), roughness: 0.9 }, [4, 4]), hpDuz: pur({ map: doku(cz(512, 512, TAS, (x, w, h, r) => { for (let i = 0; i < 90; i++) { x.fillStyle = `rgba(${["70,64,56", "214,206,190", "96,86,72"][(r() * 3) | 0]},${0.05 + r() * 0.12})`; const X = r() * w, Y = r() * h, a = 12 + r() * 60, b = 8 + r() * 40; for (const u of [-w, 0, w]) for (const v of [-h, 0, h]) { x.beginPath(); x.ellipse(X + u, Y + v, a, b, 0, 0, 7); x.fill(); } } gozenek(x, w, h, r, 5000); })), roughness: 0.92 }, [1.4, 1.4], 0.6),
    hpOyma: Y({ map: doku(oyma()), roughness: 0.92 }), hpTepelik: Y({ map: doku(tepelik()), roughness: 0.92 }), hpGecme: Y({ map: doku(gecme()), roughness: 0.92 }), hpIz: Y({ map: P(iz), transparent: true, depthWrite: false, roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
    hpPetek: Y({ map: P(petek), alphaTest: 0.5, roughness: 0.85 }), hpKapi: Y({ map: P(kapi), roughness: 0.6 }),
    hpMoloz: pur({ map: ts(1545, ["#9d917b", "#87795f", "#b0a48c", "#776c59", "#a4937a"], { sira: 17, w0: 0.16, w1: 0.5, derz: "#5f5748", dg: 8, yas: 0.45 }), roughness: 0.97 }, [2, 2], 0.6),
    hpAhsap: Y({ map: doku(cz(512, 512, "#6b5240", (x, w, h, r) => { for (let j = 0; j < 22; j++) { const y = (j * h) / 22; x.fillStyle = ["#7a5d47", "#5f4736", "#866a52", "#6d4f3b", "#8b6148"][(r() * 5) | 0]; x.fillRect(0, y + 1, w, h / 22 - 2.5); for (let i = 0; i < 14; i++) { x.fillStyle = `rgba(30,20,12,${r() * 0.3})`; x.fillRect(r() * w, y + r() * 20, 20 + r() * 90, 1.5); } } leke(x, w, h, 3, 0.3); })), roughness: 0.95 })
  });
}
