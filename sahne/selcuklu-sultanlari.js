// Selçuklu Sultanları Türbesi (Konya, Alâeddin Tepesi): on köşeli kesme taş gövde, kurşun külâh, alttaki mezar katı; yanında yarım kalmış sekizgen kümbet ve Alâeddin Camii avlusu.
// Dayanak: Commons fotoğrafları (Bernard Gagnon, Dosseman, Murat Feyzifar, Haluk Comertel; CC BY / CC BY-SA), caminin harita sınırı ve Vikipedi. Ölçüler fotoğraflardan orantıyla bulundu.
// Kapı üstündeki ve cephedeki kitâbelerin metni kaynakla doğrulanamadı; yerlerine bezeme kondu.
import { renk, B, icinde } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { yum } from "./bursa-ortak.js";
import { yon, duzM, tasDuvar, profil, ag } from "./uc-kumbetler-orgu.js";
import { kusakYol } from "./hudavend-hatun-oyma.js";
import { ssMalzeme, DI, KD, hucre } from "./selcuklu-sultanlari-doku.js";
import { ssIc, ssCanli } from "./selcuklu-sultanlari-ic.js";
import { ssAvlu } from "./selcuklu-sultanlari-avlu.js";
import { ssCephe } from "./selcuklu-sultanlari-cephe.js";

const DR = Math.PI / 180, T_ = (L) => L.map((c) => renk(c));
export const kar = (c, k) => c.map((v) => v * k), kat = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
// Düzlem: a kuzey cephesi boyunca doğuya, b cepheden dışarı (kuzeye). Başlangıç, avlunun kuzeybatı köşesidir.
const EA = [0.9486, -0.3164], EB = [0.3164, 0.9486], K0 = [1.2, 56.1];
export const P = (a, b) => [K0[0] + EA[0] * a + EB[0] * b, K0[1] + EA[1] * a + EB[1] * b], ab = (x, y) => { const X = x - K0[0], Z = y - K0[1]; return [X * EA[0] + Z * EA[1], X * EB[0] + Z * EB[1]]; };
export const SS = { c1: [26.5, -22], c2: [11.6, -19], A1: 52 * DR, AP: 5.61, IC: 4.3, A2: 36 * DR, AP2: 5.59, POD: 1.15, KP: 22.6, ES: -2.1, TR: -3.6, ZEM: 1.95 };
export const C1 = P(...SS.c1), C2 = P(...SS.c2), T18 = Math.tan(18 * DR), WD = SS.AP * T18;
export const DIS = [[-12.5, -49.8], [28.9, -56.5], [73, -57.6], [69, -28.7], [58.5, 0], [37.6, 0], [7.4, 0], [7.4, 1.6], [-0.9, 1.6], [-0.9, -1]]; // yapı topluluğunun dış sınırı
export const KUM = T_(["#c2a680", "#b99b74", "#cbb18b", "#b39470", "#c6a983", "#bd9f7a", "#ae906c"]), ACIK = T_(["#d3c5aa", "#ccbc9e", "#d9ccb3", "#c8b695"]), KOYU = T_(["#8b7762", "#7c6a58", "#978370", "#6f5f50", "#a08b74"]), MOR = T_(["#927267", "#85675d", "#9b7a6e"]), GUL = T_(["#c69684", "#cda08e", "#bb8875"]), BOZ = T_(["#7a706a", "#6c635e", "#857b74", "#5f5753"]), MER = T_(["#d6d0c4", "#c8c2b6", "#ded9ce", "#beb8ac"]);

export function selcukluSultanlari(S) {
  const G = S.ham(...C1) + 2.3, AP = SS.AP, n0 = yon(SS.A1), t0 = [-n0[1], n0[0]], Q = (u, d) => [C1[0] + n0[0] * d + t0[0] * u, C1[1] + n0[1] * d + t0[1] * u], ud = (x, y) => { const X = x - C1[0], Z = y - C1[1]; return [X * t0[0] + Z * t0[1], X * n0[0] + Z * n0[1]]; };
  const M2 = (a, b) => { const X = P(a, b), n = yon(SS.A2), x = X[0] - C2[0], y = X[1] - C2[1]; return [x * -n[1] + y * n[0], x * n[0] + y * n[1]]; }, on = (u, d, N, A, k = 0) => { const s = (2 * Math.PI) / N, t = Math.atan2(-u, d), i = Math.round(t / s); return Math.hypot(u, d) * Math.cos(t - i * s) <= A + k; };
  let icte = false, sonKat = 0;
  // Dış yer: kuzeyde set duvarının altına iner, yapıların altı oyuktur (döşemeler ayrı yüzeydir)
  const kuzeyKot = (a) => (a < 0 ? -3.3 : a < 23 ? -3.3 - (a / 23) * 1.2 : a < 43 ? -4.5 - ((a - 23) / 20) * 0.75 : -5.25 - Math.min(1, (a - 43) / 16) * 0.5);
  const yer = (x, y, h) => { const [a, b] = ab(x, y); if (Math.hypot(x - C1[0], y - C1[1]) < 1.6) return G; if (icinde(DIS, a, b) || (a > -1.6 && a < 43.4 && b > -1 && b < 4.4)) { const k = b > -1.3 || (b < 0 && Math.min(a + 12.5 * (-b / 49.8), 58.5 + -b * 0.36 - a) < 1.4) || b < -54; return k ? Math.min(h, G + kuzeyKot(a)) - 0.6 : G - 7; }
    if (b > -1) { const k = 1 - yum(6, 34, b), e = 1 - yum(12, 40, Math.max(-a, a - 62)); return h + (G + kuzeyKot(a) - h) * k * e; } if (a > 50) return h + (G + kuzeyKot(60) - h) * (1 - yum(-14, -1, -b - 14)) * (1 - yum(66, 84, a)); return h; };
  // Avlu kotları; tanımsız: dış yer
  const kot = (a, b) => { if (b > 0.05) return undefined; if (a > 32.5 && b < -15.2 && b > -20.2 && a < 62) return 0.5; if (a > 38.9 && a < 57 && b > -14.4 && b < -1.7) return -0.6; if (a > 31.8 && a < 38 && b < -14.5) return b > -15.2 ? 0.25 : 0.5; if (b < -24 && a < 22 && a > 8 && b > -31) return 0.45; return b < -1.7 && b > -32.4 && a > -7 && a < 38 ? 0 : undefined; };
  const serbest = (X, Y) => { const [a, b] = ab(X, Y), [u, d] = ud(X, Y), [u2, d2] = M2(a, b);
    if (Math.abs(u) < 0.42 && d > 3.6 && d < 7.6) { icte = d < AP; sonKat = d < 5.9 ? SS.ZEM : d < 7 ? 1.5 : 0.8; return true; } if (on(u, d, 10, SS.IC - 0.3)) { sonKat = SS.ZEM; icte = true; const A = a - SS.c1[0], Z = b - SS.c1[1]; return !((A > -1.3 && A < 2.3 && Z < 2.35) || (A < -0.75 && Z < 1.15)); } icte = false;
    if (on(u, d, 10, AP + 1.15) || on(u2, d2, 8, SS.AP2 + 1.2)) return false; if (Math.hypot(a - 12, b + 6.6) < 4) return false; if (icinde(DIS, a, b)) { const k = kot(a, b); if (k === undefined) return false; if (Math.abs(a - 38.45) < 0.75 && !(b < -5.2 && b > -7.8)) return false; sonKat = k; return true; }
    if (a > -0.9 && a < 43 && b > 0 && b < 4.3) { sonKat = teras(a); return !(b < 0.4 || (a < 7.8 && b < 2)); } return undefined; };
  const teras = (a) => (a < 3 ? -2.7 : a < 5.4 ? -2.7 - ((a - 3) / 2.4) * 0.9 : a < 36.4 ? SS.TR : SS.TR - ((a - 36.4) / 6.4) * 1.55);
  const LAWN = [[-4, 5.2], [57, 5.2], [58, 20], [30, 34], [-2, 34]].map((q) => P(...q));
  const o = {
    merkez: C1, yari: 6.5, on: n0, serbest, get icKat() { return G + sonKat; }, tepe: 22.8, icMerkez: C1, G, Q, ud, T: Q, teras, dolu: [DIS.map((q) => P(...q)), [[-1.4, 0], [43.2, 0], [43.2, 4.7], [-1.4, 4.7]].map((q) => P(...q))], yer,
    sil: (b) => /Al[aâ]e?addin|Alaeddin|Alâeddin/i.test(b.ad || "") || Math.hypot(b.m[0] - 26.5, b.m[1] - 98) < 22 || (icinde(DIS, ...ab(...b.m))), alan: [["cim", LAWN]], agac: [], vakit: "sabah", bakis: { u: yon(50 * DR), e: 0.3, d: 36 }, yuru: [...P(33, -8.5), ...C1], engeller: [], icMalzeme: ssMalzeme, icCanli: (K, sahne) => ssCanli(o, S, K, sahne)
  };
  const Wz = (a, b, h) => [...P(a, b), G + h], Wq = (u, d, h) => [...Q(u, d), G + h];
  o.ziyaret = () => [
    { yol: [Wz(46, 8, 11), Wz(41, -3.2, 5.6)], bak: Wz(24.5, -21, 7), ad: "Selçuklu Sultanları Türbesi", yazi: "Alâeddin Camii'nin avlusundaki bu on köşeli kümbeti II. Kılıçarslan yaptırdı. Selçuklu hanedanının büyük kısmı burada yatar." },
    { yol: [Wq(3.4, 15.5, 1.7), Wq(1.2, 13.2, 1.7)], bak: Wq(0, 5.6, 4.6), ad: "Kapı", yazi: "Yapı iki katlıdır. Alttaki küçük kapı mezar katına açılır; iki yanındaki basamaklar sandukaların bulunduğu odanın kapısına çıkar." },
    { yol: [Wq(1.4, 12.5, 2.2), Wq(3, 11.6, 3.2)], bak: Wq(0.6, 4.6, 10.6), ad: "Yazı kuşağı", yazi: "Külâhın altındaki çinili kuşak besmeleyle başlar, Âyetü'l-Kürsî ile sürer. Kapının sağındaki yüzde Allah'ın güzel isimleri okunur." },
    { yol: [Wq(0, 8.6, 3.0), Wq(0, 5.6, 3.65), Wq(0.1, 3.75, 4.2)], bak: Wz(26.6, -23.4, 2.3), ad: "Sultanların sandukaları", yazi: "İçeride sekiz sanduka vardır. II. Kılıçarslan'ın burada yattığı bilinir; ötekilerin kime ait olduğu kesin değildir. Levhalardaki adlar yaygın kabule göredir." },
    { yol: [Wz(20.5, -7.6, 1.8), Wz(18.6, -7.4, 1.75)], bak: Wz(12.6, -15, 3.7), ad: "Yarım kalan kümbet", yazi: "Yandaki sekizgen türbenin yapımı yarım kaldı. İçinde sanduka yoktur; hangi sultan için yapıldığı da bilinmez." },
    { yol: [Wz(33, -5, 1.8), Wz(35.5, -9, 1.8)], bak: Wz(52, -19.5, 2.8), ad: "Alâeddin Camii", yazi: "Konya'nın en büyük ve en eski camisidir. Yapımı I. Mesud devrinde başladı, I. Alâeddin Keykubad'ın ilk yıllarında tamamlandı." },
    { yol: [Wz(26, 17, 1.4), Wz(23.6, 11.8, -1.3)], bak: Wz(22.4, 0, 1.5), ad: "Kuzey taç kapısı", yazi: "Kemerin çevresi ak ve boz mermerin geçmeleriyle örülüdür. Üstteki dar pencereleri kısa sütunlar ayırır. Cephedeki kitâbelerin yerine bezeme çizildi." },
    { yol: [Wz(52, 24, 5), Wz(47, 27, 7.5)], bak: Wz(25, -10, 5), ad: "Alâeddin Tepesi", yazi: "Cami, Selçuklu başkentinin iç kalesinde, bir höyüğün üstünde kuruldu. Külâhı bugün de tepenin kuzeyinden görünür." }
  ];
  o.insan = () => [[...Wz(35.5, -6.2, 0), C1, "dua", "amca"], [...Wz(34.2, -5.4, 0), C1, "dua", "hanim"], [...Wz(15.5, 3.6, SS.TR), P(23, 0), "bagli", "amca"]];
  const serp = S.serpistir; S.serpistir = function (b) { const d = serp.call(this, b); for (const t of ["cinar", "servi", "cam"]) d.agac[t] = d.agac[t].filter((q) => { const [a, e] = ab(q[0], q[1]); return !(a > -22 && a < 84 && e > -66 && e < 44) || q.ss; }); for (const [t, a, e, s] of AGAC) d.agac[t].push(Object.assign([...P(a, e), s], { ss: 1 })); return d; };
  // Kuzey çayırındaki çamlar ve budanmış ağaçlar, güneyde sık koruluk (fotoğraflara göre seyrek ve sık yerler)
  const AGAC = [["cam", 41, 14, 0.62], ["cam", 34.5, 12, 0.5], ["cam", 11, 10.5, 0.62], ["cinar", 6, 13, 0.55], ["cinar", 31, 17, 0.45], ["cinar", 15, 17, 0.42], ["cam", -4, 12, 0.7], ["cinar", -8, 4, 0.7], ["cinar", 50, 16, 0.5], ["cam", 58, 12, 0.6]]; { const r = rasgele(77); for (let k = 0; k < 46; k++) AGAC.push([r() < 0.3 ? "cam" : "cinar", -20 + k * 2.25 + r() * 1.6, -67 - r() * 9 - (k % 2) * 6, 0.8 + r() * 0.5]); for (let k = 0; k < 16; k++) AGAC.push([r() < 0.4 ? "cam" : "cinar", -20 - r() * 14, -4 - k * 3.6, 0.75 + r() * 0.5]); for (let k = 0; k < 10; k++) AGAC.push(["cinar", 80 + r() * 9, -22 - k * 4, 0.7 + r() * 0.5]); }

  o.yap = () => { for (let i = 0; i < 10; i++) yuz(i); sahanlik(); kulah(); ssIc(S, o); ssAvlu(S, o); ssCephe(S, o); for (const [ad, y] of Object.entries(S.y)) if (/^(ss|icSs)/.test(ad)) { const N = y.n; for (let i = 0; i < N.length; i += 3) if (!(Math.hypot(N[i], N[i + 1], N[i + 2]) > 0.3)) { N[i] = 0; N[i + 1] = 1; N[i + 2] = 0; } } };

  /* ================= Gövde ================= */
  const Y = (a) => S.b(a), r = rasgele(1192), ts = (L, k = 1) => kar(L[(r() * L.length) | 0], (0.93 + r() * 0.14) * k), dar = (M, yol, en, d, k, c, s) => kusakYol(Y("ssDar"), M, yol, en, d, DI[k], KD, c, s);
  const F = (i, A = AP) => { const M = duzM(C1, SS.A1 + i * 36 * DR, A, G); return (u, h, d = 0) => M(u * (1 + d / A), h, d); };
  const q4 = (ad, M, u0, u1, h0, h1, d, c, uv) => Y(ad).dort(M(u0, h0, d), M(u1, h0, d), M(u1, h1, d), M(u0, h1, d), uv || [u0 / 4, h0 / 4, u1 / 4, h0 / 4, u1 / 4, h1 / 4, u0 / 4, h1 / 4], c);
  const pn = (M, i, u0, u1, h0, h1, d, c, k = [0, 0, 1, 1]) => { const g = hucre(i); q4("ssPano", M, u0, u1, h0, h1, d, c, [...g(k[0], k[1]), ...g(k[2], k[1]), ...g(k[2], k[3]), ...g(k[0], k[3])]); };
  const ref = (M, L, D0, D1, c, k = 0.75, ad = "ssTas") => { for (let i = 1; i < L.length; i++) { const [a, b] = [L[i - 1], L[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]) / 4; Y(ad).dort(M(...a, D0), M(...b, D0), M(...b, D1), M(...a, D1), [0, 0, l, 0, l, 0.12, 0, 0.12], kar(c, k)); } };
  const blok = (M, ad, u0, u1, h0, h1, d0, d1, c) => { q4(ad, M, u0, u1, h0, h1, d1, c); for (const [a, e] of [[u0, 1], [u1, -1]]) { const z = [M(a, h0, d0), M(a, h0, d1), M(a, h1, d1), M(a, h1, d0)]; Y(ad).dort(...(e > 0 ? z : [z[1], z[0], z[3], z[2]]), [0, 0, 0.1, 0, 0.1, (h1 - h0) / 4, 0, (h1 - h0) / 4], kar(c, 0.9)); } for (const [h, k] of [[h0, 0.6], [h1, 1]]) Y(ad).dort(M(u0, h, d1), M(u1, h, d1), M(u1, h, d0), M(u0, h, d0), [0, 0, (u1 - u0) / 4, 0, (u1 - u0) / 4, 0.1, 0, 0.1], kar(c, k)); };
  Object.assign(o, { r, ts, q4, pn, ref, blok, dar, Y, Wz });
  const H = [-0.4, 0.15, 0.55]; for (let k = 1; k <= 10; k++) H.push(0.55 + k * 0.29); H.push(3.66); for (let k = 1; k <= 8; k++) H.push(3.66 + k * 0.31); H.push(6.35); for (let k = 1; k <= 15; k++) H.push(6.35 + k * 0.31); H.push(11.27); const HS1 = H.indexOf(3.66) - 1, HS2 = H.indexOf(6.35) - 1, PK = 0.34; // sıralar 0.3 m; PK üst pencerenin düzeltmesi
  const g2 = (x, y) => { const f = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); }, i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b); return (f(i, j) * (1 - u) + f(i + 1, j) * u) * (1 - v) + (f(i, j + 1) * (1 - u) + f(i + 1, j + 1) * u) * v; };
  function yuz(i) {
    const M = F(i), w = WD, kapi = i === 0, NI = 1.1, SP = 4.5, kem = (R) => (u) => SP + 0.12 + Math.sqrt(Math.max(0, R * R - u * u)), dl = [];
    if (kapi) dl.push({ u0: -NI, u1: NI, alt: -9, ust: kem(NI) }, { u0: -0.52, u1: 0.52, alt: 6.65 - PK, ust: () => 8.3 - PK }); if (i === 8) dl.push({ u0: -0.32, u1: 0.32, alt: 6.85, ust: () => 8.75 }); if (i === 4) dl.push({ u0: -0.45, u1: 0.45, alt: 2.9, ust: () => 3.9 });
    tasDuvar(Y("ssTas"), M, H, () => [-w, w], { r, en: [0.38, 0.92], g: 0.0022, gu: 0.0025, dd: 0.012, kal: (j, z) => z() * 0.007, delik: dl, renk: (j, z, u, h) => {
      if (j === HS1 || j === HS2) return kat(ts(MOR), ts(KUM), j === HS1 ? 0.6 : 0.38); const n = g2(i * 7.3 + u * 0.55 + 3, h * 0.42), y = g2(i * 3.1 + u * 0.8 + 40, h * 0.7 + 9), koyu = Math.max(0, 1 - h / 4.6), yan = i === 9 || i === 8 ? 0.13 : 0; if (h > 9.6 && z() < 0.07 + yan * 0.6) return ts(GUL); if (y > 0.7 - (h > 7 && h < 10 ? 0.06 : 0) - yan * 0.3) return ts(ACIK, h < 3 ? 0.86 : 1); if (z() < koyu * 0.75 + (n - 0.55) * 0.7) return ts(KOYU, 0.9 + 0.14 * z()); if (h < 1.4 && z() < 0.6) return ts(KOYU, 0.8); return ts(KUM, h < 5 ? 0.93 : 1.02); } });
    // Silinmiş taş yazı kuşağı, çinili kuşak, saçak silmesi
    if (![5, 6].includes(i)) { const e = [[-w, w], [-w, w * 0.7], [-w * 0.6, w], [-w, w], [-w, w], [0, 0], [0, 0], [-w, 0.3], [-w * 0.2, w], [-w, -w * 0.4]][i]; dar(M, [[e[0], 10.78], [e[1], 10.78]], 0.21, 0.006, "ssDal", ts(KUM, 1.05), { s0: i * 0.9 }); }
    { const s = i % 2, t = 4 - (i >> 1); q4("ssYazi", M, -w, w, 11.26, 11.5, 0.006, B, [s / 2 + 0.0005, t / 5 + 0.004, s / 2 + 0.4995, t / 5 + 0.004, s / 2 + 0.4995, (t + 1) / 5 - 0.004, s / 2 + 0.0005, (t + 1) / 5 - 0.004]); }
    tasDuvar(Y("ssTas"), M, [11.5, 11.64], () => [-w, w], { r, en: [0.5, 1], g: 0.002, dd: 0.01, renk: (j, z) => (z() < 0.2 ? ts(GUL) : ts(ACIK)) }); profil(Y("ssTas"), M, [[-w, 11.62], [w, 11.62]], [[0, 0, 0.6], [0.01, 0.06, 0.8], [0.07, 0.07, 1], [0.1, 0.14, 0.9], [0.17, 0.2, 1.05], [0.24, 0.21, 1.05], [0.25, -0.1, 0.8]], ts(ACIK, 0.97));
    if (kapi) nis(M, NI, SP, kem, (u, h, z = 0) => M(u, h - PK, z));
    if (i === 8) { cerceve(M, 0.42, 6.7, 8.9, 3); q4("ssTas", M, -0.32, 0.32, 7.95, 8.75, -0.14, ts(KUM)); q4("ssTas", M, -0.32, 0.32, 6.85, 7.3, -0.14, ts(ACIK)); for (const s of [-1, 1]) q4("ssTas", M, s > 0 ? 0.15 : -0.32, s > 0 ? 0.32 : -0.15, 7.3, 7.95, -0.14, ts(KUM)); ref(M, [[-0.15, 7.3], [0.15, 7.3], [0.15, 7.95], [-0.15, 7.95], [-0.15, 7.3]], -0.9, -0.14, KUM[1], 0.55); q4("ssKara", M, -0.2, 0.2, 7.2, 8, -0.9, B); dar(M, [[0.21, 7.3], [0.21, 8.5]], 0.06, -0.13, "ssYumurta", ts(KUM)); }
    if (i === 4) { cerceve(M, 0.6, 2.8, 4.05, 2); ref(M, [[-0.45, 2.9], [0.45, 2.9], [0.45, 3.9], [-0.45, 3.9], [-0.45, 2.9]], SS.IC - AP, 0, KOYU[0], 0.7); }
    if (i === 9) { const L = [[-0.32, 1.95], [0.32, 1.95], [0.32, 2.78], [0.2, 2.86], [0.12, 2.98], [0, 3.04], [-0.12, 2.98], [-0.2, 2.86], [-0.32, 2.78]], g = L.map(([u, h]) => M(u, h, 0.05)); for (let k = 1; k + 1 < g.length; k++) Y("ssKara").dort(g[0], g[k], g[k + 1], g[k + 1], [0, 0, 1, 0, 1, 1, 1, 1], B); profil(Y("ssDemir"), M, L, [[0.02, 0.05], [0.0, 0.065], [-0.015, 0.05], [-0.02, 0]], B, { kapali: true }); } // siyah mermer levha: yazısı okunamadı, boş bırakıldı
  }
  // İç içe silmeli pencere çerçevesi
  function cerceve(M, W, h0, h1, n) { for (let k = 0; k < n; k++) { const e = k * 0.1, L = [[W - e, h0 + e], [W - e, h1 - e], [-W + e, h1 - e], [-W + e, h0 + e]]; profil(Y("ssTas"), M, L, [[0, -0.05, 0.6], [0, 0.07 - k * 0.055, 0.9], [0.02, 0.085 - k * 0.055, 1.05], [0.055, 0.085 - k * 0.055, 1], [0.09, 0.03 - k * 0.055, 0.75], [0.1, -0.02 - k * 0.055, 0.6]], ts(k % 2 ? KUM : ACIK, 0.95), { kapali: true }); } blok(M, "ssTas", -W - 0.1, W + 0.1, h0 - 0.09, h0 + 0.01, -0.02, 0.15, ts(KUM)); }

  /* ================= Kapı nişi ve üst pencere ================= */
  function nis(M, NI, SP, kem, U) {
    const D = -0.55, f = kem(NI), yay = (R, n = 26) => Array.from({ length: n + 1 }, (_, k) => { const t = (k / n) * Math.PI; return [R * Math.cos(t), SP + 0.12 + R * Math.sin(t)]; }), I = (u, h, d = 0) => M(u, h > 4.1 ? h - 0.24 : h, D + d), g = 0.55, ks = (u) => { const x = Math.abs(u); return x < 0.2 ? 4.02 : 3.62 + 0.33 * Math.sqrt(Math.max(0, 1 - (x / g) ** 2)); };
    ref(M, [[NI, 1.5], [NI, SP + 0.12]], D, 0, KUM[1], 0.8); ref(M, [[-NI, SP + 0.12], [-NI, 1.5]], D, 0, KUM[1], 0.8); { const L = yay(NI, 13); for (let k = 1; k < L.length; k++) ref(M, [L[k - 1], L[k]], D, 0, ts(k % 3 ? KUM : MOR), 0.78); }
    tasDuvar(Y("ssTas"), I, [1.5, 1.95, 2.35, 2.75, 3.15, 3.55, 3.95, 4.35, 4.62, 5.05, 5.55, 6.02], () => [-NI, NI], { r, en: [0.35, 0.8], g: 0.002, dd: 0.008, delik: [{ u0: -g, u1: g, alt: 1.95, ust: ks }], renk: () => ts(r() < 0.25 ? ACIK : KUM, 0.95) }); void f;
    // Büyük kemer silmesi ve üzengi taşları
    profil(Y("ssTas"), M, yay(NI + 0.27), [[0.27, 0, 0.7], [0.25, 0.05, 0.9], [0.15, 0.07, 1.05], [0.12, 0.03, 0.7], [0.07, 0.09, 1.05], [-0.0, 0.1, 1.05], [-0.03, 0, 0.6]].map(([e, d, c]) => [e, d, c]), ts(ACIK, 0.93));
    for (const e of [-1, 1]) { const a = e > 0 ? NI - 0.06 : -NI - 0.5, b = e > 0 ? NI + 0.5 : -NI + 0.06; blok(M, "ssTas", a, b, SP - 0.16, SP - 0.08, D, 0.07, ts(KUM)); blok(M, "ssTas", a - 0.02, b + 0.02, SP - 0.08, SP + 0.12, D, 0.14, ts(ACIK, 0.92)); }
    // Kapı çerçevesi: sütunceler, basık kemer, geçme kuşak, levha
    ref(I, [[g, 1.95], [g, ks(g)], ...Array.from({ length: 11 }, (_, k) => { const u = g - (k + 0.5) * (g / 5.5); return [u, ks(u)]; }), [-g, ks(-g)], [-g, 1.95]], SS.IC - AP - D, 0, KUM[3], 0.6); Y("ssTas").dort(I(-g, 1.95, 0.05), I(g, 1.95, 0.05), I(g, 1.95, -0.8), I(-g, 1.95, -0.8), [0, 0, 0.3, 0, 0.3, 0.2, 0, 0.2], ts(BOZ, 1.3));
    { const K = [[g + 0.02, 3.5], [g + 0.02, 3.62]]; for (let k = 1; k <= 6; k++) { const t = (k / 6) * 1.2; K.push([0.24 + (g - 0.22) * Math.cos(t), 3.62 + 0.36 * Math.sin(t)]); } K.push([0.22, 3.98], [0.22, 4.06]); profil(Y("ssTas"), I, [...K, ...K.slice().reverse().map(([u, h]) => [-u, h])], [[0.02, 0, 0.6], [0, 0.06, 1], [-0.05, 0.07, 1.05], [-0.07, 0.03, 0.7], [-0.13, 0.09, 1.05], [-0.18, 0.08], [-0.2, 0, 0.6]], ts(ACIK, 0.95)); }
    for (const e of [-1, 1]) { const c = (x) => { const p = I(e * x, 0, 0.05); return [p[0], p[1]]; }; for (const [x, q] of [[0.64, 0.055], [0.77, 0.045]]) S.torna("ssTas", c(x), [[q * 1.35, G + 1.95], [q * 1.35, G + 2.1], [q, G + 2.16], [q, G + 3.24], [q * 1.4, G + 3.3]], 12, ts(KUM)); const a = e > 0 ? 0.55 : -0.9, b = e > 0 ? 0.9 : -0.55; blok(I, "ssTas", a, b, 3.28, 3.36, 0, 0.11, ts(KUM)); blok(I, "ssTas", a - 0.02, b + 0.02, 3.36, 3.5, 0, 0.16, ts(ACIK, 0.93)); dar(I, [[e * 1.0, 1.95], [e * 1.0, 4.52]], e * 0.15, 0.006, "gecme", ts(KUM, 1.1)); }
    dar(I, [[1.0, 4.52], [-1.0, 4.52]], 0.15, 0.006, "gecme", ts(KUM, 1.1)); pn(I, 0, -0.47, 0.47, 4.66, 5.5, 0.012, ts(ACIK, 0.95), [0, 0.04, 1, 0.96]); profil(Y("ssTas"), I, [[0.49, 4.64], [0.49, 5.52], [-0.49, 5.52], [-0.49, 4.64]], [[0, 0.012], [-0.01, 0.035], [-0.04, 0.03], [-0.05, 0, 0.6]], ts(ACIK), { kapali: true });
    // Açık duran demir parmaklık
    { const X = (t, h) => { const q = Math.PI * 0.47; return I(-g + Math.cos(q) * t, h, 0.03 + Math.sin(q) * t); }, w = 0.86; for (let k = 0; k <= 8; k++) cubuk(S, "ssDemir", X((k * w) / 8, 2.0), X((k * w) / 8, 3.55 + 0.25 * Math.sin((k / 8) * 1.6)), 0.009, B, 5); for (let k = 0; k <= 8; k++) cubuk(S, "ssDemir", X(0, 2.0 + k * 0.19), X(w, 2.0 + k * 0.19), 0.009, B, 5); }
    // Üst pencere, konsollar
    cerceve(U, 0.62, 6.62, 8.38, 3); { const d = -0.13; q4("ssTas", U, -0.52, 0.52, 7.86, 8.3, d, ts(KUM)); dar(U, [[0.32, 7.97], [-0.32, 7.97]], 0.16, d + 0.01, "ssDal", ts(ACIK)); q4("ssTas", U, -0.52, 0.52, 6.65, 7.2, d, ts(KUM)); for (const e of [-1, 1]) q4("ssTas", U, e > 0 ? 0.2 : -0.52, e > 0 ? 0.52 : -0.2, 7.2, 7.86, d, ts(KUM)); ref(U, [[-0.2, 7.2], [0.2, 7.2], [0.2, 7.86], [-0.2, 7.86], [-0.2, 7.2]], -0.9, d, KUM[1], 0.55); q4("ssKara", U, -0.3, 0.3, 7.1, 7.95, -0.9, B); profil(Y("ssTas"), U, [[0.32, 7.16], [0.32, 7.6], [0.2, 7.78], [0.12, 7.78], [0.12, 7.84], [-0.12, 7.84], [-0.12, 7.78], [-0.2, 7.78], [-0.32, 7.6], [-0.32, 7.16]], [[0, d], [0, d + 0.04], [0.06, d + 0.04], [0.08, d, 0.6]], ts(ACIK)); cubuk(S, "ssDemir", U(0, 7.2, -0.2), U(0, 7.86, -0.2), 0.012, B, 5); }
    for (const u of [-1.56, -0.82, 0, 0.78, 1.56]) { blok(U, "ssTas", u - 0.1, u + 0.1, 8.86, 9.05, 0, 0.3, ts(ACIK, 0.93)); blok(U, "ssTas", u - 0.085, u + 0.085, 8.68, 8.86, 0, 0.2, ts(KUM)); blok(U, "ssTas", u - 0.075, u + 0.075, 8.52, 8.68, 0, 0.1, ts(KOYU, 1.1)); }
    for (const [u, h] of [[1.05, 7.35], [0.1, 6.85]]) cubuk(S, "ssDemir", U(u, h, 0), U(u, h - 0.12, 0.12), 0.015, B, 5);
  }

  /* ================= Sahanlık, basamaklar, mermer setler ================= */
  function sahanlik() {
    const M = F(0), K = 1.35, z = () => ts(BOZ, 1.25), u8 = [-0.52, 0.52]; void u8;
    tasDuvar(Y("ssTas"), (u, h, d) => M(u, h, K + d), [-0.1, 0.3, 0.7, 1.1, 1.42], () => [-0.95, 0.95], { r, en: [0.3, 0.6], g: 0.003, dd: 0.01, delik: [{ u0: -0.5, u1: 0.5, alt: -9, ust: () => 1.36 }], renk: z }); blok(M, "ssTas", -1.0, 1.0, 1.4, 1.52, -0.1, K + 0.06, ts(MOR, 1.15)); blok(M, "ssTas", -1.0, 1.0, 1.52, 1.72, -0.55, 0.42, z()); blok(M, "ssTas", -0.95, 0.95, 1.72, 1.95, -0.55, 0.02, z());
    ref(M, [[0.5, 0], [0.5, 1.36], [-0.5, 1.36], [-0.5, 0]], K - 0.45, K, BOZ[0], 0.8); q4("ssDemir", M, -0.5, 0.5, 0, 1.36, K - 0.4, renk("#2c4a3a")); cubuk(S, "ssDemir", M(0, 0, K - 0.38), M(0, 1.36, K - 0.38), 0.02, B, 5);
    for (const e of [-1, 1]) for (let k = 0; k < 4; k++) { const a = 0.95 + k * 0.29, b = a + 0.3, h = 1.2 - k * 0.3; blok(M, "ssTas", e > 0 ? a : -b, e > 0 ? b : -a, -0.1, h, -0.3, K - 0.02 * k, z()); }
    // Gövdeyi saran mermer kaplı set
    const X = 0.95; for (const i of [1, 2, 3, 7, 8, 9]) { const N = F(i), w = (AP + X) * T18, h = i === 1 || i === 2 ? 0.75 : 0.95; tasDuvar(Y("ssMermer"), (u, y, d) => N(u / (1 + X / AP), y, X + d), [-0.2, h - 0.12], () => [-w, w], { r, en: [0.55, 0.62], g: 0.002, dd: 0.006, renk: () => ts(MER, 0.96) }); Y("ssMermer").dort(N(-WD, h, X + 0.06), N(WD, h, X + 0.06), N(WD, h, -0.05), N(-WD, h, -0.05), [0, 0, 1, 0, 1, 0.25, 0, 0.25], ts(MER, 1.02)); q4("ssMermer", N, -WD, WD, h - 0.12, h, X + 0.06, ts(MER)); Y("ssMermer").dort(N(-WD, h - 0.12, X), N(WD, h - 0.12, X), N(WD, h - 0.12, X + 0.06), N(-WD, h - 0.12, X + 0.06), [0, 0, 1, 0, 1, 0.02, 0, 0.02], kar(MER[0], 0.6)); }
    for (const [i, e] of [[9, -1], [1, 1], [3, -1], [7, 1]]) { const N = F(i), h = i < 3 ? 0.75 : 0.95, u = i === 9 || i === 3 ? (i === 9 ? -WD : -WD) : WD; void e; const s = [N(u, -0.2, -0.05), N(u, -0.2, X), N(u, h, X), N(u, h, -0.05)]; Y("ssMermer").dort(...s, [0, 0, 0.25, 0, 0.25, 0.3, 0, 0.3], ts(MER, 0.9)); }
  }

  /* ================= Kurşun külâh ================= */
  function kulah() {
    const AK = AP + 0.36, H0 = 11.88, HK = 10.75, BO = Math.hypot(AK, HK), cs = HK / BO, sn = AK / BO, gen = (s) => AK * T18 * Math.max(0, 1 - s / BO), KR = T_(["#9aa7ac", "#94a2a8", "#a1adb1", "#909da4", "#a8b2b5"]);
    for (let i = 0; i < 10; i++) { const a = SS.A1 + i * 36 * DR, n = yon(a), t = [-n[1], n[0]], M = (u, s, d = 0) => { const q = AK * (1 - s / BO) + d * cs; return [C1[0] + n[0] * q + t[0] * u, C1[1] + n[1] * q + t[1] * u, G + H0 + s * cs + d * sn]; };
      const sr = 10, U = [-2.1, -0.98, 0, 0.98, 2.1]; for (let j = 0; j < sr; j++) { const s0 = (BO * j) / sr, s1 = (BO * (j + 1)) / sr, g0 = gen(s0), g1 = gen(s1), k = (v, g) => Math.max(-g, Math.min(g, v)); for (let e = 1; e < 5; e++) { const a0 = k(U[e - 1], g0), b0 = k(U[e], g0), b1 = k(U[e], g1), a1 = k(U[e - 1], g1); if (b0 - a0 < 0.01) continue; const c = ts(KR, 0.97), b = 0.012 * r(); Y("ssKursun").dort(M(a0, s0, b), M(b0, s0, b), M(b1, s1, 0.004), M(a1, s1, 0.004), [a0 / 4, s0 / 4, b0 / 4, s0 / 4, b1 / 4, s1 / 4, a1 / 4, s1 / 4], c); } if (j) cubuk(S, "ssKursun", M(-g0, s0, 0.008), M(g0, s0, 0.008), 0.014, KR[1], 4); }
      for (const u of U.slice(1, 4)) { const s = BO * (1 - Math.abs(u) / (AK * T18)) - 0.1; cubuk(S, "ssKursun", M(u, 0, 0.012), M(u, s, 0.012), 0.018, KR[3], 5); } cubuk(S, "ssKursun", M(gen(0), 0, 0.0), M(0, BO - 0.02, 0.0), 0.03, KR[1], 5);
      Y("ssKursun").dort(M(-gen(0), 0, 0), M(-gen(0), -0.09, 0), M(gen(0), -0.09, 0), M(gen(0), 0, 0), [0, 0, 0, 0.1, 1, 0.1, 1, 0], KR[1]); Y("ssTas").dort(M(-gen(0), -0.09, 0), M(gen(0), -0.09, 0), M(WD, 0, -0.5), M(-WD, 0, -0.5), [0, 0, 1, 0, 1, 0.1, 0, 0.1], KOYU[2]); }
    S.torna("ssKursun", C1, [[0.14, G + H0 + HK - 0.2], [0.09, G + H0 + HK], [0.13, G + H0 + HK + 0.12], [0.05, G + H0 + HK + 0.2], [0.02, G + H0 + HK + 0.5], [0, G + H0 + HK + 0.52]], 10, KR[1]);
  }
  void ag; return o;
}
