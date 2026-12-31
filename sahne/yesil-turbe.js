// YEŞİL TÜRBE (Çelebi Sultan Mehmed, Bursa)
// Dayanak: Wikimedia Commons fotoğrafları (serbest lisanslı) ve OpenStreetMap bina sınırı. Yükseklikler fotoğraftan oranlanmıştır.
// Yerel eksen: a doğuya, b kapı yönüne (kuzey-kuzeybatı). Mihrap kapının tam karşısındadır. Ölçü metre.
import * as THREE from "three";
import { renk, B, uz, ccw, ofset, cokgenP, icinde, kutuP, feneri, direkHat, lahit } from "./yapi.js";
import { doku, rasgele, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { cubuk } from "./hudayi.js";
import { yuz, yum, kemerN, sekilN, dortN, sarma, gul, dalliZemin, yaz, eskit, blok } from "./bursa-ortak.js";
import { yesilCami, camiMalzeme, CAMI } from "./yesil-cami.js";
import { ytIc, ytIcMalzeme, ytCanli } from "./yesil-turbe-ic.js";

/* ================= Dış dokular ================= */
const LAC = "#1c2f88", LAC2 = "#152363", FIR = "#2aa0b4", AK = "#e9ebe6", SARI = "#cfa53c";
const CIZ = {
  cini(eski) { // sırlı tuğla: yüzü 21,5 x 10,5 cm; birim 1,72 m
    const n = 1024, [c, x] = tuval(n), r = rasgele(eski ? 41 : 40), w = n / 8, h = n / 16; x.fillStyle = eski ? "#5f8f94" : "#3b92a3"; x.fillRect(0, 0, n, n);
    for (let j = 0; j < 16; j++) for (let i = -1; i < 8; i++) { const X = i * w + (j % 2) * w * 0.5, t = rasgele(j * 57 + ((i + 8) % 8) * 13 + (eski ? 900 : 7)), k = t(), H = (eski ? 180 : 190) + k * (eski ? 16 : 5), l = eski ? 32 + t() * 18 : 39 + t() * 6; const g = x.createLinearGradient(X, j * h, X + w * 0.3, (j + 1) * h); g.addColorStop(0, `hsl(${H},${eski ? 52 : 70}%,${l + 3}%)`); g.addColorStop(1, `hsl(${H + 2},${eski ? 55 : 74}%,${l - 2}%)`); x.fillStyle = g; x.fillRect(X + 2, j * h + 2, w - 3.5, h - 3.5); x.fillStyle = "rgba(255,255,255,.12)"; x.fillRect(X + 3, j * h + 3, w - 6, 2.5); if (eski && t() < 0.3) { x.fillStyle = `rgba(214,206,186,${0.4 + t() * 0.4})`; x.beginPath(); x.ellipse(X + t() * w, j * h + t() * h, 5 + t() * 16, 3 + t() * 9, t() * 3, 0, 7); x.fill(); } }
    eskit(c, x, 43, 0.1); return c;
  },
  bord() { // lâcivert zeminde beyaz-firuze geçme dal, sarı ince çizgi; 4:1
    const w = 1024, h = 256, [c, x] = tuval(w, h); x.fillStyle = LAC; x.fillRect(0, 0, w, h); x.fillStyle = FIR; x.fillRect(0, 0, w, 20); x.fillRect(0, h - 20, w, 20); x.fillStyle = SARI; x.fillRect(0, 26, w, 6); x.fillRect(0, h - 32, w, 6);
    for (const [e, k, q] of [[1, AK, 13], [-1, "#58b6c4", 11]]) { x.strokeStyle = k; x.lineWidth = q; x.beginPath(); for (let i = 0; i <= 256; i++) x.lineTo(i * 4, h / 2 + e * 62 * Math.sin((i / 256) * 6.2832 * 4)); x.stroke(); }
    for (let i = 0; i < 8; i++) { const X = i * 128, Y = h / 2 + (i % 2 ? 40 : -40) * 0; gul(x, X, Y, 26, [AK, "#dfe7ea", SARI]); for (const e of [-1, 1]) { x.save(); x.translate(X + 64, h / 2); x.scale(1, e); x.fillStyle = AK; x.beginPath(); x.moveTo(-26, 6); x.quadraticCurveTo(-6, 44, 0, 14); x.quadraticCurveTo(6, 44, 26, 6); x.quadraticCurveTo(0, 20, -26, 6); x.fill(); x.restore(); } gul(x, X + 64, h / 2, 13, [SARI, SARI, LAC2]); } return c;
  },
  lunet(yazi) { // pencere alınlığı. Yazılı olanın metni fotoğrafta okunur: Ankebût 57 ile Müslim, Zühd 1
    const w = 1024, h = 768, [c, x] = tuval(w, h); x.fillStyle = LAC; x.fillRect(0, 0, w, h); dalliZemin(x, w, h, yazi ? 60 : 92, 51, { dal: "#2f7fa8", yaprak: yazi ? ["#2f8f9f", "#2f7fa8", "#b7963f"] : ["#2f9fae", AK, SARI], cicek: yazi ? ["#2f8f9f", "#2f7fa8", SARI] : [AK, "#dfe7ea", SARI], kalin: yazi ? 3 : 4.5 });
    if (yazi) { x.fillStyle = SARI; for (const y of [0.42, 0.7]) x.fillRect(60, h * y, w - 120, 6); yaz(x, "قَالَ اللهُ تَبَارَكَ وَتَعَالَى", w / 2, h * 0.31, 420, 118, "#f3f4ee", "#0d1746"); yaz(x, "كُلُّ نَفْسٍ ذَائِقَةُ الْمَوْتِ ثُمَّ إِلَيْنَا تُرْجَعُونَ", w / 2, h * 0.55, 760, 146, "#f3f4ee", "#0d1746"); yaz(x, "قَالَ عَلَيْهِ السَّلَامُ الدُّنْيَا سِجْنُ الْمُؤْمِنِ وَجَنَّةُ الْكَافِرِ", w / 2, h * 0.84, 890, 146, "#f3f4ee", "#0d1746"); }
    return c;
  },
  dalA() { // yarım kubbe: güneşten solmuş krem, mavi ve toprak sarısı kıvrımlar; birim 1 m
    const n = 512, [c, x] = tuval(n); x.fillStyle = "#b5b5a8"; x.fillRect(0, 0, n, n); dalliZemin(x, n, n, 40, 58, { dal: "#8fa0a6", yaprak: ["#7d95a2", "#d8d1bc", "#bfab7c", "#73899a"], cicek: ["#d9d2bb", "#b7a16c", "#5d6f86"], kalin: 3 }); eskit(c, x, 56, 0.25); return c;
  },
  dal() { // taçkapı içi: çok sık lâcivert-altın rûmî örgü; birim 1 m
    const n = 768, [c, x] = tuval(n); x.fillStyle = "#34416f"; x.fillRect(0, 0, n, n); dalliZemin(x, n, n, 44, 53, { dal: "#b39c66", yaprak: ["#3f86a0", "#c9b88a", "#c0a05a", "#4f9aa8", "#d8d3c0"], cicek: ["#d9d2bb", "#c0a05a", "#26356f"], kalin: 4 }); eskit(c, x, 54, 0.18); return c;
  },
  dalK() { // üç kuşaklı düşey kenar: yıldız geçme, firuze çubuk, sarı-beyaz rûmî; genişlik 1 birim = 0,46 m, boy 1 birim = 0,92 m
    const w = 512, h = 1024, [c, x] = tuval(w, h); x.fillStyle = "#3a4163"; x.fillRect(0, 0, w, h); x.strokeStyle = "#c9c6b6"; x.lineWidth = 7; for (let j = -1; j < 5; j++) for (let k = 0; k < 8; k++) { const Y = j * 256 + 128, a = (k * Math.PI) / 4; x.beginPath(); x.moveTo(110 + Math.cos(a) * 40, Y + Math.sin(a) * 40); x.lineTo(110 + Math.cos(a + 0.785) * 118, Y + Math.sin(a + 0.785) * 118); x.lineTo(110 + Math.cos(a + 1.57) * 40, Y + Math.sin(a + 1.57) * 40); x.stroke(); }
    x.fillStyle = "#4b99a6"; x.fillRect(220, 0, 38, h); x.fillStyle = "#c9a552"; x.fillRect(262, 0, 250, h); x.lineWidth = 15; for (const [e, k] of [[1, LAC], [-1, "#3f93a4"]]) { x.strokeStyle = k; x.beginPath(); for (let i = 0; i <= 200; i++) x.lineTo(387 + e * 88 * Math.sin((i / 200) * 6.2832 * 2), (i / 200) * h); x.stroke(); } for (let j = 0; j < 8; j++) for (const e of [-1, 1]) { x.save(); x.translate(387 + e * 34, j * 128 + 64); x.scale(e, 1); x.fillStyle = "#efe9d8"; x.beginPath(); x.moveTo(-22, 26); x.quadraticCurveTo(30, 22, 46, -34); x.quadraticCurveTo(8, -20, -22, 26); x.fill(); x.restore(); } x.fillStyle = LAC; x.fillRect(262, 0, 12, h); x.fillRect(500, 0, 12, h); eskit(c, x, 55, 0.16); return c;
  },
  kitabe() { // kapı üstü yazıt kuşağının yeri: fotoğrafta okunamadığı için yazısız, dilimli şemse bezeme
    const w = 1024, h = 256, [c, x] = tuval(w, h); x.fillStyle = "#26356f"; x.fillRect(0, 0, w, h); dalliZemin(x, w, h, 60, 57, { dal: "#3f86a0", yaprak: ["#3f86a0", "#c9b88a", "#d8d3c0"], cicek: ["#d9d2bb", "#c0a05a", "#26356f"], kalin: 4 }); x.strokeStyle = "#4fa5b2"; x.lineWidth = 16; x.strokeRect(14, 14, w - 28, h - 28); x.strokeStyle = SARI; x.lineWidth = 5; x.strokeRect(32, 32, w - 64, h - 64); return c;
  },
  petek() { const n = 512, [c, x] = tuval(n), a = n / 6, d = n / 7; x.fillStyle = "#d9d6cd"; x.fillRect(0, 0, n, n); x.globalCompositeOperation = "destination-out"; for (let j = -1; j < 8; j++) for (let i = -1; i < 7; i++) { x.beginPath(); for (let k = 0; k < 6; k++) x.lineTo((i + (j & 1) * 0.5 + 0.25) * a + 35 * Math.cos(k * 1.0472 + 0.5236), (j + 0.5) * d + 35 * Math.sin(k * 1.0472 + 0.5236)); x.fill(); } return c; },
  ahsap() { // geçme yıldızlı kapı kanadı
    const w = 512, h = 1024, [c, x] = tuval(w, h); x.fillStyle = "#7a4a25"; x.fillRect(0, 0, w, h); const yl = (X, Y, R) => { for (const [k, f, l] of [[1, "#4a2a12", 12], [0.96, "#a86d38", 6]]) { x.strokeStyle = f; x.lineWidth = l; for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; x.beginPath(); x.moveTo(X + Math.cos(a) * R * 0.36 * k, Y + Math.sin(a) * R * 0.36 * k); x.lineTo(X + Math.cos(a + 0.52) * R * k, Y + Math.sin(a + 0.52) * R * k); x.lineTo(X + Math.cos(a + 1.05) * R * 0.36 * k, Y + Math.sin(a + 1.05) * R * 0.36 * k); x.stroke(); } } gul(x, X, Y, R * 0.3, ["#b98046", "#8a5528", "#5a3416"]); };
    x.save(); x.beginPath(); x.rect(46, 250, w - 92, 520); x.clip(); for (const [X, Y] of [[256, 510], [46, 250], [466, 250], [46, 770], [466, 770]]) yl(X, Y, 190); x.restore(); for (const [y, k] of [[46, 170], [806, 170]]) { x.save(); x.beginPath(); x.rect(46, y, w - 92, k); x.clip(); dalliZemin(x, w, h, 58, 59, { dal: "#4a2a12", yaprak: ["#a86d38", "#b98046"], cicek: ["#b98046", "#a86d38", "#4a2a12"], kalin: 6 }); x.restore(); }
    x.strokeStyle = "#3f2410"; x.lineWidth = 9; for (const [y, k] of [[46, 170], [250, 520], [806, 170]]) x.strokeRect(46, y, w - 92, k); x.strokeStyle = "#b07a42"; x.lineWidth = 4; for (const [y, k] of [[46, 170], [250, 520], [806, 170]]) x.strokeRect(38, y - 8, w - 76, k + 16); eskit(c, x, 61, 0.2); return c;
  }
};
let onbellek = null; unutulacak(() => (onbellek = null));
export function ytMalzeme() {
  if (onbellek) return onbellek; const D = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.85, ...o }), sir = (o) => D({ roughness: 0.3, envMapIntensity: 0.8, ...o }), t = (ad, ...a) => doku(CIZ[ad](...a)), mr = doku(blok(47, ["#d9d1c2", "#cfc7b8", "#e2dacb", "#d4cabb", "#c6bfb2", "#ddd0bd"], { damar: 5, derz: "#aaa294", yas: 0.2 }));
  return (onbellek = {
    ytCini: sir({ map: t("cini") }), ytCiniE: sir({ map: t("cini", true), roughness: 0.4 }), ytBord: sir({ map: t("bord") }), ytLunetY: sir({ map: doku(CIZ.lunet(true), { tekrar: false }) }), ytLunet: sir({ map: doku(CIZ.lunet(false), { tekrar: false }) }), ytMermer: isle(D({ map: mr, roughness: 0.62 }), "mermer", { uv: [4, 4], guc: 0.4, kabart: 0.6, doy: 0.4 }),
    ytSiva: isle(D({ map: doku(blok(49, ["#ffffff"], { derz: "#ffffff", yas: 0.12, n: 512 })), roughness: 0.9 }), "siva", { uv: [4, 4], guc: 0.35, kabart: 0.5, doy: 0.1 }), ytDal: sir({ map: t("dal"), roughness: 0.42 }), ytDalA: sir({ map: t("dalA"), roughness: 0.55 }), ytDalK: sir({ map: t("dalK"), roughness: 0.42 }), ytKitabe: sir({ map: t("kitabe"), roughness: 0.42 }), ytAltin: D({ color: "#b9924a", roughness: 0.45, metalness: 0.15 }), ytPetek: D({ map: t("petek"), alphaTest: 0.5 }), ytKapi: D({ map: t("ahsap"), roughness: 0.5 }), ytYol: isle(D({ map: doku(blok(48, ["#b9b2a6", "#aaa398", "#c4bdb0", "#a19b92"], { sira: 6, w0: 0.5, w1: 0.9, derz: "#6f6a62" })), roughness: 0.95 }), "tas", { uv: [4, 4], guc: 0.4, kabart: 0.7, doy: 0.3 }), ...camiMalzeme(), ...ytIcMalzeme()
  });
}

/* ================= Ölçüler ================= */
export const TH = (113.5 * Math.PI) / 180, RD = 10.5, AP = RD * Math.cos(Math.PI / 8), IR = 8.06, IAP = IR * Math.cos(Math.PI / 8), KAT = 1.12;
const NIS = 1.4, NW = 1.42, NY = 5.68, NH = 1.76, CIK = 0.62; // taçkapı nişi: derinlik, yarım en, kemer üzengisi, kemer yüksekliği, taçkapı çıkması

export function yesilTurbe(S) {
  const d = [Math.cos(TH), Math.sin(TH)], e = [d[1], -d[0]], P = (a, b) => [e[0] * a + d[0] * b, e[1] * a + d[1] * b], ab = (x, y) => [x * e[0] + y * e[1], x * d[0] + y * d[1]], g = S.ham(0, 0) + 0.15, y0 = g + KAT, SOK = 2.05, OB = 21.3;
  const sek = (r) => Array.from({ length: 8 }, (_, k) => { const t = TH + (k - 0.5) * (Math.PI / 4); return [r * Math.cos(t), r * Math.sin(t)]; }), gv = sek(RD), CM = CAMI(S), engeller = [];
  // Zemin: türbe bahçesi düz bir setin üstünde, önünde istinat duvarı ve merdiven; caminin çevresi ayrıca düz
  const yer = (x, y, h) => { const [a, b] = ab(x, y), r = Math.hypot(a, b * (b < 0 ? 1 : 0.8)); let v = g + (h - g) * yum(18, 34, r); const w = 0.12 + Math.max(0, Math.abs(a) - 19) * 1.1, on = yum(OB - w, OB + w, b); if (on > 0) v += (Math.min(h, g - SOK) - v) * on; const c = CM.uzak(x, y); return CM.g + (v - CM.g) * yum(2, 13, c); };
  const ic8 = ofset(ccw(sek(IR)), -0.42), kapiY = (a, b) => Math.abs(a) < 0.55 && b > IAP - 0.7 && b < AP + CIK + 0.3;
  const serbest = (x, y) => { const [a, b] = ab(x, y); if (Math.hypot(a, b) > RD + 0.6 && !(b > 0 && b < AP + CIK + 0.3 && Math.abs(a) < 3)) return undefined; if (kapiY(a, b)) return true; if (icinde(ic8, x, y)) return !engeller.some(([p, q, r, s]) => a > p - 0.2 && a < q + 0.2 && b > r - 0.2 && b < s + 0.2) && !(b < -IAP + 0.9 && Math.abs(a) < 2); return icinde(gv, x, y) || (Math.abs(a) < 2.9 && b > 0 && b < AP + CIK) ? false : undefined; };
  const W = (a, b, h) => [...P(a, b), g + h], I = (a, b, h) => [...P(a, b), y0 + h], halka = (r0, n = 28, a0 = 0, a1 = 6.2832) => Array.from({ length: n }, (_, i) => { const t = a0 + ((a1 - a0) * i) / n; return [r0 * Math.cos(t), r0 * Math.sin(t)]; });
  const o = {
    merkez: [0, 0], yari: 11, on: d, yer, serbest, icKat: y0, P: y0, T: P, engeller, tepe: 21, icMerkez: [0, 0], yama: { m: P(0, 4), y: 34 }, vakit: "ogle",
    sil: (b) => /Yeşil (Türbe|Cami)/.test(b.ad || "") || (b.tur === "turbe" && Math.hypot(...b.m) < 6) || uz(b.m, CM.sadirvan) < 4,
    dolu: [gv, ccw([P(-2.9, 9), P(2.9, 9), P(2.9, AP + CIK), P(-2.9, AP + CIK)]), ...CM.dolu, ccw([P(-19, OB), P(-2.7, OB), P(-2.7, OB + 0.6), P(-19, OB + 0.6)]), ccw([P(2.7, OB), P(19, OB), P(19, OB + 0.6), P(2.7, OB + 0.6)])],
    alan: [["cim", ccw(halka(17.5))], ["andezitZ", ccw([P(-2.6, 12), P(2.6, 12), P(3.4, OB), P(-3.4, OB)])], ["andezitZ", ccw([P(-20, OB), P(20, OB), P(24, OB + 13), P(-24, OB + 13)])], ...CM.alan],
    agac: [["servi", ...P(-9.6, 17.2), 1.25], ["servi", ...P(11.5, 15.4), 1.3], ["servi", ...P(16.5, 13), 0.95], ["servi", ...P(-13.5, 12), 1.05], ["servi", ...P(-16, 3), 0.9], ["cam", ...P(-13, -11), 0.95], ["servi", ...P(14.5, -9), 1.05], ["cinar", ...P(17, 5), 0.9], ["cam", ...P(4, -17.5), 0.9], ["servi", ...P(-6, -17), 1], ["cinar", ...P(-17, 18), 0.85], ...CM.agac],
    bakis: { u: [Math.cos(TH + 0.16), Math.sin(TH + 0.16)], e: 0.17, d: 45 }, yuru: [...P(0.5, 24.8), ...P(0, 9)], icMalzeme: ytMalzeme, icCanli: (K, sahne) => ytCanli(o, S, K, sahne),
    cicek: { p: ccw([P(3.2, 12.6), P(12, 10.6), P(12.8, 12), P(3.4, 14)]), n: 420, renk: ["#e7a9b0", "#d9687c", "#f1ded8", "#c8304a"] }
  };
  o.ziyaret = () => [
    { yol: [W(4, 38, 2.6), W(1.6, 30, 0.5)], bak: W(0, 9, 7.5), ad: "Yeşil Türbe", yazi: "Türbe, Yeşil Cami'nin karşısındaki tepededir. Çelebi Sultan Mehmed için 1421'de tamamlandı. Mimarı, camiyi de yapan Hacı İvaz Paşa'dır." },
    { yol: [W(0.8, 26, -0.2), W(0.6, 21.5, 1.7), W(3.4, 17.5, 1.75), W(9.5, 15.2, 1.7)], bak: W(5.5, 7, 5.2), ad: "Firuze duvarlar", yazi: "Sekizgen gövdeyi firuze çiniler kaplar, köşeleri ve kemerleri mermer çerçeve dolaşır. Çinilerin çoğu onarımlarda yenilendi. Kalabilen eskiler kapının solundaki yüzde toplandı." },
    { yol: [W(5, 16.4, 1.7), W(0.2, 14.6, 2.7)], bak: W(0, 9, 5.4), ad: "Taçkapı", yazi: "Kapının üstünü dilimli bir yarım kubbe örter. Lâcivert, beyaz ve sarı çinilerle süslüdür. İki yanda mermer oturma yerleri ve küçük nişler vardır." },
    { yol: [W(0, 11.4, 2.75), I(0, 8.4, 1.68), I(0.2, 6.2, 1.7)], bak: I(0, -7, 2.2), ad: "Huzura giriş", yazi: "Oyma ahşap kapıdan tek kubbeli sekizgen odaya girilir. Burada dokuz sanduka vardır. Kabirler, bu odanın altındaki tonozlu mezar odasındadır." },
    { yol: [I(-2.2, 5.9, 1.72), I(-3.6, 4.5, 1.78)], bak: I(0.4, 0.2, 1.05), ad: "Çelebi Sultan Mehmed", yazi: "Ortadaki yüksek sanduka Çelebi Sultan Mehmed'indir. Üstü baştan başa çinidir. Altın renkli kabartma yazı onu anan kitabedir. Burada ayakta, sessizce Fâtiha okunur." },
    { yol: [I(-5.4, 2.6, 1.7), I(-5.6, -1.6, 1.7), I(-4.1, -4.1, 1.7)], bak: I(0.3, -7.2, 3.1), ad: "Çini mihrap", yazi: "Kıble duvarındaki mihrap, büyük bir çini çerçevenin içindedir. Nişindeki çinide gül, karanfil ve sümbül dolu bir bahçe işlenmiştir." },
    { yol: [I(-2.4, -5.3, 1.7), I(1.5, -5.4, 1.75)], bak: I(4.6, -0.6, 0.7), ad: "Kızları ve dadısı", yazi: "Doğu yanında kızları Selçuk, Sitti, Hafsa ve Ayşe Hatunlarla dadısı Dâye Hatun'un sandukaları sıralanır. Siyah sandukalar oğulları Mustafa, Mahmud ve Yusuf'undur." },
    { yol: [I(-2.6, -5.2, 1.65), I(-4.6, -3, 1.6)], bak: I(0.6, 1.2, 12.5), ad: "Kubbe", yazi: "Duvarların alt kısmı 2,94 metreye kadar altıgen firuze çiniyle kaplıdır. Sekizgenden kubbeye Türk üçgenleriyle geçilir. Avize ve renkli camlar sonradan eklenmiştir." },
    { yol: [I(-5.4, 1, 1.7), I(-2.4, 5.6, 1.7), I(0, 7.4, 1.7), W(0, 11.6, 2.8), W(-1, 17, 1.7), W(-6, 22, 1.2), W(-8.4, 24.8, 0.75)], bak: CM.bak, ad: "Yeşil Cami", yazi: "Karşıdaki caminin kitabesinde Aralık 1419 tarihi vardır. Planı ters T biçimindedir; ön yüzü Marmara Adası mermeriyle kaplıdır. Minareler 1855 depreminden sonra yenilendi. Sürükleyerek çevreyi inceleyebilirsiniz." }
  ];
  o.insan = () => [[-4.6, 3.4, 0, 0.4, "dua", "amca"], [-5.2, 0.4, 0, 0, "bagli", "genc"], [2.4, 5.4, 0.4, 0.5, "dua", "hanim"]].map(([a, b, p, q, dr, k]) => [...P(a, b), y0, P(p, q), dr, k, 1]);
  o.yap = () => { govdeYap(); tackapiYap(); ustYap(); bahceYap(); yesilCami(S, CM); ytIc(S, o); };

  /* ================= Gövde: çini yüzler, mermer çerçeve ================= */
  function govdeYap() {
    const M = "ytMermer", HC = 12.35;
    for (const [y, h, c] of [[-1.2, 1.55, 0.42], [0.35, 0.4, 0.3], [0.75, 0.3, 0.2]]) S.silme(M, gv, g + y, h, c);
    for (let k = 0; k < 8; k++) {
      const F = yuz(S, gv[k], gv[(k + 1) % 8], g), h2 = F.l / 2, cn = k === 7 ? "ytCiniE" : "ytCini", PW = 2.72, PY = 7, ka = kemerN(1.72, 2.15, PY), kb = kemerN(2.62, 1.95, 8.15), p1 = [[-PW, 1.2], [PW, 1.2], [PW, PY], ...ka.slice().reverse(), [-PW, PY]], ust = 11.55, UW = h2 - 0.55, p2 = [[-UW, ust], [-UW, 8.15], ...kb, [UW, 8.15], [UW, ust]], ek = 0.045;
      // Mermer çerçeve: köşeler, su basmanı, kemer ve saçak altı
      const dis = dortN(-h2 - ek, h2 + ek, 0.9, HC - 0.3);
      if (k) F.sek(M, sekilN(dis, [p1, p2.slice().reverse()]), 0, 0.11); else F.sek(M, sekilN([[-h2 - ek, 0.9], [-2.6, 0.9], [-2.6, 8.4], ...kemerN(2.62, 1.95, 8.15).filter(([, y]) => y > 8.4), [2.6, 8.4], [2.6, 0.9], [h2 + ek, 0.9], [h2 + ek, HC - 0.3], [-h2 - ek, HC - 0.3]], [p2.slice().reverse()]), 0, 0.11);
      for (const s of [-1, 1]) { F.kutu(M, s * (h2 - 0.2), 0.9, 0.09, 0.4, HC - 1.2, 0.14, renk("#f6efe2")); F.kutu(M, s * (h2 - 0.62), 0.9, 0.11, 0.07, 10.7, 0.07, renk("#efe6d6")); }
      F.yuzey(cn, sekilN(p2.slice().reverse()), 0.02, 1 / 1.72, renk("#e6f4ff")); F.serit("ytBord", p2.slice().reverse(), 0.17, 0.05);
      if (!k) continue;
      // Alt pano: pencere, alınlık, küçük pano ve petekli üst pencere
      const pw = 0.6, uy = 7.3, uk = kemerN(0.48, 0.62, uy + 1.05); F.sek(cn, sekilN(p1, [dortN(-pw, pw, 2.1, 4.02), [[-0.48, uy], [0.48, uy], ...uk.slice().reverse()]]), -0.34, 0.36, B, 1 / 1.72); F.serit("ytBord", p1, 0.17, 0.05);
      F.sek(M, sekilN(dortN(-0.95, 0.95, 1.72, 4.42), [dortN(-pw, pw, 2.1, 4.02)]), 0, 0.09, renk("#fff7ea")); F.sek(M, sekilN(dortN(-0.78, 0.78, 1.94, 4.2), [dortN(-pw, pw, 2.1, 4.02)]), 0.08, 0.05, renk("#efe6d6")); F.kutu(M, 0, 1.62, 0.1, 2.04, 0.1, 0.2);
      for (let i = 0; i < 7; i++) F.kutu("demir", -0.6 + ((i + 0.5) * 1.2) / 7, 2.1, -0.06, 0.028, 1.92, 0.028, renk("#23221f")); for (let i = 0; i < 11; i++) { F.kutu("demir", 0, 2.18 + i * 0.176, -0.06, 1.2, 0.026, 0.026, renk("#23221f")); for (let j = 0; j < 7; j++) if ((i + j) % 1 === 0) F.kutu("demir", -0.6 + ((j + 0.5) * 1.2) / 7, 2.165 + i * 0.176, -0.055, 0.055, 0.055, 0.05, renk("#2c2a26")); } F.dik("isikCam", -pw, pw, 2.1, 4.02, -0.3);
      const lk = kemerN(1.12, 1.42, 4.62); F.pano(k === 2 ? "ytLunetY" : "ytLunet", sekilN([[-1.12, 4.52], [1.12, 4.52], ...lk.slice().reverse()]), 0.035); F.serit("ytBord", [[-1.12, 4.52], [1.12, 4.52], ...lk.slice().reverse()], -0.15, 0.045); F.serit("ytBord", dortN(-0.95, 0.95, 1.72, 4.42), -0.12, 0.045);
      F.pano("ytKitabe", sekilN(dortN(-0.5, 0.5, 6.5, 6.98)), 0.035); F.serit("ytBord", dortN(-0.5, 0.5, 6.5, 6.98), -0.07, 0.04); const up = [[-0.48, uy], [0.48, uy], ...uk.slice().reverse()]; F.serit("ytBord", up, -0.13, 0.045); F.yuzey("ytPetek", sekilN(up), -0.1, 1.5); F.yuzey("duz", sekilN(up), -0.22, 1, renk("#20272b"));
    }
    // Saçak
    for (const [y, h, c, r] of [[HC - 0.32, 0.16, 0.18, B], [HC - 0.16, 0.16, 0.32, B], [HC, 0.2, 0.46, renk("#efe7da")]]) S.silme(M, gv, g + y, h, c, r); S.silme("kursun", gv, g + HC + 0.2, 0.1, 0.52); const di = sek(RD + 0.6), ii = sek(RD - 0.7); for (let i = 0; i < 8; i++) { const j = (i + 1) % 8; S.b("kursun").dort([...di[i], g + HC + 0.3], [...di[j], g + HC + 0.3], [...ii[j], g + HC + 0.62], [...ii[i], g + HC + 0.62], [0, 0, 3, 0, 3, 0.4, 0, 0.4]); }
  }

  /* ================= Taçkapı ================= */
  function tackapiYap() {
    const F = yuz(S, gv[0], gv[1], g), M = "ytMermer", HT = 8.45, Z = CIK, nisO = [[-NW, KAT], [NW, KAT], ...kemerN(NW, NH, NY).reverse()], su = renk("#b9cfc5"), kz = Z - NIS;
    F.sek(M, sekilN(dortN(-2.85, 2.85, -0.6, HT), [dortN(-2.42, 2.42, 0.95, HT - 0.42)]), 0, Z, B); F.sek(M, sekilN(dortN(-2.62, 2.62, 0.9, HT - 0.18), [dortN(-2.42, 2.42, 0.95, HT - 0.42)]), Z, 0.07, renk("#efe6d8")); F.sek("ytSiva", sekilN(dortN(-2.44, 2.44, 0.9, HT - 0.4), [nisO]), 0.05, Z - 0.1, su, 0.25);
    for (const [y, h, c] of [[HT, 0.12, 0.1], [HT + 0.12, 0.12, 0.2]]) F.kutu(M, 0, y, (Z + c) / 2, 5.7 + 2 * c, h, Z + c); F.kutu("kursun", 0, HT + 0.24, Z / 2, 6.1, 0.05, Z + 0.24);
    { const a = kemerN(2.62, 1.75, HT + 0.05).filter(([, y]) => y > HT + 0.2), b = kemerN(1.35, 0.62, HT + 0.28); F.sek(M, sekilN([...a.slice().reverse(), [-2.5, HT + 0.2], [2.5, HT + 0.2]].reverse(), []), 0, 0.2, renk("#f5eee2")); F.yuzey("ytCini", sekilN(b), 0.215, 1 / 1.72); F.serit("ytBord", b, 0.13, 0.225, { kapali: false }); F.serit("ytBord", a, 0.15, 0.06, { kapali: false }); }
    // Niş yanları: üç kuşaklı çini kenar, altta mermer oturma yeri, ortada mukarnaslı küçük niş
    const N = (x, h, z) => F.V(x, h, z), alt = KAT, ust = 4.2; for (const s of [-1, 1]) {
      const X = s * NW, V = (z, h, u = 0) => N(X - s * u, h, z), yan = (ad, z0, z1, h0, h1, uv, r = B, u = 0) => S.b(ad).dort(V(z0, h0, u), V(z1, h0, u), V(z1, h1, u), V(z0, h1, u), [uv[0], uv[1], uv[2], uv[1], uv[2], uv[3], uv[0], uv[3]], r);
      yan("ytDal", Z - 0.04, kz, alt, ust + 0.02, [0, 0, 1.4, 3.1]); yan("ytDalK", Z - 0.05, Z - 0.42, alt, ust, [0, 0, 1, 3.4], B, 0.015); yan("ytBord", Z - 0.42, kz, 3.9, 4.12, [0, 0, 1.2, 1], B, 0.02);
      S.b(M).geo(new THREE.BoxGeometry(0.42, 0.5, NIS - 0.1), F.mat(s * (NW - 0.21), alt + 0.25, Z - NIS / 2), renk("#efe8da"), 0.25); S.b(M).geo(new THREE.BoxGeometry(0.46, 0.08, NIS - 0.06), F.mat(s * (NW - 0.22), alt + 0.54, Z - NIS / 2), renk("#f7f1e6"), 0.25);
      const za = Z - 0.55, zb = kz + 0.18, zo = (za + zb) / 2; yan("ytKitabe", za, zb, alt + 0.75, 2.5, [0, 0, 0.6, 1], renk("#7f8fa6"), 0.018); for (let i = 0; i < 4; i++) { const w = (za - zb) * (1 - i * 0.24), h = 2.5 + i * 0.28; for (let j = 0; j < 4 - i; j++) { const z = zo - w / 2 + ((j + 0.5) * w) / (4 - i); S.b("ytAltin").geo(new THREE.BoxGeometry(0.06 + i * 0.03, 0.22, (w / (4 - i)) * 0.62), F.mat(s * (NW - 0.02), h + 0.12, z), B); } yan("ytBord", zo + w / 2 + 0.03, zo - w / 2 - 0.03, h - 0.03, h + 0.02, [0, 0, 1, 0.2], B, 0.05); }
    }
    // Arka yüz: basık kemerli kapı, mermer kemer taşları, bezeme kuşakları
    const KW = 0.76, kk = kemerN(KW, 0.42, 3.0), kd = kemerN(1.16, 0.62, 3.12), kapi = [[-KW, alt], [KW, alt], ...kk.slice().reverse()];
    F.sek("ytDal", sekilN(dortN(-NW, NW, alt, ust + 0.02), [kapi]), kz - 0.3, 0.3, B, 1); F.sek(M, sekilN([[-1.16, alt], [1.16, alt], ...kd.slice().reverse()], [kapi]), kz - 0.02, 0.07, renk("#f1e2d6")); for (const s of [-1, 0, 1]) for (let i = 0; i < 4; i++) { const x = s * 0.72, y = (s ? 3.32 : 3.5) + i * 0.055; F.kutu(M, x, y, kz + 0.055, 0.13 - (i % 2) * 0.04, 0.05, 0.015, renk("#9b8c82")); }
    F.pano("ytKitabe", sekilN(dortN(-1.18, 1.18, 3.82, 4.14)), kz + 0.03); F.serit("ytBord", kd, -0.1, kz + 0.055, { kapali: false });
    // Mukarnas sırası: üç yanda altın yüzlü küçük hücreler
    const hucre = (x, z, yon, h) => { S.b("ytAltin").geo(new THREE.BoxGeometry(yon ? 0.05 : 0.075, 0.17, yon ? 0.075 : 0.05), F.mat(x, h, z), renk("#cdbf9f")); };
    for (let q = 0; q < 2; q++) { const h = ust + 0.12 + q * 0.17, u = 0.03 + q * 0.07; for (let i = 0; i < 22; i++) hucre(-NW + ((i + 0.5 + (q % 2) * 0.5) * 2 * NW) / 22.5, kz + u, 0, h); for (const s of [-1, 1]) for (let i = 0; i < 11; i++) hucre(s * (NW - u), kz + ((i + 0.5) * NIS) / 11 - 0.03, 1, h); F.dik("ytBord", -NW, NW, h - 0.1, h - 0.07, kz + u + 0.03, [0, 0, 5, 0.2]); }
    // Dikdörtgenden yarım kubbeye geçiş (üçgenler) ve on iki dilimli yarım kubbe
    const T0 = ust + 0.38, KN = 12, bolum = 6, elips = (t, q = 1, der = 0) => { const c = Math.cos(t), s = Math.sin(t); return [NW * c * q * (1 + der), Z - 0.06 - (NIS - 0.12) * s * q * (1 + der)]; }, kare = (t) => { const c = Math.cos(t), s = Math.sin(t), k = 1 / Math.max(Math.abs(c), s); return [NW * 0.985 * c * k, Z - 0.06 - (NIS - 0.12) * s * k]; };
    for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI, b = ((i + 1) / 24) * Math.PI, m = (a + b) / 2, p = kare(a), q = kare(b), u = elips(a), v = elips(b), w = kare(m), y = (z, h) => N(z[0], h, z[1]); const mid = [(w[0] + elips(m)[0]) / 2 * 0.97, (w[1] + elips(m)[1]) / 2 + 0.03]; for (const [k, l] of [[[p, T0], [q, T0]], [[q, T0], [v, NY]], [[v, NY], [u, NY]], [[u, NY], [p, T0]]]) S.b("ytDalA").dort(y(...k), y(...l), y(mid, (T0 + NY) / 2), y(mid, (T0 + NY) / 2), [i * 0.2, 0, i * 0.2 + 0.2, 0, i * 0.2 + 0.1, 0.3, i * 0.2 + 0.1, 0.3], renk(i % 2 ? "#ffffff" : "#c9d3df")); }
    for (let q = 0; q < 2; q++) for (let i = 0; i < 16; i++) { const h0 = T0 + 0.16 + q * 0.42, h1 = h0 + 0.36, a = ((i + (q ? 0.5 : 0) + 0.12) / 16.5) * Math.PI, b = a + (Math.PI / 16.5) * 0.76, o = 0.93 - q * 0.02, ka = (t) => { const p = kare(t), e = elips(t), w = (h0 - T0) / (NY - T0); return [(p[0] + (e[0] - p[0]) * w) * o, p[1] + (e[1] - p[1]) * w + 0.05 + q * 0.02]; }, A = ka(a), Bq = ka(b), m = [(A[0] + Bq[0]) / 2, (A[1] + Bq[1]) / 2], hh = h0 + 0.2, L = [[A, h0], [A, hh], [m, h1], [Bq, hh], [Bq, h0]].map(([p, h]) => N(p[0], h, p[1])); for (let j = 1; j < 5; j++) cubuk(S, "ytAltin", L[j - 1], L[j], 0.022, renk("#cdbf9f"), 4); S.b("ytDal").dort(L[0], L[4], L[3], L[1], [0, 0, 0.2, 0, 0.2, 0.25, 0, 0.25], renk("#b8c4dd")); }
    const prof = (v) => { const s = 1 - v, z = NH * (0.66 * Math.sqrt(Math.max(0, 1 - s ** 2.6)) + 0.34 * (1 - s)); return [s, NY + z]; }, nk = (t, v) => { const f = ((t / Math.PI) * KN) % 1, der = 0.13 * Math.sin(Math.PI * f) * (1 - v) ** 0.6, [q, h] = prof(1 - Math.cos(v * Math.PI / 2)), p = elips(t, q, der); return N(p[0], h, p[1]); };
    for (let i = 0; i < KN * bolum; i++) for (let j = 0; j < 14; j++) { const a = (i / (KN * bolum)) * Math.PI, b = ((i + 1) / (KN * bolum)) * Math.PI, v0 = j / 14, v1 = (j + 1) / 14, son = (i + 1) % bolum === 0 ? 1e-6 : 0; S.b("ytDalA").dort(nk(a, v0), nk(b - son, v0), nk(b - son, v1), nk(a, v1), [(i % bolum) / bolum * 0.45, v0 * 1.8, ((i % bolum) + 1) / bolum * 0.45, v0 * 1.8, ((i % bolum) + 1) / bolum * 0.45, v1 * 1.8, (i % bolum) / bolum * 0.45, v1 * 1.8]); }
    for (let i = 1; i < KN; i++) { let o0 = null; for (let j = 0; j <= 14; j++) { const [q, h] = prof(1 - Math.cos((j / 14) * Math.PI / 2)), p = elips((i / KN) * Math.PI, q * 0.985), c = N(p[0], h, p[1]); if (o0) cubuk(S, "ytDalA", o0, c, 0.024 * (1 - j / 20), renk("#f3e6c8"), 5); o0 = c; } }
    // Kapı geçidi, açık duran oyma ahşap kanatlar
    const b1 = AP + kz - 0.3, bi = IAP - 0.05; for (const s of [-1, 1]) S.b("icMermer").dort([...P(s * 0.86, b1), g + alt], [...P(s * 0.86, bi), g + alt], [...P(s * 0.86, bi), g + 3.7], [...P(s * 0.86, b1), g + 3.7], [0, 0, 0.3, 0, 0.3, 0.7, 0, 0.7], renk("#efe8da")); S.b("icMermer").dort([...P(-0.86, b1), g + 3.7], [...P(0.86, b1), g + 3.7], [...P(0.86, bi), g + 3.7], [...P(-0.86, bi), g + 3.7], [0, 0, 1, 0, 1, 1, 0, 1], renk("#e2dacb"));
    for (const s of [-1, 1]) { const c0 = P(s * 0.8, b1 - 0.05), c1 = P(s * 0.62, b1 - 0.78); S.b("ytKapi").dort([...c0, g + alt + 0.03], [...c1, g + alt + 0.03], [...c1, g + 3.3], [...c0, g + 3.3], [0, 0, 1, 0, 1, 1, 0, 1]); }
    S.kutu("icMermer", P(0, (b1 + bi) / 2 + 0.6), e, g + KAT - 0.12, 2.6, b1 - bi + 2.6, 0.125, renk("#ddd5c6"));
  }

  /* ================= Kasnak ve kubbe ================= */
  function ustYap() {
    const y1 = g + 12.9, HK = 3.75, R2 = RD - 0.62, k8 = sek(R2), su = renk("#c6dcd6"); k8.forEach((a, k) => { const F = yuz(S, a, k8[(k + 1) % 8], y1), uk = kemerN(0.42, 0.55, 0.95), up = [[-0.42, 0.22], [0.42, 0.22], ...uk.slice().reverse()]; F.sek("ytSiva", sekilN(dortN(-F.l / 2, F.l / 2, -0.35, HK), [up]), -0.35, 0.35, su); F.yuzey("ytPetek", sekilN(up), -0.09, 1.6); F.yuzey("duz", sekilN(up), -0.2, 1, renk("#20272b")); F.serit("ytSiva", up, -0.08, 0.03, { r: renk("#a9c9c4") }); });
    for (const [y, h, c, r] of [[HK - 0.2, 0.16, 0.14, "#8d877c"], [HK - 0.04, 0.16, 0.3, "#7f7a70"]]) S.silme("ytMermer", k8, y1 + y, h, c, renk(r)); S.silme("kursun", k8, y1 + HK + 0.12, 0.08, 0.38, renk("#8a8d90")); const ds = sek(R2 + 0.4), ii = cokgenP([0, 0], 8.75, 40, TH), y2 = y1 + HK + 0.2; for (let i = 0; i < 40; i++) { const t = (i / 40) * 8, a = Math.floor(t + 0.5) % 8, f = t + 0.5 - Math.floor(t + 0.5), nk = (q) => { const T = q / 5 + 0.5, k = Math.floor(T), z = T - k, p = ds[k % 8], w = ds[(k + 1) % 8]; return [p[0] + (w[0] - p[0]) * z, p[1] + (w[1] - p[1]) * z]; }, p = nk(i), q = nk(i + 1); void a; void f; S.b("kursun").dort([...p, y2], [...q, y2], [...ii[(i + 1) % 40], y2 + 0.5], [...ii[i], y2 + 0.5], [i * 0.5, 0, i * 0.5 + 0.5, 0, i * 0.5 + 0.5, 0.4, i * 0.5, 0.4]); }
    const y3 = y2 + 0.45, q = 8.7, H = 5.7; S.kubbe([0, 0], y3, q, H, 72); for (let i = 0; i < 36; i++) { const a = (i / 36) * 6.2832; let e0 = null; for (let j = 0; j <= 9; j++) { const t = (j / 9) * 1.5, z = [Math.cos(a) * q * Math.cos(t), Math.sin(a) * q * Math.cos(t), y3 + H * Math.sin(t)]; if (e0) cubuk(S, "kursun", e0, z, 0.035, renk("#c9ced2"), 4); e0 = z; } } S.alem([0, 0], y3 + H - 0.05, 0.85);
  }

  /* ================= Bahçe ================= */
  function bahceYap() {
    const T = "ytYol", kb = renk("#cfc8bb"), b0 = AP + CIK; // kapı önü sahanlığı ve basamaklar
    S.kutu(T, P(0, b0 + 0.95), e, g - 1, 10.6, 2, 1 + KAT - 0.34, kb); S.kutu("ytMermer", P(0, b0 + 0.9), e, g + KAT - 0.34, 10.9, 2.15, 0.12); S.kutu("ytMermer", P(0, b0 + 0.35), e, g + KAT - 0.22, 5.2, 0.9, 0.2); for (let i = 0; i < 5; i++) S.kutu("ytMermer", P(0, b0 + 2 + i * 0.36), e, g - 0.6, 4.6 + i * 0.12, 0.42, 0.6 + (KAT - 0.36) * (1 - (i + 0.6) / 5.2), renk("#e2dacd")); for (const s of [-1, 1]) S.kutu(T, P(s * 3.9, b0 + 2.4), e, g - 0.8, 2.6, 1, 0.8 + KAT - 0.3, kb);
    // İstinat duvarı, sokak merdiveni ve yeşil kafesli kapılar
    const HB = 0.85; for (const s of [-1, 1]) { S.kutu(T, P(s * 11.1, OB + 0.3), e, g - SOK - 1.4, 16.8, 0.6, SOK + 1.4 + HB, kb); S.kutu("ytMermer", P(s * 11.1, OB + 0.3), e, g + HB, 16.95, 0.78, 0.12, renk("#cfc9bd")); S.kutu(T, P(s * 3, OB + 2.6), e, g - SOK - 1, 0.55, 5.2, SOK + 1 + 0.35, kb); S.kutu("ytMermer", P(s * 3, OB + 2.6), e, g + 0.35, 0.7, 5.3, 0.1, renk("#cfc9bd")); S.kutu(T, P(s * 3, OB + 0.3), e, g - 0.3, 0.8, 0.8, 2.3, kb); S.kutu("ytMermer", P(s * 3, OB + 0.3), e, g + 2, 0.95, 0.95, 0.14);
      const A = P(s * 2.6, OB + 0.1), Z = P(s * 2.5, OB - 2.4), L = uz(A, Z), u = [(Z[0] - A[0]) / L, (Z[1] - A[1]) / L], ys = renk("#2f6e4c"); for (const h of [0.1, 1.75]) S.kutu("duz", [(A[0] + Z[0]) / 2, (A[1] + Z[1]) / 2], u, g + h, L, 0.06, 0.08, ys, 1); for (let i = 0; i <= 12; i++) S.kutu("duz", [A[0] + (u[0] * L * i) / 12, A[1] + (u[1] * L * i) / 12], u, g + 0.1, 0.035, 0.035, 1.7, ys, 1); for (let i = 1; i < 8; i++) S.kutu("duz", [(A[0] + Z[0]) / 2, (A[1] + Z[1]) / 2], u, g + 0.1 + i * 0.21, L, 0.03, 0.03, ys, 1); }
    for (let i = 0; i < 13; i++) S.kutu(T, P(0, OB + 0.35 + i * 0.36), e, g - SOK - 0.8, 5.5, 0.4, 0.8 + SOK * (1 - (i + 1) / 13.5), renk(i % 2 ? "#d6d1c8" : "#e6e1d8")); S.kutu(T, P(0, OB - 0.35), e, g - 0.5, 5.4, 1.1, 0.54, renk("#d6d1c8"));
    // Türbe çevresindeki eski mezar taşları, alçak demir parmaklık
    const r = rasgele(71); for (const [a, b, u] of [[-12.4, 2.5, 0], [-12.8, -1.6, 0], [-11.6, -6.6, 1], [12.6, 1.4, 0], [12.4, -4.6, 1], [4.2, -13.4, 1], [-3.6, -13.8, 1]]) { const c = P(a, b); lahit(S, c, u ? e : d, S.h(...c), { L: 1.9, W: 0.75, H: 0.22, bas: 1.25 + r() * 0.5, kavuk: false, r: "#cfcac0" }); } { const k = [P(-10.9, 4.4), P(-14.2, 4.4), P(-14.2, -3.6), P(-10.9, -3.6)]; direkHat(S, k, g, 0.75, "#23302c"); }
    // Bilet kulübesi: beyaz ahşap, kiremit çatı
    { const c = P(10.4, 19), h = S.h(...c); S.kutu("lambri", c, e, h - 0.3, 3, 2.2, 2.75, renk("#f2eee4")); S.kutu("isikCam", P(8.88, 19), d, h + 1, 1.3, 0.05, 1); S.kirma({ m: c, u: e, L: 3, W: 2.2 }, h + 2.5, { tasma: 0.5, baca: false }); }
    for (const q of [P(-4.6, 13.4), P(4.8, 19.4), P(-12.5, OB + 3), P(13, OB + 3), P(-20, OB + 16)]) feneri(S, q); S.lambaNok.push([...P(0, b0 - 0.6), g + 4]);
  }
  return o;
}
