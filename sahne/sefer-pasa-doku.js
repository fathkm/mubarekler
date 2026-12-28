// Sefer Paşa Türbesi (Tokat): ölçüler, renkler, kaplamalar. Renkler Dosseman'ın üç fotoğrafından ölçüldü (Commons, CC BY-SA 4.0).
import { doku, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { ciz, lekele } from "./fatih.js";
import { blok } from "./bursa-ortak.js";
import { gozenekDoku } from "./uc-kumbetler-orgu.js";
import { Mt, cift, sivaD } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { kirik } from "./ahmed-gazi-becin-ortak.js";

const T_ = (L) => L.map((c) => renk(c));
/* K(a, b): a sokak yönü (doğu-kuzeydoğu), b kuzey-kuzeybatı; h kapı önünden metre */
export const Q = { A: 3.8, PT: 5.45, H: 7.55, T: 12.1, FL: 1.25, AI: 2.95, YB: -3.55, YA: -10.4, DR: -1.75 };
export const R = { kulah: T_(["#a29d93", "#98938a", "#aaa59b", "#938e86", "#a49e96", "#9d978d"]), pah: T_(["#a09b92", "#96928a", "#aaa69c", "#9b968d"]), kose: T_(["#b3a894", "#a89d89", "#beb3a0", "#a0947f"]), duvar: T_(["#8c867e", "#827c75", "#96908a", "#7c7772", "#8f8781"]), sokak: T_(["#a3907b", "#98856f", "#ad9a85", "#927f6b"]), derz: renk("#b1aca3"), derzK: renk("#7f7a72"), tugla: T_(["#a06a5a", "#935c4e", "#ab7867", "#885347", "#b48877"]), derzT: renk("#b9b2a8"), demir: renk("#59646e"), kirik: T_(["#c3a386", "#b8967a", "#d0b498", "#a98469", "#b9ad9c"]), kirmizi: T_(["#a5694f", "#97604a", "#b57c60", "#8f7a68"]) };
const parke = () => ciz(512, 512, "#6f6d69", (x, w, h, r) => { for (let j = 0; j < 16; j++) for (let i = -1; i < 17; i++) { const v = 132 + r() * 40, X = i * 32 + (j & 1) * 16, Y = j * 32; x.fillStyle = `rgb(${v | 0},${(v * 0.985) | 0},${(v * 0.95) | 0})`; x.beginPath(); for (const [a, b] of [[1.5, 1.5], [12, 1.5], [16, 5], [20, 1.5], [30.5, 1.5], [30.5, 30.5], [20, 30.5], [16, 27], [12, 30.5], [1.5, 30.5]]) x.lineTo(X + a, Y + b); x.fill(); } lekele(x, w, h, 1251, 0.16); });
const toprak = () => ciz(512, 512, "#a59a8a", (x, w, h, r) => { lekele(x, w, h, 1252, 0.2); for (let i = 0; i < 3800; i++) { const v = r(), q = 0.8 + r() ** 5 * 4; x.fillStyle = v < 0.45 ? `rgba(92,80,66,${0.2 + r() * 0.35})` : `rgba(212,202,186,${0.15 + r() * 0.35})`; x.beginPath(); x.ellipse(r() * w, r() * h, q, q * 0.7, r() * 3, 0, 7); x.fill(); } for (let i = 0; i < 240; i++) { x.fillStyle = ["#8a6f3c", "#a5874c", "#77602f"][i % 3]; x.beginPath(); x.ellipse(r() * w, r() * h, 5, 2.6, r() * 3, 0, 7); x.fill(); } });
let onb = null; unutulacak(() => (onb = null));
export function spMalzeme(cep) {
  if (onb) return onb; const kc = (c, k = cep ? 0.5 : 1) => { if (k === 1) return c; const [y, x] = tuval(Math.round(c.width * k), Math.round(c.height * k)); x.imageSmoothingQuality = "high"; x.drawImage(c, 0, 0, y.width, y.height); return y; }, gz = gozenekDoku();
  const MT = { tohum: 1253, tas: ["#a39b8d", "#8b8780", "#b4ac9d", "#989186", "#7c7a77", "#aaa190", "#ab8a74", "#a3705a", "#c0b5a4", "#938c82", "#aa917c", "#86817a", "#9c958a", "#8f8a83", "#b0a797"], harc: "#918e87", q0: 9, q1: 30, sik: 0.9, dene: 14000, n: cep ? 512 : 1024 };
  return (onb = {
    spTas: isle(Mt({ map: gz }), "tas", { uv: [4, 4], guc: 0.22, kabart: 1, doy: 0.05, buyut: 0.6 }), spSilme: isle(Mt({ map: gz }), "puruzlu", { uv: [4, 4], guc: 0.45, kabart: 0.6, doy: 0.06, dik: false }), spMoloz: isle(cift((k) => kirik(k, MT), 7), "puruzlu", { uv: [4, 4], guc: 0.45, kabart: 1, doy: 0.08, dik: false }), spTugla: isle(Mt({ map: gz }), "puruzlu", { uv: [4, 4], guc: 0.3, kabart: 0.4, doy: 0.06, dik: false }),
    spParke: Mt({ map: doku(kc(parke())) }), spToprak: Mt({ map: doku(kc(toprak())), roughness: 1 }), spBasamak: isle(Mt({ map: doku(kc(blok(1254, ["#908b84", "#86817b", "#9a958e"], { sira: 6, w0: 0.8, w1: 1.4, derz: "#6d6963", dg: 2, yas: 0.2 }))) }), "puruzlu", { uv: [4, 4], guc: 0.3, kabart: 0.4, doy: 0.05, dik: false }),
    spSiva: Mt({ map: doku(sivaD(1255, 0.06)), color: "#dcdcd8" }), spDemir: Mt({ roughness: 0.5, metalness: 0.4 }), spKara: Mt({ color: "#0f0e0d", roughness: 1 }), spCam: Mt({ color: "#3a444a", roughness: 0.1, metalness: 0.3 }), spAhsap: Mt({ roughness: 0.8 }), spAltin: Mt({ color: "#5d6a5a", metalness: 0.6, roughness: 0.45 }), spBitki: Mt({ roughness: 1 })
  });
}
