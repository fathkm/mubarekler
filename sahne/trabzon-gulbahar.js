// GÜLBAHAR HATUN TÜRBESİ (Ortahisar/Trabzon; kitabesi 911/1505-06): sekizgen kesme taş gövde, geri çekilmiş sekizgen kasnak, hafif sivri kurşun kubbe
// Dayanak: harita sınırı (OpenStreetMap), Commons'taki serbest lisanslı fotoğraflar, KÜRE Ansiklopedi. Ölçüler harita ile fotoğraf oranından kestirildi.
// D3(x,y,h): türbe ortasından doğu, kuzey, yukarı (metre). İçinin serbest fotoğrafı yoktur; kapı kapalı, ziyaret kapının önünde biter.
import { izTakim, yelpaze } from "./bulut-k-iz.js";
import { temel, icinde } from "./yapi.js";
import { yum, dortN, kemerN } from "./bursa-ortak.js";
import { rasgele } from "./dokular.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { tgMalzeme } from "./trabzon-gulbahar-doku.js";
import { tgCevre } from "./trabzon-gulbahar-cevre.js";
import { P2, KURK, kar, ters, yayY, cokgen, cerceve, boru, izgara, sove, cubuk, yuz, sekilN, ag, ofset, renk, B } from "./barok-ortak.js";
import { sokakK, agacKoy } from "./cevre-k.js";

const AP = 4.39, H = 5.45, AK = 3.58, F0 = (106 * Math.PI) / 180, KREM = renk("#fff6e4"), SIL = renk("#c2b189"), KOYU = renk("#7b6d5c"), ACIK = renk("#d8c8a0"), KUR = renk("#ffffff"), KENAR = renk("#3b3d3e"), DEM = renk("#1d1d1f"), YES = [renk("#5b7a38"), renk("#7d9850"), renk("#466529")];
// Kemerli açıklık: dik kenarlar spring'e, sonra sivri kemer
export const nis = (w, y0, sp, tepe, n = 16) => [[w / 2, y0], ...kemerN(w / 2, tepe - sp, sp, n).reverse(), [-w / 2, y0]];
// İki renkli kemer taşları: iç ve dış eğri arasını n dilime böler
export function dilim(F, ad, x, [w0, h0], [w1, h1], sp, n, z, kal, c0, c1, m = 4) { const a = kemerN(w0 / 2, h0, sp, n * m, x), b = kemerN(w1 / 2, h1, sp, n * m, x); for (let j = 0; j < n; j++) F.sek(ad, sekilN([...a.slice(j * m, j * m + m + 1), ...ters(b.slice(j * m, j * m + m + 1))].reverse()), z, kal, (j % 2 ? c1 : c0)(j)); }

export function trabzonGulbahar(S) {
  const C = [0, 0], Z = S.ham(0, 0) + 0.05, D = cokgen(8, AP, F0), D3 = (x, y, h) => [x, y, Z + h], yon = (a) => [Math.cos(a), Math.sin(a)], uzak = (x, y) => { let m = -1e9; for (let k = 0; k < 8; k++) m = Math.max(m, x * Math.cos(F0 + (k * P2) / 8) + y * Math.sin(F0 + (k * P2) / 8)); return m; };
  const nk = yon(F0), tk = [-nk[1], nk[0]], W = (a, b, h) => D3(nk[0] * a + tk[0] * b, nk[1] * a + tk[1] * b, h);
  const o = {
    C, merkez: C, yari: 8, on: nk, T: (a, b) => [a, b], Z, D3, W, uzak, tepe: 10, vakit: "ogle", insanOto: 0, eskiMezar: true, engeller: [], dolu: [D], alan: [], agac: [], hedefKay: [0, 0], yayDar: [-9, 3], yama: { m: [-1, 9], y: 20 },
    bakis: { u: yon((121 * Math.PI) / 180), e: 0.05, d: 16.5 }, yuru: [-1.6, 14, 0, 0], icMalzeme: () => tgMalzeme(S.cep)
  };
  tgCevre.hazirla(S, o); o.serbest = (x, y) => (uzak(x, y) < AP + 0.5 ? false : o.serbest2(x, y));
  o.ziyaret = () => [
    { yol: [D3(-14.6, 22.5, 2.4), D3(-10.6, 17.4, 2.4), D3(-7.6, 13.4, 2.4)], bak: D3(0, 0, 4.4), ad: "Gülbahar Hatun Türbesi", yazi: "Yavuz Sultan Selim'in annesi Gülbahar Hatun burada yatar. Türbe sekizgendir; kapısının üstündeki kitabe 911, yani 1505-06 yılına aittir. O yıllarda Yavuz, Trabzon'da sancak beyiydi." },
    { yol: [D3(-5.6, 11.0, 2.3), D3(-6.4, 7.8, 2.3)], bak: D3(-3.0, 2.9, 3.6), ad: "Renkli taşlar ve besmele", yazi: "Pencere kemerleri açık ve koyu taşlarla nöbetleşe örülmüştür. Kemerin üstündeki oyma levhada besmele yazılıdır; harflerin arasını kıvrık dallar doldurur." },
    { yol: [D3(-6.6, 3.4, 2.4), D3(-9.2, 0.6, 2.35)], bak: D3(-3.4, -0.6, 4.6), ad: "Oyma madalyonlar", yazi: "Yüzlerin üst kısmında taşa oyulmuş madalyonlar görülür. Gövdenin üstünde sekizgen kasnak bir adım geri çekilir, onu kurşun kaplı ve hafifçe sivri kubbe örter." },
    { yol: [D3(-6.2, 11.6, 2.4), D3(-3.6, 21.6, 2.4), D3(-8.4, 24.6, 2.35)], bak: D3(-22, 8, 4.6), ad: "Hatuniye Camii", yazi: "Yanındaki cami de Gülbahar Hatun'un adını taşır. Son cemaat yerini altı mermer sütunun taşıdığı beş kubbe örter; geniş saçak bu bölümü yağmurdan korur." },
    { yol: [D3(-15.2, 26.2, 2.7), D3(-19.8, 25.6, 2.5)], bak: D3(-27.6, 18.6, 3.2), ad: "Şadırvan ve minare", yazi: "Avludaki sekiz sütunlu şadırvan, eski kalıntıların üzerine tamamlanmıştır. Minarenin gövdesinde açık ve koyu taş sıraları birbirini izler." },
    { yol: [D3(-9.0, 19.0, 2.4), D3(-1.7, 16.4, 2.1), D3(-1.0, 12.4, 1.9), W(8.8, -1.15, 1.75)], bak: W(AP, 0, 2.7), ad: "Türbe kapısı", yazi: "Kapı, iki renkli sivri kemerin içindedir. Üstünde siyah taşa yazılmış inşa kitabesi, çevresinde geçme desenli üç madalyon yer alır." },
    { yol: [W(8.0, -0.8, 1.7), W(7.0, -0.1, 1.68)], bak: W(AP, 0, 1.75), ad: "Kapı önünde dua", yazi: "Türbenin içini gösteren serbest lisanslı bir fotoğraf bulunamadı. Bu yüzden ziyaret kapının önünde, bir Fâtiha ile tamamlanır." }
  ];
  o.insan = () => [[...W(5.4, 2.1, 0), W(AP, 0, 0).slice(0, 2), "dua", "amca"], [...D3(-5.9, 3.9, 0.62), [0, 0], "bagli", "hanim"]];
  o.yap = () => { cep = o.cep = !!S.cep; if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => !(x > -56 && x < 22 && y > -22 && y < 38)); govde(); kasnak(); kubbe(); tgCevre(S, o); };
  let cep = !!S.cep; const r = rasgele(911);

  function govde() {
    temel(S, "tgTas", ofset(D, 0.08), Z - 0.03, renk("#b9ad96"));
    const koyu = (j) => kar(KOYU, 0.88 + 0.24 * r()), acik = () => kar(ACIK, 0.94 + 0.12 * r());
    D.forEach((p, i) => {
      const F = yuz(S, p, D[(i + 1) % 8], Z), l = F.l / 2, kapi = i === 0, sagir = i === 3, ton = kar(KREM, 0.96 + 0.04 * Math.cos(i * 2.3));
      for (const [x, w] of kapi ? [[-l / 2 - 0.35, l - 0.7 + 0.06], [l / 2 + 0.35, l - 0.7 + 0.06]] : [[0, F.l + 0.06]]) { F.kutu("tgTas", x, -0.4, 0.03, w, 0.7, 0.1, renk("#d6c9ae")); F.kutu("tgDuz", x, 0.24, 0.045, w + (kapi ? 0 : 0.05), 0.1, 0.09, renk("#b5a788")); }
      if (kapi) { kapiYuz(F, ton, koyu, acik); return; }
      // Üst bölüm bir parmak dışarı taşar, altında pencereli yüz
      F.sek("tgTas", sekilN(dortN(-l, l, 3.93, H)), 0, 0.045, ton);
      if (sagir) F.sek("tgTas", sekilN(dortN(-l, l, -0.3, H)), -0.5, 0.5, ton);
      else {
        const N = nis(0.97, 0.69, 2.3, 2.87), Q = dortN(-0.32, 0.32, 0.84, 2.06); F.sek("tgTas", sekilN(dortN(-l, l, -0.3, H), [ters(N)]), -0.12, 0.12, ton); F.sek("tgTas", sekilN(dortN(-l + 0.05, l - 0.05, -0.3, H), [ters(Q)]), -0.55, 0.43, kar(ton, 0.97));
        dilim(F, "tgDuz", 0, [0.97, 0.57], [1.62, 0.83], 2.3, 9, 0, 0.022, koyu, acik); boru(S, "tgDuz", F, kemerN(0.81, 0.83, 2.3, 18), 0.02, 0.012, renk("#8f7d5c"), false, 4);
        sove(S, "tgDuz", F, Q, -0.12, -0.5, SIL); F.dik("blGolge", -0.32, 0.32, 0.84, 2.06, -0.42); for (const x of [-0.3, 0, 0.3]) F.kutu("blAhsap", x, 0.84, -0.36, 0.05, 1.22, 0.05, renk("#3b1a13")); for (const y of [0.84, 1.24, 1.64, 2.01]) F.kutu("blAhsap", 0, y, -0.36, 0.64, 0.05, 0.05, renk("#3b1a13"));
        izgara(S, F, 0, 0.6, 0.86, 1.18, -0.09, 4, 7, DEM, "demir", 0.014); for (let a = 0; a <= 4; a++) for (let b = 1; b < 7; b++) F.kutu("demir", -0.3 + a * 0.15, 0.86 + (b * 1.18) / 7 - 0.022, -0.09, 0.044, 0.044, 0.044, DEM); for (const y of [1.03, 1.87]) for (const s of [-1, 1]) cubuk(S, "demir", F.V(s * 0.3, y, -0.09), F.V(s * 0.36, y, -0.13), 0.014, DEM, 4);
      }
      if (i === 1 || i === 4) levha(F, "tgBes0", SIL); else if (i === 7) levha(F, "tgBes1", renk("#8d8a80")); else if (i === 2 || i === 3) { const e = 0.27; F.dik("tgSemse", -e * 1.25, e * 1.25, 4.29 - e, 4.29 + e, 0.055); } else rozet(F, 0, 4.29, 0.2, "tgRozet" + (i % 2), 0.045);
    });
    // Kesme taş sıraları: sarıdan griye kayan bloklar, açık derzler, kopmuş kenarlar; dipte nem, silme altında kara iz
    D.forEach((p, i) => { if (i === 4 || i === 5) return; const F = yuz(S, p, D[(i + 1) % 8], Z), l = F.l / 2, iz = izTakim({ pano: yelpaze(S), r, cep }), N = (u, h, k) => F.V(u, h, k + (i && h > 3.93 ? 0.045 : 0)), HH = [0.34, 0.66, 0.98, 1.3, 1.62, 1.94, 2.26, 2.58, 2.9, 3.22, 3.57, 3.93], bos = (a, b, h0, h1) => { const y = i ? 0.98 : 1.24, t = i ? 3.42 : 3.72; if (i !== 3 && b > -y && a < y && h0 < t) return true; return h1 > 4.0 && b > -0.6 && a < 0.6; };
      const bl = (h0, h1) => { for (let u = -l + 0.02; u < l - 0.1; ) { const b = Math.min(l - 0.02, u + 0.35 + r() * 0.6), q = r(); if (b - u > 0.15 && !bos(u, b, h0, h1)) { const w = (b - u) / 2, m = (u + b) / 2; if (q < 0.62) yelpaze(S)("tgTas", N, [[u + 0.008, h0 + 0.008], [b - 0.008, h0 + 0.008], [b - 0.008, h1 - 0.008], [u + 0.008, h1 - 0.008]], 0.005, q < 0.14 ? kar([0.86, 0.87, 0.86], 0.62 + r() * 0.12) : q < 0.34 ? kar(KREM, 0.76 + r() * 0.08) : kar([1.08, 1.0, 0.82], 0.94 + r() * 0.14)); if (r() < 0.4) iz.leke("tgDuz", N, m + (r() - 0.5) * w, r() < 0.6 ? h0 + 0.015 : h1 - 0.015, 0.02 + r() * 0.07, 0.008 + r() * 0.02, 0.0065, kar(KOYU, 0.62 + r() * 0.3)); if (r() < 0.55) F.kutu("tgDuz", b, h0, (i && h0 > 3.9 ? 0.045 : 0) + 0.003, 0.008, h1 - h0, 0.004, kar(KOYU, 0.7)); } u = b; } };
      for (let j = 1; j < HH.length; j++) bl(HH[j - 1], HH[j]); bl(3.95, 4.3); bl(4.31, 4.69); if (!cep) iz.harc("tgDuz", N, [-l, l], [...HH.slice(0, -1), 4.305], 26, 0.0068, kar(KOYU, 0.6), { boy: [0.3, 1.0], en: [0.003, 0.007], bos: (a, h) => bos(a, a, h, h) });
      for (let k = 0; k < (cep ? 6 : 16); k++) { const u = (r() * 2 - 1) * (l - 0.08), us = r() < 0.6, h = us ? 4.7 : 5.2; const b = 0.08 + r() ** 2 * (us ? 0.7 : 0.35); if (!bos(u, u, h - b, h)) iz.akinti("tgDuz", N, u, h, 0.008 + r() * 0.018, b, 0.0078 + (us ? 0 : 0.09), kar(SIL, 0.62 + r() * 0.2)); } for (let k = 0; k < (cep ? 6 : 18); k++) { const u = (r() * 2 - 1) * (l - 0.2); if (!i && Math.abs(u) < 0.9) continue; iz.leke("tgDuz", F.V, u, 0.36 + r() * 0.14, 0.06 + r() * 0.16, 0.02 + r() * 0.06, 0.0072, kar(YES[r() * 3 | 0], 0.75)); } });
    // Çepeçevre bilezik ve saçak silmesi
    S.silme("tgTas", D, Z + 4.76, 0.22, 0.09, renk("#efe4c8")); S.silme("tgDuz", D, Z + 4.71, 0.05, 0.045, SIL); S.silme("tgDuz", D, Z + 4.745, 0.018, 0.075, kar(KOYU, 0.6)); S.silme("tgDuz", D, Z + 4.98, 0.022, 0.07, kar(KOYU, 0.75)); for (const [y, dd] of [[5.262, 0.075], [5.342, 0.12], [5.402, 0.18]]) S.silme("tgDuz", D, Z + y, 0.012, dd, kar(KOYU, 0.45));
    for (const [y, h, d] of [[5.22, 0.05, 0.05], [5.27, 0.08, 0.09], [5.35, 0.06, 0.15], [5.41, 0.07, 0.22]]) S.silme("tgDuz", D, Z + y, h, d, kar(SIL, 0.95)); S.silme("kursun", D, Z + 5.48, 0.045, 0.31, KENAR);
    // Güney ve batı eteklerinde yosun, dipte ot
    const Y = S.b("blDuz"); for (let i = 0; i < (cep ? 40 : 110); i++) { const a = r() * P2, q = (AP + 0.14) / Math.cos(((a - F0 + Math.PI / 8 + 20 * P2) % (P2 / 8)) - Math.PI / 8), x = q * Math.cos(a), y = q * Math.sin(a); if (Math.abs(((a - F0 + 3 * Math.PI) % P2) - Math.PI) < 0.33) continue; ot(Y, [x, y, Math.max(S.h(x, y), x < -3 ? Z + 0.62 : -1e9)], 0.06 + r() * 0.13, r, YES, 4); }
  }
  function levha(F, ad, c) { F.dik(ad, -0.42, 0.42, 4.09, 4.5, 0.056); cerceve(F, -0.45, 0.45, 4.06, 4.53, [[0, 0.03, 0.085]], "tgDuz", c); cerceve(F, -0.485, 0.485, 4.025, 4.565, [[0, 0.016, 0.058]], "tgDuz", kar(KOYU, 0.75)); }
  function rozet(F, x, y, q, ad, z = 0) { const L = Array.from({ length: 28 }, (_, k) => [x + q * Math.cos((k / 28) * P2), y + q * Math.sin((k / 28) * P2)]); F.sek("tgDuz", sekilN(L), z, 0.04, SIL); F.pano(ad, sekilN(L), z + 0.042); const h = [...L, L[0]]; boru(S, "tgDuz", F, h, z + 0.046, 0.017, kar(SIL, 1.12), false, 6); boru(S, "tgDuz", F, h.map(([a, b]) => [x + (a - x) * 1.13, y + (b - y) * 1.13]), z + 0.004, 0.011, kar(KOYU, 0.7), false, 4); }
  function kapiYuz(F, ton, koyu, acik) {
    const l = F.l / 2, N = nis(1.34, -0.001, 2.44, 3.26, 20), K = yayY(0, 0.84, 0.05, 1.86, 0.36, 14);
    F.sek("tgTas", sekilN([[-l, -0.3], [-0.67, -0.3], ...ters(N), [0.67, -0.3], [l, -0.3], [l, H], [-l, H]]), -0.36, 0.36, ton); F.sek("tgTas", sekilN([[-l + 0.05, -0.3], [-0.42, -0.3], ...ters(K), [0.42, -0.3], [l - 0.05, -0.3], [l - 0.05, H], [-l + 0.05, H]]), -0.8, 0.44, kar(ton, 0.97));
    dilim(F, "tgDuz", 0, [1.34, 0.82], [2.0, 1.17], 2.44, 13, 0, 0.022, koyu, acik); boru(S, "tgDuz", F, kemerN(1.0, 1.17, 2.44, 26), 0.02, 0.014, renk("#8f7d5c"), false, 4);
    // Niş köşelerinde kum saati başlıklı ince sütunceler
    for (const s of [-1, 1]) { const q = F.at(s * 0.7, 0.0); S.torna("tgDuz", q, [[0.062, Z], [0.062, Z + 0.2], [0.04, Z + 0.27], [0.04, Z + 2.06], [0.055, Z + 2.12], [0.055, Z + 2.2], [0.035, Z + 2.26], [0.062, Z + 2.38], [0.062, Z + 2.44]], 10, SIL); F.kutu("tgDuz", s * 0.82, 2.4, 0.0, 0.36, 0.1, 0.07, SIL); }
    // Kitabe levhası kapı kemerinin üstünü sarar
    { const L = [[0.65, 1.66], [0.65, 2.36], [-0.65, 2.36], [-0.65, 1.66], [-0.5, 1.66], ...yayY(0, 1.0, 1.66, 0.36, 0.3, 14).slice(1, -1).reverse(), [0.5, 1.66]]; F.sek("tgDuz", sekilN(L), -0.36, 0.03, renk("#36332c")); F.pano("tgKitabe", sekilN(L), -0.327); boru(S, "tgDuz", F, [[-0.65, 1.63], [-0.52, 1.63], ...ters(yayY(0, 1.0, 1.63, 0.37, 0.3, 14).slice(1, -1)), [0.52, 1.63], [0.65, 1.63]], -0.33, 0.028, SIL, false, 6); }
    sove(S, "tgDuz", F, K, -0.36, -0.8, SIL, K.length - 1); F.pano("tgKapi", sekilN(K), -0.52); cubuk(S, "demir", F.V(0.06, 0.92, -0.49), F.V(0.06, 1.04, -0.49), 0.014, DEM, 6); F.kutu("tgDuz", 0, -0.06, -0.3, 1.3, 0.1, 0.5, renk("#a39a88"));
    rozet(F, 0, 3.9, 0.19, "tgRozet1"); rozet(F, -1.21, 3.16, 0.19, "tgRozet0"); rozet(F, 1.21, 3.16, 0.19, "tgRozet1");
    F.kutu("blMermer", 1.06, 1.42, 0.012, 0.32, 0.46, 0.02, renk("#77746d")); for (const [x, y] of [[0.92, 1.44], [1.2, 1.44], [0.92, 1.86], [1.2, 1.86]]) F.kutu("demir", x, y, 0.03, 0.02, 0.02, 0.015, DEM);
  }
  function kasnak() {
    const K = cokgen(8, AK, F0), Y = S.b("tgKursun"), E = ofset(D, 0.3); // etek: gövde saçağından kasnağa çıkan kurşun
    E.forEach((a, i) => { const j = (i + 1) % 8, b = E[j], c = K[j], d = K[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]) / 3; Y.dort([...a, Z + 5.52], [...b, Z + 5.52], [...c, Z + 5.97], [...d, Z + 5.97], [0, 0, l, 0, l * 0.8, 0.35, l * 0.2, 0.35], KUR); for (let k = 0; k < 4; k++) { const t = (k + 0.5) / 4, p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], q = [d[0] + (c[0] - d[0]) * t, d[1] + (c[1] - d[1]) * t]; cubuk(S, "tgKursun", [...p, Z + 5.535], [...q, Z + 5.985], 0.026, KUR, 5); } });
    S.duvar("tgTas", K, Z + 5.6, Z + 6.6, { genis: 4, aralik: 1, kat: 1, katYuk: 4, duzAd: "tgTas", r: renk("#efe6d2") }); for (const [y, h, d] of [[6.53, 0.05, 0.05], [6.58, 0.07, 0.09], [6.65, 0.05, 0.15], [6.7, 0.06, 0.22]]) S.silme("tgDuz", K, Z + y, h, d, kar(SIL, 0.95)); S.silme("kursun", K, Z + 6.76, 0.045, 0.31, KENAR);
  }
  function kubbe() { // sekizgen saçaktan yuvarlağa dönen, hafif sivri kurşun örtü
    const P = [[3.89, 6.800], [3.6, 7.074], [3.28, 7.382], [2.9, 7.725], [2.46, 8.102], [1.95, 8.490], [1.4, 8.878], [0.84, 9.244], [0.4, 9.507]], n = 64, sek = (t) => 1 / Math.cos(((t - F0 + Math.PI / 8 + 4 * P2) % (P2 / 8)) - Math.PI / 8), nk2 = (t, j, e = 0) => { const k = Math.max(0, 1 - j / 3.2) ** 1.4, q = P[j][0] * (1 + (sek(t) - 1) * k) + e; return [q * Math.cos(t), q * Math.sin(t), Z + P[j][1] + e]; };
    ag(S.b("tgKursun"), (i, j) => nk2((i / n) * P2 + F0, j), n, P.length - 1, KUR, (i, j) => [i / 5, j / 2.4]);
    for (let i = 0; i < 24; i++) { const t = F0 + ((i + 0.5) / 24) * P2; for (let j = 0; j < P.length - 1; j++) cubuk(S, "tgKursun", nk2(t, j, 0.012), nk2(t, j + 1, 0.012), 0.024, KUR, 5); }
    for (const [j, f] of [[2, 0], [4, 0.5], [6, 0]]) for (let i = 0; i < 24; i += 1) { const a = F0 + ((i + 0.5) / 24) * P2, b = a + P2 / 24; void f; cubuk(S, "tgKursun", nk2(a, j, 0.004), nk2(b, j, 0.004), 0.011, KURK, 4); }
    S.torna("tgKursun", C, [[0.46, Z + 9.460], [0.42, Z + 9.550], [0.26, Z + 9.652], [0.2, Z + 9.678]], 18, KUR); S.torna("tgDuz", C, [[0.17, Z + 9.652], [0.15, Z + 9.831], [0.1, Z + 9.934]], 12, renk("#b9b48f")); const T = renk("#59635c"); S.torna("demir", C, [[0.09, Z + 9.908], [0.05, Z + 9.998], [0.12, Z + 10.100], [0.05, Z + 10.202], [0.09, Z + 10.292], [0.035, Z + 10.382], [0.06, Z + 10.446], [0.03, Z + 10.497]], 12, T);
    { const y = Z + 10.663, R = 0.15, L = Array.from({ length: 15 }, (_, k) => { const t = Math.PI / 2 + 0.42 + (k / 14) * (P2 - 0.84); return [R * Math.cos(t) * tk[0], R * Math.cos(t) * tk[1], y + R * Math.sin(t)]; }); for (let k = 1; k < 15; k++) cubuk(S, "demir", L[k - 1], L[k], 0.014, T, 5); }
  }
  void icinde; void yum; void B; 
  // Fotoğrafta sağ arkada görülen yüksek sokak direği ve sol arkadaki ladin
  { const once = o.yap; o.yap = () => { once(); const A2 = sokakK(S, 518); A2.direk([-1.4, -14.4], 9, { k: 0, c: "#85898b", R: 0.08 }); A2.blok("duz", [-0.85, -14.05], [0.857, 0.515], S.h(-1.4, -14.4) + 8.95, 1.5, 0.07, 0.07, "#85898b"); A2.blok("duz", [-0.3, -13.7], [0.857, 0.515], S.h(-1.4, -14.4) + 8.88, 0.6, 0.24, 0.09, "#6e7274"); agacKoy(S, [["cam", [11.4, -1.4], 0.5, "ladin"]]); }; }
  return o;
}
