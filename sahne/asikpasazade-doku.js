// Âşıkpaşazâde (Âşık Paşa Camii haziresi): renkler ve levhalar (tamamı çizim). Renkler Karakalem'in Commons'taki fotoğraflarından (CC BY-SA 4.0).
import { doku, rasgele, tuval } from "./dokular.js";
import { eskit } from "./bursa-ortak.js";
import { isle } from "./foto.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { soMalzeme } from "./surici-orgu.js";
import { tasYuz } from "./hazire-tas-ortak.js";
import { oymaM } from "./cimcime-ortak.js";
import { oyma, bant, hat, kirp, daire, palmet, dal } from "./hudavend-hatun-oyma.js";
import { renk } from "./yapi.js";

export const R = {
  kufeki: T_(["#d3cdc1", "#cbc5b8", "#dad5ca", "#c6bfb1"]), harc: renk("#aca596"), sove: T_(["#c2bbac", "#b8b1a1", "#cbc5b7"]), duvar: T_(["#c2b89f", "#b8ad93", "#cbc2ab", "#aea38a", "#bdb297"]), duvarH: renk("#8e8571"), harpusta: renk("#87816f"), petek: renk("#dbd6cb"), tugla: T_(["#a9674f", "#9b5b46", "#b4745b"]), tuglaH: renk("#c4ab98"),
  istinat: T_(["#7d766a", "#6e675c", "#8b8476", "#625c52"]), istinatH: renk("#4e483f"), kapak: T_(["#a29c8f", "#938d80"]), plak: T_(["#b4b2ac", "#a5a39c", "#c0beb8", "#999790"]), derz: renk("#6d685e"), toprak: renk("#5a4637"), cakil: T_(["#d6d2ca", "#c6c2ba", "#e2dfd8", "#aba69d"]), gazel: T_(["#9a6a43", "#ab7d52", "#84573a", "#b99468"]),
  mermer: T_(["#d0d1d2", "#c4c6c8", "#d9d9d8"]), mermerK: renk("#a5a8ac"), eski: T_(["#a39d90", "#958f82", "#b0aa9d", "#878175"]), koyu: T_(["#79736a", "#6b655c"]), demir: renk("#24282b"), dograma: renk("#6d2f27"), kursun: renk("#8b9299"), kursunK: renk("#4a4e53"), minare: T_(["#cbc5b8", "#c1baab"]),
  apSari: renk("#ecd9a0"), apPembe: renk("#dc8f7f"), cam: renk("#7d8a96"), tul: renk("#e3e6e6"), beyaz: renk("#efeeea"), servi: renk("#4a3b30"), ot: T_(["#6a8a42", "#5a7a38", "#7f9a52"]), yol: renk("#85868a")
};
const kaldirim = () => { const n = 512, [c, x] = tuval(n), r = rasgele(1484); x.fillStyle = "#6b665d"; x.fillRect(0, 0, n, n); const w = n / 8; for (let j = 0; j < 8; j++) for (let i = -1; i < 8; i++) { const k = 196 + r() * 44, X = (i + (j & 1) * 0.5) * w; x.fillStyle = `rgb(${k},${k - 2},${k - 6})`; for (const d of i < 0 ? [0, n] : [0]) x.fillRect(X + d + 2, j * w + 2, w - 4, w - 4); } eskit(c, x, 9, 0.2); return c; };
// Barok taşların dış çizgisi (fotoğraftan ölçüldü): [boydaki yer, en genişe oranla yarı en]. 0 mermer çift, 1 büyük lahdin taşları
const KENAR = [
  [[0, 0.8], [0.045, 0.8], [0.055, 0.74], [0.09, 0.78], [0.13, 0.88], [0.165, 0.86], [0.19, 0.7], [0.215, 0.72], [0.26, 0.88], [0.33, 1], [0.42, 0.98], [0.52, 0.9], [0.6, 0.83], [0.67, 0.75], [0.71, 0.79], [0.75, 0.68], [0.775, 0.67], [0.785, 0.76], [0.805, 0.76], [0.815, 0.62], [0.9, 0.62], [0.93, 0.56], [0.965, 0.4], [0.99, 0.2], [1, 0.02]],
  [[0, 0.52], [0.05, 0.52], [0.06, 0.42], [0.1, 0.42], [0.12, 0.54], [0.2, 0.84], [0.31, 1], [0.44, 0.97], [0.56, 0.87], [0.64, 0.76], [0.7, 0.62], [0.78, 0.55], [0.84, 0.66], [0.88, 0.6], [0.9, 0.42], [0.95, 0.36], [1, 0.34]]
];
export const barokEn = (tip, q) => { const K = KENAR[tip]; let i = 1; while (i < K.length - 1 && K[i][0] < q) i++; const [a, u] = K[i - 1], [b, v] = K[i], t = Math.min(1, Math.max(0, (q - a) / (b - a))), y = t * t * (3 - 2 * t), yap = q > 0.2 && q < 0.7 ? 0.035 * Math.abs(Math.sin(q * 47)) : 0; return u + (v - u) * y - yap; };
// Üç göz (480 x 1024): çiftin satır bölmeli taşı, çiftin dallı taşı, büyük lahdin taşı. Yazılar okunmadığı için satır araları boş bırakıldı
const barokYuz = () => oyma(1440, 1024, (x) => { const G = 480, B = 1000, W = 214;
  for (let k = 0; k < 3; k++) { const tip = k === 2 ? 1 : 0, cx = k * G + G / 2, X = (q, o = 1, d = 0) => cx + o * (barokEn(tip, q) * W - d), Y = (q) => 1012 - q * B, kiv = (q, o, r, s, d = 26) => dal(x, X(q, o, d), Y(q), r, o > 0 ? 0.4 : Math.PI - 0.4, o * s, 8, { n: 3, tur: 5.4, yap: false });
    kirp(x, k * G, 0, G, 1024, () => {
      // Kenar boyunca art arda kıvrılan kenger yaprakları
      const ql = tip ? [0.15, 0.68] : [0.21, 0.7], n = tip ? 10 : 12; for (const o of [-1, 1]) { for (let i = 0; i < n; i++) { const q = ql[0] + ((ql[1] - ql[0]) * (i + 0.5)) / n; palmet(x, X(q, o, 10), Y(q) + 16, -Math.PI / 2 - o * 0.55, 46, 3); } hat(x, Array.from({ length: 40 }, (_, i) => { const q = ql[0] + ((ql[1] - ql[0]) * i) / 39; return [X(q, o, 46), Y(q)]; }), 15, 75); bant(x, Array.from({ length: 40 }, (_, i) => { const q = ql[0] + ((ql[1] - ql[0]) * i) / 39; return [X(q, o, 40), Y(q)]; }), 9); for (const [q, r] of tip ? [[0.17, 26], [0.46, 20], [0.67, 24], [0.83, 24]] : [[0.13, 30], [0.42, 20], [0.55, 18], [0.7, 26]]) kiv(q, o, r, q < 0.2 ? 1 : -1); }
      const alt = tip ? 0.17 : 0.215, ic = (q) => barokEn(tip, q) * W - 58;
      // Alttaki iki sarmal ve aralarındaki damla
      for (const o of [-1, 1]) dal(x, cx + o * 34, Y(alt + 0.035), 24, o > 0 ? Math.PI * 0.9 : 0.1 * Math.PI, o, 8, { n: 3, tur: 5, yap: false }); if (!tip) { palmet(x, cx, Y(0.205), Math.PI / 2, 42, 3); hat(x, [[cx - 160, Y(0.052)], [cx + 160, Y(0.052)]], 9, 225); }
      if (k === 0) for (let i = 0; i < 9; i++) { const q = 0.29 + i * 0.047, e = ic(q); hat(x, [[cx - e, Y(q)], [cx + e, Y(q)]], 5, 226); }
      else if (k === 1) { // boydan boya ince dal, iki yanında yatık uzun yapraklar
        const L = Array.from({ length: 30 }, (_, i) => [cx - 46 + i * 3.2 + Math.sin(i / 5) * 12, Y(0.28 + (i / 29) * 0.4)]); hat(x, L, 6, 214); for (const [i, o, u] of [[4, 1, 120], [7, -1, 90], [10, 1, 104], [13, -1, 100], [16, 1, 92], [19, -1, 96], [22, 1, 70], [25, -1, 74]]) { const [a, b] = L[i], l = Math.min(u, ic(0.28 + (i / 29) * 0.4) - 20 - o * (a - cx)); hat(x, [[a, b], [a + o * l * 0.4, b - 50], [a + o * l, b - 74]], 4, 208); for (const [q, w, v] of [[1.15, 13, 120], [1, 11, 216]]) { x.fillStyle = `rgb(${v},${v},${v})`; x.beginPath(); x.ellipse(a + o * l * 0.66, b - 62, 34 * q, w, o * -0.5, 0, 7); x.fill(); } } }
      else { for (const o of [-1, 1]) bant(x, Array.from({ length: 16 }, (_, i) => { const u = (i / 15) * Math.PI * 0.86; return [cx + o * Math.sin(u) * 74, Y(0.36) + Math.cos(u) * 74]; }), 6); }
      // Kuşak ve sarkan çelenk
      const qk = tip ? 0.52 : 0.745, e = ic(qk) + (tip ? 14 : 34), c0 = Array.from({ length: 19 }, (_, i) => { const v = i / 9 - 1; return [cx + v * e, Y(qk) + (tip ? 74 : 58) * (1 - v * v)]; }); for (const [a, b] of c0) { daire(x, a, b + 3, 14, 70); daire(x, a, b, 12, 205); daire(x, a - 2, b - 2, 6, 245); } if (!tip) { for (const o of [-1, 1]) palmet(x, cx + o * 26, Y(0.755), o > 0 ? 0.3 : Math.PI - 0.3, 46, 3); for (const [q, v] of [[0.775, 226], [0.797, 240], [0.812, 210]]) hat(x, [[cx - 158, Y(q)], [cx + 158, Y(q)]], 8, v); }
      // Tepelik: çiftte çiçek yığını, lahitte iki yandan toplanan perde kıvrımı
      if (!tip) { const r = rasgele(1490 + k); for (let i = 0; i < 80; i++) { const q = 0.835 + r() * 0.14, a = cx + (r() * 2 - 1) * (barokEn(0, q) * W - 14), b = Y(q); daire(x, a + 2, b + 3, 17, 70); daire(x, a, b, 15, 200); for (let j = 0; j < 6; j++) { const u = j * 1.05; daire(x, a + Math.cos(u) * 8, b + Math.sin(u) * 8, 4.6, 238); } } } else for (const o of [-1, 1]) for (let i = 0; i < 4; i++) bant(x, [[cx + o * (12 + i * 15), Y(0.88)], [cx + o * (20 + i * 20), Y(0.8)], [cx + o * (8 + i * 9), Y(0.71 - i * 0.012)]], 8);
    }); }
}, { zemin: 172, dip: 0.72, isik: 0.62, tohum: 1489, leke: 0.32, yum: 2, ton: [251, 251, 249], sonra: (c, y, w, h, r) => { for (let i = 0; i < 260; i++) { const X = r() * w, Y = r() * h, b = 30 + r() * 200, q = 2 + r() * 10, g = c.createLinearGradient(0, Y, 0, Y + b), k = r() < 0.75 ? "58,60,58" : "255,255,250"; g.addColorStop(0, `rgba(${k},${0.04 + r() * 0.12})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(X, Y, q, b); } } });
export const aqMalzeme = (cep) => soMalzeme("aq", cep, 1484, (Y) => ({ ...tasYuz("aq", cep), aqBar: oymaM(barokYuz(), cep, false, { roughness: 0.9, ...(cep ? {} : { bumpScale: 2.2 }) }), aqYol: isle(Mt({ map: doku(Y(kaldirim()), { tam: true }), roughness: 0.95 }), "puruzlu", { uv: [4, 4], guc: 0.3, kabart: 0.5, doy: 0.04 }) }));
