// Hardal Tülce Baba Türbesi'nin kaplamaları (tamamı çizim): koyu bazalt moloz, harçlı ayak sıvası
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { doku } from "./dokular.js";
import { duzT } from "./vezir-ortak.js";
import { genelM } from "./bulut-b-ortak.js";
import { icMalz } from "./pasa-ic.js";
import { cz, leke } from "./barok-ortak.js";
import { tasTugla } from "./bulut-b11-ortak.js";

export const R = { tas: T_(["#6a645c"]), derz: [0.35, 0.33, 0.3], duvar: [0.8, 0.78, 0.74], kuru: [0.42, 0.4, 0.38], ayak: [0.44, 0.41, 0.36], bazalt: T_(["#7a7067", "#6a6159", "#8a7f73", "#978b7d", "#736a63"]), demir: [0.05, 0.05, 0.055], dal: [0.16, 0.12, 0.09], ot: [[0.42, 0.4, 0.18], [0.5, 0.45, 0.24], [0.34, 0.37, 0.15], [0.55, 0.48, 0.28]], toprak: [0.3, 0.26, 0.17] };
export const MO = [3, 1.42];
const orgu = tasTugla(cz, leke, { en: 4, boy: 1.9, px: 1536, tohum: 32011, harc: "#9a948a", lek: ["176,170,160", "92,88,84"], K: [[108, 99, 90], [92, 84, 77], [126, 115, 103], [142, 130, 116], [100, 93, 88], [156, 143, 126], [84, 77, 72]], T: [[80, 76, 72]], L: [["s", 0, 0.3, 0.2, 0.5, 34, 0], ["s", 0.3, 0.56, 0.18, 0.42, 34, 0], ["s", 0.56, 0.86, 0.2, 0.5, 36, 0], ["s", 0.86, 1.1, 0.16, 0.4, 32, 0], ["s", 1.1, 1.4, 0.2, 0.46, 36, 0], ["s", 1.4, 1.62, 0.16, 0.38, 30, 0], ["s", 1.62, 1.9, 0.18, 0.44, 32, 0]] });
const sivaT = () => cz(1024, 1024, "#cfc8bb", (x, w, h, r) => { leke(x, w, h, 32021, 0.5, "226,220,206", "112,104,94"); for (let i = 0; i < 46; i++) { const t = 110 + r() * 50; x.fillStyle = `rgba(${t},${t * 0.95},${t * 0.9},.75)`; x.beginPath(); x.ellipse(r() * w, r() * h, 6 + r() * 30, 5 + r() * 18, r() * 3, 0, 7); x.fill(); } for (let i = 0; i < 16000; i++) { x.fillStyle = r() < 0.55 ? "rgba(74,66,56,.22)" : "rgba(248,242,230,.25)"; x.fillRect(r() * w, r() * h, 3, 2); } });
const yerT = () => cz(1024, 1024, "#b8ab86", (x, w, h, r) => { leke(x, w, h, 32031, 0.55, "206,192,150", "110,104,66"); for (let i = 0; i < 22000; i++) { x.strokeStyle = r() < 0.5 ? "rgba(96,88,48,.4)" : "rgba(232,216,168,.4)"; x.lineWidth = 1 + r(); const X = r() * w, Y = r() * h; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + (r() - 0.5) * 16, Y + (r() - 0.5) * 16); x.stroke(); } });
export const htbMalzeme = (cep) => genelM("htb", cep, 32001, (Y) => { const D = (T, o = {}) => Mt({ map: doku(Y(T()), { tam: true }), roughness: 0.96, ...o }); return { ...icMalz("Htb", cep, Y), htbDuz: Mt({ map: duzT(), roughness: 0.95 }), htbYag: Mt({ map: duzT(), roughness: 0.6 }), htbYaprak: Mt({ map: duzT(), roughness: 1, side: 2 }), htbOrgu: Mt({ map: doku(Y(orgu(0)()), { tam: true }), bumpMap: doku(Y(orgu(1)())), bumpScale: cep ? 2 : 5, roughness: 0.97 }), htbSiva: D(sivaT), htbYer: D(yerT) }; }, { goz: 0.6, iz: 0.4, nem: 0.5 });
