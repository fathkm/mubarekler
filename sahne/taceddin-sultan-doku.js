// Tâceddin Sultan Dergâhı: ölçüler, renkler ve kaplamalar (tamamı çizim). Dayanak: Commons fotoğrafları (Dosseman 2005, CC BY-SA 4.0; hazire kareleri, CC BY-SA 4.0; Mehmet Akif Ersoy müze evi, kamu malı).
import { doku, rasgele, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { lekele } from "./fatih.js";
import { sarma, gul } from "./bursa-ortak.js";
import { gozenekDoku } from "./uc-kumbetler-orgu.js";
import { Mt, Ic, tek, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { kirMalzeme } from "./akdede-orgu.js";

export const R = {
  moloz: T_(["#938878", "#8d8374", "#988d7d", "#8a7f71", "#9b8f7f", "#908475", "#998879", "#867d6f"]), pembe: T_(["#a28879", "#9c8172"]), harc: renk("#958a7a"), sove: T_(["#a08c7f", "#978477", "#a89385"]),
  kaide: T_(["#93817a", "#8a7871", "#9a8880", "#8f7e74"]), min: T_(["#b89a85", "#b0907b", "#bfa28d", "#a98a77", "#b6957f"]), kiremit: T_(["#8c5a47", "#825241", "#95634f", "#774d3f", "#865c4b"]), ahsap: renk("#33241c"), demir: renk("#1b1b1c"),
  beyaz: renk("#e2e1dc"), asi: renk("#5a2a22"), oluk: renk("#a9adb0"), mermer: T_(["#c4c2ba", "#bab8b0", "#cdcac1", "#b0afa8"]), andezit: T_(["#6f625e", "#67595a", "#776a65"]), krem: renk("#d8c49b"), yes: T_(["#4e6c3a", "#5f7c45", "#6f8a52", "#465f35"]), kuru: T_(["#a08c5a", "#8f7a4c", "#7a5a3c"])
};
const gri = (v) => `rgb(${v},${v},${v})`;
const kucult = (c, k) => { const [d, y] = tuval(c.width * k, c.height * k); y.drawImage(c, 0, 0, d.width, d.height); return d; };
// Hazire şahidesi: satırlar okunamadığından her bölmede kıvrık dal kabartması
const satir = (kab) => { const w = 512, h = 1024, [c, x] = tuval(w, h); x.fillStyle = kab ? gri(120) : "#cfccc3"; x.fillRect(0, 0, w, h); if (!kab) lekele(x, w, h, 7301, 0.24); const d = kab ? gri(225) : "#dedbd2", g = kab ? gri(60) : "#8f8c83"; for (let j = 0; j < 8; j++) { const Y = 8 + j * 127; x.fillStyle = g; x.fillRect(0, Y - 5, w, 4); x.fillStyle = d; x.fillRect(0, Y, w, 7); for (let i = 0; i < 6; i++) for (const [o, r] of [[4, g], [0, d]]) sarma(x, 44 + i * 86 + o, Y + 66 + o, 42, (i + j) % 2 ? 1 : -1, { dal: r, yaprak: [r, r], cicek: [r, r, g], kalin: 6, bas: i + j }); } return c; };
// Sandukaların örtüsü: yeşil atlas, sırma dal; kenarda bordür (yazısı küçük fotoğrafta seçilmiyor)
const ortu = () => { const w = 1024, h = 512, [c, x] = tuval(w, h), a = "#8f7c40", K = { dal: a, yaprak: [a, "#9e8a4c"], cicek: [a, "#a8945a", "#0c4229"], kalin: 4 }; x.fillStyle = "#0c4a2f"; x.fillRect(0, 0, w, h); for (let j = 0; j < 3; j++) for (let i = 0; i < 9; i++) sarma(x, 64 + i * 112, 108 + j * 148, 58, (i + j) % 2 ? 1 : -1, { ...K, bas: i + j }); x.strokeStyle = a; for (const [q, l] of [[8, 12], [34, 4]]) { x.lineWidth = l; x.strokeRect(q, q, w - 2 * q, h - 2 * q); } return c; };
const hali = () => { const n = 512, [c, x] = tuval(n), r = rasgele(7303); x.fillStyle = "#4f6b2c"; x.fillRect(0, 0, n, n); x.fillStyle = "#a32430"; x.fillRect(0, 230, n, 34); for (let i = 0; i < 16000; i++) { x.fillStyle = `rgba(${r() < 0.5 ? "0,0,0" : "255,255,255"},.07)`; x.fillRect(r() * n, r() * n, 2, 2); } return c; };
const kitabe = () => { const w = 1024, h = 512, [c, x] = tuval(w, h); x.fillStyle = "#c9c4b6"; x.fillRect(0, 0, w, h); lekele(x, w, h, 7304, 0.2); for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { const X = 20 + i * 497, Y = 20 + j * 240; x.strokeStyle = "#8e8879"; x.lineWidth = 6; x.beginPath(); x.roundRect(X, Y, 487, 226, 40); x.stroke(); for (let k = 0; k < 4; k++) sarma(x, X + 72 + k * 114, Y + 113, 62, k % 2 ? 1 : -1, { dal: "#6d6759", yaprak: ["#6d6759", "#7b7566"], cicek: ["#6d6759", "#7b7566", "#c9c4b6"], kalin: 6, bas: k + j }); } return c; };
const tabela = () => { const w = 256, h = 384, [c, x] = tuval(w, h); x.fillStyle = "#26262a"; x.fillRect(0, 0, w, h); x.fillStyle = "#e4e2da"; x.textAlign = "center"; x.font = "700 34px Georgia, serif"; x.fillText("MEHMED AKİF", w / 2, 250, 226); x.fillText("KÜLTÜR EVİ", w / 2, 296, 226); gul(x, w / 2, 120, 46, ["#c9c4b4", "#a9a493", "#26262a"]); return c; };
const cerceve = () => { const w = 256, h = 320, [c, x] = tuval(w, h); x.fillStyle = "#6e5424"; x.fillRect(0, 0, w, h); x.fillStyle = "#1a1712"; x.fillRect(24, 24, w - 48, h - 48); gul(x, w / 2, h / 2, 60, ["#c4a04a", "#94762e", "#1a1712"]); return c; };
let onb = null; unutulacak(() => (onb = null));
export function tcMalzeme() {
  if (onb) return onb; const gz = gozenekDoku(), I = (o, f, k, K = Mt) => isle(K({ map: gz, ...o }), f, { uv: [4, 4], doy: 0.1, ...k });
  return (onb = {
    tcTas: I({ roughness: 0.96 }, "tas", { guc: 0.75, kabart: 1.4, buyut: 0.5 }), tcMin: I({ roughness: 0.94 }, "tas", { guc: 0.55, kabart: 1, buyut: 0.6 }), tcDuz: I({ roughness: 1 }, "siva", { guc: 0.6, kabart: 1 }), tcSiva: I({ roughness: 0.95 }, "siva", { guc: 0.13, kabart: 0.6 }), tcAhsap: I({ roughness: 0.7 }, "ahsap", { uv: [2, 2], guc: 0.5, kabart: 0.5 }), tcKiremit: Mt({ roughness: 0.88 }), tcMermer: I({ roughness: 0.75 }, "mermer", { guc: 0.6, kabart: 0.6 }), tcYazi: Mt({ map: doku(kucult(satir(0), 0.5)), bumpMap: doku(kucult(satir(1), 0.5), { renk: false }), bumpScale: 5, roughness: 0.8 }),
    tcDemir: Mt({ roughness: 0.45, metalness: 0.4 }), tcCam: Mt({ color: "#3c4a50", roughness: 0.1, metalness: 0.35 }), tcKara: Mt({ color: "#0e0d0c", roughness: 1 }), tcBoya: Mt({ roughness: 0.55 }), tcOt: Mt({ roughness: 1 }), tcKitabe: tek(kucult(kitabe(), 0.5), { roughness: 0.8 }), tcTabela: tek(tabela(), { roughness: 0.35 }), vKtc: kirMalzeme(1901, { ak: 1, nem: 1.1, sol: 0.8 }), vKtcB: kirMalzeme(1921, { ak: 0.45, nem: 0.6, sol: 0 }),
    icSiva: Ic({ roughness: 0.95 }), icTas: I({ roughness: 0.95 }, "tas", { guc: 0.6, kabart: 1 }, Ic), icAhsap: I({ roughness: 0.4 }, "ahsap", { uv: [2, 2], guc: 0.5, kabart: 0.4 }, Ic), icOrtu: tek(kucult(ortu(), 0.75), { roughness: 0.45 }, Ic), icSaten: Ic({ roughness: 0.34 }), icYesil: Ic({ color: "#1a5b3a", roughness: 0.5 }), icHali: Ic({ map: doku(hali()), roughness: 1 }), icGun: Ic({ color: "#ffffff", emissive: "#e9f2fb", emissiveIntensity: 1 }), icMetal: Ic({ roughness: 0.45, metalness: 0.4 }), icCam: Ic({ color: "#39444a", roughness: 0.1 }), icLevha: tek(cerceve(), { roughness: 0.4 }, Ic),
    icAltin: Ic({ color: "#b98f3e", metalness: 0.9, roughness: 0.3 }), icKristal: Ic({ color: "#dfe6ea", roughness: 0.08, metalness: 0.35 }), icAlev: Ic({ color: "#fff1d6", emissive: "#ffd9a0", emissiveIntensity: 1.6 })
  });
}
