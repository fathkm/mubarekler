// REVAK SULTAN (Manisa): kare gövdesinin üst köşeleri kesilmiş, sekizgen külahlı türbe; önde ak badanalı büyük kemerli niş.
// Dayanak: Commons'taki tek fotoğraf (Dosseman), kapılı yüz. Kamera kapı, niş ve duvar kenarlarından çözüldü (sapma çoğu yerde 5, nişin sol kenarında 10 piksel).
// Ölçek: yüzün eni haritadaki yapının kısa kenarından (8,1 m) biraz geniş, 8,4 m alındı; kapı bu durumda 1,75 m çıkıyor.
// Yön: kaynağa göre giriş kuzeydedir; haritadaki yapının kısa kenarına uyan kuzeybatı yüzü seçildi.
// Tahminler: yan ve arka yüzler, sağdaki palmiyenin kapattığı yer, külahın eğimi. İçi görülmediği için çizilmedi. Kitabe parçası okunmadığı için boş taştır. Duvar karalamaları ve kapıyı örten palmiye çizilmedi.
// Yerel eksen: ön yüzün ortası, zemin; u bakanın sağı, d bakana doğru.
import { derinle } from "./bulut-b34-ortak.js";
import { yum } from "./bursa-ortak.js";
import { kar, PI } from "./cimcime-ortak.js";
import { eksen, sahneO, takimla } from "./sahabe-ortak.js";
import { agacEkle, arac } from "./bulut-b-ortak.js";
import { D4 } from "./vezir-ortak.js";
import { kutuK, kemerS } from "./bulut-b9-ortak.js";
import { rvkMalzeme, R, ALT, UST } from "./revak-sultan-doku.js";
import { cevre30, YES } from "./cevre30.js";

const AZ = 314.5, E = 4.2, DR = 9.0, A = 2.25, C = E - A, H0 = 3.7, H1 = 5.15, HA = 4.55, HS = 6.2, NW = 2.06, NH = 2.35, NT = 4.42, ND = 0.32;
export function revakSultan(S) {
  const X = eksen(S, [-3.2, 3.15], AZ, [9, 9], 0.15), { P: PP, ab, W: I, g, hat } = X, cep = !!S.cep, icte = (a, b, k = 0) => Math.abs(a) < E + k && b < k && b > -DR - k;
  const o = sahneO(S, X, {
    yari: 5, tepe: 10, vakit: "ogle", icMalzeme: () => rvkMalzeme(S.cep), icKat: g, merkez: PP(0, -DR / 2), hedefKay: [0, 0], bakisAyar: { u: -0.24, e: 0.05, d: 14.5, dik: { s: -0.2, e: 0.12, d: 24 } }, alttan: 1, yayDar: [-3, 5], yama: { m: PP(0, 3), y: 26 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, Math.abs(a) - E - 0.6), Math.max(0, b - 1.2, -b - DR - 0.6)); return g - 0.03 + (h - g + 0.03) * yum(0, 7, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (icte(a, b)) return false; if (b > -0.2 && Math.hypot(a / 6.6, (b - 3.4) / 3.9) < 1) return false; return a > -5 && a < 10 && b > -2 && b < 18 ? true : undefined; }, dolu: [X.Q(-E, E, -DR, 0)], sil: (q) => { const [a, b] = ab(...q.m); return Math.abs(a) < E && b < 0 && b > -DR; }, alan: [], agac: [], yuru: [...PP(-2, 5), ...PP(3, 7)]
  });
  o.ziyaret = () => [
    { yol: [((q) => [q[0], q[1], S.h(q[0], q[1]) + 1.7])(I(6.5, 14.5, 0)), ((q) => [q[0], q[1], S.h(q[0], q[1]) + 1.7])(I(5.4, 12.6, 0))], bak: I(0, -1, 3.6), ad: "Revak Sultan Türbesi", yazi: "Kaynağa göre Revak Sultan, 14. yüzyılda Manisa’da tekke kuran bir şeyhtir; adına 1371 tarihli bir vakfiye vardır. Türbe kare planlıdır; üst köşeleri kesilerek sekizgene geçilir ve sekizgen bir külahla örtülür. Yan ve arka yüzleri fotoğrafta görünmediği için sade çizildi." },
    { yol: [I(2.4, 6.6, 1.65), I(1.3, 4.9, 1.62)], bak: I(0, 0, 2.1), ad: "Giriş", yazi: "Kapı, yuvarlağa yakın kemerli büyük bir nişin içindedir. Kapının üstünde kırık bir kitabe parçası durur, tarihi okunmaz. Kaynağa göre içeride kitabesiz üç mezar vardır; içi görülemediği için çizilmedi. Fâtiha burada okunur." }
  ];
  o.insan = () => []; takimla(S, "rvk", o, R.tas, R.derz, 21003); derinle(o.T_, { L: R.tas, dz: R.derz }); const T = arac(S, o, "rvk"), { r, pano, yanlar, kutu, tel, kure } = T, b1 = [1, 1, 1], kt = kutuK(S, I), d1 = "rvkDuz", ua = (x, h) => [x / ALT[0], h / ALT[1]], uu = (x, h) => [x / UST[0], h / UST[1]], bv = (x, h) => [x / 2.6, h / 2.6], F = (x, h, z = 0) => I(x, z, h);
  const N = [hat([-E, 0], [E, 0]), hat([E, 0], [E, -DR]), hat([E, -DR], [-E, -DR]), hat([-E, -DR], [-E, 0])], yA = ((HA - H0) / (H1 - H0)) * C; // HA kotunda köşeden kesilen pay
  function govde() { const nis = [[-NW, 0], [NW, 0], ...kemerS(NW, NH, NT - NH, 0, cep ? 8 : 18).slice().reverse()].map(([x, h]) => [x, Math.max(0.0, h)]);
    N.forEach((M, i) => { const l = M.l, c0 = i === 0 ? nis.map(([x, h]) => [x + E, h]) : 0; pano("rvkAlt", M, [[0, -0.5], [l, -0.5], [l, H0], [l - yA, HA], [yA, HA], [0, H0]], 0, R.alt, (x, h) => ua(x + i * 1.7, h), c0 ? [c0] : undefined); pano("rvkUst", M, [[yA, HA], [l - yA, HA], [l - C, H1], [l - C, HS], [C, HS], [C, H1]], 0, R.ust, (x, h) => uu(x + i * 0.9, h + 0.25)); });
    // Kesik köşeler: üçgen geçiş ve sekizgenin dar yüzleri
    const K = [[E, 0, -1, -1], [E, -DR, -1, 1], [-E, -DR, 1, 1], [-E, 0, 1, -1]]; for (const [x, y, sx, sy] of K) { const a = [x + sx * C, y], b = [x, y + sy * C], on = sx * sy > 0, [p, q] = on ? [a, b] : [b, a], M = hat(p, q), l = M.l, Y = S.b("rvkUst"); Y.dort(I(x, y, H0), I(...q, H1), I((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, H1), I(...p, H1), [l / 2 / UST[0], 0, l / UST[0], 0.9, l / 2 / UST[0], 0.9, 0, 0.9], kar(R.ust, 0.95)); pano("rvkUst", M, D4(0, l, H1, HS), 0, R.ust, uu); }
    // Niş: badanalı dip, yanaklar ve tuğla kemer
    { const kap = D4(-0.44, 0.49, 0.43, 2.18), al = [[-0.62, 2.2], [0.64, 2.2], ...kemerS(0.63, 2.36, 0.47, 0.01, 8).reverse()]; pano("rvkBadana", F, nis, -ND, R.ak, bv, [kap, al]); yanlar("rvkBadana", F, [...nis, nis[0]].reverse(), -ND, 0, kar(R.ak, 0.95)); pano("rvkBadana", F, al, -ND - 0.09, kar(R.ak, 0.96), bv); yanlar("rvkBadana", F, [...al, al[0]].reverse(), -ND - 0.09, -ND, R.ak); yanlar("rvkBadana", F, [...kap, kap[0]].reverse(), -ND - 0.1, -ND, kar(R.ak, 0.8));
      const Y = S.b(d1), n = cep ? 34 : 64, kem = kemerS(NW, NH, NT - NH, 0, 60), kd = kemerS(NW + 0.4, NH - 0.05, NT - NH + 0.42, 0, 60), at = (L, t) => { const q = t * (L.length - 1), i = Math.min(L.length - 2, Math.floor(q)), f = q - i; return [L[i][0] + (L[i + 1][0] - L[i][0]) * f, L[i][1] + (L[i + 1][1] - L[i][1]) * f]; }, uz = (L) => { const s = [0]; for (let i = 1; i < L.length; i++) s.push(s[i - 1] + Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1])); return (t) => { const e = t * s[s.length - 1]; let i = 0; while (i < s.length - 2 && s[i + 1] < e) i++; const f = (e - s[i]) / (s[i + 1] - s[i]); return [L[i][0] + (L[i + 1][0] - L[i][0]) * f, L[i][1] + (L[i + 1][1] - L[i][1]) * f]; }; }; void at; const ic = uz(kem), ds = uz(kd); for (let i = 0; i < n; i++) { const p0 = i / n, p1 = (i + 0.78) / n, p2 = (i + 1) / n, c = kar(R.tugla[(r() * 4) | 0], 0.8 + r() * 0.35), z = 0.012; Y.dort(F(...ic(p0), z), F(...ds(p0), z), F(...ds(p1), z), F(...ic(p1), z), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1].map((v) => v), c); Y.dort(F(...ic(p1), 0.006), F(...ds(p1), 0.006), F(...ds(p2), 0.006), F(...ic(p2), 0.006), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], kar(R.harc, 1.1)); Y.dort(F(...ic(p0), z), F(...ic(p1), z), F(...ic(p1), -0.1), F(...ic(p0), -0.1), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], kar(c, 0.8)); }
      // Kırık kitabe taşı (yazısı okunmaz)
      pano(d1, F, [[-0.6, 3.42], [0.58, 3.46], [0.63, 3.62], [0.2, 3.66], [-0.55, 3.6]], -ND + 0.02, R.tas1); yanlar(d1, F, [[-0.6, 3.42], [0.58, 3.46], [0.63, 3.62], [0.2, 3.66], [-0.55, 3.6], [-0.6, 3.42]], -ND, -ND + 0.02, kar(R.tas1, 0.8));
      // Yeşil kapı: açık küçük kapak, kuşaklar, tokmak
      const z = -ND - 0.06, k = R.kapi; pano("rvkKapi", F, kap, z, k, (x, h) => [(x + 0.44) / 0.93, h / 1.8], [D4(-0.36, -0.04, 1.7, 2.08)]); pano(d1, F, D4(-0.36, -0.04, 1.7, 2.08), z - 0.03, [0.03, 0.03, 0.035]); for (const [x, h, w, e] of [[0.025, 0.43, 0.93, 0.05], [0.025, 1.08, 0.93, 0.035], [0.025, 1.64, 0.93, 0.045], [0.025, 2.13, 0.93, 0.05], [-0.42, 0.43, 0.045, 1.75], [0.47, 0.43, 0.045, 1.75], [-0.02, 1.68, 0.035, 0.46]]) kutu(d1, F, x, h, w, e, z, z + 0.02, kar(k, 1.05)); kure(d1, F, -0.3, 1.52, z + 0.03, 0.028, R.demir, 8); tel(d1, F, [[-0.42, 1.58], [-0.42, 1.68]], 0.018, z + 0.03, [0.4, 0.3, 0.08], 6); } 
    // Eşik ve beton sekiler
    kt("rvkBadana", -2.45, 2.12, -ND, 0.42, -0.3, 0.09, kar(R.tas1, 0.8), 2); kt("rvkBadana", -0.62, 0.55, -ND, 0.2, 0.05, 0.27, kar(R.tas1, 0.9), 2); kt("rvkBadana", -0.5, 0.52, -ND - 0.1, -ND + 0.1, 0.2, 0.43, kar(R.tas1, 0.95), 2); }
  const sek = (k) => [[-A - k * 0.414, k], [A + k * 0.414, k], [E + k, -C + k * 0.414], [E + k, -DR + C - k * 0.414], [A + k * 0.414, -DR - k], [-A - k * 0.414, -DR - k], [-E - k, -DR + C - k * 0.414], [-E - k, -C + k * 0.414]];
  function ortu() { const Y = S.b(d1), halka = (k0, h0, k1, h1, c, ad = d1) => { const p = sek(k0), q = sek(k1), Z = S.b(ad); for (let i = 0; i < 8; i++) { const j = (i + 1) % 8; Z.dort(I(...p[i], h0), I(...p[j], h0), I(...q[j], h1), I(...q[i], h1), [0, 0, 1, 0, 1, 0.1, 0, 0.1], c); } }; void Y;
    // Kirpi saçak: iki sıra tuğla, arada testere dişi
    halka(0.05, HS, 0.05, HS + 0.05, R.tugla[1]); halka(0, HS, 0.05, HS, R.sacak); halka(0.05, HS + 0.05, 0.05, HS + 0.16, R.sacak); const p = sek(0.05); for (let i = 0; i < 8; i++) { const M = hat(p[i], p[(i + 1) % 8]), n = Math.round(M.l / 0.2); for (let q = 0; q < n; q++) { const x = ((q + 0.5) * M.l) / n, V = (u, z, h) => M(u, h, z), c = kar(R.tugla[(r() * 4) | 0], 0.75), Z = S.b(d1), h0 = HS + 0.06, h1 = HS + 0.15; Z.dort(V(x - 0.085, 0, h0), V(x, 0.11, h0), V(x, 0.11, h1), V(x - 0.085, 0, h1), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], c); Z.dort(V(x, 0.11, h0), V(x + 0.085, 0, h0), V(x + 0.085, 0, h1), V(x, 0.11, h1), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], kar(c, 0.8)); Z.dort(V(x - 0.085, 0, h0), V(x - 0.085, 0, h0), V(x + 0.085, 0, h0), V(x, 0.11, h0), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], kar(c, 0.6)); } }
    halka(0.05, HS + 0.16, 0.18, HS + 0.16, R.sacak); halka(0.18, HS + 0.16, 0.18, HS + 0.21, R.tugla[2]); halka(0.18, HS + 0.21, 0.27, HS + 0.21, R.sacak); halka(0.27, HS + 0.21, 0.27, HS + 0.27, kar(R.kulah, 0.9));
    // Sekizgen külah: eteği yatık, tepesi dik
    const PR = [[1, HS + 0.27], [0.76, HS + 0.72], [0.5, 7.6], [0.27, 8.55], [0.11, 9.45], [0.04, 9.98]], q = sek(0.27), Z = S.b("rvkKulah"), m = -DR / 2, V = (i, j) => { const [t, h] = PR[j], [u, d] = q[i % 8]; return I(u * t, m + (d - m) * t, h); }; let y0 = 0; for (let j = 0; j + 1 < PR.length; j++) { const l = Math.hypot((PR[j][0] - PR[j + 1][0]) * 4.6, PR[j + 1][1] - PR[j][1]); for (let i = 0; i < 8; i++) { const w = Math.hypot(q[(i + 1) % 8][0] - q[i][0], q[(i + 1) % 8][1] - q[i][1]); Z.dort(V(i, j), V(i + 1, j), V(i + 1, j + 1), V(i, j + 1), [(-w * PR[j][0]) / 6, y0 / 3, (w * PR[j][0]) / 6, y0 / 3, (w * PR[j + 1][0]) / 6, (y0 + l) / 3, (-w * PR[j + 1][0]) / 6, (y0 + l) / 3], kar(R.kulah, i % 2 ? 1.5 : 1.65)); } y0 += l; }
    S.torna(d1, PP(0, m), [[0.24, g + 9.9], [0.2, g + 9.99], [0.1, g + 10.06], [0.075, g + 10.14], [0.11, g + 10.22], [0.1, g + 10.32], [0.05, g + 10.4], [0.035, g + 10.52], [0.001, g + 10.56]], 12, R.tas1); }
  // Kapı önündeki çıplak toprak; kenarı çimene düzensiz karışır
  function zemin() { const n = 40, P = Array.from({ length: n }, (_, i) => { const f = (i / n) * PI * 2, k = 1 + 0.08 * Math.sin(f * 5) + 0.06 * Math.sin(f * 9 + 1); return [Math.cos(f) * 6.4 * k, 3.4 + Math.sin(f) * 3.7 * k]; }), Y = S.b("rvkToprak"); for (let i = 0; i < n; i++) { const p = P[i], q = P[(i + 1) % n], w = (u, d) => I(u, d, 0.02); Y.dort(w(0, 3.4), w(...q), w((p[0] + q[0]) / 2, (p[1] + q[1]) / 2), w(...p), [0, 0, q[0] / 2, q[1] / 2, (p[0] + q[0]) / 4, (p[1] + q[1]) / 4, p[0] / 2, p[1] / 2], R.toprak); } }
  o.yap = () => { govde(); ortu(); zemin(); agacEkle(S, [["servi", ...PP(-6.4, -3.4), 1.25], ["ihlamur", ...PP(-8.2, 0.6), 0.75], ["ihlamur", ...PP(8.4, -6.5), 0.9]]); };
  // Çevre (30. tur): yalnız fotoğraflarda görülen parçalar
  return cevre30(S, o, (A) => {
    // Kuru toprak ve dökük yaprak, iki yanda moloz taş duvar, sağda palmiye, solda gür ağaç
    A.dokuk([-3, 6.6], 5, 420); A.palmiye([-9.0, 0.9], 4.3); A.fidan([3.3, 6.4], { H: 5.2, R: 2.0, n: 3400, b: 0.11, K: ["#7d8a33", "#6b7a2e", "#94973c", "#59692b"].map(A.renk) });
    A.duvar([[-6.4, -0.6], [-11.5, -3.6]], { h: 0.85, w: 0.45, c: "#a3957c", ust: "#aa9d84" }); A.duvar([[3.4, 4.4], [8.6, 7.6]], { h: 0.85, w: 0.45, c: "#a3957c", ust: "#aa9d84" });
  });
}
