// TURABÎ BABA TÜRBESİ (Kasımpaşa): uzun, tek katlı tuğla yapı; dört yuvarlak kemerli pencere, beyaz mızrak uçlu demir parmaklıklar, dişli tuğla saçak.
// Dayanak: Commons'taki tek serbest fotoğraf. Yer ve yön haritadaki türbe sınırından: görünen yüz doğu cephesinin kuzey yarısı (13,9 m). Yükseklik, pencere aralığı ve boyları fotoğrafın kamera çözümünden.
// Tahminler: güney, batı ve kuzey yüzler görünmüyor, sade çizildi. İçinin fotoğrafı yok, içi yapılmadı. Soldaki gri binanın yalnız sokak yüzü fotoğrafa dayanır.
// Yerel eksen: a cepheye bakanın sağına (kuzey), b cepheden dışarı (doğu), h cephenin sol dibinden yukarı; (0, 0) görünen yüzün ortası.
import { yum } from "./bursa-ortak.js";
import { cubuk } from "./hudayi.js";
import { kar, PI, yayN, aralikAc } from "./cimcime-ortak.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { eskime, silmeCok, orgu } from "./surici-orgu.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { D4, kapa } from "./vezir-ortak.js";
import { T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { aMalzeme, iz, agacEkle, ahsapKapla, evPencere, parke, tuglaKemer } from "./bulut-a-ortak.js";
import { direk } from "./bulut-a-cevre.js";

const R = { tugla: T_(["#cb8268", "#bd735c", "#d49078", "#ab634f", "#dc9c84", "#c47a62"]), kemer: T_(["#b06a57", "#a05c4c", "#ba7763"]), harc: renk("#a5826f"), sac: renk("#4a4d50"), demir: renk("#1d3d30"), beyaz: renk("#dcdcd4"), dograma: renk("#4d241c"), gri: renk("#97958e"), griK: renk("#a3a19a"), kapla: renk("#c3c5c4"), kaldirim: T_(["#a9a9a6", "#9d9d9b", "#b5b4b0", "#939391"]), derz: renk("#5f6060"), blok: T_(["#4c4b49", "#565552"]), ot: T_(["#55752f", "#6d8c3f", "#466427"]) };
const L = 13.93, HL = L / 2, H = 4.04, B0 = -13.25, A0 = -HL - 12.6, W = 0.6, S0 = 0.28, UZ = 1.68, XP = [2.28, 5.36, 8.44, 11.52], egim = (a) => -0.5 * yum(-HL, HL + 2, a);
const GRI = [[-HL, 0.0], [-HL - 8.2, 4.75], [-HL - 12, 4.75], [-HL - 12, 0.05]];

export function turabiBaba(S) {
  const X = eksen(S, [5.74, 7.1], 82.4, [12, 12], 0.12), { P, ab, W: V, g, hat, pol, t } = X, cep = !!S.cep;
  const o = sahneO(S, X, {
    yari: 7, tepe: 4.4, vakit: "ogle", icMalzeme: () => aMalzeme("trbi", S.cep, 1812), icKat: g, hedefKay: [X.t[0] * 0.2, X.t[1] * 0.2], bakisAyar: { u: -0.75, e: 0.06, d: 14.6, dik: { s: -0.5, e: 0.08, d: 17 } }, yayDar: [-2, 4], yama: { m: P(0, 4), y: 20 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, Math.abs(a) - 13), Math.max(0, -3 - b, b - 11)); return g - 0.05 + egim(a) + (h - g + 0.05 - egim(a)) * yum(0, 9, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (b < 0.45 && a < HL + 0.4 && b > B0 - 0.3) return false; if (a < -HL + 0.2 && b < 0.6 - (a + HL) * 0.58) return false; return b < 11 && a < 12 && a > -14 ? true : undefined; },
    dolu: [pol([[A0, 0], [HL, 0], [HL, B0], [A0, B0]]), pol(GRI)], sil: (b) => { const [a, c] = ab(...b.m); return Math.hypot(a + 7, c + 6.5) < 4 || (a < -10 && a > -60 && c > 5 && c < 40 && b.p?.length !== 4) || (a < -8 && a > -45 && c > 0 && c < 26); },
    alan: [["tasZ", pol([[-16, 11], [13, 11], [13, 0], [-16, 0]])]], agac: [], yuru: [...P(6, 8), ...P(-1, 5)]
  });
  o.ziyaret = () => [
    { yol: [V(-7.4, 8.2, 1.6), V(-7.0, 7.4, 1.6)], bak: V(0.6, 0, 1.75), ad: "Turabî Baba Türbesi", yazi: "Kasımpaşa’da, 1812’de vefat eden Kâdirî şeyhi Mehmed Turabî Efendi’nin türbesidir. Yanındaki tekke 1975’te yandı, geriye bu yapı kaldı. Sokağa bakan bu yüz fotoğrafa göre, görünmeyen öteki yüzler yaklaşık çizildi." },
    { yol: [V(-3.6, 5.0, 1.55), V(-2.9, 3.1, 1.5)], bak: V(XP[0] - HL + 0.5, 0, 1.45), ad: "Kemerli pencereler", yazi: "Pencerelerin kemerleri ve yan kuşakları duvardan hafifçe öne çıkan tuğlalarla örülmüştür. Demir parmaklıkların altında ve üstünde beyaz boyalı, mızrak uçlu döküm kuşaklar vardır." },
    { yol: [V(1.6, 5.2, 1.4), V(3.4, 4.0, 1.35)], bak: V(4.4, 0, 3.6), ad: "Tuğla saçak", yazi: "Saçağın altında dişler hâlinde dizilmiş bir tuğla sırası uzanır. Yapının çatısını tersaneden getirilen gemi direkleri taşır; çatı dışarıdan görünmez." },
    { yol: [V(1.4, 3.6, 1.4), V(1.4, 2.2, 1.35)], bak: V(XP[2] - HL, 0, 1.35), ad: "Pencerenin önünde", yazi: "İçeride Turabî Baba’nın ahşap parmaklıklı sandukası ve Kadırga Mimarı Mustafa Ağa’nın mermer mezarı bulunur. Yapı 2007’de onarılıp kütüphane olarak açıldı. İçinin fotoğrafı bulunamadığı için ziyaret pencerede biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  takimla(S, "trbi", o, R.tugla, R.harc, 1812); const { r, T_: T } = o, { Y, sec, pano, yanlar, kutu } = T, bo = "trbiBoya", tg = "trbiTugla";
  const bosluk = (x, w) => ({ h0: S0 - 0.16, h1: UZ + w, y: UZ, w: (h) => { if (h <= UZ) return [x - w, x + w]; const e = Math.sqrt(Math.max(0, w * w - (h - UZ) ** 2)); return [x - e, x + e]; } });

  function pencere(M, x) {
    const D = [[x - W, S0], [x + W, S0], ...yayN(W, W, UZ, 0, 26, x).reverse()], z = -0.3, d = 0.055, w1 = W + 0.27; yanlar(tg, M, kapa(D), d, z, kar(R.kemer[1], 0.75)); pano("trbiCam", M, D, z);
    // Öne çıkan tuğla kuşak: yanlarda sıra sıra, üstte ışınsal iki halka; altta eğik tuğla denizlik
    for (const s of [-1, 1]) { const K = 0.078, n = Math.round((UZ - S0 + 0.16) / K), k = (UZ - S0 + 0.16) / n; for (let i = 0; i < n; i++) { const c = kar(sec(R.kemer), 0.86 + r() * 0.28); const h = S0 - 0.16 + i * k; if (i % 2) kutu(tg, M, x + s * (W + 0.135), h + 0.005, 0.262, k - 0.01, -0.02, d + r() * 0.006, c); else { kutu(tg, M, x + s * (W + 0.066), h + 0.005, 0.124, k - 0.01, -0.02, d + r() * 0.006, c); kutu(tg, M, x + s * (W + 0.2), h + 0.005, 0.13, k - 0.01, -0.02, d + r() * 0.006, kar(c, 0.93)); } } pano("trbiHarc", M, s < 0 ? D4(x - w1, x - W, S0 - 0.16, UZ) : D4(x + W, x + w1, S0 - 0.16, UZ), d - 0.012, R.harc); yanlar("trbiHarc", M, [[x + s * w1, S0 - 0.16], [x + s * w1, UZ]].sort((a, b) => s * (a[1] - b[1])), d - 0.012, -0.02, kar(R.harc, 0.8)); }
    pano("trbiHarc", M, [...yayN(W, W, UZ, 0, 26, x), ...yayN(w1, w1, UZ, 0, 26, x).reverse()].reverse(), d - 0.012, R.harc); tuglaKemer(T, tg, M, x, UZ, W, W + 0.125, { d, K: R.kemer }); tuglaKemer(T, tg, M, x, UZ, W + 0.133, w1 - 0.002, { d: d + 0.004, K: R.kemer });
    for (let i = 0; i < 16; i++) { const e = (2 * w1 + 0.06) / 16; kutu(tg, M, x - w1 - 0.03 + (i + 0.5) * e, S0 - 0.2, e - 0.008, 0.075, -0.02, d + 0.05, kar(sec(R.kemer), 0.8 + r() * 0.3)); } kutu("trbiHarc", M, x, S0 - 0.13, 2 * W + 0.54, 0.05, -0.02, d + 0.02, R.harc); kutu(tg, M, x, S0 - 0.09, 2 * W, 0.09, z, 0.02, kar(R.kemer[0], 0.8));
    // Doğrama: kanatlar ve kemer içi
    const K = (u, h, w, b, q = z + 0.01, e = z + 0.07) => kutu("trbiAhsap", M, x + u, h, w, b, q, e, R.dograma); for (const s of [-1, 1]) { K(s * (W - 0.035), S0, 0.07, UZ - S0); K(s * 0.03, S0, 0.055, UZ - S0); K(s * (W / 2), S0, 0.035, UZ - S0); } for (const h of [S0, S0 + 0.5, S0 + 0.95, UZ - 0.08]) K(0, h, 2 * W, h > 1.5 || h === S0 ? 0.09 : 0.05); pano("trbiAhsap", M, [...yayN(W - 0.07, W - 0.07, UZ, 0, 24, x), ...yayN(W, W, UZ, 0, 24, x).reverse()].reverse(), z + 0.07, R.dograma); K(0, UZ, 0.05, W - 0.03);
    // Parmaklık: yeşil çubuklar, beyaz döküm kuşaklar, mızrak uçları
    const q = -0.04, n = 11, X2 = (i) => x - W + 0.05 + (i * (2 * W - 0.1)) / (n - 1), ht = 1.62; for (let i = 0; i < n; i++) cubuk(S, bo, M(X2(i), S0 + 0.02, q), M(X2(i), ht + 0.05, q), 0.0095, R.demir, 6); for (const h of [S0 + 0.05, S0 + 0.17, ht - 0.12, ht]) kutu(bo, M, x, h, 2 * W - 0.01, 0.02, q - 0.012, q + 0.012, R.beyaz);
    for (const [h, y] of [[S0 + 0.06, 1], [ht - 0.11, -1]]) for (let i = 0; i < n - 1; i++) { const u = (X2(i) + X2(i + 1)) / 2, e = (X2(1) - X2(0)) / 2; for (const s of [-1, 1]) { cubuk(S, bo, M(u + s * e * 0.95, h + 0.055 - y * 0.045, q), M(u + s * e * 0.55, h + 0.055 + y * 0.03, q), 0.009, R.beyaz, 5); cubuk(S, bo, M(u + s * e * 0.55, h + 0.055 + y * 0.03, q), M(u, h + 0.055 - y * 0.02, q), 0.009, R.beyaz, 5); } }
    for (let i = 0; i < n; i++) { const u = X2(i), k = i % 2 ? 0.17 : 0.25, C = M(u, 0, q).slice(0, 2); const T0 = g + ht + 0.01; if (Math.hypot(u - x, ht + k - UZ) < W - 0.02 || ht + k < UZ) S.torna(bo, C, [[0.008, T0], [0.02, T0 + k * 0.2], [0.009, T0 + k * 0.32], [0.026, T0 + k * 0.55], [0.014, T0 + k * 0.8], [0.002, T0 + k]], cep ? 5 : 8, R.beyaz); }
    // Alt kuşağın sarkık uçları
    for (let i = 0; i < n; i++) pano(bo, M, [[X2(i) - 0.024, S0 + 0.06], [X2(i), S0 + 0.005], [X2(i) + 0.024, S0 + 0.06]], q + 0.014, R.beyaz);
  }
  function duvarlar() {
    const M0 = hat([-HL, 0], [HL, 0]), ton0 = eskime(r, { H, ak: 0.22, nem: 0.32, leke: 0.12, nemH: 0.9, akH: 0.8 }), ton = (u, h) => ton0(u, h) * (0.99 + 0.05 * Math.sin(u * 0.9 + h * 1.7) * Math.sin(u * 0.37 - h)); const or = (M, u0, u1, h0, h1, ek = {}) => orgu(Y("Tugla"), Y("Harc"), M, { u0, u1, h0, h1, boy: [0.076, 0.084], en: [0.17, 0.27], g: 0.008, kose: 0.014, oyn: 0.008, pah: 0.009, kal: [-0.004, 0.012], dip: -0.008, K: R.tugla, harc: R.harc, ara: 0.2, ton, r, ince: !cep, ...ek });
    or(M0, 0, L, -1.0, 3.5, { delik: XP.map((x) => bosluk(x, W + 0.2)), ...(cep ? { en: [0.4, 0.7], boy: [0.16, 0.18] } : {}) }); for (const x of XP) pencere(M0, x); iz(T, "trbi", M0, 0, L, 2.4, 3.5, { d: 0.02, w: 7, k: 0.8, delik: [] }); iz(T, "trbi", M0, 0, L, -0.6, 0.12, { ad: "Nem", d: 0.02, w: 7 });
    const N = hat([HL, 0], [HL, B0]); const kb = { en: [0.24, 0.5], boy: [0.1, 0.11] }; or(N, 0, N.l, -1.2, 3.5, kb); const G = hat([HL, B0], [A0, B0]), D = hat([A0, B0], [A0, 0]); for (const Z of [G, D]) or(Z, 0, Z.l, -1.2, 3.5, { en: [0.7, 1.2], boy: [0.24, 0.26], ince: false }); kutu("trbiTugla", hat([A0, 0], [-HL, 0]), (L - 1.4) / 2, -1, 12.6, 5, -0.3, 0, R.tugla[1]);
    // Saçak: düz sıra, dişler, üstte taşan sıralar, ince sac kenar
    for (const [M, a, b, ince] of [[M0, -0.02, L, 1], [N, 0, N.l, 0]]) { or(M, a, b, 3.48, 3.56, { kal: [0.02, 0.03], dip: 0.012 }); kutu("trbiHarc", M, (a + b) / 2, 3.56, b - a, 0.1, -0.1, 0.008, kar(R.harc, 0.7)); const e = ince && !cep ? 0.145 : 0.3, m = Math.floor((b - a) / e); for (let i = 0; i < m; i++) { const u = a + (i + 0.5) * ((b - a) / m), p = (x, h, d) => M(u + x, h, d), c = kar(sec(R.tugla), 0.85 + r() * 0.3), y = Y("Tugla"), h0 = 3.565, h1 = 3.65, q = e * 0.45; y.dort(p(-q, h0, 0), p(0, h0, 0.085), p(0, h1, 0.085), p(-q, h1, 0), [0, 0, 0.02, 0, 0.02, 0.02, 0, 0.02], kar(c, 0.85)); y.dort(p(0, h0, 0.085), p(q, h0, 0), p(q, h1, 0), p(0, h1, 0.085), [0, 0, 0.02, 0, 0.02, 0.02, 0, 0.02], c); y.dort(p(-q, h0, 0), p(q, h0, 0), p(0, h0, 0.085), p(0, h0, 0.085), [0, 0, 0.02, 0, 0.02, 0.02, 0, 0.02], kar(c, 0.5)); }
      for (let i = 0; i < 4; i++) { const h = 3.655 + i * 0.08, d = 0.075 + (i > 1 ? 0.035 : 0) + i * 0.006; kutu("trbiHarc", M, (a + b) / 2, h, b - a, 0.08, -0.1, d, kar(R.harc, 0.85)); or(M, a, b, h, h + 0.08, { kal: [d + 0.002, d + 0.01], dip: d - 0.004, ton: () => 0.95 }); } }
    const p = pol([[A0, 0], [HL, 0], [HL, B0], [A0, B0]]); silmeCok(Y("Boya"), p, g, [[0.05, 3.97, 0.6], [0.17, 3.975, 0.7], [0.18, 3.99, 1], [0.18, 4.06, 1.1], [0.12, 4.085, 1.2], [-0.5, 4.2, 1.1]], R.sac); { const q = [[A0 + 0.4, -0.4], [HL - 0.4, -0.4], [HL - 0.4, B0 + 0.4], [A0 + 0.4, B0 + 0.4]], y = Y("Boya"), m0 = V(A0 + 4, B0 / 2, 5.0), m1 = V(HL - 4, B0 / 2, 5.0), F = (i) => V(...q[i], 4.17), u = [0, 0, 1, 0, 1, 1, 0, 1]; y.dort(F(0), F(1), m1, m0, u, R.sac); y.dort(F(1), F(2), m1, m1, u, kar(R.sac, 1.05)); y.dort(F(2), F(3), m0, m1, u, R.sac); y.dort(F(3), F(0), m0, m0, u, kar(R.sac, 0.95)); }
    // Köşede eski sıva izi ve ilk pencerenin altındaki taş
    S.kutu("trbiBeton", P(-HL + 2.0, 0.24), t, g - 0.3, 2.5, 0.46, 0.33, kar(R.kaldirim[2], 1.05), 0.8);
  }
  function griBina() {
    // Zemin kat düz sıva; üstte öne taşan ahşap kaplamalı kat
    const H1 = 3.85, H2 = 7.6; const F = hat(GRI[1], GRI[0]), LL = F.l, c = 0.9; pano("trbiSiva", F, D4(0, LL, -0.6, H1), 0, R.gri, undefined, [D4(1.2, 3.6, 0, 2.7)]); kutu(bo, F, 2.4, 0, 2.4, 2.7, -0.12, -0.08, R.griK); for (let h = 0.1; h < 2.7; h += 0.11) kutu(bo, F, 2.4, h, 2.36, 0.02, -0.09, -0.065, kar(R.griK, 0.8)); iz(T, "trbi", F, 0, LL, -0.4, 0.8, { ad: "Nem", d: 0.01, w: 7, delik: [D4(1.2, 3.6, -0.39, 0.79)] }); iz(T, "trbi", F, 0, LL, 2.75, H1, { d: 0.01, w: 7, k: 0.5 });
    const U = [[GRI[0][0] + 1.0 + c * 0.5, c * 0.866], [GRI[1][0] + c * 0.5, GRI[1][1] + c * 0.866], [-HL - 12, 5.6], [-HL - 12, -9], [-HL + 1.0, -9]]; const kose = [-HL + 1.0, 0.25]; U[0] = kose; const p = pol(U); const Z = p; Y("Boya").duz(Z.slice().reverse(), null, g + H1, kar(R.gri, 0.55), 4); U.forEach((q, i) => { const e = U[(i + 1) % U.length], N = hat(e, q), on = i === 0 || i === 4, xs = on ? (i ? [2.2, 5.4] : [2.0, 4.8, 7.6].filter((x) => x < N.l - 1)) : [], D = xs.map((x) => [x - 0.55, x + 0.55, 5.0, 6.7]); kutu("trbiDuz", N, N.l / 2, H1, N.l, 0.26, -0.1, 0.03, kar(R.kapla, 0.8)); ahsapKapla(T, "trbi", N, 0, N.l, H1 + 0.26, H2, { delik: D, c: R.kapla }); for (const x of xs) evPencere(T, "trbi", N, x, 5.0, 1.1, 1.7, {}); for (const u of [0.06, N.l - 0.06]) kutu("trbiDuz", N, u, H1, 0.14, H2 - H1, -0.05, 0.045, renk("#dcdcd8")); });
    silmeCok(Y("Duz"), p, g, [[0, H2 - 0.05, 0.8], [0.3, H2, 0.8], [0.32, H2 + 0.16], [0, H2 + 0.2]], renk("#d3d0c4")); Y("Boya").duz(p, null, g + H2 + 0.18, R.sac, 4); { const N = hat([-HL - 12, 4.75], [-HL - 12, -9]); pano("trbiSiva", N, D4(0, N.l, -0.6, H1), 0, R.gri); }
  }
  function sokak() {
    Y("Beton").duz(pol([[-HL - 9, 11], [13, 11], [13, 0], [-HL - 9, 0]]), null, g - 0.75, R.derz, 4); const z = (a) => egim(a), y = Y("Beton"), n = 24; for (let i = 0; i < n; i++) { const A = (k) => -HL - 9 + ((13 + HL + 9) * k) / n; y.dort(V(A(i), 11, z(A(i)) - 0.014), V(A(i + 1), 11, z(A(i + 1)) - 0.014), V(A(i + 1), 0, z(A(i + 1)) - 0.014), V(A(i), 0, z(A(i)) - 0.014), [0, 0, 1, 0, 1, 2, 0, 2], R.derz); }
    // Baskılı beton kaldırım: iki boy taş sırası dönüşümlü
    const at = (a, b) => a < -HL && b < (-HL - a) * 0.56; for (let j = 0, b = 0.02; b < 10.8; j++) { const d = j % 3 === 2 ? 0.28 : 0.46; parke(T, "Beton", V, [-HL - 9, 13, b, b + d], j % 3 === 2 ? 0.36 : 0.66, d, R.kaldirim, { z, atla: at, faz: 0, der: 0.008 }); b += d; }
    for (const a of [2.5, 5.5, 8.5, 11.4]) S.kutu("trbiTas", P(a, 9.2), t, g + egim(a) - 0.2, 0.5, 0.5, 0.72, sec(R.blok), 0.8);
    for (let i = 0; i < (cep ? 30 : 160); i++) { const a = -HL + 0.1 + r() ** 1.6 * 4.2; if (a > -HL + 0.8 && a < -HL + 3.2) continue; ot(Y("Ot"), V(a, 0.04 + r() * 0.1, 0), 0.04 + r() * 0.12, r, R.ot, 4); }
  }
  o.yap = () => {
    aralikAc(S, o, (x, y) => { const [a, b] = ab(x, y); return a > -HL - 26 && a < 13 && b > -14 && b < 12; }); bosalt(S, o, [[-HL - 26, 13, -14, 12]]); agacEkle(S, [["cinar", ...P(11.5, -2.5), 1.35, "cinar"], ["cinar", ...P(15.5, 0.6), 1.35, "cinar"], ["cinar", ...P(10.6, -7), 1.2, "cinar"], ["cinar", ...P(17, 7.5), 1.7, "cinar"], ["cinar", ...P(14, -10), 1.1, "cinar"]]);
    duvarlar(); griBina(); sokak(); direk(S, V, HL + 2.6, 3.6, { H: 5.6, kol: [[0.35, 0.95]], L: 1.9, c: renk("#8f9496"), h0: egim(HL + 2.6) });
  };
  return o;
}
