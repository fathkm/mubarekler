// I. İzzeddin Keykâvus Türbesi (Sivas Şifaiye) kaplamaları: tamamı çizimdir. Renkler Commons fotoğraflarından (Dosseman, R Prazeres; CC BY-SA 4.0) ölçüldü.
// Kitâbe kuşağı ve kûfî panolar fotoğraftan izlendi (izzeddin-sifaiye-iz.js); fotoğrafta seçilmeyen küçük yazıların yeri boştur.
import * as THREE from "three";
import { doku, rasgele } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { blok } from "./bursa-ortak.js";
import { izBas } from "./izzeddin-sifaiye-iz.js";
import { ciz, lekele } from "./fatih.js";

const PI = Math.PI, AK = "#ddd3c6", TUG = "#b0694a", TUGK = "#94573e", TUR = "#3a83a4", TURK = "#25677f", LAC = "#34497c", SY = "#17191d", KRM = "#d8cdbb";
const hat = (x, r, k, p, kapa) => { x.strokeStyle = r; x.lineWidth = k; x.lineJoin = "miter"; x.beginPath(); p.forEach((q, i) => (i ? x.lineTo(...q) : x.moveTo(...q))); if (kapa) x.closePath(); x.stroke(); };
const cok = (X, Y, r, n, f = 0) => Array.from({ length: n }, (_, i) => [X + r * Math.cos(f + (i / n) * 2 * PI), Y + r * Math.sin(f + (i / n) * 2 * PI)]);
const dol = (x, r, p) => { x.fillStyle = r; x.beginPath(); p.forEach((q, i) => (i ? x.lineTo(...q) : x.moveTo(...q))); x.fill(); };
const yildiz = (X, Y, r, n, ic, f = -PI / 2) => Array.from({ length: n * 2 }, (_, i) => { const q = i % 2 ? r * ic : r, t = f + (i / n) * PI; return [X + q * Math.cos(t), Y + q * Math.sin(t)]; });

const tugla = () => ciz(512, 512, "#a99c8b", (x, w, h, r) => { const n = 24, H = h / n, E = w / 8, C = ["#94755f", "#8c6c57", "#9c7f69", "#87664f", "#a0866e", "#906e5a"]; for (let j = 0; j < n; j++) for (let i = -1; i < 9; i++) { x.fillStyle = C[(r() * C.length) | 0]; x.fillRect(i * E + (j % 2 ? E / 2 : 0) + 2, j * H + 3 + r() * 1.5, E - 4, H - 7); } lekele(x, w, h, 5, 0.16); }); // 2 m
// Köşeli geçme bordür (u boyunca döner)
const meander = () => ciz(512, 256, TUG, (x, w, h, r) => { const s = 128; for (let i = -1; i < 5; i++) { const X = i * s, k = 19, p = [[0.06, 0.2], [0.44, 0.2], [0.44, 0.8], [0.82, 0.8]].map(([a, b]) => [X + a * s, b * h]); hat(x, AK, k, p); hat(x, AK, k, [[X + 0.06 * s, 0.2 * h], [X + 0.06 * s, 0.55 * h]]); hat(x, AK, k, [[X + 0.82 * s, 0.8 * h], [X + 0.82 * s, 0.45 * h]]); hat(x, AK, k * 0.8, [[X + 0.68 * s, 0.06 * h], [X + 0.68 * s, 0.28 * h], [X + 0.94 * s, 0.28 * h]]); hat(x, AK, k * 0.8, [[X + 0.2 * s, 0.94 * h], [X + 0.2 * s, 0.72 * h], [X - 0.06 * s, 0.72 * h]]); } x.fillStyle = TUGK; x.fillRect(0, 0, w, 6); x.fillRect(0, h - 6, w, 6); lekele(x, w, h, 9, 0.12); });
// Üç yönlü çubuk örgüsü: her eşkenar üçgenin içi kendi yönünde koşut beyaz çubuklarla dolu
const kagome = (sr = TUG) => ciz(512, 444, sr, (x, w, h) => { const d = 128, y = 111; for (let j = -1; j < 5; j++) for (let i = -2; i < 6; i++) { const X = i * d + (Math.abs(j % 2) ? d / 2 : 0), Y = j * y, A = [X, Y], Bq = [X + d, Y], Cq = [X + d / 2, Y + y], D = [X + d * 1.5, Y + y], uc = (p, q, r) => { const m = [(p[0] + q[0] + r[0]) / 3, (p[1] + q[1] + r[1]) / 3]; for (const [k0, k1] of [[0.1, 0.27], [0.4, 0.57], [0.7, 0.93]]) { const L = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], f = [L(p, r, k0), L(q, r, k0), L(q, r, k1), L(p, r, k1)].map((v) => L(m, v, 0.9)); dol(x, AK, f); } }, s = (((i - Math.floor(j / 2)) % 3) + 3) % 3, u = [[A, Bq, Cq], [Bq, Cq, A], [Cq, A, Bq]][s], v = [[D, Cq, Bq], [Cq, Bq, D], [Bq, D, Cq]][s]; uc(...u); uc(...v); } lekele(x, w, h, 15, 0.1); });
// Altı kollu çiçekli dolgu: köşeliklerde beyaz çubuk yapraklar
const cicek = () => ciz(256, 222, TUG, (x, w, h) => { for (const [X, Y] of [[0, 0], [128, 0], [256, 0], [64, 111], [192, 111], [-64, 111], [320, 111], [0, 222], [128, 222], [256, 222]]) for (let k = 0; k < 6; k++) { const t = (k * PI) / 3 + PI / 6, c = Math.cos(t), s = Math.sin(t), q = (a, b) => [X + a * c - b * s, Y + a * s + b * c]; dol(x, AK, [q(13, -6), q(46, -7), q(58, -20), q(64, -14), q(64, 14), q(58, 20), q(46, 7), q(13, 6)]); } lekele(x, w, h, 16, 0.1); });
const pano = () => ciz(1024, 1024, TUG, (x) => {
  const kutu = (X, Y, w, h, f) => { x.save(); x.beginPath(); x.rect(X, Y, w, h); x.clip(); x.translate(X, Y); x.fillStyle = AK; x.fillRect(0, 0, w, h); f(w, h); x.restore(); };
  // Panolar ve alınlıklar: fotoğraftan izlenen çevritler (…M firuze, …T tuğla)
  for (const [X, Y, w, h, ad, iki] of [[0, 0, 384, 384, "sol"], [384, 0, 640, 280, "orta"], [0, 384, 384, 384, "sag", 1], [384, 290, 384, 384, "alO", 1], [384, 684, 384, 230, "kapi"], [768, 300, 256, 330, "alS", 1], [768, 640, 256, 330, "alG", 1]]) kutu(X, Y, w, h, () => {
    izBas(x, ad + "M", TUR, 0, 0, w, h); if (iki) izBas(x, ad + "T", TUG, 0, 0, w, h);
    if (ad === "alG") for (const u of [0, w - 54]) { x.fillStyle = "#c3cfd6"; x.fillRect(u + 5, h - 40, 44, 32); hat(x, TUR, 3, [[u + 5, h - 40], [u + 49, h - 40], [u + 49, h - 8], [u + 5, h - 8]], 1); } // usta imzası okunmuyor: boş
    if (ad !== "alO") hat(x, ad[0] === "a" ? TUR : AK, 6, [[2, 0], [2, h - 2], [w - 2, h - 2], [w - 2, 0]]);
  });
  // baklava yüzlü çini başlık
  kutu(0, 780, 128, 128, (w) => { x.fillStyle = TUG; x.fillRect(0, 0, w, w); dol(x, TURK, [[64, 2], [126, 64], [64, 126], [2, 64]]); hat(x, "#8fc3d6", 5, [[64, 14], [114, 64], [64, 114], [14, 64]], 1); for (let i = 0; i < 4; i++) { const t = (i * PI) / 2; hat(x, "#bfe0ea", 6, [[64 + 8 * Math.cos(t), 64 + 8 * Math.sin(t)], [64 + 30 * Math.cos(t), 64 + 30 * Math.sin(t)]]); hat(x, "#bfe0ea", 5, [[64 + 26 * Math.cos(t), 64 + 26 * Math.sin(t)], [64 + 13 * Math.cos(t + PI / 4), 64 + 13 * Math.sin(t + PI / 4)], [64 + 26 * Math.cos(t + PI / 2), 64 + 26 * Math.sin(t + PI / 2)]]); } });
  lekele(x, 1024, 1024, 21, 0.1);
});
// Kitâbe kuşağı: lacivert çini üstüne beyaz sülüs; harfler fotoğraftan izlendi
const kusak = () => ciz(2048, 128, LAC, (x, w, h) => { izBas(x, "kit", "#e6dfd3", 6, 2, w - 12, h - 4); lekele(x, w, h, 27, 0.08); });
// Tonoz alınlığı: sarımsı tuğla üstünde firuze sırlı baklava zinciri; 2 m
const alin = () => ciz(256, 256, "#75675a", (x, w, h, r) => { const n = 32, H = h / n, m = 32, E = w / m, C = ["#a98261", "#9a7352", "#b58f6b", "#8f6a4d"], C2 = [TUR, "#2a7a96", "#3a95ae"]; for (let j = 0; j < n; j++) for (let i = 0; i < m; i++) { const a = (i + j) % 16, b = (i - j + 64) % 16, mv = (a < 2 && (b % 8) > 1) || (b < 2 && (a % 8) > 1); x.fillStyle = mv ? C2[(r() * 3) | 0] : C[(r() * 4) | 0]; x.fillRect(i * E + 0.5, j * H + 0.8, E - (mv ? 1 : i % 2 ? 0.8 : 0), H - 1.6); } lekele(x, w, h, 33, 0.14); });
// Kasnak nişleri: beyaz sıva üstünde tuğla kırmızısı ince şeritlerle altı köşeli yıldız ve sekizgen geçme
const kasnak = () => ciz(384, 576, "#e2dad0", (x, w, h) => { x.save(); x.scale(0.75, 0.75); const R = "#ab5f38", R2 = "#b8734c"; for (let j = -1; j < 5; j++) for (let i = -1; i < 4; i++) { const X = i * 171 + 85, Y = j * 192 + 96, t = (i + j) % 2; hat(x, R, 11, cok(X, Y, 88, 8, PI / 8), 1); hat(x, R2, 9, yildiz(X, Y, 36, 6, 0.58), 1); for (let k = 0; k < 8; k++) { const a = (k * PI) / 4, c = [Math.cos(a), Math.sin(a)]; hat(x, R, 9, [[X + 52 * c[0] - 20 * c[1], Y + 52 * c[1] + 20 * c[0]], [X + 81 * c[0], Y + 81 * c[1]], [X + 52 * c[0] + 20 * c[1], Y + 52 * c[1] - 20 * c[0]]]); } hat(x, R2, 9, cok(X + 85, Y + 96, t ? 30 : 34, 4, 0), 1); } x.restore(); lekele(x, w, h, 39, 0.16); });
// Sultan sandukasının mozaiği: solda siyah zeminde, sağda kobaltlı zeminde fildişi çubuklar; rozetlerin ortası firuze. Her yarı 1 m
const siyah = () => ciz(1024, 512, SY, (x, w, h, r) => {
  for (const s of [0, 1]) { x.save(); x.beginPath(); x.rect(s * 512, 0, 512, 512); x.clip(); x.translate(s * 512, 0);
    const G = 36, M = [[128, 128], [384, 384]], uz = (X, Y) => Math.min(...M.flatMap(([a, b]) => [-512, 0, 512].flatMap((i) => [-512, 0, 512].map((j) => Math.hypot(X - a - i, Y - b - j))))), cb = (X, Y, a, L, k) => { const c = Math.cos(a), q = Math.sin(a), v = (m, n) => [X + m * c - n * q, Y + m * q + n * c]; dol(x, KRM, [v(-L, -k * 1.35), v(-L * 0.6, -k * 0.8), v(L * 0.6, -k * 0.8), v(L, -k * 1.35), v(L, k * 1.35), v(L * 0.6, k * 0.8), v(-L * 0.6, k * 0.8), v(-L, k * 1.35)]); };
    if (s) for (const [a, b] of M) for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (let k = 0; k < 24; k++) { const t = (k * PI) / 12 + 0.13, R = 62 + (k % 3) * 48; dol(x, "#2a479c", cok(a + i * 512 + R * Math.cos(t), b + j * 512 + R * Math.sin(t), 13, 4, t)); }
    for (const [a, b] of M) for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) { const X = a + i * 512, Y = b + j * 512; dol(x, "#2f9c86", cok(X, Y, 19, 14)); for (let k = 0; k < 12; k++) { const t = (k * PI) / 6; cb(X + 38 * Math.cos(t), Y + 38 * Math.sin(t), t, 12, 4.4); for (const [R, e, L] of [[74, 0.55, 17], [112, -0.62, 19], [150, 0.7, 19]]) for (const g of [-1, 1]) { const T = t + g * (PI / 24), P = [X + R * Math.cos(T), Y + R * Math.sin(T)]; if (uz(...P) > R - 2) cb(...P, T + g * e, L * 0.78, 5.6); } } }
    for (let j = 0; j < 512 / G; j++) for (let i = 0; i < 512 / G; i++) { const X = i * G + 9 + (j % 2) * 18, Y = j * G + 9; if (uz(X, Y) > 172) cb(X, Y, ((i + j) % 2 ? 0.62 : -0.62) + (j % 3 ? 0 : PI / 2), 13, 5.4); }
    x.restore(); }
  lekele(x, w, h, 45, 0.1); });
// Firuze altıgen çini; 1,2 x 1,04 m
const altigen = () => ciz(512, 444, "#c9dcd6", (x, w, h, r) => { const d = 128, y = 111; for (let j = -1; j < 6; j++) for (let i = -1; i < 6; i++) { const X = i * d + (Math.abs(j % 2) ? d / 2 : 0), Y = j * y, g = rasgele(((i + 4) % 4) * 7 + ((j + 4) % 4) * 31 + 3)(); dol(x, ["#1f8791", "#1b7f8c", "#238e99", "#1d8390"][(g * 4) | 0], cok(X, Y, 72, 6, PI / 6)); } void r; lekele(x, w, h, 51, 0.14); });
// Oymalı gri taş: on iki kollu yıldızlar çevresinde kabaran küçük parçalar; 0,5 m
const oyma = () => ciz(256, 256, "#77706a", (x, w, h) => { for (const [X, Y] of [[64, 64], [192, 192], [-64, 192], [320, 64], [64, 320], [192, -64]]) { const pr = (r0, L, k, n, f) => { for (let i = 0; i < n; i++) { const t = f + (i / n) * 2 * PI, c = Math.cos(t), s = Math.sin(t), q = (a, b) => [X + a * c - b * s, Y + a * s + b * c], p = [q(r0, 0), q(r0 + L * 0.45, k), q(r0 + L, 0), q(r0 + L * 0.45, -k)]; dol(x, "#524b46", p.map(([a, b]) => [a + 2, b + 3])); dol(x, "#a69c92", p); } }; dol(x, "#524b46", yildiz(X + 2, Y + 3, 17, 12, 0.75)); dol(x, "#b3a193", yildiz(X, Y, 17, 12, 0.75)); pr(20, 20, 4.5, 12, 0); pr(40, 16, 7, 12, PI / 12); pr(56, 17, 6.5, 12, 0); pr(74, 14, 7, 12, PI / 12); } for (const [X, Y] of [[192, 64], [64, 192], [0, 0], [256, 256], [256, 0], [0, 256], [128, 128]]) { dol(x, "#524b46", yildiz(X + 2, Y + 2, 13, 6, 0.6)); dol(x, "#a69c92", yildiz(X, Y, 13, 6, 0.6)); } lekele(x, w, h, 57, 0.14); });

let onb = null; unutulacak(() => (onb = null));
export function izMalzeme() {
  if (onb) return onb;
  const Y = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.85, ...o }), ic = (o) => { const m = Y(o); m.onBeforeCompile = (h) => { h.fragmentShader = h.fragmentShader.replace("#include <lights_fragment_begin>", THREE.ShaderChunk.lights_fragment_begin.replace("#if ( NUM_HEMI_LIGHTS > 0 )", "#if 0")); }; return m; }, tek = (c) => doku(c, { tekrar: false });
  const tas = doku(blok(1217, ["#cfc7b8", "#d8d2c5", "#ccc0a6", "#d3cab6", "#c2baac", "#dbd6cb", "#c9bb9c", "#d1c8b8"], { sira: 9, w0: 0.6, w1: 1.3, derz: "#958c7d", dg: 3, yas: 0.13 })), tg = doku(tugla());
  const kab33 = (f) => ({ bumpMap: doku(f(), { renk: false }), bumpScale: 7 }); // beyaz çubuklar tuğla zeminden kabarık (33. tur)
  const parlak = (m, k = 1.6) => (m.color.multiplyScalar(k), m); // eyvan gölgesinde kalan çini
  return (onb = {
    izTas: isle(Y({ map: tas, roughness: 0.92 }), "tas", { uv: [4, 4], guc: 0.5, kabart: 0.8, doy: 0.2 }), izTugla: isle(Y({ map: tg, roughness: 0.92 }), "puruzlu", { uv: [2, 2], guc: 0.35, kabart: 0.5, doy: 0.1 }),
    izMeander: parlak(Y({ map: doku(meander()), ...kab33(meander), roughness: 0.8 }), 2.05), izKagome: parlak(Y({ map: doku(kagome()), ...kab33(kagome), roughness: 0.8 }), 2.05), izCicek: parlak(Y({ map: doku(cicek()), ...kab33(cicek), roughness: 0.8 }), 2.05), izPano: parlak(Y({ map: tek(pano()), roughness: 0.45 })), izKusak: parlak(Y({ map: tek(kusak()), roughness: 0.4 })), izCini: parlak(Y({ color: AK, roughness: 0.4 })), izAlin: Y({ map: doku(alin()), roughness: 0.7 }), izKasnak: Y({ map: tek(kasnak()), roughness: 0.88 }),
    izFiruze: Y({ color: "#2f86a3", roughness: 0.3 }), izAhsap: Y({ color: "#7a4b28", roughness: 0.55 }), izGolge: Y({ color: "#15161a", roughness: 0.4 }), izDemir: Y({ color: "#2a2623", roughness: 0.75 }), izKursun: Y({ color: "#8d959e", roughness: 0.6, metalness: 0.35 }),
    icIzTas: ic({ map: tas, color: "#dcd9d6", roughness: 0.93 }), icIzTugla: ic({ map: tg, roughness: 0.93 }), icIzYer: ic({ map: tas, color: "#5c5a5c", roughness: 0.92 }), icIzSiyah: ic({ map: doku(siyah()), roughness: 0.5 }), icIzAltin: ic({ color: "#a9782f", roughness: 0.45, metalness: 0.4 }), icIzKagit: ic({ color: "#e4dcc0", roughness: 0.9 }), icIzLacivert: ic({ color: "#343b57", roughness: 0.8 }), icIzAltigen: ic({ map: doku(altigen()), color: "#d2d2d2", roughness: 0.35 }), icIzOyma: ic({ map: doku(oyma()), roughness: 0.8 }), icIzTasD: ic({ color: "#968f87", roughness: 0.9 }), icIzKirmizi: ic({ color: "#6f332d", roughness: 0.85 }), icIzGun: ic({ color: "#ffffff", emissive: "#eef4fb", emissiveIntensity: 1.3 }), icIzAhsap: ic({ color: "#7a4b28", roughness: 0.55 }), icIzYesil: ic({ color: "#3f8f2e", roughness: 0.95 })
  });
}
