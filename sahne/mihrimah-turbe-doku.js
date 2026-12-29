// Mihrimah Sultan Camii avlusundaki türbe (Üsküdar): renkler ve kaplamalar (tamamı çizim). Dayanak: Commons'taki serbest lisanslı fotoğraf.
import { T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { sekizMalzeme } from "./sekiz-ortak.js";

export const R = {
  tas: T_(["#b9b4aa", "#aea99f", "#c5c0b6", "#a29d93", "#bbb3a6", "#bfb8ab", "#b0aca4"]), harc: renk("#8f887c"), silme: renk("#b8b0a0"), sove: T_(["#d6d6d3", "#ccccc9", "#dededb"]), petek: renk("#d9d6cc"), kursun: renk("#9ba3ab"), kursunK: renk("#3c3f43"), alem: renk("#8f9294"), demir: renk("#1f1f1f"),
  sutun: renk("#cfd1cf"), baslik: renk("#c4c1b8"), altin: renk("#b48a35"), siva: renk("#cfc8b8"), kapi: renk("#5e2716"), kapiK: renk("#43190d"), ic: T_(["#b3a78f", "#a99c83", "#bcb199"]), avlu: T_(["#a59c8b", "#998f7e", "#b0a797"]), seki: T_(["#b3aa9a", "#a79d8c", "#beb6a7"]), yer: T_(["#bdb6a8", "#b1aa9c", "#c7c1b4", "#a9a294"]), kutu: renk("#b3a262"),
  camiTas: T_(["#c6bfb0", "#bfb7a7", "#cdc6b8"]), kizil: T_(["#a8695a", "#9d5f51"]), beyaz: T_(["#d3cdc0", "#cbc4b6"]),
  ot: T_(["#5f7d3a", "#6f8d46"])
};
export const mtMalzeme = (cep) => sekizMalzeme("mt", cep, 1578, { guc: 1.55, mermer: "#f1f1ef", damar: 0.6 });
