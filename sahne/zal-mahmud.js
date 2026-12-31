// ZAL MAHMUD PAŞA VE ŞAH SULTAN TÜRBESİ (Eyüpsultan, İstanbul; Mimar Sinan, 16. yüzyılın son çeyreği): sekizgen küfeki gövde, kurşun kubbe, dört sütunlu geniş saçaklı revak; içi dört eyvanlı
// Dayanak: harita sınırı (OpenStreetMap), Commons'taki serbest lisanslı fotoğraflar, KÜRE Ansiklopedi, Dijital İstanbul (İstanbul Valiliği). Yükseklikler fotoğraf oranından kestirildi.
// Yerel eksen: P(a,b) a kapının baktığı yön (kuzeybatı, alt avlu), b camiye doğru (güneybatı); h avlu döşemesinden metre.
import { ccw, temel, icinde } from "./yapi.js";
import { yum, dortN, kemerN } from "./bursa-ortak.js";
import { zaMalzeme, AP, DI, SI } from "./zal-mahmud-doku.js";
import { zaIc, zaCanli, SAND } from "./zal-mahmud-ic.js";
import { zaCevre } from "./zal-mahmud-cevre.js";
import { UV, KUR, KURK, kar, ters, kemerY, yayY, cokgen, cerceve, boru, izgara, sove, kursunKubbe, kasa, cubuk, yuz, sekilN, ag, ofset, renk, B } from "./barok-ortak.js";

const H = 9.6, FL = 0.7, W0 = (3 * Math.PI) / 4; // saçak, iç döşeme, kapı yönü
const TAS = renk("#f3ebdd"), GRI = renk("#e0d8c8"), KOY = renk("#a39c8f"), MER = renk("#e6e4de"), DEMR = renk("#23292a"), CEV = renk("#6b3320"), BRZ = renk("#a9753c");
const RV = { a: 7.5, b: [-2.28, -0.77, 0.77, 2.28], h: 1.0, k: 3.86, s: 4.66 }; // revak: ön sıra, sütun eksenleri, kaide üstü, başlık üstü, saçak altı
const uzak = (a, b) => { let m = -1e9; for (let k = 0; k < 8; k++) m = Math.max(m, a * Math.cos((k * Math.PI) / 4) + b * Math.sin((k * Math.PI) / 4)); return m; };

export function zalMahmud(S) {
  const C = [0, 0], u = [Math.cos(W0), Math.sin(W0)], v = [-u[1], u[0]], P = (a, b) => [C[0] + u[0] * a + v[0] * b, C[1] + u[1] * a + v[1] * b], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * u[0] + Y * u[1], X * v[0] + Y * v[1]]; };
  const Z = S.ham(...P(9, -1)), G = Z + FL, DV = cokgen(8, AP), D = DV.map((q) => P(...q)), cok = (L) => ccw(L.map((q) => P(...q))); let kat = Z, cep = !!S.cep;
  const serbest = (x, y) => {
    const [a, b] = ab(x, y), q = uzak(a, b), Bb = Math.abs(b); kat = Z;
    if (a > SI - 0.2 && a < RV.a + 0.9 && Bb < 0.5) { kat = a > RV.a + 0.45 ? Z + 0.18 : a > AP + 0.1 ? Z + 0.55 : G; return true; }
    const ka = Math.abs(a), ic = (ka < DI - 0.35 && Bb < SI - 0.35) || (Bb < DI - 0.35 && ka < SI - 0.35); if (ic) { kat = G; return !SAND.some((s) => Math.abs(a - s.a) < s.w / 2 + 0.62 && Math.abs(b - s.b) < s.L / 2 + 0.55); }
    if (q < AP + 0.6 || (a > 4 && a < RV.a + 0.7 && Bb < 2.9)) return false; return o.cevreSerbest?.(a, b);
  };
  const o = {
    C, merkez: C, yari: 8.4, on: u, P, T: P, ab, cok, G, Z, u, v, get cep() { return !!S.cep; }, serbest, get icKat() { return kat; }, set icKat(k) { kat = k; }, icMerkez: C, tepe: 15.3, vakit: "ogle", insanOto: 0, eskiMezar: true, dolu: [D], alan: [], agac: [], engeller: [], hedefKay: [-0.5, 0.3],
    yayDar: [-5, 3], bakis: { u: [Math.cos(W0 - 0.16), Math.sin(W0 - 0.16)], e: 0.055, d: 23.5 }, yuru: [...P(19.5, -4.5), ...P(9.6, -0.2)], icMalzeme: () => zaMalzeme(S.cep), icCanli: (K, sahne) => zaCanli(o, S, K, sahne)
  };
  const W = (a, b, h) => [...P(a, b), Z + h], I = (a, b, h) => [...P(a, b), G + h], Fy = (p, q, g = Z) => yuz(S, P(...p), P(...q), g); Object.assign(o, { W, I, Fy }); zaCevre.hazirla(S, o);
  o.ziyaret = () => [
    { yol: [W(22.6, -12, 5.0), W(20.6, -8.8, 3.0), W(18.6, -6.4, 1.9)], bak: W(0, 0.6, 5.9), ad: "Zal Mahmud Paşa ve Şah Sultan Türbesi", yazi: "Sultan II. Selim'in kızı Şah Sultan ile kocası vezir Zal Mahmud Paşa'nın türbesidir. Mimar Sinan külliyeyi yamaca iki seviyede kurdu; türbe alt avlunun ortasında durur." },
    { yol: [W(17.4, -2.6, 1.7), W(15.8, 0.4, 1.7), W(14.6, 1.8, 1.7)], bak: W(4, 14, 7.4), ad: "Zal Mahmud Paşa Camii", yazi: "Taş ve tuğla sıralı yüksek duvarlarıyla cami üst kottadır. Kıble duvarına yaslanan kubbenin öbür üç yanını galeriler çevirir. Sultan II. Mahmud 1825'te külliyeyi onarttı." },
    { yol: [W(13.6, 0.9, 1.7), W(12.2, 0.3, 1.7)], bak: W(6, 0, 2.9), ad: "Revak", yazi: "Üç kemerli revakın önünde baklava başlıklı dört mermer sütun vardır. Başlıkların altını ince tunç bilezikler sarar. Kemerlerin üstünde öne ve yanlara taşan düz bir saçak uzanır. Kapının kemeri iki renk taştandır." },
    { yol: [W(10.4, 0, 1.85), W(6.9, 0, 2.25), I(4.4, 0, 1.68), I(2.5, 0.9, 1.68), I(1.55, 2.6, 1.68)], bak: I(-0.35, -2.2, 1.35), ad: "Huzura giriş", yazi: "Çam kaplamalı üç sandukadan ikisi Zal Mahmud Paşa ile Şah Sultan'ındır. Üçüncüsünün sahibi bilinmez. Hangisinin kime ait olduğu fotoğraflardan anlaşılmadığı için burada ad yazılmadı." },
    { yol: [I(1.7, 2.5, 1.65), I(1.85, 2.2, 1.6)], bak: I(-1.5, -1.6, 7.6), ad: "Kubbe ve pandantifler", yazi: "Dışı sekizgen olan yapının içi dört eyvanlıdır. Kubbe dört köşe ayağına ve taş kemerlere oturur. Kubbede ve köşelerdeki yuvarlak göbeklerde kırmızı ile siyah kalem işi vardır." },
    { yol: [I(1.8, 1.4, 1.65), I(1.75, 0.5, 1.65)], bak: I(-1.2, -4.6, 2.9), ad: "Dua", yazi: "Rivayete göre karı koca aynı gün hastalanmış, birbiriyle vedalaşarak vefat etmiştir. Kaynaklar bu tarihi 1577 ile 1580 arasında gösterir. Ziyaret bir Fâtiha ile tamamlanır." }
  ];
  o.insan = () => [[...P(11.6, 1.7), Z, P(6, 0), "dua", "amca"], [...P(16.5, -3.4), Z, P(0, 0), "bagli", "hanim"], [...P(2.15, -1.9), G, P(-0.4, -0.6), "dua", "genc", 1]];
  o.yap = () => { cep = !!S.cep; if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => { const [a, b] = ab(x, y); return !(a > -26 && a < 60 && b > -32 && b < 48); }); govde(); revak(); cati(); zaCevre(S, o); zaIc(S, o); };

  function govde() {
    { const T = ofset(D, 0.05), Y = [Z - 1.4, Z + 0.55]; S.duvar("zaTas", T, ...Y, { genis: 4, aralik: 1, kat: 1, katYuk: 4, duzAd: "zaTas", r: GRI }); S.silme("zaDuz", D, Z + 0.55, 0.12, 0.12, GRI); S.silme("zaDuz", D, Z + 0.67, 0.06, 0.07, GRI); }
    DV.forEach((p, i) => {
      const F = Fy(p, DV[(i + 1) % 8]), l = F.l / 2, ek = i % 2 === 0, kapi = !i, X = ek ? [-1.17, 1.17] : [0], UP = X.map((x) => kemerY(x, 1.12, 5.85, 2.4, 0.62, 16)), OW = 0.96, OY = 1.2, OH = 1.86, alt = ek && !kapi, KP = yayY(0, 1.3, 0.62, 2.5, 0.2), del = UP.map(ters);
      if (kapi) del.push(ters(yayY(0, 1.38, 0.6, 2.58, 0.2))); if (alt) for (const x of X) del.push(ters(dortN(x - OW / 2, x + OW / 2, OY, OY + OH)));
      F.sek("zaTas", sekilN(dortN(-l, l, 0.5, H - 0.3), del), -0.42, 0.42, kar(TAS, 0.98 + 0.03 * Math.sin(i * 3.7)));
      // Köşelerde ince silme, katları ayıran silme
      for (const s of [-1, 1]) F.kutu("zaDuz", s * (l - 0.09), 0.72, 0.02, 0.18, H - 1.1, 0.045, TAS);
      if (!kapi) F.kutu("zaDuz", 0, 5.3, 0.035, 2 * l, 0.13, 0.07, GRI);
      // Üst pencereler: sivri kemerli söve, delikli dışlık, dıştaki çökertme çerçeve
      X.forEach((x, k) => { const U = UP[k], a = kemerN(0.6, 0.74, 7.5, 20, x), d = kemerN(0.88, 1.06, 7.5, 20, x); sove(S, "zaDuz", F, U, 0.03, -0.42, GRI); F.pano("blGolge", sekilN(U), -0.3); F.pano("zaPetek", sekilN(U), -0.13); F.sek("zaDuz", sekilN([...a, ...ters(d)].reverse()), 0, 0.05, kar(TAS, 1.03)); for (let j = 1; j < 8; j++) { const q = Math.round((j * 40) / 8), g = Math.round((q * (a.length - 1)) / 40); cubuk(S, "zaDuz", F.V(...a[g], 0.052), F.V(...d[g], 0.052), 0.008, KOY, 3); } boru(S, "zaDuz", F, d, 0.045, 0.016, KOY, false, 5); cerceve(F, x - 0.98, x + 0.98, 5.55, 8.95, [[0, 0.045, 0.05], [0.05, 0.03, 0.025]], "zaDuz", GRI); });
      // Çapraz yüzlerde pencerenin iki yanındaki ve alttaki sağır panolar
      if (!ek) { for (const s of [-1, 1]) { cerceve(F, s > 0 ? 1.16 : -2.14, s > 0 ? 2.14 : -1.16, 5.6, 8.95, [[0, 0.05, 0.05], [0.055, 0.03, 0.025]], "zaDuz", GRI); cerceve(F, s > 0 ? 0.12 : -2.14, s > 0 ? 2.14 : -0.12, 0.95, 5.1, [[0, 0.05, 0.05], [0.055, 0.03, 0.025]], "zaDuz", GRI); } }
      if (alt) for (const x of X) { // alt pencere: mermer söve, lokma parmaklık, sivri alınlık
        sove(S, "blMermer", F, dortN(x - OW / 2, x + OW / 2, OY, OY + OH), 0.05, -0.42, MER); F.sek("blMermer", sekilN(dortN(x - 0.7, x + 0.7, OY - 0.24, OY + OH + 0.22), [ters(dortN(x - OW / 2, x + OW / 2, OY, OY + OH))]), 0, 0.05, MER); cerceve(F, x - 0.7, x + 0.7, OY - 0.24, OY + OH + 0.22, [[0, 0.045, 0.08]], "blMermer", MER); F.dik("blGolge", x - OW / 2, x + OW / 2, OY, OY + OH, -0.4); for (const q of [-0.43, 0, 0.43]) F.kutu("blAhsap", x + q, OY, -0.34, 0.08, OH, 0.05, CEV); for (const y of [0, 0.9, 1.78]) F.kutu("blAhsap", x, OY + y, -0.34, OW, 0.08, 0.05, CEV); izgara(S, F, x, OW, OY, OH, -0.06, 6, 11, DEMR, "demir", 0.017);
        if (!cep) for (let a = 1; a < 6; a++) for (let b = 1; b < 11; b++) F.kutu("demir", x - OW / 2 + (a * OW) / 6, OY + (b * OH) / 11 - 0.025, -0.06, 0.05, 0.05, 0.05, DEMR);
        const a = kemerN(0.62, 0.8, 3.3, 20, x), c = kemerN(0.86, 1.08, 3.3, 20, x); F.sek("zaDuz", sekilN([...a, ...ters(c)].reverse()), 0, 0.03, kar(TAS, 0.96)); boru(S, "zaDuz", F, c, 0.025, 0.02, KOY, false, 5); boru(S, "zaDuz", F, a, 0.02, 0.022, GRI, false, 5); F.pano("zaDuz", sekilN(a), 0.006, kar(GRI, 0.97)); cerceve(F, x - 0.98, x + 0.98, 0.86, 5.1, [[0, 0.045, 0.05], [0.05, 0.03, 0.025]], "zaDuz", GRI); }
      if (kapi) kapiYap(F, KP);
    });
    for (const [y, h, d] of [[H - 0.42, 0.07, 0.04], [H - 0.35, 0.09, 0.09], [H - 0.26, 0.1, 0.15], [H - 0.16, 0.16, 0.2]]) S.silme("zaDuz", D, Z + y, h, d, GRI); S.silme("kursun", D, Z + H, 0.06, 0.28, renk("#43484c"));
  }
  function kapiYap(F, K) { // basık kemerli kapı: iki renk taş, açık ceviz kanatlar
    sove(S, "blMermer", F, K, 0.06, -(AP - DI), MER, K.length - 1); const n = 11, w = (t, q) => { const x = -1 + 2 * t, k0 = [x * 0.65, 2.86 + 0.26 * Math.sqrt(Math.max(0, 1 - x * x))], k1 = [x * 0.94, 3.14 + 0.36 * Math.sqrt(Math.max(0, 1 - x * x * 0.9))]; return [k0[0] + (k1[0] - k0[0]) * q, k0[1] + (k1[1] - k0[1]) * q]; };
    for (let j = 0; j < n; j++) { const L = []; for (let i = 0; i <= 4; i++) L.push(w((j + i / 4) / n, 0)); for (let i = 4; i >= 0; i--) L.push(w((j + i / 4) / n, 1)); F.sek(j % 2 ? "zaBres" : "zaDuz", sekilN(L), 0, 0.055, j % 2 ? B : renk("#d5cdbf"), 0.7); }
    for (const s of [-1, 1]) F.sek("zaDuz", sekilN(dortN(...(s > 0 ? [0.65, 0.94] : [-0.94, -0.65]), 0.55, 2.86)), 0, 0.055, GRI); boru(S, "zaDuz", F, Array.from({ length: 15 }, (_, i) => w(i / 14, 1)), 0.055, 0.025, TAS, false, 5); cerceve(F, -1.12, 1.12, 0.5, 3.86, [[0, 0.06, 0.05], [0.06, 0.035, 0.025]], "zaDuz", GRI); S.b("blMermer").dort(W(AP + 0.1, -0.65, 0.64), W(AP + 0.1, 0.65, 0.64), W(DI - 0.05, 0.65, FL + 0.005), W(DI - 0.05, -0.65, FL + 0.005), UV, MER);
    for (const s of [-1, 1]) { const y0 = FL + 0.01, V = (q, z, h) => F.V(s * (0.6 - 0.05 * z), h, -0.2 - q * 0.6), kn = [[0, y0], [1, y0], [1, 2.98], [0, 2.86]]; for (const z of [0, 1]) S.b("zaKapi").dort(...kn.map(([q, h]) => V(q, z, h)), s > 0 ? [0.5, 0, 0, 0, 0, 1, 0.5, 0.96] : [0.5, 0, 1, 0, 1, 1, 0.5, 0.96], B); S.b("blAhsap").dort(V(1, 0, y0), V(1, 1, y0), V(1, 1, 2.98), V(1, 0, 2.98), UV, kar(CEV, 0.7)); }
    // Kapı yanındaki levhalar
    F.kutu("blDuz", -1.55, 2.55, 0.03, 0.3, 0.4, 0.03, renk("#202326")); F.dik("zaLevhaK", -1.69, -1.41, 2.56, 2.94, 0.05); F.kutu("zaDuz", 1.5, 1.0, 0.05, 0.86, 2.05, 0.06, MER); F.dik("zaLevha", 1.09, 1.91, 1.02, 3.03, 0.085);
  }
  // Baklavalı başlık: sekizgen boyundan kareye üçgen yüzlerle geçer
  function baslik(c, y0, y1, r, w) { const Y = S.b("blMermer"), kose = [[1, 1], [-1, 1], [-1, -1], [1, -1]], q = (e, f, h) => [c[0] + u[0] * e + v[0] * f, c[1] + u[1] * e + v[1] * f, h], ym = (y0 + y1) / 2, yt = y1 - 0.07; for (let i = 0; i < 4; i++) { const [e, f] = kose[i], [e2, f2] = kose[(i + 1) % 4], K = q(e * w, f * w, yt), K2 = q(e2 * w, f2 * w, yt), al = Math.atan2(f, e), a0 = q(r * Math.cos(al), r * Math.sin(al), y0), a1 = q(r * Math.cos(al + 1.5708), r * Math.sin(al + 1.5708), y0), o0 = q(r * Math.cos(al + 0.7854), r * Math.sin(al + 0.7854), y0), O = q(((e + e2) / 2) * w * 1.02, ((f + f2) / 2) * w * 1.02, yt), m0 = q(((e * 3 + e2) / 4) * w * 0.86, ((f * 3 + f2) / 4) * w * 0.86, ym), m1 = q(((e + e2 * 3) / 4) * w * 0.86, ((f + f2 * 3) / 4) * w * 0.86, ym), t = (A, Q, R, k) => Y.dort(A, Q, R, R, [0, 0, 0.1, 0, 0.05, 0.1, 0.05, 0.1], kar(MER, k)); t(a0, o0, m0, 0.88); t(a0, m0, K, 1); t(m0, O, K, 0.94); t(o0, O, m0, 1.02); t(o0, m1, O, 0.9); t(o0, a1, m1, 1); t(a1, K2, m1, 0.88); t(m1, K2, O, 0.96); } S.kutu("blMermer", c, u, yt, w * 2.06, w * 2.06, y1 - yt, MER); }
  function revak() {
    const { a: A, b: L, h: HK, k: KU, s: SA } = RV, G1 = [[AP - 0.6, -3.0], [A + 0.42, -3.0], [A + 0.42, 3.0], [AP - 0.6, 3.0]]; kasa(S, "zaDuz", W, AP - 0.6, A + 1.05, -3.35, 3.35, -0.8, 0.18, GRI); kasa(S, "zaDuz", W, AP - 0.6, A + 0.62, -2.9, 2.9, 0.1, 0.37, GRI); void G1;
    kasa(S, "blMermer", W, AP - 0.6, A + 0.3, -0.62, 0.62, 0.3, 0.55, MER); for (const s of [-1, 1]) kasa(S, "blMermer", W, AP - 0.5, A + 0.3, ...(s > 0 ? [0.5, 2.62] : [-2.62, -0.5]), 0.3, HK, MER);
    const dir = [...L.map((b) => [A, b]), [AP + 0.16, L[0]], [AP + 0.16, L[3]]]; for (const [a, b] of dir) { const c = P(a, b), y = Z + HK; S.torna("blMermer", c, [[0.23, y], [0.23, y + 0.06], [0.205, y + 0.09], [0.196, y + 0.13], [0.172, Z + KU - 0.44], [0.178, Z + KU - 0.38]], cep ? 16 : 22, MER, 1, 0.4); for (const h of [y + 0.05, Z + KU - 0.45]) S.torna("blAltin", c, [[0.19, h], [0.224, h + 0.015], [0.224, h + 0.05], [0.18, h + 0.07]], 20, renk("#8d6a4a")); baslik(c, Z + KU - 0.4, Z + KU, 0.185, 0.27); }
    // Kemerli mermer duvar: önde üç, yanlarda birer sivri kemer
    const ust = SA - 0.02, kem = (x, w) => kemerY(x, w, KU, w * 0.53 + 0.002, 0.53, 16), yuz3 = (F, x0, x1, ks) => { const d = [[x0, KU]]; for (const [x, w] of ks) d.push([x - w / 2, KU], ...ters(kem(x, w)).slice(1, -1), [x + w / 2, KU]); d.push([x1, KU], [x1, ust], [x0, ust]); F.sek("zaDuz", sekilN(d), -0.19, 0.38, TAS); for (const [x, w] of ks) { const ic = kemerN(w / 2, w * 0.53, KU, 16, x), ds = kemerN(w / 2 + 0.2, w * 0.53 + 0.17, KU, 16, x); for (const z of [0.19, -0.2]) boru(S, "zaDuz", F, ds, z, 0.016, kar(GRI, 0.8), false, 4); for (let j = 1; j < 9; j++) { const q = Math.round((j * (ic.length - 1)) / 9); cubuk(S, "zaDuz", F.V(...ic[q], 0.192), F.V(...ds[q], 0.192), 0.006, KOY, 3); } } }, F = Fy([A, -2.5], [A, 2.5]), ks = [-1.525, 0, 1.525].map((x) => [x, 1.04]); yuz3(F, -2.5, 2.5, ks);
    for (const s of [-1, 1]) { const q = s > 0 ? Fy([A - 0.19, 2.28], [AP - 0.05, 2.28]) : Fy([AP - 0.05, -2.28], [A - 0.19, -2.28]), l = q.l / 2; yuz3(q, -l, l, [[s * 0.02, 1.1]]); /* mermer şebekeli yan korkuluk */ const e0 = AP + 0.34, e1 = A - 0.2; for (const z of [-0.035, 0.035]) S.b("blSebeke").dort(W(e0, s * (2.28 + z), HK), W(e1, s * (2.28 + z), HK), W(e1, s * (2.28 + z), HK + 0.46), W(e0, s * (2.28 + z), HK + 0.46), [0, 0, 1.9, 0, 1.9, 0.8, 0, 0.8], MER); for (const h of [HK - 0.01, HK + 0.44]) S.kutu("blMermer", P((e0 + e1) / 2, s * 2.28), u, Z + h, e1 - e0, 0.12, 0.08, MER); }
    // Demir gergiler
    for (const [p, q] of [[[A, L[0]], [A, L[3]]], [[A, L[0]], [AP, L[0]]], [[A, L[3]], [AP, L[3]]], [[A, L[1]], [AP, L[1]]], [[A, L[2]], [AP, L[2]]]]) cubuk(S, "demir", W(...p, KU + 0.02), W(...q, KU + 0.02), 0.022, DEMR, 4);
    // Düz, geniş saçak ve kurşun örtü
    const sa = 1.1, K = [[AP - 0.1, -3.18], [A + 0.19 + sa, -3.18], [A + 0.19 + sa, 3.18], [AP - 0.1, 3.18]], k2 = cok(K); S.b("blDuz").duz(k2, null, Z + SA + 0.02, renk("#a9a08f")); S.b("blDuz").duz(cok([[AP, -2], [A, -2], [A, 2], [AP, 2]]), null, Z + SA - 0.05, renk("#b3aa99")); K.forEach((p, i) => { const q = K[(i + 1) % 4]; if (i === 3) return; const f = Fy(p, q); f.kutu("blDuz", 0, SA + 0.02, -0.03, f.l, 0.05, 0.06, renk("#a29a89")); f.kutu("kursun", 0, SA + 0.07, 0.0, f.l + 0.04, 0.1, 0.05, renk("#5d5a55")); });
    for (const y of [ust - 0.12]) { const f = Fy([A + 0.19, -2.5], [A + 0.19, 2.5]); f.kutu("zaDuz", 0, y, 0.03, 5.08, 0.09, 0.08, GRI); for (const s of [-1, 1]) S.kutu("zaDuz", P((A + AP) / 2, s * 2.52), u, Z + y, A - AP + 0.3, 0.08, 0.09, GRI); }
    const yk = SA + 0.18, ym = SA + 0.6, T = [[AP - 0.05, -1.55], [AP + 1.35, 0], [AP - 0.05, 1.55]], R = (L2, k) => { const p = L2.map(([a, b, h]) => W(a, b, h)); S.b("kursun").dort(p[0], p[1], p[2], p[3] || p[2], [0, 0, 2, 0, 2, 1, 0, 1], kar(KUR, k)); }; void T; const [k0, k1, k22, k3] = K, m0 = [AP - 0.08, -1.9, ym], m1 = [AP + 1.6, 0, ym], m2 = [AP - 0.08, 1.9, ym]; R([[...k0, yk], [...k1, yk], m1, m0], 0.92); R([[...k1, yk], [...k22, yk], m1], 1); R([[...k22, yk], [...k3, yk], m2, m1], 0.94); R([m0, m1, m2], 0.98); for (const [p, q] of [[[...k1, yk], m1], [[...k22, yk], m1], [m1, [AP - 0.08, 0, ym]]]) cubuk(S, "kursun", W(...p), W(...q), 0.035, KURK, 5); for (let i = -3; i <= 3; i++) cubuk(S, "kursun", W(k1[0], i * 0.82, yk + 0.01), W(AP + 1.6 + (k1[0] - AP - 1.6) * Math.min(1, Math.abs(i) * 0.82 / 3.18), i * 0.82, yk + (ym - yk) * (1 - Math.abs(i) * 0.82 / 3.18)), 0.02, KURK, 4);
  }
  function cati() {
    const y = Z + H + 0.06, R = 4.9, n = 64, sn = (c, s, d) => { let m = 1e9; for (let k = 0; k < 8; k++) { const e = c * Math.cos(W0 + (k * Math.PI) / 4) + s * Math.sin(W0 + (k * Math.PI) / 4); if (e > 0.1) m = Math.min(m, (AP + d) / e); } return m; }; ag(S.b("kursun"), (i, j) => { const t = (i / n) * 6.283185 + W0, c = Math.cos(t), s = Math.sin(t), m = sn(c, s, 0.3), q = m + (R - m) * j; return [C[0] + c * q, C[1] + s * q, y + 0.76 * j]; }, n, 1, KUR, (i, j) => [i / 6, j / 3]);
    for (let i = 0; i < 32; i++) { const t = W0 + ((i + 0.5) / 32) * 6.283185, c = Math.cos(t), s = Math.sin(t), m = sn(c, s, 0.28); cubuk(S, "kursun", [C[0] + c * m, C[1] + s * m, y + 0.02], [C[0] + c * R, C[1] + s * R, y + 0.77], 0.022, KURK, 4); }
    kursunKubbe(S, C, y + 0.74, R, 3.75, { nk: cep ? 28 : 36, n: cep ? 48 : 72, al: 0, kal: 0.028, r: renk("#c4c7c6") }); for (const e of [0.3, 0.72]) { const q = (R + 0.014) * Math.cos(e), h = y + 0.74 + 3.764 * Math.sin(e); S.torna("kursun", C, [[q + 0.012, h - 0.03], [q + 0.014, h + 0.012], [q - 0.02, h + 0.03]], 64, KURK); } const t = y + 4.46; S.torna("kursun", C, [[0.3, t - 0.02], [0.18, t + 0.12], [0.08, t + 0.3]], 16, KUR); S.alem(C, t + 0.24, 0.5);
  }
  void temel; void ofset; void icinde; void yum; void BRZ; return o;
}
