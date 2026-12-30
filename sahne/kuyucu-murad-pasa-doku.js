// Kuyucu Murad Paşa Türbesi (Vezneciler): renkler ve kaplamalar (tamamı çizim). Dayanak: Dosseman'ın Commons'taki iki fotoğrafı (CC BY-SA 4.0).
// Kapı üstündeki yazı: Zümer suresi 73. âyetin sonu; fotoğrafta iki ucu okunuyor, ortasını sütun örtüyor, sözleri mushaftaki gibidir.
import { doku, tuval, rasgele } from "./dokular.js";
import { eskit, yaz } from "./bursa-ortak.js";
import { levhaM } from "./cimcime-ortak.js";
import { T_ } from "./bursevi-hayrani-doku.js";
import { soMalzeme } from "./surici-orgu.js";
import { renk } from "./yapi.js";
import { isle } from "./foto.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { kufekiT, kufekiM, mermerM, mermerT, gecmeT, yerM } from "./pasa-ortak.js";

export const R = {
  mer: T_(["#aea290", "#a39887", "#b7aa96", "#9d9384"]), merK: renk("#c4bdb4"), baslik: renk("#c3b499"), tas: T_(["#a09382", "#978b7b", "#a99c8a", "#90857a", "#9c9084", "#a49580"]), harc: renk("#83786b"), silme: renk("#978b7b"),
  bilezik: renk("#3b3937"), yesil: renk("#264a44"), ag: renk("#29251f"), sebeke: renk("#cfc4ac"), siva: renk("#bdb8ae"), kursun: renk("#7d8794"), kursunK: renk("#474c52"), sac: renk("#5a2b27"), ahsap: renk("#3a241c"),
  masa: renk("#4a2a24"), duvar: T_(["#a89b8d", "#9c9084", "#b3a798", "#958a7e"]), duvarH: renk("#81776c"), fener: renk("#25272b"), yer: renk("#aaa69f"), sut: T_(["#b3a894", "#aca18d", "#bab09b"]), tente: renk("#6d3a34"), kizil: renk("#8a4a28"), yaprak: T_(["#9a7a3a", "#b08a3c", "#84642e"])
};
const yaziT = () => { const [c, x] = tuval(1024, 256); x.fillStyle = "#cfc8bd"; x.fillRect(0, 0, 1024, 256); x.strokeStyle = "rgba(90,80,70,.5)"; x.lineWidth = 6; x.strokeRect(14, 14, 996, 228); x.setTransform(1, 0, 0, 1.75, 0, 0); yaz(x, "سَلَامٌ عَلَيْكُمْ طِبْتُمْ فَادْخُلُوهَا خَالِدِينَ", 512, 76, 960, 118, "#a9812c", "rgba(60,44,20,.45)"); x.setTransform(1, 0, 0, 1, 0, 0); eskit(c, x, 77, 0.14); return c; };
// Saçak altı: koyu kızıl tavan, altın rengi çıtalı kafes
const tavanT = () => { const n = 512, [c, x] = tuval(n), r = rasgele(5); x.fillStyle = "#5e2a27"; x.fillRect(0, 0, n, n); for (let i = 0; i <= 4; i++) { const p = (i * n) / 4; for (const [o, k, w] of [[4, "rgba(20,6,4,.55)", 13], [0, "#8f7a45", 11], [-3, "rgba(230,205,140,.4)", 3]]) { x.fillStyle = k; x.fillRect(p - w / 2 + o, 0, w, n); x.fillRect(0, p - w / 2 + o, n, w); } } for (let i = 0; i < 1200; i++) { x.fillStyle = "rgba(20,8,6,.12)"; x.fillRect(r() * n, r() * n, 3, 2); } eskit(c, x, 9, 0.14); return c; };
// Avlunun düz beton zemini: ince benek, yumuşak ıslak lekeler, birkaç çatlak
const beton = () => { const n = 1024, [c, x] = tuval(n), r = rasgele(1615); x.fillStyle = "#a39f98"; x.fillRect(0, 0, n, n); for (let i = 0; i < 26000; i++) { x.fillStyle = r() < 0.5 ? "rgba(50,46,42,.12)" : "rgba(255,252,246,.1)"; x.fillRect(r() * n, r() * n, 1 + r() * 2, 1 + r() * 2); } for (let i = 0; i < 40; i++) { const X = 150 + r() * 724, Y = 150 + r() * 724, q = 40 + r() * 110, g = x.createRadialGradient(X, Y, 0, X, Y, q); g.addColorStop(0, `rgba(60,55,50,${0.05 + r() * 0.08})`); g.addColorStop(1, "rgba(60,55,50,0)"); x.fillStyle = g; x.fillRect(X - q, Y - q, 2 * q, 2 * q); } x.strokeStyle = "rgba(50,46,42,.4)"; x.lineWidth = 1.5; for (let i = 0; i < 5; i++) { let X = r() * n, Y = r() * n; x.beginPath(); x.moveTo(X, Y); for (let k = 0; k < 9; k++) { X += 20 + r() * 26; Y += (r() - 0.4) * 34; x.lineTo(X, Y); } x.stroke(); } return c; };
// Yıpranmış mermer: hafif damar, yumuşak kahve ve gri lekeler
const eskiMermer = () => { const c = mermerT(1610, "#f0ece4", 0.9), x = c.getContext("2d"), r = rasgele(1640), n = 1024; for (let i = 0; i < 90; i++) { const X = r() * n, Y = r() * n, q = 40 + r() ** 2 * 170, a = 0.04 + r() * 0.09, k = r() < 0.55 ? "122,98,66" : r() < 0.6 ? "92,90,86" : "255,252,244"; for (const o of [-n, 0, n]) for (const u of [-n, 0, n]) { const g = x.createRadialGradient(X + o, Y + u, 0, X + o, Y + u, q); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(1, `rgba(${k},0)`); x.fillStyle = g; x.fillRect(X + o - q, Y + u - q, 2 * q, 2 * q); } } return c; };
export const kmMalzeme = (cep) => soMalzeme("km", cep, 1611, (Y) => { const m = doku(Y(kufekiT(1612, 1.5)), { tam: true }); return {
  kmTas: kufekiM(m), kmDuz: kufekiM(m), kmMermer: isle(Mt({ map: doku(Y(eskiMermer()), { tam: true }), roughness: 0.68 }), "puruzlu", { uv: [4, 4], guc: 0.16, kabart: 0.3, doy: 0.03 }), kmSutun: mermerM(Y, 1620, "#efece6", 0.35), kmTavan: yerM(Y, tavanT()), kmYazi: levhaM(yaziT(), cep, { roughness: 0.55 }), kmKanat: levhaM(gecmeT(320, 512, 1614, "#1a0f0b", [70, 44, 33]), cep, { roughness: 0.65 }), kmDos: yerM(Y, beton())
}; });
