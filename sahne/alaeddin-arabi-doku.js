// Alâeddin Arabî kabrinin kaplamaları (tamamı çizim).
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { duzT } from "./vezir-ortak.js";
import { genelM } from "./bulut-b-ortak.js";

const isik = (L, k = [1.22, 1.19, 1.14]) => L.map((c) => c.map((v, i) => Math.min(1.05, v * k[i])));
export const R = {
  tas: isik(T_(["#e6e2d8", "#ddd8cc", "#ebe8e0", "#d8d3c7", "#e2ddd1"])), eski: isik(T_(["#a9a295", "#9a9386", "#b5aea1"])), derz: renk("#b9b3a6"), siva: isik([renk("#cdb9a3")])[0], kursun: renk("#5d656c"), demir: isik([renk("#dcdcd8")])[0], toprak: isik([renk("#a48d73")])[0], beton: isik([renk("#b4aea4")])[0], doseme: isik([renk("#b3aea5")])[0], koyu: renk("#1a1d1e"), mermer: isik([renk("#dadbd6")])[0],
  yaprak: T_(["#4f8a2f", "#5f9c3a", "#417727", "#74ad48"]), ot: T_(["#4a6f34", "#5b8040", "#3b5d2a"]), dal: renk("#5b4a3b")
};
export const aaMalzeme = (cep) => genelM("aa", cep, 5111, () => ({ aaDuzM: Mt({ map: duzT(), roughness: 0.6 }), aaYaprak: Mt({ roughness: 0.7 }) }), { goz: 1.7, iz: 1.1, nem: 1.6 });
