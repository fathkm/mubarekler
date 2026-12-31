// Mahmud Şevket Paşa Türbesi'nin kaplamaları (tamamı çizim). Renkler Commons'taki fotoğraftan (Hbasak, CC BY-SA 3.0) ölçüldü.
import * as THREE from "three";
import { doku } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { cz, leke, oval, malzemeler } from "./barok-ortak.js";

const kr = (h, k) => "#" + new THREE.Color(h).multiplyScalar(k).getHexString();
// Marmara mermeri: yatay, dalgalı gri damarlar (2 m). yas: üst bölümün sararmış, kararmış yüzü
const mermer = (yas) => (n) => cz(n, n, yas ? "#e3dfd1" : "#c0c4bf", (x, w, h, r) => {
  const k = w / 1024, iz = (y, a, f, c, l) => { for (const o of [-h, 0, h]) { x.strokeStyle = c; x.lineWidth = l; x.beginPath(); for (let i = 0; i <= 32; i++) { const X = (i / 32) * w; x.lineTo(X, y + o + a * Math.sin((i / 32) * 6.2832 + f) + a * 0.4 * Math.sin((i / 32) * 12.566 + f * 2.3)); } x.stroke(); } };
  leke(x, w, h, 71, 0.13, yas ? "255,250,234" : "250,252,252", yas ? "150,144,124" : "104,114,112");
  for (let i = 0; i < 46; i++) { if (yas && i > 20) break; const y = r() * h, f = r() * 6.3, a = (4 + r() * 20) * k, g = 8 + r() * r() * 46, koyu = r() < 0.7; for (let s = 5; s > 0; s--) iz(y, a, f, koyu ? `rgba(120,126,130,${0.03 + r() * 0.025})` : "rgba(252,252,248,.06)", (g * s * k) / 3); }
  for (let i = 0; i < 60; i++) iz(r() * h, (2 + r() * 16) * k, r() * 6.3, `rgba(104,110,114,${0.05 + r() * 0.16})`, (0.5 + r() * r() * 4) * k);
  if (yas) { for (let i = 0; i < 3000; i++) { x.fillStyle = r() < 0.62 ? "rgba(96,90,72,.13)" : "rgba(255,253,242,.2)"; x.fillRect(r() * w, r() * h, (1 + r() * 2.6) * k, (1 + r() * 4) * k); } for (let i = 0; i < 46; i++) { const X = r() * w, Y = r() * h * 0.7, L = (60 + r() * 300) * k, g = x.createLinearGradient(0, Y, 0, Y + L); g.addColorStop(0, "rgba(126,118,88,.2)"); g.addColorStop(1, "rgba(112,108,84,0)"); x.fillStyle = g; x.fillRect(X, Y, (4 + r() * 26) * k, L); } }
  leke(x, w, h, 23, yas ? 0.16 : 0.12); });
// Sütun gövdesi: ince taneli gri taş, seyrek koyu ve pas lekeleri
const sutun = () => cz(512, 1024, "#a9a69f", (x, w, h, r) => { for (let i = 0; i < 15000; i++) { x.fillStyle = r() < 0.55 ? "rgba(64,62,60,.2)" : "rgba(232,228,218,.24)"; x.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2.4); } leke(x, w, h, 31, 0.24); for (let i = 0; i < 16; i++) oval(x, r() * w, r() * h, 3 + r() * 9, 6 + r() * 30, "rgba(58,54,50,.2)"); });
// Küçük parke taşları, dalgalı dizilmiş (2 m)
const parke = (n) => cz(n, n, "#3d4140", (x, w, h, r) => { const m = 16, a = w / m; for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) { const X = ((i + (j % 2) * 0.5) * a) % w, d = r() * 2; x.fillStyle = kr(["#83847f", "#777a78", "#8e8c84", "#6d7170"][(r() * 4) | 0], 0.86 + r() * 0.24); for (const o of [-w, 0]) { x.beginPath(); x.roundRect(X + o + 2, j * a + 2 + d * 0.4, a - 5, a - 5, 7); x.fill(); } } for (let i = 0; i < 5200; i++) { x.fillStyle = r() < 0.6 ? "rgba(36,38,36,.2)" : "rgba(236,234,226,.13)"; x.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3); } leke(x, w, h, 81, 0.24); });
// Kuşak: alçak kabartma, sekiz yapraklı çiçek ile kıvrık yapraklar (0,6 m'de bir döner)
const kusak = () => cz(512, 512, "#d2ccbe", (x, w, h) => { leke(x, w, h, 91, 0.12); const c = (d, k) => { x.save(); x.translate(d, d); x.strokeStyle = k; x.fillStyle = k; x.lineWidth = 9; for (const [X, Y] of [[256, 256], [0, 256], [512, 256]]) { for (let i = 0; i < 8; i++) { x.save(); x.translate(X, Y); x.rotate((i / 8) * 6.2832 + 0.39); x.beginPath(); x.ellipse(0, -52, 15, 30, 0, 0, 7); x.fill(); x.restore(); } x.beginPath(); x.arc(X, Y, 94, 0, 7); x.stroke(); } for (const X of [128, 384]) for (const s of [-1, 1]) { x.beginPath(); x.moveTo(X, 256 + s * 26); x.bezierCurveTo(X - 46, 256 + s * 70, X - 50, 256 + s * 130, X, 256 + s * 186); x.bezierCurveTo(X + 50, 256 + s * 130, X + 46, 256 + s * 70, X, 256 + s * 26); x.stroke(); } x.fillRect(0, 34, w, 10); x.fillRect(0, h - 44, w, 10); x.restore(); }; c(5, "rgba(96,88,70,.5)"); c(0, "#ded9cc"); });
// Baş taşı: çerçeveli boş yazı yüzü; satırları okunmadığı için yalnız ince cetvel çizgileri
const yazit = () => cz(512, 768, "#c6c8c4", (x, w, h) => { leke(x, w, h, 57, 0.12, "250,252,250", "104,112,112"); x.lineJoin = "round"; const f = (d) => { x.beginPath(); x.moveTo(46 + d, h - 40 - d); x.lineTo(46 + d, 300 + d * 0.4); x.lineTo(w / 2, 62 + d * 1.5); x.lineTo(w - 46 - d, 300 + d * 0.4); x.lineTo(w - 46 - d, h - 40 - d); x.closePath(); }; for (const [d, c, l] of [[0, "rgba(84,92,92,.5)", 9], [7, "rgba(250,252,250,.55)", 5], [34, "rgba(92,100,100,.42)", 5]]) { f(d); x.strokeStyle = c; x.lineWidth = l; x.stroke(); } x.strokeStyle = "rgba(100,108,108,.4)"; x.lineWidth = 3; for (let i = 0; i < 4; i++) { const y = 330 + i * 92; x.beginPath(); x.moveTo(98, y); x.lineTo(w - 98, y); x.stroke(); } });
const kursun = () => cz(512, 512, "#a3a5a6", (x, w, h, r) => { leke(x, w, h, 61, 0.24, "226,226,222", "84,88,92"); for (let i = 0; i < 70; i++) { const X = r() * w, L = h * (0.2 + r() * 0.7), Y = r() * h * 0.5, g = x.createLinearGradient(0, Y, 0, Y + L); g.addColorStop(0, "rgba(230,230,224,.2)"); g.addColorStop(1, "rgba(230,230,224,0)"); x.fillStyle = g; x.fillRect(X, Y, 3 + r() * 22, L); } });
// Silme altından sızan is ve yosun (saydam)
const kir = () => cz(512, 256, null, (x, w, h, r) => { for (let i = 0; i < 190; i++) { const X = r() * w, L = h * (0.12 + r() ** 2.4 * 0.88), l = 2 + r() * 20, g = x.createLinearGradient(0, 0, 0, L), c = r() < 0.7 ? "74,68,50" : "88,98,74", a = 0.08 + r() * 0.2; g.addColorStop(0, `rgba(${c},${a})`); g.addColorStop(0.35, `rgba(${c},${a * 0.45})`); g.addColorStop(1, `rgba(${c},0)`); x.fillStyle = g; for (const o of [-w, 0]) x.fillRect(X + o, 0, l, L); } });

let onb = null; unutulacak(() => (onb = null));
export function msMalzeme(cep) {
  if (onb) return onb; const { Y, tek, M } = malzemeler(cep, {}), n = cep ? 512 : 1024, D = (c, k = 1) => { const t = doku(c); t.repeat.set(k, k); return t; };
  return (onb = { ...M,
    msMer: isle(Y({ map: D(mermer(0)(n), 2), roughness: 0.55 }), "mermer", { uv: [2, 2], guc: 0.16, kabart: 0.35, doy: 0.05 }), msEski: isle(Y({ map: D(mermer(1)(n), 2), roughness: 0.82 }), "puruzlu", { uv: [4, 4], guc: 0.34, kabart: 0.6, doy: 0.06 }),
    msSut: Y({ map: D(sutun()), roughness: 0.6 }), msPar: Y({ map: D(parke(n), 2), roughness: 0.92 }), msBant: Y({ map: D(kusak()), roughness: 0.8 }), msYaz: Y({ map: tek(yazit(), true), roughness: 0.6 }), msKur: Y({ map: D(kursun()), roughness: 0.5, metalness: 0.25 }),
    msDem: Y({ roughness: 0.5, metalness: 0.2 }), msYap: Y({ roughness: 0.7 }), vKir: new THREE.MeshStandardMaterial({ map: D(kir()), transparent: true, depthWrite: false, roughness: 0.95, vertexColors: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })
  });
}
