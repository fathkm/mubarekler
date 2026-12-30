// Ahî Yûsuf Camii ve Türbesi'nin kaplamaları (tamamı çizim): badana, moloz istinat duvarı, taş döşeme, tuğla kapı
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { duzT } from "./vezir-ortak.js";
import { doku } from "./dokular.js";
import { cz, leke } from "./barok-ortak.js";
import { genelM, kabartM } from "./bulut-b-ortak.js";
import { kesmeOrgu } from "./kesme-orgu-ortak.js";

const isik = (L, k = [1.2, 1.18, 1.14]) => L.map((c) => c.map((v, i) => Math.min(1.05, v * k[i])));
export const R = { tas: isik(T_(["#8a7a62"])), derz: renk("#6d6352"), beyaz: [0.86, 0.865, 0.87], beyazK: [0.74, 0.75, 0.77], demir: [0.045, 0.043, 0.045], ahsap: [0.17, 0.065, 0.045], ahsapB: [0.2, 0.085, 0.04], koyu: [0.02, 0.018, 0.017], kiremit: isik(T_(["#8c6a55", "#a37a60", "#776052", "#b18c70", "#6e5b50", "#97826e"])), kahve: [0.13, 0.085, 0.07], levha: [0.85, 0.85, 0.83] };
export const DV = [4, 3.2], DO = [4, 4];
const duvT = () => kesmeOrgu(...DV, 200, 14011, { K: ["#8d7a5c", "#9b8868", "#7a694f", "#a59272", "#857156", "#6f6250"], harc: "#5d5240", sira: [0.3, 0.26, 0.34, 0.24, 0.3, 0.28, 0.32, 0.26, 0.3, 0.3, 0.3], boy: [0.22, 0.5], der: 0.012, asin: 0.03, goz: 0.14, kir: 0.26, ton: 0.2, tane: 30, leke: [["52,60,38", 0.24], ["60,48,36", 0.24]], n: 70 });
const dosT = () => kesmeOrgu(...DO, 180, 14021, { K: ["#b3afa7", "#bdb9b1", "#a8a49c", "#b9b3a8"], harc: "#8e8a82", sira: 0.4, boy: [0.4, 0.8], der: 0.006, asin: 0.004, goz: 0.1, kir: 0.16, ton: 0.08, tane: 20, leke: [["120,112,100", 0.18], ["210,206,198", 0.14]], n: 50 });
const badT = () => cz(1024, 1024, "#ffffff", (x, w, h, r) => { leke(x, w, h, 14031, 0.07, "255,255,255", "170,176,186"); for (let i = 0; i < 40; i++) { const X = r() * w, Y = r() * h; x.fillStyle = "rgba(120,124,130,.12)"; x.fillRect(X, Y, 1 + r() * 2, 8 + r() * 50); } });
export const ymMalzeme = (cep) => genelM("ym", cep, 14001, (Y) => ({ ymDuz: Mt({ map: duzT(), roughness: 0.92 }), ymDuzM: Mt({ map: duzT(), roughness: 0.45 }), ymBadana: Mt({ map: doku(Y(badT()), { tam: true }), roughness: 0.96 }), ymKiremit: Mt({ roughness: 0.88 }), ymDuvar: kabartM(duvT().map(Y), cep, {}, 4), ymDose: kabartM(dosT().map(Y), cep, {}, 1.5), ymTugla: Mt({ map: duzT(), roughness: 0.95 }), ymCam: Mt({ roughness: 0.15, metalness: 0.2 }) }), { goz: 0.8, iz: 0.5, nem: 0.6 });
