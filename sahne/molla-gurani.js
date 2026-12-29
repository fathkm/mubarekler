// MOLLA GÜRÂNÎ KABRİ (Fındıkzade): sokaktan yükselen çimenli hazirede, üstü açık, demir parmaklıklı mermer lahit; yanında burma başlıklı büyük şâhideler.
// Dayanak: Kadı Kadı'nın Commons'taki üç fotoğrafı (sokaktan doğuya ve güneye bakış). Kabrin yeri OpenStreetMap'teki işaretten, sıranın aralıkları ve boylar fotoğrafın perspektifinden hesaplandı.
// Tahminler: taşların arka yüzleri, lahdin derinliği, sıranın arkasındaki taşlar, zeminin tam eğimi. Taşlardaki eski yazılar okunamadığı için yerlerine dal bezemesi konuldu.
// Yerel eksen: b sokağa (batıya), a sokaktan bakanın sağına (güneye); (0, 0) lahdin ortası.
import { yum } from "./bursa-ortak.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { ccw } from "./yapi.js";
import { duzM, ot, ag } from "./uc-kumbetler-orgu.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { ayikla } from "./fatma-hanim-ortak.js";
import { PI, kar, aralikAc } from "./cimcime-ortak.js";
import { hazireTas } from "./hazire-tas-ortak.js";
import { mgMalzeme, R } from "./molla-gurani-doku.js";

const AZ = (270 * PI) / 180, D4 = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]];
const EG = (a, b) => -1.0 * yum(1.2, 10.4, b) - 0.35 * yum(2, 9, -a) + 0.5 * yum(11, 17, a) * yum(9, 0, Math.abs(b)); // sıranın durduğu düzlüğe göre çimen yüksekliği
export function mollaGurani(S) {
  const n = [Math.sin(AZ), Math.cos(AZ)], t = [-n[1], n[0]], C = [-0.3, 0.1], P = (a, b) => [C[0] + t[0] * a + n[0] * b, C[1] + t[1] * a + n[1] * b], ab = (x, y) => { const X = x - C[0], Y = y - C[1]; return [X * t[0] + Y * t[1], X * n[0] + Y * n[1]]; };
  const g = S.ham(...P(2, 11.4)) + 1.0, W = (a, b, h) => [...P(a, b), g + h], Z = (a, b, h = 0) => [...P(a, b), g + EG(a, b) + h], r = rasgele(1488), cep = !!S.cep, Q = (a0, a1, b0, b1) => ccw([P(a0, b0), P(a1, b0), P(a1, b1), P(a0, b1)]), M0 = P(3.4, 0);
  const o = {
    C, g, P, W, T: P, merkez: globalThis.innerWidth < globalThis.innerHeight * 0.8 ? P(1.7, 0) : M0, yari: 7, on: n, tepe: 6, vakit: "ogle", hedefKay: [0, 0], engeller: [], insanOto: 0, icKat: g, yama: { m: P(5, 4), y: 17 }, icMalzeme: () => mgMalzeme(S.cep),
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, -5 - a, a - 19), Math.max(0, -5 - b, b - 12.4)), z = g + EG(a, b); return z + (h - z) * yum(0, 9, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (a > -1.7 && a < 12.5 && Math.abs(b) < 1.7) return false; return undefined; },
    dolu: [Q(-1.2, 1.2, -1.3, 1.3)], sil: (b) => { const [a, c] = ab(...b.m); return a > -6 && a < 17 && c > -8 && c < 12; },
    alan: [["cim", Q(-7, 19, -9, 10.8)], ["tasZ", Q(-7, 19, 11.2, 12.8)]], agac: [["cinar", ...P(-6.4, -11), 0.8], ["cinar", ...P(1.5, -14), 0.9], ["cinar", ...P(8, -13), 0.8], ["cinar", ...P(15, -10), 0.75]],
    yayDar: [-15, 15], bakis: { u: n, e: 0.05, d: 13 }, yuru: [...P(4, 9.5), ...P(1, 3)]
  };
  o.bakisSec = () => { const dikey = globalThis.innerWidth < globalThis.innerHeight * 0.8, f = AZ + ((dikey ? 6 : 4) * PI) / 180; Object.assign(o.bakis, { u: [Math.sin(f), Math.cos(f)], e: 0.055, d: dikey ? 17 : 11.5 }); }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [W(5, 11.6, 0.7), W(3.6, 9.6, 0.85)], bak: W(2.6, 0, 1.6), ad: "Molla Gürânî Kabri", yazi: "Fatih Sultan Mehmed’in hocası Molla Gürânî, Fındıkzade’de etrafı çevrili bu hazirede yatar. Kabrin üzerinde kubbe yoktur." },
    { yol: [W(1.6, 6.6, 1.0), W(0.3, 5.2, 1.25)], bak: W(0, 0, 1.3), ad: "Mermer lahit", yazi: "Kabir, demir parmaklıkla çevrili yüksek bir mermer lahittir. Ön yüzündeki levhada “Molla Gürânî Hazretlerinin Türbesi” yazar. Baş taşının tepesi yeşile boyanmıştır." },
    { yol: [W(2.6, 5.6, 1.3), W(4.2, 5, 1.4)], bak: W(4.0, 0, 1.9), ad: "Komşu şâhideler", yazi: "Yanında burma başlıklı uzun mezar taşları sıralanır. Fotoğrafta okunamayan yazıların yerine modelde dal bezemesi konuldu." },
    { yol: [W(1.6, 3.9, 1.5), W(0.25, 3.1, 1.75)], bak: W(0, -0.5, 1.6), ad: "Huzurda", yazi: "Molla Gürânî 1488’de vefat etti. İstanbul’da camiler, mescitler, bir hadis ve bir Kur’an okulu yaptırdı. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  const T = takim(S, "mg", { r, L: R.mermer, dz: R.harc }), { Y, sec, pano, yanlar, kutu } = T, H = hazireTas(S, "mg", T, r), mr = (k = 1) => kar(sec(R.sahide), (0.92 + r() * 0.14) * k);
  function lahit() {
    const A = 1.0, B = 1.12, yz = [0, 1, 2, 3].map((k) => [duzM(C, AZ + (k * PI) / 2, k % 2 ? A : B, g), k % 2 ? B : A]);
    for (const [M, u] of yz) {
      // Taban taşları, damarlı mermer levhalar, bindirmeli kalın kapak
      for (let x = -u - 0.08, i = 0; x < u + 0.07; i++) { const l = Math.min(u + 0.08 - x, 0.62 + r() * 0.2); kutu("mgTas", M, x + l / 2, -0.35, l - 0.012, 0.5, -0.3, 0.07, kar(sec(R.taban), 0.85 + r() * 0.12)); x += l; }
      const lv = [-u, -u + 0.5 * 2 * u, u]; for (let i = 0; i < 2; i++) { const a = lv[i], b = lv[i + 1], f = r(); pano("mgDamar", M, D4(a + 0.003, b - 0.003, 0.15, 0.82), 0, kar(R.levha[i % 2], 0.95 + r() * 0.06), (p, h) => [f + p / 1.6, h / 1.6]); }
      const ky = [[-u - 0.055, 0.12 - u * 0.1], [0.12 - u * 0.1, u + 0.055]]; for (const [a, b] of ky) { pano("mgDamar", M, D4(a + 0.003, b - 0.003, 0.82, 1.13), 0.055, kar(R.kapak, 0.95 + r() * 0.08), (p, h) => [h / 1.4 + 0.2, p / 1.8]); } pano("mgDuz", M, D4(-u - 0.05, u + 0.05, 0.81, 0.83), 0.02, kar(R.kapak, 0.35)); for (const [d0, h] of [[0.055, 0.82], [0.055, 1.13]]) Y("Duz").dort(M(-u - 0.055, h, d0), M(u + 0.055, h, d0), M(u - 0.1, h, -0.12), M(-u + 0.1, h, -0.12), [0, 0, 0.5, 0, 0.45, 0.05, 0.05, 0.05], kar(R.kapak, h > 1 ? 0.96 : 0.5));
    }
    Y("Ot").duz(Q(-A + 0.12, A - 0.12, -B + 0.12, B - 0.12), null, g + 1.08, R.toprak, 4); for (let i = 0; i < (cep ? 40 : 150); i++) ot(Y("Ot"), W((r() - 0.5) * 1.6, (r() - 0.5) * 1.8, 1.07), 0.08 + r() * 0.2, r, R.ot, 5);
    const F = yz[0][0];
    // Ön yüzdeki iki levha
    { const q = D4(-0.29, 0.29, 0.75, 1.12); pano("mgAd", F, q, 0.1, [1, 1, 1], (u, h) => [(u + 0.29) / 0.58, (h - 0.75) / 0.37]); yanlar("mgDuz", F, [...q, q[0]], 0.1, 0.05, R.kapak); const L = F(0.02, 0, 0.42), M = H.cerc([L[0], L[1]], g, AZ, 0.02, -0.12), q2 = D4(-0.47, 0.47, -0.02, 0.55); pano("mgLevha", M, q2, 0.02, [1, 1, 1], (u, h) => [(u + 0.47) / 0.94, (h + 0.02) / 0.57]); yanlar("mgDuz", M, [...q2, q2[0]], 0.02, -0.05, R.levha[1]); pano("mgDuz", M, q2, -0.05, R.levha[1]); }
    // Baş taşı: yukarı doğru genişler, tepesi yeşil boyalı
    { const p = P(0.12, 0.55), M = H.cerc(p, g + 1.08, AZ, 0, -0.01), H1 = 1.12, w = (h) => 0.225 + 0.045 * Math.min(1, h / 0.85), hy = 0.75, E = [[-w(0), -0.1], [w(0), -0.1], [w(hy), hy], [-w(hy), hy]], U = [[-w(hy), hy], [w(hy), hy], [0.275, 0.88], [0, H1], [-0.275, 0.88]], uv = H.uvG(0, 0.27, 0, 0.9); pano("mgOy", M, E, 0.07, R.eski, uv); pano("mgOy", M, U, 0.07, R.yesil, H.uvG(1, 0.27, 0.6, 1.15)); for (const [e, c] of [[E, R.eski], [U, R.yesil]]) { pano("mgDuz", M, e, -0.07, c); yanlar("mgDuz", M, [...e, e[0]], 0.07, -0.07, kar(c, 0.85)); } H.levha(P(0.05, -0.85), g + 1.08, AZ, { w: 0.4, H: 0.7, uc: "sivri", cell: 1, c: R.eski, eg: 0, ey: 0 }); }
    // Burma çubuklu parmaklık
    { const h0 = 1.27, h1 = 2.37, hm = 1.78, a = A - 0.03, b = B - 0.04, K = [[-a, b], [a, b], [a, -b], [-a, -b]], c = R.demir; K.forEach((p, i) => { const q = K[(i + 1) % 4], l = Math.hypot(q[0] - p[0], q[1] - p[1]), m = Math.round(l / 0.19), at = (f, h) => W(p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, h); for (const h of [h0, hm, h1]) cubuk(S, "mgDemir", at(0, h), at(1, h), 0.012, c, 5); for (let j = 0; j <= m; j++) cubuk(S, "mgDemir", at(j / m, j ? h0 : 1.1), at(j / m, h1), j && j < m ? 0.009 : 0.017, c, 5); if (i !== 0 && !cep) for (let j = 0; j < m; j++) cubuk(S, "mgDemir", at((j + 0.5) / m, h0), at((j + 0.5) / m, hm), 0.008, c, 4); }); }
    // Lahdin solundaki eğik koyu levha (ne olduğu fotoğraftan anlaşılmıyor)
    { const c = R.koyu, V = [[-1.62, 0.2, -0.25], [-1.1, 0.2, -0.25], [-1.08, 0.2, 1.95]], V2 = V.map(([x, y, h]) => [x, y - 0.9, h]), uv = [0, 0, 0.2, 0, 0.2, 0.5, 0, 0.5]; for (const z of [V, V2]) Y("Duz").dort(W(...z[0]), W(...z[1]), W(...z[2]), W(...z[2]), uv, c); Y("Duz").dort(W(...V[0]), W(...V[2]), W(...V2[2]), W(...V2[0]), uv, kar(c, 0.8)); Y("Duz").dort(W(...V[1]), W(...V[2]), W(...V2[2]), W(...V2[1]), uv, kar(c, 0.7)); }
  }
  // Burma başlıklı büyük şâhide: basamaklı taban, oymalı kaide, omuzlu gövde
  function buyuk(a, b, k, { kaide = 1, yan = 0 } = {}) {
    const p = P(a, b), y = g + EG(a, b), M = H.cerc(p, y, AZ, 0, 0), c = mr(1), s = k, w1 = 0.49 * s, w0 = 0.31 * s, h1 = 1.25 * s, h2 = 3.02 * s, e = 0.17 * s; H.kaideT(p, y, AZ, 1.3 * s, 0.75 * s, 0.14, c); H.kaideT(p, y, AZ, 1.12 * s, 0.6 * s, 0.26, kar(c, 1.08));
    const y0 = 0.26, al = [[-w1, y0], [w1, y0], [w1 * 0.95, h1], [-w1 * 0.95, h1]], om = [[-w1 * 0.95, h1], [w1 * 0.95, h1], [w1 * 0.92, h1 + 0.12 * s], [w0 * 1.28, h1 + 0.36 * s], [w0 * 1.06, h1 + 0.5 * s], [w0, h1 + 0.62 * s], [w0 * 1.02, h2], [-w0 * 1.02, h2], [-w0, h1 + 0.62 * s], [-w0 * 1.06, h1 + 0.5 * s], [-w0 * 1.28, h1 + 0.36 * s], [-w1 * 0.92, h1 + 0.12 * s]];
    pano("mgOy", M, al, e + 0.02, c, H.uvG(kaide ? 2 : 1, w1, y0, h1)); pano("mgOy", M, [[-w0 * 1.28, h1], [w0 * 1.28, h1], [w0 * 1.28, h1 + 0.36 * s], [w0 * 1.02, h1 + 0.6 * s], [-w0 * 1.02, h1 + 0.6 * s], [-w0 * 1.28, h1 + 0.36 * s]], e + 0.008, c, H.uvG(1, w0 * 1.28, h1, h1 + 0.62 * s)); pano("mgDuz", M, om, e - 0.004, c); pano("mgOy", M, D4(-w0 * 1.01, w0 * 1.01, h1 + 0.6 * s, h2 - 0.005), e, c, H.uvG(0, w0 * 1.02, h1 + 0.6 * s, h2)); for (const [q, d] of [[al, e + 0.02], [om, e]]) { pano("mgDuz", M, q, -d, kar(c, 0.9)); yanlar("mgDuz", M, [...q, q[0]], d, -d, kar(c, 0.86)); }
    const don = (L) => ag(Y("Duz"), (i, j) => { const f = (i / 20) * 2 * PI; return M(L[j][0] * s * Math.sin(f), L[j][1] * s, L[j][0] * s * Math.cos(f)); }, 20, L.length - 1, kar(c, 0.95)); don([[0.21, 3.0], [0.16, 3.05], [0.14, 3.16], [0.17, 3.24]]); H.burma(M, 3.17 * s, 0.31 * s, 0.68 * s, kar(c, 0.96));
    if (yan) { const q = P(a - 0.05 * s, b - yan), u = [-Math.cos(AZ), Math.sin(AZ)]; S.kutu("mgTas", q, u, y - 0.2, 0.95 * s, yan * 1.5, 0.95 * s, kar(c, 0.72), 0.8); S.kutu("mgDuz", q, u, y + 0.75 * s, 1.05 * s, yan * 1.55, 0.09, kar(c, 0.85)); H.levha(P(a - 0.3 * s, b - yan * 1.6), y + 0.5, AZ, { w: 0.42, H: 1.9 * s, uc: "sivri", cell: 0, c: mr(0.95), eg: 0, ey: 0 }); }
  }
  function sira() {
    buyuk(2.35, 0.1, 1); buyuk(4.0, -0.5, 0.86, { yan: 0.95 }); buyuk(5.6, -0.6, 0.86, { yan: 0.95 });
    const y = (a, b) => g + EG(a, b), lv = (a, b, q) => H.levha(P(a, b), y(a, b), AZ, { c: mr(), kaide: 0.1, ...q }), st = (a, b, q) => H.sutun(P(a, b), y(a, b), AZ, { c: mr(), kaide: 0.12, ...q });
    // Kaşıkçı kitabesi yerine boş çerçeveli levha: yazının tamamı fotoğrafta görünmüyor
    { const M = duzM(P(4.0, -0.5), AZ, 0.32, y(4, -0.5)), q = D4(-0.4, 0.4, 0.3, 0.86); pano("mgDuz", M, q, 0, R.levha[1]); yanlar("mgDuz", M, [...q, q[0]], 0, -0.06, R.levha[1]); for (const [u, h, w, b] of [[0, 0.32, 0.74, 0.012], [0, 0.83, 0.74, 0.012], [-0.37, 0.32, 0.012, 0.52], [0.37, 0.32, 0.012, 0.52]]) kutu("mgBoya", M, u, h, w, b, 0, 0.004, R.demir); }
    lv(1.62, -0.85, { w: 0.4, H: 2.3, uc: "omuz", cell: 0 }); lv(4.2, 0.75, { w: 0.56, H: 1.72, uc: "omuz", cell: 0, c: kar(R.eski, 1.25), eg: 0.02 }); st(3.72, 0.55, { R: 0.12, H: 1.05, bas: "kubbe", cell: 1 });
    st(4.95, -1.3, { R: 0.17, H: 2.15, bas: "dugme", cell: 0 }); lv(6.05, 0.7, { w: 0.5, H: 1.5, uc: "omuz", cell: 0, c: kar(R.eski, 1.3) }); lv(6.75, 0.1, { w: 0.4, H: 1.3, uc: "yay", cell: 1 });
    lv(7.35, 0.25, { w: 0.6, H: 2.55, uc: "omuz", cell: 0, e: 0.14 }); lv(8.15, -0.1, { w: 0.42, H: 1.65, uc: "sivri", cell: 1 }); st(9.1, 0.1, { R: 0.2, H: 2.6, cell: 0, eg: -0.02 }); st(9.55, -0.7, { R: 0.18, H: 2.25, cell: 1 });
    st(10.5, -0.9, { R: 0.2, H: 1.5, bas: "kubbe", cell: 0 }); st(11.0, 0.6, { R: 0.27, H: 3.75, cell: 0, eg: -0.025, inc: 0.05, kaide: 0.2 }); st(11.9, -0.5, { R: 0.2, H: 1.55, bas: "dugme", cell: 2 }); lv(12.3, -0.7, { w: 0.5, H: 1.35, uc: "omuz", cell: 0 });
    // Güneydeki alçak, akıntı izli iki set ve üstündeki uzun taşlar
    const set = (a0, a1, b, h) => { const M = duzM(P((a0 + a1) / 2, b), AZ, 0, g + EG(a0, b)), l = (a1 - a0) / 2; pano("mgBeton", M, D4(-l, l, -0.6, h), 0, R.set, (u, z) => [u / 3, z / 3]); kutu("mgBeton", M, 0, h, 2 * l + 0.1, 0.1, -0.6, 0.08, kar(R.set, 1.05)); const M2 = duzM(P(a0, b - 0.8), AZ + PI / 2, 0, g + EG(a0, b)); pano("mgBeton", M2, D4(-0.8, 0.8, -0.6, h), 0, kar(R.set, 0.85)); Y("Ot").duz(Q(a0, a1, b - 4, b - 0.5), null, g + EG(a0, b) + h - 0.02, R.toprak, 4); }; set(13.0, 15.8, 0.4, 0.62); set(15.8, 19, 1.4, 1.0);
    for (const [a, b, h, R0, ti] of [[13.3, -0.4, 2.6, 0.17, "s"], [14.2, -0.7, 1.9, 0.15, "s"], [15.2, -0.3, 2.9, 0.2, "s"], [15.6, -0.9, 2.2, 0.14, "s"], [16.6, 0.5, 2.9, 0.18, "s"], [17.4, 0.2, 2.5, 0.16, "v"], [13.8, -2.2, 1.5, 0.15, "v"]]) ti === "s" ? H.sutun(P(a, b), g + EG(13, 0) + 0.5, AZ, { R: R0, H: h, cell: 0, c: mr() }) : H.levha(P(a, b), g + EG(13, 0) + 0.5, AZ, { w: R0 * 2.6, H: h, uc: "sivri", cell: 1, c: mr() });
    // Arkada seyrek taşlar
    const N = cep ? 8 : 16; for (let i = 0; i < N; i++) { const a = -2 + (i + r()) * (16 / N), b = -2.6 - r() * 2.6; if (Math.abs(a) < 1.6 && b > -2.9) continue; r() < 0.5 ? lv(a, b, { w: 0.36 + r() * 0.14, H: 0.9 + r() * 0.8, uc: ["omuz", "sivri", "yay"][(r() * 3) | 0], cell: r() < 0.5 ? 0 : 1 }) : st(a, b, { R: 0.11 + r() * 0.05, H: 0.9 + r(), bas: ["duz", "kubbe", "dugme"][(r() * 3) | 0], cell: 0 }); }
  }
  // Köşeleri yuvarlanmış iri taş
  // Kaba yontulmuş taş: köşeleri oynatılmış, kırık yüzlü blok
  function kaya(a, b, l, w, h, tm) { const m = cep ? 5 : 9, y = EG(a, b) - 0.08, f = r() * 9, D = (u, v, z) => { const n3 = (k) => Math.sin(u * 3.1 * k + f) * Math.cos(v * 2.7 * k + f * 2) + Math.sin(z * 3.7 * k + u * 2 + f * 3), s = 1 - 0.1 * Math.abs(u * v) - 0.07 * Math.max(0, z) * Math.abs(u); return W(a + (l / 2) * (u * s + 0.035 * n3(1.3) + 0.012 * n3(4)), b + (w / 2) * (v * s + 0.05 * n3(1.7) + 0.02 * n3(4.4)), y + tm + h * (0.5 + 0.5 * z - 0.09 * Math.max(0, z) * (Math.abs(u) ** 4 + Math.abs(v) ** 4) + 0.05 * n3(1.1) + 0.02 * n3(5))); };
    for (const F of [(p, q) => D(p, q, 1), (p, q) => D(p, 1, -q), (p, q) => D(-p, -1, -q), (p, q) => D(1, -p, -q), (p, q) => D(-1, p, -q)]) for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) { const x = (k) => (k / m) * 2 - 1, Q = [F(x(i), x(j + 1)), F(x(i + 1), x(j + 1)), F(x(i + 1), x(j)), F(x(i), x(j))]; Y("Tas").dort(...Q, [i / m / 2, (j + 1) / m / 4, (i + 1) / m / 2, (j + 1) / m / 4, (i + 1) / m / 2, j / m / 4, i / m / 2, j / m / 4], kar(R.kaya, 0.88 + r() * 0.16)); } }
  function cevre() {
    kaya(-0.62, 2.0, 1.1, 0.5, 0.34, 0.02); kaya(1.0, 1.95, 0.95, 0.5, 0.33, 0.03); kaya(2.35, 1.75, 0.95, 0.5, 0.34, 0); kaya(3.0, 6.6, 0.85, 0.42, 0.4, 0); S.kutu("mgTas", P(4.6, 1.15), t, g + EG(4.6, 1.15) - 0.2, 1.5, 0.5, 0.32, kar(R.kaya, 0.95)); S.kutu("mgTas", P(6.5, 1.05), t, g + EG(6.5, 1) - 0.2, 1.0, 0.45, 0.28, kar(R.kaya, 1.02)); S.kutu("mgTas", P(10.4, 0.5), t, g + EG(10.4, 0.5) - 0.3, 3.0, 1.5, 0.44, kar(R.kaya, 0.95));
    // Sokak boyunca alçak, pütürlü beton bordür
    for (let a = -7; a < 19; a += 1.6) S.kutu("mgBeton", P(a + 0.8, 10.95), t, g - 1.7, 1.59, 0.42, 0.88 + r() * 0.01, kar(R.set, 1.05 + r() * 0.08), 0.8);
    // Çimen örtüsü: toprağın eğimini izler
    { const nx = cep ? 26 : 52, ny = cep ? 20 : 40; ag(Y("Cim"), (i, j) => Z(-7 + (i / nx) * 26, -8 + (1 - j / ny) * 18.75, 0.015), nx, ny, (i, j) => kar([1, 1, 1], 0.92 + 0.12 * Math.sin(i * 1.7 + j) * Math.sin(j * 0.9)), (i, j) => [((i / nx) * 26) / 2.2, ((j / ny) * 18.75) / 2.2]); }
    // Çimen öbekleri
    const N = cep ? 900 : 8000; for (let i = 0; i < N; i++) { const a = -6.5 + r() * 24, b = -4 + r() ** 0.8 * 14.4; if (Math.abs(a) < 1.15 && Math.abs(b) < 1.3) continue; if (a > 12.8 && b < 1.6) continue; ot(Y("Ot"), Z(a, b, -0.01), 0.05 + r() ** 3 * 0.15, r, R.ot, 3); }
    for (const [a, b] of [[-0.9, 1.6], [0.35, 1.5], [1.7, 1.2], [3.1, 1.0], [5.2, 0.9], [-1.6, 0.6], [8.4, 0.9]]) for (let i = 0; i < (cep ? 8 : 26); i++) ot(Y("Ot"), Z(a + (r() - 0.5) * 0.8, b + (r() - 0.5) * 0.4, -0.01), 0.12 + r() * 0.16, r, R.ot, 5);
  }
  o.yap = () => { const bos = (x, y) => { const [a, b] = ab(x, y); return a > -8 && a < 19 && b > -9 && b < 24; }; aralikAc(S, o, bos); ayikla(S, o, (x, y) => !bos(x, y)); lahit(); sira(); cevre(); };
  return o;
}
