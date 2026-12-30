// Fatma Hanım Sultan Türbesi'nin kaplamaları (tamamı çizim).
import * as THREE from "three";
import { tuval, doku } from "./dokular.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { duzT } from "./vezir-ortak.js";
import { siraMoloz } from "./sahabe-ortak.js";
import { genelM, kabartM } from "./bulut-b-ortak.js";

const isik = (L, k = [1.32, 1.27, 1.2]) => L.map((c) => c.map((v, i) => Math.min(1, v * k[i])));
export const R = {
  mermer: isik(T_(["#c9cccb", "#bfc4c5", "#d3d4d0", "#b6bdbf", "#cdccc4"])), derz: renk("#7d7f7c"), kaide: isik(T_(["#b9b5a6", "#aeaa9c", "#c2bcad", "#a8a598"])), kaideD: renk("#8a887f"), kolon: isik([renk("#cbcdc4")])[0], baslik: isik([renk("#b9ab93")])[0], tunc: renk("#3c4544"), sebeke: renk("#30373a"),
  moloz: [1.15, 1.15, 1.12], hatil: renk("#cbc3b4"), ak: renk("#efece4"), lambri: isik([renk("#e9e5dc")])[0], camiK: isik([renk("#e2d8bf")])[0], camiA: isik([renk("#e9e1cd")])[0], camG: [0.32, 0.42, 0.5], kursun: renk("#6d757b"), tel: renk("#b9bfc0"), alem: renk("#5fae97"), basamak: isik([renk("#aaa5a4")])[0], burun: isik([renk("#a19c9c")])[0], koyu: renk("#1c1e20"), altin: renk("#c89b3c"), krom: renk("#c4c8cb"), yesil: T_(["#41602f", "#50733a", "#375529", "#648344"]), servi: T_(["#24402a", "#2d4c31", "#1d3623"]), ot: renk("#4c6a36"), toprak: renk("#7b6852"), camY: renk("#7fa99b")
};
// Dökme şebeke: iç içe geçen halkalar; araları boş
const halkaT = () => { const n = 512, m = 4, a = n / m, [c, x] = tuval(n); x.clearRect(0, 0, n, n); x.strokeStyle = "#ffffff"; x.lineWidth = a * 0.1; for (let i = -1; i <= m + 1; i++) for (let j = -1; j <= m + 1; j++) { x.beginPath(); x.arc(i * a, j * a, a * 0.707, 0, 7); x.stroke(); } x.fillStyle = "#ffffff"; for (let i = 0; i <= m; i++) for (let j = 0; j <= m; j++) for (const k of [0, 0.5]) { x.beginPath(); x.arc((i + k) * a, (j + k) * a, a * (k ? 0.12 : 0.09), 0, 7); x.fill(); } return c; };
// Kemer şebekesi: altıgen gözler
const altigenT = () => { const n = 512, m = 4, a = n / m, s = n / m, [c, x] = tuval(n); x.fillStyle = "#ffffff"; x.fillRect(0, 0, n, n); x.globalCompositeOperation = "destination-out"; for (let j = -1; j <= m; j++) for (let i = -1; i <= m; i++) { const X = (i + (j & 1 ? 0.5 : 0)) * a, Y = j * s; x.beginPath(); for (let k = 0; k < 6; k++) { const f = (k / 6) * 6.2832 + 0.5236; x.lineTo(X + a * 0.47 * Math.cos(f), Y + a * 0.56 * Math.sin(f)); } x.fill(); } return c; };
export const fhMalzeme = (cep) => genelM("fh", cep, 5011, (Y) => ({ fhDuzM: Mt({ map: duzT(), roughness: 0.65 }), fhBoya: Mt({ map: duzT(), roughness: 0.35, metalness: 0.35 }), fhHalka: Mt({ map: doku(halkaT(), { tam: true }), alphaTest: 0.35, side: THREE.DoubleSide, roughness: 0.5, metalness: 0.3 }),
  fhAltigen: Mt({ map: doku(altigenT(), { tam: true }), alphaTest: 0.35, side: THREE.DoubleSide, roughness: 0.5, metalness: 0.3 }), fhMoloz: kabartM(siraMoloz(5021, ["#9d8279", "#ab938a", "#8f776e", "#b8a89c", "#a39388", "#c0b2a4", "#8a706a"], "#b3a599", { sira: 26, w0: 0.05, w1: 0.2, bos: 0.05 }).map(Y), cep), fhYaprak: Mt({ roughness: 0.75 }), fhCamY: Mt({ map: duzT(), transparent: true, opacity: 0.55, roughness: 0.15 }) }), { goz: 1.1, iz: 1.5, nem: 1.5 });
