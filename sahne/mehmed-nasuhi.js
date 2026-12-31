// MEHMED NASÛHÎ TÜRBESİ (Doğancılar, Üsküdar): dergâhın köşesindeki sıvalı, pembe saçaklı, kiremit çatılı türbe; yanında beyaz minare, önünde taş setin üstünde hazire.
// Dayanak: Commons'taki üç cephe fotoğrafı (ikisi Ali Osman Dilekoğlu'nun), OpenStreetMap cami sınırı ve minare noktası, KÜRE Ansiklopedi'deki tarif (türbe 13,5 x 5,5 m, uzun yüzde üç, kısa yüzde bir pencere).
// Tahminler: uzun yüzdeki üçüncü pencerenin yeri, arka yüzler, tevhidhânenin çatısı, girintideki camlı bölümün ardı, mezar taşlarının arka sıraları. İçinin serbest fotoğrafı bulunamadığı için içi yapılmadı.
// Yerel eksen: b kısa yüzden geçide (batı-kuzeybatı), a geçitten bakanın sağına (güney); (0, 0) türbenin geçit ile hazire arasındaki köşesi.
import { ciplak } from "./bulut-c-cevre.js";
import { yum } from "./bursa-ortak.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { ccw } from "./yapi.js";
import { duzM, ot } from "./uc-kumbetler-orgu.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { egik, kiremit, mahya } from "./ahmed-gazi-becin-ortak.js";
import { ayikla } from "./fatma-hanim-ortak.js";
import { PI, kar, aralikAc } from "./cimcime-ortak.js";
import { orgu, silmeCok, eskime } from "./surici-orgu.js";
import { hazireTas } from "./hazire-tas-ortak.js";
import { nsMalzeme, R } from "./mehmed-nasuhi-doku.js";

const AZ = (298 * PI) / 180, A = 6.1, B = 14.2, H = 5.2, HK = 4.62, HZ = 1.92, SOL = -20, ARKA = -18; // H saçak, HK pembe saçağın altı, HZ hazire toprağı
const D4 = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]], MN = [7.45, 0.2];
export function mehmedNasuhi(S) {
  const kay = S.t?.kay || [118.4, -144.8], n = [Math.sin(AZ), Math.cos(AZ)], t = [-n[1], n[0]], C = [126.2 - kay[0], -140.1 - kay[1]], P = (a, b) => [C[0] + t[0] * a + n[0] * b, C[1] + t[1] * a + n[1] * b], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * t[0] + Y * t[1], X * n[0] + Y * n[1]]; };
  S.v = { ...S.v, minare: (S.v.minare || []).filter(([x, y]) => Math.hypot(x - P(...MN)[0], y - P(...MN)[1]) > 14) }; // haritadaki minare noktası bu minarenin kendisi
  const g = S.ham(...P(2, 3)), W = (a, b, h) => [...P(a, b), g + h], r = rasgele(1718), cep = !!S.cep, Q = (a0, a1, b0, b1) => ccw([P(a0, b0), P(a1, b0), P(a1, b1), P(a0, b1)]), M0 = P(2.4, -2);
  const o = {
    C, g, P, W, T: P, merkez: M0, yari: 6, on: n, tepe: 17.5, vakit: "ogle", hedefKay: [0, 0], engeller: [], insanOto: 0, icKat: g, yama: { m: P(0, 0), y: 19 }, icMalzeme: () => nsMalzeme(S.cep),
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, SOL - 0.5 - a, a - 21), Math.max(0, ARKA - b, b - 10)); return g - 0.04 + (h - g + 0.04) * yum(0, 9, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (a > SOL - 0.6 && a < 19 && b > ARKA && b < 0.6) return false; if (Math.hypot(a - MN[0], b - MN[1]) < 1.7) return false; if (a > 8 && a < 17 && b < 1.9 && b > 0) return false; return undefined; },
    dolu: [Q(0, 18, -B, 0), Q(SOL, 0, ARKA, 0)], sil: (b) => /nasuhi/i.test(b.ad || "") || (([a, c]) => (a > -18 && a < 17 && c > -17 && c < 5) || (a >= 17 && a < 27 && c > -7 && c < 9))(ab(...b.m)),
    alan: [["tasZ", Q(-22, 20, 0, 9)]], agac: [["servi", ...P(-8.6, -7.4), 1.3], ["servi", ...P(-4.3, -10.5), 1.35], ["servi", ...P(-5.6, -11.6), 1.45], ["servi", ...P(-10.4, -9), 1.4]],
    yayDar: [-3, 4], bakis: { u: n, e: 0.06, d: 15 }, yuru: [...P(-5, 6), ...P(3, 3)]
  };
  o.bakisSec = () => { const dikey = globalThis.innerWidth < globalThis.innerHeight * 0.8, f = AZ + ((dikey ? 50 : 50) * PI) / 180; Object.assign(o.bakis, { u: [Math.sin(f), Math.cos(f)], e: 0.06, d: dikey ? 21 : 18.5 }); }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [W(-7.5, 7.6, 2.0), W(-5.6, 6.6, 1.9)], bak: W(2.2, -1, 3.2), ad: "Mehmed Nasûhî Türbesi", yazi: "Halvetîliğin Nasûhiyye kolunun kurucusu Mehmed Nasûhî, Doğancılar’daki dergâhının içinde yatar. Önce hazireye defnedilmiş, türbe sonradan kabrinin üzerine yapılmıştır." },
    { yol: [W(-6.4, 5.6, 2.3), W(-7.6, 4.0, 2.9)], bak: W(-4.6, -1.2, 2.7), ad: "Hazire", yazi: "Yüksek taş duvarın üstündeki hazirede tekke mensupları, devlet adamları ve âlimler yatar. Taşlardaki yazılar okunamadığı için modelde yerlerine dal bezemesi konuldu." },
    { yol: [W(-2.5, 7.6, 2.0), W(1.6, 9.2, 1.9)], bak: W(6.4, 0, 6.9), ad: "Minare", yazi: "Depremde zarar gören eski minare 20. yüzyıl başında yıkıldı, bugünkü 1966’da yapıldı. Dergâhın tevhidhânesi bugün camidir." },
    { yol: [W(3.4, 5.2, 1.9), W(3.0, 3.7, 2.0)], bak: W(3.1, 0, 2.95), ad: "Pencerede", yazi: "İçeride Nasûhî Efendi’nin, hanımının ve soyundan gelenlerin on ahşap sandukası vardır. İçinin serbest fotoğrafı bulunamadığı için ziyaret pencerede biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  const T = takim(S, "ns", { r, L: R.tas, dz: R.harc }), { Y, sec, pano, yanlar, kutu } = T, HT = hazireTas(S, "ns", T, r), F = duzM(C, AZ, 0, g), D = duzM(C, AZ + PI / 2, 0, g); // F geçit yüzü, D hazire yüzü (u = b)
  const mr = (k = 1) => kar(sec(R.sahide), (1.0 + r() * 0.2) * k);
  // Uzun, koyu yeşil çerçeveli, demir parmaklıklı pencere
  function pencere(M, x, w, y0, y1) {
    const q = D4(x - w, x + w, y0, y1), e = 0.13; pano("nsCam", M, q, -0.2); yanlar("nsBoya", M, [...q, q[0]], 0.0, -0.2, R.yesil); for (const s of [-1, 1]) kutu("nsBoya", M, x + s * (w + e / 2), y0 - e, e, y1 - y0 + 2 * e, -0.02, 0.035, R.yesil); for (const h of [y0 - e, y1]) kutu("nsBoya", M, x, h, 2 * w, e, -0.02, 0.035, R.yesil); kutu("nsBoya", M, x, y1 + e, 2 * (w + e) + 0.06, 0.05, -0.02, 0.07, kar(R.yesil, 1.2));
    for (const s of [-1, 1]) for (const [u, h, a, b] of [[s * w * 0.95, y0, 0.05, y1 - y0], [s * 0.04, y0, 0.05, y1 - y0], [s * w * 0.5, y0, w, 0.06], [s * w * 0.5, y0 + (y1 - y0) * 0.62, w, 0.05], [s * w * 0.5, y1 - 0.06, w, 0.06]]) kutu("nsBoya", M, x + u, h, a, b, -0.19, -0.15, R.ahsap);
    for (let i = 0; i <= 5; i++) cubuk(S, "nsBoya", M(x - w + (2 * w * (i + 0.5)) / 6, y0, -0.05), M(x - w + (2 * w * (i + 0.5)) / 6, y1, -0.05), 0.011, R.demir, 5); const m = 8; for (let j = 1; j < m; j++) cubuk(S, "nsBoya", M(x - w, y0 + ((y1 - y0) * j) / m, -0.045), M(x + w, y0 + ((y1 - y0) * j) / m, -0.045), 0.01, R.demir, 5);
  }
  const levha = (M, x, w, y0, y1) => { const q = D4(x - w, x + w, y0, y1); pano("nsLevha", M, q, 0.03, [1, 1, 1], (u, h) => [(u - x + w) / (2 * w), (h - y0) / (y1 - y0)]); yanlar("nsBoya", M, [...q, q[0]], 0.03, 0, R.yesil); };
  // Sıvalı düz yüz: dipte ve saçak altında koyulaşan şeritler
  const duvar = (M, u0, u1, h0, h1, c, del = [], dip = 0) => { const E = eskime(r, { H: h1, ak: 0.1, nem: 0.12, leke: 0.03 }), nu = Math.max(1, Math.round((u1 - u0) / 0.7)); if (del.length) { pano("nsSiva", M, D4(u0, u1, h0, h1), 0, c, undefined, del); for (let i = 0; i < nu; i++) { const a = u0 + ((u1 - u0) * i) / nu, b = u0 + ((u1 - u0) * (i + 1)) / nu; Y("Siva").dort(M(a, dip, 0.004), M(b, dip, 0.004), M(b, dip + 0.5, 0.004), M(a, dip + 0.5, 0.004), [a / 4, 0, b / 4, 0, b / 4, 0.12, a / 4, 0.12], kar(c, 0.93 - r() * 0.03)); } return; }
    const nh = 6; for (let i = 0; i < nu; i++) for (let j = 0; j < nh; j++) { const a = u0 + ((u1 - u0) * i) / nu, b = u0 + ((u1 - u0) * (i + 1)) / nu, y0 = h0 + ((h1 - h0) * j) / nh, y1 = h0 + ((h1 - h0) * (j + 1)) / nh, s = Y("Siva"), v = s.p.length / 3, z = M(0, 0, 1), q = M(0, 0, 0), nr = [z[0] - q[0], 0, q[1] - z[1]]; for (const [u, h] of [[a, y0], [b, y0], [b, y1], [a, y1]]) s.v(...M(u, h, 0), nr, u / 4, h / 4, c, E(u, h - dip)); s.i.push(v, v + 1, v + 2, v, v + 2, v + 3); } };
  const KES = [[0, 0, 0.85], [0.05, 0.03], [0.05, 0.1, 0.9], [0.09, 0.14], [0.11, 0.22], [0.17, 0.33, 0.96], [0.27, 0.42, 1.02], [0.3, 0.45, 0.8], [0.3, 0.5]], KR = (z) => kar(sec(R.kiremit, z), 0.8 + z() * 0.34);
  // Kırma çatı: kiremit, mahya, yarım yuvarlak oluk
  function cati(a0, a1, b0, b1, h, tp, { oluk = [] } = {}) {
    const e = 0.42, k = [[a0 - e, b1 + e], [a1 + e, b1 + e], [a1 + e, b0 - e], [a0 - e, b0 - e]], gen = Math.min(a1 - a0, b1 - b0) / 2 + e, uz = b1 - b0 > a1 - a0, m = [(a0 + a1) / 2, (b0 + b1) / 2], T0 = uz ? [m[0], b1 + e - gen] : [a0 - e + gen, m[1]], T1 = uz ? [m[0], b0 - e + gen] : [a1 + e - gen, m[1]], V = (q, z = 0) => W(...q, h + z), L = uz ? [[k[0], k[1], T0, T0], [k[1], k[2], T1, T0], [k[2], k[3], T1, T1], [k[3], k[0], T0, T1]] : [[k[0], k[1], T1, T0], [k[1], k[2], T1, T1], [k[2], k[3], T0, T1], [k[3], k[0], T0, T0]];
    for (const [p, q, a, b] of L) { Y("Kiremit").dort(V(p), V(q), V(a, tp - 0.03), V(b, tp - 0.03), [0, 0, 1, 0, 1, 1, 0, 1], kar(R.kiremit[2], 0.8)); const E = egik(V(p, 0.03), V(q, 0.03), V([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], tp)), lt = Math.hypot(a[0] - b[0], a[1] - b[1]) / 2; kiremit(Y("Kiremit"), E, E.L, (z) => E.l / 2 + (lt - E.l / 2) * Math.min(1, z / E.L), r, KR, { en: 0.24, boy: 0.4, k: cep ? 2 : 4 }); }
    for (const [a, b] of [[k[0], T0], [k[uz ? 1 : 3], T0], [k[uz ? 3 : 1], T1], [k[2], T1], [T0, T1]]) mahya(S, "nsKiremit", V(a, a === T0 ? tp : 0.05), V(b, tp), r, KR, 0.09);
    for (const i of oluk) { const p = k[i], q = k[(i + 1) % 4]; cubuk(S, "nsBoya", V(p, -0.04), V(q, -0.04), 0.075, R.oluk, 10); const l = Math.hypot(q[0] - p[0], q[1] - p[1]), s = Math.round(l / 0.7); for (let j = 0; j <= s; j++) { const f = j / s, z = V([p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f], -0.04); S.torna("nsBoya", z, [[0.05, z[2] - 0.085], [0.09, z[2] - 0.03], [0.09, z[2] + 0.05], [0.05, z[2] + 0.085]], 6, kar(R.oluk, 0.8)); } }
  }
  const boru = (M, u, ust, alt, d) => { const c = R.boru; for (const [p, q] of [[[u, ust, d], [u, ust - 0.28, d]], [[u, ust - 0.28, d], [u + 0.02, ust - 0.62, 0.08]], [[u + 0.02, ust - 0.62, 0.08], [u + 0.02, alt, 0.08]]]) cubuk(S, "nsBoya", M(...p), M(...q), 0.042, c, 9); for (const h of [ust - 0.9, ust - 1.9, ust - 2.9]) if (h > alt) kutu("nsBoya", M, u + 0.02, h, 0.13, 0.03, 0, 0.14, kar(c, 0.8)); };
  function turbe() {
    const wx = 2.88, ww = 0.38, y0 = 2.1, y1 = 4.06; duvar(F, 0, A + 0.02, -0.5, HK, R.sivaB, [D4(wx - ww, wx + ww, y0, y1)], 0); pencere(F, wx, ww, y0, y1); levha(F, wx + 0.05, 0.62, 4.28, 4.66);
    for (const s of [-1, 1]) { const u = wx + s * 0.68; cubuk(S, "nsBoya", F(u, 4.12, 0), F(u, 4.12, 0.14), 0.018, R.oluk, 5); const p = F(u, 0, 0.17), z = g + 4.1; S.torna("nsDuz", p, Array.from({ length: 9 }, (_, i) => { const f = (i / 8) * PI; return [0.085 * Math.sin(f) + 0.001, z - 0.085 * Math.cos(f)]; }), 12, [0.93, 0.92, 0.88]); }
    const DP = [-2.65, -6.7, -10.8]; duvar(D, -B, 0, HZ - 0.4, HK, R.siva, DP.map((x) => D4(x - 0.45, x + 0.45, 2.3, 4.2)), HZ); DP.forEach((x) => pencere(D, x, 0.45, 2.3, 4.2)); levha(D, -4.5, 0.5, 3.6, 4.05);
    pano("nsBoya", D, D4(-B, 0, HZ, HZ + 0.2), 0.015, kar(R.yesil, 0.6)); const N = duzM(P(0, -B), AZ + PI, 0, g); duvar(N, -A, 0, 0, HK, R.siva, []);
    silmeCok(Y("Siva"), Q(0, A, -B, 0), g + HK, KES, R.pembe); cati(0, A, -B, 0, H, 1.35, { oluk: [0, 3] }); boru(D, -0.42, H - 0.08, HZ + 0.1, 0.42); boru(F, 0.5, H - 0.08, 0.05, 0.42);
    // Köşedeki kamera, sarkan kablo
    { const K0 = [[0.05, 4.34, 0], [0.42, 4.16, 0.07], [2.1, 4.0, 0.16], [3.75, 4.1, 0.1], [6.1, 3.72, 0.08]], L = [K0[0]]; for (let i = 1; i < 5; i++) for (let j = 1; j <= 5; j++) { const f = j / 5, a = K0[i - 1], b = K0[i]; L.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f - 4 * f * (1 - f) * b[2], 0.05]); }; kutu("nsBoya", F, 1.05, 3.45, 0.07, 0.07, 0, 0.07, [0.1, 0.1, 0.1]); for (let i = 1; i < L.length; i++) cubuk(S, "nsBoya", F(...L[i - 1]), F(...L[i]), 0.01, [0.12, 0.12, 0.12], 4); kutu("nsBoya", F, 0.06, 4.3, 0.09, 0.09, 0, 0.26, [0.7, 0.7, 0.68]); }
    // Sağdaki tuğla ayaklı taş sıra
    orgu(Y("Tugla"), Y("Harc"), duzM(P(A - 0.55, 0.55), AZ, 0, g), { u0: -0.42, u1: 0.42, h0: 0, h1: 0.68, boy: [0.065, 0.075], en: [0.18, 0.24], g: 0.005, kose: 0.004, oyn: 0.002, kal: [0, 0.004], dip: -0.01, K: R.tugla, harc: R.harc, r }); for (const s of [-1, 1]) kutu("nsTugla", F, A - 0.55 + s * 0.41, 0, 0.02, 0.68, 0, 0.545, R.tugla[0]); kutu("nsDuz", F, A - 0.55, 0.68, 1.25, 0.1, 0, 0.66, R.mermer);
  }
  function minare() {
    const c = P(...MN), y = (h) => g + h, k = 0.84, m = R.minare, X = (L, q = 12, cc = m) => S.torna("nsSiva", c, L.map(([a, h]) => [a, y(h)]), q, cc), U = [-t[0], -t[1]];
    S.kutu("nsSiva", c, U, g - 0.6, 2 * k, 2 * k, 4.75, m, 0.86); S.kutu("nsSiva", c, U, y(4.12), 2 * k + 0.12, 2 * k + 0.12, 0.1, kar(m, 0.95), 0.8);
    // Kareden on iki köşeye geçiş
    { const f0 = Math.atan2(n[1], n[0]), n12 = 12, Rp = 0.76, ks = (f) => { const q = f - f0, s = Math.max(Math.abs(Math.cos(q)), Math.abs(Math.sin(q))); return k / s; }; for (let i = 0; i < 24; i++) { const a = f0 + (i / 24) * 2 * PI, b = f0 + ((i + 1) / 24) * 2 * PI, at = (f, q, h) => [c[0] + Math.cos(f) * q, c[1] + Math.sin(f) * q, y(h)]; Y("Siva").dort(at(a, ks(a), 4.22), at(b, ks(b), 4.22), at(b, Rp, 6.55), at(a, Rp, 6.55), [i / 12, 0, (i + 1) / 12, 0, (i + 1) / 12, 0.4, i / 12, 0.4], kar(m, 0.93 + 0.07 * Math.cos(i * 1.57))); } void n12; }
    X([[0.76, 6.5], [0.82, 6.54], [0.82, 6.64], [0.74, 6.68]]);
    // Çok köşeli gövde: düz yüzler ve sıra derzleri
    const kol = (q0, q1, h0, h1, N = 12) => { for (let i = 0; i < N; i++) { const a = (i / N) * 2 * PI, b = ((i + 1) / N) * 2 * PI, at = (f, q, h) => [c[0] + Math.cos(f) * q, c[1] + Math.sin(f) * q, y(h)], s = Math.round((h1 - h0) / 0.42); for (let j = 0; j < s; j++) { const u = j / s, v = (j + 1) / s, e = 0.006, z = (f) => q0 + (q1 - q0) * f, y0 = h0 + (h1 - h0) * u + e, y1 = h0 + (h1 - h0) * v; Y("Siva").dort(at(a, z(u), y0 - e), at(b, z(u), y0 - e), at(b, z(v), y1), at(a, z(v), y1), [i * 0.1, y0 / 4, i * 0.1 + 0.1, y0 / 4, i * 0.1 + 0.1, y1 / 4, i * 0.1, y1 / 4], kar(m, 0.95 + r() * 0.05)); } } }; kol(0.74, 0.66, 6.68, 10.0);
    // Şerefe: iki koyu bilezik, şişkin karın, çubuklu korkuluk; üstünde kısa petek ve sivri külah
    const dk = (q, h, b = 0.05) => X([[q, h], [q + 0.012, h + b / 2], [q, h + b]], 24, R.minareK); X([[0.66, 10.0], [0.69, 10.06], [0.69, 10.2], [0.67, 10.24], [0.67, 10.34], [0.74, 10.4], [0.8, 10.5]], 24, kar(m, 0.95)); dk(0.68, 10.0); dk(0.72, 10.36); dk(0.8, 10.49);
    X([[0.8, 10.52], [0.9, 10.56], [0.98, 10.68], [1.01, 10.84], [0.98, 11.0], [0.95, 11.05], [1.0, 11.08], [1.03, 11.14]], cep ? 16 : 32, kar(m, 0.94)); dk(1.0, 11.12, 0.06); kol(1.02, 1.02, 11.18, 11.86); kol(0.94, 0.94, 11.18, 11.86); X([[0.93, 11.84], [1.05, 11.84], [1.05, 11.91], [0.93, 11.91]], 12, kar(m, 0.93)); S.b("nsDuz").duz(ccw(Array.from({ length: 16 }, (_, i) => [c[0] + Math.cos((i / 8) * PI), c[1] + Math.sin((i / 8) * PI)])), null, y(11.24), R.minareK);
    for (let i = 0; i < 6; i++) { const f = (i / 6) * 2 * PI + 0.3, e = 1.04, p = [c[0] + Math.cos(f) * e, c[1] + Math.sin(f) * e]; cubuk(S, "nsBoya", [...p, y(11.5)], [...p, y(12.0)], 0.022, R.boru, 5); }
    kol(0.58, 0.56, 11.3, 12.95); X([[0.56, 12.92], [0.66, 12.98], [0.66, 13.06], [0.6, 13.1]], 24, kar(m, 0.95)); { const M = duzM(c, AZ + 0.5, 0.54, g); pano("nsKara", M, D4(-0.2, 0.2, 11.3, 12.55), 0.035); } X([[0.62, 13.08], [0.33, 14.0], [0.03, 14.95]], 12, R.kulah); S.torna("nsBoya", c, [[0.04, y(14.9)], [0.07, y(14.98)], [0.025, y(15.06)], [0.05, y(15.13)], [0.004, y(15.4)]], 8, kar(R.yesil, 1.8));
    // Kaidedeki küçük levha ve çerçeveli ilan panosu
    const K = duzM(c, AZ, k, g); levha(K, -0.2, 0.25, 2.95, 3.3); kutu("nsBoya", K, 0.1, 1.5, 0.62, 1.1, 0, 0.04, R.ahsap); kutu("nsDuz", K, 0.1, 1.55, 0.52, 1.0, 0.03, 0.045, R.siva); kutu("nsDuz", K, -0.1, 0, 0.5, 0.18, 0, 0.45, R.mermer);
  }
  // Tevhidhâne (bugünkü cami) ve minarenin yanındaki camlı giriş: sade
  function cami() {
    const a1 = 17.6, h = 5.4; for (const [M, u0, u1] of [[duzM(P(0, -0.4), AZ, 0, g), A, a1], [duzM(P(a1, 0), AZ - PI / 2, 0, g), 0.4, B], [duzM(P(0, -B), AZ + PI, 0, g), -a1, -A]]) duvar(M, u0, u1, -0.4, h, R.siva); silmeCok(Y("Siva"), Q(A + 0.1, a1, -B, -0.4), g + h, KES, R.pembe); cati(A + 0.1, a1, -B, -0.4, h + 0.55, 2.0, { oluk: [0] });
    const M = duzM(P(0, 1.1), AZ, 0, g), u0 = 8.5, u1 = 16.4; duvar(M, u0, u1, 2.75, 4.7, R.siva); Y("Siva").dort(M(u0, 4.7, 0.1), M(u1, 4.7, 0.1), M(u1, 4.9, -1.5), M(u0, 4.9, -1.5), [0, 0, 2, 0, 2, 0.4, 0, 0.4], kar(R.kiremit[1], 1)); for (const x of [9.6, 11.6]) { pano("nsCam", M, D4(x - 0.3, x + 0.3, 3.1, 4.1), 0.01); for (const [a, b, c, d] of [[x, 3.05, 0.72, 0.06], [x, 4.1, 0.72, 0.06], [x - 0.33, 3.05, 0.06, 1.1], [x + 0.33, 3.05, 0.06, 1.1]]) kutu("nsSiva", M, a, b, c, d, 0, 0.04, R.pembe); }
    pano("nsSiva", M, D4(u0, u1, -0.3, 0.85), 0.0, kar(R.siva, 0.95)); pano("nsCam", M, D4(u0, u1, 0.85, 2.6), -0.04, [2.2, 2.3, 2.3]); kutu("nsSiva", M, (u0 + u1) / 2, 2.6, u1 - u0, 0.16, -0.1, 0.12, R.siva); for (let x = u0; x <= u1 + 0.01; x += 0.79) kutu("nsSiva", M, x, 0.8, 0.07, 1.85, -0.06, 0.03, R.siva); kutu("nsSiva", M, (u0 + u1) / 2, 2.0, u1 - u0, 0.06, -0.06, 0.02, R.siva); const yn = duzM(P(u1, 0), AZ - PI / 2, 0, g); duvar(yn, -1.1, 0.4, -0.3, 4.7, kar(R.siva, 0.95)); duvar(duzM(P(u0, 0), AZ + PI / 2, 0, g), 0, 1.1, 2.7, 4.7, R.siva);
  }
  // Geçidin ucundaki sarı boyalı bina: yalnız geçide bakan yüzü fotoğrafta görülüyor
  function sariBina() {
    const a0 = 18.6, b0 = -1.6, b1 = 7.6, h = 6.1, M = duzM(P(a0, 0), AZ - PI / 2, 0, g), sr = [0.8, 0.55, 0.2], bz = [0.86, 0.84, 0.78]; void M; const K = (u, y, d = 0) => { const p = P(a0 - d, u); return [p[0], p[1], g + y]; };
    pano("nsSiva", K, D4(b0, b1, -0.4, h), 0, sr, undefined, [D4(2.4, 5.0, 0, 2.7)]); for (const [p, q] of [[[a0, b1], [a0 + 6, b1]], [[a0 + 6, b0], [a0, b0]], [[a0 + 6, b1], [a0 + 6, b0]]]) Y("Siva").dort(W(...q, -0.4), W(...p, -0.4), W(...p, h), W(...q, h), [0, 0, 2, 0, 2, 2, 0, 2], kar(sr, 0.95));
    pano("nsKara", K, D4(2.4, 5.0, 0, 2.7), -0.5); yanlar("nsSiva", K, [[2.4, 0], [5, 0], [5, 2.7], [2.4, 2.7], [2.4, 0]], 0, -0.5, kar(sr, 0.8)); kutu("nsSiva", K, (b0 + b1) / 2, 2.95, b1 - b0, 0.16, -0.05, 0.08, bz);
    for (const u of [-0.2, 1.7, 3.7, 5.8]) { const q = D4(u - 0.45, u + 0.45, 3.7, 5.2); pano("nsCam", K, q, 0.012); for (const [x, y, w, k] of [[u, 3.6, 1.1, 0.1], [u, 5.2, 1.1, 0.1], [u - 0.5, 3.6, 0.1, 1.7], [u + 0.5, 3.6, 0.1, 1.7], [u, 3.7, 0.05, 1.5], [u, 4.6, 0.9, 0.05]]) kutu("nsSiva", K, x, y, w, k, 0, 0.05, bz); } silmeCok(Y("Siva"), Q(a0, a0 + 6, b0, b1), g + h - 0.25, [[0, 0, 0.8], [0.06, 0.05], [0.4, 0.16], [0.42, 0.25]], bz); cati(a0, a0 + 6, b0, b1, h + 0.06, 1.7);
  }
  // Moloz taş örgü: her boydan düzensiz taş, aralarında geniş harç
  function moloz(M, u0, u1, h0, h1) {
    const q = cep ? 0.07 : 0.05, nx = Math.round((u1 - u0) / q), ny = Math.round((h1 - h0) / q), du = (u1 - u0) / nx, dh = (h1 - h0) / ny, D = new Uint8Array(nx * ny), bos = (i, j, w, h) => { if (i + w > nx || j + h > ny) return false; for (let b = j; b < j + h; b++) for (let a = i; a < i + w; a++) if (D[b * nx + a]) return false; return true; }, t = Y("Tas"), uv = [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1]; pano("nsHarc", M, D4(u0, u1, h0, h1), 0, R.harc);
    const BOY = [[7, 5], [9, 7], [6, 6], [8, 3], [6, 4], [5, 6], [8, 6], [4, 5], [7, 2], [5, 3], [4, 3], [3, 4]]; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { if (D[j * nx + i]) continue; let w = 1, h = 1; for (let k = 0; k < 9; k++) { let [a, b] = BOY[(r() ** 1.15 * 12) | 0]; if (cep) { a = Math.max(2, (a * 0.75) | 0); b = Math.max(2, (b * 0.75) | 0); } if (bos(i, j, a, b)) { w = a; h = b; break; } } if (w * h === 1) { while (w < 4 && bos(i, j, w + 1, 1)) w++; while (h < 3 && bos(i, j, w, h + 1)) h++; } for (let b = j; b < j + h; b++) for (let a = i; a < i + w; a++) D[b * nx + a] = 1; if (w * h < 2) continue;
      const W0 = w * du, H0 = h * dh, x = u0 + i * du + W0 / 2, y = h0 + j * dh + H0 / 2, a = W0 / 2 - 0.011, b = H0 / 2 - 0.011, s = Math.min(a, b), z = () => (r() - 0.5) * s * 0.24, e = () => s * (0.06 + r() * 0.26), P8 = [[-a + e(), -b], [a - e(), -b], [a, -b + e()], [a, b - e()], [a - e(), b], [-a + e(), b], [-a, b - e()], [-a, -b + e()]].map(([p, v]) => [p + z() * 0.5, v + z() * 0.5]), yk = 0.012 + r() * 0.022, c = kar(sec(R.tas), 0.85 + r() * 0.35), I = P8.map(([p, v]) => { const f = 0.8 + r() * 0.1; return M(x + p * f, y + v * f, yk + (r() - 0.5) * 0.012); }), O = P8.map(([p, v]) => M(x + p, y + v, -0.004)), m = M(x + z() * 2, y + z() * 2, yk + r() * 0.01), ux = r() * 8, uy = r() * 8, U = (g) => [ux + g[0] / 0.9, uy + g[1] / 0.9];
      for (let k = 0; k < 8; k++) { const l = (k + 1) % 8, A1 = U(P8[k]), B1 = U(P8[l]), C1 = [A1[0] * 0.8 + ux * 0.2, A1[1] * 0.8 + uy * 0.2], E1 = [B1[0] * 0.8 + ux * 0.2, B1[1] * 0.8 + uy * 0.2]; t.dort(O[k], O[l], I[l], I[k], [...A1, ...B1, ...E1, ...C1], kar(c, 0.88)); t.dort(I[k], I[l], m, m, [...C1, ...E1, ux, uy, ux, uy], kar(c, 0.97 + r() * 0.06)); } } void uv;
  }
  function set() {
    // Koyu taşlı, şeftali rengi harçlı istinat duvarı
    const Z = duzM(C, AZ, 0.02, g), hs = HZ - 0.06, bu = -8.5, tg = { boy: [0.062, 0.07], en: [0.17, 0.23], g: 0.005, kose: 0.004, oyn: 0.002, dip: 0, K: R.tugla, harc: R.harc, r };
    moloz(Z, bu + 0.12, 0, -0.4, hs); moloz(Z, SOL, bu, 0.95, hs); moloz(Z, SOL, bu, -0.4, 0.8); orgu(Y("Tugla"), Y("Harc"), Z, { u0: SOL, u1: bu, h0: 0.8, h1: 0.95, ...tg, kal: [0.01, 0.02] }); orgu(Y("Tugla"), Y("Harc"), Z, { u0: bu, u1: bu + 0.12, h0: 0.6, h1: hs, ...tg, en: [0.11, 0.12], kal: [0.01, 0.02] }); pano("nsBeton", Z, D4(bu - 0.1, bu + 0.34, -0.3, 0.6), 0.07, R.mermer, (u, h) => [u / 2, h / 2]);
    const Zs = duzM(P(SOL, 0), AZ + PI / 2, 0, g); moloz(Zs, ARKA, 0.02, -0.6, hs); 
    // İki kademeli dik tuğla harpuşta
    const har = (M, u0, u1) => { const w = cep ? 0.17 : 0.085; for (let u = u0; u < u1 - 0.01; u += w) for (const [y, b, d] of [[hs, 0.075, 0.035], [hs + 0.08, 0.13, 0.075]]) { const x = u + (y > hs ? w / 2 : 0); kutu("nsTugla", M, Math.min(x + w / 2, u1 - w / 2), y, w - 0.006, b, -0.3, d + r() * 0.004, kar(sec(R.tugla), 0.86 + r() * 0.26), 0.8); } pano("nsHarc", M, D4(u0, u1, hs, hs + 0.2), 0.02, R.tuglaK); }; har(Z, SOL, 0.06); har(Zs, ARKA, 0.02);
    Y("Harc").duz(Q(SOL + 0.2, 0, ARKA, -0.25), null, g + HZ + 0.02, R.toprak, 4); Y("Harc").duz(Q(0, 18, ARKA, -B), null, g + HZ + 0.02, R.toprak, 4);
    // Geçidin parke döşemesi, set dibindeki kaldırım
    Y("Parke").duz(Q(-21, 18.6, 0, 8.6), null, g + 0.0, R.parke, 2);
  }
  function hazire() {
    const y = g + HZ, lv = (a, b, q) => HT.levha(P(a, b), y, AZ, { c: mr(), ...q }), st = (a, b, q) => HT.sutun(P(a, b), y, AZ, { c: mr(), ...q });
    // Ön sıra: fotoğraftaki düzenle, sağdan (köşeden) sola
    lv(-0.5, -0.45, { w: 0.4, H: 1.95, uc: "tac", cell: 0, e: 0.13, eg: -0.05 }); st(-0.98, -0.6, { R: 0.19, H: 1.95, cell: 0, eg: 0.06 }); st(-1.36, -0.5, { R: 0.12, H: 1.42, cell: 0, eg: 0.02 }); st(-1.64, -0.75, { R: 0.15, H: 1.5, cell: 0, eg: 0.03 }); st(-1.95, -0.55, { R: 0.115, H: 1.36, cell: 0, eg: 0.05 });
    lv(-2.42, -0.45, { w: 0.46, H: 1.42, uc: "tac", cell: 1, c: kar(R.sari, 1.1), e: 0.13, eg: -0.01 }); st(-2.5, -1.3, { R: 0.18, H: 2.15, cell: 0, eg: 0.0 }); lv(-3.15, -0.5, { w: 0.13, H: 0.75, uc: "sivri", cell: 1 }); st(-3.1, -1.6, { R: 0.12, H: 1.45, cell: 0 }); lv(-3.7, -0.5, { w: 0.5, H: 1.68, uc: "tac", cell: 0, c: kar(R.sahide[2], 1.15), e: 0.14, eg: 0.03 }); lv(-4.12, -0.45, { w: 0.4, H: 0.34, uc: "yay", cell: 1 });
    lv(-4.35, -1.0, { w: 0.38, H: 1.0, uc: "omuz", cell: 0, c: R.koyu[0] }); lv(-4.65, -0.5, { w: 0.24, H: 0.95, uc: "sivri", cell: 1 }); lv(-4.9, -0.75, { w: 0.44, H: 1.5, uc: "tac", cell: 1 }); lv(-5.65, -0.6, { w: 0.34, H: 1.65, uc: "sivri", cell: 0, eg: -0.03 }); lv(-5.9, -0.45, { w: 0.3, H: 1.2, uc: "omuz", cell: 1, eg: 0.05 }); st(-6.4, -1.2, { R: 0.13, H: 1.0, bas: "kavuk", cell: 0, c: R.koyu[0] });
    st(-6.8, -0.95, { R: 0.12, H: 1.15, cell: 1 }); st(-7.1, -1.0, { R: 0.13, H: 1.35, cell: 0 }); lv(-7.6, -0.6, { w: 0.34, H: 0.85, uc: "yay", cell: 1 }); lv(-8.1, -0.6, { w: 0.42, H: 0.92, uc: "tac", cell: 1, c: R.koyu[0] }); st(-8.35, -1.0, { R: 0.14, H: 0.95, bas: "kavuk", cell: 0 }); lv(-8.85, -0.5, { w: 0.4, H: 0.95, uc: "omuz", cell: 0 }); st(-9.1, -1.3, { R: 0.14, H: 1.2, bas: "kavuk", cell: 0 }); st(-10, -0.65, { R: 0.18, H: 0.92, bas: "kavuk", cell: 2, eg: 0.01 }); st(-10.3, -1.5, { R: 0.13, H: 1.1, bas: "kavuk", cell: 0 }); st(-11.1, -0.8, { R: 0.13, H: 0.85, bas: "fes", cell: 0 }); st(-11.6, -1.2, { R: 0.13, H: 1.0, bas: "kavuk", cell: 0 }); st(-12.7, -0.6, { R: 0.19, H: 1.55, cell: 0, eg: -0.03 }); st(-13.2, -0.7, { R: 0.15, H: 1.5, cell: 0 });
    // Arka sıralar: sık ve küçük taşlar
    const L = [], N = cep ? 46 : 118; let k = 0, dn = 0; while (k < N && dn++ < 4000) { const a = SOL + 0.8 + r() * (-SOL - 1.7), b = -1.9 - r() * 15.4; if (L.some((q) => Math.abs(q[0] - a) < 0.55 && Math.abs(q[1] - b) < 0.8)) continue; if (o.agac.some((q) => { const [x, z] = ab(q[1], q[2]); return Math.hypot(x - a, z - b) < 0.7; })) continue; L.push([a, b]); k++; const z = r(), c = r() < 0.4 ? kar(sec(R.koyu), 0.95 + r() * 0.3) : mr(0.92), h = 0.85 + r() ** 1.6 * 1.05; if (z < 0.34) st(a, b, { R: 0.1 + r() * 0.05, H: h, bas: "kavuk", cell: 0, c }); else if (z < 0.44) st(a, b, { R: 0.1 + r() * 0.03, H: h, bas: "fes", cell: 0, c }); else if (z < 0.6) st(a, b, { R: 0.1 + r() * 0.06, H: h * 1.2, bas: r() < 0.6 ? "duz" : "dugme", cell: 0, c }); else lv(a, b, { w: 0.32 + r() * 0.16, H: h, uc: ["omuz", "yay", "tac", "sivri"][(r() * 4) | 0], cell: r() < 0.6 ? 0 : 1, c });
      if (r() < 0.3) S.kutu("nsTas", P(a, b - 0.75), n, y - 0.15, 1.5, 0.6, 0.3 + r() * 0.15, kar(sec(R.koyu), 0.9 + r() * 0.2), 0.75); }
    for (let i = 0; i < (cep ? 160 : 900); i++) { const a = SOL + 0.4 + r() * (-SOL - 0.6), b = -0.4 - r() * 14; ot(Y("Ot"), W(a, b, HZ + 0.01), 0.05 + r() ** 2 * 0.2, r, R.ot, 4); }
    // Köşedeki saksı ve ince gül fidanı
    { const p = P(-0.35, 0.62), z = g; S.torna("nsBeton", p, [[0.42, z], [0.42, z + 0.42], [0.34, z + 0.42], [0.34, z + 0.36], [0.01, z + 0.36]], 14, R.mermer); for (let i = 0; i < 9; i++) { const f = r() * 6.28, e = 0.15 + r() * 0.35, q = [p[0] + Math.cos(f) * e, p[1] + Math.sin(f) * e, z + 1.0 + r() * 0.75]; cubuk(S, "nsBoya", [p[0], p[1], z + 0.36], [p[0] + Math.cos(f) * e * 0.4, p[1] + Math.sin(f) * e * 0.4, z + 0.8], 0.011, [0.16, 0.13, 0.08], 4); cubuk(S, "nsBoya", [p[0] + Math.cos(f) * e * 0.4, p[1] + Math.sin(f) * e * 0.4, z + 0.8], q, 0.007, [0.2, 0.2, 0.1], 4); for (let j = 0; j < (cep ? 5 : 16); j++) { const u = 0.3 + r() * 0.7, s = 0.03 + r() * 0.02, v = [p[0] + Math.cos(f) * e * u + (r() - 0.5) * 0.16, p[1] + Math.sin(f) * e * u + (r() - 0.5) * 0.16, z + 0.75 + u * (q[2] - z - 0.75) + (r() - 0.5) * 0.1], w = r() * 6.28, d = [Math.cos(w) * s, Math.sin(w) * s], hh = (r() - 0.5) * s; Y("Ot").dort([v[0] - d[0], v[1] - d[1], v[2] - hh], [v[0] + d[1] * 0.6, v[1] - d[0] * 0.6, v[2]], [v[0] + d[0], v[1] + d[1], v[2] + hh], [v[0] - d[1] * 0.6, v[1] + d[0] * 0.6, v[2]], [0, 0, 1, 0, 1, 1, 0, 1], kar(sec(R.ot), 0.6 + r() * 0.5)); } } }
  }
  o.yap = () => { const bos = (x, y) => { const [a, b] = ab(x, y); return a > SOL - 1 && a < 19 && b > ARKA && b < 13; }; aralikAc(S, o, bos); ayikla(S, o, (x, y) => !bos(x, y)); turbe(); minare(); cami(); sariBina(); set(); hazire(); const X = { P, ab, g }, kd = [0.11, 0.095, 0.08]; ciplak(S, X, "nsDuz", -7.4, -4.9, 0.6, 9.4, 0.24, kd, r, { dal: 4 }); ciplak(S, X, "nsDuz", -10.6, -3.4, 0.6, 7.6, 0.15, kd, r); };
  return o;
}
