// Şeyhülislâm Sun'ullah Efendi Türbesi (Tezgâhçılar Camii, Fatih): renkler ve kaplamalar (tamamı çizim). Dayanak: Commons'taki serbest lisanslı fotoğraf.
import { T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { sekizMalzeme } from "./sekiz-ortak.js";
import { kirM } from "./bulut-d-ortak.js";

export const R = {
  tas: T_(["#d2c8bd", "#cbc1b6", "#d8cec3", "#c5bbaf", "#cfc4b7", "#c0b6aa"]), harc: renk("#b3aaa1"), silme: renk("#b9b1a8"), sove: renk("#cfc7bf"), etek: T_(["#8f877c", "#9b9387", "#837b70", "#a39a8e"]), yosun: T_(["#5c5a3c", "#6b6a44", "#4c4a33", "#7a7452"]), koyu: renk("#3a342f"), leke: renk("#8a827b"),
  cati: renk("#7d7f7c"), catiK: renk("#4a4d4a"), petek: renk("#d9d6d0"), demir: renk("#e4e4e2"), dograma: renk("#dfe0de"), tugla: T_(["#a8604f", "#b87362", "#96564a"]), boru: renk("#b98a83"),
  pembe: renk("#b5818a"), bordo: renk("#5a2a2c"), krem: renk("#dcd3bd"), sacak: renk("#6d5550"), kiremit: T_(["#93523f", "#a2604a", "#874a39"]), beyaz: renk("#e6e6e3"), perde: renk("#8e1019"), siva: renk("#a88f84"), siva2: renk("#8d7b72"), direk: renk("#4a3d38"), dal: renk("#54453c"), ot: T_(["#76803f", "#8b8a4a", "#5f6b36"])
};
export const suMalzeme = (cep) => sekizMalzeme("su", cep, 1612, { guc: 1.7 }, () => ({
  suKir: kirM(cep, 1613, { ust: 0.95, ustB: 0.26, akinti: 0.5, leke: 0.6, dip: 0.8, dipB: 0.07 }), suKirD: kirM(cep, 1617, { ust: 0.5, ustB: 0.25, akinti: 0.7, leke: 0.7, dip: 0.5, dipB: 0.3, renk: [74, 58, 50] })
}));
