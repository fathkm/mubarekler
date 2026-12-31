// ÜFTÂDE HAZRETLERİ TÜRBESİ (Bursa, Pınarbaşı): sıvalı, kırma çatılı dikdörtgen türbe; batısında taş-tuğla örgülü Üftâde Camii, arada taş döşeli avlu
// Dayanak: OpenStreetMap sınırları (türbe 13,6 x 12,5 m, cami, duvar) ile Wikimedia Commons fotoğrafları (Mustafa DUMAN CC BY 3.0, Karakalem CC BY-SA 4.0). Yükseklikler fotoğraftan oranlandı.
// Yerel eksen K(a, b): başlangıç türbenin ortası, a ön cephe boyunca doğuya, b kapının baktığı kuzeye, metre.
import * as THREE from "three";
import { renk, B, uz, ccw, ofset, icinde, cokgenP } from "./yapi.js";
import { doku, rasgele, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { cubuk } from "./hudayi.js";
import { yuz, yum, sekilN, dortN, kemerN, sarma, gul, dalliZemin, cokTorna, eskit } from "./bursa-ortak.js";
import { ufIc, ufIcMalzeme, ufCanli } from "./uftade-ic.js";

export const UA = 6.79, UB = 6.24, KAT = 0.36, DV = 0.6; // yarı en, yarı boy, iç zemin, duvar kalınlığı
export const PW = 1.08, PY = 1, PH = 2.4, KW = 1.36, KH = 3.2; // pencere eni, eşiği, boyu; kapı eni, boyu
const ACI = Math.atan2(4.39, 12.85), H = 6.85;
// Basık kemerli açıklık
export const basikN = (x, w, y, h, k = 0.2) => { const s = w * k, p = [[x - w / 2, y], [x + w / 2, y]]; for (let i = 0; i <= 10; i++) { const t = 1 - i / 5; p.push([x + (t * w) / 2, y + h - s * t * t]); } return p; };
const SIV = renk("#e6dccd"), SILM = renk("#d2c7b6"), YES = renk("#17342e"), KARA = renk("#17191a"), MER = renk("#d9d9d4"), AHS = renk("#7b4426"), ACA = renk("#a8693a");
const T_ = (L) => L.map((c) => renk(c)), YAP = T_(["#1f3d22", "#2a4c2a", "#183219", "#345a31"]), SAK = T_(["#4e7a34", "#608c40", "#3f682b", "#719a4a"]), CIC = T_(["#c8362f", "#d8564a", "#b52a35"]);

const cz = (x, p, r, w, kapa) => { x.strokeStyle = r; x.lineWidth = w; x.beginPath(); p.forEach((q) => x.lineTo(...q)); if (kapa) x.closePath(); x.stroke(); };
const CIZ = {
  parke() { // avlu: 20 x 12 cm gri küp taş, 2 m
    const n = 1024, [c, x] = tuval(n), r = rasgele(301), W = n / 10, h = n / 16; x.fillStyle = "#6f6c67"; x.fillRect(0, 0, n, n); for (let j = 0; j < 16; j++) for (let i = -1; i < 10; i++) { const t = 146 + r() * 34, e = r() * 5; x.fillStyle = `rgb(${t + e},${t + 1},${t - 5 + e * 0.5})`; const X = i * W + (j % 2) * W * 0.5; x.beginPath(); x.roundRect(X + 4, j * h + 4, W - 8, h - 8, 7); x.fill(); if (i === 9 && j % 2) { x.beginPath(); x.roundRect(X + 4 - n, j * h + 4, W - 8, h - 8, 7); x.fill(); } } eskit(c, x, 303, 0.16); return c; },
  bant() { // kırmızı tuğla parke bordür, 1 m
    const n = 256, [c, x] = tuval(n), r = rasgele(305); x.fillStyle = "#6c4238"; x.fillRect(0, 0, n, n); for (let j = 0; j < 10; j++) for (let i = -1; i < 5; i++) { const t = r() * 26; x.fillStyle = `rgb(${150 + t},${84 + t * 0.7},${70 + t * 0.6})`; const X = i * 51.2 + (j % 2) * 25.6; for (const q of [X, X + n]) x.fillRect(q + 1.5, j * 25.6 + 1.5, 48.2, 22.6); } eskit(c, x, 307, 0.12); return c; },
  duvar() { // caminin duvarı: kaba taş, aralarında düzensiz tuğla sıraları, 4 m
    const n = 1024, [c, x] = tuval(n), r = rasgele(311), TS = ["#8a7a68", "#75695c", "#9b8a75", "#655d55", "#a4937c", "#7f6d5e"], TG = ["#a3604c", "#8d4f3e", "#b0705a", "#97584a"]; x.fillStyle = "#a08c7c"; x.fillRect(0, 0, n, n); let y = 0; while (y < n - 8) { const tug = 1 + ((r() * 2.4) | 0); for (let k = 0; k < tug; k++) { let X = -r() * 60; while (X < n) { const w = 52 + r() * 26; x.fillStyle = TG[(r() * 4) | 0]; x.fillRect(X, y + 2, w - 5, 10); X += w; } y += 14; } const h = 30 + r() * 22; let X = -r() * 60; while (X < n) { const w = 38 + r() * 72; if (r() < 0.14) { for (let k = 0; k < h - 12; k += 14) { x.fillStyle = TG[(r() * 4) | 0]; x.fillRect(X + 3, y + k + 3, w - 7, 10); } } else { x.fillStyle = TS[(r() * TS.length) | 0]; x.beginPath(); x.roundRect(X + 3, y + 3 + r() * 3, w - 7, h - 7 - r() * 4, 9); x.fill(); } X += w; } y += h; } eskit(c, x, 313, 0.24); return c;
  },
  kitap() { // yeşil kitabe: sıra sıra altın kıvrımlar; aslındaki yazılar okunamadığından yalnız bezeme
    const w = 512, h = 256, [c, x] = tuval(w, h); x.fillStyle = "#24332a"; x.fillRect(0, 0, w, h); for (let j = 0; j < 5; j++) { const y = 8 + j * 49; cz(x, dortN(8, w - 8, y, y + 45), "#a88d4c", 3, 1); x.save(); x.beginPath(); x.rect(12, y + 3, w - 24, 39); x.clip(); x.lineCap = "round"; for (let i = 0, X = 14; X < w - 10; i++) { const u = 13 + ((i * 37 + j * 23) % 21), a = y + 30 - ((i * 5 + j) % 3) * 3; x.strokeStyle = i % 4 ? "#bfa35c" : "#cdb36e"; x.lineWidth = 4.5; x.beginPath(); x.moveTo(X, a - 8); x.bezierCurveTo(X + 2, a + 9, X + u, a + 8, X + u + 3, a - 7 - (i % 3) * 5); x.stroke(); if (i % 2) { x.lineWidth = 3.4; x.beginPath(); x.moveTo(X + u * 0.5, a - 20); x.quadraticCurveTo(X + u * 0.8, a - 9, X + u * 0.4, a + 1); x.stroke(); } x.fillStyle = "#cdb36e"; x.beginPath(); x.arc(X + u * 0.6, y + 9 + (i % 3) * 2, 2.6, 0, 7); x.fill(); X += u + 5; } x.restore(); } return c; },
  adL() { // kapı üstündeki levha: yazı fotoğraftan okundu
    const w = 1024, h = 256, [c, x] = tuval(w, h); x.fillStyle = "#39403a"; x.fillRect(0, 0, w, h); cz(x, dortN(8, w - 8, 8, h - 8), "#b3924b", 5, 1); x.fillStyle = "#c3a158"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = "700 70px Alegreya, Georgia, serif"; x.letterSpacing = "6px"; x.fillText("MEHMED MUHYİDDİN", w / 2, 88); x.fillText("HZ. ÜFTADE", w / 2, 178); for (const s of [0, 1]) sarma(x, s ? w - 190 : 190, 180, 36, s ? -1 : 1, { dal: "#b3924b", yaprak: ["#b3924b"], cicek: ["#c3a158", "#b3924b", "#39403a"], kalin: 4 }); return c; },
  rozet() { const n = 128, [c, x] = tuval(n); x.fillStyle = "#37352c"; x.fillRect(0, 0, n, n); cz(x, dortN(6, n - 6, 6, n - 6), "#c79b3c", 9, 1); gul(x, 64, 64, 46, ["#c79b3c", "#e0b856", "#8a6724"]); return c; },
  levhaB() { const w = 256, h = 384, [c, x] = tuval(w, h); x.fillStyle = "#c0992f"; x.fillRect(0, 0, w, h); cz(x, dortN(14, w - 14, 14, h - 14), "#5e4712", 4, 1); x.strokeStyle = "#5e4712"; for (let i = 0; i < 11; i++) { x.lineWidth = i ? 4 : 9; x.beginPath(); x.moveTo(40, 52 + i * 28); x.lineTo(w - 40 - (i % 3) * 22, 52 + i * 28); x.stroke(); } return c; },
  petek() { const n = 256, [c, x] = tuval(n); x.fillStyle = "#e1ded5"; x.fillRect(0, 0, n, n); x.fillStyle = "#28333a"; const a = n / 4; for (let j = -1; j < 6; j++) for (let i = -1; i < 5; i++) { x.beginPath(); for (let k = 0; k < 6; k++) x.lineTo((i + (j & 1) * 0.5 + 0.5) * a + a * 0.36 * Math.cos(k * 1.0472 + 0.5236), (j + 0.5) * (n / 5) + a * 0.36 * Math.sin(k * 1.0472 + 0.5236)); x.fill(); } return c; },
  siva() { const [c, x] = tuval(128); x.fillStyle = "#fff"; x.fillRect(0, 0, 128, 128); eskit(c, x, 317, 0.05); return c; }
};
let onbellek = null; unutulacak(() => (onbellek = null));
function malzeme() {
  if (onbellek) return onbellek; const D = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.85, ...o }), t = (a) => doku(CIZ[a]()), tk = (a) => doku(CIZ[a](), { tekrar: false });
  return (onbellek = {
    ufSiva: isle(D({ map: t("siva"), roughness: 0.94 }), "siva", { uv: [4, 4], guc: 0.35, kabart: 0.35, doy: 0.2 }), ufParke: D({ map: t("parke"), roughness: 0.9 }), ufBant: D({ map: t("bant"), roughness: 0.92 }),
    ufDuvar: isle(D({ map: t("duvar"), roughness: 0.95 }), "tas", { uv: [4, 4], guc: 0.45, kabart: 1, doy: 0.3 }), ufKitabe: D({ map: tk("kitap"), roughness: 0.55 }), ufAd: D({ map: tk("adL"), roughness: 0.5 }), ufRozet: D({ map: tk("rozet"), roughness: 0.4, metalness: 0.3 }), ufLevha: D({ map: tk("levhaB"), roughness: 0.4, metalness: 0.3 }), ufPetek: D({ map: t("petek"), roughness: 0.8 }),
    ufVarak: D({ color: "#b98a2c", roughness: 0.38, metalness: 0.55 }), ufPirinc: D({ color: "#b98a2c", roughness: 0.38, metalness: 0.55 }), ufAhsap: isle(D({ map: t("siva"), roughness: 0.6 }), "ahsap", { uv: [4, 4], guc: 0.5, kabart: 0.5, doy: 0.4 }), ufKara: D({ color: "#ffffff", roughness: 0.45, metalness: 0.4 }), ufCam: D({ color: "#39474c", roughness: 0.12, metalness: 0.2 }), ufCamL: D({ color: "#b9d3cb", roughness: 0.12, transparent: true, opacity: 0.8 }), ufYap: D({ roughness: 0.95 }), ...ufIcMalzeme()
  });
}

export function uftade(S) {
  const ca = Math.cos(ACI), sa = Math.sin(ACI), K = (a, b) => [a * ca - b * sa, a * sa + b * ca], ab = (x, y) => [x * ca + y * sa, -x * sa + y * ca], u = [ca, sa], v = [-sa, ca], kp = (L) => ccw(L.map((q) => K(...q))), dk = (a0, a1, b0, b1) => kp([[a0, b0], [a1, b0], [a1, b1], [a0, b1]]);
  const g = S.ham(...K(-4, 8)), P = g + KAT, w = (a, b, h) => [...K(a, b), g + h], wi = (a, b, h) => [...K(a, b), P + h], gov = dk(-UA, UA, -UB, UB), CAM = ccw([[-32.4, 1.6], [-22.8, -18], [-7.4, -10.6], [-16.9, 9]]), eng = [], r = rasgele(2024), cep = S.cep;
  // Düz avlu: türbe ve cami çevresi; ötesi yamaca karışır
  const AVLU = kp([[-13.5, 24], [-13.5, 11.2], [-12.5, 8.4], [-3.6, -13], [-1.5, -13.4], [8.6, -9.4], [8.6, 5.6], [13.2, 12.4], [13.2, 24]]), kut = (a, b) => Math.hypot(Math.max(0, -30 - a, a - 13.4), Math.max(0, -15 - b, b - 25));
  const yer = (x, y, h) => { if (Math.abs(x) > 90 || Math.abs(y) > 90) return h; const d = kut(...ab(x, y)); return d > 16 ? h : g + (h - g) * yum(0, 16, d); };
  const YP = kp([[-7.6, 13], [-0.6, 13], [0.4, 14], [0.4, 19.2], [-0.6, 20.2], [-7.6, 20.2], [-8.6, 19.2], [-8.6, 14]]), SED = K(-3.4, 17); // sedir tarhı
  const serbest = (x, y) => { const [a, b] = ab(x, y); if (Math.abs(a) > UA + 0.3 || Math.abs(b) > UB + 1.2) return; if (Math.abs(a) < KW / 2 - 0.18 && b > UB - DV - 0.4 && b < UB + 0.95) return true; if (Math.abs(a) < UA - DV - 0.35 && Math.abs(b) < UB - DV - 0.35) return !eng.some(([p, q, z, t]) => a > p - 0.25 && a < q + 0.25 && b > z - 0.25 && b < t + 0.25); if (Math.abs(a) < UA + 0.3 && Math.abs(b) < UB + 0.3) return false; };
  const o = {
    merkez: [0, 0], yari: 9.2, on: v, yer, serbest, icKat: P, P, g, K, ab, u, v, eng, T: (a, b) => K(a, b), icMerkez: [0, 0], C: [0, 0], tepe: 9.2, vakit: "ogle", hedefKay: K(-1.5, 2),
    sil: (b) => /[uü]ftade/i.test(b.ad || "") || Math.hypot(...b.m) < 9 || Math.hypot(b.m[0] + 19.9, b.m[1] + 4.5) < 7, dolu: [gov, CAM, YP],
    alan: [["andezitZ", AVLU], ["tuglaZ", ccw(ofset(gov, 0.95))], ["cim", dk(13.6, 19, -8, 24)], ["cim", dk(-1, 13, -22, -14)], ["cim", YP]],
    agac: [["servi", ...K(-8.6, -17.6), 1.25], ["servi", ...K(-5.8, -18.6), 1.0], ["cam", ...K(-13.2, -18.4), 1.1], ["cam", ...K(16.6, 9.5), 0.62], ["servi", ...K(15.4, 1), 0.7], ["cinar", ...K(1.5, -20), 0.9], ["cinar", ...K(18, -6), 0.8]],
    bakis: { u: [K(-0.73, 1)[0], K(-0.73, 1)[1]], e: 0.14, d: 19 }, yuru: [...K(-2.2, 10.6), ...K(0, 7)], icMalzeme: malzeme, icCanli: (Q, sahne) => ufCanli(o, S, Q, sahne)
  };
  o.ziyaret = () => [
    { yol: [w(-13, 17.5, 4.4), w(-11.4, 13.2, 2.5)], bak: w(-1.2, 4, 3.4), ad: "Üftâde Hazretleri Türbesi", yazi: "Asıl adı Mehmed Muhyiddin'dir. Bursa'da doğdu, Uludağ'ın eteğinde cami ve tekke kurdu ve 1580'de burada vefat etti. Aziz Mahmud Hüdâyî Hazretleri onun talebesidir." },
    { yol: [w(-1.2, 11.2, 1.8), w(-0.3, 9.9, 1.7)], bak: w(0, 6.2, 3.3), ad: "Kapı ve kitabeler", yazi: "Kapının üstündeki levhada “Mehmed Muhyiddin Hz. Üftade” yazar. Daha yukarıda, cephe boyunca beş kitabe sıralanır. Modelde bu kitabelerin yerine bezeme çizilmiştir." },
    { yol: [w(0, 7.9, 1.75), wi(0, 6, 1.65), wi(-0.6, 4.3, 1.65)], bak: wi(-1.6, -4.4, 2.1), ad: "İçeride", yazi: "İçerisi tek ve geniş bir odadır. Dört yanda perdeli pencereler, üstte çıtalı ahşap tavan vardır. Turkuaz sandukalar başları batıya gelecek biçimde sıralanır." },
    { yol: [wi(-3.4, 4.2, 1.65), wi(-5.35, 2.6, 1.65), wi(-5.75, -0.95, 1.72)], bak: wi(-3.65, -2.75, 1.72), ad: "Üftâde Hazretleri'nin sandukası", yazi: "Ahşap parmaklığın içindeki yüksek sanduka Üftâde Hazretleri'nindir. Önündeki levhada doğumu Hicrî 895, vefatı Hicrî 988 diye yazılıdır. Burada ayakta, sessizce Fâtiha okunur." },
    { yol: [wi(-5.6, 1.4, 1.66), wi(-5.7, 3.7, 1.72)], bak: wi(-3.4, 1.1, 0.95), ad: "Yolunu sürdürenler", yazi: "Yanındaki sandukaların levhalarında Şeyh Mehmed, Şeyh Mustafa ve Şeyh Hayreddin efendilerin adları okunur. Şeyh Mehmed ile Şeyh Mustafa için “bin Üftade”, yani onun oğlu yazılmıştır." },
    { yol: [wi(-4.6, 4.3, 1.66), wi(-1.4, 4.6, 1.62)], bak: wi(1.2, -0.4, 4.4), ad: "Ahşap tavan", yazi: "Tavan boydan boya çıtalı ahşaptır, kenarını oymalı bir saçak çevirir. Ortadaki kare göbekte geometrik geçmeler vardır. Göbekten kristal bir avize sarkar." },
    { yol: [wi(-0.3, 4.9, 1.65), wi(0, 6.3, 1.65), w(0, 8.2, 1.7), w(-3, 9.6, 1.75), w(-8.4, 9.6, 1.8)], bak: w(-10.6, -3, 3.1), ad: "Üftâde Camii", yazi: "Türbenin batısındaki cami, Üftâde Hazretleri'nin kurduğu tekkenin mescididir. Duvarı taş ve tuğlayla örülmüştür. Tekke 1670'te torunu Kutub İbrâhim Efendi eliyle yenilendi." },
    { yol: [w(-9, 11.5, 1.7), w(-3, 17.5, 1.7), w(5.5, 20.5, 1.65)], bak: w(-6, 0, 3.4), ad: "Uludağ'ın eteğinde", yazi: "Türbe ile cami şehre yukarıdan bakan dik bir yamaçtadır. Avlunun doğu kenarında banklar ve parmaklık vardır." }
  ];
  o.insan = () => [[-5.45, -4.1, "dua", "amca"], [-5.3, 0.5, "bagli", "genc"], [3.4, 4.3, "dua", "hanim"]].map(([a, b, d, k]) => [...K(a, b), P, K(-2.6, -2.5), d, k, 1]);
  o.yap = () => {
    // avlunun içinden geçen yol yaya yoludur: sokak lambası ve araba konmaz
    { const m = K(-6.3, 9.7), yk = (p, q) => { const l2 = (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2 || 1, t = Math.max(0, Math.min(1, ((m[0] - p[0]) * (q[0] - p[0]) + (m[1] - p[1]) * (q[1] - p[1])) / l2)); return Math.hypot(p[0] + (q[0] - p[0]) * t - m[0], p[1] + (q[1] - p[1]) * t - m[1]); }; S.yollar = S.yollar.map((y) => (y.p.some((q, i) => i && yk(y.p[i - 1], q) < 7) ? { ...y, tur: "path" } : y)); }
    avlu(); dis(); cami(); ufIc(S, o); };

  /* ================= Türbe ================= */
  // Pencere: içe çekik ahşap çerçeve, camlar, dışta topuzlu demir parmaklık
  function pencere(F, x) {
    const h = PH, y = PY, z = -0.3, M = "ufAhsap", q = (X, Y, W, Hh, d = 0.07, zz = z) => F.kutu(M, X, Y, zz, W, Hh, d, AHS); for (const s of [-1, 1]) { q(x + s * (PW / 2 - 0.045), y, 0.09, h - 0.12); q(x + s * PW / 4, y + h - 0.3, 0.42, 0.1); } q(x, y, PW, 0.1); q(x, y, 0.1, h); q(x, y + h * 0.62, PW, 0.1); for (const s of [-1, 1]) for (const k of [0.31]) q(x + s * PW / 4, y + h * k, PW / 2 - 0.1, 0.035, 0.04); q(x, y + h - 0.14, PW * 0.7, 0.14);
    F.yuzey("isikCam", sekilN(basikN(x, PW, y, h)), z - 0.03, 1); F.kutu("mermer", x, y - 0.07, 0.03, PW + 0.12, 0.07, 0.24, renk("#e6e4de"));
    const D = 0.012; for (let i = 1; i < 6; i++) { const X = x - PW / 2 + (i * PW) / 6, t = Math.abs(X - x) / (PW / 2); cubuk(S, "ufKara", F.V(X, y, -0.06), F.V(X, y + h - 0.2 * PW * t * t, -0.06), D, KARA, 5); }
    for (let j = 0; j < 6; j++) { const Y = y + 0.2 + j * 0.375; cubuk(S, "ufKara", F.V(x - PW / 2 - 0.02, Y, -0.03), F.V(x + PW / 2 + 0.02, Y, -0.03), D, KARA, 5); if (j % 1 === 0) for (const s of [-1, 1]) { cubuk(S, "ufKara", F.V(x + s * (PW / 2 + 0.07), Y, 0), F.V(x + s * (PW / 2 + 0.07), Y, 0.035), 0.034, KARA, 8); cubuk(S, "ufKara", F.V(x + s * (PW / 2 - 0.02), Y, -0.03), F.V(x + s * (PW / 2 + 0.07), Y, 0.025), D, KARA, 5); } }
  }
  function dis() {
    const X5 = (L) => [-2, -1, 0, 1, 2].map((i) => i * L), yuzler = [[K(UA, UB), K(-UA, UB), 1, [-4.75, -2.45, 2.45, 4.75]], [K(-UA, UB), K(-UA, -UB), 2, X5(2.18)], [K(-UA, -UB), K(UA, -UB), 3, X5(2.3)], [K(UA, -UB), K(UA, UB), 4, X5(2.18)]]; o.yuzler = yuzler;
    for (const [a, b, no, P5] of yuzler) {
      const F = yuz(S, a, b, g), h2 = F.l / 2, e = no % 2 ? 0 : 0.01, del = P5.map((x) => basikN(x, PW, PY, PH)), kap = no === 1, kapD = kap ? [dortN(-KW / 2, KW / 2, KAT, KAT + KH)] : [];
      F.sek("ufSiva", sekilN(dortN(-h2 + e, h2 - e, -0.3, H - 0.1), [...del, ...kapD]), -0.45, 0.45, SIV); for (const x of P5) pencere(F, x);
      // koyu yeşil boyalı kaide
      const par = kap ? [[-h2 - 0.03, -1.02], [1.02, h2 + 0.03]] : [[-h2 - 0.03, h2 + 0.03]]; for (const [p, q] of par) F.kutu("ufSiva", (p + q) / 2, -0.4, 0.015, q - p, 1.34, 0.05, YES);
      if (no === 2) { F.kutu("ufSiva", 0.4, 5.02, 0.02, 1.3, 0.05, 0.05, SILM); F.pano("ufKitabe", sekilN(dortN(-0.2, 1, 5.08, 5.42)), 0.012); }
    }
    // kademeli sıva saçağı ve siyah oluk
    let h = g + 6.2; for (const [q, d, c] of [[0.09, 0.08, SILM], [0.19, 0.045, SIV], [0.06, 0.11, SILM], [0.045, 0.13, SIV], [0.045, 0.16, SIV], [0.045, 0.2, SIV], [0.04, 0.25, SIV], [0.035, 0.31, SIV], [0.03, 0.37, SIV], [0.07, 0.44, SILM]]) { S.silme("ufSiva", gov, h, q, d, c); h += q; }
    S.silme("ufKara", gov, h, 0.13, 0.6, KARA); for (const e of [0.5]) S.b("ufSiva").duz(ccw(ofset(gov, e)), null, h + 0.02, SILM);
    S.kirma({ m: [0, 0], u, L: UA * 2, W: UB * 2 }, h + 0.24, { tasma: 0.56, egim: 0.36, alt: false, baca: false });
    // yağmur boruları
    for (const [a, b] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const p = (e, y) => [...K(a * (UA + e), b * (UB - 0.12 * (1 - e))), g + y]; cubuk(S, "ufKara", p(0.55, h - g + 0.02), p(0.52, 6.72), 0.05, KARA, 8); cubuk(S, "ufKara", p(0.52, 6.72), p(0.1, 6.14), 0.05, KARA, 8); cubuk(S, "ufKara", p(0.1, 6.14), p(0.1, 0.12), 0.05, KARA, 8); for (const y of [1.3, 3.4, 5.5]) cubuk(S, "ufKara", p(0.1, y), p(0.1, y + 0.06), 0.062, KARA, 8); }
    onCephe();
  }
  function onCephe() {
    const F = yuz(S, K(UA, UB), K(-UA, UB), g), M = "mermer", kx = KW / 2;
    // beş kitabe: silmeli çerçeve, ortasında yeşil levha, iki yanında gri mermer
    for (const x of [-4.72, -2.4, 0, 2.4, 4.72]) { const W = x ? 1.02 : 1.08, y0 = 4.92, y1 = 5.67; for (const [d, z, c] of [[0, 0.05, SILM], [0.07, 0.025, SIV]]) F.sek("ufSiva", sekilN(dortN(x - W + d, x + W - d, y0 + d, y1 - d), [dortN(x - W + d + 0.08, x + W - d - 0.08, y0 + d + 0.08, y1 - d - 0.08)]), 0, z, c); if (x) F.yuzey(M, sekilN(dortN(x - W + 0.12, x + W - 0.12, y0 + 0.12, y1 - 0.12)), 0.008, 0.6, renk("#b9bec2")); const k = x ? 0.5 : W - 0.13; F.sek("ufVarak", sekilN(dortN(x - k - 0.02, x + k + 0.02, y0 + 0.12, y1 - 0.12)), 0.004, 0.018); if (x) F.pano("ufKitabe", sekilN(dortN(x - k, x + k, y0 + 0.14, y1 - 0.14)), 0.026); else for (const s of [-1, 1]) F.pano("ufKitabe", sekilN(dortN(s < 0 ? -k : 0.015, s < 0 ? -0.015 : k, y0 + 0.14, y1 - 0.14)), 0.026); }
    // mermer söveler, basamaklar
    const y1 = KAT + KH; for (const s of [-1, 1]) { for (const [e, W, z] of [[0.16, 0.32, 0.1], [0.23, 0.14, 0.16], [0.045, 0.09, 0.13]]) F.kutu(M, s * (kx + e), KAT - 0.02, z / 2, W, KH + 0.02, z, MER); F.kutu(M, s * (kx + 0.16), KAT - 0.3, 0.1, 0.38, 0.5, 0.22, MER); F.kutu(M, s * (kx + 0.02), KAT, -0.24, 0.05, KH, 0.44, MER); }
    F.kutu(M, 0, y1 - 0.03, -0.24, KW, 0.04, 0.44, MER); for (const [y, h, z] of [[0, 0.08, 0.13], [0.08, 0.07, 0.17], [0.15, 0.1, 0.14]]) F.kutu(M, 0, y1 + y, z / 2, KW + 0.66, h, z, renk("#c4c5c0"));
    const y2 = y1 + 0.25, GR = renk("#a5a6a1"); F.kutu(M, 0, y2, 0.06, 2.04, 0.5, 0.12, GR); F.pano("ufAd", sekilN(dortN(-0.92, 0.92, y2 + 0.04, y2 + 0.47)), 0.125); for (const [y, h, z, W] of [[0.5, 0.07, 0.24, 2.3], [0.57, 0.07, 0.32, 2.44], [0.64, 0.06, 0.4, 2.58], [0.7, 0.06, 0.46, 2.7]]) F.kutu(M, 0, y2 + y, z / 2, W, h, z, GR);
    for (const s of [-1, 1]) { // altın yaldızlı kıvrımlı destekler ve rozetler
      F.pano("ufRozet", sekilN(dortN(s * 0.87 - 0.13, s * 0.87 + 0.13, y1 - 0.02, y1 + 0.24)), 0.185); F.kutu("ufVarak", s * 0.87, y1 - 0.02, 0.09, 0.26, 0.26, 0.18); const X = s * 1.13, yl = [[0.3, 0.49], [0.31, 0.4], [0.26, 0.3], [0.17, 0.2], [0.13, 0.08], [0.17, -0.04], [0.15, -0.12]]; for (let i = 1; i < yl.length; i++) for (const e of [-0.06, 0, 0.06]) cubuk(S, "ufVarak", F.V(X + e, y2 + yl[i - 1][1], yl[i - 1][0] - Math.abs(e) * 0.4), F.V(X + e, y2 + yl[i][1], yl[i][0] - Math.abs(e) * 0.4), 0.042, B, 8); for (const [z, y, q] of [[0.21, 0.4, 0.1], [0.13, -0.08, 0.075]]) cubuk(S, "ufVarak", F.V(X - 0.1, y2 + y, z), F.V(X + 0.1, y2 + y, z), q, B, 14); F.kutu(M, X, y2 - 0.14, 0.05, 0.2, 0.64, 0.1, GR);
      // duvar fenerleri
      const L = s * 1.5, yf = 3.12; cubuk(S, "ufKara", F.V(L, yf - 0.1, 0), F.V(L, yf - 0.1, 0.05), 0.07, KARA, 10); cubuk(S, "ufKara", F.V(L, yf - 0.1, 0.05), F.V(L, yf - 0.16, 0.2), 0.016, KARA); cubuk(S, "ufKara", F.V(L, yf - 0.16, 0.2), F.V(L, yf, 0.22), 0.016, KARA); const q = F.at(L, 0.22); S.torna("fener", q, [[0.055, g + yf + 0.02], [0.095, g + yf + 0.26]], 6); S.torna("ufKara", q, [[0.13, g + yf + 0.26], [0.09, g + yf + 0.32], [0.02, g + yf + 0.4], [0.005, g + yf + 0.47]], 6, KARA); S.torna("ufKara", q, [[0.02, g + yf - 0.03], [0.065, g + yf], [0.06, g + yf + 0.03]], 6, KARA); if (s > 0) S.lambaNok.push([...q, g + yf]);
    }
    F.kutu(M, 0, -0.1, 0.42, 2.5, 0.28, 0.84, MER); F.kutu(M, 0, 0.1, 0.24, 2.1, 0.25, 0.48, MER); F.kutu(M, 0, KAT - 0.06, -0.26, KW, 0.06, 0.62, MER);
    // iki kanat: biri aralık, öteki açık (fotoğraftaki gibi)
    const kanat = (s, aci) => { const L = KW / 2 - 0.03, m0 = F.at(s * (kx - 0.03), -0.42), d = [F.d[0] * -s * Math.cos(aci) - F.n[0] * Math.sin(aci), F.d[1] * -s * Math.cos(aci) - F.n[1] * Math.sin(aci)], G = yuz(S, m0, [m0[0] + d[0] * L, m0[1] + d[1] * L], g); G.kutu("ufAhsap", 0, KAT + 0.015, 0, L, KH - 0.06, 0.055, ACA); for (const z of [-1, 1]) { for (const [y, h] of [[0.18, 0.75], [1.12, 1.15], [2.46, 0.52]]) { G.sek("ufAhsap", sekilN(dortN(-L / 2 + 0.09, L / 2 - 0.09, KAT + y, KAT + y + h), [dortN(-L / 2 + 0.14, L / 2 - 0.14, KAT + y + 0.05, KAT + y + h - 0.05)]), z > 0 ? 0.027 : -0.047, 0.02, renk("#8d5228")); G.kutu("ufAhsap", 0, KAT + y + 0.1, z * 0.03, L - 0.36, h - 0.2, 0.02, renk("#b27443")); } cubuk(S, "ufPirinc", G.V(L / 2 - 0.06, KAT + 1.02, z * 0.07), G.V(L / 2 - 0.06, KAT + 1.24, z * 0.07), 0.014, B, 8); } }; kanat(-1, 1.5); kanat(1, 1.42);
    // pirinç bilgi levhaları, köşedeki cam levha
    for (const [x, W, y, h] of [[-1.52, 0.42, 1.3, 0.85], [1.52, 0.42, 1.3, 0.85]]) { F.kutu("ufVarak", x, y, 0.02, W, h, 0.03); F.pano("ufLevha", sekilN(dortN(x - W / 2 + 0.02, x + W / 2 - 0.02, y + 0.02, y + h - 0.02)), 0.037); }
    F.kutu("ufCamL", 5.95, 2.27, 0.05, 0.72, 0.5, 0.015); for (const s of [-1, 1]) for (const y of [2.32, 2.72]) cubuk(S, "altin", F.V(5.95 + s * 0.31, y, 0), F.V(5.95 + s * 0.31, y, 0.075), 0.016, B, 8); for (let i = 0; i < 3; i++) F.kutu("ufVarak", 5.95, 2.61 - i * 0.1, 0.061, 0.5 - i * 0.08, 0.035, 0.006); F.kutu("mermer", 6.18, 1.9, 0.02, 0.3, 0.28, 0.02, renk("#b8bcbc"));
  }

  /* ================= Avlu ================= */
  function yaprak(Y, z, e, c) { const a = r() * 6.283, q = Math.acos(2 * r() - 1), t = r() * 6.283, U = [Math.sin(q) * Math.cos(a), Math.sin(q) * Math.sin(a), Math.cos(q)], k = Math.abs(U[2]) > 0.8 ? [1, 0, 0] : [0, 0, 1], V = [U[1] * k[2] - U[2] * k[1], U[2] * k[0] - U[0] * k[2], U[0] * k[1] - U[1] * k[0]], W = [U[1] * V[2] - U[2] * V[1], U[2] * V[0] - U[0] * V[2], U[0] * V[1] - U[1] * V[0]], n = [0, 1, 2].map((i) => V[i] * Math.cos(t) + W[i] * Math.sin(t)), p = (s, m) => [0, 1, 2].map((i) => z[i] + e * (U[i] * s + n[i] * m)); Y.dort(p(-1, 0), p(0, -0.55), p(1, 0), p(0, 0.55), [0, 0, 1, 0, 1, 1, 0, 1], c); }
  const cali = (p, y, R, h, n, L, cic) => { const Y = S.b("ufYap"); for (let i = 0; i < (cep ? n * 0.45 : n); i++) { const a = r() * 6.283, f = Math.acos(1 - r() * 1.3), q = R * (0.5 + 0.5 * r()); yaprak(Y, [p[0] + q * Math.sin(f) * Math.cos(a), p[1] + q * Math.sin(f) * Math.sin(a), y + h * (0.32 + 0.68 * Math.cos(f)) * (0.55 + 0.45 * r())], R * (0.13 + r() * 0.12), cic && r() < 0.3 ? cic[(r() * cic.length) | 0] : L[(r() * L.length) | 0]); } };
  function avlu() {
    S.b("ufParke").duz(AVLU, null, g + 0.03, B, 2); const bant = (p, h = 0.05) => S.b("ufBant").duz(p, null, g + h, B, 1);
    // yapıları izleyen kırmızı bordürler
    const o1 = ofset(gov, 0.95); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; S.b("ufBant").dort([...gov[i], g + 0.05], [...o1[i], g + 0.05], [...o1[j], g + 0.05], [...gov[j], g + 0.05], [0, 0, 1, 0, 1, uz(o1[i], o1[j]), 0, uz(o1[i], o1[j])]); }
    const c0 = [-7.4, -10.6], c1 = [-16.9, 9], cn = [0.9, 0.436]; S.b("ufBant").dort([...c0, g + 0.05], [c0[0] + cn[0], c0[1] + cn[1], g + 0.05], [c1[0] + cn[0], c1[1] + cn[1], g + 0.05], [...c1, g + 0.05], [0, 0, 1, 0, 1, 22, 0, 22]); bant(dk(2.6, 3.05, UB + 0.9, 22)); bant(dk(-13.2, -UA, 6.7, 7.15)); bant(ccw(ofset(YP, 0.9)), 0.045);
    // tuğla tarh, dökme demir parmaklık ve sedir
    const ic = ofset(YP, -0.3); YP.forEach((a, i) => { const b = YP[(i + 1) % 8], L = uz(a, b), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [d[1], -d[0]], m = [(a[0] + b[0]) / 2 - n[0] * 0.15, (a[1] + b[1]) / 2 - n[1] * 0.15]; S.b("ufBant").dort([...a, g - 0.2], [...b, g - 0.2], [...b, g + 0.72], [...a, g + 0.72], [0, 0, L, 0, L, 0.92, 0, 0.92], renk("#d8b8a4")); S.b("ufBant").dort([...b, g + 0.72], [...ic[(i + 1) % 8], g + 0.72], [...ic[i], g + 0.72], [...a, g + 0.72], [0, L, 0.3, L, 0.3, 0, 0, 0], renk("#cfae9b")); parmak([a[0] - n[0] * 0.15, a[1] - n[1] * 0.15], [b[0] - n[0] * 0.15, b[1] - n[1] * 0.15], g + 0.72, 0.85); void m; });
    S.b("cimen").duz(ic, null, g + 0.66); for (let i = 0; i < 16; i++) { const p = K(-8.2 + r() * 8.2, 13.5 + r() * 6.3); cali(p, g + 0.6, 0.35 + r() * 0.3, 0.6, 60, SAK, i % 3 ? null : CIC); } sedir(SED, g + 0.6);
    // mazgal ve rögar
    S.kutu("ufKara", K(-3.4, 10.3), u, g + 0.02, 2, 0.24, 0.04, KARA); for (let i = 0; i < 20; i++) S.kutu("ufKara", K(-4.35 + i * 0.1, 10.3), u, g + 0.055, 0.03, 0.22, 0.02, renk("#3c3f40"));
    // doğu kenarı: parmaklık, çiçekli çalılar, banklar
    const D = [K(UA + 0.5, 4.4), K(8.9, 5.8), K(13, 12.2), K(13, 23)]; for (let i = 1; i < 4; i++) { parmak(D[i - 1], D[i], g + 0.12, 0.95); const a = D[i - 1], b = D[i], L = uz(a, b), n = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L]; S.kutu("mermer", [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], [(b[0] - a[0]) / L, (b[1] - a[1]) / L], g - 0.6, L, 0.22, 0.74, renk("#b9b2a6")); for (let t = 0.6; t < L; t += 0.85) cali([a[0] + ((b[0] - a[0]) * t) / L + n[0] * 0.65, a[1] + ((b[1] - a[1]) * t) / L + n[1] * 0.65], g - 0.05, 0.62, 1.05, 110, SAK, CIC); }
    (S.duvarHat ||= []).push(D); bank(K(5.4, UB + 0.62), 0); bank(K(9.7, 8.2), 1); bank(K(11.2, 10.5), 1); bank(K(12.3, 14.4), 2); bank(K(12.3, 17), 2);
    // çöp kutusu
    { const p = K(7.5, 6.6), YE = renk("#5cb52c"), SA = renk("#e3c22c"); for (const s of [-0.24, 0.24]) cubuk(S, "ufKara", [p[0] + u[0] * s, p[1] + u[1] * s, g], [p[0] + u[0] * s, p[1] + u[1] * s, g + 1.2], 0.022, YE); for (let i = 0; i < 8; i++) { const f = (k) => { const t = (k / 8) * Math.PI; return [p[0] + u[0] * 0.24 * Math.cos(t), p[1] + u[1] * 0.24 * Math.cos(t), g + 1.2 + 0.16 * Math.sin(t)]; }; cubuk(S, "ufKara", f(i), f(i + 1), 0.022, YE); } S.torna("duz", p, [[0.15, g + 0.42], [0.2, g + 0.45], [0.21, g + 0.95], [0.19, g + 0.97], [0.01, g + 0.93]], 16, SA); }
    // saksılar
    for (const [a, k] of [[-3.6, 1], [3.6, 1.1]]) { const p = K(a, UB + 0.6); S.torna("duz", p, [[0.17 * k, g + 0.04], [0.25 * k, g + 0.32], [0.28 * k, g + 0.33], [0.28 * k, g + 0.4], [0.22 * k, g + 0.4], [0.01, g + 0.36]], 18, renk("#8d4c36")); cubuk(S, "ufAhsap", [...p, g + 0.36], [...p, g + 0.8], 0.03, renk("#6b5138")); cali(p, g + 0.42, 0.42 * k, 1.05 * k, 330, SAK); }
    // güneydeki yeşil tente ile mermer masa
    { const m = K(-6.9, -13.1), q = (a, b) => [m[0] + u[0] * a + v[0] * b, m[1] + u[1] * a + v[1] * b], AKB = renk("#e8e8e4"); for (const a of [-2.3, 2.3]) for (const b of [-1.1, 1.1]) S.kutu("duz", q(a, b), u, g, 0.09, 0.09, 2.6, AKB); S.kutu("duz", q(0, 0), u, g + 2.6, 5, 2.6, 0.1, renk("#1d4d41")); S.kutu("duz", q(0, 1.32), u, g + 2.38, 5.05, 0.04, 0.34, renk("#1d4d41")); S.levhalar && S.levha("OSMANGAZİ BELEDİYESİ", q(0, 1.34), v, g + 2.42, 2.4, 0.24, "#1d4d41", "#dfe8e2"); S.kutu("mermer", q(0, 0), u, g + 0.78, 2.5, 0.8, 0.12, MER); for (const a of [-0.8, 0.8]) S.kutu("mermer", q(a, 0), u, g, 0.3, 0.6, 0.78, MER); S.kutu("ufBant", q(0, -1.9), u, g - 0.5, 8, 0.3, 1.2, renk("#d8b8a4")); }
  }
  function parmak(a, b, y, h) { const L = uz(a, b), n = Math.max(1, Math.round(L / 0.17)), at = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], c = renk("#1f2423"); for (const e of [0.08, h * 0.62, h * 0.86]) cubuk(S, "ufKara", [...a, y + e], [...b, y + e], 0.015, c, 5); for (let i = 0; i <= n; i++) { const p = at(i / n), k = i % 8 === 0; cubuk(S, "ufKara", [...p, y - 0.05], [...p, y + h * (k ? 1 : 0.94)], k ? 0.03 : 0.009, c, k ? 8 : 4); if (!cep || k) S.torna("ufKara", p, [[0.022, y + h * 0.94], [0.028, y + h * 0.97], [0.004, y + h * 1.03]], 5, c); } }
  function bank(m, y) { const f = y === 1 ? [K(-0.84, 0.54), K(0.54, 0.84)] : y ? [K(-1, 0), K(0, 1)] : [K(0, 1), K(1, 0)], n = f[0], d = f[1], at = (a, b) => [m[0] + d[0] * a + n[0] * b, m[1] + d[1] * a + n[1] * b], c = renk("#a5512c"); for (let i = 0; i < 4; i++) S.kutu("ufAhsap", at(0, 0.2 - i * 0.13), d, g + 0.46, 1.7, 0.1, 0.035, c); for (let i = 0; i < 3; i++) S.kutu("ufAhsap", at(0, -0.29 - i * 0.03), d, g + 0.58 + i * 0.13, 1.7, 0.035, 0.1, c); for (const s of [-0.7, 0.7]) { for (const [p, q] of [[[0.24, 0], [0.2, 0.45]], [[-0.3, 0], [-0.2, 0.45]], [[0.24, 0.45], [-0.24, 0.45]], [[-0.24, 0.45], [-0.38, 0.95]]]) cubuk(S, "ufKara", [...at(s, p[0]), g + p[1]], [...at(s, q[0]), g + q[1]], 0.026, KARA, 6); } }
  // Atlas sediri: yatay katlar hâlinde yayılan koyu dallar
  function sedir(p, y) {
    const G = renk("#4a4038"), Y = S.b("ufYap"), N = cep ? 26 : 34, Hs = 11.5; for (let i = 0; i < 6; i++) cubuk(S, "ufAhsap", [p[0] + i * 0.04, p[1], y - 0.4 + (i * Hs) / 6], [p[0] + (i + 1) * 0.04, p[1], y - 0.4 + ((i + 1) * Hs) / 6], 0.27 - i * 0.04, G, 9);
    for (let i = 0; i < N; i++) { const t = i / N, z = y + 2.5 + t * (Hs - 2.6), R = 4.1 * Math.pow(1 - t, 0.72) * (0.75 + r() * 0.35) + 0.4, a = i * 2.4 + r() * 0.5, d = [Math.cos(a), Math.sin(a)], pt = (q) => [p[0] + d[0] * R * q, p[1] + d[1] * R * q, z + 0.32 * Math.sin(q * 2.4) * R * 0.25 - q * q * R * 0.1]; let e = pt(0.02); for (let j = 1; j <= 4; j++) { const f = pt(j / 4); cubuk(S, "ufAhsap", e, f, 0.075 * (1 - j / 5) * (1.2 - t), G, 5); e = f; }
      for (let j = 0, m = Math.round((cep ? 60 : 250) * (R / 4.9 + 0.22)); j < m; j++) { const q = 0.16 + 0.86 * Math.sqrt(r()), c = pt(q), yn = (r() - 0.5) * R * 0.62 * (1.15 - q * 0.72); yaprak(Y, [c[0] - d[1] * yn, c[1] + d[0] * yn, c[2] + (r() - 0.6) * 0.26 - Math.abs(yn) * 0.13], (cep ? 0.25 : 0.125) + r() * 0.07, YAP[(r() * 4) | 0].map((k) => k * (0.8 + 0.5 * r()))); } }
  }

  /* ================= Üftâde Camii ================= */
  function cami() {
    const M = "ufDuvar", HC = 9.6, TG = renk("#c08a76"), F4 = CAM.map((a, i) => yuz(S, a, CAM[(i + 1) % 4], g));
    F4.forEach((F, i) => {
      const h2 = F.l / 2, dogu = F.n[0] > 0.8, kuzey = F.n[1] > 0.7, n = Math.round(F.l / 4.1), W = 1.16;
      if (!dogu && !kuzey) { F.dik(M, -h2, h2, -4, HC, 0, [0, -1, F.l / 4, HC / 4]); }
      else { // her gözde: dikdörtgen alt pencere, üstünde iki sıra kemerli petek pencere, hepsini saran sağır kemer
        F.dik(M, -h2, h2, -3, 0.02, 0, [0, -0.75, F.l / 4, 0]); const X = Array.from({ length: n }, (_, k) => -h2 + ((k + 0.5) * F.l) / n), kem = (x, w, y, h) => [[x - w, y], [x + w, y], ...kemerN(w, h, y + 0, 14, x).reverse()], uzun = (x) => [[x - W, 4.15], [x + W, 4.15], ...kemerN(W, W * 1.05, 7.75, 16, x).reverse()], alt = (x) => dortN(x - 0.72, x + 0.72, 1.15, 3.1), ust = (x, y) => [[x - 0.55, y], [x + 0.55, y], ...kemerN(0.55, 0.55, y + 1.05, 12, x).reverse()]; void kem;
        F.sek(M, sekilN(dortN(-h2, h2, 0, HC), X.flatMap((x) => [uzun(x), alt(x)])), -0.3, 0.3); F.yuzey(M, sekilN(dortN(-h2, h2, 3.9, HC), X.flatMap((x) => [ust(x, 4.4), ust(x, 6.75)])), -0.22, 0.25, renk("#eadfd6"));
        for (const x of X) { F.serit("ufBant", [...kemerN(W, W * 1.05, 7.75, 16, x)].reverse(), -0.24, 0.012, { kapali: false, oran: 2, r: TG }); for (const y of [4.4, 6.75]) { F.yuzey("ufPetek", sekilN(ust(x, y)), -0.34, 1.6); F.serit("ufBant", [...kemerN(0.55, 0.55, y + 1.05, 12, x)].reverse(), -0.14, -0.205, { kapali: false, oran: 2, r: TG }); F.kutu("mermer", x, y - 0.08, -0.17, 1.24, 0.08, 0.14, MER); }
          F.sek("mermer", sekilN(dortN(x - 0.88, x + 0.88, 1, 3.26), [alt(x)]), -0.05, 0.08, renk("#d3d1ca")); F.yuzey("ufCam", sekilN(alt(x)), -0.28, 1); for (let k = 1; k < 7; k++) cubuk(S, "ufKara", F.V(x - 0.72 + k * 0.206, 1.15, -0.1), F.V(x - 0.72 + k * 0.206, 3.1, -0.1), 0.014, renk("#5c3c2c"), 4); for (let k = 1; k < 8; k++) cubuk(S, "ufKara", F.V(x - 0.72, 1.15 + k * 0.244, -0.1), F.V(x + 0.72, 1.15 + k * 0.244, -0.1), 0.014, renk("#5c3c2c"), 4);
          const tm = kemerN(0.8, 0.72, 3.3, 14, x); F.sek("ufBant", sekilN(tm), 0, 0.02, renk("#cda08c")); F.serit("ufBant", tm.slice().reverse(), -0.17, 0.05, { kapali: false, oran: 2, r: TG }); }
      } void i;
    });
    S.silme("ufBant", CAM, g + HC - 0.05, 0.16, 0.14, TG); S.silme("ufBant", CAM, g + HC + 0.11, 0.16, 0.26, TG); S.silme("ufKara", CAM, g + HC + 0.27, 0.16, 0.5, renk("#54504b"));
    // kırma çatı ile ortasındaki yeşil silmeli sekizgen kasnak ve kurşun kubbe
    const m = [-20.05, -4.5], cu = [-9.5 / 21.78, 19.6 / 21.78]; S.kirma({ m, u: cu, L: 21.8, W: 17.1 }, g + HC + 0.6, { tasma: 0.4, egim: 0.2, alt: false, baca: false });
    const q = [m[0] + cu[0] * 4.6, m[1] + cu[1] * 4.6], faz = Math.atan2(cu[1], cu[0]) + Math.PI / 8, y0 = g + HC + 0.2, p8 = cokgenP(q, 4.6, 8, faz), KR = renk("#e6d9a8"), YS = renk("#5f9a88"); cokTorna(S, "ufSiva", q, [[4.6, y0], [4.6, y0 + 2.7]], 8, faz, KR); for (const [y, h, d] of [[2.45, 0.14, 0.08], [2.59, 0.14, 0.2], [2.73, 0.12, 0.34]]) S.silme("ufSiva", p8, y0 + y, h, d, YS); S.silme("ufKara", p8, y0 + 2.85, 0.1, 0.46, renk("#585d60")); p8.forEach((a, i) => { const F = yuz(S, a, p8[(i + 1) % 8], y0); for (const s of [-1, 1]) F.kutu("ufSiva", s * (F.l / 2 - 0.12), 0.9, 0.03, 0.24, 1.55, 0.08, YS); });
    cokTorna(S, "kursun", q, [[5.0, y0 + 2.95], [4.3, y0 + 3.3]], 8, faz); S.kubbe(q, y0 + 3.2, 4.25, 2.5, 48); S.alem(q, y0 + 5.68, 0.8);
  }
  return o;
}
