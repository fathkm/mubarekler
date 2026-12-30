// Şeyh Abdürraûf Samedânî Türbesi (Eminönü): renkler ve kaplamalar (tamamı çizim). Dayanak: Commons'taki iki serbest lisanslı fotoğraf (Karakalem).
import { T_, Mt } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { isle } from "./foto.js";
import { doku, rasgele, tuval } from "./dokular.js";
import { sekizMalzeme } from "./sekiz-ortak.js";
import { yaz } from "./bursa-ortak.js";
import { kirM } from "./bulut-d-ortak.js";

export const R = {
  siva: renk("#a19f97"), sivaA: renk("#b0aea5"), dokuk: renk("#cfccc4"), mermer: renk("#dcdad5"), demir: renk("#191a1c"), kapi: renk("#141517"), kulube: renk("#80848c"), kulubeK: renk("#6d7179"), kulubeA: renk("#a4a7ac"), duvar: renk("#ada396"), saksi: renk("#2b2d30"), kaide: renk("#d3cdbf"),
  tas: T_(["#c3b8a5", "#cbc0ae", "#b9ad99", "#d0c7b6", "#b1a590"]), tasH: renk("#9d927f"), silme: renk("#bdb09a"), dograma: renk("#6b3a2a"), yer: T_(["#aca39b", "#b4aba3", "#a49b93", "#b0a69c"]), yerH: renk("#878079"), bank: T_(["#b9b2a7", "#c2bbb0", "#aea79c"]), bankU: T_(["#cbc1b0", "#d2c9b9"]), izgara: renk("#3a3b3c"),
  cam: T_(["#1c2a18", "#263620", "#141f12", "#304226"]), sarmasik: T_(["#4e7030", "#628740", "#3d5a27", "#75964e"]), alev: T_(["#3f5f2a", "#4d7033", "#2f4a20", "#5c803b", "#567a37"]), kizil: T_(["#a0452f", "#b9603f", "#8a5a34"]), saksiY: T_(["#567c35", "#6b9142", "#41622a"]), kabuk: renk("#4b4036"), ot: T_(["#5f7f38", "#76964a"])
};
const levha = (en, boy, S) => { const [c, x] = tuval(512, Math.round((512 * boy) / en)), H = c.height; x.fillStyle = "#d5d4cf"; x.fillRect(0, 0, 512, H); x.strokeStyle = "#a6a59f"; x.lineWidth = 6; x.strokeRect(3, 3, 506, H - 6); x.fillStyle = x.strokeStyle = "#1b1b1d"; x.textAlign = "center"; x.textBaseline = "middle"; x.lineWidth = 3; for (const [t, y, b, e] of S) { x.font = `700 ${b}px Arial`; x.fillText(t, 256, y * H, e); x.strokeText(t, 256, y * H, e); } return c; };
// Yuvarlak hat levhaları: “Allah” ve “Muhammed” (fotoğrafta açıkça okunuyor)
const hat = (t) => { const [c, x] = tuval(256, 256); x.fillStyle = "#e4e4e1"; x.fillRect(0, 0, 256, 256); x.strokeStyle = "#17171a"; x.lineWidth = 9; x.beginPath(); x.arc(128, 128, 102, 0, 7); x.stroke(); yaz(x, t, 128, 126, 176, 168, "#141416"); return c; };
// Kapının süslü camı: kabarcıklı yeşil yüzey, altın yaldızlı çubuklar
const camT = () => {
  const W = 256, H = 640, [c, x] = tuval(W, H), r = rasgele(1453); x.fillStyle = "#3d5647"; x.fillRect(0, 0, W, H); for (let i = 0; i < 5200; i++) { const X = r() * W, Y = r() * H, q = 2 + r() * 4, v = r(); x.fillStyle = v < 0.4 ? `rgba(18,30,24,${0.25 + r() * 0.35})` : v < 0.8 ? `rgba(126,158,134,${0.2 + r() * 0.35})` : v < 0.93 ? `rgba(150,140,92,${0.2 + r() * 0.3})` : `rgba(214,226,214,${0.3 + r() * 0.4})`; x.beginPath(); x.arc(X, Y, q * 0.6, 0, 7); x.fill(); }
  const ciz = (f) => { for (const [w, k] of [[17, "#161711"], [11, "#8d7441"], [5, "#2a2a1d"]]) { x.lineWidth = w; x.strokeStyle = k; f(); } }, m = W / 2; x.lineCap = "butt"; ciz(() => { x.strokeRect(9, 9, W - 18, H - 18); });
  for (const s of [-1, 1]) { const X = (v) => m + s * v; ciz(() => { x.beginPath(); x.moveTo(X(112), 34); x.quadraticCurveTo(X(26), 46, X(15), 142); x.stroke(); }); ciz(() => { x.beginPath(); x.moveTo(X(14), 226); x.lineTo(X(14), 520); x.stroke(); }); ciz(() => { x.beginPath(); x.moveTo(X(114), 398); x.lineTo(X(96), 398); x.quadraticCurveTo(X(40), 402, X(30), 540); x.lineTo(X(0), 540); x.stroke(); }); }
  ciz(() => { x.beginPath(); x.arc(m, 186, 36, 0, 7); x.stroke(); }); x.fillStyle = "#23382b"; x.beginPath(); x.arc(m, 186, 20, 0, 7); x.fill(); x.fillStyle = "#a88a4c"; x.fillRect(m - 34, 528, 68, 18); return c;
};
export const abMalzeme = (cep) => sekizMalzeme("ab", cep, 1454, { guc: 1.1 }, () => { const D = (c) => doku(c, { tam: true }); return {
  abSiva: isle(Mt({ roughness: 0.97 }), "puruzlu", { uv: [0.9, 0.9], guc: 0.3, kabart: 1.7, doy: 0.02 }), abDuzS: isle(Mt({ roughness: 0.94 }), "puruzlu", { uv: [2.2, 2.2], guc: 0.15, kabart: 0.35, doy: 0.02 }), abYer: isle(Mt({ roughness: 0.93 }), "puruzlu", { uv: [1.2, 1.2], guc: 0.35, kabart: 0.5, doy: 0.03 }),
  abL1: Mt({ map: D(levha(0.52, 0.27, [["ŞEYH ABDÜRRAİF", 0.24, 52, 420], ["ŞAMADANİ", 0.45, 50, 270], ["HAZRETLERİNİN", 0.66, 50, 410], ["R. FATİHA", 0.86, 50, 290]])), roughness: 0.6 }), abL2: Mt({ map: D(levha(0.48, 0.26, [["BEKRİ MUSTAFA", 0.26, 74, 460], ["• HAZRETLERİ •", 0.54, 56, 390], ["RUHUNA FATİHA", 0.82, 56, 400]])), roughness: 0.6 }),
  abAllah: Mt({ map: D(hat("الله")), roughness: 0.5 }), abMuh: Mt({ map: D(hat("محمد")), roughness: 0.5 }), abCamK: Mt({ map: D(camT()), roughness: 0.3, metalness: 0.1 }), abCam: Mt({ color: "#1a2026", roughness: 0.15, metalness: 0.2 }), abFener: Mt({ color: "#b9b59b", roughness: 0.6 }), abCelik: Mt({ color: "#9c9d9d", roughness: 0.45, metalness: 0.4 }), abTopuz: Mt({ roughness: 0.35, metalness: 0.6 }), abOt: Mt({ roughness: 0.75, side: 2 }),
  abKir: kirM(cep, 1455, { ust: 0.3, ustB: 0.12, akinti: 0.12, leke: 0.1, dip: 0.32, dipB: 0.12, renk: [92, 86, 76], yosun: [96, 92, 76] }), abKirK: kirM(cep, 1456, { ust: 0.3, ustB: 0.2, akinti: 0.25, leke: 0.14, dip: 0.3, dipB: 0.1, renk: [96, 82, 60], yosun: [96, 88, 64] })
}; });
