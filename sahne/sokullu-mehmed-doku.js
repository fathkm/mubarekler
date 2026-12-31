// Sokullu Mehmed Paşa Türbesi kaplamaları. Renkler Karakalem'in iki fotoğrafından ölçüldü (Commons, CC BY-SA 4.0).
import * as THREE from "three";
import { doku, rasgele, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { gozenekDoku } from "./uc-kumbetler-orgu.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { T_ } from "./fatma-hanim-ortak.js";
import { dalga } from "./sahabe-ortak.js";
import { akinti, lekeM } from "./beylerbeyi-sinan-doku.js";

export const R = {
  tas: T_(["#e2d8c5", "#dfd4c0", "#e4dac8", "#e0d6c3", "#ddd2be", "#e3d8c4"]), sari: T_(["#dfd0b5", "#dccdb2"]), gri: T_(["#d9d1c2", "#d6cdbd"]), kaide: T_(["#a39a8b", "#968d7e", "#ada596"]), derz: T_(["#c9bda9"])[0], sebeke: T_(["#d6cfc2"])[0],
  duvar: T_(["#bcb4a7", "#b6ada0", "#c0b8ab", "#b1a89b", "#beb4a5"]), duvarD: T_(["#968d80"])[0], cati: T_(["#aba79e", "#a39f96", "#b2aea5"]), yosun: T_(["#6d6e5c"])[0], kirmizi: T_(["#a9786a", "#b08172", "#a27063"]), beyaz: T_(["#d3c8b8", "#cbbfae", "#dad0c1"]),
  kursun: T_(["#7a828c", "#747c86", "#808892", "#6f7780"]), demir: T_(["#1b1b1c"])[0], ahsap: T_(["#7a3426"])[0], levha: T_(["#5f675c"])[0], mermer: T_(["#d0ccc3", "#c6c2b9", "#dad6ce"]), kepenk: T_(["#8f8b86"])[0], tente: T_(["#6e2a2c"])[0], mezar: T_(["#c9c4ba", "#bbb5aa", "#d2cdc4"]), ot: T_(["#5a6e38", "#4c6030", "#6b7d42"])
};
// Caddenin gri dikdörtgen plak taşları (4 m, döşenir)
function plak(n = 1024) { const [c, x] = tuval(n), r = rasgele(1570), a = n / 5, b = n / 9; x.fillStyle = "#77746f"; x.fillRect(0, 0, n, n); for (let j = 0; j < 9; j++) for (let i = 0; i < 5; i++) { const v = 156 + r() * 14, X = (i + (j % 2) * 0.5) * a; for (const d of [0, -n]) { x.fillStyle = `rgb(${v + 1 | 0},${v - 1 | 0},${v - 5 | 0})`; x.fillRect(X + d + 2, j * b + 2, a - 4, b - 4); } } for (let i = 0; i < 5200; i++) { x.fillStyle = r() < 0.5 ? "rgba(70,66,60,.10)" : "rgba(236,232,224,.09)"; x.beginPath(); x.ellipse(r() * n, r() * n, 1 + r() * 9, 1 + r() * 4, r() * 3, 0, 7); x.fill(); } return c; }
// Alt pencere alınlığı: birbirini kesen halkalardan şebeke (2,1 m; döşenir)
function halka(n = 1024) { const [c, x] = tuval(n), L = n / 7, h = n / 8; x.clearRect(0, 0, n, n); for (const [w, s] of [[17, "#a59d90"], [12, "#ffffff"]]) { x.lineWidth = w; x.strokeStyle = s; for (let j = -1; j < 10; j++) for (let i = -1; i < 9; i++) { x.beginPath(); x.arc((i + (j % 2 ? 0.5 : 0)) * L, j * h, L * 0.62, 0, 7); x.stroke(); x.beginPath(); x.arc((i + (j % 2 ? 0.5 : 0)) * L, j * h, L * 0.27, 0, 7); x.stroke(); } } return c; }
// Kitabe: üç satır, dört bölme. Yazı fotoğraftan doğrulanamadığı için bölmelerin içi boş
function kitabe(w = 1024, h = 272) { const [c, x] = tuval(w, h), r = rasgele(1579), k = 14, sw = (w - 2 * k) / 4, sh = (h - 2 * k) / 3, al = "#c2b26a"; x.fillStyle = "#47603f"; x.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { x.fillStyle = r() < 0.5 ? "rgba(20,24,16,.16)" : "rgba(150,150,110,.10)"; x.fillRect(r() * w, r() * h, 1 + r() * 5, 1 + r() * 3); } x.strokeStyle = x.fillStyle = al; x.lineWidth = 7; x.strokeRect(6, 6, w - 12, h - 12); for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) { const X = k + i * sw + 5, Y = k + j * sh + 5, W = sw - 10, H = sh - 10; x.lineWidth = 2.5; const u = 26, m = Y + H / 2; x.beginPath(); x.moveTo(X + u, Y); x.lineTo(X + W - u, Y); x.quadraticCurveTo(X + W - u + 4, Y + 16, X + W, m); x.quadraticCurveTo(X + W - u + 4, Y + H - 16, X + W - u, Y + H); x.lineTo(X + u, Y + H); x.quadraticCurveTo(X + u - 4, Y + H - 16, X, m); x.quadraticCurveTo(X + u - 4, Y + 16, X + u, Y); x.stroke(); }
  for (let j = 1; j < 3; j++) for (let i = 1; i < 4; i++) { const X = k + i * sw, Y = k + j * sh; for (let q = 0; q < 6; q++) { const f = q * Math.PI / 3; x.beginPath(); x.ellipse(X + Math.cos(f) * 5, Y + Math.sin(f) * 5, 4.4, 2.3, f, 0, 7); x.fill(); } } return c; }
let onb = null; unutulacak(() => (onb = null));
export function smMalzeme(cep) {
  if (onb) return onb; const gz = gozenekDoku(), kc = (c) => { if (!cep) return c; const [y, x] = tuval(c.width >> 1, c.height >> 1); x.drawImage(c, 0, 0, y.width, y.height); return y; };
  return (onb = { smTas: isle(Mt({ map: gz }), "puruzlu", { uv: [4, 4], guc: 0.11, kabart: 0.35, doy: 0.02, dik: false }), smEski: isle(Mt({ map: gz, roughness: 1 }), "puruzlu", { uv: [1.8, 1.8], guc: 0.26, kabart: 1.0, doy: 0.04, dik: false }), smDemir: Mt({ roughness: 0.5, metalness: 0.35 }), smKara: Mt({ color: "#0d0d0e", roughness: 0.5 }), smKursun: Mt({ roughness: 0.68, metalness: 0.15 }), smAhsap: isle(Mt({ map: gz, roughness: 0.5 }), "ahsap", { uv: [2, 2], guc: 0.4, kabart: 0.2, doy: 0.08 }), smDuz: Mt({ roughness: 0.8 }), smYer: isle(Mt({ map: doku(kc(plak())), roughness: 0.93 }), "puruzlu", { uv: [4, 4], guc: 0.25, kabart: 0.3, doy: 0.03, dik: false }),
    smSebeke: new THREE.MeshStandardMaterial({ map: doku(kc(halka())), alphaTest: 0.45, vertexColors: true, side: THREE.DoubleSide, roughness: 0.9 }), smKitabe: Mt({ map: doku(kc(kitabe()), { tekrar: false }), roughness: 0.7 }), smLeke: lekeM(kc(akinti(1568, 256, 40))), idKabuk: Mt({ roughness: 1 }), idYaprak: Mt({ roughness: 0.9 }) });
}
