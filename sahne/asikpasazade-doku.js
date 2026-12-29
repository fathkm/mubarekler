// Âşıkpaşazâde (Âşık Paşa Camii haziresi): renkler ve levhalar (tamamı çizim). Renkler Karakalem'in Commons'taki fotoğraflarından (CC BY-SA 4.0).
import { doku, rasgele, tuval } from "./dokular.js";
import { eskit } from "./bursa-ortak.js";
import { isle } from "./foto.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { soMalzeme } from "./surici-orgu.js";
import { tasYuz } from "./hazire-tas-ortak.js";
import { renk } from "./yapi.js";

export const R = {
  kufeki: T_(["#d3cdc1", "#cbc5b8", "#dad5ca", "#c6bfb1"]), harc: renk("#aca596"), sove: T_(["#c2bbac", "#b8b1a1", "#cbc5b7"]), duvar: T_(["#c2b89f", "#b8ad93", "#cbc2ab", "#aea38a", "#bdb297"]), duvarH: renk("#8e8571"), harpusta: renk("#87816f"), petek: renk("#dbd6cb"), tugla: T_(["#a9674f", "#9b5b46", "#b4745b"]), tuglaH: renk("#c4ab98"),
  istinat: T_(["#7d766a", "#6e675c", "#8b8476", "#625c52"]), istinatH: renk("#4e483f"), kapak: T_(["#a29c8f", "#938d80"]), plak: T_(["#b4b2ac", "#a5a39c", "#c0beb8", "#999790"]), derz: renk("#6d685e"), toprak: renk("#5a4637"), cakil: T_(["#d6d2ca", "#c6c2ba", "#e2dfd8", "#aba69d"]), gazel: T_(["#9a6a43", "#ab7d52", "#84573a", "#b99468"]),
  mermer: T_(["#d0d1d2", "#c4c6c8", "#d9d9d8"]), mermerK: renk("#a5a8ac"), eski: T_(["#a39d90", "#958f82", "#b0aa9d", "#878175"]), koyu: T_(["#79736a", "#6b655c"]), demir: renk("#24282b"), dograma: renk("#6d2f27"), kursun: renk("#8b9299"), kursunK: renk("#4a4e53"), minare: T_(["#cbc5b8", "#c1baab"]),
  apSari: renk("#e8dcc0"), apPembe: renk("#d99a88"), beyaz: renk("#efeeea"), servi: renk("#4a3b30"), ot: T_(["#6a8a42", "#5a7a38", "#7f9a52"]), yol: renk("#85868a")
};
const kaldirim = () => { const n = 512, [c, x] = tuval(n), r = rasgele(1484); x.fillStyle = "#6b665d"; x.fillRect(0, 0, n, n); const w = n / 8; for (let j = 0; j < 8; j++) for (let i = -1; i < 8; i++) { const k = 196 + r() * 44, X = (i + (j & 1) * 0.5) * w; x.fillStyle = `rgb(${k},${k - 2},${k - 6})`; for (const d of i < 0 ? [0, n] : [0]) x.fillRect(X + d + 2, j * w + 2, w - 4, w - 4); } eskit(c, x, 9, 0.2); return c; };
export const aqMalzeme = (cep) => soMalzeme("aq", cep, 1484, (Y) => ({ ...tasYuz("aq", cep), aqYol: isle(Mt({ map: doku(Y(kaldirim()), { tam: true }), roughness: 0.95 }), "puruzlu", { uv: [4, 4], guc: 0.3, kabart: 0.5, doy: 0.04 }) }));
