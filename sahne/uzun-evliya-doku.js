// Uzun Evliya kabrinin kaplamaları (tamamı çizim).
import { rasgele, tuval } from "./dokular.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { duzT } from "./vezir-ortak.js";
import { eskit } from "./bursa-ortak.js";
import { genelM, tasMB } from "./bulut-b-ortak.js";

const isik = (L, k = [1.1, 1.08, 1.03]) => L.map((c) => c.map((v, i) => v * k[i])), bir = (h) => isik([renk(h)])[0];
export const R = {
  duvar: isik(T_(["#d2bfa0", "#c6b18f", "#dccbb0", "#bfaa8b", "#d6c2a6"])), derz: bir("#a8957a"), harpusta: isik(T_(["#8f8a80", "#837e74", "#9a958a"])), yesil: renk("#0b4a3f"), yesilK: renk("#083a32"), toprak: bir("#6f4d3c"), doseme: isik(T_(["#c9c6bf", "#bcb9b1", "#d2cfc8"])),
  pembe: bir("#a96a66"), siva: bir("#b9b3a3"), sacak: bir("#5b5650"), sac: bir("#cfd4d8"), ak: bir("#dcdcd8"), koyu: renk("#23262a"), kutuk: bir("#5c4f45"), kiremit: T_(["#8b5b4b", "#7a4e40", "#9a6857"]),
  sari: T_(["#e0b822", "#ebc92f", "#d2a91a", "#f0d446"]), taflan: T_(["#3f7a2a", "#4d8a33", "#346723", "#6d9b38"]), gul: T_(["#3e5a3a", "#4a6845", "#334c31", "#577650"]), susen: T_(["#6f9a45", "#5d8a3a", "#83ab55"]), ot: T_(["#4f7f3a", "#5f8f45", "#3f6b2f"]), filiz: renk("#5a4a3a"), kablo: renk("#2a2b2d"), boru: bir("#b7b2a6")
};
const topT = () => { const n = 512, [c, x] = tuval(n), r = rasgele(4001); x.fillStyle = "#dcd5cf"; x.fillRect(0, 0, n, n); for (let i = 0; i < 26000; i++) { x.fillStyle = r() < 0.62 ? "rgba(48,26,18,.32)" : "rgba(250,226,208,.2)"; x.fillRect(r() * n, r() * n, 1 + r() * 4, 1 + r() * 3); } eskit(c, x, 4003, 0.2); return c; };
const sacT = () => { const n = 512, [c, x] = tuval(n); x.fillStyle = "#e6e9ec"; x.fillRect(0, 0, n, n); for (let i = 0; i < 16; i++) { const g = x.createLinearGradient(i * 32, 0, i * 32 + 32, 0); g.addColorStop(0, "rgba(60,70,80,.5)"); g.addColorStop(0.25, "rgba(255,255,255,.35)"); g.addColorStop(0.8, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(60,70,80,.35)"); x.fillStyle = g; x.fillRect(i * 32, 0, 32, n); } return c; };
export const ueMalzeme = (cep) => genelM("ue", cep, 4011, (Y) => ({ ueDuzM: Mt({ map: duzT(), roughness: 0.6 }), ueBoya: Mt({ map: duzT(), roughness: 0.38 }), ueToprakT: tasMB(Y(topT())), ueSac: tasMB(Y(sacT()), { roughness: 0.5 }), ueYaprak: Mt({ roughness: 0.7 }) }), { goz: 1.2, iz: 1.6, nem: 1.6 });
