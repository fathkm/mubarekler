// MİMAR SİNAN TÜRBESİ (Süleymaniye, Fatih/İstanbul; 1588): üçgen hazire, köşede sebil, içeride altı ayaklı açık türbe.
// Dayanak: harita sınırı (OpenStreetMap); açık türbenin ölçüleri N. Öter'in makalesinden (Karadeniz Sosyal Bilimler Dergisi, 2024/30: kaide 3,75 x 2,10 m, sanduka 2,70 m, baş 0,98, ayak 0,80 m ve M. Bulut'un plan ile görünüş çizimleri); sebil, duvar ve kitâbe Commons'taki serbest lisanslı fotoğraflardan, yükseklikleri oranla kestirildi.
// Yerel eksen: P(a, b) a hâcet pencereli duvar boyunca sebilden güneydoğuya, b sokaktan bahçeye doğru. h sebilin önündeki sokaktan metre.
import { cevre30 } from "./bulut-d-cevre30.js";
import * as THREE from "three";
import { renk, B, ccw, ofset, cepheYap } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { yum, yuz, sekilN, dortN, kemerN, cokTorna } from "./bursa-ortak.js";
import { profil, ag } from "./uc-kumbetler-orgu.js";
import { msMalzeme } from "./mimar-sinan-doku.js";

const PI2 = Math.PI * 2, kar = (c, k) => c.map((v) => v * k), D = [0.6843, -0.7292], M_ = [0.7292, 0.6843], C8 = Math.cos(Math.PI / 8), TH0 = Math.atan2(D[1], D[0]);
const AC = renk("#e9e0cd"), GRI = renk("#cfc7b6"), ESKI = renk("#a9a498"), KUF = kar(renk("#dfd3bc"), 1.3), KUFK = kar(renk("#c9bda6"), 1.2), ACIK = renk("#e2d9c8"), DUV = renk("#efe5d2"), DEM = renk("#1d2322"), SND = renk("#d0cabe"), PEMBE = renk("#d3bba9");
const GH = 1.25, AX = 4.27, BB = 0.95; // bahçe kotu, açık türbenin ekseni ve duvara bakan yüzü
const KN = [-1.96, 1.06], AP = 1.32; // sebilin ortası ve yarı genişliği

export function mimarSinan(S) {
  const O = [-8.6, 2.5], P = (a, b) => [O[0] + D[0] * a + M_[0] * b, O[1] + D[1] * a + M_[1] * b], ab = (x, y) => { const X = x - O[0], Y = y - O[1]; return [X * D[0] + Y * D[1], X * M_[0] + Y * M_[1]]; };
  const C = P(...KN), Z = S.ham(...C) + 0.02, G = Z + GH, r = rasgele(1588), W = (a, b, h) => [...P(a, b), Z + h], cok = (L) => ccw(L.map((q) => P(...q))), u0 = [-D[0], -D[1]]; let cep = !!S.cep;
  const N0 = [-1.0, 4.25], N1 = [13.58, 13.3], E0 = [15.35, 0], S7 = [KN[0] + AP, KN[1] - AP * Math.tan(Math.PI / 8)], S1 = [KN[0] + AP * Math.tan(Math.PI / 8), KN[1] + AP]; // duvar uçları ve sebile bağlanan köşeler
  const sek8 = (ap) => Array.from({ length: 8 }, (_, i) => { const t = TH0 + ((i + 0.5) * Math.PI) / 4; return [C[0] + (ap / C8) * Math.cos(t), C[1] + (ap / C8) * Math.sin(t)]; });
  const yer = (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(x - C[0], y - C[1]), k = yum(5, 24, d); let z = Z + (h - Z) * k; if (b < 0.6 && a > -4 && a < 22) z = Z + (z - Z) * (0.35 + 0.65 * yum(16, 26, a)); return z; };
  const o = {
    merkez: P(3.4, 2.0), yari: 9.5, on: u0, P, T: P, ab, G, Z, yer, icKat: Z, serbest: () => undefined, tepe: 6.05, icMerkez: P(AX, 2.8), vakit: "ogle",
    sil: (b) => { const [a, c] = ab(...b.m); return (a > -24 && a < 1 && c > 8 && c < 30 && b.A < 700) || (a > -3 && a < 17 && c > -2 && c < 12); },
    dolu: [cok([[-0.55, 0.7], [0, 0], E0, [15.35, 7], N1, [6, 8.6], N0, S1]), ccw(sek8(2.3))],
    alan: [["tasZ", cok([[-14, -8.2], [48, -8.2], [48, -1.35], [-3.4, -1.35], [-6.2, 0.5], [-9, 3]])], ["kaldirimZ", cok([[-3.5, -1.4], [18, -1.4], [18, 0.2], [0, 0.2], [-3.2, 0.4]])]],
    agac: [["cinar", ...P(6.4, 7.3), 1.1], ["cinar", ...P(10.6, 7.6), 0.95], ["servi", ...P(13.4, 11.2), 0.62], ["servi", ...P(11.6, 10.0), 0.5], ["cinar", ...P(8, -14), 0.85], ["cinar", ...P(17, -15), 0.95], ["cinar", ...P(33, -14), 0.9], ["cinar", ...P(-17, 17), 0.8], ["cinar", ...P(-9, 20), 0.7]],
    yayDar: [-1, 5], bakis: { u: [u0[0] * 0.76 - M_[0] * 0.65, u0[1] * 0.76 - M_[1] * 0.65], e: 0.06, d: 14.5 }, yuru: [...P(-2.5, -5.4), ...P(AX, -1.6)], engeller: [], icMalzeme: () => msMalzeme(S.cep)
  };
  const sk = (a, b, h = 1.72) => { const q = P(a, b); return [...q, S.h(...q) + h]; }; // sokaktaki ziyaretçinin gözü; bahçeye girilmez, kapısı görülmedi
  o.ziyaret = () => [
    { yol: [W(-9.5, -5.2, 2.6), W(-7.2, -4.2, 1.8)], bak: W(1.6, 1.2, 2.6), ad: "Mimar Sinan Türbesi", yazi: "Koca Sinan 1588'de vefat etti ve Süleymaniye'nin yanı başındaki bu üçgen bahçeye defnedildi. İki sokağın birleştiği köşede sebili vardır. Bazı araştırmacılar bahçenin biçimini açık bir pergele benzetir." },
    { yol: [W(-6.6, -1.2, 1.7), W(-5.6, -1.6, 1.75)], bak: W(-1.9, 1.2, 2.7), ad: "Köşedeki sebil", yazi: "Sekiz kenarlı, kubbeli mermer sebilin altı yüzü sokağa bakar. Yoldan geçene su dağıtılan pencerelerin altında çeşme nişleri vardır. Ne zaman yapıldığı kesin bilinmez." },
    { yol: [W(2.0, -4.6, 1.8), W(3.7, -3.4, 1.8)], bak: W(AX, 0, 3.0), ad: "Hâcet penceresi", yazi: "Türbe sokaktan bu pencereyle görülür; gelen geçen burada durup dua eder. Duvarın bu cephesinde biri hâcet penceresi olmak üzere on bir, arka sokakta beş pencere vardır." },
    { yol: [sk(AX - 0.4, -3), sk(AX, -3.1, 1.75)], bak: W(AX, 0, 4.24), ad: "Sâî'nin kitâbesi", yazi: "On beş mısralık kitâbeyi Sinan'ın dostu Sâî Mustafa Çelebi yazdı. Süleymaniye'yi, su yollarını ve Çekmece köprüsünü anar; son mısrası 996 (1588) tarihini verir. Modelde sağdaki üç mısra okunamadığından bezemeyle geçildi." },
    { yol: [sk(AX - 0.8, -2), sk(AX - 0.45, -1.55)], bak: W(AX + 0.05, 2.2, 3.0), ad: "Altı ayaklı açık türbe", yazi: "Pencereden bakınca açık türbe görünür. Kaidesi 3,75'e 2,10 metredir. Altı taş ayağı sivri kemerler bağlar; ayaklardaki yivler kemerlerde de sürer. Selâtin türbelerini yapan mimarın kendi türbesi bu kadar küçüktür." },
    { yol: [sk(AX - 0.3, -1.0), sk(AX + 0.42, -0.62, 1.78)], bak: W(AX - 0.08, 1.9, 2.5), ad: "Sanduka ve kavuk", yazi: "Mermer sanduka 2,70 metre boyundadır, ayak ucuna doğru daralır. Baş taşının üstünde burmalı bir kavuk, ön yüzünde rûmî ve palmet kabartmaları vardır." },
    { yol: [sk(AX + 0.1, -0.7), sk(AX + 0.3, -0.62, 1.78)], bak: W(AX + 0.05, 2.0, 4.3), ad: "İstiridye kubbe", yazi: "Sandukanın baş tarafını içi istiridye kabuğu gibi dilimli küçük bir kubbe örter. Ayak tarafında örtü düzdür ve sekizgenlerden kurulan bir geçme ile süslüdür." },
    { yol: [sk(7.6, -1.2), sk(8.9, -1.9)], bak: W(9.6, 2.5, 2.7), ad: "Bahçedeki öteki kabirler", yazi: "Duvarın mermer şebekelerinden bakılan üçgen bahçede başka mezarlar da vardır. Birinin, 1922'de vefat eden mimar Ali Talât Bey'e ait olduğu türbedeki tanıtma levhasında yazılıdır. Türbe 1933-1934'te onarıldı." }
  ];
  o.insan = () => { const y = (a, b) => [...P(a, b), S.h(...P(a, b)) + 0.13]; return [[...y(AX + 1.5, -1.0), P(AX, 2), "dua", "amca", 1], [...y(AX + 2.4, -1.15), P(AX, 2), "bagli", "hanim"], [...y(11.4, -0.8), P(16, -0.8), "bagli", "genc"]]; };
  o.yap = () => { cep = !!S.cep; if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => { const [a, b] = ab(x, y); return !(a > -8 && a < 22 && b > -10 && b < 16); }); duvarlar(); sebil(); turbe(); bahce(); sokak(); };

  /* ================= Bahçe duvarı ================= */
  const Fy = (p, q, g = Z) => yuz(S, P(...p), P(...q), g);
  const cerceve = (F, x0, x1, y0, y1, L, ad = "msDuz", c = AC) => { for (const [p, e, z] of L) { const a = x0 + p, b = x1 - p, h0 = y0 + p, h1 = y1 - p; for (const X of [a + e / 2, b - e / 2]) F.kutu(ad, X, h0, z / 2, e, h1 - h0, z, c); for (const Y of [h0, h1 - e]) F.kutu(ad, (a + b) / 2, Y, z / 2, b - a - 2 * e, e, z, c); if (!cep) { const k = 0.007, a2 = a + e, b2 = b - e, g0 = h0 + e, g1 = h1 - e, D = kar(c, 0.42); for (const X of [a2, b2 - k]) F.dik(ad, X, X + k, g0, g1, 0.045, [0, 0, 0.01, 0.3], D); for (const Y of [g0, g1 - k]) F.dik(ad, a2, b2, Y, Y + k, 0.045, [0, 0, 0.3, 0.01], D); } } };
  // Palmet dizili tepelik: dilimli kenar gerçek parça, kabartması kaplama
  const MOD = [[0, 0.15], [0.07, 0.2], [0.15, 0.205], [0.22, 0.175], [0.27, 0.18], [0.31, 0.235], [0.38, 0.27], [0.44, 0.275], [0.5, 0.31], [0.56, 0.275], [0.62, 0.27], [0.69, 0.235], [0.73, 0.18], [0.78, 0.175], [0.85, 0.205], [0.93, 0.2]];
  function tepelik(F, x0, x1, y, z, kal, c = ESKI) {
    const n = Math.max(1, Math.round((x1 - x0) / 0.3)), m = (x1 - x0) / n, L = [[x0, y], [x1, y]]; const U = []; for (let i = 0; i < n; i++) for (const [t, h] of MOD) U.push([x0 + (i + t) * m, y + h]); U.push([x1, y + 0.15]); L.push(...U.reverse()); const sh = sekilN(L); F.sek("msKufeki", sh, z - kal, kal, kar(c, 0.9));
    for (const e of [0, 1]) { const q = new THREE.ShapeGeometry(sh), Q = q.attributes.uv, p = q.attributes.position; for (let i = 0; i < p.count; i++) Q.setXY(i, (p.getX(i) - x0) / m, (p.getY(i) - y) / 0.31); S.b("msTepe").geo(q, F.mat(0, 0, e ? z - kal - 0.006 : z + 0.006), c, 1); }
    F.kutu("msKufeki", (x0 + x1) / 2, y - 0.07, z - kal / 2, x1 - x0, 0.07, kal + 0.09, kar(c, 0.8));
  }
  // Mermer şebekeli pencere
  function sebeke(F, x, w, y, h, ad) {
    cerceve(F, x - w / 2 - 0.13, x + w / 2 + 0.13, y - 0.13, y + h + 0.13, [[0, 0.045, 0.05], [0.045, 0.085, 0.022]]); F.kutu("msDuz", x, y - 0.17, 0.03, w + 0.34, 0.045, 0.1, AC); F.kutu("msKufeki", x, y + h + 0.13, 0.03, w + 0.38, 0.05, 0.14, kar(ESKI, 0.55)); F.kutu("msKufeki", x, y - 0.185, 0.02, w + 0.34, 0.02, 0.06, kar(ESKI, 0.45)); F.kutu("msKufeki", x, y + h + 0.18, 0.045, w + 0.44, 0.05, 0.17, kar(ESKI, 0.66));
    const K = cep ? 3 : 5; for (let i = 0; i < K; i++) F.dik(ad, x - w / 2, x + w / 2, y, y + h, -0.09 - i * 0.018, [0, 0, 1, 1], i ? kar(AC, i === K - 1 ? 0.85 : 0.62) : AC); cerceve(F, x - w / 2, x + w / 2, y, y + h, [[0, 0.035, -0.17]]);
  }
  // Kir ve yağmur izi: pencere boşluklarını atlayarak duvar yüzüne serilir
  const kirle = (F, x0, x1, y0, y1, z, pen = [], kay = 0, ad = "msKir", en = 5) => { const U = (x) => (x - x0) / en + kay, V = (y) => (y - y0) / (y1 - y0), k = (a, b, c, d) => b - a > 0.01 && d - c > 0.01 && F.dik(ad, a, b, c, d, z, [U(a), V(c), U(b), V(d)]); let x = x0; for (const q of [...pen].sort((a, b) => a.x - b.x)) { const a = q.x - q.w / 2, b = q.x + q.w / 2; k(x, a, y0, y1); k(a, b, y0, q.y); k(a, b, q.y + q.h, y1); x = b; } k(x, x1, y0, y1); };
  // Duvar parçası: altta küfeki sıralar, üstte mermer
  function duvarP(p, q, { y0 = 1.26, y1 = 3.35, pen = [], ad = "msHalka", tac = 1, ileri = 0, kal = 0.42, bant = 1 } = {}) {
    const F = Fy(p, q), l = F.l, dip = Math.min(...[-l / 2, 0, l / 2].map((x) => S.h(...F.at(x, 0.4)))) - Z - 0.6;
    cepheYap(S, "msTas", F.at(-l / 2, ileri), F.at(l / 2, ileri), Z + dip, y0 - dip, [], { r: ACIK, kalin: kal + 0.04 + ileri, cam: false });
    cepheYap(S, "msMermer", F.at(-l / 2, ileri), F.at(l / 2, ileri), Z + y0, y1 - y0, pen.map((k) => ({ x: l / 2 + k.x, w: k.w, y: k.y - y0, h: k.h, t: "duz", c: null, iz: "yok" })), { r: DUV, kalin: kal + ileri, cam: false }); kirle(F, -l / 2, l / 2, dip + 0.55, y1, ileri + 0.008, pen, p[0] * 0.37 + p[1] * 0.21);
    if (bant) F.kutu("msKufeki", 0, y1, ileri - (kal + ileri) / 2, l, 0.21, kal + ileri + 0.02, kar(ESKI, 0.9)); if (bant) F.dik("msKir2", -l / 2, l / 2, y1, y1 + 0.21, ileri + 0.02, [p[0] * 0.2, 0.62, p[0] * 0.2 + l / 5, 1]); if (tac) tepelik(F, -l / 2, l / 2, y1 + (bant ? 0.24 : 0.02), ileri + 0.02, kal + ileri + 0.04); for (const k of pen) if (!k.demir) sebeke(F, k.x, k.w, k.y, k.h, ad); return F;
  }
  function duvarlar() {
    // Hâcet pencereli sokak: sebilin yanındaki dolu yüz, bir pencere, kitâbeli yüksek bölüm, dokuz pencere
    { const F = duvarP([0, 0], [2.9, 0], { pen: [{ x: 0.57, w: 0.74, y: 1.74, h: 1.5 }] }); F.kutu("msDuz", -0.77, 2.76, 0.02, 0.64, 0.45, 0.05, renk("#efeae0")); F.dik("msLevha", -1.08, -0.46, 2.775, 3.195, 0.047, [0, 0, 0.5, 1]); }
    { const F = duvarP([5.65, 0], [E0[0], 0], { pen: Array.from({ length: 9 }, (_, i) => ({ x: -4.85 + 0.1 + (i + 0.5) * 1.055, w: 0.66, y: 1.74, h: 1.5 })) }); for (let i = 0; i <= 9; i++) F.kutu("msDuz", -4.75 + i * 1.055, 1.26, 0.01, 0.13, 2.09, 0.05, AC); }
    hacet();
    // Sebile bağlanan kısa kırık yüzler
    duvarP(S7, [0, 0], { kal: 0.3 }); duvarP(N0, S1, { kal: 0.3 });
    // Arka sokak: beş pencereli yüksek duvar, sonra sade alçak duvar
    const t = Math.hypot(N1[0] - N0[0], N1[1] - N0[1]), nk = (s) => [N0[0] + ((N1[0] - N0[0]) * s) / t, N0[1] + ((N1[1] - N0[1]) * s) / t], F = duvarP(nk(9.3), N0, { ad: "msYildiz", pen: Array.from({ length: 5 }, (_, i) => ({ x: 4.65 - 3.45 - i * 1.08, w: 0.66, y: 1.74, h: 1.5 })) }); for (let i = 0; i <= 5; i++) F.kutu("msDuz", 1.74 - i * 1.08, 1.26, 0.01, 0.13, 2.09, 0.05, AC);
    { const q = duvarP(N1, nk(9.3), { y0: 1.7, y1: 2.35, bant: 0, tac: 0 }); q.kutu("msKufeki", 0, 2.35, -0.21, q.l, 0.16, 0.6, ESKI); q.kutu("msKufeki", 0, 2.51, -0.21, q.l, 0.08, 0.4, ESKI); }
    { const q = Fy(E0, N1); q.kutu("msSiva", 0, -1.2, -1.6, q.l, 9.6, 3.2, renk("#a8a298")); q.kutu("msKufeki", 0, 8.4, -1.6, q.l + 0.3, 0.12, 3.5, renk("#7b756c")); { const G = Fy([15.45, -0.0], [18.6, -0.0]); G.kutu("msSiva", 0, 3.6, -0.6, G.l, 4.8, 1.2, renk("#d9cfc2")); for (const X of [-0.8, 0.75]) { G.dik("msCam", X - 0.42, X + 0.42, 5.6, 6.9, 0.012); G.kutu("msDuz", X, 5.5, 0.03, 0.98, 0.07, 0.1, AC); } } } (S.duvarHat ||= []).push([P(...E0), P(0, 0)], [P(...N0), P(...N1)]);
  }
  function hacet() {
    const w = 1.2, y = 1.62, h = 2.12, F0 = Fy([2.9, 0], [5.65, 0]), F = duvarP([2.9, 0], [5.65, 0], { y0: 1.26, y1: 4.62, ileri: 0.05, bant: 0, pen: [{ x: 0, w, y, h, demir: 1 }] }), Q = { ...F0, l: F0.l }, z = 0.05;
    // Pencerenin silmeli mermer çerçevesi
    for (const [p, e, d] of [[-0.17, 0.05, 0.045], [-0.12, 0.05, 0.065], [-0.07, 0.07, 0.03]]) { const a = -w / 2 + p, b = w / 2 - p, h0 = y + p, h1 = y + h - p; for (const X of [a + e / 2, b - e / 2]) Q.kutu("msDuz", X, h0, z + d / 2, e, h1 - h0, d, AC); for (const Y of [h0, h1 - e]) Q.kutu("msDuz", 0, Y, z + d / 2, b - a - 2 * e, e, d, AC); } Q.kutu("msDuz", 0, y - 0.24, z + 0.05, w + 0.44, 0.07, 0.14, AC);
    if (!cep) for (const p of [-0.115, -0.066, -0.004]) { const a = -w / 2 + p, b = w / 2 - p, h0 = y + p, h1 = y + h - p, D = renk("#7d7464"), k = 0.009; for (const X of [a, b - k]) Q.dik("msDuz", X, X + k, h0, h1, z + 0.068, [0, 0, 0.01, 0.3], D); for (const Y of [h0, h1 - k]) Q.dik("msDuz", a, b, Y, Y + k, z + 0.068, [0, 0, 0.3, 0.01], D); }
    // Lokmalı demir parmaklık
    const yf = renk("#262d2a"), n = 8, m = 14, X = (i) => -w / 2 + (i * w) / n, Yy = (j) => y + (j * h) / m; for (let i = 0; i <= n; i++) cubuk(S, "msYesil", Q.V(X(i), y, -0.1), Q.V(X(i), y + h, -0.1), i % n ? 0.0145 : 0.02, yf, 6); for (let j = 0; j <= m; j++) cubuk(S, "msYesil", Q.V(-w / 2, Yy(j), -0.1), Q.V(w / 2, Yy(j), -0.1), j % m ? 0.0145 : 0.02, yf, 6); for (let i = 1; i < n; i++) for (let j = 1; j < m; j++) S.b("msYesil").geo(new THREE.OctahedronGeometry(0.036, 0), Q.mat(X(i), Yy(j), -0.1).multiply(new THREE.Matrix4().makeRotationZ(0.785)), yf, 1);
    // Üç satır, beş sütun kitâbe
    F0.kutu("msDuz", 0, 3.955, z, 2.7, 0.65, 0.03, AC); F0.dik("msKitabe", -1.345, 1.345, 3.965, 4.6, z + 0.018); for (const e of [-1, 1]) F0.dik("msKara", e * (w / 2 + 0.24) - 0.018, e * (w / 2 + 0.24) + 0.018, 3.86, 3.896, z + 0.003);
    for (const [p, q] of [[[2.9, 0.46], [2.9, -0.05]], [[5.65, -0.05], [5.65, 0.46]]]) { const K = Fy(p, q); tepelik(K, -K.l / 2, K.l / 2, 4.64, 0.02, 0.04); }
  }

  /* ================= Sebil ================= */
  function sebil() {
    const A = (ap, h) => [ap / C8, Z + h], T = (ad, L, c = AC) => cokTorna(S, ad, C, L.map(([a, h]) => A(a, h)), 8, TH0 + Math.PI / 8, c), dip = Math.min(...sek8(2.4).map((q) => S.h(...q))) - Z - 0.5;
    // Üç basamak ve kurnaların oturduğu taban
    const BS = renk("#e3ded2"); T("msMermer", [[2.36, dip], [2.36, 0.15], [2.345, 0.17], [2.02, 0.17], [2.02, 0.33], [2.005, 0.35], [1.7, 0.35], [1.7, 0.585], [1.685, 0.605], [1.46, 0.605], [1.46, 0.865], [1.445, 0.88], [0.9, 0.88]], BS); T("msDuz", [[1.0, 0.88], [1.0, 1.98]]); T("msKara", [[0.95, 1.95], [0.95, 4.2]], B);
    const kose = (j, ap) => { const t = ((j + 0.5) * Math.PI) / 4; return [KN[0] + (ap / C8) * Math.cos(t), KN[1] + (ap / C8) * Math.sin(t)]; };
    for (let i = 0; i < 8; i++) {
      const F = Fy(kose(i - 1, AP), kose(i, AP)), l = F.l / 2, ic = i === 0 || i === 1, ky = i * 0.23, d4 = (ad, a, b, c, d, w, k) => S.b(ad).dort(F.V(...a), F.V(...b), F.V(...c), F.V(...d), w, k);
      for (const [ap, a, b] of [[2.36, -0.05, 0.17], [2.02, 0.17, 0.35], [1.7, 0.35, 0.605], [1.46, 0.605, 0.88]]) { const K = Fy(kose(i - 1, ap), kose(i, ap)); K.dik("msKir2", -K.l / 2, K.l / 2, a, b, 0.006, [ky + ap, 0, ky + ap + K.l / 4, 0.55]); }
      // Alt bölüm: içe pahlı dikdörtgen niş, dibinde ayak takozları ve kurna oyuğu
      const n0 = 0.46, n1 = 0.27, t0 = 1.9, t1 = 1.73, D0 = -0.14; F.sek("msDuz", sekilN([[-l, 0.88], [-n0, 0.88], [-n0, t0], [n0, t0], [n0, 0.88], [l, 0.88], [l, 1.97], [-l, 1.97]]), -0.12, 0.12, AC); F.dik("msDuz", -n1 - 0.03, n1 + 0.03, 0.88, t1 + 0.03, D0 - 0.05, [0, 0, 0.15, 0.23], GRI); F.dik("msKir2", -n1, n1, 0.88, t1, D0 - 0.045, [ky, 0, ky + 0.3, 1]);
      d4("msDuz", [-n0, t0, 0], [-n1, t1, D0], [n1, t1, D0], [n0, t0, 0], [0, 0, 0.03, 0.06, 0.2, 0.06, 0.23, 0], kar(AC, 0.94)); for (const e of [-1, 1]) { d4("msDuz", [e * n0, 0.88, 0], [e * n1, 0.88, D0], [e * n1, t1, D0], [e * n0, t0, 0], [0, 0, 0.06, 0, 0.06, 0.22, 0, 0.25], kar(AC, 0.97)); d4("msDuz", [e * n1, 0.88, D0], [e * n1, 0.88, D0 - 0.06], [e * n1, t1, D0 - 0.06], [e * n1, t1, D0], [0, 0, 0.02, 0, 0.02, 0.2, 0, 0.2], GRI); F.kutu("msDuz", e * (l - 0.05), 0.88, 0.004, 0.1, 0.1, 0.03, AC); F.kutu("msDuz", e * (n1 + 0.085), 0.88, -0.05, 0.17, 0.08, 0.12, AC); F.dik("msKir2", e * l - (e > 0 ? 0.085 : 0), e * l + (e > 0 ? 0 : 0.085), 0.88, 1.97, 0.007, [ky + e * 0.2, 0, ky + e * 0.2 + 0.05, 1]); }
      d4("msDuz", [-n1, t1, D0], [n1, t1, D0], [n1, t1, D0 - 0.06], [-n1, t1, D0 - 0.06], [0, 0, 0.2, 0, 0.2, 0.02, 0, 0.02], GRI);
      { const O = Array.from({ length: 17 }, (_, k) => { const a = (k / 16) * PI2; return F.V(0.2 * Math.cos(a), 0.887, -0.05 + 0.085 * Math.sin(a)); }), c = F.V(0, 0.887, -0.05); for (let k = 0; k < 16; k++) S.b("msKara").dort(c, O[k], O[k + 1], c, [0, 0, 1, 0, 1, 1, 0, 1], renk("#8a8272")); }
      if (!ic) { S.b("msDuz").geo(new THREE.CylinderGeometry(0.04, 0.045, 0.02, 12), F.mat(0, 1.3, D0 - 0.035).multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2)), GRI, 1); cubuk(S, "msPirinc", F.V(0, 1.3, D0 - 0.03), F.V(0, 1.3, D0 + 0.03), 0.01, renk("#8a7648"), 6); cubuk(S, "msPirinc", F.V(0, 1.3, D0 + 0.03), F.V(0, 1.265, D0 + 0.04), 0.009, renk("#8a7648"), 6); }
      // Pencere katı
      const y0 = 2.09, y1 = 3.56, pw = 0.315, pa = 2.13, pb = 3.35; F.sek("msDuz", sekilN([[-l, y0], [l, y0], [l, y1], [-l, y1]], [dortN(-pw, pw, pa, pb).reverse()]), -0.2, 0.2, AC); cerceve(F, -pw - 0.13, pw + 0.13, pa - 0.03, pb + 0.14, [[0, 0.03, 0.035], [0.03, 0.03, 0.018]]); for (const e of [-1, 1]) F.kutu("msDuz", e * (l - 0.035), y0, 0.012, 0.055, y1 - y0, 0.035, AC); kirle(F, -l, l, y0, y1, 0.042, [{ x: 0, w: 2 * pw + 0.02, y: pa, h: pb - pa + 0.01 }], ky, "msKir2", 3);
      if (i === 0) F.kutu("msYesil", 0, 0.9, 0.05, 0.72, 1.95, 0.07, renk("#2f6a55")); else { F.dik("msKafes", -pw, pw, pa, pb, -0.13); F.dik("msKafes", -pw, pw, pa, pb, -0.14); for (const X of [-pw + 0.035, 0, pw - 0.035]) F.kutu("msAhsap", X, pa, -0.19, 0.06, pb - pa, 0.04, renk("#9a8a7c")); for (const Y of [pa, pa + 0.55, pb - 0.06]) F.kutu("msAhsap", 0, Y, -0.19, 2 * pw, 0.06, 0.04, renk("#9a8a7c")); F.dik("msCam", -pw, pw, pa, pb, -0.215); }
      // Üst pano, saçak altında dışa kavislenen dilim sırası
      F.sek("msDuz", sekilN(dortN(-l, l, y1, 4.4)), -0.12, 0.12, AC); cerceve(F, -l + 0.07, l - 0.07, 3.65, 4.06, [[0, 0.025, 0.03], [0.025, 0.02, 0.015], [0.07, 0.014, 0.014]]); F.dik("msKir2", -l, l, 3.6, 4.1, 0.032, [ky, 0.2, ky + 0.35, 0.8]);
      { const n = 11, m = cep ? 3 : 5, k = cep ? 3 : 5; for (let q = 0; q < n; q++) ag(S.b("msDuz"), (a, b) => { const t = b / k, x = (q + a / m) / n, d = 0.018 + 0.13 * t ** 2.4 + 0.028 * Math.sin((a / m) * Math.PI) ** 0.6; return F.V((-1 + 2 * x) * (l + d * 0.414), 4.11 + 0.24 * t, d); }, m, k, (a) => kar(GRI, a === 0 || a === m ? 0.55 : 0.98), (a, b) => [(q + a / m) / 40, b / 60]); }
    }
    const P8 = sek8(AP); for (const [y, h, d] of [[1.94, 0.05, 0.03], [1.99, 0.035, 0.055], [2.025, 0.045, 0.09], [2.07, 0.025, 0.05], [3.56, 0.04, 0.03], [4.08, 0.03, 0.025]]) S.silme("msDuz", P8, Z + y, h, d, AC);
    // Geniş mermer saçak, etek ve dilimli kubbe
    T("msDuz", [[1.36, 4.37], [1.98, 4.24], [2.02, 4.245], [2.02, 4.315], [1.985, 4.33], [1.24, 4.62]], renk("#cfcabd")); for (let i = 0; i < 8; i++) { const K = Fy(kose(i - 1, 2.02), kose(i, 2.02)); K.dik("msKir2", -K.l / 2, K.l / 2, 4.245, 4.315, 0.004, [i * 0.3, 0, i * 0.3 + 0.4, 0.3]); } S.torna("msDuz", C, [[1.2, Z + 4.6], [1.18, Z + 4.66], [1.13, Z + 4.68]], 48, AC); const K = [1.13, 1.05, 4.68], L = []; for (let i = 0; i <= 16; i++) { const e = (i / 16) * (Math.PI / 2); L.push([Math.max(0.01, K[0] * Math.cos(e)), Z + K[2] + K[1] * Math.sin(e)]); } S.torna("msDuz", C, L, 56, renk("#e4dfd4"), 2, 0.25);
    for (let i = 0; i < 8; i++) { const t = TH0 + (i * Math.PI) / 4, p = (e) => [C[0] + (K[0] + 0.001) * Math.cos(e) * Math.cos(t), C[1] + (K[0] + 0.001) * Math.cos(e) * Math.sin(t), Z + K[2] + (K[1] + 0.001) * Math.sin(e)]; for (let j = 0; j < 12; j++) cubuk(S, "msDuz", p((j / 12) * 1.5), p(((j + 1) / 12) * 1.5), 0.006, renk("#8f8d86"), 4); }
    S.torna("msDuz", C, [[0.2, Z + 5.69], [0.17, Z + 5.74], [0.07, Z + 5.78], [0.05, Z + 5.84], [0.055, Z + 5.89], [0.095, Z + 5.94], [0.09, Z + 5.99], [0.05, Z + 6.03], [0.005, Z + 6.04]], 16, AC);
  }

  /* ================= Açık türbe ================= */
  function turbe() {
    const hw = 1.02, L = 3.61, K0 = GH + 0.34, g = Z + K0, T = (u, w, h) => [...P(AX + u, BB + w), g + h], Tp = (u, w) => P(AX + u, BB + w), YK = 2.0, WI = 0.57, HI = 0.54, WO = 0.185, HT = 2.935, dh = 0.97, dn = 0.08, n = cep ? 16 : 24, ad = "msKufeki";
    const t = [D[0], D[1]], kut = (a, u, w, h, eu, ew, H, c = KUF) => S.kutu(a, Tp(u, w), t, g + h, eu, ew, H, c);
    // Kaide ve üstündeki döşeme
    S.duvar("msTas", ccw([Tp(-1.05, -0.05), Tp(1.05, -0.05), Tp(1.05, 3.7), Tp(-1.05, 3.7)]), Z + GH - 0.4, g - 0.05, { genis: 4, aralik: 1, kat: 1, katYuk: 4, duzAd: "msTas", r: ACIK }); kut("msDuz", 0, L / 2, -0.06, 2.1, 3.75, 0.06, renk("#dbd9d2"));
    const yolK = (x) => [[x - WI, 0.0], [x - WI, YK * 0.5], ...kemerN(WI, HI, YK, n, x), [x + WI, YK * 0.5], [x + WI, 0.0]];
    const dis = (yol, e) => yol.map((p, i) => { const a = yol[Math.max(0, i - 1)], b = yol[Math.min(yol.length - 1, i + 1)], f = (s, q) => { const l = Math.hypot(q[0] - s[0], q[1] - s[1]) || 1; return [-(q[1] - s[1]) / l, (q[0] - s[0]) / l]; }, n1 = f(i ? a : p, i ? p : b), n2 = f(i < yol.length - 1 ? p : a, i < yol.length - 1 ? b : p), k = Math.max(0.35, 1 + n1[0] * n2[0] + n1[1] * n2[1]); return [p[0] + ((n1[0] + n2[0]) / k) * e, p[1] + ((n1[1] + n2[1]) / k) * e]; });
    // Dört kademeli yivli silme: ayaktan başlar, kemeri dolaşır
    const KES = (() => { const q = [], m = 4; for (let k = 0; k < m; k++) { const a = [WO * (1 - k / m), -0.22 * (k / m)], b = [WO * (1 - (k + 1) / m), -0.22 * ((k + 1) / m)], nx = [0.765, 0.644]; const N = cep ? 4 : 6; for (let i = 0; i <= N; i++) { const s = i / N, y = Math.sin(s * Math.PI) ** 0.7 * 0.02 - (i === 0 || i === N ? 0.012 : 0); q.push([a[0] + (b[0] - a[0]) * s + nx[0] * y * 0.5, a[1] + (b[1] - a[1]) * s + nx[1] * y, 0.62 + 0.42 * Math.sin(s * Math.PI)]); } } q.push([0, -0.225, 0.8]); return q; })();
    const YT = S.b(ad), INCE = { dort: (a, b, c, e, w, q) => YT.dort(a, b, c, e, w.map((t, i) => (i % 2 ? t * 0.1 : t)), q) }; // ince silmede kaplama uzamasın
    const lek = (h) => kar(KUF, 0.9 + 0.1 * Math.min(1, h / 1.2));
    function yan(p, q, X, uc = [1, 1], tek = 0) {
      const F = yuz(S, Tp(...p), Tp(...q), g), l = F.l / 2, E = [uc[0] ? dn : 0, uc[1] ? dn : 0], sh = (ic) => { const e = ic ? [0, 0] : E, U = [[-l + e[0], 0]]; for (const x of X) U.push(...dis(yolK(x), WO).map(([a, b]) => [a, Math.max(0, b)])); U.push([l - e[1], 0], [l - e[1], YK], [l, YK], [l, HT], [-l, HT], [-l, YK], [-l + e[0], YK]); return sekilN(U.filter((a, i) => !i || Math.hypot(a[0] - U[i - 1][0], a[1] - U[i - 1][1]) > 1e-4)); };
      F.sek(ad, sh(0), -0.04, 0.04, KUF); F.sek(ad, sh(1), -0.44, 0.04, KUF); for (const x of X) { profil(INCE, (a, h, d) => F.V(a, h, d), yolK(x), KES, (i) => lek(yolK(x)[i][1])); profil(INCE, (a, h, d) => F.V(a, h, -0.44 - d), yolK(x), KES, (i) => kar(lek(yolK(x)[i][1]), 0.92)); cubuk(S, "msYesil", F.V(x - WI - 0.1, YK + 0.02, -0.22), F.V(x + WI + 0.1, YK + 0.02, -0.22), 0.02, renk("#24453f"), 4); }
      return F;
    }
    yan([-hw, 0], [hw, 0], [0]); yan([hw, L], [-hw, L], [0]); yan([hw, 0], [hw, L], [-0.79, 0.79]); yan([-hw, L], [-hw, 0], [-0.79, 0.79]); yan([-hw + 0.44, L / 2 - 0.22], [hw - 0.44, L / 2 - 0.22], [0], [0, 0]);
    // Ayakların gövdesi, tabanı ve dış köşelerdeki kum saati başlıklı sütunceler
    for (const e of [-1, 1]) for (const w of [0.22, L / 2, L - 0.22]) { const k = w === L / 2 ? 0 : w < 1 ? 1 : -1, m = e * (hw - 0.22); kut(ad, m, w, 0, 0.5, 0.5, 0.045, KUFK); kut(ad, m, w, 0.045, 0.47, 0.47, 0.03, KUF); if (!k) continue; const uX = e * (hw - dn - 0.05), wY = w < 1 ? dn + 0.05 : L - dn - 0.05; kut(ad, uX, wY, 0, 0.1, 0.1, YK + 0.01, KUF); kut(ad, e * (hw - 0.05), w < 1 ? 0.05 : L - 0.05, YK - 0.002, 0.1, 0.1, 0.004, KUFK);
      const c = Tp(e * (hw - 0.045), w < 1 ? 0.045 : L - 0.045), q = [[0.045, 0.07], [0.045, 0.1], [0.022, 0.14], [0.022, 0.17], [0.045, 0.21], [0.045, 0.25], [0.034, 0.27], [0.034, 0.93], [0.046, 0.95], [0.046, 0.98], [0.022, 1.02], [0.022, 1.05], [0.046, 1.1], [0.046, 1.16]]; S.torna(ad, c, q.map(([a, h]) => [a, g + (h > 0.9 ? h + YK - 1.16 : h)]), cep ? 8 : 12, ACIK); }
    // Saçak silmesi, kırma taş çatı, başucu kubbesi
    const Pk = ccw([Tp(-hw, 0), Tp(hw, 0), Tp(hw, L), Tp(-hw, L)]); for (const [y, h, d] of [[1.94, 0.03, 0.03], [1.97, 0.03, 0.08], [2.0, 0.035, 0.12], [2.035, 0.035, 0.16]]) S.silme(ad, Pk, g + dh + y, h, d, kar(ESKI, 0.95)); { const e = 0.17, k = [[-hw - e, -e], [hw + e, -e], [hw + e, L + e], [-hw - e, L + e]], i = [[-0.37, 0.75], [0.37, 0.75], [0.37, L - 0.95], [-0.37, L - 0.95]], c = renk("#8f8b80"); for (let j = 0; j < 4; j++) { const a = k[j], b = k[(j + 1) % 4], p = i[j], q = i[(j + 1) % 4], l = Math.hypot(b[0] - a[0], b[1] - a[1]) / 4; S.b(ad).dort(T(...a, 2.07 + dh), T(...b, 2.07 + dh), T(...q, 2.34 + dh), T(...p, 2.34 + dh), [0, 0, l, 0, l * 0.7, 0.24, l * 0.3, 0.24], c); } S.b(ad).dort(...i.map((q) => T(...q, 2.34 + dh)), [0, 0, 0.2, 0, 0.2, 0.5, 0, 0.5], c); }
    const wd = 1.01, cd = Tp(0, wd); { const q = [[0.99, g + dh + 2.09], [0.99, g + dh + 2.16], [0.95, g + dh + 2.18]]; for (let i = 0; i <= 12; i++) { const e = (i / 12) * 1.46; q.push([0.95 * Math.cos(e), g + dh + 2.18 + 0.78 * Math.sin(e)]); } S.torna(ad, cd, q, 40, renk("#cfc9bb")); S.torna(ad, cd, [[0.12, g + dh + 2.95], [0.12, g + dh + 2.98], [0.01, g + dh + 3.04]], 12, renk("#8f8b80")); }
    // İçeride: oymalı köşelikler, istiridye kubbe; ayak tarafında geçmeli düz tavan
    { const h0 = 1.62 + dh, h1 = 1.92 + dh, R = 0.53, u1 = hw - 0.43, w0 = 0.43, w1 = L / 2 - 0.21, wm = (w0 + w1) / 2, wh = (w1 - w0) / 2, N = 64; ag(S.b("msKose"), (i, j) => { const a = (i / N) * PI2, c = Math.cos(a), s = Math.sin(a), k = 1 / Math.max(Math.abs(c), Math.abs(s)), f = (j / 5) ** 1.3; return T((u1 * k * (1 - f) + R * f) * c, wm + (wh * k * (1 - f) + R * f) * s, h0 + ((h1 - h0) * j) / 5); }, N, 5, kar(B, 1.5), (i, j) => [(i / N) * 8, j / 5]); const cp = Tp(0, wm); S.torna(ad, cp, [[R + 0.02, g + h1 - 0.01], [R - 0.02, g + h1], [R - 0.02, g + h1 + 0.03], [R + 0.01, g + h1 + 0.04]], 40, ACIK);
      S.torna(ad, cp, [[R + 0.03, g + h1 + 0.035], [R * 0.865, g + h1 + 0.045], [R * 0.865, g + h1 + 0.06]], 40, KUFK); const M2 = cep ? 84 : 168, m = 12; ag(S.b(ad), (i, j) => { const a = (i / M2) * PI2, e = (j / m) * (Math.PI / 2), y = 1 - 0.17 * (1 - Math.abs(Math.sin(a * 7)) ** 0.7) * Math.cos(e) ** 0.35, q = R * Math.cos(e) * y; return T(q * Math.cos(a), wm + q * Math.sin(a), h1 + 0.03 + 0.42 * Math.sin(e) * (0.9 + 0.1 * y)); }, M2, m, (i, j) => kar(ACIK, 0.6 + 0.85 * Math.abs(Math.sin((i / M2) * PI2 * 7)) ** 0.8), (i, j) => [i / 30, j / 30]); S.torna(ad, cp, [[0.07, g + h1 + 0.43], [0.05, g + h1 + 0.4], [0.004, g + h1 + 0.395]], 14, KUFK);
      S.b("msTavan").dort(T(-u1, L / 2 + 0.2, 1.78 + dh), T(u1, L / 2 + 0.2, 1.78 + dh), T(u1, L - 0.43, 1.78 + dh), T(-u1, L - 0.43, 1.78 + dh), [0, 0, 1, 0, 1, 1, 0, 1], kar(B, 1.5)); }
    sanduka(T, Tp, kut, g);
  }
  function sanduka(T, Tp, kut, g) {
    const w0 = 0.5, w1 = 3.18, ad = "msDuz", kes = (a, b, h) => { const e = 0.09 * a; return [[-0.47 + e, w0, h], [0.47 - e, w0, h], [0.39 - e * 0.8, w1, h], [-0.39 + e * 0.8, w1, h]].map((q) => q); };
    // Yamuk planlı gövde: taban pahı, silmeler, beşik örtü; ayak ucuna doğru daralır ve alçalır
    const dortg = (x, ek, h) => [[-0.385 - ek, w0 + 0.05 - ek, h], [0.385 + ek, w0 + 0.05 - ek, h], [0.31 + ek, w1 - 0.05 + ek, h], [-0.31 - ek, w1 - 0.05 + ek, h]].map((q) => T(...q)), K = [[0.085, 0], [0.085, 0.03], [0.02, 0.09], [0.02, 0.13], [0.0, 0.15], [0.0, 0.33], [0.02, 0.35], [0.02, 0.38], [0.04, 0.4], [0.04, 0.47]]; for (let i = 1; i < K.length; i++) { const a = dortg(0, ...K[i - 1]), b = dortg(0, ...K[i]); for (let j = 0; j < 4; j++) { const l = j % 2 ? 0.66 : 0.2; S.b(ad).dort(a[j], a[(j + 1) % 4], b[(j + 1) % 4], b[j], [0, K[i - 1][1] / 4, l, K[i - 1][1] / 4, l, K[i][1] / 4, 0, K[i][1] / 4], SND); } }
    { const s = dortg(0, 0.04, 0.47), a = T(0, w0 + 0.05, 0.86), b = T(0, w1 - 0.05, 0.67); S.b(ad).dort(s[1], s[2], b, a, [0, 0, 0.66, 0, 0.66, 0.15, 0, 0.15], kar(SND, 1.04)); S.b(ad).dort(s[3], s[0], a, b, [0, 0, 0.66, 0, 0.66, 0.15, 0, 0.15], kar(SND, 0.98)); S.b(ad).dort(s[2], s[3], b, b, [0, 0, 0.2, 0, 0.1, 0.1, 0.1, 0.1], SND); }
    // Baş taşı: içbükey omuzlarla yükselen rûmî oymalı yüz, köşeleri kesik boyun, burmalı kavuk
    { const F = yuz(S, Tp(-0.42, w0), Tp(0.42, w0), g), sag = [[0.42, 0.47], [0.42, 0.52], [0.3, 0.62], [0.2, 0.71], [0.14, 0.78], [0.115, 0.86], [0.1, 0.93]], y = sekilN([...sag, ...sag.map(([a, b]) => [-a, b]).reverse()]); F.sek(ad, y, -0.13, 0.14, SND); F.pano("msRumi", y, 0.013, kar(SND, 1.06)); const c = Tp(0, w0 + 0.055); cokTorna(S, ad, c, [[0.06, g + 0.8], [0.115, g + 0.9], [0.112, g + 1.0], [0.1, g + 1.12], [0.082, g + 1.2], [0.088, g + 1.25]], 8, TH0 + Math.PI / 8, SND);
      const N = cep ? 48 : 84, m = cep ? 14 : 22, R = 0.215, cy = g + 1.42; ag(S.b(ad), (i, j) => { const e = -1.25 + (j / m) * 2.72, a = (i / N) * PI2 + e * 0.75, q = R * Math.cos(e) * (0.9 + 0.13 * Math.abs(Math.cos(a * 4 - e * 3)) ** 0.7) + 0.012, t = TH0 + (i / N) * PI2; return [c[0] + q * Math.cos(t), c[1] + q * Math.sin(t), cy + 0.195 * Math.sin(e)]; }, N, m, (i, j) => { const e = -1.25 + (j / m) * 2.72, a = (i / N) * PI2 + e * 0.75; return kar(PEMBE, 0.62 + 0.42 * Math.abs(Math.cos(a * 4 - e * 3)) ** 0.6); }, (i, j) => [i / 40, j / 40]); S.torna(ad, c, [[0.085, g + 1.21], [0.135, g + 1.235], [0.155, g + 1.27], [0.13, g + 1.3]], 24, kar(PEMBE, 0.95)); S.torna(ad, c, [[0.07, g + 1.59], [0.062, g + 1.625], [0.03, g + 1.65], [0.004, g + 1.655]], 14, kar(PEMBE, 1.05));
    }
    { const c = Tp(0, w1 - 0.19); cokTorna(S, ad, c, [[0.115, g + 0.5], [0.115, g + 1.33], [0.09, g + 1.38], [0.045, g + 1.41], [0.002, g + 1.415]], 8, TH0 + Math.PI / 8, SND); }
    // Pencerenin arkasındaki pirinç tanıtma levhası
    { const F = yuz(S, P(AX - 0.24, 0.8), P(AX + 0.24, 0.8), G); F.kutu("msDuz", 0, 0, 0, 0.48, 1.0, 0.07, AC); F.dik("msLevha", -0.195, 0.195, 0.42, 0.96, 0.04, [0.5, 0, 1, 1]); }
  }

  /* ================= Bahçe ================= */
  function bahce() {
    const Y = [[-0.62, 0.8], [0.05, 0.1], [15.2, 0.1], [13.5, 13.0], [-0.85, 4.1], [-1.25, 2.6]]; S.b("msDoseme").duz(cok(Y), null, G, B);
    const elips = (a, b, ra, rb, dn, n = 40) => Array.from({ length: n }, (_, i) => { const t = (i / n) * PI2, x = ra * Math.cos(t), y = rb * Math.sin(t); return [a + x * Math.cos(dn) - y * Math.sin(dn), b + x * Math.sin(dn) + y * Math.cos(dn)]; });
    const cim = elips(11.6, 4.6, 2.3, 3.3, -0.25), top = elips(9.0, 5.9, 0.9, 1.3, -0.4, 24); S.b("msCimen").duz(cok(cim), null, G + 0.04, B); S.b("msToprak").duz(cok(top), null, G + 0.05, renk("#6b523b")); S.b("msToprak").duz(cok(elips(11.7, 4.4, 0.6, 0.8, 0, 20)), null, G + 0.06, renk("#5d4632"));
    const cit = (L, en, H, sik) => { for (let i = 0; i < L.length; i++) { const a = L[i], b = L[(i + 1) % L.length], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / sik)); for (let k = 0; k < n; k++) { const p = P(a[0] + ((b[0] - a[0]) * (k + r() * 0.3)) / n, a[1] + ((b[1] - a[1]) * (k + r() * 0.3)) / n); yaprak(p, G, en, H); } } };
    // Yaprak öbeği: gelişigüzel duran küçük yaprak kareleri
    const YS = ["#3f5a2a", "#4d6b31", "#35501f", "#5b7a3a"].map(renk); const yaprak = (p, y, en, H, n = cep ? 5 : 10, c0) => { for (let i = 0; i < n; i++) { const a = r() * PI2, q = en * Math.sqrt(r()), z = y + H * (0.12 + 0.88 * r()), e = 0.09 + r() * 0.05, u = [Math.cos(a), Math.sin(a)], x = [p[0] + q * Math.cos(a * 3.1), p[1] + q * Math.sin(a * 3.1)], c = kar(c0 || YS[(r() * 4) | 0], 0.75 + 0.45 * ((z - y) / H)), s = r() - 0.5; S.b("dgYaprak").dort([x[0] - u[0] * e, x[1] - u[1] * e, z - e], [x[0] + u[0] * e, x[1] + u[1] * e, z - e], [x[0] + u[0] * e - u[1] * s * e, x[1] + u[1] * e + u[0] * s * e, z + e], [x[0] - u[0] * e - u[1] * s * e, x[1] - u[1] * e + u[0] * s * e, z + e], [0, 0, 1, 0, 1, 1, 0, 1], c); } };
    cit(elips(11.6, 4.6, 2.45, 3.45, -0.25, 24), 0.16, 0.42, 0.3); for (const [a, b, e, H] of [[14.0, 1.6, 0.5, 0.9], [13.4, 11.4, 0.6, 1.1], [7.2, 7.6, 0.4, 0.8], [0.9, 4.4, 0.25, 0.6]]) for (let k = 0; k < (cep ? 5 : 9); k++) yaprak(P(a + (r() - 0.5) * e, b + (r() - 0.5) * e), G, e * 0.8, H);
    { const p = P(11.7, 4.4); for (let i = 0; i < 9; i++) { const a = r() * PI2, q = 0.25 + r() * 0.2, e = [p[0] + q * Math.cos(a), p[1] + q * Math.sin(a), G + 0.6 + r() * 0.4]; cubuk(S, "dgKabuk", [p[0] + 0.1 * Math.cos(a), p[1] + 0.1 * Math.sin(a), G], e, 0.008, renk("#5a5a33"), 4); S.torna("msBitki", [e[0], e[1]], [[0.02, e[2] - 0.02], [0.055, e[2] + 0.01], [0.05, e[2] + 0.05], [0.01, e[2] + 0.06]], 7, renk(i % 3 ? "#b8323c" : "#e2a4a0")); yaprak([e[0], e[1]], G + 0.2, 0.15, 0.4, 3); } }
    // Yandaki kabirler: mermer çerçeve, içi toprak, baş ve ayak ucunda yivli taşlar
    const kabir = (a, b, en, boy, H, tas) => { const M = renk("#cfcdc6"), K = (x, y, ex, ey, h0, h) => S.kutu("msDuz", P(x, y), D, G + h0, ex, ey, h, M); K(a, b, en + 0.3, boy + 0.3, 0, 0.09); for (const e of [-1, 1]) { K(a + e * (en / 2 - 0.07), b, 0.14, boy, 0.09, 0.26); K(a, b + e * (boy / 2 - 0.07), en - 0.28, 0.14, 0.09, 0.26); } S.kutu("msToprak", P(a, b), D, G + 0.09, en - 0.28, boy - 0.28, 0.17, renk("#5f4a35")); if (tas) for (const e of [-1, 1]) { const c = P(a, b + e * (boy / 2 - 0.16)), h = e < 0 ? H : H * 0.94; cokTorna(S, "msDuz", c, [[0.13, G + 0.12], [0.135, G + h - 0.14], [0.13, G + h - 0.08], [0.1, G + h - 0.03], [0.05, G + h], [0.003, G + h + 0.01]], 12, TH0, AC); } for (let i = 0; i < 9; i++) yaprak(P(a + (r() - 0.5) * (en - 0.5), b + (r() - 0.5) * (boy - 0.7)), G + 0.24, 0.12, 0.3, 4); };
    kabir(1.95, 2.35, 0.95, 2.4, 1.15, 1); kabir(6.75, 2.55, 1.35, 2.7, 1.2, 1); kabir(6.9, 5.5, 0.95, 2.0, 0.9, 0);
    { const c = P(AX + 0.95, 5.0); S.torna("msSiva", c, [[0.13, G], [0.19, G + 0.28], [0.21, G + 0.3], [0.17, G + 0.3], [0.02, G + 0.26]], 14, renk("#a9572f")); yaprak(c, G + 0.28, 0.17, 0.7, 14); }
  }

  /* ================= Sokak ve çevre ================= */
  function sokak() {
    // Kaldırım, bordür, dubalar: arazinin eğimini izler
    const serit = (L, en, sag) => { const Y = S.b("msDoseme"); for (let i = 1; i < L.length; i++) { const a = L[i - 1], b = L[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n = [t[1] * sag, -t[0] * sag], k = Math.max(1, Math.round(l / 1.2)); for (let j = 0; j < k; j++) { const p = (s, w) => { const q = P(a[0] + t[0] * s + n[0] * w, a[1] + t[1] * s + n[1] * w); return q; }, h = (s) => Math.max(S.h(...p(s, 0.1)), S.h(...p(s, en))) + 0.13, s0 = (j / k) * l, s1 = ((j + 1) / k) * l, c = kar(renk("#ddd3c0"), 1.35), q = [p(s0, 0), p(s1, 0), p(s1, en - 0.18), p(s0, en - 0.18), p(s0, en), p(s1, en)], H0 = h(s0), H1 = h(s1), w = [s0 / 4, 0, s1 / 4, 0, s1 / 4, en / 4, s0 / 4, en / 4]; Y.dort([...q[0], H0], [...q[1], H1], [...q[2], H1], [...q[3], H0], w, c); const g = kar(renk("#a9a298"), 1.2); Y.dort([...q[3], H0 + 0.02], [...q[2], H1 + 0.02], [...q[5], H1 + 0.02], [...q[4], H0 + 0.02], w, g); Y.dort([...q[4], H0 + 0.02], [...q[5], H1 + 0.02], [...q[5], H1 - 0.35], [...q[4], H0 - 0.35], w, kar(g, 0.85)); } } };
    serit([[-0.3, 0], [18, 0]], 1.35, 1); serit([[N1[0] + 3, N1[1] + 1.86], [N1[0], N1[1]], N0], 1.2, 1);
    for (let i = 0; i < 7; i++) { const c = P(1.2 + i * 2.5, -1.15), y = S.h(...c) + 0.13; S.torna("msDemir", c, [[0.075, y], [0.075, y + 0.06], [0.055, y + 0.09], [0.05, y + 0.66], [0.062, y + 0.68], [0.062, y + 0.72], [0.05, y + 0.74]], 12, DEM); S.torna("msPirinc", c, [[0.05, y + 0.73], [0.055, y + 0.78], [0.04, y + 0.82], [0.004, y + 0.83]], 12, renk("#8b6a43")); }
    // Süleymaniye'nin çevre duvarı: kesme küfeki sıralar, harpuşta, kemerli bir kapı ve arkasında kubbeli küçük yapı
    const b0 = -6.8, SD = [[3, b0], [75, b0]], par = 6; for (let i = 0; i < 12; i++) { const a0 = SD[0][0] + i * par, p = [a0 + par, b0], q = [a0, b0], y = Math.min(S.h(...P(...p)), S.h(...P(...q))) - Z, H = 4.7, F = Fy(p, q, Z + y), kp = i === 2; cepheYap(S, "msTas", P(...p), P(...q), Z + y - 1, H + 1, kp ? [{ x: 3, w: 1.5, y: 1, h: 2.7, t: "sivri", c: "#b9ae99", cm: "msKufeki", iz: "yok" }] : [], { r: renk("#b3a992"), kalin: 0.6, cam: false }); if (kp) F.dik("msAhsap", -0.76, 0.76, 0, 2.7, -0.35, [0, 0, 1, 1], renk("#6a4326")); F.kutu("msKufeki", 0, H, -0.3, par + 0.02, 0.14, 0.85, renk("#8b8475")); F.kutu("msKufeki", 0, H + 0.14, -0.3, par + 0.02, 0.12, 0.55, renk("#7e7768")); } (S.duvarHat ||= []).push(SD.map((q) => P(...q)));
    serit([[3, b0], [46, b0]], 1.0, -1); { const c = P(29, b0 - 2.6), y = S.h(...c); cokTorna(S, "msTas", c, [[1.9, y - 1], [1.9, y + 6.2], [2.05, y + 6.25], [2.05, y + 6.4], [1.8, y + 6.45]], 8, TH0, renk("#c0b69f")); S.kubbe(c, y + 6.45, 1.75, 1.35, 28); S.alem(c, y + 7.8, 0.5); }
    // Karşı köşenin sıvalı duvarı
    { const L = [[-23, 12], [-13.5, 11.7], [-3.4, 15.5], [8, 21.5]]; for (let i = 1; i < L.length; i++) { const F = Fy(L[i - 1], L[i]), y = Math.min(S.h(...P(...L[i - 1])), S.h(...P(...L[i]))) - Z; F.kutu("msSiva", 0, y - 1, -0.15, F.l, 4.1, 0.3, renk("#d5cdb2")); F.kutu("msKufeki", 0, y + 3.1, -0.15, F.l, 0.12, 0.5, renk("#b0764f")); } (S.duvarHat ||= []).push(L.map((q) => P(...q))); }
    // Bahçeye bitişik dükkân: alçak ön bölüm ve sağır yan duvar
    { const F = Fy([15.4, 0.05], [18.9, 0.05]); cepheYap(S, "msSiva", F.at(-F.l / 2, 0), F.at(F.l / 2, 0), Z - 0.8, 4.6, [{ x: F.l / 2, w: 2.5, y: 0.85, h: 2.5, t: "duz", c: "#8b8b86", cm: "msSiva", iz: "yok", cg: 0.08 }], { r: renk("#d9b9a6"), kalin: 0.3, cam: false }); F.dik("msCam", -1.25, 1.25, 0.05, 2.55, -0.25); for (const x of [-1.2, 0, 1.2]) F.kutu("msDemir", x, 0.05, -0.2, 0.06, 2.5, 0.06, renk("#77736a")); F.kutu("msAhsap", 0, 2.75, 0.5, 3.0, 0.05, 1.0, renk("#b99a3c")); S.kutu("msSiva", P(17.15, 4.2), D, Z - 1, 3.5, 7.7, 4.75, renk("#c8b9aa")); S.kutu("msKufeki", P(17.15, 4.0), D, Z + 3.75, 3.7, 8.1, 0.12, renk("#8f877a")); }
  }
  return cevre30(S, o, "mimar-sinan");
}
