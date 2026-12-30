// Uyku Dede Türbesi (Fatih, Silivrikapı): renkler ve kaplamalar (tamamı çizim). Dayanak: Commons'taki tek fotoğraf (Ali Osman Dilekoğlu).
import { T_, Mt } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { isle } from "./foto.js";
import { doku, rasgele, tuval } from "./dokular.js";
import { sekizMalzeme } from "./sekiz-ortak.js";
import { kirM } from "./bulut-d-ortak.js";

export const R = {
  tra: T_(["#c4ab81", "#c9b189", "#bfa57a", "#ceb791", "#c5ad84"]), derz: renk("#a08a66"), pervaz: renk("#c6b596"), tugla: T_(["#7c4a35", "#86523b", "#6f412f", "#8f5c44"]), oluk: renk("#b9b1a0"), olukK: renk("#8f8878"), beton: renk("#8a7d69"), demir: renk("#15140f"), kara: renk("#0d0c0a"),
  kiremit: T_(["#74402f", "#844c38", "#66392b", "#8a5840", "#5a4034", "#7c6a50"]), yosun: T_(["#6f7a3c", "#87904d", "#56622f"]), parke: T_(["#8a655a", "#93705f", "#7f5c52", "#9a7b6c", "#86695f"]), parkeD: renk("#5d4d44"), bordur: T_(["#87807a", "#918a83", "#7c756e"]), kilit: T_(["#76716b", "#807a73", "#6b665f", "#88827a"]), kilitD: renk("#4b4740"), tas: renk("#aa9d87"),
  krem: renk("#d8d1bd"), beyaz: renk("#deddd6"), pano: renk("#d5c9a0"), izgara: renk("#a39e95"), gri: renk("#81868a"), koyu: renk("#33383a"), kirmizi: renk("#8c2f26"), turkuaz: renk("#6e98a6"), sac: renk("#4a4540")
};
// Kapı üstündeki levha: “UYKU DEDE / RUHUNA FATİHA” (fotoğrafta okunuyor) ve iki küçük gül dalı
const levha = () => { const [c, x] = tuval(512, 330); x.fillStyle = "#cfd0c6"; x.fillRect(0, 0, 512, 330); x.strokeStyle = "#8e8f86"; x.lineWidth = 6; x.strokeRect(3, 3, 506, 324); x.fillStyle = "#171816"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = "700 108px Arial"; x.fillText("UYKU DEDE", 256, 178, 440); x.font = "700 62px Arial"; x.fillText("RUHUNA FATİHA", 256, 276, 430); for (const s of [-1, 1]) { x.strokeStyle = "#4f8a62"; x.lineWidth = 9; x.beginPath(); x.moveTo(256 + s * 190, 104); x.quadraticCurveTo(256 + s * 150, 40, 256 + s * 70, 62); x.stroke(); x.fillStyle = "#4f8a62"; for (const [u, v] of [[170, 60], [120, 86], [150, 96]]) { x.beginPath(); x.ellipse(256 + s * u, v, 20, 9, s * 0.6, 0, 7); x.fill(); } x.fillStyle = "#b0322c"; x.beginPath(); x.arc(256 + s * 88, 58, 20, 0, 7); x.fill(); x.fillStyle = "#8c2320"; x.beginPath(); x.arc(256 + s * 88, 58, 9, 0, 7); x.fill(); } return c; };
const bayrak = () => { const [c, x] = tuval(384, 256), H = 256; x.fillStyle = "#c01c22"; x.fillRect(0, 0, 384, 256); x.fillStyle = "#efece8"; x.beginPath(); x.arc(H * 0.5, H / 2, H * 0.25, 0, 7); x.fill(); x.fillStyle = "#c01c22"; x.beginPath(); x.arc(H * 0.5625, H / 2, H * 0.2, 0, 7); x.fill(); x.fillStyle = "#efece8"; x.beginPath(); const m = H * 0.8; for (let i = 0; i < 10; i++) { const q = H * 0.125 * (i % 2 ? 0.382 : 1), f = PI_ + (i / 5) * PI_; x.lineTo(m + q * Math.cos(f), H / 2 + q * Math.sin(f)); } x.fill(); return c; };
const PI_ = Math.PI;
// Traverten: yatay, ince damarlı
const traverten = () => { const W = 512, [c, x] = tuval(W, W), r = rasgele(989); x.fillStyle = "#fbf9f4"; x.fillRect(0, 0, W, W); for (let i = 0; i < 520; i++) { const y = r() * W, l = 40 + r() * 240, a = r() * W, v = r(); x.fillStyle = v < 0.55 ? `rgba(176,146,104,${0.04 + r() * 0.1})` : `rgba(255,255,255,${0.1 + r() * 0.2})`; for (const d of [-W, 0]) x.fillRect(a + d, y, l, 1 + r() * 4); } for (let i = 0; i < 420; i++) { x.fillStyle = `rgba(96,74,48,${0.12 + r() * 0.26})`; x.fillRect(r() * W, r() * W, 2 + r() * 9, 1 + r() * 1.6); } return c; };
export const udMalzeme = (cep) => sekizMalzeme("ud", cep, 1989, { guc: 1.1 }, () => { const D = (c, t) => doku(c, { tam: !t }); return {
  udTra: Mt({ map: D(traverten(), 1), roughness: 0.88 }), udDuzB: isle(Mt({ roughness: 0.9 }), "puruzlu", { uv: [2, 2], guc: 0.2, kabart: 0.35, doy: 0.03 }), udYer: isle(Mt({ roughness: 0.94 }), "puruzlu", { uv: [1.4, 1.4], guc: 0.4, kabart: 0.6, doy: 0.04 }), udSiv: isle(Mt({ roughness: 0.96 }), "puruzlu", { uv: [0.7, 0.7], guc: 0.22, kabart: 0.6, doy: 0.02 }), udKir_: isle(Mt({ roughness: 0.9, side: 2 }), "puruzlu", { uv: [3, 3], guc: 0.5, kabart: 0.5, doy: 0.05 }),
  udLev: Mt({ map: D(levha()), roughness: 0.55 }), udBay: Mt({ map: D(bayrak()), roughness: 0.9, side: 2 }), udBay_: Mt({ roughness: 0.9, side: 2 }), udCam: Mt({ color: "#141815", roughness: 0.18, metalness: 0.1 }), udCamM: Mt({ color: "#8e979a", roughness: 0.2, metalness: 0.25 }), udOt: Mt({ roughness: 0.8, side: 2 }),
  udKir: kirM(cep, 1990, { ust: 0.3, ustB: 0.14, akinti: 0.2, leke: 0.14, dip: 0.36, dipB: 0.16, renk: [86, 68, 44], yosun: [92, 86, 58] })
}; });
