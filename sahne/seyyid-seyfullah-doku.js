// Seyyid Seyfullah Kasım Efendi haziresi: renkler, çini ve levhalar (tamamı çizim). Renkler vlyalcin'in Commons'taki iki fotoğrafından (CC BY 4.0).
import { doku, rasgele, tuval } from "./dokular.js";
import { levhaM } from "./cimcime-ortak.js";
import { eskit } from "./bursa-ortak.js";
import { isle } from "./foto.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { soMalzeme } from "./surici-orgu.js";
import { tasYuz } from "./hazire-tas-ortak.js";
import { renk } from "./yapi.js";

export const R = {
  beyaz: renk("#f6efe0").map((v) => v * 1.14), derz: renk("#b3aa98"), kopuk: renk("#aeaa9e"), taban: renk("#38483f"), demir: renk("#1d3029"), yesil: renk("#2f5a33"), yesilK: renk("#3b6640"), sahide: T_(["#c9c5b9", "#bcb7aa", "#d6d1c5", "#aaa598"]), parke: renk("#a5776f"), kup: renk("#a9a59b"), bordur: T_(["#a19e96", "#8f8c85"]), sari: renk("#e0ad25"), kirmizi: renk("#b3282d"), toprak: renk("#6c6a47"), ot: T_(["#5f8238", "#74963f", "#4e6f30"]), siva: renk("#dcd8ce"), altin: renk("#b8964a")
};
const parke = () => { const n = 512, [c, x] = tuval(n), r = rasgele(1601); x.fillStyle = "#b9a7a0"; x.fillRect(0, 0, n, n); const w = n / 8, h = n / 16; for (let j = 0; j < 16; j++) for (let i = -1; i < 8; i++) { const k = 214 + r() * 40, X = (i + (j & 1) * 0.5) * w; x.fillStyle = `rgb(${k},${k - 5},${k - 8})`; for (const o of i < 0 ? [0, n] : [0]) x.fillRect(X + o + 1, j * h + 1, w - 2, h - 2); } return c; };
// Yay biçiminde dizilen küçük küp taşlar (yaklaşık 3 m, döşenir)
const kup = () => { const n = 1024, [c, x] = tuval(n), r = rasgele(1602); x.fillStyle = "#76726a"; x.fillRect(0, 0, n, n); const m = 26, w = n / m; for (let j = -1; j <= m; j++) for (let i = -1; i <= m; i++) { const X = (i + 0.5) * w + (j & 1) * w * 0.5, Y = (j + 0.5) * w + Math.sin((i / m) * Math.PI * 6) * w * 0.5, k = 190 + r() * 62; x.fillStyle = `rgb(${k},${k - 3},${k - 9})`; x.beginPath(); for (let q = 0; q < 6; q++) { const t = (q / 6) * 6.283 + 0.4; x.lineTo(X + Math.cos(t) * w * (0.44 + r() * 0.06), Y + Math.sin(t) * w * (0.44 + r() * 0.06)); } x.fill(); } return c; };
// Turkuaz çini: yatay derzli, küçük ton farklı
const cini = () => { const w = 512, [c, x] = tuval(w), r = rasgele(1603); x.fillStyle = "#4e8f9d"; x.fillRect(0, 0, w, w); for (let j = 0; j < 12; j++) for (let i = 0; i < 6; i++) { const k = r() * 22 - 11; x.fillStyle = `rgb(${32 + k},${116 + k},${138 + k})`; x.fillRect((i * w) / 6 + 1.5, (j * w) / 12 + 1.5, w / 6 - 3, w / 12 - 3); } eskit(c, x, 1604, 0.1); return c; };
const yaziL = (w, h, zemin, cer, L) => { const [c, x] = tuval(w, h); x.fillStyle = zemin; x.fillRect(0, 0, w, h); if (cer) { x.strokeStyle = cer; x.lineWidth = h * 0.05; x.strokeRect(h * 0.06, h * 0.06, w - h * 0.12, h - h * 0.12); } x.textAlign = "center"; x.textBaseline = "middle"; for (const [t, X, Y, b, k, en] of L) { x.font = `700 ${b}px Arial, sans-serif`; x.fillStyle = k; x.fillText(t, X * w, Y * h, en * w); } return c; };
const pirinc = () => { const [c, x] = tuval(192, 256), r = rasgele(9); x.fillStyle = "#a88a45"; x.fillRect(0, 0, 192, 256); x.strokeStyle = "#6a5426"; x.lineWidth = 5; x.strokeRect(10, 10, 172, 236); x.fillStyle = "rgba(84,64,26,.6)"; for (let i = 0; i < 12; i++) x.fillRect(26, 34 + i * 16, 140 - r() * 14, 3); return c; };
export const ssMalzeme2 = (cep) => soMalzeme("sf", cep, 1601, (Y) => ({ ...tasYuz("sf", cep), sfParke: isle(Mt({ map: doku(Y(parke()), { tam: true }), roughness: 0.95 }), "puruzlu", { uv: [4, 4], guc: 0.3, kabart: 0.5, doy: 0.04 }), sfKup: isle(Mt({ map: doku(Y(kup()), { tam: true }), roughness: 0.92 }), "puruzlu", { uv: [4, 4], guc: 0.3, kabart: 0.6, doy: 0.04 }), sfCini: Mt({ map: doku(Y(cini()), { tam: true }), roughness: 0.32 }), sfKubbe: Mt({ roughness: 0.75 }),
  sfTabela: levhaM(yaziL(1024, 190, "#1f5240", "#c9b26a", [["Hz. MUHAMMED'in (S.A.V.) TORUNLARINDAN", 0.5, 0.34, 46, "#ece6cf", 0.8], ["ŞEYH SEYYİD SEYFULLAH Hz.", 0.5, 0.69, 60, "#f2ecd8", 0.72]]), cep, { roughness: 0.4 }), sfSokak: levhaM(yaziL(512, 340, "#b3282d", null, [["SEYFULLAH", 0.36, 0.2, 68, "#f5f0ec", 0.64], ["EFENDİ", 0.25, 0.45, 68, "#f5f0ec", 0.42], ["SOKAĞI", 0.2, 0.68, 34, "#f5f0ec", 0.32]]), cep, { roughness: 0.4 }), sfPirinc: levhaM(pirinc(), cep, { roughness: 0.35, metalness: 0.5 }) }));
