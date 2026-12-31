// Ahmed Gazi Medresesi (Beçin): ölçüler, renkler, kaplamalar. Tamamı çizim; renkler Commons'taki 2014-2020'li yıl fotoğraflarından ölçüldü (Ugurbey09, CC BY-SA 4.0; onarım sonrası kareler, CC BY 4.0).
import { doku, rasgele, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { ciz, lekele } from "./fatih.js";
import { blok } from "./bursa-ortak.js";
import { gozenekDoku } from "./uc-kumbetler-orgu.js";
import { oyma, dolu, dallar, kirp } from "./hudavend-hatun-oyma.js";
import { Mt, moloz, cift, tek } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";

const T_ = (L) => L.map((c) => renk(c));
/* K(a, b): a doğu, b kuzey (türbe yönü); h kapı önünden metre */
export const Z = { A: 12.4, GP: 4.1, P0: -1, P1: 2.4, PH: 8.3, EH: 6, W: 3.95, C: 3.58, AV: 6.25, B0: 5.2, B1: 14.3, DB: 18.3, BB: 15.7, BA: -10.7, KD: 8.7, N: 23.8, T: 4.8, TH: 8.7, AI: 3.6, F: 0.62, HS: 3.3, AF: 0.16 };
export const R = {
  yeni: T_(["#bca690", "#b7a18c", "#c0aa94", "#b59e8a", "#baa58f", "#c2ac95"]), pembe: T_(["#b59c89", "#b29985", "#b79e8b", "#b09783", "#b39a87"]), eski: T_(["#af9782", "#a9927e", "#b39a86", "#a58e7b", "#ac9481", "#b59d89", "#a7907d"]), koyu: T_(["#9e826f", "#967a68", "#a88a77"]), gri: T_(["#b2a186", "#a4937b", "#bdab8e", "#9c896f", "#af977a"]),
  derz: renk("#a08a76"), derzE: renk("#8a7766"), mermer: T_(["#ddd4ba", "#d2c8ae", "#e4dbc1"]), mavi: T_(["#a6a79e", "#959791", "#b4b3a7"]), kiremit: T_(["#b8674a", "#a9583d", "#c4775a", "#b06048", "#9c4f38", "#c98468"]), tugla: T_(["#a3482c", "#8e3b24", "#b2563a", "#7a3220", "#b86a4c", "#c49a7c"]), ahsap: renk("#6a2c18"), demir: renk("#262526")
};
const kapi = () => ciz(256, 512, "#c9a08c", (x, w, h, r) => { for (let i = 0; i < 4; i++) { x.fillStyle = `rgba(${r() < 0.5 ? "60,20,10" : "255,220,200"},${r() * 0.16})`; x.fillRect(i * 64, 0, 64, h); x.fillStyle = "rgba(20,6,2,.75)"; x.fillRect(i * 64, 0, 4, h); } for (let i = 0; i < 240; i++) { x.strokeStyle = `rgba(${i % 2 ? "50,16,8" : "255,214,190"},${0.05 + r() * 0.13})`; x.lineWidth = 1 + r() * 2; const X = r() * w, e = (r() - 0.5) * 10; x.beginPath(); x.moveTo(X, 0); x.bezierCurveTo(X + e, h * 0.3, X - e, h * 0.7, X, h); x.stroke(); } });
const levha = () => ciz(512, 360, "#e9e9e6", (x, w, h, r) => { x.fillStyle = "#2b3440"; x.font = "700 26px Georgia, serif"; x.fillText("AHMED GAZİ MEDRESESİ", 26, 48, 300); x.strokeStyle = "#59626c"; x.lineWidth = 5; x.strokeRect(360, 40, 110, 90); x.strokeRect(385, 62, 60, 40); x.strokeRect(392, 24, 44, 20); x.fillStyle = "rgba(40,46,54,.55)"; for (let i = 0; i < 12; i++) x.fillRect(26, 78 + i * 21, (i < 4 ? 290 : 440) * (0.8 + r() * 0.2), 6); }); // küçük yazılar çizgi olarak bırakıldı
// Kapı üstündeki kitabe: harf harf okunamadığı için satır araları kıvrık dalla dolduruldu
export const satirli = (w, h, sat, tohum) => oyma(w, h, (x) => { const r = rasgele(tohum); dolu(x, 0, 0, w, h, 215); const e = Math.round(h * 0.05), sh = (h - e * (sat + 1)) / sat; for (let i = 0; i < sat; i++) { const y = e + i * (sh + e); dolu(x, e, y, w - 2 * e, sh, 78); kirp(x, e, y, w - 2 * e, sh, () => dallar(x, e, y, w - 2 * e, sh, sh * 0.27, sh * 0.075, r)); } }, { tohum, zemin: 80, dip: 0.55, isik: 1, leke: 0.2 });
const cakil = () => ciz(512, 512, "#9b8874", (x, w, h, r) => { lekele(x, w, h, 1378, 0.2); for (let i = 0; i < 5200; i++) { const v = r(), q = 0.8 + r() ** 5 * 5; x.fillStyle = v < 0.4 ? `rgba(86,70,56,${0.2 + r() * 0.4})` : `rgba(214,198,178,${0.15 + r() * 0.4})`; x.beginPath(); x.ellipse(r() * w, r() * h, q, q * 0.7, r() * 3, 0, 7); x.fill(); } });

let onb = null; unutulacak(() => (onb = null));
export function agMalzeme(cep) {
  if (onb) return onb; const kc = (c, k = cep ? 0.5 : 1) => { if (k === 1) return c; const [y, x] = tuval(Math.round(c.width * k), Math.round(c.height * k)); x.imageSmoothingQuality = "high"; x.drawImage(c, 0, 0, y.width, y.height); return y; }, gz = gozenekDoku(), [kc0, kk0] = satirli(512, 700, 4, 1375);
  const MT = { tohum: 1376, tas: ["#b3a89a", "#a19482", "#c2b7a7", "#8f8374", "#ab9b88", "#9d8570"], harc: "#aa9d8c", oran: 0.03, h0: 0.12, h1: 0.27, ara: 5, kose: 1, n: cep ? 512 : 1024 };
  return (onb = {
    agBadana: isle(Mt({ roughness: 0.95 }), "siva", { uv: [4, 4], guc: 0.25, kabart: 0.5, doy: 0.03, dik: false }),
    agTas: isle(Mt({ map: gz }), "tas", { uv: [4, 4], guc: 0.2, kabart: 1.1, doy: 0.05, buyut: 0.6 }), agSilme: isle(Mt({ map: gz }), "puruzlu", { uv: [4, 4], guc: 0.45, kabart: 0.6, doy: 0.08, dik: false }), agMermer: Mt({ map: gz, roughness: 0.6 }),
    agMoloz: isle(cift((k) => moloz(k, MT), 5), "puruzlu", { uv: [4, 4], guc: 0.35, kabart: 0.7, doy: 0.08, dik: false }), agKiremit: isle(Mt({ map: gz, roughness: 0.95 }), "puruzlu", { uv: [4, 4], guc: 0.3, kabart: 0.4, doy: 0.08, dik: false }), agTugla: Mt({ map: gz }),
    agCati: Mt({ map: doku(kc(blok(1379, ["#c8bda9", "#c2b6a2", "#cfc4b1", "#bcb09c"], { sira: 7, w0: 0.6, w1: 1.1, derz: "#a89b87", dg: 2, yas: 0.16 }))) }), agZemin: isle(Mt({ map: doku(kc(blok(1380, ["#c4b7a4", "#a9a59c", "#d1c6b4", "#b5a896", "#98968f", "#bcae9a"], { sira: 7, w0: 0.5, w1: 1.1, derz: "#8f8370", dg: 4, yas: 0.2 }))) }), "puruzlu", { uv: [4, 4], guc: 0.3, kabart: 0.4, doy: 0.06, dik: false }),
    agToprak: Mt({ map: doku(kc(cakil())), roughness: 1 }), agAhsap: isle(Mt({ map: doku(kc(kapi())), roughness: 0.6 }), "ahsap", { uv: [4, 4], guc: 0.3, kabart: 0.3, doy: 0.1 }), agDemir: Mt({ roughness: 0.5, metalness: 0.4 }), agKara: Mt({ color: "#120e0b", roughness: 1 }), agKumas: Mt({ roughness: 0.95 }), agBoya: Mt({ roughness: 0.6 }), agBitki: Mt({ roughness: 1 }),
    agSu: Mt({ color: "#2f4a40", roughness: 0.06, metalness: 0.35 }), agLevha: tek(levha(), { roughness: 0.5 }), agKitabe: Mt({ map: doku(kc(kc0), { tekrar: false }), bumpMap: doku(kc(kk0), { renk: false, tekrar: false }), bumpScale: 3 })
  });
}
