// Gözcü Baba Türbesi'nin kaplamaları (tamamı çizim): küfeki, mermer, yeşil demir, kapıdaki ad levhası.
import { rasgele, tuval } from "./dokular.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { duzT } from "./vezir-ortak.js";
import { eskit } from "./bursa-ortak.js";
import { genelM, tasMB, tekD } from "./bulut-b-ortak.js";
import { kufekiE } from "./bulut-d-kufeki.js";
import { doku } from "./dokular.js";
import { isle } from "./foto.js";
import { iz } from "./gozcu-baba-iz.js";

const isik = (L, k = [0.92, 0.88, 0.8]) => L.map((c) => c.map((v, i) => v * k[i]));
export const R = {
  tas: isik(T_(["#988d7e", "#8a8072", "#a1978a", "#7d7468", "#94866f"])), derz: isik([renk("#5c554b")])[0], dis: isik(T_(["#c2b096", "#b3a188", "#cdbca2", "#a8967e", "#bda98f"])), mermer: isik(T_(["#d3cec4", "#c6c1b7", "#d8d3c8"]), [0.92, 0.9, 0.86]), gri: isik(T_(["#a9adb3", "#9ea2a9", "#b6b9bd"]), [0.8, 0.77, 0.72]), sutun: isik(T_(["#d2c9b9", "#c6bcab", "#cfc6b8"]), [0.95, 0.91, 0.83]),
  yesil: renk("#1c7a55"), yol: renk("#3f4a4c").map((v) => v * 1.4), kapi: isik([renk("#b8aea6")])[0], toprak: renk("#4e4032"), yaprak: T_(["#c9a03e", "#a8742c", "#8a5a2a", "#d8bb58"]), ot: T_(["#4a7a33", "#5b8a3c", "#38602a"]), koyuOt: T_(["#2f5230", "#28462a", "#456b38"]), lev: T_(["#a2978a", "#a19891"]), kaide: renk("#8f8482"), cim: renk("#3c4c27"), govde: renk("#7a6656"), beton: isik([renk("#a59f94")])[0], cakil: T_(["#978d7c", "#756c5d", "#a89f8d"])
};
const adT = () => { const w = 1024, h = 160, [c, x] = tuval(w, h); x.fillStyle = "#d9d4d4"; x.fillRect(0, 0, w, h); x.strokeStyle = "#3a2c34"; x.lineWidth = 7; x.strokeRect(10, 10, w - 20, h - 20); x.fillStyle = "#1d1620"; x.textAlign = "center"; x.textBaseline = "middle"; let p = 110; do { x.font = `700 ${p}px "Liberation Sans", Arial, Helvetica, sans-serif`; p -= 2; } while (x.measureText("GÖZCÜ BABA TÜRBESİ").width > w - 80); x.fillText("GÖZCÜ BABA TÜRBESİ", w / 2, h / 2 + 5); eskit(c, x, 3207, 0.06); return c; };
// Taş yüzlerinin izi: önce ışık tarafı, üstüne gölge tarafı. [x, y, en, boy] / 1024
export const YUZ = { sol: [0, 0, 340, 1020], orta: [342, 0, 340, 860], sag: [684, 0, 340, 860], lev1: [342, 864, 224, 160], lev2: [570, 864, 224, 160] };
const yuzT = () => { const n = 2048, [c, x] = tuval(n); x.clearRect(0, 0, n, n); for (const ad in YUZ) { const [X, Y, w, h] = YUZ[ad].map((v) => v * 2), l = ad[0] === "l"; iz(x, ad, X + 3, Y + 3, w, h, ["rgba(255,250,240,.55)"]); iz(x, ad, X, Y, w, h, [l ? "rgba(58,48,40,.62)" : "rgba(48,36,30,.85)"]); } return c; };
const yerT = () => { const n = 512, [c, x] = tuval(n), r = rasgele(3221); x.fillStyle = "#ecebe8"; x.fillRect(0, 0, n, n); for (let i = 0; i < 12000; i++) { x.fillStyle = r() < 0.5 ? "rgba(40,40,44,.16)" : "rgba(255,255,255,.14)"; x.fillRect(r() * n, r() * n, 2, 2); } eskit(c, x, 3223, 0.2); return c; };
export const gzMalzeme = (cep) => genelM("gz", cep, 3201, (Y) => ({ gzTas: isle(Mt({ map: doku(Y(kufekiE(3251, { zemin: "#e6e2da", goz: 0.45, liken: 1.1, catlak: 0.6, bant: 0.7 })), { tam: true }), roughness: 0.97 }), "puruzlu", { uv: [5, 5], guc: 0.6, kabart: 1.3, doy: 0.02 }), gzYuz: tekD(yuzT(), { transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), gzDuzM: Mt({ map: duzT(), roughness: 0.55 }), gzYer: tasMB(Y(yerT())), gzAd: tekD(adT()) }), { goz: 1.5, iz: 1.6, nem: 1.5 });
