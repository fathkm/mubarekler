// Ulvi Sultan Mescidi ve türbesi: ölçüler, renkler ve kaplamalar (tamamı çizim). Dayanak: Commons'taki tek fotoğraf (Mkurtel, CC BY-SA 4.0, 2025).
import * as THREE from "three";
import { doku, rasgele, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { lekele } from "./fatih.js";
import { renk } from "./yapi.js";
import { gozenekDoku } from "./uc-kumbetler-orgu.js";
import { dogaMalzeme } from "./halime-hatun-doga.js";

export const T_ = (L) => L.map((c) => renk(c));
/* P(a, b): a batı duvarından doğuya (içeri), b mescit ile türbenin birleştiği yerden kuzeye; h zeminden metre */
export const O = { M: 9.2, H: 5.15, TC: [2.9, -2.7], TH: 2.9, TK: 3.83, TS: 7.05, KH: 5.05, TB: 1.5 };
export const R = {
  tug: T_(["#c28165", "#b9775b", "#cb8f73", "#d1997e", "#be7d61", "#c6886c", "#b47156", "#d4a189"]), dz: renk("#e3c8a8"),
  tas: T_(["#ded2b8", "#d4c6a9", "#e6dcc6", "#cbbc9d", "#dacdb1"]), tasDz: renk("#b8a98c"), kursun: renk("#8b929a"), sac: renk("#5d6165"), ahsap: renk("#5a2d1c"), kiremit: T_(["#b5593a", "#a84f33", "#c06a48", "#9c4830"]), demir: renk("#19191a"), zeytin: renk("#a4926a"), beton: renk("#b9b1a2"), direk: renk("#8f5a30")
};
const orgu = (kab) => { const n = 1024, [c, x] = tuval(n), r = rasgele(6101), s = 24, h = n / s; x.fillStyle = kab ? "#2c2c2c" : "#e0c8a8"; x.fillRect(0, 0, n, n); for (let j = 0; j < s; j++) { const m = 8, w = n / m; for (let i = 0; i < m; i++) { const X = (i + (j % 2) * 0.5) * w + (r() - 0.5) * 12, y = j * h + 6 + r() * 2, b = h - 14, v = 0.86 + r() * 0.26, K = ["#c37e64", "#b57057", "#d0937a", "#a9654d"][(r() * 4) | 0]; for (const o of [0, -n]) { x.fillStyle = kab ? `rgb(${200 * v},${200 * v},${200 * v})` : "#" + new THREE.Color(K).multiplyScalar(v).getHexString(); x.beginPath(); x.roundRect(X + o + 5, y, w - 11, b, 4); x.fill(); } } } if (!kab) lekele(x, n, n, 6102, 0.14); return c; };
const ahsap = () => { const n = 256, [c, x] = tuval(n), r = rasgele(6103); x.fillStyle = "#eadfce"; x.fillRect(0, 0, n, n); for (let i = 0; i < 200; i++) { const X = r() * n; x.strokeStyle = `rgba(${r() < 0.6 ? "100,60,30" : "255,245,225"},${0.08 + r() * 0.25})`; x.lineWidth = 0.5 + r() * 2; x.beginPath(); x.moveTo(X, 0); x.lineTo(X, n); x.stroke(); } return c; };
let onb = null; unutulacak(() => (onb = null));
export function usMalzeme(cep) {
  if (onb) return onb; const Y = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.94, ...o }), gz = gozenekDoku(), kis = (c) => { if (!cep) return c; const [y, x] = tuval(c.width / 2, c.height / 2); x.drawImage(c, 0, 0, y.width, y.height); return y; }, iki = (c, o) => { const t = doku(kis(c), o); t.repeat.set(2, 2); return t; };
  return (onb = { ...dogaMalzeme(), usOrgu: Y({ map: iki(orgu(0)), bumpMap: iki(orgu(1), { renk: false }), bumpScale: 2.2 }), usTugla: isle(Y({ map: gz }), "puruzlu", { uv: [4, 4], guc: 0.55, kabart: 0.7, doy: 0.08 }), usTas: isle(Y({ map: gz }), "tas", { uv: [4, 4], guc: 0.45, kabart: 0.7, doy: 0.1, buyut: 0.6 }), usDuz: isle(Y({ map: gz }), "puruzlu", { uv: [4, 4], guc: 0.35, kabart: 0.45, doy: 0.05 }), usBoya: Y({ roughness: 0.55 }), usKara: Y({ color: "#0d0c0b", roughness: 0.4 }), usDemir: Y({ roughness: 0.5, metalness: 0.4 }), usKursun: isle(Y({ map: gz, roughness: 0.52, metalness: 0.42 }), "puruzlu", { uv: [4, 4], guc: 0.35, kabart: 0.3, doy: 0.05 }), usAhsap: isle(Y({ map: doku(kis(ahsap())), roughness: 0.6 }), "ahsap", { uv: [2, 2], guc: 0.4, kabart: 0.35, doy: 0.15 }), usCam: Y({ color: "#434c52", roughness: 0.08, metalness: 0.35 }), usKiremit: Y({ map: gz, roughness: 0.8 }) });
}
