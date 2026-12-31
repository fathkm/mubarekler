// BURMALI MİNARE CAMİİ ve bitişik kümbeti, Amasya: kesme taş kuzey cephesi, taç kapı, yivleri dolanan minare, sekizgen kümbet, üç kubbe.
// Dayanak: OpenStreetMap sınırı ile Commons'taki 2006-2026 fotoğrafları (Dosseman ve diğerleri). 2026 onarımından sonraki hâl yapıldı; yükseklikler fotoğraftan oranlandı.
// K(a, b): a kümbet yönü (doğu), b giriş yönü (kuzey). h: avludan metre.
import * as THREE from "three";
import { renk, B } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { yum, dortN, cokTorna } from "./bursa-ortak.js";
import { tasDuvar, profil, ag } from "./uc-kumbetler-orgu.js";
import { gozler, kusakYol } from "./hudavend-hatun-oyma.js";
import { arac, kar, PI2, kemerN, kemerF, ofs } from "./burmali-minare-ortak.js";
import { bmMalzeme, GA, GB, HY, HC, KAT, KB, MN, Q, PA, PB, IA, IB, GOZ, R, LV, SR } from "./burmali-minare-doku.js";
import { bmIc, bmCanli } from "./burmali-minare-ic.js";
import { bmCevre, TR } from "./burmali-minare-cevre.js";
import { sokakK, agacKoy, caliKoy } from "./cevre-k.js";

const BR = [0.93, 0.87, 0.8]; // minare taşı: caminin taşından koyu ve esmer
const PI = Math.PI, UX = 0.9145, UY = 0.4046, CX = -53.55, CY = -101.9, T8 = Math.tan(PI / 8), PO = 0.35; // PO: taç kapı bloğunun çıkıntısı
export function burmaliMinare(S, odak) {
  const kay = S.t?.kay || [0, 0], O = [CX - kay[0], CY - kay[1]], K = (a, b) => [O[0] + a * UX - b * UY, O[1] + a * UY + b * UX], ab = (x, y) => { const X = x - O[0], Y = y - O[1]; return [X * UX + Y * UY, -X * UY + Y * UX]; }, U = [UX, UY], V = [-UY, UX];
  S.v = { ...S.v, minare: S.v.minare.filter(([x, y]) => Math.hypot(x - O[0], y - O[1]) > 30) }; // haritadaki minare noktası bu minarenin kendisi, ikinci kez çizilmesin
  const g = S.ham(...K(0, 15)), r = rasgele(1242), P = arac(S, { K, U, g, r, n: { tas: "bmTas", silme: "bmSilme", demir: "bmDemir", ahsap: "bmKapi" }, pal: R.tas, koyu: R.koyu, derz: R.derz, sira: 0.32 }), { cep, Y, sec, w, dk, DZ, it, kut, kutK, orgu, yan, levha, yuzN, cerc, KV, izgara } = P;
  const wi = (a, b, h) => w(a, b, KAT + h), ic = (a, b, q, d = 0) => a > q[0] - d && a < q[1] + d && b > q[2] - d && b < q[3] + d;
  // Arazi: avlu düz, doğudaki çimlik set dört basamak yukarıda
  const zemin = (a, b) => (a > GA - 0.5 && b < TR.b ? TR.h : 0), yer = (x, y, h) => { if (Math.abs(x) > 110 || Math.abs(y) > 110) return h; const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, -24 - a, a - 17), Math.max(0, -19 - b, b - 20)); return d > 26 ? h : g + zemin(a, b) + (h - g - zemin(a, b)) * yum(0, 26, d); };
  let kat = g; const serbest = (x, y) => {
    const [a, b] = ab(x, y); kat = S.h(x, y); if (a < -27 || a > 20 || b < -22 || b > 22) return;
    if (Math.abs(a) < 0.72 && b > IB - 0.6 && b < GB + PO + 0.15) { kat = g + KAT; return true; }
    if (Math.abs(a) < IA - 0.35 && Math.abs(b) < IB - 0.35) {
      kat = g + KAT; for (const s of [-1, 1]) for (const t of [-1, 1]) if (ic(a, b, [s * 3.9 - PA / 2, s * 3.9 + PA / 2, t * 3.95 - PB / 2, t * 3.95 + PB / 2], 0.3)) return false;
      if (b > IB - 1.35 && a > 3.75) { kat = g + KAT + Math.min(1.9, Math.max(0, Math.ceil((a - 3.85) / 0.22) * 0.211)); return true; }
      if (ic(a, b, [3.9, IA, -3.6, 3.4], 0.3) || ic(a, b, [-5.8, -4.8, -IB, -7.7], 0.3) || ic(a, b, [3.2, 5.3, -6.3, -3.2], 0.25)) return false; return true;
    }
    if (ic(a, b, [-GA, GA, -GB, GB], 0.4) || ic(a, b, [KB.a - 2.95, KB.a + 2.95, 12.2, KB.b + 2.95], 0.4) || ic(a, b, [MN.a - 1.95, MN.a + 1.95, 12.4, MN.b + 1.95], 0.4) || ic(a, b, [-2.35, 2.35, 12, GB + PO], 0.3)) return false;
    if (a > GA && a < TR.a && b > TR.b - 0.2 && b < TR.b + TR.n * 0.36) { kat = g + Math.max(0, Math.ceil((TR.b + TR.n * 0.36 - b) / 0.36)) * (TR.h / TR.n); return true; }
    if (a >= TR.a - 0.3 && Math.abs(b - TR.b) < 0.45) return false;
  };
  const o = {
    g, K, ab, U, V, w, wi, r, P, serbest, yer, get icKat() { return kat; }, T: (a, b) => K(a, b), merkez: K(0, 5), yari: 15, on: V, tepe: 27, vakit: "ogle", duz: [30, 52], hedefKay: K(-1.6, 9.5), icMerkez: K(0, 0),
    dolu: [dk(-GA, GA, -GB, GB), dk(KB.a - 2.95, KB.a + 2.95, 12.2, KB.b + 2.95), dk(MN.a - 1.95, MN.a + 1.95, 12.4, MN.b + 1.95)], engeller: [], sil: (b) => /burmal/i.test(b.ad || "") || Math.hypot(b.m[0] - O[0], b.m[1] - O[1]) < 9 || Math.hypot(b.m[0] - K(KB.a, KB.b)[0], b.m[1] - K(KB.a, KB.b)[1]) < 4,
    alan: [["tasZ", dk(-22, 15.5, 12, 20.2)], ["tasZ", dk(-22, -GA, -17, 12.5)], ["tasZ", dk(GA, 13, -17, 12.5)], ["cim", dk(13, 19, -17, TR.b)]],
    agac: [["cam", 15.4, 3.4, 1.05], ["cam", 16.4, -4.5, 0.9], ["cinar", -17.5, -16.5, 0.95], ["cinar", -24, -2, 0.85], ["cinar", -23, -13, 0.8], ["cinar", 14.6, -12.5, 0.75], ["servi", 17.6, 9.2, 0.5], ["cinar", 4, -19.5, 0.7], ["cinar", -9, -20.5, 0.75]].map(([t, a, b, k]) => [t, ...K(a, b), k]),
    bakis: { u: [K(-0.66, 0.75)[0] - K(0, 0)[0], K(-0.66, 0.75)[1] - K(0, 0)[1]], e: 0.03, d: 47 }, yuru: [...K(-1, 21), ...K(0, 13)], icMalzeme: () => bmMalzeme(cep), icCanli: (Z, sahne) => bmCanli(o, S, Z, sahne)
  };
  o.ziyaret = () => [
    { yol: [w(-7, 25, 4), w(-1.2, 24.6, 1.75)], bak: w(-1.2, 12.5, 5.4), ad: "Burmalı Minare Camii", yazi: "Selçuklu sultanı II. Gıyâseddin Keyhusrev devrinde, 1237-1247 yılları arasında yapıldı. Kurucuları emir Ferruh bin Selçuk ile hazinedar olan kardeşi Yusuf'tur." },
    { yol: [w(-1.6, 18.2, 1.75), w(-0.8, 17.8, 1.72)], bak: w(0, 12.4, 3.1), ad: "Taç kapı", yazi: "Düzgün kesme taştan yapılmış kapının iki yanında ince geçme örgülü şeritler uzanır. Kemerin içindeki mermer kitabenin ortasına küçük bir pencere açılmıştır." },
    { yol: [w(-2.2, 19.4, 1.8)], bak: w(MN.a, MN.b, 11.4), ad: "Burmalı minare", yazi: "Camiye adını veren minarede kalın taş yivler gövdeyi dolanarak yükselir. Minare, 1730 yangınından sonraki onarımda yapılmıştır." },
    { yol: [w(0, 16.4, 1.7), wi(0, 12.6, 1.62), wi(0, 9.2, 1.62), wi(0.5, 5.2, 1.65)], bak: wi(-0.3, -11, 3.0), ad: "Caminin içi", yazi: "Dört kalın ayak içeriyi üç sahna ayırır. Orta sahnı arka arkaya üç kubbe örter. Yapı 1590 depreminde, 1602 ve 1730 yangınlarında zarar görmüş, her seferinde onarılmıştır." },
    { yol: [wi(0.9, -1.2, 1.65), wi(0.5, -5.6, 1.62)], bak: wi(-0.7, -11.1, 1.95), ad: "Mihrap", yazi: "Mihrabı turkuaz çiniler çevreler. İki yanındaki yuvarlak levhalarda Allah ve Muhammed yazılıdır." },
    { yol: [wi(0, -1.2, 1.65), wi(0.4, 5.6, 1.65), wi(2.1, 8.6, 1.65)], bak: wi(6.0, 11, 2.7), ad: "Kümbete çıkan kapı", yazi: "Köşedeki basamaklar bitişik türbenin üst katına çıkar. Bu kat 1734-1735'te kütüphane yapılmıştır. İçeriyi gösteren serbest bir fotoğraf bulamadığımız için ziyaret bu kapıda biter." },
    { yol: [wi(0.6, 6.4, 1.65), wi(0, 9.6, 1.62), wi(0, 12.6, 1.65), w(0.4, 16.4, 1.7), w(-0.8, 23.6, 1.8)], bak: w(KB.a - 0.8, KB.b, 4.6), ad: "Bitişik kümbet", yazi: "Kare kaidenin köşeleri kesilerek sekizgen gövdeye geçilir. Üstünü taş bir piramit külah örter. Altında beşik tonozlu bir mezar odası vardır." }
  ];
  o.insan = () => [[...K(-1.1, -7.7), g + KAT, K(-0.3, -11), "bagli", cep ? "ceketli" : "amca", 1], [...K(-2.3, 1.4), g + KAT, K(-1.6, -11), "dua", "genc", 1], [...K(3.9, 21.3), g, K(5.8, 15), "dua", "hanim"]];
  Object.assign(o, { yatir, mukNis });

  // Yatırılmış yüzey: alt kenarı p-q, üst kenarının ortası t; u sağa, s yüzey boyunca yukarı
  function yatir(A, C, t) { const l = Math.hypot(C[0] - A[0], C[1] - A[1]), d = [(C[0] - A[0]) / l, (C[1] - A[1]) / l, 0], m = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2, A[2]], e = [t[0] - m[0], t[1] - m[1], t[2] - m[2]], L = Math.hypot(...e), s = e.map((v) => v / L), n = [d[1] * s[2], -d[0] * s[2], d[0] * s[1] - d[1] * s[0]], M = (u, h, z = 0) => [0, 1, 2].map((i) => m[i] + d[i] * u + s[i] * h + n[i] * z); M.l = l; M.L = L; return M; }
  // Kademeli mukarnas nişi: sıraları yukarı doğru daralır. W: sıraların yarı eni
  function mukNis(ad, M, x0, h0, W, D, rh, zb, c, en = 0.24) { for (let k = 0; k + 1 < W.length; k++) { const a = W[k], q = (D * a) / W[0], L = PI * (a + q) * 0.5, N = (u, h, d) => { const t = PI * (0.5 + u / L); return M(x0 - (a - d) * Math.cos(t), h, zb - Math.max(0, q - d * (q / a)) * Math.sin(t)); }; gozler(ag, Y(ad), N, -L / 2, L / 2, en, h0 + k * rh, h0 + (k + 1) * rh, 0, a - W[k + 1], c, { n: cep ? 7 : 10, m: cep ? 5 : 7, ek: 0.035 }); } }
  // Köşeleri üçgen kesilen kaide: karesi q yarı enli, üstte sekizgen
  function kaide(c, q, h0, H, top, pal, ton, atla = []) {
    const L = [[c[0] - q, c[1] - q], [c[0] + q, c[1] - q], [c[0] + q, c[1] + q], [c[0] - q, c[1] + q]], hy = (h) => q - (q - top) * Math.max(0, Math.min(1, (h - h0) / (H - h0)));
    L.forEach((p, i) => { if (atla.includes(i)) return; orgu(DZ(p, L[(i + 1) % 4]), [-0.4, h0, H], (h) => [-hy(h), hy(h)], [], { p: pal, ton, kaba: 0.02, kirli: 0.2 }); });
    L.forEach((p, i) => { const sx = Math.sign(p[0] - c[0]), sy = Math.sign(p[1] - c[1]), A = w(p[0], p[1], h0), e1 = [c[0] + sx * q, c[1] + sy * top], e2 = [c[0] + sx * top, c[1] + sy * q], [f, s] = sx * sy > 0 ? [e1, e2] : [e2, e1], F = K(...f), G = K(...s), d = [G[0] - F[0], G[1] - F[1]], l = Math.hypot(...d), M = yatir([A[0] - d[0] / 2, A[1] - d[1] / 2, A[2]], [A[0] + d[0] / 2, A[1] + d[1] / 2, A[2]], [(F[0] + G[0]) / 2, (F[1] + G[1]) / 2, g + H]); M.at = () => [0, 0]; tasDuvar(Y("bmTas"), M, P.sirala([0, M.L]), (h) => [(-l / 2) * (h / M.L) - 1e-3, (l / 2) * (h / M.L) + 1e-3], { r, en: [0.45, 0.9], g: 0.0035, dd: 0.011, derz: R.derz, renk: (j, z) => kar(sec(pal, z), ton * (0.94 + z() * 0.14)) }); });
  }

  const rozet = (M, x, h, q, k = 0, z = 0.012, c = R.tas[2]) => yuzNk(M, x, h, q, k, z, c);
  function yuzNk(M, x, h, q, k, z, c) { const y = Y("bmLevha"), n = 28, s = y.p.length / 3, nn = [M.n[0], 0, -M.n[1]]; y.v(...M(x, h, z), nn, (k + 0.5) / 4, 0.5, c); for (let i = 0; i <= n; i++) { const t = (i / n) * PI2; y.v(...M(x + q * Math.cos(t), h + q * Math.sin(t), z), nn, (k + 0.5 + 0.47 * Math.cos(t)) / 4, 0.5 + 0.47 * Math.sin(t), c); if (i) y.i.push(s, s + i, s + i + 1); } }
  // Dikdörtgen demirli pencere: taş çerçeve, ahşap doğrama
  function pencere(M, x, h, en, boy, { der = 0.3, ah = renk("#b0672c"), sove = 1 } = {}) { const a = x - en / 2, b = x + en / 2, t = h + boy; yan("bmTas", M, [[a, h], [b, h], [b, t], [a, t], [a, h]], 0, -der, kar(R.tas[1], 0.8)); levha("bmCam", M, a, b, h, t, -der + 0.02); for (const e of [a + 0.03, x, b - 0.03]) kut("bmKapi", M, e, h, 0.055, boy, -der + 0.02, -der + 0.08, ah); for (const e of [h, t - 0.055]) kut("bmKapi", M, x, e, en, 0.055, -der + 0.02, -der + 0.08, ah); izgara(M, x, h, en, boy, -0.07, { ara: 0.13, q: 0.011 }); if (sove) cerc(M, [[a, h], [a, t], [b, t], [b, h], [a, h]], [[0, 0, 0.7], [0, 0.012, 0.95], [0.06, 0.012, 1], [0.065, 0, 0.8]], R.tas[2]); }
  // Beyaz petekli yüksek pencere; tur: sivri ya da basık kemer, tuğla çerçeve
  const petekL = (x, h, en, boy, sivri) => { const H = sivri ? en * 0.72 : en * 0.16, L = kemerN(en / 2, H, h + boy - H, 12, x); return [[x - en / 2, h], ...L, [x + en / 2, h]]; };
  function petek(M, x, h, en, boy, sivri, der = 0.28) { const L = petekL(x, h, en, boy, sivri); yan("bmSilme", M, [...L, L[0]], 0, -der, R.yeni[0]); const s = Y("bmPetek"), z = -0.12; levha("bmCam", M, x - en / 2 - 0.02, x + en / 2 + 0.02, h, h + boy, -der + 0.01); yuzN("bmPetek", M, L, z, 1, renk("#f2eee4")); { const y = Y("bmPetek"), n = L.length, i0 = y.u.length - n * 2; for (let i = 0; i < n; i++) { const X = (y.u[i0 + i * 2] - (x - en / 2)) / en, H = (y.u[i0 + i * 2 + 1] - h) / boy; y.u[i0 + i * 2] = X; y.u[i0 + i * 2 + 1] = H; } }
    if (sivri) { const n = 15, L2 = kemerN(en / 2 + 0.13, en * 0.72 + 0.14, h + boy - en * 0.72, n * 2, x); for (let i = 0; i < n * 2; i++) { const p = L2[i], q = L2[i + 1], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], d = [q[0] - p[0], q[1] - p[1]], l = Math.hypot(...d), e = [d[0] / l, d[1] / l], N = [-e[1], e[0]], t = 0.025, f = (u, v) => M(m[0] + e[0] * u + N[0] * v, m[1] + e[1] * u + N[1] * v, 0.015); if (i % 2 || l > 0.03) Y("bmSilme").dort(f(-t, -0.1), f(t, -0.1), f(t, 0.12), f(-t, 0.12), [0, 0, 0.02, 0, 0.02, 0.06, 0, 0.06], kar(renk("#b97b55"), 0.85 + r() * 0.3)); } } else cerc(M, L, [[-0.02, 0, 0.7], [0, 0.02, 1], [0.13, 0.02, 1], [0.14, 0, 0.8]], R.yeni[1]); }

  o.yap = () => { cephe(); tacKapi(); yanlar(); cati(); minare(); kumbet(); bmIc(S, o); bmCevre(S, o); };

  function cephe() {
    const n = DZ([GA, GB], [-GA, GB]), px = [-2.92, 3.3], ph = 2.55, bo = [0.76, 1.08]; // u batıya
    orgu(n, [-0.4, 0, HY, HC], (h) => [h > HY ? -3.4 : -GA, GA], [...px.map((x) => ({ u0: x - bo[0] / 2, u1: x + bo[0] / 2, alt: ph, ust: () => ph + bo[1] })), { u0: -2.2, u1: 2.2, alt: -1, ust: () => 6.2 }], { iz: 0.16 }); for (const x of px) pencere(n, x, ph, ...bo);
    const s = DZ([3.4, GB], [3.4, GB - 0.9]); orgu(DZ([3.4, GB - 0.9], [3.4, GB]), [HY, HC], [-0.45, 0.45]); orgu(DZ([-GA, GB], [-GA, GB - 0.9]), [HY, HC], [-0.45, 0.45]);
    // koyu metal saçak ve arkasındaki eğik kaplama
    kutK("bmMetal", (3.4 - GA) / 2, GB - 0.4, HC, 3.4 + GA + 0.16, 1.0, 0.07, kar(R.metal, 0.62)); kutK("bmMetal", (3.4 + GA) / 2, GB - 0.2, HY, GA - 3.4, 0.6, 0.06, kar(R.metal, 0.62)); Y("bmMetal").dort(w(3.4, GB - 0.9, HC), w(-GA, GB - 0.9, HC), w(-GA, GB - 2.6, HY + 0.1), w(3.4, GB - 2.6, HY + 0.1), [3, 0, 0, 0, 0, 0.5, 3, 0.5], R.metal); for (const a of [3.4, -GA]) Y("bmMetal").dort(w(a, GB - 0.9, HY), w(a, GB - 2.6, HY), w(a, GB - 2.6, HY + 0.1), w(a, GB - 0.9, HC), [0, 0, 0.4, 0, 0.4, 0.1, 0, 0.2], kar(R.metal, 0.8));
  }

  function tacKapi() {
    const b1 = GB + PO, M = DZ([2.3, b1], [-2.3, b1]), W = 1.08, ky = 3.15, kh = 1.3, D = 1.0, F = kemerF(W, kh, ky), H = 6.35, kap = 0.88, ds = 2.2 + KAT, dh = 0.34; M.y0 = 0;
    orgu(M, [-0.4, 0, H], () => [-2.3, 2.3], [{ u0: -W, u1: W, alt: KAT, ust: F }], { iz: 0.1 }); for (const [p, q] of [[[2.3, GB - 0.05], [2.3, b1]], [[-2.3, b1], [-2.3, GB - 0.05]]]) orgu(DZ(p, q), [-0.4, 0, H], [-0.2, 0.2]);
    kut("bmSilme", M, 0, H - 0.04, 4.86, 0.09, -0.4, 0.1, kar(R.koyu[1], 0.85)); kut("bmSilme", M, 0, H + 0.05, 5.0, 0.12, -0.4, 0.18, kar(R.koyu[1], 0.7));
    // iç içe çerçeve silmeleri
    const cv = (x, h) => [[-x, 0.95], [-x, h], [x, h], [x, 0.95]], kes = (e, k) => [[0, 0, 0.6], [0.02, k, 0.9], [e * 0.45, k * 1.15, 1.05], [e, k * 0.6, 0.98], [e + 0.02, 0, 0.65]]; cerc(M, cv(2.02, 5.98), kes(0.09, 0.045), R.tas[2]); cerc(M, cv(1.86, 5.8), kes(0.06, 0.03), R.tas[0]); cerc(M, cv(1.34, 5.42), kes(0.13, 0.05), R.tas[2]);
    for (const s of [-1, 1]) { const x = s > 0 ? 1.52 : -1.74; levha("bmOyma", M, x, x + 0.22, 0.95, 4.75, 0.014, R.tas[2], [0.01, 0, 0.24, 3.8]); kut("bmTas", M, s * 1.72, -0.1, 1.24, 1.0, 0, 0.1, kar(R.tas[1], 0.92)); kut("bmSilme", M, s * 1.72, 0.9, 1.24, 0.06, 0, 0.07, R.tas[0]); } rozet(M, -0.72, 5.02, 0.15, LV.papatya, 0.014);
    // kemer: dış yüzde çift silme, karın, arka duvar
    const L = kemerN(W, kh, ky, 28); cerc(M, L, [[0, 0, 0.7], [0, 0.03, 0.95], [0.26, 0.03, 1.02], [0.27, 0.05, 1.05], [0.32, 0.05, 1.05], [0.34, 0, 0.7]], R.tas[4]); yan("bmTas", M, [[W, KAT], ...L.slice().reverse(), [-W, KAT]], 0, -D, (i) => kar(sec(R.tas), i === 1 || i === 29 ? 0.85 : 0.72 + r() * 0.12));
    orgu(M, [KAT, 2.75, ky + kh], (h) => [-W, W], [{ u0: -kap, u1: kap, alt: KAT, ust: kemerF(kap, dh, ds) }, { u0: -0.3, u1: 0.3, alt: 3.5, ust: () => 4.02 }], { d0: -D, ton: 0.82 });
    // mermer alınlık: yazı okunamadığı için kıvrık dallı bezeme
    { const z = -D + 0.035, w0 = 0.99, y0 = 3.2, A = kemerN(w0, 1.16, y0, 24), p = [[-0.3, 3.5], [0.3, 3.5], [0.3, 3.95], [0.18, 4.0], [0, 4.02], [-0.18, 4.0], [-0.3, 3.95]]; yuzN("bmSilme", M, [[-w0, 2.94], ...A, [w0, 2.94]], z, 0.25, R.yeni[2], [p]); cerc(M, A, [[-0.05, 0.03, 0.8], [-0.045, 0.05, 1], [0, 0.05, 1], [0.01, 0, 0.7]], R.yeni[1], "bmSilme"); const ad = it(M, 0, 0), KU = (yl, en, c) => kusakYol(Y("bmOyma"), ad, yl, en, z + 0.006, SR.rumi, 4, c); KU(kemerN(w0 - 0.09, 1.04, y0 + 0.02, 30), -0.3, R.yeni[2]); KU([[-0.6, 3.1], [-0.2, 3.17], [0.2, 3.17], [0.6, 3.1]], 0.25, R.yeni[2]); yan("bmSilme", M, [...p, p[0]], z, -D - 0.2, R.yeni[1]); levha("bmCam", M, -0.32, 0.32, 3.48, 4.05, -D - 0.18); izgara(M, 0, 3.5, 0.6, 0.5, -D - 0.02, { ara: 0.13, q: 0.013 }); }
    // ahşap kapı: iki kanat, üçer ayna
    { const z = -D - 0.16, A = kemerN(kap, dh, ds, 16), Fk = kemerF(kap, dh, ds), c = renk("#dc9a5c"), c2 = renk("#c4824a"); yan("bmTas", M, [[-kap, KAT], ...A, [kap, KAT]], -D, z, kar(R.tas[1], 0.7)); void A;
      const bz = b1 + z; for (const s of [-1, 1]) for (const yz of [0, 1]) { const e = s * (kap - 0.02 - (yz ? 0.05 : 0)), ic = yz ? s > 0 : s < 0, N = ic ? DZ([e, bz - kap], [e, bz]) : DZ([e, bz], [e, bz - kap]), k = ic ? 1 : -1, X = (t) => k * (kap / 2 - t), P0 = [[X(0), KAT + 0.02]]; for (let i = 0; i <= 8; i++) P0.push([X((kap * i) / 8), Fk(kap - (kap * i) / 8 - 1e-4) - 0.02]); P0.push([X(kap), KAT + 0.02]); if (k > 0) P0.reverse(); yuzN("bmKapi", N, P0, 0, 0.6, kar(c, yz ? 0.92 : 0.8)); for (const [h0, h1] of [[0.12, 0.72], [0.86, 1.62], [1.76, 2.08]]) { const w1 = kap / 2 - 0.12; cerc(N, [[-w1, KAT + h0], [-w1, KAT + h1], [w1, KAT + h1], [w1, KAT + h0], [-w1, KAT + h0]], [[-0.05, 0, 0.6], [-0.04, 0.026, 1.1], [0, 0.028, 1], [0.03, 0.004, 0.7]], c2, "bmKapi"); } if (yz) { for (const h of [1.3, 1.55]) cubuk(S, "bmDemir", N(X(kap - 0.09), h, 0), N(X(kap - 0.09), h, 0.07), 0.01, R.demir, 5); cubuk(S, "bmDemir", N(X(kap - 0.09), 1.3, 0.07), N(X(kap - 0.09), 1.55, 0.07), 0.012, R.demir, 6); kut("bmKapi", N, X(kap), KAT + 0.02, 0.012, 2.4, -0.05, 0, c2); } }
      kutK("bmSilme", 0, (IB + bz) / 2, 0, 2 * kap, bz - IB + 0.3, KAT + 0.01, R.yeni[0]); }
    levha("bmTabela", M, -0.56, 0.56, 2.76, 3.24, -D + 0.075); kut("bmBoya", M, 0, 2.755, 1.13, 0.49, -D + 0.03, -D + 0.072, renk("#d8d4cd"));
    // kemerin ayaklarında sütunceler ve küçük mihrabiyeler
    for (const s of [-1, 1]) { const c = M.at(s * (W + 0.02), 0.035); S.torna("bmSilme", c, [[0.11, g + 1.0], [0.11, g + 1.08], [0.075, g + 1.14], [0.075, g + 2.72], [0.1, g + 2.76], [0.085, g + 2.8], [0.14, g + 2.95], [0.14, g + 3.0]], 16, R.tas[2]); kut("bmSilme", M, s * (W + 0.02), 2.99, 0.32, 0.07, -0.12, 0.17, R.tas[2]);
      const a = -s * W, N = s > 0 ? DZ([a, b1 - D], [a, b1]) : DZ([a, b1], [a, b1 - D]); /* yan iç yüz, içe bakar */ const NL = kemerN(0.17, 0.28, 2.0, 12); yuzN("bmKara", N, [[-0.17, 1.12], ...NL, [0.17, 1.12]], 0.006, 1); yuzN("bmSilme", N, [[-0.13, 1.12], ...kemerN(0.13, 0.22, 1.98, 12), [0.13, 1.12]], 0.008, 0.25, kar(R.koyu[0], 0.62)); cerc(N, [[-0.17, 1.1], ...NL, [0.17, 1.1]], [[0, 0, 0.6], [0, 0.03, 1], [0.05, 0.03, 1], [0.06, 0, 0.7]], R.tas[2]); levha("bmLevha", N, -0.27, 0.27, 2.36, 2.8, 0.012, R.tas[2], [LV.ag / 4 + 0.004, 0.05, (LV.ag + 1) / 4 - 0.004, 0.86]); cerc(N, [[-0.3, 1.0], [-0.3, 2.84], [0.3, 2.84], [0.3, 1.0]], [[0, 0, 0.7], [0.01, 0.025, 1], [0.05, 0.025, 1], [0.06, 0, 0.7]], R.tas[0]); }
    // yüksek eşik ve kırmızı halı
    const e = K(0, b1 - 0.4); S.kutu("bmSilme", e, U, g - 0.1, W * 2 + 0.06, 1.5, KAT + 0.09, R.yeni[0]); kutK("bmHali", 0, b1 - 0.3, KAT - 0.01, 1.98, 1.1, 0.022); kutK("bmSilme", 0, b1 + 0.02, -0.1, W * 2 - 0.02, 0.62, KAT * 0.5 + 0.1, R.yeni[1]);
  }

  function yanlar() {
    const bt = DZ([-GA, GB], [-GA, -GB]), dg = DZ([GA, -GB], [GA, GB]), gy = DZ([-GA, -GB], [GA, -GB]), duv = (M, delik, H = HY) => { yuzN("bmMoloz", M, [[-M.l / 2, -0.5], [M.l / 2, -0.5], [M.l / 2, H], [-M.l / 2, H]], 0, 0.25, B, delik); kut("bmMetal", M, 0, H, M.l + 0.2, 0.07, -0.4, 0.14, kar(R.metal, 0.62)); };
    // batı: ilk pencere büyük ve basık kemerli, ötekiler sivri ve tuğla çerçeveli
    const pb = [[-8.6, 3.55, 0.92, 1.82, 0], [-2.9, 4.4, 0.78, 1.2, 1], [2.9, 4.4, 0.78, 1.2, 1], [8.6, 4.4, 0.78, 1.2, 1]]; duv(bt, pb.map((p) => petekL(...p))); for (const p of pb) petek(bt, ...p); for (let q = 0; q < 20; q++) orgu(bt, [HY - (20 - q) * 0.345, HY - (19 - q) * 0.345], [-GB, -1.2 + 0.9 * Math.sin(q * 2.1) + 0.7 * Math.sin(q * 5.3)], [{ u0: -9.06, u1: -8.14, alt: 3.55, ust: kemerF(0.46, 0.147, 5.223, -8.6) }], { d0: 0.014, en: [0.4, 0.8], ton: 0.95, kaba: 0.012 }); kose(bt, 1); kut("bmBoya", bt, -9.62, 0.5, 0.09, HY - 0.55, 0.05, 0.14, renk("#a08a6a")); kut("bmTas", bt, -9.2, -0.2, 1.7, 0.75, 0, 0.55, R.kaide[2]);
    // doğu: setin üstünde küçük kapı ve iki pencere, yukarıda dört petek
    const T = TR.h, pd = [[8.2, 4.3, 0.78, 1.3, 1], [2.6, 4.5, 0.7, 1.1, 1], [-3.2, 4.5, 0.7, 1.1, 1], [-9, 4.5, 0.7, 1.1, 1]], al = [[-4.2, T + 0.95, 0.72, 1.35], [-8.0, T + 0.95, 0.72, 1.35]], kx = 1.6, kn = [[kx - 0.48, T], [kx - 0.48, T + 1.75], ...kemerN(0.48, 0.42, T + 1.75, 12, kx).slice(1, -1), [kx + 0.48, T + 1.75], [kx + 0.48, T]];
    duv(dg, [...pd.map((p) => petekL(...p)), ...al.map(([x, h, e, y]) => dortN(x - e / 2, x + e / 2, h, h + y)), kn]); for (const p of pd) petek(dg, ...p); for (const p of al) pencere(dg, ...p); kose(dg, -1);
    yan("bmSilme", dg, kn, 0, -0.35, R.koyu[2]); yuzN("bmKapi", dg, kn, -0.3, 0.6, renk("#a8672f")); for (const s of [-1, 1]) kut("bmKapi", dg, kx + s * 0.24, T + 0.25, 0.3, 1.3, -0.3, -0.26, renk("#8d5423")); { const c = renk("#7d7470"); for (const s of [-1, 1]) kut("bmSilme", dg, kx + s * 0.63, T, 0.3, 2.62, 0, 0.07, c); kut("bmSilme", dg, kx, T + 2.62, 1.6, 0.3, 0, 0.09, c); kut("bmSilme", dg, kx, T + 2.92, 1.75, 0.1, 0, 0.16, kar(c, 0.9)); yuzN("bmSilme", dg, [[kx - 0.48, T + 2.62], [kx - 0.48, T + 1.75], ...kemerN(0.48, 0.42, T + 1.75, 12, kx).slice(1, -1), [kx + 0.48, T + 1.75], [kx + 0.48, T + 2.62]], 0.05, 0.25, c); }
    kut("bmSilme", dg, 7.2, HY - 0.42, 0.26, 0.26, -0.1, 0.7, R.yeni[0]); kut("bmKara", dg, 7.2, HY - 0.22, 0.12, 0.08, 0.1, 0.705); // çörten
    const pg = [[0, 4.1, 0.8, 1.2, 1], [-5.6, 2.9, 0.9, 1.5, 0], [5.6, 2.9, 0.9, 1.5, 0]]; duv(gy, pg.map((p) => petekL(...p))); for (const p of pg) petek(gy, ...p); kose(gy, -1); kose(gy, 1);
    function kose(M, s) { for (let j = 0; j < 20; j++) { const h = j * 0.33 - 0.1, e = (j % 2 ? 0.75 : 0.45) + r() * 0.15; if (h + 0.32 > HY) break; kut("bmTas", M, s * (M.l / 2 - e / 2), h, e, 0.318, -0.02, 0.012, kar(sec(R.tas), 0.9 + r() * 0.14)); } }
  }

  function cati() {
    const y = HY + 0.07, t = 0.55, n = 12.4; for (const s of [-1, 1]) { const q = [[s * GA, -GB], [s * GA, n - 0.6], [0, n - 0.6], [0, -GB]].map(([a, b], i) => w(a, b, y + (i > 1 ? t : 0))); Y("bmMetal").dort(...(s > 0 ? q : [q[3], q[2], q[1], q[0]].reverse()), [-GB / 4, 0, n / 4, 0, n / 4, 2, -GB / 4, 2], R.metal); } Y("bmMoloz").dort(w(-GA, -GB, y), w(GA, -GB, y), w(0, -GB, y + t), w(0, -GB, y + t), [0, 0, 4, 0, 2, 0.2, 2, 0.2]);
    const fz = Math.atan2(UY, UX) + PI / 8, A = 3.55, q = A / Math.cos(PI / 8), h0 = HY, h1 = 7.95;
    for (const b of GOZ) { const c = K(0, b), nk = (i) => [Math.cos(PI / 8 + (i * PI) / 4) * q, b + Math.sin(PI / 8 + (i * PI) / 4) * q]; for (let i = 0; i < 8; i++) { const M = DZ(nk(i), nk(i + 1)), pn = i % 2 === 0 && i !== 2 && i !== 6 ? 0 : i % 2; orgu(M, [h0, h1], () => [-M.l / 2, M.l / 2], pn ? [{ u0: -0.27, u1: 0.27, alt: 7.05, ust: kemerF(0.27, 0.24, 7.5) }] : []); if (pn) { const L = [[-0.27, 7.05], ...kemerN(0.27, 0.24, 7.5, 10), [0.27, 7.05]]; yan("bmSilme", M, [...L, L[0]], 0, -0.25, R.tas[1]); levha("bmCam", M, -0.3, 0.3, 7.03, 7.78, -0.22); levha("bmPetek", M, -0.27, 0.27, 7.05, 7.74, -0.1, renk("#e6e2d8")); } }
      cokTorna(S, "bmMetal", c, [[q, g + h1 - 0.02], [q + 0.24, g + h1], [q + 0.24, g + h1 + 0.07], [q - 0.25, g + h1 + 0.22]], 8, fz, kar(R.metal, 0.75)); const k = []; for (let i = 0; i <= 10; i++) { const t2 = (i / 10) * (PI / 2); k.push([Math.max(0.01, 3.5 * Math.cos(t2)), g + h1 + 0.2 + 1.15 * Math.sin(t2)]); } S.torna("bmMetal", c, k, cep ? 32 : 48, R.metal, 0, 0.1); for (let i = 0; i < 16; i++) { const a = (i / 16) * PI2; for (let j = 1; j < (cep ? 5 : 11); j++) { const z = cep ? j * 2 : j, z0 = cep ? z - 2 : z - 1; cubuk(S, "bmMetal", [c[0] + Math.cos(a) * k[z0][0], c[1] + Math.sin(a) * k[z0][0], k[z0][1]], [c[0] + Math.cos(a) * k[z][0], c[1] + Math.sin(a) * k[z][0], k[z][1]], 0.022, kar(R.metal, 0.8), 4); } } alem(c, g + h1 + 1.3, 0.7); }
  }
  function alem(c, y, k, ad = "bmAltin") { S.torna(ad, c, [[0.05, 0], [0.03, 0.1], [0.12, 0.24], [0.03, 0.38], [0.08, 0.5], [0.02, 0.62], [0.015, 0.8]].map(([a, b]) => [a * k, y + b * k]), 12); Y(ad).geo(new THREE.TorusGeometry(0.12 * k, 0.022 * k, 6, 18, 4.9), new THREE.Matrix4().makeTranslation(c[0], y + 0.94 * k, -c[1]).multiply(new THREE.Matrix4().makeRotationZ(PI / 2 + 0.7))); }

  // Dolanan yivler: gövdede on sekiz; aşağıda sivri uçla ve dik başlar, sonra yukarı doğru sağa döner (fotoğraflardaki yön)
  function burma(c, N, h0, h1, r0, r1, der, burk, { uc = 0, duz = 0, m = 50, k = 8 } = {}) { const n = N * k, bk = (h) => { const z = h - h0 - duz; return z <= 0 ? 0 : burk * (z < 0.8 ? (z * z) / 1.6 : z - 0.4); }; ag(Y("bmBurma"), (i, j) => { const h = h0 + ((h1 - h0) * j) / m, t = (i / n) * PI2 + bk(h), x = ((i % k) / k) * 2 - 1, e = Math.min(1, uc ? Math.max(0.02, (h - h0) / uc) ** 0.75 : 1), p = Math.abs(x) < e ? Math.sqrt(1 - (x / e) ** 2) ** 0.8 : 0, q = r0 + ((r1 - r0) * j) / m - der + der * 1.15 * p * Math.min(1, e * 1.6); return [c[0] + Math.cos(t) * q, c[1] + Math.sin(t) * q, g + h]; }, n, m, (i, j) => { const x = ((i % k) / k) * 2 - 1; return kar(BR, 0.34 + 0.62 * Math.sqrt(1 - x * x)); }, (i, j) => [(i / n) * 2 + (bk(h0 + ((h1 - h0) * j) / m) / PI2) * 2, (h0 + ((h1 - h0) * j) / m) / 4]); }
  function minare() {
    const c = K(MN.a, MN.b), y = (h) => g + h; kaide([MN.a, MN.b], MN.q, 0.2, 1.86, MN.q * T8, R.kaide, 1.08); // yükseklikler ve yarıçaplar iki fotoğraftan çözüldü
    cokTorna(S, "bmSilme", c, [[MN.q / Math.cos(PI / 8), y(1.84)], [1.5, y(1.92)]], 8, Math.atan2(UY, UX) + PI / 8, R.kaide[2]); S.kademe("bmSilme", c, [[1.9, y(1.82)], [1.9, y(1.93)], [1.97, y(1.98)], [1.97, y(2.12)], [1.8, y(2.18)], [1.84, y(2.25)], [1.84, y(2.36)], [1.7, y(2.43)], [1.74, y(2.51)], [1.74, y(2.64)], [1.58, y(2.72)], [1.62, y(2.8)], [1.62, y(2.92)], [1.45, y(3.0)], [1.42, y(3.16)], [1.3, y(3.18)]], 48, R.kaide[0]);
    burma(c, 18, 3.1, 16.2, 1.42, 1.17, 0.15, 0.42, { uc: 0.95, duz: 1.35, m: cep ? 38 : 66, k: cep ? 6 : 10 });
    for (const [h, a] of [[7.6, 0.6], [12.1, 1.3]]) { const t = Math.atan2(UX, -UY) + a, d = [Math.cos(t), Math.sin(t)]; S.kutu("bmKara", [c[0] + d[0] * 1.21, c[1] + d[1] * 1.21], [-d[1], d[0]], y(h), 0.1, 0.2, 0.42); }
    S.kademe("bmSilme", c, [[1.06, y(16.1)], [1.22, y(16.14)], [1.22, y(16.28)], [1.13, y(16.32)]], 40, R.tas[2]); { // yivlerin başlıkları, üstünde ikişer kaburgalı düz konsol dilimleri (mukarnas değil)
      const N = 18, bas = PI / N + 0.42 * (13.1 - 1.35 - 0.4); for (let i = 0; i < N; i++) { const t = bas + (i / N) * PI2, d = [Math.cos(t), Math.sin(t)]; S.kutu("bmSilme", [c[0] + d[0] * 1.13, c[1] + d[1] * 1.13], [-d[1], d[0]], y(16.18), 0.27, 0.2, 0.09, R.tas[i % 8]); S.kutu("bmSilme", [c[0] + d[0] * 1.15, c[1] + d[1] * 1.15], [-d[1], d[0]], y(16.27), 0.33, 0.26, 0.14, R.tas[(i * 3) % 8]); }
      const k = 10, n = N * k, m = 10, x = (i) => (((i % k) + k) % k) / k; ag(Y("bmSilme"), (i, j) => { const f = j / m, z = x(i), e = z < 0.1 || Math.abs(z - 0.2) < 0.05 || z > 0.95 ? 0.045 : 0, q = 1.17 + 0.34 * f ** 0.8 + e * Math.min(1, 3 * (1 - f) + 0.2), t = bas + ((i - k * 0.1) / n) * PI2; return [c[0] + Math.cos(t) * q, c[1] + Math.sin(t) * q, y(16.36 + 1.0 * f)]; }, n, m, (i, j) => kar(R.tas[((i / k) | 0) * 3 % 8], x(i) < 0.3 ? 0.98 : 0.84 + 0.1 * (j / m)), (i, j) => [(i / n) * 2, j / 40]);
      for (let i = 0; i < 36; i++) { const t = bas + (i / 36) * PI2; S.kutu("bmSilme", [c[0] + Math.cos(t) * 1.5, c[1] + Math.sin(t) * 1.5], [-Math.sin(t), Math.cos(t)], y(17.36), 0.17, 0.12, 0.12, kar(R.tas[i % 8], i % 2 ? 1 : 0.85)); } }
    S.kademe("bmSilme", c, [[1.4, y(17.48)], [1.58, y(17.5)], [1.62, y(17.57)], [1.62, y(17.7)], [0.9, y(17.71)]], 48, R.tas[0]); S.kademe("bmBoya", c, [[1.56, y(17.7)], [1.56, y(18.6)], [1.62, y(18.61)], [1.62, y(18.7)], [1.44, y(18.71)], [1.44, y(17.72)]], 48, R.beyaz); for (let i = 0; i < 12; i++) { const t = (i / 12) * PI2; S.kutu("bmBoya", [c[0] + Math.cos(t) * 1.6, c[1] + Math.sin(t) * 1.6], [-Math.sin(t), Math.cos(t)], y(17.86), 0.045, 0.05, 0.72, renk("#a99c74")); }
    burma(c, 24, 17.72, 20.86, 0.95, 0.93, 0.055, 0.95, { m: cep ? 16 : 26, k: cep ? 4 : 6 }); S.kademe("bmSilme", c, [[0.82, y(20.8)], [0.96, y(20.84)], [0.96, y(20.95)], [1.02, y(21.0)]], 32, R.tas[2]); S.kademe("bmSilme", c, [[1.02, y(20.96)], [1.1, y(20.98)], [1.1, y(21.05)], [0.99, y(21.08)]], 32, kar(R.koyu[1], 0.72)); for (let j = 0; j < 4; j++) { const a = j / 4, b = (j + 1) / 4, z = (t) => [0.99 - 0.94 * t, y(21.06 + 2.62 * t)]; S.torna("bmSilme", c, [z(a), z(b - 0.006)], 24, kar(renk("#a39a88"), 0.88 + 0.06 * (j % 2))); }; alem(c, y(23.62), 0.8);
    for (let i = 0; i < 4; i++) { const t = i * 1.57 + 0.5, d = [Math.cos(t), Math.sin(t)]; S.kutu("bmBoya", [c[0] + d[0] * 1.72, c[1] + d[1] * 1.72], [-d[1], d[0]], y(2.92), 0.34, 0.14, 0.05, renk("#b9bdc0")); }
  }

  function kumbet() {
    const { a: ca, b: cb, A, e: hs, H, T } = KB, q = A / Math.cos(PI / 8), nk = (i, e = 0) => { const t = PI / 8 + (i * PI) / 4, z = (A + e) / Math.cos(PI / 8); return [ca + Math.cos(t) * z, cb + Math.sin(t) * z]; }, c = K(ca, cb), fz = Math.atan2(UY, UX) + PI / 8, y = (h) => g + h, X = (e) => e / Math.cos(PI / 8);
    kaide([ca, cb], 2.98, 0.15, 1.72, 2.98 * T8, R.kaide, 0.86);
    cokTorna(S, "bmSilme", c, [[X(2.98), y(1.7)], [X(3.12), y(1.74)], [X(3.12), y(1.86)], [X(3.0), y(1.9)], [X(3.06), y(1.97)], [X(3.06), y(2.06)], [X(2.92), y(2.12)], [X(2.94), y(2.24)], [X(A), y(2.32)]], 8, fz, R.yeni[1]);
    // yüz sırası: 0 doğu, 2 kuzey, 4 batı (taç kapıya bakan)
    const w2 = A * T8, D = { 0: [{ u0: -0.26, u1: 0.26, alt: 2.5, ust: kemerF(0.26, 0.34, 3.55) }], 2: [{ u0: -0.33, u1: 0.33, alt: 2.4, ust: () => 3.3 }], 4: [{ u0: -0.5, u1: 0.5, alt: 2.34, ust: (x) => { const s = Math.abs(x); return s > 0.39 ? 3.92 : s > 0.26 ? 4.17 : s > 0.13 ? 4.42 : 4.66; } }] };
    for (let i = 0; i < 8; i++) { const M = DZ(nk(i), nk(i + 1)); M.y0 = 0; const f = (i + 1) % 8, dl = D[f] || []; orgu(M, [2.25, H], () => [-w2, w2], dl, { iz: 0.12 }); 
      gozler(ag, Y("bmSilme"), M, -w2 - 0.02, w2 + 0.02, 0.27, H - 0.42, H - 0.12, 0.02, 0.2, (k) => R.tas[(k * 3 + i) % 8], { n: cep ? 6 : 9, m: cep ? 5 : 7, ek: 0.03 }); if (f === 4) kb(M); if (f === 2) kz(M); if (f === 0) dogu(M); }
    for (let i = 0; i < 8; i++) { const p = K(...nk(i, 0.02)); S.torna("bmSilme", p, [[0.1, y(2.3)], [0.1, y(2.42)], [0.062, y(2.5)], [0.062, y(H - 0.75)], [0.1, y(H - 0.65)], [0.1, y(H - 0.51)]], 10, R.tas[(i * 3) % 8]); }
    cokTorna(S, "bmSilme", c, [[X(A), y(H - 0.5)], [X(A + 0.05), y(H - 0.47)], [X(A + 0.05), y(H - 0.42)]], 8, fz, R.tas[2]); cokTorna(S, "bmSilme", c, [[X(A + 0.2), y(H - 0.12)], [X(A + 0.26), y(H - 0.1)], [X(A + 0.26), y(H)], [X(A + 0.2), y(H + 0.03)]], 8, fz, R.tas[1]);
    // piramit külah: taş sıraları
    for (let i = 0; i < 8; i++) { const p = nk(i, 0.24), s = nk(i + 1, 0.24), Mk = yatir(w(...p, H + 0.02), w(...s, H + 0.02), [...c, y(T)]); tasDuvar(Y("bmTas"), Mk, P.sirala([0, Mk.L - 0.02], 0.31), (h) => { const e = (Mk.l / 2) * (1 - h / Mk.L); return [-e, e]; }, { r, en: [0.4, 0.8], g: 0.003, dd: 0.01, derz: R.derz, renk: (j, z) => kar(sec(R.kulah, z), 0.9 + z() * 0.16) }); } S.torna("bmSilme", c, [[0.1, y(T - 0.16)], [0.09, y(T)], [0.01, y(T + 0.1)]], 8, R.tas[2]);
    function dogu(M) { const L = [[-0.26, 2.5], ...kemerN(0.26, 0.34, 3.55, 12), [0.26, 2.5]]; yan("bmTas", M, [...L, L[0]], 0, -0.42, kar(R.tas[1], 0.72)); levha("bmKara", M, -0.27, 0.27, 2.49, 3.92, -0.4); izgara(M, 0, 2.5, 0.52, 1.36, -0.2, { ust: kemerF(0.26, 0.34, 3.55) }); cerc(M, kemerN(0.42, 0.52, 3.62, 16), [[0, 0, 0.7], [0, 0.03, 1], [0.1, 0.03, 1], [0.12, 0, 0.7]], R.tas[2]); for (const s of [-1, 1]) kut("bmSilme", M, s * 0.47, 2.36, 0.1, 1.27, 0, 0.03, R.tas[2]); }
    function kz(M) { pencere(M, 0, 2.4, 0.66, 0.9, { sove: 0, der: 0.35 }); const A2 = kemerN(0.5, 0.7, 3.5, 18); yuzN("bmSilme", M, [[-0.48, 3.38], ...kemerN(0.48, 0.66, 3.5, 18), [0.48, 3.38]], 0.008, 0.25, R.tas[2]); rozet(M, 0, 3.7, 0.16, LV.rozet, 0.014); cerc(M, [[-0.5, 2.36], ...A2, [0.5, 2.36]], [[0, 0, 0.7], [0.01, 0.035, 1], [0.05, 0.045, 1.05], [0.11, 0.03, 1], [0.12, 0, 0.7]], R.tas[0]); }
    function kb(M) { // mukarnaslı niş, çevresinde beş rozet
      const der = 0.4; yan("bmTas", M, [[-0.5, 2.34], [-0.5, 3.92]], 0, -der, kar(R.tas[1], 0.85)); yan("bmTas", M, [[0.5, 3.92], [0.5, 2.34]], 0, -der, kar(R.tas[1], 0.85)); kut("bmSilme", M, 0, 2.26, 1.0, 0.09, -der, 0.02, R.tas[2]); orgu(M, [2.34, 3.95], () => [-0.5, 0.5], [{ u0: -0.3, u1: 0.3, alt: 2.4, ust: () => 3.42 }], { d0: -der, ton: 0.86 }); pencere(it(M, 0, -der), 0, 2.4, 0.6, 1.02, { sove: 0, der: 0.25 });
      Y("bmSilme").dort(M(-0.5, 3.92, 0), M(0.5, 3.92, 0), M(0.5, 3.92, -der), M(-0.5, 3.92, -der), [0, 0, 0.25, 0, 0.25, 0.1, 0, 0.1], kar(R.tas[1], 0.5)); mukNis("bmSilme", M, 0, 3.9, [0.5, 0.39, 0.26, 0.13, 0.02], der, 0.25, 0, (k) => kar(R.tas[(k * 3) % 8], 0.86), 0.26);
      cerc(M, [[-0.8, 2.34], ...kemerN(0.8, 0.9, 4.2, 26), [0.8, 2.34]], [[0, 0, 0.65], [0.02, 0.035, 0.95], [0.07, 0.045, 1.05], [0.12, 0.03, 1], [0.14, 0, 0.7]], R.tas[2]); for (const [x, h, k] of [[0, 4.86, 1], [-0.42, 4.5, 0], [0.42, 4.5, 0], [-0.6, 4.14, 1], [0.6, 4.14, 1]]) rozet(M, x, h, k ? 0.075 : 0.105, k, 0.014);
      for (const s of [-1, 1]) { S.torna("bmSilme", M.at(s * 0.55, 0.02), [[0.06, y(2.34)], [0.06, y(2.44)], [0.045, y(2.48)], [0.045, y(3.6)], [0.065, y(3.64)]], 12, R.yeni[1]); kut("bmLevha", M, s * 0.55, 3.64, 0.13, 0.16, -0.05, 0.08, R.tas[2]); } }
  }
  if (odak) Object.assign(o, odak(o, S)); 
  // Cami duvarının dibindeki koyu ağaççıklar
  { const once = o.yap; o.yap = () => { once(); const A2 = sokakK(S, 602); caliKoy(S, [[K(-12.6, 12.4), 1.5], [K(-14.8, 11.6), 1.9], [K(-16.8, 10.4), 1.6]]); }; }
  { const b0 = { ...o.bakis }, k0 = o.hedefKay || [0, 0]; o.bakisSec = () => { const dik = globalThis.innerWidth < globalThis.innerHeight * 0.8; Object.assign(o.bakis, b0, dik ? { d: 34, e: 0.2 } : {}); o.hedefKay = dik ? [K(MN.a + 2, MN.b)[0] - K(0, 5)[0], K(MN.a + 2, MN.b)[1] - K(0, 5)[1]] : k0; }; o.bakisSec(); } // dar telefon ekranında yapının tamamı sığsın
  return o;
}
// Kümbetin kendi kaydı: aynı yapıya kümbetten başlayan ziyaret
export const BM_ODAK = {
  "cumudar": ({ K, w, wi, g }) => ({
    merkez: K(KB.a, KB.b), yari: 6, tepe: 12, hedefKay: [0, 0], bakis: { u: [K(-0.594, 0.8)[0] - K(0, 0)[0], K(-0.594, 0.8)[1] - K(0, 0)[1]], e: 0.12, d: 15 }, yuru: [...K(1.6, 21.5), ...K(5, 17)],
    insan: () => [[...K(2.5, 20.2), g, K(5.8, 15), "dua", "amca"]],
    ziyaret: () => [
      { yol: [w(-5, 24.6, 3.2), w(-3.4, 22.6, 1.72)], bak: w(6, 15, 4.9), ad: "Cümûdâr Türbesi", yazi: "Burmalı Minare Camii'ne bitişik bu kümbet, camiyle birlikte 13. yüzyılın ortasında yapılmış sayılır. Kesme taştan sekizgen bir gövdesi ve piramit külahı vardır." },
      { yol: [w(-0.9, 17.2, 1.75)], bak: w(3.5, 15.2, 3.7), ad: "Mukarnaslı pencere", yazi: "Pencerenin üstü kademe kademe oyulmuş küçük nişlerle örtülüdür. Çevresini beş taş rozet süsler." },
      { yol: [w(3.4, 21.4, 1.75), w(12.4, 20.4, 1.8)], bak: w(KB.a, KB.b, 4), ad: "Kime ait?", yazi: "Amasya tarihçisi Hüseyin Hüsâmeddin burada Hülâgû'nun torunu Cümûdâr'ın yattığını yazmıştır. Kaynak göstermediği için bu bilgi kesin sayılmaz. Caminin kurucularına ait olması daha olasıdır." },
      { yol: [w(15.2, 14.2, 1.8)], bak: w(KB.a + 2.4, KB.b - 0.4, 3.3), ad: "Mahzen ve mumyalar", yazi: "Kaidenin altında beşik tonozlu bir mezar odası bulunur. Bir zamanlar burada duran mumyalanmış naaşlar bugün Amasya Müzesi'ndedir." },
      { yol: [w(12.6, 19.8, 1.8), w(2.6, 20.6, 1.75), w(0, 16.4, 1.7), wi(0, 12.6, 1.62), wi(0, 9.6, 1.62), wi(2.1, 8.6, 1.65)], bak: wi(6.0, 11, 2.7), ad: "Üst kata çıkan kapı", yazi: "Türbenin üst katına caminin içindeki bu basamaklardan çıkılır. Üst kat 1734-1735'te kütüphane yapıldığı için sandukalar günümüze ulaşmamıştır. İçinin serbest bir fotoğrafını bulamadık, bu yüzden ziyaret burada biter." }
    ]
  })
};
