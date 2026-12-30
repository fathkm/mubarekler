// Molla Fenârî: renkler ve kaplamalar (tamamı çizim). Dayanak: Mustafa DUMAN'ın Commons'taki panoraması.
import { T_, Mt } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { isle } from "./foto.js";
import { doku } from "./dokular.js";
import { sekizMalzeme } from "./sekiz-ortak.js";
import { kirM } from "./bulut-d-ortak.js";
import { almasikT, dosemeT, eskiT, kiremitT, molozT } from "./bulut-d-bursa.js";

const G_ = (h, k) => renk(h).map((v) => v * k);
export const R = {
  yuz: [1.12, 1.1, 1.06], beyaz: G_("#e8e8e4", 1.12), sacak: G_("#e6dfd2", 1.12), mermer: G_("#d6cfc2", 1.18), mermerG: G_("#b9b3a8", 1.12), beton: G_("#c6c1b6", 1.12), harpusta: G_("#cfcdc8", 1.18), harc: renk("#8b8478"), kursun: G_("#7f8486", 1.05), kursunK: G_("#4e5355", 1.0), kaplama: G_("#cdc8ba", 1.08), ahsap: G_("#a2673c", 1.12), ahsapK: G_("#6b4a34", 1.0), sacakA: G_("#a0714a", 1.1), kiremit: G_("#a5593f", 1.0), tugla: G_("#9a7460", 1.05), yesil: G_("#2f6e54", 1.05), kafes: G_("#4d7560", 1.05), siyah: renk("#34343a"), bank: G_("#9a5a3a", 1.05), pirinc: G_("#a5764a", 1.1), cam: renk("#23282b"), camA: G_("#8fa3a8", 1.0), toprak: G_("#86734f", 1.05), mezar: G_("#a9a69d", 1.05), mezarB: G_("#dcd8cd", 1.08), govde: G_("#5f5244", 1.0), govdeK: G_("#6d5f51", 1.0),
  defne: T_(["#5c7a35", "#74923f", "#48642c", "#8ba952", "#3b5426"]), cali: T_(["#5f8a34", "#79a544", "#4a7029"]), gulY: T_(["#3d5c34", "#50723f", "#2f4a2a"]), gul: T_(["#b5283a", "#cf3a4b", "#96202f"]), servi: T_(["#3c5030", "#4b6239", "#2f4126"]), ot: T_(["#6f9a3a", "#86b04a", "#577c2e"])
};
const TUG = ["#a5806a", "#99735e", "#ae8c76", "#8e6a57"];
export const mfMalzeme = (cep) => sekizMalzeme("mf", cep, 1431, { guc: 0.9 }, () => ({
  mfCami: Mt({ map: doku(almasikT(1432, [["tug", 1], ["tug", 1], ["tug", 1], ["moloz", 2.4], ["tug", 1], ["tug", 1], ["tug", 1], ["moloz", 2.2], ["tug", 1], ["tug", 1], ["tug", 1], ["tug", 1]], { tas: ["#a08d7a", "#927f6e", "#ab9883"], tug: TUG, harc: "#a08d79", en: [0.1, 0.22], tugla: 6, derz: 7 })()), roughness: 0.94 }),
  mfMoloz: Mt({ map: doku(molozT(1433, ["#a89a84", "#968a78", "#b5a68c", "#8a8172", "#bba98d", "#a88f74"], "#857a69", { g: 8, yas: 1.9, derz: 0.13 })()), roughness: 0.95 }), mfKesme: Mt({ map: doku(dosemeT(1434, ["#9a8260", "#8a7455", "#a58e6b", "#7c694e"], "#5a4c3a", { sira: [1, 1, 1, 1], en: [0.2, 0.34], derz: 7, k: 0.26 })()), roughness: 0.94 }),
  mfDoseme: Mt({ map: doku(dosemeT(1435, ["#bdb5a6", "#b3ab9d", "#c5bdae", "#aaa294", "#c0b6a4"], "#8d8577", { k: 0.17 })()), roughness: 0.9 }), mfMermer: Mt({ map: doku(eskiT(1436, "#e6e1d6", "120,108,92", 0.12, { damar: 16 })()), roughness: 0.6 }), mfSiva: Mt({ map: doku(eskiT(1437, "#efeee9", "120,110,96", 0.09)()), roughness: 0.92 }), mfEski: Mt({ map: doku(eskiT(1438, "#dcd8cf", "70,64,54", 0.26)()), roughness: 0.92 }), mfAhsap: Mt({ map: doku(eskiT(1439, "#e0cdb8", "90,50,24", 0.2, { damar: 60 })()), roughness: 0.7 }), mfKursun: Mt({ map: doku(eskiT(1440, "#d6d8d8", "70,74,76", 0.2)()), roughness: 0.6, metalness: 0.2 }),
  mfKiremit: Mt({ map: doku(kiremitT(1441)()), roughness: 0.9 }), mfKir: kirM(cep, 1442, { ust: 0.12, akinti: 0.08, leke: 0.05, dip: 0.2 }), mfYer: isle(Mt({ roughness: 0.98 }), "puruzlu", { uv: [1, 1], guc: 0.8, kabart: 0.7, doy: 0.05 }), mfDemir: Mt({ roughness: 0.5, metalness: 0.25 }), mfCam: Mt({ roughness: 0.15, metalness: 0.1 }), mfKabuk: isle(Mt({ roughness: 0.95 }), "puruzlu", { uv: [1, 1], guc: 0.8, kabart: 1.2, doy: 0.03 }), mfOt: Mt({ roughness: 0.6, side: 2 })
}));
