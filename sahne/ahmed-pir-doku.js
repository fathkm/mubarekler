// Ahmed Pîr Edirnevî Türbesi: renkler ve levhalar (tamamı çizim). Renkler Karakalem ve Canercangul'un Commons'taki fotoğraflarından (CC BY-SA 4.0).
import { doku, rasgele, tuval } from "./dokular.js";
import { levhaM } from "./cimcime-ortak.js";
import { kirM } from "./bulut-d-ortak.js";
import { eskit, yaz } from "./bursa-ortak.js";
import { isle } from "./foto.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { soMalzeme } from "./surici-orgu.js";
import { tasYuz } from "./hazire-tas-ortak.js";
import { renk } from "./yapi.js";

export const R = {
  tas: T_(["#c6c0b0", "#bfb8a7", "#cbc5b6", "#b9b2a0", "#c2bbab"]), harc: renk("#948d7e"), tugla: T_(["#8a4d3c", "#7f4433", "#935645", "#763d2f"]), tuglaH: renk("#8f6757"), sove: T_(["#a5a39c", "#9b9992", "#aeaca5"]), silme: renk("#b5b2a8"), petek: renk("#dcdbd5"),
  kursun: renk("#8d9298"), kursunK: renk("#33363a"), demir: renk("#23282a"), ahsap: renk("#3e241b"), duvar: T_(["#9c9686", "#958f7f", "#a49e8e", "#8d8778"]), duvarH: renk("#756f62"), harp: renk("#75716a"),
  kaldirim: renk("#84858a"), sahide: T_(["#a9a79f", "#9a9890", "#b5b3ab"]), koyu: T_(["#75736b", "#696760"]), pirinc: renk("#8a7440"), ot: T_(["#5f7a3a", "#728a46", "#4f6a33"]), toprak: renk("#5f5646")
};
// Kapının üstündeki âyet: Hattat Hâmid'in levhasındaki metin (İsrâ, 14), Commons'taki yakın çekimden okundu ve Kur'an metniyle karşılaştırıldı
const ayet = () => { const [c, x] = tuval(1024, 320); x.fillStyle = "#4c625f"; x.fillRect(0, 0, 1024, 320); eskit(c, x, 1592, 0.16); x.strokeStyle = "#2f3b36"; x.lineWidth = 12; x.strokeRect(4, 4, 1016, 312);
  yaz(x, "اقْرَأْ كِتَابَكَ كَفَىٰ بِنَفْسِكَ", 512, 118, 860, 98, "#c9a03f", "rgba(18,26,22,.6)"); yaz(x, "الْيَوْمَ عَلَيْكَ حَسِيبًا", 512, 232, 760, 98, "#c9a03f", "rgba(18,26,22,.6)"); return c; };
const kaldirim = () => { const n = 512, [c, x] = tuval(n), r = rasgele(75); x.fillStyle = "#6f6f70"; x.fillRect(0, 0, n, n); const w = n / 4, h = n / 8; for (let j = 0; j < 8; j++) for (let i = -1; i < 4; i++) { const k = 206 + r() * 36, X = (i + (j & 1) * 0.5) * w; x.fillStyle = `rgb(${k},${k},${k + 3})`; for (const d of [0, n]) x.fillRect(X + d + 1.6, j * h + 1.6, w - 3.2, h - 3.2); } eskit(c, x, 76, 0.16); return c; };
// Kapı kanadı: üstte düz pano, ortada kırık çıtalı geçme; çıtalar iç içe dikdörtgenler ve yatay-dikey destelerle döner
const kanatT = () => { const [c, x] = tuval(320, 640), r = rasgele(81), B = [60, 33, 25]; x.fillStyle = "#46281e"; x.fillRect(0, 0, 320, 640); for (let i = 0; i < 700; i++) { x.fillStyle = r() < 0.5 ? "rgba(20,8,4,.12)" : "rgba(150,100,70,.08)"; x.fillRect(r() * 320, r() * 640, 1 + r() * 1.6, 20 + r() * 90); }
  const cit = (X, Y, w, h) => { const k = 0.88 + r() * 0.24; x.fillStyle = "#150a07"; x.fillRect(X, Y, w, h); x.fillStyle = `rgb(${B.map((v) => (v * k * 1.18) | 0)})`; x.fillRect(X + 2, Y + 2, w - 5, h - 5); x.fillStyle = "rgba(255,210,170,.13)"; x.fillRect(X + 2, Y + 2, w - 5, 2); x.fillRect(X + 2, Y + 2, 2, h - 5); };
  cit(52, 52, 216, 66); cit(66, 62, 188, 46); cit(52, 560, 216, 50); x.fillStyle = "#150a07"; x.fillRect(48, 136, 224, 408); const a = 18, X0 = 52, Y0 = 140, S = 72; for (let j = 0; j < 5.6; j++) for (let i = 0; i < 3; i++) { const X = X0 + i * S, Y = Y0 + j * S, h = Math.min(S, 540 - Y); if ((i + j) % 2) for (let q = 0; q * a < h - 6; q++) cit(X, Y + q * a, S, Math.min(a, h - q * a)); else { cit(X, Y, S, a); cit(X, Y + h - a, S, a); for (const e of [0, 1]) cit(X + e * (S - a), Y + a, a, h - 2 * a); if (h > 3 * a) cit(X + a, Y + a, S - 2 * a, h - 2 * a); } } return c; };
export const apMalzeme = (cep) => soMalzeme("pe", cep, 1592, (Y) => ({ ...tasYuz("pe", cep), peKanat: levhaM(kanatT(), cep, { roughness: 0.6 }), peKir: kirM(cep, 1593, { ust: 0.3, ustB: 0.08, akinti: 0.3, leke: 0.3, dip: 0.75, dipB: 0.1, renk: [86, 78, 64], yosun: [66, 68, 48] }), peKirD: kirM(cep, 1594, { ust: 0.75, ustB: 0.2, akinti: 0.45, leke: 0.42, dip: 0.75, dipB: 0.16, renk: [74, 68, 58], yosun: [64, 68, 48] }), peAyet: levhaM(ayet(), cep, { roughness: 0.6 }), peDoseme: isle(Mt({ map: doku(Y(kaldirim()), { tam: true }), roughness: 0.93 }), "puruzlu", { uv: [4, 4], guc: 0.35, kabart: 0.5, doy: 0.04 }) }));
