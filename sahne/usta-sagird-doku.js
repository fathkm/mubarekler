// Usta-Şâgird (Ulu) Kümbeti: ölçüler, renkler ve kaplamalar (tamamı çizim). Dayanak: Commons'taki elli iki serbest fotoğraf (Dosseman, Zorka Sojka ve başkaları, CC BY-SA 4.0).
import { doku, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { yaslandir } from "./kumbet-yas.js";
import { blok } from "./bursa-ortak.js";
import { gozenekDoku } from "./uc-kumbetler-orgu.js";
import { oyma, bant, hat, palmet, dal, kirp, dolu, cerceve, SERIT, daire } from "./hudavend-hatun-oyma.js";
import { Mt, Ic, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";

const PI2 = Math.PI * 2;
// h: koyu taş kuşağın üstünden metre. R: gövde yarıçapı, AB: kaidenin yarı eni (on iki kenarlı kuşağın iç teğeti), BH: kuşak, KH: kaide yüksekliği
export const A = { R: 4.43, AB: 4.56, BH: 0.46, KH: 2.75, ZB: 5.62, GEO: 5.95, YZ: 6.3, MK: 6.68, KOR: 7.98, SR: 4.72, KUL: 7.1, RI: 3.55, FI: -0.34, KI: 3.4 };
A.TEP = A.KOR + A.KUL; A.YER = -A.BH - A.KH;
export const R = {
  tas: T_(["#d6a47b", "#d09d74", "#dbab83", "#cc986f", "#d8a67e", "#d2a077", "#deae86", "#ce9a72"]), kaide: T_(["#c19d88", "#ba9581", "#c8a590", "#b28f7e", "#caa791", "#be9880", "#b69483"]), pah: T_(["#bfa28b", "#b39885", "#cbae94", "#baa07c", "#ad9282", "#ceb69c"]),
  kulah: T_(["#b98a69", "#ad7f60", "#c29574", "#b48868", "#bd9172", "#a97d60"]), ust: T_(["#a87055", "#9c654c", "#b27b5e"]), beyaz: T_(["#dccdb2", "#d2c1a4", "#e3d6be"]), kusak: T_(["#9a8874", "#a4917a", "#8d7c6b", "#ad9a80"]), duvar: T_(["#cc9873", "#c28e6a", "#d5a37e", "#ba8763"]),
  ic: T_(["#8f7460", "#83695a", "#9b7f69", "#7a6457", "#a08570", "#746a66", "#8c6f58"]), alt: T_(["#a3907e", "#968375", "#ae9c87", "#8b7f7b", "#a48f72", "#92705d", "#9a8c84"]), derz: renk("#7d5c49"), derzIc: renk("#c0ad98"), oyma: renk("#dcac83"), yazi: renk("#e2cfae")
};
export const SR = { zincir: 0, yildiz: 1, rumi: 2, burma: 3 }, SK = { hasir: 0, dal: 1, geo: 2, halat: 3 }, KS = 4;

/* ---------- Şeritler: 256 en, 1024 boy, dikişsiz ---------- */
// Zencirek: karşılıklı iki kol her dönemde yer değiştirir, boşluklarda kısa bağlar
const zincir = (x, X, W, H) => { const n = 6, p = H / n, m = X + W / 2, a = W * 0.29, e = W * 0.11; for (const s of [-1, 1]) { const L = []; for (let k = -1; k <= n; k++) { const q = k % 2 ? s : -s, y = k * p; L.push([m + q * a, y + p * 0.14], [m + q * a, y + p * 0.7], [m - q * a, y + p * 1.14]); } bant(x, L, e, { alt: 30 }); } for (let k = 0; k <= n; k++) { const y = k * p; for (const s of [-1, 1]) { bant(x, [[m + s * W * 0.43, y + p * 0.62], [m + s * a, y + p * 0.42]], e * 0.75, { alt: 30 }); } bant(x, [[m, y + p * 0.24], [m, y + p * 0.6]], e * 0.8, { alt: 30 }); } };
const rumi = (x, X, W, H) => { const n = 5, p = H / n, m = X + W / 2; for (let k = 0; k < n; k++) { const y = (k + 0.5) * p; for (const s of [-1, 1]) { dal(x, m + s * W * 0.22, y, W * 0.2, s > 0 ? 2.3 : 0.8, s, W * 0.05, { tur: 4.6, n: 3 }); bant(x, [[m, y - p * 0.5], [m + s * W * 0.34, y - p * 0.18], [m + s * W * 0.34, y + p * 0.18], [m, y + p * 0.5]], W * 0.055); } palmet(x, m, y + p * 0.2, -Math.PI / 2, W * 0.26, 5); } };
const burma = (x, X, W, H) => { const n = 14, p = H / n; dolu(x, X, 0, W, H, 40); for (let k = -4; k < n + 4; k++) bant(x, [[X - 6, k * p], [X + W + 6, k * p + W * 0.55]], p * 0.62, { alt: 20 }); };
// Kaide üstündeki koyu kuşak: fotoğraftaki gibi tuğla dizisi düzeninde kısa yatay yarıklar
const hasir = (x, X, W, H) => { const c = 6, q = W / c, n = 8, p = H / n; dolu(x, X, 0, W, H, 190); for (let i = 0; i < c; i++) for (let k = -1; k <= n; k++) { const y = (k + (i % 2) * 0.5) * p; dolu(x, X + (i + 0.36) * q, y + p * 0.14, q * 0.36, p * 0.66, 38); dolu(x, X + (i + 0.72) * q, y + p * 0.44, q * 0.28, p * 0.07, 105); } };
const dalli = (x, X, W, H) => { const n = 8, p = H / n, m = X + W / 2, L = []; for (let i = 0; i <= 96; i++) L.push([m + W * 0.2 * Math.sin((i / 96) * n * Math.PI), (i / 96) * H]); bant(x, L, W * 0.07); for (let k = 0; k < n; k++) { const y = (k + 0.5) * p, s = k % 2 ? 1 : -1; dal(x, m + s * W * 0.14, y, W * 0.22, s > 0 ? 2.4 : 0.7, s, W * 0.055, { tur: 4.8, n: 5 }); palmet(x, m - s * W * 0.3, y + p * 0.1, s > 0 ? Math.PI : 0, W * 0.16, 3); } };
const geo = (x, X, W, H) => SERIT.yildiz(x, X - W * 0.1, W * 1.2, H, 7);
const atlas = (F, tohum, atla = [], zm = []) => oyma(1024, 1024, (x) => F.forEach((f, i) => kirp(x, i * 256, 0, 256, 1024, () => { dolu(x, i * 256, 0, 256, 1024, zm[i] ?? 88); f(x, i * 256, 256, 1024); if (!atla.includes(i)) cerceve(x, i * 256, 256, 1024, 9); })), { tohum, zemin: 58, dip: 0.36, leke: 0.16 });
// Panolar (2x2): gülçe; geçmeli gülçe; palmetli küçük niş; taçkapının beyaz madalyonu
const panolar = () => oyma(1024, 1024, (x) => {
  dolu(x, 0, 0, 1024, 1024, 210); const g = (X, Y, tip) => { daire(x, X, Y, 250, 60); if (tip) { for (let k = 0; k < 6; k++) { const t = (k / 6) * PI2; for (const q of [0, 1]) bant(x, Array.from({ length: 13 }, (_, i) => { const f = t + (i / 12) * 2.2, r = 236 - 190 * Math.sin((i / 12) * Math.PI) * (q ? 0.55 : 0.9); return [X + r * Math.cos(f), Y + r * Math.sin(f)]; }), 17); } } else for (const [n, r, q] of [[12, 160, 92], [6, 70, 76]]) for (let k = 0; k < n; k++) { const t = ((k + 0.5) / n) * PI2, L = Array.from({ length: 6 }, (_, i) => [X + r * Math.cos(t) + q * 0.62 * Math.cos((i / 6) * PI2 + t), Y + r * Math.sin(t) + q * 0.62 * Math.sin((i / 6) * PI2 + t)]); bant(x, L, 15, { kap: true }); } bant(x, Array.from({ length: 60 }, (_, i) => [X + 236 * Math.cos((i / 60) * PI2), Y + 236 * Math.sin((i / 60) * PI2)]), 18, { kap: true }); daire(x, X, Y, 26, 235); };
  g(256, 256, 0); g(768, 256, 1); kirp(x, 0, 512, 512, 512, () => { dolu(x, 0, 512, 512, 512, 60); for (const s of [-1, 1]) { dal(x, 256 + s * 110, 700, 88, s > 0 ? 2.4 : 0.7, s, 22, { n: 3 }); dal(x, 256 + s * 110, 900, 88, s > 0 ? 3.6 : -0.5, -s, 22, { n: 3 }); } palmet(x, 256, 960, -Math.PI / 2, 230, 5); palmet(x, 256, 720, -Math.PI / 2, 170, 5); });
  dolu(x, 512, 512, 512, 512, 215); g(768, 768, 0); for (let k = 0; k < 9; k++) { const t = (k / 9) * PI2; dal(x, 768 + 150 * Math.cos(t), 768 + 150 * Math.sin(t), 56, t, k % 2 ? 1 : -1, 11, { n: 3, yap: false }); }
}, { tohum: 1285, zemin: 200, dip: 0.4, leke: 0.1 });
// Külah dilimleri (4 sütun): palmetli etek sırası, kemer uçlu dilim, zikzak eteklı beyaz sıra, düz taş
const kulah = () => oyma(1024, 256, (x) => { dolu(x, 0, 0, 1024, 256, 170); for (let c = 0; c < 4; c++) kirp(x, c * 256, 0, 256, 256, () => { const X = c * 256, e = 15; if (c === 0) { for (const s of [-1, 1]) { bant(x, Array.from({ length: 16 }, (_, i) => { const t = (i / 15) * 4.6 + (s > 0 ? -1.7 : 4.84 - 0), q = 62 - i * 2.4; return [X + 128 + s * 62 + q * Math.cos(s > 0 ? t : Math.PI - t + 6.28), 130 + q * Math.sin(t)]; }), 17); } palmet(x, X + 128, 226, -Math.PI / 2, 130, 3); bant(x, [[X, 12], [X + 256, 12]], e); } else if (c === 1) { const L = [[X, 256], [X, 96], [X + 34, 62], [X + 74, 62], [X + 128, 16], [X + 182, 62], [X + 222, 62], [X + 256, 96], [X + 256, 256]]; bant(x, L, e, { alt: 70 }); dolu(x, X, 0, 7, 100, 95); dolu(x, X + 124, 0, 8, 18, 95); } else if (c === 2) { bant(x, [[X, 256], [X, 0]], e, { alt: 90 }); bant(x, [[X + 256, 256], [X + 256, 0]], e, { alt: 90 }); bant(x, [[X, 200], [X + 128, 250], [X + 256, 200]], e, { alt: 90 }); } else dolu(x, X, 0, 4, 256, 90); }); }, { tohum: 1286, zemin: 170, dip: 0.55, leke: 0.45 });

let onb = null; unutulacak(() => (onb = null));
export function usMalzeme(cep) {
  if (onb) return onb; const gz = gozenekDoku(), kc = (c) => { if (!cep) return c; const [y, x] = tuval(c.width / 2, c.height / 2); x.imageSmoothingQuality = "high"; x.drawImage(c, 0, 0, y.width, y.height); return y; }, K = ([c, k], t, b = 3) => Mt({ map: doku(kc(c), { tekrar: t, tam: true }), bumpMap: doku(kc(k), { renk: false, tekrar: t, tam: true }), bumpScale: b, roughness: 0.95 });
  const S1 = atlas([zincir, geo, rumi, burma], 1281, [3]), S2 = atlas([hasir, dalli, SERIT.gecme, burma], 1282, [0, 3], [88, 175, 88, 88]), sr = yaslandir(K(S1, true, 4), { tane: 0.35, liken: 0.18, iz: 0.2, lk: [0.42, 0.34, 0.26] });
  const icB = isle(Ic({ map: gz, roughness: 0.95 }), "puruzlu", { uv: [4, 4], guc: 0.6, kabart: 0.9, doy: 0.1 });
  return (onb = {
    usTas: yaslandir(isle(Mt({ map: gz, roughness: 0.95 }), "tas", { uv: [4, 4], guc: 0.5, kabart: 1.3, doy: 0.08, buyut: 0.6 }), { tane: 0.42, liken: 0.2, iz: 0.25, lk: [0.42, 0.33, 0.25] }), usKaide: yaslandir(isle(Mt({ map: gz, roughness: 0.96 }), "tas", { uv: [4, 4], guc: 0.55, kabart: 1.4, doy: 0.1, buyut: 0.7 }), { tane: 0.5, liken: 0.75, iz: 0.24, ton: [1.38, 1.42, 1.28], lk: [0.54, 0.5, 0.38] }), usDuz: isle(Mt({ map: gz }), "puruzlu", { uv: [4, 4], guc: 0.45, kabart: 0.6, doy: 0.08 }),
    usSerit: sr, usKusak: yaslandir(K(S2, true, 5), { tane: 0.4, liken: 0.35, iz: 0.2 }), usPano: K(panolar(), false), usKulah: yaslandir(K(kulah(), true, 5), { tane: 0.5, liken: 0.8, iz: 0.2 }), usKara: Mt({ color: "#0f0c0a", roughness: 0.7 }), usCam: Mt({ color: "#33414a", roughness: 0.1, metalness: 0.3 }), usDemir: Mt({ roughness: 1, metalness: 0, envMapIntensity: 0.5 }), usAhsap: isle(Mt({ map: gz, roughness: 0.6 }), "ahsap", { uv: [2, 2], guc: 0.5, kabart: 0.4, doy: 0.1 }), usOt: Mt({ roughness: 1 }),
    icUsTas: icB, icUsSerit: Ic({ map: sr.map, bumpMap: sr.bumpMap, bumpScale: 4, roughness: 0.95 }), icUsDuz: Ic({ map: gz, roughness: 0.95 }), icUsKara: Ic({ color: "#171310", roughness: 0.9 }), icUsAhsap: Ic({ color: "#ffffff", roughness: 0.65 }), icUsGun: Ic({ color: "#ffffff", emissive: "#e8f0fb", emissiveIntensity: 1.05 }), icUsOrtu: Ic({ roughness: 1 }),
    icUsDos: isle(Ic({ map: doku(kc(blok(1287, ["#9c8a7c", "#8d7c70", "#a89687", "#94857c"], { sira: 8, w0: 0.5, w1: 0.9, derz: "#5f5249", dg: 3, yas: 0.25, n: 512 }))), roughness: 0.9 }), "puruzlu", { uv: [4, 4], guc: 0.5, kabart: 0.7, doy: 0.08, dik: false })
  });
}
