// Alimoğlu Kümbeti kaplamaları. Renkler Dosseman'ın fotoğrafından ölçüldü (Commons, CC BY-SA 4.0).
import { doku, rasgele, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { gozenekDoku } from "./uc-kumbetler-orgu.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { T_ } from "./fatma-hanim-ortak.js";
import { kuruotT } from "./bulut-d-ahlat-doku.js";
import { lekeM } from "./beylerbeyi-sinan-doku.js";

export const R = {
  pembe: T_(["#ae9886", "#a7907e"]), kirmizi: T_(["#967c6d", "#8f7566"]), turuncu: T_(["#91745c", "#977b62"]), kahve: T_(["#867869", "#7f7162", "#8d7e6e"]), gri: T_(["#81786c", "#7a7165", "#897f73"]), koyu: T_(["#6d645a", "#665d54"]), yesil: T_(["#8d8473", "#867d6c"]),
  derz: T_(["#5a4f43"])[0], bant: T_(["#8b8071", "#84796a", "#93887a", "#7d7263"]), harc: T_(["#c0b497", "#b8ab8e", "#c6bba0"]), kaya: T_(["#9c8b79", "#8f7e6d", "#a69583"]), acik: T_(["#dccbb0"]), duvar: T_(["#75675a", "#6c5f52", "#7e6f61"]), ot: T_(["#c4b48c", "#b3a175", "#d2c6a2", "#9f8f66", "#9a9668"]), cicek: T_(["#c8b93c", "#b5a93f", "#8e9348"]), cali: T_(["#8c7c50", "#9d8b5e", "#7b7448"])
};
// Taşlardaki beyaz tuz ve kireç lekesi (saydam)
function tuz(n = 256) { const [c, x] = tuval(n), r = rasgele(2006); for (let i = 0; i < 900; i++) { const a = r() * 6.283, q = (r() ** 0.7) * n * 0.44, X = n / 2 + q * Math.cos(a), Y = n / 2 + q * Math.sin(a) * 0.8; x.fillStyle = `rgba(238,232,220,${(0.5 * (1 - q / (n * 0.46))).toFixed(3)})`; x.beginPath(); x.ellipse(X, Y, 1 + r() * 7, 1 + r() * 4, r() * 3, 0, 7); x.fill(); } return c; }
let onb = null; unutulacak(() => (onb = null));
export function amMalzeme(cep) {
  if (onb) return onb; const gz = gozenekDoku();
  return (onb = { amTas: isle(Mt({ map: gz, roughness: 1 }), "puruzlu", { uv: [1.5, 1.5], guc: 0.3, kabart: 1.5, doy: 0.05, dik: false }), amOyma: isle(Mt({ map: gz, roughness: 1 }), "puruzlu", { uv: [1, 1], guc: 0.2, kabart: 0.6, doy: 0.04, dik: false }), amKaya: isle(Mt({ map: gz, roughness: 1 }), "puruzlu", { uv: [1.2, 1.2], guc: 0.35, kabart: 1.6, doy: 0.05, dik: false }), amKara: Mt({ color: "#0c0a08", roughness: 1 }), amYer: Mt({ map: doku(kuruotT(61, "#a0926c", ["#c4b68e", "#b0a076", "#80714c", "#d0c39c", "#8f8258"])()), roughness: 1 }), amTuz: lekeM(tuz()), amOt: Mt({ roughness: 1, side: 2 }), idYaprak: Mt({ roughness: 1, side: 2 }) });
}
