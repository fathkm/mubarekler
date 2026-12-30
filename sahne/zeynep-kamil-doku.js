// Zeynep Hanım ve Yusuf Kâmil Paşa Türbesi: renkler ve kaplamalar (tamamı çizim). Dayanak: Commons'taki iki serbest fotoğraf.
import { doku } from "./dokular.js";
import { cz, kivrim } from "./barok-ortak.js";
import { Ic, Mt, T_ } from "./bursevi-hayrani-doku.js";
import { soMalzeme } from "./surici-orgu.js";
import { renk } from "./yapi.js";
import { mermerM, yerM } from "./pasa-ortak.js";
import { icMalz } from "./pasa-ic.js";
import { gulce } from "./sahabe-ortak.js";
import { kupTasT, duvarT } from "./dort-turbe-ortak.js";

export const R = {
  tas: T_(["#d6d4cf", "#cbc9c4", "#dfddd8", "#c2c0bb"]), harc: renk("#a7a49d"), siva: renk("#ecb868"), mermer: T_(["#d3cbbc", "#c8c0b1", "#dcd5c7", "#beb6a8"]), kursun: renk("#a3adb6"), kursunK: renk("#6d747b"), demir: renk("#c9cdcb"), dograma: renk("#4f5a50"), kapi: renk("#6a4428"), ot: T_(["#5a7f36", "#6e9444", "#47692b", "#80a350"]), cit: T_(["#3f6a30", "#527f3b", "#345a28", "#66934a"]),
  altin: renk("#a87848"), altinK: renk("#8a5a30"), perde: renk("#b98a52"), krem: renk("#d8c293"), mor: renk("#9b8175"), morK: renk("#6f5a53"), mavi: renk("#b9c6cc"), lac: renk("#23264a"), bordo: renk("#7c1a2e"), visne: renk("#431722"), serit: renk("#b9b096"), sari: renk("#d9b94a"), fes: renk("#a02430"), pirinc: renk("#c0a05c"), hali: [0.95, 0.42, 0.9]
};
const AK = ["#b1aeb3", "#85848f", "#5b5863"], KR = "#d8bb7c", MR = "#a18a7e", MK = "#6f5b54";
// Yuvarlak dilimli kıvrık yaprak: kök X,Y; t yön; R boy
const akantus = (x, X, Y, t, R, [ac, or, ko], s = 1) => { x.save(); x.translate(X, Y); x.rotate(t); x.scale(R / 100, (s * R) / 100); for (const [f, k] of [[ko, 1.12], [or, 0.96], [ac, 0.55]]) { x.fillStyle = f; for (let i = 0; i < 7; i++) { const p = i / 6, q = 25 * (1 - 0.62 * p), cy = -18 * Math.sin(p * 2.6); for (const e of [-1, 1]) { x.beginPath(); x.ellipse(p * 90 + 7, cy + e * q * 0.62, q * 0.82 * k, q * 0.42 * k, e * 0.8, 0, 7); x.fill(); } } x.beginPath(); x.ellipse(100, -8, 13 * k, 7 * k, 0.5, 0, 7); x.fill(); } x.restore(); };
const cerc = (x, a, b, c, d, w, r) => { x.lineWidth = w; x.strokeStyle = r; x.strokeRect(a, b, c - a, d - b); };
const kose = (x, X, Y, sx, k) => { x.save(); x.translate(X, Y); x.scale(sx, 1); akantus(x, 4, 8, 0.1, 74 * k, AK); akantus(x, 8, 4, 1.45, 80 * k, AK, -1); akantus(x, 6, 6, 0.8, 58 * k, AK); kivrim(x, 24 * k, 24 * k, 15 * k, 2.6, 6.9, 5, AK[2]); x.restore(); };
// Kıvrık yaprak tacı: ortadan iki yana
const tac = (x, X, Y, W, k = 1) => { for (const s of [-1, 1]) { x.save(); x.translate(X, Y); x.scale(s, 1); for (let i = 0; i < 4; i++) { const t = i / 4; akantus(x, W * t * 0.9, -34 * k * (1 - t), 0.12 + t * 0.12, W * 0.33, AK); kivrim(x, W * (t + 0.12), 6 + 10 * t, 12 * k, 2.6, 6.4, 4, AK[2]); } x.restore(); } x.fillStyle = AK[2]; gulce(x, X, Y - 26 * k, 24 * k, 8); };
// Duvar yüzü (en 2.24 m, boy 3.3 m); cap: çapraz yüzlerdeki çift panolu düzen
const yuzT = (cap) => cz(640, 944, KR, (x, w, h, r) => {
  const G = x.createLinearGradient(0, 0, 0, h); G.addColorStop(0, "rgba(120,86,40,.16)"); G.addColorStop(0.5, "rgba(255,240,200,.1)"); G.addColorStop(1, "rgba(130,96,60,.14)"); x.fillStyle = G; x.fillRect(0, 0, w, h);
  x.fillStyle = MR; x.fillRect(0, 0, 40, h); x.fillRect(w - 40, 0, 40, h); x.fillRect(0, 0, w, 22); for (const [a, c] of [[10, "#d6c0a4"], [30, MK]]) cerc(x, a, -20, w - a, h + 20, 4, c);
  cerc(x, 44, 26, w - 44, h - 12, 5, "#e6d6ae"); cerc(x, 58, 40, w - 58, h - 26, 7, MR); cerc(x, 66, 48, w - 66, h - 34, 2, MK);
  for (const s of [-1, 1]) kose(x, s < 0 ? 72 : w - 72, 54, -s, 1.25);
  if (cap) { tac(x, w / 2, 262, 226, 1.1); cerc(x, 96, 296, w - 96, 604, 9, MR); cerc(x, 104, 304, w - 104, 596, 3, "#efe0ba"); cerc(x, 90, 290, w - 90, 610, 2, MK); } else tac(x, w / 2, 214, 200, 0.95);
  for (let i = 0; i < 5000; i++) { x.fillStyle = r() < 0.5 ? "rgba(90,60,30,.06)" : "rgba(255,250,225,.08)"; x.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3); }
}, 1881);
const dadoT = () => cz(640, 272, "#a39585", (x, w, h, r) => { for (let i = 0; i < 26; i++) { x.strokeStyle = `rgba(110,92,78,${0.05 + r() * 0.1})`; x.lineWidth = 1 + r() * 4; x.beginPath(); const y = r() * h; x.moveTo(0, y); x.bezierCurveTo(w * 0.3, y - 50 * r(), w * 0.6, y + 60 * r(), w, y - 20); x.stroke(); } x.fillStyle = MR; x.fillRect(0, 0, w, 16); x.fillStyle = MK; x.fillRect(0, h - 26, w, 26); cerc(x, 40, 40, w - 40, h - 48, 10, "#8d796c"); cerc(x, 50, 50, w - 50, h - 58, 3, "#d7cab4"); }, 1882);
const frizT = () => cz(640, 128, "#c9b596", (x, w, h) => { x.fillStyle = MR; x.fillRect(0, 0, w, 12); x.fillRect(0, h - 12, w, 12); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { x.save(); x.translate(80 + i * 160, h / 2); x.scale(s, 1); akantus(x, 4, 12, -0.15, 66, AK); kivrim(x, 44, 14, 17, 2.4, 6.6, 6, AK[1]); x.restore(); } x.fillStyle = AK[2]; for (let i = 0; i < 4; i++) gulce(x, 80 + i * 160, h / 2, 17, 8); }, 1883);
// Tavan dilimi: kenarlarda örgülü kuşak, ortada dilimli çerçeve içinde çiçek
const dilimT = () => cz(512, 768, "#c8b08a", (x, w, h) => {
  const e = (y) => (w / 2) * Math.cos((1 - y / h) * 1.5472);
  for (const s of [-1, 1]) { for (const [d, l, c] of [[0, 54, MK], [0, 44, "#b39c86"], [31, 3, "#e6d6ae"]]) { x.strokeStyle = c; x.lineWidth = l; x.beginPath(); for (let y = 0; y <= h; y += 12) x.lineTo(w / 2 + s * Math.max(0, e(y) - 20 - d), y); x.stroke(); } x.fillStyle = "#6c6f82"; for (let y = 150; y < h; y += 34) { x.beginPath(); x.ellipse(w / 2 + s * (e(y) - 20), y, 7, 13, s * 0.4, 0, 7); x.fill(); } }
  const D = (k) => { x.beginPath(); const Y = h - 60, a = 150 * k; x.moveTo(w / 2 - a, Y + (k - 1) * 90); x.lineTo(w / 2 - a, Y - 150 * k); x.quadraticCurveTo(w / 2 - a, Y - 225 * k, w / 2 - a * 0.5, Y - 235 * k); x.quadraticCurveTo(w / 2 - a * 0.45, Y - 330 * k, w / 2, Y - 350 * k); x.quadraticCurveTo(w / 2 + a * 0.45, Y - 330 * k, w / 2 + a * 0.5, Y - 235 * k); x.quadraticCurveTo(w / 2 + a, Y - 225 * k, w / 2 + a, Y - 150 * k); x.lineTo(w / 2 + a, Y + (k - 1) * 90); x.closePath(); };
  x.fillStyle = "#d9c69c"; D(1); x.fill(); x.strokeStyle = MK; x.lineWidth = 8; x.stroke(); x.strokeStyle = "#e9dbb6"; x.lineWidth = 3; D(0.93); x.stroke();
  tac(x, w / 2, h - 150, 118, 1); for (const [X, Y, q] of [[0, -260, 34], [-44, -222, 22], [44, -222, 22]]) { x.fillStyle = AK[q > 30 ? 2 : 1]; gulce(x, w / 2 + X, h + Y, q, 9); }
}, 1884);
const gobekT = () => cz(256, 256, "#b39c86", (x) => { for (const [q, c] of [[122, MK], [112, "#d9c69c"], [84, "#8a8fa2"], [76, "#d9c69c"]]) { x.fillStyle = c; x.beginPath(); x.arc(128, 128, q, 0, 7); x.fill(); } for (let i = 0; i < 8; i++) akantus(x, 128, 128, (i / 8) * 6.2832, 66, AK); }, 1885);
// Yeşil zeminde sarı zikzak ve yaprak sıraları
const ortuT = () => cz(768, 768, "#2b5c3b", (x, w, h, r) => { x.save(); x.transform(0, 1, 0.6667, 0, 0, 0); const zig = (y, a, c, l) => { x.strokeStyle = c; x.lineWidth = l; x.beginPath(); for (let i = -1; i <= 25; i++) x.lineTo(i * 32, y + (i % 2 ? a : -a)); x.stroke(); }; for (let i = -1; i < 10; i++) { const y = i * 128; zig(y + 12, 20, "#24563a", 30); zig(y + 12, 20, "#a3a95c", 6); zig(y + 34, 20, "#7fa45e", 5); zig(y - 12, 20, "#b5ad5c", 4); zig(y + 74, 20, "#2d6644", 12); for (let k = 0; k < 25; k++) { x.fillStyle = "#a9ab5e"; x.beginPath(); x.ellipse(k * 32, y + 74 + (k % 2 ? 20 : -20), 4, 13, k % 2 ? 0.5 : -0.5, 0, 7); x.fill(); } } x.restore(); for (let i = 0; i < 9000; i++) { x.fillStyle = r() < 0.5 ? "rgba(10,40,20,.1)" : "rgba(240,240,180,.07)"; x.fillRect(r() * w, r() * h, 2, 1); } }, 1886);
// Pencereden görünen bulanık bahçe: üstte aydınlık, altta koyu yeşil
const bahceT = () => cz(256, 512, "#dfeee4", (x, w, h, r) => { for (let i = 0; i < 620; i++) { const Y = h * r() ** 0.75, q = 7 + r() * 26, k = Y / h; x.fillStyle = r() < 0.25 - k * 0.16 ? "rgba(236,246,238,.5)" : `hsla(${100 + r() * 36},${14 + r() * 14}%,${66 - k * 36 + r() * 14}%,.42)`; x.beginPath(); x.ellipse(r() * w, Y, q, q * 0.6, r() * 3, 0, 7); x.fill(); } }, 1891);
const levhaT = (L, z, k) => cz(384, 256, z, (x, w, h) => { cerc(x, 10, 10, w - 10, h - 10, 4, k); x.fillStyle = "#2c2720"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = "700 52px Georgia, serif"; L.forEach((t, i) => x.fillText(t, w / 2, h / 2 + (i - (L.length - 1) / 2) * 66, w - 50)); }, 1887);

export const zykMalzeme = (cep) => soMalzeme("zyk", cep, 1880, (Y) => ({
  zykMermer: mermerM(Y, 1888, "#f4f1ea", 0.6), zykBlok: yerM(Y, duvarT(1889, ["#d6cec0", "#ccc4b6", "#ddd6c9"], "#9d968a", { sira: 6, en: [300, 520], leke: 0.42, akinti: 40 })), zykYol: yerM(Y, kupTasT(1890, [186, 180, 170], { sira: 10, en: [90, 170], derz: "#9a948a" })),
  ...icMalz("Zyk", cep, Y, { Yuz: { tek: yuzT(0), o: { roughness: 0.9 } }, Kose: { tek: yuzT(1), o: { roughness: 0.9 } }, Dado: { tek: dadoT(), o: { roughness: 0.6 } }, Friz: { cok: frizT(), o: { roughness: 0.9 } }, Dilim: { tek: dilimT(), o: { roughness: 0.92 } }, Gobek: { tek: gobekT(), o: { roughness: 0.92 } }, Ortu: { cok: ortuT(), o: { roughness: 0.8 } }, Levha1: { tek: levhaT(["YUSUF KÂMİL", "PAŞA"], "#a98f5c", "#6b5426"), o: { roughness: 0.35, metalness: 0.3 } }, Levha2: { tek: levhaT(["ZEYNEP", "HANIM"], "#ddd3b6", "#8a7440"), o: { roughness: 0.35, metalness: 0.2 } } }),
  icZykBahce: Ic({ color: "#000", emissive: "#ffffff", emissiveMap: doku(Y(bahceT()), { tekrar: false }), emissiveIntensity: 1, roughness: 0.3 }), icZykCam: Ic({ color: "#1b2322", roughness: 0.12, metalness: 0.2 }), icAltin: Ic({ color: "#b98d45", roughness: 0.32, metalness: 0.7 }), icKristal: Mt({ color: "#eef3f6", roughness: 0.06, metalness: 0.1, transparent: true, opacity: 0.6, emissive: "#ffd9a0", emissiveIntensity: 0.18 }), icAlev: Ic({ color: "#fff1d4", emissive: "#ffd48a", emissiveIntensity: 2.4 })
}));
