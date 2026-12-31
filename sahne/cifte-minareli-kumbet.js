// HÜDÂVEND HATUN KÜMBETİ (Erzurum, Çifte Minareli Medrese'ye bitişik): on iki kör kemerli taş gövde, burma silmeler, oyma kuşak, kızıl taş külah.
// Dayanak: Commons'taki serbest fotoğraflar (dış, üst kat, mezar odası, medrese), OpenStreetMap'teki daire (yarıçap 7 m) ve medrese sınırı, KÜRE'deki medrese ölçüleri. Kümbetin yükseklikleri fotoğraf oranından kestirildi.
// P(a, b): kümbetin ortasından doğuya ve medreseye (kuzeye); h: çevre zemininden. Medrese cifte-minareli-medrese.js, iç mekân cifte-minareli-ic.js dosyasında.
import { renk } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { tasDuvar, silM, donelM, ag, ot } from "./uc-kumbetler-orgu.js";
import { T_ } from "./bursevi-hayrani-doku.js";
import { takim, sirala } from "./tahir-zuhre-orgu.js";
import { PI, kar, yayF, yayN, nisF, kavsara, halka, kaval, kulahTas, aralikAc, profil } from "./cimcime-ortak.js";
import { ckMalzeme } from "./cifte-minareli-doku.js";
import { medrese } from "./cifte-minareli-medrese.js";
import { ckIc, ckCanli } from "./cifte-minareli-ic.js";
import { sokakK, agacKoy, caliKoy } from "./cevre-k.js";

export const AZN = -0.1047, F0 = 0.45, MK = [[3.0, 0.6], [3.42, 0.5], [3.84, 0.36], [4.22, 0.2], [4.78, 0]];
const RG = 6.9, SAC = 13.92, TEP = 24.05;
const R = {
  tas: T_(["#9a8d78", "#90846f", "#a59782", "#877b69", "#ab9d86", "#958a78"]), alt: T_(["#7f7464", "#8a7f6e", "#766c5d", "#918572"]), derz: renk("#6d6456"), silme: T_(["#93866f", "#a19380", "#8b7f6c", "#a89a84"]), acik: T_(["#b3a794", "#bdb09c"]),
  kulah: T_(["#756059", "#6a5650", "#806c64", "#5f4e49", "#87756d", "#6f5d57"]), kulK: T_(["#61524d", "#6d5d57", "#776761"]), kulD: renk("#9c8377"), demir: renk("#5a3a2b"), sac: renk("#6b6a66"), kelepce: renk("#83847f")
};

export function cifteKumbet(S) {
  const kay = S.t?.kay || [0, 0], C = [-91.6 - kay[0], 54.8 - kay[1]], e = [Math.cos(AZN), -Math.sin(AZN)], n = [Math.sin(AZN), Math.cos(AZN)], P = (a, b) => [C[0] + e[0] * a + n[0] * b, C[1] + e[1] * a + n[1] * b], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * e[0] + Y * e[1], X * n[0] + Y * n[1]]; };
  const g = S.ham(...C), W = (a, b, h) => [...P(a, b), g + h], r = rasgele(1290), cep = !!S.cep, dk = (a, b, c, d) => [P(a, c), P(b, c), P(b, d), P(a, d)], cok = (q, m = 24) => Array.from({ length: m }, (_, i) => P(q * Math.cos((i / m) * 2 * PI), q * Math.sin((i / m) * 2 * PI))), yum = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
  const yer = (x, y, h) => { const [a, b] = ab(x, y); if (Math.hypot(a, b) < 6.1) return g - 3.6; const d = Math.hypot(Math.max(0, Math.abs(a) - 18), Math.max(0, -9 - b, b - 72)); const H = g + (h - g) * (1 - 0.7 * yum(0, 25, -b) * (1 - yum(80, 130, Math.hypot(a, b)))); return g - 0.03 + (H - g + 0.03) * yum(1.5, 20, d); };
  let kat = g + F0; const serbest = (x, y) => { const [a, b] = ab(x, y), q = Math.hypot(a, b); kat = g + F0; if (q < 4.6) return true; if (Math.abs(a) < 0.95 && b > 4 && b < 7.4) return true; if (Math.abs(a) < 3.3 && b >= 7.2 && b < 27.6) return true; if (Math.abs(a) < 5.3 && b >= 27.4 && b < 53.6) return true; if (Math.abs(a) < 0.95 && b >= 53.4 && b < 67) return true; if (q < 7.7 || (Math.abs(a) < 5.3 && b > 0 && b < 21) || (Math.abs(a) < 17.9 && b > 20.2 && b < 67)) return false; return undefined; };
  if (S.v?.minare) S.v.minare = S.v.minare.filter(([x, y]) => { const [a, b] = ab(x, y); return !(Math.abs(a) < 22 && b > -10 && b < 72); });
  if (S.simge) S.simge = S.simge.filter((q) => !/Çifte Minareli Medrese \(Erzurum\)/.test(q.ad)); // medreseyi bu dosya çizer; şehir simgesi ikinci kez üstüne konmasın
  const o = {
    C, g, P, ab, W, dk, r, AZN, serbest, yer, get icKat() { return kat; }, T: P, merkez: C, icMerkez: C, yari: 13, on: [-0.7, -0.7], tepe: TEP, vakit: "ogle", dolu: [cok(7.3), dk(-5, 5, 4, 21), dk(-17.5, 17.5, 20.6, 66.4)], engeller: [], insanOto: 0, yama: { m: C, y: 13 },
    sil: (b) => { const [a, q] = ab(...b.m); return Math.hypot(a, q) < 9 || (Math.abs(a) < 19 && q > -21 && q < 67); }, alan: [["kaldirimZ", dk(-19, 19, 65, 84)], ["cim", dk(-17, 15, -13, 20)]], agac: [["cam", ...P(16, 4), 0.5], ["cam", ...P(18, 9), 0.6]],
    yayDar: [-6, 2], bakis: { u: [-0.55, -0.84], e: 0.15, d: 54 }, hedefKay: [2.8, 7], yuru: [...P(-9, -13), ...P(-2, -5)], icMalzeme: () => ckMalzeme(S.cep), icCanli: (K, sahne) => ckCanli(o, S, K, sahne)
  };
  o.bakisSec = () => { if (globalThis.innerWidth < globalThis.innerHeight * 0.8) { Object.assign(o.bakis, { u: [-0.55, -0.84], e: 0.3, d: 50 }); o.hedefKay = [1, 2]; } }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [W(-17, -19, 1.8), W(-11, -14, 1.75)], bak: W(0, 0, 9.5), ad: "Hüdâvend Hatun Kümbeti", yazi: "Erzurum kümbetlerinin en büyüğü, Çifte Minareli Medrese'nin güney ucuna bitişiktir. Medreseyi yaptıran hanımın Hüdâvend Hatun olduğu kabul edilir. Yapıda kitabe bulunmadığından bu bilgi kesin değildir." },
    { yol: [W(-10.5, -9, 1.75), W(-9.6, -6.6, 1.75)], bak: W(-4.4, -3.6, 5), ad: "Burma silmeli kemerler", yazi: "Gövdeyi on iki yüksek kemer dolanır. Her kemerin çevresindeki kalın silme, bükülmüş halat gibi oyulmuştur. Pencere açılan kemerlerin altında, mukarnas denen taş yuvalarla taçlanan birer niş vardır." },
    { yol: [W(-11, -11, 1.9), W(-13.6, -13.2, 1.8)], bak: W(-3, -3, 12.4), ad: "Oyma kuşak", yazi: "Külahın altında birbirine geçen geometrik çizgilerden oluşan bir kuşak bütün gövdeyi çevreler. Üstündeki sırada küçük yapraklar dizilidir. Külah kızıl taştandır; dilimlerin arasını ince silmeler ayırır." },
    { yol: [W(0, 40, 1.65), W(0.4, 27.2, 1.65)], bak: W(0, 66, 17), ad: "Çifte minareler", yazi: "Medreseye adını veren iki minare tuğladan, on altı dilimlidir. Tuğlaların arasına firuze çiniler yerleştirilmiştir. Dış yüzdeki taçkapıyı oyma kuşaklar ve büyük bir mukarnas kaplar." },
    { yol: [W(0.6, 32, 1.65), W(4.5, 28, 1.65)], bak: W(-7, 46, 4.4), ad: "Medresenin avlusu", yazi: "Açık avluyu iki katlı kemerler ve dört eyvan çevreler. Arkanızda kalan güney eyvanı kümbete açılır. Medrese ile kümbet böylece tek bir yapı gibi birleşir." },
    { yol: [W(0, 30, 2.2), W(0, 13, 2.2), W(0, 7, 2.2), W(0, 3.6, 2.2)], bak: W(0, -5, 4.4), ad: "Üst kat", yazi: "Kümbetin üst katı içeriden de on iki kenarlıdır. Açık renkli duvarlarda mukarnaslı nişler sıralanır, köşelerde ince sütunçeler yükselir. Bu katta sanduka yoktur; mekân bir dönem mescit olarak kullanılmıştır." },
    { yol: [W(1.2, 1.4, 2.1), W(2, 2.2, 2)], bak: W(-2.2, -3, 8.2), ad: "Taş kubbe", yazi: "Kubbe, halka halka dizilmiş koyu renkli kesme taşlardandır. On iki kenarlı duvardan yuvarlak kubbeye ince bir silme sırasıyla geçilir." },
    { yol: [W(0, 1.4, 1), W(0, 1.6, -1.2)], bak: W(0, -3.3, -2.35), ad: "Mezar odası", yazi: "Alt katta dört kollu, taş tonozlu mezar odası vardır. Kollardan birinde yeşil örtülü bir sanduka durur. Burada kimin yattığı kesin olarak bilinmez. Sessizce Fâtiha okunur." }
  ];
  o.insan = () => [[...P(-7.8, -9.6), S.h(...P(-7.8, -9.6)), P(0, 0), "dua", cep ? "ceketli" : "amca", 1], [...P(4, 71), S.h(...P(4, 71)), P(0, 60), "bagli", "hanim"], [...P(5.6, 72), S.h(...P(5.6, 72)), P(0, 60), "bagli", "genc"]];
  const T = takim(S, "ck", { r, L: R.tas, dz: R.derz }), { Y, sec, pano, yanlar, kutu, izgara } = T; o.T_ = T; o.R_ = R;
  const isik = (a) => 1 + 0.35 * Math.max(0, Math.cos(a)), is = (u, h, a) => { const s = 0.5 + 0.3 * Math.sin(u * 2.1 + a * 7) + 0.2 * Math.sin(u * 5.3 + a * 3); return (1 - 0.3 * s * Math.exp(-(11.2 - Math.min(h, 11.2)) / 2.2)) * (1 - 0.24 * Math.exp(-Math.max(0, h) / 0.9)) * (0.96 + 0.05 * Math.sin(u * 1.4 + a) * Math.sin(h * 1.3 + a * 2)); }, tas = (a, k = 1) => (j, z, u, h) => kar(z() < 0.07 ? sec(R.acik, z) : sec(R.tas, z), (0.9 + z() * 0.16) * k * isik(a) * is(u, h, a));

  // Burma silme: yol boyunca dönen dilimler
  function halat(M, yol, q, d, c, { sg = cep ? 2 : 3.2, adim = cep ? 0.26 : 0.14, ds = cep ? 0.08 : 0.04, k = cep ? 6 : 10 } = {}) {
    const L = [0]; for (let i = 1; i < yol.length; i++) L.push(L[i - 1] + Math.hypot(yol[i][0] - yol[i - 1][0], yol[i][1] - yol[i - 1][1])); const top = L.at(-1), m = Math.max(2, Math.round(top / ds)), nk = (s) => { let i = 1; while (i < yol.length - 1 && L[i] < s) i++; const l = L[i] - L[i - 1] || 1, t = (s - L[i - 1]) / l, A = yol[i - 1], b = yol[i]; return [A[0] + (b[0] - A[0]) * t, A[1] + (b[1] - A[1]) * t, (b[0] - A[0]) / l, (b[1] - A[1]) / l]; };
    const D = (i, j) => 0.5 + 0.5 * Math.cos((2 * PI * (j * top)) / m / adim + sg * ((i / k) * PI) * 1.1), N = Array.from({ length: m + 1 }, (_, j) => nk((j * top) / m)); ag(Y("Duz"), (i, j) => { const [u, h, tu, th] = N[j], f = (i / k) * PI, w = q * (0.8 + 0.24 * Math.sqrt(D(i, j))), cs = -Math.cos(f) * w; return M(u + th * -cs, h - tu * -cs, d + Math.sin(f) * w); }, k, m, (i, j) => kar(c, 0.6 + 0.42 * Math.sqrt(D(i, j))), (i, j) => [(i / k) * 0.08, (j * top) / m / 4]);
  }
  function kaide() {
    halka(Y("Duz"), C, RG, g, [[0.42, 0.34, 0.8], [0.5, 0.36, 1], [0.6, 0.26, 1.05], [0.64, 0.14, 0.9], [0.72, 0.1, 1.05], [0.78, 0, 0.9]], R.silme, { cep, tohum: 4 }); const M = silM(C, 0, RG + 0.34, g); tasDuvar(Y("Tas"), M, [-1.2, -0.7, -0.25, 0.1, 0.43], () => [0, 2 * PI * (RG + 0.34)], { r, en: [0.5, 1.2], g: 0.007, dd: 0.02, don: true, derz: R.derz, kal: () => (r() - 0.55) * 0.05, renk: (j, z, u) => kar(sec(R.alt, z), (0.82 + z() * 0.24) * isik(-u / RG)) });
  }
  function yuz(k) {
    const a = AZN + (k * PI) / 6, M = silM(C, a, RG, g), bay = (RG * PI) / 12, H = sirala(0.45, 11.37, 0.42), f0 = yayF(1.24, 1.28, 9.1, 0.16), f1 = yayF(1.0, 1.04, 9.1, 0.18), o2 = { r, en: [0.45, 1.0], g: 0.005, dd: 0.011, derz: R.derz, kal: () => (r() - 0.5) * 0.012 }, pen = k % 2 === 0 && k !== 0, si = (i) => kar(R.silme[i & 3], 1.04 * isik(a)), n2 = cep ? 14 : 26;
    tasDuvar(Y("Tas"), M, H, () => [-bay, bay], { ...o2, renk: tas(a), delik: [{ u0: -1.24, u1: 1.24, alt: 0.9, ust: f0 }] }); const M1 = (u, h, d = 0) => M(u, h, d - 0.13), M2 = (u, h, d = 0) => M(u, h, d - 0.26);
    tasDuvar(Y("Tas"), M1, sirala(0.9, 10.48, 0.42), () => [-1.25, 1.25], { ...o2, renk: tas(a, 0.97), delik: [{ u0: -1.0, u1: 1.0, alt: 0.9, ust: f1 }] });
    for (const [w, H0, sv, A] of [[1.24, 1.28, 0.16, 0], [1.0, 1.04, 0.18, -0.13]]) yanlar("ckTas", M, [[-w, 0.9], ...yayN(w, H0, 9.1, sv, n2), [w, 0.9]], A, A - 0.14, kar(R.tas[1], 0.8 * isik(a)));
    const f = nisF(MK), up = yayF(0.33, 0.45, 7.72, 0.3), fk = yayF(1.1, 1.35, 3.2, 0.15), dl = pen ? [{ u0: -0.62, u1: 0.62, alt: 0.75, ust: (u) => Math.max(MK[0][0], f(u)) }, { u0: -0.33, u1: 0.33, alt: 6.48, ust: up }] : k === 0 ? [{ u0: -1.1, u1: 1.1, alt: -1, ust: fk }] : [];
    tasDuvar(Y("Tas"), M2, k === 0 ? sirala(0.45, 10.2, 0.42) : sirala(0.9, 10.2, 0.42), () => [-1.02, 1.02], { ...o2, renk: tas(a, 0.98), delik: dl });
    halat(M, [[-1.61, 1.25], ...yayN(1.61, 1.58, 9.12, 0.1, cep ? 18 : 30), [1.61, 1.25]], 0.115, 0.02, si(k + 4)); for (const s of [-1, 1]) { const p = M(s * 1.61, 0, 0.02); S.torna("ckDuz", [p[0], p[1]], [[0.02, g + 1.02], [0.12, g + 1.12], [0.14, g + 1.28]], 8, si(1)); }
    profil(Y("Duz"), M, [[-1.4, 1.0], ...yayN(1.4, 1.42, 9.1, 0.13, n2), [1.4, 1.0]], kaval(0.04, cep ? 3 : 5), si(2));
    if (pen) { yanlar("ckTas", M2, [[-0.33, 6.48], [-0.33, 7.72], ...yayN(0.33, 0.45, 7.72, 0.3, 12), [0.33, 6.48], [-0.33, 6.48]], 0, -0.75, kar(R.tas[1], 0.6)); kutu("ckCam", M2, 0, 6.43, 0.72, 1.84, -0.74, -0.7, renk("#2b2f30")); profil(Y("Duz"), M2, [[-0.46, 6.45], [-0.46, 7.72], ...yayN(0.46, 0.6, 7.72, 0.3, 14), [0.46, 6.45]], [[-0.05, 0, 0.6], [-0.03, 0.04, 0.95], [0.03, 0.045, 1.05], [0.05, 0, 0.7]], si(k)); nis(M2, a, f); }
  }
  function nis(M, a, f) {
    const w = 0.62, d = -0.42, kw = 0.46, D = (u, h, z = 0) => M(u, h, z + d), k = isik(a); for (const s of [-1, 1]) yanlar("ckTas", M, [[s * w, 0.75], [s * w, 3.0]], 0, d, kar(R.tas[0], 0.72 * k)); tasDuvar(Y("Tas"), D, [0.75, 1.3, 1.85, 2.4, 3.05], () => [-w, w], { r, en: [0.5, 1.3], g: 0.004, dd: 0.008, derz: R.derz, delik: [{ u0: -kw, u1: kw, alt: 0.7, ust: () => 2.4 }], renk: (j, z) => kar(sec(R.tas, z), 0.9 * k) });
    yanlar("ckTas", D, [[-kw, 0.75], [-kw, 2.4], [kw, 2.4], [kw, 0.75], [-kw, 0.75]], 0, -0.32, kar(R.tas[1], 0.5)); izgara(D, -kw, kw, 0.78, 2.38, -0.1, { a: 0.1, b: 0.52, q: 0.011, c: R.demir }); kutu("ckCam", D, 0, 0.72, 2 * kw, 1.72, -0.19, -0.17, renk("#262b2d")); for (const u of [-0.42, 0, 0.42]) kutu("ckAhsap", D, u, 0.76, 0.06, 1.62, -0.17, -0.12, renk("#5b3a28"));
    kavsara(Y, M, MK, [5, 4, 3, 1], d, [1, 0.74, 0.5, 0.3], (i, j) => kar(sec(R.silme), (1.0 + ((i + j) % 2) * 0.1) * k), { cep }); profil(Y("Duz"), M, [[-0.84, 0.85], [-0.84, 3.7], ...yayN(0.84, 1.5, 3.7, 0.22, cep ? 12 : 22), [0.84, 0.85]], kaval(0.055, 6), kar(R.silme[1], k)); for (const s of [-1, 1]) { const p = M(s * 0.66, 0, -0.03); S.torna("ckDuz", [p[0], p[1]], [[0.09, g + 0.78], [0.09, g + 0.9], [0.06, g + 0.95], [0.058, g + 2.72], [0.09, g + 2.8], [0.1, g + 2.98]], 10, kar(R.silme[3], k)); } kutu("ckDuz", M, 0, 0.6, 1.5, 0.16, -0.5, 0.16, kar(R.alt[3], k));
  }
  function sacak() {
    const o2 = { cep, tohum: 21, tas: 0.8 }, HK = (K, t = 21) => halka(Y("Duz"), C, RG, g, K, R.silme, { ...o2, tohum: t }); for (const h of [10.98, 11.13, 11.28]) S.torna("ckSac", C, [[RG + 0.02, g + h], [RG + 0.045, g + h + 0.02], [RG + 0.02, g + h + 0.04]], cep ? 40 : 80, R.sac);
    { const M = silM(C, 0, RG, g); for (let i = 0; i < 12; i++) kutu("ckSac", M, ((i + 0.5) * 2 * PI * RG) / 12, 10.95, 0.5, 0.4, 0, 0.055, R.kelepce); } // gövdeyi saran çelik gergi
    HK([[11.35, 0, 0.8], [11.38, 0.06, 0.95], [11.42, 0.02, 0.6], [11.64, 0.04, 0.6], [11.66, 0.13, 0.95], [11.74, 0.16, 1.05], [11.78, 0.09, 0.7], [11.9, 0.1, 0.95], [11.94, 0.17, 1.05], [12.04, 0.2, 1], [12.07, 0.13, 0.7], [12.17, 0.16, 1]]); const M = silM(C, 0, RG, g), N = 26, l = (2 * PI * RG) / N; for (let i = 0; i < N; i++) halat(M, [[i * l, 11.53], [(i + 1) * l, 11.53]], 0.13, 0.05, kar(R.silme[i % 4], 0.98), { sg: cep ? 1.6 : 2.4, adim: cep ? 0.26 : 0.15, ds: cep ? 0.09 : 0.05, k: cep ? 6 : 9 });
    const kus = (ad, h0, h1, d0, d1, m, c) => { const sg = cep ? 48 : 96, y = S.b(ad); for (let i = 0; i < sg; i++) { const A = (i / sg) * 2 * PI, D = ((i + 1) / sg) * 2 * PI, q = (t, d, h) => [C[0] + Math.sin(t) * (RG + d), C[1] + Math.cos(t) * (RG + d), g + h]; y.dort(q(D, d0, h0), q(A, d0, h0), q(A, d1, h1), q(D, d1, h1), [-((i + 1) / sg) * m, 0, (-i / sg) * m, 0, (-i / sg) * m, 1, -((i + 1) / sg) * m, 1], c); } };
    kus("ckKafes", 12.17, 12.9, 0.17, 0.19, 34, kar(R.silme[3], 1.0)); HK([[12.89, 0.22, 1.05], [12.97, 0.23, 1], [13.0, 0.17, 0.7], [13.06, 0.18, 0.9], [13.1, 0.25, 1.05], [13.18, 0.26, 1], [13.2, 0.18, 0.6], [13.4, 0.2, 0.7]], 23);
    for (let i = 0; i < 72; i++) { const u = (i * 2 * PI * RG) / 72, y = i % 2 ? 13.21 : 13.29; kutu("ckDuz", M, u, y, 0.56, 0.09, 0.18, 0.31, kar(R.silme[i % 4], 1.02)); if (!cep) for (const s of [-1, 1]) kutu("ckDuz", M, u + s * 0.26, 13.21, 0.08, 0.17, 0.18, 0.3, kar(R.silme[(i + 1) % 4], 0.98)); }
    kus("ckYaprak", 13.4, 13.72, 0.2, 0.33, 40, kar(R.silme[3], 1.05)); HK([[13.71, 0.33, 0.8], [13.74, 0.38, 1.02], [13.83, 0.4, 1], [13.85, 0.35, 0.7], [SAC, 0.4, 0.85]], 25);
  }
  function kulah() {
    const M = donelM(C, [[RG + 0.3, SAC - 0.06], [RG + 0.5, SAC - 0.02], [RG + 0.52, SAC + 0.1], [0.12, TEP - 0.15]], g), s0 = 0.33, H = [0.001, 0.21, s0, ...sirala(s0, M.boy, cep ? 0.42 : 0.34).slice(1)], ton = (u, s) => 0.96 + 0.08 * Math.sin(u * 5 + s * 0.6) * Math.sin(s * 0.9);
    kulahTas(Y("Tas"), M, H, r, (j, z, u) => kar(j < 2 || z() < 0.12 ? sec(R.kulK, z) : sec(R.kulah, z), (0.86 + z() * 0.26) * ton(u, H[j]) * (1 + 0.25 * Math.max(0, Math.cos(u)))), R.kulD, { en: cep ? 0.62 : 0.5, kal: 0.015 });
    const Lb = M.boy - 0.5, ci = (u0, s1, u1, s2, q = 0.045) => cubuk(S, "ckDuz", M(u0, s1, 0.03), M(u1, s2, 0.02), q, kar(sec(R.kulah), 0.62), cep ? 4 : 6); for (let k = 0; k < 12; k++) { const u = -(AZN + ((k + 0.5) * PI) / 6), c = u + PI / 12, m = cep ? 5 : 10; for (const t of [-1, 1]) for (let i = 0; i < m; i++) { const a = s0 + ((Lb - s0) * i) / m, b = s0 + ((Lb - s0) * (i + 1)) / m; ci(u + (t * 0.045) / Math.max(0.4, M.r(a)), a, u + (t * 0.045) / Math.max(0.4, M.r(b)), b); } for (const [cx, w, s1, hh] of [[c - PI / 24, PI / 25, 3.05, 0.45], [c + PI / 24, PI / 25, 3.05, 0.45], [c, PI / 13, 7.3, 0.6]]) { const q = cep ? 5 : 9, A = (i) => { const t = -1 + (2 * i) / q; return [cx + t * w, s1 + hh * Math.sqrt(1 - t * t)]; }; for (let i = 0; i < q; i++) ci(...A(i), ...A(i + 1), 0.04); } }
    S.torna("ckDuz", C, [[0.2, g + TEP - 0.3], [0.24, g + TEP - 0.16], [0.1, g + TEP - 0.08], [0.09, g + TEP + 0.02], [0.17, g + TEP + 0.12], [0.15, g + TEP + 0.24], [0.05, g + TEP + 0.34], [0.02, g + TEP + 0.55]], 12, R.kulK[0]); const K = T_(["#8a8a55", "#74794a", "#a09a68"]); for (let i = 0; i < (cep ? 16 : 46); i++) ot(Y("Ot"), M(r() * 2 * PI, 0.3 + r() ** 1.6 * 5, 0.01), 0.1 + r() * 0.18, r, K, cep ? 5 : 9);
  }
  function cevre() { // güneydeki alçak eski duvar kalıntıları (fotoğraflardaki moloz duvarlar)
    for (const [a0, b0, a1, b1, H] of [[6.5, -9.8, 13.5, -8.6, 0.9], [13.5, -8.6, 14.6, 2.5, 0.8]]) { const p = P(a0, b0), q = P(a1, b1), l = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; for (const s of [1, -1]) { const M = (x, h, d = 0) => { const v = s > 0 ? x : l - x; return [p[0] + u[0] * v + u[1] * s * (0.35 + d), p[1] + u[1] * v - u[0] * s * (0.35 + d), g + h]; }; T.moloz(M, -0.8, H, 0, l, R.alt, R.derz, { boy: [0.2, 0.32], en: [0.3, 0.7] }); } S.kutu("ckDuz", [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], u, g + H - 0.02, l + 0.1, 0.78, 0.1, R.alt[1]); }
    if (!cep) { const K = T_(["#6d7a42", "#7f8a4e", "#5d6b38"]); for (let i = 0; i < 70; i++) { const t = r() * 2 * PI, q = 7.5 + r() * 2.5, [a, b] = [q * Math.cos(t), q * Math.sin(t)]; if (b > 2) continue; ot(Y("Ot"), W(a, b, -0.02), 0.1 + r() * 0.14, r, K, 7); } }
  }
  o.yap = () => { aralikAc(S, o, (x, y) => { const [a, b] = ab(x, y); return (Math.abs(a) < 20 && b > -12 && b < 90) || (a < 8 && b < 14 && Math.hypot(a, b) < 52) || (b < 0 && b > -85 && a > b * 1.05 - 12 && a < b * 0.3 + 12); }); kaide(); for (let k = 0; k < 12; k++) yuz(k); sacak(); kulah(); cevre(); medrese(S, o); ckIc(S, o); };
  // Kümbetin sağ yanındaki sık çalılık ve ağaççıklar
  { const once = o.yap; o.yap = () => { once(); const A2 = sokakK(S, 606), YN = (s, u) => [C[0] + 0.84 * s - 0.55 * u, C[1] - 0.55 * s - 0.84 * u]; // s: fotoğrafa bakanın sağı, u: bakana doğru
    agacKoy(S, [["cinar", YN(10.6, 1.5), 0.55, "gurgen"], ["cinar", YN(13.4, 0.5), 0.5, "badem"]]); caliKoy(S, [[YN(9.4, 3.2), 1.6], [YN(12.2, 3), 1.4], [YN(15, 2), 1.5]]); }; }
  return o;
}
