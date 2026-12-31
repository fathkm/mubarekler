// ŞEYH İBRÂHİM TENNÛRÎ TÜRBESİ (Kayseri): altıgen kesme taş gövde, üstünde altı yüzlü taş külah; doğusunda Şeyh Camii.
// Dayanak: Dick Osseman'ın Commons'taki tek fotoğrafı ve haritadaki izler. Kamera altıgen gövdeye göre çözüldü (külahın ucu 2 piksel sapıyor);
// arkadaki iş hanı ve soldaki cami duvarı haritadaki yerlerine oturuyor. Tahminler: görünmeyen dört yüz, caminin çatısı ve arkası.
// Yerel eksen: orta (0, 0); b niş yüzüne, a bakanın sağına; h yukarı (0 = gövdenin dibi).
import { cubuk } from "./hudayi.js";
import { kar, PI, aralikAc } from "./cimcime-ortak.js";
import { eksen, sahneO, takimla, bosalt } from "./sahabe-ortak.js";
import { D4 } from "./vezir-ortak.js";
import { ayikla } from "./fatma-hanim-ortak.js";
import { isle } from "./foto.js";
import { doku, tuval } from "./dokular.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { bcMalzeme, iz, yolBosalt, yapiYuz, kumbetYap } from "./bulut-c-ortak.js";
import { tasY, tonla } from "./bulut-c-cevre.js";

const A = 2.98, HB = 3.96, HE = 4.25, UC = 8.66, AZ = 338;
const SR = [-0.35, 0.5, 1.12, 1.55, 1.98, 2.5, 2.92, 3.3, 3.62, HB];
const YAZI = ["ŞEYH İBRAHİM TENNURİ TÜRBESİ", "AKŞEMSEDDİN'İN FATİH SULTAN MEHMET", "İLE BİRLİKTE MÜRİDİ OLUP,KAYSERİ'DE", "ONUN HALİFESİ İKEN 1482 YILINDA", "VEFATETMİŞTİR (KADDESELLÂHÜ SIRRAHU)", "TÜRBEYİ II.BAYEZİD 1484 YILINDA", "YAPTIRMIŞTIR"];
function levhaT() {
  const W = 1536, H = 532, [c, x] = tuval(W, H); x.fillStyle = "#eef0ee"; x.fillRect(0, 0, W, H); x.textAlign = "center"; x.textBaseline = "middle"; YAZI.forEach((t, i) => { x.font = `bold ${i ? 58 : 76}px "DejaVu Sans Condensed","Arial Narrow",Arial,sans-serif`; x.fillStyle = i ? "#33403c" : "#2f5a48"; const y = i ? 70 + i * 68 : 52, w = Math.min(x.measureText(t).width, i ? 1090 : 1250); x.fillText(t, W / 2, y, w); });
  // iki yanda kırmızı çiçek dalı
  for (const s of [0.075, 0.925]) { const X = s * W; x.strokeStyle = "#5f7f52"; x.lineWidth = 7; x.beginPath(); x.moveTo(X, 360); x.quadraticCurveTo(X - 14, 280, X, 200); x.moveTo(X - 5, 300); x.quadraticCurveTo(X - 34, 270, X - 40, 225); x.moveTo(X - 5, 310); x.quadraticCurveTo(X + 28, 280, X + 38, 235); x.stroke(); for (const [u, v] of [[0, 180], [-42, 212], [40, 220]]) { x.fillStyle = "#b8474a"; for (let i = 0; i < 6; i++) { const f = (i / 6) * 2 * PI; x.beginPath(); x.arc(X + u + 13 * Math.cos(f), v + 13 * Math.sin(f), 11, 0, 7); x.fill(); } x.fillStyle = "#e9d3b8"; x.beginPath(); x.arc(X + u, v, 6, 0, 7); x.fill(); } } return c;
}
const malzeme = (cep) => tonla(bcMalzeme("stc", cep, 887, { mermer: {}, ek: (Y) => { const P = (c, uv, g, k, o = {}) => isle(Mt({ map: doku(Y(c), { tam: true }), roughness: 0.95, ...o }), "puruzlu", { uv, guc: g, kabart: k, doy: 0.02, dik: false }); return {
  stcDuz: P(tasY(888, 0), [1.3, 1.3], 0.35, 0.8), stcOyuk: P(tasY(889, 1), [1, 1], 0.6, 1.3), stcMet: Mt({ roughness: 0.55 }), stcLev: Mt({ map: doku(Y(levhaT())), roughness: 0.6 }) }; } }), ["stcDuz", "stcOyuk", "stcHarc"], [1.3, 1.1, 0.86]);
const TS = T_(["#65676c", "#616367", "#6a6d71", "#67696d", "#6d7075", "#5e6064"]), KZ = T_(["#686668", "#646364", "#6c6a6c"]), AC = T_(["#7d848b", "#858c94", "#777d83"]), YO = T_(["#586544", "#5f6d47", "#525e43"]), KU = T_(["#6a737e", "#626a76", "#747f8a", "#828d9a", "#5b636d"]), KA = T_(["#a0afbf", "#acbbcb", "#95a2b3"]);
const cekirdek = (u, h, s) => { const q = Math.sin(u * 12.9898 + h * 78.233 + s * 37.7) * 43758.5453; return q - Math.floor(q); };

export function seyhIbrahimTennuri(S) {
  const X = eksen(S, [0, 0], AZ, [0, 0], 0.05), { P, ab, W: V, g, hat } = X, cep = !!S.cep;
  // cami: haritadaki dört köşe (yerel metre) ve iş hanı
  const CM = [[1, 15.3], [4.8, -2.7], [19.6, 0.4], [15.8, 18.4]], IH = [[4.7, -31.5], [10.1, -17.2], [22.1, -21.8], [16.7, -36]], ic = (L, x, y) => { let t = false; for (let i = 0, j = 3; i < 4; j = i++) if (L[i][1] > y !== L[j][1] > y && x < ((L[j][0] - L[i][0]) * (y - L[i][1])) / (L[j][1] - L[i][1]) + L[i][0]) t = !t; return t; };
  const o = sahneO(S, X, {
    yari: 4, tepe: 8.7, vakit: "ogle", icMalzeme: () => malzeme(cep), icKat: g, merkez: P(0, 0), hedefKay: [0, 0], bakisAyar: { u: 0.36, e: 0.02, d: 13.2, dik: { s: 0.36, e: 0.02, d: 14 } }, yayDar: [-4, 6], yama: { m: P(0, 0), y: 9 },
    serbest: (x, y) => (Math.hypot(...ab(x, y)) < 3.9 || ic(CM, x, y) ? false : undefined),
    dolu: [Array.from({ length: 6 }, (_, k) => { const f = ((k + 0.5) * PI) / 3, q = A / Math.cos(PI / 6); return P(q * Math.sin(f), q * Math.cos(f)); }).reverse(), CM],
    sil: (z) => { const m = z.m || [99, 99]; return Math.hypot(...m) < 3 || Math.hypot(m[0] - 10.3, m[1] - 7.9) < 4 || Math.hypot(m[0] - 13.4, m[1] + 26.6) < 4; }, alan: [], agac: [], yuru: [...P(3, 8), ...P(-5, 9)]
  });
  o.alttan = 1; o.insan = () => [];
  o.ziyaret = () => [
    { yol: [V(5.2, 10.6, 0.1), V(4.2, 9.4, 0.1)], bak: V(0, 0, 3.6), ad: "Şeyh İbrâhim Tennûrî Türbesi", yazi: "Kesme taştan altıgen bir gövde, üstünde altı yüzlü taş külah. Türbe, kaynağa göre Tennûrî'nin yaptırdığı söylenen Şeyh Camii'nin batısındadır. Fotoğraf iki yüzü gösterir; öteki dört yüz sade bırakıldı." },
    { yol: [V(0.9, 7.4, 0.1), V(0.5, 6.6, 0.1)], bak: V(0.1, 3, 2.1), ad: "Niş yüzü", yazi: "Duvardan hafif çıkan taş çerçevenin içinde parmaklıklı pencere, dört küçük kemerli bir taş kuşak ve küçük bir taş levha vardır. Levhanın yazısı fotoğrafta okunmadığı için boş bırakıldı. Üstteki tabela türbeyi 1484'te II. Bayezid'in yaptırdığını yazar." },
    { yol: [V(6.4, 5.4, 0.1), V(5.7, 4.6, 0.1)], bak: V(2.5, 1.5, 2.2), ad: "Pencereli yüz", yazi: "Bu yüzde altta ve üstte birer parmaklıklı pencere vardır. İçerisi fotoğrafta görünmediği için çizilmedi. Saçak altındaki ve külahtaki yeşil lekeler taşın üstünde biten yosundur." }
  ];
  takimla(S, "stc", o, TS, renk("#7d766f"), 887); const { r, T_: T } = o, { sec, pano, kutu } = T, K6 = kumbetYap(S, X, o, "stc", { n: 6, A, harc: kar(renk("#8a847c"), 0.85), koyu: 1.24 }), { ton, dq, sira, F, SL, silme, kaval, kulah, delik, parmak, serit } = K6, DM = renk("#dfe0dd"), KO = renk("#4f4d4e");
  const bosYaz = [1, 1, 1];
  function pencere(M, u0, u1, h0, h1, nu, nh, c) { delik(M, u0, u1, h0, h1, -0.3, c); parmak("stcMet", M, u0 + 0.015, u1 - 0.015, h0 + 0.015, h1 - 0.015, nu, nh, -0.05, 0.009, kar(DM, 0.72)); }
  function yuzler() {
    const PC = { 0: [[-0.5, 0.8, 0.02, 2.5]], 1: [[-0.25, 0.35, 0.22, 1.07], [-0.19, 0.23, 2.46, 3.08]] };
    for (let k = 0; k < 6; k++) {
      const M = F(k), bak = M(0, 3, 40), bos = PC[k] || [], K = (u, h) => { const q = r(); if (k === 0 && ((h > 3.3 && u > -0.95 && u < -0.3) || (h > 3.62 && u > 0.25 && u < 0.95))) return YO; if (k === 1 && ((h > 3.62 && u < -0.3) || (h > 3.3 && h < 3.62 && u > 0.3 && u < 0.8))) return YO; if (k < 2 && h > 2.9 && (k ? -u : u) > SL - 0.5) return AC; if (h < 0.5) return q < 0.45 ? AC : TS; if (k === 1 && u < -0.7 && h > 3.3) return AC; return q < 0.16 ? AC : q < 0.45 ? KZ : q < 0.5 && h > 2.5 ? YO : TS; };
      const SS = k === 1 ? [-0.35, 0.22, 0.6, 1.07, 1.55, 1.98, 2.46, 2.76, 3.08, 3.36, 3.65, HB] : k === 0 ? [-0.35, 0.02, 0.5, 1.12, 1.55, 1.98, 2.5, 2.92, 3.3, 3.62, HB] : SR; sira(M, bak, () => -SL, () => SL, SS, 0, { K, bos, en: [0.42, 0.95], pay: 0.92 });
      const PF = [[0, HB], [0.012, HB + 0.004], ...kaval(0.014, HB + 0.01, 0.028), [0.02, HB + 0.075], [0.035, HB + 0.1], [0.07, HB + 0.13], [0.092, HB + 0.16], [0.092, HE], [0.06, HE]]; silme(k, PF, [TS[2], AC[2], TS[4], KZ[0]]);
      kulah(k, { HE, RE: A + 0.075, UC, N: 15, K: (u, h) => { const q = r(); return h < HE + 0.9 && q < 0.16 ? YO : q < 0.3 ? KA : q < 0.42 ? AC : KU; }, en: [0.35, 0.85], pay: 0.75, alt: 0.06 });
    }
    // saçaktan inen yağmur izleri ve etekteki nem
    for (let k = 0; k < 6; k++) { const M = F(k), L = D4(-SL, SL, 0, HB); iz(T, "stcIz", M, L, 0, HB, 0.006, { en: 3.6, kay: k * 1.7, c: [0.8, 0.8, 0.8] }); { const kb = [[-SL, -SL + 0.16], [SL - 0.13, SL]]; for (const [a, b] of kb) iz(T, "stcIz", M, D4(a, b, 0.5, HB), 0, HB, 0.009, { en: 0.9, kay: k, c: [3, 2.9, 2.8] }); } iz(T, "stcIz", M, L, 0, HB, 0.008, { en: 2.3, kay: k * 2.9 + 1, c: [1, 1, 1] }); iz(T, "stcNem", M, D4(-SL, SL, 0, 1.3), 0, 1.3, 0.007, { en: 4, kay: k }); }
    // külahta derzlerden taşmış, düzensiz kireç harcı
    for (let k = 0; k < 6; k++) for (let i = 0; i < (cep ? 24 : 70); i++) { const q = (h) => 1 - (h - HE) / (UC - HE), R = A + 0.075, sr = Math.floor(Math.pow(r(), 1.5) * 13), dh = (UC - HE) / 15, h0 = HE + sr * dh + (r() < 0.6 ? -0.035 : 0.05), w = 0.12 + r() * 0.5, b = 0.03 + r() * 0.09, u = (r() * 2 - 1) * (R * q(h0 + b) * K6.TN - w / 2), M = (a, h) => V(...K6.don(k, a, R * q(h) + 0.007), h), L = []; if (Math.abs(u) + w / 2 > R * q(h0 + b) * K6.TN) continue; for (let j = 0; j < 14; j++) { const f = (j / 14) * 2 * PI, z = 0.7 + r() * 0.5; L.push([u + (w / 2) * z * Math.sign(Math.cos(f)) * Math.sqrt(Math.abs(Math.cos(f))), h0 + b / 2 + (b / 2) * z * Math.sin(f)]); } pano("stcHarc", M, L, 0, kar(renk("#7d7a78"), 0.8 + r() * 0.5)); }
    // niş yüzü: iki kademeli taş çerçeve, koyu söveler, kuşak, boş levha, iki çıkıntı
    const M = F(0), [n0, n1] = [-0.5, 0.8]; dq("stcOyuk", [M(n0, 0.02, -0.05), M(n1, 0.02, -0.05), M(n1, 0.24, -0.05), M(n0, 0.24, -0.05)], TS[2], M(0, 0, 9), [[n0, 0], [n1, 0], [n1, 0.22], [n0, 0.22]]);
    for (const [a, b, d, c] of [[-0.76, -0.62, 0.05, TS[2]], [-0.62, -0.5, 0.025, TS[4]], [0.8, 0.9, 0.04, TS[2]]]) for (let i = 0; i < 5; i++) kutu("stcOyuk", M, (a + b) / 2, i * 0.506, b - a, 0.502, 0, d, ton(c)); for (const [h, b, x, d, c] of [[2.5, 0.06, 0, 0.05, TS[2]], [2.56, 0.07, 0.03, 0.09, AC[2]], [2.63, 0.05, 0.05, 0.11, TS[4]]]) for (let i = 0; i < 2; i++) kutu("stcOyuk", M, lr(-0.76 - x, 0.9 + x, (i + 0.5) / 2), h, (1.66 + 2 * x) / 2 - 0.004, b, 0, d, ton(c));
    // çerçeve içi: pencere üstündeki taşlar
    const D = -0.05, TT = (a, b, h0, h1, d, c, ad = "stcOyuk") => kutu(ad, M, (a + b) / 2, h0, b - a, h1 - h0, -0.1, d, c); TT(n0, -0.14, 0.02, 1.13, D + 0.01, ton(KO, 0.03), "stcDuz"); TT(0.49, n1, 0.02, 1.13, D + 0.01, ton(KO, 0.03), "stcDuz"); TT(-0.14, 0.49, 0.02, 0.24, D + 0.05, ton(AC[2])); TT(-0.14, 0.49, 1.09, 1.13, D + 0.01, ton(TS[1])); TT(n0, n1, 1.13, 1.54, D + 0.03, ton(TS[3])); TT(n0, n1, 1.54, 1.62, D + 0.06, ton(AC[2])); TT(n0, n1, 1.62, 2.5, D, ton(TS[1])); TT(n0, n1, 1.13, 1.19, D + 0.05, ton(TS[4]));
    const pc = [-0.14, 0.49, 0.24, 1.09]; { const [u0, u1, h0, h1] = pc; dq("stcKara", [M(u0, h0, -0.09), M(u1, h0, -0.09), M(u1, h1, -0.09), M(u0, h1, -0.09)], [0.05, 0.05, 0.05], M(0, 0, 9)); dq("stcCamG", [M(u0, h0, -0.085), M(u1, h0, -0.085), M(u1, h1, -0.085), M(u0, h1, -0.085)], [0.35, 0.37, 0.38], M(0, 0, 9), [[0.1, 0.1], [0.5, 0.1], [0.5, 0.6], [0.1, 0.6]]); parmak("stcMet", M, u0 + 0.012, u1 - 0.012, h0 + 0.012, h1 - 0.012, 3, 4, -0.03, 0.011, kar(DM, 0.9)); }
    for (let i = 0; i < 4; i++) { const uc = lr(n0 + 0.2, n1 - 0.2, i / 3), I = [], Q = []; for (let j = 0; j <= 14; j++) { const f = PI - (j / 14) * PI; I.push([uc + 0.115 * Math.cos(f), 1.27 + 0.1 * Math.sin(f)]); Q.push([uc + 0.148 * Math.cos(f), 1.27 + 0.13 * Math.sin(f)]); } serit(M, I, Q, D + 0.05, TS[4], { d0: D + 0.03, tek: 99 }); pano("stcDuz", M, I, D + 0.032, kar(KO, 1.1)); }
    TT(-0.07, 0.36, 1.84, 2.19, D + 0.03, renk("#b9b8b3"), "stcTas"); for (const [a, b, h, q] of [[-0.09, 0.38, 1.815, 0.025], [-0.09, 0.38, 2.19, 0.025]]) TT(a, b, h, h + q, D + 0.045, ton(TS[4])); for (const u of [-0.28, 0.58]) for (const [w, h0, h1, d] of [[0.13, 1.98, 2.2, 0.045], [0.09, 2.03, 2.26, 0.075], [0.07, 1.86, 1.98, 0.03]]) TT(u - w / 2, u + w / 2, h0, h1, D + d, ton(TS[0]));
    // tabela
    { const L = [[-0.72, 2.7], [0.81, 2.73], [0.81, 3.26], [-0.72, 3.23]].map(([u, h]) => M(u, h, 0.12)); S.b("stcLev").dort(...L, [0, 0, 1, 0, 1, 1, 0, 1], bosYaz); for (const [i, j] of [[0, 1], [1, 2], [2, 3], [3, 0]]) { const q = (p) => { const z = M(0, 0, 0.1), y = M(0, 0, 0.12); return p.map((v, t) => v + z[t] - y[t]); }; dq("stcMet", [L[i], L[j], q(L[j]), q(L[i])], renk("#8d8f8d"), M(0.05 + [0, 9, 0, -9][i], 3 + [-9, 0, 9, 0][i], 0.1)); } }
    // yan yüz pencereleri: sövesi ve üst silmesi
    const N = F(1); pencere(N, -0.25, 0.35, 0.22, 1.07, 3, 4, TS[2]); pencere(N, -0.19, 0.23, 2.46, 3.08, 3, 4, TS[2]); for (const [a, b, h, q, d] of [[-0.36, -0.25, 0.22, 0.85, 0.02], [0.35, 0.46, 0.22, 0.85, 0.02], [-0.36, 0.46, 1.07, 0.1, 0.02], [-0.4, 0.5, 1.17, 0.05, 0.05], [-0.3, 0.4, 0.14, 0.08, 0.03]]) kutu("stcOyuk", N, (a + b) / 2, h, b - a, q, 0, d, ton(TS[1]));
    // duvardan geçen ince kablo
    const kb = [M(-SL, 2.82, 0.03), M(-1.1, 2.82, 0.04), M(-0.72, 2.8, 0.06)], k2 = [M(0.81, 2.86, 0.06), M(1.3, 2.92, 0.05), M(SL, 2.98, 0.04), N(-1.2, 2.8, 0.03), N(-0.7, 2.6, 0.03), N(-0.4, 2.75, 0.03), N(-0.2, 3.02, 0.03)]; for (const L of [kb, k2]) for (let i = 1; i < L.length; i++) cubuk(S, "stcMet", L[i - 1], L[i], 0.008, renk("#b9b6ae"), 5);
    S.torna("stcDuz", P(0, 0), [[0.05, g + UC - 0.1], [0.03, g + UC + 0.02], [0.001, g + UC + 0.05]], 8, KU[2]);
  }
  const lr = (a, b, t) => a + (b - a) * t, yz = (L, i) => { const p = L[i], q = L[(i + 1) % 4], a = ab(...p), b = ab(...q), M = hat(a, b), U = hat(b, a), m = [(L[0][0] + L[2][0]) / 2, (L[0][1] + L[2][1]) / 2], uz = (Z) => { const z = Z(0, 0, 1), y = Z(0, 0, -1); return Math.hypot(z[0] - m[0], z[1] - m[1]) - Math.hypot(y[0] - m[0], y[1] - m[1]); }; return uz(M) > 0 ? M : U; };
  function cevre() {
    // Şeyh Camii: batı duvarı (altta badana, ortada taş, üstte badana, saçak); kalanı yaklaşık
    const CS = [2.42, 2.82, 3.2, 3.6, 4, 4.4, 4.76], BD = renk("#cfccc4"), H = 7.15, orta = [10.3, 7.85];
    for (let i = 0; i < 4; i++) { const M = yz(CM, i), l = M.l, bak = M(l / 2, 3, 40); pano("stcSiva", M, D4(0, l, -0.4, 2.42), 0, kar(BD, 0.8)); pano("stcSiva", M, D4(0, l, 4.76, H), 0, kar(BD, 0.72)); sira(M, bak, () => 0, () => l, CS, 0.03, { K: () => (r() < 0.2 ? TS : KU), en: [0.45, 0.9] }); kutu("stcOyuk", M, l / 2, 4.76, l, 0.05, 0, 0.07, TS[2]); kutu("stcAhsap", M, l / 2, H - 0.05, l + 1.1, 0.16, -0.3, 0.55, renk("#3d3a3a")); pano("stcNem", M, D4(0, l, -0.1, 1.2), 0.004, [0.55, 0.53, 0.5], (u, h) => [u / 5, (h + 0.1) / 1.4]); }
    const S0 = CM.map(([x, y]) => [orta[0] + (x - orta[0]) * 1.075, orta[1] + (y - orta[1]) * 1.065]), mt = (p, q, t) => [lr(p[0], q[0], t), lr(p[1], q[1], t)], R0 = mt(mt(S0[1], S0[2], 0.5), mt(S0[0], S0[3], 0.5), 0.4), R1 = mt(mt(S0[1], S0[2], 0.5), mt(S0[0], S0[3], 0.5), 0.6), z0 = g + H + 0.1, z1 = g + H + 3.1, w = (p, z) => [p[0], p[1], z], KR = renk("#9a5a45"); for (const L of [[S0[0], S0[1], R0, R1], [S0[2], S0[3], R1, R0], [S0[1], S0[2], R0, R0], [S0[3], S0[0], R1, R1]]) { const uz = Math.hypot(L[1][0] - L[0][0], L[1][1] - L[0][1]); dq("stcKiremit", [w(L[0], z0), w(L[1], z0), w(L[2], z1), w(L[3], z1)], KR, [orta[0], orta[1], 90], [[0, 0], [uz, 0], [uz * 0.6, 8], [uz * 0.4, 8]]); }
    // arkadaki iş hanı: katları ve şerit pencereleri fotoğraftan, mağaza yazıları çizilmedi
    const IC = renk("#c0ada0"), BE = renk("#ded2b2"), HI = 19.9; for (let i = 0; i < 4; i++) { const M = yz(IH, i), l = M.l, L = []; if (i === 0 || i === 1) for (const h of [3.6, 6.85, 10.1, 13.35, 16.6]) { const n = i === 0 ? 4 : 3, p = l / n; for (let j = 0; j < n; j++) L.push([(j + 0.5) * p, h, p - 0.75, 1.75, 3, 1]); } yapiYuz(S, T, "stc", M, 0, l, -0.4, HI, { c: IC, L, cer: renk("#d9dad8"), cam: [0.8, 0.85, 0.9], ad: "Siva", koyuCam: 0.3 }); if (i < 2) for (const h of [3.6, 6.85, 10.1, 13.35, 16.6]) for (let j = 0; j <= (i === 0 ? 4 : 3); j++) { const p = l / (i === 0 ? 4 : 3); kutu("stcBoya", M, Math.max(0.19, Math.min(l - 0.19, j * p)), h, j % ((i === 0 ? 4 : 3)) ? 0.72 : 0.37, 1.75, -0.02, 0.015, BE); } kutu("stcBeton", M, l / 2, HI, l + 0.3, 0.12, -0.3, 0.15, kar(IC, 0.8)); } S.b("stcBeton").duz(IH, null, g + HI, renk("#77736d"));
    // zemin: asfalt ve beton yama
    const Z = [[-9, -6], [9, -6], [9, 14], [-9, 14]]; for (let i = 0; i < 12; i++) for (let j = 0; j < 12; j++) { const a0 = lr(-9, 9, i / 12), a1 = lr(-9, 9, (i + 1) / 12), b0 = lr(-6, 14, j / 12), b1 = lr(-6, 14, (j + 1) / 12); dq("stcBeton", [V(a0, b0, 0.012), V(a1, b0, 0.012), V(a1, b1, 0.012), V(a0, b1, 0.012)], kar(renk("#85827f"), 0.93 + 0.14 * cekirdek(i, j, 1)), V(0, 0, 90), [[a0 / 3, b0 / 3], [a1 / 3, b0 / 3], [a1 / 3, b1 / 3], [a0 / 3, b1 / 3]]); }
  }
  o.yap = () => { const bos = (x, y) => Math.hypot(...ab(x, y)) < 9; aralikAc(S, o, bos); bosalt(S, o, [[-9, 9, -6, 14]]); ayikla(S, o, (x, y) => Math.hypot(...ab(x, y)) > 14); yolBosalt(S, bos); yuzler(); cevre(); };
  return o;
}
