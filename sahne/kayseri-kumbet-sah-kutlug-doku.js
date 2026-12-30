// Şah Kutluğ Hatun Kümbeti'nin kendi kaplamaları: düz tüf yüzü, üç dilimli kemerli mermer kitabe, yazısı silinmiş sarı levha. Ortak Kayseri malzemesinin üstüne eklenir.
import { malzeme, sariLevha } from "./kayseri-kumbet-ortak.js";
import { tufDoku } from "./bulut-d-ortak.js";
import { doku, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { oyma, dal, dolu } from "./hudavend-hatun-oyma.js";

// Kitabe: satırlar fotoğraftan harf harf okunamadığı için içleri sık dal bezemesidir; kemerin biçimi ve satır sayısı fotoğraftakidir
const yol = (x, k) => { const L = 512, a = 415 - k, b = 128 - k; x.beginPath(); x.moveTo(L - a, 600 - k); x.lineTo(L - a, 430); x.bezierCurveTo(L - a, 310, L - 300, 225 + k, L - b - 22, 225 + k); x.lineTo(L - b, 225 + k); x.bezierCurveTo(L - b, 150, L - 70, 78 + k, L, 48 + k); x.bezierCurveTo(L + 70, 78 + k, L + b, 150, L + b, 225 + k); x.lineTo(L + b + 22, 225 + k); x.bezierCurveTo(L + 300, 225 + k, L + a, 310, L + a, 430); x.lineTo(L + a, 600 - k); x.closePath(); };
const kitabe = () => oyma(1024, 676, (x, w, h) => {
  dolu(x, 0, 0, w, h, 200); for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) for (const s of [-1, 1]) { const X = 512 + s * (470 - i * 58), Y = 50 + j * 56; if (Y > 60 + i * 44 && i > 0) continue; dal(x, X, Y, 25, s > 0 ? 2.2 : 0.9, s, 7, { tur: 4.6, n: 3 }); }
  x.save(); yol(x, 0); x.fillStyle = "rgb(238,238,238)"; x.fill(); yol(x, 22); x.fillStyle = "rgb(96,96,96)"; x.fill(); x.clip();
  for (let j = 0; j < 5; j++) { const Y = 112 + j * 104, b = 46; for (let i = 0; i < 17; i++) { const s = (i + j) % 2 ? 1 : -1; dal(x, 80 + i * 54, Y - 14 * s, 31, s > 0 ? 2.3 : 0.7, s, 8, { tur: 4.8, n: 3 }); dal(x, 107 + i * 54, Y + 22 * s, 20, s > 0 ? 0.8 : 2.4, -s, 6, { tur: 4, n: 3 }); } dolu(x, 0, Y + b, w, 9, 225); } x.restore();
}, { ton: [226, 219, 205], tohum: 3841, zemin: 110, dip: 0.5, leke: 0.3 });
const silik = () => { const [c, x] = tuval(512, 170); x.fillStyle = "#e6c526"; x.fillRect(0, 0, 512, 170); x.strokeStyle = "#5e4a12"; x.lineWidth = 5; x.strokeRect(14, 12, 484, 146); x.strokeStyle = "rgba(120,60,20,.35)"; x.lineWidth = 3; x.strokeRect(15, 14, 484, 146); return c; };

let onb = null; unutulacak(() => (onb = null));
export function skMalzeme(cep) {
  if (onb) return onb; const kc = (c) => { if (!cep) return c; const [y, x] = tuval(c.width / 2, c.height / 2); x.drawImage(c, 0, 0, y.width, y.height); return y; }, m = malzeme(cep, "sk", { kySari: () => sariLevha([["KUTLUĞ HATUN", 118, 62], ["TÜRBESİ", 188, 62], ["1349 Yılında", 268, 42], ["Şah Kutluğ Hatun", 330, 46], ["tarafından yaptırılmıştır", 398, 36]]) }), t = tufDoku(1.1, 3840), [c, k] = kitabe();
  return (onb = { ...m,
    kyTas: isle(Mt({ map: t, roughness: 0.96 }), "tas", { uv: [4, 4], guc: 0.28, kabart: 1.7, doy: 0.08, buyut: 0.55 }), kyDuz: isle(Mt({ map: t, roughness: 0.95 }), "puruzlu", { uv: [4, 4], guc: 0.4, kabart: 1.2, doy: 0.06 }),
    kyKitabe: Mt({ map: doku(kc(c), { tekrar: false, tam: true }), bumpMap: doku(kc(k), { renk: false, tekrar: false }), bumpScale: 3, roughness: 0.85 }), kySilik: Mt({ map: doku(silik(), { tekrar: false, tam: true }), roughness: 0.5 })
  });
}
