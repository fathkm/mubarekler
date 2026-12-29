// Kuyucu Murad Paşa Türbesi (Vezneciler): renkler ve kaplamalar (tamamı çizim). Dayanak: Dosseman'ın Commons'taki iki fotoğrafı (CC BY-SA 4.0).
// Kapı üstündeki yazı: Zümer suresi 73. âyetin sonu; fotoğrafta iki ucu okunuyor, ortasını sütun örtüyor, sözleri mushaftaki gibidir.
import { doku, tuval, rasgele } from "./dokular.js";
import { eskit, yaz } from "./bursa-ortak.js";
import { levhaM } from "./cimcime-ortak.js";
import { T_ } from "./bursevi-hayrani-doku.js";
import { soMalzeme } from "./surici-orgu.js";
import { renk } from "./yapi.js";
import { kufekiT, kufekiM, mermerM, gecmeT, levhaYer, yerM } from "./pasa-ortak.js";

export const R = {
  mer: T_(["#c9c0b4", "#bfb7ad", "#d1c7ba", "#b9b3ab"]), merK: renk("#c4bdb4"), baslik: renk("#d3c7b4"), tas: T_(["#b9ac9f", "#b1a598", "#c0b4a7", "#aca194", "#b6aaa0", "#bcae9c"]), harc: renk("#988c80"), silme: renk("#b0a598"),
  bilezik: renk("#3b3937"), yesil: renk("#264a44"), ag: renk("#4b473f"), sebeke: renk("#cfc4ac"), siva: renk("#bfbab2"), kursun: renk("#7d8794"), kursunK: renk("#474c52"), sac: renk("#5a2b27"), ahsap: renk("#3a241c"),
  masa: renk("#4a2a24"), duvar: T_(["#a89b8d", "#9c9084", "#b3a798", "#958a7e"]), duvarH: renk("#81776c"), fener: renk("#25272b"), yer: renk("#b9b9bb"), sut: T_(["#c8bfb1", "#c2b8a9", "#cec5b7"]), kizil: renk("#8a4a28"), yaprak: T_(["#9a7a3a", "#b08a3c", "#84642e"])
};
const yaziT = () => { const [c, x] = tuval(1024, 256); x.fillStyle = "#cfc8bd"; x.fillRect(0, 0, 1024, 256); x.strokeStyle = "rgba(90,80,70,.5)"; x.lineWidth = 6; x.strokeRect(14, 14, 996, 228); x.setTransform(1, 0, 0, 1.75, 0, 0); yaz(x, "سَلَامٌ عَلَيْكُمْ طِبْتُمْ فَادْخُلُوهَا خَالِدِينَ", 512, 76, 960, 118, "#a9812c", "rgba(60,44,20,.45)"); x.setTransform(1, 0, 0, 1, 0, 0); eskit(c, x, 77, 0.14); return c; };
// Saçak altı: koyu kızıl tavan, altın rengi çıtalı kafes
const tavanT = () => { const n = 512, [c, x] = tuval(n), r = rasgele(5); x.fillStyle = "#5e2a27"; x.fillRect(0, 0, n, n); for (let i = 0; i <= 4; i++) { const p = (i * n) / 4; for (const [o, k, w] of [[4, "rgba(20,6,4,.55)", 13], [0, "#8f7a45", 11], [-3, "rgba(230,205,140,.4)", 3]]) { x.fillStyle = k; x.fillRect(p - w / 2 + o, 0, w, n); x.fillRect(0, p - w / 2 + o, n, w); } } for (let i = 0; i < 1200; i++) { x.fillStyle = "rgba(20,8,6,.12)"; x.fillRect(r() * n, r() * n, 3, 2); } eskit(c, x, 9, 0.14); return c; };
export const kmMalzeme = (cep) => soMalzeme("km", cep, 1611, (Y) => { const m = doku(Y(kufekiT(1612, 1.5)), { tam: true }); return {
  kmTas: kufekiM(m), kmDuz: kufekiM(m), kmMermer: mermerM(Y, 1610, "#f1eee9", 1.9), kmSutun: mermerM(Y, 1620, "#efece6", 0.35), kmTavan: yerM(Y, tavanT()), kmYazi: levhaM(yaziT(), cep, { roughness: 0.55 }), kmKanat: levhaM(gecmeT(320, 512, 1614, "#1a0f0b", [70, 44, 33]), cep, { roughness: 0.65 }), kmDos: yerM(Y, levhaYer(1615, [146, 141, 137], { en: 5, boy: 8, fark: 0.12 }))
}; });
