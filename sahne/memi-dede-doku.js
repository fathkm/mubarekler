// Bitlis'in kahverengi kesme taşı: Memi Dede ve Şeref Han türbelerinin ortak kaplamaları (tamamı çizim). Renkler Dosseman'ın Commons fotoğraflarından (CC BY-SA 4.0) ölçüldü.
import { doku, rasgele, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { eskit } from "./bursa-ortak.js";
import { renk } from "./yapi.js";
import { T_, D, orguMat, kabartDoku, benek, kursunCiz, eskimeMat } from "./hamza-bey-orgu.js";

export const MD = 3.04; // örgü resminin duvardaki boyu: sekiz sıra, 38 cm
export const R = {
  tas: T_(["#918470", "#887c68", "#988b76", "#807461"]), koyu: T_(["#6b6253", "#60584a"]), acik: T_(["#a89b89", "#b3a694"]), kulah: T_(["#8a7e6d", "#807564", "#938775"]), kitabe: renk("#b9a58c"), derz: renk("#a79c8c"),
  ahsap: renk("#6b3c22"), demir: renk("#23211f"), beton: renk("#a09a90"), zemin: renk("#a5a09a"), kursun: renk("#98a0a6"), ak: renk("#d9d6cd"), yesil: renk("#3e8f86"), dere: renk("#4a4637"), toprak: renk("#8d7c5f")
};
const TS = ["#92856f", "#8e816c", "#968972", "#8b7e69", "#90816b", "#94876f"], KZ = ["#907b68", "#897562", "#95806c"], MLZ = ["#7b7166", "#8b7f71", "#6c645b", "#968a7b", "#857062"];
// Düzgün sıralı kesme taş: ton farkı az, derz ince ve açık, yer yer kızıl taş ve ak tuz lekesi
function kesme(tohum, { K = 8, renkler = TS, kizil = 0.06, derz = "#a99e8f", w0 = 100, w1 = 210, tuz = 8, kaba = 0, dg = 3 } = {}) {
  const n = 1024, [c, x] = tuval(n), [h, y] = tuval(n), r = rasgele(tohum), P = n / K; x.fillStyle = derz; x.fillRect(0, 0, n, n); y.fillStyle = "#5a5a5a"; y.fillRect(0, 0, n, n);
  for (let j = 0; j < K; j++) { let X = r() * 90; const son = X + n; while (X < son - 6) { let W = w0 + r() * (w1 - w0); if (son - X - W < w0 * 0.7) W = son - X; const k = r() < kizil ? KZ[(r() * 3) | 0] : renkler[(r() * renkler.length) | 0], v = (178 + r() * 34) | 0, e = kaba * 5; for (const o of [0, -n]) for (const [z, f] of [[x, k], [y, `rgb(${v},${v},${v})`]]) { z.fillStyle = f; z.beginPath(); z.roundRect(X + o + dg / 2 + e * r(), j * P + dg / 2 + e * r(), W - dg - e, P - dg - e, 2 + kaba * 12); z.fill(); } X += W; } }
  for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(${r() < 0.6 ? "52,44,36" : "196,184,166"},${r() * 0.16})`; x.beginPath(); x.ellipse(r() * n, r() * n, 1 + r() * 5, 1 + r() * 4, r() * 3, 0, 7); x.fill(); const v = r() < 0.6 ? 110 : 225; y.fillStyle = `rgba(${v},${v},${v},${r() * 0.2})`; y.beginPath(); y.arc(r() * n, r() * n, 1 + r() * 3, 0, 7); y.fill(); }
  for (let i = 0; i < tuz; i++) { const X = r() * n, Y = r() * n, R0 = 30 + r() * 80; for (let k = 0; k < 60; k++) { const a = r() * 7, q = R0 * Math.sqrt(r()); x.fillStyle = `rgba(214,206,192,${r() * 0.14})`; x.beginPath(); x.ellipse((X + q * Math.cos(a) + n) % n, (Y + q * 1.3 * Math.sin(a) + n) % n, 2 + r() * 12, 2 + r() * 16, 0, 0, 7); x.fill(); } }
  eskit(c, x, tohum + 1, 0.1); return [c, h];
}
// Geçmeli taş bezeme (yükseklik ve gölge): iç içe geçen altıgen halkalar. Kancalı kol yoktur, her hat kapanan bir çokgendir.
function gecme(tohum) {
  const n = 512, [c, x] = tuval(n), [h, y] = tuval(n), r = rasgele(tohum); x.fillStyle = "#6f6458"; x.fillRect(0, 0, n, n); y.fillStyle = "#383838"; y.fillRect(0, 0, n, n);
  const alti = (z, X, Y, q) => { z.beginPath(); for (let k = 0; k <= 6; k++) z.lineTo(X + q * Math.cos((k / 6) * 6.28319 + 0.5236), Y + q * Math.sin((k / 6) * 6.28319 + 0.5236)); z.stroke(); };
  for (const [z, L] of [[x, [["#574d3f", 25], ["#a59883", 15], ["#887b67", 3]]], [y, [["#606060", 25], ["#e0e0e0", 15], ["#a0a0a0", 3]]]]) for (const [f, w] of L) { z.strokeStyle = f; z.lineWidth = w; z.lineJoin = "round"; for (let j = -1; j < 6; j++) for (let i = -1; i < 5; i++) alti(z, i * 128 + (j & 1 ? 64 : 0), j * 128, 98); }
  for (let i = 0; i < 500; i++) { x.fillStyle = `rgba(${r() < 0.6 ? "50,42,34" : "190,178,160"},${r() * 0.2})`; x.beginPath(); x.arc(r() * n, r() * n, 1 + r() * 5, 0, 7); x.fill(); } eskit(c, x, tohum + 1, 0.22); return [c, h];
}
function burma() { // halat silme
  const n = 128, [c, x] = tuval(n), [h, y] = tuval(n); x.fillStyle = "#94877a"; x.fillRect(0, 0, n, n); y.fillStyle = "#c0c0c0"; y.fillRect(0, 0, n, n); for (let i = -1; i < 3; i++) for (const [z, f, w] of [[x, "#5d5349", 12], [y, "#303030", 18]]) { z.strokeStyle = f; z.lineWidth = w; z.beginPath(); z.moveTo(0, i * 64 + 64); z.lineTo(n, i * 64); z.stroke(); } return [c, h];
}
// Dalgalı dal: kuşak boyunca kıvrılan ince sap, iki yanında karşılıklı yapraklar, koyaklarda beş yapraklı küçük çiçek (çark ya da kancalı biçim yok)
function dalga(x, x0, x1, y, q, adet, { dal, yaprak, kalin = 5 }) {
  const L = x1 - x0, Y = (t) => y + Math.sin(t * adet * Math.PI) * q * 0.42; x.strokeStyle = dal; x.lineWidth = kalin; x.lineCap = "round"; x.beginPath(); for (let i = 0; i <= 80; i++) x[i ? "lineTo" : "moveTo"](x0 + (L * i) / 80, Y(i / 80)); x.stroke();
  const n = adet * 4; for (let i = 1; i < n; i++) { if (i % 4 === 2) continue; const t = i / n, X = x0 + L * t; for (const s of [-1, 1]) { x.fillStyle = yaprak; x.beginPath(); x.ellipse(X, Y(t) + s * q * 0.22, q * 0.09, q * 0.2, 0, 0, 7); x.fill(); } }
  for (let k = 0; k < adet; k++) { const X = x0 + (L * (k + 0.5)) / adet, Z = y + (k % 2 ? 1 : -1) * q * 0.42; x.fillStyle = yaprak; for (let i = 0; i < 5; i++) { const a = (i / 5) * 6.283 - 1.571; x.beginPath(); x.arc(X + Math.cos(a) * q * 0.17, Z + Math.sin(a) * q * 0.17, q * 0.12, 0, 7); x.fill(); } x.fillStyle = dal; x.beginPath(); x.arc(X, Z, q * 0.09, 0, 7); x.fill(); }
}
function kitabe() { // iki parçalı, aşınmış açık renk taş. Yazı okunamadığı için yazı kuşaklarının yerinde kıvrık dal var
  const w = 768, h = 512, [c, x] = tuval(w, h), r = rasgele(1533); x.fillStyle = "#c2b098"; x.fillRect(0, 0, w, h); x.fillStyle = "#857a6c"; x.fillRect(150, 140, 420, 190); x.strokeStyle = "rgba(90,76,60,.7)"; x.lineWidth = 3; for (const X of [280, 420]) { x.beginPath(); x.moveTo(X, 140); x.lineTo(X, 330); x.stroke(); }
  dalga(x, 200, 570, 72, 62, 6, { dal: "#8a7560", yaprak: "#9a846b", kalin: 4 }); dalga(x, 570, 740, 430, 62, 3, { dal: "#8a7560", yaprak: "#9a846b", kalin: 4 });
  for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(${r() < 0.5 ? "226,214,196" : "128,98,66"},${r() * 0.3})`; x.beginPath(); x.ellipse(r() * w, r() * h, 4 + r() * 34, 3 + r() * 22, r() * 3, 0, 7); x.fill(); } for (const X of [190, 480]) x.fillRect(X, 0, 2, 140); eskit(c, x, 1534, 0.25); return c;
}
function levha() { const [c, x] = tuval(256, 144); x.fillStyle = "#d8cf3d"; x.fillRect(0, 0, 256, 144); x.strokeStyle = "#2b2a18"; x.lineWidth = 3; x.strokeRect(5, 5, 246, 134); x.fillStyle = "#1c1b12"; x.textAlign = "center"; x.font = "700 27px Arial,sans-serif"; x.fillText("MEMİ DEDE TÜRBESİ", 128, 62, 232); x.font = "700 32px Arial,sans-serif"; x.fillText("M.1572", 128, 108); return c; }
function kapi() { const w = 256, h = 512, [c, x] = tuval(w, h), r = rasgele(1572); x.fillStyle = "#6f4127"; x.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(${r() < 0.6 ? "46,22,10" : "168,108,66"},${r() * 0.16})`; x.fillRect(r() * w, r() * h, 1 + r() * 3, 40 + r() * 220); } for (let j = 0; j < 5; j++) for (const X of [22, 138]) { const Y = 18 + j * 98; x.fillStyle = "rgba(28,12,4,.55)"; x.fillRect(X, Y, 96, 82); x.fillStyle = "#7d4c2f"; x.fillRect(X + 9, Y + 9, 78, 64); x.fillStyle = "rgba(214,150,100,.25)"; x.fillRect(X + 9, Y + 66, 78, 7); x.fillStyle = "rgba(28,12,4,.35)"; x.fillRect(X + 9, Y + 9, 78, 6); } return c; }
function su() { const n = 512, [c, x] = tuval(n), r = rasgele(1575); x.fillStyle = "#4c4838"; x.fillRect(0, 0, n, n); for (let i = 0; i < 900; i++) { x.strokeStyle = `rgba(${r() < 0.6 ? "28,28,22" : "140,140,122"},${r() * 0.22})`; x.lineWidth = 1 + r() * 2; const X = r() * n, Y = r() * n, L = 10 + r() * 40; x.beginPath(); x.moveTo(X, Y); x.quadraticCurveTo(X + L / 2, Y + 6 * (r() - 0.5), X + L, Y); x.stroke(); } return c; }
let onbellek = null; unutulacak(() => (onbellek = null));
export function mdMalzeme() {
  if (onbellek) return onbellek; const t = (c) => doku(c), tk = (c) => doku(c, { tekrar: false }), tas = (m, o = {}) => isle(m, "tas", { uv: [MD, MD], guc: 0.24, kabart: 0.35, doy: 0.15, ...o }), G = gecme(1573), BR = burma();
  return (onbellek = {
    mdTas: tas(orguMat(D, kesme(1571), 2)), mdKoyu: tas(orguMat(D, kesme(1576, { K: 7, kizil: 0.18, kaba: 0.6, tuz: 22, dg: 5 }), 2.6)), mdMoloz: tas(orguMat(D, kesme(1577, { K: 11, renkler: MLZ, kizil: 0.2, kaba: 2, w0: 50, w1: 130, dg: 7, tuz: 4 }), 3)), mdKulah: tas(orguMat(D, kesme(1578, { K: 7, kizil: 0.04, derz: "#9a8f83", tuz: 8, w0: 120, w1: 230 }), 1.8)),
    mdDuz: isle(D({ map: t(benek(1579, 0.2)), roughness: 0.95 }), "puruzlu", { uv: [1.5, 1.5], guc: 0.3, kabart: 0.4, doy: 0.1 }), mdGecme: D({ map: t(G[0]), normalMap: kabartDoku(G[1], 3.4), roughness: 0.95 }), mdBurma: D({ map: t(BR[0]), normalMap: kabartDoku(BR[1], 3), roughness: 0.95 }), mdKitabe: D({ map: tk(kitabe()), roughness: 0.9 }), mdLevha: D({ map: tk(levha()), roughness: 0.5 }), mdKapi: D({ map: tk(kapi()), roughness: 0.6 }),
    mdKursun: D({ map: t(kursunCiz(1580)), roughness: 0.5, metalness: 0.35 }), mdBoya: D({ map: t(benek(1581, 0.1)), roughness: 0.55 }), mdDemir: D({ roughness: 0.5, metalness: 0.45 }), mdCam: D({ color: "#15181a", roughness: 0.2 }), mdSu: D({ map: t(su()), roughness: 0.12, metalness: 0.05 }), mdEski: eskimeMat(1582), mdYap: D({ roughness: 0.95 })
  });
}
