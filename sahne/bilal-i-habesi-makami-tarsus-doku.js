// Bilâl-i Habeşî Makamı ve Mescidi (Tarsus): renkler ve kaplamalar (tamamı çizim). Renkler Seyfettin33'ün fotoğrafından ölçüldü.
import { Mt } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { rasgele, tuval } from "./dokular.js";
import { sekizMalzeme } from "./sekiz-ortak.js";
import { M, T1, ortakM } from "./bulut-d-ahlat-doku.js";
import { orgu } from "./mem-u-zin-doku.js";
import { karoDiz } from "./bulut-d-tas32.js";

const G_ = (h, k = 1) => renk(h).map((v) => v * k);
const ISI = (c) => [c[0] * 1.66, c[1] * 1.54, c[2] * 1.4]; // cephe kuzeyde, hep gölgede: gök mavisini dengeler
export const R = { bir: [2.05, 2.02, 1.92], duz: [1, 1, 1], sut: [1.22, 1.17, 1.12], tas: ISI(G_("#dccfbe")), acik: ISI(G_("#e2d4c2")), badana: ISI(G_("#e8e2d8")), sutun: ISI(G_("#e2dfdb")), siyah: G_("#1d1c1e"), sacak: G_("#4b4843"), ahsap: G_("#3b2220"), ahsapA: G_("#4f302b"), perde: G_("#d6d8d6"), hali: G_("#2c6468"), haliK: G_("#b9a98a"), los: G_("#6e6458"), camUst: G_("#5d6f86"), camAlt: G_("#4c4a42"), esik: G_("#a9a099", 1.15), ot: ["#4e6a34", "#5f7d3e", "#41592c"].map((h) => G_(h)) };
// Kilitli parke: dalgalı kenarlı gri taşlar (1,6 m, dikişsiz)
const parkeT = () => { const n = 1024, [c, x] = tuval(n, n), r = rasgele(4501), sx = 8, sy = 8, w = n / sx, h = n / sy, dal = (y) => { const f = (((y / h) % 1) + 1) % 1; return 11 * (f < 0.2 ? 0 : f < 0.35 ? (f - 0.2) / 0.15 : f < 0.65 ? 1 : f < 0.8 ? (0.8 - f) / 0.15 : 0); }; x.fillStyle = "#8f9094"; x.fillRect(0, 0, n, n); for (let i = 0; i < sx; i++) for (let j = -1; j <= sy; j++) { const X = i * w, Y = j * h + (i % 2) * (h / 2), g = Math.round(144 * (0.9 + 0.18 * rasgele(((j + sy) % sy) * 31 + i * 7 + (j === sy ? 0 : 0) + 5)())); x.fillStyle = `rgb(${g},${g},${g + 4})`; for (const o of [0, -n, n]) { x.beginPath(); for (let k = 0; k <= 16; k++) x[k ? "lineTo" : "moveTo"](X + dal(Y + (k * h) / 16) + o, Y + (k * h) / 16); for (let k = 16; k >= 0; k--) x.lineTo(X + w + dal(Y + (k * h) / 16) + o, Y + (k * h) / 16); x.closePath(); x.fill(); x.strokeStyle = "#4a4b4f"; x.lineWidth = 6; x.stroke(); } } for (let i = 0; i < 12000; i++) { x.fillStyle = `rgba(${r() < 0.55 ? "50,50,54" : "214,214,218"},${r() * 0.28})`; x.fillRect(r() * n, r() * n, 1 + r() * 3, 1 + r() * 2); } return c; };
// Boyuna çizgili, badanalı mermer gövde
const sutunT = () => { const n = 512, [c, x] = tuval(n, n), r = rasgele(4502); x.fillStyle = "#dedcda"; x.fillRect(0, 0, n, n); for (let i = 0; i < 420; i++) { x.fillStyle = `rgba(${r() < 0.6 ? "120,116,120" : "252,252,250"},${r() * 0.35})`; x.fillRect(r() * n, r() * n - 80, 1 + r() * 4, 40 + r() * 260); } for (let i = 0; i < 90; i++) { x.fillStyle = `rgba(90,86,84,${r() * 0.3})`; x.fillRect(r() * n, r() * n, 3 + r() * 14, 1 + r() * 3); } return c; };
const perdeT = () => { const n = 512, [c, x] = tuval(n, n); x.fillStyle = "#c9cbc8"; x.fillRect(0, 0, n, n); for (let i = 0; i < 16; i++) { const X = (i * n) / 16, g = x.createLinearGradient(X, 0, X + n / 16, 0); g.addColorStop(0, "rgba(60,64,66,.6)"); g.addColorStop(0.5, "rgba(255,255,255,.35)"); g.addColorStop(1, "rgba(60,64,66,.6)"); x.fillStyle = g; x.fillRect(X, 0, n / 16 + 1, n); x.strokeStyle = "rgba(255,255,255,.8)"; x.lineWidth = 3; x.beginPath(); for (let y = 0; y <= n; y += 8) x[y ? "lineTo" : "moveTo"](X + n / 32 + (y / 8) % 2 * 7 - 3, y); x.stroke(); } return c; };
// Kapı üstündeki yazı: fotoğrafta açıkça okunuyor
const yaziT = () => { const w = 1024, h = 160, [c, x] = tuval(w, h); x.clearRect(0, 0, w, h); x.textAlign = "center"; x.textBaseline = "middle"; x.font = "700 104px Arial, 'Liberation Sans', sans-serif"; x.lineJoin = "round"; x.lineWidth = 16; x.strokeStyle = "#e9e6dc"; x.strokeText("BİLAL-İ HABEŞİ MESCİDİ", w / 2, h / 2 + 4, 980); x.fillStyle = "#a8894a"; x.fillText("BİLAL-İ HABEŞİ MESCİDİ", w / 2, h / 2 + 4, 980); return c; };
export const KESME = karoDiz(4553, { sira: 11, en: [0.3, 0.75] });
export const bqMalzeme = (cep) => sekizMalzeme("bq", cep, 4500, { guc: 0.6 }, () => ({
  bqKesme: M(orgu(4503, { sira: 11, en: [0.3, 0.75], diz: KESME, K: ["#d4c1ae", "#c9b5a1", "#dccbb8", "#cdb9a3", "#c2ae9a", "#d9c4ac", "#d2b8a0"], harc: "#b7a590", derz: 0.004, oyna: 0.014, gol: 0.25, leke: 0.9 })), bqParke: M(parkeT), bqSutun: M(sutunT), bqPerde: M(perdeT), bqYazi: T1(yaziT, { transparent: true, roughness: 0.6 }), bqCam: Mt({ color: 0xffffff, transparent: true, opacity: 0.34, roughness: 0.06, metalness: 0.2, depthWrite: false, side: 2 }), ...ortakM("bq", cep, 4510, "#d8c7b5", { renk: [70, 60, 52], ust: 0.35 })
}));
