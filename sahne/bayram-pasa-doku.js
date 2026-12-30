// Bayram Paşa Türbesi (Haseki): renkler ve kaplamalar (tamamı çizim). Dayanak: Canercangul'un Commons'taki iki fotoğrafı (23.12.2023, CC BY-SA 4.0).
import { doku, rasgele } from "./dokular.js";
import { T_, Mt } from "./bursevi-hayrani-doku.js";
import { soMalzeme } from "./surici-orgu.js";
import { renk } from "./yapi.js";
import { kufekiT, kufekiM, mermerM, levhaYer, yerM } from "./pasa-ortak.js";

export const R = {
  tas: T_(["#c4b496", "#c0b092", "#c9b99c", "#bbab8d", "#c2b295", "#c6b698", "#beae8f"]), harc: renk("#a89a80"), silme: renk("#b8a88a"), mer: T_(["#cfc4af", "#c6bba6", "#d6ccb8"]), merK: T_(["#c2b8a6", "#cdc3b1", "#c8beab", "#d0c7b6"]), petek: renk("#c9c3b6"),
  kursun: renk("#b9b7b3"), kursunK: renk("#66645f"), demir: renk("#1d1a18"), tunc: renk("#8d6f52"), kapi: renk("#4a2a1c"), dograma: renk("#6b4c36"), bilezik: renk("#3b3733"), siva: renk("#cdbf9a"), sacak: renk("#8f8a80"), kiremit: T_(["#8f5a45", "#9c6650", "#7f4f3e"]),
  parke: renk("#cdb3a6"), bordur: T_(["#9b9185", "#8f867b", "#a59b8e"]), asfalt: renk("#4b4d4f"), sari: renk("#d6ac1e"), cizgi: renk("#c39a3a"), yosun: T_(["#6d7340", "#5c6334", "#7b7f4c"]), ot: T_(["#4f7a2c", "#628c38", "#416826"]), sarma: T_(["#2c4020", "#384e28", "#22331a", "#4a5c30"]), duvar: T_(["#b3a994", "#a99f8a", "#bdb39e"]), kepenk: renk("#6b3326")
};
// Aşınmış küfeki: yatay oyuk çizgiler ve koyu akıntı lekeleri
const asinmis = () => { const c = kufekiT(1636, 1.0), x = c.getContext("2d"), r = rasgele(1641), n = 1024; for (let i = 0; i < 620; i++) { const y = r() * n, X = r() * n, w = 24 + r() ** 2 * 200, k = 1 + r() ** 3 * 5; for (const o of [0, -n]) { x.fillStyle = `rgba(66,56,42,${0.04 + r() * 0.1})`; x.beginPath(); x.ellipse(X + o + w / 2, y, w / 2, k, (r() - 0.5) * 0.03, 0, 7); x.fill(); x.fillStyle = "rgba(255,250,236,.1)"; x.beginPath(); x.ellipse(X + o + w / 2, y + k + 1, w / 2, k * 0.6, 0, 0, 7); x.fill(); } } for (let i = 0; i < 26; i++) { const X = r() * n, w = 14 + r() * 60, g = x.createLinearGradient(X - w, 0, X + w, 0); g.addColorStop(0, "rgba(70,62,50,0)"); g.addColorStop(0.5, `rgba(70,62,50,${0.02 + r() * 0.04})`); g.addColorStop(1, "rgba(70,62,50,0)"); x.fillStyle = g; x.fillRect(X - w, 0, 2 * w, n); } return c; };
export const bpMalzeme = (cep) => soMalzeme("bp", cep, 1635, (Y) => { const m = doku(Y(asinmis()), { tam: true }); const ac = (q, a, b, c) => { q.color.setRGB(a, b, c); return q; }; return { bpTas: ac(kufekiM(m), 1.42, 1.39, 1.29), bpDuz: ac(kufekiM(m), 1.42, 1.39, 1.29), bpMermer: ac(mermerM(Y, 1637, "#efece4", 0.75), 1.34, 1.3, 1.22), bpCam: Mt({ color: "#17130f", roughness: 0.35 }), bpParke: yerM(Y, levhaYer(1638, [156, 112, 98], { en: 18, boy: 36, fark: 0.18 })), bpYan: yerM(Y, levhaYer(1639, [150, 148, 142], { en: 14, boy: 22, fark: 0.16 })) }; });
