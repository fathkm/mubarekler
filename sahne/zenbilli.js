// ZENBİLLİ ALİ EFENDİ HAZİRESİ (Zeyrek): kabir, sıbyan mektebinin yanındaki duvarla çevrili, üstü açık haziredir; kubbeli yapı mekteptir, türbe değildir.
// Dayanak: Canercangul'un Commons'taki fotoğrafı (güneydoğu ve kuzeydoğu yüzler). Mektebin yeri OpenStreetMap'teki kubbe çemberinden, ölçüler fotoğrafın perspektifinden hesaplandı.
// Tahminler: arka yüzler, avlunun içi (fotoğrafta yalnız pencere aralığından mermer taşlar seçiliyor), kabrin avludaki yeri. Avlunun kapısı fotoğrafta görünmediği için çizilmedi.
// Yerel eksen: a sokağa bakan yüzde bakanın sağına (kuzeydoğu), b sokağa doğru (güneydoğu); (0, 0) mektebin ortası.
import { yum } from "./bursa-ortak.js";
import { rasgele } from "./dokular.js";
import { cokgenP } from "./yapi.js";
import { duzM, ot } from "./uc-kumbetler-orgu.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { sivF, sivN, kemerTas } from "./ahmed-gazi-becin-ortak.js";
import { ayikla, dikTas } from "./fatma-hanim-ortak.js";
import { PI, kar, aralikAc } from "./cimcime-ortak.js";
import { orgu, dik, kemB, eskime, silmeCok, testere, lokma, kubbe, kemerDolgu } from "./surici-orgu.js";
import { zeMalzeme, R } from "./zenbilli-doku.js";

const AZ = (153 * PI) / 180, A = 4.65, U1 = 9.8, HH = 4.3, HM = 5.85, T0 = 4.24, HT = 6.7, HK = 8.2; // HH hazire duvarı, HM mektep, HT köşe kademesi, HK kasnak
const D4 = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]];
export function zenbilliAliEfendi(S) {
  const n = [Math.sin(AZ), Math.cos(AZ)], t = [-n[1], n[0]], C = [2.3, 0.7 - (S.t?.kay?.[1] ?? 8)], P = (a, b) => [C[0] + t[0] * a + n[0] * b, C[1] + t[1] * a + n[1] * b], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * t[0] + Y * t[1], X * n[0] + Y * n[1]]; };
  const g = S.ham(...P(5, 5)), W = (a, b, h) => [...P(a, b), g + h], r = rasgele(1526), cep = !!S.cep, Q = (a0, a1, b0, b1) => [P(a0, b0), P(a1, b0), P(a1, b1), P(a0, b1)], M0 = P(2.6, 0);
  const o = {
    C, g, P, W, T: P, merkez: M0, yari: 8, on: n, tepe: 11, vakit: "ogle", hedefKay: [0, 0], engeller: [], insanOto: 0, icKat: g, yama: { m: P(3, 2), y: 17 }, icMalzeme: () => zeMalzeme(S.cep),
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, -5 - a, a - 13), Math.max(0, -5 - b, b - 9)), z = g - 0.05; return z + (h - z) * yum(0, 9, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (a > -5 && a < U1 + 0.3 && b > -5 && b < 5) return false; if (a > -0.2 && a < U1 + 0.3 && b > 0 && b < 5.9) return false; return undefined; },
    dolu: [Q(-A, U1, -A, A)], sil: (b) => { const [a, c] = ab(...b.m); return a > -4.6 && a < 11 && c > -6 && c < 6; },
    alan: [["asfalt", Q(-6, 11.5, 5.2, 11)], ["tasZ", Q(10.3, 15, -9, 9)], ["cim", Q(-6, 10.3, 4.6, 6.6)], ["cim", Q(-5, 10, -12, -4.6)]], agac: [["servi", ...P(8.6, -9.6), 0.95], ["servi", ...P(11, -11), 1.05], ["servi", ...P(6.4, -10.8), 0.85]],
    yayDar: [-14, 5], bakis: { u: n, e: 0.1, d: 17 }, yuru: [...P(14, 8), ...P(3, 9)]
  };
  o.bakisSec = () => { const dikey = globalThis.innerWidth < globalThis.innerHeight * 0.8, f = (110 * PI) / 180; Object.assign(o.bakis, { u: [Math.sin(f), Math.cos(f)], e: 0.12, d: dikey ? 26 : 18.5 }); }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [W(15.5, 9.5, 1.8), W(13, 8.6, 1.75)], bak: W(6, 2, 3), ad: "Zenbilli Ali Efendi Haziresi", yazi: "Şeyhülislâm Zenbilli Ali Efendi’nin kabri, bu duvarın ardındaki üstü açık hazirededir. Kabrin üzerinde kubbe yoktur." },
    { yol: [W(6, 10.5, 1.8), W(0.5, 11.5, 1.9)], bak: W(0, 0, 4.4), ad: "Sıbyan mektebi", yazi: "Kubbeli yapı türbe değil, onun yaptırdığı kabul edilen küçük mekteptir. Kare gövdesi taştandır; üstünde sekizgen kasnak ve kurşun kubbe vardır." },
    { yol: [W(7, 9.2, 1.75), W(8, 7.5, 1.8)], bak: W(8, 4.6, 2.3), ad: "Sokağa bakan pencereler", yazi: "Mermer çerçeveli iki pencere hazireye açılır. Yanlarındaki levhalar burada kimin yattığını bildirir." },
    { yol: [W(10.6, 7, 1.8), W(13.2, 2.4, 1.8), W(12.4, 0.6, 1.9)], bak: W(7.6, 0.2, 1.55), ad: "Pencereden kabre bakış", yazi: "Kabir açık havadadır, yanında ailesinden kabirler bulunur. İçeriden çekilmiş bir fotoğraf bulunamadı; taşların biçimi ve yeri modelde yaklaşıktır. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  const T = takim(S, "ze", { r, L: R.tugla, dz: R.harc }), { Y, sec, pano, yanlar, kutu, kemer } = T, yz = (k, d) => duzM(C, AZ + (k * PI) / 2, d, g), BO = cep ? { boy: [0.2, 0.28], en: [0.3, 0.62] } : { boy: [0.125, 0.18], en: [0.17, 0.4] }, KB = cep ? { boy: [0.26, 0.36], en: [0.5, 0.9] } : { boy: [0.17, 0.25], en: [0.28, 0.6] };
  const or = (M, u0, u1, h0, h1, delik = [], ek = {}) => orgu(Y("Tas"), Y("Harc"), M, { u0, u1, h0, h1, g: 0.006, kose: 0.013, oyn: 0.005, pah: 0.009, ince: !cep, kal: [-0.002, 0.014], K: R.tas, harc: R.harc, ara: 0.2, delik, r, ...BO, ...ek });
  // Mermer söveli, lokma parmaklıklı pencere; ic: iç yüzün derinliği (açık havaya bakan duvarda), yoksa koyu cam
  function pencere(M, x, w, y0, y1, { s = 0.17, ust = 0.24, alt = 0.2, ic = 0, dd = 0.03 } = {}) {
    const c = () => kar(sec(R.sove), 0.96 + r() * 0.05), e0 = -0.3; for (const e of [-1, 1]) kutu("zeDuz", M, x + e * (w + s / 2), y0, s, y1 - y0, e0, dd, c()); kutu("zeDuz", M, x, y1, 2 * (w + s) + 0.02, ust, e0, dd + 0.006, c()); kutu("zeDuz", M, x, y0 - alt, 2 * (w + s) + 0.02, alt, e0, dd + 0.004, c());
    if (ic) yanlar("zeDuz", M, [[x - w, y0], [x + w, y0], [x + w, y1], [x - w, y1], [x - w, y0]], e0, -ic, kar(R.harp, 0.9)); else pano("zeCam", M, D4(x - w, x + w, y0, y1), -0.28); lokma(S, "zeBoya", M, x - w, x + w, y0, y1, -0.07, R.demir);
  }
  function hazire() {
    const E = eskime(r, { H: HH, ak: 0.3, nem: 0.26, leke: 0.09 }), DU = 0.62, wn = [[6.15, 0.5, 1.38, 3.05], [8.0, 0.52, 1.38, 3.12]], cv = 0.17, dl = wn.flatMap(([x, w, a, b]) => [dik(x, w + cv, a - 0.2, b + 0.24)]);
    const G = yz(0, A), K = duzM(C, AZ - PI / 2, U1, g), KW = [-0.35, 0.5, 1.32, 2.7]; or(G, A - 0.02, U1, -0.6, HH, dl, { ton: E }); wn.forEach(([x, w, a, b]) => { pencere(G, x, w, a, b, { ic: DU }); kutu("zeTas", G, x + 0.05, b + 0.24, 2 * w + 0.62, 0.1, -0.05, 0.012, kar(R.lento, 1.02)); });
    const [kx, kw, k0, k1] = KW, ya = k1 + 0.3, KH = 0.82, kW = 0.56, kf = sivF(kW + 0.22, KH + 0.2), E2 = eskime(r, { H: HH, ak: 0.3, nem: 0.26, leke: 0.09 }); or(K, -A, A, -0.6, HH, [dik(kx, kw, k0, k1), dik(kx, kw + 0.2, k1, ya), kemB(kx, kW + 0.21, ya, ya, KH + 0.18, kf)], { ton: E2 });
    kutu("zeTas", K, kx, k1, 2 * kw + 0.4, 0.3, -DU, 0.012, R.lento); yanlar("zeTas", K, [[kx - kw, k0], [kx + kw, k0], [kx + kw, k1], [kx - kw, k1], [kx - kw, k0]], 0, -DU, kar(R.harp, 0.95)); lokma(S, "zeBoya", K, kx - kw, kx + kw, k0, k1, -0.16, R.demir);
    { const F = sivN(kW, KH - 0.06, ya, 24, kx); pano("zeHarc", K, F, -0.03, kar(R.harc, 0.95)); if (!cep) orgu(Y("Tugla"), Y("Harc"), K, { u0: kx - kW, u1: kx + kW, h0: ya, h1: ya + KH - 0.08, boy: [0.042, 0.05], en: [0.18, 0.26], g: 0.004, kose: 0.006, oyn: 0.002, kal: [-0.02, -0.014], dip: -0.03, K: R.tugla, harc: R.harc, r, delik: [-1, 1].map((s) => ({ h0: ya, h1: ya + KH, w: (h) => { const f = kemB(kx, kW, ya, ya, KH - 0.08, sivF(kW, KH - 0.08)).w(h); return s < 0 ? [kx - 9, f[0]] : [f[1], kx + 9]; } })) });
      kemerDolgu(T, "zeHarc", K, kx, kW, KH - 0.06, ya, 0.23, kar(R.harc, 0.95), -0.008, 0.2); kemerTas(Y("Tugla"), K, kW, KH - 0.06, ya, 0.23, 0.006, cep ? 14 : 25, () => kar(sec(R.tugla), 0.9 + r() * 0.2), { x: kx }); }
    // Arka ve iç yüzler
    const N = yz(2, A); or(N, -U1, -A, -0.6, HH, [], KB);
    const gi = duzM(C, AZ + PI, -(A - DU), g), ki = duzM(C, AZ + PI / 2, -(U1 - DU), g), ni = duzM(C, AZ, -(A - DU), g); or(gi, -(U1 - DU), -A, -0.3, HH, wn.map(([x, w, a, b]) => dik(-x, w, a, b)), KB); or(ki, -(A - DU), A - DU, -0.3, HH, [dik(-kx, kw, k0, k1)], KB); or(ni, A, U1 - DU, -0.3, HH, [], KB);
    // İki sıra testere dişi tuğla ve taş harpuşta
    const HP = [[0, 0.1, 0.02], [0.1, 0.2, 0.12]], ka = kar(R.harp, 1); for (const [M, a, b, s0, s1] of [[G, A, U1, 0, 1], [K, -A, A, 1, 1], [N, -U1, -A, 1, 0]]) { for (const [h, d1, d0] of HP) testere(T, M, a - s0 * d1, b + s1 * d1, HH + h, { d0, d1, K: R.tuglaK }); const z = HH + 0.2; for (let u = a - s0 * 0.28; u < b + s1 * 0.28 - 0.05;) { const L = Math.min(b + s1 * 0.28 - u, 0.7 + r() * 0.5), c = kar(ka, 0.86 + r() * 0.2); kutu("zeTas", M, u + L / 2, z, L - 0.012, 0.13 + r() * 0.012, -DU - 0.1, 0.27 + r() * 0.015, c); u += L; } }
    // Levhalar
    const lev = (ad, x, w, a, b, d = 0.03) => { pano(ad, G, D4(x - w, x + w, a, b), d, [1, 1, 1], (u, h) => [(u - x + w) / (2 * w), (h - a) / (b - a)]); yanlar("zeDuz", G, [...D4(x - w, x + w, a, b), [x - w, a]], d, 0, R.harp); }; lev("zeLevha", 9.2, 0.49, 1.62, 3.12, 0.05); lev("zeTabela", 7.08, 0.19, 2.35, 2.88); 
    { const q = 0.1, x0 = 7.08, y0 = 1.85; pano("zeDuz", G, D4(x0 - q - 0.02, x0 + q + 0.02, y0 - 0.06, y0 + 0.34), 0.03, R.mermer[2]); for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) if (r() < 0.5) { const u = x0 - q + (i * 2 * q) / 9, h = y0 + 0.05 + (j * 2 * q) / 9; pano("zeKara", G, D4(u, u + 0.022, h, h + 0.022), 0.033); } }
  }
  function mektep() {
    const sv = 0.17, D = [[-2.45, 0.42, 1.55, 3.25], [0, 0.52, 1.5, 3.55], [2.45, 0.42, 1.55, 3.25]], tw = 0.72, tH = 0.92, ty = 3.79, UY = [-1.72, 1.72], uw = 0.33, uy0 = 4.0, uy = 4.85, uH = 0.5;
    for (let k = 0; k < 4; k++) { const M = yz(k, A), E = eskime(r, { H: HM, ak: 0.24, nem: k ? 0.2 : 0.24, leke: 0.08 }), on = k === 0 || k === 2 || k === 3, dl = [];
      if (on && k !== 3) dl.push(...D.map(([x, w, a, b]) => dik(x, w + sv, a - 0.2, b + 0.24)), kemB(0, tw, ty, ty, tH, sivF(tw, tH)), ...UY.map((x) => kemB(x, uw + 0.1, uy0 - 0.08, uy, uH + 0.1, sivF(uw + 0.1, uH + 0.1)))); if (k === 3) dl.push(...UY.map((x) => kemB(x, uw + 0.1, uy0 + 0.7, uy + 0.35, uH + 0.1, sivF(uw + 0.1, uH + 0.1))));
      or(M, -A, A, k === 3 ? 0 : -0.6, HM, dl, { ton: E, ...(k ? KB : BO) });
      if (on && k !== 3) { for (const [x, w, a, b] of D) pencere(M, x, w, a, b); pano("zeDuz", M, sivN(tw - 0.1, tH - 0.14, ty, 24), -0.05, R.sove[2]); kemerDolgu(T, "zeHarc", M, 0, tw - 0.11, tH - 0.14, ty, 0.15, R.harc, -0.008, 0.2); kemerTas(Y("Tas"), M, tw - 0.11, tH - 0.14, ty, 0.15, 0.0, 9, () => kar(R.lento, 1.0 + r() * 0.08)); }
      if (on) for (const x of UY) { const dy = k === 3 ? 0.7 : 0, y0 = uy0 + dy, y = k === 3 ? uy + 0.35 : uy, F = [[x - uw, y0], [x + uw, y0], ...sivN(uw, uH, y, 20, x).reverse()]; pano("zeCam", M, F, -0.22); yanlar("zeDuz", M, [...F, F[0]], 0.0, -0.22, kar(R.lento, 0.95)); kemerDolgu(T, "zeHarc", M, x, uw, uH, y, 0.13, R.harc, -0.008, 0.2); kemerTas(Y("Tas"), M, uw, uH, y, 0.13, 0.002, 7, () => kar(R.lento, 0.94 + r() * 0.1), { x }); for (const e of [-1, 1]) kutu("zeTas", M, x + e * (uw + 0.065), y0 - 0.08, 0.13, y - y0 + 0.08, -0.05, 0.014, R.lento);
          // alçı şebeke: şaşırtmalı halkalar
          const f = sivF(uw, uH, y, x), ad = 0.165; for (let j = 0; j < 8; j++) for (let i = -2; i <= 2; i++) { const u = x + (i + (j % 2) * 0.5) * ad, h = y0 + 0.09 + j * 0.147; if (Math.abs(u - x) > uw - 0.05 || h > f(u) - 0.05 || h > y + uH) continue; const nn = cep ? 6 : 10; for (let q = 0; q < nn; q++) { const a = (q / nn) * 2 * PI, b = ((q + 1) / nn) * 2 * PI, X = (s, z) => M(u + s * Math.cos(z), h + s * Math.sin(z), -0.1); Y("Duz").dort(X(0.062, a), X(0.1, a), X(0.1, b), X(0.062, b), [0, 0, 0.02, 0, 0.02, 0.02, 0, 0.02], R.sove[2]); } } }
    }
    const kr = (d) => Q(-d, d, -d, d), sil = (p, z, k = 1) => { silmeCok(Y("Duz"), p, g + z, [[0, 0, 0.8], [0.03, 0.05], [0.09, 0.09, 0.85], [0.12, 0.17], [0.16, 0.2, 0.9]], kar(R.silme, k)); silmeCok(Y("Kursun"), p, g + z + 0.2, [[0.16, 0, 0.7], [0.21, 0.005, 0.7], [0.21, 0.06, 1.2], [0.0, 0.14, 1.8]], R.kursunK); };
    sil(kr(A), HM); Y("Kursun").duz(kr(A), null, g + HM + 0.33, R.kursun, 4);
    for (let k = 0; k < 4; k++) or(yz(k, T0), -T0, T0, HM + 0.3, HT, [], { ton: () => 0.96, ...(k > 1 ? KB : BO) }); sil(kr(T0), HT); Y("Kursun").duz(kr(T0), null, g + HT + 0.33, R.kursun, 4);
    // Sekizgen kasnak: ana yüzleri gövdeye paralel
    const ap = T0 + 0.03, yr = ap * Math.tan(PI / 8), sk = cokgenP(C, ap / Math.cos(PI / 8), 8, Math.atan2(n[1], n[0]) + PI / 8); for (let k = 0; k < 8; k++) or(duzM(C, AZ + (k * PI) / 4, ap, g), -yr, yr, HM + 0.32, HK, [], { ton: eskime(r, { H: HK, ak: 0.3, nem: 0, akH: 1.4 }), ...(k > 1 && k < 6 ? KB : BO) }); sil(sk, HK); Y("Kursun").duz(sk, null, g + HK + 0.33, R.kursun, 4);
    kubbe(S, "zeKursun", C, g + HK + 0.25, 3.72, 2.75, 26, R.kursun, { faz: 0.1, ara: 1 }); S.torna("zeKursun", C, [[0.18, g + HK + 2.98], [0.12, g + HK + 3.05], [0.02, g + HK + 3.12]], 14, R.kursun);
  }
  function cevre() {
    const V = (a, b, h) => W(a, b, h);
    // Hazire önündeki moloz seki
    { const b1 = 5.6, H = 0.92, on = duzM(C, AZ, b1, g), sag = duzM(C, AZ - PI / 2, U1 + 0.02, g), sol = duzM(C, AZ + PI / 2, 0.6, g), f = { boy: cep ? [0.2, 0.3] : [0.13, 0.26], en: [0.18, 0.5], K: R.seki, harc: R.sekiH, kose: 0.045, oyn: 0.02, ince: !cep, g: 0.01, kal: [0, 0.05], dip: -0.03, ara: 0.3, ton: (u, h) => 0.72 + 0.28 * Math.min(1, h / 0.5) }; or(on, -0.6, U1, -0.5, H - 0.12, [], f); or(sag, -b1, -A, -0.5, H - 0.12, [], f); or(sol, A, b1, -0.5, H - 0.12, [], f);
      for (let a = -0.65; a < U1 - 0.05;) { const L = Math.min(U1 + 0.06 - a, 0.5 + r() * 0.6), m = P(a + L / 2, (A + b1) / 2 + 0.02), h = 0.13 + r() * 0.05; S.kutu("zeTas", m, t, g + H - 0.13, L - 0.02, b1 - A + 0.08 + r() * 0.05, h, kar(sec(R.seki), 0.95 + r() * 0.15), 0.7); a += L; } }
    // Soldan devam eden moloz duvar
    or(duzM(C, AZ, A - 0.25, g), -5.4, -A, -0.5, 4.6, [], { K: R.seki, harc: R.sekiH, kose: 0.07, oyn: 0.025, kal: [0, 0.05], dip: -0.03, boy: [0.16, 0.3], en: [0.2, 0.5], ton: () => 0.8 });
    // Köşeyi dönen koyu bordür
    const yol = [[-1, 6.6], [4, 6.6], [9, 6.45], [10.2, 6.1], [10.65, 5.2], [10.7, 0], [10.7, -8]]; for (let i = 0; i + 1 < yol.length; i++) { const [p, q] = [yol[i], yol[i + 1]], d = [q[0] - p[0], q[1] - p[1]], l = Math.hypot(...d), m = Math.max(1, Math.round(l / 0.8)); for (let j = 0; j < m; j++) { const f = (j + 0.5) / m, A1 = P(p[0] + d[0] * f, p[1] + d[1] * f), z = [t[0] * d[0] + n[0] * d[1], t[1] * d[0] + n[1] * d[1]]; S.kutu("zeBeton", A1, [z[0] / l, z[1] / l], g - 0.2, l / m - 0.015, 0.16, 0.32, kar(R.bordur, 0.92 + r() * 0.16), 0.7); } }
    for (let i = 0; i < (cep ? 70 : 420); i++) { const k = r(), a = k < 0.6 ? -4 + r() * 13.8 : 9.95 + r() * 0.6, b = k < 0.6 ? 5.72 + r() ** 1.5 * 0.8 : -4 + r() * 9; ot(Y("Ot"), V(a, b, 0), 0.08 + r() ** 2 * 0.32, r, R.ot, 5); }
    // Avlu: toprak zemin, pîr kabri ve aile kabirleri (yaklaşık)
    Y("Harc").duz(Q(A, U1 - 0.6, -A + 0.6, A - 0.6), null, g + 0.05, R.toprak, 4);
    const kabir = (a, b, L, H1, H2, w) => { const c = P(a, b), mr = kar(sec(R.mermer), 0.92 + r() * 0.08), K = (u, v, h) => [c[0] + t[0] * v + n[0] * u, c[1] + t[1] * v + n[1] * u, g + 0.05 + h]; for (const [x, y, lx, ly] of [[0, w, L, 0.1], [0, -w, L, 0.1], [L / 2, 0, 0.1, 2 * w], [-L / 2, 0, 0.1, 2 * w]]) S.kutu("zeDuz", K(x, y, 0).slice(0, 2), n, g + 0.02, lx, ly, 0.36, mr, 0.75); Y("Harc").duz([K(-L / 2, -w, 0), K(L / 2, -w, 0), K(L / 2, w, 0), K(-L / 2, w, 0)].map((q) => q.slice(0, 2)), null, g + 0.3, kar(R.toprak, 0.8), 4); for (let i = 0; i < (cep ? 6 : 26); i++) ot(Y("Ot"), K((r() - 0.5) * L * 0.9, (r() - 0.5) * w * 1.6, 0.24), 0.1 + r() * 0.14, r, R.ot, 5); dikTas(S, "zeDuz", K(-L / 2 + 0.05, 0, 0).slice(0, 2), g + 0.3, t, { tip: "kavuk", H: H1, w: 0.13, c: mr, r, cep, eg: 0, ey: 0 }); dikTas(S, "zeDuz", K(L / 2 - 0.05, 0, 0).slice(0, 2), g + 0.3, t, { tip: "yuvarlak", H: H2, w: 0.11, c: mr, r, cep, eg: 0, ey: 0 }); };
    kabir(7.1, 0.3, 2.3, 1.45, 1.1, 0.5); kabir(5.5, 0.9, 1.9, 1.1, 0.8, 0.36); kabir(5.5, -2.3, 1.8, 1.0, 0.75, 0.34); kabir(7.9, -2.7, 1.9, 1.05, 0.8, 0.36);
    for (let i = 0; i < (cep ? 20 : 120); i++) ot(Y("Ot"), V(A + 0.1 + r() * 4.3, -3.9 + r() * 7.8, 0.04), 0.08 + r() * 0.2, r, R.ot, 5);
  }
  o.yap = () => { const bos = (x, y) => { const [a, b] = ab(x, y); return a > -5.5 && a < 20 && b > -6 && b < 13; }; aralikAc(S, o, bos); ayikla(S, o, (x, y) => !bos(x, y)); hazire(); mektep(); cevre(); };
  return o;
}
