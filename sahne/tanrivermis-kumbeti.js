// EMİR CEMALEDDİN TANRIVERMİŞ KÜMBETİ (Kayseri): sekizgen kesme taş gövde, sütunlu ikiz pencereler, taş külah; kuzeyinde alçak giriş mekânı.
// Dayanak: Dick Osseman'ın Commons'taki iki fotoğrafı ve haritadaki iz. İki kamera ortak ölçülerle çözüldü; taş sıraları iki yüzden ölçüldü.
// Tahminler: fotoğrafta görünmeyen yüzler (güney ve batı pencereleri kaynaktaki dört pencere sayısına göre), giriş mekânının iki yanı, komşu yapı.
// Yerel eksen: orta (0, 0); b penceresi görünen yüze, a bakanın sağına; h yukarı (0 = gövdenin dibi).
import { cubuk } from "./hudayi.js";
import { kar, PI, aralikAc } from "./cimcime-ortak.js";
import { eksen, sahneO, takimla, bosalt } from "./sahabe-ortak.js";
import { D4 } from "./vezir-ortak.js";
import { ayikla } from "./fatma-hanim-ortak.js";
import { isle } from "./foto.js";
import { doku } from "./dokular.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { bcMalzeme, yolBosalt, plakaT, yaprakKume, dqYap, siraYap } from "./bulut-c-ortak.js";
import { turler, tasY, tonla } from "./bulut-c-cevre.js";

const A = 3.436, TA = Math.tan(PI / 8), HB = 6.64, HE = 6.98, RE = 3.56, UC = 13.8, HP = -0.45, HZ = -1.3, KI = 3.02;
const SR = [-0.42, 0.02, 0.52, 0.99, 1.46, 1.86, 2.22, 2.6, 2.96, 3.37, 3.8, 4.22, 4.58, 4.93, 5.25, 5.62, 5.96, 6.28, HB];
const lr = (a, b, t) => a + (b - a) * t;
const malzeme = (cep) => tonla(bcMalzeme("tk", cep, 584, { mermer: {}, ek: (Y) => { const P = (c, uv, g, k, o = {}) => isle(Mt({ map: doku(Y(c), { tam: true }), roughness: 0.95, ...o }), "puruzlu", { uv, guc: g, kabart: k, doy: 0.02, dik: false }); return {
  tkDuz: P(tasY(585, 0), [1.3, 1.3], 0.35, 0.8), tkOyuk: P(tasY(586, 1), [1, 1], 0.6, 1.4), tkZem: P(plakaT(587, [[150, 146, 140], [140, 137, 131], [158, 153, 146]], { m: 1.6, sira: 0.1, en: [0.1, 0.2], derz: "#6c675f", oyn: 0.1 }), [1.6, 1.6], 0.5, 1.2), tkYap: Mt({ roughness: 0.9, side: 2 }), tkMet: Mt({ roughness: 0.5, metalness: 0.3 }) }; } }), ["tkDuz", "tkOyuk", "tkHarc"], [0.58, 0.57, 0.58]);
const TS = T_(["#746e68", "#7b746e", "#706964", "#817972", "#776f68", "#6d6761"]), KZ = T_(["#776d66", "#7c7268", "#726861"]), AC = T_(["#8d8378", "#94897d"]), KY = T_(["#5e544c", "#655a51"]), KU = T_(["#8a847d", "#938c85", "#827c76", "#9c958d", "#7a756f"]), OT = T_(["#5f7f3a", "#6c8c42", "#506f31"]);

export function tanrivermisKumbeti(S) {
  const X = eksen(S, [0, 0], 106, [0, 0], 1.3), { P, ab, W: V, g, hat } = X, cep = !!S.cep, RA = 10;
  // ek: giriş mekânının ekseni (e bakanın sağı, f dışarı) -> yerel
  const E = ([e, f]) => [(f - e) * Math.SQRT1_2, (-f - e) * Math.SQRT1_2], icE = (x, y) => { const [a, b] = ab(x, y); return [(-a - b) * Math.SQRT1_2, (a - b) * Math.SQRT1_2]; };
  const YK = [-3.44, 1.42, 8.78], KO = [1.45, 7, 8.95, 14.2];
  const o = sahneO(S, X, {
    yari: 5, tepe: 14, vakit: "sabah", icMalzeme: () => malzeme(cep), icKat: g, merkez: P(0, 0), hedefKay: [0, 0], bakisAyar: { u: -0.2, e: 0.02, d: 15.5, dik: { s: 0.3, e: 0.02, d: 30 } }, yayDar: [-8, 3], yama: { m: P(1, -1), y: 16 },
    yer: (x, y, h) => { const q = Math.hypot(...ab(x, y)), t = Math.max(0, Math.min(1, (q - RA) / 7)); return lr(g + HZ - 0.22, h, t * t * (3 - 2 * t)); },
    serbest: (x, y) => { const q = Math.hypot(...ab(x, y)), [e, f] = icE(x, y); if (q < 4.6 || (e > -3.9 && e < 2.1 && f > 0 && f < 9.2) || (e > 1.6 && e < 7.2 && f > 8.7 && f < 14.5)) return false; return undefined; },
    dolu: [Array.from({ length: 8 }, (_, k) => { const f = (k + 0.5) * PI / 4, q = A / Math.cos(PI / 8); return P(q * Math.sin(f), q * Math.cos(f)); }).reverse(), [[YK[0], 1], [YK[1], 1], [YK[1], YK[2]], [YK[0], YK[2]]].map((v) => P(...E(v))), [[KO[0], KO[2]], [KO[1], KO[2]], [KO[1], KO[3]], [KO[0], KO[3]]].map((v) => P(...E(v)))],
    sil: (z) => { const m = z.m || [99, 99]; return Math.hypot(...m) < 5 || Math.hypot(m[0] + 6.6, m[1] - 7.2) < 4; }, alan: [["toprak", [P(-11, -11), P(11, -11), P(11, 11), P(-11, 11)]]], agac: [["cinar", ...P(...E([-7.6, 9.4])), 0.96, "ihlamur"], ["cinar", ...P(...E([-5.2, 13])), 0.85, "ihlamur"], ["cinar", ...P(-8.5, -4), 1.08, "ihlamur"]], yuru: [...P(6, 8), ...P(-6, 8)]
  });
  o.alttan = 1; o.insan = () => [];
  const e2 = E([-1.6, 17]), e3 = E([-0.72, 15.6]), e4 = E([-0.8, 3.5]);
  o.ziyaret = () => [
    { yol: [V(3.6, 13, 0.35), V(2.6, 11.6, 0.35)], bak: V(0, 0, 5.6), ad: "Tanrıvermiş Kümbeti", yazi: "Kaynağa göre kitâbesi Dâvud oğlu Emîr Cemâleddin Tanrıvermiş'in adını ve 584 (1188-89) yılını verir. Sekizgen gövde kesme taştandır; içi sivri kubbe, dışı piramit külahtır. Fotoğraflarda seçilmeyen kitâbe ve yazı kuşağı çizilmedi." },
    { yol: [V(-0.9, 7.6, 0.35), V(-0.5, 6.9, 0.4)], bak: V(0.02, 3.4, 3.4), ad: "İkiz pencere", yazi: "Yüzün ortasındaki pencereyi başlıklı küçük bir mermer sütun ikiye böler. Kaynağa göre kümbette böyle dört pencere vardır. Bunların üçü fotoğraflarda görünür, dördüncüsünün yeri tahmindir." },
    { yol: [V(6.6, 6.2, 0.35), V(5.6, 5.4, 0.4)], bak: V(2.4, 2.4, 0.7), ad: "Alt kapı", yazi: "Pencerenin altında, yere yakın dar bir açıklık vardır. Kaynağa göre 1976 onarımında alttaki mezar katı ortaya çıkarılmıştır. Kaynak içerideki ikinci sandukanın 1235'te vefat eden Emîr Ali Hüsâm'a ait olduğunu yazar; içeriyi gösteren fotoğraf bulunmadığı için içi çizilmedi." },
    { yol: [V(...e2, 0.9), V(...e3, 1.05)], bak: V(...e4, 3.4), ad: "Giriş mekânı", yazi: "Kaynağa göre kümbetin kuzeyinde beşik tonozlu bir giriş mekânı bulunur. Bu yandan yalnız iri taşlı uç duvarı ve üstündeki taş örtü görünür. Sağdaki komşu yapının fotoğrafta yalnız bir duvarı seçilir, kalanı yaklaşık çizildi." }
  ];
  takimla(S, "tk", o, TS, renk("#6f665e"), 584); const { r, T_: T } = o, { sec, pano, kutu } = T, ton = (c, k = 0.07) => kar(c, 0.92 * (1 - k + r() * 2 * k)).map((v, i) => v * [0.94, 1, 1.08][i]), HR = kar(renk("#5f5a54"), 0.6), dq = dqYap(S), sira = siraYap(dq, r, sec, ton, HR, { oyuk: "tkOyuk", duz: "tkDuz", harcAd: "tkHarc" });
  const don = (k, [u, v]) => { const f = (k * PI) / 4, s = Math.sin(f), c = Math.cos(f); return [u * c + v * s, v * c - u * s]; }, F = (k) => (u, h, d) => V(...don(k, [u, A + d]), h), SL = A * TA;
  function pencere(M, u0, u1, h0, h1) {
    const um = (u0 + u1) / 2, D = -0.36, bak = M(um, (h0 + h1) / 2, 0.2); dq("tkKara", [M(u0, h0, D), M(u1, h0, D), M(u1, h1, D), M(u0, h1, D)], [0.03, 0.028, 0.026], M(um, h0, 9)); for (const u of [u0, u1]) dq("tkOyuk", [M(u, h0, 0), M(u, h0, D), M(u, h1, D), M(u, h1, 0)], kar(TS[1], 0.9), bak, [[0, h0], [0.36, h0], [0.36, h1], [0, h1]]); for (const h of [h0, h1]) dq("tkOyuk", [M(u0, h, 0), M(u1, h, 0), M(u1, h, D), M(u0, h, D)], kar(TS[1], h === h0 ? 1 : 0.7), bak, [[u0, 0], [u1, 0], [u1, 0.36], [u0, 0.36]]);
    // sütunce
    const c = renk("#cfc6b8"), H = h1 - h0, z = (h, d) => M(um, h0 + H * h, d), rv = [[0, 0.062], [0.05, 0.066], [0.09, 0.048], [0.12, 0.052], [0.14, 0.041], [0.78, 0.036], [0.8, 0.045], [0.82, 0.04], [0.9, 0.055], [0.94, 0.062], [1, 0.062]], n = cep ? 8 : 16, q = (f, [h, R]) => { const d = -0.14 + R * Math.cos(f); return M(um + R * Math.sin(f), h0 + H * h, d); }; for (let i = 1; i < rv.length; i++) for (let j = 0; j < n; j++) { const f0 = (j / n) * 2 * PI, f1 = ((j + 1) / n) * 2 * PI, m = (f0 + f1) / 2; dq("tkMermer", [q(f0, rv[i - 1]), q(f1, rv[i - 1]), q(f1, rv[i]), q(f0, rv[i])], c, M(um + 5 * Math.sin(m), h0 + H * (rv[i][0] + rv[i - 1][0]) / 2, -0.14 + 5 * Math.cos(m)), [[f0 / 6, rv[i - 1][0]], [f1 / 6, rv[i - 1][0]], [f1 / 6, rv[i][0]], [f0 / 6, rv[i][0]]]); }
    // lentodaki sığ çift kemer izi
    for (const s of [-1, 1]) { const uc = um + (s * (u1 - u0)) / 4, R = 0.1, m = 10; for (let i = 0; i < m; i++) { const f0 = (i / m) * PI, f1 = ((i + 1) / m) * PI, k = (f, R1) => M(uc + R1 * Math.cos(f), h1 + 0.02 + R1 * Math.sin(f), 0.003); dq("tkDuz", [k(f0, R), k(f0, R + 0.014), k(f1, R + 0.014), k(f1, R)], kar(TS[0], 0.8), M(uc, h1, 9), [[0, 0], [0.02, 0], [0.02, 0.05], [0, 0.05]]); } }
  }
  function govde() {
    const PN = { 0: [-0.228, 0.27, 3.37, 4.22], 1: [-0.56, -0.06, 3.37, 4.22], 4: [-0.47, 0.03, 3.37, 4.22], 5: [-0.25, 0.25, 3.37, 4.22] };
    for (let k = 0; k < 8; k++) {
      const M = F(k), bak = M(0, 3, 40), w = PN[k], bos = w ? [w] : [], K = (u, h) => { const q = r(); if (k === 0) return h > 5.25 && h < 5.62 && u > -0.35 && u < 0.2 ? AC : h < 1.46 && h > 0.02 && u < -0.4 ? KY : q < 0.12 ? KY : q < 0.2 ? KZ : TS; if (k === 7 || k === 6) return q < 0.3 ? KZ : q < 0.36 ? AC : TS; return q < 0.42 ? KZ : q < 0.48 ? AC : q < 0.55 ? KY : TS; };
      if (k === 1) bos.push([-0.55, 0.23, -0.42, 0.52]); sira(M, bak, () => -SL, () => SL, SR, 0, { K, bos, en: [0.5, 1.15] }); if (w) pencere(M, ...w);
      if (k === 1) { const [u0, u1, h0, h1] = [-0.55, 0.23, HP, 0.52]; dq("tkKara", [M(u0, h0, -0.5), M(u1, h0, -0.5), M(u1, h1, -0.5), M(u0, h1, -0.5)], [0.05, 0.045, 0.04], M(0, 0, 9)); for (const u of [u0, u1]) dq("tkOyuk", [M(u, h0, 0), M(u, h0, -0.5), M(u, h1, -0.5), M(u, h1, 0)], kar(TS[1], 0.85), M(-0.15, 0, 0), [[0, h0], [0.5, h0], [0.5, h1], [0, h1]]); dq("tkOyuk", [M(u0, h1, 0), M(u1, h1, 0), M(u1, h1, -0.5), M(u0, h1, -0.5)], kar(TS[1], 0.7), M(0, 0, 0), [[u0, 0], [u1, 0], [u1, 0.5], [u0, 0.5]]); kutu("tkKara", M, 1.12, 0.1, 0.06, 0.26, 0.0, 0.003, [0.04, 0.04, 0.04]); }
      if (k === 0) { // iskele delikleri, sıva lekesi, okunmayan tanıtım levhası
        for (const u of [-0.32, 0.66]) kutu("tkKara", M, u, 2.52, 0.11, 0.06, 0, 0.004, [0.05, 0.05, 0.05]); const L = []; for (let i = 0; i < 16; i++) { const f = (i / 16) * 2 * PI, q = 0.8 + 0.3 * Math.sin(i * 5.3); L.push([0.72 + 0.23 * q * Math.cos(f), 2.4 + 0.17 * q * Math.sin(f)]); } pano("tkDuz", M, L, 0.003, renk("#b3aba0")); kutu("tkMet", M, -0.17, 1.05, 0.53, 0.37, 0, 0.015, renk("#a9a9a5")); }
      // silme: üç kaval ve üst levha
      const PF = [[0, HB]]; for (let j = 0; j < 3; j++) { const h0 = HB + 0.01 + j * 0.055, x = 0.02 + j * 0.035; for (let i = 0; i <= 5; i++) { const f = -PI / 2 + (i / 5) * PI; PF.push([x + 0.024 * Math.cos(f), h0 + 0.025 + 0.025 * Math.sin(f)]); } } PF.push([0.1, HB + 0.185], [0.16, HB + 0.215], [0.17, HE]); for (let i = 1; i < PF.length; i++) { const [d0, h0] = PF[i - 1], [d1, h1] = PF[i], w0 = (A + d0) * TA, w1 = (A + d1) * TA; for (let j = 0; j < 4; j++) { const s0 = j / 2 - 1, s1 = (j + 1) / 2 - 1; dq("tkOyuk", [M(s0 * w0, h0, d0), M(s1 * w0, h0, d0), M(s1 * w1, h1, d1), M(s0 * w1, h1, d1)], kar(j % 2 ? KY[1] : TS[0], 1.15), M(0, (h0 + h1) / 2 + (h1 - h0 < 0.004 ? -3 : 0), 9), [[s0 * w0 + k, i * 0.05], [s1 * w0 + k, i * 0.05], [s1 * w1 + k, i * 0.05 + 0.05], [s0 * w1 + k, i * 0.05 + 0.05]]); } }
      // külah: taş sıraları ve köşe şeritleri
      const N = 13, q = (h) => 1 - (h - HE) / (UC - HE), Mk = (u, h, d) => V(...don(k, [u, (RE + 0.02) * q(h) + d]), h), YS = Array.from({ length: N + 1 }, (_, i) => HE + ((UC - HE) * i) / N), bk = V(...don(k, [0, 40]), 30), ser = (h) => 0.075 * Math.min(1, q(h) * 3); sira(Mk, bk, (h) => -(RE + 0.02) * q(h) * TA + ser(h), (h) => (RE + 0.02) * q(h) * TA - ser(h), YS.map((h, i) => (i === N ? h - 0.03 : h)), 0, { K: () => KU, en: [0.4, 0.9], pay: 0.6 });
      for (const s of [-1, 1]) for (let i = 0; i < N; i++) { const h0 = YS[i], h1 = i === N - 1 ? UC - 0.03 : YS[i + 1], x = (h) => (RE + 0.02) * q(h) * TA; dq("tkDuz", [Mk(s * x(h0), h0, 0.018), Mk(s * (x(h0) - ser(h0)), h0, 0.018), Mk(s * (x(h1) - ser(h1)), h1, 0.018), Mk(s * x(h1), h1, 0.018)], ton(KU[3]), bk, [[0, h0], [0.08, h0], [0.08, h1], [0, h1]]); dq("tkDuz", [Mk(s * (x(h0) - ser(h0)), h0, 0.018), Mk(s * (x(h0) - ser(h0)), h0, -0.01), Mk(s * (x(h1) - ser(h1)), h1, -0.01), Mk(s * (x(h1) - ser(h1)), h1, 0.018)], KU[4], Mk(0, h0, 0.1)); } dq("tkDuz", [M(-(RE + 0.02) * TA, HE, RE + 0.02 - A), M((RE + 0.02) * TA, HE, RE + 0.02 - A), M((A + 0.17) * TA, HE, 0.17), M(-(A + 0.17) * TA, HE, 0.17)], KY[1], M(0, -40, 1));
    }
    S.torna("tkDuz", P(0, 0), [[0.05, g + UC - 0.12], [0.03, g + UC + 0.03], [0.001, g + UC + 0.06]], 8, KU[2]);
  }
  const kut = (ad, a0, a1, b0, b1, h0, h1, c) => { X.yuzler(a0, a1, b0, b1).forEach((M) => pano(ad, M, D4(0, M.l, h0, h1), 0, c)); dq(ad, [V(a0, b0, h1), V(a1, b0, h1), V(a1, b1, h1), V(a0, b1, h1)], c, V(a0, b0, 90), [[a0, b0], [a1, b0], [a1, b1], [a0, b1]]); };
  const duz = (ad, L, h, c) => dq(ad, L.map((p) => V(...p, h)), c, V(...L[0], 90), L);
  function kaide() {
    // yüze göre 22,5 derece dönük alçak kaide
    const R = 4.25, KP = Array.from({ length: 8 }, (_, k) => [R * Math.sin((k * PI) / 4), R * Math.cos((k * PI) / 4)]); for (let k = 0; k < 8; k++) { const p = KP[(k + 7) % 8], q = KP[k], M = hat(p, q); sira(M, M(M.l / 2, 0, 30), () => 0, () => M.l, [HZ - 0.3, -0.95, HP - 0.09], 0, { K: () => (r() < 0.4 ? KY : TS), en: [0.5, 1] }); kutu("tkDuz", M, M.l / 2, HP - 0.09, M.l + 0.04, 0.09, -0.6, 0.05, ton(AC[0])); dq("tkDuz", [V(...p, HP), V(...q, HP), V(q[0] * 0.75, q[1] * 0.75, HP), V(p[0] * 0.75, p[1] * 0.75, HP)], ton(AC[0]), V(0, 0, 90), [p, q, q.map((v) => v * 0.75), p.map((v) => v * 0.75)]); }
    // giriş mekânı
    const [e0, e1, f1] = YK, uc = [E([e0, f1]), E([e1, f1])], EY = [HZ - 0.3, -0.92, -0.48, 0.0, 0.47, 0.96, 1.42, 1.77], Ke = (u, h) => (h < 0 ? KY : r() < 0.55 ? KY : TS); const MU = hat(uc[1], uc[0]), U = hat(uc[0], uc[1]), M1 = Math.abs(U(0, 0, 1)[0] - V(...E([e0, f1 + 1]), 0)[0]) < 0.01 ? U : MU, bosS = [0.64, 99]; sira(M1, M1(2, 1, 30), () => 0, () => M1.l, EY, 0, { K: Ke, en: [0.45, 0.95], pay: 0.95 });
    const yan = (e) => { const p = E([e, 1.2]), q = E([e, f1]), a = hat(p, q), b = hat(q, p), dis = E([e + (e < 0 ? -1 : 1), 1.2]); return Math.hypot(a(0, 0, 1)[0] - V(...dis, 0)[0], a(0, 0, 1)[1] - V(...dis, 0)[1]) < 0.01 ? a : b; }; for (const e of [e0, e1]) { const M = yan(e), yk = e < 0; sira(M, M(3, 1, 30), () => 0, () => M.l, yk ? [...EY, 2.1, 2.3] : EY, 0, { K: Ke, en: [0.45, 0.95], pay: 0.95 }); }
    // kuzeydoğu yanın yükselen duvarı ve kapak taşları; eğimli taş örtü
    const kk = (x0, x1, y0, y1, h0, h1, c, ad = "tkOyuk") => { const L = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(E); for (let i = 0; i < 4; i++) { const p = L[i], q = L[(i + 1) % 4], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], o0 = [(L[0][0] + L[2][0]) / 2, (L[0][1] + L[2][1]) / 2], w = Math.hypot(q[0] - p[0], q[1] - p[1]); dq(ad, [V(...p, h0), V(...q, h0), V(...q, h1), V(...p, h1)], c, V(m[0] + (m[0] - o0[0]) * 5, m[1] + (m[1] - o0[1]) * 5, (h0 + h1) / 2), [[0, h0], [w, h0], [w, h1], [0, h1]]); } duz(ad, L, h1, c); };
    kk(e0 + 0.006, e0 + 0.64, 3.2, f1 - 0.006, 1.77, 2.3, ton(TS[1])); for (let f = 2.6; f < f1; f += 0.88) kk(e0 - 0.05, e0 + 0.69, f, Math.min(f + 0.875, f1 + 0.05), 2.3, 2.42, ton(KU[1])); const N = 6; kk(e0 + 0.64, e1 + 0.05, f1 - 0.35, f1 + 0.06, 1.77, 1.9, ton(KU[4])); for (let i = 0; i < N; i++) for (let j = 0; j < 5; j++) { const y0 = lr(f1 - 0.3, 2.9, i / N), y1 = lr(f1 - 0.3, 2.9, (i + 1) / N), z = (y) => lr(1.9, 2.56, (f1 - y) / (f1 - 3.4)), x0 = lr(e0 + 0.64, e1, j / 5), x1 = lr(e0 + 0.64, e1, (j + 1) / 5); dq("tkDuz", [V(...E([x0, y0]), z(y0)), V(...E([x1, y0]), z(y0)), V(...E([x1, y1]), z(y1)), V(...E([x0, y1]), z(y1))], ton(AC[(i + j) % 2]), V(0, 0, 60), [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]); }
    // komşu yapının duvarı (yaklaşık)
    const [k0, k1, m0, m1] = KO, HK = 5.2, c = renk("#8a8178"), L = [[k0, m0], [k0, m1], [k1, m1], [k1, m0]].map(E), us = (f) => Math.min(HK, 1.9 + (f - m0) * 2); const yz = (p, q, dd) => { for (let i = 0; i < 12; i++) for (let j = 0; j < 8; j++) { const u = (t) => [lr(p[0], q[0], t), lr(p[1], q[1], t)], a = i / 12, b = (i + 1) / 12, A0 = u(a), B0 = u(b), t0 = (t, z) => lr(HZ - 0.3, us(lr(p[1], q[1], t)), z / 8); dq("tkOyuk", [V(...E(A0), t0(a, j)), V(...E(B0), t0(b, j)), V(...E(B0), t0(b, j + 1)), V(...E(A0), t0(a, j + 1))], ton(c, 0.05), V(...E([A0[0] + dd[0] * 20, A0[1] + dd[1] * 20]), 2), [[a * 5, t0(a, j)], [b * 5, t0(b, j)], [b * 5, t0(b, j + 1)], [a * 5, t0(a, j + 1)]]); } }; yz([k0, m0], [k0, m1], [-1, 0]); yz([k0, m1], [k1, m1], [0, 1]); yz([k1, m0], [k1, m1], [1, 0]); yz([k0, m0], [k1, m0], [0, -1]); for (let i = 0; i < 12; i++) { const y0 = lr(m0, m1, i / 12), y1 = lr(m0, m1, (i + 1) / 12); dq("tkDuz", [V(...E([k0 - 0.08, y0]), us(y0) + 0.05), V(...E([k1, y0]), us(y0) + 0.05), V(...E([k1, y1]), us(y1) + 0.05), V(...E([k0 - 0.08, y1]), us(y1) + 0.05)], ton(AC[0], 0.04), V(0, 0, 80), [[k0, y0], [k1, y0], [k1, y1], [k0, y1]]); }
    // çevre: ot, taş döşeme şeridi, tel çit
    duz("tkDuz", [[-10, -10], [10, -10], [10, 6], [-10, 6]], HZ - 0.03, [0.42, 0.44, 0.26]); duz("tkZem", [[-10, 6], [10, 6], [10, 10], [-10, 10]], HZ + 0.02, [0.95, 0.94, 0.92]); { const L2 = [[-3.9, 8.8], [1.7, 8.8], [1.7, 13], [-3.9, 13]].map(E); duz("tkZem", L2, HZ + 0.03, [0.8, 0.79, 0.77]); }
    kut("tkDuz", -10, 10, 5.85, 6.05, HZ - 0.2, HZ + 0.12, ton(AC[0])); const YS = renk("#1f4a36"); for (let a = -9.5; a <= 9.6; a += 2.5) kut("tkMet", a - 0.03, a + 0.03, 5.92, 5.98, HZ + 0.1, 0.18, YS); const n = cep ? 160 : 380; for (let i = 0; i < n; i++) { const a = -9.5 + (i / (n - 1)) * 19; cubuk(S, "tkMet", V(a, 5.95, HZ + 0.15), V(a, 5.95, 0.14), 0.0025, YS, 3); } for (const [h, z] of [[HZ + 0.2, 0], [-0.65, 0], [-0.6, 0.03], [-0.12, 0], [-0.07, 0.03], [0.1, 0]]) cubuk(S, "tkMet", V(-9.5, 5.95 + z, h), V(9.5, 5.95 + z, h), 0.003, YS, 4);
    for (let i = 0; i < (cep ? 700 : 3600); i++) { const a = -10 + r() * 20, b = -10 + r() * 15.7, q = icE(...P(a, b)); if (Math.hypot(a, b) < 4.2 || (q[0] > -3.6 && q[1] > 0) ) continue; yaprakKume(S, "tkYap", V, [a, b, HZ + 0.02], 0.18, 0.07, 22, OT, 0.09, r, { sark: -0.7, en: 0.12 }); }
  }
  o.yap = () => { turler(S, o); const bos = (x, y) => Math.hypot(...ab(x, y)) < 11; aralikAc(S, o, bos); bosalt(S, o, [[-10, 10, -10, 10]]); ayikla(S, o, (x, y) => Math.hypot(...ab(x, y)) > 13); yolBosalt(S, bos); govde(); kaide(); };
  return o;
}
