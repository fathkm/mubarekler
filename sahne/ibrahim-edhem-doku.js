// İbrahim Edhem Paşa Türbesi (Üsküdar): renkler ve kaplamalar (tamamı çizim). Dayanak: Commons'taki üç serbest lisanslı fotoğraf.
import { T_, Mt, Ic } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { doku, rasgele, tuval } from "./dokular.js";
import { isle } from "./foto.js";
import { sekizMalzeme } from "./sekiz-ortak.js";
import { kirM } from "./bulut-d-ortak.js";
import { mtMalzeme } from "./mihrimah-turbe-doku.js";

export const R = {
  tas: T_(["#91846e", "#877a66", "#998c77", "#7f7360", "#938873", "#897e6b"]), harc: renk("#6d6353"), silme: renk("#85796a"), silmeK: renk("#7d7362"), kaide: T_(["#a9a091", "#9c9384", "#b3aa9b"]), kaideS: renk("#c9c2b4"), mermer: T_(["#d9d2c5", "#e0dacd", "#cfc8ba"]), cerceve: renk("#aca699"), kapiS: renk("#72685a"),
  kursun: renk("#9c9792"), kursunK: renk("#45423e"), revakK: renk("#b9b8b6"), alem: renk("#8b8455"), yesil: renk("#4d9c80"), demir: renk("#23211e"), kapi: renk("#2c2019"), ahsap: renk("#3a2f26"), sutun: renk("#7f7463"), seki: T_(["#8f8778", "#847c6d", "#999182"]), beton: renk("#827a66"), mezar: T_(["#7d7566", "#726a5c", "#8a8272", "#686153"]), boru: renk("#b9bab8"), gulD: renk("#5a4538"), kusburnu: renk("#a8322a"), ot: T_(["#5d7a2c", "#738f38", "#4f6a24", "#86a046"]), cicek: T_(["#756b92", "#8d84a6"]), ardic: T_(["#3b4a30", "#475a39", "#2f3d27"]),
  icSiva: renk("#cfcdc6"), icMavi: renk("#33568f"), icKapi: renk("#5a2f18"), icYesil: renk("#177c4d"), icKaide: renk("#8fa6b3"), fes: renk("#8a1c30"), altin: renk("#b9983f"), zemin: T_(["#6f6a61", "#7a746a", "#656057"])
};
// Sırma işli örtü: kenarda iki şerit, ortada kıvrık dallar. Fotoğraftaki örtülerde yazı vardır; okunup doğrulanamadığı için yerine dal çizildi
const ortuT = (tohum, zemin, koyu) => { const w = 768, h = 1024, [c, x] = tuval(w, h), r = rasgele(tohum); x.fillStyle = zemin; x.fillRect(0, 0, w, h); for (let i = 0; i < 160; i++) { x.fillStyle = r() < 0.5 ? koyu : "rgba(150,190,170,.06)"; x.beginPath(); x.ellipse(r() * w, r() * h, 8 + r() * 24, 60 + r() * 160, (r() - 0.5) * 0.3, 0, 7); x.fill(); }
  const A = "#c9ab55"; x.strokeStyle = x.fillStyle = A; x.lineWidth = 10; x.strokeRect(8, 8, w - 16, h - 16); x.lineWidth = 4; x.strokeRect(52, 52, w - 104, h - 104); x.strokeRect(108, 108, w - 216, h - 216);
  const yap = (X, Y, a, L, q) => { x.save(); x.translate(X, Y); x.rotate(a); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(L * 0.45, -q, L, 0); x.quadraticCurveTo(L * 0.45, q, 0, 0); x.fill(); x.restore(); };
  const ser = (x0, y0, x1, y1) => { const L = Math.hypot(x1 - x0, y1 - y0), n = Math.round(L / 30), a = Math.atan2(y1 - y0, x1 - x0); for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; yap(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, a + (i % 2 ? 0.7 : -0.7), 22, 6); } }; ser(80, 80, w - 80, 80); ser(80, h - 80, w - 80, h - 80); ser(80, 80, 80, h - 80); ser(w - 80, 80, w - 80, h - 80);
  x.lineCap = "round"; for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) { const X = 108 + ((i + 0.5) / 3) * (w - 216), Y = 108 + ((j + 0.5) / 4) * (h - 216), s = (i + j) % 2 ? 1 : -1; let e = null; for (let k = 0; k <= 40; k++) { const t = k / 40, a = s * t * 7.6 + j, z = 80 * (1 - t * 0.84), P = [X + Math.cos(a) * z, Y + Math.sin(a) * z]; if (e) { x.lineWidth = 9 * (1 - t) + 3; x.beginPath(); x.moveTo(...e); x.lineTo(...P); x.stroke(); } if (k % 7 === 3 && k < 34) yap(...P, a + s * 1.1, 44 * (1 - t * 0.5), 11); e = P; } }
  return c; };
// Çapraz çıtalı ahşap paravan
const kafesT = () => { const [c, x] = tuval(512, 512); for (const [d, col] of [[3, "#3a1d0d"], [0, "#8a5128"]]) { x.strokeStyle = col; x.lineWidth = 13; for (let i = -16; i < 32; i++) for (const s of [1, -1]) { x.beginPath(); x.moveTo(i * 32 + d, 0 + d); x.lineTo(i * 32 + s * 512 + d, 512 + d); x.stroke(); } } return c; };
export const ieMalzeme = (cep) => ({ ...mtMalzeme(cep), ...sekizMalzeme("ie", cep, 1893, { guc: 1.5, mermer: "#f0ede5", damar: 1.1 }, () => ({
  ieOy: isle(Mt({ roughness: 0.93 }), "puruzlu", { uv: [1.2, 1.2], guc: 0.6, kabart: 0.9, doy: 0.06 }), ieSiva: isle(Mt({ roughness: 0.95 }), "puruzlu", { uv: [2.4, 2.4], guc: 0.4, kabart: 0.5, doy: 0.05 }), ieAhsap: isle(Mt({ roughness: 0.65 }), "ahsap", { uv: [2, 2], guc: 0.6, kabart: 0.7, doy: 0.1 }), ieAlem: Mt({ roughness: 0.55, metalness: 0.45 }),
  ieKir: kirM(cep, 1894, { ust: 0.8, ustB: 0.12, akinti: 0.6, leke: 0.25, dip: 0.45, dipB: 0.14, renk: [40, 34, 26], yosun: [52, 48, 34] }), ieKirR: kirM(cep, 1895, { ust: 0.55, ustB: 0.8, akinti: 0.45, leke: 0.2, dip: 0.4, dipB: 0.2, renk: [44, 37, 29], yosun: [44, 40, 30] }), ieYosun: kirM(cep, 1896, { ust: 0.3, akinti: 0.4, leke: 0.6, dip: 0.85, dipB: 0.45, renk: [60, 54, 42], yosun: [62, 66, 36] }),
  icIeSiva: Ic({ roughness: 0.93 }), icIeBoya: Ic({ roughness: 0.5 }), icIeAhsap: isle(Ic({ roughness: 0.55 }), "ahsap", { uv: [2, 2], guc: 0.7, kabart: 0.5, doy: 0.1 }), icIeTas: isle(Ic({ roughness: 0.8 }), "tas", { uv: [2, 2], guc: 0.6, kabart: 0.4, doy: 0.05 }), icIeKumas: Ic({ roughness: 0.97 }), icIeSirma: Ic({ roughness: 0.6, metalness: 0.35 }),
  icIeOrtu: Ic({ map: doku(ortuT(1, "#10352f", "rgba(2,14,12,.22)"), { tekrar: false }), roughness: 0.85 }), icIeOrtuK: Ic({ map: doku(ortuT(2, "#1c1b1c", "rgba(0,0,0,.3)"), { tekrar: false }), roughness: 0.85 }), icIeKafes: Ic({ map: doku(kafesT()), roughness: 0.7 }), icIeGun: Ic({ color: "#dfe8ee", emissive: "#dfe8ee", emissiveIntensity: 1.05, roughness: 1 })
})) });
