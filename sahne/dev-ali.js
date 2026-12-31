// DEV ALİ KÜMBETİ (Develi, Kayseri): sade, sekizgen kesme taş gövde ve sekiz yüzlü taş külah; ağaçlı bir parkın içinde.
// Dayanak: Demircimehmed'in Commons'taki tek fotoğrafı ve haritadaki iz. Kamera sekizgen gövdeye göre çözüldü, taş sıralarının kotları fotoğraftan ölçüldü.
// Yön, soldaki minarenin haritadaki Kopçullu Camii'ne oturmasıyla bulundu. Tahminler: görünmeyen beş yüz, kapı yanındaki alçak duvarın arkası, parkın kalanı.
// Yerel eksen: orta (0, 0); b mazgal pencereli yüze, a bakanın sağına; h yukarı (0 = gövdenin dibi).
import { kar, PI, aralikAc } from "./cimcime-ortak.js";
import { eksen, sahneO, takimla, bosalt } from "./sahabe-ortak.js";
import { D4 } from "./vezir-ortak.js";
import { ayikla } from "./fatma-hanim-ortak.js";
import { isle } from "./foto.js";
import { doku } from "./dokular.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { bcMalzeme, iz, plakaT, yolBosalt, yaprakKume, kumbetYap } from "./bulut-c-ortak.js";
import { tasT } from "./ahi-emir-ahmed.js";
import { turler } from "./bulut-c-cevre.js";

const A = 4.06, HB = 5.98, HE = 6.14, UC = 11.02, AZ = 62;
const SR = [-0.25, 0.02, 0.39, 0.81, 1.23, 1.59, 1.87, 2.15, 2.44, 2.72, 2.94, 3.19, 3.6, 4.01, 4.43, 4.75, 5.03, 5.39, 5.72, HB];
const malzeme = (cep) => bcMalzeme("da", cep, 612, { mermer: {}, ek: (Y) => { const P = (c, uv, g, k, o = {}) => isle(Mt({ map: doku(Y(c), { tam: true }), roughness: 0.95, ...o }), "puruzlu", { uv, guc: g, kabart: k, doy: 0.02, dik: false }); return {
  daDuz: P(tasT(613, 0), [1.3, 1.3], 0.35, 0.8), daOyuk: P(tasT(614, 1), [1, 1], 0.6, 1.3), daKil: P(plakaT(615, [[172, 142, 130], [164, 134, 122], [180, 150, 138]], { m: 1.2, sira: 0.1, en: [0.19, 0.21], derz: "#7c665c", oyn: 0.09 }), [1.2, 1.2], 0.5, 1), daYap: Mt({ roughness: 0.9, side: 2 }), daMet: Mt({ roughness: 0.6 }) }; } });
const TS = T_(["#7f786f", "#79726a", "#857d73", "#7c756c", "#746d65", "#8a8277"]), KZ = T_(["#80756b", "#786d64", "#877b70"]), AC = T_(["#8f867f", "#988f89", "#877f79"]), KY = T_(["#6a615b", "#645b55"]), KU = T_(["#77716b", "#6f6963", "#807a73", "#67625d", "#888179"]), OT = T_(["#5f8a34", "#6f9a3f", "#527a2d", "#7fa648"]), IG = T_(["#3f5a35", "#4b683d", "#35502f"]);

export function devAli(S) {
  const X = eksen(S, [0, 0], AZ, [0, 0], 0.25), { P, ab, W: V, g } = X, cep = !!S.cep, lr = (a, b, t) => a + (b - a) * t, MN = [-7.6, -24.1];
  const o = sahneO(S, X, {
    yari: 5, tepe: 11, vakit: "sabah", icMalzeme: () => malzeme(cep), icKat: g, merkez: P(0, 0), hedefKay: [0, 0], bakisAyar: { u: 0.2, e: 0.02, d: 14.5, dik: { s: 0.2, e: 0.02, d: 20 } }, yayDar: [-8, 2], yama: { m: P(0, 4), y: 17 },
    yer: (x, y, h) => { const t = Math.max(0, Math.min(1, (Math.hypot(...ab(x, y)) - 20) / 8)); return lr(g - 0.2, h, t * t * (3 - 2 * t)); },
    serbest: (x, y) => (Math.hypot(...ab(x, y)) < 5 ? false : undefined), dolu: [Array.from({ length: 8 }, (_, k) => { const f = ((k + 0.5) * PI) / 4, q = A / Math.cos(PI / 8); return P(q * Math.sin(f), q * Math.cos(f)); }).reverse()],
    sil: (z) => { const m = z.m || [99, 99]; return Math.hypot(...m) < 20 || Math.hypot(m[0] + 14.5, m[1] + 27.5) < 5; }, alan: [], agac: [["cam", ...P(-14, -1.5), 1.25], ["cam", ...P(-18, 3), 1.05], ["cinar", ...P(-8.6, 2.5), 0.5], ["cinar", ...P(-16, 9), 0.62], ["cam", ...P(8.4, 2.6), 0.42], ["cinar", ...P(13, 0), 0.55], ["cinar", ...P(15, 10.5), 0.6], ["cam", ...P(-8.4, -6.4), 1.15, "karacam"], ["cam", ...P(-12, -9), 1.3, "karacam"], ["cinar", ...P(-10.6, -2.4), 0.95, "ihlamur"], ["cam", ...P(8.6, -4.6), 0.85, "karacam"], ["cinar", ...P(12, -6.6), 1.0, "ihlamur"], ["cinar", ...P(16, -3), 0.95, "ihlamur"], ["cam", ...P(1, -12), 1.0, "karacam"], ["cinar", ...P(6, -12), 1.05, "ihlamur"]], yuru: [...P(9, 13), ...P(1, 14)]
  });
  o.alttan = 1; o.insan = () => [];
  o.ziyaret = () => [
    { yol: [V(8.6, 16, 0.1), V(7.8, 13.8, 0.1)], bak: V(0, 0, 4.6), ad: "Dev Ali Kümbeti", yazi: "Sekizgen kesme taş gövde ve sekiz yüzlü taş külah; süsü yoktur. Kaynağa göre mimarisine bakılarak 12. yüzyıl sonu ile 13. yüzyıl arasına tarihlenir. Tek fotoğraf bu yanı gösterir, öteki yüzler sade bırakıldı." },
    { yol: [V(0.6, 10.4, 0.1), V(0.3, 9, 0.1)], bak: V(0, 4, 4), ad: "Mazgal pencere", yazi: "Yüzün ortasında dar bir pencere vardır. Kaynağa göre pencerenin yanında çok yıpranmış bir kitâbe bulunur ve üstünde \"şehit\" ile \"isfehsâlâr\" sözleri okunur. Kitâbe bu fotoğrafta seçilmediği için çizilmedi." },
    { yol: [V(7.6, 11.6, 0.1), V(7, 9.6, 0.1)], bak: V(2.9, 2.9, 3.4), ad: "Taş sıraları ve külah", yazi: "Gövdenin taşları altta uzun, üstte daha küçüktür. Külahın dibini açık renkli bir taş sırası dolanır. Köşenin dibindeki alçak duvarın yalnız ucu görünür. Kapı ve içerisi fotoğrafta görünmediği için çizilmedi." }
  ];
  takimla(S, "da", o, TS, renk("#857a70"), 612); const { r, T_: T } = o, { kutu } = T, K8 = kumbetYap(S, X, o, "da", { n: 8, A, harc: kar(renk("#a89f92"), 0.55), koyu: 1.3 }), { ton, dq, sira, F, SL, silme, kulah, delik } = K8;
  function yuzler() {
    for (let k = 0; k < 8; k++) {
      const M = F(k), bak = M(0, 3, 40), bos = k === 0 ? [[-0.13, 0.19, 3.6, 4.43]] : [], K = (u, h) => { const q = r(); if (h > 5) return q < 0.18 ? KY : q < 0.4 ? KZ : TS; if (k === 7 && h > 2.4) return q < 0.2 ? KY : TS; return q < 0.34 ? KZ : q < 0.5 ? AC : TS; };
      sira(M, bak, () => -SL, () => SL, SR, 0, { K, bos, en: [0.34, 0.85], pay: 0.88 }); if (k === 0) delik(M, -0.13, 0.19, 3.6, 4.43, -0.55, TS[2]);
      silme(k, [[0.016, HB - 0.045], [0.018, HB - 0.005], [0.07, HB + 0.01], [0.09, HB + 0.07], [0.09, HE], [0.02, HE]], [kar(TS[4], 0.7), kar(TS[4], 0.75), kar(AC[1], 1.1), AC[1], KZ[0]]); kulah(k, { HE, RE: A + 0.04, UC, N: 16, K: (u, h) => (h < HE + 0.3 ? AC : r() < 0.1 ? KY : KU), en: [0.4, 0.95], pay: 0.8, ser: 0.075, KS: AC, alt: 0.03 });
      const L = D4(-SL, SL, 0, HB); iz(T, "daIz", M, L, 0, HB, 0.006, { en: 3.4, kay: k * 1.7, c: [0.8, 0.75, 0.7] }); iz(T, "daIz", M, D4(-SL, SL, 3.4, HB), 3.2, HB, 0.008, { en: 2.4, kay: k * 2.9 + 1, c: [0.7, 0.6, 0.58] }); iz(T, "daNem", M, D4(-SL, SL, 0, 1), 0, 1, 0.007, { en: 4, kay: k });
    }
    S.torna("daDuz", P(0, 0), [[0.05, g + UC - 0.1], [0.03, g + UC + 0.02], [0.001, g + UC + 0.04]], 8, KU[2]);
    { const M = F(2); for (let j = 0; j < 3; j++) kutu("daOyuk", M, -0.1, j * 0.3 - 0.05, 0.42, 0.297, 0, 0.85, ton(TS[j])); kutu("daDuz", M, -0.1, 0.85, 0.48, 0.09, 0, 0.9, ton(AC[0])); }
  }
  // yol ile çim: kilit taşı yol sağdan gelip kümbetin önünde solda döner; çim kenarları yumuşatılmış çokgen
  const yumusat = (L, m = 5) => { const Q = [], n = L.length; for (let i = 0; i < n; i++) { const [p0, p1, p2, p3] = [-1, 0, 1, 2].map((j) => L[(i + j + n) % n]); for (let e = 0; e < m; e++) { const t = e / m; Q.push([0, 1].map((j) => 0.5 * (2 * p1[j] + (p2[j] - p0[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t * t + (3 * p1[j] - p0[j] - 3 * p2[j] + p3[j]) * t * t * t))); } } return Q; };
  const CIM = [[[-17, 5], [-11, 6.6], [-5, 8.8], [0, 11.8], [3.2, 14], [5.2, 15.8], [6.2, 17.6], [6.3, 20], [2, 20.6], [-8, 20.6], [-17, 20.4]], [[-13, 2.4], [-7.6, 3.2], [-4.6, 4.6], [-2, 5.9], [1, 5.9], [3.6, 4.9], [5.2, 4.2], [6.2, 6.6], [6.2, 9.6], [5.1, 11.8], [2.8, 10.5], [0, 9], [-5, 6.2]], [[13, 9.4], [17, 8], [17, 19], [13.6, 18.6], [12.8, 14]], [[-16, -12], [16, -12], [16, -7], [5, -7.2], [-5, -7.2], [-16, -7]]].map((L) => yumusat(L)), ic = (L, x, y) => { let t = false; for (let i = 0, j = L.length - 1; i < L.length; j = i++) if (L[i][1] > y !== L[j][1] > y && x < ((L[j][0] - L[i][0]) * (y - L[i][1])) / (L[j][1] - L[i][1]) + L[i][0]) t = !t; return t; };
  function park() {
    dq("daKil", [V(-18, -13, 0), V(18, -13, 0), V(18, 21, 0), V(-18, 21, 0)], [0.95, 0.94, 0.93], V(0, 0, 90), [[-18, -13], [18, -13], [18, 21], [-18, 21]]);
    for (const L of CIM) { S.b("daDuz").duz(L.map((q) => P(...q)), null, g + 0.05, renk("#5d7038")); for (let i = 0; i < L.length; i++) { const p = L[i], q = L[(i + 1) % L.length], w = Math.hypot(q[0] - p[0], q[1] - p[1]), t = [(q[0] - p[0]) / w, (q[1] - p[1]) / w], M = (u, h, d) => V(p[0] + t[0] * u - t[1] * d, p[1] + t[1] * u + t[0] * d, h); if (w > 0.02) kutu("daBeton", M, w / 2, -0.05, w + 0.02, 0.13, -0.045, 0.045, renk("#a7a097")); } }
    for (let i = 0; i < (cep ? 1800 : 11000); i++) { const a = -17 + r() * 34, b = -12 + r() * 33; if (CIM.some((L) => ic(L, a, b))) yaprakKume(S, "daYap", V, [a, b, 0.05], 0.14, 0.035, 14, OT, 0.07, r, { sark: -0.8, en: 0.13 }); }
    // alçak ardıçlar
    const top = (a, b, R, H, h0) => { for (let i = 0; i < 5; i++) kutu("daAhsap", (u, h, d) => V(a + u, b + d, h), 0, h0 * i / 5, 0.07, h0 / 5 + 0.01, -0.035, 0.035, renk("#5b4a3c")); for (let i = 0; i < (cep ? 50 : 170); i++) { const f = r() * 6.28, t = Math.acos(1 - 2 * r()), q = 0.75 + 0.25 * r(); yaprakKume(S, "daYap", V, [a + R * q * Math.sin(t) * Math.cos(f), b + R * q * Math.sin(t) * Math.sin(f), h0 + H / 2 + (H / 2) * q * Math.cos(t)], 0.14, 0.13, 14, IG, 0.1, r, { en: 0.13 }); } }; top(4.4, 12.6, 0.55, 0.8, 0.25); top(-1.6, 14.6, 0.9, 0.7, 0.3); top(-4.8, 11.8, 0.6, 0.9, 0.3);
    // çöp kutuları
    for (const [a, b] of [[-9.4, 9.6], [10.4, 8.2]]) { const c = P(a, b); S.torna("daMet", c, [[0.17, g + 0.12], [0.24, g + 0.75], [0.25, g + 0.78], [0.21, g + 0.78], [0.2, g + 0.5]], 14, renk("#8a6138")); }
    // caminin gövdesi haritadaki izinde, sade (fotoğrafta ağaçların arkasında kalıyor)
    const CM = [[-22, -33.4], [-8.9, -35.5], [-7, -23.5], [-20.1, -21.4]], BD = renk("#b9b2a6"); for (let i = 0; i < 4; i++) { const p = CM[i], q = CM[(i + 1) % 4], w = Math.hypot(q[0] - p[0], q[1] - p[1]), t = [(q[0] - p[0]) / w, (q[1] - p[1]) / w], z = (u, h) => [p[0] + t[0] * u, p[1] + t[1] * u, g + h]; dq("daSiva", [z(0, -2), z(w, -2), z(w, 5.6), z(0, 5.6)], BD, [p[0] + t[1] * 40, p[1] - t[0] * 40, g + 3], [[0, 0], [w, 0], [w, 7], [0, 7]]); const m = [-14.5, -28.5, g + 8.4]; dq("daKiremit", [z(-0.3, 5.5), z(w + 0.3, 5.5), m, m], renk("#8f5a46"), [m[0], m[1], 90], [[0, 0], [w, 0], [w / 2, 7], [w / 2, 7]]); }
    // Kopçullu Camii'nin tuğla rengi minaresi
    const m = renk("#b08568"), p = MN, z = g; S.torna("daDuz", p, [[1.35, z - 1], [1.35, z + 5], [0.95, z + 6.4], [0.95, z + 14.6], [1.02, z + 14.8], [1.45, z + 15.7], [1.5, z + 15.8], [1.5, z + 16.7], [1.42, z + 16.7], [1.42, z + 15.9], [0.8, z + 15.9], [0.8, z + 18.9], [0.9, z + 19], [0.9, z + 19.2], [0.05, z + 23.4]], cep ? 14 : 28, m); S.torna("daMet", p, [[0.04, z + 23.3], [0.04, z + 23.7], [0.14, z + 23.85], [0.04, z + 24], [0.1, z + 24.2], [0.02, z + 24.4], [0.015, z + 24.9]], 10, renk("#8c7a55"));
  }
  o.yap = () => { turler(S, o); const bos = (x, y) => Math.hypot(...ab(x, y)) < 19; aralikAc(S, o, bos); bosalt(S, o, [[-18, 18, -13, 21]]); ayikla(S, o, (x, y) => Math.hypot(...ab(x, y)) > 19); yolBosalt(S, bos, { ot: 1 }); yuzler(); park(); };
  return o;
}
