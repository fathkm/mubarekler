// Gömeç Hatun Türbesi: ölçüler ve kaplamalar (tamamı çizim). Renkler Commons'taki serbest lisanslı fotoğraflardan.
import * as THREE from "three";
import { doku, rasgele, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { blok, sarma } from "./bursa-ortak.js";
import { lekele } from "./fatih.js";
import { gozenekDoku } from "./uc-kumbetler-orgu.js";
import { dogaMalzeme } from "./halime-hatun-doga.js";

// Ölçüler (metre; a doğu, b kuzey, h dış zeminden). Plan ve toplam yükseklik Konyapedia'dan (Y. Erdemir), ara kotlar fotoğraf oranından
export const DA = 4, BS = -4.6, BC = 3.65, BN = 4.6, KA = 5; // gövde yarı eni, güney yüz, cephe kütlesinin arkası ve önü, cephe yarı eni
export const PB = -0.4, PE = 1.2, PC = 1; // yan payanda: ortası, taban yarısı, çıkıntısı
export const FL = 1.45, IA = 2.725, IS = -3.65, JW = 2.35, ZS = 6.45, HV = 2.2, HA = 1.9, HF = FL + 3.1; // eyvan zemini, yarı eni, dibi; açıklık yarısı; kemer başlangıcı, tonoz ve kemer yüksekliği; tuğla friz
export const HT = 2.42, HG = 8.78, HM = 9.62, HK = 9.95, HC = 12.25; // taş bölümün üstü, diş arası, diş, köşe dişi, cephe
export const SR = 1 / 12; // tuğla sırası

// Tuğla örgü (2 m): telefonda tek tek tuğla yerine kullanılır
const orgu = (kab) => { const n = 1024, [c, x] = tuval(n), r = rasgele(1290), h = n / 24, T = ["#bfa68a", "#b79d82", "#c6ae93", "#b1957b", "#b1917a", "#c2aa8e"]; x.fillStyle = kab ? "#202020" : "#a88468"; x.fillRect(0, 0, n, n); for (let j = 0; j < 24; j++) { const m = 9, w = n / m; for (let i = 0; i < m; i++) { const X = (i + (j % 2) * 0.5) * w + (r() - 0.5) * 12, v = 150 + r() * 90, y = j * h + 6 + r() * 4, b = h - 13 - r() * 5; for (const o of [0, -n]) { x.fillStyle = kab ? `rgb(${v},${v},${v})` : T[(r() * 6) | 0]; x.beginPath(); x.roundRect(X + o + 4, y, w - 8, b, 7); x.fill(); } } } if (!kab) lekele(x, n, n, 1291, 0.2); return c; };
// Kemer karnındaki mozaik çini: kademeli baklavalar, firuze ve patlıcan moru; dökülen yerlerde harç
const kilim = () => { const W = 1024, H = 384, [c, x] = tuval(W, H), r = rasgele(1291), q = 12, R = ["#42605d", "#2e2a30", "#547570", "#2a3236", "#4a5a5a"]; x.clearRect(0, 0, W, H);
  const gur = (i, j) => Math.sin(i * 0.31 + 1.7 * Math.sin(j * 0.23)) + Math.sin(j * 0.47 + 1.3 * Math.sin(i * 0.19 + 2)) + (r() - 0.5) * 1.5; x.fillStyle = "#8d7b62"; x.beginPath(); for (let k = 0; k < 90; k++) { const t = (k / 90) * 6.2832; x.lineTo(W / 2 + Math.sign(Math.cos(t)) * Math.abs(Math.cos(t)) ** 0.22 * (W / 2 - 16 - r() * 20), H / 2 + Math.sign(Math.sin(t)) * Math.abs(Math.sin(t)) ** 0.22 * (H / 2 - 5 - r() * 8)); } x.fill(); x.globalCompositeOperation = "source-atop";
  for (let j = 0; j < H / q; j++) for (let i = 0; i < W / q; i++) { const d = Math.abs((i % 16) - 8) + Math.abs((j % 16) - 8) + (r() < 0.4 ? ((r() * 5) | 0) - 2 : 0), g = gur(i, j); if (g > 0.8) continue; x.fillStyle = R[(d < 3 ? 1 : d < 6 ? 0 : d < 8 ? 3 : d < 11 ? 2 : 4) % 5]; x.globalAlpha = 0.75 + r() * 0.25; x.fillRect(i * q, j * q, q - 1, q - 1); if (r() < 0.12) { x.fillStyle = "#a58f70"; x.fillRect(i * q, j * q, q * (1 + r()), 3 + r() * 6); } }
  x.globalAlpha = 0.85; x.strokeStyle = "#c3b99c"; x.lineWidth = 3.4; for (let j = 0; j < 2; j++) for (let i = 0; i < 6; i++) { const X = 96 + i * 192 - j * 96, Y = 96 + j * 192; for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { x.beginPath(); x.arc(X + a * 15, Y + b * 15, 10, 0, 7); x.stroke(); } x.strokeRect(X - 9, Y - 9, 18, 18); } x.globalAlpha = 1; lekele(x, W, H, 1292, 0.2); return c; };
// Çerçevenin üst kenarındaki kabartma dallı koyu çini kuşak
const rumiK = () => { const W = 1024, H = 256, [c, x] = tuval(W, H); x.fillStyle = "#46575a"; x.fillRect(0, 0, W, H); for (let i = 0; i < 8; i++) sarma(x, 64 + i * 128, 128, 86, i % 2 ? 1 : -1, { dal: "#6d7f7f", yaprak: ["#6b7c7b", "#5e7072", "#788887"], cicek: ["#6f8080", "#5b6c6f", "#3d4a4f"], kalin: 9, bas: i }); for (const [y, e, f] of [[0, 14, "#6f7a76"], [14, 5, "#313c41"], [238, 18, "#6f7a76"], [232, 5, "#313c41"]]) { x.fillStyle = f; x.fillRect(0, y, W, e); } lekele(x, W, H, 1293, 0.34); const r = rasgele(5); for (let i = 0; i < 26; i++) { x.fillStyle = r() < 0.5 ? "rgba(150,130,104,.55)" : "rgba(34,38,42,.5)"; x.beginPath(); x.ellipse(r() * W, r() * H, 5 + r() * 24, 3 + r() * 9, r() * 3, 0, 7); x.fill(); } return c; };
// 1951 onarım levhası: yazı fotoğraftan okunduğu gibi
const levha = () => { const [c, x] = tuval(768, 320); x.fillStyle = "#a7b1b2"; x.fillRect(0, 0, 768, 320); const r = rasgele(1951); for (let i = 0; i < 34; i++) { x.strokeStyle = `rgba(226,240,240,${0.15 + r() * 0.35})`; x.lineWidth = 1 + r() * 3; x.beginPath(); let X = r() * 768, Y = r() * 320; x.moveTo(X, Y); for (let k = 0; k < 4; k++) x.lineTo((X += (r() - 0.4) * 130), (Y += (r() - 0.5) * 70)); x.stroke(); } x.fillStyle = "#3f5f68"; x.textAlign = "center"; x.textBaseline = "middle"; ["Bu Türbenin Onarımı", "Hayırsever Konyalıların Yardımıyla", "KONYA ve MÜLHAKATI", "ESKİ ESERLERİ SEVENLER DERNEĞİ", "Tarafından 1951 Yılında Yapıldı", "15 Mayıs 1951"].forEach((t, i) => { x.font = `${i === 2 || i === 3 ? "" : "italic "}600 34px Arial, sans-serif`; x.fillText(t, 384, 42 + i * 48, 690); }); return c; };
const pano = () => { const [c, x] = tuval(384, 512); x.fillStyle = "#c69a56"; x.fillRect(0, 0, 384, 512); for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(120,78,30,${0.04 + (i % 5) * 0.025})`; x.fillRect((i * 97) % 384, 0, 3 + (i % 4) * 3, 512); } x.fillStyle = "#4c3015"; x.textAlign = "center"; [["KONYA", 200, 40], ["BÜYÜKŞEHİR", 246, 44], ["BELEDİYESİ", 286, 30], ["TARAFINDAN", 348, 34], ["RESTORE", 392, 34], ["EDİLMİŞTİR", 436, 34]].forEach(([t, y, b]) => { x.font = `700 ${b}px Arial, sans-serif`; x.fillText(t, 192, y, 320); }); x.strokeStyle = "#4c3015"; x.lineWidth = 5; for (let k = 0; k < 8; k++) { x.save(); x.translate(192, 92); x.rotate((k * Math.PI) / 4); x.strokeRect(-26, -26, 52, 52); x.restore(); } return c; };

// Dip duvardaki is: aşağıda koyu, yukarı doğru dağılan leke
const isT = () => { const w = 128, h = 384, [c, x] = tuval(w, h), r = rasgele(1291), o = x.createImageData(w, h), sut = Array.from({ length: w }, () => 0.75 + r() * 0.25); for (let j = 0; j < h; j++) { const y = 1 - j / h, my = 64 + 7 * Math.sin(y * 9) + 4 * Math.sin(y * 23), gen = 26 + 9 * Math.sin(y * 5 + 1), us = Math.min(1, (1 - y) / 0.55) * (0.8 + 0.2 * Math.sin(y * 14)); for (let i = 0; i < w; i++) o.data.set([14, 12, 11, 235 * us * Math.exp(-(((i - my) / gen) ** 2)) * sut[i] * (0.85 + r() * 0.15)], (j * w + i) * 4); } x.putImageData(o, 0, 0); return c; };
let onb = null; unutulacak(() => (onb = null));
export function ghMalzeme(cep) {
  if (onb) return onb; const Y = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.94, ...o }), gz = gozenekDoku(), kis = (c, k) => { if (!cep) return c; const [y, x] = tuval(c.width * k, c.height * k); x.drawImage(c, 0, 0, y.width, y.height); return y; }, iki = (c, o) => { const t = doku(c, o); t.repeat.set(2, 2); return t; }, tek = (c) => doku(kis(c, 0.5), { tekrar: false });
  return (onb = { ...dogaMalzeme(), ghIs: Y({ map: doku(isT(), { tekrar: false }), transparent: true, depthWrite: false }),
    ghTugla: cep ? Y({ map: iki(kis(orgu(0), 0.5)), bumpMap: iki(kis(orgu(1), 0.5), { renk: false }), bumpScale: 2.4 }) : isle(Y({ map: gz }), "puruzlu", { uv: [4, 4], guc: 0.7, kabart: 0.9, doy: 0.1 }),
    ghParca: isle(Y({ map: gz }), "puruzlu", { uv: [4, 4], guc: 0.6, kabart: 0.8, doy: 0.1 }), ghTas: isle(Y({ map: gz }), "tas", { uv: [4, 4], guc: 0.75, kabart: 1.1, doy: 0.12, buyut: 0.6 }),
    ghSiva: isle(Y({ color: "#ffffff", roughness: 0.97 }), "siva", { uv: [4, 4], guc: 0.4, kabart: 0.6, doy: 0.05 }), ghMermer: isle(Y({ map: gz, roughness: 0.6 }), "puruzlu", { uv: [4, 4], guc: 0.25, kabart: 0.25, doy: 0.05 }),
    ghDoseme: isle(Y({ map: doku(blok(1294, ["#a5a199", "#989489", "#b0aba1", "#9d978c"], { sira: 5, w0: 0.9, w1: 1.5, derz: "#837d72", dg: 4, yas: 0.3, n: 512 })) }), "puruzlu", { uv: [4, 4], guc: 0.5, kabart: 0.5, doy: 0.1, dik: false }),
    ghKilim: Y({ map: tek(kilim()), alphaTest: 0.5, roughness: 0.8 }), ghRumi: Y({ map: tek(rumiK()), roughness: 0.85 }), ghLevha: Y({ map: tek(levha()), roughness: 0.4 }), ghPano: Y({ map: tek(pano()), roughness: 0.6 }),
    ghAhsap: isle(Y({ roughness: 0.75 }), "ahsap", { uv: [1.6, 1.6], guc: 0.5, kabart: 0.4, doy: 0.1 }), ghDemir: Y({ color: "#2a2826", roughness: 0.55, metalness: 0.45 }), ghKara: Y({ color: "#0d0c0b", roughness: 0.9 }), ghDuz: Y({ roughness: 0.7 })
  });
}
