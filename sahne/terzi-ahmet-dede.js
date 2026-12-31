// TERZİ AHMET DEDE TÜRBESİ (Manisa): sarı badanalı, köşeleri kırık küçük türbe; kırmızı boyalı tuğla saçak üstünde kiremit külâh, solunda alçak ek oda.
// Dayanak: Commons'taki tek fotoğraf (Canercangul). Kamera iki yüz, kapı, levha ve ek odadan çözüldü (sapma en çok 6 piksel); ölçek kapı eninden, yaklaşıktır.
// Yer ve yön: haritada izi yok, nokta komşu binanın kenarına düşüyor; türbe birkaç metre güneydeki boşluğa kondu. Fotoğrafın sağ arkasındaki yola göre kapılı yüz batı-güneybatıya bakıyor.
// Tahminler: arka yüzler, ek odanın derinliği, külâhın arkası. İçi fotoğrafta karanlık olduğu için çizilmedi. Okunamayan bilgi levhası ve küçük levha boş.
// Çizilmeyenler: tabure, bank, boru, elektrik kutusu, lamba.
// Yerel eksen: kapının solundaki kırık köşe; u bakanın sağı, d bakana doğru, h kapı eşiğinin biraz üstünden.
import { yum } from "./bursa-ortak.js";
import { kar, PI } from "./cimcime-ortak.js";
import { eksen, sahneO, takimla, cimen } from "./sahabe-ortak.js";
import { arac, agacEkle } from "./bulut-b-ortak.js";
import { D4 } from "./vezir-ortak.js";
import { kutuK } from "./bulut-b9-ortak.js";
import { yatay } from "./bulut-b10-ortak.js";
import { cift, kiremitli, kirpi } from "./bulut-b11-ortak.js";
import { dilim, levhaKoy, yerAg } from "./bulut-b12-ortak.js";
import { tadMalzeme, R } from "./terzi-ahmet-dede-doku.js";

const AZ = 243, C = [0.22, -2.15], H = 2.78, YER = -0.24, W = [[-1.74, -0.5], [0, 0], [2.17, -0.62], [2.72, -2.1], [2.05, -3.65], [0.25, -4.3], [-1.45, -3.75], [-2.2, -2.2]], KAY = [2.2, -2.6], E0 = [-1.74, -0.5], EA = 0.2, EL = 1.54, ED = 1.5;
export function terziAhmetDede(S) {
  const a0 = (AZ * PI) / 180, t = [-Math.cos(a0), Math.sin(a0)], n0 = [Math.sin(a0), Math.cos(a0)], X = eksen(S, [KAY[0] - (C[0] * t[0] + C[1] * n0[0]), KAY[1] - (C[0] * t[1] + C[1] * n0[1])], AZ, [8, 8], 0.2), { P: PP, ab, W: I, g, hat } = X;
  const ek = (s, d) => [E0[0] - s * Math.cos(EA) + d * Math.sin(EA) * 1, E0[1] - s * Math.sin(EA) - d * Math.cos(EA)], EK = [ek(EL, 0), ek(0, 0), ek(-0.1, ED), ek(EL, ED)], icB = (a, b) => (((a - C[0]) / 2.5) ** 2 + ((b - C[1]) / 2.15) ** 2 < 1) || (a > -3.2 && a < -1.6 && b < -0.8 && b > -2.2);
  const o = sahneO(S, X, {
    yari: 9, tepe: 4.7, vakit: "ogle", icMalzeme: () => tadMalzeme(S.cep), icKat: g, merkez: PP(-0.2, C[1]), hedefKay: [0, 0], bakisAyar: { u: 0.12, e: 0.0, d: 9.2, dik: { s: 0.1, e: 0.05, d: 12.5 } }, alttan: 1, yayDar: [-3, 3], yama: { m: PP(0, 2), y: 24 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, Math.abs(a) - 5), Math.max(0, Math.abs(b) - 6)), z = g + YER - 0.05; return z + (h - z) * yum(0, 9, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (icB(a, b)) return false; return Math.hypot(a, b - 1) < 9 ? true : undefined; }, dolu: [W.map((p) => PP(...p)), EK.map((p) => PP(...p))], sil: () => false, alan: [], agac: [], yuru: [...PP(-1, 5), ...PP(1.5, 4)]
  });
  agacEkle(S, [["cam", ...PP(4.6, -8.5), 1.3], ["ihlamur", ...PP(7.2, -3.6), 1.1], ["ihlamur", ...PP(-7.5, -4.5), 1.1], ["ihlamur", ...PP(-1, -11), 1.2]]);
  o.ziyaret = () => [
    { yol: [I(1.2, 6.6, 1.65), I(0.6, 5.2, 1.6)], bak: I(0.1, -1.6, 1.7), ad: "Terzi Ahmet Dede Türbesi", yazi: "Manisa Şehzadeler’deki bu küçük türbenin kapısının üstündeki levhada “Şeyh Ahmet Dede Türbesi” yazar. Duvarları sarı badanalı, tuğla saçağı ve kiremit örtüsü kırmızıdır. Ahmet Dede’nin hayatı hakkında güvenilir bilgi bulunamadı. Arka yüzler fotoğrafta görünmediği için sade çizildi; yeri ve yönü yaklaşıktır." },
    { yol: [I(0.3, 3.4, 1.6), I(0.45, 2.3, 1.55)], bak: I(0.55, -0.4, 1.1), ad: "Kapı", yazi: "Koyu yeşil demir kapı açıktır; içerisi fotoğrafta karanlık olduğu için gösterilmedi. Duvardaki bilgi levhasının yazısı okunmadığından boş bırakıldı. Fâtiha burada okunur." }
  ];
  o.insan = () => []; takimla(S, "tad", o, R.tas, R.derz, 35003); const T = arac(S, o, "tad"), { r, pano, yanlar, kutu, tel } = T, kt = kutuK(S, I), ust = yatay(T, I), iki = cift(S), Bd = "tadBadana", Dz = "tadDuz", Yg = "tadYag", K = "tadKir", uv = (k) => (x, h) => [(x + k) / 2.6, h / 2.6];
  const Y8 = W.map((p, i) => hat(p, W[(i + 1) % 8]));
  function govde() { const kapi = D4(0.03, 0.93, YER, 1.47); Y8.forEach((M, i) => pano(Bd, M, i === 1 ? [[0, -0.6], [0.03, -0.6], [0.03, 1.47], [0.93, 1.47], [0.93, -0.6], [M.l, -0.6], [M.l, H], [0, H]] : D4(0, M.l, -0.6, H), 0, R.duvar, uv(i * 1.7), [])); void kapi;
    // Kapı: koyu yeşil kasa, dışarı açık kanat, içerisi karanlık
    const F = Y8[1]; pano(Bd, F, D4(0.03, 0.93, -0.6, YER + 0.02), 0, R.duvar, uv(1.7)); pano(Dz, F, D4(0.0, 0.96, YER - 0.02, 1.5), -0.42, R.karanlik); for (const x of [0.03, 0.93]) iki(Bd, [F(x, YER, -0.42), F(x, YER, 0), F(x, 1.47, 0), F(x, 1.47, -0.42)], [0, 0, 0.16, 0, 0.16, 0.6, 0, 0.6], kar(R.duvar, 0.45)); iki(Bd, [F(0.03, 1.47, -0.42), F(0.93, 1.47, -0.42), F(0.93, 1.47, 0), F(0.03, 1.47, 0)], null, kar(R.duvar, 0.3)); iki("tadKaro", [F(0.03, YER + 0.025, 0.03), F(0.93, YER + 0.025, 0.03), F(0.93, YER + 0.025, -0.42), F(0.03, YER + 0.025, -0.42)], null, R.beton); for (const x of [0.05, 0.915]) kutu(Yg, F, x, YER + 0.02, 0.045, 1.69 - 0.02 + 0.02, -0.05, 0.03, R.yesilA); kutu(Yg, F, 0.48, 1.43, 0.91, 0.045, -0.05, 0.03, R.yesil);
    const G = hat([0.9, -0.22], [1.53, 0.42]), l = 0.9, b0 = YER + 0.03, b1 = 1.46, cc = (x0, x1, h0, h1, z = 0.018, c = R.yesil) => kutu(Yg, G, (x0 + x1) / 2, h0, x1 - x0, h1 - h0, -z, z, c); cc(0, 0.045, b0, b1, 0.022); cc(l - 0.045, l, b0, b1, 0.022); cc(0, l, b1 - 0.04, b1, 0.022); cc(0, l, b0, 1.1, 0.01); cc(0, l, 1.1, 1.14, 0.02); cc(0, l, 0.5, 0.53, 0.018); for (const s of [-1, 1]) { const P = [[l / 2 + s * 0.075, 1.15], [l / 2 + s * 0.03, 1.185], [l / 2 + s * 0.014, 1.225]]; for (let i = 0; i <= 18; i++) { const f = i / 18, a = PI * (1.15 - f * 2.1), q = 0.085 * (1 - f * 0.62); P.push([l / 2 + s * (0.13 - q * Math.cos(a - PI) * 1), 1.33 + q * Math.sin(a) * 0.9]); } for (const z of [0.0]) tel(Yg, G, P, 0.006, z, R.koyu, 5); }
    // Levhalar
    kutu(Dz, F, 0.45, 1.975, 0.42, 0.29, 0, 0.018, R.levha); levhaKoy(S, "tadYazi", F, 0.24, 0.66, 1.975, 2.265, 0.0185); kutu(Dz, F, 2.02, 2.09, 0.2, 0.125, 0, 0.012, kar(R.levha, 0.8)); { const M = Y8[0], x = M.l - 0.87; kutu(Yg, M, x, 1.64, 0.48, 0.72, 0.006, 0.014, R.saydam); for (const a of [-0.21, 0.21]) for (const h of [1.68, 2.32]) T.kure(Yg, M, x + a, h, 0.018, 0.011, R.koyu); }
    // Badana dökülmüş sıva yaması ve dipteki sarı şev
    pano("tadBadana", Y8[0], [[0.25, 2.6], [1.5, 2.64], [1.62, 2.74], [0.3, 2.76]], 0.002, R.beton, uv(0)); for (const i of [0, 1]) { const M = Y8[i], x0 = i ? 0.95 : 0, x1 = M.l; iki(Bd, [M(x0, YER, 0.13), M(x1, YER, 0.13), M(x1, YER + 0.11, 0), M(x0, YER + 0.11, 0)], [0, 0, 0.7, 0, 0.7, 0.06, 0, 0.06], kar(R.duvar, 1.05)); } }
  function saha() { kirpi(T, K, Y8, H, r, { tug: R.kir, sv: R.kir[1], koyu: R.harc, b1: 0.065, b2: 0.065, ku: 0.03, c1: 0.06, c2: 0.13, c3: 0.17 }); const e = 1.115, P = W.map(([u, d]) => [C[0] + (u - C[0]) * e, C[1] + (d - C[1]) * e]), ic = W.map(([u, d]) => [C[0] + (u - C[0]) * 1.08, C[1] + (d - C[1]) * 1.09]); ust(Dz, ic, H + 0.235, R.harc, 1, true); kiremitli(S, K, I, P, H + 0.25, C, 4.56, r, R.kiremit, { en: 0.185, q: 0.075, boy: 0.34 });
    // Saçaktan sarkan kuru otlar
    cimen(S, "tadYaprak", (a, b, h) => I(a, b, h), 190, (z) => { const i = (z() * 3) | 0, p = P[i], q = P[i + 1], f = Math.min(1, Math.max(0, ((z() * 7) | 0) / 7 + z() ** 2 * 0.12)); return [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f + 0.02, H + 0.16 + z() * 0.08]; }, r, R.ot, [0.05, 0.14]);
    // Kapının üstünde kalan eski saçak parçası
    { const M = Y8[1], F = (x, s, z) => M(0.36 + x, 2.56 - s * 0.6 + 0.02 * Math.sin(x * 4) + z * 0.8, 0.05 + s * 0.75 + z * 0.55); pano(K, M, [[0.36, 2.42], [1.86, 2.42], [1.83, 2.62], [1.74, 2.79], [0.33, 2.79], [0.4, 2.66]], 0.05, R.kir[1]); yanlar(K, M, [[0.36, 2.42], [0.4, 2.66], [0.33, 2.79], [1.74, 2.79], [1.83, 2.62], [1.86, 2.42], [0.36, 2.42]].reverse(), 0, 0.05, R.kir[1]); for (let i = 0; i < 16; i++) kutu(K, M, 0.5 + r() * 1.2, 2.58 + r() * 0.17, 0.12 + r() * 0.12, 0.035, 0.04, 0.06 + r() * 0.03, R.kir[(r() * 3) | 0]); dilim(S, K, F, 1.5, () => 0.27, r, R.kiremit, { g: 0.17 }); } }
  function ekOda() { const Q = EK, h0 = 2.27, h1 = 2.52, F = hat(Q[0], Q[1]), l = F.l; pano(Bd, F, [[0, -0.6], [l, -0.6], [l, h1], [0, h0]], 0, R.duvar, uv(0.4)); const A = hat(Q[3], Q[0]); pano(Bd, A, D4(0, A.l, -0.6, h0), 0, R.duvar, uv(2)); const B = hat(Q[2], Q[3]); pano(Bd, B, [[0, -0.6], [B.l, -0.6], [B.l, h0], [0, h1]], 0, R.duvar, uv(3)); { const v = (s, d) => { const f = s / (l + 0.1); return [ek(s - 0.05, d), h1 + 0.03 + (h0 - h1) * f]; }, Fk = (x, s, z) => { const [p, h] = v(s, x - 0.12); return I(...p, h + z); }; dilim(S, K, Fk, ED + 0.2, () => l + 0.14, r, R.kiremit); }
    kutu(Yg, F, l - 0.39, YER + 0.14, 0.68, 1.35, 0, 0.02, R.yesil); kutu(Dz, F, l - 0.39, YER + 0.2, 0.58, 1.24, 0.015, 0.028, R.koyu); kutu(Bd, F, l - 0.39, 1.34, 0.92, 0.12, 0, 0.09, kar(R.duvar, 1.05)); iki(Bd, [F(0, YER, 0.13), F(l, YER, 0.13), F(l, YER + 0.12, 0), F(0, YER + 0.12, 0)], [0, 0, 0.6, 0, 0.6, 0.06, 0, 0.06], kar(R.duvar, 1.05)); }
  function cevre() { yerAg(S, "tadKaro", I, [-6, 4.4, -1, 6], () => YER, icB, R.karo, { n: 24, k: 2 }); yerAg(S, "tadKaro", I, [-6, 4.4, -6.5, -1], () => YER - 0.012, icB, kar(R.beton, 1), { n: 14, k: 2 }); kt("tadBadana", 2.28, 3.3, -2.8, -0.55, YER - 0.1, 0.04, R.cimento, 2); kt("tadBadana", 2.28, 3.3, -4.6, -0.75, 0.04, 0.09, R.mermer, 2); }
  o.yap = () => { govde(); saha(); ekOda(); cevre(); };
  return o;
}
