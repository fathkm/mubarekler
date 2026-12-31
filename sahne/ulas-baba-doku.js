// Ulaş Baba Türbesi: ölçüler, renkler, kaplamalar (tamamı çizim). Dayanak: Commons "Ulaş Baba Tomb" dizisindeki altı fotoğraf (CC BY-SA 4.0).
import * as THREE from "three";
import { doku } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { renk } from "./yapi.js";
import { cz, leke } from "./barok-ortak.js";
import { gozenekDoku } from "./uc-kumbetler-orgu.js";

const T_ = (L) => L.map((c) => renk(c));
/* AP: iç yarıçap, TAS: taş gövdenin üstü, KS: kasnak altı, SAC: saçak, TEP: külah ucu, KB: kare kaidenin üstü */
export const A = { AP: 4.35, TAS: 5.65, KS: 5.96, SAC: 6.8, TEP: 15.6, KB: 0.55, KU: 1.2, ES: 0.42 };
export const R = {
  sille: T_(["#93796a", "#8b7265", "#9a8071", "#846c60", "#9d8474", "#8f7668", "#877166"]), sillKoyu: T_(["#886d60", "#92786a", "#987c6b"]), trav: T_(["#c4b18e", "#b9a583", "#cebc98", "#b09f7f", "#c2b193", "#b69b73"]), harc: renk("#8d7c6a"), silme: T_(["#8a6f5c", "#7f6655", "#94786a"]),
  tug: T_(["#b99062", "#aa8258", "#c49b6c", "#a47c53", "#be9469"]), kul: T_(["#b08b60", "#a07b53", "#bc986c", "#93704b", "#aa875e", "#c2a07a"]), tugHarc: renk("#7a644c"), mermer: T_(["#cfd4d2", "#c3cacb", "#d6d8d3"]), beton: T_(["#c9bea6", "#c0b49c", "#d0c6b0"]), demir: renk("#1d1c1c"), pas: renk("#4a3430"), ahsap: renk("#b56f31")
};
/* Mermer kapı levhası: taş araları, su akıntısı lekeleri. Tuval 1,74 x 3,70 m'yi kaplar */
export const PU = (u) => (u + 0.87) / 1.74, PV = (h) => h / 3.7;
const pano = () => cz(696, 1480, "#cfcfca", (x, w, h, r) => {
  const X = (u) => PU(u) * w, Z = (q) => h - PV(q) * h, tas = (u0, u1, a, b, c) => { x.fillStyle = c; x.fillRect(X(u0), Z(b), X(u1) - X(u0), Z(a) - Z(b)); x.save(); x.beginPath(); x.rect(X(u0), Z(b), X(u1) - X(u0), Z(a) - Z(b)); x.clip(); const e = r() * 0.5 - 0.1; for (let i = 0; i < 46; i++) { x.strokeStyle = r() < 0.55 ? `rgba(120,132,142,${0.05 + r() * 0.12})` : `rgba(255,255,250,${0.08 + r() * 0.16})`; x.lineWidth = 0.6 + r() * 3; const y = Z(b) + r() * (Z(a) - Z(b)); x.beginPath(); x.moveTo(X(u0), y); x.bezierCurveTo(X(u0) + 60, y + e * 60 + r() * 8, X(u1) - 60, y + e * 120 - r() * 8, X(u1), y + e * 160); x.stroke(); } x.restore(); x.strokeStyle = "rgba(96,86,74,.75)"; x.lineWidth = 2.2; x.strokeRect(X(u0), Z(b), X(u1) - X(u0), Z(a) - Z(b)); };
  tas(-0.87, -0.51, 3.22, 3.7, "#dcdfde"); tas(-0.51, 0.47, 3.22, 3.7, "#dedfdb"); tas(0.47, 0.87, 3.22, 3.7, "#dfe1df"); tas(-0.87, -0.2, 2.75, 3.22, "#e2e2dc"); tas(-0.2, 0.12, 2.75, 3.22, "#d2cdc3"); tas(0.12, 0.87, 2.75, 3.22, "#dadcd9"); tas(-0.87, -0.51, 2.4, 2.75, "#a5a59f"); tas(0.5, 0.87, 2.4, 2.75, "#a6a59e"); tas(-0.51, 0.5, 2.05, 2.75, "#e0ded8");
  tas(-0.87, -0.44, 1.5, 2.4, "#a29484"); tas(0.44, 0.87, 1.5, 2.4, "#a39687"); tas(-0.87, -0.44, 1.16, 1.5, "#a09181"); tas(0.44, 0.87, 1.16, 1.5, "#9d8f80"); tas(-0.87, -0.44, 0, 1.16, "#b8b0a2"); tas(0.44, 0.87, 0, 1.16, "#b6ae9f");
  const ak = (u, a, b, e, c, g) => { const G = x.createLinearGradient(0, Z(a), 0, Z(b)); G.addColorStop(0, c + g + ")"); G.addColorStop(0.7, c + g * 0.7 + ")"); G.addColorStop(1, c + "0)"); x.fillStyle = G; x.fillRect(X(u), Z(a), e, Z(b) - Z(a)); };
  for (let i = 0; i < 150; i++) { const u = -0.86 + r() * 1.7, a = 3.6 - r() * 1.3; ak(u, a, a - 0.4 - r() * 1.2, 2 + r() * 12, r() < 0.6 ? "rgba(236,232,224," : "rgba(142,122,104,", 0.2 + r() * 0.34); } for (let i = 0; i < 34; i++) ak(-0.86 + r() * 1.7, 3.66 - r() * 0.6, 2.3 + r() * 0.5, 14 + r() * 46, r() < 0.6 ? "rgba(150,166,178," : "rgba(168,150,128,", 0.16);
  for (let i = 0; i < 26; i++) { const s = r() < 0.5 ? -1 : 1, u = s * (0.5 + r() * 0.35); ak(u, 1.2 - r() * 0.3, 0, 5 + r() * 18, "rgba(232,230,226,", 0.35); }
  for (let i = 0; i < 500; i++) { x.fillStyle = `rgba(110,94,78,${0.1 + r() * 0.35})`; const q = 0.6 + r() ** 4 * 2.6; x.beginPath(); x.ellipse(r() * w, r() * h, q, q * 0.7, 0, 0, 7); x.fill(); } leke(x, w, h, 5, 0.1);
});
const ahsap = () => cz(256, 256, "#ece0d0", (x, w, h, r) => { for (let i = 0; i < 190; i++) { const X = r() * w; x.fillStyle = r() < 0.6 ? "rgba(96,40,12,.16)" : "rgba(255,232,196,.16)"; x.fillRect(X, 0, 0.6 + r() * 2, h); } for (let k = 0; k < 9; k++) { const X = r() * w, Z = r() * h; for (let i = 1; i < 9; i++) { x.strokeStyle = "rgba(96,40,12,.13)"; x.lineWidth = 1; x.beginPath(); x.ellipse(X, Z, i * 1.8, i * 13, 0, 0, 7); x.stroke(); } } });
const levha = () => cz(640, 320, "#6d3527", (x, w, h) => { x.strokeStyle = "#e9e4df"; x.lineWidth = 12; x.strokeRect(6, 6, w - 12, h - 12); x.fillStyle = "#f3efe9"; x.textAlign = "center"; x.textBaseline = "middle"; const y = (t, Z, b) => { x.font = `700 ${b}px Arial, sans-serif`; x.fillText(t, w / 2, Z, w - 70); }; y("ULAŞ BABA", 82, 88); y("TÜRBESİ", 186, 88); y("CUMA GÜNLERİ AÇIKTIR", 270, 42); });
const no = () => cz(160, 110, "#2a4a94", (x, w, h) => { x.strokeStyle = "#dfe5ee"; x.lineWidth = 4; x.strokeRect(5, 5, w - 10, h - 10); x.fillStyle = "#f4f6fa"; x.font = "700 78px Arial, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("3", w / 2, h / 2 + 5); });
let onb = null; unutulacak(() => (onb = null));
export function ubMalzeme() {
  if (onb) return onb; const gz = gozenekDoku(), Y = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.94, ...o }), tek = (f) => doku(f(), { tekrar: false, tam: true });
  return (onb = { ubTas: isle(Y({ map: gz }), "tas", { uv: [4, 4], guc: 0.7, kabart: 0.9, doy: 0.12, buyut: 0.7 }), ubTugla: isle(Y({ map: gz }), "puruzlu", { uv: [4, 4], guc: 0.55, kabart: 0.8, doy: 0.08 }), ubMermer: isle(Y({ map: gz, roughness: 0.6 }), "mermer", { uv: [4, 4], guc: 0.4, kabart: 0.3, doy: 0.1 }), ubPano: isle(Y({ map: tek(pano), roughness: 0.62 }), "puruzlu", { uv: [1.74, 3.7], guc: 0.25, kabart: 0.35, doy: 0 }), ubBeton: isle(Y({ map: gz }), "siva", { uv: [4, 4], guc: 0.6, kabart: 0.9, doy: 0.1 }), ubAhsap: Y({ map: doku(ahsap()), roughness: 0.42 }), ubDemir: Y({ roughness: 0.6, metalness: 0.35 }), ubKara: Y({ color: "#0c0b0a", roughness: 1 }), ubPirinc: Y({ color: "#c3a35c", roughness: 0.28, metalness: 0.85 }), ubLevha: Y({ map: tek(levha), roughness: 0.4 }), ubNo: Y({ map: tek(no), roughness: 0.4 }), ubOt: Y({ roughness: 1 }) });
}
