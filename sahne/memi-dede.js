// MEMİ DEDE TÜRBESİ (Bitlis, 1572): dere kıyısında on iki kenarlı kesme taş gövde, on iki dilimli taş külah; doğusunda bitişik mescit.
// Dayanak: Dosseman'ın altı Commons fotoğrafı (CC BY-SA 4.0; kapı levhasında "Memi Dede Türbesi M.1572" okunuyor) ve OpenStreetMap bina sınırları.
// Konumlar kaydın noktasına göredir (x doğu, y kuzey, metre). İçeriden fotoğraf bulunmadığı için kapı kapalıdır, iç mekân modellenmedi.
import { B, renk, uz, ccw, icinde } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { yuz, sekilN, dortN, yum } from "./bursa-ortak.js";
import { D2, PI2, cokg, akinti, nem, yuzS, yaprakAt, obek } from "./hamza-bey-orgu.js";
import { mdMalzeme, R } from "./memi-dede-doku.js";
import { kis, UV, kulah, mukarnas, cerceve, dere, kemerDelik, gecmeKusak } from "./memi-dede-orgu.js";

const AP = 4.16, T0 = 68 * D2, HG = 6.6, HK = 7.2, C = [0, 0], AY = 0.85;
const A = 65 * D2, d1 = [Math.cos(A), Math.sin(A)], d2 = [Math.sin(A), -Math.cos(A)], Q = (s, w) => [d1[0] * s + d2[0] * w, d1[1] * s + d2[1] * w]; // s: kuzeydoğuya, w: güneydoğuya
const MES = [Q(-7.7, 6.9), Q(-7.7, 13.7), Q(6.1, 13.7), Q(6.1, 6.9)]; // mescit (OSM)
const YOL = [[-30.2, -2.6, 3.8], [-21, -9.6, 4], [-10, -15.2, 4], [2, -18, 3.8], [12, -18.4, 3.4], [20, -16.6, 2.6], [27, -15.6, 2.2]];
const yoldan = (x, y) => (x + 36.4) * 0.757 - (y - 0.4) * 0.654; // batıdaki köprülü yolun ekseninden doğuya uzaklık (OSM)
const dereye = (x, y) => { let e = 1e9; for (let i = 1; i < YOL.length; i++) { const a = YOL[i - 1], b = YOL[i], dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy))); e = Math.min(e, Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t) - a[2] - (b[2] - a[2]) * t); } return e; };
const kuzeyi = (x, y) => { let i = 1; while (i < YOL.length - 1 && x > YOL[i][0]) i++; const a = YOL[i - 1], b = YOL[i]; return y > a[1] + ((x - a[0]) * (b[1] - a[1])) / (b[0] - a[0]); };
const DUV = [[-3.6, -7.6], [-0.4, -11.4], [3.4, -13.4], [10.2, -14.6], [17.6, -13.6], [24, -12.6]]; // kuzey kıyıdaki taş duvarın üst çizgisi
const duvY = (x) => { let i = 1; while (i < DUV.length - 1 && x > DUV[i][0]) i++; const a = DUV[i - 1], b = DUV[i]; return a[1] + ((x - a[0]) * (b[1] - a[1])) / (b[0] - a[0]); };
export function memiDede(S) {
  const r = rasgele(1572), g = S.ham(0, 7) + 0.02, SU = g - 6.1, w = (x, y, h) => [x, y, g + h], P12 = cokg(C, AP, 12, T0), duvUst = -3.0;
  const yer = (x, y, h) => {
    if (x < -44 || x > 32 || y < -30) return h; const e = dereye(x, y), k = 1 - yum(24, 40, Math.hypot(x, y)), q = Math.hypot(x, y); let z = h + (g - 0.02 - h) * k; if (yoldan(x, y) < 7.2 || x > 23.6) return z; if (e < 0) return SU - 0.7;
    if (!kuzeyi(x, y)) return e < 0.1 ? SU - 0.7 : z;
    // Kuzey kıyı: batıda molozlu yamaç, doğuda duvarın üstünde dar set
    const yamac = SU + 0.35 + (z - SU - 0.35) * yum(0, 1, e / (x < -20 ? 5.5 : 8.6)); if (x > -3.5) { const s = (x + 4) / 28, uz_ = y - duvY(x) - 0.34; return uz_ < 0 ? Math.min(yamac, SU + 0.6 + Math.min(1.9, Math.max(0, e) * 0.5)) : q < 8 || y < -3 ? g + duvUst - 0.1 + (2.9 + s * 0.2) * yum(-4.4, 1.2, y + x * 0.25) : z; } const ya = Math.min(z, yamac + (q < 7 ? 0.4 : 0)), us = duvY(x) + 0.34 - y; if (x < -9 || us < 0) return ya; const al = Math.min(ya, SU + 0.6 + Math.min(1.9, Math.max(0, e) * 0.5)); return ya + (al - ya) * yum(-9, -3.5, x) * yum(0, 0.3 + (-3.5 - x) * 0.8, us); };

  const o = {
    merkez: C, yari: 5.2, on: [Math.cos(T0), Math.sin(T0)], tepe: HG + HK, vakit: "ogle", yer, dolu: [P12, ccw(MES), ccw([Q(-5, 3.8), Q(2.4, 3.8), Q(2.4, 6.9), Q(-5, 6.9)])], sil: (b) => Math.hypot(b.m[0], b.m[1]) < 4 || uz(b.m, Q(-0.8, 10.3)) < 4,
    alan: [["andezitZ", ccw([[-7.5, 6.4], [-4.6, 3.6], [-2.4, 4.6], [0.8, 5.2], [3.2, 4.4], Q(6.4, 6.6), Q(9, 6.6), Q(10.6, 1.5), [-5.2, 10.4]])], ["cim", ccw([[-27, -1.5], [-19, -5.4], [-9.5, -10.6], [-3.9, -8.2], [-4.9, 0], [-5.6, 3.4], [-9.6, 6.4], [-24, 4.5]])]], agac: [], yama: { m: [-5, -4], y: 30 }, yayDar: [-16, 10], bakis: { u: [Math.cos(96 * D2), Math.sin(96 * D2)], e: 0.1, d: 15 }, yuru: [-3.5, 11, 2.6, 6.8], icMalzeme: () => mdMalzeme([1.62, 1.54, 1.42])
  };
o.insanOto = 0; o.insan = () => [[2.7, 6.9, S.h(2.7, 6.9), [0.8, 2.2], "dua", "amca"]];
  o.bakisSec = () => { o.bakis.d = globalThis.innerWidth < globalThis.innerHeight * 0.8 ? 21 : 15; }; // dar telefon ekranında yapının tamamı sığsın
  const ye = (p, h = 1.65) => [p[0], p[1], S.h(p[0], p[1]) + h]; // göz yerden
  o.ziyaret = () => [
    { yol: [ye([9, 17]), ye([6.8, 14.8])], bak: w(0, 0, 4.4), ad: "Dere kıyısında bir kümbet", yazi: "Memi Dede Türbesi Bitlis çayının kıyısındadır. Türbe ile yanındaki mescit 1572'de yapılmıştır. Memi Dede'nin hayatı hakkında bilgi bulunamamıştır." },
    { yol: [w(-1.5, 13.5, 2.0), w(1.9, 11.2, 1.75)], bak: w(1.2, 3.2, 3.4), ad: "Taç kapı", yazi: "Kapıyı geçmeli taş bezemeli bir çerçeve kuşatır. Eşiği yoldan yüksektedir. İçeriden fotoğraf bulunmadığı için modelde kapı kapalıdır. Burada ayakta, sessizce Fâtiha okunur." },
    { yol: [w(-6, 10, 1.8), w(-6.8, 7.6, 1.75)], bak: w(-2.6, 2.6, 4.0), ad: "On iki kenar", yazi: "Gövde on iki kenarlıdır. Bu biçim bölgedeki kümbet geleneğinin son örneği sayılır. Yüzlerde mukarnas dolgulu nişler ve küçük yuvarlak pencereler vardır." },
    { yol: [w(-9.6, 5, 2.0), w(-10.4, 2.0, 1.9)], bak: w(-1, 0.4, 7.2), ad: "Külah ve saçak kuşağı", yazi: "Saçağın altını geçmeli bir taş kuşak dolanır. Üstünü on iki dilimli, sivri bir taş külah örter." },
    { yol: [w(6.6, 13.2, 2.2), w(5.6, 9.8, 1.75)], bak: w(...Q(2.4, 5.4), 1.5), ad: "Mescit ve levha", yazi: "Türbe ile mescidin arasındaki kapının üstünde Memi Dede Türbesi, M. 1572 yazılı küçük bir levha durur." },
    { yol: [ye([-7.6, -8.8]), ye([-9.6, -10.4])], bak: w(1, -3, 2.0), ad: "Kıyı duvarı", yazi: "Türbenin eteği dereye doğru alçalır. Mescidin altından geçen taş duvar kıyıyı tutar." }
  ];
  o.yap = () => { suz(); govde(); mescit(); kiyi(); yolda(); ot(); };
  const F_ = (a, b, z = g) => yuzS(S, yuz(S, a, b, z)), dv = (F, ad, sh, z, kal, c = B) => F.sek(ad, sh, z, kal, c, UV);
  function suz() { const es = S.serpistir; S.serpistir = function (b) { const d = es.call(this, b), dis = ([x, y]) => dereye(x, y) > 1.2 && Math.hypot(x, y) > 11 && !icinde(ccw([Q(-9, 5), Q(-9, 15.5), Q(12, 15.5), Q(12, 5)]), x, y) && !(x < 2 && x > -42 && y < 9 && y > -34); for (const t of ["cinar", "servi", "cam"]) if (d.agac?.[t]) d.agac[t] = d.agac[t].filter((q) => dis(q)); if (d.lamba) d.lamba = d.lamba.filter(dis); return d; }; }

  /* ================= Kümbet ================= */
  function govde() {
    const DIP = -4.6;
    P12.forEach((a, i) => {
      const F = F_(a, P12[(i + 1) % 12]), h = F.l / 2, tip = i === 0 ? "kapi" : i === 3 || i === 6 || i === 9 ? "pencere" : i === 1 ? "nis" : "duz", ton = kis(B, 0.96 + r() * 0.07);
      if (tip === "kapi") {
        const W = 0.62, ys = 3.0, HH = 1.1; dv(F, "mdTas", sekilN(dortN(-h, h, DIP, HG), [kemerDelik(W, HH, 0.95, ys)]), -AY, AY, ton); cerceve(F, h - 0.09, 1.55, 4.78, 0.36, 0, { goz: S.cep ? 0.27 : 0.135, silme: R.tas[2] }); F.kutu("mdDuz", 0, 4.8, 0.05, 2 * h - 0.1, 0.07, 0.12, R.tas[0]); F.kutu("mdDuz", 0, 4.87, 0.1, 2 * h - 0.04, 0.09, 0.2, R.tas[1]); mukarnas(F, "mdDuz", W, HH, ys, 0.42, { kat: 5, r: R.tas[1] });
        F.kutu("mdKoyu", 0, 0.7, -0.4, 2 * W, 0.26, 0.86, R.zemin); F.kutu("mdDuz", 0, ys - 0.24, -0.5, 2 * W + 0.02, 0.26, 0.3, R.tas[3]); for (const s of [-1, 1]) F.kutu("mdDuz", s * (W - 0.07), 0.95, -0.5, 0.14, 1.84, 0.3, R.tas[1]); F.pano("mdKapi", sekilN(dortN(-W + 0.14, W - 0.14, 0.96, 2.78)), -0.44); F.kutu("mdDemir", 0.36, 1.8, -0.42, 0.03, 0.12, 0.05, R.demir);
        F.kutu("mdDuz", 0.3, -0.05, 0.52, 0.86, 0.24, 0.42, R.acik[0]); F.kutu("mdDuz", 0.36, 0.19, 0.44, 0.62, 0.22, 0.34, R.acik[1]);
      } else if (tip === "pencere") {
        const W = 0.4, ys = 3.55, HH = 0.62; dv(F, "mdTas", sekilN(dortN(-h, h, DIP, HG), [kemerDelik(W, HH, 1.35, ys)]), -0.42, 0.42, ton); mukarnas(F, "mdDuz", W, HH, ys, 0.4, { kat: 4, dilim: 5, r: R.tas[2] }); const G = Array.from({ length: 20 }, (_, k) => [0.02 + 0.17 * Math.cos((-k / 20) * PI2), 2.95 + 0.3 * Math.sin((-k / 20) * PI2)]); dv(F, "mdTas", sekilN(dortN(-W, W, 1.3, ys + 0.02), [G]), -0.62, 0.22, kis(ton, 0.9)); F.yuzey("mdCam", sekilN(dortN(-W, W, 2.5, 3.4)), -0.63, 0.3);
        for (const s of [-1, 1]) { cubuk(S, "mdDuz", F.V(s * (W + 0.05), 1.42, 0.0), F.V(s * (W + 0.05), ys, 0.0), 0.05, R.tas[2], 7); F.kutu("mdDuz", s * (W + 0.3), 1.3, 0.02, 0.05, 3.25, 0.05, R.tas[2]); } F.kutu("mdDuz", 0, 4.5, 0.02, 2 * W + 0.65, 0.06, 0.07, R.tas[2]); F.kutu("mdDuz", 0, 1.24, -0.12, 2 * W + 0.5, 0.1, 0.4, R.tas[1]);
      } else if (tip === "nis") { // üstünde istiridye kabuğu bulunan sığ niş
        const W = 0.44; dv(F, "mdTas", sekilN(dortN(-h, h, DIP, HG), [dortN(-W, W, 1.9, 4.55)]), -0.2, 0.2, ton); dv(F, "mdTas", sekilN(dortN(-W, W, 1.9, 4.55)), -0.26, 0.22, kis(ton, 0.95)); F.kutu("mdDuz", 0, 4.86, 0.05, 1.5, 0.09, 0.14, R.tas[2]); F.kutu("mdDuz", 0, 4.78, 0.02, 1.4, 0.08, 0.08, R.tas[1]); { const m = [0, 4.12], Y = S.b("mdDuz"), n = 9, p = (t, q, z) => F.V(m[0] + q * Math.cos(t), m[1] + q * 1.05 * Math.sin(t), z); for (let k = 0; k < n; k++) { const t0 = (k / n) * Math.PI, t1 = ((k + 1) / n) * Math.PI, t = (t0 + t1) / 2, u = [0, 0, 0.3, 0, 0.3, 0.05, 0, 0.05], c = R.acik[0]; Y.dort(p(0, 0, 0.06), p(t0, 0.375, -0.03), p(t, 0.4, 0.09), p(t, 0.4, 0.09), u, kis(c, 0.8)); Y.dort(p(0, 0, 0.06), p(t, 0.4, 0.09), p(t1, 0.375, -0.03), p(t1, 0.375, -0.03), u, c); Y.dort(p(t0, 0.35, -0.05), p(t0, 0.36, -0.05), p(t, 0.4, 0.09), p(t0, 0.375, -0.03), u, kis(c, 0.6)); } F.kutu("mdDuz", 0, 4.03, 0, 0.2, 0.1, 0.12, R.tas[1]); }
      } else dv(F, "mdTas", sekilN(dortN(-h, h, DIP, HG)), -0.4, 0.4, ton);
      // Saçak altı: geçmeli kuşak ve iki silme
      F.dik("mdDuz", -h, h, HG - 1.0, HG - 0.62, 0.012, [0, 0, 2, 0.4], kis(R.tas[1], 0.62)); { const n = 7, q = (2 * h) / n; gecmeKusak(F, -h, h, HG - 0.99, HG - 0.63, 0.012, { nx: n, ny: 1, en: 0.022, r: R.tas[2] }); if (!S.cep) gecmeKusak(F, -h + q / 2, h - q / 2, HG - 0.99, HG - 0.63, 0.012, { nx: n - 1, ny: 1, en: 0.016, kal: 0.02, r: R.tas[0] }); } F.kutu("mdDuz", 0, HG - 1.05, 0.015, 2 * h + 0.02, 0.05, 0.05, R.tas[1]); F.kutu("mdDuz", 0, HG - 0.62, 0.015, 2 * h + 0.02, 0.05, 0.05, R.tas[1]); F.kutu("mdDuz", 0, HG - 0.26, 0.05, 2 * h + 0.06, 0.12, 0.12, R.tas[1]); F.kutu("mdDuz", 0, HG - 0.14, 0.09, 2 * h + 0.12, 0.14, 0.22, R.tas[3]);
      akinti(F, "mdEski", -h, h, HG - 0.3, 1.5); nem(F, "mdEski", -h, h, i > 3 && i < 9 ? -2.8 : 0, 1.3);
    });
    const D = cokg(C, AP + 0.26, 12, T0); S.silme("mdDuz", D, g + HG - 0.02, 0.1, 0.02, R.kulah[1]); kulah(S, "mdKulah", C, { n: 12, t0: T0, ap: AP + 0.3, y: g + HG + 0.08, H: HK, kat: 20, kavis: 0.035, r: kis(B, 0.86), rnd: r }); S.torna("mdDuz", C, [[0.13, g + HG + HK - 0.12], [0.1, g + HG + HK + 0.12], [0.01, g + HG + HK + 0.24]], 8, R.kulah[0]);
    // Güneybatı dibindeki alçak taş çıkıntı
    { const u = [Math.cos(158 * D2), Math.sin(158 * D2)], n = [Math.cos(248 * D2), Math.sin(248 * D2)], m = [n[0] * 5.0 - u[0] * 0.4, n[1] * 5.0 - u[1] * 0.4], p = ccw([[-1.7, -1.3], [1.7, -1.3], [1.7, 1.3], [-1.7, 1.3]].map(([a, b]) => [m[0] + u[0] * a + n[0] * b, m[1] + u[1] * a + n[1] * b])); p.forEach((a, i) => { const F = F_(a, p[(i + 1) % 4]); dv(F, "mdTas", sekilN(dortN(-F.l / 2, F.l / 2, -4.8, -1.35)), -0.3, 0.3); F.kutu("mdDuz", 0, -1.35, -0.1, F.l + 0.2, 0.14, 0.36, R.tas[1]); }); S.b("mdDuz").duz(p, null, g - 1.24, R.zemin, 0.5); }
  }

  /* ================= Mescit ve aradaki bağ ================= */
  function mescit() {
    const P = ccw(MES), H = 4.5; P.forEach((a, i) => { const b = P[(i + 1) % 4], F = F_(a, b), h = F.l / 2, gd = uz(F.o || [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], Q(-7.7, 10.3)) < 0.5, dogu = uz([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], Q(-0.8, 13.7)) < 0.5, L = gd ? [0] : dogu ? [-4.4, 0, 4.4] : []; dv(F, "mdKoyu", sekilN(dortN(-h, h, gd || dogu ? -6.4 : -4.6, H), L.map((x) => dortN(x - 0.36, x + 0.36, 0.9, 2.2))), -0.7, 0.7);
      for (const x of L) { F.yuzey("mdCam", sekilN(dortN(x - 0.36, x + 0.36, 0.9, 2.2)), -0.4, 0.3); for (let k = 1; k < 4; k++) F.kutu("mdDemir", x - 0.36 + k * 0.18, 0.9, -0.16, 0.022, 1.3, 0.022, R.demir); for (let k = 1; k < 5; k++) F.kutu("mdDemir", x, 0.9 + k * 0.26, -0.16, 0.72, 0.022, 0.022, R.demir); F.kutu("mdDuz", x, 2.2, 0, 1.0, 0.22, 0.1, R.tas[2]); }
      F.kutu("mdDuz", 0, H - 0.14, 0.03, 2 * h + 0.16, 0.2, 0.2, R.tas[1]); F.kutu("mdDuz", 0, H + 0.06, -0.24, 2 * h + 0.1, 0.16, 0.62, R.tas[3]); akinti(F, "mdEski", -h, h, H, 1.5); nem(F, "mdEski", -h, h, gd || dogu ? -3 : 0, 1.4); });
    S.b("mdDuz").duz(P, null, g + H + 0.04, R.beton, 0.4); S.kutu("mdTas", Q(-3.6, 9.4), d1, g + H, 0.6, 0.6, 1.5, B, UV); S.kutu("mdDuz", Q(-3.6, 9.4), d1, g + H + 1.5, 0.74, 0.74, 0.12, R.tas[3]);
    // Aradaki duvar: kapı, sarı levha, sayaç kutusu
    const a = Q(2.3, 7.0), b = Q(2.3, 3.5), F = F_(a, b), h = F.l / 2, k0 = 0.12; dv(F, "mdKoyu", sekilN(dortN(-h, h, -4, 4.1), [dortN(k0 - 0.56, k0 + 0.56, -0.02, 2.12)]), -0.6, 0.6); F.kutu("mdDuz", 0, 4.1, -0.3, 2 * h, 0.14, 0.72, R.tas[1]); S.b("mdDuz").duz(ccw([Q(-5, 3.7), Q(2.2, 3.7), Q(2.2, 7), Q(-5, 7)]), null, g + 4.0, R.beton, 0.4); { const G = F_(Q(-5, 3.4), Q(-5, 7)); dv(G, "mdKoyu", sekilN(dortN(-G.l / 2, G.l / 2, -4.6, 4.1)), -0.5, 0.5); }
    F.pano("mdKapi", sekilN(dortN(k0 - 0.48, k0 + 0.48, 0, 2.04)), -0.2); for (const s of [-1, 1]) F.kutu("mdBoya", k0 + s * 0.52, 0, -0.14, 0.1, 2.12, 0.14, R.ahsap); F.kutu("mdBoya", k0, 2.03, -0.14, 1.14, 0.1, 0.14, R.ahsap); F.kutu("mdDemir", k0 - 0.36, 1.0, -0.15, 0.03, 0.14, 0.06, R.demir); F.pano("mdLevha", sekilN(dortN(k0 - 0.24, k0 + 0.24, 2.24, 2.52)), 0.02); F.kutu("mdBoya", k0 + 0.82, 2.16, 0.07, 0.34, 0.4, 0.14, R.ak); F.kutu("mdBoya", k0, 2.66, 0.05, 0.22, 0.36, 0.1, R.ak); akinti(F, "mdEski", -h, h, 4.1, 1.2);
  }

  /* ================= Kıyı ================= */
  function kiyi() {
    dere(S, YOL, SU, r, { tas: S.cep ? 70 : 220 });
    for (let i = 1; i < DUV.length; i++) { const a = DUV[i - 1], b = DUV[i], F = F_(a, b), h = F.l / 2, y = duvUst + (i === 1 ? 0 : 0.1); dv(F, "mdKoyu", sekilN(dortN(-h - 0.05, h + 0.05, -7.2, y)), -0.6, 0.6); F.kutu("mdDuz", 0, y, -0.3, 2 * h + 0.1, 0.16, 0.72, R.zemin); nem(F, "mdEski", -h, h, -6.2, 1.8); akinti(F, "mdEski", -h, h, y, 1.3); }
    // Karşı kıyının beton duvarı ve derenin doğuda girdiği kapalı geçit
    for (let i = 1; i < YOL.length; i++) { const a = YOL[i - 1], b = YOL[i], q = (p, n) => [p[0] + n[0] * (p[2] + 0.1), p[1] + n[1] * (p[2] + 0.1)], l = uz(a, b), n = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l], F = F_(q(b, n), q(a, n)), t = S.h(...q([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 5.5], n)) - g, hu = Math.max(-3, t) + 0.5; dv(F, i % 3 ? "mdMoloz" : "mdDuz", sekilN(dortN(-F.l / 2 - 0.5, F.l / 2 + 0.5, -7.2, hu)), -0.5, 0.5, i % 3 ? B : R.beton); F.kutu("mdDuz", 0, hu, -0.25, F.l + 1, 0.14, 0.6, R.beton); nem(F, "mdEski", -F.l / 2, F.l / 2, -6.2, 2); }
    { const F = F_([23.6, -19.4], [23.6, -11.8]); dv(F, "mdMoloz", sekilN(dortN(-F.l / 2, F.l / 2, -7.2, 0.7), [kemerDelik(2.2, 1.5, -7.1, -4.4)]), -0.8, 0.8); F.yuzey("mdDemir", sekilN(dortN(-2.4, 2.4, -7.2, -2.6)), -0.79, 1, renk("#0c0c0b")); }
    { // batıdaki köprünün dereye bakan yüzü: kaldırım kenarında taş korkuluk, altta kemer ağzı
      const F = F_([-25.9, 1.6], [-33.8, -7.5]); dv(F, "mdKoyu", sekilN(dortN(-F.l / 2 - 2, F.l / 2 + 2, -7.2, 0.95), [kemerDelik(3.3, 2.6, -7.1, -4.3)]), -0.5, 0.5); F.yuzey("mdDemir", sekilN(dortN(-3.5, 3.5, -7.2, -1.6)), -0.49, 1, renk("#0c0c0b")); F.kutu("mdDuz", 0, 0.95, -0.25, F.l + 4, 0.14, 0.66, R.zemin); }
  }
  function yolda() { // kaldırım kenarı ile yamaç arasındaki bordür
    const L = [[-9.4, 6.6], [-5.2, 3.2]], F = F_(L[0], L[1]); F.kutu("mdDuz", 0, -0.3, 0, F.l, 0.42, 0.18, R.zemin);
  }
  function ot() {
    const AT = yaprakAt(S, "mdYap", r, ["#7d8a4c", "#66783c", "#95935c", "#a89a63", "#5a6e38"].map((c) => renk(c))), KU = yaprakAt(S, "mdYap", r, ["#b09c66", "#a48f5c", "#8f8a55"].map((c) => renk(c))), cep = S.cep; for (let i = 0; i < (cep ? 90 : 420); i++) { const x = -34 + r() * 37, y = -17 + r() * 22, e = dereye(x, y); if (yoldan(x, y) < 8 || e < 0.3 || e > 11 || !kuzeyi(x, y) || Math.hypot(x, y) < 5 || (x > -3.6 && y > -13.4 && y < -6 && r() < 0.6)) continue; const b = r() < 0.42; obek(b ? AT : KU, r, [x, y], S.h(x, y) - 0.05, b ? 0.35 + r() * 0.6 : 0.18 + r() * 0.26, b ? 0.4 + r() * 0.55 : 0.2 + r() * 0.25, cep ? 16 : b ? 60 : 24); }
    // Duvar derzlerindeki ve külahtaki yabani otlar
    for (let i = 0; i < (cep ? 14 : 44); i++) { const f = (r() * 12) | 0, t = T0 + f * 30 * D2, q = (r() - 0.5) * 1.8, h = 3.6 + r() ** 0.6 * 2.6, p = [Math.cos(t) * (AP + 0.05) - Math.sin(t) * q, Math.sin(t) * (AP + 0.05) + Math.cos(t) * q]; obek(AT, r, p, g + h, 0.07 + r() * 0.09, 0.08 + r() * 0.1, 12); } for (let i = 0; i < 9; i++) { const t = r() * PI2, k = 0.06 + r() * 0.4, q = (AP + 0.3) * (1 - k); obek(AT, r, [q * Math.cos(t), q * Math.sin(t)], g + HG + HK * k, 0.1 + r() * 0.12, 0.14 + r() * 0.16, 16); }
    for (let i = 0; i < (cep ? 10 : 34); i++) { const j = 1 + ((r() * (DUV.length - 1)) | 0), k = r(), a = DUV[j - 1], b = DUV[j]; obek(AT, r, [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k - 0.08], g + duvUst - r() * 2.0, 0.16 + r() * 0.2, 0.2 + r() * 0.2, 20); }
  }
  return o;
}
