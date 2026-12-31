// SULTAN ABDÜLMECİD TÜRBESİ (Yavuz Selim Camii haziresi, Çarşamba, Fatih/İstanbul)
// Dayanak: harita sınırı (OpenStreetMap) ve Commons'taki serbest lisanslı fotoğraflar. Yükseklikler fotoğraf oranından kestirildi.
// Yerel eksen: P(a,b) a kapının baktığı yön (kuzeybatı), b dışarıdan bakana göre sağ. h avlu döşemesinden metre. M(x,y) harita koordinatı (Yavuz Sultan Selim Türbesi = 0,0).
import { ccw, temel } from "./yapi.js";
import { yum } from "./bursa-ortak.js";
import { amMalzeme, AB } from "./abdulmecid-doku.js";
import { amIc, amCanli, shIc, shCanli } from "./abdulmecid-ic.js";
import { amCevre, YER, SE, HA } from "./abdulmecid-cevre.js";
import { KURK, KUR as KUR0, DEM, kar, ters, cokgen, cerceve, boru, izgara, sove, kursunKubbe, kasa, cubuk, yuz, sekilN, cepheYap, ofset, renk, B } from "./barok-ortak.js";
import { yasli } from "./bulut-c-yas.js";
import { tonla } from "./bulut-c-cevre.js";

const KUR = kar(KUR0, 2.0), KO = 0.42, AP = 5.78, H = 9.95, TAS = renk("#e2d7c5"), SIL = renk("#cec3ae"), ESK = renk("#a89c86"), { IA } = AB, R2 = Math.SQRT1_2;
// Dilimli, soğan uçlu basık kemerli üst pencere
export const sogan = (x, w, y0, h) => { const r = w / 2, k = [[1, 0], [1, h - 0.42], [0.96, h - 0.28], [0.82, h - 0.17], [0.6, h - 0.13], [0.38, h - 0.12], [0.2, h - 0.07], [0, h + 0.03]]; return [...k.map(([a, b]) => [x + a * r, y0 + b]), ...k.slice(0, -1).reverse().map(([a, b]) => [x - a * r, y0 + b])]; };
const uzak = (a, b) => Math.max(Math.abs(a), Math.abs(b), (Math.abs(a) + Math.abs(b)) * R2);

export function abdulmecid(S, odak) {
  const kay = S.t?.kay || [34.5, 29.8], M = (x, y) => [x - kay[0], y - kay[1]], C = M(34.48, 29.78), u = [-R2, R2], v = [-u[1], u[0]], P = (a, b) => [C[0] + u[0] * a + v[0] * b, C[1] + u[1] * a + v[1] * b], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * u[0] + Y * u[1], X * v[0] + Y * v[1]]; };
  const Z = S.ham(...M(12, 16)) + 0.1, G = Z + KO, DV = cokgen(8, AP), D = DV.map((q) => P(...q)); let kat = Z;
  const serbest = (x, y) => { const [a, b] = ab(x, y), q = uzak(a, b), Bb = Math.abs(b); kat = Z; if (a > IA - 0.4 && a < AP + 1.5 && Bb < 0.45) { kat = a > AP + 0.2 ? Z + Math.max(0, KO - (a - AP - 0.2) * 0.4) : G; return true; } if (q > AP + 0.75) return o.cevreSerbest?.(x, y); if (q > IA - 0.35) return false; kat = G; return !(a > -3.95 && a < 1.85 && Bb < 2.6); };
  const o = {
    C, merkez: C, yari: 8, on: u, P, T: P, ab, uzak, G, Z, u, v, kay, M, KO, get cep() { return !!S.cep; }, serbest, get icKat() { return kat; }, set icKat(k) { kat = k; }, icMerkez: C, tepe: 15.5, vakit: "ogle", insanOto: 0, eskiMezar: true, yer: YER(Z, kay), duz: [60, 90],
    sil: (b) => { const x = b.m[0] + kay[0], y = b.m[1] + kay[1]; return /Yavuz Sultan Selim|Abdülmecid|Hafsa|Selim Cami/.test(b.ad || "") || [[0, 0, 7], [34.5, 29.8, 7], [22.2, 17.6, 7], [19.8, 2.2, 7], [31.1, 20.3, 3], [-28, 36, 34], [41.2, 42.8, 8]].some(([X, Y, r]) => Math.hypot(x - X, y - Y) < r); },
    dolu: [D], alan: [], agac: [], yayDar: [-1, 1], bakis: { u: [0.121, 0.992], e: 0.05, d: 19.5 }, yuru: [...P(13, 2.5), ...P(AP + 1.2, 0)], engeller: [], icMalzeme: () => tonla(tonla(amMalzeme(S.cep, o.oda || "abd"), ["amKum"], [1.2, 1.22, 1.36]), ["haTas"], [0.98, 1.03, 1.17]), icCanli: (K, sahne) => (o.oda === "seh" ? shCanli : amCanli)(o, S, K, sahne)
  };
  const W = (a, b, h) => [...P(a, b), Z + h], I = (a, b, h) => [...P(a, b), G + h], Fy = (p, q, g = Z) => yuz(S, P(...p), P(...q), g), N = (x, y, h) => [...M(x, y), Z + h];
  o.W = W; o.N = N; amCevre.hazirla(S, o);
  o.ziyaret = () => [
    { yol: [W(19, -9, 6.5), W(16, -6, 3.4), W(14.4, -3, 2.2)], bak: W(1, 0, 5.4), ad: "Sultan Abdülmecid Türbesi", yazi: "Sultan Abdülmecid 25 Haziran 1861'de vefat etti. Atası Yavuz Sultan Selim'e hürmeten, türbesinin onunkinden küçük ve sade yapılmasını istedi. Haziredeki türbelerin en son yapılanı budur." },
    { yol: [N(23.4, 33.5, 1.8), N(17.5, 31, 1.9)], bak: N(8, 8, 4.2), ad: "Yavuz Selim haziresi", yazi: "Servilerin ardında Yavuz Sultan Selim Türbesi ile kasnağı kabartma yazılı Şehzadeler Türbesi vardır. Hazire, Haliç'e bakan yüksek bir setin üstündedir." },
    { yol: [N(24.6, 29.5, 1.7), N(27.2, 24.4, 1.7), N(27.3, 23.9, 1.65)], bak: N(31.1, 20.3, 2.3), ad: "Servetseza Kadınefendi", yazi: "Demir çitin içindeki altı sütunlu açık türbe, Sultan Abdülmecid'in başkadını Servetseza Kadınefendi'nindir. 1878'de vefat etti. Kubbesi demir kaburgalardan yapılmış bir kafestir." },
    { yol: [W(11, 4.5, 1.75), W(9.2, 0.4, 1.7)], bak: W(AP, 0.1, 2.9), ad: "Kapı", yazi: "Kapı iki basamakla çıkılan sade bir açıklıktır; üstünde mermer kitabe vardır. İki yanda taş toplu birer baba durur. Kitabenin kabartması fotoğraftaki görünüşünden izlendi; yazısı okunamadı." },
    { yol: [W(7.4, 0, 1.85), I(5.2, 0, 1.6), I(3.3, 0.4, 1.65)], bak: I(-0.6, -0.1, 1.2), ad: "Huzura giriş", yazi: "Sultan Abdülmecid burada oğullarıyla birlikte yatar. Sandukaların önünde camlı bir korkuluk vardır. Sandukaların fotoğrafı bulunamadığı için örtüleri sade çizildi." },
    { yol: [I(3.0, 1.6, 1.65), I(3.0, -0.9, 1.65)], bak: I(-5, 0.2, 4.5), ad: "Karşı duvardaki yazılar", yazi: "Karşıdaki levhada \"Merhamet edenlere Rahmân merhamet eder; yerdekilere merhamet edin ki göktekiler de size merhamet etsin\" hadisi yazılıdır. Sağdakinde Rahmân sûresinin 46. âyeti, soldakinde \"Son sözü lâ ilâhe illallah olan cennete girer\" hadisi vardır." },
    { yol: [I(3.1, 0.3, 1.6), I(2.7, 0, 1.55)], bak: I(-0.9, 0, 9.2), ad: "Kubbe", yazi: "Altın sarısı kubbenin ortasında on iki dilimli mavi bir gül, kenarında vazolu çiçek panoları dolaşır. Köşeleri pembe mermer görünümlü payeler tutar; ortada billur bir avize asılıdır." }
  ];
  o.insan = () => [[...P(10.6, 3.2), Z, P(5, 0), "dua", S.cep ? "ceketli" : "amca", 1], [...N(20, 30, 0).slice(0, 2), Z, P(4, 0), "bagli", "hanim"], [...P(3.0, 2.2), G, P(-1, 0), "dua", S.cep ? "ceketli" : "amca"]];
  o.yap = () => { if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => { const X = x + kay[0], Y = y + kay[1]; return !(X > -8 && X < 46 && Y > -8 && Y < 48); }); govde(); kapi(); amCevre(S, o); o.oda === "seh" ? shIc(S, o) : o.oda === "yok" ? 0 : amIc(S, o); };

  function govde() {
    temel(S, "amKum", ofset(D, 0.7), Z + 0.1, ESK); S.b("amKum").duz(ofset(D, 0.7), null, Z + 0.12, ESK); for (const [d, y, h] of [[0.42, 0.1, 0.16], [0.34, 0.26, 0.07], [0.28, 0.33, 0.2], [0.22, 0.53, 0.07]]) S.silme("amKum", D, Z + y, h, d, ESK);
    DV.forEach((p, i) => {
      const q = DV[(i + 1) % 8], F = Fy(p, q), l = F.l, kp = !i, ton = kar(TAS, 0.95 + 0.06 * Math.sin(i * 4.3)), L = [{ x: l / 2, w: 0.98, y: 6.05, h: 1.95, t: "basik" }, kp ? { x: l / 2, w: 1.5, y: KO, h: 2.7, t: "duz" } : { x: l / 2, w: 1.56, y: 1.2, h: 2.9, t: "duz" }].map((z) => ({ ...z, c: null, iz: "yok" }));
      L[0].t = "duz"; cepheYap(S, "amKum", P(...p), P(...q), Z, H - 0.6, L, { r: ton, kalin: 0.6, cam: false });
      // Üst pencere: dilimli kemer dolgusu, doğrama, denizlik
      const U = sogan(0, 0.98, 6.05, 1.78);
      F.sek("amKum", sekilN([[-0.66, 5.97], [0.66, 5.97], [0.66, 8.06], [-0.66, 8.06]], [ters(sogan(0, 0.98, 6.05, 1.78))]), -0.2, 0.25, ton); F.pano("amCam", sekilN(U), -0.12); boru(S, "amKum", F, U.slice(1, -1).map(([a, b]) => [a * 1.14, b + 0.06]), 0.055, 0.04, SIL); izgara(S, F, 0, 1.06, 6.07, 1.12, 0.07, 4, 3, renk("#4c5254"), "demir", 0.011); F.kutu("amKum", 0, 5.93, 0.1, 1.34, 0.12, 0.22, SIL);
      // Girintili panoların silmeleri
      cerceve(F, -1.36, 1.36, 5.95, 8.7, [[0, 0.1, 0.07], [0.1, 0.05, 0.035]], "amKum", SIL); F.kutu("amKum", 0, 8.78, 0.02, 3.5, 0.07, 0.07, SIL);
      F.kutu("amKum", 0, 5.4, 0.08, 3.62, 0.45, 0.18, kar(ton, 1.03)); F.kutu("amKum", 0, 5.28, 0.12, 3.66, 0.12, 0.27, SIL); F.kutu("amKum", 0, 5.85, 0.09, 3.66, 0.07, 0.22, SIL); cerceve(F, -1.36, 1.36, kp ? KO - 0.1 : 0.62, 4.95, [[0, 0.1, 0.075], [0.1, 0.05, 0.035]], "amKum", SIL);
      // Derzleri koyulaşmış silme altları ve paye kenarları; onarımda konmuş açık renkli taşlar
      { const KY = kar(ESK, 0.5), a = l / 2 - 0.575; F.kutu("amKum", 0, 5.245, 0.012, 2 * a, 0.035, 0.03, KY); F.kutu("amKum", 0, 5.9, 0.012, 2 * a, 0.03, 0.04, KY); F.kutu("amKum", 0, 8.75, 0.012, 2 * a, 0.03, 0.03, KY); for (const s of [-1, 1]) { F.kutu("amKum", s * a, 0.62, 0.006, 0.022, 4.64, 0.02, KY); F.kutu("amKum", s * a, 5.95, 0.006, 0.02, 2.8, 0.02, KY); }
        const t = (k) => { const q = Math.sin(i * 12.9 + k * 78.2) * 43758.5; return q - Math.floor(q); }, AK = kar(renk("#efeade"), 1.12); for (let k = 0; k < (kp ? 1 : 3); k++) { const s = t(k) < 0.5 ? -1 : 1, w = 0.24 + 0.1 * t(k + 5), h = 0.5 + 0.6 * t(k + 9); F.kutu("amKum", s * (1.08 - 0.01 * k), [0.85 + t(k + 3), 3.1 + t(k + 3), 6.3 + t(k + 3) * 0.8][k], 0.004, w, h, 0.012, kar(AK, 0.9 + 0.1 * t(k + 2))); } }
      if (kp) return;
      // Alt pencere: lokma parmaklık, arkada koyu ahşap doğrama
      const YD = renk("#7d8a82"), DG = kar(renk("#e2dfd3"), 1.0); F.dik("blGolge", -0.78, 0.78, 1.2, 4.1, -0.5); for (const x of [-0.71, 0, 0.71]) F.kutu("blAhsap", x, 1.2, -0.2, x ? 0.12 : 0.17, 2.9, 0.07, DG); for (const y of [1.2, 3.0, 3.98]) F.kutu("blAhsap", 0, y, -0.2, 1.56, 0.11, 0.07, DG); izgara(S, F, 0, 1.44, 1.2, 2.9, 0.02, 5, 6, YD, "demir", 0.021); if (!S.cep) for (let a = 0; a < 5; a++) for (const [y, s] of [[3.86, 1], [2.52, -1], [1.44, 1]]) boru(S, "demir", F, Array.from({ length: 7 }, (_, k) => [-0.576 + a * 0.288 + 0.12 * Math.cos((k / 6) * Math.PI), y + s * 0.13 * Math.sin((k / 6) * Math.PI)]), 0.03, 0.013, YD, false, 4); if (!S.cep) for (let a = 0; a <= 5; a++) for (let e = 1; e < 6; e++) F.kutu("demir", -0.72 + a * 0.288, 1.17 + e * 0.483, 0.02, 0.075, 0.075, 0.075, YD);
    });
    // Köşe payeleri, kat silmeleri ve başlıkları; köşeyi iki yandan sarar
    DV.forEach((p, i) => { const a = DV[(i + 7) % 8], b = DV[(i + 1) % 8], e = (q, t) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]); return [p[0] + ((q[0] - p[0]) * t) / L, p[1] + ((q[1] - p[1]) * t) / L]; }, ayak = (w, d) => { const x = e(a, w), y = e(b, w), k = (q) => { const f = 0.94, s = q === x ? (i - 1) : i, t = (s * Math.PI) / 4; return [q[0] + d * Math.cos(t), q[1] + d * Math.sin(t)]; }, t = (i - 0.5) * (Math.PI / 4), R = Math.hypot(...p) + d / Math.cos(Math.PI / 8); return [x, k(x), [R * Math.cos(t), R * Math.sin(t)], k(y), y].map((q) => P(...q)); };
      for (const [w, d, y0, y1, c] of [[0.56, 0.15, 0.6, 8.95, TAS], [0.6, 0.2, 0.6, 0.86, SIL], [0.6, 0.2, 5.28, 5.4, SIL], [0.6, 0.18, 5.4, 5.85, TAS], [0.6, 0.2, 5.85, 5.93, SIL], [0.6, 0.19, 8.7, 8.8, SIL], [0.6, 0.22, 8.9, 9.0, SIL]]) { const q = ccw(ayak(w, d)); S.duvar("amKum", q, Z + y0, Z + y1, { genis: 4, aralik: 1, kat: 1, katYuk: 4, duzAd: "amKum", r: kar(c, 0.96 + 0.05 * Math.sin(i * 2.7 + y0)) }); S.b("amKum").duz(q, null, Z + y1, c); } });
    for (const [y, h, d, c] of [[8.98, 0.37, 0.13, TAS], [9.35, 0.08, 0.2, SIL], [9.43, 0.1, 0.26, SIL], [9.53, 0.12, 0.33, SIL], [9.65, 0.16, 0.41, TAS], [9.81, 0.08, 0.46, ESK]]) S.silme("amKum", D, Z + y, h, d, c); S.silme("kursun", D, Z + 9.89, 0.07, 0.5, KURK); S.b("kursun").duz(ofset(D, 0.48), [ters(cokgen(8, 5.3).map((q) => P(...q)))], Z + 9.95, KUR);
    // İçerlek parapet katı ve basık kubbe
    const D2 = ofset(D, -0.06); S.duvar("amKum", D2, Z + 9.93, Z + 10.93, { genis: 4, aralik: 1, kat: 1, katYuk: 4, duzAd: "amKum", r: TAS }); for (const [y, h, d] of [[9.95, 0.12, 0.08], [10.73, 0.1, 0.07], [10.83, 0.12, 0.15]]) S.silme("amKum", D2, Z + y, h, d, SIL); S.silme("kursun", D2, Z + 10.95, 0.07, 0.2, KURK); S.b("kursun").duz(ofset(D2, 0.18), [ters(cokgen(24, 4.8).map((q) => P(...q)))], Z + 11.01, KUR); S.torna("kursun", C, [[5.5, Z + 11.03], [5.1, Z + 11.25], [4.95, Z + 11.29]], 48, KUR, 8, 0.3); kursunKubbe(S, C, Z + 11.25, 4.95, 3.5, { nk: S.cep ? 20 : 28, n: 52, al: 0.85, bas: 0.12, r: kar(renk("#e3e7ea"), 1.7) });
  }

  function kapi() {
    const F = Fy(DV[0], DV[1]); // iki basamak, koyu kanatlar, kitabe, levhalar, taş toplu babalar
    kasa(S, "amKum", W, AP - 0.4, AP + 0.62, -1.15, 1.15, -0.4, 0.3, ESK); kasa(S, "amKum", W, AP + 0.6, AP + 1.15, -1.0, 1.0, -0.4, 0.15, ESK); kasa(S, "amKum", W, AP - 0.7, AP + 0.16, -0.8, 0.8, 0.1, KO, SIL);
    cerceve(F, -0.92, 0.92, KO - 0.17, 3.29, [[0, 0.17, 0.05]], "amKum", kar(TAS, 0.97)); F.kutu("blMermer", 0, 3.3, 0.1, 2.06, 0.09, 0.26, SIL); F.kutu("blMermer", 0, 3.24, 0.07, 1.86, 0.07, 0.18, SIL); for (const s of [-1, 1]) F.kutu("blMermer", s * 0.93, 3.06, 0.05, 0.12, 0.2, 0.13, SIL);
    F.dik("amKitabe", -0.68, 0.68, 3.47, 4.17, 0.05, [0, 0, 1, 1]); cerceve(F, -0.74, 0.74, 3.41, 4.23, [[0, 0.05, 0.1]], "blMermer", renk("#cfc7b0")); cerceve(F, -0.69, 0.69, 3.46, 4.18, [[0, 0.02, 0.085]], "blAltin", renk("#c9b878"));
    const K = renk("#16282b"), K2 = renk("#23393c"); for (const s of [-1, 1]) { const V = (x, y, z) => W(AP - 0.42 - x, s * (0.74 - z), KO + y); kasa(S, "blAhsap", V, 0, 0.74, 0, 0.07, 0.01, 2.66, K); for (const [y, h] of [[0.12, 0.62], [0.9, 0.3], [1.36, 1.14]]) kasa(S, "blAhsap", V, 0.12, 0.62, 0.05, 0.1, y, y + h, K2); { const m = V(0.6, 1.12, 0.11); S.b("blAltin"); for (let k = 0; k < 10; k++) { const t = (k / 10) * 6.2832, e = ((k + 1) / 10) * 6.2832; cubuk(S, "blAltin", V(0.6 + 0.07 * Math.cos(t), 1.12 + 0.07 * Math.sin(t), 0.12), V(0.6 + 0.07 * Math.cos(e), 1.12 + 0.07 * Math.sin(e), 0.12), 0.012, B, 5); } } }
    F.kutu("blMermer", 1.93, 2.2, 0.17, 0.68, 0.5, 0.05, B); F.kutu("blMermer", 1.93, 1.62, 0.17, 0.66, 0.5, 0.05, renk("#d6d5d0")); S.levha("SULTAN ABDÜLMECİT", F.at(1.93, 0.2), F.n, Z + 2.5, 0.58, 0.1, "#e6e2d9", "#33302b"); S.levha("TÜRBESİ", F.at(1.93, 0.2), F.n, Z + 2.38, 0.34, 0.1, "#e6e2d9", "#33302b"); S.levha("1823 - 1861", F.at(1.93, 0.2), F.n, Z + 2.26, 0.34, 0.08, "#e6e2d9", "#33302b"); for (let i = 0; i < 7; i++) F.kutu("blDuz", 1.93, 1.7 + i * 0.055, 0.196, 0.5 - (i % 3) * 0.06, 0.012, 0.004, renk("#8a8984"));
    for (const s of [-1, 1]) { const q = P(AP + 0.95, s * 1.85); S.kutu("amKum", q, u, Z - 0.2, 0.46, 0.46, 0.42, ESK); S.torna("amKum", q, [[0.17, Z + 0.2], [0.13, Z + 0.28], [0.2, Z + 0.33], [0.26, Z + 0.45], [0.27, Z + 0.54], [0.22, Z + 0.7], [0.1, Z + 0.79], [0.01, Z + 0.8]], 18, kar(ESK, 0.95)); (S.duvarHat ||= []); }
  }
  if (odak) Object.assign(o, odak(P, W, o));
  return o;
}

/* Aynı hazirenin öteki türbeleri: aynı sahne, kendi merkezinden ve kendi turuyla */
export const AM_ODAK = {
  "sehzadeler-turbesi-yavuz-selim": (P, W, o) => { const { N, Z } = o, c = o.M(SE.c[0], SE.c[1]), g = Z + SE.KO, J = (a, b, h) => [c[0] - a, c[1] - b, g + h], q = (x, y) => [c[0] - x, c[1] - y]; let kat = Z;
    return { oda: "seh", merkez: c, C: c, G: g, icMerkez: c, on: [-1, 0], tepe: 7.6, yari: 8.4, T: (a, b) => [c[0] - a, c[1] - b], yayDar: [-3, 3], kamBos: (x, y) => x < c[0] - 11 && x > c[0] - 21 && Math.abs(y - c[1]) < 9 ? g + 1.4 : undefined, bakis: { u: [-0.997, 0.08], e: 0.04, d: 17.5 }, yuru: [c[0] - 13, c[1] + 2, c[0] - 10.4, c[1]], 
      serbest: (x, y) => { const [a, b] = q(x, y), Bb = Math.abs(b), k = uzak(a, b); o.icKat = Z; if (a > 4.6 && a < SE.A2 + 1.3 && Bb < 0.5) { o.icKat = a > SE.A2 ? Z + Math.max(0, SE.KO - (a - SE.A2) * 0.35) : g; return true; } if (a > 5.9 && a < SE.A2 + 0.4 && Bb < 4.1) return false; if (k > 6.6) return undefined; if (k > SH_IC) return false; o.icKat = g; return !(a < 2.5 && a > -3); },
      insan: () => [[c[0] - 12.0, c[1] + 5.2, Z, [c[0], c[1]], "dua", o.cep ? "ceketli" : "amca", 1], [...J(3.2, 2.3, 0).slice(0, 2), g, [c[0], c[1]], "dua", "hanim"]],
      ziyaret: () => [
        { yol: [N(4.6, 19.2, 6), N(6.2, 21.4, 3.2), N(8, 23.4, 2)], bak: N(22, 17.6, 5), ad: "Şehzadeler Türbesi", yazi: "Kanûnî Sultan Süleyman, küçük yaşta vefat eden çocukları için yaptırdı. 1522'de yapıldığı ve mimarının Acem Ali olduğu kaydedilir. Yuvarlak kasnağını kabartma bir yazı kuşağı dolanır." },
        { yol: [N(8.6, 20.5, 1.75), N(9.8, 18.6, 1.75)], bak: N(15.4, 19.4, 2.5), ad: "Çini panolar", yazi: "Kapının iki yanında altıgen çinilerden birer pano vardır. Koyu yeşil altıgenler, açık renkli ince çizgilerin arasında petek gibi dizilmiştir. Saçağı dört mermer sütun taşır." },
        { yol: [N(10.4, 17.6, 1.8), J(7, 0, 1.6), J(4.7, 0, 1.6), J(4.45, 0.25, 1.65)], bak: J(-1.4, 0.1, 1.35), ad: "Huzura giriş", yazi: "Burada Şehzade Murad, Şehzade Mahmud ve Şehzade Abdullah yatar. Yavuz Sultan Selim'in kızları Hatice Sultan ile Hafsa Sultan'ın da burada olduğu içerideki levhada yazılıdır." },
        { yol: [J(3.4, 0.3, 1.65), J(3.2, -1.8, 1.65), J(2.9, -2.6, 1.65)], bak: J(-3.2, 1.6, 3), ad: "Gri kalem işi", yazi: "Beyaz duvarlar yalnız gri tonlarla bezenmiştir. Köşelere sütunlar, pencerelerin üstüne yapraklı taçlar, altına askılı kumaşlar boyanmıştır." },
        { yol: [J(3.2, 0.6, 1.6), J(3.0, 0.2, 1.55)], bak: J(-0.8, 0, 12), ad: "Kubbe", yazi: "Kubbenin ortasında gri yapraklı tek bir göbek vardır; eteğini kıvrık dallı bir kuşak çevirir. Kandiller demir çubuklara dizilidir." }
      ] }; },
  "hafsa-sultan": (P, W, o) => { const { N } = o, c = o.M(HA.c[0], HA.c[1]); return { oda: "yok", agac: [["servi", c[0] + 9.6, c[1] - 9.4, 2.1], ["servi", c[0] + 12.4, c[1] - 11, 1.9]], merkez: c, icMerkez: undefined, icCanli: undefined, tepe: 15.6, yari: 8.4, on: [-1, 0], T: (a, b) => [c[0] - a, c[1] - b], yayDar: [-1, 1], bakis: { u: [-0.66, -0.75], e: 0.05, d: 19.5 }, yuru: [c[0] - 13.4, c[1] - 1.5, c[0] - 10.8, c[1]], insan: () => [[c[0] - 12, c[1] - 2, o.Z, [c[0], c[1]], "dua", "hanim", 1]], ziyaret: () => [
      { yol: [N(4.5, -13, 6), [c[0] - 16.6, c[1] - 9.4, o.Z + 1.7]], bak: [c[0], c[1], o.Z + 6.4], ad: "Hafsa Sultan Türbesi", yazi: "Hafsa Sultan, Yavuz Sultan Selim'in hanımı ve Kanûnî Sultan Süleyman'ın annesidir; 19 Mart 1534'te vefat etti. Zamanla yıkılan türbesi sonradan ayağa kaldırıldı." },
      { yol: [N(7.4, -1.6, 1.75), N(8.3, 2.2, 1.75)], bak: N(14, 2.2, 2.6), ad: "Saçak ve nişler", yazi: "Dört mermer sütunlu saçağın altında, kapının iki yanında birer mermer niş vardır. Yandaki türbede bu yerleri çini panolar kaplar. Ziyaret burada, kapının önünde biter." },
      { yol: [N(7.6, 7, 1.8), N(8.2, 9.4, 1.8)], bak: N(18, 12.5, 4.2), ad: "Yan yana iki türbe", yazi: "Kuzeydeki türbe torunlarınındır. İki yapı aynı yöne açılır ve birbirine çok benzer; ayrıldıkları yer kasnaklarıdır." }
    ] }; },
  "servetseza-kadinefendi": (P, W, o) => { const { N } = o, c = o.M(31.1, 20.3); return { oda: "yok", icMalzeme: () => yasli(tonla(amMalzeme(o.cep, "yok"), ["amKum", "haTas"], [0.98, 1.03, 1.17]), { blMermer: { tane: 0.4, liken: 0.34, iz: 0.5, ton: [0.95, 0.95, 0.92], lk: [0.36, 0.36, 0.29] } }), merkez: c, icMerkez: undefined, icCanli: undefined, tepe: 6.1, yari: 4, T: (a, b) => [c[0] + a, c[1] + b], yayDar: [-1, 4], bakis: { u: [-0.17, -0.985], e: 0.1, d: 10.4 }, yuru: [c[0] - 0.8, c[1] - 7, c[0] - 0.9, c[1] - 4.4], insan: () => [[...N(34.9, 20.9, 0).slice(0, 2), o.Z, c, "dua", "hanim", 1]], ziyaret: () => [
      { yol: [N(28, 11, 3), N(29.2, 13.1, 1.75), N(29.4, 13.9, 1.65)], bak: N(31.3, 20.3, 2.6), ad: "Servetseza Kadınefendi Türbesi", yazi: "Servetseza Kadınefendi, Sultan Abdülmecid'in başkadınıdır; 25 Eylül 1878'de vefat etti. Kabri, eşinin türbesinin hemen yanında, altı sütunlu açık bir türbedir." },
      { yol: [N(28.6, 14.6, 1.7), N(29.0, 15.4, 1.65)], bak: N(31.1, 20.3, 1.75), ad: "Açık türbe", yazi: "Sütunların altında kademeli kaidesiyle mermer bir lahit durur. Üstünü demir kaburgalardan yapılmış bir kafes örter; ziyaret çitin dışından yapılır." },
      { yol: [N(28.8, 14.6, 1.7), N(28.5, 14.3, 1.7)], bak: N(31.2, 28.6, 4.9), ad: "Eşinin türbesi", yazi: "Kuzeydeki taş türbe Sultan Abdülmecid'indir. Haziredeki türbelerin en son yapılanıdır." }
    ] }; }
};
const SH_IC = 4.65;
