// Ebû Saîd el-Hudrî makamının kaplamaları (tamamı çizim).
import * as THREE from "three";
import { tuval, doku } from "./dokular.js";
import { rasgele } from "./dokular.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { duzT } from "./vezir-ortak.js";
import { siraMoloz } from "./sahabe-ortak.js";
import { genelM, kabartM } from "./bulut-b-ortak.js";

const isik = (L, k = [1.3, 1.26, 1.2]) => L.map((c) => c.map((v, i) => Math.min(1.05, v * k[i])));
export const R = {
  tas: isik(T_(["#988b75", "#8c7f6b", "#a1947e", "#817564"])), koyuT: isik([renk("#5d5a45")])[0], mermer: [1.22, 1.02, 0.82], demir: renk("#23282c"), kafes: renk("#1b2026"), doseme: isik(T_(["#c6b8a3", "#b3ad93", "#cfbda8", "#a8a488", "#c8b5a3"])), kapak: isik([renk("#8d938a")])[0], hatil: isik([renk("#957970")])[0], pembe: isik([renk("#a18b82")])[0], sove: isik([renk("#b9ad9b")])[0],
  tugla: [1.28, 1.24, 1.18], kursun: renk("#76828b"), kiremit: renk("#a5654a"), camG: [0.3, 0.38, 0.46], cam: renk("#c9cfd0"), toprak: renk("#6d5f4e"), basamak: isik([renk("#a89d8c")])[0], kabuk: [1.1, 1.05, 1], yaprak: T_(["#c8a53a", "#a9a43c", "#d6b04a"]), ot: T_(["#5c6f3b", "#6d7d45", "#4b5d31"]), yok: renk("#141414")
};
// Ağaç kabuğu: uzun, çatlaklı, dikey şeritler
const kabukB = () => { const n = 512, r = rasgele(5231), [c, x] = tuval(n), [k, y] = tuval(n); x.fillStyle = "#6f6152"; x.fillRect(0, 0, n, n); y.fillStyle = "#8a8a8a"; y.fillRect(0, 0, n, n); for (let i = 0; i < 1500; i++) { const X = r() * n, Y = r() * n, h = 20 + r() * 70, w = 2 + r() * 6, a = r(), e = (r() - 0.5) * 12; for (const oy of [0, -n]) for (const ox of [0, -n]) { for (const [z, f] of [[x, a < 0.5 ? `rgba(38,30,24,${0.25 + r() * 0.35})` : `rgba(168,148,124,${0.2 + r() * 0.35})`], [y, a < 0.5 ? "rgba(20,20,20,.5)" : "rgba(235,235,235,.35)"]]) { z.strokeStyle = f; z.lineWidth = w; z.lineCap = "round"; z.beginPath(); z.moveTo(X + ox, Y + oy); z.quadraticCurveTo(X + ox + e, Y + oy + h / 2, X + ox, Y + oy + h); z.stroke(); } } } return [c, k]; };
export const seMalzeme = (cep) => genelM("se", cep, 5211, (Y) => ({ seDuzM: Mt({ map: duzT(), roughness: 0.6 }), seYaprak: Mt({ roughness: 0.75 }), seKabuk: kabartM(kabukB().map(Y), cep, {}, 7),
  seMoloz: kabartM(siraMoloz(5221, ["#b39a86", "#a98b78", "#bda694", "#a27f6d", "#b59480", "#9c8271", "#ab7f6b"], "#bfa08c", { sira: 25, w0: 0.12, w1: 0.46, bos: 0.02 }).map(Y), cep, {}, 11),
  seTugla: kabartM(siraMoloz(5223, ["#997466", "#a38072", "#8f6a5e", "#aa8b7d", "#9b796c"], "#b3a197", { sira: 40, w0: 0.24, w1: 0.38, bos: 0 }).map(Y), cep, {}, 9),
  seKariye: kabartM(siraMoloz(5225, ["#d9a58f", "#deb09b", "#d29a83", "#e3bfab", "#e6cdbb", "#dbaa95"], "#e0b7a2", { sira: 30, w0: 0.2, w1: 0.45, bos: 0 }).map(Y), cep) }), { goz: 1.5, iz: 1.3, nem: 1.5 });
