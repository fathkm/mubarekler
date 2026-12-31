// ÇAĞALOĞLU ALİ PAŞA'YA NİSPET EDİLEN TÜRBE (Tire, Karahasan Camii alanı, 15. yüzyılın ilk yarısı): altıgen, taş-tuğla almaşık örgülü,
// yukarı doğru iki kez daralan, kiremit örtülü türbe; zeytinlik içinde.
// Dayanak: Commons'taki tek fotoğraf (iki yüz görünür). Kamera duvar köşeleri ile tuğla hatıllardan çözüldü; ölçek göz yüksekliğinden, yaklaşık.
// Tahmin: yüzlerin pusulası (gölge ve çevredeki yapılardan), görünmeyen dört yüz ile kapının yeri, dalların kapattığı üst bölüm, çatının tepesi, içi.
// Yerel eksen: b sağdaki yüzün baktığı yön, a o yüze bakınca sağ; h iki yüzün arasındaki köşenin dibinden yukarı.
import { yum } from "./bursa-ortak.js";
import { kar, PI, aralikAc } from "./cimcime-ortak.js";
import { eksen, sahneO, bosalt, takimla, D4 } from "./sahabe-ortak.js";
import { duvarSil } from "./vezir-ortak.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { agacEkle, aMalzeme } from "./bulut-a-ortak.js";
import { cimen } from "./bulut-a-hazire.js";
import { cokgenOrgu } from "./bulut-a-orgu.js";
import { arac } from "./bulut-a-ege.js";

const R = {
  tas: T_(["#7c756a", "#676259", "#8f8779", "#5e5952", "#7e7360", "#9a9488", "#6f6758", "#897d68", "#58554f", "#87827b"]), har: renk("#7d7261"), harU: renk("#746c5e"), har2: renk("#9e9585"), tug: T_(["#905844", "#9a644a", "#804a38", "#a37159", "#794a3c"]), mer: renk("#cfc7b6"), ahs: renk("#6b5a48"), koy: renk("#17130f"),
  kir: T_(["#a06a4e", "#8b5a45", "#b07d5c", "#7a5140", "#947a62"]), dem: renk("#2b2622"), kay: T_(["#7d766a", "#8d8577", "#6d675c"]), top: renk("#a58d62"), ot: T_(["#b79d5c", "#c4ab69", "#a28a4e", "#8f8a4a"]), yes: T_(["#6f7f3c", "#83914a"]), cal: T_(["#4f6e2e", "#5f7f38", "#3f5c28"])
};
const s = 4.36, AP = s * 0.866, G1 = 13, K = Array.from({ length: 6 }, (_, i) => { const t = ((-30 + 60 * i) * PI) / 180; return [s * Math.sin(t), s * Math.cos(t)]; });
const zz = (a, b) => 0.04 * Math.sin(a * 0.7) * Math.cos(b * 0.6) + (a < -s / 2 ? -0.1 * yum(s / 2, s, -a) : 0.09 * yum(s / 2, s + 1, a));
// Duvarın geri çekilmesi: iki kademe; kademeler taş saçaklı yerde keskin, yıkık yerde eğimli
const geri = (h, keskin) => { const k = (a, b) => (keskin ? (h < 3.52 ? 0 : 1) : yum(a, b, h)); return 0.43 * k(3.35, 3.85) + 0.52 * (keskin && h < 5.2 ? 0 : yum(5.05, 5.45, h)); };

export function cagalogluAliPasa(S) {
  const X = eksen(S, [0, 0], 180, [s, AP], 0.1), { P, ab, W: V, g, hat, pol } = X, cep = !!S.cep, CC = [0, 0], icK = (a, b, k) => K.every((p, i) => { const t = ((60 * i) * PI) / 180; return a * Math.sin(t) + b * Math.cos(t) < AP + k; }), alan = (a, b) => Math.hypot(a, b) < G1;
  const o = sahneO(S, X, {
    merkez: P(...CC), yari: 6.5, tepe: 8.3, alttan: 1, vakit: "ogle", icMalzeme: () => aMalzeme("cagl", S.cep, 1717, () => ({ caglYap: Mt({ roughness: 0.85, side: 2 }) })), hedefKay: [0, 0], bakisAyar: { u: -0.55, e: 0.05, d: 13.2, dik: { s: -0.55, e: 0.07, d: 16.4 } }, yayDar: [-3, 3], yama: { m: P(0, 0), y: 32 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(a, b), z = g + zz(a, b) - (d < G1 ? 0.1 : 0); return z + (h - z) * yum(G1, G1 + 5, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (icK(a, b, 0.4)) return false; return alan(a, b) ? true : undefined; },
    dolu: [pol(K)], sil: (q) => { const [a, b] = ab(...q.m); return Math.hypot(a, b) < 2; }, alan: [["zemin", Array.from({ length: 32 }, (_, i) => P(G1 * Math.sin((i / 32) * 2 * PI), G1 * Math.cos((i / 32) * 2 * PI)))]], agac: [], yuru: [...P(-3, 9), ...P(-7, 5)]
  });
  o.ziyaret = () => [
    { yol: [V(-6.4, 11, 1.6), V(-5.2, 9.6, 1.6)], bak: V(-1.8, 2.5, 3.2), ad: "Zeytinlikteki türbe", yazi: "Tire’de, Karahasan Camii’nin alanındayız. Altıgen planlı bu türbe 15. yüzyılın ilk yarısından kalmadır. Bugün zeytin ağaçlarının arasında, üst bölümü yer yer dökülmüş hâlde durur." },
    { yol: [V(-6.4, 5.6, 1.6), V(-5.5, 3.9, 1.5)], bak: V(-3.25, 1.95, 1.15), ad: "Kemerli pencere", yazi: "Pencerenin sivri kemeri tuğladan, lentosu ve söveleri mermerdendir; boşluğu demir parmaklıkla kapalıdır. İçerinin fotoğrafı olmadığı için içi çizilmedi." },
    { yol: [V(-3.6, 6.6, 1.6), V(-1.9, 6.2, 1.6)], bak: V(-0.6, 3.6, 1.5), ad: "Taş ve tuğla örgü", yazi: "Kaba yonu taş sıralarının arasına tuğla hatıllar atılmıştır. Duvar yukarı doğru iki kademede daralır. Ağaçların kapattığı üst bölüm ile görünmeyen yüzler yaklaşık çizildi." },
    { yol: [V(-3.6, 7.8, 1.6), V(-4.2, 8.4, 1.6)], bak: V(-1.2, 2.5, 3), ad: "Çağaloğlu Ali Paşa", yazi: "Çağaloğlu Ali Paşa, Karahasan Camii vakfını sonradan devralan bir Osmanlı paşasıdır; adı 1717 tarihli vakfiyeyle anılır. Türbe ondan çok daha eskidir. Yapıyı ona araştırmacılar nispet eder." },
    { yol: [V(-5, 9, 1.6), V(-5.4, 9.8, 1.6)], bak: V(-1.4, 2.5, 3), ad: "Dua", yazi: "Burada yatanlara ve vakfına emek verenlere bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  takimla(S, "cagl", o, R.tas, R.har, 1717); const { r, T_: T } = o, { Y, sec, pano, yanlar } = T, Q = arac(S, "cagl", X, [0, 0], r, T), { kut, cb } = Q;
  // Yüz: M(u,h,d) kademeye göre geri çekilir, köşelerde daralır
  const yuz = (i) => { const M0 = hat(K[(i + 5) % 6], K[i]), L = M0.l, M = (u, h, d) => { const f = geri(h, i === 0 && u < 2.12); return M0(L / 2 + (u - L / 2) * (1 - (1.1547 * f) / L), h, d - f); }; M.l = L; return [M, M0]; };
  const kesK = (L, D) => D.some((d) => L[0] > d[0] && L[0] < d[1] && L[1] > d[2] && L[1] < d[3]);
  // Bir taş: köşeleri yuvarlak, düzensiz
  const tas = (M, a, b, h0, h1, c) => { const w = b - a, z = h1 - h0, j = () => (r() - 0.5) * 0.02, k = Math.min(0.05, w * 0.18) * (0.5 + r()), l = z * (0.15 + r() * 0.2), L = [[a + k, h0 + j()], [b - k, h0 + j()], [b, h0 + l + j()], [b + j(), h1 - l], [b - k + j(), h1 + j()], [a + k, h1 + j()], [a + j(), h1 - l], [a, h0 + l]], d = 0.015 + r() * 0.04; pano("caglTas", M, L, d, c); if (!cep) yanlar("caglTas", M, [...L, L[0]], d, 0, kar(c, 0.75)); };
  const almasik = (M, L, D, tugK) => { const H = [0.06, 0.38, 0.7, 1.03, 1.33, 1.68, 1.95, 2.18]; for (let j = -1; j < H.length - 1; j++) { const h0 = j < 0 ? -0.35 : H[j] + 0.055, h1 = H[j + 1] - 0.012, m = h1 - h0 > 0.27 && r() < 0.88 ? 2 : 1; for (let q = 0; q < m; q++) { const a0 = h0 + ((h1 - h0) * q) / m + 0.01, a1 = h0 + ((h1 - h0) * (q + 1)) / m - 0.012; for (let u = 0.015; u < L - 0.06; ) { let w = 0.14 + r() * r() * 0.55, e = Math.min(L - 0.015, u + w); for (const d of D) if (a1 > d[2] && a0 < d[3]) { if (u < d[0] && e > d[0]) e = d[0] - 0.01; if (u >= d[0] - 0.02 && u < d[1]) { u = d[1] + 0.01; e = u + w; } } if (e - u > 0.07 && e < L) tas(M, u, e, a0 + r() * 0.008 - 0.004, a1 + 0.004 - r() * 0.012, kar(sec(R.tas), 0.86 + r() * 0.26)); u = e + 0.008; if (r() < 0.12 * tugK && u < L - 0.3) { if (!kesK([u + 0.02, (a0 + a1) / 2], D)) pano("caglTugla", M, D4(u, u + 0.04, a0, a1), 0.012, sec(R.tug)); u += 0.055; } } }
      const hy = H[j + 1], kt = r() < 0.4 * tugK ? 2 : 1; for (let q = 0; q < kt; q++) for (let u = 0.01; u < L; ) { const w = 0.2 + r() * 0.16; if (r() > 0.06 && !kesK([u + 0.02, hy], D) && !kesK([u + w - 0.02, hy], D) && u + w < L) { const c = kar(sec(R.tug), 0.9 + r() * 0.2), z = hy + q * 0.055 + (r() - 0.5) * 0.012, e = (r() - 0.5) * 0.01; pano("caglTugla", M, [[u, z], [u + w, z + e], [u + w, z + 0.042 + e], [u, z + 0.042]], 0.016 + r() * 0.012, c); } u += w + 0.012; } } };
  // Sivri kemerli pencere yeri
  const pencere = (M, c, demir) => { const w = 0.385, h0 = 0.06, hs = 1.32, ri = 0.46, e = 0.25, Ri = (w * w + ri * ri) / (2 * w), W = w + e, ro = 0.67, Ro = (W * W + ro * ro) / (2 * W), n = 9, yay = (Rr, ww, t) => { const f = t * Math.acos((Rr - ww) / Rr); return [ww - Rr + Rr * Math.cos(f), Rr * Math.sin(f)]; }, O = [[c - w, h0], [c + w, h0]]; for (let i = 0; i <= n; i++) { const [x, y] = yay(Ri, w, i / n); O.push([c + x, hs + y]); } for (let i = n - 1; i >= 0; i--) { const [x, y] = yay(Ri, w, i / n); O.push([c - x, hs + y]); }
    const D = [c - W, c + W, h0 - 0.05, hs + ro + 0.02]; pano("caglHarc", M, D4(c - W - 0.1, c + W + 0.1, h0 - 0.1, hs + ro + 0.12), 0.004, R.har, undefined, [O]); for (const q of [-1, 1]) { const m = 12; for (let i = 0; i < m; i++) { const t0 = (i + 0.12) / m, t1 = (i + 0.88) / m, A = yay(Ri, w, t0), B = yay(Ri, w, t1), C = yay(Ro, W, t1), E = yay(Ro, W, t0), L = [A, E, C, B].map(([x, y]) => [c + q * x, hs + y]); pano("caglTugla", M, q > 0 ? L : L.reverse(), 0.03, kar(sec(R.tug), 0.92 + r() * 0.18)); } for (let i = 0; i < 12; i++) { const z = 0.42 + i * 0.075; if (i % 3 === 2) { const p = q > 0 ? c + w : c - W; tas(M, p + 0.01, p + e - 0.01, z - 0.02, z + 0.06, kar(sec(R.tas), 1)); } else pano("caglTugla", M, q > 0 ? D4(c + w, c + W - r() * 0.05, z, z + 0.05) : D4(c - W + r() * 0.05, c - w, z, z + 0.05), 0.02, sec(R.tug)); } }
    const cz = Array.from({ length: 2 }, (_, q) => { const A = [c, hs + ro + 0.15], B = [c + (q ? 0.3 : -0.42), hs + ro - (q ? 0.08 : 0.16)]; return q ? [B, A] : [A, B]; }); for (const [A, B] of cz) { const L = [A, B, [B[0], B[1] - 0.045], [A[0], A[1] - 0.045]]; pano("caglTugla", M, A[0] < B[0] ? [L[3], L[2], L[1], L[0]] : [L[2], L[3], L[0], L[1]], 0.03, sec(R.tug)); }
    yanlar("caglHarc", M, [...O, O[0]].reverse(), 0.004, -0.34, kar(R.har, 0.8)); if (!demir) { pano("caglCam", M, O, -0.33, R.koy); return D; }
    // Alınlık dolgusu, ahşap hatıl, mermer lento ve söve
    const AL = [[c - w, 1.27], [c + w, 1.27], ...O.slice(2)]; pano("caglHarc", M, AL, -0.16, kar(R.har, 0.86)); for (const [x, y, w2, t] of [[-0.3, 1.29, 0.17, 0], [-0.1, 1.29, 0.06, 1], [-0.02, 1.3, 0.12, 0], [0.12, 1.29, 0.15, 0], [-0.22, 1.42, 0.16, 1], [-0.03, 1.43, 0.2, 0], [-0.12, 1.55, 0.18, 0]]) t ? pano("caglTugla", M, D4(c + x, c + x + w2, y, y + 0.045), -0.14, sec(R.tug)) : tas((u, h, e) => M(u, h, e - 0.16), c + x, c + x + w2, y, y + 0.1, sec(R.tas)); kut("Ahsap", M, c - w, c + w, 1.12, 1.26, -0.08, R.ahs, -0.3); pano("caglHarc", M, D4(c - w, c + w, 0.99, 1.13), -0.2, kar(R.har, 0.7)); for (let i = 0; i < 4; i++) tas((u, h, d) => M(u, h, d - 0.2), c - 0.34 + i * 0.18, c - 0.19 + i * 0.18, 1.0, 1.11, sec(R.tas)); kut("Mermer", M, c - w + 0.02, c + w, 0.87, 0.99, -0.1, R.mer, -0.3); kut("Mermer", M, c - w + 0.02, c - w + 0.15, 0.08, 0.87, -0.1, R.mer, -0.3); kut("Mermer", M, c + w - 0.06, c + w, 0.08, 0.87, -0.1, R.mer, -0.3); kut("Mermer", M, c - W + 0.1, c + w + 0.03, -0.06, 0.08, 0.05, kar(R.mer, 0.92), -0.3); pano("caglCam", M, D4(c - w, c + w, 0.08, 0.87), -0.31, R.koy);
    const F = (u, h) => { const q = M(u, h, -0.2), [a, b] = ab(q[0], q[1]); return [a, b, h]; }; for (let i = 1; i < 5; i++) cb("Demir", F(c - w + 0.15 + (i * 0.56) / 5, 0.08), F(c - w + 0.15 + (i * 0.56) / 5, 0.87), 0.009, R.dem, 5); for (let i = 1; i < 6; i++) cb("Demir", F(c - w + 0.14, 0.08 + i * 0.132), F(c + w - 0.05, 0.08 + i * 0.132), 0.009, R.dem, 5); return D; };
  const HU = 6.5, U = { arka: false, g: 0.3, h: 0.105, derz: 0.011, cik: 0.004, kal: 0.06, cift: 0.3, H: R.harU, renk: () => kar(sec(R.tas), 0.85 + r() * 0.25), oyn: 0.95 };
  function duvarlar() {
    for (let i = 0; i < 6; i++) { const [M] = yuz(i), L = M.l, D = []; if (i === 0) D.push(pencere(M, 2.1, 1)); if (i === 1) D.push(pencere(M, L / 2 + 0.02, 0)); pano("caglHarc", M, D4(0, L, -0.4, 2.3), 0, R.har, undefined, D.map((d) => D4(d[0], d[1], d[2], d[3]))); almasik(M, L, D, i === 0 ? 0.35 : 1); { const Z = [2.2, 3.35, 3.48, 3.6, 3.72, 3.85, 5.05, 5.15, 5.25, 5.35, 5.45, HU]; for (let k = 0; k < Z.length - 1; k++) for (const [a, b] of i ? [[0, L]] : [[0, 2.11], [2.12, L]]) pano("caglHarc", M, D4(a, b, Z[k], Z[k + 1]), 0.001, R.harU); if (!i) pano("caglHarc", M, D4(0, 1.75, 2.24, 3.5), 0.008, R.har2); }
      // Üst bölüm: dilimler hâlinde (kademe eğimi örgüyü taşısın)
      const B = i > 1 ? { ...U, g: 0.4, h: 0.17, cift: 0 } : U; if (i === 0) { const E = { ...U, g: 0.32, h: 0.17, derz: 0.04, H: R.har2, cift: 0.4, kal: 0.012 }; cokgenOrgu(T, "cagl", M, 0, 1.75, 2.24, 3.5, E, [], r); cokgenOrgu(T, "cagl", M, 1.75, 2.12, 2.24, 3.5, U, [], r); cokgenOrgu(T, "cagl", M, 0, 2.12, 3.54, HU, U, [], r); cokgenOrgu(T, "cagl", M, 2.12, L, 2.24, HU, U, [], r); } else cokgenOrgu(T, "cagl", M, 0, L, 2.24, HU, B, [], r); }
    // Sağlam kalan taş saçaklar
    const [, M0] = yuz(0); for (let k = 0; k < 4; k++) kut("Tas", M0, -0.06 + k * 0.54, 0.46 + k * 0.54, 3.5, 3.56, 0.13 + 0.03 * Math.sin(k * 4), kar(sec(R.kay), 1), -0.47); for (const p of K) { const F = (h) => { const k = 1 - (geri(h) + 0.035) / AP; return [p[0] * k, p[1] * k, h]; }; for (let h = -0.3; h < HU - 0.02; ) { const w = 0.1 + r() * 0.13, h2 = Math.min(HU, h + w); cb("Tas", F(h + 0.012), F(h2), 0.05 + r() * 0.03, kar(sec(R.tas), 0.8 + r() * 0.2), 7); h = h2; } }
    // Saçak taşı ve kiremit çatı
    const kb = (d) => K.map(([a, b]) => [a * (1 - d / AP), b * (1 - d / AP)]), E1 = kb(0.95), E2 = kb(0.8), E3 = kb(0.72); for (let i = 0; i < 6; i++) { const j = (i + 1) % 6, D = (A, h, B, h2, ad, c) => Y(ad).dort(V(...A[i], h), V(...A[j], h), V(...B[j], h2), V(...B[i], h2), [0, 0, 3, 0, 3, 0.2, 0, 0.2], c); D(E1, HU, E2, HU + 0.01, "Tas", R.kay[2]); D(E2, HU + 0.01, E2, HU + 0.07, "Tas", R.kay[1]); D(E2, HU + 0.07, E3, HU + 0.1, "Tas", R.kay[0]); Q.kiremit("Kiremit", [...E3[i], HU + 0.11], [...E3[j], HU + 0.11], [E3[j][0] * 0.06, E3[j][1] * 0.06, HU + 1.35], [E3[i][0] * 0.06, E3[i][1] * 0.06, HU + 1.35], R.kir, { k: 0.2, boy: 0.33, kab: 0.06 }); cb("Kiremit", [...E3[i], HU + 0.15], [E3[i][0] * 0.05, E3[i][1] * 0.05, HU + 1.39], 0.075, sec(R.kir), 8); }
    S.torna("caglKiremit", P(0, 0), [[0.24, g + HU + 1.3], [0.2, g + HU + 1.4], [0.08, g + HU + 1.46], [0.01, g + HU + 1.47]], 12, R.kir[0]);
  }
  function zemin() {
    Q.ortu("Harc", -G1, G1, -G1, G1, 0.5, (a, b, u) => (!u && (Math.hypot(a, b) > G1 || icK(a, b, -0.4)) ? null : [zz(a, b), kar(R.top, 0.9 + 0.12 * Math.sin(a * 1.3 + b * 0.7))]), 2);
    const yol = (a, b) => Math.abs(a + 5.4 + 0.25 * (b - 6)) < 0.5 && b > -2; cimen(S, "caglYap", V, cep ? 7000 : 26000, (k) => { const t = k() * 2 * PI, d = Math.sqrt(k()) * G1, a = d * Math.sin(t), b = d * Math.cos(t); return icK(a, b, 0.05) || (yol(a, b) && k() < 0.8) ? null : [a, b]; }, r, R.ot, [0.08, 0.32], zz); cimen(S, "caglYap", V, cep ? 700 : 2600, (k) => { const t = k() * 2 * PI, d = AP + 0.2 + k() * 1.6, a = d * Math.sin(t) * 1.08, b = d * Math.cos(t) * 1.08; return icK(a, b, 0.08) ? null : [a, b]; }, r, R.yes, [0.1, 0.4], zz);
    agacEkle(S, [["cinar", ...P(-9.6, 2.6), 1.15, "zeytin"], ["cinar", ...P(3.9, 7.4), 1.1, "zeytin"], ["cinar", ...P(8.4, 5.4), 1.25, "zeytin"], ["cinar", ...P(-8.2, -4.6), 1.2, "zeytin"], ["cinar", ...P(6.2, -6.4), 1.15, "zeytin"], ["cinar", ...P(-1.5, -9.2), 1.1, "zeytin"], ["cinar", ...P(10.4, -1.4), 1.05, "zeytin"]]);
  }
  o.yap = () => { const ic = (x, y) => alan(...ab(x, y)); aralikAc(S, o, ic); duvarSil(S, ic); bosalt(S, o, [[-G1, G1, -G1, G1]]); duvarlar(); zemin(); };
  return o;
}
