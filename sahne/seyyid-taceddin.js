// SEYYİD TÂCEDDİN AHMED TÜRBESİ (Akşehir, 1500): alçakta kalmış küçük kare türbe; iri düzensiz taşlar, sac kaplı basık kubbe, kaş kemerli mermer kapı, çevresinde istinat duvarlı çukur avlu.
// Dayanak: Commons'taki altı fotoğraf. Ölçüler üç karenin kamerası birlikte geri çözülerek bulundu, haritadaki çukur sınırına oturtuldu (kestirme).
// Kapı doğudadır (yazılı kaynak), öteki üç yüzde birer pencere vardır. Yerel eksen Q(x, y): x doğuya, y kuzeye, haritadaki sınıra göre 6,7 derece dönük; h dış döşemeden metre.
import { renk } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { duzM, tasDuvar, profil, ot, ag } from "./uc-kumbetler-orgu.js";
import { moloz } from "./evhaduddin-orgu.js";
import { araclar, sivri, yolN, kar, agacAc, eskit, oynak, PI } from "./ulas-baba-orgu.js";
import { syMalzeme, A, R, SU, SV, SW } from "./seyyid-taceddin-doku.js";
import { syIc, syCanli } from "./seyyid-taceddin-ic.js";
import { cevre30, YES } from "./cevre30.js";
import { renkAyar } from "./renk31.js";

const PASLI = [0.33, -0.35, 0.38, 0.84]; // batı penceresini üstten örten paslı sac: y0, y1, alt, üst
const BD = 0.2; // yapı, dışındaki döşemeye göre bu kadar daha alçakta (fotoğraftan)
const DON = 0.117; // haritadaki sınırın dönüklüğü (radyan)
export const PEN = { w: 0.33, y0: 0.0, y1: 0.78, cw: 0.41, sp: 0.88, KW: 0.36 }, KP = { w: 0.4, om: 0.86, tp: 1.13 };
// Kaş kemer: omuzda yuvarlak, tepede sivri ve içbükey
export const kas = (u) => { const a = Math.min(1, Math.abs(u) / KP.w); return a > 0.55 ? KP.om - 0.13 + 0.17 * Math.sqrt(Math.max(0, 1 - ((a - 0.55) / 0.45) ** 2)) : KP.om + 0.04 + (KP.tp - KP.om - 0.04) * (1 - a / 0.55) ** 1.9; };
export function seyyidTaceddin(S) {
  const cd = Math.cos(DON), sd = Math.sin(DON), Q = (x, y) => [x * cd - y * sd, x * sd + y * cd], geri = (X, Y) => [X * cd + Y * sd, -X * sd + Y * cd], g = S.ham(0, 0) + 0.15, W = (x, y, h) => [...Q(x, y), g + h], gB = g - BD, WB = (x, y, h) => W(x, y, h - BD), AZ = A.Z - BD, r = rasgele(906), I = araclar(S, r), { Y, sec, kutu, levha } = I, cep = !!S.cep, ML = moloz(S, r, "syTas"); let kat = g;
  const dk = (a, b, c, d) => [Q(a, c), Q(b, c), Q(b, d), Q(a, d)], ic = (x, y, a, b) => Math.abs(x) < a && Math.abs(y) < b, yum = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
  const PX = A.PX, PY = A.PY, ST = { x0: -3.35, n: 5, b: 0.35 }; // merdiven: güneybatı köşesinden doğuya iner
  const kotu = (x, y) => (ic(x, y, PX, PY) ? (y < -A.Y - 0.02 && x < ST.x0 + 0.9 + ST.n * ST.b ? (x < ST.x0 + 0.9 ? 0 : AZ * Math.min(1, Math.ceil((x - ST.x0 - 0.9) / ST.b) / ST.n)) : AZ) : 0);
  const o = {
    A, C: [0, 0], g, P: Q, W, T: Q, geri, merkez: [0, 0], yari: 4.5, on: Q(-1, -0.6), tepe: A.TEP - BD + 0.6, vakit: "ogle", insanOto: 0, hedefKay: [0, 0], dolu: [dk(-A.X, A.X, -A.Y, A.Y)], engeller: [], sil: (b) => Math.hypot(...b.m) < 4,
    yer: (X, Z, h) => { const [x, y] = geri(X, Z), d = Math.max(Math.abs(x) - PX, Math.abs(y) - PY); if (d < 0.32) return g - 1.5; const t = yum((d - 5.5) / 14); return g - 0.06 + (h - g + 0.06) * t; },
    alan: [["zemin", dk(-9, 9, -9, 9)]], agac: [["cam", ...Q(-6.4, 6.4), 0.5], ["cam", ...Q(6.8, -6.6), 0.5], ["cam", ...Q(8.2, 2.0), 0.42], ["cinar", ...Q(9.5, -9.5), 0.6], ["cinar", ...Q(4.8, -11.6), 0.62], ["cinar", ...Q(-0.5, -13.4), 0.6]], bakis: { u: Q(-0.93, 0.37), e: 0.27, d: 9.6 }, yuru: [...Q(-6.6, -4.4), ...Q(-4.6, -3.2)], icMerkez: Q(0, 0), yayDar: [-8, 8], icMalzeme: () => syMalzeme(S.cep), icCanli: (K, sahne) => syCanli(bina(), S, K, sahne), get icKat() { return kat; }, set icKat(k) { kat = k; }
  };
  const bina = () => ({ geri, P: Q, C: [0, 0], g: gB, W: WB });
  o.serbest = (X, Z) => { const [x, y] = geri(X, Z); if (ic(x, y, A.X - A.D - 0.22, A.Y - A.D - 0.22)) { kat = gB + A.ZI; return !(y < 0.1 && x < 1.05); } if (x > 0 && x < A.X + 0.3 && Math.abs(y) < 0.26) { kat = gB + A.ZI; return true; } if (ic(x, y, A.X + 0.25, A.Y + 0.25)) return false; kat = g + kotu(x, y); if (ic(x, y, PX - 0.25, PY - 0.25)) return true; if (ic(x, y, PX + 0.6, PY + 0.6)) return x < -PX + 0.7 && y < -A.Y - 0.25 && y > -PY + 0.25; return undefined; };
  o.ziyaret = () => [
    { yol: [W(-9.2, -5.6, 2.9), W(-7.4, -4.9, 2.2)], bak: W(0, 0, 1.6), ad: "Seyyid Tâceddin Ahmed Türbesi", yazi: "Akşehir’de küçük bir mezarlık bahçesindeki bu türbe, 906 (1500) yılında vefat eden Nakşibendî şeyhi Seyyid Tâceddin Ahmed’indir. Çevresi zamanla yükseldiğinden yapı alçakta kalmıştır." },
    { yol: [W(-5.6, -1.2, 1.7), W(-5.2, 0.9, 1.7)], bak: W(-2.1, 0, 0.9), ad: "Pencereler", yazi: "Kapının bulunmadığı üç yüzde birer pencere vardır. Üstlerindeki sivri kemerler tuğladandır. Duvarda ak kireç taşının yanında koyu ve sarımtırak taşlar da görülür." },
    { yol: [WB(-3.6, -2.9, 1.65), WB(-1.4, -2.95, 1.0), WB(2.7, -2.95, 0.9), WB(2.95, -0.9, 0.92)], bak: WB(2.1, 0.05, 0.75), ad: "Mermer kapı", yazi: "Doğudaki kapı kaş kemerlidir. Çevresini ince rûmî ve hatâyî dallar, altıgen çerçeveler ve bir palmet süsler. Dört kartuştaki kitabe okunup doğrulanamadığı için kartuşlar boş bırakıldı." },
    { yol: [WB(2.8, 0, 0.8), WB(1.5, 0.35, 0.92), WB(0.75, 0.95, 0.98)], bak: WB(-0.45, -0.75, 0.15), ad: "Huzurda", yazi: "Sanduka yeşil çuhayla kaplıdır; baş ucunda beyaz sarık durur. Burada sessizce Fâtiha okunur." },
    { yol: [WB(0.1, 1.12, 1.0), WB(-0.75, 1.0, 1.05)], bak: WB(1.2, -0.4, 0.7), ad: "Sade oda", yazi: "İçerisi beyaz sıvalı, küçük ve süssüzdür. Işık üç yandaki ahşap çerçeveli pencerelerden girer. Yapı 2007’de Vakıflar İdaresi’nce onarılmıştır." }
  ];
  o.bakisSec = () => { o.bakis.d = globalThis.innerWidth < globalThis.innerHeight * 0.8 ? 14 : 9.6; }; // dar telefon ekranında yapının tamamı sığsın
  o.insan = () => [[...Q(-0.8, -5.3), g, Q(0, -2), "dua", "amca", 1]];
  agacAc(S, o, 7);
  o.yap = () => { for (let k = 0; k < 4; k++) yuz(k); kapi(); sacak(); kubbe(); eskit(S, ["syTas"], { g: gB, cek: 0.5, ust: A.SAC, alt: 0.55, nem: 0.12, akinti: 0.12, leke: 0.07 }); eskit(S, ["syTugla"], { g: gB, cek: 0.35, ust: 1.6, akinti: 0.1 }); cukur(); cevre(); eskit(S, ["syTrav"], { g: g + AZ, cek: 0.3, ust: 0.8, alt: 0.4, nem: 0.14, akinti: 0.2, leke: 0.2 }); syIc(S, bina()); };

  // Yüzler: 0 batı, 1 güney, 2 doğu (kapı), 3 kuzey
  function yuz(k) { const g = gB, W = WB; void g; void W;
    const n = [[-1, 0], [0, -1], [1, 0], [0, 1]][k], AP = k % 2 ? A.Y : A.X, L = k % 2 ? A.X : A.Y, az = Math.atan2(...Q(...n)), M = duzM([0, 0], az, AP, g), kp = k === 2, uy = 1.02, bos = kp ? [[-SW - 0.03, SW + 0.03, -2, 1.93], [-1.3, -SW - 0.05, 1.0, 1.7], [SW + 0.12, 1.55, 1.0, 1.75]] : [[-0.52, 0.52, -0.06, uy], [-0.44, 0.44, uy, 1.28], [-0.28, 0.28, 1.28, 1.36]];
    const w = kp ? [[[-SW, -2], [SW, -2], [SW, 1.9], [-SW, 1.9]]] : [[[-PEN.w, PEN.y0], [PEN.w, PEN.y0], [PEN.w, PEN.y1], [-PEN.w, PEN.y1]]]; if (kp) levha("syHarc", M, [[-L, A.Z - 0.3], [-SW, A.Z - 0.3], [-SW, 1.9], [SW, 1.9], [SW, A.Z - 0.3], [L, A.Z - 0.3], [L, A.SAC], [-L, A.SAC]], [], 0, R.harc); else levha("syHarc", M, [[-L, A.Z - 0.3], [L, A.Z - 0.3], [L, A.SAC], [-L, A.SAC]], w, 0, R.harc);
    // Altta iri düzensiz bloklar, üstte daha küçük, sık yontulmuş taşlar; koyu taş az
    const op = (o1) => ({ bos, kab: 0.042, ara: [0.008, 0.024], ...o1 }), kok = R.koyu[k % 3], alt = [...R.acik, ...R.acik, kok, R.oker[k % 3]], us = [...R.ust, ...R.ust, ...R.acik]; ML.orgu(M, L, A.Z - 0.15, 1.36, op({ renkler: k === 2 ? [...R.koyu, ...R.koyu, ...R.acik, ...R.koyu, R.oker[0]] : alt, boy: [0.34, 0.52], en: 1.15, tasma: [0.004, 0.05], ton: (h) => (h < A.Z + 0.4 ? 0.88 : 1) })); { const H = [1.36]; while (H.at(-1) < A.SAC - 0.3) H.push(H.at(-1) + (cep ? 0.2 : 0.13) + r() * 0.12); H.push(A.SAC); // üstte sık yontulmuş küçük taşlar, araları dar
      tasDuvar(Y("syTas"), oynak(M, L, 0.013, k), H, () => [-L, L], { r, en: [0.14, 0.46], g: 0.007, gu: 0.006, dd: 0.024, kal: (j, z) => z() * 0.03, delik: kp ? [{ u0: -SW - 0.03, u1: SW + 0.03, alt: -2, ust: () => 1.93 }] : [{ u0: -0.29, u1: 0.29, alt: 1, ust: (u) => 1.48 - Math.abs(u) * 0.55 }], renk: (j, z) => { const e = z(); return kar(e < 0.025 ? kok : e < 0.06 ? R.oker[k % 3] : us[(z() * us.length) | 0], 0.86 + z() * 0.24); } }); }
    for (let i = 0; i < (cep ? 3 : 6); i++) { const u = (r() - 0.5) * 2 * (L - 0.2), h = A.Z + 0.2 + r() * 2.6; if (bos.some((b) => u > b[0] - 0.15 && u < b[1] + 0.15 && h > b[2] - 0.1 && h < b[3] + 0.1)) continue; const dk_ = r() < 0.4; kutu("syTugla", M, u - (dk_ ? 0.015 : 0.06), u + (dk_ ? 0.015 : 0.06), h, h + (dk_ ? 0.15 : 0.03), 0, 0.027, sec(R.tug)); }
    // Aşınma (33. tur): kopmuş taş yüzleri, taşmış onarım harcı; kenarları düzensiz
    { const N = cep ? 7 : 20; for (let i = 0; i < N; i++) { const u = (r() - 0.5) * 2 * (L - 0.35), h = A.Z + 0.25 + r() * (A.SAC - A.Z - 0.5), hr = i % 7 === 0, a = (hr ? 0.09 : 0.05) + r() * 0.16, b = (hr ? 0.03 : 0.04) + r() * 0.07; if (bos.some((q) => u > q[0] - a && u < q[1] + a && h > q[2] - b && h < q[3] + b)) continue; const m = 17, D1 = Array.from({ length: m }, (_, j) => { const t = (j / m) * 2 * PI, k = 0.8 + r() * 0.35; return [u + Math.cos(t) * a * k, h + Math.sin(t) * b * k]; }), K = hr ? kar(R.harc, 0.7) : kar(sec(R.acik), 0.7), z0 = 0.052, z1 = hr ? 0.058 : 0.054; levha("syHarc", M, D1, [], z1, K); if (hr) I.cevre("syHarc", M, D1, z0 - 0.03, z1, kar(R.harc, 0.75)); else levha("syHarc", M, D1.map(([x, y]) => [u + (x - u) * 0.72, h - b * 0.12 + (y - h) * 0.62]), [], z1 + 0.002, kar(K, 0.68)); } }
    if (!kp) pencere(M);
  }
  function pencere(M) { const g = gB, W = WB; void g; void W;
    const { w, y0, y1, cw, sp } = PEN, ah = kar(R.cerceve, 1), f0 = sivri(0.33, 0.40, sp, 1.9), f1 = sivri(0.49, 0.58, sp, 1.75), N = cep ? 13 : 25; I.cevre("syHarc", M, I.dik(-w, w, y0, y1), 0, -A.D, kar(R.harc, 0.8));
    Y("syKara").dort(M(-w, y0, -0.1), M(w, y0, -0.1), M(w, y1, -0.1), M(-w, y1, -0.1), [0, 0, 1, 0, 1, 1, 0, 1], [1, 1, 1]);
    // Ahşap çerçeve
    for (const [a, b, e, f] of [[-cw, -w, y0 - 0.08, y1 + 0.08], [w, cw, y0 - 0.08, y1 + 0.08], [-w, w, y1, y1 + 0.08], [-w, w, y0 - 0.08, y0]]) kutu("syAhsap", M, a, b, e, f, -0.12, 0.035, kar(ah, 0.9 + r() * 0.2)); I.lokma("syDemir", M, -w, w, y0, y1, 6, 7, -0.03, kar(R.demir, 1.3), 0.009);
    // Sivri tuğla kemer: ışınsal tuğlalar, içi yatay tuğla dolgu
    const yo = (f, W0) => yolN(W0, f, 60), at = (L, t) => { const len = [0]; for (let i = 1; i < L.length; i++) len.push(len[i - 1] + Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1])); const s = t * len.at(-1); let i = 1; while (i < L.length - 1 && len[i] < s) i++; const k = (s - len[i - 1]) / (len[i] - len[i - 1] || 1); return [L[i - 1][0] + (L[i][0] - L[i - 1][0]) * k, L[i - 1][1] + (L[i][1] - L[i - 1][1]) * k]; }, L0 = yo(f0, 0.33), L1 = yo(f1, 0.49);
    levha("syHarc", M, [[-0.51, sp], ...L1, [0.51, sp]], [], 0.02, R.tugHarc); for (let i = 0; i < N; i++) { const a = (i + 0.13) / N, b = (i + 0.87) / N, q = [at(L0, a), at(L0, b), at(L1, b), at(L1, a)]; levha("syTugla", M, q, [], 0.034, kar(sec(R.tug), 0.9 + r() * 0.2)); I.cevre("syTugla", M, q, 0.015, 0.034, kar(R.tug[3], 0.8)); }
    for (let h = sp + 0.012; h < sp + 0.34; h += 0.052) { let gen = 0.33; while (gen > 0.03 && f0(gen - 0.012) < h + 0.04) gen -= 0.01; if (gen < 0.05) break; let u = -gen; while (u < gen - 0.03) { const e = Math.min(gen, u + 0.11 + r() * 0.08); kutu("syTugla", M, u, e - 0.01, h, h + 0.036, 0.0, 0.026, kar(sec(R.tug), 0.9 + r() * 0.2)); u = e; } }
    kutu("syHarc", M, -0.5, 0.5, y1 + 0.08, sp, 0, 0.024, kar(R.harc, 0.98));
  }
  /* ================= Doğu kapısı ================= */
  function kapi() { const g = gB, W = WB; void g; void W;
    const M = duzM([0, 0], Math.atan2(...Q(1, 0)), A.X, g), D = 0.045, uv = (u, h) => [SU(u), SV(h)], N = cep ? 24 : 56, L = Array.from({ length: N + 1 }, (_, i) => { const u = -KP.w * Math.cos((PI * i) / N); return [u, kas(u)]; }), y0 = A.Z - 0.05, c1 = [1.2, 1.1, 0.96];
    levha("syKapiM", M, [[-SW, 0.42], [-KP.w, 0.42], ...L, [KP.w, 0.42], [SW, 0.42], [SW, 1.88], [-SW, 1.88]], [], D, c1, uv); for (const [a, b, k] of [[-SW, -KP.w, 0.8], [KP.w, SW, 0.72]]) { levha("syKapiM", M, I.dik(a, b, y0, 0.41), [], D - 0.004, [k * 1.18, k * 1.12, k * 1.04], uv); I.cevre("syKapiM", M, I.dik(a + 0.004, b - 0.004, y0, 0.41), -0.1, D - 0.004, [0.5, 0.52, 0.55]); }
    I.cevre("syKapiM", M, [[-SW, y0], [SW, y0], [SW, 1.88], [-SW, 1.88]], -0.05, D, [0.7, 0.7, 0.7]); const Lb = [[-KP.w, y0], ...L, [KP.w, y0]]; for (let i = 1; i < Lb.length; i++) { const a = Lb[i - 1], b = Lb[i]; Y("syKapiM").dort(M(...a, D), M(...b, D), M(...b, -0.215), M(...a, -0.215), [0.9, 0.08 + (i % 20) * 0.006, 0.9, 0.086 + (i % 20) * 0.006, 0.97, 0.086 + (i % 20) * 0.006, 0.97, 0.08 + (i % 20) * 0.006], [0.64, 0.62, 0.59]); }
    // Kapının üstündeki taşkın silme
    kutu("syTas", M, -0.98, 1.02, 1.9, 2.0, 0, 0.15, R.acik[1]); kutu("syTas", M, -0.95, 0.99, 2.0, 2.05, 0, 0.09, R.acik[3]);
    // İki yandaki tuğla onarım
    for (const [a, b, e, f, q] of [[-1.28, -SW - 0.08, 1.02, 1.68, 0.052], [SW + 0.16, 1.53, 1.02, 1.73, 0.088]]) for (let h = e; h < f; h += q) { let u = a; while (u < b - 0.04) { const z = Math.min(b, u + 0.16 + r() * 0.22); kutu("syTugla", M, u, z - 0.012, h, h + 0.036, 0, 0.022, kar(sec(R.tug), 0.9 + r() * 0.2)); u = z; } }
    // Ahşap kapı: üstte iki, altta üç ayna
    const z = -0.2, w = 0.42, y1 = 1.2, ys = A.ZI, ah = (k) => kar(R.kapi, k); kutu("syAhsap", M, -w, w, ys, y1, z - 0.05, z, ah(0.62)); for (const [a, b, e, f] of [[-w, -0.31, ys, y1], [0.31, w, ys, y1], [-0.03, 0.03, 0.62, y1], [-0.33, 0.33, 0.52, 0.62], [-0.33, 0.33, ys, ys + 0.12], [-0.125, -0.085, ys, 0.52], [0.085, 0.125, ys, 0.52], [-0.33, 0.33, 0.93, y1]]) kutu("syAhsap", M, a, b, e, f, z, z + 0.024, ah(0.92 + r() * 0.14)); for (const [a, b, e, f] of [[-0.29, -0.05, 0.65, 0.9], [0.05, 0.29, 0.65, 0.9], [-0.29, -0.145, ys + 0.14, 0.5], [-0.065, 0.065, ys + 0.14, 0.5], [0.145, 0.29, ys + 0.14, 0.5]]) kutu("syAhsap", M, a, b, e, f, z, z + 0.016, ah(0.8 + r() * 0.14));
    { const u = -0.36, h = 0.3, F = (a, q, d) => M(u + Math.cos(a) * q, h + Math.sin(a) * q, z + 0.024 + d); for (const [p, q, a, b] of [[0.045, 0.045, 0, 0.008], [0.045, 0.015, 0.008, 0.012], [0.015, 0.015, 0.012, 0.045], [0.015, 0.035, 0.045, 0.055], [0.035, 0.03, 0.055, 0.075], [0.03, 0.004, 0.075, 0.085]]) for (let i = 0; i < 14; i++) { const e = (i * PI) / 7, f = e + PI / 7; Y("syPirinc").dort(F(e, p, a), F(f, p, a), F(f, q, b), F(e, q, b), [0, 0, 1, 0, 1, 1, 0, 1], [1, 1, 1]); } kutu("syDemir", M, u - 0.02, u + 0.02, 0.0, 0.06, z + 0.024, z + 0.034, R.trav[0]); }
    kutu("syTrav", M, -0.6, 0.6, A.Z - 0.1, A.ZI, -0.35, 0.28, R.trav[1]);
  }
  /* ================= Saçak ve kubbe: çinko sac ================= */
  const kose = (e) => [[-A.X - e, -A.Y - e], [A.X + e, -A.Y - e], [A.X + e, A.Y + e], [-A.X - e, A.Y + e]];
  function sacak() { const g = gB, W = WB; void g; void W;
    const K = [[0, 2.5, "syTas", 0.75], [0.05, 2.52, "syTas", 0.9], [0.07, 2.57, "syTas", 1], [0.12, 2.6, "syTas", 0.9], [0.13, 2.645, "syTas", 1.02], [0.2, 2.65, "syDemir", 1], [0.205, 2.72, "syDemir", 1.2]]; for (let k = 1; k < K.length; k++) { const a = kose(K[k - 1][0]), b = kose(K[k][0]); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, l = 1.1; Y(K[k][2]).dort(W(...a[i], K[k - 1][1]), W(...a[j], K[k - 1][1]), W(...b[j], K[k][1]), W(...b[i], K[k][1]), [0, 0, l, 0, l, 0.03, 0, 0.03], K[k][2] === "syTas" ? kar(R.ust[2], K[k][3]) : kar(R.demir, K[k][3])); } }
    // Hafif eğimli sac örtü: kenetli levhalar kubbe eteğine çıkar
    const F = (a, t) => { const c = Math.cos(a), s = Math.sin(a), e = 0.21, k = Math.min((A.X + e) / Math.abs(c || 1e-6), (A.Y + e) / Math.abs(s || 1e-6)), q = k + (A.KR - k) * t; return W(c * q, s * q, 2.72 + (A.KB - 2.72 + 0.03) * t); }, n = 48, ko = [Math.atan2(A.Y + 0.21, A.X + 0.21)], A0 = [...Array.from({ length: n }, (_, i) => (i / n) * 2 * PI), ko[0], PI - ko[0], PI + ko[0], 2 * PI - ko[0]].sort((a, b) => a - b); for (let i = 0; i < A0.length; i++) { const a = A0[i], b = A0[(i + 1) % A0.length] + (i === A0.length - 1 ? 2 * PI : 0); Y("sySac").dort(F(a, 0), F(b, 0), F(b, 1), F(a, 1), [i * 0.12, 0, i * 0.12 + 0.12, 0, i * 0.12 + 0.12, 0.3, i * 0.12, 0.3], kar(R.kursun[1], 0.97 + r() * 0.06)); } for (const a of [...Array.from({ length: 16 }, (_, i) => ((i + 0.5) / 16) * 2 * PI)]) I.cubuk("sySac", F(a, 0), F(a, 1), 0.012, R.kursun[2], 4);
    for (let i = 0; i < 4; i++) { const b = kose(0.205), j = (i + 1) % 4; I.cubuk("sySac", W(...b[i], 2.725), W(...b[j], 2.725), 0.018, R.kursun[2], 5); }
  }
  function kubbe() { const g = gB, W = WB; void g; void W;
    const n = 20, m = cep ? 8 : 14, q = (t) => { const a = (t * PI) / 2; return [A.KR * Math.cos(a) ** 0.92, A.KB + A.KH * Math.sin(a)]; }, F = (a, t, d = 0) => { const [e, h] = q(t); return W(Math.cos(a) * (e + d), Math.sin(a) * (e + d), h + d * 0.6); }; for (let i = 0; i < n; i++) { const a0 = (i / n) * 2 * PI, c = kar(sec(R.kursun), 0.96 + r() * 0.08), u = r(); ag(Y("sySac"), (x, y) => F(a0 + ((x / 4) * 2 * PI) / n, (y / m) * 0.985), 4, m, c, (x, y) => [u + x * 0.03, y * 0.05]); for (let j = 0; j < m; j++) if (j < m - 2 || i % 2 === 0) I.cubuk("sySac", F(a0, (j / m) * 0.985, 0.006), F(a0, ((j + 1) / m) * 0.985, 0.006), 0.014, kar(R.kursun[2], 1.04), 4); }
    for (const t of [0.4]) { const z = cep ? 24 : 60; for (let i = 0; i < z; i++) I.cubuk("sySac", F((i / z) * 2 * PI, t, 0.004), F(((i + 1) / z) * 2 * PI, t, 0.004), 0.005, kar(R.kursun[1], 0.93), 4); } S.torna("sySac", Q(0, 0), [[A.KR + 0.05, g + A.KB - 0.01], [A.KR + 0.045, g + A.KB + 0.03], [A.KR - 0.02, g + A.KB + 0.06]], 48, R.kursun[2]);
    const u = Q(1, 0); S.kutu("syDemir", Q(0, 0), u, g + A.TEP - 0.04, 0.17, 0.17, 0.32, kar(R.demir, 1.3)); S.kutu("syDemir", Q(0, 0), u, g + A.TEP + 0.26, 0.25, 0.27, 0.035, kar(R.demir, 1.5));
  }
  /* ================= Çukur avlu: istinat duvarları, basamaklar, demir korkuluk ================= */
  function cukur() {
    const KA = 0.42, mer = ST.x0 + 0.9; // döşeme
    const dos = (x0, x1, y0, y1, h, en = 0.55) => { const a = Math.round((x1 - x0) / en) || 1, b = Math.round((y1 - y0) / 0.8) || 1; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) { const X0 = x0 + ((x1 - x0) * i) / a + 0.004, X1 = x0 + ((x1 - x0) * (i + 1)) / a - 0.004, Y0 = y0 + ((y1 - y0) * j) / b + 0.004, Y1 = y0 + ((y1 - y0) * (j + 1)) / b - 0.004, u = r(), v = r(); Y("syTrav").dort(W(X0, Y0, h), W(X1, Y0, h), W(X1, Y1, h), W(X0, Y1, h), [u, v, u + (X1 - X0) / 4, v, u + (X1 - X0) / 4, v + (Y1 - Y0) / 4, u, v + (Y1 - Y0) / 4], kar(sec(R.dos), 0.88 + r() * 0.16)); } }; const dib = (x0, x1, y0, y1, h) => Y("syHarc").dort(W(x0, y0, h - 0.012), W(x1, y0, h - 0.012), W(x1, y1, h - 0.012), W(x0, y1, h - 0.012), [0, 0, 1, 0, 1, 1, 0, 1], kar(R.harc, 0.6));
    dib(-PX, PX, -PY, PY, AZ); dos(-PX, -A.X, -A.Y, PY, AZ); dos(A.X, PX, -PY, PY, AZ); dos(-A.X, A.X, A.Y, PY, AZ); dos(mer + ST.n * ST.b - 0.02, A.X, -PY, -A.Y, AZ);
    // Dış döşeme
    for (const [a, b, c, d] of [[-8.4, -PX - KA, -8.2, 8.2], [PX + KA, 8.2, -8.2, 8.2], [-PX - KA, PX + KA, -8.2, -PY - KA], [-PX - KA, PX + KA, PY + KA, 8.2]]) { dib(a, b, c, d, 0); dos(a, b, c, d, 0, 0.62); }
    // Basamaklar
    { const yy = [-PY, -A.Y - 0.08]; kutu3(-PX - KA, mer, ...yy, AZ - 0.1, 0.0); for (let i = 1; i < ST.n; i++) kutu3(mer + (i - 1) * ST.b, mer + i * ST.b, ...yy, AZ - 0.1, (AZ * i) / ST.n); }
    function kutu3(x0, x1, y0, y1, h0, h1) { const c = sec(R.trav); I.kutu("syTrav", (u, h, d) => W(x1 + d, u, h), y0, y1, h0, h1, x0 - x1, 0, kar(c, 0.85)); Y("syTrav").dort(W(x0, y0, h1 + 0.004), W(x1 + 0.015, y0, h1 + 0.004), W(x1 + 0.015, y1, h1 + 0.004), W(x0, y1, h1 + 0.004), [0, 0, (x1 - x0) / 4, 0, (x1 - x0) / 4, 0.3, 0, 0.3], c); Y("syTrav").dort(W(x0, y1, h0), W(x1, y1, h0), W(x1, y1, h1), W(x0, y1, h1), [0, 0, 0.2, 0, 0.2, 0.1, 0, 0.1], kar(c, 0.8)); }
    // Duvarlar: [a, b, içe bakan yön]
    const du = [[[-PX, -PY + 1.32], [-PX, PY]], [[-PX, PY], [PX, PY]], [[PX, PY], [PX, -PY]], [[PX, -PY], [-PX - KA, -PY]]]; for (const [a, b] of du) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n = [t[1], -t[0]], M = (u, h, d = 0) => W(a[0] + t[0] * u + n[0] * d, a[1] + t[1] * u + n[1] * d, h), U = (u, h, d = 0) => M(u, h, d); // n: çukura
      I.orgu("syTrav", U, [AZ - 0.05, AZ + 0.42, 0.12], [0, l], () => kar(sec(R.trav), 0.84 + r() * 0.14), { en: [0.6, 1.0], g: 0.003, dd: 0.006, derz: kar(R.harc, 0.75) }); let u = -0.0; const son = l + (a[1] === PY || b[1] === -PY ? 0 : 0); while (u < son - 0.05) { const e = Math.min(son, u + 0.9 + r() * 0.3), c = kar(sec(R.trav), 0.96 + r() * 0.1), y0 = 0.12, y1 = 0.22, d0 = 0.05, d1 = -KA; I.kutu("syTrav", U, u + 0.003, e - 0.003, y0, y1, d1, d0, c); Y("syTrav").dort(M(u + 0.003, y1 + 0.003, d1), M(e - 0.003, y1 + 0.003, d1), M(e - 0.003, y1 + 0.003, d0), M(u + 0.003, y1 + 0.003, d0), [u / 4, 0, e / 4, 0, e / 4, 0.12, u / 4, 0.12], c); Y("syTrav").dort(M(u, -0.1, -KA), M(e, -0.1, -KA), M(e, y0, -KA), M(u, y0, -KA), [u / 4, 0, e / 4, 0, e / 4, 0.06, u / 4, 0.06], kar(c, 0.84)); if (!cep) for (let i = 0; i < 9; i++) { const p = u + 0.05 + r() * (e - u - 0.1), q = -r() * KA, s = 0.015 + r() * 0.03, B = [[-1, -0.4], [0.3, -1], [1, 0.3], [-0.3, 0.9]].map(([x, y]) => M(p + x * s, y1 + 0.006, q + y * s * 0.8)); Y("syHarc").dort(...B, [0, 0, 0.01, 0, 0.01, 0.01, 0, 0.01], renk("#4a463e")); } u = e; }
      kork(M, 0.05, l - 0.05, -0.17); }
    // Duvar uçları (merdiven ağzının iki yanı)
    for (const [p, q] of [[[-PX - KA, -PY], [-PX - KA, -PY - KA]], [[-PX - KA, -PY + 1.32], [-PX, -PY + 1.32]]]) Y("syTrav").dort(W(...p, -0.1), W(...q, -0.1), W(...q, 0.215), W(...p, 0.215), [0, 0, 0.1, 0, 0.1, 0.08, 0, 0.08], kar(R.trav[0], 0.88));
    // Köşe babaları ve merdiven korkuluğu
    { const M = (u, h, d = 0) => W(u, -A.Y - 1.36 + 1.42 + d - 0.06, h); void M; const a = [-PX, -PY + 1.32], K = (x) => (x < mer ? 0 : Math.max(AZ, (AZ * (x - mer)) / (ST.n * ST.b))), x1 = mer + ST.n * ST.b, pt = (x, h) => W(x, -A.Y - 0.14, K(x) + h); void a; for (const [p, q] of [[-PX, mer], [mer, x1]]) for (const h of [0.1, 0.92]) I.cubuk("syDemir", pt(p, h), pt(q, h), 0.022, kar(R.demir, 1.1), 6); const n = cep ? 12 : 26; for (let i = 0; i <= n; i++) { const x = -PX + ((x1 + PX) * i) / n; I.cubuk("syDemir", pt(x, i % 9 ? 0.1 : 0), pt(x, 0.92), i % 9 ? 0.011 : 0.022, i % 3 ? R.demir : kar(R.demir, 1.3), 5); } }
    // Batı korkuluğundaki tabela
    { const M = (u, h, d = 0) => W(-PX - 0.17 - 0.03 - d, u, h), a = 1.96, b = 1.34, e = 0.34, f = 0.84; Y("syLevha").dort(M(a, e, 0.012), M(b, e, 0.012), M(b, f, 0.012), M(a, f, 0.012), [0, 0, 1, 0, 1, 1, 0, 1], [1, 1, 1]); Y("syDemir").dort(M(a, e, 0.004), M(b, e, 0.004), M(b, f, 0.004), M(a, f, 0.004), [0, 0, 1, 0, 1, 1, 0, 1], [0.5, 0.5, 0.5]); const N = (u, h, d = 0) => WB(-A.X - d, u, h), p = PASLI; Y("syPas").dort(N(p[0], p[2], 0.06), N(p[1], p[2], 0.05), N(p[1], p[3], 0.045), N(p[0], p[3], 0.05), [0, 0, 1, 0, 1, 1, 0, 1], [1, 1, 1]); }
    function kork(M, u0, u1, d) { const y = 0.22, H = 0.63, n = Math.round((u1 - u0) / (cep ? 0.28 : 0.125)); for (const h of [y + 0.09, y + H]) I.cubuk("syDemir", M(u0, h, d), M(u1, h, d), 0.013, R.demir, 6); for (let i = 0; i <= n; i++) { const u = u0 + ((u1 - u0) * i) / n, dr = i % 11 === 0 || i === n; I.cubuk("syDemir", M(u, dr ? y : y + 0.09, d), M(u, y + H + (dr ? 0.04 : 0), d), dr ? 0.026 : 0.0085, R.demir, dr ? 6 : 4); } }
  }
  /* ================= Çevre: sarı sıvalı bahçe duvarı, otlar ================= */
  function cevre() {
    const a = [9.0, -5.6], b = [1.5, -8.6], b2 = [-8.2, -10.9]; for (const [p, q] of [[[8.6, 1.2], a], [a, b], [b, b2]]) { const P = Q(...p), Z = Q(...q), l = Math.hypot(Z[0] - P[0], Z[1] - P[1]), u = [(Z[0] - P[0]) / l, (Z[1] - P[1]) / l], m = [(P[0] + Z[0]) / 2, (P[1] + Z[1]) / 2], h = S.h(...m); S.kutu("sySiva", m, u, h - 0.5, l + 0.3, 0.34, 2.3, R.oren); S.kutu("syTrav", m, u, h + 1.8, l + 0.42, 0.5, 0.09, R.trav[3]); (S.duvarHat ||= []).push([P, Z]); }
    const L = [renk("#748f3a"), renk("#8aa446"), renk("#5f7c30"), renk("#a3a45a")]; for (let i = 0; i < (cep ? 50 : 270); i++) { const t = r(), k = r(); let x, y; if (k < 0.6) { x = -PX - 0.5 - r() ** 2 * 0.8; y = -3.4 + t * 7.6; } else if (k < 0.8) { x = -4.4 - r() * 3.6; y = -5.5 + r() * 9; } else { x = -3 + t * 7; y = -PY - 0.5 - r() ** 2 * 0.5; } if (Math.hypot(x + 5.2, y + 3.6) < 0.9) continue; ot(Y("syOt"), W(x, y, 0), 0.1 + r() ** 2 * 0.3, r, L, 7); } for (let i = 0; i < (cep ? 5 : 16); i++) { const s = r() < 0.5, x = s ? A.X - r() * 3.6 : A.X + 0.05, y = s ? -A.Y - 0.06 : -A.Y + r() * 4; if (Math.abs(y) < 0.8 && !s) continue; ot(Y("syOt"), W(x, y, AZ), 0.07 + r() * 0.12, r, L, 5); }
  }
  void profil;
  // Çevre (30. tur): yalnız fotoğraflarda görülen parçalar
  renkAyar(o, { syTrav: [0.977, 1.06, 1.197], syTas: [0.977, 1.06, 1.197] }); // 31. tur: fotoğraftan ölçülen renk
  return cevre30(S, o, (A) => {
    // Türbenin ardını kapatan gür ağaçlar, önde duvar üstünden taşan otlar
    for (const [x, y, H, R] of [[7.2, 8.4, 5.2, 2.0], [10.2, 5.4, 5.0, 1.9], [4.0, 10.4, 5.4, 2.1], [12.4, 1.8, 4.6, 1.7]]) A.fidan([x, y], { H, R, n: 3200, b: 0.12, K: YES.simsir }); for (const [x, y, R] of [[-1.6, -4.6, 0.45], [0.6, -5.4, 0.4], [-3.4, -4.0, 0.35], [2.6, -6.4, 0.5]]) A.cali([x, y], { R, H: R * 1.3, n: 320, b: 0.055, K: YES.acik });
  });
}
