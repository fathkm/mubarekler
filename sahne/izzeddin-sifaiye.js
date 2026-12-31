// I. İZZEDDİN KEYKÂVUS TÜRBESİ (Sivas, Şifaiye Medresesi'nin güney eyvanı; 617/1220): mozaik çinili tuğla cephe, sandukalar, taş mihrap, on kenarlı tuğla kasnak ve medrese avlusu.
// Dayanak: Wikimedia Commons fotoğrafları (Dosseman, R Prazeres: CC BY-SA 4.0; H. Cömertel, H. Öcal: CC BY 3.0); yer, yön, avlu ve kasnağın yeri OpenStreetMap. Dış duvarları, taçkapıyı ve çatıyı simge-sifaiye.js çizer.
// Ölçüler fotoğraf oranından tahmindir: cephe 6,6 m, oda 6,9 x 7,2 m, külah ucu 20,4 m. Sandukaların yeri ve sayısı içerideki iki fotoğraftan yaklaşık çözüldü (kuzeybatı köşesi fotoğrafta yok, boş); hangisinin kime ait olduğu işaretlenmedi.
// Eksenler: X kuzeye, Y batıya (şehir simgesiyle aynı); başlangıç medresenin ortası, yükseklik avlu döşemesinden.
import { icIsik } from "./bulut-k-isik.js";
import * as THREE from "three";
import { rasgele } from "./dokular.js";
import { B } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { yuz, sekilN, dortN, yum } from "./bursa-ortak.js";
import { izMalzeme } from "./izzeddin-sifaiye-doku.js";

const PI = Math.PI, YER = [37.0149111, 39.7483663], YON = (91.1 * PI) / 180, kar = (c, k) => c.map((v) => v * k);
const AX0 = -15.2, AX1 = 10.5, AY0 = -16.8, AY1 = 15.4, H = 8, TB = [-23.8, -0.5], XF = -19.3, XI = -20.2, XK = -27.1, YD = -4.1, YB = 3.1, HW = 3.3, UZ = 5.4, YUK = 2.8, r10 = 4.55, HK = 8.9, HS = 13.6, UC = 20.4;
const ACIK = [1.06, 1.05, 1.04], TASR = [0.98, 0.96, 0.92], TUG = [1, 0.96, 0.92], KIR = [1.45, 1.05, 0.88], DOS = [0.98, 0.95, 0.92];

export function izzeddinSifaiye(S) {
  const [lon, lat] = S.t.konum, c0 = Math.cos(YON), s0 = Math.sin(YON), O = [(YER[0] - lon) * 111320 * Math.cos((lat * PI) / 180), (YER[1] - lat) * 110950], P = (X, Y) => [O[0] + X * c0 - Y * s0, O[1] + X * s0 + Y * c0], XY = (x, y) => { const a = x - O[0], b = y - O[1]; return [a * c0 + b * s0, -a * s0 + b * c0]; };
  const g = S.ham(...O) + 0.12, W = (X, Y, h) => [...P(X, Y), g + h], C = P(...TB), rs = rasgele(1220), cep = !!S.cep;
  // Güney eyvanı ile iki yanındaki revak gözleri: [orta (eyvan ekseninden), en, üzengi, kemer yüksekliği, derinlik]
  const GOZ = [[0.2, 7, 3.75, 3.35, 4.1], ...[-1, 1].flatMap((e) => [[e * 6.85, 4, 3.3, 2.1, 3.4], [e * 11, 2.5, 2.6, 1.5, 3.2], [e * 13.8, 1.25, 2.3, 0.9, 2.4]])];
  // Sandukalar [X, Y, boy (doğu-batı), en, yükseklik, tür]: yerleri içerideki iki fotoğraftan çözüldü
  const SAN = [[-25.72, -2.05, 2.7, 1.06, 0.72, "s"], [-26.72, -3.05, 1.7, 0.56, 0.62, "e"], [-26.45, 1.75, 2.2, 0.92, 0.72, "e"], [-23.4, 1.9, 2.3, 1.1, 0.8, "t"], [-21.58, -1.85, 2.4, 0.98, 0.66, "b"], [-20.58, -2.2, 2, 0.56, 0.16, "k"], [-24.55, -2.05, 1.8, 0.56, 0.3, "g"], [-23.86, -1.8, 1.35, 0.46, 0.2, "c"], [-23.1, -2.35, 1.3, 0.46, 0.2, "c"], [-23.75, -3.45, 0.55, 0.3, 0.16, "g"]];
  const serbest = (x, y) => {
    const [X, Y] = XY(x, y); if (X > AX0 && X < AX1 && Y > AY0 && Y < AY1) return X > AX1 - 0.4 || Math.abs(Y - (AY0 + AY1) / 2) > 15.7 ? false : !(X > -6.7 && X < 2.7 && Y > -3.4 && Y < 5.4);
    if (Y >= AY1 && Y < 30 && Math.abs(X) < 0.6) return Y < AY1 + 1; if (X <= AX0 && X > XF + 0.45) return Math.abs(Y - TB[1]) < 2.8; if (X <= XF + 0.45 && X > XI - 0.35) return Math.abs(Y - TB[1]) < 0.24;
    if (X <= XI - 0.35 && X > XK + 0.4 && Y > YD + 0.4 && Y < YB - 0.4) return !SAN.some(([a, b, l, w]) => Math.abs(X - a) < w / 2 + 0.25 && Math.abs(Y - b) < l / 2 + 0.25);
    return Math.abs(X) < 29.5 && Math.abs(Y) < 34 ? false : undefined;
  };
  const o = {
    merkez: C, yari: 9, on: [Math.cos(YON), Math.sin(YON)], serbest, icKat: g, tepe: UC, duz: [2, 4], icMerkez: P(-23.6, -0.5), dolu: [], P, T: P, g, XY, vakit: "ogle", sil: (b) => { const [X, Y] = XY(...b.m); return Math.abs(X) < 29 && Math.abs(Y) < 33; },
    yer: (x, y, b) => { const [X, Y] = XY(x, y), d = Math.max(Math.abs(X) - 27, Math.abs(Y) - 30.5, 0); return b + (g - 0.1 - b) * (1 - yum(0, 7, d)); },
    alan: [], agac: [], yayDar: [-15, 15], bakis: { u: [Math.cos(YON - 0.05), Math.sin(YON - 0.05)], e: 0.07, d: 17 }, yuru: [...P(6, 8), ...P(-12.5, 0)], engeller: [], icMalzeme: izMalzeme, icCanli: (K, sahne) => { const n = K.children.length, q = [...P(-23.6, -0.5), g + 2]; return icIsik(canli(o, K, sahne), K, n, izMalzeme(), { orta: [q[0], q[2], -q[1]], cam: ["icIzGun"], guc: 13, renk: "#e4ebf2", noktaRenk: "#efe9e0", spot: 0.35, nokta: 0.4, ortam: 0.55, taban: 0.04, ton: { icIzYer: [1.25, 1.22, 1.3], icIzTas: [0.95, 0.92, 0.96], icIzTasD: [0.85, 0.85, 0.88], icIzTugla: [0.8, 0.8, 0.82], icIzAltigen: [1.05, 1.15, 1.1] } }); }
  };
  o.ziyaret = () => [
    { yol: [W(8.8, 12, 5.4), W(7.6, 9.5, 2.6)], bak: W(-17, -1.5, 5.6), ad: "Şifaiye Medresesi", yazi: "Burası 1217'de darüşşifa, yani hastane olarak yapıldı. Yaptıran Selçuklu sultanı I. İzzeddin Keykâvus, avlunun güney eyvanında yatar." },
    { yol: [W(-3, 7.6, 1.9), W(-9.5, 2.4, 1.8)], bak: W(-19, -0.4, 4), ad: "Güney eyvanı", yazi: "Büyük kemerin ardında türbenin çinili cephesi durur. Yukarıda, çatının üstünde on kenarlı tuğla kasnak ve sivri külah yükselir." },
    { yol: [W(-13, 0.9, 1.75), W(-15.1, 0.2, 2.2)], bak: W(-19.3, -0.5, 3.3), ad: "Çini ve tuğla", yazi: "Cephe firuze, lacivert ve beyaz mozaik çiniyle tuğladan örülüdür. Lacivert kuşaktaki yazı ile kûfî panolar fotoğraftan izlenerek çizildi." },
    { yol: [W(-16, -1.7, 1.75), W(-16.6, -2.6, 1.8)], bak: W(-19.4, -2.7, 2.7), ad: "Yıldızlı pencere", yazi: "Her pencerenin üstünde yıldızlardan örülmüş bir alınlık vardır. En üstte cepheyi boydan boya geçen lacivert kuşakta, saraylardan kabre göçüşü anlatan Arapça kitâbe okunur." },
    { yol: [W(-17.6, -0.5, 1.7), W(-20.6, -0.5, 1.62)], bak: W(-25, -0.3, 1.2), ad: "Huzura giriş", yazi: "Sultan 1220 yılının ocak ayında vefat etti ve buraya defnedildi. Odada onun yanında başka sandukalar da vardır." },
    { yol: [W(-21.7, -0.5, 1.7), W(-22.4, -0.6, 1.75)], bak: W(-25.4, -1.4, 0.7), ad: "Çinili sandukalar", yazi: "Kıble yanındaki sandukalar siyah beyaz geçmeli mozaik çiniyle, ötekiler firuze altıgen çinilerle kaplıdır. Hangisinin kime ait olduğunu burada işaretlemedik." },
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
  const ky = (y) => (y > 0.62 ? 0.62 + (y - 0.62) * 0.915 : y);
  const atlas = (f, sh, z, [u0, v0, u1, v1], r = B, ad = "izPano") => { const q = new THREE.ShapeGeometry(sekilN(sh.map(([x, y]) => [x, ky(y)])), 14); q.computeBoundingBox(); const { min, max } = q.boundingBox, U = q.attributes.uv, K = q.attributes.position; for (let i = 0; i < K.count; i++) U.setXY(i, u0 + ((K.getX(i) - min.x) / (max.x - min.x)) * (u1 - u0), v0 + ((K.getY(i) - min.y) / (max.y - min.y)) * (v1 - v0)); Y(ad).geo(q, f.mat(0, 0, z), r, 1); }, at = (x, y, w, h) => [x / 1024, 1 - (y + h) / 1024, (x + w) / 1024, 1 - y / 1024];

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
    const f0 = F(XF, TB[1] - HW, XF, TB[1] + HW), sek = (s) => { const q = (v) => v.getPoints(1).map((p) => [p.x, ky(p.y)]); return sekilN(q(s), s.holes.map(q)); };
    // Bütün düşey ölçüler kaide üstünden 0,915 ile çarpılır (ön fotoğraftan kamera çözümü)
    const f = { ...f0, V: (x, y, z = 0) => f0.V(x, ky(y), z), kutu: (ad, x, y, z, L, h, ...q) => f0.kutu(ad, x, ky(y), z, L, ky(y + h) - ky(y), ...q), dik: (ad, x0, x1, y0, y1, ...q) => f0.dik(ad, x0, x1, ky(y0), ky(y1), ...q), yuzey: (ad, s, ...q) => f0.yuzey(ad, sek(s), ...q) }, T = (x, y, z, L, h, k, r = KIR) => f.kutu("izTugla", x, y, z, L, h, k, r), KP = 0.42, k0 = 0.62; // k0: taş kaide üstü
    // Beyaz taş kaide, eşik ve basamak
    for (const e of [-1, 1]) { f.kutu("izTas", e * ((HW + KP) / 2), 0, -0.36, HW - KP, k0, 1, ACIK); f.kutu("izTas", e * ((HW + KP) / 2), k0 - 0.07, 0.15, HW - KP, 0.08, 0.1, ACIK); } f.kutu("izTas", 0, 0, -0.25, 2 * KP + 0.02, 0.14, 1.3, kar(ACIK, 0.85)); f.kutu("izTas", 0, 0, 0.45, 1.3, 0.09, 0.4, kar(ACIK, 0.9));
    // Dış çerçeve kuşakları
    for (const e of [-1, 1]) { band(f, "izMeander", e < 0 ? -HW : 3.06, e < 0 ? -3.06 : HW, k0, 5.62, 0, 1, 2.5); band(f, "izMeander", e < 0 ? -1.215 : 1.07, e < 0 ? -1.07 : 1.215, k0, 5.3, 0, 1, 2.8); } band(f, "izMeander", -3.06, 3.06, 5.34, 5.62, 0, 0, 2.4);
    for (const x of [-3.03, -2.93, -1.245, -1.05, 1.05, 1.245, 2.93, 3.03]) T(x, k0, 0.02, 0.06, 5.32 - k0, 0.09); T(0, 5.28, 0.02, 6.06, 0.06, 0.09); T(0, 5.62, 0.02, 6.6, 0.05, 0.1);
    f0.dik("izTugla", -HW, HW, 5.05, 6, -0.04, [0, 0, 3.3, 0.48], KIR);
    // Yazı kuşağının yeri: taş çerçeve içinde lacivert çini
    f.kutu("izTas", 0, 5.67, 0.03, 6.3, 0.07, 0.12, ACIK); f.kutu("izTas", 0, 6.14, 0.03, 6.1, 0.07, 0.12, ACIK); for (const e of [-1, 1]) f.kutu("izTas", e * 3.04, 5.74, 0.03, 0.1, 0.4, 0.12, ACIK); f.dik("izKusak", -3, 3, 5.74, 6.14, 0.03, [0, 0, 1, 1]); band(f, "izMeander", -3.1, 3.1, 6.21, 6.4, 0, 0);
    { const p = kpr(2 * HW - 0.1, UZ, 0, YUK - 0.05).filter((q) => q[1] > ky(6.4)), a = p[0], b = p.at(-1); f0.yuzey("izAlin", sekilN([[a[0] - 0.04, ky(6.38)], ...p, [b[0] + 0.04, ky(6.38)]].reverse()), -0.02, 0.5); f.kutu("izGolge", 0, 7.45, 0, 0.14, 0.3, 0.03); }
    // Yan bölmeler: üst pano, sivri niş, yıldızlı alınlık, parmaklıklı pencere
    for (const e of [-1, 1]) {
      const m = e * 2.08, w = 0.82, z = -0.1, wn = 0.47, uz = 3.05, yk = 0.62, n = goz(m, 2 * wn, uz, yk, k0); for (const s of [-1, 1]) { Y("izTugla").dort(f.V(m + s * w, k0, 0), f.V(m + s * w, k0, z), f.V(m + s * w, 5.27, z), f.V(m + s * w, 5.27, 0), [0, 0, 0.05, 0, 0.05, 2.3, 0, 2.3], KIR); band(f, "izMeander", s < 0 ? m - w : m + w - 0.17, s < 0 ? m - w + 0.17 : m + w, k0, 5.27, z + 0.005, 1, 2.6, [0.96, 0.96, 0.96]); T(m + s * 0.625, k0, z + 0.02, 0.05, 5.07 - k0, 0.05); } band(f, "izMeander", m - w + 0.17, m + w - 0.17, 5.1, 5.27, z + 0.005, 0, 2.6, [0.96, 0.96, 0.96]);
      f.yuzey("izCicek", sekilN(dortN(m - w, m + w, k0, 5.27), [n.slice().reverse()]), z, 3.4); atlas(f, dortN(m - 0.595, m + 0.595, 3.95, 5.03), z + 0.02, e < 0 ? at(0, 0, 384, 384) : at(0, 384, 384, 384)); f.kutu("izFiruze", m, 3.89, z + 0.01, 1.2, 0.045, 0.05); T(m, 5.04, z + 0.02, 1.3, 0.05, 0.05);
      halka(f, "izTugla", n, 0.12, z + 0.045, KIR, 0.05, [0, 1.6]); halka(f, "izFiruze", n.slice(1, -1).map(([x, y]) => [m + (x - m) * 1.27, uz + (y - uz) * 1.22 + 0.02]), 0.035, z + 0.03, B, 0.02); yanak(f, "izTugla", n, z + 0.045, -0.5, KIR, 0.5);
      const al = goz(m, 2 * wn, uz, yk, 2.5); atlas(f, al, -0.24, e < 0 ? at(768, 300, 256, 330) : at(768, 640, 256, 330)); T(m, 2.38, -0.27, 2 * wn, 0.12, 0.16); f.kutu("izTas", m, k0, -0.25, 2 * wn, 0.05, 0.55, ACIK);
      // ahşap doğrama ve dövme parmaklık
      const y0 = k0 + 0.05, y1 = 2.38; f.dik("izGolge", m - wn, m + wn, y0, y1, -0.44); for (const x of [-wn + 0.05, 0, wn - 0.05]) f.kutu("izAhsap", m + x, y0, -0.41, 0.1, y1 - y0, 0.06); for (const y of [y0, 1.45, y1 - 0.09]) f.kutu("izAhsap", m, y, -0.41, 2 * wn, 0.09, 0.05);
      for (let i = 0; i < 6; i++) cubuk(S, "izDemir", f.V(m - wn + 0.08 + (i * (2 * wn - 0.16)) / 5, y0, -0.2), f.V(m - wn + 0.08 + (i * (2 * wn - 0.16)) / 5, y1, -0.2), 0.012, B, 6); for (let i = 1; i < 9; i++) cubuk(S, "izDemir", f.V(m - wn, y0 + (i * (y1 - y0)) / 9, -0.2), f.V(m + wn, y0 + (i * (y1 - y0)) / 9, -0.2), 0.012, B, 6);
    }
    // Orta bölme
    { const w = 1.04, z = -0.08, ww = 0.83, n = goz(0, 1.32, 3.02, 0.95, k0), kn = 0.66; for (const s of [-1, 1]) { band(f, "izKagome", s < 0 ? -w : ww, s < 0 ? -ww : w, k0, 5.27, z, 1, 2.3, B, 0, 0.5); T(s * (ww - 0.01), k0, z + 0.02, 0.06, 4.93 - k0, 0.07); } band(f, "izKagome", -ww, ww, 4.98, 5.27, z, 0, 2.3, B, 0, 0.5); T(0, 4.93, z + 0.02, 1.7, 0.05, 0.07);
      f.yuzey("izCicek", sekilN(dortN(-ww, ww, k0, 4.9), [n.slice().reverse()]), z - 0.02, 2.8); atlas(f, dortN(-0.79, 0.79, 4.22, 4.9), z + 0.005, at(384, 0, 640, 280)); T(0, 4.14, z, 1.66, 0.07, 0.07);
      halka(f, "izFiruze", n.map(([x, y]) => [x * 1.22, y < 3.02 ? y : 3.02 + (y - 3.02) * 1.14]), 0.045, z + 0.05, B, 0.05); halka(f, "izTugla", n, 0.13, z + 0.03, KIR, 0.04, [0, 1.6]); yanak(f, "izTugla", n, z + 0.03, -0.32, KIR, 0.5); // iç yüz
      const a = goz(0, 1.32, 3.02, 0.93, 2.72), i2 = goz(0, 0.98, 3.02, 0.72, 2.72); halka(f, "izCini", i2, 0.17, -0.17, B, 0); halka(f, "izFiruze", i2, 0.02, -0.166, B, 0); halka(f, "izFiruze", i2.map(([x, y]) => [x * 1.3, y < 3.02 ? y : 3.02 + (y - 3.02) * 1.2]), 0.02, -0.166, B, 0); f.yuzey("izTugla", sekilN(a, [i2.slice().reverse()]), -0.185, 0.5, KIR); atlas(f, i2, -0.26, at(384, 290, 384, 384)); yanak(f, "izTugla", i2, -0.17, -0.26, KIR, 0.5); T(0, 2.66, -0.2, 1.32, 0.06, 0.18);
      atlas(f, dortN(-KP - 0.01, KP + 0.01, 2.17, 2.66), -0.24, at(384, 684, 384, 230)); T(0, 2.07, -0.26, 2 * KP + 0.04, 0.1, 0.14);
      for (const s of [-1, 1]) { const x = s * 0.545; Y("izTugla").dort(f.V(s * KP, 0.14, -0.27), f.V(s * kn, 0.14, -0.27), f.V(s * kn, 2.72, -0.27), f.V(s * KP, 2.72, -0.27), [0, 0, 0.12, 0, 0.12, 1.3, 0, 1.3], KIR); const c = f.at(x, -0.16); S.torna("izKagome", c, [[0.1, g + k0], [0.1, g + ky(2.34)]], 14, B, 1, 1.5); S.torna("izTugla", c, [[0.115, g + ky(2.34)], [0.115, g + ky(2.42)]], 14, KIR); const q = f.at(x, -0.15); S.kutu("izTugla", q, f.d, g + ky(2.42), 0.24, 0.24, 0.02, KIR); const V = (u, y, zz) => f.V(x + u, y, zz); for (const [p, q2] of [[[-0.115, -0.03], [0.115, -0.03]], [[0.115, -0.03], [0.115, -0.26]], [[-0.115, -0.26], [-0.115, -0.03]]]) Y("izPano").dort(V(p[0], 2.44, p[1]), V(q2[0], 2.44, q2[1]), V(q2[0], 2.66, q2[1]), V(p[0], 2.66, p[1]), (([u0, v0, u1, v1]) => [u0, v0, u1, v0, u1, v1, u0, v1])(at(0, 780, 128, 128)), B); }
      // kapı boşluğu: tuğla söve, içeri açılmış ahşap kanat
      for (const s of [-1, 1]) Y("izTugla").dort(f.V(s * KP, 0.14, -0.27), f.V(s * KP, 0.14, XI - XF), f.V(s * KP, 2.17, XI - XF), f.V(s * KP, 2.17, -0.27), [0, 0, 0.32, 0, 0.32, 1, 0, 1], kar(KIR, 0.75)); Y("izTugla").dort(f.V(-KP, 2.17, -0.27), f.V(KP, 2.17, -0.27), f.V(KP, 2.17, XI - XF), f.V(-KP, 2.17, XI - XF), [0, 0, 0.4, 0, 0.4, 0.3, 0, 0.3], kar(KIR, 0.6));
      const kz = XI - XF - 0.46; f.kutu("icIzAhsap", KP + 0.04, 0.12, kz, 0.05, 2.02, 0.84); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) f.kutu("icIzAhsap", KP + 0.01, 0.24 + i * 0.46, kz + s * 0.19, 0.03, 0.36, 0.28, [0.8, 0.8, 0.8]); }
  }

  /* ---------- On kenarlı tuğla kasnak ve kurşun külah (dış) ---------- */
  function kasnak() {
    const a0 = YON + PI / 10, k = (r, i) => [C[0] + r * Math.cos(a0 + (i * PI) / 5), C[1] + r * Math.sin(a0 + (i * PI) / 5)], h1 = HS;
    for (let i = 0; i < 10; i++) {
      const f = yuz(S, k(r10, i), k(r10, i + 1), g), l = f.l / 2, gir = dortN(-1.04, 1.04, HK, HK + 2.95), dis = goz(0, 1.86, HK + 1.98, 0.62, HK), n = goz(0, 1.52, HK + 1.82, 0.5, HK), Z = [-0.09, -0.2, -0.32];
      // dikdörtgen girinti, içinde iki kademeli sivri niş, dipte beyaz üstüne kırmızı geçme
      f.yuzey("izTugla", sekilN(dortN(-l, l, HK, h1), [gir.slice().reverse()]), 0, 0.5, TUG); yanak(f, "izTugla", gir, 0, Z[0], TUG, 0.5); f.yuzey("izTugla", sekilN(gir, [dis.slice().reverse()]), Z[0], 0.5, TUG); yanak(f, "izTugla", dis, Z[0], Z[1], TUG, 0.5); f.yuzey("izTugla", sekilN(dis, [n.slice().reverse()]), Z[1], 0.5, TUG); yanak(f, "izTugla", n, Z[1], Z[2], TUG, 0.5); f.pano("izKasnak", sekilN(n), Z[2]);
      halka(f, "izTugla", dis.slice(1, -1), 0.1, Z[0] + 0.015, [1.12, 1.06, 1], 0.015, [0, 1.3]);
      const s = r10 + 0.3, y1 = h1 + 0.12, u = (r, t) => { const p = k(r, i), q = k(r, i + 1); return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; }; Y("izTugla").dort([...k(r10, i), g + h1 - 0.3], [...k(r10, i + 1), g + h1 - 0.3], [...k(s, i + 1), g + h1], [...k(s, i), g + h1], [0, 0, 1.4, 0, 1.5, 0.25, 0, 0.25], kar(TUG, 0.75)); Y("izKursun").dort([...k(s, i), g + h1], [...k(s, i + 1), g + h1], [...k(s, i + 1), g + y1], [...k(s, i), g + y1], [0, 0, 1, 0, 1, 1, 0, 1], [0.6, 0.6, 0.6]);
      const m = 4; for (let j = 0; j < m; j++) { const c = 0.92 + rs() * 0.16; Y("izKursun").dort([...u(s, j / m), g + y1], [...u(s, (j + 1) / m), g + y1], [...C, g + UC], [...C, g + UC], [0, 0, 0.3, 0, 0.15, 2, 0.15, 2], [c, c, c]); cubuk(S, "izKursun", [...u(s, j / m), g + y1 + 0.01], [...C, g + UC], 0.022, [1.06, 1.06, 1.06], 5); }
    }
    for (const [r, h, y] of [[r10 + 0.55, 0.3, HK]]) for (let i = 0; i < 10; i++) { Y("izTas").dort([...k(r, i), g + y], [...k(r, i + 1), g + y], [...k(r, i + 1), g + y + h], [...k(r, i), g + y + h], [0, 0, 0.7, 0, 0.7, 0.08, 0, 0.08], TASR); Y("izKursun").dort([...k(r, i), g + y + h], [...k(r, i + 1), g + y + h], [...k(r10 - 0.1, i + 1), g + y + h + 0.05], [...k(r10 - 0.1, i), g + y + h + 0.05], [0, 0, 1, 0, 1, 1, 0, 1], [0.5, 0.5, 0.5]); }
    S.torna("izKursun", C, [[0.1, g + UC - 0.2], [0.05, g + UC + 0.1], [0.15, g + UC + 0.28], [0.05, g + UC + 0.46], [0.1, g + UC + 0.6], [0.02, g + UC + 1.1]], 12, [0.7, 0.68, 0.62]);
  }

  /* ---------- Türbe odası ---------- */
  function ic() {
    const HD = 7.9, K = [[XK, YD], [XK, YB], [XI, YB], [XI, YD]], mx = (XK + XI) / 2, RK = 3.2, HK2 = 9.7; Y("icIzYer").duz(K.map(([a, b]) => P(a, b)), null, g + 0.02, B, 2.6); Y("icIzYer").duz([P(XI - 0.01, -0.95), P(XF + 0.3, -0.95), P(XF + 0.3, -0.05), P(XI - 0.01, -0.05)], null, g + 0.145, [1.1, 1.1, 1.1]);
    const kib = F(XK, YD, XK, YB), kuz = F(XI, YB, XI, YD), dog = F(XI, YD, XK, YD), bat = F(XK, YB, XI, YB), TR = [0.86, 0.83, 0.79]; // yüzler odaya bakar
    const alt = [-2.25, 2.25].map((x) => goz(x, 0.85, 1.15, 0.45, 0.62)), maz = [-2.35, 2.35].map((x) => [x, dortN(x - 0.16, x + 0.16, 6.05, 6.7)]);
    kib.yuzey("icIzTas", sekilN(dortN(-kib.l / 2, kib.l / 2, 0, HD), [goz(0, 0.79, 2.05, 0.95, 0.12).reverse(), ...alt.map((q) => q.slice().reverse()), ...maz.map((q) => q[1].slice().reverse())]), 0, 0.25, TR); for (const q of alt) { yanak(kib, "icIzTas", [...q, q[0]], 0, -0.6, TR); kib.yuzey("icIzGun", sekilN(q), -0.6, 0.25); const x = (q[0][0] + q.at(-1)[0]) / 2; for (const u of [-0.42, 0, 0.42]) kib.kutu("icIzAhsap", x + u, 0.62, -0.56, 0.05, 1.4, 0.05); kib.kutu("icIzAhsap", x, 1.15, -0.56, 0.85, 0.05, 0.05); }
    for (const [x, q] of maz) { yanak(kib, "icIzTas", [...q, q[0]], 0, -0.7, TR); kib.dik("icIzGun", x - 0.16, x + 0.16, 6.05, 6.7, -0.7); // üstünde istiridye yivli küçük sağır niş
      const n = 14; for (let i = 0; i < n; i++) { const a = PI * (i / n), b = PI * ((i + 1) / n), z = i % 2 ? 0.05 : 0.015, y = i % 2 ? 0.015 : 0.05, R = 0.52; Y("icIzTasD").dort(kib.V(x + 0.1 * Math.cos(a), 6.78 + 0.1 * Math.sin(a), 0.02), kib.V(x + 0.1 * Math.cos(b), 6.78 + 0.1 * Math.sin(b), 0.02), kib.V(x + R * Math.cos(b), 6.78 + R * 1.15 * Math.sin(b), y), kib.V(x + R * Math.cos(a), 6.78 + R * 1.15 * Math.sin(a), z), [0, 0, 1, 0, 1, 1, 0, 1], i % 2 ? [1, 1, 1] : [0.86, 0.86, 0.86]); } }
    for (const q of [dog, bat]) q.yuzey("icIzTas", sekilN(dortN(-q.l / 2, q.l / 2, 0, HD)), 0, 0.25, TR);
    { const kd = dortN(-0.42, 0.42, 0.14, 2.04), pn = [-1, 1].map((e) => dortN(e * 2.08 - 0.47, e * 2.08 + 0.47, 0.62, 2.23)); kuz.yuzey("icIzTas", sekilN(dortN(-kuz.l / 2, kuz.l / 2, 0, HD), [kd, ...pn].map((q) => q.slice().reverse())), 0, 0.25, TR); for (const q of [kd, ...pn]) yanak(kuz, "icIzTas", [...q, q[0]], 0, -0.4, TR); for (const e of [-1, 1]) { const x = e * 2.08; kuz.dik("icIzGun", x - 0.47, x + 0.47, 0.62, 2.23, -0.42, [0, 0, 1, 1], [0.55, 0.52, 0.48]); for (const u of [-0.44, 0, 0.44]) kuz.kutu("icIzAhsap", x + u, 0.62, -0.38, 0.09, 1.61, 0.05); for (const y of [0.62, 1.36, 2.15]) kuz.kutu("icIzAhsap", x, y, -0.38, 0.94, 0.08, 0.05); } }
    // Köşelerden daireye tuğla üçgenler, halka ve kubbe
    { const hx = (XI - XK) / 2, hy = (YB - YD) / 2, N = 64, kare = (t) => { const c = Math.cos(t), s = Math.sin(t), q = Math.min(hx / Math.abs(c || 1e-9), hy / Math.abs(s || 1e-9)); return [q * c, q * s]; }, Q = (x, y, h) => W(mx + x, TB[1] + y, h), Yt = Y("icIzTugla"), sr = 6, nk = (i, j) => { const t = (i / N) * 2 * PI, k = j / sr, [a, b] = kare(t), e = k ** 0.8; return Q(a + (RK * Math.cos(t) - a) * e, b + (RK * Math.sin(t) - b) * e, HD + (HK2 - HD) * k ** 0.85); };
      for (let i = 0; i < N; i++) for (let j = 0; j < sr; j++) { const u = (i / N) * 11; Yt.dort(nk(i + 1, j), nk(i, j), nk(i, j + 1), nk(i + 1, j + 1), [u + 11 / N, j * 0.17, u, j * 0.17, u, (j + 1) * 0.17, u + 11 / N, (j + 1) * 0.17], kar([0.8, 0.74, 0.7], 0.86 + 0.14 * Math.abs(Math.cos((i / N) * 4 * PI)))); }
      const D = 12, h2 = HK2 + 0.12, dm = (i, j) => { const t = (i / N) * 2 * PI, e = (j / D) * (PI / 2); return Q(RK * 0.985 * Math.cos(e) * Math.cos(t), RK * 0.985 * Math.cos(e) * Math.sin(t), h2 + 2.9 * Math.sin(e)); }; for (let i = 0; i < N; i++) { const t0 = (i / N) * 2 * PI, t1 = ((i + 1) / N) * 2 * PI, a = (r, t, h) => Q(r * Math.cos(t), r * Math.sin(t), h); Yt.dort(a(RK - 0.06, t1, HK2 - 0.06), a(RK - 0.06, t0, HK2 - 0.06), a(RK - 0.06, t0, h2), a(RK - 0.06, t1, h2), [0, 0, 0.12, 0, 0.12, 0.09, 0, 0.09], [1.2, 1.12, 1.04]); Yt.dort(a(RK + 0.05, t1, HK2 - 0.06), a(RK + 0.05, t0, HK2 - 0.06), a(RK - 0.06, t0, HK2 - 0.06), a(RK - 0.06, t1, HK2 - 0.06), [0, 0, 0.12, 0, 0.12, 0.05, 0, 0.05], [0.8, 0.8, 0.8]); for (let j = 0; j < D; j++) Yt.dort(dm(i + 1, j), dm(i, j), dm(i, j + 1), dm(i + 1, j + 1), [((i + 1) / N) * 10, j * 0.2, (i / N) * 10, j * 0.2, (i / N) * 10, (j + 1) * 0.2, ((i + 1) / N) * 10, (j + 1) * 0.2], [0.6, 0.54, 0.5]); } }
    mihrap(kib); SAN.forEach(sanduka); levhaSehpa();
  }
  /* Oymalı taş mihrap: geniş yıldız bordürü, ince kırmızı silme, mukarnas başlı niş */
  const dar = (s) => { const g = (v) => v.getPoints(1).map((p) => [p.x * 0.84, p.y]); return sekilN(g(s), s.holes.map(g)); };
  function mihrap(f) {
    const f0 = f; f = { ...f0, V: (x, y, zz) => f0.V(x * 0.84, y, zz), at: (x, zz) => f0.at(x * 0.84, zz), kutu: (ad, x, y, zz, L, ...q) => f0.kutu(ad, x * 0.84, y, zz, L * 0.84, ...q), dik: (ad, a, b, ...q) => f0.dik(ad, a * 0.84, b * 0.84, ...q), yuzey: (ad, s, ...q) => f0.yuzey(ad, dar(s), ...q) };
    const hw = 1.32, HM = 4.7, z = 0.1, oy = (x0, x1, y0, y1, zz, r = B) => f.dik("icIzOyma", x0, x1, y0, y1, zz, [x0 * 2, y0 * 2, x1 * 2, y1 * 2], r), D = (x, y, zz, L, h, k, r = [0.72, 0.7, 0.68]) => f.kutu("icIzTasD", x, y, zz, L, h, k, r);
    D(0, 0, z / 2, 2 * hw + 0.36, 0.16, 0.4); for (const e of [-1, 1]) { D(e * (hw + 0.07), 0.16, z / 2 + 0.02, 0.16, HM - 0.16, 0.16, [0.6, 0.57, 0.54]); oy(e < 0 ? -hw : 0.78, e < 0 ? -0.78 : hw, 0.16, HM - 0.55, z); f.kutu("icIzKirmizi", e * 0.755, 0.16, z, 0.045, HM - 0.98, 0.05); D(e * 0.69, 0.16, z, 0.09, HM - 1.06, 0.07, [0.8, 0.78, 0.75]); oy(e < 0 ? -0.65 : 0.5, e < 0 ? -0.5 : 0.65, 0.16, HM - 1.6, z - 0.02); }
    D(0, HM - 0.08, z / 2 + 0.02, 2 * hw + 0.3, 0.16, 0.18, [0.6, 0.57, 0.54]); oy(-hw, hw, HM - 0.82, HM - 0.08, z); f.kutu("icIzKirmizi", 0, HM - 0.86, z, 1.55, 0.045, 0.05); D(0, HM - 0.93, z, 1.47, 0.07, 0.07, [0.8, 0.78, 0.75]); oy(-0.65, 0.65, HM - 1.3, HM - 0.93, z - 0.03, [1.1, 1.06, 1]); f.kutu("icIzKirmizi", 0, HM - 1.34, z - 0.02, 1.3, 0.035, 0.04);
    // niş: kemerli ağız, içte üç kenarlı oyuk ve kademeli mukarnas
    const w = 0.42, n = goz(0, 2 * w, 2.05, 0.9, 0.16); f.yuzey("icIzOyma", sekilN(dortN(-0.65, 0.65, 0.16, HM - 1.34), [n.slice().reverse()]), z - 0.025, 2, [0.94, 0.92, 0.9]); halka(f, "icIzTasD", n, 0.07, z + 0.01, [0.75, 0.72, 0.7], 0.04); const p = [[-w, 0], [-0.26, -0.34], [0.26, -0.34], [w, 0]]; for (let i = 1; i < 4; i++) Y("icIzTasD").dort(f.V(p[i - 1][0], 0.16, p[i - 1][1] + z - 0.03), f.V(p[i][0], 0.16, p[i][1] + z - 0.03), f.V(p[i][0], 2.1, p[i][1] + z - 0.03), f.V(p[i - 1][0], 2.1, p[i - 1][1] + z - 0.03), [0, 0, 1, 0, 1, 1, 0, 1], [0.8, 0.77, 0.72]);
    { const q = goz(0, 0.94, 2.05, 0.95, 0.12); f.yuzey("icIzTasD", sekilN(q), -0.42, 1, [0.5, 0.47, 0.44]); yanak(f, "icIzTasD", q, z - 0.03, -0.42, [0.6, 0.57, 0.53]); } // nişin arkası
    // mukarnas: her sırada sivri ağızlı küçük gözler, üst sıra içeri çekilir
    const kt = 5; for (let k = 0; k < kt; k++) { const q = (v) => 1 - (v / kt) ** 1.5 * 0.92, a = q(k), c1 = q(k + 1), y0 = 2.08 + k * 0.17, y1 = y0 + 0.17, m = Math.max(2, 6 - k), N = 6, V = (u, s, y, ek = 0) => { const X = u * w * s; return f.V(X, y, z - 0.03 - 0.36 * s * Math.sqrt(Math.max(0, 1 - (X * 0.999 / (w * s)) ** 2)) + ek); }, uv = [0, 0, 1, 0, 1, 1, 0, 1], t0 = 0.95 + 0.04 * k;
      for (let i = 0; i < m; i++) for (let j = 0; j < N; j++) { const U = (v) => -1 + (2 * (i + v)) / m, v0 = j / N, v1 = (j + 1) / N, ks = (v) => 0.02 + 0.13 * (1 - Math.abs(2 * v - 1) ** 1.7), dr = (v) => -0.055 * Math.sqrt(Math.max(0, 1 - (2 * v - 1) ** 2)), sl = (v) => c1 / a + (1 - c1 / a) * 0.12, A = U(v0), Bu = U(v1); void sl;
        Y("icIzTasD").dort(V(A, a, y0, dr(v0)), V(Bu, a, y0, dr(v1)), V(Bu, a, y0 + ks(v1), dr(v1) * 0.35), V(A, a, y0 + ks(v0), dr(v0) * 0.35), uv, kar([0.62, 0.59, 0.55], 0.75 + 0.4 * v0));
        Y("icIzTasD").dort(V(A, a, y0 + ks(v0), 0.012), V(Bu, a, y0 + ks(v1), 0.012), V(Bu, c1, y1, 0.012), V(A, c1, y1, 0.012), uv, [t0, t0 * 0.97, t0 * 0.92]); } }
    // zincirli pirinç kandil
    cubuk(S, "icIzTasD", f.V(0, 2.12, z - 0.2), f.V(0, 1.62, z - 0.2), 0.006, [0.3, 0.28, 0.26], 5); S.torna("icIzAltin", f.at(0, z - 0.2), [[0.012, g + 1.4], [0.03, g + 1.43], [0.055, g + 1.5], [0.03, g + 1.56], [0.045, g + 1.62]], 12, B);
    for (const e of [-1, 1]) S.torna("icIzTasD", f.at(e * 0.46, z), [[0.055, g + 0.16], [0.04, g + 0.26], [0.04, g + 1.9], [0.07, g + 2.02], [0.07, g + 2.08]], 10, [0.72, 0.52, 0.47]);
    for (const e of [-1, 1]) { f.kutu("icIzOyma", e * 0.5, 2.06, z, 0.17, 0.2, 0.13, [0.95, 0.72, 0.66]); f.kutu("icIzOyma", e * 0.48, 1.96, z, 0.12, 0.1, 0.11, [0.85, 0.64, 0.58]); }
  }
  /* Sandukalar: boyları doğu-batı doğrultusunda */
  function sanduka([X, Yy, L, w, h, tur]) {
    const sy = tur === "s" || tur === "e", c = (p, q, z) => W(X + p, Yy + q, z);
    // Kesik piramit: alt yarı ölçü, üst yarı ölçü; kob: kobaltlı mozaik
    const kz = (x0, y0, z0, x1, y1, z1, ad = sy ? "icIzSiyah" : "icIzAltigen", r = B, kob = 0) => { const k = sy ? 0.5 : 0.9, kv = sy ? 1 : 0.9, u0 = sy ? kob * 0.5 : 0, A = [[-x0, -y0], [x0, -y0], [x0, y0], [-x0, y0]], U = [[-x1, -y1], [x1, -y1], [x1, y1], [-x1, y1]], parca = (p, q, s, t, l, e, v0) => { // yarım dokuyu aşmayan dilimler
        const m = sy ? Math.max(1, Math.ceil(l)) : 1, ar = (a, b, f) => a.map((v, i) => v + (b[i] - v) * f); for (let i = 0; i < m; i++) { const f0 = i / m, f1 = (i + 1) / m; Y(ad).dort(ar(p, q, f0), ar(p, q, f1), ar(s, t, f1), ar(s, t, f0), [u0, v0, u0 + (l / m) * k, v0, u0 + (l / m) * k, v0 + e, u0, v0 + e], r); } };
      for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, l0 = Math.hypot(A[j][0] - A[i][0], A[j][1] - A[i][1]); parca(c(...A[i], z0), c(...A[j], z0), c(...U[i], z1), c(...U[j], z1), l0, Math.hypot(z1 - z0, x0 - x1) * kv, z0 * kv); } parca(c(...U[0], z1), c(...U[3], z1), c(...U[1], z1), c(...U[2], z1), 2 * y1, 2 * x1 * kv, 0); };
    // Üstü köşeli, uzun prizma gövde
    const pah = (x, y, z0, z1, t) => { const ad = "icIzAltigen", q = [[-x, z0], [-x, z0 + (z1 - z0) * 0.55], [-t, z1], [t, z1], [x, z0 + (z1 - z0) * 0.55], [x, z0]]; let u = 0; for (let i = 1; i < 6; i++) { const [a, z] = q[i - 1], [b, w1] = q[i], l = Math.hypot(b - a, w1 - z) * 0.9; Y(ad).dort(c(a, -y, z), c(a, y, z), c(b, y, w1), c(b, -y, w1), [0, u, 1.8 * y, u, 1.8 * y, u + l, 0, u + l], B); u += l; } for (const s of [-y, y]) for (let i = 1; i < 5; i++) { const [a, z] = q[i], [b, w1] = q[i + 1] ?? q[0]; if (i < 5) Y(ad).dort(c(q[0][0], s, q[0][1]), c(a, s, z), c(b, s, w1), c((q[0][0] + b) / 2, s, (q[0][1] + w1) / 2), [q[0][0], q[0][1], a, z, b, w1, (q[0][0] + b) / 2, (q[0][1] + w1) / 2].map((v) => v * 0.9 + 1), B); } };
    const a = w / 2, b = L / 2, BZ = [1.05, 1.03, 1], kaide = () => { S.kutu("icIzKagit", P(X, Yy), [Math.cos(YON), Math.sin(YON)], g + 0.02, w + 0.12, L + 0.12, h - 0.06, BZ); S.kutu("icIzKagit", P(X, Yy), [Math.cos(YON), Math.sin(YON)], g + h - 0.05, w + 0.04, L + 0.04, 0.05, BZ); };
    if (tur === "s") { kz(a, b, 0.02, a, b, h); kz(a, b, h, a * 0.62, b * 0.86, h + 0.13, undefined, B, 1); kz(a * 0.6, b * 0.85, h + 0.12, a * 0.4, b * 0.79, h + 0.32, undefined, B, 1); }
    else if (tur === "e") { kz(a, b, 0.02, a, b, h); kz(a * 0.8, b * 0.92, h, a * 0.78, b * 0.91, h + 0.1); }
    else if (tur === "t") { kz(a, b, 0.02, a, b, h); kz(a * 0.62, b * 0.88, h, a * 0.56, b * 0.86, h + 0.14); }
    else if (tur === "b") { kz(a, b, 0.02, a, b, h); kz(a * 0.86, b * 0.93, h, a * 0.84, b * 0.92, h + 0.12); }
    else if (tur === "g") { kz(a, b, 0.02, a, b, h); pah(a * 0.8, b * 0.96, h, h + a * 1.15, a * 0.34); }
    else if (tur === "c") { kaide(); pah(a, b, h, h + a * 1.45, a * 0.42); }
    else kz(a, b, 0.02, a, b, h), kz(a, b, h, a * 0.24, b * 0.94, h + 0.2);
  }
  // Doğu duvarının önünde ahşap sehpada çerçeveli levha: yazısı fotoğrafta tam seçilmediği için kâğıdı boş
  function levhaSehpa() {
    const f = F(-24.55, -3.7, -25.0, -3.62), w = 0.31, hh = 0.78, V = (x, y, z) => f.V(x, y, z), ey = (y) => -0.12 * (y - 0.7); f.dik("icIzAltin", -w - 0.05, w + 0.05, 0.92, 0.92 + hh, 0);
    f.dik("icIzLacivert", -w, w, 0.97, 0.87 + hh, 0.012); f.dik("icIzKagit", -w + 0.085, w - 0.085, 1.055, 0.785 + hh, 0.018, [0, 0, 1, 1], B); for (const [x, y, L, h] of [[0, 0.92, 2 * w + 0.12, 0.05], [0, 0.87 + hh, 2 * w + 0.12, 0.05], [-w - 0.03, 0.92, 0.05, hh], [w + 0.03, 0.92, 0.05, hh]]) f.kutu("icIzAltin", x, y, 0.02, L, h, 0.05);
    for (let i = 1; i < 6; i++) f.kutu("icIzLacivert", 0, 1.055 + (i * (hh - 0.27)) / 6, 0.019, 2 * w - 0.24, 0.004, 0.002); void ey;
    for (const [p, q] of [[V(-0.2, 0.92, 0), V(-0.3, 0.02, 0.1)], [V(0.2, 0.92, 0), V(0.3, 0.02, 0.1)], [V(0, 1.05, -0.05), V(0, 0.02, -0.12)], [V(-0.26, 0.4, 0.06), V(0.26, 0.4, 0.06)], [V(-0.34, 0.9, 0.05), V(0.34, 0.9, 0.05)]]) cubuk(S, "icIzAhsap", p, q, 0.017, [1.4, 1.35, 1.2], 6);
  }
  return o;
}

function canli(o, K, sahne) {
  const M = izMalzeme(), g = o.g, isik = new THREE.SpotLight("#fff3e0", 0, 18, 1.2, 0.8, 1.4), c = o.P(-22, 1.6), h = o.P(-24.2, -0.6); isik.position.set(c[0], g + 7.4, -c[1]); isik.target.position.set(h[0], g, -h[1]); isik.castShadow = true; isik.shadow.mapSize.set(1024, 1024); isik.shadow.camera.near = 0.8; isik.shadow.camera.far = 13; isik.shadow.bias = -0.0015; isik.shadow.normalBias = 0.02; isik.shadow.radius = 4; K.add(isik, isik.target);
  const L = [["#f6f1e6", o.P(-23.6, -0.5), 5.2, 10.5, 15], ["#fff0dc", o.P(-22, -0.5), 2.7, 3.2, 6]].map(([r, q, y, k, m]) => { const l = new THREE.PointLight(r, 0, m, 1.35); l.position.set(q[0], g + y, -q[1]); l.userData.k = k; K.add(l); return l; });
  return {
    isik, dolgu: L[0], icerde(x, y, z) { const [X, Y] = o.XY(x, y); return z > g - 0.5 && z < g + 13 && ((X < XI && X > XK && Y > YD && Y < YB) || (X >= XI && X < XF + 0.1 && Math.abs(Y - TB[1]) < 0.44)); },
    zaman(z) { const e = z.gece > 0.7 ? 1.3 : z.gece > 0.1 ? 1.15 : 1; isik.userData.g = 13 * e; for (const l of L) l.userData.g = l.userData.k * e; M.icIzGun.emissiveIntensity = z.gece > 0.7 ? 0.03 : 1.3; },
    yak(a) { isik.intensity = a ? isik.userData.g ?? 16 : 0; for (const l of L) l.intensity = a ? l.userData.g ?? l.userData.k : 0; },
    ortam() { const rt = (this.rt ||= new THREE.WebGLCubeRenderTarget(128, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter })), kam = (this.kam ||= new THREE.CubeCamera(0.15, 80, rt)), q = o.P(-23.4, -0.7); kam.position.set(q[0], g + 2.6, -q[1]); sahne.s.add(kam); const Q = Object.entries(M).filter(([a, m]) => a.startsWith("icIz") && m.isMaterial).map((v) => v[1]); for (let i = 0; i < 2; i++) { kam.update(sahne.g, sahne.s); const p = sahne.pm.fromCubemap(rt.texture); for (const m of Q) { m.envMap = p.texture; m.envMapIntensity = i ? 1 : 0.9; m.needsUpdate = !this.pm1; } this.pm0?.dispose(); this.pm0 = p; } this.pm1 = true; sahne.s.remove(kam); }
  };
}
