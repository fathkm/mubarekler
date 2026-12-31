// ATİK ALİ PAŞA CAMİİ HAZİRESİ (Çemberlitaş): meydana bakan pencereli hazire duvarı, ardında altı ayaklı kubbeli açık türbe, arkada cami.
// Dayanak: Azerifactory'nin Commons'taki fotoğrafı (CC BY-SA 4.0) ile haritadaki cami ve türbe sınırı. Kamera haritadaki köşelerden çözüldü; bütün boylar bu çözümden (yaklaşık onda bir yanılabilir).
// Görünenler: duvarın iki yüzü, türbenin üç yüzü ve kubbesi, caminin kıble ve kuzeydoğu yüzleri, kubbe, minarenin üst kısmı. Tahminler: Divanyolu ve batı yüzleri (sade), son cemaat yeri, minarenin altı ve şerefesi, hazirenin içindeki taşların yerleri.
// Konum: x doğu, y kuzey, h meydandan yukarı (metre). W(p, q) duvarı saat yönünün tersine dolaşır; yüzü dışarı bakar.
import { izTakim } from "./bulut-k-iz.js";
import { yum, icKubbe } from "./bursa-ortak.js";
import { cubuk } from "./hudayi.js";
import { kar, PI, aralikAc } from "./cimcime-ortak.js";
import { sivN, sivF, kemerTas } from "./ahmed-gazi-becin-ortak.js";
import { ofset } from "./yapi.js";
import { orgu, kemB, eskime, silmeCok, kubbe, lokma, dik } from "./surici-orgu.js";
import { eksen, sahneO, takimla, icinde, cimen } from "./sahabe-ortak.js";
import { D4, kapa, kemL, cali } from "./vezir-ortak.js";
import { iz, yolBosalt, govde as dalGovde } from "./bulut-c-ortak.js";
import { hazireTas } from "./hazire-tas-ortak.js";
import { mezarlar } from "./dort-turbe-ortak.js";
import { R, aaMalzeme } from "./atik-ali-haziresi-doku.js";
import { sokakK, agacKoy } from "./cevre-k.js";

const HZ = 1.5, DH = 3.6, KOR = 12.75; // hazire zemini, duvar üstü, cami silmesi
const W0 = [7.6, -16.9], W1 = [8.9, 2.6], W2 = [-17.3, 32.9], ARKA = [[-30.7, 41.2], [-37.7, 25.7], [-55, 27.7], [-60.4, -4], [-53.8, -4.5], [-53.8, -11.8]], CEVRE = [W0, W1, W2, ...ARKA];
const CA = [-47.3, 6], CB = [-30.1, -12.6], CC = [-22.9, -6.1], CD = [-17.3, -12.2], CE = [-4.4, -0.5], CF = [-10.1, 5.6], CG = [-4.2, 11], CH = [-21.5, 29.7], CAMI = [CA, CB, CC, CD, CE, CF, CG, CH];
const e = [0.7377, 0.6752], n = [0.6827, -0.7307], K0 = [(CC[0] + CF[0]) / 2, (CC[1] + CF[1]) / 2], yer2 = (p, a, b) => [p[0] + e[0] * a + n[0] * b, p[1] + e[1] * a + n[1] * b], KUB = yer2(K0, 0, -9.2); // a kıble duvarı boyunca, b kıbleye doğru
const TC = [1.48, -2.28], TR = 4.7, TA = 0.15, ALTI = Array.from({ length: 6 }, (_, i) => { const f = TA - (i * PI) / 3; return [TC[0] + TR * Math.sin(f), TC[1] + TR * Math.cos(f)]; }); // saat yönünün tersine
const uz = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);

export function atikAliHaziresi(S) {
  const X = eksen(S, [0, 0], 90, [60, 60], 0.06), { g, hat } = X, cep = !!S.cep, W = (p, q) => hat([p[1], p[0]], [q[1], q[0]]), V = (x, y, h) => [x, y, g + h];
  const o = sahneO(S, X, {
    T: (x, y) => [x, y], yari: 34, tepe: 30, vakit: "ogle", icMalzeme: () => aaMalzeme(cep), icKat: g, merkez: [-7, 1.5], bakisAyar: { u: 0.02, e: 0.03, d: 44, dik: { s: 0.03, e: 0.05, d: 47 } }, yayDar: [-4, 9], yama: { m: [4, 0], y: 26 },
    yer: (x, y, h) => { const d = Math.max(Math.hypot(Math.max(0, -58 - x, x - 46), Math.max(0, -17.6 - y, y - 42)), 0); return g - 0.03 + (h - g + 0.03) * yum(0, 12, d); },
    serbest: (x, y) => (icinde(CEVRE, x, y) ? false : x > 8 && x < 44 && y > -16 && y < 36 ? !(x < 10.2 && y < 0.6) : undefined), dolu: [CEVRE], sil: (b) => /Atik Ali Pa/.test(b.ad || "") && !/Medrese/.test(b.ad), alan: [["andezitZ", [[8, -17], [45, -17], [45, 40], [-14, 40], [-14, 30], [8.4, 3]]], ["cim", [[8.4, -13.5], [15.4, -12], [18.6, -3.2], [9.2, 0.8]]], ["asfalt", [[18.4, -17], [45, -17], [45, 40], [10, 40], [10.4, 14], [18.4, 8]]]],
    agac: [], yuru: [30, -5, 12.5, 2.6]
  });
  o.ziyaret = () => [
    { yol: [V(34, -6, 1.7), V(27, -4, 1.7)], bak: V(-4, 1, 8.2), ad: "Meydandan bakış", yazi: "Önde pencereli hazire duvarı, ardında altı ayaklı açık türbenin kubbesi, arkada Atik Ali Paşa Camii görünür. Camiyi yaptıran Hadım Atik Ali Paşa 1511’de savaşta şehit düştü ve buraya gömülmedi. Yalnız meydana bakan yüzler fotoğraftan çizildi; öteki yüzler yaklaşıktır." },
    { yol: [V(21.4, -6.2, 1.7), V(16, -6.5, 1.7)], bak: V(3, -2.6, 5.2), ad: "Açık türbe", yazi: "Kubbesi altı taş ayağa oturur; araları kemerle açıktır. Kimin için yapıldığı bilinmez. İçinde üç büyük, üç küçük sanduka vardı; son onarımlarda kaldırıldı. Hazireye girilen yer fotoğrafta görünmediği için türbeye duvarın dışından bakılır." },
    { yol: [V(15.5, 1.2, 1.7), V(12.4, 3.6, 1.7), V(8.8, 4.85, 1.75)], bak: V(2.6, -0.7, 3.5), ad: "Hazire penceresi", yazi: "Demir parmaklıklı pencereler sokaktan geçenin içeri bakıp dua etmesi içindir. Hazirenin zemini meydandan yüksektir. Eski Divanyolu üzerinde olduğu için buraya pek çok devlet adamı gömüldü; yol için daraltılırken bazı kabirler kayboldu. İçerideki taşların yerleri yaklaşıktır, üstlerine yazı konmadı." },
    { yol: [V(10.6, 7.4, 1.7), V(9.6, 16.4, 1.7)], bak: V(-8.6, 15.2, 7.2), ad: "Caminin yanı", yazi: "Duvarın ardında caminin kuzeydoğu yüzü yükselir: altta sağır kemerli gözler, üstte taş kafesli ikişer pencere, daha yukarıda köşe odalarının küçük kubbeleri ve on altı pencereli büyük kubbe. Burada yatanların hepsi için bir Fâtiha okunur." }
  ];
  o.insan = () => [[24.2, 4.6, g, CG, "oturan", "amca"]].slice(1); takimla(S, "aa", o, R.tas, R.harc, 1509); const { r, T_: T } = o, { Y, sec, pano, yanlar, kutu } = T, ton = (c, k = 0.04) => kar(c, 1 - k + r() * 2 * k), kay = (k) => (u, h) => [u / 4 + k * 0.37, h / 4 + k * 0.13];
  const LEV = (M, a, b, h0, h1, d, c, ad = "aaDuz") => kutu(ad, M, (a + b) / 2, h0, b - a, h1 - h0, -0.2, d, c);

  /* ---------- Taş kafesli pencere: söve, derin yan yüzler, kafes, arkada karanlık ---------- */
  function kafesP(M, x, w, a, y, H, { cer = 0.16, dip = -0.28, cik = 0.03 } = {}) {
    const F = kemL(x, w, a, y, H, cep ? 10 : 18), G = kemL(x, w + cer, a - 0.02, y, H + cer, cep ? 10 : 18);
    yanlar("aaDuz", M, kapa(F), cik, dip, kar(R.duvar, 0.72)); pano("aaDuz", M, G, cik, kar(R.duvar, 1.06), undefined, [F]); yanlar("aaDuz", M, kapa(G), 0, cik, kar(R.duvar, 0.75)); pano("aaKara", M, F, dip - 0.12); pano("aaPetek", M, F, dip + 0.08, R.beyaz, (u, h) => [(u - x) / 0.96, h / 0.84]); return F;
  }
  /* ---------- Cami ---------- */
  const M_ = (i) => W(CAMI[i], CAMI[(i + 1) % 8]);
  function duvarYuz(M, z0, z1, k, del = [], c = R.duvar) { pano("aaDuvar", M, D4(0, M.l, z0, z1), 0, c, kay(k), del); iz(T, "aaIz", M, D4(0, M.l, Math.max(z0, z1 - 4), z1), z1 - 4, z1, 0.006, { en: 7, kay: k * 2.1, delik: del.filter((d) => d.some((q) => q[1] > z1 - 4)) .map((d) => d.map(([u, h]) => [u, Math.max(z1 - 3.98, h)])) }); }
  // Kesme taş sıraları: rengi ayrılan bloklar, derz çizgileri, silme altından inen kara yağmur izleri
  const izT = izTakim({ pano, r, cep }); function siralar(M, u0, u1, z0, z1, del = [], n = 1) { const H = 0.44, bos = (a, b, h0, h1) => del.some((D) => { const U = D.map((q) => q[0]), Z = D.map((q) => q[1]); return b > Math.min(...U) - 0.2 && a < Math.max(...U) + 0.2 && h1 > Math.min(...Z) - 0.2 && h0 < Math.max(...Z) + 0.2; }); for (let j = 0; z0 + j * H < z1 - 0.1; j++) { const h0 = z0 + j * H, h1 = Math.min(z1, h0 + H - 0.018); for (let u = u0 + r() * 0.6; u < u1 - 0.3; ) { const l = 0.5 + r() * 0.75, b = Math.min(u1, u + l), q = r(); if (q < 0.42 * n && !bos(u, b, h0, h1)) pano("aaDuvar", M, D4(u + 0.01, b - 0.01, h0, h1), 0.004, kar(R.duvar, q < 0.12 ? 0.6 + r() * 0.12 : q < 0.27 ? 0.8 + r() * 0.08 : 1.1 + r() * 0.12), kay(j)); u = b; } if (!cep) izT.harc("aaDuz", M, [u0, u1], [h0 - 0.009], Math.round((u1 - u0) * 0.8), 0.0055, kar(R.duvar, 0.45), { boy: [0.5, 1.6], en: [0.006, 0.013], bos: (a, h) => bos(a, a, h, h) }); }
    for (let i = 0; i < (u1 - u0) * (cep ? 1 : 3) * n; i++) { const u = u0 + 0.1 + r() * (u1 - u0 - 0.2), b = 0.25 + r() ** 2 * 1.9, w = 0.015 + r() * 0.05; if (!bos(u - w, u + w, z1 - b, z1)) izT.akinti("aaDuz", M, u, z1, w, b, 0.0062, kar(R.duvar, 0.46 + r() * 0.25)); } }
  // Alt sıra: dikdörtgen pencere, üstünde sağır kemer
  function altGoz(M, x) { const c = kar(R.duvar, 0.97); for (const s of [-1, 1]) kutu("aaDuz", M, x + s * 1.02, HZ, 0.16, 5.2, 0, 0.07, c); kutu("aaDuz", M, x, 6.7, 2.36, 0.16, 0, 0.1, c); const P = sivN(0.86, 0.8, 5.0, 16, x); pano("aaDuz", M, [[x - 0.86, 4.78], [x + 0.86, 4.78], ...[...P].reverse()], 0.012, kar(R.duvar, 0.86)); kemerTas(Y("Duz"), M, 0.86, 0.8, 5.0, 0.16, 0.02, 9, () => ton(kar(R.duvar, 1.03)), { x }); for (const s of [-1, 1]) kutu("aaDuz", M, x + s * 0.72, 2.5, 0.2, 2.1, 0, 0.06, c); kutu("aaDuz", M, x, 4.55, 1.64, 0.2, 0, 0.07, c); pano("aaKara", M, D4(x - 0.62, x + 0.62, 2.6, 4.55), 0.015); lokma(S, "aaBoya", M, x - 0.62, x + 0.62, 2.6, 4.55, 0.04, R.demir, { a: 0.2, q: 0.013, k: 0.013 }); }
  function cami() {
    const pc = (x, w = 0.52) => [x, w, 7.8, 9.5, 0.68], P = { 6: [pc(3.8), pc(6.45), pc(12.25), pc(14.85)], 5: [pc(1.95, 0.55), pc(4.2, 0.55)], 4: [pc(2.95, 0.55)], 1: [pc(3.8, 0.55)], 3: [pc(3.4, 0.55), pc(8.7, 0.55), pc(14, 0.55)], 2: [pc(5.3, 0.55)], 0: [pc(10.6), pc(13.2), pc(19), pc(21.6)] };
    for (let i = 0; i < 8; i++) { const M = M_(i), L = (P[i] || []).map((q) => kafesP(M, ...q)); const son = i === 6 ? [[19.9, 2.55]] : []; // son cemaat yerinin camla kapatılmış kemeri
      if (i === 6) { const K = kemL(22.9, 2.35, HZ, 9.0, 2.3, 24); L.push(K); yanlar("aaDuz", M, kapa(K), 0, -0.5, kar(R.duvar, 0.7)); pano("aaDuz", M, K, -0.45, R.gri); kemerTas(Y("Duz"), M, 2.35, 2.3, 9.0, 0.36, 0, 17, () => ton(R.duvar), { x: 22.9 }); void son; }
      duvarYuz(M, HZ - 0.3, KOR - 0.4, i, L); if (i > 0 && i < 7) siralar(M, 0, M.l, i > 3 ? 3.4 : 5.5, KOR - 0.42, i === 6 ? [...L, ...[5.1, 13.6].map((x) => D4(x - 0.9, x + 0.9, HZ, 6.7))] : i === 5 ? [...L, D4(2.5, 4.3, HZ, 6.7)] : L); }
    for (const x of [5.1, 13.6]) altGoz(M_(6), x); altGoz(M_(5), 3.4);
    // Silme ve üstündeki koyu kurşun kenar
    silmeCok(Y("Duz"), CAMI, g, [[0, KOR - 0.42, 0.9], [0.08, KOR - 0.36], [0.08, KOR - 0.28, 0.8], [0.2, KOR - 0.16, 0.9], [0.24, KOR - 0.04], [0.24, KOR, 1]], R.silme); silmeCok(Y("Kursun"), CAMI, g, [[0.3, KOR], [0.3, KOR + 0.09], [-0.4, KOR + 0.22]], R.uc, R.panel);
    { // iç köşedeki üçgen başlıklı niş
      const p = yer2(CF, 0.62, 0), q = yer2(CF, 0, 0.62), M = W(q, p), m = M.l / 2, k = kar(R.duvar, 0.62); pano("aaDuvar", M, D4(0, M.l, HZ, 10.3), 0, k); for (let j = 0; j < 5; j++) { const w = m * (1 - j * 0.19); kutu("aaDuz", M, m, 10.3 + j * 0.3, 2 * w, 0.3, -0.4, 0.09 - j * 0.02, kar(k, 0.8 + (j % 2) * 0.25)); } }
    // Üst kat: gövdeler (sekizgen), dış köşelerde dik dolgular, küçük kubbeler
    const kare = (c, w, b, z0, z1, pah, k) => { const p = pah ? [[-w + pah, -b], [w - pah, -b], [w, -b + pah], [w, b - pah], [w - pah, b], [-w + pah, b], [-w, b - pah], [-w, -b + pah]] : [[-w, -b], [w, -b], [w, b], [-w, b]], P_ = p.map(([a, q]) => yer2(c, a, q)).reverse(); govde(P_, z0, z1, k); return P_; };
    const sac = (p, z) => { silmeCok(Y("Duz"), p, g, [[0, z - 0.3, 0.9], [0.1, z - 0.18], [0.16, z - 0.06, 0.85], [0.16, z]], kar(R.silme, 1.15)); silmeCok(Y("Kursun"), p, g, [[0.2, z], [0.2, z + 0.06], [0, z + 0.14]], R.uc, R.panel); };
    function govde(p, z0, z1, k, pen = true) { p.forEach((a, i) => { const M = W(a, p[(i + 1) % p.length]), L = pen && M.l > 1.8 && z1 - z0 > 2.6 ? [kafesP(M, M.l / 2, 0.36, z0 + 1.0, z0 + 2.05, 0.42, { cer: 0.1 })] : []; pano("aaDuvar", M, D4(0, M.l, z0, z1), 0, kar(R.duvar, 0.98), kay(k + i), L); siralar(M, 0, M.l, z0 + 0.15, z1 - 0.3, L, 0.8); }); sac(p, z1); }
    const kose = (c, sa, sb, z) => { const w = 1.55; govde([[-w, -w], [w, -w], [w, w], [-w, w]].map(([a, b]) => yer2(c, a + sa * 0, b + sb * 0)).reverse(), KOR, z, sa + 2 * sb, false); };
    const ap = yer2(K0, 0, 0.9); kare(ap, 8.1, 6.9, KOR, 16.7, 4.2, 1); S.torna("aaKursun", ap, [[6.6, g + 16.8], [6.3, g + 17.3], [5.2, g + 17.85], [3.4, g + 18.3], [1.6, g + 18.5], [0.01, g + 18.55]], cep ? 32 : 56, R.kursun);
    for (const s of [-1, 1]) { kose(yer2(K0, s * 6.55, 6.25), s, 1, 15.2); for (const [b, h] of [[-4.75, 16.4], [-13.35, 16.3]]) { const c = yer2(K0, s * 12.95, b); kare(c, 4.0, 3.95, KOR, h, 1.75, s + b); kubbe(S, "aaKursun", c, g + h + 0.12, 3.35, 1.75, 16, R.kursun); S.alem(c, g + h + 1.85, 0.5); if (b > -9) kose(yer2(K0, s * 15.35, -2.35), s, -1, 15.0); } }
    // Büyük kubbenin kaidesi: köşeleri taş, yüzleri kurşun kaplı
    { const w = 6.85, p = [[-w, -w], [w, -w], [w, w], [-w, w]].map(([a, b]) => yer2(KUB, a, b)).reverse(); p.forEach((a, i) => { const M = W(a, p[(i + 1) % 4]); pano("aaKursun", M, D4(0, M.l, KOR, 20.7), -0.1, R.panel, (u, h) => [u / 3, h / 3]); for (let u = 1.6; u < M.l - 1; u += 0.75) kutu("aaKursun", M, u, 16.6, 0.05, 4.1, -0.1, -0.06, kar(R.panel, 0.8)); for (const [a0, a1] of [[0, 1.45], [M.l - 1.45, M.l]]) { pano("aaDuvar", M, D4(a0, a1, KOR, 20.7), 0.02, R.duvar, kay(i)); } }); sac(p, 20.8); }
    kasnak(); minare(); sonCemaat();
  }
  function kasnak() { // on altı pencere, aralarda kurşun panel, köşegenlerde çift taş payanda
    const RK = 7.75, z0 = 20.85, z1 = 23.35, f0 = Math.atan2(n[0] + e[0], n[1] + e[1]), N = 16, at = (f, q) => [KUB[0] + Math.sin(f) * q, KUB[1] + Math.cos(f) * q];
    for (let i = 0; i < N; i++) { const f = f0 - (i * 2 * PI) / N, a = at(f + PI / N, RK / Math.cos(PI / N)), b = at(f - PI / N, RK / Math.cos(PI / N)), M = W(a, b), m = M.l / 2, F = kafesP(M, m, 0.5, z0 + 0.35, z0 + 1.5, 0.5, { cer: 0.09, dip: -0.2 }); pano("aaKursun", M, D4(0, M.l, z0, z1), 0, R.panel, (u, h) => [u / 3 + i * 0.3, h / 3], [F]); for (const u of [0.02, 0.62, M.l - 0.62]) kutu("aaKursun", M, u, z0, 0.045, z1 - z0, 0, 0.035, kar(R.panel, 0.8)); }
    S.torna("aaDuz", KUB, [[RK, g + z1 - 0.1], [RK + 0.2, g + z1], [RK + 0.24, g + z1 + 0.08]], cep ? 32 : 64, kar(R.silme, 0.9)); S.torna("aaKursun", KUB, [[RK + 0.27, g + z1 + 0.08], [RK + 0.27, g + z1 + 0.16], [6.7, g + 24.1], [6.3, g + 24.45]], cep ? 32 : 64, R.panel); kubbe(S, "aaKursun", KUB, g + 24.4, 6.35, 4.35, 36, R.kursun, { ara: 1 }); alem(KUB, 28.7, 2.3);
    for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const f = f0 + (i * PI) / 2 + s * 0.196, d = [Math.sin(f), Math.cos(f)], y = [d[1], -d[0]], q = (k, u, h) => V(KUB[0] + d[0] * k + y[0] * u, KUB[1] + d[1] * k + y[1] * u, h), L = [[RK - 0.2, z0 - 0.1], [RK + 1.25, z0 - 0.1], [RK + 1.25, 21.9], [RK + 1.12, 22.5], [RK + 0.75, 23.0], [RK + 0.2, 23.25], [RK - 0.2, 23.25]], D = Y("Duz"), c = ton(R.duvar); for (const u of [-0.42, 0.42]) for (let j = 1; j < L.length - 1; j++) { const A = [L[0], L[j], L[j + 1]].map(([k, h]) => q(k, u, h)); if (u < 0) A.reverse(); D.dort(A[0], A[1], A[2], A[2], [0, 0, 0.3, 0, 0.3, 0.3, 0.3, 0.3], kar(c, 0.9)); } for (let j = 1; j < L.length - 1; j++) { const [a, b] = [L[j], L[j + 1]]; D.dort(q(a[0], 0.42, a[1]), q(a[0], -0.42, a[1]), q(b[0], -0.42, b[1]), q(b[0], 0.42, b[1]), [0, a[1] / 4, 0.2, a[1] / 4, 0.2, b[1] / 4, 0, b[1] / 4], c); } }
  }
  function alem(c, z, H) { S.torna("aaYaldiz", c, [[0.16, 0], [0.09, 0.08], [0.2, 0.2], [0.09, 0.3], [0.16, 0.4], [0.07, 0.5], [0.13, 0.58], [0.05, 0.68], [0.09, 0.75], [0.03, 0.84], [0.015, 1], [0.001, 1.01]].map(([q, h]) => [q, g + z + h * H]), 12, R.altin); }
  function minare() {
    const c = yer2(CA, 1.6, 5.1), y = (h) => g + h, k = cep ? 14 : 24, t = (L, ad, q) => S.torna(ad, c, L.map(([a, h]) => [a, y(h)]), k, q); t([[1.75, KOR], [1.75, 14.6], [1.26, 16.4]], "aaDuvar", R.duvar); t([[1.26, 16.4], [1.24, 27.2]], "aaDuvar", R.minare); t([[1.24, 27.2], [1.4, 27.5], [1.55, 27.9], [1.85, 28.4], [1.95, 28.5], [1.95, 28.62]], "aaDuz", R.minare); t([[1.95, 28.6], [1.95, 29.6], [1.86, 29.6], [1.86, 28.7], [1.2, 28.7]], "aaDuz", kar(R.minare, 0.95)); t([[1.22, 28.6], [1.2, 36.7]], "aaDuvar", R.minare); t([[1.2, 36.7], [1.22, 36.75], [1.22, 37.15]], "aaDuz", R.firuze); t([[1.2, 37.15], [1.38, 37.3], [1.36, 37.42], [0.92, 40.6], [0.5, 43.4], [0.16, 45.6], [0.05, 46.0]], "aaKursun", R.kulah); alem(c, 45.9, 1.0);
  }
  function sonCemaat() { for (let i = 0; i < 5; i++) { const c = yer2(K0, (i - 2) * 6.6, -19.9); kubbe(S, "aaKursun", c, g + KOR + 0.1, 2.35, 1.3, 14, R.kursun); } }
  /* ---------- Altı ayaklı açık türbe ---------- */
  function turbe() {
    const KW = 1.42, YZ = 3.72, KH = 1.34, UST = 5.95, KAL = 0.62, f = sivF(KW, KH, 0, 0), ic = ofset(ALTI, -KAL);
    ALTI.forEach((p, i) => { const q = ALTI[(i + 1) % 6], M = W(p, q), m = M.l / 2, es = eskime(r, { H: UST, ak: 0.3, nem: 0.15, leke: 0.1, akH: 1.8 }), F = kemL(m, KW, HZ, YZ, KH, cep ? 14 : 28), a = W(ic[(i + 1) % 6], ic[i]), Fi = kemL(a.l / 2, KW, HZ, YZ, KH, cep ? 14 : 28);
      orgu(Y("Tas"), Y("Harc"), M, { u0: 0, u1: M.l, h0: HZ - 0.2, h1: UST - 0.3, boy: [0.32, 0.42], en: cep ? [0.8, 1.4] : [0.5, 1.05], g: 0.003, kose: 0.008, oyn: 0.003, pah: 0.005, kal: [-0.002, 0.004], dip: -0.007, K: R.tas, harc: R.harc, ara: 0.07, ton: es, delik: [kemB(m, KW + 0.26, HZ - 0.2, YZ, KH + 0.26, sivF(KW + 0.26, KH + 0.26, 0, 0), KW)], r });
      pano("aaDuz", M, D4(m - KW - 0.75, m + KW + 0.75, YZ, UST - 0.3), -0.004, R.tas[1], undefined, [[[m - KW, YZ + 0.001], ...F.slice(2).reverse().slice(1, -1), [m + KW, YZ + 0.001]]]);
      kemerTas(Y("Tas"), M, KW, KH, YZ, 0.3, 0.004, 15, () => ton(sec(R.tas)), { x: m }); { const G = sivN(KW + 0.36, KH + 0.36, YZ, 30, m); for (let j = 1; j < G.length; j++) cubuk(S, "aaDuz", M(...G[j - 1], 0.015), M(...G[j], 0.015), 0.035, kar(R.tas[0], 0.92), 5); }
      yanlar("aaDuz", M, [...F.slice(1), F[0]], 0.004, -KAL, kar(R.siva, 0.6)); pano("aaDuz", a, D4(0, a.l, HZ - 0.2, UST), 0, R.icK, undefined, [Fi]); iz(T, "aaIz", M, D4(0, M.l, 5.05, UST - 0.3), 3.6, UST - 0.3, 0.012, { en: 5, kay: i * 1.3 });
      cubuk(S, "aaBoya", M(m - KW, YZ, -KAL / 2), M(m + KW, YZ, -KAL / 2), 0.025, R.demir, 6);
      // Köşe sütuncesi ve tepesindeki küçük taş alem
      const k = ofset(ALTI, 0.02)[i]; S.torna("aaDuz", k, [[0.13, g + HZ], [0.13, g + UST - 0.5], [0.17, g + UST - 0.42], [0.17, g + UST - 0.3]], 10, ton(R.tas[2])); if (i === 4 || i === 1) S.torna("aaDuz", k, [[0.13, UST], [0.13, UST + 0.14], [0.05, UST + 0.2], [0.11, UST + 0.32], [0.05, UST + 0.44], [0.08, UST + 0.52], [0.001, UST + 0.72]].map(([q1, h]) => [q1, g + h]), 10, R.tas[2]); });
    silmeCok(Y("Duz"), ALTI, g, [[0, UST - 0.3, 0.85], [0.1, UST - 0.24], [0.1, UST - 0.16, 0.8], [0.2, UST - 0.08], [0.24, UST]], R.tas[1]); silmeCok(Y("Kursun"), ALTI, g, [[0.24, UST], [0.02, UST + 0.1]], kar(R.yesilK, 0.8)); { const D = ofset(ALTI, 0.02); for (let i = 0; i < 6; i++) { const p = D[i], q = D[(i + 1) % 6]; for (let j = 0; j < 8; j++) { const at = (t) => { const x = p[0] + (q[0] - p[0]) * t, y = p[1] + (q[1] - p[1]) * t, l = uz(TC, [x, y]); return [V(x, y, UST + 0.1), V(TC[0] + ((x - TC[0]) * 3.72) / l, TC[1] + ((y - TC[1]) * 3.72) / l, UST + 0.5)]; }, A = at(j / 8), B = at((j + 1) / 8); Y("Kursun").dort(A[0], B[0], B[1], A[1], [0, 0, 0.2, 0, 0.2, 0.3, 0, 0.3], R.yesilK); } } }
    kubbe(S, "aaKursun", TC, g + UST + 0.46, 3.72, 2.75, 24, R.yesilK); S.torna("aaDuz", TC, [[0.12, 9.12], [0.05, 9.22], [0.1, 9.32], [0.001, 9.5]].map(([q, h]) => [q, g + h]), 10, R.tas[2]);
    icKubbe(S, "aaDuz", TC, g + UST - 0.05, 3.55, 2.6, R.icK); { const N = 36, D = ic; for (let i = 0; i < 6; i++) { const p = D[i], q = D[(i + 1) % 6]; for (let j = 0; j < N / 6; j++) { const at = (t) => { const x = p[0] + (q[0] - p[0]) * t, y = p[1] + (q[1] - p[1]) * t, l = uz(TC, [x, y]); return [V(x, y, UST - 0.05), V(TC[0] + ((x - TC[0]) * 3.5) / l, TC[1] + ((y - TC[1]) * 3.5) / l, UST - 0.05)]; }, A = at((j * 6) / N), B = at(((j + 1) * 6) / N); Y("Duz").dort(B[0], A[0], A[1], B[1], [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], R.icK); } } }
    Y("Duz").duz(ALTI, null, g + HZ + 0.06, kar(R.tas[3], 0.85), 4);
  }
  /* ---------- Hazire duvarı: altta düz taş, ortada silme, üstte parmaklıklı pencereler ---------- */
  function duvar() {
    const S0 = 1.69, PU = 3.1, KU = 3.34, wall = (p, q, X0, w, ince) => { const M = W(p, q), es = eskime(r, { H: DH, ak: 0.34, nem: 0.34, leke: 0.12, nemH: 0.7, akH: 1.6 }), del = X0.map((x) => dik(x, w, S0, PU)), oz = { u0: 0, u1: M.l, g: 0.003, kose: 0.01, oyn: 0.004, pah: 0.006, kal: [-0.003, 0.005], dip: -0.008, K: R.hazire, harc: R.harc, ara: 0.1, ton: es, r };
      if (ince) { orgu(Y("Tas"), Y("Harc"), M, { ...oz, h0: -0.9, h1: 1.5, boy: [0.3, 0.42], en: cep ? [0.9, 1.6] : [0.55, 1.2] }); orgu(Y("Tas"), Y("Harc"), M, { ...oz, h0: S0, h1: KU, boy: [0.28, 0.4], en: cep ? [0.8, 1.4] : [0.5, 1.1], delik: del }); iz(T, "aaNem", M, D4(0, M.l, -0.1, 1.5), -0.2, 1.7, 0.012, { en: 7 }); }
      else pano("aaDuvar", M, D4(0, M.l, -0.9, KU), 0, R.hazire[0], kay(p[0]));
      const u0 = -0.1, u1 = M.l + 0.1; kutu("aaDuz", M, (u0 + u1) / 2, 1.5, u1 - u0, S0 - 1.5, -0.2, 0.07, ton(R.hazire[1])); kutu("aaDuz", M, (u0 + u1) / 2, KU, u1 - u0, DH - KU, -0.5, 0.09, ton(kar(R.hazire[1], 0.86))); kutu("aaDuz", M, (u0 + u1) / 2, KU - 0.05, u1 - u0, 0.05, -0.1, 0.045, kar(R.hazire[1], 0.5)); kutu("aaDuz", M, (u0 + u1) / 2, 1.455, u1 - u0, 0.045, -0.1, 0.03, kar(R.hazire[1], 0.5)); kutu("aaDuz", M, (u0 + u1) / 2, KU + 0.09, u1 - u0, 0.018, 0, 0.092, kar(R.hazire[1], 0.45));
      if (ince) { for (const x of X0) for (const s of [-1, 1]) kutu("aaDuz", M, x + s * (w + 0.05), S0, 0.1, PU - S0 + 0.1, 0, 0.022, ton(kar(R.hazire[1], 1.12))); for (let u = 0.6; u < M.l; u += 0.9 + r() * 0.6) kutu("aaDuz", M, u, KU, 0.012, DH - KU, 0, 0.0925, kar(R.hazire[1], 0.4)); const ac = (u) => X0.some((x) => Math.abs(u - x) < w + 0.14); for (let i = 0; i < M.l * (cep ? 1.5 : 5); i++) { const u = 0.1 + r() * (M.l - 0.2), g2 = r() < 0.6; if (g2 && ac(u)) continue; izT.akinti("aaDuz", M, u, g2 ? KU - 0.05 : 1.455, 0.01 + r() * 0.03, 0.12 + r() ** 2 * (g2 ? 1.2 : 0.8), 0.0125, kar(R.hazire[1], 0.6 + r() * 0.2)); } }
      if (ince) iz(T, "aaIz", M, D4(0, M.l, KU, DH), KU - 0.6, DH, 0.1, { en: 5, kay: 2 });
      // İç yüz ve pencere yanları
      { const A = W(q, p), F = X0.map((x) => D4(M.l - x - w, M.l - x + w, S0, PU)), D = (a) => a; const M2 = (u, h, d) => M(M.l - u, h, -0.46 - d); pano("aaDuvar", D(M2), D4(0, M.l, HZ - 0.3, KU + 0.02), 0, kar(R.hazire[2], 0.95), kay(3), F); void A; }
      for (const x of X0) { yanlar("aaDuz", M, kapa(D4(x - w, x + w, S0, PU)), 0.006, -0.46, kar(R.hazire[2], 0.82)); lokma(S, "aaBoya", M, x - w, x + w, S0, PU, -0.12, R.demir, { a: 0.16, q: 0.013, k: 0.015 }); } return M; };
    const L1 = uz(W0, W1), L2 = uz(W1, W2); wall(W0, W1, Array.from({ length: 8 }, (_, i) => L1 - 3.05 - i * 2.16).reverse(), 0.55, true); wall(W1, W2, Array.from({ length: 17 }, (_, i) => 1.75 + i * 2.32).filter((x) => x < L2 - 0.8), 0.5, true);
    const N = [W2, ...ARKA, W0]; for (let i = 1; i < N.length; i++) wall(N[i - 1], N[i], [], 0, false);
    Y("Otluk").duz(ofset(CEVRE, -0.3), null, g + HZ, [1, 1, 1], 3);
  }
  function budanmis(p, z, H, eg = 0) { // budanmış çınar: dallar gövdenin ayrı yerlerinden, ayrı boyda ve yana açılarak çıkar
    const c = R.kabuk, U = (x, y, h) => V(x, y, h), e2 = eg + (r() - 0.5) * 0.3, G = (t) => [p[0] + e2 * t * t + Math.sin(t * 5 + z + H) * 0.05, p[1] + Math.sin(t * 4 + p[0]) * 0.09, z + H * 0.78 * t]; dalGovde(S, "aaAhsap", U, [[p[0], p[1], z - 0.2], G(0.35), G(0.7), G(1)], H * 0.045, H * 0.022, c, r, { n: 9 });
    const n = 6, f0 = r() * 6; for (let i = 0; i < n; i++) { const t = 0.5 + 0.48 * (i / (n - 1)), f = f0 + i * 2.4 + (r() - 0.5) * 0.5, q = H * (0.26 - 0.13 * (i / n)) * (0.7 + r() * 0.6), D = [Math.sin(f), Math.cos(f)], a = G(t), yk = H * (0.1 + r() * 0.14), u = (k, h, y) => [a[0] + D[0] * q * k - D[1] * y, a[1] + D[1] * q * k + D[0] * y, a[2] + yk * h], uc = u(1, 1, (r() - 0.5) * 0.25);
      dalGovde(S, "aaAhsap", U, [a, u(0.5, 0.36, (r() - 0.5) * 0.2), uc], H * (0.024 - 0.008 * (i / n)), H * 0.013, c, r, { n: 7 });
      for (let j = 0; j < 7; j++) { const b = j < 2 ? u(0.55, 0.42, 0) : uc, g = f + (r() - 0.5) * 2.6, l = 0.28 + r() * 0.5; cubuk(S, "aaAhsap", U(...b), U(b[0] + Math.sin(g) * l * 0.7, b[1] + Math.cos(g) * l * 0.7, b[2] + l * (0.45 + r() * 0.5)), 0.016, kar(c, 0.8), 5); } }
  }
  function bank(p, az) { // ahşap sırtlı, döküm ayaklı bank
    const d = [Math.sin(az), Math.cos(az)], t = [-d[1], d[0]], M = (u, h, z = 0) => V(p[0] + t[0] * u + d[0] * z, p[1] + t[1] * u + d[1] * z, h); for (let i = 0; i < 4; i++) kutu("aaAhsap", M, 0, 0.43, 1.8, 0.035, -0.22 + i * 0.12, -0.12 + i * 0.12, sec(R.bank)); for (let i = 0; i < 3; i++) kutu("aaAhsap", M, 0, 0.55 + i * 0.115, 1.8, 0.09, -0.29 - i * 0.03, -0.255 - i * 0.03, sec(R.bank)); for (const u of [-0.8, 0.8]) { for (const [a, b] of [[[0, -0.24], [0.43, -0.2]], [[0, 0.24], [0.43, 0.2]], [[0.43, -0.2], [0.88, -0.35]], [[0.42, -0.22], [0.42, 0.24]], [[0.43, 0.22], [0.64, 0.2]], [[0.64, 0.2], [0.64, -0.26]]]) cubuk(S, "aaBoya", M(u, a[0], a[1]), M(u, b[0], b[1]), 0.022, R.demir, 6); }
  }
  // Meydan: asfaltın kenarında sarı bordür, yan yana budanmış çınarlar, duvar dibinde yeşil kumbaralar, uçta yazısız gri dikme
  function cevre() {
    const A2 = sokakK(S, 331); agacKoy(S, [["cinar", [2.5, -15.5], 1.25, "mese"], ["cinar", [-5, -14.6], 1.3, "ihlamur"], ["cinar", [-13, -16.6], 1.35, "mese"], ["cinar", [5.6, -20], 1.1, "ihlamur"]]);
    A2.bordur([[18.5, -16.5], [18.5, 8], [10.5, 14], [10.3, 34]], { w: 0.16, h: 0.1, boy: 1.4, c: "#c9a227" });
    budanmis([17.0, 13.6], 0, 6.4, 0.25); budanmis([15.6, 19.2], 0, 6.0, -0.2); budanmis([17.4, 25.4], 0, 6.2, 0.2);
    for (const [y, c] of [[20.6, "#2f8a5a"], [21.9, "#2f8a5a"], [23.2, "#dfe3de"]]) { const p = [10.05, y], u = [0, 1]; A2.blok("duz", p, u, S.h(...p), 1.1, 0.75, 1.15, c); A2.blok("duz", p, u, S.h(...p) + 1.15, 1.16, 0.82, 0.1, c === "#dfe3de" ? "#b9bdb8" : "#266f49"); }
    { const p = [20.4, -1.0]; A2.blok("duz", p, [0, 1], S.h(...p) - 0.1, 0.5, 0.14, 2.7, "#9da1a1"); }
  }
  function bahce() {
    const Hz = hazireTas(S, "aa", T, r), ic = (x, y) => icinde(CEVRE, x, y) && !icinde(ofset(CAMI, 1.2), x, y) && uz([x, y], TC) > TR + 0.9; mezarlar(S, Hz, 26, (q) => { const x = -13 + q() * 21, y = -14 + q() * 38; return ic(x, y) && ic(x + 1, y) && ic(x, y + 1) && ic(x, y - 1) ? [x, y] : null; }, () => g + HZ, r, R.mezar, 137, { boy: [0.7, 1.25] });
    cimen(S, "aaOt", (a, b, h) => V(b, a, h), 1500, (q) => { const x = -13 + q() * 21, y = -15 + q() * 42; return ic(x, y) ? [y, x, HZ] : null; }, r, R.ot, [0.1, 0.3]);
    for (let i = 0; i < 19; i++) cali(S, "aa", [9.35 + (r() - 0.5) * 0.1, -14.2 + i * 0.72], g - 0.05, { R: 0.52, H: 1.35 + r() * 0.12, n: 230, L: R.cit, r, boy: 0.07 });
    budanmis([15.2, 3.6], 0, 5.6, -0.2); budanmis([-3.4, 5.9], HZ, 5.2); budanmis([-0.6, 10.6], HZ, 4.2, 0.3); budanmis([-3.6, 14.2], HZ, 4.0); budanmis([-10.4, 22.2], HZ, 4.4, 0.2);
    for (const [x, y] of [[18.3, -8.0], [19.1, -4.8], [20.6, -1.8], [22.6, 1.9], [23.5, 4.3], [25, 6.6]]) bank([x, y], 1.75);
  }
  o.yap = () => { const bos = (x, y) => x > -60 && x < 44 && y > -17 && y < 41 && (x < 9 || y > -14); aralikAc(S, o, bos); yolBosalt(S, (x, y) => icinde(ofset(CEVRE, 1), x, y) || (x > 8 && x < 15 && y > -14 && y < 0)); cami(); turbe(); duvar(); bahce(); cevre(); };
  return o;
}
