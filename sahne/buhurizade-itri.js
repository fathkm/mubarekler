// BUHÛRÎZÂDE MUSTAFA ITRÎ (Edirnekapı): dört köşesinde kalın mermer ayaklar, üstünde silmeli mermer kiriş, aralarında yeşil demir parmaklık bulunan üstü açık kabir.
// Dayanak: Commons'taki tek serbest fotoğraf (Canercangul). Kamera çözümü bu fotoğraftan, sapma 2 piksel; ölçek göz yüksekliğinden (onda bir yanılabilir).
// Yön: uzun yüz batıdaki caddeye paralel alındı; fotoğrafta kuzey uçta görünen kapı ve arkasındaki apartman buna uyuyor. Kesin değildir.
// Tahminler: arka uzun yüz ile kuzey kısa yüz, çevredeki duvarın devamı. Üstünün açık olduğu, içerideki gür bitkilerden anlaşılıyor. Mezar taşı görünmediği için eklenmedi.
// Yerel eksen: a uzun yüze bakanın sağına (güney), b caddeye doğru; V(u, d, h): u güneybatı köşesinden (kuzey eksi), d uzun yüzden dışarı, h kaide üstünden (sokak kotundan 0,62 m yukarıda).
import { yum } from "./bursa-ortak.js";
import { kar, aralikAc } from "./cimcime-ortak.js";
import { cubuk } from "./hudayi.js";
import { orgu, silmeCok } from "./surici-orgu.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { D4, cali } from "./vezir-ortak.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { agacEkle, arac } from "./bulut-b-ortak.js";
import { itMalzeme, R } from "./buhurizade-itri-doku.js";
import { cevre30, YES } from "./cevre30.js";

const AZ = 286, C0 = [0, 0], L = 4.94, B = 2.78, F = 0.62, H = 1.554, H2 = 1.8, PU = 0.756, PD = 0.54, PE = 0.8, KAL = 0.5; // boy, en, kaide üstü, ayak boyu, kiriş üstü, ayağın uzun yüzdeki eni, kısa yüzde ön ve arka ayağın eni, kiriş kalınlığı
export function buhurizadeItri(S) {
  const X = eksen(S, C0, AZ, [12, 12], 0.12), { P, ab, W, g, Q, hat, pol } = X, cep = !!S.cep, V = (u, d, h) => W(u + L / 2, d + B / 2, h + F), bt = (u, d) => V(u, d, 0).slice(0, 2);
  const o = sahneO(S, X, {
    yari: 5, tepe: 2.9, vakit: "ogle", icMalzeme: () => itMalzeme(S.cep), icKat: g, merkez: X.C, hedefKay: [X.n[0] * 0.6, X.n[1] * 0.6], bakisAyar: { u: 0.62, e: 0.13, d: 7, dik: { s: 0.6, e: 0.17, d: 12.5 } }, yayDar: [-8, 8], yama: { m: P(0, 0), y: 15 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, Math.abs(a) - 9), Math.max(0, -5 - b, b - 7)), z = g - 0.1; return z + (h - z) * yum(0, 7, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (b > B / 2 + 1.3 && b < 7 && Math.abs(a) < 7) return true; if (Math.abs(a) < L / 2 + 0.5 && Math.abs(b) < B / 2 + 1.2) return false; if (b < -B / 2 - 1.2 && b > -5) return false; return undefined; },
    dolu: [Q(-L / 2 - 0.3, L / 2 + 0.3, -B / 2 - 0.3, B / 2 + 0.3)], sil: (b) => { if (b.tur === "cami") return false; const [a, c] = ab(...b.m); return Math.abs(a) < 8 && Math.abs(c) < 6; }, alan: [], agac: [], yuru: [...bt(-3, 4), ...bt(-1.5, 2)]
  });
  const Z = (h) => h - F;
  o.ziyaret = () => [
    { yol: [V(1.6, 6.0, Z(1.7)), V(1.5, 4.6, Z(1.7))], bak: V(-2.0, -0.4, 0.95), ad: "Buhûrîzâde Mustafa Itrî", yazi: "Tekbir ve Salât-ı Ümmiyye’nin bestekârı adına yapılmış kabirdir. Kabrinin tam yeri kaynaklarda kesin değildir. Dört mermer ayağın üstünde silmeli bir mermer kiriş dolaşır; görünmeyen yüzler yaklaşık çizildi." },
    { yol: [V(0.6, 2.6, Z(1.65)), V(0.2, 2.1, Z(1.62))], bak: V(-0.75, 0, 0.85), ad: "Köşe ayağı", yazi: "Ayağın caddeye bakan yüzünde oyma çerçeveli bir pano, üstünde küçük bir levha vardır. Levhanın yazısı fotoğraftan okunamadığı için boş bırakıldı." },
    { yol: [V(-1.9, 2.4, Z(1.65)), V(-2.2, 1.35, Z(1.68))], bak: V(-2.5, -1.4, 0.0), ad: "Parmaklığın içi", yazi: "Yeşil demir parmaklığın ardında gür bitkiler görülür. Mezar taşı fotoğrafta seçilmediği için çizilmedi. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => []; takimla(S, "it", o, R.duvar, R.duvarD, 2831); const T = arac(S, o, "it"), { r, Y, pano, yanlar, kutu, serit, zemin } = T, me = "itMermer", my = "itMermerY", ta = "itKufeki", de = "itBoya", iz = (ad, M, a, b, h0, h1, f, d, k = [1, 1, 1]) => pano(ad, M, D4(a, b, h0, h1), d, k, (u, h) => [f + u / 4, (h - h0) / (h1 - h0)]);
  const K = [[-L, 0], [0, 0], [0, -B], [-L, -B]], yuz = (i) => { const p = K[i], q = K[(i + 1) % 4], l = Math.hypot(q[0] - p[0], q[1] - p[1]), t = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], n = [-t[1], t[0]]; const M = (u, h, d = 0) => V(p[0] + t[0] * u + n[0] * d, p[1] + t[1] * u + n[1] * d, h); M.l = l; return M; }, pl = K.map((q) => bt(...q)), sag = (() => { let s = 0; for (let i = 0; i < 4; i++) { const p = pl[i], q = pl[(i + 1) % 4]; s += p[0] * q[1] - q[0] * p[1]; } return s > 0 ? pl : pl.slice().reverse(); })();
  void pol; void hat;
  /* ---------- Ayaklar ---------- */
  function ayak(M, x, w, e, pn) { // x: köşe, e: içe doğru yön; M yüz düzlemi
    const c = R.mermer[0], u0 = Math.min(x, x + e * w), u1 = Math.max(x, x + e * w); pano(me, M, D4(u0, u1, 0, H), 0, kar(c, pn ? 1.02 : 0.96)); if (!pn) { for (const q of [0.05, w - 0.05]) kutu(me, M, x + e * q, 0, 0.016, H, -0.01, 0.016, kar(c, 0.9)); return; }
    const m = (u0 + u1) / 2 - e * 0.0, pw = 0.155, h0 = 0.18, h1 = 1.37; for (const [q, k, d, t] of [[0, 0.018, 0.012, 0.62], [0.018, 0.026, 0.045, 1.08], [0.046, 0.012, 0.018, 0.72]]) { for (const s of [-1, 1]) kutu(me, M, m + s * (pw - q), h0 + q, k, h1 - h0 - 2 * q, -0.01, d, kar(c, t)); for (const h of [h0 + q, h1 - q - k]) kutu(me, M, m, h, 2 * (pw - q) + k, k, -0.01, d, kar(c, t)); }
    for (const s of [-1, 1]) for (const [q, t] of [[0.03, 0.8], [0.055, 0.88], [0.08, 0.84]]) kutu(me, M, m + s * (w / 2 - q), 0, 0.012, H, -0.01, 0.016, kar(c, t + 0.1)); if (pn === 2) { kutu(de, M, m - 0.0, 1.4, 0.225, 0.08, 0, 0.012, R.levha); for (const s of [-1, 1]) for (const h of [1.41, 1.462]) kutu(de, M, m + s * 0.102, h, 0.008, 0.008, 0, 0.016, [0.6, 0.55, 0.42]); } }
  function govde() { for (let i = 0; i < 4; i++) { const M = yuz(i), uz = i % 2 === 0, w = uz ? PU : i === 1 ? PD : PE, w2 = uz ? PU : i === 1 ? PE : PD, l = M.l, c = R.mermer[0]; ayak(M, 0, w, 1, uz ? 1 : 0); ayak(M, l, w2, -1, uz ? (i === 0 ? 2 : 1) : 0);
      // Ayağın açıklığa bakan yanı, kirişin altı ve içi
      const y = Y("Mermer"), uv = [0, 0, 0.12, 0, 0.12, 0.4, 0, 0.4]; y.dort(M(w, 0, 0), M(w, 0, -KAL), M(w, H, -KAL), M(w, H, 0), uv, kar(c, 0.9)); y.dort(M(l - w2, 0, -KAL), M(l - w2, 0, 0), M(l - w2, H, 0), M(l - w2, H, -KAL), uv, kar(c, 0.9)); pano(me, (u, h, d = 0) => M(l - u, h, -KAL - d), D4(KAL, w2, 0, H), 0, kar(c, 0.75)); pano(me, (u, h, d = 0) => M(l - u, h, -KAL - d), D4(l - w, l - KAL, 0, H), 0, kar(c, 0.75));
      pano(me, M, D4(-0.031, l + 0.031, H, H2), 0.031, kar(c, 0.98)); y.dort(M(0, H, -KAL), M(l, H, -KAL), M(l, H, 0.031), M(0, H, 0.031), [0, 0, l / 4, 0, l / 4, 0.12, 0, 0.12], kar(c, 0.6)); pano(me, (u, h, d = 0) => M(l - u, h, -KAL - d), D4(KAL, l - KAL, H, 2.05), 0, kar(c, 0.7));
      // Kiriş derzleri, yağmur izleri
      for (const u of uz ? [0.62, l * 0.42, l - 0.62] : [l * 0.5]) kutu(de, M, u, H, 0.006, H2 - H, 0.02, 0.0325, kar(R.mermerK[1], 0.45)); iz("itIz", M, 0, l, H - 0.03, 2.0, i * 0.3, 0.033, [0.62, 0.6, 0.55]); for (const [a, b] of [[0, w], [l - w2, l]]) { iz("itIz", M, a, b, 0.7, H, i * 0.21 + a, 0.005, [0.7, 0.68, 0.62]); iz("itNem", M, a, b, 0, 0.5, i * 0.4 + a, 0.006); }
      parmaklik(M, w, l - w2, uz ? 0.2 : 0.2); }
    // Silmeli saçak
    silmeCok(Y(me), sag, g + F, [[0.031, H2 - 0.01, 0.6], [0.05, H2, 0.8], [0.058, H2 + 0.02, 1.0], [0.05, H2 + 0.035, 0.7], [0.066, H2 + 0.045, 0.75], [0.112, H2 + 0.1, 0.86], [0.112, H2 + 0.108, 0.7], [0.112, H2 + 0.223, 0.98], [0.2, H2 + 0.226, 0.55], [0.205, H2 + 0.27, 1.0], [0.19, H2 + 0.285, 1.05], [-0.3, H2 + 0.3, 1.0]], R.silme); for (let i = 0; i < 4; i++) { const M = yuz(i); pano(me, (u, h, d = 0) => M(u, 2.1 + d, -h), D4(0, M.l, 0.28, KAL), 0, kar(R.silme, 0.95)); iz("itIz", M, -0.1, M.l + 0.1, 1.9, 2.025, 0.7 - i * 0.2, 0.114, [0.5, 0.48, 0.42]); }
    // Kademeli kaide: dik üst basamak, eğik yüz, dik alt yüz
    silmeCok(Y(my), sag, g + F, [[0.285, -0.75, 0.62], [0.285, -0.235, 0.86], [0.1, -0.075, 0.98], [0.082, -0.072, 0.75], [0.082, 0.0, 0.9], [-KAL, 0.002, 1.0]], R.mermerK[0]); for (let i = 0; i < 4; i++) { const M = yuz(i), n = i % 2 ? 2 : 5; for (let j = 1; j < n; j++) { const u = (M.l * (j + (r() - 0.5) * 0.3)) / n; cubuk(S, de, M(u, -0.075, 0.101), M(u, -0.235, 0.286), 0.005, kar(R.mermerK[1], 0.4), 4); cubuk(S, de, M(u, -0.235, 0.286), M(u, -0.7, 0.286), 0.005, kar(R.mermerK[1], 0.4), 4); } iz("itNem", M, -0.2, M.l + 0.2, -0.7, -0.25, i * 0.3, 0.288); } }
  /* ---------- Parmaklık: yuvarlak çubuklar, düğüm yerlerinde lokmalar ---------- */
  function parmaklik(M, a, b, ara) { const d = -0.15, n = Math.round((b - a) / ara), k = (b - a) / n, c = R.demir, h0 = 0.02, h1 = H; kutu(de, M, (a + b) / 2, h0, b - a, 0.06, d - 0.025, d + 0.025, c); for (const u of [a + 0.025, b - 0.025]) kutu(de, M, u, h0, 0.05, h1 - h0, d - 0.025, d + 0.025, kar(c, 0.9)); for (let i = 1; i < n; i++) cubuk(S, de, M(a + i * k, h0, d), M(a + i * k, h1, d), 0.0125, c, cep ? 5 : 7); for (let j = 0; j < 7; j++) { const h = 0.15 + j * 0.189; cubuk(S, de, M(a, h, d), M(b, h, d), 0.0125, c, cep ? 5 : 7); for (let i = 1; i < n; i++) { const u = a + i * k, Yb = Y("Boya"), s = 0.034, q = d + 0.024, t = d - 0.024; for (const [z, e] of [[q, 1], [t, -1]]) { const A = M(u - e * s, h + 0.022, z), B2 = M(u, h - 0.036, z), C2 = M(u + e * s, h + 0.022, z), D2 = M(u, h + 0.03, z); Yb.dort(A, B2, C2, D2, [0, 0, 0.02, 0, 0.02, 0.02, 0, 0.02], kar(c, 1.12)); } if (!cep) kutu(de, M, u, h - 0.014, 0.05, 0.036, d - 0.021, d + 0.021, c); } } }
  /* ---------- Çevre ---------- */
  function cevre() { const y0 = -F, c = R.tas; zemin("itParke", (a, d, h) => V(a, d, h), -10.5, 6.5, 1.0, 5.6, () => y0, 1.8, R.yol[0], 2); zemin("itKizil", (a, d, h) => V(a, d, h), -10.5, 6.5, 2.3, 3.1, () => y0 + 0.006, 1.8, R.yol[0], 2); zemin("itKizil", (a, d, h) => V(a, d, h), -10.5, -5.6, 1.0, 1.7, () => y0 + 0.006, 1.8, R.yol[0], 2);
    zemin("itParke", (a, d, h) => V(a, d, h), -10.5, -5.0, -B, 1.0, () => y0, 1.8, R.yol[0], 2); zemin("itToprak", (a, d, h) => V(a, d, h), -10.5, 6.5, -B - 1.0, 1.0, () => y0 - 0.02, 1.4, kar(R.toprak, 1.15), 1.2);
    // Uzun yüzün önündeki eski taş basamak
    { let u = -4.9; for (const [w, en] of [[1.05, 0.72], [1.1, 0.78], [1.0, 1.06], [1.15, 1.08], [1.0, 1.02]]) { const q = c[(r() * 3) | 0]; kutu(ta, (a, h, d = 0) => V(a, d, h), u + w / 2, y0 - 0.05, w - 0.02, 0.23 + r() * 0.02, 0.27, en, q); u += w; } for (let i = 0; i < (cep ? 80 : 320); i++) ot(Y("Ot"), V(-5 + r() * 5.4, r() < 0.5 ? 0.3 + r() * 0.04 : 1.0 + r() * 0.12, y0 + (r() < 0.5 ? 0.17 : 0)), 0.03 + r() ** 2 * 0.1, r, R.otA, 4); cali(S, "it", bt(-4.15, 0.48), g + 0.17, { R: 0.26, H: 0.3, n: 420, L: R.otA, r, boy: 0.028, ic: kar(R.ot[2], 0.35) }); }
    // Güney yüzün dibindeki gür bitki, içerideki ısırganlar
    cali(S, "it", bt(0.24, -0.62), g + 0.1, { R: 0.36, H: 1.05, n: 1500, L: R.otA, r, boy: 0.034, ic: kar(R.ot[2], 0.35) }); cali(S, "it", bt(0.62, -0.4), g, { R: 0.3, H: 0.6, n: 620, L: R.otA, r, boy: 0.034, ic: kar(R.ot[2], 0.35) }); cali(S, "it", bt(0.7, -2.3), g, { R: 0.4, H: 0.45, n: 620, L: R.ot, r, boy: 0.034, ic: kar(R.ot[2], 0.35) });
    zemin("itToprak", (a, d, h) => V(a, d, h), -L + 0.5, -0.5, -B + 0.5, -0.5, () => -0.16, 1.2, R.toprak, 0.8); for (let i = 0; i < (cep ? 12 : 26); i++) cali(S, "it", bt(-0.8 - r() * 3.4, -0.85 - r() * 1.1), g + F - 0.18, { R: 0.28 + r() * 0.16, H: 0.34 + r() * 0.34, n: 420, L: R.ot, r, boy: 0.034, ic: kar(R.ot[2], 0.35) });
    // Hazire yanındaki taş duvar ve demir direkli çit
    const D = -B - 1.25, Md = (u, h, z = 0) => V(u, D + z, h); orgu(Y("Tas"), Y("Harc"), Md, { u0: -10.5, u1: 6.8, h0: y0 - 0.1, h1: 0.62, boy: [0.17, 0.34], en: [0.26, 0.7], K: R.duvar, harc: R.duvarD, r, ince: !cep, g: 0.008, kose: 0.035, oyn: 0.016, pah: 0.018, kal: [-0.01, 0.03], dip: -0.03 }); kutu(ta, Md, -1.85, 0.6, 17.4, 0.09, -0.4, 0.05, R.beton); iz("itYosun", Md, -10.5, 6.8, y0, 0.3, 0.2, 0.036); for (let i = 0; i <= 6; i++) { const u = -10.2 + i * 2.75; kutu(de, Md, u, 0.69, 0.09, 1.35, -0.22, -0.13, R.direk); pano(de, Md, [[u - 0.045, 2.04], [u + 0.045, 2.04], [u, 2.13]], -0.13, R.direk); } for (const h of [0.95, 1.4, 1.85]) kutu(de, Md, -1.95, h, 16.5, 0.03, -0.19, -0.16, R.direk); if (!cep) for (let i = 0; i < 118; i++) cubuk(S, de, Md(-10.2 + i * 0.14, 0.7, -0.175), Md(-10.2 + i * 0.14, 1.98, -0.175), 0.008, R.direk, 4); for (let i = 0; i < 9; i++) cali(S, "it", bt(-10 + r() * 16, D + 0.35), g - 0.05, { R: 0.3, H: 0.35 + r() * 0.3, n: 300, L: R.ot, r, boy: 0.036, ic: kar(R.ot[2], 0.35) });
    // Kuzey uçtaki oluklu teneke kapı
    const Mk = (u, h, z = 0) => V(-10.4 + z, u, h); { const u0 = -2.4, u1 = 0.95, n = 46, y = Y("Boya"); for (let i = 0; i < n; i++) { const a = u0 + ((u1 - u0) * i) / n, b = u0 + ((u1 - u0) * (i + 1)) / n, z = (j) => 0.018 * Math.sin(j * 1.7), t = 0.78 + 0.22 * Math.sin(i * 1.7) + (r() - 0.5) * 0.1; if (Math.abs(a + 0.72) < 0.04) continue; const p = [Mk(b, y0 + 0.12, z(i + 1)), Mk(a, y0 + 0.12, z(i)), Mk(a, 1.32, z(i)), Mk(b, 1.32, z(i + 1))], uv = [0, 0, 0.02, 0, 0.02, 0.4, 0, 0.4]; y.dort(...p, uv, kar(R.teneke[(i / 9) % 3 | 0], t)); y.dort(p[1], p[0], p[3], p[2], uv, kar(R.teneke[1], t * 0.7)); }
      for (const u of [u0, -0.76, -0.68, u1]) kutu(de, Mk, u, y0, 0.05, 1.98, -0.03, 0.05, R.pas); for (const h of [0.3, 1.31]) kutu(de, Mk, (u0 + u1) / 2, h, u1 - u0, 0.045, 0.02, 0.05, R.pas); for (const u of [1.35, 3.1, 4.9]) { kutu(ta, Mk, u, y0, 0.26, 1.75, -0.13, 0.13, R.beton); if (u < 4) { kutu(ta, Mk, u + 0.88, y0, 1.6, 0.6, -0.1, 0.1, R.beton); kutu(ta, Mk, u + 0.88, 0.86, 1.6, 0.14, -0.1, 0.1, R.beton); for (let i = 0; i < 5; i++) kutu(ta, Mk, u + 0.3 + i * 0.29, y0 + 0.6, 0.12, 0.9, -0.05, 0.05, R.beton); } } } }
  o.yap = () => { const bos = (x, y) => { const [a, b] = ab(x, y); return a > -8.6 && a < 9.5 && b > -6 && b < 7; }; aralikAc(S, o, bos); bosalt(S, o, [[-8.6, 9.5, -6, 7]]); agacEkle(S, [["cam", ...bt(-3.6, -6.6), 1.05], ["cam", ...bt(1.6, -6.2), 1.0], ["ihlamur", ...bt(-12.2, -1.4), 0.85], ["ihlamur", ...bt(-12.6, 2.6), 0.8], ["cam", ...bt(-8.2, -6.8), 0.95]]); govde(); cevre(); };
  // Çevre (30. tur): yalnız fotoğraflarda görülen parçalar
  return cevre30(S, o, (A) => {
    // Fotoğrafta kabrin önü renkli karo değil: gri, yer yer çatlak iri taş ve aralarında ot
    A.yama("Plaka", [[-11, 10], [-11, -5.6], [-2.6, -4.6], [-1.6, -1.6], [-2.0, 1.4], [-1.6, 4.6], [-0.6, 9]], { ust: 0.035, c: A.renk("#8b8982"), m: 2.4 }); A.dokuk([-4.2, 1], 3.4, 170); for (const [x, y] of [[-2.9, 2.6], [-2.7, -0.8], [-3.4, 4.4], [-4.6, -2.2]]) A.kilic([x, y], { H: 0.18, n: 14 });
    A.fidan([-0.4, 9.4], { H: 5.2, R: 1.9, n: 2800, b: 0.12, K: YES.simsir });
  });
}
