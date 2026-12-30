// Mehmed Nasûhî Türbesi: renkler ve levha (tamamı çizim). Renkler Ali Osman Dilekoğlu'nun (CC BY-SA 4.0) ve Commons'taki öteki cephe fotoğrafından.
import { doku, rasgele, tuval } from "./dokular.js";
import { levhaM } from "./cimcime-ortak.js";
import { isle } from "./foto.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { soMalzeme } from "./surici-orgu.js";
import { tasYuz } from "./hazire-tas-ortak.js";
import { renk } from "./yapi.js";

export const R = {
  siva: renk("#e4e0d4"), sivaB: renk("#ddd3c0"), pembe: renk("#d3b0a1"), pembeK: renk("#b5968b"), tas: T_(["#625d57", "#6d675f", "#58534d", "#76706a", "#5e4a3e", "#6b5344", "#85807a", "#4b4643", "#8b867e"]), harc: renk("#b88f6c"), tugla: T_(["#6a3a31", "#754238", "#5d332b", "#7f493e"]), tuglaK: renk("#55342d"),
  sahide: T_(["#c4bdad", "#b6af9f", "#cfc8b8", "#a9a293"]), sari: renk("#b3a184"), koyu: T_(["#77736a", "#6a665f"]), oluk: renk("#303132"), boru: renk("#a19f96"), yesil: renk("#26332d"), demir: renk("#2a211d"), minare: renk("#dcdad4"), minareK: renk("#a9a294"), kulah: renk("#8a8371"), kiremit: T_(["#6f4a3d", "#7c5546", "#624136", "#875f4f"]),
  parke: renk("#8b7d78"), sarilik: renk("#d9b566"), mermer: renk("#c9c6bd"), ot: T_(["#5f7a3a", "#72843f", "#4f6a33"]), toprak: renk("#6b5f4b"), ahsap: renk("#6a3a2a")
};
// Yeşil kitâbe levhası: yazısı fotoğrafta tam okunmuyor, iki satır kıvrık dal kondu
const levha = () => { const [c, x] = tuval(512, 224), r = rasgele(1718); x.fillStyle = "#2f7d5b"; x.fillRect(0, 0, 512, 224); for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(${r() < 0.5 ? "10,40,28" : "190,230,200"},.05)`; x.fillRect(r() * 512, r() * 224, 60, 20); } x.strokeStyle = x.fillStyle = "#8fc49a"; x.lineWidth = 4; x.strokeRect(10, 10, 492, 204); x.fillRect(14, 110, 484, 4); for (const y0 of [62, 162]) { x.lineWidth = 3; x.beginPath(); for (let i = 0; i <= 90; i++) x.lineTo(36 + i * 4.9, y0 + Math.sin((i / 90) * Math.PI * 9) * 16); x.stroke(); for (let i = 0; i < 18; i++) { x.beginPath(); x.ellipse(48 + i * 24.5, y0 + (i % 2 ? 1 : -1) * 13, 9, 4.5, (i % 2 ? 1 : -1) * 0.6, 0, 7); x.fill(); } } return c; };
const parke = () => { const n = 512, [c, x] = tuval(n), r = rasgele(1688); x.fillStyle = "#77706c"; x.fillRect(0, 0, n, n); const w = n / 8, h = n / 16; for (let j = 0; j < 16; j++) for (let i = -1; i < 8; i++) { const k = 205 + r() * 44, X = (i + (j & 1) * 0.5) * w; x.fillStyle = `rgb(${k},${k - 6},${k - 10})`; x.fillRect(X + 1.5, j * h + 1.5, w - 3, h - 3); if (i < 0) x.fillRect(X + n + 1.5, j * h + 1.5, w - 3, h - 3); } return c; };
export const nsMalzeme = (cep) => soMalzeme("ns", cep, 1718, (Y) => ({ ...tasYuz("ns", cep), nsLevha: levhaM(levha(), cep, { roughness: 0.6 }), nsParke: isle(Mt({ map: doku(Y(parke()), { tam: true }), roughness: 0.95 }), "puruzlu", { uv: [4, 4], guc: 0.3, kabart: 0.5, doy: 0.04 }) }));
