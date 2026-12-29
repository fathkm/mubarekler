// Molla Gürânî Kabri: renkler, damarlı mermer ve levhalar (tamamı çizim). Renkler Kadı Kadı'nın Commons'taki fotoğraflarından (CC BY 2.0).
import { doku, rasgele, tuval } from "./dokular.js";
import { levhaM } from "./cimcime-ortak.js";
import { eskit } from "./bursa-ortak.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { soMalzeme } from "./surici-orgu.js";
import { tasYuz } from "./hazire-tas-ortak.js";
import { renk } from "./yapi.js";

export const R = {
  mermer: T_(["#a9a9a4", "#9b9c98"]), harc: renk("#77766f"), sahide: T_(["#aca799", "#9f9b8f", "#b6b1a3", "#979388"]), eski: renk("#8d8772"), yesil: renk("#1f3b2e"), levha: [renk("#a4a8ab"), renk("#a09c94")], kapak: renk("#a3a49f"), taban: T_(["#8e8d86", "#99978f"]), koyu: renk("#24282a"), demir: renk("#1c2426"),
  kaya: renk("#948d7c"), set: renk("#a29c8b"), toprak: renk("#6d6045"), ot: T_(["#5d8433", "#6f9a3e", "#4c6f2b", "#85a850", "#577a35"])
};
// Dikey damarlı mermer (döşenir): gri-mavi akıntılar
const damar = () => { const n = 512, [c, x] = tuval(n), r = rasgele(893); x.fillStyle = "#e9e9e7"; x.fillRect(0, 0, n, n); for (let i = 0; i < 90; i++) { const X = r() * n, w = 1 + r() ** 2 * 16, a = 0.05 + r() * 0.16; x.strokeStyle = r() < 0.7 ? `rgba(70,80,92,${a})` : `rgba(255,255,252,${a * 1.6})`; x.lineWidth = w; for (const o of [-n, 0, n]) { x.beginPath(); for (let y = 0; y <= n; y += 16) x.lineTo(X + o + Math.sin((y / n) * 2 * Math.PI + i) * (3 + w * 0.5), y); x.stroke(); } } eskit(c, x, 894, 0.2); return c; };
const zemin = (w, h, ta, th) => { const [c, x] = tuval(w, h), r = rasgele(th); x.fillStyle = ta; x.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(${r() < 0.5 ? "255,255,250" : "60,58,50"},.05)`; x.beginPath(); x.ellipse(r() * w, r() * h, 20 + r() * 100, 8 + r() * 30, r() * 3, 0, 7); x.fill(); } return [c, x]; };
const ad = () => { const [c, x] = zemin(512, 324, "#a7a397", 5); x.textAlign = "center"; x.textBaseline = "middle"; for (const [d, k] of [[2, "rgba(235,232,220,.5)"], [0, "#23263c"]]) { x.fillStyle = k; x.font = "500 52px 'Trebuchet MS', Verdana, sans-serif"; x.fillText("MOLLA GÜRANİ", 256 + d, 74 + d, 372); x.fillText("HAZRETLERİNİN", 256 + d, 160 + d, 420); x.fillText("TÜRBESİ", 256 + d, 246 + d, 232); } x.fillStyle = "#4c4a42"; for (const [a, b] of [[34, 40], [478, 40], [34, 284], [478, 284]]) { x.beginPath(); x.arc(a, b, 5, 0, 7); x.fill(); } return c; };
// Alttaki levhanın yalnız ilk satırı okunuyor
const alt = () => { const [c, x] = zemin(768, 466, "#c4c9d2", 7); x.textAlign = "left"; x.textBaseline = "middle"; x.font = "800 62px 'Trebuchet MS', Verdana, sans-serif"; for (const [d, k] of [[4, "rgba(80,86,98,.8)"], [0, "#e6e9ee"]]) { x.fillStyle = k; x.fillText("FATİH SULTAN MEHMET", 26 + d, 150 + d, 700); } x.fillStyle = "rgba(105,112,124,.45)"; for (let i = 0; i < 3; i++) x.fillRect(34, 236 + i * 66, 690 - i * 60, 5); return c; };
// Kısa çimen (yaklaşık 2 m, döşenir)
const cim = () => { const n = 1024, [c, x] = tuval(n), r = rasgele(1489); x.fillStyle = "#4b5f2e"; x.fillRect(0, 0, n, n); const K = ["#4f6f2a", "#5f8433", "#6d943c", "#44602a", "#7fa04a", "#8a9a55", "#5a6b36"]; for (let i = 0; i < 26000; i++) { const X = r() * n, Y = r() * n, a = r() * 6.283, l = 8 + r() * 18; x.strokeStyle = K[(r() * K.length) | 0]; x.globalAlpha = 0.45 + r() * 0.5; x.lineWidth = 1 + r() * 1.8; for (const o of X < 30 ? [0, n] : [0]) { x.beginPath(); x.moveTo(X + o, Y); x.lineTo(X + o + Math.cos(a) * l, Y + Math.sin(a) * l); x.stroke(); } } x.globalAlpha = 1; eskit(c, x, 1490, 0.16); return c; };
export const mgMalzeme = (cep) => soMalzeme("mg", cep, 1488, (Y) => ({ ...tasYuz("mg", cep), mgCim: Mt({ map: doku(Y(cim()), { tam: true }), roughness: 1 }), mgDamar: Mt({ map: doku(Y(damar()), { tam: true }), roughness: 0.7 }), mgAd: levhaM(ad(), cep, { roughness: 0.75 }), mgLevha: levhaM(alt(), cep, { roughness: 0.6 }) }));
