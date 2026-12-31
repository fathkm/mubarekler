// Hamza Bey Külliyesi: ölçüler, renkler ve kaplamalar (tamamı çizim). Renkler Commons'taki fotoğraftan (Canercangul, CC BY-SA 4.0) ölçülüp güneş ışığına göre açıldı.
import { doku, rasgele, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { eskit, dalliZemin } from "./bursa-ortak.js";
import { renk } from "./yapi.js";
import { T_, D, almasik, orguMat, benek, mermerCiz, kursunCiz, eskimeMat } from "./hamza-bey-orgu.js";

export const MD = 3.2; // örgü resminin duvardaki boyu (metre)
export const R = {
  tugla: T_(["#9a5c42", "#8d5139", "#a5674b", "#824832", "#9d6148"]), kemTas: T_(["#947f69", "#8a7560", "#9f8a72", "#80705c"]), dis: T_(["#9a5e44", "#8c523a", "#a4684c"]),
  mer: renk("#f3f0e8"), demir: renk("#23211f"), derz: renk("#a08a6c"), ahsap: renk("#5e3524"), kursun: renk("#eef1f3"), alci: renk("#f0ebdf"), dip: renk("#8f8271"), oluk: renk("#4b5054")
};
const TG = ["#985a40", "#8b4f37", "#a3654a", "#7f4631"], MOLOZ = ["#65675c", "#777361", "#877c62", "#50544d", "#948768", "#7b7665", "#464a43", "#8b7c5f", "#80725a"], KUF = ["#a8946c", "#b8a47c", "#998660", "#b09b74", "#c2b08a"];
const CIZ = {
  moloz: () => almasik({ tohum: 1461, kat: 8, tasP: 0.54, tug: 2, tas: MOLOZ, tugla: TG, derz: "#a18a6b", kaba: 1, dikT: 0.95, w0: 74, w1: 168, tugK: 0.42, yakin: 0.18, cesit: 0.72 }),
  kufeki: () => almasik({ tohum: 1462, kat: 8, tasP: 0.6, tug: 2, tas: KUF, tugla: TG, derz: "#a18a6b", kaba: 0.22, dikT: 1, w0: 105, w1: 180, delik: 3, tugK: 0.46 }),
  zikzak() { // cami bitişiğindeki türbenin kemer üstü: yatay tuğlalar arasında zikzak dizili tuğla
    const n = 1024, [c, x] = tuval(n), [h, y] = tuval(n), r = rasgele(1463); x.fillStyle = "#c49c72"; x.fillRect(0, 0, n, n); y.fillStyle = "#6e6e6e"; y.fillRect(0, 0, n, n); const N = 9, P = n / N, a = 64;
    for (let j = 0; j < N; j++) { for (const e of [8, P * 0.5]) for (let i = 0; i < n / a; i++) for (const s of [0, 1]) { const Y = j * P + e + 8, x0 = i * a + s * 32, d = s ? -1 : 1, yy = [Y + 26, Y], k = TG[(r() * 4) | 0]; for (const [q, f] of [[x, k], [y, "#c0c0c0"]]) { q.strokeStyle = f; q.lineWidth = 9; q.lineCap = "butt"; q.beginPath(); q.moveTo(x0 + 1.5, d > 0 ? yy[0] : yy[1]); q.lineTo(x0 + 30.5, d > 0 ? yy[1] : yy[0]); q.stroke(); } }
      for (const e of [0, P * 0.46]) for (let i = 0; i < 10; i++) { const X = i * 102.4 + (j % 2) * 40, k = TG[(r() * 4) | 0]; for (const [q, f] of [[x, k], [y, "#c8c8c8"]]) { q.fillStyle = f; q.fillRect(X, j * P + e, 96, 9); } } }
    eskit(c, x, 1464, 0.16); return [c, h]; },
  alciCam(cember) { // alçı şebekeli tepe penceresi: çift sıra yuvarlak cam, çevresinde ince bordür
    const w = 256, h = 512, [c, x] = tuval(w, h); x.fillStyle = "#e9e4d6"; x.fillRect(0, 0, w, h); x.fillStyle = "#5f6f73"; const d = (X, Y, q) => { x.beginPath(); x.arc(X, Y, q, 0, 7); x.fill(); };
    if (cember) { for (let j = 0; j < 7; j++) for (const s of [-1, 1]) { d(w / 2 + s * 44, 46 + j * 76, 37); if (j < 6) { x.beginPath(); x.moveTo(w / 2, 84 + j * 76 - 17); x.lineTo(w / 2 + 11, 84 + j * 76); x.lineTo(w / 2, 84 + j * 76 + 17); x.lineTo(w / 2 - 11, 84 + j * 76); x.fill(); } } for (let j = 0; j < 9; j++) for (const s of [-1, 1]) x.fillRect(w / 2 + s * 106 - 13, 10 + j * 57, 26, 47); }
    else for (let j = 0; j < 11; j++) for (let i = 0; i < 6; i++) d(20 + i * 46 + (j % 2) * 23 - 10, 20 + j * 48, 19);
    return c; },
  cini() { const w = 512, h = 128, [c, x] = tuval(w, h); x.fillStyle = "#1d4f7c"; x.fillRect(0, 0, w, h); dalliZemin(x, w, h, 32, 7, { dal: "#e8ede8", yaprak: ["#3aa1a8", "#dfe8e4"], cicek: ["#e8ede8", "#3aa1a8", "#1d4f7c"], kalin: 3 }); x.strokeStyle = "#dfe8e4"; x.lineWidth = 6; x.strokeRect(0, 3, w, h - 6); return c; },
  kapi() { // iki kanatlı, tablalı ahşap kapı
    const w = 256, h = 512, [c, x] = tuval(w, h), r = rasgele(1466); x.fillStyle = "#6d2f1c"; x.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { x.fillStyle = `rgba(30,10,4,${r() * 0.12})`; x.fillRect(r() * w, 0, 1 + r() * 3, h); } for (const X of [0, 128]) { for (const [y, H] of [[20, 130], [170, 170], [360, 132]]) { x.fillStyle = "#4b1d10"; x.fillRect(X + 18, y, 92, H); x.fillStyle = "#7c3a24"; x.fillRect(X + 26, y + 8, 76, H - 16); x.strokeStyle = "rgba(255,210,170,.22)"; x.lineWidth = 3; x.strokeRect(X + 26, y + 8, 76, H - 16); } } x.fillStyle = "#1e0b05"; x.fillRect(125, 0, 6, h); x.fillStyle = "#c7a04c"; x.beginPath(); x.arc(142, 262, 7, 0, 7); x.fill(); return c; }
};
let onbellek = null; unutulacak(() => (onbellek = null));
export function hbMalzeme() {
  if (onbellek) return onbellek; const t = (c) => doku(c), tk = (c) => doku(c, { tekrar: false }), taslik = (m, o = {}) => isle(m, "tas", { uv: [MD, MD], guc: 0.3, kabart: 0.45, doy: 0.2, ...o });
  return (onbellek = {
    hbMoloz: taslik(orguMat(D, CIZ.moloz(), 3)), hbKufeki: taslik(orguMat(D, CIZ.kufeki(), 3)), hbZikzak: orguMat(D, CIZ.zikzak(), 2.4), hbTas: D({ map: t(benek(1467, 0.24)), roughness: 0.95 }),
    hbMermer: isle(D({ map: t(mermerCiz(1468)), roughness: 0.6 }), "mermer", { uv: [2, 2], guc: 0.35, kabart: 0.4, doy: 0.2 }), hbKursun: D({ map: t(kursunCiz(1469)), roughness: 0.56, metalness: 0.3 }), hbDemir: D({ color: "#ffffff", roughness: 0.5, metalness: 0.45 }),
    hbCam: D({ color: "#161c1f", roughness: 0.14, metalness: 0.15 }), hbCamA: D({ color: "#3b474a", roughness: 0.16, metalness: 0.15 }), hbAlci: D({ map: tk(CIZ.alciCam(1)), roughness: 0.75 }), hbAhsap: D({ map: t(benek(1470, 0.12)), roughness: 0.6 }), hbTugG: orguMat(D, almasik({ tohum: 1471, n: 512, kat: 14, tasP: 0.02, tug: 1, tas: ["#c49c72"], tugla: TG, derz: "#c49c72", tugK: 0.7, tugW: 102, kaba: 0, dikT: 0, w0: 200, w1: 300 }), 2), hbKapi: D({ map: tk(CIZ.kapi()), roughness: 0.5 }), hbCini: D({ map: t(CIZ.cini()), roughness: 0.3 }), hbEski: eskimeMat(1472), hbYap: D({ roughness: 0.95 })
  });
}
