// NAKŞİDİL VÂLİDE SULTAN TÜRBESİ (Fatih Camii'nin kıble yönü, Fatih/İstanbul, 1817-1818)
// Dayanak: harita sınırı (OpenStreetMap), Commons'taki serbest lisanslı fotoğraflar ve KÜRE Ansiklopedi'deki külliye tarifi. Yükseklikler fotoğraf oranından kestirildi.
// Yerel eksen: P(a,b) a kapının baktığı yön (kuzeydoğu, avlu), b onun solu (kuzeybatı, avlu kapısı ve sebil); h avlu döşemesinden metre. M(x,y) harita koordinatı.
import * as THREE from "three";
import { ccw, temel } from "./yapi.js";
import { yum, cokTorna } from "./bursa-ortak.js";
import { nvMalzeme } from "./naksidil-doku.js";
import { nvIc, nvCanli, SAND } from "./naksidil-ic.js";
import { nvCevre, GU } from "./naksidil-cevre.js";
import { P2, UV, KUR as KUR0, KURK, kar, ters, yayY, cokgen, boru, sove, kursunKubbe, kasa, cubuk, yuz, sekilN, ag, ofset, renk, B } from "./barok-ortak.js";

export const N = 14, AP = 7.4, IA = 6.3, FL = 0.5, T1 = P2 / N, TA = Math.tan(Math.PI / N), RV = AP / Math.cos(Math.PI / N);
export const KUR = renk("#cfc9ba"), MER = renk("#f4eee1"), GRI = renk("#dcd6c8"), TAS = renk("#ece7da"), SIL = renk("#d3ccbd"), CEV = renk("#6e3216"), CEV2 = renk("#8c431e"), PIR = renk("#a88a4c");
const PA = 12.1, PB = 4.6, PK = [-PB, -1.65, 1.65, PB], PW = [1.4, 2.5]; // revak ve pencere ölçüleri
export const uzak = (a, b) => { let m = -1e9; for (let k = 0; k < N; k++) m = Math.max(m, a * Math.cos(k * T1) + b * Math.sin(k * T1)); return m; };

export function naksidil(S, odak) {
  const kay = S.t?.kay || [-9, -38.7], M = (x, y) => [x - kay[0], y - kay[1]], C = M(-12.6, -43.1), u = [0.8159, 0.5782], v = [-u[1], u[0]], P = (a, b) => [C[0] + u[0] * a + v[0] * b, C[1] + u[1] * a + v[1] * b], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * u[0] + Y * u[1], X * v[0] + Y * v[1]]; };
  const Z = S.ham(...P(10, 6)) + 0.1, G = Z + FL, DV = cokgen(N, AP), D = DV.map((q) => P(...q)); let cep = !!S.cep, kat = Z;
  const serbest = (x, y) => {
    const [a, b] = ab(x, y), q = uzak(a, b), Bb = Math.abs(b); kat = Z;
    if (a > IA - 0.5 && a < PA + 0.6 && Bb < 0.62) { kat = a > AP + 0.5 ? Z + 0.16 : G; return true; }
    if (q < IA - 0.3) { kat = G; return !SAND.some(([X, Y, L, W]) => Math.abs(a - X) < L / 2 + 0.45 && Math.abs(b - Y) < W / 2 + 0.42); }
    if (q < AP + 0.9) return false; if (a > 5 && a < PA + 0.6 && Bb < PB + 0.45) { kat = Z + 0.2; return Bb < PB - 0.45 && a < PA - 0.4; }
    return o.cevreSerbest?.(a, b);
  };
  const o = {
    C, merkez: C, yari: 8.4, on: u, P, T: P, ab, G, Z, u, v, kay, M, get cep() { return !!S.cep; }, serbest, get icKat() { return kat; }, set icKat(k) { kat = k; }, icMerkez: C, tepe: 15.4, vakit: "ogle", insanOto: 0, eskiMezar: true,
    yer: (x, y, h) => Z - 0.05 + (h - Z + 0.05) * yum(30, 62, Math.hypot(x - P(12, 6)[0], y - P(12, 6)[1])),
    dolu: [D], alan: [], agac: [], yayDar: [-10, 2], bakis: { u: [-0.985, 0.17], e: 0.12, d: 23.5 }, yuru: [...P(-13.5, 11.5), ...P(-3, 11.6)], engeller: [], icMalzeme: () => nvMalzeme(S.cep), icCanli: (K, sahne) => nvCanli(o, S, K, sahne)
  };
  const W = (a, b, h) => [...P(a, b), Z + h], I = (a, b, h) => [...P(a, b), G + h], Fy = (p, q, g = Z) => yuz(S, P(...p), P(...q), g); o.W = W; o.I = I; o.Fy = Fy;
  nvCevre.hazirla(S, o);
  o.ziyaret = () => [
    { yol: [W(-22, 19, 3), W(-20, 12, 3), W(-18.4, 5, 1.7)], bak: W(-2, 1.5, 6.2), ad: "Nakşidil Vâlide Sultan Türbesi", yazi: "Nakşidil Sultan, Sultan I. Abdülhamid'in hanımı ve Sultan II. Mahmud'un annesidir. 1817'de vefat etti. Türbenin aynı yıl başlanıp bir yıl içinde bittiği kabul edilir." },
    { yol: [W(-15.6, 1.5, 1.8), W(-13.4, -1.6, 1.75)], bak: W(-6.6, -1.2, 5.2), ad: "Dalgalı mermer cephe", yazi: "Caddeye bakan yüzde iki sıra pencere, dalgalanan silmelerin arasına yerleşir. Sütunçelerin üstünde iri kenger yaprakları, oval pencerelerin üstünde kabartma askılar vardır." },
    { yol: [W(-14.4, 9, 1.75), W(-14.8, 17.6, 1.75)], bak: W(-3.4, 20, 3.6), ad: "Sebil", yazi: "Sultan II. Mahmud, 1818 tarihli bu sebili annesinin anısına yaptırdı. Yarım daire biçimindedir ve dört büyük penceresi vardır. Saçak altındaki manzume Yesârîzâde Mustafa İzzet'in hattıdır; okunamadığı için yerine bezeme kondu." },
    { yol: [W(-9.6, 13.2, 1.7), W(-7.2, 11.7, 1.7)], bak: W(-1.2, 11.7, 3.9), ad: "Avlu kapısı", yazi: "Kapının üstünde Mü'minûn sûresinin 61. âyeti yazılıdır: \"İşte onlar hayır işlerine koşarlar ve o uğurda öne geçerler.\" Külliyenin âyet kitabeleri Mustafa Râkım Efendi'nin hattıdır." },
    { yol: [W(-3, 11.7, 1.65), W(2, 11.7, 1.65), W(11, 11.5, 1.8), W(19, 5.5, 1.7)], bak: W(8, 0, 4.6), ad: "Revak", yazi: "Türbenin girişi avluya bakar. Önündeki geniş saçaklı revak mermer sütunlara oturur; tavanı aynalı tonozdur." },
    { yol: [W(14.6, 0.4, 1.7), W(10.6, 0, 1.78)], bak: W(7.4, 0, 3.7), ad: "Türbe kapısı", yazi: "Siyah zeminli kitabede Zümer sûresinin 53. âyetinden bir bölüm yazılıdır: \"Şüphesiz Allah bütün günahları bağışlar. O, çok bağışlayan, çok merhamet edendir.\" Revak tavanını gri tonlu kalem işleri süsler." },
    { yol: [W(8.6, 0, 1.75), I(6, -0.2, 1.6), I(4.6, -0.4, 1.68)], bak: I(-1.6, -0.3, 1.1), ad: "Huzura giriş", yazi: "Nakşidil Sultan burada on dört kişiyle birlikte yatar. Sultan II. Mahmud'u ölümden kurtaran Cevrî Kalfa da aralarındadır. Hangi sandukanın kime ait olduğu fotoğraflardan anlaşılmaz." },
    { yol: [I(4.4, 1.6, 1.7), I(4.3, -0.4, 1.7), I(3.4, -0.38, 1.7)], bak: I(-5.8, 0.6, 5), ad: "Işıklı duvarlar", yazi: "Alt sıradaki pencereler derin mermer nişlerdedir, üstlerinde oval pencereler sıralanır. Üst pencerelerin hizasından kubbenin tepesine kadar her yer siyah, gri ve sarı kalem işiyle kaplıdır." },
    { yol: [I(3.2, -0.38, 1.6), I(1.2, -0.38, 1.6)], bak: I(-1.4, 0, 9.6), ad: "Kubbe", yazi: "Kubbede askılarla birbirine bağlanan kupa desenleri dolaşır. Eteğindeki yazı kuşağı âyettir, ama fotoğraflardan okunamadığı için burada bezemeyle gösterildi. Ortada cam kandilli halka avize asılıdır." }
  ];
  o.insan = () => [[...P(-6.2, 14.4), Z, P(-1, 11.7), "bagli", "hanim", 1], [...P(15.4, 1.6), Z, P(6, 0), "dua", "ceketli"], [...P(5.0, 1.9), G, P(0, 1), "dua", "hanim"]];
  o.yap = () => { cep = !!S.cep; if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => { const [a, b] = ab(x, y); return !(a > -20 && a < 48 && b > -22 && b < 34); }); govde(); ust(); revak(); kapi(); nvCevre(S, o); if (o.oda !== "yok") nvIc(S, o); };

  // i. yüzün düzleminde, merkezden ap uzaktaki nokta; s -1..1 yüzün iki ucu
  const nk = (i, s, ap, h) => { const t = i * T1, c = Math.cos(t), n = Math.sin(t), x = s * TA * ap; return W(ap * c - x * n, ap * n + x * c, h); };
  const dal = (s, a = 0.28, b = 0.76) => 1 - yum(a, b, Math.abs(s));
  // Yüz boyunca dalgalanan silme; L: [çıkıntı, yükseklik]
  const dalga = (ad, i, y, amp, L, r, { ek = 0, n = cep ? 10 : 22, sk = 0.8, f = dal } = {}) => { const Y = S.b(ad), par = ek ? [[-1, -sk, ek], [-sk, sk, 0], [sk, 1, ek]] : [[-1, 1, 0]]; for (const [s0, s1, e] of par) { const m = s1 - s0 > 1 ? n : 1; ag(Y, (k, j) => { const s = s0 + ((s1 - s0) * k) / m; return nk(i, s, AP + L[j][0] + (L[j][0] > 0.02 ? e : 0), y + L[j][1] + amp * f(s)); }, m, L.length - 1, r, (k, j) => [((s0 + ((s1 - s0) * k) / m) * 1.7) / 4 + i * 0.4, j * 0.04]); }
    if (ek) for (const e of [-1, 1]) ag(Y, (k, j) => nk(i, e * sk, AP + L[j][0] + (L[j][0] > 0.02 && (e > 0 ? k : 1 - k) ? ek : 0), y + L[j][1] + amp * f(sk)), 1, L.length - 1, kar(r, 0.9), (k, j) => [k * 0.03, j * 0.04]); };
  const mermer = (F, ad, sh, z, kal, r, kaydir = 0, uv = 0.25) => { const g = new THREE.ExtrudeGeometry(sh, { depth: kal, bevelEnabled: false, curveSegments: 16 }), U = g.attributes.uv; for (let i = 0; i < U.count; i++) U.setXY(i, U.getX(i) + kaydir * 1.37, U.getY(i) + kaydir * 0.61); S.b(ad).geo(g, F.mat(0, 0, z), r, uv); }; o.mermer = mermer;
  const elips = (x, y, a, b, n = 36) => Array.from({ length: n }, (_, i) => [x + a * Math.cos((i / n) * P2), y + b * Math.sin((i / n) * P2)]); o.elips = elips;
  const dort = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; o.dort = dort;
  // Pencere: silmeli mermer çerçeve, dökme demir şebeke, arkada ahşap doğrama ve cam
  function pencere(F, x, w, y, h, dik = 0.24) { const A = yayY(x, w, y, h, dik), D1 = yayY(x, w + 0.4, y - 0.2, h + 0.4, dik); F.sek("nvMermer", sekilN(D1, [ters(A)]), 0, 0.06, MER); boru(S, "nvMermer", F, D1, 0.05, 0.03, GRI, true, 5); boru(S, "nvMermer", F, A, 0.05, 0.02, GRI, true, 4); sove(S, "nvMermer", F, A, 0.06, -0.34, GRI); F.pano("nvSebeke", sekilN(A), 0.0); if (!cep) F.pano("nvSebeke", sekilN(A), -0.025, kar(B, 0.45)); F.pano("blCam", sekilN(A), -0.32, renk("#6d5a48")); for (const e of [-1, 0, 1]) F.kutu("nvAhsap", x + e * (w / 2 - 0.05), y, -0.26, 0.1, h - (e ? w * dik * 0.9 : 0.02), 0.07, CEV); for (const k of [0, 0.27, 0.5, 0.75]) F.kutu("nvAhsap", x, y + h * k, -0.25, w, k === 0.5 ? 0.13 : 0.07, 0.06, CEV2); } o.pencere = pencere;
  // Kenger yaprağı: dilimli kenarlı, ucu öne kıvrık
  function kenger(p, d, y, H, w, r = MER, ad = "nvMermer") { const t = [-d[1], d[0]], n = cep ? 8 : 14, m = cep ? 15 : 25; ag(S.b(ad), (i, j) => { const q = j / m, s = (i / n) * 2 - 1, di = (q * 5 + 0.999) % 1, e = w * (0.8 + 0.5 * Math.sin(q * 2.7)) * (0.56 + 0.44 * di) * (q > 0.8 ? 1 - (q - 0.8) * 3.6 : 1), z = 0.1 + 0.13 * Math.sin(q * 3.1) + 0.2 * Math.max(0, q - 0.66) * 3 * (1 - s * s * 0.5) - 0.1 * s * s + 0.035 * Math.cos(s * 14) * (1 - q * 0.4), h = H * (q - Math.max(0, q - 0.82) * 0.62 * (1 - s * s * 0.4)) + 0.1 * Math.abs(s) ** 1.5 * di * H - 0.04 * Math.abs(s); return [p[0] + t[0] * s * e + d[0] * z, p[1] + t[1] * s * e + d[1] * z, y + h]; }, n, m, (i, j) => kar(r, 0.62 + 0.38 * Math.abs(Math.cos(((i / n) * 2 - 1) * 7)) - (j % (m / 5) === 0 ? 0.16 : 0)), (i, j) => [i / 30, j / 30]); }
  o.kenger = kenger;
  // Sütun: ayaklık, pirinç bilezik, gövde, volütlü başlık. y0 ayaklık dibi, y1 bilezik, y2 başlık altı, y3 başlık üstü
  function sutun(p, t, y0, y1, y2, y3, r, r2 = 1.32) { const c = P(...p), w = [Math.cos(t + Math.atan2(u[1], u[0])), Math.sin(t + Math.atan2(u[1], u[0]))], k = cep ? 12 : 18, q = r / 0.15; S.torna("nvMermer", c, [[r * 1.3, Z + y1 - 0.05], [r * 1.3, Z + y1]], k, MER); S.torna("blAltin", c, [[r * 1.1, Z + y1], [r * 1.32, Z + y1 + 0.03 * q], [r * 1.12, Z + y1 + 0.07 * q]], k, PIR); S.torna("nvMermer", c, [[r, Z + y1 + 0.06], [r * 0.99, Z + (y1 + y2) / 2], [r * 0.88, Z + y2]], k, MER, 0.4, 0.25); S.torna("blAltin", c, [[r * 0.9, Z + y2 - 0.05 * q], [r * 1.06, Z + y2 - 0.02 * q], [r * 0.9, Z + y2 + 0.01 * q]], k, PIR);
    const h = y3 - y2; S.torna("nvMermer", c, [[r * 0.9, Z + y2], [r * 0.98, Z + y2 + h * 0.3], [r * 1.22, Z + y2 + h * 0.58], [r * 1.3, Z + y2 + h * 0.74]], k, MER); for (const e of [-1, 1]) for (const f of [-1, 1]) { const s = [c[0] + (w[0] * e - w[1] * f) * r * 0.98, c[1] + (w[1] * e + w[0] * f) * r * 0.98]; cubuk(S, "nvMermer", [s[0] - w[0] * 0.07 * q * e, s[1] - w[1] * 0.07 * q * e, Z + y2 + h * 0.62], [s[0] + w[0] * 0.05 * q * e, s[1] + w[1] * 0.05 * q * e, Z + y2 + h * 0.62], 0.075 * q, GRI, 9); } if (!cep) for (let i = 0; i < 10; i++) { const g = (i / 10) * P2, d = [Math.cos(g), Math.sin(g)]; cubuk(S, "nvMermer", [c[0] + d[0] * r * 0.92, c[1] + d[1] * r * 0.92, Z + y2 + h * 0.08], [c[0] + d[0] * r * 1.12, c[1] + d[1] * r * 1.12, Z + y2 + h * 0.46], 0.022 * q, GRI, 4); }
    S.kutu("nvMermer", c, w, Z + y2 + h * 0.74, r * 2.9, r * 2.9, h * 0.14, MER); S.kutu("nvMermer", c, w, Z + y2 + h * 0.86, r * 3.2, r * 3.2, h * 0.14, GRI); void r2; if (y0 !== null) { const H = y1 - y0 - 0.05, a = r * 1.75; cokTorna(S, "nvMermer", c, [[1.5, 0], [1.5, 0.1], [1.22, 0.15], [1.42, 0.32], [1.36, 0.45], [1.05, 0.68], [1.0, 0.82], [1.3, 0.88], [1.35, 1]].map(([x, h2]) => [x * a, Z + y0 + H * h2]), 4, t + Math.atan2(u[1], u[0]) + Math.PI / 4, MER); S.kutu("nvMermer", c, w, Z + y1 - 0.06, a * 2, a * 2, 0.02, MER); } }
  o.sutun = sutun;

  const SM = [[0, 0], [0.05, 0], [0.05, 0.1], [0.12, 0.14], [0.14, 0.24], [0.24, 0.3], [0.28, 0.38], [0.28, 0.46], [0, 0.52]], SU = [[0, -0.06], [0.06, -0.06], [0.06, 0.05], [0.13, 0.07], [0.13, 0.2], [0.24, 0.24], [0.26, 0.38], [0.4, 0.42], [0.42, 0.56], [0.56, 0.6], [0.58, 0.74], [0.02, 0.86]];
  const caddede = (i) => i >= 4 && i <= 10;
  function govde() {
    temel(S, "nvMermer", ofset(D, 0.85), Z + 0.14, GRI); S.b("nvMermer").duz(ofset(D, 0.85), null, Z + 0.16, GRI); S.silme("nvMermer", D, Z + 0.15, 0.17, 0.5, GRI);
    for (let i = 0; i < N; i++) {
      const F = Fy(DV[i], DV[(i + 1) % N]), l = F.l / 2, cad = caddede(i), rev = i === 0 || i === 1 || i === 13, ad = cad || rev ? "nvMermer" : "blTas", r = kar(cad || rev ? MER : TAS, 0.96 + 0.05 * Math.sin(i * 2.6)), s2 = cad || rev ? GRI : SIL;
      const L = i ? [ters(yayY(0, PW[0], 1.42, PW[1], 0.24))] : [ters(yayY(0, 1.78, FL + 0.001, 2.9, 0.36))]; if (cad) L.push(ters(elips(0, 6.35, 0.56, 0.92)));
      mermer(F, ad, sekilN(dort(-l, l, -0.3, rev ? 4.7 : 8.5), L), -0.35, 0.35, r, i * 1.3); if (rev) mermer(F, "blTas", sekilN(dort(-l, l, 4.7, 8.5)), -0.35, 0.35, TAS, i);
      // Kaide silmeleri ve taban kuşağı
      if (i) dalga(ad, i, 0.32, 0, [[0, 0], [0.2, 0], [0.2, 0.1], [0.1, 0.18], [0, 0.2]], s2, { n: 1 }); if (i) dalga(ad, i, 1.18, 0, [[0, -0.05], [0.07, 0], [0.12, 0.06], [0.12, 0.14], [0, 0.18]], s2, { n: 1 }); else for (const e of [-1, 1]) { F.kutu(ad, e * (l + 1.15) / 2, 1.18, 0.05, l - 1.15, 0.16, 0.1, s2); F.kutu(ad, e * (l + 1.15) / 2, 0.32, 0.07, l - 1.15, 0.18, 0.14, s2); }
      if (i) pencere(F, 0, PW[0], 1.42, PW[1]); if (cad) { boru(S, "nvMermer", F, [[-1.2, 1.4], [-1.2, 3.75], ...yayY(0, 2.4, 0, 4.42, 0.26).slice(1, -1).reverse(), [1.2, 3.75], [1.2, 1.4]], 0.0, 0.035, GRI, false, 5); }
      // İki dalgalı silme
      dalga(ad, i, 4.3, i ? 0.42 : 0.62, SM, i % 2 ? r : kar(r, 0.98), { ek: 0.06 }); dalga(ad, i, 8.02, 0.34, SU, r, { ek: 0.13, sk: 0.78 }); dalga("kursun", i, 8.87, 0.34, [[0, 0], [0.56, -0.09], [0.56, -0.02], [-0.1, 0.12]], KUR, { ek: 0.13, sk: 0.78 });
      // Üst kat payeleri
      for (const s of [-1, 1]) { F.kutu(ad, s * (l - 0.19), 4.8, 0.03, 0.4, 3.2, 0.1, r); F.kutu(ad, s * (l - 0.19), 5.0, 0.04, 0.24, 2.8, 0.1, s2); if (!cad && !rev) { F.kutu(ad, s * (l - 0.18), 0.5, 0.03, 0.38, 3.8, 0.12, r); F.kutu(ad, s * (l - 0.18), 3.9, 0.05, 0.42, 0.14, 0.16, s2); F.kutu(ad, s * (l - 0.18), 4.12, 0.07, 0.46, 0.18, 0.2, s2); } }
      if (cad) oval(F, i);
    }
    // Sütunçeler ve üstlerindeki kenger yaprakları: cadde cephesinde ve revakın içinde
    for (const k of [4, 5, 6, 7, 8, 9, 10, 11, 0, 1, 2, 13]) { const t = (k - 0.5) * T1, d = [Math.cos(t), Math.sin(t)], p = d.map((q) => q * (RV + 0.13)), w = P(d[0], d[1]).map((q, j) => q - C[j]); sutun(p, t, 0.32, 1.38, 3.72, 4.26, 0.15); const e = P(...d.map((q) => q * (RV + 0.1))); S.kutu("nvMermer", e, w, Z + 4.26, 0.52, 0.56, 0.36, MER); S.kutu("nvMermer", e, w, Z + 4.62, 0.62, 0.68, 0.12, GRI); if (k > 3 && k < 12) kenger(P(...d.map((q) => q * (RV + 0.04))), w, Z + 4.72, 1.22, 0.3); }
  }
  // Oval pencere: çelenkli çerçeve, demir göbek, fiyonklu askılar
  function oval(F, i) {
    const y = 6.35, E = elips(0, y, 0.56, 0.92); F.sek("nvMermer", sekilN(elips(0, y, 0.78, 1.14), [ters(E)]), 0, 0.05, MER); boru(S, "nvMermer", F, elips(0, y, 0.75, 1.11, cep ? 24 : 36), 0.05, 0.045, MER, true, 5); boru(S, "nvMermer", F, elips(0, y, 0.6, 0.96, cep ? 24 : 36), 0.05, 0.028, GRI, true, 5); sove(S, "nvMermer", F, E, 0.05, -0.34, GRI); F.pano("nvOval", sekilN(E), -0.06); if (!cep) F.pano("nvOval", sekilN(E), -0.085, kar(B, 0.45)); F.pano("blCam", sekilN(E), -0.32, renk("#aab4bb"));
    const n = cep ? 6 : 12; for (const s of [-1, 1]) { for (let q = 0; q < (cep ? 2 : 4); q++) boru(S, "nvMermer", F, Array.from({ length: n + 1 }, (_, k) => { const t = k / n; return [s * (0.08 + 0.86 * t), 7.72 + 0.03 * t - (0.2 + q * 0.055) * Math.sin(t * Math.PI) - q * 0.012]; }), 0.035 + q * 0.008, 0.026, q % 2 ? GRI : MER, false, 4); for (const [a, b] of [[0.13, 0.1], [0.12, -0.08]]) boru(S, "nvMermer", F, elips(s * (0.95 + a * 0.4), 7.78 + b * 0.4, 0.09, 0.05, 9), 0.05, 0.018, MER, true, 4); boru(S, "nvMermer", F, elips(s * 0.12, 7.84, 0.11, 0.055, 9), 0.06, 0.02, MER, true, 4);
      boru(S, "nvMermer", F, Array.from({ length: n + 3 }, (_, k) => { const t = k / (n + 2); return [s * (1.0 - 0.05 * Math.sin(t * 16) * (0.4 + t)), 7.72 - 1.5 * t]; }), 0.03, 0.024, MER, false, 4); boru(S, "nvMermer", F, [[s * 1.04, 7.68], [s * 1.1, 7.2], [s * 1.04, 6.7]], 0.025, 0.02, GRI, false, 4); } boru(S, "nvMermer", F, [[0, 7.8], [0.05, 7.68], [-0.04, 7.58], [0.03, 7.5]], 0.05, 0.03, MER, false, 5); void i;
  }

  /* ---- Kasnak, payandalar, kubbe ---- */
  function ust() {
    const m = cep ? 4 : 10, ks = (j) => { const q = j / m; return [AP + 0.42 - 1.28 * yum(0, 1, q) ** 0.8, 8.92 + 1.72 * q]; }; for (let i = 0; i < N; i++) { ag(S.b("kursun"), (k, j) => nk(i, k / 6 - 1, ...((q) => [q[0], q[1] + 0.3 * dal(k / 6 - 1) * (1 - j / m) ** 2])(ks(j))), 12, m, (k, j) => kar(KUR, 0.86 + 0.12 * (j / m)), (k, j) => [k / 5, j / 6]); if (!cep) for (const s of [-0.34, 0, 0.34]) { let e = null; for (let j = 0; j <= m; j += 2) { const q = ks(j), z = nk(i, s, q[0] + 0.02, q[1] + 0.3 * dal(s) * (1 - j / m) ** 2); if (e) cubuk(S, "kursun", e, z, 0.022, KUR, 4); e = z; } } }
    const R1 = AP - 0.86, D2 = cokgen(N, R1).map((q) => P(...q)); for (const [y, h, d, c] of [[10.56, 0.14, 0.06, TAS], [10.7, 0.12, 0.16, SIL], [10.82, 0.12, 0.28, SIL]]) S.silme("blTas", D2, Z + y, h, d, c); S.silme("kursun", D2, Z + 10.94, 0.06, 0.36, KURK); S.b("kursun").duz(ofset(D2, 0.34), [ters(Array.from({ length: 48 }, (_, i) => P(5.96 * Math.cos((i / 48) * P2), 5.96 * Math.sin((i / 48) * P2))))], Z + 10.99, KUR);
    for (let k = 0; k < N; k++) { const t = (k - 0.5) * T1, d = [Math.cos(t), Math.sin(t)], e = [-d[1], d[0]], w = P(...d).map((q, j) => q - C[j]), pr = [[8.0, 8.96, 0.54], [8.03, 9.14, 0.55], [7.93, 9.4, 0.53], [7.72, 9.72, 0.47], [7.54, 10.05, 0.42], [7.46, 10.36, 0.4], [7.46, 10.62, 0.41]], nq = (s, z, j) => W(d[0] * z + e[0] * s * pr[j][2], d[1] * z + e[1] * s * pr[j][2], pr[j][1]); ag(S.b("blTas"), (i, j) => nq(i - 1, pr[j][0], j), 2, 6, (i, j) => kar(TAS, j < 2 ? 0.86 : 0.98), (i, j) => [i * 0.12 + k * 0.3, j * 0.09]); for (const s of [-1, 1]) ag(S.b("blTas"), (i, j) => nq(s, pr[j][0] - i * 0.9, j), 1, 6, kar(TAS, 0.9), (i, j) => [i * 0.2, j * 0.09]);
      const c = P(...d.map((q) => q * 7.0)); S.kutu("blTas", c, w, Z + 10.56, 0.9, 0.9, 0.16, TAS); S.kutu("blTas", c, w, Z + 10.72, 1.04, 1.06, 0.12, SIL); S.kutu("blTas", c, w, Z + 10.84, 1.2, 1.24, 0.12, SIL); S.kutu("kursun", c, w, Z + 10.96, 1.3, 1.34, 0.06, KURK);
      S.torna("nvMermer", P(...d.map((q) => q * 6.95)), [[0.28, 11.0], [0.26, 11.08], [0.11, 11.18], [0.1, 11.24], [0.24, 11.4], [0.29, 11.56], [0.27, 11.68], [0.12, 11.8], [0.1, 11.84], [0.075, 11.92], [0.01, 12.0]].map(([q, h]) => [q, Z + h]), cep ? 8 : 12, kar(GRI, 0.93)); }
    // Basık, geniş kaburgalı kurşun kubbe
    const R = 6.55, HK = 3.95, y = Z + 10.98; S.torna("kursun", C, [[R + 0.16, y], [R + 0.1, y + 0.12], [R, y + 0.16]], 56, KUR); kursunKubbe(S, C, y + 0.08, R, HK, { nk: cep ? 28 : 42, n: 56, al: 0, r: KUR, kal: 0.02 }); for (let k = 0; k < N; k++) { const t = (k - 0.5) * T1; ag(S.b("kursun"), (i, j) => { const e = (j / 12) * 1.46, w = [-0.3, -0.24, 0.24, 0.3][i] * (0.3 + 0.7 * Math.cos(e)), q = R * Math.cos(e) + (i % 3 ? 0.09 : -0.02), x = Math.cos(t) * q - Math.sin(t) * w, z = Math.sin(t) * q + Math.cos(t) * w; return W(x, z, 11.06 + (HK + (i % 3 ? 0.07 : 0)) * Math.sin(e)); }, 3, 12, kar(KURK, 1.35), (i, j) => [i / 6, j / 3]); }
    S.torna("blAltin", C, [[0.5, y + HK + 0.02], [0.42, y + HK + 0.16], [0.16, y + HK + 0.24]], 16); S.alem(C, y + HK + 0.16, 1.3);
  }

  /* ---- Revak ---- */
  function revak() {
    // Zemin: alçak basamak, iki yanda yükseltilmiş mermer sekiler
    kasa(S, "nvMermer", W, 6.6, PA + 1.0, -PB - 0.95, PB + 0.95, -0.4, 0.09, GRI); kasa(S, "nvMermer", W, 6.6, PA + 0.62, -PB - 0.55, PB + 0.55, -0.3, 0.16, MER); for (const s of [-1, 1]) kasa(S, "nvMermer", W, 6.4, PA - 0.25, s > 0 ? 1.45 : -PB + 0.2, s > 0 ? PB - 0.2 : -1.45, 0, 0.36, GRI); kasa(S, "nvMermer", W, 6.7, 8.05, -1.5, 1.5, 0, 0.34, GRI); kasa(S, "nvMermer", W, 5.9, 7.62, -1.2, 1.2, 0, FL, MER);
    const kol = [...PK.map((b) => [PA, b]), [9.35, -PB], [9.35, PB]]; for (const p of kol) sutun(p, 0, 0.14, 1.08, 3.86, 4.44, 0.205);
    // Kemerli mermer cepheler; iç yüzleri kalem işi
    const cephe = (F, xs, uc) => { const y0 = 4.44, y1 = 6.32, L = [[xs[0] - uc, y0]], A = []; for (let k = 1; k < xs.length; k++) { const x = (xs[k - 1] + xs[k]) / 2, w = xs[k] - xs[k - 1] - 0.56, a = yayY(x, w, y0, w > 2.6 ? 1.24 : 1.08, 0.42, 18).slice(1, -1); A.push(a); L.push(...ters(a)); } L.push([xs.at(-1) + uc, y0], [xs.at(-1) + uc, y1], [xs[0] - uc, y1]); mermer(F, "nvMermer", sekilN(L), -0.24, 0.48, MER, xs.length); F.yuzey("nvKalem", sekilN(L), -0.25, 0.5); A.forEach((a, k) => { boru(S, "nvMermer", F, a, 0.24, 0.045, MER, false, 5); boru(S, "nvMermer", F, a.map(([x, y]) => [(x - (xs[k] + xs[k + 1]) / 2) * 1.11 + (xs[k] + xs[k + 1]) / 2, y0 + (y - y0) * 1.12]), 0.24, 0.018, GRI, false, 4); sove(S, "nvKalem", F, a.map(([x, y]) => [x, y - 0.012]), 0.14, -0.2, renk("#e8e2d2"), a.length - 1); const X0 = xs[k] + 0.2, X1 = xs[k + 1] - 0.2; boru(S, "nvMermer", F, Array.from({ length: 17 }, (_, j) => { const s = (j / 16) * 2 - 1; return [(X0 + X1) / 2 + (s * (X1 - X0)) / 2, 5.62 + 0.3 * dal(s, 0.1, 0.85)]; }), 0.25, 0.04, GRI, false, 5); cubuk(S, "demir", F.V(xs[k] + 0.2, 4.5, 0), F.V(xs[k + 1] - 0.2, 4.5, 0), 0.035, renk("#2c4a3c"), 5); }); for (const x of xs) { F.kutu("nvMermer", x, y0, 0.05, 0.5, 1.86, 0.52, MER); F.kutu("nvMermer", x, 5.6, 0.05, 0.56, 0.08, 0.6, GRI); F.kutu("nvMermer", x, 6.14, 0.06, 0.6, 0.18, 0.66, MER); } const lx = xs.at(-1) - xs[0] + 2 * uc; F.kutu("nvMermer", (xs[0] + xs.at(-1)) / 2, 6.16, 0.03, lx, 0.1, 0.56, GRI); F.kutu("nvMermer", (xs[0] + xs.at(-1)) / 2, 6.26, 0.05, lx, 0.1, 0.66, MER); };
    cephe(Fy([PA, -PB], [PA, PB]), PK, 0.25); const a0 = 6.15, om = (a0 + PA) / 2, h = (PA - a0) / 2; cephe(Fy([PA, PB], [a0, PB]), [-h, om - 9.35 + 0 * h, h].map((x, i) => (i === 1 ? PA - 9.35 - h : x)), 0.24); cephe(Fy([a0, -PB], [PA, -PB]), [-h, 9.35 - a0 - h, h], 0.24);
    // Mermer korkuluk: orta göz açık
    for (const [p, q] of [[[PA, -PB], [PA, -1.65]], [[PA, 1.65], [PA, PB]], [[PA, PB], [9.35, PB]], [[9.35, PB], [6.7, PB]], [[9.35, -PB], [PA, -PB]], [[6.7, -PB], [9.35, -PB]]]) { const F = Fy(p, q); F.kutu("nvMermer", 0, 0.14, 0, F.l, 0.12, 0.42, GRI); F.kutu("nvMermer", 0, 0.24, 0, F.l, 0.72, 0.26, MER); F.kutu("nvMermer", 0, 0.95, 0, F.l, 0.12, 0.38, GRI); F.kutu("nvMermer", 0, 0.36, 0.02, F.l - 0.9, 0.46, 0.27, GRI); }
    // Aynalı tonoz: kenardan yükselip ortada düzleşen tavan
    const x0 = 6.35, x1 = PA - 0.2, yb = PB - 0.2, n = cep ? 20 : 32, m = cep ? 12 : 18; ag(S.b("nvTavan"), (i, j) => { const b = -yb + (2 * yb * i) / n, a = x0 + ((x1 - x0) * j) / m, d = Math.min(yb - Math.abs(b), x1 - a, a - x0 + 0.05); return W(a, b, 5.5 + 0.98 * Math.sin(Math.min(1, d / 1.45) * 1.5708)); }, n, m, renk("#fffdf8"), (i, j) => [i / n, j / m]);
    for (const i of [0, 1, 13]) { const F = Fy(DV[i], DV[(i + 1) % N]), l = F.l / 2; F.yuzey("nvKalem", sekilN(dort(-l, l, 4.75, 6.35)), 0.02, 0.5, renk("#e9e4d8")); boru(S, "nvMermer", F, yayY(0, 2.5, 4.6, 1.5, 0.45).slice(1, -1), 0.03, 0.06, GRI, false, 5); }
    // Geniş saçak: sıvalı düz alt yüz, kurşun kenar, yayvan çatı
    const EA = PA + 1.75, EB = PB + 1.75, ic = (b) => { let e = 9; for (let k = -3; k <= 3; k++) { const t = k * T1; e = Math.min(e, (AP - 0.4 - b * Math.sin(t)) / Math.cos(t)); } return e; }, K = 24, Lk = [...Array.from({ length: K + 1 }, (_, i) => { const b = -EB + (2 * EB * i) / K; return [ic(b), b]; })], pl = [[EA, -EB], [EA, EB], ...ters(Lk)]; S.b("nvSiva").duz(ccw(pl.map((q) => P(...q))), [ters(ccw([[6.9, -PB], [PA, -PB], [PA, PB], [6.9, PB]].map((q) => P(...q))))], Z + 6.36, B);
    for (const [p, q] of [[[EA, -EB], [EA, EB]], [[EA, EB], Lk[K]], [Lk[0], [EA, -EB]]]) { S.b("kursun").dort(W(...p, 6.33), W(...q, 6.33), W(...q, 6.56), W(...p, 6.56), [0, 0, 3, 0, 3, 0.1, 0, 0.1], KURK); cubuk(S, "kursun", W(...p, 6.56), W(...q, 6.56), 0.05, KURK, 5); } const nb = cep ? 24 : 36, na = cep ? 14 : 20, ytop = (a, b) => { const d = Math.min(EB - Math.abs(b), EA - a), k = Math.min(EB - 1.9 - Math.abs(b), EA - 1.9 - a, 9); return 6.56 + 0.5 * Math.min(1, d / 1.9) + (k > 0 ? 0.85 * Math.sin(Math.min(1, k / 2.6) * 1.5708) : 0); }; ag(S.b("kursun"), (i, j) => { const b = -EB + (2 * EB * i) / nb, s = ic(b), a = s + ((EA - s) * j) / na; return W(a, b, ytop(a, b)); }, nb, na, KUR, (i, j) => [i / 5, j / 5]);
    for (let i = 1; i < 14; i++) { const b = -EB + (2 * EB * i) / 14; let e = null; for (let j = 0; j <= 8; j++) { const a = EA - (EA - Math.max(ic(b), 7)) * (j / 8), z = W(a, b, ytop(a, b) + 0.015); if (e) cubuk(S, "kursun", e, z, 0.024, KUR, 3); e = z; } } S.alem(P(9.6, 0), Z + ytop(9.6, 0) - 0.08, 0.66);
    // Sütuna asılı Türk bayrağı
    { const c = P(PA + 0.35, 1.3), F = { V: (x, y, z) => [c[0] + v[0] * x + u[0] * z, c[1] + v[1] * x + u[1] * z, Z + y] }, al = renk("#c4161c"), q = (x, y, z) => F.V(x * 0.94 - y * 0.12, 4.05 - y - x * 0.24, 0.05 * Math.sin(x * 9 + y * 3) + z); ag(S.b("blDuz"), (i, j) => q((i / 10) * 1.05, (j / 6) * 0.7, 0), 10, 6, al); const hl = (r, X, Y, z, cc) => { const k = 20, O = q(X, Y, z); for (let i = 0; i < k; i++) { const a = (i / k) * P2, b = ((i + 1) / k) * P2; S.b("blDuz").dort(O, q(X + r * Math.cos(a), Y + r * Math.sin(a), z), q(X + r * Math.cos(b), Y + r * Math.sin(b), z), q(X + r * Math.cos(b), Y + r * Math.sin(b), z), UV, cc); } }; for (const s of [1, -1]) { hl(0.18, 0.38, 0.35, 0.02 * s, B); hl(0.145, 0.425, 0.35, 0.04 * s, al); for (let i = 0; i < 5; i++) { const t = Math.PI + (i / 5) * P2, w = (r, a) => q(0.61 + r * Math.cos(a), 0.35 + r * Math.sin(a), 0.05 * s); S.b("blDuz").dort(w(0, 0), w(0.036, t - 0.628), w(0.09, t), w(0.036, t + 0.628), UV, B); } } }
  }
  // Türbe kapısı: silmeli mermer söve, kemerli siyah kitabe, içe açılmış ceviz kanatlar
  function kapi() {
    const F = Fy(DV[0], DV[1]), K = yayY(0, 1.78, FL + 0.001, 2.9, 0.36), D1 = yayY(0, 2.3, FL + 0.001, 3.2, 0.36); F.sek("nvMermer", sekilN(D1, [ters(K)]), 0, 0.09, MER); boru(S, "nvMermer", F, D1.slice(1, -1), 0.09, 0.035, GRI, false, 5); boru(S, "nvMermer", F, K.slice(1, -1), 0.09, 0.025, GRI, false, 4); sove(S, "nvMermer", F, K, 0.09, -1.1, GRI, K.length - 1);
    const L = [[-0.98, 3.84], [0.98, 3.84], [0.98, 4.18], [0.72, 4.42], [0.45, 4.62], [0.2, 4.72], [0, 4.75], [-0.2, 4.72], [-0.45, 4.62], [-0.72, 4.42], [-0.98, 4.18]]; o.levha(F, "nvYazi", L, 0.05, [0.02, 1 - 838 / 1024, 0.98, 1 - 560 / 1024]); boru(S, "blAltin", F, L, 0.055, 0.02, PIR, true, 4); boru(S, "nvMermer", F, L.map(([x, y]) => [x * 1.07, 4.28 + (y - 4.28) * 1.1]), 0.06, 0.05, MER, true, 5);
    for (const s of [-1, 1]) { const V = (x, y, h) => W(AP - 0.98 - x, s * (0.85 - y), h); kanat(V, 0.86, FL, 2.62, s); }
  }
  // Ceviz kapı kanadı: üç gözlü, aslan başlı halka
  function kanat(V, w, y0, h, s, ad = "nvAhsap") { kasa(S, ad, V, 0, w, 0, 0.07, y0 + 0.01, y0 + h, CEV); for (const [a, b] of [[0.05, 0.22], [0.3, 0.72], [0.8, 0.95]]) for (const [p, q] of [[0.1, 0.46], [0.54, 0.9]]) kasa(S, ad, V, w * p, w * q, 0.05, 0.1, y0 + h * a, y0 + h * b, CEV2); for (const y of [0.26, 0.76]) kasa(S, ad, V, 0.02, w - 0.02, 0.05, 0.11, y0 + h * y - 0.03, y0 + h * y + 0.03, CEV2); for (let k = 0; k < 10; k++) { const e = (t) => V(w * 0.8 + 0.07 * Math.cos(t), 0.14, y0 + h * 0.47 + 0.07 * Math.sin(t)); cubuk(S, "blAltin", e((k / 10) * P2), e(((k + 1) / 10) * P2), 0.012, renk("#6d5a35"), 4); } void s; } o.kanat = kanat;
  if (odak) Object.assign(o, odak(o));
  return o;
}

/* Avlunun arkasındaki Gülüstü Kadınefendi Türbesi: aynı sahne, kendi merkezinden; içinin fotoğrafı yoktur */
export const NV_ODAK = {
  "gulustu-kadinefendi": (o) => { const { P, W } = o, [a, b] = GU.c, c = P(a, b); return { oda: "yok", merkez: c, icMerkez: undefined, icCanli: undefined, tepe: 13, yari: 6.4, on: o.u.map((q) => -q), T: (x, y) => P(a + x, b + y), yayDar: [-6, 1], bakis: { u: [-0.23, -0.973], e: 0.11, d: 18.8 }, yuru: [...P(a - 12, b - 1), ...P(a - 7, b)], insan: () => [[...P(a - 9.6, b - 1.6), o.Z, c, "dua", "hanim", 1]], ziyaret: () => [
    { yol: [W(a - 17, b - 9, 6.5), W(a - 14.5, b - 6, 3), W(a - 13, b - 3.4, 2)], bak: W(a, b, 4.9), ad: "Gülüstü Kadınefendi Türbesi", yazi: "Gülüstü Kadınefendi, Sultan Abdülmecid'in hanımı ve son padişah Vahdeddin'in annesidir. Mayıs 1861'de vefat etti." },
    { yol: [W(a - 12.4, b - 6.5, 1.75), W(a - 11.4, b - 4.6, 1.7)], bak: W(a - 3, b - 0.4, 4.3), ad: "Yuvarlak türbe", yazi: "Yapının cephesi, 2018'deki onarım sırasında çevresine gerilen örtünün üstündeki resme bakılarak çizildi. İki sıra kemerli penceresi ve kurşun kubbesi vardır. İçinin serbest fotoğrafı bulunmadığından ziyaret burada biter." },
    { yol: [W(a - 12.2, b - 8, 1.8), W(a - 14, b - 11.5, 1.8)], bak: W(4, 1, 6.4), ad: "Komşusu", yazi: "Avlunun öbür ucunda Nakşidil Vâlide Sultan Türbesi görünür. Kaynaklarda Gülüstü Kadınefendi'nin kabri için iki ayrı yer söylenir; hangisi olduğu kesin değildir." }
  ] }; }
};
