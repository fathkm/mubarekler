// ŞEHSUVAR VÂLİDE SULTAN TÜRBESİ (Nuruosmaniye Külliyesi, İstanbul; 18. yüzyıl ortası): kütüphane ile hünkâr kasrı arasında, sokak duvarının ardında kare planlı, kubbeli türbe.
// Dayanak: Commons'taki tek serbest fotoğraf (Nuruosmaniye_DSCF5190.jpg, R Prazeres, CC BY-SA 4.0). Fotoğrafın kamerası sokak duvarının pencerelerinden çözüldü; aynı kamerayla bulunan kütüphane planı haritadaki sınıra oturur.
// Türbenin yeri, kenarı, kasnağı, kuleleri ve pencere kotları bu çözümden. Tahminler: batı ve güney yüzleri (sade), giriş yönü ve önündeki revak (fotoğrafta görünmediği için çizilmedi), kasrın gövde derinliği.
// Yerel eksen: a sokaktan bakanın sağına (kuzey), b sokağa (doğu), h yukarı; b = 0 sokak duvarının yüzü.
import { cubuk } from "./hudayi.js";
import { kar, PI, profil, aralikAc } from "./cimcime-ortak.js";
import { dik, eskime, silmeCok, kubbe } from "./surici-orgu.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { D4 } from "./vezir-ortak.js";
import { T_ } from "./bursevi-hayrani-doku.js";
import { iz } from "./bulut-c-ortak.js";
import { ters, siraOr, sirala, topuzlu, doseme, kemerYuz } from "./bulut-e-ortak.js";
import { renk } from "./yapi.js";
import { svMalzeme } from "./sehsuvar-nuruosmaniye-doku.js";

const AZ = 75.53, O = [-2.38, -5.46], q = 4.06, HS = 7.35, SP = 2.12, HD = 5.18, HT = 5.63; // türbenin ortası, yarı kenarı, saçak kotu; sokak duvarının pencere aralığı, friz altı, tepesi
const R = {
  tas: T_(["#bebdb9", "#b8b7b3", "#c6c5c0", "#b1b0ac", "#bbb9b4", "#cac9c5"]), isli: T_(["#7f7d79", "#888681", "#777571", "#8f8c86", "#7b7873"]), kas: T_(["#cbc5b6", "#c4beaf", "#d1cbbd", "#beb8a9"]), harc: renk("#96938b"), silme: renk("#a5a198"), siyah: renk("#55534f"),
  siva: renk("#ada09b"), sivaK: renk("#9b8b86"), kursun: renk("#b9bcbf"), kursunK: renk("#53565a"), sacak: renk("#3b3b3c"), demir: renk("#23272a"), beyaz: renk("#cfcbc0"), alem: renk("#8f9390"), kaldirim: T_(["#96938d", "#8b8882", "#a09d96"]), sove: renk("#b9b5aa")
};
// Kütüphanenin görünen duvar köşeleri (doğudan kuzeye), fotoğraftan; arka köşeler haritadan
const KD = [[6.69, -4.14], [8.12, -3.89], [10.22, -2.6], [11.1, -2.5], [12.95, -1.93], [14.44, -1.32], [15.09, -1.55], [16.9, -2.8], [18.59, -3.05], [19.36, -3.38], [20.94, -5.63], [21.21, -6.38], [21.35, -9.42], [21.25, -13.2]], KA = [[19.45, -15.1], [10.6, -14.7], [6.6, -11]];

// Yarım daire / basık elips kemer: yay noktaları ve u'daki yükseklik
const basikN = (w, H, y, n, x = 0) => Array.from({ length: n + 1 }, (_, i) => { const f = PI - (i / n) * PI; return [x + w * Math.cos(f), y + H * Math.sin(f)]; }), basikF = (w, H, y, x = 0) => (u) => y + H * Math.sqrt(Math.max(0, 1 - ((u - x) / w) ** 2));

export function sehsuvarNuruosmaniye(S) {
  const X = eksen(S, [8.84, 7.35], AZ, [32, 22], 0.06), { P, ab, W: V, g, hat, pol, Q, n: n0, t: t0 } = X, cep = !!S.cep;
  const EV = [[25.75, 5.1], [31, 4.9], [30.7, -2.2], [24.6, -1.6]], TB = [[O[0] - q, O[1] - q], [O[0] + q, O[1] - q], [O[0] + q, O[1] + q], [O[0] - q, O[1] + q]], o = sahneO(S, X, {
    yari: 14, tepe: 13, icMalzeme: () => svMalzeme(S.cep), icKat: g, merkez: P(1.2, -2.5), hedefKay: [t0[0] * 4.6 - n0[0], t0[1] * 4.6 - n0[1]], bakisAyar: { u: 1.3, e: 0.05, d: 23.5, dik: { s: 1.35, e: 0.09, d: 23.5 } }, yayDar: [-14, 14],
    serbest: (x, y) => { const [a, b] = ab(x, y); if (b < 0.4 && b > -16 && a > -46 && a < 22.4) return false; if (b >= 0.4 && b < 10 && a > -14 && a < 24) return true; return undefined; },
    dolu: [pol(TB), Q(-7.9, 8.6, -0.6, 0), pol([...KD, ...KA]), Q(8.9, 22.1, -3, 0.35), Q(-24, -10, -9, -1.6), Q(-46, -24, -9, -0.6), pol(EV)],
    sil: (b) => (Math.hypot(b.m[0] + 0.6, b.m[1] + 3) < 8 && b.tur !== "cami") || Math.hypot(b.m[0] - 3.4, b.m[1] - 34.6) < 2.5, alan: [["andezitZ", Q(-46, 26, -16, 9.4)]], agac: [["cinar", ...P(-5.6, 2.0), 2.1]], yuru: [...P(19, 9.5), ...P(2.1, 1.6)]
  });
  o.ziyaret = () => [
    { yol: [V(22.5, 9.2, 1.7), V(19.5, 8.6, 1.7)], bak: V(0.5, -4.5, 6.4), ad: "Şehsuvar Vâlide Sultan Türbesi", yazi: "Nuruosmaniye Külliyesi’nde, sağdaki kütüphane ile soldaki hünkâr kasrının arasındadır. Kaynağa göre külliye 1749-1755 arasında yapıldı, mimarı Simeon Kalfa’dır. Şehsuvar Vâlide Sultan, III. Osman’ın annesidir; 1756’da vefat etti. Kütüphane, fotoğrafta görünen hâliyle çizildi." },
    { yol: [V(14.5, 8.2, 1.65), V(9.6, 7.4, 1.65)], bak: V(-0.6, -3.4, 7.2), ad: "Kubbe ve dalgalı saçak", yazi: "Kare planlı türbenin saçağı her yüzün ortasında yükselip iner. Köşelerde küçük kuleler, ortada pencereli kasnak ve kurşun kubbe vardır. Fotoğrafta görünmeyen batı ve güney yüzleri sade bırakıldı." },
    { yol: [V(5.4, 5.2, 1.65), V(2.6, 3.4, 1.65)], bak: V(2.12, 0, 3.1), ad: "Sokak duvarı", yazi: "Türbe, sokağa yedi kemerli penceresi olan taş bir duvarın ardındadır. Kaynağa göre türbe ile kasır arasındaki bölümde Hibetullah Sultan ve II. Mahmud’un çocukları yatar. Türbenin içini gösteren serbest bir fotoğraf bulunamadığı için ziyaret burada biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  takimla(S, "sv", o, R.tas, R.harc, 1756); const { r, T_: T } = o, { Y, sec, pano, yanlar, kutu } = T, uvT = (u, h) => [u / 3, h / 3], ab4 = [1, 1, 1];
  const or = (M, u0, u1, h0, h1, del, K, ton, ek = {}) => siraOr(T, K, R.harc, M, u0, u1, sirala(h0, h1, [0.3, 0.4], r), del, { ton, en: cep ? [0.9, 1.7] : [0.55, 1.25], ...ek });
  const yas = (H, k = 0.4) => eskime(r, { H, ak: k, nem: 0.3, leke: 0.16, akH: 1.8, nemH: 1.2 });
  // Yuvarlak kemerli alçı kafesli pencere
  function alciPen(M, x, w, h0, y, d = 0, c = R.sove, ic = 0.14) { const N = basikN(w, w * 0.92, y, cep ? 12 : 20, x), F = [[x - w, h0], [x + w, h0], ...N.slice().reverse()]; pano("svAlci", M, F, d - ic, ab4, (u, h) => [(u - x) / 0.3 + 0.5, h / 0.34]); yanlar("svDuz", M, [...F, F[0]], d, d - ic, kar(c, 0.8)); return F; }

  /* ---------- Türbe ---------- */
  const dalga = (u) => { const t = Math.abs(u) / 2.25; return HS + (t < 0.75 ? 0.85 * (1 - 1.2 * t * t) : t < 1 ? 0.276 * ((1 - t) / 0.25) ** 2 : 0.07 * Math.min(1, (t - 1) / 0.55)); };
  const US = Array.from({ length: 49 }, (_, i) => -q + (i / 48) * 2 * q);
  function turbe() {
    TB.forEach((_, k) => { const M = hat(TB[(k + 3) % 4], TB[(k + 2) % 4]), gor = k === 0 || k === 3, m = (u, h, d) => M(u + q, h, d), ust = US.map((u) => [u, dalga(u)]);
      const F = [[-q, 5.0], [q, 5.0], ...ust.slice().reverse()];
      if (!gor) pano("svTas", m, [[-q, -0.2], [q, -0.2], ...ust.slice().reverse()], 0, kar(R.tas[1], 0.92), uvT);
      else { pano("svTas", m, D4(-q, q, -0.2, 4.1), 0, kar(R.tas[1], 0.62), uvT); const yk = (h) => { let a = 0; while (a < 2.25 && dalga(a) > h) a += 0.03; return a; }, K = k ? R.tas : R.isli, w = 0.5, y = 6.72, N = basikN(w, w * 0.92, y, 20, 0);
        pano("svHarc", m, F.map(([u, h]) => [u, h > 5.1 ? h - 0.03 : h]), -0.02, R.harc, undefined, [[[-w - 0.1, 6.1], ...basikN(w + 0.1, 0.56, y, 20, 0), [w + 0.1, 6.1]]]);
        or(m, -q, q, 4.1, HS, [dik(0, 0.74, 6.05, 7.35)], K, yas(8, 0.45)); siraOr(T, K, R.harc, m, -2.2, 2.2, [HS, 8.2], [{ h0: HS, h1: 8.2, y: HS, w: (h) => [-9, -yk(h)] }, { h0: HS, h1: 8.2, y: HS, w: (h) => [yk(h), 9] }], { ton: yas(8, 0.3), en: [0.5, 1.1] });
        kemerYuz(T, "svTas", m, -0.74, 0.74, 6.05, 7.35, [[-w, 6.05], ...N, [w, 6.05]], { f: basikF(w, w * 0.92, y, 0), x: 0, w, H: [6.4, 6.72, 7.0], c: kar(K[0], 1.1), derz: R.harc }); alciPen(m, 0, w, 6.05, y); kutu("svDuz", m, 0, 5.97, 1.2, 0.08, -0.12, 0.05, kar(K[2], 1.05));
        for (const [W1, y0, H] of [[2.35, 6.5, 1.12], [1.7, 6.3, 1.12]]) profil(Y("Duz"), m, Array.from({ length: 33 }, (_, i) => { const f = PI - (i / 32) * PI; return [W1 * Math.cos(f), y0 + H * Math.sin(f)]; }), [[-0.05, 0, 0.6], [-0.035, 0.05, 0.9], [0.03, 0.055, 1.05], [0.05, 0, 0.6]], kar(K[1], 1.02)); }
      // Dalgalı saçak: altta ince silme, üstte ince kurşun kenar
      const yol = US.map((u, i) => [i === 0 ? -q : i === 48 ? q : u, dalga(u)]); profil(Y("Duz"), m, yol, [[-0.2, 0, 0.62], [-0.16, 0.07, 0.8], [-0.1, 0.09, 0.95], [-0.05, 0.2, 0.8], [-0.03, 0.34, 0.6]], gor && !k ? R.siyah : R.silme, { gonye: 1 }); profil(Y("Kursun"), m, yol, [[-0.03, 0.34, 0.8], [0.02, 0.36, 1], [0.05, 0.33, 1.1], [0.07, 0.2, 1.1]], R.sacak, { gonye: 1 });
      // Kurşun örtü saçaktan kasnağa toplanır
      for (let i = 1; i < 49; i++) { const e = (j) => { const u = US[j], f = Math.atan2(u, q) * 1, s = u * (1 + 0.2 / q); return [m(s, dalga(u) + 0.07, 0.2), m(3.2 * Math.sin(f), 8.02, 3.2 * Math.cos(f) - q)]; }, [a0, a1] = e(i - 1), [b0, b1] = e(i); Y("Kursun").dort(a0, b0, b1, a1, [i / 6, 0, (i + 1) / 6, 0, (i + 1) / 6, 0.6, i / 6, 0.6], kar(i % 6 ? R.kursun : R.kursunK, 1)); }
      if (gor) iz(T, "svIz", m, D4(-q, q, 5, 7.3), 5, 7.35, 0.012, { en: 6, kay: k * 2, c: [0.5, 0.48, 0.45] });
    });
    const C = P(...O), z = (L) => L.map(([a, h]) => [a, g + h]), n = cep ? 36 : 64;
    S.torna("svSiva", C, z([[3.4, 7.75], [3.4, 7.98], [3.27, 8.02], [3.27, 9.3]]), n, R.siva, 5, 0.6); S.torna("svDuz", C, z([[3.27, 9.28], [3.33, 9.31], [3.33, 9.38], [3.29, 9.4], [3.29, 9.47], [3.38, 9.52], [3.38, 9.6], [3.54, 9.68]]), n, R.sivaK); S.torna("svKursun", C, z([[3.54, 9.68], [3.57, 9.72], [3.55, 9.78], [3.12, 9.86]]), n, R.sacak);
    for (let k = 0; k < 8; k++) { // kuzeydoğuya bakan kamera için: 0 = doğu, artan açı kuzeye
      const f = (22.5 + 45 * k) * PI / 180, e = [Math.sin(f), Math.cos(f)], M = (u, h, d) => V(O[0] + e[0] * (3.27 + d) + e[1] * u, O[1] + e[1] * (3.27 + d) - e[0] * u, h); alciPen(M, 0, 0.47, 8.14, 8.79, 0.075, R.siva, 0.045); const N = basikN(0.47, 0.43, 8.79, 18, 0); profil(Y("Siva"), M, [[-0.47, 8.14], ...N, [0.47, 8.14]], [[0, 0.075, 0.9], [0.07, 0.07, 1.05], [0.09, -0.05, 0.7]], R.siva); kutu("svDuz", M, 0, 8.08, 1.12, 0.07, -0.08, 0.1, R.sivaK);
      ayak(f + PI / 8);
    }
    kubbe(S, "svKursun", C, g + 9.84, 3.14, 1.42, 24, R.kursun, { ara: 0 });
    S.torna("svDuz", C, z([[0.3, 11.2], [0.26, 11.3], [0.1, 11.36], [0.09, 11.5], [0.2, 11.62], [0.27, 11.76], [0.2, 11.88], [0.08, 11.96], [0.07, 12.08], [0.14, 12.16], [0.07, 12.25], [0.035, 12.34], [0.06, 12.4], [0.03, 12.46]]), 14, R.alem); { const N = Array.from({ length: 15 }, (_, i) => { const f = (-60 + i * 21.4) * PI / 180; return V(O[0] + Math.cos(f) * 0.12, O[1], 12.59 + Math.sin(f) * 0.13); }); for (let i = 1; i < 15; i++) cubuk(S, "svBoya", N[i - 1], N[i], 0.018, R.alem, 5); }
    for (const [i, j] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { const c = P(O[0] + i * 3.66, O[1] + j * 3.66); S.torna("svSiva", c, z([[0.63, 7.15], [0.6, 8.78]]), cep ? 18 : 30, R.siva, 5, 0.6); S.torna("svDuz", c, z([[0.6, 8.76], [0.64, 8.8], [0.64, 8.86], [0.72, 8.9]]), 26, R.sivaK); S.torna("svKursun", c, z([[0.72, 8.9], [0.73, 8.95], [0.6, 9.0]]), 26, R.sacak); S.torna("svKursun", c, z([[0.6, 8.99], [0.5, 9.12], [0.32, 9.24], [0.02, 9.3]]), 26, R.kursun); }
  }
  // Kasnak ayağı: iki kademeli ince sıva plaster
  function ayak(s) { const e = [Math.sin(s), Math.cos(s)], M = (u, h, d) => V(O[0] + e[0] * (3.27 + d) + e[1] * u, O[1] + e[1] * (3.27 + d) - e[0] * u, h); kutu("svSiva", M, 0, 8.02, 0.5, 1.27, -0.06, 0.05, R.siva); kutu("svSiva", M, 0, 8.02, 0.3, 1.27, -0.02, 0.1, kar(R.siva, 1.04)); }

  /* ---------- Sokak duvarı ---------- */
  function duvar() {
    const SD = kar(R.silme, 0.76), A = -7.9, B = 7.28, M = hat([A, 0], [B, 0]), u = (a) => a - A, w = 0.48, y = 4.46, X1 = [-3, -2, -1, 0, 1, 2, 3].map((i) => u(i * SP));
    or(M, 0, B - A, -0.2, HD, X1.map((x) => dik(x, 0.7, 2.58, HD)), R.isli, yas(HT, 0.5)); pano("svHarc", hat([B, -0.6], [A, -0.6]), D4(0, B - A, -0.2, 2.5), 0, R.harc);
    { const Mi = hat([B, -0.6], [A, -0.6]), del = X1.map((x) => { const v = B - A - x; return [[v - w, 2.58], [v + w, 2.58], ...basikN(w, 0.5, y, 14, v).slice().reverse()]; }); pano("svTas", Mi, D4(0, B - A, 2.5, HT), 0.002, kar(R.tas[1], 0.8), uvT, del.map((L) => L.slice().reverse())); }
    for (const x of X1) { const N = basikN(w, 0.5, y, cep ? 12 : 20, x), yol = [[x - w, 2.58], ...N, [x + w, 2.58]]; kemerYuz(T, "svTas", M, x - 0.7, x + 0.7, 2.58, HD, yol, { f: basikF(w, 0.5, y, x), x, w, H: [2.95, 3.35, 3.75, 4.1, 4.46], c: kar(R.isli[3], 1.02), derz: R.harc }); yanlar("svTas", M, [...yol, yol[0]].reverse(), 0.002, -0.6, kar(R.isli[1], 0.7));
      kutu("svDuz", M, x, 2.44, 1.5, 0.14, -0.05, 0.09, kar(SD, 0.95)); for (const s of [-1, 1]) { kutu("svDuz", M, x + s * 0.6, 4.38, 0.26, 0.1, 0, 0.1, SD); kutu("svDuz", M, x + s * 0.6, 4.3, 0.22, 0.08, 0, 0.06, kar(SD, 0.85)); } profil(Y("Duz"), M, basikN(w + 0.1, 0.6, y, 18, x), [[-0.05, 0.002, 0.7], [-0.04, 0.045, 1], [0.04, 0.05, 1.05], [0.06, 0.002, 0.7]], SD);
      topuzlu(S, "svBoya", M, x - w + 0.01, x + w - 0.01, 2.6, 4.92, -0.28, R.demir, { a: 0.16, b: 0.2, q: 0.011, k: 0.02, ust: basikF(w, 0.48, y, x) }); }
    // Pencereler arasında başlıklı plasterler, dipte çıkmalı kaide, üstte friz ve korniş
    for (const x of [0.42, ...X1.slice(1).map((x) => x - SP / 2)]) { const e = x < 1 ? 0.5 : 0.52; kutu("svTas", M, x, 1.72, e, HD - 1.72, 0, 0.12, kar(sec(R.isli), 1.12)); kutu("svDuz", M, x, HD - 0.3, e + 0.1, 0.1, 0, 0.19, SD); kutu("svDuz", M, x, HD - 0.42, e + 0.04, 0.05, 0, 0.15, kar(SD, 0.85)); kutu("svDuz", M, x, 1.72, e + 0.1, 0.16, 0, 0.17, SD); }
    kutu("svTas", M, (B - A) / 2, -0.2, B - A, 1.78, 0, 0.1, kar(R.tas[3], 0.8)); profil(Y("Duz"), M, [[0, 1.6], [B - A, 1.6]], [[-0.06, 0.1, 0.7], [-0.02, 0.2, 0.95], [0.08, 0.22, 1.05], [0.13, 0, 0.9]], SD);
    profil(Y("Duz"), M, [[0, HD], [B - A, HD]], [[0, 0.02, 0.7], [0.05, 0.1, 0.9], [0.08, 0.1, 0.8], [0.09, 0.05, 0.7], [0.22, 0.05, 0.95], [0.25, 0.14, 0.7], [0.33, 0.28, 0.85], [0.4, 0.33, 1], [0.44, 0.32, 1.1], [0.5, -0.1, 1.15], [0.45, -0.72, 1.1], [0.2, -0.72, 0.7]], SD);
    iz(T, "svIz", M, D4(0, B - A, 1.75, HD), 1.6, HD, 0.014, { en: 5, c: [0.3, 0.3, 0.29], delik: X1.map((x) => [[x - w, 2.58], ...basikN(w, 0.5, y, 14, x), [x + w, 2.58]]) }); iz(T, "svIz", M, D4(0, B - A, 0.2, 1.6), 0.1, 1.62, 0.112, { en: 3.5, kay: 1.3, c: [0.3, 0.3, 0.29] }); for (const x of [0.42, ...X1.slice(1).map((x) => x - SP / 2)]) iz(T, "svIz", M, D4(x - 0.25, x + 0.25, 1.9, HD - 0.4), 1.6, HD - 0.3, 0.128, { en: 2.6, kay: x * 1.7, c: [0.28, 0.28, 0.27] }); iz(T, "svNem", M, D4(0, B - A, 0, 1.55), 0, 1.7, 0.108, { en: 5, c: [0.5, 0.5, 0.46] });
    // Kuzey uçtaki ayak ve taş külahı
    const a0 = B, a1 = 8.6, L = [[a0, 0.12], [a1, 0.12], [a1, -1.1], [a0, -1.1]], ton = yas(HT, 0.25); for (let i = 0; i < 4; i++) { const Mp = hat(L[i], L[(i + 1) % 4]); or(Mp, 0, Mp.l, -0.2, HD + 0.1, [], R.tas, ton); }
    const p = ters(pol(L)); silmeCok(Y("Duz"), p, g + HD + 0.1, [[0, 0, 0.7], [0.1, 0.08, 0.9], [0.1, 0.16, 0.9], [0.24, 0.24, 0.8], [0.26, 0.33, 1.05]], R.silme); const t = V((a0 + a1) / 2, -0.49, 5.98), E = L.map(([a, b]) => [a + (a === a1 ? 0.26 : -0.26), b + (b > 0 ? 0.26 : -0.26)]); for (let i = 0; i < 4; i++) Y("Duz").dort(V(...E[i], HD + 0.43), V(...E[(i + 1) % 4], HD + 0.43), t, t, [0, 0, 0.5, 0, 0.25, 0.3, 0.25, 0.3], kar(R.tas[5], 1.08));
  }

  /* ---------- Kütüphane ---------- */
  const TAB = 5.0, DU = 9.62; // penceresiz ayak hizası, saçak altı
  function kutuphane() {
    const hep = [...KD, ...KA], kol = [0.5, 0.62, 0.7, 0.62, 0.72, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    // [kenar, üst sol/sağ, alt sol/sağ] dünya eksenindeki pencere ortaları ve yarı genişlikleri
    const PEN = [[[12.02, -2.24], 0.62], [[16.25, -2.4], 0.5], [[17.46, -2.87], 0.36], [[20.2, -4.57], 0.48], [[21.28, -7.82], 0.42]];
    hep.forEach((a, i) => { const b = hep[(i + 1) % hep.length], M = hat(a, b), l = M.l, gor = i > 0 && i < 13; pano("svTas", M, D4(0, l, -0.2, TAB), 0, kar(R.tas[1], 0.7), uvT); if (!gor) return pano("svTas", M, D4(0, l, TAB, DU), 0, kar(R.tas[1], 0.9), uvT);
      const L = PEN.map(([c, w]) => { const d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], u = (c[0] - a[0]) * d[0] + (c[1] - a[1]) * d[1], z = Math.abs((c[0] - a[0]) * d[1] - (c[1] - a[1]) * d[0]); return u > 0.2 && u < l - 0.2 && z < 0.5 ? [Math.max(w + 0.12, Math.min(l - w - 0.12, u)), w] : null; }).filter(Boolean), kk = kol[i] || 1, K = i < 5 ? R.isli : R.tas, t1 = yas(DU, i < 5 ? 0.6 : 0.4), ton = (...q1) => { const v = t1(...q1); return typeof v === "number" ? v * (0.82 + 0.18 * kk) : v; };
      or(M, 0, l, TAB, DU, L.flatMap(([u, w]) => [dik(u, w + 0.14, 5.3, 7.24), dik(u, w + 0.02, 7.5, 9.42)]), K, ton);
      for (const [u, w] of L) { altP(M, u, w, K); ustP(M, u, w, K); }
      iz(T, "svIz", M, D4(0, l, 6.6, DU), 6, DU, 0.014, { en: 6, kay: i * 1.7, c: i < 5 ? [0.3, 0.3, 0.3] : [0.42, 0.41, 0.4], delik: L.map(([u, w]) => D4(u - w - 0.02, u + w + 0.02, 6.62, 9.4)) }); for (const [a1, b1] of [[0, l]]) iz(T, "svIz", M, D4(a1, b1, 7.6, DU), 7.4, DU, 0.02, { en: 3.4, kay: i * 2.3 + 1, c: [0.22, 0.22, 0.22], delik: L.map(([u, w]) => D4(u - w - 0.02, u + w + 0.02, 7.62, 9.4)) }); iz(T, "svNem", M, D4(0, l, TAB, TAB + 1.5), TAB, TAB + 1.6, 0.018, { en: 5, kay: i, c: [0.3, 0.3, 0.29], delik: L.map(([u, w]) => D4(u - w - 0.16, u + w + 0.16, 5.24, 6.49)) }); });
    // Köşe plasterleri: ince taş şerit
    for (const i of [5, 6, 9, 10]) { const [a, b] = KD[i], p = KD[i - 1], s = KD[i + 1], f = Math.atan2(s[1] - p[1], s[0] - p[0]), M = (u, h, d) => V(a + Math.cos(f) * u - Math.sin(f) * d, b + Math.sin(f) * u + Math.cos(f) * d, h); kutu("svTas", M, 0, TAB, 0.3, DU - TAB, -0.2, 0.07, kar(sec(R.tas), 1.02)); }
    // Taban bilezikleri ve ağır saçak
    const p = ters(pol(hep)); silmeCok(Y("Duz"), p, g, [[0, TAB - 0.55, 0.6], [0.1, TAB - 0.4, 0.75], [0.12, TAB - 0.3, 0.85], [0.3, TAB - 0.16, 0.7], [0.32, TAB - 0.02, 0.9], [0, TAB + 0.08, 0.9]], R.siyah); silmeCok(Y("Duz"), p, g, [[0, DU - 0.12, 0.7], [0.08, DU - 0.04, 0.9], [0.1, DU + 0.1, 0.8], [0.26, DU + 0.22, 0.75], [0.3, DU + 0.36, 0.85], [0.52, DU + 0.46, 0.7]], R.siyah); silmeCok(Y("Kursun"), p, g, [[0.52, DU + 0.46, 0.7], [0.57, DU + 0.52, 0.9], [0.57, DU + 0.64, 1.05], [0.45, DU + 0.69, 1.3]], R.sacak);
    // Alçak kurşun dam, basık kasnak, kubbe
    const OK = [13.53, -7.34], C = P(...OK), z = (L) => L.map(([a, h]) => [a, g + h]), n = hep.length; hep.forEach((a, i) => { const b = hep[(i + 1) % n], c = (q1) => { const d = Math.hypot(q1[0] - OK[0], q1[1] - OK[1]), k = 3 / d; return V(OK[0] + (q1[0] - OK[0]) * k, OK[1] + (q1[1] - OK[1]) * k, 11.3); }, e = (q1) => { const d = Math.hypot(q1[0] - OK[0], q1[1] - OK[1]), k = (d + 0.45) / d; return V(OK[0] + (q1[0] - OK[0]) * k, OK[1] + (q1[1] - OK[1]) * k, DU + 0.68); }; Y("Kursun").dort(e(a), e(b), c(b), c(a), [0, 0, 1, 0, 1, 1, 0, 1], kar(R.kursun, 0.72)); });
    S.torna("svTas", C, z([[2.8, 11.1], [2.76, 12.86]]), cep ? 32 : 56, R.tas[1], 5, 0.6); S.torna("svDuz", C, z([[2.76, 12.8], [2.84, 12.88], [2.84, 12.96], [3.05, 13.06]]), 56, R.silme); S.torna("svKursun", C, z([[3.05, 13.06], [3.13, 13.12], [3.12, 13.18], [2.7, 13.28]]), 56, R.sacak); kubbe(S, "svKursun", C, g + 13.24, 2.76, 1.0, 20, R.kursun, { ara: 0 });
    for (let k = 0; k < 8; k++) { const f = (18.5 + 45 * k) * PI / 180, e = [Math.sin(f), Math.cos(f)], M = (u, h, d) => V(OK[0] + e[0] * (2.76 + d) + e[1] * u, OK[1] + e[1] * (2.76 + d) - e[0] * u, h); kutu("svDuz", M, 0, 11.94, 0.98, 0.9, -0.1, 0.03, kar(R.siyah, 0.9)); const L = Array.from({ length: 21 }, (_, i) => [0.34 * Math.cos((i / 20) * 2 * PI), 12.39 + 0.34 * Math.sin((i / 20) * 2 * PI)]); pano("svAlci", M, L.slice(0, 20), 0.045, ab4, (u, h) => [u / 0.24 + 0.5, h / 0.26]); profil(Y("Duz"), M, L, [[-0.04, 0.03, 0.7], [-0.02, 0.08, 1], [0.03, 0.08, 1], [0.04, 0.03, 0.7]], R.silme); }
  }
  // Altta söveli, demirli dikdörtgen pencere
  function altP(M, u, w, K) { const a = 5.44, b = 7.08, F = D4(u - w, u + w, a, b); pano("svCam", M, F, -0.22, ab4); yanlar("svDuz", M, [...F, F[0]], 0.05, -0.22, kar(R.sove, 0.75)); profil(Y("Duz"), M, [...F, F[0]].slice(0, 4), [[-0.14, 0, 0.7], [-0.13, 0.055, 0.95], [-0.02, 0.055, 1], [0, 0.03, 0.85]].map(([e, d, k]) => [e, d, k]), R.sove, { kapali: true }); kutu("svDuz", M, u, a - 0.2, 2 * w + 0.36, 0.08, 0, 0.1, R.sove); topuzlu(S, "svBoya", M, u - w + 0.01, u + w - 0.01, a, b, -0.06, R.demir, { a: 0.15, b: 0.15, q: 0.011, k: 0.02 }); void K; }
  // Üstte kaş kemerli, çapraz kafesli pencere: düz yan, içeri diş, basık tepe
  function ustP(M, u, w, K) { const Ys = 8.72, yay = [[-w, Ys], [-w * 0.97, Ys + 0.1], [-w * 0.86, Ys + 0.22], [-w * 0.72, Ys + 0.3], [-w * 0.7, Ys + 0.38], ...Array.from({ length: 13 }, (_, i) => { const f = PI - (i / 12) * PI; return [w * 0.66 * Math.cos(f), Ys + 0.4 + 0.27 * Math.sin(f)]; }), [w * 0.7, Ys + 0.38], [w * 0.72, Ys + 0.3], [w * 0.86, Ys + 0.22], [w * 0.97, Ys + 0.1], [w, Ys]].map(([a, h]) => [u + a, h]), F = [[u - w, 7.55], [u + w, 7.55], ...yay.slice().reverse()], c = kar(sec(K), 0.95), e = w + 0.03; pano("svKafes", M, F, -0.2, ab4, (a, h) => [(a - u) / 0.27 + 0.5, h / 0.33]); yanlar("svTas", M, [...F, F[0]], 0.004, -0.2, kar(c, 0.7));
    pano("svTas", M, [[u - e, Ys], ...yay, [u + e, Ys], [u + e, 9.43], [u - e, 9.43]], 0.003, c, uvT); for (const s of [-1, 1]) pano("svTas", M, s < 0 ? D4(u - e, u - w, 7.49, Ys) : D4(u + w, u + e, 7.49, Ys), 0.003, c, uvT); kutu("svDuz", M, u, 7.45, 2 * w + 0.3, 0.1, -0.1, 0.05, R.sove); profil(Y("Duz"), M, yay, [[-0.005, 0.004, 0.7], [0.0, 0.025, 1], [0.05, 0.025, 1.02], [0.06, 0.003, 0.7]], R.silme); }

  /* ---------- Kütüphanenin altındaki dükkânlar ---------- */
  function dukkan() {
    const A = 8.9, B = 22.1, bO = 0.35, H1 = 4.15, H2 = 4.62, AY = 19.5, M = hat([A, bO], [B, bO]), N = hat([B, bO], [B, -10.5]), u = (a) => a - A, tas = kar(R.isli[1], 0.72);
    const goz = (M1, x0, x1, h, kem = 0) => { const x = (x0 + x1) / 2, w = (x1 - x0) / 2, F = kem ? [[x0, 0], [x1, 0], ...basikN(w, kem, h - kem, 18, x).slice().reverse()] : D4(x0, x1, 0, h); pano("svKara", M1, F, -0.9, ab4); yanlar("svTas", M1, [...F, F[0]], 0.002, -0.9, kar(tas, 0.7)); return F; };
    const G = [[u(9.3), u(13.3), 3.35, 0], [u(13.85), u(16.5), 3.3, 0], [u(16.95), u(19.25), 3.62, 1.05], [u(19.75), u(21.75), 3.5, 0.7]], F1 = G.map((q1) => goz(M, ...q1)); pano("svTas", M, [[0, -0.2], [B - A, -0.2], [B - A, H2], [u(AY), H2], [u(AY), H1], [0, H1]], 0, tas, uvT, F1.map((L) => L.slice().reverse()));
    const G2 = [[0.9, 4.0, 3.5, 0.9], [4.9, 8.6, 3.5, 0.9]], F2 = G2.map((q1) => goz(N, ...q1)); pano("svTas", N, D4(0, N.l, -0.2, H2), 0, tas, uvT, F2.map((L) => L.slice().reverse())); pano("svTas", hat([A, -3], [A, bO]), D4(0, 3.35, -0.2, H1), 0, tas, uvT);
    for (const [M1, l0, l1, H] of [[M, 0, u(AY), H1], [M, u(AY), B - A, H2], [N, 0, N.l, H2]]) profil(Y("Duz"), M1, [[l0, H], [l1, H]], [[-0.25, 0.01, 0.7], [-0.2, 0.09, 0.9], [-0.1, 0.12, 0.8], [0, 0.2, 0.9], [0.06, 0.18, 1.1]], R.siyah, { gonye: 0 });
    for (const [a0, a1, b0, b1, h] of [[A, AY, -4.2, bO + 0.18, H1], [AY, B + 0.18, -10.5, bO + 0.18, H2]]) doseme(Y("Kursun"), V, a0, a1, b0, b1, h + 0.06, 3, kar(R.kursunK, 1.1)); pano("svTas", hat([AY, bO], [AY, -4]), D4(0, 4.35, H1, H2 + 0.06), 0, tas, uvT); pano("svTas", hat([AY, -4], [AY, bO]), D4(0, 4.35, H1, H2 + 0.06), 0, tas, uvT);
    iz(T, "svIz", M, D4(0, B - A, 2.6, H1), 2.4, H1, 0.012, { en: 5, c: [0.25, 0.25, 0.24], delik: F1.map((L) => L.filter(([, h]) => h > 2.6).length > 2 ? [L[0], L[1], ...L.slice(2)].map(([a, h]) => [a, Math.max(2.61, h)]) : L) });
    // Ön yüz: granit ayaklar, tabelaların yazısız zemini, vitrinler
    const cam = (M1, x0, x1, h0, h1, d) => { pano("svCam", M1, D4(x0, x1, h0, h1), d, ab4); for (const x of [x0, (x0 + x1) / 2, x1]) kutu("svBoya", M1, x, h0, 0.05, h1 - h0, d - 0.02, d + 0.03, R.alem); for (const h of [h0, h1]) kutu("svBoya", M1, (x0 + x1) / 2, h - 0.025, x1 - x0, 0.05, d - 0.02, d + 0.03, R.alem); };
    kutu("svBoya", M, u(12.1), 2.5, 2.4, 0.5, -0.3, 0.03, renk("#8f2a25")); kutu("svBoya", M, u(15.2), 2.45, 2.5, 0.42, -0.3, 0.03, renk("#1d1c1d")); cam(M, u(9.5), u(12.9), 0.9, 2.45, -0.6); cam(M, u(14.1), u(16.3), 0.9, 2.4, -0.6); for (const [x, w] of [[u(11.2), 3.4], [u(15.2), 2.2]]) kutu("svDuz", M, x, 0, w, 0.9, -0.75, -0.55, R.silme);
    pano("svGranit", M, D4(u(16.95), u(19.25), 1.98, 2.55), -0.05, ab4, (x, h) => [x, h]); for (const [a, b] of [[16.95, 17.3], [18.02, 18.2]]) pano("svGranit", M, D4(u(a), u(b), 0, 1.98), -0.05, ab4, (x, h) => [x, h]); pano("svIsik", M, D4(u(18.25), u(19.2), 0.55, 1.9), -0.35, ab4); pano("svGranit", M, D4(u(18.2), u(19.25), 0, 0.5), -0.05, ab4, (x, h) => [x, h]); cam(M, u(17.0), u(19.2), 2.57, 3.55, -0.12);
    for (const [a, b] of [[16.55, 16.95], [19.25, 19.75], [21.75, 22.1]]) pano("svGranit", M, D4(u(a), u(b), 0, 1.75), 0.012, ab4, (x, h) => [x, h]); kutu("svBoya", M, u(20.75), 2.35, 1.95, 0.42, -0.3, 0.03, renk("#1d1c1d")); cam(M, u(19.8), u(21.7), 0.95, 2.3, -0.5); kutu("svDuz", M, u(20.75), 0, 1.95, 0.95, -0.65, -0.45, R.beyaz);
    for (const [x0, x1] of [[0.95, 3.95], [4.95, 8.55]]) { cam(N, x0, x1, 0.1, 2.3, -0.5); kutu("svBoya", N, (x0 + x1) / 2, 2.35, x1 - x0, 0.4, -0.3, 0.03, renk(x0 < 2 ? "#23201c" : "#7c2a24")); }
    // Tenteler: eğik bez, ön etek, taşıyıcı kollar
    const tente = (tam, M1, x0, x1, h0, h1, z, c, uv) => { const ad = tam.slice(2); Y(ad).dort(M1(x0, h1, z), M1(x1, h1, z), M1(x1, h0, 0.05), M1(x0, h0, 0.05), [x0 / uv, 0, x1 / uv, 0, x1 / uv, 1, x0 / uv, 1], c); Y(ad).dort(M1(x0, h1 - 0.24, z), M1(x1, h1 - 0.24, z), M1(x1, h1, z), M1(x0, h1, z), [x0 / uv, 0, x1 / uv, 0, x1 / uv, 0.2, x0 / uv, 0.2], kar(c, 0.9)); for (const x of [x0 + 0.05, x1 - 0.05]) cubuk(S, "svBoya", M1(x, h1 - 0.02, z), M1(x, 2.75, 0.04), 0.014, R.alem, 5); cubuk(S, "svBoya", M1(x0, h1, z), M1(x1, h1, z), 0.02, R.alem, 5); };
    tente("svBez", M, u(9.0), u(13.5), 3.72, 3.0, 2.0, renk("#c9c0ad"), 2); tente("svBez", M, u(13.8), u(16.55), 3.66, 3.1, 1.5, renk("#b4bab8"), 2); tente("svTente", M, u(19.55), u(22.05), 3.55, 3.05, 1.35, ab4, 1.1); tente("svBez", N, 0.9, 4.1, 3.75, 2.9, 1.2, renk("#3c3c3e"), 2);
    { const x = u(18.1), L = Array.from({ length: 17 }, (_, i) => { const f = PI - (i / 16) * PI; return [x + 1.2 * Math.cos(f), 2.5 + 1.12 * Math.sin(f)]; }); profil(Y("Boya"), M, L, [[0.02, 0.35, 0.7], [0.02, 0.36, 1], [0.12, 0.02, 1.1], [0.02, 0.02, 0.6]], renk("#6a2f2f")); }
  }

  /* ---------- Hünkâr kasrı ve geride kalan kanatlar: yalnız seçilen kütleler ---------- */
  function kasir() {
    const kutle = (L, h0, h1, gor, K, ek = {}) => { L.forEach((a, i) => { const M = hat(a, L[(i + 1) % L.length]); if (gor.includes(i)) or(M, 0, M.l, h0, h1, ek.del?.[i] ?? [], K, yas(h1, 0.35), { en: cep ? [1.2, 2] : [0.8, 1.7] }); else pano("svTas", M, D4(0, M.l, h0, h1), 0, kar(K[1], 0.92), uvT); }); const p = ters(pol(L)); silmeCok(Y("Duz"), p, g, [[0, h1 - 0.25, 0.75], [0.08, h1 - 0.18, 0.95], [0.1, h1 - 0.08, 0.85], [0.3, h1, 0.8]], R.silme); silmeCok(Y("Kursun"), p, g, [[0.3, h1, 0.8], [0.34, h1 + 0.05, 1], [0.3, h1 + 0.1, 1.2]], R.sacak, R.kursun); };
    // Alçak kanat: kuzey yüzünde iki söveli pencere
    const K1 = [[-24, -1.2], [-9.95, -1.8], [-11.6, -6.2], [-24, -6.2]], M1 = hat(K1[1], K1[2]), PK = [[0.95, 0.42], [2.75, 0.42]]; kutle(K1, 4.6, 11.8, [0, 1], R.kas, { del: { 1: PK.map(([u, w]) => dik(u, w + 0.12, 8.15, 9.75)) } }); for (const [u, w] of PK) { const F = D4(u - w, u + w, 8.27, 9.63); pano("svCam", M1, F, -0.16, ab4); yanlar("svDuz", M1, [...F, F[0]], 0.04, -0.16, kar(R.sove, 0.8)); profil(Y("Duz"), M1, F, [[-0.12, 0, 0.7], [-0.11, 0.045, 1], [-0.01, 0.045, 1], [0, 0.02, 0.8]], R.sove, { kapali: true }); kutu("svBoya", M1, u, 8.27, 0.07, 1.36, -0.15, -0.08, renk("#7d4a35")); for (const h of [8.72, 9.18]) kutu("svBoya", M1, u, h, 2 * w, 0.035, -0.15, -0.1, R.beyaz); }
    K1.forEach((a, i) => { const M = hat(a, K1[(i + 1) % 4]); pano("svTas", M, D4(0, M.l, -0.2, 4.6), 0, kar(R.isli[1], 0.8), uvT); }); iz(T, "svIz", hat(K1[0], K1[1]), D4(0, 14, 1, 11.6), 0, 11.8, 0.014, { en: 7, c: [0.25, 0.25, 0.24] });
    const z = (L) => L.map(([a, h]) => [a, g + h]); for (const a of [-12.6, -18.5]) kubbe(S, "svKursun", P(a, -3.9), g + 11.88, 1.9, 0.8, 16, R.kursun, { ara: 0 });
    // Yüksek kanat ve bacası
    const c = [-11.7, -5.8], e = [-0.2, -0.98], f = [-0.953, 0.3], K2 = [c, [c[0] + e[0] * 7, c[1] + e[1] * 7], [c[0] + e[0] * 7 + f[0] * 9, c[1] + e[1] * 7 + f[1] * 9], [c[0] + f[0] * 9, c[1] + f[1] * 9]]; kutle(K2, -0.2, 13.8, [0, 3], R.kas); for (const [i, j] of [[2.2, 2.3], [2.2, 6.5], [6, 2.3]]) kubbe(S, "svKursun", P(c[0] + f[0] * i + e[0] * j, c[1] + f[1] * i + e[1] * j), g + 13.86, 1.75, 0.8, 16, R.kursun, { ara: 0 });
    const b = P(c[0] + f[0] * 0.45 + e[0] * 0.45, c[1] + f[1] * 0.45 + e[1] * 0.45); S.torna("svTas", b, z([[0.36, 13.8], [0.33, 15.6]]), 8, R.kas[1]); S.torna("svDuz", b, z([[0.33, 15.58], [0.46, 15.66], [0.46, 15.72], [0.12, 15.82], [0.05, 15.95], [0.01, 16.02]]), 8, R.kursunK);
    // Güneydeki kanat ile camiye uzanan rampa: fotoğrafta seçilmediği için düz taş kütle
    const duz = (L, h) => { L.forEach((a, i) => { const M = hat(a, L[(i + 1) % L.length]); pano("svTas", M, D4(0, M.l, -0.4, h), 0, kar(R.isli[3], 0.95), uvT); }); silmeCok(Y("Duz"), ters(pol(L)), g, [[0, h - 0.15, 0.8], [0.18, h, 0.9], [0.18, h + 0.1, 1.05]], R.silme, R.kursun); }; { const L = [[-11.4, -9.4], [-9.9, -1.75], [O[0] - q + 0.05, -1.75], [O[0] - q + 0.05, -9.4]]; L.forEach((a, i) => { const M = hat(a, L[(i + 1) % 4]); pano("svTas", M, D4(0, M.l, -0.2, 6.5), 0, kar(R.isli[2], 0.9), uvT); }); silmeCok(Y("Kursun"), ters(pol(L)), g, [[0, 6.3, 0.6], [0.16, 6.42, 0.8], [0.18, 6.52, 1]], R.sacak, R.kursun); } // türbe ile kasır arasındaki bölüm: yüksekliği yaklaşık
    duz([[-46, -8.6], [-45.8, 0], [-24, -0.6], [-24, -8.6]], 7.2); duz([[-26, -8.6], [-35.4, -31], [-29.6, -34.6], [-19, -18.6], [-13, -13.4], [-13, -8.6]], 6.4);
  }
  // Meydanın köşesindeki komşu bina: fotoğrafta yalnız ak yüzünün kenarı görünür; yeri haritadan, yüzleri sade
  function komsu() { const L = ters(pol(EV)); L.forEach((a, i) => { const b = L[(i + 1) % 4], l = Math.hypot(b[0] - a[0], b[1] - a[1]); Y("Siva").dort([...a, g - 0.4], [...b, g - 0.4], [...b, g + 10.5], [...a, g + 10.5], [0, 0, l / 4, 0, l / 4, 2.7, 0, 2.7], renk("#cfccc4")); }); silmeCok(Y("Duz"), L, g, [[0, 3.5, 0.8], [0.08, 3.56, 1], [0.08, 3.7, 1.05], [0, 3.74, 1]], renk("#bdbab2")); silmeCok(Y("Duz"), L, g, [[0, 10.3, 0.8], [0.12, 10.4, 1], [0.12, 10.7, 1.05]], renk("#bdbab2"), renk("#a9a69f")); }
  function yer() { doseme(Y("Asfalt"), V, -30, 24, 2.6, 9.5, 0.012, 4, [0.8, 0.77, 0.73]); const y1 = (a0, a1, b0, b1) => { doseme(Y("Duz"), V, a0, a1, b0, b1, 0.1, 4, kar(R.kaldirim[0], 0.85)); for (let a = a0 + 0.45; a < a1; a += 0.9) S.kutu("svDuz", P(a, b1 + 0.09), t0, g - 0.12, 0.88, 0.18, 0.235, kar(sec(R.kaldirim), 0.95 + r() * 0.1)); for (let b = b0 + 0.6; b < b1; b += 0.6) S.kutu("svHarc", P((a0 + a1) / 2, b), t0, g + 0.094, a1 - a0, 0.012, 0.009, kar(R.harc, 0.8)); }; y1(-24, 22.3, 0, 2.5); doseme(Y("Duz"), V, -7.8, 21, -15, 0, 0.03, 4, kar(R.kaldirim[1], 0.8)); }
  o.yap = () => { const bos = (x, y) => { const [a, b] = ab(x, y); return a > -47 && a < 23.5 && b > -16 && b < 9.5; }; aralikAc(S, o, bos); bosalt(S, o, [[-47, 23.5, -16, 9.5]]); turbe(); duvar(); kutuphane(); dukkan(); kasir(); komsu(); yer(); };
  return o;
}
