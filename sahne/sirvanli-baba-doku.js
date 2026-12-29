// Şirvanlı Baba (Yukarı Türbe, Amasya): kaplamalar (tamamı çizim). Renk ve yazı dayanağı: Şenay Bakır'ın Commons'taki 2023 tarihli fotoğrafı (CC BY-SA 4.0).
import { tuval } from "./dokular.js";
import { isle } from "./foto.js";
import { eskit } from "./bursa-ortak.js";
import { malzeme, levhaM } from "./cimcime-ortak.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";

export const R = {
  moloz: T_(["#aca698", "#b6b0a1", "#a19c90", "#bcb5a5", "#9a958a", "#b0a591", "#a8a59d", "#beb7a7"]), kesme: T_(["#b9b4a6", "#c2bcad", "#b0aa9c", "#c8c2b3", "#aaa59a"]), harc: renk("#b9b1a0"), derz: renk("#9c9484"), silme: renk("#bfb9aa"),
  tugla: T_(["#aa8370", "#b38d79", "#a07764", "#ba9883", "#a98672"]), sacak: T_(["#a06a50", "#b07a5e", "#8d5a44", "#b98b70"]), kiremit: T_(["#965545", "#8a4c3e", "#a5624f", "#7c4336", "#9c5d4c", "#74453a", "#aa7160", "#905041"]), acik: T_(["#c2a48e", "#b9907a", "#8e8a80"]),
  ahsap: renk("#4a2418"), koyu: renk("#2c1711"), lambri: renk("#6a3220"), cati: renk("#5d2f27"), demir: renk("#1a1a1c"), beyaz: renk("#d9d9d4"), pirinc: renk("#8c7434"), hali: renk("#a3161f"), cit: T_(["#a59b8f", "#b0a699", "#9b9186"]), cam: [1, 1, 1],
  yaprak: T_(["#4d6b2f", "#5d7d39", "#3f5a28", "#6f8c46"]), kuru: T_(["#b3a067", "#c2b07a", "#9d9158", "#7f8a4c"])
};
const levha = () => { const [c, x] = tuval(640, 300); x.fillStyle = "#f2f0ec"; x.fillRect(0, 0, 640, 300); eskit(c, x, 1867, 0.06); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#b3202a"; x.fillRect(0, 0, 640, 84); x.font = "700 78px 'Times New Roman', serif"; x.fillText("YUKARI TÜRBE", 320, 142, 600); x.fillText("CAMİİ", 320, 236); return c; };
export const sbMalzeme = (cep) => malzeme("sb", cep, () => ({
  sbKiremit: isle(Mt({ roughness: 0.92 }), "puruzlu", { uv: [1, 1], guc: 0.5, kabart: 0.8, doy: 0.1 }), sbCam: Mt({ color: "#1b2022", roughness: 0.14, metalness: 0.4 }), sbLevha: levhaM(levha(), cep), sbYaprak: Mt({ roughness: 1 }),
  sbNaylon: Mt({ color: "#c9cbc6", roughness: 0.25, transparent: true, opacity: 0.3, depthWrite: false }), sbHali: Mt({ color: "#ffffff", roughness: 1 })
}));
