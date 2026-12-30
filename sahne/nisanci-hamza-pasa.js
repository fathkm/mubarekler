// NİŞANCI HAMZA PAŞA TÜRBESİ (Karacaahmet Mezarlığı): yivli altı granit sütun üstünde yuvarlak tuğla kemerli, altıgen açık türbe; geniş kurşun saçak, kurşun kubbe, çevresinde yeşil demir parmaklık.
// Dayanak: Commons'taki tek serbest fotoğraf. Kayıttaki kare plan yanlıştır; fotoğrafta altı sütunlu altıgen plan görülür. Ölçek, sütun ve kemer oranlarından kestirildi.
// Tahminler: yapının gerçekte hangi yöne baktığı bilinmiyor, yönü serbest seçildi. Fotoğrafta görünmeyen dört yüz ve kubbenin içi görünenlerin eşi sayıldı. Çevredeki mezarlar temsilidir, taşlarına yazı konmadı.
// Yerel eksen: a öne bakanın sağına, b öne doğru, h sütun dibinden yukarı; (0, 0) türbenin ortası.
import { yum } from "./bursa-ortak.js";
import { cubuk } from "./hudayi.js";
import { kar, PI, profil, yayN, yayF, kemerTas, aralikAc } from "./cimcime-ortak.js";
import { ot, ag } from "./uc-kumbetler-orgu.js";
import { silmeCok, kubbe, eskime } from "./surici-orgu.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { T_ } from "./bursevi-hayrani-doku.js";
import { Mt } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { isle } from "./foto.js";
import { aMalzeme, agacEkle, baklava, iz, pandantifN, tasTugla, taneT, gurCali } from "./bulut-a-ortak.js";

const R = { tas: T_(["#cfc6ba", "#c0b7ab", "#dbd3c7", "#b8aea3"]), tugla: T_(["#b17d6f", "#a47062", "#bc8b7d", "#996658", "#b58376"]), harc: renk("#c4a59a"), hat: renk("#7d5147"), granit: renk("#aa9d93"), baslik: renk("#bcb7af"), siva: renk("#dba491"), sivaA: renk("#e2d5cb"), kursun: renk("#6f7780"), kursunK: renk("#343a42"), yesil: renk("#123a2e"), yesilA: renk("#15573f"), pas: renk("#7b4a35"), kara: renk("#1b1a19"), toprak: renk("#8d7966"), beton: T_(["#aaa7a0", "#9d9a93", "#b6b3ac"]), parke: T_(["#a59b94", "#988f89", "#b0a69f", "#a1958d"]), mermer: T_(["#b9b7b1", "#a5a4a0", "#c6c4bd", "#8f8e8b"]), ot: T_(["#5d7a3a", "#76904a", "#486330"]), yaprak: T_(["#47662f", "#5c7d3a", "#385326"]), kuru: T_(["#a08049", "#8b6a3a", "#b59a5c"]) };
const F0 = 0.3, RS = 1.64, RG = 1.894, RF = 1.93, YB = 1.96, YS = 2.17, W = 0.6, H = 0.54, G = 0.27, HT = 3.26, Z0 = -0.1, SV = 0.03;
const kose = (q, k) => { const f = F0 + (k * PI) / 3; return [q * Math.sin(f), q * Math.cos(f)]; };

export function nisanciHamzaPasa(S) {
  const X = eksen(S, [0, 0], 250, [11, 11], 0.14), { P, ab, W: V, g, hat, pol, t } = X, cep = !!S.cep, alti = (q) => Array.from({ length: 6 }, (_, k) => kose(q, k));
  const o = sahneO(S, X, {
    yari: 2.2, tepe: 4.5, vakit: "ogle", icMalzeme: () => aMalzeme("nh", S.cep, 1606, (Y, m) => ({ nhGranit: m(taneT(1607, "#f1eee9", ["rgba(96,86,82,.13)", "rgba(255,255,255,.3)", "rgba(150,118,110,.12)"], 90000, 1.5), 0.2, "puruzlu", 0.85), nhYaprak: Mt({ roughness: 0.75, side: 2 }), nhToprak: isle(Mt({ roughness: 1 }), "toprak", { uv: [2, 2], guc: 0.7, kabart: 1, doy: 0.1 }) })), icKat: g,
    hedefKay: [0, 0], bakisAyar: { u: 0.16, e: 0.04, d: 7.9, dik: { s: 0.16, e: 0.05, d: 9.6 } }, yayDar: [-38, 38], yama: { m: P(0, 1), y: 11 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.max(0, Math.hypot(a, b - 1) - 8); return g + Z0 - 0.04 + (h - g - Z0 + 0.04) * yum(0, 7, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (Math.hypot(a, b) < 2.35) return false; return b > 2.3 && b < 9 && Math.abs(a) < 5 ? true : b > -9 && Math.abs(a) < 8 && b < 2.3 ? false : undefined; },
    dolu: [pol(alti(RG))], sil: (b) => Math.hypot(...b.m) < 5, alan: [["toprak", pol([[-9, 0.7], [9, 0.7], [9, -9], [-9, -9]])], ["tasZ", pol([[-4.7, 10], [4.7, 10], [4.7, 0.7], [-4.7, 0.7]])]], agac: [], yuru: [...P(1.5, 7), ...P(0.6, 4.5)]
  });
  o.ziyaret = () => [
    { yol: [V(2.0, 8.4, 1.75), V(1.0, 6.9, 1.65)], bak: V(0, 0, 2.2), ad: "Nişancı Hamza Paşa Türbesi", yazi: "Üsküdar’da, Karacaahmet Mezarlığı’ndadır. Altı sütun üstünde, yanları açık ve kubbeli bir türbedir. Hamza Paşa, III. Murad ve III. Mehmed devirlerinin nişancısıydı. 1606-1607 yıllarında vefat etti." },
    { yol: [V(1.4, 5.6, 1.7), V(0.57, 4.9, 1.8)], bak: V(0.05, 1.2, 2.0), ad: "Yivli sütunlar ve tuğla kemerler", yazi: "Gri granit sütunların gövdesi boydan boya yivlidir. Kemerler tuğladan, duvar bir sıra taş ve birkaç sıra tuğladan örülüdür. Yapının yönü fotoğraftan anlaşılamadı. Görünmeyen yüzler, görünenlerin eşi sayılarak yaklaşık çizildi." },
    { yol: [V(-1.6, 4.4, 1.65), V(-1.35, 3.0, 1.65)], bak: V(0.1, -0.1, 0.55), ad: "Kabrin başında", yazi: "Yeşil demir parmaklığın ardında toprak zeminde alçak kenarlı bir kabir görünür. Öndeki yeşil sac kutu mum yakmak için konmuştur. Burada bir Fâtiha okunur." },
    { yol: [V(-1.5, 3.2, 1.6), V(-1.2, 2.55, 1.6)], bak: V(0.3, -0.4, 2.95), ad: "Kubbenin içi", yazi: "Kemerlerin içi pembe sıvalıdır. Kubbenin içi fotoğrafta görünmediği için sade ve yaklaşık çizildi." }
  ];
  o.insan = () => [];
  takimla(S, "nh", o, R.tas, R.harc, 1606); const { r, T_: T } = o, { Y, sec, pano, kutu, yanlar } = T, KG = alti(RG), GH = Math.cos(PI / 6), kal = 0.44;
  const kutuY = (ad, a, b, w, d, h0, h1, c, f = 0) => { const u = [t[0] * Math.cos(f) + X.n[0] * Math.sin(f), t[1] * Math.cos(f) + X.n[1] * Math.sin(f)]; S.kutu(ad, P(a, b), u, g + h0, w, d, h1 - h0, c, 0.8); };

  function ust() {
    const ton = eskime(r, { H: HT, ak: 0.18, nem: 0, leke: 0.12, akH: 0.6 });
    for (let i = 0; i < 6; i++) {
      const M = hat(KG[i], KG[(i + 1) % 6]), L = M.l, m = L / 2, f = yayF(W + G + 0.01, H + G + 0.01, YS, SV, 0), dl = { h0: YS - 0.1, h1: YS + H + G + 0.01, y: YS, w: (h) => { if (h <= YS) return [m - W - G - 0.01, m + W + G + 0.01]; let a = 0, b = W + G + 0.01; for (let k = 0; k < 18; k++) { const c = (a + b) / 2; f(c) > h ? (a = c) : (b = c); } return [m - a, m + a]; } }, I = yayN(W, H, YS, SV, 36, m), D = yayN(W + G, H + G, YS, SV, 36, m);
      pano("nhHarc", M, [[0, YS], ...D, [L, YS], [L, HT], [0, HT]], -0.012, R.harc); tasTugla(T, M, 0, L, YS, HT, { tas: R.tas, tugla: R.tugla, harc: R.harc, delik: [dl], ton: (u, h) => ton(u + i * 2, h), boyT: 0.125, bant: 0.147, m: 3, en: [0.17, 0.3] });
      kemerTas(Y("Tugla"), M, I, D, 40, 0.012, () => kar(sec(R.tugla), 0.98 + r() * 0.12), { dd: 0.008, bos: 0.0085, derz: kar(R.harc, 1.04) }); profil(Y("Tugla"), M, D, [[-0.004, 0.012, 0.8], [0, 0.026], [0.018, 0.026, 0.95], [0.024, 0, 0.7]], R.hat);
      yanlar("nhKav", M, I, 0.012, -kal, R.siva); pano("nhSiva", M, [[0.02, YS + 0.001], [L - 0.02, YS + 0.001], [L - 0.02, YS + 0.002], [0.02, YS + 0.002]], 0, R.siva);
      const K = hat(kose(RG - kal / GH, i + 1), kose(RG - kal / GH, i)), l = K.l / 2; pano("nhSiva", K, [[l - W - 0.12, YS], ...yayN(W, H, YS, SV, 30, l), [l + W + 0.12, YS], [l + W + 0.12, YS + H + 0.2], [l - W - 0.12, YS + H + 0.2]].map(([u, h]) => [Math.max(0, Math.min(2 * l, u)), h]), 0, R.siva);
      cubuk(S, "nhBoya", M(m - W - 0.1, YS + 0.03, -kal / 2), M(m + W + 0.1, YS + 0.03, -kal / 2), 0.014, R.yesil, 7);
      iz(T, "nh", M, 0, L, 2.75, HT, { d: 0.016, kay: i * 1.9, w: 4, k: 0.8, delik: [[[m - 0.6, 2.752], ...yayN(W + G + 0.03, H + G + 0.03, YS, SV, 36, m).filter(([, h]) => h > 2.78), [m + 0.6, 2.752]]] });
    }
    // Kemer ayaklarının başlık üstündeki tabanı
    for (let k = 0; k < 6; k++) { const [a, b] = kose(RG - 0.27, k); kutuY("nhSiva", a, b, 0.4, 0.34, YS - 0.004, YS + 0.012, R.siva, -(F0 + (k * PI) / 3)); }
    pandantifN(S, "nhKav", (x, y, h) => V(x, y, h), { n: 6, ap: RG * GH - kal, faz: PI / 2 - F0, yb: YS, H: 0.63, HK: 0.5, renk: () => R.siva, renkK: (f, h) => (h < 0.09 ? R.siva : R.sivaA) });
    const p = pol(KG); silmeCok(Y("Kursun"), p, g, [[0, HT - 0.02, 0.5], [0.085, HT - 0.005, 0.6], [0.09, HT, 0.85], [0.095, HT + 0.1, 1.05], [0.07, HT + 0.115, 1.7], [-0.35, HT + 0.14, 1.9]], R.kursunK); Y("Kursun").duz(pol(alti(RG)), null, g + HT + 0.115, kar(R.kursun, 0.85), 4);
    S.torna("nhKursun", P(0, 0), [[1.5, g + HT + 0.13], [1.36, g + HT + 0.17], [1.31, g + HT + 0.21]], 60, kar(R.kursun, 0.75), 6); kubbe(S, "nhKursun", P(0, 0), g + HT + 0.18, 1.3, 0.78, 20, R.kursun, { ara: 1 });
  }
  // Yivli gövde: 16 yiv, aralarında dar düz şeritler
  function sutun(k) {
    const [a, b] = kose(RS, k), n = cep ? 64 : 128, Z = [[0.172, -0.12], [0.17, 0.1], [0.164, 0.7], [0.156, 1.4], [0.149, YB - 0.05], [0.149, YB]], yv = (i) => { const f = ((i / n) * 16) % 1; return f < 0.62 ? 0 : Math.sin(((f - 0.62) / 0.38) * PI) ** 0.7; };
    ag(Y("Granit"), (i, j) => { const f = (i / n) * 2 * PI, q = Z[j][0] * (1 - 0.075 * yv(i)); return V(a + Math.sin(f) * q, b + Math.cos(f) * q, Z[j][1]); }, n, Z.length - 1, (i, j) => kar(R.granit, (1.02 - 0.55 * yv(i)) * (j < 1 ? 0.75 : 1)), (i, j) => [((i / n) * 1.0) / 4, Z[j][1] / 4]);
    S.torna("nhMermer", P(a, b), [[0.15, g + YB - 0.02], [0.17, g + YB - 0.012], [0.17, g + YB + 0.008], [0.155, g + YB + 0.015]], 24, R.baslik); const f = F0 + (k * PI) / 3, c = Math.cos(f), s = Math.sin(f); baklava(S, "nhMermer", (x, y, h) => V(a + x * c + y * s, b - x * s + y * c, h), { r: 0.158, q: 0.235, h0: YB + 0.005, h1: YS, c: R.baslik, tabla: 0.05 });
  }
  function parmaklik() {
    const h = 1.9, q = 0.0075, c = R.yesil, C = (M, u0, h0, u1, h1, k = q, d = 0, r1 = c) => cubuk(S, "nhBoya", M(u0, h0, d), M(u1, h1, d), k, r1, 5);
    for (let i = 0; i < 6; i++) { const M = hat(kose(RF, i), kose(RF, (i + 1) % 6)), L = M.l, m = L / 2, w = 0.6, H1 = 0.6, n = 18, f = yayF(w, H1, h + 0.02, 0, m), kp = i === 0; for (const e of [0, L]) kutu("nhBoya", M, e, Z0 - 0.1, 0.04, h - Z0 + 0.12, -0.02, 0.02, c);
      for (const y of [0.05, 0.92, h]) kutu("nhBoya", M, m, y - 0.014, L, 0.028, -0.006, 0.006, c); for (let j = 1; j < n; j++) { const u = (j * L) / n, ic = Math.abs(u - m) < w - 0.02, tp = ic ? f(u) + 0.07 : h + 0.13; C(M, u, Z0 + 0.03, u, tp); S.torna("nhBoya", M(u, 0, 0).slice(0, 2), [[0.003, g + tp - 0.03], [0.013, g + tp], [0.002, g + tp + 0.07]], 6, c); }
      const A = yayN(w, H1, h + 0.02, 0, cep ? 12 : 26, m); for (let j = 1; j < A.length; j++) C(M, ...A[j - 1], ...A[j], 0.013);
      if (kp) { const a = L * 0.62, b = L - 0.05; for (const u of [a, b]) kutu("nhBoya", M, u, Z0 + 0.05, 0.036, 1.52, 0.012, 0.045, R.yesilA); for (const y of [Z0 + 0.06, 0.86, 1.43]) kutu("nhBoya", M, (a + b) / 2, y, b - a, 0.034, 0.014, 0.042, R.yesilA); kutu("nhBoya", M, b - 0.03, 0.98, 0.05, 0.1, 0.045, 0.07, renk("#b9b5a8")); } }
  }
  function mumluk() {
    // Sol ön yüzün önündeki yeşil sac mum kutusu: önü açık, içi isli
    const M = hat(kose(RF, 5), kose(RF, 0)), L = M.l, a = -0.02, b = L + 0.02, m = (a + b) / 2, w = b - a, y0 = 0.76, y1 = 1.08, d0 = 0.03, d1 = 0.33, K = (u, h, e, q, z0, z1, c) => kutu("nhBoya", M, u, h, e, q, z0, z1, c); K(m, y0, w, 0.02, d0, d1, R.yesilA); K(m, y0, w, 0.055, d1 - 0.012, d1, R.yesilA); K(m, y0 + 0.02, w - 0.02, 0.26, d0, d0 + 0.012, R.kara); for (const u of [a + 0.006, b - 0.006]) K(u, y0, 0.012, y1 - y0, d0, d1, kar(R.yesilA, 0.8)); K(m, y0 + 0.02, w - 0.03, 0.025, d0 + 0.01, d1 - 0.02, renk("#6b6259"));
    Y("Boya").dort(M(a - 0.02, y1 - 0.02, d1 + 0.05), M(b + 0.02, y1 - 0.02, d1 + 0.05), M(b + 0.02, y1 + 0.03, d0 - 0.02), M(a - 0.02, y1 + 0.03, d0 - 0.02), [0, 0, 1, 0, 1, 1, 0, 1], R.yesilA); K(m, y1 - 0.055, w + 0.04, 0.036, d1 + 0.038, d1 + 0.05, R.yesilA); Y("Boya").dort(M(b - 0.3, y1 - 0.0195, d1 + 0.051), M(b + 0.021, y1 - 0.0195, d1 + 0.051), M(b + 0.021, y1 + 0.032, d0 - 0.02), M(b - 0.22, y1 + 0.032, d0 - 0.02), [0, 0, 1, 0, 1, 1, 0, 1], R.pas); K(b - 0.14, y1 - 0.055, 0.32, 0.036, d1 + 0.05, d1 + 0.052, R.pas);
    for (const u of [0.33, 0.98, 1.6]) { const C = M(u, 0, 0.17).slice(0, 2); S.torna("nhBoya", C, [[0.035, g + y1 - 0.02], [0.035, g + y1 + 0.09]], 12, R.yesilA); S.torna("nhBoya", C, [[0.002, g + y1 + 0.088], [0.048, g + y1 + 0.09], [0.048, g + y1 + 0.115], [0.002, g + y1 + 0.125]], 12, R.yesilA); } K(0.0, Z0 - 0.05, 0.05, 1.98 - Z0, -0.02, 0.03, R.yesil);
    for (let i = 0; i < 5; i++) { const u = 0.13 + i * 0.045 + r() * 0.02, z = 0.12 + r() * 0.1, C = M(u, 0, z).slice(0, 2), h = 0.03 + r() * 0.04; S.torna("nhBoya", C, [[0.007, g + y0 + 0.04], [0.007, g + y0 + 0.045 + h], [0.001, g + y0 + 0.046 + h]], 7, renk("#eadfbd")); S.torna("nhBoya", C, [[0.001, g + y0 + 0.046 + h], [0.007, g + y0 + 0.06 + h], [0.001, g + y0 + 0.085 + h]], 7, renk("#ffb347").map((v) => v * 1.6)); }
  }
  function zemin() {
    Y("Toprak").duz(pol(alti(1.86)), null, g - 0.02, R.toprak, 2); for (let i = 0; i < 6; i++) { const p = kose(1.78, i), q = kose(1.78, i + 1), M = hat(p, q); kutu("nhDuz", M, M.l / 2, -0.3, M.l, 0.32, -0.08, 0.08, kar(sec(R.beton), 0.85)); }
    // Alçak kenarlı kabir ve taş kenar
    { const c = R.beton[2]; for (const [a, b, w, d] of [[0, 0.5, 0.72, 0.13], [0, -0.96, 0.72, 0.13], [-0.3, -0.23, 0.12, 1.34], [0.3, -0.23, 0.12, 1.34]]) kutuY("nhDuz", a, b, w, d, -0.1, 0.17, kar(c, 0.96 + r() * 0.06)); Y("Toprak").duz(pol([[-0.25, 0.45], [0.25, 0.45], [0.25, -0.9], [-0.25, -0.9]]), null, g + 0.09, kar(R.toprak, 0.9), 2); for (let i = 0; i < 26; i++) ot(Y("Ot"), V((r() - 0.5) * 0.44, -0.23 + (r() - 0.5) * 1.2, 0.09), 0.05 + r() * 0.1, r, R.ot, 4); }
    // Kilit parke yol
    const w = 0.205, d = 0.104; Y("Beton").duz(pol([[-4.6, 9.5], [4.6, 9.5], [4.6, 0.6], [-4.6, 0.6]]), null, g + Z0 - 0.012, kar(R.parke[1], 0.5), 4); if (!cep) for (let j = 0; j < 82; j++) for (let i = 0; i < 45; i++) { const a = -4.6 + (i + (j % 2) / 2) * w, b = 0.75 + j * d; if (Math.hypot(a + 0.1, b + 0.05) < 1.85) continue; const c = kar(sec(R.parke), 0.88 + r() * 0.16), e = 0.004; Y("Beton").dort(V(a + e, b + e, Z0), V(a + w - e, b + e, Z0), V(a + w - e, b + d - e, Z0), V(a + e, b + d - e, Z0), [a, b, a + 0.2, b, a + 0.2, b + 0.1, a, b + 0.1], c); } else Y("Beton").duz(pol([[-4.6, 9.4], [4.6, 9.4], [4.6, 0.7], [-4.6, 0.7]]), null, g + Z0, R.parke[0], 4);
    // Delikli iki taş kapak ve dibek taşı
    const kapak = (a, b, w, d, f, L) => { kutuY("nhTas", a, b, w, d, Z0 - 0.05, Z0 + 0.04, R.tas[3], f); const C = Math.cos(f), s = Math.sin(f); for (const [x, y, q, kr] of L) { const m = [a + x * C + y * s, b - x * s + y * C]; if (kr) kutuY("nhKara", ...m, q, q, Z0 + 0.0, Z0 + 0.043, [1, 1, 1], f); else S.torna("nhKara", P(...m), [[q, g + Z0 + 0.02], [q, g + Z0 + 0.043], [0.002, g + Z0 + 0.044]], 20, [1, 1, 1]); } }; kapak(-0.62, 2.12, 0.72, 0.34, 0.16, [[-0.24, 0, 0.06, 1], [0, 0, 0.045, 0], [0.24, 0, 0.07, 1]]); kapak(0.22, 2.3, 0.62, 0.36, 0.05, [[-0.12, 0, 0.1, 0], [0.12, 0, 0.07, 1]]); kapak(-1.62, 1.95, 0.5, 0.38, 0.3, [[-0.1, 0, 0.05, 1], [0.12, 0, 0.05, 1]]);
    { const C = P(-1.17, 1.95); S.torna("nhTas", C, [[0.13, g + Z0 - 0.05], [0.14, g + Z0 + 0.12], [0.15, g + Z0 + 0.2], [0.14, g + Z0 + 0.22], [0.1, g + Z0 + 0.22], [0.085, g + Z0 + 0.13], [0.002, g + Z0 + 0.12]], 26, R.tas[1]); }
  }
  function mezarlar() {
    // Çevrede sade mermer kabirler: yazısız
    const L = []; for (let b = -3.6; b > -9; b -= 2.5) for (let a = -7.4; a < 7.6; a += 1.55) L.push([a, b]); for (let b = 0.4; b > -2; b -= 2.4) for (const a of [-7.2, -5.7, -4.1, 4.2, 5.8, 7.3]) L.push([a, b]);
    for (const [a0, b0] of L) { if (r() < 0.1) continue; const a = a0 + (r() - 0.5) * 0.25, b = b0 + (r() - 0.5) * 0.2, w = 0.95, d = 1.95, h = 0.18 + r() * 0.2, c = kar(sec(R.mermer), 0.88 + r() * 0.14), y = Z0 - 0.15; for (const e of [-1, 1]) { kutuY("nhMermer", a + e * (w / 2 - 0.06), b, 0.12, d, y, Z0 + h, c); kutuY("nhMermer", a, b + e * (d / 2 - 0.06), w, 0.12, y, Z0 + h, c); } kutuY("nhToprak", a, b, w - 0.2, d - 0.2, y, Z0 + h - 0.06, R.toprak); const H1 = 0.55 + r() * 0.42, M = hat([a - 0.4, b - d / 2 + 0.16], [a + 0.4, b - d / 2 + 0.16]), yk = r(), Kz = yk < 0.45 ? yayN(0.36, 0.2, H1, 0.1, 14, 0.4) : yk < 0.7 ? [[0.04, H1 + 0.1], [0.76, H1 + 0.1]] : [[0.04, H1], [0.4, H1 + 0.2], [0.76, H1]], B = [...Kz, [0.76, 0], [0.04, 0]]; pano("nhMermer", M, B, 0, c); pano("nhMermer", M, B, -0.09, kar(c, 0.9)); yanlar("nhMermer", M, [...B, B[0]].reverse(), 0, -0.09, kar(c, 0.85)); if (r() < 0.9) gurCali(S, "nhYaprak", P(a + (r() - 0.5) * 0.3, b + (r() - 0.5) * 0.9), g + Z0 + h - 0.08, { R: 0.22 + r() * 0.2, H: 0.35 + r() * 0.6, n: 420, L: r() < 0.8 ? R.ot : R.yaprak, r, boy: 0.045 }); }
    for (const [a, b, q, H1] of [[-3.1, -2.4, 0.6, 1.9], [0.5, -4.7, 0.8, 2.2], [3.3, -2.2, 0.55, 1.6], [-4.9, 1.0, 0.5, 1.3], [4.9, -4.6, 0.9, 2.4], [-1.6, -6.9, 1.0, 2.6]]) gurCali(S, "nhYaprak", P(a, b), g + Z0, { R: q, H: H1, n: 2400 * q, L: R.yaprak, r, boy: 0.06 });
    for (let i = 0; i < (cep ? 160 : 800); i++) { const f = r() * 6.28, q = 2 + r() * 6, a = Math.cos(f) * q, b = Math.sin(f) * q; if (b > 0.7 && Math.abs(a) < 4.7) continue; ot(Y("Ot"), V(a, b, Z0 - 0.02), 0.05 + r() ** 2 * 0.2, r, R.ot, 4); }
    for (let i = 0; i < (cep ? 80 : 420); i++) { const a = (r() - 0.5) * 9, b = 0.8 + r() * 7; if (Math.hypot(a, b) < 2) continue; const e = 0.02 + r() * 0.02, f = r() * 6, C = Math.cos(f) * e, s = Math.sin(f) * e; Y("Yaprak").dort(V(a - C, b - s, Z0 + 0.006), V(a + s * 0.5, b - C * 0.5, Z0 + 0.012), V(a + C, b + s, Z0 + 0.006), V(a - s * 0.5, b + C * 0.5, Z0 + 0.014), [0, 0, 1, 0, 1, 1, 0, 1], sec(R.kuru)); }
  }
  o.yap = () => {
    const bos = (x, y) => { const [a, b] = ab(x, y); return Math.abs(a) < 8.5 && b > -9 && b < 10; }; aralikAc(S, o, bos); bosalt(S, o, [[-8.5, 8.5, -9, 10]]); agacEkle(S, [["cinar", ...P(-6.5, -6.5), 1.0, "ihlamur"], ["cinar", ...P(-1.5, -10.5), 1.1, "ihlamur"], ["servi", ...P(5.2, -5.2), 1.2], ["servi", ...P(7.6, -8), 1.25], ["cinar", ...P(3, -12), 1.05, "ihlamur"], ["servi", ...P(-9.5, -2), 1.1], ["cinar", ...P(10, 0), 0.95, "ihlamur"]]);
    ust(); for (let k = 0; k < 6; k++) sutun(k); parmaklik(); mumluk(); zemin(); mezarlar();
  };
  return o;
}
