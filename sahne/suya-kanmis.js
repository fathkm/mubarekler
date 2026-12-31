// SUYA KANMIŞ HATUN TÜRBESİ ve EMİR ŞAHAP KÜMBETİ (Kayseri): aynı parkın iki yapısı, tek sahne; her kayıt kendi yapısından açılır.
// Dayanak: Commons'taki sekiz serbest lisanslı fotoğraf ve Kayseri Taşınmaz Kültür Varlıkları Envanteri (ölçü, plan, metin). Envanterin fotoğrafları kopyalanmadı.
import { B, renk } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { tasDuvar, duzM, silM, ag, ot } from "./uc-kumbetler-orgu.js";
import { cali } from "./bursevi-hayrani-doku.js";
import { takim, sirala } from "./tahir-zuhre-orgu.js";
import { PI, kar, der, kuzeyIsik, yayF, yayN, kemerTas, halka, kaval, aralikAc, profil } from "./cimcime-ortak.js";
import { SK, ES, R, syknMalzeme } from "./suya-kanmis-doku.js";
import { emirSahap, babukBey } from "./suya-kanmis-emir.js";
import { sokakK, agacKoy } from "./cevre-k.js";

export function suyaKanmis(S, odak) {
  const kay = S.t?.kay || [0, 0], CS = [-kay[0], -kay[1]], CE = [49.9 - kay[0], -49.8 - kay[1]], CB = [34.2 - kay[0], -45 - kay[1]], gS = S.ham(...CS), gE = S.ham(...CE), r = rasgele(1318), cep = !!S.cep;
  const e = der(ES.AZ), PS = (a, b) => [CS[0] + a, CS[1] + b], WS = (a, b, h) => [...PS(a, b), gS + h], PE = (a, b) => [CE[0] + a * Math.cos(e) + b * Math.sin(e), CE[1] - a * Math.sin(e) + b * Math.cos(e)], WE = (a, b, h) => [...PE(a, b), gE + h], abE = (x, y) => { const X = x - CE[0], Y = y - CE[1]; return [X * Math.cos(e) - Y * Math.sin(e), X * Math.sin(e) + Y * Math.cos(e)]; };
  const alti = (q, f = 0) => Array.from({ length: 6 }, (_, i) => { const t = der(30 + 60 * i + SK.ROT + f); return PS((q / Math.cos(PI / 6)) * Math.sin(t), (q / Math.cos(PI / 6)) * Math.cos(t)); }), DE = (a0, a1, b0, b1) => [PE(a0, b0), PE(a1, b0), PE(a1, b1), PE(a0, b1)];
  const o = {
    CS, CE, CB, gS, gE, PS, WS, PE, WE, abE, r, T: PS, odakta: "suya", merkez: CS, yari: 6, on: [Math.sin(der(212)), Math.cos(der(212))], tepe: SK.TEP, insanOto: 0, vakit: "ogle", engeller: [], dolu: [alti(SK.AP + 0.1), DE(-ES.X, ES.X, -ES.Y, ES.Y)], hedefKay: [0, 0],
    sil: (b) => Math.hypot(b.m[0] - CS[0], b.m[1] - CS[1]) < 6 || Math.hypot(b.m[0] - CE[0], b.m[1] - CE[1]) < 6 || Math.hypot(b.m[0] - CB[0], b.m[1] - CB[1]) < 6,
    alan: [["cim", Array.from({ length: 20 }, (_, i) => PS(15 * Math.cos((i / 10) * PI), 15 * Math.sin((i / 10) * PI)))], ["kaldirimZ", alti(6.1)], ["kaldirimZ", [PS(-0.4, -5.6), PS(1.4, -5.6), PS(5, -18), PS(3.2, -18)]], ["cim", DE(-9.5, 9, -9, 13)], ["andezitZ", DE(-6.2, 6.2, -7.4, 9.2)]],
    agac: [["cinar", ...PE(9.5, -8), 1], ["cinar", ...PE(-10.2, 5.5), 0.8], ["cam", ...PE(-10.8, -9), 0.8], ["cinar", ...PE(1, -13.5), 0.7]],
    serbest: (x, y) => { const [a, b] = abE(x, y); return Math.hypot(x - CS[0], y - CS[1]) < 4.7 || (Math.abs(a) < ES.X + 0.35 && Math.abs(b) < ES.Y + 0.35) || (o.odakta === "emir" && Math.abs(a) < 1.3 && b > 4 && b < 8.7) ? false : undefined; },
    bakis: { u: [Math.sin(der(216)), Math.cos(der(216))], e: 0.04, d: 17.5 }, yuru: [...PS(-2, -14), ...PS(-1, -8)], icMalzeme: () => syknMalzeme(S.cep)
  };
  o.yer = (x, y, h) => { let z = h; for (const [c, g, a, b] of [[CS, gS, 9, 20], [CE, gE, 11, 21]]) { const d = Math.hypot(x - c[0], y - c[1]), t = Math.min(1, Math.max(0, (d - a) / (b - a))); z = g + (z - g) * t * t * (3 - 2 * t); } if (o.odakta === "emir") { const [a, b] = abE(x, y); if (Math.abs(a) < 0.66 && b > ES.Y - 0.3 && b < 8.05) return gE - 2.3; } return z; };
  if (odak) Object.assign(o, odak(o));
  o.ziyaret ||= () => [
    { yol: [WS(-9, -13, 3), WS(-6, -9, 2)], bak: WS(0, 0, 3.6), ad: "Suya Kanmış Hatun Türbesi", yazi: "Altı kenarlı, her yanı kemerle açılan kesme taş bir türbe. 14. yüzyıldan kaldığı kabul edilir. Levhasında Suya Kanmış Hatun'un vakfiyeleri olan bir hanım olduğu yazar." },
    { yol: [WS(-7.6, -5.4, 1.7), WS(-7, -4, 1.7)], bak: WS(-3.3, -1.9, 2.2), ad: "Kemerler", yazi: "Altı yüzün her birinde iç içe iki kemer vardır. Aralıklar demir parmaklıkla kapalıdır. Yapıya kapıdan girilmez; içi dışarıdan görülür." },
    { yol: [WS(-2.2, -10.2, 1.7), WS(-0.8, -9.6, 1.7)], bak: WS(0, -3.7, 5.1), ad: "Yazı kuşağı", yazi: "Saçağın altını taşa oyulmuş bir yazı kuşağı dolanır. Kayseri envanterine göre burada Âl-i İmrân sûresinin 18-21. âyetleri yazılıdır." },
    { yol: [WS(-2.6, -12.4, 1.7), WS(-2, -14, 1.7)], bak: WS(0, 0, 7.4), ad: "Külah", yazi: "Türbenin üstü yüzyıllarca açık kalmıştı. Bugünkü altı yüzlü taş külah yakın zamanda eklendi; 2006'daki incelemede henüz yoktu." },
    { yol: [WS(0, -5.6, 1.9), WS(0.1, -4.5, 1.95)], bak: WS(0, 1.5, 1.5), ad: "İçi", yazi: "İçeride sanduka yoktur; zemin taş döşelidir. Köşelerden yükselen duvarlar yukarıda yuvarlağa döner. Burada sessizce Fâtiha okunur." }
  ];
  o.insan ||= () => [[...PS(-0.3, -5.6), S.h(...PS(-0.3, -5.6)), PS(0, -2), "dua", cep ? "ceketli" : "hanim", 1], [...PS(-6.6, 0.6), S.h(...PS(-6.6, 0.6)), PS(-3, 0), "bagli", "amca"]];
  const bos = (x, y) => { const M = o.merkez, u = o.bakis.u, dx = x - M[0], dy = y - M[1], q = Math.hypot(dx, dy); return Math.hypot(x - CS[0], y - CS[1]) < 14 || Math.hypot(x - CE[0], y - CE[1]) < 13 || Math.hypot(x - CB[0], y - CB[1]) < 10 || (q < 36 && (u[0] * dx + u[1] * dy) / q > 0.72); };
  o.yap = () => { o.agac = o.agac.filter(([, x, y]) => { const M = o.merkez, u = o.bakis.u, dx = x - M[0], dy = y - M[1], q = Math.hypot(dx, dy); return (u[0] * dx + u[1] * dy) / q < 0.7; }); aralikAc(S, o, bos); suya(); emirSahap(S, o, T, o.odakta === "emir"); babukBey(S, o, T); };
  const T = takim(S, "sykn", { r, L: R.tas, dz: R.derz }), { Y, sec, pano, yanlar, kutu } = T;

  function suya() {
    const tam = o.odakta === "suya", s = SK.AP * Math.tan(PI / 6), si = (SK.AP - SK.KAL) * Math.tan(PI / 6), Fk = (d) => (SK.AP + d) * Math.tan(PI / 6), n = cep || !tam ? 16 : 30, inc = tam ? 1 : 1.6, boy = tam ? 0.36 : 0.55;
    const tas = (z) => { const q = z(); return q < 0.12 ? sec(R.koyu, z) : q < 0.34 ? sec(R.pembe, z) : sec(R.tas, z); }, od = { r, en: [0.38 * inc, 0.85 * inc], g: 0.006, dd: 0.012, derz: R.derz, kal: () => (r() - 0.5) * 0.012 };
    for (let k = 0; k < 6; k++) {
      const az = der(60 * k + SK.ROT), M = duzM(CS, az, SK.AP, gS), I = kuzeyIsik(az, 0.95), rn = (j, z, u, h) => kar(tas(z), (0.88 + z() * 0.2) * I * (0.95 + 0.06 * Math.sin(u * 2 + k) * Math.sin(h * 1.7 + k)) * (1 - 0.14 * Math.exp(-Math.max(0, h - 0.7) / 0.5)));
      // Kaide ve profilli silme
      const K = [[-0.4, 0.16, 0.8], [0, 0.16, 0.85], [0.34, 0.15, 0.95], [0.36, 0.2, 0.9], [0.44, 0.22, 1.05], [0.5, 0.18, 0.9], [0.52, 0.1, 0.65], [0.62, 0.075, 0.85], [0.68, 0.1, 1], [0.73, 0.075, 1.05], [SK.KAI, 0, 1]], m = 5; for (let i = 1; i < K.length; i++) { const [h0, d0] = K[i - 1], [h1, d1, t] = K[i]; for (let j = 0; j < m; j++) { const x = (q, d) => Fk(d) * (-1 + (2 * q) / m); Y("Duz").dort(M(x(j, d0), h0, d0), M(x(j + 1, d0), h0, d0), M(x(j + 1, d1), h1, d1), M(x(j, d1), h1, d1), [x(j, 0) / 4 + k, h0 / 4, x(j + 1, 0) / 4 + k, h0 / 4, x(j + 1, 0) / 4 + k, h1 / 4, x(j, 0) / 4 + k, h1 / 4], kar(R.silme[(j + k) % 3], t * I * (0.92 + ((j * 5 + k) % 4) * 0.05))); } }
      // Dış yüz: iki kademeli kemer
      tasDuvar(Y("Tas"), M, [...sirala(SK.KAI, SK.B0, boy)], () => [-s, s], { ...od, delik: [{ u0: -SK.W2, u1: SK.W2, alt: SK.ESIK, ust: yayF(SK.W2, SK.H2, SK.Y, 0.05) }], renk: rn });
      const P3 = yayN(SK.W3, SK.H3, SK.Y, 0.05, n), P2 = yayN(SK.W2, SK.H2, SK.Y, 0.05, n), P1 = yayN(SK.W, SK.H, SK.Y, 0.05, n), ct = (q) => (i) => kar(tas(r), q * I * (0.94 + r() * 0.16)); kemerTas(Y("Tas"), M, P2, P3, 17, 0.02, ct(1.04), { derz: R.derz, dd: 0.02 }); yanlar("syknTas", M, [[-SK.W2, SK.ESIK], ...P2, [SK.W2, SK.ESIK]], 0.02, -0.14, kar(R.tas[1], 0.86 * I));
      const M1 = (u, h, d = 0) => M(u, h, d - 0.14); kemerTas(Y("Tas"), M1, P1, P2, 15, 0.004, ct(1.12), { derz: R.derz, dd: 0.01 }); for (const e2 of [-1, 1]) { tasDuvar(Y("Tas"), M1, sirala(SK.ESIK, SK.Y, 0.4), () => (e2 < 0 ? [-SK.W2, -SK.W] : [SK.W, SK.W2]), { r, en: [0.4, 0.4], g: 0.005, dd: 0.01, derz: R.derz, renk: rn }); }
      // Kemer derinliği, eşik ve iç yüz
      const D = -SK.KAL; yanlar("syknTas", M, [[-SK.W, SK.ESIK], [-SK.W, SK.Y]], -0.14, D, kar(R.tas[4], 0.8 * I)); for (let i = 1; i < P1.length; i++) yanlar("syknTas", M, [P1[i - 1], P1[i]], -0.14, D, kar(R.tas[(i >> 2) % 7], 0.74 * I)); yanlar("syknTas", M, [[SK.W, SK.Y], [SK.W, SK.ESIK]], -0.14, D, kar(R.tas[3], 0.8 * I)); Y("Duz").dort(M(-SK.W2, SK.ESIK, 0), M(SK.W2, SK.ESIK, 0), M(SK.W2, SK.ESIK, D), M(-SK.W2, SK.ESIK, D), [0, 0, 0.6, 0, 0.6, 0.25, 0, 0.25], kar(R.silme[1], 1.1 * I));
      const N = (u, h, d = 0) => M(-u, h, D - d), ic = (j, z, u, h) => kar(tas(z), (1.05 + z() * 0.2)); tasDuvar(Y("Tas"), N, [SK.ZEM - 0.02, ...sirala(0.48, 4.3, 0.42)], () => [-si, si], { ...od, delik: [{ u0: -SK.W, u1: SK.W, alt: SK.ESIK, ust: yayF(SK.W, SK.H, SK.Y, 0.05) }], renk: ic }); kemerTas(Y("Tas"), N, P1, yayN(1.27, 1.48, SK.Y, 0.05, n), 15, 0.02, () => kar(tas(r), 1.1 + r() * 0.15), { derz: R.derz, dd: 0.02 });
      for (const e2 of [-1, 1]) for (const [h, b, w, t] of [[SK.Y - 0.2, 0.07, 0.05, 0.9], [SK.Y - 0.13, 0.07, 0.08, 1], [SK.Y - 0.06, 0.06, 0.11, 1.08]]) kutu("syknDuz", M, e2 * (SK.W + 0.12 - w / 2), h, 0.24 + w, b, D - w * 0.8, -0.13, kar(R.silme[1], t * 1.1));
      // Demir parmaklık: mızrak uçlu
      const zd = -0.3, h1 = 2.12, sy = tam && !cep ? 15 : 9; for (let i = 0; i <= sy; i++) { const u = -SK.W + 0.04 + (i * (2 * SK.W - 0.08)) / sy, t = h1 + (i % 2 ? 0.12 : 0.04); cubuk(S, "syknDemir", M(u, SK.ESIK, zd), M(u, t, zd), 0.009, R.demir, 5); if (tam) cubuk(S, "syknDemir", M(u, t, zd), M(u, t + 0.07, zd), 0.014, R.demir, 4); } for (const h of [SK.ESIK + 0.12, h1 - 0.1]) kutu("syknDemir", M, 0, h, 2 * SK.W, 0.035, zd - 0.012, zd + 0.012, R.demir);
      // Yazı kuşağı ve saçak silmesi
      Y("Kusak").dort(M(-s, SK.B0, 0.006), M(s, SK.B0, 0.006), M(s, SK.B1, 0.006), M(-s, SK.B1, 0.006), [0, 1 - (k + 1) / 6, 1, 1 - (k + 1) / 6, 1, 1 - k / 6, 0, 1 - k / 6], kar(renk("#8d8681"), 1.04 * I));
      const L = [[SK.B1, 0, 0.7], [SK.B1 + 0.01, 0.03, 0.85], [SK.B1 + 0.08, 0.035, 1], [SK.B1 + 0.1, 0.06, 0.8], [SK.B1 + 0.17, 0.12, 0.95], [SK.B1 + 0.23, 0.12, 1.05], [SK.B1 + 0.25, 0.08, 0.6], [SK.B1 + 0.33, 0.13, 0.85], [SK.B1 + 0.38, 0.19, 0.9], [SK.SAC, 0.2, 1.1]]; for (let i = 1; i < L.length; i++) { const [h0, d0] = L[i - 1], [h2, d1, t] = L[i]; for (let j = 0; j < m; j++) { const x = (q, d) => Fk(d) * (-1 + (2 * q) / m); Y("Duz").dort(M(x(j, d0), h0, d0), M(x(j + 1, d0), h0, d0), M(x(j + 1, d1), h2, d1), M(x(j, d1), h2, d1), [x(j, 0) / 4 + k, h0 / 4, x(j + 1, 0) / 4 + k, h0 / 4, x(j + 1, 0) / 4 + k, h2 / 4, x(j, 0) / 4 + k, h2 / 4], kar(R.silme[(j * 2 + k) % 3], t * 1.05 * I)); } }
      // Taş kaplı külah
      { const a0 = SK.AP + 0.24, H = SK.TEP - SK.SAC, l = Math.hypot(a0, H), Kz = (u, v, d = 0) => { const q = a0 * (1 - v / l) + (d * H) / l; return M(u, SK.SAC + (H * v) / l + (d * a0) / l, q - SK.AP); }; tasDuvar(Y("Tas"), Kz, sirala(0, l, boy * 0.95), (v) => { const w = a0 * (1 - v / l) * Math.tan(PI / 6); return [-w, w]; }, { r, en: [0.5 * inc, 1.05 * inc], g: 0.003, dd: 0.006, derz: kar(R.kulah[1], 0.8), renk: (j, z) => kar(sec(R.kulah, z), (0.92 + z() * 0.12) * kuzeyIsik(az, 0.7)) }); Y("Duz").dort(Kz(-Fk(0.24), 0, 0), Kz(Fk(0.24), 0, 0), M(Fk(0.2), SK.SAC - 0.005, 0.2), M(-Fk(0.2), SK.SAC - 0.005, 0.2), [0, 0, 1, 0, 1, 0.02, 0, 0.02], kar(R.kulah[0], 0.7)); }
      if (k === 4 && tam) { const x = -1.72, y = 2.32; kutu("syknDuz", M, x, y, 0.62, 0.46, 0, 0.03, renk("#c9c7c1")); pano("syknLevha", M, [[x - 0.3, y + 0.01], [x + 0.3, y + 0.01], [x + 0.3, y + 0.45], [x - 0.3, y + 0.45]], 0.034, B, (u, h) => [(u - x + 0.3) / 0.6, (h - y - 0.01) / 0.44]); }
    }
    // İçeride zemin, yuvarlağa dönen üst bölüm, halka silme ve karanlıkta kalan örtü
    const al = Array.from({ length: 6 }, (_, i) => { const t = der(30 + 60 * i + SK.ROT), q = (SK.AP - SK.KAL + 0.02) / Math.cos(PI / 6); return [CS[0] - q * Math.sin(t), CS[1] + q * Math.cos(t)]; }), ri = SK.AP - SK.KAL - 0.02; Y("Duz").duz(al, null, gS + SK.ZEM, renk("#94908c")); tasDuvar(Y("Tas"), (u, h, d = 0) => { const t = u / ri; return [CS[0] + (ri - d) * Math.sin(t), CS[1] + (ri - d) * Math.cos(t), gS + h]; }, [4.3, 4.7, 5.1, 5.5], () => [0, 2 * PI * ri], { r, don: true, en: [0.5, 0.9], g: 0.005, dd: 0.01, derz: R.derz, renk: (j, z) => kar(tas(z), 0.95 + z() * 0.2) }); halka(Y("Duz"), CS, ri, gS, kaval(0.09, 7).map(([a, d, t]) => [4.3 + a, d, t]), R.silme, { ic: true, cep }); Y("Duz").duz(Array.from({ length: 24 }, (_, i) => PS(ri * Math.cos((i / 12) * PI), ri * Math.sin((i / 12) * PI))), null, gS + 5.5, kar(R.koyu[0], 0.7)); for (let k = 0; k < 6; k++) { const a = der(30 + 60 * k + SK.ROT), t = [Math.sin(a), Math.cos(a)], q = ri / Math.cos(PI / 6); Y("Duz").dort([CS[0] + t[0] * (q + 0.1), CS[1] + t[1] * (q + 0.1), gS + 4.3], ...[-0.5, 0.5].map((v) => { const b = a + v; return [CS[0] + ri * Math.sin(b), CS[1] + ri * Math.cos(b), gS + 4.302]; }), [CS[0] + t[0] * (q + 0.1), CS[1] + t[1] * (q + 0.1), gS + 4.3], [0, 0, 0.2, 0, 0.2, 0.2, 0, 0.2], kar(R.tas[2], 0.8)); }
    if (!tam) return;
    // Yuvarlak budanmış ağaççık, güz yaprakları ve otlar
    const c = PS(-8.4, 0.9), y = S.h(...c), g1 = renk("#5b4a3a"); for (const [a, b] of [[-0.14, 0.05], [0.1, 0.12], [0.02, -0.14]]) cubuk(S, "syknDuz", [c[0] + a, c[1] + b, y - 0.05], [c[0] + a * 2.4, c[1] + b * 2.4, y + 1.35], 0.05, g1, 7); cali(S, "syknYaprak", c, y + 1.1, 0.95, 1.5, 2600, ["#3e5a2b", "#4c6c33", "#5f7e3d", "#36502a"].map((v) => renk(v)), r); const K = ["#a7793c", "#8f6a35", "#b98c4a"].map((v) => renk(v)); for (let i = 0; i < (cep ? 50 : 220); i++) { const a = r() * 2 * PI, q = 6 + r() * 7, p = PS(q * Math.cos(a), q * Math.sin(a)), z = S.h(...p) + 0.03, w = 0.035 + r() * 0.03, t = r() * 3; Y("Yaprak").dort([p[0] - w * Math.cos(t), p[1] - w * Math.sin(t), z], [p[0] + w * Math.sin(t), p[1] - w * Math.cos(t), z + 0.01], [p[0] + w * Math.cos(t), p[1] + w * Math.sin(t), z + 0.012], [p[0] - w * Math.sin(t), p[1] + w * Math.cos(t), z], [0, 0, 1, 0, 1, 1, 0, 1], K[i % 3]); }
  }
  // İki kümbetin çevresindeki yaşlı, koyu yapraklı ağaçlar, sedirler ve çimdeki yapraklar
  { const once = o.yap; o.yap = () => { once(); const A2 = sokakK(S, 501); agacKoy(S, [["cinar", PS(-9.4, 4.4), 1.15, "ihlamur"], ["cinar", PS(-4.2, 11.8), 1.25, "ihlamur"], ["cinar", PS(8.8, -2.6), 0.85, "ihlamur"], ["cinar", PS(9.4, 8.6), 1.2, "ihlamur"], ["cinar", PE(-9.8, -4), 1.35, "ihlamur"], ["cinar", PE(-4.4, -13.8), 1.3, "ihlamur"], ["cam", PE(10.2, -1.6), 1.0, "ladin"], ["cinar", PE(6.6, -13.6), 1.25, "ihlamur"]]); A2.yaprak(PS, 420, (q) => [-10 + q() * 20, -13 + q() * 20], ["#8a5a30", "#a4713c", "#b98c4c", "#6e4a2a"], { boy: 0.09, disi: (a, b) => Math.hypot(a, b) < 6 }); A2.yaprak(PE, 260, (q) => [-9 + q() * 18, -8 + q() * 20], ["#8a5a30", "#a4713c", "#b98c4c", "#6e4a2a"], { boy: 0.08, disi: (a, b) => Math.abs(a) < ES.X + 0.3 && Math.abs(b) < ES.Y + 0.3 }); }; }
  return o;
}

export const SK_ODAK = {
  "suya-kanmis-hatun": () => ({}),
  "emir-sahap": (o) => { const { WE, PE, CE } = o, y = (a) => [Math.sin(der(ES.AZ + a)), Math.cos(der(ES.AZ + a))]; return {
    odakta: "emir", merkez: CE, on: y(0), tepe: ES.DEN, yari: 6.5, T: PE, yama: { m: PE(0, 5.5), y: 6 }, bakis: { u: y(-33), e: 0.05, d: 16 }, yuru: [...PE(-5, 14), ...PE(-1.8, 9)],
    ziyaret: () => [
      { yol: [WE(-9.5, 14, 3), WE(-6.4, 10.5, 2.2)], bak: WE(0, 2, 2.8), ad: "Emir Şahap Kümbeti", yazi: "Dikdörtgen planlı, iki katlı bir türbe. Mermer kitabesine göre Emir Şahap için Hicrî 728 yılının Safer ayında, yani 1327'nin sonu ile 1328'in başında yapıldı. Kuzey duvarı ötekilerden yüksektir ve tepesinde taş dişler vardır." },
      { yol: [WE(-1.4, 9.8, 2), WE(-0.4, 8.4, 2.2)], bak: WE(0, 4.9, 3.4), ad: "Taçkapı", yazi: "Kapı nişini iki sade silme çerçeveler. İçeride küçük mukarnas dizisi nişin üç yanını dolanır, üstünde daha iri sıralar yükselir. İlk iri sıranın ortasındaki küçük yazıda yapının ustası anılır; okunuşu tartışmalı olduğundan burada yerine bezeme konmuştur." },
      { yol: [WE(0.6, 9.8, 1.9), WE(0.3, 9.9, 1.8)], bak: WE(0, 4.9, 4.7), ad: "Mermer kitabe", yazi: "İki yanında mermer kabaralar bulunan kitabe, buranın Emir Şahap'ın türbesi olduğunu ve yapılış tarihini söyler. Modeldeki metin yayımlanmış okunuşa göre yazıldı." },
      { yol: [WE(-2.6, 9.4, 1.9), WE(-1.2, 8.8, 2)], bak: WE(0, 5.4, 0), ad: "Mezar odası", yazi: "Önündeki çukurdan birkaç basamakla alt kattaki mezar odasının küçük kapısına inilir. Asıl kabirler bu tür türbelerde alt katta bulunur; üst katta yalnız sandukalar durur." },
      { yol: [WE(-8.4, 5, 2), WE(-8.2, 0.6, 1.9)], bak: WE(-3.8, 0, 2.4), ad: "Batı yüzü", yazi: "Yan duvarların ortasında birer demirli pencere vardır. Taşların rengi koyudan açığa değişir. Alçak eğimli taş çatı duvardan biraz dışarı taşar." },
      { yol: [WE(-3, 9, 1.8), WE(-0.95, 8.9, 1.75)], bak: WE(0, 4.9, 2.3), ad: "Kapının önünde", yazi: "Kaynaklara göre içeride üç taş sanduka vardır: biri Emir Şahap'ın, biri 1332-33'te vefat eden Kutluğ Tekin Hatun'undur; üçüncüsünün yazısı okunamaz. İç fotoğraf bulamadığımız için ziyaret burada biter. Burada sessizce Fâtiha okunur." }
    ], insan: () => [[...PE(-4.0, 6.6), o.gE, PE(0, 5), "dua", "amca", 1], [...PE(-5.6, 7.2), o.gE, PE(0, 5), "bagli", "hanim"]] }; }
};
