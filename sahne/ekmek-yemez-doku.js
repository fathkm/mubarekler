// Ekmek Yemez Tekkesi türbesi (Üsküdar, Salacak): renkler ve kaplamalar (tamamı çizim). Dayanak: Commons'taki iki fotoğraf (Ahmet Yurtbakan).
import { T_, Mt } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { isle } from "./foto.js";
import { doku, rasgele, tuval } from "./dokular.js";
import { sekizMalzeme } from "./sekiz-ortak.js";
import { kirM } from "./bulut-d-ortak.js";
import { KITABE } from "./ekmek-yemez-kitabe.js";

export const R = {
  pembe: renk("#cba091"), pembeK: renk("#b88c7e"), harpusta: renk("#b3a08f"), sac: renk("#77766f"), sacK: renk("#4c4f55"), sacA: renk("#96958e"), kahve: renk("#6a2f26"), kahveK: renk("#4a1f19"), sari: renk("#c9b32c"), beyazL: renk("#cfd0d6"), cizgi: renk("#5d6374"),
  tra: T_(["#b5a08f", "#bda998", "#ab9685", "#b7a493", "#b09c8a"]), traD: renk("#7d6d64"), bordur: T_(["#a39890", "#aea39b", "#989089"]), toprak: renk("#5d4c40"), komsu: renk("#c3a9a0"), komsuK: renk("#a38b88"), panel: renk("#d3d6dc"), panelK: renk("#8d9096"), koyu: renk("#2b2d33"), kepenk: renk("#5b3a3c"), gri: renk("#74706f"), yaprak: T_(["#7a5a3c", "#8d6a46", "#694a33"]), ot: T_(["#5d7a3a", "#728f4b", "#4c6830"])
};
// Kitabe: yeşil zemin, oyma çerçeveler, fotoğraftan çıkarılan yaldızlı harfler. kab: aynı biçimin kabartma haritası
const kitabe = (kab, en) => {
  const [c, x] = tuval(en, Math.round(en * 0.75)), s = en / 2960, r = rasgele(1286); x.fillStyle = kab ? "#707070" : "#14382b"; x.fillRect(0, 0, en, c.height); if (!kab) for (let i = 0; i < 2600; i++) { x.fillStyle = r() < 0.5 ? `rgba(8,24,18,${r() * 0.18})` : `rgba(70,120,98,${r() * 0.1})`; x.fillRect(r() * en, r() * c.height, 2 + r() * en * 0.03, 1 + r() * 5); }
  x.scale(s, s); const yol = () => { x.beginPath(); for (const p of KITABE.split("|")) { let X = 0, Y = 0; p.split(" ").forEach((q, i) => { const [a, b] = q.split(","); X += +a; Y += +b; if (i) x.lineTo(X, Y); else x.moveTo(X, Y); }); x.closePath(); } };
  const cerceve = (f) => { for (const [d, k] of kab ? [[0, "#3c3c3c"]] : [[3, "rgba(120,168,146,0.55)"], [-2, "rgba(4,16,12,0.8)"]]) { x.save(); x.translate(d * 0.7, d); x.strokeStyle = k; x.lineWidth = 7; x.beginPath(); f(); x.stroke(); x.restore(); } }, kutu = (a, b, e, g, q) => { x.moveTo(a + q, b); x.lineTo(e - q, b); x.quadraticCurveTo(e - q, b + q, e, b + q); x.lineTo(e, g - q); x.quadraticCurveTo(e - q, g - q, e - q, g); x.lineTo(a + q, g); x.quadraticCurveTo(a + q, g - q, a, g - q); x.lineTo(a, b + q); x.quadraticCurveTo(a + q, b + q, a + q, b); };
  for (const [b, g] of [[958, 1158], [1182, 1380], [1402, 1588], [1610, 1790], [1812, 2002], [2022, 2196]]) for (const [a, e] of [[54, 1492], [1528, 2908]]) cerceve(() => kutu(a, b, e, g, 34)); cerceve(() => { x.moveTo(120, 905); x.lineTo(2880, 930); });
  cerceve(() => { x.moveTo(400, 815); x.lineTo(2620, 832); x.quadraticCurveTo(2790, 820, 2760, 690); x.bezierCurveTo(2560, 480, 2050, 292, 1480, 292); x.bezierCurveTo(920, 292, 520, 480, 330, 680); x.quadraticCurveTo(300, 800, 400, 815); });
  if (kab) { yol(); x.filter = "blur(3px)"; x.fillStyle = "#f4f4f4"; x.fill("evenodd"); return c; }
  x.save(); x.translate(-7, 9); yol(); x.fillStyle = "rgba(3,12,9,0.75)"; x.fill("evenodd"); x.restore(); yol(); x.fillStyle = "#c39a52"; x.fill("evenodd"); x.save(); x.clip("evenodd"); x.translate(-5, 6); yol(); x.strokeStyle = "rgba(112,74,28,0.6)"; x.lineWidth = 6; x.stroke(); x.translate(10, -11); yol(); x.strokeStyle = "rgba(246,220,158,0.8)"; x.lineWidth = 7; x.stroke(); x.restore(); return c;
};
export const eyMalzeme = (cep) => sekizMalzeme("ey", cep, 1287, { guc: 1.1 }, () => { const D = (c) => doku(c, { tam: true }), en = cep ? 1024 : 2048; return {
  eySiva: isle(Mt({ roughness: 0.93 }), "puruzlu", { uv: [1.8, 1.8], guc: 0.05, kabart: 0.2, doy: 0.02 }), eyYer: isle(Mt({ roughness: 0.9 }), "puruzlu", { uv: [1.0, 1.0], guc: 0.55, kabart: 0.5, doy: 0.05 }), eySac: Mt({ roughness: 0.5, metalness: 0.35 }), eyDuz: Mt({ roughness: 0.6 }),
  eyKit: Mt({ map: D(kitabe(false, en)), bumpMap: doku(kitabe(true, en / 2), { tam: true }), bumpScale: 2.2, roughness: 0.42, metalness: 0.12 }), eyCam: Mt({ color: "#20262c", roughness: 0.12, metalness: 0.3 }), eyCamA: Mt({ color: "#75808a", roughness: 0.15, metalness: 0.25 }), eyOt: Mt({ roughness: 0.8, side: 2 }),
  eyKir: kirM(cep, 1288, { ust: 0, ustB: 0.1, akinti: 0.04, leke: 0.045, dip: 0.38, dipB: 0.12, renk: [92, 66, 58], yosun: [70, 56, 48] })
}; });
