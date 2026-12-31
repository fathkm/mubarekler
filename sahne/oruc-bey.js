// ORUÇ BEY (Osmangazi, Bursa): traverten kaplı, dört yüzünde ikişer yuvarlak kemer açılan, üstü örtüsüz türbe.
// Dayanak: Commons'taki üç fotoğraf ve haritadaki yapı, yol izleri. Üç kameranın yeri ayak, üzengi ve saçak köşelerinden birlikte çözüldü; ölçek göz yüksekliğinden (1,7 m) geldi.
// Var olan: kemerli dört yüz, korkuluk duvarları ve demirleri, madenî yazı, yeşil yuvarlaklar, seki, üç lahit, sütun parçası, iki baş taşı, tuğla döşeme, babalar, komşu beyaz duvar.
// Tahmin: haritadaki yerin birkaç metrelik farkı, kuzey yüzün alt yarısı, komşu yapıların arkaları. Baş taşlarının yazısı güvenle okunamadığı için boş.
// Yerel eksen: (0, 0) batı yüzünün sol köşesi; a yüz boyunca sağa (güneye), b öne (meydana).
import { cubuk } from "./hudayi.js";
import { kar, PI } from "./cimcime-ortak.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { D4, kapa, duvarSil } from "./vezir-ortak.js";
import { otlar } from "./sekiz-ortak.js";
import { kirSer, catlak } from "./bulut-d-ortak.js";
import { obek, parmaklik } from "./bulut-d-bursa.js";
import { obMalzeme, R } from "./oruc-bey-doku.js";

const A = 5.5, D = 5.15, HT = 4.25, HC = 2.42, HW = 1.04, T = 0.46, w = 0.67, H0 = 0.47;
const BOR = [[-9, 1.3], [-4, 1.34], [0, 1.42], [2.3, 1.56], [4.1, 1.78], [5.3, 1.96], [6.3, 1.98], [7.2, 1.7], [7.9, 1.1], [8.25, 0.3], [8.35, -0.8], [8.35, -2.4], [8.35, -9]];
export function orucBey(S) {
  const X = eksen(S, [-1.67, 5.34], 288, [11, 11], 0.05), { W, P, ab, g } = X, cep = !!S.cep, ham = X.yer; X.yer = (x, y, h) => ham(x, y, h) - 0.22;
  const o = sahneO(S, X, {
    merkez: P(2.75, -2.5), yari: 6.2, tepe: 4.4, vakit: "ogle", icKat: g, icMalzeme: () => obMalzeme(S.cep), hedefKay: [0, 0], bakisAyar: { u: 0.56, e: 0.06, d: 10.8, dik: { s: 0.56, e: 0.05, d: 12.2 } }, yayDar: [-9, 1], kamBos: (x, y) => { const [a, b] = ab(x, y); return a > -9 && a < 8.8 && b > 0.6 && b < 14 ? g + 1.2 : undefined; },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (a > -0.1 && a < A + 0.1 && b < 0.1 && b > -D - 0.1) return a > T && a < A - T && b < -T && b > -D + T ? undefined : false; return a > -7 && a < 8.6 && b > 0.1 && b < 12 ? true : undefined; },
    dolu: [X.pol([[-9, 12.5], [8.8, 12.5], [8.8, -5.4], [6, -6.4], [-9, -6.6]].reverse())], sil: (k) => { const [a, b] = ab(...k.m); return a > -4 && a < 9 && b < 1 && b > -14; }, alan: [], agac: [], yuru: [...P(4, 7), ...P(7.4, 3)]
  });
  o.ziyaret = () => [
    { yol: [W(8.0, 6.0, 1.68), W(7.6, 4.6, 1.68)], bak: W(2.9, -1.6, 2.0), ad: "Oruç Bey Türbesi", yazi: "Traverten kaplı türbenin dört yüzünde ikişer yuvarlak kemer açılır; üstü örtüsüzdür. Batı ve güney yüzlerinde “Oruç Bey Türbesi” yazar. Oruç Bey, Timurtaş Paşa’nın oğlu ve Anadolu beylerbeyidir; vefatı için 1426 yılı verilir." },
    { yol: [W(5.6, 3.2, 1.75), W(4.15, 0.42, 1.92)], bak: W(2.9, -2.6, 0.75), ad: "Lahitler", yazi: "Korkuluğun ardında taş bir seki üstünde üç mermer lahit, kısa bir sütun parçası ve iki baş taşı durur. Fotoğraflardan hangi lahdin kime ait olduğu anlaşılmaz. Burada yatanların ruhuna bir Fâtiha okunur." },
    { yol: [W(2.6, 1.6, 1.75), W(1.75, 0.4, 1.95)], bak: W(3.2, -3.6, 1.05), ad: "Baş taşları", yazi: "Uzun baş taşlarının yüzleri yazılıdır; yazılar fotoğraftan güvenle okunamadığı için satır çerçeveleri boş bırakıldı. Türbenin haritadaki yeri birkaç metre farklı olabilir, komşu yapıların arka yüzleri tahminîdir." }
  ];
  o.insan = () => []; duvarSil(S, (x, y) => { const [a, b] = ab(x, y); return a > -14 && a < 11 && b > -9 && b < 16; }); takimla(S, "ob", o, R.tas, R.harc, 1623); const { r, T_: K } = o, { Y, pano, yanlar, kutu } = K, uv = [0, 0, 1, 0, 1, 1, 0, 1], hat = X.hat, ps = (u, h) => [u / 2.7, h / 2.1], pe = (u, h) => [u / 1.4, h / 1.4], bant = (N, u0, u1, h0, h1, z0, z1, c, ad = "obEski") => kutu(ad, N, (u0 + u1) / 2, h0, u1 - u0, h1 - h0, z0, z1, c), ters = (N, l, d) => (u, h, z) => N(l - u, h, -d - (z || 0));
  const kemer = (x0, x1, e = 0, n = cep ? 18 : 32) => { const m = (x0 + x1) / 2, q = (x1 - x0) / 2 + e, H = 1.1 + e; return Array.from({ length: n + 1 }, (_, i) => { const f = (i / n) * PI; return [m + q * Math.cos(f), HC + H * Math.sin(f)]; }); };

  // Dövme demir korkuluk: üç yatay kuşak, altta çift kıvrımlar, üst kuşakta küçük halkalar, ince mızrak uçları; iki başta topuzlu dikme
  function korkuluk(N, u0, u1, h0, H) {
    const c = R.demir, B = (a, b, q, n = 6) => cubuk(S, "obDemir", N(...a), N(...b), q, c, n), y = (t) => h0 + H * t, L = [0.06, 0.4, 0.66, 0.8]; for (const t of L) B([u0, y(t)], [u1, y(t)], 0.0085, 4); const n = Math.max(3, Math.round((u1 - u0) / 0.115)), s = (u1 - u0) / n;
    for (let i = 0; i < n; i++) { const u = u0 + (i + 0.5) * s; B([u, y(0.06)], [u, y(1) - 0.05], 0.0065, 5); S.torna("obDemir", N(u, 0).slice(0, 2), [[0.006, g + y(1) - 0.06], [0.013, g + y(1) - 0.045], [0.009, g + y(1) - 0.02], [0.0005, g + y(1) + 0.02]], 6, c, 1, 1); if (i < n - 1) { const m = u + s / 2, halka = (h, q, d0 = 0, d1 = 2 * PI) => { let e = null; const k = cep ? 7 : 12; for (let j = 0; j <= k; j++) { const f = d0 + ((d1 - d0) * j) / k, p = [m + q * Math.cos(f), h + q * Math.sin(f)]; if (e) B(e, p, 0.0045, 4); e = p; } }; halka(y(0.73), H * 0.062); if (!cep) for (const [h, a] of [[y(0.14), PI * 0.1], [y(0.32), -PI * 1.1]]) for (const q of [1, -1]) { let e = null; for (let j = 0; j <= 9; j++) { const f = a + (j / 9) * 4.4, w = 0.026 * (1 - j / 13), p = [m + q * (0.024 - w * Math.cos(f)), h + w * Math.sin(f) * (h < y(0.2) ? 1 : 1)]; if (e) B(e, p, 0.004, 3); e = p; } } } }
    for (const u of [u0, u1]) { B([u, h0 - 0.02], [u, y(1) + 0.01], 0.016, 8); S.torna("obDemir", N(u, 0).slice(0, 2), [[0.012, g + y(1)], [0.028, g + y(1) + 0.02], [0.03, g + y(1) + 0.045], [0.014, g + y(1) + 0.07], [0.001, g + y(1) + 0.085]], 8, c, 1, 1); }
  }
  function yuzler() {
    const V = [[0, 0], [A, 0], [A, -D], [0, -D]], orta = [[2.42, 3.05], [2.31, 2.84], [A - 3.05, A - 2.42], [2.31, 2.84]];
    V.forEach((p, i) => { const N = hat(p, V[(i + 1) % 4]), l = N.l, [m0, m1] = orta[i], AC = [[w, m0], [m1, l - w]], delik = AC.map(([x0, x1], k) => [...(i === 3 && k === 0 ? [[x0, 0.02], [x0 + 0.72, 0.02], [x0 + 0.72, HW]] : [[x0, HW]]), [x1, HW], ...kemer(x0, x1)]), M = ters(N, l, T), kapi = i === 3; // kuzey yüzünde arka köşeye bitişik kapı
      pano("obTas", N, D4(0, l, -0.2, HT), 0, R.yuz, (u, h) => [u / 2.7 + i * 0.31, h / 2.1], delik); pano("obTas", M, D4(T, l - T, 0, HT), 0, R.yuz, ps, delik.map((d) => { const e = d.map(([u, h]) => [l - u, h]); return e.reverse(); })); kirSer(K, "obKir", N, [0, l, 0, HT], delik, i * 0.27);
      AC.forEach(([x0, x1], k) => { yanlar("obTas", N, kapa(delik[k]), 0, -T, kar(R.yuz, 0.93));
        // Kemer taşları iki yüzde ince bir halka
        for (const [F, a0, a1] of [[N, x0, x1], [M, l - x1, l - x0]]) { const ic = kemer(a0, a1, 0.002), di = kemer(a0, a1, 0.23), n = ic.length - 1; for (let q = 0; q < n; q++) { const c = kar(R.acik, 0.97 + 0.05 * ((q >> 1) % 2)); Y("Eski").dort(F(...ic[q], 0.012), F(...di[q], 0.012), F(...di[q + 1], 0.012), F(...ic[q + 1], 0.012), [q * 0.08, 0, q * 0.08, 0.2, q * 0.08 + 0.08, 0.2, q * 0.08 + 0.08, 0], c); Y("Eski").dort(F(...di[q], 0.012), F(...di[q], 0), F(...di[q + 1], 0), F(...di[q + 1], 0.012), uv, kar(R.silme, 0.85)); } }
        // Korkuluk kapağı ve demiri; kapının geldiği açıklıkta kapı boşluğu
        const p1 = kapi && k === 0 ? x0 + 0.72 : x0, z = -T / 2;
        bant(N, p1, x1, HW - 0.07, HW + 0.03, -T - 0.03, 0.045, R.silme); if (!(kapi && k === 0)) korkuluk((u, h) => N(u, h, z), x0 + 0.08, x1 - 0.08, HW + 0.03, 0.5); else korkuluk((u, h) => N(u, h, z), p1 + 0.08, x1 - 0.08, HW + 0.03, 0.5); });
      // Ayaklar: altta çıkıntılı kürsü, üzengide silme
      for (const [u0, u1] of [[0, w], [m0, m1], [l - w, l]]) for (const [F, s0, s1] of [[N, u0, u1], [M, l - u1, l - u0]]) { if (F === M && (s0 < 0.01 || s1 > l - 0.01)) continue; bant(F, s0 - 0.0, s1 + 0.0, -0.1, 0.92, 0, 0.045, R.acik, "obTas"); }
      for (const [u0, u1] of [[0, w], [m0, m1], [l - w, l]]) { const e0 = u0 === 0 ? -0.06 : u0 - 0.055, e1 = u1 === l ? l + 0.06 : u1 + 0.055; for (const [h0, h1, k] of [[HC - 0.13, HC - 0.075, 0.03], [HC - 0.075, HC - 0.03, 0.045], [HC - 0.03, HC + 0.005, 0.06]]) bant(N, e0 + 0.06 - k, e1 - 0.06 + k, h0, h1, -T - k, k, kar(R.silme, h0 > HC - 0.05 ? 1.1 : 1)); }
      bant(N, -0.05, l + 0.05, HT, HT + 0.055, -T - 0.04, 0.05, R.kapak); });
  }
  // Batı ve güney yüzlerindeki madenî harfler ile yeşil yuvarlaklar
  function yazi() {
    for (const [N, u0, u1, h, L] of [[hat([0, 0], [A, 0]), 1.38, 3.92, 3.9, [[0.3, 3.88], [5.0, 3.88]]], [hat([A, 0], [A, -D]), 1.05, 3.3, 3.88, [[0.28, 3.86], [4.05, 3.86]]]]) { for (const [z, c] of [[0.008, R.golge], [0.03, R.harf]]) pano("obHarf", N, D4(u0, u1, h - 0.13, h + 0.13), z, c, (u, v) => [(u - u0) / (u1 - u0), (v - h + 0.13) / 0.26]);
      for (const [u, v] of L) { const d = (q) => Array.from({ length: 28 }, (_, i) => [u + q * Math.cos((i / 28) * 2 * PI), v + q * Math.sin((i / 28) * 2 * PI)]); pano("obDemir", N, d(0.145), 0.03, R.halkaR); yanlar("obDemir", N, kapa(d(0.145)), 0.03, 0, R.halkaR); pano("obDemir", N, d(0.122), 0.034, R.yesil); } }
    // Kuzeyde arka köşedeki alçak demir kapı
    const N = hat([0, -D], [0, 0]); parmaklik(S, "obDemir", (u, h, d) => N(u, h, -T / 2 + (d || 0)), w + 0.06, w + 0.64, 0.12, 1.42, R.demir, { ara: 0.1, halka: true }); for (const u of [w + 0.05, w + 0.67]) { bant(N, u - 0.025, u + 0.025, 0, 1.55, -T / 2 - 0.025, -T / 2 + 0.025, R.demir, "obDemir"); }
  }
  function icinde() {
    const q = [0.78, 4.86, -1.36, -4.42], V = [[q[0], q[2]], [q[1], q[2]], [q[1], q[3]], [q[0], q[3]]]; V.forEach((p, i) => { const N = hat(p, V[(i + 1) % 4]), l = N.l; pano("obSeki", N, D4(0, l, -0.05, H0 - 0.09), 0, R.sekiR, (u, h) => [u / 2.6 + i * 0.3, h / 1.55 + 0.02]); for (const [z0, h0, z1, h1] of [[0, H0 - 0.09, -0.03, H0 - 0.03], [-0.03, H0 - 0.03, -0.12, H0]]) Y("Seki").dort(N(-z0, h0, z0), N(l + z0, h0, z0), N(l + z1, h1, z1), N(-z1, h1, z1), [0, 0.02, l / 2.6, 0.02, l / 2.6, 0.12, 0, 0.12], R.sekiR); kirSer(K, "obKir", N, [0, l, 0, H0 - 0.09], undefined, i * 0.4); });
    ag(Y("Seki"), (i, j) => W(q[1] - 0.12 - ((q[1] - q[0] - 0.24) * i) / 6, q[2] - 0.12 - ((q[2] - q[3] - 0.24) * j) / 6, H0), 6, 6, () => R.sekiR, (i, j) => [i * 0.24, j * 0.2]);
    // Lahitler: mermer kaide, dışa açılan gövde, sırtlı kapak
    const lahit = (a0, a1, b0, b1, h, c, kir) => { const m = (a0 + a1) / 2, e = (a1 - a0) / 2, kh = 0.16, N = hat([a0 - 0.03, b0], [a1 + 0.03, b0]); bant(N, 0, N.l, H0 - 0.02, H0 + kh, -(b0 - b1), 0, R.kaideB); const y = H0 + kh, z = h - kh - H0, G = [[-e * 0.92, 0], [-e, z * 0.12], [-e * 0.95, z * 0.6], [-e * 0.97, z * 0.66], [0, z], [e * 0.97, z * 0.66], [e * 0.95, z * 0.6], [e, z * 0.12], [e * 0.92, 0]], c0 = b0 - 0.03, c1 = b1 + 0.03, n = 8;
      for (let i = 0; i + 1 < G.length; i++) { const p = G[i], s = G[i + 1], ton = i === 3 || i === 4 ? 1.08 : i === 1 || i === 6 ? 0.9 : 1; for (let k = 0; k < n; k++) { const f = (t) => c0 + ((c1 - c0) * t) / n, d = 0.006 * Math.sin(k * 2.3 + i), v = [i * 0.17, k * 0.2, i * 0.17 + 0.17, k * 0.2, i * 0.17 + 0.17, k * 0.2 + 0.2, i * 0.17, k * 0.2 + 0.2]; Y("Eski").dort(W(m + s[0], f(k + 1), y + s[1] + d), W(m + s[0], f(k), y + s[1]), W(m + p[0], f(k), y + p[1]), W(m + p[0], f(k + 1), y + p[1] + d), v, kar(c, ton)); } }
      const on = hat([m - e, c0], [m + e, c0]), ar = hat([m + e, c1], [m - e, c1]); for (const F of [on, ar]) { pano("obEski", F, G.map(([u, v]) => [u + e, y + v]).reverse(), 0, c, pe); kirSer(K, "obKir", F, [0.02, e * 1.98, y, y + z * 0.64], undefined, r()); if (kir) pano("obYer", F, [[e * 0.1, y], [e * 1.9, y], [e * 1.86, y + 0.06], [e * 1.3, y + 0.04], [e * 0.8, y + 0.075], [e * 0.2, y + 0.05]], 0.004, kar(R.sutun, 0.75)); }
      for (const s of [-1, 1]) { const F = s > 0 ? hat([m + e * 0.985, c0], [m + e * 0.985, c1]) : hat([m - e * 0.985, c1], [m - e * 0.985, c0]); for (const [h0, h1, d] of [[0.1, 0.13, 0.012], [0.52, 0.56, 0.016]]) bant(F, 0.02, F.l - 0.02, y + z * h0, y + z * h1, -0.02, d, kar(c, 1.06)); } return on; };
    lahit(1.64, 2.12, -2.05, -4.12, 1.14, R.pembe, false); const N2 = lahit(2.8, 3.22, -2.2, -3.9, 1.06, R.mermer, true), N3 = lahit(3.72, 4.1, -1.85, -3.95, 1.0, R.mermer, true); for (const [N, u, h] of [[N2, 0.23, 0.86], [N3, 0.24, 0.8]]) pano("obYer", N, Array.from({ length: 8 }, (_, i) => [u + 0.032 * Math.cos((i / 8) * 6.283), h + 0.036 * Math.sin((i / 8) * 6.283)]), 0.006, kar(R.golge, 0.5));  catlak(K, "Yer", (u, h, d) => W(3.91 + (h - 0.9) * 0.6, -1.88 - u, 0.995 - Math.abs(h - 0.9) * 0.6 + (d || 0)), [[0.05, 0.98], [0.5, 0.9], [1.1, 0.95], [1.6, 0.86], [2.0, 0.94]], 0.009, kar(R.golge, 0.75), r, 0.012);
    S.torna("obEski", P(3.0, -1.72), [[0.165, g + H0], [0.17, g + H0 + 0.1], [0.15, g + H0 + 0.24], [0.135, g + H0 + 0.36], [0.12, g + H0 + 0.4], [0.09, g + H0 + 0.42], [0.001, g + H0 + 0.43]], 18, R.sutun, 1, 1); { const y = g + H0; S.torna("obKabuk", P(3.0, -1.72), [[0.172, y], [0.176, y + 0.1], [0.158, y + 0.24], [0.142, y + 0.35], [0.13, y + 0.385], [0.05, y + 0.395], [0.04, y + 0.43], [0.001, y + 0.44]], 22, kar(R.sutun, 0.95), 1, 1); }
    // Baş taşları: sivri kemer tepeli, kaba kaideli
    const bas = (a, b, e, h, iki) => { const N = (u, v, d) => W(a + u, b + (d || 0), v), M = (u, v, d) => W(a - u, b - (d || 0), v), y0 = H0 + 0.02, y1 = h, k = 0.055, V = [[-e * 0.9, y0], [e * 0.9, y0], [e, y0 + 0.4], [e, y1 - e * 1.35]]; for (let i = 1; i <= 8; i++) { const t = i / 8; V.push([e * (1 - t ** 1.9), y1 - e * 1.35 * (1 - t ** 0.82)]); } for (let i = 7; i >= 0; i--) { const t = i / 8; V.push([-e * (1 - t ** 1.9), y1 - e * 1.35 * (1 - t ** 0.82)]); } V.push([-e, y0 + 0.4]); const q = (u, v) => [(u + e) / (2 * e), (v - y0) / (y1 - y0)]; pano("obOn", N, V, k, R.mermer, q); pano(iki ? "obOn" : "obArka", M, V, k, R.mermer, q); yanlar("obEski", N, kapa(V), k, -k, R.mermer); obKaide(a, b, e); };
    const obKaide = (a, b, e) => { const n = 9, Q = [[e * 1.28, -0.02], [e * 1.3, 0.1], [e * 1.12, 0.17], [e * 0.9, 0.2]]; for (let j = 0; j + 1 < Q.length; j++) for (let i = 0; i < n * 2; i++) { const f = (t) => { const x = (t / (n * 2)) * 2 * PI, s = 1 + 0.07 * Math.sin(x * 5 + a * 7); return (v) => W(a - Math.cos(x) * v[0] * s, b - Math.sin(x) * v[0] * 0.55 * s, H0 + v[1] * s); }; Y("Eski").dort(f(i)(Q[j]), f(i + 1)(Q[j]), f(i + 1)(Q[j + 1]), f(i)(Q[j + 1]), [i * 0.1, j * 0.1, i * 0.1 + 0.1, j * 0.1, i * 0.1 + 0.1, j * 0.1 + 0.1, i * 0.1, j * 0.1 + 0.1], kar(R.pembe, 1.05)); } };
    bas(3.98, -4.12, 0.19, 2.2, false); bas(3.1, -4.12, 0.165, 1.78, true);
    otlar(S, o, "ob", cep ? 40 : 130, (z) => { const t = z(); return t < 0.5 ? [4.88 + z() * 0.1, -1.1 - z() * 3.4, 0.02] : [0.8 + z() * 4, -4.46 - z() * 0.12, 0.02]; }, R.ot, { boy: [0.05, 0.2] });
  }
  function cevre() {
    // Tuğla döşeme bordüre kadar, dışı asfalt; bordür koyu taş
    const n = 60, kes = (t) => { const z = t * (BOR.length - 1), i = Math.min(BOR.length - 2, Math.floor(z)), f = z - i, q = [BOR[Math.max(0, i - 1)], BOR[i], BOR[i + 1], BOR[Math.min(BOR.length - 1, i + 2)]]; return [0, 1].map((k) => { const p = q.map((v) => v[k]); return 0.5 * (2 * p[1] + (p[2] - p[0]) * f + (2 * p[0] - 5 * p[1] + 4 * p[2] - p[3]) * f * f + (3 * p[1] - p[0] - 3 * p[2] + p[3]) * f ** 3); }); }, L = Array.from({ length: n + 1 }, (_, i) => kes(i / n));
    pano("obTugla", (u, h) => W(u, -h, 0.01), [...L.map(([a, b]) => [a, -b]), [-9, 9]].reverse(), 0, R.doseme, (u, h) => [u / 0.98, h / 0.98]);
    for (let i = 0; i < n; i++) { const p = L[i], q = L[i + 1], l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l < 0.01) continue; const N = hat(p, q), m = Math.max(1, Math.round(l / 0.3)); for (let k = 0; k < m; k++) bant(N, (l * k) / m + 0.006, (l * (k + 1)) / m + 0.004, -0.1, 0.022, -0.02, 0.17, kar(R.bordur, 0.85 + r() * 0.3)); }
    ag(Y("Asf"), (i, j) => W(9.2 - i * 0.92, 12.8 - j * 0.9, -0.085), 20, 25, (i, j) => kar(R.asfalt, 0.96 + ((i * 3 + j * 5) % 7) * 0.01), (i, j) => [i * 0.6, j * 0.6]);
    // Babalar
    for (const [a, b] of [[-1.6, 1.15], [0.86, 1.2], [2.56, 1.3], [4.3, 1.45], [5.8, 1.6], [7.05, 1.3], [7.85, 0.55], [7.98, -0.67], [8.05, -1.9], [8.08, -3.1]]) { const c = P(a, b), N = hat([a - 0.11, b + 0.11], [a + 0.11, b + 0.11]); bant(N, 0, 0.22, 0, 0.045, -0.22, 0, R.baba, "obDemir"); S.torna("obDemir", c, [[0.1, 0.045], [0.098, 0.075], [0.066, 0.095], [0.06, 0.15], [0.074, 0.18], [0.072, 0.21], [0.05, 0.235], [0.056, 0.255], [0.056, 0.275], [0.042, 0.29], [0.039, 0.42], [0.049, 0.432], [0.049, 0.45], [0.038, 0.462], [0.036, 0.6], [0.05, 0.615], [0.05, 0.64], [0.036, 0.655], [0.038, 0.68], [0.053, 0.71], [0.05, 0.75], [0.026, 0.785], [0.001, 0.8]].map(([q, h]) => [q, g + h]), 14, R.baba, 1, 1); }
    // Arkadaki çatlak sıvalı bahçe duvarı ve sağdaki beyaz ek yapı
    const kut = (V, h, c, ad, cat) => { V.forEach((p, i) => { const N = hat(p, V[(i + 1) % V.length]); pano(ad, N, D4(0, N.l, -0.3, h), 0, c, ad === "obDuvar" ? (u, v) => [u / 5.6, v / 2.8 - 0.107] : pe); if (ad !== "obDuvar") kirSer(K, "obKir", N, [0, N.l, 0, h], undefined, i * 0.3); }); if (cat) pano("obEski", (u, v) => W(u, -v, h), [...V].reverse().map(([a, b]) => [a, -b]), 0, kar(c, 0.8), pe); };
    kut([[-9, -6.5], [5.9, -6.5], [5.9, -6.75], [-9, -6.75]], 3.1, R.catlakR, "obDuvar", true);
    { const V = [[5.95, -5.15], [8.25, -5.15], [8.25, -8], [5.95, -8]], h = (a) => 3.75 - (a - 5.95) * 0.3; V.forEach((p, i) => { const q = V[(i + 1) % 4], N = hat(p, q); pano("obSiva", N, [[0, -0.2], [N.l, -0.2], [N.l, h(q[0])], [0, h(p[0])]], 0, R.beyaz, pe); kirSer(K, "obKir", N, [0, N.l, 0, h(8.25)], undefined, i * 0.3); }); Y("Kiremit").dort(W(5.85, -5.0, h(5.85) + 0.05), W(8.45, -5.0, h(8.45) + 0.05), W(8.45, -8, h(8.45) + 0.05), W(5.85, -8, h(5.85) + 0.05), [0, 0, 1.6, 0, 1.6, 1.6, 0, 1.6], R.yuz); const N = hat([5.8, -4.98], [8.5, -4.98]); cubuk(S, "obDemir", N(0, h(5.8) + 0.02, 0), N(2.7, h(8.5) + 0.02, 0), 0.045, R.gri, 8); }
    // Aradaki dar demir kapı
    { const N = hat([A + 0.02, -5.12], [5.95, -5.12]); parmaklik(S, "obDemir", N, 0.02, 0.41, 0.1, 1.9, R.harf, { ara: 0.09, halka: true }); }
    // Arkadaki beyaz yapılar: gördüğümüz yüzleri penceresiz
    kut([[2.7, -8.1], [10, -8.1], [10, -15.5], [2.7, -15.5]], 8.2, R.beyaz, "obSiva"); kut([[-11, -7.6], [2.7, -7.6], [2.7, -15.2], [-11, -15.2]], 3.7, R.beyaz, "obSiva");
    for (const [a0, a1, b0, b1, h, t] of [[2.7, 10, -8.1, -15.5, 8.2, 1.5], [-11, 2.7, -7.6, -15.2, 3.7, 0.3]]) { const mb = (b0 + b1) / 2, s = 0.3; Y("Kiremit").dort(W(a0 - s, b0 + s, h - 0.05), W(a1 + s, b0 + s, h - 0.05), W(a1 + s, mb, h + t), W(a0 - s, mb, h + t), [0, 0, (a1 - a0) / 1.6, 0, (a1 - a0) / 1.6, 2.4, 0, 2.4], R.yuz); Y("Kiremit").dort(W(a1 + s, b1 - s, h - 0.05), W(a0 - s, b1 - s, h - 0.05), W(a0 - s, mb, h + t), W(a1 + s, mb, h + t), [0, 0, (a1 - a0) / 1.6, 0, (a1 - a0) / 1.6, 2.4, 0, 2.4], R.yuz); for (const [a, k] of [[a0, 0], [a1, 1]]) { const N = k ? hat([a, b0], [a, b1]) : hat([a, b1], [a, b0]); pano("obSiva", N, [[0, h - 0.02], [N.l, h - 0.02], [N.l / 2, h + t - 0.05]], 0, R.beyaz, pe); } }
    // Solda alçak çit ve gri sağır duvar, meydanın ucunda moloz duvar
    obek(S, W, "obOt", [[-3.4, -1.0, 0.5, 0.55, 0.5], [-4.4, -1.1, 0.5, 0.6, 0.5], [-5.5, -1.0, 0.5, 0.6, 0.5], [-6.6, -1.1, 0.5, 0.6, 0.5], [-7.7, -1.0, 0.5, 0.6, 0.5]], 9000, r, R.cit, 0.04, true, 22); { const N = hat([-8.6, -0.3], [-2.8, -0.3]); bant(N, 0, N.l, -0.1, 0.12, -0.14, 0, R.gri); }
    { for (const N of [hat([-9.9, -8], [-7.1, 12.4]), hat([-7.1, 12.4], [-9.9, -8])]) pano("obSiva", N, D4(0, N.l, -0.3, 8.6), 0, R.gri, pe); }
    { const N = hat([9, 12.6], [-9, 12.6]); pano("obMoloz", N, D4(0, 18, -0.3, 2.5), 0, R.moloz, (u, h) => [u / 2, h / 2]); pano("obMoloz", hat([-9, 12.95], [9, 12.95]), D4(0, 18, -0.3, 2.5), 0, R.moloz, (u, h) => [u / 2, h / 2]); bant(N, 0, 18, 2.5, 2.58, -0.4, 0.04, R.gri); }
  }
  o.yap = () => { yuzler(); yazi(); icinde(); cevre(); bosalt(S, o, [[-11, 10, -15.5, 13]]); };
  return o;
}
