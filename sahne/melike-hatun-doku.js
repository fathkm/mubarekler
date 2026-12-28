// Melike Hatun kabri: renkler ve kaplamalar (tamamı çizim). Dayanak: Commons'taki dört fotoğraf (Sadrettin, 2023, CC BY-SA 4.0).
import { doku, rasgele, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { lekele } from "./fatih.js";
import { sarma } from "./bursa-ortak.js";
import { gozenekDoku } from "./uc-kumbetler-orgu.js";
import { Mt, T_, tek } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { kirMalzeme } from "./akdede-orgu.js";

export const R = {
  moloz: T_(["#8c857c", "#7f7870", "#968f86", "#857b70", "#76695d", "#9a9187", "#8a8076", "#6d5c4d", "#807a73"]), kose: T_(["#948b82", "#8a7f77", "#7e726b", "#9c948a"]), harc: renk("#ab9888"), kahve: T_(["#5b493b", "#6a5642", "#4f4138", "#6b5640", "#5f4d44"]), kizil: T_(["#6b4a3e", "#7a5547", "#5c4a38"]),
  acik: T_(["#a89d95", "#a0958d", "#b0a69d", "#a3978e", "#aca199"]), koyu: T_(["#7f736b", "#86796f", "#766a62", "#8b7f75", "#7a6d66"]), derz: renk("#9b8f85"), harp: T_(["#a3958d", "#998b83", "#ab9d95"]),
  zemin: T_(["#968b84", "#8d827b", "#9d938c", "#92867f", "#887c75"]), granit: T_(["#8f8580", "#978d88"]), pano: renk("#4a3a33"), mermer: renk("#c3c9ca"), demir: renk("#191b1c"), bronz: renk("#4b4338"), ahsap: renk("#3a2f27"), yes: T_(["#5a7a3c", "#6d8c49", "#486632", "#7d9456"]), ot: T_(["#b09a63", "#9c8750", "#c2ad78"])
};
const leke = (x, w, h, r, n, c, a) => { for (let i = 0; i < n; i++) { const X = r() * w, Y = r() * h, q = 10 + r() * 46, m = 11, f = r() * 6; x.fillStyle = `rgba(${c},${a * (0.5 + r() * 0.5)})`; x.beginPath(); for (let k = 0; k < m; k++) { const t = (k / m) * 6.283, e = q * (0.65 + 0.5 * Math.abs(Math.sin(k * 2.3 + f))); x.lineTo(X + e * 1.3 * Math.cos(t), Y + e * Math.sin(t)); } x.closePath(); x.fill(); } };
// Dökük, kirli badana
const siva = () => { const n = 768, [c, x] = tuval(n), r = rasgele(1646); x.fillStyle = "#c6c2b8"; x.fillRect(0, 0, n, n); lekele(x, n, n, 61, 0.3); leke(x, n, n, r, 16, "150,142,128", 0.6); leke(x, n, n, r, 9, "112,102,90", 0.45); for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(70,64,56,${r() * 0.16})`; x.fillRect(r() * n, 0, 2 + r() * 12, n * (0.1 + r() * 0.7)); } for (let i = 0; i < 26; i++) { x.strokeStyle = "rgba(70,62,54,.4)"; x.lineWidth = 0.7 + r(); let X = r() * n, Y = r() * n; x.beginPath(); x.moveTo(X, Y); for (let k = 0; k < 6; k++) { X += (r() - 0.5) * 50; Y += r() * 34; x.lineTo(X, Y); } x.stroke(); } return c; };
// Sekizgen baş taşının yüzü: satır kartuşları; yazı okunamadığından içleri dal bezemesi
const tas = (kab) => { const w = 160, h = 768, [c, x] = tuval(w, h); x.fillStyle = kab ? "#6c6c6c" : "#d9dedd"; x.fillRect(0, 0, w, h); if (!kab) lekele(x, w, h, 795, 0.24); const m = kab ? "#dedede" : "#c2c8c7", d = kab ? "#dedede" : "#aab2b2"; for (let j = 0; j < 3; j++) { x.strokeStyle = d; x.lineWidth = 6; x.strokeRect(12, 22 + j * 222, w - 24, 210); for (let k = 0; k < 2; k++) sarma(x, w / 2, 76 + j * 222 + k * 102, 46, k % 2 ? 1 : -1, { dal: d, yaprak: [d, m], cicek: [m, d, m], kalin: 5, bas: j + k }); } if (!kab) { const g = x.createLinearGradient(0, 0, 0, 90); g.addColorStop(0, "rgba(70,72,66,.4)"); g.addColorStop(1, "rgba(70,72,66,0)"); x.fillStyle = g; x.fillRect(0, 0, w, 90); } return c; };
// Yerdeki ıslaklık lekeleri (saydam)
const islak = () => { const n = 512, [c, x] = tuval(n), r = rasgele(77); leke(x, n, n, r, 34, "46,36,32", 0.42); return c; };
let onb = null; unutulacak(() => (onb = null));
export function mhMalzeme() {
  if (onb) return onb; const gz = gozenekDoku(), I = (o, f, k) => isle(Mt({ map: gz, ...o }), f, { uv: [4, 4], doy: 0.12, ...k });
  return (onb = {
    mhTas: I({ roughness: 0.96 }, "tas", { guc: 0.85, kabart: 1.5, buyut: 0.45 }), mhHarc: I({ roughness: 1 }, "siva", { guc: 0.6, kabart: 1 }), mhZemin: I({ roughness: 0.75 }, "puruzlu", { guc: 0.4, kabart: 0.5 }), mhGranit: I({ roughness: 0.6 }, "puruzlu", { guc: 0.35, kabart: 0.3 }), mhMermer: I({ roughness: 0.7 }, "mermer", { guc: 0.4, kabart: 0.4 }),
    mhYazi: Mt({ map: doku(tas(0), { tekrar: false }), bumpMap: doku(tas(1), { renk: false, tekrar: false }), bumpScale: 5, roughness: 0.72 }), mhSiva: isle(Mt({ map: doku(siva()) }), "siva", { uv: [4, 4], guc: 0.5, kabart: 0.9, doy: 0.08 }), mhAhsap: I({ roughness: 0.9 }, "ahsap", { uv: [2, 2], guc: 0.9, kabart: 1 }), mhDemir: Mt({ roughness: 0.42, metalness: 0.4 }), mhCam: Mt({ color: "#59646a", roughness: 0.12, metalness: 0.35 }), mhKara: Mt({ color: "#0d0c0b", roughness: 1 }), mhOt: Mt({ roughness: 0.9 }), mhBoya: Mt({ roughness: 0.7 }),
    vKmhIslak: tek(islak(), { transparent: true, depthWrite: false, roughness: 0.35, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }), vKmh: kirMalzeme(393, { ak: 1, nem: 1.1, sol: 0.7 })
  });
}
