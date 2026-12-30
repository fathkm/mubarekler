// Neccar Mehmed Efendi Türbesi (Fatih, Hoca Efendi Sokağı): renkler ve kaplamalar (tamamı çizim). Dayanak: Commons'taki fotoğraf (Bjelica).
import { T_, Mt } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { isle } from "./foto.js";
import { doku, rasgele, tuval } from "./dokular.js";
import { sekizMalzeme } from "./sekiz-ortak.js";
import { kirM } from "./bulut-d-ortak.js";

export const R = {
  tas: T_(["#c4b7a6", "#c7baaa", "#c1b4a4", "#c9bdad", "#c4b8a8"]), tasK: renk("#a59a8e"), moloz: T_(["#b0a594", "#bdb2a2", "#a3998b", "#c4baac", "#aa9d8b"]), harc: renk("#ada193"), silme: renk("#b8ada0"), silmeK: renk("#8f857a"), sove: renk("#c6bbb0"), siva: renk("#d8d2ca"),
  kubbe: renk("#756d65"), kubbeA: renk("#b5b0aa"), kapi: renk("#238060"), kapiK: renk("#144a37"), levha: renk("#a98a3c"),
  yesil: renk("#c4d2b8"), yesilK: renk("#a4b49b"), yesilKoyu: renk("#1d4a3c"), mavi: renk("#4d6a72"), mermer: renk("#cfcdd0"), sari: renk("#c08a3a"), sundurma: renk("#8b8c84"), sundurmaK: renk("#4f5b52"), beton: T_(["#8b857d", "#948e86", "#827c75"]), betonD: renk("#6f6963"), toprak: renk("#6b6056"),
  kirmizi: renk("#c2747b"), kirmiziK: renk("#8f4850"), beyaz: renk("#d5d6da"), beyazK: renk("#adb0b8"), turuncu: renk("#c96a3a"), gri: renk("#8f9092"), govde: renk("#7a6d5e"), govdeK: renk("#766854"), dal: renk("#5a4f43"), yaprak: T_(["#93b23e", "#a6c34f", "#7f9f36"]), ot: T_(["#5a7338", "#6c8544", "#4b6230"]), koyuot: T_(["#33452a", "#405433", "#2a3a24"]), cicek: T_(["#a8202a", "#c03038"])
};
const levha = () => { const [c, x] = tuval(1024, 600), r = rasgele(1131); x.fillStyle = "#b48f3a"; x.fillRect(0, 0, 1024, 600); x.fillStyle = "#c9c5bf"; x.fillRect(24, 24, 976, 552); for (let i = 0; i < 700; i++) { x.fillStyle = r() < 0.6 ? `rgba(110,98,84,${r() * 0.1})` : `rgba(240,238,232,${r() * 0.16})`; x.fillRect(24 + r() * 960, 24 + r() * 530, 4 + r() * 60, 2 + r() * 12); } x.strokeStyle = "rgba(70,60,50,.55)"; x.lineWidth = 3; x.beginPath(); x.moveTo(196, 408); x.lineTo(222, 462); x.lineTo(214, 520); x.lineTo(228, 574); x.stroke();
  x.fillStyle = "#1d1a1a"; x.strokeStyle = "#1d1a1a"; x.lineWidth = 3; x.textAlign = "left"; x.font = "900 54px 'Arial Narrow', 'Liberation Sans Narrow', Arial, sans-serif"; for (const [t, y, a, b] of [["FATİH SULTAN MEHMED HAN HZ.NİN", 114, 36, 990], ["MARANGOZCUBAŞISI NECCAR", 226, 140, 876], ["MEHMED EFENDİ RUHUNA FATİHA", 330, 58, 952]]) { const m = x.measureText(t).width; x.save(); x.translate(a, y); x.scale((b - a) / m, 1.02); x.strokeText(t, 0, 0); x.fillText(t, 0, 0); x.restore(); } return c; };
export const neMalzeme = (cep) => sekizMalzeme("ne", cep, 1451, { guc: 0.8 }, () => ({
  neHarc: isle(Mt({ roughness: 1 }), "puruzlu", { uv: [2, 2], guc: 0.5, kabart: 0.6, doy: 0.03 }), neSiva: isle(Mt({ roughness: 0.95 }), "puruzlu", { uv: [1.5, 1.5], guc: 0.22, kabart: 0.6, doy: 0.03 }), neYer: isle(Mt({ roughness: 0.93 }), "puruzlu", { uv: [1.0, 1.0], guc: 0.6, kabart: 0.5, doy: 0.05 }), neBoya: Mt({ roughness: 0.5 }), neDemir: Mt({ roughness: 0.45, metalness: 0.15 }), neKara: Mt({ color: "#0d1110", roughness: 1 }), neCam: Mt({ color: "#3a4048", roughness: 0.12, metalness: 0.3 }), neSac: Mt({ roughness: 0.7, side: 2 }), neOt: Mt({ roughness: 0.8, side: 2 }), neKabuk: isle(Mt({ roughness: 0.95 }), "puruzlu", { uv: [3, 3], guc: 0.9, kabart: 0.9, doy: 0.04 }),
  neLev: Mt({ map: doku(levha(), { tam: true }), roughness: 0.55 }), neKir: kirM(cep, 1452, { ust: 0.4, ustB: 0.14, akinti: 0.12, leke: 0, dip: 0.4, dipB: 0.14, renk: [66, 57, 50], yosun: [78, 76, 56] }), neKirY: kirM(cep, 1453, { ust: 0.12, ustB: 0.1, akinti: 0.05, leke: 0, dip: 0.35, dipB: 0.12, renk: [70, 84, 76], yosun: [80, 82, 70] })
}));
// Kapı kafesinin geçmesi: fotoğrafta görünen sağ yarının yarım dönemi (m; x kapı ortasından, y yatay çubuktan aşağı); öteki yarılar aynalıdır
const D = [[430, 640, 450, 465], [290, 465, 310, 580], [310, 580, 430, 640], [310, 580, 205, 625], [430, 640, 585, 600], [205, 625, 120, 440], [205, 625, 120, 678], [430, 640, 300, 770], [430, 640, 485, 760], [485, 760, 585, 780], [205, 625, 300, 770], [300, 770, 120, 845], [300, 770, 250, 970], [300, 770, 450, 885], [485, 760, 450, 885], [450, 885, 585, 945], [450, 885, 370, 970], [120, 970, 370, 970], [120, 465, 585, 465]];
export const KAFES = D.map((v) => v.map((q, i) => (i % 2 ? q - 465 : q - 120) / 1194)), DONEM = 505 / 1194;
