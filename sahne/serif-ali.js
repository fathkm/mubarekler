// ŞERİF ALİ TÜRBESİ (Niğde): sarı trakit taşından iki bölümlü yapı; önde alçak mescit, arkada kare gövde, sekizgen kasnak ve sekiz yüzlü külah.
// Dayanak: Baharyakin'in Commons'taki tek fotoğrafı (arka planı silinmiş). Kamera ön yüz, yan yüz ve kasnağa göre birlikte çözüldü.
// Tahminler: yön (haritada bina izi yok; ışığın geldiği yan ve mescidin kıblesi güneye verir), görünmeyen iki yan, kapının yeri, çevre.
// Yerel eksen: köşe (0, 0) = mescidin sol ön köşesi; a ön yüz boyunca sağa, b öne; h yukarı (0 = duvar dibi).
import { kar, PI, aralikAc } from "./cimcime-ortak.js";
import { eksen, sahneO, takimla, bosalt } from "./sahabe-ortak.js";
import { D4 } from "./vezir-ortak.js";
import { ayikla } from "./fatma-hanim-ortak.js";
import { isle } from "./foto.js";
import { doku } from "./dokular.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { bcMalzeme, iz, plakaT, yolBosalt, yaprakKume, kumbetYap } from "./bulut-c-ortak.js";
import { tasY, tonla } from "./bulut-c-cevre.js";

const AZ = 164, W = 6.41, LB = -6.1, CX = 3.71, CY = -7.75, A = 3.49, HC = 3.42, HU = 3.57, HP = 3.86, HE = 5.52, UC = 9.09, TK = 3.4;
const SR = [-0.3, 0.05, 0.4, 0.79, 1.22, 1.5, 1.85, 2.22, 2.63, 3.02, HC];
const malzeme = (cep) => tonla(bcMalzeme("se", cep, 1282, { mermer: {}, ek: (Y) => { const P = (c, uv, g, k, o = {}) => isle(Mt({ map: doku(Y(c), { tam: true }), roughness: 0.95, ...o }), "puruzlu", { uv, guc: g, kabart: k, doy: 0.02, dik: false }); return {
  seDuz: P(tasY(1283, 0), [1.3, 1.3], 0.35, 0.8), seOyuk: P(tasY(1284, 1), [1, 1], 0.6, 1.3), seKal: P(plakaT(1285, [[176, 164, 142], [168, 156, 134], [184, 172, 150]], { m: 2.4, sira: 0.4, en: [0.4, 0.8], derz: "#867a66", oyn: 0.1 }), [2.4, 2.4], 0.5, 1), seYap: Mt({ roughness: 0.9, side: 2 }), seMet: Mt({ roughness: 0.6, metalness: 0.3 }) }; } }), ["seDuz", "seOyuk", "seHarc"], [1, 1, 1]);
const TS = T_(["#ad956e", "#a9916a", "#b29a74", "#ab946f", "#a38b64", "#b59e7a"]), KZ = T_(["#a58c6a", "#a08765", "#aa9170"]), AC = T_(["#c1a77d", "#c5ac83", "#bca177"]), KY = T_(["#967e5b", "#917956"]), PE = T_(["#cbb39d", "#c7ae97", "#cfb8a3", "#c4ab93"]), BY = T_(["#cfc2b0", "#c9bba8", "#d4c8b8"]), OT = T_(["#6b7f3a", "#7a8c46", "#5c6f33"]);

export function serifAli(S) {
  const X = eksen(S, [-1.918, -6.375], AZ, [13, 17], 0.12), { P, ab, W: V, g, hat } = X, cep = !!S.cep, lr = (a, b, t) => a + (b - a) * t, TR = [CX - 3.62, CX + 3.62, CY - 3.62, LB];
  const o = sahneO(S, X, {
    yari: 7, tepe: 9.6, vakit: "ogle", icMalzeme: () => malzeme(cep), icKat: g, merkez: P(3.4, -5), hedefKay: [0, 0], bakisAyar: { u: -0.42, e: 0.03, d: 15.5, dik: { s: -0.42, e: 0.03, d: 21 } }, yayDar: [-5, 6], yama: { m: P(3.4, -5), y: 16 },
    serbest: (x, y) => { const [a, b] = ab(x, y); return a > -0.8 && a < 8.2 && b > -12.3 && b < 0.8 ? false : undefined; }, dolu: [[[0, 0], [0, LB], [W, LB], [W, 0]].map((q) => P(...q)).reverse(), [[TR[0], LB], [TR[0], TR[2]], [TR[1], TR[2]], [TR[1], LB]].map((q) => P(...q)).reverse()],
    sil: (z) => Math.hypot(...(z.m || [99, 99])) < 5, alan: [], agac: [["cinar", ...P(-12, -4), 0.6], ["cinar", ...P(-8, -15), 0.75], ["cinar", ...P(15, -9), 0.7]], yuru: [...P(-1, 9), ...P(8, 9)]
  });
  o.alttan = 1; o.insan = () => [];
  o.ziyaret = () => [
    { yol: [V(-6, 9.6, 0.1), V(-5, 8.2, 0.1)], bak: V(3, -4, 4), ad: "Şerif Ali Türbesi", yazi: "Kaynağa göre bugünkü yapıyı hicrî 1282'de (1865-66) Mutasarrıf Hacı Said Paşa yaptırmıştır; Şeref Ali diye de anılır. Yapı haritada çizili değildir, yalnız yeri işaretlidir. Bu yüzden baktığı yön ve çevresi yaklaşıktır." },
    { yol: [V(3.2, 6.4, 0.1), V(3.2, 5.2, 0.1)], bak: V(3.2, 0, 2), ad: "Mescidin ön yüzü", yazi: "Kaynağa göre öndeki bölüm beşik tonozlu küçük bir mescittir. İki demir parmaklıklı pencerenin üstünde sivri kemerli küçük alınlıklar, onların üstünde açık renkli taş silme ve bir su oluğu vardır." },
    { yol: [V(-7.8, -0.6, 0.1), V(-6.8, -1.6, 0.1)], bak: V(1.4, -6.6, 4.6), ad: "Kasnak ve külah", yazi: "Türbenin kare gövdesi, sekizgen kasnak üstünde sekiz yüzlü sivri bir külahla örtülüdür. Tepede halka biçimli taş alem durur. Kaynağa göre içinde kesme taş bir sanduka vardır; içerisi ve kapı fotoğrafta görünmediği için çizilmedi." }
  ];
  takimla(S, "se", o, TS, renk("#b39a6e"), 1282); const { r, T_: T } = o, { pano, kutu } = T, K8 = kumbetYap(S, X, o, "se", { n: 8, A, m: [CX, CY], harc: kar(renk("#7d6540"), 0.72), koyu: 1.0 }), { ton, dq, sira, F, SL, silme, kulah, delik, parmak, basamak, kemer } = K8;
  const KD = (u, h) => { const q = r(); return h < 0.4 ? (q < 0.4 ? KY : TS) : q < 0.14 ? AC : q < 0.36 ? KZ : q < 0.4 ? KY : TS; };
  const duv = (p, q, SS, ek = {}) => { const M = hat(p, q), l = M.l; sira(M, M(l / 2, 2, 40), () => 0, () => l, SS, 0, { K: KD, en: [0.34, 0.8], pay: 0.72, ...ek }); iz(T, "seNem", M, D4(0, l, 0, 0.9), 0, 0.9, 0.006, { en: 4, kay: p[0] }); iz(T, "seIz", M, D4(0, l, 1.6, SS[SS.length - 1]), 1.2, SS[SS.length - 1], 0.006, { en: 4, kay: p[1], c: [1.6, 1.3, 0.9] }); return M; };
  function pencere(M, u0, u1, h0, h1) {
    delik(M, u0, u1, h0, h1, -0.42, TS[2], { dip: 0 }); const D = -0.3, TU = renk("#8a4f2c"), um = (u0 + u1) / 2; dq("seCamG", [M(u0, h0, D - 0.03), M(u1, h0, D - 0.03), M(u1, h1, D - 0.03), M(u0, h1, D - 0.03)], [0.4, 0.42, 0.42], M(um, h0, 9), [[0.2, 0.1], [0.5, 0.1], [0.5, 0.6], [0.2, 0.6]]); for (const [u, w] of [[u0 + 0.035, 0.07], [um, 0.08], [u1 - 0.035, 0.07]]) kutu("seAhsap", M, u, h0, w, h1 - h0, D - 0.03, D + 0.02, TU); for (const h of [h0, lr(h0, h1, 0.64), h1 - 0.06]) kutu("seAhsap", M, um, h, u1 - u0, 0.06, D - 0.03, D + 0.015, TU);
    const DM = renk("#2c2b2b"); parmak("seMet", M, u0 + 0.04, u1 - 0.04, h0 + 0.06, h1 - 0.05, 4, 5, 0.035, 0.007, DM); for (const h of [0, 1, 2, 3, 4, 5]) for (const u of [u0 + 0.02, u1 - 0.02]) kutu("seMet", M, u, lr(h0 + 0.05, h1 - 0.06, h / 5), 0.014, 0.014, -0.12, 0.04, DM);
  }
  function mescit() {
    const PN = [[1.35, 2.05, 1.22, 2.22], [4.47, 5.11, 1.22, 2.22]], KM = [[1.39, 2.05, 2.63, 3.07], [4.52, 5.14, 2.63, 3.03]], M = duv([0, 0], [W, 0], SR, { bos: PN }); for (const p of PN) { pencere(M, ...p); kutu("seOyuk", M, (p[0] + p[1]) / 2 + 0.05, 2.225, p[1] - p[0] + 0.62, 0.4, -0.1, 0.004, ton(AC[2])); }
    // sivri kemerli küçük alınlıklar: açık renkli dolgu, koyu iç kenar
    for (const [a, b, h0, h1] of KM) { const uc = (a + b) / 2, R = (b - a) / 2, L = [], n = 12; for (let i = 0; i <= 2 * n; i++) { const t = i / n - 1, s = Math.abs(t); L.push([uc + R * t, h0 + (h1 - h0) * Math.pow(1 - Math.pow(s, 1.25), 0.8)]); } pano("seDuz", M, L, 0.007, ton(PE[2])); for (let i = 1; i < L.length; i++) { const [p, q] = [L[i - 1], L[i]], c = [uc, h0 + 0.1], u = (z, k) => [c[0] + (z[0] - c[0]) * k, c[1] + (z[1] - c[1]) * k]; dq("seOyuk", [M(...u(p, 1), 0.03), M(...u(q, 1), 0.03), M(...u(q, 1.12), 0.012), M(...u(p, 1.12), 0.012)], kar(TS[1], 0.95), M(uc, h0, 9), [[i * 0.05, 0], [i * 0.05 + 0.05, 0], [i * 0.05 + 0.05, 0.05], [i * 0.05, 0.05]]); dq("seOyuk", [M(...p, 0.03), M(...q, 0.03), M(...q, 0.006), M(...p, 0.006)], kar(KY[1], 0.8), M(uc, h0 + 0.1, 0.02)); } }
    const L = duv([0, LB], [0, 0], SR), Rr = duv([W, 0], [W, LB], SR);
    // açık renk silme, üstünde korkuluk sırası, su oluğu
    for (const [N, u0, u1, kose] of [[M, 0, W, 1], [L, 0, -LB, 1], [Rr, 0, -LB, 1]]) { const n = Math.round((u1 - u0) / 1.3), e = 0.13; for (let i = 0; i < n; i++) { const a = lr(u0 - (N === L ? 0 : e), u1 + (N === Rr ? 0 : e), i / n), b = lr(u0 - (N === L ? 0 : e), u1 + (N === Rr ? 0 : e), (i + 1) / n), c = ton(BY[i % 3], 0.05); kutu("seDuz", N, (a + b) / 2, HC + 0.03, b - a - 0.004, HU - HC - 0.03, -0.05, 0.13, c); kutu("seDuz", N, (a + b) / 2, HC, b - a - 0.004, 0.03, -0.05, 0.09, kar(c, 0.9)); } const m = Math.round((u1 - u0) / 0.52), er = -0.03; for (let i = 0; i < m; i++) { const a = lr(u0 - er, u1 + er, i / m), b = lr(u0 - er, u1 + er, (i + 1) / m), q = r(); kutu("seOyuk", N, (a + b) / 2, HU, b - a - 0.006, HP - HU + (r() - 0.5) * 0.012, -0.36, -0.03, ton(q < 0.1 ? PE[3] : q < 0.4 ? KZ[0] : TS[(i * 3) % 6])); } }
    kutu("seOyuk", M, 3.55, 3.36, 0.26, 0.2, -0.05, 0.42, ton(TS[1])); dq("seOyuk", [V(0.3, -0.3, HU + 0.12), V(W - 0.3, -0.3, HU + 0.12), V(W - 0.3, LB, HU + 0.2), V(0.3, LB, HU + 0.2)], KZ[1], V(3, -3, 90), [[0, 0], [6, 0], [6, 6], [0, 6]]);
  }
  function turbe() {
    const [a0, a1, b0] = TR, ST = [-0.3, 0.05, 0.4, 0.79, 1.17, 1.5, 1.88, 2.25, 2.63, 3.02, TK], pw = [0.42, 0.92, 1.5, 2.25], L = duv([a0, b0], [a0, LB + 0.4], ST, { bos: [[LB - b0 - 0.75, LB - b0 - 0.25, 1.5, 2.25]] }); delik(L, LB - b0 - 0.75, LB - b0 - 0.25, 1.5, 2.25, -0.16, kar(TS[1], 0.35)); parmak("seMet", L, LB - b0 - 0.72, LB - b0 - 0.28, 1.54, 2.21, 3, 3, -0.08, 0.008, renk("#2c2b2b"));
    duv([a1, LB + 0.4], [a1, b0], ST); duv([a1, b0], [a0, b0], ST); const N1 = hat([W, LB], [a1, LB]); if (a1 > W) sira(N1, N1(0.3, 1, 40), () => 0, () => a1 - W, ST, 0, { K: KD, en: [0.3, 0.6] }); for (const M of [hat([a0, b0], [a0, LB]), hat([a1, LB], [a1, b0]), hat([a1, b0], [a0, b0])]) for (let i = 0; i < 9; i++) kutu("seDuz", M, (M.l * (i + 0.5)) / 9, TK, M.l / 9 - 0.004, 0.13, -0.4, 0.07, ton(BY[i % 3], 0.05)); dq("seOyuk", [V(a0, b0, TK + 0.1), V(a1, b0, TK + 0.1), V(a1, LB, TK + 0.1), V(a0, LB, TK + 0.1)], KZ[0], V(3, -8, 90), [[a0, b0], [a1, b0], [a1, LB], [a0, LB]]);
    for (let k = 0; k < 8; k++) { const M = F(k), bak = M(0, 5, 40), SK = [TK, 3.72, 4.05, 4.38, 4.72, 5.06, 5.36]; sira(M, bak, () => -SL, () => SL, SK, 0, { K: KD, en: [0.34, 0.75], pay: 0.72 }); silme(k, [[0, 5.36], [0.03, 5.365], [0.05, 5.38], [0.14, 5.385], [0.15, 5.4], [0.15, HE], [0.02, HE + 0.01]], [AC[0], TS[2], AC[2], TS[5]], { ad: "seDuz" });
      kulah(k, { HE: HE + 0.01, RE: A + 0.02, UC, N: 13, K: (u, h) => (h < HE + 0.28 ? TS : h < HE + 0.55 && r() < 0.5 ? AC : PE), en: [0.4, 0.95], pay: 0.72, alt: 0.05 }); }
    // halka biçimli taş alem
    const c = P(CX, CY), AL = BY[1]; S.torna("seDuz", c, [[0.17, g + UC - 0.16], [0.17, g + UC + 0.06], [0.1, g + UC + 0.1], [0.11, g + UC + 0.32], [0.075, g + UC + 0.36]], 12, AL); const n = cep ? 14 : 26, m = 10, R0 = 0.155, r0 = 0.062, z0 = UC + 0.55, q = (i, j) => { const f = (i / n) * 2 * PI, e = (j / m) * 2 * PI, R = R0 + r0 * Math.cos(e); return V(CX + R * Math.cos(f) * 0.8, CY + r0 * Math.sin(e), z0 + R * 1.15 * Math.sin(f)); }; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) S.b("seDuz").dort(q(i, j), q(i + 1, j), q(i + 1, j + 1), q(i, j + 1), 0, AL);
  }
  function cevre() {
    dq("seKal", [V(-9, 0.3, 0.015), V(15, 0.3, 0.015), V(15, 11, 0.015), V(-9, 11, 0.015)], [0.9, 0.89, 0.87], V(0, 0, 90), [[-9, 0], [15, 0], [15, 11], [-9, 11]]); dq("seDuz", [V(-9, -16, 0.012), V(15, -16, 0.012), V(15, 0.3, 0.012), V(-9, 0.3, 0.012)], renk("#a08c68"), V(0, 0, 90), [[-9, -16], [15, -16], [15, 0.3], [-9, 0.3]]);
    const M = hat([0, 0], [W, 0]); yaprakKume(S, "seYap", V, [2.95, 0.12, 0.1], 0.14, 0.16, 60, OT, 0.16, r, { en: 0.14 }); for (let i = 0; i < (cep ? 300 : 1300); i++) { const a = -9 + r() * 24, b = -16 + r() * 16; if (a > -0.3 && a < 7.6 && b > -11.7) continue; yaprakKume(S, "seYap", V, [a, b, -0.02], 0.14, 0.05, 12, OT, 0.08, r, { sark: -0.8, en: 0.12 }); }
  }
  o.yap = () => { const bos = (x, y) => { const [a, b] = ab(x, y); return a > -9.5 && a < 15.5 && b > -16.5 && b < 11.5; }; aralikAc(S, o, bos); bosalt(S, o, [[-9, 15, -16, 11]]); ayikla(S, o, (x, y) => !bos(x, y)); yolBosalt(S, bos, { ot: 1 }); mescit(); turbe(); cevre(); };
  return o;
}
