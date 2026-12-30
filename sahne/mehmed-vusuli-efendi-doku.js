// Mehmed Vusûlî Efendi Türbesi'nin kaplamaları (tamamı çizim).
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { duzT } from "./vezir-ortak.js";
import { siraMoloz } from "./sahabe-ortak.js";
import { tasYuz } from "./hazire-tas-ortak.js";
import { genelM, kabartM } from "./bulut-b-ortak.js";

const isik = (L, k = [1.24, 1.2, 1.13]) => L.map((c) => c.map((v, i) => Math.min(1.05, v * k[i])));
export const R = {
  tas: isik(T_(["#c2b7a4", "#b3a896", "#cfc6b4", "#aca08d", "#c8bdaa", "#bbb09f"])), acik: isik([renk("#e0d8c6")])[0], derz: renk("#8f8574"), sacak: isik([renk("#b5a994")])[0], kursun: renk("#878a92"), dikis: renk("#6d7079"), mermer: isik([renk("#e3ddce")])[0], mermer2: isik([renk("#d3cec2")])[0], ahsap: renk("#6a3d28"), ahsapA: renk("#85553c"), ahsapK: renk("#3d2217"), demir: renk("#2b3d37"), demirK: renk("#27302e"), cam: renk("#0f1513"), al: isik([renk("#e8e6df")])[0], tunc: renk("#6f665b"),
  doseme: isik(T_(["#c4bcae", "#b7afa2", "#cfc7b9"])), somon: isik([renk("#cf9f82")])[0], kapak: isik([renk("#9a9484")])[0], yosun: renk("#6c7740"), toprak: renk("#77654f"), kabir: isik(T_(["#d6cebf", "#cbc2b2", "#ded6c8"])), moloz: [1.05, 1.02, 0.96], ot: T_(["#5a7239", "#6b8345", "#4a6030"]), gul: T_(["#3f5f34", "#4d7040", "#365230"]), cicek: T_(["#d8406f", "#e2577f"]), kuru: T_(["#a5662c", "#8d5a2b", "#b98634", "#6f4a28"])
};
export const mvMalzeme = (cep) => genelM("mv", cep, 5311, (Y) => ({ ...tasYuz("mv", cep), mvDuzM: Mt({ map: duzT(), roughness: 0.6 }), mvDuz: Mt({ map: duzT(), roughness: 0.9 }), mvYaprak: Mt({ roughness: 0.75 }), mvMoloz: kabartM(siraMoloz(5321, ["#b7ab97", "#a89c88", "#c3b8a4", "#9f9480"], "#a89d8b", { sira: 14, w0: 0.3, w1: 0.8, bos: 0.02 }).map(Y), cep) }), { goz: 2.4, iz: 1.5, nem: 1.4 });
