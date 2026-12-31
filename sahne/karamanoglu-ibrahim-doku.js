// Karamanoğlu İbrahim Bey Kümbeti ve İmareti (Karaman): kaplamalar (tamamı çizim). Renk ve bezeme dayanağı: Commons'taki Dosseman fotoğrafları (CC BY-SA 4.0).
import { doku, rasgele, tuval } from "./dokular.js";
import { isle } from "./foto.js";
import { blok, eskit } from "./bursa-ortak.js";
import { malzeme, levhaM, yarim } from "./cimcime-ortak.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";

export const R = {
  tas: T_(["#c3bbab", "#bdb4a3", "#c8c0b1", "#c0b8a7", "#b8ae9d", "#c5bdad"]), acik: T_(["#ccc5b6", "#c8bfae"]), silme: renk("#c8b592"), derz: renk("#b0a081"), koyu: T_(["#7d7160", "#726756", "#867a67"]), mermer: T_(["#bdbab2", "#b0aea7", "#c6c3ba"]),
  ahsap: renk("#97602f"), eski: renk("#6a4c35"), dograma: renk("#a8752e"), demir: renk("#211f1e"), cini: T_(["#3f9a95", "#4aa6a0", "#378c8a"]), kursun: T_(["#8b8d8b", "#7f8280", "#969894"]), beton: renk("#dcd7ca"), dal: T_(["#5d5142", "#6b5d4b", "#4c4236"])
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
export const ag6 = (y, X, Y, a, b) => { y.save(); y.beginPath(); y.ellipse(X, Y, a, b, 0, 0, 7); y.clip(); y.strokeStyle = AK; y.lineWidth = 6; for (let i = -6; i <= 6; i++) for (const e of [-1, 1]) { y.beginPath(); y.moveTo(X + i * 24 - 100, Y - e * 100); y.lineTo(X + i * 24 + 100, Y + e * 100); y.stroke(); } y.restore(); };
const baklava = (y, x0, y0, L, e, dik) => { const n = Math.round(L / (e * 0.9)); for (let i = 0; i < n; i++) { const t = ((i + 0.5) * L) / n, X = dik ? x0 + e / 2 : x0 + t, Y = dik ? y0 + t : y0 + e / 2; for (const [q, c] of [[0.46, AK], [0.28, KY], [0.16, OR]]) { y.fillStyle = c; y.beginPath(); y.moveTo(X - e * q, Y); y.lineTo(X, Y - e * q); y.lineTo(X + e * q, Y); y.lineTo(X, Y + e * q); y.fill(); } } };
// Taçkapı yüzü: 2,45 m x 3,67 m. Dışta ince kıvrık dal kuşağı, düz geniş bant, boncuk dizisi, içte rûmî dallar ve iki yuvarlak çiçek
export const TK = { W: 2.45, H: 3.67 };
const cicek = (y, X, Y, q) => { y.fillStyle = "#555"; y.beginPath(); y.arc(X, Y, q, 0, 7); y.fill(); y.strokeStyle = AK; y.lineWidth = q * 0.13; y.beginPath(); y.arc(X, Y, q, 0, 7); y.stroke(); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4 + 0.39; yaprak(y, X + q * 0.2 * Math.cos(a), Y + q * 0.2 * Math.sin(a), q * 0.58, a, i % 2 ? OR : AK); } y.fillStyle = KY; y.beginPath(); y.arc(X, Y, q * 0.18, 0, 7); y.fill(); };
const tackapi = () => kabart(1024, 1536, (y) => {
  y.fillStyle = "#a4a4a4"; y.fillRect(0, 0, 1024, 1536);
  // kıvrık dal kuşağı: üst ve iki yan
  const dal = (L, yer) => { const n = Math.round(L / 62); y.strokeStyle = AK; y.lineWidth = 6; y.beginPath(); for (let i = 0; i <= n * 10; i++) { const t = (i / (n * 10)) * L; y.lineTo(...yer(t, 9 * Math.sin((i / 10) * Math.PI))); } y.stroke(); for (let i = 0; i < n; i++) { const s = i % 2 ? 1 : -1, [X, Y] = yer(((i + 0.5) * L) / n, -s * 4), [X2, Y2] = yer(((i + 0.8) * L) / n, -s * 13); yaprak(y, X, Y, 25, Math.atan2(Y2 - Y, X2 - X), i % 2 ? OR : AK); } };
  y.fillStyle = "#4c4c4c"; y.fillRect(8, 8, 1008, 40); y.fillRect(8, 8, 40, 1360); y.fillRect(976, 8, 40, 1360); dal(1000, (t, v) => [12 + t, 28 + v]); for (const X of [28, 996]) dal(1310, (t, v) => [X + v, 52 + t]); y.fillStyle = AK; for (const [a, b, w, h] of [[0, 0, 1024, 7], [0, 0, 7, 1370], [1017, 0, 7, 1370], [48, 48, 928, 6], [48, 48, 6, 1320], [970, 48, 6, 1320]]) y.fillRect(a, b, w, h); for (const [X, s] of [[30, 1], [994, -1]]) rumi(y, X, 1392, 30, s);
  // boncuk dizisi ve iç alan
  y.fillStyle = "#505050"; y.fillRect(116, 156, 792, 1380); for (let i = 0; i < 36; i++) { y.fillStyle = i % 2 ? AK : OR; y.fillRect(124 + i * 21.8, 162, 13, 15); } for (let j = 0; j < 62; j++) { y.fillStyle = j % 2 ? AK : OR; y.fillRect(122, 184 + j * 22, 15, 13); y.fillRect(887, 184 + j * 22, 15, 13); } y.strokeStyle = AK; y.lineWidth = 8; y.strokeRect(148, 190, 728, 1500);
  y.fillStyle = "#3f3f3f"; y.fillRect(154, 196, 716, 1340);
  for (const s of [-1, 1]) { const X = (u) => 512 + s * u; for (const [u, v, q, t] of [[52, 232, 30, 1], [124, 246, 34, -1], [118, 330, 30, 1], [325, 236, 28, 1], [325, 420, 30, -1], [176, 420, 26, 1], [250, 440, 34, -1], [322, 520, 32, 1], [262, 540, 28, -1], [325, 610, 28, -1], [300, 690, 30, 1], [325, 780, 26, -1]]) { const w = t * s; y.save(); rumi(y, X(u), v, q, w); y.restore(); yaprak(y, X(u) + w * q * 0.9, v - q * 0.2, q * 0.8, w > 0 ? -0.9 : 4.04, OR); } cicek(y, X(232), 318, 70); }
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
