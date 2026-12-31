// HARDAL TÜLCE BABA TÜRBESİ: kırda, üstü açık, bazalt moloz duvarlı küçük çevrik; kapı yanlarında yükselen iki ayak, arada ince demir kapı.
// Dayanak: Commons'taki tek fotoğraf (Buzancar), kışın ve uzaktan çekilmiş. Kamera iki duvar ve kapıdan çözüldü (sapma en çok 6 piksel); en kaynaktaki yaklaşık boydan alındı.
// Yön bilinmiyor: fotoğraftaki eğim haritadaki yamaca uydurularak seçildi. Haritadaki nokta yaklaşıktır.
// Tahminler: arkadaki iki duvar. İçeride kar altında yığın görünüyor, kabir ayırt edilmiyor; bu yüzden kabir çizilmedi, yalnız dağınık taşlar kondu. Kar çizilmedi.
// Yerel eksen: ön duvarın sol dış köşesi; u bakanın sağı, d bakana doğru.
import { ayikla } from "./fatma-hanim-ortak.js";
import { yum } from "./bursa-ortak.js";
import { kar, PI } from "./cimcime-ortak.js";
import { bosalt, eksen, sahneO, takimla, cimen } from "./sahabe-ortak.js";
import { arac } from "./bulut-b-ortak.js";
import { cub } from "./bulut-b9-ortak.js";
import { serme } from "./bulut-b10-ortak.js";
import { cift, tasP } from "./bulut-b11-ortak.js";
import { htbMalzeme, R, MO } from "./hardal-tulce-baba-turbesi-doku.js";

const AZ = 110, L = 5.0, K = 0.42, GA = 3.53, GB = 4.57, EG = 0.06;
export function hardalTulce(S) {
  const a0 = (AZ * PI) / 180, t = [-Math.cos(a0), Math.sin(a0)], n = [Math.sin(a0), Math.cos(a0)], X = eksen(S, [(-t[0] + n[0]) * (L / 2), (-t[1] + n[1]) * (L / 2)], AZ, [7, 7], 0.1), { P: PP, ab, W: I, g, hat } = X, cep = !!S.cep, yk = (a) => EG * Math.max(-3, Math.min(9, a)) - 0.1;
  const o = sahneO(S, X, {
    yari: 17, tepe: 2.0, vakit: "ogle", icMalzeme: () => htbMalzeme(S.cep), icKat: g, merkez: PP(L / 2, -L / 2), hedefKay: [0, 0], bakisAyar: { u: 0.42, e: 0.09, d: 11, dik: { s: 0.4, e: 0.15, d: 12 } }, alttan: 1, yayDar: [-4, 3], yama: { m: PP(2.5, 0), y: 24 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, -3 - a, a - 13), Math.max(0, -7 - b, b - 16)), z = g + yk(a) - 0.05; return z + (h - z) * yum(0, 14, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (a > -0.1 && a < L + 0.1 && b > -L - 0.1 && b < 0.1) return false; return Math.hypot(a - 2.5, b + 2) < 12 ? true : undefined; }, dolu: [X.Q(0, L, -K, 0), X.Q(0, K, -L, 0), X.Q(L - K, L, -L, 0), X.Q(0, L, -L, K - L)], sil: (q) => { const [a, b] = ab(...q.m); return a > -4 && a < 9 && b > -8 && b < 7; }, alan: [], agac: [], yuru: [...PP(1, 4), ...PP(5, 4)]
  });
  o.ziyaret = () => [
    { yol: [I(8.6, 7.2, 1.9), I(7.2, 5.6, 1.8)], bak: I(2.8, -1.4, 0.75), ad: "Hardal Tülce Baba Türbesi", yazi: "Açık arazide, bazalt moloz taşla örülmüş, üstü açık küçük bir çevriktir. Eldeki tek fotoğraf kışın ve uzaktan çekildiği için arkadaki duvarlar sade çizildi; yeri ve yönü yaklaşıktır. Hardal Tülce Baba’nın hayatı hakkında güvenilir bilgi bulunamadı." },
    { yol: [I(4.5, 3.6, 1.7), I(4.2, 2.3, 1.65)], bak: I(3.9, -1.5, 0.7), ad: "Kapı aralığı", yazi: "İki kalın ayağın arasında ince çubuklu demir bir kapı durur. Fotoğrafta içerisi kar altındadır ve kabir seçilmez; bu yüzden kabir çizilmedi, yalnız dağınık taşlar gösterildi. Fâtiha burada okunur." }
  ];
  o.insan = () => []; takimla(S, "htb", o, R.tas, R.derz, 32003); const T = arac(S, o, "htb"), { r, tel } = T, iki = cift(S), dz = (s) => 0.045 * Math.sin(s * 7.3 + 1) + 0.03 * Math.sin(s * 17.1) + 0.02 * Math.sin(s * 31);
  // Duvar: p'den q'ya dış yüz; üst sınır ust(s), yer kotu eğimli; iç yüz K kadar geride
  const duvar = (p, q, ust, ad, c, uv0, kal = K) => { const M = hat(p, q), l = M.l, N = Math.max(2, Math.round(l / 0.12)), al = (s) => yk(p[0] + ((q[0] - p[0]) * s) / l) - 0.35, h = Array.from({ length: N + 1 }, (_, i) => ust((i / N) * l) + dz(uv0 * 3 + (i / N) * l)), f = (ad2, z, ters) => { for (let i = 0; i < N; i++) { const s0 = (i / N) * l, s1 = ((i + 1) / N) * l, P = [M(s0, al(s0), z), M(s1, al(s1), z), M(s1, h[i + 1], z), M(s0, h[i], z)], u = [(s0 + uv0) / MO[0], al(s0) / MO[1], (s1 + uv0) / MO[0], al(s1) / MO[1], (s1 + uv0) / MO[0], h[i + 1] / MO[1], (s0 + uv0) / MO[0], h[i] / MO[1]]; if (ters) S.b(ad2).dort(P[1], P[0], P[3], P[2], [u[2], u[3], u[0], u[1], u[6], u[7], u[4], u[5]], c); else S.b(ad2).dort(...P, u, c); } }; f(ad, 0, false); f(ad, -kal, true); for (let i = 0; i < N; i++) iki("htbOrgu", [M((i / N) * l, h[i], 0), M(((i + 1) / N) * l, h[i + 1], 0), M(((i + 1) / N) * l, h[i + 1] - 0.02, -kal), M((i / N) * l, h[i] - 0.02, -kal)], [i * 0.03, 0.1, (i + 1) * 0.03, 0.1, (i + 1) * 0.03, 0.32, i * 0.03, 0.32], kar(c, 1.05)); for (const s of [0, l]) iki(ad, [M(s, al(s), 0), M(s, al(s), -kal), M(s, h[s ? N : 0], -kal), M(s, h[s ? N : 0], 0)], [0, 0, 0.12, 0, 0.12, 0.9, 0, 0.9], kar(c, 0.9));
    // Üstte tek tek oturan taşlar
    const m = Math.round(l / (cep ? 0.5 : 0.24)); for (let i = 0; i < m; i++) { const s = ((i + 0.2 + r() * 0.6) * l) / m, e = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], w = kal * (0.2 + r() * 0.6), nx = [-e[1], e[0]], k = nx[0] * (L / 2 - p[0]) + nx[1] * (-L / 2 - p[1]) > 0 ? 1 : -1; tasP(S, "htbSiva", I, [p[0] + e[0] * s + nx[0] * k * w, p[1] + e[1] * s + nx[1] * k * w, ust(s) + dz(uv0 * 3 + s) + 0.02], [0.09 + r() * 0.1, 0.07 + r() * 0.07, 0.04 + r() * 0.055], r() * 3, r, kar(R.bazalt[(r() * 5) | 0], 0.8 + r() * 0.5)); } };
  function yapi() { duvar([0, 0], [2.95, 0], (s) => 1.45 + 0.33 * yum(1.9, 2.95, s) + 0.04 * Math.sin(s * 2), "htbOrgu", R.duvar, 0); duvar([2.95, 0], [GA, 0], () => 1.79, "htbSiva", R.ayak, 1.3, 0.5); duvar([GB, 0], [L, 0], () => 1.8, "htbSiva", R.ayak, 2.6, 0.5); duvar([L, -0.02], [L, -L], (s) => 1.8 - 0.24 * yum(0.4, 1.5, s) + 0.05 * Math.sin(s * 3), "htbOrgu", R.kuru, 0.7); duvar([L, -L], [0, -L], (s) => 1.52 + 0.05 * Math.sin(s * 2.4), "htbOrgu", R.duvar, 2.1); duvar([0, -L], [0, 0], (s) => 1.47 + 0.04 * Math.sin(s * 2.9), "htbOrgu", R.duvar, 3.2);
    // İnce demir kapı
    const F = hat([0, 0], [L, 0]), b0 = yk(4) + 0.06; for (let i = 0; i <= 7; i++) { const x = GA + 0.03 + ((GB - GA - 0.06) * i) / 7; tel("htbYag", F, [[x, b0], [x, 1.74 + (i % 7 ? 0 : 0.05)]], i % 7 ? 0.008 : 0.016, -0.12, R.demir, 5); } for (const h of [b0 + 0.08, 0.8, 1.7]) tel("htbYag", F, [[GA + 0.02, h], [GB - 0.02, h]], 0.011, -0.12, R.demir, 5); }
  function cevre() { const kot = (a) => yk(a); serme(S.b("htbYer"), (a, b, h) => I(a, b, h + kot(a)), 4.5, 3, 13, 14, 0, [0.5, 0.52, 0.34], { n: 64, k: 3, dal: 0.05 });
    // İçerideki dağınık taşlar ve dışarıya dökülen moloz
    for (let i = 0; i < 26; i++) { const u = 2.0 + r() * 2.3, d = -1.6 - r() * 2.4, q = 0.08 + r() * 0.16; tasP(S, "htbSiva", I, [u, d, kot(u) + q * 0.4], [q, q * 0.8, q * 0.55], r() * 3, r, kar(R.bazalt[(r() * 5) | 0], 1.1 + r() * 0.5)); } for (let i = 0; i < 34; i++) { const t2 = r(), u = -0.25 - t2 * 2.6 + r() * 0.4, d = 0.15 + t2 * 1.5 + (r() - 0.5) * 0.6, q = 0.06 + r() * 0.13; tasP(S, "htbSiva", I, [u, d, kot(u) + q * 0.3], [q, q * 0.8, q * 0.5], r() * 3, r, kar(R.bazalt[(r() * 5) | 0], 1 + r() * 0.5)); }
    cimen(S, "htbYaprak", (a, b, h) => I(a, b, h + kot(a)), 26000, (z) => { const f = z() * 6.283, q = Math.sqrt(z()), a = 4.5 + Math.cos(f) * q * 12.5, b = 3 + Math.sin(f) * q * 13.4; return (a > 0 && a < L && b > -K && b < 0) || (b > -L && b < 0 && ((a > 0 && a < K) || (a > L - K && a < L))) || (a > 0 && a < L && b < K - L && b > -L) ? null : [a, b, -0.02]; }, r, R.ot, [0.05, 0.2]);
    // Sağ arkada yapraksız çalı
    for (const [u, d, m, H] of [[8.6, -4.6, 26, 1.5], [10.2, -6.2, 20, 1.1]]) for (let i = 0; i < m; i++) { const f = r() * 6.283, e = 0.3 + r() * 1.3, z = kot(u), q = [u + Math.cos(f) * e * 0.4, d + Math.sin(f) * e * 0.4, z + H * (0.3 + r() * 0.3)], p = [u + Math.cos(f) * e, d + Math.sin(f) * e, z + H * (0.5 + r() * 0.5)]; cub(S, "htbYaprak", I, [u, d, z - 0.1], q, 0.018, R.dal, 5); cub(S, "htbYaprak", I, q, p, 0.01, R.dal, 4); for (let j = 0; j < 4; j++) cub(S, "htbYaprak", I, q.map((v, k) => v + (p[k] - v) * (j / 4)), [p[0] + (r() - 0.5) * 0.6, p[1] + (r() - 0.5) * 0.6, p[2] + (r() - 0.3) * 0.4], 0.005, R.dal, 3); } }
  // Fotoğrafta çevre çıplak: yakındaki ağaçlar kaldırılır
  bosalt(S, o, [[-60, 60, -75, 40]]); ayikla(S, o, (x, y) => Math.hypot(x, y) > 400); o.yap = () => { yapi(); cevre(); };
  return o;
}
