// ZEYNEP HANIM VE YUSUF KÂMİL PAŞA TÜRBESİ (Üsküdar, Zeynep Kâmil Hastanesi bahçesi): köşeleri pahlı sarı sıvalı gövde, almaşık mermer köşe taşları, üçgen alınlıklı pencereler, ağır mermer saçak, alçak kurşun kubbe.
// Dayanak: Commons'taki iki serbest fotoğraf (dış ve iç); yer ve doğrultu OpenStreetMap'ten, ölçüler fotoğraf oranlarından.
// Tahminler: kapının yönü ve biçimi (hiçbir fotoğrafta görünmüyor; sandukaların duruşundan kuzeydoğuya kondu), fotoğraftaki yüzün hangi yöne baktığı, arka yüzler, kubbenin yüksekliği.
// Yerel eksen: a güneydoğuya (128.5°), b kuzeydoğuya (38.5°).
import { icIsik } from "./bulut-k-isik.js";
import { izTakim } from "./bulut-k-iz.js";
import { rasgele } from "./dokular.js";
import { ofset } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { ot } from "./uc-kumbetler-orgu.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { ayikla } from "./fatma-hanim-ortak.js";
import { kar, profil, aralikAc } from "./cimcime-ortak.js";
import { silmeCok, kubbe } from "./surici-orgu.js";
import { D4, silK } from "./pasa-ortak.js";
import { cali } from "./vezir-ortak.js";
import { yonV } from "./dort-turbe-ortak.js";
import { zykMalzeme, R } from "./zeynep-kamil-doku.js";
import { icKur, zykCanli } from "./zeynep-kamil-ic.js";
import { sokakK, agacKoy, caliKoy } from "./cevre-k.js";

export const C = [1.2, 1.0], AZ = 128.5, A = 3.25, F = 0.76, PW = 0.58, P0 = 1.66, P1 = 3.86, KW = 0.58, KH = 2.7; // merkez, ön yüz yönü, yarım en, iç döşeme, pencere ve kapı ölçüleri
const CUT = 0.9, ea = yonV(AZ), eb = yonV(AZ - 90);
export const Q = (a, b) => [C[0] + ea[0] * a + eb[0] * b, C[1] + ea[1] * a + eb[1] * b];
export function zeynepKamil(S) {
  const g = S.ham(...C) + 0.02, r = rasgele(1880), cep = !!S.cep, W = (a, b, h) => [...Q(a, b), g + h];
  const yuz = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), t = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], n = [t[1], -t[0]], M = (u, h, d = 0) => [p[0] + t[0] * u + n[0] * d, p[1] + t[1] * u + n[1] * d, g + h]; M.l = l; M.t = t; return M; };
  // Saat yönünün tersine köşeler: çift sıralar ana yüz (128.5, 38.5, 308.5, 218.5), tekler pah
  const k = A - CUT, POL = [[A, -k], [A, k], [k, A], [-k, A], [-A, k], [-A, -k], [-k, -A], [k, -A]].map(([a, b]) => Q(a, b)), of = (d) => ofset(POL, d);
  const yer = (x, y, h) => { const d = Math.max(0, Math.hypot(x - C[0], y - C[1]) - 13), t = Math.min(1, d / 7); return g - 0.03 + (h - g + 0.03) * t * t * (3 - 2 * t); };
  const ic = (x, y) => { const d = [x - C[0], y - C[1]]; return [d[0] * ea[0] + d[1] * ea[1], d[0] * eb[0] + d[1] * eb[1]]; };
  const o = {
    C, g, W: (x, y, h) => [x, y, g + h], F, T: (x, y) => [x, y], merkez: C, yari: 5, on: yonV(AZ + 14), tepe: 8.6, vakit: "sabah", hedefKay: [0, 0], engeller: [], insanOto: 0, icKat: g + F, icMerkez: C, icMalzeme: () => zykMalzeme(S.cep), icCanli: (K, s) => { const n = K.children.length; return icIsik(zykCanli(o, S, K, s), K, n, zykMalzeme(S.cep), { cam: ["icZykBahce"], orta: [C[0], g + F + 2, -C[1]], guc: 6, renk: "#cfe4ea", spot: 0.5, nokta: 0.4, ortam: 0.6, ton: { icZykYuz: [0.83, 0.67, 0.72], icZykKose: [0.83, 0.67, 0.72], icZykOrtu: [1.05, 0.72, 0.85], icZykDado: [0.8, 0.74, 0.74] } }); }, yama: { m: C, y: 15 }, yayDar: [-7, 9], yer,
    serbest: (x, y) => { const [a, b] = ic(x, y), m = Math.max(Math.abs(a), Math.abs(b), (Math.abs(a) + Math.abs(b)) * 0.7071); if (m < 2.4) return !(b < 0.95 && Math.abs(a) < 1.9); if (b > 2.4 && b < 5 && Math.abs(a) < 0.4) return true; if (Math.max(Math.abs(a), Math.abs(b)) < 3.5) return false; return undefined; },
    dolu: [POL], sil: (b) => { const [a, q] = ic(...b.m); return Math.hypot(a, q) < 6 || b.p.some(([x, y]) => { const [u, v] = ic(x, y); return Math.abs(u) < 4 && Math.abs(v) < 4; }); },
    alan: [["cim", [Q(5.4, -14), Q(14, -14), Q(14, 14), Q(5.4, 14)]], ["cim", [Q(-14, -14), Q(3, -14), Q(3, -6.6), Q(-14, -6.6)]], ["tasZ", [Q(-6, -6.4), Q(5.2, -6.4), Q(5.2, 7), Q(-6, 7)]]],
    agac: [["cinar", ...Q(5.6, 9.2), 0.85], ["cinar", ...Q(-7.6, -8.4), 1], ["cam", ...Q(-8.4, 7.6), 0.95], ["cinar", ...Q(-10.4, 0.6), 1.0], ["cinar", ...Q(1.2, -13.5), 1.1], ["cam", ...Q(-12.8, -4.2), 1.1], ["cinar", ...Q(-12.6, 7.4), 1.05], ["cinar", ...Q(10.4, 11.4), 1.0], ["cam", ...Q(-3.4, 12.6), 1.1], ["cinar", ...Q(-4.6, -13), 0.95]], yuru: [...Q(9.6, -2.4), ...C]
  };
  o.bakisSec = () => { const dikey = globalThis.innerWidth < globalThis.innerHeight * 0.8; o.bakis = { u: yonV(AZ + 14), e: 0.05, d: dikey ? 21 : 14.6 }; }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [W(10.4, -2.7, 1.7), W(9.6, -2.4, 1.7)], bak: W(1.5, 0, 3.4), ad: "Zeynep Hanım ve Yusuf Kâmil Paşa Türbesi", yazi: "Hastane, okul ve çeşme gibi hayırlar yaptıran çiftin türbesidir. Sadrazam Yusuf Kâmil Paşa 1876’da vefat edince hastanenin bahçesine defnedildi; türbeyi 1880’de eşi Zeynep Hanım yaptırdı." },
    { yol: [W(8.8, -2.0, 1.72), W(7.9, -1.5, 1.75)], bak: W(3.1, 0.1, 3.05), ad: "Mermer pencere", yazi: "Sarı sıvalı duvarda, üçgen alınlıklı mermer bir çerçeve ve demir parmaklık vardır. Köşelerde uzunlu kısalı mermer taşlar, üstte geniş bir saçak dolaşır. Kurşun kubbenin yüksekliği yaklaşık çizildi." },
    { yol: [W(6.6, 3.0, 1.8), W(5.4, 6.6, 1.8), W(1.6, 7.4, 1.8)], bak: W(0, 3.0, 2.5), ad: "Giriş", yazi: "Türbe sekizgen planlıdır, fakat köşeleri dar olduğu için dışarıdan dört yüzlü görünür. Kapı hiçbir fotoğrafta görünmediğinden yeri ve biçimi yaklaşık çizildi." },
    { yol: [W(0, 5.6, 1.95), W(0, 2.85, F + 1.68)], bak: W(0, -0.6, F + 1.45), ad: "Türbenin içi", yazi: "Yeşil örtülü sandukalardan soldakinin levhasında Yusuf Kâmil Paşa’nın, ortadakinde Zeynep Hanım’ın adı yazar. Sağdaki üçüncü sandukada ad levhası görünmüyor. Burada bir Fâtiha okunur." },
    { yol: [W(0, 2.1, F + 1.6)], bak: W(0, -1.4, F + 4.3), ad: "Boyalı tavan", yazi: "Duvarlar ve sekiz dilimli tavan, kıvrık yapraklar ve çiçeklerle boyanmıştır. Tavanın üst bölümü fotoğrafta görünmediği için yaklaşık çizildi." }
  ];
  o.insan = () => [];
  const T = takim(S, "zyk", { r, L: R.tas, dz: R.harc }), { Y, sec, pano, kutu } = T;
  function alinlik(M, m, h) { // konsollu üçgen alınlık; h çerçevenin üstü
    const b = 1.0, t = 0.42, c = R.mermer, uv = [0, 0, 0.3, 0, 0.3, 0.05, 0, 0.05], D = (a, b2, c2, d, renk) => Y("Mermer").dort(M(...a), M(...b2), M(...c2), M(...d), uv, renk);
    for (const e of [-1, 1]) { const u = m + e * 0.84; kutu("zykMermer", M, u, h - 0.3, 0.13, 0.34, 0, 0.1, c[0]); kutu("zykMermer", M, u, h - 0.02, 0.15, 0.09, 0, 0.17, c[2]); kutu("zykMermer", M, u, h - 0.38, 0.09, 0.09, 0, 0.06, c[1]); }
    kutu("zykMermer", M, m, h - 0.04, 1.54, 0.12, 0, 0.06, c[1]); kutu("zykMermer", M, m, h + 0.07, 2 * b - 0.12, 0.05, 0, 0.2, c[1]); kutu("zykMermer", M, m, h + 0.12, 2 * b, 0.06, 0, 0.27, c[2]); const H = h + 0.18; pano("zykSiva", M, [[m - b + 0.06, H], [m + b - 0.06, H], [m, H + t - 0.04]], 0.07, R.siva);
    const ku = [[m - b, H], [m, H + t], [m + b, H]], al = [[m - b + 0.2, H], [m, H + t - 0.1], [m + b - 0.2, H]], us = (v) => [v[0], v[1] + 0.055];
    for (const [p, q] of [[0, 1], [1, 2]]) { D([...al[p], 0.2], [...al[q], 0.2], [...ku[q], 0.2], [...ku[p], 0.2], c[0]); D([...al[q], 0.2], [...al[p], 0.2], [...al[p], 0.06], [...al[q], 0.06], kar(c[1], 0.7)); D([...ku[p], 0.27], [...ku[q], 0.27], [...us(ku[q]), 0.27], [...us(ku[p]), 0.27], c[2]); D([...us(ku[p]), 0.27], [...us(ku[q]), 0.27], [...us(ku[q]), 0], [...us(ku[p]), 0], kar(c[0], 0.8)); D([...ku[q], 0.27], [...ku[p], 0.27], [...ku[p], 0.2], [...ku[q], 0.2], kar(c[1], 0.7)); }
  }
  function sove(M, m, w, h0, h1, d) { // oluklu mermer çerçeve
    const s = 0.2, c = R.mermer; for (const e of [-1, 1]) kutu("zykMermer", M, m + e * (w + s / 2), h0, s, h1 - h0, -d, 0.035, c[0]); kutu("zykMermer", M, m, h1, 2 * (w + s), s + 0.02, -d, 0.035, c[2]);
    profil(Y("Mermer"), (u, h, q = 0) => M(u, h, q + 0.035), [[m - w - 0.02, h0], [m - w - 0.02, h1 + 0.02], [m + w + 0.02, h1 + 0.02], [m + w + 0.02, h0]], silK(0.16, 0.03), c[1]); alinlik(M, m, h1 + s + 0.05);
  }
  function pencere(M, m) {
    const w = PW, h0 = P0, h1 = P1; sove(M, m, w, h0, h1, 0.45); kutu("zykMermer", M, m, h0 - 0.1, 2 * w + 0.56, 0.1, -0.45, 0.1, R.mermer[2]);
    // Demir parmaklık: iki ucu mızraklı düşey çubuklar
    const n = cep ? 7 : 9, c = R.demir; for (let i = 0; i <= n; i++) { const x = m - w + 0.05 + (i * (2 * w - 0.1)) / n; cubuk(S, "zykBoya", M(x, h0 + 0.04, 0.05), M(x, h1 - 0.12, 0.05), 0.011, c, 5); if (!cep) for (const h of [h1 - 0.08, h0 + 0.07]) Y("Boya").dort(M(x - 0.022, h, 0.055), M(x, h - 0.07, 0.055), M(x + 0.022, h, 0.055), M(x, h + 0.07, 0.055), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], c); }
    for (const h of [h0 + 0.14, h0 + 0.8, h0 + 1.5, h1 - 0.22]) kutu("zykBoya", M, m, h, 2 * w + 0.02, 0.03, 0.035, 0.06, c);
    // Yeşil sürme çerçeve
    for (const x of [-w + 0.035, 0, w - 0.035]) kutu("zykBoya", M, m + x, h0, 0.06, h1 - h0, -0.28, -0.23, R.dograma); for (const h of [h0, h0 + 0.7, h0 + 1.42, h1 - 0.07]) kutu("zykBoya", M, m, h, 2 * w, 0.06, -0.28, -0.23, R.dograma); pano("zykCam", M, D4(m - w, m + w, h0, h1), -0.29);
  }
  function kapi(M, m) {
    const w = KW, h0 = F, h1 = F + KH; sove(M, m, w, h0, h1, 0.45); for (const e of [-1, 1]) { const K = (u, h, d = 0) => M(m + e * (w + 0.06 + (e > 0 ? u : w - u)), h, -0.57 - d); kutu("zykBoya", K, w / 2, h0 + 0.01, w - 0.02, KH - 0.62, 0, 0.05, R.kapi); for (const [a, b] of [[0.14, 0.62], [0.94, 0.98]]) kutu("zykBoya", K, w / 2, h0 + a, w - 0.2, b, 0.05, 0.065, kar(R.kapi, 1.25)); }
    kutu("zykBoya", M, m, h1 - 0.6, 2 * w, 0.07, -0.42, -0.34, R.kapi); pano("zykCam", M, D4(m - w, m + w, h1 - 0.55, h1), -0.38); for (const x of [-0.28, 0, 0.28]) kutu("zykBoya", M, m + x, h1 - 0.55, 0.035, 0.55, -0.4, -0.35, R.kapi);
    for (let i = 0; i < 3; i++) { const h = F - 0.02 - i * 0.15, d = 0.95 + i * 0.32, c = M(m, 0, d / 2 - 0.2); S.kutu("zykMermer", [c[0], c[1]], M.t, g - 0.1, 2.3 + i * 0.5, d + 0.4, h + 0.1, kar(sec(R.mermer), 0.95), 0.8); }
  }
  function govde() {
    const M = POL.map((p, i) => yuz(p, POL[(i + 1) % 8])), c = R.mermer;
    // Basamaklar ve mermer kaide
    silmeCok(Y("Mermer"), of(0.12), g - 0.25, [[0.72, 0, 0.8], [0.74, 0.37, 0.92], [0.72, 0.4, 1.02], [0.44, 0.4, 1], [0.44, 0.52, 0.88], [0.42, 0.55, 1.02], [0.18, 0.55, 1], [0.18, 0.66, 0.88], [0.16, 0.69, 1.02], [0.06, 0.69, 0.95], [0.05, 0.78, 0.9], [-0.06, 0.84, 1]], c[0]);
    M.forEach((m, i) => { const kapili = i === 2, B = (u, h, d = 0) => m(u, h, d + 0.08), x0 = m.l / 2 - KW - 0.18, x1 = m.l / 2 + KW + 0.18; for (const L of kapili ? [[-0.03, x0, 0.5, 1.44], [x1, m.l + 0.03, 0.5, 1.44], [x0, x1, 0.5, F - 0.1]] : [[-0.03, m.l + 0.03, 0.5, 1.44]]) pano("zykBlok", B, D4(...L), 0, [1, 1, 1], (u, h) => [(u + i * 1.3) / 4, h / 4]);
      if (i % 2) pano("zykSiva", m, D4(0, m.l, 1.4, 5.25), 0, R.siva); else { const w = kapili ? KW : PW, x0 = m.l / 2 - w - 0.02, x1 = m.l / 2 + w + 0.02; if (kapili) for (const L of [[0, x0, 1.4, 5.25], [x1, m.l, 1.4, 5.25], [x0, x1, F + KH, 5.25]]) pano("zykSiva", m, D4(...L), 0, R.siva); else pano("zykSiva", m, D4(0, m.l, 1.4, 5.25), 0, R.siva, undefined, [D4(x0, x1, P0 - 0.05, P1)]); kapili ? kapi(m, m.l / 2) : pencere(m, m.l / 2); } });
    // Pencere altı kuşağı; kapıda kesilir
    const kus = [[0.0, 0, 0.8], [0.13, 0.02, 0.85], [0.14, 0.06, 1.0], [0.1, 0.09, 0.9], [0.1, 0.14, 1.0], [0.0, 0.16, 1.05]], e = (d, v) => (v ? d * Math.tan(Math.PI / 8) : 0);
    M.forEach((m, i) => { for (const [u0, u1] of i === 2 ? [[0, m.l / 2 - KW - 0.2], [m.l / 2 + KW + 0.2, m.l]] : [[0, m.l]]) for (let j = 1; j < kus.length; j++) { const [d0, h0, t0] = kus[j - 1], [d1, h1] = kus[j], a = u0 === 0, b = u1 === m.l; Y("Mermer").dort(m(u0 - e(d0, a), 1.43 + h0, d0), m(u1 + e(d0, b), 1.43 + h0, d0), m(u1 + e(d1, b), 1.43 + h1, d1), m(u0 - e(d1, a), 1.43 + h1, d1), [u0 / 4, 0, u1 / 4, 0, u1 / 4, 0.03, u0 / 4, 0.03], kar(c[2], t0)); } });
    // Uzunlu kısalı köşe taşları
    const n = 16, y0 = 1.59, dh = (5.22 - y0) / n; M.forEach((m, i) => { for (const q of [0, 1]) for (let j = 0; j < n; j++) { const uz = (j + q + (i % 2)) % 2 === 0, w = i % 2 ? (uz ? 0.27 : 0.18) : uz ? 0.46 : 0.28; const x = q ? m.l - w / 2 : w / 2; kutu("zykMermer", m, x, y0 + j * dh + 0.016, w, dh - 0.03, 0, uz ? 0.05 : 0.036, kar(sec(c), (uz ? 1 : 0.9) + r() * 0.06)); kutu("zykMermer", m, x, y0 + j * dh - 0.014, w, 0.03, 0, 0.012, kar(c[1], 0.4)); if (uz) pano("zykSiva", m, D4(x - w / 2, x + w / 2, y0 + j * dh - 0.045, y0 + j * dh - 0.012), 0.003, kar(R.siva, 0.62)); } });
    // Silmelerin altından süzülen kara su izleri
    { const Z = izTakim({ ...T, r, cep }), G2 = POL.map((p, i) => yuz(p, POL[(i + 1) % 8])); G2.forEach((m) => { for (let i = 0; i < (cep ? 8 : 24); i++) { const u = 0.1 + r() * (m.l - 0.2), y = 0.03 + r() * 0.1; Z.leke("zykMermer", m, u, 5.6 - y, 0.006 + r() * 0.02, y, 0.0535, kar(c[1], 0.6 + r() * 0.25)); } }); }
    // Kuşak, friz, ağır saçak, geri çekilen üst duvar
    silmeCok(Y("Mermer"), POL, g + 5.2, [[0, 0, 0.5], [0.07, 0.02, 0.8], [0.08, 0.09, 1.02], [0.045, 0.1, 0.45], [0.06, 0.13, 0.9], [0.05, 0.15, 0.6], [0.05, 0.41, 0.96], [0.08, 0.42, 0.55], [0.09, 0.45, 1], [0.07, 0.465, 0.42], [0.14, 0.52, 0.85], [0.17, 0.555, 1], [0.17, 0.565, 0.4], [0.48, 0.6, 0.5], [0.5, 0.63, 0.95], [0.5, 0.74, 0.98], [0.47, 0.75, 0.4], [0.53, 0.78, 0.65], [0.6, 0.86, 0.95], [0.61, 0.9, 1.02]], c[0]); silmeCok(Y("Kursun"), POL, g + 6.1, [[0.61, 0, 0.75], [0.63, 0, 0.8], [0.63, 0.03, 1], [-0.1, 0.17, 1.5]], R.kursunK);
    silmeCok(Y("Mermer"), of(-0.06), g + 6.2, [[0.05, 0, 0.7], [0.05, 0.11, 0.95], [0.02, 0.12, 0.45], [0, 0.15, 0.95], [0, 0.43, 0.96], [0.04, 0.44, 0.5], [0.05, 0.47, 1], [0.03, 0.48, 0.42], [0.1, 0.54, 0.85], [0.2, 0.565, 0.5], [0.21, 0.63, 0.98], [0.185, 0.64, 0.4], [0.23, 0.69, 1.02]], c[0]); silmeCok(Y("Kursun"), of(-0.06), g + 6.89, [[0.23, 0, 0.8], [0.25, 0, 0.8], [0.25, 0.03, 1], [-0.5, 0.2, 1.4]], R.kursunK); S.torna("zykKursun", C, [[3.05, g + 6.97], [2.69, g + 7.08], [2.45, g + 7.085]], cep ? 24 : 48, kar(R.kursun, 0.9)); // kubbe eteği
    const z = g + 7.02; kubbe(S, "zykKursun", C, z, 2.55, 1.0, 24, R.kursun); S.torna("zykBoya", C, [[0.1, z + 0.98], [0.08, z + 1.06], [0.03, z + 1.1], [0.08, z + 1.18], [0.03, z + 1.26], [0.004, z + 1.45]], 12, R.pirinc);
  }
  function bahce() {
    Y("Yol").duz([Q(-6, -6.4), Q(5.2, -6.4), Q(5.2, 7), Q(-6, 7)], null, g + 0.005, [1, 1, 1], 4); const z = (p) => yer(p[0], p[1], S.ham(...p));
    const kenar = (a, b, h = 0.32) => { const p = Q(...a), q = Q(...b), l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.round(l / 1.1)); for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; S.kutu("zykMermer", [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], [(q[0] - p[0]) / l, (q[1] - p[1]) / l], g - 0.2, l / n - 0.012, 0.26, 0.2 + h, kar(sec(R.mermer), 0.92), 0.8); } };
    kenar([-6, -6.55], [5.1, -6.55]); kenar([5.35, -4.6], [5.35, 7], 0.08); // soldaki alçak taş kenarlı tarh, öndeki çim sınırı
    const top = (a, b, q, h, n = 380) => { const p = Q(a, b); cali(S, "zyk", p, z(p) - 0.05, { R: q, H: h, n: cep ? (n / 3) | 0 : n, L: R.cit, r, boy: 0.075 }); };
    for (let i = 0; i < 6; i++) top(5.85 + (i % 2) * 0.12, 1.5 + i * 0.68, 0.42, 0.62 + (i % 3) * 0.08); top(5.9, -5.3, 0.55, 1.15, 460); for (let i = 0; i < 8; i++) top(-5.2 + i * 1.3, -7.25, 0.5, 0.65 + (i % 3) * 0.12, 300); for (const [a, b, h] of [[7.4, 6.2, 1.6], [8.6, 7.6, 1.2], [6.9, 7.9, 1.9]]) top(a, b, 0.75, h, 560);
    for (let i = 0; i < (cep ? 160 : 1100); i++) { const p = r() < 0.6 ? Q(5.6 + r() * 8, -9 + r() * 18) : Q(-10 + r() * 14, -6.8 - r() * 5); ot(Y("Ot"), [...p, z(p)], 0.04 + r() ** 2 * 0.12, r, R.ot, 5); }
  }
  // Yol kıyısındaki sarmaşık ve çalı öbekleri, dökülmüş yapraklar, siyah lamba direği, soldaki iri sedir
  function cevre() {
    const A2 = sokakK(S, 71); agacKoy(S, [["cam", Q(1.6, -9.6), 1.0, "ladin"], ["cinar", Q(6.4, 6.6), 0.8, "ihlamur"], ["cinar", Q(-1.4, 11.2), 1.35, "ihlamur"]]);
    caliKoy(S, [[Q(6.0, -3.4), 0.42], [Q(6.4, 5.1), 0.75], [Q(7.3, 4.6), 0.6], [Q(6.2, 0.2), 0.34], [Q(6.3, 1.0), 0.36], [Q(6.1, 1.9), 0.38], [Q(6.35, 2.8), 0.4], [Q(6.15, 3.7), 0.45]]);
    A2.direk(Q(6.9, 5.0), 3.9, { k: 0, c: "#17191a", R: 0.06 }); A2.yaprak(Q, 520, (q) => [5.5 + q() * 6, -7 + q() * 15], ["#8a5a30", "#a4713c", "#6e4a2a", "#b98c4c"], { boy: 0.1 }); A2.yaprak(Q, 90, (q) => [3.6 + q() * 1.7, -6 + q() * 12], ["#8a5a30", "#a4713c", "#6e4a2a"], { boy: 0.08, z: g + 0.01 });
  }
  o.yap = () => { const bos = (x, y) => Math.hypot(x - C[0], y - C[1]) < 11.5; aralikAc(S, o, bos); ayikla(S, o, (x, y) => !bos(x, y)); govde(); bahce(); cevre(); icKur(S, o, T); };
  return o;
}
