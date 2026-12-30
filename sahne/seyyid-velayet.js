// SEYYİD VELÂYET TÜRBESİ (Haydar, Fatih; Âşık Paşa Camii'nin karşısı): küfeki kesme taş, kare planlı, yol köşesi pahlı, alçak kasnaklı kurşun kubbeli türbe ve yandaki avlu kapısı.
// Dayanak: Karakalem'in Commons'taki beş fotoğrafı ile fotoğraftaki bilgi panosunun küçük kesit çizimi (genişlik 11,2 m, saçak 7,2 m, tepe 12,9 m). Yer: OpenStreetMap; yön, fotoğraftaki gölgenin çekim saatine göre hesabından.
// Tahminler: güney ve batı yüzler. İçinin fotoğrafı bulunamadığı için içi yapılmadı.
// Yerel eksen: a türbeden avluya (kuzey-kuzeydoğu), b türbeden yola (doğu-güneydoğu); (0, 0) türbenin ortası.
import { yum } from "./bursa-ortak.js";
import { rasgele } from "./dokular.js";
import { cokgenP } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { duzM, ot } from "./uc-kumbetler-orgu.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { sivF, sivN, kemerTas } from "./ahmed-gazi-becin-ortak.js";
import { ayikla } from "./fatma-hanim-ortak.js";
import { PI, kar, yayF, yayN, profil, aralikAc } from "./cimcime-ortak.js";
import { orgu, dik, kemB, eskime, silmeCok, lokma, kubbe, kemerDolgu } from "./surici-orgu.js";
import { svMalzeme, R } from "./seyyid-velayet-doku.js";

const AZ = (23.4 * PI) / 180, A = 5.6, PH = 1.1, H = 6.75, HK = 8.1, AK = 5.1; // PH köşe pahı, H gövde, HK kasnak
const D4 = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]];
export function seyyidVelayet(S) {
  const kay = S.t?.kay || [0, 0], n = [Math.sin(AZ), Math.cos(AZ)], v = [n[1], -n[0]], C = [4.5 - kay[0], -1.42 - kay[1]], P = (a, b) => [C[0] + n[0] * a + v[0] * b, C[1] + n[1] * a + v[1] * b], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * n[0] + Y * n[1], X * v[0] + Y * v[1]]; };
  const g = S.ham(...P(6, 7)), W = (a, b, h) => [...P(a, b), g + h], r = rasgele(1522), cep = !!S.cep, Q = (a0, a1, b0, b1) => [P(a0, b0), P(a0, b1), P(a1, b1), P(a1, b0)].reverse(), M0 = P(1, 0);
  const o = {
    C, g, P, W, T: P, merkez: M0, yari: 8, on: v, tepe: 13, vakit: "sabah", hedefKay: [0, 0], engeller: [], insanOto: 0, icKat: g, yama: { m: P(3, 2), y: 19 }, icMalzeme: () => svMalzeme(S.cep),
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, -6 - a, a - 16), Math.max(0, -6 - b, b - 10)), z = g - 0.05; return z + (h - z) * yum(0, 8, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (Math.abs(a) < A + 0.3 && Math.abs(b) < A + 0.4) return a + b > 2 * A - PH + 0.3 ? undefined : false; if (a > A && a < 15.5 && b > 3.8 && b < 4.9) return false; return undefined; },
    dolu: [Q(-A, A, -A, A)], sil: (b) => { const [a, c] = ab(...b.m), z = Math.abs(a) < 6 && Math.abs(c) < 6; return z || (a > 1 && a < 20 && c > 7 && c < 20) || (a > 5 && a < 16 && c > -6 && c < 4); }, // karşı köşedeki yapı açılış bakışını kestiği için çizilmez
    alan: [["tasZ", Q(-9, 18, 5.2, 13)], ["toprak", Q(5.6, 15, -5, 4.4)]], agac: [["servi", ...P(-9.5, -1.5), 1.1], ["servi", ...P(-10.5, 1.2), 0.9], ["cinar", ...P(13.2, -0.6), 0.95]],
    yayDar: [-5, 2], bakis: { u: v, e: 0.1, d: 18 }, yuru: [...P(11, 8), ...P(-3, 8)]
  };
  o.bakisSec = () => { const dikey = globalThis.innerWidth < globalThis.innerHeight * 0.8, f = AZ + ((dikey ? 58 : 50) * PI) / 180; Object.assign(o.bakis, { u: [Math.sin(f), Math.cos(f)], e: 0.12, d: dikey ? 27 : 19.5 }); }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [W(13, 10.5, 1.8), W(11, 9, 1.75)], bak: W(2.5, 3, 4.2), ad: "Seyyid Velâyet Türbesi", yazi: "Âşık Paşa Camii’nin karşısındadır. Kesme taştan, kare planlı bir türbedir; yola bakan köşesi pahlanmış, üstü alçak kasnaklı kurşun bir kubbeyle örtülmüştür." },
    { yol: [W(5, 11.5, 1.8), W(0.5, 13, 1.8)], bak: W(-0.5, A, 3.7), ad: "Yola bakan yüz", yazi: "Altta mermer çerçeveli, demir parmaklıklı üç pencere, üstte taş kafesli üç küçük pencere vardır." },
    { yol: [W(6.5, 8.6, 1.75), W(8.4, 7.6, 1.7)], bak: W(8.4, 4.5, 1.85), ad: "Avlu kapısı", yazi: "Türbeye bu mermer kapıdan, yandaki avludan geçilerek girilir. Üstündeki yazılı levha okunarak doğrulanamadı; modelde yerine bezeme çizildi." },
    { yol: [W(8.5, 7, 1.7), W(8.7, 6.4, 1.7)], bak: W(6.4, 1.4, 1.6), ad: "Kapının önünde", yazi: "Seyyid Velâyet 1522’de vefat etti. İçeride ailesinden kabirler de vardır; içinin fotoğrafı bulunamadığı için ziyaret burada biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  const T = takim(S, "sv", { r, L: R.tas, dz: R.harc }), { Y, sec, pano, yanlar, kutu } = T, BO = cep ? { boy: [0.32, 0.42], en: [0.7, 1.3] } : { boy: [0.24, 0.36], en: [0.4, 1.05] }, yz = (az, d) => duzM(C, az, d, g);
  const or = (M, u0, u1, h0, h1, delik = [], ek = {}) => orgu(Y("Tas"), Y("Harc"), M, { u0, u1, h0, h1, g: 0.0025, kose: 0.004, oyn: 0.0015, pah: 0.004, kal: [-0.001, 0.005], dip: -0.008, K: R.tas, harc: R.harc, ara: 0.09, delik, r, ...BO, ...ek });
  const altY = [0.72, 2.62], sW = 0.55, sv = 0.2, tw = 0.86, ty = 2.86, tH = 0.98, uw = 0.46, u0 = 4.12, uy = 5.2, uH = 0.58, X3 = [-2.75, 0, 2.75];
  function altPen(M, x) { const [a, b] = altY, c = () => kar(sec(R.mermer), 0.95 + r() * 0.06); for (const e of [-1, 1]) { kutu("svDuz", M, x + e * (sW + sv / 2), a, sv, b - a, -0.35, 0.03, c()); kutu("svDuz", M, x + e * (sW + sv - 0.03), a - 0.22, 0.06, b - a + 0.46, -0.05, 0.055, c()); } kutu("svDuz", M, x, b, 2 * (sW + sv), 0.24, -0.35, 0.03, c()); kutu("svDuz", M, x, b + 0.18, 2 * (sW + sv), 0.06, -0.05, 0.055, c()); kutu("svDuz", M, x, a - 0.22, 2 * (sW + sv) + 0.08, 0.22, -0.35, 0.07, c()); pano("svCam", M, D4(x - sW, x + sW, a, b), -0.32); lokma(S, "svBoya", M, x - sW, x + sW, a, b, -0.02, R.demir, { a: 0.17, q: 0.013, k: 0.026 });
    pano("svTas", M, sivN(tw - 0.13, tH - 0.13, ty, 24, x), -0.05, R.tas[3]); yanlar("svTas", M, sivN(tw - 0.13, tH - 0.13, ty, 24, x).reverse(), 0, -0.05, R.tas[3]); kemerDolgu(T, "svTas", M, x, tw - 0.13, tH - 0.13, ty, 0.13, R.tas[1]); kemerTas(Y("Tas"), M, tw - 0.13, tH - 0.13, ty, 0.13, 0, 9, () => kar(sec(R.tas), 0.97 + r() * 0.05), { x, d: 0.007 }); }
  function ustPen(M, x) { const F = [[x - uw, u0], [x + uw, u0], ...sivN(uw, uH, uy, 24, x).reverse()], d = -0.24, f = sivF(uw, uH, uy, x); yanlar("svTas", M, [...F, F[0]], 0.004, d - 0.1, R.tas[1]); pano("svKara", M, F, d - 0.1); kemerDolgu(T, "svTas", M, x, uw, uH, uy, 0.17, R.tas[1]); kemerTas(Y("Tas"), M, uw, uH, uy, 0.17, 0, 7, () => kar(sec(R.tas), 0.97 + r() * 0.05), { x, d: 0.007 });
    // Taş kafes: altıgen düzende yuvarlak delikler
    const p = 0.155, D = []; for (let j = 0; j < 13; j++) for (let i = -4; i <= 4; i++) { const u = x + (i + (j % 2) / 2) * p, h = u0 + 0.1 + j * p * 0.87; if (Math.abs(u - x) > uw - 0.075 || h > f(u) - 0.075 || h > uy + uH - 0.09) continue; D.push(Array.from({ length: cep ? 6 : 9 }, (_, q) => { const t = (q / (cep ? 6 : 9)) * 2 * PI + 0.5; return [u + 0.058 * Math.cos(t), h + 0.058 * Math.sin(t)]; })); } pano("svDuz", M, F, d, R.petek, undefined, D); if (!cep) for (const q of D) yanlar("svDuz", M, [...q, q[0]], d, d - 0.05, kar(R.petek, 0.7)); }
  const uD = (x) => kemB(x, uw + 0.16, u0, uy, uH + 0.16, sivF(uw + 0.16, uH + 0.16), uw), aD = (x) => [dik(x, sW + sv + 0.02, altY[0] - 0.22, ty), kemB(x, tw, ty, ty, tH, sivF(tw, tH))];
  function govde() {
    // Yol yüzü (doğu): üç alt, üç üst pencere
    const D = yz(AZ + PI / 2, A), K = yz(AZ, A), G = yz(AZ + PI, A), B = yz(AZ - PI / 2, A), E = () => eskime(r, { H, ak: 0.32, nem: 0.2, leke: 0.05, akH: 2 }), ust = X3.map(uD);
    or(D, -A, A - PH, -0.6, H, [...X3.flatMap(aD), ...ust], { ton: E() }); X3.forEach((x) => { altPen(D, x); ustPen(D, x); });
    // Avlu yüzü (kuzey): u = -b; iki pencere, uçta basık kemerli kapı
    const kx = 2.75, kw = 0.55, ky = 1.95; or(K, -(A - PH), A, -0.6, H, [aD(-2.75), aD(0)].flat().concat(ust, [dik(kx, kw + 0.2, -0.6, 2.5)]), { ton: E() }); X3.forEach((x) => ustPen(K, x)); altPen(K, -2.75); altPen(K, 0);
    { const F = [[kx - kw, 0.1], [kx + kw, 0.1], ...yayN(kw, 0.22, ky, 0, 14, kx).reverse()]; pano("svDuz", K, D4(kx - kw - 0.2, kx + kw + 0.2, -0.1, 2.5), 0.02, R.mermer[0], undefined, [F]); yanlar("svDuz", K, [...F, F[0]], 0.02, -0.25, R.mermer[1]); pano("svBoya", K, F, -0.2, R.ahsap); for (const e of [-1, 1]) for (const [h, b] of [[0.25, 0.7], [1.05, 0.8]]) kutu("svBoya", K, kx + e * 0.27, h, 0.38, b, -0.2, -0.17, kar(R.ahsap, 1.15)); }
    or(G, -A, A, -0.6, H, [...X3.flatMap(aD), ...ust], { ton: E() }); X3.forEach((x) => { altPen(G, x); ustPen(G, x); }); or(B, -A, A, -0.6, H, ust, { ton: E() }); X3.forEach((x) => ustPen(B, x));
    // Pahlı köşe
    const m = P(A - PH / 2, A - PH / 2), pw = (PH * Math.SQRT2) / 2; or(duzM(m, AZ + PI / 4, 0, g), -pw, pw, -0.6, H, [], { ton: E(), en: [0.35, 0.8] });
    const kok = [P(A, -A), P(-A, -A), P(-A, A), P(A - PH, A), P(A, A - PH)], sil = (p, z, k = 1) => { silmeCok(Y("Duz"), p, g + z, [[0, 0, 0.75], [0.02, 0.05, 0.95], [0.1, 0.13, 0.82], [0.14, 0.17], [0.17, 0.3, 1]], kar(R.silme, k)); silmeCok(Y("Kursun"), p, g + z + 0.3, [[0.17, 0, 0.8], [0.24, 0, 0.8], [0.24, 0.07, 1.1], [0, 0.17, 1.4]], R.kursunK); };
    sil(kok, H); Y("Kursun").duz(kok, null, g + H + 0.46, R.kursun, 4);
    const sk = cokgenP(C, AK / Math.cos(PI / 8), 8, Math.atan2(n[1], n[0]) + PI / 8), yr = AK * Math.tan(PI / 8); for (let k = 0; k < 8; k++) or(yz(AZ + (k * PI) / 4, AK), -yr, yr, H + 0.4, HK, [], { ton: eskime(r, { H: HK, ak: 0.3, nem: 0, akH: 1.2 }) }); sil(sk, HK, 0.97); Y("Kursun").duz(sk, null, g + HK + 0.46, R.kursun, 4);
    const z = g + HK + 0.36; kubbe(S, "svKursun", C, z, 4.85, 4.05, 32, R.kursun, { ara: 1 }); S.torna("svKursun", C, [[0.3, z + 4.02], [0.2, z + 4.12], [0.06, z + 4.2], [0.05, z + 4.3], [0.12, z + 4.4], [0.1, z + 4.48], [0.03, z + 4.55], [0.004, z + 4.8]], 14, kar(R.kursun, 0.9));
  }
  function avlu() {
    // Avlu duvarı ve mermer kapı: yola bakan yüz b = 4.5; F'de u = a
    const b0 = 4.5, kal = 0.55, F = duzM(C, AZ + PI / 2, b0, g), Fi = duzM(C, AZ - PI / 2, -(b0 - kal), g), kx = 8.35, kw = 0.66, dw = 1.0, dh = 2.8, ky = 1.72, kH = 0.42, u1 = 10.6, hd = 3.02, ek = { K: R.avlu, harc: R.avluH, g: 0.005, kose: 0.014, oyn: 0.006, kal: [0, 0.018], dip: -0.014, ara: 0.14, ince: !cep, boy: cep ? [0.24, 0.32] : [0.19, 0.28], en: [0.28, 0.75], ton: eskime(r, { H: hd, ak: 0.42, nem: 0.3, leke: 0.1, akH: 1.8 }) };
    or(F, A, u1, -0.6, hd, [dik(kx, dw, -0.6, dh)], ek); or(F, u1 - 0.75, u1, hd, hd + 0.02, [], ek); or(Fi, -u1, -A, -0.4, hd, [dik(-kx, kw, -0.4, ky + kH)], { ...ek, ince: false, boy: [0.26, 0.36], en: [0.5, 0.9] }); or(duzM(C, AZ, u1, g), -b0, -(b0 - kal), -0.4, hd, [], ek);
    for (let u = A - 0.1; u < u1 - 0.7;) { const L = Math.min(u1 - 0.65 - u, 0.65 + r() * 0.5), c = kar(sec(R.harp), 0.92 + r() * 0.12); if (L < 0.15) break; kutu("svTas", F, u + L / 2, hd, L - 0.012, 0.2, -kal - 0.06, 0.14 + r() * 0.02, kar(sec(R.avlu), 0.88)); const x0 = u + 0.008, x1 = u + L - 0.008, y = hd + 0.2, t0 = 0.12 + r() * 0.03, yl = [[t0, 0], [t0 - 0.02, 0.1], [-0.14, 0.27 + r() * 0.03], [-0.42, 0.27], [-kal - 0.03, 0.08], [-kal - 0.04, 0]]; for (let i = 1; i < yl.length; i++) Y("Tas").dort(F(x0, y + yl[i - 1][1], yl[i - 1][0]), F(x1, y + yl[i - 1][1], yl[i - 1][0]), F(x1, y + yl[i][1], yl[i][0]), F(x0, y + yl[i][1], yl[i][0]), [0, i * 0.06, L / 4, i * 0.06, L / 4, i * 0.06 + 0.06, 0, i * 0.06 + 0.06], kar(c, i === 1 ? 0.85 : 1)); for (const x of [x0, x1]) Y("Tas").dort(F(x, y, yl[0][0]), F(x, y, yl[4][0]), F(x, y + yl[3][1], yl[3][0]), F(x, y + yl[2][1], yl[2][0]), [0, 0, 0.1, 0, 0.1, 0.05, 0, 0.05], kar(c, 0.6)); u += L; }
    { const ac = [[kx - kw, 0.06], [kx + kw, 0.06], ...yayN(kw, kH, ky, 0.18, 24, kx).reverse()], mr = R.mermer; pano("svDuz", F, D4(kx - dw, kx + dw, -0.1, dh), 0.03, mr[0], undefined, [ac]); yanlar("svDuz", F, [...ac, ac[0]], 0.03, -kal + 0.01, kar(mr[1], 0.92)); yanlar("svDuz", F, [[kx + dw, -0.1], [kx + dw, dh], [kx - dw, dh], [kx - dw, -0.1]], 0.03, -0.02, mr[1]);
      const cv = (L, k) => profil(Y("Duz"), F, L, [[0, 0.03, 0.8], [0.015, 0.06], [0.05, 0.065], [0.065, 0.045, 0.8], [0.09, 0.05], [0.1, 0.03, 0.8]], kar(mr[2], k)); cv([[kx + dw - 0.02, 0], [kx + dw - 0.02, dh - 0.02], [kx - dw + 0.02, dh - 0.02], [kx - dw + 0.02, 0]], 1); profil(Y("Duz"), F, [[kx + kw + 0.03, ky], ...yayN(kw + 0.03, kH + 0.03, ky, 0.18, 24, kx).reverse().slice(1, -1), [kx - kw - 0.03, ky]].reverse(), [[0, 0.03, 0.75], [0.03, 0.055], [0.1, 0.05], [0.12, 0.03, 0.75]], mr[2]);
      for (const e of [-1, 1]) { kutu("svDuz", F, kx + e * (kw + 0.12), 0.0, 0.24, 0.32, -0.05, 0.06, mr[1]); kutu("svDuz", F, kx + e * (kw + 0.1), ky - 0.06, 0.24, 0.08, -0.05, 0.06, mr[2]); } kutu("svDuz", F, kx, -0.12, 2 * kw + 0.5, 0.18, -kal, 0.16, mr[1]);
      const q = D4(kx - 0.76, kx + 0.76, 2.24, 2.66); pano("svKitabe", F, q, 0.042, [1, 1, 1], (u, h) => [(u - kx + 0.76) / 1.52, (h - 2.24) / 0.42]);
      const f = yayF(kw, kH, ky, 0.18, kx), d = -0.28; for (const e of [-1, 1]) { const x0 = e < 0 ? kx - kw + 0.02 : kx + 0.012, x1 = e < 0 ? kx - 0.012 : kx + kw - 0.02, nx = 5; for (let i = 0; i <= nx; i++) { const u = x0 + ((x1 - x0) * i) / nx, uc = i === (e < 0 ? nx : 0); cubuk(S, "svBoya", F(u, 0.1, d), F(u, f(u) - 0.02, d), uc ? 0.024 : 0.011, R.kapi, 5); for (let j = 1; j < 11 && !uc && !cep; j++) { const h = 0.1 + j * 0.18; if (h < f(u) - 0.05) cubuk(S, "svBoya", F(u, h - 0.02, d), F(u, h + 0.02, d), 0.021, R.kapi, 6); } } for (let j = 0; j < 12; j++) { const h = 0.1 + j * 0.18; let a = x0, b = x1; while (a < x1 && f(a) < h + 0.02) a += 0.02; while (b > a && f(b) < h + 0.02) b -= 0.02; if (b - a > 0.04) cubuk(S, "svBoya", F(a, h, d), F(b, h, d), j ? 0.011 : 0.02, R.kapi, 5); } } }
    // Sağda alçak briket duvar, yeşil demir parmaklık
    or(F, u1, 15.4, -0.4, 1.25, [], { ...ek, K: R.blok, boy: [0.2, 0.21], en: [0.4, 0.42], ince: false, kose: 0.004, oyn: 0.002, ton: () => 0.95 }); kutu("svBeton", F, (u1 + 15.4) / 2, 1.25, 15.4 - u1, 0.06, -0.25, 0.03, R.beton); { const c = R.yesil; for (const h of [1.4, 1.95, 2.5]) cubuk(S, "svBoya", F(u1 + 0.05, h, -0.1), F(15.4, h, -0.1), 0.02, c, 5); for (let u = u1 + 0.1; u < 15.4; u += 0.2) cubuk(S, "svBoya", F(u, 1.4, -0.1), F(u, 2.5, -0.1), 0.011, c, 4); for (const u of [u1 + 0.06, 12.9, 15.35]) cubuk(S, "svBoya", F(u, 1.25, -0.1), F(u, 2.6, -0.1), 0.032, c, 6); }
    // Bilgi panosu ve dikey tabela
    { const x = 6.55, w = 0.52; kutu("svBoya", F, x, 0, 2 * w - 0.04, 1.12, 0.45, 0.85, R.pano); const a = F(x - w, 1.12, 0.98), b = F(x + w, 1.12, 0.98), c = F(x + w, 1.52, 0.42), d = F(x - w, 1.52, 0.42); S.b("svPano").dort(a, b, c, d, [0, 0, 1, 0, 1, 1, 0, 1], [1, 1, 1]); const al = (q) => [q[0], q[1], q[2] - 0.07]; for (const [p, q] of [[a, b], [b, c], [c, d], [d, a]]) Y("Boya").dort(al(p), al(q), q, p, [0, 0, 1, 0, 1, 1, 0, 1], R.panoU); Y("Boya").dort(al(d), al(c), al(b), al(a), [0, 0, 1, 0, 1, 1, 0, 1], R.panoU);
      const tx = 10.35, q = D4(tx - 0.3, tx + 0.3, 0.05, 2.55); pano("svTabela", F, q, 0.16, [1, 1, 1], (u, h) => [(u - tx + 0.3) / 0.6, (h - 0.05) / 2.5]); yanlar("svBoya", F, [...q, q[0]], 0.16, 0.08, R.panoU); pano("svBoya", F, D4(9.44, 9.94, 1.5, 2.25), 0.24, R.kutu); yanlar("svBoya", F, [...D4(9.44, 9.94, 1.5, 2.25), [9.44, 1.5]], 0.24, 0.02, kar(R.kutu, 0.8)); cubuk(S, "svBoya", F(9.69, 0, 0.12), F(9.69, 1.5, 0.12), 0.025, kar(R.kutu, 0.6), 6); }
    // Avlunun içi: dar beton yol, toprak yatak, birkaç mermer parça
    Y("Beton").duz(Q(A + 0.05, 9.4, -4.6, b0 - kal), null, g + 0.03, R.beton, 4); Y("Harc").duz(Q(9.4, 15, -4.6, b0 - kal), null, g + 0.05, R.toprak, 4); for (let b = -4.4; b < 3.9; b += 0.24) S.kutu("svTugla", P(9.4, b), v, g, 0.22, 0.11, 0.12, kar([0.42, 0.17, 0.1], 0.85 + r() * 0.3), 0.8);
    for (const [a, b, w, h] of [[10.1, 2.2, 0.5, 0.35], [10.6, 0.8, 0.7, 0.25], [11.2, 2.9, 0.4, 0.5]]) S.kutu("svDuz", P(a, b), n, g, w, 0.3, h, sec(R.mermer), 0.7); or(duzM(C, AZ - PI / 2, 4.75, g), -15.4, -A, -0.4, 2.6, [], { ...ek, ince: false }); or(duzM(C, AZ + PI / 2, -4.7, g), A, 15.4, -0.4, 2.6, [], { ...ek, ince: false, boy: [0.3, 0.4], en: [0.6, 1] });
    // Taş kaldırım kenarı ve otlar
    for (let a = -A; a < 9.6;) { const L = 0.5 + r() * 0.6; S.kutu("svTas", P(a + L / 2, a < 4 ? 6.75 : 6.75 - Math.min(1.1, (a - 4) * 0.35)), n, g - 0.2, L - 0.02, 0.22, 0.29 + r() * 0.03, kar(sec(R.tas2), 0.9 + r() * 0.2), 0.7); a += L; }
    for (let i = 0; i < (cep ? 80 : 460); i++) { const a = -A + r() * 15.5, kn = a < A - PH ? A : a < A ? A - (a - A + PH) : b0, b = kn + 0.05 + r() ** 1.8 * (a < 4 ? 1.0 : 0.7); if (a > 7.5 && a < 9.2) continue; ot(Y("Ot"), W(a, b, 0), 0.08 + r() ** 2 * 0.34, r, R.ot, 5); }
  }
  o.yap = () => { const bos = (x, y) => { const [a, b] = ab(x, y); return a > -9 && a < 21 && b > -6.5 && b < 20; }; aralikAc(S, o, bos); ayikla(S, o, (x, y) => !bos(x, y)); govde(); avlu(); };
  return o;
}
