// Seyit Vakkas Türbesi (Giresun): kaplamalar (tamamı çizim). Renk ve yazı dayanağı: Girtab2828'in Commons'taki fotoğrafı (CC BY-SA 4.0).
import { doku, tuval } from "./dokular.js";
import { isle } from "./foto.js";
import { blok, eskit } from "./bursa-ortak.js";
import { malzeme, levhaM, yarim } from "./cimcime-ortak.js";
import { yuzTas } from "./kesme-yuz-ortak.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";

export const R = {
  tas: T_(["#bdb3a3", "#b5ab9c", "#c4bbab", "#b2a698", "#bbada2", "#c2b7a7"]), pembe: T_(["#b5a08f", "#ab9686"]), silme: renk("#c0ae9b"), derz: renk("#8f8276"), koyu: T_(["#565d57", "#4e5550", "#5f655e", "#59584f"]), bazalt: T_(["#55564f", "#4a4b46", "#62615a", "#6e675b", "#584f47", "#7a7263"]), harc: renk("#7d776a"),
  harpusta: T_(["#8d9189", "#83877f", "#969a92"]), ahsap: renk("#a9552c"), koyuAhsap: renk("#7c3a20"), demir: renk("#1b1c1f"), pirinc: [0.62, 0.5, 0.26], bakir: renk("#8a5a3a"), kursun: renk("#a9b0ab"), dikis: renk("#8d9899"), kenar: renk("#566062"), beton: T_(["#a39c92", "#9a938a", "#aca59b"]), yaprak: T_(["#55703a", "#64803f", "#48612f"])
};
const ad = () => { const [c, x] = tuval(1024, 190); x.fillStyle = "#a5a294"; x.fillRect(0, 0, 1024, 190); eskit(c, x, 1461, 0.22); x.strokeStyle = "#6d6b60"; x.lineWidth = 8; x.strokeRect(6, 6, 1012, 178); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#2d322f"; x.font = "700 78px Arial, sans-serif"; x.fillText("SEYİT VAKKAS HAZRETLERİ", 512, 74, 910); x.font = "700 56px Arial, sans-serif"; x.fillText("1461", 512, 145); return c; };
const yol = () => blok(1462, ["#a2968b", "#998c82", "#aba094"], { sira: 20, w0: 0.2, w1: 0.24, derz: "#7f766d", dg: 3, yas: 0.25 });
export const svMalzeme = (cep) => malzeme("sv", cep, () => { const D = (c) => doku(yarim(cep)(c), { tam: true }); return {
  ...yuzTas("sv", cep, 1464, { damar: 14, nokta: 9000 }),
  svKursun: isle(Mt({ map: D(blok(1463, ["#e6e8e8", "#dcdfdf"], { sira: 4, w0: 1.8, w1: 2, derz: "#d2d5d5", dg: 1, yas: 0.18 })), roughness: 0.85, metalness: 0 }), "puruzlu", { uv: [4, 4], guc: 0.35, kabart: 0.3, doy: 0.03 }),
  svCam: Mt({ color: "#20282a", roughness: 0.12, metalness: 0.4 }), svAd: levhaM(ad(), cep, { roughness: 0.75 }), svYol: isle(Mt({ map: D(yol()), roughness: 0.92 }), "puruzlu", { uv: [4, 4], guc: 0.3, kabart: 0.4, doy: 0.05 }), svYaprak: Mt({ roughness: 1 })
}; });
