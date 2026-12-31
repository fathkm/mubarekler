// SULTAN I. MUSTAFA VE SULTAN İBRAHİM TÜRBESİ (Ayasofya'nın 6. yüzyıldan kalma vaftizhanesi, Sultanahmet, Fatih/İstanbul)
// Dayanak: harita sınırı (OpenStreetMap) ve Commons'taki serbest lisanslı fotoğraflar. Yükseklikler fotoğraf oranından kestirildi.
// Yerel eksen: P(a,b) a sundurmanın baktığı yön (güneydoğu, Ayasofya'nın kıble yönü), b dışarıdan bakana göre sağ (kuzeydoğu, Ayasofya tarafı). h avlu döşemesinden metre.
import { icIsik } from "./bulut-k-isik.js";
import { ccw, temel, icinde } from "./yapi.js";
import { vhMalzeme, VH, tugKemer } from "./vaftizhane-doku.js";
import { vhIc, vhCanli, CIT } from "./vaftizhane-ic.js";
import { vhCevre, vhYer } from "./vaftizhane-cevre.js";
import { UV, KUR as KUR0, KURK, DEM, kar, ters, yayY, cokgen, cerceve, boru, izgara, kursunKubbe, kasa, cubuk, yuz, sekilN, cepheYap, ag, ofset, renk, B } from "./barok-ortak.js";

const E = [0.8401, -0.5424], KO = 0.2, H = 9.4, HB = 4.9, KUR = kar(KUR0, 1.35), AH = renk("#4a2f22"), AH2 = renk("#8a6a48"), TS = renk("#e3ddd0"), PEN = renk("#f4e2d8"); // HB: giriş holünün ekseni
const uzak = (a, b) => Math.max(Math.abs(a), Math.abs(b), (Math.abs(a) + Math.abs(b)) * Math.SQRT1_2);
export const DV = [[7.8, -4.7], [7.8, 4.7], [4.7, 7.9], [-4.7, 7.9], [-7.8, 4.7], [-7.8, -4.7], [-4.7, -7.9], [4.7, -7.9]];

export function vaftizhane(S) {
  const kay = S.t?.kay || [2.7, 26.5], M = (x, y) => [x - kay[0], y - kay[1]], C = M(2.7, 26.5), u = E, v = [-u[1], u[0]], P = (a, b) => [C[0] + u[0] * a + v[0] * b, C[1] + u[1] * a + v[1] * b], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * u[0] + Y * u[1], X * v[0] + Y * v[1]]; };
  const Z = S.ham(...P(20, 0)) + 0.1, G = Z + KO, D = DV.map((q) => P(...q)); let kat = Z;
  const GOV = [...DV], serbest = (x, y) => {
    const [a, b] = ab(x, y), q = uzak(a, b), Bh = Math.abs(b - HB); kat = G;
    if (a > 2.7 && a < 8.7 && b > 4.55 && b < 5.25) return true; if (a > 8.3 && a < 15 && Bh < 1.85) return true; if (a > 14.3 && a < 19.4 && Bh < 1.3) { if (a > 18) kat = Z + Math.max(0, KO - (a - 18) * 0.25); return true; }
    if (q < VH.IA - 0.32) return !(Math.abs(a + 1.05) < 0.78 && b > 3.02 && b < 5.6) && !icinde(CIT, a, b) && !CIT.some((c, i) => { const d = CIT[(i + 1) % CIT.length], e = [d[0] - c[0], d[1] - c[1]], t = Math.max(0, Math.min(1, ((a - c[0]) * e[0] + (b - c[1]) * e[1]) / (e[0] ** 2 + e[1] ** 2))); return Math.hypot(a - c[0] - e[0] * t, b - c[1] - e[1] * t) < 0.3; });
    kat = Z; if (icinde(GOV, a, b) || (a > 7 && a < 18.6 && b > 1.3 && b < 18)) return false; return undefined; };
  const o = {
    C, merkez: P(9, 1), yari: 14, on: u, P, T: P, ab, uzak, G, Z, u, v, kay, M, HB, get cep() { return !!S.cep; }, serbest, get icKat() { return kat; }, set icKat(k) { kat = k; }, icMerkez: C, tepe: 19, vakit: "ogle", insanOto: 0, eskiMezar: true, yer: vhYer(Z, P), duz: [70, 110],
    sil: (b) => { const [a, c] = ab(...b.m), A = a - 28.2, K = c - 53.8, x = b.m[0] + kay[0], y = b.m[1] + kay[1]; return /Ayasofya|Selim Türbesi|Selim II|III\. Mura[dt]|III\. Mehme[dt]|Şehzadeler Türbesi/.test(b.ad || "") || (Math.abs(A) < 62 && Math.abs(K) < 52) || Math.hypot(a, c) < 11 || [[0, 0, 5], [2.7, -14.7, 9], [25, -13.2, 10], [39, -30, 9], [43.9, -25.7, 6]].some(([X, Y, r]) => Math.hypot(x - X, y - Y) < r); },
    dolu: [D, [[7.6, 1.8], [18.4, 1.8], [18.4, 11.6], [16, 11.6], [16, 18], [7.6, 18]].map((q) => P(...q))], alan: [], agac: [], yayDar: [-2, 3], bakis: { u: [u[0] * 0.96 - v[0] * 0.28, u[1] * 0.96 - v[1] * 0.28], e: 0.09, d: 24 }, yuru: [...P(24, -1), ...P(17, HB)], engeller: [], icMalzeme: () => vhMalzeme(S.cep), icCanli: (K, s) => { const n = K.children.length; return icIsik(vhCanli(o, S, K, s), K, n, vhMalzeme(S.cep), { cam: ["icBlGun", "icVhCam", "icVhPetek"], orta: [P(0, 0)[0], o.G + 3.5, -P(0, 0)[1]], guc: 10, renk: "#eee9e6", spot: 0.5, nokta: 0.24, ortam: 0.6, ton: { icVhOrtu: [0.9, 0.95, 1.15], icVhKandil: [1, 1, 1], icBlAhsap: [0.6, 0.5, 0.46], icVhHali: [0.8, 0.75, 0.9] } }); }
  };
  const W = (a, b, h) => [...P(a, b), Z + h], I = (a, b, h) => [...P(a, b), G + h], Fy = (p, q, g = Z) => yuz(S, P(...p), P(...q), g);
  o.W = W; vhCevre.hazirla(S, o);
  o.ziyaret = () => [
    { yol: [W(26, -20, 8), W(22, -15, 4), W(19.6, -11, 2.2)], bak: W(12, 4, 6), ad: "Ayasofya'nın eski vaftizhanesi", yazi: "Bu yapı 6. yüzyılda Ayasofya'nın vaftizhanesi olarak yapıldı. Fetihten sonra yağ deposu olarak kullanıldı; 1639'da Sultan I. Mustafa vefat edince türbeye çevrildi." },
    { yol: [W(23.5, -5, 1.8), W(19.9, 0.2, 1.75)], bak: W(18.9, 17.6, 6), ad: "Ayasofya'nın yanı", yazi: "Türbe Ayasofya'nın güneybatı köşesine bitişiktir. Sağda taş payandalar, karşıda mermer ızgaralı üç sıra pencere görülür. Arada kalan avlu çimdir." },
    { yol: [W(24, 0.4, 1.75), W(21, 3.4, 1.75)], bak: W(14.6, 5.6, 2.7), ad: "Sundurma", yazi: "Girişi ahşap direkli bir sundurma örter. Saçağın altı krem ve altın çizgilidir; tavanda yeşil zemine beyaz baklava kafesli panolar vardır." },
    { yol: [W(17, HB, 1.85), I(13.2, HB, 1.65)], bak: I(8.1, HB, 2.5), ad: "Tonozlu giriş", yazi: "Kemerin ardında tonozlu bir giriş holü vardır. Tonozu gri yaprak dizileri ve kırmızı çizgilerle bezenmiştir. Yerdeki taşlar altı köşelidir; türbenin kapısı kalın mermer sövelidir." },
    { yol: [I(9.4, HB, 1.6), I(4.4, HB, 1.6), I(2.75, 4.35, 1.68)], bak: I(-1.3, -1.6, 2.0), ad: "Huzura giriş", yazi: "Kavuklu iki büyük sanduka iki padişahı gösterir: Sultan I. Mustafa ve Sultan İbrahim. Yanlarında Sultan I. Ahmed ile Sultan IV. Murad'ın kızları ve bazı şehzadeler yatar. On dokuz sanduka vardır." },
    { yol: [I(2.6, 4.5, 1.65), I(1.9, 4.9, 1.6)], bak: I(-0.9, -0.6, 9.4), ad: "Kubbe ve kandiller", yazi: "Kubbede sekiz bordo madalyon ve ortada mavi yıldız kuşaklı bir göbek vardır. Köşelere inen sivri üçgenler de aynı renklerle doludur. Kandiller iç içe iki demir halkaya asılıdır." },
    { yol: [I(1.4, 5.1, 1.65), I(0.35, 5.2, 1.75)], bak: W(0, 12.4, 0.5), ad: "Vaftiz havuzu", yazi: "Parmaklıklı büyük pencere vaftizhanenin avlusuna bakar. Tek parça mermerden oyulmuş vaftiz havuzu, yapı türbeye çevrilirken içeriden bu avluya çıkarılmıştır." }
  ];
  o.insan = () => [[...P(22, 1.4), Z, P(15, 5), "dua", "amca", 1], [...P(24.6, -4), Z, P(10, 0), "bagli", "hanim"], [...P(2.95, 0.6), G, P(-1, -1), "dua", "amca"]];
  o.yap = () => { if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => { const [a, b] = ab(x, y); return !(a > -18 && a < 40 && b > -16 && b < 20); }); govde(); hol(); sundurma(); vhCevre(S, o); vhIc(S, o); };

  // Beyaz ızgaralı kemerli pencere ve tuğla kemeri
  function pencere(F, x, w, y, h) { const L = yayY(x, w, y, h); F.pano("vhCam", sekilN(L), -0.3); boru(S, "blDuz", F, L, -0.28, 0.05, renk("#dfe0da"), true, 4); tugKemer(F, x, w / 2 + 0.02, y + h - w / 2, 0.012, 0.42, Math.round(w * 15)); }
  function kursunKenar(p, y, d = 0.3) { S.silme("vhTugla", p, y - 0.3, 0.14, 0.08, PEN); S.silme("vhTugla", p, y - 0.16, 0.16, 0.18, PEN); S.silme("kursun", p, y, 0.1, d, KURK); }
  function govde() {
    temel(S, "blTas", ofset(D, 0.12), Z + 0.12, TS);
    DV.forEach((p, i) => { const q = DV[(i + 1) % 8], F = Fy(p, q), l = F.l, X = i ? 0 : -1.5, w = i === 0 ? 1.5 : 2.1, L = [{ x: l / 2 + X, w, y: 5.75, h: 2.7, t: "yuvarlak" }], alt = { 2: [0, 1.96, 0.5, 4.35, 1], 4: [0.35, 1.5, 1.6, 2.2, 1], 5: [0.6, 0.95, 1.1, 1.5], 6: [0, 0.95, 1.1, 1.5] }[i];
      if (alt) L.push({ x: l / 2 + alt[0], w: alt[1], y: alt[2], h: alt[3], t: alt[4] ? "yuvarlak" : "duz" }); if (i < 2) { const e = l / 2, m = i ? 1.75 - e : e - 0.5, K = i ? [[m, 0], [e, 0], [e, H], [-e, H], [-e, 2.45], [m, 2.45]] : [[-e, 0], [m, 0], [m, 2.45], [e, 2.45], [e, H], [-e, H]]; F.sek("vhTugla", sekilN(K, [ters(yayY(X, w, 5.75, 2.7))]), -0.5, 0.5, PEN); } else cepheYap(S, "vhTugla", P(...p), P(...q), Z, H, L.map((z) => ({ ...z, c: null, iz: "yok" })), { r: kar(PEN, 0.95 + 0.05 * Math.sin(i * 3.1)), kalin: 0.5, cam: false }); pencere(F, X, w, 5.75, 2.7);
      if (alt && i !== 2) { const [x, W1, y, h, k] = alt; F.dik("blGolge", x - W1 / 2, x + W1 / 2, y, y + h, -0.4); izgara(S, F, x, W1, y, k ? h - W1 / 2 : h, -0.1, 5, 7); if (!k) cerceve(F, x - W1 / 2 - 0.22, x + W1 / 2 + 0.22, y - 0.22, y + h + 0.22, [[0, 0.22, 0.06]], "blMermer", TS); } });
    kursunKenar(D, Z + H); S.b("kursun").duz(ofset(D, 0.28), [ters(cokgen(24, 6.5).map((q) => P(...q)))], Z + H + 0.08, KUR); S.torna("kursun", C, [[7.7, Z + H + 0.08], [6.9, Z + H + 0.3], [6.75, Z + H + 0.42]], 56, KUR, 8, 0.3); kursunKubbe(S, C, Z + H + 0.3, 6.75, 2.75, { nk: S.cep ? 26 : 40, n: 56, al: 0 }); S.torna("kursun", C, [[0.3, Z + H + 3], [0.16, Z + H + 3.15], [0.2, Z + H + 3.3], [0.03, Z + H + 3.7]], 10, KUR);
    // Güney köşesine bitişik alçak kütle ve taş ayak
    const kut = (L, h, ad, c) => { const p = ccw(L.map((q) => P(...q))); S.duvar(ad, p, Z - 0.3, Z + h, { genis: 4, aralik: 1, kat: 1, katYuk: 4, duzAd: ad, r: c }); kursunKenar(p, Z + h, 0.22); S.b("kursun").duz(ofset(p, 0.2), null, Z + h + 0.08, KUR); };
    kut([[3.6, -7.9], [5.2, -9.7], [9.4, -5.5], [7.8, -3.6]], 5.0, "vhTugla", PEN); { const F = Fy([5.2, -9.7], [9.4, -5.5]); F.dik("blGolge", -0.55, 0.55, 1.0, 2.75, 0.02); izgara(S, F, 0, 1.1, 1.0, 1.75, 0.08, 6, 9); cerceve(F, -0.8, 0.8, 0.75, 3.0, [[0, 0.25, 0.12]], "blMermer", TS); } kut([[7.7, -1.2], [9.1, -1.2], [9.1, 0.9], [7.7, 0.9]], 4.9, "vhMoloz", B);
  }

  function hol() {
    const a0 = 8.1, a1 = 15.4, b0 = 1.8, b1 = 8.1, i0 = 2.4, i1 = 7.4, HK = 5.7, SV = renk("#fbeee6");
    // Dış yüzler: güneybatıda somon sıvalı duvar ve tuğla kemerli küçük niş
    { const F = Fy([7.7, b0], [a1, b0]), l = F.l / 2, n = yayY(-l + 1.05, 0.86, 0.35, 1.75); F.sek("vhSiva", sekilN([[-l, -0.4], [l, -0.4], [l, HK], [-l, HK]]), -0.6, 0.6, SV); F.pano("vhTugla", sekilN(n), 0.01, kar(PEN, 0.72), [0.25, 0.4]); tugKemer(F, -l + 1.05, 0.44, 1.67, 0.012, 0.24, 13); F.kutu("kursun", 0, HK, 0, 2 * l + 0.2, 0.1, 0.5, KURK); }
    // Ön duvar: geniş kemer, derin dikdörtgen niş, küçük kemerli niş
    { const F = Fy([a1, b0], [a1, 12.2]), l = F.l, x = (b) => b - b0;       const y = yayY(x(HB) - l / 2, 4.3, 0.02, 3.72, 0.46, 28), r = [x(8.75) - l / 2 - 0.52, x(8.75) - l / 2 + 0.52]; F.sek("vhSiva", sekilN([[-l / 2, 0], [l / 2, 0], [l / 2, HK], [-l / 2, HK]], [ters(y), [[r[0], 0.75], [r[0], 2.75], [r[1], 2.75], [r[1], 0.75]]]), -0.7, 0.72, SV); boru(S, "vhSiva", F, y, 0.02, 0.05, kar(SV, 0.8)); F.dik("vhSiva", r[0], r[1], 0.75, 2.75, -0.5, UV, kar(SV, 0.62)); const n = yayY(x(10.75) - l / 2, 0.72, 0.4, 1.25); F.pano("blGolge", sekilN(n), 0.03); tugKemer(F, x(10.75) - l / 2, 0.37, 1.29, 0.03, 0.2, 11); }
    S.b("kursun").duz(ccw([[7.7, b0], [a1, b0], [a1, 12.2], [7.7, 12.2]].map((q) => P(...q))), null, Z + HK + 0.02, KUR);
    // Holün içi: altıgen döşeme, sıvalı sekiler, tuğla duvarlar, boyalı tonoz
    S.b("vhAltigen").duz(ccw([[a0, i0], [18.25, i0], [18.25, i1], [a0, i1]].map((q) => P(...q))), null, G, B, 2.2); const yy = [2.65, 2.0];
    { const F = Fy([a0, i0], [a0, i1], G), L = yayY(0, i1 - i0, 0, yy[0] + yy[1], yy[1] / (i1 - i0), 28); F.yuzey("vhTugla", sekilN(L, [[[-0.6, 0.001], [-0.6, 2.15], [0.6, 2.15], [0.6, 0.001]]]), 0, 0.25, PEN); for (const s of [-1, 1]) F.kutu("blMermer", s * 0.78, 0, 0.05, 0.36, 2.5, 0.22, TS); F.kutu("blMermer", 0, 2.14, 0.05, 1.22, 0.36, 0.22, TS); cerceve(F, -0.98, 0.98, -0.36, 2.52, [[0, 0.08, 0.2]], "blMermer", kar(TS, 0.95)); const n = yayY(0, 1.6, 2.75, 1.25); F.pano("vhTugla", sekilN(n), 0.012, kar(PEN, 0.75), [0.4, 0.3]); tugKemer(F, 0, 0.82, 3.2, 0.014, 0.4, 25); }
    for (const s of [-1, 1]) { const F = s < 0 ? Fy([a1 - 0.7, i0], [a0, i0], G) : Fy([a0, i1], [a1 - 0.7, i1], G), l = F.l / 2; F.dik("vhTugla", -l, l, 0, yy[0], 0, [0, 0, l / 2, 0.66], PEN); for (const x of [-l + 0.3, l - 0.3]) F.kutu("vhTugla", x, 0, 0.12, 0.6, yy[0], 0.24, PEN); F.kutu("vhSiva", 0, 0, 0.27, 2 * l - 1.2, 0.5, 0.54, SV); const n = yayY(0, 3.2, 0.5, 2.1, 0.5); F.pano("vhTugla", sekilN(n), 0.02, kar(PEN, 0.66), [0.8, 0.5]); tugKemer(F, 0, 1.62, 1.0, 0.02, 0.4, 37); }
    { const n = 24, r = (i1 - i0) / 2; ag(S.b("vhTonoz"), (i, j) => { const t = (i / n) * Math.PI; return [...P(a0 + (a1 - 0.7 - a0) * j * 0.25, HB - r * Math.cos(t)), G + yy[0] + yy[1] * Math.sin(t)]; }, n, 4, B, (i, j) => [j / 4, i / n]); }
  }

  function sundurma() {
    const a0 = 15.4, a1 = 18.0, b0 = 1.7, b1 = 11.7, y = 3.72, PST = [1.95, 3.35, 6.6, 9.1, 11.45], SV = renk("#fbeee6");
    for (const [p, q] of [[1.5, 3.45], [6.45, 11.8]]) { kasa(S, "blTas", W, a0 - 0.02, a1 + 0.32, p, q, -0.4, 0.42, renk("#efe8da")); S.b("vhAltigen").duz(ccw([[a0, p + 0.12], [a1 + 0.15, p + 0.12], [a1 + 0.15, q - 0.12], [a0, q - 0.12]].map((z) => P(...z))), null, Z + 0.435, B, 2.2); } kasa(S, "blTas", W, a1 - 0.1, a1 + 0.36, 3.45, 6.45, -0.4, KO, TS);
    for (const b of PST) { const q = P(a1 - 0.05, b), f = (h) => Z + h; S.torna("blAhsap", q, [[0.13, f(0.42)], [0.13, f(0.6)], [0.105, f(0.68)], [0.1, f(1.9)]], 8, AH2); S.torna("blAhsap", q, [[0.1, f(1.9)], [0.092, f(3.1)], [0.12, f(3.16)], [0.12, f(3.24)], [0.1, f(3.3)], [0.15, f(3.55)]], 8, AH); S.kutu("blAhsap", P(a0 + 0.1, b === 3.35 ? 2.75 : b === 6.6 ? 7.35 : b), u, Z + 0.42, 0.2, 0.2, 3.2, AH); kasa(S, "blAhsap", W, a0, a1 + 0.05, b - 0.08, b + 0.08, 3.55, y, AH); }
    for (const a of [a0 + 0.1, a1 - 0.05]) kasa(S, "blAhsap", W, a - 0.09, a + 0.09, b0, b1, 3.53, y - 0.01, AH);
    for (let i = 1; i < PST.length; i++) { const p = PST[i - 1], q = PST[i], n = Math.max(1, Math.round((q - p) / 2.4)); for (let k = 0; k < n; k++) { const m = (j) => p + ((q - p) * j) / n; S.b("vhTavan").dort(W(a0, m(k), y), W(a1, m(k), y), W(a1, m(k + 1), y), W(a0, m(k + 1), y), UV); } }
    // Kırık köşeli geniş saçak: altı çizgili, üstü kurşun
    const e = 1.55, k = 0.75, IC = [[a0, b0], [a1, b0], [a1, b0], [a1, b1], [a1, b1], [a0, b1]], DS = [[a0, b0 - e], [a1 + e - k, b0 - e], [a1 + e, b0 - e + k], [a1 + e, b1 + e - k], [a1 + e - k, b1 + e], [a0, b1 + e]], UST = [[a0, b0 + 1], [a0, b0 + 1.6], [a0, b0 + 1.8], [a0, b1 - 1.8], [a0, b1 - 1.6], [a0, b1 - 1]];
    for (let i = 0; i < 5; i++) { const l = Math.hypot(DS[i + 1][0] - DS[i][0], DS[i + 1][1] - DS[i][1]); if (i % 2) S.b("vhSacak").dort(W(...DS[i + 1], y + 0.3), W(...DS[i], y + 0.3), W(...IC[i], y), W(...IC[i], y), [l, 1, 0, 1, l / 2, 0, l / 2, 0]); else S.b("vhSacak").dort(W(...IC[i], y), W(...IC[i + 1], y), W(...DS[i + 1], y + 0.3), W(...DS[i], y + 0.3), [0, 0, l, 0, l, 1, 0, 1]); S.b("kursun").dort(W(...DS[i], y + 0.3), W(...DS[i + 1], y + 0.3), W(...DS[i + 1], y + 0.44), W(...DS[i], y + 0.44), UV, KURK); S.b("kursun").dort(W(...DS[i], y + 0.44), W(...DS[i + 1], y + 0.44), W(...UST[i + 1], y + 1.15), W(...UST[i], y + 1.15), [0, 0, l / 2, 0, l / 2, 1.5, 0, 1.5], KUR); cubuk(S, "kursun", W(...DS[i], y + 0.44), W(...DS[i + 1], y + 0.44), 0.05, KURK, 5); }
    // Eğik bilgi levhası (yazısı okunmaz)
    { const q = [20.4, 2.5], V = (x, z, h) => W(q[0] + z, q[1] + x, h); for (const s of [-0.28, 0.28]) cubuk(S, "demir", V(s, 0, 0), V(s, 0, 0.95), 0.022, DEM, 5); S.b("blDuz").dort(V(-0.5, 0.2, 0.9), V(0.5, 0.2, 0.9), V(0.5, -0.2, 1.35), V(-0.5, -0.2, 1.35), UV, renk("#efe9d6")); for (let i = 0; i < 9; i++) { const t = 0.14 + i * 0.085, z = 0.2 - 0.4 * t + 0.004, h = 0.9 + 0.45 * t + 0.004; cubuk(S, "blDuz", V(-0.4, z, h), V(0.4 - (i % 3) * 0.1, z, h), 0.004, renk("#8f8a78"), 3); } }
  }
  return o;
}
