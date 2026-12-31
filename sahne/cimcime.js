// CİMCİME HATUN KÜMBETİ (Erzurum): silindir gövde, on bir kör kemer, silmeli dikdörtgen çerçeve içinde mukarnaslı kapı, taş külah.
// Dayanak: Wikimedia Commons'taki serbest lisanslı fotoğraflar. Yayımlanmış ölçü bulunamadı: çap OpenStreetMap'teki daireden (r 4,1 m), yükseklikler üç fotoğrafın kamerası birlikte çözülerek bulundu (hata 2-3 piksel).
import * as THREE from "three";
import { renk, B } from "./yapi.js";
import { doku, rasgele, tuval } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { tasDuvar, silM, donelM, ag, ot } from "./uc-kumbetler-orgu.js";
import { oyma, SERIT, kirp, dolu } from "./hudavend-hatun-oyma.js";
import { T_, Mt } from "./bursevi-hayrani-doku.js";
import { takim, sirala } from "./tahir-zuhre-orgu.js";
import { PI, kar, der, kuzeyIsik, malzeme, oymaM, levhaM, yarim, yayF, yayN, nisF, kavsara, halka, kaval, dikD, kanat, kulahTas, aralikAc, profil } from "./cimcime-ortak.js";
import { sokakK } from "./cevre-k.js";

const A = { R: 3.95, KAI: 0.95, SPR: 2.81, KW: 0.9, KH: 0.86, YUZ: 5.12, SAC: 5.72, RSAC: 4.32, TEP: 12.55, CER: 1.43, CH: 3.98, NW: 0.58, ND: -0.36, KAPI: [0.5, 1.88] };
const R = { tas: T_(["#9d8f75", "#94866f", "#a3957b", "#9a8c72", "#908470", "#9f9075", "#968973", "#8d8270", "#a6997f"]), gri: T_(["#8d8575", "#948b7a", "#878071", "#989080"]), alt: T_(["#94897a", "#8a7f70", "#a09484", "#80766a"]), kulah: T_(["#a59a8b", "#b0a492", "#998f82", "#b4aa9b", "#a19687", "#b2a28f"]), koyu: T_(["#87817a", "#918a81"]), derz: renk("#c4bba8"), derzK: renk("#7d7567"), silme: T_(["#a89c84", "#b3a78f", "#9d917b", "#b8ad97"]), sari: renk("#a2916a"), kapi: renk("#8a4826") };
const YON = 21 + 14.45, ADIM = 28.9, az = (i) => -der(YON + ADIM * (i - 1)); // i. kör kemer, kapıdan batıya doğru
const MK = [[2.36, 0.56], [2.74, 0.36], [2.99, 0.22], [3.36, 0]];

const mlz = (cep) => malzeme("cimc", cep, () => {
  // Siyah beyaz çakıl döşeme (4 m): dalgalı şeritler
  const [c, x] = tuval(1024), r = rasgele(371); x.fillStyle = "#8d8a84"; x.fillRect(0, 0, 1024, 1024); const T = 2 * PI / 1024; for (let j = 0; j < 86; j++) for (let i = 0; i < 74; i++) { const X = (i + 0.5 * (j % 2) + r() * 0.3) * (1024 / 74), Y = (j + r() * 0.3) * (1024 / 86), s = Math.sin(X * T * 2 + 1.5 * Math.sin(Y * T * 2) + 1.1 * Math.sin(X * T + Y * T)) + 0.75 * Math.sin(Y * T * 3 + 1.4 * Math.sin(X * T * 2)), v = s > 0.12 ? 196 + r() * 44 : 74 + r() * 34; x.fillStyle = `rgb(${v},${v - 2},${v - 7})`; for (const o of [0, -1024]) for (const q of [0, -1024]) { x.beginPath(); x.ellipse(X + o, Y + q, 6.8, 5.2, r() * 3, 0, 7); x.fill(); } }
  // Bilgi panosu: okunamayan metnin yerine çizgi
  const [p, y] = tuval(256, 512); y.fillStyle = "#e9e8e3"; y.fillRect(0, 0, 256, 512); y.strokeStyle = "#8d8f90"; y.lineWidth = 3; for (let k = 0; k < 27; k++) { const o = k === 0 ? 70 : k === 14 ? 80 : 22; if (k === 13) continue; y.beginPath(); y.moveTo(o, 44 + k * 16); y.lineTo(k % 6 === 5 ? 170 : 256 - o, 44 + k * 16); y.stroke(); }
  return { cimcCakil: Mt({ map: doku(yarim(cep)(c)), roughness: 0.85 }), cimcPano: levhaM(p, cep), cimcYazi: oymaM(oyma(512, 256, (q) => { for (const k of [0, 1]) kirp(q, 0, k * 128, 512, 128, () => { dolu(q, 0, k * 128, 512, 128, 70); q.save(); q.translate(0, k * 128 + 128); q.rotate(-PI / 2); SERIT.rumi(q, 0, 128, 512); q.restore(); }); }, { tohum: 3711, zemin: 70, dip: 0.82 }), cep, false) };
});

export function cimcime(S) {
  const kay = S.t?.kay || [0, 0], C = [6.6 - kay[0], 2.35 - kay[1]], g = S.ham(-kay[0], -kay[1]), r = rasgele(371), cep = !!S.cep, P = (a, b) => [C[0] + a, C[1] + b], W = (a, b, h) => [...P(a, b), g + h], ab = (x, y) => [x - C[0], y - C[1]];
  const cok = (q, n = 40) => Array.from({ length: n }, (_, i) => P(q * Math.cos((i / n) * 2 * PI), q * Math.sin((i / n) * 2 * PI)));
  const serbest = (x, y) => { return Math.hypot(...ab(x, y)) < 4.3 ? false : undefined; }, bos = (x, y) => { const [a, b] = ab(x, y), q = Math.hypot(a, b); return q < 10 || (q < 36 && (-0.6 * a + 0.8 * b) / q > 0.55); };
  const o = {
    A, C, g, P, W, serbest, T: P, merkez: C, yari: 6, on: [0, 1], tepe: A.TEP, vakit: "ogle", duz: [17, 34], dolu: [cok(4.05, 24)], engeller: [], sil: (b) => Math.hypot(b.m[0] - C[0], b.m[1] - C[1]) < 6.5,
    alan: [["andezitZ", cok(17)], ["kaldirimZ", cok(8.4)]], agac: [], bakis: { u: [-0.45, 0.893], e: 0.03, d: 21 }, yuru: [...P(-7, 13), ...P(-1.5, 7)], icMalzeme: () => mlz(S.cep)
  };
  o.ziyaret = () => [
    { yol: [W(-13, 17, 3), W(-8, 12, 1.8)], bak: W(0, 0, 5), ad: "Cimcime Hatun Kümbeti", yazi: "Selçuklu geleneğinde, kesme taştan yuvarlak gövdeli bir kümbet. Kitabesinde tarih olmadığından yapım yılı kesin bilinmez; biçimine bakılarak 14. yüzyıla verilir." },
    { yol: [W(-9.5, 5, 1.8), W(-8.5, 1.5, 2)], bak: W(-3, -0.2, 2.8), ad: "Kör kemerler", yazi: "Gövdeyi yan yana kemerler dolanır. Her kemerin çevresinde yuvarlak bir silme vardır; silme aşağıda küçük taş ayaklara iner. Bu kemerler taşıyıcı değil, süstür. Batıdaki kemerin içinde demirli bir pencere açılmıştır." },
    { yol: [W(-6.6, 6.4, 2.6), W(-4.6, 7, 3)], bak: W(-1.4, 2.5, 5.4), ad: "Saçak ve külah", yazi: "Üstte iki sıra yuvarlak silme gövdeyi çevreler. Sivri külah taş sıralarıyla örülmüştür. Arada kalan koyu taşlar onarımların izidir; derzlerde yer yer otlar biter." },
    { yol: [W(-1, 9, 2), W(0, 7.4, 2.2)], bak: W(0, 3.9, 2.25), ad: "Kapı cephesi", yazi: "Kapı kuzeye bakar. Kemerlerin yerini burada dikdörtgen bir çerçeve alır. Kapının üstünü üç sıra mukarnas, yani küçük taş yuvalar örter." },
    { yol: [W(-0.5, 6.2, 2.4), W(0, 5.7, 2.6)], bak: W(0, 3.7, 2.45), ad: "Kitabe", yazi: "Kapının üstündeki taşta iki satır yazı vardır. Fotoğraflardan bütünüyle okuyamadığımız için modelde yerine bezeme koyduk." },
    { yol: [W(1.4, 7.2, 1.7), W(0.4, 6.4, 1.6)], bak: W(0, 3.8, 1.5), ad: "Kapının önünde", yazi: "Kapı kapalıdır ve içeriden fotoğraf bulamadık; ziyaret burada biter. Burada sessizce Fâtiha okunur." }
  ];
  o.insan = () => [[...P(1.5, 6), S.h(...P(1.5, 6)), P(0, 3), "dua", cep ? "ceketli" : "hanim", 1], [...P(-6.2, 6.6), S.h(...P(-6.2, 6.6)), P(-2, 1), "bagli", "amca"]];
  o.yap = () => { aralikAc(S, o, bos); kaide(); govde(); kapi(); sacak(); kulah(); cevre(); };
  const T = takim(S, "cimc", { r, L: R.tas, dz: R.derz }), { Y, sec, pano, yanlar, kutu } = T, Z = (a, R1 = A.R) => silM(C, a, R1, g), isik = (a, u) => kuzeyIsik(a - u / A.R, 1.4), leke = (u, h, a) => (0.94 + 0.08 * Math.sin(u * 1.7 + a * 5) * Math.sin(h * 1.9 + a)) * (1 - 0.18 * Math.exp(-h / 0.6)), tas = (z) => (z() < 0.24 ? sec(R.gri, z) : sec(R.tas, z)), bay = der(ADIM / 2) * A.R;

  function kaide() {
    // Aşınmış alt sıralar: gövdeden biraz taşar, taşların yüzü düzensiz
    const H = [-0.6, 0, 0.3, 0.62, 0.84], M = Z(0, A.R + 0.07), k0 = der(21) * A.R + 0.35; tasDuvar(Y("Tas"), M, H, () => [k0 - 0.66, 2 * PI * A.R - k0 + 0.66], { r, en: [0.35, 0.85], g: 0.008, dd: 0.035, derz: R.derzK, kal: (j, z) => (z() - 0.55) * 0.09, renk: (j, z, u, h) => kar(sec(R.alt, z), (0.72 + z() * 0.32) * isik(0, u) * (h < 0.3 ? 0.85 : 1)) });
    // Silme: güney ve doğuda sağlam, kuzeybatıda yer yer kopmuş
    const K = [[0.83, 0.07, 0.7], [0.85, 0.12, 0.95], [0.9, 0.12, 1.05], [1.02, 0.01, 1.1], [1.03, -0.02, 0.7]]; for (const [a, b] of [[26, 262], [272, 279], [300, 311], [325, 334]]) halka(Y("Duz"), C, A.R, g, K, R.silme, { a0: a, a1: b, cep, tohum: a });
    halka(Y("Duz"), C, A.R, g, [[0.8, 0.05, 0.6], [0.9, 0.05, 0.75], [0.98, -0.01, 0.9]], R.alt, { a0: 21, a1: 339, cep, tohum: 9 });
  }
  function govde() {
    const H = sirala(0.9, 4.1, 0.34), sk = (a) => (j, z, u, h) => kar(tas(z), (0.87 + z() * 0.18) * isik(a, u) * leke(u, h, a));
    for (let i = 1; i <= 11; i++) {
      const a = az(i), M = Z(a), pen = i === 3, dl = pen ? [{ u0: -0.29, u1: 0.29, alt: 1.93, ust: () => 2.84 }] : i === 2 ? [{ u0: -0.42, u1: -0.24, alt: 3.06, ust: () => 3.21 }] : [];
      tasDuvar(Y("Tas"), M, H, () => [-bay, bay], { r, en: [0.32, 0.8], g: 0.0095, dd: 0.01, delik: dl, derz: R.derz, kal: () => (r() - 0.5) * 0.026, renk: sk(a) });
      const L = [[-A.KW, 1.08], ...yayN(A.KW, A.KH, A.SPR, 0.05, cep ? 20 : 34), [A.KW, 1.08]]; profil(Y("Duz"), M, L, kaval(0.082, cep ? 6 : 9).map(([e, d, t]) => [e, d + 0.004, t]), (k) => kar(R.silme[(i * 5 + ((k / 4) | 0)) % 4], 1.12 * isik(a, 0)));
      for (const e of [-1, 1]) { kutu("cimcDuz", M, e * A.KW, 0.99, 0.2, 0.1, -0.02, 0.1, kar(R.silme[i % 4], isik(a, 0))); kutu("cimcDuz", M, e * A.KW, 1.09, 0.17, 0.06, -0.02, 0.085, kar(R.silme[(i + 1) % 4], 0.95 * isik(a, 0))); }
      if (pen) { yanlar("cimcTas", M, dikD((u, h) => [u, h], -0.29, 0.29, 1.93, 2.84).concat([[-0.29, 1.93]]), 0, -0.5, kar(R.tas[1], 0.6)); kutu("cimcKara", M, 0, 1.9, 0.7, 1, -0.52, -0.5); for (let k = 0; k < 5; k++) cubuk(S, "cimcDemir", M(-0.23 + k * 0.115, 1.93, -0.1), M(-0.23 + k * 0.115, 2.84, -0.1), 0.012, renk("#2c2826"), 6); for (let k = 1; k < 6; k++) cubuk(S, "cimcDemir", M(-0.29, 1.93 + k * 0.152, -0.09), M(0.29, 1.93 + k * 0.152, -0.09), 0.012, renk("#2c2826"), 6); kutu("cimcDuz", M, 0, 2.85, 0.86, 0.1, -0.03, 0.045, R.silme[1]); kutu("cimcDuz", M, 0, 1.81, 0.78, 0.11, -0.03, 0.035, R.silme[2]); }
      if (i === 2) { yanlar("cimcTas", M, dikD((u, h) => [u, h], -0.42, -0.24, 3.06, 3.21).concat([[-0.42, 3.06]]), 0, -0.3, kar(R.tas[1], 0.4)); kutu("cimcKara", M, -0.33, 3.04, 0.24, 0.22, -0.31, -0.29); }
    }
    // Kemerlerin üstü: kesintisiz halka; en üstte dik duran uzun taşlar
    const M = Z(0), t = 2 * PI * A.R, o2 = { r, g: 0.0095, dd: 0.01, don: true, derz: R.derz, kal: () => (r() - 0.5) * 0.014, renk: sk(0) }; tasDuvar(Y("Tas"), M, [4.1, 4.36, 4.62], () => [0, t], { ...o2, en: [0.4, 0.95] }); tasDuvar(Y("Tas"), M, [4.62, A.YUZ], () => [0, t], { ...o2, en: [0.26, 0.55], renk: (j, z, u, h) => kar(z() < 0.6 ? sec(R.gri, z) : sec(R.tas, z), (0.88 + z() * 0.18) * isik(0, u)) });
  }
  function kapi() {
    const M = Z(0), q = der(21) * A.R, f = nisF(MK), w = A.NW, [k0, k1] = A.KAPI, d = A.ND, I = kuzeyIsik(0, 1.4), H = [-0.6, 0, 0.3, 0.6, ...sirala(0.9, 4.1, 0.34)], rn = (j, z, u, h) => kar(tas(z), (0.88 + z() * 0.2) * I * leke(u, h, 0));
    tasDuvar(Y("Tas"), M, H, () => [-q - 0.02, q + 0.02], { r, en: [0.35, 0.75], g: 0.0095, dd: 0.01, derz: R.derz, kal: () => (r() - 0.5) * 0.012, renk: rn, delik: [{ u0: -w, u1: w, alt: 0.3, ust: (u) => Math.max(MK[0][0], f(u)) }] });
    // Yuvarlak silmeli dikdörtgen çerçeve ve içindeki ince ikinci çerçeve
    const s = (k) => kar(R.silme[(k * 3) % 4], 1.12 * I), ust = (q, h) => Array.from({ length: 13 }, (_, i) => [-q + (q * i) / 6, h]); profil(Y("Duz"), M, [[-A.CER, 1.0], ...ust(A.CER, A.CH), [A.CER, 1.0]], kaval(0.085, 9), s); profil(Y("Duz"), M, [[-A.CER + 0.13, 1.0], ...ust(A.CER - 0.13, A.CH - 0.13), [A.CER - 0.13, 1.0]], [[-0.03, 0, 0.6], [-0.03, 0.03, 0.8], [0.03, 0.05, 1], [0.05, 0, 0.8]], s);
    profil(Y("Duz"), M, [[-1.12, 0.7], ...ust(1.12, 3.62), [1.12, 0.7]], [[-0.03, 0, 0.55], [-0.02, 0.018, 0.85], [0.02, 0.022, 1], [0.03, 0, 0.7]], s);
    for (const e of [-1, 1]) { kutu("cimcDuz", M, e * A.CER, 0.92, 0.24, 0.1, -0.02, 0.12, s(1)); // köşe sütuncesi
      const x = e * (w + 0.075), L = [[0.085, 0.42], [0.085, 0.52], [0.06, 0.56], [0.056, 2.16], [0.08, 2.2], [0.085, 2.31], [0.02, 2.34]]; ag(Y("Duz"), (i, j) => { const t = (PI * i) / 10; return M(x - L[j][0] * Math.cos(t), L[j][1], L[j][0] * Math.sin(t) - 0.004); }, 10, L.length - 1, s(2), (i, j) => [i * 0.005, L[j][1] / 4]);
      tasDuvar(Y("Tas"), (u, h, v = 0) => M(e * (w + v), h, -u), [0.3, 0.7, 1.1, 1.5, 1.92, MK[0][0]], () => [0, -d], { r, en: [0.3, 0.5], g: 0.004, dd: 0.008, derz: R.derz, renk: (j, z) => kar(tas(z), (0.85 + z() * 0.15) * I) }); }
    // Dip duvar, söveler, kitabe taşı, ahşap kapı
    const kw = 0.45, F = (u, h, v = 0) => M(u, h, v + d); for (const e of [-1, 1]) tasDuvar(Y("Tas"), F, [0.3, 0.95, 1.5, k1], () => (e < 0 ? [-w, -kw] : [kw, w]), { r, en: [0.2, 0.2], g: 0.003, dd: 0.008, derz: R.derz, renk: (j, z) => kar(sec(R.gri, z), (0.95 + z() * 0.15) * I) });
    pano("cimcYazi", F, [[-w, k1], [w, k1], [w, MK[0][0]], [-w, MK[0][0]]], 0, kar(renk("#8d8579"), 1.2 * I), (u, h) => [(u + w) / (2 * w), (h - k1) / (MK[0][0] - k1)]); yanlar("cimcDuz", F, [[-kw, k0], [-kw, k1], [kw, k1], [kw, k0]], 0, -0.13, kar(R.gri[1], 0.8)); kanat(T, "cimcAhsap", F, -kw, kw, k0, k1, -0.12, kar(R.kapi, 1.25 * I), [-1, 1].flatMap((e) => [[e * 0.2, k0 + 0.1, 0.32, 1.18]]));
    for (const u of [-0.42, 0, 0.42]) kutu("cimcAhsap", F, u, k0, 0.05, k1 - k0, -0.13, -0.09, kar(R.kapi, 1.1 * I)); cubuk(S, "cimcDemir", F(-0.39, 1.14, -0.1), F(-0.39, 1.14, -0.05), 0.018, renk("#b9a468"), 8); kutu("cimcKara", M, w + 0.075, 1.52, 0.07, 0.1, 0.03, 0.068);
    kavsara(Y, M, MK, [4, 2, 1], d, [1, 0.66, 0.4], (i, j) => kar(i ? R.sari : renk("#9f947c"), ((i ? 1.25 : 1.55) + ((j * 3 + i) % 3) * 0.05) * I), { cep }); for (const e of [-1, 1]) for (const [h, x, q, b] of [[2.755, 0.18, 0.1, 0.2], [3.01, 0, 0.085, 0.24]]) { if (x === 0 && e > 0) continue; ag(Y("Duz"), (i, j) => { const t = (i / 24) * 2 - 1, v = j / 8, k = Math.sqrt(Math.max(0, 1 - v ** 2.2)); return M(e * x + t * q * (0.35 + 0.65 * k), h + b * v, d * (x ? 0.42 : 0.24) + 0.015 + 0.028 * Math.sqrt(Math.max(0, 1 - t * t)) * (0.4 + 0.6 * k) + 0.004 * Math.cos(t * 5 * PI) * k); }, 24, 8, (i, j) => kar(R.sari, (1.05 + 0.22 * Math.cos(((i / 24) * 2 - 1) * 5 * PI)) * I), (i, j) => [i * 0.004, j * 0.008]); } const N = Array.from({ length: 81 }, (_, i) => { const u = -w + (2 * w * i) / 80; return [u, Math.max(MK[0][0], f(u))]; }); yanlar("cimcDuz", M, N, 0.002, -0.06, kar(R.silme[0], 0.8 * I));
    // Eşik ve basamak
    kutu("cimcDuz", M, 0, 0.26, 2 * w, 0.2, d - 0.13, 0.04, kar(R.gri[1], 1.1 * I)); kutu("cimcDuz", M, 0, -0.3, 1.34, 0.5, -0.05, 0.36, kar(R.gri[3], I)); kutu("cimcDuz", M, 0, 0.2, 1.38, 0.06, -0.05, 0.39, kar(R.gri[1], 1.12 * I));
    { const p = M(0.98, 2.1, 0.02), n = [p[0] - C[0], p[1] - C[1]], l = Math.hypot(...n); S.levha("37/1", [p[0], p[1]], [n[0] / l, n[1] / l], p[2], 0.17, 0.17, "#1f7d5a", "#ffffff"); }
  }
  function sacak() {
    const t = (h0, q, d) => kaval(q, cep ? 5 : 8).map(([e, z, k]) => [h0 + q + e, d + z, k]).sort((a, b) => a[0] - b[0]); const o2 = { cep, tohum: 21, tas: 0.75 }; halka(Y("Duz"), C, A.R, g, [[A.YUZ - 0.01, 0, 0.7], [A.YUZ, 0.05, 0.75], ...t(A.YUZ + 0.01, 0.1, 0.06), [A.YUZ + 0.22, 0.08, 0.55], ...t(A.YUZ + 0.23, 0.1, 0.12), [A.YUZ + 0.45, 0.14, 0.55], [A.YUZ + 0.52, 0.2, 0.8], [A.SAC - 0.03, 0.3, 0.9], [A.SAC - 0.02, A.RSAC - A.R, 0.6]], R.silme.map((c, i) => kar(c, 0.9 + i * 0.02)), o2);
  }
  function kulah() {
    const M = donelM(C, [[A.RSAC, A.SAC - 0.02], [A.RSAC + 0.02, A.SAC + 0.07], [0.09, A.TEP - 0.1]], g), H = [0.001, 0.092, ...sirala(0.092, M.boy, 0.33).slice(1)]; kulahTas(Y("Tas"), M, H, r, (j, z, u) => kar(z() < 0.1 ? sec(R.koyu, z) : z() < 0.05 ? renk("#cbc3b5") : sec(R.kulah, z), (0.88 + z() * 0.18) * kuzeyIsik(-u, 0.6)), kar(R.derz, 0.85), { en: 0.5 });
    S.torna("cimcDuz", C, [[0.13, g + A.TEP - 0.16], [0.12, g + A.TEP - 0.06], [0.07, g + A.TEP - 0.02], [0.08, g + A.TEP + 0.03], [0.125, g + A.TEP + 0.1], [0.12, g + A.TEP + 0.19], [0.06, g + A.TEP + 0.26], [0.002, g + A.TEP + 0.3]], 14, R.koyu[0]);
    const K = ["#5f7040", "#73834c", "#4d5c38", "#8a8f58"].map((v) => renk(v)); for (let i = 0; i < (cep ? 14 : 34); i++) { const u = r() * 2 * PI, s = 0.3 + r() ** 1.3 * 4.6; ot(Y("Ot"), M(u, s, 0.005), 0.08 + r() * 0.16, r, K, cep ? 5 : 10); }
  }
  function cevre() {
    // Çakıl halkası: gövdeyi dalgalı siyah beyaz desen kuşatır
    ag(Y("Cakil"), (i, j) => { const t = (i / 72) * 2 * PI, q = 3.9 + (3.1 * j) / 4, p = P(q * Math.cos(t), q * Math.sin(t)); return [...p, Math.max(g + 0.02, S.h(...p) + 0.03)]; }, 72, 4, B, (i, j) => { const t = (i / 72) * 2 * PI, q = 3.9 + (3.1 * j) / 4; return [(q * Math.cos(t)) / 4, (q * Math.sin(t)) / 4]; });
    halka(Y("Duz"), C, 7, g, [[-0.05, 0, 0.8], [0.045, 0, 0.95], [0.05, 0.12, 1], [-0.05, 0.13, 0.8]], renk("#8f8b83"), { cep, tas: 0.8 });
    // Bilgi panosu
    const p = P(2.5, 4.6), n = [0.12, 0.99], t = [-n[1], n[0]], F = (u, h, d = 0) => [p[0] + t[0] * u + n[0] * d, p[1] + t[1] * u + n[1] * d, g + h], c = renk("#aeb2b5"); for (const e of [-1, 1]) cubuk(S, "cimcDemir", F(e * 0.27, -0.1), F(e * 0.27, 1.82), 0.028, c, 10); cubuk(S, "cimcDemir", F(-0.27, 1.82), F(0.27, 1.82), 0.028, c, 10); kutu("cimcDemir", F, 0, 0.72, 0.48, 1.02, -0.012, 0.012, renk("#d9d9d5")); pano("cimcPano", F, [[-0.24, 0.72], [0.24, 0.72], [0.24, 1.74], [-0.24, 1.74]], 0.014, B, (u, h) => [(u + 0.24) / 0.48, (h - 0.72) / 1.02]);
    const K = ["#6d7a3c", "#7e8447"].map((v) => renk(v)); for (let i = 0; i < (cep ? 12 : 36); i++) { const a = r() * 2 * PI, z = P(4.1 * Math.sin(a), 4.1 * Math.cos(a)); if (Math.cos(a) < 0.93) ot(Y("Ot"), [...z, g + 0.03], 0.05 + r() * 0.1, r, K, 5); }
  }
  // Kümbetin dibindeki otlar
  { const once = o.yap; o.yap = () => { once(); const A2 = sokakK(S, 706); const G = A2.goz(o, C); A2.otK((a, b) => G(a, b), 150, (q) => { const t = q() * 6.28, R0 = 5.4 + q() * 0.4; return [R0 * Math.cos(t), R0 * Math.sin(t)]; }, ["#6f8a3c", "#87994a", "#8a8048"], { boy: [0.1, 0.35], tel: 2 }); }; }
  return o;
}
