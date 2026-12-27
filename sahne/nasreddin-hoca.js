// NASREDDİN HOCA TÜRBESİ (Akşehir, Konya): on iki sütunlu, yanları açık dış halka; içinde altı kalın sütunlu kubbeli çekirdek ve kavuklu mezar
// Dayanak: Wikimedia Commons fotoğrafları (2007 renkli iç görünüş, CC BY-SA 3.0 de; Osmanlı devri kartpostalları, kamu malı), OSM türbe sınırı, Akşehir Belediyesi ve Vikipedi metinleri.
// Ölçüler: iki fotoğrafın bakış açısı çözüldü (dış sütun halkası 4,2 m, iç sütunlar 1,8 m, saçak 4,3 m, külah tepesi 8,3 m, iç zemin dışarıdan 0,4 m alçak).
// Yerel eksen: a mezarın ayak ucuna (doğu-kuzeydoğu), b sola (kuzeybatı); açı G(derece) bu eksenden ölçülür. Kapının hangi açıklıkta olduğu kesin değil.
import * as THREE from "three";
import { renk, B } from "./yapi.js";
import { doku, rasgele } from "./dokular.js";
import { isle, unutulacak } from "./foto.js";
import { cubuk } from "./hudayi.js";
import { yuz, sekilN, dortN, blok, cokTorna, icKubbe, yaz, gul, sarma } from "./bursa-ortak.js";
import { ciz, lekele } from "./fatih.js";

const PI = Math.PI, DR = PI / 180, BETA = 25.5 * DR, RD = 4.2, RI = 1.8, F0 = -0.4, KAPI = 4;
const TAS = renk("#e9dcc4"), TAS2 = renk("#dccbad"), SIVA = renk("#f3f1ec"), KIRIS = renk("#5a231d"), DMR = renk("#4a2a26"), KURS = renk("#7f868b"), KURA = renk("#9aa1a6"), MERM = renk("#e2ded4");

export function nasreddinHoca(S) {
  const C = [0.7, -0.5], u = [Math.cos(BETA), Math.sin(BETA)], v = [-u[1], u[0]], T = (a, b) => [C[0] + u[0] * a + v[0] * b, C[1] + u[1] * a + v[1] * b], g = S.ham(...C) + 0.08;
  const G = (q, r) => T(r * Math.cos(q * DR), r * Math.sin(q * DR)), w = (q, r, h) => [...G(q, r), g + h], t = (a, b, h) => [...T(a, b), g + h], hal = (r, n = 48) => Array.from({ length: n }, (_, i) => G((i / n) * 360, r)), on = [Math.cos(BETA + 135 * DR), Math.sin(BETA + 135 * DR)];
  const yer = (x, y, h) => { const d = Math.hypot(x - C[0], y - C[1]); if (d < 0.12) return g; if (d < 4.7) return g - 1; /* ortada yükseklik başvurusu, sandukanın altında kalır */ if (d < 8) return g - 0.06; const k = Math.min(1, (d - 8) / 17), s = k * k * (3 - 2 * k); return g - 0.06 + (h - g + 0.06) * s; };
  const agac = [["cam", 25, 11.5, 0.95], ["cam", -12, 14.5, 1.15], ["cinar", -48, 12.5, 0.85], ["cam", -80, 15.5, 1.1], ["servi", 52, 13.5, 0.7], ["cam", 78, 16.5, 1], ["cinar", 98, 19, 0.8], ["cinar", 190, 21, 0.75], ["cam", 215, 15, 0.9], ["servi", 236, 12.5, 0.6], ["cam", 5, 22, 1.2], ["cam", -30, 24, 1.1]].map(([k, q, r, s]) => [k, ...G(q, r), s]);
  const o = {
    merkez: C, T, G, yari: 4.4, on, yer, g, tepe: 9, vakit: "ogle", serbest: (x, y) => (Math.hypot(x - C[0], y - C[1]) < 4.75 ? false : undefined), icKat: undefined, sil: (b) => Math.hypot(b.m[0] - C[0], b.m[1] - C[1]) < 3,
    dolu: [hal(4.4, 24)], alan: [["kaldirimZ", hal(7.6)]], yama: { m: C, y: 14 }, agac, bakis: { u: [-0.985, 0.17], e: 0.2, d: 17.5 }, yuru: [...G(131, 13), ...G(135, 4.2)], icMalzeme: nhMalzeme
  };
  o.ziyaret = () => [
    { yol: [w(118, 15, 1.7), w(124, 11.5, 1.7)], bak: w(0, 0, 3.6), ad: "Akşehir mezarlığında", yazi: "Nasreddin Hoca'nın 1284-85'te Akşehir'de vefat ettiği kabul edilir. Türbesi, ilçenin büyük mezarlığının içinde, yolların buluştuğu yerdedir." },
    { yol: [w(150, 10.2, 1.7), w(176, 9.4, 1.7)], bak: w(0, 0, 3.4), ad: "Sütunlar ve külah", yazi: "Yapı iç içe iki bölümdür. İçte altı kalın sütun küçük bir kubbeyi, dışta on iki sütun piramit külahı taşır. Külahın 1878'de eklendiği, türbenin bugünkü biçimini 1905-1906 onarımından sonra aldığı belirtilir." },
    { yol: [w(162, 8, 1.7), w(140, 6.9, 1.7)], bak: w(135, 4, 1.35), ad: "Kilitli kapı", yazi: "Türbenin yanları açıktır, çevresinde yalnız alçak bir duvar ve parmaklık bulunur. Buna karşılık kapısında bir kilit asılıdır ve bu durum Hoca'nın nüktedanlığıyla birlikte anılır." },
    { yol: [w(141, 5.6, 1.72), w(138.8, 4.02, 1.74)], bak: w(152, 1.5, 2.5), ad: "Yenileme kitabesi", yazi: "Dört satırlık Osmanlıca kitabe, türbenin Sultan II. Abdülhamid devrinde, Konya valisi Faik Bey'in görevi sırasında yenilendiğini yazar. Tarihi 12 Recep 1324'tür, Eylül 1906'nın başına denk gelir." },
    { yol: [w(150, 5.5, 1.75), w(157, 5.2, 1.75), w(156.5, 4.1, 1.78), w(150, 3.35, 1.8)], bak: t(-0.55, 0, 0.72), ad: "Kavuklu mezar", yazi: "Parmaklıkların arasından bakınca taş mezarın başında dilimli, iri bir mermer kavuk görülür. Yeşil örtüde Ankebût sûresinin 57. âyeti yazılıdır: Her can ölümü tadacaktır, sonra bize döndürüleceksiniz." },
    { yol: [w(152, 5.6, 1.75), w(190, 5.4, 1.75), w(226, 5.3, 1.75), w(226, 3.95, 1.78)], bak: t(-1.05, 0, 0.78), ad: "386 tarihi", yazi: "Sonradan dikilen mezar taşında 386 tarihi yazar. Bu yıl Hoca'nın yaşadığı devre uymaz. Yaygın açıklama, rakamların ters yazıldığı ve 683, yani 1284-85 okunması gerektiğidir. Yanlışlık mı, bilerek mi yapıldığı kesin bilinmez." },
    { yol: [w(228, 5.4, 1.72), w(254, 5.3, 1.72), w(256, 4, 1.72)], bak: w(240, 1.8, 1.3), ad: "Sütundaki eski yazı", yazi: "Kaynaklar, türbenin sütunlarından birine Yıldırım Bayezid'in sipahilerinden Mehmed'in 796'da, yani 1393-94'te altı satır yazı kazıdığını bildirir. Bu yazı, türbenin o tarihte ziyaret edildiğini gösterir." }
  ];
  o.insan = () => [[...G(163, 5.35), g, G(180, 0.8), "dua", "amca"], [...G(171, 5.5), g, G(180, 0.8), "dua", "hanim"], [...G(88, 5.5), g, C, "bagli", "genc"], [...G(205, 9.6), g, C, "bagli", "amca"]];
  o.yap = () => { zemin(); disHalka(); cati(); cekirdek(); mezar(); cevre(); S.lambaNok.push(w(75, 3.3, 3), w(255, 3.3, 3)); };

  /* ================= Döşeme ================= */
  function halka(ad, r0, r1, h0, h1, n, r = B, m = 0.4) { for (let i = 0; i < n; i++) { const a = (i / n) * 360, b = ((i + 1) / n) * 360, P = [w(a, r0, h0), w(a, r1, h1), w(b, r1, h1), w(b, r0, h0)]; S.b(ad).dort(...P, P.flatMap((q) => [q[0] * m, q[1] * m]), typeof r === "function" ? r(i) : r); } }
  function zemin() {
    halka("nhParke", RD - 0.1, 7.4, 0.02, 0, 48, renk("#d9b7a6")); halka("nhMermer", RD - 0.1, 5.15, 0.035, 0.03, 48, renk("#d8d2c6")); halka("nhDuz", 7.4, 7.55, 0.1, 0.1, 96, (i) => (i % 4 < 2 ? renk("#a9382e") : renk("#eeeae2"))); halka("nhDuz", 7.4, 7.4, 0, 0.1, 96, renk("#cfc8bc")); halka("nhDuz", 7.55, 7.56, 0.1, -0.25, 96, (i) => (i % 4 < 2 ? renk("#96322a") : renk("#dcd7cd")));
    halka("nhDoseme", 0, RD, F0, F0, 24, renk("#dcd7cc"), 0.5);
  }
  /* ================= Dış halka ================= */
  // Kaş kemer: dipte küçük çentik, üstte sivrilen uç
  function kas(W, H, y) {
    const L = [[-W, y], [-W + 0.08, y], [-W + 0.085, y + 0.09], [-W + 0.02, y + 0.14]], bez = (p, n) => { for (let i = 1; i <= n; i++) { const q = i / n, k = 1 - q; L.push([0, 1].map((e) => k ** 3 * p[0][e] + 3 * k * k * q * p[1][e] + 3 * k * q * q * p[2][e] + q ** 3 * p[3][e])); } };
    bez([L[3], [-W + 0.02, y + 0.42 * H], [-0.72 * W, y + 0.68 * H], [-0.4 * W, y + 0.78 * H]], 9); bez([[-0.4 * W, y + 0.78 * H], [-0.2 * W, y + 0.84 * H], [-0.07 * W, y + 0.88 * H], [0, y + H]], 7); return [...L, ...L.slice(0, -1).reverse().map(([a, b]) => [-a, b])];
  }
  function disHalka() {
    for (let i = 0; i < 12; i++) {
      const F = yuz(S, G(i * 30, RD), G(i * 30 + 30, RD), g), h = F.l / 2, kapi = i === KAPI, q = G(i * 30, RD), d = [Math.cos(BETA + i * 30 * DR), Math.sin(BETA + i * 30 * DR)], tg = [-d[1], d[0]];
      // sütun: taş kaide, pahlı gövde, genişleyen başlık
      S.kutu("nhTas", q, tg, g + F0 - 0.3, 0.34, 0.34, 1.6, TAS); const K = [[0.25, 0.9], [0.24, 0.96], [0.155, 1.12], [0.15, 1.14], [0.165, 1.17], [0.165, 1.22], [0.125, 1.26], [0.118, 2.58], [0.15, 2.61], [0.15, 2.66], [0.125, 2.69], [0.15, 2.76], [0.225, 2.84], [0.235, 2.86]].map(([a, b]) => [a, g + b]); cokTorna(S, "nhSutun", q, K, 8, BETA + (i * 30 + 22.5) * DR, TAS); S.kutu("nhSutun", q, tg, g + 2.84, 0.4, 0.38, 0.09, TAS);
      // üstte kaş kemerli sıvalı alınlık ve köşe şeridi
      F.sek("nhSiva", sekilN([[-h, 2.92], ...kas(h - 0.17, 0.98, 2.92), [h, 2.92], [h, 4.2], [-h, 4.2]]), -0.11, 0.22, SIVA); S.kutu("nhSiva", G(i * 30, RD + 0.005), tg, g + 2.92, 0.17, 0.3, 1.27, renk("#faf8f3"));
      { const k = kas(h - 0.17, 0.98, 2.92); for (const z of [0.115]) for (let j = 4; j < k.length - 4; j++) cubuk(S, "nhSiva", F.V(...k[j - 1], z), F.V(...k[j], z), 0.017, renk("#e9e6df"), 4); }
      cubuk(S, "nhDemir", F.V(-h + 0.1, 2.97), F.V(h - 0.1, 2.97), 0.014, DMR, 5);
      if (kapi) { kapiYap(F, h); continue; }
      // korkuluk duvarı: mermer bloklar, harpuşta; üstünde demir parmaklık
      F.sek("nhTas", sekilN(dortN(-h + 0.12, h - 0.12, F0 - 0.2, 0.8)), -0.13, 0.26, TAS2); F.kutu("nhMermer", 0, 0.79, 0, F.l - 0.28, 0.09, 0.38, MERM); F.kutu("nhTas", 0, 0, 0.15, F.l - 0.24, 0.12, 0.08, TAS2);
      const n = 12, x0 = -h + 0.18, x1 = h - 0.18; for (const [y, r] of [[0.96, 0.013], [1.16, 0.009], [1.5, 0.009], [1.7, 0.009], [2.0, 0.013]]) cubuk(S, "nhDemir", F.V(x0 - 0.06, y), F.V(x1 + 0.06, y), r, DMR, 4);
      for (let k = 0; k <= n; k++) { const x = x0 + ((x1 - x0) * k) / n; cubuk(S, "nhDemir", F.V(x, 0.87), F.V(x, 2.08), 0.0095, DMR, 4); cubuk(S, "nhDemir", F.V(x, 2.08), F.V(x, 2.17), 0.016, DMR, 4); if (k < n) for (const y of [1.6]) S.b("nhDemir").geo(new THREE.TorusGeometry(0.052, 0.007, 4, 12), F.mat(x + (x1 - x0) / n / 2, y, 0), DMR); }
    }
  }
  function kapiYap(F, h) {
    const W = 0.55; for (const s of [-1, 1]) { const m = s * (h + W) / 2, L = h - W - 0.12; F.sek("nhTas", sekilN(dortN(m - L / 2 - 0.02, m + L / 2 + 0.02, F0 - 0.2, 0.8)), -0.13, 0.26, TAS2); F.kutu("nhMermer", m, 0.79, 0, L, 0.09, 0.38, MERM); F.kutu("nhMermer", s * (W + 0.05), 0, 0, 0.13, 0.98, 0.3, MERM); for (let k = 0; k < 3; k++) { const x = m + (k - 1) * 0.12; cubuk(S, "nhDemir", F.V(x, 0.87), F.V(x, 2.08), 0.0095, DMR, 4); cubuk(S, "nhDemir", F.V(x, 2.08), F.V(x, 2.17), 0.016, DMR, 4); } for (const y of [0.96, 1.5, 1.7, 2.0]) cubuk(S, "nhDemir", F.V(s * (W + 0.06), y), F.V(s * (h - 0.12), y), 0.011, DMR, 4); cubuk(S, "nhDemir", F.V(s * (W + 0.05), 0.98), F.V(s * (W + 0.05), 2.3), 0.028, DMR, 6); S.torna("nhPirinc", F.at(s * (W + 0.05)), [[0.03, g + 2.3], [0.045, g + 2.34], [0.03, g + 2.39], [0.005, g + 2.42]], 10); }
    F.kutu("nhMermer", 0, -0.12, 0.05, 2 * W + 0.02, 0.16, 0.5, MERM); F.kutu("nhMermer", 0, F0 - 0.05, -0.36, 2 * W + 0.02, 0.25, 0.34, MERM);
    // iki kanat: çerçeve, çubuklar, sac etek
    for (const s of [-1, 1]) { const a = s * 0.015, b = s * (W - 0.02); for (const x of [a, b]) cubuk(S, "nhDemir", F.V(x, 0.08), F.V(x, 2.02), 0.019, DMR, 5); for (const y of [0.08, 0.72, 1.12, 2.02]) cubuk(S, "nhDemir", F.V(a, y), F.V(b, y), 0.017, DMR, 5); F.kutu("nhDemir", (a + b) / 2, 0.1, 0, W - 0.05, 0.61, 0.012, renk("#5b332d")); F.kutu("nhDemir", (a + b) / 2, 0.22, 0.01, W - 0.17, 0.37, 0.014, renk("#6a3c34")); for (let k = 1; k < 5; k++) cubuk(S, "nhDemir", F.V(a + ((b - a) * k) / 5, 0.72), F.V(a + ((b - a) * k) / 5, 2.12), 0.0085, DMR, 4); }
    // asma kilit ve zinciri
    const y = 1.12, z = 0.075; F.kutu("nhPirinc", 0, y - 0.21, z, 0.155, 0.14, 0.05, renk("#c69a4a")); F.kutu("nhPirinc", 0, y - 0.18, z + 0.004, 0.11, 0.08, 0.05, renk("#d9b061")); S.b("nhCelik").geo(new THREE.TorusGeometry(0.052, 0.012, 7, 16, PI), F.mat(0, y - 0.045, z)); for (const s of [-1, 1]) cubuk(S, "nhCelik", F.V(s * 0.052, y - 0.08, z), F.V(s * 0.052, y - 0.045, z), 0.012, B, 6); S.b("nhKoyu").geo(new THREE.CircleGeometry(0.012, 10), F.mat(0, y - 0.13, z + 0.031)); F.kutu("nhKoyu", 0, y - 0.165, z + 0.03, 0.009, 0.035, 0.002);
    for (let k = 0; k < 9; k++) { const x = -0.12 + k * 0.03, m = new THREE.Matrix4().makeRotationX(k % 2 ? 0.6 : -0.6); S.b("nhCelik").geo(new THREE.TorusGeometry(0.021, 0.005, 5, 10), F.mat(x, y - 0.012 - 0.02 * Math.sin((k / 8) * PI), 0.045).multiply(m)); }
  }
  /* ================= Saçak ve piramit külah ================= */
  function cati() {
    const f = BETA, k = (L) => L.map(([a, h]) => [a, g + h]); cokTorna(S, "nhSiva", C, k([[RD + 0.1, 4.16], [4.92, 4.27]]), 12, f, renk("#e7e3da")); cokTorna(S, "nhKursun", C, k([[4.92, 4.26], [4.98, 4.27], [4.98, 4.36], [4.93, 4.39], [3.62, 4.8], [0.07, 8.3]]), 12, f, KURS);
    for (let i = 0; i < 24; i++) { const q = i * 15, c = i % 2 ? Math.cos(15 * DR) : 1; cubuk(S, "nhKursun", w(q, 4.94 * c, 4.4), w(q, 3.63 * c, 4.815), i % 2 ? 0.02 : 0.032, KURA, 5); cubuk(S, "nhKursun", w(q, 3.63 * c, 4.815), w(q, 0.08, 8.3), i % 2 ? 0.02 : 0.034, KURA, 5); }
    for (let i = 0; i < 12; i++) for (const [r, h] of [[2.55, 5.857], [1.35, 7.04]]) cubuk(S, "nhKursun", w(i * 30, r, h + 0.004), w(i * 30 + 30, r, h + 0.004), 0.011, KURA, 4);
    S.torna("nhPirinc", C, k([[0.13, 8.2], [0.1, 8.32], [0.04, 8.4], [0.1, 8.5], [0.1, 8.56], [0.035, 8.66], [0.065, 8.76], [0.02, 8.86], [0.012, 9.25], [0.002, 9.3]]), 14, renk("#b9a06a"));
    // halkanın düz sıvalı tavanı: iç altıgene kadar
    for (let i = 0; i < 12; i++) { const r = (j) => (j % 2 ? RI * Math.cos(30 * DR) : RI), P = [w(i * 30, RD, 4.14), w(i * 30 + 30, RD, 4.14), w(i * 30 + 30, r(i + 1), 4.14), w(i * 30, r(i), 4.14)]; S.b("nhSiva").dort(...P, P.flatMap((q) => [q[0] / 4, q[1] / 4]), renk("#eeebe4")); }
  }
  /* ================= Altı sütunlu çekirdek ================= */
  function cekirdek() {
    const Y0 = 2.2, W = 0.69, yk = (n = 18) => [[-W, Y0], ...Array.from({ length: n + 1 }, (_, i) => { const a = PI * (1 - i / n); return [W * Math.cos(a), 2.56 + 0.76 * Math.sin(a) ** 0.96]; }), [W, Y0]];
    for (let i = 0; i < 6; i++) {
      const q = G(i * 60, RI), F = yuz(S, G(i * 60, RI), G(i * 60 + 60, RI), g), h = F.l / 2;
      S.kutu("nhTas", q, u, g + F0 - 0.1, 0.62, 0.62, 0.2, TAS2); S.torna("nhGovde", q, [[0.262, g + F0 + 0.1], [0.262, g + F0 + 0.17], [0.243, g + F0 + 0.2], [0.24, g + 0.7], [0.232, g + 1.85]], 28, TAS, 1, 0.3); S.torna("nhGovde", q, [[0.24, g + 1.84], [0.252, g + 1.855], [0.24, g + 1.87]], 28, TAS2);
      // başlık: daireden kareye üçgenlerle geçiş
      { const m = 32, bz = BETA + i * 60 * DR, U = (j, k) => { const a = (j / m) * 2 * PI, c = Math.cos(a), s = Math.sin(a), kr = 0.355 / Math.max(Math.abs(c), Math.abs(s)), kk = k ** 1.25, r = 0.238 + (Math.min(kr, 0.45) - 0.238) * kk; return [q[0] + Math.cos(a + bz) * r, q[1] + Math.sin(a + bz) * r, g + 1.87 + 0.27 * k]; }; for (let j = 0; j < m; j++) for (let k = 0; k < 4; k++) S.b("nhGovde").dort(U(j, k / 4), U(j + 1, k / 4), U(j + 1, (k + 1) / 4), U(j, (k + 1) / 4), [j / 8, k / 14, (j + 1) / 8, k / 14, (j + 1) / 8, (k + 1) / 14, j / 8, (k + 1) / 14], TAS); S.kutu("nhGovde", q, [Math.cos(bz), Math.sin(bz)], g + 2.13, 0.68, 0.68, 0.08, TAS); }
      S.torna("nhSiva", q, [[0.235, g + 2.2], [0.235, g + 4.15]], 16, SIVA);
      F.sek("nhSiva", sekilN([[-h, Y0], ...yk(), [h, Y0], [h, 4.15], [-h, 4.15]]), -0.21, 0.42, SIVA); F.kutu("nhAhsap", 0, Y0 - 0.03, 0, 2 * W + 0.14, 0.1, 0.17, KIRIS);
      if (i === 2) { // yenileme kitabesi: girişe bakan kemerin içinde
        const ust = (x) => 2.56 + 0.76 * Math.sin(Math.acos(Math.max(-1, Math.min(1, x / W)))) ** 0.96, H = 2.9, k = [[-W, 2.27], [W, 2.27]]; for (let j = 0; j <= 12; j++) { const x = W * (1 - j / 6); k.push([x, Math.min(H, ust(x))]); } F.sek("nhTas", sekilN(k), 0.06, 0.12, TAS); F.pano("nhKitabe", sekilN(k), 0.186);
      }
    }
    // pandantif ve küçük kubbe
    const ap = RI * Math.cos(30 * DR) - 0.21, hr = (q) => ap / Math.cos(((((q % 60) + 60) % 60) - 30) * DR), n = 48; for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) { const a = (i / n) * 360, b = ((i + 1) / n) * 360, R = (q, e) => ap + (hr(q) - ap) * Math.cos((e * PI) / 2), P = [w(a, R(a, k / 4), 3.42 + 0.38 * (k / 4)), w(b, R(b, k / 4), 3.42 + 0.38 * (k / 4)), w(b, R(b, (k + 1) / 4), 3.42 + 0.38 * ((k + 1) / 4)), w(a, R(a, (k + 1) / 4), 3.42 + 0.38 * ((k + 1) / 4))]; S.b("nhSiva").dort(...P, [i / 12, k / 10, (i + 1) / 12, k / 10, (i + 1) / 12, (k + 1) / 10, i / 12, (k + 1) / 10], SIVA); }
    icKubbe(S, "nhSiva", C, g + 3.8, ap, 1.05, SIVA, 40, 10); for (let i = 0; i < 40; i++) cubuk(S, "nhSiva", w(i * 9, ap - 0.005, 3.8), w(i * 9 + 9, ap - 0.005, 3.8), 0.022, renk("#e4e0d8"), 5);
  }
  /* ================= Mezar ================= */
  function mezar() {
    const y = F0; S.kutu("nhLevha", T(0, 0), u, g + y, 2.86, 1.46, 0.64, renk("#e6dcc8"), 0.9); S.kutu("nhLevha", T(0, 0), u, g + y + 0.64, 2.96, 1.56, 0.07, renk("#dcd2be"), 1); S.kutu("nhLevha", T(0, 0), u, g + y - 0.02, 3.0, 1.6, 0.08, renk("#cfcac0"));
    const y0 = y + 0.71, yr = y0 + 0.5, W = 0.44, a0 = -1.02, a1 = 1.2, D = (ad, P, uv, r) => S.b(ad).dort(...P.map((q) => t(...q)), uv, r), ts = renk("#e3dccd"); // beşik biçimli kapak taşı
    for (const s of [1, -1]) D("nhMermer", s > 0 ? [[a1, W, y0], [a0, W, y0], [a0, 0.03, yr], [a1, 0.03, yr]] : [[a0, -W, y0], [a1, -W, y0], [a1, -0.03, yr], [a0, -0.03, yr]], [0, 0, 1.1, 0, 1.1, 0.33, 0, 0.33], ts); D("nhMermer", [[a0, -0.03, yr], [a1, -0.03, yr], [a1, 0.03, yr], [a0, 0.03, yr]], [0, 0, 1.1, 0, 1.1, 0.03, 0, 0.03], ts); for (const a of [a0, a1]) D("nhMermer", [[a, -W, y0], [a, W, y0], [a, 0.03, yr], [a, -0.03, yr]], [0, 0, 0.44, 0, 0.23, 0.25, 0.21, 0.25], ts);
    // örtü: iki yana iner, kenarı hafif dalgalı
    const n = 26, c0 = -0.8, c1 = 1.0, ny = (s, k, i) => { const e = 0.012 + 0.006 * Math.sin(i * 1.7 + k * 3) * k, b = 0.03 + (W * 0.93 - 0.03) * k, h = yr - 0.5 * ((b - 0.03) / (W - 0.03)); return [s * (b + e * 0.76), h + e * 0.65]; }; for (const s of [1, -1]) for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) { const A = (j) => c0 + ((c1 - c0) * j) / n, nk = (j, e) => { const [b, h] = ny(s, e / 4, j); return t(A(j), b, h); }, U = (j) => (s > 0 ? 1 - j / n : j / n), V = (e) => 1 - e / 4; S.b(s > 0 ? "nhOrtu" : "nhOrtu2").dort(nk(i, k + 1), nk(i + 1, k + 1), nk(i + 1, k), nk(i, k), [U(i), V(k + 1), U(i + 1), V(k + 1), U(i + 1), V(k), U(i), V(k)]); } S.b("nhYesil").dort(t(c0, -0.045, yr + 0.012), t(c1, -0.045, yr + 0.012), t(c1, 0.045, yr + 0.012), t(c0, 0.045, yr + 0.012), [0, 0, 1, 0, 1, 1, 0, 1]);
    for (const [a, b] of [[-0.82, 0.5], [1.06, 0.5], [-0.82, -0.5], [1.06, -0.5]]) { const s = Math.sign(b), d = 0.3 * s; S.kutu("nhLevha", T(a, b - 0.02 * s), [Math.cos(BETA + d), Math.sin(BETA + d)], g + y0, 0.13, 0.17, 0.14, renk("#f6f5f1"), 1); }
    // baş taşı: yukarı daralan ayak, kare gövde, dilimli kavuk
    const ab = -1.16, hy = y0 + 0.5, P0 = [[-1.44, -0.34], [-0.98, -0.34], [-0.98, 0.34], [-1.44, 0.34]], P1 = [[ab - 0.085, -0.085], [ab + 0.085, -0.085], [ab + 0.085, 0.085], [ab - 0.085, 0.085]]; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; D("nhMermer", [[...P0[i], y0], [...P0[j], y0], [...P1[j], hy], [...P1[i], hy]], [0, 0, 0.3, 0, 0.2, 0.25, 0.1, 0.25], renk("#ece2cc")); }
    S.kutu("nhMermer", T(ab, 0), u, g + hy - 0.01, 0.165, 0.165, 0.2, renk("#e8e2d5"), 1); D("nhLevhaYazi", [[-1.448, 0.15, y0 + 0.03], [-1.448, -0.15, y0 + 0.03], [-1.332, -0.11, y0 + 0.31], [-1.332, 0.11, y0 + 0.31]].map(([a, b, h]) => [a - 0.012, b, h]), [0, 0, 1, 0, 0.9, 1, 0.1, 1], B);
    { const nU = 132, nV = 20, dil = 22, k0 = hy + 0.17, H = 0.35, pos = [], uv = [], ix = []; for (let j = 0; j <= nV; j++) { const e = j / nV, a = -PI / 2 + PI * e, rr = 0.305 * Math.max(0.17, Math.cos(a * 0.985) ** 0.62) * (e > 0.5 ? 1 : 1.0), z = k0 + H * (0.5 + 0.5 * Math.sin(a)); for (let i = 0; i <= nU; i++) { const f = (i / nU) * 2 * PI, q = Math.abs(Math.cos((f * dil) / 2)), r = rr * (1 - 0.1 * (1 - q ** 0.55)); const [X, Z] = T(ab + r * Math.cos(f), r * Math.sin(f)); pos.push(X, g + z, -Z); uv.push((i / nU) * 2, e); } }
      for (let j = 0; j < nV; j++) for (let i = 0; i < nU; i++) { const p = j * (nU + 1) + i, q = p + nU + 1; ix.push(p, p + 1, q + 1, p, q + 1, q); } const ge = new THREE.BufferGeometry(); ge.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); ge.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); ge.setIndex(ix); ge.computeVertexNormals(); S.b("nhMermer").geo(ge, new THREE.Matrix4(), renk("#e9e0cd"), 0.5); S.torna("nhMermer", T(ab, 0), [[0.075, g + k0 + H - 0.03], [0.06, g + k0 + H + 0.05], [0.05, g + k0 + H + 0.07], [0.005, g + k0 + H + 0.08]], 14, renk("#ddd4c2")); }
    // halkadaki yazısı seçilmeyen eski mezar taşları
    const tas = (q, r, en, H, d, egri) => { const F = yuz(S, G(q + d, r), G(q - d, r), g + F0), L = [[-en, 0], [en, 0], [en * 0.92, H * 0.62], ...(egri ? [[en * 1.05, H * 0.72], [en * 0.6, H * 0.88], [0, H]] : [[en * 0.8, H * 0.9], [0, H]])]; F.sek("nhMermer", sekilN([...L, ...L.slice(2, -1).reverse().map(([a, b]) => [-a, b])]), -0.05, 0.1, renk("#d6cdbb")); };
    tas(-52, 3.72, 0.17, 1.05, 3, 1); tas(-88, 3.7, 0.15, 0.85, 3, 0); tas(-112, 3.72, 0.19, 1.35, 3, 0); tas(28, 3.72, 0.16, 0.8, 3, 1);
  }
  /* ================= Çevre ================= */
  function cevre() {
    for (const q of [8, -36, 62, 206]) { const c = G(q, 9.1), d = [-Math.sin(BETA + q * DR), Math.cos(BETA + q * DR)], y = S.h(...c), ah = renk("#a4693c"); for (let k = 0; k < 4; k++) { const e = G(q, 8.95 + k * 0.12); S.kutu("nhAhsap", e, d, y + 0.44, 1.7, 0.095, 0.045, ah, 1); } for (let k = 0; k < 3; k++) { const e = G(q, 9.42 + k * 0.03); S.kutu("nhAhsap", e, d, y + 0.58 + k * 0.13, 1.7, 0.04, 0.095, ah, 1); } for (const s of [-0.7, 0.7]) { const e = [c[0] + d[0] * s, c[1] + d[1] * s]; S.kutu("demir", e, d, y - 0.1, 0.06, 0.42, 0.54, renk("#22282a")); } }
    for (const [q, r] of [[24, 8.5], [222, 8.5]]) { const c = G(q, r), y = S.h(...c); S.torna("nhAhsap", c, [[0.17, y + 0.12], [0.2, y + 0.75], [0.18, y + 0.76]], 14, renk("#8a2f28")); S.torna("demir", c, [[0.03, y - 0.1], [0.03, y + 0.2]], 6, renk("#22282a")); }
  }
  return o;
}

/* ================= Dokular ================= */
/** Girişteki kitabe: fotoğraftan satır satır okunan Osmanlıca metin (12 Recep 1324) */
const KIT = ["رونق افزاى مقام معلاى خلافت مقدسۀ اسلاميه و شرفبخشاى اريكۀ سلطنت معظمۀ عثمانيه", ["السلطان ابن السلطان السلطان الغازى", "عبد الحميد", "خان ثانى افندمز حضرتلرينك"], "آثار متبركۀ لا تحصاى شاهانه لرينه علاوةً خواجه نصر الدين مرحومك اشبو تربه لرى دخى قونيه واليسى", "عطوفتلو فائق بك افندى حضرتلرينك زمان مأموريتنده بالتبرك تجديداً انشا اولنمشدر"];
const kitabeC = () => ciz(1400, 640, "#cdb48c", (x, w, h) => {
  lekele(x, w, h, 811, 0.22); const mr = "#2c2219", sat = 132, y0 = 52; x.strokeStyle = "rgba(96,70,42,.8)"; x.lineWidth = 5; x.strokeRect(22, 22, w - 44, h - 44);
  for (let j = 0; j < 4; j++) { const Y = y0 + j * (sat + 4); x.lineWidth = 3.5; x.strokeStyle = "rgba(96,70,42,.75)"; x.strokeRect(44, Y, w - 88, sat - 4); const o = Y + sat * 0.5; if (j === 1) { yaz(x, KIT[1][0], w - 370, o, 600, 74, mr); yaz(x, KIT[1][1], 660, o, 170, 66, mr); x.beginPath(); x.ellipse(660, o, 104, 58, 0, 0, 7); x.stroke(); yaz(x, KIT[1][2], 300, o, 480, 74, mr); } else if (j === 3) { yaz(x, KIT[3], 805, o, 1060, 72, mr); yaz(x, "سنه ١٣٢٤", 148, o - 27, 170, 46, mr); yaz(x, "١٢ رجب", 148, o + 28, 150, 46, mr); } else yaz(x, KIT[j], w / 2, o, w - (j ? 130 : 290), 72, mr); }
});
const ortuC = (yazili) => ciz(1536, 460, "#0d7a4c", (x, w, h, r) => {
  for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(${r() < 0.5 ? "0,40,22" : "90,210,150"},${0.03 + r() * 0.05})`; x.fillRect(0, r() * h, w, 1 + r() * 2); } const sr = "#e5cf6a", kus = (X, Y, L, dik) => { x.save(); x.translate(X, Y); if (dik) x.rotate(PI / 2); x.strokeStyle = sr; x.lineWidth = 3; for (const e of [-15, 15]) { x.beginPath(); x.moveTo(0, e); x.lineTo(L, e); x.stroke(); } for (let q = 10; q < L - 6; q += 20) { x.lineWidth = 3.4; x.beginPath(); x.ellipse(q, 0, 6.5, 9, 0, 0, 7); x.stroke(); } x.restore(); };
  kus(40, h - 92, w - 80); kus(58, 10, h - 110, 1); kus(w - 58, 10, h - 110, 1); x.fillStyle = "#e0c65a"; for (let q = 0; q < w; q += 7) x.fillRect(q, h - 26, 4, 24); x.fillRect(0, h - 30, w, 5);
  if (yazili) { yaz(x, "كل نفس ذائقة الموت", 620, 118, 560, 104, sr); yaz(x, "ثم إلينا ترجعون", 620, 246, 460, 100, sr); yaz(x, "الله", w - 190, 236, 110, 92, sr); x.strokeStyle = sr; x.lineWidth = 4; x.beginPath(); x.ellipse(w - 190, 236, 74, 84, 0, 0, 7); x.stroke(); }
  for (const [X, Y, R] of yazili ? [[205, 170, 46], [1080, 170, 50], [w - 190, 80, 24]] : [[300, 170, 50], [620, 170, 56], [940, 170, 56], [1240, 170, 50]]) { gul(x, X, Y, R, [sr, "#d3b84e", "#0d7a4c"]); for (let i = 0; i < 8; i++) { const a = ((i + 0.5) / 8) * 2 * PI; x.fillStyle = sr; x.beginPath(); x.ellipse(X + Math.cos(a) * R * 1.45, Y + Math.sin(a) * R * 1.45, R * 0.3, R * 0.12, a, 0, 7); x.fill(); } }
});
const sutunC = () => ciz(512, 1024, "#e6d9bf", (x, w, h, r) => { lekele(x, w, h, 821, 0.34); for (let i = 0; i < 90; i++) { const X = r() * w, Y = r() * h, l = 60 + r() * 260; x.strokeStyle = `rgba(${r() < 0.6 ? "146,104,58" : "250,240,220"},${0.06 + r() * 0.16})`; x.lineWidth = 1 + r() * 7; for (const o of [0, w, -w]) { x.beginPath(); x.moveTo(X + o, Y); x.bezierCurveTo(X + o + (r() - 0.5) * 30, Y + l * 0.3, X + o + (r() - 0.5) * 60, Y + l * 0.7, X + o + (r() - 0.5) * 50, Y + l); x.stroke(); } } for (let i = 0; i < 26; i++) { x.fillStyle = `rgba(190,120,50,${0.05 + r() * 0.12})`; x.beginPath(); x.ellipse(r() * w, r() * h, 20 + r() * 60, 30 + r() * 110, r(), 0, 7); x.fill(); } });
const damarC = (t, k) => ciz(512, 512, t, (x, w, h, r) => { for (let i = 0; i < 70; i++) { x.strokeStyle = `rgba(${r() < 0.7 ? k : "255,255,255"},${0.04 + r() * 0.12})`; x.lineWidth = 1 + r() * r() * 8; const a = r() * w * 1.4 - w * 0.4, d = 150 + r() * 260; x.beginPath(); x.moveTo(a, -10); x.bezierCurveTo(a + d * 0.3, h * 0.3, a + d * 0.6, h * 0.65, a + d, h + 10); x.stroke(); } lekele(x, w, h, 823, 0.12); });
const parkeC = () => ciz(512, 512, "#8d8279", (x, w, h, r) => { const s = 64; for (let j = 0; j < 16; j++) for (let i = 0; i < 9; i++) { x.fillStyle = ["#d8cbc0", "#cfc0b4", "#e0d4ca", "#c8b8ac"][(r() * 4) | 0]; x.fillRect(i * s - (j % 2) * 32 + 1.5, j * 32 + 1.5, s - 3, 29); } lekele(x, w, h, 825, 0.14); });
const levhaC = () => ciz(256, 340, "#8d9090", (x, w, h, r) => { lekele(x, w, h, 827, 0.3); x.strokeStyle = "rgba(40,42,44,.8)"; x.lineWidth = 7; x.strokeRect(16, 16, w - 32, h - 32); sarma(x, w / 2, h / 2, 82, 1, { dal: "rgba(52,54,56,.75)", yaprak: ["rgba(58,60,62,.75)", "rgba(200,202,202,.5)"], cicek: ["#b4b6b6", "#6a6c6c", "#454848"], kalin: 4 }); }); // yazısı okunamadığından bezeme

let onb = null; unutulacak(() => (onb = null));
export function nhMalzeme() {
  if (onb) return onb; const D = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.86, ...o }), tk = (c) => doku(c, { tekrar: false });
  onb = {
    nhTas: isle(D({ map: doku(blok(801, ["#e2d2b4", "#d6c4a3", "#ebdfc8", "#cdb994", "#e6dccb"], { sira: 9, w0: 0.5, w1: 0.95, derz: "#8d7d62", dg: 3, yas: 0.26, damar: 5 })), roughness: 0.82 }), "puruzlu", { uv: [4, 4], guc: 0.35, kabart: 0.6, doy: 0.2 }),
    nhMermer: isle(D({ map: doku(damarC("#ece5d6", "148,130,102")), roughness: 0.66 }), "puruzlu", { uv: [2, 2], guc: 0.28, kabart: 0.4, doy: 0.1 }), nhLevha: D({ map: doku(blok(803, ["#e8e6e2", "#dcdedf", "#f0ece2", "#d5d9dc"], { sira: 4, w0: 0.55, w1: 0.9, derz: "#a9a69e", dg: 2, yas: 0.12, damar: 7 })), roughness: 0.42 }),
    nhSutun: isle(D({ map: doku(sutunC()), roughness: 0.7 }), "puruzlu", { uv: [2, 4], guc: 0.4, kabart: 0.6, doy: 0.2 }), nhGovde: isle(D({ map: doku(sutunC()), color: "#e8dcc4", roughness: 0.62 }), "puruzlu", { uv: [1.5, 3], guc: 0.5, kabart: 0.7, doy: 0.3 }),
    nhSiva: isle(D({ map: doku(ciz(256, 256, "#ffffff", (x, w, h) => lekele(x, w, h, 805, 0.07))), roughness: 0.94 }), "siva", { uv: [4, 4], guc: 0.3, kabart: 0.5, doy: 0 }), nhAhsap: isle(D({ map: doku(ciz(256, 256, "#ffffff", (x, w, h, r) => { for (let i = 0; i < 100; i++) { x.fillStyle = `rgba(40,18,10,${0.03 + r() * 0.1})`; x.fillRect(0, r() * h, w, 1 + r() * 3); } })), roughness: 0.62 }), "ahsap", { uv: [2, 2], guc: 0.3, kabart: 0.4, doy: 0.2 }),
    nhKursun: isle(D({ map: doku(ciz(256, 256, "#ffffff", (x, w, h, r) => { lekele(x, w, h, 807, 0.2); for (let i = 0; i < 50; i++) { x.fillStyle = `rgba(${r() < 0.5 ? "40,46,52" : "214,220,226"},${0.05 + r() * 0.09})`; x.fillRect(r() * w, r() * h, 2 + r() * 5, 20 + r() * 70); } })), roughness: 0.56, metalness: 0.3 }), "puruzlu", { uv: [4, 4], guc: 0.22, kabart: 0.3, doy: 0 }),
    nhParke: isle(D({ map: doku(parkeC()), roughness: 0.92 }), "puruzlu", { uv: [2.5, 2.5], guc: 0.35, kabart: 0.5, doy: 0.2, dik: false }), nhDoseme: D({ map: doku(blok(809, ["#dedbd3", "#d3d0c8", "#e6e2d8"], { sira: 5, w0: 0.6, w1: 1.0, derz: "#9c978c", dg: 3, yas: 0.16, damar: 4 })), roughness: 0.55 }), nhDuz: D({ roughness: 0.9 }),
    nhDemir: D({ roughness: 0.5, metalness: 0.35 }), nhPirinc: D({ color: "#d8b56a", roughness: 0.34, metalness: 0.85 }), nhCelik: D({ color: "#b9bec2", roughness: 0.3, metalness: 0.9 }), nhKoyu: D({ color: "#100e0c", roughness: 1 }),
    nhKitabe: D({ map: tk(kitabeC()), roughness: 0.7 }), nhOrtu: D({ map: tk(ortuC(1)), roughness: 0.78 }), nhOrtu2: D({ map: tk(ortuC(0)), roughness: 0.78 }), nhYesil: D({ color: "#0d7a4c", roughness: 0.78 }), nhLevhaYazi: D({ map: tk(levhaC()), roughness: 0.6 })
  };
  return onb;
}
