// Mahperi Hunat Hatun Kümbeti'nin dokuları: geçme kuşaklar, basamaklı sütunce, kemer köşelikleri, Âyetü'l-Kürsî kuşağı.
// Desenler Commons fotoğraflarından çıkarıldı (Bernard Gagnon ve ötekiler, CC BY-SA). Yazı, Kur'an metniyle karşılaştırıldı.
import * as THREE from "three";
import { doku, rasgele, tuval } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { oyma, bant, hat, daire, kirp, dolu, dallar, cerceve, SERIT } from "./hudavend-hatun-oyma.js";
import { gozenekDoku } from "./uc-kumbetler-orgu.js";
import { blok } from "./bursa-ortak.js";

const don = (a, b, t, q) => [a + q * Math.cos(t), b + q * Math.sin(t)];
/* ---------- Şeritler: genişlik g, boy 4g ---------- */
const D = {
  // Dış kuşak: yıldız ve beşgen geçmesi
  iri: (x, X, W, H) => { SERIT.yildiz(x, X, W, H, 5); cerceve(x, X, W, H, 6); },
  // İç kuşak: sık çapraz geçme, altıgen gözler
  ince: (x, X, W, H) => { const n = 10, p = H / n; for (let j = -1; j <= n; j++) for (let i = -1; i <= 3; i++) { const a = X + (i + (j & 1) * 0.5) * (W / 2), b = (j + 0.5) * p; bant(x, Array.from({ length: 6 }, (_, k) => don(a, b, (k * Math.PI) / 3 + Math.PI / 6, p * 0.3)), W * 0.052, { kap: true, oluk: 0.2 }); for (let k = 0; k < 6; k++) { const t = (k * Math.PI) / 3 + Math.PI / 6; bant(x, [don(a, b, t - 0.35, p * 0.3), don(a, b, t + 0.12, p * 0.66)], W * 0.046); } } cerceve(x, X, W, H, 7); },
  // Batı köşesindeki sütunce: üst üste binen, tepesi düz kırık dalgalar
  anahtar: (x, X, W, H) => { const p = W / 2, n = 16, q = H / n; for (let j = -1; j <= n; j++) { const b = (j + 0.5) * q, o = (j & 1) * 0.5, L = []; for (let i = -2; i <= 3; i++) for (const [u, v] of [[0, 0.42], [0.2, 0.42], [0.42, -0.3], [0.78, -0.3]]) L.push([X + (i + o + u) * p, b + v * q]); bant(x, L, q * 0.2, { oluk: 0.24 }); for (let i = -2; i <= 3; i++) bant(x, [[X + (i + o + 0.6) * p, b - q * 0.24], [X + (i + o + 0.6) * p, b + q * 0.3]], q * 0.13); } },
  // Ötekiler: yıldız ağı
  yildiz: (x, X, W, H) => SERIT.yildiz(x, X, W, H, 6),
  // Saçaktaki zincir
  zincir: (x, X, W, H) => { const n = 5, p = H / n, m = X + W / 2; for (let o = 0; o < 2; o++) for (let k = -1; k <= n; k++) { const b = (k + 0.5 + o * 0.5) * p, u = p * 0.4, w = W * 0.25; bant(x, [[m - w, b - u * 0.7], [m, b - u], [m + w, b - u * 0.7], [m + w, b + u * 0.7], [m, b + u], [m - w, b + u * 0.7]], W * 0.1, { kap: true, oluk: 0.22 }); } cerceve(x, X, W, H, 12); },
  // Pencere alınlığı ve mukarnas aralarındaki kıvrık dal
  dal: (x, X, W, H) => { dolu(x, X, 0, W, H, 84); SERIT.rumi(x, X, W, H); cerceve(x, X, W, H, 10); }
};
const AD = Object.keys(D); export const KM = AD.length, MK = Object.fromEntries(AD.map((a, i) => [a, i]));
const atlas = (g) => oyma(g * KM, g * 4, (x, w, h) => AD.forEach((a, i) => kirp(x, i * g, 0, g, h, () => { dolu(x, i * g, 0, g, h, 58); D[a](x, i * g, g, h); })), { tohum: 635, zemin: 58, dip: 0.4, isik: 1.1, leke: 0.2 });

/* ---------- Kemer köşelikleri: 3,08 m x 1,54 m iki pano ---------- */
const kose = (n) => oyma(n, n, (x, W, H, r) => {
  const h = H / 2;
  // Üst yarı: yatay ve dikey çizgi takımlarının basamak basamak dönüşü, düğümlerde küçük yıldızlar
  kirp(x, 0, 0, W, h, () => { dolu(x, 0, 0, W, h, 62); const p = W / 14, e = p * 0.085; for (let j = -1; j <= h / p + 1; j++) for (let i = -1; i <= 15; i++) { const a = i * p, b = j * p, k = (i + j) & 1; for (let q = 0; q < 5; q++) { const s = (q + 0.5) / 5; if (k) bant(x, [[a - p * 0.12 + q * p * 0.05, b + s * p], [a + p * (0.72 + 0.09 * q), b + s * p]], e, { alt: 40 }); else bant(x, [[a + s * p, b - p * 0.12 + q * p * 0.05], [a + s * p, b + p * (0.72 + 0.09 * q)]], e, { alt: 40 }); } }
    for (let j = 0; j <= h / p; j += 2) for (let i = 1; i <= 14; i += 3) { const a = (i + (j % 4 ? 1.5 : 0)) * p, b = (j + 0.5) * p; daire(x, a, b, p * 0.36, 45); daire(x, a, b, p * 0.3, 160); for (let k = 0; k < 8; k++) hat(x, [[a, b], don(a, b, (k * Math.PI) / 4, p * 0.25)], p * 0.09, 245); daire(x, a, b, p * 0.08, 90); } });
  // Alt yarı: kancalı geçme ve on iki dilimli gülçeler
  kirp(x, 0, h, W, h, () => { dolu(x, 0, h, W, h, 60); const p = W / 9, q = p * 0.866; for (let j = -1; j <= h / q + 1; j++) for (let i = -1; i <= 10; i++) { const a = (i + (j & 1) * 0.5) * p, b = h + (j + 0.4) * q, L = []; for (let k = 0; k < 6; k++) L.push(don(a, b, (k * Math.PI) / 3 + Math.PI / 6, p * 0.27)); bant(x, L, p * 0.055, { kap: true, oluk: 0.2 }); for (let k = 0; k < 6; k++) { const t = (k * Math.PI) / 3 + Math.PI / 6; bant(x, [don(a, b, t, p * 0.27), don(a, b, t + 0.1, p * 0.42), don(a, b, t + 0.55, p * 0.44), don(a, b, t + 0.62, p * 0.33)], p * 0.055, { oluk: 0.2 }); } if ((i + j * 2) % 3 === 0) { daire(x, a, b, p * 0.2, 120); for (let k = 0; k < 12; k++) daire(x, ...don(a, b, (k * Math.PI) / 6, p * 0.12), p * 0.036, 235); daire(x, a, b, p * 0.05, 250); } else bant(x, Array.from({ length: 6 }, (_, k) => don(a, b, (k * Math.PI) / 3, p * 0.12)), p * 0.045, { kap: true }); } }); void r;
}, { tohum: 636, zemin: 60, dip: 0.42, isik: 1.1, leke: 0.2 });

/* ---------- Yazı kuşağı ---------- */
// Âyetü'l-Kürsî (Bakara 255). Batı ve kuzeybatı yüzlerindeki bölünüş fotoğraftan; ötekiler sırayla tahmin.
export const YAZI = [
  "يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ", "أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا", "بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ", "وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ",
  null, "بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيمِ", "اللهُ لَا إِلٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ", "لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مَنْ ذَا الَّذِي"
];
// Taşta hareke yoktur
export const sade = (t) => t.replace(/[\u064B-\u065F\u0670]/g, "");
const kusak = (n) => oyma(n, n, (x, W, H, r) => { const h = H / 8; YAZI.forEach((t, i) => kirp(x, 0, i * h, W, h, () => { dolu(x, 0, i * h, W, h, 118); if (!t) dallar(x, 6, i * h + 8, W - 12, h - 16, h * 0.42, h * 0.07, r); else { x.save(); x.direction = "rtl"; x.textAlign = "center"; x.textBaseline = "alphabetic"; x.font = `700 ${h * 0.6}px Amiri`; const s = sade(t), m = x.measureText(s), en = m.width, by = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent, ky = Math.min((h * 0.8) / by, 1.5), kx = Math.min((W * 0.965) / en, ky * 1.75); x.translate(W / 2, i * h + h / 2 + ((m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2) * ky); x.scale(kx, ky); for (const [e, v] of [[h * 0.05, 45], [h * 0.02, 200]]) { x.strokeStyle = `rgb(${v},${v},${v})`; x.lineWidth = e; x.lineJoin = "round"; x.strokeText(s, 0, 0); } x.fillStyle = "rgb(248,248,248)"; x.fillText(s, 0, 0); x.restore(); } dolu(x, 0, i * h, W, h * 0.035, 235); dolu(x, 0, (i + 1) * h - h * 0.035, W, h * 0.035, 235); })); }, { tohum: 637, zemin: 118, dip: 0.36, isik: 1.15, leke: 0.15 });

/* ---------- Örgü ve döşeme ---------- */
const kar = ["#7b7872", "#74716b", "#827e77", "#6c6964", "#88827a", "#77736d", "#898580"];
let onb = null; unutulacak(() => (onb = null));
export function mhMalzeme(cep) {
  if (onb) return onb; const Y = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.94, ...o }), gz = gozenekDoku(), cift = ([c, k], g, tekrar = true) => ({ map: doku(c, { tekrar, tam: true }), bumpMap: doku(k, { renk: false, tekrar }), bumpScale: g }), at = cift(atlas(cep ? 128 : 256), 9);
  const ic = (o) => { const m = Y(o); m.onBeforeCompile = (h) => { h.fragmentShader = h.fragmentShader.replace("#include <lights_fragment_begin>", THREE.ShaderChunk.lights_fragment_begin.replace("#if ( NUM_HEMI_LIGHTS > 0 )", "#if 0")); }; return m; };
  // Kabartma ile zemin aynı taştandır: renk farkını kıs, derinliği gölge versin
  const yat = (m, a) => { const c = m.map.image, x = c.getContext("2d"); x.fillStyle = `rgba(196,192,186,${a})`; x.fillRect(0, 0, c.width, c.height); return m; }; yat(at, 0.55);
  return (onb = {
    mhTas: isle(Y({ map: gz }), "tas", { uv: [4, 4], guc: 0.75, kabart: 1.1, doy: 0.08, buyut: 0.6 }), mhSilme: isle(Y({ map: gz }), "puruzlu", { uv: [4, 4], guc: 0.4, kabart: 0.6, doy: 0.06 }), mhMermer: isle(Y({ map: gz, roughness: 0.7 }), "mermer", { uv: [4, 4], guc: 0.55, kabart: 0.4, doy: 0.25, dik: false }),
    mhOyma: Y(at), mhKose: Y(yat(cift(kose(cep ? 1024 : 2048), 4, false), 0.55)), mhYazi: Y(yat(cift(kusak(cep ? 1024 : 2048), 5, false), 0.4)),
    mhBlok: isle(Y({ map: doku(blok(638, kar, { sira: 10, w0: 0.55, w1: 1.15, derz: "#6f685f", dg: 3, yas: 0.35, damar: 1 })) }), "tas", { uv: [4, 4], guc: 0.5, kabart: 0.7, doy: 0.08 }),
    mhYer: isle(Y({ map: doku(blok(639, ["#a7a39b", "#9c988f", "#b0aca4", "#948f87", "#aaa59b"], { sira: 10, w0: 0.45, w1: 0.8, derz: "#7f7a72", dg: 3, yas: 0.3, damar: 1 })), roughness: 0.88 }), "puruzlu", { uv: [4, 4], guc: 0.35, kabart: 0.4, doy: 0.06, dik: false }),
    mhCati: Y({ map: doku(blok(1317, ["#6c6963", "#625f59", "#77736b", "#5a5751"], { sira: 6, w0: 0.6, w1: 1.1, derz: "#48453f", dg: 3, yas: 0.4, n: 512 })), roughness: 0.92 }), mhKara: Y({ color: "#0c0b0a", roughness: 1 }), mhCam: Y({ color: "#15181a", roughness: 0.4, metalness: 0.1 }), mhAhsap: Y({ color: "#8f6a45", roughness: 0.62 }), mhDemir: Y({ color: "#5fb3b0", roughness: 0.45, metalness: 0.25 }), mhLevha: Y({ color: "#1d2636", roughness: 0.35 }), mhYaprak: Y({ roughness: 0.9 }),
    icMhTas: isle(ic({ map: gz }), "tas", { uv: [4, 4], guc: 0.6, kabart: 0.9, doy: 0.06, buyut: 0.6 }), icMhMermer: isle(ic({ map: gz, roughness: 0.5 }), "mermer", { uv: [4, 4], guc: 0.6, kabart: 0.3, doy: 0.3, dik: false }), icMhOyma: ic(at), icMhGun: ic({ color: "#fff", emissive: "#e8eef2", emissiveIntensity: 0.75 }), icMhHali: isle(ic({ map: doku(hali()), roughness: 1 }), "hali", { uv: [2, 2], guc: 0.5, kabart: 0.5, dik: false }), icMhAhsap: ic({ color: "#8a5a30", roughness: 0.6 }), icMhYesil: ic({ color: "#1d5a43", roughness: 0.9 })
  });
}
// Sade dokuma: ince çizgili halı
function hali() { const [c, x] = tuval(256), r = rasgele(640); x.fillStyle = "#6d2a26"; x.fillRect(0, 0, 256, 256); for (let i = 0; i < 8; i++) { x.fillStyle = ["#87403a", "#c7a978", "#31475a", "#87403a"][i % 4]; x.fillRect(0, i * 32 + 4, 256, i % 4 === 1 ? 3 : 6); } for (let i = 0; i < 5000; i++) { x.fillStyle = `rgba(${r() < 0.5 ? "0,0,0" : "255,235,210"},.07)`; x.fillRect(r() * 256, r() * 256, 1, 3); } return c; }
