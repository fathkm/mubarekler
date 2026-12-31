// SULTAN II. BAYEZİD TÜRBESİ (Beyazıt Camii haziresi, Fatih/İstanbul; oğlu Yavuz Sultan Selim yaptırdı)
// Dayanak: harita sınırı (OpenStreetMap), Commons'taki serbest lisanslı fotoğraflar, KÜRE Ansiklopedi (kenar 5,35 m; giriş holü geç dönem eki). Yükseklikler fotoğraf oranından kestirildi.
// Yerel eksen: P(a,b) a kapının baktığı yön (kuzeybatı, camiye doğru), b dışarıdan bakana göre sağ. h avlu döşemesinden metre.
import { ccw, temel, feneri } from "./yapi.js";
import { yum, kemerN } from "./bursa-ortak.js";
import { kemerTas } from "./iii-murad.js";
import { byMalzeme, BY } from "./ii-bayezid-doku.js";
import { byIc, byCanli } from "./ii-bayezid-ic.js";
import { byCevre, YER } from "./ii-bayezid-cevre.js";
import { SL, RS, selMalzeme, selIc, selCanli, resMalzeme, resIc, resCanli } from "./bayezid-komsu-ic.js";
import { UV, KUR, KURK, kar, ters, kemerY, yayY, cokgen, cerceve, boru, izgara, petekli, sove, kursunKubbe, kasa, cubuk, yuz, sekilN, cepheYap, ag, ofset, renk, B } from "./barok-ortak.js";
import { budanmis } from "./bulut-a-cevre.js";

const KO = 0.55, AP = 6.46, AE = 9.25, BE = 3.51, HE = 4.58, H = 9.25, TAS = renk("#dcdcc6"), GRI = renk("#c3c3ad"), KOY = renk("#afae98"), HOL = renk("#bcb5a2"), BORDO = renk("#3a1a16");
const W0 = Math.atan2(0.773, -0.634), K8 = Math.cos(Math.PI / 8), { IA } = BY;
const uzak = (a, b) => { let m = -1e9; for (let k = 0; k < 8; k++) { const t = (k * Math.PI) / 4; m = Math.max(m, a * Math.cos(t) + b * Math.sin(t)); } return m; };

export function iiBayezid(S, odak) {
  const kay = S.t?.kay || [-14.4, -4.5], C = [-17.3 - kay[0], -6.9 - kay[1]], u = [Math.cos(W0), Math.sin(W0)], v = [-u[1], u[0]], P = (a, b) => [C[0] + u[0] * a + v[0] * b, C[1] + u[1] * a + v[1] * b], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * u[0] + Y * u[1], X * v[0] + Y * v[1]]; };
  const Z = S.ham(...C) + 0.1, G = Z + KO, DV = cokgen(8, AP), D = DV.map((q) => P(...q)), cok = (L) => ccw(L.map((q) => P(...q))), Kn = (L) => L.map(([x, y]) => [x - kay[0], y - kay[1]]); let cep = !!S.cep, kat = Z;
  const serbest = (x, y) => { const [a, b] = ab(x, y), Bb = Math.abs(b), q = uzak(a, b); kat = Z;
    if (a > IA - 0.35 && a < AE + 1.7 && Bb < (a > 6.75 && a < AE - 0.35 ? 3.05 : a > AE - 0.4 ? 0.4 : 0.42)) { kat = a > AE + 0.1 ? Z + Math.max(0, KO - (a - AE - 0.1) * 0.5) : G; return true; }
    if (a > 5 && a < AE + 0.45 && Bb < BE + 0.35) return false; if (q > AP + 0.75) return undefined; if (q > IA - 0.35) return false; kat = G; return !(Math.abs(a + 0.1) < 2.1 && Bb < 3.1); };
  const o = {
    C, merkez: C, yari: 9.6, on: u, P, T: P, ab, uzak, G, Z, u, v, kay, Kn, get cep() { return !!S.cep; }, serbest, get icKat() { return kat; }, icMerkez: C, tepe: 18, vakit: "ogle", insanOto: 0, eskiMezar: true, yer: YER(Z, C, kay), duz: [80, 120],
    sil: (b) => { const x = b.m[0] + kay[0], y = b.m[1] + kay[1], q = (X, Y, r) => Math.hypot(x - X, y - Y) < r; return /Bayez[ıi]d|Beyaz[ıi]t Cami|Selçuk|Reşi[dt]/.test(b.ad || "") || q(-17.3, -6.9, 8) || q(0.1, -0.75, 5) || q(-37.9, -25.8, 5) || q(-39.6, -8, 5) || q(-51, -6.5, 5) || q(-44.5, 48.5, 32) || q(-74.4, 23.6, 6) || q(-13.5, 77.3, 6); },
    dolu: [D, cok([[5, -BE], [AE + 0.3, -BE], [AE + 0.3, BE], [5, BE]])], alan: [], agac: [],
    yayDar: [-3, 6], bakis: { u: [u[0] * 0.62 - v[0] * 0.785, u[1] * 0.62 - v[1] * 0.785], e: 0.1, d: 27 }, yuru: [...P(13.5, 9), ...P(AE + 1.4, 0)], engeller: [], ne: null, icMalzeme: () => byMalzeme(S.cep, o.ne?.malz), icCanli: (K, sahne) => (o.ne ? o.ne.canli(o, S, K, sahne, byMalzeme(S.cep, o.ne.malz)) : byCanli(o, S, K, sahne))
  };
  const W = (a, b, h) => [...P(a, b), Z + h], I = (a, b, h) => [...P(a, b), G + h], Fy = (p, q, g = Z) => yuz(S, P(...p), P(...q), g); byCevre.hazirla(S, o, cok);
  o.ziyaret = () => [
    { yol: [W(16, 24, 7.5), W(13.2, 17, 3.6), W(12.6, 13, 2.4)], bak: W(2, 0, 6), ad: "Sultan II. Bayezid Türbesi", yazi: "Sultan II. Bayezid 1512'de vefat etti. Sekizgen türbesini oğlu Yavuz Sultan Selim, Beyazıt Camii'nin kıble tarafındaki hazireye yaptırdı. Taş yüzlerde ince yeşil mermer şeritler dolaşır." },
    { yol: [W(13.6, 6, 1.75), W(14.6, 0.6, 1.75)], bak: W(AE, 0, 2.9), ad: "Giriş holü", yazi: "Kapının önündeki camlı hol sonradan eklendi. Dalgalı ahşap saçağın altında köşelerden açılan yaldızlı ışınlar vardır." },
    { yol: [W(14.8, -5, 1.75), W(12.6, -12.5, 1.75)], bak: W(-5, -17.3, 4), ad: "Selçuk Hatun Türbesi", yazi: "Yandaki küçük sekizgen türbe, Sultan II. Bayezid'in kızı Selçuk Hatun'undur. Aynı taş işçiliğinin sadesidir; kapısının önünde ahşap bir sundurma bulunur." },
    { yol: [W(13.2, -3, 1.75), W(11.4, 0, 1.75), I(8.2, 0, 1.6), I(5.8, 0, 1.6), I(3.6, 0.5, 1.65), I(3.1, -2.6, 1.68), I(0.35, -3.85, 1.75)], bak: I(-0.1, 0.9, 1.5), ad: "Huzura giriş", yazi: "Türbede tek sanduka vardır. Sultan II. Bayezid'in sandukası sırma işli eski bir örtüyle örtülüdür; çevresini ahşap parmaklık ve cam korkuluk kuşatır." },
    { yol: [I(3.3, 2.6, 1.7), I(0.4, 4.0, 1.7), I(-3.0, 2.6, 1.75), I(-3.7, 0.4, 1.8)], bak: I(5.0, -0.1, 3.4), ad: "Kapı üstündeki yazılar", yazi: "Kapının üstündeki siyah ovalde Bâkî, Vâris, Reşîd ve Sabûr isimleri okunur. Alt duvardaki koyu panoda yâ Hannân, yâ Mennân yazılıdır." },
    { yol: [I(-3.6, -1.2, 1.75), I(-2.9, -2.9, 1.7)], bak: I(3.0, 1.2, 5.4), ad: "Kalem işi duvarlar", yazi: "Köşelerdeki çift sütunlar ve çelenkler gri tonlarla boyanmıştır. Köşe madalyonlarında Allah, Hz. Muhammed, dört halife, Hz. Hasan ve Hz. Hüseyin'in adları vardır." },
    { yol: [I(-0.8, -3.9, 1.65), I(1.2, -3.8, 1.6)], bak: I(-0.3, 0.6, 11), ad: "Kubbe", yazi: "Kubbenin eteğini siyah ovaller içinde Esmâ-i hüsnâ dolaşır. Ortadaki göbekten sekiz çiçekli kol iner. Aşağıda billur bir avize asılıdır." }
  ];
  o.insan = () => [[...P(12.6, 2.6), Z, P(4, 0), "dua", "amca", 1], [...P(13.4, 3.7), Z, P(4, 0), "bagli", "hanim"], [...P(-3.4, 1.9), G, P(0, 0), "dua", "amca"]];
  o.yap = () => { cep = !!S.cep; if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => Math.hypot(x - C[0], y - C[1]) > 24); govde(); cati(); hol(); byCevre(S, o); (o.ne ? o.ne.ic : byIc)(S, o);
    // Türbenin solunda dalları budanmış ağaç, arkada kışın yaprağını döken ağaçlar
    for (const [a, b, H, q] of [[-7.4, -13.4 + 2.2, 7.5, 0.2], [-11.5, 5.5, 12, 0.24], [-9.5, 12.5, 12.5, 0.26], [-13, -1.5, 11, 0.22]]) budanmis(S, W, [a, b, 0], { H, q, k: H > 9 ? 4 : 3, ince: 0.56, r: S.r.bind(S), c: renk("#6e6459") }); for (const q of [[16.4, 10.5], [15.8, -12]]) feneri(S, P(...q)); };

  function govde() {
    temel(S, "blTas", ofset(D, 0.62), Z + 0.02, GRI); for (const [d, y, h] of [[0.62, 0, 0.24], [0.42, 0.24, 0.2], [0.3, 0.44, 0.1], [0.36, 0.54, 0.08], [0.24, 0.62, 0.1], [0.12, 0.72, 0.1]]) S.silme("blTas", D, Z + y, h, d, GRI);
    DV.forEach((p, i) => {
      const q = DV[(i + 1) % 8], F = Fy(p, q), l = F.l, kapi = !i, L = [{ x: l / 2, w: 0.92, y: 5.31, h: 1.81, t: "sivri" }, kapi ? { x: l / 2, w: 1.36, y: KO, h: 2.35, t: "duz" } : { x: l / 2, w: 1.04, y: 0.99, h: 1.86, t: "duz" }].map((z) => ({ ...z, c: null, iz: "yok" }));
      cepheYap(S, "blTas", P(...p), P(...q), Z, H, L, { r: kar(TAS, 0.96 + 0.05 * Math.sin(i * 5.1)), kalin: 0.5, cam: false });
      // Köşe silmeleri: yan yana iki dikine kaval
      for (const s of [-1, 1]) for (const [d, r, z] of [[0.1, 0.06, 0.02], [0.27, 0.045, 0.01]]) cubuk(S, "blTas", F.V(s * (l / 2 - d), 0.8, z), F.V(s * (l / 2 - d), H - 0.05, z), r, GRI, 8);
      // Yüzü çeviren kademeli çerçeveler, aralarında iki yeşil şerit
      const X = l / 2 - 0.42; if (!kapi) { cerceve(F, -X, X, 0.9, 8.9, [[0, 0.09, 0.08], [0.09, 0.05, 0.05]], "blTas", GRI); cerceve(F, -X, X, 0.9, 8.9, [[0.15, 0.075, 0.015]], "byYesil"); cerceve(F, -X, X, 0.9, 8.9, [[0.24, 0.07, 0.06]], "blTas", GRI); } else { for (const y of [8.81, 8.75]) F.kutu("blTas", 0, y, 0.03, 2 * X, 0.06, 0.08, GRI); }
      const Y1 = 4.75, X2 = 1.3; cerceve(F, -X2, X2, Y1, 8.3, [[0, 0.08, 0.075], [0.08, 0.05, 0.045]], "blTas", GRI); cerceve(F, -X2, X2, Y1, 8.3, [[0.14, 0.06, 0.012]], "byYesil", kar(B, 0.85)); cerceve(F, -X2, X2, Y1, 8.3, [[0.2, 0.05, 0.05]], "blTas", GRI);
      // Üst pencere, pembemsi pano ve basamaklı çıkma
      const U = kemerY(0, 0.92, 5.31, 1.81); petekli(F, U); boru(S, "blTas", F, U, 0.02, 0.04, GRI, true, 6); F.yuzey("byPembe", sekilN([[-0.78, 6.62], [0.78, 6.62], [0.78, 7.5], [-0.78, 7.5]], [ters(kemerY(0, 1.08, 6.62, 0.62, 0.55))]), 0.008, 0.8); boru(S, "blTas", F, kemerY(0, 1.08, 6.62, 0.62, 0.55).slice(1, -1), 0.012, 0.03, KOY, false, 5); for (const [y, x, z] of [[7.5, 0.82, 0.07], [7.6, 0.9, 0.12], [7.7, 0.98, 0.17], [7.8, 1.06, 0.1]]) F.kutu("blTas", 0, y, z / 2, 2 * x, 0.1, z, GRI);
      if (kapi) return;
      // Alt pencere: mermer söve, lokma parmaklık; üstünde yeşil zeminde çift sıra taşlı sivri kemer
      cerceve(F, -0.72, 0.72, 0.79, 3.05, [[0, 0.05, 0.045]], "blTas", GRI); cerceve(F, -0.72, 0.72, 0.79, 3.05, [[0.05, 0.15, 0.03]], "blMermer", KOY); F.dik("blGolge", -0.52, 0.52, 0.99, 2.85, -0.42); for (const x of [-0.48, 0, 0.48]) F.kutu("blAhsap", x, 0.99, -0.36, 0.07, 1.86, 0.06, BORDO); for (const y of [0.99, 2.2, 2.78]) F.kutu("blAhsap", 0, y, -0.36, 1.04, 0.07, 0.06, BORDO); izgara(S, F, 0, 1.04, 0.99, 1.86, -0.1, 6, 10, renk("#3a2422"));
      F.dik("byYesil", -0.98, 0.98, 3.07, 4.3, 0.006, [0, 0, 1.6, 0.9]); F.yuzey("byPembe", sekilN([[-0.72, 3.08], [0.72, 3.08], ...ters(kemerN(0.72, 0.9, 3.1, 20))]), 0.014, 0.9); kemerTas(F, () => "blTas", 0, 0.7, 0.84, 3.1, 0.018, 0.2, 21, (k) => (k % 2 ? TAS : renk("#c9c0ac")), 0.02); boru(S, "blTas", F, kemerN(0.92, 1.08, 3.1, 20), 0.03, 0.03, GRI); cerceve(F, -1.0, 1.0, 3.05, 4.32, [[0, 0.045, 0.04]], "blTas", GRI);
    });
    for (const [y, h, d] of [[H - 0.12, 0.12, 0.08], [H, 0.12, 0.16], [H + 0.12, 0.1, 0.24], [H + 0.22, 0.12, 0.32], [H + 0.34, 0.14, 0.42]]) S.silme("blTas", D, Z + y, h, d, kar(GRI, 0.96)); S.silme("kursun", D, Z + H + 0.48, 0.06, 0.46, KURK);
  }
  const halka = (R, n = 40) => Array.from({ length: n }, (_, i) => [C[0] + R * Math.cos((i * 6.28319) / n), C[1] + R * Math.sin((i * 6.28319) / n)]);
  function cati() {
    const y = H + 0.52, D2 = cokgen(8, 5.8).map((q) => P(...q)); S.b("kursun").duz(ofset(D, 0.44), [halka(5.3)], Z + y + 0.02, KUR);
    S.duvar("blTas", D2, Z + y - 0.1, Z + y + 1.16, { genis: 4, aralik: 1, kat: 1, katYuk: 4, duzAd: "blTas", r: TAS }); S.silme("blTas", D2, Z + y, 0.14, 0.12, GRI); S.silme("byYesil", D2, Z + y + 0.5, 0.09, 0.015); for (const [e, h, d] of [[1.02, 0.1, 0.08], [1.12, 0.1, 0.18], [1.22, 0.12, 0.28]]) S.silme("blTas", D2, Z + y + e, h, d, GRI); S.silme("kursun", D2, Z + y + 1.34, 0.05, 0.31, KURK);
    const y2 = Z + y + 1.39; D2.forEach((p, i) => { const q = ofset(D2, 0.3), a = q[i], b = q[(i + 1) % 8], n = 6; for (let j = 0; j < n; j++) { const f = (t) => { const e = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], w = Math.atan2(e[1] - C[1], e[0] - C[0]); return [[...e, y2], [C[0] + 5.45 * Math.cos(w), C[1] + 5.45 * Math.sin(w), y2 + 0.22]]; }, [e0, r0] = f(j / n), [e1, r1] = f((j + 1) / n); S.b("kursun").dort(e0, e1, r1, r0, [0, 0, 0.3, 0, 0.3, 0.3, 0, 0.3], KUR); } });
    kursunKubbe(S, C, y2 + 0.18, 4.72, 3.95, { nk: cep ? 28 : 40, n: 56, al: 1.15, r: renk("#c2c4c0") });
  }

  /* ---- Camlı giriş holü ve dalgalı saçağı ---- */
  function hol() {
    const V2 = (x, y, h) => W(x, y, h); kasa(S, "blMermer", V2, 5.6, AE + 0.12, -BE - 0.12, BE + 0.12, -0.6, KO, GRI); kasa(S, "blMermer", V2, AE + 0.1, AE + 0.62, -1.3, 1.3, -0.6, 0.36, GRI); kasa(S, "blMermer", V2, AE + 0.6, AE + 1.1, -1.6, 1.6, -0.6, 0.18, GRI);
    // Dilimli kemer: iki yanı içbükey, ortası yükselen barok açıklık
    const dil = (x, w, y0, y1) => { const L = [[x + w / 2, y0], [x + w / 2, y1 - 0.42]]; for (const [a, b] of [[0.47, -0.3], [0.42, -0.2], [0.36, -0.16], [0.31, -0.15], [0.27, -0.09], [0.18, -0.03], [0, 0]]) L.push([x + w * a, y1 + b]); for (const [a, b] of [[0.18, -0.03], [0.27, -0.09], [0.31, -0.15], [0.36, -0.16], [0.42, -0.2], [0.47, -0.3], [0.5, -0.42]]) L.push([x - w * a, y1 + b]); L.push([x - w / 2, y0]); return L; };
    const yan = (F, l, G2) => { F.sek("blMermer", sekilN([[-l, KO], [l, KO], [l, HE], [-l, HE]], G2.map(([x, w, y0]) => ters(dil(x, w, y0 + 0.001, 4.1)))), -0.16, 0.16, HOL); for (const [x, w, y0, kapi] of G2) { const L = dil(x, w, y0, 4.1); boru(S, "blMermer", F, L, 0.0, 0.03, B, true, 5); F.yuzey("byCamek", sekilN(L), -0.08, 1); F.yuzey("blMermer", sekilN([[x - w / 2 - 0.09, y0], [x + w / 2 + 0.09, y0], [x + w / 2 + 0.09, 4.3], [x - w / 2 - 0.09, 4.3]], [ters(dil(x, w + 0.05, y0 + 0.001, 4.13))]), 0.006, 0.9, KOY); if (kapi) { for (const e of [-1, 1]) { F.kutu("blAhsap", x + e * (w / 2 - 0.02), y0, -0.08, 0.05, 2.2, 0.06, renk("#8a8f92")); cubuk(S, "blAhsap", F.V(x + e * 0.07, KO + 0.75, -0.02), F.V(x + e * 0.07, KO + 1.45, -0.02), 0.016, renk("#c9ced2"), 8); } F.kutu("blAhsap", x, KO + 2.15, -0.08, w, 0.05, 0.06, renk("#8a8f92")); F.kutu("blAhsap", x, KO, -0.08, 0.02, 2.15, 0.03, renk("#8a8f92")); } }
      F.kutu("blMermer", 0, HE - 0.16, 0.04, 2 * l + 0.1, 0.16, 0.12, HOL); F.kutu("blTas", 0, KO - 0.02, 0.03, 2 * l + 0.1, 0.09, 0.1, GRI); return F; };
    const on = yan(Fy([AE, -BE], [AE, BE]), BE, [[-2.3, 1.9, 1.16], [0, 1.7, KO, 1], [2.3, 1.9, 1.16]]); for (const x of [-2.3, 2.3]) cerceve(on, x - 0.95, x + 0.95, 0.68, 1.04, [[0, 0.05, 0.035]], "blMermer", GRI); const ly = (AE - 5.6) / 2; for (const [p, q] of [[[AE, BE], [5.6, BE]], [[5.6, -BE], [AE, -BE]]]) { const F = yan(Fy(p, q), ly, [[p[1] > 0 ? -0.44 : 0.44, 2.2, 1.16]]); cerceve(F, (p[1] > 0 ? -0.44 : 0.44) - 1.1, (p[1] > 0 ? -0.44 : 0.44) + 1.1, 0.68, 1.04, [[0, 0.05, 0.035]], "blMermer", GRI); }
    for (const a of [AE - 0.06]) for (const b of [-BE + 0.06, -1.15, 1.15, BE - 0.06]) { const c = P(a + 0.07, b); S.torna("blMermer", c, [[0.11, Z + KO], [0.11, Z + 0.75], [0.085, Z + 0.82], [0.08, Z + 4.0], [0.12, Z + 4.1], [0.13, Z + 4.3]], 14, GRI); }
    // Saçak yolu: arka soldan öne, köşeler yuvarlak lob
    const AS = 4.0, N = cep ? 60 : 90, ov = 1.68, B1 = BE + ov, A1 = AE + ov, r = 1.3, boy = [A1 - r - AS, (Math.PI / 2) * r, 2 * (B1 - r), (Math.PI / 2) * r, A1 - r - AS], top = boy.reduce((x, y) => x + y), nok = (t) => { let s = t * top, i = 0; while (i < 4 && s > boy[i]) s -= boy[i++]; if (i === 0) return [AS + s, -B1]; if (i === 1) { const e = s / r; return [A1 - r + r * Math.sin(e), -B1 + r - r * Math.cos(e)]; } if (i === 2) return [A1, -B1 + r + s]; if (i === 3) { const e = s / r; return [A1 - r + r * Math.cos(e), B1 - r + r * Math.sin(e)]; } return [A1 - r - s, B1]; };
    // Kenar yüksekliği: köşelerde inip yanların ortasında kabaran dalga
    const dal = (a, b) => HE + 0.2 + 0.42 * Math.max(0, 1 - Math.hypot(Math.max(0, A1 - a) / 1.0, b / 3.3) ** 2) ** 0.8 * (a > A1 - 1 ? 1 : 0) + (Math.abs(b) > B1 - 0.4 ? 0.36 * Math.max(0, 1 - ((a - 7.3) / 2.2) ** 2) : 0) + 0.1 * Math.max(0, 1 - Math.hypot(a - A1 + 0.35, Math.abs(b) - B1 + 0.35) / 1.1);
    const ic = ([a, b]) => [Math.min(a, AE + 0.02), Math.max(-BE - 0.02, Math.min(BE + 0.02, b))], uv = (a, b) => [0.5 + b / 10.5, (a - 3.9) / 7.1], alt = (i, j) => { const q = nok(i / N), p = ic(q), t = 0.04 + j * 0.192, a = p[0] + (q[0] - p[0]) * t, b = p[1] + (q[1] - p[1]) * t; return [a, b, HE - 0.02 + (dal(...q) - HE) * t ** 1.4]; };
    ag(S.b("byGunes"), (i, j) => W(...alt(i, j)), N, 5, B, (i, j) => uv(...alt(i, j))); S.b("byGunes").dort(W(6.4, -BE, HE - 0.02), W(AE, -BE, HE - 0.02), W(AE, BE, HE - 0.02), W(6.4, BE, HE - 0.02), [...uv(6.4, -BE), ...uv(AE, -BE), ...uv(AE, BE), ...uv(6.4, BE)], kar(B, 0.8));
    for (let i = 0; i < N; i++) { const p = nok(i / N), q = nok((i + 1) / N), h0 = dal(...p), h1 = dal(...q); for (const [ad, y, rr, c] of [["blAltin", 0.0, 0.035, B], ["kursun", 0.13, 0.075, KURK], ["kursun", 0.22, 0.06, KURK]]) cubuk(S, ad, W(...p, h0 + y), W(...q, h1 + y), rr, c, 6); S.b("blAhsap").dort(W(...p, h0), W(...q, h1), W(...q, h1 + 0.14), W(...p, h0 + 0.14), UV, renk("#d8b45c")); for (const e of [0.25, 0.75]) { const c = [p[0] + (q[0] - p[0]) * e, p[1] + (q[1] - p[1]) * e]; S.kutu("blAltin", P(...c), u, Z + h0 + (h1 - h0) * e - 0.07, 0.05, 0.05, 0.07); } }
    ag(S.b("kursun"), (i, j) => { const q = nok(i / N), t = j / 6, a = q[0] + (6.5 - q[0]) * t, b = q[1] * (1 - t * 0.45), h = dal(...q) + 0.24; return W(a, b, h + (5.95 - h) * Math.sin(t * 1.5708) ** 0.9); }, N, 6, KUR, (i, j) => [(i / N) * 7, j / 4]); for (let i = 4; i < N; i += 6) { const f = (j) => { const q = nok(i / N), t = j / 6, h = dal(...q) + 0.24; return W(q[0] + (6.5 - q[0]) * t, q[1] * (1 - t * 0.45), h + 0.01 + (5.95 - h) * Math.sin(t * 1.5708) ** 0.9); }; for (let j = 0; j < 6; j++) cubuk(S, "kursun", f(j), f(j + 1), 0.022, KUR, 3); }
    // Türbe kapısı: kemerli mermer söve, açık oymalı kanatlar
    { const F = Fy([AP, -2.4], [AP, 2.4]), A = yayY(0, 1.36, KO + 0.001, 2.35, 0.42); F.sek("blMermer", sekilN([[-1.15, KO], [1.15, KO], [1.15, KO + 2.95], [-1.15, KO + 2.95]], [ters(A)]), -0.1, 0.16); cerceve(F, -1.15, 1.15, KO - 0.3, KO + 2.95, [[0, 0.07, 0.22], [0.07, 0.12, 0.17]], "byYesil"); boru(S, "blMermer", F, A, 0.06, 0.035, B); F.yuzey("byPembe", sekilN([[-0.95, KO + 2.4], [0.95, KO + 2.4], [0.95, KO + 2.75], [-0.95, KO + 2.75]]), 0.066, 0.8);
      if (o.ne) F.dik("blGolge", -0.68, 0.68, KO, KO + 2.35, -0.02); for (const s of [-1, 1]) { if (!o.ne) S.b("icByKanat").dort(I(5.75, s * 0.66, 0.02), I(5.15, s * 0.62, 0.02), I(5.15, s * 0.62, 2.0), I(5.75, s * 0.66, 2.0), UV); for (const x of [1.9]) { F.dik("byYesil", s * x - 0.45, s * x + 0.45, 1.0, 3.6, 0.01, [0, 0, 0.7, 2]); cerceve(F, s * x - 0.52, s * x + 0.52, 0.93, 3.67, [[0, 0.07, 0.05]], "blMermer", GRI); } } }
    kasa(S, "blMermer", (x, y, h) => I(x, y, h), 5.6, AE - 0.1, -BE + 0.1, BE - 0.1, 0, 0.006);
    // Tanıtma levhası: iki direk arasında (tuğra ve okunmayan satırlar bezeme)
    { const F = yuz(S, P(10.7, 3.0), P(10.2, 4.1), Z); for (const x of [-0.6, 0.6]) F.kutu("demir", x, -0.2, 0, 0.05, 2.0, 0.05, renk("#6d6a5e")); F.kutu("blDuz", 0, 0.65, 0, 1.15, 1.1, 0.04, renk("#cfc7ae")); F.kutu("blAhsap", 0, 0.6, 0, 1.25, 0.05, 0.06, renk("#6d6a5e")); F.kutu("blAhsap", 0, 1.75, 0, 1.25, 0.05, 0.06, renk("#6d6a5e")); for (const x of [-0.27, 0.27]) for (let i = 0; i < 12; i++) F.kutu("blDuz", x, 0.78 + i * 0.055, 0.02, 0.4, 0.012, 0.004, renk("#5b5546")); S.levha("SULTAN II. BAYEZİD TÜRBESİ", F.at(0, 0.028), F.n, Z + 1.5, 0.9, 0.09, "#cfc7ae", "#3a3224"); }
  }
  if (odak) Object.defineProperties(o, Object.getOwnPropertyDescriptors(odak(P, W, o)));
  return o;
}

// Aynı hazirenin öteki iki türbesi: aynı model, kendi merkezinden; ziyaret kendi içlerinde biter. O zaman II. Bayezid'in içi kurulmaz.
const kendi = (o, kat, ic) => ({ get icKat() { return this._k ?? o.Z; }, _k: undefined, serbest(x, y) { const r = ic(x, y); this._k = r === true ? kat : o.Z; return r; } });
export const BY_ODAK = {
  "selcuk-hatun": (P, W, o) => { const G = o.Z + SL.kat, N = (a, b, h) => [...P(-6.3 + a, -17.3 + b), G + h], dis = kendi(o, G, (x, y) => { const [a0, b0] = o.ab(x, y), a = a0 + 6.3, b = b0 + 17.3, q = o.uzak(a, b); if (Math.abs(b) < 0.42 && a > 3.1 && a < 6.7) return true; if (a > 4 && a < 6.6 && Math.abs(b) < 2.5) return false; if (q > 5.1) return undefined; if (q > SL.A - 0.32) return false; return !(Math.abs(a - 0.2) < 1.15 && Math.abs(b - 0.42) < 2.1); });
    return { ne: { malz: selMalzeme, ic: selIc, canli: selCanli }, merkez: P(-6.3, -17.3), icMerkez: P(-6.3, -17.3), yari: 5.6, tepe: 12.6, yayDar: [-6, 8], bakis: { u: [P(0.967, 0.254)[0] - P(0, 0)[0], P(0.967, 0.254)[1] - P(0, 0)[1]], e: 0.12, d: 21 }, yuru: [...P(11, -14), ...P(1.4, -17.3)], get icKat() { return dis.icKat; }, serbest: (x, y) => dis.serbest(x, y),
    insan: () => [[...P(4.4, -13.2), o.Z, P(-6.3, -17.3), "dua", "amca"], [...P(5.2, -13.9), o.Z, P(-6.3, -17.3), "bagli", "hanim"]], ziyaret: () => [
    { yol: [W(14, -6, 5), W(13, -10, 2.6), W(11.6, -12.6, 1.8)], bak: W(-5, -17.3, 4.4), ad: "Selçuk Hatun Türbesi", yazi: "Selçuk Hatun, Sultan II. Bayezid'in kızıdır; 1508'de vefat etti. Sekiz kenarlı kesme taş türbesi, babasının türbesinin yanında onun küçük bir benzeri gibidir." },
    { yol: [W(9.6, -20, 1.75), W(8.4, -26.6, 1.8)], bak: W(-3.4, -11.5, 5), ad: "Baba ile kızın türbeleri", yazi: "Arkadaki büyük türbe Sultan II. Bayezid'indir. Selçuk Hatun'un türbesini kardeşi Yavuz Sultan Selim'in yaptırdığı yazılır." },
    { yol: [W(6.4, -20.4, 1.7), W(4.6, -17.6, 1.7), W(3.2, -17.3, 1.7)], bak: W(-1.9, -17.3, 1.9), ad: "Kapı önü", yazi: "Kapının önünde kurşun örtülü ahşap bir sundurma ve iki taş seki vardır." },
    { yol: [W(1.6, -17.3, 1.7), N(5.2, 0, 1.6), N(3.0, -0.3, 1.6), N(2.5, -1.6, 1.62), N(1.0, -2.75, 1.62)], bak: N(0.25, 0.6, 1.35), ad: "Selçuk Hatun'un sandukası", yazi: "Lâcivert kadife örtü sırma dallarla işlidir. Yanındaki yazı: \"Lâ ilâhe illallâhu'l-Melikü'l-Hakku'l-Mübîn.\" Çevresini baklava örgülü, kakmalı bir ceviz parmaklık kuşatır." },
    { yol: [N(1.9, -2.4, 1.65), N(2.85, -0.6, 1.65), N(2.9, 0.4, 1.65)], bak: N(-2.2, -0.2, 4.2), ad: "Kalem işleri", yazi: "Duvarların üst bölümü boyayla çizilmiş ayaklar, perdeler ve vazolarla süslüdür. Alt bölümde mermer taklidi gri ve şeftali rengi panolar sıralanır." }
  ] }; },
  "mustafa-resid-pasa": (P, W, o) => { const m = P(-1.5, 27.9), M = o.resM, G = o.Z + RS.kat, K = (x, y, h) => [m[0] + x, m[1] + y, W(0, 0, h)[2]], N = (x, y, h) => [M[0] + x, M[1] + y, G + h], dis = kendi(o, G, (x, y) => { const a = x - M[0], b = y - M[1]; if (Math.abs(b) < 0.45 && a > 2.3 && a < 4.7) return true; if (Math.abs(a) < 4.6 && a > -3.4 && Math.abs(b) < 3.1) { if (a > 3.3) return Math.abs(b) < 1.3 ? false : undefined; return a > -0.45 && a < 2.55 && Math.abs(b) < 2.3; } return undefined; });
    return { ne: { malz: resMalzeme, ic: resIc, canli: resCanli }, merkez: m, icMerkez: M, yari: 4.8, tepe: 10.2, yayDar: [-3, 6], bakis: { u: [0.62, -0.785], e: 0.15, d: 19 }, yuru: [m[0] + 5.2, m[1] + 9, m[0] + 5.2, m[1]], get icKat() { return dis.icKat; }, serbest: (x, y) => dis.serbest(x, y),
    insan: () => [[M[0] + 1.5, M[1] - 1.7, G, [M[0] - 2, M[1]], "dua", "amca"]], ziyaret: () => [
    { yol: [K(12, -17, 5), K(8.5, -14, 2.6), K(6, -11.5, 1.6)], bak: K(0, -1.5, 3.6), ad: "Mustafa Reşid Paşa Türbesi", yazi: "Tanzimat Fermanı'nı okuyan sadrazam Mustafa Reşid Paşa 1858'de vefat etti. Kare planlı türbesi, Beyazıt Camii haziresinin caddeye bakan köşesindedir." },
    { yol: [K(3, -10, 1.4), K(-1.5, -9, 1.4)], bak: K(-0.2, -2.9, 3.2), ad: "Cadde cephesi", yazi: "Caddeye bakan mermer yüzünde üç geniş kemerli açıklık vardır. Açıklıkları süslü döküm şebekeler kapatır; saçağın üstünü oyma bir tepelik dolanır." },
    { yol: [K(4.6, -8.6, 2.6), K(7.0, -5, 3.3), K(7.6, -1.6, 2.5), K(7.5, 0.1, 1.8)], bak: K(3.2, 0, 1.95), ad: "Kapı önü", yazi: "Türbenin kapısı hazirenin içindedir. Üstündeki yaldızlı yazı: \"Efdalü'z-zikri lâ ilâhe illallah ve efdalü'd-duâi elhamdülillâh.\" Anlamı: Zikrin en üstünü \\\"Allah'tan başka ilâh yoktur\\\" sözü, duanın en üstünü \\\"Hamd Allah'a aittir\\\" sözüdür." },
    { yol: [K(4.8, 0, 1.75), N(3.0, 0, 1.6), N(1.5, 0, 1.68), N(0.75, 0.15, 1.8)], bak: N(-1.7, 0.3, 1.2), ad: "Sandukalar", yazi: "İçeride yan yana dört sanduka vardır; başlarında yeşil saten örtü ve kırmızı fes bulunur. Dokuma örtülerde \"Sübhânallâhi ve bihamdihî, sübhânallâhi'l-azîm\" yazısı okunur." }
  ] }; }
};
