// Veli Baba Türbesi (İstanbul, Pendik Dolayoba): renkler ve kaplamalar (tamamı çizim). Renk dayanağı: Mkurtel'in Commons'taki fotoğrafı.
import { doku, rasgele, tuval } from "./dokular.js";
import { isle } from "./foto.js";
import { malzeme, yarim } from "./cimcime-ortak.js";
import { eskit } from "./bursa-ortak.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";

export const R = {
  tas: T_(["#dfb27e", "#d8aa76", "#e4b987", "#dbae7b", "#d3a371"]), derz: renk("#ac8664"), sove: T_(["#cf977a", "#c58d70", "#d6a083"]), sacak: renk("#d3b594"), koyu: renk("#5a4336"), kiremit: T_(["#a5583f", "#97503a", "#b1664b", "#8a4633", "#ab6048"]), demir: renk("#1f3f3b"), yaprak: T_(["#2e8f80", "#278273", "#3a9d8c"]), ahsap: renk("#8d5a2e"), perde: renk("#cfdbe0"),
  levha: renk("#a0563f"), levhaA: renk("#c98766"), basamak: T_(["#62605d", "#5a5856", "#6a6764"]), kaya: T_(["#7d6a56", "#6f5d4a", "#8a7660"]), kayrak: T_(["#a39c8e", "#938b7d", "#b0a898", "#857d71", "#9a8c78"]), su: renk("#2f6fc4"), beyaz: renk("#eef0ee"), saksi: renk("#2f5fa8"), saksiB: renk("#b5653f"), yesil: ["#4a6e30", "#587c38", "#3f602a", "#668842"].map((q) => renk(q)), cam: renk("#c9d8d4")
};
const taneli = (tohum, g) => { const [c, x] = tuval(512), r = rasgele(tohum); x.fillStyle = "#eceae5"; x.fillRect(0, 0, 512, 512); eskit(c, x, tohum + 1, g); for (let i = 0; i < 4200; i++) { x.fillStyle = r() < 0.6 ? `rgba(80,62,46,${0.04 + r() * 0.1})` : `rgba(255,250,240,${0.08 + r() * 0.18})`; x.beginPath(); x.ellipse(r() * 512, r() * 512, 0.5 + r() * 1.7, 0.4 + r(), r() * 3, 0, 7); x.fill(); } return c; };
const duz = () => { const [c, x] = tuval(64); x.fillStyle = "#f4f2ee"; x.fillRect(0, 0, 64, 64); return c; };
// Tül perde: dikey kırımlar
const perde = () => { const [c, x] = tuval(256), r = rasgele(5); x.fillStyle = "#dfe6ea"; x.fillRect(0, 0, 256, 256); for (let i = 0; i < 60; i++) { x.fillStyle = r() < 0.5 ? "rgba(70,95,115,.2)" : "rgba(255,255,255,.35)"; x.fillRect(r() * 256, 0, 2 + r() * 7, 256); } return c; };
export const vbMalzeme = (cep) => malzeme("vb", cep, () => { const Y = yarim(cep), dz = doku(duz()), tn = doku(Y(taneli(1720, 0.18))); return {
  vbTas: isle(Mt({ map: tn, roughness: 0.96 }), "puruzlu", { uv: [4, 4], guc: 0.4, kabart: 0.8, doy: 0.06 }), vbKiremit: Mt({ roughness: 0.9 }), vbPerde: Mt({ map: doku(Y(perde())), roughness: 0.5, side: 0 }), vbCam: Mt({ color: "#18211f", roughness: 0.2, metalness: 0.3 }), vbSu: Mt({ color: "#2b5a8c", emissive: "#1b4fd0", emissiveIntensity: 0.35, roughness: 0.15 }), vbBoya: Mt({ map: dz, roughness: 0.6 }), vbYaprak: Mt({ roughness: 0.85, side: 2 }), sacakCamVb: Mt({ color: "#cfdcd8", roughness: 0.25, transparent: true, opacity: 0.5, side: 2, depthWrite: false }) }; });
