// Atik Ali Paşa Camii haziresinin kaplamaları: soluk gri kesme taş, kurşun, taş kafes, koyu demir.
import { doku, rasgele, tuval } from "./dokular.js";
import { isle } from "./foto.js";
import { eskit } from "./bursa-ortak.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { bcMalzeme } from "./bulut-c-ortak.js";
import { duvarT } from "./dort-turbe-ortak.js";
import { petekT } from "./bulut-k-ortak.js";
import { tasYuz } from "./hazire-tas-ortak.js";

// Renkler fotoğraftan ölçüldü (güneş alan taş #ada9a3, minare #c5c3be, kurşun #abaaa9, türbe kubbesi #78736b)
export const R = {
  duvar: renk("#dedad3"), silme: renk("#8f8b85"), uc: renk("#3f4043"), minare: renk("#e6e3dd"), tas: T_(["#d9d5cd", "#cfcbc2", "#e3dfd7", "#c6c1b8", "#d4cfc4"]), harc: renk("#a29d94"), hazire: T_(["#d2cdc4", "#c7c2b8", "#ddd8cf", "#bfb9ae"]),
  kursun: renk("#b9b8b6"), panel: renk("#6d6f74"), yesilK: renk("#8f897b"), kulah: renk("#8d9095"), beyaz: renk("#f2f1ec"), demir: renk("#23262a"), altin: renk("#d9ab3f"), firuze: renk("#7fb3ab"), gri: renk("#8e9096"), siva: renk("#d8d2c6"), icK: renk("#5d5850"),
  mezar: T_(["#d6d3ca", "#c9c5bb", "#dedbd3"]), kabuk: renk("#7b7063"), ot: T_(["#6d8a42", "#83994f", "#5b7537", "#98a05c"]), cit: T_(["#2f4a2b", "#3c5a34", "#284024", "#4a6a3e"]), bank: T_(["#8a5236", "#96603f", "#7c472e"])
};
const cimenT = () => { const n = 512, [c, x] = tuval(n), r = rasgele(1511); x.fillStyle = "#7c8a55"; x.fillRect(0, 0, n, n); for (let i = 0; i < 15000; i++) { const a = r() * 6.3, l = 2 + r() * 7, X = r() * n, Y = r() * n; x.strokeStyle = ["rgba(66,86,40,.5)", "rgba(150,164,96,.45)", "rgba(112,96,66,.4)", "rgba(94,118,58,.5)"][(r() * 4) | 0]; x.lineWidth = 1; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + Math.cos(a) * l, Y + Math.sin(a) * l); x.stroke(); } eskit(c, x, 1512, 0.2); return c; };
export const aaMalzeme = (cep) => bcMalzeme("aa", cep, 1509, { tasZemin: "#efece5", ek: (Y) => { const D = (c, g, uv = [4, 4]) => isle(Mt({ map: doku(Y(c), { tam: true }), roughness: 0.94 }), "puruzlu", { uv, guc: g, kabart: 0.9, doy: 0.03 }); return {
  ...tasYuz("aa", cep), aaDuvar: D(duvarT(1513, ["#e9e6df", "#dfdbd3", "#f0ede7", "#d5d0c7", "#e4e0d6"], "#aaa59b", { sira: 9, en: [150, 330], leke: 0.36, akinti: 46 }), 0.4), aaOtluk: D(cimenT(), 0.3, [3, 3]),
  aaPetek: Mt({ map: doku(petekT("#f4f3ee", { n: 6, k: 33 }), { tam: true }), transparent: false, alphaTest: 0.45, roughness: 0.9 })
}; } });
