// Cafer Paşa Tekkesi'ndeki türbe duvarlarının kaplamaları (tamamı çizim): yıpranmış küfeki, moloz iç yüz, kaldırım, konağın ahşap kaplaması.
import { rasgele, tuval } from "./dokular.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { duzT } from "./vezir-ortak.js";
import { eskit } from "./bursa-ortak.js";
import { genelM, kabartM, tasMB } from "./bulut-b-ortak.js";
import { siraMoloz } from "./sahabe-ortak.js";

const isik = (L, k = [1.1, 1.08, 1.04]) => L.map((c) => c.map((v, i) => v * k[i]));
export const R = {
  tas: isik(T_(["#d8d0c0", "#cbc3b2", "#e2dbcc", "#bdb5a5", "#d2c6b0", "#c6c0b4"])), derz: isik([renk("#a59d8e")])[0], silme: isik([renk("#b9b1a2")])[0], mermer: isik(T_(["#dedad0", "#d2cdc1"])), kizil: T_(["#a4553e", "#b0634a", "#8c4634"]), harc: isik([renk("#cdc0ae")])[0], kaba: isik(T_(["#c7b697", "#b8a788", "#d3c4a6", "#a89a7e"])), siva: isik([renk("#cbbda3")])[0],
  demir: renk("#1c1d20"), altin: renk("#c59a34"), yer: isik(T_(["#c9c9ca", "#c0c0c2", "#d2d1d0"]), [1.5, 1.5, 1.5]), beton: renk("#a7a6a2"), toprak: renk("#5a4c3a"), ot: T_(["#46702f", "#578238", "#365825"]), konak: renk("#e2a48c").map((v, i) => v * [1.15, 1.1, 1.05][i]), beyaz: renk("#f0ece4"), kiremit: renk("#9a5a44"), cam: renk("#5f6f7c"), sac: renk("#7a3f30"), mezar: T_(["#c9c5bb", "#b5b1a6", "#d6d2c8"])
};
const ahsapT = () => { const n = 512, [c, x] = tuval(n), r = rasgele(3111), S = 16, h = n / S; x.fillStyle = "#f4f1ee"; x.fillRect(0, 0, n, n); for (let j = 0; j < S; j++) { const g = x.createLinearGradient(0, j * h, 0, (j + 1) * h); g.addColorStop(0, "rgba(255,255,255,.35)"); g.addColorStop(0.8, "rgba(150,120,110,.08)"); g.addColorStop(0.92, "rgba(70,40,34,.55)"); g.addColorStop(1, "rgba(70,40,34,.2)"); x.fillStyle = g; x.fillRect(0, j * h, n, h); const X = r() * n; x.fillStyle = "rgba(80,50,40,.25)"; x.fillRect(X, j * h, 1.5, h); } eskit(c, x, 3113, 0.08); return c; };
const yerT = () => { const n = 512, [c, x] = tuval(n), r = rasgele(3121); x.fillStyle = "#e9e8e6"; x.fillRect(0, 0, n, n); for (let i = 0; i < 9000; i++) { x.fillStyle = r() < 0.5 ? "rgba(70,70,74,.14)" : "rgba(255,255,255,.16)"; x.fillRect(r() * n, r() * n, 2, 2); } eskit(c, x, 3123, 0.2); return c; };
export const cfMalzeme = (cep) => genelM("cf", cep, 3101, (Y) => ({ cfDuzM: Mt({ map: duzT(), roughness: 0.7 }), cfYer: tasMB(Y(yerT())), cfKonak: tasMB(Y(ahsapT()), { roughness: 0.7 }), cfMoloz: kabartM(siraMoloz(3131, T_ ? ["#b7a68c", "#a8967c", "#c4b59b", "#9a6a55", "#8f8069"] : [], "#a89a86", { sira: 18, w0: 0.14, w1: 0.4 }), cep) }), { goz: 1.4, iz: 1.7, nem: 1.4 });
