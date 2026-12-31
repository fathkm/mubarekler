// Diyarbakır modellerinin (Özdemiroğlu Osman Paşa, Hz. Süleyman Camii şehitliği, Nebî Camii bitişiğindeki Zübeyde Hanım kabri) ortak kaplamaları. Tamamı çizim.
// Renkler Commons fotoğraflarından ölçüldü (Dosseman 2005-2025, R Prazeres, KediÇobanı): bazalt gölgede #51575a, güneşte #978f7b; açık taş #beb7b0 - #f1dfbb.
import { doku, rasgele, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { ciz, lekele } from "./fatih.js";
import { blok } from "./bursa-ortak.js";
import { gozenekDoku } from "./uc-kumbetler-orgu.js";
import { petekTuval } from "./barok-ortak.js";
import { oyma, dallar, dolu, kirp, SERIT, cerceve, bant, daire } from "./hudavend-hatun-oyma.js";
import { Mt, Ic, sivaD } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { yasli } from "./bulut-c-yas.js";

const T = (L) => L.map((c) => renk(c));
export const R = {
  baz: T(["#6b6b69", "#62635f", "#73716c", "#5d5e5f", "#696763", "#777570", "#656667"]), koyu: T(["#4e5051", "#474a4b", "#55565a", "#434647"]), krem: T(["#d9c6a8", "#cdb99d", "#e0cfb2", "#c7b094", "#d3bea0", "#dccaad", "#cbb59a"]),
  kir: T(["#c2ae94", "#cdb99d", "#b8a48b", "#d2bfa4"]), derz: renk("#a8a59c"), derzK: renk("#8f8a80"), mermer: renk("#cfccc6"), demir: renk("#1d1e20"), beyazD: renk("#d6d7d4"), ahsap: renk("#6a4026"), sac: renk("#c3c7c9"), pirinc: renk("#b79a52"), kursun: renk("#8794a2")
};
export const SR = { gecme: 0, rumi: 1, yildiz: 2, burma: 3 };
const seritler = () => oyma(1024, 1024, (x) => ["gecme", "rumi", "yildiz", "burma"].forEach((a, i) => kirp(x, i * 256, 0, 256, 1024, () => { dolu(x, i * 256, 0, 256, 1024, 80); SERIT[a](x, i * 256, 256, 1024); if (i < 3) cerceve(x, i * 256, 256, 1024, 9); })), { tohum: 1585, zemin: 80, dip: 0.55, isik: 1, leke: 0.2 });
// Kıvrık dal: okunamayan kabartma yazıların yerine; blok derzleriyle
const dalT = () => oyma(1024, 1024, (x) => { const r = rasgele(1160); dolu(x, 0, 0, 1024, 1024, 80); for (let j = 0; j < 8; j++) { dallar(x, 0, j * 128 + 5, 1024, 118, 56, 13, r); dolu(x, 0, j * 128 - 3, 1024, 6, 40); for (let i = 0; i < 3; i++) dolu(x, ((i + (j & 1) * 0.5) * 341) % 1024, j * 128, 5, 128, 40); } }, { tohum: 1161, zemin: 80, dip: 0.55, isik: 1, leke: 0.25 });
const yildizT = () => oyma(512, 512, (x) => { dolu(x, 0, 0, 512, 512, 70); for (let j = 0; j <= 4; j++) for (let i = 0; i <= 4; i++) { const a = i * 128, b = j * 128, S = []; for (let k = 0; k < 16; k++) { const q = k % 2 ? 34 : 60, t = (k / 16) * 6.2832; S.push([a + q * Math.cos(t), b + q * Math.sin(t)]); } bant(x, S, 12, { kap: true }); daire(x, a + 64, b + 64, 16, 215); } }, { tohum: 1162, zemin: 70, dip: 0.5, isik: 1, leke: 0.2 });
const kursun = () => ciz(512, 512, "#dfe3e8", (x, w, h, r) => { for (let i = 0; i < 8; i++) { const X = i * 64; x.fillStyle = `rgba(${r() < 0.5 ? "255,255,255" : "90,100,112"},${r() * 0.2})`; x.fillRect(X, 0, 64, h); x.fillStyle = "rgba(40,48,58,.5)"; x.fillRect(X, 0, 5, h); x.fillStyle = "rgba(255,255,255,.55)"; x.fillRect(X + 5, 0, 4, h); } lekele(x, w, h, 1586, 0.16); });
const ahsap = () => ciz(256, 512, "#e6d3bb", (x, w, h, r) => { for (let i = 0; i < 260; i++) { x.strokeStyle = `rgba(${i % 2 ? "76,36,12" : "255,236,204"},${0.06 + r() * 0.15})`; x.lineWidth = 1 + r() * 3; const X = r() * w, e = (r() - 0.5) * 16; x.beginPath(); x.moveTo(X, 0); x.bezierCurveTo(X + e, h * 0.3, X - e, h * 0.7, X, h); x.stroke(); } });
// Bazalt avlu döşemesi: 4 m, ince uzun taşlar
const doseme = () => blok(1587, ["#7d7c78", "#737270", "#878580", "#6a6a69", "#7f7a73"], { sira: 13, w0: 0.45, w1: 0.95, derz: "#a19d94", dg: 5, yas: 0.26 });
const cim = () => ciz(512, 512, "#5f6f38", (x, w, h, r) => { for (let i = 0; i < 12000; i++) { const v = r(), X = r() * w, Y = r() * h; x.strokeStyle = v < 0.4 ? `rgba(58,66,30,${0.3 + r() * 0.4})` : v < 0.6 ? `rgba(128,108,76,${0.3 + r() * 0.3})` : `rgba(128,146,72,${0.25 + r() * 0.4})`; x.lineWidth = 1.4; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + (r() - 0.5) * 8, Y + (r() - 0.5) * 8); x.stroke(); } });
// Kırmızı halı: küçük benekli zemin, lacivert desenli saf çizgisi; bir göz 1,2 m
const hali = () => ciz(512, 512, "#6e1015", (x, w, h, r) => { for (let i = 0; i < 6000; i++) { x.fillStyle = r() < 0.5 ? "rgba(40,2,6,.25)" : "rgba(170,40,44,.18)"; x.fillRect(r() * w, r() * h, 3, 3); } for (let j = 0; j < 14; j++) for (let i = 0; i < 14; i++) { x.fillStyle = "rgba(224,168,96,.55)"; x.beginPath(); x.arc((i + (j & 1) * 0.5) * 36.6 + 9, 118 + j * 28, 2, 0, 7); x.fill(); }
  x.fillStyle = "#10141f"; x.fillRect(0, 14, w, 82); x.fillStyle = "#c9a873"; for (const y of [10, 20, 86, 96]) x.fillRect(0, y, w, 4); for (let i = 0; i < 8; i++) { const X = i * 64 + 32; for (const [q, c] of [[24, "#8c2023"], [16, "#d0b37d"], [8, "#23406a"]]) { x.fillStyle = c; x.beginPath(); x.moveTo(X, 55 - q); x.lineTo(X + q * 1.1, 55); x.lineTo(X, 55 + q); x.lineTo(X - q * 1.1, 55); x.fill(); } x.fillStyle = "#d0b37d"; x.beginPath(); x.arc(X + 32, 55, 5, 0, 7); x.fill(); } });
// Kubbe eteğindeki koyu kırmızı kalem işi kuşağı
const kalem = (kc) => () => ciz(512, 256, "#efece5", (x, w, h) => { x.strokeStyle = x.fillStyle = kc; x.lineWidth = 7; for (const y of [246, 118]) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); } x.lineWidth = 9; x.beginPath(); for (let i = 0; i <= 128; i++) { const X = i * 4, Y = 182 + 32 * Math.sin((i / 32) * 6.2832); i ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); for (let i = 0; i < 8; i++) { x.beginPath(); x.arc(i * 64 + 32, 182 + (i % 2 ? 22 : -22), 16, 0, 7); x.fill(); x.beginPath(); const X = i * 64 + 32, H = i % 2 ? 64 : 100; x.moveTo(X - 15, 116); x.quadraticCurveTo(X - 14, 116 - H * 0.55, X, 116 - H); x.quadraticCurveTo(X + 14, 116 - H * 0.55, X + 15, 116); x.fill(); } });
const tek = (c, o = {}) => ({ map: doku(c, { tekrar: false }), ...o });

let onb = null; unutulacak(() => (onb = null));
export function dzMalzeme(cep) {
  if (onb) return onb; const kc = (c, k = cep ? 0.5 : 1) => { if (k === 1) return c; const [y, x] = tuval(Math.round(c.width * k), Math.round(c.height * k)); x.imageSmoothingQuality = "high"; x.drawImage(c, 0, 0, y.width, y.height); return y; }, D = (c, o) => doku(kc(c), o), gz = gozenekDoku(), [sc, sk] = seritler(), [dc, dk] = dalT(), [yc, yk] = yildizT();
  const mSerit = { map: D(sc, { tam: true }), bumpMap: D(sk, { renk: false }), bumpScale: 3 }, mDal = { map: D(dc, { tam: true }), bumpMap: D(dk, { renk: false }), bumpScale: 4 }, mYil = { map: doku(kc(yc)), bumpMap: doku(kc(yk), { renk: false }), bumpScale: 3 }, ah = D(ahsap()), pt = petekTuval(4, 7, "#e6e2d8");
  const mb = blok(1591, ["#77705f", "#6b6558", "#827a69", "#605c52", "#736a58", "#8d8471"], { sira: 17, w0: 0.22, w1: 0.62, derz: "#a99c84", dg: 7, yas: 0.3 }), sv = D(sivaD(1592, 0.05));
  // Yağmur izi, is ve likenle kararmış taş (dış fotoğraflar); içeride yalnız taş tanesi
  const YAS = { dzTas: { tane: 0.42, liken: 0.24, iz: 0.36, lk: [0.2, 0.19, 0.17] }, dzSilme: { tane: 0.4, liken: 0.26, iz: 0.3, lk: [0.2, 0.19, 0.17] }, dzMoloz: { tane: 0.45, liken: 0.4, iz: 0.2, lk: [0.17, 0.16, 0.13] }, dzDal: { tane: 0.4, liken: 0.5, iz: 0.4, lk: [0.22, 0.2, 0.17] }, dzDalS: { tane: 0.5, liken: 0.35, iz: 0.36, lk: [0.19, 0.19, 0.18] }, dzSeritS: { tane: 0.5, liken: 0.35, iz: 0.2, lk: [0.17, 0.17, 0.15] }, dzKursun: { tane: 0.35, liken: 0.3, iz: 0.4, lk: [0.24, 0.25, 0.26] }, dzDoseme: { tane: 0.35, liken: 0.4, iz: 0, lk: [0.22, 0.21, 0.18] }, icDzTas: { tane: 0.4, liken: 0.2, iz: 0.12, lk: [0.24, 0.2, 0.16] }, icDzMermer: { tane: 0.2, liken: 0.25, iz: 0.2, lk: [0.42, 0.38, 0.32] }, icDzDal: { tane: 0.3, liken: 0.35, iz: 0.2, lk: [0.36, 0.31, 0.25] } };
  return (onb = yasli({
    dzTas: isle(Mt({ map: gz, roughness: 0.92 }), "puruzlu", { uv: [4, 4], guc: 0.45, kabart: 0.7, doy: 0.04 }), dzSilme: isle(Mt({ map: gz }), "puruzlu", { uv: [4, 4], guc: 0.35, kabart: 0.5, doy: 0.05 }), dzMoloz: isle(Mt({ map: D(mb) }), "puruzlu", { uv: [4, 4], guc: 0.5, kabart: 0.9, doy: 0.05, dik: false }), dzSerit: Mt(mSerit), dzDal: Mt(mDal), dzDalS: Mt({ bumpMap: mDal.bumpMap, bumpScale: 9 }), dzSeritS: Mt({ bumpMap: mSerit.bumpMap, bumpScale: 4 }), dzYildiz: Mt(mYil),
    dzKursun: Mt({ map: D(kursun()), roughness: 0.5, metalness: 0.35 }), dzDemir: Mt({ roughness: 0.5, metalness: 0.4 }), dzAhsap: isle(Mt({ map: ah, roughness: 0.55 }), "ahsap", { uv: [4, 4], guc: 0.3, kabart: 0.3, doy: 0.1 }), dzCam: Mt({ color: "#27323a", roughness: 0.08, metalness: 0.35 }), dzPetek: Mt({ map: doku(pt, { tekrar: false }), alphaTest: 0.5 }), dzKara: Mt({ color: "#0f0f10", roughness: 0.7 }), dzBoya: Mt({ roughness: 0.65 }), dzPirinc: Mt({ color: "#c7a659", roughness: 0.35, metalness: 0.7 }), dzAltin: Mt({ color: "#c9a24a", metalness: 0.8, roughness: 0.35 }),
    dzDoseme: isle(Mt({ map: D(doseme()) }), "puruzlu", { uv: [4, 4], guc: 0.35, kabart: 0.5, doy: 0.05, dik: false }), dzCim: Mt({ map: D(cim()) }), dzSiva: Mt({ map: sv }), dzKalem: Mt({ map: doku(kalem("#6d2a22")()) }), dzBitki: Mt({ roughness: 1 }),
    icDzTas: isle(Ic({ map: gz, roughness: 0.92 }), "puruzlu", { uv: [4, 4], guc: 0.45, kabart: 0.7, doy: 0.04 }), icDzSerit: Ic(mSerit), icDzDal: Ic(mDal), icDzYildiz: Ic(mYil), icDzSiva: Ic({ map: sv, roughness: 0.95 }), icDzHali: Ic({ map: D(hali(), { tam: true }), roughness: 1 }), icDzMermer: Ic({ map: D(blok(1593, ["#d6d3cd", "#cbc8c3", "#dedbd5", "#c4c2be"], { sira: 1, w0: 3.8, w1: 4.2, derz: "#d0cdc7", dg: 0, yas: 0.22, n: 512, damar: 9 })), roughness: 0.55 }), icDzAhsap: isle(Ic({ map: ah, roughness: 0.5 }), "ahsap", { uv: [4, 4], guc: 0.3, kabart: 0.3, doy: 0.1 }), icDzBoya: Ic({ roughness: 0.6 }), icDzDemir: Ic({ roughness: 0.45, metalness: 0.4 }), icDzGun: Ic({ emissive: "#e8f0fa", emissiveIntensity: 1.05 }), icDzLamba: Ic({ emissive: "#ffe9c4", emissiveIntensity: 1.6 }), icDzIsik: Ic({ emissive: "#ffb45a", emissiveIntensity: 1.8 })
  }, YAS));
}
export const levhaDoku = (en, boy, ciz2) => { const [c, x] = tuval(en, boy); ciz2(x, en, boy); return Mt({ map: doku(c, { tekrar: false }), roughness: 0.5 }); };
void tek;
