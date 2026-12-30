// Hasan Hüsnü Paşa ve İzzet Efendi türbeleri (Eyüp Sultan, Bostan İskelesi Sokağı): renkler ve kaplamalar (tamamı çizim). Renkler Commons'taki serbest lisanslı fotoğraflardan ölçüldü.
import { doku, rasgele, tuval } from "./dokular.js";
import { eskit } from "./bursa-ortak.js";
import { isle } from "./foto.js";
import { levhaM, PI } from "./cimcime-ortak.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { soMalzeme } from "./surici-orgu.js";
import { renk } from "./yapi.js";
import { duzT } from "./vezir-ortak.js";
import { izKaplama } from "./izzet-efendi-doku.js";
import { mermerB, mermerMB, kufekiB, tasMB, izB, izM, parkeB, kabartM } from "./bulut-b-ortak.js";

export const R = {
  mermer: T_(["#d2cfc6", "#c9c7c0", "#d7d3c9", "#c5c4be"]), dado: T_(["#bdbbb2", "#b6b5ad"]), silme: renk("#c2bcae"), sacak: renk("#746f65"), korkuluk: T_(["#84827a", "#7a7870"]), ayak: renk("#ccc8bd"), derz: renk("#8f8f89"),
  podyum: T_(["#6f6b62", "#645f57", "#79746a"]), podUst: renk("#aba69a"), siyah: renk("#121213"), demir: renk("#1a1a1c"), demirP: renk("#2e2f31"), altin: renk("#c89a2e"), kursun: renk("#8d9499"), pembe: renk("#dba49b"), pembeK: renk("#c98f87"),
  bordur: T_(["#8f8b83", "#84807a", "#99958c"]), sac: renk("#7f888c"), yesil: renk("#274a3a"), kufeki: T_(["#b9ad99", "#aea28e", "#c4b8a4", "#a3978a"]), harc: renk("#9b8f7d"), ot: T_(["#5f7a38", "#748c45", "#4e672f"]), sari: renk("#d9b85a"), cam: renk("#2a3436"), krem: renk("#d9cdb6"),
  sivaIc: renk("#b7a994"), sivaCat: renk("#cfc9bd"), harpusta: renk("#5d5850"), dosIc: renk("#b5aea2"), lahit: T_(["#857d70", "#8f887d"]), levhaAk: renk("#a7a9ad"), otK: T_(["#2f4420", "#3a5128", "#263a1b"])
};
// Mermerdeki gri nokta lekeleri: iri ve ufak, yer yer sıklaşan damla izleri (saydam)
const noktaT = () => { const n = 512, [c, x] = tuval(n), r = rasgele(1903); x.clearRect(0, 0, n, n); for (let i = 0; i < 330; i++) { const X = r() * n, Y = r() * n, k = 0.5 + 0.5 * Math.sin(X * 0.014 + 1) * Math.sin(Y * 0.011 + 2), q = 3 + r() ** 1.6 * 9; if (r() > k * 1.1 || X < 14 || X > n - 14 || Y < 14 || Y > n - 14) continue; x.fillStyle = `rgba(84,84,80,${0.16 + r() * 0.24})`; x.beginPath(); x.ellipse(X, Y, q, q * (0.9 + r() * 0.25), 0, 0, 7); x.fill(); } return c; };
// Dökme altın kakma: baklava biçiminde dantelli rozet (kenarı oyuk, içi halkalı). Saydam zemin; [renk, kabartma]
const rozetT = () => { const w = 256, h = 512, ciz = (kab) => { const [c, x] = tuval(w, h), L = [[0, 0, 62], [0, -70, 44], [0, 70, 44], [-56, 0, 34], [56, 0, 34], [-40, -44, 26], [40, -44, 26], [-40, 44, 26], [40, 44, 26], [0, -126, 30], [0, 126, 30], [-24, -98, 20], [24, -98, 20], [-24, 98, 20], [24, 98, 20], [-84, 0, 18], [84, 0, 18], [0, -166, 21], [0, 166, 21], [0, -196, 14], [0, 196, 14], [-62, -30, 16], [62, -30, 16], [-62, 30, 16], [62, 30, 16]]; x.clearRect(0, 0, w, h); if (kab) { x.fillStyle = "#000"; x.fillRect(0, 0, w, h); } x.translate(w / 2, h / 2); x.fillStyle = kab ? "#777" : "#c4932a"; for (const [a, b, q] of L) { x.beginPath(); x.arc(a, b, q, 0, 7); x.fill(); } x.lineWidth = 5; for (const [a, b, q] of L) { for (const [e, k, m] of [[0.72, "#7a5410", "#333"], [0.5, "#f0cd66", "#fff"], [0.24, "#8a6114", "#444"]]) { x.strokeStyle = kab ? m : k; x.lineWidth = Math.max(2.5, q * 0.13); x.beginPath(); x.arc(a, b, q * e, 0, 7); x.stroke(); } } for (let i = 0; i < 12; i++) { const f = (i / 12) * 2 * PI; x.fillStyle = kab ? "#fff" : "#f2d274"; x.beginPath(); x.ellipse(Math.cos(f) * 40, Math.sin(f) * 40, 9, 5, f, 0, 7); x.fill(); } return c; }; return [ciz(0), ciz(1)]; };
// Köşebent: sol alt köşeye oturan üçgen kakma
const koseT = () => { const n = 256, ciz = (kab) => { const [c, x] = tuval(n, n); x.clearRect(0, 0, n, n); if (kab) { x.fillStyle = "#000"; x.fillRect(0, 0, n, n); } x.fillStyle = kab ? "#777" : "#c4932a"; x.beginPath(); x.moveTo(6, 250); x.lineTo(6, 20); x.quadraticCurveTo(34, 14, 48, 40); x.quadraticCurveTo(44, 84, 80, 92); x.quadraticCurveTo(108, 100, 104, 140); x.quadraticCurveTo(150, 144, 158, 180); x.quadraticCurveTo(196, 178, 216, 206); x.quadraticCurveTo(244, 220, 236, 250); x.closePath(); x.fill(); x.lineWidth = 7; for (const [k, m, o] of [["#7a5410", "#333", 0], ["#f0cd66", "#fff", 5]]) { x.strokeStyle = kab ? m : k; for (const [a, b, q] of [[44, 214, 27], [54, 146, 24], [30, 74, 16], [112, 216, 24], [178, 224, 17], [92, 168, 14]]) { x.beginPath(); x.arc(a + o, b + o, q, 0.4, 5.6); x.stroke(); } x.beginPath(); x.moveTo(14 + o, 242); x.lineTo(14 + o, 40); x.moveTo(14, 242 + o * 0.5); x.lineTo(222, 242 + o * 0.5); x.stroke(); } return c; }; return [ciz(0), ciz(1)]; };
// Kapının üst tablası: siyah zeminde baklava ağ, kesişmelerde küçük kabaralar. [renk, kabartma]
const baklavaT = () => { const w = 256, h = 512, ciz = (kab) => { const [c, x] = tuval(w, h); x.fillStyle = kab ? "#555" : "#131314"; x.fillRect(0, 0, w, h); const a = w / 6, b = h / 12; x.strokeStyle = kab ? "#bbb" : "#2b2b2e"; x.lineWidth = 3; for (let i = -14; i < 20; i++) for (const s of [1, -1]) { x.beginPath(); x.moveTo(i * a, 0); x.lineTo(i * a + s * (h / b) * (a / 2), h); x.stroke(); } for (let j = 0; j <= 24; j++) for (let i = 0; i <= 6; i++) { const X = i * a + (j % 2 ? a / 2 : 0), Y = (j * b) / 2; x.fillStyle = kab ? "#fff" : "#5d5d60"; x.beginPath(); x.arc(X, Y, 4, 0, 7); x.fill(); } return c; }; return [ciz(0), ciz(1)]; };
const kakma = ([c, k], cep) => Mt({ map: doku(c, { tekrar: false }), alphaTest: 0.5, roughness: 0.42, metalness: 0.3, ...(cep ? {} : { bumpMap: doku(k, { renk: false, tekrar: false }), bumpScale: 3 }) });
// Karayosunlu, isli podyum taşı
const yosunT = () => izB(1, 1907, "24,24,20", 2.2);
export const hhMalzeme = (cep) => soMalzeme("hh", cep, 1903, (Y) => { const mr = Y(mermerB(1899, { aci: 0.1, koyu: 0.24 })), kf = Y(kufekiB(1901)), dz = duzT(), tek = { roughness: 0.96 }; return {
  ...izKaplama(cep), hhMermer: mermerMB(mr), hhKufeki: tasMB(kf), hhIz: izM(izB(0, 1905)), hhNem: izM(izB(1, 1906)), hhYosun: izM(yosunT()), hhBakir: izM(izB(0, 1908, "70,150,112", 1.5)), hhNokta: Mt({ map: doku(noktaT(), { tekrar: false }), transparent: true, depthWrite: false, roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }),
  hhParke: kabartM(parkeB(1909, { sira: 22, C: [146, 141, 134], derz: "#79746b" }), cep, tek, 1.6), hhKald: kabartM(parkeB(1911, { sira: 18, C: [168, 160, 149], derz: "#8d8578", en: 1.25 }), cep, tek, 1.6),
  hhZifir: Mt({ color: "#020202", roughness: 1 }), hhYaldiz: Mt({ roughness: 0.36, metalness: 0.45 }), hhLake: Mt({ roughness: 0.32, metalness: 0.05 }), hhRozet: kakma(rozetT(), cep), hhKose: kakma(koseT(), cep), hhBaklava: levhaM(...((b) => [b[0], cep, { roughness: 0.4, ...(cep ? {} : { bumpMap: doku(b[1], { renk: false, tekrar: false }), bumpScale: 0.8 }) }])(baklavaT())), hhAhsap: isle(Mt({ map: dz, roughness: 0.6 }), "ahsap", { uv: [2, 2], guc: 0.5, kabart: 0.5, doy: 0.1 })
}; });
void eskit;
