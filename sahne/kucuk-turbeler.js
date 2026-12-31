// İstanbul'daki küçük türbelerin elle modelleri. Yerel düzlem: x doğu, y kuzey, metre. S: Sehir nesnesi.
import { cevre30 } from "./bulut-d-cevre30.js";
import { renk, B, uz, alan, ccw, orta, dizi, kutuP, temel, feneri, kusak, cepheYap, govde, direkHat, bahce, lahit, metalCati } from "./yapi.js";
import { kapiMalzeme, cepheAcik, govdeAcik, basamaklar } from "./bulut-d-kapi.js";
import { yuMalzeme, yusaKabir } from "./kucuk-yusa.js";
import { zyMalzeme, ziyadTekke } from "./kucuk-ziyad.js";
import { krMalzeme, kirklarIci, kirklarCanli } from "./kucuk-kirklar.js";
import { dvMalzeme, devatiHazire, DV } from "./kucuk-devati.js";
import { yhMalzeme, yahyaCanli, yahyaIci } from "./kucuk-yahya.js";

/* ================= 3. DEVÂTÎ MUSTAFA EFENDİ ================= */
export function devati(S) {
  const p = ccw([[-7, -0.1], [-1.6, 6.8], [7, 0.1], [1.6, -6.8]]), u = [0.788, -0.616];
  const hz = ccw([[-4.4, -9.4], [-2.6, -15.4], [11, -28], [23.4, -15.6], [31, -21], [34, -33], [22, -37], [4, -38], [-12, -27.5]]);
  return cevre30(S, {
    merkez: [0, 0], yari: 20.5, on: [-0.61, -0.79], duz: [9, 24], sil: (b) => b.tur === "turbe" || /Devati/.test(b.ad || ""), tepe: 7,
    dolu: [p, ccw([[-1.5, -14.6], [11.4, -26.6], [22.3, -15], [15, -8.2], [20.7, -2.1], [15.2, 3.1]])], alan: [["molozZ", hz], ["tasZ", ccw([[-8.5, -1], [1, -8], [-1.5, -14], [-5.5, -8.5]])], ["kaldirimZ", ccw([[-8.5, 0], [-1.6, 8], [8.5, 0.6], [15, 3.6], [8, -4], [-1.5, -14], [-6, -8]])]],
    agac: [["servi", 1.0, -30.0, 1.15], ["servi", -4.4, -29.6, 1.2], ["servi", 2.6, -26.2, 1.05], ["servi", -1.2, -23.8, 1.2], ["cinar", 22.5, -28.4, 1.25], ["servi", 25.9, -28.4, 1.1], ["servi", 23.4, -25.0, 1.05], ["servi", 29.6, -29.6, 1.1], ["servi", 28, -23.4, 1], ["cinar", -8.6, -25.6, 0.95]],
    vakit: "ogle", yayDar: [-8, 10], bakis: { u: [-0.926, 0.378], e: 0.2, d: 17 }, yuru: [-4.6, -12.5, 1, 1], insan: () => [[-5.9, -4.6, "dua", "amca"], [-5.3, -5.6, "dua", "carsafli"], [0.6, -7.2, "bagli", "genc"]].map(([x, y, d, k]) => [x, y, S.h(x, y), [-2.2, -2.8], d, k]), icMalzeme: () => dvMalzeme(S),
    ziyaret() { const D = (a, b, h) => [a, b, S.h(a, b) + h], G = (K, k, d) => D(K.c[0] - K.d[0] * k, K.c[1] - K.d[1] * k, d), bk = (K, m, h) => D(K.c[0] + K.d[0] * m, K.c[1] + K.d[1] * m, h); return [
      { yol: [D(-1.9, -10.6, 1.9), D(-3.6, -8.6, 1.7)], bak: D(-2.2, -2.8, 2.1), ad: "Devâtî Mustafa Efendi Türbesi", yazi: "Devâtî Mustafa Efendi 1660’ta vefat edince dergâhının bahçesine defnedildi. Dergâh, Şeyh Camii Tekkesi adıyla da bilinir. 1679’da vefat eden oğlu Mehmed Efendi de yanındadır." },
      { yol: [G(DV.A, 1.2, 1.6), G(DV.A, 0, 1.55)], bak: bk(DV.A, 6, 0.95), ad: "Hazîre", yazi: "Caminin yanındaki hazîrede servilerin altında eski mezar taşları sıralanır. Taşların yuvarlak çukurlu kaideleri, silmeli sanduka mezarlarla yan yanadır." },
      { yol: [G(DV.B, 1, 1.5), G(DV.B, 0, 1.62)], bak: bk(DV.B, 6, 1.05), ad: "Kavuklu taşlar", yazi: "Kimi taşın başında iri burma kavuk, kiminde fes vardır. Yazıları fotoğraflardan okunamadığı için burada boş bırakıldı." }
    ]; },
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
      devatiHazire(S, hz, c);
    }
  }, "devati-mustafa-efendi");
}

/* ================= 4. ABDÜLFETTÂH AKRÎ ================= */
export function akri(S) {
  const u = [0.585, 0.811], n = [-0.811, 0.585], W0 = [2, -4.9], q = (t, o = 0) => [W0[0] + u[0] * t + n[0] * o, W0[1] + u[1] * t + n[1] * o], ks = [17.6, 16.7], k2 = [6.4, 24.4];
  const ic = ccw([q(0.4, 0.6), q(25, 0.6), [16.6, 16], [6.2, 23.2], [-2.6, 15.4], [-2.4, 7.4], [-3, 1.4]]);
  return {
    merkez: [5.6, 8.6], yari: 8.5, on: [0.811, -0.585], duz: [30, 50], sil: () => false, dolu: [ccw([q(-0.6, -0.3), q(25.6, -0.3), q(25.6, 0.5), q(-0.6, 0.5)])], tepe: 4.5,
    alan: [["mezarlik", ic], ["kaldirimZ", ccw([q(-4, -4.4), q(28, -4.4), q(28, 0.4), q(-4, 0.4)])], ["tasZ", ccw([q(24, 2.2), [15.2, 15.6], [5.6, 11], [4.6, 8.4], [6.5, 7.6]])]],
    agac: [["servi", -0.6, 5, 1], ["servi", 0.8, 13.4, 1.15], ["servi", 8.2, 19.4, 1.05], ["cinar", 12.6, 14.6, 0.85]], vakit: "sabah", yayDar: [-10, 10], bakis: { u: [0.86, -0.51], e: 0.74, d: 29 }, yuru: [...q(9, -5.2), ...q(11, 0)],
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
export function yahya(S) {
  const u = [0.853, 0.522], v = [-0.522, 0.853], P = (a, b) => [u[0] * a + v[0] * b, u[1] * a + v[1] * b], dk = (a, b, c, d) => ccw([P(a, c), P(b, c), P(b, d), P(a, d)]), mt = "#8fb5a6", pen = { c: mt, cg: 0.13, cik: 0.05, iz: "surme" };
  let ic = null;
  const yol = [P(-34, 1), P(-22, 2), P(-14.5, 6.5), P(-12.6, 13), P(0, 13.2), P(13, 12), P(24, 15)];
  const serit = (p, e) => { const o = [], k = []; p.forEach((q, i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], l = uz(a, b), n = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; o.push([q[0] + n[0] * e, q[1] + n[1] * e]); k.unshift([q[0] - n[0] * e, q[1] - n[1] * e]); }); return ccw([...o, ...k]); };
  return {
    merkez: [0, 0], yari: 10.5, on: [-0.25, 0.97], duz: [12, 30], sil: (b) => b.tur === "turbe" || b.ad === "Yahya Efendi Camii" || b.tur === "tarihi" && b.d < 45, tepe: 8,
    dolu: [dk(-9.7, 9.7, -7.3, 7.3), dk(-11, 10.8, -19.4, -7.3), dk(10.8, 19.2, -20, -10.5), ccw([[-32, -4.9], [-28.5, -11.1], [-20.9, -6.8], [-24.4, -0.6]])],
    alan: [["mezarlik", ccw([P(-13, 14.5), P(20, 14), P(26, 26), P(8, 40), P(-20, 34)])], ["mezarlik", dk(11.5, 24, -8.5, 10)], ["mezarlik", dk(-22, -12, -12, 0)], ["molozZ", serit(yol, 1.7)], ["tuglaZ", dk(-10, 9, -24.5, -20)]],
    agac: [["servi", ...P(-16, -6), 1.2], ["servi", ...P(16, 9), 1.2], ["servi", ...P(20, 2), 1], ["servi", ...P(-8, 19), 1.3], ["servi", ...P(3, 22), 1.35], ["servi", ...P(12, 18), 1.15], ["cinar", ...P(14, -3), 0.85], ["cinar", ...P(-18, 12), 0.95], ["cinar", ...P(8, 27), 1.05]],
    vakit: "ogle", yayDar: [-8, 8], bakis: { u: [0.42, -0.9], e: 0.33, d: 50 }, yuru: [...P(-13.4, 8), 0, 0],
    T: P, icMerkez: P(-4.5, -2.2), icMalzeme: () => { const m = yhMalzeme(); return { ...m, yhKapiTas: m.yhTas, ...kapiMalzeme() }; }, get icKat() { return ic?.kat; }, serbest: (x, y) => ic?.serbest(x, y), icCanli: (K, s) => yahyaCanli(S, () => ic)(K, s),
    ziyaret() { const V = (x, y, h) => [...P(x - 7.25, -4.1 - y), S.h(0, 0) + 0.23 + h], D = (a, b, h) => { const q = P(a, b); return [...q, S.h(...q) + h]; }; return [
      { yol: [D(-20, 11, 1.8), D(-13.4, 12.8, 1.7)], bak: [...P(-4, 7), S.h(0, 0) + 2.4], ad: "Yahyâ Efendi Türbesi", yazi: "Dışarıdan beyaz ahşap bir yapı görünür. 1873 onarımında yapılan basık kubbe bu ahşap çatının altında gizlidir. İlk türbeyi II. Selim, Mimar Sinan’a yaptırmıştı." },
      { yol: [[...P(-5.2, 9), S.h(0, 0) + 1.85], V(2.05, -9, 1.65), V(13.1, -8.6, 1.65), V(13.1, -4, 1.65), V(11.7, -1.61, 1.62)], bak: V(7.65, -1.61, 1.95), ad: "Giriş holü", yazi: "Taş kapının üstündeki levhada Yahyâ Efendi “Kutbü’l-ârifîn, gavsü’l-vâsılîn” diye anılır. İki yanda sedirler, arkalarında mezar taşları vardır." },
      { yol: [V(6.2, -1.5, 1.62), V(6.0, -0.55, 1.6), V(3.5, -0.46, 1.6), V(-0.9, -0.55, 1.55), V(-1.05, -0.9, 1.5)], bak: V(1.9, 0.75, 1.25), ad: "Yahyâ Efendi’nin sandukası", yazi: "Yahyâ Efendi yaklaşık 1495’te Trabzon’da doğdu, 1571’de vefat etti. Annesi Afîfe Hatun, Kanûnî Sultan Süleyman’ı da emzirmişti. Sandukanın çevresinde sedef kakmalı ahşap şebeke vardır." },
      { yol: [V(-1.18, 0.1, 1.5)], bak: V(1.7, -2.6, 0.75), ad: "Yanındakiler", yazi: "Türbede on bir sanduka bulunur. Annesi Afîfe Hatun, hanımı Şerife Hatun, oğulları İbrâhim ve Ali Efendiler, Kanûnî’nin kızı Râziye Sultan ve bazı dervişleri burada yatar." }
    ]; },
    yap() {
      const g = S.h(0, 0) + 0.2, bey = renk("#f7f5ef"), O = { r: bey, uv: 0.5, kalin: 0.22 }, gri = renk("#9aa1a4"), L2 = (L, n, y, h, w = 1.05) => dizi(L, n, { w, y, h, t: "duz", ...pen, denizlik: true }, 0.6);
      // Türbe ve koridor kütlesi: beyaz ahşap kaplama, su yeşili doğramalar
      const tb = dk(-9.7, 9.7, -7.3, 7.3); temel(S, "siva", tb, g, renk("#efe9dc")); govdeAcik(S, "lambri", tb, g, 4.6, (i, L, a, b) => { const kuz = (b[1] - a[1]) * v[0] - (b[0] - a[0]) * v[1] > 0; return L > 16 && kuz ? [...L2(L, 7, 1.2, 1.9).filter((q, n) => n !== 5), { x: 0.6 + (5.5 * (L - 1.2)) / 7, w: 1.2, y: 0.02, h: 2.55, t: "duz", ...pen, iz: "acik", kanat: 2, don: 86, kr: "#a9c7b6", kr2: "#8fb5a6" }] : L2(L, Math.round(L / 2.7), 1.2, 1.9); }, O); S.silme("duz", tb, g + 4.35, 0.25, 0.1, renk(mt)); S.silme("duz", tb, g + 0.02, 0.12, 0.05, renk(mt)); metalCati(S, { m: [0, 0], u, L: 19.5, W: 14.7 }, g + 4.75, { r: gri, tasma: 0.7, alt: false });
      // Saçak altı: ortası açık, içerideki basık kubbe çatı boşluğuna yükselir
      { const o = [[-10.45, -8.05], [10.45, -8.05], [10.45, 8.05], [-10.45, 8.05]], k = [[-9.6, -7.2], [9.6, -7.2], [9.6, 7.2], [-9.6, 7.2]], h = g + 4.59; o.forEach((q, i) => { const j = (i + 1) % 4; S.b("duz").dort([...P(...o[j]), h], [...P(...q), h], [...P(...k[i]), h], [...P(...k[j]), h], [0, 0, 1, 0, 1, 1, 0, 1], renk("#8a6a4c")); }); S.silme("duz", ccw(o.map((q) => P(...q))), h, 0.16, 0.05, renk("#e9e0cf")); }
      ic = yahyaIci(S, g + 0.03, P); ic.kat = g + 0.03;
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
export function yusa(S) {
  const u = [0.488, -0.873], v = [0.873, 0.488], O = [-6.9, 8.6], P = (a, b) => [O[0] + u[0] * a + v[0] * b, O[1] + u[1] * a + v[1] * b], dk = (a, b, c, d) => ccw([P(a, c), P(b, c), P(b, d), P(a, d)]), W = 5.35, U = 25;
  return cevre30(S, {
    merkez: P(12.5, 0), yari: 12, on: v, duz: [34, 60], sil: (b) => b.d < 34, tepe: 6, dolu: [dk(-17, 0, -W, W), dk(-23, -17, -W, W), dk(3, U, W - 0.4, W), dk(0, U, -W, -W + 0.4), dk(U - 0.4, U, -W, W), dk(3.4, 21.6, -1.9, 1.9)],
    alan: [["kaldirimZ", dk(-26, 32, W, W + 8)], ["kaldirimZ", dk(0, U, -W, W)], ["kaldirimZ", dk(-32, -17, -9, 13)], ["cim", dk(-30, 34, W + 8, W + 15)]],
    icMalzeme: yuMalzeme, agac: [["cinar", ...P(6, W + 11), 0.9], ["cam", ...P(-8, W + 11.5), 1.1], ["cam", ...P(20, W + 12), 1.05], ["cam", ...P(13, -W - 3), 1], ["cam", ...P(17.5, -W - 4), 0.85], ["cinar", ...P(-2, -W - 5), 0.9]],
    vakit: "sabah", bakis: { u: [0.6, -0.8], e: 0.42, d: 17 }, yuru: [...P(10.5, W + 6.6), ...P(1.4, W)], 
    yayDar: [-4, 4],
    ziyaret() { const g = S.h(...P(4, 0)), W3 = (a, b, h) => [...P(a, b), g + h]; return [
      { yol: [W3(24.1, 1.2, 1.75), W3(22.75, 0.1, 1.75)], bak: W3(9, 0, 1.3), ad: "Kabir", yazi: "Demir parmaklıkla çevrili kabir yaklaşık 17 metre uzunluğunda ve 4 metre genişliğindedir. Üstünde bir türbe binası yoktur; toprağına çiçek dikilir, içinden kıvrımlı gövdeleriyle yaşlı bir ağaç yükselir." },
      { yol: [W3(18, 3.6, 1.7), W3(12.5, 3.7, 1.65)], bak: W3(8.6, 0, 1.6), ad: "Ağacın yanı", yazi: "Burası Hz. Yûşâ’nın kabri değil, makamı kabul edilir. Hadîkatü’l-cevâmi‘ yazarı Ayvansarâyî, asıl mezarın Nablus veya Halep yakınlarında olduğunu, buradaki kabrin bir velîye ait olabileceğini yazar." },
      { yol: [W3(8, 9.5, 1.8), W3(4.5, 9, 1.75)], bak: W3(1.5, 4, 1.6), ad: "Avlu kapısı", yazi: "Sadrazam Mehmed Said Paşa 1755-56’da burada mescid ve tekke yaptırdı, kabrin çevresine duvar ördürdü. Yanan yapılar 1863-64’te yenilendi." }
    ]; },
    yap() {
      const g = S.h(...P(4, 0)), kum = renk("#ead3a4"), bz = "#d9c79f", yes = "#2f7355", O2 = { kalin: 0.45 }, dz = { t: "duz", c: bz, cm: "mermer", cg: 0.17, iz: "dokme", ir: "#23483b" };
      // Cami: sarımtırak kesme taş, sade dikdörtgen pencereler, kiremit çatı
      const cm = dk(-17, 0, -W, W); temel(S, "yuTas", cm, g + 0.1); govde(S, "yuTas", cm, g + 0.1, 6.6, (i, L) => (L > 14 ? [...[2.6, 6.6, 10.4, 14.2].map((x) => ({ x, w: 1.2, y: 0.95, h: 2.2, ...dz })), ...[2.6, 6.6, 10.4, 14.2].map((x) => ({ x, w: 0.72, y: 4.7, h: 0.85, ...dz, iz: "lokma" }))] : [2.7, 8].map((x) => ({ x, w: 0.8, y: 4.4, h: 1, ...dz, iz: "lokma" }))), O2); S.silme("duz", cm, g + 6.46, 0.12, 0.3, renk("#7d3f31")); S.kirma({ m: P(-8.5, 0), u, L: 17, W: 2 * W }, g + 6.9, { tasma: 0.55, egim: 0.52, baca: false }); S.levha("HZ. YÛŞA CAMİİ", P(-4.65, W + 0.04), v, g + 2, 1.5, 0.85, "#e9e7e2", "#26231f");
      // Önündeki kemerli camekânlı ek ve terası
      const ek = dk(-23, -17, -W, W); temel(S, "siva", ek, g + 0.1); govde(S, "siva", ek, g + 0.1, 3.3, (i, L, a, b) => { const o = orta([a, b]), k = (o[0] - P(-17, 0)[0]) * u[0] + (o[1] - P(-17, 0)[1]) * u[1]; return k > -0.5 ? [] : dizi(L, Math.round(L / 2.1), { w: 1.6, y: 0.35, h: 2.45, t: "basik", c: "#6b4226", cg: 0.08, iz: "surme" }, 0.3); }, { r: renk("#e4efe4") }); S.silme("siva", ek, g + 3.3, 0.2, 0.3, renk("#e4efe4")); S.b("siva").duz(ek, null, g + 3.42, renk("#b9b3a6")); { const k = [P(-17, W), P(-23, W), P(-23, -W), P(-17, -W)]; for (let i = 1; i < 4; i++) { const a = k[i - 1], b = k[i], L = uz(a, b), w = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], m = orta([a, b]); for (const h of [0.35, 0.7, 1]) S.kutu("duz", m, w, g + 3.45 + h, L, 0.09, 0.1, renk("#6b3a22"), 1); for (let d = 0; d <= L; d += 1.5) S.kutu("duz", [a[0] + w[0] * d, a[1] + w[1] * d], w, g + 3.45, 0.12, 0.12, 1.15, renk("#6b3a22"), 1); } }
      // Kısa, kubbecik külahlı taş minare
      { const c = P(-8, -W - 3.5), T = renk("#e6dcc6"); S.torna("kesme", c, [[1.17, g - 1], [1.17, g + 4], [0.90, g + 5]], 12, T, 2); S.torna("kesme", c, [[0.90, g + 5], [0.82, g + 11.6]], 16, T, 2); S.kademe("mermer", c, [[0.82, g + 11.5], [1.01, g + 11.9], [1.01, g + 12], [1.29, g + 12.4], [1.29, g + 13.3], [1.21, g + 13.3], [1.21, g + 12.45], [0.55, g + 12.45]], 20, T); S.torna("kesme", c, [[0.66, g + 12.4], [0.64, g + 14.9]], 16, T, 2); S.kademe("mermer", c, [[0.64, g + 14.8], [0.78, g + 14.95], [0.78, g + 15.1]], 16, T); S.kubbe(c, g + 15.1, 0.74, 1.0, 20); S.alem(c, g + 16.05, 0.5); (S.serefe ||= []).push([...c, g + 13.6]); }
      // Kabir avlusu: pencereli, harpuştalı taş duvar ve caminin yanındaki kapı
      const duv = (a, b, L) => cepheYap(S, "yuTas", a, b, g, 3.05, L, { cam: false, kalin: 0.42 });
      this.avlu(S, g, duv, P, W, U, dz, kum, yes, dk);
    },
    avlu(S, g, duv, P, W, U, dz, kum, yes, dk) {
      const pen = (b) => [5.6, 9.4, 13.2, 17, 20.8].map((x) => ({ x: b ? U - x : x, w: 1.15, y: 0.95, h: 1.5, ...dz }));
      // Dış yüz sağda kalacak yönde dolaş
      const d1 = [P(0, W), P(U, W), P(U, -W), P(0, -W)], yon = alan([...d1]) > 0; const K = yon ? d1 : d1.slice().reverse();
      for (let i = 0; i < 4; i++) { const a = K[i], b = K[(i + 1) % 4], L = uz(a, b), m = orta([a, b]), on = Math.hypot(m[0] - P(U / 2, W)[0], m[1] - P(U / 2, W)[1]) < 0.1, cami = Math.hypot(m[0] - P(0, 0)[0], m[1] - P(0, 0)[1]) < 0.1; if (cami) continue; const ters = Math.hypot(a[0] - P(0, W)[0], a[1] - P(0, W)[1]) > 1 && on; duv(a, b, L > 20 ? [...pen(ters), ...(on ? [{ x: ters ? U - 1.5 : 1.5, w: 1.35, y: 0.05, h: 2.45, t: "duz", c: "#d9c79f", cm: "mermer", cg: 0.2, iz: "yok" }] : [])] : []); S.kutu("kesme", m, [(b[0] - a[0]) / L, (b[1] - a[1]) / L], g + 3.05, L + 0.3, 0.66, 0.13, renk("#a59c8c")); }
      const n = [0.873, 0.488]; S.levha("HZ. YÛŞA (A.S.) KABRİ", P(3.55, W + 0.04), n, g + 1.55, 1.35, 0.7, "#f1efe9", "#16110c");
      // Kabir yatağı, parmaklık, direkler ve ağaç
      yusaKabir(S, g, P);
      bahce(S, "kesme", [P(-24, W + 8), P(-6, W + 8), P(12, W + 8), P(32, W + 8)], 0.25, { par: 1.05, r: kum }); for (const a of [-12, 4, 18]) feneri(S, P(a, W + 7)); S.lambaNok.push([...P(5.2, 2.6), g + 2.6]);
    }
  }, "hz-yusa");
}

/* ================= 7. KIRKLAR SULTAN ================= */
export function kirklar(S) {
  const p = ccw([[-17.5, 1.3], [-7.4, 6.1], [-1.1, -6.8], [-11.3, -11.7]]), u = [0.439, -0.898], n = [0.898, 0.439], on = [[-6.4, 6.5], [0.7, 9], [1.5, -5.2], [-0.2, -6.1]];
  const P0 = (x, y) => [-9.325 - n[0] * (x - 2.8) + u[0] * (y + 0.6), -2.775 - n[1] * (x - 2.8) + u[1] * (y + 0.6)]; let ic = null;
  return {
    T: P0, icMerkez: P0(2.8, 0.4), icMalzeme: () => ({ ...krMalzeme(), ...kapiMalzeme() }), get icKat() { return ic?.kat; }, serbest: (x, y) => ic?.serbest(x, y), icCanli: (K, s) => kirklarCanli(S, () => ic)(K, s),
    ziyaret() { const V = (x, y, h) => [...P0(x, y), S.h(-4, 0) + 0.15 + h], D = (a, b, h) => [a, b, S.h(a, b) + h]; return [
      { yol: [D(6.6, 3.4, 2.4), D(4.3, 2.4, 1.75)], bak: V(-2.8, 0.6, 1.9), ad: "Kırklar Sultan Türbesi", yazi: "Dereseki’deki bu mescid-türbe 1989’da köylülerin desteğiyle yenilendi. İki yanı genişletildi, içine mihrap eklendi." },
      { yol: [V(-1.9, 1.08, 1.6), V(-2.05, 2.3, 1.55)], bak: V(3.4, -0.9, 1.25), ad: "Uzun sanduka", yazi: "Kaynaklar sandukanın yaklaşık dokuz metre olduğunu yazar. Kırklar Sultan’ın asıl adı ve vefat tarihi bilinmez." },
      { yol: [V(1.2, 1.0, 1.65), V(3.4, 1.0, 1.65)], bak: V(5.4, -2.7, 2.5), ad: "Âyetü’l-Kürsî kuşağı", yazi: "Kiriş boyunca Bakara sûresinin 255. âyeti yazılıdır. Sandukanın örtüsünde Besmele ile Fetih sûresinin ilk âyeti altın iplikle işlenmiştir." },
      { yol: [V(5.9, 1.0, 1.65), V(7.3, 1.2, 1.65)], bak: V(3.6, -0.2, 0.85), ad: "Kabrin bulunuşu", yazi: "Rivayete göre kırk müridiyle İstanbul’un fethine katılmak için gelmiş, Beykoz’da şehit düşmüştür. Unutulan kabrini Kanûnî devrinde Şeyh Kemal Efendi’nin bulduğu anlatılır." }
    ]; },
    merkez: [-5.5, -1], yari: 8.6, on: n, duz: [16, 34], sil: (b) => b.d < 12, tepe: 7, dolu: [p], alan: [["kaldirimZ", ccw([[-8, 8.5], [3.5, 11], [4.5, -6.5], [-1, -9]])]], agac: [["cinar", 1, 16, 0.8], ["cinar", -13, 12, 0.9], ["cinar", -1, -15.5, 0.85], ["servi", -19, -4, 0.8]], vakit: "sabah", yayDar: [-10, 10], bakis: { u: [0.93, 0.36], e: 0.17, d: 24 }, yuru: [7.6, 3.6, -4.4, -0.4],
    yap() {
      const g = S.h(-4, 0) + 0.15, kh = "#5d3320", W = { w: 1.55, y: 0.85, h: 1.5, t: "duz", c: kh, cg: 0.08, iz: "lokma", ir: "#1c1c1c", ara: 0.24 }; temel(S, "moloz", p, g);
      // Doğal taş kaplama, üstte yeşil camlı basık kemerler, kahverengi doğrama
      govdeAcik(S, "moloz", p, g, 4.3, (i, L, a, b) => { const m = orta([a, b]), yuz = (m[0] + 9.4) * n[0] + (m[1] + 2.8) * n[1] > 4; const k = Math.round(L / 3.5), bas = (m[0] + 9.4) * n[0] + (m[1] + 2.8) * n[1] < -4; return (bas ? [3.45, 7, 10.9].map((x) => ({ ...W, x })) : dizi(L, k, W, 0.5)).flatMap((q, j) => { const kp = yuz && j === 1; return [kp ? { ...q, w: 1.5, y: 0.03, h: 2.35, iz: "acik", kanat: 0, kr: "#5d3320", kr2: "#74452b" } : q, { x: q.x, w: 1.75, y: 2.75, h: 0.95, t: "yuvarlak", c: kh, cg: 0.08, iz: "yok" }]; }); }, { uv: 0.4, camAd: "yesilCam" });
      S.silme("duz", p, g + 4.15, 0.22, 0.25, renk("#efe9dc")); S.kirma({ m: orta(p), u, L: 14.4, W: 11.3 }, g + 4.5, { tasma: 0.6, baca: false }); ic = kirklarIci(S, g, P0); ic.kat = g;
      // Yeşil çelik makaslı, oluklu sac sundurma
      const [a, b, c, d] = on, y0 = g + 3, y1 = g + 4; S.b("metal").dort([...c, y0], [...b, y0], [...a, y1], [...d, y1], [0, 0, 5, 0, 5, 2, 0, 2], renk("#c9c65f")); S.b("metal").dort([...d, y1 - 0.05], [...a, y1 - 0.05], [...b, y0 - 0.05], [...c, y0 - 0.05], [0, 0, 5, 0, 5, 2, 0, 2], renk("#d6d27a")); const cel = renk("#2fa294");
      for (let i = 0; i <= 4; i++) { const t = i / 4, q = [c[0] + (b[0] - c[0]) * t, c[1] + (b[1] - c[1]) * t], w = [d[0] + (a[0] - d[0]) * t, d[1] + (a[1] - d[1]) * t], L = uz(q, w), k = [(w[0] - q[0]) / L, (w[1] - q[1]) / L]; S.kutu("duz", q, k, S.h(...q) - 0.3, 0.13, 0.13, y0 - S.h(...q) + 0.25, cel, 1); S.kutu("duz", orta([q, w]), k, y0 - 0.32, L, 0.09, 0.09, cel, 1); for (let e = 1; e < 5; e++) S.kutu("duz", [q[0] + k[0] * L * (e / 5), q[1] + k[1] * L * (e / 5)], k, y0 - 0.3, 0.06, 0.06, 0.25 + e * 0.18, cel, 1); }
      S.kutu("duz", orta([b, c]), [0.056, -0.998], y0 - 0.12, uz(b, c), 0.1, 0.14, cel, 1); S.levha("KIRKLAR SULTAN HZ.", [-4.24, -0.25], n, g + 1.7, 1.25, 0.75, "#15161a", "#e9e9e6"); bahce(S, "moloz", [[4.8, 11.4], [5.8, 2], [5.6, -7]], 0.7, { par: 0.9, harpusta: "kesme" }); S.lambaNok.push([-0.6, 1.4, g + 2.6]);
    }
  };
}

/* ================= 8. MUHAMMED ZİYÂD EFENDİ ================= */
export function ziyad(S) {
  const hz = ccw([[8.2, 10.4], [19, 15.6], [14.6, 27.4], [1.4, 24], [2.6, 20.2]]);
  return cevre30(S, {
    merkez: [10.2, 18.4], yari: 6.2, on: [0.45, -0.89], duz: [16, 34], sil: (b) => b.ad === "Bayezid-i Cedid Cami" || (b.d < 15 && b.A > 400), tepe: 8, dolu: [], alan: [["mezarlik", hz], ["kaldirimZ", ccw([[6.6, 9.6], [9.6, 10.8], [5.6, 19], [2.6, 19.4]])]], hepsi: true,
    agac: [["servi", 17, 16.4, 0.95], ["servi", 14.8, 25.4, 1.1], ["cinar", 4.8, 23.6, 0.95], ["servi", 2.8, 22, 0.9], ["cinar", 19.4, 21, 0.8], ["cinar", -28.5, 16.8, 0.9]], vakit: "ogle", icMalzeme: zyMalzeme, yayDar: [-10, 10], bakis: { u: [0.72, -0.69], e: 0.17, d: 24 }, hedefKay: [-6.5, -6.5], yuru: [17.6, -1.6, 0, 11], insanOto: 0,
    insan: () => [[13.35, 11, "dua", "amca"], [14.5, 11.55, "bagli", "genc"], [7.1, 14.2, "dua", "hanim"], [7.75, 14.35, "dua", "kiz"], [6.3, 16, "dua", "carsafli"]].map(([x, y, d, k]) => [x, y, S.h(x, y), [10.2, 18.4], d, k]),
    // Genel ziyaretin durakları, göz yüksekliğinde; yazılar kayıttan
    ziyaret() { const D = (a, b, h = 1.65) => [a, b, S.h(a, b) + h], t = S.t || {}; return [
      { yol: [D(24.6, 4.6), D(22.6, 2.4)], bak: D(6, 8, 3.2), ad: t.ad || "Muhammed Ziyâd Efendi", yazi: t.ozet || "" },
      { yol: [D(17.65, -1.55)], bak: D(7.6, 9.6, 2.6), ad: "Tekkenin önünde", yazi: t.turbe?.[0] || t.adres || "" },
      { yol: [D(14.05, 0.95), D(12.7, 9.6)], bak: D(10.2, 18.4, 0.7), ad: "Huzurda", yazi: t.hayat?.[0] || t.ozet || "" }
    ]; },
    yap() {
      const b = this.bina.p, g = S.h(-4, 3) + 0.1; ziyadTekke(S, b, g); S.sacak(b, g + 6.32, 0.62, 2.6);
      // Bahçe duvarı, demir kapı, hazire ve üstü açık kabir
      bahce(S, "moloz", [[10.95, 11.5], [19.4, 14.9], [15.2, 28], [1, 24.6]], 1.25, { par: 1.2, harpusta: "kesme" });
      const c = [10.2, 18.4], u = [-0.45, 0.89], y = S.h(...c); lahit(S, c, u, y + 0.1, { L: 2.5, W: 1, H: 0.6, bas: 2.2 }); S.kutu("mermer", c, u, y - 0.4, 4.2, 2.9, 0.46); const k = kutuP(c, u, 4, 2.7); direkHat(S, [...k, k[0]], y + 0.05, 1.3, "#234a3b"); for (const q of k) S.kademe("mermer", q, [[0.15, y], [0.13, y + 1.6], [0.2, y + 1.66], [0.02, y + 1.95]], 12);
      for (const [x, z, e] of [[6.4, 20.4, 1], [13.8, 20.6, 1], [13.2, 15.6, 0], [9, 22.8, 1], [6.6, 16.8, 0], [15.4, 18.6, 0], [12, 23.6, 1]]) lahit(S, [x, z], u, S.h(x, z), { L: 1.8, W: 0.65, H: 0.32, bas: 1.3 + ((x * 3) % 4) * 0.15, kavuk: !!e });
      // Bayezid-i Cedid Camii: krem sıva, kiremit çatı, taş minare
      { const q = ccw([[-34.2, -5.5], [-42.8, 6.9], [-32.9, 13.8], [-24.3, 1.4]]), h = S.h(-33.5, 4) + 0.2; temel(S, "siva", q, h); govde(S, "siva", q, h, 5.6, (i, L) => dizi(L, Math.round(L / 3.2), { w: 1.1, y: 1.2, h: 1.9, t: "duz", c: "#ffffff", cg: 0.1, iz: "surme" }), { r: renk("#efe2ae") }); S.silme("duz", q, h + 5.4, 0.2, 0.5, renk("#6b4a35")); S.kirma({ m: orta(q), u: [-0.57, 0.822], L: 15.1, W: 12.1 }, h + 5.8, { tasma: 0.9, baca: false }); S.camiAci = 0.6; S.minare([-24.6, -1.6], h - 0.2, 19); }
      S.lambaNok.push([6.4, 13.6, g + 2.6]);
    }
  }, "muhammed-ziyad");
}
