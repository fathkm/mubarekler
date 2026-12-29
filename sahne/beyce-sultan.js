// BEYCE SULTAN TÜRBESİ (Çivril, Beycesultan Höyüğü'nün üstü): devşirme iri blok, mermer ve tuğla kırığıyla örülmüş alçak sekizgen gövde, somon rengi sıvalı kubbe.
// Dayanak: Commons'ta Ingeborg Simon'un (2014, 2019) ve Çivril Belediyesi'nin fotoğrafları, OpenStreetMap yapı sınırı; bugünkü hâl 2019 fotoğraflarından.
// Kapının baktığı yön, belediyenin fotoğrafındaki güneşten hesaplandı (doğu-kuzeydoğu). Tahminler: yükseklikler, kapı ve sol yüz dışındaki yüzlerin taş dizisi, yolun ve kalıntıların tam yeri.
// Yerel eksen: a kapıya bakanın sağına, b kapıdan dışa; (0, 0) türbenin ortası.
import { yum } from "./bursa-ortak.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { tasDuvar, duzM, ot } from "./uc-kumbetler-orgu.js";
import { takim, sirala } from "./tahir-zuhre-orgu.js";
import { ayikla } from "./fatma-hanim-ortak.js";
import { PI, kar, yayN, aralikAc } from "./cimcime-ortak.js";
import { bycMalzeme, R } from "./beyce-sultan-doku.js";
import { icKur, bycCanli } from "./beyce-sultan-ic.js";

const AZ = (73.7 * PI) / 180, A = 3.5, T8 = Math.tan(PI / 8), E = A * T8, HD = 2.95, KR = 3.18;
// Taş: köşeleri yuvarlanmış tek blok (yüzü hafif bombeli)
export function tasKoy(Yt, M, u0, u1, h0, h1, c, r, d = 0.03) {
  const x = (u0 + u1) / 2, z = (h0 + h1) / 2, a = (u1 - u0) / 2, t = (h1 - h0) / 2, n = 12, us = [r(), r()], P = [], q = []; for (let i = 0; i < n; i++) { const f = ((i + 0.5) / n) * 2 * PI, cs = Math.cos(f), sn = Math.sin(f), e = 1 - r() * 0.06; P.push([x + Math.sign(cs) * Math.abs(cs) ** 0.15 * a * e, z + Math.sign(sn) * Math.abs(sn) ** 0.15 * t * e]); }
  const ic = P.map(([X, Z]) => [X + Math.sign(x - X) * Math.min(0.02, Math.abs(x - X) * 0.2), Z + Math.sign(z - Z) * Math.min(0.02, Math.abs(z - Z) * 0.2)]), uv = (p) => [us[0] + p[0] / 4, us[1] + p[1] / 4]; for (const p of ic) q.push(M(...p, d));
  for (let i = 1; i + 1 < n; i += 2) { const k = [0, i, i + 1, Math.min(i + 2, n - 1)]; Yt.dort(...k.map((j) => q[j]), k.flatMap((j) => uv(ic[j])), c); } for (let i = 0; i < n; i++) { const j = (i + 1) % n; Yt.dort(M(...P[i], -0.02), M(...P[j], -0.02), q[j], q[i], [...uv(P[i]), ...uv(P[j]), ...uv(ic[j]), ...uv(ic[i])], kar(c, 0.8)); }
}
// Bloklar arasındaki tuğla kırığı ve pembe harç dolgusu
export const dolgu = (Yt, M, u0, u1, h0, h1, delik, r, iri, k = 1) => tasDuvar(Yt, M, sirala(h0, h1, iri ? 0.11 : 0.052), () => [u0, u1], { r, en: iri ? [0.12, 0.4] : [0.05, 0.22], g: 0.006, gu: 0.005, dd: 0.009, delik, derz: kar(R.harc, 0.9 * k), kal: () => (r() - 0.6) * 0.012, renk: (_, z) => { const q = z(); return kar(q < 0.55 ? R.harc : q < 0.86 ? R.tugla[(z() * 4) | 0] : R.blok[(z() * 6) | 0], (0.84 + z() * 0.26) * k); } });
// Rastgele yüz: farklı boyda blok sıraları, aralarda dolgu payı
export function bloklar(Yt, M, U, h0, h1, r, { mermer = 0.16, bos = [], k = 1, boy = [0.2, 0.3] } = {}) {
  let h = h0; while (h < h1 - 0.12) { let q = boy[0] + r() * boy[1]; if (h + q > h1 - 0.16) q = h1 - h - 0.02; let u = -U + 0.02; while (u < U - 0.08) { let w = 0.26 + r() * 0.6; if (u + w > U - 0.2) w = U - 0.02 - u; const iki = q > 0.36 && r() < 0.35 ? [[h, q * 0.52], [h + q * 0.52, q * 0.48]] : [[h, q]]; for (const [y, b] of iki) { const p = 0.008 + r() * 0.022, X0 = u + p, X1 = u + w - p, Y0 = y + 0.012 + r() * 0.03, Y1 = y + b - 0.012 - r() * 0.03; if (r() < 0.04 || X1 - X0 < 0.06 || bos.some((d) => X1 > d[0] && X0 < d[1] && Y1 > d[2] && Y0 < d[3])) continue; const m = r() < mermer; tasKoy(Yt, M, X0, X1, Y0, Y1, kar(m ? R.mermer[(r() * 3) | 0] : r() < 0.14 ? R.koyu[(r() * 2) | 0] : R.blok[(r() * 6) | 0], (0.8 + r() * 0.3) * k), r, 0.012 + r() * 0.03); } u += w; } h += q; }
}
export function beyceSultan(S) {
  const n = [Math.sin(AZ), Math.cos(AZ)], t = [-n[1], n[0]], C = [0, 0], P = (a, b) => [t[0] * a + n[0] * b, t[1] * a + n[1] * b], ab = (x, y) => [x * t[0] + y * t[1], x * n[0] + y * n[1]], g = S.ham(...C), W = (a, b, h) => [...P(a, b), g + h], r = rasgele(1354), cep = !!S.cep;
  const sek = (a, b) => { let m = -9; for (let k = 0; k < 8; k++) m = Math.max(m, a * Math.sin((k * PI) / 4) + b * Math.cos((k * PI) / 4)); return m; };
  const yerK = (x, y, h) => { const d = Math.hypot(x, y); return g - 0.03 + (h - g + 0.03) * yum(8, 24, d); };
  const o = {
    C, g, P, W, T: P, merkez: C, yari: 5.2, on: n, tepe: 5.2, vakit: "sabah", hedefKay: [0, 0], engeller: [], insanOto: 0, icKat: g + 0.06, icMerkez: C, icMalzeme: () => bycMalzeme(S.cep), icCanli: (K, s) => bycCanli(o, S, K, s), yama: { m: [0, 0], y: 24 }, yer: yerK,
    serbest: (x, y) => { const [a, b] = ab(x, y), q = sek(a, b); if (q < 2.6) return !(Math.abs(a + 0.15) < 0.9 && b < 1.05 && b > -2.15); if (q < A + 0.4) return Math.abs(a) < 0.35 && b > 0; if (a > 0.4 && a < 1.3 && b < 4.3 && b > 3) return false; return undefined; },
    dolu: [], sil: (b) => Math.hypot(...b.m) < 8, alan: [["tasZ", Array.from({ length: 24 }, (_, i) => [Math.sin((i / 24) * 2 * PI) * 17.5, Math.cos((i / 24) * 2 * PI) * 17.5])]], agac: [],
    bakis: { u: n, e: 0.1, d: 13 }, yuru: [...P(-6.4, 10), ...P(0, 5)]
  };
  o.bakisSec = () => { const dik = globalThis.innerWidth < globalThis.innerHeight * 0.8, s = -0.38; Object.assign(o.bakis, { u: [n[0] + t[0] * s, n[1] + t[1] * s], e: dik ? 0.13 : 0.09, d: dik ? 21 : 13.5 }); }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [W(-7.4, 12.6, 1.7), W(-4.6, 8.6, 1.65)], bak: W(0, 0.5, 2.3), ad: "Beyce Sultan Türbesi", yazi: "Türbe, Çivril ovasındaki Beycesultan Höyüğü’nün üzerindedir. Burada kurulan zâviyeden bugüne kalan tek yapı odur. Alçak sekizgen gövdesini sıvalı bir kubbe örter." },
    { yol: [W(-1.7, 6.9, 1.6), W(-0.4, 6.3, 1.55)], bak: W(0, A, 1.5), ad: "Kapı", yazi: "Kapının üstünü, altı kemer biçiminde oyulmuş tek parça bir mermer örter. Duvarda daha eski yapılardan alınmış mermer levhalar ve iri taşlar kullanılmıştır." },
    { yol: [W(-3.4, 6.4, 1.6), W(-5.3, 4.7, 1.55)], bak: W(-2.4, 2.4, 1.6), ad: "Devşirme taş duvar", yazi: "Farklı boydaki blokların arası tuğla kırıkları ve pembe harçla doldurulmuştur. Duvarın ortasına yakın bir yerden ahşap bir hatıl geçer." },
    { yol: [W(0, 5, 1.55), W(0, 3.6, 1.4), W(0.55, 2.25, 1.6)], bak: W(-0.25, -1.0, 0.62), ad: "Türbenin içi", yazi: "İçeride tek kabir vardır. Alçak taş sandukanın üstü toprak ve çakılla kaplıdır; iki ucunda birer taş dikilidir." },
    { yol: [W(1.45, 1.1, 1.62), W(1.6, 0.2, 1.6)], bak: W(-0.2, -0.95, 0.6), ad: "Huzurda", yazi: "Beyce Sultan’ın adı en eski olarak Hacım Sultan Menâkıbnâmesi’nde geçer. Bu yurdu, yolcuları ağırlayan bir zâviyeydi. Burada sessizce Fâtiha okunur." }
  ];
  o.insan = () => [];
  const T = takim(S, "byc", { r, L: R.tugla, dz: R.harc }), { Y, sec, pano, yanlar, kutu } = T, yuz = (k, a = A) => duzM(C, AZ + (k * PI) / 4, a, g);
  function govde() {
    const kd = () => [[-0.38, 0.1], [-0.38, 1.2], ...yayN(0.38, 0.2, 1.2, -0.02, 14).slice(1, -1), [0.38, 1.2], [0.38, 0.1]];
    for (let k = 0; k < 8; k++) { const M = yuz(k), Yt = Y("Tas"), hat = [-E, E, 1.9, 1.985], dl = k ? k === 7 ? [{ u0: 0.02, u1: 0.16, alt: 2.35, ust: () => 2.68 }] : [] : [{ u0: -0.38, u1: 0.38, alt: -1, ust: () => 1.42 }];
      dolgu(Y("Tugla"), M, -E - 0.004, E + 0.004, -0.5, HD, dl, r, cep);
      if (!k) { const L = [[0.87, 1.44, 1.38, 1.9, 1], [0.88, 1.44, 0.6, 1.13, 1], [0.86, 1.44, 0.1, 0.56, 0], [-1.34, -0.8, 0.83, 1.36, 1], [-1.44, -0.8, 0.53, 0.79, 1], [-1.18, -0.8, 0.08, 0.49, 0], [-1.44, -0.86, 1.4, 1.58, 1], [-1.44, -0.68, 1.62, 1.84, 0], [-0.78, -0.39, 0.1, 1.2, 0], [0.39, 0.76, 0.1, 1.2, 0], [-1.16, -0.19, 2.6, 2.86, 0], [-0.14, 0.31, 2.62, 2.88, 0], [0.36, 1.06, 2.64, 2.88, 0], [0.8, 1.42, 2.24, 2.6, 1], [-1.4, -1.22, 2.04, 2.5, 0], [-1.18, -0.6, 2.3, 2.56, 0], [-0.55, 0.0, 2.28, 2.55, 0], [0.1, 0.72, 2.28, 2.56, 0], [-1.16, -0.36, 2.03, 2.26, 0], [-0.2, 0.42, 2.02, 2.25, 0], [0.5, 0.78, 2.04, 2.2, 0]]; for (const [a, b, c, d, m] of L) tasKoy(Yt, M, a, b, c, d, kar(sec(m ? R.mermer : R.blok), 0.92 + r() * 0.14), r, 0.02 + r() * 0.02);
        // Tek parça mermer lento: altı basık kemer
        const q = [[-0.62, 1.2], [-0.38, 1.2], ...yayN(0.38, 0.2, 1.2, -0.02, 14).slice(1, -1), [0.38, 1.2], [0.55, 1.2], [0.56, 1.7], [-0.63, 1.71]]; pano("bycTas", M, q, 0.05, R.mermer[2]); yanlar("bycTas", M, [...q, q[0]], 0.05, -0.02, kar(R.mermer[0], 0.8)); for (const h of [1.52, 1.66]) kutu("bycTas", M, -0.03, h, 1.1, 0.012, 0.04, 0.056, kar(R.mermer[0], 0.9));
        const K = kd(); yanlar("bycTas", M, K, 0.03, -0.34, kar(R.blok[0], 0.72)); pano("bycAhsap", M, K, -0.24, R.kapi); for (let i = -3; i <= 3; i++) kutu("bycAhsap", M, i * 0.107, 0.1, 0.008, 1.24 - Math.abs(i) * 0.02, -0.24, -0.234, kar(R.kapi, 0.5)); for (const h of [0.3, 0.75, 1.12]) kutu("bycAhsap", M, 0, h, 0.72, 0.07, -0.24, -0.215, kar(R.kapi, 0.85)); kutu("bycAhsap", M, 0.27, 0.68, 0.03, 0.14, -0.22, -0.17, [0.3, 0.29, 0.28]); kutu("bycTas", M, -0.02, -0.2, 1.16, 0.31, -0.34, 0.2, R.mermer[1]);
        // Kapının sağındaki mermer parça ve üstündeki taş
        kutu("bycTas", M, 0.8, -0.2, 0.6, 0.72, 0.06, 0.56, R.mermer[1]); kutu("bycTas", M, 0.8, 0.44, 0.66, 0.1, 0.03, 0.6, R.mermer[0]); tasKoy(Y("Tas"), (u, h, d = 0) => M(u, 0.54 + d * 2, 0.1 + h), 0.56, 1.02, 0, 0.36, R.mermer[2], r, 0.07); }
      else { const B = [[-E, E, 1.86, 2.0]]; if (k === 7) B.push([-0.02, 0.2, 2.31, 2.72]); bloklar(Yt, M, E, -0.4, 1.88, r, { mermer: k === 7 ? 0.3 : 0.17, bos: B }); bloklar(Yt, M, E, 1.99, HD, r, { mermer: 0.05, bos: B }); if (k === 7) { yanlar("bycTas", M, [[0.02, 2.35], [0.02, 2.68], [0.16, 2.68], [0.16, 2.35], [0.02, 2.35]], 0, -0.3, kar(R.blok[1], 0.5)); pano("bycAhsap", M, [[0.02, 2.35], [0.16, 2.35], [0.16, 2.68], [0.02, 2.68]], -0.28, [0.06, 0.05, 0.05]); } }
      kutu("bycAhsap", M, 0, hat[2], 2 * E, 0.07, -0.1, 0.022, kar(R.ahsapH, 0.9 + r() * 0.3)); }
    // İnce beton saçak ve sıvalı kubbe
    const hk = [[A + 0.02, HD - 0.01, 0.6], [A + 0.13, HD, 0.72], [A + 0.13, HD + 0.075, 1], [KR - 0.4, HD + 0.13, 0.98]]; for (let k = 0; k < 8; k++) for (let j = 1; j < hk.length; j++) { const [a0, h0] = hk[j - 1], [a1, h1, f] = hk[j], M0 = yuz(k, a0), M1 = yuz(k, a1); Y("Beton").dort(M0(-a0 * T8, h0), M0(a0 * T8, h0), M1(a1 * T8, h1), M1(-a1 * T8, h1), [0, j * 0.1, 0.7, j * 0.1, 0.7, j * 0.1 + 0.06, 0, j * 0.1 + 0.06], kar(R.beton, f)); }
    const L = Array.from({ length: 19 }, (_, i) => { const f = 0.39 + (i / 18) * (PI / 2 - 0.392); return [3.03 * Math.cos(f), g + HD - 1.06 + 3.03 * Math.sin(f)]; }); S.torna("bycKubbe", C, L, cep ? 36 : 72, R.kubbe, 3, 0.5);
  }
  function cevre() {
    // Ağaçsız höyük üstü: çıplak toprak, beton yürüyüş yolu, kuru ot
    const h0 = (x, y) => yerK(x, y, S.ham(x, y)), G = (a, b, z = 0) => { const p = P(a, b); return [...p, h0(...p) + z]; }, N = cep ? 26 : 52, Rg = 21, kr = (i, j) => { const f = (i / N) * 2 * PI, q = (j / 12) ** 1.2 * Rg * (1 + 0.1 * Math.sin(f * 3 + 1) + 0.06 * Math.sin(f * 7)), a = Math.sin(f) * q, b = Math.cos(f) * q; return G(a, b, 0.07 - 0.16 * (j / 12) ** 8); };
    for (let i = 0; i < N; i++) for (let j = 1; j <= 12; j++) { const p = [kr(i, j - 1), kr(i + 1, j - 1), kr(i + 1, j), kr(i, j)]; Y("Toprak").dort(p[0], p[3], p[2], p[1], [p[0], p[3], p[2], p[1]].flatMap((q) => [q[0] / 4, q[1] / 4]), kar(R.toprak[0], 0.97 + 0.05 * Math.sin(i * 1.3 + j))); }
    const yol = [[-15, 19.5], [-10.5, 14.8], [-7, 11], [-4.4, 7.9], [-2.6, 5.7], [-0.2, 4.85], [3.6, 4.75]], w = 0.75, yn = yol.map((p, i) => { const a = yol[Math.max(0, i - 1)], b = yol[Math.min(yol.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; }), yp = (i, s, z) => G(yol[i][0] + yn[i][0] * s, yol[i][1] + yn[i][1] * s, z); let uz = 0;
    for (let i = 1; i < yol.length; i++) { const l = Math.hypot(yol[i][0] - yol[i - 1][0], yol[i][1] - yol[i - 1][1]) / 4, v = [0, uz, 0.38, uz, 0.38, uz + l, 0, uz + l]; Y("Duz").dort(yp(i - 1, -w, 0.12), yp(i - 1, w, 0.12), yp(i, w, 0.12), yp(i, -w, 0.12), v, R.yol); for (const s of [-1, 1]) { const q = [[w, 0.05], [w, 0.145], [w + 0.07, 0.145], [w + 0.07, 0]]; for (let j = 1; j < 4; j++) { const k = [yp(i - 1, s * q[j - 1][0], q[j - 1][1]), yp(i, s * q[j - 1][0], q[j - 1][1]), yp(i, s * q[j][0], q[j][1]), yp(i - 1, s * q[j][0], q[j][1])]; Y("Duz").dort(...(s < 0 ? k : k.reverse()), [0, 0, 0.5, 0, 0.5, 0.03, 0, 0.03], R.kenar); } } uz += l; }
    // Bilgi levhası ve direk
    { const q = [-8.4, 7.4], v = [Math.cos(0.5), Math.sin(0.5)], X = (u, h, d = 0) => { const p = G(q[0] + v[0] * u + v[1] * d, q[1] - v[1] * u + v[0] * d); return [p[0], p[1], h0(...P(...q)) + h]; }; cubuk(S, "bycDuz", X(0, 0), X(0, 1.0), 0.05, R.kenar, 8); kutu("bycDuz", X, 0, 0.85, 0.66, 0.8, -0.03, 0.03, R.pano); const d = G(6.6, 6.4); cubuk(S, "bycDuz", d, [d[0], d[1], d[2] + 1.35], 0.05, R.kenar, 8); }
    // Sağ arkadaki kazı kalıntısı: dağınık taş sıraları
    for (let i = 0; i < (cep ? 45 : 130); i++) { const f = r(), sira = r() < 0.55, a = sira ? 5.6 + f * 6 : 5.4 + r() * 6.5, b = sira ? -1.2 - f * 2.6 + r() * 0.5 : -4.8 + r() * 4.4, p = P(a, b), s = 0.18 + r() * 0.34; S.kutu("bycTas", p, [Math.cos(r() * 3), Math.sin(r() * 3)], h0(...p) - 0.08, s * 1.3, s, s * (0.5 + r() * 0.6) + (sira ? 0.14 * ((r() * 3) | 0) : 0), kar(sec(R.blok), 0.95 + r() * 0.25), 0.8); }
    const nerede = (a, b) => sek(a, b) > A + 1.3 && !yol.some((p, i) => { if (!i) return false; const q = yol[i - 1], d = [p[0] - q[0], p[1] - q[1]], s = Math.max(0, Math.min(1, ((a - q[0]) * d[0] + (b - q[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2))); return Math.hypot(a - q[0] - d[0] * s, b - q[1] - d[1] * s) < 1.15; });
    for (let i = 0; i < (cep ? 260 : 1100); i++) { const f = r() * 2 * PI, q = 8 + Math.sqrt(r()) * 19, a = Math.sin(f) * q, b = Math.cos(f) * q; if (q < 13 && r() < 0.8) continue; if (!nerede(a, b)) continue; const yb = r() < 0.12; ot(Y("Ot"), G(a, b, 0.05), 0.12 + r() * (yb ? 0.16 : 0.34), r, yb ? R.yesil : R.kuru, cep ? 4 : 6); }
    for (let i = 0; i < (cep ? 24 : 70); i++) { const a = -9 + r() * 18, b = 5 + r() * 11; if (!nerede(a, b)) continue; for (let j = 0; j < 3; j++) ot(Y("Ot"), G(a + r() * 0.3, b + r() * 0.3, 0.06), 0.08 + r() * 0.14, r, R.yesil, 4); } for (let i = 0; i < (cep ? 40 : 160); i++) { const a = -10 + r() * 20, b = -8 + r() * 23, p = P(a, b), s = 0.03 + r() * r() * 0.14; if (nerede(a, b)) S.kutu("bycTas", p, [Math.cos(i), Math.sin(i)], h0(...p) + 0.04, s * 1.4, s, s * 0.7, kar(sec(R.blok), 1.1), 0.85); }
  }
  o.yap = () => { aralikAc(S, o, (x, y) => Math.hypot(x, y) < 24); ayikla(S, o, (x, y) => Math.hypot(x, y) > 95); govde(); cevre(); icKur(S, o, T); };
  return o;
}
