// RÜSTEM PAŞA TÜRBESİ (Şehzade Camii haziresi, Fatih/İstanbul; Mimar Sinan, 16. yüzyıl ortası): kasnaksız sekizgen küfeki gövde, dalgalı saçak, altı sütunlu mermer revak, çinili iç mekân
// Dayanak: Commons'taki serbest fotoğraflar (Canercangul, CC BY-SA 4.0), KÜRE Ansiklopedi, Dijital İstanbul (İstanbul Valiliği). Yükseklikler fotoğraf oranından kestirildi.
// Yerel eksen: P(a,b) a kapının baktığı yön (doğu), b kuzey; h avlu döşemesinden metre. Çevre ve komşu türbe sehzade-mehmed modelinden gelir.
import { ccw } from "./yapi.js";
import { yum, dortN, kemerN } from "./bursa-ortak.js";
import { rpMalzeme, IA } from "./rustem-doku.js";
import { rpIc, rpCanli, SD } from "./rustem-ic.js";
import { rpKomsu, rpYakin } from "./rustem-cevre.js";
import { UV, KUR, KURK, kar, ters, kemerY, yayY, cokgen, cerceve, boru, izgara, sove, kursunKubbe, kasa, cubuk, yuz, sekilN, ag, renk, B, P2 } from "./barok-ortak.js";

const AP = 4.7, H = 8.2, FL = 0.8, W0 = 0.7714 - Math.PI / 4; // dış yarıçap, saçak altı, iç döşeme, kapı yönü (Şehzade türbesinin ekseninden 45° sağda)
const TAS = renk("#f6efe2"), GRI = renk("#e3d9c8"), KOY = renk("#a69a88"), MER = renk("#eceae5"), DEMR = renk("#1d2224");
const RV = { a: 6.75, b: [-1.72, -0.74, 0.74, 1.72], h: 1.0, k: 3.86, s: 4.42 }; // revak: ön sıra, sütun eksenleri, kaide üstü, başlık üstü, saçak altı
const uzak = (a, b) => { let m = -1e9; for (let k = 0; k < 8; k++) m = Math.max(m, a * Math.cos((k * Math.PI) / 4) + b * Math.sin((k * Math.PI) / 4)); return m; };

export function rustemPasa(S) {
  // Haritadaki nokta hazirenin güney kenarına düşüyor; türbe fotoğraflardaki yerine (Şehzade Mehmed Türbesi'nin güneybatısı) alındı
  const C = [8.58, 2.6], u = [Math.cos(W0), Math.sin(W0)], v = [-u[1], u[0]], P = (a, b) => [C[0] + u[0] * a + v[0] * b, C[1] + u[1] * a + v[1] * b], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * u[0] + Y * u[1], X * v[0] + Y * v[1]]; };
  const K = rpKomsu(S), Z = K.sm.G + K.sm.ZR, G = Z + FL, DV = cokgen(8, AP), D = DV.map((q) => P(...q)), cok = (L) => ccw(L.map((q) => P(...q))); let kat = Z, cep = !!S.cep;
  const REV = cok([[AP - 0.6, -2.1], [RV.a + 0.5, -2.1], [RV.a + 0.5, 2.1], [AP - 0.6, 2.1]]), engel = [];
  const serbest = (x, y) => {
    const [a, b] = ab(x, y), q = uzak(a, b), Bb = Math.abs(b); kat = Z;
    if (a > IA - 0.5 && a < RV.a + 1.0 && Bb < 0.42) { kat = a > RV.a + 0.55 ? Z + 0.15 : a > AP + 0.75 ? Z + 0.55 : a > AP + 0.1 ? Z + 0.68 : G; return true; }
    if (q < IA - 0.35) { kat = G; return !SD.some((s) => { const X = a - s.a, Y = b - s.b, l = (X + Y) * Math.SQRT1_2, w = (Y - X) * Math.SQRT1_2; return Math.abs(l) < s.L / 2 + 0.45 && Math.abs(w) < s.w / 2 + 0.4; }); }
    if (q < AP + 0.45 || (a > 3 && a < RV.a + 0.85 && Bb < 2.4)) return false; if (engel.some(([p, r, k]) => Math.hypot(a - p, b - r) < k)) return false; return K.serbest(x, y);
  };
  const uC = (x, y) => Math.hypot(x - C[0], y - C[1]), o = {
    C, merkez: C, yari: 8, on: u, P, T: P, ab, cok, G, Z, u, v, AP, engel, serbest, get icKat() { return kat; }, set icKat(k) { kat = k; }, icMerkez: C, tepe: 13.4, vakit: "sabah", insanOto: 0, eskiMezar: true, dolu: [D, REV, ...K.dolu],
    alan: [["tasZ", cok([[3.5, -9.5], [15.4, -9.5], [15.4, 5], [3.5, 5]])], ...K.alan, ["tasZ", cok([[3.5, -9.5], [15.4, -9.5], [15.4, 5], [3.5, 5]])]], agac: K.agac.filter(([, x, y]) => { const [a, b] = ab(x, y); return uzak(a, b) > AP + 1.8 && !(a > 4 && a < 17.5 && Math.abs(b) < 8); }), engeller: [], hedefKay: [0, 0],
    yer: (x, y, h) => { const t = 1 - yum(9, 18, uC(x, y)), k = K.yer(x, y, h); return k + (Z - k) * t; }, sil: (b) => K.sil(b) || uC(...b.m) < 9,
    yayDar: [-6, 8], bakis: { u: [Math.cos(W0 - 0.3), Math.sin(W0 - 0.3)], e: 0.12, d: 13.6 }, yuru: [...P(12.4, -2.4), ...P(8.6, 0)], icMalzeme: () => rpMalzeme(S.cep), icCanli: (Q, sahne) => rpCanli(o, S, Q, sahne)
  };
  // Önündeki taş döşeli geçit: burada çevre modelinden gelen temsilî mezar ve parmaklık bırakılmaz
  o.sal = (a, b) => !(a > 11.5 && b < -4.6);
  const W = (a, b, h) => [...P(a, b), Z + h], I = (a, b, h) => [...P(a, b), G + h], Fy = (p, q, g = Z) => yuz(S, P(...p), P(...q), g); Object.assign(o, { W, I, Fy });
  o.ziyaret = () => [
    { yol: [W(13.4, -3.6, 1.9), W(12.2, -2.6, 1.7)], bak: W(1, 0, 5.0), ad: "Rüstem Paşa Türbesi", yazi: "Sultan Süleyman'ın sadrazamı ve damadı Rüstem Paşa 1561 yazında vefat etti. Mimar Sinan'ın yaptığı sekizgen türbe, Şehzade Mehmed Türbesi'nin hemen güneybatısındadır." },
    { yol: [W(11.2, 1.2, 1.7), W(9.6, 3.6, 1.7)], bak: W(2.6, 2.2, 5.6), ad: "Dalgalı saçak", yazi: "Kubbe kasnaksızdır, doğrudan duvarlara oturur. İnce uzun silmeler yüzleri böler; saçağın kenarı dilim dilim dalgalanır. Sağ gerideki renkli taşlı yapı Şehzade Mehmed'in türbesidir." },
    { yol: [W(9.6, 0.6, 1.7), W(8.5, 0, 1.75)], bak: W(4.7, 0.05, 3.0), ad: "Mermer revak", yazi: "Altı sütunlu revakın sağ panosunda \"Lâ ilâhe illallah\", solunda \"Muhammedün Resûlullah\" ile 968 tarihi yazılıdır. Ortadaki iki satır fotoğraflarda okunamadığı için bezemeyle gösterildi." },
    { yol: [W(6.6, 0, 2.2), I(4.0, 0, 1.6), I(2.65, 0.1, 1.62), I(2.35, 1.0, 1.62)], bak: I(-1.6, -0.55, 1.6), ad: "Huzura giriş", yazi: "Büyük sanduka Rüstem Paşa'nındır; koyu ahşap korkuluğun içinde yeşil örtüyle durur. Türbede oğlu da yatar. Küçük sandukanın yeri fotoğraflarda tam seçilmediği için yaklaşıktır." },
    { yol: [I(2.2, 1.3, 1.62), I(1.95, 1.75, 1.62)], bak: I(-1.5, -2.3, 8.6), ad: "Kalem işi kubbe", yazi: "Krem zeminli kubbenin eteğinde siyah ve turuncu palmetler sıralanır. Büyükler duvarların, küçükler köşelerin üstüne gelir. Kandilli demir halka kubbeden iner." },
    { yol: [I(1.7, 2.1, 1.62), I(1.3, 2.45, 1.6)], bak: I(-2.6, 2.6, 1.9), ad: "Köşeleri dönen çiniler", yazi: "Pencere aralarındaki sıraltı çini panolar duvar köşesini kesintisiz döner. Beyaz zeminde lacivert hatâyîler ve hançer yapraklar, ortada dilimli lacivert bir şemse vardır." },
    { yol: [I(1.75, 1.9, 1.62), I(2.4, 0.9, 1.62)], bak: I(-3.2, -0.6, 3.5), ad: "Yazı kuşağı ve dua", yazi: "Lacivert kuşak kapının yanından Âyetü'l-Kürsî ile başlar, Zümer sûresinin 53. âyetiyle biter: \"Allah'ın rahmetinden ümit kesmeyin.\" Ziyaret bir Fâtiha ile tamamlanır." }
  ];
  o.insan = () => [[...P(9.6, 2.5), Z, P(5, 0), "dua", "hanim"], [...P(13.6, 2.6), Z, P(5, 0), "bagli", "ceketli"], [...P(-0.4, -2.75), G, P(-0.4, 0.3), "dua", "amca", 1]];
  o.yap = () => {
    cep = !!S.cep; if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => { const [a, b] = ab(x, y); return uzak(a, b) > 13; });
    // Yakın çevre: sade Rüstem kütlesi, onun revakı ve geçitteki temsilî taşlar ayıklanır; hazire duvarı kalır
    const uS = [Math.cos(0.7714), Math.sin(0.7714)], mS = [16.8, 13.8]; K.kur((x, y, h) => { const [a, b] = ab(x, y), X = x - mS[0], Y = y - mS[1], sa = X * uS[0] + Y * uS[1], sb = -X * uS[1] + Y * uS[0]; if (sa < -18.9 + 0.0 || uzak(a, b) > 13) { if (sa < -18.9) return false; } if (Math.hypot(sa + 13.7, sb + 2.3) < 5.75) return true; if (sa > -10 && sa < -6.9 && Math.abs(sb + 2.3) < 1.9 && h < Z + 5) return true; if (Math.hypot(X, Y) < 7.9) return false; return (uzak(a, b) < AP + 1.2) || (a > 4 && a < 15.2 && b > -9.5 && b < 4.4 && h < Z + 5); });
    govde(); revak(); cati(); rpYakin(S, o); rpIc(S, o);
  };

  // Dalgalı saçak: dilim dilim öne ve yukarı kabaran silme, kurşun kenar
  function dalga(p, q, y, n, k = 1, ad = "rpDuz") { const F = Fy(p, q), l = F.l, m = 7, N = n * m, L = [[0, -0.02, 0], [0.07, 0.03, 0], [0.09, 0.1, 0], [0.2, 0.2, 0.6], [0.26, 0.3, 1], [0.27, 0.4, 1]], f = (i, j) => { const x = (i / N) * l - l / 2, s = Math.abs(Math.sin((i / m) * Math.PI)) ** 0.8, [d, h, w] = L[j], e = d * k + 0.09 * w * s * k; const kx = 1 + (2 * e * Math.tan(Math.PI / 8)) / l; return F.V(x * (p.k90 ? 1 : kx), y + (h + 0.05 * w * s) * k, e); }; ag(S.b(ad), f, N, 5, ad === "rpMermer" ? MER : GRI, (i, j) => [i / 14, j / 5]); ag(S.b("kursun"), (i, j) => { const a = f(i, 5), t = [a[0] - F.n[0] * 0.02, a[1] - F.n[1] * 0.02, a[2]], e = 0.035; return j === 0 ? [a[0] + F.n[0] * 0.012, a[1] + F.n[1] * 0.012, a[2] - 0.05] : j === 1 ? [a[0] + F.n[0] * 0.02, a[1] + F.n[1] * 0.02, a[2] + e] : [t[0] - F.n[0] * 0.45, t[1] - F.n[1] * 0.45, Z + y + 0.42 * k + e + 0.06]; }, N, 2, KUR, (i, j) => [i / 10, j / 2]); }
  function govde() {
    for (const [d, y0, y1] of [[0.12, -1.2, 0.22], [0.05, 0.2, 0.5]]) S.duvar("rpTas", DV.map(([a, b]) => P(a * (1 + d / AP), b * (1 + d / AP))), Z + y0, Z + y1, { genis: 4, aralik: 1, kat: 1, katYuk: 4, duzAd: "rpTas", r: GRI }); S.silme("rpDuz", D, Z + 0.46, 0.1, 0.09, GRI);
    DV.forEach((p, i) => {
      const F = Fy(p, DV[(i + 1) % 8]), l = F.l / 2, kapi = !i, UP = kemerY(0, 1.19, 5.32, 1.92, 0.6, 16), AL = dortN(-0.65, 0.65, 1.05, 3.45), KP = yayY(0, 1.44, 0.6, 2.7, 0.24), del = [ters(UP), kapi ? ters(KP) : ters(AL)], sh = sekilN(dortN(-l, l, 0.45, H), del);
      F.sek("rpTas", sh, -0.45, 0.45, kar(TAS, 0.97 + 0.04 * Math.sin(i * 2.7))); F.pano("rpAkinti", sekilN(dortN(-l, l, kapi ? 4.9 : 0.45, H), kapi ? [ters(UP)] : del), 0.012);
      F.kutu("rpDuz", 0, 5.02, 0.03, 2 * l, 0.1, 0.06, GRI);
      // Üst pencere: kabartma sivri söve, yuvarlak camlı koyu dışlık
      sove(S, "rpDuz", F, UP, 0.02, -0.45, KOY); F.pano("rpYuvarlak", sekilN(UP), -0.16); boru(S, "rpDuz", F, kemerY(0, 1.3, 5.26, 2.03, 0.6, 16), 0.012, 0.035, TAS, true, 5); { const d = kemerY(0, 1.62, 5.2, 2.42, 0.58, 16); boru(S, "rpDuz", F, d.slice(1, -1), 0.012, 0.03, KOY, false, 5); }
      for (const s of [-1, 1]) { cerceve(F, s > 0 ? 1.0 : -1.72, s > 0 ? 1.72 : -1.0, 5.22, 7.98, [[0, 0.045, 0.045], [0.05, 0.03, 0.022]], "rpDuz", GRI); if (!kapi) cerceve(F, s > 0 ? 1.12 : -1.72, s > 0 ? 1.72 : -1.12, 0.66, 4.9, [[0, 0.045, 0.045], [0.05, 0.03, 0.022]], "rpDuz", GRI); F.kutu("rpDuz", s * (l - 0.07), 0.55, 0.012, 0.13, H - 0.6, 0.035, TAS); }
      if (kapi) return;
      // Alt pencere: beyaz mermer söve ve alınlık, taş kaş kemer, lokma parmaklık
      sove(S, "rpMermer", F, AL, 0.05, -0.45, MER); F.sek("rpMermer", sekilN([[-0.85, 0.85], [0.85, 0.85], [0.85, 3.72], ...kemerN(0.8, 0.86, 3.74, 18).reverse(), [-0.85, 3.72]], [ters(AL)]), 0, 0.045, MER, 0.5); boru(S, "rpMermer", F, dortN(-0.7, 0.7, 1.0, 3.5), 0.05, 0.024, MER, true, 5); F.kutu("rpMermer", 0, 0.84, 0.07, 1.74, 0.09, 0.14, MER); { const a = kemerN(0.86, 0.93, 3.74, 20), c = kemerN(1.06, 1.24, 3.74, 20); F.sek("rpDuz", sekilN([...a, ...ters(c)].reverse()), 0, 0.03, GRI); boru(S, "rpDuz", F, c, 0.028, 0.02, KOY, false, 4); boru(S, "rpMermer", F, kemerN(0.8, 0.86, 3.74, 20), 0.045, 0.02, MER, false, 4); }
      F.dik("blGolge", -0.65, 0.65, 1.05, 3.45, -0.43); for (const x of [-0.6, 0, 0.6]) F.kutu("blAhsap", x, 1.05, -0.38, 0.07, 2.4, 0.05, renk("#3a231b")); for (const y of [1.05, 1.85, 3.38]) F.kutu("blAhsap", 0, y, -0.38, 1.3, 0.07, 0.05, renk("#3a231b")); izgara(S, F, 0, 1.3, 1.05, 2.4, -0.07, 7, 13, DEMR, "demir", 0.018); if (!cep) for (let a = 1; a < 7; a++) for (let b = 1; b < 13; b++) F.kutu("demir", -0.65 + (a * 1.3) / 7, 1.05 + (b * 2.4) / 13 - 0.025, -0.07, 0.052, 0.05, 0.052, DEMR);
    });
    DV.forEach((p, i) => dalga(p, DV[(i + 1) % 8], H - 0.08, 9, 1.05));
    // Kapının sağındaki yağmur borusu
    { const F = Fy(DV[0], DV[1]), x = -F.l / 2 + 0.06; cubuk(S, "kursun", F.V(x, H + 0.1, 0.14), F.V(x, 0.3, 0.12), 0.055, renk("#7c8184"), 8); for (const y of [1.6, 3.6, 5.9, 7.6]) F.kutu("kursun", x, y, 0.08, 0.16, 0.04, 0.16, KURK); }
  }
  function baslik(c, y0, y1, r, w) { const Y = S.b("rpMermer"), kose = [[1, 1], [-1, 1], [-1, -1], [1, -1]], q = (e, f, h) => [c[0] + u[0] * e + v[0] * f, c[1] + u[1] * e + v[1] * f, h], ym = (y0 + y1) / 2, yt = y1 - 0.07; for (let i = 0; i < 4; i++) { const [e, f] = kose[i], [e2, f2] = kose[(i + 1) % 4], K1 = q(e * w, f * w, yt), K2 = q(e2 * w, f2 * w, yt), al = Math.atan2(f, e), a0 = q(r * Math.cos(al), r * Math.sin(al), y0), a1 = q(r * Math.cos(al + 1.5708), r * Math.sin(al + 1.5708), y0), o0 = q(r * Math.cos(al + 0.7854), r * Math.sin(al + 0.7854), y0), O = q(((e + e2) / 2) * w * 1.02, ((f + f2) / 2) * w * 1.02, yt), m0 = q(((e * 3 + e2) / 4) * w * 0.86, ((f * 3 + f2) / 4) * w * 0.86, ym), m1 = q(((e + e2 * 3) / 4) * w * 0.86, ((f + f2 * 3) / 4) * w * 0.86, ym), t = (A, Q, R, k) => Y.dort(A, Q, R, R, [0, 0, 0.1, 0, 0.05, 0.1, 0.05, 0.1], kar(MER, k)); t(a0, o0, m0, 0.86); t(a0, m0, K1, 1); t(m0, O, K1, 0.92); t(o0, O, m0, 1.02); t(o0, m1, O, 0.88); t(o0, a1, m1, 1); t(a1, K2, m1, 0.86); t(m1, K2, O, 0.96); } S.kutu("rpMermer", c, u, yt, w * 2.06, w * 2.06, y1 - yt, MER); }
  function revak() {
    const { a: A, b: L, h: HK, k: KU, s: SA } = RV; kasa(S, "rpDuz", W, AP - 0.6, A + 1.05, -2.5, 2.5, -0.7, 0.15, GRI); kasa(S, "rpMermer", W, AP - 0.6, A + 0.42, -2.14, 2.14, 0.1, 0.5, MER);
    kasa(S, "rpMermer", W, AP - 0.6, A + 0.3, -0.5, 0.5, 0.45, 0.55, MER); kasa(S, "rpMermer", W, AP - 0.6, AP + 0.7, -0.5, 0.5, 0.5, 0.68, MER); for (const s of [-1, 1]) { kasa(S, "rpMermer", W, AP - 0.5, A + 0.32, ...(s > 0 ? [0.48, 2.04] : [-2.04, -0.48]), 0.45, HK - 0.07, MER); kasa(S, "rpMermer", W, AP - 0.5, A + 0.36, ...(s > 0 ? [0.46, 2.08] : [-2.08, -0.46]), HK - 0.07, HK, MER); }
    for (const [a, b] of [...L.map((b) => [A, b]), [AP + 0.2, L[0]], [AP + 0.2, L[3]]]) { const c = P(a, b), y = Z + HK; S.torna("rpMermer", c, [[0.2, y], [0.2, y + 0.04], [0.175, y + 0.08], [0.17, y + 0.1], [0.145, Z + KU - 0.42], [0.155, Z + KU - 0.36]], cep ? 16 : 24, MER, 1, 0.4); for (const h of [y + 0.09, Z + KU - 0.44]) S.torna("blAltin", c, [[0.175, h], [0.2, h + 0.018], [0.2, h + 0.05], [0.165, h + 0.068]], 22, renk("#e8c070")); baslik(c, Z + KU - 0.36, Z + KU, 0.16, 0.23); }
    // Düz başlık kirişleri, palmet dizisi, dalgalı kurşun kenar, düz mermer tavan
    const kir = [[[A, L[0]], [A, L[3]]], [[AP - 0.05, L[0]], [A, L[0]]], [[AP - 0.05, L[3]], [A, L[3]]]]; for (const [p, q] of kir) { const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], l = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], D2 = [u[0] * d[0] + v[0] * d[1], u[1] * d[0] + v[1] * d[1]]; S.kutu("rpMermer", P(...m), D2, Z + KU, l + 0.4, 0.4, SA - KU - 0.02, kar(MER, 0.94)); }
    S.b("rpMermer").duz(cok([[AP - 0.05, L[0]], [A, L[0]], [A, L[3]], [AP - 0.05, L[3]]]), null, Z + KU + 0.2, kar(MER, 0.9)); const e = 0.2, q0 = [AP - 0.05, L[0] - e], q1 = [A + e, L[0] - e], q2 = [A + e, L[3] + e], q3 = [AP - 0.05, L[3] + e], dz = (p, q, n) => { const p2 = [...p]; p2.k90 = 1; const uz = Object.assign(p2, { k90: 1 }); dalga(uz, q, SA - 0.06, n, 0.72, "rpMermer"); const F = Fy(p, q), k = Math.round(F.l / 0.2), w = F.l / k; for (let i = 0; i < k; i++) { const x = (i + 0.5) * w - F.l / 2; F.sek("rpMermer", sekilN([[x - w * 0.4, KU + 0.24], [x + w * 0.4, KU + 0.24], [x + w * 0.42, KU + 0.34], [x + w * 0.16, KU + 0.4], [x, KU + 0.47], [x - w * 0.16, KU + 0.4], [x - w * 0.42, KU + 0.34]]), 0, 0.022, MER); } F.kutu("rpMermer", 0, KU + 0.17, 0.015, F.l, 0.04, 0.035, MER); };
    const E2 = 0.19, sg = [[[q0[0], q0[1]], [q1[0] + E2, q1[1]], 6], [[q1[0], q1[1] - E2], [q2[0], q2[1] + E2], 12], [[q2[0] + E2, q2[1]], [q3[0], q3[1]], 6]]; for (const [p, q, n] of sg) dz(p, q, n);
    { const y = SA + 0.25, w = 0.16, a1 = A + 0.36 + w, b1 = L[3] + 0.36 + w, T = [[AP - 0.05, -b1], [a1, -b1], [a1, b1], [AP - 0.05, b1]].map((p) => W(...p, y)), M0 = W(AP + 0.02, -1.1, SA + 0.52), M1 = W(AP + 0.02, 1.1, SA + 0.52); const Y = S.b("kursun"); Y.dort(T[1], T[2], M1, M0, [0, 0, 3, 0, 2, 1, 1, 1], KUR); Y.dort(T[0], T[1], M0, M0, [0, 0, 2, 0, 1, 1, 1, 1], kar(KUR, 0.92)); Y.dort(T[2], T[3], M1, M1, [0, 0, 2, 0, 1, 1, 1, 1], kar(KUR, 0.92)); for (let i = 0; i <= 8; i++) { const t = i / 8, f = (p, q) => p.map((x, k) => x + (q[k] - x) * t); cubuk(S, "kursun", f(T[1], T[2]), f(M0, M1), 0.02, KURK, 4); } S.b("rpMermer").duz(cok([[AP - 0.05, -b1 + 0.1], [a1 - 0.1, -b1 + 0.1], [a1 - 0.1, b1 - 0.1], [AP - 0.05, b1 - 0.1]]), null, Z + SA + 0.02, kar(MER, 0.9)); }
    // Mermer kaplı kapı duvarı
    const F = Fy([AP, -2], [AP, 2]), KP = yayY(0, 1.36, 0.66, 2.56, 0.24), KD = yayY(0, 1.94, 0.6, 3.0, 0.22); F.sek("rpMermer", sekilN([[-1.94, HK - 0.05], [-0.97, HK - 0.05], [-0.97, 0.6], [-0.68, 0.6], ...ters(KP).slice(1, -1), [0.68, 0.6], [0.97, 0.6], [0.97, HK - 0.05], [1.94, HK - 0.05], [1.94, KU + 0.2], [-1.94, KU + 0.2]]), 0, 0.06, MER, 0.5); sove(S, "rpMermer", F, KP, 0.06, -0.45, MER, KP.length - 1); S.b("rpMermer").dort(W(AP + 0.1, -0.68, 0.79), W(AP + 0.1, 0.68, 0.79), W(AP - 0.5, 0.68, 0.805), W(AP - 0.5, -0.68, 0.805), UV, MER); F.kutu("rpMermer", 0, 0.6, 0.04, 1.36, 0.19, 0.12, MER);
    { const a = ters(KP).slice(1, -1), b = ters(KD).slice(1, -1), n = 9, at = (Q, t) => { const x = t * (Q.length - 1), i = Math.min(Q.length - 2, Math.floor(x)), f = x - i; return [Q[i][0] + (Q[i + 1][0] - Q[i][0]) * f, Q[i][1] + (Q[i + 1][1] - Q[i][1]) * f]; }; for (let j = 0; j < n; j++) { const L1 = []; for (let i = 0; i <= 4; i++) L1.push(at(a, (j + i / 4) / n)); for (let i = 4; i >= 0; i--) L1.push(at(b, (j + i / 4) / n)); F.sek(j % 2 ? "rpBres" : "rpMermer", sekilN(L1), 0.055, 0.02, j % 2 ? B : MER, 0.7); } for (const s of [-1, 1]) F.kutu("rpMermer", s * 0.83, 0.68, 0.065, 0.26, 2.33, 0.03, MER); boru(S, "rpMermer", F, KD.slice(1, -1), 0.075, 0.018, MER, false, 4); }
    F.kutu("rpMermer", 0, 3.67 - 0.24, 0.05, 1.92, 0.03, 0.06, MER); F.dik("rpAltin", -0.94, 0.94, 3.48, 3.99, 0.075, [0, 0, 1, 0.645]); for (const s of [-1, 1]) { F.dik("rpAltin", s > 0 ? 1.0 : -1.86, s > 0 ? 1.86 : -1.0, 3.56, 3.96, 0.075, s > 0 ? [0.5, 0.67, 1, 1] : [0, 0.67, 0.5, 1]); cerceve(F, s > 0 ? 1.16 : -1.72, s > 0 ? 1.72 : -1.16, 2.1, 3.42, [[0, 0.04, 0.085]], "rpKirmizi", B); cerceve(F, s > 0 ? 1.05 : -1.86, s > 0 ? 1.86 : -1.05, HK + 0.06, 3.52, [[0, 0.035, 0.075]], "rpMermer", MER); }
    // Petrol yeşili maden kapı kanatları dışarı açık durur
    for (const s of [-1, 1]) { const c = P(AP + 0.44, s * 0.655); S.kutu("rpKapi", c, u, Z + 0.7, 0.68, 0.045, 2.3, B); for (const h of [0.8, 1.75, 2.85]) S.kutu("rpKapi", P(AP + 0.44, s * 0.625), u, Z + h, 0.64, 0.02, 0.06, renk("#cfd8d8")); }
  }
  function cati() {
    const y = Z + H + 0.36, R = 4.35, n = 96, KH = 3.35, m = (t) => { const q = ((t % (P2 / 8)) + P2 / 8) % (P2 / 8), s = q > P2 / 16 ? q - P2 / 8 : q; return (AP + 0.3) / Math.cos(s); }; ag(S.b("kursun"), (i, j) => { const t = (i / n) * P2, c = Math.cos(t), s = Math.sin(t), q = j === 0 ? m(t) : j === 1 ? R + 0.12 : R - 0.05; return [...P(c * q, s * q), y + [0, 0.2, 0.24][j]]; }, n, 2, KUR, (i, j) => [i / 8, j / 2]);
    kursunKubbe(S, C, y + 0.2, R, KH, { nk: cep ? 28 : 40, n: cep ? 48 : 72, al: 0, kal: 0.035 }); const t = y + 0.2 + KH; S.torna("kursun", C, [[0.34, t - 0.03], [0.2, t + 0.1], [0.07, t + 0.2]], 16, KUR);
    // Alem: boğumlu gövde, açık çelenk
    const c = renk("#8f8a72"); S.torna("blAltin", C, [[0.05, t + 0.18], [0.06, t + 0.34], [0.14, t + 0.42], [0.15, t + 0.5], [0.05, t + 0.6], [0.045, t + 0.7], [0.1, t + 0.77], [0.04, t + 0.86], [0.03, t + 0.95]], 14, c); let p = null; for (let i = 0; i <= 22; i++) { const e = -Math.PI / 2 + 0.25 + (i / 22) * (P2 - 0.5), q = [C[0] + v[0] * 0.2 * Math.cos(e), C[1] + v[1] * 0.2 * Math.cos(e), t + 1.16 + 0.22 * Math.sin(e)]; if (p) cubuk(S, "blAltin", p, q, 0.022, c, 5); p = q; } S.torna("blAltin", C, [[0.02, t + 0.93], [0.035, t + 1.05], [0.01, t + 1.22]], 8, c);
  }
  return o;
}
