// AYA DEDE (Ayakapı): iki sokağın köşesinde, taşları renk renk boyanmış alçak duvarın içindeki küçük hazire; içinde kırık bir şahide, yatan bir taş ve defneler.
// Dayanak: Commons'taki iki fotoğraf ve haritadaki yapı izi. Kamera duvarın iki yüzünden çözüldü; ölçek göz yüksekliğine dayanır, köşe haritadaki köşeye oturur.
// Boyalı taşların sırası ve rengi fotoğraftan; aracın kapattığı sol uç tahminidir. Şahidenin yazısı okunamadığı için yüzü boş.
// Araçlar, kedi kutusu ve kamyon resimli trafik levhası çizilmedi. Tahminler: duvarın görünmeyen iki kenarı, bej binanın öteki yüzleri.
// Yerel eksen: (0, 0) duvarın köşesi; a boyalı yüze bakanın sağına (güneybatı), b sokağa (kuzeybatı).
import { cevreEkle, yuvarlak, yesillik } from "./bulut-d-cevre.js";
import { cubuk } from "./hudayi.js";
import { kar, aralikAc, PI } from "./cimcime-ortak.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { eksen, sahneO, bosalt, takimla, yaprakla } from "./sahabe-ortak.js";
import { D4, kapa, duvarSil } from "./vezir-ortak.js";
import { otlar } from "./sekiz-ortak.js";
import { kirSer } from "./bulut-d-ortak.js";
import { adMalzeme, R, SIRA, UZ, YAN } from "./aya-dede-doku.js";

const AZ = 314, C0 = [-3.4, -1.0], T = SIRA[0], ZE = 1.36, BB = [[0.55, -7.5], [1.0, -17], [-6.6, -15.7], [-6.7, -7.1]]; // duvar üstü, içerideki toprak, bej binanın izi
export function ayaDede(S) {
  const X = eksen(S, C0, AZ, [12, 24], 0.03), { ab, W, P, g } = X, cep = !!S.cep;
  const o = sahneO(S, X, {
    merkez: P(-1.5, -0.7), yari: 4.5, tepe: 2.6, vakit: "ogle", icKat: g, icMalzeme: () => adMalzeme(S.cep), hedefKay: [0, 0], bakisAyar: { u: 0.42, e: 0.07, d: 5.6, dik: { s: 0.3, e: 0.07, d: 6.4 } }, yayDar: [-4, 3],
    serbest: (x, y) => { const [a, b] = ab(x, y); return a > -6.8 && a < 0.2 && b > -7.6 && b < 0.2 ? false : undefined; },
    dolu: [X.pol([[-UZ, -7.4], [0, -7.4], [0, 0], [-UZ, 0]]), X.pol([...BB].reverse())], sil: (b) => Math.hypot(b.m[0] - 0.1, b.m[1]) < 2.5 || Math.hypot(b.m[0] - 7.8, b.m[1] + 7.6) < 3, alan: [], agac: [], yuru: [...P(1.5, 2.5), ...P(2, 1)]
  });
  o.ziyaret = () => [
    { yol: [W(1.9, 4.2, 1.6), W(1.05, 2.9, 1.55)], bak: W(-0.9, -0.8, 1.25), ad: "Köşedeki hazire", yazi: "Aya Dede’nin kabri Ayakapı’da, iki sokağın köşesindeki küçük bir bahçededir. Bahçeyi, taşları renk renk boyanmış alçak bir duvar çevirir." },
    { yol: [W(-0.7, 2.6, 1.8), W(-1.35, 1.7, 1.95)], bak: W(-1.6, -0.6, 1.6), ad: "Kırık şahide", yazi: "Duvarın hemen ardında üstü kırık bir mezar taşı ile yanında yatan bir taş durur. Şahidenin yazısı aşındığından fotoğraftan okunamadı ve boş bırakıldı. Burada bir Fâtiha okunur." },
    { yol: [W(1.9, 1.4, 1.65), W(1.75, -1.6, 1.85)], bak: W(-1.9, -0.8, 1.62), ad: "Duvarın öbür yüzü", yazi: "Evliya Çelebi, Aya Dede’nin fetih sırasında buradaki çarpışmada şehit düştüğünü anlatır. Hakkında bilinen, bu rivayetten ibarettir." }
  ];
  o.insan = () => []; duvarSil(S, (x, y) => { const [a, b] = ab(x, y); return a > -8 && a < 3 && b > -8 && b < 4; }); takimla(S, "ad", o, R.tas, R.harc, 1453); const { r, T_: K } = o, { Y, pano, yanlar, kutu, sec } = K, ps = (a, h) => [a / 1.2, h / 1.2], uv = [0, 0, 1, 0, 1, 1, 0, 1];

  function duvar() {
    const F = X.hat([-UZ, 0], [0, 0]), G = X.hat([0, 0], [0, -YAN]); pano("adBoya", F, D4(0, UZ, 0, T), 0, R.yuz, (u, h) => [u / UZ, h / T]); pano("adBeyaz", G, D4(0, YAN, 0, T), 0, R.yuz, (u, h) => [u / YAN, h / T]); for (const N of [F, G]) kutu("adEski", N, N.l / 2, -0.2, N.l + 0.04, 0.24, -0.1, 0.02, R.tasK);
    // Üst taşlar: kaba, birbirinden az farklı yükseklikte; içe bakan yüz
    for (const [N, D] of [[F, 0.42], [G, 0.4]]) { let u = N === G ? 0.42 : 0; while (u < N.l - 0.01) { const w = Math.min(N.l - u, 0.42 + r() * 0.5), z = T - 0.01 + r() * 0.035, n = 4, H = Array.from({ length: (n + 1) * 4 }, () => r() * 0.022), y = (i, j) => N(u + 0.004 + (i / n) * (w - 0.008), j === 0 || j === 3 ? T - 0.03 + H[i + j * 5] : z + H[i + j * 5], -(j === 0 ? -0.004 : j === 3 ? D : 0.03 + (j - 1) * (D - 0.07))); ag(Y("Eski"), y, n, 3, () => kar(R.tas, 0.95 + r() * 0.12), (i, j) => [(u + (i / n) * w) / 1.1, j * 0.16]); u += w; } const I = X.hat(N === F ? [0, -0.42] : [-0.4, -YAN], N === F ? [-UZ, -0.42] : [-0.4, 0]); pano("adEski", I, D4(0, I.l, ZE - 0.3, T), 0, R.tas, ps); }
    // Görünmeyen iki kenar: aynı yükseklikte düz duvar (tahmin)
    { const N = X.hat([-UZ, -7.2], [-UZ, 0]); kutu("adEski", N, N.l / 2, -0.2, N.l, T + 0.2, -0.35, 0, R.tas); }
    // Dipteki yan yatmış eski bordür taşı
    { const N = (u, h, d) => W(-1.52 + u, 0.05 + (d || 0) + (0.4 - h) * 0.12, h), V = [[0, 0], [0.86, 0], [0.86, 0.2], [0.72, 0.42], [0.06, 0.42], [0, 0.34]]; pano("adEski", N, V, 0.12, kar(R.tas, 0.85), ps); yanlar("adEski", N, kapa(V), 0.12, -0.02, R.tas); }
    for (const [q, n] of [[(w) => [-0.7 + w() * 0.75, 0.06 + w() * 0.3, 0], 260], [(w) => [0.05 + w() * 0.2, -1.6 - w() * 1.2, 0], 160], [(w) => [-3.1 + w() * 0.3, 0.04 + w() * 0.12, 0], 60]]) otlar(S, o, "ad", cep ? n / 2 : n, q, R.ot, { boy: [0.05, 0.16] }); yaprakla(S, "adOt", (w) => { const k = [[-1.75, 1.22], [-3.0, 1.12], [-2.95, 0.98], [-0.75, 1.0], [-1.25, 0.98]][(w() * 5) | 0], f = w() * 6.28, d = w() * 0.11; return [W(k[0] + Math.cos(f) * d, 0.02, k[1] + Math.sin(f) * d), X.n]; }, 190, r, R.ot, 0.03, true); yaprakla(S, "adOt", (w) => { const k = [[-0.9, 1.05], [-2.9, 1.3], [-2.2, 0.8], [-3.6, 1.1]][(w() * 4) | 0], f = w() * 6.28, d = w() * 0.16; return [W(0.02, k[0] + Math.cos(f) * d, k[1] + Math.sin(f) * d), X.t]; }, 170, r, R.ot, 0.03, true);
  }
  function hazire() {
    // Toprak, kuru yapraklar
    ag(Y("Yer"), (i, j) => W(-0.3 - (i / 12) * (UZ - 0.4), -0.38 - (j / 12) * 6.9, ZE + 0.03 * Math.sin(i * 1.9 + j * 1.1)), 12, 12, (i, j) => kar(R.toprak, 0.9 + ((i * 5 + j * 7) % 5) * 0.05), (i, j) => [i * 0.6, j * 0.6]); for (let i = 0; i < (cep ? 700 : 2600); i++) { const a = -0.45 - r() * (UZ - 0.6), b = -0.5 - r() ** 1.3 * 6.3, q = 0.02 + r() * 0.025, f = r() * 6.28, h = ZE + 0.034 + r() * 0.02, e = () => (r() - 0.5) * 0.02, V = (u, v) => W(a + Math.cos(f) * u - Math.sin(f) * v, b + Math.sin(f) * u + Math.cos(f) * v, h + e()); Y("Ot").dort(V(-q * 1.4, 0), V(0, -q * 0.6), V(q * 1.4, 0), V(0, q * 0.6), uv, kar(sec(R.kuru), 0.75 + r() * 0.5)); }
    // Kırık şahide: iki yüzü görünen dikdörtgen taş, üstü eğik kırılmış
    { const w = 0.17, d = 0.15, h0 = ZE - 0.1, h1 = 1.93, A = 0.55, c = Math.cos(A), s = Math.sin(A), C = [-1.93, -0.72], q = [[-w, d], [w, d], [w, -d], [-w, -d]].map(([u, v]) => [C[0] + u * c + v * s, C[1] - u * s + v * c]), t = [0.13, 0.02, 0.0, 0.07]; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, N = X.hat(q[i], q[j]); ag(Y("Eski"), (m, n) => { const e = n / 8, f = m / 4; return N(f * N.l, h0 + (h1 - h0) * e, (r() - 0.5) * 0.004); }, 4, 8, () => R.sahide, (m, n) => [(m / 4) * N.l / 0.9 + i * 0.3, n * 0.08]); for (const h of [1.48, 1.59, 1.7, 1.81]) kutu("adEski", N, N.l / 2, h, N.l * 0.94, 0.008, -0.01, 0.004, kar(R.sahide, 0.82)); Y("Eski").dort(W(...q[i], h1), W(...q[j], h1), W(C[0] + (q[j][0] - C[0]) * 0.72, C[1] + (q[j][1] - C[1]) * 0.72, h1 + 0.04 + t[j]), W(C[0] + (q[i][0] - C[0]) * 0.72, C[1] + (q[i][1] - C[1]) * 0.72, h1 + 0.04 + t[i]), [0, 0, 0.3, 0, 0.3, 0.1, 0, 0.1], R.sahide); } Y("Eski").dort(...q.map((p, i) => W(C[0] + (p[0] - C[0]) * 0.72, C[1] + (p[1] - C[1]) * 0.72, h1 + 0.04 + t[i])), [0, 0, 0.3, 0, 0.3, 0.3, 0, 0.3], kar(R.sahide, 1.05)); }
    // Yatan taş
    { const N = (u, h, d) => W(-1.72 + u, -0.42 + (d || 0) - u * 0.05, h), V = [[0.1, ZE - 0.05], [0.72, ZE - 0.05], [0.73, 1.72], [0.6, 1.73], [0.08, 1.69], [0.0, 1.62]]; pano("adEski", N, V, 0, kar(R.tas, 0.9), ps); yanlar("adEski", N, kapa(V), 0, -0.24, R.tas); pano("adEski", (u, h, d) => N(-u, h, -0.24 - (d || 0)), V.map(([u, h]) => [-u, h]).reverse(), 0, R.tas, ps); }
    // Defneler: dipten birkaç gövdeli, geniş yapraklı
    const kol = (Q, k, c) => { for (let i = 0; i + 1 < Q.length; i++) cubuk(S, "adKabuk", W(...Q[i]), W(...Q[i + 1]), k * (1 - (0.6 * i) / Q.length), c, k > 0.05 ? 9 : 5); }; kol([[-4.9, -1.5, ZE - 0.1], [-4.95, -1.5, 2.3], [-5.3, -1.6, 3.2], [-5.6, -1.7, 4.4], [-5.8, -1.8, 5.8]], 0.17, R.govde); kol([[-3.75, -1.3, ZE - 0.1], [-3.8, -1.3, 2.4], [-3.95, -1.35, 3.8], [-4.0, -1.4, 5.6]], 0.095, R.govdeA); for (const [a, b, e, k] of [[-3.65, -1.5, 0.1, 0.05], [-3.9, -1.55, -0.2, 0.06], [-5.3, -1.2, -0.7, 0.08], [-4.4, -1.9, 0.2, 0.05], [-3.55, -1.2, 0.3, 0.035], [-5.0, -2.2, -0.2, 0.07]]) kol([[a, b, ZE - 0.1], [a + e * 0.3, b, 2.4], [a + e * 0.7, b - 0.1, 3.5], [a + e, b - 0.2, 4.9]], k, sec([R.govde, R.govdeA])); kol([[-3.95, -1.35, 4.0], [-2.6, -1.7, 4.5], [-1.3, -1.9, 4.4], [-0.2, -2.0, 3.9]], 0.035, R.govdeA); kol([[-2.6, -1.7, 4.5], [-1.9, -1.4, 4.9], [-0.9, -1.4, 5.1]], 0.022, R.govdeA); kol([[-1.3, -1.9, 4.4], [-0.6, -1.7, 4.0], [0.1, -1.9, 3.5]], 0.014, R.govdeA);
    const B = [[-5.2, -1.5, 4.6, 1.35], [-4.2, -1.4, 5.3, 1.3], [-3.4, -1.5, 4.2, 0.85], [-5.9, -1.2, 3.6, 1.0], [-3.2, -1.7, 3.3, 0.6], [-2.9, -1.6, 2.6, 0.5], [-4.6, -2.4, 3.4, 1.0], [-6.1, -1.9, 5.4, 1.2], [-2.7, -1.5, 5.2, 0.8], [-3.2, -1.9, 2.0, 0.45], [-4.5, -0.9, 2.3, 0.45], [-1.6, -1.7, 4.8, 0.5], [-0.8, -1.8, 4.5, 0.42], [-0.3, -1.9, 3.95, 0.36], [0.05, -1.9, 3.6, 0.22], [-5.4, -1.0, 2.5, 0.5], [-0.9, -1.4, 5.1, 0.35], [-6.6, -1.0, 4.4, 1.2], [-7.0, -1.6, 5.4, 1.2], [-3.4, -1.6, 6.1, 1.0]], tp = B.map((q) => q[3] ** 2.5), al = tp.reduce((a, b) => a + b); yaprakla(S, "adOt", (q) => { let e = q() * al, i = 0; while ((e -= tp[i]) > 0 && i < B.length - 1) i++; const k = B[i], f = q() * 6.283, t = Math.acos(2 * q() - 1), d = k[3] * Math.cbrt(q()); return [W(k[0] + Math.sin(t) * Math.cos(f) * d, k[1] + Math.sin(t) * Math.sin(f) * d, Math.max(ZE + 0.1, k[2] + Math.cos(t) * d)), [Math.sin(f), Math.cos(f)]]; }, 34000, r, R.yaprak, 0.052, true);
  }
  // Köşedeki direkte iki sınır levhası: genişlik ve yükseklik
  function levha() {
    const p = P(-0.5, -0.62); S.torna("adDemir", p, [[0.03, g + ZE - 0.1], [0.03, g + 2.72], [0.001, g + 2.73]], 10, R.direk, 1, 1); const f = -0.42, c = Math.cos(f), s = Math.sin(f), N = (u, h, d) => W(-0.5 + u * c - (d || 0) * s, -0.62 + u * s + (d || 0) * c, h); for (const [ad, h] of [["adLev2", 1.85], ["adLev1", 2.42]]) { const V = Array.from({ length: 32 }, (_, i) => [Math.cos((i / 32) * 2 * PI) * 0.275, h + Math.sin((i / 32) * 2 * PI) * 0.275]); pano(ad, N, V, 0.05, [1, 1, 1], (u, y) => [(u + 0.275) / 0.55, (y - h + 0.275) / 0.55]); yanlar("adDemir", N, kapa(V), 0.05, 0.035, R.direk); pano("adDemir", (u, y, d) => N(-u, y, 0.035 - (d || 0)), V.map(([u, y]) => [-u, y]).reverse(), 0, R.direk); }
  }
  // Arkadaki bej bina: hazireye bakan yüzü sağır, sokak yüzünde pencereler ve üst katta çıkma
  function bina() {
    const H = 10.2; for (let i = 0; i < 4; i++) { const N = X.hat(BB[(i + 3) % 4], BB[i]), sokak = i === 1; pano("adSiva", N, D4(0, N.l, -0.2, H), 0, i === 2 || i === 3 ? R.bej : R.bej, (u, h) => [u / 4, h / 4]); kirSer(K, "adKir", N, [0, N.l, 0, H], undefined, 0.25, 0.004, 6); if (sokak) { kutu("adSiva", N, N.l / 2 + 0.2, 3.3, N.l - 0.6, H - 3.3, -0.2, 0.75, R.bej); for (let k = 0; k < 3; k++) for (const u of [1.6, 4.0, 6.4]) { const h = k ? 1.6 + k * 3.1 : 1.1, d = k ? 0.75 : 0; kutu("adCam", N, u, h, 1.3, 1.4, d - 0.05, d + 0.012, R.cam); for (const q of [-0.68, 0, 0.68]) kutu("adDemir", N, u + q, h - 0.05, 0.07, 1.5, d, d + 0.03, R.cerceve); for (const q of [-0.05, 1.4]) kutu("adDemir", N, u, h + q, 1.43, 0.07, d, d + 0.03, R.cerceve); if (!k) for (let q = -0.55; q < 0.6; q += 0.137) cubuk(S, "adDemir", N(u + q, h, 0.08), N(u + q, h + 1.4, 0.08), 0.008, R.cerceve, 4); } } kutu("adSiva", N, N.l / 2, H - 0.05, N.l + 0.5, 0.18, -0.3, 0.25, R.bejK); }
    const c = [0, 1].map((k) => BB.reduce((s, q) => s + q[k], 0) / 4); BB.forEach((p, i) => { const q = BB[(i + 1) % 4]; Y("Siva").dort(W(...q, H + 0.12), W(...p, H + 0.12), W(...c, H + 0.9), W(...c, H + 0.9), uv, R.kiremit); });
    // Sağır yüzde gevşek asılı kablo
    { const N = X.hat(BB[3], BB[0]); let p; for (let i = 0; i <= 20; i++) { const u = 1.5 + (i / 20) * (N.l - 1.6), v = N(u, 4.6 - 0.28 * Math.sin((i / 20) * PI) + 0.35 * (i / 20), 0.02); if (p) cubuk(S, "adDemir", p, v, 0.008, R.bejK, 4); p = v; } }
  }
  function zemin() {
    // Kaldırım: gri kilit taşı; sokak kenarında mavi, kırmızı boyalı bordür
    const kat = (V, h) => Y("Parke").dort(...V.map(([a, b]) => W(a, b, h)), V.flatMap(([a, b]) => [a / 0.92, b / 0.92]), R.parke); kat([[-UZ - 1.5, 1.05], [0.02, 1.05], [0.02, -0.02], [-UZ - 1.5, -0.02]], 0.025); kat([[0, 1.05], [2.6, 1.05], [2.6, -9], [0, -9]], 0.025); kat([[-UZ - 1.5, 5.2], [4.2, 5.2], [4.2, 1.02], [-UZ - 1.5, 1.02]], 0.012); { const N = X.hat([-UZ - 1.5, 1.12], [0.3, 1.12]), L = 0.75; for (let u = 0, i = 0; u < N.l - 0.02; u += L, i++) kutu("adEski", N, u + L / 2, -0.1, L - 0.01, 0.16, -0.12, 0, i % 2 ? R.mavi : R.kirmizi); }
  }
  o.yap = () => { const bos = (x, y) => { const [a, b] = ab(x, y); return a > -8 && a < 4 && b > -9 && b < 5.2; }; aralikAc(S, o, bos); bosalt(S, o, [[-8, 4, -9, 5.2]]); duvar(); hazire(); levha(); bina(); zemin(); };
  // Direğin tepesindeki üçüncü yuvarlak levha (yüzü boş), duvarın üstünden taşan yapraklar
  cevreEkle(S, o, (q) => { const f = -0.42, n0 = P(0, 0), nw = P(-Math.sin(f), Math.cos(f)), n = [nw[0] - n0[0], nw[1] - n0[1]], p = P(-0.5, -0.62); S.torna("demir", p, [[0.03, g + 2.7], [0.03, g + 3.3]], 9, [0.35, 0.36, 0.37]); yuvarlak(S, [p[0] + n[0] * 0.05, p[1] + n[1] * 0.05], g + 2.99, n, 0.275, "kirmizi"); for (const [a, b, h, R, H] of [[-3.1, -1.6, 1.9, 1.1, 1.5], [-4.3, -1.4, 2.2, 1.2, 1.7], [-1.9, -2.4, 2.4, 1.0, 1.4], [-5.4, -1.8, 2.0, 1.1, 1.6]]) yesillik(S, P(a, b), g + h, { R, H, n: 700, K: ["#5d7040", "#74864e", "#48592f"], boy: 0.075 }, q); });
  return o;
}
