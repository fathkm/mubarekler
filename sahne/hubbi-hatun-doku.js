// Hubbî Hatun Türbesi (Eyüpsultan): renkler ve kaplamalar (tamamı çizim). Dayanak: Commons'taki serbest lisanslı fotoğraflar.
import { T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { levhaM } from "./cimcime-ortak.js";
import { gecmeT } from "./pasa-ortak.js";
import { sekizMalzeme } from "./sekiz-ortak.js";

export const R = {
  tas: T_(["#e2d5bf", "#dccfb8", "#e6dbc6", "#d6c8b0", "#e0d2bb", "#e8decb"]), harc: renk("#b1a694"), silme: renk("#d1c6b3"), petek: renk("#e9e4d8"), pembe: renk("#a66a5c"), pembeK: renk("#8f5548"), kursun: renk("#a9adb2"), kursunK: renk("#55585c"), alem: renk("#9a9b9a"), demir: renk("#2a2826"),
  duvar: T_(["#b9b2a5", "#aea799", "#c1baad"]), har: T_(["#a9a397", "#b3ada1", "#9f998d"]), mezar: T_(["#cbc7be", "#bfbab0", "#d3cfc7", "#b2ada3"]), kapi: renk("#ffffff"), kapiK: renk("#4a2215"), pirinc: renk("#6b5a3e"), govde: T_(["#4a413b", "#3f3732", "#544a43"]), kesik: renk("#b99f74"),
  ot: T_(["#6a8a3e", "#7c9a4a", "#54732f"]), simsir: T_(["#4a6f34", "#59803e", "#3c5c2b", "#6b8f49"]), kizil: T_(["#8f2f2a", "#a33c33", "#6b2a25", "#5d4a30", "#4d5a2c"]), sari: T_(["#c3cf4c", "#d2d866", "#a9b83e"]), dal: renk("#8c7b66"), gul: T_(["#7f7a4a", "#8f6a4a", "#a3654c", "#68713c"]), toprak: renk("#6d5d4e"),
  ev: renk("#9c887b"), evK: renk("#ece7da"), ev2: renk("#74544a"), ev2K: renk("#e2ddd4"), ev3: renk("#bdb3a2"), kiremit: T_(["#a2604a", "#b06e55", "#935440", "#b97c62"]), bank: renk("#6b3a2e"), siyah: renk("#2a2b2d"), yer: T_(["#b9b3aa", "#aea89f", "#c3bdb4"]), bordur: renk("#a8a39a")
};
export const hhMalzeme = (cep) => sekizMalzeme("hh", cep, 1590, { guc: 0.95, mermer: "#f0eee9", damar: 0.8 }, () => ({ hhKapi: levhaM(gecmeT(512, 1024, 1591, "#3a1a10", [138, 68, 42]), cep, { roughness: 0.62 }) }));
