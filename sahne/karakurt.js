// KARAKURT TÜRBESİ (Karalar, Kırşehir): sekiz kenarlı kesme taş gövde, sivri taş külah; yanında kurşun kubbeli cami.
// Dayanak: Commons'taki tek fotoğraf (Buzancar, CC BY-SA 4.0). Kamerası çözüldü: köşeler, saçak, külah ucu, çevre duvarı.
// Var olan: iki geniş yüz ile yanlarındaki iki dar görünen yüz, çerçeveli demirli pencere, sağdaki ikinci pencere, külah, çevre duvarı, caminin kubbesi ve eki, küçük kulübe, direkler.
// Tahmin: yönü (yokuş yukarıdan bakıldığı için doğu sayıldı), ölçeği (kayıttaki kenar boyu), arkadaki yüzler (sade), kapının yeri, caminin görünmeyen kısmı. İçi çizilmedi.
// Sapma: soldaki tahta direk pencerenin önüne geldiği için sola alındı.
// Yerel eksen: b bakana doğru, a sağa; h = 0 gövdenin dibi.
import { cevreEkle, yesillik } from "./bulut-d-cevre.js";
import { cubuk } from "./hudayi.js";
import { kar, PI } from "./cimcime-ortak.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { D4, kapa, duvarSil } from "./vezir-ortak.js";
import { kirSer } from "./bulut-d-ortak.js";
import { kut, otlar } from "./bulut-d-ahlat.js";
import { tasKab, yuzDiz } from "./bulut-d-tas32.js";
import { kqMalzeme, R, ILK, SON, DIZ } from "./karakurt-doku.js";

const AP = 3.5, HB = 4.92, HK = 10.82, S = AP * Math.tan(PI / 8), uv = [0, 0, 1, 0, 1, 1, 0, 1], yum = (t) => { const q = Math.min(1, Math.max(0, t)); return q * q * (3 - 2 * q); };
const PE = [-0.35, 0.35, 0.33, 1.36], DV = [[-10.5, -3], [-9.6, 3.9], [-5.8, 5.2], [3.2, 8.06], [4.6, 5.6]], DH = 0.92, CM = [-1.4, 7.8, -13.6, -4.3];
const ic = (a, b) => { let v = false; const p = [...DV, [5.5, 2], [8, -4], [8, -15], [-10.5, -15]]; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > b !== p[j][1] > b && a < ((p[j][0] - p[i][0]) * (b - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) v = !v; return v; };
export function karakurt(Sh) {
  const X = eksen(Sh, [0, 0], 95, [7, 7], -1.0), { ab, W, P, g } = X, cep = !!Sh.cep, ham = X.yer, uz = (a, b) => Math.hypot(Math.max(-11 - a, a - 11, 0), Math.max(-14 - b, b - 14, 0));
  const yer0 = (a, b) => { if (ic(a, b)) return -0.18 - 0.05 * Math.max(0, -b - 3); const d = b - (6.6 + 0.3 * a); return 0.66 + 0.135 * Math.max(0, d) - (d < 0 ? 0.09 * -d : 0) + 0.03 * Math.sin(a * 1.1) * Math.sin(b * 0.9); };
  const Zd = (a, b) => { const q = yum(uz(a, b) / 8), y = yer0(a, b); return y + (Sh.ham(...P(a, b)) - g + 0.05 - y) * q; };
  X.yer = (x, y, h) => { const [a, b] = ab(x, y), q = uz(a, b); return q > 8.5 ? ham(x, y, h) : Math.hypot(a, b) < 0.01 ? g : g + Zd(a, b) - 0.4 * yum((8.5 - q) / 2); };
  const icK = (a, b) => Math.max(...Array.from({ length: 8 }, (_, i) => { const f = ((i + 0.5) * PI) / 4; return Math.sin(f) * a + Math.cos(f) * b; }));
  const o = sahneO(Sh, X, {
    merkez: P(0, 0), yari: 5, tepe: 11.2, vakit: "ogle", icKat: g, icMalzeme: () => kqMalzeme(Sh.cep), hedefKay: [0, 0], bakisAyar: { u: 0.04, e: 0.1, d: 15.8, dik: { s: 0.04, e: 0.1, d: 24 } }, yayDar: [-4, 3], alttan: 1,
    serbest: (x, y) => { const [a, b] = ab(x, y); if (icK(a, b) < AP + 0.4) return false; if (a > CM[0] - 0.4 && a < CM[1] + 0.4 && b > CM[2] - 0.4 && b < CM[3] + 0.4) return false; if (a > 2 && a < 6.3 && b > -5 && b < 0.9) return false; return Math.hypot(a, b) < 22 ? true : undefined; },
    kamBos: (x, y) => { const [a, b] = ab(x, y); return uz(a, b) < 6 && icK(a, b) > AP + 0.5 && b > 2 ? g + Zd(a, b) + 1.0 : undefined; },
    dolu: [X.pol(Array.from({ length: 8 }, (_, i) => { const f = (i * PI) / 4, e = AP / Math.cos(PI / 8); return [Math.sin(f) * e, Math.cos(f) * e]; })), X.pol([[CM[0], CM[2]], [CM[1], CM[2]], [CM[1], CM[3]], [CM[0], CM[3]]])], sil: (q) => { const [a, b] = ab(...q.m); return Math.hypot(a, b) < 13; }, alan: [],
    agac: [["cinar", ...P(-10.2, 1.5), 1.7], ["cinar", ...P(-12.5, -6), 1.1], ["cinar", ...P(-7.5, -12), 0.9], ["cinar", ...P(-14, 4), 0.95], ["cinar", ...P(11, -3), 0.7]], yuru: [...P(1, 18), ...P(0.5, 11)]
  });
  o.ziyaret = () => [
    { yol: [W(2.6, 19, Zd(2.6, 19) + 1.7), W(2.0, 15.5, Zd(2, 15.5) + 1.7)], bak: W(0.3, 0, 4.6), ad: "Karakurt Türbesi", yazi: "Karakurt kaplıcasının yanındaki kümbette halkın Karakurt Baba ya da Kalender Baba dediği zat anılır. Kim olduğu ve ne zaman yaşadığı bilinmez. Kaynağa göre kitabesi yoktur; külliye 13-14. yüzyıla tarihlenir." },
    { yol: [W(-4.2, 11, Zd(-4.2, 11) + 1.7), W(-3.4, 8.2, 2.35)], bak: W(-1.3, 3.2, 1.35), ad: "Pencere ve taş örgü", yazi: "Gövde sıra sıra kesme taştan örülmüştür. Küçük demirli pencereyi silmeli bir taş çerçeve sarar. Yapı çevresindeki zeminden alçakta kalır; önünden taş kapaklı bir duvar geçer. İçerisi fotoğrafta görünmez." },
    { yol: [W(9.5, 11, Zd(9.5, 11) + 1.7), W(11, 5.8, Zd(11, 5.8) + 1.9)], bak: W(2.4, -2.2, 3.4), ad: "Yandaki cami", yazi: "Kümbet, kurşun kubbeli bir camiye bitişiktir. Tek fotoğraf yapıyı bu yandan gösterir; arkada kalan yüzler ile caminin görünmeyen bölümleri sade bırakıldı. Kapının hangi yanda olduğu fotoğraftan anlaşılmıyor." }
  ];
  o.insan = () => []; duvarSil(Sh, (x, y) => { const [a, b] = ab(x, y); return Math.hypot(a, b) < 14; }); takimla(Sh, "kq", o, R.koyu, R.koyu, 4130); const { r, T_: K } = o, { Y, pano, yanlar } = K, cub = (p, q, k, c, n = 6) => cubuk(Sh, "kqDuzB", p, q, k, c, n);
  const yuz = (f, ap = AP) => { const s = Math.sin(f), c = Math.cos(f); return (u, h, d = 0) => W(s * (ap + d) + c * u, c * (ap + d) - s * u, h); }, tU = (kay) => (u, h) => [u / 5.2 + kay, (h - ILK) / (SON - ILK)];

  function turbe() {
    for (let i = 0; i < 8; i++) {
      const n = yuz(((i + 0.5) * PI) / 4), pen = i === 7 || i === 1, pe = D4(PE[0], PE[1], PE[2], PE[3]); // i = 7: soldaki geniş yüz, i = 1: sağdaki dar görünen yüz
      pano("kqYan", n, D4(-S, S, -0.8, HB), 0, kar(R.tas, 1), tU(i * 0.29), pen ? [pe] : []);
      if (!cep || pen || i === 0) { const t = i * 0.29; tasKab(Y("Yan"), n, yuzDiz(DIZ, 5.2, t, () => [-S + 0.02, S - 0.02], [-0.2, HB - 0.1], pen ? [[PE[0] - 0.45, PE[1] + 0.45, -0.2, PE[3] + 0.5]] : []), tU(t), kar(R.tas, 1.04), r, { d: [0.006, 0.045], e: 0.01, pah: 0.018 }); } // her taş ayrı ölçüde taşar
      kirSer(K, "kqKir", n, [-S, S, -0.2, HB], pen ? [pe] : [], i * 0.23, 0.006, 5);
      if (pen) {
        yanlar("kqTas", n, kapa(pe), 0, -0.45, kar(R.tas, 0.62)); pano("kqDuzB", n, pe, -0.45, R.kara); for (let j = 0; j <= 4; j++) { const u = PE[0] + 0.03 + (0.64 * j) / 4; cub(n(u, PE[2], -0.12), n(u, PE[3], -0.12), 0.011, R.demir, 5); } for (let j = 0; j <= 5; j++) { const h = PE[2] + 0.03 + (0.97 * j) / 5; cub(n(PE[0], h, -0.12), n(PE[1], h, -0.12), 0.011, R.demir, 5); }
        const cer = (e, w, d0, d1, k) => { const y = Y("Tas"), [u0, u1, h0, h1] = [PE[0] - e, PE[1] + e, -0.1, PE[3] + e * 1.05]; kut(y, n, u0 - w, u0, h0, h1 + w, d0, d1, kar(R.tas, k), 2); kut(y, n, u1, u1 + w, h0, h1 + w, d0, d1, kar(R.tas, k), 2); kut(y, n, u0, u1, h1, h1 + w, d0, d1, kar(R.tas, k), 2); }; cer(0.28, 0.07, 0, 0.05, 0.95); cer(0.37, 0.05, 0, 0.025, 0.85); cer(0.02, 0.05, 0, 0.02, 0.9); kut(Y("Tas"), n, PE[0] - 0.02, PE[1] + 0.02, PE[2] - 0.12, PE[2], -0.02, 0.03, kar(R.tas, 0.95), 2);
      }
      // Silmeli saçak ve külah
      const y = Y("Tas"), s = Math.tan(PI / 8), kat = [[0, HB - 0.1], [0.05, HB - 0.08], [0.06, HB], [0.02, HB + 0.02], [0.09, HB + 0.1], [0.1, HB + 0.18], [0.03, HB + 0.24]]; for (let j = 1; j < kat.length; j++) { const [d0, h0] = kat[j - 1], [d1, h1] = kat[j], e0 = (AP + d0) * s, e1 = (AP + d1) * s; y.dort(n(-e0, h0, d0), n(e0, h0, d0), n(e1, h1, d1), n(-e1, h1, d1), [0, j * 0.05, 1.4, j * 0.05, 1.4, j * 0.05 + 0.05, 0, j * 0.05 + 0.05], kar(R.koyu, 0.7 + 0.08 * (j % 3))); }
      const nz = 22, q0 = AP + 0.03, z0 = HB + 0.24; for (let j = 0; j < nz; j++) { const t0 = j / nz, t1 = (j + 1) / nz, bom = (t) => 0.14 * Math.sin(PI * t) * (1 - t), q = (t) => Math.max(0.02, q0 * (1 - t) + bom(t)), z = (t) => z0 + (HK - z0) * t, a0 = q(t0), a1 = q(t1), kir = (t) => 0.5 + 0.5 * yum((t - 0.05) / 0.22), k = (kir(t0) + kir(t1)) / 2; Y("Yan").dort(n(-a0 * s, z(t0), a0 - AP), n(a0 * s, z(t0), a0 - AP), n(a1 * s, z(t1), a1 - AP), n(-a1 * s, z(t1), a1 - AP), [i * 0.37 - (a0 * s) / 5.2, t0, i * 0.37 + (a0 * s) / 5.2, t0, i * 0.37 + (a1 * s) / 5.2, t1, i * 0.37 - (a1 * s) / 5.2, t1], [k, k * (1.01 - 0.02 * k), k * (1.06 - 0.06 * k)]);
        { const u = 0.012 + 0.022 * Math.abs(Math.sin(j * 2.3 + i)) * (1 - t0), b0 = a0 + u, zt = z(t0) + 0.02, zu = z(t0) + (z(t1) - z(t0)) * 0.94, au = q(t0 + (t1 - t0) * 0.94) + u * 0.4, K0 = [k, k * (1.01 - 0.02 * k), k * (1.06 - 0.06 * k)], U = (a, t) => [i * 0.37 - (a * s) / 5.2, t, i * 0.37 + (a * s) / 5.2, t]; if (t0 < 0.9) { Y("Yan").dort(n(-b0 * s, zt, b0 - AP), n(b0 * s, zt, b0 - AP), n(au * s, zu, au - AP), n(-au * s, zu, au - AP), [...U(a0, t0), i * 0.37 + (a1 * s) / 5.2, t1, i * 0.37 - (a1 * s) / 5.2, t1], K0); Y("Yan").dort(n(-a0 * s, zt - 0.02, a0 - AP - 0.02), n(a0 * s, zt - 0.02, a0 - AP - 0.02), n(b0 * s, zt, b0 - AP), n(-b0 * s, zt, b0 - AP), [...U(a0, t0), i * 0.37 + 0.2, t0 + 0.004, i * 0.37 - 0.2, t0 + 0.004], kar(K0, 0.5)); } } }
    }
  }
  function cami() {
    const [a0, a1, b0, b1] = CM, H = 3.4, ko = [[a0, b1], [a1, b1], [a1, b0], [a0, b0]], duv = (p, q, h0, h1, k = 1, kay = 0) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), t = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], N = (u, h, d = 0) => W(p[0] + t[0] * u - t[1] * d, p[1] + t[1] * u + t[0] * d, h); pano("kqYan", N, D4(0, l, h0, h1), 0, kar(R.tas, k), tU(kay)); return [N, l]; };
    for (let i = 0; i < 4; i++) { const [N, l] = duv(ko[i], ko[(i + 1) % 4], -1.4, H, 1.04, i * 0.3); kut(Y("Tas"), N, -0.1, l + 0.1, H - 0.22, H - 0.08, 0, 0.1, R.tas, 2); kut(Y("DuzB"), N, -0.22, l + 0.22, H - 0.08, H + 0.02, -0.3, 0.24, kar(R.kursun, 0.8)); }
    const [ca, cb] = [(a0 + a1) / 2, (b0 + b1) / 2], y = Y("DuzB"), kr = ko.map(([a, b]) => [a + (a < ca ? -0.24 : 0.24), b + (b < cb ? -0.24 : 0.24)]); y.dort(...kr.map(([a, b]) => W(a, b, H + 0.02)), uv, kar(R.kursun, 0.9));
    const RD = 4.72, pr = [[RD + 0.35, H + 0.03], [RD + 0.1, H + 0.14], [RD - 0.12, H + 0.38], ...Array.from({ length: 12 }, (_, i) => { const f = 0.16 + ((PI / 2 - 0.16) * (i + 1)) / 12; return [RD * Math.cos(f) + 0.001, H + 3.25 * Math.sin(f)]; })], ns = cep ? 32 : 64; ag(y, (i, j) => { const f = (i / ns) * 2 * PI, [q, h] = pr[j]; return W(ca + Math.sin(f) * q, cb + Math.cos(f) * q, h); }, ns, pr.length - 1, (i, j) => kar(R.kursun, 0.92 + 0.12 * Math.sin(i * 1.7) * Math.sin(j)), (i, j) => [i, j]);
    for (let i = 0; i < 24; i++) { const f = (i / 24) * 2 * PI; for (let j = 1; j < pr.length; j++) cub(W(ca + Math.sin(f) * pr[j - 1][0], cb + Math.cos(f) * pr[j - 1][0], pr[j - 1][1] + 0.02), W(ca + Math.sin(f) * pr[j][0], cb + Math.cos(f) * pr[j][0], pr[j][1] + 0.02), 0.04, kar(R.kursun, 0.78), 4); }
    // Araya giren alçak ek
    const E = [[2.6, 0.2], [5.6, 0.2], [5.6, -4.3]]; for (let i = 0; i < 2; i++) { const [N, l] = duv(E[i], E[i + 1], -1.2, 2.38, 0.9, 0.17 + i); kut(Y("Tas"), N, 0, l + 0.08, 2.24, 2.37, 0, 0.1, kar(R.tas, 0.9), 2); }
    const z = (a) => 2.42 + (5.95 - a) * 0.13; y.dort(W(2.4, 0.55, z(2.4)), W(5.95, 0.55, z(5.95)), W(5.95, -4.4, z(5.95)), W(2.4, -4.4, z(2.4)), uv, R.kursun); y.dort(W(2.4, 0.55, z(2.4) - 0.08), W(5.95, 0.55, z(5.95) - 0.08), W(5.95, 0.55, z(5.95)), W(2.4, 0.55, z(2.4)), uv, kar(R.kursun, 0.6)); y.dort(W(5.95, 0.55, z(5.95) - 0.08), W(5.95, -4.4, z(5.95) - 0.08), W(5.95, -4.4, z(5.95)), W(5.95, 0.55, z(5.95)), uv, kar(R.kursun, 0.6)); y.dort(W(5.95, 0.55, z(5.95) - 0.08), W(2.4, 0.55, z(2.4) - 0.08), W(2.4, -4.4, z(2.4) - 0.08), W(5.95, -4.4, z(5.95) - 0.08), uv, kar(R.kursun, 0.4)); for (let i = 0; i < 9; i++) { const b = 0.45 - i * 0.58; cub(W(2.4, b, z(2.4) + 0.02), W(5.92, b, z(5.92) + 0.02), 0.03, kar(R.kursun, 0.75), 4); }
  }
  function duvar() {
    // Çevre duvarı: içi görünen alçak duvar, üstünde kapak taşları
    for (let i = 0; i + 1 < DV.length; i++) { const p = DV[i], q = DV[i + 1], l = Math.hypot(q[0] - p[0], q[1] - p[1]), t = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], N = (u, h, d = 0) => W(p[0] + t[0] * u - t[1] * d, p[1] + t[1] * u + t[0] * d, h), M = (u, h, d = 0) => N(l - u, h, -0.3 - d), hu = i === 0 ? 0.6 : DH; pano("kqYan", N, D4(0, l, -0.6, hu), 0, kar(R.tas, 0.8), tU(i * 0.4)); pano("kqYan", M, D4(0, l, -0.6, hu), 0, kar(R.tas, 0.8), tU(i * 0.4)); const n = Math.round(l / 0.42); for (let j = 0; j < n; j++) kut(Y("Tas"), N, (j * l) / n + 0.006, ((j + 1) * l) / n - 0.006, hu, hu + 0.085 + 0.01 * r(), -0.36, 0.06, kar(R.tas, 1.02 + 0.2 * r()), 1.3); }
    // Küçük kulübe
    const [ka, kb] = [-6.5, -4], y = Y("DuzB"); for (let i = 0; i < 8; i++) { const f = (i + 0.5) * (PI / 4), n = (u, h, d = 0) => W(ka + Math.sin(f) * (1.0 + d) + Math.cos(f) * u, kb + Math.cos(f) * (1.0 + d) - Math.sin(f) * u, h), s = 0.414; pano("kqDuzB", n, D4(-s, s, -1.6, 0.86), 0, kar(R.kulube, 0.96 + 0.05 * (i % 2))); kut(y, n, -0.3, 0.3, 0.42, 0.74, -0.01, 0.012, R.kara); const e = 1.62, v = (q, h) => [n(-q * s, h, q - 1), n(q * s, h, q - 1)], A = v(e, 0.84), B = v(0.05, 1.62); y.dort(A[0], A[1], B[1], B[0], uv, kar(R.kursun, 1.5)); y.dort(A[1], A[0], v(1, 0.8)[0], v(1, 0.8)[1], uv, kar(R.kursun, 0.5)); cub(A[0], B[0], 0.02, kar(R.kursun, 0.8), 4); }
    // Direkler
    for (const [a, b, h, k] of [[-7.2, 7.4, 7.8, 0.11], [5.1, 5.4, 8.0, 0.09], [5.6, 5.3, 7.3, 0.1]]) Sh.torna("kqDuzB", P(a, b), [[k, g + 0.2], [k * 0.9, g + h * 0.6], [k * 0.8, g + h], [0.01, g + h + 0.01]], 12, R.direk, 1, 1); kut(y, (u, h, d) => W(5.1 + u, 5.4 + d, h), 0, 0.5, 6.9, 7.02, -0.05, 0.05, kar(R.direk, 0.7)); { const N = (u, h, d) => W(-7.2 + u, 7.4 + d, h); kut(y, N, -0.16, 0.16, 6.45, 6.85, 0.1, 0.26, R.beyaz); }
  }
  function cevre() {
    const A = 19, n = 76; ag(Y("Cim"), (i, j) => { const a = A - (2 * A * i) / n, b = -A + ((2 * A + 6) * j) / n; return W(a, b, Zd(a, b)); }, n, n, (i, j) => { const q = 0.58 + 0.09 * Math.sin(i * 0.8 + j * 0.5); return [q, q, q * 0.95]; }, (i, j) => [(A - (2 * A * i) / n) / 2.6, (-A + ((2 * A + 2) * j) / n) / 2.6]);
    const m = 40; ag(Y("Toprak"), (i, j) => { const s = i / m, a = 9 - 20 * s, w = 1.5 + 0.7 * Math.sin(s * 9) + s * 1.4, b = 13.2 + 0.7 * Math.sin(s * 5) + (j / 8 - 0.5) * 2 * w; return W(a, b, Zd(a, b) + 0.03 * Math.sin((j / 8) * PI) - (j % 8 ? 0 : 0.05)); }, m, 8, () => [0.74, 0.7, 0.66], (i, j) => [i / 5, j / 7]);
    const Mo = cep ? 0.2 : 1; otlar(K, W, Zd, r, 46000 * Mo, (q) => { const f = q() * 6.28, l = 18.5 * Math.sqrt(q()), a = Math.cos(f) * l, b = Math.sin(f) * l; if (icK(a, b) < AP + 0.1 || (a > CM[0] && a < CM[1] && b > CM[2] && b < CM[3]) || (a > 2 && a < 5.6 && b > -4 && b < 0.2)) return null; if (Math.hypot(a, b) > 13.6 && b > 6) return null; if (Math.abs(b - 13.2) < 1.6 && a < 6 && q() < 0.85) return null; const d = b - (6.6 + 0.3 * a), yk = d > 0.4 && d < 4 && a > -2; return [a, b, (yk ? 0.12 : 0.05) + (yk ? 0.3 : 0.14) * q()]; }, [...R.ot, ...R.ot, ...R.kuru]);
  }
  o.yap = () => { turbe(); cami(); duvar(); cevre(); bosalt(Sh, o, [[-18, 18, -18, 19]]); };
  // Soldaki ağacın altındaki ve sağdaki direklerin dibindeki çalılar
  cevreEkle(Sh, o, (q) => { for (const [a, b, R, H, n] of [[-8.6, 2.6, 0.9, 1.1, 650], [-9.8, 4.2, 1.0, 1.0, 650], [6.6, 4.4, 0.7, 1.3, 600], [7.6, 5.4, 0.9, 1.5, 750], [7.0, 7.4, 0.7, 0.8, 500]]) yesillik(Sh, P(a, b), g + Zd(a, b) - 0.05, { R, H, n, K: ["#3f552b", "#506a35", "#2f4220"] }, q); });
  return o;
}
