// Sultan II. Mahmud Türbesi: ortak ölçüler, eksenler ve küçük biçim araçları
import { ccw } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { sekilN } from "./bursa-ortak.js";

export const N = 8, AP = 9.6, IA = 7.67, W0 = 1.4518, KUR = 1, ZR = -0.1, ZS = -0.62, DA = -3.9; // iç kot, avlu, cadde, cadde duvarının dış yüzü
export const PW = 2.55, PY = 1.35, PH = 4.9; // büyük pencere: en, alt, boy
const u = [Math.cos(W0), Math.sin(W0)], v = [-u[1], u[0]];
export const P = (a, b) => [u[0] * a + v[0] * b, u[1] * a + v[1] * b], ab = (x, y) => [x * u[0] + y * u[1], x * v[0] + y * v[1]];
export const cok = (a, b) => { let q = -99; for (let k = 0; k < N; k++) q = Math.max(q, a * Math.cos((k * Math.PI) / 4) + b * Math.sin((k * Math.PI) / 4)); return q; };
export const kose = (L) => ccw(L.map((q) => P(...q)));
// Giriş kolu: orta sofa ve iki yandaki kanat (doğuda Nevfidan Kadın Türbesi, batıda ihtisas kütüphanesi)
export const KOL = [[9.2, -3.2], [15.2, -3.2], [15.2, -13.6], [22.6, -13.6], [22.6, -3.2], [26, -3.2], [26, 4.2], [22.6, 4.2], [22.6, 14.2], [15.2, 14.2], [15.2, 4.2], [9.2, 4.2]];

// Yarım daire kemer halkası ve kemerli açıklık (saat yönünün tersine)
export const halka = (x, y, r0, r1, n = 20) => { const f = (r, i) => { const t = (i / n) * Math.PI; return [x + r * Math.cos(t), y + r * Math.sin(t)]; }; return [...Array.from({ length: n + 1 }, (_, i) => f(r1, i)), ...Array.from({ length: n + 1 }, (_, i) => f(r0, n - i))]; };
export const kemerli = (x, w, y, h, n = 20) => { const r = w / 2; return [[x - r, y], [x + r, y], ...Array.from({ length: n + 1 }, (_, i) => { const t = (i / n) * Math.PI; return [x + r * Math.cos(t), y + h - r + r * Math.sin(t)]; })]; };
// Akantuslu başlık: çan, iki sıra yaprak, köşe kıvrımları, tabla
export function baslik(S, F, ad, x, y, w, h, z, c) {
  F.sek(ad, sekilN([[x - w * 0.44, y], [x + w * 0.44, y], [x + w * 0.52, y + h * 0.8], [x - w * 0.52, y + h * 0.8]]), z - 0.06, 0.08, c); const yp = (X, Y, a, b, d) => { const L = [[0, 0], [0.16, 0], [0.13, 0.35], [0.2, 0.7], [0, 1], [-0.2, 0.7], [-0.13, 0.35], [-0.16, 0]]; const q = (k, e) => F.V(X + L[k][0] * a * 2.4, Y + L[k][1] * b, z + 0.02 + d * L[k][1] ** 1.6 + e); for (let k = 0; k < 8; k++) { const m = (k + 1) % 8; S.b(ad).dort(F.V(X, Y + b * 0.45, z + 0.05 + d * 0.3), q(k, 0), q(m, 0), q(m, 0), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], c); } };
  for (let i = 0; i < 4; i++) yp(x + (i - 1.5) * w * 0.27, y, w * 0.24, h * 0.42, 0.1); for (let i = 0; i < 3; i++) yp(x + (i - 1) * w * 0.32, y + h * 0.3, w * 0.24, h * 0.42, 0.15);
  for (const e of [-1, 1]) { S.b(ad).dort(F.V(x + e * w * 0.2, y + h * 0.5, z + 0.05), F.V(x + e * w * 0.34, y + h * 0.5, z + 0.05), F.V(x + e * w * 0.58, y + h * 0.82, z + 0.16), F.V(x + e * w * 0.42, y + h * 0.84, z + 0.14), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], c); cubuk(S, ad, F.V(x + e * w * 0.5, y + h * 0.76, z + 0.04), F.V(x + e * w * 0.5, y + h * 0.76, z + 0.17), h * 0.1, c, 10); } F.kutu(ad, x, y + h * 0.86, z + 0.05, w * 1.2, h * 0.14, 0.26, c); cubuk(S, ad, F.V(x, y + h * 0.88, z + 0.12), F.V(x, y + h * 0.88, z + 0.2), h * 0.09, c, 8);
}
