// Terzizade Ahmet Efendi Türbesi'nin (Manisa) kaplamaları (tamamı çizim): açık yeşil badana, oluklu sac, kilit taşı
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { doku } from "./dokular.js";
import { duzT } from "./vezir-ortak.js";
import { genelM, parkeB, kabartM } from "./bulut-b-ortak.js";
import { icMalz } from "./pasa-ic.js";
import { cz, leke } from "./barok-ortak.js";
import { levhaM } from "./bulut-b12-ortak.js";

export const R = { tas: T_(["#a9bb9f"]), derz: [0.4, 0.45, 0.36], duvar: [0.722, 0.858, 0.61], kasnak: [0.782, 0.918, 0.67], sac: [0.03, 0.035, 0.035], yesil: [0.012, 0.06, 0.055], yesilK: [0.007, 0.03, 0.028], karanlik: [0.006, 0.007, 0.007], kiremit: T_(["#96584a", "#80493e", "#a56b5a", "#70463c", "#a08070"]), seki: [0.628, 0.692, 0.564], cesme: [0.6, 0.53, 0.43], metal: [0.05, 0.045, 0.04], levha: [0.85, 0.85, 0.82], saydam: [0.47, 0.55, 0.42], yer: [0.72, 0.66, 0.62] };
const badanaT = (kab) => () => cz(1024, 1024, kab ? "#8a8a8a" : "#eceee6", (x, w, h, r) => { if (!kab) leke(x, w, h, 36011, 0.16, "255,255,248", "176,182,164"); for (let i = 0; i < 7000; i++) { const t = r(), a = 2 + r() * 14; x.fillStyle = kab ? (t < 0.5 ? "rgba(60,60,60,.12)" : "rgba(255,255,255,.12)") : t < 0.5 ? "rgba(120,130,108,.05)" : "rgba(255,255,252,.09)"; x.beginPath(); x.ellipse(r() * w, r() * h, a, a * 0.6, r() * 3, 0, 7); x.fill(); } });
export const tzdMalzeme = (cep) => genelM("tzd", cep, 36001, (Y) => ({ ...icMalz("Tzd", cep, Y), tzdDuz: Mt({ map: duzT(), roughness: 0.92 }), tzdYag: Mt({ map: duzT(), roughness: 0.45 }), tzdKir: Mt({ map: duzT(), roughness: 0.92 }), tzdBadana: Mt({ map: doku(Y(badanaT(0)()), { tam: true }), bumpMap: doku(Y(badanaT(1)())), bumpScale: cep ? 1 : 2, roughness: 0.92 }), tzdParke: kabartM(parkeB(36021, { sira: 16, C: [176, 158, 148], derz: "#6a5e58", en: 1.5 }), cep), tzdYazi: levhaM(0.4, 0.3, [["TERZİ ZADE", 0.17, 0.2, 0.76], ["AHMET EFENDİ", 0.4, 0.2, 0.94], ["TÜRBESİ", 0.63, 0.2, 0.56], ["XVII. ASIR", 0.86, 0.2, 0.72]]) }), { goz: 0.3, iz: 0.5, nem: 0.6 });
