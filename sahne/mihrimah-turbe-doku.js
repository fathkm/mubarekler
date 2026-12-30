// Mihrimah Sultan Camii avlusundaki türbe (Üsküdar): renkler ve kaplamalar (tamamı çizim). Dayanak: Commons'taki serbest lisanslı fotoğraf.
import { T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { sekizMalzeme } from "./sekiz-ortak.js";
import { doku, rasgele, tuval } from "./dokular.js";
import { isle } from "./foto.js";
import { Mt } from "./bursevi-hayrani-doku.js";

export const R = {
  tas: T_(["#cbc0a7", "#c5b9a0", "#cfc5ae", "#bcaf96", "#c9bda3", "#ccc0a8", "#b4a78e", "#c6baa1"]), harc: renk("#a49c8c"), silme: renk("#b9ae98"), sove: T_(["#cec5b0", "#c4bba6", "#d6cdb8"]), petek: renk("#d9d6cc"), kursun: renk("#9ba3ab"), kursunK: renk("#3c3f43"), alem: renk("#8f9294"), demir: renk("#1f1f1f"),
  sutun: renk("#c4bba6"), baslik: renk("#bdb5a4"), altin: renk("#b48a35"), siva: renk("#cbbfa6"), kapi: renk("#5e2716"), kapiK: renk("#43190d"), ic: T_(["#b3a78f", "#a99c83", "#bcb199"]), avlu: T_(["#968d7a", "#887e6b", "#a0967f"]), seki: T_(["#a89e89", "#998f7a", "#b0a793"]), yer: T_(["#bdb6a8", "#b1aa9c", "#c7c1b4", "#a9a294"]), kutu: renk("#b3a262"),
  camiTas: T_(["#c6bfb0", "#bfb7a7", "#cdc6b8"]), kizil: T_(["#a8695a", "#9d5f51"]), beyaz: T_(["#d3cdc0", "#cbc4b6"]),
  ot: T_(["#5f7d3a", "#6f8d46"])
};
// Yatay damarlı, delikli küfeki: boz kahve şeritler, kısa kümeler hâlinde gözenek
const kufeki = () => {
  const n = 1024, [c, x] = tuval(n), r = rasgele(1547); x.fillStyle = "#efece4"; x.fillRect(0, 0, n, n);
  const el = (X, Y, a, b, f) => { x.fillStyle = f; for (const p of [0, -n, n]) for (const q of [0, -n, n]) { if (X + p + a < 0 || X + p - a > n || Y + q + b < 0 || Y + q - b > n) continue; x.beginPath(); x.ellipse(X + p, Y + q, a, b, 0, 0, 7); x.fill(); } };
  for (let i = 0; i < 420; i++) el(r() * n, r() * n, 50 + r() * 200, 1.5 + r() * 6, `rgba(${r() < 0.66 ? "104,94,76" : "255,253,246"},${0.02 + r() * 0.055})`);
  for (let i = 0; i < 40; i++) el(r() * n, r() * n, 30 + r() * 80, 14 + r() * 46, `rgba(112,102,84,${0.02 + r() * 0.05})`);
  const bant = Array.from({ length: 70 }, () => [r() * n, r() * n, 90 + r() * 260, 6 + r() * 26]);
  for (let i = 0; i < 30000; i++) { const b = bant[(r() ** 1.15 * 70) | 0], k = r() < 0.76, q = 0.5 + r() ** 6 * 2.2; el(k ? b[0] + (r() + r() - 1) * b[2] : r() * n, k ? b[1] + (r() + r() - 1) * b[3] : r() * n, q * (1.3 + r() * 1.9), q * 0.75, r() < 0.84 ? `rgba(66,56,42,${0.14 + r() * 0.36})` : `rgba(255,252,242,${0.2 + r() * 0.3})`); }
  return c;
};
export const mtMalzeme = (cep) => { const M = sekizMalzeme("mt", cep, 1578, { guc: 1.55, mermer: "#f1f1ef", damar: 0.6 }); if (!M.mtKufeki) { M.mtKufeki = M.mtTas; M.mtTas = isle(Mt({ map: doku(kufeki()), roughness: 0.94 }), "tas", { uv: [4, 4], guc: 0.3, kabart: 1.2, doy: 0.06 }); } return M; };
