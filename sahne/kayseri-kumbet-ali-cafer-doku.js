// Ali Cafer Kümbeti'nin kendi taş yüzü: lekesiz, küçük oyuklu tüf. Ortak Kayseri malzemesinin üstüne eklenir.
import { malzeme } from "./kayseri-kumbet-ortak.js";
import { tufDoku } from "./bulut-d-ortak.js";
import { isle, unutulacak } from "./foto.js";
import { Mt } from "./bursevi-hayrani-doku.js";

let onb = null; unutulacak(() => (onb = null));
export function acMalzeme(cep, ek) {
  if (onb) return onb; const t = tufDoku(1.5, 3853);
  return (onb = { ...malzeme(cep, "ac", ek), kyTas: isle(Mt({ map: t, roughness: 0.96 }), "tas", { uv: [4, 4], guc: 0.3, kabart: 1.9, doy: 0.08, buyut: 0.55 }), kyDuz: isle(Mt({ map: t, roughness: 0.95 }), "puruzlu", { uv: [4, 4], guc: 0.4, kabart: 1.3, doy: 0.06 }) });
}
