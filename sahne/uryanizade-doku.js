// Üryanizade Ahmed Esad Efendi Türbesi (Eyüpsultan): renkler ve kaplamalar (tamamı çizim). Dayanak: Commons'taki iki serbest lisanslı fotoğraf.
import { T_, Mt } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { isle } from "./foto.js";
import { sekizMalzeme } from "./sekiz-ortak.js";
import { kirM } from "./bulut-d-ortak.js";
import { syMalzeme } from "./siyavus-pasa-doku.js";

export const R = {
  mermer: T_(["#c9bea6", "#c1b69d", "#d0c5ae"]), pano: T_(["#cbc3ae", "#c4bba6"]), kaide: T_(["#c2b6a0", "#cbbfa8", "#b9ad98"]), silme: renk("#c6bba3"), korkuluk: renk("#c9ccca"), kursun: renk("#8296b0"), kursunK: renk("#56606c"), pembe: renk("#e6b9b1"), demir: renk("#1d1a17"),
  temel: T_(["#7d705c", "#8d7f69", "#6d614f", "#9a8b73", "#5f5445"]), harc: renk("#574d40"), duvar: T_(["#a3967f", "#b0a28a", "#94876f", "#bcae96"]), duvarH: renk("#857a67"), yer: T_(["#c9c1b0", "#c0b8a7", "#d0c9b9", "#b9b09f"]), yerH: renk("#aaa190"), ahsap: renk("#7a4a30"), kiremit: renk("#3c3f45"), ot: T_(["#6c8f3a", "#83a548", "#56772e"])
};
export const urMalzeme = (cep) => ({ ...syMalzeme(cep), ...sekizMalzeme("ur", cep, 1889, { guc: 1.3, mermer: "#f1eee6", damar: 1.0 }, () => ({
  urSiva: isle(Mt({ roughness: 0.94 }), "puruzlu", { uv: [2.6, 2.6], guc: 0.16, kabart: 0.35, doy: 0.02 }), urYer: isle(Mt({ roughness: 0.85 }), "puruzlu", { uv: [1.6, 1.6], guc: 0.3, kabart: 0.4, doy: 0.03 }),
  urKir: kirM(cep, 1890, { ust: 0.5, ustB: 0.12, akinti: 0.45, leke: 0.2, dip: 0.3, dipB: 0.08, renk: [92, 74, 48], yosun: [86, 74, 50] }), urKirK: kirM(cep, 1891, { ust: 0.75, ustB: 0.35, akinti: 0.6, leke: 0.6, dip: 0.4, dipB: 0.3, renk: [72, 58, 40], yosun: [70, 64, 40] })
})) });
