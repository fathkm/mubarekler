// Gülbahar Hatun Türbesi'nin kaplamaları. Tamamı çizim; renk ve desenler Commons'taki serbest fotoğraflardan.
import { doku } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { sarma } from "./bursa-ortak.js";
import { malzemeler, cz, leke, yol, oval, yaprak, P2 } from "./barok-ortak.js";

const YE = "#6f9479", YK = "#41644e", KR = "#a34f3d", OK = "#c09a5a", ZE = "#efeadb";
// Filiz tacı: kubbe eteğindeki yeşil palmet
const palmet = (x, X, Y, t, s, b = s) => { x.save(); x.translate(X, Y); x.rotate(t); x.scale(s, b); x.fillStyle = YE; x.strokeStyle = YK; x.lineWidth = 1.6; x.beginPath(); x.moveTo(-26, 0); x.bezierCurveTo(-26, 16, -12, 14, -12, 24); x.bezierCurveTo(-10, 34, -3, 34, 0, 58); x.bezierCurveTo(3, 34, 10, 34, 12, 24); x.bezierCurveTo(12, 14, 26, 16, 26, 0); x.closePath(); x.fill(); x.stroke(); oval(x, 0, 14, 6, 9, ZE, YK, 1.4); for (const q of [-1, 1]) yaprak(x, q * 9, 6, Math.PI / 2 - q * 0.9, 14, "#cfe0cc"); x.restore(); };
const kubbe = (n) => cz(n, n, ZE, (x, w) => {
  x.scale(w / 1024, w / 1024); leke(x, 1024, 1024, 12, 0.05); const C = 512, hk = (r, l, c) => { x.strokeStyle = c; x.lineWidth = l; x.beginPath(); x.arc(C, C, r, 0, 7); x.stroke(); }, at = (t, r) => [C + r * Math.cos(t), C + r * Math.sin(t)]; 
  x.fillStyle = YE; for (let i = 0; i < 48; i++) { const t = ((i + 0.5) / 48) * P2; palmet(x, ...at(t, 506), t + Math.PI / 2, 1.2, i % 2 ? 0.3 : 0.44); }
  for (let i = 0; i < 8; i++) { const [X, Y] = at((i / 8) * P2 + 0.39, 300); x.save(); x.translate(X, Y); x.rotate((i / 8) * P2 + 0.39 + Math.PI / 2); yol(x, [[0, -40], [10, -28], [22, -20], [17, 0], [22, 20], [10, 28], [0, 40], [-10, 28], [-22, 20], [-17, 0], [-22, -20], [-10, -28]], ZE, YK, 3); for (let k = 0; k < 8; k++) yaprak(x, 0, 0, (k / 8) * P2, k % 2 ? 19 : 27, k % 2 ? KR : YE); x.restore(); }
  hk(100, 5, YK); for (let i = 0; i < 20; i++) { const t = (i / 20) * P2; palmet(x, ...at(t, 100), t - Math.PI / 2, 0.72); } hk(92, 12, YE); hk(78, 6, KR); hk(66, 4, OK); hk(52, 7, KR); for (let i = 0; i < 12; i++) yaprak(x, C, C, (i / 12) * P2, 44, i % 2 ? KR : OK); oval(x, C, C, 11, 11, ZE, KR, 3);
});
const vitray = () => cz(256, 480, "#1d3fd0", (x, w, h) => {
  const kemer = (e, y0 = e) => { const r = w / 2 - e; x.beginPath(); x.moveTo(e, h - y0); x.lineTo(e, w / 2 * 0.98); x.arc(w / 2, w / 2 * 0.98, r, Math.PI, 0); x.lineTo(w - e, h - y0); x.closePath(); }; x.fillStyle = "#e9eef2"; x.fillRect(0, 0, w, h);
  kemer(4); x.fillStyle = "#4fd886"; x.fill(); x.strokeStyle = "#2146d8"; x.lineWidth = 8; x.stroke(); kemer(48); x.fillStyle = "#f7f8f6"; x.fill(); x.save(); x.clip(); x.fillStyle = "#f3a63a"; for (const s of [-1, 1]) { x.beginPath(); x.moveTo(w / 2 + s * 82, 96); x.lineTo(w / 2 + s * 82, 250); x.quadraticCurveTo(w / 2 + s * 70, 178, w / 2 + s * 20, 160); x.lineTo(w / 2 + s * 30, 118); x.closePath(); x.fill(); } x.fillStyle = "#eef0ee"; x.beginPath(); x.ellipse(w / 2, 118, 42, 34, 0, 0, 7); x.fill(); x.fillStyle = "#b0202c"; for (const a of [-0.5, 0, 0.5]) { x.beginPath(); x.ellipse(w / 2 + a * 22, 112, 7, 21, a * 0.7, 0, 7); x.fill(); } x.restore(); kemer(48); x.stroke();
  const kirmizi = (X, Y, t) => { x.save(); x.translate(X, Y); x.rotate(t); x.fillStyle = "#c92b35"; x.beginPath(); x.moveTo(-20, -15); x.lineTo(0, 0); x.lineTo(-20, 15); x.closePath(); x.moveTo(20, -15); x.lineTo(0, 0); x.lineTo(20, 15); x.closePath(); x.fill(); x.strokeStyle = "#20304a"; x.lineWidth = 2.5; x.stroke(); x.restore(); };
  for (let i = 0; i < 5; i++) for (const X of [26, w - 26]) kirmizi(X, 150 + i * 72, 0); for (let i = 1; i < 6; i++) { const t = Math.PI + (i / 6) * Math.PI; kirmizi(w / 2 + 101 * Math.cos(t), w / 2 * 0.98 + 101 * Math.sin(t), t); } for (const X of [90, 166]) kirmizi(X, h - 26, Math.PI / 2);
});
// Üst pencereleri çeviren yeşil bordür; u boy, v en
const bordur = () => cz(256, 64, ZE, (x, w) => { x.fillStyle = YE; x.fillRect(0, 0, w, 40); x.strokeStyle = YK; x.lineWidth = 3; x.strokeRect(-4, 2, w + 8, 38); for (let i = 0; i < 8; i++) { const X = 16 + i * 32; oval(x, X, 21, 10, 7, i % 2 ? "#e9e4d2" : "#d6dfcf", YK, 1.5, 0.5); yaprak(x, X + 8, 21, -0.6, 14, "#e9e4d2"); yol(x, [[X - 14, 40], [X, 58], [X + 14, 40]], YE, YK, 2); } });
const sirma = () => cz(256, 64, "#8a6f3a", (x, w, h) => { x.fillStyle = "#3b2f1e"; x.fillRect(0, 0, w, 6); x.fillRect(0, h - 6, w, 6); for (let i = 0; i < 4; i++) { const X = 32 + i * 64; yol(x, [[X - 28, 32], [X, 10], [X + 28, 32], [X, 54]], "#4a3a22", "#d8bd78", 4); oval(x, X, 32, 10, 9, "#d9c084", "#4a3a22", 2); oval(x, X + 32, 32, 6, 18, "#d9c084", "#3b2f1e", 2); } });
const kadife = (z) => cz(256, 256, z, (x, w, h, r) => { for (let i = 0; i < 900; i++) { x.fillStyle = r() < 0.5 ? "rgba(0,0,0,.035)" : "rgba(255,220,230,.02)"; x.fillRect(r() * w, r() * h, 2 + r() * 6, 6 + r() * 26); } leke(x, w, h, 7, 0.06); });
const kitabe = () => cz(512, 128, "#8e8a7e", (x, w, h) => { x.strokeStyle = "#d4cfc0"; x.lineWidth = 4; x.strokeRect(8, 8, w - 16, h - 16); x.beginPath(); x.moveTo(8, h / 2); x.lineTo(w - 8, h / 2); x.stroke(); for (let j = 0; j < 2; j++) for (let i = 0; i < 8; i++) sarma(x, 40 + i * 62, 36 + j * 57, 25, i % 2 ? 1 : -1, { dal: "#dcd7c8", yaprak: ["#dcd7c8", "#c9c4b5"], cicek: ["#dcd7c8", "#c9c4b5", "#8e8a7e"], kalin: 2.6, bas: i + j }); });

let onb = null; unutulacak(() => (onb = null));
export function gbMalzeme(cep) {
  if (onb) return onb; const { Y, ic, tek, M } = malzemeler(cep, { tas: { renk: ["#c6c0b0", "#bcb5a5", "#cfc9ba", "#b3ac9d", "#c9bea8", "#bab4a8"], sira: 9, yas: 0.16, derz: "#958e80" } }), vt = tek(vitray(), true);
  return (onb = { ...M,
    gbKitabe: Y({ map: tek(kitabe(), true), roughness: 0.75 }), gbDuvar: isle(Y({ color: "#cfc6b0", roughness: 0.95 }), "siva", { uv: [4, 4] }), gbAhsap: Y({ roughness: 0.5 }),
    icGbSiva: isle(ic({ color: "#f3efe4", roughness: 0.95 }), "siva", { uv: [4, 4] }), icGbKubbe: ic({ map: tek(kubbe(cep ? 768 : 1280), true), roughness: 0.95 }), icGbVitray: ic({ map: vt, emissive: "#ffffff", emissiveMap: vt, emissiveIntensity: 0.75 }), icGbBordur: ic({ map: doku(bordur()), roughness: 0.95 }), icGbSirma: ic({ map: doku(sirma()), roughness: 0.6 }), icGbBordo: ic({ map: doku(kadife("#7c1230")), roughness: 0.92 }), icGbPerde: ic({ map: doku(kadife("#4c1122")), roughness: 0.96 }), icGbHali: isle(ic({ color: "#a30f2c", roughness: 1 }), "hali", { uv: [2, 2], guc: 0.4, kabart: 0.7, doy: 0.1, dik: false }), icGbRay: ic({ color: "#6a2620", roughness: 0.42 }), icGbOkra: ic({ color: "#b98f4c", roughness: 0.85 }), icGbYakut: ic({ color: "#8c0f2c", roughness: 0.08, metalness: 0.15 }), icGbGun: ic({ color: "#e6eef0", emissive: "#eef4f8", emissiveIntensity: 1 }), icGbZemin: ic({ map: M.blMermer.map, color: "#d3d2ce", roughness: 0.4 })
  });
}
