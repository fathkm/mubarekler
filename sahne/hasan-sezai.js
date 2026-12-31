// HASAN SEZÂÎ TÜRBESİ (Edirne, 1738-40): kesme taş, basık kurşun kubbeli türbe; avlu kapısı, Lâ'lî Fenâyî Türbesi, minare ve dergâh çevresiyle.
// Dayanak: Commons'taki "Hasan Sezai Dergâhı" fotoğrafları (Sadrettin, Ali Osman Dilekoğlu, CC BY-SA 4.0). Ölçüler üç fotoğrafa birden oturtulan kamerayla bulundu, ölçek haritadaki 7,3 x 5,7 m sınırdan.
// K(a, b): a cadde boyunca (bakana göre sağ, güneydoğu), b içeri (kuzeydoğu); h caddeden metre.
import { rasgele } from "./dokular.js";
import { yum } from "./bursa-ortak.js";
import { cubuk } from "./hudayi.js";
import { ag, tasDuvar } from "./uc-kumbetler-orgu.js";
import { arac, kar } from "./burmali-minare-ortak.js";
import { sivF, sivN, kemerTas } from "./ahmed-gazi-becin-ortak.js";
import { ayikla } from "./fatma-hanim-ortak.js";
import { hsMalzeme, R, LV } from "./hasan-sezai-doku.js";
import { cevre } from "./hasan-sezai-cevre.js";
import { hsIc, hsCanli } from "./hasan-sezai-ic.js";
import { sokakK, agacKoy } from "./cevre-k.js";

const PI = Math.PI;
export const W = 3.63, D = 5.65, H = 5.33, F0 = 0.4, OD = { a: 2.9, b0: 0.7, b1: 4.95 };
export function hasanSezai(S) {
  const O = [-2.4, -1.35], U = [0.496, -0.8683], K = (a, b) => [O[0] + a * U[0] - b * U[1], O[1] + a * U[1] + b * U[0]], ab = (x, y) => { const X = x - O[0], Z = y - O[1]; return [X * U[0] + Z * U[1], -X * U[1] + Z * U[0]]; }, g = S.ham(...K(0, 1)) + 0.05, r = rasgele(1738);
  const P = arac(S, { K, U, g, r, n: { tas: "hsTas", silme: "hsTas", demir: "hsDemir", ahsap: "hsAhsap", cam: "hsKara", kara: "hsKara" }, pal: R.tas, koyu: R.koyu, derz: R.derz, sira: 0.27 }), { cep, Y, sec, w, dk, DZ, it, kut, kutK, yan, levha, yuzN, cerc } = P, M0 = K(0, D / 2);
  let kat = g; const d2 = (p, q) => [p[0] - q[0], p[1] - q[1]], yk = (a, b) => d2(K(a, b), K(0, 0));
  const o = {
    g, K, ab, P, w, merkez: M0, yari: 9, on: yk(0, -1), tepe: 8.4, vakit: "ogle", duz: [20, 40], T: (a, b) => K(a, b), icMerkez: K(-1.2, 3), s: undefined,
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, Math.abs(a + 1) - 15), Math.max(0, Math.abs(b - 6) - 14)); return d > 16 ? h : g - 0.02 + (h - g + 0.02) * yum(0, 16, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (Math.abs(a) < OD.a - 0.25 && b > OD.b0 + 0.25 && b < OD.b1 - 0.2) { kat = g + F0; return !(a > -0.72 && a < 1.12 && b < 4.05); } if (a > -2.45 && a < -1.85 && b > 4.6 && b < 6.3) { kat = g + F0; return true; } if (Math.abs(a) < W + 0.3 && b > -0.3 && b < D + 0.25) return false; if (a > -6.1 && a < -4.5 && b > -0.5 && b < 1.7) { kat = g + 0.36; return true; } if (a > -13.4 && a < -3.5 && b > -0.3 && b < (a < -7.8 ? 4.7 : 1.2)) return false; if (a > 3.5 && a < 7.9 && b > 2.0 && b < 7.5) return false; if (a > 9.6 && a < 40 && b > 3.3 && b < 4.4) return false; return undefined; },
    get icKat() { return kat; },
    dolu: [dk(-W, W, 0, D), dk(-13.2, -8.04, -0.1, 4.4), dk(3.63, 7.5, 2.4, 6.9)], engeller: [], sil: (b) => { const [a, c] = ab(...b.m); return (a > -14 && a < 17 && c > -7 && c < 31) || (a > 2 && a < 26 && c < 0 && c > -19); },
    alan: [["kaldirimZ", dk(-20, 38, -1.75, 2.3)], ["kaldirimZ", dk(-14, 3.7, 0, 24)], ["kaldirimZ", dk(3.7, 38, 2.2, 3.5)], ["cim", dk(8.2, 36, 4.3, 30)]],
    agac: [["servi", -10.4, 8.6, 1.75], ["servi", -9.9, 9.2, 1.6], ["cinar", 15.8, 7.6, 0.9], ["cinar", 19.5, 9.0, 0.9], ["cinar", 24, 9, 0.95], ["cam", 27, 16, 0.9], ["cinar", -17, 17, 0.8]].map(([t, a, b, k]) => [t, ...K(a, b), k]),
    yayDar: [-12, 4], bakis: { u: yk(-0.3, -0.954), e: 0.06, d: 15 }, hedefKay: d2(K(-2.4, 1.5), M0), yuru: [...K(-5, -9), ...K(-3, 0)], icMalzeme: () => hsMalzeme(cep), icCanli: (Kk, sahne) => hsCanli(o, S, Kk, sahne)
  };
  o.ziyaret = () => [
    { yol: [w(-8.5, -13.5, 3.2), w(-5, -10.5, 2.2)], bak: w(-1.8, 0, 3.1), ad: "Hasan Sezâî Türbesi", yazi: "Halvetî-Gülşenî şeyhi Hasan Sezâî 1738'de Edirne'de vefat etti. Vasiyetiyle gömüldüğü yer bir dükkândı; sonradan bu kubbeli türbeye çevrildi." },
    { yol: [w(-2.6, -6.2, 1.8), w(-0.6, -4.8, 1.75)], bak: w(0, 0, 2.6), ad: "Cadde yüzü", yazi: "İki geniş pencere mermer söveyle çevrilmiş, üstlerine beyaz aynalı tuğla kemerler konmuştur. Cephe levhalarının yazısı fotoğraftan güvenle okunamadığı için modelde yerlerine bezeme çizildi." },
    { yol: [w(-5.2, -5.6, 1.8), w(-5.25, 0.5, 2.0), w(-5.6, 4.6, 1.8), w(-6.6, 8.6, 1.9)], bak: w(-2.6, 5.4, 2.4), ad: "Avlu", yazi: "Mermer kemerli kapının solunda, hocası Lâ'lî Mehmed Fenâî ile Âşık Mûsâ Efendi'nin yattığı beyaz türbe bulunur. Hasan Sezâî'nin türbesine bu avludan girilir." },
    { yol: [w(-2.15, 7.4, 2.05), w(-2.15, 5.3, 1.95), w(-2.2, 4.35, 2.05)], bak: w(0.5, 2.2, 1.35), ic: true, ad: "Sanduka", yazi: "Yeşil örtülü sandukanın başında koyu renk bir sarık durur. Örtünün üzerinde sırma ile Allah ve Muhammed isimleri işlenmiştir." },
    { yol: [w(-2.2, 3.4, 2.0), w(-1.7, 1.5, 2.0)], bak: w(1.6, 4.3, 3.0), ic: true, ad: "Kubbenin altı", yazi: "Beyaz odanın köşelerinde siyah zeminli isim levhaları asılıdır. Pencereler ahşap doğramalı ve tül perdelidir; karşıdaki niş kitaplık yapılmıştır." }
  ];
  o.insan = () => [[...K(1.2, -2.6), S.h(...K(1.2, -2.6)), K(0.6, 0), "dua", "amca"], [...K(-7.2, 6.2), S.h(...K(-7.2, 6.2)), K(-3, 6), "bagli", "hanim"]];
  // Haritadaki cadde çizgisi türbenin içinden geçiyor; fotoğraflarda cephenin önünden geçer
  for (const y of S.yollar || []) y.p = y.p.map((q) => { const [a, b] = ab(...q); return a > -22 && a < 41 && Math.abs(b) < 4 ? K(a, a < -18 ? -3 : -5.4) : q; });
  if (S.v?.minare) S.v.minare = S.v.minare.filter(([x, y]) => { const [a, b] = ab(x, y); return Math.hypot(a, b - 12) > 14; });
  o.yap = () => { on_(); kuzey(); dogu(); guney(); ust(); cevre(S, o); hsIc(S, o); ayikla(S, o, (x, y) => { const [a, b] = ab(x, y); return !(a > -16 && a < 36 && b > -1 && b < 32) && !(a > -14 && a < 12 && b > -17 && b < 0); }); };

  // Düzensiz sıra yükseklikleri; L zorunlu kotlar
  const kotlar = (L, z = r) => { const Q = [L[0]]; for (let i = 1; i < L.length; i++) { const e = L[i] - L[i - 1], n = Math.max(1, Math.round(e / (cep ? 0.36 : 0.275))), q = Array.from({ length: n }, () => 0.75 + z() * 0.55), t = q.reduce((a, b) => a + b, 0); let h = L[i - 1]; q.forEach((v, k) => { h = k === n - 1 ? L[i] : h + (v / t) * e; Q.push(h); }); } return Q; };
  o.kotlar = kotlar;
  const tr = (pal, tz) => (j, z, u, h) => { const q = z(), c = q < 0.66 ? sec(pal, z) : (tz !== 1.2 || q < 0.88 - (h > 3.4 ? 0.12 : 0)) ? sec(pal === R.duvar ? pal : R.gri, z) : sec(tz === 1.2 ? R.kizil : pal, z), a = 0.09 * Math.max(0, Math.sin(u * 2.7 + tz) * 0.6 + Math.sin(u * 6.1 + tz * 2) * 0.4) * Math.exp(-(H - h) / 0.9); return kar(c, (0.93 + z() * 0.13) * (1 - 0.17 * Math.exp(-Math.max(0, h) / 0.4)) * (1 - a)); };
  o.orgu = (M, KT, X, delik, { pal = R.tas, tz = 1, en = [0.42, 1.15], renk } = {}) => tasDuvar(Y("hsTas"), M, KT, typeof X === "function" ? X : () => X, { r, en: cep ? [0.7, 1.4] : en, g: 0.003, gu: 0.003, dd: 0.008, delik, derz: R.derz, kal: () => (r() - 0.5) * 0.007, renk: renk || tr(pal, tz) });
  const tr1 = (a, b, h0, h1) => [[a, h0], [b, h0], [b, h1], [a, h1]];
  o.kare = tr1;
  // Birbirine değen dalgalı çubuklardan pencere demiri
  o.kafes = (M, x, h, en, boy, z, { dik = 2, yat = 3 } = {}) => { const n = Math.max(3, Math.round(en / 0.125)), q = en / n, pr = 0.27, m = Math.max(2, Math.round(boy / pr)), N = m * (cep ? 4 : 8), A = q * 0.47, c = R.demir; for (let i = 0; i <= n; i++) { const X = x - en / 2 + i * q, s = i % 2 ? 1 : -1, L = Array.from({ length: N + 1 }, (_, j) => [Math.max(x - en / 2, Math.min(x + en / 2, X + s * A * Math.cos((j / N) * m * 2 * PI))), h + (boy * j) / N]); for (let j = 1; j <= N; j++) cubuk(S, "hsDemir", M(...L[j - 1], z), M(...L[j], z), 0.0085, c, cep ? 3 : 4); } for (let i = 0; i <= dik + 1; i++) cubuk(S, "hsDemir", M(x - en / 2 + (en * i) / (dik + 1), h, z - 0.012), M(x - en / 2 + (en * i) / (dik + 1), h + boy, z - 0.012), 0.012, c, 4); for (let i = 0; i <= yat + 1; i++) { const y = h + (boy * i) / (yat + 1); cubuk(S, "hsDemir", M(x - en / 2, y, z - 0.012), M(x + en / 2, y, z - 0.012), 0.012, c, 4); } };
  // Mermer söveli, demirli dikdörtgen pencere: x orta, en, h0-h1 açıklık; f söve genişliği
  o.pencere = (M, x, en, h0, h1, { f = 0.17, ust = 0.17, alt = 0.17, z = 0.02, der = 0.36, dik = 2, yat = 3, ton = 1 } = {}) => { const m = en / 2, c = (i) => kar(R.mermer[i % 4], ton * (0.97 + r() * 0.05)); for (const s of [-1, 1]) kut("hsMermer", M, x + s * (m + f / 2), h0, f, h1 - h0, -0.05, z, c(s + 1)); kut("hsMermer", M, x, h1, en + 2 * f, ust, -0.05, z, c(1)); kut("hsMermer", M, x, h0 - alt, en + 2 * f + 0.02, alt, -0.05, z + 0.015, c(3)); const L = [...tr1(x - m, x + m, h0, h1), [x - m, h0]]; yan("hsMermer", M, L, z, -der, kar(R.mermer[1], 0.82)); yuzN("hsKara", M, tr1(x - m, x + m, h0, h1), -der, 1); for (const s of [-1, 0, 1]) kut("hsAhsap", M, x + s * (m - 0.035), h0, 0.07, h1 - h0, -der, -der + 0.05, R.ahsap[0]); for (const y of [h0, (h0 + h1) / 2, h1 - 0.07]) kut("hsAhsap", M, x, y, en, 0.07, -der, -der + 0.045, R.ahsap[1]); o.kafes(M, x, h0, en, h1 - h0, -0.07, { dik, yat }); };
  // Tuğla kemerli beyaz aynalı alınlık
  o.alinlik = (M, x, y, W1, H1, gen, n = 19) => { const L = sivN(W1, H1, y, 26, x); yuzN("hsSiva", M, L, -0.035, 0.5, kar(R.siva, 0.96)); yan("hsMermer", M, L, 0, -0.035, kar(R.mermer[0], 0.7)); kemerTas(Y("hsTugla"), M, W1, H1, y, gen, 0.004, n, () => kar(sec(R.tugla), 0.93 + r() * 0.14), { x, d: 0.012, bos: 0.018 }); yuzN("hsTugla", M, [...sivN(W1 + gen, H1 + gen, y, 26, x), ...sivN(W1, H1, y, 26, x).reverse()], 0.004, 0.25, R.derzT); };
  const dipler = (M, l, k = 1) => levha("vKhs", M, -l, l, -0.05, 0.75 * k, 0.012, [0.9, 0.85, 0.75], [0, 1, 2, 0]);

  function on_() {
    const M = DZ([-W, 0], [W, 0]), fa = 2.85, ax = 1.3, kh = [[-ax, 1.27], [ax, 1.27]].map(([x, q]) => ({ u0: x - q, u1: x + q, alt: 2.83, ust: sivF(q, 1.33, 2.83, x) }));
    o.orgu(M, kotlar([-0.6, 0, 1.2, 2.83, 4.16, H]), [-W, W], [{ u0: -fa, u1: fa, alt: -2, ust: () => 2.83 }, ...kh], { tz: 1.2 });
    for (const [x, q] of [[-2.585, 0.53], [0, 0.5], [2.585, 0.53]]) { kut("hsMermer", M, x, 0.43, q, 1.02, -0.05, 0.022, kar(sec(R.mermer), 0.99)); kut("hsMermer", M, x, 1.453, q, 0.987, -0.05, 0.022, kar(sec(R.mermer), 1.01)); } for (const s of [-1, 1]) { kut("hsMermer", M, s * 1.4265, 2.443, 2.843, 0.385, -0.05, 0.024, kar(R.mermer[s > 0 ? 0 : 2], 1)); kut("hsMermer", M, s * 1.4265, -0.5, 2.843, 0.9, -0.05, 0.02, kar(R.mermer[1], 0.88)); kut("hsMermer", M, s * 1.285, 0.4, 2.14, 0.04, -0.3, 0.06, kar(R.mermer[2], 0.96)); }
    cerc(M, [[-fa, 2.83], [fa, 2.83]], [[0, 0.02, 0.8], [0.0, 0.05, 1], [0.03, 0.05, 1.03], [0.045, 0.0, 0.7]], R.mermer[0], "hsMermer");
    for (const s of [-1, 1]) { const x = s * 1.285, m = 1.035, L = tr1(x - m, x + m, 0.43, 2.44); yan("hsMermer", M, [...L, L[0]], 0.02, -0.36, kar(R.mermer[1], 0.8)); yuzN("hsKara", M, L, -0.36, 1); for (const q of [-1, -0.34, 0.34, 1]) kut("hsAhsap", M, x + q * (m - 0.035), 0.43, 0.07, 2.01, -0.36, -0.31, R.ahsap[0]); for (const y of [0.43, 1.1, 1.75, 2.37]) kut("hsAhsap", M, x, y, 2 * m, 0.07, -0.36, -0.315, R.ahsap[1]); o.kafes(M, x, 0.43, 2 * m, 2.01, -0.06, { dik: 3, yat: 3 }); o.alinlik(M, s * ax, 2.87, 1.06, 1.08, 0.2, 23); }
    kut("hsMermer", M, 0, 4.12, 1.12, 0.95, -0.05, 0.014, R.mermer[3]); levha("hsLevha", M, -0.53, 0.53, 4.15, 5.04, 0.022, [1, 1, 1], LV.kare); // kitabe
    kut("hsDemir", M, -3.2, 2.86, 0.6, 0.42, 0, 0.03, R.demir); levha("hsLevha", M, -3.49, -2.91, 2.87, 3.27, 0.034, [1, 1, 1], LV.tabela);
    levha("vKhs", M, -W, W, 4.5, H, 0.012, [0.8, 0.75, 0.68], [0, 0, 3, 1]); dipler(M, W);
    for (const c of [K(-W + 0.03, 0.03), K(-W + 0.03, D - 0.03)]) { const q = 0.09, y = g; S.torna("hsTas", c, [[q * 1.5, y - 0.3], [q * 1.5, y + 0.16], [q * 1.15, y + 0.22], [q * 1.3, y + 0.28], [q, y + 0.34], [q, y + 3.4], [q, y + H - 0.32], [q * 1.3, y + H - 0.26], [q * 1.1, y + H - 0.2], [q * 1.6, y + H - 0.08], [q * 1.6, y + H]], cep ? 8 : 14, kar(R.tas[1], 0.97)); }
  }
  function kuzey() { // geçide bakan yüz; u = D/2 - b
    const M = DZ([-W, D], [-W, 0]), x = D / 2 - 1.8, en = 1.3; o.orgu(M, kotlar([-0.6, 0, 0.75, 2.75, 3.06, 4.15, H]), [-D / 2, D / 2], [{ u0: x - 0.87, u1: x + 0.87, alt: -2, ust: () => 3.06 }, { u0: x - 0.94, u1: x + 0.94, alt: 3.06, ust: sivF(0.94, 1.02, 3.06, x) }], { tz: 3 });
    o.pencere(M, x, en, 0.75, 2.75, { f: 0.22, ust: 0.02, alt: 0.4 }); kut("hsMermer", M, x, -0.5, 1.74, 0.85, -0.05, 0.02, kar(R.gri[0], 0.95)); kut("hsMermer", M, x, 2.76, 1.74, 0.3, -0.05, 0.03, R.mermer[1]); levha("hsLevha", M, x - 0.84, x + 0.84, 2.78, 3.04, 0.036, [1, 1, 1], LV.serit); o.alinlik(M, x, 3.08, 0.74, 0.82, 0.18, 17);
    kut("hsTas", M, 0, -0.5, D + 0.2, 0.62, 0, 0.13, kar(R.gri[0], 0.85)); cerc(M, [[-D / 2 - 0.1, 0.12], [D / 2, 0.12]], [[0, 0.13, 0.95], [0.03, 0.125, 1], [0.06, 0.09, 0.9], [0.09, 0.08, 1], [0.12, 0, 0.8]], kar(R.gri[1], 0.95), "hsTas"); levha("vKhs", M, -D / 2, D / 2, 4.5, H, 0.012, [0.8, 0.75, 0.68], [0.3, 0, 2.6, 1]); dipler(M, D / 2);
  }
  function dogu() { // avlu yüzü: beyaz sıva, köşede taş şerit; u = -a
    const M = DZ([W, D], [-W, D]), kx = 2.15, kw = 0.33, L = [[kx - kw, 0.35], ...sivN(kw, kw, 2.12, 14, kx).map((p) => p), [kx + kw, 0.35]], px = -1.9, pm = 0.525; yuzN("hsSiva", M, tr1(-W, W - 1.0, -0.6, H), 0, 0.25, R.siva, [L, tr1(px - pm, px + pm, 0.75, 2.55)]);
    o.orgu(it(M, 0, 0.006), kotlar([-0.6, 0, 2.6, H]), [W - 1.0, W], [], { en: [0.45, 0.56], tz: 5 }); kut("hsTas", M, W - 0.4, -0.5, 1.2, 0.62, 0, 0.13, kar(R.gri[0], 0.85));
    // mermer kapı sövesi
    { const e = 0.16, N = sivN(kw + e, kw + e, 2.12, 14, kx); yuzN("hsMermer", M, [[kx - kw - e, 0.12], ...N, [kx + kw + e, 0.12]], 0.03, 0.5, R.mermer[2], [L]); yan("hsMermer", M, [[kx - kw - e, 0.12], ...N, [kx + kw + e, 0.12]], 0.03, 0, kar(R.mermer[0], 0.8)); cerc(M, L.slice().reverse(), [[-0.015, 0.03, 0.8], [-0.03, 0.045, 1.02], [-0.06, 0.045, 1], [-0.075, 0.03, 0.75]], R.mermer[0], "hsMermer"); yan("hsMermer", M, [...L, L[0]], 0.03, -0.35, kar(R.mermer[1], 0.85)); kut("hsMermer", M, kx, 0.12, 2 * kw + 0.36, 0.25, -0.2, 0.08, R.mermer[2]); }
    kutK("hsTas", -2.2, D + 0.36, -0.3, 1.15, 0.48, 0.5, kar(R.gri[1], 0.95)); kut("hsMermer", M, kx, 2.63, 0.98, 1.13, 0, 0.025, R.mermer[1]); levha("hsLevha", M, kx - 0.45, kx + 0.45, 2.67, 3.72, 0.034, [1, 1, 1], LV.gul);
    o.pencere(M, px, 2 * pm, 0.75, 2.55, { f: 0.14, ust: 0.16, alt: 0.12, z: 0.012 }); levha("vKhs", M, -W, W, 4.6, H, 0.014, [0.55, 0.5, 0.45], [0, 0, 3, 1]); dipler(M, W, 0.8);
  }
  function guney() { // u = b - D/2; önde taş, geride sıva
    const M = DZ([W, 0], [W, D]), x = 2.6 - D / 2; o.orgu(M, kotlar([-0.6, 0, 2.6, H]), [-D / 2, x], [], { pal: R.yan, tz: 7, en: [0.6, 2.1] }); yuzN("hsSiva", M, tr1(x, D / 2, -0.6, H), -0.012, 0.25, kar(R.siva, 0.98)); levha("vKhs", M, -D / 2, D / 2, 3.9, H, 0.012, [0.8, 0.75, 0.66], [0.2, 0, 2.8, 1]); dipler(M, D / 2);
for (const K2 of [[[x + 0.06, 5.22], [x - 0.02, 5.02], [x - 0.12, 4.5], [x - 0.16, 3.4], [x - 0.13, 2.4], [x - 0.02, 2.02]], [[x + 0.06, 5.22], [x + 0.2, 4.95], [x + 0.36, 4.3], [x + 0.46, 3.5], [x + 0.62, 2.95], [x + 0.82, 2.72]]]) for (let i = 1; i < K2.length; i++) cubuk(S, "hsDemir", M(...K2[i - 1], 0.03), M(...K2[i], 0.03), 0.011, R.demir, 5); // kablo
  }
  function ust() {
    for (const [p, q] of [[[-W, 0], [W, 0]], [[W, 0], [W, D]], [[W, D], [-W, D]], [[-W, D], [-W, 0]]]) { const M = DZ(p, q), l = M.l / 2; cerc(M, [[-l, H], [l, H]], [[-0.02, 0, 0.7], [0, 0.05, 1], [0.05, 0.07, 1.02], [0.1, 0.1, 0.85], [0.16, 0.18, 0.95], [0.22, 0.28, 0.98], [0.26, 0.31, 0.8], [0.35, 0.33, 1]], () => kar(sec(R.yan), 0.9), "hsTas", { gonye: 1 }); for (const [a, h0, b, h1, k] of [[0.33, H + 0.35, 0.4, H + 0.35, 0.3], [0.4, H + 0.35, 0.4, H + 0.44, 0.42]]) Y("hsKursun").dort(M(-l - a, h0, a), M(l + a, h0, a), M(l + b, h1, b), M(-l - b, h1, b), [0, 0, 1, 0, 1, 0.1, 0, 0.1], kar(R.kursunK, k)); }
    const Z = D / 2, RK = 2.78, h0 = H + 0.44, h1 = H + 0.66, x1 = W + 0.4, y1 = Z + 0.4, n = 72, V = (a, b, h) => w(a, Z + b, h), kn = (i) => { const p = ((i % n) / n) * 4, k = Math.floor(p), t = p - k, C = [[-x1, -y1], [x1, -y1], [x1, y1], [-x1, y1]], a = C[k], b = C[(k + 1) % 4]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; };
    ag(Y("hsKursun"), (i, j) => { const [x, y] = kn(i), t = Math.atan2(y, x), q = j / 4; return V(x + (RK * Math.cos(t) - x) * q, y + (RK * Math.sin(t) - y) * q, h0 + (h1 - h0) * q ** 1.6); }, n, 4, (i, j) => kar(i % 6 < 3 ? R.kursunK : R.kursunA, 0.84 + 0.03 * j), (i, j) => [i * 0.1, j * 0.1]); if (!cep) for (let i = 0; i < n; i += 3) { const [x, y] = kn(i), t = Math.atan2(y, x); cubuk(S, "hsKursun", V(x, y, h0 + 0.012), V(RK * Math.cos(t), RK * Math.sin(t), h1 + 0.012), 0.014, kar(R.kursunK, 0.8), 4); }
    // basık kubbe: açık-koyu almaşan kurşun levhalar
    const DL = 24, m = cep ? 7 : 12, HK = 1.72, f = (t, v) => { const e = v * PI / 2; return V(RK * Math.cos(e) ** 0.94 * Math.cos(t), RK * Math.cos(e) ** 0.94 * Math.sin(t), h1 - 0.05 + HK * Math.sin(e)); };
    for (let i = 0; i < DL; i++) { const a = (i / DL) * 2 * PI, b = ((i + 1) / DL) * 2 * PI, c = i % 2 ? R.kursunA : R.kursunK, t = r(); ag(Y("hsKursun"), (x, j) => f(a + ((b - a) * x) / 3, (j / m) * 0.995), 3, m, (x, j) => kar(c, (0.93 + 0.08 * t) * (1 - 0.1 * Math.max(0, Math.sin(j * 1.3 + i * 2 + x))))); for (let j = 0; j < m; j++) cubuk(S, "hsKursun", f(a, j / m), f(a, Math.min(0.97, (j + 1) / m)), 0.013, kar(R.kursunK, 0.86), 4); } S.torna("hsKursun", K(0, Z), [[RK + 0.03, g + h1 - 0.06], [RK + 0.05, g + h1 - 0.02], [RK + 0.01, g + h1 + 0.03]], 60, kar(R.kursunK, 0.8)); S.torna("hsKursun", K(0, Z), [[0.2, g + h1 + HK - 0.07], [0.12, g + h1 + HK + 0.0], [0.03, g + h1 + HK + 0.08]], 14, R.kursunK); S.alem(K(0, Z), g + h1 + HK, 0.2);
  }
  // Sağ arkadaki beyaz sıvalı, kemerli pencereli yapı ve önündeki büyük ağaç
  { const once = o.yap; o.yap = () => { once(); const A2 = sokakK(S, 608); { const p = K(10.4, 12.5), z = g; A2.blok("duz", p, U, z - 0.5, 6.4, 5.4, 6.2, "#e9e6df"); for (const [dz, l, w] of [[5.7, 7.2, 6.2], [5.95, 5.6, 4.6], [6.2, 3.8, 2.9]]) A2.blok("duz", p, U, z + dz, l, w, 0.26, "#a5583c"); for (const a of [8.8, 11.6]) { const q = K(a, 9.76); A2.blok("duz", q, U, z + 3.1, 0.95, 0.1, 1.5, "#2c3034"); for (const [k, h] of [[0.42, 4.6], [0.3, 4.75], [0.16, 4.86]]) A2.blok("duz", q, U, z + h, 2 * k, 0.1, 0.16, "#2c3034"); } agacKoy(S, [["cinar", K(14.6, 4.6), 0.85, "ihlamur"]]); } }; }
  { const b0 = { ...o.bakis }, k0 = o.hedefKay || [0, 0]; o.bakisSec = () => { const dik = globalThis.innerWidth < globalThis.innerHeight * 0.8; Object.assign(o.bakis, b0, dik ? { d: 23 } : {}); }; o.bakisSec(); } // dar telefon ekranında yapının tamamı sığsın
  return o;
}
