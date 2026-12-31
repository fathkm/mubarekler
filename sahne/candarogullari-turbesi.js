// CANDAROĞULLARI TÜRBESİ (Sinop, Alâeddin Camii avlusu): badanalı, kaburgalı çapraz tonozlu oda; kabartma yazılı mermer sandukalar, yeşil örtüler.
// Dayanak: Commons'taki iki iç fotoğraf (Dosseman). Birinci kamera tonoz, gergi demiri ve kaide köşelerinden çözüldü (sapma 9 piksel), ikinci kamera ikinci sandukaya göre (sapma 1 piksel); iki kamera birbirine avizenin zincirinden bağlandı.
// İkinci fotoğraftaki kuşak okunuyor: Bakara 255'in son bölümü. Fotoğraftaki girift istif yerine aynı sözler iki satıra dizildi.
// Tahminler: dışı bütünüyle (fotoğraf yok; sade taş duvar ve kiremit çatı), avlunun kuzey duvarına dayalı yeri ve yönü (haritadaki noktanın yanı; nokta duvarın üstüne düşüyor), soldaki iki göz, ön duvar, kapı ve pencereler. Kaynağa göre içeride on bir sanduka vardır; fotoğraflarda seçilen beşi ve üç küçük taş çizildi.
// Baş taşlarındaki yazılar okunamadığı için dal bezemesi kondu. Kâğıt etiketler ve halı rulosu çizilmedi.
// Yerel eksen (iç): sağ arka gözün sol arka köşesi; u sağa, d bakana (ön duvara) doğru, h döşemeden.
import { icIsik } from "./bulut-k-isik.js";
import { yum } from "./bursa-ortak.js";
import { kar, PI } from "./cimcime-ortak.js";
import { eksen, sahneO, takimla, kirmaCati } from "./sahabe-ortak.js";
import { arac } from "./bulut-b-ortak.js";
import { canliYap } from "./barok-ortak.js";
import { D4 } from "./vezir-ortak.js";
import { kutuK } from "./bulut-b9-ortak.js";
import { cndrMalzeme, R, DV } from "./candarogullari-turbesi-doku.js";

const AZ = 170, PIT = 3.75, GA = 3.44, DA0 = 0, DA1 = 3.95, DB0 = 4.4, DB1 = 8.45, HU = 2.6, HB = 4.69, NIS = 0.6, X0 = -PIT, X1 = GA, DIS = [-PIT - NIS - 0.35, GA + NIS + 0.35, -0.9, DB1 + 0.7], HD = 5.35, KP = [-1.75, -0.75];
const pf = (t) => Math.max(0, 1 - Math.abs(t) ** 1.8) ** 0.6;
export function candarogullariTurbesi(S) {
  const X = eksen(S, [-5.7, 0.6], AZ, [9, 9], 0.06), { P: PP, ab, W: I, g, hat } = X, cep = !!S.cep, ic = (x, y) => { const [a, b] = ab(x, y); return a > DIS[0] && a < DIS[1] && b > DIS[2] && b < DIS[3]; };
  const o = sahneO(S, X, {
    yari: 8, tepe: 7.6, vakit: "ogle", icMalzeme: () => cndrMalzeme(S.cep), icKat: g, icMerkez: PP(1.0, 6.4), icCanli: (K, sahne) => { const n = K.children.length, q = I(0.4, 4, 1.8); return icIsik(canli(K, sahne), K, n, cndrMalzeme(S.cep), { orta: [q[0], q[2], -q[1]], cam: ["icCndrGok"], guc: 7, renk: "#eaf0ea", noktaRenk: "#f1f1e6", spot: 0.35, nokta: 0.4, ortam: 0.5, taban: 0.05, ton: { icCndrSiva: [0.8, 0.83, 0.78], icCndrOrtu: [1, 1.05, 1.02], icCndrHali: [1.3, 1.15, 1.1], icCndrMermer: [0.85, 0.85, 0.8] } }); }, merkez: PP(-0.15, 4.2), hedefKay: [0, 0], bakisAyar: { u: -0.36, e: 0.08, d: 15.5, dik: { s: -0.12, e: 0.1, d: 25 } }, alttan: 1, kamBos: (x, y) => (ic(x, y) ? g + 0.9 : undefined), yayDar: [-3, 3], yama: { m: PP(0, 11), y: 30 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, Math.abs(a) - 6), Math.max(0, b - 12, -b - 1.5)); return g - (ic(x, y) ? 0.2 : 0.06) + (h - g + 0.06) * yum(0, 8, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (ic(x, y)) return false; return Math.abs(a) < 7 && b < 17 && b > -2 ? true : undefined; }, dolu: [X.Q(DIS[0], DIS[1], DIS[2], DIS[3])], sil: (q) => { const [a, b] = ab(...q.m); return a > -4 && a < 4 && b > 0 && b < 8; }, alan: [], agac: [], yuru: [...PP(-1.2, 12), ...PP(3, 13)]
  });
  const ku = (KP[0] + KP[1]) / 2;
  o.ziyaret = () => [
    { yol: [I(-3.5, 20, 1.7), I(-2.4, 17.6, 1.68)], bak: I(-0.2, DIS[3], 2.7), ad: "Candaroğulları Türbesi", yazi: "Kaynağa göre türbe, Sinop Alâeddin Camii’nin avlusundadır; Celâleddin Bayezid zamanında yapılmıştır. Elde yalnız iç fotoğraflar bulunduğu için dışı ve yeri yaklaşık, sade çizildi." },
    { yol: [I(ku, 11.0, 1.62), I(ku, 8.6, 1.58), I(-0.5, 7.7, 1.5), I(0.47, 8.0, 1.46)], bak: I(1.75, 3.4, 1.7), ad: "Tonozlu oda", yazi: "Badanalı oda, kaburgalı çapraz tonozla örtülüdür; kemerleri demir gergiler bağlar. Kaynağa göre burada Kötürüm Bayezid, İsfendiyar Bey, İbrahim Bey ve hânedandan başka kişiler yatar. On bir sandukadan fotoğraflarda seçilen beşi ve üç küçük taş çizildi. Fâtiha burada okunur." },
    { yol: [I(-0.6, 7.3, 1.35), I(-1.6, 6.95, 1.2)], bak: I(-1.68, 5.04, 0.45), ad: "Âyetü’l-Kürsî kuşağı", yazi: "Sandukanın yanındaki kabartma kuşakta Âyetü’l-Kürsî’nin son bölümü okunur. Aslında harfler iç içe istiflidir; burada aynı sözler iki satıra dizildi. Baş taşlarındaki yazılar fotoğraflarda okunamadığı için yerlerine dal bezemesi kondu." }
  ];
  o.insan = () => []; takimla(S, "cndr", o, R.tas, R.derz, 17003); const T = arac(S, o, "cndr"), { r, pano, yanlar, kutu, tel, kure } = T, a = "icCndr", b1 = [1, 1, 1], kt = kutuK(S, I), sv = (x, h) => [x / 3, h / 3], ds = "cndrDuz", dv = (x, h) => [x / DV[0], h / DV[1]];
  const ters = (M, l) => (u, h, z = 0) => M(l - u, h, -z);
  const tav = (ad, L, h, c, m, asagi) => { const p = L.map(([u, d]) => [u, -d]); const q = p.reduce((s, [x, y], i) => { const [e, f] = p[(i + 1) % p.length]; return s + x * f - e * y; }, 0) < 0 ? p.slice().reverse() : p; pano(ad, (u, y, z = 0) => I(u, -y, h + (asagi ? -z : z)), q, 0, c, (u, y) => [u / m, y / m]); };
  /* Tonozlu göz: kenar kemerleri sivri, tepesi ortada; apD: ön-arka kenar kemerinin, apU: yan kenar kemerinin tepesi */
  function goz(u0, d0, d1, apD, apU) { const u1 = u0 + GA, uc = u0 + GA / 2, dc = (d0 + d1) / 2, A = GA / 2, B = (d1 - d0) / 2, n = cep ? 16 : 32, Y = S.b(a + "Siva"), z = (X_, Y_) => Math.max(HU + (apD - HU + (HB - apD) * (1 - Y_ * Y_)) * pf(X_), HU + (apU - HU + (HB - apU) * (1 - X_ * X_)) * pf(Y_)), q = (i, m) => { const t = (i / m) * 2 - 1; return Math.sign(t) * (1 - (1 - Math.abs(t)) ** 1.5); };
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const K = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([s, e]) => [q(s, n), q(e, n)]), P = K.map(([s, e]) => I(uc + s * A, dc + e * B, z(s, e))), m = z((K[0][0] + K[2][0]) / 2, (K[0][1] + K[2][1]) / 2); Y.dort(...P, K.flatMap(([s, e]) => [(uc + s * A) / 3, (dc + e * B) / 3]), kar(R.siva, 0.86 + 0.1 * ((m - HU) / 2.1))); }
    // Köşegen kaburgalar: yassı, sıvalı kuşak
    for (const [sx, sy] of [[1, 1], [-1, 1]]) { const m = cep ? 20 : 44, L = Math.hypot(A, B), nx = (-sy * B) / L, ny = (sx * A) / L, w = 0.13, P = (t, e, dz) => { const s = q(t, m); return I(uc + sx * s * A + nx * e, dc + sy * s * B + ny * e, z(s, s) - dz); }; for (let i = 0; i < m; i++) { const v = i / 6, uv = [0, v, 0.1, v, 0.1, v + 0.16, 0, v + 0.16]; Y.dort(P(i, -w, 0.05), P(i, w, 0.05), P(i + 1, w, 0.05), P(i + 1, -w, 0.05), uv, kar(R.siva, 0.98)); for (const e of [-1, 1]) Y.dort(P(i, e * w, 0.05), P(i, e * (w + 0.04), -0.03), P(i + 1, e * (w + 0.04), -0.03), P(i + 1, e * w, 0.05), uv, kar(R.siva, 0.74)); } }
    S.torna(a + "Siva", PP(uc, dc), [[0.002, g + HB - 0.13], [0.1, g + HB - 0.12], [0.2, g + HB - 0.09], [0.24, g + HB - 0.05], [0.24, g + HB + 0.02]], cep ? 14 : 28, R.siva);
    return { eD: (x) => HU + (apD - HU) * pf((x - uc) / A), eU: (d) => HU + (apU - HU) * pf((d - dc) / B), uc, dc }; }
  // Kenar duvarı: üstü tonoz eğrisi, içinde kemerli göz. M(x, h, z): x 0..l, z odaya doğru
  function kenar(M, l, ust, x0, x1, ap, der, dip) { const n = cep ? 14 : 28, E = Array.from({ length: n + 1 }, (_, i) => { const t = (i / n) * 2 - 1, x = (l / 2) * (1 + Math.sign(t) * (1 - (1 - Math.abs(t)) ** 1.5)); return [x, ust(x) + 0.03]; }), c = (x0 + x1) / 2, w = (x1 - x0) / 2, K = Array.from({ length: n + 1 }, (_, i) => { const t = (i / n) * 2 - 1, s = Math.sign(t) * (1 - (1 - Math.abs(t)) ** 1.6); return [c + s * w, HU + 0.1 + (ap - HU - 0.1) * pf(s)]; });
    const Y = S.b(a + "Siva"), dik = (p, q) => { if (q - p < 0.01) return; pano(a + "Siva", M, D4(p, q, 0, HU + 0.1), 0, R.siva, sv); }; dik(0, x0); dik(x1, l); if (E[0][1] < HU + 0.1) { /* köşe başlangıcı */ }
    // Üst bölüm: kemer sırtı ile tonoz kenarı arası
    const N = 2 * n, uy = (x) => { const t = (x - c) / w; return Math.abs(t) >= 1 ? HU + 0.1 : HU + 0.1 + (ap - HU - 0.1) * pf(t); }, xs = [...new Set([...E.map((p) => p[0]), ...K.map((p) => p[0])])].sort((p, q) => p - q); void N; for (let i = 0; i + 1 < xs.length; i++) { const p = xs[i], q = xs[i + 1]; if (q - p < 1e-4) continue; Y.dort(M(p, uy(p), 0), M(q, uy(q), 0), M(q, Math.max(uy(q), ust(q) + 0.03), 0), M(p, Math.max(uy(p), ust(p) + 0.03), 0), [p / 3, uy(p) / 3, q / 3, uy(q) / 3, q / 3, ust(q) / 3, p / 3, ust(p) / 3], R.siva); }
    // Kemerin içi ve dibi
    const L = [[x0, 0], ...K, [x1, 0]]; yanlar(a + "Siva", M, L, -der, 0, kar(R.siva, 0.82)); if (dip) pano(a + "Siva", M, L.slice().reverse(), -der, kar(R.siva, 0.95), sv, dip === true ? undefined : dip); 
    return { x0, x1 }; }
  const gergi = (M, x0, x1, z) => { const h = 2.71; for (const [p, q] of [[h - 0.04, h + 0.04]]) kutu(a + "Demir", M, (x0 + x1) / 2, p, x1 - x0 + 0.1, q - p, z - 0.02, z + 0.02, R.demir); };
  // Üzengi çizgisi: ince silme
  const silme = (M, x0, x1) => { kutu(a + "Siva", M, (x0 + x1) / 2, 2.5, x1 - x0, 0.06, 0, 0.035, kar(R.siva, 0.92)); };
  function oda() { const G = [[0, DA0, DA1], [0, DB0, DB1], [-PIT, DA0, DA1], [-PIT, DB0, DB1]].map(([u, d0, d1]) => ({ u, d0, d1, ...goz(u, d0, d1, 4.32, 4.6) }));
    for (const q of G) { const l = q.d1 - q.d0, sag = q.u === 0, arka = q.d0 === 0;
      // Arka (ya da ön) duvar
      if (arka) { const M = (x, h, z = 0) => I(q.u + x, z, h); kenar(M, GA, (x) => q.eD(q.u + x), 0.36, GA - 0.26, 4.06, 0.14, true); gergi(M, 0.36, GA - 0.26, 0.05); silme(M, 0, 0.36); silme(M, GA - 0.26, GA); }
      else { const M = (x, h, z = 0) => I(q.u + GA - x, DB1 - z, h), kx = (u) => q.u + GA - u, del = sag ? [D4(kx(2.25), kx(1.2), 1.15, 2.2)] : [D4(kx(KP[1]), kx(KP[0]), 0.02, 2.15)]; kenar(M, GA, (x) => q.eD(q.u + GA - x), 0.3, GA - 0.3, 4.06, 0.14, del); }
      // Yan niş
      { const M = sag ? (x, h, z = 0) => I(GA - z, q.d0 + x, h) : (x, h, z = 0) => I(-PIT + z, q.d1 - x, h), e0 = sag ? 0.68 : l - 3.37, e1 = sag ? Math.min(3.37, l - 0.55) : l - 0.68; kenar(M, l, (x) => q.eU(sag ? q.d0 + x : q.d1 - x), e0, e1, 4.4, NIS, true); gergi(M, e0, e1, -0.03); silme(M, 0, e0); silme(M, e1, l); } }
    // Orta paye ve gözleri ayıran kemerler
    const kem = (M0, l, x0, x1, ust, kal) => { for (const M of [M0, ters((u, h, z) => M0(u, h, z - kal), l)]) { const y = M === M0 ? [x0, x1] : [l - x1, l - x0]; kenar(M, l, (x) => ust(M === M0 ? x : l - x), y[0], y[1], 4.1, M === M0 ? kal : 0.001, false); silme(M, 0, y[0]); silme(M, y[1], l); } gergi(M0, x0, x1, -kal / 2); };
    for (const q of [G[1], G[3]]) kem((x, h, z = 0) => I(q.u + x, DB0 + z, h), GA, 0.3, GA - 0.45, (x) => q.eD(q.u + x), DB0 - DA1);
    for (const q of [G[0], G[1]]) { const l = q.d1 - q.d0, kal = PIT - GA; kem((x, h, z = 0) => I(z, q.d1 - x, h), l, 0.55, l - 0.55, (x) => q.eU(q.d1 - x), kal); }
    // Payenin görünmeyen iç boşluklarını kapatır
    kt(a + "Siva", -PIT + GA, 0, DA1, DB0, 0, 4.6, R.siva, 3); kt(a + "Siva", GA, GA + NIS, DA1 - 0.02, DB0 + 0.02, 0, 4.6, R.siva, 3); kt(a + "Siva", -PIT - NIS, -PIT, DA1 - 0.02, DB0 + 0.02, 0, 4.6, R.siva, 3);
    tav(a + "Hali", [[X0 - NIS, -0.14], [X1 + NIS, -0.14], [X1 + NIS, DB1 + 0.15], [X0 - NIS, DB1 + 0.15]], 0, R.hali, 1.4);
    // Pencere ve kapı boşluğu
    { const z1 = DB1 + 0.7, M = (x, h, z = 0) => I(x, DB1 + 0.14 + z, h), P = [[1.2, 2.25, 1.15, 2.2], [KP[0], KP[1], 0.02, 2.15]]; for (const [p, q, h0, h1] of P) { const L = [[p, h0], [p, h1], [q, h1], [q, h0], [p, h0]]; yanlar(a + "Siva", M, L.slice().reverse(), 0, 0.42, kar(R.siva, 0.95)); } pano(a + "Gok", (x, h, z = 0) => I(1.2 + 2.25 - x, z1 - 0.16 - z, h), D4(1.2, 2.25, 1.15, 2.2), 0, b1); for (const x of [1.24, 1.725, 2.21]) kutu(a + "Demir", (u, h, z = 0) => I(u, z1 - 0.2 - z, h), x, 1.15, 0.05, 1.05, 0, 0.04, R.ahsap); kutu(a + "Demir", (u, h, z = 0) => I(u, z1 - 0.2 - z, h), 1.725, 1.65, 1.05, 0.05, 0, 0.04, R.ahsap); }
    // Küçük kristal avizeler
    for (const u of [1.85, 1.85 - PIT]) { const p = PP(u, 2.05); tel(a + "Demir", (x, h, z = 0) => I(u + x, 2.05 + z, h), [[0, 2.62], [0, HB - 0.12]], 0.005, 0, R.altin, 4); S.torna(a + "Altin", p, [[0.01, g + 2.62], [0.03, g + 2.58], [0.02, g + 2.54], [0.07, g + 2.5], [0.075, g + 2.47], [0.03, g + 2.44], [0.15, g + 2.4], [0.155, g + 2.37], [0.12, g + 2.3], [0.06, g + 2.25], [0.002, g + 2.23]], 14, R.altin); for (let i = 0; i < 16; i++) { const f = (i / 16) * PI * 2; kure(a + "Altin", (x, h, z = 0) => I(u + x, 2.05 + z, h), Math.cos(f) * 0.15, 2.34, Math.sin(f) * 0.15, 0.014, kar(R.altin, 1.15), 5); } } }
  /* Sanduka. us: baş taşının sol yüzü, d1: ön yüz, w: en, L: boy, hb: kaide, hc: gövde üstü, ht: örtü üstü, pn: ön yüz panosu */
  function sanduka({ us, d1, w, L, hb, hc, ht, pn, py, bas, ayak, bw = 0.5, bt = 0.14, kp = [0.35, 0.44, 0.3], bad = "BasK", yan = 1, tas }) { const d0 = d1 - w, u0 = us + bt, u1 = us + L, m = a + "Mermer", c = kar(R.mermer, yan), mu = (x, h) => [x / 2, h / 2], dc = (d0 + d1) / 2;
    if (!tas) { kt(a + "Kaide", us - kp[0], u1 + 0.12, d0 - kp[2], d1 + kp[1], 0, hb, R.kaide, 1.6); kt(m, u0, u1, d0, d1, hb, hc, c, 2); kt(m, u0, u1, d0 - 0.015, d1 + 0.02, hc - 0.07, hc, kar(c, 1.06), 2); kt(m, u0, u1, d0 - 0.015, d1 + 0.02, hb, hb + 0.05, kar(c, 0.96), 2);
    { const M = (x, h, z = 0) => I(x, d1 + z, h), [p0, p1, q0, q1] = py; pano(a + pn, M, D4(p0, p1, q0, q1), 0.012, b1, (x, h) => [(x - p0) / (p1 - p0), (h - q0) / (q1 - q0)]); }
    // Yeşil örtü: dik yan, üstte hafif pahlı
    { const f = u0 + 0.03, e = u1 - 0.04, P = [[d1 + 0.012, hc - 0.02], [d1 + 0.005, hc + 0.1], [d1 - 0.03, ht - 0.13], [d1 - 0.06, ht - 0.07], [d1 - 0.16, ht], [d0 + 0.16, ht], [d0 + 0.06, ht - 0.07], [d0 + 0.03, ht - 0.13], [d0 - 0.005, hc + 0.1], [d0 - 0.012, hc - 0.02]], Y = S.b(a + "Ortu"), n = cep ? 10 : 30, V = (i, j) => { const k = i / n, w2 = 0.006 * Math.sin(k * 11 + j * 0.3); return I(f + (e - f) * k, P[j][0] + (j < 5 ? w2 : -w2), P[j][1] + (j === 0 || j === 9 ? 0.012 * Math.sin(k * 23) : 0)); }; for (let i = 0; i < n; i++) for (let j = 0; j + 1 < P.length; j++) Y.dort(V(i, j), V(i + 1, j), V(i + 1, j + 1), V(i, j + 1), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], kar(R.ortu, [1, 1, 1.06, 1.12, 1.12, 1.12, 1.06, 1, 1][j])); for (const [u, k] of [[f, 1], [e, -1]]) pano(a + "Ortu", (x, h, z = 0) => I(u - k * z, k > 0 ? x : -x, h), k > 0 ? P.slice().reverse().reduce((s, q) => [...s, q], []) : P.map(([d, h]) => [-d, h]), 0, kar(R.ortu, 0.8)); }
    }
    // Baş ve ayak taşı: sivri tepeli levha, yüzü dışa bakar
    const tasT = (u, k, H, ad) => { const M = k < 0 ? (x, h, z = 0) => I(u - z, dc + x, h) : (x, h, z = 0) => I(u + z, dc - x, h), x = bw / 2, tk = H - bw * 0.95, E = [[-x, hb], [x, hb], [x, tk], [x * 0.93, tk + bw * 0.2], [x * 0.78, tk + bw * 0.42], [x * 0.52, tk + bw * 0.66], [x * 0.24, tk + bw * 0.84], [0, H], [-x * 0.24, tk + bw * 0.84], [-x * 0.52, tk + bw * 0.66], [-x * 0.78, tk + bw * 0.42], [-x * 0.93, tk + bw * 0.2], [-x, tk]], y = S.b(m); pano(a + ad, M, E, 0, b1, (p, h) => [(p + x) / bw, (h - hb) / (H - hb)]); pano(m, (p, h, z = 0) => M(-p, h, -bt - z), E.map(([p, h]) => [-p, h]).reverse(), 0, kar(c, 0.95), mu); for (let i = 0; i < E.length; i++) { const p = E[i], q = E[(i + 1) % E.length]; y.dort(M(...p, -bt), M(...q, -bt), M(...q, 0), M(...p, 0), [0, p[1] / 2, 0.07, q[1] / 2, 0.14, q[1] / 2, 0.07, p[1] / 2], kar(c, 0.9)); }
      // Dar yüzdeki yatay silmeler
      for (let i = 0; i < 5; i++) for (const e of [-1, 1]) { const h = tk - 0.05 - i * 0.045; kutu(m, (p, hh, z = 0) => (k < 0 ? I(u + bt / 2 + p, dc + e * (x + z), hh) : I(u - bt / 2 + p, dc + e * (x + z), hh)), 0, h, bt * 0.96, 0.02, -0.005, 0.012, kar(c, 0.92)); } };
    tasT(us, -1, bas, bad); if (tas) return; if (ayak) tasT(u1 + bt, 1, ayak, "BasK"); }
  function sandukalar() {
    sanduka({ us: 1.44, d1: 3.88, w: 0.62, L: 2.05, hb: 0.22, hc: 0.9, ht: 1.42, pn: "AyetS", py: [1.66, 3.4, 0.42, 0.8], bas: 2.0, ayak: 1.62, kp: [0.35, 0.46, 0.3] });
    sanduka({ us: 1.0, d1: 0.78, w: 0.6, L: 2.05, hb: 0.42, hc: 1.1, ht: 1.5, pn: "Gul", py: [1.22, 2.95, 0.58, 1.0], bas: 1.83, ayak: 1.5, kp: [0.3, 0.28, 0.16] });
    sanduka({ us: 1.78, d1: 2.35, w: 0.58, L: 1.62, hb: 0.2, hc: 0.88, ht: 1.44, pn: "Gul", py: [1.98, 3.3, 0.38, 0.74], bas: 1.55, ayak: 1.72, kp: [0.2, 0.2, 0.2] });
    sanduka({ us: 1.97, d1: 6.6, w: 0.68, L: 1.85, hb: 0.68, hc: 1.16, ht: 1.6, pn: "Gul", py: [2.22, 3.74, 0.76, 1.06], bas: 2.3, bw: 0.7, bt: 0.2, kp: [0.42, 0.1, 0.1], bad: "Bas", yan: 1.08 }); kt(a + "Kaide", 1.3, 3.9, 6.72, 6.98, 0, 0.16, kar(R.kaide, 0.85));
    sanduka({ us: -2.95, d1: 5.04, w: 0.6, L: 2.42, hb: 0.08, hc: 0.58, ht: 0.98, pn: "AyetT", py: [-2.76, -0.6, 0.17, 0.51], bas: 1.55, ayak: 1.3, bt: 0.13, kp: [0.2, 0.3, 0.0] });
    for (const [us, d, H, bw] of [[2.62, 0.75, 1.6, 0.36], [3.42, 0.7, 1.5, 0.34], [3.62, 2.75, 1.66, 0.4]]) sanduka({ us, d1: d + 0.2, w: 0.4, L: 0, hb: 0, hc: 0, ht: 0, bas: H, bw, bt: 0.1, tas: 1 }); }
  /* Dışı: sade kesme taş duvar, kırma kiremit çatı (tahmin) */
  function dis() { const [u0, u1, d0, d1] = DIS, F = hat([u0, d1], [u1, d1]), l = u1 - u0, dl = [D4(KP[0] - u0, KP[1] - u0, 0.02, 2.15), D4(1.2 - u0, 2.25 - u0, 1.15, 2.2)]; pano("cndrDuvar", F, D4(0, l, -0.8, HD), 0, b1, dv, dl); for (const [p, q] of [[[u1, d1], [u1, d0]], [[u1, d0], [u0, d0]], [[u0, d0], [u0, d1]]]) { const M = hat(p, q); pano("cndrDuvar", M, D4(0, M.l, -0.8, HD), 0, b1, dv); } for (const q of dl) yanlar("cndrDuvar", F, [...q, q[0]].reverse(), -0.16, 0, [0.8, 0.8, 0.8]);
    for (const [p, q, h0, h1] of [[KP[0], KP[1], 0, 2.15], [1.2, 2.25, 1.15, 2.2]]) { const c = (p + q) / 2 - u0, w = q - p; kutu("cndrKufeki", F, c, h1, w + 0.4, 0.22, 0, 0.04, [0.8, 0.77, 0.7]); for (const e of [-1, 1]) kutu("cndrKufeki", F, c + e * (w / 2 + 0.1), h0, 0.2, h1 - h0, 0, 0.04, [0.8, 0.77, 0.7]); } for (let i = 1; i < 6; i++) tel("cndrDuzM", F, [[1.2 - u0 + (i * 1.05) / 6, 1.15], [1.2 - u0 + (i * 1.05) / 6, 2.2]], 0.012, -0.05, R.demir, 5); for (const h of [1.4, 1.68, 1.95]) tel("cndrDuzM", F, [[1.2 - u0, h], [2.25 - u0, h]], 0.012, -0.05, R.demir, 5);
    // Açık duran ahşap kanat ve eşik
    { const M = (x, h, z = 0) => I(KP[0] + 0.02 + z, DB1 + 0.1 - x, h); kutu(a + "Demir", M, 0.48, 0.03, 0.95, 2.1, 0, 0.05, R.ahsap); for (const h of [0.2, 0.85, 1.5]) kutu(a + "Demir", M, 0.48, h, 0.7, 0.5, 0.05, 0.065, kar(R.ahsap, 1.3)); } kt("cndrKufeki", KP[0] - 0.3, KP[1] + 0.3, d1 - 0.1, d1 + 0.4, -0.2, 0.0, [0.75, 0.72, 0.66], 2);
    for (const [e, h0, h1] of [[0.06, HD - 0.12, HD - 0.05], [0.14, HD - 0.05, HD + 0.03]]) kt("cndrKufeki", u0 - e, u1 + e, d0 - e, d1 + e, h0, h1, [0.76, 0.73, 0.66], 2, true); kirmaCati(S, o, "cndr", [u0 - 0.35, u1 + 0.35, d0 - 0.35, d1 + 0.35], HD + 0.06, 1.9, [(u0 + u1) / 2 - 0.05, (u0 + u1) / 2 + 0.05], (d0 + d1) / 2, R.kiremit, { arka: true }); kt("cndrKufeki", u0 - 0.5, u1 + 0.5, d1, d1 + 5.5, -0.3, -0.05, [0.62, 0.6, 0.55], 2); }
  const canli = (K0, sahne) => canliYap(S, K0, sahne, cndrMalzeme(S.cep), { at: (u, d, h) => { const p = I(u, d, h); return [p[0], p[2], -p[1]]; }, spot: [2.9, 8.2, 3.6], hedef: [0.6, 3.4, 0.4], guc: 11, isik: [["#f6f8fa", [1.6, 6.9, 3.4], 2.4, 10], ["#eef3f6", [1.7, 2.0, 3.4], 1.5, 7], ["#f2f5f7", [-1.9, 6.7, 3.2], 2.2, 8], ["#eef2f4", [-1.9, 2.0, 3.2], 1.5, 7]], gun: [a + "Gok"], bas: [], kam: [0.6, 7.2, 1.7], icerde(x, y, h) { const [u, d] = ab(x, y), z = h - g; return z > -0.2 && z < 5 && u > X0 - NIS && u < X1 + NIS && d > -0.2 && d < DB1 + 0.45; } });
  o.yap = () => { oda(); sandukalar(); dis(); };
  return o;
}
