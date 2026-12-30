// Oruç Bey: renkler ve kaplamalar (tamamı çizim). Dayanak: Mustafa Duman'ın Commons'taki üç fotoğrafı.
import { T_, Mt } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { isle } from "./foto.js";
import { doku, rasgele, tuval } from "./dokular.js";
import { sekizMalzeme } from "./sekiz-ortak.js";
import { kirM } from "./bulut-d-ortak.js";
import { dosemeT, eskiT, kiremitT, molozT } from "./bulut-d-bursa.js";

const G_ = (h, k) => renk(h).map((v) => v * k);
export const R = {
  yuz: [1.14, 1.09, 1.0], doseme: [0.84, 0.81, 0.78], tas: G_("#d2cab8", 1.1), harc: renk("#9b9488"), acik: [1.18, 1.14, 1.05], silme: G_("#b9b3a5", 1.05), kapak: G_("#8f8b82", 1.0), demir: renk("#1b1d1c"), baba: renk("#17191a"), harf: G_("#7d7657", 1.05), golge: renk("#4a4334"), yesil: G_("#2f5a3c", 1.0), halkaR: G_("#4d4a3a", 1.0),
  mermer: G_("#d3cfc2", 1.12), kaideB: G_("#c3c7ca", 1.12), pembe: G_("#aca196", 1.08), sutun: G_("#756d5c", 1.0), sekiR: [1.02, 0.96, 0.87], dokuk: G_("#c0ab86", 1.0), beyaz: G_("#e2e3e1", 1.1), gri: G_("#8f8f89", 1.0), catlakR: G_("#b9bbb8", 1.05), asfalt: G_("#8a8782", 1.0), bordur: G_("#6a5f58", 1.0), toprak: G_("#6d5c43", 1), cam: renk("#23282b"), govde: G_("#6a5a4b", 1), moloz: [1, 0.98, 0.95],
  cit: T_(["#4a6b34", "#3a562a", "#5d7f40", "#2f4722"]), ot: T_(["#5d7d3e", "#738f4c", "#48642f"])
};
// Traverten: yatay damarlı, ince derzli iri kesme taş
const traverten = () => { const n = 1024, c = dosemeT(1612, ["#dad4c5", "#d3ccbb", "#e0dacd", "#cdc5b3"], "#aaa292", { sira: [1, 1, 1, 1, 1, 1], en: [0.2, 0.34], derz: 3, k: 0.12 })(), x = c.getContext("2d"), r = rasgele(1613); for (let i = 0; i < 900; i++) { const w = 30 + r() * 170; x.fillStyle = r() < 0.6 ? `rgba(122,102,74,${0.04 + r() * 0.12})` : `rgba(255,252,244,${0.06 + r() * 0.16})`; x.fillRect(r() * n - 40, r() * n, w, 1 + r() * 3); } for (let i = 0; i < 1100; i++) { x.fillStyle = `rgba(84,70,52,${0.2 + r() * 0.4})`; x.fillRect(r() * n, r() * n, 1 + r() * 4, 1 + r() * 1.6); } return c; };
// Cephedeki yazı: fotoğrafta açıkça okunan madenî harfler
const harfT = () => { const [c, x] = tuval(2048, 192); x.clearRect(0, 0, 2048, 192); x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = '700 150px "Times New Roman", "Liberation Serif", serif'; x.save(); x.translate(1024, 104); const w = x.measureText("ORUÇ BEY TÜRBESİ").width; x.scale(2000 / w, 1); x.fillText("ORUÇ BEY TÜRBESİ", 0, 0); x.restore(); return c; };
// Baş taşı yüzleri: yazısı güvenle okunamadığı için satır çerçeveleri boş; arkada kabartma şemse
const tasT = (arka) => () => { const w = 256, h = 1024, c = eskiT(1614 + arka, "#d9d6cc", "120,112,96", 0.14, { n: 512 })(), [k, x] = tuval(w, h); x.drawImage(c, 0, 0, 512, 512, 0, 0, w, h); const ciz = (f) => { for (const [d, r] of [[2, "rgba(255,255,250,.75)"], [0, "rgba(98,88,70,.75)"]]) { x.save(); x.translate(d, d); x.strokeStyle = r; x.lineWidth = 3; x.beginPath(); f(); x.stroke(); x.restore(); } };
  if (!arka) for (let i = 0; i < 5; i++) ciz(() => x.roundRect(26, 200 + i * 142, w - 52, 122, 10)); else for (const [y, H, W] of [[250, 70, 44], [470, 150, 92], [700, 70, 44]]) ciz(() => { const N = 120; for (let i = 0; i <= N; i++) { const f = (i / N) * 2 * Math.PI, q = 1 + 0.09 * Math.cos(f * 8), X = w / 2 + W * Math.sin(f) * q, Y = y - H * Math.cos(f) * q * (1 + 0.16 * Math.abs(Math.cos(f)) ** 8); i ? x.lineTo(X, Y) : x.moveTo(X, Y); } }); return k; };
export const obMalzeme = (cep) => sekizMalzeme("ob", cep, 1611, { guc: 0.9 }, () => ({
  obTas: Mt({ map: doku(traverten()), roughness: 0.9 }), obEski: Mt({ map: doku(eskiT(1616, "#dedbd2", "104,96,82", 0.26)()), roughness: 0.9 }), obSeki: Mt({ map: doku(dosemeT(1617, ["#c6bfb0", "#bab2a2", "#d0c9bb", "#aea695"], "#6f695e", { sira: [1, 1, 1, 1], en: [0.2, 0.34], derz: 5, k: 0.34 })()), roughness: 0.92 }), obSiva: Mt({ map: doku(eskiT(1618, "#eceeed", "118,120,118", 0.14)()), roughness: 0.95 }),
  obTugla: Mt({ map: doku(dosemeT(1619, ["#a98a72", "#9d7e67", "#b4967e", "#a08370", "#94765f"], "#6d5a4a", { sira: Array(12).fill(1), en: [0.155, 0.175], derz: 5, k: 0.24 })()), roughness: 0.93 }), obKiremit: Mt({ map: doku(kiremitT(1620)()), roughness: 0.9 }), obMoloz: Mt({ map: doku(molozT(1621, ["#a59a87", "#8f8573", "#b3a894", "#8a7a66", "#a06a50"], "#8d8371", { g: 11, yas: 1.6 })()), roughness: 0.95 }),
  obHarf: Mt({ map: doku(harfT(), { tekrar: false }), transparent: true, alphaTest: 0.35, roughness: 0.5, metalness: 0.4 }), obOn: Mt({ map: doku(tasT(0)(), { tekrar: false }), roughness: 0.85 }), obArka: Mt({ map: doku(tasT(1)(), { tekrar: false }), roughness: 0.85 }),
  obKir: kirM(cep, 1622, { ust: 0.24, akinti: 0.32, leke: 0.2, dip: 0.36, renk: [112, 96, 70], yosun: [88, 84, 60] }), obYer: isle(Mt({ roughness: 0.97 }), "puruzlu", { uv: [1, 1], guc: 0.6, kabart: 0.5, doy: 0.04 }), obDemir: Mt({ roughness: 0.45, metalness: 0.35 }), obCam: Mt({ roughness: 0.2, metalness: 0.2 }), obKabuk: isle(Mt({ roughness: 0.95 }), "puruzlu", { uv: [1, 1], guc: 0.8, kabart: 1.2, doy: 0.03 }), obOt: Mt({ roughness: 0.6, side: 2 })
}));
