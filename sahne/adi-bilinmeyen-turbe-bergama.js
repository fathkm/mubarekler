// ADI BİLİNMEYEN TÜRBE (Bergama): taş ve tuğla karışık örgülü kare türbe; kirpi saçak, sekizgen kasnak, alaturka kiremit örtü.
// Dayanak: Commons'taki tek fotoğraf (Sadrettin), pencereli yüz. Kamera duvar, kasnak ve pencereden çözüldü (sapma en çok 10 piksel); ölçek göz yüksekliğindendir, yaklaşıktır.
// Yön: görünen yüzün eni ile sağda çıkma yapan arka bölümün toplamı haritadaki yapının enine uyuyor; akşam ışığı da bu yüzün güneye baktığını gösteriyor.
// Tahminler: arka bölümün derinliği (haritadaki izden), çatısı ve bütün arka yüzleri, sol yüz, kasnak çatısının tepesi. İçi görülmediği için çizilmedi. Pencereye asılı bezler çizilmedi.
// Yerel eksen: ön yüzün sol alt köşesi; u bakanın sağı, d bakana doğru.
import { renk } from "./yapi.js";
import { yum } from "./bursa-ortak.js";
import { kar, PI } from "./cimcime-ortak.js";
import { eksen, sahneO, takimla, cimen } from "./sahabe-ortak.js";
import { agacEkle, arac } from "./bulut-b-ortak.js";
import { D4 } from "./vezir-ortak.js";
import { kutuK, cub } from "./bulut-b9-ortak.js";
import { yatay } from "./bulut-b10-ortak.js";
import { cift, kiremitli, kirpi } from "./bulut-b11-ortak.js";
import { bgaMalzeme, R, MO } from "./adi-bilinmeyen-turbe-bergama-doku.js";
import { budanmis } from "./bulut-a-cevre.js";

const AZ = 178.6, L = 6.65, C = 0.36, D = 6.2, H1 = 3.07, HS = 3.47, A = 2.7, HK = 4.3, HT = 5.6, B = [-0.6, 8.06, -13.1, -D], PN = [2.95, 3.67, 0.3, 1.38], DEL = [2.32, 2.85, 1.95, 2.15];
export function bergamaTurbe(S) {
  const X = eksen(S, [-3.75, -6.55], AZ, [9, 9], 0.12), { P: PP, ab, W: I, g, hat } = X, cep = !!S.cep, ic = (a, b) => (a > 0 && a < L && b > -D && b < 0) || (a > B[0] && a < B[1] && b > B[2] && b < B[3]);
  const o = sahneO(S, X, {
    yari: 8, tepe: 5.6, vakit: "ogle", icMalzeme: () => bgaMalzeme(S.cep), icKat: g, merkez: PP(L / 2, -D / 2), hedefKay: [0, 0], bakisAyar: { u: 0.5, e: 0.0, d: 11.4, dik: { s: 0.4, e: 0.08, d: 17 } }, alttan: 1, yayDar: [-5, 2], yama: { m: PP(3, 1), y: 26 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, -3 - a, a - 10.4), Math.max(0, -13.6 - b, b - 6)); return g - 0.07 + (h - g + 0.07) * yum(0, 9, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (ic(a, b)) return false; return a > -4 && a < 11 && b > -5 && b < 9 ? true : undefined; }, dolu: [X.Q(0, L, -D, 0), X.Q(...B)], sil: (q) => { const [a, b] = ab(...q.m); return a > -2 && a < 9 && b > -14 && b < 1; }, alan: [], agac: [], yuru: [...PP(6, 7), ...PP(3.3, 2)]
  });
  o.ziyaret = () => [
    { yol: [I(8.6, 8.4, 1.75), I(7.6, 6.6, 1.67)], bak: I(3.4, -1.5, 2.3), ad: "Adı bilinmeyen türbe", yazi: "Bergama’daki bu türbenin kime ait olduğu bilinmiyor. Duvarları taş ve tuğla karışık örülmüştür; üstünde sekizgen kasnak ve kiremit örtü vardır. Elde tek fotoğraf bulunduğu için arka bölüm, sol yüz ve çatının üstü yaklaşık çizildi." },
    { yol: [I(4.6, 3.4, 1.62), I(3.9, 2.4, 1.58)], bak: I(3.3, 0, 1.05), ad: "Pencere", yazi: "Demir parmaklıklı küçük pencerenin bir yanında boz taş, öbür yanında ak mermer söve vardır; önünde kısa, yazısız bir taş durur. İçi fotoğrafta görünmediği için çizilmedi. Fâtiha burada okunur." }
  ];
  o.insan = () => []; takimla(S, "bga", o, R.tas, R.derz, 28003); const T = arac(S, o, "bga"), { r, pano, yanlar, kutu, tel } = T, kt = kutuK(S, I), ust = yatay(T, I), iki = cift(S), Or = "bgaOrgu", d1 = "bgaDuz", c = R.duvar, uv = (k) => (x, h) => [(x + k) / MO[0], h / MO[1]];
  function turbe() { const F = hat([0, 0], [L, 0]), w = D4(...PN), dl = D4(...DEL), pah = hat([L - C, 0], [L, -C]), sag = hat([L, -C], [L, -D]), sol = hat([0, -D], [0, 0]), alt = 0.62;
    // Ön yüz: alt köşe taşı pahsız, üstü pahlı
    pano(Or, F, [[0, -0.3], [L, -0.3], [L, alt], [L - C, alt + 0.02], [L - C, H1 + 0.1], [0, H1 + 0.1]], 0, c, uv(0), [w, dl]); pano(Or, pah, D4(0, pah.l, alt, H1 + 0.1), 0, kar(c, 0.95), uv(3.3)); pano(Or, hat([L, 0], [L, -D]), [[0, -0.3], [D, -0.3], [D, H1 + 0.1], [C, H1 + 0.1], [C, alt], [0, alt]], 0, kar(c, 0.97), uv(1.7)); iki(Or, [I(L - C, 0, alt), I(L, 0, alt), I(L, -C, alt), I(L, -C, alt)], [0.1, 0.1, 0.15, 0.1, 0.15, 0.15, 0.1, 0.15], c); pano(Or, sol, D4(0, D, -0.3, H1 + 0.1), 0, c, uv(4.4));
    // Pencere: söveler, lento, parmaklık, karanlık iç
    yanlar(d1, F, [...w, w[0]].reverse(), -0.42, 0, R.boz); pano(d1, F, w, -0.4, R.ic); const sv = (x0, x1, h0, h1, k, z, ad = "bgaKufeki") => { const P = [[x0, h0], [x1 - 0.01, h0 + 0.01], [x1, (h0 + h1) / 2], [x1 - 0.015, h1], [x0 + 0.01, h1 - 0.005]]; pano(ad, F, P, z, k, (x, h) => [x / 1.2, h / 1.2]); yanlar(ad, F, P.concat([P[0]]), 0, z, kar(k, 0.7)); }; sv(2.47, 2.945, 0.28, 1.39, R.boz, 0.03); sv(3.675, 4.14, 0.29, 1.37, R.mermer, 0.045, "bgaMermer"); sv(2.86, 3.76, 1.385, 1.92, kar(R.boz, 1.1), 0.035); for (let i = 1; i < 5; i++) tel("bgaYag", F, [[PN[0] + (i * 0.72) / 5, PN[2]], [PN[0] + (i * 0.72) / 5, PN[3]]], 0.011, -0.1, R.demir, 5); for (let i = 1; i < 7; i++) tel("bgaYag", F, [[PN[0], PN[2] + (i * 1.08) / 7], [PN[1], PN[2] + (i * 1.08) / 7]], 0.011, -0.095, R.demir, 5); kutu("bgaKufeki", F, 3.31, 0.18, 0.86, 0.12, -0.05, 0.05, kar(R.boz, 1.5));
    // Hatıl boşluğu
    yanlar(d1, F, [...dl, dl[0]].reverse(), -0.3, 0, kar(R.tug[0], 0.6)); pano(d1, F, dl, -0.29, R.ic);
    // Önde duran kısa taş
    { const K = [[3.13, 3.34, 0.18, 0.1], [3.15, 3.33, 0.17, 0.11]], b = K[0], t = K[1], q = (k, h) => [I(k[0], k[2] + 0.02, h), I(k[1], k[2] + 0.02, h), I(k[1], k[3] - 0.03, h), I(k[0], k[3] - 0.03, h)], a0 = q(b, -0.05), a1 = q(t, 0.5); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; iki("bgaMermer", [a0[i], a0[j], a1[j], a1[i]], [0, 0, 0.2, 0, 0.2, 0.5, 0, 0.5], R.mermer); } iki("bgaMermer", [a1[0], a1[1], a1[2], a1[3]], null, R.mermer); }
    // Kirpi saçak ve kiremit örtü
    const kv = { tug: R.kir, sv: R.bant, koyu: R.koyu }; kirpi(T, d1, [hat([0, 0], [L - C, 0]), pah, sag, sol], H1, r, kv); const e = 0.22, m = [L / 2, -D / 2]; ust(d1, [[-e, e], [L - C + 0.1, e], [L + e, -C - 0.1], [L + e, -D], [-e, -D]], HS + 0.005, R.bant, 1, true); kiremitli(S, "bgaKir", I, [[-e, e], [L - C + 0.1, e], [L + e, -C + 0.02], [L + e, -D - 0.1], [-e, -D - 0.1]], HS + 0.03, m, HS + 1.0, r, R.kiremit, { smax: 1.25, atla: [3] });
    // Sekizgen kasnak
    const k8 = (q) => Array.from({ length: 8 }, (_, i) => { const f = PI / 2 + PI / 8 - (i * PI) / 4, z = q / Math.cos(PI / 8); return [m[0] + z * Math.cos(f), m[1] + z * Math.sin(f)]; }), P = k8(A), Y = P.map((p, i) => hat(p, P[(i + 1) % 8])); Y.forEach((M, i) => pano(Or, M, D4(0, M.l, HS + 0.1, HK + 0.08), 0, c, (x, h) => [(x + i * 1.3) / MO[0], (h - 1.32) / MO[1]])); kirpi(T, d1, Y, HK, r, { ...kv, b1: 0.11, b2: 0.11, ku: 0.09 }); ust(d1, k8(A + 0.2), HK + 0.38, R.bant, 1, true); kiremitli(S, "bgaKir", I, k8(A + 0.21), HK + 0.41, m, HT, r, R.kiremit, {}); }
  /* Arka bölüm: yalnız sağdaki çıkması görünüyor; gerisi haritadaki ize göre sade */
  function arka() { const Q = [[B[0], B[3]], [B[1], B[3]], [B[1], B[2]], [B[0], B[2]]], N = Q.map((p, i) => hat(p, Q[(i + 1) % 4])); N.forEach((M, i) => pano(Or, M, D4(0, M.l, -0.3, H1 + 0.1), 0, kar(c, 0.96), uv(i * 1.9 + 0.8))); kirpi(T, d1, N, H1 - 0.02, r, { tug: R.kir, sv: R.bant, koyu: R.koyu }); const e = 0.22, E = [[B[0] - e, B[3] + e], [B[1] + e, B[3] + e], [B[1] + e, B[2] - e], [B[0] - e, B[2] - e]]; ust(d1, E, HS - 0.015, R.bant, 1, true); kiremitli(S, "bgaKir", I, E, HS + 0.01, [(B[0] + B[1]) / 2, (B[2] + B[3]) / 2], HS + 1.15, r, R.kiremit, {}); }
  function cevre() { const dv = (P, h) => ust("bgaDos", P, h, R.dos, 2.6); dv([[-2.6, 1.25], [8.9, 1.25], [8.9, -D], [L, -D], [L, 0], [0, 0], [0, -0.2], [-2.6, -0.2]], 0.0); const M = hat([-2.6, 1.42], [8.9, 1.42]); for (let i = 0; i < 12; i++) kutu("bgaKufeki", M, (i + 0.5) * (M.l / 12), -0.2, M.l / 12 - 0.015, 0.23, -0.17, 0, kar(R.dos, 0.95 + r() * 0.2)); kt("bgaKufeki", 8.9, 9.05, -D, 1.42, -0.2, 0.03, R.dos, 1.4);
    cimen(S, "bgaYaprak", (a, b, h) => I(a, b, h), 5200, (z) => { const a = -5 + z() * 16, b = 1.45 + z() * z() * 7; return [a, b, -0.07]; }, r, R.cim, [0.03, 0.1]); cimen(S, "bgaYaprak", (a, b, h) => I(a, b, h), 240, (z) => [0.4 + z() * 5.8, 0.03 + z() * 0.14, 0], r, [[0.3, 0.24, 0.12], [0.24, 0.22, 0.1]], [0.03, 0.09]); agacEkle(S, [["servi", ...PP(-2.6, -2.4), 0.85], ["servi", ...PP(-4.6, -5.5), 0.95], ["ihlamur", ...PP(12.4, -14), 1.0]]); }
  o.yap = () => { turbe(); arka(); cevre(); for (const [a, b, H] of [[-3.4, -9.5, 9], [10.5, -2.8, 8], [3.5, -16.5, 9]]) { const p = PP(a, b); budanmis(S, (x, y, h) => [x, y, h], [...p, S.h(...p)], { H, q: 0.03 * H, k: 4, ince: 0.58, r: S.r.bind(S), c: renk("#5c5048") }); } };
  return o;
}
