// ŞEMS-İ TEBRÎZÎ CAMİİ VE TÜRBESİ (Konya, Şems Parkı)
// Dayanak: OpenStreetMap bina sınırı ve Wikimedia Commons'taki serbest fotoğraflar. Yükseklikler fotoğraf oranından kestirildi.
// Yerel eksen: P(a,b) a doğu, b kuzey; başlangıç türbe kolu ile caminin birleştiği iç köşe.
import { renk, B, uz, ccw, ofset, kutuP, cokgenP, icinde, temel, feneri, cepheYap, dizi } from "./yapi.js";
import { cubuk } from "./hudayi.js";
import { smMalzeme, semsIc, semsCanli } from "./sems-ic.js";

export const TA = [-6.25, -0.7, 0.75, 6.5], CA = [0.7, 10.3, -6.1, 9.3]; // türbe odası ve cami harimi: a0,a1,b0,b1
export const GEC = 3.4; // türbeyi harime açan kemerin ekseni (b)

export function sems(S) {
  const kay = S.t.kay || [0, 0], u = [0.9964, 0.085], v = [-0.085, 0.9964], P = (a, b) => [3.4 + u[0] * a + v[0] * b - kay[0], -2.7 + u[1] * a + v[1] * b - kay[1]], ab = (x, y) => { const X = x + kay[0] - 3.4, Y = y + kay[1] + 2.7; return [X * u[0] + Y * u[1], X * v[0] + Y * v[1]]; }, Q = (x, y) => [x - kay[0], y - kay[1]];
  const dk = (a0, a1, b0, b1) => ccw([P(a0, b0), P(a1, b0), P(a1, b1), P(a0, b1)]), G = S.ham(...P(2, -4)) + 0.12, H = 6.9;
  const TB = dk(-7.03, 0, 0, 10.1), CB = dk(0, 11, -6.83, 10.1), GB = dk(11, 14.3, -5.4, 9), MB = dk(-9.35, -7.03, 6.9, 10.1), MIN = P(-8.25, 8.55), KM = P(-3.45, 3.62), KAPI = 3.2;
  const meydan = ccw([[-16, -20], [30, -17], [31, 21], [16, 34], [2, 25], [-13, 12]].map((q) => Q(...q)));
  const dus = (x, y) => [TB, CB, GB, MB].some((p) => icinde(p, x, y)), engeller = [];
  const serbest = (x, y) => {
    const [a, b] = ab(x, y); if (a < -7.4 || a > 14.6 || b < -7.1 || b > 10.4) return undefined;
    if (engeller.some(([p, q, r, t]) => a > p - 0.2 && a < q + 0.2 && b > r - 0.2 && b < t + 0.2)) return false;
    if (Math.abs(b - KAPI) < 0.6 && a > 10 && a < 14.7) return true; if (a > 11.2 && a < 14.1 && b > -5.2 && b < 8.8) return true;
    if (a > CA[0] + 0.25 && a < CA[1] - 0.2 && b > CA[2] + 0.25 && b < CA[3] - 0.25) return true;
    if (Math.abs(b - GEC) < 0.95 && a > -1.2 && a < 1.2) return true;
    if (a > TA[0] + 0.25 && a < TA[1] - 0.2 && b > TA[2] + 0.25 && b < TA[3] - 0.25) return true;
    return dus(x, y) ? false : undefined;
  };
  const agaclar = [[17.6, -5.2, 0.62], [17.4, 0.4, 0.7], [17.5, 6.6, 0.66], [18.2, 11.4, 0.72]].map(([a, b, s]) => [...P(a, b), s]);
  const o = {
    merkez: P(-1.5, 1.5), yari: 9, on: [-0.55, -0.83], serbest, icKat: G + 0.05, tepe: 14, duz: [24, 46],
    yer: (x, y, b) => { const d = Math.hypot(x - P(3, 1)[0], y - P(3, 1)[1]), t = Math.min(1, Math.max(0, (d - 26) / 24)); return b + (G - 0.05 - b) * (1 - t * t * (3 - 2 * t)); },
    sil: (b) => /Şems-i Tebrizi|Şems-i Tebrîzî/.test(b.ad || "") || dus(...(b.m || [0, 0])), dolu: [TB, CB, GB, MB], alan: [["andezitZ", meydan]], agac: agaclar.map(([x, y, s]) => ["cinar", x, y, s]),
    vakit: "ogle", bakis: { u: [-0.5, -0.866], e: 0.24, d: 34 }, yuru: [...P(21, -3), ...P(15, KAPI)], engeller, P, ab, T: P, G, H, KM, icMerkez: P(3, 1.6), icMalzeme: smMalzeme, icCanli: (K, sahne) => semsCanli(o, S, K, sahne)
  };
  const W = (a, b, h) => [...P(a, b), G + h];
  o.ziyaret = () => [
    { yol: [W(-11, -16, 3.4), W(-6, -13, 1.8)], bak: W(-2, 1, 5.6), ad: "Şems Parkı", yazi: "Alâeddin Tepesi'nin yakınındaki bu küçük meydan Şems-i Tebrîzî'nin adını taşır. Kurşun külâhın altı türbe, yanındaki yapı camidir." },
    { yol: [W(2, -13.5, 1.8), W(17, -9.5, 1.8)], bak: W(11, 1, 3), ad: "Camekânlı giriş", yazi: "Taş duvarların önüne ahşap doğramalı bir giriş eklenmiştir. Türbeye bu kapıdan, caminin içinden geçilir." },
    { yol: [W(16.6, KAPI, 1.75), W(12.6, KAPI, 1.7), W(9.4, KAPI, 1.68)], bak: W(5.4, -5.6, 2.1), ad: "Camide", yazi: "Harim sade ve küçüktür. Kıble duvarında ahşap mihrap, iki yanında alçak pencereler, üstte renkli camlar vardır." },
    { yol: [W(6, KAPI + 0.3, 1.68), W(1.7, GEC + 0.05, 1.66)], bak: W(-3.4, 3.4, 1.25), ad: "Huzura giriş", yazi: "Mevlânâ'nın gönül dostu Şems, 1244'te Konya'ya geldi. Bu buluşma Mevlânâ'nın hayatını değiştirdi." },
    { yol: [W(-0.4, GEC, 1.66), W(-1.3, 1.45, 1.64)], bak: W(-3.9, 3.7, 1), ad: "Şems-i Tebrîzî", yazi: "Yeşil örtülü sanduka onun makamıdır. 1247'den sonra ortadan kayboldu. Konya'da vefat ettiği de şehirden ayrıldığı da rivayet edilir." },
    { yol: [W(-2.6, 1.3, 1.62), W(-5.5, 1.5, 1.66)], bak: W(-3, 4.4, 1.35), ad: "Sandukanın ayak ucu", yazi: "Sohbetleri Makâlât adıyla yazıya geçirildi. İran'daki Hoy şehrinde de ona ait olduğu kabul edilen bir kabir vardır." }
  ];
  o.insan = () => [[...P(-0.95, 5.2), G + 0.05, P(-3.4, 3.6), "dua", "amca", 1], [...P(4.2, 1.5), G + 0.05, P(5.4, -6), "bagli", "genc", 1], [...P(-7, -8), S.h(...P(-7, -8)), P(-3, 2), "dua", "hanim"]];
  o.yap = () => { if (S.ekAgac) S.ekAgac = S.ekAgac.filter(([, x, y]) => !dus(x, y)); dis(); giris(); minare(); cevre(); semsIc(S, o); };

  const tasR = "#8d8176", alt = (x, k = {}) => ({ x, w: 0.86, y: 0.95, h: 1.5, t: "duz", c: tasR, cm: "smSove", cg: 0.3, cik: 0.015, iz: "lokma", ir: "#33302c", ara: 0.2, ...k }), ust = (x, k = {}) => ({ x, w: 0.82, y: 4.05, h: 1.5, t: "duz", c: tasR, cm: "smSove", cg: 0.3, cik: 0.015, iz: "lokma", ir: "#b48a45", ara: 0.29, ...k });
  function yuz(a, b, L, kal = 0.45) {
    const F = cepheYap(S, "smMoloz", a, b, G, H, L, { kalin: kal }); // ahşap hatıl, köşe oluğu, saçak altı
    S.kutu("smAhsap", F.at(F.l / 2, 0.015), F.d, G + 3.18, F.l + 0.05, 0.07, 0.2, renk("#7a4a3c")); for (const q of L) if (q.ir === "#33302c") S.kutu("smAhsap", F.at(q.x, -0.24), F.d, G + q.y + q.h * 0.52, q.w, 0.05, 0.06, renk("#b98f4b")), S.kutu("smAhsap", F.at(q.x, -0.24), F.d, G + q.y, 0.06, 0.05, q.h, renk("#b98f4b"));
    return F;
  }
  const oluk = (a, b) => { const c = P(a, b); cubuk(S, "smBoya", [...c, G + 0.25], [...c, G + H + 0.02], 0.055, B, 8); for (const y of [1.4, 3.6, 5.7]) S.torna("smBoya", c, [[0.075, G + y], [0.075, G + y + 0.06]], 8); };
  function dis() {
    temel(S, "smMoloz", TB, G); temel(S, "smMoloz", CB, G);
    yuz(P(0, -6.83), P(11, -6.83), [alt(2.7), alt(8.5), ust(2.7), ust(5.6, { w: 0.62, y: 4.75, h: 0.95 }), ust(8.5)]);
    yuz(P(11, -6.83), P(11, 10.1), [alt(3.2), alt(6.4), { x: 6.83 + KAPI, w: 1.7, y: 0.02, h: 2.55, t: "yuvarlak", c: tasR, cm: "smSove", cg: 0.26, cik: 0.04, iz: "yok" }, alt(14.2), ust(3.2), ust(6.8), ust(10.4), ust(14.2)]);
    yuz(P(11, 10.1), P(-7.03, 10.1), [alt(3), alt(8.4), alt(14.2), ust(3), ust(8.4), ust(14.2)]);
    yuz(P(-7.03, 10.1), P(-7.03, 0), [alt(6.7), ust(6.7)]); yuz(P(-7.03, 0), P(0, 0), [alt(4.75), ust(4.75)]); yuz(P(0, 0), P(0, -6.83), [alt(2.65), ust(2.65)]);
    for (const [a, b] of [[-0.07, -6.75], [11.07, -6.75], [11.07, 10], [-7.1, 0.08], [-0.08, -0.08], [-7.1, 9.9], [11.07, 1.4]]) oluk(a, b);
    // Kurşun kaplı kırma çatılar, kahverengi saçak ve dere
    const d = ccw([P(0, -6.83), P(11, -6.83), P(11, 10.1), P(-7.03, 10.1), P(-7.03, 0), P(0, 0)]); S.silme("smBoya", d, G + H, 0.1, 0.3); S.silme("smSac", d, G + H + 0.1, 0.13, 0.42); S.silme("smBoya", d, G + H + 0.23, 0.05, 0.45); S.b("smBoya").duz(ofset(d, 0.42), null, G + H + 0.26);
    const kir = (m, L, W, dir, y, e) => S.kirma({ m, u: dir, L, W }, y, { tasma: 0.42, egim: e, ad: "kursun", alt: false, baca: false, r: renk("#c9ced3") }); kir(P(5.5, 1.63), 16.93, 11, v, G + H + 0.32, 0.3); kir(P(-2.6, 5.05), 10.1, 8.86, v, G + H + 0.32, 0.22);
    // Türbenin sekizgen kasnağı ve kurşun külâhı
    const faz = Math.PI / 8 + 0.085, R = 3.62, y0 = G + H + 0.15, y1 = G + 9.1, y2 = G + 14.1, sek = cokgenP(KM, R, 8, faz); sek.forEach((a, i) => { const b = sek[(i + 1) % 8], l = uz(a, b); cepheYap(S, "kursun", a, b, y0, y1 - y0, [], { kalin: 0.1, cam: false, r: renk("#8f9a97") }); for (let k = 0; k <= 4; k++) { const t = k / 4, q = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; cubuk(S, "smKenet", [...q, y0], [...q, y1], 0.028, B, 5); const e = [KM[0], KM[1], y2 - 0.1], g2 = ofset(sek, 0.16), a2 = g2[i], b2 = g2[(i + 1) % 8], q2 = [a2[0] + (b2[0] - a2[0]) * t, a2[1] + (b2[1] - a2[1]) * t]; cubuk(S, "smKenet", [...q2, y1 + 0.12], k % 4 ? [q2[0] + (e[0] - q2[0]) * 0.8, q2[1] + (e[1] - q2[1]) * 0.8, y1 + 0.12 + (e[2] - y1 - 0.12) * 0.8] : e, k % 4 ? 0.026 : 0.038, B, 5); } });
    S.silme("kursun", sek, y1 - 0.02, 0.14, 0.17); { const g2 = ofset(sek, 0.16), Y = S.b("kursun"), t = [...KM, y2]; g2.forEach((a, i) => { const b = g2[(i + 1) % 8], l = uz(a, b) / 4; Y.dort([...a, y1 + 0.11], [...b, y1 + 0.11], t, t, [0, 0, l, 0, l / 2, 1.5, l / 2, 1.5], renk(i % 2 ? "#c3c9ce" : "#d3d8dc")); }); }
    S.alem(KM, y2 - 0.12, 0.62);
  }
  function giris() { // ahşap doğramalı camekân
    const y0 = G + 0.62, y1 = G + 3.05, k = renk("#8a5230"), ka = renk("#6f3e25"); S.silme("mermer", GB, G - 0.6, 1.2, 0.05, renk("#d9d1c4")); const hat = [[P(11, -5.4), P(14.3, -5.4)], [P(14.3, -5.4), P(14.3, 9)], [P(14.3, 9), P(11, 9)]];
    for (const [a, b] of hat) {
      const l = uz(a, b), d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], at = (x, z = 0) => [a[0] + d[0] * x + d[1] * z, a[1] + d[1] * x - d[0] * z], on = l > 9, kx = 5.4 + KAPI, bos = (x) => on && Math.abs(x - kx) < 0.85; const n = Math.round(l / 1.2), w = l / n;
      const parca = (ad, x0, x1, y, h, kal, r, z = 0) => { for (const [p, q] of on ? [[x0, Math.min(x1, kx - 0.85)], [Math.max(x0, kx + 0.85), x1]] : [[x0, x1]]) if (q - p > 0.03) S.kutu(ad, at((p + q) / 2, z), d, y, q - p, kal, h, r, 1); };
      parca("mermer", 0, l, G, 0.6, 0.2, renk("#e4dccd")); parca("mermer", 0, l, G + 0.58, 0.07, 0.3, renk("#efe9dc")); parca("smLambri", 0, l, y0, 0.55, 0.07, k); for (const [y, h] of [[y0 + 0.53, 0.08], [y0 + 1.05, 0.05], [y1 - 0.6, 0.05], [y1 - 0.06, 0.08]]) parca("smAhsap", 0, l, y, h, 0.09, k);
      for (let i = 0; i <= n; i++) if (!bos(i * w)) S.kutu("smAhsap", at(i * w), d, y0, i % 3 ? 0.07 : 0.13, 0.1, y1 - y0, i % 3 ? k : ka, 1); for (let i = 0; i < n; i++) if (!bos((i + 0.22) * w)) S.kutu("smAhsap", at((i + 0.22) * w), d, y0 + 0.55, 0.035, 0.07, y1 - y0 - 0.55, k, 1);
      for (const [p, q] of on ? [[0, kx - 0.85], [kx + 0.85, l]] : [[0, l]]) S.b("smBuzlu").dort([...at(p), y0 + 0.55], [...at(q), y0 + 0.55], [...at(q), y1], [...at(p), y1], [0, 0, (q - p) / 2, 0, (q - p) / 2, 1, 0, 1]);
      if (on) { // kapı ve tabelası
        for (const e of [-0.85, 0.85]) S.kutu("smAhsap", at(kx + e), d, G + 0.05, 0.12, 0.14, y1 - G - 0.05, ka, 1); for (const e of [-1, 1]) { const m = at(kx + e * 0.8, -0.42), dd = [d[1], -d[0]]; S.kutu("smAhsap", m, dd, G + 0.12, 0.8, 0.05, 2.35, k, 1); S.kutu("smBuzlu", m, dd, G + 1.05, 0.56, 0.06, 1.2, B, 1); }
        S.kutu("mermer", at(kx, 0.42), d, G - 0.12, 2.5, 0.85, 0.2, renk("#e8e1d4")); S.kutu("duz", at(kx, 0.08), d, G + 2.62, 1.72, 0.07, 0.46, renk("#b99a55"), 1); S.levha("ŞEMS-İ TEBRİZİ", at(kx, 0.13), [d[1], -d[0]], G + 2.95, 1.64, 0.2, "#141a17", "#e6cf8d"); S.levha("CAMİİ VE TÜRBESİ", at(kx, 0.13), [d[1], -d[0]], G + 2.75, 1.64, 0.2, "#141a17", "#e6cf8d");
      }
    }
    S.silme("smBoyaK", GB, y1, 0.34, 0.1); S.silme("smBoyaK", GB, y1 + 0.34, 0.12, 0.3); S.silme("smBoya", GB, y1 + 0.46, 0.09, 0.42); { const [a, b, c, e] = [P(11, -5.8), P(14.7, -5.8), P(14.7, 9.4), P(11, 9.4)]; S.b("kursun").dort([...a, G + 3.98], [...b, y1 + 0.55], [...c, y1 + 0.55], [...e, G + 3.98], [0, 0, 1, 0, 1, 3.8, 0, 3.8], renk("#c9ced3")); for (const [p, q] of [[a, b], [e, c]]) S.b("smBoyaK").dort([...p, y1 + 0.4], [...q, y1 + 0.4], [...q, y1 + 0.55], [...p, G + 3.98], [0, 0, 1, 0, 1, 1, 0, 1]); }
    S.b("smLambri").dort([...P(11, -5.3), y1 + 0.02], [...P(14.2, -5.3), y1 + 0.02], [...P(14.2, 8.9), y1 + 0.02], [...P(11, 8.9), y1 + 0.02], [0, 0, 1, 0, 1, 4, 0, 4], renk("#d8b58f")); S.b("icDos").duz(GB, null, G + 0.04);
    // Ayakkabılık
    for (const b of [0.4, 6]) { const c = P(11.35, b), y = G + 0.05; for (const e of [-0.95, 0.95]) S.kutu("smAhsap", P(11.35, b + e), u, y, 0.4, 0.04, 1.9, k); for (let i = 0; i < 6; i++) S.kutu("smAhsap", c, v, y + 0.1 + i * 0.35, 1.9, 0.38, 0.03, k); engeller.push([11.1, 11.6, b - 1, b + 1]); }
  }
  function minare() { // beyaz, çokgen gövdeli tek şerefeli minare; altıgen delikli kaide
    const c = MIN, bz = renk("#f3f1ea"); S.kutu("smPetek", c, u, G - 0.5, 2.5, 3.1, 4.6); S.silme("smBeton", ccw(kutuP(c, u, 2.5, 3.1)), G + 4.05, 0.22, 0.08, bz); S.torna("smBeton", c, [[1.32, G + 4.25], [0.98, G + 6.1]], 12, bz, 2); S.torna("smBeton", c, [[0.98, G + 6.1], [0.86, G + 19.6]], 12, bz, 2);
    S.torna("smBeton", c, [[0.86, G + 19.6], [1.02, G + 20], [1.06, G + 20.3], [1.45, G + 20.8]], 24, bz, 3); S.kademe("smBeton", c, [[1.45, G + 20.8], [1.5, G + 20.95], [1.5, G + 21.05], [1.4, G + 21.05], [1.4, G + 21.9], [1.47, G + 21.92], [1.47, G + 22.02], [1.26, G + 22.02], [1.26, G + 21.05], [0.5, G + 21.05]], 24, bz, 3); for (let i = 0; i < 24; i++) { const t = (i / 24) * 6.2832; S.kutu("duz", [c[0] + 1.41 * Math.cos(t), c[1] + 1.41 * Math.sin(t)], [-Math.sin(t), Math.cos(t)], G + 21.2, 0.16, 0.03, 0.5, renk("#77766f")); }
    S.torna("smBeton", c, [[0.72, G + 21], [0.68, G + 25.6]], 12, bz, 2); S.kademe("smBeton", c, [[0.68, G + 25.5], [0.84, G + 25.65], [0.84, G + 25.85]], 16, bz); S.torna("kursun", c, [[0.9, G + 25.85], [0.48, G + 28.6], [0.03, G + 31]], 16, B, 4); S.alem(c, G + 30.9, 0.55); for (const y of [9, 13.5, 17.5]) S.kutu("duz", [c[0] - 0.02 - (0.98 - (y - 6) * 0.009) * 0.8, c[1] - (0.98 - (y - 6) * 0.009) * 0.55], [0.55, -0.83], G + y, 0.16, 0.12, 0.5, renk("#2b2b2a")); (S.serefe ||= []).push([...c, G + 21]);
  }
  function cevre() {
    const ir = renk("#23292a"); for (const [x, y] of agaclar) { const h = S.h(x, y); S.b("toprakK").duz(cokgenP([x, y], 0.72, 4, 0.87), null, h + 0.03); S.silme("smBeton", cokgenP([x, y], 0.72, 4, 0.87), h - 0.05, 0.1, 0.1, renk("#a9a49b")); for (const [r, z] of [[0.5, 0.35], [0.42, 0.85], [0.5, 1.3]]) for (let i = 0; i < 12; i++) { const t = (i / 12) * 6.2832, s = ((i + 1) / 12) * 6.2832; cubuk(S, "demir", [x + r * Math.cos(t), y + r * Math.sin(t), h + z], [x + r * Math.cos(s), y + r * Math.sin(s), h + z], 0.012, ir, 5); } for (let i = 0; i < 6; i++) { const t = (i / 6) * 6.2832, p = (r, z) => [x + r * Math.cos(t), y + r * Math.sin(t), h + z]; cubuk(S, "demir", p(0.62, 0), p(0.5, 0.35), 0.012, ir, 5); cubuk(S, "demir", p(0.5, 0.35), p(0.42, 0.85), 0.012, ir, 5); cubuk(S, "demir", p(0.42, 0.85), p(0.5, 1.3), 0.012, ir, 5); } }
    for (const q of [[-9, -9], [6, -13], [19, -12], [20, 16]]) feneri(S, P(...q)); for (const [a, b, d] of [[19.5, -2, v], [19.5, 4, v], [-3, -12, u]]) { const c = P(a, b), h = S.h(...c); for (let i = 0; i < 3; i++) S.kutu("smAhsap", [c[0] - d[1] * (i - 1) * 0.15, c[1] + d[0] * (i - 1) * 0.15], d, h + 0.42, 1.8, 0.12, 0.045, renk("#8a5230")); for (const e of [-0.7, 0.7]) S.kutu("demir", [c[0] + d[0] * e, c[1] + d[1] * e], d, h, 0.06, 0.42, 0.42, ir); }
  }
  return o;
}

// Aynı parktaki İshak Paşa (Emir İshak Bey) Türbesi kendi modeliyle, arkasında caminin aslıyla açılır
export function semsKomsu(S, o) {
  if (!o?.yap) return o; const m = sems(S), sil = o.sil, yap = o.yap, mz = o.icMalzeme;
  o.sil = (b) => sil?.call(o, b) || m.sil(b); o.yap = function () { yap.call(o); m.yap(); }; o.dolu = [...(o.dolu || []), ...m.dolu]; o.alan = [...(o.alan || []), ...m.alan]; o.agac = [...(o.agac || []), ...m.agac]; o.icMalzeme = () => ({ ...m.icMalzeme(), ...(mz ? mz() : {}) }); return o;
}
