// GÜLÇİÇEK HATUN TÜRBESİ (Bursa, 14. yüzyıl sonu): kare gövdeli, taş-tuğla örgülü, yüksek sekizgen kasnaklı türbe; önünde örtüsü yıkılmış revak.
// Dayanak: OpenStreetMap yapı sınırı (8,4 x 12,4 m), Dosseman'ın üç Commons fotoğrafı (CC BY-SA 4.0: güneydoğudan, giriş yüzü, iç), KÜRE Ansiklopedi'deki tarif (iç 6,40 x 6,40 m, Türk üçgenleri, dört sanduka).
// Yükseklikler pencere ve kapı oranından çözüldü. Batı yüzünün fotoğrafı yok; tarifteki gibi doğu yüzünün eşi, yalnız rozetsiz.
import { renk, B, cokgenP, ofset } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { yuz, sekilN, dortN } from "./bursa-ortak.js";
import { tasDuvar, ag, ot } from "./uc-kumbetler-orgu.js";
import { gcMalzeme, DA, BS, BN, BR, FL, FI, HE, HK, IA, IS, IN, BC, PD, PG, PK, PY, PH, kemerN } from "./gulcicek-doku.js";
import { gcIc, gcCanli } from "./gulcicek-ic.js";

const PI = Math.PI, kar = (c, k) => c.map((v) => v * k), T_ = (L) => L.map((c) => renk(c));
const TAS = T_(["#ada08e", "#968979", "#c0b3a1", "#85796a", "#cbc0ac", "#b2a38f", "#776d5c"]), ACIK = T_(["#cac1b0", "#bdb5a5", "#d3cdbc", "#b2aa99", "#c4baa8", "#aa9f8e"]), OKRA = T_(["#ddcbad", "#d0bda1", "#e5d4b8", "#ccbfa8"]), TUG = T_(["#a39386", "#958477", "#ada091", "#88796a", "#b7aa9a"]), HARC = renk("#ebe7de"), MER = T_(["#f2ede2", "#e8e2d6", "#f7f2e8"]), KUR = renk("#b8b0a5"), CAM = renk("#6b4028");
const kf = (W, H, y0, x = 0) => (u) => { const s = Math.min(1, Math.abs(u - x) / W); return y0 + H * (0.82 * Math.sqrt(Math.max(0, 1 - s ** 2.2)) + 0.18 * (1 - s)); };

export function gulcicek(S) {
  const kay = S.t.kay || [0, 0], C = [-94.35 - kay[0], -28.1 - kay[1]], n = [0.1289, 0.9917], e = [n[1], -n[0]], P = (a, b) => [C[0] + e[0] * a + n[0] * b, C[1] + e[1] * a + n[1] * b], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * e[0] + Y * e[1], X * n[0] + Y * n[1]]; };
  const r = rasgele(1399), G = S.ham(...P(3, -2)) + 0.05, W = (a, b, h) => [...P(a, b), G + h], Q = (a0, a1, b0, b1) => [P(a0, b0), P(a1, b0), P(a1, b1), P(a0, b1)], SAN = [0.45, -1.1, -2.65, -4.2];
  const serbest = (x, y) => {
    const [a, b] = ab(x, y), m = Math.abs(a); if (m > DA + 0.5 || b < BS - 0.5 || b > BR + 0.9) return undefined;
    if (b > BR - 0.75) return m < 0.7; if (b > BN - 0.25) return m < 0.7; if (b > IN - 0.35) return m < 0.24; if (m > IA - 0.35 || b < IS + 0.35) return false;
    for (const s of SAN) if (a > -0.85 && a < 2.35 && Math.abs(b - s) < 0.66 && b < 0.9) return false; return true;
  };
  const o = {
    merkez: P(0, -1), yari: 8, on: n, serbest, icKat: G + FI, tepe: 9.4, icMerkez: P(0, BC), dolu: [Q(-DA, DA, BS, BR)], P, ab, T: P, G, W, r, SAN,
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, Math.abs(a) - 6), Math.max(0, Math.abs(b) - 8)), t = Math.min(1, d / 15); return G + (h - G) * t * t * (3 - 2 * t); },
    sil: (b) => { const [a, q] = ab(...b.m); return Math.hypot(a, q) < 5 || (a > -2 && a < 9 && q > 10 && q < 19); },
    alan: [["asfalt", Q(-5.4, 12, BR - 0.2, 8.6)], ["kaldirimZ", Q(DA, 6.6, BS - 1, BR)], ["cim", Q(-10, -DA, -8, 8.4)], ["cim", Q(-10, 3.2, -11, BS)]],
    agac: [["cinar", ...P(-8.2, -7.5), 0.8], ["cinar", ...P(-8.6, 3.5), 0.75], ["cinar", ...P(-6.5, -12.5), 0.7], ["cinar", ...P(9.5, -17.5), 0.95]],
    vakit: "ogle", bakis: { u: [0.71, -0.7], e: 0.07, d: 19 }, yuru: [...P(9, 7.4), ...P(0, 7.5)], engeller: [], icMalzeme: gcMalzeme, icCanli: (K, sahne) => gcCanli(o, S, K, sahne)
  };
  o.ziyaret = () => [
    { yol: [W(13.5, -12.5, 2.6), W(9.6, -10.6, 1.85)], bak: W(0.6, -3.6, 4.4), ad: "Gülçiçek Hatun Türbesi", yazi: "I. Murad'ın eşi, Yıldırım Bayezid'in annesi Gülçiçek Hatun'un türbesi. Padişah anneleri için yapıldığı bilinen türbelerin en eskisidir. Kitâbesi yoktur; 1399-1400 tarihli vakfiyeden 14. yüzyılın sonunda yapıldığı anlaşılır." },
    { yol: [W(9.0, -5.2, 1.75), W(8.0, -2.6, 1.7)], bak: W(4.2, -1.8, 3.0), ad: "Taş, tuğla ve rozet", yazi: "Bir sıra kesme taşı üç sıra tuğla izler; köşeler iri kesme taştır. İki pencerenin arasındaki rozet, tuğla ve taşın ışın gibi dizilmesiyle yapılmıştır." },
    { yol: [W(8.4, 4.6, 1.8), W(4.2, 7.55, 1.75), W(0.2, 8.5, 1.75)], bak: W(0, 2.2, 2.75), ad: "Örtüsüz revak", yazi: "Girişin önündeki revaktan yalnız yan duvarlar ve zemin kalmıştır. Duvarlardaki kiriş izleri üstünün düz bir çatıyla örtülü olduğunu gösterir. Öndeki ayakların üstünde eski sütun kaideleri durur." },
    { yol: [W(0, 6.6, 1.85), W(0, 5.7, 1.9)], bak: W(0, 2.2, 2.45), ad: "Kapı", yazi: "Kapı geniş mermer sövelidir ve yumurta kemerli bir niş içindedir. İki kemerin arasındaki dikine çerçeve kitâbe için ayrılmış, ama boş kalmıştır." },
    { yol: [W(0, 2.6, 2.15), W(0, 1.2, 2.2), W(-2.2, 0.72, 2.3)], bak: W(1.2, -2.6, 1.9), ad: "Türbenin içi", yazi: "Her kenarı 6,40 metre olan tek bir odadır ve içinde hiç süsleme yoktur. Dört sandukadan biri Gülçiçek Hatun'undur; ötekilerin kime ait olduğu bilinmez." },
    { yol: [W(-2.45, -0.8, 2.2), W(-2.3, -2.6, 2.1)], bak: W(1.9, -0.6, 5.5), ad: "Kubbe", yazi: "Kare odadan kubbeye Türk üçgenleriyle geçilir. Dışarıdaki yüksek kasnağın 1958 onarımında bugünkü biçimini aldığı düşünülür." }
  ];
  o.insan = () => [[...P(-1.9, 0.75), G + FI, P(0.4, -1), "dua", "amca", 1], [...P(7.4, -7.4), S.h(...P(7.4, -7.4)), P(0, -3), "bagli", "genc"], [...P(6.0, 7.6), S.h(...P(6, 7.6)), P(0, 6), "dua", "hanim"]];
  o.yap = () => { if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => { const [a, b] = ab(x, y); return !(Math.abs(a) < 15 && b > -15 && b < 21); }); govde(); revak(); kasnak(); cevre(); gcIc(S, o); };

  /* ================= Örgü ================= */
  const tekTas = (Y, M, x0, x1, h0, h1, c, delik, g = 0.008, dd = 0.012, T = 0) => { const L = x1 - x0; if (L > 0.03) tasDuvar(Y, M, [h0, h1], () => [x0, x1], { r, en: [L, L], g, gu: g, dd, delik, derz: HARC, renk: () => c, kal: () => T }); };
  // Bir sıra taş, üç sıra tuğla; köşelerde iri taşlar. kose: [sol, sağ]
  const PER = 0.46, TB = 0.262, TK = (PER - TB) / 3, YB = -0.02 + 0.5;
  function orgu(F, x0, x1, h1, delik, { kose = [1, 1], renkT = TAS, h0 = YB, d = 0, dik = 0.35, tl = [0.2, 0.31] } = {}) {
    const M = (u, h, z = 0) => F.V(u, h, z + d), Yt = S.b("gcTas"), Yu = S.b("gcTugla"); let k = 0;
    for (let h = h0; h < h1 - 0.03; h += PER, k++) {
      const ks = kose.map((v, i) => (v ? ((k + i) % 2 ? 0.62 : 1.02) + r() * 0.12 : 0)), a = x0 + ks[0], b = x1 - ks[1], ton = 0.9 + r() * 0.12;
      for (const [p, q] of [[x0, a], [b, x1]]) if (q - p > 0.1) tekTas(Yt, M, p, q, h, Math.min(h1, h + PER), kar(renkT[(r() * renkT.length) | 0], 0.86 + r() * 0.2), delik, 0.009, 0.014, (r() - 0.5) * 0.01);
      for (let x = a; x < b - 0.02; ) { let l = 0.3 + r() * 0.36; if (b - x - l < 0.2) l = b - x; const v = r() < dik && b - x - l > 0.3; tekTas(Yt, M, x, x + l, h, Math.min(h1, h + TB), kar(renkT[(r() * renkT.length) | 0], (0.86 + r() * 0.24) * ton), delik, 0.011, 0.012, (r() - 0.5) * 0.012); x += l; if (v) { tekTas(Yu, M, x, x + 0.055, h, Math.min(h1, h + TB), kar(TUG[(r() * 5) | 0], 0.95), delik, 0.008, 0.01); x += 0.055; } }
      for (let j = 0; j < 3; j++) { const y = h + TB + j * TK; if (y > h1 - 0.02) break; tasDuvar(Yu, M, [y, Math.min(h1, y + TK)], () => [a, b], { r, en: tl, g: 0.0125, gu: 0.007, dd: 0.01, delik, derz: HARC, renk: () => kar(TUG[(r() * 5) | 0], 0.82 + r() * 0.3) }); }
    }
  }
  // Kesme taş kaide sıraları
  const kaide = (F, x0, x1, h0, h1, d = 0.06, L = TAS, delik = []) => { const m = Math.max(1, Math.round((h1 - h0) / 0.42)), H = Array.from({ length: m + 1 }, (_, i) => h0 + ((h1 - h0) * i) / m); tasDuvar(S.b("gcTas"), (u, h, z = 0) => F.V(u, h, z + d), H, () => [x0, x1], { r, en: [0.5, 1.05], g: 0.008, dd: 0.014, delik, derz: HARC, renk: () => kar(L[(r() * L.length) | 0], 0.88 + r() * 0.2), kal: () => (r() - 0.5) * 0.012 }); S.b("gcTas").dort(F.V(x0, h1, 0), F.V(x1, h1, 0), F.V(x1, h1, d), F.V(x0, h1, d), [0, 0, (x1 - x0) / 4, 0, (x1 - x0) / 4, 0.02, 0, 0.02], TAS[2]); };
  // Kemer halkası: tuğla dilimleri, aralarında açık harç; dışında ince tuğla çerçeve
  function halka(F, x, Wk, H, y0, en, d, { tas = false, N } = {}) {
    const m = N || Math.round((Wk + H) * 2.05 / 0.062), p = kemerN(Wk, H, y0, m, x), q = kemerN(Wk + en, H + en, y0, m, x), q2 = kemerN(Wk + en + 0.055, H + en + 0.055, y0, m, x), Y = S.b("gcTugla"), uv = [0, 0, 0.03, 0, 0.03, 0.06, 0, 0.06];
    for (let i = 0; i < m; i++) { const t = tas ? i % 4 : i % 2, z = d + (t === 0 || (tas && t === 2) ? 0.02 : 0.008), c = tas && t === 2 ? kar(ACIK[(r() * 6) | 0], 0.95) : t % 2 ? HARC : kar(TUG[(r() * 5) | 0], 0.88 + r() * 0.25); Y.dort(F.V(...p[i], z), F.V(...p[i + 1], z), F.V(...q[i + 1], z), F.V(...q[i], z), uv, c); Y.dort(F.V(...q[i], d + 0.018), F.V(...q[i + 1], d + 0.018), F.V(...q2[i + 1], d + 0.018), F.V(...q2[i], d + 0.018), uv, i % 5 ? kar(TUG[i % 5], 0.95) : HARC); }
  }
  // Oyuğun yan yüzleri: gövdeyle aynı sıralar
  function yanak(F, x, Wk, H, y0, alt, d0, d1) {
    const yol = []; let h = alt; for (; h < y0 - 0.12; h += 0.23) yol.push(h); yol.push(y0); const Y = S.b("gcTas"), Yu = S.b("gcTugla"), l = (d0 - d1) / 4;
    for (const s of [-1, 1]) for (let i = 0; i + 1 < yol.length; i++) { const tg = Math.floor((yol[i] - YB) / 0.23) % 2; (tg ? Yu : Y).dort(F.V(x + s * Wk, yol[i], d0), F.V(x + s * Wk, yol[i], d1), F.V(x + s * Wk, yol[i + 1], d1), F.V(x + s * Wk, yol[i + 1], d0), [0, yol[i] / 4, l, yol[i] / 4, l, yol[i + 1] / 4, 0, yol[i + 1] / 4], kar(tg ? TUG[i % 5] : TAS[(i * 3) % 7], 0.92)); if (tg) for (const z of [0.33, 0.66]) { const q = yol[i] + (yol[i + 1] - yol[i]) * z; Yu.dort(F.V(x + s * (Wk - 0.003), q - 0.012, d0), F.V(x + s * (Wk - 0.003), q - 0.012, d1), F.V(x + s * (Wk - 0.003), q + 0.012, d1), F.V(x + s * (Wk - 0.003), q + 0.012, d0), [0, 0, l, 0, l, 0.01, 0, 0.01], HARC); } }
    const k = kemerN(Wk, H, y0, 40, x); for (let i = 0; i < 40; i++) Yu.dort(F.V(...k[i], d0), F.V(...k[i + 1], d0), F.V(...k[i + 1], d1), F.V(...k[i], d1), [0, 0, 0.02, 0, 0.02, l, 0, l], i % 2 ? kar(HARC, 0.85) : kar(TUG[i % 5], 0.85));
    S.b("gcMermer").dort(F.V(x - Wk, alt, d1), F.V(x + Wk, alt, d1), F.V(x + Wk, alt, d0 + 0.03), F.V(x - Wk, alt, d0 + 0.03), [0, 0, Wk / 2, 0, Wk / 2, l, 0, l], kar(TAS[2], 1.05));
  }
  // Mermer söveli, lokma demirli pencere: x ortası, d söve yüzü
  function pencere(F, x, y, h, d, W2 = 0.6, w = 0.375) {
    const s = 0.13, ku = (X, Y0, L, H2, z, K, c) => F.kutu("gcMermer", X, Y0, z, L, H2, K, c); for (const e2 of [-1, 1]) ku(x + e2 * (w + s / 2), y - 0.02, s, h + 0.04, d - 0.06, 0.2, MER[0]); ku(x, y + h, 2 * (w + s), s, d - 0.055, 0.21, MER[1]); ku(x, y - s, 2 * (w + s) + 0.03, s, d - 0.045, 0.24, MER[2]);
    for (const e2 of [-1, 1]) F.kutu("gcTas", x + e2 * (W2 + w + 0.13) / 2, y - 0.2, d - 0.07, W2 - w - 0.1, h + 0.4, 0.06, TAS[2]); F.dik("gcKara", x - w, x + w, y, y + h, d - 0.1); for (const X of [x - w + 0.03, x, x + w - 0.03]) F.kutu("gcAhsap", X, y, d - 0.07, X === x ? 0.09 : 0.06, h, 0.05); for (const t of [0, 0.33, 0.66, 0.965]) F.kutu("gcAhsap", x, y + t * h, d - 0.07, 2 * w, 0.06, 0.045);
    const m = 6, k = 14; for (let i = 0; i <= m; i++) { const X = x - w + 0.03 + ((2 * w - 0.06) * i) / m; F.kutu("gcDemir", X, y, d - 0.015, 0.02, h, 0.02); for (let j = 1; j < k; j++) F.kutu("gcDemir", X, y + (h * j) / k - 0.021, d - 0.015, 0.042, 0.042, 0.042); } for (let j = 1; j < k; j++) F.kutu("gcDemir", x, y + (h * j) / k - 0.01, d - 0.015, 2 * w, 0.02, 0.02);
  }
  // Testere dişli (kirpi) saçak
  function kirpi(F, x0, x1, h, sira = 3, g0 = 0, g1 = 0) {
    const Y = S.b("gcTugla"), ex = 0.075; for (let k = 0; k < sira; k++) { const z = k * ex, a = x0 - z * g0, b = x1 + z * g1, m = Math.max(1, Math.round((b - a) / 0.165)), y = h + k * 0.105, l = (b - a) / m; F.kutu("gcTugla", (a + b) / 2, y, z / 2 - 0.05, b - a, 0.036, z + 0.13, kar(TUG[1], 0.9)); for (let i = 0; i < m; i++) { const p = a + i * l, q = p + l, t = p + l / 2, c = kar(TUG[(r() * 5) | 0], 0.8 + r() * 0.3), y0 = y + 0.036, y1 = y + 0.105; Y.dort(F.V(p, y0, z), F.V(t, y0, z + 0.085), F.V(t, y1, z + 0.085), F.V(p, y1, z), [0, 0, 0.03, 0, 0.03, 0.02, 0, 0.02], c); Y.dort(F.V(t, y0, z + 0.085), F.V(q, y0, z), F.V(q, y1, z), F.V(t, y1, z + 0.085), [0, 0, 0.03, 0, 0.03, 0.02, 0, 0.02], kar(c, 0.78)); Y.dort(F.V(p, y0, z), F.V(q, y0, z), F.V(t, y0, z + 0.085), F.V(t, y0, z + 0.085), [0, 0, 0.03, 0, 0.02, 0.02, 0.02, 0.02], kar(c, 0.5)); } }
  }
  const delikK = (x, Wk, H, y0, alt) => ({ u0: x - Wk, u1: x + Wk, alt, ust: kf(Wk, H, y0, x) });
  const alinlik = (F, ad, x, Wk, H, y0, alt, d, uv) => F.yuzey(ad, sekilN([[x - Wk, alt], [x + Wk, alt], ...(alt < y0 ? [[x + Wk, y0]] : []), ...kemerN(Wk, H, y0, 24, x).slice(1, -1).reverse(), ...(alt < y0 ? [[x - Wk, y0]] : [])]), d, uv);

  /* ================= Gövde ================= */
  function yanYuz(F, s) { // F.X = s*b
    const pen = PD.map((b) => s * b), kor = s * 3.3, uc = [Math.min(s * BS, s * BR), Math.max(s * BS, s * BR)], orta = (PD[0] + PD[1]) / 2 + 0.05;
    orgu(F, ...uc, HE, [...pen.map((x) => delikK(x, 0.8, 0.95, 3.25, 1.0)), delikK(kor, 0.74, 0.75, 3.0, 1.0)], s < 0 ? { tl: [0.42, 0.62] } : {});
    for (const x of pen) {
      halka(F, x, 0.8, 0.95, 3.25, 0.27, 0, { tas: true }); yanak(F, x, 0.8, 0.95, 3.25, 1.0, 0, -0.24);
      const D2 = [delikK(x, 0.59, 0.62, 3.1, 1.0)], M2 = (z) => ({ ...F, V: (u, h, q = 0) => F.V(u, h, q + z) }); orgu(M2(-0.24), x - 0.86, x + 0.86, 4.25, D2, { kose: [0, 0], h0: YB + PER, dik: 0 }); halka(F, x, 0.59, 0.62, 3.1, 0.2, -0.24, { tas: true }); yanak(F, x, 0.59, 0.62, 3.1, 1.0, -0.24, -0.36);
      alinlik(F, "gcHasir", x, 0.62, 0.66, 3.1, 3.03, -0.35, 1 / 0.84); pencere(F, x, PY, PH, -0.33);
    }
    // Revak yanındaki körleştirilmiş pencere: üstü altıgen örgülü
    halka(F, kor, 0.74, 0.75, 3.0, 0.24, 0, { tas: true }); yanak(F, kor, 0.74, 0.75, 3.0, 1.0, 0, -0.12); orgu({ ...F, V: (u, h, z = 0) => F.V(u, h, z - 0.12) }, kor - 0.78, kor + 0.78, 2.95, [], { kose: [0, 0], h0: YB + PER }); alinlik(F, "gcAltigen", kor, 0.76, 0.78, 3.0, 2.93, -0.115, 1 / 0.9);
    if (s > 0) rozet(F, orta, 3.72, 0.44);
    kaide(F, ...uc, -1.2, YB, 0.05); kirpi(F, ...uc, HE, 3, 1, 1);
  }
  function rozet(F, x, y, R) { const N = 36, Y = S.b("gcTugla"), p = (t, q, z) => F.V(x + q * Math.cos(t), y + q * Math.sin(t), z); for (let i = 0; i < N; i++) { const a = (i / N) * 2 * PI, b = ((i + 1) / N) * 2 * PI, t = i % 3, c = t === 2 ? ACIK[i % 6] : kar(TUG[i % 5], 0.95), k = 0.009; Y.dort(p(a, 0.15, 0.018), p(a, R - 0.05, 0.018), p(b, R - 0.05, 0.018), p(b, 0.15, 0.018), [0, 0, 0.08, 0, 0.08, 0.02, 0, 0.02], c); Y.dort(p(b - k / 0.3, 0.12, 0.021), p(b - k / R, R - 0.05, 0.021), p(b + k / R, R - 0.05, 0.021), p(b + k / 0.3, 0.12, 0.021), [0, 0, 0.08, 0, 0.08, 0.01, 0, 0.01], HARC); for (const [q0, q1, z, cc] of [[R - 0.05, R - 0.03, 0.02, HARC], [R - 0.03, R + 0.02, 0.022, kar(TUG[i % 5], 0.95)], [0.11, 0.15, 0.02, HARC], [0, 0.115, 0.015, kar(TAS[3], 0.7)]]) Y.dort(p(a, q0, z), p(a, q1, z), p(b, q1, z), p(b, q0, z), [0, 0, 0.02, 0, 0.02, 0.02, 0, 0.02], cc); } }
  function govde() {
    const FD = yuz(S, P(DA, BS), P(DA, BR), G), FG = yuz(S, P(-DA, BS), P(DA, BS), G), FB = yuz(S, P(-DA, BR), P(-DA, BS), G), FN = yuz(S, P(DA, BN), P(-DA, BN), G);
    yanYuz(FD, 1); yanYuz(FB, -1);
    // Güney yüzü
    orgu(FG, -DA, DA, HE, PG.map((x) => delikK(x, 0.68, 0.95, 3.0, 1.0)), { kose: [1, 1] }); for (const x of PG) { halka(FG, x, 0.68, 0.95, 3.0, 0.25, 0); yanak(FG, x, 0.68, 0.95, 3.0, 1.0, 0, -0.3); alinlik(FG, "gcHasir", x, 0.7, 0.98, 3.0, 3.03, -0.29, 1 / 0.84); pencere(FG, x, PY, PH, -0.27, 0.69); } kaide(FG, -DA - 0.05, DA + 0.05, -1.2, YB, 0.05); kirpi(FG, -DA, DA, HE, 3, 1, 1);
    girisYuz(FN);
    // Kurşun örtü: gövdeden kasnağa
    const h0 = HE + 0.33, dis = Q(-DA - 0.32, DA + 0.32, BS - 0.32, BN), ic8 = cokgenP(P(0, -2.3), 3.3 / Math.cos(PI / 8), 8, Math.atan2(n[1], n[0]) + PI / 8), Y = S.b("kursun"); S.silme("kursun", dis, G + h0 - 0.015, 0.06, 0.02, KUR); for (let i = 0; i < 4; i++) { const p = dis[i], q = dis[(i + 1) % 4], c = P(0, -2.3), t = 0.21, m = (z) => [z[0] + (c[0] - z[0]) * t, z[1] + (c[1] - z[1]) * t]; Y.dort([...p, G + h0 + 0.045], [...q, G + h0 + 0.045], [...m(q), G + h0 + 0.27], [...m(p), G + h0 + 0.27], [0, 0, 2.8, 0, 2, 1.2, 0.8, 1.2], KUR); } void ic8;
  }
  // Giriş yüzü: nişli kapı, iki yanda iç içe kemerli pencere
  function girisYuz(F) {
    const g = FL, gp = g + 0.2, Nw = 0.93, NH = 1.02, Ny = g + 3.42, ns = -0.42, hs = HE + 0.02;
    orgu(F, -3.46, 3.46, hs, [...PK.map((x) => delikK(x, 0.76, 0.85, gp + 2.55, gp + 0.45)), delikK(0, Nw, NH, Ny, -1)], { kose: [0, 0], renkT: [...OKRA, ...OKRA, TAS[0], TAS[2], TAS[5]].map((c) => kar(c, 1.22)), h0: YB, dik: 0.05 });
    for (const x of PK) { halka(F, x, 0.76, 0.85, gp + 2.55, 0.26, 0); yanak(F, x, 0.76, 0.85, gp + 2.55, gp + 0.45, 0, -0.18); const V2 = { ...F, V: (u, h, z = 0) => F.V(u, h, z - 0.18) }; orgu(V2, x - 0.8, x + 0.8, gp + 3.45, [delikK(x, 0.6, 0.62, gp + 2.45, gp + 0.45)], { kose: [0, 0], h0: YB + PER, dik: 0 }); halka(F, x, 0.6, 0.62, gp + 2.45, 0.17, -0.18); yanak(F, x, 0.6, 0.62, gp + 2.45, gp + 0.45, -0.18, -0.32); alinlik(F, "gcHasir", x, 0.63, 0.66, gp + 2.45, gp + 2.42, -0.31, 1 / 0.84); pencere(F, x, gp + 0.6, 1.82, -0.29); }
    // Kapı nişi
    halka(F, 0, Nw, NH, Ny, 0.17, 0); yanak(F, 0, Nw, NH, Ny, g, 0, ns); const V3 = { ...F, V: (u, h, z = 0) => F.V(u, h, z + ns) }, KT = { u0: -0.3, u1: 0.3, alt: g + 3.3, ust: () => g + 4.12 }, kp = delikK(0, 0.71, 0.72, g + 2.28, -1);
    orgu(V3, -Nw - 0.05, Nw + 0.05, Ny + NH, [KT, kp], { kose: [0, 0], h0: YB + PER, renkT: TAS }); halka(F, 0, 0.71, 0.72, g + 2.28, 0.25, ns); alinlik(F, "gcHasir", 0, 0.73, 0.75, g + 2.28, g + 2.2, ns - 0.02, 1 / 0.7);
    { for (const s of [-1, 1]) S.b("gcTas").dort(F.V(s * 0.3, KT.alt, ns), F.V(s * 0.3, KT.alt, ns - 0.12), F.V(s * 0.3, g + 4.12, ns - 0.12), F.V(s * 0.3, g + 4.12, ns), [0, 0, 0.03, 0, 0.03, 0.2, 0, 0.2], TAS[3]); F.kutu("gcTas", 0, g + 4.12, ns - 0.06, 0.72, 0.07, 0.14, TAS[0]); F.kutu("gcTas", 0, KT.alt - 0.05, ns - 0.06, 0.64, 0.05, 0.14, TAS[1]); orgu({ ...F, V: (u, h, z = 0) => F.V(u, h, z + ns - 0.12) }, -0.3, 0.3, g + 4.12, [], { kose: [0, 0], h0: g + 3.26 }); }
    // Mermer söveler, köşeleri kavisli lento
    for (const s of [-1, 1]) { F.kutu("gcMermer", s * 0.695, g, ns - 0.2, 0.46, 2.35, 0.46, kar(MER[1], 1.2)); for (let i = 0; i < 6; i++) { const t0 = (i / 6) * (PI / 2), q = 0.16; S.b("gcMermer").dort(F.V(s * 0.47, g + 2.04, ns + 0.034), F.V(s * (0.47 - q * Math.sin(t0)), g + 2.04 - q + q * (1 - Math.cos(t0)) * 0 + q * (1 - Math.cos(PI / 2 - t0)) * 0 + q * Math.sin(t0) * 0.999, ns + 0.034), F.V(s * (0.47 - q * Math.sin(((i + 1) / 6) * (PI / 2))), g + 2.04 - q + q * Math.sin(((i + 1) / 6) * (PI / 2)), ns + 0.034), F.V(s * 0.47, g + 2.04, ns + 0.034), [0, 0, 0.03, 0, 0.03, 0.03, 0, 0.03], MER[1]); } }
    F.kutu("gcMermer", 0, g + 2.04, ns - 0.2, 1.85, 0.34, 0.462, kar(MER[1], 1.2)); F.kutu("gcTas", 0, -0.4, ns / 2 - 0.12, 1.86, 0.4 + g + 0.16, -ns + 0.3, TAS[2]); F.kutu("gcTas", 0, g, 0.18, 1.88, 0.1, 0.42, TAS[0]);
    F.kutu("gcTas", 0, g, ns - 0.32, 0.96, FI - FL - 0.204, 0.6, TAS[4]); F.kutu("gcTas", 0, g, ns - 0.97, 1.1, FI - FL - 0.004, 0.06, TAS[4]);
    // Yeşil şingıllı küçük sundurma
    { const Y = S.b("gcSingil"), y0 = g + 2.12, y1 = g + 2.62, z = 0.55, q = 0.94; Y.dort(F.V(-q, y0, z), F.V(q, y0, z), F.V(q * 0.93, y1, ns), F.V(-q * 0.93, y1, ns), [0, 0, 1.6, 0, 1.6, 0.95, 0, 0.95], B); F.kutu("gcDuz", 0, y0 - 0.13, z - 0.01, 2 * q, 0.13, 0.03, CAM); { const m = 11, l = (2 * q) / m, p = [[-q, y0 - 0.02]]; for (let i = 0; i < m; i++) for (let k = 0; k <= 5; k++) p.push([-q + (i + k / 5) * l, y0 - 0.12 - 0.05 * Math.sin((k / 5) * PI)]); p.push([q, y0 - 0.02]); F.sek("gcDuz", sekilN(p.reverse()), z - 0.03, 0.035, CAM); } for (const s of [-1, 1]) { cubuk(S, "gcDuz", F.V(s * q, y0 - 0.06, z), F.V(s * q * 0.93, y1 - 0.06, ns), 0.028, CAM, 4); cubuk(S, "gcDuz", F.V(s * 0.86, y0 - 0.08, z - 0.05), F.V(s * 0.86, g + 1.15, 0.03), 0.03, CAM, 4); cubuk(S, "gcDuz", F.V(s * 0.86, g + 1.12, 0.03), F.V(s * 0.86, y0 + 0.1, 0.03), 0.025, CAM, 4); } }
    // Saçak: ince tuğla sırası ve kurşun kenar; üstünde kasnağa çıkan iki moloz kademe
    F.kutu("kursun", 0, HE + 0.1, 0.05, 7.0, 0.05, 0.4, KUR); F.kutu("gcTugla", 0, HE + 0.02, -0.1, 6.95, 0.08, 0.3, TUG[0]);
    for (const [b1, h0, h1, a] of [[BN - 0.3, HE + 0.12, HE + 0.98, 3.95], [BN - 0.62, HE + 0.95, HE + 1.72, 3.45]]) { const K = yuz(S, P(a, b1), P(-a, b1), G); K.yuzey("gcMoloz", sekilN(dortN(-a, a, h0, h1)), 0, 1 / 3); for (const s of [-1, 1]) { const Ks = yuz(S, s > 0 ? P(a, -0.8) : P(-a, b1), s > 0 ? P(a, b1) : P(-a, -0.8), G), l = Ks.l / 2; Ks.yuzey("gcMoloz", sekilN(dortN(-l, l, h0, h1)), 0, 1 / 3); } const f = (x, b) => W(x, b, h1 + 0.04), Yk = S.b("kursun"), u4 = [0, 0, 0.7, 0, 0.7, 0.5, 0, 0.5], k = Math.min(a, 3.5); Yk.dort(f(-1.4, 1.2), f(1.4, 1.2), f(1.4, b1 + 0.1), f(-1.4, b1 + 0.1), u4, KUR); for (const s of [-1, 1]) { Yk.dort(f(s * 1.4, 1.2), f(s * k, -0.8), f(s * (a + 0.08), b1 + 0.1), f(s * 1.4, b1 + 0.1), u4, KUR); S.kutu("kursun", P(s * (a + 0.05), (b1 - 0.7) / 2), n, G + h1 - 0.01, b1 + 0.9, 0.09, 0.055, KUR); } S.kutu("kursun", P(0, b1 + 0.05), e, G + h1 - 0.01, 2 * a + 0.18, 0.12, 0.055, KUR); }
  }

  /* ================= Revak kalıntısı ================= */
  function revak() {
    const ic = 3.45, g = FL; for (const s of [-1, 1]) { const a = s > 0 ? P(ic, BR) : P(-ic, BN), b = s > 0 ? P(ic, BN) : P(-ic, BR), F = yuz(S, a, b, G), l = F.l / 2; F.yuzey("gcNane", sekilN(dortN(-l, l, -0.3, HE + 0.34)), 0, 0.25); const U = s > 0 ? yuz(S, P(DA, BR), P(ic, BR), G) : yuz(S, P(-ic, BR), P(-DA, BR), G); orgu(U, -U.l / 2, U.l / 2, HE + 0.05, [], { kose: [0, 1], h0: YB }); kaide(U, -U.l / 2, U.l / 2, -1.2, YB, 0.05); kirpi(U, -U.l / 2, U.l / 2, HE, 3, s > 0 ? 1 : 0, s > 0 ? 0 : 1);
      const c = P(s * (DA + ic) / 2, (BN + BR) / 2); void c; S.b("kursun").dort(W(s * (DA + 0.32), BN, HE + 0.375), W(s * (DA + 0.32), BR + 0.3, HE + 0.375), W(s * (ic - 0.1), BR + 0.3, HE + 0.47), W(s * (ic - 0.1), BN, HE + 0.47), [0, 0, 2, 0, 2, 0.5, 0, 0.5], KUR); S.kutu("kursun", P(s * (ic - 0.09), (BN + BR + 0.3) / 2), n, G + HE + 0.37, BR - BN + 0.3, 0.05, 0.1, KUR); S.kutu("kursun", P(s * (DA + ic) / 2, BR + 0.29), e, G + HE + 0.33, 0.95, 0.05, 0.1, KUR);
      // Yükseltilmiş oturma yeri
      const m = P(s * (ic + 0.95) / 2, (BN + 5.62) / 2), L = ic - 0.95; S.kutu("gcBeton", m, e, G - 0.3, L, 5.62 - BN, g + 0.95, renk("#c9c5ba")); const Fs = s > 0 ? yuz(S, P(0.945, 5.62), P(0.945, BN), G) : yuz(S, P(-0.945, BN), P(-0.945, 5.62), G); kaide(Fs, -1.71, 1.71, g - 0.02, g + 0.6, 0.0); S.kutu("gcTas", P(s * 1.06, (BN + 5.62) / 2), n, G + g + 0.58, 5.62 - BN, 0.26, 0.09, TAS[2]);
      // Ön alçak duvar, geçidin iki yanında ayak ve sütun kaidesi
      const Fo = s > 0 ? yuz(S, P(ic, BR - 0.02), P(0.95, BR - 0.02), G) : yuz(S, P(-0.95, BR - 0.02), P(-ic, BR - 0.02), G), l2 = Fo.l / 2, hd = g + 0.98; kaide(Fo, -l2, l2, -1.2, hd - 0.16, 0); S.kutu("gcTas", P(s * (ic + 0.95) / 2, BR - 0.3), e, G + hd - 0.17, L, 0.64, 0.17, TAS[2]); S.kutu("gcTas", P(s * (ic + 0.95) / 2, BR - 0.32), e, G - 0.2, L, 0.55, hd, TAS[1]);
      const pm = P(s * 1.32, BR - 0.25), py = g + 1.14; for (let k = 0; k < 4; k++) { const A = [P(s * 1.32 - 0.42, BR - 0.68), P(s * 1.32 + 0.42, BR - 0.68), P(s * 1.32 + 0.42, BR + 0.16), P(s * 1.32 - 0.42, BR + 0.16)], Fk = yuz(S, A[k], A[(k + 1) % 4], G); kaide(Fk, -0.42, 0.42, -0.6, py, 0, [TAS[1], TAS[3], TAS[6], TAS[0]]); } S.kutu("gcTas", pm, e, G + py - 0.02, 0.84, 0.84, 0.03, TAS[3]);
      const kc = renk(s > 0 ? "#8f9090" : "#a3a4a2"), y = G + py, q = P(s * 1.32 + 0.03, BR - 0.22); S.kutu("gcMermer", q, [0.96, 0.28 * s], y, 0.76, 0.74, 0.13, kc); S.torna("gcMermer", q, [[0.36, y + 0.13], [0.39, y + 0.17], [0.38, y + 0.22], [0.33, y + 0.245], [0.3, y + 0.28], [0.31, y + 0.32], [0.35, y + 0.35], [0.345, y + 0.39], [0.31, y + 0.41], [0.02, y + 0.415]], 30, kc, 1); }
    // Orta geçit ve basamaklar
    S.kutu("gcBeton", P(0, (BN + BR) / 2), e, G - 0.4, 1.9, BR - BN, g + 0.4, renk("#d8d3c6")); for (let i = 1; i < 4; i++) S.kutu("gcDuz", P(0, BN + i), e, G + g + 0.001, 1.9, 0.012, 0.002, renk("#6d6a62")); S.kutu("gcDuz", P(0, (BN + BR) / 2), n, G + g + 0.001, BR - BN, 0.012, 0.002, renk("#6d6a62")); S.kutu("gcTas", P(0, BR + 0.16), e, G - 0.4, 1.86, 0.36, 0.53, TAS[2]); S.kutu("gcTas", P(0, BR - 0.02), e, G + g - 0.12, 1.88, 0.3, 0.125, TAS[0]);
    // Doğu sofasına serili eski halı ve kapı önü paspası
    { const h = G + g + 0.68, Y = S.b("gcHali"), f = (i, j) => { const b = 3.1 + 2.2 * (i / 16), dal = 0.015 * Math.sin(i * 1.1); return j < 4 ? [...P(3.0 - j * 0.52, b), h + 0.012] : [...P(0.925 - 0.01 * j + dal * 0.6, b + dal), h - 0.18 * (j - 3.4)]; }; ag(Y, f, 16, 6, B, (i, j) => [i / 10, j / 5]); S.kutu("gcDuz", P(0.05, BN + 0.42), e, G + g, 0.72, 0.36, 0.02, renk("#5d3a34")); }
    for (let i = 0; i < 16; i++) { const s = r() < 0.5 ? -1 : 1; ot(S.b("gcOt"), W(s * (0.86 + r() * 0.06), 2.6 + r() * 3.2, g), 0.05 + r() * 0.06, r, T_(["#5f7d3a", "#7d9648", "#4e6b32"]), 4); }
  }

  /* ================= Sekizgen kasnak ve kurşun örtü ================= */
  function kasnak() {
    // Fotoğrafta kasnak düzgün sekizgen değil: doğu ve batı yüzleri uzun, köşe yüzleri kısa
    const m = P(0, -2.12), K0 = [[1.77, -5.74], [4.05, -4.2], [4.05, 0.82], [1.77, 1.5], [-1.77, 1.5], [-4.05, 0.82], [-4.05, -4.2], [-1.77, -5.74]], K = K0.map((q) => P(...q)), yon = K0.map((q, i) => { const w = K0[(i + 1) % 8]; return Math.atan2(w[1] - q[1], w[0] - q[0]); }), bur = (i, j) => Math.tan((((yon[(j + 8) % 8] - yon[(i + 8) % 8]) + 4 * PI) % (2 * PI)) / 2), Yt = S.b("gcTas"), Yu = S.b("gcTugla"), hp = 0.3; K.forEach((a, i) => {
      const F = yuz(S, a, K[(i + 1) % 8], G), l = F.l / 2, M = F.V; let k = 0; for (let h = HE + 0.35; h < HK - 0.03; h += hp, k++) { let x = -l + (k % 2 ? 0 : 0); const ilk = k % 2 ? 0.34 : 0.6; for (let z = 0; x < l - 0.02; z++) { let q = z ? 0.36 + r() * 0.32 : ilk; if (l - x - q < 0.3) q = l - x; const h1 = Math.min(HK, h + 0.235); tekTas(Yt, M, x, x + q, h, h1, kar(ACIK[(r() * 6) | 0], (0.84 + r() * 0.24) * (h > 7.6 ? 0.92 : 1)), [], 0.011, 0.012, (r() - 0.5) * 0.012); x += q; if (x < l - 0.2) { for (const t of [0, 0.12]) tekTas(Yu, M, x, x + 0.045, h + t, Math.min(HK, h + t + 0.115), kar(TUG[(r() * 5) | 0], 0.75 + r() * 0.2), [], 0.008, 0.01); x += 0.045; } }
        if (h + hp <= HK + 0.02) tasDuvar(Yu, M, [h + 0.235, h + hp], () => [-l, l], { r, en: [0.25, 0.4], g: 0.013, gu: 0.013, dd: 0.01, derz: HARC, renk: () => kar(TUG[(r() * 5) | 0], 0.72 + r() * 0.25) }); }
      kirpi(F, -l, l, HK, 3, bur(i - 1, i), bur(i, i + 1));
    });
    const y = G + HK + 0.33, d = ofset(K, 0.33), Y = S.b("kursun"), H2 = [[0, 0], [0.45, 0.42], [0.8, 0.68], [1, 0.76]]; S.silme("kursun", d, y - 0.02, 0.06, 0.02, KUR); for (let i = 0; i < 8; i++) { const a = d[i], b = d[(i + 1) % 8]; for (let k = 0; k < 3; k++) { const f = (q, [t, z]) => [q[0] + (m[0] - q[0]) * t, q[1] + (m[1] - q[1]) * t, y + 0.04 + z]; Y.dort(f(a, H2[k]), f(b, H2[k]), f(b, H2[k + 1]), f(a, H2[k + 1]), [0, H2[k][0] * 2.5, 2 * (1 - H2[k][0]), H2[k][0] * 2.5, 2 * (1 - H2[k + 1][0]), H2[k + 1][0] * 2.5, 0, H2[k + 1][0] * 2.5], KUR); } for (let z = 0; z < 5; z++) { const t = z / 5, p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], u = [p[0] + (m[0] - p[0]) * 0.45, p[1] + (m[1] - p[1]) * 0.45]; cubuk(S, "kursun", [...p, y + 0.06], [...u, y + 0.48], 0.03, KUR, 6); } }
  }

  /* ================= Çevre ================= */
  function cevre() {
    // Türbe levhası ve sokak tabelası
    const D = renk("#1c1e20"), m = [P(5.35, -6.75), P(4.62, -7.05)], h = S.h(...m[0]); for (const q of m) { cubuk(S, "gcDuz", [...q, h - 0.3], [...q, h + 2.55], 0.035, D, 8); S.torna("gcDuz", q, [[0.05, h + 2.55], [0.055, h + 2.6], [0.01, h + 2.68]], 10, D); } const o2 = [(m[0][0] + m[1][0]) / 2, (m[0][1] + m[1][1]) / 2], ld0 = [m[0][0] - m[1][0], m[0][1] - m[1][1]], ld = ld0.map((v) => v / Math.hypot(...ld0)), ln = [ld[1], -ld[0]], lb = Math.hypot(...ld0); for (const y of [1.0, 2.35]) cubuk(S, "gcDuz", [...m[0], h + y], [...m[1], h + y], 0.022, D, 6); S.kutu("gcDuz", o2, ld, h + 1.12, lb - 0.13, 0.03, 1.14, renk("#e9ece8")); const on = (z) => [o2[0] + ln[0] * z, o2[1] + ln[1] * z]; S.levha("GÜLÇİÇEK HATUN TÜRBESİ", on(0.022), ln, h + 1.72, 0.6, 0.24, "#e9ece8", "#23372c"); S.levha("14. YÜZYIL SONU", on(0.022), ln, h + 1.4, 0.44, 0.11, "#e9ece8", "#23372c");
    { const F = yuz(S, P(DA, BS), P(DA, BR), G); S.levha("YAHŞİBEY ÇIKMAZI", F.at(-5.72, 0.03), F.n, G + 3.1, 0.52, 0.3, "#1f6b4f", "#f4f6f2"); }
    // Arka bahçenin demir kapısı
    { const a = P(3.15, -6.95), b = P(-4.8, -8.6), y = Math.min(S.h(...a), S.h(...b)), L = Math.hypot(b[0] - a[0], b[1] - a[1]), at = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], R2 = renk("#4a2a22"); S.kutu("gcBeton", a, e, y - 0.4, 0.34, 0.34, 2.3, renk("#cfcabd")); S.kutu("gcBeton", b, e, y - 0.4, 0.34, 0.34, 2.3, renk("#cfcabd")); const k = Math.round(L / 0.17); for (let i = 1; i < k; i++) { const q = at(i / k); cubuk(S, "gcDuz", [...q, y + 0.08], [...q, y + 1.42], 0.011, R2, 5); S.torna("gcDuz", q, [[0.02, y + 1.42], [0.004, y + 1.52]], 5, R2); } for (const h2 of [0.12, 0.75, 1.3]) cubuk(S, "gcDuz", [...at(0), y + h2], [...at(1), y + h2], 0.018, R2, 6); const f = (t) => [...at(t), y + 1.8 + 1.05 * Math.sin(PI * (0.15 + t * 0.7)) - 0.45]; for (let i = 0; i < 20; i++) cubuk(S, "gcDuz", f(i / 20), f((i + 1) / 20), 0.022, R2, 6); }
    ev();
  }
  // Kuzeydeki iki katlı komşu ev: altı sarı sıva, üstü yeşil kaplama, kiremit çatı
  function ev() {
    const K = [[11.9, 8.7], [12.5, 21.4], [0.2, 21.9], [-0.35, 9.05]].map(([x, y]) => [x + C[0], y + C[1]]), h = S.h(...K[3]) - 0.2, AK = renk("#eceae4"), s = [[K[3], K[0]], [K[0], K[1]], [K[1], K[2]], [K[2], K[3]]];
    for (const [a, b] of s) { const F = yuz(S, a, b, h), l = F.l / 2, nK = Math.round(F.l / 2.6); F.yuzey("siva", sekilN(dortN(-l, l, -1.6, 3.1)), 0, 0.25, renk("#cdb887")); F.yuzey("gcLambri", sekilN(dortN(-l, l, 3.1, 6.2)), 0.02, 0.5); F.kutu("gcDuz", 0, 3.02, 0.03, F.l + 0.1, 0.16, 0.08, renk("#d9c998")); for (let i = 0; i < nK; i++) { const x = -l + ((i + 0.5) * F.l) / nK; for (const y of [1.0, 4.0]) { if (y < 2 && a === K[3] && i === 1) { F.kutu("gcDuz", x, 0, 0.03, 1.0, 2.2, 0.06, renk("#6d7378")); continue; } F.kutu("gcDuz", x, y - 0.06, 0.03, 1.32, 1.62, 0.07, AK); F.dik("gcKara", x - 0.58, x - 0.03, y + 0.03, y + 1.47, 0.07); F.dik("gcKara", x + 0.03, x + 0.58, y + 0.03, y + 1.47, 0.07); if (y < 2) for (let z = 0; z < 9; z++) F.kutu("gcDuz", x - 0.56 + z * 0.14, y, 0.13, 0.014, 1.5, 0.014, AK); } } }
    const uz2 = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]), mm = K.reduce((t, q) => [t[0] + q[0] / 4, t[1] + q[1] / 4], [0, 0]), d = [(K[1][0] - K[0][0]) / uz2(K[0], K[1]), (K[1][1] - K[0][1]) / uz2(K[0], K[1])]; S.kirma({ m: mm, u: d, L: uz2(K[0], K[1]), W: uz2(K[0], K[3]) }, h + 6.35, { tasma: 0.45, egim: 0.4, baca: false });
  }
  return o;
}
