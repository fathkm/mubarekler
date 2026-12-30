// Melike Adile Hatun (Çifte Kümbet): ölçüler, renkler ve kaplamalar (tamamı çizim). Dayanak: Ozlmktv'nin Commons'taki beş fotoğrafı (Nisan 2026, CC BY-SA 4.0).
import { doku, rasgele, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { lekele } from "./fatih.js";
import { yaz } from "./bursa-ortak.js";
import { tufDoku } from "./bulut-d-ortak.js";
import { gozenekDoku } from "./uc-kumbetler-orgu.js";
import { oyma, bant, palmet, dal, dallar, kirp, dolu, cerceve, SERIT, daire } from "./hudavend-hatun-oyma.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";

const PI2 = Math.PI * 2;
// h: kaidenin üstünden metre. AP: gövdenin iç teğet yarıçapı, KB: kare kaidenin yarı eni, KH: kaide yüksekliği
export const A = { AP: 4.83, KB: 4.93, KH: 1.95, SAC: 7.5, KOR: 7.88, TEP: 13.2 };
export const R = {
  tas: T_(["#bfa084", "#bb9b7e", "#c2a387", "#b8997d", "#c09e82", "#bda085", "#c4a589", "#ba987b"]), kaide: T_(["#8f7c6a", "#887562", "#978472", "#806d5b", "#9b8a79", "#8b7866"]), cati: T_(["#7d7674", "#75706f", "#857e7b", "#706a69", "#8a827e"]),
  yama: T_(["#ccae93", "#cfb298", "#c9aa8f"]), derz: renk("#c2ab92"), oyma: renk("#ab8f75"), baslik: renk("#7a6657"), mermer: renk("#dcdcd8"), yesil: renk("#2f6a52"), ahsap: renk("#6a3f26")
};
export const SR = { yarim: 0, gecme: 1, ag: 2, rumi: 3 }, KS = 4;
// Saçak kuşağı aslında yazıdır; fotoğraflardan okunamadığı için aynı sıklıkta kıvrık dal
const sik = (x, X, W, H) => { const p = H / 10, m = X + W / 2; for (let k = 0; k < 20; k++) { const s = k % 2 ? -1 : 1, Y = (k + 0.5) * p * 0.5; dal(x, m + s * W * 0.2, Y, W * 0.2, s > 0 ? 2.4 : 0.7, s, W * 0.06, { tur: 4.4, n: 3 }); dal(x, m - s * W * 0.28, Y, W * 0.15, s > 0 ? 0.7 : 2.4, -s, W * 0.05, { tur: 4, n: 3, yap: false }); } };
// Köşe sütuncelerinin sık geçmesi: aynı örgünün yarı ölçüsü, yan yana ve alt alta
const sikGecme = (x, X, W, H) => { for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { x.save(); x.translate(X + (i * W) / 2, (j * H) / 2); x.scale(0.5, 0.5); kirp(x, 0, 0, W, H, () => SERIT.gecme(x, 0, W, H)); x.restore(); } };
const palmetli = (x, X, W, H) => { const p = H / 7; for (let k = 0; k < 7; k++) { const Y = (k + 0.5) * p; dal(x, X + W * 0.42, Y, W * 0.27, 1.2, k % 2 ? 1 : -1, W * 0.1, { tur: 4.6, n: 3, yap: false }); palmet(x, X + W * 0.74, Y + p * 0.42, 0, W * 0.34, 3); palmet(x, X + W * 0.24, Y - p * 0.1, Math.PI, W * 0.26, 3); } };
const seritler = () => oyma(1024, 1024, (x) => { const F = [(x, X, W, H) => SERIT.yildiz(x, X - W / 2, W, H), sikGecme, SERIT.ag, palmetli]; F.forEach((f, i) => kirp(x, i * 256, 0, 256, 1024, () => { dolu(x, i * 256, 0, 256, 1024, 58); f(x, i * 256, 256, 1024); if (i !== 2) cerceve(x, i * 256, 256, 1024, 9); })); }, { tohum: 6451, zemin: 62, dip: 0.36, leke: 0.14 });
const yildiz = () => oyma(512, 2048, (x) => { dolu(x, 0, 0, 512, 2048, 60); SERIT.yildiz(x, 0, 512, 2048, 4); cerceve(x, 0, 512, 2048, 12); }, { tohum: 6452, zemin: 64, dip: 0.36, leke: 0.14 });
const kusak = () => oyma(256, 1024, (x) => { dolu(x, 0, 0, 256, 1024, 70); sik(x, 0, 256, 1024); cerceve(x, 0, 256, 1024, 8); }, { tohum: 6453, zemin: 70, dip: 0.72, leke: 0.2 });
// Panolar: solda yuvarlak rozet, sağda mukarnasın ilk sırasındaki kemerli palmet pano
const pano = () => oyma(1024, 512, (x) => { dolu(x, 0, 0, 1024, 512, 90); daire(x, 256, 256, 250, 225); daire(x, 256, 256, 226, 62); for (let i = 0; i < 6; i++) { const t = (i / 6) * PI2, u = t + PI2 / 12; palmet(x, 256 + 78 * Math.cos(t), 256 + 78 * Math.sin(t), t, 142, 5); palmet(x, 256 + 100 * Math.cos(u), 256 + 100 * Math.sin(u), u, 112, 3); } daire(x, 256, 256, 66, 60); daire(x, 256, 256, 54, 235); for (let i = 0; i < 6; i++) daire(x, 256 + 30 * Math.cos((i * PI2) / 6), 256 + 30 * Math.sin((i * PI2) / 6), 9, 70); daire(x, 256, 256, 12, 70);
  dolu(x, 520, 8, 496, 496, 120); for (const [q, v] of [[0, 235], [26, 90], [44, 215], [66, 70]]) { x.fillStyle = `rgb(${v},${v},${v})`; x.beginPath(); x.moveTo(560 + q, 504); x.lineTo(560 + q, 250 + q * 0.4); x.quadraticCurveTo(575 + q, 100 + q, 768, 20 + q); x.quadraticCurveTo(961 - q, 100 + q, 976 - q, 250 + q * 0.4); x.lineTo(976 - q, 504); x.fill(); } palmet(x, 768, 400, -Math.PI / 2, 210, 5); for (const s of [-1, 1]) dal(x, 768 + s * 66, 420, 74, s > 0 ? 2.6 : 0.5, s, 15, { n: 3, yap: false }); }, { tohum: 6454, zemin: 90, dip: 0.42, leke: 0.1 });
// Mermer kitabe, beş satır. İlk iki satır fotoğrafta yayımlanmış metinle harf harf karşılaştırıldı; kalan üç satır doğrulanamadığından bezeme
const SATIR = ["هذا مشهد الملكة السعيدة الشهيدة العالمة الزاهدة عصمة", "الدنيا والدين صفوة الاسلام والمسلمين سيدة نساء العالمين زبيدة الزمان", null, null, null];
const kitabe = () => oyma(2048, 692, (x, w, h) => { dolu(x, 0, 0, w, h, 120); const b = h / 5; for (let j = 0; j < 5; j++) { const Y = j * b; dolu(x, 0, Y, w, 5, 225); dolu(x, 0, Y + 5, w, 3, 60); if (SATIR[j]) yaz(x, SATIR[j], w / 2, Y + b * 0.55, w - 50, 104, "#f6f6f6"); else for (let i = 0; i < 26; i++) { const X = 42 + i * 78.5, s = (i + j) % 2 ? 1 : -1; dal(x, X, Y + b * 0.54, 46, s > 0 ? 2.2 : 0.9, s, 9, { tur: 4.8, n: 3 }); } } }, { ton: [252, 252, 250], tohum: 6455, zemin: 120, dip: 0.5, leke: 0.3 });

let onb = null; unutulacak(() => (onb = null));
export function maMalzeme(cep) {
  if (onb) return onb; const gz = gozenekDoku(), kc = (c) => { if (!cep) return c; const [y, x] = tuval(c.width / 2, c.height / 2); x.drawImage(c, 0, 0, y.width, y.height); return y; }, K = ([c, k], t, b = 3, o = {}) => Mt({ map: doku(kc(c), { tekrar: t, tam: true }), bumpMap: doku(kc(k), { renk: false, tekrar: t }), bumpScale: b, roughness: 0.94, ...o });
  return (onb = {
    maTas: isle(Mt({ map: tufDoku(1), roughness: 0.95 }), "tas", { uv: [4, 4], guc: 0.2, kabart: 1.5, doy: 0.08, buyut: 0.6 }), maKaide: isle(Mt({ map: tufDoku(1.8), roughness: 0.97 }), "tas", { uv: [4, 4], guc: 0.5, kabart: 1.6, doy: 0.12, buyut: 0.7 }), maDuz: isle(Mt({ map: gz }), "puruzlu", { uv: [4, 4], guc: 0.5, kabart: 0.7, doy: 0.08 }),
    maSerit: K(seritler(), true), maYildiz: K(yildiz(), true, 4), maKusak: K(kusak(), true), maPano: K(pano(), false), maKitabe: K(kitabe(), false, 2.5, { roughness: 0.6 }),
    maAhsap: isle(Mt({ map: gz, roughness: 0.6 }), "ahsap", { uv: [2, 2], guc: 0.6, kabart: 0.5, doy: 0.15 }), maDemir: Mt({ roughness: 0.5, metalness: 0.3 }), maKara: Mt({ color: "#0d0b0a", roughness: 0.7 }), maCam: Mt({ color: "#1c2226", roughness: 0.15, metalness: 0.2 }), maOt: Mt({ roughness: 1 })
  });
}
