// Sirkeci Muslihiddin Camii: renkler ve kaplamalar (tamamı çizim). Dayanak: Özgür Arda BAYRAM'ın Commons'taki fotoğrafı.
import { T_, Mt } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { isle } from "./foto.js";
import { doku, rasgele, tuval } from "./dokular.js";
import { sekizMalzeme } from "./sekiz-ortak.js";
import { kirM } from "./bulut-d-ortak.js";
import { almasikT, dosemeT, eskiT, kiremitT } from "./bulut-d-bursa.js";

const G_ = (h, k) => renk(h).map((v) => v * k);
export const R = {
  yuz: [1.1, 1.03, 0.93], tugK: [0.62, 0.55, 0.5], siva: G_("#b5a890", 1.05), sivaK: G_("#6d5a50", 1), kiris: G_("#8b7a6b", 1), pas: G_("#43342d", 1), pasA: G_("#5c4337", 1), kara: G_("#0f0d0c", 1), kafes: G_("#a39580", 1), levhaG: G_("#53585a", 1),
  minare: G_("#efe3cb", 1.04), minareK: G_("#a39079", 1), taban: G_("#b9b4a6", 1), kulah: G_("#8f8c7e", 1), dikis: G_("#a9a698", 1), band: G_("#4d463d", 1),
  oluklu: G_("#949491", 1.0), ak: G_("#e4e4e2", 1), karaL: G_("#26241f", 1), turuncu: G_("#d08a24", 1), zeytin: G_("#8b8669", 1.05), krem: G_("#e2d9bf", 1.02), kremK: G_("#c9bfa2", 1), yesilK: G_("#bfc0a4", 1), mavi: G_("#79b8bd", 1), beton: G_("#8b8a83", 1), cat: G_("#4a4542", 1),
  cam: G_("#66727c", 1), cerceve: G_("#e8e6de", 1.02), alC: G_("#9c3a3c", 1), al: G_("#a03232", 1), alK: G_("#6e2426", 1), camK: G_("#24282b", 1), kald: [0.98, 0.92, 0.88], bordur: G_("#8f8c86", 1), mant: G_("#d07a34", 1), mantA: G_("#b9b7b0", 1), kir: G_("#3e3830", 1), direk: G_("#3a3633", 1),
  ot: T_(["#6d8a3f", "#87a04e", "#566f34", "#94994f"])
};
// Yıkık dükkân cephesi: boyası dökülmüş tuğla
const tugT = almasikT(2001, Array.from({ length: 14 }, (_, i) => ["tug", 0.07 + (i % 3) * 0.004]), { tas: ["#b9aa98"], tug: ["#9c8f82", "#aea193", "#8a6e62", "#94796c", "#bdb2a5", "#7c6257"], harc: "#75695e", k: 0.5, tugla: 8, derz: 5 });
// Oluklu saç perde: dik oluklar ve hafif kir
const olukT = () => { const n = 1024, [c, x] = tuval(n, n), r = rasgele(2002); for (let i = 0; i < 16; i++) { const g = x.createLinearGradient(i * 64, 0, i * 64 + 64, 0), k = 0.93 + r() * 0.1, q = (v) => { const a = v * k; return `rgb(${a | 0},${(a * 1.01) | 0},${(a * 1.02) | 0})`; }; g.addColorStop(0, q(205)); g.addColorStop(0.42, q(214)); g.addColorStop(0.5, q(96)); g.addColorStop(0.56, q(140)); g.addColorStop(0.86, q(188)); g.addColorStop(0.94, q(250)); g.addColorStop(1, q(210)); x.fillStyle = g; x.fillRect(i * 64, 0, 64, n); } for (let i = 0; i < 260; i++) { x.fillStyle = r() < 0.5 ? `rgba(60,66,72,${r() * 0.14})` : `rgba(240,246,250,${r() * 0.13})`; x.fillRect(r() * n, r() * n, 2 + r() * 7, 60 + r() * 400); } return c; };
export const srMalzeme = (cep) => sekizMalzeme("sr", cep, 2000, { guc: 0.9 }, () => ({
  srTug: Mt({ map: doku(tugT()), roughness: 0.96 }), srEski: Mt({ map: doku(eskiT(2003, "#d8d3ca", "84,72,60", 0.55, { damar: 12 })()), roughness: 0.95 }), srSiva: Mt({ map: doku(eskiT(2004, "#ecebe6", "110,104,92", 0.16, { damar: 8 })()), roughness: 0.95 }), srMin: Mt({ map: doku(eskiT(2005, "#f0eee8", "120,108,88", 0.1, { damar: 5 })()), roughness: 0.85 }), srOluk: Mt({ map: doku(olukT()), roughness: 0.6, metalness: 0.12 }), srKiremit: Mt({ map: doku(kiremitT(2006, [158, 88, 68])()), roughness: 0.95 }), srKald: Mt({ map: doku(dosemeT(2007, ["#a59288", "#98867d", "#b0a097"], "#7a6c64", { sira: [1, 1, 1, 1, 1, 1], en: [0.16, 0.18] })()), roughness: 0.95 }),
  srKir: kirM(cep, 2008, { ust: 0.45, akinti: 0.5, leke: 0.24, dip: 0.45, renk: [44, 38, 34], yosun: [86, 88, 40] }), srYer: isle(Mt({ roughness: 0.98, side: 2 }), "puruzlu", { uv: [1, 1], guc: 0.7, kabart: 0.6, doy: 0.05 }), srDemir: Mt({ roughness: 0.7, metalness: 0.15 }), srCam: Mt({ roughness: 0.2, metalness: 0.15 }), srOt: Mt({ roughness: 0.6, side: 2 })
}));
