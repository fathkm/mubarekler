// VEYSEL KARANÎ KÜLLİYESİ (Baykan, Siirt): 2025'te yenilenen kubbeli türbe, yanındaki yeni cami, şadırvan ve meydan
// Dayanak: OSM bina sınırları ve minare yerleri; Wikimedia Commons fotoğrafları (2026 cami ve şadırvan, CC BY-SA 4.0; 2016 eski külliye, CC BY-SA 4.0); KÜRE Ansiklopedi ve Kültür Portalı'ndaki yapı tarifi.
// Yenilenen türbenin serbest lisanslı fotoğrafı bulunamadı: planı OSM'den, düzeni (iki kapı, çini, kalem işi, ahşap sanduka, sütunlu köşk) yazılı tariften; ölçü ve bezeme ayrıntıları tahmindir.
import { cevre30 } from "./bulut-d-cevre30.js";
import * as THREE from "three";
import { renk, B, ccw, cokgenP, icinde } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { yum, yuz, sekilN, dortN, kemerN, cokTorna } from "./bursa-ortak.js";
import { kem, kemerTas, kursunKubbe, demirAg } from "./battal-gazi-ortak.js";
import { vkMalzeme } from "./veysel-karani-doku.js";
import { veyselIc, veyselCanli } from "./veysel-karani-ic.js";

const PI = Math.PI, DR = PI / 180;
export const VK = { A: 7.85, B: 8.5, KAL: 0.85, C: [1.75, -0.7], E: [0.984, 0.178], KAPI: 3.6, KAT: 0.15, HD: 5.4, TAV: 5.25, KS: 7.4 };
export const PEN = { w: 0.55, y0: 1.15, y1: 2.75, h: 0.6 }, KP = { w: 0.8, y0: 0.15, y1: 2.15, h: 0.7 };
const KREM = renk("#efe5d2"), KREM2 = renk("#e2d5bd"), BEYAZ = renk("#f2ece0"), CINKO = renk("#c9ccce"), KIRMIZI = renk("#7c2f2a"), YSL = renk("#1a6340"), YSK = renk("#237a4e"), KOYU = renk("#23282a");

export function veyselKarani(S) {
  const { A, B: Bn, KAL, C, E, KAPI, KAT } = VK, N = [-E[1], E[0]], T = (a, b) => [C[0] + E[0] * a + N[0] * b, C[1] + E[1] * a + N[1] * b], ab = (x, y) => { const p = x - C[0], q = y - C[1]; return [p * E[0] + q * E[1], p * N[0] + q * N[1]]; };
  const G = S.ham(...C) + 0.05, t = (a, b, h) => [...T(a, b), G + h], e = [0.994, -0.108], n = [0.108, 0.994], M = (a, b) => [a * e[0] + b * n[0], a * e[1] + b * n[1]], SD = [-9, 50], z = (x, y, h = 1.7) => [x, y, S.h(x, y) + h];
  const TP = ccw([T(-A, -Bn), T(A, -Bn), T(A, Bn), T(-A, Bn)]), CP = ccw([[11.9, 10.7], [16.9, 10.1], [15.3, -4.8], [36.5, -7.1], [38.3, 9.1], [40.5, 8.9], [42.2, 24.9], [17.1, 27.7], [16.1, 18.6], [12.8, 19]]), EK = [[[-46.2, 33.2], [-45.4, 22.1], [-30.4, 23.1], [-31.2, 34.2]], [[-27.9, 36], [-26.8, 26.3], [-15.9, 27.5], [-17, 37.2]], [[-37.6, 58], [-28.4, 59.4], [-15.1, 62.7], [-13.4, 82.9], [-15.5, 85.3], [-21.2, 88.6], [-30.2, 92.4], [-34.9, 91.8]]].map(ccw), MIN = [[14.1, -2.2], [13.8, 20.7], [39.8, 16.6], [38.2, -4.9]];
  S.v = { ...S.v, minare: S.v.minare.filter((q) => !MIN.some((m) => Math.hypot(m[0] - q[0], m[1] - q[1]) < 3)) };
  const meydan = [[-30, 58], [-34, 40], [-29, 14], [-12, 9], [-10, -13], [12, -11], [40, -11], [48, 28], [44, 72], [10, 80], [-13, 82]], mez = [[-24.3, 4], [-22.5, -35.7], [26.5, -32.5], [28.5, -25.2], [31, -13], [14, -14], [-6.5, -14.5], [-11, 4]], bah = [[[-27, 55.5], [-17, 56.5], [-16.4, 44], [-27.5, 43]], [[4, 57], [22, 56], [21, 41], [3, 42]], [[-24, 20], [-14.5, 20], [-13.5, 11], [-22, 14.5]]];
  const yer = (x, y, h) => { const u = Math.max(-34 - x, x - 50, -18 - y, y - 78, 0); return G + (h - G) * yum(0, 34, u); };
  const serbest = (x, y) => { const [a, b] = ab(x, y); if (Math.abs(a) > A + 0.35 || Math.abs(b) > Bn + 0.35) return Math.hypot(x - SD[0], y - SD[1]) < 1.6 ? false : undefined; if (Math.abs(Math.abs(a) - KAPI) < 0.42 && b > 6.6) return true; if (Math.abs(a) < 6.45 && Math.abs(b) < 7.1) return !(Math.abs(a) < 2.75 && Math.abs(b) < 2.05); return false; };
  const o = {
    merkez: C, T, t, G, yari: 40, on: N, serbest, icKat: G + KAT, icMerkez: C, tepe: 14.6, yer, sil: (b) => EK.some((p) => icinde(p, ...b.m)) || (b.tur === "turbe" || b.tur === "cami") && Math.hypot(b.m[0] - 14, b.m[1] - 6) < 30,
    dolu: [TP, CP, ...EK, cokgenP(SD, 1.6, 12)], alan: [["mezarlik", mez], ["mermerZ", meydan], ...bah.map((p) => ["cim", p])], yama: { m: [-2, 24], y: 26 },
    agac: [["cinar", -8.2, 30.5, 0.62], ["cam", -17.4, 14.8, 0.8], ["cinar", -22, 52, 0.75], ["cam", -24.5, 46, 0.85], ["cinar", 9, 50, 0.7], ["cinar", 17, 47, 0.65], ["cam", -13, -17, 0.9], ["cinar", -3, -19, 0.9], ["cinar", 8, -18, 0.85], ["cam", 19, -19, 1], ["servi", -17, -6, 0.8], ["cinar", -19, -13, 0.8]],
    vakit: "ogle", bakis: { u: [-0.36, 0.93], e: 0.1, d: 27 }, yuru: [...T(-9, 26), ...T(-KAPI, Bn)], icMalzeme: vkMalzeme, icCanli: (K, sahne) => veyselCanli(o, S, K, sahne)
  };
  o.ziyaret = () => [
    { yol: [z(6, 76, 2), z(2.4, 62, 1.8)], bak: [6, 14, G + 7.5], ad: "Veysel Karanî Külliyesi", yazi: "Baykan'ın Veysel Karani beldesindeki külliye türbe, cami, şadırvan ve geniş bir meydandan oluşur. Her yıl mayıs ortasında burada anma töreni düzenlenir." },
    { yol: [z(-5, 62), z(-15.2, 56.5), z(-14.2, 46)], bak: [8, 28, G + 7], ad: "Şadırvan ve yeni cami", yazi: "Meydandaki kubbeli şadırvan sekiz sütunludur. Yanından bakınca yeşil kubbeli, dört minareli yeni cami görünür. Bu cami, türbenin yanındaki eski caminin yerini almıştır." },
    { yol: [z(-11.5, 38), z(...T(-6.5, 21))], bak: t(0, Bn, 4.6), ad: "Yenilenen türbe", yazi: "1901'de yapılan türbe rutubet yüzünden 1967'de yıkılıp yeniden kuruldu. O bina da 2025'te yıkıldı ve bugünkü türbe eski çizgileri korunarak yapıldı. Kuzey cephesinde iki kapı vardır." },
    { yol: [z(...T(-KAPI, 12)), t(-KAPI, 9, 1.8), t(-KAPI, 6.2, 1.85), t(-3.5, 4.4, 1.85)], bak: t(0, 0, 1.25), ad: "Sandukanın önünde", yazi: "Bitki motifleriyle oyulmuş ahşap sanduka, sütunların taşıdığı bir köşkün altındadır. Burada edeple durulur, sessizce Fâtiha okunur." },
    { yol: [t(-4.6, 3.2, 1.85), t(-5.2, 0.4, 1.85)], bak: t(1.4, 0, 8.2), ad: "Çini ve kubbe", yazi: "Kaynaklar, duvarların pencerelerin üst hizasına kadar çiniyle kaplı olduğunu, yukarısının ve kubbenin kalem işi bitki motifleriyle bezendiğini anlatır." },
    { yol: [t(-4.6, -3.2, 1.85), t(-1.5, -4.8, 1.85)], bak: t(0, 0, 1.4), ad: "Makam mı, kabir mi", yazi: "Veysel Karanî'nin Yemenli olduğu ve 657'de Sıffîn'de vefat ettiği nakledilir. Adına birçok yerde türbe vardır. Kaynaklar Baykan'daki türbeyi makam, yani hatıra mekânı sayar; asıl kabrin yeri kesin değildir; Sıffîn yakını ve Yemen anılır." },
    { yol: [t(3.2, -4.6, 1.85), t(5, 0, 1.85), t(KAPI, 6.1, 1.85)], bak: t(KAPI, Bn, 1.75), ad: "Eski bir ziyaret yeri", yazi: "10. yüzyıl coğrafyacısı Makdisî ile Nâsır-ı Hüsrev burada bir mescitten söz eder. Matrakçı Nasuh 1534'te burayı resmetmiş, Evliya Çelebi de \"Mescid-i Üveys-i Karanî\" diye anmıştır." },
    { yol: [t(KAPI, 9.2, 1.8), z(...T(2, 14)), z(...T(-9, 13.5)), z(...T(-11.5, 5))], bak: t(-9, -14, 1.2), ad: "Mezarlık", yazi: "Türbenin güneyinde ağaçlık bir mezarlık uzanır. Türbedar Seyyid Muhammed Efendi'nin kabri ise türbenin girişinin yanındadır." }
  ];
  o.insan = () => [[...T(1.1, 3.0), G + KAT, C, "dua", "amca", 1], [...T(2.6, 3.4), G + KAT, C, "dua", "hanim", 1], [...T(4.2, -1.4), G + KAT, C, "bagli", "genc", 1], [-13.2, 51.5, G, SD, "bagli", "amca"], [...T(-1.2, 12.4), G, T(0, 8), "bagli", "hanim"], [...T(-0.3, 12.9), G, T(0, 8), "bagli", "genc"]];
  o.yap = () => { turbe(); turbedar(); cami(); MIN.forEach(minare); sadirvan(); ekler(); cevre(); veyselIc(S, o); S.lambaNok.push(t(-5.8, 9.4, 3.4), t(5.8, 9.4, 3.4)); };

  /* ================= Türbe ================= */
  function turbe() {
    const P = [T(-A, -Bn), T(A, -Bn), T(A, Bn), T(-A, Bn)];
    for (let i = 0; i < 4; i++) {
      const F = yuz(S, P[i], P[(i + 1) % 4], G), h = F.l / 2, kz = i === 2, D = [], uc = i % 2 ? 0.02 : 0;
      for (const x of kz ? [0] : [-4.3, 0, 4.3]) D.push({ ...PEN, x }); if (kz) for (const x of [-KAPI, KAPI]) D.push({ ...KP, x, kapi: 1 });
      F.sek("vkTas", sekilN(dortN(-h + uc, h - uc, -0.6, VK.HD), D.map((d) => kem(d.w, d.kapi ? -0.01 : d.y0, d.y1, d.h, 16, d.x).reverse())), -KAL, KAL, KREM);
      F.kutu("vkTas2", 0, -0.6, 0.06, F.l + 0.24, 1.0, 0.12, KREM2); F.kutu("vkTas2", 0, 0.4, 0.04, F.l + 0.16, 0.08, 0.08, BEYAZ);
      if (kz) for (const x of [-KAPI, KAPI]) F.kutu("vkTas2", x, -0.6, 0.075, 2 * KP.w + 0.05, 0.62, 0.17, KREM2);
      for (const d of D) {
        kemerTas(F, "vkTas2", d.w, d.h, d.y1, d.x, 0.24, 11, 0, 0.05, (q) => (q % 2 ? renk("#d8c49c") : KREM)); for (const s of [-1, 1]) F.kutu("vkTas2", d.x + s * (d.w + 0.12), d.y0, 0.025, 0.24, d.y1 - d.y0, 0.05, BEYAZ);
        // oyma taş çerçeve
        const W = d.w + 0.46, u = d.y1 + d.h + 0.52, a0 = d.kapi ? 0.48 : d.y0 - 0.12; F.serit("vkFriz", [[d.x + W, a0], [d.x + W, u], [d.x - W, u], [d.x - W, a0]], 0.2, 0.03, { kapali: false, oran: 4, r: KREM });
        if (!d.kapi) { F.kutu("vkTas2", d.x, d.y0 - 0.12, 0.06, 2 * d.w + 0.7, 0.12, 0.16, BEYAZ); F.yuzey("vkCam", sekilN(kem(d.w, d.y0, d.y1, d.h, 14, d.x)), -0.42, 0.25); demirAg(S, F, d.x - d.w, d.x + d.w, d.y0, d.y1 + 0.02, -0.14, { ara: 0.18, r: 0.011 }); }
        else { for (const s of [-1, 1]) { const m = F.at(d.x + s * (d.w + 0.03), -KAL - 0.37); S.kutu("vkAhsap", m, F.n, G + KAT, 0.72, 0.055, 2.0, B, 1); for (const y of [0.25, 1.2]) S.kutu("vkOymaKapi", m, F.n, G + y, 0.52, 0.07, 0.8, B, 1); } F.kutu("vkTas2", d.x, -0.02, -KAL / 2, 2 * d.w, 0.17, KAL, BEYAZ); F.kutu("vkTas2", d.x, -0.6, 0.36, 2 * d.w + 0.5, 0.68, 0.72, KREM2); }
      }
      // köşe payeleri, oyma friz
      for (const s of [-1, 1]) F.kutu("vkTas2", s * (h - 0.3), 0.48, 0.03, 0.6, 3.98, 0.07, KREM);
      F.serit("vkFriz", [[-h - 0.05, 4.46], [h + 0.05, 4.46]], 0.5, 0.075, { kapali: false, oran: 4, r: KREM }); F.kutu("vkTas2", 0, 4.4, 0.02, F.l + 0.08, 0.6, 0.1, KREM2);
    }
    const p = ccw(P); [[5.02, 0.1, 0.1], [5.12, 0.12, 0.2], [5.24, 0.16, 0.3]].forEach(([y, h, d]) => S.silme("vkTas2", p, G + y, h, d, BEYAZ)); [[5.4, 0.2, 0.42], [5.6, 0.18, 0.28], [5.78, 0.16, 0.12]].forEach(([y, h, d]) => S.silme("vkCinko", p, G + y, h, d, CINKO));
    { const R = 6.5 / Math.cos(PI / 8), dl = Array.from({ length: 8 }, (_, i) => [R * Math.cos(PI / 8 + (i * PI) / 4), R * Math.sin(PI / 8 + (i * PI) / 4)]).reverse(), mt = new THREE.Matrix4().makeBasis(new THREE.Vector3(E[0], 0, -E[1]), new THREE.Vector3(-E[1], 0, -E[0]), new THREE.Vector3(0, 1, 0)).setPosition(C[0], G + 5.86, -C[1]); S.b("vkCinko").geo(new THREE.ShapeGeometry(sekilN(dortN(-A, A, -Bn, Bn), [dl])), mt, CINKO, 0.25); } // ortası kubbeye açık
    const fz = Math.atan2(E[1], E[0]) + PI / 8, K8 = 1 / Math.cos(PI / 8); cokTorna(S, "vkTas", C, [[6.62 * K8, G + 5.8], [6.62 * K8, G + 7.35]], 8, fz, KREM); cokTorna(S, "vkTas2", C, [[6.62 * K8, G + 7.3], [6.74 * K8, G + 7.34], [6.74 * K8, G + 7.42], [6.86 * K8, G + 7.48], [6.86 * K8, G + 7.58], [6.3 * K8, G + 7.68]], 8, fz, BEYAZ);
    const O = cokgenP(C, 6.62 * K8, 8, fz); for (let i = 0; i < 8; i++) { const F = yuz(S, O[i], O[(i + 1) % 8], G); F.kutu("vkTas2", 0, 5.86, 0.02, F.l + 0.05, 0.14, 0.08, KREM2); F.yuzey("vkCam", sekilN(kem(0.42, 6.12, 6.62, 0.42, 12)), 0.025, 0.25); kemerTas(F, "vkTas2", 0.42, 0.42, 6.62, 0, 0.15, 9, 0.02, 0.04, () => BEYAZ); for (const s of [-1, 1]) F.kutu("vkTas2", s * 0.495, 6.12, 0.04, 0.15, 0.5, 0.05, BEYAZ); for (const s of [-1, 1]) F.kutu("vkTas2", s * (F.l / 2 - 0.12), 5.9, 0.02, 0.24, 1.44, 0.07, KREM); }
    kursunKubbe(S, C, G + 7.66, 6.42, 5.6, 32, { alem: 0.75 });
  }
  function turbedar() { // girişin batı yanında, sade taş mezar
    const c = T(-6.6, 10.1), y = G; S.kutu("vkTas2", c, E, y - 0.1, 2.1, 0.95, 0.38, BEYAZ, 0.9); S.kutu("vkToprak", c, E, y + 0.27, 1.86, 0.7, 0.03, renk("#6d5a43")); for (const [a, h, w] of [[-1, 1.15, 0.44], [1, 0.72, 0.36]]) { const q = [c[0] + E[0] * a, c[1] + E[1] * a], F = yuz(S, [q[0] + N[0] * 0.3, q[1] + N[1] * 0.3], [q[0] - N[0] * 0.3, q[1] - N[1] * 0.3], y); F.sek("vkTas2", sekilN(kem(w / 2, 0.2, 0.2 + h - 0.3, 0.3, 12)), -0.05, 0.1, BEYAZ); }
  }
  /* ================= Yeni cami ================= */
  function cami() {
    const TK = "vkKaplama", K = CP.map((q, i) => [q, CP[(i + 1) % CP.length]]), H = 8;
    K.forEach(([a, b]) => {
      const F = yuz(S, a, b, G), h = F.l / 2, kuzey = F.n[1] > 0.9 && F.l > 20, sayi = Math.max(1, Math.round(F.l / 3.6)), D = [];
      if (F.l > 4.5) for (let k = 0; k < sayi; k++) { const x = -h + ((k + 0.5) * F.l) / sayi; D.push(kuzey ? { x, w: 1.35, y0: -0.01, y1: 3.4, h: 1.3 } : { x, w: 0.62, y0: 1.5, y1: 4.5, h: 0.65 }); }
      F.sek(TK, sekilN(dortN(-h, h, -0.8, H), D.map((d) => kem(d.w, d.y0, d.y1, d.h, 14, d.x).reverse())), -0.55, 0.55, KREM); F.kutu("vkTas2", 0, -0.8, 0.05, F.l + 0.2, 1.3, 0.1, KREM2, 1);
      if (kuzey) for (const d of D) F.kutu("vkTas2", d.x, -0.8, 0.06, 2 * d.w, 1.32, 0.14, KREM2);
      for (const d of D) { kemerTas(F, "vkTas2", d.w, d.h, d.y1, d.x, 0.2, 11, 0, 0.05, () => BEYAZ); if (!kuzey) { F.yuzey("vkCam", sekilN(kem(d.w, d.y0, d.y1, d.h, 12, d.x)), -0.3, 0.25); for (const y of [2.4, 3.4, 4.4]) cubuk(S, "vkTas2", F.V(d.x - d.w, y, -0.26), F.V(d.x + d.w, y, -0.26), 0.03, BEYAZ, 4); cubuk(S, "vkTas2", F.V(d.x, d.y0, -0.26), F.V(d.x, d.y1 + d.h, -0.26), 0.03, BEYAZ, 4); } }
      if (kuzey) for (let k = 0; k <= sayi; k++) { const q = F.at(-h + (k * F.l) / sayi, 0.05); S.torna("vkTas2", q, [[0.34, G + 0.5], [0.34, G + 0.7], [0.25, G + 0.8], [0.24, G + 3.1], [0.36, G + 3.4], [0.36, G + 3.5]], 16, BEYAZ); }
      F.serit("vkFriz", [[-h, 6.9], [h, 6.9]], 0.55, 0.03, { kapali: false, oran: 4, r: KREM });
    });
    // son cemaat yerinin arka duvarı ve kapısı
    { const F = yuz(S, M(38.4, 21.4), M(15.2, 21.4), G); F.dik("vkKaplama", -F.l / 2, F.l / 2, 0, H, 0, [0, 0, F.l / 4, 2], KREM); F.kutu("vkTas2", 0, 0, 0.12, 4.2, 5.6, 0.24, BEYAZ); F.serit("vkFriz", [[1.95, 0.1], [1.95, 5.4], [-1.95, 5.4], [-1.95, 0.1]], 0.4, 0.26, { kapali: false, oran: 4, r: KREM }); F.pano("vkOyma", sekilN(kem(1.05, 0.02, 2.7, 1)), 0.27); for (const x of [-8, -5, 5, 8]) F.yuzey("vkCam", sekilN(kem(0.6, 1.2, 3, 0.6, 12, x)), 0.02, 0.25); }
    [[8, 0.12, 0.22, BEYAZ], [8.12, 0.1, 0.32, KIRMIZI]].forEach(([y, h, d, r]) => S.silme(r === KIRMIZI ? "vkDuz" : "vkTas2", CP, G + y, h, d, r)); S.b("vkCinko").duz(CP, null, G + 8.2, CINKO);
    // yükseltilmiş orta gövde
    const c0 = [25.3, 8.6], CM = M(...c0), q = 6.25, BL = ccw([[-q, -q], [q, -q], [q, q], [-q, q]].map(([a, b]) => M(c0[0] + a, c0[1] + b))); BL.forEach((a, i) => { const F = yuz(S, a, BL[(i + 1) % 4], G); F.dik("vkKaplama", -q, q, 8.1, 12.55, 0, [0, 0, 3.1, 1.1], KREM); for (const x of [-4.4, -2.2, 0, 2.2, 4.4]) F.kutu("vkTas2", x, 11.3, 0.02, 1.9, 0.9, 0.05, BEYAZ); }); S.silme("vkTas2", BL, G + 12.5, 0.14, 0.16, BEYAZ); S.silme("vkDuz", BL, G + 12.64, 0.12, 0.26, KIRMIZI); S.b("vkCinko").duz(BL, null, G + 12.72, CINKO);
    // yeşil madenî kubbe: pencereli kasnak, iki kemerli kuşak, dikişli kubbe
    const k = (L) => L.map(([a, h]) => [a, G + h]), w = (f, r, h) => [CM[0] + Math.cos(f) * r, CM[1] + Math.sin(f) * r, G + h]; S.torna("vkYesil", CM, k([[6.16, 12.7], [6.16, 12.95], [6.05, 13], [6.05, 14.15], [6.12, 14.2], [6.12, 14.28], [5.78, 14.34], [5.74, 15.45], [5.8, 15.5], [5.52, 15.6], [5.48, 16.2]]), 64, YSL, 10); S.torna("vkYesil", CM, k(Array.from({ length: 19 }, (_, i) => { const a = (i / 18) * PI * 0.5; return [Math.max(0.02, 5.42 * Math.cos(a) ** 0.94), 16.2 + 5.95 * Math.sin(a)]; })), 64, YSL, 10);
    for (let i = 0; i < 40; i++) { const f = (i / 40) * 2 * PI; for (let j = 0; j < 8; j++) { const P = (u) => { const a = u * PI * 0.5; return w(f, 5.44 * Math.cos(a) ** 0.94, 16.2 + 5.97 * Math.sin(a)); }; cubuk(S, "vkYesil", P(j / 8.3), P((j + 1) / 8.3), 0.035, YSK, 4); } }
    for (const [r, y0, y1, m, wa] of [[5.79, 14.36, 15.1, 40, 0.34], [5.55, 15.55, 15.95, 44, 0.28]]) for (let i = 0; i < m; i++) { const f = (i / m) * 2 * PI, u = [Math.cos(f), Math.sin(f)], F = yuz(S, [CM[0] + u[0] * r + u[1] * 0.5, CM[1] + u[1] * r - u[0] * 0.5], [CM[0] + u[0] * r - u[1] * 0.5, CM[1] + u[1] * r + u[0] * 0.5], G), L = [[-wa, y0], ...kemerN(wa, wa * 1.1, y1 - wa, 8), [wa, y0]]; for (let j = 1; j < L.length; j++) cubuk(S, "vkYesil", F.V(...L[j - 1]), F.V(...L[j]), 0.028, YSK, 4); }
    for (let i = 0; i < 16; i++) { const f = ((i + 0.5) / 16) * 2 * PI, u = [Math.cos(f), Math.sin(f)], F = yuz(S, [CM[0] + u[0] * 6.07 + u[1] * 0.5, CM[1] + u[1] * 6.07 - u[0] * 0.5], [CM[0] + u[0] * 6.07 - u[1] * 0.5, CM[1] + u[1] * 6.07 + u[0] * 0.5], G); F.sek("vkTas2", sekilN(kem(0.36, 13.1, 13.65, 0.36, 10)), -0.1, 0.12, BEYAZ); F.pano("vkKafes", sekilN(kem(0.27, 13.17, 13.65, 0.28, 10)), 0.03); }
    S.alem(CM, G + 22.1, 0.75);
    // basık çinko kubbeler ve kuzeydeki külahlı sıra
    const bas = (m, r, h, y) => { S.torna("vkTas2", m, k([[r + 0.05, 8.1], [r + 0.05, y]]), 32, KREM); S.torna("vkCinko", m, k([[r + 0.2, y], [r + 0.2, y + 0.08], ...Array.from({ length: 9 }, (_, i) => [Math.max(0.02, r * Math.cos((i / 8) * PI * 0.5)), y + 0.08 + h * Math.sin((i / 8) * PI * 0.5)])]), 32, CINKO, 4); for (let i = 0; i < 20; i++) { const f = (i / 20) * 2 * PI; for (let j = 0; j < 4; j++) { const P = (u) => [m[0] + Math.cos(f) * r * Math.cos(u * 1.45), m[1] + Math.sin(f) * r * Math.cos(u * 1.45), G + y + 0.1 + h * Math.sin(u * 1.45)]; cubuk(S, "vkCinko", P(j / 4), P((j + 1) / 4), 0.025, BEYAZ, 4); } } };
    for (const [a, b] of [[0, 8.6], [0, -7.4], [-7.4, 0], [7.4, 0]]) bas(M(c0[0] + a, c0[1] + b), 3.3, 1.9, 9.3); for (const [a, b] of [[-7.6, 7.6], [7.6, 7.6], [-7.6, -7.6], [7.6, -7.6]]) bas(M(c0[0] + a, c0[1] + b), 1.9, 1.2, 8.9);
    for (let i = 0; i < 7; i++) { const m = M(16.4 + i * 3.45, 25), r = 1.35; S.torna("vkTas2", m, k([[r, 8.1], [r, 8.85], [r + 0.1, 8.92]]), 24, KREM); S.torna("vkCinko", m, k([[r + 0.16, 8.9], [r + 0.16, 8.98], [r * 0.93, 9.35], [r * 0.62, 9.95], [r * 0.28, 10.5], [0.03, 10.85]]), 24, CINKO, 3); for (let j = 0; j < 12; j++) { const f = (j / 12) * 2 * PI, P = (x, h) => [m[0] + Math.cos(f) * x, m[1] + Math.sin(f) * x, G + h]; cubuk(S, "vkCinko", P(r * 0.93, 9.36), P(r * 0.62, 9.96), 0.022, BEYAZ, 4); cubuk(S, "vkCinko", P(r * 0.62, 9.96), P(r * 0.28, 10.51), 0.022, BEYAZ, 4); } S.torna("altin", m, k([[0.1, 10.78], [0.04, 10.92], [0.13, 11.05], [0.04, 11.2], [0.08, 11.32], [0.01, 11.65]]), 10); }
  }
  function minare(m) {
    const k = (L) => L.map(([a, h]) => [a, G + h]), nk = (f, r, h) => [m[0] + Math.cos(f) * r, m[1] + Math.sin(f) * r, G + h], KP2 = cokgenP(m, 1.65, 4, PI / 4 + Math.atan2(e[1], e[0])); KP2.forEach((a, i) => { const F = yuz(S, a, KP2[(i + 1) % 4], G); F.dik("vkKaplama", -F.l / 2, F.l / 2, -0.8, 8.4, 0, [0, 0, F.l / 4, 2.3], KREM); }); S.silme("vkTas2", KP2, G + 8.3, 0.14, 0.12, BEYAZ); cokTorna(S, "vkTas2", m, k([[1.62, 8.44], [0.99, 9.3]]), 4, PI / 4 + Math.atan2(e[1], e[0]), KREM);
    S.torna("vkKaplama", m, k([[0.96, 8.5], [0.96, 16.4]]), 32, KREM, 1.5); S.torna("vkKaplama", m, k([[0.92, 17.5], [0.92, 25.6]]), 32, KREM, 1.5); for (let i = 0; i < 16; i++) { const f = (i / 16) * 2 * PI; cubuk(S, "vkTas2", nk(f, 0.965, 8.9), nk(f, 0.965, 16.4), 0.042, BEYAZ, 5); cubuk(S, "vkTas2", nk(f, 0.925, 18.9), nk(f, 0.925, 25.5), 0.04, BEYAZ, 5); } for (const h of [10.4, 12.4, 14.4, 21.2, 23.2]) S.torna("vkTas2", m, k([[0.95, h - 0.03], [1.0, h], [0.95, h + 0.03]]), 32, KREM2);
    S.torna("vkTas2", m, k([[0.96, 16.3], [1.02, 16.4], [1.02, 16.55], [1.12, 16.7], [1.12, 16.85], [1.22, 17], [1.22, 17.12], [1.33, 17.28], [1.33, 17.45], [1.4, 17.5], [1.4, 17.62], [1.33, 17.64], [1.33, 18.55], [1.38, 18.58], [1.38, 18.7], [1.24, 18.7], [1.24, 17.66], [0.9, 17.66]]), 32, KREM);
    for (let i = 0; i < 16; i++) { const f = ((i + 0.5) / 16) * 2 * PI, u = [Math.cos(f), Math.sin(f)], F = yuz(S, [m[0] + u[0] * 1.335 + u[1] * 0.2, m[1] + u[1] * 1.335 - u[0] * 0.2], [m[0] + u[0] * 1.335 - u[1] * 0.2, m[1] + u[1] * 1.335 + u[0] * 0.2], G); F.yuzey("vkDuz", sekilN(kem(0.13, 17.82, 18.2, 0.17, 8)), 0.012, 1, renk("#8b7c66")); for (const [r, h] of [[1.05, 16.55], [1.15, 16.85], [1.25, 17.12]]) S.kutu("vkTas2", [m[0] + u[0] * r, m[1] + u[1] * r], u, G + h, 0.09, 0.16, 0.13, BEYAZ); }
    S.torna("vkTas2", m, k([[0.92, 25.5], [1.02, 25.6], [1.02, 25.75], [0.95, 25.8]]), 32, BEYAZ); S.torna("vkYesil", m, k([[0.95, 25.76], [1.0, 25.8], [0.94, 26], [0.05, 31]]), 32, YSL, 3); for (let i = 0; i < 12; i++) { const f = (i / 12) * 2 * PI; cubuk(S, "vkYesil", nk(f, 0.95, 26), nk(f, 0.07, 30.9), 0.022, YSK, 4); } S.alem(m, G + 30.9, 0.55);
    for (let i = 0; i < 4; i++) { const f = i * PI / 2 + 0.6; S.b("vkDuz").geo(new THREE.CylinderGeometry(0.05, 0.17, 0.26, 12), new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), new THREE.Vector3(Math.cos(f), 0, -Math.sin(f)))).setPosition(nk(f, 1.06, 0)[0], G + 23.7, -nk(f, 1.06, 0)[1]), renk("#8d9092")); }
    S.serefe = (S.serefe || []).concat([[...m, G + 18.8]]);
  }
  /* ================= Şadırvan ================= */
  function sadirvan() {
    const g = S.h(...SD), P = cokgenP(SD, 3.1, 8, PI / 8), k = (L) => L.map(([a, h]) => [a, g + h]); cokTorna(S, "vkTas2", SD, k([[3.75, -0.4], [3.75, 0.12], [0.02, 0.13]]), 8, PI / 8, KREM2);
    P.forEach((a, i) => { const F = yuz(S, a, P[(i + 1) % 8], g), h = F.l / 2; S.torna("vkTas2", a, k([[0.27, 0.1], [0.27, 0.24], [0.2, 0.3], [0.18, 0.36], [0.175, 1.7], [0.2, 1.76], [0.19, 1.8], [0.28, 2.02], [0.3, 2.08]]), 20, BEYAZ); for (let j = 0; j < 12; j++) { const f = (j / 12) * 2 * PI, q = (y) => [a[0] + Math.cos(f) * 0.178, a[1] + Math.sin(f) * 0.178, g + y]; cubuk(S, "vkTas2", q(0.38), q(1.7), 0.02, KREM2, 4); } S.kutu("vkTas2", a, F.d, g + 2.06, 0.62, 0.62, 0.1, BEYAZ);
      const w = h - 0.24, yk = kemerN(w, 0.95, 2.16, 18); F.sek("vkKaplama", sekilN([[-h, 2.16], ...yk, [h, 2.16], [h, 3.5], [-h, 3.5]]), -0.2, 0.4, KREM); kemerTas(F, "vkFrizTas", w, 0.95, 2.16, 0, 0.16, 13, 0.2, 0.035, () => BEYAZ); });
    cokTorna(S, "vkTas2", SD, k([[3.3, 3.45], [3.42, 3.5], [3.42, 3.6], [3.55, 3.66], [3.55, 3.76], [3.0, 3.84]]), 8, PI / 8, BEYAZ); S.torna("vkKaplama", SD, k([[2.85, 3.8], [2.85, 4.02], ...Array.from({ length: 13 }, (_, i) => [Math.max(0.03, 2.75 * Math.cos((i / 12) * PI * 0.5)), 4.05 + 2.15 * Math.sin((i / 12) * PI * 0.5)])]), 40, KREM, 4); S.torna("vkTas2", SD, k([[0.2, 6.16], [0.1, 6.28], [0.17, 6.42], [0.05, 6.56], [0.04, 6.66]]), 14, BEYAZ); S.b("vkTas2").geo(new THREE.TorusGeometry(0.16, 0.04, 8, 18, 4.7), new THREE.Matrix4().makeTranslation(SD[0], g + 6.84, -SD[1]).multiply(new THREE.Matrix4().makeRotationZ(PI / 2 + 0.8)), BEYAZ);
    S.torna("vkKaplama", SD, k([[2.7, 3.3], [2.68, 3.8], [1.9, 5.1], [0.02, 5.9]]), 32, KREM, 4);
    S.torna("vkTas2", SD, k([[1.55, 0.1], [1.55, 0.3], [1.42, 0.36], [1.42, 1.0], [1.55, 1.06], [1.55, 1.16], [1.3, 1.16], [1.28, 0.95]]), 40, BEYAZ, 4); S.torna("vkSu", SD, k([[1.3, 1.02], [0.02, 1.02]]), 32); S.torna("vkTas2", SD, k([[0.2, 0.9], [0.14, 1.3], [0.4, 1.5], [0.42, 1.56], [0.05, 1.52]]), 20, BEYAZ);
    for (let i = 0; i < 12; i++) { const f = (i / 12) * 2 * PI, u = [Math.cos(f), Math.sin(f)], p = (r) => [SD[0] + u[0] * r, SD[1] + u[1] * r]; cubuk(S, "vkCelik", [...p(1.42), g + 0.82], [...p(1.6), g + 0.82], 0.018); cubuk(S, "vkCelik", [...p(1.6), g + 0.82], [...p(1.62), g + 0.74], 0.014); if (i % 2) { S.torna("vkTas2", p(2.2), k([[0.17, 0.12], [0.13, 0.3], [0.2, 0.48], [0.02, 0.5]]), 16, KREM2); } }
  }
  /* ================= Tek katlı hizmet yapıları (yerleri OSM'den, görünüşleri tahmin) ================= */
  function ekler() {
    for (const p of EK) { p.forEach((a, i) => { const F = yuz(S, a, p[(i + 1) % p.length], G), h = F.l / 2, m = Math.max(1, Math.round(F.l / 3.2)), D = F.l < 4 ? [] : Array.from({ length: m }, (_, k) => ({ x: -h + ((k + 0.5) * F.l) / m, w: 0.7, y0: k % 3 === 1 ? 0.05 : 1.2, y1: 2.0, h: 0.6 })); F.sek("vkKaplama", sekilN(dortN(-h, h, -1.2, 3.5), D.map((d) => kem(d.w, d.y0, d.y1, d.h, 12, d.x).reverse())), -0.4, 0.4, KREM); F.kutu("vkTas2", 0, -1.2, 0.03, F.l + 0.1, 1.55, 0.06, KREM2); for (const d of D) { F.yuzey(d.y0 < 1 ? "vkAhsap" : "vkCam", sekilN(kem(d.w, d.y0, d.y1, d.h, 12, d.x)), -0.25, 0.5); kemerTas(F, "vkFrizTas", d.w, d.h, d.y1, d.x, 0.14, 9, 0, 0.04, () => BEYAZ); } }); S.silme("vkTas2", p, G + 3.45, 0.16, 0.2, BEYAZ); S.b("vkTas2").duz(p, null, G + 3.62, KREM2); }
  }
  /* ================= Bahçe, banklar, fenerler ================= */
  function cevre() {
    for (const p of bah) { const q = ccw(p); q.forEach((a, i) => { const b = q[(i + 1) % q.length], F = yuz(S, a, b, G); F.kutu("vkTas2", 0, -0.2, 0, F.l + 0.24, 0.55, 0.24, BEYAZ, 1); for (const y of [0.55, 0.95]) cubuk(S, "vkDuz", F.V(-F.l / 2, y), F.V(F.l / 2, y), 0.016, KOYU, 4); for (let x = -F.l / 2; x < F.l / 2; x += 0.24) cubuk(S, "vkDuz", F.V(x, 0.34), F.V(x, 1.03), 0.01, KOYU, 4); }); }
    for (const [x, y] of [[-13, 40], [1, 38], [-9, 72], [13, 59], [-12.5, 24]]) { const g = S.h(x, y); S.torna("vkDuz", [x, y], [[0.16, g - 0.1], [0.16, g + 0.4], [0.07, g + 0.5], [0.05, g + 3.4]], 10, KOYU); S.torna("fener", [x, y], [[0.09, g + 3.4], [0.2, g + 3.6], [0.17, g + 3.85], [0.02, g + 3.95]], 12); S.lambaNok.push([x, y, g + 3.7]); }
    for (const [x, y, u] of [[-14.6, 48, [0, 1]], [1.4, 46, [0, 1]], [1.4, 52, [0, 1]], [-14.6, 34, [0, 1]]]) { const g = S.h(x, y); S.kutu("vkTas2", [x, y], u, g - 0.05, 1.9, 0.5, 0.42, KREM2); S.kutu("vkAhsap", [x, y], u, g + 0.37, 2, 0.54, 0.06, B, 1); }
  }
  return cevre30(S, o, "veysel-karani-baykan");
}
