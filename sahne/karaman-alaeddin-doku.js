// Karamanoğlu Alâeddin Bey Kümbeti: ölçüler, renkler ve kaplamalar (tamamı çizim). Renk dayanağı: Dosseman'ın Commons'taki dokuz fotoğrafı (2008, 2010; CC BY-SA 4.0).
import * as THREE from "three";
import { doku, rasgele, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { lekele } from "./fatih.js";
import { renk } from "./yapi.js";
import { blok } from "./bursa-ortak.js";
import { gozenekDoku } from "./uc-kumbetler-orgu.js";
import { dogaMalzeme } from "./halime-hatun-doga.js";
import { oyma, bant, palmet, dal, dallar, kirp, dolu, cerceve, SERIT, daire } from "./hudavend-hatun-oyma.js";

export const kar = (c, k) => c.map((v) => v * k), T_ = (L) => L.map((c) => renk(c)), PI2 = Math.PI * 2;
// h: gövdenin bastığı alçak setten metre. az: kapının baktığı yön (doğu; fotoğraftaki güneş ve Pirahmet Camii'nin görünüşünden)
export const A = { az: (78 * Math.PI) / 180, S: 2.01, AP: 3.75, E: 1.65, K1: 3.45, K2: 5.37, Y0: 6.13, Y1: 6.42, SAC: 7.02, TEP: 12.0, SET: 0.3 };
export const R = {
  tas: T_(["#d6c39f", "#cdb892", "#dccaa8", "#c5af89", "#d1bd98", "#d9c6a3", "#c9b58f", "#c0aa85"]), kir: T_(["#a8967a", "#9c8a70", "#b3a183"]), oyma: renk("#f0dfbd"), derz: renk("#8f7d62"),
  duvar: T_(["#ddd0b2", "#cfc1a2", "#e4d9bf", "#c3b391", "#d6c8a8", "#b8a888", "#e0d4b8"]), harc: renk("#9f937c"), moloz: T_(["#cbbfa7", "#b9ac94", "#d8cdb6", "#a89b84", "#c1ab92", "#b89f88"]),
  basamak: T_(["#c9b894", "#bba987", "#d3c4a2"]), celik: renk("#2a211d"), halat: renk("#5a463a"), kapi: renk("#80492b")
};
export const SR = { yazi: 0, rumi: 1, burma: 2, kum: 3 }, KS = 4;
// Dış çerçeve ve üst kuşak: aslında celî yazıdır, okunamadığından aynı sıklıkta kıvrık dallı bezeme
const sik = (x, X, W, H) => { const p = H / 10, m = X + W / 2; for (let k = 0; k < 20; k++) { const s = k % 2 ? -1 : 1, Y = (k + 0.5) * p * 0.5; dal(x, m + s * W * 0.2, Y, W * 0.2, s > 0 ? 2.4 : 0.7, s, W * 0.055, { tur: 4.4, n: 4 }); dal(x, m - s * W * 0.29, Y, W * 0.14, s > 0 ? 0.7 : 2.4, -s, W * 0.045, { tur: 4, n: 3, yap: false }); } const L = []; for (let i = 0; i <= 140; i++) L.push([m + W * 0.09 * Math.sin((i / 140) * 10 * PI2), (i / 140) * H]); bant(x, L, W * 0.06, { oluk: 0.2 }); };
// İç çerçeve: halka halka dolanan ince dal örgüsü ve küçük yapraklar
const halkali = (x, X, W, H) => { const p = H / 6, m = X + W / 2; for (let k = 0; k < 6; k++) { const Y = (k + 0.5) * p; for (const s of [-1, 1]) { palmet(x, m + s * W * 0.36, Y, s > 0 ? 0 : Math.PI, W * 0.13, 3); palmet(x, m, Y + s * p * 0.2, (s * Math.PI) / 2, W * 0.17, 3); } } for (const f of [0, 0.5]) for (const s of [-1, 1]) { const L = []; for (let i = 0; i <= 150; i++) L.push([m + s * W * 0.31 * Math.cos((i / 150) * 6 * Math.PI + f * Math.PI), (i / 150) * H]); bant(x, L, W * 0.058); } };
const seritler = () => oyma(1024, 1024, (x) => { [sik, halkali, SERIT.burma, null].forEach((f, i) => kirp(x, i * 256, 0, 256, 1024, () => { dolu(x, i * 256, 0, 256, 1024, f ? 62 : 190); f?.(x, i * 256, 256, 1024); if (i < 2) cerceve(x, i * 256, 256, 1024, 12); })); }, { tohum: 6101, zemin: 62, dip: 0.5, leke: 0.12 });
// Panolar (2 x 3 göz): Muhammed ve Allah adları (fotoğraftan harf harf okundu, KÜRE Ansiklopedi de böyle yazar), çarkıfelek, küçük palmet, orta pano, kapı üstü ve pencere üstü bezeme
const pano = () => oyma(1024, 1536, (x) => {
  const ad = (X, t) => { x.save(); x.fillStyle = "rgb(245,245,245)"; x.strokeStyle = "rgb(245,245,245)"; x.lineWidth = 7; x.lineJoin = "round"; x.textAlign = "center"; x.textBaseline = "middle"; x.direction = "rtl"; x.font = "700 270px Amiri, serif"; const g = x.measureText(t), w = Math.min(1.25, 420 / g.width); x.translate(X + 256, 262); x.scale(w, 1.28); x.fillText(t, 0, 0); x.strokeText(t, 0, 0); x.restore(); };
  for (const X of [0, 512]) dolu(x, X + 8, 8, 496, 496, 74); ad(0, "محمد"); ad(512, "الله");
  // çarkıfelek
  dolu(x, 8, 520, 496, 496, 176); { const c = [256, 768]; daire(x, ...c, 190, 235); daire(x, ...c, 172, 110); for (let i = 0; i < 8; i++) { const t = (i / 8) * PI2; x.fillStyle = "rgb(228,228,228)"; x.beginPath(); x.moveTo(...c); for (let j = 0; j <= 14; j++) { const q = (j / 14) * 168, u = t + (j / 14) * 1.1; x.lineTo(c[0] + q * Math.cos(u), c[1] + q * Math.sin(u)); } for (let j = 14; j >= 0; j--) { const q = (j / 14) * 168, u = t + (j / 14) * 1.1 + 0.5 * Math.sqrt(j / 14); x.lineTo(c[0] + q * Math.cos(u), c[1] + q * Math.sin(u)); } x.fill(); } daire(x, ...c, 24, 250); }
  // orta pano: aslı iki satır yazı, okunamadı
  kirp(x, 516, 520, 504, 496, () => { dolu(x, 516, 520, 504, 496, 66); dallar(x, 526, 536, 484, 464, 96, 17, rasgele(6103)); });
  // kapı üstü: iç içe dallı uzun palmet
  kirp(x, 8, 1032, 496, 496, () => { dolu(x, 8, 1032, 496, 496, 84); for (let j = 0; j < 3; j++) for (const s of [-1, 1]) dal(x, 256 + s * 112, 1110 + j * 165, 104, s > 0 ? 0.4 : 2.7, s, 15, { n: 3 }); for (let j = 0; j < 4; j++) palmet(x, 256, 1070 + j * 140, Math.PI / 2, 76, 5); });
  // pencere üstü: iri rumiler
  kirp(x, 520, 1032, 496, 496, () => { dolu(x, 520, 1032, 496, 496, 58); for (const s of [-1, 1]) { dal(x, 768 + s * 132, 1290, 132, s > 0 ? 2.8 : 0.3, s, 22, { n: 5 }); palmet(x, 768 + s * 190, 1130, s > 0 ? 0.6 : 2.5, 80, 3); } palmet(x, 768, 1400, -Math.PI / 2, 150, 5); palmet(x, 768, 1180, -Math.PI / 2, 90, 3); });
}, { tohum: 6105, zemin: 150, dip: 0.48, leke: 0.12 });
export const PN = { muh: [0, 2 / 3, 0.5, 1], allah: [0.5, 2 / 3, 1, 1], cark: [0, 1 / 3, 0.5, 2 / 3], orta: [0.5, 1 / 3, 1, 2 / 3], kapi: [0, 0, 0.5, 1 / 3], pen: [0.5, 0, 1, 1 / 3] };
const pas = () => { const n = 512, [c, x] = tuval(n), r = rasgele(6107); x.fillStyle = "#b9aaa2"; x.fillRect(0, 0, n, n); lekele(x, n, n, 6108, 0.5); for (let i = 0; i < 2600; i++) { const v = r(); x.fillStyle = v < 0.6 ? `rgba(50,24,14,${r() * 0.4})` : v < 0.93 ? `rgba(230,150,100,${r() * 0.25})` : `rgba(250,235,200,${r() * 0.5})`; x.beginPath(); x.ellipse(r() * n, r() * n, 0.6 + r() * 3, 0.6 + r() * 7, 0, 0, 7); x.fill(); } return c; };
const cim = () => { const n = 512, [c, x] = tuval(n), r = rasgele(6109); x.fillStyle = "#74794c"; x.fillRect(0, 0, n, n); for (let i = 0; i < 15000; i++) { const X = r() * n, Y = r() * n, v = r(); x.strokeStyle = v < 0.45 ? `rgba(54,74,30,${0.3 + r() * 0.4})` : v < 0.85 ? `rgba(134,152,76,${0.25 + r() * 0.4})` : `rgba(176,166,104,${0.2 + r() * 0.4})`; x.lineWidth = 1.4; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + (r() - 0.5) * 9, Y + (r() - 0.5) * 9); x.stroke(); } return c; };

let onb = null; unutulacak(() => (onb = null));
export function alMalzeme(cep) {
  if (onb) return onb; const Y = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.94, ...o }), gz = gozenekDoku(), kc = (c, k = cep ? 0.5 : 1) => { if (k === 1) return c; const [y, x] = tuval(c.width * k, c.height * k); x.drawImage(c, 0, 0, y.width, y.height); return y; };
  const [sc, sk] = seritler(), [pc, pk] = pano();
  return (onb = { ...dogaMalzeme(),
    kaTas: isle(Y({ map: gz }), "tas", { uv: [4, 4], guc: 0.6, kabart: 1, doy: 0.12, buyut: 0.6 }), kaDuz: isle(Y({ map: gz }), "puruzlu", { uv: [4, 4], guc: 0.4, kabart: 0.6, doy: 0.08 }),
    kaKulah: isle(Y({ map: doku(kc(blok(6111, ["#d9d2c2", "#cfc7b6", "#e2dccd", "#c5bca9", "#d4ccbb"], { sira: 15, w0: 0.45, w1: 0.85, derz: "#9a907e", dg: 2, yas: 0.2 }))) }), "puruzlu", { uv: [4, 4], guc: 0.5, kabart: 0.7, doy: 0.08, dik: false }),
    kaSerit: Y({ map: doku(kc(sc), { tam: true }), bumpMap: doku(kc(sk), { renk: false }), bumpScale: 3 }), kaPano: Y({ map: doku(kc(pc), { tekrar: false, tam: true }), bumpMap: doku(kc(pk), { renk: false, tekrar: false }), bumpScale: 3 }),
    kaPas: Y({ map: doku(kc(pas())), roughness: 0.6, metalness: 0.25 }), kaKara: Y({ color: "#0c0a09", roughness: 0.6 }), kaCelik: Y({ roughness: 0.5, metalness: 0.45 }), kaCim: Y({ map: doku(cim()) }), kaBitki: Y({ roughness: 1 })
  });
}
