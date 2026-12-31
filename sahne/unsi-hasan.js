// ÜNSÎ HASAN EFENDİ TÜRBESİ (Sirkeci, Aydınoğlu Tekkesi'nin yeri): moloz taş ve tuğladan kare gövde, testere tuğla saçak, basık kubbe.
// Dayanak: Kayra'nın Commons'taki 2025 tarihli üç fotoğrafı; yönler ve yer, fotoğrafların çekim konumu ile yön kaydından, komşu binalar OpenStreetMap'ten.
// Yapı haritada yoktur; yeri fotoğraf konumlarından hesaplandı (birkaç metre yanılabilir). Tahminler: ölçüler (pencere ve kapı boyundan), arka ve güneybatı yüzün örgüsü, hazirenin arkada kalan kısmı.
// Yerel eksen: a öne bakanın sağına (güneybatıya, hazireye), b önden dışa (kuzeybatıya); (0, 0) türbenin ortası.
import { orgu, EN, PEN } from "./unsi-hasan-duvar.js";
import { yum } from "./bursa-ortak.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { tasDuvar, duzM, ot, ag } from "./uc-kumbetler-orgu.js";
import { takim, sirala } from "./tahir-zuhre-orgu.js";
import { egik, kiremit } from "./ahmed-gazi-becin-ortak.js";
import { ayikla, dikTas } from "./fatma-hanim-ortak.js";
import { PI, kar, yayN, aralikAc } from "./cimcime-ortak.js";
import { uhMalzeme, R } from "./unsi-hasan-doku.js";
import { icKur, uhCanli } from "./unsi-hasan-ic.js";
import { cevre30, YES } from "./cevre30.js";

const AZ = (326 * PI) / 180, A = 2.3, H = 4.6, HK = 4.92, BA = -3.19, BE = 0.265, BH = 4.75, S1 = 0.64, S2 = 1.62, SX = 6.9; // BA komşu duvarın yüzü, S1 üst sekinin, S2 hazirenin kotu
const D4 = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]];
export function unsiHasan(S) {
  const kay = S.t?.kay || [0, 0], n = [Math.sin(AZ), Math.cos(AZ)], t = [-n[1], n[0]], C = [11.5 - kay[0], 3.5 - kay[1]], P = (a, b) => [C[0] + t[0] * a + n[0] * b, C[1] + t[1] * a + n[1] * b], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * t[0] + Y * t[1], X * n[0] + Y * n[1]]; };
  const g = S.ham(...C), W = (a, b, h) => [...P(a, b), g + h], r = rasgele(1723), cep = !!S.cep, Q = (a0, a1, b0, b1) => [P(a0, b0), P(a1, b0), P(a1, b1), P(a0, b1)], zem = (a, b) => (b < -4.3 && a > 3 ? S2 : b < -5.6 && a > -3.8 ? S2 : -0.12);
  const o = {
    C, g, P, W, n, dU: t, T: P, merkez: C, yari: 5, on: n, tepe: 6.3, vakit: "ogle", hedefKay: [0, 0], engeller: [], insanOto: 0, icKat: g + 0.2, icMerkez: C, icMalzeme: () => uhMalzeme(S.cep), icCanli: (K, s) => uhCanli(o, S, K, s), yama: { m: P(1, 1), y: 13 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, -8 - a, a - 9), Math.max(0, -8 - b, b - 9)), z = g + zem(a, b) - 0.05; return z + (h - z) * yum(0, 9, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y), q = Math.max(Math.abs(a), Math.abs(b)); if (q < 1.75) return !(Math.abs(b + 0.28) < 0.72 && a > -0.9 && a < 1.7); if (q < A + 0.2) return a < 0 && Math.abs(b + 0.95) < 0.4; if (a < BA - BE * b + 0.2 && a > -11 && b < 7 && b > -5) return false; if (a < -A && b < -1.35 && b > -5) return false; if (b < -2.5 && b > -12 && a > -8 && a < 11) return false; if (b < 4.9 && b > -2.9 && a > 1.8 && a < 11) return false; return undefined; },
    dolu: [[P(BA + 5 * BE, -5), P(BA - 6.6 * BE, 6.6), P(-8.6 - 6.6 * BE, 6.6), P(-8.6 + 5 * BE, -5)]], sil: (b) => { const [a, c] = ab(...b.m); return a > -10 && a < 7 && c > -7 && c < 7; },
    alan: [["tasZ", Q(-4, 9, -3, 9)], ["cim", Q(-4, 9.5, -8, -2.6)]], agac: [["cinar", ...P(0.6, -6.4), 1.05], ["cinar", ...P(6.6, -7.2), 0.85]],
    yayDar: [-12, 0], bakis: { u: n, e: 0.14, d: 9.6 }, yuru: [...P(5.5, 6.4), ...P(1, 5.6)]
  };
  o.bakisSec = () => { const dik = globalThis.innerWidth < globalThis.innerHeight * 0.8, f = ((dik ? 252 : 278) * PI) / 180; Object.assign(o.bakis, { u: [Math.sin(f), Math.cos(f)], e: dik ? 0.14 : 0.13, d: dik ? 14 : 11 }); }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [W(5, 7.2, 1.75), W(2.9, 6.6, 1.7)], bak: W(-0.2, 0.4, 2.35), ad: "Ünsî Hasan Efendi Türbesi", yazi: "Gülhane yakınında, 1960’larda yıkılan Aydınoğlu Tekkesi’nin yerindedir. Kare planlı bu küçük yapı moloz taş ve tuğlayla örülmüştür; üstünü basık bir kubbe örter." },
    { yol: [W(0.4, 6.2, 1.7), W(-0.7, 5.3, 1.6)], bak: W(-0.4, A, 1.95), ad: "Taş ve tuğla duvar", yazi: "Pencereyi taş söve çevirir, üstünde tuğladan bir hafifletme kemeri bulunur. Duvarın dibindeki mermer levha, burada yatan zatı ve tekkeyi tanıtır." },
    { yol: [W(-2.4, 5.6, 1.7), W(-3.05, 4.3, 1.65)], bak: W(-2.6, -0.9, 1.5), ad: "Kapıya giden aralık", yazi: "Türbenin kapısı, yandaki yapıyla arasında kalan dar geçide açılır." },
    { yol: [W(-2.62, -0.9, 1.65), W(-1.95, -0.95, 1.7), W(-1.45, 0.95, 1.78)], bak: W(0.75, -0.6, 1.12), ad: "Türbenin içi", yazi: "Kabri yeşil demir bir parmaklık çevirir. Örtüde kelime-i tevhid ile “Şefaatim, ümmetimden büyük günah işleyenler içindir” hadisi yazılıdır; duvardaki levhada besmele vardır." },
    { yol: [W(-0.6, 1.0, 1.8), W(0.35, 1.05, 1.82)], bak: W(1.2, -0.75, 1.3), ad: "Huzurda", yazi: "Hasan Ünsî Efendi, Karabaş-ı Velî’nin yanında yetişti ve bu tekkede uzun yıllar irşad etti. 1723’te vefat etti. Burada sessizce Fâtiha okunur." }
  ];
  o.insan = () => [];
  const T = takim(S, "uh", { r, L: R.tugla, dz: R.harc }), { Y, sec, pano, yanlar, kutu, moloz, kemer } = T, yz = (k) => duzM(C, AZ + (k * PI) / 2, A, g), KR = (r2) => kar(R.kiremit[(r2() * 5) | 0], 0.8 + r2() * 0.3);
  // Duvar yüzü: fotoğrafa bakılarak çizilen örgü, taşların çıkıntısı yüzeye işlenmiş. xp pencerenin ekseni
  const OR = orgu(); function duvar(M, xp, del) {
    const X = [...new Set([-A, A, ...del.flatMap((q) => [q[0], q[1]])])].sort((a, b) => a - b), ad = cep ? 0.13 : 0.062; for (let i = 0; i + 1 < X.length; i++) { const [a, b] = [X[i], X[i + 1]], m = (a + b) / 2, D = del.filter((q) => q[0] < m && q[1] > m).sort((p, q) => p[2] - q[2]), Z = []; let h = -0.4; for (const q of D) { if (q[2] > h) Z.push([h, q[2]]); h = Math.max(h, q[3]); } Z.push([h, H + 0.02]);
      for (const [y0, y1] of Z) { const n = Math.max(1, Math.round((b - a) / ad)), k = Math.max(1, Math.round((y1 - y0) / ad)); ag(Y("Orgu"), (s, t) => { const u = a + ((b - a) * s) / n, z = y0 + ((y1 - y0) * t) / k, kn = Math.min(1, (A - Math.abs(u)) / 0.05, ...del.map((q) => Math.hypot(Math.max(0, q[0] - u, u - q[1]), Math.max(0, q[2] - z, z - q[3])) / 0.04)); return M(u, z, (OR.yuk(u - xp, z) - 0.42) * 0.19 * kn); }, n, k, () => [1, 1, 1], (s, t) => [(a + ((b - a) * s) / n - xp) / EN + 0.5, Math.max(0.004, (y0 + ((y1 - y0) * t) / k) / EN)]); } }
  }
  function pencere(M, x) {
    const { w, y0, y1 } = PEN, c = R.yesil, p = D4(x - w, x + w, y0, y1), k = kar(R.sove[1], 0.8); yanlar("uhTas", M, [...p, p[0]], 0, -0.4, k); pano("uhCam", M, p, -0.15);
    const cer = (d0, d1, e, uu, hh, q = 1) => { for (const u of uu) kutu("uhBoya", M, x + u * (w - e / 2), y0, e, y1 - y0, d0, d1, kar(c, q)); for (const h of hh) kutu("uhBoya", M, x, h, 2 * w, e, d0, d1, kar(c, q)); }; cer(-0.08, -0.015, 0.05, [-1, 1], [y0, y1 - 0.05]); cer(-0.16, -0.12, 0.07, [-1, -0.07, 0.07, 1], [y0, y0 + 1.0, y1 - 0.07], 0.9); kutu("uhBoya", M, x, y0 - 0.03, 2 * w + 0.03, 0.06, -0.16, 0.035, c);
    const nx = 5, ny = 8, d = -0.045; for (let i = 1; i < nx; i++) { const u = x - w + (2 * w * i) / nx; cubuk(S, "uhBoya", M(u, y0, d), M(u, y1, d), 0.012, R.demir, 5); if (!cep) for (let j = 1; j < ny; j++) { const h = y0 + ((y1 - y0) * j) / ny; cubuk(S, "uhBoya", M(u, h - 0.022, d), M(u, h + 0.022, d), 0.022, R.demir, 6); } } for (let j = 1; j < ny; j++) { const h = y0 + ((y1 - y0) * j) / ny; cubuk(S, "uhBoya", M(x - w, h, d), M(x + w, h, d), 0.012, R.demir, 5); } }
  function govde() {
    for (let k = 0; k < 4; k++) { const M = yz(k), kapi = k === 1, xp = [0.05, 0.885, -0.14, 0.28][k], del = [[xp - PEN.w, xp + PEN.w, PEN.y0, PEN.y1]], v = -0.95, vw = 0.42; if (kapi) del.push([v - vw, v + vw, -0.4, 2.12]); duvar(M, xp, del); pencere(M, xp); // k: 0 ön (KB), 1 kapı (KD), 2 arka (GD), 3 hazire (GB)
      if (kapi) { const p = [[v - vw, -0.4], [v - vw, 2.12], [v + vw, 2.12], [v + vw, -0.4]]; yanlar("uhTas", M, p, 0, -0.4, kar(R.sove[1], 0.85)); kutu("uhTas", M, v, 2.12, 1.15, 0.18, -0.2, 0.035, R.sove[1]); kutu("uhTas", M, v, -0.3, 2 * vw, 0.46, -0.3, 0.1, R.sove[2]); /* kanat içeri açık durur (unsi-hasan-ic.js) */ } }
    // Testere dişli tuğla saçak: her sıra biraz daha dışarıda
    const L = [[H - 0.08, 0.05], [H, 0.09], [H + 0.08, 0.13], [H + 0.16, 0.18], [H + 0.24, 0.22]]; for (let k = 0; k < 4; k++) { const M = yz(k); for (const [h, d] of L) { const l = A + d, c0 = kar(R.tugla[3], 0.42); kutu("uhTugla", M, 0, h, 2 * l, 0.022, -0.1, d - 0.03, c0); const m = Math.round((2 * l) / (cep ? 0.4 : 0.23)), w1 = (2 * l) / m; for (let i = 0; i < m; i++) kutu("uhTugla", M, -l + (i + 0.5) * w1, h + 0.014, w1 - 0.012 - r() * 0.02, 0.062 - r() * 0.01, -0.1, d - 0.014 + r() * 0.024, kar(sec(R.tugla), (0.4 + r() * 0.26) * (r() < 0.14 ? 0.7 : 1))); } kutu("uhKursun", M, 0, HK - 0.06, 2 * A + 0.54, 0.055, -0.1, 0.27, kar(R.kursunK, 0.8)); }
    const q = A + 0.27, z = g + HK, ks = Q(-q, q, -q, q), e0 = A - 0.35, icd = Q(-e0, e0, -e0, e0); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; Y("Kursun").dort([...ks[i], z], [...ks[j], z], [...icd[j], z + 0.2], [...icd[i], z + 0.2], [0, 0, 1.6, 0, 1.4, 0.3, 0.2, 0.3], R.kursun); } Y("Kursun").duz(icd, null, z + 0.2, R.kursun, 4);
    { const n = cep ? 32 : 64, m = 12; ag(Y("Kursun"), (i, j) => { const a = (i / n) * 2 * PI, f = (j / m) * (PI / 2) * 0.985, q = (1.84 + 0.02 * Math.abs(Math.cos(a * 4)) ** 24) * Math.cos(f); return [C[0] + Math.cos(a) * q, C[1] + Math.sin(a) * q, z + 0.14 + 1.08 * Math.sin(f)]; }, n, m, (i, j) => kar(R.kursun, 0.86 + 0.14 * (j / m)), (i, j) => [(i / n) * 5, j * 0.12]); }
    if (!cep) for (let i = 0; i < 8; i++) { const a = (i / 8) * 2 * PI, X = (f) => [C[0] + Math.cos(a) * 1.85 * Math.cos(f), C[1] + Math.sin(a) * 1.85 * Math.cos(f), z + 0.145 + 1.08 * Math.sin(f)]; for (let j = 0; j < 8; j++) cubuk(S, "uhKursun", X((j / 8) * 1.5), X(((j + 1) / 8) * 1.5), 0.018, kar(R.kursunK, 0.9), 5); } const y = z + 1.19; S.torna("uhDuz", C, [[0.17, y], [0.15, y + 0.06], [0.08, y + 0.1], [0.07, y + 0.15], [0.13, y + 0.22], [0.14, y + 0.28], [0.08, y + 0.37], [0.05, y + 0.42], [0.1, y + 0.49], [0.1, y + 0.54], [0.045, y + 0.63], [0.035, y + 0.7], [0.055, y + 0.75], [0.004, y + 0.92]], 14, R.alem);
  }
  function cevre() {
    const B = "uhBeton", bt = (a0, a1, b0, b1, h, e = 0.6, c = R.beton) => { const m = P((a0 + a1) / 2, (b0 + b1) / 2); S.kutu(B, m, t, g + h - e, a1 - a0, b1 - b0, e, c, 0.8); }, dz = (b, s, a0 = 0) => (a, h, z = 0) => W(s * a + a0, b + s * z, h);
    Y("Beton").duz(Q(-5, 9, -2.8, 9), null, g + 0.012, R.beton, 4); Y("Beton").duz(Q(-4, 2.75, -4.6, -2.3), null, g + 0.012, R.beton, 4);
    // Sağda hazireye çıkan basamaklar ve seki; önde alçak eğri set
    bt(-2.5, 1.97, 2.28, 2.52, 0.07, 0.2, kar(R.beton, 1.35)); bt(-2.62, -2.28, -1.4, 2.52, 0.07, 0.2, kar(R.beton, 1.3)); bt(1.97, 2.4, 2.3, 4.7, S1 / 2); bt(2.38, SX, -2.7, 4.7, S1);
    { const n1 = cep ? 10 : 20, yol = Array.from({ length: n1 + 1 }, (_, i) => { const f = i / n1; return [-3.4 + 5.6 * f, 3.4 + 0.5 * f + 0.06 * Math.sin(f * 7)]; }); for (let i = 0; i < n1; i++) { const [p, q] = [yol[i], yol[i + 1]], d = [q[0] - p[0], q[1] - p[1]], l = Math.hypot(...d), v = [-d[1] / l, d[0] / l], k = 0.13, h = 0.17, X = (z, s, y) => W(z[0] + v[0] * s, z[1] + v[1] * s, y), c = kar(R.betonK, 0.95 + r() * 0.1), uv = [i * 0.1, 0, i * 0.1 + 0.1, 0, i * 0.1 + 0.1, 0.07, i * 0.1, 0.07]; Y("Beton").dort(X(p, k, h), X(q, k, h), X(q, -k, h), X(p, -k, h), uv, c); Y("Beton").dort(X(p, -k, h), X(q, -k, h), X(q, -k - 0.02, 0), X(p, -k - 0.02, 0), uv, kar(c, 0.8)); Y("Beton").dort(X(q, k, h), X(p, k, h), X(p, k + 0.02, 0), X(q, k + 0.02, 0), uv, kar(c, 0.8)); } if (!cep) for (let i = 0; i < 40; i++) { const f = r(), a = -3.2 + 5.2 * f; ot(Y("Ot"), W(a, 3.62 + 0.5 * f + r() * 0.25, 0.01), 0.08 + r() * 0.16, r, R.ot, 4); } }
    // Hazire duvarı, yeşil parmaklık ve taşlar
    bt(2.75, SX, -2.95, -2.7, S2 + 0.08, 2.2, R.betonK); bt(SX, SX + 0.25, -2.95, 4.7, S2 + 0.08, 2.2, R.betonK); bt(-3.9, 2.75, -4.75, -4.5, S2 + 0.08, 2.2, R.betonK); bt(2.7, 2.95, -4.6, -2.8, S2 + 0.08, 2.2, R.betonK);
    Y("Beton").duz(Q(2.8, 11, -7, -2.9), null, g + S2, R.betonK, 4); Y("Beton").duz(Q(SX + 0.2, 11, -2.9, 4.7), null, g + S2, R.betonK, 4); Y("Beton").duz(Q(-3.9, 2.9, -7, -4.7), null, g + S2, R.betonK, 4);
    { const at = (a, h) => W(SX + 0.12, 5.4 - a, S2 + 0.08 + h), m = cep ? 14 : 34; for (const h of [0.08, 0.62]) cubuk(S, "uhBoya", at(4.9, h), at(9, h), 0.014, R.yesil, 5); for (let i = 0; i <= m; i++) { const a = 4.9 + (4.1 * i) / m; cubuk(S, "uhBoya", at(a, 0), at(a, 0.74), 0.008, R.yesil, 4); } }
    const M = [[3.4, -3.5, "kavuk", 1.25], [4.3, -3.7, "levha", 1.05], [5.2, -3.6, "kavuk", 1.4], [6.3, -3.8, "levha", 1.2], [7.3, -3.6, "kavuk", 1.1], [3.8, -5.0, "levha", 1.2], [5.0, -5.2, "kavuk", 1.3], [6.4, -5.1, "levha", 1.0], [1.9, -5.4, "kavuk", 1.2], [-1.2, -5.5, "levha", 1.1], [-2.4, -5.3, "kavuk", 1.2], [7.6, -2.0, "kavuk", 1.35], [8.3, -1.1, "levha", 1.2], [8.7, -2.4, "kavuk", 1.2], [9.6, -1.7, "kavuk", 1.4], [9.2, 4.3, "levha", 1.1], [10.2, -0.9, "kavuk", 1.25]]; for (const [a, b, tip, y] of M) dikTas(S, "uhDuz", P(a, b), g + S2, t, { tip, H: y, w: 0.13, c: kar(sec(R.mezar), 0.85 + r() * 0.15), r, cep });
    dikTas(S, "uhDuz", P(5.9, -0.2), g + S1, t, { tip: "yuvarlak", H: 0.95, w: 0.13, c: R.mezar[1], r, cep }); for (let i = 0; i < (cep ? 30 : 120); i++) { const yan = r() < 0.45, a = yan ? SX + 0.3 + r() * 2.4 : -3.5 + r() * 12, b = yan ? -2.8 + r() * 6 : -4.9 - r() * 2.6; ot(Y("Ot"), W(a, b, S2 - 0.02), 0.14 + r() * 0.3, r, R.ot, 5); }
    // Dipteki mermer levha
    { const Z = (u, h, d = 0) => W(-1.95 + u, A + 0.36 - h * 0.26 + d, h); pano("uhLevha", Z, D4(-0.36, 0.36, 0.02, 0.9), 0.02, [1, 1, 1], (u, h) => [(u + 0.36) / 0.72, (h - 0.02) / 0.88]); yanlar("uhDuz", Z, [...D4(-0.36, 0.36, 0.02, 0.9), [-0.36, 0.02]], 0.02, -0.02, R.alem); }
    // Geçitteki paspas ve kapının önünde duran kıvrım dallı demir kanat
    { const m = [-2.78, 0.1], k = 0.36; Y("Beton").duz([P(m[0] - k, -1.1), P(m[0] + k - 0.02, -1.0), P(m[0] + k - 0.25, 1.0), P(m[0] - k - 0.25, 1.0)], null, g + 0.03, [0.17, 0.16, 0.15], 4); const Z = (u, h) => W(-2.86 + u, -1.5, h), ln = (p, q, e = 0.01) => cubuk(S, "uhBoya", Z(...p), Z(...q), e, R.demir, 5), w = 0.52; for (const h of [0.08, 0.86, 1.62]) ln([0, h], [w, h], 0.014); for (const u of [0, w]) ln([u, 0.04], [u, 1.74], 0.016); for (const u of [w / 3, (2 * w) / 3]) ln([u, 0.08], [u, 1.62], 0.008);
      const kv = (cx, cy, q, yon, bas) => { const n = 16; let o; for (let i = 0; i <= n; i++) { const t = i / n, f = bas + yon * t * 4.6, e = q * (1 - 0.78 * t), p = [cx + Math.cos(f) * e, cy + Math.sin(f) * e]; if (o) ln(o, p, 0.007); o = p; } }; if (!cep) for (const [y0, y1] of [[0.12, 0.82], [0.9, 1.58]]) for (const s of [-1, 1]) { kv(w / 2 + s * 0.125, y0 + 0.17, 0.115, s, PI / 2); kv(w / 2 + s * 0.125, y1 - 0.17, 0.115, -s, -PI / 2); kv(w / 2 + s * 0.125, (y0 + y1) / 2, 0.085, s, 0); } }
  }
  // Soldaki krem sıvalı komşu yapı: yalnız geçide bakan yüzü fotoğrafta, içi tuğla dolu iki kör kemer
  function komsu() {
    const b0 = -5, b1 = 6.6, a0 = -8.6, eg = (a, b, h) => W(a - BE * b, b, h), M = (u, h, d = 0) => eg(BA + d, u, h), F = (u, h, d = 0) => eg(BA - u, b1 + d, h), G = (u, h, d = 0) => eg(a0 + u, b0 - d, h), N = (u, h, d = 0) => eg(a0 - d, -u, h), D = [[2.58, 0.5, 4.04], [-0.48, 0.42, 3.99]], pen = D.map(([x, w, y]) => [[x - w, 1.94], [x - w, y], ...yayN(w, w, y, 0, 16).map(([u, h]) => [u + x, h]).slice(1, -1), [x + w, y], [x + w, 1.94]]), Mu = (u, h, d = 0) => M(-u, h, d);
    pano("uhSiva", Mu, D4(-b1, -b0, -0.8, BH), 0, R.siva, undefined, pen.map((p) => p.map(([u, h]) => [-u, h]))); D.forEach(([x, w, y], i) => { const p = pen[i].map(([u, h]) => [-u, h]); yanlar("uhSiva", Mu, [...p, p[0]], 0, -0.09, kar(R.siva, 0.72)); tasDuvar(Y("Tugla"), (u, h, e = 0) => Mu(u, h, e - 0.08), sirala(1.94, y + w, 0.085), () => [-x - w, -x + w], { r, en: [0.18, 0.24], g: 0.01, gu: 0.012, dd: 0.02, derz: kar(R.harc, 0.7), kal: () => r() * 0.012, renk: (_, z) => kar([0.21, 0.09, 0.075], 0.8 + z() * 0.4) }); kutu("uhDuz", Mu, -x, 1.86, 2 * w + 0.14, 0.08, -0.16, 0.05, R.alem); });
    pano("uhSiva", F, D4(0, -a0 + BA, -0.8, BH), 0, R.siva); pano("uhSiva", G, D4(0, -a0 + BA, -0.8, BH), 0, R.siva); pano("uhSiva", N, D4(-b1, -b0, -0.8, BH), 0, R.siva);
    const om = (a0 + BA) / 2, e = 0.32, z = g + BH - 0.05, q = (a, b, h = 0) => [...P(a - BE * b, b), z + h], tp = 1.15; for (const [p, s, m] of [[q(BA + e, b1 + e), q(BA + e, b0 - e), q(om, (b0 + b1) / 2, tp)], [q(a0 - e, b0 - e), q(a0 - e, b1 + e), q(om, (b0 + b1) / 2, tp)]]) { const E1 = egik(p, s, m); kiremit(Y("Kiremit"), E1, E1.L, () => E1.l / 2, r, KR, { en: 0.26, boy: 0.5, k: cep ? 3 : 4 }); } for (const Z of [F, G]) { Y("Siva").dort(Z(0, BH), Z(-a0 + BA, BH), Z((-a0 + BA) / 2, BH + tp - 0.05), Z((-a0 + BA) / 2, BH + tp - 0.05), [0, 0, 1, 0, 0.5, 0.3, 0.5, 0.3], R.siva); }
  }
  o.yap = () => { aralikAc(S, o, (x, y) => { const [a, b] = ab(x, y); return a > -9.5 && a < 10 && b > -8 && b < 10; }); ayikla(S, o, (x, y) => { const [a, b] = ab(x, y); return !(a > -9.5 && a < 13 && b > -15 && b < 12); }); govde(); cevre(); komsu(); icKur(S, o, T); };
  // Çevre (30. tur): yalnız fotoğraflarda görülen parçalar
  return cevre30(S, o, (A) => {
    // Duvar dibindeki örgü sandalye, sağdaki setin üstünü örten yeşillik, yerde dökük yaprak
    A.sandalye([7.5, 5.4], [-0.72, 0.7]); for (const [x, y, R, H] of [[12.6, -3.0, 0.8, 1.0], [10.9, -3.4, 0.9, 1.15], [9.2, -3.7, 0.75, 0.9]]) A.cali([x, y], { R, H, n: 620, b: 0.08, K: YES.simsir }); A.dokuk([8.6, 2.6], 3.2, 170);
  });
}
