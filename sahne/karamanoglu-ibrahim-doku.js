// Karamanoğlu İbrahim Bey Kümbeti ve İmareti (Karaman): kaplamalar (tamamı çizim). Renk ve bezeme dayanağı: Commons'taki Dosseman fotoğrafları (CC BY-SA 4.0).
import { doku, rasgele, tuval } from "./dokular.js";
import { isle } from "./foto.js";
import { blok, eskit } from "./bursa-ortak.js";
import { malzeme, levhaM, yarim } from "./cimcime-ortak.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";

export const R = {
  tas: T_(["#cdba98", "#c5b18d", "#d3c2a3", "#c9b592", "#bfab87", "#d0be9d"]), acik: T_(["#dccfb4", "#d8c9ab"]), silme: renk("#c8b592"), derz: renk("#9d8b6c"), koyu: T_(["#8b7657", "#7f6b4e", "#957f5e"]), mermer: T_(["#a3a3a0", "#969795", "#adaca8"]),
  ahsap: renk("#97602f"), eski: renk("#6a4c35"), dograma: renk("#8a6a35"), demir: renk("#211f1e"), cini: T_(["#3f9a95", "#4aa6a0", "#378c8a"]), kursun: T_(["#8b8d8b", "#7f8280", "#969894"]), beton: renk("#cfcabd"), dal: T_(["#5d5142", "#6b5d4b", "#4c4236"])
};
// Yükseklik çiziminden kabartma: k gri tonlu çizim, dönüş [renk, yükseklik]
export function kabart(w, h, f, { ton = [203, 186, 154], derin = 0.42, tohum = 5 } = {}) {
  const [k, y] = tuval(w, h); y.fillStyle = "#555"; y.fillRect(0, 0, w, h); f(y); const [c, x] = tuval(w, h); x.filter = "blur(1.6px)"; x.drawImage(k, 0, 0); x.filter = "none"; const a = x.getImageData(0, 0, w, h).data, o = x.createImageData(w, h), d = 3, g = (X, Y) => a[(Math.min(h - 1, Math.max(0, Y)) * w + Math.min(w - 1, Math.max(0, X))) * 4];
  for (let Y = 0; Y < h; Y++) for (let X = 0; X < w; X++) { const v = g(X, Y) / 255, e = (g(X, Y) - g(X - d, Y - d)) / 255, s = (1 - derin) + derin * Math.min(1, v * 1.25) + e * 0.55, i = (Y * w + X) * 4; for (let t = 0; t < 3; t++) o.data[i + t] = ton[t] * s; o.data[i + 3] = 255; }
  x.putImageData(o, 0, 0); eskit(c, x, tohum, 0.25); return [c, k];
}
const AK = "#e8e8e8", OR = "#bdbdbd", KY = "#2e2e2e";
// Damla yaprak ve sarmal dal: soyut bezeme; ne kuşa ne çarka benzer
const yaprak = (y, X, Y, q, a, c) => { y.save(); y.translate(X, Y); y.rotate(a); y.fillStyle = c; y.beginPath(); y.moveTo(0, 0); y.quadraticCurveTo(q * 0.5, -q * 0.42, q * 1.15, 0); y.quadraticCurveTo(q * 0.5, q * 0.42, 0, 0); y.fill(); y.restore(); };
const rumi = (y, X, Y, R0, s) => { y.strokeStyle = AK; y.lineWidth = R0 * 0.16; y.lineCap = "round"; y.beginPath(); for (let i = 0; i <= 40; i++) { const t = i / 40, a = 1.4 + t * 8, q = R0 * (1 - 0.82 * t); y.lineTo(X + s * q * Math.cos(a), Y + q * Math.sin(a)); } y.stroke(); y.fillStyle = OR; y.beginPath(); y.arc(X, Y, R0 * 0.2, 0, 7); y.fill(); yaprak(y, X - s * R0 * 0.1, Y + R0 * 0.95, R0 * 0.6, s > 0 ? 0.7 : 2.44, OR); yaprak(y, X - s * R0 * 0.1, Y + R0 * 0.95, R0 * 0.6, s > 0 ? 2.6 : 0.54, AK); };
const ag6 = (y, X, Y, a, b) => { y.save(); y.beginPath(); y.ellipse(X, Y, a, b, 0, 0, 7); y.clip(); y.strokeStyle = AK; y.lineWidth = 6; for (let i = -6; i <= 6; i++) for (const e of [-1, 1]) { y.beginPath(); y.moveTo(X + i * 24 - 100, Y - e * 100); y.lineTo(X + i * 24 + 100, Y + e * 100); y.stroke(); } y.restore(); };
const baklava = (y, x0, y0, L, e, dik) => { const n = Math.round(L / (e * 0.9)); for (let i = 0; i < n; i++) { const t = ((i + 0.5) * L) / n, X = dik ? x0 + e / 2 : x0 + t, Y = dik ? y0 + t : y0 + e / 2; for (const [q, c] of [[0.46, AK], [0.28, KY], [0.16, OR]]) { y.fillStyle = c; y.beginPath(); y.moveTo(X - e * q, Y); y.lineTo(X, Y - e * q); y.lineTo(X + e * q, Y); y.lineTo(X, Y + e * q); y.fill(); } } };
// Taçkapı yüzü: 2,6 m x 3,9 m. Baklava zinciri, basamaklı ince silme, rûmî dallar, iki rozet
export const TK = { W: 2.6, H: 3.9 };
const tackapi = () => kabart(1024, 1536, (y) => {
  const m = 1024 / 2.6, sr = (d, c, w) => { y.strokeStyle = c; y.lineWidth = w; y.strokeRect(d, d, 1024 - 2 * d, 1700); }; y.fillStyle = "#8a8a8a"; y.fillRect(0, 0, 1024, 1536); sr(8, AK, 14); y.fillStyle = "#3a3a3a"; y.fillRect(20, 20, 984, 1516); baklava(y, 24, 24, 976, 62, 0); baklava(y, 24, 86, 1450, 62, 1); baklava(y, 938, 86, 1450, 62, 1); y.fillStyle = "#777"; y.fillRect(92, 92, 840, 1444); sr(96, AK, 12); sr(150, OR, 10);
  y.fillStyle = OR; for (let i = 0; i < 24; i++) { y.fillRect(114 + i * 34, 112 + (i % 2) * 12, 26, 10); } for (let j = 0; j < 40; j++) { y.fillRect(112 + (j % 2) * 12, 160 + j * 34, 10, 26); y.fillRect(890 + (j % 2) * 12, 160 + j * 34, 10, 26); }
  y.fillStyle = "#3c3c3c"; y.fillRect(162, 162, 700, 1374); for (const s of [-1, 1]) { const X = (u) => 512 + s * u; rumi(y, X(78), 232, 66, s, 1); rumi(y, X(212), 244, 72, -s, 2); rumi(y, X(306), 330, 42, s, 0.4); rumi(y, X(300), 640, 50, s, 1.2); rumi(y, X(290), 750, 54, -s, 2.4); rumi(y, X(306), 860, 44, s, 0.2); rumi(y, X(152), 372, 42, s, 2); rumi(y, X(316), 960, 36, -s, 1);
    y.fillStyle = AK; y.beginPath(); y.ellipse(X(262), 484, 78, 92, 0, 0, 7); y.fill(); y.fillStyle = "#4a4a4a"; y.beginPath(); y.ellipse(X(262), 484, 64, 78, 0, 0, 7); y.fill(); ag6(y, X(262), 484, 64, 78); }
  y.fillStyle = AK; y.beginPath(); y.moveTo(512, 176); y.quadraticCurveTo(580, 250, 512, 330); y.quadraticCurveTo(444, 250, 512, 176); y.fill(); y.fillStyle = "#555"; y.beginPath(); y.ellipse(512, 252, 20, 40, 0, 0, 7); y.fill(); void m;
}, { tohum: 301 });
const petek = () => kabart(256, 512, (y) => { y.fillStyle = "#cfcfcf"; y.fillRect(0, 0, 256, 512); for (let j = 0; j < 9; j++) for (let i = 0; i < 5; i++) { const X = i * 64 + (j % 2) * 32, Y = j * 60 + 20; y.fillStyle = "#141414"; y.beginPath(); for (let k = 0; k < 6; k++) y.lineTo(X + 25 * Math.sin((k * Math.PI) / 3), Y + 27 * Math.cos((k * Math.PI) / 3)); y.fill(); } }, { derin: 0.85, tohum: 302 });
const serit = (t) => kabart(1024, 128, (y) => { y.fillStyle = "#4a4a4a"; y.fillRect(0, 0, 1024, 128); y.fillStyle = AK; y.fillRect(0, 0, 1024, 9); y.fillRect(0, 119, 1024, 9); if (t) { y.strokeStyle = AK; y.lineWidth = 7; y.beginPath(); for (let i = 0; i <= 128; i++) y.lineTo(i * 8, 64 + 26 * Math.sin((i / 128) * Math.PI * 12)); y.stroke(); for (let i = 0; i < 12; i++) { const s = i % 2 ? 1 : -1; yaprak(y, ((i + 0.55) * 1024) / 12, 64 - s * 20, 34, s > 0 ? 0.5 : -0.6, i % 2 ? OR : AK); } } else baklava(y, 0, 16, 1024, 96, 0); }, { tohum: 303 + t });
// Döşeme: açık gri taş plaklar; kilitli parke yol
const plak = () => blok(311, ["#d4cfc4", "#cbc6bb", "#dcd8ce", "#c6c0b3"], { sira: 8, w0: 0.55, w1: 1.0, derz: "#a09a8c", dg: 3, yas: 0.2 });
const levha = () => { const [c, x] = tuval(768, 400); x.fillStyle = "#dfddd6"; x.fillRect(0, 0, 768, 400); eskit(c, x, 312, 0.2); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#26303a"; ["KARAMAN BEĞLERİNDEN", "II. İBRAHİM BEĞ VE OĞULLARI", "M. ALÂEDDİN VE KASIM BEĞLER", "TÜRBESİ"].forEach((s, i) => { let b = 46; do x.font = `700 ${b--}px Arial, sans-serif`; while (x.measureText(s).width > 700); x.fillText(s, 384, 66 + i * 90); }); return c; };
export const kiMalzeme = (cep) => malzeme("ki", cep, () => { const O = ([c, k], t) => Mt({ map: doku(yarim(cep)(c), { tekrar: t, tam: true }), ...(cep ? {} : { bumpMap: doku(k, { renk: false, tekrar: t }), bumpScale: 4 }), roughness: 0.95 }), D = (c) => doku(yarim(cep)(c), { tam: true }); return {
  kiTac: O(tackapi(), false), kiPetek: O(petek(), true), kiBaklava: O(serit(0), true), kiRumi: O(serit(1), true), kiLevha: levhaM(levha(), false), kiPlak: isle(Mt({ map: D(plak()), roughness: 0.85 }), "puruzlu", { uv: [4, 4], guc: 0.3, kabart: 0.3, doy: 0.04 }),
  kiKursun: isle(Mt({ map: D(blok(313, ["#e2e2e0", "#d8d8d6"], { sira: 6, w0: 0.8, w1: 1, derz: "#9a9a98", dg: 2, yas: 0.25 })), roughness: 0.65, metalness: 0.2 }), "puruzlu", { uv: [3, 3], guc: 0.4, kabart: 0.3, doy: 0.04 }), kiCini: Mt({ roughness: 0.28 }), kiCam: Mt({ color: "#2c3334", roughness: 0.2, metalness: 0.3 }), kiHali: Mt({ color: "#6b2f35", roughness: 1 })
}; });
void rasgele; void renk;
