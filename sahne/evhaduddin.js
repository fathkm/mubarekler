// EVHADÜDDÎN-İ KİRMÂNÎ TÜRBESİ (Konya, Musalla Mezarlığı): moloz taştan alçak küp gövde, üçgen tuğla çıkıntılı kubbe, çevresinde alçak duvar.
// Dayanak: Commons'taki altı fotoğraf (CC BY-SA 4.0). Ölçüler kapı boyundan ve telefon kamerasının görüş açısından çıkarıldı.
// Kapının baktığı yön hiçbir kaynakta yazmıyor; öndeki mezar taşlarının yüzünden hareketle batı-güneybatı alındı (tahmin). İç mekânın fotoğrafı yoktur, ziyaret kapıda biter.
// Yerel eksen P(u, v): u kapıya bakana göre sağa, v içeriye doğru; (0, 0) yapının ortası.
import { B } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { duzM, donelM, profil, ag, ot } from "./uc-kumbetler-orgu.js";
import { moloz } from "./evhaduddin-orgu.js";
import { evMalzeme, A, R } from "./evhaduddin-doku.js";
import { cevre30, YES } from "./cevre30.js";
import { renkAyar } from "./renk31.js";

const PI = Math.PI, kar = (c, k) => c.map((v) => v * k), AZ = (250 * PI) / 180, UV = [0, 0, 1, 0, 1, 1, 0, 1];
const KP = { w: 0.95, h: 1.56, y: 0.1 };

export function evhaduddin(S) {
  const kay = S.t?.kay || [0, 0], C = [-kay[0], -kay[1]], g = S.ham(...C), r = rasgele(1237), cep = !!S.cep, n = [Math.sin(AZ), Math.cos(AZ)], t = [-n[1], n[0]];
  const P = (u, v) => [C[0] + t[0] * u - n[0] * v, C[1] + t[1] * u - n[1] * v], W = (u, v, h) => [...P(u, v), g + h], uv = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * t[0] + Y * t[1], -(X * n[0] + Y * n[1])]; }, Y = (ad) => S.b(ad), sec = (L) => L[(r() * L.length) | 0], dk = (u0, u1, v0, v1) => [P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)];
  const { orgu } = moloz(S, r, "evTas"), { tas } = moloz(S, r, "evTugla");
  const X1 = A.AX + A.SR, V1 = A.AD + A.SR, NW = 1.08, ND = 0.42; // çevre duvarı ve kapı önündeki çıkıntısı
  const o = {
    P, W, T: P, merkez: C, yari: 4.6, on: n, tepe: A.TEP, vakit: "ogle", insanOto: 0, duz: [15, 30], hedefKay: [0, 0], dolu: [dk(-A.AX, A.AX, -A.AD, A.AD)], engeller: [], sil: (b) => Math.hypot(b.m[0] - C[0], b.m[1] - C[1]) < 6,
    alan: [["toprak", dk(-4.86, X1 + 0.7, -V1 - 10.5, V1 + 1.6)], ["andezitZ", [P(-6.9, -13), P(-4.9, -13), P(-4.75, 0), P(-4.9, 9), P(-7.1, 9), P(-6.8, 0)]]],
    agac: [["cam", ...P(-8.6, 8.2), 0.8], ["cam", ...P(7.6, 9.4), 0.95], ["cam", ...P(1.5, 12.5), 0.85], ["servi", ...P(-3.6, 13), 0.85], ["cam", ...P(-10.6, 1.5), 0.75], ["servi", ...P(12.4, 5.5), 0.8]],
    yayDar: [-12, 7], bakis: { u: [n[0] - t[0] * 0.36, n[1] - t[1] * 0.36], e: 0.05, d: 13.5 }, yuru: [...P(-0.6, -11), ...P(0, -5.2)], icMalzeme: () => evMalzeme(S.cep)
  };
  o.serbest = (x, y) => { const [u, v] = uv(x, y); return Math.abs(u) < X1 + 0.35 && v > -V1 - (Math.abs(u) < NW ? ND : 0) - 0.35 && v < V1 + 0.35 ? false : undefined; };
  o.yer = (x, y, h) => { const [u, v] = uv(x, y), d = Math.hypot(Math.max(0, Math.abs(u) - 7), Math.max(0, Math.abs(v) - 10)), k = Math.min(1, d / 15); return g + (h - g) * k * k * (3 - 2 * k); };
  o.ziyaret = () => [
    { yol: [W(-3.4, -13.5, 2.3), W(-2.2, -10.4, 1.75)], bak: W(0, 0, 2.3), ad: "Evhadüddîn-i Kirmânî", yazi: "Musalla Mezarlığı’nda, moloz taştan örülmüş alçak bir türbenin önündeyiz. Kitabesi yoktur. Yapım tekniğine göre 13. yüzyılın sonuna ya da 14. yüzyılın başına tarihlenir." },
    { yol: [W(-5.8, -7, 1.8), W(-6.2, -3.4, 2.1)], bak: W(-0.6, -0.4, 3.5), ad: "Tuğla kubbe", yazi: "Kubbeyi saran tuğla sıraları yer yer dışarı taşar. İki sıra hâlinde dizilen küçük üçgen çıkıntıların her biri birbirine yaslanmış iki tuğladan yapılmıştır." },
    { yol: [W(-6.6, 1.5, 1.8), W(-6.2, 4.4, 1.8)], bak: W(-2.6, 0.6, 1.5), ad: "Moloz taş duvar", yazi: "Duvarlarda kahverengi ve pembemsi taşlar açık renkli harçla örülmüştür. Yapının çevresini alçak bir duvar dolanır; türbe bugünkü mezarlık zemininden biraz aşağıda kalır." },
    { yol: [W(-3.5, -7.6, 1.75), W(0, -7.4, 1.72), W(-0.6, -6.6, 1.7)], bak: W(0, -3.2, 1.45), ad: "Kapının önünde", yazi: "Farsça rubâîleriyle tanınan Evhadüddîn, Anadolu’yu uzun yıllar dolaştı. Bağdat’ta vefat ettiği bilindiğinden buradaki yer makam olmalıdır. Kapının üstündeki levhada 1237 yazar." },
    { yol: [W(0.1, -5.9, 1.66)], bak: W(0, -3.2, 1.05), ad: "Huzurda", yazi: "Türbenin içini gösteren serbest bir fotoğraf bulunamadığı için ziyaret kapıda tamamlanır. Burada ayakta, sessizce Fâtiha okunur." }
  ];
  o.bakisSec = () => { o.bakis.d = globalThis.innerWidth < globalThis.innerHeight * 0.8 ? 17.5 : 13.5; }; // dar telefon ekranında yapının tamamı sığsın
  o.insan = () => { const a = P(2.3, -6.2), b = P(5.2, -5.6); return [[...a, g, P(0.4, -3), "dua", "amca", 1], [...b, g, P(-1, 0), "bagli", "ceketli", 1]]; };
  const YZ = [[AZ, A.AD, A.AX], [AZ + PI / 2, A.AX, A.AD], [AZ + PI, A.AD, A.AX], [AZ - PI / 2, A.AX, A.AD]].map(([a, d, l]) => [duzM(C, a, d, g), l]);
  o.yap = () => { duvarlar(); kapi(); sacak(); kubbe(); cevreDuvar(); hazire(); }; // Çevre (30. tur): yalnız fotoğraflarda görülen parçalar
  o.agac = [...(o.agac || []), ["cam", 8.6, 6.8, 0.8], ["cam", 9.8, -6.0, 0.85], ["cam", 6.0, 10.8, 0.75], ["cam", 11.4, 0.8, 0.8]]; renkAyar(o, { evTas: [0.912, 0.851, 0.791], evHarc: [0.85, 0.85, 0.85] }); // 31. tur: fotoğraftan ölçülen renk
  return cevre30(S, o, (A) => {
    // Kümbetin ardındaki sık, koyu çamlar; kuru ot ve dökük yaprak
    A.dokuk([-7.6, 0.4], 3.4, 420); for (const [x, y] of [[-6.2, 3.0], [-7.6, -2.6], [-5.4, -4.4], [-8.6, 1.8]]) A.kilic([x, y], { H: 0.16, n: 18, K: ["#8a7650", "#77643f", "#9b875c", "#6a5a3b"].map(A.renk) });
  });

  /* ================= Moloz duvarlar ================= */
  function harcYuz(M, L, h0, h1, bos) { const m = 8; for (let j = 0; j < m; j++) { const a = h0 + ((h1 - h0) * j) / m, b = h0 + ((h1 - h0) * (j + 1)) / m; Y("evHarc").dort(M(-L, a), M(L, a), M(L, b), M(-L, b), [-L / 4, a / 4, L / 4, a / 4, L / 4, b / 4, -L / 4, b / 4], kar(R.harc, 0.8 + 0.2 * (j / m))); void bos; } }
  function duvarlar() {
    YZ.forEach(([M, L], k) => { const bos = k ? [] : [[-0.98, 0.95, -0.3, KP.y + KP.h], [-0.86, 0.86, KP.y + KP.h, KP.y + KP.h + 0.07]];
      if (k) harcYuz(M, L, -0.3, A.H); else { const D = (a, b, c, e) => Y("evHarc").dort(M(a, c), M(b, c), M(b, e), M(a, e), [a / 4, c / 4, b / 4, c / 4, b / 4, e / 4, a / 4, e / 4], R.harc), w = KP.w / 2; D(-L, -w, -0.3, A.H); D(w, L, -0.3, A.H); D(-w, w, KP.y + KP.h, A.H); }
      orgu(M, L, -0.06, A.H, { bos, renkler: k ? R.tas.map((c) => [c[0] * 0.94, c[1] * 0.86, c[2] * 0.76]) : R.tas, boy: k ? [0.1, 0.25] : [0.085, 0.2], ara: k ? [0.006, 0.016] : [0.009, 0.022], kab: 0.034, tasma: k ? [0.008, 0.03] : [0.005, 0.02], en: k ? 0.95 : 1.2, ton: (h) => (h < 0.35 ? 0.86 : 1) }); });
  }
  function kapi() {
    const M = YZ[0][0], w = KP.w / 2, y0 = KP.y, y1 = KP.y + KP.h, kt = (ad, a, b, c, e, z0, z1, rk) => { const q = [[a, c], [b, c], [b, e], [a, e]]; q.forEach((p, i) => { const s = q[(i + 1) % 4]; Y(ad).dort(M(...p, z0), M(...s, z0), M(...s, z1), M(...p, z1), [0, 0, 0.3, 0, 0.3, 0.05, 0, 0.05], kar(rk, i === 0 ? 0.7 : 0.9)); }); Y(ad).dort(...q.map((p) => M(...p, z1)), q.flatMap(([u, h]) => [u, h]), rk); };
    // Tek parça söveler: soldaki kısa, üstünde küçük taş
    const bl = (a, b, c, e, rk) => { tas(M, [[a, c], [b, c], [b, e], [a + 0.05, e], [a, e - 0.05]], 0.035, rk); for (const u of [a, b]) if (Math.abs(u) <= w + 0.01) Y("evTas").dort(M(u, c, 0.02), M(u, c, -0.24), M(u, e, -0.24), M(u, e, 0.02), [0, 0, 0.07, 0, 0.07, 0.4, 0, 0.4], kar(rk, 0.8)); };
    bl(-0.97, -w, 0, 1.36, R.pembe[0]); bl(-0.88, -0.56, 1.42, 1.53, R.tas[2]); bl(w, 0.94, -0.02, y1, R.pembe[1]);
    kt("evMermer", -0.86, 0.84, y1, y1 + 0.115, -0.22, 0.05, R.lento); kt("evMermer", -w, w, y0 - 0.12, y0, -0.24, 0.02, R.mermer[0]); kt("evMermer", -0.6, 0.62, -0.1, 0.06, 0, 0.62, R.mermer[2]);
    // Kapı: üstte bir, ortada iki, altta bir tabla
    const z = -0.17, c = R.ahsap; kt("evAhsap", -w, w, y0, y1, z - 0.05, z, kar(c, 0.55)); for (const [a, b, e, f] of [[-w, -w + 0.12, y0, y1], [w - 0.12, w, y0, y1], [-w, w, y0, y0 + 0.13], [-w, w, y1 - 0.11, y1], [-w, w, y1 - 0.45, y1 - 0.37], [-w, w, y0 + 0.36, y0 + 0.44], [-0.045, 0.045, y0 + 0.4, y1 - 0.4]]) kt("evAhsap", a, b, e, f, z, z + 0.032, c); for (const [a, b, e, f] of [[-0.32, 0.32, y1 - 0.34, y1 - 0.14], [-0.32, -0.08, y0 + 0.48, y1 - 0.49], [0.08, 0.32, y0 + 0.48, y1 - 0.49], [-0.32, 0.32, y0 + 0.17, y0 + 0.33]]) kt("evAhsap", a, b, e, f, z, z + 0.018, kar(c, 1.12));
    kt("evDuz", -w + 0.035, -w + 0.075, y0 + 0.68, y0 + 0.9, z + 0.03, z + 0.04, [0.09, 0.08, 0.07]); cubuk(S, "evDuz", M(-w + 0.055, y0 + 0.82, z + 0.06), M(-w + 0.17, y0 + 0.82, z + 0.06), 0.01, [0.1, 0.09, 0.08], 6);
    const lv = (ad, a, b, e, f, d) => { kt("evDuz", a, b, e, f, 0, d, [0.75, 0.76, 0.75]); Y(ad).dort(M(a, e, d + 0.004), M(b, e, d + 0.004), M(b, f, d + 0.004), M(a, f, d + 0.004), UV, B); }; lv("evLevha", -0.36, 0.36, y1 + 0.135, y1 + 0.555, 0.05); lv("evNo", 0.65, 0.86, y1 - 0.24, y1 - 0.12, 0.05);
  }
  function sacak() { // koyu taş saçak: ince oluklu alın
    const p = 0.13; YZ.forEach(([M, L]) => { const kes = [[0, 0], [0.02, 0.04], [0.03, p], ...(cep ? [] : [[0.055, p], [0.06, p - 0.012], [0.07, p - 0.012], [0.075, p], [0.1, p], [0.105, p - 0.012], [0.115, p - 0.012], [0.12, p]]), [0.16, p], [0.175, -0.5]].map(([e, d]) => [e, d, d < 0 ? 0.85 : d === p ? 1 : 0.7]); const m = Math.round((2 * L) / 0.95); for (let i = 0; i < m; i++) { const a = -L + (2 * L * i) / m, b = -L + (2 * L * (i + 1)) / m; const c = kar(sec(R.sacak), 0.85 + r() * 0.3); const q = (i ? 0.003 : -p), s = (i < m - 1 ? 0.003 : -p); for (let k = 1; k < kes.length; k++) { const f = kes[k - 1], h = kes[k], ga = (d) => (i ? a + q : a - Math.max(-0.5, d)), gb = (d) => (i < m - 1 ? b - s : b + Math.max(-0.5, d)); Y("evTas").dort(M(ga(f[1]), A.H + f[0], f[1]), M(gb(f[1]), A.H + f[0], f[1]), M(gb(h[1]), A.H + h[0], h[1]), M(ga(h[1]), A.H + h[0], h[1]), [a / 4, f[0], b / 4, f[0], b / 4, h[0], a / 4, h[0]], kar(c, h[2])); } } });
    S.b("evHarc").duz(dk(-A.AX, A.AX, -A.AD, A.AD).reverse(), null, g + A.H + 0.17, kar(R.harc, 0.7));
  }
  /* ================= Kubbe: taşan tuğla sıraları, iki halka üçgen çıkıntı ================= */
  function kubbe() {
    const N = 40, K = Array.from({ length: N + 1 }, (_, i) => { const a = (i / N) * (PI / 2); return [Math.max(0.05, A.KR * Math.cos(a) ** 0.96), A.KB - 0.1 + (A.KH + 0.1) * Math.sin(a) ** 1.02]; }), M = donelM(C, K, g), sr = cep ? 0.15 : 0.096, m = Math.round(M.boy / sr), ds = M.boy / m; S.torna("evHarc", C, K.map(([q, h]) => [Math.max(0.01, q - 0.035), g + h - 0.02]), cep ? 32 : 64, R.tugHarc);
    for (let j = 0; j < m; j++) { const s0 = j * ds, s1 = s0 + ds, R0 = M.r((s0 + s1) / 2), y = s0 / M.boy; if (R0 < 0.16) continue; const n0 = Math.max(5, Math.round((2 * PI * R0) / (cep ? 0.42 : 0.33))), L = []; let T = 0; for (let i = 0; i < n0; i++) { const q = 0.7 + r() * 0.65; L.push(q); T += q; } let u = r() * 6.28; const sira = (r() - 0.35) * 0.02;
      for (const q of L) { const du = (q / T) * 2 * PI, a = u + 0.006 / R0, b = u + du - 0.006 / R0; u += du; const d = sira * 0.8 + (r() < 0.14 ? 0.015 + r() * 0.03 : r() * 0.016), ga = 0.014 + r() * 0.018, e = r() * 0.02 - 0.004, ust = Math.min(1, Math.max(0, (y - 0.3 + (r() - 0.5) * 0.5) * 2.6)), c0 = sec(R.tugAlt), c1 = sec(R.tugUst), c = c0.map((v, i) => (v + (c1[i] - v) * ust) * (0.88 + r() * 0.18)), nk = du * R0 > 0.4 || R0 < 0.6 ? 2 : 1;
        for (let z = 0; z < nk; z++) { const p = a + ((b - a) * z) / nk, w = a + ((b - a) * (z + 1)) / nk, V = (x, s, k) => M(x, s, k), uk = r(), X = [uk, y, uk + 0.07, y, uk + 0.07, y + 0.02, uk, y + 0.02]; Y("evTugla").dort(V(p, s0 + ga, d + e), V(w, s0 + ga, d + e), V(w, s1 - e, d), V(p, s1 - e, d), X, c); Y("evTugla").dort(V(p, s1 - e, d), V(w, s1 - e, d), V(w, s1 + 0.004, -0.035), V(p, s1 + 0.004, -0.035), X, kar(c, 0.95)); Y("evTugla").dort(V(p, s0 + ga, -0.035), V(w, s0 + ga, -0.035), V(w, s0 + ga, d + e), V(p, s0 + ga, d + e), X, kar(c, 0.55)); }
        for (const x of [a, b]) Y("evTugla").dort(M(x, s0 + ga, -0.03), M(x, s0 + ga, d + e), M(x, s1 - e, d), M(x, s1, -0.03), [0, 0, 0.02, 0, 0.02, 0.02, 0, 0.02], kar(c, 0.6)); } }
    // Üçgen çıkıntılar: birbirine yaslanmış iki tuğla, yatay olarak dışa uzanır
    for (const [k, y, f] of [[0, 0.33, 0], [1, 0.5, 0.5]]) for (let i = 0; i < 11; i++) { const a = ((i + f + 0.25) / 11) * 2 * PI + (r() - 0.5) * 0.06, s = y * M.boy, q = M.r(s), h0 = M.h(s) - 0.04, e = [Math.sin(-a), Math.cos(-a)], V = (u, h, d) => [C[0] + e[0] * (q + d) - e[1] * u, C[1] + e[1] * (q + d) + e[0] * u, g + h0 + h], w = 0.155, h = 0.135, T = 0.05, c = kar(sec(k ? R.tugUst : R.tugAlt), 0.85 + r() * 0.25), z0 = -0.28, z1 = 0.1 + r() * 0.05, eg = (r() - 0.5) * 0.02; for (const y1 of [-1, 1]) { const L = [[y1 * w, eg], [0, h], [0, h + T * 1.2], [y1 * (w + 0.045), eg]]; L.forEach((p, i2) => { const t2 = L[(i2 + 1) % 4]; Y("evTugla").dort(V(...p, z0), V(...t2, z0), V(...t2, z1), V(...p, z1), [0, 0, 0.06, 0, 0.06, 0.06, 0, 0.06], kar(c, i2 === 0 ? 0.5 : 0.95)); }); Y("evTugla").dort(...L.map((p) => V(...p, z1)), [0, 0, 0.05, 0, 0.05, 0.05, 0, 0.05], c); } Y("evTugla").dort(V(-w, 0, z1 - 0.09), V(w, 0, z1 - 0.09), V(0, h, z1 - 0.09), V(0, h, z1 - 0.09), [0, 0, 0.1, 0, 0.05, 0.05, 0.05, 0.05], kar(c, 0.6)); }
    // Tepe taşı ve kuru otlar
    S.torna("evTas", C, [[0.17, g + A.TEP - 0.06], [0.15, g + A.TEP + 0.05], [0.07, g + A.TEP + 0.13], [0.01, g + A.TEP + 0.15]], 9, R.tugUst[2]); const O = [[0.32, 0.25, 0.14], [0.26, 0.21, 0.13], [0.4, 0.33, 0.2]]; for (let i = 0; i < (cep ? 8 : 22); i++) { const a = r() * 6.28, s = M.boy * (0.62 + r() * 0.35); ot(Y("evOt"), M(a, s, 0.01), 0.16 + r() * 0.2, r, O, 4); }
  }
  /* ================= Yapıyı dolanan alçak duvar ve içindeki dar aralık ================= */
  function cevreDuvar() {
    const T = 0.24, K = [[-X1, -V1], [-NW, -V1], [-NW, -V1 - ND], [NW, -V1 - ND], [NW, -V1], [X1, -V1], [X1, V1 - 0.7], [X1 - 0.7, V1], [-X1, V1]]; S.duvarHat ||= []; const N = K.length, no = K.map((p, i) => { const a = K[(i + N - 1) % N], b = K[(i + 1) % N], f = (s, q) => { const l = Math.hypot(q[0] - s[0], q[1] - s[1]); return [-(q[1] - s[1]) / l, (q[0] - s[0]) / l]; }, x = f(a, p), y = f(p, b), k = 1 + x[0] * y[0] + x[1] * y[1]; return [(x[0] + y[0]) / k, (x[1] + y[1]) / k]; }), ic = K.map((p, i) => [p[0] + no[i][0] * T, p[1] + no[i][1] * T]);
    K.forEach((p, i) => { const j = (i + 1) % N, q = K[j], a = ic[i], b = ic[j], l = Math.hypot(q[0] - p[0], q[1] - p[1]), m = Math.max(1, Math.round(l / 0.95)), at = (s, e, k) => [s[0] + (e[0] - s[0]) * k, s[1] + (e[1] - s[1]) * k], h = 0.2, e = 0.09; for (const [s, z, d] of [[p, q, 1], [b, a, 0.85]]) Y("evTas").dort(W(...s, -0.5), W(...z, -0.5), W(...z, h - e), W(...s, h - e), [0, 0, l / 4, 0, l / 4, 0.15, 0, 0.15], kar(R.beton, 0.62 * d));
      for (let k = 0; k < m; k++) { const f = k / m + 0.002, z = (k + 1) / m - 0.002, c = kar(sec(R.mermer), 0.86 + r() * 0.16), D = [at(p, q, f), at(p, q, z), at(a, b, z), at(a, b, f)], u = [0, 0, l / m / 4, 0, l / m / 4, 0.06, 0, 0.06]; Y("evMermer").dort(...D.map((s) => W(...s, h)), u, c); for (let w = 0; w < 4; w++) { const s = D[w], y = D[(w + 1) % 4]; Y("evMermer").dort(W(...s, h - e), W(...y, h - e), W(...y, h), W(...s, h), u, kar(c, 0.88)); } } S.duvarHat.push([P(...p), P(...q)]); });
    for (const [a, b, c, e] of [[-X1 + T, X1 - T, -V1 + T, -A.AD], [-X1 + T, -A.AX, -A.AD, A.AD], [A.AX, X1 - T, -A.AD, A.AD], [-X1 + T, X1 - 0.6, A.AD, V1 - T], [-NW + T, NW - T, -V1 - ND + T, -V1 + T]]) { const m = Math.max(1, Math.round(Math.max(b - a, e - c) / 0.9)), yt = b - a > e - c; for (let i = 0; i < m; i++) { const f = i / m, z = (i + 1) / m, q = yt ? [a + (b - a) * f + 0.004, a + (b - a) * z - 0.004, c, e] : [a, b, c + (e - c) * f + 0.004, c + (e - c) * z - 0.004]; Y("evMermer").dort(W(q[0], q[2], 0.035), W(q[1], q[2], 0.035), W(q[1], q[3], 0.035), W(q[0], q[3], 0.035), [q[0] / 4, q[2] / 4, q[1] / 4, q[2] / 4, q[1] / 4, q[3] / 4, q[0] / 4, q[3] / 4], kar(R.beton, 0.82 + r() * 0.2)); } }
    // Sol ön köşede devrilmiş iki kapak taşı
    for (const [u, v, a] of [[-X1 - 0.5, V1 - 1.5, 0.5], [-X1 - 0.3, V1 - 0.85, 1.4]]) S.kutu("evMermer", P(u, v), [Math.cos(a), Math.sin(a)], g - 0.02, 0.5, 0.27, 0.1, R.mermer[1]);
  }
  /* ================= Yakındaki kabirler ================= */
  function hazire() {
    const D = t, kutu = (ad, u, v, h, L, En, H, c) => S.kutu(ad, P(u, v), D, g + h, L, En, H, c), bas = (ad, u, v, H, w, c, tip = 0) => { // baş taşı: yüzü öne dönük
      const N = 10, X = Array.from({ length: N + 1 }, (_, i) => -w + (2 * w * i) / N), top = (x) => (tip === 1 ? H + 0.24 * (1 - Math.abs(x / w)) ** 0.75 : tip === 2 ? H + 0.1 * Math.cos((x / w) * 1.57) + 0.07 * Math.max(0, 1 - Math.abs(x / w) * 2.2) : H + 0.05 * Math.sin(x * 23)); for (const d of [0.055, -0.055]) ag(Y(ad), (i, j) => W(u + X[i], v - d, j ? top(X[i]) : -0.2), N, 1, c, (i, j) => [X[i] / 4, j * 0.3]); ag(Y(ad), (i, j) => W(u + X[i], v + (j ? 0.055 : -0.055), top(X[i])), N, 1, c); for (const s of [-w, w]) Y(ad).dort(W(u + s, v - 0.055, -0.2), W(u + s, v + 0.055, -0.2), W(u + s, v + 0.055, top(s)), W(u + s, v - 0.055, top(s)), [0, 0, 0.03, 0, 0.03, 0.3, 0, 0.3], kar(c, 0.85)); };
    // Sağda beyaz mermer aile kabirleri (üstlerindeki adlar işlenmedi)
    for (const [u, v] of [[6.1, -2.6], [6.3, 0.2], [6.2, 2.9]]) { const c = R.mermer[2], L = 2.3, En = 1.5; kutu("evMermer", u + 0.2, v, -0.1, L + 0.3, En + 0.3, 0.22, kar(c, 0.8)); for (const s of [-1, 1]) { kutu("evMermer", u + 0.2, v + s * (En / 2 - 0.06), 0.1, L, 0.12, 0.42, c); kutu("evMermer", u + 0.2 + s * (L / 2 - 0.06), v, 0.1, 0.12, En, 0.42, c); } kutu("evOt", u + 0.2, v, 0.1, L - 0.2, En - 0.2, 0.34, [0.16, 0.12, 0.08]); bas("evMermer", u + 0.9, v + 0.45, 1.5, 0.36, c, 2); if (!cep) for (let i = 0; i < 16; i++) ot(Y("evOt"), W(u - 0.7 + r() * 1.5, v + (r() - 0.5) * 1.1, 0.42), 0.2 + r() * 0.12, r, [[0.12, 0.2, 0.07], [0.17, 0.25, 0.09]], 5); }
    // Önde eski taş: yazısı seçilemediğinden satır yerine düz silme çerçeveleri
    { const u = 3.1, v = -7.5, c = R.eski[1]; bas("evTas", u, v, 1.02, 0.25, c, 1); const M = duzM(P(u, v), AZ, 0.055, g); for (const [a, b] of [[0.18, 0.42], [0.46, 0.7], [0.74, 0.98]]) profil(Y("evTas"), M, [[-0.2, a], [0.2, a], [0.2, b], [-0.2, b]], [[0, 0], [0.006, 0.014], [0.018, 0.014], [0.024, 0]], kar(c, 1.05), { kapali: true }); }
    { const N = 12, a0 = -5.3, a1 = X1 + 1.1, b0 = -V1 - 9, b1 = -V1 + 0.3; ag(Y("evToprak"), (i, j) => { const q = [a0 + ((a1 - a0) * i) / N, b0 + ((b1 - b0) * j) / N], p = P(...q); return [...p, o.yer(...p, S.ham(...p)) + 0.02]; }, N, N, B, (i, j) => [i / N, j / N]); }
    // Eski taşın solunda koyu, yatık kaya
    { const q = P(1.75, -8.35), L = [[0.36, -0.1], [0.4, 0.12], [0.34, 0.3], [0.2, 0.4], [0.02, 0.43]]; S.torna("evTugla", q, L.map(([a, h]) => [a, g + h]), 7, R.kaya); }
    kutu("evTas", 4.55, -5.5, -0.05, 1.2, 0.42, 0.34, R.mermer[0]);
    const L = [[-8.3, -2.6, 1.0, 0.16], [-8.6, -0.9, 0.85, 0.18], [-8.1, 2.4, 1.15, 0.17], [-5.2, 6.6, 0.9, 0.2], [-1.6, 6.4, 1.05, 0.18], [1.4, 6.9, 0.8, 0.2], [3.7, 6.5, 1.2, 0.17], [8.9, -4.8, 1.0, 0.18], [9.4, 4.4, 1.1, 0.17]]; L.forEach(([u, v, H, w], i) => bas("evTas", u, v, H, w, kar(i < 2 || i % 3 === 2 ? sec(R.arduvaz) : i % 3 === 1 ? R.mermer[1] : sec(R.eski), 0.9), i % 3));
    // Ahşap direkler ve projektör
    for (const [u, v] of [[-5.7, 11.6], [5.1, 6.6]]) { S.torna("evAhsap", P(u, v), [[0.085, g - 0.2], [0.07, g + 5.7], [0.005, g + 5.72]], 9, [0.33, 0.27, 0.2]); kutu("evDuz", u + 0.12, v - 0.1, 5.15, 0.34, 0.1, 0.24, [0.34, 0.35, 0.36]); }
  }
}
