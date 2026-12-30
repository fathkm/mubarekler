// Zenbilli Ali Efendi haziresi ve mektebi: renkler ve levhalar (tamamı çizim). Dayanak: Canercangul'un Commons'taki fotoğrafı (CC BY-SA 4.0).
import { rasgele, tuval } from "./dokular.js";
import { levhaM } from "./cimcime-ortak.js";
import { T_ } from "./bursevi-hayrani-doku.js";
import { kivrim } from "./barok-ortak.js";
import { soMalzeme } from "./surici-orgu.js";
import { renk } from "./yapi.js";

export const R = {
  tas: T_(["#c9bea8", "#c0b49d", "#d2c8b5", "#ab9b84", "#c7bba4", "#b9ab93", "#b3a18a", "#dcd4c3", "#a18f79", "#cdc2ad", "#c3b5a0"]), harc: renk("#85705e"), tugla: T_(["#a57560", "#976853", "#b0826c", "#8a5d4b"]), tuglaK: T_(["#7d5145", "#6e473c", "#875b4d"]), harp: renk("#8e8a80"), lento: renk("#c9bfae"),
  sove: T_(["#dcdcdc", "#cfd1d3", "#e4e2de"]), silme: renk("#bfb3a4"), kursun: renk("#aab2c0"), kursunK: renk("#47474a"), demir: renk("#29332c"), seki: T_(["#b3a894", "#a0957f", "#c0b6a2", "#958a75", "#ab9f8a"]), sekiH: renk("#75675a"), mermer: T_(["#d9d8d3", "#c9c8c2", "#e2e0da"]), bordur: renk("#5d5f60"), beton: renk("#b9b6ac"), ot: T_(["#5f7a3a", "#728a46", "#4f6a33", "#87924f"]), toprak: renk("#7d705c")
};
const levha = () => { const [c, x] = tuval(512, 768), r = rasgele(1503); x.fillStyle = "#a9adaf"; x.fillRect(0, 0, 512, 768); for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(255,255,255,${0.02 + r() * 0.05})`; x.beginPath(); x.ellipse(r() * 512, r() * 768, 20 + r() * 90, 30 + r() * 120, 0, 0, 7); x.fill(); } const W = "#eef0f0"; x.strokeStyle = W; x.lineWidth = 3; x.strokeRect(22, 22, 468, 724);
  for (const [a, b, s, t] of [[40, 40, 1, 1], [472, 40, -1, 1], [40, 728, 1, -1], [472, 728, -1, -1]]) for (const [dx, dy, R0] of [[26, 8, 15], [8, 28, 12], [56, 4, 10], [2, 58, 9]]) kivrim(x, a + s * dx, b + t * dy, R0, 0.4 + (s > 0 ? 0 : 2), 4.6 + (t > 0 ? 0 : 1.2), 3, W);
  x.fillStyle = W; x.textAlign = "center"; x.textBaseline = "middle"; x.font = "700 40px Georgia, serif"; x.fillText("ZEMBİLLİ ALİ EFENDİ", 256, 92, 400); // alttaki küçük metin okunmuyor: ince çizgi
  x.globalAlpha = 0.5; for (const [y0, n] of [[170, 15], [430, 15]]) for (let i = 0; i < n; i++) x.fillRect(66, y0 + i * 15, 380 - (i % 5 === 4 ? 90 + r() * 120 : r() * 14), 3); return c; };
const tabela = () => { const [c, x] = tuval(384, 512); x.fillStyle = "#eeeff2"; x.fillRect(0, 0, 384, 512); x.fillStyle = "#23262e"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = "700 42px Georgia, serif"; x.fillText("ŞEYHÜLİSLAM", 192, 92, 320); x.font = "700 36px Georgia, serif"; x.fillText("ZEMBİLLİ ALİ CEMÂLİ", 192, 156, 344); x.fillText("HAZRETLERİ TÜRBESİ", 192, 212, 344); x.font = "600 30px Georgia, serif"; x.fillText("D.T. 1445  AKSARAY", 192, 272, 300); x.fillText("Ö.T. 1525  İSTANBUL", 192, 318, 300); x.fillStyle = "#3d5a44"; for (let k = 0; k < 7; k++) { const t = (k / 7) * 6.283; x.beginPath(); x.ellipse(192 + Math.cos(t) * 14, 400 + Math.sin(t) * 14, 14, 8, t, 0, 7); x.fill(); } x.fillStyle = "#555"; for (const [a, b] of [[24, 24], [360, 24], [24, 488], [360, 488]]) { x.beginPath(); x.arc(a, b, 6, 0, 7); x.fill(); } return c; };
export const zeMalzeme = (cep) => soMalzeme("ze", cep, 1526, () => ({ zeLevha: levhaM(levha(), cep, { roughness: 0.5 }), zeTabela: levhaM(tabela(), cep, { roughness: 0.5 }) }));
