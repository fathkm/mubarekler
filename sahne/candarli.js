// ÇANDARLI HALİL HAYREDDİN PAŞA TÜRBESİ (İznik): L biçiminde birleşen iki kubbeli oda, taş-tuğla almaşık örgü, kiremit örtü; çamlı ve servili mezarlık içinde
// Dayanak: Commons'taki 11 fotoğraf (Emirhan Sağdır ve İsosfer, CC BY-SA 4.0) ve KÜRE Ansiklopedi'deki tarif. Haritada bina sınırı yok; ölçüler kapı boyuna oranla fotoğraftan kestirildi.
// Yerel düzlem: X doğu, Y kuzey. Batı odası 9,2 m, doğu odası 6,4 m; sağ alt köşedeki girintiyle L biçimi (kayıttaki kaba sınırla uyumlu). Kot 0 = kapı önü.
import { renk, ccw } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { yuz } from "./bursa-ortak.js";
import { ag, tasDuvar } from "./uc-kumbetler-orgu.js";
import { cokGur } from "./halime-hatun-doga.js";
import { orgu } from "./lala-sahin.js";
import { cnMalzeme } from "./candarli-doku.js";
import { cnIc, cnCanli } from "./candarli-ic.js";
import { cnCevre } from "./candarli-cevre.js";

const PI = Math.PI, T_ = (L) => L.map((c) => renk(c)), kar = (c, k) => c.map((v) => v * k);
export const TAS = T_(["#a28a72", "#b49c82", "#8e7c69", "#a8906f", "#877a6c", "#bfa88c", "#78706a", "#a98a68"]), TUG = T_(["#b28572", "#a47463", "#bd9480", "#996757", "#c4a08c", "#ab7c69"]), HARC = renk("#d6c2a9"), KIR = T_(["#5f4646", "#4f4346", "#6e4b47", "#453e43", "#574a4d", "#7d4f49", "#50484d"]), AHS = renk("#6d655b"), MER = renk("#d9d4c8");
// B: batı odası, D: doğu odası; iç yüzler IB, ID. Kapı KP, odalar arası geçit GC
export const CN = { B: [-7.4, 1.8, -4.4, 4.8], D: [1.8, 8.2, -4.1, 2.3], IB: [-6.45, 0.85, -3.45, 3.85], ID: [2.65, 7.35, -3.25, 1.45], KP: [-0.6, 0.45, 1.95], GC: [-1.2, 0.46, 1.93], HB: 5.4, HD: 5.0, PEN: [-4.35, 0.5, 0.7, 2.25], KIC: 0.05 };
const c2 = (L) => [(L[0] + L[1]) / 2, (L[2] + L[3]) / 2];

export function candarli(S) {
  const { B, D, IB, ID, KP, GC, HB, HD, PEN, KIC } = CN, MB = c2(B), MD = c2(D), G = S.ham(0, 0) + 0.12, w = (x, y, h) => [x, y, G + h], ick = (L, x, y, e) => x > L[0] + e && x < L[1] - e && y > L[2] + e && y < L[3] - e;
  const o = {
    merkez: [0, 0], C: [0, 0], G, w, yari: 9.0, on: [0, -1], T: (x, y) => [x, y], P: (x, y) => [x, y], icKat: G + KIC, icMerkez: MB, tepe: 9.6, vakit: "sabah", insanOto: 0, eskiMezar: true, duz: [34, 70], hedefKay: [0.6, -0.4],
    sil: (b) => Math.hypot(...b.m) < 12, dolu: [ccw([[B[0], B[2]], [B[1], B[2]], [B[1], B[3]], [B[0], B[3]]]), ccw([[D[0], D[2]], [D[1], D[2]], [D[1], D[3]], [D[0], D[3]]])], alan: [["toprak", [[-24, -25], [26, -25], [26, 20], [-24, 20]]]], agac: [],
    bakis: { u: [0.86, -0.5], e: 0.1, d: 19 }, yuru: [-0.6, -16, -0.6, -5.8], engeller: [], icMalzeme: cnMalzeme, icCanli: (K, sahne) => cnCanli(o, S, K, sahne),
    serbest: (x, y) => {
      if (ick(IB, x, y, 0.3)) return !o.mezar.some(([a, b, c, d]) => x > a - 0.25 && x < b + 0.25 && y > c - 0.25 && y < d + 0.25); if (Math.abs(x - KP[0]) < KP[1] - 0.12 && y > B[2] - 0.5 && y <= IB[2] + 0.32) return true;
      if (Math.abs(y - GC[0]) < GC[1] - 0.12 && x > IB[1] - 0.32 && x < ID[0] + 0.32) return true; if (ick(ID, x, y, 0.3)) return !(x > 3.3 && (y < -1.75 || y > -0.15)); if (ick(B, x, y, -0.35) || ick(D, x, y, -0.35)) return false; return undefined;
    }
  };
  cnCevre.hazirla(S, o);
  o.ziyaret = () => [
    { yol: [w(17, -15, 4.2), w(14.5, -9.5, 2.4), w(13.2, -5.4, 1.75)], bak: w(3.4, -0.6, 2.9), ad: "Çandarlı Halil Hayreddin Paşa Türbesi", yazi: "Çandarlı Halil Hayreddin Paşa kazaskerlik ve vezirlik yaptı; 1387'de Serez'de vefat etti, İznik'e defnedildi. Türbesi, çamların ve servilerin altındaki mezarlıkta birbirine bitişik iki odadır." },
    { yol: [w(12.8, -5.4, 1.7), w(9.0, -6.0, 1.65), w(6.4, -9.2, 1.65), w(1.6, -10.2, 1.7)], bak: w(-2.6, -4.4, 2.7), ad: "Taş ile tuğla", yazi: "Duvarlar bir sıra taş, birkaç sıra tuğlayla örülmüştür. Kapı cephesinde iki büyük kemer vardır; öndeki iki mermer sütun, yok olan sundurmadan kalmıştır." },
    { yol: [w(-0.2, -8.8, 1.6), w(-0.6, -6.8, 1.55), w(-0.6, -4.6, 1.5), w(-0.6, -3.1, 1.55), w(-0.3, -2.4, 1.65)], bak: w(-5.6, 0.7, 0.75), ad: "Aile kabirleri", yazi: "Batıdaki büyük odada Çandarlı ailesinden on yedi kişi yatar. Kabirler 15. yüzyıldan 19. yüzyıla uzanır. Edeple selam verilir, Fâtiha okunur." },
    { yol: [w(-2.4, -2.3, 1.6), w(-3.7, -2.45, 1.6)], bak: w(-5.5, -0.2, 0.95), ad: "Mermer şahideler", yazi: "Mezar taşlarının başlıkları birbirinden farklıdır: burma sarıklı, dilimli ve silindir biçimli kavuklar yan yana durur." },
    { yol: [w(-2.4, -2.4, 1.65), w(-0.6, -2.2, 1.6)], bak: w(-4.4, 2.2, 5.6), ad: "Üçgenli kuşak ve kubbe", yazi: "Kare odadan yuvarlak kubbeye, yan yana dizilen üçgen yüzeylerle geçilir. Kasnaktaki küçük kemerli pencereler içeriye yumuşak bir ışık verir." },
    { yol: [w(0.2, -1.5, 1.55), w(1.0, -1.2, 1.45), w(2.5, -1.2, 1.45), w(3.0, -1.0, 1.65)], bak: w(5.2, 0.5, 0.95), ad: "Hayreddin Paşa'nın odası", yazi: "Alçak bir geçitten daha eski olan doğu odasına girilir. Halil Hayreddin Paşa ile oğlu Ali Paşa buradadır. Yüksek şahideler ve kapaklar baştan başa kabartma yazı ve bezemelidir." },
    { yol: [w(2.95, -0.95, 1.6), w(3.05, -0.9, 1.5)], bak: w(4.9, -0.9, 5.3), ad: "Işık veren açıklık", yazi: "Doğu odasının kubbesi dört köşede iri üçgenlere oturur. Tepesindeki yuvarlak açıklıktan içeriye gök ışığı süzülür." }
  ];
  o.insan = () => [[-2.6, -8.3, G, [-0.6, -4.2], "dua", "amca"], [-3.5, -8.0, G, [-0.6, -4.2], "dua", "hanim"], [2.98, -2.6, G + KIC, [5.4, -2.4], "bagli", "amca", 1]];
  o.yap = () => { if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => Math.hypot(x, y) > 23); bati(); dogu(); cnIc(S, o); cnCevre(S, o); };

  /* ================= Örgü araçları ================= */
  const r = rasgele(1387), sec = (L, k = 1) => kar(L[(r() * L.length) | 0], k * (0.86 + r() * 0.26)), sira = (tohum, h0, h1) => { const q = rasgele(tohum), L = []; let h = h0; while (h < h1) { const t = 0.165 * (0.85 + q() * 0.4); L.push([h, h + t, 1]); h += t; const n = q() < 0.2 ? 3 : q() < 0.7 ? 2 : 1; for (let i = 0; i < n; i++) { L.push([h, h + 0.055, 0]); h += 0.055; } } return L; };
  const LB = sira(3, -0.5, 8.5), LD = sira(8, -0.5, 7), Fk = (x0, y0, x1, y1) => { const F = yuz(S, [x0, y0], [x1, y1], G); F.M = (u, h, d = 0) => F.V(u, h, d); F.K = (z) => (u, h, d = 0) => F.V(u, h, d + z); return F; }, orgD = (M, L, h0, h1, U, delik = [], ton = 1) => orgu(S, M, L, h0, h1, U, { delik, r, ton, tas: TAS, tugla: TUG, en: [0.15, 0.4], kir: 0.3, ad: "cnTas" });
  // Moloz duvar: taşlar dokuda, yüzey 0,5 m'lik düz şeritler; kasnaklar tek tek taşlı düzgün örgü (orgD)
  const org = (M, L, h0, h1, U, delik = [], ton = 1) => { const H = [h0]; for (let h = Math.ceil((h0 + 0.05) * 2) / 2; h < h1 - 0.02; h += 0.5) H.push(h); H.push(h1); tasDuvar(S.b("cnDuvar"), M, H, U, { delik, r: () => 0, en: [0.8, 0.8], g: 0, gu: 0, dd: 0.03, renk: (j, z, u, h) => kar([1, 1, 1], ton * (1 - 0.2 * Math.max(0, 1 - (h + 0.3) / 1.1))) }); };
  // Hafif sivri kemer: k = yükseklik / yarı genişlik
  const kemer = (x, y, a, k) => { const c = (a * (k * k - 1)) / 2, R = a + c, tepe = Math.acos(c / R); return { x, y, a, c, R, tepe, ust: (u) => y + Math.sqrt(Math.max(0, R * R - (Math.abs(u - x) + c) ** 2)), nok: (s, t, e = 0) => [x + s * ((R + e) * Math.cos(t) - c), y + (R + e) * Math.sin(t)], delik: (alt = -9) => ({ u0: x - a, u1: x + a, alt, ust: (u) => y + Math.sqrt(Math.max(0, R * R - (Math.abs(u - x) + c) ** 2)) }) }; };
  // Kemer halkası: iri taş bloklar, aralarında ikişer üçer tuğla
  function halka(F, k, en, z, kal = 0.03) {
    const Y = S.b("cnTas"); for (const s of [-1, 1]) { const top = k.R * k.tepe, W = []; let t = 0; while (t < top - 0.03) { const tas = W.length % 4 === 1, q = tas ? 0.15 + r() * 0.08 : 0.052; W.push([q, tas]); t += q + 0.018; } const b = top / t; let a = 0;
      for (const [q, tas] of W) { const t0 = (a * b) / k.R + 0.004, t1 = ((a + q) * b) / k.R; a += q + 0.018; const e1 = en - r() * 0.02, c = tas ? sec(TAS, 1.04) : sec(TUG), d = z + kal * (0.7 + r() * 0.6), P = (t, e, h) => F.V(...k.nok(s, t, e), h), A = P(t0, 0.004, d), D2 = P(t1, 0.004, d), Bq = P(t0, e1, d), C = P(t1, e1, d), ua = r(); Y.dort(A, Bq, C, D2, [ua, 0, ua + en / 4, 0, ua + en / 4, 0.03, ua, 0.03], c); for (const [m, n, o0, o1] of [[t0, t0, 0.004, e1], [t1, t1, 0.004, e1], [t0, t1, e1, e1], [t0, t1, 0.004, 0.004]]) Y.dort(P(m, o0, z - 0.02), P(n, o1, z - 0.02), P(n, o1, d), P(m, o0, d), [0, 0, 0.05, 0, 0.05, 0.01, 0, 0.01], kar(c, 0.75)); }
      for (let i = 0; i < 12; i++) { const f = (j) => (j / 12) * k.tepe, P = (t, e) => F.V(...k.nok(s, t, e), z + 0.004); Y.dort(P(f(i), 0), P(f(i), en), P(f(i + 1), en), P(f(i + 1), 0), [0, 0, 0.06, 0, 0.06, 0.05, 0, 0.05], kar(HARC, 0.86)); } }
  }
  // Kemer karnı ve söve yüzleri
  function karin(F, k, y0, z0, z1, ton = 0.72, ad = "cnTas", c) { const L = [[k.x + k.a, y0], [k.x + k.a, k.y]]; for (let i = 1; i <= 10; i++) L.push(k.nok(1, (i / 10) * k.tepe)); for (let i = 9; i >= 0; i--) L.push(k.nok(-1, (i / 10) * k.tepe)); L.push([k.x - k.a, y0]); for (let i = 1; i < L.length; i++) { const a = L[i - 1], b = L[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / 0.11)); for (let j = 0; j < n; j++) { const p = (q) => [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q]; S.b(ad).dort(F.V(...p(j / n), z0), F.V(...p((j + 1) / n), z0), F.V(...p((j + 1) / n), z1), F.V(...p(j / n), z1), [0, 0, 0.03, 0, 0.03, 0.1, 0, 0.1], c || (j % 3 === 1 ? sec(TAS, ton) : sec(TUG, ton))); } } }
  // Kirpi saçak: iki sıra çapraz tuğla, aralarında düz sıralar
  function kirpi(F, h, gon = 1, sira2 = 2) { const l = F.l, t = Math.SQRT1_2, dg = [(F.d[0] + F.n[0]) * t, (F.d[1] + F.n[1]) * t], n = Math.round(l / 0.13); for (let j = 0; j < sira2; j++) { const y = h + 0.05 + j * 0.16, z = 0.02 + j * 0.075; S.kutu("cnTas", F.at(0, z - 0.02), F.d, G + y - 0.05, l + 2 * z * gon, 0.17, 0.05, sec(TUG, 0.9)); for (let i = 0; i <= n; i++) S.kutu("cnTas", F.at(-l / 2 + (i * l) / n, z), dg, G + y, 0.108, 0.108, 0.105, sec(TUG, 0.9), 0.6); } const y = h + sira2 * 0.16, z = sira2 * 0.075 + 0.05; S.kutu("cnTas", F.at(0, z - 0.02), F.d, G + y, l + 2 * z * gon, 0.24, 0.055, sec(TUG, 0.85)); return z + 0.1; }
  // Oluklu, alt ucu yuvarlak kiremit pulları. P(u, v): v aşağıdan yukarı 0..1; en(v), boy metre
  function kiremit(P, en, boy, { u0 = () => 0, u1 = () => 1, g = 0.2 } = {}) {
    const m = Math.max(1, Math.round(boy / 0.22)), Y = S.b("cnKiremit"); for (let j = 0; j < m; j++) { const v0 = (j - 0.12) / m, v1 = Math.min(1, (j + 1.18) / m), a = u0((j + 0.5) / m), b = u1((j + 0.5) / m), l = en((j + 0.5) / m) * (b - a), n = Math.max(1, Math.round(l / g)); for (let i = 0; i < n; i++) { const c = sec(KIR, 0.92), k = j % 2 ? 0.5 : 0; if (k && i === n - 1 && b - a < 0.999) continue; const f0 = a + ((b - a) * (i + k + 0.02)) / n, f1 = a + ((b - a) * (i + k + 0.98)) / n, q = r() * 0.008, uu = r(); ag(Y, (s, t) => { const x = s / 4, h = Math.sin(PI * x), v = t ? v1 : v0 + (0.35 * (1 - h) ** 1.5) / m; return P(f0 + (f1 - f0) * x, v, 0.012 + q + 0.042 * h + (t ? 0 : 0.034)); }, 4, 1, (s, t) => kar(c, (t ? 0.8 : 1) * (s === 0 || s === 4 ? 0.72 : 1)), (s, t) => [uu + s * 0.012, t * 0.06]); } }
  }
  const kubbe = (c, y, R, H, son = PI / 2) => { const bas = 0, at = (u, v, d) => { const e = Math.min(1, v) * 0.97 * son, t = u * 2 * PI, q = (R + d) * Math.cos(e), h = (H + d) * Math.sin(e); return [c[0] + q * Math.cos(t), c[1] + q * Math.sin(t), G + y + h]; }; kiremit(at, (v) => 2 * PI * R * Math.cos(v * 0.97 * son), R * 1.5); S.torna("cnKiremit", c, Array.from({ length: 10 }, (_, i) => { void bas; const e = (i / 9) * son; return [Math.max(0.01, (R - 0.015) * Math.cos(e)), G + y + (H - 0.015) * Math.sin(e)]; }), 40, kar(KIR[3], 0.7)); };
  const duzP = (A, B2, C, D2) => (u, v, d) => { const f = (i) => (A[i] * (1 - u) + B2[i] * u) * (1 - v) + (D2[i] * (1 - u) + C[i] * u) * v; return [f(0), f(1), f(2) + d]; };
  const cokg = (c, n, ap, faz) => Array.from({ length: n }, (_, i) => { const t = faz + (i * 2 * PI) / n, R = ap / Math.cos(PI / n); return [c[0] + R * Math.cos(t), c[1] + R * Math.sin(t)]; });
  o.arac = { sec, kemer, r };
  // Ahşap lentolu, iç yüzü sıvalı dikdörtgen açıklık
  function pencere(F, x, a, y0, y1, dip, z = 0) { const c = renk("#dcc7a4"), q = 0.1; for (const [p, s] of [[[x - a, y0], [x - a, y1]], [[x + a, y0], [x + a, y1]], [[x - a, y1], [x + a, y1]], [[x - a, y0], [x + a, y0]]]) { const e = (t) => [t[0] + Math.sign(t[0] - x) * q, t[1]]; S.b("cnDuz").dort(F.V(...p, z), F.V(...s, z), F.V(...e(s), -dip), F.V(...e(p), -dip), [0, 0, 1, 0, 1, 1, 0, 1], kar(c, p[1] === y1 && s[1] === y1 ? 0.75 : 1)); } F.kutu("cnAhsap", x + 0.05, y1, z - 0.07, 2 * a + 1.25, 0.1, 0.2, AHS); F.kutu("cnAhsap", x, y1 + 0.004, z - 0.3, 2 * a + 0.5, 0.09, 0.3, kar(AHS, 0.7)); }

  /* ================= Batı odası ================= */
  function bati() {
    const GF = Fk(B[0], B[2], B[1], B[2]), l = GF.l / 2, u = (x) => x - MB[0], z = 0.2, YS = 3.0, k1 = kemer(-1.95, YS, 1.62, 1.12), k2 = kemer(2.2, YS, 1.62, 1.12), kn = kemer(u(KP[0]), 2.28, 0.88, 1.1), pc = u(PEN[0]), al = kemer(pc, PEN[3] + 0.12, 0.8, 1.02), GV = { ...GF, V: (a, h, d = 0) => GF.V(a, h, d + z) };
    // Alt düzlem: kapı nişi ve pencere; kemerlerin içi de aynı düzlemde
    org(GF.M, LB, -0.4, YS + 0.02, () => [-l, l], [kn.delik(-9), { u0: pc - PEN[1], u1: pc + PEN[1], alt: PEN[2], ust: () => PEN[3] }]); for (const k of [k1, k2]) org(GF.M, LB, YS, YS + 1.9, () => [k.x - k.a, k.x + k.a], [], 0.98);
    org(GF.K(z), LB, YS + 0.04, HB, () => [-l - 0.02, l + 0.02], [k1.delik(), k2.delik()]); for (const k of [k1, k2]) { halka(GV, k, 0.42, 0, 0.022); karin(GF, k, YS, 0, z, 0.8); }
    for (const [a, b] of [[-l - 0.02, k1.x - k1.a], [k1.x + k1.a, k2.x - k2.a], [k2.x + k2.a, l + 0.02]]) if (b - a > 0.05) { GF.kutu("cnMermer", (a + b) / 2, YS - 0.12, z / 2 + 0.01, b - a + 0.05, 0.15, z + 0.06, renk("#a59a84")); }
    for (const s of [-1, 1]) S.b("cnTas").dort(GF.V(s * (l + 0.02), YS, 0), GF.V(s * (l + 0.02), YS, z), GF.V(s * (l + 0.02), HB, z), GF.V(s * (l + 0.02), HB, 0), [0, 0, 0.05, 0, 0.05, 0.6, 0, 0.6], kar(TAS[0], 0.8));
    // Kapı nişi: sivri tuğla-taş kemer, iki ahşap hatıl, alçak kapı
    const N = -0.24, dx = KP[1], x0 = kn.x; halka(GF, kn, 0.3, 0, 0.025); karin(GF, kn, -0.1, N, 0.0, 0.8); org(GF.K(N), LB, -0.3, 3.4, () => [x0 - kn.a, x0 + kn.a], [{ u0: x0 - dx, u1: x0 + dx, alt: -9, ust: () => KP[2] }], 1.02); for (const [h, k] of [[1.96, 0.9], [2.28, 1]]) GF.kutu("cnAhsap", x0, h, N - 0.02, 2 * kn.a - 0.02, 0.11, 0.12, kar(AHS, k));
    const D4 = (p, q, z0, z1, c, ad = "cnTas") => S.b(ad).dort(GF.V(...p, z0), GF.V(...q, z0), GF.V(...q, z1), GF.V(...p, z1), [0, 0, 0.2, 0, 0.2, 0.2, 0, 0.2], c), dip = B[2] - IB[2]; for (const s of [-1, 1]) D4([x0 + s * dx, -0.1], [x0 + s * dx, KP[2]], N, dip, renk("#b9a58c")); D4([x0 - dx, KP[2]], [x0 + dx, KP[2]], N, dip, kar(AHS, 0.6)); D4([x0 - dx, 0.05], [x0 + dx, 0.05], 0.02, dip, renk("#8b8377"), "cnBeton"); D4([x0 - dx, -0.2], [x0 + dx, 0.05], 0.02, 0.021, renk("#8b8377"), "cnBeton"); GF.kutu("cnBeton", x0, -0.2, -0.1, 2 * dx, 0.25, 0.24, renk("#8b8377"));
    GF.dik("cnTabela", x0 - 0.27, x0 + 0.21, 2.12, 2.5, N + 0.09); GF.kutu("cnAhsap", x0 - 0.03, 2.12, N + 0.065, 0.48, 0.38, 0.03, AHS);
    // Kapıya asılı bayrak (ziyaretçi yaklaşınca yana çekilmiş sayılır)
    ag(S.b("cnPerdeBayrak"), (i, j) => { const a = i / 10, b = j / 12, e = 0.03 + 0.03 * Math.sin(a * 9 + b * 2) * (1.1 - b); return GF.V(x0 - 0.42 + a * 0.86 + 0.015 * Math.sin(b * 6), 0.78 + b * 1.3 + 0.03 * Math.sin(a * PI) * (b > 0.9 ? -1 : 0), N + 0.1 + e); }, 10, 12, (i) => kar([1, 1, 1], 0.86 + 0.14 * Math.sin(i * 0.9)), (i, j) => [i / 10, j / 12]);
    pencere(GF, pc, PEN[1], PEN[2], PEN[3], -dip); halka(GF, al, 0.26, 0, 0.022);
    // Öteki cepheler: birer ahşap lentolu pencere (dıştan fotoğrafı yok; iç fotoğraflardaki pencerelere göre)
    for (const [F, pw, dl] of [[Fk(B[0], B[3], B[0], B[2]), 0.35, []], [Fk(B[1], B[3], B[0], B[3]), 0.2, []]]) { org(F.M, LB, -0.4, HB, () => [-l, l], [{ u0: pw - 0.5, u1: pw + 0.5, alt: 0.75, ust: () => 2.2 }, ...dl]); pencere(F, pw, 0.5, 0.75, 2.2, 0.95); halka(F, kemer(pw, 2.34, 0.76, 1.02), 0.26, 0, 0.022); }
    { const F = Fk(B[1], B[2], B[1], B[3]); org(F.M, LB, -0.4, HB, () => [-l, l], [{ u0: D[2] - MB[1], u1: D[3] - MB[1], alt: -9, ust: (q) => { const e = Math.abs(q + MB[1] - MD[1]), a = (D[1] - D[0]) / 2; return e < 0.27 * a ? HD : 2.65 + ((a - e) / (0.732 * a)) * 1.3; } }]); }
    // Saçak, kiremit etek, kasnak ve kubbe
    const Q = [[B[0], B[2] - z], [B[1], B[2] - z], [B[1], B[3]], [B[0], B[3]]]; let t = 0; Q.forEach((a, i) => { const b = Q[(i + 1) % 4], F = Fk(...a, ...b); t = kirpi(F, HB); }); const y1 = HB + 0.4, y2 = HB + 0.86, AP = 3.85, K = cokg(MB, 8, AP, PI / 8);
    Q.forEach((a, i) => { const b = Q[(i + 1) % 4], n = [(b[1] - a[1]) / Math.hypot(b[0] - a[0], b[1] - a[1]), -(b[0] - a[0]) / Math.hypot(b[0] - a[0], b[1] - a[1])], d = [-n[1], n[0]], e = t + 0.05, A = [a[0] + (n[0] - d[0]) * e, a[1] + (n[1] - d[1]) * e, G + y1], C = [b[0] + (n[0] + d[0]) * e, b[1] + (n[1] + d[1]) * e, G + y1], ic = 1.15, A2 = [A[0] - (n[0] - d[0]) * ic, A[1] - (n[1] - d[1]) * ic, G + y2], C2 = [C[0] - (n[0] + d[0]) * ic, C[1] - (n[1] + d[1]) * ic, G + y2], l2 = Math.hypot(C[0] - A[0], C[1] - A[1]); kiremit(duzP(A, C, C2, A2), () => l2, 1.24); S.b("cnTas").dort(A, C, C2, A2, [0, 0, 2, 0, 2, 0.3, 0, 0.3], kar(KIR[3], 0.7)); });
    // Etek ile kasnak arasını kapatan köşeler (içerinin üstü açık kalır)
    { const a = 3.98, b = 1.5, d = (L) => S.b("cnKiremit").duz(ccw(L.map(([p, q]) => [MB[0] + p, MB[1] + q])), null, G + y2 - 0.02, KIR[3]); for (const p of [-1, 1]) { for (const q of [-1, 1]) d([[p * a, q * a], [p * a, q * b], [p * b, q * a]]); d([[p * 3.78, -b], [p * a, -b], [p * a, b], [p * 3.78, b]]); d([[-b, p * 3.78], [-b, p * a], [b, p * a], [b, p * 3.78]]); } }
    const HK = y2 + 0.95; K.forEach((a, i) => { const b = K[(i + 1) % 8], F = Fk(...a, ...b), pen = i % 2 === 1 && i !== 5, q = kemer(0, y2 + 0.42, 0.2, 1.25); orgD(F.M, LB, y2 - 0.2, HK, () => [-F.l / 2, F.l / 2], pen ? [q.delik(y2 + 0.12)] : []); if (pen) { karin(F, q, y2 + 0.12, -0.6, 0, 0.8, "cnDuz", renk("#cdb79c")); halka(F, q, 0.14, 0, 0.012); } kirpi(F, HK, 0.42, 2); }); o.kas = { y0: y2 + 0.12, y1: y2 + 0.42 };
    kubbe(MB, HK + 0.36, AP + 0.52, 2.2); S.torna("cnKiremit", MB, [[0.02, G + HK + 2.62], [0.12, G + HK + 2.6], [0.2, G + HK + 2.5]], 12, KIR[0]); o.tepeB = HK + 2.6;
  }

  /* ================= Doğu odası ================= */
  function dogu() {
    const A = (D[1] - D[0]) / 2, YP = 2.75, YT = 4.05, m = 0.268 * A, K = cokg(MD, 12, A, -PI / 12), W = (h) => (h < YP ? A : h < YT ? A + ((m - A) * (h - YP)) / (YT - YP) : m), pn = { x: 0.62, a: 0.48, y0: 0.5, y1: 2.0 };
    const yzl = [[Fk(D[1], D[2], D[1], D[3]), 1], [Fk(D[0], D[2], D[1], D[2]), 1], [Fk(D[1], D[3], D[0], D[3]), 0], [Fk(D[0], D[3], D[0], D[2]), 2]];
    for (const [F, p] of yzl) { if (p === 2) { org(F.M, LD, 3.9, HD, (h) => [-W(h), W(h)]); continue; } org(F.M, LD, -0.4, HD, (h) => [-W(h), W(h)], p ? [{ u0: pn.x - pn.a, u1: pn.x + pn.a, alt: pn.y0, ust: () => pn.y1 }] : []); if (p) { pencere(F, pn.x, pn.a, pn.y0, pn.y1, 0.85); halka(F, kemer(pn.x, pn.y1 + 0.13, 0.42, 1.0), 0.24, 0, 0.022); } }
    for (let i = 0; i < 12; i++) { if (i % 3 === 0) { kirpi(Fk(...K[i], ...K[(i + 1) % 12]), HD, 0.27, 2); continue; } const F = Fk(...K[i], ...K[(i + 1) % 12]); orgD(F.M, LD, YT - 0.2, HD, () => [-F.l / 2, F.l / 2]); kirpi(F, HD, 0.27, 2); }
    // Köşe pahları: kiremit kaplı üçgen eğimler
    for (const [sx, sy] of [[1, -1], [1, 1], [-1, -1], [-1, 1]]) { const p = (a, b, h) => [MD[0] + sx * a, MD[1] + sy * b, G + h], C = p(A + 0.1, A + 0.1, YP - 0.02), E1 = p(A + 0.1, m, YT), E2 = p(m, A + 0.1, YT), O = p(0.732 * A, 0.732 * A, YT + 0.22); for (const [e, y] of [[E1, 0], [E2, 1]]) { const P = (u, v, d) => { const a = C.map((c, i) => c + (e[i] - c) * v), b = C.map((c, i) => c + (O[i] - c) * v), q = y ? 1 - u : u; return a.map((c, i) => c + (b[i] - c) * q + (i === 2 ? d : 0)); }, L = Math.hypot(e[0] - C[0], e[1] - C[1], e[2] - C[2]), gen = Math.hypot(e[0] - O[0], e[1] - O[1]); kiremit(P, (v) => Math.max(0.12, gen * v), L); S.b("cnTas").dort(C, e, O, O, [0, 0, 0.3, 0, 0.3, 0.3, 0, 0.3], kar(KIR[3], 0.7)); }
      for (const [e, n] of [[E1, [sx, 0]], [E2, [0, sy]]]) { const q = [n[0] * 0.02, n[1] * 0.02]; for (let i = 0; i < 9; i++) { const f = (t) => [C[0] + (e[0] - C[0]) * t + q[0], C[1] + (e[1] - C[1]) * t + q[1], C[2] + (e[2] - C[2]) * t - 0.05]; cubuk(S, "cnTas", f(i / 9 + 0.01), f((i + 1) / 9 - 0.01), 0.045, sec(TUG, 0.85), 4); } } }
    const y = HD + 0.36, R = A + 0.42; kubbe(MD, y, R, 2.05, Math.acos(0.6 / R)); // tepe açıklığı: alçak bilezik ve cam
    S.torna("cnTas", MD, [[0.62, G + y + 1.9], [0.62, G + y + 2.2], [0.5, G + y + 2.2], [0.5, G + y + 1.8]], 24, renk("#b9ae9d"), 3, 0.25); o.tepeD = y + 2.05; void cokGur;
  }
  return o;
}
void MER;
