// SARI GAZİ TÜRBESİ (Sarıgazi, Sancaktepe): sırasız kesme taş kaplı, tuğla hatıllı, kavisli kalkan duvarlı küçük yapı; üstünde dört kaburgalı sıvalı örtü.
// Dayanak: Commons'taki "Sarigazi türbesi.jpg" (Mkurtel). Taban ve yer: OpenStreetMap. Yükseklikler fotoğrafın kamera konumu çözülerek hesaplandı.
// Tahminler: fotoğrafın yönü (batı-güneybatı; solda cami, sağda apartman ve güneş). Öteki üç yüzün fotoğrafı yok: aynı örgüyle, yaklaşık çizildi; kapı kuzey yüzüne (camiye bakan yüz) yalın biçimde kondu. İçinin fotoğrafı yok: içi yapılmadı.
// Yerel eksen: a dışarıdan bakanın sağına, b dışarı; 0 kotu duvarın dibi.
import { cevre30 } from "./bulut-d-cevre30.js";
import { yum } from "./bursa-ortak.js";
import { cubuk } from "./hudayi.js";
import { kar, PI, yayN, aralikAc } from "./cimcime-ortak.js";
import { ag, ot } from "./uc-kumbetler-orgu.js";
import { orgu, kemB, dik, eskime } from "./surici-orgu.js";
import { eksen, sahneO, bosalt, takimla, yaprakla } from "./sahabe-ortak.js";
import { D4, kapa } from "./vezir-ortak.js";
import { otlar } from "./sekiz-ortak.js";
import { karisik, sove, ortu, igneTac, govde } from "./bulut-d-ortak.js";
import { sgMalzeme, R } from "./sari-gazi-doku.js";

const AZ = 245, A = 4.3, B = 4.07; // cephenin yönü, yarı en, yarı boy
const ara = (K, s) => { let i = 1; while (i < K.length - 1 && K[i][0] < s) i++; const [a, x] = K[i - 1], [b, y] = K[i]; return x + ((y - x) * Math.min(1, Math.max(0, (s - a) / (b - a)))); };
// Kalkan duvarın üst çizgisi (ortadan uzaklık → kot) ve dört kaburgalı örtünün kesiti
const UST = [[0, 7.62], [1.0, 7.4], [1.96, 7.06], [1.97, 6.5], [2.6, 6.46], [3.3, 6.31], [3.75, 6.02], [4.05, 5.66], [4.3, 5.36]], alinti = (u) => ara(UST, Math.abs(u));
const KUB = (s) => { const S = 3.6; return s < S ? 7.7 + 3.3 * (1 - (s / S) ** 1.9) ** 0.52 : ara([[S, 7.7], [4.0, 7.5], [5.72, 7.2], [6.6, 6.66], [7.2, 6.24], [7.9, 5.72], [8.37, 5.25]], s); };
const BANT = [[1.14, 1.44], [2.45, 2.74], [3.74, 3.99], [5.05, 5.34]];
export function sariGazi(S) {
  const X = eksen(S, [0, 0], AZ, [7, 7], 0.12), { ab, W, P, g } = X, cep = !!S.cep;
  const o = sahneO(S, X, {
    yari: 6, tepe: 11.2, vakit: "ogle", icKat: g, icMalzeme: () => sgMalzeme(S.cep), hedefKay: P(0, 0.4), bakisAyar: { u: 0.02, e: 0.05, d: 13.5, dik: { s: 0.02, e: 0.1, d: 26 } }, yayDar: [-5, 8],
    serbest: (x, y) => { const [a, b] = ab(x, y); return Math.abs(a) < A + 0.4 && Math.abs(b) < B + 0.4 ? false : undefined; }, dolu: [X.pol([[-A, -B], [A, -B], [A, B], [-A, B]])],
    sil: (b) => { const [a, c] = ab(...b.m); return Math.hypot(a, c) < 3.5; }, alan: [["cim", X.pol([[-9, -8], [9.5, -8], [9.5, 11], [-9, 11]])], ["tasZ", X.pol([[9.5, -9], [13, -9], [13, 13], [9.5, 13]])]],
    agac: [["cam", ...P(-13.5, -13), 1.0]], yuru: [...P(-12, 9.5), ...P(9, 9.5)]
  });
  o.ziyaret = () => [
    { yol: [W(2.2, 14.5, 1.6), W(1.2, 12.4, 1.6)], bak: W(0, 0, 4.6), ad: "Sarı Gazi Türbesi", yazi: "Semte adını veren Sarı Kadı Mehmed Efendi’nin türbesidir. Fetihte bulunduğu, hizmetine karşılık bu bölgenin ona mülk verildiği anlatılır; 1463’te vefat ettiği kaydedilir." },
    { yol: [W(-1.2, 10.4, 1.6), W(-2.4, 8.8, 1.6)], bak: W(-0.6, 4.0, 4.2), ad: "Taş duvar, tuğla hatıllar", yazi: "İlk türbe 1554 tarihlidir; Nurbânû Sultan ve Mihrişah Sultan zamanlarında yenilenip onarılmıştır. Görülen yapı eskisinin yerine sonradan yapılmıştır. Yüzü kesme taşla kaplıdır, taşların arasında dört beş sıra tuğladan yatay kuşaklar dolaşır." },
    { yol: [W(0.6, 7.6, 1.6), W(0.1, 6.3, 1.6)], bak: W(0, 4.0, 1.9), ad: "Pencerenin önünde", yazi: "Kemerli pencere beyaz sövelidir ve demir parmaklıklıdır. İçerideki sarıklı sanduka oğlu Mustafa Dede’ye aittir. İçinin serbest fotoğrafı bulunmadığı için ziyaret pencerede biter; türbenin görünmeyen öteki yüzleri yaklaşık çizilmiştir. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => []; takimla(S, "sg", o, R.gri, R.harc, 1463); const { r, T_: T } = o, { Y, pano, yanlar, kutu, sec } = T;
  const dz = "sgDuz", PW = 0.65, PA = 1.23, PY = 2.95, PH = 0.62, GN = (e, y0 = PA) => [[-PW - e, y0], [PW + e, y0], ...yayN(PW + e, PH + e, PY, 0, 24).slice().reverse()];
  // Söve: altta geniş, omuzda basamaklı, üstte yarım daire
  const SOV = [[-0.98, 0.9], [0.98, 0.9], [0.98, 3.2], [0.88, 3.2], ...yayN(0.88, 0.62, 3.2, 0, 22).slice().reverse().slice(1), [-0.98, 3.2]], bosP = kemB(0, 0.86, 0.92, 3.19, 0.58, (u) => 0.58 * Math.sqrt(Math.max(0, 1 - (u / 0.86) ** 2)), 0.96);
  function pencere(M) {
    sove(T, dz, M, SOV, GN(0), 0.05, -0.02, R.sove); yanlar(dz, M, kapa(GN(0)), 0.05, -0.3, kar(R.sove, 0.92)); kutu(dz, M, 0, PA - 0.05, 2 * PW + 0.14, 0.05, -0.1, 0.09, kar(R.sove, 1.02));
    // Beyaz ahşap doğrama: kemerin içinde yarım daire cam, altında üçer gözlü iki kanat
    pano("sgCam", M, GN(0), -0.27); const c = R.dograma, d0 = -0.27, d1 = -0.2; sove(T, dz, M, GN(0), [[-PW + 0.13, PA + 0.2], [PW - 0.13, PA + 0.2], ...yayN(PW - 0.13, PH - 0.13, PY + 0.02, 0, 20).slice().reverse()], d1, d0, c);
    kutu(dz, M, 0, PY - 0.22, 2 * PW, 0.26, d0, d1 + 0.012, c); kutu(dz, M, 0, PA, 0.17, PY - PA - 0.1, d0, d1 + 0.012, c); for (const h of [1.73, 2.23]) kutu(dz, M, 0, h, 2 * PW, 0.16, d0, d1, c); for (const e of [-1, 1]) kutu(dz, M, e * 0.075, PA, 0.03, PY - PA, d0, d1 + 0.024, kar(c, 0.94));
    // Demir parmaklık: beş düşey, altı yatay çubuk; kesişmelerde küçük topuz, üstte sık iki sıra
    const D = [0.0, 0], q = 0.0115, f = (u) => PY + PH * Math.sqrt(Math.max(0, 1 - (u / PW) ** 2)), z = -0.05, X5 = [-0.42, -0.21, 0, 0.21, 0.42], H6 = [1.55, 1.87, 2.19, 2.51, 2.83, 3.1]; void D;
    for (const u of X5) cubuk(S, "sgBoya", M(u, PA, z), M(u, f(u), z), q, R.demir, 6); for (const h of H6) { const w = h > PY ? PW * Math.sqrt(1 - ((h - PY) / PH) ** 2) : PW; cubuk(S, "sgBoya", M(-w, h, z), M(w, h, z), q, R.demir, 6); } for (const e of [-1, 1]) { const u = e * 0.33; cubuk(S, "sgBoya", M(u, 2.83, z), M(u, f(u), z), q * 0.8, R.demir, 5); }
    cubuk(S, "sgBoya", M(-PW, PA + 0.02, z), M(PW, PA + 0.02, z), q * 1.3, R.demir, 6); if (!cep) for (const u of X5) for (const h of H6) { if (h > f(u) - 0.05) continue; S.b("sgBoya").dort(M(u - 0.027, h - 0.027, z + 0.016), M(u + 0.027, h - 0.027, z + 0.016), M(u + 0.027, h + 0.027, z + 0.016), M(u - 0.027, h + 0.027, z + 0.016), [0, 0, 1, 0, 1, 1, 0, 1], R.demir); cubuk(S, "sgBoya", M(u - 0.026, h, z), M(u + 0.026, h, z), 0.024, R.demir, 6); }
    { const q5 = D4(-0.945, -0.845, 2.34, 2.44); pano("sgBoya", M, q5, 0.058, R.kirmizi); yanlar("sgBoya", M, kapa(q5), 0.058, 0.05, R.kirmizi); pano("sgBoya", M, D4(-0.915, -0.875, 2.365, 2.385), 0.06, R.levha); }
  }
  function kapi(M) { // görülmeyen yüzde yalın kapı: aynı beyaz söve
    const k = [[-0.6, 0.12], [0.6, 0.12], ...yayN(0.6, 0.4, 2.3, 0, 18).slice().reverse()], s = [[-0.84, 0], [0.84, 0], ...yayN(0.84, 0.62, 2.3, 0, 18).slice().reverse()]; sove(T, dz, M, s, k, 0.05, -0.02, R.sove); yanlar(dz, M, kapa(k), 0.05, -0.25, kar(R.sove, 0.9)); pano("sgAhsap", M, k, -0.2, R.ahsap); for (const e of [-1, 1]) for (const [h, b] of [[0.3, 0.75], [1.2, 0.95]]) kutu("sgAhsap", M, e * 0.3, h, 0.42, b, -0.22, -0.17, kar(R.ahsap, 1.15)); kutu("sgAhsap", M, 0, 0.12, 0.05, 2.5, -0.22, -0.16, kar(R.ahsap, 0.8)); kutu("sgBeton", M, 0, -0.1, 1.9, 0.22, 0, 0.45, R.beton);
  }
  function yuz(M, L, k) {
    const E = L / 2, m = (u, h, d = 0) => M(E + u, h, d), bos = k === 0 ? [bosP] : k === 3 ? [kemB(0, 0.82, -0.2, 2.3, 0.6, (u) => 0.6 * Math.sqrt(Math.max(0, 1 - (u / 0.82) ** 2)), 0.82)] : [], ek = eskime(r, { H: 7.2, ak: 0.12, nem: 0.16, nemH: 0.35, leke: 0.07, akH: 2 }), s = A / E, us = (u) => alinti(u * s);
    // Taş kuşaklar: en alttaki sarımtırak, üsttekiler gri
    const Kn = [[0, BANT[0][0]], [BANT[0][1], BANT[1][0]], [BANT[1][1], BANT[2][0]], [BANT[2][1], BANT[3][0]], [BANT[3][1], 6.44], [6.76, 7.64]];
    Kn.forEach(([a, b], i) => { const w = i === 5 ? 1.96 / s : E; karisik(T, "sg", m, { u0: -w, u1: w, h0: a, h1: b, goz: cep ? 0.2 : 0.122, K: (h, z) => (i === 0 && z() < 0.95 - h * 0.35 ? R.sari : R.gri), harc: R.harc, bos, ust: i > 3 ? us : null, ton: ek, tas: { kal: [0.004, 0.075], pah: 0.024, g: 0.008, kose: 0.02, dip: -0.02 } }); });
    [...BANT.map((q) => [...q, E]), [6.46, 6.76, 1.96 / s]].forEach(([a, b, w]) => orgu(Y("Tugla"), Y("Harc"), m, { u0: -w, u1: w, h0: a, h1: b, boy: [(b - a) / 4, (b - a) / 4 + 0.001], en: cep ? [0.6, 1] : [0.17, 0.4], g: 0.007, kose: 0.012, oyn: 0.006, pah: 0.01, kal: [0.004, 0.045], dip: -0.018, K: R.tugla, harc: R.derz, ara: 0.24, delik: bos, ton: ek, r, ince: !cep }));
    // Kalkanın arkası ve üst kalınlığı
    const C = []; for (let i = 0; i <= 40; i++) { const u = -E + (2 * E * i) / 40; C.push([u, us(u) - 0.02]); } C.push([1.965 / s, us(1.9 / s) - 0.02], [1.975 / s, us(2.1 / s) - 0.02], [-1.965 / s, us(1.9 / s) - 0.02], [-1.975 / s, us(2.1 / s) - 0.02]); C.sort((p, q) => p[0] - q[0]); yanlar(dz, m, C.slice().reverse(), -0.01, -0.34, kar(R.gri[4], 0.95)); pano(dz, m, [[-E, 5], [E, 5], ...C.slice().reverse()], -0.34, R.siva);
    { const D = []; for (let i = 0; i <= 40; i++) { const u = -E + 0.3 + ((2 * E - 0.6) * i) / 40; D.push([u, KUB(Math.abs(u) * 0.985 + (k % 2 ? A * 0.985 : B) - 0.3) - 0.004]); } pano("sgSiva", m, [[-E + 0.3, 5], [E - 0.3, 5], ...D.reverse()], -0.295, R.siva); }
    if (k === 0) pencere(m); if (k === 3) kapi(m);
  }
  function cevre() {
    // Duvar dibindeki beton şerit
    for (const [a0, a1, b0, b1] of [[-A - 0.55, A + 1.15, B, B + 0.62], [-A - 0.55, A + 1.15, -B - 0.6, -B], [-A - 0.55, -A, -B, B], [A, A + 1.15, -B, B]]) { const c = R.beton; S.kutu("sgBeton", P((a0 + a1) / 2, (b0 + b1) / 2), X.t, g - 0.2, a1 - a0, b1 - b0, 0.23, c, 0.7); }
    // Sol önde yatay dallı ardıç, sağ arkada gövdesi açıkta yaşlı servi; pencerenin önünde ve sağda gül fidanları
    { const p = P(-5.5, 5.3); igneTac(S, "sgOt", [[0, 0.55, 1.35, 0.6], [0.2, 1.1, 1.2, 0.55], [-0.15, 1.65, 0.95, 0.55], [0.1, 2.2, 0.66, 0.5], [0, 2.75, 0.38, 0.55]].map(([d, h, q, k]) => [p[0] + d, p[1] - d, g + h, q, k]), 3600, R.ardic, r, { boy: 0.42, eg: 0.3 }); }
    { const p = P(11.2, -6.6), z = g - 0.1, K = [[0, 0, 4.6, 1.5, 1.4], [1.1, 0.3, 5.4, 1.4, 1.6], [-1.0, -0.4, 5.6, 1.4, 1.5], [0.2, 0.9, 6.6, 1.6, 1.7], [-0.5, -0.8, 7.4, 1.4, 1.5], [0.9, -0.3, 7.9, 1.25, 1.4], [-0.7, 0.4, 8.8, 1.05, 1.2], [0.5, 0.2, 9.6, 0.85, 1.1], [1.6, 0.1, 6.9, 0.9, 1.0], [-1.7, 0.2, 7.0, 0.85, 1.0], [-0.9, 0.1, 10.0, 0.5, 0.8]].map(([a, b, h, q, k]) => { const v = P(11.2 + a * 1.25, -6.6 + b * 1.25); return [...v, z + h * 1.28, q * 1.25, k * 1.25]; }); govde(S, "sgOt", [...p, z], 4.0, 0.42, r, R.kabuk, K.slice(0, 7).map((k, i) => [[k[0], k[1], k[2] - 0.2], 0.17 - i * 0.012])); igneTac(S, "sgOt", K, 9000, R.servi, r, { boy: 0.5, eg: 0.55, koyu: 0.35 }); }
    const gul = (a, b, H, n) => { const q = W(a, b, 0.0); for (let i = 0; i < 5; i++) { const f = r() * 6.28, e = 0.12 + r() * 0.28; cubuk(S, "sgBoya", q, [q[0] + Math.sin(f) * e, q[1] + Math.cos(f) * e, q[2] + H * (0.6 + r() * 0.4)], 0.009, R.dal, 5); } yaprakla(S, "sgOt", (z) => { const f = z() * 6.28, h = H * (0.35 + z() * 0.7), e = 0.42 * Math.sqrt(z()); return [[q[0] + Math.sin(f) * e, q[1] + Math.cos(f) * e, q[2] + h], [Math.sin(f), Math.cos(f)]]; }, n, r, R.gul, 0.028, true); }; gul(0.42, B + 0.8, 1.5, 700); gul(5.75, B + 0.4, 1.35, 340);
    otlar(S, o, "sg", 4200, (z) => { const a = -9 + z() * 18.4, b = -7.5 + z() * 18; return a > -A - 0.6 && a < A + 1.2 && Math.abs(b) < B + 0.65 ? null : [a, b, -0.09]; }, R.ot, { boy: [0.03, 0.085] });
  }
  o.yap = () => {
    const bos = (x, y) => { const [a, b] = ab(x, y); return a > -10 && a < 24 && b > -22 && b < 22; }; aralikAc(S, o, bos); bosalt(S, o, [[-10, 24, -22, 22]]);
    const Yz = X.yuzler(-A, A, -B, B); Yz.forEach((M, k) => yuz(M, M.l, k)); void sec; void ot; void yum; void dik;
    // Köşe dolgusu ve örtü
    ortu(ag, Y("Siva"), (a, b, h) => W(a, b, h), [-A + 0.3, A - 0.3, -B + 0.3, B - 0.3], (a, b) => KUB(Math.abs(a) * 0.985 + Math.abs(b)), cep ? [32, 32] : [80, 80], R.siva);
    cevre();
  };
  return cevre30(S, o, "sari-gazi");
}
