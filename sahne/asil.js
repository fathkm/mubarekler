// Türbelerin aslına göre tek tek modelleri.
// Dayanak: Wikimedia Commons ve Kültür Envanteri fotoğrafları, KÜRE Ansiklopedi'deki külliye tarifleri, OpenStreetMap bina sınırları.
// Yerel düzlem: x doğu, y kuzey, metre. S: Sehir nesnesi.
import { renk, B, uz, alan, ccw, orta, dizi, kutuP, temel, feneri, kusak, cepheYap, govde, direkHat, bahce, lahit, metalCati } from "./yapi.js";
import { hudayi } from "./hudayi.js";
import { haciBayram } from "./haci-bayram.js";
import { mevlana, mevKomsu, MEV_ODAK } from "./mevlana.js";
import { sems, semsKomsu } from "./sems.js";
import { aksemseddin } from "./aksemseddin.js";
import { fatih } from "./fatih.js";
import { yavuz } from "./yavuz.js";
import { haciBektas, HBV_ODAK } from "./haci-bektas.js";
import { yesilTurbe } from "./yesil-turbe.js";
import { bursaTophane } from "./bursa-tophane.js";
import { suleymaniye, SULEY_ODAK } from "./suleymaniye.js";
import { kalip } from "./kalip.js";

/* ================= 1. EYÜP SULTAN ================= */
function eyup(S) {
  const O = [13.8, -16.65], f = [-0.559, 0.829], s = [0.829, 0.559], P = (a, b) => [O[0] + s[0] * a + f[0] * b, O[1] + s[1] * a + f[1] * b], dk = (a, b, c, d) => ccw([P(a, c), P(b, c), P(b, d), P(a, d)]);
  const C = P(-0.4, 22.6);
  return {
    merkez: C, yari: 7, on: [-f[0], -f[1]], duz: [60, 90], sil: (b) => b.ad === "Eyüp Sultan Camii" || b.parca || (b.A < 32 && b.h > 10 && b.d < 50) || (b.tur === "roof"),
    dolu: [dk(-21, 21, -30.5, 0), dk(-21, -20, 0, 6.3), dk(-21, -20, 9.7, 16), dk(20, 21, 0, 6.3), dk(20, 21, 9.7, 16), dk(-21, 21, 15.8, 16.6), dk(-9.6, 9, 16.6, 24), dk(-5.1, 5.1, 7.5, 14.6)],
    vakit: "aksam", alan: [["mezarlik", ccw([P(-21, 16.6), P(-26, 24), P(-22, 46), P(2, 52), P(20, 40), P(22, 16.6)])], ["mermerZ", dk(-21, 21, 0, 16)], ["mermerZ", ccw([P(-21, 16), P(-21, -31), P(-58, -31), P(-64, 0), P(-48, 20)])]],
    bakis: { u: [-0.36, 0.93], e: 0.42, d: 44 }, yuru: [...P(-9.6, 9), ...P(1.4, 15.4)], tepe: 13,
    agac: [["cinar", ...P(-1.6, 11), 1.75], ["cinar", ...P(3.4, 11.4), 1.15], ["cinar", ...P(-31, -8), 1.5], ["cinar", ...P(-40, 4), 1.4], ["cinar", ...P(-33, 11), 1.3], ["servi", ...P(9, 27), 1], ["servi", ...P(-10, 28), 1.1], ["servi", ...P(14, 22), 0.9]],
    yap() {
      const g = S.h(...P(0, 8)), T = "kesme";
      // Türbe: kesme taş sekizgen, altta dikdörtgen, üstte sivri kemerli pencereler
      const q8 = (r) => Array.from({ length: 8 }, (_, i) => { const a = Math.atan2(f[1], f[0]) + Math.PI / 8 + (i * Math.PI) / 4; return [C[0] + r * Math.cos(a), C[1] + r * Math.sin(a)]; }), t8 = q8(6.1);
      temel(S, T, t8, g); govde(S, T, t8, g, 8.2, (i, L) => [{ x: L / 2, w: 1.35, y: 1.1, h: 2.1, t: "duz", c: "#ece6d9", cm: "mermer", iz: "lokma", ir: "#6b5a34" }, { x: L / 2, w: 1.25, y: 4.6, h: 2.2, t: "sivri", c: "#ece6d9", cm: "mermer", cg: 0.13, iz: "lokma", ir: "#d9d4c6", ara: 0.17 }]);
      for (const [y, h, c] of [[3.75, 0.14, 0.09], [7.7, 0.18, 0.14], [8.05, 0.2, 0.34], [8.25, 0.16, 0.5]]) S.silme(T, t8, g + y, h, c); S.b("kursun").duz(q8(6.75), null, g + 8.4); S.kasnak(C, g + 8.4, 5.7, 1.5, 16); S.kubbe(C, g + 10.05, 5.4, 4.7, 56); S.alem(C, g + 14.7, 1.15);
      // Avluya bakan çinili duvar
      const a = P(-9.6, 16), b = P(9, 16), W = 7.2; temel(S, T, dk(-9.6, 9, 15.8, 16.6), g);
      cepheYap(S, "ciniDuvar", a, b, g, W, [
        { x: 3.1, w: 1.25, y: 0.12, h: 2.5, t: "duz", c: "#ece6d9", cm: "mermer", iz: "kapi", kr: "#6a3b20", kr2: "#7f4a2a" }, { x: 9.3, w: 1.75, y: 0.85, h: 2.05, t: "duz", c: "#d9a93f", cm: "altin", cg: 0.1, iz: "lokma", ir: "#7a6a3c", ara: 0.15 }, { x: 13.1, w: 0.85, y: 0.12, h: 2.05, t: "yuvarlak", c: "#ece6d9", cm: "mermer", iz: "kapi", kr: "#6a3b20" },
        ...[1.9, 5.2, 9.3, 13.4, 16.8].map((x) => ({ x, w: 0.95, y: 5.05, h: 1.6, t: "sivri", c: "#e5d9ba", cm: "mermer", cg: 0.12, iz: "lokma", ir: "#efe6cf", ara: 0.16 }))], { uv: 1 / 6, kalin: 0.5 });
      S.kutu("mermer", P(-0.3, 15.9), s, g, 18.6, 0.3, 0.62); kusak(S, P(-6.1, 15.9), P(5.2, 15.9), g + 3.55, 0.6); S.silme(T, dk(-9.6, 9, 16, 16.6), g + W, 0.25, 0.3); S.b("kursun").duz(dk(-9.9, 9.3, 15.7, 18.4), null, g + W + 0.25);
      // Hacet penceresi önündeki dört sütunlu geniş saçak
      const sy = 4.45; for (const e of [-4.6, -1.7, 1.1, 4]) { const c = P(e, 13.1); S.kademe("mermer", c, [[0.27, g], [0.27, g + 0.2], [0.18, g + 0.32], [0.16, g + 3.75], [0.3, g + 4.05], [0.3, g + 4.2]], 16, B); }
      S.kutu("duz", P(-0.3, 13.1), s, g + 4.2, 9.6, 0.26, 0.26, renk("#6e4a2c")); { const k = dk(-5.7, 5.1, 12.1, 16), [A, Bb, Cc, D] = [P(-5.7, 12.1), P(5.1, 12.1), P(5.1, 15.95), P(-5.7, 15.95)]; S.b("kursun").dort([...A, g + sy], [...Bb, g + sy], [...Cc, g + sy + 0.75], [...D, g + sy + 0.75], [0, 0, 2.7, 0, 2.7, 1, 0, 1]); S.b("ahsapTavan").dort([...D, g + sy + 0.6], [...Cc, g + sy + 0.6], [...Bb, g + sy - 0.05], [...A, g + sy - 0.05], [0, 0, 5, 0, 5, 2, 0, 2]); S.silme("duz", k, g + sy - 0.16, 0.18, 0.04, renk("#b98a3e")); }
      // I. Ahmed sebili: öne taşan üç pencereli mermer köşk
      { const x0 = 5.6, x1 = 8.9, on = 14.3, c = [P(x0, 16), P(x0 + 0.65, on), P(x1 - 0.65, on), P(x1, 16)]; for (let i = 0; i < 3; i++) { const L = uz(c[i], c[i + 1]); cepheYap(S, "mermer", c[i], c[i + 1], g, 3.9, [{ x: L / 2, w: Math.min(1.15, L * 0.62), y: 0.95, h: 2.2, t: "sivri", c: "#e2b64e", cm: "altin", cg: 0.07, iz: "lokma", ir: "#c89a35", ara: 0.14 }], { kalin: 0.25 }); } const k = ccw(c); S.silme("altin", k, g + 3.35, 0.12, 0.07); S.silme("mermer", k, g + 3.8, 0.2, 0.18); S.silme("kursun", k, g + 4, 0.14, 0.6); S.b("kursun").duz(k, null, g + 4.14); }
      // Avlu ortasında parmaklıklı sofa ve köşelerinde hacet çeşmeleri
      const sf = dk(-5.1, 5.1, 7.5, 14.6 - 0.02), so = P(0, 11.05); S.kutu("mermer", P(0, 10.6), s, g - 0.4, 10.2, 5.9, 1.05); S.b("cimen").duz(dk(-4.7, 4.7, 8, 13.2), null, g + 0.67); direkHat(S, [P(-4.8, 7.9), P(4.8, 7.9), P(4.8, 13.3), P(-4.8, 13.3), P(-4.8, 7.9)], g + 0.65, 1.35, "#1d2b26");
      for (const [e, h] of [[-5.1, 7.6], [5.1, 7.6], [-5.1, 13.6], [5.1, 13.6]]) { const c = P(e, h); S.kutu("mermer", c, s, g, 0.8, 0.8, 1.75); S.kutu("mermer", c, s, g + 1.75, 1, 1, 0.14); S.torna("mermer", c, [[0.36, g + 1.89], [0.3, g + 2.1], [0.4, g + 2.25], [0.01, g + 2.7]], 16); }
      // Yan revaklar, kapılar ve dış duvarlar
      for (const e of [-1, 1]) {
        const A1 = e > 0 ? P(20.9, 16) : P(-20.9, 0), B1 = e > 0 ? P(20.9, 0) : P(-20.9, 16), dir = [-s[0] * e, -s[1] * e]; temel(S, T, dk(e > 0 ? 20.3 : -20.9, e > 0 ? 20.9 : -20.3, 0, 16), g);
        const pen = [2, 4.7, 11.3, 14].flatMap((x) => [{ x, w: 1.05, y: 1.1, h: 1.7, t: "duz", c: "#e9e2d4", cm: "mermer", iz: "lokma" }, { x, w: 0.8, y: 4.6, h: 1.3, t: "sivri", c: "#e9e2d4", cm: "mermer", iz: "lokma", ir: "#ddd6c6", ara: 0.16 }]);
        cepheYap(S, T, A1, B1, g, 7.2, [{ x: 8, w: 2.3, y: 0.05, h: 3.5, t: "yuvarlak", c: "#efe9dd", cm: "mermer", cg: 0.42, cik: 0.2, iz: "yok" }, ...pen], { kalin: 0.5, cam: false });
        cepheYap(S, T, B1.map((v, i) => v - s[i] * e * 0.5), A1.map((v, i) => v - s[i] * e * 0.5), g, 7.2, pen.concat([{ x: 8, w: 2.3, y: 0.05, h: 3.5, t: "yuvarlak", c: "#efe9dd", cm: "mermer", cg: 0.35, iz: "yok" }]), { kalin: 0.02, cam: false });
        S.revak(P(e * 20.4, 10.6), dir, g, 10.4, 5.3, 3, 7); S.silme(T, dk(e > 0 ? 20.4 : -20.9, e > 0 ? 20.9 : -20.4, 0, 16), g + 7.1, 0.3, 0.3);
        S.kutu(T, P(e * 15.2, 16.25), s, g - 1, 11.6, 0.6, 7.2); S.kutu("mermer", P(e * 15.2, 16.25), s, g + 6.2, 11.8, 0.9, 0.18);
      }
      // Son cemaat yeri: beş kubbeli, ortası taçkapılı
      S.revak(P(0, 0.1), f, g, 25.2, 5.2, 5, 8.6);
      // Harim ve yan galeriler
      const hr = dk(-12.85, 12.85, -29.5, 0), H = 13.5; temel(S, T, hr, g); S.duvar("cami", hr, g, g + H, { kat: 2, katYuk: 7, genis: 3.6, kv: 1, duzAd: T, koyu: 0.85 }); S.silme(T, hr, g + H - 0.1, 0.35, 0.45); S.b("kursun").duz(dk(-13.3, 13.3, -29.9, 0.4), null, g + H + 0.25);
      { const A = P(-1.7, 0.02), Bk = P(1.7, 0.02); S.b("mermer"); cepheYap(S, "mermer", Bk, A, g, 7, [{ x: 1.7, w: 1.75, y: 0.1, h: 3.3, t: "basik", c: "#d8b050", cm: "altin", cg: 0.08, iz: "kapi", kr: "#1f6d6a", kr2: "#2c8783" }], { kalin: 0.3, cam: false }); kusak(S, P(1.3, 0.45), P(-1.3, 0.45), g + 4.2, 0.65); }
      for (const e of [-1, 1]) { const k = dk(e > 0 ? 12.9 : -20.9, e > 0 ? 20.9 : -12.9, -27.5, 0); temel(S, T, k, g); S.duvar("cami", k, g, g + 8.4, { kat: 2, katYuk: 7, genis: 3.8, kv: 1, duzAd: T, koyu: 0.8 }); S.silme(T, k, g + 8.3, 0.3, 0.35); S.b("kursun").duz(k, null, g + 8.62); for (let i = 0; i < 5; i++) { const c = P(e * 16.9, -2.9 - i * 5.4); S.torna(T, c, [[2.2, g + 8.55], [2.2, g + 9]], 24, B, 4); S.kubbe(c, g + 8.98, 2.1, 1.5, 28); S.alem(c, g + 10.4, 0.4); } }
      // Kubbe: 16 m çap, sekiz eksedra, dört köşe kubbesi
      const m = P(0, -14.6), y = g + H + 0.2, q = 8, A0 = Math.atan2(f[1], f[0]); S.torna(T, m, [[q * 1.16, y], [q * 1.16, y + 3.4]], 8, B, 8);
      for (let i = 0; i < 8; i++) { const w = A0 + (i * Math.PI) / 4, c = [m[0] + Math.cos(w) * q * 0.98, m[1] + Math.sin(w) * q * 0.98]; S.kubbe(c, y, q * 0.4, q * 0.4, 28); const w2 = w + Math.PI / 8, k = [m[0] + Math.cos(w2) * q * 1.2, m[1] + Math.sin(w2) * q * 1.2]; S.kademe(T, k, [[0.85, y], [0.85, y + 5.4], [1, y + 5.55]], 8, B); S.kubbe(k, y + 5.5, 0.95, 1.15, 14); }
      for (const e of [-1, 1]) for (const h of [-1, 1]) { const c = P(e * 10.1, -14.6 + h * 11.6); S.kasnak(c, y, 2.5, 1.2, 8); S.kubbe(c, y + 1.3, 2.4, 2, 24); S.alem(c, y + 3.2, 0.6); }
      S.kasnak(m, y + 3.4, q * 1.05, 2.9, 24); S.kubbe(m, y + 6.45, q, q * 0.84, 64); S.alem(m, y + 6.4 + q * 0.84, 1.9);
      S.camiAci = Math.atan2(s[1], s[0]); S.minare([34.4, -21.1], g, 58, 2); S.minare([10, -37.1], g, 58, 2);
      // Meydandaki şadırvan: geniş saçaklı, kurşun kubbeli
      { const c = [-12.4, -37.3], h = S.h(...c), oc = (r) => Array.from({ length: 8 }, (_, i) => [c[0] + r * Math.cos((i * Math.PI) / 4), c[1] + r * Math.sin((i * Math.PI) / 4)]); S.b("mermer").duz(oc(3.7), null, h + 0.16); S.silme("mermer", oc(3.6), h - 0.4, 0.56, 0.1); S.kademe("mermer", c, [[1.35, h], [1.35, h + 0.3], [1.15, h + 0.35], [1.15, h + 2.1], [1.3, h + 2.25], [1.3, h + 2.4]], 8, B); for (const q2 of oc(3)) S.kademe("mermer", q2, [[0.25, h + 0.1], [0.25, h + 0.35], [0.17, h + 0.45], [0.16, h + 3], [0.27, h + 3.25]], 14, B); S.silme("duz", oc(3.05), h + 3.25, 0.28, 0.1, renk("#5d3a22")); S.torna("kursun", c, [[4.6, h + 3.42], [2.3, h + 4.05]], 8, B, 6); S.torna("ahsapTavan", c, [[2.2, h + 3.75], [4.58, h + 3.38]], 8, B, 8); S.silme("altin", oc(4.5), h + 3.28, 0.14, 0.06); S.kubbe(c, h + 4, 2.3, 1.7, 40); S.alem(c, h + 5.65, 0.8); }
      for (const [x, y2] of [P(-26, 4), P(-30, -18), P(-44, -6)]) feneri(S, [x, y2]);
      S.lambaNok.push([...P(-0.3, 13.6), g + 3.6], [...P(7.2, 13.4), g + 3]);
    }
  };
}

/* ================= 3. DEVÂTÎ MUSTAFA EFENDİ ================= */
function devati(S) {
  const p = ccw([[-7, -0.1], [-1.6, 6.8], [7, 0.1], [1.6, -6.8]]), u = [0.788, -0.616];
  const hz = ccw([[-4.4, -9.4], [-2.6, -15.4], [11, -28], [23.4, -15.6], [31, -21], [34, -33], [22, -37], [4, -38], [-12, -27.5]]);
  return {
    merkez: [0, 0], yari: 6.2, on: [-0.61, -0.79], duz: [9, 24], sil: (b) => b.tur === "turbe" || /Devati/.test(b.ad || ""), tepe: 7,
    dolu: [p, ccw([[-1.5, -14.6], [11.4, -26.6], [22.3, -15], [15, -8.2], [20.7, -2.1], [15.2, 3.1]])], alan: [["mezarlik", hz], ["tasZ", ccw([[-8.5, -1], [1, -8], [-1.5, -14], [-5.5, -8.5]])], ["kaldirimZ", ccw([[-8.5, 0], [-1.6, 8], [8.5, 0.6], [15, 3.6], [8, -4], [-1.5, -14], [-6, -8]])]],
    agac: [["servi", -7.5, -22, 1.15], ["servi", 0, -28, 1.25], ["servi", 7, -34, 1.1], ["servi", 17, -30, 1.2], ["servi", 27, -26, 1.1], ["servi", 24, -20, 0.95], ["cinar", 3, -23.5, 1], ["cinar", 13, -34, 1.05], ["cinar", 29, -31, 0.95], ["servi", -9.5, -17, 0.9]],
    vakit: "ogle", bakis: { u: [-0.17, -0.985], e: 0.8, d: 27 }, yuru: [-4.6, -12.5, 1, 1],
    yap() {
      const g = S.h(0, 0) + 0.25, bz = "#efe9dc"; temel(S, "kesme", p, g); S.silme("kesme", p, g - 0.02, 0.3, 0.08);
      govde(S, "siva", p, g, 3.6, (i, L, a, b) => { const n = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L], on = n[0] * -0.61 + n[1] * -0.79 > 0.9; const w = { w: 1.05, y: 0.95, h: 1.65, t: "duz", c: "#6b452b", cg: 0.11, iz: "lokma", denizlik: true }; return on ? [{ x: L / 2, w: 1.35, y: 0.05, h: 2.35, t: "basik", c: "#e9e2d3", cm: "mermer", cg: 0.2, iz: "kapi", kr: "#2f5c4b", kr2: "#3b7260" }, { x: L * 0.2, ...w }, { x: L * 0.8, ...w }] : dizi(L, 3, w, 0.8); }, { r: renk("#fbf5e8") });
      S.silme("duz", p, g + 3.5, 0.2, 0.3, renk(bz)); S.kirma({ m: [0, 0], u, L: 11.1, W: 8.9 }, g + 3.85, { tasma: 0.75, egim: 0.5, baca: false }); S.levha("ŞEYH DEVÂTÎ MUSTAFA EFENDİ TÜRBESİ", [-2.72, -3.47], [-0.61, -0.79], g + 2.85, 2.9, 0.42, "#1f4a3c", "#e8d9a8");
      // Cami: tuğla-taş almaşık duvar, kiremit çatı
      const c = ccw([[-1.5, -14.6], [11.4, -26.6], [22.3, -15], [15, -8.2], [20.7, -2.1], [15.2, 3.1]]), gc = S.h(9, -12) + 0.2; temel(S, "kesme", c, gc); govde(S, "almasik", c, gc, 7, (i, L) => (L < 7 ? [] : dizi(L, Math.round(L / 3.4), { w: 1.15, y: 1, h: 1.9, t: "duz", c: bz, cm: "mermer", iz: "lokma" }).flatMap((q) => [q, { ...q, w: 1, y: 4.1, h: 1.9, t: "sivri", c: bz, iz: "lokma", ir: "#dfe8ea", ara: 0.18 }])), { uv: 0.5 });
      S.silme("kesme", c, gc + 6.75, 0.3, 0.3); S.kirma({ m: [10.4, -14.6], u: [0.732, -0.681], L: 17.4, W: 15.6 }, gc + 7.1, { tasma: 0.7, baca: false }); S.kirma({ m: [11.2, -5.4], u: [0.68, 0.73], L: 9, W: 8 }, gc + 6.9, { tasma: 0.6, baca: false }); S.camiAci = 0.8; S.minare([20.4, -6.8], gc - 0.2, 25);
      // Sokak boyunca moloz taş duvar, demir parmaklık ve barok çeşme
      const on = [[-12.4, -28], [3.6, -38.6], [22, -37.6], [34.5, -33.6]]; bahce(S, "moloz", on, 1.25, { par: 1.35 });
      { const m = [11.5, -39], y = S.h(...m); cepheYap(S, "mermer", [10, -39.05], [13, -39.05], y, 3.7, [{ x: 1.5, w: 1.75, y: 0.35, h: 2.75, t: "yuvarlak", c: "#efe9dc", cm: "mermer", cg: 0.14, iz: "yok" }], { kalin: 0.9, r: renk("#ddd6c8"), camAd: "mermer" }); for (const e of [-1.45, 1.45]) S.kutu("mermer", [m[0] + e, -39.1], [1, 0], y, 0.34, 0.5, 3.7); S.kutu("mermer", [m[0], -38.7], [1, 0], y + 3.7, 3.5, 1.2, 0.2); S.torna("mermer", [m[0], -38.8], [[1.25, y + 3.9], [0.9, y + 4.2], [0.45, y + 4.5], [0.2, y + 4.95], [0.3, y + 5.1], [0.01, y + 5.45]], 20); S.torna("mermer", [m[0], -39.2], [[0.16, y], [0.14, y + 0.55], [0.5, y + 0.8], [0.52, y + 0.95], [0.4, y + 0.88]], 18); }
      for (let i = 0; i < 6; i++) { const q = [-6 + i * 5.4, -24.5 - (i % 3) * 3.4]; if (!S.bina(...q)) lahit(S, q, [0.72, -0.69], S.h(...q), { bas: 2 + (i % 2) * 0.35, H: 0.6 }); }
    }
  };
}

/* ================= 4. ABDÜLFETTÂH AKRÎ ================= */
function akri(S) {
  const u = [0.585, 0.811], n = [-0.811, 0.585], W0 = [2, -4.9], q = (t, o = 0) => [W0[0] + u[0] * t + n[0] * o, W0[1] + u[1] * t + n[1] * o], ks = [17.6, 16.7], k2 = [6.4, 24.4];
  const ic = ccw([q(0.4, 0.6), q(25, 0.6), [16.6, 16], [6.2, 23.2], [-2.6, 15.4], [-2.4, 7.4], [-3, 1.4]]);
  return {
    merkez: [5.6, 8.6], yari: 8.5, on: [0.811, -0.585], duz: [30, 50], sil: () => false, dolu: [ccw([q(-0.6, -0.3), q(25.6, -0.3), q(25.6, 0.5), q(-0.6, 0.5)])], tepe: 4.5,
    alan: [["mezarlik", ic], ["kaldirimZ", ccw([q(-4, -4.4), q(28, -4.4), q(28, 0.4), q(-4, 0.4)])], ["tasZ", ccw([q(24, 2.2), [15.2, 15.6], [5.6, 11], [4.6, 8.4], [6.5, 7.6]])]],
    agac: [["servi", -0.6, 5, 1], ["servi", 0.8, 13.4, 1.15], ["servi", 8.2, 19.4, 1.05], ["cinar", 12.6, 14.6, 0.85]], vakit: "sabah", bakis: { u: [0.86, -0.51], e: 0.74, d: 29 }, yuru: [...q(9, -5.2), ...q(11, 0)],
    yap() {
      const g = S.h(8, 4), bz = "#f0ece4", M = renk("#e9e7e4");
      // İçbükey mermer cephe
      const yay = (t) => q(t, 1.9 * Math.sin((Math.PI * (t - 6.4)) / 13)), N = 8; for (let i = 0; i < N; i++) { const a = yay(6.4 + (13 * i) / N), b = yay(6.4 + (13 * (i + 1)) / N), L = uz(a, b); cepheYap(S, "mermer", a, b, g, 4.3, i === 2 || i === 5 ? [{ x: L / 2, w: 1, y: 1.5, h: 1.7, t: "duz", c: bz, cm: "mermer", cg: 0.17, iz: "dokme", denizlik: true }] : [], { r: M, kalin: 0.5, cam: false, uv: 0.2 }); for (const [y, h, c] of [[0, 0.5, 0.14], [3.7, 0.14, 0.08], [4.2, 0.22, 0.22]]) { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; S.kutu("mermer", m, [(b[0] - a[0]) / L, (b[1] - a[1]) / L], g + y, L + 0.1, 0.5 + 2 * c, h, M); }
        for (let e = 0; e < 3; e++) { const m = [(a[0] + b[0]) / 2 - n[0] * (0.7 + e * 0.42), (a[1] + b[1]) / 2 - n[1] * (0.7 + e * 0.42)]; S.kutu("mermer", m, [(b[0] - a[0]) / L, (b[1] - a[1]) / L], g - 0.5, L + 0.5, 0.5, 0.95 - e * 0.16, renk("#cfcbc4")); } }
      for (const t of [6.3, 19.5]) { S.kutu("mermer", q(t, 0), u, g - 0.5, 0.75, 0.9, 5, M); S.kutu("mermer", q(t, 0), u, g + 4.5, 0.95, 1.1, 0.2, M); }
      // Yuvarlak çıkmalı sebil
      { const c = q(3.2, 0.5), r = 2.05, a0 = Math.atan2(-n[1], -n[0]); for (let i = 0; i < 5; i++) { const w = a0 + (i - 2.5) * 0.6, w2 = w + 0.6, a = [c[0] + r * Math.cos(w), c[1] + r * Math.sin(w)], b = [c[0] + r * Math.cos(w2), c[1] + r * Math.sin(w2)], L = uz(a, b); cepheYap(S, "mermer", a, b, g, 3.7, [{ x: L / 2, w: L - 0.32, y: 1.25, h: 1.85, t: "duz", c: null, iz: "dokme" }], { r: M, kalin: 0.22 }); S.kademe("mermer", a, [[0.13, g + 1.1], [0.11, g + 1.25], [0.1, g + 3], [0.16, g + 3.15]], 10, M); }
        S.kademe("mermer", c, [[r + 0.16, g - 0.4], [r + 0.16, g + 0.42], [r + 0.05, g + 0.5]], 40, M, 6); S.kademe("mermer", c, [[r + 0.1, g + 3.3], [r + 0.16, g + 3.65], [r + 0.42, g + 3.8], [r + 0.42, g + 3.98]], 40, M, 6); S.torna("kursun", c, [[r + 0.4, g + 3.98], [r * 0.55, g + 4.5], [0.05, g + 4.72]], 40, B, 6); S.lambaNok.push([...c, g + 2.6]); }
      cepheYap(S, "mermer", q(-0.6, 0.6), q(6.3, 0.6), g, 3.7, [], { r: M, kalin: 0.4, cam: false, uv: 0.2 }); S.kutu("mermer", q(2.85, 0.75), u, g + 3.7, 7, 0.8, 0.18, M);
      // Hazire duvarının kalanı, köşe çeşmesi, Kartal Baba Caddesi kapısı
      for (const [a, b, d] of [[q(-0.6), q(1.3), 0], [q(19.8), ks, 1], [ks, k2, 2]]) { const L = uz(a, b); cepheYap(S, "mermer", a, b, g, 3.3, d === 2 ? [{ x: 9.5, w: 1.5, y: 0.05, h: 2.4, t: "yuvarlak", c: bz, cm: "mermer", cg: 0.24, iz: "kapi", kr: "#2c4a3e" }, ...[3, 6].map((x) => ({ x, w: 1.1, y: 1.2, h: 1.4, t: "duz", c: bz, cm: "mermer", iz: "dokme" }))] : L > 3 ? [{ x: L / 2, w: 1.1, y: 1.2, h: 1.4, t: "duz", c: bz, cm: "mermer", iz: "dokme" }] : [], { r: M, kalin: 0.45, cam: false, uv: 0.2 }); S.kutu("mermer", [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], [(b[0] - a[0]) / L, (b[1] - a[1]) / L], g + 3.3, L + 0.1, 1, 0.18, M); }
      { const y = g; S.kutu("mermer", ks, [0.2, 0.98], y - 0.5, 1.7, 1.1, 5.1, M); S.kutu("mermer", ks, [0.2, 0.98], y + 4.6, 2, 1.4, 0.2, M); S.kutu("mermer", [ks[0] + 0.75, ks[1] + 0.1], [0.2, 0.98], y - 0.2, 1.5, 0.7, 0.75, M); }
      // Akrî Hazretleri'nin kabri, Ârif Hikmet Bey'in lahdi ve diğerleri
      lahit(S, [5.6, 8.6], [-0.49, 0.87], g + 0.1, { L: 2.6, W: 1.05, H: 0.6, bas: 2.35 }); direkHat(S, [...kutuP([5.6, 8.6], [-0.49, 0.87], 3.9, 2.3), kutuP([5.6, 8.6], [-0.49, 0.87], 3.9, 2.3)[0]], g + 0.05, 1.05, "#234a3b"); lahit(S, [9.8, 13.4], [-0.49, 0.87], g + 0.1, { L: 2.7, W: 1.1, H: 0.95, bas: 2.5, r: "#f0ede6" });
      for (const [x, y, k] of [[1.6, 8.8, 1], [2.6, 12, 0], [6, 13.6, 1], [5.6, 17.4, 1], [9.4, 17.8, 0], [2.4, 3.6, 1], [5.4, 4.6, 0], [13, 11.2, 1]]) lahit(S, [x, y], [-0.49, 0.87], g + 0.05, { L: 1.9, W: 0.7, H: 0.35, bas: 1.4 + ((x * 7) % 5) * 0.12, kavuk: !!k });
    }
  };
}

/* ================= 5. YAHYÂ EFENDİ ================= */
function yahya(S) {
  const u = [0.853, 0.522], v = [-0.522, 0.853], P = (a, b) => [u[0] * a + v[0] * b, u[1] * a + v[1] * b], dk = (a, b, c, d) => ccw([P(a, c), P(b, c), P(b, d), P(a, d)]), mt = "#8fb5a6", pen = { c: mt, cg: 0.13, cik: 0.05, iz: "surme" };
  const yol = [P(-34, 1), P(-22, 2), P(-14.5, 6.5), P(-12.6, 13), P(0, 13.2), P(13, 12), P(24, 15)];
  const serit = (p, e) => { const o = [], k = []; p.forEach((q, i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], l = uz(a, b), n = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; o.push([q[0] + n[0] * e, q[1] + n[1] * e]); k.unshift([q[0] - n[0] * e, q[1] - n[1] * e]); }); return ccw([...o, ...k]); };
  return {
    merkez: [0, 0], yari: 10.5, on: [-0.25, 0.97], duz: [12, 30], sil: (b) => b.tur === "turbe" || b.ad === "Yahya Efendi Camii" || b.tur === "tarihi" && b.d < 45, tepe: 8,
    dolu: [dk(-9.7, 9.7, -7.3, 7.3), dk(-11, 10.8, -19.4, -7.3), dk(10.8, 19.2, -20, -10.5), ccw([[-32, -4.9], [-28.5, -11.1], [-20.9, -6.8], [-24.4, -0.6]])],
    alan: [["mezarlik", ccw([P(-13, 14.5), P(20, 14), P(26, 26), P(8, 40), P(-20, 34)])], ["mezarlik", dk(11.5, 24, -8.5, 10)], ["mezarlik", dk(-22, -12, -12, 0)], ["molozZ", serit(yol, 1.7)], ["tuglaZ", dk(-10, 9, -24.5, -20)]],
    agac: [["servi", ...P(-16, -6), 1.2], ["servi", ...P(16, 9), 1.2], ["servi", ...P(20, 2), 1], ["servi", ...P(-8, 19), 1.3], ["servi", ...P(3, 22), 1.35], ["servi", ...P(12, 18), 1.15], ["cinar", ...P(14, -3), 0.85], ["cinar", ...P(-18, 12), 0.95], ["cinar", ...P(8, 27), 1.05]],
    vakit: "ogle", bakis: { u: [0.42, -0.9], e: 0.33, d: 50 }, yuru: [...P(-13.4, 8), 0, 0],
    yap() {
      const g = S.h(0, 0) + 0.2, bey = renk("#f7f5ef"), O = { r: bey, uv: 0.5, kalin: 0.22 }, gri = renk("#9aa1a4"), L2 = (L, n, y, h, w = 1.05) => dizi(L, n, { w, y, h, t: "duz", ...pen, denizlik: true }, 0.6);
      // Türbe ve koridor kütlesi: beyaz ahşap kaplama, su yeşili doğramalar
      const tb = dk(-9.7, 9.7, -7.3, 7.3); temel(S, "siva", tb, g, renk("#efe9dc")); govde(S, "lambri", tb, g, 4.6, (i, L, a, b) => { const kuz = (b[1] - a[1]) * v[0] - (b[0] - a[0]) * v[1] > 0; return L > 16 && kuz ? [...L2(L, 7, 1.2, 1.9).filter((q, n) => n !== 5), { x: 0.6 + (5.5 * (L - 1.2)) / 7, w: 1.05, y: 0.05, h: 2.7, t: "duz", ...pen, iz: "kapi", kr: "#a9c7b6", kr2: "#8fb5a6" }] : L2(L, Math.round(L / 2.7), 1.2, 1.9); }, O); S.silme("duz", tb, g + 4.35, 0.25, 0.1, renk(mt)); S.silme("duz", tb, g + 0.02, 0.12, 0.05, renk(mt)); metalCati(S, { m: [0, 0], u, L: 19.5, W: 14.7 }, g + 4.75, { r: gri, tasma: 0.7 });
      // Kuzey girişindeki saçaklı sahanlık
      { const c = P(-6, 9), k = kutuP(c, u, 7, 3.4); for (const q of [P(-9.3, 10.5), P(-6, 10.5), P(-2.7, 10.5)]) S.kutu("duz", q, u, S.h(...q) - 0.2, 0.16, 0.16, g + 3.4 - S.h(...q) + 0.2, renk("#f4f1ea")); const [a, b, cc, d] = [P(-9.8, 10.9), P(-2.2, 10.9), P(-2.2, 7.3), P(-9.8, 7.3)]; S.b("metal").dort([...b, g + 3.4], [...a, g + 3.4], [...d, g + 4.2], [...cc, g + 4.2], [0, 0, 2, 0, 2, 1, 0, 1], gri); S.b("ahsapTavan").dort([...d, g + 4.05], [...a, g + 3.3], [...b, g + 3.3], [...cc, g + 4.05], [0, 0, 1, 0, 1, 2, 0, 2], bey); S.silme("duz", ccw(k), g + 3.28, 0.16, 0.1, renk(mt)); }
      // Cami-tevhidhane: denize bakan iki katlı ahşap kütle, dışa taşan mihrap
      const cm = dk(-11, 10.8, -19.4, -7.3), gc = g - 3.2; temel(S, "moloz", cm, gc); govde(S, "lambri", cm, gc, 7, (i, L, a, b) => { const gun = (b[1] - a[1]) * v[0] - (b[0] - a[0]) * v[1] < 0 && L > 15; return gun ? [...L2(L, 8, 4.4, 2.1, 1.1).filter((q) => Math.abs(q.x - L / 2) > 1.6), ...L2(L, 8, 1, 1.5, 0.95).filter((q) => Math.abs(q.x - L / 2) > 1.6)] : [...L2(L, 4, 4.4, 2.1, 1.05), ...L2(L, 4, 1, 1.5, 0.9)]; }, O); for (const y of [3.4, 6.75]) S.silme("duz", cm, gc + y, 0.24, 0.1, renk(mt)); metalCati(S, { m: P(-0.1, -13.3), u, L: 21.9, W: 12.2 }, gc + 7.1, { r: gri, tasma: 0.7 });
      { const c = P(-0.1, -19.4), h = [0, 1, 2, 3].map((i) => { const w = Math.atan2(-v[1], -v[0]) + (i - 1.5) * 0.9; return [c[0] + 1.7 * Math.cos(w), c[1] + 1.7 * Math.sin(w)]; }); temel(S, "moloz", ccw([...h]), gc + 0.05); for (let i = 0; i < 3; i++) cepheYap(S, "lambri", h[i], h[i + 1], gc, 6.2, [], O); S.torna("metal", c, [[2, gc + 6.2], [0.05, gc + 7]], 12, gri, 6); }
      // Güzelce Ali Paşa Türbesi: 7 x 7 m, taş-tuğla almaşık, kurşun kubbe
      { const c = [19.7, -7.9], q = kutuP(c, u, 7.6, 7.6), y = S.h(...c) - 0.2 > g - 3 ? S.h(...c) + 0.1 : g - 2.6; temel(S, "kesme", q, y); govde(S, "almasik", q, y, 5.4, (i, L) => [{ x: L * 0.28, w: 1, y: 1, h: 1.7, t: "duz", c: "#ece5d6", cm: "mermer", iz: "lokma" }, { x: L * 0.72, w: 1, y: 1, h: 1.7, t: "duz", c: "#ece5d6", cm: "mermer", iz: "lokma" }, { x: L / 2, w: 0.85, y: 3.4, h: 1.3, t: "sivri", c: "#ece5d6", cm: "mermer", iz: "lokma", ir: "#e4dccb", ara: 0.16 }], { uv: 0.5 }); S.silme("kesme", ccw(q), y + 5.2, 0.3, 0.3); S.b("kursun").duz(ccw(kutuP(c, u, 8.2, 8.2)), null, y + 5.5); S.torna("kesme", c, [[3.65, y + 5.45], [3.65, y + 6.7]], 8, B, 4); S.silme("kesme", Array.from({ length: 8 }, (_, i) => [c[0] + 3.65 * Math.cos((i * Math.PI) / 4), c[1] + 3.65 * Math.sin((i * Math.PI) / 4)]), y + 6.6, 0.2, 0.2); S.kubbe(c, y + 6.75, 3.5, 2.9, 44); S.alem(c, y + 9.55, 0.8); }
      // Hacı Mahmud Efendi Kütüphanesi: sıvasız tuğla, kiremit çatı
      { const q = ccw([[-32, -4.9], [-28.5, -11.1], [-20.9, -6.8], [-24.4, -0.6]]), y = S.h(-26.4, -5.8) + 0.2; temel(S, "tugla", q, y); govde(S, "tugla", q, y, 3.8, (i, L, a, b) => (a[1] + b[1] > -8 ? [{ x: L / 2, w: 1.2, y: 0.05, h: 2.5, t: "basik", c: "#e8e2d5", iz: "kapi", kr: "#4b6b5d" }, ...[L * 0.2, L * 0.8].map((x) => ({ x, w: 1.1, y: 1, h: 1.7, t: "basik", c: "#e8e2d5", iz: "lokma" }))] : [{ x: L / 2, w: 1.1, y: 1, h: 1.7, t: "basik", c: "#e8e2d5", iz: "lokma" }]), { uv: 0.5 }); S.kirma({ m: orta(q), u, L: 8.8, W: 7.2 }, y + 3.95, { baca: false }); }
      // Taş basamaklı yokuş, kabir parmaklıkları, istinat duvarları
      for (let i = 1; i < 4; i++) { const a = yol[i - 1], b = yol[i], L = uz(a, b), w = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; for (let d = 0.8; d < L; d += 1.6) { const c = [a[0] + w[0] * d, a[1] + w[1] * d]; S.kutu("mermer", c, w, S.h(...c) - 0.5, 0.32, 3.3, 0.58, renk("#cbc6bb")); } }
      bahce(S, "moloz", [P(-13, 15.4), P(0, 15.6), P(13, 14.6), P(22, 16.6)], 1.35, { harpusta: "kesme" }); bahce(S, "moloz", [P(-22, -13), P(-11.4, -21), P(10, -25), P(24, -21)], 1, { par: 0.9, harpusta: "kesme" });
      for (const [a, b, L, W] of [[14.5, 5.5, 4.6, 3], [20.5, -2.5, 4, 3], [-16.5, -8.5, 4.4, 3], [-4, 20.5, 5, 3.2], [7, 21.5, 4.6, 3]]) { const c = P(a, b), y = S.h(...c), k = kutuP(c, u, L, W); if (S.bina(...c)) continue; S.kutu("tugla", c, u, y - 0.9, L + 0.3, W + 0.3, 1.2); S.b("toprakK").duz(ccw(k), null, y + 0.31); direkHat(S, [...k, k[0]], y + 0.3, 1.15); lahit(S, P(a - 1, b), v, y + 0.35, { L: 1.9, bas: 1.8 }); lahit(S, P(a + 1, b), v, y + 0.35, { L: 1.9, bas: 1.5, kavuk: false }); }
      for (const q of [P(-13.8, 9.4), P(3, 14.4), P(12, -21.5), P(-24, 3.6)]) feneri(S, q); S.lambaNok.push([...P(-6, 9.4), g + 2.8]);
    }
  };
}

/* ================= 6. HZ. YÛŞÂ ================= */
function yusa(S) {
  const u = [0.488, -0.873], v = [0.873, 0.488], O = [-6.9, 8.6], P = (a, b) => [O[0] + u[0] * a + v[0] * b, O[1] + u[1] * a + v[1] * b], dk = (a, b, c, d) => ccw([P(a, c), P(b, c), P(b, d), P(a, d)]), W = 5.35, U = 25;
  return {
    merkez: P(12.5, 0), yari: 12, on: v, duz: [34, 60], sil: (b) => b.d < 34, tepe: 6, dolu: [dk(-17, 0, -W, W), dk(-23, -17, -W, W), dk(3, U, W - 0.4, W), dk(0, U, -W, -W + 0.4), dk(U - 0.4, U, -W, W), dk(3.4, 21.6, -1.9, 1.9)],
    alan: [["kaldirimZ", dk(-26, 32, W, W + 8)], ["kaldirimZ", dk(0, U, -W, W)], ["kaldirimZ", dk(-32, -17, -9, 13)], ["cim", dk(-30, 34, W + 8, W + 15)]],
    agac: [["cinar", ...P(4.4, 0.6), 0.95], ["cinar", ...P(19.8, -0.4), 1], ["cinar", ...P(6, W + 11), 0.9], ["cam", ...P(-8, W + 11.5), 1.1], ["cam", ...P(20, W + 12), 1.05], ["servi", ...P(29, 3), 1], ["cam", ...P(12, -W - 4.5), 1.1], ["cinar", ...P(-2, -W - 5), 0.9]],
    vakit: "sabah", bakis: { u: [0.93, -0.12], e: 0.62, d: 36 }, yuru: [...P(10.5, W + 6.6), ...P(1.4, W)], cicek: { p: dk(4, 21, -1.35, 1.35), n: 620, y: 0.72, renk: ["#8a3fa8", "#6f2f95", "#b06ac4", "#e9dff0", "#d9b23c"] },
    yap() {
      const g = S.h(...P(4, 0)), kum = renk("#ead3a4"), bz = "#d9c79f", yes = "#2f7355", O2 = { r: kum, kalin: 0.45 }, dz = { t: "duz", c: bz, cm: "mermer", cg: 0.17, iz: "dokme", ir: "#23483b" };
      // Cami: sarımtırak kesme taş, sade dikdörtgen pencereler, kiremit çatı
      const cm = dk(-17, 0, -W, W); temel(S, "kesme", cm, g + 0.1, kum); govde(S, "kesme", cm, g + 0.1, 6.6, (i, L) => (L > 14 ? [...[2.6, 6.6, 10.4, 14.2].map((x) => ({ x, w: 1.2, y: 0.95, h: 2.2, ...dz })), ...[2.6, 6.6, 10.4, 14.2].map((x) => ({ x, w: 0.72, y: 4.7, h: 0.85, ...dz, iz: "lokma" }))] : [2.7, 8].map((x) => ({ x, w: 0.8, y: 4.4, h: 1, ...dz, iz: "lokma" }))), O2); S.silme("kesme", cm, g + 6.5, 0.24, 0.22, kum); S.kirma({ m: P(-8.5, 0), u, L: 17, W: 2 * W }, g + 6.9, { tasma: 0.55, egim: 0.42, baca: false }); S.levha("HZ. YÛŞA CAMİİ", P(-4.65, W + 0.04), v, g + 2, 1.5, 0.85, "#e9e7e2", "#26231f");
      // Önündeki kemerli camekânlı ek ve terası
      const ek = dk(-23, -17, -W, W); temel(S, "siva", ek, g + 0.1); govde(S, "siva", ek, g + 0.1, 3.3, (i, L, a, b) => { const o = orta([a, b]), k = (o[0] - P(-17, 0)[0]) * u[0] + (o[1] - P(-17, 0)[1]) * u[1]; return k > -0.5 ? [] : dizi(L, Math.round(L / 2.1), { w: 1.6, y: 0.35, h: 2.45, t: "basik", c: "#6b4226", cg: 0.08, iz: "surme" }, 0.3); }, { r: renk("#e4efe4") }); S.silme("siva", ek, g + 3.3, 0.2, 0.3, renk("#e4efe4")); S.b("siva").duz(ek, null, g + 3.42, renk("#b9b3a6")); { const k = [P(-17, W), P(-23, W), P(-23, -W), P(-17, -W)]; for (let i = 1; i < 4; i++) { const a = k[i - 1], b = k[i], L = uz(a, b), w = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], m = orta([a, b]); for (const h of [0.35, 0.7, 1]) S.kutu("duz", m, w, g + 3.45 + h, L, 0.09, 0.1, renk("#6b3a22"), 1); for (let d = 0; d <= L; d += 1.5) S.kutu("duz", [a[0] + w[0] * d, a[1] + w[1] * d], w, g + 3.45, 0.12, 0.12, 1.15, renk("#6b3a22"), 1); } }
      // Kısa, kubbecik külahlı taş minare
      { const c = P(-16.4, W + 0.9), T = renk("#e6dcc6"); S.torna("kesme", c, [[1.5, g - 1], [1.5, g + 4], [1.15, g + 5]], 12, T, 2); S.torna("kesme", c, [[1.15, g + 5], [1.05, g + 11.6]], 16, T, 2); S.kademe("mermer", c, [[1.05, g + 11.5], [1.3, g + 11.9], [1.3, g + 12], [1.65, g + 12.4], [1.65, g + 13.3], [1.55, g + 13.3], [1.55, g + 12.45], [0.7, g + 12.45]], 20, T); S.torna("kesme", c, [[0.85, g + 12.4], [0.82, g + 14.9]], 16, T, 2); S.kademe("mermer", c, [[0.82, g + 14.8], [1, g + 14.95], [1, g + 15.1]], 16, T); S.kubbe(c, g + 15.1, 0.95, 1.25, 20); S.alem(c, g + 16.3, 0.6); (S.serefe ||= []).push([...c, g + 13.6]); }
      // Kabir avlusu: pencereli, harpuştalı taş duvar ve caminin yanındaki kapı
      const duv = (a, b, L) => cepheYap(S, "kesme", a, b, g, 3.05, L, { cam: false, r: kum, kalin: 0.42 });
      this.avlu(S, g, duv, P, W, U, dz, kum, yes, dk);
    },
    avlu(S, g, duv, P, W, U, dz, kum, yes, dk) {
      const pen = (b) => [5.6, 9.4, 13.2, 17, 20.8].map((x) => ({ x: b ? U - x : x, w: 1.15, y: 0.95, h: 1.5, ...dz }));
      // Dış yüz sağda kalacak yönde dolaş
      const d1 = [P(0, W), P(U, W), P(U, -W), P(0, -W)], yon = alan([...d1]) > 0; const K = yon ? d1 : d1.slice().reverse();
      for (let i = 0; i < 4; i++) { const a = K[i], b = K[(i + 1) % 4], L = uz(a, b), m = orta([a, b]), on = Math.hypot(m[0] - P(U / 2, W)[0], m[1] - P(U / 2, W)[1]) < 0.1, cami = Math.hypot(m[0] - P(0, 0)[0], m[1] - P(0, 0)[1]) < 0.1; if (cami) continue; const ters = Math.hypot(a[0] - P(0, W)[0], a[1] - P(0, W)[1]) > 1 && on; duv(a, b, L > 20 ? [...pen(ters), ...(on ? [{ x: ters ? U - 1.5 : 1.5, w: 1.35, y: 0.05, h: 2.45, t: "duz", c: "#d9c79f", cm: "mermer", cg: 0.2, iz: "yok" }] : [])] : []); S.kutu("mermer", m, [(b[0] - a[0]) / L, (b[1] - a[1]) / L], g + 3.05, L + 0.3, 0.75, 0.12, kum); S.kutu("kiremit", m, [(b[0] - a[0]) / L, (b[1] - a[1]) / L], g + 3.17, L + 0.3, 0.6, 0.12); }
      const n = [0.873, 0.488]; S.levha("HZ. YÛŞA (A.S.) KABRİ", P(3.55, W + 0.04), n, g + 1.55, 1.35, 0.7, "#f1efe9", "#16110c");
      // Uzun kabir: taş kenarlı çiçek yatağı, çevresinde yeşil demir parmaklık
      const yk = dk(3.6, 21.4, -1.7, 1.7); S.kutu("kesme", P(12.5, 0), [0.488, -0.873], g - 0.4, 17.8, 3.4, 0.95, kum); S.b("toprakK").duz(dk(3.95, 21.05, -1.4, 1.4), null, g + 0.6); S.korkuluk([...yk, yk[0]], g + 0.55, 1.45, 0.16, renk(yes)); S.korkuluk([...yk, yk[0]], g + 0.55, 0.55, 0.32, renk(yes));
      for (const [a, b] of [[3.6, -1.7], [3.6, 1.7], [21.4, -1.7], [21.4, 1.7], [12.5, -1.7], [12.5, 1.7]]) S.kademe("demir", P(a, b), [[0.09, g + 0.4], [0.07, g + 2.3], [0.13, g + 2.35], [0.02, g + 2.6]], 10, renk(yes));
      for (const a of [5.2, 19.8]) S.kademe("demir", P(a, 0), [[0.1, g + 0.5], [0.07, g + 0.9], [0.055, g + 4.3], [0.14, g + 4.35], [0.02, g + 4.7]], 10, renk(yes));
      bahce(S, "kesme", [P(-24, W + 8), P(-6, W + 8), P(12, W + 8), P(32, W + 8)], 0.25, { par: 1.05, r: kum }); for (const a of [-12, 4, 18]) feneri(S, P(a, W + 7)); S.lambaNok.push([...P(5.2, 2.6), g + 2.6]);
    }
  };
}

/* ================= 7. KIRKLAR SULTAN ================= */
function kirklar(S) {
  const p = ccw([[-17.5, 1.3], [-7.4, 6.1], [-1.1, -6.8], [-11.3, -11.7]]), u = [0.439, -0.898], n = [0.898, 0.439], on = [[-6.4, 6.5], [0.7, 9], [1.5, -5.2], [-0.2, -6.1]];
  return {
    merkez: [-5.5, -1], yari: 8.6, on: n, duz: [16, 34], sil: (b) => b.d < 12, tepe: 7, dolu: [p], alan: [["kaldirimZ", ccw([[-8, 8.5], [3.5, 11], [4.5, -6.5], [-1, -9]])]], agac: [["cinar", 7, 12, 0.8], ["cinar", -13, 12, 0.9], ["cinar", 6, -10, 0.85], ["servi", -19, -4, 0.8]], vakit: "sabah", bakis: { u: [0.93, 0.36], e: 0.17, d: 27 }, yuru: [7.6, 3.6, -4.4, -0.4],
    yap() {
      const g = S.h(-4, 0) + 0.15, kh = "#5d3320", W = { w: 1.55, y: 0.85, h: 1.5, t: "duz", c: kh, cg: 0.08, iz: "lokma", ir: "#1c1c1c", ara: 0.24 }; temel(S, "moloz", p, g);
      // Doğal taş kaplama, üstte yeşil camlı basık kemerler, kahverengi doğrama
      govde(S, "moloz", p, g, 4.3, (i, L, a, b) => { const m = orta([a, b]), yuz = (m[0] + 9.4) * n[0] + (m[1] + 2.8) * n[1] > 4; const k = Math.round(L / 3.5); return dizi(L, k, W, 0.5).flatMap((q, j) => { const kp = yuz && j === 1; return [kp ? { ...q, w: 1.7, y: 0.05, h: 2.35, iz: "kapi", kr: "#5d3320", kr2: "#74452b" } : q, { x: q.x, w: 1.75, y: 2.75, h: 0.95, t: "yuvarlak", c: kh, cg: 0.08, iz: "yok" }]; }); }, { uv: 0.4, camAd: "yesilCam" });
      S.silme("duz", p, g + 4.15, 0.22, 0.25, renk("#efe9dc")); S.kirma({ m: orta(p), u, L: 14.4, W: 11.3 }, g + 4.5, { tasma: 0.6, baca: false });
      // Yeşil çelik makaslı, oluklu sac sundurma
      const [a, b, c, d] = on, y0 = g + 3, y1 = g + 4; S.b("metal").dort([...c, y0], [...b, y0], [...a, y1], [...d, y1], [0, 0, 5, 0, 5, 2, 0, 2], renk("#c9c65f")); S.b("metal").dort([...d, y1 - 0.05], [...a, y1 - 0.05], [...b, y0 - 0.05], [...c, y0 - 0.05], [0, 0, 5, 0, 5, 2, 0, 2], renk("#d6d27a")); const cel = renk("#2fa294");
      for (let i = 0; i <= 4; i++) { const t = i / 4, q = [c[0] + (b[0] - c[0]) * t, c[1] + (b[1] - c[1]) * t], w = [d[0] + (a[0] - d[0]) * t, d[1] + (a[1] - d[1]) * t], L = uz(q, w), k = [(w[0] - q[0]) / L, (w[1] - q[1]) / L]; S.kutu("duz", q, k, S.h(...q) - 0.3, 0.13, 0.13, y0 - S.h(...q) + 0.25, cel, 1); S.kutu("duz", orta([q, w]), k, y0 - 0.32, L, 0.09, 0.09, cel, 1); for (let e = 1; e < 5; e++) S.kutu("duz", [q[0] + k[0] * L * (e / 5), q[1] + k[1] * L * (e / 5)], k, y0 - 0.3, 0.06, 0.06, 0.25 + e * 0.18, cel, 1); }
      S.kutu("duz", orta([b, c]), [0.056, -0.998], y0 - 0.12, uz(b, c), 0.1, 0.14, cel, 1); S.levha("KIRKLAR SULTAN HZ.", [-4.24, -0.25], n, g + 1.7, 1.25, 0.75, "#15161a", "#e9e9e6"); bahce(S, "moloz", [[4.8, 11.4], [5.8, 2], [5.6, -7]], 0.7, { par: 0.9, harpusta: "kesme" }); S.lambaNok.push([-0.6, 1.4, g + 2.6]);
    }
  };
}

/* ================= 8. MUHAMMED ZİYÂD EFENDİ ================= */
function ziyad(S) {
  const hz = ccw([[8.2, 10.4], [19, 15.6], [14.6, 27.4], [1.4, 24], [2.6, 20.2]]);
  return {
    merkez: [10.2, 18.4], yari: 6.2, on: [0.45, -0.89], duz: [16, 34], sil: (b) => b.ad === "Bayezid-i Cedid Cami" || (b.d < 15 && b.A > 400), tepe: 8, dolu: [], alan: [["mezarlik", hz], ["kaldirimZ", ccw([[6.6, 9.6], [9.6, 10.8], [5.6, 19], [2.6, 19.4]])]], hepsi: true,
    agac: [["servi", 17, 16.4, 0.95], ["servi", 14.8, 25.4, 1.1], ["cinar", 4.8, 23.6, 0.95], ["servi", 2.8, 22, 0.9], ["cinar", 19.4, 21, 0.8], ["cinar", -28.5, 16.8, 0.9]], vakit: "ogle", bakis: { u: [0.45, -0.89], e: 0.36, d: 40 }, hedefKay: [-7, -7], yuru: [17.6, -1.6, 0, 11], insanOto: 0,
    insan: () => [[13.35, 11, "dua", "amca"], [14.5, 11.55, "bagli", "genc"], [7.1, 14.2, "dua", "hanim"], [7.75, 14.35, "dua", "kiz"], [6.3, 16, "dua", "carsafli"]].map(([x, y, d, k]) => [x, y, S.h(x, y), [10.2, 18.4], d, k]),
    yap() {
      const b = this.bina.p, g = S.h(-4, 3) + 0.1, koyu = renk("#5a4036"), kh = "#7a4a30"; temel(S, "moloz", b, g); const sokak = (a, c) => { const L = uz(a, c), n = [(c[1] - a[1]) / L, -(c[0] - a[0]) / L]; return n[0] * 0.45 + n[1] * -0.89 > 0.8; };
      // Zemin kat: ahşap hatıllı, taş ve tuğla dolgu
      govde(S, "almasik", b, g, 3.1, (i, L, a, c) => (L < 2.4 ? [] : dizi(L, Math.max(1, Math.round(L / 3.6)), { w: 0.95, y: 1.1, h: 1.3, t: "duz", c: kh, cg: 0.1, iz: "lokma", ara: 0.2 }).map((q, j) => (sokak(a, c) && L > 12 && j === 2 ? { ...q, w: 1.4, y: 0.05, h: 2.45, iz: "kapi", kr: "#4d2f20", kr2: "#5f3b28" } : q))), { uv: 0.42, r: renk("#d3c0b2") });
      b.forEach((a, i) => { const c = b[(i + 1) % b.length], L = uz(a, c), d = [(c[0] - a[0]) / L, (c[1] - a[1]) / L], n = [d[1], -d[0]]; for (let x = 0.1; x < L; x += 1.8) S.kutu("duz", [a[0] + d[0] * x + n[0] * 0.02, a[1] + d[1] * x + n[1] * 0.02], d, g, 0.16, 0.12, 3.1, renk("#4d352b"), 1); if (sokak(a, c)) for (let x = 0.6; x < L; x += 1.8) for (let e = 0; e < 5; e++) S.kutu("duz", [a[0] + d[0] * x + n[0] * (0.12 + e * 0.15), a[1] + d[1] * x + n[1] * (0.12 + e * 0.15)], d, g + 2 + e * 0.2, 0.13, 0.2, 0.26, renk("#4d352b"), 1); });
      // Üst kat: koyu kahverengi ahşap kaplama, sokağa taşan çıkma, düşey sürmeli pencereler
      const us = b.map((a, i) => { const on = b[(i + b.length - 1) % b.length], so = b[(i + 1) % b.length]; const k = sokak(a, so) || sokak(on, a) ? 0.75 : 0.02; return [a[0] + 0.45 * k, a[1] - 0.89 * k]; }); S.b("duz").duz(us.slice(), null, g + 3.1, renk("#4d352b")); { const Y = S.b("duz"), n0 = Y.i.length; Y.duz(us, null, g + 3.08, renk("#4d352b")); for (let i = n0; i < Y.i.length; i += 3) [Y.i[i], Y.i[i + 1]] = [Y.i[i + 1], Y.i[i]]; }
      govde(S, "lambri", us, g + 3.1, 3.5, (i, L) => (L < 1.7 ? [] : dizi(L, Math.max(1, Math.round(L / 1.95)), { w: 0.92, y: 0.95, h: 1.75, t: "duz", c: "#9a5f3e", cg: 0.11, iz: "surme" }, 0.35)), { r: koyu, uv: 0.5, kalin: 0.2 }); for (const y of [3.05, 6.4]) S.silme("duz", us, g + y, 0.2, 0.06, renk("#6e4a38"));
      S.silme("duz", us, g + 6.55, 0.14, 0.75, renk("#5b4034")); S.sacak(us, g + 6.68, 0.8, 2.6);
      // Bahçe duvarı, demir kapı, hazire ve üstü açık kabir
      bahce(S, "moloz", [[9.8, 10.2], [19.4, 14.9], [15.2, 28], [1, 24.6]], 1.25, { par: 1.2, harpusta: "kesme" }); { const y = S.h(8.4, 9.4); for (const q of [[7.3, 9], [9.6, 10.1]]) { S.kutu("moloz", q, [0.89, 0.45], y - 0.6, 0.55, 0.55, 3); S.kutu("mermer", q, [0.89, 0.45], y + 2.4, 0.72, 0.72, 0.14); } direkHat(S, [[7.55, 9.1], [9.35, 10]], y, 2.1, "#33423f"); S.levha("KADEM-İ ŞERİF TEKKESİ", [4.9 + 0.3, 7.95 - 0.75], [0.45, -0.89], g + 2.25, 2, 0.42, "#e7e2d6", "#2d241c"); }
      const c = [10.2, 18.4], u = [-0.45, 0.89], y = S.h(...c); lahit(S, c, u, y + 0.1, { L: 2.5, W: 1, H: 0.6, bas: 2.2 }); S.kutu("mermer", c, u, y - 0.4, 4.2, 2.9, 0.46); const k = kutuP(c, u, 4, 2.7); direkHat(S, [...k, k[0]], y + 0.05, 1.3, "#234a3b"); for (const q of k) S.kademe("mermer", q, [[0.15, y], [0.13, y + 1.6], [0.2, y + 1.66], [0.02, y + 1.95]], 12);
      for (const [x, z, e] of [[6.4, 20.4, 1], [13.8, 20.6, 1], [13.2, 15.6, 0], [9, 22.8, 1], [6.6, 16.8, 0], [15.4, 18.6, 0], [12, 23.6, 1]]) lahit(S, [x, z], u, S.h(x, z), { L: 1.8, W: 0.65, H: 0.32, bas: 1.3 + ((x * 3) % 4) * 0.15, kavuk: !!e });
      // Bayezid-i Cedid Camii: krem sıva, kiremit çatı, taş minare
      { const q = ccw([[-34.2, -5.5], [-42.8, 6.9], [-32.9, 13.8], [-24.3, 1.4]]), h = S.h(-33.5, 4) + 0.2; temel(S, "siva", q, h); govde(S, "siva", q, h, 5.6, (i, L) => dizi(L, Math.round(L / 3.2), { w: 1.1, y: 1.2, h: 1.9, t: "duz", c: "#ffffff", cg: 0.1, iz: "surme" }), { r: renk("#efe2ae") }); S.silme("duz", q, h + 5.4, 0.2, 0.5, renk("#6b4a35")); S.kirma({ m: orta(q), u: [-0.57, 0.822], L: 15.1, W: 12.1 }, h + 5.8, { tasma: 0.9, baca: false }); S.camiAci = 0.6; S.minare([-24.6, -1.6], h - 0.2, 19); }
      feneri(S, [11, 9]); S.lambaNok.push([6.4, 13.6, g + 2.6]);
    }
  };
}

const HEPSI = { "haci-bektas-i-veli": haciBektas, ...Object.fromEntries(Object.entries(HBV_ODAK).map(([k, o]) => [k, (S) => haciBektas(S, o)])),
  "kanuni-sultan-suleyman": suleymaniye, ...Object.fromEntries(Object.entries(SULEY_ODAK).map(([k, o]) => [k, (S) => suleymaniye(S, o)])), "yesil-turbe": yesilTurbe, "osman-gazi": bursaTophane, "orhan-gazi": bursaTophane, "eyup-sultan": eyup, "aziz-mahmud-hudayi": hudayi, "haci-bayram-i-veli": haciBayram, "mevlana-celaleddin-i-rumi": mevlana, "sems-i-tebrizi": sems, "aksemseddin": aksemseddin, "fatih-sultan-mehmed": fatih, "yavuz-sultan-selim": yavuz, ...Object.fromEntries(Object.entries(MEV_ODAK).map(([k, o]) => [k, (S) => mevlana(S, o)])), "devati-mustafa-efendi": devati, "abdulfettah-akri": akri, "yahya-efendi": yahya, "hz-yusa": yusa, "kirklar-sultan": kirklar, "muhammed-ziyad": ziyad };
export const asilAl = (S, t) => HEPSI[t.id]?.(S) || (t.y ? (t.id === "eflaki-dede" || t.id === "adi-bilinmeyen-turbe-konya" ? mevKomsu(S, kalip(S, t)) : t.id === "ishak-pasa-meram" ? semsKomsu(S, kalip(S, t)) : kalip(S, t)) : undefined);
