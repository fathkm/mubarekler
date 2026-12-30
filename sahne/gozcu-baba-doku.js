// Gözcü Baba Türbesi'nin kaplamaları (tamamı çizim): küfeki, mermer, yeşil demir, kapıdaki ad levhası.
import { rasgele, tuval } from "./dokular.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { duzT } from "./vezir-ortak.js";
import { eskit } from "./bursa-ortak.js";
import { genelM, tasMB, tekD } from "./bulut-b-ortak.js";

const isik = (L, k = [0.92, 0.88, 0.8]) => L.map((c) => c.map((v, i) => v * k[i]));
export const R = {
  tas: isik(T_(["#a89f8f", "#9b9283", "#b3aa99", "#8f8778", "#a59680"])), derz: isik([renk("#7d766a")])[0], dis: isik(T_(["#c2b096", "#b3a188", "#cdbca2", "#a8967e", "#bda98f"])), mermer: isik(T_(["#d3cec4", "#c6c1b7", "#d8d3c8"]), [0.92, 0.9, 0.86]), gri: isik(T_(["#a9adb3", "#9ea2a9", "#b6b9bd"]), [0.8, 0.77, 0.72]), sutun: isik(T_(["#d2c9b9", "#c6bcab", "#cfc6b8"]), [0.95, 0.91, 0.83]),
  yesil: renk("#1c7a55"), yol: renk("#3f4a4c").map((v) => v * 1.4), kapi: isik([renk("#b8aea6")])[0], toprak: renk("#6b5540"), yaprak: T_(["#c9a03e", "#a8742c", "#8a5a2a", "#d8bb58"]), ot: T_(["#4a7a33", "#5b8a3c", "#38602a"]), koyuOt: T_(["#3a6636", "#2f5630", "#4a7a42"]), cim: renk("#4c5f30"), govde: renk("#7a6656"), beton: isik([renk("#a59f94")])[0], cakil: T_(["#a89f8e", "#857c6c", "#b8b09f"])
};
const adT = () => { const w = 1024, h = 160, [c, x] = tuval(w, h); x.fillStyle = "#d9d4d4"; x.fillRect(0, 0, w, h); x.strokeStyle = "#3a2c34"; x.lineWidth = 7; x.strokeRect(10, 10, w - 20, h - 20); x.fillStyle = "#1d1620"; x.textAlign = "center"; x.textBaseline = "middle"; let p = 110; do { x.font = `700 ${p}px "Liberation Sans", Arial, Helvetica, sans-serif`; p -= 2; } while (x.measureText("GÖZCÜ BABA TÜRBESİ").width > w - 80); x.fillText("GÖZCÜ BABA TÜRBESİ", w / 2, h / 2 + 5); eskit(c, x, 3207, 0.06); return c; };
const yerT = () => { const n = 512, [c, x] = tuval(n), r = rasgele(3221); x.fillStyle = "#ecebe8"; x.fillRect(0, 0, n, n); for (let i = 0; i < 12000; i++) { x.fillStyle = r() < 0.5 ? "rgba(40,40,44,.16)" : "rgba(255,255,255,.14)"; x.fillRect(r() * n, r() * n, 2, 2); } eskit(c, x, 3223, 0.2); return c; };
export const gzMalzeme = (cep) => genelM("gz", cep, 3201, (Y) => ({ gzDuzM: Mt({ map: duzT(), roughness: 0.55 }), gzYer: tasMB(Y(yerT())), gzAd: tekD(adT()) }), { goz: 1.5, iz: 1.6, nem: 1.5 });
