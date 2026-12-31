// İÇ KARAASLAN (SÂHİB ZİYÂEDDİN KARAASLAN) TÜRBESİ (Konya, 13. yy ilk yarısı): kazılı geçme desenli sekizgen gövde, tuğla köşe ayakları, sekiz kenarlı tuğla külah.
// Dayanak: Commons'taki dört fotoğraf (2008) ve yapıyı anlatan kaynak metin. Oranlar ön fotoğrafın kamerası geri çözülerek bulundu; ölçek göz yüksekliği kabulüne dayanır (kestirme).
// Kapı batıdadır (kaynak: turkiyenintarihieserleri.com). Yüzler k: 0 kapı, sonra 45'er derece. Alt kat toprak altındadır, gösterilmedi.
// Yerel eksen P(u, v): u kapıya bakana göre sağa (güney), v içeriye (doğu); h kapı önü zemininden metre.
import { icIsik } from "./bulut-k-isik.js";
import { renk } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { duzM, tasDuvar, profil, ot } from "./uc-kumbetler-orgu.js";
import { ikMalzeme, A, R, DP } from "./ic-karaaslan-doku.js";
import { ikIc, ikCanli } from "./ic-karaaslan-ic.js";
import { cevre30, YES } from "./cevre30.js";
import { renkAyar } from "./renk31.js";

const PI = Math.PI, kar = (c, k) => c.map((v) => v * k), AZ = (270 * PI) / 180, DR = PI / 4;
export const KP = { w: 0.45, y0: 0.0, y1: 1.77, z: -0.4 }, PN = { w: 0.245, y0: 3.98, y1: 4.81, s: 0.09, a0: 4.12, a1: 4.6 };
// Sivri kemer: iki yay tepede buluşur
export const sivri = (W, H, y, e = 1.22) => { const Q = W * e, T = Math.sqrt(Q * Q - (Q - W) ** 2); return (u) => y + (H / T) * Math.sqrt(Math.max(0, Q * Q - (Math.min(W, Math.abs(u)) + Q - W) ** 2)); };
export const yolN = (W, f, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const u = -W * Math.cos((PI * i) / n); return [u, f(u)]; });

export function icKaraaslan(S) {
  const kay = S.t?.kay || [0, 0], C = [-kay[0], -kay[1]], g = S.ham(...C), r = rasgele(1232), cep = !!S.cep, n = [Math.sin(AZ), Math.cos(AZ)], t = [-n[1], n[0]]; let kat = g;
  const P = (u, v) => [C[0] + t[0] * u - n[0] * v, C[1] + t[1] * u - n[1] * v], W = (u, v, h) => [...P(u, v), g + h], uv = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * t[0] + Y * t[1], -(X * n[0] + Y * n[1])]; }, Y = (ad) => S.b(ad), sec = (L, z = r) => L[(z() * L.length) | 0];
  const cok = (a) => Array.from({ length: 8 }, (_, i) => { const q = a / Math.cos(PI / 8), f = PI / 8 + i * DR; return [C[0] + q * Math.cos(f), C[1] + q * Math.sin(f)]; }), icte = (x, y, a) => { const [u, v] = uv(x, y); return Math.max(Math.abs(u), Math.abs(v), (Math.abs(u) + Math.abs(v)) * Math.SQRT1_2) < a; }, dk = (u0, u1, v0, v1) => [P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)];
  const o = {
    A, C, g, P, W, uv, T: P, icte, merkez: C, yari: 4, on: n, tepe: A.TEP, vakit: "ogle", insanOto: 0, duz: [12, 26], hedefKay: [0, 0], dolu: [cok(A.AP)], engeller: [], sil: (b) => Math.hypot(b.m[0] - C[0], b.m[1] - C[1]) < 6,
    alan: [["zemin", [[-14, 5], [-15.4, -5.5], [-24, -9], [-21, -21], [5, -24], [6.2, -8], [6.2, 10], [-12, 11]].map(([x, y]) => [C[0] + x, C[1] + y])]], agac: [["cinar", ...P(-9.5, 5.6), 0.5]],
    yayDar: [-14, 1], bakis: { u: [n[0] + t[0] * 0.3, n[1] + t[1] * 0.3], e: 0.02, d: 15.5 }, yuru: [...P(0.4, -9), ...P(0, -5)], icMerkez: P(0, 0), icMalzeme: () => ikMalzeme(S.cep), icCanli: (K, sahne) => { const n = K.children.length, at = (a, b, h) => { const q = W(a, b, h); return [q[0], q[2], -q[1]]; }, a = at(0, 0, 0), b = at(0, 1, -0.25); return icIsik(ikCanli(o, S, K, sahne), K, n, ikMalzeme(S.cep), { cam: ["icIkGun"], pen: [[at(0, -2.55, 1.35), b.map((v, i) => v - a[i]), 2.4]], orta: at(0, 0, 2), guc: 14, renk: "#eef1f6", noktaRenk: "#f2e8dc", spot: 0.3, nokta: 0.4, ortam: 0.5, taban: 0.04, ton: { icIkTas: [0.92, 0.9, 0.94], icIkDos: [0.82, 0.8, 0.82], icIkOrtu: [0.9, 0.9, 0.9] } }); }, get icKat() { return kat; }, set icKat(k) { kat = k; }
  };
  o.serbest = (x, y) => { const [u, v] = uv(x, y); kat = g + A.F0; if (Math.abs(u) < 0.3 && v < 0 && v > -A.AP - 0.25) return true; if (icte(x, y, A.AI - 0.28)) return !(Math.abs(u) < 0.78 && v > -0.95 && v < 1.5) && !(u < -1.35 && v < -0.7 && v > -2); kat = g; return icte(x, y, A.AP + 0.35) ? false : undefined; };
  o.ziyaret = () => [
    { yol: [W(6.5, -15.5, 1.7), W(5.2, -14.2, 1.65)], bak: W(0, 0, 6.1), ad: "İç Karaaslan Türbesi", yazi: "Selçuklu devlet adamı Necmeddin Karaarslan’ın türbesi. Kitabesinde tarih yoktur; yapı 13. yüzyılın ilk yarısına verilir. Sekizgen gövdenin üstünü tuğla bir külah örter." },
    { yol: [W(6.2, -6.2, 1.7), W(5.1, -4.9, 1.65)], bak: W(2.45, -2.45, 4.0), ad: "Kazılı geçmeler", yazi: "Yüzlerdeki kare ve uzun altıgenler taşa ince çizgilerle kazınmıştır. Üst katı küçük mazgal pencereler aydınlatır. Köşeleri ve saçak altını tuğla şeritler çerçeveler." },
    { yol: [W(1.6, -8.4, 1.75), W(0.3, -6.3, 1.65)], bak: W(0, -3.5, 1.9), ad: "Mermer kapı", yazi: "Kapı batı yüzündedir. Sivri kemerli nişin üstünde kitabe panosu bulunur. Alt kat bugün bütünüyle toprağın altında kalmıştır; bu yüzden kapı zemine yakın görünür." },
    { yol: [W(0, -5.2, 1.6), W(0, -4.1, 1.5), W(0, -3.1, 1.5), W(0.2, -2.35, 1.55), W(1.66, -1.5, 1.65)], bak: W(0, 0.25, 0.62), ad: "Huzurda", yazi: "Halkın velî bildiği Karaarslan, Alâeddin Keykubad zamanında başvezir olmuştu. Üst kattaki sanduka bir zamanlar çinilerle kaplıydı; çoğu dökülmüştür. Burada sessizce Fâtiha okunur." },
    { yol: [W(1.75, 1.0, 1.6), W(0.7, 2.3, 1.72)], bak: W(0, -1.6, 0.35), ad: "Kapıya doğru", yazi: "İçeride taş duvarların arasına tuğla parçalar örülmüştür. Kapının iki yanında devşirme mermer söveler durur. Üstte, on altı kenarlı kasnağa oturan kubbe vardır." }
  ];
  o.insan = () => [[...P(-2.1, -5.4), g, P(0, -3.5), "dua", "amca", 1], [...P(4.4, -5.6), g, P(1, -2), "bagli", "ceketli", 1]];
  o.yap = () => { for (let k = 0; k < 8; k++) yuz(k); kapi(); kulah(); cevre(); ikIc(S, o); }; // Çevre (30. tur): yalnız fotoğraflarda görülen parçalar
  renkAyar(o, { ikDesen: [0.845, 0.978, 1.178], ikTugla: [0.966, 1.082, 1.208] }); // 31. tur: fotoğraftan ölçülen renk
  return cevre30(S, o, (A) => {
    // Kümbetin iki yanındaki genç ağaçlar, toprak alanda dökük moloz rengi yaprak ve ot
    for (const [x, y, H, R] of [[1.0, 8.6, 4.6, 1.5], [2.6, -8.4, 5.0, 1.6], [5.4, -7.4, 4.4, 1.4]]) A.fidan([x, y], { H, R, n: 2400, b: 0.105, K: YES.simsir }); A.dokuk([-9, -1], 4, 260); for (const [x, y] of [[-3.8, 3.8], [-3.6, -5.6], [-7, 6.2], [-9.8, -7.4]]) A.kilic([x, y], { H: 0.2, n: 18 });
  });

  // Dikdörtgen boşluklu düz yüzey: ızgaraya bölünür, boşluktaki gözler atlanır
  function delikli(ad, M, u0, u1, h0, h1, bos, d, c, k = 4, ku = 0) { const U = [u0, u1], H = [h0, h1]; for (const [a, b, e, f] of bos) { U.push(a, b); H.push(e, f); } const ay = (L, p, q) => [...new Set(L)].filter((x) => x >= p && x <= q).sort((a, b) => a - b), X = ay(U, u0, u1), Z = ay(H, h0, h1); for (let i = 1; i < X.length; i++) for (let j = 1; j < Z.length; j++) { const a = X[i - 1], b = X[i], e = Z[j - 1], f = Z[j], mu = (a + b) / 2, mh = (e + f) / 2; if (b - a < 1e-4 || f - e < 1e-4 || bos.some((q) => mu > q[0] && mu < q[1] && mh > q[2] && mh < q[3])) continue; Y(ad).dort(M(a, e, d), M(b, e, d), M(b, f, d), M(a, f, d), [(a + ku) / k, e / k, (b + ku) / k, e / k, (b + ku) / k, f / k, (a + ku) / k, f / k], typeof c === "function" ? c(mu, mh) : c); } }
  function yan(ad, M, [a, b, e, f], z0, z1, c) { const q = [[a, e], [b, e], [b, f], [a, f]]; q.forEach((p, i) => { const s = q[(i + 1) % 4], l = Math.hypot(s[0] - p[0], s[1] - p[1]) / 4; Y(ad).dort(M(...p, z0), M(...s, z0), M(...s, z1), M(...p, z1), [0, 0, l, 0, l, 0.05, 0, 0.05], kar(c, i === 2 ? 0.62 : i === 0 ? 1.05 : 0.85)); }); }
  function kutu(ad, M, a, b, e, f, z0, z1, c) { yan(ad, M, [a, b, e, f], z0, z1, c); Y(ad).dort(M(a, e, z1), M(b, e, z1), M(b, f, z1), M(a, f, z1), [a / 4, e / 4, b / 4, e / 4, b / 4, f / 4, a / 4, f / 4], c); }

  function yuz(k) {
    const M = duzM(C, AZ + k * DR, A.AP, g), on = k === 0, K = A.PI, d = -A.CK, tr = cep ? 0.125 : 0.056, dip = 0.42, Hs = (a, b, s) => { const m = Math.max(1, Math.round((b - a) / s)); return Array.from({ length: m + 1 }, (_, i) => a + ((b - a) * i) / m); };
    // Köşe ayakları ve üst kuşak: tuğla; dipte taş bloklar
    const tr1 = (y, h) => { const e = sec(R.tug); return kar(r() < 0.035 ? R.kizil : e, (0.9 + r() * 0.17) * (h < 1.1 ? 0.88 : 1)); }; for (const s of [-1, 1]) { const U = () => (s < 0 ? [-A.KE, -K] : [K, A.KE]); tasDuvar(Y("ikTugla"), M, Hs(dip, A.BU, tr), U, { r, en: [0.17, 0.28], g: 0.009, gu: 0.007, dd: 0.02, derz: R.tugHarc, kal: () => (r() - 0.6) * 0.026, renk: (j, z, u, h) => tr1(z, h) }); tasDuvar(Y("ikTas"), M, [-0.6, 0.02, dip], U, { r, en: [0.3, 0.4], g: 0.005, derz: R.harc, renk: () => kar(sec(R.tas), 0.74 + r() * 0.15) }); Y("ikTugla").dort(M(s * K, -0.5, 0), M(s * K, -0.5, d - 0.01), M(s * K, A.BU, d - 0.01), M(s * K, A.BU, 0), [0, 0, 0.02, 0, 0.02, 1.5, 0, 1.5], kar(R.tug[1], 0.72)); }
    tasDuvar(Y("ikTugla"), M, Hs(A.BU, A.SH, tr), () => [-A.KE, A.KE], { r, en: [0.18, 0.3], g: 0.009, gu: 0.007, dd: 0.02, derz: R.tugHarc, renk: (j, z, u, h) => tr1(z, h) }); Y("ikTugla").dort(M(-K, A.BU, d - 0.01), M(K, A.BU, d - 0.01), M(K, A.BU, 0), M(-K, A.BU, 0), [0, 0, 0.6, 0, 0.6, 0.02, 0, 0.02], kar(R.tug[1], 0.5));
    // Panoyu üstten ve yanlardan çeviren ince tuğla silme (33. tur)
    profil(Y("ikTugla"), M, [[-K, on ? 3.2 : dip], [-K, A.BU], [K, A.BU], [K, on ? 3.2 : dip]], [[-0.005, d, 0.5], [0.0, -0.02, 0.8], [0.035, 0.022, 1.02], [0.085, 0.022, 0.98], [0.095, 0, 0.6]], R.tug[1]);
    // Kazılı desenli pano: kabaca 1,7 m'den yukarısı; altı düz bloklar
    const y0 = on ? 3.12 : 1.72 + (k % 3) * 0.12, w = PN.w, Q = [[-w, w, PN.y0, PN.y1]], is = [[-1.07, 5.2], [1.02, 5.2], [-1.05, 3.33], [1.03, 3.35], ...(on ? [] : [[-1.02, 1.95], [1.0, 2.0]])], bosluk = is.map(([a, h]) => { const e = a + (r() - 0.5) * 0.05, f = h + (r() - 0.5) * 0.08; return [e - 0.045, e + 0.045, f, f + 0.1]; });
    const golge = (u, h) => { const e = Math.min(1, Math.max(0, (h - 1.6) / 3)); return [0.93 + 0.1 * e, 0.91 + 0.11 * e, 0.88 + 0.13 * e]; }; delikli("ikDesen", M, -K, K, y0, A.BU, [...Q, ...bosluk], d, golge, DP * 4, k * 0.37);
    for (const b of bosluk) { yan("ikTas", M, b, d, d - 0.22, kar(R.tas[1], 0.6)); Y("ikKara").dort(M(b[0], b[2], d - 0.22), M(b[1], b[2], d - 0.22), M(b[1], b[3], d - 0.22), M(b[0], b[3], d - 0.22), [0, 0, 1, 0, 1, 1, 0, 1], [1, 1, 1]); }
    if (!on) { const ustk = (h) => h; void ustk; const H = [-0.6]; let h = 0; while (h < y0 - 0.2) { H.push(h); h += 0.19 + r() * 0.06; } H.push(y0); tasDuvar(Y("ikTas"), (u, z, e) => M(u, z, d + e), H, () => [-K, K], { r, en: [0.2, 0.42], g: 0.007, dd: 0.022, derz: R.harc, kal: () => (r() - 0.5) * 0.022, renk: (j, z, u, q) => kar(sec(R.tas), (0.88 + r() * 0.12) * (q < 0.6 ? 0.84 : 0.97) * (r() < 0.04 ? 1.18 : 1)) }); }
    // kapı yüzünde desenin altından yatay taş sıraları seçilir
    if (on) for (let h = y0 + 0.1; h < A.BU - 0.05; h += 0.115 + r() * 0.02) for (let u = -K; u < K - 0.05; ) { const e = Math.min(K, u + 0.15 + r() * 0.75); if (r() < 0.8 && !(h > PN.y0 - 0.02 && h < PN.y1 + 0.07 && e > -w - 0.07 && u < w + 0.07)) Y("ikTas").dort(M(u, h, d + 0.0015), M(e, h, d + 0.0015), M(e, h + 0.006, d + 0.0015), M(u, h + 0.006, d + 0.0015), [0, 0, 0.1, 0, 0.1, 0.01, 0, 0.01], kar(R.harc, 0.86)); u = e + 0.03; }
    // Pencerenin çevresindeki kazılmış büyük kemer izi
    { const f = sivri(1.02, 0.86, 4.55, 1.3), L = yolN(1.02, f, cep ? 14 : 30), c = kar(R.harc, 0.8); L.unshift([-1.02, 4.05]); L.push([1.02, 4.05]); for (let i = 1; i < L.length; i++) cubuk(S, "ikTas", M(...L[i - 1], d + 0.001), M(...L[i], d + 0.001), 0.008, c, 4); }
    // Mazgal pencere: çerçeve silmesi, içerlek taş levha, demir parmaklık
    { const z1 = d - 0.1, a = PN.s; for (const [x0, x1, h0, h1] of [[-w - 0.055, -w, PN.y0 - 0.0, PN.y1 + 0.05], [w, w + 0.055, PN.y0, PN.y1 + 0.05], [-w - 0.055, w + 0.055, PN.y1, PN.y1 + 0.055]]) kutu("ikTas", M, x0, x1, h0, h1, d, d + 0.012, kar(R.tas[2], 1.02)); yan("ikTas", M, Q[0], d, z1, R.tas[2]); delikli("ikMermer", M, -w, w, PN.y0, PN.y1, [[-a, a, PN.a0, PN.a1]], z1, R.pen); for (const s of [-1, 1]) kutu("ikMermer", M, s * 0.2 - 0.03, s * 0.2 + 0.03, PN.y0 + 0.02, PN.y1, z1, z1 + 0.025, kar(R.pen, 0.92)); yan("ikMermer", M, [-a, a, PN.a0, PN.a1], z1, z1 - 0.62, kar(R.pen, 0.7)); Y("ikKara").dort(M(-a, PN.a0, z1 - 0.3), M(a, PN.a0, z1 - 0.3), M(a, PN.a1, z1 - 0.3), M(-a, PN.a1, z1 - 0.3), [0, 0, 1, 0, 1, 1, 0, 1], [1, 1, 1]);
      for (const [x0, x1, h0, h1] of [[-a, -a + 0.018, PN.a0, PN.a1], [a - 0.018, a, PN.a0, PN.a1], [-a, a, PN.a0, PN.a0 + 0.018], [-a, a, PN.a1 - 0.018, PN.a1]]) kutu("ikDemir", M, x0, x1, h0, h1, z1 - 0.02, z1 + 0.012, R.demir); for (let i = 1; i < 6; i++) cubuk(S, "ikDemir", M(-a + (2 * a * i) / 6, PN.a0, z1), M(-a + (2 * a * i) / 6, PN.a1, z1), 0.006, R.demir, 4); }
  }

  /* ================= Batı kapısı: lekeli mermer çerçeve, sivri kemerli niş ================= */
  function kapi() {
    const M = duzM(C, AZ, A.AP, g), K = A.PI, leke = (u, h) => { const s = 0.5 + 0.5 * Math.sin(u * 9.3 + Math.sin(h * 1.3) * 1.4), a = 0.5 + 0.5 * Math.sin(u * 23 + h * 0.8); return Math.max(0, 0.34 * s + 0.2 * a - 0.12) * Math.min(1, Math.max(0, (3.05 - h) / 0.5)); }, ton = (c, u, h) => c.map((v, i) => v + (R.merK[i] - v) * leke(u, h)), ma = (j, z, u, h) => kar(ton(sec(R.mer), u, h), 0.94 + r() * 0.1), ops = { r, g: 0.0025, dd: 0.006, derz: kar(R.merK, 0.6), renk: ma };
    // Zemin levhası, dış çerçeve kolları, iç alan
    const nW = 0.65, sp = KP.y1, fI = sivri(nW, 0.47, sp), fD = sivri(0.79, 0.6, sp), im = (u, z, e = 0) => M(u, z, e);
    const ince = (u0, u1, H, z, dl) => tasDuvar(Y("ikMermer"), (u, h, e) => im(u, h, z + e), H, () => [u0, u1], { ...ops, en: [0.45, 0.8], delik: dl });
    for (const s of [-1, 1]) { const a = s < 0 ? -K : 0.86, b = s < 0 ? -0.86 : K; ince(a, b, [-0.4, 0.55, 1.12, 1.9, 2.66, 3.0], -0.015, []); Y("ikMermer").dort(M(s * 0.86, -0.3, -0.015), M(s * 0.86, -0.3, -0.055), M(s * 0.86, 3, -0.055), M(s * 0.86, 3, -0.015), [0, 0, 0.02, 0, 0.02, 0.7, 0, 0.7], kar(R.merK, 0.7)); }
    ince(-0.86, 0.86, [-0.4, 0.6, 1.13, 1.62, 2.12, 2.62, 3.0], -0.055, [{ u0: -nW, u1: nW, alt: -0.5, ust: fI }]);
    // yağmur ve pas izleri
    { const uv2 = (u, h) => [(u + K) / (2 * K), h / 3], iz = (u0, u1, h0, h1, z) => Y("ikLeke").dort(M(u0, h0[0], z), M(u1, h0[1], z), M(u1, h1, z), M(u0, h1, z), [...uv2(u0, h0[0]), ...uv2(u1, h0[1]), ...uv2(u1, h1), ...uv2(u0, h1)], [1, 1, 1]); for (const s of [-1, 1]) iz(s < 0 ? -K : 0.86, s < 0 ? -0.86 : K, [0, 0], 3, -0.009); for (let i = 0; i < 28; i++) { const a = -0.86 + (1.72 * i) / 28, b = a + 1.72 / 28, al = (u) => (Math.abs(u) > 0.785 ? sp : fD(u)); iz(a, b, [al(a), al(b)], 3, -0.049); } }
    // Üstte dışa taşan beyaz silme, iki ucu aşağı döner
    profil(Y("ikMermer"), M, [[-K + 0.0, 2.68], [-K + 0.0, 3.12], [K, 3.12], [K, 2.68]], [[0, -0.02], [0, 0.075], [-0.05, 0.075], [-0.075, 0.05], [-0.13, 0.02], [-0.13, -0.03]].map(([e, d]) => [e, d, 1]), R.beyaz[0]); for (const s of [-1, 1]) kutu("ikMermer", M, s > 0 ? K - 0.13 : -K, s > 0 ? K : -K + 0.13, 2.66, 2.69, -0.03, 0.05, kar(R.beyaz[1], 0.8));
    // Kitabe panosu: yazısı fotoğrafta seçilmediğinden yalnız silmeli çerçeve
    profil(Y("ikMermer"), M, [[-0.38, 2.39], [0.38, 2.39], [0.38, 2.63], [-0.38, 2.63]], [[0, -0.056], [0.0, -0.03], [0.016, -0.03], [0.02, -0.045], [0.034, -0.045], [0.04, -0.072]], kar(R.mer[2], 0.95), { kapali: true }); Y("ikMermer").dort(M(-0.34, 2.43, -0.05), M(0.34, 2.43, -0.05), M(0.34, 2.59, -0.05), M(-0.34, 2.59, -0.05), [0, 0, 0.18, 0, 0.18, 0.07, 0, 0.07], kar(R.mer[1], 0.88));
    // Kemer silmesi ve niş
    const LI = yolN(nW, fI, cep ? 16 : 32), LD = yolN(0.79, fD, cep ? 16 : 32), Z = [[0, -0.05, 0.75], [0, 0.03, 0.95], [0.35, 0.035, 1], [0.5, 0.01, 0.8], [0.62, 0.02, 1], [1, 0.0, 0.92], [1, -0.1, 0.6]]; for (let i = 1; i < LI.length; i++) { const q = (j, [f]) => [LD[j][0] + (LI[j][0] - LD[j][0]) * f, LD[j][1] + (LI[j][1] - LD[j][1]) * f], c = ton(R.mer[2], LI[i][0], LI[i][1]); for (let k = 1; k < Z.length; k++) { const a = Z[k - 1], b = Z[k]; Y("ikMermer").dort(M(...q(i - 1, a), a[1]), M(...q(i, a), a[1]), M(...q(i, b), b[1]), M(...q(i - 1, b), b[1]), [i / 20, k / 40, (i + 1) / 20, k / 40, (i + 1) / 20, (k + 1) / 40, i / 20, (k + 1) / 40], kar(c, b[2])); } Y("ikMermer").dort(M(...LI[i - 1], -0.05), M(...LI[i], -0.05), M(...LI[i], -0.36), M(...LI[i - 1], -0.36), [i / 20, 0, (i + 1) / 20, 0, (i + 1) / 20, 0.08, i / 20, 0.08], kar(ton(R.mer[1], LI[i][0], 1.5), 0.62)); Y("ikMermer").dort(M(LI[i - 1][0], sp - 0.01, -0.34), M(LI[i][0], sp - 0.01, -0.34), M(...LI[i], -0.34), M(...LI[i - 1], -0.34), [LI[i - 1][0] / 4, 0, LI[i][0] / 4, 0, LI[i][0] / 4, 0.12, LI[i - 1][0] / 4, 0.12], kar(ton(R.mer[0], LI[i][0], 1.4), 0.72)); }
    for (const s of [-1, 1]) {
      const a = s < 0 ? -nW : KP.w, b = s < 0 ? -KP.w : nW; kutu("ikMermer", M, a, b, -0.2, sp, -0.6, -0.32, kar(R.mer[2], 0.95)); Y("ikMermer").dort(M(s * nW, -0.3, -0.05), M(s * nW, -0.3, -0.34), M(s * nW, sp, -0.34), M(s * nW, sp, -0.05), [0, 0, 0.07, 0, 0.07, 0.3, 0, 0.3], kar(R.mer[1], 0.68));
      const col = (u, d, q) => { const c = M(u, 0, d); S.torna("ikMermer", c, [[q * 1.35, g - 0.1], [q * 1.35, g + 0.07], [q, g + 0.12], [q, g + sp - 0.25], [q * 1.25, g + sp - 0.2]], cep ? 8 : 16, kar(R.mer[2], 0.92)); }; col(s * 0.685, -0.02, 0.05); col(s * 0.77, -0.02, 0.045);
      kutu("ikMermer", M, s < 0 ? -0.83 : 0.6, s < 0 ? -0.6 : 0.83, sp - 0.2, sp, -0.3, 0.06, R.beyaz[0]);
    }
    kutu("ikMermer", M, -KP.w, KP.w, sp - 0.03, sp, -0.6, -0.33, kar(R.mer[1], 0.7)); kutu("ikMermer", M, -nW, nW, -0.2, KP.y0, -0.9, 0.02, R.mer[0]); kutu("ikMermer", M, 0.42, 1.12, -0.1, 0.045, -0.02, 0.3, R.beyaz[1]); kutu("ikMermer", M, -0.78, -0.3, -0.1, 0.035, 0, 0.26, kar(R.mer[0], 0.85));
    // Demir kapı: altı sac, üstü tel örgü; içeriye doğru açık durur
    { const w = KP.w, y0 = KP.y0 + 0.02, y1 = sp - 0.04, h = KP.w * 2 - 0.02, f = 1.35, D = (x, z, e) => M(-w + 0.01 + x * Math.cos(f) + e * Math.sin(f), z, -0.62 - x * Math.sin(f) + e * Math.cos(f)); for (const [a, b, e, q] of [[0, 0.035, y0, y1], [h - 0.035, h, y0, y1], [0, h, y0, y0 + 0.035], [0, h, y1 - 0.035, y1], [0, h, 0.66, 0.7]]) kutu("ikDemir", D, a, b, e, q, -0.016, 0.016, kar(R.demir, 0.8)); for (const e of [-0.004, 0.004]) Y("ikDemir").dort(D(0, y0, e), D(h, y0, e), D(h, 0.68, e), D(0, 0.68, e), [0, 0, 1, 0, 1, 1, 0, 1], R.demir); Y("ikTel").dort(D(0, 0.68, 0), D(h, 0.68, 0), D(h, y1, 0), D(0, y1, 0), [0, 0, 4, 0, 4, 3, 0, 3].map((v) => v), [1, 1, 1]); }
  }

  /* ================= Külah: sekiz düz yüz, sıra sıra tuğla ================= */
  function kulah() {
    const E = A.AP + 0.05, H = A.TEP - A.SH - 0.09, L = Math.hypot(H, E), z0 = A.SH + 0.09, nh = E / L, nr = H / L, q = cep ? 0.15 : 0.085, m = Math.round(L / q);
    for (let k = 0; k < 8; k++) { const az = AZ + k * DR, N = [Math.sin(az), Math.cos(az)], M = (u, s, d = 0) => { const a = E * (1 - s / L) + d * nr; return [C[0] + N[0] * a - N[1] * u, C[1] + N[1] * a + N[0] * u, g + z0 + (H * s) / L + d * nh]; }, ge = (s) => Math.max(0.004, E * (1 - s / L) * Math.tan(PI / 8)); const j0 = Array.from({ length: m + 1 }, (_, i) => (L * i) / m); j0[m] = L - 0.02; tasDuvar(Y("ikTugla"), M, j0, (s) => [-ge(s), ge(s)], { r, en: cep ? [0.4, 0.6] : [0.22, 0.32], g: 0.007, gu: 0.005, dd: 0.01, derz: R.kulHarc, kal: () => (r() - 0.5) * 0.008, renk: (j, z, u, s) => kar(sec(R.kul), (0.86 + r() * 0.22) * (0.95 + 0.06 * Math.sin(u * 2 + s + k))) });
      const F = duzM(C, az, A.AP, g), kt = (E0) => E0 * Math.tan(PI / 8); for (const [h0, h1, d] of [[A.SH - 0.005, A.SH + 0.045, 0.05], [A.SH + 0.045, A.SH + 0.095, 0.075]]) { const e = kt(A.AP + d), T = Math.round((2 * e) / 0.25); for (let i = 0; i < T; i++) { const a = -e + (2 * e * i) / T, b = -e + (2 * e * (i + 1)) / T - 0.006, c = kar(sec(R.kul), 0.8 + r() * 0.24); Y("ikTugla").dort(F(a, h0, d), F(b, h0, d), F(b, h1, d), F(a, h1, d), [a / 4, 0, b / 4, 0, b / 4, 0.02, a / 4, 0.02], c); } const e0 = kt(A.AP); Y("ikTugla").dort(F(-e0, h0, -0.02), F(e0, h0, -0.02), F(e, h0, d), F(-e, h0, d), [0, 0, 0.7, 0, 0.7, 0.02, 0, 0.02], kar(R.tug[1], 0.5)); Y("ikTugla").dort(F(-e, h1, d), F(e, h1, d), F(e0, h1 + 0.01, -0.03), F(-e0, h1 + 0.01, -0.03), [0, 0, 0.7, 0, 0.7, 0.02, 0, 0.02], kar(R.kul[1], 0.9)); } }
    S.torna("ikTugla", C, [[0.05, g + A.TEP - 0.09], [0.045, g + A.TEP - 0.02], [0.004, g + A.TEP + 0.02]], 8, R.kul[1]);
  }
  function cevre() { // kumlu toprak, seyrek ot, taş kırıkları
    { const N = 40, L2 = 11, z = (x, y) => { const p = [C[0] + x, C[1] + y]; return [...p, S.h(...p) + 0.022]; }; for (let i = 0; i < N; i++) { const f0 = (i / N) * 2 * PI, f1 = ((i + 1) / N) * 2 * PI, e = (f) => 7.6 + 0.9 * Math.sin(f * 3 + 1) + 0.5 * Math.sin(f * 7); for (let j = 0; j < L2; j++) { const q = (f, k) => { const m = 2.9 + (e(f) - 2.9) * (k / L2); return z(Math.cos(f) * m, Math.sin(f) * m); }, a = q(f0, j), b = q(f1, j), c = q(f1, j + 1), d = q(f0, j + 1); Y("ikKum").dort(a, d, c, b, [a, d, c, b].flatMap((v) => [(v[0] - C[0]) / 3, (v[1] - C[1]) / 3]), kar([1, 1, 1], 0.94 + 0.06 * Math.sin(i * 1.3 + j))); } } }
    const L = [renk("#7d8a4a"), renk("#8f9656"), renk("#6b7a3f")]; for (let i = 0; i < (cep ? 14 : 46); i++) { const a = r() * 6.28, q = 4 + r() * 6, p = P(Math.sin(a) * q, Math.cos(a) * q); if (Math.abs(uv(...p)[0]) < 1.4 && uv(...p)[1] < 0) continue; ot(Y("ikOt"), [...p, S.h(...p)], 0.14 + r() * 0.22, r, L, 6); }
    for (let i = 0; i < (cep ? 12 : 44); i++) { const a = r() * 6.28, q = 3.75 + r() ** 2 * 4, p = P(Math.sin(a) * q, Math.cos(a) * q), b = 0.05 + r() * 0.12, e = r() * 3; if (Math.abs(uv(...p)[0]) < 0.9 && uv(...p)[1] < 0) continue; S.kutu("ikTas", p, [Math.cos(e), Math.sin(e)], S.h(...p) - 0.03, b * 1.6, b, b * 0.7, kar(sec(R.tas), 0.95)); }
  }
}
