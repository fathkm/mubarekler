// Lohusa Sultan Türbesi'nin malzemeleri: tel kafes ve küçük kitabe (tamamı çizim).
import { doku, rasgele, tuval } from "./dokular.js";
import { unutulacak } from "./foto.js";
import { yaz, eskit } from "./bursa-ortak.js";
import { Mt, tek } from "./bursevi-hayrani-doku.js";
import { idMalzeme } from "./istanbul-dort-ortak.js";
import { liken } from "./molla-lutfi-doku.js";
import { isle } from "./foto.js";

// Genişletilmiş sac kafes: baklava gözlü
const tel = () => { const n = 256, [c, x] = tuval(n); x.fillStyle = "#3a564f"; x.fillRect(0, 0, n, n); x.fillStyle = "#141e1c"; const a = n / 8, b = n / 16; for (let j = 0; j <= 32; j++) for (let i = -1; i <= 8; i++) { const X = (i + (j % 2 ? 0.5 : 0)) * a + a / 2, Y = (j * b) / 2 * 1; if (j % 1) continue; x.beginPath(); x.moveTo(X - a * 0.4, Y); x.lineTo(X, Y - b * 0.4); x.lineTo(X + a * 0.4, Y); x.lineTo(X, Y + b * 0.4); x.closePath(); x.fill(); } return c; };
// Kitabe: yalnız kesin seçilen sözler (Sâliha, Hatun, Fâtiha, sene 1067) yazıldı; ilk satırın başı ile ikinci satırın ortası kesin okunamadığından yıpranmış gösterildi
const kitabe = () => { const W = 512, H = 440, [c, x] = tuval(W, H), r = rasgele(1067); x.fillStyle = "#cfcdc4"; x.fillRect(0, 0, W, H); eskit(c, x, 1068, 0.25); for (let i = 0; i < 2600; i++) { x.fillStyle = r() < 0.55 ? `rgba(80,76,66,${0.1 + r() * 0.35})` : `rgba(250,249,244,${0.2 + r() * 0.4})`; const q = 0.6 + r() ** 5 * 3; x.beginPath(); x.ellipse(r() * W, r() * H, q * 1.3, q, r() * 3, 0, 7); x.fill(); } const K = "#5f5c53"; yaz(x, "صالحه", 170, 120, 210, 96, K); for (let i = 0; i < 260; i++) { const ust = i < 150; x.fillStyle = `rgba(96,92,82,${0.12 + r() * 0.25})`; x.beginPath(); x.ellipse(ust ? 290 + r() * 170 : 205 + r() * 105, (ust ? 90 : 205) + r() * (ust ? 70 : 55), 2 + r() * 12, 2 + r() * 5, r() * 3, 0, 7); x.fill(); } yaz(x, "خاتون", 400, 232, 130, 80, K); yaz(x, "فاتحه", 118, 232, 130, 80, K); yaz(x, "سنه", 256, 318, 170, 60, K); yaz(x, "١٠٦٧", 256, 382, 130, 58, K); return c; };

let onb = null; unutulacak(() => (onb = null));
export function lsMalzeme() { if (onb) return onb; return (onb = { ...idMalzeme(), idTas: isle(Mt({ map: doku(liken()), roughness: 0.96 }), "tas", { uv: [4, 4], guc: 0.42, kabart: 1.1, doy: 0.08 }), lsTel: Mt({ map: doku(tel()), roughness: 0.6 }), lsKitabe: tek(kitabe(), { roughness: 0.95 }) }); }
