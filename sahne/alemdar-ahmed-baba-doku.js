// Alemdar Ahmed Baba kabrinin kaplamaları (tamamı çizim).
import { tuval, doku, rasgele } from "./dokular.js";
import { yaz } from "./bursa-ortak.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { duzT } from "./vezir-ortak.js";
import { genelM } from "./bulut-b-ortak.js";

const isik = (L, k = [1.24, 1.2, 1.13]) => L.map((c) => c.map((v, i) => Math.min(1.05, v * k[i])));
export const R = {
  tas: isik(T_(["#b9ae9c"])), derz: renk("#8b8172"), beyaz: isik([renk("#eae5da")])[0], beyazK: isik([renk("#d5cdbb")])[0], yesil: renk("#0f7a50"), yesilK: renk("#0b5f3f"), demir: renk("#0f5230"), demirK: renk("#136038"), siva: renk("#a8705c"), tugla: isik(T_(["#8f4a38", "#9e5842", "#824031", "#a8664f"])), harc: isik([renk("#cfa793")])[0], mermer: isik([renk("#dedad2")])[0], mermer2: isik([renk("#cbc7c0")])[0], cizgi: renk("#8d8983"), ahsap: renk("#5a3a2a"), cam: renk("#1a1f22"), toprak: renk("#75634c"), beton: isik([renk("#a59b88")])[0], doseme: isik(T_(["#b2aca0", "#a6a094", "#bcb6aa"])), dal: renk("#8b7c66"),
  cali: T_(["#58653f", "#4a5735", "#6c7852", "#3f4b2f"]), koyu: T_(["#3d5a34", "#4b6c3c", "#33502e"]), alaca: T_(["#8fae5a", "#b9c98a", "#6f9445"]), ot: T_(["#6f8f3c", "#7f9a4a", "#5c7a36"])
};
// Taşın beyaz boyalı yazı yüzü: iki satır fotoğrafta okunduğu gibi, alttakiler çalıların ardında kaldığı için boş
const yuzB = () => { const W = 512, H = 1024, [c, x] = tuval(W, H), r = rasgele(5511); x.fillStyle = "#e9e4d8"; x.fillRect(0, 0, W, H); for (let i = 0; i < 500; i++) { x.fillStyle = r() < 0.5 ? "rgba(255,252,244,.25)" : "rgba(170,160,138,.12)"; x.fillRect(r() * W, r() * H, 3 + r() * 14, 20 + r() * 90); }
  const sh = H / 4; for (let i = 1; i < 4; i++) { x.strokeStyle = "rgba(120,140,120,.8)"; x.lineWidth = 5; x.beginPath(); x.moveTo(0, i * sh); x.lineTo(W, i * sh + 4); x.stroke(); x.strokeStyle = "rgba(255,255,250,.7)"; x.lineWidth = 3; x.beginPath(); x.moveTo(0, i * sh + 7); x.lineTo(W, i * sh + 10); x.stroke(); }
  // Kenarlardan taşan yeşil boya
  for (let i = 0; i < 90; i++) { x.fillStyle = `rgba(18,128,84,${0.35 + r() * 0.5})`; x.fillRect(r() * W, 0, 4 + r() * 12, 8 + r() ** 2 * 46); const y = r() * H; x.fillRect(0, y, 4 + r() ** 2 * 18, 10 + r() * 30); x.fillRect(W - 4 - r() ** 2 * 18, y, 24, 10 + r() * 30); }
  yaz(x, "لا اله الا الله", W / 2, sh * 0.5, W - 44, 225, "#17150f"); yaz(x, "محمد رسول الله", W / 2, sh * 1.48, W - 44, 215, "#17150f"); return c; };
export const alMalzeme = (cep) => genelM("al", cep, 5521, (Y) => ({ alBoya: Mt({ map: duzT(), roughness: 0.36 }), alDuzM: Mt({ map: duzT(), roughness: 0.5 }), alDuz: Mt({ map: duzT(), roughness: 0.88 }), alYaprak: Mt({ roughness: 0.75 }), alYazi: Mt({ map: doku(yuzB(), { tekrar: false, tam: true }), roughness: 0.55 }) }), { goz: 0.8, iz: 1.3, nem: 1.4 });
