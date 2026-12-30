// Molla Arab: renkler ve kaplamalar (tamamı çizim). Dayanak: Canercangul'un Commons'taki fotoğrafı.
import { T_, Mt } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { isle } from "./foto.js";
import { doku, rasgele, tuval } from "./dokular.js";
import { sekizMalzeme } from "./sekiz-ortak.js";
import { kirM } from "./bulut-d-ortak.js";
import { dosemeT, eskiT, kiremitT } from "./bulut-d-bursa.js";

const G_ = (h, k) => renk(h).map((v) => v * k);
export const R = {
  yuz: [1.1, 1.08, 1.04], taban: [1.14, 1.03, 0.86], parke: [0.78, 0.755, 0.7], tas: G_("#d3c0a0", 1.12), harpusta: G_("#c9b48f", 1.08), beyaz: G_("#dfe3e4", 1.12), sacakA: G_("#4a3c30", 1.0), pas: G_("#4d322a", 1.0), krem: G_("#d3d0c2", 1.1), kiremit: G_("#a5593f", 1.0), demir: G_("#24473b", 1.0), siyah: renk("#1f2927"), altin: G_("#b98f3c", 1.15), kol: G_("#8a713a", 1.0), levha: G_("#c2a65a", 1.1), mezar: G_("#8f8f88", 1.05), mezarB: G_("#c9c7bf", 1.1), beton: G_("#a9a396", 1.05), toprak: G_("#6d5c43", 1.0), govde: G_("#6a5a4b", 1.0), harc: renk("#8b8478"), cam: renk("#23282b"), sari: G_("#c9a44f", 1.05),
  koyu: T_(["#33432a", "#445634", "#263420", "#5d6d47", "#767f5c"]), servi: T_(["#2b3a25", "#38492f", "#212d1c"]), sarmas: T_(["#48632f", "#5f7d3b", "#384f26", "#86994c"]), ot: T_(["#4f7038", "#658a45", "#3b562c"]), gul: T_(["#b9503a", "#d06a4a"])
};
// Altıgene yakın kilit parke
const parke = () => { const n = 1024, [c, x] = tuval(n), r = rasgele(1531), N = 8, w = n / N, h = n / 8; x.fillStyle = "#5e4c3a"; x.fillRect(0, 0, n, n); const T = []; for (let j = 0; j < 8; j++) for (let i = 0; i < N; i++) T.push(0.84 + r() * 0.3); for (let j = -1; j < 9; j++) for (let i = -1; i <= N; i++) { const t = T[((j + 8) % 8) * N + ((i + N) % N)], cx = (i + 0.5 + (((j + 8) % 2) ? 0.5 : 0)) * w, cy = (j + 0.5) * h, W = w / 2 - 3, H = h / 2 - 1; x.fillStyle = `rgb(${156 * t},${130 * t},${103 * t})`; x.beginPath(); for (const [k, [u, v]] of [[-W, -H * 0.55], [-W * 0.45, -H * 1.12], [W * 0.45, -H * 1.12], [W, -H * 0.55], [W * 0.94, 0], [W, H * 0.55], [W * 0.45, H * 0.88], [-W * 0.45, H * 0.88], [-W, H * 0.55], [-W * 0.94, 0]].entries()) k ? x.lineTo(cx + u, cy + v) : x.moveTo(cx + u, cy + v); x.closePath(); x.fill(); } for (let i = 0; i < 34000; i++) { x.fillStyle = r() < 0.6 ? `rgba(70,50,32,${r() * 0.3})` : `rgba(226,206,178,${r() * 0.24})`; x.fillRect(r() * n, r() * n, 1 + r() * 3, 1 + r() * 3); } return c; };
export const maMalzeme = (cep) => sekizMalzeme("ma", cep, 1532, { guc: 0.9 }, () => ({
  maTas: Mt({ map: doku(dosemeT(1533, ["#ddd0b6", "#d6c7ab", "#e4d8c0", "#cfbf9f"], "#b99f78", { sira: [1, 1], en: [0.14, 0.2], derz: 5, k: 0.16 })()), roughness: 0.92 }), maEski: Mt({ map: doku(eskiT(1534, "#ded5c2", "110,84,54", 0.24)()), roughness: 0.92 }), maSiva: Mt({ map: doku(eskiT(1535, "#eef0f0", "120,124,126", 0.1)()), roughness: 0.95 }), maParke: Mt({ map: doku(parke()), roughness: 0.92 }), maTasYol: Mt({ map: doku(dosemeT(1536, ["#a8a498", "#9b978c", "#b3afa2"], "#6d695f", { sira: [1, 1, 1, 1, 1, 1, 1, 1], en: [0.2, 0.26], derz: 8 })()), roughness: 0.92 }),
  maKiremit: Mt({ map: doku(kiremitT(1537)()), roughness: 0.9 }), maKir: kirM(cep, 1538, { ust: 0.22, akinti: 0.24, leke: 0.16, dip: 0.34, renk: [104, 78, 46], yosun: [96, 78, 48] }), maYer: isle(Mt({ roughness: 0.98 }), "puruzlu", { uv: [1, 1], guc: 0.8, kabart: 0.7, doy: 0.05 }), maDemir: Mt({ roughness: 0.5, metalness: 0.3 }), maCam: Mt({ roughness: 0.2, metalness: 0.2 }), maKabuk: isle(Mt({ roughness: 0.95 }), "puruzlu", { uv: [1, 1], guc: 0.8, kabart: 1.2, doy: 0.03 }), maOt: Mt({ roughness: 0.6, side: 2 })
}));
