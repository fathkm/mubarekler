// GEVHER NESÎBE SULTAN TÜRBESİ (Kayseri): Çifte Medrese'nin içinde sekizgen gövdeli, sekiz yüzlü taş külahlı kümbet; fotoğraf doğu duvarının dışından çekilmiş.
// Dayanak: Dick Osseman'ın Commons'taki tek fotoğrafı ve haritadaki medrese izi. Kamera kasnak ve külaha göre çözüldü; fotoğraftaki duvar kümbetin bir yüzüne
// tam koşut çıkar, haritadaki doğu duvarıyla da yönü ve yeri bir metre içinde uyuşur.
// Tahminler: duvarın ardında kalan her şey (gövdenin altı, medresenin çatısı ve öteki duvarları). Kitâbe kuşağı okunamadığı için boş bırakıldı.
// Yerel eksen: kümbetin ortası (0, 0); b payandalı yüze. Duvar ekseni: u duvar boyunca kuzeye, d kümbetin ortasından dışa (duvar yüzü d = 4.03).
import { kar, PI, aralikAc } from "./cimcime-ortak.js";
import { eksen, sahneO, takimla, bosalt } from "./sahabe-ortak.js";
import { D4 } from "./vezir-ortak.js";
import { ayikla } from "./fatma-hanim-ortak.js";
import { isle } from "./foto.js";
import { doku } from "./dokular.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { bcMalzeme, iz, plakaT, yolBosalt, kumbetYap, inceTas } from "./bulut-c-ortak.js";


const AZ = 121.3, A = 3.13, HB = 7.45, HW = 7.69, HE = 7.99, UC = 14.18, DW = 4.03, HD = 4.82, HU = 5.17;
const malzeme = (cep) => bcMalzeme("gn", cep, 1206, { mermer: {}, ek: (Y) => { const P = (c, uv, g, k, o = {}) => isle(Mt({ map: doku(Y(c), { tam: true }), roughness: 0.95, ...o }), "puruzlu", { uv, guc: g, kabart: k, doy: 0.02, dik: false }); return {
  gnDuz: P(inceTas(1207), [1.5, 1.5], 0.25, 0.7), gnOyuk: P(inceTas(1208, 0.5), [1.6, 1.6], 0.4, 1.2), gnKal: P(plakaT(1209, [[158, 154, 148], [150, 147, 142], [166, 161, 154]], { m: 2.4, sira: 0.5, en: [0.6, 1], derz: "#7b7770", oyn: 0.08 }), [2.4, 2.4], 0.5, 1) }; } });
const TS = T_(["#959289", "#908d84", "#9a978f", "#938f87", "#8d8a82"]), PM = T_(["#9a9188", "#978d84", "#9d958c"]), KL = T_(["#9fa09d", "#999a97", "#a6a7a3", "#949592", "#a09f9a"]), DV = T_(["#64615c", "#5f5c57", "#6a6761", "#5b5853", "#625f5a"]), DK = T_(["#5b5751", "#5f5b54", "#57534d"]), AC = T_(["#8d8a80", "#86827a", "#949085"]);

export function gevherNesibe(S) {
  const X = eksen(S, [-7.67, -1.84], AZ, [16, 22], 0.05), { P, ab, W: V, g, hat } = X, cep = !!S.cep, lr = (a, b, t) => a + (b - a) * t, q2 = Math.SQRT1_2;
  const E = (u, d) => [(u + d) * q2, (d - u) * q2], v = (u, d, h) => V(...E(u, d), h), ud = (x, y) => { const [a, b] = ab(x, y); return [(a - b) * q2, (a + b) * q2]; };
  const DIS = [[-14.45, DW], [25.6, DW], [25.6, -12.6], [17.45, -12.6], [17.45, -31.5], [25.5, -31.5], [25.5, -64.1], [-14.45, -64.1]], AV = [[-5.45, -12.35, 8.2, -5.55], [-5.35, -46.2, 9.75, -31.85]];
  const icte = (u, d, p = 0) => u > -14.45 - p && u < 25.6 + p && d < DW + p && d > -64.1 - p;
  const o = sahneO(S, X, {
    yari: 7, tepe: 14.2, vakit: "ogle", icMalzeme: () => malzeme(cep), icKat: g, merkez: P(0, 0), hedefKay: [0, 0], bakisAyar: { u: -0.12, e: 0.02, d: 18, dik: { s: 0.05, e: 0.03, d: 24 } }, yayDar: [-4, 4], yama: { m: P(...E(4, 12)), y: 22 },
    yer: (x, y, h) => { const [u, d] = ud(x, y), q = Math.max(-26 - u, u - 34, d - 24, -70 - d, 0) / 12, t = Math.min(1, q); return lr(g - 0.1, h, t * t * (3 - 2 * t)); },
    serbest: (x, y) => { const [u, d] = ud(x, y); return icte(u, d, 0.5) ? false : undefined; },
    dolu: [DIS.map((q) => P(...E(...q)))], sil: (z) => { const m = z.m || [99, 99]; return icte(...ud(...m)); }, alan: [], agac: [["servi", ...P(...E(2.7, DW + 1.7)), 1.5], ["cinar", ...P(...E(17, DW + 9)), 0.65], ["cam", ...P(...E(-24, DW + 1)), 0.6]], yuru: [...P(...E(-16, 11)), ...P(...E(2, 14))]
  });
  o.alttan = 1; o.insan = () => []; o.kamBos = (x, y) => { const [u, d] = ud(x, y); return icte(u, d, 0.6) ? undefined : g + 1.4; };
  o.ziyaret = () => [
    { yol: [v(-18, DW + 7.2, 0.05), v(-17, DW + 6.2, 0.05)], bak: V(0, 0, 8), ad: "Gevher Nesîbe Sultan Türbesi", yazi: "Türbe, Çifte Medrese diye bilinen yapının içindedir; dışarıdan yalnız kasnağın üstü ve taş külahı görünür. Medrese ile şifahane, kaynağa göre hicrî 602 (1205-1206) tarihlidir." },
    { yol: [v(-7.5, DW + 10, 0.05), v(-6.4, DW + 9, 0.05)], bak: V(0, 0, 9.4), ad: "Sekiz yüzlü külah", yazi: "Külah, saçak silmesinin üstünden tek parça hâlinde sivrilir. Önde yarım yuvarlak bir payanda, sağdaki yüzde dar bir mazgal pencere vardır." },
    { yol: [v(-3.2, DW + 9.5, 0.05), v(-2.8, DW + 8.8, 0.05)], bak: V(0, 2, 7.4), ad: "Kitâbe kuşağı", yazi: "Kaynağa göre saçağın altındaki kuşakta besmele ile Âyetü'l-kürsî yazılıdır. Fotoğrafta harfler güvenle okunamadığı için kuşak burada boş bırakıldı." },
    { yol: [v(-10.5, DW + 5, 0.05), v(-9.6, DW + 4.2, 0.05)], bak: v(-8, DW, 3.4), ad: "Medresenin doğu duvarı", yazi: "Yenilenmiş açık renkli taşlar ve taş çörtenler fotoğraftaki yerindedir. Türbenin alt bölümü ve içi görülmediği için çizilmedi; medresenin öteki duvarları ve çatısı yaklaşık çizildi." }
  ];
  takimla(S, "gn", o, TS, renk("#a9a299"), 1206); const { r, T_: T } = o, { pano, kutu } = T, HRC = kar(renk("#8f8a82"), 0.55), K8 = kumbetYap(S, X, o, "gn", { n: 8, A, harc: HRC, koyu: 1.1 }), { ton, dq, sira, F, SL, silme, kaval, delik } = K8;
  const SR = [4.4, 4.85, 5.27, 5.69, 6.1, 6.46, 6.8, 7.11, HB];
  function govde() {
    for (let k = 0; k < 8; k++) {
      const M = F(k), bak = M(0, 5, 40), K = (u, h) => (k === 0 && u > 0.6 && h > 6 && h < 6.9 ? (r() < 0.75 ? PM : TS) : r() < 0.08 ? PM : TS), oy = k === 1 ? [[-0.42, 0.74, 6.1, 7.11]] : [];
      sira(M, bak, () => -SL, () => SL, SR, 0, { K, bos: oy, en: [0.36, 0.8], pay: 0.75 });
      // boş kitâbe kuşağı: hafif gömük zemin, ince çerçeve
      { const w = SL - 0.035; sira(M, bak, () => -SL, () => SL, [HB, HW], -0.012, { K: () => TS, en: [0.6, 1.2], pay: 0.6 }); for (const [a, b, h0, h1] of [[-SL, -w, HB, HW], [w, SL, HB, HW]]) kutu("gnDuz", M, (a + b) / 2, h0, b - a, h1 - h0, -0.02, 0.002, ton(TS[1])); kutu("gnDuz", M, 0, HB - 0.012, 2 * SL, 0.02, -0.02, 0.004, ton(TS[2])); }
      silme(k, [[0, HW - 0.01], [0.035, HW], [0.06, HW + 0.05], [0.06, HW + 0.1], ...kaval(0.045, HW + 0.105, 0.02), [0.05, HW + 0.15], ...kaval(0.07, HW + 0.155, 0.018), [0.09, HW + 0.2], [0.17, HW + 0.225], [0.17, HE]], [KL[1], KL[3], KL[0]], { ad: "gnDuz", par: 3 });
      if (k === 1) { // gömük yüz ve mazgal pencere
        const D = -0.09; for (const [u, z] of [[-0.42, 1], [0.74, -1]]) dq("gnOyuk", [M(u, 6.1, 0), M(u, 6.1, D), M(u, 7.11, D), M(u, 7.11, 0)], TS[3], M(u + z, 6.6, 0)); dq("gnOyuk", [M(-0.42, 7.11, 0), M(0.74, 7.11, 0), M(0.74, 7.11, D), M(-0.42, 7.11, D)], kar(TS[3], 0.7), M(0.1, 6, 0)); dq("gnOyuk", [M(-0.42, 6.1, 0), M(0.74, 6.1, 0), M(0.74, 6.1, D), M(-0.42, 6.1, D)], TS[3], M(0.1, 9, 0)); sira(M, bak, () => -0.42, () => 0.74, [6.1, 6.46, 6.8, 7.11], D, { K: () => TS, bos: [[0.5, 0.7, 6.46, 7.11]], en: [0.35, 0.7] }); delik(M, 0.5, 0.7, 6.46, 7.11, -0.6, TS[3], { dis: D }); }
      K8.kulah(k, { HE, RE: A + 0.15, UC, N: 18, K: () => (r() < 0.05 ? PM : KL), en: [0.35, 0.85], pay: 0.8, ser: 0.02, KS: KL, uc: 0.05 });
      const L = D4(-SL, SL, 5.2, HB); iz(T, "gnNem", M, D4(-SL, SL, 5.2, HW), 5.2, HW, 0.008, { en: 2.3, kay: k * 0.7 }); iz(T, "gnIz", M, L, 5.2, HB, 0.006, { en: 3, kay: k * 1.3, c: [0.9, 0.88, 0.86] });
    }
    S.torna("gnDuz", P(0, 0), [[0.05, g + UC - 0.09], [0.045, g + UC - 0.02], [0.015, g + UC + 0.03], [0, g + UC + 0.035]], 8, KL[1]);
    // yarım yuvarlak payanda, tepesi duvara doğru yükselen yarım koni
    const M = F(0), uc = -0.05, R = 0.42, n = cep ? 9 : 16, hs = 7.17, p = (f, h) => M(uc - R * Math.cos(f), h, R * Math.sin(f)); for (let j = 1; j < SR.length; j++) { const h0 = SR[j - 1], h1 = Math.min(hs, SR[j]); if (h0 >= hs) break; let i = 0; while (i < n) { const m = Math.min(n - i, 3 + Math.floor(r() * 5)), c = ton(r() < 0.5 ? PM[j % 3] : TS[2]); for (let q = 0; q < m; q++) { const f0 = ((i + q) / n) * PI, f1 = ((i + q + 1) / n) * PI, fm = (f0 + f1) / 2; dq("gnOyuk", [p(f0, h0 + 0.004), p(f1, h0 + 0.004), p(f1, h1 - 0.004), p(f0, h1 - 0.004)], c, M(uc - 30 * Math.cos(fm), h0, 30 * Math.sin(fm)), [[f0 * R, h0], [f1 * R, h0], [f1 * R, h1], [f0 * R, h1]]); } i += m; } } S.torna("gnHarc", P(uc, A), [[R - 0.006, g + 4.4], [R - 0.006, g + hs]], 24, HRC); for (let i = 0; i < n; i++) { const f0 = (i / n) * PI, f1 = ((i + 1) / n) * PI, fm = (f0 + f1) / 2, t = M(uc + 0.03, 7.43, 0.02); dq("gnOyuk", [p(f0, hs), p(f1, hs), t, t], ton(TS[2], 0.03), M(uc - 20 * Math.cos(fm), 20, 20 * Math.sin(fm)), [[f0 * R, 0], [f1 * R, 0], [f1 * R, 0.45], [f0 * R, 0.45]]); }
  }
  function medrese() {
    const M = (u, h, d) => v(u, DW + d, h), bak = M(4, 3, 60), SD = [-0.4, 0.05, 0.42, 0.78, 1.1, 1.44, 1.8, 2.12, 2.44, 2.76, 3.08, 3.38, 3.67, 3.87, 4.13, 4.42, 4.66, HD], yeni = (u, h) => (h > 3.4 && h < 3.6 && u < -9.3) || (h > 3.1 && h < 3.38 && u < -10.9) || (h < 3.1 && u < -7.8 && r() < 0.86 - Math.max(0, 2.6 - h) * 0.3) || (h > 3.85 && h < 4.05 && u > -11 && u < -9.9), D = 4.42;
    sira(M, bak, () => -14.45, () => 25.6, SD, 0, { K: (u, h) => (yeni(u, h) ? AC : r() < 0.3 ? DK : DV), en: [0.38, 0.85], pay: 0.88, bos: [[-5.52, -5.16, D, 4.66]] }); /* harpuşta altındaki derin gölge */ dq("gnOyuk", [M(-14.45, HD - 0.1, 0.012), M(25.6, HD - 0.1, 0.012), M(25.6, HD, 0.012), M(-14.45, HD, 0.012)], kar(DK[0], 0.4), bak, [[0, 0], [40, 0], [40, 0.1], [0, 0.1]]);
    delik(M, -5.52, -5.16, D, 4.66, -0.5, DK[0]); for (const u of [-5.67, -5.05]) kutu("gnOyuk", M, u, D, 0.22, 0.24, -0.02, 0.012, ton(AC[2]));
    // harpuşta: eğik alınlı taş sırası
    for (const [u, z] of [[-14.45, -1], [25.6, 1]]) dq("gnOyuk", [M(u, HD, 0.02), M(u, HU - 0.09, 0.13), M(u, HU, 0.11), M(u, HU, -0.6), M(u, HD, -0.6)].slice(0, 4), DK[0], M(u + z * 9, 5, 0)); for (let u = -14.45; u < 25.55; ) { const e = Math.min(25.6, u + 0.7 + r() * 0.5), a = u + 0.004, b = e - 0.004, c = ton(DK[Math.floor(r() * 3)]), uv = [[a, 0], [b, 0], [b, 0.3], [a, 0.3]]; dq("gnOyuk", [M(a, HD, 0.02), M(b, HD, 0.02), M(b, HU - 0.09, 0.2), M(a, HU - 0.09, 0.2)], c, M(u, 3, 9), uv); dq("gnOyuk", [M(a, HU - 0.09, 0.2), M(b, HU - 0.09, 0.2), M(b, HU, 0.18), M(a, HU, 0.18)], c, M(u, 5, 9), uv); dq("gnOyuk", [M(a, HU, 0.18), M(b, HU, 0.18), M(b, HU, -0.6), M(a, HU, -0.6)], c, M(u, 90, 0), uv); u = e; } dq("gnHarc", [M(-14.45, HD - 0.05, 0.005), M(25.6, HD - 0.05, 0.005), M(25.6, HU - 0.02, 0.1), M(-14.45, HU - 0.02, 0.1)], DK[0], M(4, 4, 90));
    // çörtenler: yuvarlak gövde, ucu açık renk
    for (const u of [-5.36, -13.95, 4.2, 14]) { const n = 12, z = (f, d) => M(u + 0.13 * Math.cos(f), 4.34 - d * 0.02 + 0.13 * Math.sin(f), d); for (const [d0, d1, c] of [[-0.05, 0.42, DK[1]], [0.42, 0.62, AC[0]]]) for (let i = 0; i < n; i++) { const f0 = (i / n) * 2 * PI, f1 = ((i + 1) / n) * 2 * PI, fm = (f0 + f1) / 2; dq("gnOyuk", [z(f0, d0), z(f1, d0), z(f1, d1), z(f0, d1)], kar(c, 0.95 + r() * 0.1), M(u + 9 * Math.cos(fm), 4.3 + 9 * Math.sin(fm), 0.3), [[f0 * 0.13, d0], [f1 * 0.13, d0], [f1 * 0.13, d1], [f0 * 0.13, d1]]); } for (let i = 0; i < n; i++) dq("gnOyuk", [M(u, 4.33, 0.6), z((i / n) * 2 * PI, 0.62), z(((i + 1) / n) * 2 * PI, 0.62), M(u, 4.33, 0.6)], DK[0], M(u, 4.3, 9)); }
    iz(T, "gnIz", M, D4(-14.4, 25.5, 2.2, HD), 2.2, HD, 0.006, { en: 5, c: [0.8, 0.79, 0.78] }); iz(T, "gnNem", M, D4(-14.4, 25.5, 0, 1.4), 0, 1.4, 0.007, { en: 5 });
    // öteki dış duvarlar ve avlu yüzleri (yaklaşık)
    const yz = (p, q, c0, h1 = HU) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]), m = Math.ceil(L / 1.1), nx = -(q[1] - p[1]) / L, ny = (q[0] - p[0]) / L, H = [-0.2, 0.7, 1.6, 2.5, 3.4, 4.3, h1]; for (let i = 0; i < m; i++) for (let j = 1; j < H.length; j++) { const a = [lr(p[0], q[0], i / m), lr(p[1], q[1], i / m)], b = [lr(p[0], q[0], (i + 1) / m), lr(p[1], q[1], (i + 1) / m)]; dq("gnOyuk", [v(...a, H[j - 1]), v(...b, H[j - 1]), v(...b, H[j]), v(...a, H[j])], ton(c0[(i * 3 + j) % 3], 0.05), v(a[0] + nx * 40, a[1] + ny * 40, 3), [[(L * i) / m, H[j - 1]], [(L * (i + 1)) / m, H[j - 1]], [(L * (i + 1)) / m, H[j]], [(L * i) / m, H[j]]]); } };
    for (let i = 1; i < DIS.length; i++) yz(DIS[(i + 1) % DIS.length], DIS[i], DV);
    for (const [u0, d0, u1, d1] of AV) { const C = [[u0, d0], [u1, d0], [u1, d1], [u0, d1]]; for (let i = 0; i < 4; i++) yz(C[i], C[(i + 1) % 4], AC, HD); dq("gnKal", C.map((q) => v(...q, 0.02)), [0.8, 0.8, 0.8], V(0, 0, 90), C); }
    // düz dam: avluların çevresinde dikdörtgen parçalar
    const h = HU - 0.12, dam = (u0, u1, d0, d1) => { const m = Math.ceil((u1 - u0) / 3), k = Math.ceil((d1 - d0) / 3); for (let i = 0; i < m; i++) for (let j = 0; j < k; j++) { const a = lr(u0, u1, i / m), b = lr(u0, u1, (i + 1) / m), c = lr(d0, d1, j / k), e = lr(d0, d1, (j + 1) / k); dq("gnOyuk", [v(a, c, h), v(b, c, h), v(b, e, h), v(a, e, h)], ton(DV[(i + j) % 5], 0.03), v(a, c, 90), [[a, c], [b, c], [b, e], [a, e]]); } }; const [A1, A2] = AV; dam(-14.45, 25.6, A1[3], DW - 0.4); dam(-14.45, A1[0], A1[1], A1[3]); dam(A1[2], 25.6, A1[1], A1[3]); dam(-14.45, 17.45, A2[3], A1[1]); dam(-14.45, A2[0], A2[1], A2[3]); dam(A2[2], 17.45, A2[1], A2[3]); dam(-14.45, 17.45, -64.1, A2[1]); dam(17.45, 25.5, -64.1, -31.5);
  }
  function cevre() {
    dq("gnKal", [v(-17, DW - 0.1, 0), v(28, DW - 0.1, 0), v(28, 22, 0), v(-17, 22, 0)], [0.86, 0.85, 0.83], V(0, 0, 90), [[-17, 0], [28, 0], [28, 18], [-17, 18]]); dq("gnKal", [v(-26, DW - 12, -0.01), v(-17, DW - 12, -0.01), v(-17, 22, -0.01), v(-26, 22, -0.01)], [0.86, 0.85, 0.83], V(0, 0, 90), [[-26, -12], [-17, -12], [-17, 18], [-26, 18]]);
  }
  o.yap = () => { const bos = (x, y) => { const [u, d] = ud(x, y); return (u > -26 && u < 29 && d > -8 && d < 22.5) || icte(u, d, 2); }; aralikAc(S, o, bos); bosalt(S, o, [[-17, 24, -17, 24]]); ayikla(S, o, (x, y) => !bos(x, y)); yolBosalt(S, bos, { ot: 1 }); govde(); medrese(); cevre(); };
  return o;
}
