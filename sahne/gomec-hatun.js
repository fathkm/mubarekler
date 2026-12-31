// GÖMEÇ HATUN TÜRBESİ (Konya, Musallâ Mezarlığı; 13. yüzyıl sonu): eyvan biçimli Selçuklu türbelerinin en büyüğü. Halk arasında Kız Kulesi.
// Dayanak: Konyapedia maddesindeki ölçüler (Y. Erdemir: kuzey 10 m, güney 8 m, yanlar 9,20 m, yükseklik 12,25 m, eyvan 5,45 x 8,25 m, zemini 1,45 m), KÜRE Ansiklopedi ve Commons'taki serbest lisanslı fotoğraflar.
// Yapı haritada (OpenStreetMap) çizilmemiştir; yeri Vikipedi koordinatı ile yanından geçen yolun haritadaki çizgisinden bulundu. Kuzey cephenin tam karşıdan serbest fotoğrafı yok: düzeni alttan çekilmiş fotoğraflardan çıkarıldı.
import { renk, B, uz } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { yuz, sekilN, dortN, kemerN } from "./bursa-ortak.js";
import { tasDuvar, profil, ag, ot } from "./uc-kumbetler-orgu.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { kavak } from "./halime-hatun-doga.js";
import { ghMalzeme, DA, BS, BC, BN, KA, PB, PE, PC, FL, IA, IS, JW, ZS, HV, HA, HF, HT, HG, HM, HK, HC, SR } from "./gomec-hatun-doku.js";
import { cevre30, YES } from "./cevre30.js";
import { renkAyar } from "./renk31.js";

const PI = Math.PI, kar = (c, k) => c.map((v) => v * k), T_ = (L) => L.map((c) => renk(c));
const TUG = T_(["#c5a888", "#bea080", "#cbb090", "#b79878", "#c1a382", "#c8ab8b", "#b99778", "#b08a6c"]), ICT = T_(["#e4cdb3", "#ddc2a9", "#e9d4ba", "#dfc7ae", "#d8baa3", "#e2cab1", "#d7b4a1"]).map((c) => c.map((v, i) => v * [2.62, 2.5, 2.38][i])), DZ = renk("#ab9178"), IDZ = renk("#e4bda6").map((v) => v * 1.62), TAS = T_(["#b8a48e", "#c4a688", "#ae9f8d", "#be9f80", "#b9a791", "#c6ab8c", "#b3987c"]), MOL = T_(["#ccbab0", "#bdada6", "#d4c4b9", "#c3b2a9", "#d0bfb4", "#b4a7a2"]).map((c) => c.map((v, i) => v * [2.75, 2.68, 2.62][i])), SIVA = renk("#dbc9ab"), HAR = renk("#766250"), SPM = T_(["#b98668", "#a87258", "#c49578"]);

export function gomecHatun(S) {
  const C = [-2.0, -7.4], n = [-0.375, 0.927], e = [n[1], -n[0]], P = (a, b) => [C[0] + e[0] * a + n[0] * b, C[1] + e[1] * a + n[1] * b], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * e[0] + Y * e[1], X * n[0] + Y * n[1]]; };
  const r = rasgele(1290), G = S.ham(...C) + 0.05, W = (a, b, h) => [...P(a, b), G + h], Q = (a0, a1, b0, b1) => [P(a0, b0), P(a1, b0), P(a1, b1), P(a0, b1)]; let cep = !!S.cep; // telefon bilgisi kurucudan sonra gelir
  const DIS = [[-DA, BS], [DA, BS], [DA, PB - PE], [DA + PC, PB], [DA, PB + PE], [DA, BC], [KA, BC], [KA, BN], [-KA, BN], [-KA, BC], [-DA, BC], [-DA, PB + PE], [-DA - PC, PB], [-DA, PB - PE]];
  let kat = G + FL;
  const serbest = (x, y) => {
    const [a, b] = ab(x, y), m = Math.abs(a); if (m > KA + 1 || b < BS - 1 || b > BN + 1.35) return undefined; kat = G + FL;
    if (b > BN - 0.05) { if (m < 0.95 && b < BN + 0.95) return true; if (m < 2.75 && b > BN + 0.2 && b < BN + 0.95) { kat = G + FL * Math.max(0, 1 - (m - 0.95) / 1.5); return true; } if (m < 2.6 && b < BN + 1.3) return m > 2.45 ? undefined : false; if (b > BN + 0.45) return undefined; return m < 2 && b < BN + 0.1; }
    if (b > BC - 0.35) return m < 2.0; if (b > IS + 0.35 && m < IA - 0.35) return !(Math.abs(a + 0.05) < 1.2 && b > -0.75 && b < 0.75);
    return m < DA + 0.4 || b > BC - 0.4 || Math.abs(b - PB) < PE ? false : undefined;
  };
  // Mezarlık yolunun haritadaki çizgisi; fotoğraftaki asfalt genişliği verildi
  const YL = [[45.5, 9.8], [36.5, 4.9], [27.1, -0.1], [19.2, -6.2], [12, -11.6], [4.7, -16], [-6.1, -20.6], [-16.6, -23.7], [-27.9, -27.3], [-39.2, -32]], yN = YL.map((p, i) => { const a = YL[Math.max(0, i - 1)], b = YL[Math.min(YL.length - 1, i + 1)], l = uz(a, b); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; }), yol = [...YL.map((p, i) => [p[0] + yN[i][0] * 2.6, p[1] + yN[i][1] * 2.6]), ...YL.map((p, i) => [p[0] - yN[i][0] * 2.6, p[1] - yN[i][1] * 2.6]).reverse()];
  const o = {
    merkez: P(0, 0), yari: 6.6, on: n, serbest, get icKat() { return kat; }, tepe: 12.6, icMerkez: P(0, 0), dolu: [DIS.map((q) => P(...q)), Q(-2.45, 2.45, BN, BN + 0.95)], P, ab, T: P, G, W, r,
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, Math.abs(a) - 9), Math.max(0, Math.abs(b) - 10)), t = Math.min(1, d / 18); return G + (h - G) * t * t * (3 - 2 * t); },
    sil: (b) => Math.hypot(b.m[0] - C[0], b.m[1] - C[1]) < 9,
    alan: [["mezarlik", Q(-19, 18, -9, 22)], ["cim", Q(-15, 15, -14, 18)], ["toprak", Q(-14.5, -5, -13.5, 9.5)], ["toprak", Q(5, 14.5, -13.5, 9.5)], ["asfalt", yol], ["kaldirimZ", Q(-6.4, 6.4, -7.0, BN + 1)], ["kaldirimZ", Q(-3.4, 3.4, BN + 1, BN + 3.1)], ["kaldirimZ", Q(-1.1, 1.1, BN + 3.1, 19)]],
    agac: [["cam", ...P(9.4, 6.4), 0.62], ["cinar", ...P(-21, 5), 0.8], ["cinar", ...P(15, 13), 0.85], ["cinar", ...P(-15, -21), 0.9], ["cinar", ...P(17, -14), 0.95]],
    vakit: "ogle", bakis: { u: [e[0] * -0.72 + n[0] * 0.7, e[1] * -0.72 + n[1] * 0.7], e: 0.13, d: 22 }, yuru: [...P(-3, 12), ...P(0, 4)], engeller: [], icMalzeme: () => ghMalzeme(S.cep)
  };
  o.ziyaret = () => [
    { yol: [W(-13.5, 14.5, 3.6), W(-8.5, 13.2, 2.0)], bak: W(0.5, 3, 5.6), ad: "Gömeç Hatun Türbesi", yazi: "Selçuklu sultanı IV. Kılıcarslan'ın hanımı ve III. Gıyâseddin Keyhusrev'in annesi Gömeç Hatun'un türbesi. Eyvan biçimli Selçuklu türbelerinin en büyüğüdür. Kitâbesi yoktur; 13. yüzyılın sonlarına tarihlenir." },
    { yol: [W(-12.5, -10.5, 2.2), W(-9.6, -11.6, 1.8)], bak: W(-1.2, -3, 5.2), ad: "Kız Kulesi", yazi: "Alt bölümü kesme taş, üstü tuğladır. Duvarların üstünü dolaşan kale dişleri yüzünden halk ona Kız Kulesi der. Yanlardaki üçgen çıkıntılar duvarı destekleyen payandalardır." },
    { yol: [W(-2.5, 12.5, 1.8), W(-0.6, 9.4, 1.7)], bak: W(0, 4.4, 6.4), ad: "Yüksek cephe", yazi: "Kuzey cephesi yapının kendisini aşan yüksek bir duvardır ve yerden 12,25 metreye ulaşır. Eski fotoğraflara göre mavi ve patlıcan moru çinilerle kaplıydı." },
    { yol: [W(0, 7.4, 2.1), W(0, 5.5, 3.0)], bak: W(-0.6, 4.15, 8.4), ad: "Kalan çiniler", yazi: "Kemerin iç yüzünde kilim desenli mozaik çiniler, çerçevenin üst kenarında kabartma dallı koyu bir kuşak durur. Köşe sütuncelerinin başlıklarında da çini izleri vardır." },
    { yol: [W(0.4, 4.6, 3.1), W(0.5, 4.3, 3.2)], bak: W(-0.1, -3.4, 2.35), ad: "Eyvan", yazi: "Ziyaret yeri kuzeye açık, sivri beşik tonozlu bir eyvandır: 5,45 metre genişlik, 8,25 metre derinlik. Tonozun bir zamanlar sıvalı ve renkli nakışlı olduğu kaydedilir." },
    { yol: [W(1.9, 2.9, 3.1), W(2.0, 2.5, 3.3)], bak: W(-0.6, -3.0, 1.9), ad: "Güneydeki niş", yazi: "Kıble duvarındaki sade nişin sonradan açıldığı düşünülür. Üstündeki levha 1951 onarımını anlatır. Yerdeki iki mermer parça bugün eyvanın ortasında durur." },
    { yol: [W(-1.8, 0.2, 3.1), W(-1.6, 1.6, 3.1)], bak: W(0, 9, 2.2), ad: "Alttaki mezar odası", yazi: "Asıl kabirler eyvanın altındaki cenazeliktedir. Kaynaklarda orada dört sanduka bulunduğu yazılıdır; bugün hiçbiri kalmamıştır. Türbenin yanında aynı adı taşıyan bir medrese de vardı." }
  ];
  o.insan = () => [[...P(-2.6, 7.6), S.h(...P(-2.6, 7.6)), P(0, 2), "dua", "amca"], [...P(-3.4, 9.2), S.h(...P(-3.4, 9.2)), P(0, 4), "bagli", "genc"], [...P(3.0, 8.6), S.h(...P(3, 8.6)), P(0, 4), "dua", "hanim"]];
  o.yap = () => { cep = !!S.cep; if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => { const [a, b] = ab(x, y); return !(Math.abs(a) < 14 && b > -14 && b < 18); }); govde(); disler(); cephe(); eyvan(); merdiven(); cevre(); };

  /* ================= Örgüler ================= */
  const F_ = (p, q) => yuz(S, P(...p), P(...q), G), sira = (h0, h1) => { const L = [h0]; let j = Math.floor(h0 / SR + 1.001); for (; j * SR < h1 - 0.02; j++) L.push(j * SR); L.push(h1); return L; };
  // Tuğla: her tuğla ayrı parça; telefonda aynı sıraları taşıyan kaplama
  function tugla(M, H0, H1, U, { delik = [], L = TUG, dz = DZ, renkF = () => 1, en = L === TUG ? [0.17, 0.25] : [0.2, 0.3] } = {}) {
    if (cep) { const s = []; for (let h = H0; h < H1 - 0.01; h += 0.5) s.push(h); s.push(H1); tasDuvar(S.b("ghTugla"), M, s, U, { r: () => 0.5, en: [0.8, 0.8], g: 0, gu: 0, dd: 0.02, delik, renk: (j, z, u, h) => { const k = renkF(u, h), c = L === TUG ? B : [1.12, 1.18, 1.28]; return kar(c, k); } }); return; }
    tasDuvar(S.b("ghTugla"), M, sira(H0, H1), U, { r, en, g: 0.0125, gu: 0.008, dd: 0.032, delik, derz: dz, kal: () => (r() - 0.5) * 0.028, renk: (j, z, u, h) => { const c = L[z() < 0.86 ? (z() * (L.length - 2)) | 0 : L.length - 1 - ((z() * 2) | 0)]; return kar(c, (L === TUG ? 0.9 + z() * 0.18 : 0.96 + z() * 0.1) * renkF(u, h)); } });
  }
  const tasH = [-0.7, 0, 0.36, 0.72, 1.06, 1.4, 1.74, 2.08, HT], tasRenk = (j, z) => kar(TAS[(z() * 7) | 0], 0.86 + z() * 0.24);
  const kesme = (M, U, { delik = [], H = tasH } = {}) => tasDuvar(S.b("ghTas"), M, H, U, { r, en: [0.55, 1.05], g: 0.008, gu: 0.007, dd: 0.026, delik, derz: renk("#8e7a68"), kal: () => (r() - 0.5) * 0.008, renk: tasRenk });
  // Dikine dizilmiş tuğla kuşak
  const dikine = (M, h0, h1, u0, u1, d = 0.045, L = ICT) => tasDuvar(S.b("ghParca"), (u, h, z = 0) => M(u, h, z + d), [h0, h1], () => [u0, u1], { r, en: [0.062, 0.085], g: 0.004, gu: 0.007, dd: 0.045, derz: IDZ, renk: () => kar(L[(r() * L.length) | 0], 0.75 + r() * 0.3) });
  // Yol boyunca çapraz dizili testere dişli tuğla sırası
  function testere(M, yol2, en, z, c = SPM) { const Y = S.b("ghParca"); for (let i = 0; i + 1 < yol2.length; i++) { const a = yol2[i], b = yol2[i + 1], l = uz(a, b), t = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], q = [-t[1], t[0]], m = Math.max(1, Math.round(l / 0.082)); for (let k = 0; k < m; k++) { const s0 = (k / m) * l, s1 = ((k + 1) / m) * l, sm = s0 + (s1 - s0) * 0.72, N = (s, w, d) => M(a[0] + t[0] * s + q[0] * w, a[1] + t[1] * s + q[1] * w, z + d), cc = kar(c[(r() * c.length) | 0], 0.8 + r() * 0.3), uv = [0, 0, 0.02, 0, 0.02, 0.03, 0, 0.03]; Y.dort(N(s0, 0, 0), N(sm, 0, 0.055), N(sm, en, 0.055), N(s0, en, 0), uv, cc); Y.dort(N(sm, 0, 0.055), N(s1, 0, 0), N(s1, en, 0), N(sm, en, 0.055), uv, kar(cc, 0.7)); for (const w of [0, en]) Y.dort(N(s0, w, 0), N(s1, w, 0), N(sm, w, 0.055), N(sm, w, 0.055), uv, kar(cc, 0.6)); } } }

  /* ================= Gövde: üç yüz ve payandalar ================= */
  const YUZ = [[[-DA, BS], [DA, BS], 0], [[DA, BS], [DA, PB - PE], 1], [[DA, PB - PE], [DA + PC, PB], 2], [[DA + PC, PB], [DA, PB + PE], 2], [[DA, PB + PE], [DA, BC], 3], [[-DA, BC], [-DA, PB + PE], 3], [[-DA, PB + PE], [-DA - PC, PB], 2], [[-DA - PC, PB], [-DA, PB - PE], 2], [[-DA, PB - PE], [-DA, BS], 1]];
  function govde() {
    for (const [p, q, t] of YUZ) {
      const F = F_(p, q), l = F.l / 2, kuzey = q[1] > p[1], goz = t === 0 ? [-2.7, 0.1, 2.8] : t === 1 ? [kuzey ? -0.75 : 0.75, kuzey ? 0.9 : -0.9] : [], maz = t === 0 ? [0] : t === 1 || t === 3 ? [t === 1 ? (kuzey ? 0.55 : -0.55) : 0] : [], M = F.V;
      kesme(M, () => [-l, l], { delik: maz.map((x) => ({ u0: x - 0.09, u1: x + 0.09, alt: 0.74, ust: () => 1.2 })) }); for (const x of maz) { F.dik("ghKara", x - 0.11, x + 0.11, 0.7, 1.24, -0.03); }
      // Köşelerde taş bir sıra daha yükselir
      const kose = t === 0 ? [[-l, -l + 0.62], [l - 0.55, l]] : t === 1 ? [kuzey ? [-l, -l + 0.5] : [l - 0.5, l]] : []; for (const [a, b] of kose) kesme(M, () => [a, b], { H: [HT, HT + 0.34] });
      const dl = [...goz.map((x) => ({ u0: x - 0.08, u1: x + 0.08, alt: 4.42, ust: () => 4.62 })), ...kose.map(([a, b]) => ({ u0: a - 0.01, u1: b, alt: HT - 0.1, ust: () => HT + 0.34 }))];
      tugla(M, HT, HG, () => [-l, l], { delik: dl, renkF: (u, h) => (h > 8.2 ? 0.94 : 1) * (h < 3.2 ? 0.95 : 1) }); for (const x of goz) F.dik("ghKara", x - 0.1, x + 0.1, 4.38, 4.66, -0.026);
    }
    // Güney yüzündeki ahşap çörtenler ve zincirleri
    for (const a of [-2.75, 1.55]) { S.kutu("ghAhsap", P(a, BS - 0.2), n, G + 8.42, 0.95, 0.2, 0.16, renk("#7a6250")); S.kutu("ghKara", P(a, BS - 0.42), n, G + 8.56, 0.5, 0.1, 0.03); const m = cep ? 26 : 70, y1 = 8.42, y0 = 3.9; for (let i = 0; i < m; i++) { const h0 = y1 - ((y1 - y0) * i) / m, h1 = y1 - ((y1 - y0) * (i + 0.86)) / m, d = i % 2 ? 0.012 : 0; for (const s of [-1, 1]) cubuk(S, "ghDemir", W(a + s * (0.012 - d), BS - 0.62 + s * d, h0), W(a + s * (0.012 - d), BS - 0.62 + s * d, h1), 0.006, B, 4); } }
    S.b("ghDoseme").duz(DIS.filter((q) => q[1] <= BC + 0.01 && Math.abs(q[0]) < KA + 0.01).map((q) => P(q[0] * 0.985, q[1])), null, G + HG - 0.06, renk("#cbbfa9"));
  }
  /* ================= Dişler ================= */
  function dis(m, u, L, E, h) { // tuğla gövde, koyu taş kapak
    const v = [-u[1], u[0]], k = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [m[0] + u[0] * a * L / 2 + v[0] * b * E / 2, m[1] + u[1] * a * L / 2 + v[1] * b * E / 2]); for (let i = 0; i < 4; i++) { const F = F_(k[i], k[(i + 1) % 4]), l = F.l / 2; tugla(F.V, HG, h - 0.1, () => [-l, l], { renkF: () => 0.95 }); } kapak(m, u, L + 0.09, E + 0.09, h - 0.1);
  }
  const kapak = (m, u, L, E, h) => S.kutu("ghTas", P(...m), [e[0] * u[0] + n[0] * u[1], e[1] * u[0] + n[1] * u[1]], G + h, L, E, 0.075, kar(HAR, 0.9 + r() * 0.2));
  function disler() {
    const E = 0.46, ic = E / 2; // güney: iki köşe ve altı ara diş
    for (let i = 0; i < 8; i++) { const a = -DA + 0.31 + (i * (2 * DA - 0.62)) / 7; if (i > 0 && i < 7) dis([a, BS + ic], [1, 0], 0.56, E, HM); if (i < 7) kapak([a + 0.527, BS + ic], [1, 0], 0.54, E + 0.14, HG); }
    for (const s of [-1, 1]) {
      const X = s * (DA - ic); dis([s * (DA - 0.31), BS + 0.31], [1, 0], 0.62, 0.62, HK); for (const b of [-3.45, -2.62, -1.8, 1.02, 1.86, 2.7]) dis([X, b], [0, 1], 0.48, E, HM); for (const [b, L] of [[-3.83, 0.32], [-3.03, 0.38], [-2.21, 0.38], [1.44, 0.38], [2.28, 0.38], [3.26, 0.66]]) kapak([X, b], [0, 1], L, E + 0.14, HG);
      // Payandanın üstü: iki eğik kapak ve sivri uçta yüksek diş
      const y = [s * (DA + PC), PB]; for (const k of [-1, 1]) { const p = [s * DA, PB + k * PE], m = [(p[0] + y[0]) / 2 - s * 0.14, (p[1] + y[1]) / 2 - k * 0.04], l = uz(p, y), u = [(y[0] - p[0]) / l, (y[1] - p[1]) / l]; kapak(m, u, l * 0.86, 0.44, HG); }
      const t = 0.62, uc = [[y[0], y[1]], [y[0] - s * t, y[1] + s * t * PE], [y[0] - s * t * 1.35, y[1]], [y[0] - s * t, y[1] - s * t * PE]]; for (let i = 0; i < 4; i++) { const F = F_(uc[i], uc[(i + 1) % 4]), l = F.l / 2; tugla(F.V, HG, HK - 0.1, () => [-l, l], {}); } const K = uc.map((q) => [y[0] - s * 0.45 + (q[0] - y[0] + s * 0.45) * 1.16, PB + (q[1] - PB) * 1.14]); for (let i = 0; i < 4; i++) S.b("ghTas").dort(W(...K[i], HK - 0.1), W(...K[(i + 1) % 4], HK - 0.1), W(...K[(i + 1) % 4], HK), W(...K[i], HK), [0, 0, 0.2, 0, 0.2, 0.03, 0, 0.03], HAR); for (const h of [HK - 0.1, HK]) S.b("ghTas").dort(...K.map((q) => W(...q, h)), [0, 0, 0.2, 0, 0.2, 0.2, 0, 0.2], HAR);
    }
  }

  /* ================= Kuzey cephesi ================= */
  const kemO = (k = 0, m = 40) => kemerN(JW + k, HA + k, ZS, m), YK = (k, alt) => [[-JW - k, alt], ...kemO(k), [JW + k, alt]];
  function cephe() {
    const F = F_([KA, BN], [-KA, BN]), M = F.V, X1 = 4.35, X2 = 4.1, X3 = 4.0, X4 = 3.2, T1 = 11.55, T2 = 11.33, T3 = 11.25, T4 = 10.45, D4 = -0.42, SV = SIVA;
    // Taş altlık
    for (const s of [-1, 1]) kesme(M, () => (s > 0 ? [JW, KA] : [-KA, -JW])); kesme(M, () => [-JW, JW], { H: [-0.7, 0, 0.36, 0.72, 1.06, FL - 0.04] });
    // Dış tuğla çerçeve
    for (const s of [-1, 1]) tugla(M, HT, T1, () => (s > 0 ? [X1, KA] : [-KA, -X1])); tugla(M, T1, HC - 0.1, () => [-KA, KA]); S.kutu("ghTas", P(0, (BC + BN) / 2), e, G + HC - 0.1, 2 * KA + 0.2, BN - BC + 0.2, 0.11, HAR);
    // İç içe çerçeveler: sıvalı düz şerit, testere tuğla, içe eğimli geniş bordür
    const U = (x, y) => [[-x, HT], [-x, y], [x, y], [x, HT]], Y = S.b("ghSiva"); profil(Y, M, U(X1, T1), [[0, 0, 0.8], [0, -0.03, 0.9], [-(X1 - X2), -0.03, 1]], SV); testere(M, U(X2, T2).reverse(), 0.1, -0.03); profil(Y, M, U(X3, T3), [[0, -0.03, 1], [-(X3 - X4), D4, 0.98]], SV);
    F.yuzey("ghSiva", sekilN([[-X4, HT], [-JW, HT], ...kemO(), [JW, HT], [X4, HT], [X4, T4], [-X4, T4]]), D4, 0.25, SV); for (const s of [-1, 1]) S.b("ghTas").dort(M(s * JW, HT, 0.01), M(s * KA, HT, 0.01), M(s * KA, HT, D4 - 0.05), M(s * JW, HT, D4 - 0.05), [0, 0, 0.6, 0, 0.6, 0.08, 0, 0.08], TAS[1]);
    testere(M, YK(0.3, HT).reverse(), -0.11, D4 + 0.005);
    // Eğimli bordürün üst kenarında kalan çini kuşak (iki ucu gönye kesimli)
    { const m = 12, y0 = T4 + 0.03, y1 = T3 - 0.05, f = (h) => D4 + ((h - T4) / (T3 - T4)) * (-0.03 - D4) + 0.012, x = (h) => X4 + (h - T4) - 0.05; for (let i = 0; i < m; i++) { const t0 = i / m, t1 = (i + 1) / m, a = -1 + 2 * t0, b = -1 + 2 * t1; S.b("ghRumi").dort(M(a * x(y0), y0, f(y0)), M(b * x(y0), y0, f(y0)), M(b * x(y1), y1, f(y1)), M(a * x(y1), y1, f(y1)), [t0, 0, t1, 0, t1, 1, t0, 1], B); } }
    // Kemerin iç yüzü: sıva, üstünde iki parça mozaik çini
    { const D5 = BC - BN, L = YK(0, HT); let s = 0; const son = L.length - 1; for (let i = 0; i < son; i++) { const a = L[i], b = L[i + 1], l = uz(a, b), dk = 0.86 + 0.1 * Math.min(1, Math.abs(a[0]) / JW); Y.dort(M(...a, D4), M(...b, D4), M(...b, D5), M(...a, D5), [0, s / 4, 0, (s + l) / 4, 0.17, (s + l) / 4, 0.17, s / 4], kar(SV, dk)); s += l; }
      const A = kemO(0, 160), S0 = [0]; for (let i = 1; i < A.length; i++) S0.push(S0[i - 1] + uz(A[i - 1], A[i])); const T = S0.at(-1), nk = (q) => { let i = 1; while (i < A.length - 1 && S0[i] < q) i++; const k = (q - S0[i - 1]) / (S0[i] - S0[i - 1]); return [A[i - 1][0] + (A[i][0] - A[i - 1][0]) * k, A[i - 1][1] + (A[i][1] - A[i - 1][1]) * k - 0.014]; }; for (const s2 of [-1, 1]) for (let i = 0; i < 16; i++) { const g = (t) => nk(T / 2 + s2 * (0.32 + t * 1.95)), a = g(i / 16), b = g((i + 1) / 16), u0 = i / 16, u1 = (i + 1) / 16; S.b("ghKilim").dort(M(...a, D4 - 0.05), M(...b, D4 - 0.05), M(...b, D5 + 0.05), M(...a, D5 + 0.05), [u0, 0, u1, 0, u1, 1, u0, 1], B); } }
    // Ayak taşları, köşe sütunceleri, zar başlıklar
    for (const s of [-1, 1]) {
      const bk = (x0, x1, d0, d1, h0, h1, c) => S.kutu("ghTas", F.at((s * (x0 + x1)) / 2, (d0 + d1) / 2), F.d, G + h0, x1 - x0, d1 - d0, h1 - h0, c); bk(2.16, 2.95, -1.0, 0.42, FL - 0.35, FL + 0.27, kar(TAS[2], 0.86)); bk(2.27, 2.86, -0.99, 0.12, FL + 0.27, FL + 0.62, TAS[4]); bk(2.28, 2.84, -0.985, 0.06, FL + 0.62, FL + 0.97, kar(TAS[0], 1.04));
      const c = F.at(s * (JW + 0.03), D4 - 0.05), y = G + FL + 0.97; S.kutu("ghSiva", c, F.d, y, 0.36, 0.36, 0.07, SV); S.torna("ghSiva", c, [[0.16, y + 0.07], [0.15, y + 0.12], [0.15, y + 1.72], [0.175, y + 1.735], [0.175, y + 1.765], [0.15, y + 1.78]], cep ? 14 : 24, SV);
      // Köşeleri kesik küp
      { const h0 = y + 1.78, h1 = y + 2.02, q = 0.17, V = (a, b, h) => [c[0] + F.d[0] * a + F.n[0] * b, c[1] + F.d[1] * a + F.n[1] * b, h], hm = (h0 + h1) / 2, alt = Array.from({ length: 4 }, (_, i) => V(0.13 * Math.cos((i * PI) / 2), 0.13 * Math.sin((i * PI) / 2), h0)), ort = Array.from({ length: 4 }, (_, i) => V(q * Math.sign(Math.cos((i + 0.5) * PI / 2)), q * Math.sign(Math.sin((i + 0.5) * PI / 2)), hm)), us = Array.from({ length: 4 }, (_, i) => V(0.13 * Math.cos((i * PI) / 2), 0.13 * Math.sin((i * PI) / 2), h1)), K = S.b("ghSiva"), uv = [0, 0, 0.05, 0, 0.05, 0.05, 0, 0.05]; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; K.dort(alt[i], alt[j], ort[i], ort[i], uv, kar(SV, 0.8)); K.dort(us[j], us[i], ort[i], ort[i], uv, SV); K.dort(ort[i], alt[j], ort[j], us[j], uv, kar(SV, 0.92)); } K.dort(...us, uv, SV); }
      // Çini kırıklı harç blok ve dikine tuğla kuşak
      const y1 = FL + 2.99; S.kutu("ghSiva", F.at(s * (JW + 0.17), (D4 + (BC - BN)) / 2 - 0.0), F.d, G + y1 - 0.02, 0.36, 0.7, 0.14, renk("#9a8870")); const kr = T_(["#3d4c50", "#4f7f7c", "#38323b", "#8f7d62"]); for (let i = 0; i < (cep ? 24 : 70); i++) { const d = D4 - 0.02 - r() * 0.62, h = y1 - 0.01 + r() * 0.12, l = 0.012 + r() * 0.03; S.b("ghDuz").dort(M(s * (JW - 0.013), h, d), M(s * (JW - 0.013), h, d - l), M(s * (JW - 0.013), h + 0.016, d - l), M(s * (JW - 0.013), h + 0.016, d), [0, 0, 1, 0, 1, 1, 0, 1], kr[(r() * 4) | 0]); }
      const MJ = (u, h, d = 0) => M(s * (JW - d), h, s > 0 ? D4 + 0.02 - u : BC - BN + u); dikine(MJ, HF + 0.02, HF + 0.16, 0, 0.7, 0.05, SPM); dikine(M, HF + 0.02, HF + 0.16, s > 0 ? JW - 0.05 : -JW - 0.3, s > 0 ? JW + 0.3 : -JW + 0.05, D4 + 0.05, SPM);
      // Ayağın iç yüzündeki dikey oluk ve eyvana bakan dar yüzü
      const oy = (d0, d1, h0, h1, c2) => Y.dort(M(s * (JW - 0.004), h0, d0), M(s * (JW - 0.004), h0, d1), M(s * (JW - 0.004), h1, d1), M(s * (JW - 0.004), h1, d0), [0, 0, 0.03, 0, 0.03, 0.4, 0, 0.4], c2); oy(-0.66, -0.76, FL + 1.12, FL + 2.7, kar(SV, 0.72)); oy(-0.735, -0.76, FL + 1.12, FL + 2.7, kar(SV, 1.04));
    }
    { const Ma = (u, h) => W(u, BC - 0.001, h), a = kemerN(IA, HV, ZS, 40), b = kemO(); for (let i = 0; i < 40; i++) S.b("ghSiva").dort(Ma(...b[i]), Ma(...b[i + 1]), Ma(...a[i + 1]), Ma(...a[i]), [0, 0, 0.05, 0, 0.05, 0.1, 0, 0.1], kar(SV, 0.8)); for (const s of [-1, 1]) S.b("ghSiva").dort(Ma(s * JW, FL), Ma(s * IA, FL), Ma(s * IA, ZS), Ma(s * JW, ZS), [0, 0, 0.1, 0, 0.1, 1.2, 0, 1.2], kar(SV, 0.85)); }
    S.kutu("ghAhsap", P(0, BC + 0.42), e, G + 5.62, 2 * JW + 0.1, 0.13, 0.15, renk("#6b5240")); // ahşap gergi
    // Kanatların yanları ve arkası: üçgen kesitli tuğla çıkıntılar
    for (const s of [-1, 1]) {
      const yan = s > 0 ? F_([KA, BC], [KA, BN]) : F_([-KA, BN], [-KA, BC]), ark = s > 0 ? F_([DA, BC], [KA, BC]) : F_([-KA, BC], [-DA, BC]), l = yan.l / 2; kesme(yan.V, () => [-l, l]); kesme(ark.V, () => [-0.5, 0.5]); tugla(yan.V, HT, HC - 0.1, () => [-l, l], { renkF: () => 0.96 }); tugla(ark.V, HT, HG, () => [-0.5, 0.5], { renkF: () => 0.92 });
      for (const [K, x, w, d, h1] of [[yan, 0, 0.21, 0.17, HC - 0.1], [ark, s * 0.02, 0.24, 0.24, HG]]) { const p0 = K.at(x - w), p1 = K.at(x, d), p2 = K.at(x + w); for (const [a, b] of [[p0, p1], [p1, p2]]) { const Q2 = yuz(S, a, b, G), q = Q2.l / 2; tugla(Q2.V, HT + 0.05, h1, () => [-q, q], { en: [0.13, 0.27] }); } S.b("ghTas").dort([...p0, G + HT + 0.05], [...p1, G + HT + 0.05], [...p2, G + HT + 0.05], [...p2, G + HT + 0.05], [0, 0, 0.05, 0.05, 0.1, 0, 0.1, 0], TAS[1]); }
    }
    const A = F_([-KA, BC], [KA, BC]); tugla(A.V, HG, HC - 0.1, () => [-KA, KA], { renkF: () => 0.94 });
  }

  /* ================= Eyvan ================= */
  function eyvan() {
    const g = FL, ton = (h) => 1 - 0.2 * Math.max(0, Math.min(1, (h - 3) / 5.6)); for (const [b0, b1] of [[IS, -1.6], [-1.6, 0.9], [0.9, BN + 0.03]]) for (const [a0, a1] of [[-IA, -0.2], [-0.2, IA]]) S.b("ghSiva").dort(W(a0 + 0.003, b0 + 0.003, g), W(a1 - 0.003, b0 + 0.003, g), W(a1 - 0.003, b1 - 0.003, g), W(a0 + 0.003, b1 - 0.003, g), [a0 / 4, b0 / 4, a1 / 4, b0 / 4, a1 / 4, b1 / 4, a0 / 4, b1 / 4], kar(renk("#cdcfc9"), 1.12 + r() * 0.05)); S.b("ghSiva").dort(W(-IA, IS, g - 0.006), W(IA, IS, g - 0.006), W(IA, BN, g - 0.006), W(-IA, BN, g - 0.006), [0, 0, 1, 0, 1, 1, 0, 1], renk("#c0c2bd")); S.kutu("ghTas", P(0, BN + 0.01), e, G + g - 0.16, 2 * JW, 0.12, 0.155, TAS[2]);
    const TK = takim(S, "gh", { r, L: ICT, dz: IDZ }), moloz = (M, u0, u1, rf = () => 1) => TK.moloz(M, g, g + 1.2 + r() * 0.03, u0, u1, MOL, IDZ, { boy: cep ? [0.24, 0.34] : [0.13, 0.28], en: cep ? [0.3, 0.6] : [0.2, 0.62], ton: rf });
    // Yan duvarlar
    for (const s of [-1, 1]) { const K = s > 0 ? F_([IA, BC], [IA, IS]) : F_([-IA, IS], [-IA, BC]), l = K.l / 2, M = K.V, tn = (u, h) => ton(h); moloz(M, -l, l); tugla(M, g + 1.22, HF, () => [-l, l], { L: ICT, dz: IDZ, renkF: tn }); dikine(M, HF, HF + 0.14, -l, l); tugla(M, HF + 0.14, ZS, () => [-l, l], { L: ICT, dz: IDZ, renkF: tn }); }
    // Dip duvarı: niş, ahşap lento, onarım levhası, is lekesi
    { const K = F_([IA, IS], [-IA, IS]), M = K.V, nx = -0.14, N = { u0: nx - 0.7, u1: nx + 0.7, alt: g - 0.1, ust: () => g + 2.5 }, is = (u, h) => { const x = u - (nx - 1.42 + 0.12 * Math.sin(h * 3)), a = Math.exp(-((x / 0.5) ** 2)) * (h < g + 2.6 ? 1 : Math.max(0, 1 - (h - g - 2.6) / 2.6)); return ton(h) * (1 - 0.45 * a); }, cv = kemerN(IA, HV, ZS, 80), en = (h) => { if (h <= ZS) return IA; for (let i = 1; i <= 40; i++) if (cv[i][1] >= h) { const a = cv[i - 1], b = cv[i], k = (h - a[1]) / (b[1] - a[1] || 1); return -(a[0] + (b[0] - a[0]) * k); } return 0.02; };
      // İs: derzleri de karartan yumuşak kenarlı dikey leke
      S.b("ghIs").dort(M(nx - 2.35, g + 0.02, 0.035), M(nx - 0.72, g + 0.02, 0.035), M(nx - 0.72, g + 5.4, 0.035), M(nx - 2.35, g + 5.4, 0.035), [0, 0, 1, 0, 1, 1, 0, 1], [1, 1, 1]);
      moloz(M, -IA, nx - 1.0, is); moloz(M, nx + 1.05, IA, is); for (const [a, b] of [[nx - 1.0, nx - 0.7], [nx + 0.7, nx + 1.05]]) tugla(M, g, g + 1.22, () => [a, b], { L: ICT, dz: IDZ, renkF: is, en: [0.14, 0.24] }); tugla(M, g + 1.22, HF, () => [-IA, IA], { L: ICT, dz: IDZ, delik: [N], renkF: is }); dikine(M, HF, HF + 0.14, -IA, IA); tugla(M, HF + 0.14, ZS, () => [-IA, IA], { L: ICT, dz: IDZ, renkF: is }); tugla(M, ZS, ZS + HV - 0.03, (h) => [-en(h), en(h)], { L: ICT, dz: IDZ, renkF: is });
      const D = -0.4, M2 = (u, h, d = 0) => M(u, h, d + D); tugla(M2, g + 0.06, g + 2.5, () => [nx - 0.72, nx + 0.72], { L: ICT, dz: IDZ, renkF: (u, h) => { let k = 0.9; for (const [x, y] of [[-0.42, 0.85], [-0.2, 0.86], [0.18, 0.88]]) k *= 1 - 0.75 * Math.exp(-(((u - nx - x) / 0.055) ** 2) - ((h - g - y) / 0.1) ** 2) - 0.3 * (h < g + y ? Math.exp(-(((u - nx - x) / 0.025) ** 2)) : 0); return Math.max(0.2, k); } });
      for (const s of [-1, 1]) { const x = nx + s * 0.7; for (let h = g; h < g + 2.5; h += SR) S.b("ghParca").dort(M(x, h, 0), M(x, h, D), M(x, h + SR - 0.012, D), M(x, h + SR - 0.012, 0), [0, h / 4, 0.1, h / 4, 0.1, h / 4 + 0.02, 0, h / 4 + 0.02], kar(ICT[(r() * 7) | 0], 0.65 + r() * 0.2)); K.dik("ghParca", x - 0.004, x + 0.004, g, g + 2.5, D + 0.01, [0, 0, 0.01, 0.1], IDZ); } S.kutu("ghSiva", K.at(nx, D / 2), K.d, G + g, 1.4, 0.4, 0.07, renk("#cfcfc8")); S.b("ghParca").dort(M(nx - 0.7, g + 2.495, D), M(nx + 0.7, g + 2.495, D), M(nx + 0.7, g + 2.495, 0), M(nx - 0.7, g + 2.495, 0), [0, 0, 0.3, 0, 0.3, 0.1, 0, 0.1], renk("#5b3f2e"));
      K.kutu("ghAhsap", nx + 0.02, g + 2.5, -0.06, 1.86, 0.13, 0.22, renk("#7c573d")); K.kutu("ghMermer", nx - 0.02, g + 2.7, 0.005, 0.72, 0.3, 0.04, renk("#9aa3a4")); K.dik("ghLevha", nx - 0.38, nx + 0.34, g + 2.7, g + 3.0, 0.028);
    }
    // Sivri beşik tonoz: tuğlalar derinlik yönünde uzanır
    { const cv = kemerN(IA, HV, ZS, 60), Z = [0]; for (let i = 1; i < cv.length; i++) Z.push(Z[i - 1] + uz(cv[i - 1], cv[i])); const T = Z.at(-1), nk = (s) => { let i = 1; while (i < 60 && Z[i] < s) i++; const a = cv[i - 1], b = cv[i], l = Z[i] - Z[i - 1], k = (s - Z[i - 1]) / l; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, (b[1] - a[1]) / l, -(b[0] - a[0]) / l]; }; const M = (u, s, d = 0) => { const [x, h, nx, nh] = nk(Math.max(0, Math.min(T, s))); return W(x + nx * d, u, h + nh * d); }; tugla(M, 0, T, () => [IS, BC], { L: ICT, dz: kar(IDZ, 0.8), renkF: (u, s) => ton(nk(s)[1]) * 0.94 }); }
    // Yerde duran iki mermer parça
    for (const [b, L, w, h, k] of [[0.38, 1.78, 0.3, 0.25, 1], [-0.32, 1.72, 0.26, 0.2, 0.93]]) { const c = kar(renk("#ecebe5"), 2.6), a0 = -0.05, m = [[-w / 2, 0], [-w / 2, h * 0.62], [-w / 2 + 0.07, h], [w / 2 - 0.07, h], [w / 2, h * 0.62], [w / 2, 0]], Y = S.b("ghMermer"), N = (x, i) => W(a0 + x, b + m[i][0], g + m[i][1]), gr = [-L / 2, -0.12 + b * 0.2, 0.5 - b, L / 2]; for (let q = 0; q < 3; q++) { const p0 = gr[q] + 0.004, p1 = gr[q + 1] - 0.004; for (let i = 0; i < 5; i++) Y.dort(N(p1, i), N(p0, i), N(p0, i + 1), N(p1, i + 1), [0, 0, 0.3, 0, 0.3, 0.06, 0, 0.06], kar(c, k * (0.94 + q * 0.03))); for (const p of [p0, p1]) { Y.dort(N(p, 0), N(p, 1), N(p, 4), N(p, 5), [0, 0, 0, 0.1, 0.1, 0.1, 0.1, 0], kar(c, k * 0.9)); Y.dort(N(p, 1), N(p, 2), N(p, 3), N(p, 4), [0, 0, 0, 0.1, 0.1, 0.1, 0.1, 0], kar(c, k * 0.9)); } } }
  }

  /* ================= İki yönlü merdiven ================= */
  function merdiven() {
    const D = 0.95, bm = BN + D / 2, rh = FL / 6, k = (a0, a1, h, c) => S.kutu("ghTas", P((a0 + a1) / 2, bm), e, G - 0.5, a1 - a0, D, h + 0.5, c), F = F_([0.95, BN + D], [-0.95, BN + D]); k(-0.95, 0.95, FL - 0.1, TAS[2]); S.kutu("ghDoseme", P(0, bm + 0.03), e, G + FL - 0.1, 1.98, D + 0.08, 0.098, renk("#d8d3c8")); for (const s of [-1, 1]) for (let i = 1; i < 6; i++) { const a = s * (0.95 + (i - 1) * 0.3), b = s * (0.95 + i * 0.3); k(Math.min(a, b), Math.max(a, b), FL - rh * i, TAS[(i * 2 + (s > 0 ? 1 : 0)) % 7]); S.kutu("ghDoseme", P((a + b) / 2, bm + 0.02), e, G + FL - rh * i - 0.05, 0.33, D + 0.05, 0.055, renk("#d2cdc2")); }
    // Sahanlığın altındaki küçük cenazelik kapısı
    F.kutu("ghTas", 0, 1.08, 0.03, 1.08, 0.16, 0.1, TAS[5]); for (const s of [-1, 1]) F.kutu("ghTas", s * 0.46, 0, 0.02, 0.16, 1.08, 0.08, TAS[0]); F.dik("ghKara", -0.38, 0.38, 0, 1.08, 0.006); for (let i = 0; i < 8; i++) F.kutu("ghDemir", -0.33 + i * 0.094, 0.02, 0.02, 0.018, 1.04, 0.018); for (const h of [0.08, 0.55, 1.0]) F.kutu("ghDemir", 0, h, 0.022, 0.76, 0.03, 0.02);
    for (const b of [BN + D - 0.03, BN + 0.18]) S.kutu("ghDemir", P(0, b), e, G + FL, 1.8, 0.035, 0.03);
  }

  /* ================= Çevre ================= */
  function cevre() {
    const Fd = F_([DA, BS], [DA, PB - PE]), KO = renk("#5a1f16"); // doğu yüzündeki levhalar
    Fd.kutu("ghDuz", -0.35, 2.52, 0.02, 0.86, 0.6, 0.03, renk("#e8e0d4")); Fd.kutu("ghDuz", -0.35, 2.54, 0.03, 0.82, 0.56, 0.02, KO); for (const [t, h, w, b] of [["GÖMEÇ HATUN", 2.92, 0.78, 0.17], ["TÜRBESİ", 2.74, 0.52, 0.17], ["(KIZ KULESİ)", 2.56, 0.7, 0.15]]) S.levha(t, Fd.at(-0.35, 0.045), Fd.n, G + h, w, b, "#5a1f16", "#f2ece2"); Fd.kutu("ghDuz", -0.33, 3.2, 0.03, 0.66, 0.46, 0.04, renk("#2c3134"));
    { const m = Fd.at(-0.95, 0.62), K = yuz(S, Fd.at(-1.3, 0.62), Fd.at(-0.6, 0.62), G), d = Fd.d; cubuk(S, "ghDemir", [...m, G - 0.2], [...m, G + 0.75], 0.03, B, 8); for (const s of [-0.34, 0.34]) K.kutu("ghDemir", s, 0.72, 0, 0.045, 1.16, 0.045); for (const h of [0.72, 1.86]) K.kutu("ghDemir", 0, h, 0, 0.72, 0.045, 0.045); K.kutu("ghDuz", 0, 0.8, -0.012, 0.58, 1.02, 0.02, renk("#b58a4a")); K.dik("ghPano", -0.29, 0.29, 0.8, 1.82, 0.004); for (const s of [-1, 1]) for (let i = 0; i < 12; i++) { const f = (t) => K.V(s * (0.05 + 0.25 * t), 1.92 + 0.13 * (1 - t) * Math.abs(Math.sin(t * 7)) + 0.02, 0); cubuk(S, "ghDemir", f(i / 12), f((i + 1) / 12), 0.011, B, 4); } void d; }
    bank(P(DA + 1.0, -1.55), n);
    // Aydınlatma direği
    { const m = P(DA + 1.9, -3.2), h = S.h(...m); cubuk(S, "ghDuz", [...m, h - 0.3], [...m, h + 2.7], 0.045, renk("#8a6a50"), 8); S.kutu("ghDuz", [m[0] - e[0] * 0.05, m[1] - e[1] * 0.05], n, h + 2.6, 0.36, 0.2, 0.24, renk("#232528")); S.lambaNok.push([...m, h + 2.9]); }
    // Alçak mavi servi ve ardıçlar
    const MAV = T_(["#7f9a8a", "#8aa595", "#718c7c", "#93ac9b"]), ARD = T_(["#5f6a3a", "#6c7742", "#525d32"]); for (const [a, b, H, L] of [[6.1, -2.9, 3.9, MAV], [7.3, -0.3, 5.6, ARD], [-6.2, -5.0, 3.6, MAV], [-7.4, -6.6, 2.7, ARD], [7.6, 3.2, 4.4, ARD]]) kavakli(P(a, b), H, L);
    seritler(); mezarlar();
    const YE = T_(["#6f7d3e", "#8b9150", "#5b6a35", "#a08f58"]); for (let i = 0; i < (cep ? 90 : 300); i++) { const s = r() < 0.5 ? -1 : 1, a = s * (6.5 + r() * 3.5), b = -6 + r() * 17, p = P(a, b); ot(S.b("ghDuz"), [...p, S.h(...p)], 0.1 + r() * 0.12, r, YE, 4); }
    (S.duvarHat ||= []).push([P(-0.95, BN + 0.95), P(0.95, BN + 0.95)]);
  }
  function kavakli(p, H, L) { const n = cep ? 90 : 230; kavak(S, ...p, H, r, L, n); const h = S.h(...p); for (let i = 0; i < 2; i++) kavak({ b: (ad) => S.b(ad), h: () => h + 0.25 }, p[0] + (r() - 0.5) * 0.5, p[1] + (r() - 0.5) * 0.5, H * (0.8 - i * 0.2), r, L, n / 2); }
  // Yolun beyaz çizgileri
  function seritler() { const Y = S.b("ghDuz"), c = renk("#e4e3dc"); for (let i = 1; i < YL.length - 1; i++) { const a = YL[i], b = YL[i + 1], l = uz(a, b), m = Math.ceil(l / 1.5); if (!b) continue; for (const [of, en, kes] of [[-2.3, 0.1, 0], [2.3, 0.1, 0], [0, 0.09, 1]]) for (let k = 0; k < m; k++) { if (kes && k % 3) continue; const V = (t, w) => { const p = [a[0] + (b[0] - a[0]) * t + (yN[i][0] * (1 - t) + yN[i + 1][0] * t) * (of + w), a[1] + (b[1] - a[1]) * t + (yN[i][1] * (1 - t) + yN[i + 1][1] * t) * (of + w)]; return [...p, S.h(...p) + 0.025]; }; Y.dort(V(k / m, -en), V((k + 1) / m, -en), V((k + 1) / m, en), V(k / m, en), [0, 0, 1, 0, 1, 1, 0, 1], c); } } }
  // Türbenin iki yanındaki sık mezarlar: yeni beyaz mermerler, aralarında eski kahverengi taşlar. Yazıları okunmadığı için boş bırakıldı.
  function mezarlar() {
    const E2 = T_(["#8a6a55", "#7c5f4d", "#9a7c66", "#6f6257"]), MR = renk("#e6e5e0"), q = 0.62; const L = []; for (let i = 0; i < 6; i++) for (let j = 0; j < 7; j++) L.push([-7.2 - i * 1.75 + (r() - 0.5) * 0.4, -5.2 + j * 2.45 + (r() - 0.5) * 0.4]); for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) L.push([9.2 + i * 1.8 + (r() - 0.5) * 0.4, -5 + j * 2.5 + (r() - 0.5) * 0.4]);
    for (const [a, b] of L) { if (r() < 0.16) continue; const m = P(a, b), h = S.h(...m), eski = r() < 0.3, tas = (b1, H, W, D, c) => { const F = yuz(S, P(a - 1, b1), P(a + 1, b1), h - 0.05), eg = [[-W / 2, 0], [W / 2, 0], [W / 2, H * 0.62]], k = r(); if (k < 0.5) eg.push([W * 0.32, H * 0.68], [W * 0.42, H * 0.82], [W * 0.24, H * 0.95], [0, H], [-W * 0.24, H * 0.95], [-W * 0.42, H * 0.82], [-W * 0.32, H * 0.68]); else eg.push([W * 0.42, H * 0.84], [0, H], [-W * 0.42, H * 0.84]); eg.push([-W / 2, H * 0.62]); F.sek(c === MR ? "ghMermer" : "ghTas", sekilN(eg), -D / 2, D, kar(c, 0.9 + r() * 0.14)); };
      const c = eski ? E2[(r() * 4) | 0] : MR; if (!eski) { S.kutu("ghMermer", m, e, h - 0.1, 0.92, 1.95, 0.38 + r() * 0.12, kar(MR, 0.95)); S.kutu("ghParca", m, e, h + 0.2, 0.7, 1.7, 0.2, renk("#6d5d45")); } tas(b - 0.92, (eski ? 0.7 : 1.15) + r() * 0.45, q, eski ? 0.16 : 0.09, c); if (r() < 0.7) tas(b + 0.92, 0.6 + r() * 0.35, q * 0.85, eski ? 0.15 : 0.08, c); }
  }
  function bank(m, u) { const v = [u[1], -u[0]], h = S.h(...m), K = renk("#5b3a2a"); for (const s of [-0.62, 0.62]) { const q = (a, z) => [m[0] + u[0] * s + v[0] * a, m[1] + u[1] * s + v[1] * a, h + z]; for (const [a, b] of [[q(0.22, 0), q(0.2, 0.42)], [q(-0.2, 0), q(-0.2, 0.42)], [q(-0.2, 0.42), q(-0.3, 0.86)], [q(0.22, 0.42), q(-0.22, 0.4)]]) cubuk(S, "ghDemir", a, b, 0.025, B, 6); } for (let i = 0; i < 4; i++) S.kutu("ghAhsap", [m[0] + v[0] * (0.18 - i * 0.12), m[1] + v[1] * (0.18 - i * 0.12)], u, h + 0.43, 1.5, 0.1, 0.035, K); for (let i = 0; i < 3; i++) S.kutu("ghAhsap", [m[0] - v[0] * (0.215 + i * 0.03), m[1] - v[1] * (0.215 + i * 0.03)], u, h + 0.54 + i * 0.125, 1.5, 0.03, 0.1, K); }
  // Çevre (30. tur): yalnız fotoğraflarda görülen parçalar
  renkAyar(o, { ghTugla: [0.741, 0.78, 0.858] }); // 31. tur: fotoğraftan ölçülen renk
  return cevre30(S, o, (A) => {
    // Mezarlığın yapraklarını dökmekte olan kahverengi ağaçları, taşların arasındaki çalı ve kuru ot
    for (const [x, y, H, R] of [[-2.6, -15.4, 6.2, 2.0], [-6.8, -17.6, 6.6, 2.1], [2.6, -13.8, 5.6, 1.8]]) A.fidan([x, y], { H, R, n: 2800, b: 0.105, K: ["#8a7650", "#77643f", "#9b875c", "#6a5a3b"].map(A.renk) }); for (const [x, y, R] of [[-9.8, -6.6, 0.6], [-13.2, -9.2, 0.5], [-6.4, -11.4, 0.7], [-15.6, -5.0, 0.5], [-3.4, -9.6, 0.7]]) A.cali([x, y], { R, H: R * 1.6, n: 460, b: 0.07 }); A.dokuk([-12, -4], 4, 260);
  });
}
