// HÜSAMETTİN GAZİ BEY TÜRBESİ (Baklan, Denizli): mermer ve sarı kesme taştan kare gövde, cepheyle aynı düzlemde yükselen sekizgen kasnak, sivri kemerli taçkapı.
// Dayanak: Arif Solak'ın Commons'taki 2007 tarihli tek fotoğrafı (CC BY-SA 3.0) ve OSM'deki 8,4 x 8,6 m'lik bina sınırı (cephe eni fotoğraftaki basamak boyundan bulunan 8,6 m ile uyuşur).
// Tahminler: yan ve arka duvarlar (fotoğrafı yok, sade bırakıldı), cepheden görünmeyen basık kurşun çatı. İçinin fotoğrafı olmadığı için içi modellenmedi.
// Yerel eksen: a cepheye bakanın sağına (batıya), b içeri (güneye); (0, 0) cephenin ortası.
import { yum } from "./bursa-ortak.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { tasDuvar, ot } from "./uc-kumbetler-orgu.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { PI, kar, yayN, yayF, kemerTas, profil, aralikAc } from "./cimcime-ortak.js";
import { hgMalzeme, R } from "./husamettin-gazi-doku.js";
import * as THREE from "three";
import { yasli } from "./bulut-c-yas.js";
import { turler } from "./bulut-c-cevre.js";

// Tane, liken ve yağmur izi: fotoğraftaki yıpranmaya göre, ek doku belleği istemeden
const YAS = { hgTas: { tane: 0.25, liken: 0.15, iz: 0.35, lk: [0.33, 0.32, 0.28] }, hgDuz: { tane: 0.4, liken: 0.25, iz: 0.35, lk: [0.33, 0.32, 0.28] }, hgMermer: { tane: 0.3, liken: 0.2, iz: 0.3, lk: [0.33, 0.32, 0.28] } };

const HAM = [10.45, -14.1], TH = PI - 0.171, e0 = [Math.cos(TH), -Math.sin(TH)], n0 = [Math.sin(TH), Math.cos(TH)]; // cephenin ortası, ham harita koordinatı
const Q = 4.25, T8 = Q * Math.tan(PI / 8), HA = 4.36, HB = 5.02, D4 = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]]; // yarı en, sekizgen yüzün yarısı, köşe saçağı, kasnak saçağı

export function husamettinGazi(S) {
  const kay = S.t?.kay || [0, 0], C = [HAM[0] - kay[0], HAM[1] - kay[1]], P = (a, b) => [C[0] + e0[0] * a + n0[0] * b, C[1] + e0[1] * a + n0[1] * b], g = S.ham(...P(0, 0)) + 0.1, W = (a, b, h) => [...P(a, b), g + h], ab = (x, y) => { const p = x - C[0], q = y - C[1]; return [p * e0[0] + q * e0[1], p * n0[0] + q * n0[1]]; }, r = rasgele(1252), cep = !!S.cep, Dk = (a, b, c, d) => [P(a, c), P(b, c), P(b, d), P(a, d)];
  const ALT = -0.51, zem = (a, b) => ALT * yum(-3.9, -5.2, b); // yol, üç basamakla türbenin önüne çıkar
  const o = {
    C, g, P, W, T: P, merkez: P(0, Q), yari: 10, on: [-n0[0], -n0[1]], tepe: 6.6, vakit: "ogle", duz: [13, 30], hedefKay: [0, 0], engeller: [], insanOto: 0, icMerkez: P(0, Q), icMalzeme: () => yasli(hgMalzeme(S.cep), YAS), yama: { m: P(0, 0), y: 17 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, -6.5 - a, a - 7), Math.max(0, -9 - b, b - 10)); return g + zem(a, b) - 0.03 + (h - g - zem(a, b) + 0.03) * yum(0, 13, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (Math.abs(a) < Q + 0.35 && b > -0.35 && b < 2 * Q + 0.4) return false; if (b > -4.0 && b <= 0 && !(a > -1.3 && a < 3.6)) return a > -7 && a < 7 ? false : undefined; return undefined; },
    dolu: [Dk(-Q, Q, 0, 2 * Q)], sil: (b) => { const [a, q] = ab(...b.m); return Math.abs(a) < 7 && q > -7 && q < 12; },
    alan: [["cim", Dk(-13, 13, -9.5, 15)], ["tasZ", Dk(-1.45, 7.6, -4.2, 0.4)], ["tasZ", Dk(-2.4, 9, -10.5, -4.9)]],
    agac: [["cam", ...P(-7.4, -1.9), 1.15, "karacam"], ["cam", ...P(-10.4, 1.2), 1.2, "karacam"], ["servi", ...P(-6.2, 3.2), 1], ["servi", ...P(-8.6, 6), 0.95], ["cam", ...P(9.8, 5), 0.95], ["servi", ...P(12.5, 1.5), 0.9], ["servi", ...P(11.5, 9), 0.95], ["cam", ...P(-3, 14), 0.9], ["servi", ...P(3.5, 14.5), 0.9], ],
    bakis: { u: [-n0[0], -n0[1]], e: 0.1, d: 17 }, yuru: [...P(0.6, -9), ...P(0.4, -2.2)]
  };
  o.bakisSec = () => { const dik = globalThis.innerWidth < globalThis.innerHeight * 0.8, s = dik ? 0.1 : 0.26; Object.assign(o.bakis, { u: [e0[0] * s - n0[0], e0[1] * s - n0[1]], e: dik ? 0.12 : 0.1, d: dik ? 24 : 17 }); }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [W(2.8, -11.5, 1.4), W(1.6, -9.2, 1.35)], bak: W(0, 0, 2.5), ad: "Hüsamettin Gazi Bey Türbesi", yazi: "Türbe Baklan ilçe merkezindedir; ilçenin Hüsamettindede Mahallesi adını ondan alır. Duvarları beyaz mermer ve sarımtırak kesme taşlarla örülmüştür. Kare gövdenin üstünde sekiz kenarlı bir kasnak yükselir." },
    { yol: [W(0.6, -5.4, 1.5), W(0.25, -3.6, 1.6)], bak: W(0, 0, 1.75), ad: "Taçkapı", yazi: "Kapı sivri kemerli, sığ bir girintinin içindedir. Üstteki çerçeveli taş levhanın yüzü bugün boştur. Kızıl kanatlı alçak kapının üstünü geniş taşlardan basık bir kemer örter." },
    { yol: [W(2.0, -3.2, 1.6), W(2.9, -2.6, 1.55)], bak: W(2.6, 0, 1.1), ad: "Kemerli pencere", yazi: "Kapının iki yanında birer demir parmaklıklı pencere vardır. Her pencereyi yuvarlak bir taş kemer çevreler. Taşların bir kısmı zamanla sararmıştır." },
    { yol: [W(2.6, -6.6, 1.35), W(3.5, -6.0, 1.3)], bak: W(4.5, -3.3, 0.5), ad: "Tanıtım levhası", yazi: "Levhada “Alp Eren Hüsameddin Gazi Bey” yazar ve vefat yılı 1252 olarak verilir. Ziyaret dışarıda biter; türbenin içinin serbest bir fotoğrafı bulunmadığı için içi modellenmedi. Burada sessizce Fâtiha okunur." }
  ];
  o.insan = () => [[...P(5.7, -1.2), S.h(...P(5.7, -1.2)), P(1, 2), "dua", "amca"]];
  aralikAc(S, o, (x, y) => { const [a, b] = ab(x, y); return a > -8 && a < 13 && b > -24 && b < 11; });
  const T = takim(S, "hg", { r, L: R.mermer, dz: R.derz }), { Y, sec, pano, yanlar, kutu } = T;
  const duv = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; return (u, h, z = 0) => W(p[0] + d[0] * (u + l / 2) + d[1] * z, p[1] + d[1] * (u + l / 2) - d[0] * z, h); };
  const ON = duv([-Q, 0], [Q, 0]), YZ = [ON, duv([Q, 0], [Q, 2 * Q]), duv([Q, 2 * Q], [-Q, 2 * Q]), duv([-Q, 2 * Q], [-Q, 0])];
  // Sararma: saçak altında, kemerlerin üstünde ve yer yer akıntı biçiminde; dipte nem
  const sarilik = (k, u, h) => { const n = 0.42 * Math.sin(u * 0.9 + k * 2.1 + 0.5 * Math.sin(h * 1.3)) + 0.2 * Math.sin(u * 2.6 + k) + 0.16 * Math.sin(h * 1.9 + k + u * 0.6); return Math.min(1, Math.max(0, 0.4 + n * 1.25 + (h > 3.7 ? 0.45 : 0) - (h > 1.9 && h < 3.5 && Math.abs(u) > 1.9 ? 0.3 : 0))); };
  // Kuzeye bakan gölgeli ön yüz, fotoğraftaki aydınlığa getirilir
  const KZ = [1.75, 1.6, 1.4]; const gc = (c, k = 1) => c.map((v, i) => v * KZ[i] * k), kr = (k, z, u, h, t = 1) => { const s = Math.min(0.85, Math.max(0.08, sarilik(k, u, h) + (z() - 0.5) * 0.34)), a = sec(R.mermer, z), b = sec(R.sari, z), nem = 0.24 * Math.exp(-Math.max(0, h) / 0.35); return a.map((v, i) => (v + (b[i] - v) * s) * (0.975 + z() * 0.05) * t * (1 - nem) * (k ? 1 : KZ[i])); };
  const SR = [-0.7, 0, 0.42, 0.86, 1.36, 1.82, 2.34, 2.82, 3.36, 3.86, HA], org = (k, M, H, U, delik = []) => tasDuvar(Y("Tas"), M, H, U, { r, en: [0.75, 1.55], g: 0.0025, gu: 0.0025, dd: 0.007, delik, derz: R.derz, kal: () => (r() - 0.5) * 0.008, renk: (_, z, u, h) => kr(k, z, u, h) });
  // Boydan kaplama dik yüzeylerde taş taş renk alsın diye silme parçaları
  const silmeBant = (M, u0, u1, h, K, k) => { const n = Math.max(1, Math.round((u1 - u0) / 1.1)); for (let i = 0; i < n; i++) { const a = u0 + ((u1 - u0) * i) / n, b = u0 + ((u1 - u0) * (i + 1)) / n, c = kr(k, r, (a + b) / 2, 4.2, 0.98); for (let j = 1; j < K.length; j++) { const [h0, d0] = K[j - 1], [h1, d1, t = 1] = K[j]; Y("Duz").dort(M(a, h + h0, d0), M(b, h + h0, d0), M(b, h + h1, d1), M(a, h + h1, d1), [a / 4, (h + h0) / 4, b / 4, (h + h0) / 4, b / 4, (h + h1 + d1) / 4, a / 4, (h + h1 + d1) / 4], kar(c, t)); } } };
  const CO = [[-0.02, 0, 1], [0, 0.03, 0.7], [0.05, 0.05, 0.95], [0.11, 0.12, 0.8], [0.17, 0.15, 1], [0.19, 0.17, 1.02]];

  function govde() {
    const pc = 2.6, kw = 0.76, Dp = [{ u0: -1.1, u1: 1.1, alt: -0.1, ust: () => 3.32 }, ...[-1, 1].map((s) => ({ u0: s * pc - 0.88, u1: s * pc + 0.88, alt: 0.14, ust: yayF(0.88, 0.72, 1.4, 0.05, s * pc) }))];
    YZ.forEach((M, k) => {
      org(k, M, SR, () => [-Q, Q], k ? [] : Dp); org(k, M, [HA, 4.72, HB], () => [-T8, T8]);
      for (const s of [-1, 1]) { const a = s > 0 ? T8 : -Q, b = s > 0 ? Q : -T8; silmeBant(M, a - (s > 0 ? 0 : 0.17), b + (s > 0 ? 0.17 : 0), HA, CO, k); kutu("hgKursun", M, (a + b) / 2 + s * 0.12, HA + 0.19, b - a + 0.24, 0.07, -0.05, 0.27, R.sacak); }
      silmeBant(M, -T8 - 0.07, T8 + 0.07, HB, CO, k); kutu("hgKursun", M, 0, HB + 0.19, 2 * T8 + 0.2, 0.07, -0.05, 0.27, R.sacak);
    });
    // Kasnağın çapraz yüzleri ve köşelerdeki üçgen çatılar
    const ks = [[1, 0], [1, 1], [-1, 1], [-1, 0]].map(([sx, sy]) => { const x = sx * Q, y = sy ? 2 * Q : 0, iy = sy ? -1 : 1; return { K: [x, y], A: [sx * T8, y], B: [x, y + iy * (Q - T8)], sx, iy }; });
    for (const { K, A, B: b, sx, iy } of ks) { const sag = sx * iy > 0, p = sag ? A : b, q = sag ? b : A, M = duv(p, q); org(5, M, [HA - 0.05, 4.72, HB], () => [-T8, T8]); silmeBant(M, -T8 - 0.07, T8 + 0.07, HB, CO, 5); kutu("hgKursun", M, 0, HB + 0.19, 2 * T8 + 0.2, 0.07, -0.05, 0.27, R.sacak);
      const e = 0.27, Z = HA + 0.26, k2 = [K[0] + sx * e, K[1] - iy * e], a2 = [A[0], A[1] - iy * e], b2 = [b[0] + sx * e, b[1]], y = Y("Kursun"), uc = (p1, p2, p3, uv) => (sag ? y.dort(W(...p1), W(...p2), W(...p3), W(...p3), uv, R.kursun) : y.dort(W(...p2), W(...p1), W(...p3), W(...p3), uv, R.kursun)); uc([...a2, Z], [...k2, Z], [...A, Z + 0.3], [0, 0, 0.6, 0, 0, 0.2, 0, 0.2]); uc([...k2, Z], [...b2, Z], [...b, Z + 0.3], [0, 0, 0.6, 0, 0.6, 0.2, 0.6, 0.2]); uc([...k2, Z], [...b, Z + 0.3], [...A, Z + 0.3], [0, 0, 0.6, 0, 0.3, 0.6, 0.3, 0.6]); }
    // Basık sekizgen kurşun çatı (tahmin: aşağıdan görünmüyor)
    { const q = (Q + 0.27) / Math.cos(PI / 8), n = (i, k, h) => { const t = (i + 0.5) * (PI / 4); return W(Math.cos(t) * q * k, Q + Math.sin(t) * q * k, h); }, K = [[1, HB + 0.25], [0.66, HB + 0.78], [0.33, HB + 1.12], [0.03, HB + 1.26]]; for (let i = 0; i < 8; i++) { for (let j = 1; j < K.length; j++) { const l0 = K[j - 1][0] * 3.6, l1 = K[j][0] * 3.6, v = j * 0.42; Y("Kursun").dort(n(i + 1, ...K[j - 1]), n(i, ...K[j - 1]), n(i, ...K[j]), n(i + 1, ...K[j]), [-l0 / 8, v - 0.42, l0 / 8, v - 0.42, l1 / 8, v, -l1 / 8, v], R.kursun); cubuk(S, "hgKursun", n(i, ...K[j - 1]), n(i, ...K[j]), 0.03, R.sacak, 6); } } S.torna("hgKursun", P(0, Q), [[0.16, g + HB + 1.2], [0.1, g + HB + 1.42], [0.16, g + HB + 1.55], [0.02, g + HB + 1.8]], 12, R.sacak); }
    // Duvardan çıkan taş ve üstündeki boşluk
    kutu("hgKara", ON, 1.44, 4.02, 0.32, 0.12, -0.02, 0.004); kutu("hgDuz", ON, 1.52, 3.78, 0.3, 0.27, 0, 0.13, gc(R.mermer[2]));
    pencereler(pc, kw); tackapi();
  }
  function pencereler(pc) {
    for (const s of [-1, 1]) { const M = (u, h, z = 0) => ON(u + s * pc, h, z), c = () => kr(0, r, s * pc + r(), 1.6), ic = yayN(0.56, 0.44, 1.4, 0.05, 28), dis = yayN(0.9, 0.742, 1.4, 0.05, 28);
      kemerTas(Y("Tas"), M, ic, dis, 11, 0.015, () => gc(sec(r() < 0.75 ? R.sari : R.mermer), 0.94 + r() * 0.1), { derz: R.derz, bos: 0.003 });
      for (const t of [-1, 1]) { let y = 0.14; for (const h of [0.44, 0.4, 0.42]) { kutu("hgTas", M, t * 0.72, y, 0.318, h - 0.004, -0.2, 0.012, c()); y += h; } }
      // geri çekik iç yüz: basamaklı söve, düz lento, sağır kemer aynası
      const z = -0.09, d = [[-0.56, 0.14], ...ic, [0.56, 0.14]]; yanlar("hgDuz", M, d, 0.012, z, gc(R.sari[0], 0.86)); pano("hgTas", M, [[-0.56, 0.14], ...ic, [0.56, 0.14]], z, gc(R.sari[2], 0.98), undefined, [D4(-0.365, 0.365, 0.34, 1.27)]);
      profil(Y("Duz"), (u, h, q = 0) => M(u, h, z + q), D4(-0.365, 0.365, 0.34, 1.27).reverse(), [[0, 0, 0.8], [0, 0.03, 1], [0.05, 0.035, 1.02], [0.06, 0.015, 0.8], [0.12, 0.012, 1], [0.13, 0, 0.8]], gc(R.mermer[2], 0.98), { kapali: true }); kutu("hgDuz", M, 0, 1.43, 1.02, 0.045, z, z + 0.035, gc(R.sari[1])); kutu("hgDuz", M, 0, 0.14, 1.12, 0.08, z, 0.02, c());
      const p = D4(-0.365, 0.365, 0.34, 1.27); yanlar("hgDuz", M, [...p, p[0]], z, z - 0.28, gc(R.mermer[1], 0.7)); pano("hgCam", M, p, z - 0.27); kutu("hgDemir", M, 0, 0.34, 0.03, 0.93, z - 0.26, z - 0.22, R.demir);
      for (let i = 0; i <= 4; i++) { const u = -0.34 + i * 0.17; cubuk(S, "hgDemir", M(u, 0.34, z - 0.05), M(u, 1.27, z - 0.05), 0.0095, R.demir, 6); } for (let i = 1; i < 6; i++) cubuk(S, "hgDemir", M(-0.365, 0.34 + i * 0.155, z - 0.05), M(0.365, 0.34 + i * 0.155, z - 0.05), 0.0095, R.demir, 6); }
  }
  function tackapi() {
    // Dış çerçeve: iki kademeli silme, içinde düz yüz (köşeliklerdeki silik yuvarlaklar göze benzemesin diye çizilmedi)
    const M = ON, F = (u, h, z = 0) => M(u, h, z + 0.05), W1 = 1.1, H1 = 3.32, ku = [[0, 0, 0.8], [0, 0.09, 1], [0.1, 0.09, 1.02], [0.11, 0.06, 0.75], [0.16, 0.055, 1], [0.17, 0.1, 0.8], [0.3, 0.1, 1.02], [0.31, 0, 0.8]];
    const parca = [-0.05, 0.45, 0.95, 1.5, 2.0, 2.6, H1]; for (const s of [-1, 1]) for (let i = 1; i < parca.length; i++) { const c = kr(0, r, s * 1.3, parca[i], 1.02), a = s < 0 ? [[-W1, parca[i - 1] + 0.002], [-W1, parca[i] - 0.002]] : [[W1, parca[i] - 0.002], [W1, parca[i - 1] + 0.002]]; if (i === parca.length - 1) { if (s > 0) continue; profil(Y("Duz"), M, [[-W1, 2.602], [-W1, H1], [W1, H1], [W1, 2.602]], ku, (q) => kr(0, r, q - 1, 3, 1.0)); } else profil(Y("Duz"), M, a, ku, c); }
    const oy = 1.92, kem = (L) => { const f = new THREE.CatmullRomCurve3(L.map(([u, h]) => new THREE.Vector3(u, h, 0)), false, "centripetal"), n = 18, sag = Array.from({ length: n + 1 }, (_, i) => { const v = f.getPointAt(i / n); return [v.x, v.y]; }); return [...sag.map(([u, h]) => [-u, h]), ...sag.slice(0, -1).reverse()]; };
    // Geniş omuzlu, ucu hafif sivri kemer: noktalar fotoğraftan ölçüldü
    const dis = kem([[1.04, 1.92], [1.03, 2.23], [0.92, 2.54], [0.69, 2.82], [0.35, 3.07], [0, 3.23]]), ic = kem([[0.7, 1.92], [0.685, 2.18], [0.61, 2.4], [0.47, 2.6], [0.26, 2.77], [0, 2.89]]);
    pano("hgTas", F, [[-W1, oy], ...dis, [W1, oy], [W1, H1], [-W1, H1]], 0, gc(R.sirt)); for (let i = 0; i < 3; i++) kutu("hgDuz", F, -0.02 + (i - 1) * 0.72, H1 - 0.012, 0.006, 0.01, 0, 0.002, R.derz);
    kemerTas(Y("Tas"), F, ic, dis, 15, 0.03, () => kr(0, r, 0.2, 2.4, 1.0), { derz: R.derz, bos: 0.003 });
    for (const s of [-1, 1]) { let y = -0.05; for (const h of [0.52, 0.46, 0.5, 0.49]) { kutu("hgTas", F, s * 0.9, y, 0.4, h - 0.004, -0.06, 0.03, kr(0, r, s * 0.8, y + 0.2, 1.04)); y += h; } }
    const DR = -0.36, nis = [[-0.7, -0.05], ...ic, [0.7, -0.05]]; yanlar("hgDuz", F, nis, 0.03, DR, gc(R.mermer[1], 0.82));
    // Dip duvar: basık kemerli kapı, düz silme, boş kitabelik
    const G = (u, h, z = 0) => F(u, h, z + DR), w = 0.45, ky = 1.36, kh = 0.13, kp = [[-w, 0.1], ...yayN(w, kh, ky, 0, 20), [w, 0.1]]; pano("hgTas", G, nis, 0, gc(R.sari[3], 0.9), undefined, [kp]);
    for (const s of [-1, 1]) { let y = -0.02; for (const h of [0.52, 0.4, 0.44]) { kutu("hgTas", G, s * 0.575, y, 0.25, h - 0.004, 0, 0.04, kr(0, r, s * 0.6, y, 0.95)); y += h; } }
    { const a = Array.from({ length: 25 }, (_, i) => { const t = -1 + i / 12; return [t * w, ky + kh * Math.sqrt(1 - t * t * 0.999)]; }), b = a.map(([u]) => [(u / w) * 0.69, 1.4 + 0.42 * Math.sqrt(1 - (u / w) ** 2 * 0.86)]); kemerTas(Y("Tas"), G, a, b, 7, 0.05, (i) => gc(sec(R.sari), 0.95 + (i % 3) * 0.03), { derz: R.derz, bos: 0.003 }); }
    kutu("hgDuz", G, 0, 1.83, 1.4, 0.05, 0, 0.06, gc(R.mermer[0])); kutu("hgDuz", G, 0, 1.88, 1.4, 0.035, 0, 0.035, gc(R.mermer[1], 0.85));
    pano("hgTas", G, D4(-0.4, 0.4, 2.0, 2.44), 0.012, gc(R.sari[1])); profil(Y("Duz"), G, D4(-0.4, 0.4, 2.0, 2.44).reverse(), [[0, 0.01, 0.7], [0.01, 0.05, 1], [0.045, 0.055, 1.02], [0.055, 0.02, 0.75], [0.09, 0.02, 1], [0.1, 0, 0.7]], gc(R.mermer[3], 0.92), { kapali: true });
    // Kızıl boyalı iki kanat, demir kuşaklar ve halkalar
    yanlar("hgDuz", G, kp, 0.04, -0.14, gc(R.mermer[1], 0.8)); pano("hgAhsap", G, kp, -0.12, gc(R.kapi)); kutu("hgDuz", G, 0, -0.05, 1.3, 0.15, -0.14, 0.05, gc(R.sari[0])); for (let i = 1; i < 6; i++) kutu("hgAhsap", G, -w + i * 0.15, 0.1, i === 3 ? 0.03 : 0.008, 1.32, -0.12, i === 3 ? -0.095 : -0.114, gc(R.kapi, i === 3 ? 0.85 : 0.5));
    for (const h of [0.42, 1.12]) for (const s of [-1, 1]) { kutu("hgDemir", G, s * 0.23, h, 0.4, 0.028, -0.12, -0.108, R.demir); for (let i = 0; i < 4; i++) kutu("hgDemir", G, s * (0.08 + i * 0.1), h + 0.006, 0.018, 0.018, -0.12, -0.1, gc(R.demir, 1.6)); } for (const s of [-1, 1]) { const n = 14; kutu("hgDemir", G, s * 0.075, 0.96, 0.05, 0.05, -0.12, -0.1, R.demir); for (let i = 0; i < n; i++) { const a = (i / n) * 2 * PI, b = ((i + 1) / n) * 2 * PI; cubuk(S, "hgDemir", G(s * 0.075 + 0.045 * Math.sin(a), 0.94 + 0.045 * Math.cos(a), -0.095), G(s * 0.075 + 0.045 * Math.sin(b), 0.94 + 0.045 * Math.cos(b), -0.095), 0.007, R.demir, 5); } }
    kutu("hgDuz", M, 0.02, -0.22, 1.3, 0.2, -0.02, 0.32, gc(R.sari[2], 0.95)); // eşik taşı
  }
  function cevre() {
    // Taş döşeli ön alan, pembe mermer basamaklar, yan tarhlar
    const K = (a0, a1, b0, b1, h0, h1, c, ad = "hgTas") => S.kutu(ad, P((a0 + a1) / 2, (b0 + b1) / 2), e0, g + h0, a1 - a0, b1 - b0, h1 - h0, c, 0.85);
    for (let b = -3.9; b < -0.05; b += 0.62) { let a = -1.35; while (a < 3.55) { const w = Math.min(0.6 + r() * 0.6, 3.6 - a); K(a + 0.006, a + w - 0.006, b + 0.006, Math.min(b + 0.614, -0.02), -0.3, 0.0 + r() * 0.006, kar(sec(R.kal), 0.9 + r() * 0.15)); a += w; } }
    K(-1.35, 3.6, -3.9, -0.02, -0.6, -0.014, kar(R.gri[2], 0.7)); K(3.0, Q + 0.6, -2.0, -0.02, -0.4, 0.14, R.gri[1]);
    for (let i = 0; i < 3; i++) for (let a = -1.35; a < 3.3; a += 1.24) K(a, a + 1.236, -3.9 - 0.36 * (i + 1), -3.9 - 0.36 * i + 0.03, -0.9, -0.005 - 0.17 * i, sec(R.pembe)); 
    for (const [a0, a1, b0, b1] of [[-1.55, -1.35, -5.0, -0.4], [3.6, 3.8, -5.0, -2.0], [-7, -1.55, -5.0, -4.8], [3.8, 7.4, -5.0, -4.8]]) K(a0, a1, b0, b1, -1, 0.1, kar(sec(R.pembe), 0.95)); S.b("hgOt").duz(Dk(-6.9, -1.5, -4.85, -0.02), null, g + 0.01, [0.2, 0.16, 0.11]); S.b("hgOt").duz(Dk(3.75, 7.3, -4.85, -0.02), null, g + 0.01, [0.2, 0.16, 0.11]);
    // Biberiye ve lavanta öbekleri: ince yapraklı alçak kümeler
    const obek = (a, b, q, H) => { const n = cep ? 90 : 330, y = Y("Yaprak"); for (let i = 0; i < n; i++) { const t = r() * 2 * PI, k = Math.sqrt(r()), x = a + Math.cos(t) * q * k, z = b + Math.sin(t) * q * k, h = H * (0.5 + 0.55 * r()) * Math.sqrt(1.08 - k * k), l = (cep ? 0.026 : 0.013) + r() * 0.012, dx = Math.cos(t) * 0.14 * k + (r() - 0.5) * 0.08, dz = Math.sin(t) * 0.14 * k + (r() - 0.5) * 0.08, c = kar(sec(r() < 0.1 ? R.lavanta : R.yaprak), 0.9 + r() * 0.7), s = Math.sin(t * 3) * l, f = Math.cos(t * 3) * l; for (const w of [1, -1]) y.dort(W(x - s * w, z - f * w, h * 0.1), W(x + s * w, z + f * w, h * 0.1), W(x + dx + s * 0.4 * w, z + dz + f * 0.4 * w, h), W(x + dx - s * 0.4 * w, z + dz - f * 0.4 * w, h), [0, 0, 1, 0, 1, 1, 0, 1], c); } };
    for (const [a0, a1] of [[-6.6, -1.85], [4.1, 7.1]]) for (let i = 0; i < (cep ? 14 : 26); i++) { const a = a0 + r() * (a1 - a0), b = -4.6 + r() * (a0 > 0 ? 1.0 : 2.5); if (a0 > 0 && b > -3.7) continue; obek(a, b, 0.32 + r() * 0.2, 0.3 + r() * 0.22); }
    for (let i = 0; i < (cep ? 60 : 240); i++) { const a = -12 + r() * 25, b = -8 + r() * 22; if ((a > -7.1 && a < 7.5 && b > -5.2 && b < 0.2) || (a > -4.6 && a < 4.7 && b > -0.3 && b < 8.9) || (b < -4.9 && a > -2.6 && a < 9.2)) continue; ot(Y("Ot"), [...P(a, b), S.h(...P(a, b))], 0.1 + r() * 0.16, r, R.yaprak, 5); }
    // Ziyaretçiye dönük eğik levha
    { const V = (u, h, z = 0) => W(4.9 + u * 0.97 + z * 0.24, -3.35 + u * 0.22 - z * 0.97 + (h - 0.1) * 0.35, h); kutu2(V, -0.95, 0.95, 0.28, 1.0, -0.05, 0, R.mermer[2]); pano("hgTabela", V, D4(-0.93, 0.93, 0.3, 0.98), 0.004, [1, 1, 1], (u, h) => [(u + 0.93) / 1.86, (h - 0.3) / 0.68]); for (const s of [-0.7, 0.7]) S.kutu("hgDuz", P(4.9 + s, -3.02 + s * 0.22), e0, g - 0.1, 0.12, 0.1, 0.5, R.mermer[3]); }
  }
  function kutu2(V, u0, u1, h0, h1, z0, z1, c) { const p = D4(u0, u1, h0, h1); pano("hgDuz", V, p, z1, c); pano("hgDuz", (u, h, z = 0) => V(-u, h, -z), D4(-u1, -u0, h0, h1), -z0, kar(c, 0.8)); yanlar("hgDuz", V, [...p, p[0]], z1, z0, kar(c, 0.85)); }
  o.yap = () => { turler(S, o); govde(); cevre(); };
  return o;
}
