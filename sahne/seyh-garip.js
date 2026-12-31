// ŞEYH GARİP TÜRBESİ (Bitlis): tonozlu taş oda, arka duvarında iki alçak kemerli göz, içinde eski mezar taşları.
// Dayanak: Commons'taki iki iç fotoğraf. İki kamera ortak çözüldü; iki fotoğrafta da görünen taşların yeri 0–5 cm farkla kesişti. Ölçek taburenin yüksekliğinden (0,47 m sayıldı).
// Var olan: arka duvarın ve yan duvarların görünen taş sıraları ve renkleri, tonozun eğrisi, kemerli gözler, mezar taşlarının yeri ve boyu, kaya zemin, kilim, iki tabure.
// Tahmin: dış görünüş, giriş, yapının yönü, odanın fotoğrafı çekenin arkasında kalan ucu. Bunların fotoğrafı yok; dış sade tutuldu. Taşlardaki yazılar okunamadığından boş kuşak bırakıldı.
// Yerel eksen: a arka duvara bakana göre sağa, b arka duvardan girişe; h = 0 iki göz arasındaki ayağın dibi.
import { basitIc } from "./bulut-d-ic34.js";
import { cubuk } from "./hudayi.js";
import { kar, PI } from "./cimcime-ortak.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { D4, kapa, duvarSil } from "./vezir-ortak.js";
import { otlar } from "./sekiz-ortak.js";
import { kirSer, ortu } from "./bulut-d-ortak.js";
import { sgMalzeme, R, EN, KEM } from "./seyh-garip-doku.js";

const AL = -2.0, AR = 2.05, L = EN.L, HY = 1.5, RY = 1.22, D0 = -2.85, D1 = 2.85, B0 = -1.7, B1 = L + 0.75, HD = 3.25, uv = [0, 0, 1, 0, 1, 1, 0, 1], yum = (t) => { const q = Math.min(1, Math.max(0, t)); return q * q * (3 - 2 * q); };
const kemer = (c, w, h0, h1, n = 12) => [[c - w, h0], [c + w, h0], ...Array.from({ length: n + 1 }, (_, i) => { const f = (PI * i) / n; return [c + Math.cos(f) * w, h1 + Math.sin(f) * w * 0.8]; })];
export function seyhGarip(S) {
  const X = eksen(S, [1.2, 3.4], 180, [9, 13], 0.56), { ab, W, P, g } = X, cep = !!S.cep, ham = X.yer;
  const Zi = (a, b) => { const ge = 1 + 1.1 * yum((-a - 0.5) / 0.8), q = Math.max(yum((1.05 * ge - b) / ge) * 0.94, yum((-a - 0.75) / 1.2) * 0.62, yum((a - 1.0) / 1.0) * 0.4), t = 0.018 * Math.sin(a * 5.3 + Math.sin(b * 2.1)) + 0.014 * Math.sin(b * 6.1 + a * 1.7); return -0.53 + 0.53 * q + (Math.abs(a - 0.25) < 0.8 && b > 0.4 ? t * 0.3 : t); };
  const Z = (a, b) => { const [x, y] = P(a, b), u = Math.max(D0 - a, a - D1, 0), v = Math.max(B0 - b, b - B1, 0), k = yum(Math.hypot(u, v) / 7); return -0.55 * (1 - k) + (S.ham(x, y) - g - 0.03) * k; };
  X.yer = (x, y, h) => { const [a, b] = ab(x, y), u = Math.max(D0 - a, a - D1, 0), v = Math.max(B0 - b, b - B1, 0), q = Math.hypot(u, v); return q > 9 ? ham(x, y, h) : g + Z(a, b) - 0.24 * yum((9 - q) / 2); };
  const o = sahneO(S, X, {
    merkez: P(0, 3), yari: 6.5, tepe: 4, vakit: "ogle", icKat: g - 0.53, icMalzeme: () => sgMalzeme(S.cep), hedefKay: [0, -2], bakisAyar: { u: -0.12, e: 0.03, d: 9.2, dik: { s: -0.1, e: 0.03, d: 10.5 } }, yayDar: [-2, 3], alttan: 1,
    serbest: (x, y) => { const [a, b] = ab(x, y); if (Math.abs(a) < 0.95 && b > L - 0.3 && b < B1 + 0.3) return true; if (a > D0 && a < D1 && b > B0 && b < B1) return a > -1.4 && a < 1.2 && b > 0.9 && b < L - 0.2; return a > D0 - 4 && a < D1 + 4 && b > B0 - 4 && b < B1 + 7 ? true : undefined; },
    dolu: [], sil: (k) => { const [a, b] = ab(...k.m); return a > D0 - 1 && a < D1 + 1 && b > B0 - 1 && b < B1 + 6; }, alan: [], agac: [["uzak", ...P(9, -3), 0.8], ["uzak", ...P(-9, -5), 0.9]], yuru: [...P(0, B1 + 4), ...P(0, 5)]
  });
  o.ziyaret = () => [
    { yol: [W(-1.2, B1 + 7, 1.15), W(-0.3, B1 + 3, 1.1)], bak: W(0, L - 1, 0.8), ad: "Şeyh Garip Türbesi", yazi: "Şeyh Garip’in hayatı hakkında güvenilir bilgi bulunamadı. Yapının yalnız içi fotoğraflıdır; dış görünüşü ve giriş yeri bilinmediğinden dışarısı sade bırakıldı." },
    { yol: [W(-0.2, L - 0.4, 1.0), W(-0.9, 5.0, 0.95)], bak: W(0.35, 0, 0.55), ad: "Tonozlu oda", yazi: "Kesme taş duvarların üstünü tonoz örter. Arka duvarda iki alçak kemerli göz vardır; içleri moloz taşla örülüdür. Zemin yer yer kayadır, ortasına kilim serilmiştir." },
    { yol: [W(-0.7, 4.3, 0.95), W(-0.35, 3.7, 0.95)], bak: W(1.2, 2.3, 0.45), ad: "Mezar taşları", yazi: "Odada eski mezar taşları durur; bir bölüğü duvara yaslanmıştır. Yazıları fotoğraflardan okunamadığından kuşakları boş bırakıldı. Kabrin yeri fotoğraflarda ayırt edilemiyor; ayrıca bir kabir gösterilmedi. Ruhuna bir Fâtiha okunur." }
  ];
  basitIc(o, S, sgMalzeme, "icSg", W, [-2.2, 2.2, -1.2, L + 0.3, -1, 3.2], { spot: [-0.6, L - 0.5, 1.7], hedef: [0.5, 1.4, -0.2], guc: 15, isik: [["#f1f3f6", [-0.4, 5.2, 1.6], 4.4, 8], ["#eceff4", [0, 2.6, 1.9], 2.6, 6]], kam: [0, 3.6, 0.9] }); o.icMerkez = P(0, 3);
  o.insan = () => []; duvarSil(S, (x, y) => { const [a, b] = ab(x, y); return a > D0 - 3 && a < D1 + 3 && b > B0 - 3 && b < B1 + 7; }); takimla(S, "sg", o, R.silme, R.harc, 2315); const { r, T_: K } = o, { Y, pano, yanlar, kutu } = K, hat = X.hat, ISI = [0.98, 1.0, 1.06], sic = (c) => c.map((v, i) => v * ISI[i]), I = (n) => S.b("icSg" + n);
  const isik = (a, b) => 0.62 + 0.42 * yum(b / 4.5) + 0.06 * yum((a + 2) / 4);

  function oda() {
    const A = hat([AL, 0], [AR, 0]), w = AR - AL, UA = (u, h) => [(u + AL - EN.a0) / 4.1, (h - EN.h0) / (EN.h1 - EN.h0)], bos = KEM.map(({ c, L: q }) => [...q.map(([u, h]) => [c + u - AL, h]), ...[...q].reverse().slice(1).map(([u, h]) => [c - u - AL, h])]), m = (AL + AR) / 2, rx = (AR - AL) / 2;
    const U = [[0, -0.65], [w, -0.65], [w, HY]]; for (let i = 1; i < 20; i++) { const f = (PI * i) / 20; U.push([rx + rx * Math.cos(f), HY + RY * Math.sin(f)]); } U.push([0, HY]); pano("icSgArka", A, U, 0, sic([0.74, 0.73, 0.71]), UA, bos); kirSer(K, "icSgKir", A, [0, w, -0.6, 2.7], bos, 0.2, 0.006, 3);
    KEM.forEach(({ c }, i) => { yanlar("icSgTas", A, bos[i], 0, -0.95, sic(kar(R.koyu, 0.62))); const s = Math.max(...bos[i].map((p) => p[0])), n = Math.min(...bos[i].map((p) => p[0])); pano("icSgMoloz", A, D4(n - 0.1, s + 0.1, -0.2, 1.15), -0.93, sic([0.6, 0.6, 0.62]), (u, h) => [u / 1.2, h / 1.2]); void c; }); { const N = hat([-0.24, 0.05], [0.24, 0.05]); kutu("icSgTas", N, 0.24, -0.12, 0.5, 0.17, -0.12, 0.02, sic(kar(R.gri, 0.75))); }
    // Yan duvar ve tonoz
    const pr = [[0, -0.65], [0, 0], [0, 0.5], [0, 1], [0, HY]], n = 14; for (let i = 1; i <= n; i++) { const f = ((PI / 2) * i) / n; pr.push([rx * (1 - Math.cos(f)), HY + RY * Math.sin(f)]); } const s = [0.05]; for (let i = 1; i < pr.length; i++) s.push(s[i - 1] + Math.hypot(pr[i][0] - pr[i - 1][0], pr[i][1] - pr[i - 1][1])); const T = s.at(-1);
    for (const y of [-1, 1]) for (let i = 0; i + 1 < pr.length; i++) for (let j = 0; j < 8; j++) { const b0 = (L * j) / 8, b1 = (L * (j + 1)) / 8, q = (k, b) => W(y < 0 ? AL + pr[k][0] : AR - pr[k][0], b, pr[k][1]), t = (k, b) => [b / L, (s[k] / T) * Math.min(1, T / EN.S)], c = (b) => { const z = isik(y * 2, b) * (y > 0 ? 0.8 : 1.02); return sic([z, z, z]); }, YY = I(y < 0 ? "Sol" : "Sag"); if (y < 0) YY.dort(q(i, b1), q(i, b0), q(i + 1, b0), q(i + 1, b1), [...t(i, b1), ...t(i, b0), ...t(i + 1, b0), ...t(i + 1, b1)], c((b0 + b1) / 2)); else YY.dort(q(i, b0), q(i, b1), q(i + 1, b1), q(i + 1, b0), [...t(i, b0), ...t(i, b1), ...t(i + 1, b1), ...t(i + 1, b0)], c((b0 + b1) / 2)); } void m;
    // Zemin: kaya ve toprak
    const nn = cep ? [22, 34] : [44, 72]; ag(I("Kaya"), (i, j) => { const a = AR - ((AR - AL) * i) / nn[0], b = -0.95 + ((L + 1.65) * j) / nn[1]; return W(a, b, Zi(a, b)); }, ...nn, (i, j) => { const b = -0.95 + ((L + 1.65) * j) / nn[1], z = 0.66 + 0.42 * yum(b / 4); return sic([z * 0.74, z * 0.74, z * 0.66]); }, (i, j) => [(j / nn[1]) * 4.2, (i / nn[0]) * 2.1]);
    // Kilimler: fotoğraftaki üç parça, kenarları kıvrık
    const kilim = (q, z, c, uz) => { const k = 14; ag(I("Hali"), (i, j) => { const u = i / k, v = j / k, a = (q[1][0] * (1 - v) + q[2][0] * v) * (1 - u) + (q[0][0] * (1 - v) + q[3][0] * v) * u, b = (q[1][1] * (1 - v) + q[2][1] * v) * (1 - u) + (q[0][1] * (1 - v) + q[3][1] * v) * u, e = Math.min(u, 1 - u, v, 1 - v); return W(a, b, Zi(a, b) + z + (e < 0.02 ? -0.02 : 0) + 0.006 * Math.sin(a * 9 + b * 14)); }, k, k, c, (i, j) => [(i / k) * 0.7, (j / k) * 0.8 + uz]); };
    kilim([[-0.42, 0.45], [0.98, 0.5], [0.95, 2.1], [-0.4, 2.02]], 0.02, [0.72, 0.78, 0.8], 0); kilim([[-0.5, 1.95], [0.92, 2.05], [0.7, 3.3], [-0.55, 3.1]], 0.035, [0.84, 0.92, 0.95], 0.3); kilim([[-0.62, 2.75], [0.5, 3.15], [0.95, L], [-0.7, L]], 0.05, [0.98, 1.06, 1.1], 0.6);
  }
  // Mezar taşı: p dip ortası, z dip kotu, yon yüzün baktığı açı (0 girişe, + sağa), en, kal, dış çizgi [u, h], yat [yana, öne] eğim
  function dikit(p, z, yon, en, kal, cz, c, { yat = [0, 0], yuz = "Tas", yan = 0.82 } = {}) {
    c = kar(sic(c), yuz === "Tas" ? 1 : 0.8); cz = kapa(cz).slice(0, -1).flatMap((q, i, Q) => { const v = Q[(i + 1) % Q.length], l = Math.hypot(v[0] - q[0], v[1] - q[1]), m = Math.max(1, Math.round(l / 0.07)); return Array.from({ length: m }, (_, k) => [q[0] + ((v[0] - q[0]) * k) / m + (r() - 0.5) * 0.011, q[1] + ((v[1] - q[1]) * k) / m + (r() - 0.5) * 0.009]); });
    const n = [Math.sin(yon), Math.cos(yon)], t = [n[1], -n[0]], N = (u, h, d) => W(p[0] + t[0] * (u + yat[0] * h) + n[0] * (d + yat[1] * h), p[1] + t[1] * (u + yat[0] * h) + n[1] * (d + yat[1] * h), z + h), T = Math.max(...cz.map((q) => q[1])), x = r() * 3, V = yuz === "Tas" ? (u, h) => [(u + x) / 1.1, (h + x) / 1.1] : (u, h) => [u / en + 0.5, h / T];
    pano("icSg" + yuz, N, cz, kal / 2, c, V); const M = (u, h, d) => N(-u, h, -d); pano("icSgTas", M, cz.map(([u, h]) => [-u, h]).reverse(), kal / 2, kar(c, 0.75), (u, h) => [(u + x) / 1.1, (h + x) / 1.1]); yanlar("icSgTas", N, [...cz, cz[0]], kal / 2, -kal / 2, kar(c, yan)); return N; }
  const siv = (w, T, o1, k = 0.05) => [[-w / 2, -0.12], [w / 2, -0.12], [w / 2 - 0.005, T - o1], [k / 2 + w * 0.2, T - o1 * 0.42], [k / 2, T], [-k / 2, T], [-k / 2 - w * 0.2, T - o1 * 0.42], [-w / 2 + 0.005, T - o1]], duz = (w, T, e = 0.03) => [[-w / 2, -0.12], [w / 2, -0.12], [w / 2 - 0.01, T - e], [w / 2 - e, T], [-w / 2 + e, T - 0.01], [-w / 2, T - e * 1.4]], yuv = (w, T) => [[-w / 2, -0.12], [w / 2, -0.12], ...Array.from({ length: 11 }, (_, i) => { const f = (PI * i) / 10; return [(Math.cos(f) * w) / 2, T - w * 0.42 + Math.sin(f) * w * 0.42]; })];
  function taslar() {
    dikit([0.91, 0.14, 0], -0.08, -0.12, 0.31, 0.24, duz(0.31, 1.08, 0.015), kar(R.koyu, 0.95), { yat: [0.01, 0.02] });
    dikit([1.08, 1.2], -0.5, -0.42, 0.46, 0.17, siv(0.46, 1.43, 0.26, 0.14), kar(R.gri, 0.88), { yat: [0, -0.03] });
    dikit([0.88, 2.0], -0.5, -0.5, 0.36, 0.17, siv(0.36, 0.78, 0.2, 0.08), kar(R.koyu, 1.05));
    dikit([-0.41, 2.13], -0.55, 1.42, 0.36, 0.14, duz(0.36, 0.97, 0.05), kar(R.koyu, 0.95), { yan: 1.35, yat: [0, -0.02] });
    dikit([-0.45, 0.94], -0.5, 1.4, 0.38, 0.15, siv(0.38, 0.9, 0.14, 0.12), kar(R.koyu, 1.0), { yan: 1.25 });
    // Ak taş, kaide bloğu üstünde
    { dikit([0.93, 2.84], -0.56, -0.62, 0.62, 0.5, duz(0.62, 0.53, 0.04), R.blok, { yan: 0.95 }); dikit([0.99, 2.78], -0.05, -0.66, 0.42, 0.13, [[-0.21, -0.02], [0.21, -0.02], [0.215, 1.03], [0.06, 1.38], [-0.03, 1.38], [-0.215, 1.03]], R.ak, { yuz: "Ak", yan: 1.12 });
      const N = (u, h) => { const y = -0.66, n = [Math.sin(y), Math.cos(y)]; return W(0.99 + n[1] * u + n[0] * 0.067, 2.78 - n[0] * u + n[1] * 0.067, -0.05 + h); }, E = [[-0.21, 0.52], [-0.1, 0.5], [0, 0.46], [0.09, 0.43], [0.21, 0.42]]; for (let i = 0; i + 1 < E.length; i++) cubuk(S, "icSgDuz", N(...E[i]), N(...E[i + 1]), 0.0025, kar(R.koyu, 0.7), 5); }
    { dikit([1.62, 3.24], -0.42, -0.75, 0.6, 0.45, duz(0.6, 0.46, 0.04), kar(R.blok, 0.85)); dikit([1.68, 3.22], 0.02, -0.8, 0.44, 0.13, siv(0.44, 1.07, 0.2, 0.07), kar(R.ak, 0.9), { yuz: "Iki" }); }
    // Sağ duvara yaslananlar
    dikit([1.74, 1.44], -0.36, -PI / 2, 0.46, 0.13, siv(0.46, 1.07, 0.2, 0.05), kar(R.koyu, 0.72), { yat: [0, -0.1] }); dikit([1.66, 0.72], -0.25, -PI / 2 + 0.2, 0.16, 0.12, yuv(0.16, 0.95), kar(R.koyu, 0.8), { yat: [-0.45, -0.1] }); dikit([1.74, 2.6], -0.4, -PI / 2, 0.55, 0.14, siv(0.55, 1.06, 0.24, 0.05), kar(R.koyu, 0.85), { yat: [0, -0.1] });
    // Sol duvara yaslananlar
    dikit([-1.9, 3.2], -0.24, PI / 2 - 0.06, 0.47, 0.15, siv(0.47, 0.96, 0.3, 0.06), kar(R.gri, 1.12), { yat: [0, -0.02] }); dikit([-1.89, 2.66], -0.2, PI / 2, 0.36, 0.1, siv(0.36, 0.52, 0.2, 0.08), kar(R.sari, 0.98), { yuz: "Iki", yat: [0, -0.06] }); dikit([-1.88, 2.08], -0.2, PI / 2 - 0.1, 0.37, 0.15, duz(0.37, 0.58, 0.03), kar(R.sari, 0.95), { yat: [0.05, -0.12] }); dikit([-1.8, 1.42], -0.2, PI / 2, 0.36, 0.14, duz(0.36, 0.47, 0.05), kar(R.gri, 0.95), { yat: [0.05, -0.1] });
    dikit([-1.8, 0.78], -0.27, PI / 2 - 0.15, 0.25, 0.17, yuv(0.25, 1.26), R.sari, { yat: [-0.42, 0] }); dikit([-1.86, 0.2], -0.2, 0.5, 0.23, 0.17, duz(0.23, 1.13, 0.02), kar(R.koyu, 0.95));
    dikit([-1.68, -0.28], -0.06, 0.2, 0.12, 0.1, yuv(0.12, 0.5), kar(R.sari, 0.85)); dikit([-0.62, -0.22], -0.05, 0, 0.11, 0.09, duz(0.11, 0.56, 0.02), kar(R.sari, 0.85), { yat: [-0.26, 0.05] });
    // Yerdeki kaya parçaları
    const kaya = (a, b, q, h, c = R.gri) => { const f0 = r() * 6; ag(I("Tas"), (i, j) => { const f = -(i / 9) * 2 * PI, t = j / 4, k = q * Math.pow(Math.max(0, Math.cos((t * PI) / 2)), 0.45) * (0.85 + 0.2 * Math.sin(f * 2 + f0) + 0.08 * Math.sin(f * 5 + f0)); return W(a + Math.sin(f) * k, b + Math.cos(f) * k * 0.75, Zi(a, b) - 0.04 + (h + 0.04) * Math.sin((t * PI) / 2)); }, 9, 4, (i, j) => sic(kar(c, 0.7 + j * 0.08)), (i, j) => [i * 0.12, j * 0.09]); }; for (const [a, b, q, h, c] of [[-0.36, 1.62, 0.1, 0.24, R.sari], [-0.52, 2.3, 0.08, 0.1], [0, 0.35, 0.2, 0.07], [-1.05, 0.3, 0.22, 0.05], [-1.5, 4.55, 0.34, 0.22], [-1.05, 5.0, 0.26, 0.2], [-1.62, 5.3, 0.3, 0.26, R.sari], [1.45, 4.1, 0.42, 0.12, R.koyu], [1.6, 4.9, 0.36, 0.18], [-1.3, 3.95, 0.16, 0.07]]) kaya(a, b, q, h, c);
  }
  function tabureler() {
    { const c = [0.28, 1.36], z = -0.51, H = 0.45, q = (f, k, h) => W(c[0] + Math.sin(f) * k, c[1] + Math.cos(f) * k, z + h); for (let i = 0; i < 4; i++) { const f = 0.35 + (i * PI) / 2; cubuk(S, "icSgDuz", q(f, 0.2, 0), q(f, 0.145, H - 0.02), 0.011, kar(R.beyaz, 1.5), 8); } for (const [k, h, e] of [[0.158, H - 0.1, 0.007], [0.155, H - 0.02, 0.012]]) for (let i = 0; i < 20; i++) cubuk(S, "icSgDuz", q((i * PI) / 10, k, h), q(((i + 1) * PI) / 10, k, h), e, kar(R.beyaz, 1.5), 6); S.torna("icSgDuz", P(...c), [[0.16, H - 0.01], [0.172, H + 0.01], [0.165, H + 0.035], [0.1, H + 0.05], [0.001, H + 0.052]].map(([a, h]) => [a, g + z + h]), 28, kar(R.bord, 1.7)); }
    const V = [[-0.18, 3.45], [0.12, 3.42], [0.14, 3.13], [-0.15, 3.14]], z = -0.48, H = 0.34, F = (i, h) => W(...V[i % 4], z + h); for (let i = 0; i < 4; i++) { cubuk(S, "icSgDuz", F(i, 0), F(i, H + 0.02), 0.021, sic(kar(R.ahsap, 0.6)), 9); for (const h of [0.1, 0.2]) cubuk(S, "icSgDuz", F(i, h + (i % 2) * 0.03), F(i + 1, h + (i % 2) * 0.03), 0.011, sic(kar(R.ahsap, 0.42)), 7); cubuk(S, "icSgDuz", F(i, H - 0.03), F(i + 1, H - 0.03), 0.018, R.hasir, 7); }
    ag(I("Ortu"), (i, j) => { const u = i / 10, v = j / 10, a = 0.19 - 0.42 * u, b = 3.06 + 0.45 * v, k = Math.max(0, Math.abs(u - 0.5) * 2 - 0.86) * 0.5 + Math.max(0, Math.abs(v - 0.5) * 2 - 0.8) * 0.25; return W(a, b, z + H + 0.012 - k + 0.008 * Math.sin(u * 9 + v * 7)); }, 10, 10, [1, 1, 1], (i, j) => [i / 10, j / 10]);
  }
  function dis() {
    // Dışı bilinmiyor: düz taş kütle, geniş kemerli açıklık, düz dam
    const F = hat([D0, B1], [D1, B1]), w = D1 - D0, ka = kemer(w / 2, 1.05, -0.75, 1.05), U = (u, h) => [u / 1.7, h / 1.35]; pano("sgDis", F, D4(0, w, -0.9, HD), 0, R.dis, U, [ka]); yanlar("sgDis", F, kapa(ka), 0, -0.75, R.dis); kirSer(K, "sgKir", F, [0, w, -0.8, HD], [ka], 0.1, 0.006, 5);
    for (const [p, q] of [[[D1, B1], [D1, B0]], [[D1, B0], [D0, B0]], [[D0, B0], [D0, B1]]]) { const N = hat(p, q); pano("sgDis", N, D4(0, N.l, -1.2, HD), 0, R.dis, U); kirSer(K, "sgKir", N, [0, N.l, -0.55, HD], undefined, 0.4, 0.006, 5); }
    for (const [p, q] of [[[D0, B1], [D1, B1]], [[D1, B1], [D1, B0]], [[D1, B0], [D0, B0]], [[D0, B0], [D0, B1]]]) { const N = hat(p, q); kutu("sgTas", N, N.l / 2, HD, N.l + 0.16, 0.13, -0.3, 0.08, R.silme); } Y("Yer").dort(W(D0, B1, HD + 0.06), W(D1, B1, HD + 0.06), W(D1, B0, HD + 0.06), W(D0, B0, HD + 0.06), uv, R.dam);
    // İçeriden görünen ön duvar
    const N = hat([AR, L], [AL, L]), kb = kemer(N.l / 2 + 0.025, 1.05, -0.75, 1.05), m = N.l / 2; pano("icSgTas", N, [[0, -0.9], [N.l, -0.9], [N.l, HY], ...Array.from({ length: 13 }, (_, i) => { const f = (PI * (i + 1)) / 14; return [m + m * Math.cos(f), HY + RY * Math.sin(f)]; }), [0, HY]], 0, sic(kar(R.gri, 0.9)), (u, h) => [u / 1.5, h / 1.5], [kb]);
    const b0 = [D0 - 6.5, D1 + 6.5, B0 - 6.5, B1 + 8.5]; for (const [q, n] of [[[b0[0], b0[1], L + 0.05, b0[3]], [40, 28]], [[b0[0], D0 + 0.1, b0[2], L + 0.05], [14, 30]], [[D1 - 0.1, b0[1], b0[2], L + 0.05], [14, 30]], [[D0, D1, b0[2], B0 + 0.1], [14, 12]]]) ortu(ag, Y("Zemin"), W, q, Z, n, [0.95, 0.94, 0.9]);
    otlar(S, o, "sg", cep ? 900 : 2600, (k) => { for (let i = 0; i < 9; i++) { const a = b0[0] + k() * (b0[1] - b0[0]), b = b0[2] + k() * (b0[3] - b0[2]); if ((a < D0 - 0.05 || a > D1 + 0.05 || b < B0 - 0.05 || b > B1 + 0.05) && !(Math.abs(a) < 1.5 && b > 4)) return [a, b, Z(a, b)]; } return [D0 - 1, 0, Z(D0 - 1, 0)]; }, R.ot, { boy: [0.05, 0.16] });
  }
  o.yap = () => { oda(); taslar(); tabureler(); dis(); bosalt(S, o, [[D0 - 5, D1 + 5, B0 - 5, B1 + 7]]); };
  return o;
}
