// Şeyh Ebü'l-Vefâ Türbesi ve Camii: renkler ve kaplamalar (tamamı çizim). Dayanak: Commons'taki türbe, sokak kapısı, hazire ve cami fotoğrafları (Sadrettin, Karakalem, Özgür Arda Bayram).
import { doku, rasgele, tuval } from "./dokular.js";
import { isle } from "./foto.js";
import { blok, eskit } from "./bursa-ortak.js";
import { malzeme, levhaM, yarim } from "./cimcime-ortak.js";
import { yuzTas } from "./kesme-yuz-ortak.js";
import { Mt, T_, tuglaO } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";

export const R = {
  tas: T_(["#aea698", "#a09888", "#bab2a3", "#918a7c", "#a8a194"]), cami: T_(["#c9bfa9", "#c2b7a0", "#d0c6b1", "#beb39c"]), tasD: T_(["#a09a8f", "#918b80", "#aca69a", "#858075"]), tuglaD: T_(["#7d5a4d", "#6d4d42", "#8a6759"]), tasT: T_(["#cbc5ba", "#bfb8ab", "#d4cec3", "#a9a193", "#c6bcae", "#b5ada0"]), tugla: T_(["#a2604f", "#8f5243", "#ad6f5d", "#985848", "#b57f6d"]), tuglaC: T_(["#a9705c", "#a2684f"]), harc: renk("#c09f8e"), derz: renk("#8b7e70"),
  sahide: ["#8f8673", "#a0967f", "#7f7664"].map((c) => renk(c)), soke: renk("#d9d4ca"), mermer: T_(["#bdb7ab", "#aea89c", "#c8c2b6", "#a19b8f"]), kurs: renk("#94999a"), kiremit: ["#a35f49", "#94523f", "#b06c55", "#854738"].map((c) => renk(c)), kir: renk("#74675a"),
  yesil: renk("#1f4634"), demir: renk("#22362d"), ahsap: renk("#8c4327"), ahsapK: renk("#4d2718"), boyaT: T_(["#97402c", "#8b3827", "#a34a34"]), tente: renk("#6b2034"), sac: renk("#8b9293"), beyaz: renk("#dcdad4"),
  cam: ["#c98a1c", "#d6a22c", "#2c4c9c", "#24386f", "#7f8f98", "#3a5fa8", "#b7791b", "#5c7480"].map((c) => renk(c)), ot: T_(["#5c7237", "#71843d", "#8a8a50"]), koyu: renk("#2c2a28")
};
const levha = (W, H, zemin, yazi, L, kenar) => { const [c, x] = tuval(W, H); x.fillStyle = zemin; x.fillRect(0, 0, W, H); if (kenar) { x.strokeStyle = kenar; x.lineWidth = 6; x.strokeRect(8, 8, W - 16, H - 16); } x.fillStyle = yazi; x.textAlign = "center"; x.textBaseline = "middle"; for (const [t, y, p] of L) { x.font = `800 ${p}px Georgia, serif`; x.fillText(t, W / 2, y, W - 44); } return c; };
const toprak = () => { const n = 512, [c, x] = tuval(n), r = rasgele(1493); x.fillStyle = "#6f6a4a"; x.fillRect(0, 0, n, n); for (let i = 0; i < 9000; i++) { x.fillStyle = ["rgba(96,108,52,.4)", "rgba(126,112,78,.4)", "rgba(70,62,44,.4)", "rgba(150,140,96,.3)"][(r() * 4) | 0]; x.beginPath(); x.ellipse(r() * n, r() * n, 1 + r() * 5, 1 + r() * 2.5, r() * 3, 0, 7); x.fill(); } eskit(c, x, 1494, 0.2); return c; };
const kapiL = () => levha(512, 384, "#eceeea", "#2c6b45", [["ŞEYH EBUL", 78, 72], ["VEFA HZ.", 160, 72], ["TÜRBESİ", 242, 72], ["VEFAT 1490", 322, 44]], "#8aa294");
const camiL = () => levha(640, 256, "#e6e9ec", "#26406e", [["ŞEYH EBÜLVEFA", 84, 74], ["CAMİİ", 176, 78]], "#7c8dab");
export const evMalzeme = (cep) => malzeme("vfk", cep, () => { const Y = yarim(cep), k = yuzTas("vfk", cep, 1490, { damar: 50, nokta: 5000 }); return {
  ...k, vfkTugla: isle(Mt({ roughness: 0.95 }), "puruzlu", { uv: [4, 4], guc: 0.3, kabart: 0.5, doy: 0.05 }), vfkOrgu: Mt({ map: doku(Y(tuglaO(0, { tohum: 1491, L: ["#ffffff", "#ece4df", "#dccfc8", "#f4eeea"], harc: "#e2d8cf", s: 26, m: 9 }))), roughness: 0.94 }),
  vfkToprak: Mt({ map: doku(Y(toprak())), roughness: 1 }), vfkBoya: Mt({ roughness: 0.55 }), vfkCam: Mt({ color: "#1b2428", roughness: 0.15, metalness: 0.35 }), vfkVitray: isle(Mt({ roughness: 0.2, metalness: 0.1, side: 2 }), "puruzlu", { uv: [3, 3], guc: 0.5, kabart: 0.4, doy: 0 }), vfkSaydam: Mt({ color: "#c3cfd2", roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.32, side: 2, depthWrite: false }), vfkKiremit: Mt({ roughness: 0.9 }), vfkTente: Mt({ roughness: 0.85 }),
  vfkParke: Mt({ map: doku(Y(blok(1492, ["#8d8982", "#847f78", "#97928a", "#7c7871"], { sira: 9, w0: 0.7, w1: 1.1, derz: "#5f5b54", dg: 3, yas: 0.25 }))), roughness: 0.92 }), vfkLevha: levhaM(kapiL(), cep), vfkCamiL: levhaM(camiL(), cep)
}; });
