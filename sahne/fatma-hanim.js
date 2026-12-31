// FATMA HANIM TÜRBESİ (Edirne, Hacılar Ezanı Mezarlığı, 1573-74): altı taş ayaklı, taş çatılı açık türbe; ortasında mermer lahit.
// Dayanak: Commons'taki tek serbest fotoğraf (Ali Osman Dilekoğlu, CC BY-SA 4.0). Oranlar fotoğrafa oturtulan kamerayla bulundu, ölçek haritadaki 4,6 x 3,5 m sınırdan.
// Haritadaki sınır uzun kenarı yola koşut gösteriyor; fotoğrafta yola kısa kenar bakıyor. Yön fotoğraftan alındı.
// K(a, b): a yola doğru (güneybatı), b güneydoğu; h türbe döşemesinden metre.
import { rasgele } from "./dokular.js";
import { yum } from "./bursa-ortak.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { arac, kar } from "./burmali-minare-ortak.js";
import { fhMalzeme, R } from "./fatma-hanim-doku.js";
import { ayikla, katman, dortgen, lahit, dikTas, otlar } from "./fatma-hanim-ortak.js";
import { cevre30, YES } from "./cevre30.js";
import { renkAyar } from "./renk31.js";

const PI = Math.PI, A = 2.06, C = 1.5, w0 = 0.23, H1 = 2.34, H2 = 3.72, SET = 0.36, PA = [-2.95, 3.1], PB = 2.35;
const kem = (W, H, y, x0 = 0) => (x) => { const s = Math.min(1, Math.abs(x - x0) / W); return y + H * (0.6 * Math.sqrt(Math.max(0, 1 - s ** 2.4)) + 0.4 * (1 - s)); };
const bur = (y) => (x) => { const s = Math.abs(x); return s >= 1.27 ? y : s > 0.92 ? y + 0.07 + 0.4 * Math.sqrt(Math.max(0, 1 - ((s - 0.92) / 0.35) ** 2)) : y + 0.6 + 0.09 * (1 - s / 0.92); };
export function fatmaHanim(S) {
  const O = [0, 0], U = [-0.566, -0.8244], K = (a, b) => [O[0] + a * U[0] - b * U[1], O[1] + a * U[1] + b * U[0]], ab = (x, y) => { const X = x - O[0], Z = y - O[1]; return [X * U[0] + Z * U[1], -X * U[1] + Z * U[0]]; }, yz = S.ham(...O), g = yz + SET, r = rasgele(1573);
  const P = arac(S, { K, U, g, r, n: { tas: "fhTas", silme: "fhTas", demir: "fhKursun", ahsap: "fhTas" }, pal: R.tas, koyu: R.koyu, derz: R.derz, sira: 0.46 }), { cep, Y, sec, w, dk, DZ, kutK, orgu, yan, levha, cerc } = P;
  const plat = (a, b, d = 0) => a > PA[0] - d && a < PA[1] + d && Math.abs(b) < PB + d; let kat = g;
  const o = {
    g, K, ab, merkez: O, yari: 5, on: [K(0, -1)[0] - O[0], K(0, -1)[1] - O[1]], tepe: 4.6, vakit: "ogle", duz: [7, 24], eskiMezar: true, T: (a, b) => K(a, b),
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, Math.abs(a) - 4), Math.max(0, Math.abs(b) - 7)); return d > 12 ? h : yz - 0.02 + 0.05 * Math.sin(a * 1.7) * Math.cos(b * 1.3) + (h - yz) * yum(0, 12, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); kat = S.h(x, y); if (Math.abs(a - 3.45) < 0.4 && b > -9 && b < 14) return false; if (plat(a, b)) { kat = g; for (const p of [-A, 0, A]) if (Math.abs(a - p) < 0.45 && Math.abs(Math.abs(b) - C) < 0.45) return false; return !(Math.abs(a) < 1.35 && Math.abs(b) < 0.65); } },
    get icKat() { return kat; }, dolu: [dk(...PA, -PB, PB)], sil: (b) => Math.hypot(b.m[0] - O[0], b.m[1] - O[1]) < 4, alan: [["mezarlik", dk(-11, 3.3, -9, 9)], ["kaldirimZ", dk(3.6, 5.7, -16, 18)]], engeller: [],
    agac: [["cam", -4.6, 1.9, 0.92], ["cam", -2.2, 4.6, 1.0], ["cam", 0.9, 5.6, 1.05], ["cam", 2.0, 10.5, 1.1], ["cam", 1.6, 7.6, 0.95], ["cam", -9.2, -3.6, 0.95], ["cam", -8.6, 5.5, 1.05], ["cinar", -13, 1, 0.75], ["cinar", -12.5, -5, 0.6]].map(([t, a, b, k]) => [t, ...K(a, b), k]),
    yayDar: [-10, 10], bakis: { u: [K(0.56, -0.83)[0] - O[0], K(0.56, -0.83)[1] - O[1]], e: 0.08, d: 10 }, hedefKay: [0, 0], yuru: [...K(4.9, 9.5), ...K(4.7, 5.5)], icMalzeme: () => fhMalzeme(cep)
  };
  o.ziyaret = () => [
    { yol: [w(6.6, -9.5, 2.1), w(4.3, -7.0, 1.35)], bak: w(-0.1, 0, 1.75), ad: "Fatma Hanım Türbesi", yazi: "Türbe Hacılar Ezanı Mezarlığı'nın yol kıyısındadır. Kitabesine göre burada Mimar Sinan'ın torunu Fatma Hanım yatar; vefatı 1573-74 yıllarına tarihlenir." },
    { yol: [w(1.4, -5.6, 1.3), w(-0.6, -5.4, 1.3)], bak: w(0, 0, 2.2), ad: "Altı ayak ve kemerler", yazi: "Altı taş ayak uzun kenarlarda ikişer sivri, kısa kenarlarda birer basık kemerle birbirine bağlanır. Üstünü taş kaplı alçak bir çatı örter." },
    { yol: [w(-1.6, -3.4, 1.75), w(-1.1, -1.75, 1.7)], bak: w(-0.1, 0.15, 0.4), ad: "Mermer lahit", yazi: "Ortadaki mermer lahdin kapağı sırtlıdır, iki ucunda oymalı taşlar bulunur. Üzerindeki yazı fotoğraftan okunamadığı için modele yazılmadı; yerinde yalnız bezeme vardır." },
    { yol: [w(-2.0, -3.9, 1.3), w(-2.9, -6.0, 1.3)], bak: w(0.6, -3.6, 0.5), ad: "Hazire", yazi: "Türbenin çevresinde sırtlı lahitler ve sivri uçlu eski mezar taşları sıralanır. Arkadaki kızılçamlar mezarlığın içindedir." }
  ];
  o.insan = () => [[...K(4.7, 6), S.h(...K(4.7, 6)), K(0, 0), "bagli", "amca"]];
  o.yap = () => { kaide(); for (const a of [-A, 0, A]) for (const b of [-C, C]) ayak(a, b); ust(); cati(); lahit("fhMermer", "fhOyma", S, (x, y, h) => w(x, y, h), { L: 2.15, w: 0.4, c: R.mermer[2], r, k: 0.95 }); hazire(); korkuluk(); arka(); ayikla(S, o, (x, y) => { const [a, b] = ab(x, y); return a < -17 || a > 24 || b < -22 || b > 17; }); };

  function kaide() {
    // Döşeme: iri, araları açılmış taş levhalar
    const [a0, a1] = PA; let b = -PB; for (const e of [0.85, 0.95, 1.05, 0.95, 0.9]) { let a = a0; while (a < a1 - 0.01) { let l = 0.9 + r() * 0.9; if (a1 - a - l < 0.5) l = a1 - a; kutK("fhTas", a + l / 2, b + e / 2, -0.13, l - 0.014, e - 0.014, 0.13 + (r() - 0.5) * 0.012, kar(sec(R.doseme), 0.94 + r() * 0.1)); a += l; } b += e; }
    kutK("fhTas", (a0 + a1) / 2, 0, -0.14, a1 - a0 - 0.06, 2 * PB - 0.06, 0.1, kar(R.koyu[0], 0.45));
    for (const [p, q] of [[[a0 + 0.12, -PB + 0.12], [a1 - 0.12, -PB + 0.12]], [[a1 - 0.12, -PB + 0.12], [a1 - 0.12, PB - 0.12]], [[a1 - 0.12, PB - 0.12], [a0 + 0.12, PB - 0.12]], [[a0 + 0.12, PB - 0.12], [a0 + 0.12, -PB + 0.12]]]) { const M = DZ(p, q); orgu(M, [-1, -0.62, -0.34, -0.13], () => [-M.l / 2, M.l / 2], [], { p: R.doseme, ton: 0.8, kirli: 0, en: [0.5, 1.2] }); }
  }
  function ayak(a, b) {
    const V = (x, y, h) => w(a + x, b + y, h), L = [[-0.02, dortgen(w0, w0, 0.012)], [0.14, dortgen(w0, w0, 0.012)], [0.24, dortgen(0.218, 0.218, 0.075)]]; for (let i = 1; i <= 5; i++) L.push([0.24 + (1.72 * i) / 5, dortgen(0.218 - 0.002 * i, 0.218 - 0.002 * i, 0.075)]); const f = r(); katman(Y("fhTas"), V, L, (j, h) => kar(sec(R.tas), (0.86 + 0.12 * Math.min(1, h / 0.6)) * (0.97 + 0.05 * Math.sin(h * 3 + f * 6))), { ust: false });
    katman(Y("fhTas"), V, [[1.96, dortgen(0.215)], [1.975, dortgen(0.255)], [2.03, dortgen(0.258)], [2.04, dortgen(0.216)], [2.13, dortgen(0.225)], [2.2, dortgen(0.262)], [2.24, dortgen(0.262)], [2.25, dortgen(0.28)], [2.325, dortgen(0.283)]], kar(R.tas[2], 0.98)); katman(Y("fhKursun"), V, [[2.322, dortgen(0.29)], [2.345, dortgen(0.29)]], R.kursun);
  }
  function ust() {
    const a = A + w0, b = C + w0, y0 = H1 + 0.1, uz_ = [1, -1].map((s) => ({ u0: s * A / 2 - 0.8, u1: s * A / 2 + 0.8, alt: 0, ust: kem(0.8, 0.8, y0, s * A / 2) })), ks = [{ u0: -1.27, u1: 1.27, alt: 0, ust: bur(y0) }], kot = [H1, H1 + 0.48, H1 + 0.95, H2], oz = { ust: 9, en: [0.8, 1.5], kirli: 0, iz: 0.2, ton: 1.16, kaba: 0.002 };
    for (const [p, q, del] of [[[-a, -b], [a, -b], uz_], [[a, -b], [a, b], ks], [[a, b], [-a, b], uz_], [[-a, b], [-a, -b], ks]]) {
      const M = DZ(p, q), l = M.l / 2, N = DZ(q, p), d2 = -2 * w0; orgu(M, kot, () => [-l, l], del, oz); orgu(N, kot, () => [-l + 2 * w0, l - 2 * w0], del, { ...oz, d0: 2 * w0, ton: 1.05, iz: 0 });
      for (const D of del) { const n = cep ? 18 : 30, E = [[D.u0, H1]]; for (let i = 0; i <= n; i++) { const t = -Math.cos((i / n) * PI), u = (D.u0 + D.u1) / 2 + (t * (D.u1 - D.u0)) / 2; E.push([u, D.ust(u + (i === n ? -1e-4 : i ? 0 : 1e-4))]); } if (del === ks) { const s = E.findIndex((e) => e[0] > -0.92), t = E.findIndex((e) => e[0] > 0.92); E.splice(t, 0, [0.919, y0 + 0.6], [0.921, y0 + 0.47]); E.splice(s, 0, [-0.921, y0 + 0.47], [-0.919, y0 + 0.6]); } E.push([D.u1, H1]);
        yan("fhTas", M, E, 0, d2, (i) => kar(R.tas[i >> 3 & 3], 0.84)); cerc(M, E, [[0, 0, 0.6], [0, 0.03, 1.02], [0.05, 0.05, 1.06], [0.07, 0.025, 0.6], [0.2, 0.045, 1.04], [0.22, 0, 0.5]], (i) => kar(R.tas[((i + 3) >> 3) % 5], 1.0), "fhTas"); } }
    Y("fhTas").duz(dk(-a + 0.4, a - 0.4, -b + 0.4, b - 0.4), null, g + H2 - 0.22, kar(R.koyu[0], 0.8));
  }
  function cati() {
    // Saçak silmesi, sonra taş kaplı alçak kırma çatı; üstü yosun ve çam iğnesi tutmuş
    const a = A + w0, b = C + w0, k = (d) => dortgen(a + d, b + d), V = (x, y, h) => w(x, y, h); katman(Y("fhTas"), V, [[H2 - 0.01, k(0)], [H2, k(0.05)], [H2 + 0.05, k(0.055)], [H2 + 0.06, k(0.1)], [H2 + 0.13, k(0.2)], [H2 + 0.16, k(0.24)], [H2 + 0.165, k(0.3)], [H2 + 0.27, k(0.33)], [H2 + 0.285, k(0.3)]], (j) => kar(R.tas[j % 5], j < 4 ? 0.88 : 0.66));
    const e = 0.32, A2 = a + e, B2 = b + e, h0 = H2 + 0.275, sr = 0.52, n = cep ? 14 : 30, m = cep ? 6 : 12, gr = (x, y) => 0.022 * Math.sin(x * 7.1 + y * 3.3) + 0.016 * Math.sin(x * 13.7 - y * 9.1), yuz = [[[-A2, -B2], [A2, -B2], [-(A2 - B2), 0], [A2 - B2, 0]], [[A2, -B2], [A2, B2], [A2 - B2, 0], [A2 - B2, 0]], [[A2, B2], [-A2, B2], [A2 - B2, 0], [-(A2 - B2), 0]], [[-A2, B2], [-A2, -B2], [-(A2 - B2), 0], [-(A2 - B2), 0]]];
    for (const [p, q, s, t] of yuz) ag(Y("fhCati"), (i, j) => { const u = i / n, v = j / m, x0 = p[0] + (q[0] - p[0]) * u, y0 = p[1] + (q[1] - p[1]) * u, x1 = s[0] + (t[0] - s[0]) * u, y1 = s[1] + (t[1] - s[1]) * u, x = x0 + (x1 - x0) * v, y = y0 + (y1 - y0) * v; return w(x, y, h0 + sr * v + (j ? gr(x, y) : 0)); }, n, m, (i, j) => { const v = Math.sin(i * 0.9 + j * 1.7) + Math.sin(i * 0.37 - j * 0.8); return kar(R.cati[Math.floor((v + 2) * 1.24) % 5], 0.74 + r() * 0.2); }, (i, j) => [i * 0.05, j * 0.05]);
    if (!cep) otlar(S, "fhBitki", w, 60, (z) => { const x = (z() - 0.5) * 2 * A2 * 0.9, y = (z() - 0.5) * 2 * B2 * 0.9; return [x, y, h0 + sr * Math.min(1, Math.min(A2 - Math.abs(x), B2 - Math.abs(y)) / B2)]; }, r, { boy: [0.03, 0.09] });
  }
  function hazire() {
    const yer = (a, b) => S.h(...K(a, b)) - g, T = (a, b, tip, H, q, c = sec(R.mermer)) => dikTas(S, "fhMermer", K(a, b), S.h(...K(a, b)), U, { tip, H, w: q, c, r, cep });
    // fotoğrafın önündeki üç lahit
    for (const [a, b, L, k, c] of [[0.35, -3.35, 1.9, 1, R.gri[1]], [0.55, -4.75, 1.75, 1.05, R.mermer[3]], [-0.35, -6.2, 1.85, 0.95, R.gri[0]]]) { const e = (r() - 0.5) * 0.12, z = yer(a, b) - 0.04; kutK("fhMermer", a, b, z - 0.2, L + 0.25, 0.95, 0.22, kar(c, 0.75)); lahit("fhMermer", "fhOyma", S, (x, y, h) => w(a + x - y * e, b + y + x * e, z + h), { L, w: 0.38, c, r, k }); }
    for (const q of [[-4.3, -4.95, "dort", 2.2, 0.17], [-7.2, -4.9, "dort", 1.95, 0.16], [-5.0, -2.9, "dort", 1.25, 0.13], [-4.0, -6.6, "levha", 1.9, 0.17], [-5.3, -1.1, "kirik", 0.75, 0.11], [-4.4, 0.7, "sekiz", 1.05, 0.12], [-3.1, 1.0, "kirik", 0.9, 0.11], [-6.9, -4.4, "levha", 1.2, 0.15], [-2.4, 3.3, "sekiz", 0.95, 0.11], [-1.2, 3.6, "dort", 1.15, 0.11], [0.3, 3.9, "dort", 1.0, 0.1], [2.4, 3.4, "levha", 0.95, 0.13], [2.5, 4.5, "dort", 1.1, 0.12], [1.3, 4.9, "levha", 0.85, 0.12], [-6.2, 1.5, "silindir", 1.2, 0.11], [-7.8, -0.7, "kavuk", 1.25, 0.12], [-8.4, -5.6, "sekiz", 1.4, 0.13], [-7.4, 3.8, "dort", 1.2, 0.12], [-4.8, 5.4, "levha", 1.1, 0.13], [-6.4, -8.2, "kirik", 1.0, 0.13], [2.7, 5.4, "dort", 1.2, 0.13], [2.9, 6.6, "levha", 1.1, 0.14], [1.9, 5.9, "dort", 1.3, 0.12]]) T(...q);
    for (const [a, b] of [[-5.0, -2.9], [-7.2, 0.6]]) kutK("fhMermer", a, b, yer(a, b) - 0.2, 1.9, 0.7, 0.3, kar(R.mermer[3], 0.8));
    otlar(S, "fhBitki", w, cep ? 420 : 2200, (z) => { const a = -10.5 + z() * 13.6, b = -8.5 + z() * 17; if (plat(a, b, 0.05)) return; const t = Math.sin(a * 0.9) + Math.sin(b * 1.1 + a * 0.4); if (t < -0.3 && z() < 0.75) return; return [a, b, yer(a, b)]; }, r, { boy: [0.08, 0.42], L: R.ot });
    otlar(S, "fhBitki", w, cep ? 60 : 260, (z) => { const a = 0.6 + z() * 2.5, b = -PB - 0.15 - z() * 1.6; return [a, b, yer(a, b)]; }, r, { boy: [0.2, 0.55], L: R.ot });
  }
  function korkuluk() {
    // Yol boyunca yuvarlak sırtlı taş korkuluk: iri dikmeler, arada dar yarıklı levhalar
    const x = 3.45, b0 = -9, b1 = 14, ad = 2.3, y = (b) => S.h(...K(x, b)) - g; for (let b = b0; b < b1 - 0.1; b += ad) { const c = sec(R.mermer), z = y(b + ad / 2), M = DZ([x - 0.1, b + ad], [x - 0.1, b]);
      kutK("fhMermer", x, b + ad / 2, z - 0.3, 0.3, ad, 0.42, kar(c, 0.8)); const n = 9; for (let i = 0; i < n; i++) kutK("fhMermer", x, b + 0.2 + ((i + 0.5) * (ad - 0.4)) / n, z + 0.1, 0.12, ((ad - 0.4) / n) * 0.68, 0.52, kar(c, 0.9));
      const m = 8; for (let i = 0; i < m; i++) { const a0 = (i / m) * PI, a1 = ((i + 1) / m) * PI, q = (t, B) => w(x + 0.14 * Math.cos(t), B, z + 0.68 + 0.13 * Math.sin(t)); Y("fhMermer").dort(q(a0, b), q(a0, b + ad), q(a1, b + ad), q(a1, b), [0, 0, 0.5, 0, 0.5, 0.05, 0, 0.05], kar(c, 0.8 + r() * 0.05)); } kutK("fhMermer", x, b + ad / 2, z + 0.6, 0.28, ad, 0.09, c); }
    for (let b = b0; b <= b1 + 0.1; b += ad) { const z = y(b), c = sec(R.mermer), n = 8; kutK("fhMermer", x, b, z - 0.35, 0.36, 0.44, 0.45, kar(c, 0.8)); const E = [[-0.17, 0.1], ...Array.from({ length: n + 1 }, (_, i) => [-0.17 * Math.cos((i / n) * PI), 0.92 + 0.15 * Math.sin((i / n) * PI)]), [0.17, 0.1]]; for (const s of [-1, 1]) for (let i = 1; i < E.length - 1; i++) { const p = [E[0], E[i], E[i + 1]].map(([v, h]) => w(x + s * 0.13, b + v, z + h)); Y("fhMermer").dort(...(s > 0 ? [p[0], p[2], p[1], p[1]] : [p[0], p[1], p[2], p[2]]), [0, 0, 0.1, 0, 0.1, 0.2, 0, 0.2], c); } for (let i = 1; i < E.length; i++) { const [p, q] = [E[i - 1], E[i]]; Y("fhMermer").dort(w(x + 0.13, b + p[0], z + p[1]), w(x - 0.13, b + p[0], z + p[1]), w(x - 0.13, b + q[0], z + q[1]), w(x + 0.13, b + q[0], z + q[1]), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], kar(c, 1.02)); } }
    (S.duvarHat ||= []).push([K(x, b0), K(x, b1)]);
  }
  function arka() { const b = 8.2, a0 = -15, a1 = 2.9, yy = S.h(...K(-6, b)) - g, M = DZ([a0, b], [a1, b]), l = M.l / 2; for (const [N] of [[M], [DZ([a1, b + 0.45], [a0, b + 0.45])]]) P.yuzN("fhMoloz", N, [[-l, yy - 1], [l, yy - 1], [l, yy + 1.05], [-l, yy + 1.05]], 0, 0.25); kutK("fhTas", (a0 + a1) / 2, b + 0.22, yy + 1.03, a1 - a0 + 0.1, 0.56, 0.1, R.koyu[0]); S.duvarHat.push([K(a0, b), K(a1, b)]); }
  // Çevre (30. tur): yalnız fotoğraflarda görülen parçalar
  renkAyar(o, { fhTas: [0.84, 0.79, 0.706], fhMermer: [0.88, 0.845, 0.774] }); // 31. tur: fotoğraftan ölçülen renk
  return cevre30(S, o, (A) => {
    // Çamların altındaki koyu, ibre dökülü toprak ve lahitlerin arasındaki alçak sarmaşık
    A.dokuk([-1.6, 3.8], 5, 760); for (const [x, y] of [[-4.6, 3.0], [-2.6, 3.4], [-0.4, 4.6], [1.4, 3.0], [-5.6, 5.0]]) A.cali([x, y], { R: 0.6, H: 0.34, n: 300, b: 0.06, K: YES.koyu });
  });
}
