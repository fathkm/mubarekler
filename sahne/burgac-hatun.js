// BURGAÇ HATUN TÜRBESİ (Tokat, Ali Paşa Camii'nin doğusu): bugünkü zeminden aşağıda kalan altıgen kümbet, taş istinat duvarlı iniş yolu, yeşil çelik koruma çatısı.
// Dayanak: Dosseman'ın Commons'taki dört fotoğrafı (biri kazı sırasında, üçü 2026), OpenStreetMap'teki koruma çatısı sınırı.
// Fotoğrafta iniş yolunun sağ ucunda duran çelik direk, açılışta türbeyi kapattığı için çizilmedi.
// Tahminler: ölçüler (kapı boyundan), çukurun derinliği (yaklaşık 3,3 m), iniş yolunun doğudan geldiği ve başındaki basamaklar. Kapının kuzeyde olduğu içteki mihrap ve sandukanın yönünden çıkarıldı.
// (x, y): doğu ve kuzey, kümbetin ortasından; h: çukurun tabanından.
import { renk } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { tasDuvar, duzM, donelM, ot } from "./uc-kumbetler-orgu.js";
import { takim, sirala } from "./tahir-zuhre-orgu.js";
import { PI, kar, aralikAc, yayF, yayN, kemerTas } from "./cimcime-ortak.js";
import { R, bzMalzeme } from "./burgac-hatun-doku.js";
import { icKur, bzCanli } from "./burgac-hatun-ic.js";

const A = 3.25, E = A / Math.sqrt(3), PA = 4.75, PE = PA / Math.sqrt(3), DP = 3.3, HS = 4.92, X1 = 8.8, X2 = 12.7;
const yum = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const alti = (x, y) => { let m = -1e9; for (let k = 0; k < 6; k++) { const a = (k * PI) / 3; m = Math.max(m, x * Math.sin(a) + y * Math.cos(a)); } return m; };
export function burgacHatun(S) {
  const kay = S.t?.kay || [0, 0], C = [-3.6 - kay[0], 1.1 - kay[1]], P = (x, y) => [C[0] + x, C[1] + y], G = S.ham(...C), g = G - DP, W = (x, y, h) => [C[0] + x, C[1] + y, g + h], r = rasgele(1402), cep = !!S.cep, ab = (x, y) => [x - C[0], y - C[1]];
  const dis = (x, y) => { const d = Math.hypot(x, y); return G + (S.ham(C[0] + x, C[1] + y) - G) * yum(7, 15, d); }, son = dis(X2 + 0.4, 0) - g, yol = (x) => (x < X1 ? 0.06 * Math.max(0, x - 5) : 0.23 + (son - 0.23) * Math.min(1, (x - X1) / (X2 - X1)));
  const altigen = (a) => Array.from({ length: 6 }, (_, k) => { const t = ((k + 0.5) * PI) / 3, q = a / Math.cos(PI / 6); return P(Math.sin(t) * q, Math.cos(t) * q); });
  const o = {
    C, g, P, W, T: P, merkez: C, yari: 8, on: [1, 0], tepe: 9.6, vakit: "ogle", engeller: [], insanOto: 0, icMerkez: C, icKat: g + 0.1, yama: { m: P(3.4, 0), y: 11 }, icMalzeme: () => bzMalzeme(S.cep), icCanli: (K, s) => bzCanli(o, S, K, s),
    yer: (x, y) => { const [a, b] = ab(x, y), q = alti(a, b); if (q < PA + 0.3) return g - 0.05; if (a > 4 && a < X2 && Math.abs(b) < 1.8) return Math.min(g + yol(a) - 0.05, dis(a, b)); return dis(a, b); },
    serbest: (x, y) => { const [a, b] = ab(x, y), q = alti(a, b); if (q < A + 0.3) return Math.abs(a) < 0.35 && b > 0 ? true : false; if (q < PA - 0.2) return true; if (a > 4 && a < X2 + 0.2) { if (Math.abs(b) < 0.7) return true; if (Math.abs(b) < 2.3) return false; } if (q < PA + 0.6) return false; return undefined; },
    dolu: [], sil: (b) => Math.hypot(b.m[0] - C[0], b.m[1] - C[1]) < 7, alan: [["cim", altigen(9.5)], ["tasZ", altigen(PA + 0.5)], ["tasZ", [P(4, -2.3), P(X2, -2.3), P(X2, 2.3), P(4, 2.3)]], ["kaldirimZ", [P(X2 - 0.1, -2.4), P(X2 + 1.6, -2.4), P(X2 + 1.6, 2.4), P(X2 - 0.1, 2.4)]]],
    agac: [["cam", ...P(8.6, 5.4), 1.15], ["cam", ...P(9.6, -6), 1.05], ["cam", ...P(1.5, 9.6), 1.2], ["cam", ...P(-4.8, 8.6), 1], ["cam", ...P(2.4, -9.8), 1.2], ["cam", ...P(-7.6, -5.8), 1.05]],
    bakis: { u: [0.998, 0.055], e: 0.25, d: 14 }, hedefKay: [0, 0], yayDar: [0, 3], yuru: [...P(8.4, 0), ...P(4.5, 0.2), ...P(2.3, 3.4), ...P(0, 3.95), ...P(0, 1.6)]
  };
  o.bakisSec = () => { Object.assign(o.bakis, globalThis.innerWidth < globalThis.innerHeight * 0.8 ? { e: 0.24, d: 17.5 } : { e: 0.25, d: 14 }); }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [W(13.6, 0.2, 4.6), W(10.6, 0, 3.1)], bak: W(0, 0, 3.6), ad: "Burgaç Hatun Türbesi", yazi: "Kümbet, Ali Paşa Camii’nin doğusundadır. Zemin yüzyıllar içinde yükselince yapı aşağıda kalmış; çevresi açılıp taş duvarlarla çevrilmiştir. Türbeye bu dar yoldan inilir." },
    { yol: [W(8.2, 0.1, 3.6), W(6.4, 0.1, 4.15)], bak: W(2.6, 0, 3.15), ad: "Taş ve tuğla", yazi: "Altı kenarlı gövde gri kesme taş ile tuğla sıralarından örülmüştür. Pencerelerin altından kırmızı taştan bir kuşak geçer. Her yüzde tuğladan bir kemer, içinde dar bir pencere vardır." },
    { yol: [W(7.6, -3.6, 5.6), W(6.4, -4.4, 6.3)], bak: W(0, 0, 5.3), ad: "Kubbe ve koruma çatısı", yazi: "Kubbenin dış örtüsü dökülmüş, tuğlası ve taşı açığa çıkmıştır. Üstündeki yeşil çelik taşıyıcılı çatı, kümbeti yağmurdan korumak için yapılmıştır." },
    { yol: [W(3.3, 3.2, 1.7), W(2.15, 4.3, 1.7)], bak: W(0.05, 3.2, 1.3), ad: "Kapı", yazi: "Kitabesi bulunmadığı için yapım yılı bilinmez; çoğunlukla 14. yüzyıla tarihlenir. Halk arasında Bîbî Hatun Türbesi adıyla da anılır." },
    { yol: [W(0.05, 3.2, 1.7), W(0.9, 1.5, 1.75)], bak: W(-0.5, -1.1, 1.15), ad: "Türbenin içi", yazi: "İçerisi beyaz sıvalı, tuğla döşemeli sade bir odadır. Alt sırada sivri bir mihrap nişi, üstte dar pencereler görülür. Duvarların eteğindeki lekeler nemdendir." },
    { yol: [W(1.35, 0.95, 1.65), W(1.55, 0.2, 1.6)], bak: W(-0.2, -0.05, 0.75), ad: "Huzurda", yazi: "Burgaç Hatun’un kim olduğu, ne zaman yaşadığı kesin olarak bilinmiyor. Sandukası yeşil örtülerle kaplıdır. Burada sessizce Fâtiha okunur." }
  ];
  o.insan = () => [[...P(-1.2, 4.2), g, P(0, 3), "bagli", "hanim"]];
  const T = takim(S, "bz", { r, L: R.tugla, dz: R.derz }), { Y, sec, pano, yanlar, kutu, moloz } = T, D4 = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]], yuz = (k, a = A) => duzM(C, (k * PI) / 3, a, g);
  const kir = (u, h) => (1 - 0.22 * Math.exp(-h / 0.5)) * (0.97 + 0.07 * Math.sin(u * 2.1 + h) * Math.sin(h * 1.7));
  function govde() {
    const SV = 0.07, W0 = 0.95, HK = 0.95, YK = 3.12, e = 0.29;
    for (let k = 0; k < 6; k++) { const M = yuz(k), kd = k === 0, fo = yayF(W0 + e, HK + e, YK, SV), D = [{ u0: -W0 - e, u1: W0 + e, alt: YK, ust: fo }, ...(kd ? [{ u0: -0.6, u1: 0.6, alt: -1, ust: () => 2.22 }] : [])], U = () => [-E, E];
      const tas = (h0, h1, K, s, o2 = {}) => tasDuvar(Y("Tas"), M, sirala(h0, h1, s), U, { r, en: [0.42, 0.85], g: 0.006, gu: 0.005, dd: 0.013, delik: D, derz: R.derz, kal: () => (r() - 0.5) * 0.02, renk: (_, z, u, h) => kar(sec(K, z), (0.88 + z() * 0.2) * kir(u, h)), ...o2 }), tug = (h0, h1) => tasDuvar(Y("Tugla"), M, sirala(h0, h1, cep ? 0.15 : 0.075), U, { r, en: cep ? [0.5, 0.9] : [0.22, 0.36], g: 0.012, gu: 0.006, dd: 0.016, delik: D, derz: R.derz, kal: () => (r() - 0.5) * 0.024, renk: (_, z, u, h) => kar(sec(R.tugla, z), (0.82 + z() * 0.3) * kir(u, h)) });
      tas(-0.2, 0.8, R.koyu, 0.26, { en: [0.3, 0.6], g: 0.014, gu: 0.012, kal: () => (r() - 0.3) * 0.05 }); tas(0.8, 1.04, R.gri, 0.24); tug(1.04, 1.28); tas(1.28, 2.72, R.gri, 0.36); tas(2.72, 3.1, R.kizil, 0.38, { en: [0.35, 0.8] }); tug(3.1, 3.4); tas(3.4, 4.08, R.gri, 0.34); tug(4.08, 4.36); tas(4.36, 4.66, R.gri, 0.3); tug(4.66, HS);
      // Kemer: iki sıra tuğla, içinde geri çekik taş yüz ve mazgal pencere
      const N = (u, h, d = 0) => M(u, h, d - 0.09), pf = yayF(0.15, 0.12, 3.78, 0.1), ic = yayF(W0, HK, YK, SV); tasDuvar(Y("Tas"), N, sirala(YK, YK + HK, 0.32), (h) => { let w = W0; while (w > 0.02 && ic(w) < h) w -= 0.01; return [-w, w]; }, { r, en: [0.3, 0.6], g: 0.005, dd: 0.012, delik: [{ u0: -0.15, u1: 0.15, alt: 3.26, ust: pf }], derz: R.derz, renk: (_, z) => kar(sec(R.gri, z), 0.88 + z() * 0.16) });
      { const q = (d) => yayN(W0 + d, HK + d, YK, SV, 48); kemerTas(Y("Tugla"), M, q(0), q(0.2), cep ? 25 : 45, 0.02, () => kar(sec(R.tugla), 0.85 + r() * 0.25), { dd: 0.018, bos: 0.007, derz: R.derz }); kemerTas(Y("Tugla"), M, q(0.21), q(0.29), 15, 0.035, () => kar(sec(R.soluk), 0.85 + r() * 0.2), { dd: 0.02, bos: 0.006, derz: R.derz }); } yanlar("bzDuz", M, [[-W0, YK], ...yayN(W0, HK, YK, SV, 28), [W0, YK], [-W0, YK]], 0.01, -0.09, kar(R.derz, 0.75));
      yanlar("bzDuz", N, [[-0.15, 3.26], ...yayN(0.15, 0.12, 3.78, 0.1, 10), [0.15, 3.26], [-0.15, 3.26]], 0, -0.3, kar(R.gri[1], 0.6)); pano("bzCam", N, [[-0.15, 3.26], [0.15, 3.26], ...yayN(0.15, 0.12, 3.78, 0.1, 10).reverse()], -0.29);
      if (kd) { pano("bzDuz", M, D4(-0.6, 0.6, 0, 2.22), 0.03, R.gri[2], undefined, [D4(-0.425, 0.425, 0.02, 2.0)]); yanlar("bzDuz", M, [[-0.6, 0], [-0.6, 2.22], [0.6, 2.22], [0.6, 0]], 0.03, -0.02, kar(R.gri[1], 0.7)); yanlar("bzDuz", M, [[-0.425, 0.02], [-0.425, 2.0], [0.425, 2.0], [0.425, 0.02]], 0.03, -0.75, kar(R.gri[2], 0.9)); kutu("bzDuz", M, 0, -0.1, 0.85, 0.18, -0.76, 0.12, R.beton[0]); { const q = (a, b, c, d, z, k) => pano("bzKapi", M, D4(a, b, c, d), z, kar(R.kapi, k)); q(-0.425, 0.425, 0.08, 2.0, -0.32, 0.8); for (const s of [-1, 1]) for (const [c, d] of [[0.2, 0.85], [0.98, 1.88]]) q(Math.min(s * 0.04, s * 0.38), Math.max(s * 0.04, s * 0.38), c, d, -0.3, 1.02); } } }
    // Omuz: altıgenden yuvarlağa geçen dökük taşlar
    const n = 60; for (let i = 0; i < n; i++) { const f = (v) => { const t = (v / n) * 2 * PI, q = ((t % (PI / 3)) + PI / 3) % (PI / 3), z = (A + 0.02) / Math.cos(Math.min(q, PI / 3 - q)); return [Math.sin(t), Math.cos(t), z]; }, a = f(i), b = f(i + 1), z1 = 5.06 + r() * 0.05; Y("Tas").dort(W(b[0] * b[2], b[1] * b[2], HS), W(a[0] * a[2], a[1] * a[2], HS), W(a[0] * 3.06, a[1] * 3.06, z1), W(b[0] * 3.06, b[1] * 3.06, z1), [i * 0.1, 0, i * 0.1 + 0.09, 0, i * 0.1 + 0.09, 0.15, i * 0.1, 0.15], kar(sec(R.soluk), 0.8 + r() * 0.2)); }
    // Dökük kubbe: tuğla ağırlıklı, aralarda taş; yüzeyi düzgün değil
    const KT = R.tugla.map((c) => c.map((v, i) => v * 0.55 + R.soluk[1][i] * 0.4)), M = donelM(C, [[3.12, 4.95], [3.14, 5.4], [3.03, 5.9], [2.76, 6.4], [2.3, 6.86], [1.65, 7.22], [0.86, 7.46], [0.03, 7.53]], g), s = cep ? 0.17 : 0.088, m = Math.round(M.boy / s); for (let j = 0; j < m; j++) { const h0 = (j * M.boy) / m, h1 = ((j + 1) * M.boy) / m, q = Math.max(0.3, M.r((h0 + h1) / 2)), tas = r() < 0.16, w = (tas ? 0.34 : 0.24) / q; tasDuvar(Y("Tugla"), M, [h0, h1], () => [0, 2 * PI], { r, en: [w * 0.7, w * 1.35], g: 0.012, gu: 0.008 / q, dd: 0.02, don: true, derz: kar(R.soluk[3], 0.8), kal: () => (r() - 0.45) * 0.05, renk: (_, z, u, h) => { const p = 0.5 + 0.5 * Math.sin(u * 3 + j * 0.13) * Math.sin(u * 1.3 + 2); return kar(tas || z() < 0.3 + 0.35 * p ? sec(R.soluk, z) : sec(KT, z), 0.72 + z() * 0.24); } }); }
    if (!cep) for (let i = 0; i < 26; i++) { const t = r() * 6.28, q = 1 + r() * 2; ot(Y("Ot"), W(Math.sin(t) * q, Math.cos(t) * q, 7.55 - 0.2 * q * q), 0.1 + r() * 0.1, r, OTL, 4); }
  }
  const OTL = ["#8b8a4a", "#a49a5c", "#76803f", "#b3a56a"].map((c) => renk(c));
  function korkuluk(a, b, z, H = 0.95) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), at = (s, h) => [a[0] + ((b[0] - a[0]) * s) / l, a[1] + ((b[1] - a[1]) * s) / l, z + h]; for (const h of [0.1, H]) cubuk(S, "bzDemir", at(0, h), at(l, h), 0.024, R.yesil, 5); const n = Math.round(l / (cep ? 0.24 : 0.13)); for (let i = 0; i <= n; i++) { const s = (i * l) / n, d = i % 12 === 0; cubuk(S, "bzDemir", at(s, d ? -0.05 : 0.1), at(s, d ? H + 0.06 : H), d ? 0.035 : 0.009, d ? R.yesilK : R.yesil, d ? 6 : 4); } }
  function cukur() {
    const top = DP + 0.32, mol = (M, h0, h1, u0, u1) => moloz(M, h0, h1, u0, u1, R.moloz, R.harc, { boy: cep ? [0.3, 0.42] : [0.2, 0.36], en: cep ? [0.35, 0.7] : [0.2, 0.52], ton: (u, h) => 0.88 + 0.12 * Math.min(1, h / 1.5) });
    // Altıgen çukurun duvarları; doğu köşesi yola açılır
    for (let k = 0; k < 6; k++) { const az = (k * PI) / 3, n = [Math.sin(az), Math.cos(az)], cut = 1.9, sol = k === 1 ? [-PE, PE - cut] : k === 2 ? [-PE + cut, PE] : [-PE, PE], M = duzM(P(n[0] * PA, n[1] * PA), az + PI, 0, g), q = k === 1 ? [-(PE - cut), PE] : k === 2 ? [-PE, PE - cut] : sol, U = k === 1 ? [-PE + 0, PE - cut] : k === 2 ? [-PE + cut, PE] : [-PE, PE]; void q;
      // duzM'de u, çukurun içinden bakana göre sağdır: kuzeydoğu yüzünde doğu köşesi sağda, güneydoğu yüzünde soldadır
      mol(M, -0.1, top, ...U); const c = (U[0] + U[1]) / 2, l = U[1] - U[0]; kutu("bzDuz", M, c, top, l + 0.24, 0.1, -0.42, 0.05, sec(R.beton)); const p = M(U[0], 0, -0.2), s = M(U[1], 0, -0.2); korkuluk(p, s, g + top + 0.1); }
    // İniş yolu: alçak set, üstünde ikinci duvar
    for (const s of [-1, 1]) { const x0 = 4.96, x3 = 4.53, l = X2 - x0, L3 = X2 - x3, M = duzM(P((x0 + X2) / 2, s * 0.9), s > 0 ? PI : 0, 0, g), N = duzM(P((x3 + X2) / 2, s * 1.65), s > 0 ? PI : 0, 0, g), us = 1.15; mol(M, -0.1, us, -l / 2, l / 2); kutu("bzDuz", M, 0, us, l + 0.06, 0.09, -0.78, 0.04, R.beton[0]); mol(N, us, top, -L3 / 2, L3 / 2); kutu("bzDuz", N, 0, top, L3 + 0.1, 0.1, -0.42, 0.05, R.beton[1]); korkuluk(P(x3, s * 1.85), P(X2, s * 1.85), g + top + 0.1); const B = duzM(P(x0, s * 1.3), -PI / 2, 0, g); mol(B, -0.1, us, -0.42, 0.42);
      const Q = duzM(P(X2, s * 1.85), PI / 2, 0, g); mol(Q, son - 0.4, top, -0.22, 0.22); if (!cep) for (let i = 0; i < 60; i++) { const a = x0 + r() * l, b = s * (0.95 + r() * 0.65); cubuk(S, "bzOt", W(a, b, us + 0.095), W(a + (r() - 0.5) * 0.14, b + (r() - 0.5) * 0.14, us + 0.1), 0.004, renk("#8a6a44"), 3); } }
    // Döşeme: koyu karolar; yolun başında basamaklar
    const kr = 0.4, dz = (x, y, h, w = kr, b = kr) => { const e = 0.006, c = kar(sec(R.karo), 0.9 + r() * 0.2); Y("Tas").dort(W(x + e, y + e, h), W(x + w - e, y + e, h), W(x + w - e, y + b - e, h), W(x + e, y + b - e, h), [r(), 0, r() * 0.01 + 0.1, 0, 0.1, 0.1, 0, 0.1], c); };
    pano("bzDuz", (a, b, h) => W(a, b, h), altigen(PA + 0.05).map((q) => ab(...q)), 0.0, R.karoD); for (let i = -14; i < 14; i++) for (let j = -14; j < 14; j++) { const x = i * kr, y = j * kr, q = alti(x + kr / 2, y + kr / 2); if (q > A - 0.2 && q < PA + 0.1) dz(x, y, 0.008); }
    for (let x = 4.8; x < X1; x += kr) { Y("Duz").dort(W(x, -0.95, yol(x)), W(x + kr, -0.95, yol(x + kr)), W(x + kr, 0.95, yol(x + kr)), W(x, 0.95, yol(x)), [0, 0, 0.1, 0, 0.1, 0.4, 0, 0.4], R.karoD); for (let j = -2; j < 3; j++) { const a = Math.max(-0.95, j * kr - 0.2 + 0.0), b = Math.min(0.95, a + kr), e = 0.006, c = kar(sec(R.karo), 0.9 + r() * 0.2); Y("Tas").dort(W(x + e, a + e, yol(x) + 0.008), W(x + kr - e, a + e, yol(x + kr) + 0.008), W(x + kr - e, b - e, yol(x + kr) + 0.008), W(x + e, b - e, yol(x) + 0.008), [r(), 0, 0.1, 0, 0.1, 0.1, 0, 0.1], c); } }
    const n = Math.max(3, Math.round((son - 0.23) / 0.17)), bs = (X2 - X1) / n; for (let i = 0; i < n; i++) { const h = 0.23 + ((son - 0.23) * (i + 1)) / n; S.kutu("bzTas", P(X1 + (i + 0.5) * bs + 0.02, 0), [1, 0], g + h - 0.5, bs + 0.04, 1.86, 0.5, kar(R.beton[i % 2], 0.85), 0.7); }
    { const m = P(5.2, 0); S.kutu("bzDemir", m, [0, 1], g + 0.012, 0.86, 0.14, 0.012, [0.06, 0.06, 0.06]); }
    // Geçidin ucundaki çapraz korkuluk
    { const x = 4.62, z = 2.9, a = (y, h) => W(x, y, z + h); for (const h of [0, 0.5]) cubuk(S, "bzDemir", a(-1.65, h), a(1.65, h), 0.03, R.yesil, 6); for (let i = 0; i < 8; i++) { const y0 = -1.65 + i * 0.4125, y1 = y0 + 0.4125; cubuk(S, "bzDemir", a(y0, i % 2 ? 0.5 : 0), a(y1, i % 2 ? 0 : 0.5), 0.016, R.yesil, 5); cubuk(S, "bzDemir", a(y0, i % 2 ? 0 : 0.5), a(y1, i % 2 ? 0.5 : 0), 0.016, R.yesil, 5); cubuk(S, "bzDemir", a(y0, 0), a(y0, 0.5), 0.02, R.yesil, 5); } }
  }
  // Koruma çatısı: yeşil direkler, tepesindeki düğümden açılan kafes, yarı saydam örtü
  function cati() {
    const n = [Math.sin(PI / 3), Math.cos(PI / 3)], t = [-n[1], n[0]], K = (a, b, h) => W(n[0] * a + t[0] * b, n[1] * a + t[1] * b, h), Hh = 6.1, z0 = 8.25, z1 = 9.45, zz = (a, b) => z1 - ((z1 - z0) * Math.max(Math.abs(a), Math.abs(b))) / Hh, c = (p, q, k = 0.035, r0 = R.yesil) => cubuk(S, "bzDemir", p, q, k, r0, 6), at = (a, b, d = 0) => K(a, b, zz(a, b) + d);
    for (const [a, b] of [[1, 1], [1, -1], [-1, -1], [-1, 1]]) { const p = K(a * 5.2, b * 5.2, 0), y = S.h(p[0], p[1]); c([p[0], p[1], y - 0.2], K(a * 5.2, b * 5.2, zz(5.2, 5.2) - 0.1), 0.1, R.yesil); S.kutu("bzDuz", [p[0], p[1]], n, y - 0.2, 0.5, 0.5, 0.32, R.beton[0]); }
    const G4 = [-6.1, -4.07, -2.03, 0, 2.03, 4.07, 6.1]; for (const v of G4) for (let i = 1; i < 7; i++) { c(at(v, G4[i - 1]), at(v, G4[i])); c(at(G4[i - 1], v), at(G4[i], v)); }
    // alt kafes: düğüm noktaları örtünün 0,75 m altında, çaprazlarla bağlı
    const alt = (a, b) => K(a, b, zz(a, b) - 0.72 - (a === 0 && b === 0 ? 0.35 : 0)), Q = [-4.07, -2.03, 0, 2.03, 4.07]; c(alt(0, 0), at(0, 0), 0.05); for (const a of [-4.07, 0, 4.07]) for (const b of [-4.07, 0, 4.07]) { if (a || b) { c(alt(0, 0), alt(a, b), 0.045); c(alt(0, 0), at(a / 2, b / 2), 0.03); for (const [i, j] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { const x = a + i * 2.03, y = b + j * 2.03; c(alt(a, b), at(x, y), 0.026); } } } for (const s of [-4.07, 4.07]) { c(alt(s, -4.07), alt(s, 0)); c(alt(s, 0), alt(s, 4.07)); c(alt(-4.07, s), alt(0, s)); c(alt(0, s), alt(4.07, s)); } void Q;
    { const q = alt(0, 0); S.torna("bzDemir", [q[0], q[1]], [[0.02, q[2] - 0.16], [0.13, q[2] - 0.1], [0.16, q[2]], [0.13, q[2] + 0.1], [0.05, q[2] + 0.3]], 12, R.yesilK); }
    const Yc = S.b("sacakCamBz"), k = (a, b) => at(a, b, 0.06); for (const [a, b] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) { const m = 6; for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) { const f = (u, v) => { const R0 = (Hh + 0.2) * u, w = R0 * (-1 + 2 * v); return a ? k(a * R0, a * w) : k(-b * w, b * R0); }; Yc.dort(f(i / m, j / m), f((i + 1) / m, j / m), f((i + 1) / m, (j + 1) / m), f(i / m, (j + 1) / m), [0, 0, 1, 0, 1, 1, 0, 1], kar(R.sac, 0.9 + ((i + j) % 2) * 0.08)); } }
  }
  function yesillik() { if (cep) return; for (let i = 0; i < 420; i++) { const t = r() * 6.28, q = 5.8 + r() * 5, x = Math.sin(t) * q, y = Math.cos(t) * q; if (alti(x, y) < 5.4 || (x > 0 && Math.abs(y) < 2.3)) continue; ot(Y("Ot"), W(x, y, dis(x, y) - g), 0.07 + r() * 0.14, r, OTL, 5); } }
  o.yap = () => { aralikAc(S, o, (x, y) => { const [a, b] = ab(x, y); return Math.hypot(a, b) < 9 || (a > 0 && a < 21 && Math.abs(b) < 4.5); }); govde(); cukur(); cati(); yesillik(); icKur(S, o, T, r); };
  return o;
}

