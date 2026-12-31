// TORUMTAY TÜRBESİ (Amasya, 1278): Gök Medrese Camii'nin karşısında, iki köşesi kule gibi yuvarlanan yüksek güney duvarlı kesme taş türbe.
// Dayanak: OpenStreetMap yapı sınırı (13,4 x 16,1 m), Dosseman'ın Commons fotoğrafları (CC BY-SA 4.0), Amasya İl Kültür Müdürlüğü'nün tanıtımı. Yükseklikler fotoğraf oranından çözüldü.
// Yerel eksen haritadakiyle aynıdır: x doğu, y kuzey. s = +1 doğu, -1 batı.
import { cevre30 } from "./bulut-d-cevre30.js";
import { renk, uz } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { tasDuvar as orgu, profil, ag } from "./uc-kumbetler-orgu.js";
import { gozler, kusakYol } from "./hudavend-hatun-oyma.js";
import { dalAgi } from "./bulut-d-tas32.js";
import { toMalzeme, kabartilar, SK, KS, PK, KP } from "./torumtay-doku.js";
import { toCevre } from "./torumtay-cevre.js";
import { toIc, toCanli } from "./torumtay-ic.js";
// Geri çekilmiş duvar yüzünde taş yanları öne uzamasın: sabit derinlik düzlemin kendisine verilir
const tasDuvar = (Y, M, H, U, a) => { const d = a.kal?.() ?? 0; return Math.abs(d) > 0.025 ? orgu(Y, (u, h, z = 0) => M(u, h, z + d), H, U, { ...a, kal: null }) : orgu(Y, M, H, U, a); };

const PI = Math.PI, kar = (c, k) => c.map((v) => v * k), T_ = (L) => L.map((c) => renk(c));
export const AB = 5.1, YS = -8, YN = 8, TX = 5.2, TY = -6.65, TR = 1.35, HP = 10, HY = 8.7, FL = 1.5, DX = 3.9; // gövde yarı eni, güney ve kuzey yüzler, köşe kulesi, güney duvarı ve yan duvar yüksekliği, iç zemin, kapının yeri
const TAS = T_(["#b0a08a", "#a7967f", "#b7a792", "#a08e77", "#ac9a83", "#b4a28b", "#a5937c"]), OZEL = T_(["#bdb7ab", "#a98b72", "#8f7f6b", "#bdac97", "#947d66", "#aaa396"]), MER = T_(["#b9b2a4", "#b0a99b", "#c1baac", "#b5ac9c"]), BOZ = T_(["#94928b", "#8b8982", "#9d9b94"]), PEMBE = T_(["#b89f8b", "#ae937f"]);
export const kemer = (w, y0, r) => { const R = (w * w + r * r) / (2 * w); return (u) => y0 + Math.sqrt(Math.max(0, R * R - (Math.abs(u) + R - w) ** 2)); }; // iki merkezli sivri kemer
export const kemerYol = (w, y0, r, n = 24) => { const f = kemer(w, y0, r); return Array.from({ length: n + 1 }, (_, i) => { const u = -w * Math.cos((i / n) * PI); return [u, f(u)]; }); };

export function torumtay(S) {
  const G0 = S.ham(0, 4) + 0.5, G = G0 + 0.06, r = rasgele(1278), w = (x, y, h) => [x, y, G + h], Yb = (a) => S.b(a);
  const icte = (x, y) => Math.abs(x) < 2.75 && y > -5.85 && y < 6.05, SAN = [[3.6, 1.2], [1.9, 1.15], [0.2, 1.15], [-1.5, 1.2], [-3.2, 1.15]];
  const serbest = (x, y) => {
    if (x > 2.6 && x < 7.7 && Math.abs(y - DX) < 0.42) return true; if (x > 5.5 && x < 7.7 && y > 3.1 && y < 6.1) return true; if (x > 6.9 && x < 7.7 && y > 0.4 && y <= 3.1) return true;
    if (icte(x, y)) { if (x < -1.75 && y > -5.4) return x < -2.1; for (const [b, l] of SAN) if (Math.abs(x + 0.35) < l + 0.35 && Math.abs(y - b) < 0.72) return false; return !(Math.abs(x - 2) < 0.8 && Math.abs(y + 4.6) < 0.6); }
    if (Math.abs(x) < 8.2 && y > -8.3 && y < 8.3) return Math.abs(x) > 7 && x < 0 ? undefined : x > 8 ? undefined : false; return undefined;
  };
  const o = { T: (x, y) => [x, y],
    G, w, r, SAN, merkez: [0, 0], yari: 8.4, on: [0.2, -1], serbest, icKat: G + FL, tepe: 14.5, icMerkez: [0, 0], dolu: [[[-6.9, -8.1], [6.9, -8.1], [8.1, 0.3], [8.1, 6.5], [6.9, 8.1], [-6.9, 8.1]], [[-11.4, -50.6], [10.9, -51.8], [12.8, -15.2], [-9.8, -15.0]], [[12, -28.8], [19.6, -28.8], [19.6, -21.2], [12, -21.2]]],
    yer: (x, y, b) => { const dx = Math.max(0, -19 - x, x - 22), dy = Math.max(0, -16 - y, y - 9), d = Math.hypot(dx, dy * (y > 0 ? 1.6 : 1)), t = Math.min(1, d / 24); return G0 + (b - G0) * t * t * (3 - 2 * t); },
    sil: (b) => /Torumtay|Gökmedrese/i.test(b.ad || "") || (b.ek && b.m[0] > 11 && b.m[0] < 25 && b.m[1] > -34 && b.m[1] < -18) || Math.hypot(...b.m) < 9,
    alan: [["tasZ", [[-9.4, 9.2], [-9.4, -15.2], [22, -15.2], [22, -9.6], [10, -9.6], [10, 9.2]]], ["cim", [[-19, 9], [-19, -8.4], [-9.4, -8.4], [-9.4, 9]]], ["cim", [[10, 9], [10, -9], [21.6, -9], [21.6, 9]]]],
    agac: [["cinar", 13.5, 11.5, 0.95], ["cam", 18.6, 6.6, 0.8], ["cinar", -16.5, 5, 0.9], ["cinar", -17, -4, 0.7], ["cinar", 23.5, 10.5, 0.6], ["servi", -21, -13, 0.9]],
    vakit: "ogle", hedefKay: [-0.8, -7.6], bakis: { u: [-0.79, -0.613], e: 0.15, d: 12.6 }, yuru: [9.2, -12, 7.3, 0.6], engeller: [], icMalzeme: () => { const m = toMalzeme(); m.toKapiMer = m.toMer; m.icToKapiSiva = m.icToSiva; return m; }, icCanli: (K, sahne) => toCanli(o, S, K, sahne)
  };
  o.ziyaret = () => [
    { yol: [w(8.2, -13.2, 2.3), w(4.4, -13.4, 1.75)], bak: w(0, -7.6, 5.0), ad: "Torumtay Türbesi", yazi: "Amasya'yı yöneten Selçuklu emîri Seyfeddin Torumtay'ın türbesi 1278 tarihlidir. Kendi yaptırdığı Gök Medrese Camii'nin tam karşısında durur." },
    { yol: [w(0.9, -13.0, 1.7), w(0.2, -11.6, 1.7)], bak: w(0, -7.6, 4.9), ad: "Mermer pencere", yazi: "Pencere, iç içe çerçevelerin ortasında mermer bir nişe oturur. Nişin içinde dört satırlık yapım kitâbesi, onun da üstünde âyet yazılı bir kuşak vardır. Yazıların yeri burada bezemeyle gösterildi." },
    { yol: [w(4.2, -13.8, 1.7), w(8.0, -14.4, 1.65)], bak: w(4.4, -7.8, 7.8), ad: "Yüksek kabartmalar", yazi: "Selçuklu türbelerinde süs çoğu zaman kapı ve pencerededir; burada ise güney duvarının iki üst köşesinde toplanır. Derin oyulmuş palmetlerin yarım kaldığı düşünülür." },
    { yol: [w(9.4, -9.6, 1.8), w(10.6, -4.6, 1.8)], bak: w(6.2, -4.4, 3.4), ad: "Köşe kulesi ve doğu yüzü", yazi: "Köşe, aşağıda oymalı küçük kemerlerle başlar, yukarı çıktıkça yuvarlanır. Yan yüzlerde sivri kemerli birer pencere ve duvarı destekleyen taş ayaklar vardır." },
    { yol: [w(9.4, 0.4, 1.8), w(7.3, 1.2, 2.2), w(7.2, 3.7, 3.1), w(7.4, 4.5, 3.15)], bak: w(4.4, DX, 3.0), ad: "Merdivenli giriş", yazi: "Türbe iki katlıdır: altta mezar odası, üstte sandukaların bulunduğu salon. Salona doğudaki taş merdivenle çıkılır." },
    { yol: [w(3.6, DX, 3.1), w(1.6, 4.0, 3.15)], bak: w(-0.4, -1.2, 2.6), ad: "Türbenin içi", yazi: "Sivri beşik tonozlu tek salondur. Tonozun tuğla örgüsü ve moloz duvarlar sıvanın altında kalmıştır. Torumtay'ın çocukları ve torunları da burada yatar." },
    { yol: [w(2.0, 1.4, 3.15), w(1.85, -0.9, 3.1)], bak: w(0.4, -1.55, 2.2), ad: "Seyfeddin Torumtay", yazi: "Onun sandukasını kabartma âyetler ve yaldızlı gülçeler süsler. Torumtay 1267'de Gök Medrese Camii'ni de yaptırmıştı." },
    { yol: [w(-4.6, -9.4, 1.8), w(-7.6, -8.8, 1.7)], bak: w(3.0, -15.2, 4.6), ad: "Gök Medrese Camii", yazi: "Karşıdaki cami, medrese ve türbeyi bir araya getirir. Adını, köşedeki kümbetin mavi sırlı tuğlalarından aldığı kabul edilir." }
  ];
  o.insan = () => [[-2.9, -10.2, G0, [0, -8], "dua", "amca"], [4.6, -10.6, G0, [0, -8], "bagli", "genc"], [11.2, -10.6, G0, [6, -6], "dua", "hanim"], [2.0, -2.4, G + FL, [-0.3, -1.5], "dua", "amca", 1]];

  const ts = (k = 1, L = TAS) => kar(L === TAS && r() < 0.13 ? OZEL[(r() * 6) | 0] : L[(r() * L.length) | 0], (0.88 + r() * 0.2) * k), mer = (k = 1) => ts(k, r() < 0.4 ? BOZ : r() < 0.07 ? PEMBE : MER);
  const oy = (M, yol, en, d, k, c, s0 = 0) => kusakYol(Yb("toOyma"), M, yol, en, d, SK[k], KS, c, { s0 });
  const MS = (u, h, d = 0) => w(u, YS - d, h), MN = (u, h, d = 0) => w(-u, YN + d, h), MY = (s) => (u, h, d = 0) => w(s * (AB + d), u, h);
  const sirala = (L) => { const o2 = [L[0]]; for (let i = 1; i < L.length; i++) { const n = Math.max(1, Math.round((L[i] - L[i - 1]) / 0.41)); for (let k = 1; k <= n; k++) o2.push(L[i - 1] + ((L[i] - L[i - 1]) * k) / n); } return o2; };
  // Alttaki sıralar iri ve açık renk, yukarısı gözenekli sarı-boz; dökük taşlar koyu
  const tasR = (j, z, u, h) => { const alt = h < 1.05; if (alt && z() < 0.55) return kar(MER[(z() * 4) | 0], 0.86 + z() * 0.14); const c = z() < 0.12 ? OZEL[(z() * 6) | 0] : TAS[(z() * 7) | 0]; return kar(c, (0.86 + z() * 0.2) * (h < 2.2 ? 0.93 : 1) * (h > 9.3 ? 0.95 : 1)); };
  const duvar = (M, H, U, delik = [], ek = {}) => tasDuvar(Yb("toTas"), M, H, U, { r, en: (j) => (H[j] < 1 ? [0.8, 1.5] : [0.45, 1.05]), g: 0.004, gu: 0.004, dd: 0.02, delik, kal: () => (r() - 0.5) * 0.014, renk: tasR, ...ek });
  // Kapalı yol boyunca kemer/dikdörtgen boşluğun yan yüzü
  const govdeYuz = (ad, M, yol, d0, d1, c, n = 1) => { const t = [0]; for (let i = 1; i < yol.length; i++) t.push(t[i - 1] + uz(yol[i - 1], yol[i]) / 4); ag(Yb(ad), (i, j) => M(yol[i][0], yol[i][1], d0 + ((d1 - d0) * j) / n), yol.length - 1, n, c, (i, j) => [(j * (d0 - d1)) / n / 4, t[i]]); };
  const levha = (M, n, d, k, c, kose = null) => { const X = n.map((q) => q[0]), Z = n.map((q) => q[1]), a = Math.min(...X), b = Math.max(...X), e = Math.min(...Z), f = Math.max(...Z), uv = ([u, h]) => [(k + 0.02 + 0.96 * ((u - a) / (b - a))) / KP, 0.02 + 0.96 * ((h - e) / (f - e))], m = kose || [(a + b) / 2, (e + f) / 2]; for (let i = 0; i < n.length; i++) { const p = n[i], q = n[(i + 1) % n.length]; Yb("toPano").dort(M(...m, d), M(...p, d), M(...q, d), M(...q, d), [...uv(m), ...uv(p), ...uv(q), ...uv(q)], c); } };
  Object.assign(o, { MY, MS, ts, mer, oy, sirala, govdeYuz, levha, tasR });
  const silmeK = (d0, d1, e = 0.16) => [[0, d0, 0.7], [0, d1 + 0.035, 0.95], [0.02, d1 + 0.055, 1.04], [e * 0.6, d1 + 0.055, 1], [e * 0.72, d1 + 0.02, 0.75], [e, d1 + 0.015, 0.95], [e, d1 - 0.01, 0.8]];
  o.yap = () => { if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => !(x > -13 && x < 23 && y > -53 && y < 11)); guney(); [1, -1].forEach((s) => { kule(s); kaide(s); yan(s); }); kuzey(); cati(); merdiven(); toIc(S, o); toCevre(S, o); S.lambaNok.push(w(9.6, -7, 3.4), w(-9.8, -7, 3.4)); };

  /* ================= Güney yüzü ================= */
  function guney() {
    duvar(MS, sirala([-0.7, 0, 0.52, 1.1, HP]), () => [-TX, TX], [{ u0: -2.5, u1: 2.5, alt: 1.1, ust: () => 9.72 }]);
    const ser = [0, 0, 1, 0, 1, 0, 0, 1, 1, 0], abl = (j, z, u, h) => (h > 6.6 && z() < 0.1 ? kar(PEMBE[z() < 0.5 ? 0 : 1], 0.95) : kar(ser[j % 10] ? BOZ[(z() * 3) | 0] : MER[(z() * 4) | 0], 0.92 + z() * 0.12)), H1 = sirala([1.1, 9.72]);
    const cer = (U, d, delik) => tasDuvar(Yb("toMer"), MS, H1, () => [-U, U], { r, en: [0.4, 0.75], g: 0.002, gu: 0.002, dd: 0.01, delik, kal: () => d, renk: abl });
    cer(2.5, 0.03, [{ u0: -1.78, u1: 1.78, alt: 1.1, ust: () => 9.2 }]); cer(1.78, -0.12, [{ u0: -1.42, u1: 1.42, alt: 1.75, ust: kemer(1.42, 5.08, 1.78) }, { u0: -0.86, u1: 0.86, alt: 7.0, ust: () => 8.8 }, { u0: -1.78, u1: 1.78, alt: 9.2, ust: () => 9.8 }]);
    const U = (a, h0, h1) => [[-a, h0], [-a, h1], [a, h1], [a, h0]], ab = (i) => MER[(i + 1) % 4];
    profil(Yb("toMer"), MS, U(2.5, 1.1, 9.72), [[-0.02, 0.03, 0.9], [-0.02, 0.075, 0.95], [0.09, 0.075, 1.02], [0.11, 0, 0.7]], MER[0]); profil(Yb("toMer"), MS, U(1.78, 1.1, 9.2), silmeK(-0.13, 0.03, 0.2), ab); profil(Yb("toMer"), MS, U(0.86, 7.0, 8.8), silmeK(-0.27, -0.12, 0.2), MER[2]);
    // En üstteki çıkıntılı silmeler: altlarında koyu gölge bırakır
    for (const [a, h, d] of [[2.62, 9.72, 0.05], [1.86, 9.2, 0.05], [0.96, 8.8, -0.1]]) profil(Yb("toMer"), MS, [[-a, h], [a, h]], [[-0.02, d, 0.5], [0, d + 0.07, 0.75], [0.05, d + 0.1, 1.05], [0.1, d + 0.1, 1], [0.12, d, 0.9]], MER[1]);
    // İç çerçeve: küçük pencere ve üstünde âyet kuşağının yeri
    tasDuvar(Yb("toMer"), MS, [7.0, 7.4, 7.8, 8.15, 8.5, 8.8], () => [-0.86, 0.86], { r, en: [0.5, 1], g: 0.002, delik: [{ u0: -0.23, u1: 0.23, alt: 7.04, ust: kemer(0.23, 7.4, 0.32) }], kal: () => -0.26, renk: (j, z) => kar(j === 3 ? BOZ[0] : MER[(z() * 4) | 0], 0.95) });
    { const y = [[-0.23, 7.04], ...kemerYol(0.23, 7.4, 0.32, 12), [0.23, 7.04]]; govdeYuz("toMer", MS, y, -0.26, -0.5, kar(MER[1], 0.8)); profil(Yb("toAhsap"), MS, y, [[-0.05, -0.44], [-0.05, -0.4], [0, -0.4], [0, -0.44]], [1, 1, 1]); Yb("toKara").dort(MS(-0.24, 7.02, -0.47), MS(0.24, 7.02, -0.47), MS(0.24, 7.77, -0.47), MS(-0.24, 7.77, -0.47), [0, 0, 1, 0, 1, 1, 0, 1]); }
    oy(MS, [[-0.58, 8.13], [0.58, 8.13]], 0.3, -0.235, "rumi", MER[0]); profil(Yb("toMer"), MS, [[-0.6, 8.11], [0.6, 8.11], [0.6, 8.45], [-0.6, 8.45]], [[0, -0.25], [0, -0.21], [-0.04, -0.21], [-0.05, -0.26]], MER[2], { kapali: true });
    // Niş: oymalı kemer kuşağı, sütunceler, derin yan yüz
    const yi = kemerYol(1.08, 5.08, 1.36, 28), yd = kemerYol(1.42, 5.08, 1.78, 28); { const Y = Yb("toOyma"); let s = 0; for (let i = 0; i < 28; i++) { const a = yi[i], b = yi[i + 1], c = yd[i + 1], d = yd[i], l = uz(a, b) / 1.48, u0 = (SK.rumi + 0.012) / KS, u1 = (SK.rumi + 0.988) / KS; Y.dort(MS(...a, -0.03), MS(...b, -0.03), MS(...c, -0.03), MS(...d, -0.03), [u0, s, u0, s + l, u1, s + l, u1, s], kar(i % 5 === 2 ? PEMBE[0] : MER[i % 4], 0.98)); s += l; } }
    profil(Yb("toMer"), MS, yd, [[-0.02, -0.13, 0.6], [-0.02, 0.01, 0.95], [0.04, 0.01, 1.05], [0.07, -0.13, 0.8]], BOZ[1]); const yk = [[-1.08, 1.95], ...yi, [1.08, 1.95]]; govdeYuz("toMer", MS, yk, -0.03, -0.62, (i) => kar(MER[i % 4], 0.82), 2);
    for (const e of [-1, 1]) { for (let k = 0; k < 8; k++) { const h0 = 1.95 + k * 0.4, h1 = h0 + 0.398; Yb("toMer").dort(MS(e * 1.08, h0, -0.2), MS(e * 1.42, h0, -0.2), MS(e * 1.42, h1, -0.2), MS(e * 1.08, h1, -0.2), [0, h0 / 4, 0.09, h0 / 4, 0.09, h1 / 4, 0, h1 / 4], kar(mer(), 0.86)); Yb("toMer").dort(MS(e * 1.42, h0, -0.2), MS(e * 1.42, h0, -0.12), MS(e * 1.42, h1, -0.12), MS(e * 1.42, h1, -0.2), [0, h0 / 4, 0.02, h0 / 4, 0.02, h1 / 4, 0, h1 / 4], MER[1]); }
      const p = [e * 1.25, YS + 0.09]; S.torna("toMer", p, [[0.13, G + 1.95], [0.13, G + 4.72], [0.15, G + 4.75], [0.15, G + 4.8], [0.125, G + 4.82]], 18, MER[0]); S.torna("toOyma", p, [[0.13, G + 4.82], [0.15, G + 4.95], [0.21, G + 5.1], [0.215, G + 5.15]], 16, BOZ[0], 1 / KS, 0.6); S.kutu("toMer", p, [1, 0], G + 5.13, 0.44, 0.36, 0.06, MER[1]); }
    profil(Yb("toMer"), MS, [[-1.48, 1.85], [1.48, 1.85]], [[-0.12, -0.14, 0.6], [-0.1, -0.02, 0.85], [-0.03, 0.05, 1], [0.05, 0.05, 1.05], [0.1, -0.02, 1], [0.12, -0.65, 0.9]], MER[0]);
    // Nişin arkası: demir parmaklıklı pencere, kitâbe levhasının yeri, madalyon
    tasDuvar(Yb("toMer"), MS, [1.95, 2.35, 2.8, 3.25, 3.7, 4.2, 4.7, 5.2, 5.7, 6.2, 6.62], () => [-1.16, 1.16], { r, en: [0.6, 1.2], g: 0.002, delik: [{ u0: -0.71, u1: 0.71, alt: 2.1, ust: () => 4.25 }], kal: () => -0.62, renk: (j, z) => kar(j === 5 ? BOZ[1] : MER[(z() * 4) | 0], 0.93) });
    levha(MS, [[-0.6, 4.62], [0.6, 4.62], [0.6, 5.42], [-0.6, 5.42]], -0.6, PK.satir, BOZ[0]); profil(Yb("toMer"), MS, [[-0.6, 4.62], [0.6, 4.62], [0.6, 5.42], [-0.6, 5.42]], [[0, -0.6], [0, -0.56], [-0.05, -0.56], [-0.07, -0.61]], MER[2], { kapali: true }); levha(MS, Array.from({ length: 32 }, (_, i) => [0.3 * Math.cos((i / 32) * 2 * PI), 5.98 + 0.3 * Math.sin((i / 32) * 2 * PI)]), -0.6, PK.madalyon, MER[1]);
    pencere(MS, 0, 0.71, 2.1, 2.15, -0.62, null);
    kabartma();
  }
  // Demir parmaklıklı pencere: yan yüzler, koyu cam, lokmalı ızgara
  function pencere(M, m, a, y, H, d, ust, adT = "toMer") {
    const y1 = y + H, yol = [[m - a, y], ...(ust ? Array.from({ length: 13 }, (_, i) => { const u = -a * Math.cos((i / 12) * PI); return [m + u, ust(u)]; }) : [[m - a, y1], [m + a, y1]]), [m + a, y]], Hu = (u) => (ust ? ust(u - m) : y1); govdeYuz(adT, M, yol, d, d - 0.34, kar(MER[1], 0.72)); Yb(adT).dort(M(m - a, y, d), M(m + a, y, d), M(m + a, y, d - 0.34), M(m - a, y, d - 0.34), [0, 0, 0.3, 0, 0.3, 0.1, 0, 0.1], kar(MER[0], 0.9));
    Yb("toKara").dort(M(m - a, y, d - 0.3), M(m + a, y, d - 0.3), M(m + a, y1 + 0.05, d - 0.3), M(m - a, y1 + 0.05, d - 0.3), [0, 0, 1, 0, 1, 1, 0, 1]); const n = Math.round((2 * a) / 0.17), k = Math.round(H / 0.19); for (let i = 1; i < n; i++) { const u = m - a + (2 * a * i) / n; cubuk(S, "toDemir", M(u, y, d - 0.1), M(u, Hu(u), d - 0.1), 0.012, [1, 1, 1], 5); } for (let j = 1; j < k; j++) { const h = y + (H * j) / k; if (ust && h > ust(a * 0.8)) continue; cubuk(S, "toDemir", M(m - a, h, d - 0.1), M(m + a, h, d - 0.1), 0.012, [1, 1, 1], 5); }
  }
  o.pencere = pencere;

  /* ================= Yüksek kabartmalar ================= */
  function kabart(M, [u0, u1, h0, h1], der, H, n, m, c, asin = () => 1, kn = 0.05) {
    ag(Yb("toSilme"), (i, j) => { const s = i / n, t = j / m, k = Math.min(1, Math.min(s, 1 - s) / kn, Math.min(t, 1 - t) / kn); return M(u0 + (u1 - u0) * s, h0 + (h1 - h0) * t, 0.012 + (k <= 0 ? -0.02 : der * H(s, t) * asin(s, t))); }, n, m, (i, j) => { const s = i / n, t = j / m, q = H(s, t), a = asin(s, t); return kar(c, (0.34 + 0.78 * q) * a + 0.82 * (1 - a)); }, (i, j) => [(u0 + ((u1 - u0) * i) / n) / 4, (h0 + ((h1 - h0) * j) / m) / 4]);
  }
  function kabartma() {
    const K = (o.K = kabartilar()), c = renk("#b8a085"), gur = (a, b) => 0.5 + 0.5 * Math.sin(a * 9.1 + 2 * Math.sin(b * 7.3)) * Math.cos(b * 11.7 + a * 3);
    for (const e of [-1, 1]) {
      const pb = e > 0 ? 7.0 : 7.3, a = e > 0 ? 3.1 : -4.74, b = e > 0 ? 4.74 : -3.1, dok = (s, t) => { const z = e > 0 ? 1.0 - 0.42 * Math.abs(s - 0.5) : 0.72 + 0.2 * Math.sin(s * 9); return t > z ? 0.06 : 1; };
      dalAgi(S, "toSilme", MS, [a, b, pb, 8.76], 4, e > 0 ? 5 : 4, 0.15, c, { kal: (s, t) => dok(s, t) === 1 }); profil(Yb("toSilme"), MS, [[a, pb], [b, pb]], [[-0.05, 0], [-0.05, 0.12], [0, 0.15, 1.05], [0.03, 0.13], [0.04, 0.02, 0.5]], c); 
      // Panoyu üç yandan saran palmetli kuşak; dökülen parçaların yerinde düz taş
      const x0 = a - 0.1, x1 = b + 0.1; oy(MS, [[x1, 8.95], [x1, pb - 0.1], [x0, pb - 0.1], [x0, e > 0 ? 8.1 : 8.7]].reverse(), 0.3, 0.02, "palmetli", (u, h) => kar(h > 8.4 ? OZEL[5] : TAS[2], h > 8 ? 0.95 : 1.05));
      for (const q of [0.02, 0.33]) profil(Yb("toSilme"), MS, [[x0 - q, pb - 0.1 - q], [x1 + q, pb - 0.1 - q]], [[-0.012, 0.01], [-0.012, 0.035], [0.012, 0.035], [0.012, 0.01]], TAS[1]);
      // Köşedeki sütunce, başlığı ve üstündeki oymalı ayak
      const p = [e * 5.12, YS - 0.03]; S.torna("toSilme", p, [[0.12, G + 2.85], [0.12, G + 6.72], [0.145, G + 6.75], [0.145, G + 6.8], [0.11, G + 6.82]], 16, TAS[1]); S.torna("toOyma", p, [[0.115, G + 6.82], [0.13, G + 6.95], [0.2, G + 7.12], [0.205, G + 7.18]], 16, TAS[4], 1 / KS, 0.7); S.kutu("toSilme", p, [1, 0], G + 7.16, 0.42, 0.34, 0.06, TAS[2]);
      const My = (u, h, d = 0) => { const t = u / 0.14; return w(p[0] + (0.14 + d) * Math.sin(t), p[1] - (0.14 + d) * Math.cos(t), h); }; kabart(My, [-0.24, 0.24, 7.22, 8.75], 0.07, K.ayak, 24, 90, c, (s, t) => (t > 0.86 ? 0.2 : 1), 0.02);
    }
  }

  /* ================= Köşe kuleleri ================= */
  function kule(s) {
    // Aşağıda sekizgen, yukarı çıktıkça yuvarlak
    const sek = (a) => { const k = PI / 4, e = ((((a - PI / 4) % k) + k * 1.5) % k) - k / 2; return 1 / Math.cos(e) * 0.985; }, M = (u, h, d = 0) => { const a = u / TR, t = Math.max(0, Math.min(1, (h - 5.2) / 1.4)), kol = h < 3.95 ? 0.05 * Math.min(1, (3.95 - h) / 0.5) : 0, q = TR * ((1 - t) * sek(a) + t) + kol + d; return w(s * (TX + q * Math.sin(a)), TY - q * Math.cos(a), h); }, tam = TR * PI * 1.02;
    duvar(M, sirala([2.9, 3.45, 3.95, 5.2, 6.95, 8.62]), () => [0, tam], [], { en: [0.38, 0.62], kal: () => (r() - 0.5) * 0.008, renk: (j, z, u, h) => (h > 3.4 && h < 3.95 ? kar(z() < 0.7 ? MER[(z() * 4) | 0] : BOZ[0], 0.93) : tasR(j, z, u, h)) }); duvar(M, [8.62, 9.05, 9.5, HP], () => [0, TR * 2 * PI], [], { en: [0.35, 0.6], kal: () => 0 });
    // Yatay silme (kaval), altındaki geçişin üstünde
    profil(Yb("toSilme"), (u, h, d) => M(u, h, d), Array.from({ length: 41 }, (_, i) => [(i / 40) * tam, 2.78]), [[-0.14, 0.0, 0.5], [-0.1, 0.1, 0.72], [-0.02, 0.17, 0.95], [0.07, 0.15, 1.05], [0.13, 0.08, 1], [0.15, 0.0, 0.9]], (i) => TAS[(i >> 3) % 7]);
    // Bezeme kuşakları: iki ince oyma, üstünde yüksek kabartma
    const c = renk("#b8a085"), son = TR * PI * 0.86; oy(M, Array.from({ length: 25 }, (_, i) => [(i / 24) * son, 6.98]), 0.2, 0.012, "palmetli", TAS[2]); oy(M, Array.from({ length: 25 }, (_, i) => [(i / 24) * son, 7.2]), 0.22, 0.02, "rumi", TAS[0]); oy(M, [[0.02, 8.7], [0.02, 7.42]].reverse(), -0.22, 0.02, "rumi", TAS[5]);
    dalAgi(S, "toSilme", M, [0.26, son, 7.45, 8.72], 9, 3, 0.16, c, { kal: (a, t) => t <= 0.9 + 0.12 * Math.sin(a * 21) });
  }
  // Kulenin altı: köşesi pahlı, üç yüzünde küçük kemer; pah aşağıda sarkıtla kapanır
  function kaide(s) {
    const XD = TX + TR, c = 1.05, h0 = 0.78, h1 = 1.55, pah = (h) => c * Math.max(0, Math.min(1, (h - h0) / (h1 - h0))), H = [-0.7, 0, 0.42, h0, 1.16, h1, 1.95, 2.35, 2.72], tasma = (h) => (h < 0.42 ? 0.1 : h < 0.78 ? 0.05 : 0), D = 1 / Math.SQRT2;
    const Ms = (u, h, d = 0) => w(s * u, YS - d - tasma(h), h), Md = (u, h, d = 0) => { const p = pah(h) / 2; return w(s * (XD - p + (u + d) * D), YS + p + (u - d) * D, h); }, Me = (u, h, d = 0) => w(s * (XD + d + tasma(h)), u, h);
    duvar(Ms, H, (h) => [TX - 0.05, XD - pah(h) + tasma(h)]); duvar(Me, H, (h) => [YS + pah(h) - tasma(h), TY + TR + 0.02]); duvar(Md, H.slice(3), (h) => [-pah(h) * D, pah(h) * D]);
    const kp = (M, m, a, y, hh, oyma2) => { const y2 = kemerYol(a, y + hh * 0.62, hh * 0.38, 14), L = [[-a, y], ...y2, [a, y]].map(([u, h]) => [u + m, h]); if (oyma2) levha(M, L, 0.012, PK.arabesk, TAS[2]); profil(Yb("toSilme"), M, L, [[0, 0, 0.6], [0, 0.045, 0.95], [0.035, 0.05, 1.05], [0.06, 0.0, 0.8]], TAS[0], { kapali: true }); if (!oyma2) { const Y = Yb("toSilme"), mm = [m, y + hh * 0.4]; L.forEach((p, i) => { const q = L[(i + 1) % L.length]; Y.dort(M(...mm, 0.015), M(...p, 0.015), M(...q, 0.015), M(...q, 0.015), [0, 0, 0.05, 0, 0.05, 0.05, 0.05, 0.05], kar(TAS[1], 0.72)); }); } };
    const oym = s > 0; kp(Ms, XD - c + 0.02 - 0.3, 0.17, 1.86, 0.62, oym); kp(Md, 0, 0.3, 1.8, 0.72, oym); kp(Me, YS + c + 0.32, 0.17, 1.86, 0.62, oym);
    if (oym) { oy(Md, [[-0.66, 1.74], [-0.66, 2.6]], -0.26, 0.012, "rumi", TAS[2]); oy(Md, [[0.4, 1.74], [0.4, 2.6]], -0.26, 0.012, "rumi", TAS[2]); for (let j = 0; j < 4; j++) { const t0 = h1 + 0.14 - j * 0.19, t1 = t0 - 0.2, W = Math.max(0.09, 0.62 - j * 0.17); gozler(ag, Yb("toSilme"), Md, -W, W, 0.2, t1, t0, 0.0, 0.055 + 0.01 * j, () => TAS[1], { n: 6, m: 5, ek: 0.02 }); } }
  }

  /* ================= Yan yüzler ================= */
  function yan(s) {
    const M = MY(s), y0 = TY + TR - 0.1, bay = [y0, YN], kapi = s > 0, H = sirala([-0.7, 0, 0.52, 1.1, FL, HY]), ny = -2.75;
    duvar(M, H, () => bay, [{ u0: ny - 1.25, u1: ny + 1.25, alt: 2.35, ust: () => 7.9 }, ...(kapi ? [{ u0: DX - 1, u1: DX + 1, alt: FL, ust: () => 6.4 }] : [])]);
    nis(M, ny, { a: 1.25, y0: 2.35, y1: 7.9, w: 0.66, yb: 2.6, ys: 5.1, rise: 1.45, pen: true }); if (kapi) nis(M, DX, { a: 1, y0: FL, y1: 6.4, w: 0.74, yb: FL, ys: 4.0, rise: 1.25, pen: false });
    if (!kapi) for (const [u, h] of [[2.6, 5.4], [4.6, 4.3]]) { Yb("toKara").dort(M(u - 0.05, h, 0.012), M(u + 0.05, h, 0.012), M(u + 0.05, h + 0.55, 0.012), M(u - 0.05, h + 0.55, 0.012), [0, 0, 1, 0, 1, 1, 0, 1]); }
    // Mezar odasının ince mazgalı
    Yb("toKara").dort(M(ny - 0.07, 0.62, 0.016), M(ny + 0.07, 0.62, 0.016), M(ny + 0.07, 1.02, 0.016), M(ny - 0.07, 1.02, 0.016), [0, 0, 1, 0, 1, 1, 0, 1]);
    // Saçak silmesi ve parapet
    const kr = [[0, 0, 0.55], [0.03, 0.05, 0.8], [0.1, 0.07, 0.95], [0.14, 0.15, 0.75], [0.24, 0.17, 1.02], [0.26, 0.05, 1]]; for (const [a, b] of [[y0, -0.1], [1.5, 6.4]]) profil(Yb("toSilme"), M, [[a, HY - 0.34], [b, HY - 0.34]], kr, TAS[1]);
    ayak(s, -0.1, 1.5); ayak(s, 6.4, YN);
  }
  // Çerçeve içinde sivri kemerli niş
  function nis(M0, m, { a, y0, y1, w: W, yb, ys, rise, pen }) {
    const M = (u, h, d = 0) => M0(m + u, h, d), f = kemer(W, ys, rise), H = sirala([y0, y1]), dB = -0.72, boz = (j, z, u, h) => kar(z() < 0.3 ? TAS[(z() * 7) | 0] : BOZ[(z() * 3) | 0], (0.86 + z() * 0.12)); tasDuvar(Yb("toMer"), M, H, () => [-a, a], { r, en: [0.35, 0.7], g: 0.003, delik: [{ u0: -W, u1: W, alt: yb, ust: f }], kal: () => -0.04, renk: boz });
    profil(Yb("toSilme"), M, [[-a + 0.12, y0], [-a + 0.12, y1 - 0.12], [a - 0.12, y1 - 0.12], [a - 0.12, y0]], [[-0.1, -0.05, 0.7], [-0.08, 0.02, 0.95], [-0.03, 0.03, 1.05], [0.02, 0.0, 0.8], [0.05, 0.04, 1.05], [0.12, 0.035, 0.95], [0.13, -0.05, 0.7]], BOZ[1]); profil(Yb("toSilme"), M, [[-W, yb], ...kemerYol(W, ys, rise, 20), [W, yb]], [[-0.01, -0.06, 0.6], [-0.01, 0.02, 0.95], [0.06, 0.03, 1.05], [0.09, -0.04, 0.8]], BOZ[2]);
    const yol = [[-W, yb], ...kemerYol(W, ys, rise, 20), [W, yb]]; govdeYuz(pen ? "toMer" : "toKapiMer", M, yol, -0.04, dB, (i) => kar(i % 3 ? TAS[2] : BOZ[0], 0.78), 2); Yb("toMer").dort(M(-W, yb, -0.04), M(W, yb, -0.04), M(W, yb, dB), M(-W, yb, dB), [0, 0, 0.3, 0, 0.3, 0.2, 0, 0.2], kar(BOZ[0], 0.95));
    const pw = pen ? 0.5 : 0.52, py = pen ? yb + 0.02 : yb, ph = pen ? 2.15 : 1.98, pu = (u) => py + ph - 0.2 * (u / pw) ** 2 - 0.02; tasDuvar(Yb(pen ? "toMer" : "toKapiMer"), M, sirala([yb, ys + rise]), () => [-W - 0.02, W + 0.02], { r, en: [0.4, 0.8], g: 0.003, delik: [{ u0: -pw, u1: pw, alt: py, ust: pu }], kal: () => dB, renk: boz });
    // Nişin tepesindeki mukarnas dişleri
    if (pen) for (let j = 0; j < 3; j++) { const h = ys + 0.35 + j * 0.3, q = W * [0.92, 0.72, 0.42][j]; gozler(ag, Yb("toSilme"), M, -q, q, 0.3, h, h + 0.32, dB + 0.14 * j, dB + 0.16 * (j + 1), () => kar(BOZ[j % 3], 0.85), { n: 8, m: 6, ek: 0.04 }); }
    if (pen) pencere(M, 0, pw, py, ph, dB, pu); else { // kapı: ahşap kanat içeri açık
      govdeYuz("toKapiMer", M, [[-pw, py], ...Array.from({ length: 13 }, (_, i) => { const u = -pw * Math.cos((i / 12) * PI); return [u, pu(u)]; }), [pw, py]], dB, dB - 0.25, kar(TAS[1], 0.7)); S.levha("TORUMTAY TÜRBESİ", M(0, 0, dB + 0.03).slice(0, 2), [1, 0], G + py + ph + 0.36, 0.92, 0.3, "#eef2ee", "#1f6a4a"); }
    if (pen) return; for (const e of [-1, 1]) { const p = M(e * (W + 0.16), 0, 0.02).slice(0, 2); S.torna("toSilme", p, [[0.08, G + yb], [0.075, G + 4.0], [0.1, G + 4.04], [0.12, G + 4.2], [0.13, G + 4.24]], 12, TAS[2]); }
  }
  // Destek ayağı: köşe sütunceli, üstü eğimli taş örtülü
  function ayak(s, a, b) {
    const X = 6.7, HA = 7.85, kz = b > 7, H = sirala([-0.7, 0, 0.52, 1.1, HA]), Me = (u, h, d = 0) => w(s * (X + d + (h < 0.52 ? 0.05 : 0)), u, h), My = (y, e) => (u, h, d = 0) => w(s * u, y + e * d, h); duvar(Me, H, () => [a, b]); duvar(My(a, -1), H, () => [AB, X + 0.02]); if (!kz) duvar(My(b, 1), H, () => [AB, X + 0.02]);
    const kr = [[0, 0, 0.55], [0.03, 0.05, 0.85], [0.09, 0.06, 1], [0.12, 0.13, 0.8], [0.2, 0.14, 1.03], [0.22, 0, 1]], y1 = HA - 0.2, q = 0.14; profil(Yb("toSilme"), Me, [[a - q, y1], [b + (kz ? 0.02 : q), y1]], kr, TAS[2]); profil(Yb("toSilme"), My(a, -1), [[AB, y1], [X + q, y1]], kr, TAS[1]); profil(Yb("toSilme"), My(b, 1), [[AB, y1], [X + q, y1]], kr, TAS[1]);
    // Eğimli örtü ve duvardan yükselen basamaklı alınlık
    { const h0 = HA + 0.02, h1 = HY + 0.05, m = (a + b) / 2, Q = (x, y, h) => w(s * x, y, h), Y = Yb("toTas"), uv = [0, 0, 0.4, 0, 0.4, 0.2, 0, 0.2]; Y.dort(Q(X + q, a - q, h0), Q(X + q, b + q, h0), Q(AB + 0.5, m, h1), Q(AB + 0.5, m, h1), uv, TAS[2]); Y.dort(Q(AB, a - q, h0), Q(X + q, a - q, h0), Q(AB + 0.5, m, h1), Q(AB, m, h1 + 0.12), uv, TAS[0]); Y.dort(Q(AB, b + q, h0), Q(X + q, b + q, h0), Q(AB + 0.5, m, h1), Q(AB, m, h1 + 0.12), uv, TAS[3]); S.kutu("toTas", [s * (AB - 0.15), m], [0, 1], G + HY - 0.4, b - a + 0.1, 0.5, 0.75, TAS[1]); }
    for (const y of kz ? [a] : [a, b]) { const p = [s * (X + 0.0), y]; S.torna("toSilme", p, [[0.075, G + 2.7], [0.09, G + 2.78], [0.07, G + 2.86], [0.07, G + 5.95], [0.09, G + 6.0], [0.075, G + 6.05], [0.13, G + 6.3], [0.135, G + 6.38]], 12, TAS[1]); }
  }
  function kuzey() {
    duvar(MN, sirala([-0.7, 0, 0.52, 1.1, 7.85]), () => [-6.7, 6.7], [{ u0: -0.62, u1: 0.62, alt: 2.3, ust: () => 4.15 }]); duvar(MN, sirala([7.85, HY]), () => [-AB, AB]); pencere(MN, 0, 0.62, 2.3, 1.85, 0, null); profil(Yb("toSilme"), MN, [[-0.62, 2.3], [-0.62, 4.15], [0.62, 4.15], [0.62, 2.3]], [[0, 0, 0.8], [0, 0.05, 1], [0.2, 0.05, 1.03], [0.22, 0, 0.8]], BOZ[2]); profil(Yb("toSilme"), MN, [[-AB, HY - 0.34], [AB, HY - 0.34]], [[0, 0, 0.55], [0.1, 0.07, 0.95], [0.14, 0.15, 0.75], [0.24, 0.17, 1.02], [0.26, 0.05, 1]], TAS[1]);
  }

  /* ================= Örtü: kurşun çatı, güney duvarının ahşap saçağı ================= */
  function cati() {
    const Y = Yb("kursun"), h0 = HY - 0.06, h1 = HY + 0.42; for (const s of [-1, 1]) for (let k = 0; k < 14; k++) { const a = -5.3 + k * 0.95, b = a + 0.95; Y.dort(w(s * (AB + 0.17), a, h0), w(s * (AB + 0.17), b, h0), w(0, b, h1), w(0, a, h1), [0, 0, 0.5, 0, 0.5, 2.5, 0, 2.5]); S.kutu("kursun", [s * (AB + 0.17) / 2, a], [1, 0], G + (h0 + h1) / 2 - 0.02, 0.05, 0.05, 0.06); cubuk(S, "kursun", w(s * (AB + 0.17), a, h0 + 0.02), w(0, a, h1 + 0.02), 0.035); } Yb("toTas").dort(w(-AB, YN, h0), w(AB, YN, h0), w(0, YN, h1), w(0, YN, h1), [0, 0, 2.5, 0, 1.25, 0.1, 1.25, 0.1], TAS[1]);
    // Yüksek duvarın çatıya bakan arkası
    const Mb = (u, h, d = 0) => w(u, TY + 0.6 + d, h); duvar(Mb, sirala([8.6, HP]), () => [-TX, TX]);
    const cev = (q, n = 14) => [...Array.from({ length: n + 1 }, (_, i) => { const a = PI - (i / n) * PI; return [-TX - (TR + q) * Math.sin(a), TY - (TR + q) * Math.cos(a)]; }), ...Array.from({ length: n + 1 }, (_, i) => { const a = (i / n) * PI; return [TX + (TR + q) * Math.sin(a), TY - (TR + q) * Math.cos(a)]; })];
    const hal = [[0.0, HP - 0.03], [0.5, HP + 0.1], [0.5, HP + 0.28], [-0.75, HP + 0.66]], L = hal.map(([q, h]) => cev(q).map((p) => w(p[0], p[1], h))), N = L[0].length; for (let k = 0; k < 3; k++) for (let i = 0; i < N; i++) { const j = (i + 1) % N, u = uz(L[k][i], L[k][j]), ad = k === 0 ? "toAhsap" : k === 1 ? "toDemir" : "kursun", n = k ? 1 : Math.max(1, Math.round(u / 0.12)); for (let z = 0; z < n; z++) { const q = (P, t) => P[i].map((v, y) => v + (P[j][y] - v) * t); Yb(ad).dort(q(L[k], z / n), q(L[k], (z + 0.93) / n), q(L[k + 1], (z + 0.93) / n), q(L[k + 1], z / n), [0, 0, u / 2, 0, u / 2, 0.6, 0, 0.6], k ? undefined : kar([1, 1, 1], 0.8 + r() * 0.35)); } if (k === 0) Yb("toKara").dort(...[L[0][i], L[0][j], L[1][j], L[1][i]].map(([x, y, h]) => [x, y, h + 0.012]), [0, 0, 1, 0, 1, 1, 0, 1]); }
    Yb("kursun").duz(cev(-0.75).map((p) => [...p]).reverse(), null, G + HP + 0.66);
  }

  /* ================= Merdiven ================= */
  function merdiven() {
    const X0 = 6.75, X1 = 7.9, n = 7, rh = FL / n, y0 = 0.9, dy = 0.3, u = [1, 0]; for (let k = 0; k < n - 1; k++) S.kutu("toMer", [(X0 + X1) / 2, (y0 + k * dy + 3.0) / 2], u, G - 0.3, X1 - X0, 3.0 - y0 - k * dy, 0.3 + rh * (k + 1), ts(1, k % 2 ? MER : TAS));
    S.kutu("toMer", [(AB + X1) / 2, 4.7], u, G + FL - 0.28, X1 - AB, 3.4, 0.26, TAS[2]); for (const y of [3.0 + 0.2, 6.4 - 0.2]) S.kutu("toTas", [(X0 + X1) / 2, y], u, G - 0.4, X1 - X0 + 0.1, 0.4, FL + 0.15, TAS[1]); duvar((a, h, d = 0) => w(6.75 + d, a, h), [-0.4, 0, 0.42, 0.84, 1.24], () => [3.4, 6.0]);
    // Korkuluk: merdivenle birlikte yükselen iri kapak taşları
    const kork = [[y0 - 0.1, 0.62], [3.15, FL + 0.82], [6.45, FL + 0.82]], Xk = X1 + 0.13; for (let i = 0; i < 2; i++) { const [a, ha] = kork[i], [b, hb] = kork[i + 1], L = b - a, m = Math.max(1, Math.round(L / 1.1)); for (let k = 0; k < m; k++) { const p = a + (L * k) / m, q = a + (L * (k + 1)) / m - 0.006, f = (y) => ha + ((hb - ha) * (y - a)) / L, c = ts(), alt = () => (i ? FL - 0.26 : -0.4); for (const e of [-0.13, 0.13]) Yb("toTas").dort(w(Xk + e, p, alt(p)), w(Xk + e, q, alt(q)), w(Xk + e, q, f(q)), w(Xk + e, p, f(p)), [0, 0, 0.27, 0, 0.27, 0.3, 0, 0.3], c); const T = (y, x, h) => w(Xk + x, y, f(y) + h), c2 = TAS[(k + i) % 7]; for (const [x0, h0, x1, h1] of [[-0.2, 0, -0.2, 0.12], [-0.2, 0.12, -0.08, 0.2], [-0.08, 0.2, 0.08, 0.2], [0.08, 0.2, 0.2, 0.12], [0.2, 0.12, 0.2, 0], [0.2, 0, -0.2, 0]]) Yb("toTas").dort(T(p, x0, h0), T(q, x0, h0), T(q, x1, h1), T(p, x1, h1), [0, 0, 0.27, 0, 0.27, 0.05, 0, 0.05], c2); } }
    for (const [y, h] of [[y0 - 0.1, 0.62], [6.45, FL + 0.82]]) S.kutu("toTas", [Xk, y], u, G - 0.4, 0.36, 0.26, h + 0.6, TAS[0]); S.kutu("toTas", [(X0 + X1) / 2 + 0.05, 6.4], u, G - 0.4, 1.5, 0.26, FL + 1.2, TAS[4]);
  }
  return cevre30(S, o, "seyfeddin-torumtay");
}
