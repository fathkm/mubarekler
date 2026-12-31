// SULTAN MESUD TÜRBESİ (Amasya): eyvan biçimli Selçuklu türbesi. Kesme taş ön cephe, basık büyük kemer, onun içinde ikinci taçkapı ve iki kemerli pencere
// Dayanak: OpenStreetMap yapı sınırı (10,5 x 11 m), Commons fotoğrafları (Dosseman CC BY-SA 4.0, Ingeborg Simon CC BY-SA 3.0). Yükseklikler cephe enine oranla fotoğraftan çözüldü.
// Yerel eksen K(a, b): başlangıç yapının ortası, a cepheye bakana göre sağa (batıya), b cephenin baktığı kuzeye, metre.
import { komsuRenk } from "./bulut-d-cevre.js";
import * as THREE from "three";
import { renk, B, ccw } from "./yapi.js";
import { doku, rasgele, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { cubuk } from "./hudayi.js";
import { yuz, yum, sekilN, dortN, blok, eskit } from "./bursa-ortak.js";
import { tasDuvar as tasDuvarDuz, profil, ag } from "./uc-kumbetler-orgu.js";
import { tufDoku } from "./bulut-d-ortak.js";
import { smCevre } from "./sultan-mesud-cevre.js";
import { kabaOrgu } from "./bulut-d-tas32.js";
const tasDuvar = kabaOrgu(tasDuvarDuz, 0.05, { T: 0.14 }); // taşlar tek tek taşar

const T_ = (L) => L.map((c) => renk(c)), kar = (c, k) => c.map((v) => v * k), PI = Math.PI;
export const FD = [-0.98768, 0.15648], FN = [0.15648, 0.98768], ON = 5.5; // cephe boyu, cephe dikmesi, cephe düzlemi
const TAS = T_(["#ab9983", "#a3917b", "#b19f89", "#9e8c77", "#a89680", "#a5937d", "#b3a18b"]), ACIK = T_(["#aea18f", "#a69987", "#b4a795", "#a39583"]), KIR = T_(["#978775", "#8f7f6d", "#9e8e7b", "#897968"]), ISLI = T_(["#6e6154", "#77695b", "#655a4f", "#807263"]), SIVA = renk("#9a8f80"), AHS = renk("#74492d");
const R0 = 4.67, CY = 0.3, R1 = R0 + 0.42, KS = 2.85, KD = 3.2, ES = 2.02, DR = 1.15, BW = 1.6, BH = 4.62, GW = 0.93, GH = 3.62, KG = 1.22; // kemer yarıçapları, açıklık, eşik, eyvan derinliği, iç taçkapı yarı eni ve boyu, geçit
const HC = 8.08, CW = 4.86;

const cz = (x, p, r, w, kapa) => { x.strokeStyle = r; x.lineWidth = w; x.beginPath(); p.forEach((q) => x.lineTo(...q)); if (kapa) x.closePath(); x.stroke(); };
const CIZ = {
  benek() { // gözenekli andezit yüzey; renk köşe noktalarından gelir
    const n = 512, [c, x] = tuval(n), r = rasgele(601); x.fillStyle = "#f4f1ec"; x.fillRect(0, 0, n, n); for (let i = 0; i < 5200; i++) { const e = 0.45 + Math.pow(r(), 5) * 2.1; x.fillStyle = `rgba(${r() < 0.75 ? "52,42,36" : "255,252,244"},${0.1 + r() * 0.34})`; x.beginPath(); x.ellipse(r() * n, r() * n, e, e * (0.5 + r() * 0.5), r() * 3, 0, 7); x.fill(); } eskit(c, x, 603, 0.26); return c; },
  cim() { const n = 512, [c, x] = tuval(n), r = rasgele(615); x.fillStyle = "#517a33"; x.fillRect(0, 0, n, n); for (let i = 0; i < 60; i++) { const X = r() * n, Y = r() * n, R = 20 + r() * 60, g = x.createRadialGradient(X, Y, 0, X, Y, R); g.addColorStop(0, r() < 0.5 ? "rgba(54,86,30,.3)" : "rgba(150,170,84,.26)"); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(X - R, Y - R, 2 * R, 2 * R); } for (let i = 0; i < 26000; i++) { x.strokeStyle = ["rgba(44,74,24,.55)", "rgba(136,168,78,.5)", "rgba(94,130,52,.55)", "rgba(172,184,104,.3)"][(r() * 4) | 0]; x.lineWidth = 1 + r(); const X = r() * n, Y = r() * n; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + (r() - 0.5) * 6, Y + (r() - 0.5) * 8); x.stroke(); } return c; },
  mer() { const n = 256, [c, x] = tuval(n), r = rasgele(617); x.fillStyle = "#f3f1ec"; x.fillRect(0, 0, n, n); for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${r() < 0.6 ? "96,88,74" : "255,255,252"},${0.05 + r() * 0.12})`; const e = 0.6 + r() * r() * 5; x.beginPath(); x.ellipse(r() * n, r() * n, e, e * 0.7, r() * 3, 0, 7); x.fill(); } eskit(c, x, 619, 0.3); return c; },
  kabuk() { const n = 256, [c, x] = tuval(n), r = rasgele(621); x.fillStyle = "#675d55"; x.fillRect(0, 0, n, n); for (let i = 0; i < 520; i++) { const X = r() * n, Y = r() * n, w = 5 + r() * 15, h = 14 + r() * 40; x.fillStyle = ["#8b7363", "#7a6355", "#947b6a", "#6f5a4d"][(r() * 4) | 0]; x.fillRect(X, Y, w, h); x.fillStyle = "rgba(50,38,32,.32)"; x.fillRect(X, Y + h, w, 2.5); x.fillRect(X + w, Y, 2.5, h); } return c; },
  yan() { const c = blok(605, ["#aca08c", "#9d917e", "#b7ac99", "#8f8371", "#a3967f", "#b0a38f"], { sira: 15, w0: 0.26, w1: 0.62, derz: "#8d7b67", dg: 11, yas: 0.3, n: 1024 }), x = c.getContext("2d"), r = rasgele(607); for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${r() < 0.6 ? "90,76,62" : "250,246,236"},${0.1 + r() * 0.25})`; x.beginPath(); x.ellipse(r() * 1024, r() * 1024, 2 + r() * 11, 1 + r() * 5, r() * 3, 0, 7); x.fill(); } return c; },
  yildiz() { // geçit tavanı: on kollu yıldız geçmesi
    const w = 512, h = 320, [c, x] = tuval(w, h); x.fillStyle = "#2a2623"; x.fillRect(0, 0, w, h); const L = [[w * 0.27, h / 2], [w * 0.73, h / 2], [w / 2, 0], [w / 2, h], [0, 0], [0, h], [w, 0], [w, h], [0, h / 2], [w, h / 2]]; for (const [X, Y] of L) { for (const [R, k, l] of [[118, 0.42, 9], [66, 0.55, 7]]) { const p = []; for (let i = 0; i < 20; i++) { const t = (i / 20) * 6.2832, q = i % 2 ? R * k : R; p.push([X + Math.cos(t) * q, Y + Math.sin(t) * q]); } cz(x, p, "#1f1b19", l + 5, 1); cz(x, p, "#4d4641", l, 1); } } eskit(c, x, 609, 0.3); return c; },
  sebeke() { // köşelerdeki dar oyma pano
    const w = 128, h = 512, [c, x] = tuval(w, h); x.fillStyle = "#6b5d4b"; x.fillRect(0, 0, w, h); x.scale(0.4, 0.4); for (let j = -1; j < 21; j++) for (let i = -1; i < 6; i++) { const X = (i + 0.5) * 64, Y = (j + 0.5) * 64; for (let k = 0; k < 3; k++) { const t = (k * PI) / 3; cz(x, [[X - Math.cos(t) * 44, Y - Math.sin(t) * 44], [X + Math.cos(t) * 44, Y + Math.sin(t) * 44]], "#ad9b83", 8); } const p = Array.from({ length: 6 }, (_, k) => [X + 25 * Math.cos(k * 1.0472 + 0.52), Y + 25 * Math.sin(k * 1.0472 + 0.52)]); cz(x, p, "#ad9b83", 8, 1); } x.setTransform(1, 0, 0, 1, 0, 0); eskit(c, x, 611, 0.2); return c; },
  ahsap() { const n = 256, [c, x] = tuval(n), r = rasgele(613); x.fillStyle = "#efe6da"; x.fillRect(0, 0, n, n); for (let i = 0; i < 150; i++) { x.strokeStyle = `rgba(${i % 3 ? "60,36,20" : "255,246,226"},${0.06 + r() * 0.16})`; x.lineWidth = 1 + r() * 3; const Y = r() * n; x.beginPath(); x.moveTo(0, Y); x.bezierCurveTo(80, Y + 6 * (r() - 0.5), 170, Y + 6 * (r() - 0.5), n, Y); x.stroke(); } return c; }
};
let onbellek = null; unutulacak(() => (onbellek = null));
function malzeme() {
  if (onbellek) return onbellek; const D = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.93, ...o }), t = (a) => doku(CIZ[a]()), tk = (a) => doku(CIZ[a](), { tekrar: false });
  const tas = D({ map: tufDoku(1.1, 604) }); tas.color.setRGB(1.3, 1.27, 1.2);
  return (onbellek = {
    smCim: D({ map: t("cim"), roughness: 1 }), smMer: isle(D({ map: t("mer") }), "mermer", { uv: [4, 4], guc: 0.4, kabart: 0.5, doy: 0.2 }), smKabuk: D({ map: t("kabuk"), roughness: 1 }),
    smTas: isle(tas, "tas", { uv: [4, 4], guc: 0.3, kabart: 1.7, doy: 0.08, buyut: 0.55 }), smYan: isle(D({ map: t("yan") }), "moloz", { uv: [4, 4], guc: 0.35, kabart: 1.1, doy: 0.3 }), smSiva: isle(D({ map: t("benek") }), "siva", { uv: [4, 4], guc: 0.7, kabart: 0.6, doy: 0.2 }),
    smYildiz: D({ map: tk("yildiz") }), smSebeke: D({ map: tk("sebeke") }), smAhsap: isle(D({ map: t("ahsap"), roughness: 0.6 }), "ahsap", { uv: [4, 4], guc: 0.55, kabart: 0.7, doy: 0.4 }), smBasamak: isle(D({ map: t("ahsap"), roughness: 0.85 }), "ahsap", { uv: [4, 4], guc: 0.35, kabart: 0.35, doy: 0.2 }), smCam: D({ color: "#34383a", roughness: 0.1, metalness: 0.25 }),
    smYol: isle(D({ map: t("benek") }), "puruzlu", { uv: [4, 4], guc: 0.5, kabart: 0.4, doy: 0.2 }), smDuz: D({ roughness: 0.85 }), smYap: D({ roughness: 0.95 }), smCila: D({ roughness: 0.25 })
  });
}

export function sultanMesud(S) {
  const K = (a, b) => [a * FD[0] + b * FN[0], a * FD[1] + b * FN[1]], ab = (x, y) => [x * FD[0] + y * FD[1], x * FN[0] + y * FN[1]], dk = (a0, a1, b0, b1) => ccw([K(a0, b0), K(a1, b0), K(a1, b1), K(a0, b1)]), g = S.ham(...K(0, 9)), r = rasgele(1284), w = (a, b, h) => [...K(a, b), g + h];
  const BAH = [-22, 17.6, -8.4, 31], yer = (x, y, h) => { if (Math.abs(x) > 80 || Math.abs(y) > 80) return h; const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, BAH[0] - a, a - BAH[1]), Math.max(0, BAH[2] - b, b - BAH[3])), k = b < -5.5 && d <= 0 ? 0 : 0; void k; return d > 11 ? h : g + (h - g) * yum(0, 11, d); };
  const gov = ccw([K(-5.24, -5.5), K(5.24, -5.5), K(5.24, 5.2), K(4.9, 5.85), K(-4.9, 5.85), K(-5.24, 5.2)]);
  const o = {
    merkez: [0, 0], yari: 7.6, on: FN, yer, g, K, ab, dk, w, T: K, tepe: 8.6, vakit: "ogle", hedefKay: K(0, 2.5), agac: [], alan: [["mermerZ", dk(BAH[0], BAH[1], BAH[2], BAH[3])]], dolu: [gov], duz: [20, 40],
    sil: (b) => /sultan ?mesud/i.test(b.ad || "") || Math.hypot(...b.m) < 7, yayDar: [-1, 1], bakis: { u: ((q, a = 0.122) => [q[0] * Math.cos(a) - q[1] * Math.sin(a), q[0] * Math.sin(a) + q[1] * Math.cos(a)])(K(-0.03, 1)), e: 0.05, d: 14.8 }, yuru: [...K(0, 19), ...K(0, 6)], icMalzeme: malzeme
  };
  smCevre.hazirla(S, o);
  o.ziyaret = () => [
    { yol: [w(1.2, 25, 3.6), w(0.6, 18.6, 2.3)], bak: w(0, 5.5, 3.5), ad: "Sultan Mesud Türbesi", yazi: "Amasya Müzesi'nin bahçesindeki bu Selçuklu yapısı halk arasında Sultan Mesud Türbesi diye bilinir. Yapım kitabesi kalmadığı için kime ait olduğu kesin değildir." },
    { yol: [w(0, 15, 1.9), w(0, 12.2, 1.75)], bak: w(0, 5.5, 4), ad: "Büyük kemer", yazi: "Yapı eyvan biçimlidir: ön yüzü geniş ve basık bir kemerle dışarı açılır. Kemer iki yanda mukarnaslı başlıklı sütuncelere oturur. Cephe düzgün kesme taştandır." },
    { yol: [w(1.4, 10.4, 1.65), w(0.5, 8.9, 1.9)], bak: w(0, 5, 3), ad: "İkinci taçkapı", yazi: "Büyük kemerin içinde, ondan daha alçak ikinci bir taçkapı durur. Alnında yıldızlı bir geçme kuşağı, tavanında aynı bezemenin devamı vardır. Ahşap basamaklar dar ahşap kapıya çıkar." },
    { yol: [w(3.8, 9.4, 1.7), w(6.6, 9, 1.75)], bak: w(4.2, 5.5, 3), ad: "Köşe zinciri", yazi: "Cephenin iki köşesinde ve saçağın altında taştan oyulmuş bir zincir silme dolanır. Alt uçta, köşenin yanında dar bir geçme pano vardır." },
    { yol: [w(9.4, 8.2, 1.9), w(10.6, 5.6, 2.1)], bak: w(5, -0.4, 2.5), ad: "Yan duvarlar", yazi: "Ön cephenin arkasında duvarlar moloz taşla örülmüştür. Mezar odası alt kattadır; oradaki mezarların kime ait olduğu bilinmez." },
    { yol: [w(5.2, 8.9, 1.8), w(1.4, 13, 1.85), w(2.4, 16.9, 1.95)], bak: w(8.6, 10.2, 0.7), ad: "Müze bahçesi", yazi: "Yapı uzun yıllar Amasya'daki mumyaların sergilendiği yerdi; mumyalar 2011'de müzede hazırlanan bölüme taşındı. Bahçede eski sütunlar, taş lahitler ve mezar taşları sergilenir." },
    { yol: [w(0.6, 13, 1.8), w(0, 9.9, 1.75)], bak: w(0, 5, 2.4), ad: "Kapının önünde", yazi: "Burada yatanların adı bilinmez. Kapının önünde durup hepsi için bir Fâtiha okuyabilirsiniz." }
  ];
  o.yap = () => { cephe(); eyvan(); tackapi(); govde(); smCevre.yap(S, o); };
  const F = yuz(S, K(-5, ON), K(5, ON), g), M = (u, h, d = 0) => F.V(u, h, d), Y = () => S.b("smTas"), sec = (L) => L[(r() * L.length) | 0], ton = (c) => kar(c, 0.94 + r() * 0.11);
  const ust1 = (u) => CY + Math.sqrt(Math.max(0, R1 * R1 - u * u)), ust0 = (u) => CY + Math.sqrt(Math.max(0, R0 * R0 - u * u));
  const tasR = (j, q, u, h) => ton(h > 6.35 ? (r() < 0.75 ? sec(ACIK) : sec(TAS)) : h < 1 ? (r() < 0.5 ? sec(KIR) : sec(TAS)) : r() < (h > 4.9 ? 0.32 : 0.1) ? sec(KIR) : sec(TAS)), isR = () => ton(sec(ISLI));

  /* ================= Ön cephe ================= */
  function cephe() {
    const y = Y(), Mk = (u, h, d = 0) => M(u, h, d + 0.24), U = () => [-CW, CW];
    // gövde sıraları; kemer ve geçit boşlukları taşların içinden kesilir
    tasDuvar(y, M, [0.95, 1.5, ES, 2.62, 3.2, 3.72, 4.26, 4.8, 5.38, 5.96, 6.46, 7.02, 7.5], U, { delik: [{ u0: -KD, u1: KD, alt: ES, ust: ust1 }, { u0: -GW, u1: GW, alt: 0, ust: () => 3 }], renk: tasR, en: [0.55, 1.25], r, dd: 0.016 });
    tasDuvar(y, Mk, [0.3, 0.62, 1.0], () => [-CW - 0.1, CW + 0.1], { delik: [{ u0: -0.99, u1: 0.99, alt: 0, ust: () => 3 }], renk: tasR, en: [0.6, 1.3], r, dd: 0.016 });
    // pürüzlü temel taşları
    for (const s of [-1, 1]) for (let u = 0.98; u < 5.1; ) { const L = 0.45 + r() * 0.7, W = 0.36 + r() * 0.16, h = 0.26 + r() * 0.12, e = Math.min(L, 5.15 - u); if (e < 0.12) break; F.kutu("smTas", s * (u + e / 2), -0.4, W / 2, e - 0.02, h + 0.4, W, ton(sec(KIR))); u += e; }
    // iki sıra kaval silmeli kaide
    const kd = [[0, 0.24], [0.04, 0.33], [0.13, 0.36], [0.2, 0.3], [0.23, 0.23], [0.27, 0.27], [0.36, 0.27], [0.41, 0.19], [0.43, 0.12], [0.47, 0.13], [0.52, 0.09], [0.55, 0]].map(([e, d], i) => [e, d, [0.75, 0.9, 1, 1.05, 0.7, 0.9, 1.05, 0.95, 0.65, 0.95, 1.05, 1][i]]); for (const s of [-1, 1]) { const N = 5, x0 = 1.16, x1 = CW; for (let i = 0; i < N; i++) { const a = x0 + ((x1 - x0) * i) / N + 0.004, b = x0 + ((x1 - x0) * (i + 1)) / N - 0.004, c = ton(sec(TAS)); profil(y, M, s > 0 ? [[a, 0.98], [b, 0.98]] : [[-b, 0.98], [-a, 0.98]], kd, c); }
      // geçidin yanında öne çıkan kaide başlığı
      for (const [h0, h1, d, e] of [[0.98, 1.18, 0.37, 0.2], [1.18, 1.34, 0.29, 0.14], [1.34, 1.5, 0.2, 0.08]]) F.kutu("smTas", s * (GW + 0.12 + e / 2), h0, d / 2, 0.26 + e, h1 - h0, d, ton(sec(TAS))); F.kutu("smTas", s * (GW + 0.2), 0.3, 0.16, 0.3, 0.7, 0.34, ton(sec(TAS))); }
    // cepheyi üç yandan çeviren kademeli silme
    const cr = [[0, 0], [0.03, 0.05], [0.1, 0.07], [0.15, 0.04], [0.17, 0.008], [0.23, 0.008], [0.26, 0.07], [0.33, 0.105], [0.4, 0.07], [0.42, 0.01], [0.5, 0.01], [0.53, 0.05], [0.62, 0.06], [0.67, 0.03], [0.7, 0]].map(([e, d], i) => [e, d, [1, 0.95, 1.08, 0.85, 0.6, 0.72, 0.95, 1.1, 0.8, 0.6, 0.75, 0.95, 1.08, 0.9, 1][i]]);
    const cu = 3.54, ch = 6.44, yol = [[-cu, 1.5], [-cu, 2.6], [-cu, 3.7], [-cu, 4.9], [-cu, ch], [-1.8, ch], [0.3, ch], [2.2, ch], [cu, ch], [cu, 4.7], [cu, 3.5], [cu, 2.5], [cu, 1.5]], cT = yol.map((q) => ton(q[1] > 6 ? sec(ACIK) : sec(TAS))); profil(y, M, yol, cr, (i) => cT[i]);
    // büyük kemerin taşları, dış kaval silmesi ve karnı
    const am = Math.asin(KS / R0), polar = (R) => (s, q, d = 0) => { const t = s / R0; return M((R + q) * Math.sin(t), CY + (R + q) * Math.cos(t), d); }; const am1 = am * 1.02;
    tasDuvar(y, polar(R0), [0, 0.42], () => [-am1 * R0, am1 * R0], { renk: () => ton(sec(TAS)), en: [0.55, 0.85], r, dd: 0.012 }); { const N = 40, a1 = Math.asin((KD + 0.1) / R1), yy = Array.from({ length: N + 1 }, (_, i) => { const t = a1 - (2 * a1 * i) / N; return [R1 * Math.sin(t), CY + R1 * Math.cos(t)]; }); profil(y, M, yy.reverse(), [[-0.03, 0, 0.6], [0, 0.05, 0.9], [0.05, 0.075, 1.1], [0.1, 0.05, 1], [0.13, 0, 0.8]], sec(TAS)); }
    { const n = 9, c0 = sec(ISLI); ag(y, (i, j) => { const t = am - (2 * am * i) / 36, q = R0; return M(q * Math.sin(t), CY + q * Math.cos(t), -(DR * j) / n); }, 36, n, (i, j) => kar(c0, 0.42 + 0.12 * (i % 6 < 1 ? 0 : 1) + (j < 1 ? 0.3 : 0)), (i, j) => [i * 0.05, j * 0.03]); }
    // düğmeli kabara
    { const L = [[0.15, 0], [0.16, 0.03], [0.12, 0.05], [0.125, 0.09], [0.09, 0.14], [0.04, 0.17], [0.002, 0.175]]; ag(y, (i, j) => { const t = (i / 18) * 2 * PI, [q, d] = L[j]; return M(0.12 + q * Math.cos(t), 6.17 + q * Math.sin(t), d); }, 18, L.length - 1, renk("#6b625b")); }
    // köşe zincirleri ve saçak altı zinciri
    const halka = (P0, D, E, L, c) => { // P0 başlangıç, D zincir yönü, E yana açılma yönü (u, h, d)
      const at = (t, e, z = 0) => M(P0[0] + D[0] * t + E[0] * e, P0[1] + D[1] * t + E[1] * e, P0[2] + (D[2] || 0) * t + (E[2] || 0) * e + z); cubuk(S, "smTas", at(L * 0.2, 0, 0.02), at(L * 0.84, 0, 0.02), 0.085, c, 6); S.b("smTas").geo(new THREE.SphereGeometry(0.086, 8, 5), new THREE.Matrix4().setPosition(...((q) => [q[0], q[2], -q[1]])(at(L * 0.84, 0, 0.02))), c, 0.3); for (const s of [-1, 1]) cubuk(S, "smTas", at(L * 0.24, 0, 0.01), at(-0.02, s * 0.17, 0), 0.055, kar(c, 1.04), 6); };
    for (const s of [-1, 1]) { cubuk(S, "smTas", M(s * (CW - 0.12), 0.95, -0.1), M(s * (CW - 0.12), 7.5, -0.1), 0.17, renk("#978671"), 12); for (let i = 0; i < 9; i++) halka([s * (CW - 0.06), 7.42 - i * 0.72, 0.06], [0, -1, 0], [s * 0.72, 0, -0.7 * 1], 0.72, ton(sec(TAS))); F.kutu("smTas", s * 4.42, 0.95, 0.02, 0.24, 1.5, 0.05, sec(TAS)); F.pano("smSebeke", sekilN(dortN(s * 4.42 - 0.1, s * 4.42 + 0.1, 0.98, 2.42)), 0.05); }
    for (let i = 0; i < 13; i++) halka([-CW + 0.12 + i * 0.735, 7.33, 0.05], [1, 0, 0], [0, 0.62, 0], 0.735, ton(sec(ACIK)));
    // saçak: öne ve yanlara taşan kalın levha, altında eğik pah
    const Ks = (z0, z1, W, h0, h1, c) => F.kutu("smTas", 0, h0, (z0 + z1) / 2, 2 * W, h1 - h0, z1 - z0, c); Ks(-1.25, 0.02, CW, 7.5, 7.62, renk("#9c8f7c")); profil(y, M, [[-CW - 0.02, 7.6], [CW + 0.02, 7.6]], [[0, 0.02, 0.7], [0.1, 0.12, 0.85], [0.14, 0.23, 0.95]], renk("#8f8270"));
    for (let i = 0; i < 9; i++) { const u = -CW - 0.24 + ((i + 0.5) * (2 * CW + 0.48)) / 9; F.kutu("smTas", u, 7.74, -0.52, (2 * CW + 0.48) / 9 - 0.012, HC - 7.74 + (i % 2) * 0.012, 1.55, ton(renk("#85796a"))); }
    // cephe levhasının yan ve arka yüzleri
    for (const s of [-1, 1]) { const G = s > 0 ? yuz(S, K(CW, ON), K(CW, ON - 1.25), g) : yuz(S, K(-CW, ON - 1.25), K(-CW, ON), g); tasDuvar(y, (u, h, d = 0) => G.V(u, h, d), [0.95, 1.5, 2.1, 2.7, 3.3, 3.9, 4.5, 5.1, 5.7, 6.3, 6.9, 7.5], () => [-0.62, 0.62], { renk: (j, q, u, h) => ton(h > 5 ? sec(ACIK) : sec(TAS)), en: [0.4, 0.8], r }); } { const G = yuz(S, K(CW, ON - 1.25), K(-CW, ON - 1.25), g); G.dik("smYan", -CW, CW, 5, 7.6, 0, [0, 0, 2.4, 0.65]); }
  }

  /* ================= Eyvanın içi: sütunceler, mukarnaslar, pencereler ================= */
  function eyvan() {
    const y = Y(); for (const s of [-1, 1]) F.kutu("smTas", s * (GW + 0.05 + KD) / 2, ES - 0.12, -DR / 2 - 0.02, KD - GW - 0.05, 0.125, DR + 0.02, renk("#a09482"));
    const pn = (x) => { const W = 0.45, y0 = 2.16, h = 1.52, p = [[x - W, y0], [x + W, y0]]; for (let i = 0; i <= 14; i++) { const f = 1 - i / 7, s = Math.abs(f); p.push([x + W * f, y0 + h - 0.62 * Math.pow(s, 1.75)]); } return p; };
    F.sek("smSiva", sekilN(dortN(-KD, KD, ES, 5.1), [pn(-2.13), pn(2.13), dortN(-0.95, 0.95, ES + 0.01, 3.4)]), -DR - 0.32, 0.32, SIVA);
    for (const x of [-2.13, 2.13]) { const z = -DR - 0.2, k = (X, h, W, H2, d = 0.07) => F.kutu("smAhsap", X, h, z, W, H2, d, AHS), p = pn(x), ic = p.map(([a, b]) => [x + (a - x) * 0.86, b < 2.2 ? b + 0.07 : 2.9 + (b - 2.9) * 0.9]); F.sek("smAhsap", sekilN(p, [ic]), z - 0.03, 0.08, AHS); k(x, 2.16, 0.07, 1.42); k(x, 2.95, 0.86, 0.06); k(x, 2.55, 0.8, 0.03, 0.05); F.yuzey("smCam", sekilN(p), z - 0.03, 1); F.kutu("smTas", x, 2.06, -DR + 0.04, 0.98, 0.1, 0.1, renk("#847d76")); }
    for (const s of [-1, 1]) {
      const e = (u) => s * u; // köşe ayağı, sütunce, başlık
      const jz = 0.06; tasDuvar(y, (u, h, d = 0) => M(u, h, d - jz), [ES, 2.6, 3.15, 3.42, 4.34], () => (s > 0 ? [2.88, KD + 0.14] : [-KD - 0.14, -2.88]), { renk: tasR, en: [0.4, 0.6], r }); const G = s > 0 ? yuz(S, F.at(2.88, -DR), F.at(2.88, -jz), g) : yuz(S, F.at(-2.88, -jz), F.at(-2.88, -DR), g); tasDuvar(y, (u, h, d = 0) => G.V(u, h, d), [ES, 2.65, 3.2, 4.1], () => [-(DR - jz) / 2, (DR - jz) / 2], { renk: isR, en: [0.4, 0.7], r });
      F.kutu("smTas", e(2.74), ES, -0.18, 0.4, 0.2, 0.34, ton(sec(TAS))); const p = F.at(e(2.72), -0.17), tr = (L, c) => S.torna("smTas", p, L.map(([q, h]) => [q, g + h]), 18, c, 0.6); tr([[0.16, 2.2], [0.165, 2.26], [0.125, 2.31], [0.125, 2.5]], ton(sec(TAS))); tr([[0.127, 2.505], [0.127, 3.2]], ton(sec(TAS))); tr([[0.127, 3.2], [0.16, 3.24], [0.19, 3.34]], ton(sec(TAS)));
      F.kutu("smTas", e(2.78), 3.33, -0.17, 0.5, 0.13, 0.44, ton(sec(TAS))); F.kutu("smTas", e(2.84), 3.33, -DR / 2, 0.2, 0.13, DR, ton(sec(ISLI)));
      // üç kat mukarnas: yukarı çıktıkça eyvanın içine taşan yuvalar
      for (let j = 0; j < 3; j++) { const n = 5, h0 = 3.46 + j * 0.2, t = 0.05 + j * 0.085, c = kar(sec(ISLI), 1.25); F.kutu("smTas", e(2.9 - t / 2 + 0.05), h0, -DR / 2, t + 0.1, 0.2, DR - 0.1, kar(c, 0.7)); for (let i = 0; i < n * 2; i++) { const z = -0.08 - ((i + (j % 2 ? 0.5 : 0)) * (DR - 0.12)) / (2 * n + 0.5), q = i % 2 ? 0.035 : 0; F.kutu("smTas", e(2.9 - t - q / 2), h0 + (i % 2 ? 0.05 : 0.0), z - 0.045, 0.07 + q, i % 2 ? 0.15 : 0.19, 0.082, kar(c, 0.9 + r() * 0.2)); if (i % 2) F.kutu("smTas", e(2.9 - t), h0 + 0.01, z - 0.045, 0.06, 0.05, 0.04, kar(c, 0.8)); } }
      // ön köşedeki kıvrımlı oyma
      for (const [h, d, q, k] of [[3.57, 0.05, 0.085, 0], [3.73, 0.1, 0.095, 1.4], [3.93, 0.14, 0.1, 0.6]]) for (const z of [0, -0.07, -0.14]) S.b("smTas").geo(new THREE.TorusGeometry(q, 0.036, 7, 16, 5), F.mat(e(2.74), h, d + z).multiply(new THREE.Matrix4().makeRotationZ(k + s)), ton(sec(TAS)), 0.4); F.kutu("smTas", e(2.86), 3.46, -0.08, 0.34, 0.56, 0.14, ton(sec(TAS)));
    }
  }

  /* ================= İkinci taçkapı ================= */
  function tackapi() {
    const y = Y(), U = () => [-BW, BW]; tasDuvar(y, M, [ES, 2.55, 3.12, 3.62, 3.98, BH], U, { delik: [{ u0: -GW, u1: GW, alt: 0, ust: () => GH + 0.36 }], renk: (j, q, u, h) => ton(h > 3.6 ? (r() < 0.5 ? sec(ACIK) : sec(TAS)) : sec(TAS)), en: [0.5, 1], r, dd: 0.015 });
    for (const s of [-1, 1]) { const G = s > 0 ? yuz(S, F.at(BW, 0), F.at(BW, -DR), g) : yuz(S, F.at(-BW, -DR), F.at(-BW, 0), g); tasDuvar(y, (u, h, d = 0) => G.V(u, h, d), [ES, 2.6, 3.2, 3.8, BH], () => [-DR / 2, DR / 2], { renk: (j) => ton(j > 1 ? sec(TAS) : sec(KIR)), en: [0.4, 0.8], r }); }
    S.b("smTas").dort(M(-BW, BH, 0), M(BW, BH, 0), M(BW, BH, -DR), M(-BW, BH, -DR), [0, 0, 0.8, 0, 0.8, 0.3, 0, 0.3], renk("#8c857d"));
    // geçidi çeviren çerçeve silmesi
    const kz = [[0, 0, 0.6], [0.03, 0.03, 0.9], [0.09, 0.045, 1.05], [0.13, 0.02, 0.75], [0.17, 0.02, 0.8], [0.2, 0.05, 1], [0.26, 0.05, 1.05], [0.29, 0, 0.7]]; profil(y, M, [[-GW, 1.5], [-GW, 2.7], [-GW, GH + 0.36], [0, GH + 0.36], [GW, GH + 0.36], [GW, 2.7], [GW, 1.5]], kz, () => ton(sec(TAS)));
    // geçidin yanları: dikey yivli silmeler; dibi
    for (const s of [-1, 1]) { const G = s > 0 ? yuz(S, F.at(GW, 0), F.at(GW, -DR), g) : yuz(S, F.at(-GW, -DR), F.at(-GW, 0), g), T = (u, h, d = 0) => { const q = G.V(u, h, 0); return [q[0] - G.n[0] * d, q[1] - G.n[1] * d, q[2]]; }; const X = [-0.575, -0.42, -0.4, -0.33, -0.3, -0.24, -0.2, -0.02, 0, 0.07, 0.1, 0.17, 0.2, 0.4, 0.43, 0.575], D2 = [0, 0, 0.05, 0.07, 0.03, 0.05, 0, 0, 0.05, 0.075, 0.03, 0.05, 0, 0, 0.03, 0], N = [1.0, 1.5, 2.1, 2.72, GH + 0.02]; for (let j = 0; j < 4; j++) { const c = ton(sec(ISLI)); for (let i = 1; i < X.length; i++) { const koy = kar(c, (j < 2 ? 1.4 : 1) * (i % 3 ? 1 : 0.85)); y.dort(T(X[i - 1], N[j] + 0.004, D2[i - 1]), T(X[i], N[j] + 0.004, D2[i]), T(X[i], N[j + 1] - 0.004, D2[i]), T(X[i - 1], N[j + 1] - 0.004, D2[i - 1]), [X[i - 1] / 4, N[j] / 4, X[i] / 4, N[j] / 4, X[i] / 4, N[j + 1] / 4, X[i - 1] / 4, N[j + 1] / 4], koy); } }
      // iki kademeli bindirme (köşelerden içeri taşan profilli konsollar)
      for (const [h0, h1, t, z1] of [[3.08, 3.34, 0.17, -0.62], [3.34, GH + 0.02, 0.33, -0.74]]) { const c = ton(sec(ISLI)); for (const [k, tt] of [[0, 0.35], [0.33, 0.7], [0.66, 1]]) F.kutu("smTas", s * (GW - (t * tt) / 2 + 0.02), h0 + (h1 - h0) * k, (z1 - 0.03) / 2, t * tt + 0.04, ((h1 - h0) * 1.02) / 3, -z1 - 0.03, kar(c, 1.05 + k * 0.35)); } }
    // dip duvarı: iç içe dikdörtgen silmeler, kırık kenarlı kapı boşluğu
    const Z = -DR + 0.02, r2 = rasgele(88), kap = [[-0.44, 1.36], [0.44, 1.36], [0.45, 1.9], [0.42, 2.3], [0.47, 2.42], [0.39, 2.55], [0.34, 2.72], [0.2, 2.82], [0, 2.86], [-0.17, 2.81], [-0.3, 2.78], [-0.34, 2.62], [-0.46, 2.52], [-0.41, 2.36], [-0.46, 1.9]]; void r2;
    F.sek("smTas", sekilN(dortN(-GW, GW, 1, GH), [kap]), Z - 0.3, 0.3, kar(renk("#5c5248"), 1.05)); const zM = (u, h, d = 0) => M(u, h, Z + d); for (const [W, H2, k] of [[0.86, 3.52, 1], [0.68, 3.3, 0.9], [0.55, 3.12, 1.15]]) profil(y, zM, [[-W, 1.36], [-W, H2], [W, H2], [W, 1.36]], [[-0.07, 0, 0.6], [-0.055, 0.045, 1], [-0.02, 0.055, 1.1], [0, 0.02, 0.7], [0.02, 0.04, 1], [0.05, 0, 0.8]], kar(renk("#5e544a"), k)); { const N = 20, a = Array.from({ length: N + 1 }, (_, i) => { const t = PI - (PI * i) / N; return [0.5 * Math.cos(t), 2.62 + 0.4 * Math.sin(t)]; }); profil(y, zM, a, [[0, 0, 0.7], [0.03, 0.04, 1], [0.07, 0.03, 1], [0.09, 0, 0.7]], renk("#665c51")); }
    F.kutu("smTas", 0, 1.0, -DR + 0.06, 2 * GW, 0.36, 0.3, renk("#77706a")); F.kutu("smTas", 0, 0.9, -DR / 2, 2 * GW, KG - 0.9, DR, renk("#77706a"));
    // ahşap kapı
    { const z = Z - 0.18, W = 0.88; F.yuzey("smAhsap", sekilN(dortN(-0.5, 0.5, 1.36, 2.88)), z - 0.04, 0.25, kar(AHS, 0.7)); for (const s of [-1, 1]) { const x = s * 0.225; for (const [X, h, L, H2] of [[s * 0.03, 1.38, 0.07, 1.5], [s * 0.42, 1.38, 0.08, 1.5], [x, 1.38, W / 2, 0.12], [x, 2.0, W / 2, 0.1], [x, 2.62, W / 2, 0.1]]) F.kutu("smAhsap", X, h, z, L, H2, 0.06, AHS); for (const [h, H2] of [[1.56, 0.38], [2.16, 0.4]]) F.kutu("smAhsap", x, h, z - 0.005, 0.24, H2, 0.05, kar(AHS, 1.12)); } F.kutu("smCila", 0.035, 2.04, z + 0.04, 0.04, 0.22, 0.015, renk("#d8d2bd")); cubuk(S, "smCila", F.V(0.035, 2.16, z + 0.05), F.V(-0.09, 2.15, z + 0.08), 0.011, renk("#c9c5b8"), 6); }
    // alındaki yıldız geçme kuşağı ve oymalı tavan
    { const z = 0.0, h0 = GH, h1 = GH + 0.36; F.dik("smTas", -GW, GW, h0, h1, z - 0.07, [0, 0, 0.5, 0.1], kar(renk("#7d7268"), 0.9)); const c = renk("#a2937d"), cb = (a, b) => cubuk(S, "smTas", M(...a, z - 0.045), M(...b, z - 0.045), 0.021, c, 5); const yay = (P0, P1, P2, n = 7) => { const L = Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [u * u * P0[0] + 2 * u * t * P1[0] + t * t * P2[0], h0 + u * u * P0[1] + 2 * u * t * P1[1] + t * t * P2[1]]; }); for (let i = 0; i < n; i++) cb(L[i], L[i + 1]); };
      // iki yıldızın arası: düğümden dip gülçelerine inen ikişer uzun yaprak
      for (const X of [-0.465, 0.465]) for (const s of [-1, 1]) { const U = X + s * 0.465, q = (t) => X + s * t * 0.465; yay([q(0.1), 0.17], [q(0.42), 0.36], [q(0.88), 0.09]); yay([q(0.1), 0.17], [q(0.5), 0.17], [q(0.88), 0.09]); yay([q(0.06), 0.03], [q(0.34), 0.2], [q(0.82), 0.02]); cb([q(0), h0 + 0.24], [q(0.13), h0 + 0.33]); cb([q(0), h0 + 0.24], [q(0.12), h0 + 0.17]); cb([q(0.12), h0 + 0.17], [q(0.05), h0 + 0.02]); for (const t of [0.12, 0.62, 1.1, 1.571]) { const x1 = U - s * Math.cos(t) * 0.1; if (Math.abs(U) < 0.9 || t < 1.5) cb([U - s * Math.cos(t) * 0.03, h0 + 0.02 + Math.sin(t) * 0.02], [x1, h0 + 0.02 + Math.sin(t) * 0.09]); } }
      for (const h of [h0 + 0.015, h1 - 0.015]) cb([-GW, h], [GW, h]);
      S.b("smYildiz").dort(M(-GW, GH + 0.01, -DR), M(GW, GH + 0.01, -DR), M(GW, GH + 0.01, -0.05), M(-GW, GH + 0.01, -0.05), [0, 0, 1, 0, 1, 1, 0, 1]); for (const s of [-1, 1]) S.torna("smTas", F.at(s * 0.4, -0.55), [[0.002, 3.33], [0.05, 3.37], [0.07, 3.45], [0.055, 3.5], [0.1, 3.56], [0.12, GH + 0.01]].map(([q, h]) => [q, g + h]), 8, renk("#6b635d")); }
    // ahşap basamaklar
    const N = 6, dr = 0.32; for (let i = 0; i < N; i++) { const h = KG - (i * KG) / N - 0.02, z = 0.02 + i * dr, W = 1.52 + (i > 3 ? 0.18 : 0); F.kutu("smBasamak", 0, h - 0.045, z + dr / 2 - 0.02, W, 0.045, dr + 0.05, ton(renk("#8f8880"))); F.kutu("smBasamak", 0, h - KG / N, z + dr - 0.03, W - 0.06, KG / N - 0.045, 0.03, ton(i < 4 ? renk("#b97a3c") : renk("#8a7560"))); for (const s of [-1, 1]) F.kutu("smBasamak", s * (W / 2 - 0.05), 0, z + dr / 2, 0.05, h - 0.045, dr, renk("#5f544a")); }
    F.kutu("smBasamak", 0, KG - 0.03, -0.28, 1.5, 0.04, 0.6, renk("#8f8880"));
  }

  /* ================= Yan duvarlar ve örtü ================= */
  function govde() {
    const HY = 5.25, bA = -5.5, bO = ON - 1.2, yz = [[K(5, bO), K(5, bA)], [K(5, bA), K(-5, bA)], [K(-5, bA), K(-5, bO)]]; yz.forEach(([a, b], i) => { const G = yuz(S, a, b, g), h2 = G.l / 2; if (i === 1) G.sek("smYan", sekilN(dortN(-h2, h2, -1, HY), [dortN(-0.3, 0.3, 3, 3.6)]), -0.5, 0.5); else G.dik("smYan", -h2, h2, -1, HY, 0, [0, -0.25, G.l / 4, HY / 4]); if (i === 1) { G.yuzey("smCam", sekilN(dortN(-0.3, 0.3, 3, 3.6)), -0.3, 1); for (const x of [-0.15, 0, 0.15]) G.kutu("demir", x, 3, -0.1, 0.02, 0.6, 0.02, renk("#2a2624")); }
      for (let k = 0, n = Math.round(G.l / 0.95); k < n; k++) G.kutu("smTas", -h2 + ((k + 0.5) * G.l) / n, HY, -0.18, G.l / n - 0.012, 0.16, 0.56, ton(renk("#a39a8d"))); });
    // geriye doğru hafif eğimli toprak-beton dam
    S.b("smYol").dort([...K(4.8, bO), g + HY + 0.5], [...K(-4.8, bO), g + HY + 0.5], [...K(-4.8, bA + 0.2), g + HY + 0.14], [...K(4.8, bA + 0.2), g + HY + 0.14], [0, 0, 2.4, 0, 2.4, 2.4, 0, 2.4], renk("#9a9488")); for (const s of [-1, 1]) S.b("smTas").dort([...K(s * 4.8, bA + 0.2), g + HY + 0.14], [...K(s * 4.8, bO), g + HY + 0.14], [...K(s * 4.8, bO), g + HY + 0.5], [...K(s * 4.8, bO), g + HY + 0.5], [0, 0, 1, 0, 1, 0.1, 0, 0.1], renk("#9a9488"));
    // cephenin iki yanındaki yarım kalmış gömme ayaklar
    const y = Y(); for (const s of [-1, 1]) { const z0 = ON - 0.3, z1 = ON - 1.55, W0 = CW - 0.02, W1 = s > 0 ? 5.42 : 5.3, H = s > 0 ? 5.0 : 4.86; const yuzler = [[K(s > 0 ? W0 : -W1, z0), K(s > 0 ? W1 : -W0, z0)], s > 0 ? [K(W1, z0), K(W1, z1)] : [K(-W1, z1), K(-W1, z0)], [K(s > 0 ? W1 : -W0, z1), K(s > 0 ? W0 : -W1, z1)]]; for (const [a, b] of yuzler) { const G = yuz(S, a, b, g), h2 = G.l / 2; tasDuvar(y, (u, h, d = 0) => G.V(u, h, d), [0, 0.5, 1.2, 2, 2.8, 3.6, 4.3, H], () => [-h2, h2], { renk: tasR, en: [0.35, 0.75], r }); } const p = K(s * (W1 - 0.06), z0 - 0.04); S.torna("smTas", p, [[0.16, g + 0.4], [0.16, g + 0.55], [0.115, g + 0.62], [0.115, g + H - 0.3], [0.16, g + H - 0.24], [0.16, g + H]], 14, sec(TAS), 0.6); S.kutu("smTas", K((s * (W0 + W1)) / 2, (z0 + z1) / 2), FD, g + H, W1 - W0 + 0.2, z0 - z1 + 0.12, 0.34, renk("#8b8279")); S.kutu("smTas", K((s * (W0 + W1)) / 2 + s * 0.04, (z0 + z1) / 2 + 0.06), FD, g - 0.4, W1 - W0 + 0.18, z0 - z1 + 0.2, 0.78, ton(sec(KIR))); }
    // sağ köşede yağmur borusu
    { const p = K(5.02, ON - 0.22); cubuk(S, "duz", [...p, g + 0.1], [...p, g + 4.9], 0.045, renk("#3b3835"), 10); }
  }
  // Soldaki mavi, sağdaki aşı boyalı yapılar
  komsuRenk(S, (b) => { const [a, c] = ab(...b.m); return c < 12 && c > -45 && (a < -14 && a > -40 ? "#5aa3c4" : a > 14 && a < 40 ? "#b5654f" : 0); });
  return o;
}
