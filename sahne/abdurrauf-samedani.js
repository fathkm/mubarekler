// ŞEYH ABDÜRRAÛF SAMEDÂNÎ TÜRBESİ (Eminönü; halk arasında Bekri Mustafa Türbesi): gri serpme sıvalı küçük kutu yapı; sivri başlıklı derin girintide siyah demir kapı, iki yanında fenerler, iki isim levhası ve iki yuvarlak hat levhası.
// Dayanak: Karakalem'in Commons'taki iki fotoğrafı. İki kameranın yeri tek modelle birlikte çözüldü; ölçek, haritadaki 3,7 metrelik yapı eniyle bağlandı. Yön, haritadaki yapı (174°) ile fotoğrafta arkada görünen taş binanın köşeleri (166°) arasında alındı.
// Tahminler: görünmeyen arka ve sol yüz, damın üstü, arkadaki taş binanın fotoğrafta görünmeyen yüzleri. Güvenlik kulübesinin ve belediyenin levhaları, karekod, koni, bariyer ve direk çizilmedi. İçinin fotoğrafı yok: içi yapılmadı.
// Yerel eksen: (0, 0) ön yüzün sağ köşesi; a kapıya bakanın sağına, b dışarı; 0 kotu kapının önündeki döşeme.
import { cevreEkle, levha as levhaA } from "./bulut-d-cevre.js";
import { ayikla } from "./fatma-hanim-ortak.js";
import { yaprakla } from "./sahabe-ortak.js";
import { cubuk } from "./hudayi.js";
import { kar, PI, aralikAc, profil } from "./cimcime-ortak.js";
import { orgu, dik, eskime } from "./surici-orgu.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { D4, kapa, duvarSil } from "./vezir-ortak.js";
import { otlar, calilik } from "./sekiz-ortak.js";
import { kirSer, govde, catlak } from "./bulut-d-ortak.js";
import { abMalzeme, R } from "./abdurrauf-samedani-doku.js";

const AZ = 168, C0 = [3.2, -1.0], L1 = 3.6, L2 = 4.2, H = 2.95, HB = 2.58; // yön, köşe, en, derinlik, yükseklik, üst kuşağın altı
const K0 = -1.95, K1 = -1.08, KE = 0.13, KU = 2.05, KT = 2.4, KM = (K0 + K1) / 2, DR = 0.34; // kapı girintisi
export function abdurraufSamedani(S) {
  const X = eksen(S, C0, AZ, [16, 14], 0.04), { ab, W, P, g } = X, cep = !!S.cep, mer = P(-L1 / 2, -L2 / 2), hk = P(-1.5, 0);
  const o = sahneO(S, X, {
    merkez: mer, yari: 3.4, tepe: 3.6, vakit: "ogle", icKat: g, icMalzeme: () => abMalzeme(S.cep), hedefKay: [hk[0] - mer[0], hk[1] - mer[1]], bakisAyar: { u: 0.3, e: 0.05, d: 6.6, dik: { s: 0.12, e: 0.08, d: 9.5 } }, yayDar: [-8, 4],
    serbest: (x, y) => { const [a, b] = ab(x, y); if (a > -8 && a < 9 && b > -5 && b < 0.6) return false; return a > -12 && a < 11 && b > -7 && b < 9 ? false : undefined; },
    dolu: [X.pol([[-L1 - 0.1, -L2], [0.1, -L2], [0.1, 0.1], [-L1 - 0.1, 0.1]]), X.pol([[0, -1.9], [9, -1.9], [9, 0.1], [0, 0.1]]), X.pol([[-7.6, -2.4], [-4.9, -2.4], [-4.9, 0.5], [-7.6, 0.5]])],
    sil: (b) => { const [a, c] = ab(...b.m); return Math.hypot(a + 2, c + 2) < 4 || Math.hypot(b.m[0] + 7, b.m[1] - 14) < 6; }, alan: [["tasZ", X.pol([[-13, 6.5], [11, 6.5], [11, -0.2], [0, -0.2], [-13, -0.2]])], ["cim", X.pol([[0, -0.4], [9, -0.4], [9, -5], [0, -5]])]],
    agac: [], yuru: [...P(1.8, 5), ...P(-7, 5)]
  });
  o.ziyaret = () => [
    { yol: [W(1.9, 5.2, 1.6), W(1.0, 4.3, 1.6)], bak: W(-1.6, 0, 1.6), ad: "Şeyh Abdürraûf Samedânî Türbesi", yazi: "Eminönü’ndeki bu küçük yapı halk arasında Bekri Mustafa Türbesi diye de bilinir. Evliya Çelebi’ye göre şeyh, Baba Cafer’in türbesine yıllarca bakmıştır. Bekri Mustafa ise ondan ayrı, nükteleriyle tanınan bir kişidir." },
    { yol: [W(-1.4, 3.6, 1.6), W(-1.5, 2.9, 1.65)], bak: W(-1.5, 0, 1.75), ad: "Kapı ve levhalar", yazi: "Kapı, sivri başlıklı derin bir girintidedir. Üstündeki yuvarlak levhalarda “Allah” ve “Muhammed” yazar. Soldaki levha Şeyh Abdürraûf Samedânî’yi, sağdaki Bekri Mustafa’yı anar." },
    { yol: [W(-1.5, 2.3, 1.55), W(-1.5, 1.7, 1.5)], bak: W(-1.5, -DR, 1.25), ad: "Süslü camlı kapı", yazi: "Siyah demir kapının camı yeşil ve kabarcıklıdır, üzerinde altın renkli kıvrımlar vardır. İçeride iki sanduka bulunduğu yazılıdır; içinin fotoğrafı bulunmadığı için ziyaret kapıda biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => []; duvarSil(S, (x, y) => { const [a, b] = ab(x, y); return a > -13 && a < 12 && b > -8 && b < 10; }); takimla(S, "ab", o, R.tas, R.tasH, 1453); const { r, T_: T } = o, { Y, pano, yanlar, kutu, sec } = T;

  /* ---------- Türbe ---------- */
  function turbe() {
    const M0 = X.hat([-L1, 0], [0, 0]), M = (u, h, d = 0) => M0(u + L1, h, d), G = [[K0, KE], [K1, KE], [K1, KU], [KM, KT], [K0, KU]];
    const D = [[-1.985, 0.6], [-1.975, 0.78], [-1.985, 0.98], [-1.97, 1.22], [-2.03, 1.235], [-2.09, 1.21], [-2.115, 1.15], [-2.16, 1.12], [-2.175, 1.04], [-2.15, 0.98], [-2.17, 0.92], [-2.135, 0.84], [-2.09, 0.81], [-2.075, 0.74], [-2.03, 0.7], [-2.02, 0.63]]; // kapının solunda dökülmüş sıva
    pano("abSiva", M, D4(-L1, 0, -0.2, HB), 0, R.siva, undefined, [G, D]); yanlar("abDuzS", M, kapa(D), 0, -0.018, R.dokuk); pano("abDuzS", M, D, -0.018, R.dokuk); kirSer(T, "abKir", M, [-L1, 0, 0, HB], [G], 0.23, 0.006, 2.4);
    // Eski onarım: daha düz sıva lekesi, ince çatlaklar
    pano("abDuzS", M, Array.from({ length: 22 }, (_, i) => { const f = (i / 22) * 2 * PI; return [-2.5 + 0.34 * Math.cos(f) * (1 + 0.1 * Math.sin(3 * f)), 0.98 + 0.55 * Math.sin(f)]; }), 0.004, kar(R.siva, 1.05));
    for (const [L, w] of [[[[-0.02, 2.79], [-0.32, 2.74], [-0.52, 2.72], [-0.6, 2.6]], 0.008], [[[-2.75, 0.55], [-2.4, 0.38], [-2.1, 0.2]], 0.004], [[[-3.6, 0.22], [-3.3, 0.08], [-2.1, 0.04]], 0.005], [[[-1.05, 0.12], [-0.7, 0.05], [-0.5, 0.1]], 0.006], [[[-0.04, 1.5], [-0.1, 0.9], [-0.06, 0.3]], 0.003]]) catlak(T, "Kara", M, L, w, [0.25, 0.24, 0.22], r, 0.012);
    // Öne az çıkan üst kuşak
    pano("abDuzS", M, D4(-L1 - 0.02, 0.02, HB, H), 0.028, R.sivaA); kutu("abDuzS", M, -L1 / 2, HB, L1 + 0.04, 0.012, 0, 0.028, kar(R.siva, 0.55)); kirSer(T, "abKir", M, [-L1, 0, HB, H], undefined, 0.6, 0.033, 2.4); kutu("abKara", M, -1.83, HB, 0.006, H - HB, 0.02, 0.031, [1, 1, 1]);
    [[[0, 0], [0, -L2]], [[0, -L2], [-L1, -L2]], [[-L1, -L2], [-L1, 0]]].forEach(([p, q], i) => { const N = X.hat(p, q); pano("abSiva", N, D4(0, N.l, -0.2, HB), 0, R.siva); pano("abDuzS", N, D4(-0.028, N.l + 0.028, HB, H), 0.028, R.sivaA); kirSer(T, "abKir", N, [0, N.l, 0, H], undefined, 0.1 + i * 0.3, 0.034, 2.4); });
    Y("DuzS").duz(X.pol([[-L1, -L2], [0, -L2], [0, 0.028], [-L1, 0.028]]), null, g + H, kar(R.siva, 0.9), 4); kutu("abBoya", M, -0.1, H - 0.004, 0.24, 0.02, -0.4, 0.05, R.demir); kutu("abBoya", M, 0.034, H - 0.2, 0.02, 0.2, -0.4, 0.045, R.demir);
    // Kapı girintisi
    const s = (p, q, c) => Y("DuzS").dort(M(...p, 0), M(...p, -DR), M(...q, -DR), M(...q, 0), [0, 0, 0.3, 0, 0.3, 1, 0, 1], c); void s; yanlar("abDuzS", M, kapa(G), 0, -DR, kar(R.siva, 0.93)); kutu("abMermer", M, KM, 0.0, K1 - K0 + 0.06, KE, -DR, 0.03, R.mermer); kutu("abDuzS", M, KM, -0.1, K1 - K0 + 0.02, 0.11, -DR, 0.02, R.siva);
    pano("abKara", M, G, -DR - 0.02, [1, 1, 1]); const d = -DR + 0.02; pano("abCelik", M, [[K0 + 0.01, KU], [K1 - 0.01, KU], [KM, KT - 0.01]], -DR + 0.07, [1, 1, 1]);
    // Kapı üstündeki çelik levha: yazısı okunamadığı için yalnız ince bir kenar çizgisi
    { const Q = [[K0 + 0.14, KU + 0.035], [K1 - 0.14, KU + 0.035], [KM, KT - 0.075]]; for (let i = 0; i < 3; i++) cubuk(S, "abBoya", M(...Q[i], -DR + 0.074), M(...Q[(i + 1) % 3], -DR + 0.074), 0.004, kar(R.demir, 2.5), 5); }
    kutu("abBoya", M, KM, KU - 0.05, K1 - K0, 0.06, -DR, -DR + 0.09, R.kapi); for (const u of [K0 + 0.05, K1 - 0.08]) kutu("abBoya", M, u, KE, u < KM ? 0.1 : 0.16, KU - KE, -DR, d + 0.05, R.kapi); kutu("abBoya", M, KM, 1.94, K1 - K0, 0.1, -DR, d + 0.05, R.kapi); kutu("abBoya", M, KM, KE, K1 - K0, 0.05, -DR, d + 0.05, R.kapi);
    const c0 = K0 + 0.12, c1 = K1 - 0.17; pano("abCam", M, D4(c0 - 0.03, c1 + 0.03, 1.66, 1.96), d + 0.012, [1, 1, 1]); kutu("abBoya", M, (c0 + c1) / 2, 1.64, c1 - c0 + 0.1, 0.05, -DR, d + 0.045, R.kapi); pano("abCamK", M, D4(c0, c1, 0.17, 1.65), d + 0.02, [1, 1, 1], (u, h) => [(u - c0) / (c1 - c0), (h - 0.17) / 1.48]); for (const u of [c0, c1]) kutu("abBoya", M, u, 0.17, 0.02, 1.48, d, d + 0.035, R.kapi);
    { const p = M(c0 + 0.03, 0.88, d + 0.03), q = M(c0 + 0.03, 0.88, d + 0.1); cubuk(S, "abTopuz", p, q, 0.016, [0.5, 0.4, 0.2], 8); cubuk(S, "abTopuz", M(c0 + 0.03, 0.88, d + 0.09), M(c0 + 0.03, 0.88, d + 0.13), 0.032, [0.5, 0.4, 0.2], 10); }
    // Levhalar
    const lev = (ad, a, b, h0, h1) => { const V = D4(a, b, h0, h1); pano(ad, M, V, 0.03, [1, 1, 1], (u, h) => [(u - a) / (b - a), (h - h0) / (h1 - h0)]); yanlar("abDuzS", M, kapa(V), 0.03, 0, kar(R.mermer, 0.7)); }; lev("abL1", -2.9, -2.37, 2.27, 2.54); lev("abL2", -0.73, -0.25, 2.3, 2.56);
    for (const [ad, a, h] of [["abMuh", -1.92, 2.405], ["abAllah", -1.07, 2.385]]) { const q = 0.148, nk = cep ? 20 : 36, V = Array.from({ length: nk }, (_, i) => [a + q * Math.cos((i / nk) * 2 * PI), h + q * Math.sin((i / nk) * 2 * PI)]); pano(ad, M, V, 0.034, [1, 1, 1], (u, z) => [(u - a + q) / (2 * q), (z - h + q) / (2 * q)]); yanlar("abDuzS", M, kapa(V), 0.034, 0, R.mermer); }
    // Fenerler
    for (const [a, h] of [[-2.21, 1.98], [-0.72, 1.94]]) { const A = (u, z, b) => W(a + u, b, h + z), b0 = 0.15, f = (z0, w0, z1, w1, ad, c) => { const q = (w, z) => [[-w, -w], [w, -w], [w, w], [-w, w]].map(([u, v]) => A(u, z, b0 + v)), p = q(w0, z0), t = q(w1, z1); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; Y(ad).dort(p[j], p[i], t[i], t[j], [0, 0, 1, 0, 1, 1, 0, 1], c); Y(ad).dort(p[i], p[j], t[j], t[i], [0, 0, 1, 0, 1, 1, 0, 1], c); } }; f(-0.1, 0.045, 0.08, 0.075, "Fener", [1, 1, 1]); f(0.08, 0.105, 0.17, 0.03, "Boya", R.demir); f(-0.1, 0.05, -0.17, 0.02, "Boya", R.demir); for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) cubuk(S, "abBoya", A(u * 0.05, -0.1, b0 + v * 0.05), A(u * 0.082, 0.08, b0 + v * 0.082), 0.007, R.demir, 5); cubuk(S, "abBoya", A(0, 0.17, b0), A(0, 0.23, b0), 0.01, R.demir, 6); cubuk(S, "abBoya", A(0, -0.17, b0), A(0, -0.2, 0.05), 0.014, R.demir, 6); cubuk(S, "abBoya", A(0, -0.1, 0.0), A(0, -0.24, 0.02), 0.03, R.demir, 8); }
  }
  /* ---------- Sarmaşık, saksı, kulübe ---------- */
  function sol() {
    const Yp = (F, n, b = 0.05, L = R.sarmasik) => yaprakla(S, "abOt", F, n, r, L, b, true), n = X.n, t = X.t;
    Yp((z) => { const a = -L1 - 0.1 + z() ** 1.15 * 2.85, k = z(); return [W(a, 0.06 - k * 0.45, H + 0.02 + z() * 0.2 * (1 - 0.4 * Math.abs(k - 0.4)) + 0.05 * Math.sin(a * 5)), [n[0] * (0.7) + t[0] * (z() - 0.5), n[1] * 0.7 + t[1] * (z() - 0.5)]]; }, 2600, 0.046); Yp((z) => { const h = 1.85 + z() * 1.3, a = -L1 - 0.04 - z() * (0.25 + 0.35 * ((h - 1.85) / 1.3)); return [W(a, -0.1 + z() * 0.14, h), n]; }, 1300, 0.045); for (let i = 0; i < 12; i++) { let p = [-3.6 + r() * 2.4, 0.04, H]; for (let j = 0; j < 4; j++) { const q = [p[0] + (r() - 0.5) * 0.3, 0.045, p[2] - r() * 0.05 + 0.01]; cubuk(S, "abAhsap", W(...p), W(...q), 0.005, R.kabuk, 5); p = q; } }
    // Arada kalan açık renk duvar, kaide ve saksıdaki bitki
    const D = X.hat([-5.0, -0.5], [-L1, -0.5]); pano("abDuzS", D, D4(0, D.l, -0.1, 2.05), 0, R.duvar); for (const h of [0.5, 0.98, 1.46]) kutu("abKara", D, D.l / 2, h, D.l, 0.008, 0, 0.004, [1, 1, 1]); kutu("abDuzS", D, D.l / 2, 2.03, D.l, 0.05, -0.2, 0.03, R.duvar); kirSer(T, "abKirK", D, [0, D.l, 0, 2.03], undefined, 0.4, 0.007, 2.2);
    kutu("abDuzS", D, 0.98, -0.05, 0.84, 0.23, 0, 0.92, R.kaide); kutu("abDuzS", D, 0.98, 0.17, 0.88, 0.03, 0, 0.95, kar(R.kaide, 1.04)); kutu("abYer", D, 0.24, -0.05, 0.5, 0.2, 0, 0.8, R.bank[1]);
    const q = P(-4.0, -0.02); S.torna("abBoya", q, [[0.21, g + 0.2], [0.29, g + 0.62], [0.31, g + 0.63], [0.31, g + 0.69], [0.27, g + 0.69], [0.27, g + 0.64], [0.01, g + 0.64]], cep ? 14 : 24, R.saksi); const dal = [[-4.35, 0.12, 1.3], [-4.15, 0.05, 1.9], [-4.45, 0.0, 1.65], [-4.05, 0.1, 2.25], [-3.85, 0.15, 1.1], [-4.6, 0.15, 1.45], [-3.9, 0.02, 1.7]]; for (const [a, b, h] of dal) cubuk(S, "abAhsap", W(-4.0, 0, 0.65), W(a, b, h), 0.009, R.kabuk, 5);
    Yp((z) => { const [a, b, h] = dal[(z() * dal.length) | 0], k = 0.35 + z() * 0.7, s = 0.15; return [W(-4.0 + (a + 4.0) * k + (z() - 0.5) * s * 2, b * k + (z() - 0.5) * s * 2, 0.65 + (h - 0.65) * k + (z() - 0.5) * s), [Math.sin(z() * 6.28), Math.cos(z() * 6.28)]]; }, 900, 0.055, R.saksiY); Yp((z) => { const f = z() * 6.28, k = z() * 0.3; return [W(-4.0 + Math.cos(f) * k, Math.sin(f) * k, 0.68 + z() * 0.24), [Math.cos(f), Math.sin(f)]]; }, 420, 0.052, R.saksiY);
    // Yandaki yapının gri güvenlik kulübesi (levhasız)
    const [a0, a1, b0, b1] = [-7.5, -5.0, -2.2, 0.44]; X.yuzler(a0, a1, b0, b1).forEach((M, i) => { const V = i === 0 ? D4(0.35, 1.9, 1.15, 2.35) : i === 1 ? D4(0.75, 1.9, 1.75, 2.5) : null; pano("abDuzS", M, D4(0, M.l, -0.1, 2.9), 0, i ? R.kulube : R.kulubeA, undefined, V ? [V] : undefined); for (const h of [0.55, 1.1, 1.65, 2.2]) if (i !== 0) kutu("abKara", M, M.l / 2, h, M.l, 0.008, 0, 0.003, [1, 1, 1]); if (V) { pano("abCam", M, V, -0.05, [1, 1, 1]); yanlar("abBoya", M, kapa(V), 0, -0.05, R.demir); kutu("abBoya", M, (V[0][0] + V[1][0]) / 2, V[0][1], 0.05, V[2][1] - V[0][1], -0.05, 0.0, R.demir); } if (i === 0) kutu("abDuzS", M, 1.1, 1.06, 2.0, 0.04, 0, 0.22, R.kulubeK); kirSer(T, "abKir", M, [0, M.l, 0, 2.9], V ? [V] : undefined, 0.2 * i, 0.006, 2.6); });
    const C = [a0 - 0.75, a1 + 0.12, b0 - 0.2, b1 + 0.35]; X.yuzler(...C).forEach((M) => pano("abDuzS", M, D4(0, M.l, 2.9, 3.28), 0, R.kulubeA)); const Q = X.pol([[C[0], C[2]], [C[1], C[2]], [C[1], C[3]], [C[0], C[3]]]); Y("DuzS").duz(Q, null, g + 3.28, R.kulubeA, 4); Y("DuzS").duz([...Q].reverse(), null, g + 2.9, R.kulubeA, 4);
  }
  /* ---------- Sağdaki çiçeklik: taş oturaklı duvar ve kızıl uçlu alev çalısı ---------- */
  function sag() {
    const M = X.hat([0.02, 0.0], [8.6, 0.0]); for (let u = 0; u < 8.5; u += 0.43) { kutu("abYer", M, u + 0.215, -0.2, 0.422, 0.7, -0.2, 0, kar(sec(R.bank), 0.95 + r() * 0.1)); kutu("abYer", M, u + 0.215, 0.5, 0.424, 0.17, -0.34, 0.05, kar(sec(R.bankU), 0.96 + r() * 0.08)); } pano("abKara", M, D4(0, 8.6, -0.1, 0.5), -0.012, [1, 1, 1]); kirSer(T, "abKirK", M, [0, 8.6, -0.05, 0.5], undefined, 0.2, 0.005, 2.0); { const N = X.hat([8.6, 0], [8.6, -1.9]); pano("abYer", N, D4(0, 1.9, -0.1, 0.62), 0, R.bank[0]); } Y("Ahsap").duz(X.pol([[0.02, -1.9], [8.6, -1.9], [8.6, -0.25], [0.02, -0.25]]), null, g + 0.6, kar(R.kabuk, 0.8), 4);
    const L = [[0.75, 1.55], [1.7, 1.7], [2.7, 1.62], [3.7, 1.75], [4.6, 1.2], [5.6, 1.85], [6.7, 1.7], [7.7, 1.75]]; for (const [a, h] of L) calilik(S, "ab", P(a, -0.95), g + 0.66, { R: 0.78, H: h, n: 6200, L: R.alev, r, boy: 0.043, sivri: -0.35, koyu: 0.3 });
    yaprakla(S, "abOt", (z) => { const [a, h] = L[(z() * L.length) | 0], f = z() * 6.28, k = z() ** 0.6 * 0.62; return [W(a + Math.cos(f) * k, -0.95 + Math.sin(f) * k, 0.66 + h * (0.98 + z() * 0.2 - k * k * 0.5)), [Math.sin(f), Math.cos(f)]]; }, 1100, r, R.kizil, 0.042, true); yaprakla(S, "abOt", (z) => [W(0.1 + z() * 8.3, -0.15 - z() * 0.1, 0.8 + z() ** 0.8 * 1.3), X.n], 300, r, R.kizil, 0.038, true);
  }
  function yer() {
    const en = 0.4, boy = 0.62; for (let j = 0; j < (cep ? 6 : 10); j++) for (let a = -12 - (j % 2) * 0.05; a < 10; a += en) { const b = j * boy; Y("Yer").dort(W(a + 0.005, b + boy - 0.005, 0), W(a + en - 0.005, b + boy - 0.005, 0), W(a + en - 0.005, b + 0.005, 0), W(a + 0.005, b + 0.005, 0), [a, b + boy, a + en, b + boy, a + en, b, a, b], kar(sec(R.yer), 0.5 + r() * 0.12)); } Y("Yer").duz(X.pol([[-12.4, -2.4], [10.2, -2.4], [10.2, 6.2], [-12.4, 6.2]]), null, g - 0.008, R.yerH, 4);
    // Yağmur suyu ızgarası
    const p = [-0.56, 0.02], q = [1.1, 3.6], M = X.hat(p, q), l = M.l; Y("Boya").dort(...[[0, 0.09], [l, 0.09], [l, -0.09], [0, -0.09]].map(([u, d]) => M(u, 0.006, d)), [0, 0, 1, 0, 1, 1, 0, 1], [0.01, 0.01, 0.01]); for (let u = 0.03; u < l; u += cep ? 0.1 : 0.05) kutu("abBoya", M, u, 0.0, 0.022, 0.014, -0.085, 0.085, R.izgara); for (const d of [-0.1, 0.085]) kutu("abBoya", M, l / 2, 0, l, 0.016, d, d + 0.018, R.izgara);
    otlar(S, o, "ab", 60, (z) => [-1.98 + z() * 0.2, 0.03 + z() * 0.09, 0], R.ot, { boy: [0.03, 0.1] }); otlar(S, o, "ab", 46, (z) => [0.1 + z() * 5, 0.02 + z() * 0.04, 0], R.ot, { boy: [0.03, 0.09] });
  }
  /* ---------- Arkadaki büyük servi görünümlü ağaç ve kesme taş bina ---------- */
  function arka() {
    const q = P(-6.3, -4.3); govde(S, "abAhsap", [...q, g], 5, 0.26, r, R.kabuk); for (const [x, y, z, k, h, n] of [[0, 0, 3.0, 3.9, 5.4, 13000], [2.7, -0.8, 2.9, 2.7, 4.4, 8600], [-2.7, -0.8, 3.2, 2.9, 4.6, 8600], [0.5, -1.4, 3.0, 2.2, 3.8, 5000], [0.2, 0.3, 6.6, 2.6, 5.4, 6000], [1.5, -0.4, 5.4, 2.2, 4.2, 4600], [-1.3, 0.1, 6.0, 2.0, 4.0, 4200]]) calilik(S, "ab", [q[0] + x, q[1] + y], g + z, { R: k, H: h, n, L: R.cam, r, boy: 0.085, sivri: -0.1, koyu: 0.3 });
    calilik(S, "ab", P(1.0, -3.4), g + 0.5, { R: 1.1, H: 2.3, n: 2600, L: R.sarmasik, r, boy: 0.09, koyu: 0.35 });
    const B = [[-18.5, 2.1], [-3.7, 2.5], [-3.7, 5.3], [4.7, 5.7], [4, 26.8], [1.1, 26.6], [1.3, 22], [-19.2, 21.3]], E = (i) => X.ab(...B[i % 8]), Z = [5.0, 10.6, 16.2]; // subasman, kat silmesi, saçak
    for (let i = 0; i < 8; i++) {
      const M = X.hat(E(i), E(i + 1)), L = M.l, on = i < 4, del = []; const pen = (u, h, w, y) => del.push([u, h, w, y]);
      if (on) { const n = Math.max(1, Math.round((L - 2.6) / 2.9)); for (let k = 0; k < n; k++) { const u = 1.3 + ((L - 2.6) * (k + 0.5)) / n; if (L < 4) { pen(u, 6.4, 1.1, 2.6); pen(u, 11.9, 1.1, 2.6); } else for (const s of [-0.62, 0.62]) { pen(u + s, 6.4, 0.8, 2.6); pen(u + s, 11.9, 0.8, 2.6); } } }
      if (on && !cep) orgu(Y("Tas"), Y("Harc"), M, { u0: 0, u1: L, h0: -0.3, h1: Z[2], boy: [0.38, 0.46], en: [0.7, 1.3], g: 0.006, kose: 0.02, oyn: 0.006, pah: 0.008, kal: [0, 0.012], dip: -0.012, K: R.tas, harc: R.tasH, r, ara: 0, delik: del.map(([u, h, w, y]) => dik(u, w / 2, h, h + y)), ton: eskime(r, { H: Z[2], ak: 0.25, nem: 0.15, leke: 0.05 }) });
      else pano("abDuzS", M, D4(0, L, -0.3, Z[2]), 0, sec(R.tas), undefined, del.map(([u, h, w, y]) => D4(u - w / 2, u + w / 2, h, h + y))); if (on) kirSer(T, "abKirK", M, [0, L, 0, Z[2]], del.map(([u, h, w, y]) => D4(u - w / 2, u + w / 2, h, h + y)), i * 0.21, 0.016, 9);
      for (const [u, h, w, y] of del) { const V = D4(u - w / 2, u + w / 2, h, h + y); pano("abCam", M, V, -0.22, [1, 1, 1]); yanlar("abDuzS", M, kapa(V), 0.02, -0.22, R.silme); for (const s of [-1, 1]) { kutu("abBoya", M, u + s * (w / 2 - 0.05), h, 0.1, y, -0.22, -0.12, R.dograma); kutu("abDuzS", M, u + s * (w / 2 + 0.08), h - 0.05, 0.16, y + 0.1, 0, 0.05, R.silme); } for (const z of [0, y * 0.52, y - 0.1]) kutu("abBoya", M, u, h + z, w, 0.1, -0.22, -0.12, R.dograma); kutu("abDuzS", M, u, h - 0.18, w + 0.45, 0.14, 0, 0.14, R.silme); profil(Y("DuzS"), M, [[u - w / 2 - 0.2, h + y + 0.1], [u + w / 2 + 0.2, h + y + 0.1]], [[0, 0, 0.7], [0.02, 0.08, 0.9], [0.1, 0.12, 1], [0.16, 0.16, 1.03], [0.18, 0, 1]], R.silme); }
      for (const [h, k] of [[Z[0] - 0.4, 0.7], [Z[1], 1], [Z[2] - 0.3, 1.6]]) profil(Y("DuzS"), M, [[-0.2 * k, h], [L + 0.2 * k, h]], [[0, 0, 0.65], [0.04, 0.08 * k, 0.85], [0.16, 0.1 * k, 1], [0.22, 0.2 * k, 0.85], [0.34, 0.3 * k, 1.02], [0.44, 0.32 * k, 1.03], [0.46, 0, 1.04]], R.silme);
      if (on) for (const u of [0.45, L - 0.45]) for (let h = 0; h < Z[2] - 0.5; h += 0.62) if (h < Z[1] - 0.6 || h > Z[1] + 0.4) kutu("abDuzS", M, u, h, 0.92, 0.585, 0, 0.09, kar(sec(R.tas), 1.04));
    }
    Y("Kursun").duz(B, null, g + Z[2] + 0.16, [0.32, 0.33, 0.34], 4);
    // Doğu yüzündeki taş çıkma
    { const M = X.hat(E(3), E(4)), u0 = 6.0, u1 = 10.5, d = 1.25, y0 = Z[1] - 0.1, y1 = Z[2] - 0.2; pano("abDuzS", M, D4(u0, u1, y0, y1), d, R.tas[1]); for (const [u, s] of [[u0, 1], [u1, -1]]) { const V = [M(u, y0, 0), M(u, y0, d), M(u, y1, d), M(u, y1, 0)]; Y("DuzS").dort(...(s > 0 ? V : [V[1], V[0], V[3], V[2]]), [0, 0, 0.5, 0, 0.5, 2, 0, 2], R.tas[0]); } Y("DuzS").dort(M(u0, y0, d), M(u0, y0, 0), M(u1, y0, 0), M(u1, y0, d), [0, 0, 0, 0.5, 2, 0.5, 2, 0], kar(R.silme, 0.8)); for (const h of [y0, y1 - 0.2]) kutu("abDuzS", M, (u0 + u1) / 2, h, u1 - u0 + 0.3, 0.28, 0, d + 0.16, R.silme); for (const u of [u0 + 0.9, (u0 + u1) / 2, u1 - 0.9]) { pano("abCam", M, D4(u - 0.42, u + 0.42, 11.9, 14.5), d + 0.01, [1, 1, 1]); for (const s of [-0.42, 0.42]) kutu("abBoya", M, u + s, 11.9, 0.1, 2.6, d, d + 0.05, R.dograma); for (const h of [11.9, 13.2, 14.4]) kutu("abBoya", M, u, h, 0.9, 0.1, d, d + 0.05, R.dograma); } for (const u of [u0 + 0.2, u1 - 0.2]) for (let k = 0; k < 6; k++) kutu("abDuzS", M, u, y0 - 0.22 * (k + 1), 0.26, 0.225, 0, d * Math.cos((k / 6) * 1.5) * 0.95, kar(R.silme, 0.97)); }
  }
  o.yap = () => { const bos = (x, y) => { const [a, b] = ab(x, y); return a > -13 && a < 12 && b > -7 && b < 9; }; aralikAc(S, o, bos); bosalt(S, o, [[-13, 12, -7, 9]]); ayikla(S, o, (x, y) => !bos(x, y)); turbe(); sol(); sag(); yer(); arka(); };
  // Soldaki binanın yazısız kırmızı levhası, sarı bariyer babası ve sağda çitin üstünden görünen kırmızı levha
  cevreEkle(S, o, () => { const n = X.n; levhaA(S, P(-5.05, 0.75), g + 1.35, n, 0.85, 1.0, "#b3202a", { cer: "#e9e6e0" }); levhaA(S, P(4.6, -0.75), g + 2.35, n, 0.95, 0.42, "#a92630", { cer: "#e9e6e0" }); const p = P(-4.35, 1.7), t = [-n[1], n[0]]; S.kutu("duz", p, t, g, 0.42, 0.42, 0.1, [0.5, 0.49, 0.46], 1); S.torna("duz", p, [[0.1, g + 0.1], [0.1, g + 0.62], [0.13, g + 0.64], [0.13, g + 0.78], [0.02, g + 0.82]], 12, [0.72, 0.47, 0.06]); });
  return o;
}
