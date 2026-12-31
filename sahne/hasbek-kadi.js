// HASBEK KADI KÜMBETİ (Kayseri): sekizgen, koyu kesme taş gövde; her yüzde kademeli kör kemer, kapı yüzünde kör alınlık; taş taban ve sekiz yüzlü külah.
// Dayanak: Ozlmktv'nin Commons'taki geniş açılı tek fotoğrafı ve haritadaki iz. Kamera sekizgen gövdeye göre çözüldü; külahın tepesi saçağın üstünde görünen ucundan ölçüldü.
// Tahminler: yön (soldaki bina, sağdaki yol ve haritadaki binalar kapıyı kuzeye verir), görünmeyen altı yüz, külahın taş örgüsü.
// Yerel eksen: orta (0, 0); b kör kemerli sol yüze, kapı onun sağındaki yüzde; h yukarı (0 = gövdenin dibi, tabanın üstü).
import { cubuk } from "./hudayi.js";
import { kar, PI, aralikAc } from "./cimcime-ortak.js";
import { eksen, sahneO, takimla, bosalt } from "./sahabe-ortak.js";
import { D4 } from "./vezir-ortak.js";
import { ayikla } from "./fatma-hanim-ortak.js";
import { isle } from "./foto.js";
import { doku } from "./dokular.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { bcMalzeme, iz, plakaT, yolBosalt, yapiYuz, kumbetYap, govde as dal } from "./bulut-c-ortak.js";
import { tasY, tonla } from "./bulut-c-cevre.js";

const A = 3.86, HB = 6.13, HE = 6.5, UC = 12.45, AZ = 43, HZ = -0.5, TB = 4.12;
const SR = [-0.05, 0.5, 1.01, 1.5, 1.98, 2.4, 2.78, 3.25, 3.73, 4.02, 4.31, 4.72, 5.03, 5.4, 5.77, HB];
const malzeme = (cep) => tonla(bcMalzeme("hk", cep, 580, { mermer: {}, ek: (Y) => { const P = (c, uv, g, k, o = {}) => isle(Mt({ map: doku(Y(c), { tam: true }), roughness: 0.95, ...o }), "puruzlu", { uv, guc: g, kabart: k, doy: 0.02, dik: false }); return {
  hkDuz: P(tasY(581, 0), [1.3, 1.3], 0.35, 0.8), hkOyuk: P(tasY(582, 1), [1, 1], 0.6, 1.4), hkKal: P(plakaT(583, [[158, 156, 152], [150, 148, 144], [166, 163, 158]], { m: 2.4, sira: 0.42, en: [0.5, 0.8], derz: "#77736d", oyn: 0.1 }), [2.4, 2.4], 0.5, 1), hkKil: P(plakaT(584, [[150, 128, 120], [143, 122, 115], [158, 136, 128]], { m: 1.2, sira: 0.1, en: [0.18, 0.22], derz: "#6c5f59", oyn: 0.08 }), [1.2, 1.2], 0.5, 1), hkMet: Mt({ roughness: 0.6, metalness: 0.3 }) }; } }), ["hkDuz", "hkOyuk", "hkHarc"], [0.66, 0.66, 0.7]);
const TS = T_(["#6a5c56", "#645751", "#71645c", "#6c5f58", "#61554f", "#756760"]), KZ = T_(["#6c5d55", "#66574f", "#73645c"]), AC = T_(["#7e7169", "#786c64", "#867870"]), KU = T_(["#7e766f", "#766e67", "#877f77", "#6f6761"]), TA_ = T_(["#6a6259", "#625a52", "#736b61"]);
const kat = (L, t) => L.map((c) => [c[0] * t, c[1] * t * (t > 1.1 ? 0.95 : 1), c[2] * t * (t > 1.1 ? 0.84 : 0.93)]);
export function hasbekKadi(S) {
  const X = eksen(S, [0, 0], AZ, [0, 0], 0.62), { P, ab, W: V, g, hat } = X, cep = !!S.cep, lr = (a, b, t) => a + (b - a) * t;
  // taban ekseni: kapı yüzüne (e sağa, f dışa)
  const E = (e, f) => [(e + f) * Math.SQRT1_2, (f - e) * Math.SQRT1_2], BN = [[4.8, -24.7], [21.6, -18.6], [25.6, -29.3], [8.7, -35.5]], tb = [[-TB, -TB], [TB, -TB], [TB, TB], [-TB, TB]].map((q) => P(...E(...q)));
  const o = sahneO(S, X, {
    yari: 5, tepe: 12.5, vakit: "sabah", icMalzeme: () => malzeme(cep), icKat: g, merkez: P(0, 0), hedefKay: [0, 0], bakisAyar: { u: 0.3, e: 0.02, d: 13, dik: { s: 0.5, e: 0.02, d: 17 } }, yayDar: [-2, 8], yama: { m: P(0, 0), y: 11 },
    yer: (x, y, h) => { const t = Math.max(0, Math.min(1, (Math.hypot(...ab(x, y)) - 14) / 7)); return lr(g + HZ - 0.2, h, t * t * (3 - 2 * t)); },
    serbest: (x, y) => { const [a, b] = ab(x, y), e = (a - b) * Math.SQRT1_2, f = (a + b) * Math.SQRT1_2; return Math.max(Math.abs(e), Math.abs(f)) < TB + 0.4 ? false : undefined; }, dolu: [tb],
    sil: (z) => { const m = z.m || [99, 99]; return Math.hypot(...m) < 4 || Math.hypot(m[0] - 15.2, m[1] + 27) < 4; }, alan: [], agac: [], yuru: [...P(6, 9), ...P(-3, 11)]
  });
  o.alttan = 1; o.insan = () => []; const v = (e, f, h) => V(...E(e, f), h);
  o.ziyaret = () => [
    { yol: [v(-3.4, 12.6, HZ + 0.1), v(-2.6, 11.2, HZ + 0.1)], bak: V(0, 0, 4.4), ad: "Hasbek Kadı Kümbeti", yazi: "Koyu kesme taştan sekizgen gövde, taş bir taban üstünde yükselir. Kaynağa göre kitâbesi hicrî 580 (1184-85) tarihini ve Aksaray'da öldürülen Mesud Gülzâr'ın adını verir. Fotoğraf iki yüzü gösterir; görünmeyen yüzler aynı düzende, sade bırakıldı." },
    { yol: [v(0.6, 9.2, HZ + 0.1), v(0.3, 7.6, HZ + 0.1)], bak: v(0, 3.8, 2), ad: "Kapı yüzü", yazi: "Kapı alçaktır, üst yarısı demir parmaklıklıdır. Lentonun üstünde yarım daire biçiminde küçük bir kör alınlık vardır. Kitâbe bu fotoğrafta seçilmediği için çizilmedi; içerisi de görülmediği için kapı kapalı bırakıldı." },
    { yol: [V(0.4, 9.6, HZ + 0.1), V(0.2, 8.2, HZ + 0.1)], bak: V(0, 3.8, 3.4), ad: "Kör kemer", yazi: "Her yüzü, iki kademeyle geriye çekilen yuvarlak bir kör kemer çevreler. Taşlar altta iri, üstte küçüktür. Saçaktan inen koyu izler yağmurun taşta bıraktığı lekelerdir." }
  ];
  takimla(S, "hk", o, TS, renk("#6c6058"), 580); const { r, T_: T } = o, { pano, kutu } = T, K8 = kumbetYap(S, X, o, "hk", { n: 8, A, harc: Object.assign(kar(renk("#7d6f62"), 0.95), { kab: { g: 0.013, oran: cep ? 0.1 : 0.3 } }), koyu: 1.2 }), { ton, dq, sira, F, SL, silme, kaval, kulah, delik, parmak, kemerli, kemer, serit, basamak } = K8;
  function yuzler() {
    for (let k = 0; k < 8; k++) {
      const M = F(k), bak = M(0, 3, 40), fk = [0.9, 1.9, 2, 1.7, 1.2, 1, 0.95, 0.9][k], KM = Array.from({ length: 3 }, (_, i) => [TS, KZ, AC].map((L) => kat(L, fk * [0.86, 0.96, 1.22][i]))), sev = (u, h) => { const z = 3.55 + 0.35 * Math.sin(u * 3.1 + k * 2) + (r() - 0.5) * 0.5; return KM[h > z ? 2 : h > 2.3 || h < 0.5 ? (h < 0.5 ? 2 : 0) : 1]; }, K = (u, h) => { const q = r(), Z = sev(u, h); return q < 0.3 ? Z[1] : q < 0.42 ? Z[2] : Z[0]; }, KI = K; 
      const kapi = k === 1, SS = kapi ? [-0.05, 0.42, 0.86, 1.3, 1.64, 2.08, 2.49, 2.72, 2.94, 3.25, 3.73, 4.02, 4.31, 4.72, 5.03, 5.4, 5.77, HB] : SR;
      kemerli(M, bak, { R0: 1.31, R1: 1.12, hs: 4.26, h0: kapi ? 0.42 : 0.5, D0: -0.075, D1: -0.15, SS, K, KI, cb: kat([ton(TS[2])], fk)[0], en: [0.55, 1.25], pay: 0.93, bos: kapi ? [[-0.45, 0.46, 0.38, 1.64], [-0.45, 0.4, 2.49, 2.94]] : [] });
      if (kapi) { // kapı, eşik, lento, kör alınlık
        dq("hkOyuk", [M(-0.45, 0, 0.004), M(0.46, 0, 0.004), M(0.46, 0.42, 0.004), M(-0.45, 0.42, 0.004)], [0.2, 0.2, 0.215], M(0, 0, 9), [[0, 0], [0.9, 0], [0.9, 0.4], [0, 0.4]]); delik(M, -0.45, 0.46, 0.0, 1.64, -0.38, TS[2], { dis: -0.15, dip: 0 }); const KP = renk("#34343a"); kutu("hkMet", M, 0.005, 0, 0.9, 0.86, -0.37, -0.33, KP); kutu("hkKara", M, 0.005, 0.86, 0.9, 0.78, -0.4, -0.37, [0.03, 0.03, 0.03]); parmak("hkMet", M, -0.4, 0.42, 0.88, 1.62, 5, 4, -0.33, 0.009, KP); for (const u of [-0.42, 0.43]) kutu("hkMet", M, u, 0, 0.05, 1.64, -0.36, -0.31, KP);
        { const I = []; for (let j = 0; j <= 20; j++) { const f = PI - (j / 20) * PI; I.push([-0.025 + 0.42 * Math.cos(f), 2.5 + 0.43 * Math.sin(f)]); } const D = -0.15; pano("hkOyuk", M, I, D - 0.2, kat([TS[4]], fk * 0.8)[0]); basamak(M, I, D, D - 0.2, kat([TS[4]], fk * 0.9)[0]); for (let j = 1; j < I.length; j++) for (const s of [0]) { const q = (p) => [p[0], 2.94]; dq("hkOyuk", [M(...I[j - 1], D), M(...I[j], D), M(...q(I[j]), D), M(...q(I[j - 1]), D)], kat([TS[1]], fk)[0], M(0, 2.7, 9), [I[j - 1], I[j], q(I[j]), q(I[j - 1])]); } dq("hkOyuk", [M(0.395, 2.49, D), M(0.4, 2.49, D), M(0.4, 2.94, D), M(0.395, 2.94, D)], kat([TS[1]], fk)[0], M(0, 2.7, 9)); }
        kutu("hkOyuk", M, -0.05, 1.645, 1.9, 0.42, -0.18, -0.1, kat([ton(AC[0])], fk)[0]); }
      const PF = [[0, HB], [0.02, HB + 0.01], [0.02, HB + 0.07], ...kaval(0.03, HB + 0.075, 0.03), [0.03, HB + 0.15], [0.055, HB + 0.18], [0.085, HB + 0.235], [0.085, HB + 0.29], [0.11, HB + 0.3], [0.11, HE], [0.07, HE]]; silme(k, PF, kat([TS[2], AC[1], TS[5], TS[0]], fk));
      kulah(k, { HE, RE: A + 0.09, UC, N: 17, K: () => kat(KU, fk > 1 ? 1.2 : 1), en: [0.4, 0.9], pay: 0.8, ser: 0.07, alt: 0.07 });
      for (let t = 0; t < 3; t++) { const L = [], n = 22, a0 = -SL + 0.02, a1 = SL - 0.02; for (let i = 0; i <= n; i++) L.push([lr(a0, a1, i / n), 3.0 - t * 0.35 + 0.45 * Math.sin(i * 1.7 + k * 3 + t) * r()]); for (let i = n; i >= 0; i--) L.push([lr(a0, a1, i / n), 3.75 + 0.3 * Math.sin(i * 0.6 + k)]); iz(T, "hkIz", M, L, 2.2, 4.1, 0.007 + t * 0.001, { en: 2.8, kay: t * 1.3 + k, c: [0.4, 0.36, 0.32] }); }
      const L = D4(-SL, SL, 0, HB); iz(T, "hkIz", M, L, 0, HB, 0.006, { en: 3.4, kay: k * 1.7, c: [0.6, 0.55, 0.5] }); iz(T, "hkIz", M, L, 0, HB, 0.009, { en: 2.1, kay: k * 2.9 + 1, c: [1.4, 1.3, 1.2] }); iz(T, "hkNem", M, D4(-SL, SL, 0, 1.3), 0, 1.3, 0.007, { en: 4, kay: k });
    }
    S.torna("hkDuz", P(0, 0), [[0.05, g + UC - 0.1], [0.03, g + UC + 0.02], [0.001, g + UC + 0.05]], 8, KU[2]);
  }
  function taban() {
    // kare taş taban: dışa taşan silmeli üst sıra, alt sıra; kapının önünde eşik taşı
    const KS = [[-TB, -TB], [TB, -TB], [TB, TB], [-TB, TB]], ci = (q) => [q[0] * SL * 0 + q[0], q[1]]; for (let i = 0; i < 4; i++) { const p = E(...KS[(i + 1) % 4]), q = E(...KS[i]), m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], a = hat(p, q), M = (() => { const z = ab(...a(0, 0, 1).slice(0, 2)); return Math.hypot(...z) > Math.hypot(...p) - 0.001 && z[0] * m[0] + z[1] * m[1] > m[0] * p[0] + m[1] * p[1] ? a : hat(q, p); })(), l = 2 * TB, bak = M(l / 2, 0, 30);
      sira((u, h, d) => M(u, h, d - 0.16), bak, () => 0.16, () => l - 0.16, [HZ - 0.3, HZ, -0.24], 0, { K: () => TA_, en: [0.5, 1] }); const n = 7, PF = [[-0.16, -0.24], [-0.12, -0.24], [-0.1, -0.2], [-0.03, -0.17], [0, -0.13], [0, -0.03], [-0.03, 0]]; for (let j = 0; j < n; j++) { const c = ton(TA_[j % 3]), u0 = (j * l) / n, u1 = ((j + 1) * l) / n - 0.006; for (let t = 1; t < PF.length; t++) { const [d0, h0] = PF[t - 1], [d1, h1] = PF[t], kk = (u, d) => Math.max(-d, Math.min(l + d, u)), uu = (u, d) => (u < 0.01 ? -d : u > l - 0.01 ? l + d : u); dq("hkOyuk", [M(uu(u0, d0), h0, d0), M(uu(u1, d0), h0, d0), M(uu(u1, d1), h1, d1), M(uu(u0, d1), h1, d1)], c, M(l / 2, t < 5 ? h0 - 3 : h0 + 3, 9), [[u0, t * 0.06], [u1, t * 0.06], [u1, t * 0.06 + 0.06], [u0, t * 0.06 + 0.06]]); } } }
    const N = 10; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const w = TB - 0.03, x0 = lr(-w, w, i / N), x1 = lr(-w, w, (i + 1) / N) - 0.006, y0 = lr(-w, w, j / N), y1 = lr(-w, w, (j + 1) / N) - 0.006; if (Math.max(Math.abs(x0 + x1), Math.abs(y0 + y1)) < 4.6) continue; dq("hkOyuk", [v(x0, y0, 0), v(x1, y0, 0), v(x1, y1, 0), v(x0, y1, 0)], ton(TA_[(i * 3 + j) % 3]), V(0, 0, 90), [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]); } dq("hkHarc", [v(-3.9, -3.9, -0.012), v(3.9, -3.9, -0.012), v(3.9, 3.9, -0.012), v(-3.9, 3.9, -0.012)], kar(TA_[0], 0.6), V(0, 0, 90));
    const M = (u, h, d) => v(u, TB + d, h); kutu("hkOyuk", M, 0.05, HZ, 1.95, 0.52, -0.5, 0.05, ton(AC[1])); kutu("hkOyuk", M, 0.05, HZ - 0.1, 2.3, 0.2, -0.3, 0.13, ton(TA_[0]));
    // yerdeki demir kapak ve çerçevesi
    const HK = (u, f, h) => v(u, f, h); kutu("hkOyuk", (u, h, d) => v(u, TB + 0.68 + d, h), -0.35, HZ - 0.05, 2.9, 0.09, -0.62, 0.62, ton(TA_[1])); const DK = renk("#6b6d71"); dq("hkMet", [HK(-1.7, TB + 0.13, HZ + 0.05), HK(1, TB + 0.13, HZ + 0.05), HK(1, TB + 1.23, HZ + 0.05), HK(-1.7, TB + 1.23, HZ + 0.05)], DK, V(0, 0, 90)); const n = cep ? 26 : 60; for (let i = 0; i <= n; i++) kutu("hkMet", (u, h, d) => v(u, TB + 0.13 + (1.1 * i) / n + d, h), -0.35, HZ + 0.05, 2.7, 0.006, -0.004, 0.004, kar(DK, 0.8)); kutu("hkMet", (u, h, d) => v(u, TB + 0.68 + d, h), -0.35, HZ + 0.05, 0.03, 0.012, -0.55, 0.55, kar(DK, 0.6));
    // bank
    { const z = (u, h, d) => V(-6.2 + u, -0.6 + d, HZ + h), c = renk("#5b4334"), m = renk("#2f3032"); for (const d of [-0.18, -0.06, 0.06, 0.18]) kutu("hkAhsap", z, 0, 0.43, 1.7, 0.035, d - 0.05, d + 0.05, c); for (const h of [0.6, 0.73, 0.86]) kutu("hkAhsap", z, 0, h, 1.7, 0.09, -0.27, -0.235, c); for (const u of [-0.7, 0.7]) { kutu("hkMet", z, u, 0, 0.05, 0.43, -0.22, -0.17, m); kutu("hkMet", z, u, 0, 0.05, 0.43, 0.15, 0.2, m); kutu("hkMet", z, u, 0.39, 0.05, 0.04, -0.24, 0.22, m); kutu("hkMet", z, u, 0.4, 0.05, 0.56, -0.24, -0.21, m); } }
  }
  function cevre() {
    // döşeme: açık levha, sağda kilit taşı
    const dd = (ad, L, h, c) => dq(ad, L.map((q) => v(...q, h)), c, V(0, 0, 90), L); dd("hkKal", [[-13, -10], [13, -10], [13, 5.9], [-13, 5.9]], HZ, [0.72, 0.71, 0.7]); dd("hkKil", [[-13, 6.12], [13, 6.12], [13, 14], [-13, 14]], HZ - 0.02, [0.75, 0.74, 0.74]); for (let u = -13; u < 13; u += 1) kutu("hkDuz", (a, h, d) => v(a, 6.01 + d, h), u + 0.5, HZ - 0.06, 0.99, 0.075, -0.11, 0.11, ton(renk("#a19d97"), 0.04));
    // yapraksız çınar (fotoğraf nisanda çekilmiş)
    const kb = renk("#4b4139"), TR = [-3.05, 4.95], q = (x, y, h) => [TR[0] + x, TR[1] + y, h]; dal(S, "hkAhsap", V, [q(0, 0, HZ - 0.1), q(0.05, -0.05, 1), q(0, -0.05, 2.4), q(0.12, 0, 3.4)], 0.34, 0.24, kb, r, { n: cep ? 9 : 16 }); const ds = (p, y, L, k0, der) => { const L1 = [p]; let c = p, a = y[0], b = y[1]; for (let i = 0; i < 4; i++) { a += (r() - 0.5) * 0.5; b = Math.min(1.45, b + (r() - 0.35) * 0.3); c = [c[0] + (L / 4) * Math.cos(b) * Math.cos(a), c[1] + (L / 4) * Math.cos(b) * Math.sin(a), c[2] + (L / 4) * Math.sin(b)]; L1.push(c); } dal(S, "hkAhsap", V, L1, k0, k0 * 0.42, kar(kb, 0.95), r, { ara: 2, n: k0 > 0.05 ? (cep ? 6 : 9) : 4 }); if (der > 0) for (let i = 1; i < 5; i++) for (const s of i < 4 ? [1] : [1, -1]) ds(L1[i], [a + s * (0.5 + r() * 0.7) * (i % 2 ? 1 : -1), 0.3 + r() * 0.8], L * (0.5 + r() * 0.2), k0 * 0.42, der - 1); }; const n0 = q(0.12, 0, 3.35); for (const [y, L, k0] of [[[2.6, 1.05], 3.4, 0.15], [[0.9, 1.2], 3.6, 0.16], [[-2.2, 0.9], 2.9, 0.12], [[1.7, 0.75], 2.6, 0.1]]) ds(n0, y, L, k0, cep ? 2 : 3); kutu("hkKara", (u, h, d) => V(TR[0] + u, TR[1] + d, h), 0, HZ - 0.02, 1.1, 0.03, -0.55, 0.55, renk("#4a4038"));
    // Kapının sağında, eğik iki ayaklı tanıtım levhası (yazısı okunmadığından boş)
    { const c = [0.035, 0.035, 0.04], x = 3.3, y = 4.7, f = (u, d, h) => v(x + u, y + d, HZ + h); for (const u of [-0.38, 0.38]) cubuk(S, "hkDuz", f(u, 0.75, 0), f(u, 0, 1.5), 0.022, c, 6); cubuk(S, "hkDuz", f(-0.38, 0.75, 0.02), f(0.38, 0.75, 0.02), 0.02, c, 6); const a = [f(-0.44, 0.2, 1.14), f(0.44, 0.2, 1.14), f(0.44, -0.06, 1.66), f(-0.44, -0.06, 1.66)]; S.b("hkDuz").dort(...a, [0, 0, 1, 0, 1, 1, 0, 1], [0.8, 0.8, 0.78]); S.b("hkDuz").dort(...[1, 0, 3, 2].map((i) => a[i]), [0, 0, 1, 0, 1, 1, 0, 1], [0.3, 0.3, 0.3]); }
    // soldaki bina: altta eski katlar, üstte şerit camlı katlar (dükkân yazıları çizilmedi)
    const BE = renk("#b9a78d"), GR = renk("#5b6067"); for (let i = 0; i < 4; i++) { const p = ab(...BN[i]), q = ab(...BN[(i + 1) % 4]), mm = [15.2, -27], U = hat(p, q), z = U(0, 0, 1), M = Math.hypot(z[0] - mm[0], z[1] - mm[1]) > Math.hypot(BN[i][0] - mm[0], BN[i][1] - mm[1]) ? U : hat(q, p), l = M.l, L = [], L2 = []; if (i === 0 || i === 3) { const n = Math.round(l / 3.4), w = l / n; for (const h of [3.9, 7]) for (let j = 0; j < n; j++) L.push([(j + 0.5) * w, h, w - 0.7, 1.9, 3, 1]); for (const h of [10.7, 13.6, 16.5, 19.4]) L2.push([l / 2, h, l - 0.5, 1.7, Math.round(l / 1.3), 1]); } yapiYuz(S, T, "hk", M, 0, l, -1, 10, { c: BE, L, cer: renk("#e2e2df"), ad: "Siva", koyuCam: 0.4 }); yapiYuz(S, T, "hk", M, 0, l, 10, 22, { c: GR, L: L2, cer: renk("#3c4046"), ad: "Beton", koyuCam: 0.5 }); for (const h of [10.05, 12.7, 15.6, 18.5, 21.6]) kutu("hkBeton", M, l / 2, h, l + 0.9, 0.35, -0.2, 0.45, renk("#6a6f76")); if (i === 0) kutu("hkBoya", M, l / 2, 2.7, l, 0.5, 0, 1.3, renk("#8d3a40")); } S.b("hkBeton").duz(BN, null, g + 22, renk("#77736d"));
  }
  o.yap = () => { const bos = (x, y) => Math.hypot(...ab(x, y)) < 12; aralikAc(S, o, bos); bosalt(S, o, [[-13, 13, -13, 14]]); ayikla(S, o, (x, y) => Math.hypot(...ab(x, y)) > 15); yolBosalt(S, bos); yuzler(); taban(); cevre(); };
  return o;
}
