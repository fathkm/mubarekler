// Fatma Hanım Türbesi kaplamaları. Renkler Ali Osman Dilekoğlu'nun fotoğrafından ölçüldü (Commons, CC BY-SA 4.0).
import { doku, rasgele, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { gozenekDoku } from "./uc-kumbetler-orgu.js";
import { Mt, cift } from "./bursevi-hayrani-doku.js";
import { oyma, dolu, dallar } from "./hudavend-hatun-oyma.js";
import { kirik } from "./ahmed-gazi-becin-ortak.js";
import { T_ } from "./fatma-hanim-ortak.js";

export const R = { tas: T_(["#e2d6c0", "#ddd0b9", "#e6dbc7", "#d9ccb5", "#e0d4be"]), koyu: T_(["#c6b596", "#cab99d"]), derz: T_(["#b0a595"])[0], mermer: T_(["#c4beb3", "#b6b0a6", "#cdc7bc", "#aca69c", "#bbb4a8"]), gri: T_(["#a5a097", "#ada89e"]), kursun: T_(["#7d776d"])[0], cati: T_(["#8d8474", "#7c7463", "#9a917f", "#6f6a52", "#83795f"]), ot: T_(["#5f7440", "#6f8450", "#4d6234", "#81905c", "#5a6b45"]), doseme: T_(["#b3a999", "#a89e8f", "#bdb3a3", "#9f9688"]) };
// Lahit ucu kabartması: ortada gülçe, iki yana kıvrık dal (yazı yok)
export const lahitOyma = (tohum) => oyma(256, 256, (x) => { const r = rasgele(tohum); dolu(x, 0, 0, 256, 256, 150); for (const s of [-1, 1]) dallar(x, s > 0 ? 134 : 8, 26, 114, 196, 30, 6, r); for (let k = 0; k < 8; k++) { const a = (k / 8) * 6.2832; x.fillStyle = "rgb(225,225,225)"; x.beginPath(); x.ellipse(128 + 17 * Math.cos(a), 118 + 17 * Math.sin(a), 13, 7, a, 0, 7); x.fill(); } }, { tohum: tohum + 1, zemin: 140, ton: [246, 244, 240], dip: 0.9, isik: 0.5, leke: 0.35 });
let onb = null; unutulacak(() => (onb = null));
export function fhMalzeme(cep) {
  if (onb) return onb; const kc = (c) => { if (!cep) return c; const [y, x] = tuval(c.width >> 1, c.height >> 1); x.drawImage(c, 0, 0, y.width, y.height); return y; }, gz = gozenekDoku(), [oc, ok] = lahitOyma(1573);
  const MT = { tohum: 1574, tas: ["#aba08d", "#9d927f", "#b8ad9a", "#8f8574", "#a59880", "#b0a590"], harc: "#a0958a", q0: 14, q1: 46, us: 1.3, sik: 0.86, dene: 9000, n: cep ? 512 : 1024 };
  return (onb = { fhTas: isle(Mt({ map: gz }), "puruzlu", { uv: [4, 4], guc: 0.36, kabart: 0.7, doy: 0.05, dik: false }), fhMermer: isle(Mt({ map: gz, roughness: 0.85 }), "puruzlu", { uv: [4, 4], guc: 0.5, kabart: 0.7, doy: 0.04, dik: false }), fhOyma: Mt({ map: doku(kc(oc), { tekrar: false }), bumpMap: doku(kc(ok), { renk: false, tekrar: false }), bumpScale: 1.0 }), fhCati: isle(Mt({ map: gz, roughness: 1 }), "puruzlu", { uv: [2, 2], guc: 0.8, kabart: 1.4, doy: 0.12, dik: false }), fhMoloz: isle(cift((k) => kirik(k, MT), 6), "puruzlu", { uv: [4, 4], guc: 0.35, kabart: 0.8, doy: 0.08, dik: false }), fhKursun: Mt({ roughness: 0.6, metalness: 0.25 }), fhBitki: Mt({ roughness: 1 }) });
}
