// ESÎRÎ MEHMED EFENDİ (ESİR DEDE) TÜRBESİ (Osmangazi, Bursa): sokak köşesinde, almaşık örgülü, iki sivri kemerli küçük türbe.
// Dayanak: Commons'taki tek türbe fotoğrafı (öteki ikisi Sağrıcı Sungur Camii'nin kabirleri ve dışıdır). Kamera duvar köşeleri, kapı ve saçaktan çözüldü (hata 1–25 piksel); göz yüksekliği 1,6 m alındı.
// Var olan: köşenin iki yüzü, örgü sıraları, tuğla kemerler, mavi kapı, parmaklıklı pencere, "ESİR DEDE" levhaları, kademeli tuğla saçak, yosunlu dam kenarı, bordürlü kaldırım, soldaki beton yapı, sağdaki demir kapı, yeşil panel ve beyaz yapı.
// Tahmin: haritadaki tam yer (kayıtta da yaklaşık), öteki iki cephe, damın üstü, komşu yapıların arkaları ve boyları. Taşıtlar, dükkân tabelaları, tabelanın yanındaki okunamayan ilan ve karşıdaki uzun han duvarı çizilmedi.
// Yerel eksen: (0, 0) sokak köşesi; a kapı cephesi boyunca sağa (batı), b dışarı (kuzey).
import { cubuk } from "./hudayi.js";
import { kar, PI } from "./cimcime-ortak.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { D4, kapa, duvarSil } from "./vezir-ortak.js";
import { otlar } from "./sekiz-ortak.js";
import { kirSer } from "./bulut-d-ortak.js";
import { obek } from "./bulut-d-bursa.js";
import { edMalzeme, R, HD } from "./sagrici-sungur-doku.js";

const A = 7.9, D = 2.95, SK = 0.6, H2 = 5.56, T = 0.6, uv = [0, 0, 1, 0, 1, 1, 0, 1];
const KB = [[-0.2, -11], [-0.2, -4.4], [-0.62, -2.4], [-1.02, -1.0], [-1.1, 0.0], [-0.92, 0.68], [-0.3, 1.14], [1.1, 1.4], [3.3, 1.6], [6.5, 1.85], [10.3, 2.3]]; // bordürün dış çizgisi
// Sivri kemer: yarı açıklık w, üzengi s, tepe t; sağ üzengiden sola
const sivri = (m, w, s, t, n = 24) => { const y0 = t - s, y = Math.max(y0, 1.75 * w), z = y0 / y, r = (w * w + y * y) / (2 * w), c = r - w, f1 = Math.atan2(y, c), S = Array.from({ length: n + 1 }, (_, i) => { const f = (f1 * i) / n; return [m - c + r * Math.cos(f), s + r * Math.sin(f) * z]; }); return [...S, ...S.slice(0, -1).reverse().map(([u, h]) => [2 * m - u, h])]; };
export function sagriciSungur(S) {
  const X = eksen(S, [-2.6, 3.0], 349, [13, 12], 0.06), { ab, W, P, g } = X, cep = !!S.cep, ham = X.yer, AL = [-5.7, 16, -11.5, 8.2];
  X.yer = (x, y, h) => { const [a, b] = ab(x, y), z = ham(x, y, h); return a > AL[0] && a < AL[1] && b > AL[2] && b < AL[3] ? Math.min(z, g) - 0.4 : z; };
  const o = sahneO(S, X, {
    merkez: P(2.6, -0.8), yari: 6, tepe: 5.8, vakit: "ogle", icKat: g, icMalzeme: () => edMalzeme(S.cep), hedefKay: [0, 0], bakisAyar: { u: -0.64, e: 0.02, d: 11, dik: { s: -0.62, e: 0.03, d: 11.5 } }, yayDar: [-2, 5], kamBos: (x, y) => { const [a, b] = ab(x, y); return a > -9 && a < 9 && b > 0.8 && b < 13 || a < -1 && a > -9 && b > -8 && b < 13 ? g + 1.2 : undefined; },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (a > -0.15 && a < A + 6.8 && b < 0.15 && b > -11) return false; if (a > 9.4 && b < 3) return false; return a > -5.2 && b < 9 && a < 9 && b > -10 ? true : undefined; },
    dolu: [X.pol([[AL[0], AL[3]], [AL[1], AL[3]], [AL[1], AL[2]], [AL[0], AL[2]]].reverse())], sil: (k) => { const [a, b] = ab(...k.m); return a > -0.5 && a < 15.5 && b < 3 && b > -11; }, alan: [], agac: [], yuru: [...P(2, 4), ...P(-2.5, 1.5)]
  });
  o.ziyaret = () => [
    { yol: [W(-3.4, 3.9, 1.62)], bak: W(2.2, -0.4, 2.35), ad: "Esir Dede Türbesi", yazi: "Burada Osmanlı’nın kırkıncı şeyhülislâmı Esîrî Mehmed Efendi yatar. Bindiği gemi korsanların eline geçip dört yıl esir kaldığı için Esîrî diye anılmış, bu ad halk arasında Esir Dede olmuştur. Türbenin haritadaki yeri yaklaşıktır." },
    { yol: [W(1.4, 4.6, 1.62), W(3.7, 4.7, 1.62)], bak: W(3.75, 0, 2.1), ad: "Kapı", yazi: "Kapı, tuğla örgülü sivri bir kemerin altındadır; mermer lentonun üstünde “ESİR DEDE” levhası asılıdır. Türbeyi, vefatından üç yıl kadar önce kendisi yaptırmıştır. İçinin fotoğrafı bulunmadığından gezinti kapıda biter. Ruhuna burada bir Fâtiha okunur." },
    { yol: [W(-1.6, 3.6, 1.62), W(-3.4, 0.4, 1.62), W(-3.6, -1.5, 1.62)], bak: W(0, -1.65, 2.1), ad: "Pencere", yazi: "Sokağa bakan ikinci kemerin altında demir parmaklıklı pencere vardır. Duvarlar bir sıra kesme taş, bir ya da iki sıra tuğla ile örülmüştür; saçak kademeli tuğladandır. Türbenin öteki iki yüzü tahminîdir. İçeride annesi Fatma Hanım ile kardeşi Ali Efendi’nin de yattığı yazılır." }
  ];
  o.insan = () => []; duvarSil(S, (x, y) => { const [a, b] = ab(x, y); return a > AL[0] && a < AL[1] && b > AL[2] && b < AL[3]; }); takimla(S, "ed", o, R.tas, R.harc, 1813); const { r, T_: K } = o, { Y, pano, yanlar, kutu, sec } = K, hat = X.hat, po = (k = 0) => (u, h) => [u / HD + k, h / HD], pe = (u, h) => [u / 1.6, h / 1.6], bant = (N, u0, u1, h0, h1, z0, z1, c, ad = "edEski") => kutu(ad, N, (u0 + u1) / 2, h0, u1 - u0, h1 - h0, z0, z1, c);

  function kemer(N, m, w, t, w2, t2, s, sira) {
    const I = sivri(m, w, s, t), del = [[m - w, s], ...I]; const n = sira, J = 2 * 24;
    // Aynalık, kemer karnı
    pano("edOrgu", N, del, -0.2, kar(R.yuz, 0.94), (u, h) => [u / HD + 0.31, (h + 0.12) / HD]); const k = kapa(del); yanlar("edEski", N, k, 0, -0.2, kar(R.harc, 0.8));
    // Harç zemini ve ışınsal tuğlalar
    const O = sivri(m, w2, s, t2), at = (L, f) => { const z = Math.max(0, Math.min(J - 0.0001, f * J)), i = Math.floor(z), e = z - i; return [L[i][0] + (L[i + 1][0] - L[i][0]) * e, L[i][1] + (L[i + 1][1] - L[i][1]) * e]; };
    for (let i = 0; i < J; i++) Y("Eski").dort(N(...I[i], 0.012), N(...O[i], 0.012), N(...O[i + 1], 0.012), N(...I[i + 1], 0.012), [i * 0.1, 0, i * 0.1, 0.3, i * 0.1 + 0.1, 0.3, i * 0.1 + 0.1, 0], R.harc);
    const ic = (p, q, e) => [p[0] + (q[0] - p[0]) * e, p[1] + (q[1] - p[1]) * e]; for (let i = 0; i < n; i++) { const f0 = (i + 0.23) / n, f1 = (i + 0.77) / n, a = at(I, f0), b = at(I, f1), c = at(O, f0), d = at(O, f1), e = 0.8 + r() * 0.05, c1 = kar(sec(R.tugla), 0.95 + r() * 0.2); Y("Yer").dort(N(...a, 0.02), N(...ic(a, c, e), 0.02), N(...ic(b, d, e), 0.02), N(...b, 0.02), [i, 0, i, 0.4, i + 0.1, 0.4, i + 0.1, 0], c1); Y("Yer").dort(N(...b, -0.18), N(...a, -0.18), N(...a, 0.02), N(...b, 0.02), [i, 0, i + 0.1, 0, i + 0.1, 0.2, i, 0.2], kar(c1, 0.75)); }
    // Dış kuşak: boyuna tuğla sırası
    { const q = Math.round(n * 0.32); for (let i = 0; i < q; i++) { const f0 = (i + 0.05) / q, f1 = (i + 0.95) / q, a = at(I, f0), b = at(I, f1), c = at(O, f0), d = at(O, f1), M = 3; for (let j = 0; j < M; j++) { const e0 = f0 + ((f1 - f0) * j) / M, e1 = f0 + ((f1 - f0) * (j + 1)) / M, p = at(I, e0), z = at(I, e1), y = at(O, e0), x = at(O, e1); Y("Yer").dort(N(...ic(p, y, 0.88), 0.02), N(...ic(p, y, 0.985), 0.02), N(...ic(z, x, 0.985), 0.02), N(...ic(z, x, 0.88), 0.02), [e0, 0, e0, 0.1, e1, 0.1, e1, 0], sec(R.tugla)); } void a; void b; void c; void d; } }
    return del;
  }
  const levha = (N, u0, u1, h0, h1, z) => { pano("edLevha", N, D4(u0, u1, h0, h1), z, R.levha, (u, h) => [(u - u0) / (u1 - u0), (h - h0) / (h1 - h0)]); yanlar("edDemir", N, kapa(D4(u0, u1, h0, h1)), z, z - 0.05, R.oyuk); };
  function turbe() {
    const V = [[0, 0], [A, 0], [A, -D], [0, -D]], M = V.map((p, i) => hat(p, V[(i + 1) % 4])), KP = [2.55, 4.8, 0.02, 1.86], u = (b) => D + b, PN = [u(-2.24), u(-1.16), 0.18, 1.75], NS = [u(-0.5), u(-0.13), 2.66, 3.43];
    const k0 = kemer(M[0], 3.86, 1.62, 3.48, 2.28, 4.12, 2.24, 52), k3 = kemer(M[3], u(-1.68), 0.68, 3.38, 1.1, 3.92, 2.14, 40);
    M.forEach((N, i) => { const del = i === 0 ? [k0, D4(...KP)] : i === 3 ? [k3, D4(...PN), D4(...NS)] : []; pano("edOrgu", N, D4(0, N.l, -0.4, HD + 0.02), 0, i === 1 || i === 2 ? kar(R.yuz, 0.95) : R.yuz, po([0, 0.41, 0.2, -D / HD][i]), del); kirSer(K, "edKir", N, [0, N.l, 0, HD], del, i * 0.31); });
    // Kapı: mermer söve ve lento, mavi kabartmalı sac kanat
    { const N = M[0], [a0, a1, h0, h1] = KP; for (const [u0, u1, v0, v1] of [[2.2, 5.35, 1.86, 2.22], [2.22, 2.55, 0, 1.86], [4.8, 5.14, 0, 1.86]]) { pano("edEski", N, D4(u0, u1, v0, v1), 0.022, R.sove, pe); yanlar("edEski", N, kapa(D4(u0, u1, v0, v1)), 0.022, 0, kar(R.sove, 0.8)); } kirSer(K, "edKir", N, [2.2, 5.35, 0, 2.22], [D4(...KP)], 0.7, 0.026, 3); yanlar("edEski", N, kapa(D4(a0, a1, h0, h1)), 0.02, -0.09, kar(R.sove, 0.7)); pano("edDemir", N, D4(a0, a1, h0, h1), -0.09, R.kapi2); bant(N, a0, a1, -0.05, 0.02, -0.1, 0.05, R.sove);
      const p0 = a0 + 0.07, p1 = a1 - 0.07, c0 = 1.43, c1 = 1.78; bant(N, p0, p1, c0, c1, -0.09, -0.084, R.oyuk, "edDemir"); for (let i = 0; i <= 13; i++) { const x = p0 + ((p1 - p0) * i) / 13; bant(N, x - 0.022, x + 0.022, c0, c1, -0.084, -0.066, R.kapi2, "edDemir"); }
      const nx = 9, ny = 8, w = (p1 - p0) / nx, h = (c0 - 0.05 - (h0 + 0.05)) / ny; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const x = p0 + i * w, y = h0 + 0.05 + j * h, m = N(x + w / 2, y + h / 2, -0.048), q = [N(x, y, -0.088), N(x + w, y, -0.088), N(x + w, y + h, -0.088), N(x, y + h, -0.088)]; for (let s = 0; s < 4; s++) Y("Demir").dort(q[s], q[(s + 1) % 4], m, m, uv, kar(R.kapi, [0.8, 0.96, 1.16, 1.02][s])); }
      bant(N, 2.78, 2.9, 0.86, 1.08, -0.08, -0.045, R.oyuk, "edDemir"); bant(N, 2.53, 2.61, 0.9, 1.0, -0.08, 0.0, R.kagit, "edDemir"); levha(N, 2.9, 4.93, 2.27, 2.68, -0.06); }
    // Pencere: söve, lokma parmaklık, arkası karanlık
    { const N = M[3], [a0, a1, h0, h1] = PN; for (const [u0, u1, v0, v1] of [[u(-2.42), u(-0.94), 1.75, 2.12], [u(-2.42), u(-2.24), 0, 1.75], [u(-1.16), u(-0.94), 0, 1.75], [u(-2.24), u(-1.16), 0, 0.18]]) { pano("edEski", N, D4(u0, u1, v0, v1), 0.02, kar(R.sove, 0.95), pe); yanlar("edEski", N, kapa(D4(u0, u1, v0, v1)), 0.02, 0, kar(R.sove, 0.8)); } yanlar("edEski", N, kapa(D4(a0, a1, h0, h1)), 0.02, -T, kar(R.sove, 0.6)); pano("edDemir", N, D4(a0, a1, h0, h1), -T, R.oyuk); for (let i = 0; i <= 8; i++) cubuk(S, "edDemir", N(a0 + ((a1 - a0) * i) / 8, h0, -0.06), N(a0 + ((a1 - a0) * i) / 8, h1, -0.06), 0.011, R.parmak, 6); for (let j = 1; j < 12; j++) cubuk(S, "edDemir", N(a0, h0 + ((h1 - h0) * j) / 12, -0.05), N(a1, h0 + ((h1 - h0) * j) / 12, -0.05), 0.011, R.parmak, 6); levha(N, u(-1.92), u(-1.04), 2.2, 2.54, -0.05);
      yanlar("edEski", N, kapa(D4(...NS)), 0, -0.16, kar(R.tas, 0.7)); pano("edEski", N, D4(...NS), -0.16, kar(R.tas, 0.6), pe); bant(N, NS[0] + 0.1, NS[1] - 0.02, NS[2] + 0.03, NS[3] - 0.2, -0.16, -0.1, R.kagit); }
    // Kademeli tuğla saçak: dışa taşan düz ve dişli sıralar
    const kat = [[4.4, 4.5, 0.05, 0], [4.5, 4.62, 0.09, 1], [4.62, 4.7, 0.16, 0], [4.7, 4.83, 0.21, 1], [4.83, 4.91, 0.29, 0], [4.91, 5.05, 0.34, 1], [5.05, 5.13, 0.42, 0], [5.13, 5.26, 0.46, 1]];
    for (const [h0, h1, e, dis] of kat) V.forEach((p, i) => { const N = M[i], kk = i === 1 || i === 2 ? 0.85 : 1, t = (h0 - HD) / 0.9, c = [0, 1, 2].map((q) => (R.kirpi[q] * (1.45 - 0.95 * t) + R.tas[q] * 0.08) * kk); if (!dis) bant(N, -e, N.l + e, h0, h1, -0.3, e, c, "edYer"); else { bant(N, -e + 0.05, N.l + e - 0.05, h0, h1, -0.3, e - 0.05, kar(c, 0.55), "edYer"); const n = Math.round((N.l + 2 * e) / 0.125); for (let q = 0; q < n; q++) { const x = -e + ((N.l + 2 * e) * (q + 0.5)) / n, y = 0.036 + r() * 0.01; if (r() < 0.05) continue; bant(N, x - y, x + y, h0, h1, 0, e - r() * 0.035, kar(c, 0.65 + r() * 0.75), "edYer"); } } });
    // Dam: kalın, yosunlu kenar
    V.forEach((p, i) => { const N = M[i], n = 34, w = N.l + 2 * SK, G = (q, h, z) => N(-SK + (w * q) / n, h + 0.018 * Math.sin(q * 1.7 + i) + 0.012 * Math.sin(q * 4.1), z); ag(Y("Yer"), (q, j) => G(q, [5.27, 5.4, 5.54][j], SK + [0, 0.012, -0.012][j]), n, 2, (q, j) => kar(j ? R.yosun[(q * 7 + j) % 4] : kar(R.yosun[(q * 3) % 4], 0.8), 0.95 + 0.15 * r()), (q, j) => [q * 0.3, j * 0.2]); Y("Yer").dort(N(-SK, 5.27, SK), N(-0.3, 5.27, 0.3), N(N.l + 0.3, 5.27, 0.3), N(N.l + SK, 5.27, SK), uv, R.kirpi2); void p; });
    { const m = [[D / 2, -D / 2], [A - D / 2, -D / 2]], q = 5.52, t = 5.86, e = SK, K4 = [[-e, e], [A + e, e], [A + e, -D - e], [-e, -D - e]], y = (p, h) => W(...p, h), F = (a, b, c, d) => Y("Beton").dort(a, b, c, d, [0, 0, 4, 0, 3, 1.4, 1, 1.4], kar(R.yosun[2], 1.25)); F(y(K4[0], q), y(K4[1], q), y(m[1], t), y(m[0], t)); F(y(K4[1], q), y(K4[2], q), y(m[1], t), y(m[1], t)); F(y(K4[2], q), y(K4[3], q), y(m[0], t), y(m[1], t)); F(y(K4[3], q), y(K4[0], q), y(m[0], t), y(m[0], t)); }
  }
  function sokak() {
    // Asfalt ve bordürlü beton kaldırım
    const h = -0.13; Y("Asfalt").dort(W(AL[0], AL[3], h), W(AL[1], AL[3], h), W(AL[1], AL[2], h), W(AL[0], AL[2], h), [0, 0, 5.4, 0, 5.4, 5, 0, 5], R.asfalt); for (const [p, q] of [[[AL[0], AL[3]], [AL[1], AL[3]]], [[AL[1], AL[3]], [AL[1], AL[2]]], [[AL[1], AL[2]], [AL[0], AL[2]]], [[AL[0], AL[2]], [AL[0], AL[3]]]]) { const N = hat(q, p); pano("edYer", N, D4(0, N.l, -1.1, h), 0, R.asfalt); }
    let s = 0; for (let i = 0; i + 1 < KB.length; i++) { const p = KB[i], q = KB[i + 1], l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.round(l / 0.8)); for (let j = 0; j < n; j++) { const e = (t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], a = e(j / n), b = e((j + 0.985) / n), v = [q[1] - p[1], -(q[0] - p[0])].map((z) => (z / l) * 0.17), y = r() * 0.02 - 0.01, c = kar(r() < 0.4 ? [0, 1, 2].map((z) => (R.bordur[z] + R.yosun[1][z]) / 2) : R.bordur, 0.92 + r() * 0.16), a2 = [a[0] + v[0], a[1] + v[1]], b2 = [b[0] + v[0], b[1] + v[1]], k = 0.012; Y("Eski").dort(W(...b, h), W(...a, h), W(...a, k + y - 0.03), W(...b, k + y - 0.03), [s, 0, s + 0.4, 0, s + 0.4, 0.1, s, 0.1], kar(c, 0.8)); Y("Eski").dort(W(...b, k + y - 0.03), W(...a, k + y - 0.03), W(...a2, k + y), W(...b2, k + y), [s, 0, s + 0.4, 0, s + 0.4, 0.1, s, 0.1], c); s += 0.43; }
      // Kaldırım yüzü yapıya kadar
      const y = (w) => (w[0] < 0 && w[1] < 0 ? [0.3, w[1]] : w[1] > 0 ? [Math.max(0.3, w[0]), -0.3] : [0.3, w[1]]), P1 = y(p), P2 = y(q); Y("Beton").dort(W(...q, 0.0), W(...p, 0.0), W(...P1, 0.0), W(...P2, 0.0), [...q, ...p, ...P1, ...P2].map((z) => z / 2.4), R.kaldirim); }
    // Sağdaki ikinci, yosunlu basamak
    { const N = hat([5.2, 0.85], [9.6, 1.35]); bant(N, 0, N.l, -0.02, 0.1, -1.5, 0, [0, 1, 2].map((z) => (R.kaldirim[z] + R.yosun[1][z]) / 2), "edBeton"); }
    // Sokak taşından küçük tekne
    S.torna("edEski", P(0.42, -4.3), [[0.36, g], [0.42, g + 0.1], [0.42, g + 0.16], [0.44, g + 0.2], [0.44, g + 0.25], [0.37, g + 0.25], [0.35, g + 0.16], [0.001, g + 0.15]], 26, R.tekne);
  }
  function komsu() {
    // Soldaki iki katlı beton yapı: kepenk, sac sundurma, balkon, kalın dam plağı
    const b0 = -3.02, b1 = -10.9, N = hat([0.12, b1], [0.12, b0]), l = N.l, F = hat([0.12, b0], [8.2, b0]), hb = 8.6; pano("edBeton", N, D4(0, l, -0.3, hb), 0, R.beton, pe, [D4(0.5, l - 0.35, 0.12, 3.35), D4(2.2, l - 0.7, 4.7, 7.4)]); pano("edBeton", F, [[0, 4], [F.l, 4], [F.l, 7.3], [0, hb]], 0, R.beton, pe); { const E = hat([8.2, b0], [8.2, b1]), G = hat([8.2, b1], [0.12, b1]); pano("edBeton", E, D4(0, E.l, -0.3, 7.3), 0, R.beton, pe); pano("edBeton", G, [[0, -0.3], [G.l, -0.3], [G.l, hb], [0, 7.3]], 0, R.beton, pe); Y("Beton").dort(W(0.12, b0, hb), W(0.12, b1, hb), W(8.2, b1, 7.3), W(8.2, b0, 7.3), [0, 0, 4, 0, 4, 4, 0, 4], R.beton2); pano("edBeton", F, D4(0, F.l, -0.3, 4), -0.02, R.beton, pe); }
    { const q = [0.5, l - 0.35, 0.12, 3.35]; yanlar("edBeton", N, kapa(D4(...q)), 0, -0.12, R.beton2); pano("edDemir", N, D4(...q), -0.12, R.kepenkA); for (let u = q[0] + 0.02; u < q[1]; u += cep ? 0.3 : 0.15) for (const s of [-1, 1]) { const n = cep ? 6 : 12; for (let j = 0; j < n; j++) { const y0 = q[2] + ((q[3] - q[2]) * j) / n, y1 = q[2] + ((q[3] - q[2]) * (j + 1)) / n, k = (j % 2 ? 1 : 0) * 0.075 * s, m = (j % 2 ? 0 : 1) * 0.075 * s; cubuk(S, "edDemir", N(Math.min(q[1], u + 0.075 + k), y0, -0.1), N(Math.min(q[1], u + 0.075 + m), y1, -0.1), 0.007, R.kepenk, 4); } } for (let u = q[0]; u <= q[1] + 0.01; u += (q[1] - q[0]) / 5) bant(N, u - 0.03, u + 0.03, q[2], q[3], -0.12, -0.06, R.kepenk, "edDemir"); bant(N, q[0], q[1], 3.36, 3.8, 0, 0.35, R.beyaz, "edBeton"); }
    // Üst kat penceresi ve balkon
    { const q = [2.2, l - 0.7, 4.7, 7.4]; yanlar("edBeton", N, kapa(D4(...q)), 0, -0.25, R.beton2); pano("edDemir", N, D4(...q), -0.25, R.kepenkA); for (let i = 0; i <= 5; i++) { const u = q[0] + ((q[1] - q[0]) * i) / 5; bant(N, u - 0.035, u + 0.035, q[2], q[3], -0.25, -0.18, R.kepenk, "edDemir"); } bant(N, q[0], q[1], 6.3, 6.36, -0.25, -0.18, R.kepenk, "edDemir"); bant(N, 0.3, l, 4.42, 4.56, 0, 0.75, R.beton2, "edBeton"); for (let u = 0.4; u < l; u += 0.42) cubuk(S, "edDemir", N(u, 4.56, 0.7), N(u, 5.45, 0.7), 0.012, R.kepenk, 5); for (const h of [5.0, 5.45]) cubuk(S, "edDemir", N(0.35, h, 0.7), N(l, h, 0.7), 0.014, R.kepenk, 5); }
    bant(N, -0.1, l + 0.05, 8.3, 8.62, -0.3, 0.95, R.beton2, "edBeton");
    // Oluklu sac sundurma
    { const n = Math.round(l / 0.09), G = (i, j) => { const u = (l * i) / n; return N(u, 4.34 - 0.32 * j + (i % 2 ? 0.02 : 0), 0.02 + 1.5 * j); }; for (let i = 0; i < n; i++) { const p = G(i, 0), q = G(i + 1, 0), s = G(i + 1, 1), t = G(i, 1), c = kar(R.sundurma, i % 2 ? 1.2 : 0.85); Y("Demir").dort(t, s, q, p, uv, c); Y("Demir").dort(p, q, s, t, uv, kar(c, 0.7)); } for (const u of [0.4, l / 2, l - 0.4]) cubuk(S, "edDemir", N(u, 3.95, 0.02), N(u, 3.98, 1.45), 0.025, R.kirpi2, 6); cubuk(S, "edDemir", N(0, 3.98, 1.46), N(l, 3.98, 1.46), 0.025, R.kirpi2, 6); }
    cubuk(S, "edDemir", W(-0.06, b0 - 0.12, 0), W(-0.06, b0 - 0.12, 4.3), 0.05, R.boru, 10);
    // Sağda demir kapı, yeşil oluklu panel ve beyaz yapı
    { const Q = hat([A, -0.12], [10.3, -0.12]), l2 = Q.l; bant(Q, 0, l2, 0.1, 0.75, -0.02, 0.02, R.demir, "edDemir"); for (const u of [0.03, l2 / 2, l2 - 0.03]) bant(Q, u - 0.025, u + 0.025, 0.1, 2.0, -0.03, 0.03, R.demir, "edDemir"); bant(Q, 0, l2, 1.96, 2.02, -0.02, 0.02, R.demir, "edDemir"); for (let i = 0; i < 6; i++) { const u = l2 * ((i + 0.5) / 6); for (let j = 0; j < 4; j++) { const y = 0.9 + j * 0.3; let z; for (let q = 0; q <= 14; q++) { const f = (q / 14) * 2 * PI, k = N2(u + 0.12 * Math.cos(f), y + 0.13 * Math.sin(f)); if (z) cubuk(S, "edDemir", z, k, 0.009, R.demir, 4); z = k; } } } function N2(u, h) { return Q(u, h, 0); }
      const B = hat([A, -0.3], [10.3, -0.3]), n = 20; for (let i = 0; i < n; i++) { const u0 = (l2 * i) / n, u1 = (l2 * (i + 1)) / n; Y("Yer").dort(B(u0, 2.5, i % 2 ? 0.03 : 0), B(u1, 2.5, i % 2 ? 0 : 0.03), B(u1, 5.0, i % 2 ? 0 : 0.03), B(u0, 5.0, i % 2 ? 0.03 : 0), uv, kar(R.yesil, i % 2 ? 1.05 : 0.92)); } pano("edBeton", hat([A, -3.4], [10.3, -3.4]), D4(0, l2, 0, 5), 0, R.beton, pe);
      for (let i = 0; i < 9; i++) bant(hat([A, -1.3 - i * 0.24], [10.3, -1.3 - i * 0.24]), 0, l2, 0, 0.18 * (i + 1), -0.25, 0, R.beton2, "edBeton"); }
    { const a0 = 10.32, a1 = 15.6, c0 = -6.5, c1 = 2.7, hw = 8.0, Vv = [[a0, c1], [a1, c1], [a1, c0], [a0, c0]]; Vv.forEach((p, i) => { const N = hat(p, Vv[(i + 1) % 4]); pano("edSiva", N, D4(0, N.l, -0.3, hw), 0, R.beyaz, pe); kirSer(K, "edKir", N, [0, N.l, 0, hw], undefined, i * 0.3); bant(N, -0.5, N.l + 0.5, hw, hw + 0.2, -0.3, 0.5, R.beton, "edBeton"); }); Y("Beton").dort(W(a0, c1, hw + 0.19), W(a1, c1, hw + 0.19), W(a1, c0, hw + 0.19), W(a0, c0, hw + 0.19), [0, 0, 3, 0, 3, 4, 0, 4], R.beton2); S.torna("edSiva", P(a0 - 0.04, 0.9), [[0.09, g + 5.4], [0.12, g + 5.5], [0.09, g + 5.6], [0.001, g + 5.62]], 14, R.beton); }
  }
  function yesil() {
    obek(S, W, "edOt", [[-0.22, -1.7, 0.3, 0.26, 0.28], [-0.2, -1.35, 0.42, 0.22, 0.3], [-0.25, -2.0, 0.16, 0.24, 0.16], [-0.12, -1.5, 0.7, 0.12, 0.2]], cep ? 500 : 1100, r, R.ot, 0.055, true, 12); obek(S, W, "edOt", [[-0.05, 0.22, 0.05, 0.14, 0.07], [0.85, 0.12, 0.09, 0.2, 0.1]], cep ? 160 : 380, r, R.ot, 0.05, true, 8);
    otlar(S, o, "ed", cep ? 200 : 600, (w) => { const t = w(); return t < 0.35 ? [0.2 + w() * 7, 0.02 + w() * 0.05, 0] : t < 0.5 ? [-0.02 - w() * 0.06, -w() * D, 0] : t < 0.8 ? [w() * A, 0.35 + w() * 0.2, 5.52] : [-0.4 + w() * 0.3, -w() * D, 5.52]; }, R.ot, { boy: [0.03, 0.1] });
    // Kaldırımdaki kırık taş parçaları
    for (const [a, b, s] of [[1.25, 0.62, 1], [1.5, 0.68, 0.8], [-0.35, -1.9, 0.9]]) { const N = hat([a, b], [a + 0.32 * s, b + 0.05]); bant(N, 0, 0.3 * s, 0, 0.07, -0.12, 0, R.kir, "edKabuk"); }
  }
  o.yap = () => { sokak(); turbe(); komsu(); yesil(); bosalt(S, o, [[AL[0], AL[1], AL[2], AL[3]]]); };
  return o;
}
