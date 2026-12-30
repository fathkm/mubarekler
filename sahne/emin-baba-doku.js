// Emin Baba Tekkesi haziresinin kaplamaları (tamamı çizim).
// Taşlardaki yazılar eldeki fotoğrafta güvenle okunamadığı için yazı çizilmedi; satır bölmelerinin içi kıvrık dalla dolduruldu.
import { oymaM } from "./cimcime-ortak.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { duzT } from "./vezir-ortak.js";
import { oyma, hat, daire, bant, palmet, dolu } from "./hudavend-hatun-oyma.js";
import { tasYuz } from "./hazire-tas-ortak.js";
import { genelM } from "./bulut-b-ortak.js";

const PI = Math.PI, isik = (L, k = [1.22, 1.2, 1.15]) => L.map((c) => c.map((v, i) => v * k[i]));
export const R = {
  tas: isik(T_(["#97968f"])), derz: renk("#6d6b66"), acik: isik([renk("#a8a7a1")])[0], orta: isik([renk("#8f8e87")])[0], koyu: isik([renk("#67645f")])[0], kaide: isik([renk("#9a9b95")])[0], toprak: renk("#6a5c49"), kabuk: renk("#4c4238"), beyaz: renk("#d4d8da"), kirmizi: renk("#5d2a26"), duvar: isik([renk("#757268")])[0],
  yaprak: T_(["#55722b", "#66812f", "#7a9238", "#435c24"]), manolya: T_(["#33491f", "#2a3f1b", "#40582a", "#54703a"]), ot: T_(["#6f9a3c", "#82ab48", "#5b8434"]), sari: renk("#f0cf2a"), kizil: T_(["#8a6238", "#9c7344", "#75502f"]), cali: T_(["#7da23f", "#92b24a", "#638a35", "#a9b553"])
};
const cicek = (x, a, b, q, n = 6) => { daire(x, a, b, q * 1.08, 60); for (let i = 0; i < n; i++) { const u = (i / n) * 2 * PI + 0.3; daire(x, a + Math.cos(u) * q * 0.62, b + Math.sin(u) * q * 0.62, q * 0.42, 110); daire(x, a + Math.cos(u) * q * 0.62, b + Math.sin(u) * q * 0.62, q * 0.35, 222); } daire(x, a, b, q * 0.34, 120); daire(x, a, b, q * 0.27, 250); };
const dalga = (x, X0, X1, Y, b, en, v = 215) => { const n = Math.max(2, Math.round((X1 - X0) / (b * 3.4))), f = (t) => [X0 + (X1 - X0) * t, Y + Math.sin(t * n * PI) * b * 0.6], L = []; for (let i = 0; i <= n * 10; i++) L.push(f(i / (n * 10))); hat(x, L, en, v); for (let i = 0; i < n * 2; i++) { const [a, c] = f((i + 0.5) / (n * 2)), s = i % 2 ? 1 : -1; for (const [q, k] of [[b * 0.34, 90], [b * 0.27, v + 10]]) { x.fillStyle = `rgb(${k},${k},${k})`; x.beginPath(); x.ellipse(a + 3, c + s * b * 0.55, q, q * 0.5, s * 0.7, 0, 7); x.fill(); } } };
const yagmur = (c, y, w, h, r) => { for (let i = 0; i < 120; i++) { const X = r() * w, Y = r() * h, b = 60 + r() * 300, q = 2 + r() * 14, g = c.createLinearGradient(0, Y, 0, Y + b), k = r() < 0.65 ? "44,46,42" : "250,250,244"; g.addColorStop(0, `rgba(${k},${0.04 + r() * 0.1})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(X, Y, q, b); } for (let i = 0; i < 700; i++) { c.fillStyle = r() < 0.65 ? "rgba(50,50,44,.12)" : "rgba(240,242,232,.16)"; c.beginPath(); c.ellipse(r() * w, r() * h, 1 + r() * 5, 1 + r() * 4, r() * 3, 0, 7); c.fill(); } };
// Kaideli taşın yüzü: 0,58 x 1,58 m. Fotoğrafta çelengin üstünde iki ışınlı nişan ile külâha benzer bir kabartma var; yüze benzememesi için nişanlar çizilmedi
const anaT = () => oyma(752, 2048, (x) => { const W = 752, H = 2048, K = 96, Y = (t) => t * H;
  hat(x, [[14, 10], [W - 14, 10], [W - 14, H - 10], [14, H - 10]], 12, 210, true); for (const s of [K + 22, W - K - 22]) hat(x, [[s, Y(0.05)], [s, Y(0.915)]], 7, 215);
  for (let i = 0; i < 9; i++) { cicek(x, 70 + i * 76.5, 48, 34, 6); if (i < 8) palmet(x, 108 + i * 76.5, 62, i % 2 ? 0.8 : 2.3, 40, 3); } hat(x, [[K + 22, 96], [W - K - 22, 96]], 12, 100); hat(x, [[K + 22, 104], [W - K - 22, 104]], 5, 235);
  for (const s of [58, W - 58]) { for (let i = 0; i < 17; i++) { const y = Y(0.085) + i * 104; palmet(x, s + (i % 2 ? 20 : -20), y + 50, i % 2 ? 0.5 : PI - 0.5, 50, 3); cicek(x, s, y, 38, i % 3 ? 6 : 7); } }
  for (let i = 0; i < 9; i++) { cicek(x, 70 + i * 76.5, Y(0.962), 40, 6); if (i < 8) palmet(x, 108 + i * 76.5, Y(0.962), i % 2 ? 1.2 : -1.2, 46, 3); }
  // Külâha benzer kabartma
  for (const [k, v] of [[8, 70], [0, 190]]) { x.fillStyle = `rgb(${v},${v},${v})`; x.beginPath(); x.moveTo(322 - k, 300 + k); x.lineTo(334 - k, 176); x.quadraticCurveTo(376, 122 - k, 418 + k, 176); x.lineTo(430 + k, 300 + k); x.fill(); }
  // Çelenk
  for (let i = 0; i <= 14; i++) { const t = i / 14, a = 130 + t * (W - 260), b = 215 + Math.sin(t * PI) * 205; palmet(x, a, b + 6, i % 2 ? 1.9 : -1.3, 50, 3); cicek(x, a, b, i === 7 ? 46 : 33, i === 7 ? 8 : 6); }
  // Işınlar ve satır bölmeleri
  for (let i = 0; i < 11; i++) { if (i > 3 && i < 7) continue; const u = PI + ((i + 0.5) / 11) * PI; hat(x, [[376 + Math.cos(u) * 74, 636 + Math.sin(u) * 74], [376 + Math.cos(u) * 128, 636 + Math.sin(u) * 128]], 8, 222); } { const L = []; for (let i = 0; i <= 16; i++) L.push([376 + Math.cos(PI + (i / 16) * PI) * 58, 636 + Math.sin(PI + (i / 16) * PI) * 58]); hat(x, L, 8, 225); }
  hat(x, [[K + 62, Y(0.313)], [W - K - 62, Y(0.313)], [W - K - 62, Y(0.912)], [K + 62, Y(0.912)]], 6, 220, true);
  for (const [a, b] of [[0.322, 0.392], [0.406, 0.476], [0.49, 0.56], [0.574, 0.644], [0.658, 0.728], [0.742, 0.808]]) { const X0 = K + 78, X1 = W - K - 78, q = 40, y0 = Y(a), y1 = Y(b); x.beginPath(); x.roundRect(X0, y0, X1 - X0, y1 - y0, q); x.fillStyle = "rgb(96,96,96)"; x.fill(); x.strokeStyle = "rgb(230,230,230)"; x.lineWidth = 7; x.stroke(); dalga(x, X0 + 40, X1 - 40, (y0 + y1) / 2, 36, 9); }
  for (let i = 0; i < 3; i++) { const e = (W - 2 * K - 156) / 3, X0 = K + 78 + i * e; x.beginPath(); x.roundRect(X0 + 5, Y(0.822), e - 10, Y(0.905) - Y(0.822), 14); x.fillStyle = "rgb(96,96,96)"; x.fill(); x.strokeStyle = "rgb(225,225,225)"; x.lineWidth = 6; x.stroke(); for (const k of [0.843, 0.864, 0.885]) dalga(x, X0 + 24, X0 + e - 24, Y(k), 17, 5); }
}, { zemin: 150, dip: 0.6, isik: 0.75, tohum: 6101, leke: 0.4, yum: 2, ton: [250, 250, 246], sonra: yagmur });
// Kaide: üstte dilimli yaprak sıraları; altta set yüzünün dal bezemesi
const kaideT = () => oyma(1024, 512, (x) => { for (let i = 0; i < 9; i++) { palmet(x, 57 + i * 114, 118, -PI / 2, 92, 5); palmet(x, 57 + i * 114, 222, PI / 2, 60, 3); } for (const y of [14, 142, 240]) hat(x, [[0, y], [1024, y]], 8, 225); dolu(x, 0, 256, 1024, 256, 140); for (const y of [270, 498]) hat(x, [[0, y], [1024, y]], 9, 215); { const L = []; for (let i = 0; i <= 64; i++) L.push([i * 16, 384 + Math.sin((i / 64) * 4 * PI) * 52]); bant(x, L, 13); for (let i = 0; i < 8; i++) palmet(x, 64 + i * 128, 384 + (i % 2 ? 26 : -26), i % 2 ? -PI / 2 : PI / 2, 62, 5); } }, { zemin: 150, dip: 0.6, isik: 0.6, tohum: 6111, leke: 0.5, yum: 2, ton: [250, 250, 244], sonra: yagmur });
export const ebMalzeme = (cep) => genelM("eb", cep, 6121, () => ({ ebDuzM: Mt({ map: duzT(), roughness: 0.7 }), ebDuz: Mt({ map: duzT(), roughness: 0.94 }), ebYaprak: Mt({ roughness: 0.7 }), ebAna: oymaM(anaT(), cep, false, { roughness: 0.93, ...(cep ? {} : { bumpScale: 4 }) }), ebKaide: oymaM(kaideT(), cep, false, { roughness: 0.95, ...(cep ? {} : { bumpScale: 1.8 }) }), ...tasYuz("eb", cep) }), { goz: 1.3, iz: 1.4, nem: 1.3 });
