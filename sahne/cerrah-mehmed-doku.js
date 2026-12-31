// Cerrah Mehmed Paşa Türbesi: renkler ve kaplamalar (tamamı çizim). Dayanak: Commons'taki serbest lisanslı fotoğraflar.
import { doku, rasgele, tuval } from "./dokular.js";
import { levhaM } from "./cimcime-ortak.js";
import { isle } from "./foto.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { soMalzeme } from "./surici-orgu.js";
import { tasYuz } from "./hazire-tas-ortak.js";
import { renk } from "./yapi.js";
import { duzT } from "./vezir-ortak.js";
import { kesmeT, kapiT } from "./ferhad-pasa-doku.js";

export const R = {
  tas: T_(["#cbc4b6", "#c5beb0", "#d1cabd", "#c1b9aa", "#c8c1b2", "#cec7b9"]), harc: renk("#a8a092"), silme: renk("#c3bcae"), mermer: T_(["#d6d6d5", "#cccdcd", "#dededc"]), petek: renk("#dddcd7"), kursun: renk("#8f959c"), kursunK: renk("#4a4f55"), demir: renk("#332a26"), demirG: renk("#27302c"), bronz: renk("#8a7558"),
  sutun: T_(["#c6c2ba", "#b9b4aa", "#cfccc5"]), sacakAlt: renk("#d8cbb6"), tekne: T_(["#c3bfb7", "#b3aea5", "#cdcac3"]), cam: renk("#9a9270"), altin: renk("#c79a3c"), yol: T_(["#8f8d86", "#858379", "#9a978f"]), plak: T_(["#a4a39f", "#989793", "#aeada8"]), moloz: T_(["#8d8a80", "#7e7c73", "#9b978c", "#87857c"]), bordur: T_(["#a3a098", "#969389"]),
  hazire: T_(["#c08d5c", "#b58253", "#c99b6b", "#a8784c"]), hazHarc: renk("#a78a6a"), kapak: renk("#9a9a98"), duvar: T_(["#a9a598", "#9c988b", "#b4b0a3", "#908c80"]), duvHarc: renk("#87837a"), mezar: T_(["#8a8983", "#7c7b75", "#989790"]), ek: renk("#cdc4b1"), kara: renk("#3a3b3d"), ahsap: renk("#5a4634"), bank: renk("#7a4a30"), toprak: renk("#6b5a49"),
  ot: T_(["#6c8a3c", "#82a04a", "#587433", "#94a65a"]), yesil: T_(["#46632f", "#567338", "#385227"]), yaprak: T_(["#8a7a45", "#a08a4a", "#75683c"])
};
// Tanıtım levhası: okunamayan yazının yerine ince çerçeve ve üstte tek rozet
const levhaT = () => { const [c, x] = tuval(256, 384); x.fillStyle = "#e9e9e6"; x.fillRect(0, 0, 256, 384); x.strokeStyle = "#a9a9a4"; x.lineWidth = 3; x.strokeRect(12, 12, 232, 360); x.strokeStyle = "#8d8d87"; x.lineWidth = 2; for (let i = 0; i < 8; i++) { x.beginPath(); x.ellipse(128 + Math.cos((i * Math.PI) / 4) * 12, 52 + Math.sin((i * Math.PI) / 4) * 12, 9, 9, 0, 0, 7); x.stroke(); } return c; };
// Şadırvan külahı ve saçağı için geniş kurşun levha
const levK = () => { const [c, x] = tuval(512), r = rasgele(1604); x.fillStyle = "#e6e7e8"; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 300; i++) { x.fillStyle = r() < 0.5 ? "rgba(255,255,255,.09)" : "rgba(60,62,64,.08)"; x.fillRect(r() * 512, r() * 512, 4 + r() * 30, 20 + r() * 120); } for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(55,56,58,${0.05 + r() * 0.12})`; x.beginPath(); x.ellipse(r() * 512, r() * 512, 6 + r() * 26, 4 + r() * 12, r() * 3, 0, 7); x.fill(); } return c; };
export const crhmMalzeme = (cep) => soMalzeme("crhm", cep, 1604, (Y) => { const t = (m, g) => isle(Mt({ map: m, roughness: 0.93 }), "tas", { uv: [4, 4], guc: g, kabart: 0.8, doy: 0.04 }), k = doku(Y(kesmeT()), { tam: true }); return { ...tasYuz("crhm", cep), crhmTas: t(k, 0.3), crhmDuz: t(k, 0.18), crhmKulah: Mt({ map: doku(Y(levK()), { tam: true }), roughness: 0.7, metalness: 0.08 }), crhmCamli: Mt({ color: "#6f6b55", roughness: 0.45, metalness: 0, transparent: true, opacity: 0.55 }), crhmAhsap: isle(Mt({ map: duzT(), roughness: 0.9 }), "ahsap", { uv: [2, 2], guc: 0.6, kabart: 0.8, doy: 0.1 }), crhmYaldiz: Mt({ roughness: 0.3, metalness: 0.6 }), crhmKapi: levhaM(kapiT(), cep, { roughness: 0.7 }), crhmLevha: levhaM(levhaT(), cep, { roughness: 0.4 }) }; });
