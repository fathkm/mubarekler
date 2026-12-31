// ÇAĞIRGAN VELÎ TÜRBESİ (Boyluca, Alucra): yeşil derzli kaba taş sekizgen gövde, geniş saçaklı turkuaz oluklu sac çatı.
// Dayanak: Commons'taki tek fotoğraf (Girtab2828, CC BY-SA 4.0). Kamerası çözüldü: köşeler, saçak, tepe.
// Var olan: üç yüz, iki kemerli pencere, taş sıraları, yeşil derzler, yeşil saçak altı, sac çatı, alem, yandaki turkuaz ek, beyaz yol, taş, kuru otlar.
// Tahmin: yönü (güney sayıldı; yamaç ve ışıktan), ölçeği (kayıttaki taban), arkadaki yüzler (sade), ekin görünmeyen kısmı, kapının yeri. İçi çizilmedi.
// Sapma: öndeki iki meşe gövdesi pencereyi kapattığı için yana alındı.
// Yerel eksen: b bakana doğru, a sağa; h = 0 taş gövdenin dibi.
import { cevreEkle, yesillik } from "./bulut-d-cevre.js";
import { cubuk } from "./hudayi.js";
import { kar, PI } from "./cimcime-ortak.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { D4, kapa, duvarSil } from "./vezir-ortak.js";
import { kirSer } from "./bulut-d-ortak.js";
import { kut, otlar } from "./bulut-d-ahlat.js";
import { tasKabart, yuzDiz } from "./bulut-d-tas32.js";
import { cvMalzeme, R, SIRA, EN, TAS } from "./cagirgan-veli-doku.js";

const AP = 3.0, ROT = 0.309, S = AP * Math.tan(PI / 8), HG = 2.45, HS = 2.827, AS = 3.57, HT = 4.95, uv = [0, 0, 1, 0, 1, 1, 0, 1], yum = (t) => { const q = Math.min(1, Math.max(0, t)); return q * q * (3 - 2 * q); };
const kemer = (w, h0, s, t, n = 12) => { const L = [[-w, h0], [w, h0]]; for (let i = 0; i <= n; i++) { const q = i / n; L.push([w * Math.cos((q * PI) / 2) ** 0.85, s + (t - s) * Math.sin((q * PI) / 2)]); } for (let i = n - 1; i >= 0; i--) { const q = i / n; L.push([-w * Math.cos((q * PI) / 2) ** 0.85, s + (t - s) * Math.sin((q * PI) / 2)]); } return L; };
const PIC = kemer(0.26, 1.12, 1.82, 2.14), PDI = kemer(0.52, 0.82, 1.82, 2.42), YOL = [[-0.6, 9.5], [-0.35, 7.2], [0.2, 5.5], [1.35, 4.35], [2.5, 3.3], [3.7, 2.6], [5.2, 2.2]];
export function cagirganVeli(Sh) {
  const X = eksen(Sh, [0, 0], 172, [6, 6], 0.3), { ab, W, P, g } = X, cep = !!Sh.cep, ham = X.yer, uz = (a, b) => Math.max(0, Math.hypot(a, b) - 9);
  const Zd = (a, b) => { const q = yum(uz(a, b) / 9), y = -0.26 + 0.05 * a + 0.03 * Math.sin(a * 1.1) * Math.sin(b * 0.9); return y + (Sh.ham(...P(a, b)) - g + 0.05 - y) * q; };
  X.yer = (x, y, h) => { const [a, b] = ab(x, y), q = uz(a, b); return q > 9.5 ? ham(x, y, h) : g + Zd(a, b) - 0.35 * yum((9.5 - q) / 2); };
  const aci = (i) => ROT + ((i + 0.5) * PI) / 4, icK = (a, b) => Math.max(...Array.from({ length: 8 }, (_, i) => Math.sin(aci(i)) * a + Math.cos(aci(i)) * b));
  const o = sahneO(Sh, X, {
    merkez: P(0, 0), yari: 4, tepe: 5.9, vakit: "ogle", icKat: g, icMalzeme: () => cvMalzeme(Sh.cep), hedefKay: [0, 0], bakisAyar: { u: 0.03, e: 0.03, d: 10.2, dik: { s: 0.03, e: 0.03, d: 16 } }, yayDar: [-6, 5], alttan: 1,
    serbest: (x, y) => { const [a, b] = ab(x, y); if (icK(a, b) < AP + 0.4) return false; if (a > 2.7 && a < 8.6 && b > -6 && b < 0.9) return false; return Math.hypot(a, b) < 16 ? true : undefined; },
    dolu: [X.pol(Array.from({ length: 8 }, (_, i) => { const f = ROT + (i * PI) / 4, e = AP / Math.cos(PI / 8); return [Math.sin(f) * e, Math.cos(f) * e]; })), X.pol([[3.2, -5.4], [8, -5.4], [8, 0.4], [3.2, 0.4]])], sil: (q) => { const [a, b] = ab(...q.m); return Math.hypot(a, b) < 12; }, alan: [],
    agac: [["cinar", ...P(-4.5, 3.6), 1.3], ["cinar", ...P(4.9, 2.9), 1.35], ["cinar", ...P(-7.4, 1.6), 0.95], ["cinar", ...P(-7.5, -4), 0.7], ["cinar", ...P(7.6, 5.4), 0.55], ["cam", ...P(3.2, -8.5), 1.15], ["cam", ...P(7, -9), 1.2], ["cam", ...P(10.5, -5.5), 1.1], ["cinar", ...P(-3.5, -8.5), 0.7], ["cam", ...P(0, -11), 1.0]], yuru: [...P(-0.3, 9), ...P(0.9, 5)]
  });
  o.ziyaret = () => [
    { yol: [W(-1.2, 12.6, 1.5), W(-0.4, 10.4, 1.42)], bak: W(0.1, 0, 2.2), ad: "Çağırgan Velî Türbesi", yazi: "Alucra’nın Boyluca köyünde, ağaçların arasında duran sekiz kenarlı türbe. Gövdesi pembe ve gri kaba taştandır, derzleri yeşile boyanmıştır. Geniş saçaklı çatısı turkuaz oluklu sacla kaplıdır." },
    { yol: [W(-1.4, 6.6, 1.4), W(-0.7, 5.6, 1.4)], bak: W(-0.2, 2.9, 1.55), ad: "Pencereler", yazi: "Sivri kemerli küçük pencerelerin doğraması yeşildir ve kemerleri pembe taş çevreler. İçerisi fotoğrafta görünmez. Kaynağa göre Seyyid Mahmûd Çağırgan’ın 1422-1518 yılları arasında yaşadığı belirtilir." },
    { yol: [W(4.2, 7.6, 1.6), W(4.9, 6.2, 1.6)], bak: W(2.6, 0.6, 1.9), ad: "Yandaki ek", yazi: "Türbenin yanında turkuaz boyalı bir ek vardır; beyaz beton yol oraya çıkar. Tek fotoğraf yapıyı bu yandan gösterdiği için arkadaki yüzler sade bırakıldı. Köyde Çağırgan Velî adına anma günleri düzenlenir." }
  ];
  o.insan = () => []; duvarSil(Sh, (x, y) => { const [a, b] = ab(x, y); return Math.hypot(a, b) < 12; }); takimla(Sh, "cv", o, R.pembe, R.yesil, 4230); const { r, T_: K } = o, { Y, pano, yanlar } = K, cub = (ad, p, q, k, c, n = 6) => cubuk(Sh, "cv" + ad, p, q, k, c, n);
  const yuz = (i) => { const f = aci(i), s = Math.sin(f), c = Math.cos(f); return (u, h, d = 0) => W(s * (AP + d) + c * u, c * (AP + d) - s * u, h); };

  function turbe() {
    for (let i = 0; i < 8; i++) {
      const n = yuz(i), pen = i === 7 || i === 6, H0 = SIRA[0]; // 7: öndeki yüz, 6: soldaki
      pano("cvBlok", n, D4(-S, S, H0, HG), 0, R.tas, (u, h) => [((u + S) / EN + (i % 2) * 0.5) * 0.9999, (h - H0) / (HG - H0)], pen ? [PDI] : []);
      if (!cep || pen || i === 0) { const U = (u, h) => [((u + S) / EN + (i % 2) * 0.5) * 0.9999, (h - H0) / (HG - H0)], B = TAS.filter(([, t]) => (i % 2 ? t > 0.501 : t < 0.501)).map(([a, b, s]) => [a, b, SIRA[s], SIRA[s + 1]]), L = yuzDiz(B, EN, S / EN + (i % 2) * 0.5, () => [-S, S], [H0, HG], []).flatMap(([u, v, a, b]) => { const g = 0.022, q = (h) => { let w = 0; for (let t = 0; t < PDI.length; t++) { const A = PDI[t], C = PDI[(t + 1) % PDI.length]; if ((A[1] - h) * (C[1] - h) <= 0 && A[1] !== C[1]) w = Math.max(w, Math.abs(A[0] + ((C[0] - A[0]) * (h - A[1])) / (C[1] - A[1]))); } return w; }, w = pen ? Math.max(q(a + 0.02), q(b - 0.02), q((a + b) / 2)) + 0.03 : 0; return (w > 0.04 && u < w && v > -w ? [[u, -w], [w, v]] : [[u, v]]).filter(([p, z]) => z - p > 0.1).map(([p, z]) => [p + g, z - g, a + g, b - g]); }); tasKabart(Y("Blok"), n, L, U, kar(R.tas, 1.05), r, { D: 0.06, us: 5, n: cep ? 4 : 5, m: cep ? 3 : 4, tas: 0.3 }); } // bosaj yüzlü bloklar
      kut(Y("Tas"), n, -S - 0.02, S + 0.02, -0.12, H0, -0.05, 0.05, R.beton, 2); kut(Y("Tas"), n, -S - 0.05, S + 0.05, -0.9, -0.12, -0.05, 0.12, kar(R.beton, 0.92), 2); kirSer(K, "cvKir", n, [-S, S, H0, HG], pen ? [PDI] : [], i * 0.21, 0.006, 5);
      if (pen) {
        pano("cvTas", n, PDI, 0.035, R.pembe, (u, h) => [u / 1.6, h / 1.6], [PIC]); yanlar("cvDuzB", n, kapa(PDI), 0.035, 0, R.koyuY); yanlar("cvTas", n, kapa(PIC), 0.035, -0.26, kar(R.pembe, 0.6)); pano("cvPar", n, PIC, -0.26, R.kara); { const dz = kar(R.pembe, 0.62), hat = (u0, h0, u1, h1) => cub("DuzB", n(u0, h0, 0.036), n(u1, h1, 0.036), 0.005, dz, 4); for (const s of [-1, 1]) { hat(s * 0.27, 1.82, s * 0.51, 1.82); hat(s * 0.27, 1.34, s * 0.51, 1.34); hat(s * 0.27, 1.12, s * 0.51, 1.12); hat(s * 0.2, 2.02, s * 0.4, 2.22); } hat(-0.5, 1.11, 0.5, 1.11); hat(0, 2.15, 0, 2.41); }
        const c = R.yakaY, y = Y("DuzB"), z0 = -0.24, z1 = -0.19, ku = (a, b, e, d) => kut(y, n, a, b, e, d, z0, z1, c);
        ku(-0.26, -0.215, 1.12, 1.84); ku(0.215, 0.26, 1.12, 1.84); ku(-0.03, 0.03, 1.12, 1.8); for (const h of [1.12, 1.44, 1.74]) ku(-0.26, 0.26, h, h + 0.05); const kv = PIC.slice(2); for (let j = 1; j < kv.length; j++) cub("DuzB", n(...kv[j - 1].map((v, t) => (t ? v - 0.02 : v * 0.92)), -0.215), n(...kv[j].map((v, t) => (t ? v - 0.02 : v * 0.92)), -0.215), 0.022, c, 5); for (const s of [-1, 1]) { let on = null; for (let j = 0; j <= 6; j++) { const q = j / 6, p = n(s * 0.13 * Math.sin((q * PI) / 2), 1.79 + 0.24 * q, -0.215); if (on) cub("DuzB", on, p, 0.015, c, 5); on = p; } }
      }
      // Saçak altı ve çatı
      const s1 = AS * Math.tan(PI / 8), d = AS - AP, y = Y("DuzB"), ks = s1 * 1; y.dort(n(S, HG - 0.02, 0.02), n(-S, HG - 0.02, 0.02), n(-ks, HS - 0.05, d), n(ks, HS - 0.05, d), uv, kar(R.yesil, 0.62)); y.dort(n(-S, HG - 0.02, 0.02), n(S, HG - 0.02, 0.02), n(S, HG - 0.12, 0.02), n(-S, HG - 0.12, 0.02), uv, R.koyuY); kut(y, n, -S - 0.02, S + 0.02, HG - 0.14, HG - 0.02, 0, 0.06, kar(R.yesil, 0.55)); kut(y, n, -ks, ks, HS - 0.09, HS - 0.01, d - 0.03, d, R.yesil);
      const nx = cep ? 24 : 56, L = Math.hypot(AS + 0.05, HT - HS); ag(Y("Sac"), (a, b) => { const t = b, e = (AS + 0.05) * (1 - t) + 0.02, u = (a / nx - 0.5) * 2 * Math.tan(PI / 8) * e; return n(u, HS + (HT - HS) * t + (a % 2 ? 0.014 : 0), e - AP); }, nx, 1, () => R.sac, (a, b) => { const e = (AS + 0.05) * (1 - b); return [(a / nx - 0.5) * 2 * Math.tan(PI / 8) * e + i * 0.3, (b * L) / 2]; });
      cub("DuzB", n(-ks, HS + 0.02, d + 0.03), n(0, HT + 0.02, -AP), 0.028, kar([0.35, 0.6, 0.66], 0.8), 5);
      if (i === 7 || i === 0 || i === 6) kut(y, n, 0.05, 0.75, HG + 0.02, HG + 0.07, 0.1, 0.16, R.flor);
    }
    // Alem
    const pr = [[0.17, HT - 0.09], [0.15, HT + 0.02], [0.08, HT + 0.07], [0.03, HT + 0.13], [0.03, HT + 0.17], [0.075, HT + 0.22], [0.03, HT + 0.28], [0.025, HT + 0.31], [0.065, HT + 0.36], [0.025, HT + 0.41], [0.022, HT + 0.45], [0.05, HT + 0.5], [0.02, HT + 0.55], [0.014, HT + 0.7]]; Sh.torna("cvPar", P(0, 0), pr.map(([q, h]) => [q, g + h]), 16, R.alem, 1, 1);
    { const f = 0.03, V = (u, h) => W(u, 0, HT + 0.79 + h); void f; let on = null; for (let i = 0; i <= 20; i++) { const t = PI / 2 + 0.55 + (i / 20) * (2 * PI - 1.1), p = V(Math.cos(t) * 0.085, Math.sin(t) * 0.085); if (on) cub("Par", on, p, 0.006 + 0.01 * Math.sin((i / 20) * PI), R.alem, 6); on = p; } const st = Array.from({ length: 10 }, (_, i) => { const t = PI / 2 + (i * PI) / 5, q = i % 2 ? 0.017 : 0.042; return V(Math.cos(t) * q, Math.sin(t) * q); }), o2 = V(0, 0); for (let i = 0; i < 10; i++) Y("Par").dort(o2, st[i], st[(i + 1) % 10], st[(i + 1) % 10], uv, R.alem); }
  }
  function ek() {
    const D = (p, q, k, bos) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), t = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], n = (u, h, d = 0) => W(p[0] + t[0] * u - t[1] * d, p[1] + t[1] * u + t[0] * d, h); pano("cvDuzB", n, D4(0, l, -0.8, 2.25), 0, kar(R.turkuaz, k), undefined, bos || []); kirSer(K, "cvKir", n, [0, l, 0, 2.25], bos || [], k, 0.006, 5); return n; }, K4 = [[3.12, 0.35], [7.9, 0.35], [7.9, -5.4], [2.4, -5.4]]; const pe = kemer(0.24, 1.0, 1.35, 1.58).map(([u, h]) => [u + 1.05, h]), n = D(K4[0], K4[1], 1, [pe]); D(K4[1], K4[2], 0.95); D(K4[2], K4[3], 0.9); yanlar("cvDuzB", n, kapa(pe), 0, -0.2, kar(R.turkuaz, 0.7)); pano("cvPar", n, pe, -0.2, R.kara); kut(Y("DuzB"), n, 0.72, 1.38, 0.93, 1.0, -0.02, 0.05, kar(R.pembe, 0.8));
    const H = 2.28, q = [[2.9, 0.8, H], [8.3, 0.8, H], [8.3, -5.8, H + 0.55], [2.6, -5.8, H + 0.55]]; Y("Sac").dort(...q.map((v) => W(...v)), [0, 0, 5.4, 0, 5.4, 3.3, 0, 3.3], kar(R.sac, 0.7)); Y("DuzB").dort(...[1, 0, 3, 2].map((i) => W(q[i][0], q[i][1], q[i][2] - 0.07)), uv, kar(R.koyuY, 0.6)); Y("DuzB").dort(W(2.9, 0.8, H - 0.07), W(8.3, 0.8, H - 0.07), W(8.3, 0.8, H), W(2.9, 0.8, H), uv, R.koyuY); Y("DuzB").dort(W(8.3, 0.8, H - 0.07), W(8.3, -5.8, H + 0.48), W(8.3, -5.8, H + 0.55), W(8.3, 0.8, H), uv, R.koyuY); Y("DuzB").dort(W(7.9, 0.35, 2.2), W(7.9, -5.4, 2.2), W(7.9, -5.4, H + 0.45), W(7.9, 0.35, H - 0.03), uv, kar(R.turkuaz, 0.9)); Y("DuzB").dort(W(7.9, -5.4, 2.2), W(2.4, -5.4, 2.2), W(2.4, -5.4, H + 0.45), W(7.9, -5.4, H + 0.45), uv, kar(R.turkuaz, 0.9));
  }
  const yolU = (a, b) => { let m = 9; for (let i = 0; i + 1 < YOL.length; i++) { const p = YOL[i], q = YOL[i + 1], dx = q[0] - p[0], dy = q[1] - p[1], t = Math.min(1, Math.max(0, ((a - p[0]) * dx + (b - p[1]) * dy) / (dx * dx + dy * dy))); m = Math.min(m, Math.hypot(a - p[0] - dx * t - 0.55, b - p[1] - dy * t - 0.45)); } return m; };
  function cevre() {
    const A = 17, n = 68; ag(Y("Cim"), (i, j) => { const a = A - (2 * A * i) / n, b = -A + (2 * A * j) / n; return W(a, b, Zd(a, b)); }, n, n, (i, j) => { const q = 0.6 + 0.08 * Math.sin(i * 0.8 + j * 0.5); return [q, q * 0.94, q * 0.86]; }, (i, j) => [(A - (2 * A * i) / n) / 2.4, (-A + (2 * A * j) / n) / 2.4]);
    { const m = 48, at = (t) => { const s = t * (YOL.length - 1), i = Math.min(YOL.length - 2, Math.floor(s)), q = s - i, p = [YOL[Math.max(0, i - 1)], YOL[i], YOL[i + 1], YOL[Math.min(YOL.length - 1, i + 2)]], c = (k) => 0.5 * (2 * p[1][k] + (p[2][k] - p[0][k]) * q + (2 * p[0][k] - 5 * p[1][k] + 4 * p[2][k] - p[3][k]) * q * q + (3 * p[1][k] - p[0][k] - 3 * p[2][k] + p[3][k]) * q * q * q); return [c(0), c(1)]; }; ag(Y("Yol"), (i, j) => { const t = i / m, p = at(t), q = at(Math.min(1, t + 0.01)), v = at(Math.max(0, t - 0.01)), l = Math.hypot(q[0] - v[0], q[1] - v[1]), nn = [-(q[1] - v[1]) / l, (q[0] - v[0]) / l], w = 1.45, k = (j / 6) * w, a = p[0] - nn[0] * 0 + nn[0] * k * 1, b = p[1] + nn[1] * k * 1; return W(a, b, Zd(a, b) + (j % 6 ? 0.05 : -0.05)); }, m, 6, () => [1, 1, 1], (i, j) => [i / 9, j / 9]); }
    { const [a, b] = [0.69, 4.06], y = Y("Tas"), nu = 9, nv = 6; ag(y, (i, j) => { const f = (i / nu) * 2 * PI, t = j / nv, q = 0.2 * Math.sqrt(Math.max(0, 1 - t * t * 0.96)) * (0.8 + 0.3 * Math.sin(f * 2 + 1)); return W(a + Math.sin(f) * q, b + Math.cos(f) * q * 0.7, Zd(a, b) - 0.1 + 0.55 * t); }, nu, nv, (i, j) => kar(R.kaya, 1.1 + 0.2 * Math.sin(i * 2.3 + j)), (i, j) => [i / 9, j / 6]); }
    const M = cep ? 0.2 : 1, bos = (a, b) => icK(a, b) < AP + 0.12 || (a > 2.4 && a < 7.9 && b > -5.4 && b < 0.4) || yolU(a, b) < 0.85; otlar(K, W, Zd, r, 52000 * M, (q) => { const f = q() * 6.28, l = 16 * Math.sqrt(q()), a = Math.cos(f) * l, b = Math.sin(f) * l; return bos(a, b) ? null : [a, b, 0.06 + 0.22 * q() * q()]; }, [...R.ot, ...R.ot, ...R.yesO]);
    otlar(K, W, Zd, r, 9000 * M, (q) => { const a = -6.4 + 4.8 * q(), b = 3.4 + 2.6 * q() - 0.25 * (a + 2); return bos(a, b) ? null : [a, b, 0.3 + 0.6 * q() * q()]; }, R.ot);
  }
  o.yap = () => { turbe(); ek(); cevre(); bosalt(Sh, o, [[-13, 13, -14, 13]]); };
  // Yolun sağındaki meşe çalısı ile soldaki kuru otların arkasındaki çalılar
  cevreEkle(Sh, o, (q) => { for (const [a, b, R, H, n] of [[4.0, 4.6, 0.75, 1.5, 900], [4.9, 5.2, 0.6, 1.1, 500], [-5.2, 1.2, 0.8, 1.1, 650], [-6.4, 0.2, 0.9, 1.2, 650]]) yesillik(Sh, P(a, b), g + Zd(a, b) - 0.05, { R, H, n, K: ["#4c6431", "#5f7a3c", "#3a4f27", "#748a4a"] }, q); });
  return o;
}
