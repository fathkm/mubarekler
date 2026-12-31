// SİTTE MELİK KÜMBETİ (Divriği, Sivas): 592/1196 tarihli sekizgen kesme taş kümbet, güneye bakan mukarnaslı portal.
// Dayanak: Commons fotoğrafları (Bertramz, CC BY-SA 3.0; Hüseyin Öcal, CC BY 3.0), harita sınırı, M. K. Şahin 2022 (History Studies 14/3), Courtauld "Crossing Frontiers".
// Ölçüler ön cephe fotoğrafından çözüldü. Fotoğraflarda görünmeyen beş arka yüz sade bırakıldı; iç oda da tahminle, yalnız kapı parmaklığından görünecek kadar kuruldu.
// Yüz takımı: u dışarıdan bakana göre sağa, h kaidenin üstünden yukarı, d dışa.
import { renk } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { yuz, sekilN } from "./bursa-ortak.js";
import { PI2, yon, duzM, donelM, tasDuvar, profil, ag } from "./uc-kumbetler-orgu.js";
import { gozler, kusakYol } from "./hudavend-hatun-oyma.js";
import { smMalzeme, SK, KS } from "./sitte-melik-doku.js";
import { dogaMalzeme } from "./halime-hatun-doga.js";
import { smCevre } from "./sitte-melik-cevre.js";
import { yasli } from "./bulut-c-yas.js";

// Tane, liken ve yağmur izi: fotoğraftaki yıpranmaya göre, ek doku belleği istemeden
const YAS = { smTas: { tane: 0.4, liken: 0.26, iz: 0.4, ton: [0.95, 0.87, 0.78], lk: [0.4, 0.34, 0.25] }, smSilme: { ton: [0.93, 0.85, 0.76], tane: 0.4, liken: 0.3, iz: 0.3, lk: [0.4, 0.34, 0.25] }, smOyma: { ton: [0.95, 0.87, 0.78], tane: 0.35, liken: 0.25, iz: 0.25, lk: [0.4, 0.34, 0.25] } };

const DR = Math.PI / 180, kar = (c, k) => c.map((v) => v * k), C = [0, 0], A0 = 212 * DR, AP = 3.7, T22 = Math.tan(22.5 * DR), SW = AP * T22, IC = 2.95, DN = -0.42, HS = 5.57, HT = 12.45, KP = 0.335;
const TAS = ["#dac498", "#d2b98a", "#dccaa4", "#cdb282", "#d6be98", "#c9ad7e", "#d4bc92"].map((c) => renk(c).map((v, i) => v * [0.86, 0.93, 1.2][i])), OZEL = ["#d3ae8f", "#c8bdaa", "#cfac70", "#c9a184", "#ddd6c6", "#b9a68a"].map((c) => renk(c)), KUL = ["#ded0b2", "#d8c8a6", "#e2d7bd", "#d2c09c", "#dccdab"].map((c) => renk(c).map((v, i) => v * [1.06, 1.12, 1.22][i])), KULO = ["#c4ab7f", "#b7a07a", "#cdb68c", "#b09a78"].map((c) => renk(c));
export function sitteMelik(S) {
  const g0 = S.ham(...C) + 0.12, G = g0 + 0.3, r = rasgele(1196), n0 = yon(A0), t0 = [-n0[1], n0[0]], P = (u, d) => [C[0] + t0[0] * u + n0[0] * d, C[1] + t0[1] * u + n0[1] * d], ud = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * t0[0] + Y * t0[1], X * n0[0] + Y * n0[1]]; }, w = (u, d, h) => [...P(u, d), G + h];
  const sekizgen = (u, d) => { let m = -9; for (let i = 0; i < 8; i++) { const a = i * 45 * DR; m = Math.max(m, u * Math.sin(a) + d * Math.cos(a)); } return m; };
  const serbest = (x, y) => { const [u, d] = ud(x, y); if (Math.abs(u) < 0.45 && d > 3.75 && d < 4.4) return true; if (sekizgen(u, d) < AP + 0.5) return false; return o.avlu ? o.avlu(u, d) : undefined; };
  const o = {
    merkez: C, yari: 4.3, on: n0, P, ud, w, G, g0, r, tepe: HT + 0.4, vakit: "ogle", serbest, agac: [["cinar", 13.5, -5, 0.6], ["cinar", 14, 1.5, 0.5], ["cam", 12.5, 7, 0.55], ["cinar", -14, -7, 0.55], ["cam", -13.5, 3, 0.5]].map(([k, a, b, s]) => [k, ...P(a, b), s]), get icKat() { return g0 + 0.04; }, duz: [18, 32], alan: [["tasZ", [[-10, 13.6], [9.5, 13.6], [9.5, -8.6], [-10, -8.6]].reverse().map((q) => P(...q))]], sil: (b) => { if (!b.h && Math.hypot(...b.m) < 170) b.kat = b.A < 120 ? 1 : 2; return Math.hypot(b.m[0] - C[0], b.m[1] - C[1]) < 6; }, /* fotoğraflarda çevredeki evler bir iki katlıdır */ bakis: { u: P(0.15, 1), e: 0.1, d: 17 }, yuru: [...P(1.5, 12.5), ...P(0, 5.2)], icMalzeme: () => yasli(({ ...dogaMalzeme(), ...smMalzeme() }), YAS),
    dolu: [Array.from({ length: 8 }, (_, i) => { const n = yon(A0 + (i + 0.5) * 45 * DR), q = (AP + 0.4) / Math.cos(22.5 * DR); return [C[0] + n[0] * q, C[1] + n[1] * q]; }).reverse()]
  };
  o.ziyaret = () => [
    { yol: [w(-6.5, 14.5, 2.0), w(-1, 13.4, 1.5)], bak: w(0, 0, 5.2), ad: "Sitte Melik Kümbeti", yazi: "Mengücekli beyi Seyfeddin Şahinşah için 1194-1196 arasında yapıldı; halk arasında Sitte Melik adıyla tanındı. Divriği'deki öteki Mengücek kümbetlerine örnek sayılır." },
    { yol: [w(0.8, 9.2, 1.5), w(0.1, 7.2, 1.4)], bak: w(0, 3.7, 2.3), ad: "Taç kapı", yazi: "Giriş güneydedir. Kapı nişinin üstü kat kat mukarnasla örülür; iki yanında yalın sütunceler, yukarıda on iki yapraklı iki gülçe vardır." },
    { yol: [w(0.9, 6.3, 1.5), w(0.55, 5.9, 1.8)], bak: w(0.1, 3.7, 3.2), ad: "Kitâbenin iki tarihi", yazi: "Kapıdaki yazılarda iki tarih geçer: 590 (1194) ve 592 (1196). Yaptıran, Süleyman oğlu Seyfeddin Şahinşah olarak anılır. Taş çok yıprandığı için yazılar burada bezeme olarak gösterildi." },
    { yol: [w(-2.2, 6.4, 1.6), w(-5.0, 4.4, 1.5), w(-6.4, 3.4, 1.5)], bak: w(-2.7, 2.6, 2.6), ad: "Yelpaze başlı niş", yazi: "Kapının solundaki yüzde ince uzun bir niş durur; tepesi yelpaze gibi açılır. En üstte külâhı dolanan yazı kuşağı, onun altında iki sıra mukarnas vardır." },
    { yol: [w(-6.8, -2.5, 1.7), w(-3, -7.2, 1.9), w(3.2, -7.2, 1.9), w(7, -2.0, 1.7)], bak: w(1.2, 0.4, 4.6), ad: "Sekiz yüzlü gövde", yazi: "Kümbet sarımtırak kesme taştan, tek katlı ve sekizgendir. Altında mezar odası yoktur. İçini kubbe, dışını sekiz yüzlü sivri bir külâh örter." },
    { yol: [w(7.2, 3.0, 1.5), w(5.9, 4.6, 1.6)], bak: w(2.7, 2.6, 2.9), ad: "Güneydoğu yüzü", yazi: "Bu yüzde iki geometrik bezeme şeridi yalın bir nişi çevreler. Yukarıda ustanın adını taşıyan yıpranmış bir yazı bulunur; adın nasıl okunacağı kesin değildir." },
    { yol: [w(2.4, 6.4, 1.6), w(0.05, 4.95, 1.45)], bak: w(0, 1.5, 1.3), ad: "Eşikte", yazi: "Kapı demir parmaklıkla kapalıdır. İçeride, üstü yuvarlak kubbeyle örtülü tek bir oda vardır. Kubbe dışarıdan görünmez, taş külâhın altında kalır." }
  ];
  o.insan = () => [[...P(-1.7, 6.2), g0 + 0.04, P(0, 3), "dua", "amca"], [...P(-5.6, 6.6), g0 + 0.04, P(-2, 2), "bagli", "genc"], [...P(5.6, 7.6), g0 + 0.04, P(0, 3), "dua", "hanim"]];
  o.yap = () => { kaide(); govde(); on(); sol(); sag(); ust(); kulah(); ic(); smCevre(S, o); S.lambaNok.push(w(1.6, 5.4, 2.2)); };

  const Y = (a) => S.b(a), ts = (z = r, k = 1) => kar(z() < 0.085 ? OZEL[(z() * OZEL.length) | 0] : TAS[(z() * TAS.length) | 0], (0.92 + z() * 0.14) * k), yuzM = (i, A = AP) => { const M = duzM(C, A0 + i * 45 * DR, A, G); return (u, h, d = 0) => M(u * (1 + d / A), h, d); };
  const q4 = (ad, M, u0, u1, h0, h1, d, c, uv) => Y(ad).dort(M(u0, h0, d), M(u1, h0, d), M(u1, h1, d), M(u0, h1, d), uv || [u0 / 4, h0 / 4, u1 / 4, h0 / 4, u1 / 4, h1 / 4, u0 / 4, h1 / 4], c), oy = (M, yol, en, d, k, c, s) => kusakYol(Y("smOyma"), M, yol, en, d, SK[k], KS, c, { s0: s || 0 });
  // Aşağı taşlar yıpranmış ve koyuca
  const HK = [0, 0.33, 0.66, 0.98, 1.3, 1.6, 1.9, 2.2, 2.5, 2.8, 3.1, 3.39, 3.64, 3.91, 4.19, 4.46, 4.74, 5.02, 5.3], leke = (c, u, h) => kar(c, h < 0.35 ? 0.94 : h < 1.4 ? 0.9 + 0.08 * Math.sin(u * 5 + h * 7) : 1);
  function duvar(i, delik = []) { tasDuvar(Y("smTas"), yuzM(i), HK, () => [-SW, SW], { r, en: [0.32, 0.72], g: 0.003, gu: 0.003, dd: 0.01, delik, kal: (j) => (j < 4 ? -0.016 + r() * 0.026 : (r() - 0.5) * 0.008), renk: (j, z, u, h) => leke(ts(z), u, h) }); }
  function halka(ad, q0, h0, q1, h1, c, n = 1) { for (let i = 0; i < 8; i++) for (let k = 0; k < n; k++) { const M0 = duzM(C, A0 + i * 45 * DR, q0, G), M1 = duzM(C, A0 + i * 45 * DR, q1, G), a = -1 + (2 * k) / n, b = -1 + (2 * (k + 1)) / n, e = 0.004, s0 = q0 * T22, s1 = q1 * T22, z = typeof c === "function" ? c() : c, dv = q0 === q1 ? Math.abs(h1 - h0) : Math.abs(q1 - q0); Y(ad).dort(M0(a * s0 + e, h0), M0(b * s0 - e, h0), M1(b * s1 - e, h1), M1(a * s1 + e, h1), [(a * s0) / 4, 0, (b * s0) / 4, 0, (b * s1) / 4, dv / 4, (a * s1) / 4, dv / 4], z); } }
  function kaide() { const c = () => kar(KUL[(r() * 5) | 0], 0.94 + r() * 0.1); halka("smTas", AP + 1.05, -0.5, AP + 1.05, -0.17, c, 4); halka("smTas", AP + 1.05, -0.17, AP + 0.3, -0.16, c, 4); halka("smTas", AP + 0.3, -0.18, AP + 0.27, -0.02, c, 5); halka("smTas", AP + 0.27, -0.02, AP + 0.24, 0, c, 5); halka("smTas", AP + 0.24, 0, AP - 0.05, 0.005, c, 5); halka("smTas", AP + 1.03, -0.18, AP - 0.05, -0.18, kar(KUL[1], 0.5)); }
  function govde() { for (let i = 0; i < 8; i++) if (i === 0) duvar(0, [{ u0: -0.6, u1: 0.6, alt: 0.15, ust: () => 2.98 }]); else if (i === 1) duvar(1, [{ u0: -0.1 - 0.19, u1: -0.1 + 0.19, alt: 0.92, ust: (u) => 3.2 + Math.sqrt(Math.max(0, 0.19 ** 2 - (u + 0.1) ** 2)) }, { u0: -0.15, u1: -0.06, alt: 3.92, ust: () => 4.18 }]); else duvar(i); }

  /* ================= Taç kapı ================= */
  function on() {
    const M = yuzM(0), sl = Y("smSilme"), c = () => ts(r, 1), ad = (h) => kar(TAS[(Math.abs(Math.floor(h * 3.1)) * 5) % 7], 0.94 + 0.1 * Math.abs(Math.sin(h * 11)));
    // Basamaklı mukarnas ağzı: yüzeyden kesilen levha
    const dilim = (q0, h0, q1, h1) => Array.from({ length: 7 }, (_, i) => { const t = (i / 6) * Math.PI / 2; return [q1 + (q0 - q1) * Math.cos(t), h0 + (h1 - h0) * Math.sin(t)]; }), yar = [[0.58, 1.9], ...dilim(0.575, 1.97, 0.455, 2.21), ...dilim(0.445, 2.23, 0.36, 2.43), ...dilim(0.35, 2.46, 0.165, 2.7), [0.16, 2.72], [0.155, 2.84], [0.12, 2.9], [0.06, 2.945], [0, 2.965]], F = yuz(S, M(-SW, 0).slice(0, 2), M(SW, 0).slice(0, 2), G);
    F.sek("smTas", sekilN([[-0.6, 1.9], ...yar.map(([a, b]) => [-a, b]), ...yar.slice(0, -1).reverse(), [0.6, 1.9], [0.6, 2.98], [-0.6, 2.98]]), -0.14, 0.14, TAS[2]);
    // Hafifletme kemerinin derzleri
    for (const q of [0.53, 0.69]) { const L = Array.from({ length: 25 }, (_, k) => { const a = (0.06 + (k / 24) * 0.88) * Math.PI; return [q * Math.cos(a), 2.3 + q * 1.04 * Math.sin(a)]; }); profil(sl, M, L, [[-0.003, 0.0045], [0.003, 0.0045]], kar(TAS[3], 0.45)); }
    for (const a of [28, 62, 118, 152]) { const k = [Math.cos(a * DR), Math.sin(a * DR)]; profil(sl, M, [[0.53 * k[0], 2.3 + 0.55 * k[1]], [0.69 * k[0], 2.3 + 0.72 * k[1]]], [[-0.002, 0.0045], [0.002, 0.0045]], kar(TAS[3], 0.55)); }
    // Nişin yan ve arka duvarı
    for (const e of [-1, 1]) for (let k = 0; k < 6; k++) { const h0 = 0.15 + k * 0.3, h1 = h0 + (k < 5 ? 0.298 : 0.43); sl.dort(M(e * 0.58, h0, 0.0), M(e * 0.58, h0, DN), M(e * 0.58, h1, DN), M(e * 0.58, h1, 0.0), [0, h0 / 4, 0.11, h0 / 4, 0.11, h1 / 4, 0, h1 / 4], c()); q4("smTas", M, e < 0 ? -0.61 : 0.575, e < 0 ? -0.575 : 0.61, h0, h1, 0.0, c()); }
    q4("smSilme", M, -0.58, 0.58, 1.6, 2.06, DN, TAS[0]); for (const e of [-1, 1]) { q4("smSilme", M, e < 0 ? -0.58 : KP, e < 0 ? -KP : 0.58, 0.15, 1.6, DN, TAS[3]); oy(M, [[e * (KP + 0.03), 0.42], [e * (KP + 0.03), 1.6]], -e * 0.2, DN + 0.012, "yildiz", (u, h) => kar(ad(h), h < 0.8 ? 0.82 : 0.95)); }
    oy(M, [[-0.565, 1.62], [0.565, 1.62]], 0.27, DN + 0.012, "yildiz", TAS[1]); q4("smSilme", M, -KP, KP, 0.15, 0.33, DN, kar(TAS[1], 0.9));
    // Eşik ve basamak
    sl.dort(M(-KP, 0.33, DN), M(KP, 0.33, DN), M(KP, 0.33, -0.76), M(-KP, 0.33, -0.76), [0, 0, 0.17, 0, 0.17, 0.1, 0, 0.1], TAS[5]); S.kutu("smTas", P(0, AP + 0.02), t0, G - 0.03, 1.2, 0.86, 0.18, kar(KUL[1], 0.93)); S.kutu("smTas", P(0, AP - 0.2), t0, G + 0.1, 1.158, 0.46, 0.05, kar(KUL[3], 0.92));
    // Söve derinliği
    for (const e of [-1, 1]) sl.dort(M(e * KP, 0.33, DN), M(e * KP, 0.33, -0.76), M(e * KP, 1.6, -0.76), M(e * KP, 1.6, DN), [0, 0, 0.09, 0, 0.09, 0.32, 0, 0.32], kar(TAS[3], 0.85)); sl.dort(M(-KP, 1.6, DN), M(KP, 1.6, DN), M(KP, 1.6, -0.76), M(-KP, 1.6, -0.76), [0, 0, 0.17, 0, 0.17, 0.1, 0, 0.1], kar(TAS[3], 0.6));
    // Mukarnas katları
    const K = [[0.565, 2.05, 2.28, DN, -0.33, 5, 0], [0.47, 2.28, 2.49, -0.33, -0.22, 4, 1.5], [0.375, 2.49, 2.73, -0.22, -0.1, 3, 1.5], [0.17, 2.73, 2.97, -0.1, -0.015, 1, 1.5]];
    K.forEach(([q, a, b, d0, d1, n, dl], j) => { gozler(ag, sl, M, -q, q, (2 * q) / n, a, b, d0, d1, () => ts(r, 0.96), { ek: 0.05, w: 0.92, n: 20, m: 12, dilim: dl }); const u = [q / 4, 0]; for (const e of [-1, 1]) sl.dort(M(e * q, a, d0 - 0.02), M(e * q, a, 0), M(e * q, b, 0), M(e * q, b, d1 - 0.02), [...u, 0, 0, 0, 0.05, q / 4, 0.05], kar(TAS[3], 0.8)); const q1 = K[j + 1]?.[0] ?? 0; for (const e of [-1, 1]) sl.dort(M(e * q1, b, 0), M(e * q, b, 0), M(e * q, b, d1 - 0.03), M(e * q1, b, d1 - 0.03), [0, 0, 0.05, 0, 0.05, 0.05, 0, 0.05], kar(TAS[3], 0.6)); });
    // Sütunceler
    for (const e of [-1, 1]) { const p = M(e * 0.695, 0, 0.005).slice(0, 2); S.torna("smSilme", p, [[0.09, G + 0.4], [0.092, G + 0.46], [0.072, G + 0.5], [0.074, G + 1.2], [0.073, G + 1.8], [0.082, G + 1.82], [0.08, G + 1.85], [0.074, G + 1.87], [0.1, G + 1.95], [0.1, G + 1.98], [0.02, G + 1.99]], 18, TAS[2]); if (e > 0) q4("smKara", M, 0.782, 0.796, 1.05, 1.6, 0.0065, [1, 1, 1]); }
    // Gülçeler
    for (const e of [-1, 1]) ag(sl, (i, j) => { const a = (i / 48) * PI2, q = Math.max(0.03, j / 7) * 0.105 * (1 - 0.1 * (j / 7) * (1 - Math.abs(Math.cos(a * 6)))), k = j / 7; return M(e * 0.68 + q * Math.cos(a), 2.97 + q * Math.sin(a), j === 7 ? 0 : 0.012 + 0.028 * Math.abs(Math.cos(a * 6)) ** 0.6 * Math.sin(Math.PI * Math.min(1, k * 1.05)) + (k < 0.2 ? 0.022 : 0)); }, 48, 7, (i, j) => kar(TAS[2], 0.62 + 0.45 * Math.abs(Math.cos((i / 48) * PI2 * 6)))); 
    // Bezeme kuşakları
    oy(M, [[-1.087, 0.45], [-1.087, 3.905], [1.087, 3.905], [1.087, 0.45]], -0.252, 0.012, "sekiz", (u, h) => ad(h)); oy(M, [[-0.835, 3.395], [0.835, 3.395]], 0.25, 0.01, "yazi", TAS[6]); oy(M, [[-1.12, 3.925], [1.12, 3.925]], 0.255, 0.01, "yazi", kar(TAS[5], 0.96)); oy(M, [[-0.21, 3.14], [0.21, 3.14]], 0.21, 0.01, "yazi", TAS[4]);
    // Basamaklı silme: iki yanda ve üstte; dökülmüş yerler boş
    const kes = [[-0.036, 0, 0.7], [-0.036, 0.066, 0.85], [-0.015, 0.066, 1.06], [-0.011, 0.042, 0.45], [0.009, 0.042, 1.02], [0.013, 0.018, 0.45], [0.036, 0.018, 1], [0.036, 0, 0.45]], a = 1.2, b = 1.335, pr = 0.55;
    for (const [e, L] of [[-1, [0, 2, 3, 4, 5, 6]], [1, [0, 2, 3, 4, 5, 6]]]) for (const k of L) { const h = 0.42 + k * pr, z = ts(r, k < 2 ? 0.88 : 1), yol = [[a, h], [a, h + 0.29], [b, h + 0.29], [b, h + pr - 0.055], [a, h + pr - 0.055], ...(k === 0 || k === 6 ? [] : [[a, h + pr]])].map(([u, y]) => [e * u, y]); profil(sl, M, k === 0 ? yol.slice(1) : yol, e < 0 ? kes : kes.map(([x, d, t]) => [-x, d, t]), z); }
    for (let k = 0; k < 4; k++) { const u = -1.2 + k * 0.52, z = kar(OZEL[k % 2 ? 0 : 3], 1.06); profil(sl, M, [[u, 4.26], [u + 0.29, 4.26], [u + 0.29, 4.37], [u + 0.46, 4.37], [u + 0.46, 4.26], [u + 0.52, 4.26]], kes, z); }
    oy(M, [[-SW, 4.47], [-0.06, 4.47]], 0.25, 0.008, "ag", (u) => kar(TAS[u < -0.8 ? 1 : 4], 0.95));
    // Demir parmaklık
    for (let k = 0; k <= 12; k++) cubuk(S, "smDemir", M(-KP + 0.02 + k * 0.0525, 0.34, DN - 0.08), M(-KP + 0.02 + k * 0.0525, 1.6, DN - 0.08), 0.0085, undefined, 6); for (const h of [0.36, 0.98, 1.58]) q4("smDemir", M, -KP, KP, h - 0.016, h + 0.016, DN - 0.07, [1, 1, 1]);
  }

  /* ================= Soldaki yelpazeli niş ================= */
  function sol() {
    const M = yuzM(1), sl = Y("smSilme"), m = -0.1, q = 0.19, hy = 3.2, yol = (R, h0) => [[m + R, h0], ...Array.from({ length: 17 }, (_, k) => { const a = (k / 16) * Math.PI; return [m + R * Math.cos(a), hy + R * Math.sin(a)]; }), [m - R, h0]];
    const dn = 0.15; for (let k = 0; k < 8; k++) { const h0 = 0.92 + ((hy - 0.92) * k) / 8, h1 = 0.92 + ((hy - 0.92) * (k + 1)) / 8 - 0.004; ag(sl, (i, j) => { const a = (i / 10) * Math.PI; return M(m - q * Math.cos(a), j ? h1 : h0, -dn * Math.sin(a) ** 0.8); }, 10, 1, kar(ts(r, 1), 0.98)); }
    ag(sl, (i, j) => { const a = (i / 36) * Math.PI, k = Math.max(0.03, j / 7); return M(m - q * k * Math.cos(a), hy + q * k * Math.sin(a), -dn * (1 - k ** 2) ** 0.5 + 0.012 * Math.abs(Math.cos(a * 4.5)) * Math.sin(Math.PI * k) * 1.4); }, 36, 7, (i) => kar(TAS[1], 0.6 + 0.5 * Math.abs(Math.cos((i / 36) * Math.PI * 4.5)))); sl.dort(M(m - q, 0.92, 0), M(m + q, 0.92, 0), M(m + q, 0.92, -dn), M(m - q, 0.92, -dn), [0, 0, 0.1, 0, 0.1, 0.04, 0, 0.04], TAS[2]);
    const boru = (e, d) => Array.from({ length: 7 }, (_, k) => { const a = (k / 6) * Math.PI; return [e * Math.cos(a), d * Math.sin(a), 0.8 + 0.25 * Math.sin(a)]; }); profil(sl, M, yol(0.225, 0.62), boru(0.028, 0.045), TAS[2]); profil(sl, M, yol(0.28, 0.62), boru(0.022, 0.03), TAS[1]); profil(sl, M, yol(0.42, 0.5), boru(0.045, 0.045), TAS[0]);
    // Mazgal ve yıpranmış saçağı
    q4("smKara", M, -0.16, -0.05, 3.9, 4.2, -0.2, [1, 1, 1]); for (const u of [-0.15, -0.06]) sl.dort(M(u, 3.92, 0), M(u, 3.92, -0.2), M(u, 4.18, -0.2), M(u, 4.18, 0), [0, 0, 0.05, 0, 0.05, 0.07, 0, 0.07], kar(TAS[3], 0.7)); ag(sl, (i, j) => { const u = -0.38 + (i / 8) * 0.42; return M(u, 4.19 + (i / 8) * 0.16 + j * 0.05, [0.0, 0.1, 0.07, 0][j] * (0.8 + 0.3 * Math.sin(i * 2.1))); }, 8, 3, OZEL[2]);
    // Pas rengi taşlar
    for (const [u0, u1, h0, h1, c] of [[-1.5, -0.86, 1.92, 2.18, 3], [-1.02, -0.62, 1.32, 1.58, 0], [0.58, 0.88, 1.92, 2.18, 3], [-1.1, -0.7, 2.52, 2.78, 2]]) q4("smTas", M, u0, u1, h0, h1, 0.0065, OZEL[c]);
    oy(M, [[-SW, 4.47], [SW, 4.47]], 0.25, 0.01, "ag", (u) => kar(u > -0.4 && u < 0.2 ? OZEL[2] : TAS[5], 0.94));
  }
  /* ================= Sağdaki bezeme şeritleri ================= */
  function sag() {
    const M = yuzM(7), sl = Y("smSilme"), c = (u, h) => kar(TAS[(Math.floor(h * 2.9) * 3 + (u > 0.1 ? 2 : 0)) % 7], 0.92); for (const u of [-0.4, 0.31]) oy(M, [[u + 0.36, 0.4], [u + 0.36, 3.6]], 0.36, 0.012, "ag", c);
    for (let k = 0; k < 9; k++) { const h0 = 0.4 + k * 0.356, h1 = h0 + 0.352; ag(sl, (i, j) => M(-0.03 + (i / 8) * 0.33, j ? h1 : h0, 0.014 - 0.045 * Math.sin((i / 8) * Math.PI) * 0 + 0.03 * Math.sin((i / 8) * Math.PI)), 8, 1, kar(k % 3 === 1 ? OZEL[0] : TAS[(k * 2) % 7], 1)); }
    oy(M, [[-0.5, 3.62], [0.8, 3.62]], 0.36, 0.011, "ag", kar(TAS[4], 0.94)); oy(M, [[-0.9, 4.0], [0.95, 4.0]], 0.36, 0.011, "ag", kar(TAS[1], 0.92)); oy(M, [[-0.94, 4.47], [0.02, 4.47]], 0.25, 0.01, "ag", TAS[5]); oy(M, [[0.55, 4.47], [0.95, 4.47]], 0.25, 0.01, "ag", TAS[3]); q4("smTas", M, 0.05, 0.3, 3.66, 3.95, 0.016, OZEL[2]); q4("smTas", M, 0.36, 0.55, 4.02, 4.34, 0.016, TAS[2]);
    ag(sl, (i, j) => { const a = -0.3 + (i / 24) * 2.1, k = Math.max(0.04, j / 5); return M(0.02 + 0.2 * k * Math.sin(a), 4.36 + 0.2 * k * Math.cos(a) - 0.05, 0.02 + 0.03 * Math.abs(Math.cos(i * 0.92)) * Math.sin(Math.PI * k)); }, 24, 5, (i) => kar(TAS[2], 0.55 + 0.5 * Math.abs(Math.cos(i * 0.92))));
  }

  /* ================= Mukarnas, yazı kuşağı, saçak ================= */
  function ust() {
    const eski = { 0: [-SW, -0.04, -0.75], 1: [-SW, SW, SW], 7: [-0.94, 0.0, -9] };
    for (let i = 0; i < 8; i++) {
      const M = yuzM(i), sl = Y("smSilme"), [a, b, y] = eski[i] || [9, 9, -9], c = () => ts(r, 0.96), duz = (u0, u1) => { const n = Math.max(1, Math.round((u1 - u0) / 0.6)); for (let k = 0; k < n; k++) { const s = u0 + ((u1 - u0) * k) / n, e = u0 + ((u1 - u0) * (k + 1)) / n; profil(sl, M, [[s, 4.74], [e, 4.74]], [[0, 0, 0.55], [0.005, 0.02, 0.8], [0.13, 0.095, 0.95], [0.25, 0.1, 1.04], [0.255, 0, 1]], ts(r, 1)); } };
      if (a < 9) { gozler(ag, sl, M, a, b, 0.112, 4.74, 4.875, 0.005, 0.055, c, { ek: 0.02, w: 0.9, n: 6, m: 5 }); gozler(ag, sl, M, a, b, 0.112, 4.875, 5.01, 0.05, 0.105, c, { ek: 0.035, w: 0.86, n: 6, m: 5, tepe: 0.9 }); sl.dort(M(a, 5.01, 0.105), M(b, 5.01, 0.105), M(b, 5.012, 0), M(a, 5.012, 0), [0, 0, 0.5, 0, 0.5, 0.03, 0, 0.03], TAS[4]); if (a > -SW) duz(-SW, a); if (b < SW) duz(b, SW); if (y > -9) oy(M, [[-SW, 5.03], [y, 5.03]], 0.26, 0.012, "yazi", kar(OZEL[5], 1.1)); } else duz(-SW, SW);
      const s = 3; for (let k = 0; k < s; k++) { const u0 = -SW + (2 * SW * k) / s, u1 = u0 + (2 * SW) / s; profil(sl, M, [[u0, 5.3], [u1, 5.3]], [[0, 0, 0.6], [0.01, 0.03, 0.95], [0.07, 0.035, 1], [0.09, 0.06, 0.62], [0.16, 0.08, 0.6], [0.2, 0.125, 0.5], [0.235, 0.135, 0.8], [HS - 5.3, 0.14, 0.85]], kar(ts(r, 0.9), 0.92)); }
    }
  }
  function kulah() {
    const q = AP + 0.145, L = Math.hypot(q, HT - HS), cs = q / L, sn = (HT - HS) / L, N = 21, H = Array.from({ length: N + 1 }, (_, k) => (L * 0.988 * k) / N);
    for (let i = 0; i < 8; i++) { const n = yon(A0 + i * 45 * DR), t = [-n[1], n[0]], M = (u, s, d = 0) => { const e = q - s * cs + d * sn, k = e > 0.02 ? e / Math.max(0.02, q - s * cs) : 1; return [C[0] + n[0] * e + t[0] * u * k, C[1] + n[1] * e + t[1] * u * k, G + HS + s * sn + d * cs]; }; tasDuvar(Y("smTas"), M, H, (s) => { const a = (q - s * cs) * T22; return [-a, a]; }, { r, en: [0.3, 0.75], g: 0.002, gu: 0.002, dd: 0.006, renk: (j, z) => kar(z() < 0.2 ? KULO[(z() * 4) | 0] : KUL[(z() * 5) | 0], 0.94 + z() * 0.1) }); }
    S.torna("smTas", C, [[0.055, G + HT - 0.14], [0.06, G + HT - 0.02], [0.05, G + HT + 0.02], [0.11, G + HT + 0.07], [0.125, G + HT + 0.13], [0.09, G + HT + 0.19], [0.01, G + HT + 0.21]], 16, OZEL[5]);
  }
  /* ================= Parmaklıktan görünen oda ================= */
  function ic() {
    const y = Y("smIc"), ww = IC * T22; for (let i = 0; i < 8; i++) { const F = duzM(C, A0 + i * 45 * DR, IC, G), M = (u, h, d = 0) => F(-u, h, -d); tasDuvar(y, M, [0.33, 0.8, 1.25, 1.6, 2.1, 2.6, 3.1, 3.6, 4.1], () => [-ww, ww], { r, en: [0.4, 0.8], g: 0.003, delik: i ? [] : [{ u0: -KP, u1: KP, alt: 0.33, ust: () => 1.6 }], renk: (j, z) => kar(TAS[(z() * 7) | 0], 0.32 + z() * 0.05) }); }
    const R = IC / Math.cos(22.5 * DR), D = donelM(C, Array.from({ length: 9 }, (_, k) => { const a = (k / 8) * 1.56; return [R * Math.cos(a), 4.1 + 1.9 * Math.sin(a)]; }), G); ag(y, (i, j) => D((i / 32) * PI2, (D.boy * j) / 8, 0), 32, 8, kar(TAS[1], 0.35)); y.duz(Array.from({ length: 8 }, (_, i) => { const n = yon(A0 - (i + 0.5) * 45 * DR); return [C[0] + n[0] * R, C[1] + n[1] * R]; }), null, G + 0.33, kar(TAS[3], 0.4));
  }
  return o;
}
