// Sarı Gazi Türbesi (Sarıgazi, Sancaktepe): renkler ve kaplamalar (tamamı çizim). Dayanak: Commons'taki serbest lisanslı fotoğraf.
import { T_, Mt } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { soMalzeme, duzDoku } from "./surici-orgu.js";
import { isle } from "./foto.js";

export const R = {
  gri: T_(["#cfcec6", "#bdbdb7", "#dcd9ce", "#b0b1ac", "#cbc7bc", "#d5d4ce", "#c2c3bf", "#d6d1c5", "#9c9d99", "#c4bcab"]), sari: T_(["#a08a62", "#b09a70", "#8a7654", "#b8a988", "#a39a86", "#7e6c50", "#ab9264", "#94805a"]), harc: renk("#7b766c"),
  tugla: T_(["#a27565", "#94685a", "#ae8272", "#8a6154", "#a98a78"]), derz: renk("#7a675a"), siva: renk("#efe6da"), sove: renk("#dfe1de"), demir: renk("#1d2124"), dograma: renk("#d9d8d2"), beton: renk("#a5a49c"), kirmizi: renk("#b0161f"), levha: renk("#f3e9e4"), ahsap: renk("#6b4a33"),
  ardic: T_(["#7fa848", "#97be55", "#668f3c", "#b4d06a"]), servi: T_(["#6b7d48", "#7d9054", "#586a3e", "#93a562"]), kabuk: renk("#665543"),
  ot: T_(["#5d7a2f", "#6f8c38", "#4a6627", "#84994a"]), gul: T_(["#3f5e2c", "#527337", "#355026", "#64853f"]), dal: renk("#5a4a38"), asfalt: renk("#a39f96")
};
export const sgMalzeme = (cep) => soMalzeme("sg", cep, 1463, () => { const d = duzDoku(); return { sgTas: isle(Mt({ map: d, roughness: 0.93 }), "tas", { uv: [4, 4], guc: 0.8, kabart: 2.8, doy: 0.12, buyut: 0.6 }), sgTugla: isle(Mt({ map: d, roughness: 0.94 }), "puruzlu", { uv: [4, 4], guc: 0.7, kabart: 1.3, doy: 0.08 }) }; });
