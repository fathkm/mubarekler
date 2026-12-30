// Kefçe Dede Türbesi ve Ahmediye haziresinin kaplamaları (tamamı çizim): pembemsi küfeki, damarlı mermer, yosunlu mezar taşı, yeşil panolu kaldırım.
import { doku, rasgele, tuval } from "./dokular.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { isle } from "./foto.js";
import { soMalzeme } from "./surici-orgu.js";
import { duzT } from "./vezir-ortak.js";
import { izB, izM, kufekiB, mermerB, mermerMB, tasMB } from "./bulut-b-ortak.js";

export const R = {
  tas: T_(["#c9b49a", "#c1ab91", "#cfbba2", "#bda78e"]), derz: renk("#a3917b"), kemer: T_(["#c7b299", "#bfa98f", "#cdb8a0"]), silme: renk("#c6b299"), sutun: renk("#b9ac98"), bas: renk("#b3a692"), siva: renk("#cfc3b0"), bilezik: renk("#3c3a37"), kursun: renk("#54565b"), kursunU: renk("#747b86"), alem: renk("#cfcac0"),
  duvar: T_(["#b5ad9f", "#a9a193", "#c0b8aa", "#9d9587"]), harpusta: T_(["#87827a", "#7a756d", "#948f86"]), kuf: T_(["#d2bd9d", "#c6b191", "#dac7a9", "#b9a586"]), mermer: T_(["#efe3cf", "#e4d8c4", "#f3e8d5"]), demir: renk("#34383a"),
  mezar: T_(["#cabfad", "#bcb19f", "#d3c9b8", "#aea391"]), koyuTas: T_(["#827c72", "#767067", "#8e887d"]), toprak: renk("#574c3c"), ot: T_(["#5d8a35", "#6d9a3f", "#4c7530"]), otK: T_(["#3f6328", "#35551f"]), yol: T_(["#b4aca0", "#a8a094"]), yesil: renk("#5c7466")
};
// Kaldırım (2,4 m kare): açık taş şeritlerin çevirdiği koyu yeşil panolar
const kaldT = () => { const n = 1024, [c, x] = tuval(n), r = rasgele(2411); x.fillStyle = "#c3b6a2"; x.fillRect(0, 0, n, n); for (let j = 0; j < 2; j++) for (let i = 0; i < 1; i++) { const w = 60, X = w / 2, Y = j * (n / 2) + w / 2, W = n - w, H = n / 2 - w; x.fillStyle = j ? "#67654a" : "#6f6c52"; x.fillRect(X, Y, W, H); } for (let i = 0; i < 26000; i++) { x.fillStyle = `rgba(${r() < 0.5 ? "30,32,24" : "225,222,205"},${r() * 0.12})`; x.fillRect(r() * n, r() * n, 2 + r() * 4, 2 + r() * 4); } x.strokeStyle = "rgba(60,54,44,.5)"; x.lineWidth = 2; for (let k = 0; k < 4; k++) { x.beginPath(); x.moveTo((k * n) / 4, 0); x.lineTo((k * n) / 4, 30); x.moveTo((k * n) / 4, n / 2 - 30); x.lineTo((k * n) / 4, n / 2 + 30); x.stroke(); } return c; };
export const kdMalzeme = (cep) => soMalzeme("kd", cep, 2401, (Y) => { const m = Y(mermerB(2403, { aci: 1.45, koyu: 0.12 })); return {
  kdKufeki: tasMB(Y(kufekiB(2405, 0.8)), {}, { guc: 0.45, kabart: 1.0 }), kdMermer: mermerMB(m), kdMezar: tasMB(Y(kufekiB(2407, 0.45)), {}, { guc: 0.45, kabart: 1.0 }), kdSivaA: isle(Mt({ map: duzT(), roughness: 0.95 }), "puruzlu", { uv: [3, 3], guc: 0.2, kabart: 0.3, doy: 0.05 }),
  kdKald: Mt({ map: doku(kaldT(), { tam: true }), roughness: 0.93 }), kdToprakA: isle(Mt({ map: duzT(), roughness: 1 }), "puruzlu", { uv: [1.2, 1.2], guc: 0.9, kabart: 1.6, doy: 0.1 }),
  kdIz: izM(izB(0, 2413, "30,28,25", 1.5)), kdNem: izM(izB(1, 2415, "36,34,28", 1.4)), kdYosun: izM(izB(1, 2417, "70,80,42", 1.3)), kdKir: izM(izB(1, 2419, "30,28,25", 2.2))
}; });
