// MELİKE HATUN KABRİ (Ankara, Anafartalar): iki sokağın köşesinde alçak taş duvarla çevrili küçük avlu; moloz taş harap yapının dibinde granit sanduka, sekizgen mermer baş ve ayak taşı.
// Dayanak: Commons'taki dört fotoğraf ve OpenStreetMap sınırı. Üçüncü kareden kamera geri çözülerek kabrin ve duvarların ölçüsü çıkarıldı; sınırla birkaç santim tutuyor.
// K(a, b): a doğuya (yokuş yukarı), b kuzeye. h: avlu döşemesinden metre.
import { renk, B } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { arac } from "./burmali-minare-ortak.js";
import { moloz } from "./evhaduddin-orgu.js";
import { ot, tasDuvar } from "./uc-kumbetler-orgu.js";
import { kiremit, egik } from "./ahmed-gazi-becin-ortak.js";
import { eksen, kar, gur, kirOrt, PI } from "./akdede-orgu.js";
import { mhMalzeme, R } from "./melike-hatun-doku.js";

const A0 = -3.5, A1 = 2.85, B0 = -0.92, B1 = 4.75, MA = 0.6, MB = 1.5, HM = 4.3, HN = 4.05, KP = [-3.12, -2.12]; // avlu, moloz yapının köşesi, yükseklikler, kapı
// Izgaradan kaydırılmış noktaların Voronoi hücreleri: düzensiz çokgen taş kaplama
function mozaik(u0, u1, h0, h1, s, r, derz = 0.014) {
  const nx = Math.max(1, Math.round((u1 - u0) / (s * 1.18))), ny = Math.max(1, Math.round((h1 - h0) / s)), P = []; for (let j = -1; j <= ny; j++) for (let i = -1; i <= nx; i++) P.push([u0 + ((i + 0.5 + (j & 1 ? 0.25 : -0.25) + (r() - 0.5) * 0.62) * (u1 - u0)) / nx, h0 + ((j + 0.5 + (r() - 0.5) * 0.62) * (h1 - h0)) / ny]);
  const kes = (L, x, y, c) => { const o = []; L.forEach((p, i) => { const q = L[(i + 1) % L.length], a = x * p[0] + y * p[1] - c, b = x * q[0] + y * q[1] - c; if (a <= 0) o.push(p); if (a <= 0 !== b <= 0) { const t = a / (a - b); o.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } }); return o; };
  return P.map((p) => { let L = [[u0, h0], [u1, h0], [u1, h1], [u0, h1]]; for (const q of P) { const x = q[0] - p[0], y = q[1] - p[1], l = Math.hypot(x, y); if (l < 1e-6 || l > s * 4) continue; L = kes(L, x / l, y / l, ((p[0] + q[0]) * x + (p[1] + q[1]) * y) / (2 * l) - derz); if (L.length < 3) return null; } return L.filter((a, i) => { const b = L[(i + 1) % L.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]) > 0.012; }); }).filter((L) => L && L.length > 2);
}
export function melikeHatun(S) {
  let cep = false, ML; // telefon bilgisi sahne kurulduktan sonra gelir; yap() içinde okunur
  const { K, U, ab } = eksen([0, 0], (4.2 * PI) / 180), r = rasgele(795), g = S.ham(...K(-2.6, -2)) + 0.32;
  const P = arac(S, { K, U, g, r, n: { tas: "mhTas", silme: "mhTas", demir: "mhDemir", ahsap: "mhAhsap" }, pal: R.kose, koyu: R.koyu, derz: R.derz }), { DZ, Y, sec, w, dk, kut, kutK, yan, levha } = P;
  const ic = (a, b, d = 0) => a > A0 - d && a < A1 + d && b > B0 - d && b < B1 + d && !(a > MA - d && b > MB - d), SD = [0.13, 2.2, 0.35, 1.42];
  const o = {
    merkez: K(0.1, 1.2), yari: 4.6, on: K(-1, -0.4), tepe: 4.6, vakit: "ogle", insanOto: 0, T: K, yama: { m: [0, 1], y: 12 }, hedefKay: [0, 0],
    yer: (x, y, h) => { const [a, b] = ab(x, y); if (a > A0 - 0.22 && a < A1 + 0.2 && b > B0 - 0.22 && b < B1 + 0.2) return g - 0.09; if (a > KP[0] - 0.2 && a < KP[1] + 0.2 && b > B0 - 1 && b < 0) return Math.min(h, g - 0.12); return h; },
    dolu: [dk(MA, 3.3, MB, 4.95), dk(-3.9, MA, B1, 5.3)], engeller: [], sil: (b) => b.tur === "turbe" || (b.m[0] > -9 && b.m[0] < 4 && b.m[1] > 4 && b.m[1] < 20) || (b.m[0] > 8 && b.m[0] < 20 && b.m[1] > 0 && b.m[1] < 12.5),
    alan: [["andezitZ", dk(A0, A1, B0, B1)]], agac: [["cinar", ...K(8.0, 0.2), 0.42]],
    bakis: { u: K(-0.87, -0.5), e: 0.1, d: 9.8 }, yuru: [...K(-9, -3), ...K(-2.7, -2.4)], icMalzeme: mhMalzeme,
    serbest: (x, y) => { const [a, b] = ab(x, y); if (a < A0 - 0.8 || a > A1 + 0.8 || b < B0 - 0.8 || b > B1 + 0.8) return undefined; if (a > KP[0] + 0.2 && a < KP[1] - 0.2 && b < 0) return true; if (!ic(a, b, -0.3)) return false; return !(a > SD[0] - 0.35 && a < SD[1] + 0.3 && b > SD[2] - 0.35 && b < SD[3] + 0.3); }, icKat: g
  };
  o.ziyaret = () => [
    { yol: [w(-11, -4.8, 3.4), w(-8.4, -2.6, 2.5)], bak: w(0.6, 1.1, 1.25), ad: "Melike Hatun", yazi: "Kabir Anafartalar Mahallesi'nde, Eyne Bey Hamamı'nın kuzeydoğusunda, iki sokağın kesiştiği köşededir. Vakıf belgelerinde burası “Melike Hatun türbesi” diye geçer." },
    { yol: [w(-4.6, -3.1, 1.8), w(-2.65, -1.7, 1.75), w(-2.5, 0.1, 1.68)], bak: w(1.4, 0.95, 1.0), ad: "Avlu", yazi: "Demir kapıdan andezit döşeli küçük bir avluya girilir. Avluyu yer yer moloz, yer yer düzensiz kesilmiş taş kaplı duvarlar çevirir. Kabir 2018'de yenilenmiştir." },
    { yol: [w(-1.6, 0.35, 1.68), w(-0.75, 0.2, 1.62)], bak: w(0.65, 0.9, 1.25), ad: "Sekizgen baş taşı", yazi: "Baş taşı sekiz köşeli mermer bir sütundur; üç satır Arapça yazı taşır. Fotoğrafta harfler seçilemediği için modelde yazının yerine dal bezemesi konmuştur." },
    { yol: [w(-0.9, -0.2, 1.7), w(0.9, -0.42, 1.68)], bak: w(1.3, 1.0, 0.8), ad: "Kabir", yazi: "Taştan Abdülkerim Erdoğan 1393 yılını, Kamil Şahin ise 1283 yılını çıkarır. Melike Hatun Ankara'da medrese, mescit ve kervansaray yaptırmış, gelirler vakfetmiştir. Burada sessizce Fâtiha okunur." },
    { yol: [w(-1.9, 1.2, 1.75), w(-2.7, 2.9, 1.8)], bak: w(0.8, 2.0, 1.9), ad: "Harap yapı", yazi: "Kabrin yaslandığı moloz taş duvar, çatısı çökmüş eski bir yapınındır. Köşesi iri kesme taşlarla sağlamlaştırılmıştır." }
  ];
  o.insan = () => [[...K(-1.9, 3.65), g, K(1, 0.9), "dua", "hanim", 1], [...K(5.6, -4.4), S.h(...K(5.6, -4.4)), K(-3, -3), "bagli", "amca"]];
  o.yap = () => { cep = !!S.cep; ML = moloz(S, r, "mhTas"); if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => Math.hypot(x, y) > 14); doseme(); harap(); avluDuvari(); kapi(); sanduka(); evler(); }; return o;

  function doseme() {
    const sr = 0.335; for (let j = 0; j * sr < B1 - B0; j++) { const b = B0 + (j + 0.5) * sr; let a = A0 - r() * 0.6; while (a < A1) { const e = 0.62 + r() * 0.36, x0 = Math.max(A0, a), x1 = Math.min(b > MB ? MA + 0.05 : A1, a + e); a += e; if (x1 - x0 < 0.05) continue; const gec = Math.max(0, 1 - Math.abs(b - 0.1) / 1.2) * Math.min(1, Math.max(0, (x0 + 1.4) / 1.6)); kutK("mhZemin", (x0 + x1) / 2, b, -0.08, x1 - x0 - 0.007, sr - 0.007, 0.08 + r() * 0.003, kar(sec(R.zemin), (0.92 + r() * 0.12) * (1 - 0.2 * gec))); } }
    Y("mhHarc").duz(dk(A0, A1, B0, B1), null, g - 0.012, kar(R.harc, 0.42)); const Q = (a, b) => w(a, b, 0.008); for (const [a, b, e, f] of [[-1.6, B0 + 0.1, 1.2, MB - 0.1], [1.2, B0 + 0.1, 2.8, 0.3]]) Y("vKmhIslak").dort(Q(a, b), Q(e, b), Q(e, f), Q(a, f), [0, 0, 1, 0, 1, 0.9, 0, 0.9], B);
    // Duvar diplerinde yosun ve ot
    for (let i = 0; i < (cep ? 50 : 130); i++) { const t = r(), p = t < 0.4 ? [MA - 0.03, MB + r() * 3.2] : t < 0.7 ? [A0 + r() * 4, B1 - 0.03] : [A0 + r() * 6, B0 + 0.03]; ot(Y("mhOt"), w(...p, 0), 0.03 + r() * 0.06, r, R.yes, 4); }
  }
  function harap() {
    const X = 3.3, Y1 = 4.95, h1 = HM, yz = [[[MA, Y1], [MA, MB]], [[MA, MB], [X, MB]], [[X, MB], [X, Y1]]]; // batı, güney, doğu yüzler
    yz.forEach(([p, q], i) => { const M = DZ(p, q), l = M.l / 2, tepe = (u) => h1 - 0.1 + 0.16 * gur(u * 1.6, i * 3) - (i === 1 && u > 0.9 ? 0.25 : 0); levha("mhHarc", M, -l, l, -0.5, h1 - 0.14, 0, R.harc, [0, 0, l / 2, 1]);
      // Köşe taşları: bir uzun bir kısa
      const kos = (s) => { let h = -0.1, k = 0; while (h < h1 - 0.12) { const b = 0.22 + r() * 0.16, e = ((k + (s > 0 ? 0 : 1)) % 2 ? 0.52 : 0.3) + r() * 0.1, y1 = Math.min(h + b, h1 - 0.02), c = kar(sec(R.kose), 0.9 + r() * 0.14), u0 = s > 0 ? l - e : -l; ML.tas(M, ML.cevre(u0 + (s > 0 ? 0.008 : 0), u0 + e - (s > 0 ? 0 : 0.008), h + 0.007, y1 - 0.007, 0.02).map(([u, y]) => [s > 0 ? Math.min(l, u > l - 0.07 ? l : u) : Math.max(-l, u < -l + 0.07 ? -l : u), y]), 0.02, c); h += b; k++; } };
      if (i === 0) kos(1); if (i === 1) kos(-1); const a = i === 1 ? 0.45 : 0, b = i === 0 ? 0.45 : 0, ac = i === 0 ? 0.45 : 0, m = (-l + a + ac + l - b) / 2, L = (l - b - (-l + a + ac)) / 2; for (const q0 of mozaik((m - L) * 0.76, (m + L) * 0.76, -0.12, h1 - 0.12, cep ? 0.25 : 0.215, r, 0.0085)) { q0.forEach((a) => (a[0] /= 0.76)); const q = q0.flatMap((a, z) => { const e = q0[(z + 1) % q0.length], k = 0.1 + r() * 0.16; return [[a[0] + (e[0] - a[0]) * k, a[1] + (e[1] - a[1]) * k], [a[0] + (e[0] - a[0]) * (1 - k), a[1] + (e[1] - a[1]) * (1 - k)]]; }), y = q0[0][1], b = Math.exp(-(((y - 1.5) / 0.95) ** 2)), c = r() < 0.1 + 0.34 * b ? sec(R.kahve) : r() < 0.012 ? renk("#b9bab6") : sec(r() < 0.8 ? R.moloz : R.kose); ML.tas(M, q, 0.012 + r() * 0.03, kar(c, (0.88 + r() * 0.2) * (0.9 + 0.1 * Math.min(1, Math.max(0, y) / 0.8)))); }
      if (ac) for (const p2 of mozaik(-l, -l + ac, -0.1, HN, 0.34, r)) ML.tas(M, p2, 0.02, kar(sec(R.acik), 0.92 + r() * 0.1));
      for (let u = -l; u < l - 0.05; u += 0.3) { const e = 0.28; ML.tas(M, ML.cevre(u, Math.min(l, u + e), h1 - 0.14, tepe(u), 0.03), 0.01, kar(sec(R.moloz), 0.9 + r() * 0.15)); }
      kirOrt(S, "vKmh", M, -l, l, 0, h1, 0.045, [], B, i * 0.37); });
    // Duvarın üst yüzü, çökmüş içi ve üstündeki kuru otlar
    const ust = [dk(MA, MA + 0.6, MB, Y1), dk(MA, X, MB, MB + 0.6), dk(X - 0.6, X, MB, Y1)]; for (const p of ust) Y("mhHarc").duz(p, null, g + h1 - 0.1, kar(R.harc, 0.75)); Y("mhKara").duz(dk(MA + 0.5, X - 0.5, MB + 0.5, Y1), null, g + 2.6, B);
    for (let i = 0; i < (cep ? 60 : 150); i++) { const t = r(); ot(Y("mhOt"), w(...(t < 0.55 ? [MA + 0.1 + r() * 0.45, MB + 0.1 + r() * 3.2] : [MA + 0.1 + r() * 2.4, MB + 0.12 + r() * 0.4]), h1 - 0.1), 0.18 + r() * 0.42, r, R.ot, 5); }
    for (let i = 0; i < 9; i++) cubuk(S, "mhAhsap", w(MA + 0.4 + i * 0.27, 4.9, h1 - 0.1 + r() * 0.25), w(MA + 0.2 + i * 0.3 + r() * 0.3, 2.6 + r() * 0.5, h1 - 0.35 - r() * 0.7), 0.05, kar(R.ahsap, 0.8 + r() * 0.4), 5);
  }
  function yuzTas(p, q, h0, h1, pal, s = 0.34, d = 0.03, kr = true) { const M = DZ(p, q), l = M.l / 2; levha("mhHarc", M, -l, l, h0, h1, 0, R.derz, [0, 0, l / 2, (h1 - h0) / 4]); for (const L of mozaik(-l, l, h0, h1, s, r)) ML.tas(M, L, d * (0.6 + r() * 0.8), kar(sec(pal), 0.92 + r() * 0.12)); if (kr) kirOrt(S, "vKmh", M, -l, l, h0, h1, d + 0.022, [], B, r()); return M; }
  function harpusta(a0, a1, b0, b1, h) { const x = a1 - a0 > b1 - b0, L = x ? a1 - a0 : b1 - b0, n = Math.max(1, Math.round(L / 0.62)); for (let i = 0; i < n; i++) { const e = L / n, t = (i + 0.5) * e; kutK("mhTas", x ? a0 + t : (a0 + a1) / 2, x ? (b0 + b1) / 2 : b0 + t, h, x ? e - 0.006 : a1 - a0 + 0.1, x ? b1 - b0 + 0.1 : e - 0.006, 0.065, kar(sec(R.harp), 0.95 + r() * 0.1)); } }
  function avluDuvari() {
    // Güney duvarı: kapıdan doğuya, 0,35'te bir basamak yükselir
    const T = 0.42, G = (a0, a1, h) => { yuzTas([a1, B0], [a0, B0], -0.1, h, R.acik, 0.36); yuzTas([a0, B0 - T], [a1, B0 - T], -0.7, h, R.koyu, 0.36, 0.035); harpusta(a0, a1, B0 - T, B0, h); };
    G(KP[1] + 0.04, 0.35, 1.18); G(0.35, A1 + T, 1.5); { const M = DZ([KP[1] + 0.04, B0], [KP[1] + 0.04, B0 - T]); levha("mhTas", M, -M.l / 2, M.l / 2, -0.4, 1.18, 0, R.kose[0]); } { const M = DZ([0.35, B0], [0.35, B0 - T]); levha("mhTas", M, -M.l / 2, M.l / 2, 1.1, 1.5, 0.001, R.kose[1]); }
    yuzTas([A1, MB + 0.04], [A1, B0], -0.1, 1.72, R.acik, 0.4); yuzTas([A1 + T, B0 - T], [A1 + T, MB], -0.3, 1.72, R.koyu, 0.4); harpusta(A1, A1 + T, B0 - T, MB, 1.72);
    // Batı (ön) duvar
    yuzTas([A0, B0], [A0, B1], -0.1, 1.2, R.acik, 0.36); yuzTas([A0 - T, B1 + 0.4], [A0 - T, B0 - T], -1.2, 1.2, R.koyu, 0.42, 0.045); harpusta(A0 - T, A0, B0 - T, B1, 1.2); yuzTas([A0 - T, B0 - T], [KP[0] - 0.02, B0 - T], -0.9, 1.2, R.kose, 0.36); { const M = DZ([KP[0] - 0.02, B0 - T], [KP[0] - 0.02, B0]); levha("mhTas", M, -M.l / 2, M.l / 2, -0.4, 1.2, 0, R.kose[0]); } yuzTas([KP[0] - 0.02, B0], [A0, B0], -0.1, 1.2, R.kose, 0.3, 0.02, false); harpusta(A0, KP[0] - 0.02, B0 - T, B0, 1.2);
    // Kuzeydeki yüksek kaplama duvar ve köşesindeki kesme taş paye
    yuzTas([MA, B1], [A0 - T, B1], -0.1, HN, R.acik, 0.4, 0.028); harpusta(A0 - T, MA, B1, B1 + 0.45, HN); { const pz = [[A0 - T - 0.55, B1 + 0.5], [A0 - T - 0.55, B1 - 0.25], [A0 - T + 0.1, B1 - 0.25], [A0 - T + 0.1, B1 + 0.5]]; for (let i = 0; i < 4; i++) { const M = DZ(pz[i], pz[(i + 1) % 4]), l = M.l / 2; tasDuvar(Y("mhTas"), M, Array.from({ length: 16 }, (_, k) => -1.2 + k * 0.385), () => [-l, l], { r, en: [0.36, 0.7], g: 0.006, dd: 0.014, derz: R.derz, kal: () => r() * 0.012, renk: (j, z) => kar(sec(R.acik), 0.9 + z() * 0.12) }); kirOrt(S, "vKmh", M, -l, l, -0.6, 4.55, 0.03, [], B, r()); } kutK("mhTas", A0 - T - 0.225, B1 + 0.125, 4.57, 0.85, 0.95, 0.08, R.harp[1]); }
    // Demir parmaklıklar
    const c = -T / 2; cit([KP[1] + 0.12, B0 + c], [0.3, B0 + c], 1.245, 1.0); cit([0.42, B0 + c], [A1 + T / 2, B0 + c], 1.565, 0.95); cit([A1 + T / 2, B0 + c], [A1 + T / 2, MB - 0.05], 1.785, 0.9); cit([A0 - T / 2, B1 - 0.35], [A0 - T / 2, B0 + c], 1.265, 1.0);
  }
  // Mızrak uçlu çubuklar; ortalarında burma sepet
  function cit(p, q, h, H) {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.round(L / 0.135), m = Math.max(1, Math.round(L / 1.5)), W = (t, y) => w(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, h + y), c = R.demir; for (const y of [0.08, H - 0.12]) cubuk(S, "mhDemir", W(0, y), W(1, y), 0.013, c, 4); for (let i = 0; i <= m; i++) { const z = W(i / m, 0); kutK("mhDemir", p[0] + ((q[0] - p[0]) * i) / m, p[1] + ((q[1] - p[1]) * i) / m, h, 0.055, 0.055, H + 0.06, c); void z; }
    for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, z = W(t, 0), s = (k) => z[2] + k * H, b = i % 2 ? [0.46] : [0.27, 0.66]; cubuk(S, "mhDemir", W(t, 0.02), W(t, H - 0.04), 0.0065, c, 4); S.torna("mhDemir", z, [[0.006, s(1) - 0.05], [0.019, s(1) - 0.015], [0.002, s(1) + 0.07]], 4, c); for (const k of b) { if (cep) S.torna("mhDemir", z, [[0.006, s(k) - 0.055], [0.024, s(k)], [0.006, s(k) + 0.055]], 4, R.bronz); else for (let e = 0; e < 4; e++) { const f = (e * PI) / 2; let o0 = null; for (let v = 0; v <= 5; v++) { const x = v / 5, qv = 0.024 * Math.sin(PI * x), a = f + x * 2.4, nk = [z[0] + qv * Math.cos(a), z[1] + qv * Math.sin(a), s(k) - 0.055 + 0.11 * x]; if (o0) cubuk(S, "mhDemir", o0, nk, 0.0045, R.bronz, 3); o0 = nk; } } } }
  }
  function kapi() { // avluya doğru açık duran kanat, burma dikmeler
    const c = R.demir, b = B0 - 0.2; for (const a of KP) { kutK("mhDemir", a, b, -0.3, 0.075, 0.075, 2.68, c); if (!cep) for (let i = 0; i < 34; i++) S.torna("mhDemir", K(a, b), [[0.036, g + i * 0.066], [0.046, g + 0.03 + i * 0.066], [0.036, g + 0.06 + i * 0.066]], 8, c); }
    kutK("mhZemin", (KP[0] + KP[1]) / 2, B0 - 0.42, -0.22, KP[1] - KP[0] + 0.35, 1.15, 0.215, R.harp[1]);
    const t = 1.25, d = [Math.cos(t), Math.sin(t)], G = (u, h, z = 0) => w(KP[0] + 0.05 + d[0] * u - d[1] * z, b + 0.05 + d[1] * u + d[0] * z, h), e = 0.88, Q = (p, q, k = 0.013) => cubuk(S, "mhDemir", G(...p), G(...q), k, c, 4); for (const u of [0.02, e]) Q([u, 0.06], [u, 2.2], 0.024); for (const h of [0.06, 0.24, 0.86, 1.06, 1.98, 2.2]) Q([0, h], [e, h], 0.016);
    for (const [h, q] of [[0.15, 0.08], [0.96, 0.08], [2.09, 0.09]]) for (let i = 0; i < 5; i++) { const u = 0.1 + i * 0.175; let o0 = null; for (let k = 0; k <= 14; k++) { const f = (k / 14) * 2 * PI, n = [u + q * Math.cos(f), h + q * Math.sin(f)]; if (o0) Q(o0, n, 0.009); o0 = n; } } for (let i = 1; i < 6; i++) { const u = (e * i) / 6; Q([u, 0.24], [u, 0.86], 0.0075); Q([u, 1.06], [u, 1.98], 0.0075); for (const h of i % 2 ? [1.52, 0.55] : [1.35, 1.7]) S.torna("mhDemir", G(u, h), [[0.006, G(0, h)[2] - 0.05], [0.025, G(0, h)[2]], [0.006, G(0, h)[2] + 0.05]], 5, R.bronz); }
  }
  function sanduka() {
    const [a0, a1, b0, b1] = SD, am = (a0 + a1) / 2, bm = (b0 + b1) / 2, L = a1 - a0, W = b1 - b0, gr = () => kar(sec(R.granit), 0.95 + r() * 0.08); kutK("mhGranit", am, bm, 0, L, W, 0.115, gr()); kutK("mhGranit", am, bm, 0.115, L - 0.14, W - 0.14, 0.43, R.pano);
    for (const a of [a0 + 0.13, a1 - 0.13]) for (const b of [b0 + 0.12, b1 - 0.12]) kutK("mhGranit", a, b, 0.115, 0.16, 0.14, 0.43, gr()); for (const b of [b0 + 0.09, b1 - 0.09]) kutK("mhGranit", am, b, 0.545, L - 0.06, 0.16, 0.08, gr()); for (const a of [a0 + 0.1, a1 - 0.1]) kutK("mhGranit", a, bm, 0.545, 0.16, W - 0.33, 0.08, gr()); Y("mhHarc").duz(dk(a0 + 0.17, a1 - 0.17, b0 + 0.16, b1 - 0.16), null, g + 0.59, renk("#4a3d30"));
    // Sekizgen mermer sütunlar
    const sut = (a, H, q, yazi) => { const y0 = g + 0.5, C = K(a, bm); for (let i = 0; i < 8; i++) { const f0 = ((i - 0.5) * PI) / 4 + PI, f1 = ((i + 0.5) * PI) / 4 + PI, p = (f, y) => [C[0] + q * Math.cos(f + 0.073), C[1] + q * Math.sin(f + 0.073), y], m = kar(R.mermer, 0.96 + 0.05 * Math.sin(i * 2.1 + a)); Y(yazi && i !== 4 ? "mhYazi" : "mhMermer").dort(p(f0, y0), p(f1, y0), p(f1, y0 + H), p(f0, y0 + H), yazi ? [0, 0, 1, 0, 1, 1, 0, 1] : [0, 0, 0.05, 0, 0.05, H / 4, 0, H / 4], yazi ? B : m); const t = [C[0], C[1], y0 + H + (yazi ? 0.012 : 0.03)]; Y("mhMermer").dort(p(f0, y0 + H), p(f1, y0 + H), t, t, [0, 0, 0.05, 0, 0.02, 0.05, 0.02, 0.05], m); } };
    sut(a0 + 0.47, 1.33, 0.148, true); sut(a1 - 0.5, 1.18, 0.127, false);
    // Yer örtücü: kenarlardan taşan küçük yapraklar
    for (let i = 0; i < (cep ? 420 : 1100); i++) { const u = r(), v = r(), kn = Math.min(u, 1 - u, v, 1 - v), p = [a0 + 0.05 + u * (L - 0.1), b0 + 0.05 + v * (W - 0.1)]; const z = (kn < 0.07 ? 0.625 : 0.6), pl = r() < (kn < 0.1 ? 0.5 : 0.1) ? R.kizil : R.yes; for (let k = 0; k < 9; k++) { const t = r() * 6.28, e = 0.035 * r(), s = (cep ? 0.024 : 0.013) + r() * 0.012, y = z + r() * 0.05, c = [p[0] + e * Math.cos(t), p[1] + e * Math.sin(t)], X = [Math.cos(t) * s, Math.sin(t) * s], G = (x, v2, h) => w(c[0] + X[0] * x - X[1] * v2, c[1] + X[1] * x + X[0] * v2, y + h); Y("mhOt").dort(G(-1.2, 0, 0), G(0, -0.6, 0.006), G(1.3, 0, 0.012 + r() * 0.012), G(0, 0.6, 0.006), [0, 0, 1, 0, 1, 1, 0, 1], kar(sec(pl), 0.7 + r() * 0.5)); } }
  }
  // Arkadaki eski evler: kuzeyde sundurmalı ahşap, doğuda yokuşun başında çıkmalı badanalı ev
  function evler() {
    const kt = (ad, a, b, h, L, W, H, c) => kutK(ad, a, b, h, L, W, H, c), pen = (M, u, h, e, b) => { kut("mhAhsap", M, u, h, e + 0.18, b + 0.18, 0, 0.05, kar(R.ahsap, 0.9)); kut("mhCam", M, u, h + 0.09, e, b, 0.0, 0.058, B); kut("mhAhsap", M, u, h + 0.09 + b * 0.48, e, 0.06, 0, 0.075, R.ahsap); kut("mhAhsap", M, u, h + 0.09, 0.05, b, 0, 0.07, R.ahsap); };
    // Badanalı ev
    { const a0 = 8.4, a1 = 15.2, b0 = 0.9, b1 = 10, z = S.ham(...K(8.2, 3)) - g, y1 = z + 2.6, y2 = y1 + 2.75, F = [[[a0, b1], [a0, b0]], [[a0, b0], [a1, b0 + 1]], [[a1, b0 + 1], [a1, b1]]]; F.forEach(([p, q], i) => { const M = DZ(p, q), l = M.l / 2; levha("mhSiva", M, -l, l, z - 1.5, y1, -0.35, renk("#e4e3dd"), [0, 0, l / 2, 1]); levha("mhSiva", M, -l, l, y1, y2, 0, renk("#d3cfc4"), [0.2, 0, 0.2 + l / 2, 0.7]); kut("mhAhsap", M, 0, y1 - 0.1, 2 * l + 0.1, 0.14, -0.4, 0.06, kar(R.ahsap, 0.9)); if (i < 2) for (const u of i ? [-1.8, 1.4] : [-3, -0.6, 2.2, 3.55]) pen(M, u, y1 + 0.75, 0.78, 1.45); if (!i) { kut("mhKara", M, 2.9, z - 0.3, 1.0, 2.3, -0.4, -0.33); kut("mhBoya", M, 0.9, z + 1.0, 1.7, 0.6, -0.36, -0.32, renk("#d9d6cc")); } kirOrt(S, "vKmh", M, -l, l, y1, y2, 0.012, [], B, i * 0.4); });
      const e = 0.55, c = [[a0 - e, b0 - e], [a1 + e, b0 + 1 - e], [a1 + e, b1 + e], [a0 - e, b1 + e]], t = w((a0 + a1) / 2, (b0 + b1) / 2, y2 + 1.35); kt("mhAhsap", (a0 + a1) / 2, (b0 + b1) / 2 + 0.1, y2 - 0.02, a1 - a0 + 2 * e, b1 - b0 + 2 * e, 0.09, kar(R.ahsap, 0.7)); c.forEach((p, i) => { const q = c[(i + 1) % 4], E = egik(w(...p, y2 + 0.08), w(...q, y2 + 0.08), t); kiremit(Y("mhBoya"), E, E.L - 0.05, (h) => (E.l / 2) * Math.max(0.01, 1 - h / E.L), r, () => kar(sec([renk("#7c5240"), renk("#6f4a3b"), renk("#855b47")]), 0.85 + r() * 0.2), { k: cep ? 2 : 3, en: 0.24, boy: 0.45 }); }); }
    // Sundurmalı ev: üst katta direkli açık sofa, saçağı sarkık
    { const a0 = -4.6, a1 = 2.9, b0 = 7.6, b1 = 13.5, z = 0.2, k1 = 3.6, k2 = 6.2, F = [[[a0, b1], [a0, b0]], [[a0, b0], [a1, b0]], [[a1, b0], [a1, b1]]]; F.forEach(([p, q], i) => { const M = DZ(p, q), l = M.l / 2; levha("mhSiva", M, -l, l, z - 1, k1, 0, renk("#b3a896"), [0, 0, l / 2, 1.2]); if (i !== 1) levha("mhSiva", M, -l + (i ? 1.5 : 0), l - (i ? 0 : 1.5), k1, k2, 0, renk("#a08c74"), [0, 0.2, l / 2, 0.9]); kirOrt(S, "vKmh", M, -l, l, z, k2 - 0.1, 0.012, i === 1 ? [[-9, 9, k1, 9]] : [], B, i * 0.3); });
      const M = DZ([a0, b0 + 1.5], [a1, b0 + 1.5]); levha("mhSiva", M, -M.l / 2, M.l / 2, k1, k2, 0, renk("#7f9296"), [0, 0, 1.8, 0.7]); for (const u of [-2.6, 0.2, 2.5]) pen(M, u, k1 + 0.5, 0.8, 1.4); kut("mhKara", M, -1.2, k1, 0.9, 2.0, 0, 0.03); kt("mhAhsap", (a0 + a1) / 2, b0 + 0.75, k1 - 0.16, a1 - a0 + 0.3, 1.8, 0.16, R.ahsap); const n = 6; for (let i = 0; i <= n; i++) { const a = a0 + 0.08 + ((a1 - a0 - 0.16) * i) / n; kt("mhAhsap", a, b0 + 0.02, k1, 0.13, 0.13, k2 - k1, kar(R.ahsap, 1.1)); } for (let i = 0; i < 52; i++) kt("mhAhsap", a0 + 0.1 + (i * (a1 - a0 - 0.2)) / 51, b0, k1 + 0.08, 0.07, 0.025, 0.8, kar(R.ahsap, 1.1 + r() * 0.5)); kt("mhAhsap", (a0 + a1) / 2, b0, k1 + 0.9, a1 - a0, 0.07, 0.07, kar(R.ahsap, 1.2));
      const e = 0.7, c = [[a0 - e, b0 - e], [a1 + e, b0 - e], [a1 + e, b1 + e], [a0 - e, b1 + e]], t = w((a0 + a1) / 2, (b0 + b1) / 2, k2 + 1.3); kt("mhAhsap", (a0 + a1) / 2, (b0 + b1) / 2, k2, a1 - a0 + 2 * e, b1 - b0 + 2 * e, 0.12, kar(R.ahsap, 0.8)); c.forEach((p, i) => { const E = egik(w(...p, k2 + 0.12), w(...c[(i + 1) % 4], k2 + 0.12), t); kiremit(Y("mhBoya"), E, E.L - 0.05, (h) => (E.l / 2) * Math.max(0.01, 1 - h / E.L), r, () => kar(sec([renk("#7a5341"), renk("#6a483a"), renk("#8a6350")]), 0.8 + r() * 0.25), { k: cep ? 2 : 3, en: 0.24, boy: 0.45 }); }); kt("mhSiva", a1 - 0.6, b1 - 1.5, k2 + 0.6, 0.6, 0.6, 1.5, renk("#b0a595")); }
  }
}
