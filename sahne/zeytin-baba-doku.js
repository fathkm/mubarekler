// Zeytin Baba Türbesi (Tuzla): renkler ve kaplamalar (tamamı çizim). Dayanak: Commons'taki tek serbest lisanslı fotoğraf (Mkurtel).
import { T_, Mt } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { isle } from "./foto.js";
import { doku, rasgele, tuval } from "./dokular.js";
import { sekizMalzeme } from "./sekiz-ortak.js";
import { kirM } from "./bulut-d-ortak.js";

export const R = {
  tas: T_(["#c8bbaf", "#d5c7b9", "#b4a9a0", "#ddcebe", "#bbafa5", "#dac8ad", "#cdb8aa", "#aaa29b", "#e1d1c2"]), sari: renk("#c4b083"), derz: renk("#74351f"), derzK: renk("#5c2a1b"), kahve: renk("#73321f"), yesil: renk("#a4be70"), yesilK: renk("#7c9058"), beyaz: renk("#dcdcda"), krem: renk("#d8d0bd"),
  traverten: T_(["#c2a48f", "#b99a85", "#cbb09b"]), kaldirim: T_(["#96918b", "#a19b94", "#8b8681"]), tretuvar: renk("#8d8a86"), harc: renk("#8f867a"), izgara: renk("#e6e7e4"), kapi: renk("#6d3122"), duvarB: renk("#d9dade"), duvarK: renk("#c9b79f"), duvarG: renk("#b9bac4"), taban: renk("#8a7f7c"), koyu: renk("#33302d"),
  zeytin: T_(["#5f6b50", "#75806a", "#4c5740", "#8a947d"]), servi: T_(["#2c4424", "#38542c", "#24391d"]), ot: T_(["#6d8f3c", "#86a34a", "#567430"]), kabuk: renk("#75685a"), cakil: T_(["#e4e2dc", "#d5d2ca", "#efeeea"])
};
// Dökme demir pencere kafesi: yinelenen küçük rozetler
const kafesT = () => { const n = 256, [c, x] = tuval(n, n); x.clearRect(0, 0, n, n); x.strokeStyle = "#fff"; x.fillStyle = "#fff"; x.lineCap = "round"; const m = n / 2; x.lineWidth = 22; for (const [a, b, p, q] of [[0, 0, n, 0], [0, n, n, n], [0, 0, 0, n], [n, 0, n, n]]) { x.beginPath(); x.moveTo(a, b); x.lineTo(p, q); x.stroke(); }
  x.lineWidth = 19; x.beginPath(); x.arc(m, m, 34, 0, 7); x.stroke(); for (let i = 0; i < 4; i++) { x.save(); x.translate(m, m); x.rotate((i * Math.PI) / 2); x.beginPath(); x.moveTo(0, -34); x.lineTo(0, -m); x.stroke(); x.beginPath(); x.moveTo(24, -24); x.bezierCurveTo(48, -92, 92, -48, 24, -24); x.stroke(); x.beginPath(); x.arc(m - 22, -m + 22, 15, 0, 7); x.fill(); x.beginPath(); x.moveTo(-26, -m + 8); x.quadraticCurveTo(0, -m + 44, 26, -m + 8); x.stroke(); x.restore(); } return c; };
// Açık renkli granitin iri taneli yüzü
const tasT = () => { const n = 512, [c, x] = tuval(n, n), r = rasgele(1719); x.fillStyle = "#e9e6e0"; x.fillRect(0, 0, n, n); for (let i = 0; i < 26000; i++) { const v = r(), q = 1 + r() * 2.6, X = r() * n, Y = r() * n; x.fillStyle = v < 0.42 ? `rgba(70,66,62,${0.12 + r() * 0.3})` : v < 0.85 ? `rgba(255,255,252,${0.2 + r() * 0.4})` : `rgba(150,120,86,${0.12 + r() * 0.2})`; x.fillRect(X, Y, q, q * (0.6 + r() * 0.7)); } for (let i = 0; i < 46; i++) { const X = r() * n, Y = r() * n, q = 24 + r() * 60, g = x.createRadialGradient(X, Y, 0, X, Y, q); g.addColorStop(0, `rgba(86,78,70,${0.1 + r() * 0.12})`); g.addColorStop(1, "rgba(86,78,70,0)"); x.fillStyle = g; x.fillRect(X - q, Y - q, 2 * q, 2 * q); } return c; };
export const zbMalzeme = (cep) => sekizMalzeme("zb", cep, 1717, { guc: 1.1 }, () => ({
  zbTasP: isle(Mt({ map: doku(tasT()), roughness: 0.96 }), "puruzlu", { uv: [1.0, 1.0], guc: 0.95, kabart: 2.4, doy: 0.05 }), zbSiva: isle(Mt({ roughness: 0.95 }), "puruzlu", { uv: [1.8, 1.8], guc: 0.2, kabart: 0.6, doy: 0.02 }), zbPuru: isle(Mt({ roughness: 1 }), "puruzlu", { uv: [0.8, 0.8], guc: 0.4, kabart: 1.8, doy: 0.04 }), zbYer: isle(Mt({ roughness: 0.9 }), "puruzlu", { uv: [1.4, 1.4], guc: 0.3, kabart: 0.4, doy: 0.03 }),
  zbKafes: Mt({ map: doku(kafesT()), alphaTest: 0.45, side: 2, roughness: 0.5, metalness: 0.25 }), zbCam: Mt({ color: "#1b1f22", roughness: 0.25, metalness: 0.1 }), zbCamM: Mt({ color: "#4c6479", roughness: 0.18, metalness: 0.2 }), zbKah: Mt({ roughness: 0.5 }), zbOt: Mt({ roughness: 0.9, side: 2 }),
  zbKir: kirM(cep, 1718, { ust: 0.3, ustB: 0.14, akinti: 0.2, leke: 0.18, dip: 0.4, dipB: 0.14, renk: [84, 72, 54], yosun: [86, 86, 56] })
}));
