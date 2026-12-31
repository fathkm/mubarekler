// Halime Hatun Kümbeti (Gevaş, Van): kare kaide, on iki yüzlü oymalı gövde, Fetih sûresi kuşağı, kemer çıtalı taş külâh.
// Dayanak: Commons fotoğrafları (CC BY / CC BY-SA), harita sınırı ve yayımlanmış makaleler. Ölçüler fotoğraftan orantıyla bulundu.
// Kapı kitâbesi ile güney penceresindeki usta kitâbesinin birebir metni bulunamadı; yerlerine bezeme kondu.
import * as THREE from "three";
import { renk, B, ccw } from "./yapi.js";
import { doku, rasgele, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { cubuk } from "./hudayi.js";
import { yum } from "./bursa-ortak.js";
import { PI2, yon, duzM, tasDuvar, profil, ag, ot, gozenekDoku } from "./uc-kumbetler-orgu.js";
import { oyma, bant, hat, kirp, dolu, daire, palmet, dal, dallar, seritTuval, SERIT, goz, gozler, kusakYol } from "./hudavend-hatun-oyma.js";
import { sutun, kabartYazi } from "./hudavend-hatun.js";
import { dogaMalzeme, normalOnar, cokGur } from "./halime-hatun-doga.js";
import { hlIcMalzeme, hlIc, hlCanli } from "./halime-hatun-ic.js";
import { hlCevre } from "./halime-hatun-cevre.js";
import { izCiz } from "./okcu-baba-ek.js";
import { HYAZI, HRUMI } from "./halime-hatun-iz.js";

const DR = Math.PI / 180, T_ = (L) => L.map((c) => renk(c)), kar = (c, k) => c.map((v) => v * k), kat = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), don = (a, b, t, q) => [a + q * Math.cos(t), b + q * Math.sin(t)];
export const HL = { C: [-1.5, 1.8], A0: 10 * DR, AP: 3.7, IC: 2.75, KAIDE: 2.3, TER: -0.35, KRIPT: -2.75, KB: 3.76, SU: 1.72 }; // SU: mezar odası kapısının ekseni
const { C, A0, AP } = HL, T15 = Math.tan(15 * DR), W12 = AP * T15;
export const TAS = T_(["#c9aa8d", "#c2a184", "#cfb296", "#bd9c7f", "#c7a78a", "#ccad8e", "#c4a588"]), BEYAZ = T_(["#d5c8b7", "#cbbdaa", "#dbd0c1", "#c6b6a2"]), LIKEN = T_(["#b98a6e", "#ae7a60", "#c29a7f", "#a87058"]), GRI = T_(["#a19688", "#aa9f91", "#978c80", "#b0a597"]);

/* ================= Desenler ================= */
// Niş çerçevesi: köşeli düğüm zinciri
SERIT.hlDugum = (x, X, W, H) => { const n = 9, p = H / n, m = X + W / 2, a = W * 0.31, c = W * 0.1; for (const s of [-1, 1]) { const L = []; for (let k = -1; k <= n; k++) { const Y = (k + (s > 0 ? 0.5 : 0)) * p; L.push([m + s * a, Y], [m + s * a, Y + p * 0.62], [m - s * c, Y + p * 0.62], [m - s * c, Y + p * 0.3], [m - s * a, Y + p * 0.3], [m - s * a, Y + p * 0.86], [m + s * a, Y + p * 0.86]); } bant(x, L, W * 0.062, { oluk: 0.2 }); } };
// Kuşaklardaki rumi: tırtıllı iki dalın çevrelediği gözler; fotoğraftaki kabartma gölgelerinden izlendi
SERIT.hlRumi = (x, X, W, H) => { dolu(x, X, 0, W, H, 205); for (let k = -1; k <= 3; k++) { x.save(); x.transform(0, -H / 3 / 512, -W / 256, 0, X + W, H - (k - 1) * (H / 3)); izCiz(x, HRUMI, "rgb(26,26,26)"); x.restore(); } };
// Kaide kuşağı: iki şeridin köşeli geçmesi
SERIT.hlMeander = (x, X, W, H) => { const n = 8, p = H / n, e = W * 0.34, m = X + W / 2; for (const s of [-1, 1]) { const L = []; for (let k = -1; k <= n; k++) { const Y = k * p; L.push([m - s * e, Y], [m - s * e, Y + p * 0.34], [m + s * e, Y + p * 0.5], [m + s * e, Y + p * 0.84], [m - s * e, Y + p]); } bant(x, L, W * 0.09, { oluk: 0.2 }); } for (let k = 0; k < n; k++) { bant(x, [[m - e, (k + 0.67) * p], [m + e * 0.3, (k + 0.67) * p]], W * 0.07); bant(x, [[m - e * 0.3, (k + 0.17) * p], [m + e, (k + 0.17) * p]], W * 0.07); } };
export const DAR = ["palmetli", "hlRumi", "hlDugum", "hlMeander", "burma", "gecme"], KD = DAR.length, DI = Object.fromEntries(DAR.map((s, i) => [s, i]));
// Panolar: 0 rozet, 1 damla rozet, 2 düğümlü geçme (pencere alınlığı), 3 rumi (kitâbe yerine), 4-7 mezar taşı yüzleri
const pano = () => oyma(2048, 1024, (x, W, H, r) => {
  for (let i = 0; i < 8; i++) { const X = (i % 4) * 512, Y = (i >> 2) * 512; kirp(x, X, Y, 512, 512, () => { dolu(x, X, Y, 512, 512, i > 3 ? 95 : 72); x.translate(X, Y); const cr = (e = 12) => hat(x, [[8, 8], [504, 8], [504, 504], [8, 504]], e, 235, true);
    if (i < 2) { for (const [q, e] of [[244, 14], [150, 9], [66, 9]]) { const L = []; for (let k = 0; k < 40; k++) L.push(don(256, 256, (k / 40) * PI2, q)); bant(x, L, e, { kap: true }); } for (let k = 0; k < 8; k++) { palmet(x, ...don(256, 256, (k * Math.PI) / 4, 158), (k * Math.PI) / 4, 78, i ? 3 : 5); bant(x, [don(256, 256, (k * Math.PI) / 4, 60), don(256, 256, (k * Math.PI) / 4 + 0.39, 150)], 9); bant(x, [don(256, 256, (k * Math.PI) / 4, 60), don(256, 256, (k * Math.PI) / 4 - 0.39, 150)], 9); } daire(x, 256, 256, 36, 235); }
    else if (i === 2) { for (let a = -1; a < 9; a++) for (let b = -1; b < 5; b++) { const u = a * 64, v = b * 128 + (a & 1) * 64, k = 12; bant(x, [[u + 8, v + 64], [u + 8, v + 8], [u + 56, v + 8], [u + 56, v + 120], [u - 8, v + 120]], k); bant(x, [[u + 32, v + 34], [u + 32, v + 96], [u + 78, v + 96]], k); } cr(14); }
    else if (i === 3) { dallar(x, 0, 0, 512, 512, 62, 13, r); hat(x, [[8, 256], [504, 256]], 12, 235); cr(14); }
    else if (i === 4) { const p = 128, q = p * 0.866; for (let b = -1; b < 6; b++) for (let a = -1; a < 5; a++) { const u = (a + (b & 1) * 0.5) * p, v = b * q * 1.155, L = [], S = []; for (let k = 0; k < 6; k++) L.push(don(u, v, (k * Math.PI) / 3 + 0.52, p * 0.27)); for (let k = 0; k < 12; k++) S.push(don(u, v, (k * Math.PI) / 6 + 0.52, p * (k % 2 ? 0.34 : 0.56))); bant(x, S, 9, { kap: true }); bant(x, L, 11, { kap: true }); daire(x, u, v, p * 0.14, 60); } cr(16); }
    else if (i === 5) { const L = []; for (let k = 0; k < 40; k++) L.push(don(256, 190, (k / 40) * PI2, 150)); bant(x, L, 13, { kap: true }); for (let k = 0; k < 5; k++) dal(x, ...don(256, 190, (k * PI2) / 5, 80), 60, k * 1.26, 1, 11, { n: 3 }); daire(x, 256, 190, 20, 235); hat(x, [[20, 366], [492, 366]], 11, 235); for (let k = 0; k < 4; k++) dal(x, 74 + k * 122, 436, 54, k * 2, k % 2 ? 1 : -1, 11, { n: 3 }); cr(); }
    else if (i === 6) { for (let k = 0; k < 4; k++) dal(x, 74 + k * 122, 86, 56, k, k % 2 ? 1 : -1, 12, { n: 3 }); hat(x, [[14, 168], [498, 168]], 11, 235); for (let b = 0; b < 3; b++) for (let a = 0; a < 5; a++) { const u = 52 + a * 102, v = 222 + b * 112; bant(x, [[u - 40, v], [u, v - 40], [u + 40, v], [u, v + 40]], 12, { kap: true }); bant(x, [[u - 52, v - 52], [u + 52, v + 52]], 9); bant(x, [[u + 52, v - 52], [u - 52, v + 52]], 9); } cr(); }
    else { const K = [[96, 500], [96, 250], [120, 160], [190, 90], [256, 40], [322, 90], [392, 160], [416, 250], [416, 500]]; bant(x, K, 15); for (let k = 0; k < 4; k++) { dal(x, 256 - 62, 150 + k * 100, 52, 1, 1, 11, { n: 3 }); dal(x, 256 + 62, 150 + k * 100, 52, 2.1, -1, 11, { n: 3 }); } for (const s of [48, 464]) for (let k = 0; k < 5; k++) palmet(x, s, 90 + k * 100, -Math.PI / 2, 52, 3); cr(); } }); }
}, { zemin: 72, tohum: 1335, dip: 0.55, isik: 1.15 });

// Gövde kuşağı: Fetih sûresi 1-13. Kaynak: Bekmez Yelen 2023 (sûre ve âyet aralığı); fotoğrafta okunan bölümler uyuşuyor.
const FETIH = "بسم الله الرحمن الرحيم إنا فتحنا لك فتحا مبينا ليغفر لك الله ما تقدم من ذنبك وما تأخر ويتم نعمته عليك ويهديك صراطا مستقيما وينصرك الله نصرا عزيزا هو الذي أنزل السكينة في قلوب المؤمنين ليزدادوا إيمانا مع إيمانهم ولله جنود السماوات والأرض وكان الله عليما حكيما ليدخل المؤمنين والمؤمنات جنات تجري من تحتها الأنهار خالدين فيها ويكفر عنهم سيئاتهم وكان ذلك عند الله فوزا عظيما ويعذب المنافقين والمنافقات والمشركين والمشركات الظانين بالله ظن السوء عليهم دائرة السوء وغضب الله عليهم ولعنهم وأعد لهم جهنم وساءت مصيرا ولله جنود السماوات والأرض وكان الله عزيزا حكيما إنا أرسلناك شاهدا ومبشرا ونذيرا لتؤمنوا بالله ورسوله وتعزروه وتوقروه وتسبحوه بكرة وأصيلا إن الذين يبايعونك إنما يبايعون الله يد الله فوق أيديهم فمن نكث فإنما ينكث على نفسه ومن أوفى بما عاهد عليه الله فسيؤتيه أجرا عظيما سيقول لك المخلفون من الأعراب شغلتنا أموالنا وأهلونا فاستغفر لنا يقولون بألسنتهم ما ليس في قلوبهم قل فمن يملك لكم من الله شيئا إن أراد بكم ضرا أو أراد بكم نفعا بل كان الله بما تعملون خبيرا بل ظننتم أن لن ينقلب الرسول والمؤمنون إلى أهليهم أبدا وزين ذلك في قلوبكم وظننتم ظن السوء وكنتم قوما بورا ومن لم يؤمن بالله ورسوله فإنا أعتدنا للكافرين سعيرا".split(" ");
// Altıncı yüz (Fetih 6-7) fotoğraftan izlendi; ötekiler aynı âyetlerin doğrulanmış metniyle, iki sıra kabartma.
const IZ = 5, IZS = "وأعد لهم جهنم وساءت مصيرا ولله جنود السماوات والأرض وكان الله";
const yazi = () => oyma(2048, 1248, (x) => {
  const g = FETIH.join(" ").replace("ولعنهم " + IZS, "ولعنهم |").split("|").map((s) => s.trim().split(" ")), bol = (W, n) => { const top = W.join(" ").length, L = [[]]; let s = 0; for (const k of W) { if (s >= (top * L.length) / n && L.length < n) L.push([]); L.at(-1).push(k); s += k.length + 1; } return L; }, L = [...bol(g[0], IZ * 2), [], [], ...bol(g[1], (11 - IZ) * 2)];
  const kab = (t, X, Y, en, p) => { x.save(); x.translate(X, Y); x.font = `700 ${p}px Amiri, serif`; x.textAlign = "center"; x.textBaseline = "middle"; x.direction = "rtl"; x.scale(Math.min(1.25, en / x.measureText(t).width), 1.12); for (const [a, b, v] of [[-5, 6, 34], [-3, 4, 34], [-1.5, 2, 34], [0, 0, 232]]) { x.fillStyle = `rgb(${v},${v},${v})`; x.fillText(t, a, b); } x.restore(); };
  for (let i = 0; i < 12; i++) { const X = (i % 2) * 1024, Y = (i >> 1) * 208; dolu(x, X, Y, 1024, 208, 190); dolu(x, X, Y, 1024, 9, 40); if (i === IZ) { x.save(); x.beginPath(); x.rect(X, Y, 1024, 208); x.clip(); x.translate(X, Y); x.scale(0.5, 0.5); dolu(x, 0, 0, 2048, 416, 212); izCiz(x, HYAZI, "rgb(30,30,30)"); x.restore(); } else for (const s of [0, 1]) kab(L[i * 2 + s].join(" "), X + 512, Y + 58 + s * 96, 1004, 84); }
}, { zemin: 190, tohum: 48, dip: 0.36, isik: 1 });
// Külâhın liken örtüsü: açık taş kabuğu üstünde kızıl (k = 1) ya da boz lekeler
const liken = (k) => { const [c, x] = tuval(512), r = rasgele(91 + k), Z = k ? "#b9a894" : "#aea28e"; x.fillStyle = Z; x.fillRect(0, 0, 512, 512); const L = k ? ["#8e4a35", "#9d5a3f", "#a86a4a", "#7f4433"] : ["#8b8270", "#9a8f7a", "#7d7768", "#a08a6c"], A = ["#e0d8c8", "#d6cbb8", "#ece6da"], U = ["#6d6459", "#b98a45", "#5c564c"]; const ben = (X, Y, q, f) => { x.fillStyle = f; for (const a of [-512, 0, 512]) for (const b of [-512, 0, 512]) { if (X + a < -40 || X + a > 552 || Y + b < -40 || Y + b > 552) continue; x.beginPath(); x.ellipse(X + a, Y + b, q, q * 0.7, X, 0, 7); x.fill(); } };
  for (let i = 0; i < 15000; i++) { const X = r() * 512, Y = r() * 512, g = cokGur(X / 102.4, Y / 102.4, 5), s = r(), q = 0.7 + r() ** 3 * 5; if (g + s * 0.22 > (k ? 0.53 : 0.66)) ben(X, Y, q, L[(r() * 4) | 0]); else if (r() < 0.45) ben(X, Y, q * 0.8, A[(r() * 3) | 0]); if (r() < 0.05) ben(X, Y, 0.8 + r() * 1.6, U[(r() * 3) | 0]); } return c; };

let onb = null; unutulacak(() => (onb = null));
export function hlMalzeme() {
  if (onb) return onb; const Y = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.95, ...o }), cift = ([c, k], g, tekrar = true, tam = true) => ({ map: doku(c, { tekrar, tam }), bumpMap: doku(k, { renk: false, tekrar }), bumpScale: g }), gz = gozenekDoku();
  const sic = (m) => (m.color.setRGB(1.1, 1.04, 0.95), m);
  return (onb = {
    hlTas: sic(isle(Y({ map: gz }), "tas", { uv: [4, 4], guc: 0.8, kabart: 1.2, doy: 0.1, buyut: 0.6 })), hlSilme: sic(isle(Y({ map: gz }), "tas", { uv: [4, 4], guc: 0.6, kabart: 1, doy: 0.08, buyut: 0.6 })), hlMoloz: isle(Y({ map: gz }), "moloz", { uv: [4, 4], guc: 0.9, kabart: 1.4, doy: 0.4 }),
    hlDar: sic(Y(cift(seritTuval(DAR, 256, 1024, 35, { dip: 0.52, isik: 1.2 }), 3))), hlPano: sic(Y(cift(pano(), 3, false))), hlYazi: sic(Y(cift(yazi(), 3, false))), hlLiken: Y({ map: doku(liken(1)) }), hlBoz: Y({ map: doku(liken(0)) }), hlKara: Y({ color: "#0b0a09", roughness: 1 }), hlDemir: Y({ color: "#241f1c", roughness: 0.55, metalness: 0.4 }), hlOt: Y({ roughness: 1 }), hlAhsap: Y({ color: "#8a7458", roughness: 0.9 }),
    ...dogaMalzeme(), ...hlIcMalzeme(gz)
  });
}

export function halimeHatun(S) {
  const Z0 = S.ham(...C) + 0.02, G = Z0 + HL.KAIDE, n0 = yon(A0), t0 = [-n0[1], n0[0]], P = (u, d) => [C[0] + n0[0] * d + t0[0] * u, C[1] + n0[1] * d + t0[1] * u], icOl = (X, Y) => { const x = X - C[0], y = Y - C[1]; return [x * t0[0] + y * t0[1], x * n0[0] + y * n0[1]]; };
  const dik = (a, b, c, d) => ccw([P(a, c), P(b, c), P(b, d), P(a, d)]), K0 = HL.SU - 0.68, K1 = HL.SU + 0.68, TD = 10.6, TU = 4.2, KX = -7.4; let alt = false, sonKat = 0;
  // Zemin: kuzeyde teras hizasına yükselir, mezar odası ve girişi oyulur
  const yer = (x, y, h) => { const [u, d] = icOl(x, y), q = Math.hypot(u, d); if (q < 0.01) return Z0; if (Math.abs(u) < 3.25 && Math.abs(d) < 3.25) return G + HL.KRIPT - 0.35; if (u < -3 && u > KX - 0.1 && d > K0 - 0.3 && d < K1 + 0.3) return G - 2.95; const k = 1.35 * yum(1, 6.5, d) * (1 - yum(12, 42, q)) * (1 - yum(9, 20, Math.abs(u))) - 0.0; return Z0 + (h - Z0) * yum(14, 48, q) + k; };
  const ici = (u, d, A) => { for (let i = 0; i < 12; i++) { const n = yon(i * 30 * DR); if (-n[0] * u + n[1] * d > A) return false; } return true; };
  const serbest = (X, Y) => { const [u, d] = icOl(X, Y);
    if (u < -2.6 && u > KX - 1 && Math.abs(d - HL.SU) < 0.32) { alt = true; sonKat = u < KX + 0.2 ? -2.3 : HL.KRIPT + 0.2; return u < -3.6 || Math.abs(d - HL.SU) < 0.2; }
    if (Math.abs(u) < TU - 0.5 && d > AP + 0.25 && d < TD - 0.4) { alt = false; sonKat = HL.TER; return true; } if (Math.abs(u) < 0.9 && d >= TD - 0.4 && d < TD + 1.6) { alt = false; sonKat = HL.TER - 0.3 * (d - TD + 0.4); return true; }
    if (alt) { sonKat = HL.KRIPT; if (Math.max(Math.abs(u), Math.abs(d)) < 2.4) return !(u > 0.75 && d < -0.6); } else { if (ici(u, d, HL.IC - 0.35)) { sonKat = 0.04; return true; } if (Math.abs(u) < 0.16 && d > 2 && d < 4.1) { sonKat = 0.08; return true; } }
    if (Math.max(Math.abs(u), Math.abs(d)) < HL.KB + 0.25 || (Math.abs(u) < TU + 0.3 && d > 3 && d < TD + 0.3)) return false; if (u < -3.5 && u > KX - 0.1 && Math.abs(d - HL.SU) < 1.2) return false; return undefined; };
  const o = {
    merkez: C, yari: 5, on: n0, serbest, get icKat() { return G + sonKat; }, tepe: HL.KAIDE + 13.5, icMerkez: C, C, G, Z0, P, T: P, icOl, TD, TU, KX, K0, K1, dolu: [dik(-HL.KB, HL.KB, -HL.KB, HL.KB), dik(-TU, TU, 3.7, TD), dik(KX, -3.7, K0 - 0.35, K1 + 0.35)], yer, yama: { m: P(-1, 2), y: 15 },
    sil: (b) => Math.hypot(b.m[0] - C[0], b.m[1] - C[1]) < 9 || Math.hypot(b.m[0] - 23, b.m[1] + 37) < 16 || /Halime/i.test(b.ad || ""), alan: [],
    agac: [], vakit: "sabah", bakis: { u: yon(64 * DR), e: 0.1, d: 25 }, yuru: [...P(1.2, 15), ...C], engeller: [], icMalzeme: hlMalzeme, icCanli: (K, sahne) => hlCanli(o, S, K, sahne)
  };
  const WG = (u, d, h) => [...P(u, d), G + h], Wz = (u, d, k) => { const p = P(u, d); return [...p, S.h(...p) + k]; };
  o.ziyaret = () => [
    { yol: [Wz(-13, 17, 2.2), Wz(-9.5, 13.5, 1.9)], bak: WG(0, 0, 4.6), ad: "Halime Hatun Kümbeti", yazi: "Gevaş'taki Selçuklu mezarlığının doğusunda, Van Gölü'ne bakan yamaçta durur. Ahlat kümbetleri gibi iki katlıdır: üstte türbe odası, altta mezar odası." },
    { yol: [WG(1.4, 12, 1.5), WG(0.5, 9.2, 1.35)], bak: WG(0, 3.7, 2.2), ad: "Kapı", yazi: "Kapının üstündeki kitâbe, kümbetin Eylül 1335'te Melik İzzettin tarafından yaptırıldığını bildirir. Metni harfi harfine bulunamadığından burada yerine bezeme çizildi." },
    { yol: [WG(-1, 8, 1.3), WG(-2.9, 7.6, 1.5)], bak: WG(-1.9, 3.1, 5.2), ad: "Fetih sûresi", yazi: "Külâhın altında gövdeyi saran yazı kuşağı Fetih sûresinin ilk on üç âyetidir. Kuşağın altında ve üstünde kıvrık dallar uzanır." },
    { yol: [WG(-1.2, 7, 1.35), WG(0, 5, 1.35), WG(0, 2.6, 1.6), WG(0.6, 1.9, 1.6)], bak: WG(-0.7, -2.6, 2), ad: "İçeride", yazi: "On iki kenarlı oda bütünüyle sadedir. Tek süsü, kubbeye geçişte köşelere oyulmuş küçük yelpaze motifleridir." },
    { yol: [Wz(-10.5, 2.2, 1.9), Wz(-10.2, 1.0, 1.8)], bak: WG(-3.7, 0.2, 1.6), ad: "Doğu penceresi", yazi: "Kapının ve üç pencerenin üstü mukarnaslıdır. Pencerelerin arasındaki sekiz yüzde, uçları yelpazeli birer dar niş vardır." },
    { yol: [Wz(-9.4, 1.72, 1.7), WG(-6, 1.72, -1), WG(-3.4, 1.72, -1.35), WG(-1.6, 1.3, -1.25)], bak: WG(2.2, -1.9, -2.3), ad: "Mezar odası", yazi: "Kaidenin doğusundaki alçak kapıdan inilir. Tonozlu odanın köşesinde, başında küçük yazısız taşlar bulunan kabir yer alır." },
    { yol: [Wz(-3, -12.5, 1.9), Wz(-1, -11.6, 1.8)], bak: WG(0, -3.7, 2.6), ad: "Ustanın adı", yazi: "Güney penceresinin üstünde ustanın adı yazılıdır: Ahlatlı Pehlivan oğlu Esed. Burada da yazının yerine bezeme çizildi." },
    { yol: [Wz(13, 6, 2), Wz(17, 9, 2)], bak: Wz(34, 3, 1.6), ad: "Selçuklu mezarlığı", yazi: "Uzun şâhideler 14. ve 15. yüzyıllarda yontulmuştur. Üzerlerini yıldızlar, geçmeler ve kıvrık dallar kaplar; arkada Artos Dağı yükselir." }
  ];
  o.insan = () => [[...P(3, 13.4), S.h(...P(3, 13.4)), C, "dua", "amca"], [...P(-3.6, 13.2), S.h(...P(-3.6, 13.2)), C, "bagli", "hanim"]];
  const serp = S.serpistir; S.serpistir = function (b) { const d = serp.call(this, b); d.tas = []; d.yeni = []; for (const t of ["cinar", "servi", "cam"]) d.agac[t] = d.agac[t].filter((q) => Math.hypot(q[0] - C[0], q[1] - C[1]) > 85); return d; };
  o.yap = () => { kaide(); for (let i = 0; i < 12; i++) yuz(i); kulah(); hlIc(S, o); hlCevre(S, o); normalOnar(S, /^(hl|icHl|dg)/); };

  const Y = (a) => S.b(a), r = rasgele(1335), ts = (k = 1, L = TAS) => kar(L[(r() * L.length) | 0], (0.93 + r() * 0.13) * k), gonye = (M, A) => (u, h, d = 0) => M(u * (1 + d / A), h, d), q4 = (ad, M, u0, u1, h0, h1, d, c, uv) => Y(ad).dort(M(u0, h0, d), M(u1, h0, d), M(u1, h1, d), M(u0, h1, d), uv || [u0 / 4, h0 / 4, u1 / 4, h0 / 4, u1 / 4, h1 / 4, u0 / 4, h1 / 4], c), dar = (M, yol, en, d, k, c, s) => kusakYol(Y("hlDar"), M, yol, en, d, DI[k], KD, c, s);
  const hucre = (i) => { const X = i % 4, Z = 1 - (i >> 2); return (s, t) => [(X + 0.01 + 0.98 * s) / 4, (Z + 0.01 + 0.98 * t) / 2]; };
  const ref = (M, L, D0, D1, c, k = 0.75) => { for (let i = 1; i < L.length; i++) { const [a, b] = [L[i - 1], L[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]) / 4; Y("hlTas").dort(M(...a, D0), M(...b, D0), M(...b, D1), M(...a, D1), [0, 0, l, 0, l, 0.08, 0, 0.08], kar(c, k)); } }; // yol boyunca derinlik yüzü

  /* ================= Kaide ================= */
  function kaide() {
    const ut = -0.38, dip = -2.95, RT = (AP + 0.02) / Math.cos(15 * DR), ku = (a) => { const n = yon(A0 + a * DR); return [C[0] + n[0] * RT, C[1] + n[1] * RT, G + ut]; }, ks = (a) => { const n = yon(A0 + a * DR), q = HL.KB * Math.SQRT2; return [C[0] + n[0] * q, C[1] + n[1] * q, G + dip]; }, n = 7, H = Array.from({ length: n + 1 }, (_, i) => i / n), hk = (h) => (h - dip) / (ut - dip);
    const yuzey = (a, b, p, q, egik, delik = []) => { const L = (s, t, k) => s.map((v, i) => v + (t[i] - v) * k), la = Math.hypot(b[0] - a[0], b[1] - a[1]), lq = Math.hypot(q[0] - p[0], q[1] - p[1]), v = [b[0] - a[0] || q[0] - p[0], b[1] - a[1] || q[1] - p[1]], l = Math.hypot(...v), nn = [v[1] / l, -v[0] / l]; const M = (u, h, d = 0) => { const s = L(a, p, h), e = L(b, q, h), w = Math.hypot(e[0] - s[0], e[1] - s[1]) || 1e-6, m = L(s, e, u / w + 0.5); return [m[0] + nn[0] * d, m[1] + nn[1] * d, m[2]]; };
      tasDuvar(Y("hlTas"), M, H, (h) => { const w = (la + (lq - la) * h) / 2; return [-w, w]; }, { r, en: [0.5, 1.1], g: 0.0018, gu: 0.005, dd: 0.01, kal: (j, z) => z() * 0.008, delik, renk: (j, z, u, h) => { const p = M(u, h), g = cokGur(p[0] * 0.8 + 7, p[1] * 0.8 + p[2] * 0.9, 3); return egik ? kat(kat(ts(1, BEYAZ), TAS[2], 0.3), LIKEN[3], Math.max(0, Math.min(0.8, (g + (z() - 0.5) * 0.1 - 0.5) * 7))) : kat(ts(0.98), BEYAZ[1], g > 0.5 ? 0.45 : 0.1); } }); return M; };
    for (let k = 0; k < 4; k++) { const e = k * 90, dl = k ? [{ u0: -0.09, u1: 0.09, alt: hk(-1.78), ust: (u) => hk(-1.3 + 0.07 * Math.sqrt(Math.max(0, 1 - (u / 0.09) ** 2))) }] : []; if (k === 1) dl.push({ u0: HL.SU - 0.32, u1: HL.SU + 0.32, alt: -9, ust: (u) => hk(-1.55 + 0.12 * Math.sqrt(Math.max(0, 1 - ((u - HL.SU) / 0.32) ** 2))) });
      const M = yuzey(ks(e + 45), ks(e - 45), ku(e + 15), ku(e - 15), false, dl); yuzey(ks(e + 45), ks(e + 45), ku(e + 45), ku(e + 15), true); yuzey(ks(e + 45), ks(e + 45), ku(e + 75), ku(e + 45), true);
      if (k) { const m = (u, h, d) => M(u, hk(h), d), L = [[0.13, -1.86], [0.13, -1.34], [0.1, -1.26], [0, -1.19], [-0.1, -1.26], [-0.13, -1.34], [-0.13, -1.86]]; profil(Y("hlSilme"), m, L, [[0.02, 0, 0.6], [0.01, 0.025], [-0.02, 0.035, 1.05], [-0.05, 0.03], [-0.065, 0, 0.6]], ts(1.05)); ref(m, [[0.09, -1.78], [0.09, -1.3], [0, -1.23], [-0.09, -1.3], [-0.09, -1.78], [0.09, -1.78]], -0.9, 0, TAS[1], 0.55); } }
    // Gövdenin altındaki kalın silme, kıvrık dal ve geçme kuşağı
    for (let i = 0; i < 12; i++) { const M = gonye(duzM(C, A0 + i * 30 * DR, AP, G), AP), w = W12, X = i ? [[-w, w]] : [[-w, -0.4], [0.4, w]]; for (const [a, b] of X) { const z = ts(); dar(M, [[a, -0.4], [b, -0.4]], 0.13, 0.05, "hlMeander", ts(1.05), { s0: i }); dar(M, [[a, -0.25], [b, -0.25]], 0.13, 0.06, "hlRumi", ts(1.05), { s0: i }); profil(Y("hlSilme"), M, [[a, -0.42], [b, -0.42]], [[-0.02, 0, 0.6], [-0.01, 0.055], [0.02, 0.055]], z); profil(Y("hlSilme"), M, [[a, -0.27], [b, -0.27]], [[0, 0.045, 0.6], [0.005, 0.07], [0.02, 0.07], [0.025, 0.05, 0.7]], z); profil(Y("hlSilme"), M, [[a, -0.12], [b, -0.12]], [[0, 0.05, 0.6], [0.005, 0.1, 0.8], [0.03, 0.125, 0.95], [0.065, 0.13, 1.05], [0.095, 0.105, 1.1], [0.12, 0, 1]], z); } if (!i) { q4("hlTas", M, -0.4, 0.4, -0.45, 0.04, 0.06, ts()); q4("hlTas", M, -0.4, 0.4, 0, 0.04, 0.06, ts()); Y("hlTas").dort(M(-0.4, 0.04, 0.06), M(0.4, 0.04, 0.06), M(0.4, 0.04, -0.3), M(-0.4, 0.04, -0.3), [0, 0, 0.2, 0, 0.2, 0.1, 0, 0.1], ts()); } }
  }

  /* ================= On iki yüz ================= */
  // Yonca kemer: W yarı genişlik, tepe T
  function yonca(W, T) { const s = T - 0.7, q = 0.15, L = [[W, 0.03], [W, s]]; for (let k = 1; k <= 5; k++) { const t = (k / 5) * 1.571; L.push([W - q + q * Math.cos(t), s + q * Math.sin(t)]); } const a = W - q - 0.05, b = T - s - q - 0.07; for (let k = 0; k <= 9; k++) { const t = (k / 9) * 1.17; L.push([a * Math.cos(t), s + q + b * Math.sin(t)]); } const x = L.at(-1)[0]; L.push([x, T], [-x, T]); return [...L, ...L.slice(0, -2).reverse().map(([u, h]) => [-u, h])]; }
  const ustu = (L) => (u) => { const x = Math.abs(u); let m = 0; for (let i = 1; i < L.length; i++) { const [a, b] = L[i - 1], [c, d] = L[i]; if (Math.max(a, c) >= x - 1e-6 && Math.min(a, c) <= x + 1e-6) m = Math.max(m, Math.abs(a - c) < 1e-5 ? Math.max(b, d) : b + ((d - b) * (x - a)) / (c - a)); } return m; };
  const SR = [0, 0.4, 0.82, 1.22, 1.62, 2.02, 2.44, 2.84, 3.26, 3.66, 4.08, 4.52, 4.95];
  function yuz(i) {
    const M = gonye(duzM(C, A0 + i * 30 * DR, AP, G), AP), w = W12, ac = i % 3 === 0, W = ac ? 0.76 : 0.66, T = ac ? 4.62 : 4.5, L = yonca(W, T), f = ustu(L), D = -0.055, ic = (u, h, d = 0) => M(u, h, D + d), sr = () => ts(r() < 0.08 ? 1.12 : 1);
    tasDuvar(Y("hlTas"), M, SR, () => [-w, w], { r, en: [0.45, 0.9], g: 0.0018, gu: 0.002, dd: 0.008, delik: [{ u0: -W, u1: W, alt: 0.03, ust: f }], renk: sr });
    ref(M, L, D, 0, TAS[1], 0.7); profil(Y("hlSilme"), M, L, [[0.004, D, 0.6], [0.0, 0.0, 0.8], [-0.012, 0.022, 1.02], [-0.045, 0.022, 1.05], [-0.055, 0, 0.6]], ts(1.02));
    const HN = ac ? [...[{ u0: -0.335, u1: 0.335, alt: -9, ust: () => 1.62 }, { u0: -0.36, u1: 0.36, alt: 1.6, ust: () => 2.5 }, { u0: -0.24, u1: 0.24, alt: 2.5, ust: () => 2.9 }, { u0: -0.09, u1: 0.09, alt: 2.9, ust: () => 3.22 }].reverse()] : [{ u0: -0.2, u1: 0.2, alt: 0.75, ust: (u) => 3.35 + Math.sqrt(Math.max(0, 0.04 - u * u)) }];
    tasDuvar(Y("hlTas"), ic, [-0.02, ...SR.slice(1, 11), T + 0.03], () => [-W, W], { r, en: [0.3, 0.7], g: 0.0018, gu: 0.002, dd: 0.008, delik: HN, renk: sr });
    // Tepedeki rozet
    const roz = (u, h, q, k, d = 0.012, sivri = 0) => { const g = hucre(k), N = 20, z = ts(1.1); for (let e = 0; e < N; e++) { const nk = (t) => { const s = Math.sin(t), uz = sivri && s > 0.8 ? 1 + sivri * ((s - 0.8) / 0.2) ** 2 : 1; return [q * Math.cos(t), q * s * uz]; }, A = nk((e / N) * PI2), Bn = nk(((e + 1) / N) * PI2), uv = ([a, b]) => g(0.5 + (a / q) * 0.49, 0.5 + Math.min(1, b / q) * 0.49); Y("hlPano").dort(ic(u, h, d + 0.012), ic(u + A[0], h + A[1], d), ic(u + Bn[0], h + Bn[1], d), ic(u, h, d + 0.012), [...uv([0, 0]), ...uv(A), ...uv(Bn), ...uv([0, 0])], z); Y("hlSilme").dort(ic(u + A[0] * 1.06, h + A[1] * 1.06, 0), ic(u + Bn[0] * 1.06, h + Bn[1] * 1.06, 0), ic(u + Bn[0], h + Bn[1], d), ic(u + A[0], h + A[1], d), [0, 0, 0.02, 0, 0.02, 0.01, 0, 0.01], kar(z, 0.7)); } };
    if (!ac) {
      roz(0, 4.2, 0.115, 0, 0.03); const z = () => ts(1.08); for (const e of [-1, 1]) dar(ic, [[e * 0.5, 0.35], [e * 0.5, 3.95]], e * 0.19, 0.01, "hlDugum", z()); dar(ic, [[0.5, 3.95], [-0.5, 3.95]], 0.19, 0.01, "hlDugum", z()); dar(ic, [[-0.5, 0.35], [0.5, 0.35]], 0.19, 0.012, "hlDugum", z());
      profil(Y("hlSilme"), ic, [[0.5, 0.35], [0.5, 3.95], [-0.5, 3.95], [-0.5, 0.35]], [[0, 0.01, 0.6], [-0.006, 0.026], [-0.025, 0.026], [-0.03, 0, 0.6]], ts(), { kapali: true });
      // Üçgen kesitli niş, iki ucunda yelpaze
      const q = 0.2, DN = -0.26, h0 = 0.95, h1 = 3.35; for (let j = 0; j < 6; j++) { const a = h0 + ((h1 - h0) * j) / 6 - (j ? 0 : 0.03), b = h0 + ((h1 - h0) * (j + 1)) / 6 + (j < 5 ? 0 : 0.03), c = ts(0.98); for (const e of [-1, 1]) Y("hlTas").dort(...(e < 0 ? [ic(-q, a), ic(0, a, DN), ic(0, b, DN), ic(-q, b)] : [ic(0, a, DN), ic(q, a), ic(q, b), ic(0, b, DN)]), [0, a / 4, 0.08, a / 4, 0.08, b / 4, 0, b / 4], kar(c, e < 0 ? 0.92 : 1)); }
      for (const e of [-1, 1]) ag(Y("hlSilme"), (a, b) => { const t = (a / 28) * Math.PI, s = 0.03 + (b / 6) * 1.03, y = s * (1 - 0.05 * Math.abs(Math.sin(t * 7)) * s); return ic(q * Math.cos(t) * y, (e > 0 ? h1 : h0) + e * q * Math.sin(t) * y, DN * Math.max(0, 1 - s ** 1.5) - 0.004 - 0.03 * Math.abs(Math.sin(t * 7)) * Math.sin(Math.PI * Math.min(1, s))); }, 28, 6, (a, b) => kar(TAS[2], 0.62 + 0.42 * (1 - Math.abs(Math.sin((a / 28) * Math.PI * 7))) * (b / 6) + 0.05));
      for (let k = 0; k < 10; k++) { const a = -q + (k * q) / 5, b = a + q / 5, y = (u) => h0 - Math.sqrt(Math.max(0, q * q - u * u)); Y("hlTas").dort(ic(a, 0.75), ic(b, 0.75), ic(b, y(b)), ic(a, y(a)), [a / 4, 0, b / 4, 0, b / 4, 0.03, a / 4, 0.03], TAS[2]); }
    } else {
      // Tepe rozeti kare çıkmanın içinde
      profil(Y("hlSilme"), M, [[0.2, 4.1], [0.2, 4.56], [-0.2, 4.56], [-0.2, 4.1]], [[0, D, 0.6], [0, 0.03, 0.9], [-0.04, 0.035, 1.05], [-0.05, 0, 0.6]], ts()); roz(0, 4.27, 0.165, 0, 0.06);
      const DP = -0.1, DM = -0.4, yan = i === 3 || i === 9, bw = yan ? 0.17 : 0.13, X = 0.7, z = () => ts(1.08), kus = yan ? "palmetli" : "hlRumi"; for (const e of [-1, 1]) dar(ic, [[e * X, 0.35], [e * X, 3.85]], e * bw, 0.012, kus, z()); dar(ic, [[X, 3.85], [-X, 3.85]], bw, 0.012, kus, z());
      profil(Y("hlSilme"), ic, [[X, 0.35], [X, 3.85], [-X, 3.85], [-X, 0.35]], [[0, 0.012, 0.6], [-0.006, 0.03], [-0.025, 0.03], [-0.032, 0, 0.6]], ts()); profil(Y("hlSilme"), ic, [[X - bw, 0.35], [X - bw, 3.85 - bw], [-X + bw, 3.85 - bw], [-X + bw, 0.35]], [[0.022, 0, 0.6], [0.016, 0.022], [0, 0.022], [-0.004, 0.012, 0.7]], ts());
      roz(0, 3.43, 0.095, 1, 0.022, 0.55); for (const e of [-1, 1]) { roz(e * 0.36, 3.03, 0.085, 1, 0.022, 0.55); roz(e * 0.45, 2.63, 0.06, 0, 0.02); }
      // Mukarnaslı kavsara
      const tr = [[0.36, 1.66, 2.1, DM, -0.27, 3, 1.5], [0.36, 2.1, 2.5, -0.27, -0.15, 4, 0], [0.24, 2.5, 2.9, -0.15, -0.05, 3, 1.5], [0.09, 2.9, 3.22, -0.05, 0, 1, 0]]; for (const [q, a, b, d0, d1, n, dl] of tr) { gozler(ag, Y("hlSilme"), ic, -q, q, (2 * q) / n, a, b, d0, d1, () => ts(1.02), { ek: 0.06, w: 0.9, n: 9, m: 8, dilim: dl }); }
      const K = [[0.36, 1.62], [0.36, 2.5], [0.24, 2.5], [0.24, 2.9], [0.09, 2.9], [0.09, 3.22], [0, 3.27], [-0.09, 3.22], [-0.09, 2.9], [-0.24, 2.9], [-0.24, 2.5], [-0.36, 2.5], [-0.36, 1.62]]; ref(ic, K, DM, 0, TAS[1], 0.7);
      // Alınlık levhası, yan sütunceler ve açıklık
      { const g = hucre(yan ? 2 : 3); q4("hlPano", ic, -0.335, 0.335, 1.31, 1.62, DP, ts(1.08), [...g(0, 0.25), ...g(1, 0.25), ...g(1, 0.72), ...g(0, 0.72)]); Y("hlTas").dort(ic(-0.36, 1.62, DP), ic(0.36, 1.62, DP), ic(0.36, 1.66, DM), ic(-0.36, 1.66, DM), [0, 0, 0.17, 0, 0.17, 0.08, 0, 0.08], ts()); }
      for (const e of [-1, 1]) { if (yan) dar(ic, [[e * 0.47, 0.35], [e * 0.47, 2.5]], e * 0.1, 0.01, "gecme", z()); else sutun(S, "hlDar", ic(e * 0.41, 0, 0.0).slice(0, 2), 0.045, G + 0.35, G + 2.5, DI.burma, KD, ts(1.05), { n: 10 }); }
      const ay = [[0.335, 0.04], [0.335, 1.18], [0.24, 1.29], [-0.24, 1.29], [-0.335, 1.18], [-0.335, 0.04]]; ref(ic, [[0.335, 0.04], [0.335, 1.62]], DP, 0, TAS[2], 0.75); ref(ic, [[-0.335, 1.62], [-0.335, 0.04]], DP, 0, TAS[2], 0.75); ref(ic, ay, -0.9, DP, TAS[2], 0.6); for (const e of [-1, 1]) Y("hlTas").dort(ic(e * 0.335, 1.18, DP), ic(e * 0.335, 1.32, DP), ic(e * 0.24, 1.32, DP), ic(e * 0.24, 1.29, DP), [0, 0, 0.02, 0, 0.02, 0.02, 0, 0.02], TAS[2]); q4("hlTas", ic, -0.24, 0.24, 1.28, 1.32, DP, TAS[2]);
      Y("hlTas").dort(ic(-0.335, 0.05, 0.05), ic(0.335, 0.05, 0.05), ic(0.335, 0.05, -0.95), ic(-0.335, 0.05, -0.95), [0, 0, 0.17, 0, 0.17, 0.25, 0, 0.25], ts()); if (i) { const d = DP - 0.12; for (let k = 0; k <= 5; k++) cubuk(S, "hlDemir", ic(-0.33 + k * 0.132, 0.05, d), ic(-0.33 + k * 0.132, k === 0 || k === 5 ? 1.18 : 1.29, d), 0.011, B, 5); for (let k = 1; k <= 7; k++) { cubuk(S, "hlDemir", ic(-0.335, 0.05 + k * 0.155, d), ic(0.335, 0.05 + k * 0.155, d), 0.011, B, 5); } }
    }
    /* Kuşaklar */
    const bn = (h, en, k, d) => dar(M, [[-w, h], [w, h]], en, d, k, ts(1.06), { s0: i * 0.7 }), sl = (h, d) => profil(Y("hlSilme"), M, [[-w, h], [w, h]], [[0, 0, 0.6], [0.006, d, 0.85], [0.035, d, 1.05], [0.045, 0, 1]], ts());
    bn(4.95, 0.23, "hlRumi", 0.02); sl(5.18, 0.045); sl(5.63, 0.045); bn(5.68, 0.24, "hlRumi", 0.02); sl(5.92, 0.05);
    { const s = i % 2, t = 5 - (i >> 1); q4("hlYazi", M, -w, w, 5.225, 5.63, 0.015, ts(1.08), [s / 2 + 0.001, t / 6 + 0.002, s / 2 + 0.499, t / 6 + 0.002, s / 2 + 0.499, (t + 1) / 6 - 0.002, s / 2 + 0.001, (t + 1) / 6 - 0.002]); }
    const n = 9, z = () => ts(1); gozler(ag, Y("hlSilme"), M, -w, w, (2 * w) / n, 5.965, 6.14, 0.02, 0.09, z, { ek: 0.05, w: 0.6, n: 7, m: 5, yay: 0.1 }); for (let k = 0; k <= n; k++) { const a = Math.max(-w, -w + (2 * w * (k - 0.5)) / n), b = Math.min(w, -w + (2 * w * (k + 0.5)) / n); if (b - a > 0.02) goz(ag, Y("hlSilme"), M, a, b, 6.14, 6.42, 0.07, 0.2, z(), { ek: 0.1, w: 0.74, n: 9, m: 8, yay: 0.6, tepe: 0.95 }); }
    tasDuvar(Y("hlTas"), (u, h, d) => M(u, h, d + 0.2), [6.42, 6.56], () => [-w, w], { r, en: [0.4, 0.8], g: 0.001, gu: 0.002, dd: 0.008, renk: () => ts(0.98) });
  }

  /* ================= Külâh ================= */
  function kulah() {
    const AK = AP + 0.33, H0 = 6.56, HK = 6.9, BO = Math.hypot(AK, HK), ns = 13, cs = HK / BO, sn = AK / BO, gen = (s) => AK * T15 * Math.max(0, 1 - s / BO);
    const MF = (i) => { const a = A0 + i * 30 * DR, n = yon(a), t = [-n[1], n[0]]; return (u, s, d = 0) => { const q = AK * (1 - s / BO) + d * cs; return [C[0] + n[0] * q + t[0] * u, C[1] + n[1] * q + t[1] * u, G + H0 + s * cs + d * sn]; }; }, F = Array.from({ length: 12 }, (_, i) => MF(i));
    const H = Array.from({ length: ns + 1 }, (_, i) => (BO * i) / ns); H[ns] = BO - 0.05;
    for (let i = 0; i < 12; i++) { const M = F[i], KZ = i > 1 && i < 8; tasDuvar(Y(KZ ? "hlLiken" : "hlBoz"), M, H, (s) => { const q = gen(s); return [-q, q]; }, { r, en: (j) => (j < 8 ? [0.45, 0.95] : [0.25, 0.6]), g: 0.0025, gu: 0.0025, dd: 0.014, kal: (j, z) => z() * 0.012, renk: (j, z, u, s) => { const p = M(u, s), g = cokGur(p[0] * 0.55 + 3, p[1] * 0.55 + p[2] * 0.6, 3); return kar(KZ ? [0.9, 0.82, 0.75] : [0.78, 0.75, 0.68], 0.8 + 0.36 * g + z() * 0.1); } });
      Y("hlTas").dort(M(-gen(0), 0, 0), M(gen(0), 0, 0), M(W12 * 0.98, 0.04, -0.3), M(-W12 * 0.98, 0.04, -0.3), [0, 0, 0.5, 0, 0.5, 0.08, 0, 0.08], kar(TAS[1], 0.7)); const e = duzM(C, A0 + i * 30 * DR, AK, G); Y("hlTas").dort(e(-AK * T15, H0 - 0.13), e(AK * T15, H0 - 0.13), e(AK * T15, H0 + 0.01), e(-AK * T15, H0 + 0.01), [0, 0, 0.5, 0, 0.5, 0.03, 0, 0.03], ts(0.95, LIKEN)); const f = duzM(C, A0 + i * 30 * DR, AP, G); Y("hlTas").dort(f(-W12, H0 - 0.13, 0.15), f(W12, H0 - 0.13, 0.15), e(AK * T15, H0 - 0.13), e(-AK * T15, H0 - 0.13), [0, 0, 0.5, 0, 0.5, 0.05, 0, 0.05], kar(TAS[1], 0.55)); }
    // Şaşırtmalı kemer çıtaları: q yüz birimi, komşu yüze taşar
    const MC = (q, s, d) => { const i = Math.round(q), u = (q - i) * 2 * gen(s); return F[((i % 12) + 12) % 12](-u, s, d); }, cz = (L, k, c) => { for (let e = 1; e < L.length; e++) { const [a, b] = [L[e - 1], L[e]], ka = Math.floor(Math.min(a[0], b[0]) + 0.5) + 0.5; if (ka > Math.min(a[0], b[0]) + 1e-4 && ka < Math.max(a[0], b[0]) - 1e-4) { const t = (ka - a[0]) / (b[0] - a[0]), m = [ka, a[1] + (b[1] - a[1]) * t]; cubuk(S, "hlSilme", MC(a[0], a[1], 0.02), MC(m[0], m[1], 0.02), k, c, 6); cubuk(S, "hlSilme", MC(m[0], m[1], 0.02), MC(b[0], b[1], 0.02), k, c, 6); } else cubuk(S, "hlSilme", MC(...a, 0.02), MC(...b, 0.02), k, c, 6); } };
    const KT = [0.35, 1.75, 3.05, 4.25, 5.3, 6.2]; for (let k = 0; k < 5; k++) { const s0 = KT[k], s1 = KT[k + 1] + 0.18, h = s1 - s0; for (let i = 0; i < 12; i++) { const m = i + (k % 2 ? 0.5 : 0), L = [[0.5, 0], [0.5, 0.36], [0.47, 0.5], [0.4, 0.58], [0.35, 0.6], [0.34, 0.7], [0.27, 0.84], [0.15, 0.93], [0, 1]]; const c = i > 1 && i < 8 ? kar(ts(1, LIKEN), 0.72 + r() * 0.3) : ts(0.8 + r() * 0.15, GRI); for (const e of [-1, 1]) cz(L.slice(k ? 1 : 0).map(([a, b]) => [m + e * a, s0 + b * h]), 0.038 - k * 0.002, c); } }
    S.torna("hlSilme", C, [[0.14, G + H0 + HK - 0.22], [0.15, G + H0 + HK - 0.1], [0.08, G + H0 + HK], [0.01, G + H0 + HK + 0.06]], 12, BEYAZ[2]); const OT = T_(["#8d8447", "#a3954f", "#6f7a3a", "#b98d5c"]); for (let k = 0; k < 40; k++) { const i = (r() * 12) | 0, s = H[1 + ((r() * 9) | 0)]; ot(Y("hlOt"), F[i]((r() * 2 - 1) * gen(s), s, 0.01), 0.1 + r() * 0.35, r, OT, 6); }
  }
  return o;
}
