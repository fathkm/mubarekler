// Evhadüddîn-i Kirmânî Türbesi: ölçüler, renkler ve kaplamalar (tamamı çizim). Dayanak: Commons'taki altı fotoğraf (CC BY-SA 4.0).
import * as THREE from "three";
import { doku } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { renk } from "./yapi.js";
import { cz, leke } from "./barok-ortak.js";
import { gozenekDoku } from "./uc-kumbetler-orgu.js";

export const T_ = (L) => L.map((c) => renk(c));
/* AX: ön yüzün yarı eni, AD: yarı derinlik, H: saçak altı, KR: kubbe yarıçapı, KB: kubbe oturumu, KH: kubbe yüksekliği, SR: çevredeki alçak duvarın uzaklığı */
export const A = { AX: 3.0, AD: 3.2, H: 2.82, KR: 2.45, KB: 2.95, KH: 2.62, SR: 0.95 };
A.TEP = A.KB + A.KH;
export const R = {
  tas: T_(["#a08672", "#ab917e", "#8d7461", "#a89480", "#b89e8b", "#957e6b", "#866b58", "#a08d7b", "#b09380", "#b5a48f", "#967f69"]), harc: renk("#d6c8ae"), pembe: T_(["#b39184", "#ab897b"]), mermer: T_(["#d3cec4", "#c8c2b6", "#dcd8cf"]),
  tugAlt: T_(["#b5906a", "#a9835f", "#be9b75", "#ae8963", "#a27a58", "#c2a17c"]), tugUst: T_(["#ad9470", "#a08864", "#b8a07c", "#a68d6a", "#9a805d", "#bda584"]), tugHarc: renk("#83694e"), sacak: T_(["#5f5148", "#564a42", "#685a50"]), ahsap: renk("#5e2a1c"), beton: renk("#b3aca0"), arduvaz: T_(["#5f6b66", "#6b756f", "#525d5a"]), eski: T_(["#8d8069", "#9a8d77", "#7f745f"])
};
const levha = () => cz(768, 448, "#eceeec", (x, w, h) => {
  x.strokeStyle = "#1d2022"; x.lineWidth = 7; x.strokeRect(26, 26, w - 52, h - 52); x.fillStyle = "#eceeec"; for (const [X, Y] of [[26, 26], [w - 26, 26], [26, h - 26], [w - 26, h - 26]]) x.fillRect(X - 34, Y - 34, 68, 68);
  x.lineWidth = 5; for (const [X, Y, a, b] of [[26, 26, 1, 1], [w - 26, 26, -1, 1], [26, h - 26, 1, -1], [w - 26, h - 26, -1, -1]]) { x.beginPath(); x.moveTo(X + a * 34, Y); x.quadraticCurveTo(X + a * 34, Y + b * 34, X, Y + b * 34); x.stroke(); x.beginPath(); x.arc(X + a * 16, Y + b * 16, 9, 0, 7); x.stroke(); }
  x.fillStyle = "#17191b"; x.textAlign = "center"; x.textBaseline = "middle"; const y = (t, Y, b) => { x.font = `700 ${b}px Arial, sans-serif`; x.fillText(t, w / 2, Y, w - 90); }; y("EVHADÜ'D-DÎN HAMİD BİN", 92, 52); y("EBULFAHR KİRMÂNİ", 170, 52); y("TÜRBESİ", 246, 52); y("D./1166 Kirman - İRAN", 316, 36); y("Ö./1237 KONYA", 372, 36);
});
const no = () => cz(256, 144, "#27448c", (x, w, h) => { x.strokeStyle = "#eef1f6"; x.lineWidth = 6; x.strokeRect(8, 8, w - 16, h - 16); x.fillStyle = "#f4f6fa"; x.font = "700 104px Arial, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("49A", w / 2, h / 2 + 6, w - 40); });
const ahsap = () => cz(256, 256, "#e8dccd", (x, w, h, r) => { for (let i = 0; i < 170; i++) { const X = r() * w; x.fillStyle = r() < 0.6 ? "rgba(70,30,14,.12)" : "rgba(255,240,220,.12)"; x.fillRect(X, 0, 0.6 + r() * 2.2, h); } leke(x, w, h, 4, 0.12); });
let onb = null; unutulacak(() => (onb = null));
export function evMalzeme() {
  if (onb) return onb; const gz = gozenekDoku(), Y = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.94, ...o }), tek = (f) => doku(f(), { tekrar: false, tam: true });
  return (onb = { evTas: isle(Y({ map: gz }), "tas", { uv: [4, 4], guc: 0.6, kabart: 0.9, doy: 0.12, buyut: 0.7 }), evHarc: isle(Y({ map: gz }), "siva", { uv: [4, 4], guc: 0.5, kabart: 0.8, doy: 0.05 }), evTugla: isle(Y({ map: gz }), "puruzlu", { uv: [4, 4], guc: 0.55, kabart: 0.8, doy: 0.08 }), evMermer: isle(Y({ map: gz, roughness: 0.6 }), "puruzlu", { uv: [4, 4], guc: 0.3, kabart: 0.25, doy: 0.05 }), evAhsap: Y({ map: doku(ahsap()), roughness: 0.42 }), evDuz: Y({ roughness: 0.8 }), evLevha: Y({ map: tek(levha), roughness: 0.4 }), evNo: Y({ map: tek(no), roughness: 0.4 }), evOt: Y({ roughness: 1 }) });
}
