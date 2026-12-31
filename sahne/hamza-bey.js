// HAMZA BEY KÜLLİYESİ (Bursa, Hamzabey): sekizgen Hamza Bey Türbesi, Hamza Bey Camii ve köşesine bitişik hanım türbesi, Kara Mustafa Paşa Türbesi. Yalnız dış.
// Dayanak: OpenStreetMap sınırları, Commons'taki tek serbest fotoğraf (Canercangul, CC BY-SA 4.0) ve KÜRE Ansiklopedi'deki külliye tarifi (kapı yönü, pencere sayısı, kubbe ve saçak düzeni).
// Hamza Bey Türbesi ile bitişik türbenin kuzey yüzü fotoğraftan ölçüldü; caminin yükseklikleri, son cemaat yeri, minare ve Kara Mustafa Paşa Türbesi'nin oranları tahmindir.
import { cevre30 } from "./bulut-d-cevre30.js";
import * as THREE from "three";
import { B, renk, uz, ccw } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { yuz, yum, sekilN, dortN, cokTorna } from "./bursa-ortak.js";
import { D2, PI2, cokg, sivri, basik, boslukN, kemerTasli, kirpiSacak, kursunKubbe, altPencere, akinti, nem, yuzS, ofset, yaprakAt, obek } from "./hamza-bey-orgu.js";
import { hbMalzeme, R, MD } from "./hamza-bey-doku.js";

const N0 = 16.3 * D2, AP = 5.5, H1 = 5.35, KAPI = 0, KIBLE = 6, UV = 1 / MD; // N0: kapı yüzünün yönü
export function hamzaBey(S) {
  const C = [-0.9, -0.35], r = rasgele(1462), cep = S.cep, g = S.ham(...C) - 0.25, u = [Math.cos(N0), Math.sin(N0)], v = [-u[1], u[0]], K = (a, b) => [C[0] + u[0] * a + v[0] * b, C[1] + u[1] * a + v[1] * b]; // a: kapının baktığı doğu, b: kuzey
  // Cami düzlemi: A kuzeybatı köşe, a doğuya, b kıbleye
  const ca = Math.cos(14.2 * D2), sa = Math.sin(14.2 * D2), M = (a, b) => [0.9 + ca * a + sa * b, -7.2 + sa * a - ca * b], KP = [9.75, 23.3], ku = [Math.cos(16.6 * D2), Math.sin(16.6 * D2)], Q = (a, b) => [KP[0] + ku[0] * a - ku[1] * b, KP[1] + ku[1] * a + ku[0] * b], g3 = S.ham(...KP) + 0.05;
  const P0 = cokg(C, AP, 8, N0), giris = ccw([K(AP - 0.1, -2.28), K(AP + 2, -2.28), K(AP + 2, 2.28), K(AP - 0.1, 2.28)]), bit = ccw([M(0, 0), M(6.72, 0), M(6.72, 7.45), M(0, 7.45)]), camP = ccw([M(6.72, 0), M(31.4, 0), M(31.4, 15.6), M(23.6, 15.6), M(23.6, 24.45), M(13.35, 24.45), M(13.35, 15.6), M(6.72, 15.6)]), kmp = ccw([Q(-5, -4.6), Q(3.8, -4.6), Q(3.8, 4.6), Q(-5, 4.6)]), kmG = ccw([Q(3.7, -2.1), Q(5, -2.1), Q(5, 2.1), Q(3.7, 2.1)]), MIN = M(32.75, 3);
  const mes = (p, x, y) => { let en = 1e9, ic = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const a = p[j], b = p[i], ex = b[0] - a[0], ey = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * ex + (y - a[1]) * ey) / (ex * ex + ey * ey))); en = Math.min(en, Math.hypot(a[0] + ex * t - x, a[1] + ey * t - y)); if (b[1] > y !== a[1] > y && x < ((a[0] - b[0]) * (y - b[1])) / (a[1] - b[1]) + b[0]) ic = !ic; } return ic ? 0 : en; };
  const DUZ = [[P0, 3.6, g, 9], [camP, 3.2, g, 11], [bit, 3, g, 9], [kmp, 1.6, g3, 6]];
  const yer = (x, y, h) => { if (Math.abs(x) > 70 || Math.abs(y) > 70) return h; let w = 0, s = 0, kal = 1; for (const [p, q, z, b] of DUZ) { const d = mes(p, x, y); if (d > q + b) continue; const k = 1 - yum(q, q + b, d) + 1e-6, a = k / (1.0001 - k); w += a; s += a * z; kal *= 1 - k; } return w ? h * kal + (s / w) * (1 - kal) : h; };
  const w = (a, b, h) => [...K(a, b), g + h], wm = (a, b, h) => [...M(a, b), g + h], wq = (a, b, h) => [...Q(a, b), g3 + h];
  const YOL1 = ccw([K(6.8, -3.4), K(10.8, -3), K(12.6, 4), K(17, 18), K(14.8, 19), K(9.6, 5.4), K(6.8, 4.6)]), AVL = ccw([M(-1.2, -0.05), M(33.6, -0.05), M(33.6, -5.2), M(10, -5.4), M(-1.2, -3.2)]);
  const o = {
    merkez: C, yari: 28, on: u, tepe: 11.2, vakit: "ogle", yer, hedefKay: K(1.6, -1.2).map((q, i) => q - C[i]), sil: (b) => b.tur === "turbe" && Math.hypot(...b.m) < 32 || /hamzabey/i.test(b.ad || ""), dolu: [P0, giris, bit, camP, kmp, kmG],
    alan: [["cim", ccw([[-13.5, 12], [-15.5, 3], [-9.5, -7], [-1, -8.4], [0.4, -4], [16.5, 4], [18, 14], [4, 16]])], ["cim", ccw([[1, 32], [3.5, 14], [22, 15], [20, 31]])], ["andezitZ", YOL1], ["andezitZ", AVL], ["kaldirimZ", ccw(ofset(P0, 1.15))], ["kaldirimZ", ccw(ofset(kmp, 1))]],
    agac: [["cam", ...K(-7, 12.6), 1.0], ["cinar", ...K(18.6, 9.6), 0.8], ["servi", ...M(-1.7, 9.2), 1.0], ["servi", ...M(3.2, 11), 1.15], ["cinar", ...M(30.5, -7.5), 1.0], ["cinar", ...M(36.5, -3), 0.9], ["servi", ...M(9.6, 19), 1.2], ["servi", ...M(26.8, 20), 1.1], ["cam", ...K(-11.5, 5.5), 0.9], ["cinar", ...Q(-8.5, 2), 0.8], ["servi", ...Q(-6.8, -5.5), 0.95]],
    yama: { m: K(3, 2), y: 17 }, bakis: { u: [Math.cos(95 * D2), Math.sin(95 * D2)], e: 0.11, d: 22 }, yayDar: [-2, 4], yuru: [...K(13, 6.5), ...K(8.6, 0)], icMalzeme: hbMalzeme
  };
  o.insanOto = 0; o.insan = () => [[...K(9.2, -1.4), S.h(...K(9.2, -1.4)), K(5, 0), "dua", cep ? "ceketli" : "amca"], [...K(-5.4, 7.2), S.h(...K(-5.4, 7.2)), K(0, 0), "dua", "hanim"], [...K(10.6, 6.5), S.h(...K(10.6, 6.5)), K(0, 0), "bagli", "genc"]];
  o.ziyaret = () => [
    { yol: [w(12.4, 9.8, 1.8), w(10.4, 8, 0.95)], bak: w(1.2, 0, 4), ad: "Hamza Bey Türbesi", yazi: "Hamza Bey, II. Murad ve Fatih devirlerinin beylerbeyi ve deniz komutanıdır. Eflak'a giden elçilik heyetindeyken Vlad'ın emriyle öldürüldü. Naaşı sonradan Bursa'ya getirildi ve buraya defnedildi." },
    { yol: [w(12, 3.4, 1.8), w(11, 0.6, 1.72)], bak: w(6.6, 0, 2.5), ad: "Kapı eyvanı", yazi: "Kapı doğu yüzdedir ve dışarı taşan dar bir eyvanın içindedir. İçeride Hamza Bey'inkiyle birlikte on üç sanduka bulunur. İçinin serbest fotoğrafı olmadığı için modelde kapı kapalıdır. Burada ayakta, sessizce Fâtiha okunur." },
    { yol: [w(10.6, 6.4, 1.8), w(4.4, 9.6, 1.72)], bak: w(1.9, 4.6, 2.1), ad: "Taş ve tuğla örgü", yazi: "Bir sıra taşı iki sıra tuğla izler, taşların arasına da dik tuğlalar konur. Pencereler iki kat sivri kemerin içindedir. Kapı ile mihrabın bulunduğu yüzler dışında altı yüzde birer pencere vardır." },
    { yol: [w(2.4, 11, 2), w(-1, 12.4, 1.5)], bak: w(0.2, 3, 6.4), ad: "Kasnak ve saçaklar", yazi: "Üstteki sekiz pencerede yuvarlak camlı alçı şebekeler vardır. Saçak altını iki sıra, kubbe eteğini üç sıra testere dişi tuğla dolanır." },
    { yol: [w(10.5, 7, 2.2), wm(9.6, -4, 1.75)], bak: wm(3.3, 0, 3), ad: "Camiye bitişik türbe", yazi: "Burada Hamza Bey'in hanımı ile iki kızı yatar. Alt duvarı taş ve tuğla, kemerlerin üstü ise zikzak dizilmiş tuğladır. Kubbesi kasnaksızdır." },
    { yol: [wm(15, -6.5, 2.2), wm(23.5, -7.6, 1.0)], bak: wm(15.5, 2, 4.8), ad: "Hamza Bey Camii", yazi: "15. yüzyılın ortasında mescit olarak yapıldı. Eksende art arda iki büyük kubbe, yanlarda birer kubbeli oda, önde beş kubbeli son cemaat yeri vardır. 1614'te minber konarak camiye çevrildi. Modelde caminin yükseklikleri tahminîdir." },
    { yol: [wm(20, -13, 4), wq(11.5, 2.2, 0.25)], bak: wq(3, 0, 3.6), ad: "Kara Mustafa Paşa Türbesi", yazi: "Hamza Bey'in torunu Kara Mustafa Paşa burada yatar. Kare gövdenin üstünde yüksek sekizgen bir kasnak vardır. Kapısı doğu yüzdeki derin eyvanın içindedir. Serbest fotoğrafı bulunmadığı için bu yapı tarife göre kuruldu." },
    { yol: [wq(12.5, 3, 0.2), wq(12.6, 5.6, -0.3)], bak: w(4, -3, 4.5), ad: "Külliye", yazi: "Külliyede cami, medrese ve imaret vardı. Bugün cami ile üç türbe ayaktadır, medreseden ise yalnız bazı duvarlar kalmıştır." }
  ];
  o.yap = () => { turbe(); eyvan(); bitisik(); cami(); minare(); mustafaPasa(); cevre(); };
  const T3 = [[0.15, R.kemTas], [0.036, R.tugla], [0.036, R.tugla]], sivK = (W, H, y = 0, n = 20) => { const Q = W * 1.4, t = Math.sqrt(Q * Q - (Q - W) ** 2); return Array.from({ length: n + 1 }, (_, i) => { const x = -W * Math.cos((Math.PI * i) / n); return [x, y + (H / t) * Math.sqrt(Math.max(0, Q * Q - (Math.abs(x) + Q - W) ** 2))]; }); }, F_ = (a, b, z = g) => yuzS(S, yuz(S, a, b, z)), dv = (F, ad, sh, z, kal, c = B) => F.sek(ad, sh, z, kal, c, UV);
  // Üst pencere: alçı şebeke, sivri kemerli taş-tuğla çerçeve
  function ustP(F, x, W, y0, h, z, { halka = 1, ad = "hbKufeki" } = {}) {
    const k = sivri(W, W * 1.12, y0 + h - W * 1.12, 14, x); F.sek("hbMermer", sekilN(boslukN(sivri(W, W * 1.12, y0 + h - W * 1.12, 14, x), y0), [boslukN(sivri(W - 0.055, (W - 0.055) * 1.12, y0 + h - W * 1.12, 14, x), y0 + 0.055)]), z - 0.12, 0.06, R.alci); F.pano("hbAlci", sekilN(boslukN(k, y0)), z - 0.1);
    if (halka) { const e = W + 0.09; kemerTasli(F, "hbTas", sivri(e, e * 1.12, y0 + h - W * 1.12, 16, x), 0.2, z, [[0.13, R.kemTas], [0.045, R.tugla], [0.045, R.tugla]], r, { derz: R.derz, kal: 0.012 }); } void ad;
  }

  /* ================= Hamza Bey Türbesi ================= */
  function turbe() {
    P0.forEach((a, i) => {
      const F = F_(a, P0[(i + 1) % 8]), h2 = F.l / 2; F.kutu("hbTas", 0, -1.2, 0.03, F.l + 0.03, 1.38, 0.08, R.dip); F.kutu("hbTas", 0, 0.18, 0.012, F.l, 0.05, 0.03, R.tugla[1]);
      if (i === KAPI) { dv(F, "hbMoloz", sekilN(dortN(-h2, h2, 0, H1), [dortN(-0.62, 0.62, 0.2, 2.35)]), -0.5, 0.5); return; }
      akinti(F, "hbEski", -h2, h2, H1, 1.5); for (const s of [-1, 1]) nem(F, "hbEski", s < 0 ? -h2 : 1.28, s < 0 ? -1.28 : h2, 0.22, 0.85);
      if (i === KIBLE) { dv(F, "hbMoloz", sekilN(dortN(-h2, h2, 0, H1)), -0.4, 0.4); return; }
      // Kat kat içeri çekilen pencere nişi: düz pano, dış halka, iç halka, ayna
      const Wd = 1.17, ys = 2.02, dis = sivK(Wd, 1.32, ys, 24), e1 = 0.84, k1 = sivK(e1, 0.98, ys, 24), e2 = 0.57, k2 = sivK(e2, 0.68, ys, 20); void dis;
      dv(F, "hbMoloz", sekilN(dortN(-h2, h2, 0, H1), [dortN(-1.27, 1.27, 0.22, 3.47)]), -0.12, 0.12); dv(F, "hbMoloz", sekilN(dortN(-1.27, 1.27, 0.22, 3.47), [boslukN(k1, 0.23)]), -0.25, 0.13); dv(F, "hbKufeki", sekilN(boslukN(sivK(e1 + 0.02, 1.0, ys, 24), 0.22), [boslukN(k2, 0.23)]), -0.38, 0.13);
      kemerTasli(F, "hbTas", k1, 0.3, -0.12, T3, r, { derz: R.derz, kal: 0.014 }); kemerTasli(F, "hbTas", k2, 0.25, -0.25, T3, r, { derz: R.derz, kal: 0.014 });
      F.serit("hbTas", sivK(Wd + 0.035, 1.36, ys, 24).reverse(), 0.045, -0.1, { kapali: false, r: R.tugla[0] });
      // Fotoğrafta pano ve niş kenarları dik tuğla sırasıyla çevrili
      F.serit("hbTas", dortN(-1.31, 1.31, 0.22, 3.51), 0.05, 0.012, { r: R.tugla[1] }); for (const s of [-1, 1]) { for (const [e, z] of [[e1, -0.12], [Wd, -0.12], [e2, -0.25]]) for (let h = 0.26; h < ys - 0.06; h += cep ? 0.44 : 0.22) F.kutu("hbTas", s * (e + 0.03), h, z, 0.05, (cep ? 0.4 : 0.185), 0.03, R.tugla[((h * 9) | 0) % R.tugla.length]); }
      dv(F, "hbKufeki", sekilN(boslukN(sivK(e2 + 0.02, 0.7, ys, 20), 0.22), [dortN(-0.37, 0.37, 0.36, 1.77)]), -0.47, 0.09);
      altPencere(F, { W: 0.37, y0: 0.36, y1: 1.77, z: -0.38, sov: 0.1, der: 0.12, merR: R.mer, c: R.demir, ax: 0.125, ay: 0.165, k: 0.0115 });
    });
    let [y, d] = kirpiSacak(S, "hbTas", P0, g + H1, { sira: 2, dis: 0.19, h: 0.085, cik: 0.09, derz: R.derz, renkler: R.dis, r }); S.silme("hbKursun", P0, y, 0.09, d + 0.07, R.oluk); y += 0.09;
    const AK = AP - 0.36, P1 = cokg(C, AK, 8, N0), rn = 1 / Math.cos(Math.PI / 8); cokTorna(S, "hbKursun", C, [[(AP + d + 0.06) * rn, y - 0.01], [AK * rn, y + 0.2]], 8, N0 - Math.PI / 8, R.oluk.map((q) => q * 1.5));
    const HK = 2.0, yk = y + 0.05; P1.forEach((a, i) => { const F = F_(a, P1[(i + 1) % 8], yk), h2 = F.l / 2, Wp = 0.44, y0 = 0.13, hp = 1.5; dv(F, "hbKufeki", sekilN(dortN(-h2, h2, 0, HK), [boslukN(sivri(Wp, Wp * 1.12, y0 + hp - Wp * 1.12, 14), y0)]), -0.3, 0.3); ustP(F, 0, Wp, y0, hp, 0); akinti(F, "hbEski", -h2, h2, HK, 0.42); for (const s of [-1, 1]) nem(F, "hbEski", s < 0 ? -h2 : 0.74, s < 0 ? -0.74 : h2, 0, 0.7); F.serit("hbTas", sivri(Wp + 0.31, (Wp + 0.31) * 1.12, y0 + hp - Wp * 1.12, 16).reverse(), 0.04, 0.02, { kapali: false, r: R.tugla[2] }); });
    [y, d] = kirpiSacak(S, "hbTas", P1, yk + HK, { sira: 3, dis: 0.19, h: 0.085, cik: 0.09, derz: R.derz, renkler: R.dis, r }); S.silme("hbKursun", P1, y, 0.08, d + 0.08, R.oluk);
    y = kursunKubbe(S, "hbKursun", C, y + 0.08, { p: cokg(C, AK + d + 0.08, 8, N0), r: 4.72, H: 2.75, n: 28, etek: 0.22, c: R.kursun }); S.alem(C, y - 0.05, 0.62); o.tepe = y + 1 - g;
  }
  // Doğu yüzünden taşan dar eyvan; tek eğimli örtüsü dışa doğru alçalır
  function eyvan() {
    const d = 2, wd = 2.27, Hi = 4.55, Hd = 4.05, a0 = 1.32, ys = 2.25, hk = 1.42; const G = F_(K(AP + d, -wd), K(AP + d, wd)); // ön yüz (doğu)
    dv(G, "hbKufeki", sekilN(boslukN([[-wd, Hd], [wd, Hd]], 0), [boslukN(sivri(a0 + 0.3, hk + 0.36, ys, 24), 0)]), -0.16, 0.16); dv(G, "hbKufeki", sekilN(boslukN(sivri(a0 + 0.32, hk + 0.38, ys, 24), 0), [boslukN(sivri(a0, hk, ys, 24), 0)]), -0.42, 0.28);
    kemerTasli(G, "hbTas", sivri(a0 + 0.3, hk + 0.36, ys, 24), 0.32, 0, T3, r, { derz: R.derz, kal: 0.014 }); kemerTasli(G, "hbTas", sivri(a0, hk, ys, 24), 0.28, -0.14, T3, r, { derz: R.derz, kal: 0.014 }); G.kutu("hbTas", 0, -1.2, 0.03, 2 * wd + 0.08, 1.36, 0.08, R.dip); G.kutu("hbMermer", 0, 0.16, -0.7, 2 * a0, 0.06, 1.6, renk("#cfcac0"));
    for (const s of [-1, 1]) { // yan duvarlar: dış, iç, üstü eğimli
      const p0 = K(AP - 0.05, s * wd), p1 = K(AP + d, s * wd), F = s > 0 ? F_(p1, p0) : F_(p0, p1), h2 = F.l / 2, sh = s > 0 ? [[-h2, 0], [h2, 0], [h2, Hi], [-h2, Hd]] : [[-h2, 0], [h2, 0], [h2, Hd], [-h2, Hi]]; dv(F, "hbKufeki", sekilN(sh), -0.3, 0.3); F.kutu("hbTas", 0, -1.2, 0.03, F.l, 1.36, 0.08, R.dip);
      const q0 = K(AP, s * a0), q1 = K(AP + d - 0.4, s * a0), E = s > 0 ? F_(q0, q1) : F_(q1, q0); dv(E, "hbKufeki", sekilN(dortN(-E.l / 2, E.l / 2, 0, ys + 0.05)), -0.05, 0.05); }
    // eyvanın sivri tonozu
    const kem = sivri(a0, hk, ys, 16); for (let i = 1; i < kem.length; i++) { const [p, q] = [kem[i - 1], kem[i]], V = (x, a, y) => [...K(a, x), g + y]; S.b("hbKufeki").dort(V(p[0], AP, p[1]), V(q[0], AP, q[1]), V(q[0], AP + d - 0.4, q[1]), V(p[0], AP + d - 0.4, p[1]), [0, i * 0.08, 0, i * 0.08 + 0.08, 0.5, i * 0.08 + 0.08, 0.5, i * 0.08], renk("#e2cdbf")); }
    // iç yüz: mermer söveli kapı, üstünde kemerli ayna
    const F = F_(P0[0], P0[1]); F.sek("hbMermer", sekilN(dortN(-0.92, 0.92, 0.18, 2.72), [dortN(-0.6, 0.6, 0.19, 2.3)]), 0, 0.09, R.mer, 0.5); F.kutu("hbMermer", 0, 2.72, 0.07, 1.98, 0.09, 0.18, R.mer); F.dik("hbKapi", -0.62, 0.62, 0.2, 2.35, -0.16); F.kutu("hbMermer", 0, 0.05, 0.12, 1.5, 0.17, 0.4, R.mer);
    // saçak ve kurşun örtü
    const us = (e, s, h) => [...K(AP + e, s * (wd + (e ? 0.0 : 0))), g + h]; void us; const y0 = Hd + 0.02, ek = 0.3; const kos = [[AP + 0.02, -wd - ek, Hi + 0.36], [AP + d + ek, -wd - ek, y0 + 0.3], [AP + d + ek, wd + ek, y0 + 0.3], [AP + 0.02, wd + ek, Hi + 0.36]], V = kos.map(([a, b, h]) => [...K(a, b), g + h]); S.b("hbKursun").dort(V[0], V[1], V[2], V[3], [0, 0, 0.6, 0, 0.6, 1, 0, 1], R.kursun);
    const alt = [[AP + 0.02, -wd, Hi], [AP + d, -wd, Hd], [AP + d, wd, Hd], [AP + 0.02, wd, Hi]], N = 3; for (let i = 0; i < 3; i++) for (let k = 0; k < N; k++) { const L = (q, z, t, uu) => q.map((e, j) => e + (z[j] - e) * t + (j === 2 ? 0 : 0)), A = L(alt[i], kos[i], k / N), Bq = L(alt[i + 1], kos[i + 1], k / N), C1 = L(alt[i + 1], kos[i + 1], (k + 1) / N), D1 = L(alt[i], kos[i], (k + 1) / N), W = (q, h) => [...K(q[0], q[1]), g + h]; // testere dişinin basamakları
        S.b("hbTas").dort(W(A, A[2]), W(Bq, Bq[2]), W(Bq, C1[2]), W(A, D1[2]), [0, 0, 1, 0, 1, 0.1, 0, 0.1], R.dis[k % 3]); S.b("hbTas").dort(W(A, D1[2]), W(Bq, C1[2]), W(C1, C1[2]), W(D1, D1[2]), [0, 0, 1, 0, 1, 0.1, 0, 0.1], R.dis[1].map((q) => q * 0.55)); }
    for (let i = 0; i < 3; i++) cubuk(S, "hbKursun", V[i], V[i + 1], 0.045, R.oluk, 6); for (let i = 1; i < 6; i++) { const t = i / 6, f = (a, b) => a.map((q, j) => q + (b[j] - q) * t + (j === 2 ? 0.01 : 0)); cubuk(S, "hbKursun", f(V[0], V[3]), f(V[1], V[2]), 0.022, R.kursun.map((q) => q * 0.85), 4); }
  }

  /* ================= Camiye bitişik türbe ================= */
  function bitisik() {
    const H = 6.35, c = M(3.36, 3.72), F = F_(M(6.72, 0), M(0, 0)), h2 = F.l / 2, kz = 3.15, W1 = 0.42, a = 0.68; // kuzey yüz: kapı ortada, iki yanında pencere
    F.kutu("hbTas", 0, -1.2, 0.03, F.l, 1.5, 0.07, R.dip); const nis = (x, y0) => boslukN(sivri(a, 0.82, 1.98, 18, x), y0), up = [boslukN(sivri(0.3, 0.33, 4.72, 12), 3.75)];
    dv(F, "hbKufeki", sekilN(dortN(-h2, h2, 0, kz), [-2.15, 0, 2.15].map((x) => nis(x, 0.3 - (x ? 0 : 0.12)))), -0.3, 0.3); F.sek("hbZikzak", sekilN(dortN(-h2, h2, kz, H), up), -0.3, 0.3, B, 0.3); ustP(F, 0, 0.3, 3.75, 1.3, 0); akinti(F, "hbEski", -h2, h2, H, 1);
    for (const x of [-2.15, 0, 2.15]) { kemerTasli(F, "hbTas", sivri(a, 0.82, 1.98, 18, x), 0.24, 0, [[0.05, R.tugla]], r, { derz: R.derz, kal: 0.012 }); F.yuzey("hbKufeki", sekilN(nis(x, 1.96)), -0.12, UV); if (x) { dv(F, "hbKufeki", sekilN(dortN(x - a, x + a, 0.3, 1.98), [dortN(x - W1, x + W1, 0.62, 1.86)]), -0.24, 0.12); altPencere(F, { x, W: W1, y0: 0.62, y1: 1.86, z: -0.12, sov: 0.07, der: 0.14, mer: "hbAhsap", merR: R.ahsap, c: R.demir, ax: 0.13, ay: 0.17 }); } else { F.dik("hbKapi", -0.56, 0.56, 0.18, 1.9, -0.2); F.sek("hbMermer", sekilN(dortN(-a, a, 0.12, 2.02), [dortN(-0.55, 0.55, 0.17, 1.9)]), -0.22, 0.14, R.mer, 0.5); F.kutu("hbMermer", 0, 0, 0.2, 1.5, 0.16, 0.45, R.mer); } }
    for (const [p, q, x] of [[M(0, 0), M(0, 7.45), 0], [M(0, 7.45), M(6.72, 7.45), 0]]) { const G = F_(p, q), k = G.l / 2; dv(G, "hbKufeki", sekilN(dortN(-k, k, 0, H), [dortN(x - W1, x + W1, 0.75, 2.05)]), -0.3, 0.3); altPencere(G, { x, W: W1, y0: 0.75, y1: 2.05, z: 0, sov: 0.09, der: 0.16, merR: R.mer, c: R.demir, ax: 0.13, ay: 0.17 }); const e = W1 + 0.09; kemerTasli(G, "hbTas", sivri(e, e * 1.15, 2.2, 14, x), 0.24, 0, T3, r, { derz: R.derz, kal: 0.012 }); G.kutu("hbTas", 0, -1.2, 0.03, G.l, 1.5, 0.07, R.dip); }
    let [y, d] = kirpiSacak(S, "hbTas", bit, g + H, { sira: 2, dis: 0.19, h: 0.085, cik: 0.09, derz: R.derz, renkler: R.dis, r }); S.silme("hbKursun", bit, y, 0.08, d + 0.08, R.oluk); y = kursunKubbe(S, "hbKursun", c, y + 0.08, { p: ofset(bit, d + 0.08), r: 2.85, H: 1.55, n: 20, etek: 0.3, c: R.kursun, us: 1.3 }); S.alem(c, y - 0.05, 0.5);
  }

  /* ================= Hamza Bey Camii ================= */
  function kasnakli(m, y, { n, ap, H, rk, hk, pen = () => 1, wP = 0.3, faz = 14.2 * D2, sira = 2, dil = 20 }) { // pencereli kasnak + kubbe
    const P = cokg(m, ap, n, faz); P.forEach((a, i) => { const F = F_(a, P[(i + 1) % n], y), h2 = F.l / 2, p = pen(i), h = Math.min(1.15, H * 0.66), y0 = (H - h) / 2, k = sivri(wP, wP * 1.12, y0 + h - wP * 1.12, 12); dv(F, "hbKufeki", sekilN(dortN(-h2, h2, -0.3, H), p ? [boslukN(k, y0)] : []), -0.28, 0.28); if (p === 1) ustP(F, 0, wP, y0, h, 0, { halka: F.l > 1.5 }); if (p === 2) F.yuzey("hbKufeki", sekilN(boslukN(k, y0)), -0.12, UV); });
    let [t, d] = kirpiSacak(S, "hbTas", P, y + H, { sira, dis: 0.19, h: 0.085, cik: 0.09, derz: R.derz, renkler: R.dis, r }); S.silme("hbKursun", P, t, 0.07, d + 0.07, R.oluk); t = kursunKubbe(S, "hbKursun", m, t + 0.07, { p: cokg(m, ap + d + 0.07, n, faz), r: rk, H: hk, n: dil, etek: 0.16, c: R.kursun }); S.alem(m, t - 0.05, rk > 3 ? 0.75 : 0.45); return t;
  }
  function pencereli(F, H, L, U = [], y = 0) { // düz cephe: alt ve üst pencereler
    const h2 = F.l / 2, W = 0.5; dv(F, "hbKufeki", sekilN(dortN(-h2, h2, 0, H), [...L.map((x) => dortN(x - W, x + W, 1, 2.7)), ...U.map((x) => boslukN(sivri(0.42, 0.47, 5.6, 12, x), 4.4))]), -0.35, 0.35); F.kutu("hbTas", 0, -1.5, 0.03, F.l, 1.85, 0.08, R.dip); void y;
    akinti(F, "hbEski", -h2, h2, H, U.length ? 2 : 1.6); if (!L.length) nem(F, "hbEski", -h2, h2, 0.35, 1); for (const x of L) { altPencere(F, { x, W, y0: 1, y1: 2.7, z: 0, sov: 0.13, der: 0.2, merR: R.mer, c: R.demir }); const e = W + 0.13; F.yuzey("hbKufeki", sekilN(boslukN(sivri(e, e * 1.15, 2.88, 16, x), 2.84)), 0.006, UV); kemerTasli(F, "hbTas", sivri(e, e * 1.15, 2.88, 16, x), 0.27, 0, T3, r, { derz: R.derz, kal: 0.014 }); } for (const x of U) ustP(F, x, 0.42, 4.4, 1.67, 0);
  }
  function cami() {
    const HB = 8.6, HN = 6.9, sc = 4.7, y0 = g + HB; // HB: ana gövde, HN: son cemaat yeri, sc: derinliği
    // Yan ve arka yüzler
    pencereli(F_(M(31.4, 0.01), M(31.4, sc)), HN, []); pencereli(F_(M(31.4, 15.6), M(31.4, sc)), HB, [-2.6, 2.6], [-2.6, 2.6]); pencereli(F_(M(23.6, 15.6), M(31.4, 15.6)), HB, [0], [0]); pencereli(F_(M(23.6, 24.45), M(23.6, 15.6)), HB, [-2.1, 2.1], [-2.1, 2.1]); pencereli(F_(M(13.35, 24.45), M(23.6, 24.45)), HB, [-2.9, 2.9], [-2.9, 2.9]); pencereli(F_(M(13.35, 15.6), M(13.35, 24.45)), HB, [-2.1, 2.1], [-2.1, 2.1]); pencereli(F_(M(6.72, 15.6), M(13.35, 15.6)), HB, [0], [0]); pencereli(F_(M(6.72, sc), M(6.72, 15.6)), HB, [2.6], [2.6]); pencereli(F_(M(6.72, 0.01), M(6.72, sc)), HN, []);
    { const F = F_(M(31.4, sc), M(6.72, sc)), h = F.l / 2; dv(F, "hbKufeki", sekilN(dortN(-h, h, 0, HB), [boslukN(basik(0.85, 0.2, 2.75), 0.2), ...[-7.4, 7.4].map((x) => dortN(x - 0.5, x + 0.5, 1, 2.7))]), -0.3, 0.3); F.dik("hbKapi", -0.85, 0.85, 0.2, 2.98, -0.2, [0, 0, 1, 1]); F.sek("hbMermer", sekilN(dortN(-1.45, 1.45, 0.05, 4.1), [boslukN(basik(0.85, 0.2, 2.75), 0.06)]), 0, 0.16, R.mer, 0.5); F.kutu("hbMermer", 0, 4.1, 0.14, 3.1, 0.16, 0.34, R.mer); for (const x of [-7.4, 7.4]) altPencere(F, { x, W: 0.5, y0: 1, y1: 2.7, z: 0, sov: 0.13, der: 0.2, merR: R.mer, c: R.demir }); }
    // Son cemaat yeri: beş göz; ortadaki daha yüksek ve öne taşkın
    const gz = (31.4 - 6.72) / 5, on = (i) => M(31.4 - i * gz, 0); for (let i = 0; i < 5; i++) {
      const ort = i === 2, z = ort ? 0.75 : 0, H = ort ? 8.2 : HN, F = F_(M(31.4 - i * gz, -z), M(31.4 - (i + 1) * gz, -z)), h2 = F.l / 2, a = ort ? 1.75 : 1.7, ys = ort ? 3.7 : 3.1, k = sivri(a, a * 1.12, ys, 24); void on;
      dv(F, "hbKufeki", sekilN(dortN(-h2, h2, 0, H), [boslukN(k, 0)]), -0.55, 0.55); kemerTasli(F, "hbTas", k, 0.42, 0, T3, r, { derz: R.derz, kal: 0.016 }); akinti(F, "hbEski", -h2, h2, H, 1.2); F.serit("hbTas", dortN(-a - 0.5, a + 0.5, 0.35, ys + a * 1.12 + 0.62), 0.05, 0.012, { r: R.tugla[0] }); for (const s of [-1, 1]) F.kutu("hbTas", s * (h2 + a) / 2, -1.5, 0.03, h2 - a, 1.85, 0.1, R.dip);
      if (!ort) { F.kutu("hbMermer", 0, 0, -0.3, 2 * a, 0.95, 0.18, R.mer); F.kutu("hbMermer", 0, 0.95, -0.3, 2 * a, 0.07, 0.26, R.mer); for (const s of [-1, 0, 1]) F.kutu("hbAhsap", s * (a - 0.04) * (s ? 1 : 0) + 0, 1.02, -0.3, 0.09, s ? ys - 1 : ys + a * 1.05 - 1.02, 0.09, R.ahsap); F.kutu("hbAhsap", 0, ys - 0.04, -0.3, 2 * a, 0.09, 0.09, R.ahsap); F.yuzey("hbCamA", sekilN(boslukN(sivri(a - 0.01, a * 1.12, ys, 20), 1.02)), -0.32, 1); }
      else { for (const s of [-1, 1]) { const G = F_(...(s > 0 ? [M(31.4 - i * gz, 0), M(31.4 - i * gz, -z)] : [M(31.4 - (i + 1) * gz, -z), M(31.4 - (i + 1) * gz, 0)]).slice()); dv(G, "hbKufeki", sekilN(dortN(-G.l / 2, G.l / 2, 0, H)), -0.02, 0.02); } F.kutu("hbMermer", 0, 0.02, 0.1, 2 * a + 0.5, 0.16, 1.3, R.mer); }
      const m = M(31.4 - (i + 0.5) * gz, (sc - z) / 2 + (ort ? 0 : 0.05)), kz = ccw([M(31.4 - i * gz, -z), M(31.4 - (i + 1) * gz, -z), M(31.4 - (i + 1) * gz, sc), M(31.4 - i * gz, sc)]); if (ort) for (const s of [0, 1]) { const q = M(31.4 - (i + s) * gz, 0), e = M(31.4 - (i + s) * gz, sc), G = s ? F_(q, e) : F_(e, q); dv(G, "hbKufeki", sekilN(dortN(-G.l / 2, G.l / 2, HN - 0.3, H)), -0.3, 0.3); }
      const kp = ort ? kz : kz; let [t, d] = kirpiSacak(S, "hbTas", kp, g + H, { sira: 2, dis: 0.19, h: 0.085, cik: 0.09, derz: R.derz, renkler: R.dis, r }); if (!ort) d = 0.12; S.silme("hbKursun", kp, t, 0.07, d + 0.06, R.oluk); S.b("hbKursun").duz(ofset(kp, d + 0.05), null, t + 0.07, R.kursun, 4); kasnakli(m, t + 0.07, { n: 8, ap: 2.0, H: 0.42, rk: 1.9, hk: 1.15, pen: () => 0, sira: 1, dil: 14 });
      S.b("hbTas").duz(kz.slice(), null, g + H - 0.35, renk("#cdbfae")); }
    // Gövdenin düz örtüsü ve saçağı
    const gv = ccw([M(6.72, sc), M(31.4, sc), M(31.4, 15.6), M(23.6, 15.6), M(23.6, 24.45), M(13.35, 24.45), M(13.35, 15.6), M(6.72, 15.6)]); let [y, d] = kirpiSacak(S, "hbTas", gv, y0, { sira: 2, dis: 0.19, h: 0.085, cik: 0.09, derz: R.derz, renkler: R.dis, r }); S.silme("hbKursun", gv, y, 0.08, d + 0.08, R.oluk); S.b("hbKursun").duz(ofset(gv, d + 0.08), null, y + 0.08, R.kursun, 4); y += 0.08;
    // Ön kubbe: sekizgenden on altıgene dönen kasnak (altı pencere, on iki niş), çap 8,5 m; kıble kubbesi üç pencereli
    const o1 = M(18.48, 10.1), o2 = M(18.48, 19.95); cokg(o1, 4.75, 8, 14.2 * D2).forEach((a, i, L) => { const F = F_(a, L[(i + 1) % 8], y); dv(F, "hbKufeki", sekilN(dortN(-F.l / 2, F.l / 2, -0.1, 0.9)), -0.3, 0.3); }); cokTorna(S, "hbKursun", o1, [[4.85 / Math.cos(Math.PI / 8), y + 0.9], [4.3, y + 1.15]], 8, 14.2 * D2 - Math.PI / 8, R.kursun);
    kasnakli(o1, y + 1.05, { n: 16, ap: 4.5, H: 1.75, rk: 4.25, hk: 2.7, pen: (i) => (i % 3 === 1 ? 1 : 2), wP: 0.32, sira: 3, dil: 28 }); kasnakli(o2, y, { n: 12, ap: 4.3, H: 1.45, rk: 4.05, hk: 2.45, pen: (i) => ([8, 9, 10].includes(i) ? 1 : 0), wP: 0.32, dil: 26 });
    kasnakli(M(10.03, 10.1), y, { n: 8, ap: 2.95, H: 1.0, rk: 2.75, hk: 1.7, pen: (i) => (i % 2 ? 0 : 1), wP: 0.26 }); kasnakli(M(27.5, 10.1), y, { n: 8, ap: 3.25, H: 0.9, rk: 3.05, hk: 1.85, pen: (i) => (i % 2 ? 0 : 1), wP: 0.26 });
  }
  function minare() { // tek şerefeli tuğla minare; şerefe altında iki sıra çini
    const kp = cokg(MIN, 1.4, 4, 14.2 * D2); kp.forEach((a, i) => { const F = F_(a, kp[(i + 1) % 4]); dv(F, "hbKufeki", sekilN(dortN(-F.l / 2, F.l / 2, -1.5, 7.6)), -0.2, 0.2); }); S.silme("hbTas", kp, g + 7.6, 0.14, 0.08, R.tugla[0]); cokTorna(S, "hbKufeki", MIN, [[1.42, g + 7.72], [1.0, g + 9]], 12, 0, B, UV);
    const tor = (L, ad = "hbKufeki", c = B, n = 20) => S.torna(ad, MIN, L.map(([q, h]) => [q, g + h]), n, c, 2, UV); S.torna("hbTugG", MIN, [[1.0, g + 9], [0.94, g + 17.2]], 20, B, 5, 1); S.kademe("hbTas", MIN, [[1.04, g + 8.95], [1.1, g + 9.05], [1.0, g + 9.2]], 20, R.tugla[1]);
    for (const h of [16, 16.55]) { S.torna("hbCini", MIN, [[0.965, g + h], [0.965, g + h + 0.42]], 24, B, 4, 2.38); for (const e of [-0.05, 0.42]) S.kademe("hbTas", MIN, [[0.98, g + h + e], [0.98, g + h + e + 0.05]], 20, R.tugla[1]); }
    for (let i = 0; i < 6; i++) S.kademe("hbTas", MIN, [[0.94 + i * 0.105, g + 17.2 + i * 0.15], [1.04 + i * 0.105, g + 17.3 + i * 0.15], [1.04 + i * 0.105, g + 17.35 + i * 0.15]], 20, R.dis[i % 3]); S.kademe("hbMermer", MIN, [[1.62, g + 18.1], [1.62, g + 19.15], [1.52, g + 19.15], [1.52, g + 18.15], [0.7, g + 18.15]], 20, R.mer); void tor;
    S.torna("hbTugG", MIN, [[0.78, g + 18.1], [0.74, g + 21.6]], 18, B, 4, 1); S.kademe("hbTas", MIN, [[0.8, g + 21.5], [0.92, g + 21.65], [0.92, g + 21.75]], 18, R.tugla[0]); S.torna("hbKursun", MIN, [[0.98, g + 21.75], [0.5, g + 23.4], [0.03, g + 25.2]], 18, R.kursun, 3); S.alem(MIN, g + 25.05, 0.65);
  }

  /* ================= Kara Mustafa Paşa Türbesi ================= */
  function mustafaPasa() {
    const H = 5.6, a = 4.4, m = Q(-0.6, 0), k = ccw([Q(-5, -4.4), Q(3.8, -4.4), Q(3.8, 4.4), Q(-5, 4.4)]), Fk = (p, q) => F_(p, q, g3); // doğu: kapı
    const yan = (F, kor) => { const e = 0.62, y1 = 2.1, h2 = F.l / 2; dv(F, "hbKufeki", sekilN(dortN(-h2, h2, 0, H), [...(kor ? [] : [dortN(-0.48, 0.48, 0.62, y1)]), boslukN(sivri(0.36, 0.4, 4.35, 12), 3.5)]), -0.35, 0.35); F.kutu("hbTas", 0, -1.5, 0.03, F.l, 1.8, 0.08, R.dip); kemerTasli(F, "hbTas", sivri(e, 0.75, y1 + 0.16, 16), 0.27, 0, T3, r, { derz: R.derz, kal: 0.014 }); if (kor) F.serit("hbTas", dortN(-e, e, 0.55, y1 + 0.16), 0.05, 0.012, { r: R.tugla[0] }); else altPencere(F, { W: 0.48, y0: 0.62, y1, z: 0, sov: 0.12, der: 0.2, merR: R.mer, c: R.demir }); ustP(F, 0, 0.36, 3.5, 1.25, 0); akinti(F, "hbEski", -h2, h2, H, 0.6); for (const s of [-1, 1]) nem(F, "hbEski", s < 0 ? -h2 : 0.95, s < 0 ? -0.95 : h2, 0.3, 0.9); };
    yan(Fk(Q(-5, -4.4), Q(3.8, -4.4))); yan(Fk(Q(3.8, 4.4), Q(-5, 4.4))); yan(Fk(Q(-5, 4.4), Q(-5, -4.4)), 1);
    { const F = Fk(Q(3.8, -4.4), Q(3.8, 4.4)), a0 = 1.35, d = 1.2, h2 = 4.4; dv(F, "hbKufeki", sekilN(dortN(-h2, h2, 0, H), [dortN(-0.6, 0.6, 0.2, 2.35)]), -0.35, 0.35); for (const s of [-1, 1]) F.kutu("hbTas", s * 3.3, -1.5, 0.03, 2.2, 1.8, 0.08, R.dip);
      F.sek("hbMermer", sekilN(dortN(-0.9, 0.9, 0.16, 2.7), [dortN(-0.6, 0.6, 0.17, 2.3)]), 0, 0.1, R.mer, 0.5); F.dik("hbKapi", -0.62, 0.62, 0.2, 2.35, -0.15); const G = Fk(Q(3.8 + d, -2.1), Q(3.8 + d, 2.1)), k2 = sivri(a0, 1.5, 2.6, 24); dv(G, "hbKufeki", sekilN(dortN(-2.1, 2.1, 0, H), [boslukN(k2, 0)]), -0.45, 0.45); kemerTasli(G, "hbTas", k2, 0.34, 0, T3, r, { derz: R.derz, kal: 0.014 }); G.serit("hbTas", dortN(-1.85, 1.85, 0.3, 4.75), 0.05, 0.012, { r: R.tugla[0] });
      for (const s of [-1, 1]) { const E = s < 0 ? Fk(Q(3.8, -2.1), Q(3.8 + d, -2.1)) : Fk(Q(3.8 + d, 2.1), Q(3.8, 2.1)); dv(E, "hbKufeki", sekilN(dortN(-d / 2, d / 2, 0, H)), -0.75, 0.75); } G.kutu("hbTas", 0, -1.5, -0.55, 4.28, 1.62, 1.25, R.dip); G.kutu("hbMermer", 0, 0.12, -0.5, 2 * a0, 0.05, 1.3, renk("#cfcac0"));
      const kem = sivri(a0, 1.5, 2.6, 14); for (let i = 1; i < kem.length; i++) { const V = (q, e) => [...Q(3.8 + e, q[0]), g3 + q[1]]; S.b("hbKufeki").dort(V(kem[i - 1], 0), V(kem[i], 0), V(kem[i], d - 0.4), V(kem[i - 1], d - 0.4), [0, 0, 0, 0.1, 0.3, 0.1, 0.3, 0], renk("#e2cdbf")); } }
    const ta = ccw([Q(-5, -4.4), Q(3.8, -4.4), Q(3.8, -2.1), Q(5, -2.1), Q(5, 2.1), Q(3.8, 2.1), Q(3.8, 4.4), Q(-5, 4.4)]); let [y, d] = kirpiSacak(S, "hbTas", ta, g3 + H, { sira: 3, dis: 0.19, h: 0.085, cik: 0.09, derz: R.derz, renkler: R.dis, r }); S.silme("hbKursun", ta, y, 0.08, d + 0.07, R.oluk); S.b("hbKursun").duz(ofset(ta, d + 0.07), null, y + 0.08, R.kursun, 4); void a; void k;
    cokTorna(S, "hbKursun", m, [[4.6 / Math.cos(Math.PI / 8), y + 0.08], [4.0 / Math.cos(Math.PI / 8), y + 0.4]], 8, 16.6 * D2 - Math.PI / 8, R.kursun); kasnakli(m, y + 0.3, { n: 8, ap: 3.95, H: 2.3, rk: 3.6, hk: 2.15, pen: (i) => (i % 2 ? 0 : 1), wP: 0.36, faz: 16.6 * D2, sira: 3, dil: 24 });
  }

  /* ================= Avlu ================= */
  function cevre() {
    // Çimenliği ayıran alçak, halkalı demir korkuluk
    const kor = (p, n0 = 1.5) => { for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i], L = uz(a, b), n = Math.max(1, Math.round(L / n0)); for (let k = 0; k < n; k++) { const c = (t) => { const q = [a[0] + ((b[0] - a[0]) * t) / n, a[1] + ((b[1] - a[1]) * t) / n]; return [...q, S.h(...q)]; }, A = c(k), Z = c(k + 1), up = (q, h) => [q[0], q[1], q[2] + h]; for (const h of [0.12, 0.52]) cubuk(S, "hbDemir", up(A, h), up(Z, h), 0.013, R.demir, 5); cubuk(S, "hbDemir", up(A, -0.1), up(A, 0.66), 0.024, R.demir, 6); S.torna("hbDemir", [A[0], A[1]], [[0.024, A[2] + 0.64], [0.036, A[2] + 0.68], [0.004, A[2] + 0.74]], 6, R.demir); if (k === n - 1) cubuk(S, "hbDemir", up(Z, -0.1), up(Z, 0.66), 0.024, R.demir, 6);
        const M2 = c(k + 0.5), d = [(Z[0] - A[0]) / uz(A, Z), (Z[1] - A[1]) / uz(A, Z)]; for (const q of [0.16, 0.09]) for (let e = 0; e < 14; e++) { const f = (t) => [M2[0] + d[0] * q * Math.cos(t), M2[1] + d[1] * q * Math.cos(t), M2[2] + 0.32 + q * Math.sin(t)]; cubuk(S, "hbDemir", f((e / 14) * PI2), f(((e + 1) / 14) * PI2), 0.008, R.demir, 4); } for (const e of [0.16, 0.32, 0.68, 0.84]) { const q = c(k + e); cubuk(S, "hbDemir", up(q, 0.12), up(q, 0.52), 0.008, R.demir, 4); } } } };
    kor([K(8.2, 6.4), K(4, 8.6), K(-1.5, 9.4)]); kor([K(-7.2, 7.4), K(-8.6, 2), K(-8.2, -3)]); kor([K(13.8, 7.6), K(12.6, 4.2), K(14.5, 1.6)]);
    // Kapı yanında saksı
    const p = K(AP + 2.6, 2.9), Y = S.h(...p); S.kademe("hbMermer", p, [[0.36, Y - 0.05], [0.42, Y + 0.42], [0.46, Y + 0.46], [0.46, Y + 0.54], [0.38, Y + 0.54], [0.01, Y + 0.48]], 8, renk("#c9c1b4")); obek(yaprakAt(S, "hbYap", r, [renk("#4b6b33"), renk("#5d7c3e"), renk("#3c5a2a")]), r, p, Y + 0.45, 0.42, 0.7, cep ? 60 : 150);
    // Banklar
    for (const [a, b, t] of [[13.4, -1.8, 0.2], [10.4, 9.8, 1.2]]) { const q = K(a, b), h = S.h(...q), d = [Math.cos(t), Math.sin(t)], n = [-d[1], d[0]], c = renk("#8a5a38"); for (let i = 0; i < 4; i++) S.kutu("hbAhsap", [q[0] + n[0] * (i * 0.12 - 0.18), q[1] + n[1] * (i * 0.12 - 0.18)], d, h + 0.44, 1.7, 0.1, 0.035, c); for (let i = 0; i < 3; i++) S.kutu("hbAhsap", [q[0] + n[0] * (0.26 + i * 0.03), q[1] + n[1] * (0.26 + i * 0.03)], d, h + 0.56 + i * 0.13, 1.7, 0.035, 0.1, c); for (const s of [-0.7, 0.7]) { const e = [q[0] + d[0] * s, q[1] + d[1] * s]; S.kutu("hbDemir", e, d, h - 0.1, 0.05, 0.5, 0.54, R.demir); cubuk(S, "hbDemir", [e[0] + n[0] * 0.24, e[1] + n[1] * 0.24, h + 0.42], [e[0] + n[0] * 0.38, e[1] + n[1] * 0.38, h + 0.96], 0.022, R.demir, 5); } }
  }
  return cevre30(S, o, "hamza-bey");
}
