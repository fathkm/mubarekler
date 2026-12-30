// Karanlık Kümbet (Erzurum): ölçüler, renkler ve kaplamalar (tamamı çizim). Dayanak: Dosseman'ın Commons'taki beş fotoğrafı (CC BY-SA 4.0); renkler fotoğraftan ölçüldü.
import { doku, rasgele, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { eskit } from "./bursa-ortak.js";
import { oyma, bant, palmet, dal, kirp, dolu, SERIT, daire } from "./hudavend-hatun-oyma.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";

// h: sütuncelerin bastığı silmenin üstünden metre. AP: on ikigen gövdenin iç teğet yarıçapı, RS: üstteki yuvarlak gövde, ZEM: zemin, SIL: silmenin altı
export const A = { AP: 3.53, RS: 3.64, BAS: 2.76, KEM: 2.94, K0: 4.7, K1: 4.9, SAC: 5.42, RSAC: 4.06, TEP: 12.55, SIL: -0.62, ZEM: -2.5, ESK: -0.92, KB: 3.6 };
export const R = {
  tas: T_(["#7e745a", "#766b55", "#867a5e", "#706651", "#7b715a", "#8a7c59", "#736a58", "#7d745a"]), acik: T_(["#9c9276", "#998f72", "#a0947b"]), kulah: T_(["#777062", "#706a5c", "#7e7767", "#6b6557", "#746e5f", "#817a67"]), kaide: T_(["#8e8369", "#7c735f", "#998d70", "#726a59", "#867d68"]),
  derz: renk("#aea387"), oyma: renk("#9a8e72"), kirmizi: renk("#8b6855"), mermer: renk("#8a7e64"), silme: renk("#756b57"), kapi: renk("#7d4c33"), yesil: renk("#6da676"), kapiYesil: renk("#4d9478"), duvar: T_(["#b89f72", "#a89066", "#c4ac80", "#9b855f"])
};
export const SR = { gecme: 0, sik: 1, ince: 2, burma: 3 }, KS = 4;
// Saçak altındaki kırmızı taş kuşak: yarım boy kaymış iki sıra uzun altıgen, aralarında çapraz bağlar
const gecme = (x, X, W, H) => { const n = 3, p = H / n, e = W * 0.105; for (const [q, k] of [[0.3, 0], [0.7, 0.5]]) for (let i = -1; i <= n; i++) { const y = (i + k) * p, a = X + W * q, d = W * 0.17; bant(x, [[a - d, y + p * 0.16], [a - d, y + p * 0.84], [a, y + p * 1.0], [a + d, y + p * 0.84], [a + d, y + p * 0.16], [a, y]], e, { kap: true, oluk: 0.16, alt: 18 }); bant(x, [[a, y + p * 0.24], [a, y + p * 0.76]], e * 0.7, { alt: 18 }); } };
// Okunamayan yazıların yerine aynı sıklıkta kıvrık dal
const sik = (x, X, W, H) => { const p = H / 10, m = X + W / 2; for (let k = 0; k < 20; k++) { const s = k % 2 ? -1 : 1, Y = (k + 0.5) * p * 0.5; dal(x, m + s * W * 0.2, Y, W * 0.2, s > 0 ? 2.4 : 0.7, s, W * 0.06, { tur: 4.4, n: 3 }); dal(x, m - s * W * 0.28, Y, W * 0.15, s > 0 ? 0.7 : 2.4, -s, W * 0.05, { tur: 4, n: 3, yap: false }); } };
const seritler = () => oyma(1024, 1024, (x) => { [gecme, sik, SERIT.rumi, SERIT.burma].forEach((f, i) => kirp(x, i * 256, 0, 256, 1024, () => { dolu(x, i * 256, 0, 256, 1024, i ? 60 : 30); f(x, i * 256, 256, 1024); })); }, { tohum: 7081, zemin: 60, dip: 0.5, leke: 0.16 });
// Panolar: solda mukarnas gözlerindeki ışınlı yelpaze, sağda halka içinde beş köşeli yıldız (kitabenin üstündeki)
const pano = () => oyma(1024, 512, (x) => { dolu(x, 0, 0, 512, 512, 165); for (let i = 0; i < 7; i++) { const t = -Math.PI / 2 + ((i - 3) * Math.PI) / 7.6, q = 400 - Math.abs(i - 3) * 34; x.save(); x.translate(256, 480); x.rotate(t); x.fillStyle = "rgb(60,60,60)"; x.beginPath(); x.moveTo(20, 0); x.quadraticCurveTo(q * 0.62, -52, q, 0); x.quadraticCurveTo(q * 0.62, 52, 20, 0); x.fill(); x.strokeStyle = "rgb(235,235,235)"; x.lineWidth = 7; x.stroke(); x.restore(); }
  dolu(x, 512, 0, 512, 512, 120); daire(x, 768, 256, 236, 235); daire(x, 768, 256, 198, 60); const L = Array.from({ length: 5 }, (_, i) => { const t = -Math.PI / 2 + (i * 4 * Math.PI) / 5; return [768 + 176 * Math.cos(t), 256 + 176 * Math.sin(t)]; }); bant(x, L, 24, { kap: true, alt: 40 }); palmet(x, 768, 292, -Math.PI / 2, 74, 3); }, { tohum: 7082, zemin: 120, dip: 0.4, leke: 0.1 });
// Üç satırlık mermer kitabe: satır düzeni fotoğraftaki gibi, yazı okunamadığından bezeme
const kitabe = () => oyma(1024, 768, (x, w, h) => { dolu(x, 0, 0, w, h, 235); const b = (h - 40) / 3; for (let j = 0; j < 3; j++) { const Y = 20 + j * b; dolu(x, 22, Y + 8, w - 44, b - 16, 76); for (let i = 0; i < 10; i++) { const X = 78 + i * 96.5, s = (i + j) % 2 ? 1 : -1; dal(x, X, Y + b * 0.52, 76, s > 0 ? 2.2 : 0.9, s, 17, { tur: 4.8, n: 3 }); } } }, { ton: [255, 250, 238], tohum: 7083, zemin: 235, dip: 0.66, leke: 0.35 });
// Kaidenin batı yüzündeki havalandırma deliğinin boyalı çevresi: beyaz alan, yeşil çerçeve, kemer, hilal; sağda Allah, solda Muhammed (fotoğraftan harf harf okundu)
const boya = () => { const W = 1024, H = 826, [c, x] = tuval(W, H), r = rasgele(7084), y = "#5fa838"; x.fillStyle = "#d3d3cc"; x.fillRect(0, 0, W, H); x.strokeStyle = "#8f8e85"; x.lineWidth = 3; for (const [a, b, d, e] of [[0, 200, W, 200], [0, 500, W, 500], [70, 0, 70, H], [600, 0, 600, 200], [890, 200, 890, 780]]) { x.beginPath(); x.moveTo(a, b); x.lineTo(d, e); x.stroke(); }
  x.fillStyle = y; x.fillRect(0, 0, 48, H); x.fillRect(W - 44, 0, 44, H); x.fillRect(0, 0, W, 22); x.fillRect(0, H - 48, W, 48); x.beginPath(); x.moveTo(300, H - 30); x.lineTo(300, 340); x.quadraticCurveTo(312, 280, 400, 262); x.quadraticCurveTo(480, 246, 506, 200); x.quadraticCurveTo(532, 246, 606, 266); x.quadraticCurveTo(664, 286, 674, 340); x.lineTo(674, H - 30); x.fill(); x.strokeStyle = y; x.lineWidth = 26; x.lineCap = "round"; x.beginPath(); x.moveTo(446, 92); x.quadraticCurveTo(500, 260, 572, 92); x.stroke();
  for (const [t, X, Y, q] of [["الله", 830, 300, 190], ["محمد", 172, 330, 150]]) { x.save(); x.translate(X, Y); x.rotate(t === "محمد" ? -0.12 : 0.02); x.direction = "rtl"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = `700 ${q}px Amiri, serif`; x.lineWidth = 9; x.lineJoin = "round"; const g = x.measureText(t).width; x.scale(Math.min(1.1, 185 / g), 1); x.fillStyle = x.strokeStyle = y; x.fillText(t, 0, 0); x.strokeText(t, 0, 0); x.restore(); }
  for (let i = 0; i < 5200; i++) { const v = r(), q = 0.8 + r() ** 5 * 7; x.fillStyle = v < 0.62 ? `rgba(60,62,48,${0.12 + r() * 0.4})` : `rgba(255,255,248,${r() * 0.35})`; x.beginPath(); x.ellipse(r() * W, r() * H, q, q * 0.7, 0, 0, 7); x.fill(); } eskit(c, x, 7085, 0.16); return c; };
// Metal levha: ilk iki satırı fotoğrafta okunuyor; altındaki küçük yazı okunamadığından çizgi
const levha = () => { const [c, x] = tuval(420, 560); x.fillStyle = "#6a664b"; x.fillRect(0, 0, 420, 560); const g = x.createLinearGradient(0, 180, 420, 560); g.addColorStop(0, "rgba(130,130,60,.1)"); g.addColorStop(0.6, "rgba(140,140,60,.35)"); g.addColorStop(1, "rgba(110,108,64,.2)"); x.fillStyle = g; x.fillRect(0, 0, 420, 560); x.fillStyle = "#26241b"; x.textAlign = "center"; x.font = "700 38px Georgia, serif"; x.fillText("SADREDDİN KONEVİ", 210, 78, 370); x.fillText("TÜRBESİ", 210, 130, 170); x.fillStyle = "#b5a85a"; for (let i = 0; i < 6; i++) x.fillRect(40, 190 + i * 52, [330, 336, 190, 330, 336, 260][i], 10); x.strokeStyle = "#2f2d22"; x.lineWidth = 6; x.strokeRect(3, 3, 414, 554); return c; };
// Gözenekli küfeki: iri ve sık çukurlar
const gozenekli = () => { const [c, x] = tuval(1024), r = rasgele(7086); x.fillStyle = "#e4e1da"; x.fillRect(0, 0, 1024, 1024); eskit(c, x, 7087, 0.34); for (let i = 0; i < 34000; i++) { const q = 0.5 + r() ** 8 * 2.3; x.fillStyle = r() < 0.74 ? `rgba(46,38,28,${0.16 + r() * 0.36})` : `rgba(255,248,226,${0.15 + r() * 0.35})`; x.beginPath(); x.ellipse(r() * 1024, r() * 1024, q, q * (0.45 + r() * 0.4), r() * 0.8 - 0.4, 0, 7); x.fill(); } return c; };

let onb = null; unutulacak(() => (onb = null));
export function kkMalzeme(cep) {
  if (onb) return onb; const kc = (c) => { if (!cep) return c; const [y, x] = tuval(c.width / 2, c.height / 2); x.drawImage(c, 0, 0, y.width, y.height); return y; }, gz = doku(kc(gozenekli())), K = ([c, k], t, o = {}) => Mt({ map: doku(kc(c), { tekrar: t, tam: true }), bumpMap: doku(kc(k), { renk: false, tekrar: t }), bumpScale: 3, roughness: 0.94, ...o });
  return (onb = {
    kkTas: isle(Mt({ map: gz, roughness: 0.96 }), "tas", { uv: [4, 4], guc: 0.6, kabart: 1.7, doy: 0.1, buyut: 0.5 }), kkDuz: isle(Mt({ map: gz, roughness: 0.95 }), "puruzlu", { uv: [4, 4], guc: 0.5, kabart: 1, doy: 0.08 }), kkSerit: K(seritler(), true), kkPano: K(pano(), false), kkKitabe: K(kitabe(), false),
    kkBoya: Mt({ map: doku(kc(boya()), { tekrar: false, tam: true }), roughness: 0.9 }), kkLevha: Mt({ map: doku(kc(levha()), { tekrar: false, tam: true }), roughness: 0.4, metalness: 0.3 }),
    kkAhsap: isle(Mt({ roughness: 0.45 }), "ahsap", { uv: [2, 2], guc: 0.55, kabart: 0.5, doy: 0.15 }), kkDemir: Mt({ roughness: 0.5, metalness: 0.2 }), kkKara: Mt({ color: "#0d0b0a", roughness: 0.8 }), kkOt: Mt({ roughness: 1 })
  });
}
