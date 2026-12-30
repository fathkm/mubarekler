// Cafer Paşa Tekkesi'ndeki türbe duvarlarının kaplamaları (tamamı çizim): yıpranmış küfeki, moloz iç yüz, kaldırım, konağın ahşap kaplaması.
import { rasgele, tuval } from "./dokular.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { duzT } from "./vezir-ortak.js";
import { eskit } from "./bursa-ortak.js";
import { genelM, kabartM, tasMB } from "./bulut-b-ortak.js";
import { siraMoloz } from "./sahabe-ortak.js";
import { kufekiE } from "./bulut-d-kufeki.js";
import { doku } from "./dokular.js";
import { isle } from "./foto.js";

const isik = (L, k = [1.1, 1.08, 1.04]) => L.map((c) => c.map((v, i) => v * k[i]));
export const R = {
  tas: isik(T_(["#d3cec4", "#c4bfb5", "#dedad1", "#b6b1a7", "#cdc6b9", "#c1bdb4"])), derz: isik([renk("#716a5e")])[0], silme: isik([renk("#8f8b83")])[0], mermer: isik(T_(["#c9c6be", "#bdb9b0"])), kizil: T_(["#97685a", "#a37664", "#85584b"]), harc: isik([renk("#cdc0ae")])[0], kaba: isik(T_(["#beb29c", "#aca18c", "#c9bea9", "#9d937f"])), siva: isik([renk("#c4bbaa")])[0],
  demir: renk("#1c1d20"), altin: renk("#c59a34"), yer: isik(T_(["#c9c9ca", "#c0c0c2", "#d2d1d0"]), [1.5, 1.5, 1.5]), beton: renk("#a7a6a2"), toprak: renk("#5a4c3a"), ot: T_(["#46702f", "#578238", "#365825"]), konak: renk("#e6b09a").map((v, i) => v * [1.2, 1.18, 1.16][i]), beyaz: renk("#f0ece4"), kiremit: renk("#9a5a44"), cam: renk("#5f6f7c"), sac: renk("#7a3f30"), mezar: T_(["#c9c5bb", "#b5b1a6", "#d6d2c8"])
};
const ahsapT = () => { const n = 512, [c, x] = tuval(n), r = rasgele(3111), S = 16, h = n / S; x.fillStyle = "#f4f1ee"; x.fillRect(0, 0, n, n); for (let j = 0; j < S; j++) { const g = x.createLinearGradient(0, j * h, 0, (j + 1) * h); g.addColorStop(0, "rgba(255,255,255,.35)"); g.addColorStop(0.8, "rgba(150,120,110,.08)"); g.addColorStop(0.92, "rgba(70,40,34,.55)"); g.addColorStop(1, "rgba(70,40,34,.2)"); x.fillStyle = g; x.fillRect(0, j * h, n, h); const X = r() * n; x.fillStyle = "rgba(80,50,40,.25)"; x.fillRect(X, j * h, 1.5, h); } eskit(c, x, 3113, 0.08); return c; };
const yerT = () => { const n = 512, [c, x] = tuval(n), r = rasgele(3121); x.fillStyle = "#e9e8e6"; x.fillRect(0, 0, n, n); for (let i = 0; i < 9000; i++) { x.fillStyle = r() < 0.5 ? "rgba(70,70,74,.14)" : "rgba(255,255,255,.16)"; x.fillRect(r() * n, r() * n, 2, 2); } eskit(c, x, 3123, 0.2); return c; };
export const cfMalzeme = (cep) => genelM("cf", cep, 3101, (Y) => ({ cfTas: isle(Mt({ map: doku(Y(kufekiE(3141, { zemin: "#ebe9e4", goz: 1.3, liken: 0.75, catlak: 2 })), { tam: true }), roughness: 0.96 }), "puruzlu", { uv: [4, 4], guc: 0.45, kabart: 0.9, doy: 0.02 }), cfKufeki: isle(Mt({ map: doku(Y(kufekiE(3143, { zemin: "#eceae5", goz: 0.9, liken: 0.6, catlak: 0.6 })), { tam: true }), roughness: 0.95 }), "puruzlu", { uv: [4, 4], guc: 0.4, kabart: 0.8, doy: 0.02 }), cfSivaA: isle(Mt({ map: doku(Y(kufekiE(3147, { zemin: "#eeece6", goz: 0.25, liken: 0.45, catlak: 0.5 })), { tam: true }), roughness: 0.96 }), "puruzlu", { uv: [5, 5], guc: 0.4, kabart: 0.7, doy: 0.02 }), cfDuzM: Mt({ map: duzT(), roughness: 0.7 }), cfYer: tasMB(Y(yerT())), cfKonak: tasMB(Y(ahsapT()), { roughness: 0.7 }), cfMoloz: kabartM(siraMoloz(3131, T_ ? ["#b7a68c", "#a8967c", "#c4b59b", "#9a6a55", "#8f8069"] : [], "#a89a86", { sira: 18, w0: 0.14, w1: 0.4 }), cep) }), { goz: 1.4, iz: 1.7, nem: 1.4 });
