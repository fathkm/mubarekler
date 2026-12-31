// İskender Baba Tekkesi haziresinin kaplamaları (tamamı çizim). Taşların yazısı okunamadığı için yazı yoktur.
import { rasgele, tuval } from "./dokular.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { duzT } from "./vezir-ortak.js";
import { eskit } from "./bursa-ortak.js";
import { genelM, tasMB } from "./bulut-b-ortak.js";

const isik = (L, k = [1.12, 1.1, 1.06]) => L.map((c) => c.map((v, i) => v * k[i])), bir = (h) => isik([renk(h)])[0];
export const R = {
  duvar: isik(T_(["#c3bdac", "#b6ae9c", "#cdc7b8", "#aea693", "#bcb4a4"])), derz: bir("#a59d8c"), harpusta: isik(T_(["#a5a197", "#9a968b", "#b0aca2"])), tas: isik(T_(["#a9a7a4", "#9d9b99", "#b3b1ad"])), acik: bir("#bdbcb9"), koyu: bir("#827f7a"), eski: bir("#9c968a"), altin: renk("#b8893c"),
  lambri: bir("#cbc9c3"), beyaz: bir("#dad9d4"), kirmizi: bir("#9c4852"), sacak: bir("#c9d0d2"), alti: bir("#a7adb0"), demir: renk("#191b1e"), cam: renk("#5b6468"), yol: bir("#83847f"), pembe: bir("#a08c88"), toprak: bir("#7a6d58"), kiremit: T_(["#7d5145", "#8c5c4d", "#6e473c"]),
  ot: T_(["#4a8a34", "#5a9d3f", "#3c742c", "#69ab4a"]), cali: T_(["#3f5e3a", "#4b6c43", "#34502f"]), yaprak: T_(["#c9b84c", "#d8c95f", "#cfc06a", "#b99a62", "#a8825c"]), cicek: T_(["#d8638c", "#e08a4c", "#c2346a"])
};
const lambriT = () => { const n = 1024, [c, x] = tuval(n), r = rasgele(3901), m = n / 8; x.fillStyle = "#f3f4f4"; x.fillRect(0, 0, n, n); for (let j = 0; j < 8; j++) { x.fillStyle = `rgba(120,130,138,${0.03 + r() * 0.05})`; x.fillRect(0, j * m, n, m); x.fillStyle = "rgba(40,48,54,.62)"; x.fillRect(0, j * m, n, 7); x.fillStyle = "rgba(90,100,108,.3)"; x.fillRect(0, j * m + 7, n, 6); } return c; };
const mezarT = () => { const n = 1024, [c, x] = tuval(n), r = rasgele(3911); x.fillStyle = "#e8e7e4"; x.fillRect(0, 0, n, n); for (let i = 0; i < 40000; i++) { x.fillStyle = r() < 0.55 ? `rgba(66,64,62,${0.07 + r() * 0.17})` : "rgba(255,254,250,.24)"; const q = 1 + r() * 2.6; x.fillRect(r() * n, r() * n, q, q); } for (let i = 0; i < 46; i++) { const X = r() * n, Y = r() * n, q = 40 + r() * 120, g = x.createRadialGradient(X, Y, 0, X, Y, q); g.addColorStop(0, "rgba(84,78,70,.2)"); g.addColorStop(1, "rgba(84,78,70,0)"); x.fillStyle = g; x.fillRect(X - q, Y - q, 2 * q, 2 * q); } eskit(c, x, 3913, 0.2); return c; };
const yolT = () => { const n = 1024, [c, x] = tuval(n), r = rasgele(3921); x.fillStyle = "#e9e9e6"; x.fillRect(0, 0, n, n); for (let i = 0; i < 40000; i++) { x.fillStyle = r() < 0.55 ? "rgba(44,50,46,.2)" : "rgba(255,255,255,.18)"; x.fillRect(r() * n, r() * n, 2, 2); } eskit(c, x, 3923, 0.3); return c; };
export const ibMalzeme = (cep) => genelM("ib", cep, 3931, (Y) => ({ ibDuzM: Mt({ map: duzT(), roughness: 0.6 }), ibLambri: tasMB(Y(lambriT()), { roughness: 0.6 }), ibMezar: tasMB(Y(mezarT())), ibYol: tasMB(Y(yolT())), ibYaprak: Mt({ roughness: 0.85 }) }), { goz: 1.3, iz: 1.5, nem: 1.6 });
