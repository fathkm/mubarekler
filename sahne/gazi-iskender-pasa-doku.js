// Gazi İskender Paşa Türbesi (İstanbul, Kanlıca): renkler ve kaplamalar (tamamı çizim). Renk dayanağı: Dosseman'ın Commons'taki 2015 fotoğrafları.
import { doku, rasgele, tuval } from "./dokular.js";
import { isle } from "./foto.js";
import { malzeme, yarim } from "./cimcime-ortak.js";
import { eskit } from "./bursa-ortak.js";
import { kursunCiz } from "./hamza-bey-orgu.js";
import { Mt, Ic, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";

export const R = {
  tas: T_(["#b5ac9c", "#aea595", "#bcb4a5", "#a9a090", "#b2a797"]), derz: renk("#857c6e"), sok: T_(["#a39c8f", "#999285"]), demir: renk("#3b8878"), demirK: renk("#2f6f63"), yesil: renk("#2f8274"), yesilK: renk("#235f56"), sac: T_(["#a3a8ab", "#999ea2", "#adb1b3"]), beyaz: renk("#eceeed"), dograma: renk("#dfe0dd"),
  badana: renk("#eff0f1"), kizil: renk("#8f4a3a"), ahsap: renk("#a5682f"), ahsapK: renk("#6b4630"), kiremit: T_(["#b0664a", "#a35a41", "#bb7457", "#96523b"]), mermer: T_(["#d2d4d6", "#c6cacd", "#dbdcdd"]), mavi: renk("#24427f"), pano: renk("#7fae3f"), karo: renk("#9a5a50"),
  tugla: T_(["#97604e", "#8a5645", "#a36b57", "#7f4f40"]), moloz: T_(["#a08c78", "#8f7a68", "#b09c86", "#96735f", "#857465"]), minare: T_(["#b7b1a5", "#aba598"]),
  siva: renk("#b3a89b"), pembe: renk("#cdbcb6"), doseme: T_(["#aca49a", "#a0988e", "#b7afa5", "#a89d90"]), tavan: T_(["#ab7f5d", "#a07552", "#b58a68", "#976c4b"]), sanduka: renk("#1c4a3a"), sandukaK: renk("#184c3a"), altin: renk("#b3904f")
};
const duz = () => { const [c, x] = tuval(64); x.fillStyle = "#f4f2ee"; x.fillRect(0, 0, 64, 64); return c; };
const taneli = (tohum, g) => { const [c, x] = tuval(512), r = rasgele(tohum); x.fillStyle = "#e9e7e2"; x.fillRect(0, 0, 512, 512); eskit(c, x, tohum + 1, g); for (let i = 0; i < 5200; i++) { x.fillStyle = r() < 0.6 ? `rgba(70,64,56,${0.05 + r() * 0.14})` : `rgba(255,252,244,${0.08 + r() * 0.2})`; x.beginPath(); x.ellipse(r() * 512, r() * 512, 0.5 + r() * 1.8, 0.4 + r() * 1.2, r() * 3, 0, 7); x.fill(); } return c; };
// Koyu yeşil örtü: kenarda sarı su, ortada karşılıklı dallar (yazılı bölümün yerine)
const ortu = () => { const W = 768, H = 512, [c, x] = tuval(W, H), s = "#a88d3a"; x.fillStyle = "#143a2c"; x.fillRect(0, 0, W, H); eskit(c, x, 1571, 0.12); x.strokeStyle = s; x.fillStyle = s; const yap = (X, Y, a, b, q = 1) => { x.save(); x.translate(X, Y); x.rotate(a); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(b * 0.5, -b * 0.3 * q, b, 0); x.quadraticCurveTo(b * 0.5, b * 0.3 * q, 0, 0); x.fill(); x.restore(); };
  for (const y0 of [0, 1]) { x.save(); if (y0) { x.translate(0, H); x.scale(1, -1); } x.lineWidth = 9; x.strokeRect(6, 6, W - 12, H); x.lineWidth = 3; x.strokeRect(22, 22, W - 44, H); x.strokeRect(22, 66, W - 44, H); for (let i = 0; i < 29; i++) { yap(34 + i * 25, 50, -0.7, 20); yap(34 + i * 25, 50, -2.3, 14); } x.lineWidth = 4; x.beginPath(); for (let i = 0; i <= 200; i++) x.lineTo(60 + i * 3.24, 158 + 34 * Math.sin((i / 200) * Math.PI * 6)); x.stroke(); for (let i = 0; i < 24; i++) { const u = (i + 0.5) / 24, X = 60 + u * 648, Y = 158 + 34 * Math.sin(u * Math.PI * 6), z = i % 2 ? 1 : -1; yap(X, Y, z * 1.1, 34); yap(X, Y, z * 0.4, 22); if (i % 4 === 1) for (let k = 0; k < 7; k++) yap(X + 4, Y - z * 30, (k * 6.283) / 7, 15, 1.4); } x.restore(); } return c; };
export const giMalzeme = (cep) => malzeme("gi", cep, () => { const Y = yarim(cep), D = (c, o) => doku(Y(c), { tam: true, ...o }), dz = doku(duz()), tn = doku(Y(taneli(1559, 0.26))); return {
  giTas: isle(Mt({ map: tn, roughness: 0.97 }), "puruzlu", { uv: [4, 4], guc: 0.5, kabart: 1.2, doy: 0.06 }), giSac: Mt({ map: D(kursunCiz(1571)), roughness: 0.6, metalness: 0.2 }), giKiremit: Mt({ roughness: 0.9 }), giIcKara: Mt({ side: 0, color: "#262a2a", roughness: 0.25, metalness: 0.2 }), giCam: Mt({ color: "#2b3031", roughness: 0.2, metalness: 0.3 }), giBoya: Mt({ map: dz, roughness: 0.6 }),
  icGiSiva: Ic({ map: tn, roughness: 0.95 }), icGiTas: isle(Ic({ map: tn, roughness: 0.9 }), "puruzlu", { uv: [4, 4], guc: 0.45, kabart: 0.8, doy: 0.06 }), icGiDuz: Ic({ map: dz, roughness: 0.6 }), icGiAhsap: isle(Ic({ map: dz, roughness: 0.6 }), "ahsap", { uv: [2, 2], guc: 0.5, kabart: 0.4, doy: 0.12 }), icGiBoya: Ic({ map: dz, roughness: 0.32 }), icGiAltin: Ic({ roughness: 0.4, metalness: 0.55 }), icGiOrtu: Ic({ map: D(ortu(), { tekrar: false }), roughness: 0.8 }), icGiKristal: Ic({ color: "#eef3f5", roughness: 0.06, metalness: 0.15, transparent: true, opacity: 0.62 }), icGiAlev: Ic({ emissive: "#ffe2b0", emissiveIntensity: 1.1 }) }; });
