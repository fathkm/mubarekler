// I. İZZEDDİN KEYKÂVUS TÜRBESİ (Sivas, Şifaiye Medresesi'nin güney eyvanı; 617/1220): mozaik çinili tuğla cephe, sandukalar, taş mihrap, on kenarlı tuğla kasnak ve medrese avlusu.
// Dayanak: Wikimedia Commons fotoğrafları (Dosseman, R Prazeres: CC BY-SA 4.0; H. Cömertel, H. Öcal: CC BY 3.0); yer, yön, avlu ve kasnağın yeri OpenStreetMap. Dış duvarları, taçkapıyı ve çatıyı simge-sifaiye.js çizer.
// Ölçüler fotoğraf oranından tahmindir: cephe 6,6 m, oda 6,9 x 7,2 m, külah ucu 20,4 m. Sandukaların yeri ve sayısı içerideki fotoğraflardan yaklaşık kuruldu; hangisinin kime ait olduğu işaretlenmedi.
// Eksenler: X kuzeye, Y batıya (şehir simgesiyle aynı); başlangıç medresenin ortası, yükseklik avlu döşemesinden.
import * as THREE from "three";
import { rasgele } from "./dokular.js";
import { B } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { yuz, sekilN, dortN, yum } from "./bursa-ortak.js";
import { izMalzeme } from "./izzeddin-sifaiye-doku.js";

const PI = Math.PI, YER = [37.0149111, 39.7483663], YON = (91.1 * PI) / 180, kar = (c, k) => c.map((v) => v * k);
const AX0 = -15.2, AX1 = 10.5, AY0 = -16.8, AY1 = 15.4, H = 8, TB = [-23.8, -0.5], XF = -19.3, XI = -20.2, XK = -27.1, YD = -4.1, YB = 3.1, HW = 3.3, UZ = 5.4, YUK = 2.8, r10 = 4.55, HK = 8.9, HS = 13.6, UC = 20.4;
const ACIK = [1.06, 1.05, 1.04], TASR = [0.98, 0.96, 0.92], TUG = [1, 0.96, 0.92], KIR = [1.12, 0.93, 0.86], DOS = [0.98, 0.95, 0.92];

export function izzeddinSifaiye(S) {
  const [lon, lat] = S.t.konum, c0 = Math.cos(YON), s0 = Math.sin(YON), O = [(YER[0] - lon) * 111320 * Math.cos((lat * PI) / 180), (YER[1] - lat) * 110950], P = (X, Y) => [O[0] + X * c0 - Y * s0, O[1] + X * s0 + Y * c0], XY = (x, y) => { const a = x - O[0], b = y - O[1]; return [a * c0 + b * s0, -a * s0 + b * c0]; };
  const g = S.ham(...O) + 0.12, W = (X, Y, h) => [...P(X, Y), g + h], C = P(...TB), rs = rasgele(1220), cep = !!S.cep;
  // Güney eyvanı ile iki yanındaki revak gözleri: [orta (eyvan ekseninden), en, üzengi, kemer yüksekliği, derinlik]
  const GOZ = [[0.2, 7, 3.75, 3.35, 4.1], ...[-1, 1].flatMap((e) => [[e * 6.85, 4, 3.3, 2.1, 3.4], [e * 11, 2.5, 2.6, 1.5, 3.2], [e * 13.8, 1.25, 2.3, 0.9, 2.4]])];
  const SAN = [[-25.75, 1.95, 2.5, 1, 0.86, "s"], [-25.6, -1.75, 2.5, 1, 0.8, "e"], [-24.3, 0.35, 2.55, 1.05, 0.92, "s"], [-24.25, -3, 1.55, 0.7, 0.62, "t"], [-22.85, 1.75, 2.5, 1.05, 0.84, "y"], [-23, -2.35, 2, 0.8, 0.68, "t"], [-21.55, -2.8, 1.5, 0.62, 0.5, "k"], [-21.4, 1.9, 1.9, 0.68, 0.5, "k"]]; // [X, Y, boy (doğu-batı), en, yükseklik, tür]
  const serbest = (x, y) => {
    const [X, Y] = XY(x, y); if (X > AX0 && X < AX1 && Y > AY0 && Y < AY1) return X > AX1 - 0.4 || Math.abs(Y - (AY0 + AY1) / 2) > 15.7 ? false : !(X > -6.7 && X < 2.7 && Y > -3.4 && Y < 5.4);
    if (Y >= AY1 && Y < 30 && Math.abs(X) < 0.6) return Y < AY1 + 1; if (X <= AX0 && X > XF + 0.45) return Math.abs(Y - TB[1]) < 2.8; if (X <= XF + 0.45 && X > XI - 0.35) return Math.abs(Y - TB[1]) < 0.24;
    if (X <= XI - 0.35 && X > XK + 0.4 && Y > YD + 0.4 && Y < YB - 0.4) return !SAN.some(([a, b, l, w]) => Math.abs(X - a) < w / 2 + 0.25 && Math.abs(Y - b) < l / 2 + 0.25);
    return Math.abs(X) < 29.5 && Math.abs(Y) < 34 ? false : undefined;
  };
  const o = {
    merkez: C, yari: 9, on: [Math.cos(YON), Math.sin(YON)], serbest, icKat: g, tepe: UC, duz: [2, 4], icMerkez: P(-23.6, -0.5), dolu: [], P, T: P, g, XY, vakit: "ogle", sil: (b) => { const [X, Y] = XY(...b.m); return Math.abs(X) < 29 && Math.abs(Y) < 33; },
    yer: (x, y, b) => { const [X, Y] = XY(x, y), d = Math.max(Math.abs(X) - 27, Math.abs(Y) - 30.5, 0); return b + (g - 0.1 - b) * (1 - yum(0, 7, d)); },
    alan: [], agac: [], bakis: { u: [Math.cos(YON - 0.22), Math.sin(YON - 0.22)], e: 0.2, d: 25 }, yuru: [...P(6, 8), ...P(-12.5, 0)], engeller: [], icMalzeme: izMalzeme, icCanli: (K, sahne) => canli(o, K, sahne)
  };
  o.ziyaret = () => [
    { yol: [W(8.8, 12, 5.4), W(7.6, 9.5, 2.6)], bak: W(-17, -1.5, 5.6), ad: "Şifaiye Medresesi", yazi: "Burası 1217'de darüşşifa, yani hastane olarak yapıldı. Yaptıran Selçuklu sultanı I. İzzeddin Keykâvus, avlunun güney eyvanında yatar." },
    { yol: [W(-3, 7.6, 1.9), W(-9.5, 2.4, 1.8)], bak: W(-19, -0.4, 4), ad: "Güney eyvanı", yazi: "Büyük kemerin ardında türbenin çinili cephesi durur. Yukarıda, çatının üstünde on kenarlı tuğla kasnak ve sivri külah yükselir." },
    { yol: [W(-13, 0.9, 1.75), W(-15.1, 0.2, 2.2)], bak: W(-19.3, -0.5, 3.3), ad: "Çini ve tuğla", yazi: "Cephe firuze, lacivert ve beyaz mozaik çiniyle tuğladan örülüdür. Kûfî yazılı panoları harf harf okuyamadığımız için aynı düzende bezeme çizdik." },
    { yol: [W(-16, -1.7, 1.75), W(-16.6, -2.6, 1.8)], bak: W(-19.4, -2.7, 2.7), ad: "Yıldızlı pencere", yazi: "Her pencerenin üstünde yıldızlardan örülmüş bir alınlık vardır. En üstte lacivert üzerine beyaz yazı kuşağı cepheyi boydan boya geçer." },
    { yol: [W(-17.6, -0.5, 1.7), W(-20.6, -0.5, 1.62)], bak: W(-25, -0.3, 1.2), ad: "Huzura giriş", yazi: "Sultan 1220 yılının ocak ayında vefat etti ve buraya defnedildi. Odada onun yanında başka sandukalar da vardır." },
    { yol: [W(-21.7, -0.5, 1.7), W(-23.2, -0.75, 1.75)], bak: W(-25.4, -1.6, 0.8), ad: "Çinili sandukalar", yazi: "Bazı sandukalar siyah beyaz geçmeli mozaik çiniyle, bazıları firuze altıgen çinilerle kaplıdır. Hangisinin kime ait olduğunu burada işaretlemedik." },
    { yol: [W(-22.4, -0.6, 1.9), W(-22.2, -0.5, 2.1)], bak: W(-27, -0.5, 3.4), ad: "Taş mihrap", yazi: "Güney duvarında yıldız oymalı, ince kırmızı çerçeveli taş bir mihrap vardır. İki yanındaki alçak pencerelerden ışık girer." },
    { yol: [W(-22, -0.5, 1.7), W(-22.1, -0.45, 1.6)], bak: W(-24.2, -0.5, 11), ad: "Tuğla kubbe", yazi: "Kare odadan yuvarlak kubbeye tuğla üçgenlerle geçilir. Kubbe dışarıdan görünmez, külahın altında kalır. Burada sessizce Fâtiha okunur." }
  ];
  o.insan = () => [[...P(-16.8, 1.1), g, P(-19, 0), "dua", "amca"], [...P(-5.5, 9), g, P(-12, 2), "bagli", "hanim"], [...P(5.6, -8), g, P(-4, -4), "bagli", "genc"]];
  o.yap = () => { avlu(); eyvan(); cephe(); kasnak(); ic(); for (const [X, Y] of [[-13.6, 5.2], [-13.6, -6.2], [9, 4], [9, -6]]) S.lambaNok.push(W(X, Y, 3.4)); };

  /* ---------- Araçlar ---------- */
  const F = (X0, Y0, X1, Y1) => yuz(S, P(X0, Y0), P(X1, Y1), g), Y = (ad) => S.b(ad), kpr = (w, y, x = 0, H1 = 2, n = cep ? 16 : 28) => Array.from({ length: n + 1 }, (_, i) => { const f = PI * (1 - i / n), c = Math.cos(f); return [x + (w / 2) * c, y + H1 * (0.84 * Math.sin(f) + 0.16 * (1 - Math.abs(c)))]; }), goz = (x, w, uz, yk, y0 = 0) => [[x - w / 2, y0], ...kpr(w, uz, x, yk), [x + w / 2, y0]];
  // Delik kenarının içi: z0'dan z1'e
  const yanak = (f, ad, p, z0, z1, r, k = 0.25) => { let u = 0; for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 1e-3) continue; Y(ad).dort(f.V(...a, z0), f.V(...b, z0), f.V(...b, z1), f.V(...a, z1), [0, u * k, 0, (u + L) * k, (z0 - z1) * k, (u + L) * k, (z0 - z1) * k, u * k], r); u += L; } };
  const band = (f, ad, x0, x1, y0, y1, z, dik, oran = 2, r = B, v0 = 0, v1 = 1) => { const en = dik ? x1 - x0 : y1 - y0, L = (dik ? y1 - y0 : x1 - x0) / (en * oran); Y(ad).dort(f.V(x0, y0, z), f.V(x1, y0, z), f.V(x1, y1, z), f.V(x0, y1, z), dik ? [0, v1, 0, v0, L, v0, L, v1] : [0, v0, L, v0, L, v1, 0, v1], r); };
  // Kemeri saran düz halka: içi p, dışı en kadar geniş
  const halka = (f, ad, p, en, z, r, cik = 0.05, k = [0, 0.25]) => { const m = [(p[0][0] + p.at(-1)[0]) / 2, p[0][1]], d = p.map(([x, y], i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; return Math.abs(x - m[0]) < 1e-6 ? [x, y + en * 1.12] : [x + n[0] * en, y + n[1] * en]; }); let u = 0; for (let i = 1; i < p.length; i++) { const L = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]), q = k[1]; Y(ad).dort(f.V(...p[i - 1], z), f.V(...p[i], z), f.V(...d[i], z), f.V(...d[i - 1], z), [u * q, k[0], (u + L) * q, k[0], (u + L) * q, k[2] ?? en * q, u * q, k[2] ?? en * q], r); if (cik) Y(ad).dort(f.V(...d[i - 1], z), f.V(...d[i], z), f.V(...d[i], z - cik), f.V(...d[i - 1], z - cik), [0, 0, 0.2, 0, 0.2, 0.02, 0, 0.02], kar(r, 0.8)); u += L; } };
  const atlas = (f, sh, z, [u0, v0, u1, v1], r = B, ad = "izPano") => { const q = new THREE.ShapeGeometry(sekilN(sh), 14); q.computeBoundingBox(); const { min, max } = q.boundingBox, U = q.attributes.uv, K = q.attributes.position; for (let i = 0; i < K.count; i++) U.setXY(i, u0 + ((K.getX(i) - min.x) / (max.x - min.x)) * (u1 - u0), v0 + ((K.getY(i) - min.y) / (max.y - min.y)) * (v1 - v0)); Y(ad).geo(q, f.mat(0, 0, z), r, 1); }, at = (x, y, w, h) => [x / 1024, 1 - (y + h) / 1024, (x + w) / 1024, 1 - y / 1024];

  /* ---------- Avlu: döşeme, sığ havuz, dört yüz ---------- */
  function avlu() {
    Y("izTas").duz([P(AX0 - 4.2, AY0 - 9), P(AX1 + 3.5, AY0 - 9), P(AX1 + 3.5, AY1 + 5), P(AX0 - 4.2, AY1 + 5)], [[P(-6.4, -3.1), P(2.4, -3.1), P(2.4, 5.1), P(-6.4, 5.1)]], g, DOS, 4);
    { const k = [[-6.4, -3.1], [2.4, -3.1], [2.4, 5.1], [-6.4, 5.1]], ic = [[-6.05, -2.75], [2.05, -2.75], [2.05, 4.75], [-6.05, 4.75]], uv = (l, h) => [0, 0, l / 4, 0, l / 4, h, 0, h]; Y("izTas").duz(ic.map((q) => P(...q)), null, g - 0.22, kar(DOS, 0.8), 2); k.forEach((a, i) => { const j = (i + 1) % 4, b = k[j], l = Math.hypot(b[0] - a[0], b[1] - a[1]); Y("izTas").dort(W(...a, 0), W(...b, 0), W(...b, 0.42), W(...a, 0.42), uv(l, 0.105), ACIK); Y("izTas").dort(W(...a, 0.42), W(...b, 0.42), W(...ic[j], 0.42), W(...ic[i], 0.42), uv(l, 0.09), kar(ACIK, 1.05)); Y("izTas").dort(W(...ic[j], -0.22), W(...ic[i], -0.22), W(...ic[i], 0.42), W(...ic[j], 0.42), uv(l, 0.16), kar(ACIK, 0.92)); }); }
    // Revak gözü: kemer, yanak, dipte tuğla duvar ve tonoz
    const gozCiz = (f, [x, w, uz, yk, d], ad = "izTugla", kn = 1) => { const p = goz(x, w, uz, yk); yanak(f, "izTas", p, 0, -kn, TASR); halka(f, "izTas", p, Math.min(0.5, 0.2 + w * 0.045), 0.05, ACIK); if (!d) return; const z = -d; f.yuzey(ad, sekilN(dortN(x - w / 2 - 0.3, x + w / 2 + 0.3, 0, uz + yk + 0.5)), z, ad === "izTas" ? 0.25 : 0.5, ad === "izTas" ? kar(TASR, 0.92) : TUG); const q = goz(x, w + 0.5, uz, yk + 0.25); yanak(f, ad, q, -kn, z, ad === "izTas" ? kar(TASR, 0.92) : TUG, ad === "izTas" ? 0.25 : 0.5); f.yuzey("izTas", sekilN(dortN(x - w / 2 - 0.3, x + w / 2 + 0.3, 0, uz + yk + 0.5), [p.slice().reverse()]), -kn, 0.25, kar(TASR, 0.8)); };
    const pencere = (f, x, y, w, h) => { f.dik("izGolge", x - w / 2, x + w / 2, y, y + h, -0.4); yanak(f, "izTas", [[x - w / 2, y], [x - w / 2, y + h], [x + w / 2, y + h], [x + w / 2, y], [x - w / 2, y]], 0, -0.4, kar(TASR, 0.8)); return dortN(x - w / 2, x + w / 2, y, y + h).reverse(); };
    const ust = (f) => { f.kutu("izTas", 0, H - 0.02, -0.12, f.l + 0.1, 0.26, 0.5, ACIK); };
    for (const s of [0, 1]) { // güney (türbe tarafı) ve kuzey yüzü
      const f = s ? F(AX1, AY1, AX1, AY0) : F(AX0, AY0, AX0, AY1), G = GOZ.map(([x, ...q]) => [s ? -x : x, ...q]), dl = [], ds = [-9.3, -4.75, 4.75, 9.3].map((x) => pencere(f, x + (s ? -0.1 : 0.1), 6.35, 0.42, 0.75)), kc = [-8.8, 5.2].map((x) => pencere(f, x, 5.55, 0.3, 0.3)); for (const q of G) dl.push(goz(q[0], q[1], q[2], q[3]).reverse()); f.yuzey("izTas", sekilN(dortN(-f.l / 2, f.l / 2, 0, H), [...dl, ...ds, ...kc]), 0, 0.25, TASR);
      G.forEach((q, i) => gozCiz(f, !s && !i ? [q[0], q[1], q[2], q[3], 0] : i ? q : [...q.slice(0, 4), 5.6], "izTugla", 1.05)); ust(f); for (const x of [-9.2, -4.65, 4.85, 9.4]) f.kutu("izTas", x, 6.12, 0.18, 0.5, 0.2, 0.45, ACIK);
      for (const e of [-1, 1]) { const x = G[0][0] + e * 6.65; f.dik("izGolge", x - 0.55, x + 0.55, 0, 2.05, -3.36); f.kutu("izTas", x, 2.05, -3.33, 1.5, 0.22, 0.12, ACIK); f.dik("izGolge", x - 0.2, x + 0.2, 3, 3.5, -3.36); }
    }
    { // batı yüzü: ortada giriş geçidi, üstünde nişli pencere, iki yanda geniş kemer
      const f = F(AX0, AY1, AX1, AY1), x0 = 2.35, K = [[-5.7, 4.9, 3.3, 2.5, 3.2], [8.05, 4.4, 3.3, 2.4, 3.2]], p = goz(x0, 1.9, 2.1, 0.95), w = pencere(f, x0, 4.35, 0.65, 0.95); f.yuzey("izTas", sekilN(dortN(-f.l / 2, f.l / 2, 0, H), [p.slice().reverse(), w, ...K.map((q) => goz(...q.slice(0, 4)).reverse())]), 0, 0.25, TASR); for (const q of K) gozCiz(f, q, "izTas", 1); yanak(f, "izTas", p, 0, -4.6, kar(TASR, 0.8)); halka(f, "izTas", p, 0.24, 0.05, ACIK); f.dik("izAhsap", x0 - 0.95, x0 + 0.95, 0, 3.05, -4.5); f.kutu("izGolge", x0, 0, -4.48, 0.03, 3, 0.02);
      { const n = goz(x0, 1.05, 5.3, 0.6, 4.2); halka(f, "izTas", n, 0.12, 0.06, ACIK); } ust(f); for (const x of [-1.9, 4.9]) f.kutu("izTas", x, 5.4, 0.18, 0.25, 0.22, 0.4, ACIK);
    }
    { // doğu yüzü: yükseltilmiş alınlıklı ana eyvan
      const f = F(AX1, AY0, AX0, AY0), M = [0, 8.6, 4, 3.9, 8.4], w = [-8.9, 8.9].map((x) => [x, pencere(f, x, 4.1, 0.45, 0.8)]), k = [-8.9, 8.9].map((x) => goz(x, 1.15, 2, 0.6)); f.yuzey("izTas", sekilN([[-f.l / 2, 0], [f.l / 2, 0], [f.l / 2, H], [6.35, H], [6.35, 10.05], [-6.35, 10.05], [-6.35, H], [-f.l / 2, H]], [goz(...M.slice(0, 4)).reverse(), ...w.map((q) => q[1]), ...k.map((q) => q.slice().reverse())]), 0, 0.25, TASR); gozCiz(f, M, "izTas", 0.9); for (const q of k) { yanak(f, "izTas", q, 0, -0.8, kar(TASR, 0.8)); f.yuzey("izGolge", sekilN(q), -0.7, 0.25); halka(f, "izTas", q, 0.2, 0.04, ACIK); }
      for (const [x] of w) halka(f, "izTas", goz(x, 0.75, 4.9, 0.55, 4), 0.1, 0.05, ACIK); for (const e of [-1, 1]) { f.kutu("izTas", e * 9.6, H - 0.02, -0.12, 6.5, 0.26, 0.5, ACIK); Y("izTas").dort(f.V(e * 6.35, H, 0), f.V(e * 6.35, H, -0.55), f.V(e * 6.35, 10.05, -0.55), f.V(e * 6.35, 10.05, 0), [0, 0, 0.14, 0, 0.14, 0.5, 0, 0.5], kar(TASR, 0.9)); f.kutu("izTas", e * 5.75, 0, 0.04, 0.32, 9.5, 0.12, ACIK); } f.kutu("izTas", 0, 9.4, 0.04, 11.8, 0.3, 0.12, ACIK); f.kutu("izTas", 0, 9.95, -0.25, 12.9, 0.24, 0.8, ACIK);
    }
  }

  /* ---------- Türbe eyvanı: tuğla sivri tonoz, yan duvarlarda taş kemerler ---------- */
  function eyvan() {
    const f = F(XF, TB[1] - HW, XF, TB[1] + HW), d = AX0 - XF, p = kpr(2 * HW, UZ, 0, YUK, cep ? 20 : 34); yanak(f, "izTugla", p, 0.02, d - 1, [1.05, 0.98, 0.9], 0.5);
    for (const e of [-1, 1]) { const yv = TB[1] + e * HW, q = e > 0 ? F(AX0 - 1, yv, XF, yv) : F(XF, yv, AX0 - 1, yv), k = goz(0, 1.9, 2.3, 1.35); q.yuzey("izTas", sekilN(dortN(-q.l / 2, q.l / 2, 0, UZ + 0.02), [k.slice().reverse()]), 0, 0.25, TASR); yanak(q, "izTas", k, 0, -0.7, kar(TASR, 0.9)); halka(q, "izTas", k, 0.3, 0.03, ACIK); q.yuzey("izTugla", sekilN(k), -0.7, 0.5, TUG); }
    // ön kemer ile dar tonoz arasındaki omuz
    { const q = F(AX0 - 1, TB[1] - 4.2, AX0 - 1, TB[1] + 4.2), k = goz(0, 7, 3.75, 3.35).map(([x, y]) => [Math.max(-HW, Math.min(HW, x)), y]); q.yuzey("izTas", sekilN(dortN(-4.2, 4.2, 0, 8.6), [k.reverse()]), 0, 0.25, kar(TASR, 0.9)); }
    halka(f, "izTas", p, -0.3, 0.12, [1.02, 0.97, 0.97], 0.1);
  }

  /* ---------- Çinili cephe ---------- */
  function cephe() {
    const f = F(XF, TB[1] - HW, XF, TB[1] + HW), T = (x, y, z, L, h, k, r = KIR) => f.kutu("izTugla", x, y, z, L, h, k, r), KP = 0.42, k0 = 0.62; // k0: taş kaide üstü
    // Beyaz taş kaide, eşik ve basamak
    for (const e of [-1, 1]) { f.kutu("izTas", e * ((HW + KP) / 2), 0, -0.36, HW - KP, k0, 1, ACIK); f.kutu("izTas", e * ((HW + KP) / 2), k0 - 0.07, 0.15, HW - KP, 0.08, 0.1, ACIK); } f.kutu("izTas", 0, 0, -0.25, 2 * KP + 0.02, 0.14, 1.3, kar(ACIK, 0.85)); f.kutu("izTas", 0, 0, 0.45, 1.3, 0.09, 0.4, kar(ACIK, 0.9));
    // Dış çerçeve kuşakları
    for (const e of [-1, 1]) { band(f, "izMeander", e < 0 ? -HW : 2.98, e < 0 ? -2.98 : HW, k0, 5.62, 0, 1); band(f, "izMeander", e < 0 ? -1.62 : 1.34, e < 0 ? -1.34 : 1.62, k0, 5.3, 0, 1); } band(f, "izMeander", -2.98, 2.98, 5.32, 5.62, 0, 0);
    for (const x of [-2.96, -1.64, -1.31, 1.31, 1.64, 2.96]) T(x, k0, 0.02, 0.06, 5.32 - k0, 0.09); T(0, 5.27, 0.02, 5.98, 0.06, 0.09); T(0, 5.62, 0.02, 6.6, 0.05, 0.1);
    // Yazı kuşağının yeri: taş çerçeve içinde lacivert çini
    f.kutu("izTas", 0, 5.67, 0.03, 6.3, 0.07, 0.12, ACIK); f.kutu("izTas", 0, 6.14, 0.03, 6.1, 0.07, 0.12, ACIK); for (const e of [-1, 1]) f.kutu("izTas", e * 3.04, 5.74, 0.03, 0.1, 0.4, 0.12, ACIK); f.dik("izKusak", -3, 3, 5.74, 6.14, 0.03, [0, 0.5, 1.9, 1]); band(f, "izMeander", -3.1, 3.1, 6.21, 6.4, 0, 0);
    { const p = kpr(2 * HW - 0.1, UZ, 0, YUK - 0.05).filter((q) => q[1] > 6.4), a = p[0], b = p.at(-1); f.yuzey("izAlin", sekilN([[a[0] - 0.04, 6.38], ...p, [b[0] + 0.04, 6.38]].reverse()), -0.02, 0.5); f.kutu("izGolge", 0, 7.45, 0, 0.14, 0.3, 0.03); }
    // Yan bölmeler: üst pano, sivri niş, yıldızlı alınlık, parmaklıklı pencere
    for (const e of [-1, 1]) {
      const m = e * 2.3, w = 0.63, z = -0.1, wn = 0.47, uz = 3.05, yk = 0.72, n = goz(m, 2 * wn, uz, yk, k0); for (const s of [-1, 1]) { Y("izTugla").dort(f.V(m + s * w, k0, 0), f.V(m + s * w, k0, z), f.V(m + s * w, 5.27, z), f.V(m + s * w, 5.27, 0), [0, 0, 0.05, 0, 0.05, 2.3, 0, 2.3], KIR); band(f, "izMeander", s < 0 ? m - w : m + w - 0.11, s < 0 ? m - w + 0.11 : m + w, k0, 5.27, z + 0.005, 1, 2, [0.96, 0.96, 0.96]); }
      f.yuzey("izKagome", sekilN(dortN(m - w, m + w, k0, 5.27), [n.slice().reverse()]), z, 1.5); atlas(f, dortN(m - w + 0.13, m + w - 0.13, 4.17, 5.13), z + 0.02, e < 0 ? at(0, 0, 384, 384) : at(0, 384, 384, 384)); f.kutu("izFiruze", m, 4.11, z + 0.01, 2 * w - 0.22, 0.045, 0.05); T(m, 5.14, z + 0.02, 2 * w - 0.22, 0.05, 0.06);
      halka(f, "izTugla", n, 0.12, z + 0.045, KIR, 0.05, [0, 1.6]); halka(f, "izFiruze", n.slice(1, -1).map(([x, y]) => [m + (x - m) * 1.27, uz + (y - uz) * 1.22 + 0.02]), 0.035, z + 0.03, B, 0.02); yanak(f, "izTugla", n, z + 0.045, -0.5, KIR, 0.5);
      const al = goz(m, 2 * wn, uz, yk, 2.5); atlas(f, al, -0.24, e < 0 ? at(768, 300, 256, 330) : at(768, 640, 256, 330)); T(m, 2.38, -0.27, 2 * wn, 0.12, 0.16); f.kutu("izTas", m, k0, -0.25, 2 * wn, 0.05, 0.55, ACIK);
      // ahşap doğrama ve dövme parmaklık
      const y0 = k0 + 0.05, y1 = 2.38; f.dik("izGolge", m - wn, m + wn, y0, y1, -0.44); for (const x of [-wn + 0.05, 0, wn - 0.05]) f.kutu("izAhsap", m + x, y0, -0.41, 0.1, y1 - y0, 0.06); for (const y of [y0, 1.45, y1 - 0.09]) f.kutu("izAhsap", m, y, -0.41, 2 * wn, 0.09, 0.05);
      for (let i = 0; i < 6; i++) cubuk(S, "izDemir", f.V(m - wn + 0.08 + (i * (2 * wn - 0.16)) / 5, y0, -0.2), f.V(m - wn + 0.08 + (i * (2 * wn - 0.16)) / 5, y1, -0.2), 0.012, B, 6); for (let i = 1; i < 9; i++) cubuk(S, "izDemir", f.V(m - wn, y0 + (i * (y1 - y0)) / 9, -0.2), f.V(m + wn, y0 + (i * (y1 - y0)) / 9, -0.2), 0.012, B, 6);
    }
    // Orta bölme
    { const w = 1.28, z = -0.08, ww = 0.92, n = goz(0, 1.32, 3.02, 0.95, k0), kn = 0.66; for (const s of [-1, 1]) { band(f, "izKagome", s < 0 ? -w : ww, s < 0 ? -ww : w, k0, 5.27, z, 1, 1.15); T(s * (ww - 0.01), k0, z + 0.02, 0.06, 4.93 - k0, 0.07); } band(f, "izKagome", -ww, ww, 4.93, 5.27, z, 0, 1.15); T(0, 4.9, z + 0.02, 1.84, 0.05, 0.07);
      f.yuzey("izKagome", sekilN(dortN(-ww, ww, k0, 4.9), [n.slice().reverse()]), z - 0.02, 1.35); atlas(f, dortN(-0.86, 0.86, 4.2, 4.86), z + 0.005, at(384, 0, 640, 280)); T(0, 4.12, z, 1.84, 0.07, 0.07);
      halka(f, "izFiruze", n.map(([x, y]) => [x * 1.22, y < 3.02 ? y : 3.02 + (y - 3.02) * 1.14]), 0.045, z + 0.05, B, 0.05); halka(f, "izTugla", n, 0.13, z + 0.03, KIR, 0.04, [0, 1.6]); yanak(f, "izTugla", n, z + 0.03, -0.32, KIR, 0.5); // iç yüz
      const a = goz(0, 1.32, 3.02, 0.93, 2.72), i2 = goz(0, 0.98, 3.02, 0.72, 2.72); halka(f, "izKusak", i2, 0.17, -0.17, B, 0, [0.02, 0.62, 0.48]); f.yuzey("izTugla", sekilN(a, [i2.slice().reverse()]), -0.185, 0.5, KIR); atlas(f, i2, -0.26, at(384, 290, 384, 384)); yanak(f, "izTugla", i2, -0.17, -0.26, KIR, 0.5); T(0, 2.66, -0.2, 1.32, 0.06, 0.18);
      atlas(f, dortN(-KP - 0.01, KP + 0.01, 2.17, 2.66), -0.24, at(384, 684, 384, 230)); T(0, 2.07, -0.26, 2 * KP + 0.04, 0.1, 0.14);
      for (const s of [-1, 1]) { const x = s * 0.545; Y("izTugla").dort(f.V(s * KP, 0.14, -0.27), f.V(s * kn, 0.14, -0.27), f.V(s * kn, 2.72, -0.27), f.V(s * KP, 2.72, -0.27), [0, 0, 0.12, 0, 0.12, 1.3, 0, 1.3], KIR); const c = f.at(x, -0.16); S.torna("izKagome", c, [[0.1, g + k0], [0.1, g + 2.34]], 14, B, 1.3, 1.1); S.torna("izTugla", c, [[0.115, g + 2.34], [0.115, g + 2.42]], 14, KIR); const q = f.at(x, -0.15); S.kutu("izTugla", q, f.d, g + 2.42, 0.24, 0.24, 0.02, KIR); const V = (u, y, zz) => f.V(x + u, y, zz); for (const [p, q2] of [[[-0.115, -0.03], [0.115, -0.03]], [[0.115, -0.03], [0.115, -0.26]], [[-0.115, -0.26], [-0.115, -0.03]]]) Y("izPano").dort(V(p[0], 2.44, p[1]), V(q2[0], 2.44, q2[1]), V(q2[0], 2.66, q2[1]), V(p[0], 2.66, p[1]), (([u0, v0, u1, v1]) => [u0, v0, u1, v0, u1, v1, u0, v1])(at(0, 780, 128, 128)), B); }
      // kapı boşluğu: tuğla söve, içeri açılmış ahşap kanat
      for (const s of [-1, 1]) Y("izTugla").dort(f.V(s * KP, 0.14, -0.27), f.V(s * KP, 0.14, XI - XF), f.V(s * KP, 2.17, XI - XF), f.V(s * KP, 2.17, -0.27), [0, 0, 0.32, 0, 0.32, 1, 0, 1], kar(KIR, 0.75)); Y("izTugla").dort(f.V(-KP, 2.17, -0.27), f.V(KP, 2.17, -0.27), f.V(KP, 2.17, XI - XF), f.V(-KP, 2.17, XI - XF), [0, 0, 0.4, 0, 0.4, 0.3, 0, 0.3], kar(KIR, 0.6));
      const kz = XI - XF - 0.46; f.kutu("icIzAhsap", KP + 0.04, 0.12, kz, 0.05, 2, 0.84); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) f.kutu("icIzAhsap", KP + 0.01, 0.24 + i * 0.46, kz + s * 0.19, 0.03, 0.36, 0.28, [0.8, 0.8, 0.8]); }
  }

  /* ---------- On kenarlı tuğla kasnak ve kurşun külah (dış) ---------- */
  function kasnak() {
    const a0 = YON + PI / 10, k = (r, i) => [C[0] + r * Math.cos(a0 + (i * PI) / 5), C[1] + r * Math.sin(a0 + (i * PI) / 5)], h1 = HS;
    for (let i = 0; i < 10; i++) {
      const f = yuz(S, k(r10, i), k(r10, i + 1), g), l = f.l / 2, n = goz(0, 1.74, HK + 2.1, 0.95, HK + 0.4), dis = goz(0, 2.1, HK + 2.1, 1.14, HK + 0.3); f.yuzey("izTugla", sekilN(dortN(-l, l, HK, h1), [dis.slice().reverse()]), 0, 0.5, TUG); yanak(f, "izTugla", dis, 0, -0.1, TUG, 0.5); f.yuzey("izTugla", sekilN(dis, [n.slice().reverse()]), -0.1, 0.5, TUG); yanak(f, "izTugla", n, -0.1, -0.22, TUG, 0.5); f.pano("izKasnak", sekilN(n), -0.22);
      const cr = [[-l + 0.2, HK + 0.3], [-l + 0.2, h1 - 0.98], [l - 0.2, h1 - 0.98], [l - 0.2, HK + 0.3]]; for (let j = 1; j < 4; j++) { const [p, q] = [cr[j - 1], cr[j]], x = (p[0] + q[0]) / 2; j === 2 ? f.kutu("izTugla", 0, p[1], 0.03, 2 * l - 0.28, 0.12, 0.09, TUG) : f.kutu("izTugla", x, HK + 0.3, 0.03, 0.12, h1 - HK - 1.28, 0.09, TUG); } halka(f, "izTugla", dis, 0.11, 0.05, [1.08, 1.02, 0.96], 0.05, [0, 1.3]);
      const s = r10 + 0.42, y1 = h1 + 0.12, u = (r, t) => { const p = k(r, i), q = k(r, i + 1); return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; }; Y("izTugla").dort([...k(r10, i), g + h1 - 0.3], [...k(r10, i + 1), g + h1 - 0.3], [...k(s, i + 1), g + h1], [...k(s, i), g + h1], [0, 0, 1.4, 0, 1.5, 0.25, 0, 0.25], kar(TUG, 0.75)); Y("izKursun").dort([...k(s, i), g + h1], [...k(s, i + 1), g + h1], [...k(s, i + 1), g + y1], [...k(s, i), g + y1], [0, 0, 1, 0, 1, 1, 0, 1], [0.6, 0.6, 0.6]);
      const m = 4; for (let j = 0; j < m; j++) { const c = 0.92 + rs() * 0.16; Y("izKursun").dort([...u(s, j / m), g + y1], [...u(s, (j + 1) / m), g + y1], [...C, g + UC], [...C, g + UC], [0, 0, 0.3, 0, 0.15, 2, 0.15, 2], [c, c, c]); cubuk(S, "izKursun", [...u(s, j / m), g + y1 + 0.01], [...C, g + UC], 0.022, [1.06, 1.06, 1.06], 5); }
    }
    for (const [r, h, y] of [[r10 + 0.55, 0.3, HK]]) for (let i = 0; i < 10; i++) { Y("izTas").dort([...k(r, i), g + y], [...k(r, i + 1), g + y], [...k(r, i + 1), g + y + h], [...k(r, i), g + y + h], [0, 0, 0.7, 0, 0.7, 0.08, 0, 0.08], TASR); Y("izKursun").dort([...k(r, i), g + y + h], [...k(r, i + 1), g + y + h], [...k(r10 - 0.1, i + 1), g + y + h + 0.05], [...k(r10 - 0.1, i), g + y + h + 0.05], [0, 0, 1, 0, 1, 1, 0, 1], [0.5, 0.5, 0.5]); }
    S.torna("izKursun", C, [[0.1, g + UC - 0.2], [0.05, g + UC + 0.1], [0.15, g + UC + 0.28], [0.05, g + UC + 0.46], [0.1, g + UC + 0.6], [0.02, g + UC + 1.1]], 12, [0.7, 0.68, 0.62]);
  }

  /* ---------- Türbe odası ---------- */
  function ic() {
    const HD = 7.9, K = [[XK, YD], [XK, YB], [XI, YB], [XI, YD]], mx = (XK + XI) / 2, RK = 3.2, HK2 = 9.7; Y("icIzYer").duz(K.map(([a, b]) => P(a, b)), null, g + 0.02, B); Y("icIzYer").duz([P(XI - 0.01, -0.95), P(XF + 0.3, -0.95), P(XF + 0.3, -0.05), P(XI - 0.01, -0.05)], null, g + 0.145, [1.1, 1.1, 1.1]);
    const kib = F(XK, YD, XK, YB), kuz = F(XI, YB, XI, YD), dog = F(XI, YD, XK, YD), bat = F(XK, YB, XI, YB), TR = [1.02, 0.99, 0.95]; // yüzler odaya bakar
    const alt = [-2.25, 2.25].map((x) => goz(x, 0.85, 1.15, 0.45, 0.62)), maz = [-2.35, 2.35].map((x) => [x, dortN(x - 0.16, x + 0.16, 6.05, 6.7)]);
    kib.yuzey("icIzTas", sekilN(dortN(-kib.l / 2 - 0.06, kib.l / 2 + 0.06, 0, HD), [goz(0, 0.94, 2.05, 0.95, 0.12).reverse(), ...alt.map((q) => q.slice().reverse()), ...maz.map((q) => q[1].slice().reverse())]), 0, 0.25, TR); for (const q of alt) { yanak(kib, "icIzTas", [...q, q[0]], 0, -0.6, TR); kib.yuzey("icIzGun", sekilN(q), -0.6, 0.25); const x = (q[0][0] + q.at(-1)[0]) / 2; for (const u of [-0.42, 0, 0.42]) kib.kutu("icIzAhsap", x + u, 0.62, -0.56, 0.05, 1.4, 0.05); kib.kutu("icIzAhsap", x, 1.15, -0.56, 0.85, 0.05, 0.05); }
    for (const [x, q] of maz) { yanak(kib, "icIzTas", [...q, q[0]], 0, -0.7, TR); kib.dik("icIzGun", x - 0.16, x + 0.16, 6.05, 6.7, -0.7); // üstünde istiridye yivli küçük sağır niş
      const n = 14; for (let i = 0; i < n; i++) { const a = PI * (i / n), b = PI * ((i + 1) / n), z = i % 2 ? 0.05 : 0.015, y = i % 2 ? 0.015 : 0.05, R = 0.52; Y("icIzTasD").dort(kib.V(x + 0.1 * Math.cos(a), 6.78 + 0.1 * Math.sin(a), 0.02), kib.V(x + 0.1 * Math.cos(b), 6.78 + 0.1 * Math.sin(b), 0.02), kib.V(x + R * Math.cos(b), 6.78 + R * 1.15 * Math.sin(b), y), kib.V(x + R * Math.cos(a), 6.78 + R * 1.15 * Math.sin(a), z), [0, 0, 1, 0, 1, 1, 0, 1], i % 2 ? [1, 1, 1] : [0.86, 0.86, 0.86]); } }
    for (const q of [dog, bat]) q.yuzey("icIzTas", sekilN(dortN(-q.l / 2 - 0.06, q.l / 2 + 0.06, 0, HD)), 0, 0.25, TR);
    { const kd = dortN(-0.42, 0.42, 0.14, 2.17), pn = [-1, 1].map((e) => dortN(e * 2.3 - 0.47, e * 2.3 + 0.47, 0.62, 2.38)); kuz.yuzey("icIzTas", sekilN(dortN(-kuz.l / 2 - 0.06, kuz.l / 2 + 0.06, 0, HD), [kd, ...pn].map((q) => q.slice().reverse())), 0, 0.25, TR); for (const q of [kd, ...pn]) yanak(kuz, "icIzTas", [...q, q[0]], 0, -0.4, TR); for (const e of [-1, 1]) { const x = e * 2.3; kuz.dik("icIzGun", x - 0.47, x + 0.47, 0.62, 2.38, -0.42, [0, 0, 1, 1], [0.55, 0.52, 0.48]); for (const u of [-0.44, 0, 0.44]) kuz.kutu("icIzAhsap", x + u, 0.62, -0.38, 0.09, 1.76, 0.05); for (const y of [0.62, 1.42, 2.3]) kuz.kutu("icIzAhsap", x, y, -0.38, 0.94, 0.08, 0.05); } }
    // Köşelerden daireye tuğla üçgenler, halka ve kubbe
    { const hx = (XI - XK) / 2, hy = (YB - YD) / 2, N = 64, kare = (t) => { const c = Math.cos(t), s = Math.sin(t), q = Math.min(hx / Math.abs(c || 1e-9), hy / Math.abs(s || 1e-9)); return [q * c, q * s]; }, Q = (x, y, h) => W(mx + x, TB[1] + y, h), Yt = Y("icIzTugla"), sr = 6, nk = (i, j) => { const t = (i / N) * 2 * PI, k = j / sr, [a, b] = kare(t), e = k ** 0.8; return Q(a + (RK * Math.cos(t) - a) * e, b + (RK * Math.sin(t) - b) * e, HD + (HK2 - HD) * k ** 0.85); };
      for (let i = 0; i < N; i++) for (let j = 0; j < sr; j++) { const u = (i / N) * 11; Yt.dort(nk(i + 1, j), nk(i, j), nk(i, j + 1), nk(i + 1, j + 1), [u + 11 / N, j * 0.17, u, j * 0.17, u, (j + 1) * 0.17, u + 11 / N, (j + 1) * 0.17], kar([0.8, 0.74, 0.7], 0.86 + 0.14 * Math.abs(Math.cos((i / N) * 4 * PI)))); }
      const D = 12, h2 = HK2 + 0.12, dm = (i, j) => { const t = (i / N) * 2 * PI, e = (j / D) * (PI / 2); return Q(RK * 0.985 * Math.cos(e) * Math.cos(t), RK * 0.985 * Math.cos(e) * Math.sin(t), h2 + 2.9 * Math.sin(e)); }; for (let i = 0; i < N; i++) { const t0 = (i / N) * 2 * PI, t1 = ((i + 1) / N) * 2 * PI, a = (r, t, h) => Q(r * Math.cos(t), r * Math.sin(t), h); Yt.dort(a(RK - 0.06, t1, HK2 - 0.06), a(RK - 0.06, t0, HK2 - 0.06), a(RK - 0.06, t0, h2), a(RK - 0.06, t1, h2), [0, 0, 0.12, 0, 0.12, 0.09, 0, 0.09], [1.2, 1.12, 1.04]); Yt.dort(a(RK + 0.05, t1, HK2 - 0.06), a(RK + 0.05, t0, HK2 - 0.06), a(RK - 0.06, t0, HK2 - 0.06), a(RK - 0.06, t1, HK2 - 0.06), [0, 0, 0.12, 0, 0.12, 0.05, 0, 0.05], [0.8, 0.8, 0.8]); for (let j = 0; j < D; j++) Yt.dort(dm(i + 1, j), dm(i, j), dm(i, j + 1), dm(i + 1, j + 1), [((i + 1) / N) * 10, j * 0.2, (i / N) * 10, j * 0.2, (i / N) * 10, (j + 1) * 0.2, ((i + 1) / N) * 10, (j + 1) * 0.2], [0.6, 0.54, 0.5]); } }
    mihrap(kib); SAN.forEach(sanduka);
  }
  /* Oymalı taş mihrap: geniş yıldız bordürü, ince kırmızı silme, mukarnas başlı niş */
  function mihrap(f) {
    const hw = 1.32, HM = 4.7, z = 0.1, oy = (x0, x1, y0, y1, zz, r = B) => f.dik("icIzOyma", x0, x1, y0, y1, zz, [x0 * 2, y0 * 2, x1 * 2, y1 * 2], r), D = (x, y, zz, L, h, k, r = [0.72, 0.7, 0.68]) => f.kutu("icIzTasD", x, y, zz, L, h, k, r);
    D(0, 0, z / 2, 2 * hw + 0.36, 0.16, 0.4); for (const e of [-1, 1]) { D(e * (hw + 0.07), 0.16, z / 2 + 0.02, 0.16, HM - 0.16, 0.16, [0.6, 0.57, 0.54]); oy(e < 0 ? -hw : 0.78, e < 0 ? -0.78 : hw, 0.16, HM - 0.55, z); f.kutu("icIzKirmizi", e * 0.755, 0.16, z, 0.045, HM - 0.98, 0.05); D(e * 0.69, 0.16, z, 0.09, HM - 1.06, 0.07, [0.8, 0.78, 0.75]); oy(e < 0 ? -0.65 : 0.5, e < 0 ? -0.5 : 0.65, 0.16, HM - 1.6, z - 0.02); }
    D(0, HM - 0.08, z / 2 + 0.02, 2 * hw + 0.3, 0.16, 0.18, [0.6, 0.57, 0.54]); oy(-hw, hw, HM - 0.82, HM - 0.08, z); f.kutu("icIzKirmizi", 0, HM - 0.86, z, 1.55, 0.045, 0.05); D(0, HM - 0.93, z, 1.47, 0.07, 0.07, [0.8, 0.78, 0.75]); oy(-0.65, 0.65, HM - 1.3, HM - 0.93, z - 0.03, [1.1, 1.06, 1]); f.kutu("icIzKirmizi", 0, HM - 1.34, z - 0.02, 1.3, 0.035, 0.04);
    // niş: kemerli ağız, içte üç kenarlı oyuk ve kademeli mukarnas
    const w = 0.42, n = goz(0, 2 * w, 2.05, 0.9, 0.16); f.yuzey("icIzOyma", sekilN(dortN(-0.65, 0.65, 0.16, HM - 1.34), [n.slice().reverse()]), z - 0.025, 2, [0.94, 0.92, 0.9]); halka(f, "icIzTasD", n, 0.07, z + 0.01, [0.75, 0.72, 0.7], 0.04); const p = [[-w, 0], [-0.26, -0.34], [0.26, -0.34], [w, 0]]; for (let i = 1; i < 4; i++) Y("icIzTasD").dort(f.V(p[i - 1][0], 0.16, p[i - 1][1] + z - 0.03), f.V(p[i][0], 0.16, p[i][1] + z - 0.03), f.V(p[i][0], 2.1, p[i][1] + z - 0.03), f.V(p[i - 1][0], 2.1, p[i - 1][1] + z - 0.03), [0, 0, 1, 0, 1, 1, 0, 1], [0.8, 0.77, 0.72]);
    { const q = goz(0, 0.94, 2.05, 0.95, 0.12); f.yuzey("icIzTasD", sekilN(q), -0.42, 1, [0.5, 0.47, 0.44]); yanak(f, "icIzTasD", q, z - 0.03, -0.42, [0.6, 0.57, 0.53]); } // nişin arkası
    const kt = 5; for (let k = 0; k < kt; k++) { const q = (v) => 1 - (v / kt) ** 1.5 * 0.92, a = q(k), b = q(k + 1), y0 = 2.08 + k * 0.17, y1 = y0 + 0.17, m = Math.max(2, 6 - k), dz = (u, s) => z - 0.03 - 0.36 * s * Math.sqrt(Math.max(0, 1 - (u / (w * s)) ** 2)); for (let i = 0; i < m; i++) { const u0 = -1 + (2 * i) / m, u1 = -1 + (2 * (i + 1)) / m, c = (u0 + u1) / 2, V = (u, s, y, ek = 0) => f.V(u * w * s, y, dz(u * w * s * 0.999, s) + ek), g1 = [0.9 + 0.05 * k, 0.86 + 0.05 * k, 0.8 + 0.05 * k]; Y("icIzTasD").dort(V(u0, a, y0), V(c, a, y0, -0.05), V(c, b, y1, 0.03), V(u0, b, y1), [0, 0, 1, 0, 1, 1, 0, 1], g1); Y("icIzTasD").dort(V(c, a, y0, -0.05), V(u1, a, y0), V(u1, b, y1), V(c, b, y1, 0.03), [0, 0, 1, 0, 1, 1, 0, 1], kar(g1, 0.82)); } }
    for (const e of [-1, 1]) S.torna("icIzTasD", f.at(e * 0.46, z), [[0.055, g + 0.16], [0.04, g + 0.26], [0.04, g + 1.9], [0.07, g + 2.02], [0.07, g + 2.08]], 10, [0.8, 0.77, 0.74]);
  }
  /* Sandukalar: boyları doğu-batı doğrultusunda */
  function sanduka([X, Yy, L, w, h, tur]) {
    const ad = tur === "s" || tur === "e" ? "icIzSiyah" : "icIzAltigen", k = ad === "icIzSiyah" ? 1 : 0.9, c = (a, b, z) => W(X + a, Yy + b, z), kz = (x0, y0, z0, x1, y1, z1, r = B) => { // kesik piramit: alt yarı ölçü, üst yarı ölçü
      const A = [[-x0, -y0], [x0, -y0], [x0, y0], [-x0, y0]], U = [[-x1, -y1], [x1, -y1], [x1, y1], [-x1, y1]]; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, l0 = Math.hypot(A[j][0] - A[i][0], A[j][1] - A[i][1]) * k, ey = Math.hypot(z1 - z0, x0 - x1) * k; Y(ad).dort(c(...A[i], z0), c(...A[j], z0), c(...U[j], z1), c(...U[i], z1), [0, z0 * k, l0, z0 * k, l0, z0 * k + ey, 0, z0 * k + ey], r); } Y(ad).dort(c(...U[0], z1), c(...U[1], z1), c(...U[2], z1), c(...U[3], z1), [0, 0, 2 * x1 * k, 0, 2 * x1 * k, 2 * y1 * k, 0, 2 * y1 * k], r); };
    const a = w / 2, b = L / 2; S.kutu("icIzTasD", P(X, Yy), [Math.cos(YON), Math.sin(YON)], g + 0.02, w + 0.06, L + 0.06, 0.05, [0.7, 0.66, 0.62]); kz(a, b, 0.06, a, b, h);
    if (tur === "s") { kz(a * 0.86, b * 0.93, h, a * 0.84, b * 0.92, h + 0.12, [1.1, 1.08, 1.04]); kz(a * 0.62, b * 0.84, h + 0.12, a * 0.34, b * 0.78, h + 0.34, [1.1, 1.08, 1.04]); }
    else if (tur === "e") kz(a * 0.96, b * 0.97, h, a * 0.28, b * 0.8, h + 0.36, [1.05, 1.03, 1]);
    else if (tur === "k") kz(a * 0.8, b * 0.92, h, a * 0.4, b * 0.88, h + 0.2);
    else { kz(a * 0.84, b * 0.94, h, a * 0.82, b * 0.93, h + 0.13); }
    if (tur === "y") { const m = P(X, Yy + b * 0.72), y = g + h + 0.13; S.torna("icIzTasD", m, [[0.13, y], [0.13, y + 0.16]], 18, B); S.torna("icIzYesil", m, [[0.15, y + 0.12], [0.2, y + 0.18], [0.21, y + 0.28], [0.17, y + 0.36], [0.02, y + 0.4]], 22, B); }
  }
  return o;
}

function canli(o, K, sahne) {
  const M = izMalzeme(), g = o.g, isik = new THREE.SpotLight("#fff3e0", 0, 18, 1.2, 0.8, 1.4), c = o.P(-22, 1.6), h = o.P(-24.2, -0.6); isik.position.set(c[0], g + 7.4, -c[1]); isik.target.position.set(h[0], g, -h[1]); isik.castShadow = true; isik.shadow.mapSize.set(1024, 1024); isik.shadow.camera.near = 0.8; isik.shadow.camera.far = 13; isik.shadow.bias = -0.0015; isik.shadow.normalBias = 0.02; isik.shadow.radius = 4; K.add(isik, isik.target);
  const L = [["#f6f1e6", o.P(-23.6, -0.5), 5.2, 13, 15], ["#fff0dc", o.P(-22, -0.5), 2.7, 4, 6]].map(([r, q, y, k, m]) => { const l = new THREE.PointLight(r, 0, m, 1.35); l.position.set(q[0], g + y, -q[1]); l.userData.k = k; K.add(l); return l; });
  return {
    isik, dolgu: L[0], icerde(x, y, z) { const [X, Y] = o.XY(x, y); return z > g - 0.5 && z < g + 13 && ((X < XI && X > XK && Y > YD && Y < YB) || (X >= XI && X < XF + 0.1 && Math.abs(Y - TB[1]) < 0.44)); },
    zaman(z) { const e = z.gece > 0.7 ? 1.3 : z.gece > 0.1 ? 1.15 : 1; isik.userData.g = 16 * e; for (const l of L) l.userData.g = l.userData.k * e; M.icIzGun.emissiveIntensity = z.gece > 0.7 ? 0.03 : 1.3; },
    yak(a) { isik.intensity = a ? isik.userData.g ?? 16 : 0; for (const l of L) l.intensity = a ? l.userData.g ?? l.userData.k : 0; },
    ortam() { const rt = (this.rt ||= new THREE.WebGLCubeRenderTarget(128, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter })), kam = (this.kam ||= new THREE.CubeCamera(0.15, 80, rt)), q = o.P(-23.4, -0.7); kam.position.set(q[0], g + 2.6, -q[1]); sahne.s.add(kam); const Q = Object.entries(M).filter(([a, m]) => a.startsWith("icIz") && m.isMaterial).map((v) => v[1]); for (let i = 0; i < 2; i++) { kam.update(sahne.g, sahne.s); const p = sahne.pm.fromCubemap(rt.texture); for (const m of Q) { m.envMap = p.texture; m.envMapIntensity = i ? 1 : 0.9; m.needsUpdate = !this.pm1; } this.pm0?.dispose(); this.pm0 = p; } this.pm1 = true; sahne.s.remove(kam); }
  };
}
