// KARA AHMED PAŞA TÜRBESİ (Topkapı, Fatih/İstanbul; Mimar Sinan, 1555 sonrası): altıgen küfeki gövde, köşelerde saçağı aşan yuvarlak kuleler, on iki kenarlı kasnak, kurşun kubbe
// Dayanak: harita konumu (OpenStreetMap), Commons'taki serbest lisanslı fotoğraflar, Dijital İstanbul (İstanbul Valiliği), KÜRE Ansiklopedi. Ölçüler fotoğraf oranından kestirildi.
// D3(x,y,h): türbe ortasından doğu, kuzey, yukarı (metre). İçinin serbest fotoğrafı yoktur; kapı kapalı, ziyaret dışarıdadır.
import { tasKab, diz } from "./bulut-d-tas32.js";
import { cevreEkle, yesillik, yama } from "./bulut-d-cevre.js";
import { temel, icinde } from "./yapi.js";
import { yum, dortN, kemerN } from "./bursa-ortak.js";
import { rasgele } from "./dokular.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { kaMalzeme } from "./kara-ahmed-doku.js";
import { kirYay } from "./kara-ahmed-kir.js";
import { kaCevre } from "./kara-ahmed-cevre.js";
import { UV, KUR, KURK, kar, ters, kemerY, yayY, cokgen, cerceve, boru, izgara, sove, kursunKubbe, cubuk, yuz, sekilN, ag, ofset, renk, B } from "./barok-ortak.js";

const R6 = 5.0, AP = R6 * Math.cos(Math.PI / 6), H = 9.3, HK = 10.5, AK = 4.02, F0 = (241 * Math.PI) / 180, KAPI = 3, P2 = Math.PI * 2; // yüz 0 sokağa bakar, 1 muvakkithaneye bitişik, 3 kapı
const TAS = renk("#f1ede4"), GRI = renk("#dcd7cb"), KOY = renk("#a39d90"), MER = renk("#dedfdc"), YES = renk("#1f5b47"), YAP = [renk("#5b7a38"), renk("#7d9850"), renk("#466529")], sag = (a, b, x) => a + (b - a) * x;

export function karaAhmed(S) {
  const C = [0.1, 0], Z = S.ham(...C) + 0.08, DV = cokgen(6, AP, F0), D = DV.map(([x, y]) => [x + C[0], y + C[1]]), D3 = (x, y, h) => [x + C[0], y + C[1], Z + h], yon = (a) => [Math.cos(a), Math.sin(a)], T = ([x, y]) => [x + C[0], y + C[1]], uzak = (x, y) => { let m = -1e9; for (let k = 0; k < 6; k++) m = Math.max(m, (x - C[0]) * Math.cos(F0 + (k * Math.PI) / 3) + (y - C[1]) * Math.sin(F0 + (k * Math.PI) / 3)); return m; };
  const nk = yon(F0 + Math.PI), tk = [-nk[1], nk[0]], W = (a, b, h) => D3(nk[0] * a + tk[0] * b, nk[1] * a + tk[1] * b, h);
  const o = {
    C, merkez: C, yari: 9, on: nk, T: (a, b) => [C[0] + a, C[1] + b], Tn: T, Z, G: Z, D3, W, uzak, tepe: 16, vakit: "ogle", insanOto: 0, eskiMezar: true, engeller: [], dolu: [D], alan: [], agac: [["cinar", 8.6, 6.4, 0.9]], hedefKay: [0.8, -0.8],
    bakis: { u: yon((214 * Math.PI) / 180), e: 0.02, d: 17.5 }, yuru: [...D3(-9.6, -10.4, 0).slice(0, 2), ...C], icMalzeme: () => kaMalzeme(S.cep)
  };
  kaCevre.hazirla(S, o); o.serbest = (x, y) => (uzak(x, y) < AP + 0.55 ? false : o.serbest2(x, y));
  o.ziyaret = () => [
    { yol: [D3(-20.5, -14.4, 3.4), D3(-16.5, -12.4, 2.4), D3(-13.4, -10.6, 1.8)], bak: D3(0, 0, 6.6), ad: "Kara Ahmed Paşa Türbesi", yazi: "Kanûnî'nin sadrazamı Kara Ahmed Paşa 1555'te vefat etti. Türbesi Mimar Sinan'ın eseridir; eşi Fatma Sultan'ın yaptırdığı aktarılır. Yapı kesme küfeki taşındandır, dışı altıgendir." },
    { yol: [D3(-10.6, -8.2, 1.7), D3(-7.6, -8.4, 1.7)], bak: D3(-2.2, -3.9, 7.4), ad: "Köşe kuleleri ve kubbe", yazi: "Altı köşede saçağı aşan ince, yuvarlak kuleler yükselir. Dar kasnağın üstünü kurşun kaplı kubbe örter; Sinan burada çift kubbe kullanmıştır." },
    { yol: [D3(-6.0, -8.6, 1.65), D3(-4.4, -7.6, 1.65)], bak: D3(-2.1, -3.8, 2.9), ad: "Altlı üstlü pencereler", yazi: "Alt pencereler yeşil parmaklıklı ve sivri kemerli alınlıklıdır. Üst pencerelerin dışlığı petek gibi yuvarlak deliklidir. Türbenin içi dıştan farklı olarak on iki kenarlıdır." },
    { yol: [D3(-2.8, -9.4, 1.65), D3(-1.6, -11.4, 1.65)], bak: D3(3.6, -7.0, 2.4), ad: "Muvakkithane", yazi: "Türbeye bitişik küçük yapı eskiden muvakkithaneydi; namaz vakitleri burada belirlenirdi. Fatma Sultan'ın kabrini kimi kaynaklar bunun yanında, kimileri türbenin içinde gösterir." },
    { yol: [D3(3.2, -14.2, 1.7), D3(8.4, -16.4, 1.7), D3(12.8, -16.6, 1.7)], bak: [90, 4, Z + 11], ad: "Kara Ahmed Paşa Camii", yazi: "Karşıda, medresesiyle birlikte Sinan'ın aynı paşa için yaptığı cami görünür. İnşası paşa hayattayken başladı, vefatından sonra tamamlandı." },
    { yol: [D3(12.6, 5.0, 1.8), D3(8.0, 8.0, 1.7), W(9.8, 0.9, 1.7)], bak: W(AP, 0, 2.9), ad: "Kapı ve kelime-i tevhid", yazi: "Kapının basık kemeri kırmızı ve beyaz taşlarla örülmüştür. Üstündeki mermer levhada kelime-i tevhid yazılıdır." },
    { yol: [W(8.6, 0.4, 1.65), W(7.8, 0, 1.65)], bak: W(AP, 0, 2.0), ad: "Kapı önünde dua", yazi: "İçinin serbest lisanslı fotoğrafı bulunmadığı için ziyaret kapının önünde, bir Fâtiha ile tamamlanır." }
  ];
  o.insan = () => [[...W(6.3, 1.55, 0), W(AP, 0, 0).slice(0, 2), "dua", "amca"], [...D3(-10.6, -5.4, 0), T([0, 0]), "bagli", "hanim"]];
  o.yap = () => { cep = o.cep = !!S.cep; if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => Math.hypot(x, y) > 17 && !(x > 16 && x < 122 && y > -30 && y < 62)); govde(); cati(); D.forEach((c, i) => kule(c, i)); kaCevre(S, o); };
  let cep = !!S.cep; const r = rasgele(1555);

  const gor = [0, 5, 1].filter((i) => i !== KAPI).slice(0, cep ? 2 : 3); // caddeden görünen yüzler: taşlar tek tek taşar
  function govde() {
    temel(S, "kaTas", ofset(D, 0.12), Z, KOY); S.silme("kaTas", D, Z - 0.1, 0.42, 0.12, kar(GRI, 0.9)); S.silme("kaDuz", D, Z + 0.32, 0.07, 0.06, GRI);
    DV.forEach((p, i) => {
      const F = yuz(S, D[i], D[(i + 1) % 6], Z), l = F.l / 2, kapi = i === KAPI, U = kemerY(0, 1.06, 5.5, 1.92, 0.66, 18), OW = 1.12, OY = 0.68, OH = 1.94, del = [ters(U)]; del.push(kapi ? ters(yayY(0, 1.02, 0.08, 2.3, 0.17)) : ters(dortN(-OW / 2, OW / 2, OY, OY + OH)));
      F.sek("kaTas", sekilN(dortN(-l, l, -0.2, H), del), -0.6, 0.6, kar(TAS, 0.97 + 0.05 * Math.sin(i * 3.1)));
      kirYay(S, F, -l + 0.25, l - 0.25, 0.32, H - 0.3, [[-0.72, 0.72, 5.3, 8.1], kapi ? [-0.82, 0.82, 0, 3.75] : [-0.8, 0.8, 0.4, 3.9], [-0.82, 0.82, 4.1, 4.84]], i * 0.29, "kaKir", 0.027);
      if (gor.includes(i)) tasKab(S.b("kaTas"), (u, h, d = 0) => F.V(u - l, h, d), diz(2 * l, Array.from({ length: cep ? 20 : 30 }, (_, k) => 0.4 + (k * (H - 0.78)) / (cep ? 19 : 29)), cep ? [1.0, 1.9] : [0.55, 1.35], r, [[l - 0.76, l + 0.76, 5.3, 7.75], kapi ? [l - 1.2, l + 1.2, 0, 4.6] : [l - 0.84, l + 0.84, 0.4, 4.85]], () => (r() < 0.16 ? 0.8 : 0.9 + r() * 0.16)), (u, h) => [u / 4, h / 4], kar(TAS, 1), r, { d: [0.004, 0.03], e: 0.004, pah: 0.012 });
      for (const [a, b, h, L] of [[-0.8, 0.8, 5.28, 1.0], [-0.72, 0.72, 4.12, 0.42], [-1.26, 1.26, 8.02, 0.5]]) kirYay(S, F, a, b, h - L, h, [], 0.17 + i * 0.41 + h, "kaKir", 0.032, 0.6);
      // Üst pencere: delikli dışlık, taş kemer, iç çerçeve
      sove(S, "kaDuz", F, U, 0.02, -0.42, GRI); F.pano("blGolge", sekilN(U), -0.4, renk("#39403f")); F.pano("kaPetek", sekilN(U), -0.17); F.sek("kaDuz", sekilN(kemerY(0, 1.46, 5.46, 2.22, 0.62, 18), [ters(kemerY(0, 1.06, 5.501, 1.92, 0.66, 18))]), 0, 0.028, TAS); boru(S, "kaDuz", F, kemerY(0, 1.48, 5.42, 2.28, 0.62, 18).slice(1, -1), 0.012, 0.022, KOY, false, 5);
      cerceve(F, -0.94, 0.94, 5.3, 7.98, [[0, 0.05, 0.045], [0.05, 0.03, 0.02]], "kaDuz", GRI);
      if (kapi) { F.kutu("kaDuz", 0, 4.42, 0.07, F.l - 0.3, 0.13, 0.16, kar(GRI, 0.86)); F.kutu("kaDuz", 0, 4.3, 0.035, F.l - 0.3, 0.12, 0.09, kar(GRI, 0.8)); for (let j = 0; j < 22; j++) ot(S.b("blDuz"), F.V((r() - 0.5) * 3.4, 4.54, 0.06), 0.1 + r() * 0.16, r, YAP, 8); return kapiYap(F); }
      // Yer kotundan saçağa çıkan ince silmeli büyük çerçeve
      for (const [d, z, e] of [[0, 0.06, 0.055], [0.055, 0.028, 0.035], [0.12, 0.05, 0.03]]) { for (const s of [-1, 1]) F.kutu("kaDuz", s * (1.26 - d - e / 2), 0.4, z / 2, e, 8.1 - d, z, GRI); F.kutu("kaDuz", 0, 8.5 - d - e, z / 2, 2.52 - 2 * d, e, z, GRI); }
      for (const s of [-1, 1]) cubuk(S, "kaDuz", F.V(s * 1.17, 0.42, 0.01), F.V(s * 1.17, 8.35, 0.01), 0.025, GRI, 6);
      F.kutu("kaDuz", 0, 4.14, 0.055, 1.62, 0.66, 0.11, kar(GRI, 0.94));
      // Alt pencere
      sove(S, "kaDuz", F, dortN(-OW / 2, OW / 2, OY, OY + OH), 0.05, -0.45, MER); F.sek("kaDuz", sekilN(dortN(-0.79, 0.79, 0.45, 2.86), [ters(dortN(-OW / 2, OW / 2, OY, OY + OH))]), 0, 0.05, TAS); cerceve(F, -0.79, 0.79, 0.45, 2.86, [[0, 0.045, 0.085], [0.06, 0.03, 0.07]], "kaDuz", GRI); F.dik("blGolge", -OW / 2, OW / 2, OY, OY + OH, -0.44); for (const x of [-0.5, 0, 0.5]) F.kutu("blAhsap", x, OY, -0.36, 0.08, OH, 0.05, renk("#d7d5cc")); for (const y of [0, 0.62, 1.24, 1.87]) F.kutu("blAhsap", 0, OY + y, -0.36, OW, 0.07, 0.05, renk("#d7d5cc"));
      izgara(S, F, 0, OW, OY, OH, -0.07, 7, 12, YES, "demir", 0.017); if (!cep) for (let a = 1; a < 7; a++) for (let b = 1; b < 12; b++) F.kutu("demir", -OW / 2 + (a * OW) / 7, OY + (b * OH) / 12 - 0.025, -0.07, 0.05, 0.05, 0.05, YES);
      // Sivri kemerli alınlık
      { const a = kemerN(0.7, 0.86, 2.9, 22), b = kemerN(0.98, 1.16, 2.9, 22), n = 11; for (let j = 0; j < n; j++) { const e = Math.round((j * 22) / n), f = Math.round(((j + 1) * 22) / n); F.sek("kaDuz", sekilN([...a.slice(e, f + 1), ...ters(b.slice(e, f + 1))].reverse()), 0, 0.045, kar(TAS, 0.9 + r() * 0.14)); } boru(S, "kaDuz", F, b, 0.035, 0.03, KOY, false, 5); F.pano("blMermer", sekilN(a), 0.006, renk("#cfc6b0")); boru(S, "kaDuz", F, a, 0.03, 0.022, GRI, false, 5); if (i === 0) { const q = kemerN(0.62, 0.64, 2.95, 20); F.sek("blMermer", sekilN(q), 0.01, 0.04, B); F.pano("kaLevha", sekilN(q), 0.054); F.kutu("blAhsap", -1.72, 1.75, 0.02, 0.34, 0.28, 0.04, renk("#6b3a2c")); } }
    });
    // Saçak silmesi ve üstündeki kurşun kenar
    for (const [y, h, d] of [[H - 0.34, 0.07, 0.04], [H - 0.27, 0.09, 0.08], [H - 0.18, 0.08, 0.14], [H - 0.1, 0.1, 0.2]]) S.silme("kaDuz", D, Z + y, h, d, kar(GRI, 0.9)); S.silme("kursun", D, Z + H, 0.05, 0.27, renk("#4c5053"));
  }
  function kapiYap(F) {
    const K = yayY(0, 1.02, 0.08, 2.3, 0.17), Mb = MER; sove(S, "blMermer", F, K, 0.06, -0.42, Mb, K.length - 1); F.pano("kaKapi", sekilN(K), -0.3);
    for (const s of [-1, 1]) F.sek("blMermer", sekilN(dortN(...(s > 0 ? [0.51, 0.79] : [-0.79, -0.51]), 0, 2.24)), 0, 0.06, renk("#d2cfc6")); const n = 9, w = (t, q) => { const x = -1 + 2 * t, k0 = [x * 0.51, 2.2066 + 0.1734 * Math.sqrt(Math.max(0, 1 - x * x))], k1 = [x * 0.79, 2.42 + 0.3 * (1 - x * x)]; return [sag(k0[0], k1[0], q), sag(k0[1], k1[1], q)]; }; for (let j = 0; j < n; j++) { const L = []; for (let i = 0; i <= 4; i++) L.push(w((j + i / 4) / n, 0)); for (let i = 4; i >= 0; i--) L.push(w((j + i / 4) / n, 1)); F.sek(j % 2 ? "kaBres" : "blMermer", sekilN(L), 0, 0.065, j % 2 ? renk("#e6d6d0") : renk("#dedcd4"), 0.7); }
    F.sek("blMermer", sekilN([[-0.79, 2.43], ...Array.from({ length: 9 }, (_, i) => w(i / 8, 1)), [0.79, 2.43], [0.79, 2.98], [-0.79, 2.98]]), 0, 0.045, renk("#aaa392")); boru(S, "blMermer", F, Array.from({ length: 13 }, (_, i) => w(i / 12, 1)), 0.065, 0.022, Mb, false, 5);
    F.sek("blMermer", sekilN(dortN(-0.79, 0.79, 2.98, 3.72)), 0, 0.05, renk("#cfccc2")); F.dik("kaKitabe", -0.72, 0.72, 3.05, 3.61, 0.056); cerceve(F, -0.79, 0.79, 2.98, 3.72, [[0, 0.05, 0.08]], "blMermer", Mb);
    for (const [d, z, e] of [[0, 0.08, 0.06], [0.06, 0.04, 0.05], [0.14, 0.06, 0.03]]) for (const s of [-1, 1]) F.kutu("kaDuz", s * (1.13 - d - e / 2), 0.3, z / 2, e, 3.75, z, GRI); for (const [y, h, z, q] of [[3.82, 0.07, 0.06, 1.13], [3.89, 0.08, 0.12, 1.18], [3.97, 0.08, 0.19, 1.24], [4.05, 0.07, 0.24, 1.28]]) F.kutu("kaDuz", 0, y, z / 2, 2 * q, h, z, kar(GRI, 0.86)); S.kutu("kaDuz", F.at(0, 0.35), F.d, Z - 0.2, 1.7, 0.7, 0.28, KOY);
  }
  // Köşe kulesi: duvara gömülü yuvarlak gövde, halka, başlık ve taş alem; kasnağa payandayla bağlanır
  function kule(c, i) {
    const n = [(c[0] - C[0]) / R6, (c[1] - C[1]) / R6], q = [c[0] - n[0] * 0.06, c[1] - n[1] * 0.06], N = 26; S.torna("kaDuz", q, [[0.4, Z - 0.6], [0.4, Z + 0.34], [0.33, Z + 0.42]], 20, GRI); for (let k = 0; k < N; k++) { const y0 = sag(0.4, 10.05, k / N), y1 = sag(0.4, 10.05, (k + 1) / N); S.torna("kaDuz", q, [[0.291, Z + y0], [0.295, Z + y0 + 0.012], [0.295, Z + y1 - 0.012], [0.291, Z + y1]], 18, kar(TAS, (0.84 + 0.14 * r()) * (k > N - 4 ? 0.8 : 1)), 1, 0.5); }
    S.torna("kaDuz", q, [[0.29, Z + 10.04], [0.34, Z + 10.09], [0.36, Z + 10.17], [0.35, Z + 10.24], [0.31, Z + 10.27], [0.3, Z + 10.36], [0.2, Z + 10.50], [0.09, Z + 10.57]], 20, kar(GRI, 0.92)); const boy = i % 2 ? 1 : 0; S.torna("kaDuz", q, boy ? [[0.08, Z + 10.55], [0.05, Z + 10.61], [0.13, Z + 10.70], [0.13, Z + 10.74], [0.05, Z + 10.82], [0.105, Z + 10.90], [0.05, Z + 10.98], [0.085, Z + 11.06], [0.03, Z + 11.14], [0.01, Z + 11.24]] : [[0.08, Z + 10.55], [0.06, Z + 10.62], [0.14, Z + 10.71], [0.15, Z + 10.78], [0.09, Z + 10.86], [0.01, Z + 10.88]], 12, KOY);
    S.kutu("kaTas", [q[0] - n[0] * 0.5, q[1] - n[1] * 0.5], n, Z + H - 0.05, 0.9, 0.34, 0.92, GRI); S.kutu("kursun", [q[0] - n[0] * 0.5, q[1] - n[1] * 0.5], n, Z + H + 0.87, 0.95, 0.42, 0.05, KURK);
  }
  function cati() {
    const K = cokgen(12, AK, F0).map(T); S.b("kursun").duz(ofset(D, 0.05), null, Z + H + 0.03, renk("#6d7170")); // etek
    S.duvar("kaTas", K, Z + H - 0.1, Z + HK, { genis: 4, aralik: 1, kat: 1, katYuk: 4, duzAd: "kaTas", r: kar(TAS, 0.9) }); K.forEach((p, i) => { const F = yuz(S, p, K[(i + 1) % 12], Z); kirYay(S, F, -F.l / 2, F.l / 2, H + 0.05, HK - 0.18, [], i * 0.23, "kaKirD", 0.012, 0.5); }); for (const [y, h, d] of [[HK - 0.2, 0.07, 0.05], [HK - 0.13, 0.13, 0.12]]) S.silme("kaDuz", K, Z + y, h, d, kar(GRI, 0.84)); S.silme("kursun", K, Z + HK, 0.05, 0.19, renk("#4c5053"));
    const n = 72; ag(S.b("kursun"), (i, j) => { const t = (i / n) * P2, c = Math.cos(t), s = Math.sin(t); let m = 1e9; for (let k = 0; k < 12; k++) { const e = Math.cos(t - F0 - (k * Math.PI) / 6); if (e > 0.1) m = Math.min(m, (AK + 0.17) / e); } const q = m + (AK - 0.02 - m) * j; return [C[0] + c * q, C[1] + s * q, Z + HK + 0.05 + 0.2 * j]; }, n, 1, KURK, (i, j) => [i / 6, j / 3]);
    kursunKubbe(S, C, Z + HK + 0.22, AK, 4.0, { nk: cep ? 28 : 36, n: 72, al: 0, r: [0.6, 0.54, 0.47], kal: 0.028 }); for (const e of [0.36, 0.78]) { const R = (AK + 0.014) * Math.cos(e), y = Z + HK + 0.22 + 4.014 * Math.sin(e); S.torna("kursun", C, [[R + 0.012, y - 0.03], [R + 0.014, y + 0.012], [R - 0.02, y + 0.03]], 72, KURK); }
    for (let i = 0; i < 28; i++) { const t = (i / 28) * P2, m = cep ? 5 : 10, q = (f) => [C[0] + (AK + 0.01) * Math.cos(f) * Math.cos(t), C[1] + (AK + 0.01) * Math.cos(f) * Math.sin(t), Z + HK + 0.22 + 4.01 * Math.sin(f)]; for (let k = 0; k < m; k++) cubuk(S, "kursun", q((k / m) * 1.4), q(((k + 1) / m) * 1.4), 0.05 - 0.018 * (k / m), kar(KURK, 1.15), cep ? 3 : 5); } // kalın kenetler
    const y = Z + HK + 4.19; S.torna("kursun", C, [[0.34, y - 0.02], [0.2, y + 0.16], [0.09, y + 0.4]], 16, KUR); S.alem(C, y + 0.36, 0.42);
  }
  void icinde; void yum; void UV;
  // Parmaklığın ardındaki taşkın çalılık ve önündeki koyu taş levha kaldırım
  cevreEkle(S, o, (q) => { const L = [[-4.9, -1.9], [-6.1, -2.4], [-7.3, -2.6], [-8.5, -2.2], [-9.6, -1.5], [-10.7, -0.6]]; for (const p of L) for (const [k, H, z] of [[0.95, 1.5, 0.3], [0.75, 1.3, 1.3]]) yesillik(S, [p[0] + (q() - 0.5) * 0.5, p[1] + (q() - 0.5) * 0.4], S.h(...p) + z, { R: k, H, n: 700, K: ["#6b7c4c", "#81905c", "#55663c"] }, q); });
  return o;
}
