// ŞEHZADE MAHMUD TÜRBESİ (Şehzade Camii haziresi, İstanbul; 1603): mermer kaplı altıgen gövde, köşelerinde altı sütun, alınlıklarında petek pencereler; kurşun kaplı kasnak ve kubbe, kapının önünde iki sütunlu ahşap saçak.
// Dayanak: Özgür Arda BAYRAM'ın Commons'taki 26.08.2026 tarihli fotoğrafı. Bütün ölçüler tek fotoğrafın perspektif çözümünden; ölçek göz yüksekliğinden, yön gölgeden ve fotoğrafın konum kaydından.
// Tahminler: fotoğrafta görünmeyen dört yüz (görünen yüzün benzeri), kapı kanadı, alemin ayrıntısı. İç mekânın serbest fotoğrafı bulunamadığından çizilmedi.
// Yerel eksen: x doğu, y kuzey; (0, 0) türbenin ortası. a: kapıya bakana göre sağa, b: kapıdan dışa.
import { cevre30 } from "./bulut-d-cevre30.js";
import { yum } from "./bursa-ortak.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { duzM, ot } from "./uc-kumbetler-orgu.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { sivN, sivF } from "./ahmed-gazi-becin-ortak.js";
import { ayikla } from "./fatma-hanim-ortak.js";
import { PI, kar, yayN, profil, kemerTas, aralikAc } from "./cimcime-ortak.js";
import { silmeCok, kubbe, lokma } from "./surici-orgu.js";
import { D4, cerceve, cevre, rozet, kasN } from "./pasa-ortak.js";
import { kirM, kirSer } from "./bulut-d-ortak.js";
import { unutulacak } from "./foto.js";
import { smMalzeme, R } from "./sehzade-mahmud-doku.js";

// Mermerin eskimesi: silme altından inen akıntı ve dipte nem
let kirOn = null; unutulacak(() => (kirOn = null));
const kirler = (cep) => (kirOn ||= { smKir: kirM(cep, 1603, { ust: 0.42, ustB: 0.12, akinti: 0.4, leke: 0.14, dip: 0.4, dipB: 0.14, renk: [104, 98, 86], yosun: [110, 100, 78] }) });

const D2 = PI / 180, KA = 78 * D2, n = [Math.sin(KA), Math.cos(KA)], t = [-n[1], n[0]], RK = 4.17, A = RK * Math.cos(PI / 6), F2 = RK / 2, H = 6.42;
export function sehzadeMahmud(S) {
  const P = (a, b) => [t[0] * a + n[0] * b, t[1] * a + n[1] * b], ab = (x, y) => [x * t[0] + y * t[1], x * n[0] + y * n[1]], g = S.ham(...P(0, 5)) + 0.02, W = (a, b, h) => [...P(a, b), g + h], r = rasgele(1587), cep = !!S.cep, pol = (p) => p.map((q) => P(...q)), PL = (u, h, d = 0) => [...P(u, h), g + d];
  const K6 = (q) => Array.from({ length: 6 }, (_, i) => { const f = KA + (i + 0.5) * (PI / 3); return [Math.sin(f) * q, Math.cos(f) * q]; }).reverse(), alti = (x, y) => { let m = -9; for (let k = 0; k < 6; k++) m = Math.max(m, x * Math.sin(KA + (k * PI) / 3) + y * Math.cos(KA + (k * PI) / 3)); return m; };
  const o = {
    C: [0, 0], g, W, T: P, ab, merkez: P(0, 0.9), yari: 7, on: n, tepe: 11.2, vakit: "ogle", hedefKay: [0, 0], engeller: [], insanOto: 0, icKat: g, yama: { m: [0, 0], y: 18 }, icMalzeme: () => ({ ...smMalzeme(S.cep), ...kirler(S.cep) }), yayDar: [-12, 12],
    yer: (x, y, h) => g - 0.04 + (h - g + 0.04) * yum(0, 9, Math.hypot(x, y) - 14), serbest: (x, y) => { const [a, b] = ab(x, y); if (Math.abs(a) < 0.62 && b > A + 0.7 && b < 7) return undefined; if (alti(x, y) < A + 0.75 || (Math.abs(a) < 2.4 && b > 0 && b < 6.4)) return false; return undefined; },
    dolu: [K6(RK), pol([[-2, 3], [2, 3], [2, 6], [-2, 6]])], sil: (b) => { const z = Math.min(...b.p.map(([x, y]) => Math.hypot(x, y))); return z < 13; }, alan: [["tasZ", [[-13, -15], [17, -15], [17, 9], [-13, 9]]]],
    agac: [["servi", ...P(9.4, -1.2), 0.74], ["servi", ...P(9.8, 1.0), 1.0], ["servi", ...P(9.2, 3.0), 0.92], ["servi", ...P(10.4, 5.0), 1.0], ["servi", ...P(11.2, 2.2), 1.1], ["servi", ...P(11.6, 7.2), 0.74], ["servi", ...P(13.4, 9.6), 0.86], ["servi", ...P(11.2, -3.6), 0.86], ["cinar", ...P(17, 13), 0.66]], bakis: { u: n, e: 0.1, d: 14 }, yuru: [9, -9, 4, 0]
  };
  o.bakisSec = () => { const dikey = globalThis.innerWidth < globalThis.innerHeight * 0.8, f = 119 * D2; Object.assign(o.bakis, { u: [Math.sin(f), Math.cos(f)], e: 0.065, d: dikey ? 25 : 15.6 }); }; o.bakisSec();
  const MO = duzM([0, 0], 138 * D2, A, g);
  o.ziyaret = () => [
    { yol: [[13.5, -8.5, g + 1.9], [11.5, -7, g + 1.75]], bak: [0.4, -0.2, g + 4.4], ad: "Şehzade Mahmud Türbesi", yazi: "Şehzade Camii haziresindedir; Damad İbrahim Paşa’nın türbesine yakındır. Altı kenarlıdır. Duvarları mermer, kubbesi kurşun kaplıdır." },
    { yol: [[...MO(2.2, 0, 6.6).slice(0, 2), g + 1.75], [...MO(0.4, 0, 5.4).slice(0, 2), g + 1.75]], bak: MO(0, 3.4, 0), ad: "Pencereli yüz", yazi: "Altta demir parmaklıklı, mermer çerçeveli pencere; üstte sivri kemerin içine yerleştirilmiş, petek gözlü taş bir pencere vardır." },
    { yol: [[...MO(3.6, 0, 4.4).slice(0, 2), g + 1.75], [...MO(3.0, 0, 3.0).slice(0, 2), g + 1.75]], bak: MO(F2, 2.7, 0), ad: "Köşe sütunu", yazi: "Yapı başta altı sütunun taşıdığı, yanları açık bir türbeydi. Sütunların arası sonradan kapatıldı; sütunlar köşelerde hâlâ görülür." },
    { yol: [W(-2.6, 8.4, 1.75), W(-0.3, 8.2, 1.8), W(0, 7.6, 1.85)], bak: W(0, A, 2.25), ad: "Kapı", yazi: "Doğudaki kapının önünde iki mermer sütunun taşıdığı ahşap saçak vardır. İçinin serbest fotoğrafı bulunamadığı için ziyaret burada biter. 1603’te vefat eden şehzade için burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  const T = takim(S, "sm", { r, L: R.tas, dz: R.harc }), { Y, sec, pano, yanlar, kutu } = T, m = R.mer, uvK = () => { const a = r() * 3, b = r() * 3; return (u, h) => [a + u / 4, b + h / 4]; };
  /* Petek alınlık: altta dikdörtgen gözler, kemer boyunca ışınsal gözler, ortada altıgenler */
  function alinlik(M, w, h0, y, Hk, d) {
    const F0 = sivN(w, Hk, y, 36, 0), F = [[-w, h0], [w, h0], ...[...F0].reverse()], D = [], kal = 0.05, a1 = 0.07, a2 = 0.23, ks = 0.027, L = (q) => { const N = sivN(w - q, Hk - q, y, 60, 0), Z = [0]; for (let i = 1; i <= 60; i++) Z.push(Z[i - 1] + Math.hypot(N[i][0] - N[i - 1][0], N[i][1] - N[i - 1][1])); return (s) => { const e = s * Z[60]; let i = 1; while (i < 60 && Z[i] < e) i++; const k = (e - Z[i - 1]) / (Z[i] - Z[i - 1]); return [0, 1].map((v) => N[i - 1][v] + (N[i][v] - N[i - 1][v]) * k); }; }, A1 = L(a1), A2 = L(a2), nn = 17;
    for (let i = 0; i < nn; i++) { const s0 = (i + 0.1) / nn, s1 = (i + 0.9) / nn; D.push([A2(s0), A2(s1), A1((s1 * 2 + s0) / 3), A1((s0 * 2 + s1) / 3), A1(s1), A1(s0)].filter((_, k) => k < 2 || k > 3)); }
    const nb = 10, wb = w - 0.27; for (let i = 0; i < nb; i++) { const u0 = -wb + (i * 2 * wb) / nb + ks, u1 = -wb + ((i + 1) * 2 * wb) / nb - ks; D.push(D4(u0, u1, h0 + 0.06, h0 + 0.24)); }
    const fi = sivF(w - 0.29, Hk - 0.29, y, 0), p = 0.285, q = 0.24, x1 = p / 2 - ks, yb = h0 + 0.3, kirp = (Q) => { let z = Q; for (const f of [([, h]) => h - yb, ([u, h]) => fi(u) - h, ([u]) => w - 0.3 - Math.abs(u)]) { const e = []; z.forEach((a, i) => { const b = z[(i + 1) % z.length], fa = f(a), fb = f(b); if (fa >= 0) e.push(a); if (fa * fb < 0) { const k = fa / (fa - fb); e.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); } }); z = e; if (z.length < 3) return null; } const al = Math.abs(z.reduce((s, a, i) => { const b = z[(i + 1) % z.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2; return al > 0.006 ? z : null; };
    for (let j = 0; j < 9; j++) for (let i = -8; i <= 8; i++) { const u = (i + (j % 2 ? 0.5 : 0)) * p, h = yb + 0.02 + j * q, b = q * 0.62 - ks, k = kirp([[u, h - b], [u + x1, h - b * 0.45], [u + x1, h + b * 0.45], [u, h + b], [u - x1, h + b * 0.45], [u - x1, h - b * 0.45]]); if (k) D.push(k); }
    pano("smCam", M, F, d - 0.09, [2.5, 2.2, 1.9]); pano("smDuz", M, F, d, R.petek, undefined, D); if (!cep) for (const q2 of D) yanlar("smDuz", M, [...q2, q2[0]], d, d - kal, kar(R.petek, 0.62));
  }
  function yuz(k) {
    const kapi = k === 0, M = duzM([0, 0], KA + (k * PI) / 3, A, g), U = F2, w = 1.62, y = 3.98, Hk = 1.62, gn = 0.44, N = sivN(w, Hk, y, 40, 0), Q = sivN(w + gn, Hk + gn + 0.12, y, 40, 0), pw = 0.65, p0 = 0.8, p1 = 3.0;
    // Alt bölüm: mermer levhalar, ince silme çerçeveler
    if (!kapi) {
      for (const e of [-1, 1]) { pano("smMermer", M, e < 0 ? D4(-U, -1.02, 0.2, 3.36) : D4(1.02, U, 0.2, 3.36), 0, sec(m), uvK()); cerceve(Y("Mermer"), M, e < 0 ? -1.72 : 1.1, e < 0 ? -1.1 : 1.72, 0.5, 3.28, 0.045, 0.02, m[1], true); }
      pano("smMermer", M, D4(-1.02, 1.02, 0.2, 3.36), 0.004, m[0], uvK(), [D4(-pw, pw, p0, p1)]); for (const e of [-1, 1]) kutu("smMermer", M, e * (pw + 0.1), p0 - 0.2, 0.2, p1 - p0 + 0.4, -0.3, 0.035, m[2], 0.95); for (const h of [p0 - 0.2, p1]) kutu("smMermer", M, 0, h, 2 * pw, 0.2, -0.3, 0.036, m[2]); cerceve(Y("Mermer"), M, -1.0, 1.0, 0.45, 3.3, 0.06, 0.028, m[1], true);
      pano("smCam", M, D4(-pw, pw, p0, p1), -0.28); for (const u of [-pw + 0.04, 0, pw - 0.04]) kutu("smBoya", M, u, p0, 0.07, p1 - p0, -0.27, -0.23, R.dograma); for (const h of [p0, 2.2, p1 - 0.07]) kutu("smBoya", M, 0, h, 2 * pw, 0.07, -0.27, -0.23, R.dograma); lokma(S, "smBoya", M, -pw, pw, p0, p1, 0.0, R.demir, { a: cep ? 0.26 : 0.165, q: 0.012, k: 0.022 });
    } else {
      const w2 = 0.52, h0 = 0.6, y0 = 2.2, N2 = kasN(w2, 0.36, y0, 20, 0), F = [[-w2, h0], [w2, h0], ...[...N2].reverse()], x1 = 0.76; for (const e of [-1, 1]) { pano("smMermer", M, e < 0 ? D4(-U, -x1, 0.2, 3.36) : D4(x1, U, 0.2, 3.36), 0, sec(m), uvK()); cerceve(Y("Mermer"), M, e < 0 ? -1.76 : 0.92, e < 0 ? -0.92 : 1.76, 0.95, 3.22, 0.05, 0.022, m[1], true); }
      pano("smMermer", M, D4(-x1, x1, 0.2, 2.62), 0.07, m[0], uvK(), [F]); yanlar("smMermer", M, [...F, F[0]], 0.07, -0.25, kar(m[1], 0.85)); for (const e of [-1, 1]) kutu("smMermer", M, e * (x1 - 0.05), 0.2, 0.1, 2.85, -0.02, 0.13, m[2]); profil(Y("Mermer"), M, cevre(N2, h0), [[0, 0.07, 0.75], [0.015, 0.1], [0.06, 0.1, 1.05], [0.075, 0.07, 0.75]], m[1]);
      pano("smKanat", M, F, -0.2, [1, 1, 1], (u, h) => [(u + w2) / (2 * w2), (h - h0) / 2]); kutu("smBoya", M, 0, h0, 0.05, 1.95, -0.2, -0.15, kar(R.dograma, 0.8)); pano("smKara", M, D4(-w2, w2, 0.2, h0), -0.21); kutu("smMermer", M, 0, 0.2, 2 * w2, h0 - 0.2, -0.25, 0.05, m[1]);
      // Kitabe yeri boş panolar, dişli korniş ve dilimli taç
      pano("smMermer", M, D4(-x1, x1, 2.6, 3.37), 0, m[1], uvK()); kutu("smMermer", M, 0, 2.62, 1.4, 0.34, -0.02, 0.085, m[1]); for (const u of [-0.33, 0.33]) cerceve(Y("Mermer"), (a, h, d = 0) => M(a, h, d + 0.085), u - 0.29, u + 0.29, 2.67, 2.91, 0.03, 0.014, m[2], true); kutu("smMermer", M, 0, 2.96, 1.52, 0.09, -0.02, 0.14, m[2]); for (let i = 0; i < (cep ? 8 : 16); i++) kutu("smMermer", M, -0.72 + (i + 0.5) * (1.44 / (cep ? 8 : 16)), 3.05, cep ? 0.1 : 0.055, 0.07, 0, 0.13, m[1]); kutu("smMermer", M, 0, 3.12, 1.6, 0.05, -0.02, 0.17, m[2]);
      const TC = []; for (let i = 0; i <= 28; i++) { const s = -1 + i / 14, a = Math.abs(s); TC.push([s * 0.7, 3.17 + 0.36 * (1 - a) ** 0.8 + 0.025 * Math.abs(Math.sin(i * 0.9))]); } const TF = [[-0.7, 3.17], [0.7, 3.17], ...[...TC].reverse()]; pano("smMermer", M, TF, 0.12, m[1]); yanlar("smMermer", M, TC, 0.12, 0, m[2]);
    }
    // Üzengi kuşağı, kemer taşları, köşelikler, petek
    const alt = [[-U, 3.36], [U, 3.36], [U, H], [-U, H]]; pano("smMermer", M, alt, 0, kar(m[1], 0.98), uvK(), [[[-w, 3.9], [w, 3.9], ...[...N].reverse()]]); profil(Y("Mermer"), M, [[-U, 3.38], [U, 3.38]], [[0, 0, 0.8], [0.03, 0.035], [0.09, 0.035, 1.03], [0.13, 0, 0.8]], m[2]);
    yanlar("smMermer", M, [[-w, 3.9], ...N, [w, 3.9]].reverse(), 0, -0.2, kar(m[1], 0.8)); kutu("smMermer", M, 0, 3.84, 2 * w, 0.07, -0.2, 0.03, m[2]); kemerTas(Y("Mermer"), M, N, Q, 25, 0.012, (i) => kar(R.kemer[i % 2 ? 1 + 2 * ((i >> 1) % 2) : 2 * ((i >> 1) % 2)], 0.96 + r() * 0.07), { dd: 0.01, bos: 0.002 }); profil(Y("Mermer"), M, N, [[-0.09, -0.02, 0.8], [-0.08, 0.02], [-0.01, 0.022, 1.06], [0, 0.012, 0.85]], m[2]); profil(Y("Mermer"), M, Q, [[0, 0.01, 0.8], [0.015, 0.03], [0.045, 0.03, 1.04], [0.06, 0, 0.8]], m[1]);
    alinlik(M, w - 0.07, 3.91, y, Hk - 0.07, -0.12); for (const u of [-1.74, 1.74]) rozet(T, M, u, 6.05, 0.13, 0.004, m[1], cep); rozet(T, M, 0, y + Hk + 0.22, 0.08, 0.014, m[2], cep);
    kirSer(T, "smKir", M, [-U, U, 0.22, 3.36], [kapi ? D4(-0.8, 0.8, 0.22, 3.36) : D4(-0.87, 0.87, 0.6, 3.2)], k * 0.37, 0.05); kirSer(T, "smKir", M, [-U, U, 3.5, H], [[[-w - 0.02, 3.8], [w + 0.02, 3.8], ...[...N].reverse()]], k * 0.53 + 0.2, 0.034);
    // Köşe sütunu: altın bilezikli kaide, damarlı gövde, başlık
    const f = KA + (k + 0.5) * (PI / 3), q = [Math.sin(f) * (RK - 0.13), Math.cos(f) * (RK - 0.13)], nn = cep ? 14 : 26, L = (ad, p, c) => S.torna(ad, q, p.map(([a, z]) => [a, g + z]), nn, c), u = [Math.sin(f), Math.cos(f)], v = [-u[1], u[0]];
    L("smBoya", [[0.2, 0.2], [0.215, 0.22], [0.215, 0.26], [0.185, 0.285], [0.19, 0.32], [0.17, 0.34]], R.altin); L("smMermer", [[0.17, 0.36], [0.172, 1.4], [0.162, 2.98]], m[0]); L("smBoya", [[0.162, 2.97], [0.176, 2.99], [0.18, 3.03], [0.17, 3.06], [0.165, 3.1]], R.altin);
    const Z = [[3.09, 0.165], [3.2, 0.172], [3.45, 0.22], [3.58, 0.255], [3.66, 0.262], [3.92, 0.225]], C8 = (z, q2) => Array.from({ length: 8 }, (_, i) => { const a = (i + 0.5) * (PI / 4); return [q[0] + (u[0] * Math.cos(a) + v[0] * Math.sin(a)) * q2, q[1] + (u[1] * Math.cos(a) + v[1] * Math.sin(a)) * q2, g + z]; }); for (let j = 1; j < Z.length; j++) { const a = C8(...Z[j - 1]), b = C8(...Z[j]); for (let i = 0; i < 8; i++) { const e = (i + 1) % 8; Y("Mermer").dort(a[e], a[i], b[i], b[e], [0, j * 0.05, 0.05, j * 0.05, 0.05, j * 0.05 + 0.05, 0, j * 0.05 + 0.05], kar(m[2], (i + j) % 2 ? 0.88 : 1.02)); } } L("smBoya", [[0.262, 3.655], [0.276, 3.66], [0.276, 3.69], [0.25, 3.695]], R.kursunK);
  }
  function ust() {
    const p = K6(RK), c = R.silme; silmeCok(Y("Duz"), p, g, [[0.28, -0.4, 0.75], [0.28, 0.14, 0.95], [0.24, 0.17, 1.05], [0.02, 0.2, 1.0]], R.kaide, null); silmeCok(Y("Duz"), p, g, [[0.62, -0.3, 0.7], [0.62, 0.05, 0.95], [0.2, 0.06, 1]], R.kaide);
    silmeCok(Y("Mermer"), p, g + H, [[0, -0.02, 0.8], [0.05, 0.04, 0.9], [0.06, 0.1, 1.03], [0.16, 0.14, 0.8], [0.2, 0.2, 1]], m[1]); silmeCok(Y("Kursun"), p, g + H + 0.2, [[0.17, -0.02, 0.6], [0.23, -0.03, 0.7], [0.235, 0.05, 1], [0.2, 0.08, 1.2], [-0.2, 0.2, 1.3]], R.kursunK);
    // Kurşun kaplı kasnak, düşey dikişleri; dişli taş silme
    const a0 = -0.17, z0 = H + 0.38, z1 = H + 1.12; silmeCok(Y("Kursun"), p, g, [[a0, z0, 0.85], [a0 - 0.05, z1, 1]], R.kasnak); for (let k = 0; k < 6; k++) { const M = duzM([0, 0], KA + (k * PI) / 3, A + a0 * 0.95, g); for (let i = -4; i <= 4; i++) kutu("smKursun", M, i * 0.44, z0, 0.035, z1 - z0, -0.05, 0.02, kar(R.kasnak, i % 2 ? 1.12 : 0.88)); }
    silmeCok(Y("Duz"), p, g + z1, [[-0.24, 0, 0.7], [-0.02, 0.03, 0.75], [0, 0.22, 1], [0.05, 0.26, 0.85], [0.06, 0.38, 1.02], [0.12, 0.42, 0.85], [0.13, 0.5, 1]], c); if (!cep) for (let k = 0; k < 6; k++) { const M = duzM([0, 0], KA + (k * PI) / 3, A, g); for (let i = -14; i <= 14; i++) kutu("smDuz", M, i * 0.145, z1 + 0.18, 0.07, 0.075, -0.02, 0.05, kar(c, 0.94), 0.8); }
    silmeCok(Y("Kursun"), p, g + z1 + 0.5, [[0.13, -0.01, 0.6], [0.17, -0.02, 0.7], [0.18, 0.05, 1], [0.12, 0.08, 1.2], [-0.8, 0.22, 1.35]], R.kursunK); if (!cep) for (let k = 0; k < 6; k++) { const M = duzM([0, 0], KA + (k * PI) / 3, A, g); for (let i = -10; i <= 10; i++) kutu("smKursun", M, i * 0.205, z1 + 0.54, 0.06, 0.06, -0.12, 0.2, kar(R.kursunK, 1.1)); }
    const zk = g + z1 + 0.62, Rk = 3.24, Hk = 2.5; Y("Kursun").duz(K6(RK - 0.5), null, zk + 0.06, R.kursun, 4); kubbe(S, "smKursun", [0, 0], zk, Rk, Hk, 18, R.kursun, {}); for (const f of [0.36, 0.78, 1.14]) { const q = Rk * Math.cos(f), h = zk + Hk * Math.sin(f); S.torna("smKursun", [0, 0], [[q + 0.014, h - 0.018], [q + 0.02, h + 0.018]], cep ? 32 : 60, kar(R.kursun, 0.9)); }
    S.torna("smBoya", [0, 0], [[0.16, zk + Hk - 0.02], [0.13, zk + Hk + 0.06], [0.05, zk + Hk + 0.12], [0.1, zk + Hk + 0.2], [0.1, zk + Hk + 0.27], [0.04, zk + Hk + 0.34], [0.06, zk + Hk + 0.41], [0.004, zk + Hk + 0.55]], 14, kar(R.altin, 0.9));
  }
  function revak() {
    const bk = (a, b, w, d, h0, h1, c, ad = "smMermer") => S.kutu(ad, P(a, b), t, g + h0, w, d, h1 - h0, c, 0.8);
    bk(0, 4.95, 4.35, 3.4, -0.3, 0.08, R.kaide, "smDuz"); bk(0, 4.8, 4.0, 2.4, -0.2, 0.3, kar(m[1], 0.95)); for (const e of [-1, 1]) { bk(e * 1.4, 4.66, 0.9, 2.18, 0.25, 0.76, m[0]); bk(e * 1.4, 4.68, 0.98, 2.26, 0.74, 0.84, m[2]); if (!cep) for (const q of [4.3, 5.1]) kutu("smKara", duzM(P(e * 1.85, 0), KA - (e * PI) / 2, 0.004, g), -e * q, 0.3, 0.01, 0.44, -0.004, 0.001, [0.4, 0.39, 0.37]); }
    for (const e of [-1, 1]) { const q = P(e * 1.62, 5.54), z = g + 0.84; S.torna("smBoya", q, [[0.17, z], [0.19, z + 0.02], [0.19, z + 0.07], [0.155, z + 0.1]], cep ? 14 : 24, R.altin); S.torna("smMermer", q, [[0.142, z + 0.08], [0.145, z + 1.2], [0.132, z + 2.68]], cep ? 14 : 26, R.sutun[0]); S.torna("smMermer", q, [[0.132, z + 2.66], [0.155, z + 2.68], [0.155, z + 2.75], [0.12, z + 2.8]], cep ? 14 : 24, R.sutun[1]); }
    // Ahşap saçak: çıtalı tavan, alın tahtası, kurşun örtü
    const b0 = A - 0.02, b1 = 6.05, u1 = 2.14, h = (b) => 3.95 - ((b - b0) / (b1 - b0)) * 0.24, V = (a, b, d) => PL(a, b, h(b) + d), uv = [0, 0, 1, 0, 1, 1, 0, 1]; Y("Boya").dort(V(-u1, b0, 0), V(u1, b0, 0), V(u1, b1, 0), V(-u1, b1, 0), uv, R.sacak); const nb = cep ? 12 : 26; for (let i = 0; i < nb; i++) { const b = b0 + 0.05 + (i * (b1 - b0 - 0.1)) / (nb - 1); Y("Boya").dort(V(-u1 + 0.05, b - 0.022, -0.018), V(u1 - 0.05, b - 0.022, -0.018), V(u1 - 0.05, b + 0.022, -0.018), V(-u1 + 0.05, b + 0.022, -0.018), uv, R.cita); }
    Y("Kursun").dort(V(-u1, b1, 0.13), V(u1, b1, 0.13), V(u1, b0, 0.17), V(-u1, b0, 0.17), [0, 0, 1, 0, 1, 0.6, 0, 0.6], R.kursun); for (const [p, q] of [[[-u1, b1], [u1, b1]], [[u1, b1], [u1, b0]], [[-u1, b0], [-u1, b1]]]) Y("Kursun").dort(V(...p, -0.03), V(...q, -0.03), V(...q, 0.15), V(...p, 0.15), [0, 0, 1, 0, 1, 0.05, 0, 0.05], R.kursunK); for (const e of [-1, 1]) cubuk(S, "smBoya", V(e * 1.62, b0, -0.06), V(e * 1.62, b1 - 0.1, -0.06), 0.05, R.sacak, 4); cubuk(S, "smBoya", V(-u1 + 0.1, 5.54, -0.05), V(u1 - 0.1, 5.54, -0.05), 0.055, R.sacak, 4); if (!cep) for (let i = 1; i < 7; i++) cubuk(S, "smKursun", V(-u1 + (i * 2 * u1) / 7, b0, 0.18), V(-u1 + (i * 2 * u1) / 7, b1, 0.14), 0.018, kar(R.kursun, 0.9), 4);
  }
  function cevreCiz() { // Yassı taş avlu, hazire yanındaki yeşil parmaklık, dipteki otlar
    Y("Yer").duz([[-13, -15], [17, -15], [17, 9], [-13, 9]], null, g + 0.012, R.yer, 5.2); const a = P(7.4, 9.5), b = P(7.4, -3), N = 40; for (let i = 0; i <= N; i++) { const p = [a[0] + ((b[0] - a[0]) * i) / N, a[1] + ((b[1] - a[1]) * i) / N]; cubuk(S, "smBoya", [...p, g + 0.25], [...p, g + 1.25], i % 8 ? 0.012 : 0.028, R.parmak, 5); } for (const h of [0.35, 1.15]) cubuk(S, "smBoya", [...a, g + h], [...b, g + h], 0.018, R.parmak, 5); S.kutu("smDuz", P(7.4, 3.25), n, g - 0.2, 12.6, 0.3, 0.45, R.tas[1], 0.8);
    for (let i = 0; i < (cep ? 20 : 70); i++) { const k = r() < 0.5 ? 1 : 2, M = duzM([0, 0], KA + (k * PI) / 3, A + 0.72 + r() * 0.1, 0), q = M((r() - 0.5) * 4, 0, 0); ot(Y("Ot"), [q[0], q[1], g], 0.05 + r() ** 2 * 0.14, r, R.ot, 5); }
  }
  o.yap = () => { const bos = (x, y) => Math.hypot(x, y) < 17 || (x > 0 && y < 6 && Math.hypot(x, y) < 30); aralikAc(S, o, bos); ayikla(S, o, (x, y) => !bos(x, y)); for (let k = 0; k < 6; k++) yuz(k); ust(); revak(); cevreCiz(); };
  return cevre30(S, o, "sehzade-mahmud");
}
