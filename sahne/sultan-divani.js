// SULTAN DÎVÂNÎ MEVLEVÎ TÜRBE CAMİİ (Afyonkarahisar Mevlevîhânesi): 1905-1908 yapısı kesme taş semâhane, piramit külahlı kapalı son cemaat yeri, yivli minare.
// Dayanak: OpenStreetMap sınırı, KÜRE Ansiklopedi'deki mimari tarif, Commons'taki seksen fotoğraf (Dosseman, Görkem Yavuz; CC BY-SA 4.0). Yükseklikler fotoğraftan oranlandı.
// K(a, b): a doğuya, b kuzeye (kıble duvarı b = 0). h: kuzeydeki avludan metre.
import * as THREE from "three";
import { renk, B, ccw } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { yuz, yum, sekilN } from "./bursa-ortak.js";
import { tasDuvar, profil, ag } from "./uc-kumbetler-orgu.js";
import { sdMalzeme, ANA, SON, KAT, HL, GN, KD, SC, MN, KP, IK, GOZ, R, kar, PI2 } from "./sultan-divani-doku.js";
import { sdIc, sdCanli, SANDUKA, SULTAN } from "./sultan-divani-ic.js";
import { sdCevre } from "./sultan-divani-cevre.js";

const PI = Math.PI, UX = 0.9981, UY = 0.061, KOSE = [44.6, -33.7];
export const MRD = { b0: 32.6, b1: 38.8, a0: 18.4, a1: 23.4, n: 16 }; // avludan çıkan merdiven (güneye yükselir)

const KUBE = [[5.15, 4.9, 0], [12.65, 4.9, 0], [21.2, 4.7, 0], [21.2, 12.9, 1], [20.9, 21.2, 1]]; // küçük kubbeler: a, b, kasnak

export function sultanDivani(S) {
  const kay = S.t?.kay || [37.2, 17.1], K = (a, b) => [KOSE[0] + a * UX - b * UY - kay[0], KOSE[1] + a * UY + b * UX - kay[1]], ab = (x, y) => { const X = x + kay[0] - KOSE[0], Y = y + kay[1] - KOSE[1]; return [X * UX + Y * UY, -X * UY + Y * UX]; }, u = [UX, UY], v = [-UY, UX];
  const g = S.ham(...K(12, 42)), r = rasgele(1908), cep = !!S.cep, Y = (ad) => S.b(ad), sec = (L, z = r) => L[(z() * L.length) | 0], w = (a, b, h) => [...K(a, b), g + h], wi = (a, b, h) => [...K(a, b), g + KAT + h];
  const dk = (a0, a1, b0, b1) => ccw([K(a0, b0), K(a1, b0), K(a1, b1), K(a0, b1)]), ic = (a, b, q, d = 0) => a > q.a0 - d && a < q.a1 + d && b > q.b0 - d && b < q.b1 + d;
  // Arazi: batıdaki sokak güneye doğru tırmanır; kıble tarafı ve doğudaki bahçe yukarıda, kuzeydeki avlu aşağıdadır
  const sokak = (b) => Math.max(-2.4, Math.min(3.15, (3.15 * (37 - b)) / 38)), zemin = (a, b) => { if (a < -0.6) return sokak(b); if (b < 0) return 3.15; if (b > MRD.b1) return 0; if (a > 25.6 || b > 25) return a > MRD.a1 ? KAT - 0.15 - (KAT - 0.15) * yum(31, 38.8, b) : b > 33.2 && a < MRD.a0 ? 0 : KAT - 0.12 - (KAT - 0.12) * Math.max(0, (b - MRD.b0) / (MRD.b1 - MRD.b0)); return 0.6; };
  const yer = (x, y, h) => { if (Math.abs(x) > 130 || Math.abs(y) > 130) return h; const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, -6 - a, a - 36), Math.max(0, -7 - b, b - 50)); return d > 26 ? h : g + zemin(a, b) + (h - g - zemin(a, b)) * yum(0, 26, d); };
  let kat = g; const serbest = (x, y) => {
    const [a, b] = ab(x, y); kat = S.h(x, y); if (a < -9 || a > 40 || b < -10 || b > 52) return;
    const iceri = (q, d = 0.35) => ic(a, b, q, -d);
    if (ic(a, b, { a0: -0.6, a1: 26.2, b0: -0.6, b1: SON.b1 + 0.6 })) {
      kat = g + KAT; if (Math.abs(b - KP.b) < 0.55 && a > 16.4 && a < 18.9) return true; if (Math.abs(a - IK.a) < 0.55 && b > 24.2 && b < 27.2) return true; if (iceri(SC)) return true;
      if (iceri(HL) || iceri(GN) || (a > 2.4 && a < 15.4 && b > 8 && b < 10.4)) return !SANDUKA.some((s) => Math.abs(a - s.a) < s.L / 2 + 0.25 && Math.abs(b - s.b) < s.W / 2 + 0.2);
      if (a < SON.a1 + 0.3 || b < 26.4) return false;
    }
    if (a > MRD.a0 && a < MRD.a1 && b > 25.9 && b < MRD.b1) { kat = g + (b < MRD.b0 ? KAT : KAT - (KAT / MRD.n) * Math.ceil(((b - MRD.b0) / (MRD.b1 - MRD.b0)) * MRD.n)); return true; } kat = S.h(x, y);
  };
  // Kat bilgisi olmayan komşular: mahalle bir iki katlı eski evlerden oluşur (kaleden çekilen fotoğraflar)
  for (const b of S.binalar || []) { if (b.h || b.kat > 9 || /cami|turbe|minare|kilise/.test(b.tur || "") || b.minare || b.A > 700) continue; const [a, q] = ab(...b.m), d = Math.hypot(a - 12, q - 20); if (d > 210) continue; b.tur = "tarihi"; b.kat = b.A < 60 ? 1 : 2; b.yuk = b.kat * 3.1 + 0.4; }
  const o = {
    g, K, ab, u, v, w, wi, dk, r, sec, serbest, yer, get icKat() { return kat; }, T: (a, b) => K(a, b), merkez: K(11, 17), yari: 23, on: v, C: K(8.9, 17.4), tepe: 34.5, vakit: "sabah", duz: [34, 62], hedefKay: [0, 0], icMerkez: K(8.9, 17.4),
    dolu: [dk(0, ANA.L, 0, ANA.D), dk(0, SON.a1, ANA.D, SON.b1)], engeller: [], sil: (b) => { const [a, q] = ab(...b.m); return /mevlevi/i.test(b.ad || "") || (a > -1 && a < 27 && q > -1 && q < 49) || (a > 5 && a < 34 && q > 48 && q < 70); },
    alan: [["tasZ", dk(0.2, 34, 33.2, 49.6)], ["cim", dk(26, 36, -5, 31.5)], ["andezitZ", dk(-6, 25.6, -7, -0.3)], ["andezitZ", dk(-6.4, -0.4, -7, 52)]],
    agac: [["cinar", 29.2, 8, 1.15], ["cinar", 28.8, 21, 1.2], ["cinar", 33.4, 14.5, 1.05], ["cinar", 33, 1, 0.95], ["cinar", 28.4, 28.6, 0.75], ["cam", 32.5, 42, 1.15], ["cam", 31.5, 33.8, 0.9], ["cinar", 30, 45.5, 0.8]].map(([t, a, b, k]) => [t, ...K(a, b), k]),
    bakis: { u: [K(0.3, 0.95)[0] - K(0, 0)[0], K(0.3, 0.95)[1] - K(0, 0)[1]], e: 0.32, d: 58 }, yuru: [...K(13, 47), ...K(13, 33)], icMalzeme: () => sdMalzeme(S.cep), icCanli: (Q, sahne) => sdCanli(o, S, Q, sahne)
  };
  o.ziyaret = () => [
    { yol: [w(17, 49, 9), w(15.5, 46.5, 3.2)], bak: w(9.5, 30, 8), ad: "Mevlevî Türbe Camii", yazi: "Afyonkarahisar Mevlevîhânesi, Konya'dan sonra Mevlevîliğin en önemli merkezlerinden sayılırdı. Eski yapı 1902'deki büyük yangında yandı; bugünkü taş bina 1905-1908 arasında yapıldı." },
    { yol: [w(21, 41.5, 1.75), w(21, 35.6, 3.5)], bak: w(18.2, 30, 5.3), ad: "Merdiven ve kapı", yazi: "Avludan taş basamaklarla kapalı son cemaat yerine çıkılır. Piramit biçimli iki kurşun külah buranın üstünü örter." },
    { yol: [w(20.6, 31, KAT + 1.65), wi(18.2, 30, 1.6), wi(14.2, 29.4, 1.6), wi(10, 28.6, 1.6)], bak: wi(5.4, 29.3, 5.6), ad: "Son cemaat yeri", yazi: "Pembe tonozları lacivert, aşı boyası ve sarı kalemişleriyle süslüdür. Kemer araları 1962'deki onarımda kapatılmıştır." },
    { yol: [wi(9.6, 27.2, 1.55), wi(9.6, 24.2, 1.6), wi(8.4, 22.6, 1.65)], bak: wi(9.2, 9, 6.0), ad: "Semâhane", yazi: "Dervişlerin semâ ettiği bu geniş mekânı tek büyük kubbe örter. Mevlevîhâneler kapandıktan sonra yapı cami olarak kullanılmaya devam etti." },
    { yol: [wi(8.7, 18, 1.65)], bak: [...K(8.9, 17.2), g + KAT + 17], ad: "Kubbe", yazi: "Kubbeyi on altı pencere aydınlatır, aralarına salbekli şemseler çizilmiştir. Kaynaklara göre göbekteki yazıda Ashâb-ı Kehf'in isimleri yer alır." },
    { yol: [wi(9.9, 16.6, 1.65), wi(10.3, 15.6, 1.65)], bak: wi(13.6, SULTAN.b, 1.5), ad: "Sultan Dîvânî", yazi: "Mermer kaide üstünde, pirinç parmaklık içindeki büyük sanduka Sultan Dîvânî'nindir. Mevlânâ'nın torunlarındandır, asıl adı Mehmed Semâî'dir. Burada ayakta, sessizce Fâtiha okunur." },
    { yol: [wi(9.9, 20.4, 1.65)], bak: wi(14, 21.4, 0.7), ad: "Diğer sandukalar", yazi: "Semâhanenin doğu yanında, ahşap parmaklığın ardında on iki sanduka sıralanır. Başlarındaki uzun keçe külaha sikke denir, Mevlevî dervişlerinin başlığıdır." },
    { yol: [wi(8.9, 12, 1.65), wi(8.9, 8.4, 1.65)], bak: wi(8.9, 1.4, 2.4), ad: "Mihrap ve minber", yazi: "Mermer mihrabın üstünde Âl-i İmrân sûresinin 37. âyetinden bir bölüm okunur: “Zekeriyyâ onun yanına, mihraba her girişinde…” Ortadaki yarım kemer büyük kemere yaslanır." },
    { yol: [wi(8.9, 14, 1.65), wi(9.4, 21.5, 1.6)], bak: wi(3.6, 23.4, 3.4), ad: "Mutrıb mahfili", yazi: "Köşede asılı duran ahşap balkon mutrıb mahfilidir. Semâ sırasında ney üfleyenler ve âyin okuyanlar burada otururdu." },
    { yol: [wi(9.6, 24.2, 1.6), wi(9.6, 27.2, 1.55), wi(16.8, 30, 1.6), w(20.4, 30, KAT + 1.65), w(21, 36, 3.2), w(14, 43, 1.8), w(2.4, 47.6, 1.65)], bak: w(1.8, 26.4, 19), ad: "Minare", yazi: "Yivli gövdeli, tek şerefeli minare 1962'de yeniden yapılmıştır. Batıdaki sokak yapının yanından yukarı, kıble cephesine çıkar." }
  ];
  o.insan = () => [[...wi(10.35, 14.9, 0), K(13.6, SULTAN.b), "dua", cep ? "ceketli" : "amca", 1], [...wi(10.3, 20.6, 0), K(14, 20.6), "bagli", "genc", 1], [...K(16, 40.5), g, K(12, 30), "bagli", "hanim"]];

  /* ---------- Duvar düzlemleri: p→q; dışarıdan bakana göre u sağa ---------- */
  const DZ = (p, q, z0 = 0) => { const A = K(...p), C = K(...q), l = Math.hypot(C[0] - A[0], C[1] - A[1]), d = [(C[0] - A[0]) / l, (C[1] - A[1]) / l], n = [d[1], -d[0]], m = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2], M = (x, h, z = 0) => [m[0] + d[0] * x + n[0] * (z + z0), m[1] + d[1] * x + n[1] * (z + z0), g + h]; M.l = l; M.d = d; M.n = n; M.at = (x, z = 0) => M(x, 0, z).slice(0, 2); M.F = yuz(S, M.at(-l / 2), M.at(l / 2), g); return M; };
  const kut = (ad, M, x, h, en, boy, z0, z1, c = B) => S.kutu(ad, M.at(x, (z0 + z1) / 2), M.d, g + h, en, Math.abs(z1 - z0), boy, c, 0.88), sirala = (h0, h1, q = 0.4) => { const m = Math.max(1, Math.round((h1 - h0) / q)); return Array.from({ length: m + 1 }, (_, i) => h0 + ((h1 - h0) * i) / m); };
  const orgu = (M, h0, h1, delik = [], { ton = 1, U = null, en = cep ? [0.9, 1.7] : [0.6, 1.25], L = R.tas, q = cep ? 0.52 : 0.41, dd = 0.014, dip = null } = {}) => tasDuvar(Y("sdTas"), M, sirala(h0, h1, q), U || (() => [-M.l / 2, M.l / 2]), { r, en, g: 0.004, gu: 0.004, dd, delik, derz: R.derz, kal: () => (r() - 0.5) * 0.006, renk: (j, z, x, h) => kar(sec(z() < 0.07 ? R.koyu : L, z), ton * (0.93 + z() * 0.12) * (dip == null ? 1 : 1 - 0.22 * Math.exp(-Math.max(0, h - dip) / 0.7)) * (1 - 0.24 * Math.max(0, Math.sin(x * 1.7 + M.l) * 0.6 + Math.sin(x * 4.9) * 0.4) * yum(h1 - 2, h1, h))) });
  const SIL = [[-0.34, 0.004, 0.85], [-0.28, 0.08, 0.93], [-0.14, 0.09, 1], [-0.08, 0.2, 1.04], [0, 0.32, 1.06], [0.1, 0.34, 1], [0.12, 0, 1]], INCE = [[-0.09, 0.004, 0.85], [-0.06, 0.07, 1], [0.05, 0.08, 1.03], [0.09, 0.004, 0.95]];
  const silme = (M, h, { c = R.silme, L = SIL, s0 = 0, s1 = 0, k = 1, ad = "sdSilme" } = {}) => profil(Y(ad), M, [[-M.l / 2 - s0, h], [M.l / 2 + s1, h]], L.map(([e, d, t]) => [e * k, d * k, t]), c);
  const yan = (ad, M, L, z0, z1, c) => { let q = 0; for (let i = 1; i < L.length; i++) { const a = L[i - 1], b = L[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 1e-5) continue; Y(ad).dort(M(...a, z0), M(...b, z0), M(...b, z1), M(...a, z1), [0, q / 4, 0, (q + l) / 4, 0.1, (q + l) / 4, 0.1, q / 4], c); q += l; } };
  const yay = (x, W, H, y, n = 22, us = 2) => Array.from({ length: n + 1 }, (_, i) => { const t = (i / n) * PI, c = Math.cos(t), s = Math.sin(t); return [x + W * Math.sign(c) * Math.abs(c) ** (2 / us), y + H * s ** (2 / us)]; });
  const daire = (x, y, q, n = 28) => Array.from({ length: n }, (_, i) => [x + q * Math.cos((i / n) * PI2), y + q * Math.sin((i / n) * PI2)]);
  Object.assign(o, { DZ, kut, orgu, silme, yan, yay, daire, INCE, SIL });

  // Basık kemerli uzun pencere: kulaklı söve, kilit taşı, demir parmaklık
  function pencere(M, x, y, en, H, { demir = R.demir, z = 0 } = {}) {
    const W = en / 2, tp = 0.34, alt = y + H - tp, L = [[x + W, y], ...yay(x, W, tp, alt, 12, 2.4), [x - W, y]], F = M.F, dis = [[x + W + 0.26, y - 0.02], [x + W + 0.26, alt - 0.75], [x + W + 0.38, alt - 0.75], [x + W + 0.38, alt - 0.5], [x + W + 0.24, alt - 0.5], [x + W + 0.24, alt + 0.02], ...yay(x, W + 0.24, tp + 0.24, alt + 0.02, 12, 2.4), [x - W - 0.24, alt - 0.5], [x - W - 0.38, alt - 0.5], [x - W - 0.38, alt - 0.75], [x - W - 0.26, alt - 0.75], [x - W - 0.26, y - 0.02]];
    F.sek("sdSilme", sekilN(dis, [L]), z - 0.42, 0.5, kar(R.tas[2], 1.04)); profil(Y("sdSilme"), M, [[x + W + 0.2, alt - 0.45], [x + W + 0.2, alt + 0.02], ...yay(x, W + 0.2, tp + 0.2, alt + 0.02, 12, 2.4), [x - W - 0.2, alt - 0.45]], [[-0.04, z + 0.08, 0.85], [-0.02, z + 0.13, 1], [0.05, z + 0.13, 1.04], [0.07, z + 0.08, 0.9]], R.tas[2]);
    kut("sdSilme", M, x, alt + tp - 0.08, 0.26, 0.42, z, z + 0.17, kar(R.tas[4], 1.06)); kut("sdSilme", M, x, y - 0.26, en + 0.85, 0.26, z - 0.1, z + 0.17, kar(R.tas[0], 0.92));
    F.yuzey("sdCam", sekilN([[x - W, y], [x + W, y], ...yay(x, W, tp, alt, 12, 2.4)]), z - 0.36, 1); const ah = R.ahsap; for (const e of [-W + 0.045, 0, W - 0.045]) kut("sdAhsap", M, x + e, y, 0.08, H - Math.abs(e) * 0.4, z - 0.36, z - 0.29, ah); for (const h of [0, H * 0.42, H * 0.72, H - tp - 0.04]) kut("sdAhsap", M, x, y + h, en, 0.08, z - 0.36, z - 0.29, ah);
    const n = cep ? 6 : 8, zd = z - 0.1; for (let i = 0; i <= n; i++) { const e = -W + 0.04 + ((en - 0.08) * i) / n, t = alt + tp * Math.sqrt(Math.max(0, 1 - Math.abs(e / W) ** 2.4)); cubuk(S, "sdDemir", M(x + e, y, zd), M(x + e, t, zd), 0.013, demir, 5); } for (const h of [0.25, 0.55, H * 0.4, H * 0.4 + 0.22, H * 0.68, H * 0.68 + 0.22, H - tp - 0.06]) cubuk(S, "sdDemir", M(x - W, y + h, zd), M(x + W, y + h, zd), 0.014, demir, 5);
    if (!cep) for (const h of [0.4, H * 0.4 + 0.11, H * 0.68 + 0.11]) for (let i = 0; i < n; i++) boruH(M, x - W + 0.04 + ((en - 0.08) * (i + 0.5)) / n, y + h, zd, 0.055, demir, 0.01);
    return L;
  }
  function boruH(M, x, h, z, q, c, k = 0.02, ad = "sdDemir", aci = PI2, bas = 0) { const n = aci < 6 ? 10 : 8, p = (i) => { const t = bas + (aci * i) / n; return M(x + q * Math.cos(t), h + q * Math.sin(t), z); }; for (let i = 0; i < n; i++) cubuk(S, ad, p(i), p(i + 1), k, c, 5); }
  // Yuvarlak pencere: taş gül, altında ve üstünde hilalli kıvrım taç
  function gulP(M, x, h) {
    const F = M.F, q = 0.36, c = kar(R.tas[4], 1.02); F.sek("sdSilme", sekilN(daire(x, h, q + 0.2), [daire(x, h, q)]), -0.1, 0.22, c); F.yuzey("sdCam", sekilN(daire(x, h, q)), -0.08, 1); for (let i = 0; i < 6; i++) { const t = (i / 6) * PI2; boruH(M, x + 0.2 * Math.cos(t), h + 0.2 * Math.sin(t), 0.0, 0.115, c, 0.035, "sdSilme"); } boruH(M, x, h, 0.02, 0.08, c, 0.035, "sdSilme");
    boruH(M, x, h + 0.98, 0.05, 0.19, c, 0.05, "sdSilme", 4.4, -3.77); for (const s of [-1, 1]) { boruH(M, x + s * 0.17, h + 0.64, 0.05, 0.1, c, 0.045, "sdSilme", 4.2, s > 0 ? 1.2 : -2.3); boruH(M, x + s * 0.3, h - 0.58, 0.05, 0.12, c, 0.05, "sdSilme", 4.2, s > 0 ? 2.2 : -3.2); boruH(M, x + s * 0.14, h - 0.86, 0.05, 0.13, c, 0.05, "sdSilme", 4.2, s > 0 ? -2 : 1); } kut("sdSilme", M, x, h + 0.55, 0.12, 0.3, 0, 0.08, c); kut("sdSilme", M, x, h - 0.98, 0.14, 0.44, 0, 0.08, c);
  }

  o.yap = () => { ana(); sonCemaat(); ust(); minare(); sdIc(S, o); sdCevre(S, o); };

  // Ana yapının bir cephesi: çökertme yuvarlak kemerli gözler, köşe ve ara ayaklar, alt yarıda belirgin derzli sıralar
  function cephe(p, q, dip, gz, { bos = [], s0 = 0.3, s1 = 0.3, ton = 1, taban = null, pen = 1 } = {}) {
    const M = DZ(p, q), G = DZ(p, q, -0.17), W = 3.05, KY = 8.35, KH = 3.1, h1 = ANA.H - 0.3; const kem = (x) => (e) => KY + KH * Math.sqrt(Math.max(0, 1 - ((e - x) / W) ** 2));
    const pw = 1.3, py = KAT + 0.8, pH = 3.75, dl = pen ? gz.map((x) => ({ u0: x - pw / 2 - 0.2, u1: x + pw / 2 + 0.2, alt: py, ust: () => py + pH + 0.1 })) : [], gd = gz.map((x) => ({ u0: x - 0.5, u1: x + 0.5, alt: KY + 0.75, ust: () => KY + 1.7 }));
    orgu(G, dip, ANA.KUS, dl, { ton: ton * 0.96, dd: 0.028, q: cep ? 0.62 : 0.52, U: null, dip }); orgu(G, ANA.KUS, KY + KH + 0.1, gd, { ton }); orgu(M, dip, h1, gz.map((x) => ({ u0: x - W, u1: x + W, alt: dip - 1, ust: kem(x) })), { ton: ton * 1.01, dip });
    for (const x of gz) { const L = [[x + W, ANA.KUS], ...yay(x, W, KH, KY, 28), [x - W, ANA.KUS]]; yan("sdSilme", M, [[x + W, dip], ...L, [x - W, dip]], 0, -0.17, kar(R.tas[1], 0.72)); profil(Y("sdSilme"), M, L, [[-0.02, -0.04, 0.8], [-0.02, 0.05, 1], [0.16, 0.05, 1.05], [0.19, 0.004, 0.85]], R.tas[2]); kut("sdSilme", G, x, ANA.KUS - 0.09, 2 * W, 0.2, 0, 0.09, R.silme); if (pen) pencere(G, x, py, pw, pH); gulP(G, x, KY + 1.2); }
    // ara ve köşe ayakları
    const ek = [[-M.l / 2, -M.l / 2 + 1.1], [M.l / 2 - 1.1, M.l / 2], ...gz.slice(1).map((x, i) => { const m = (x + gz[i]) / 2; return [m - 0.42, m + 0.42]; })]; for (const [a, b] of ek) { const n = Math.round((h1 - dip) / 0.46), k = (h1 - dip) / n; for (let i = 0; i < n; i++) { if (cep && i % 2) continue; kut("sdTas", M, (a + b) / 2, dip + i * k + 0.012, b - a - (i % 2 ? 0.16 : 0), k * (cep ? 1.9 : 1) - 0.024, 0, 0.12, kar(sec(R.koyu), 0.95 + r() * 0.16)); } kut("sdSilme", M, (a + b) / 2, ANA.KUS - 0.12, b - a + 0.14, 0.26, 0, 0.2, R.silme); }
    silme(M, ANA.H, { s0, s1, k: 1.15 }); profil(Y("sdKursun"), M, [[-M.l / 2 - s0 - 0.08, ANA.H + 0.13], [M.l / 2 + s1 + 0.08, ANA.H + 0.13]], [[0, 0.4, 0.8], [0.06, 0.42, 1], [0.11, 0, 1]], kar(R.kursun, 0.85)); kut("sdSilme", M, 0, dip, M.l + 0.3, 0.6, 0, 0.15, kar(R.tas[1], 0.86)); return M;
  }
  function ana() {
    const L2 = ANA.L / 2, D2 = ANA.D / 2, gk = GOZ.map((a) => a - L2); cephe([0, 0], [ANA.L, 0], 2.9, gk); // kıble cephesi
    cephe([0, ANA.D - 1.2], [0, 0], 0.6, GOZ.slice().reverse().map((b) => (ANA.D - 1.2) / 2 - b), { s0: 0, ton: 0.9 }); // sokak cephesi
    cephe([ANA.L, 0], [ANA.L, ANA.D], 2.7, GOZ.map((b) => b - D2), { ton: 0.95 }); cephe([ANA.L, ANA.D], [SON.a1, ANA.D], 2.7, [0], { s1: 0 });
    const M = DZ([SON.a1, ANA.D], [3, ANA.D]); orgu(M, SON.H, ANA.H - 0.3); silme(M, ANA.H, { k: 1.15 });
    const DL = KUBE.map(([a, b]) => [a, b, 3.2]); // kubbelerin altı içeriye açık
    Y("sdKursun").duz(dk(-0.35, ANA.L + 0.35, -0.35, ANA.D + 0.35), [dk(1.2, 16.6, 9.7, 25.1), ...DL.map(([a, b, q]) => daire(a, b, q, 20).map((p) => K(...p)))], g + ANA.H + 0.2, R.kursun, 2);
    for (let i = 0; i < 36; i++) { const a = -0.3 + i * 0.75, E = DL.map(([x, y, q]) => [y, (q + 0.35) ** 2 - (a - x) ** 2]).filter((e) => e[1] > 0).map(([y, e]) => [y - Math.sqrt(e), y + Math.sqrt(e)]); if (a > 0.6 && a < 17.2) E.push([9.1, 25.7]); E.sort((p, q) => p[0] - q[0]); let b0 = -0.3; for (const [p, q] of [...E, [ANA.D + 0.3, 99]]) { if (p - b0 > 0.15) kut2(a, (b0 + p) / 2, ANA.H + 0.2, 0.05, p - b0, 0.05); b0 = Math.max(b0, q); } }
  }
  function kut2(a, b, h, L, W, H, ad = "sdKursun", c = R.kursun) { S.kutu(ad, K(a, b), u, g + h, L, W, H, c, 0.88); }
  function sonCemaat() {
    const { a1, b1, H } = SON, b0 = ANA.D, n = DZ([a1, b1], [0, b1]), x = (a) => a1 / 2 - a; // u batıya
    const PN = [15.0, 11.1], py = 4.55, pH = 3.0, pw = 1.15, dl = (L) => L.map((q) => ({ u0: q - pw / 2 - 0.2, u1: q + pw / 2 + 0.2, alt: py, ust: () => py + pH + 0.1 }));
    orgu(n, -0.3, H, [...dl(PN.map(x)), { u0: x(7.6), u1: x(0.9), alt: 0.9, ust: () => 9.1 }], { dip: 0, L: R.tas.concat(R.acik.slice(0, 1)) }); PN.forEach((a) => pencere(n, x(a), py, pw, pH)); // kuzey yüzü
    { // batı yarısı: yıkılan kanattan kalan moloz yüzey, kiriş uçları ve çelik destekler
      const U = () => [x(7.6), x(0.9)], G = DZ([a1, b1], [0, b1], -0.05); tasDuvar(Y("sdTas"), G, sirala(0.9, 9.1, cep ? 0.34 : 0.21), U, { r, en: cep ? [0.45, 0.9] : [0.26, 0.68], g: 0.012, gu: 0.012, dd: 0.03, derz: renk("#a89880"), kal: () => r() * 0.05 - 0.01, renk: (j, z) => kar(sec(R.moloz, z), 0.86 + z() * 0.24) });
      for (const h of [4.95, 8.65]) { kut("sdAhsap", n, x(4.2), h, 6.6, 0.17, -0.06, 0.05, renk("#6d5a48")); for (let i = 0; i < 9; i++) kut("sdAhsap", n, x(7.2 - i * 0.75), h + 0.17, 0.17, 0.17, -0.08, 0.16, renk("#5b4a3b")); }
      for (const q of [2.0, 4.1]) { const D = renk("#7c5a45"), p = (s, h) => n(x(q + s), h, 0.12); for (const [A, C] of [[[-0.95, 0.5], [0.95, 4.7]], [[0.95, 0.5], [-0.95, 4.7]], [[-0.95, 0.4], [-0.95, 4.8]], [[0.95, 0.4], [0.95, 4.8]]]) cubuk(S, "sdDemir", p(...A), p(...C), 0.05, D, 4); }
      kut("sdTas", n, x(8.6), 0, 1.5, 0.75, 0, 0.6, R.tas[1]); kut("sdSilme", n, x(8.6), 0.75, 1.65, 0.1, 0, 0.68, R.silme); kut("sdSilme", n, x(8.6), 0.2, 0.55, 0.4, 0.6, 0.62, R.koyu[1]); }
    kut("sdTas", n, x(9.35), 0, 1.1, H - 0.4, 0, 0.12, kar(R.tas[1], 0.95)); for (const a of [a1 - 0.55, 0.55]) kut("sdTas", n, x(a), 0, 1.1, H - 0.4, 0, 0.08, kar(R.tas[0], 1));
    const bt = DZ([0, b1], [0, b0 - 1]), bx = [28.3, 31.0].map((b) => (b1 + b0 - 1) / 2 - b); orgu(bt, -0.6, H, dl(bx), { dip: 0.4, ton: 0.92 }); bx.forEach((q) => pencere(bt, q, py, pw, pH));
    // doğu yüzü: yuvarlak kemerli ana kapı, üstünde sikke kabartması, oluklu çinko saçak
    const dg = DZ([a1, b0], [a1, b1]), kx = KP.b - (b0 + b1) / 2, W = KP.w / 2, kt = KAT + KP.h, kE = (e) => kt - 0.5 + 0.5 * Math.sqrt(Math.max(0, 1 - ((e - kx) / W) ** 2)); orgu(dg, 1.8, H, [{ u0: kx - W, u1: kx + W, alt: KAT, ust: kE }], { dip: KAT });
    { const L = [[kx + W, KAT], ...yay(kx, W, 0.5, kt - 0.5, 16), [kx - W, KAT]]; dg.F.sek("sdSilme", sekilN([[kx + W + 0.3, KAT], ...yay(kx, W + 0.3, 0.8, kt - 0.5, 16), [kx - W - 0.3, KAT]], [L]), -0.3, 0.42, kar(R.tas[2], 1.05)); yan("sdSilme", dg, L, 0.1, -1.1, kar(R.tas[1], 0.8)); for (const s of [-1, 1]) { const Q = dg(kx + s * W, KAT, -0.35), z1 = dg(kx + s * (W - 0.05), KAT, -1.05); const F = yuz(S, s > 0 ? z1.slice(0, 2) : Q.slice(0, 2), s > 0 ? Q.slice(0, 2) : z1.slice(0, 2), g); F.kutu("sdAhsap", 0, KAT, 0.03, 0.72, KP.h - 0.55, 0.06, R.ahsap); for (const [h, b] of [[0.2, 0.8], [1.2, 1.1]]) F.kutu("sdAhsap", 0, KAT + h, 0.065, 0.5, b, 0.02, kar(R.ahsap, 1.3)); }
      const sY = kt + 0.35; for (let i = 0; i < 22; i++) { const e = kx - 1.5 + (3.0 * i) / 21; cubuk(S, "sdKursun", dg(e, sY + 0.38, 0.02), dg(e, sY, 1.45), 0.05, renk("#8c9698"), 4); } for (const s of [-1.45, 1.45]) { cubuk(S, "sdDemir", dg(kx + s, sY, 1.42), dg(kx + s, sY - 0.75, 0.02), 0.025, R.demir, 5); }
      // sikke kabartması
      const cY = sY + 0.75; kut("sdSilme", dg, kx, cY - 0.08, 1.5, 1.45, 0, 0.05, kar(R.acik[2], 0.95)); dg.F.sek("sdSilme", sekilN([[kx - 0.26, cY + 0.32], [kx + 0.26, cY + 0.32], [kx + 0.17, cY + 0.98], ...yay(kx, 0.17, 0.12, cY + 0.98, 8).slice(1, -1), [kx - 0.17, cY + 0.98]]), 0.04, 0.07, kar(R.acik[0], 0.9)); dg.F.sek("sdSilme", sekilN(yay(kx, 0.42, 0.2, cY + 0.12, 14).concat([[kx - 0.36, cY + 0.02], [kx + 0.36, cY + 0.02]])), 0.04, 0.1, kar(R.acik[1], 0.95)); }
    for (const m of [n, bt, dg]) { silme(m, H, { s0: m === n || m === bt ? 0.24 : 0, s1: m === n || m === dg ? 0.24 : 0, k: 0.8 }); if (m !== dg) kut("sdSilme", m, 0, m === bt ? -0.3 : 0, m.l, 0.45, 0, 0.12, kar(R.tas[1], 0.85)); }
    // piramit külahlar
    Y("sdKursun").duz(dk(-0.25, a1 + 0.25, b0, b1 + 0.25), null, g + H + 0.11, R.kursun); const PH = 3.7, C = K(0, 0); for (const [x0, x1] of [[0.55, 8.95], [9.15, 17.6]]) { const y0 = b0 + 0.05, y1 = b1 + 0.15, m = [(x0 + x1) / 2, (y0 + y1) / 2], t = w(...m, H + PH), ks = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; ks.forEach((p, i) => { const q = ks[(i + 1) % 4], A = w(...p, H + 0.12), D = w(...q, H + 0.12), l = Math.hypot(q[0] - p[0], q[1] - p[1]); Y("sdKursun").dort(A, D, t, t, [0, 0, l / 4, 0, l / 8, 1.2, l / 8, 1.2], kar(R.kursun, [0.85, 1, 1.08, 0.92][i])); for (let j = 0; j <= 9; j++) { const s = j / 9, z = [A[0] + (D[0] - A[0]) * s, A[1] + (D[1] - A[1]) * s, A[2] + 0.02]; cubuk(S, "sdKursun", z, [t[0], t[1], t[2] + 0.02], j % 9 ? 0.028 : 0.05, kar(R.kursun, 1.06), 4); } }); alem(t.slice(0, 2), t[2] - 0.1, 0.62, 1); }
  }
  // Destarlı Mevlevî sikkesi biçiminde tunç alem
  function alem(c, y, k, sikke = 1) { S.torna("sdTunc", c, [[0.16, 0], [0.1, 0.12], [0.22, 0.3], [0.08, 0.5], [0.06, 0.62], ...(sikke ? [[0.24, 0.72], [0.28, 0.86], [0.2, 0.98], [0.17, 1.0], [0.13, 1.5], [0.09, 1.6], [0.01, 1.64]] : [[0.16, 0.8], [0.05, 1.0], [0.03, 1.6], [0.005, 1.9]])].map(([a, b]) => [a * k, y + b * k]), 16, B); } o.alem = alem;
  const cokg = (c, q, n, f = 0) => Array.from({ length: n }, (_, i) => { const t = Math.atan2(UY, UX) + f + (i / n) * PI2; return [c[0] + q * Math.cos(t), c[1] + q * Math.sin(t)]; });
  const kub = (c, y, q, H, nk, us = 2.05) => { const P = Array.from({ length: 17 }, (_, i) => { const t = (i / 16) * (PI / 2); return [Math.max(0.01, q * Math.cos(t) ** (2 / us)), y + H * Math.sin(t)]; }); S.torna("sdKursun", c, P, cep ? 36 : 56, R.kursun, Math.round(q)); for (let i = 0; i < nk; i++) { const t = (i / nk) * PI2, p = (j) => [c[0] + (P[j][0] + 0.01) * Math.cos(t), c[1] + (P[j][0] + 0.01) * Math.sin(t), P[j][1] + 0.015]; for (let j = 0; j < 15; j += 3) cubuk(S, "sdKursun", p(j), p(Math.min(16, j + 3)), 0.03, kar(R.kursun, 1.05), 3); } };
  function ust() {
    // büyük kubbenin altındaki köşeleri pahlı kademe
    const [ca, cb] = [8.9, 17.4], q = 8.15, p = 2.5, H0 = ANA.H + 0.2, H1 = 17.1, L = [[-q + p, -q], [q - p, -q], [q, -q + p], [q, q - p], [q - p, q], [-q + p, q], [-q, q - p], [-q, -q + p]].map(([a, b]) => [ca + a, cb + b]);
    L.forEach((a, i) => { const M = DZ(a, L[(i + 1) % 8]), buyuk = i % 2 === 0; orgu(M, H0, H1 - 0.2, buyuk ? [{ u0: -0.42, u1: 0.42, alt: H0 + 0.9, ust: (e) => H0 + 1.85 + 0.42 * Math.sqrt(Math.max(0, 1 - (e / 0.42) ** 2)) }] : []); silme(M, H1, { k: 0.7, s0: 0.1, s1: 0.1 }); if (buyuk) petekP(M, 0, H0 + 0.9, 0.84, 1.37); });
    Y("sdKursun").duz(ccw(L.map((a) => K(...a))), [daire(ca, cb, 7.45, 32).map((p) => K(...p))], g + H1 + 0.08, R.kursun); const c = K(ca, cb), Q = 7.75, DH = 2.35, n = 16; const P = cokg(c, Q, 48);
    // kasnak: taş sıraları ve on altı petekli pencere
    { const Md = (x, h, z = 0) => { const t = Math.atan2(UY, UX) + PI / 2 - x / Q; return [c[0] + (Q + z) * Math.cos(t), c[1] + (Q + z) * Math.sin(t), g + h]; }, LL = PI2 * Q, dl = Array.from({ length: n }, (_, i) => { const x = -LL / 2 + ((i + 0.5) * LL) / n; return { u0: x - 0.42, u1: x + 0.42, alt: H1 + 0.45, ust: (e) => H1 + 1.45 + 0.42 * Math.sqrt(Math.max(0, 1 - ((e - x) / 0.42) ** 2)) }; }); tasDuvar(Y("sdTas"), Md, sirala(H1 + 0.08, H1 + DH, cep ? 0.55 : 0.36), () => [-LL / 2, LL / 2], { r, en: [0.6, 1.0], g: 0.004, dd: 0.012, delik: dl, derz: R.derz, renk: (j, z) => kar(sec(R.tas, z), 0.92 + z() * 0.14) }); dl.forEach((d) => { const x = (d.u0 + d.u1) / 2, N = (i) => { const t = PI - (i / 10) * PI; return [x + 0.42 * Math.cos(t), H1 + 1.45 + 0.42 * Math.sin(t)]; }, K0 = [[x - 0.42, H1 + 0.45], ...Array.from({ length: 11 }, (_, i) => N(i)), [x + 0.42, H1 + 0.45]]; yan("sdSilme", Md, K0, 0, -0.18, kar(R.tas[1], 0.65)); for (let i = 1; i < K0.length - 2; i++) Y("sdPetek").dort(Md(x, H1 + 1.2, -0.16), Md(...K0[i], -0.16), Md(...K0[i + 1], -0.16), Md(x, H1 + 1.2, -0.16), [0.5, 0.52, (K0[i][0] - x) / 0.84 + 0.5, (K0[i][1] - H1 - 0.45) / 1.42, (K0[i + 1][0] - x) / 0.84 + 0.5, (K0[i + 1][1] - H1 - 0.45) / 1.42, 0.5, 0.52], B); Y("sdPetek").dort(Md(x - 0.42, H1 + 0.45, -0.16), Md(x + 0.42, H1 + 0.45, -0.16), Md(x + 0.42, H1 + 1.45, -0.16), Md(x - 0.42, H1 + 1.45, -0.165), [0, 0, 1, 0, 1, 0.7, 0, 0.7], B); }); }
    S.silme("sdSilme", P, g + H1 + DH, 0.24, 0.26, R.silme); S.torna("sdKursun", c, [[Q + 0.3, g + H1 + DH + 0.24], [Q + 0.3, g + H1 + DH + 0.32], [Q - 0.2, g + H1 + DH + 0.45]], 56, R.kursun, 8); kub(c, g + H1 + DH + 0.4, Q - 0.2, 4.35, cep ? 24 : 44); alem(c, g + H1 + DH + 4.65, 1.25);
    // küçük kubbeler: kıble yanında kasnaksız üç, kuzeydoğuda sekizgen kasnaklı iki
    for (const [a, b, ks] of KUBE) { const m = K(a, b), y = g + H0; if (ks) { const s = cokg(m, 3.55, 8, PI / 8); s.forEach((A, i) => { const D = s[(i + 1) % 8], l = Math.hypot(D[0] - A[0], D[1] - A[1]) / 4; Y("sdTas").dort([...A, y], [...D, y], [...D, y + 0.8], [...A, y + 0.8], [0, 0, l, 0, l, 0.2, 0, 0.2], R.tas[i % 7]); }); S.silme("sdSilme", s, y + 0.72, 0.16, 0.14, R.silme); Y("sdKursun").duz(s, [daire(a, b, 3.2, 20).map((p) => K(...p))], y + 0.88, R.kursun); } kub(m, y + ks * 0.86, 3.3, 1.85, cep ? 14 : 24, 1.9); alem(m, y + ks * 0.86 + 1.8, 0.55); }
  }
  function petekP(M, x, y, en, H) { const W = en / 2, L = [[x - W, y], [x + W, y], ...yay(x, W, W, y + H - W, 12)]; M.F.pano("sdPetek", sekilN(L), -0.2, B); yan("sdSilme", M, [[x + W, y], ...yay(x, W, W, y + H - W, 12), [x - W, y], [x + W, y]], 0, -0.2, kar(R.tas[1], 0.65)); }
  function minare() {
    const c = K(...MN), y = (h) => g + h, N = 8, P = cokg(c, 2.0, N, PI / 8), n2 = 32; // sekizgen kaide, köşede gövdeye gömülü
    P.forEach((A, i) => { const C = P[(i + 1) % N], a = ab(...A), b = ab(...C), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (m[0] > 1.6 && m[1] < 26.6) return; const M = DZ(a, b); orgu(M, m[0] > 0.6 && m[1] > 26.2 ? SON.H : 0.2, ANA.H - 0.3, [], { ton: 0.95, en: [0.5, 0.9] }); silme(M, ANA.H, { k: 1.1, s0: 0.14, s1: 0.14 }); }); Y("sdSilme").duz(cokg(c, 2.35, N, PI / 8), null, y(ANA.H + 0.13), R.silme); S.kademe("sdSilme", c, [[1.75, y(ANA.H + 0.1)], [1.75, y(ANA.H + 0.45)], [1.35, y(ANA.H + 0.6)], [1.4, y(ANA.H + 0.75)], [1.12, y(ANA.H + 0.95)]], n2, R.tas[1]);
    const yiv = (h0, h1, q0, q1, m) => { const s = cep ? 4 : 6, hal = Math.round((h1 - h0) / 0.62); for (let j = 0; j < hal; j++) { const a0 = h0 + ((h1 - h0) * j) / hal, a1 = h0 + ((h1 - h0) * (j + 1)) / hal, cl = kar(sec(R.acik), 0.88 + r() * 0.1), Q = (h) => q0 + ((q1 - q0) * (h - h0)) / (h1 - h0); ag(Y("sdSilme"), (i, k) => { const t = (i / (m * s)) * PI2, f = (i % s) / s, h = [a0, a0 + 0.012, a1][k], z = Q(h) * (1 - 0.085 * Math.sin(f * PI)) - (k ? 0 : 0.012); return [c[0] + z * Math.cos(t), c[1] + z * Math.sin(t), y(h)]; }, m * s, 2, cl, (i, k) => [i / 20, k ? 0.15 : 0]); } };
    yiv(ANA.H + 0.95, 28.2, 0.98, 0.86, 16);
    // şerefe: yaprak dizili dilimli çanak, silmeli korkuluk
    S.kademe("sdSilme", c, [[0.92, y(28.2)], [1.0, y(28.3)], [0.94, y(28.45)]], n2, R.tas[2]); ag(Y("sdSilme"), (i, j) => { const t = (i / 80) * PI2, k = j / 6, z = 0.94 + 0.72 * k ** 1.5 + 0.09 * Math.abs(Math.sin(t * 8)) * Math.sin(k * PI * 0.9); return [c[0] + z * Math.cos(t), c[1] + z * Math.sin(t), y(28.45 + 1.1 * k)]; }, 80, 6, (i, j) => kar(R.tas[0], 0.72 + 0.3 * Math.abs(Math.sin((i / 80) * PI2 * 8)) + j * 0.02)); S.kademe("sdSilme", c, [[1.66, y(29.55)], [1.78, y(29.62)], [1.78, y(29.74)], [1.68, y(29.8)], [1.68, y(30.6)], [1.76, y(30.64)], [1.76, y(30.76)], [1.56, y(30.76)], [1.56, y(29.8)]], 40, R.tas[4]); for (let i = 0; i < 16; i++) { const t = (i / 16) * PI2, d = [Math.cos(t), Math.sin(t)]; S.kutu("sdSilme", [c[0] + d[0] * 1.7, c[1] + d[1] * 1.7], [-d[1], d[0]], y(29.8), 0.12, 0.08, 0.84, kar(R.tas[2], 0.95)); }
    Y("sdSilme").duz(cokg(c, 1.6, 24), null, y(29.8), R.tas[1]); yiv(29.8, 33.2, 0.74, 0.68, 12); S.kademe("sdSilme", c, [[0.72, y(33.1)], [0.86, y(33.22)], [0.86, y(33.4)], [0.74, y(33.45)], [0.78, y(33.9)], [0.6, y(34.3)], [0.46, y(34.45)], [0.5, y(34.6)], [0.34, y(35.1)], [0.22, y(35.5)], [0.25, y(35.6)], [0.08, y(36.1)]], 24, kar(R.tas[1], 0.92)); alem(c, y(36.0), 0.95);
    for (const [a, h] of [[0.4, 30.95], [PI + 0.4, 30.95]]) { const d = [Math.cos(a), Math.sin(a)]; for (let k = 0; k < 5; k++) cubuk(S, "sdBoya", [c[0] + d[0] * (1.75 + k * 0.07), c[1] + d[1] * (1.75 + k * 0.07), y(h)], [c[0] + d[0] * (1.82 + k * 0.07), c[1] + d[1] * (1.82 + k * 0.07), y(h)], 0.05 + k * 0.035, renk("#c9c8c0"), 12); }
  }
  return o;
}
