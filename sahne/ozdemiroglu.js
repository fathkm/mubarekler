// ÖZDEMİROĞLU OSMAN PAŞA TÜRBESİ (993/1585, Diyarbakır Sur): siyah bazalt ile açık kireç taşı sıralı, kubbeli sekizgen; kuzeyinde bazalt giriş odası.
// Dayanak: OpenStreetMap sınırı; Commons'taki 2013-2024 fotoğrafları (Dosseman, R Prazeres). Yükseklikler taş sıraları sayılıp kapıya oranlanarak bulundu.
// K(a, b): a doğu, b kuzey (kapı yönü); O sekizgenin ortası. h: avludan metre. Türbe, Fatih Paşa (Kurşunlu) Camii'nin doğusundadır.
import { renk } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { yum, cokTorna } from "./bursa-ortak.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { dkit, kar, kF, kapiL } from "./ozdemiroglu-ortak.js";
import { dzMalzeme, levhaDoku, R, SR } from "./ozdemiroglu-doku.js";
import { ozIc, ozCanli, KAT, KT, AW } from "./ozdemiroglu-ic.js";
import { ozCami, camiYer, camiDolu } from "./ozdemiroglu-cami.js";

const PI = Math.PI, A = 3.75, s2 = A * Math.tan(PI / 8), B1 = 7.65, SB = 0.85, Q = 0.247, HS = SB + 18 * Q, HG = 4.95; // yarı açıklık, giriş odasının kuzeyi, kaide, sıra, saçak
const SIRA = [-0.4, 0, 0.28, 0.57, ...Array.from({ length: 19 }, (_, i) => SB + i * Q)], almas = (j) => (j < 4 ? R.baz : j % 2 ? R.baz : R.krem);
let lv = null;
export function ozdemiroglu(S) {
  const kay = S.t?.kay || [0, 0], O = [-0.79 - kay[0], 5.1 - kay[1]], U = [0.9992, -0.04], r = rasgele(993), g = S.ham(...O), P = dkit(S, { O, U, g, r }), { K, V, ab, cep, Y, sec, w, dk, DZ, kut, kutK, yan, levha, yuzN, tas, kemer, sutunce, pencere, cokgen, dose, lokma } = P;
  const C = camiYer(kay);
  S.v = { ...S.v, minare: S.v.minare.filter(([x, y]) => Math.hypot(x - C.mn[0], y - C.mn[1]) > 25), duvar: S.v.duvar.filter(([, , d]) => { for (let i = 0; i < d.length; i += 2) { const [a, b] = ab(d[i], d[i + 1]); if (a > -62 && a < 14 && b > -34 && b < 14) return false; } return true; }) };
  const yer = (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, -58 - a, a - 14), Math.max(0, -36 - b, b - 30)); return d > 24 ? h : g + (h - g) * yum(0, 24, d); };
  const oct = cokgen(8, A), icte = (a, b, ap) => { for (let k = 0; k < 8; k++) if (a * Math.cos((k * PI) / 4) + b * Math.sin((k * PI) / 4) > ap) return false; return true; };
  let kat = g; const serbest = (x, y) => {
    const [a, b] = ab(x, y); kat = S.h(x, y); if (a < -14 || a > 14 || b < -14 || b > 16) return;
    if (Math.abs(a) < 0.36 && b > 2.5 && b < 4.1) { kat = g + KT; return true; }
    if (Math.abs(a) < 0.45 && b > 6.8 && b < 8.1) { kat = g + KAT; return true; }
    if (Math.abs(a) < 1.35 && b > 4.0 && b < 6.95) { kat = g + KAT; return true; }
    if (icte(a, b, 2.55)) { kat = g + KT; return !(Math.abs(a) < 1.85 && b > -1.35 && b < 0.75); }
    if (icte(a, b, A + 0.35) || (Math.abs(a) < AW + 0.35 && b > 0 && b < B1 + 0.35)) return false;
    if (Math.abs(a + 8.3) < 0.55 && b > 4.6 && !(b > 12.3 && b < 13.5)) return false;
    if (Math.hypot(a + 4.1, b - 5.6) < 1.1 || Math.hypot(a + 5.6, b - 1.2) < 0.5) return false;
  };
  const o = {
    g, K, ab, w, P, serbest, yer, get icKat() { return kat; }, T: (a, b) => K(a, b), merkez: K(0, 1.5), yari: 9, on: V, tepe: 7.9, vakit: "ogle", duz: [40, 60], hedefKay: [0, -0.4], icMerkez: K(0, 0),
    dolu: [oct.map((p) => K(...p)), dk(-AW, AW, 2, B1), ...camiDolu(C)], engeller: [], sil: (b) => { const [a, q] = ab(...b.m); return (a > -58 && a < 8 && q > -34 && q < 12) || /fatih|kurşun|özdemir/i.test(b.ad || ""); },
    alan: [["tasZ", dk(-8, 9, -9, 14)], ["cim", dk(-7.6, -4.9, -8, 6.4)], ["cim", dk(5.6, 8.6, -7, 3)], ["tasZ", dk(-46, -8.4, 5, 26)], ["tasZ", dk(-52, -8, -34, -4)], ["cim", C.dk(-9, 14, -44, -29.5)]],
    agac: [["cinar", ...K(-9.9, 8.4), 0.55], ["servi", ...K(7.6, -4.2), 0.55], ["servi", ...K(8.2, 1.6), 0.6], ["cinar", ...K(12.5, 7), 0.75], ...[[-17, -33], [17, -36], [-20, -26], [20, -20]].map(([a, b], i) => [i % 2 ? "servi" : "cam", ...C.K(a, b), 0.55]), ["cinar", ...C.K(-22.5, -14), 1], ["cinar", ...C.K(11, 14), 0.7]],
    yayDar: [-5, 5], bakis: { u: [-0.282, -0.956], e: 0.2, d: 20 }, yuru: [...K(-5.8, 12.6), ...K(0, 9.6)],
    icMalzeme: () => { const M = dzMalzeme(cep); return Object.assign(M, (lv ||= { ozTabela: levhaDoku(768, 512, tabela) })); }, icCanli: (Z, sahne) => ozCanli(o, S, Z, sahne)
  };
  const wt = (a, b, h) => w(a, b, KT + h);
  o.ziyaret = () => [
    { yol: [w(-8.6, -10.5, 4.6), w(-6.2, -8.4, 2.6)], bak: w(0, 0, 3.4), ad: "Özdemiroğlu Osman Paşa Türbesi", yazi: "Kafkasya ve Tebriz seferlerinin komutanı, sadrazam Özdemiroğlu Osman Paşa burada yatar. 1585'te dönüş yolunda vefat etti, vasiyeti üzerine Diyarbakır'a defnedildi." },
    { yol: [w(-1.2, -7.4, 1.75)], bak: w(-0.4, -3.7, 2.5), ad: "Siyah ve beyaz taş", yazi: "Duvarlar siyah bazalt ile açık renkli taşın sırayla dizilmesiyle örülmüştür. Her yüzde sivri kemerli bir niş, içinde demir parmaklıklı bir pencere vardır." },
    { yol: [w(-5.6, -4.5, 1.9), w(-6.6, 4.6, 1.8), w(-3.4, 9.8, 1.75), w(0, 10.6, 1.72)], bak: w(0, B1, 2.2), ad: "Giriş", yazi: "Kapı kuzeydeki bazalt odaya açılır. Kapının kemerinde siyah ve beyaz taşlar art arda dizilidir." },
    { yol: [w(0, 8.4, 1.75), w(0, 6.75, 1.72)], bak: w(0, 3.75, 2.35), ad: "Türbe kapısı ve kitabe", yazi: "Türbe kapısının üstünde 1585 yılını veren mermer kitabe yer alır. Yazısını fotoğraflardan harf harf doğrulayamadığımız için modelde yerine bezeme kondu." },
    { yol: [w(0, 5.2, 1.75), wt(0, 3.2, 1.62), wt(1.95, 2.0, 1.72)], bak: wt(-0.75, -0.55, 1.4), ad: "Kabrin başında", yazi: "Kabir, mermer bloklardan yapılmış yüksek bir sandukadır. Baş taşında dilimli bir sarık vardır. Burada sessizce Fâtiha okunur." },
    { yol: [wt(0.6, 2.2, 1.66), wt(-1.6, 1.85, 1.66)], bak: wt(0.9, -1.8, 2.3), ad: "Sekiz nişli oda", yazi: "İçeride sekiz duvarın her birinde derin bir niş bulunur. Pencerelerin geçme desenli ahşap kepenkleri vardır." }
  ];
  o.insan = () => [[...K(0.9, 2.1), g + KT, K(0, -0.3), "dua", "amca"], [...K(3.2, -6.5), g, K(1, -2), "bagli", cep ? "ceketli" : "genc"]];
  o.yap = () => { govde(); cati(); giris(); cevre(); ozIc(S, o); ozCami(S, o, C, r); };

  // Taşı sıralı duvardaki pencere nişi
  function nis(M) {
    const W = 0.58, H = 0.64, en = 0.22, y = 3.07, We = W + 0.07;
    tas(M, SIRA, [-s2, s2], { tur: almas, delik: [{ u0: -We, u1: We, alt: SB, ust: () => y }, { u0: -W - en, u1: W + en, alt: y, ust: kF(W + en, H + en * 1.04, y) }], kir: 0.2 });
    kemer(M, { W, H, y, en, n: 11, z: 0.006, der: 0.2, tur: (i) => (i % 2 ? R.koyu : R.krem) });
    // niş arkası: yanlar sıralı, alınlık açık taş
    const pw = 0.36, ph = SB + 0.04, py = SB + 7 * Q; tas(M, [...SIRA.slice(4, 13), 3.3, 3.55, 3.8], [-We, We], { d0: -0.18, tur: (j) => (j > 7 ? R.krem : j % 2 ? R.baz : R.krem), delik: [{ u0: -pw, u1: pw, alt: ph, ust: () => py }], en: [0.3, 0.6] });
    for (const s of [-1, 1]) for (let j = 0; j < 9; j++) Y("dzTas").dort(M(s * We, SB + j * Q, 0), M(s * We, SB + j * Q, -0.18), M(s * We, SB + (j + 1) * Q, -0.18), M(s * We, SB + (j + 1) * Q, 0), [0, 0, 0.04, 0, 0.04, 0.06, 0, 0.06], kar((j % 2 ? R.baz : R.krem)[j % 5], 0.8));
    { const L = Array.from({ length: 13 }, (_, i) => { const x = -0.33 + (0.66 * i) / 12; return [x, py + Q + 0.055 * (1 - (x / 0.33) ** 2)]; }); yuzN("dzKara", M, [...L], -0.172); yuzN("dzTas", M, [[-0.1, py + Q + 0.05], [0.1, py + Q + 0.05], [0.15, py + 2 * Q], [-0.15, py + 2 * Q]], -0.17, 0.25, R.koyu[0]); }
    kut("dzSilme", M, 0, SB - 0.03, 2 * We, 0.07, -0.18, 0.03, R.koyu[2]);
    const N = P.it(M, 0, -0.18); pencere(N, 0, ph, pw * 2, py - ph, { der: 0.14, z: 0.03 });
    for (const s of [-1, 1]) sutunce(M, s * (We - 0.05), -0.045, 0.052, SB + 0.1, y - 0.24, { c: (j) => kar((j % 2 ? R.krem : R.baz)[1], 1.05), k: SR.gecme });
  }
  function govde() { for (let k = 0; k < 8; k++) { const M = DZ(oct[k], oct[(k + 1) % 8]); if (k === 2) tas(M, [4.55, 4.802, 5.049, HS], [-s2, s2], { tur: (j) => (j % 2 ? R.krem : R.baz) }); else nis(M); } }
  function cati() {
    const c = K(0, 0), f = Math.atan2(U[1], U[0]) - PI / 8, X = (e) => e / Math.cos(PI / 8), y = (h) => g + h;
    cokTorna(S, "dzSilme", c, [[X(A), y(HS - 0.01)], [X(A + 0.14), y(HS + 0.02)], [X(A + 0.27), y(HS + 0.05)], [X(A + 0.27), y(HS + 0.13)]], 8, f, R.koyu[1]); cokTorna(S, "dzKursun", c, [[X(A + 0.3), y(HS + 0.12)], [X(A + 0.3), y(HS + 0.2)], [X(3.3), y(HS + 0.55)]], 8, f, R.kursun);
    S.torna("dzKursun", c, [[3.42, y(HS + 0.45)], [3.4, y(HS + 0.6)], [3.3, y(HS + 0.66)]], 48, kar(R.kursun, 0.9), 8); P.kubbe(c, y(HS + 0.62), 3.3, 1.65); P.alem(c, y(HS + 2.24), 0.75);
  }
  /* Giriş odası */
  function giris() {
    const H = [...SIRA.slice(0, 11), ...P.sira(SB + 7 * Q, HG, 0.28).slice(1)].filter((h, i, L) => !i || h > L[i - 1] + 1e-6), tur = (j) => (j < 4 || j > 10 ? R.baz : j % 2 ? R.baz : R.krem);
    const n = DZ([AW, B1], [-AW, B1]), bt = DZ([-AW, B1], [-AW, 1.9]), dg = DZ([AW, 1.9], [AW, B1]), kw = 0.62, kh = 0.34, ky = 2.08, en = 0.25;
    tas(n, H, [-AW, AW], { tur, delik: [{ u0: -kw, u1: kw, alt: KAT, ust: () => ky }, { u0: -kw - en, u1: kw + en, alt: ky, ust: kF(kw + en, kh + en * 1.04, ky) }, { u0: -0.36, u1: 0.36, alt: 3.55, ust: () => 4.45 }, { u0: -0.24, u1: 0.24, alt: 2.86, ust: () => 3.1 }], kir: 0.2 });
    kemer(n, { W: kw, H: kh, y: ky, en, n: 9, z: 0.02, der: 0.3, tur: (i) => (i % 2 ? R.krem : R.koyu), alt: KAT }); pencere(n, 0, 3.55, 0.72, 0.9, { ah: renk("#54402c") }); kut("dzSilme", n, 0, 2.86, 0.48, 0.24, -0.03, 0.012, R.mermer); levha("dzDal", n, -0.21, 0.21, 2.89, 3.07, 0.014, R.mermer, [0, 0, 0.4, 0.125]);
    for (const s of [-1, 1]) { const c = renk("#7b4d30"), c2 = renk("#643a22"), x = s * (kw - 0.03), z0 = -1.12, z1 = -0.54; kut("icDzAhsap", n, x, KAT + 0.01, 0.045, 2.2, z0, z1, c); for (const [h0, h1] of [[0.12, 0.5], [0.6, 1.2], [1.3, 2.0]]) for (const t of [-1, 1]) for (const [q, e, k] of [[0, 0.036, 0.85], [0.05, 0.048, 1.12]]) kut("icDzAhsap", n, x + t * (e - 0.012), KAT + h0 + q, 0.02, h1 - h0 - 2 * q, z0 + 0.07 + q, z1 - 0.07 - q, kar(c2, k * 1.1)); } // iki kanat içeri açık
    kutK("dzSilme", 0, B1 - 0.12, -0.2, kw * 2 + 0.02, 0.44, 0.2 + KAT, R.koyu[2]); kutK("dzSilme", 0, B1 + 0.3, -0.25, 1.7, 0.5, 0.27, R.koyu[1]);
    const px = bt.l / 2 - 2.0; tas(bt, H, [-bt.l / 2, bt.l / 2], { tur, delik: [{ u0: px - bt.l + 2 * 2 - 0.38, u1: px - bt.l + 4 + 0.38, alt: SB + 0.02, ust: () => SB + 7 * Q }], kir: 0.2 }); pencere(bt, px - bt.l + 4, SB + 0.02, 0.76, 7 * Q - 0.02, { der: 0.14 }); tas(dg, H, [-dg.l / 2, dg.l / 2], { tur, delik: [{ u0: -px + dg.l - 4 - 0.38, u1: -px + dg.l - 4 + 0.38, alt: SB + 0.02, ust: () => SB + 7 * Q }], kir: 0.2 }); pencere(dg, -px + dg.l - 4, SB + 0.02, 0.76, 7 * Q - 0.02, { der: 0.14 });
    kutK("dzSilme", 0, (3.4 + B1 + 0.2) / 2, HG, 2 * AW + 0.4, B1 + 0.2 - 3.4, 0.12, R.koyu[1]); { const c = K(0, 5.75); S.torna("dzKursun", c, [[1.86, g + HG + 0.1], [1.84, g + HG + 0.3], [1.72, g + HG + 0.36]], 40, R.kursun, 6); P.kubbe(c, g + HG + 0.34, 1.74, 0.85, { kab: 12 }); }
  }
  /* Avlu: ara duvar, tabela, hazire, kuru ot */
  function cevre() {
    const m = DZ([-8.75, 14], [-8.75, 5.2]), H = 2.35, d = m.l / 2, gx = 14 - 12.9 - d; // gx: kapı ekseni
    for (const [M, x, y] of [[m, gx, 14 - 9.2 - d], [DZ([-8.3, 5.2], [-8.3, 14]), -gx, -(14 - 9.2 - d)]]) { tas(M, P.sira(-0.3, H, 0.27), [-d, d], { delik: [{ u0: x - 0.62, u1: x + 0.62, alt: -1, ust: () => 2.1 }, { u0: y - 0.42, u1: y + 0.42, alt: 0.95, ust: () => 1.75 }], kir: 0.25 }); yan("dzTas", M, [[x - 0.62, 0], [x - 0.62, 2.1], [x + 0.62, 2.1], [x + 0.62, 0]], 0, -0.23, R.koyu[0]); yan("dzTas", M, [[y - 0.42, 0.95], [y + 0.42, 0.95], [y + 0.42, 1.75], [y - 0.42, 1.75], [y - 0.42, 0.95]], 0, -0.23, R.koyu[0]); } lokma(m, 14 - 9.2 - d, 0.95, 0.84, 0.8, -0.22, {}); kutK("dzSilme", -8.525, 9.6, H, 0.66, 8.9, 0.16, R.koyu[2]);
    for (const [p, q] of [[[-8.6, -8.2], [10.2, -10.0]], [[7.9, -5.2], [10.1, 3.6]], [[10.1, 3.6], [10.4, 14]]]) { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], N = [-u[1] * 0.4, u[0] * 0.4], F = DZ(p, q), G = DZ([q[0] + N[0], q[1] + N[1]], [p[0] + N[0], p[1] + N[1]]), h = p[0] < 0 ? 0.75 : 1.9; for (const M of [F, G]) tas(M, P.sira(-0.4, h, 0.27), [-l / 2, l / 2], { kir: 0.25 }); kut("dzSilme", F, 0, h, l + 0.1, 0.12, -0.46, 0.06, R.koyu[2]); }
    // bilgi tabelası: iki demir direk, küçük yazılar çizgi
    { const M = DZ([-2.75, 8.6], [-4.15, 8.1]); for (const s of [-1, 1]) { cubuk(S, "dzDemir", M(s * 0.66, -0.1, 0), M(s * 0.66, 2.02, 0), 0.032, R.demir, 8); S.torna("dzDemir", M.at(s * 0.66), [[0.05, g + 2.0], [0.055, g + 2.05], [0.004, g + 2.11]], 10, R.demir); } levha("ozTabela", M, -0.62, 0.62, 0.98, 1.72, 0.025); kut("dzDemir", M, 0, 0.94, 1.3, 0.82, -0.02, 0.018, R.demir); }
    const kt = [["#7c7f3f"], ["#5d6b34"], ["#8d8a55"]].map(([c]) => renk(c)); for (let i = 0; i < (cep ? 40 : 160); i++) { const f = r() * 2 * PI, q = A / Math.cos(PI / 8) + 0.1 + r() * 0.25, p = K(Math.cos(f) * q, Math.sin(f) * q); if (Math.cos(f) * Math.cos(f) > 0.1 || Math.sin(f) < 0) if (r() < 0.45) ot(Y("dzBitki"), [p[0], p[1], g], 0.06 + r() * 0.1, r, kt, 4); }
    // koltuk sıraları: güney duvarın önünde ziyaretçi sandalyeleri
    for (const [a, b, t] of [[1.3, -4.35, 0.03], [1.95, -4.37, -0.05], [-3.2, -3.35, -0.75], [-2.75, -3.8, -0.8]]) { const u = [Math.cos(t) * U[0] - Math.sin(t) * U[1], Math.cos(t) * U[1] + Math.sin(t) * U[0]], v = [-u[1], u[0]], c = K(a, b), at = (x, z) => [c[0] + u[0] * x + v[0] * z, c[1] + u[1] * x + v[1] * z], kz = renk("#7a2228"); S.kutu("dzBoya", c, u, g + 0.44, 0.42, 0.42, 0.06, kz); S.kutu("dzBoya", at(0, 0.21), u, g + 0.58, 0.38, 0.045, 0.36, kz); for (const [x, z] of [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]]) cubuk(S, "dzDemir", [...at(x * 1.1, z * 1.1), g], [...at(x, z), g + (z > 0 ? 0.92 : 0.45)], 0.012, R.demir, 5); }
  }
  return o;
}
const tabela = (x, w, h) => { x.fillStyle = "#23292b"; x.fillRect(0, 0, w, h); x.strokeStyle = "#8b9190"; x.lineWidth = 6; x.strokeRect(14, 14, w - 28, h - 28); x.fillStyle = "#e4e6e2"; x.font = "700 42px Arial, sans-serif"; x.textAlign = "center"; x.fillText("KİTABE VE TÜRKÇE TERCÜMESİ", w / 2, 78, w - 90); x.fillStyle = "rgba(228,230,226,.55)"; for (let i = 0; i < 12; i++) x.fillRect(60, 118 + i * 28, 330 + ((i * 97) % 300), 7); };

