// Hüsamettin Gazi Bey Türbesi (Baklan, Denizli): kaplamalar (tamamı çizim). Renk dayanağı: Arif Solak'ın Commons'taki fotoğrafı (CC BY-SA 3.0).
import { doku, tuval } from "./dokular.js";
import { isle } from "./foto.js";
import { blok, eskit } from "./bursa-ortak.js";
import { malzeme, levhaM, yarim } from "./cimcime-ortak.js";
import { yuzTas } from "./kesme-yuz-ortak.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";

export const R = {
  mermer: T_(["#d0cdc6", "#c9c6bf", "#d6d3cb", "#c4c0b8", "#d2cec4"]), sari: T_(["#d0b98e", "#c9b084", "#d6c19a", "#c6ab7c"]), sirt: renk("#d2c8b4"), derz: renk("#8d8678"), gri: T_(["#8f8b82", "#9a958b", "#858178"]), is: renk("#4d4640"),
  kapi: renk("#6a1222"), demir: renk("#1c1b1b"), kursun: renk("#6c7580"), sacak: renk("#4a5160"), pembe: T_(["#c9a08f", "#c0968a", "#cfa997"]), kal: T_(["#9b9a99", "#8f8f90", "#a5a3a0"]), yaprak: T_(["#4f6b33", "#5f7d3d", "#6f8a4a", "#435b2c", "#7f9560"]), lavanta: T_(["#7c8288", "#8d9190", "#6d7b6c"])
};
const tabela = () => { const [c, x] = tuval(1024, 420); x.fillStyle = "#e9e8e2"; x.fillRect(0, 0, 1024, 420); eskit(c, x, 1252, 0.12); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#2b2c2c"; x.font = "700 74px Arial, sans-serif"; x.fillText("ALP EREN HÜSAMEDDİN GAZİ BEY", 512, 110, 940); x.font = "700 66px Arial, sans-serif"; x.fillText("(Ö: 1252)", 512, 215, 500); x.strokeStyle = "#6c6c66"; x.lineWidth = 5; x.strokeRect(20, 20, 984, 380); return c; };
export const hgMalzeme = (cep) => malzeme("hg", cep, () => ({
  ...yuzTas("hg", cep, 1254),
  hgKursun: isle(Mt({ map: doku(yarim(cep)(blok(1253, ["#e4e4e2", "#d9dad8"], { sira: 6, w0: 0.8, w1: 1, derz: "#a3a4a2", dg: 2, yas: 0.25 })), { tam: true }), roughness: 0.6, metalness: 0.25 }), "puruzlu", { uv: [4, 4], guc: 0.35, kabart: 0.3, doy: 0.04 }),
  hgCam: Mt({ color: "#1d2426", roughness: 0.16, metalness: 0.35 }), hgTabela: levhaM(tabela(), cep), hgYaprak: Mt({ roughness: 1 })
}));
