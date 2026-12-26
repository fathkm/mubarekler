// YEŞİL CAMİ (Bursa): Yeşil Türbe'nin karşısındaki cami
// Dayanak: OpenStreetMap bina sınırı (ters T plan) ve Wikimedia Commons fotoğrafları (serbest lisanslı). Yükseklikler fotoğraftan oranlanmıştır.
// Yerel eksen: a ön yüz boyunca doğuya, b kıbleye; başlangıç ön yüzün batı köşesi.
import * as THREE from "three";
import { renk, B, uz, ccw, ofset, cokgenP, temel, feneri } from "./yapi.js";
import { doku, tuval } from "./dokular.js";
import { isle } from "./foto.js";
import { yuz, cokTorna, kemerN, sekilN, dortN, dalliZemin, gul, eskit, blok } from "./bursa-ortak.js";

const oyma = () => { // mermer oyma rûmî yüzey
  const n = 512, [c, x] = tuval(n); x.fillStyle = "#a59f92"; x.fillRect(0, 0, n, n); dalliZemin(x, n, n, 40, 81, { dal: "#e4dfd2", yaprak: ["#ddd6c6", "#eae3d4"], cicek: ["#e9e4d8", "#d6d0c2", "#b9b3a6"], kalin: 5 }); eskit(c, x, 82, 0.16); return c; };
const kusakO = () => { const w = 512, h = 128, [c, x] = tuval(w, h); x.fillStyle = "#b3ad9f"; x.fillRect(0, 0, w, h); x.strokeStyle = "#e9e4d8"; x.lineWidth = 9; for (const e of [1, -1]) { x.beginPath(); for (let i = 0; i <= 128; i++) x.lineTo(i * 4, 64 + e * 34 * Math.sin((i / 128) * 6.2832 * 4)); x.stroke(); } for (let i = 0; i < 9; i++) gul(x, i * 64, 64, 13, ["#efeadf", "#ddd7c9", "#a59f92"]); x.fillStyle = "#e9e4d8"; x.fillRect(0, 4, w, 8); x.fillRect(0, h - 12, w, 8); return c; };
export const camiMalzeme = () => { const D = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.85, ...o }); return {
  ycMermer: isle(D({ map: doku(blok(83, ["#d8d4ca", "#c9c6be", "#e0dbd0", "#cfcabf", "#bdbcb8", "#e3ded4"], { sira: 7, damar: 7, derz: "#8f8e88", yas: 0.22 })), roughness: 0.68 }), "mermer", { uv: [4, 4], guc: 0.4, kabart: 0.6, doy: 0.3 }),
  ycTas: isle(D({ map: doku(blok(84, ["#b7b3a9", "#a8a49b", "#c2bdb1", "#9d9a93"], { sira: 10, w0: 0.5, w1: 1.1, derz: "#7d796f", yas: 0.24 })) }), "tas", { uv: [4, 4], guc: 0.5, kabart: 0.8, doy: 0.3 }),
  ycOyma: D({ map: doku(oyma()), roughness: 0.75 }), ycKusak: D({ map: doku(kusakO()), roughness: 0.75 })
}; };

export function CAMI(S) {
  const kay = S.t.kay || [13.6, 2.6], A = [-30.8 - kay[0], 94.1 - kay[1]], u = [0.851, 0.526], v = [0.526, -0.851], K = (a, b) => [A[0] + u[0] * a + v[0] * b, A[1] + u[1] * a + v[1] * b], g = S.ham(...K(18.8, 16)) + 0.1;
  const ab = (x, y) => { const X = x - A[0], Y = y - A[1]; return [X * u[0] + Y * u[1], X * v[0] + Y * v[1]]; }, plan = [K(0, 0), K(0, 31.8), K(9.5, 31.8), K(9.5, 41.2), K(28.9, 41.2), K(28.9, 31.8), K(37.6, 31.8), K(37.6, 0)];
  return { K, u, v, g, plan, sadirvan: K(18.1, -17.2), bak: [...K(19, 30), g + 11], uzak(x, y) { const [a, b] = ab(x, y); return Math.hypot(Math.max(0, -2 - a, a - 39.6), Math.max(0, -21 - b, b - 42.6)); },
    dolu: [plan, cokgenP(K(18.1, -17.2), 3, 8)], alan: [["andezitZ", ccw([K(-1, -22), K(39, -22), K(39, -26), K(-1, -26)])], ["andezitZ", ccw([K(14.6, -1.2), K(23, -1.2), K(24.8, -22), K(12.8, -22)])], ["cim", ccw([K(-1, -2.4), K(14.2, -2.4), K(12.4, -20), K(-1, -20)])], ["cim", ccw([K(38.6, -2.4), K(23.4, -2.4), K(25.2, -20), K(38.6, -20)])]],
    agac: [["cinar", ...K(-3.5, -13), 1.15], ["cinar", ...K(42, -13), 1.2], ["cinar", ...K(-6, 6), 1.1], ["cinar", ...K(43, 10), 1], ["cam", ...K(-5, 24), 0.9], ["servi", ...K(4.5, 38), 1], ["servi", ...K(33.5, 38), 1.05]] };
}

export function yesilCami(S, C) {
  const { K, u, g, plan } = C, M = "ycMermer", T = "ycTas", H = 11.2, HY = 10, pembe = renk("#d2a08e"), ACI = Math.atan2(u[1], u[0]) + Math.PI / 8; temel(S, T, plan, g);
  const petek = (F, x, y, w, h, z) => { const k = kemerN(w / 2, w * 0.62, y + h - w * 0.62, 14, x), p = [[x - w / 2, y], [x + w / 2, y], ...k.slice().reverse()]; F.yuzey("ytPetek", sekilN(p), z, 1.6); F.yuzey("duz", sekilN(p), z - 0.1, 1, renk("#1f262a")); return p; };
  // Yan ve arka duvarlar: gri kesme taş, üst sırada sivri kemerli petekli pencereler
  plan.slice(0, 7).forEach((a, i) => {
    const b = plan[i + 1], F = yuz(S, a, b, g), h2 = F.l / 2, n = Math.max(1, Math.round(F.l / 7.6)), xs = F.l < 8.8 ? [0] : Array.from({ length: n }, (_, j) => -h2 + ((j + 0.5) * F.l) / n), del = [], alt = [];
    for (const x of xs) { const q = { x, w: 1.05, y: 6.2, h: 2 }; del.push([[x - 0.52, 6.2], [x + 0.52, 6.2], ...kemerN(0.525, 0.65, 7.55, 14, x).reverse()]); if (i !== 3 || x) { alt.push(x); del.push(dortN(x - 0.55, x + 0.55, 1.9, 3.7)); } void q; }
    F.sek(T, sekilN(dortN(-h2, h2, 0, HY), del), -0.4, 0.4); for (const x of xs) petek(F, x, 6.2, 1.05, 2, -0.12);
    for (const x of alt) { F.sek(M, sekilN(dortN(x - 0.78, x + 0.78, 1.67, 3.93), [dortN(x - 0.55, x + 0.55, 1.9, 3.7)]), 0, 0.06); F.dik("isikCam", x - 0.55, x + 0.55, 1.9, 3.7, -0.3); for (let j = 1; j < 6; j++) F.kutu("demir", x - 0.55 + j * 0.183, 1.9, -0.08, 0.026, 1.8, 0.026, renk("#2a2724")); for (let j = 1; j < 9; j++) F.kutu("demir", x, 1.9 + j * 0.2, -0.08, 1.1, 0.024, 0.024, renk("#2a2724")); }
  });
  S.silme(M, plan, g - 0.3, 1.1, 0.16); S.silme(T, plan, g + HY - 0.3, 0.3, 0.2); S.silme("kursun", plan, g + HY, 0.12, 0.36); S.b("kursun").duz(ofset(plan, 0.3), null, g + HY + 0.1);

  /* ---- Mermer ön yüz ---- */
  { const F = yuz(S, plan[7], plan[0], g), h2 = F.l / 2, PX = [6.5, 14.9], NX = 10.8, r1 = renk("#fbf4e8"), del = [[[-1.5, 0.3], [1.5, 0.3], [1.5, 5.5], [0, 9.6], [-1.5, 5.5]]]; for (const s of [-1, 1]) for (const x of PX) { del.push(dortN(s * x - 0.53, s * x + 0.53, 2.1, 4)); del.push([[s * x - 0.78, 6.95], [s * x + 0.78, 6.95], [s * x + 0.78, 8.5], [s * x + 0.55, 8.82], [s * x - 0.55, 8.82], [s * x - 0.78, 8.5]]); }
    F.sek(M, sekilN(dortN(-h2, h2, 0, H), del), -0.5, 0.55); F.kutu(M, 0, 0, 0.16, F.l + 0.4, 0.85, 0.34, r1); F.kutu(M, 0, 0.85, 0.1, F.l + 0.25, 0.14, 0.22, renk("#e4e1d9"));
    for (const s of [-1, 1]) {
      F.kutu(M, s * 11.1, 6, 0.09, 15, 0.16, 0.12, r1); F.kutu(M, s * 11.1, 10.35, 0.1, 15.4, 0.14, 0.14, r1);
      for (const x0 of PX) { const x = s * x0; // alt pencere: oymalı çerçeve ve alınlık
        F.sek("ycOyma", sekilN(dortN(x - 1.05, x + 1.05, 1.6, 5.6), [dortN(x - 0.53, x + 0.53, 2.1, 4)]), 0.04, 0.05, B, 0.6); F.serit("ycKusak", dortN(x - 1.05, x + 1.05, 1.6, 5.6), 0.2, 0.1, { oran: 4 }); F.sek(M, sekilN(dortN(x - 0.68, x + 0.68, 1.95, 4.15), [dortN(x - 0.53, x + 0.53, 2.1, 4)]), 0.08, 0.06, r1); F.serit("ycKusak", [[x - 0.78, 4.25], [x + 0.78, 4.25], ...kemerN(0.78, 0.95, 4.35, 16, x).reverse()], 0.12, 0.115); F.sek(M, sekilN(dortN(x - 1.3, x + 1.3, 1.36, 5.84), [dortN(x - 1.08, x + 1.08, 1.58, 5.62)]), 0.03, 0.1, r1);
        F.dik("isikCam", x - 0.53, x + 0.53, 2.1, 4, -0.4); for (let j = 1; j < 6; j++) F.kutu("demir", x - 0.53 + j * 0.177, 2.1, -0.06, 0.03, 1.9, 0.03, renk("#4a2620")); for (let j = 1; j < 9; j++) F.kutu("demir", x, 2.1 + j * 0.211, -0.06, 1.06, 0.03, 0.03, renk("#4a2620"));
        // Üst kat balkonu: açık göz, mermer korkuluk
        F.dik("duz", x - 0.78, x + 0.78, 6.95, 8.82, -1.2, [0, 0, 1, 1], renk("#17191b")); for (const e of [-1, 1]) S.b(M).dort(F.V(x + e * 0.78, 6.95, -0.5), F.V(x + e * 0.78, 6.95, -1.2), F.V(x + e * 0.78, 8.82, -1.2), F.V(x + e * 0.78, 8.82, -0.5), [0, 0, 0.2, 0, 0.2, 0.5, 0, 0.5], renk("#8d8c88")); F.sek(M, sekilN(dortN(x - 1.02, x + 1.02, 6.1, 9.1), [dortN(x - 0.86, x + 0.86, 6.25, 8.95)]), 0.03, 0.07, r1); F.dik("ycKusak", x - 0.8, x + 0.8, 6.32, 6.92, 0.09, [0, 0, 1.2, 1]); F.kutu(M, x, 6.92, 0.1, 1.8, 0.09, 0.16, r1); }
      { const x = s * NX, k = kemerN(0.44, 0.95, 3.6, 16, x), p = [[x - 0.44, 1.5], [x + 0.44, 1.5], ...k.slice().reverse()]; F.sek("ycOyma", sekilN(dortN(x - 0.75, x + 0.75, 1.4, 5.05), [p]), 0.03, 0.08, B, 0.7); F.yuzey(M, sekilN(p), 0.052, 0.25, renk("#a3a29d")); for (let i = 0; i < 5; i++) for (let j = 0; j <= 4 - i; j++) F.kutu("ycOyma", x + (j - (4 - i) / 2) * 0.15, 3.45 + i * 0.2, 0.09, 0.11, 0.16, 0.08); }
      F.kutu("mermer", s * 9, 7.35, 0.2, 0.5, 0.35, 0.3, r1); }
    // Taçkapı: oymalı çerçeve, yazısız kuşak, üçgen mukarnas kavsara
    const HP = 11.75, pg = 2.95; F.sek(M, sekilN(dortN(-3.4, 3.4, 0, HP), [[[-1.5, 0.3], [1.5, 0.3], [1.5, 5.5], [0, 9.6], [-1.5, 5.5]]]), 0.05, 0.4, r1); F.sek("ycOyma", sekilN(dortN(-pg + 0.35, pg - 0.35, 0.95, 10.9), [[[-1.5, 0.95], [1.5, 0.95], [1.5, 5.5], [0, 9.6], [-1.5, 5.5]]]), 0.44, 0.05, B, 0.5); F.serit("ycKusak", dortN(-pg, pg, 0.95, 11.2), 0.34, 0.5); F.sek(M, sekilN(dortN(-pg - 0.2, pg + 0.2, 0.3, 11.4), [dortN(-pg, pg, 0.3, 11.2)]), 0.44, 0.1, r1);
    for (const e of [-1, 1]) S.b("ycOyma").dort(F.V(e * 1.5, 0.3, 0.45), F.V(e * 1.5, 0.3, -0.85), F.V(e * 1.5, 5.5, -0.85), F.V(e * 1.5, 5.5, 0.45), [0, 0, 0.7, 0, 0.7, 2.8, 0, 2.8]); F.dik(M, -1.5, 1.5, 0.3, 5.5, -0.85, [0, 0, 0.75, 1.3]); F.dik("ycOyma", -1.5, 1.5, 5.4, 9.6, -0.8, [0, 0, 1.5, 2.1], renk("#8d8a83")); F.dik("altinKusak", -1.42, 1.42, 4.72, 5.3, -0.8, [0, 0, 1.4, 1], renk("#8a6a4a"));
    for (let i = 0; i < 9; i++) { const y = 5.45 + i * 0.45, w = 1.5 * (1 - (i * 0.45) / 4.15), n = Math.max(1, 8 - i), der = 0.95 * ((i + 1) / 9); for (let j = 0; j < n; j++) { const x = -w + ((j + 0.5) * 2 * w) / n, sh = kemerN((w / n) * 0.92, 0.22, y + 0.2, 8, x); F.sek("ycOyma", sekilN([[x - w / n, y + 0.45], [x - w / n, y + 0.02], ...sh, [x + w / n, y + 0.02], [x + w / n, y + 0.45]]), -0.85, der, j % 2 ? B : renk("#e2ddd2"), 0.6); } }
    { const kk = kemerN(1.18, 0.3, 4.15), ic = [[-1.18, 0.3], [1.18, 0.3], ...kk.slice().reverse()]; F.yuzey("duz", sekilN(ic), -0.82, 1, renk("#17332f")); F.serit(M, ic, -0.2, -0.8, { r: r1 }); }
    for (const [y, h, z] of [[H - 0.4, 0.16, 0.18], [H - 0.24, 0.16, 0.3]]) for (const s of [-1, 1]) F.kutu(M, s * (h2 + 3.4) / 2, y, z / 2, h2 - 3.4 + 0.4, h, z + 0.2, r1); for (const [y, h, z] of [[HP - 0.3, 0.16, 0.16], [HP - 0.14, 0.16, 0.3]]) F.kutu(M, 0, y, 0.3 + z / 2, 6.8 + z, h, z + 0.6, r1); F.kutu("kursun", 0, HP, 0, 7.3, 0.12, 1.5); F.kutu("kursun", 0, H - 0.08, -0.6, F.l + 0.5, 0.12, 2);
    for (let i = 0; i < 3; i++) F.kutu(M, 0, -0.2, 1 + i * 0.4, 5.6 + i * 0.6, 0.5 - i * 0.16, 0.8, r1); }

  /* ---- Çatı: eksendeki iki büyük kubbe, yan kubbeler, fenerlik ---- */
  const y = g + HY + 0.2, kub = (a, b, R, HK, r, hk, pen = true) => { const m = K(a, b), k8 = cokgenP(m, R, 8, ACI); k8.forEach((p, i) => { const F = yuz(S, p, k8[(i + 1) % 8], y), w = Math.min(1, F.l * 0.2), h0 = HK * 0.3; F.dik("siva", -F.l / 2, F.l / 2, -0.4, HK, 0, [0, 0, F.l / 4, HK / 4], pembe); if (pen && i % 2 === 0) petek(F, 0, h0, w, HK * 0.5, 0.02); }); S.silme("siva", k8, y + HK - 0.2, 0.2, 0.14, renk("#b98a7a")); S.silme("kursun", k8, y + HK, 0.12, 0.28); cokTorna(S, "kursun", m, [[R * 1.02, y + HK + 0.1], [r, y + HK + 0.42]], 8, ACI); S.torna("kursun", m, [[r + 0.25, y + HK + 0.2], [r, y + HK + 0.5]], 48, B, 12); S.kubbe(m, y + HK + 0.45, r, hk, 56); return [m, y + HK + 0.45 + hk]; };
  { const [m, t] = kub(18.8, 14.6, 7.5, 3.9, 6.6, 5); const f8 = cokgenP(m, 1.25, 8, ACI); f8.forEach((p, i) => { const F = yuz(S, p, f8[(i + 1) % 8], t - 0.25); F.dik("siva", -F.l / 2, F.l / 2, 0, 2, 0, [0, 0, 0.3, 0.5], pembe); petek(F, 0, 0.5, 0.5, 1.15, 0.02); }); S.silme("kursun", f8, t + 1.7, 0.1, 0.2); S.torna("kursun", m, [[1.4, t + 1.8], [0.6, t + 2.6], [0.05, t + 2.95]], 16); S.alem(m, t + 2.9, 0.6); }
  { const [m, t] = kub(19.2, 32.3, 7.4, 3, 6.5, 4.9); S.alem(m, t, 1); } for (const a of [6.6, 31]) for (const [b, r] of [[14.6, 3.6], [25.6, 2.5]]) { const [m, t] = kub(a, b, r + 0.6, 1.5, r, r * 0.72, false); S.alem(m, t, 0.55); } { const [m, t] = kub(18.8, 3.4, 2.5, 1.1, 2.1, 1.5, false); S.alem(m, t, 0.45); }

  /* ---- Minareler: tuğla gövde, taş şerefe, yivli külah ---- */
  for (const a of [2.1, 35.5]) { const m = K(a, 2.1), r = renk("#ffd3ba"), t = renk("#efe9dc"), z = g + HY, tk = "ycMermer"; S.torna("tugla", m, [[1.55, z - 0.3], [1.5, z + 1.3], [1.22, z + 1.7]], 12, r, 3); S.torna("tugla", m, [[1.22, z + 1.7], [1.14, z + 7]], 16, r, 3); for (let i = 0; i < 4; i++) for (let j = 0; j < 16; j++) { const w = ((j + (i % 2) * 0.5) / 16) * 6.2832, R = 1.2 + i * 0.13; S.kutu("tugla", [m[0] + Math.cos(w) * R, m[1] + Math.sin(w) * R], [Math.cos(w), Math.sin(w)], z + 6.6 + i * 0.22, 0.3, 0.3, 0.2, r); }
    S.kademe(tk, m, [[1.2, z + 7.48], [1.78, z + 7.55], [1.78, z + 7.7], [1.7, z + 7.7], [1.7, z + 8.6], [1.76, z + 8.6], [1.76, z + 8.7], [1.6, z + 8.7], [1.6, z + 7.75]], 16, t); S.torna(tk, m, [[0.95, z + 7.7], [0.93, z + 11]], 20, t); S.kademe(tk, m, [[0.93, z + 11], [1.08, z + 11.12], [1.08, z + 11.5], [0.95, z + 11.6]], 20, t);
    const N = 14, Y = [[0.92, 11.6], [0.74, 12.2], [0.56, 13], [0.48, 13.7], [0.48, 14], [0.66, 14.15], [0.66, 14.9], [0.6, 15.2], [0.5, 15.5], [0.2, 15.95], [0.05, 16.1]]; S.torna(tk, m, Y.map(([q, h]) => [q * 0.94, z + h]), 28, renk("#c9c3b5")); for (let i = 0; i < N; i++) { const w = (i / N) * 6.2832; for (let j = 1; j < Y.length - 1; j++) { const [q0, h0] = Y[j - 1], [q1, h1] = Y[j]; const p = [m[0] + Math.cos(w) * q0 * 0.95, m[1] + Math.sin(w) * q0 * 0.95, z + h0], s = [m[0] + Math.cos(w) * q1 * 0.95, m[1] + Math.sin(w) * q1 * 0.95, z + h1], c = [-Math.sin(w), Math.cos(w)], k0 = q0 * 0.12, k1 = q1 * 0.12, dis = 0.07, n = [Math.cos(w) * dis, Math.sin(w) * dis]; const O = [p[0] + n[0], p[1] + n[1], p[2]], U = [s[0] + n[0], s[1] + n[1], s[2]]; for (const e of [-1, 1]) { const a0 = [p[0] + c[0] * k0 * e, p[1] + c[1] * k0 * e, p[2]], a1 = [s[0] + c[0] * k1 * e, s[1] + c[1] * k1 * e, s[2]]; S.b(tk).dort(a0, O, U, a1, [0, 0, 0.1, 0, 0.1, 0.2, 0, 0.2], t); } } }
    S.torna("altin", m, [[0.05, z + 16], [0.17, z + 16.25], [0.05, z + 16.5], [0.13, z + 16.75], [0.04, z + 17], [0.02, z + 17.7]], 12); S.serefe = (S.serefe || []).concat([[m[0], m[1], z + 8.6]]); }

  /* ---- Ahşap şadırvan ---- */
  { const m = K(18.1, -17.2), ah = renk("#4a2f22"), k = cokgenP(m, 4, 8, ACI); S.b("ytMermer").duz(cokgenP(m, 4.6, 8, ACI), null, g + 0.12); S.kademe("mermer", m, [[1.3, g], [1.3, g + 0.95], [1.45, g + 1], [1.45, g + 1.12], [1.2, g + 1.12]], 8, B); S.torna("mermer", m, [[0.2, g + 1.1], [0.14, g + 1.6], [0.6, g + 1.8], [0.62, g + 1.9], [0.05, g + 1.86]], 20); for (let i = 0; i < 8; i++) { const p = k[i], q = k[(i + 1) % 8], F = yuz(S, p, q, g); S.kutu("duz", p, F.d, g + 0.1, 0.26, 0.26, 3.4, ah); const h = F.l / 2; F.sek("duz", sekilN([[-h, 3.5], [-h, 2.5], ...kemerN(h - 0.15, 0.65, 2.55), [h, 2.5], [h, 3.5]]), -0.06, 0.12, ah); }
    cokTorna(S, "ahsapTavan", m, [[5.5, g + 3.42], [0.05, g + 4.02]], 8, ACI, renk("#6b4630")); S.silme("duz", cokgenP(m, 5.4, 8, ACI), g + 3.4, 0.22, 0.08, ah); cokTorna(S, "kursun", m, [[5.5, g + 3.62], [2.4, g + 4.5], [0.9, g + 5.4], [0.45, g + 6.4], [0.1, g + 6.9]], 8, ACI); S.alem(m, g + 6.8, 0.55); }
  for (const q of [K(12, -4), K(25.6, -4), K(10.6, -19), K(27, -19)]) feneri(S, q); S.lambaNok.push([...K(18.8, -1.6), g + 5]);
}
