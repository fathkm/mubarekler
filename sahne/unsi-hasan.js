// ÜNSÎ HASAN EFENDİ TÜRBESİ (Sirkeci, Aydınoğlu Tekkesi'nin yeri): moloz taş ve tuğladan kare gövde, testere tuğla saçak, basık kubbe.
// Dayanak: Kayra'nın Commons'taki 2025 tarihli üç fotoğrafı; yönler ve yer, fotoğrafların çekim konumu ile yön kaydından, komşu binalar OpenStreetMap'ten.
// Yapı haritada yoktur; yeri fotoğraf konumlarından hesaplandı (birkaç metre yanılabilir). Tahminler: ölçüler (pencere ve kapı boyundan), arka ve güneybatı yüzün örgüsü, hazirenin arkada kalan kısmı.
// Yerel eksen: a öne bakanın sağına (güneybatıya, hazireye), b önden dışa (kuzeybatıya); (0, 0) türbenin ortası.
import { yum } from "./bursa-ortak.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { tasDuvar, duzM, ot } from "./uc-kumbetler-orgu.js";
import { takim, sirala } from "./tahir-zuhre-orgu.js";
import { egik, kiremit } from "./ahmed-gazi-becin-ortak.js";
import { ayikla, dikTas } from "./fatma-hanim-ortak.js";
import { PI, kar, yayN, aralikAc } from "./cimcime-ortak.js";
import { uhMalzeme, R } from "./unsi-hasan-doku.js";
import { icKur, uhCanli } from "./unsi-hasan-ic.js";

const AZ = (326 * PI) / 180, A = 2.8, H = 4.0, HK = 4.42, BA = -4.0, BH = 4.25, S1 = 0.62, S2 = 1.45; // BA komşu duvarın yüzü, S1 üst sekinin, S2 hazirenin kotu
const D4 = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]];
export function unsiHasan(S) {
  const kay = S.t?.kay || [0, 0], n = [Math.sin(AZ), Math.cos(AZ)], t = [-n[1], n[0]], C = [11.5 - kay[0], 3.5 - kay[1]], P = (a, b) => [C[0] + t[0] * a + n[0] * b, C[1] + t[1] * a + n[1] * b], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * t[0] + Y * t[1], X * n[0] + Y * n[1]]; };
  const g = S.ham(...C), W = (a, b, h) => [...P(a, b), g + h], r = rasgele(1723), cep = !!S.cep, Q = (a0, a1, b0, b1) => [P(a0, b0), P(a1, b0), P(a1, b1), P(a0, b1)], zem = (a, b) => (b < -4.3 && a > 3 ? S2 : b < -5.6 && a > -3.8 ? S2 : -0.12);
  const o = {
    C, g, P, W, n, dU: t, T: P, merkez: C, yari: 5, on: n, tepe: 6.1, vakit: "aksam", hedefKay: [0, 0], engeller: [], insanOto: 0, icKat: g + 0.06, icMerkez: C, icMalzeme: () => uhMalzeme(S.cep), icCanli: (K, s) => uhCanli(o, S, K, s), yama: { m: P(1, 1), y: 13 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, -8 - a, a - 9), Math.max(0, -8 - b, b - 9)), z = g + zem(a, b) - 0.05; return z + (h - z) * yum(0, 9, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y), q = Math.max(Math.abs(a), Math.abs(b)); if (q < 1.95) return !(Math.abs(b + 0.35) < 0.85 && a > -1.5 && a < 1.75); if (q < A + 0.25) return a < 0 && Math.abs(b + 1.2) < 0.4; if (a < BA + 0.25 && a > -9.5 && b < 6 && b > -5) return false; if (b < -2.5 && b > -12 && a > -8 && a < 11) return false; if (b < 2.6 && b > -2.5 && a > A && a < 4) return false; return undefined; },
    dolu: [Q(-9, -4, -5, 6)], sil: (b) => { const [a, c] = ab(...b.m); return a > -10 && a < 7 && c > -7 && c < 7; },
    alan: [["tasZ", Q(-4, 9, -3, 9)], ["cim", Q(-4, 9.5, -8, -2.6)]], agac: [["cinar", ...P(0.6, -6.4), 1.05], ["cinar", ...P(6.6, -7.2), 0.85]],
    yayDar: [-12, 0], bakis: { u: n, e: 0.14, d: 9.6 }, yuru: [...P(5.5, 6.4), ...P(1, 5.6)]
  };
  o.bakisSec = () => { const dik = globalThis.innerWidth < globalThis.innerHeight * 0.8, f = ((dik ? 252 : 278) * PI) / 180; Object.assign(o.bakis, { u: [Math.sin(f), Math.cos(f)], e: dik ? 0.14 : 0.13, d: dik ? 14 : 11 }); }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [W(5, 7.2, 1.75), W(2.9, 6.6, 1.7)], bak: W(-0.2, 0.4, 2.35), ad: "Ünsî Hasan Efendi Türbesi", yazi: "Gülhane yakınında, 1960’larda yıkılan Aydınoğlu Tekkesi’nin yerindedir. Kare planlı bu küçük yapı moloz taş ve tuğlayla örülmüştür; üstünü basık bir kubbe örter." },
    { yol: [W(0.4, 6.2, 1.7), W(-0.7, 5.3, 1.6)], bak: W(-0.5, A, 1.75), ad: "Taş ve tuğla duvar", yazi: "Pencereyi taş söve çevirir, üstünde tuğladan bir hafifletme kemeri bulunur. Duvarın dibindeki mermer levha, burada yatan zatı ve tekkeyi tanıtır." },
    { yol: [W(-2.6, 5.4, 1.7), W(-3.35, 3.4, 1.65)], bak: W(-2.95, -1.2, 1.5), ad: "Kapıya giden aralık", yazi: "Türbenin kapısı, yandaki yapıyla arasında kalan dar geçide açılır." },
    { yol: [W(-3.35, -1.2, 1.6), W(-2.3, -1.2, 1.6), W(-1.62, 0.95, 1.72)], bak: W(1.0, -0.75, 1.05), ad: "Türbenin içi", yazi: "Kabri yeşil demir bir parmaklık çevirir. Sandukanın örtüsü aslında yazılıdır; yazılar okunarak doğrulanamadığı icdin burada yerlerine dal bezemesi çizildi." },
    { yol: [W(-0.6, 1.4, 1.7), W(0.5, 1.45, 1.66)], bak: W(1.15, -0.5, 1.15), ad: "Huzurda", yazi: "Hasan Ünsî Efendi, Karabaş-ı Velî’nin yanında yetişti ve bu tekkede uzun yıllar irşad etti. 1723’te vefat etti. Burada sessizce Fâtiha okunur." }
  ];
  o.insan = () => [];
  const T = takim(S, "uh", { r, L: R.tugla, dz: R.harc }), { Y, sec, pano, yanlar, kutu, moloz, kemer } = T, yz = (k) => duzM(C, AZ + (k * PI) / 2, A, g), KR = (r2) => kar(R.kiremit[(r2() * 5) | 0], 0.8 + r2() * 0.3);
  // Moloz sırası, ardından iki üç sıra tuğla; h boyunca karartı (saçak akıntısı) ve dipte nem
  function orgu(M, U0, U1, h0, h1, delik) {
    const fz = r() * 9, kir = (u, h) => (1 - 0.32 * Math.max(0, Math.sin(u * 2.7 + fz) * Math.sin(u * 5.1 + fz * 2)) * Math.min(1, Math.max(0, (h - 1.2) / 2.8))) * (0.78 + 0.22 * Math.min(1, Math.max(0, h) / 0.6)), K = [...R.tas, ...R.tas, ...R.tugla.slice(0, 4), R.koyu[0]]; let h = h0;
    const D = (a, b) => { const L = delik.filter((d) => d.h0 < b - 0.01 && d.h1 > a + 0.01).sort((p, q) => p.u0 - q.u0); let u = U0; const X = []; for (const d of L) { if (d.u0 > u + 0.02) X.push([u, d.u0]); u = Math.max(u, d.u1); } if (u < U1 - 0.02) X.push([u, U1]); return X; };
    const dur = [...new Set(delik.flatMap((d) => [d.h0, d.h1]))].sort((a, b) => a - b); let tug = 0; while (h < h1 - 0.02) { let q = tug ? 0.1 + r() * 0.08 : 0.2 + r() * 0.2; const s = dur.find((d) => d > h + 0.02); if (s && h + q > s - 0.09) q = s - h; if (h + q > h1 - 0.09) q = h1 - h; for (const [a, b] of D(h, h + q)) { if (tug) tasDuvar(Y("Tugla"), M, Array.from({ length: 4 }, (_, i) => h + (q * i) / 3), () => [a, b], { r, en: [0.2, 0.42], g: 0.012, gu: 0.009, dd: 0.02, derz: R.harc, kal: () => (r() - 0.4) * 0.02, renk: (_, z, u, y) => kar(z() < 0.1 ? sec(R.tas, z) : sec(R.tugla, z), (0.8 + z() * 0.35) * kir(u, y)) }); else moloz(M, h, h + q, a, b, K, kar(R.harc, 0.92), { boy: cep ? [0.2, 0.36] : [0.09, 0.24], en: cep ? [0.2, 0.4] : [0.1, 0.42], ton: kir }); } h += q; tug = tug ? 0 : r() < 0.8 ? 1 : 0; }
  }
  function pencere(M, x, w, y0, y1, on) {
    const s = 0.17, k = R.sove; for (const e of [-1, 1]) kutu("uhTas", M, x + e * (w + s / 2), y0 - 0.02, s, y1 - y0 + 0.02, -0.3, 0.022, kar(sec(k), 0.95)); kutu("uhTas", M, x, y1, 2 * w + 2 * s + 0.16, 0.2, -0.3, 0.028, k[1]); kutu("uhTas", M, x, y0 - 0.16, 2 * w + 2 * s + 0.06, 0.16, -0.3, 0.05, k[0]);
    const p = D4(x - w, x + w, y0, y1); pano("uhCam", M, p, -0.24); const c = R.yesil; for (const u of [x - w + 0.03, x - 0.03, x + 0.03, x + w - 0.03]) kutu("uhBoya", M, u, y0, 0.055, y1 - y0, -0.24, -0.18, c); for (const h of [y0, y0 + (y1 - y0) * 0.68, y1 - 0.06]) kutu("uhBoya", M, x, h, 2 * w, 0.06, -0.24, -0.18, c);
    const nx = Math.round((2 * w) / 0.17), ny = Math.round((y1 - y0) / 0.17), d = -0.05; for (let i = 0; i <= nx; i++) { const u = x - w + (2 * w * i) / nx; cubuk(S, "uhBoya", M(u, y0, d), M(u, y1, d), 0.011, R.demir, 5); if (!cep) for (let j = 1; j < ny; j++) { const h = y0 + ((y1 - y0) * j) / ny; cubuk(S, "uhBoya", M(u, h - 0.02, d), M(u, h + 0.02, d), 0.02, R.demir, 6); } } for (let j = 0; j <= ny; j++) { const h = y0 + ((y1 - y0) * j) / ny; cubuk(S, "uhBoya", M(x - w, h, d), M(x + w, h, d), 0.011, R.demir, 5); }
    if (on) kemer(M, x, w + 0.05, 0.3, y1 + 0.36, 0.24, { d: 0.02, K: R.tugla }); }
  function govde() {
    const w = 0.45, y0 = 0.92, y1 = 2.32, s = 0.17, pd = (x, q = w) => [{ u0: x - q - s, u1: x + q + s, h0: y0 - 0.16, h1: y1 }, { u0: x - q - s - 0.08, u1: x + q + s + 0.08, h0: y1, h1: y1 + 0.2 }], kd = (x) => ({ u0: x - 0.62, u1: x + 0.62, h0: y1 + 0.2, h1: y1 + 0.96 });
    for (let k = 0; k < 4; k++) { const M = yz(k), kapi = k === 1; // k: 0 ön (KB), 1 kapı (KD), 2 arka (GD), 3 hazire (GB)
      const x = 0, xp = kapi ? 1.72 : 0, dl = [...pd(xp, kapi ? 0.38 : w)]; if (!kapi) dl.push(kd(x)); if (kapi) dl.push({ u0: -1.8, u1: -0.6, h0: -0.6, h1: 2.24 }); orgu(M, -A, A, -0.4, H, dl);
      if (!kapi) { pano("uhDuz", M, D4(x - 0.62, x + 0.62, y1 + 0.2, y1 + 0.96), 0.0, kar(R.harc, 0.95)); if (!cep) for (let i = 0; i < 14; i++) { const u = x - 0.5 + r(), h = y1 + 0.24 + r() * 0.12; kutu("uhTugla", M, u, h, 0.16 + r() * 0.1, 0.045, 0, 0.012, kar(sec(R.tugla), 0.9 + r() * 0.2)); } }
      pencere(M, xp, kapi ? 0.38 : w, y0, y1, !kapi);
      if (kapi) { const v = -1.2; for (const e of [-1, 1]) kutu("uhTas", M, v + e * 0.51, -0.3, 0.18, 2.34, -0.3, 0.03, R.sove[0]); kutu("uhTas", M, v, 2.04, 1.2, 0.2, -0.3, 0.035, R.sove[1]); kutu("uhTas", M, v, -0.3, 1.1, 0.36, -0.3, 0.16, R.sove[2]); pano("uhBoya", M, D4(v - 0.42, v + 0.42, 0.06, 2.04), -0.22, kar(R.yesil, 0.85)); for (const e of [-1, 1]) for (const [h, b] of [[0.2, 0.7], [1.05, 0.85]]) kutu("uhBoya", M, v + e * 0.2, h, 0.3, b, -0.22, -0.195, R.yesil); pano("uhDuz", M, D4(v - 0.36, v + 0.36, 2.44, 2.78), 0.03, R.alem); yanlar("uhDuz", M, [...D4(v - 0.36, v + 0.36, 2.44, 2.78), [v - 0.36, 2.44]], 0.03, 0, kar(R.alem, 0.7)); } }
    // Testere dişli tuğla saçak: her sıra biraz daha dışarıda
    const L = [[H, 0.05], [H + 0.09, 0.12], [H + 0.18, 0.2], [H + 0.27, 0.28]]; for (let k = 0; k < 4; k++) { const M = yz(k); for (const [h, d] of L) { const l = A + d, c0 = kar(R.tugla[3], 0.75); kutu("uhTugla", M, 0, h, 2 * l, 0.022, -0.1, d - 0.03, c0); const m = Math.round((2 * l) / (cep ? 0.34 : 0.17)), w1 = (2 * l) / m; for (let i = 0; i < m; i++) kutu("uhTugla", M, -l + (i + 0.5) * w1, h + 0.02, w1 - 0.022, 0.068, -0.1, d - 0.008 + r() * 0.016, kar(sec(R.tugla), 0.72 + r() * 0.34)); } kutu("uhKursun", M, 0, H + 0.36, 2 * A + 0.76, 0.07, -0.1, 0.38, R.kursunK); }
    const q = A + 0.38, z = g + HK, ks = Q(-q, q, -q, q), e0 = A - 0.35, icd = Q(-e0, e0, -e0, e0); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; Y("Kursun").dort([...ks[i], z], [...ks[j], z], [...icd[j], z + 0.2], [...icd[i], z + 0.2], [0, 0, 1.6, 0, 1.4, 0.3, 0.2, 0.3], R.kursun); } Y("Kursun").duz(icd, null, z + 0.2, R.kursun, 4);
    S.torna("uhKursun", C, [[2.42, z + 0.12], [2.4, z + 0.26], ...Array.from({ length: 11 }, (_, i) => { const f = 0.12 + (i / 10) * 1.44; return [2.36 * Math.cos(f), z + 0.16 + 0.98 * Math.sin(f)]; })], cep ? 28 : 48, R.kursun, 6, 1); const y = z + 1.12; S.torna("uhDuz", C, [[0.16, y], [0.15, y + 0.06], [0.07, y + 0.1], [0.06, y + 0.16], [0.13, y + 0.24], [0.13, y + 0.3], [0.05, y + 0.38], [0.05, y + 0.43], [0.1, y + 0.49], [0.09, y + 0.55], [0.035, y + 0.61], [0.03, y + 0.68], [0.05, y + 0.72], [0.004, y + 0.84]], 14, R.alem);
  }
  function cevre() {
    const B = "uhBeton", bt = (a0, a1, b0, b1, h, e = 0.6, c = R.beton) => { const m = P((a0 + a1) / 2, (b0 + b1) / 2); S.kutu(B, m, t, g + h - e, a1 - a0, b1 - b0, e, c, 0.8); }, dz = (b, s, a0 = 0) => (a, h, z = 0) => W(s * a + a0, b + s * z, h);
    Y("Beton").duz(Q(-4, 9, -2.8, 9), null, g + 0.012, R.beton, 4); Y("Beton").duz(Q(-4, 2.75, -4.6, -2.75), null, g + 0.012, R.beton, 4);
    // Sağda hazireye çıkan basamaklar ve seki; önde alçak eğri set
    bt(3.05, 3.7, -2.7, 2.7, 0.31); bt(3.7, 9, -2.7, 2.2, S1); bt(3.7, 6.4, 2.2, 2.75, 0.31);
    { const n1 = cep ? 10 : 20, yol = Array.from({ length: n1 + 1 }, (_, i) => { const f = i / n1; return [-1.9 + 7.4 * f, 4.15 + 1.1 * Math.sin(f * 2.6) - 0.5 * f]; }); for (let i = 0; i < n1; i++) { const [p, q] = [yol[i], yol[i + 1]], d = [q[0] - p[0], q[1] - p[1]], l = Math.hypot(...d), v = [-d[1] / l, d[0] / l], k = 0.13, h = 0.17, X = (z, s, y) => W(z[0] + v[0] * s, z[1] + v[1] * s, y), c = kar(R.betonK, 0.95 + r() * 0.1), uv = [i * 0.1, 0, i * 0.1 + 0.1, 0, i * 0.1 + 0.1, 0.07, i * 0.1, 0.07]; Y("Beton").dort(X(p, k, h), X(q, k, h), X(q, -k, h), X(p, -k, h), uv, c); Y("Beton").dort(X(p, -k, h), X(q, -k, h), X(q, -k - 0.02, 0), X(p, -k - 0.02, 0), uv, kar(c, 0.8)); Y("Beton").dort(X(q, k, h), X(p, k, h), X(p, k + 0.02, 0), X(q, k + 0.02, 0), uv, kar(c, 0.8)); } if (!cep) for (let i = 0; i < 40; i++) { const f = r(), a = -1.9 + 7.4 * f; ot(Y("Ot"), W(a, 4.45 + 1.1 * Math.sin(f * 2.6) - 0.5 * f + r() * 0.2, 0.01), 0.08 + r() * 0.16, r, R.ot, 4); } }
    // Hazire duvarı, yeşil parmaklık ve taşlar
    bt(2.75, 9, -2.95, -2.7, S2 + 0.08, 2.2, R.betonK); bt(-3.9, 2.75, -4.75, -4.5, S2 + 0.08, 2.2, R.betonK); bt(2.7, 2.95, -4.6, -2.8, S2 + 0.08, 2.2, R.betonK);
    Y("Beton").duz(Q(2.8, 9.4, -7, -2.9), null, g + S2, R.betonK, 4); Y("Beton").duz(Q(-3.9, 2.9, -7, -4.7), null, g + S2, R.betonK, 4);
    { const at = (a, h) => W(a, -2.83, S2 + 0.08 + h), m = cep ? 14 : 34; for (const h of [0.08, 0.62]) cubuk(S, "uhBoya", at(4.9, h), at(9, h), 0.014, R.yesil, 5); for (let i = 0; i <= m; i++) { const a = 4.9 + (4.1 * i) / m; cubuk(S, "uhBoya", at(a, 0), at(a, 0.74), 0.008, R.yesil, 4); } }
    const M = [[3.4, -3.5, "kavuk", 1.25], [4.3, -3.7, "levha", 1.05], [5.2, -3.6, "kavuk", 1.4], [6.3, -3.8, "levha", 1.2], [7.3, -3.6, "kavuk", 1.1], [3.8, -5.0, "levha", 1.2], [5.0, -5.2, "kavuk", 1.3], [6.4, -5.1, "levha", 1.0], [1.9, -5.4, "kavuk", 1.2], [-1.2, -5.5, "levha", 1.1], [-2.4, -5.3, "kavuk", 1.2]]; for (const [a, b, tip, y] of M) dikTas(S, "uhDuz", P(a, b), g + S2, t, { tip, H: y, w: 0.13, c: kar(sec(R.mezar), 0.85 + r() * 0.15), r, cep });
    dikTas(S, "uhDuz", P(3.95, -2.45), g + S1, t, { tip: "yuvarlak", H: 0.95, w: 0.13, c: R.mezar[1], r, cep }); for (let i = 0; i < (cep ? 30 : 120); i++) { const a = -3.5 + r() * 12, b = -4.9 - r() * 2.6, p = a > 2.9 && r() < 0.5 ? -3.1 - r() * 1.4 : b; ot(Y("Ot"), W(a, p, S2 - 0.02), 0.14 + r() * 0.3, r, R.ot, 5); }
    // Dipteki mermer levha
    { const Z = (u, h, d = 0) => W(-2.02 + u, A + 0.32 - h * 0.24 + d, h); pano("uhLevha", Z, D4(-0.33, 0.33, 0.02, 0.86), 0.02, [1, 1, 1], (u, h) => [(u + 0.33) / 0.66, (h - 0.02) / 0.84]); yanlar("uhDuz", Z, [...D4(-0.33, 0.33, 0.02, 0.86), [-0.33, 0.02]], 0.02, -0.02, R.alem); }
    // Kapı önündeki paspas ve açık duran demir kanat
    bt(-3.85, -2.95, -2.0, 1.6, 0.05, 0.1, kar(R.demir, 1.2)); { const Z = (u, h) => W(-3.85 + u, 0.15, h), ln = (p, q, e = 0.01) => cubuk(S, "uhBoya", Z(...p), Z(...q), e, R.demir, 5); for (const h of [0.15, 0.95, 1.6]) ln([0, h], [0.32, h], 0.013); for (let i = 0; i <= 3; i++) ln([i * 0.107, 0.1], [i * 0.107, 1.75], 0.01); for (const h of [0.4, 0.7, 1.2]) for (let i = 0; i < 10; i++) { const f = (v) => (v / 10) * 2 * PI; ln([0.16 + 0.1 * Math.cos(f(i)), h + 0.12 * Math.sin(f(i))], [0.16 + 0.1 * Math.cos(f(i + 1)), h + 0.12 * Math.sin(f(i + 1))], 0.007); } }
  }
  // Soldaki krem sıvalı komşu yapı: yalnız geçide bakan yüzü fotoğrafta, içi tuğla dolu iki kör kemer
  function komsu() {
    const b0 = -5, b1 = 5.6, a0 = -8.6, M = (u, h, d = 0) => W(BA + d, u, h), F = (u, h, d = 0) => W(BA - u, b1 + d, h), G = (u, h, d = 0) => W(a0 + u, b0 - d, h), N = (u, h, d = 0) => W(a0 - d, -u, h), D = [[3.55, 0.42, 3.0], [1.05, 0.34, 2.75]], pen = D.map(([x, w, y]) => [[x - w, 1.15], [x - w, y], ...yayN(w, w, y, 0, 16).map(([u, h]) => [u + x, h]).slice(1, -1), [x + w, y], [x + w, 1.15]]), Mu = (u, h, d = 0) => M(-u, h, d);
    pano("uhSiva", Mu, D4(-b1, -b0, -0.8, BH), 0, R.siva, undefined, pen.map((p) => p.map(([u, h]) => [-u, h]))); D.forEach(([x, w, y], i) => { const p = pen[i].map(([u, h]) => [-u, h]); yanlar("uhSiva", Mu, [...p, p[0]], 0, -0.16, kar(R.siva, 0.72)); tasDuvar(Y("Tugla"), (u, h, e = 0) => Mu(u, h, e - 0.15), sirala(1.15, y + w, 0.085), () => [-x - w, -x + w], { r, en: [0.18, 0.24], g: 0.01, gu: 0.012, dd: 0.02, derz: kar(R.harc, 0.7), kal: () => r() * 0.012, renk: (_, z) => kar(R.tugla[3], 0.75 + z() * 0.3) }); kutu("uhDuz", Mu, -x, 1.07, 2 * w + 0.14, 0.08, -0.16, 0.05, R.alem); });
    pano("uhSiva", F, D4(0, -a0 + BA, -0.8, BH), 0, R.siva); pano("uhSiva", G, D4(0, -a0 + BA, -0.8, BH), 0, R.siva); pano("uhSiva", N, D4(-b1, -b0, -0.8, BH), 0, R.siva);
    const om = (a0 + BA) / 2, e = 0.32, z = g + BH - 0.05, q = (a, b, h = 0) => [...P(a, b), z + h], tp = 1.15; for (const [p, s, m] of [[q(BA + e, b1 + e), q(BA + e, b0 - e), q(om, (b0 + b1) / 2, tp)], [q(a0 - e, b0 - e), q(a0 - e, b1 + e), q(om, (b0 + b1) / 2, tp)]]) { const E1 = egik(p, s, m); kiremit(Y("Kiremit"), E1, E1.L, () => E1.l / 2, r, KR, { en: 0.26, boy: 0.5, k: cep ? 3 : 4 }); } for (const Z of [F, G]) { Y("Siva").dort(Z(0, BH), Z(-a0 + BA, BH), Z((-a0 + BA) / 2, BH + tp - 0.05), Z((-a0 + BA) / 2, BH + tp - 0.05), [0, 0, 1, 0, 0.5, 0.3, 0.5, 0.3], R.siva); }
  }
  o.yap = () => { aralikAc(S, o, (x, y) => { const [a, b] = ab(x, y); return a > -9.5 && a < 10 && b > -8 && b < 10; }); ayikla(S, o, (x, y) => { const [a, b] = ab(x, y); return !(a > -9.5 && a < 13 && b > -15 && b < 12); }); govde(); cevre(); komsu(); icKur(S, o, T); };
  return o;
}
