// ALAMADAN DEDE TÜRBESİ (Tire): badanalı moloz taş kare gövde, sekizgen kasnak, kiremit saçak; altı turkuaz boyalı kapı yüzü ve önünde iki taş tarh.
// Dayanak: Commons'taki kapı yüzü fotoğrafı; kameranın yeri ve yapının ölçüsü birlikte çözüldü (duvar boyu 3,65 m sayıldı). Kapının doğuya baktığı kaynaktan.
// Kayıttaki ikinci fotoğraf sayaç kutulu, numara levhalı, içinde ev eşyası olan başka bir kapıyı gösteriyor; türbeyle eşleşmediği için kullanılmadı.
// Tahmin: kubbenin fotoğrafta görünmeyen üstü (kaynakta “dilimli kubbe”), yan ve arka yüzler. İçinin fotoğrafı yok, ziyaret kapıda biter.
// Yerel eksen: b kapı yüzünden dışarı, a bakanın sağına, h kapı eşiğinden yukarı; a = 0 yüzün ortası.
import { yum } from "./bursa-ortak.js";
import { kar, PI, aralikAc } from "./cimcime-ortak.js";
import { eksen, sahneO, bosalt, takimla, D4 } from "./sahabe-ortak.js";
import { duvarSil } from "./vezir-ortak.js";
import { eskime } from "./surici-orgu.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { doku } from "./dokular.js";
import { renk } from "./yapi.js";
import { aMalzeme, agacEkle } from "./bulut-a-ortak.js";
import { cimen, kabukT } from "./bulut-a-hazire.js";
import { arac, u4 } from "./bulut-a-ege.js";

const R = {
  bey: T_(["#e2d8ca", "#d6ccbf", "#eae1d4", "#cdc3b6", "#dcd0c2"]), harcB: renk("#b9b1a8"), siva: renk("#ded4c6"), kas: T_(["#d6d0c6", "#c6bfb4", "#e0dbd2", "#b9b1a5", "#cdc5b8"]), harcK: renk("#97897a"),
  tur: T_(["#7cc4b3", "#6fb9a8", "#88cdbc", "#64ad9c"]), turH: renk("#63a596"), turK: T_(["#55ab9a", "#4a9f8e", "#60b5a3"]), turD: renk("#58ad9c"), turA: renk("#74c0af"), koyu: renk("#0e1210"), kapi: renk("#3d8d7e"),
  yassi: T_(["#a88c70", "#b89b7e", "#987d64", "#c0a688", "#ab9a86", "#8d7660"]), yasH: renk("#6d5a48"), beton: renk("#b3a996"), kayrak: T_(["#cdbfa8", "#bfb098", "#d8cbb5", "#b3a58f"]), derz: renk("#8c8172"), kir: T_(["#9a5f45", "#86503b", "#a9714f", "#74493a", "#8d6a50", "#6b5a45"]),
  toprak: renk("#a08a6c"), cim: T_(["#6d8f3e", "#7fa04a", "#5b7c35", "#8fae52"]), kuru: T_(["#b98b45", "#a0733a", "#c9a250", "#8b6a45"]), kab: renk("#5f4a3c"), kirec: renk("#dad6cd"), demir: renk("#4a4d4c"), cam: renk("#eceae2"), ihl: T_(["#6b8b3c", "#7d9c46", "#597833", "#b59a3e"]), sari: T_(["#c99a35", "#b9852c", "#d8b048", "#a3762e"])
};
const H = 3.42, C0 = [3.41, 0.3], HD = 3.62, RK = 3.25, HK = 5.28, KE = RK * Math.tan(PI / 8), KC = [0.13, 0.35, 1.52], CC = [0, -H];
const SOL = [[-0.42, -0.02], [-0.56, 0.6], [-0.98, 1.2], [-1.55, 1.52], [-2.05, 1.5], [-3.1, 1.02], [-4.6, 0.45], [-6.4, -0.3], [-8.5, -1.2]], SAG = [[0.98, 0.02], [0.52, 0.55], [0.32, 1.0], [0.48, 1.36], [0.95, 1.52], [2.2, 1.6], [4.25, 1.72], [4.25, -7.2]];
const solB = (a) => { for (let i = 1; i < SOL.length; i++) if (a >= SOL[i][0]) { const [p, q] = [SOL[i - 1], SOL[i]]; return p[1] + ((q[1] - p[1]) * (a - p[0])) / (q[0] - p[0]); } return -1.2; };

export function alamadanDede(S) {
  const X = eksen(S, C0, 85, [7, 9], -0.35), { P, ab, W: V, g, hat, pol } = X, cep = !!S.cep, A0 = -9, A1 = 9, B0 = -11, B1 = 10.5;
  const icB = (a, b, p = 0) => Math.abs(a) < H + p && b < p && b > -2 * H - p, sol = (a, b) => a < -0.62 && b < solB(a) - 0.12, zSol = (a, b) => 1.02 - 0.2 * yum(0, 1.5, b), sagT = (a, b) => a > 0.35 && a < 4.2 && b < 1.6 && b > -7;
  const zz = (a, b) => { if (sol(a, b) && (b > -2 * H || a < -H)) return zSol(a, b); const on = 1.15 * yum(1.9, 8.5, b), ark = b < -2 * H ? 1.02 - 1.1 * yum(-3.4, 4.2, a) : 0; return Math.max(-0.02, on, ark) + (a > 4.25 ? -0.05 : 0); };
  const o = sahneO(S, X, {
    merkez: P(...CC), yari: 5.5, tepe: 6.6, alttan: 1, vakit: "sabah", icKat: g, hedefKay: P(0.1, -1.6).map((v, i) => v - P(...CC)[i]), bakisAyar: { u: 0.26, e: 0.04, d: 10.6, dik: { s: 0.16, e: 0.06, d: 13.5 } }, yayDar: [-2, 3], yama: { m: P(0, -1), y: 20 },
    icMalzeme: () => aMalzeme("ad", S.cep, 1466, () => ({ adYap: Mt({ roughness: 0.85, side: 2 }), adKabuk: Mt({ map: doku(kabukT(), { tam: true }), roughness: 1 }), adFener: Mt({ roughness: 0.25, transparent: true, opacity: 0.62 }) })),
    yer: (x, y, h) => { const [a, b] = ab(x, y), a2 = Math.max(A0, Math.min(A1, a)), b2 = Math.max(B0, Math.min(B1, b)), d = Math.hypot(a - a2, b - b2), z = g + (d ? zz(a2, b2) - 0.05 : icB(a, b, -1.2) ? 0 : a < 6.5 && b < 4 && b > -9.5 ? -0.55 : zz(a2, b2) - 0.35); return z + (h - z) * yum(0, 11, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); return icB(a, b, 0.35) || (sagT(a, b) && b > -0.1) ? false : a > A0 && a < A1 && b > B0 && b < B1 ? true : undefined; }, dolu: [pol([[-H, 0], [H, 0], [H, -2 * H], [-H, -2 * H]])], sil: (q) => { const [a, b] = ab(...q.m); return Math.abs(a) < 7.5 && b > -10 && b < 9; }, alan: [["zemin", pol([[-13, 13], [13, 13], [13, B0 - 2], [-13, B0 - 2]])]], agac: [], yuru: [...P(0.6, 8.6), ...P(-0.2, 3.2)]
  });
  o.ziyaret = () => [
    { yol: [V(2.9, 9.4, 2.85), V(2.3, 7.6, 2.75)], bak: V(0.1, -1, 2.6), ad: "Alamadan Dede", yazi: "Kaynağa göre “Alamadan” sözü, Alâeddin adının halk ağzındaki biçimidir. Yaygın kabul, burada 15. yüzyıl Halvetî şeyhlerinden Alâeddin Efendi’nin yattığıdır; kesin değildir." },
    { yol: [V(1.0, 5.6, 2.2), V(-0.1, 4.0, 1.95)], bak: V(0.15, 0, 2.0), ad: "Kapı", yazi: "Kaynağa göre kapının mermerleri eski bir yapıdan alınmış. Fotoğrafta söveler ve üstteki kemerli pano turkuaz boyalı görünüyor. Türbenin kitabesi yok." },
    { yol: [V(4.6, 6.4, 2.35), V(5.6, 3.6, 2.0)], bak: V(1.6, -0.8, 2.2), ad: "Kasnak ve bahçe", yazi: "Badanalı moloz taş gövdenin üstünde sekizgen bir kasnak yükselir. Öndeki iki taş tarhta küçük mezar taşları durur; yazıları fotoğrafta okunmuyor." },
    { yol: [V(3.2, 5.2, 2.05), V(0.2, 3.4, 1.75), V(-0.12, 1.75, 1.45)], bak: V(0.13, -0.4, 1.0), ad: "Kapının önü", yazi: "Kaynağa göre içeride iki kabir vardır. Doğrulanmış bir iç fotoğrafı bulunmadığı için ziyaret kapıda biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  takimla(S, "ad", o, R.bey, R.harcB, 1466); const { r, T_: T } = o, { Y, sec, pano, yanlar } = T, A = arac(S, "ad", X, C0, r, T), { kut, cb, moloz } = A;

  function yapi() {
    const ton = eskime(r, { H: HD, ak: 0.1, nem: 0.16, leke: 0.08, akH: 0.9 }), ek = (K, harc, k = 0, E = {}) => ({ EN: 0.52, BOY: 0.13, kucuk: 0.25, K, harc, ton: (u, h) => ton(u + k * 7, h), kose: 0.035, oyn: 0.013, kal: [0, 0.035], enAz: 0.04, ...E }), T1 = 1.95, boya = { EN: 0.6, BOY: 0.16, kal: [0, 0.016], oyn: 0.01 };
    const pencDel = [[KC[0] - 0.62 + H, KC[0] + 0.62 + H, -0.3, 2.9]];
    // Kapı yüzü: altı turkuaz, üstü beyaz badana; aralarda düz devşirme levhalar
    { const M = hat([-H, 0], [H, 0]), l = H + KC[0] - 0.62, s = H + KC[0] + 0.62; moloz(M, 0, l, -0.2, T1, ek(R.tur, R.turH, 1, boya)); moloz(M, s, 2 * H, 1.42, 1.88, ek(R.tur, R.turH, 2, boya)); moloz(M, s, 2 * H, 0.2, 1.42, ek(R.turK, kar(R.turD, 0.9), 3, { EN: 0.9, BOY: 0.3, kal: [0, 0.008], oyn: 0.008 })); moloz(M, 0, l, T1, 2.85, ek(R.bey, R.harcB, 1)); moloz(M, s, 2 * H, 1.88, 2.85, ek(R.bey, R.harcB, 2)); moloz(M, 0, 2 * H, 2.85, HD, ek(R.bey, R.harcB, 3));
      for (const [a, b, h0, h1, c] of [[-2.55, -1.62, 1.97, 2.42, 0], [-1.6, -0.98, 1.97, 2.72, 0], [-0.96, -0.52, 1.99, 2.74, 0], [0.86, 1.66, 1.9, 2.62, 0], [1.68, 2.2, 1.9, 2.62, 0], [2.95, 3.4, 1.93, 2.35, 0], [-2.2, -0.52, 1.3, 1.86, 1], [-1.95, -0.52, 0.74, 1.27, 2]]) kut("Siva", M, a + H, b + H, h0, h1, 0.035 + r() * 0.012, c ? (c > 1 ? kar(R.siva, 0.8) : R.turA) : kar(R.siva, 0.97 + r() * 0.05), -0.05);
      // Söveler, lento ve üstteki kemerli pano
      const F = (u, h, d) => M(u + H, h, d), [c, w, k] = KC; moloz(M, l, s, 2.8, 2.86, ek(R.bey, R.harcB, 4)); kut("Siva", F, c - 0.62, c - 0.44, 2.02, 2.86, 0.03, R.siva, -0.3); kut("Siva", F, c + 0.52, c + 0.62, 1.88, 2.86, 0.045, R.siva, -0.3); kut("Siva", F, c - 0.62, c + 0.62, 2.78, 2.86, 0.05, R.siva, -0.3);
      for (const [a, b, h0, h1, d] of [[c - 0.62, c - w, -0.3, k, 0.05], [c + w, c + 0.62, -0.3, k, 0.05], [c - 0.62, c + 0.62, k, 1.74, 0.06], [c - 0.64, c + 0.64, 1.74, 1.8, 0.09], [c - 0.62, c + 0.6, 1.8, 1.9, 0.05], [c - 0.52, c + 0.52, 1.9, 2.03, 0.1]]) kut("Boya", F, a, b, h0, h1, d, d > 0.08 ? R.turA : R.turD, -0.35); for (const q of [0.06, 0.15]) for (const y of [-1, 1]) kut("Boya", F, c + y * (w + q) - 0.012, c + y * (w + q) + 0.012, -0.1, k, 0.065, R.turA, 0); kut("Boya", F, c - w - 0.15, c + w + 0.15, k + 0.13, k + 0.155, 0.075, R.turA, 0);
      { const Q = [[c - 0.44, 2.03], [c + 0.52, 2.03], [c + 0.52, 2.62], ...Array.from({ length: 13 }, (_, i) => { const t = (i / 12) * PI; return [c + 0.04 + 0.42 * Math.cos(t), 2.68 + 0.08 * Math.sin(t)]; }), [c - 0.44, 2.62]]; pano("adBoya", F, Q, -0.02, R.turA); yanlar("adBoya", F, [...Q, Q[0]].reverse(), 0.035, -0.02, R.turD); pano("adSiva", F, D4(c - 0.45, c + 0.53, 2.02, 2.8), 0.025, R.siva, undefined, [Q]); }
      // Kapı boşluğu ve içeri dönük kanat
      const D = D4(c - w, c + w, -0.1, k); yanlar("adBoya", F, [...D, D[0]].reverse(), 0.05, -0.55, kar(R.turD, 0.85)); pano("adDuz", F, D, -0.55, R.koyu); kut("Boya", F, c - w + 0.02, c - w + 0.09, 0, k - 0.02, -0.12, R.kapi, -0.52); kut("Beton", F, c - w, c + w, -0.25, 0.02, 0.12, R.beton, -0.5); }
    // Yan ve arka yüzler (fotoğrafta görünmüyor): aynı örgü, sade
    [[[H, 0], [H, -2 * H]], [[H, -2 * H], [-H, -2 * H]], [[-H, -2 * H], [-H, 0]]].forEach(([p, q], i) => { const M = hat(p, q); moloz(M, 0, M.l, -0.3, HD, ek(R.bey, R.harcB, 5 + i)); });
    // Gövde saçağı: kiremit eğim kasnağın dibine çıkar
    const e = 0.17, D = 1.7, zd = HD + 0.02, K = [[H, 0], [H, -2 * H], [-H, -2 * H], [-H, 0]]; for (let i = 0; i < 4; i++) { const cx = [[-1, 1], [1, 1], [1, -1], [-1, -1]], f = ([x, y], q) => [CC[0] + x * q, CC[1] + y * q], p = cx[i], q = cx[(i + 1) % 4]; A.kiremit("Kiremit", [...f(p, H + e), zd], [...f(q, H + e), zd], [...f(q, H - D), zd + 0.62], [...f(p, H - D), zd + 0.62], R.kir); const M = hat(f(p, H), f(q, H)); for (let u = 0; u < M.l - 0.05; ) { const w = 0.25 + r() * 0.35; kut("Tas", M, u, Math.min(M.l, u + w - 0.02), HD - 0.06, HD + 0.01, 0.06 + r() * 0.07, sec(R.kas), -0.2); u += w; } }
    // Sekizgen kasnak; dipte küçük mazgal delikleri
    const G = Array.from({ length: 8 }, (_, i) => { const t = (i - 0.5) * (PI / 4), q = RK / Math.cos(PI / 8); return [CC[0] + q * Math.sin(t), CC[1] + q * Math.cos(t)]; }); const kt = eskime(r, { H: 6, ak: 0.12, nem: 0.05, leke: 0.1, akH: 0.8 }); G.forEach((p, i) => { const M = hat(p, G[(i + 1) % 8]), x = M.l * 0.42, d = [[x - 0.13, x + 0.12, 4.04, 4.24]]; moloz(M, 0, M.l, HD, HK, { EN: 0.42, BOY: 0.1, kucuk: 0.3, K: R.kas, harc: R.harcK, ton: (u, h) => kt(u + i * 5, h), kose: 0.03, oyn: 0.013, kal: [0, 0.045], enAz: 0.03 }, d); const Q = D4(...d[0]); yanlar("adHarc", M, [...Q, Q[0]].reverse(), 0.02, -0.4, kar(R.harcK, 0.6)); pano("adDuz", M, Q, -0.4, R.koyu); });
    // Kubbe: sekiz dilim, kiremit örtülü (tepesi tahmin)
    { const kat = [[1.05, HK], [0.8, HK + 0.45], [0.5, HK + 0.86], [0.22, HK + 1.08], [0.03, HK + 1.14]], N = (i, k) => [CC[0] + (G[i % 8][0] - CC[0]) * k, CC[1] + (G[i % 8][1] - CC[1]) * k]; for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) { const [k0, z0] = kat[j], [k1, z1] = kat[j + 1]; A.kiremit("Kiremit", [...N(i, k0), z0], [...N(i + 1, k0), z0], [...N(i + 1, k1), z1], [...N(i, k1), z1], R.kir, { boy: 0.32 }); cb("Kiremit", [...N(i, k0), z0 + 0.03], [...N(i, k1), z1 + 0.03], 0.06, kar(R.kir[0], 0.9), 7); } S.torna("adKiremit", P(...CC), [[0.2, g + HK + 1.06], [0.12, g + HK + 1.2], [0.01, g + HK + 1.24]], 10, R.kir[1]); }
  }
  function cevre() {
    const leke = (a, b) => 0.92 + 0.07 * Math.sin(a * 1.3 + b) * Math.cos(b * 0.9 - a * 0.4), tasli = (a, b) => b > 0 && b < 9.6 && a > -7.5 && a < 4.4 && !sol(a, b) && (b > solB(a) || a > -0.7);
    A.ortu("Harc", A0, A1, B0, B1, cep ? 0.45 : 0.27, (a, b, u) => (!u && icB(a, b, -0.4) ? null : [zz(a, b), tasli(a, b) ? kar(R.derz, leke(a, b)) : kar(R.toprak, leke(a, b))]), 2);
    // Düzensiz kayrak döşeme
    A.kayrak("Tas", -7.4, 4.2, 0.1, 9.4, 0.62, R.kayrak, { z: (a, b) => 1.15 * yum(1.9, 8.5, b) + 0.02, der: 0.03, atla: (a, b) => !tasli(a, b) || (a > 0.3 && b < 1.85) || (a < -0.6 && solB(a) > b - 0.2) });
    for (let a = -0.5; a > -5.4; a -= 0.15) { const f = (x) => solB(x) - 0.1, y = Y("Harc"), z = (x, b) => zSol(x, b) + 0.005, a1 = a - 0.15; if (f(a) > 0.01 && f(a1) > 0.01) for (let k = 0; k < 4; k++) { const q = (x, t) => V(x, f(x) * t, z(x, f(x) * t)); y.dort(q(a1, k / 4), q(a, k / 4), q(a, (k + 1) / 4), q(a1, (k + 1) / 4), u4, kar(R.toprak, 0.95 + 0.1 * r())); } }
    // Tarhlar: ince yassı taş duvar, beton harpuşta
    A.alcak(SOL.slice().reverse(), zz, (a, b) => 0.8, R.yassi, R.yasH, { d: 0.3, kap: 0.05, kc: R.beton }); A.alcak(SAG.slice(0, 7), () => 0, () => 0.52, R.yassi, R.yasH, { d: 0.3, kap: 0.05, kc: R.beton }); A.alcak(SAG.slice(6), () => -0.1, () => 0.5, R.yassi, R.yasH, { d: 0.75, kap: 0.05, kc: R.beton });
    Y("Harc").duz(pol([[0.98, 0], [4.2, 0], [4.2, 1.6], [2.2, 1.5], [0.95, 1.42], [0.48, 1.3], [0.4, 1.0], [0.6, 0.55]].reverse()), null, g + 0.42, R.toprak, 2); Y("Harc").duz(pol([[0.98, 0], [4.2, 0], [4.2, 1.6], [2.2, 1.5], [0.95, 1.42], [0.48, 1.3], [0.4, 1.0], [0.6, 0.55]]), null, g + 0.42, R.toprak, 2);
    // Küçük mezar taşları (yazısız): fotoğraftaki yerlerinde
    const tas = (a, b, z, w, h, d, c, egik = 0, kir = 0) => { const M = hat([a - w / 2, b + d / 2], [a + w / 2, b + d / 2]), E = (u, y, q) => M(u + egik * (y - z), y, q), Q = kir ? [[0, z - 0.1], [w, z - 0.1], [w, z + h * 0.92], [w * 0.55, z + h], [w * 0.1, z + h * 0.97], [0, z + h * 0.8]] : [[0, z - 0.1], [w, z - 0.1], [w * 1.04, z + h * 0.78], [w * 0.8, z + h * 0.95], [w * 0.5, z + h], [w * 0.2, z + h * 0.95], [-w * 0.04, z + h * 0.78]]; pano("adTas", E, Q, 0, c); yanlar("adTas", E, [...Q, Q[0]], 0, -d, kar(c, 0.85)); pano("adTas", (u, y, q) => E(w - u, y, -d - q), Q.map(([u, y]) => [w - u, y]).reverse(), 0, c); }, kavuk = (a, b, z, h, q, c) => { S.torna("adTas", P(a, b), [[q * 0.8, g + z - 0.05], [q * 0.8, g + z + h * 0.55], [q * 0.55, g + z + h * 0.62], [q * 1.05, g + z + h * 0.7], [q * 1.1, g + z + h * 0.84], [q * 0.7, g + z + h * 0.96], [0.01, g + z + h]], 14, c); };
    tas(1.0, 0.62, 0.42, 0.42, 0.74, 0.12, kar(R.tur[2], 1.02), 0, 1); kavuk(1.42, 0.2, 0.42, 0.72, 0.13, R.tur[1]); kavuk(3.12, 0.3, 0.42, 0.52, 0.15, R.turK[2]); tas(2.86, 1.12, 0.42, 0.48, 0.46, 0.1, R.tur[0], 0, 1); tas(-3.2, 0.6, 0.94, 0.2, 0.34, 0.08, R.tur[2]); tas(-2.3, 0.86, 0.9, 0.2, 0.7, 0.09, kar(R.tur[2], 1.05), 0.12); kavuk(-1.62, 0.28, 0.98, 0.52, 0.12, kar(R.siva, 0.9)); kavuk(-2.45, 0.2, 1.0, 0.34, 0.12, kar(R.siva, 0.9)); kavuk(-3.0, 0.14, 1.0, 0.22, 0.1, R.tur[1]);
    // Otlar ve kuru yapraklar
    cimen(S, "adYap", V, 22000, (k) => { const a = A0 + k() * 18, b = B0 + k() * 20.5; return icB(a, b, 0.1) || tasli(a, b) || (a > 0.3 && a < 4.4 && b > -7.3 && b < 1.8) || Math.abs(b - solB(a) + 0.15) < 0.25 || Math.sin(a * 1.1) * Math.cos(b * 0.8) > k() * 0.9 ? null : [a, b]; }, r, R.cim, [0.06, 0.18], (a, b) => zz(a, b)); cimen(S, "adYap", V, 900, (k) => { const a = 0.8 + k() * 3.2, b = 0.1 + k() * 1.15; return Math.sin(a * 4) + Math.cos(b * 7) > 0.2 ? [a, b] : null; }, r, R.cim, [0.08, 0.22], () => 0.42);
    A.kuruYaprak(3600, (k) => { const a = A0 + k() * 18, b = B0 + k() * 20.5; return icB(a, b, 0.1) || (a > 0.3 && a < 4.4 && b < 1.8) || k() < (a > 4.4 ? 0 : 0.75) ? null : [a, b, zz(a, b) + 0.024]; }, R.kuru, 0.07);
    // Gövdesi kireçli çamlar
    const cam = (a, b, z, e, y, L) => { S.torna("adSiva", P(a, b), [[e * 1.45, g + z - 0.1], [e * 1.2, g + z + 0.4], [e * 1.13, g + z + y], [e * 0.9, g + z + y + 0.04]], 14, R.kirec); A.cam([[a, b, z, e], [a + 0.02, b, z + 2.6, e * 0.92], [a + 0.05, b + 0.05, z + 5, e * 0.75], [a + 0.1, b + 0.1, z + 8.4, e * 0.35]], L.map(([x, y2, h, q]) => [a + x, b + y2, h, q]), { n: 300 }); };
    cam(-1.55, 1.05, 0.85, 0.125, 1.1, [[-1.6, 0.8, 7.9, 1.4], [1.0, -0.6, 8.7, 1.5], [-0.4, 1.2, 9.4, 1.5], [-2.2, -0.9, 8.4, 1.2]]); cam(1.95, 0.75, 0.42, 0.19, 1.45, [[1.3, 0.7, 8.4, 1.5], [-1.1, 0.5, 8.9, 1.5], [0.3, -0.8, 9.6, 1.6], [1.6, -1.2, 8.8, 1.3]]); cam(-4.4, -0.4, 1.0, 0.16, 1.2, [[-1.2, 0.4, 6.4, 1.5], [0.6, 1.0, 7.4, 1.5], [-0.4, -0.9, 8.3, 1.5], [-1.9, -0.6, 7.4, 1.2]]);
    // Yapraklı küçük ağaçlar, küre lambalar
    for (const [a, b, l, e, K] of [[6.6, -2.4, 1.7, 0.09, R.ihl], [-7.4, -7.6, 2.3, 0.15, R.sari], [5.8, -9.6, 2.4, 0.15, R.sari], [7.6, 3.6, 1.8, 0.1, R.ihl]]) { const z = zz(a, b) - 0.1; cb("Siva", [a, b, z], [a, b, z + 0.9], e + 0.015, R.kirec, 9); const uc = A.dallan([a, b, z + 0.6], [0.03, 0.02, 0.99], l, e, cep ? 3 : 4, R.kab, [], 1.2); A.yaprak(uc, cep ? 1200 : 2600, K, 0.13, 0.75); }
    for (const [a, b, h] of [[4.0, -0.9, 3.25], [4.75, -5.6, 2.9], [-4.1, -1.7, 4.0]]) { const z = zz(a, b); cb("Demir", [a, b, z - 0.1], [a, b, h - 0.2], 0.03, R.demir, 8); S.torna("adDemir", P(a, b), [[0.09, g + h - 0.24], [0.09, g + h - 0.17], [0.03, g + h - 0.15]], 10, R.demir); S.torna("adFener", P(a, b), Array.from({ length: 13 }, (_, i) => { const t = -PI / 2 + (i / 12) * PI; return [Math.max(0.004, 0.19 * Math.cos(t)), g + h + 0.19 * Math.sin(t)]; }), 20, R.cam); }
  }
  o.yap = () => { const ic = (x, y) => { const [a, b] = ab(x, y); return a > A0 && a < A1 && b > B0 && b < B1; }; aralikAc(S, o, ic); duvarSil(S, ic); bosalt(S, o, [[A0, A1, B0, B1]]); yapi(); cevre(); agacEkle(S, [["cinar", ...P(-10.4, -4.5), 1.35, "karacam"], ["cinar", ...P(-6.5, -13), 1.6, "karacam"], ["cinar", ...P(9.6, -5.5), 1.35, "cinar"], ["cinar", ...P(5.6, -12.5), 1.5, "cinar"]]); };
  return o;
}
