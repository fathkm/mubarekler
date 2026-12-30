// AFLAK BABA KÜMBETİ (Mucur): kare tabandan köşe piramitleriyle sekizgene geçen, sekizgen taş külâhlı kümbet.
// Dayanak: Commons'taki tek fotoğraf (Tevfik Teker). Kamera iki yüzden ve külâhtan çözüldü (sapma en çok 7 piksel). Kenar 6,4 m kabul edildi; avlu kapısının boyu bu ölçeği destekliyor.
// Yön: sağ geride görünen minare ile soldaki kiremitli evin haritadaki yönlerine göre güneşli yüz güney güneydoğuya kondu, yaklaşıktır.
// Tahminler: arkadaki iki yüz (kapı görünen yüzlerde yok, kaynakta da yeri yazmıyor), avlunun ön ve sol sınırı. İçi görülmediği için çizilmedi.
// Yerel eksen: öndeki köşe; u sağdaki yüz boyunca, d bu yüzden dışarı, h zemin taşından.
import { yum } from "./bursa-ortak.js";
import { kar, PI } from "./cimcime-ortak.js";
import { eksen, sahneO, takimla, cimen } from "./sahabe-ortak.js";
import { agacEkle, arac } from "./bulut-b-ortak.js";
import { D4 } from "./vezir-ortak.js";
import { kutuK } from "./bulut-b9-ortak.js";
import { yatay, serme } from "./bulut-b10-ortak.js";
import { cift } from "./bulut-b11-ortak.js";
import { aflMalzeme, R, MG, MK } from "./aflak-baba-kumbeti-doku.js";

const AZ = 151, K = 6.4, t = (K * (1 - Math.tan(PI / 8))) / 2, H1 = 0.92, H2 = 2.13, H3 = 3.5, H4 = 8.8, SC = 0.12;
export function aflakBaba(S) {
  const a0 = (AZ * PI) / 180, w0 = [-Math.cos(a0), Math.sin(a0)], n0 = [Math.sin(a0), Math.cos(a0)], X = eksen(S, [-(w0[0] - n0[0]) * (K / 2), -(w0[1] - n0[1]) * (K / 2)], AZ, [9, 9], 0.35), { P: PP, ab, W: I, g, hat } = X, cep = !!S.cep, m = [K / 2, -K / 2];
  S.v = { ...S.v, bina: S.v.bina.filter((b) => { let x = 0, y = 0; for (let i = 0; i < b.p.length; i += 2) { x += b.p[i]; y += b.p[i + 1]; } return Math.hypot(x, y) / (b.p.length / 2) > 3; }) };
  const yuk = (a, b) => 0.75 * yum(2.2, 8, Math.max(b - 0.4 * Math.max(0, a - 5), -a * 0.55 + b * 0.75)), ic = (a, b) => a > 0 && a < K && b < 0 && b > -K;
  const o = sahneO(S, X, {
    yari: 11, tepe: 9.1, vakit: "ogle", icMalzeme: () => aflMalzeme(S.cep), icKat: g, merkez: PP(...m), hedefKay: [0, 0], bakisAyar: { u: -0.62, e: 0.13, d: 15.5, dik: { s: -0.6, e: 0.14, d: 19 } }, yayDar: [-4, 6], yama: { m: PP(1, -2), y: 32 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, -11 - a, a - 13), Math.max(0, -12 - b, b - 11)); return g - 0.1 + yuk(a, b) + (h - g + 0.1 - yuk(a, b)) * yum(0, 12, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (ic(a, b)) return false; return a > -9 && a < 11 && b > -9 && b < 9 ? true : undefined; }, dolu: [X.Q(0, K, -K, 0)], sil: (q) => { const [a, b] = ab(...q.m); return a > -6 && a < 12 && b > -12 && b < 6; }, alan: [], agac: [], yuru: [...PP(-6, 6), ...PP(-1.2, 1)]
  });
  o.ziyaret = () => [
    { yol: [I(-9.6, 11.4, 2.9), I(-8.0, 9.6, 2.7)], bak: I(3.2, -3.2, 3.6), ad: "Aflak Baba Kümbeti", yazi: "Kırşehir’in Mucur ilçesindeki kümbet sarı kesme taştandır. Kare taban, köşelerdeki üçgen kırımlarla sekizgene geçer; üstünü sekizgen bir taş külâh örter. Elde tek fotoğraf bulunduğu için arkadaki iki yüz sade, yönü yaklaşık çizildi." },
    { yol: [I(-4.4, 1.6, 1.62), I(-3.0, 0.7, 1.6)], bak: I(0.6, -1.6, 1.25), ad: "Köşe kırımları", yazi: "Kare tabanın köşesi yukarı çıktıkça geri çekilir ve üstteki sekizgen gövdeye bağlanır. Sol yüzün dibinde sonradan kapatılmış küçük bir açıklık görülür. Aflak Baba’nın hayatı hakkında güvenilir bilgi bulunamadı. Fâtiha burada okunur." }
  ];
  o.insan = () => []; takimla(S, "afl", o, R.tas, R.derz, 29003); const T = arac(S, o, "afl"), { r, pano, yanlar, kutu } = T, kt = kutuK(S, I), ust = yatay(T, I), iki = cift(S), G = "aflGovde", d1 = "aflDuz", c = R.govde;
  const Q = [[0, 0], [K, 0], [K, -K], [0, -K]], sek = (q) => { const z = (K / 2 + q) * Math.tan(PI / 8), y = K / 2 + q; return [[-z, y], [z, y], [y, z], [y, -z], [z, -y], [-z, -y], [-y, -z], [-y, z]].map(([a, b]) => [m[0] + a, m[1] + b]); };
  function govde() { Q.forEach((p, i) => { const M = hat(p, Q[(i + 1) % 4]), uv = (x, h) => [(x + i * 1.37) / MG[0], h / MG[1]]; pano(G, M, [[0, -0.35], [K, -0.35], [K, H1], [K - t, H2], [K - t, H3], [t, H3], [t, H2], [0, H1]], 0, c, uv);
      // Köşe: eğik üçgen kırım ile üstündeki sekizgen yüz
      const q = Q[(i + 1) % 4], n = Q[(i + 2) % 4], e = (a, b, s) => [a[0] + ((b[0] - a[0]) * s) / K, a[1] + ((b[1] - a[1]) * s) / K], A = e(q, p, t), B = e(q, n, t), N = hat(A, B); pano(G, N, D4(0, N.l, H2 - 0.01, H3), 0, kar(c, 0.97), (x, h) => [(x + 0.6 + i) / MG[0], h / MG[1]]); const V = Math.hypot(H2 - H1, (t * Math.SQRT1_2)), E = (x, v, z = 0) => { const k = v / V, y = t * Math.SQRT1_2 * (1 - k), o = N(x, H1 + (H2 - H1) * k, y); return z ? N(x, H1 + (H2 - H1) * k + z * 0.7, y + z * 0.7) : o; }; pano("aflKirim", E, [[N.l / 2, 0], [N.l, V], [0, V]], 0, R.kirim, (x, h) => [(x + i) / 2.6, h / 2.6]); });
    // Sol yüzün dibindeki kapatılmış açıklık
    { const M = hat([0, -K], [0, 0]), x = K - 2.42, w = D4(x, x + 0.7, -0.02, 0.45), v = D4(x + 0.7, x + 1.28, -0.02, 0.38); pano("aflKulah", M, w, 0.006, kar(R.kulah, 0.75), (a, h) => [a / MK[0], h / MK[1]]); pano("aflKulah", M, v, 0.006, kar(R.kulah, 0.36), (a, h) => [a / MK[0] + 0.3, h / MK[1]]); kutu(d1, M, x + 0.64, -0.02, 1.3, 0.015, 0, 0.012, R.koyu); } }
  function kulah() { const A = sek(0.05), B = sek(SC - 0.04), D = sek(SC), n = A.length; for (let i = 0; i < 8; i++) { const j = (i + 1) % 8, M = hat(D[i], D[j]), N = hat(A[i], A[j]); iki("aflKulah", [I(...A[i], H3 - 0.02), I(...A[j], H3 - 0.02), I(...D[j], H3 + 0.02), I(...D[i], H3 + 0.02)], [0, 0, 0.6, 0, 0.6, 0.03, 0, 0.03], kar(c, 0.8)); pano("aflKulah", M, D4(0, M.l, H3 + 0.02, H3 + 0.13), 0, kar(R.kulah, 1.15), (x, h) => [(x + i * 0.9) / MK[0], h / MK[1]]);
      const T0 = 0.045, L = Math.hypot(K / 2 + SC, H4 - H3 - 0.13), kd = cep ? 6 : 12, P = (p, s) => [p[0] + (m[0] - p[0]) * s, p[1] + (m[1] - p[1]) * s, H3 + 0.13 + (H4 - H3 - 0.13) * s]; for (let q = 0; q < kd; q++) { const s = (q / kd) * (1 - T0), e = ((q + 1) / kd) * (1 - T0), ls = M.l * (1 - s), le = M.l * (1 - e), y = i * 0.93 + 0.4; iki("aflKulah", [I(...P(D[i], s)), I(...P(D[j], s)), I(...P(D[j], e)), I(...P(D[i], e))], [y - ls / 2 / MK[0], (s * L) / MK[1], y + ls / 2 / MK[0], (s * L) / MK[1], y + le / 2 / MK[0], (e * L) / MK[1], y - le / 2 / MK[0], (e * L) / MK[1]], kar(R.kulah, 1 + (q > kd - 3 ? 0.12 : 0))); } }
    const z = g + H4 - 0.045 * (H4 - H3); S.torna("aflKulah", PP(...m), [[0.17, z - 0.02], [0.15, z + 0.07], [0.09, z + 0.13], [0.001, z + 0.15]], 8, kar(R.kulah, 1.2)); }
  /* Avlu: taş döşeme, pembe bordürler, kilit parke, alçak duvar */
  function avlu() { const bor = (L, h, w, c0, ad = "aflDos") => { for (let i = 0; i + 1 < L.length; i++) { const M = hat(L[i], L[i + 1]), n = Math.max(1, Math.round(M.l / 0.95)); for (let j = 0; j < n; j++) { const k = kar(c0, 0.9 + r() * 0.2); kutu(ad, M, ((j + 0.5) * M.l) / n, -0.25, M.l / n - 0.012, 0.25 + h, -w, 0, k); kutu(ad, (x, y, z = 0) => M(M.l - x, y, -w - z), M.l - ((j + 0.5) * M.l) / n, -0.25, M.l / n - 0.012, 0.25 + h, -0.001, 0, k); } } };
    ust("aflDos", [[-1.6, 1.5], [2.5, 1.15], [3.8, 1.55], [9.3, 1.3], [9.3, -0.4], [12.3, -0.7], [12.3, -10.8], [-1.7, -10.8]], -0.02, R.dos, 2.6); ust("aflDos", [[-1.72, 0.2], [-0.02, 0.2], [-0.02, -K - 0.8], [-1.72, -K - 0.8]], -0.008, R.koyuDos, 2.6); ust("aflParke", [[-10.5, -2.0], [-1.85, -0.9], [-1.85, -10.8], [-10.5, -10.8]], -0.03, R.parke, 1.7); bor([[-1.72, -1.0], [-1.72, -8.4]].reverse(), 0.09, 0.14, R.bordur);
    bor([[-10.5, -2.1], [-5.7, -1.45], [-1.5, -0.95]], 0.05, 0.2, R.pembe); bor([[-1.5, -0.95], [-1.65, 1.62]].reverse(), 0.05, 0.2, R.pembe); bor([[-1.65, 1.62], [2.5, 1.28], [3.75, 1.68], [9.45, 1.4]], 0.06, 0.2, R.pembe); bor([[9.45, 1.4], [9.0, -0.4], [12.3, -0.8]], 0.08, 0.2, R.pembe);
    // Alçak kesme taş duvar; sağda demir kapı
    const duv = (p, q, h) => { const M = hat(p, q); for (const N of [M, (x, y, z = 0) => M(M.l - x, y, -0.3 - z)]) pano("aflDuvar", N, D4(0, M.l, -0.4, h), 0, R.duvar, (x, y) => [x / 3.2, y / 1.6]); kutu("aflDos", M, M.l / 2, h, M.l + 0.1, 0.09, -0.36, 0.06, R.pembe2); }; duv([-10.5, -11.2], [12.5, -11.2], 1.35); duv([12.5, -11.2], [12.5, -3.1], 1.4); duv([12.5, -0.9], [12.5, 7.5], 1.4); { const M = hat([12.5, -3.1], [12.5, -0.9]); for (const x of [0.05, M.l - 0.05]) kutu(d1, M, x, 0, 0.1, 1.85, -0.2, -0.1, R.demir); pano(d1, M, D4(0.1, M.l * 0.5, 0.05, 1.75), -0.15, R.demir); pano(d1, (x, y, z = 0) => M(M.l - x, y, -0.15 - z), D4(M.l * 0.5, M.l - 0.1, 0.05, 1.75), 0, R.demir); }
    // Ön otluk: kuru ot
    const ov = (a, b) => (b > 1.75 - (a > 2 && a < 9.4 ? 0.1 : 0) && a > -11 && a < 12.4) || (a < -1.8 && b > -0.75 + (a + 1.8) * 0.13 && b > -2) || (a > 9.3 && b > -0.3); { const Y = S.b("aflYer"), n = 34, x0 = -11, x1 = 12.4, y0 = -2.2, y1 = 12, V = (i, j) => { const a = x0 + ((x1 - x0) * i) / n, b = y0 + ((y1 - y0) * j) / n; return [a, b, yuk(a, b) - 0.03]; }; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const q = [V(i, j + 1), V(i + 1, j + 1), V(i + 1, j), V(i, j)]; if (!q.every(([a, b]) => ov(a, b))) continue; Y.dort(...q.map((p) => I(...p)), q.flatMap(([a, b]) => [a / 4, b / 4]), [0.56, 0.58, 0.42]); } }
    cimen(S, "aflYaprak", (a, b, h) => I(a, b, h), 15000, (z) => { const a = -11 + z() * 23.4, b = -2 + z() * 13.5; return ov(a, b) ? [a, b, yuk(a, b) - 0.04] : null; }, r, R.ot, [0.03, 0.12]); }
  o.yap = () => { govde(); kulah(); avlu(); };
  return o;
}
