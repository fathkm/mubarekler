// BİLÂL-İ HABEŞÎ MAKAMI VE MESCİDİ (Tarsus): iki mermer sütun üstünde üç sivri kemerli, camlı ön cephe; düz damlı taş mescid.
// Dayanak: Commons'taki tek fotoğraf (Seyfettin33, CC BY-SA 4.0). Kamerası çözüldü; cephe boyu haritadaki 7,8 metrelik kenarla aynı çıktı.
// Var olan: kemerler, sütunlar, yapraklı başlıklar, koyu ahşap doğrama, sekiler, saçak ve silme, kapı üstü yazı (okunuyor), kilitli parke.
// Tahmin: yönü (öğleden sonra gölgede: kuzey), yan ve arka yüzler (sade), içerinin camdan görünmeyen kısmı (döşenmedi).
// Çizilmeyen: camdaki afişler, duyurular, ayakkabılar. Yerel eksen: b bakana doğru, a sağa; h = 0 eşik; b = 0 cephe.
import { cevre30 } from "./bulut-d-cevre30.js";
import { cubuk } from "./hudayi.js";
import { kar, PI } from "./cimcime-ortak.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { D4, kapa, duvarSil } from "./vezir-ortak.js";
import { kirSer } from "./bulut-d-ortak.js";
import { kut, otlar } from "./bulut-d-ahlat.js";
import { tasliPano } from "./bulut-d-tas32.js";
import { bqMalzeme, KESME, R } from "./bilal-i-habesi-makami-tarsus-doku.js";

const A0 = -3.74, A1 = 4.06, DB = 9.3, SP = 2.66, SA = 1.25, HC = (a) => 4.84 - 0.045 * a, uv = [0, 0, 1, 0, 1, 1, 0, 1], yum = (t) => { const q = Math.min(1, Math.max(0, t)); return q * q * (3 - 2 * q); };
// Kemer: sağ üzengiden sol üzengiye
const kem = (a0, a1, t, p, n = 14) => { const m = (a0 + a1) / 2, w = (a1 - a0) / 2, L = []; for (let i = 0; i <= 2 * n; i++) { const f = (i / (2 * n)) * PI, c = Math.cos(f); L.push([m + Math.sign(c) * w * Math.abs(c) ** p, SP + (t - SP) * Math.sin(f)]); } return L; };
const KM = [[-2.93, -1.42, 3.55, 1.22, 0.3], [-1.03, 0.97, 3.55, 1.08, 0.26], [1.46, 2.92, 3.5, 1.16, 0.29]];
export function bilalHabesiTarsus(Sh) {
  const X = eksen(Sh, [0.12, 4.65], 0, [8, 8], 0.28), { ab, W, P, g } = X, cep = !!Sh.cep, ham = X.yer, uz = (a, b) => Math.hypot(Math.max(-6 - a, a - 6.5, 0), Math.max(-10 - b, b - 7.5, 0));
  const yer0 = (a) => -0.28 + 0.022 * a, Zd = (a, b) => { const q = yum(uz(a, b) / 4), y = yer0(a); return y + (Sh.ham(...P(a, b)) - g + 0.05 - y) * q; };
  X.yer = (x, y, h) => { const [a, b] = ab(x, y), q = uz(a, b); return q > 4.5 ? ham(x, y, h) : g + Zd(a, b) - 0.25 * yum((4.5 - q) / 2); };
  const o = sahneO(Sh, X, {
    merkez: P(0.1, -0.6), yari: 5, tepe: 5.2, vakit: "ogle", icKat: g, icMalzeme: () => bqMalzeme(Sh.cep), hedefKay: [0, 0], bakisAyar: { u: -0.12, e: 0.0, d: 8.2, dik: { s: -0.1, e: 0.02, d: 14 } }, yayDar: [-7, 7], alttan: 1,
    serbest: (x, y) => { const [a, b] = ab(x, y); if (a > A0 - 0.35 && a < A1 + 0.35 && b > -DB - 0.35 && b < 0.55) return false; return uz(a, b) < 1 ? true : undefined; }, dolu: [X.pol([[A0, -DB], [A1, -DB], [A1, 0], [A0, 0]])], sil: (q) => { const [a, b] = ab(...q.m); return Math.hypot(a, b + 4.6) < 6; }, alan: [],
    agac: [["cinar", ...P(-9.5, -6), 0.6], ["cinar", ...P(9.5, -4), 0.55]], yuru: [...P(0, 8), ...P(0, 2)]
  });
  o.ziyaret = () => [
    { yol: [W(-1.9, 7.6, 1.45), W(-1.5, 6.2, 1.45)], bak: W(0, 0, 2.2), ad: "Bilâl-i Habeşî Makamı", yazi: "Tarsus’ta, Peygamber Efendimiz’in müezzini Bilâl-i Habeşî’nin hatırasına yapılan makam ve mescid. Burası kabri değildir; kaynaklara göre Bilâl-i Habeşî Şam’da vefat etmiştir." },
    { yol: [W(-0.3, 4.2, 1.45), W(0.3, 2.7, 1.5)], bak: W(1.05, 0, 2.05), ad: "Sütunlar ve kemerler", yazi: "Üç sivri kemer ortada iki mermer sütuna oturur. Sütunların yaprak oymalı başlıkları, altta ve üstte koyu birer kuşağı vardır. Kemer aralarını koyu ahşap doğramalı camlar kapatır." },
    { yol: [W(-0.9, 3.4, 1.45), W(-0.25, 2.3, 1.5)], bak: W(0, 0, 1.75), ad: "Mescidin kapısı", yazi: "Kapının üstünde “Bilal-i Habeşi Mescidi” yazar. Camdan içeride mavi halı ve taş duvarlar seçilir. Fotoğraf yalnız bu cepheyi gösterir; yan ve arka duvarlar sade bırakıldı, içerisi döşenmedi." }
  ];
  o.insan = () => []; duvarSil(Sh, (x, y) => { const [a, b] = ab(x, y); return Math.hypot(a, b) < 12; }); takimla(Sh, "bq", o, R.tas, R.ahsap, 4530); const { r, T_: K } = o, { Y, pano: duzPano, yanlar } = K, pano = tasliPano(K, duzPano, { bqKesme: { D: KESME, boy: [0.004, 0.034], pah: 0.02 } }), cub = (ad, p, q, k, c, n = 6) => cubuk(Sh, "bq" + ad, p, q, k, c, n), n = (u, h, d = 0) => W(u, d, h), U4 = (k = 0) => (u, h) => [u / 4 + k, h / 4 + k * 0.7];

  function duvarlar() {
    const bos = [[-2.95, -0.05], [2.94, -0.05], [2.94, SP], ...KM.slice().reverse().flatMap(([a0, a1, t, p]) => kem(a0, a1, t, p)), [-2.95, SP]], ust = (a) => HC(a) - 0.36, ko = [[A0, 0], [A1, 0], [A1, -DB], [A0, -DB]];
    pano("bqKesme", n, [[A0, -0.7], [A1, -0.7], [A1, ust(A1)], [A0, ust(A0)]], 0, R.bir, U4(), [bos]); yanlar("bqKesme", n, kapa(bos), 0, -0.52, kar(R.bir, 0.86)); kirSer(K, "bqKir", n, [A0, A1, -0.3, ust(A1)], [bos], 0.1, 0.006, 7.8);
    for (let i = 1; i < 4; i++) { const p = ko[i], q = ko[(i + 1) % 4], l = Math.hypot(q[0] - p[0], q[1] - p[1]), t = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], m = (u, h, d = 0) => W(p[0] + t[0] * u - t[1] * d, p[1] + t[1] * u + t[0] * d, h); pano("bqKesme", m, [[0, -0.7], [l, -0.7], [l, ust(q[0])], [0, ust(p[0])]], 0, R.bir, U4(i * 0.3)); kirSer(K, "bqKir", m, [0, l, -0.3, ust(A1)], [], i * 0.2, 0.006, 7.8); }
    // Saçak: altta düz silme, üstte kararmış kapak taşı
    const sac = (p, q, z) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), t = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], m = Math.round(l / 0.75), kt = (u0, u1, h0, h1, d0, d1, c, e) => { const f = (u, h, d) => { const a = p[0] + t[0] * u - t[1] * d; return W(a, p[1] + t[1] * u + t[0] * d, HC(a) + h); }; kut(Y("Tas"), f, u0, u1, h0, h1, d0, d1, c, e); }; for (let j = 0; j < m; j++) { const u0 = (j * l) / m, u1 = ((j + 1) * l) / m; kt(u0 + 0.003, u1 - 0.003, -0.36, -0.16, -0.3, 0.12, kar(R.tas, 0.92 + 0.12 * r()), 1.6); if (z) kt(u0, u1, -0.72, -0.66, -0.1, 0.035, kar(R.tas, 0.9), 1.6); } const mm = Math.round(l / 0.62); for (let j = 0; j < mm; j++) kt((j * l) / mm - 0.01, ((j + 1) * l) / mm + 0.01, -0.16, -0.035 + 0.014 * r(), -0.35, 0.165 + 0.015 * r(), kar(R.sacak, 1.1 + 0.7 * r()), 1.2); }; for (let i = 0; i < 4; i++) sac(ko[i], ko[(i + 1) % 4], i === 0);
    Y("Tas").dort(W(A0, 0, HC(A0) - 0.05), W(A1, 0, HC(A1) - 0.05), W(A1, -DB, HC(A1) - 0.05), W(A0, -DB, HC(A0) - 0.05), [0, 0, 4, 0, 4, 5, 0, 5], kar(R.sacak, 1.7));
    // Kemer taşları
    for (const [a0, a1, t, p, e] of KM) { const ic = kem(a0, a1, t, p, 24), ds = kem(a0 - e, a1 + e, t + e * 0.98, p, 24), sn = (q) => q[0] > -SA - 0.35 && q[0] < SA + 0.35, m = 48, bolen = 4; for (let i = 0; i < m; i++) { const f = (k) => { let d = ds[k], c = ic[k]; for (const s of [-SA, SA]) if ((a0 + a1) / 2 < s ? d[0] > s : d[0] < s) { const w = (s - c[0]) / (d[0] - c[0] || 1e-6); d = [s, c[1] + (d[1] - c[1]) * w]; } return d; }, k = kar(R.acik, 0.94 + 0.1 * (((i / bolen) | 0) % 2) + 0.03 * Math.sin(i)), dd = 0.022, y = Y("Tas"); y.dort(n(...ic[i], dd), n(...f(i), dd), n(...f(i + 1), dd), n(...ic[i + 1], dd), [0, i * 0.08, 0.2, i * 0.08, 0.2, i * 0.08 + 0.08, 0, i * 0.08 + 0.08], k); y.dort(n(...f(i), dd), n(...f(i), 0), n(...f(i + 1), 0), n(...f(i + 1), dd), uv, kar(k, 0.7)); if (i % bolen === 0 && i) cub("DuzB", n(...ic[i], dd + 0.001), n(...f(i), dd + 0.001), 0.0035, kar(R.tas, 0.6), 4); } void sn; }
    // Kenar üzengi konsolu
    for (const [a, s] of [[-2.95, 1], [2.94, -1]]) for (let j = 0; j < 4; j++) { const q = 0.03 + 0.035 * j, u = [a - 0.12 * s, a + q * s].sort((c, d) => c - d); kut(Y("Tas"), n, u[0], u[1], 2.36 + j * 0.075, 2.36 + (j + 1) * 0.075, -0.4, 0.03 + j * 0.012, kar(R.acik, 0.95), 1.4); }
  }
  function sutunlar() {
    for (const s of [-SA, SA]) {
      const cb = -0.2, tr = (ad, L, c, m = 20) => Sh.torna("bq" + ad, P(s, cb), L.map(([q, h]) => [q, g + h]), m, c, 2, 1); kut(Y("Tas"), n, s - 0.24, s + 0.24, 0.3, 0.58, cb - 0.24, cb + 0.24, R.badana, 1.4); tr("Sutun", [[0.225, 0.58], [0.225, 0.62], [0.2, 0.66], [0.197, 1.3], [0.188, 2.08], [0.19, 2.1]], R.sut); for (const h of [0.63, 2.06]) tr("DuzB", [[0.2, h], [0.212, h + 0.005], [0.212, h + 0.06], [0.2, h + 0.065]], R.siyah);
      // Yapraklı başlık
      tr("DuzB", [[0.17, 2.1], [0.215, 2.13], [0.185, 2.16], [0.19, 2.35], [0.24, 2.52], [0.25, 2.55]], kar(R.sutun, 0.4), 16); const y = Y("DuzB"), yap = (f, h0, H, q0, w, c) => { const m = 8; for (let j = 0; j < m; j++) for (const e of [-1, 1]) { const pt = (t, k) => { const kiv = t > 0.72 ? (t - 0.72) / 0.28 : 0, q = q0 + 0.02 + 0.03 * t + 0.042 * kiv * kiv, h = h0 + H * (t - 0.33 * kiv * kiv), en = w * (0.75 + 0.45 * Math.sin(t * PI * 0.9)) * (1 - 0.35 * kiv) * (1 + 0.16 * Math.sin(t * 26)), a = f + (k * e * en) / q0; return W(s + Math.sin(a) * (q - 0.014 * k), cb + Math.cos(a) * (q - 0.014 * k), h); }, t0 = j / m, t1 = (j + 1) / m, A = [pt(t0, 0), pt(t0, 1), pt(t1, 1), pt(t1, 0)]; const cc = kar(c, (0.62 + 0.36 * t1) * (e > 0 ? 1 : 0.9)); y.dort(...(e > 0 ? A : A.slice().reverse()), uv, cc); y.dort(...(e > 0 ? A.slice().reverse() : A), uv, kar(cc, 0.8)); } }; for (let i = 0; i < 8; i++) yap((i * PI) / 4, 2.14, 0.22, 0.185, 0.062, R.sutun); for (let i = 0; i < 8; i++) yap(((i + 0.5) * PI) / 4, 2.2, 0.32, 0.195, 0.05, kar(R.sutun, 0.95));
      for (let i = 0; i < 4; i++) { const f = (i + 0.5) * (PI / 2), cx = Math.sin(f), cy = Math.cos(f); for (const e of [-1, 1]) { let on = null; for (let j = 0; j <= 14; j++) { const t = j / 14, q = 0.052 * (1 - 0.75 * t), an = t * 8.5, z = 2.53 - 0.045 + q * Math.cos(an), yo = 0.255 + q * Math.sin(an) * 0.9, p = W(s + cx * yo - cy * e * 0.028, cb + cy * yo + cx * e * 0.028, z); if (on) cub("DuzB", on, p, 0.012, kar(R.sutun, 0.85), 5); on = p; } } } const kn = 0.27, y2 = Y("Tas"), L = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) { const u = -1 + (2 * j) / 6, d = kn - 0.05 * (1 - u * u), f = (i * PI) / 2; L.push([s + Math.sin(f) * d + Math.cos(f) * u * kn, cb + Math.cos(f) * d - Math.sin(f) * u * kn]); } for (let j = 0; j < L.length; j++) { const p = L[j], q = L[(j + 1) % L.length]; y2.dort(W(...p, 2.555), W(...q, 2.555), W(...q, SP), W(...p, SP), uv, kar(R.sutun, 1.02)); y2.dort(W(s, cb, 2.555), W(...q, 2.555), W(...p, 2.555), W(s, cb, 2.555), uv, kar(R.sutun, 0.6)); }
    }
    // Sekiler, eşik, kaldırım taşı
    for (const [p, q, m] of [[-3.08, -0.98, 3], [1.0, 3.45, 4]]) for (let j = 0; j < m; j++) { const u0 = p + ((q - p) * j) / m, u1 = p + ((q - p) * (j + 1)) / m; kut(Y("Tas"), n, u0 + 0.003, u1 - 0.003, -0.5, 0.24, -0.5, 0.1, kar(R.badana, 0.9 + 0.08 * r()), 1.6); kut(Y("Tas"), n, u0 - (j ? -0.002 : 0.03), u1 + (j < m - 1 ? -0.002 : 0.03), 0.24, 0.33, -0.5, 0.15, kar(R.badana, 0.97 + 0.08 * r()), 1.6); } const kal = (p, q, h, d, c, m) => { for (let j = 0; j < m; j++) kut(Y("Tas"), n, p + ((q - p) * j) / m + 0.003, p + ((q - p) * (j + 1)) / m - 0.003, -0.6, h + 0.02 * r(), 0, d + 0.03 * r(), kar(c, 0.88 + 0.16 * r()), 1.6); }; kal(A0 - 0.1, -0.95, -0.16, 0.4, kar(R.esik, 1.15), 5); kal(-0.95, 0.98, -0.03, 0.42, R.esik, 3); kal(0.98, A1 + 0.1, -0.1, 0.34, kar(R.esik, 1.12), 5); Y("Tas").dort(n(-1.1, 0, 0.02), n(1.1, 0, 0.02), n(1.1, 0, -0.5), n(-1.1, 0, -0.5), uv, R.esik);
  }
  function dograma() {
    const z0 = -0.42, z1 = -0.3, ka = (a0, a1, h0, h1, d1 = z1, c = R.ahsap) => kut(Y("DuzB"), n, a0, a1, h0, h1, z0, d1, c, 1), cam = (P0, c, d = -0.37) => pano("bqCam", n, P0, d, c);
    for (const [i, [a0, a1, t, p]] of KM.entries()) {
      const L = kem(a0 - 0.005, a1 + 0.005, t + 0.005, p, 20), M = kem(a0 + 0.075, a1 - 0.075, t - 0.09, p, 20), y = Y("DuzB"); for (let j = 1; j < L.length; j++) { y.dort(n(...M[j - 1], z1), n(...L[j - 1], z1), n(...L[j], z1), n(...M[j], z1), uv, kar(R.ahsap, 1 + 0.1 * Math.sin(j))); y.dort(n(...M[j - 1], z0), n(...M[j - 1], z1), n(...M[j], z1), n(...M[j], z0), uv, kar(R.ahsap, 0.7)); } cam([[a0, SP], [a1, SP], ...L], R.camUst); const orta = i === 1, x0 = orta ? a0 : a0 + (i ? 0.02 : 0), x1 = a1; ka(x0, x1, SP - 0.05, SP + 0.02, z1 + 0.02, R.ahsapA); ka(x0, x1, SP - 0.12, SP - 0.05); const hb = orta ? 0 : 0.33; ka(x0, x0 + 0.11, hb, SP - 0.1); ka(x1 - 0.11, x1, hb, SP - 0.1); ka(x0 + 0.03, x0 + 0.07, hb, SP - 0.1, z1 + 0.015, R.ahsapA); ka(x1 - 0.07, x1 - 0.03, hb, SP - 0.1, z1 + 0.015, R.ahsapA);
      if (!orta) { ka(x0, x1, hb, hb + 0.09); ka(x0 + 0.1, x1 - 0.1, SP - 0.17, SP - 0.12, z1 - 0.02, R.ahsapA); cam(D4(x0 + 0.1, x1 - 0.1, hb + 0.08, SP - 0.12), R.camAlt); }
      else { ka(x0, x1, 2.13, 2.23); ka(x0, x1, 2.5, SP - 0.1); ka(x0, x0 + 0.02, 0, 0); cam(D4(x0 + 0.1, x1 - 0.1, 2.2, 2.52), kar(R.camAlt, 0.7)); cam(D4(x0 + 0.1, -0.1, 0.03, 2.14), kar(R.camAlt, 0.8)); cam(D4(-0.15, x1 - 0.1, 0.03, 2.14), kar(R.camAlt, 0.5), -0.4); ka(x0 + 0.1, x1 - 0.1, 0, 0.03, z1 - 0.03, kar(R.esik, 0.6)); for (const a of [-0.1, -0.16]) ka(a - 0.006, a + 0.006, 0.03, 2.13, -0.36, kar(R.camAlt, 1.4)); pano("bqYazi", n, D4(-0.63, 0.55, 2.27, 2.47), -0.33, R.sut, (u, h) => [(u + 0.63) / 1.18, (h - 2.27) / 0.2]); }
    }
    pano("bqPerde", n, D4(-2.85, -1.5, 0.4, 1.95), -0.5, R.sut, (u, h) => [(u + 2.85) / 1.35, h / 1.35]); cub("DuzB", n(-2.85, 1.96, -0.49), n(-1.5, 1.96, -0.49), 0.012, kar(R.ahsap, 1.5), 5);
  }
  function ic() {
    // Camdan seçilen loş iç: mavi halı, taş duvarlar; döşenmedi
    const y = Y("DuzB"), d1 = -5.2; y.dort(W(-3.4, -0.52, 0.02), W(3.4, -0.52, 0.02), W(3.4, d1, 0.02), W(-3.4, d1, 0.02), uv, kar(R.hali, 0.85)); y.dort(W(-3.4, -1.3, 0.024), W(3.4, -1.3, 0.024), W(3.4, -1.55, 0.024), W(-3.4, -1.55, 0.024), uv, kar(R.haliK, 0.75)); for (let i = 0; i < 26; i++) { const a = -3.2 + i * 0.255; y.dort(W(a, -1.36, 0.027), W(a + 0.1, -1.36, 0.027), W(a + 0.17, -1.49, 0.027), W(a + 0.07, -1.49, 0.027), uv, kar(R.hali, 0.6)); } const q = kar(R.bir, 0.15); pano("bqKesme", (u, h) => W(u, d1, h), D4(-3.4, 3.4, 0, 3.8), 0, q, U4(0.3)); pano("bqKesme", (u, h) => W(-3.4, -u, h), D4(0.5, 5.2, 0, 3.8), 0, q, U4(0.5)); pano("bqKesme", (u, h) => W(3.4, u, h), D4(-5.2, -0.5, 0, 3.8), 0, q, U4(0.6)); pano("bqKesme", (u, h) => W(-u, -0.53, h), D4(-3.4, 3.4, 0, 3.8), 0, q, U4(0.1), [[[-2.95, 0], [2.95, 0], [2.95, 3.6], [-2.95, 3.6]]]); y.dort(W(-3.4, d1, 3.8), W(3.4, d1, 3.8), W(3.4, -0.52, 3.8), W(-3.4, -0.52, 3.8), uv, kar(R.los, 0.6));
  }
  function cevre() {
    const nn = 40, u0 = -10, u1 = 10.5, v0 = -13.5, v1 = 11.2, f = (i, j) => [u1 + ((u0 - u1) * i) / nn, v0 + ((v1 - v0) * j) / nn]; ag(Y("Parke"), (i, j) => { const [a, b] = f(i, j); return W(a, b, Zd(a, b)); }, nn, nn, (i, j) => { const q = 0.95 + 0.06 * Math.sin(i * 0.8 + j * 0.5); return [q * 1.06, q, q * 0.92]; }, (i, j) => f(i, j).map((v) => v / 1.6)); otlar(K, (a, b, h) => W(a, b, h), () => HC(2.6), r, cep ? 60 : 240, (q) => [2.55 + 0.3 * q(), -0.5 - 0.25 * q(), 0.1 + 0.28 * q()], R.ot, "Ot", 2.4);
  }
  o.yap = () => { duvarlar(); sutunlar(); dograma(); ic(); cevre(); bosalt(Sh, o, [[-10, 10.5, -13, 11]]); };
  return cevre30(Sh, o, "bilal-i-habesi-makami-tarsus");
}
