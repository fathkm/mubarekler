// Nakkaş Hasan Paşa Türbesi'nin kaplamaları: kasnak saçağının oyma kuşağı, revak saçağının zikzaklı altı, renkli kemer taşı, kaldırım. Tamamı çizim; desen düzeni Commons'taki serbest fotoğraflardan.
import { doku } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { cz, leke, bres, P2 } from "./barok-ortak.js";
import { mezMalzeme, akinti } from "./fatma-sultan-mezar.js";

// Üst üste dalgalı oyma şeritler
const friz = () => cz(512, 256, "#c9c1b2", (x, w, h, r) => {
  const dalga = (f, y, g, c, l) => { x.strokeStyle = c; x.lineWidth = l; x.beginPath(); for (let i = -4; i <= 132; i++) x.lineTo((i / 128) * w, y + g * Math.abs(Math.sin((i / 128) * P2 * 1.5 + f))); x.stroke(); };
  for (let j = 0; j < 4; j++) { const y = 52 + j * 44; dalga(j % 2 ? 1.57 : 0, y + 7, 26, "#8d8475", 12); dalga(j % 2 ? 1.57 : 0, y, 26, "#ddd6c9", 13); dalga(j % 2 ? 1.57 : 0, y - 4, 26, "#efe9dd", 4); }
  x.fillStyle = "#dcd5c7"; x.fillRect(0, 0, w, 30); x.fillStyle = "#9a9182"; x.fillRect(0, 28, w, 5); for (let i = 0; i < 24; i++) { x.fillStyle = "#8d8475"; x.fillRect(i * 21.33, 228, 21.33, 28); x.fillStyle = "#e5ddcf"; x.beginPath(); x.ellipse(i * 21.33 + 10.6, 240, 8, 14, 0, 0, 7); x.fill(); } leke(x, w, h, 5, 0.3); akinti(x, w, h, r, 50, 0.22);
});
// Saçak altı: krem boyalı tahta, dış kenarda kırmızı zikzak (v=1 dış kenar)
const sacak = () => cz(512, 512, "#d8cfbd", (x, w, h, r) => {
  for (let i = 0; i < 8; i++) { x.fillStyle = ["#d3c9b6", "#dcd3c2", "#cdc3af"][i % 3]; x.fillRect(i * 64, 0, 62, h); x.fillStyle = "#a89c86"; x.fillRect(i * 64 + 62, 0, 2, h); }
  for (const [y, d, l, c] of [[118, 46, 13, "#a4513c"], [146, 46, 6, "#c08a62"], [92, 46, 5, "#7d3a2b"]]) { x.strokeStyle = c; x.lineWidth = l; x.lineJoin = "miter"; x.beginPath(); for (let i = -1; i <= 17; i++) x.lineTo(i * 32, y + (i % 2 ? d / 2 : -d / 2)); x.stroke(); } x.fillStyle = "#e6decd"; x.fillRect(0, 0, w, 26); leke(x, w, h, 8, 0.16); void r;
});
const kaldirim = () => cz(512, 512, "#7e7a73", (x, w, h, r) => { for (let j = 0; j < 16; j++) for (let i = -1; i < 9; i++) { x.fillStyle = ["#a29d94", "#99948b", "#aba69d", "#918c84"][(r() * 4) | 0]; x.fillRect(i * 64 + (j % 2 ? 32 : 0) + 1.5, j * 32 + 1.5, 61, 29); } leke(x, w, h, 3, 0.2); });
const doseme = () => cz(512, 512, "#6a645a", (x, w, h, r) => { let y = 0; for (let j = 0; j < 7; j++) { const b = h / 7; let X = -r() * 80; while (X < w) { const l = 70 + r() * 110; x.fillStyle = ["#9a948a", "#8f897f", "#a69f94", "#857f75"][(r() * 4) | 0]; x.fillRect(X + 2, y + 2, l - 4, b - 4); X += l; } y += b; } leke(x, w, h, 19, 0.3); for (let i = 0; i < 130; i++) { x.fillStyle = `rgba(82,100,48,${r() * 0.4})`; x.beginPath(); x.ellipse(r() * w, ((r() * 7) | 0) * (h / 7) + (r() - 0.5) * 8, 3 + r() * 12, 2 + r() * 4, 0, 0, 7); x.fill(); } });

// Üst pencere kafesi: sekiz sütun, şaşırtmalı damla gözler
const petek = () => { const c = document.createElement("canvas"); c.width = 512; c.height = 580; const x = c.getContext("2d"), a = 64, b = 72.5; x.fillStyle = "#dcd7cb"; x.fillRect(0, 0, 512, 580); for (const kes of [0, 1]) { x.fillStyle = kes ? "#343a37" : "#a39c8e"; for (let j = -1; j <= 16; j++) for (let i = -1; i <= 8; i++) { const X = (i + 0.5) * a + (j & 1 ? a / 2 : 0), Y = (j * b) / 2, w = kes ? 20 : 24, h = kes ? 26 : 31, d = kes ? 0 : -1.5; x.beginPath(); x.moveTo(X, Y - h + d); x.quadraticCurveTo(X + w * 0.98, Y - h * 0.42 + d, X + w, Y + d); x.quadraticCurveTo(X + w * 0.98, Y + h * 0.42 + d, X, Y + h + d); x.quadraticCurveTo(X - w * 0.98, Y + h * 0.42 + d, X - w, Y + d); x.quadraticCurveTo(X - w * 0.98, Y - h * 0.42 + d, X, Y - h + d); x.fill(); } } return c; };
// Hazire duvarı ve kapıdaki kara liken, kavlama ve açık sıva lekeleri (4 m kare, yinelenir)
const lekeT = () => { const c = document.createElement("canvas"); c.width = c.height = 512; const x = c.getContext("2d"); let s = 733; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647), ser = (X, Y, q, t, k) => { for (const u of [-512, 0, 512]) for (const v of [-512, 0, 512]) { if (X + u < -q || X + u > 512 + q || Y + v < -q || Y + v > 512 + q) continue; const g = x.createRadialGradient(X + u, Y + v, 0, X + u, Y + v, q); g.addColorStop(0, `rgba(${t},${k})`); g.addColorStop(0.55, `rgba(${t},${k * 0.6})`); g.addColorStop(1, `rgba(${t},0)`); x.fillStyle = g; x.fillRect(X + u - q, Y + v - q, 2 * q, 2 * q); } };
  for (let i = 0; i < 34; i++) { let X = r() * 512, Y = r() * 512; const t = ["48,43,36", "70,62,50", "188,178,160", "92,74,54"][i % 4], n = 24 + r() * 40; for (let j = 0; j < n; j++) { X += (r() - 0.5) * 34; Y += (r() - 0.42) * 26; ser((X + 1024) % 512, (Y + 1024) % 512, 3 + r() * 15, t, 0.1 + r() * 0.2); } }
  for (let i = 0; i < 1500; i++) ser(r() * 512, r() * 512, 0.7 + r() * r() * 1.8, r() < 0.8 ? "38,34,28" : "235,230,218", 0.15 + r() * 0.3); return c; };
let onb = null; unutulacak(() => (onb = null));
export function nkMalzeme(cep) {
  if (onb) return onb; const { ortak: { Y, tek }, M } = mezMalzeme(cep, { kufeki: ["#cbc5b8", "#c4bdaf", "#d0cabd", "#beb7a8", "#c8c1b2"], derz: "#a39b8c", sira: 10 }), pur = (m, uv, g = 0.35) => isle(Y(m), "puruzlu", { uv, guc: g, kabart: 0.5, doy: 0.06 });
  return (onb = { ...M, nkPetek: Y({ map: doku(petek()), roughness: 0.8 }), nkLeke: Y({ map: doku(lekeT()), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, roughness: 0.96 }), nkFriz: pur({ map: doku(friz()), roughness: 0.93 }, [2, 2]), nkSacak: Y({ map: doku(sacak()), roughness: 0.85 }), nkKaldirim: pur({ map: doku(kaldirim()), roughness: 0.95 }, [2, 2]), nkDoseme: pur({ map: doku(doseme()), roughness: 0.97 }, [2, 2], 0.4),
    nkBres: pur({ map: doku(bres("#ab9487", ["#9a8074", "#b9a79b", "#c6b8ad", "#8f766b"], 5)), roughness: 0.8 }, [2, 2]), nkKirmizi: pur({ map: doku(cz(256, 256, "#9a5a49", (x, w, h) => leke(x, w, h, 7, 0.3))), roughness: 0.9 }, [2, 2]), nkDograma: Y({ color: "#4a281a", roughness: 0.55 }), nkCam: Y({ color: "#1c2429", roughness: 0.12, metalness: 0.3 }), nkYesil: Y({ color: "#1f4a38", roughness: 0.8 }), nkSiyah: Y({ color: "#1c1e20", roughness: 0.6, metalness: 0.2 }) });
}
