// SARI SALTUK MAKAMI (İznik): dört ayak üstünde kubbeli, yanları açık küçük türbe; önündeki eski duvar ve basamaklı geçit, zeytinlik.
// Dayanak: Commons fotoğrafları (Acar54, CC BY-SA 3.0; İsosfer, CC BY-SA 4.0) ve OpenStreetMap'teki merdiven yolu ile duvar çizgisi.
// Fotoğraflarda karşılıklı iki yüz görünüyor. Yan yüzlerin de aynı kemerle açıldığı ve planın kare olduğu kabul edildi.
import { B, renk, uz, ccw } from "./yapi.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { yuz, sekilN, dortN } from "./bursa-ortak.js";
import { D2, PI2, boslukN, kemerTasli, kirpiSacak, akinti, nem, yuzS, yaprakAt, obek } from "./hamza-bey-orgu.js";
import { ssMalzeme, R, MD } from "./sari-saltuk-doku.js";
import { yasli } from "./bulut-c-yas.js";
import { turler } from "./bulut-c-cevre.js";

// Tane, liken ve yağmur izi: fotoğraftaki yıpranmaya göre, ek doku belleği istemeden
const YAS = { ssDuvar: { tane: 0.45, liken: 0.3, iz: 0.35, ton: [1.14, 1.07, 0.97], lk: [0.33, 0.32, 0.28] }, ssMoloz: { ton: [1.12, 1.02, 0.94], tane: 0.5, liken: 0.35, iz: 0.3, lk: [0.33, 0.32, 0.28] }, ssEski: { tane: 0.45, liken: 0.35, iz: 0.35, lk: [0.33, 0.32, 0.28] }, ssDuz: { tane: 0.35, liken: 0.25, iz: 0.3, lk: [0.33, 0.32, 0.28] }, ssMer: { tane: 0.35, liken: 0.25, iz: 0.3, lk: [0.33, 0.32, 0.28] } };

const E0 = -2.3 * D2, ex = Math.cos(E0), ey = Math.sin(E0), C = [-0.4, 0.4], HY = 2.75, AY = 0.86, IC = HY - AY, W = 1.26, UV = 1 / MD;
const K = (a, b) => [C[0] + ex * a - ey * b, C[1] + ey * a + ex * b]; // a doğuya, b kuzeye
// Bütün konumlar kaydın kendi noktasına göredir (sahne ekseninden 2,4 m doğu, 8,9 m güney düşülmüştür)
const DV = [[-137.4, 21.9], [-78.4, 19.6], [-24, 13.7], [19.4, 10.9], [59.5, 8.8], [127.6, 4.4]], dvY = (x) => { for (let i = 1; i < DV.length; i++) if (x <= DV[i][0]) { const [a, b] = [DV[i - 1], DV[i]]; return a[1] + ((x - a[0]) * (b[1] - a[1])) / (b[0] - a[0]); } return DV.at(-1)[1]; };
export function sariSaltuk(S) {
  const r = rasgele(1293), g = S.ham(...C) + 0.02, dG = 0.24, YS = 2.22, H = 4.05, HD = 1.9, w = (a, b, h) => [...K(a, b), g + h];
  const kare = (h) => ccw([K(-h, -h), K(h, -h), K(h, h), K(-h, h)]), sert = (x0, x1) => ccw([[x0, dvY(x0) - 1.7], [x1, dvY(x1) - 1.7], [x1, dvY(x1)], [x0, dvY(x0)]]), GX = [-0.95, 0.25]; // GX: geçidin doğu-batı sınırları
  S.v = { ...S.v, yol: S.v.yol.filter((y) => y[0] !== "steps"), duvar: S.v.duvar.filter((d) => !(d[2].length > 16 && Math.abs(d[2][0] - 280.9) < 1)) }; // haritadaki uzun duvarı aşağıda kendi biçimiyle kuruyoruz
  const el = [["zeytin", 5.2, 1.7, 1.1], ["zeytin", 4.8, -4.5, 1.0], ["zeytin", -6, 2.5, 1.05], ["zeytin", -6.6, -3.7, 1.15], ["badem", 7.4, 6.4, 0.75], ["badem", -4.6, 6.2, 0.62], ["zeytin", -1, -8.5, 0.95], ["zeytin", -12, 5.5, 1.05], ["zeytin", -12.4, -0.5, 1.1], ["zeytin", 10.6, 4.5, 1.0], ["zeytin", 10.8, -1.5, 1.15], ["zeytin", 5.2, -10.7, 1.05], ["zeytin", -7, -10.1, 1.0], ["zeytin", -13.4, -7.1, 1.1], ["zeytin", 11.6, -8.1, 0.95], ["zeytin", 16.6, 1.3, 1.05], ["zeytin", 17.6, -5.1, 1.1], ["zeytin", -18.4, 2.9, 1.0], ["zeytin", -19.4, -4.1, 1.15], ["zeytin", -0.9, -15.6, 1.05], ["zeytin", 6.6, -17.1, 1.1], ["zeytin", -9.4, -17.1, 1.0], ["zeytin", 22.6, -1.1, 1.0], ["zeytin", -25.4, -0.1, 1.1]];
  const o = {
    merkez: C, yari: 3.4, on: [-ey, ex], tepe: 5.9, yayDar: [-8, 5], kamBos: (x, y) => { const q = Math.hypot(x - C[0], y - C[1]); return q > 6 && q < 20 ? Math.max(g, S.ham(x, y)) + 1.5 : undefined; }, vakit: "ogle", yer: (x, y, h) => (Math.hypot(x - C[0], y - C[1]) < 14 ? g - 0.02 + (h - g + 0.02) * Math.max(0, (Math.hypot(x - C[0], y - C[1]) - 9) / 5) : h), dolu: [kare(HY), ...[[-60, -22], [-22, GX[0] - 3.4], [GX[0] - 3.4, GX[0]], [GX[1], 18], [18, 58]].map(([a, b]) => sert(a, b))], sil: (b) => Math.hypot(b.m[0] - C[0], b.m[1] - C[1]) < 6,
    alan: [], agac: [["cinar", C[0] + 7.2, C[1] + 1.4, 1.35, "zeytin"], ["cinar", C[0] - 5.8, C[1] + 5.0, 1.3, "zeytin"], ["cinar", C[0] + 6.4, C[1] - 6.6, 1.2, "zeytin"], ["cinar", C[0] - 7.4, C[1] - 3.2, 1.2, "zeytin"]], yama: { m: [-0.4, 4.9], y: 18 }, bakis: { u: [Math.cos(75 * D2), Math.sin(75 * D2)], e: 0.27, d: 11.6 }, yuru: [-0.35, 3.7, ...C], icMalzeme: (...a) => yasli(ssMalzeme(...a), YAS)};
o.insanOto = 0; o.insan = () => [[...K(-2.05, 4.0), S.h(...K(-2.05, 4.0)), K(0, 0), "dua", "amca"]];
  o.bakisSec = () => { o.bakis.d = globalThis.innerWidth < globalThis.innerHeight * 0.8 ? 17 : 11.6; }; // dar telefon ekranında yapının tamamı sığsın
  const ye = (p, h = 1.65) => [p[0], p[1], S.h(p[0], p[1]) + h]; // göz yerden
  o.ziyaret = () => [
    { yol: [[-10.4, 17.4, g + 4.2], [-6.4, 15.5, g + 1.8]], bak: [-0.8, 11.5, g + 1.5], ad: "Geçit", yazi: "Yol, eski bir duvarın dibinden geçer. Türbeye duvarın üstünden aşan basamaklarla ulaşılır." },
    { yol: [[-0.35, 11.1, g + 3.6], [-0.35, 9.8, g + 3.3]], bak: w(0, 0, 2.5), ad: "Sarı Saltuk makamı", yazi: "Sarı Saltuk, 13. yüzyılda Türkmenlerle birlikte Dobruca'ya geçen gazi bir derviştir. Burası onun makamıdır. Asıl kabrinin Romanya'daki Babadağı'nda olduğu kabul edilir." },
    { yol: [[-0.35, 6.3, g + 1.75], w(0.3, 4.3, 1.68)], bak: w(0, 0, 1.0), ad: "Makam kabri", yazi: "Yeşil çerçeveli makam kabri dört ayağın ortasındadır. Burada ayakta, sessizce Fâtiha okunur." },
    { yol: [w(-5.2, -4.2, 1.8), w(-1.6, -7.4, 1.65)], bak: w(0.1, 0, 2.7), ad: "Taş ve tuğla örgü", yazi: "Ayaklarda bir sıra taşı tuğla sıraları izler. Kemerlerde taşlar tuğla demetleriyle dönüşümlü dizilmiştir. Saçak altını iki sıra testere dişi tuğla dolanır." },
    { yol: [ye(w(8, 4, 0)), ye(w(6.4, 7.6, 0))], bak: w(0, 0, 3.4), ad: "Zeytinlik içinde", yazi: "Kubbe yassı kiremitle örtülüdür. Türbe bugün zeytin ve meyve ağaçları arasında durur." }
  ];
  o.yap = () => { turler(S, o); ayikla(); turbe(); kabir(); duvar(); mezarlik(); ot(); };
  const F_ = (a, b, z = g) => yuzS(S, yuz(S, a, b, z)), dv = (F, ad, sh, z, kal, c = B) => F.sek(ad, sh, z, kal, c, UV), kis = (c, k) => c.map((q) => q * k);
  function ayikla() { const es = S.serpistir; S.serpistir = function (b) { const d = es.call(this, b), dis = ([x, y]) => !(x > -28 && x < 28 && y > -21 && y < 24.4); for (const t of ["cinar", "servi", "cam"]) if (d.agac?.[t]) d.agac[t] = d.agac[t].filter((q) => dis(q) || (/cali|kaya/.test(q[3] || "") && Math.hypot(q[0] - C[0], q[1] - C[1]) > 5.5 && Math.abs(q[0] - C[0]) > 1.6 && q[1] < dvY(q[0]) - 2.3)); d.agac.cinar.push(...el.map(([t, x, y, s]) => [x, y, s, t])); if (d.lamba) d.lamba = d.lamba.filter(dis); return d; }; }

  /* ================= Türbe ================= */
  function turbe() {
    const P = kare(HY), yay = (R1, H1, n = 32) => Array.from({ length: n + 1 }, (_, i) => { const f = Math.PI * (1 - i / n); return [R1 * Math.cos(f), dG + YS + H1 * Math.sin(f)]; }), kem = yay(W, 1.34);
    P.forEach((a, i) => {
      const F = F_(a, P[(i + 1) % 4]), h = HY; dv(F, "ssDuvar", sekilN(dortN(-h + 0.012, h - 0.012, -0.3, H), [boslukN(kem, dG - 0.05)]), -AY, AY);
      kemerTasli(F, "ssDuz", kem, 0.36, 0, [[0.2, R.tas], [0.045, R.tugla], [0.045, R.tugla], [0.045, R.tugla]], r, { derz: R.derz, kal: 0.018 }); F.serit("ssDuz", yay(W + 0.4, 1.34 + 0.4).reverse(), 0.045, 0.014, { kapali: false, r: R.tugla[1] });
      akinti(F, "ssEski", -h, h, H, 1); for (const s of [-1, 1]) nem(F, "ssEski", s < 0 ? -h : W, s < 0 ? -W : h, 0, 1.1);
      { // Ayakların ve kemerin iç yüzü: örgü derinlik yönünde yatay sürer
        const Y = S.b("ssDuvar"), I = S.b("ssDuz"), e = 0.006; for (const s of [-1, 1]) Y.dort(F.V(s * (W - e), dG, 0), F.V(s * (W - e), dG, -AY), F.V(s * (W - e), dG + YS, -AY), F.V(s * (W - e), dG + YS, 0), [0.1, dG * UV, 0.1 + AY * UV, dG * UV, 0.1 + AY * UV, (dG + YS) * UV, 0.1, (dG + YS) * UV]);
        for (let k = 1; k < kem.length; k++) { const q = ([x, z]) => [x * (1 - e), dG + YS + (z - dG - YS) * (1 - e)], a2 = q(kem[k - 1]), b2 = q(kem[k]), m = k % 6, c = m === 3 ? kis(R.tugla[k % 4], 1.25) : kis(R.tas[((k / 6) | 0) % 4], 0.82); I.dort(F.V(...a2, 0), F.V(...b2, 0), F.V(...b2, -AY), F.V(...a2, -AY), [0, k * 0.1, 0, k * 0.1 + 0.1, 0.5, k * 0.1 + 0.1, 0.5, k * 0.1], c); }
      }
      // Kemer ağzındaki taş yastıklar, ahşap kiriş ve taş eşik
      for (const s of [-1, 1]) { F.kutu("ssDuz", s * (W + 0.02), dG + YS - 0.14, -AY / 2, 0.2, 0.07, AY + 0.05, R.tas[0]); F.kutu("ssDuz", s * (W + 0.005), dG + YS - 0.07, -AY / 2, 0.28, 0.08, AY + 0.1, R.tas[2]); }
      F.kutu("ssAhsap", 0, dG + YS + 0.01, -0.13, 2 * W + 0.1, 0.13, 0.13, R.kiris); F.kutu("ssAhsap", 0, dG + YS + 0.01, -AY + 0.12, 2 * W + 0.1, 0.12, 0.12, kis(R.kiris, 0.75)); F.kutu("ssBeton", 0, -0.3, -AY / 2 + 0.1, 2 * W, dG + 0.3, AY + 0.3, R.zemin);
    });
    // Döşeme, sıvası dökülmüş pandantif ve kubbe içi
    S.b("ssBeton").dort(w(-IC, -IC, dG), w(IC, -IC, dG), w(IC, IC, dG), w(-IC, IC, dG), [0, 0, 2, 0, 2, 2, 0, 2], R.zemin);
    { const Y = S.b("ssIc"), N = 64, J = 8, q = IC * Math.SQRT2, yb = dG + YS - 0.02, V = (t, R1, h, z) => { const l = Math.hypot(R1, z) || 1, c = Math.cos(t + E0), s = Math.sin(t + E0); Y.v(C[0] + c * R1, C[1] + s * R1, g + h, [(-c * R1) / l, -z / l, (s * R1) / l], t * 0.8, h * 0.5, R.ic); }, ag = (b0, m) => { for (let j = 0; j < m; j++) for (let i = 0; i < N; i++) { const a = b0 + j * (N + 1) + i; Y.i.push(a, a + N + 1, a + N + 2, a, a + N + 2, a + 1); } }; let b0 = Y.p.length / 3, kz = (H - yb - 0.02) / IC;
      for (let j = 0; j <= J; j++) for (let i = 0; i <= N; i++) { const t = (i / N) * PI2, rs = Math.min(q, IC / Math.max(Math.abs(Math.cos(t)), Math.abs(Math.sin(t)))), R1 = rs + (IC - rs) * (j / J), z = Math.sqrt(Math.max(0, q * q - R1 * R1)); V(t, R1, yb + z * kz, z); } ag(b0, J); b0 = Y.p.length / 3; for (let j = 0; j <= 10; j++) for (let i = 0; i <= N; i++) { const f = (j / 10) * (Math.PI / 2), R1 = Math.max(0.004, IC * Math.cos(f)); V((i / N) * PI2, R1, H + 1.05 * Math.sin(f), 1.05 * Math.sin(f)); } ag(b0, 10); }
    // Testere dişi saçak, üstünde otlu toprak dam ve yassı kiremitli kubbe
    let [y, d] = kirpiSacak(S, "ssDuz", P, g + H, { sira: 3, dis: 0.17, h: 0.075, ara: 0.045, cik: 0.055, derz: R.derz, renkler: R.dis, r }); const h = HY + d + 0.04, N = 4 * 22; S.silme("ssDuz", P, y, 0.05, d + 0.05, R.tugla[1]); y += 0.05;
    { const Y = S.b("ssPul"), kr = (t) => h / Math.max(Math.abs(Math.cos(t)), Math.abs(Math.sin(t))), v = (q, t, z) => [C[0] + q * Math.cos(t + E0), C[1] + q * Math.sin(t + E0), y + z]; for (let c = 0; c < 3; c++) for (let i = 0; i < N; i++) { const t0 = (i / N) * PI2, t1 = ((i + 0.97) / N) * PI2, k0 = c / 3, k1 = (c + 1.05) / 3, q = (t, k) => kr(t) + (1.97 - kr(t)) * k, z = 0.045 + r() * 0.015, ton = kis(R.pul[(r() * 6) | 0], 0.85 + r() * 0.2); Y.dort(v(q(t0, k0), t0, k0 * 0.2 + z), v(q(t1, k0), t1, k0 * 0.2 + z), v(q(t1, k1), t1, k1 * 0.2 + 0.01), v(q(t0, k1), t0, k1 * 0.2 + 0.01), [0, 0, 0.2, 0, 0.2, 0.2, 0, 0.2], ton); Y.dort(v(q(t0, k0), t0, k0 * 0.2 - 0.01), v(q(t1, k0), t1, k0 * 0.2 - 0.01), v(q(t1, k0), t1, k0 * 0.2 + z), v(q(t0, k0), t0, k0 * 0.2 + z), [0, 0, 0.2, 0, 0.2, 0.05, 0, 0.05], kis(ton, 0.6)); } const D0 = kare(h), D1 = kare(1.8); D0.forEach((a, i) => { const j = (i + 1) % 4; Y.dort([...a, y], [...D0[j], y], [...D1[j], y], [...D1[i], y], [0, 0, 2, 0, 2, 0.4, 0, 0.4], kis(R.pul[3], 0.7)); }); }
    y += 0.2; { const Y = S.b("ssPul"), RK = 2.0, HK = 0.92, SR = 11; const nk = (t, f, e) => { const q = Math.max(0.01, RK * Math.cos(f) + e * Math.cos(f)), z = HK * Math.sin(f) + e * Math.sin(f); return [C[0] + q * Math.cos(t), C[1] + q * Math.sin(t), y + z]; };
      for (let c = 0; c < SR; c++) { const f0 = (c / SR) * (Math.PI / 2), f1 = Math.min(Math.PI / 2, ((c + 1.12) / SR) * (Math.PI / 2)), n = Math.max(7, Math.round((PI2 * RK * Math.cos(f0)) / 0.27)), kay = r(); for (let i = 0; i < n; i++) { const t0 = ((i + kay) / n) * PI2, t1 = ((i + kay + 0.95) / n) * PI2, e = 0.045 + r() * 0.022, tm = (t0 + t1) / 2, ton = kis(R.pul[(r() * 6) | 0], 0.84 + r() * 0.22), A = nk(t0, f0, e), M_ = nk(tm, f0 - 0.012, e + 0.012), Z = nk(t1, f0, e), U = nk(tm, f1, 0.018), A1 = nk(t0, f1, 0.008), Z1 = nk(t1, f1, 0.008), u = r(); Y.dort(A, M_, U, A1, [u, 0, u + 0.1, 0, u + 0.1, 0.2, u, 0.2], ton); Y.dort(M_, Z, Z1, U, [u + 0.1, 0, u + 0.2, 0, u + 0.2, 0.2, u + 0.1, 0.2], ton); Y.dort(nk(t0, f0, -0.02), nk(t1, f0, -0.02), Z, A, [0, 0, 0.2, 0, 0.2, 0.05, 0, 0.05], kis(ton, 0.5)); } } S.torna("ssPul", C, [[RK, y - 0.1], ...Array.from({ length: 9 }, (_, i) => { const f = (i / 8) * (Math.PI / 2); return [Math.max(0.01, RK * Math.cos(f)), y + HK * Math.sin(f)]; })], 40, kis(R.pul[3], 0.55)); S.torna("ssPul", C, [[0.17, y + HK - 0.02], [0.15, y + HK + 0.06], [0.02, y + HK + 0.09]], 10, R.pul[1]); }
    o.damY = y;
  }
  function kabir() { // koyu yeşil çerçeveli makam kabri; uzun ekseni doğu-batı
    const u = [ex, ey], k = (a, b, L, G, h0, h1, ad, c) => S.kutu(ad, K(a, b), u, g + dG + h0, L, G, h1 - h0, c, 0.9), L = 2.1, G = 0.92; k(0, 0, L + 0.36, G + 0.36, 0, 0.09, "ssHali", R.hali); for (const s of [-1, 1]) { k(0, s * (G / 2 - 0.05), L, 0.1, 0.09, 0.36, "ssBoya", R.yesil); k(s * (L / 2 - 0.05), 0, 0.1, G, 0.09, 0.36, "ssBoya", R.yesil); k(0, s * (G / 2 - 0.05), L + 0.04, 0.14, 0.36, 0.4, "ssMer", R.ak); k(s * (L / 2 - 0.05), 0, 0.14, G + 0.04, 0.36, 0.4, "ssMer", R.ak); } k(0, 0, L - 0.2, G - 0.2, 0.05, 0.31, "ssHali", R.hali);
    { const F = F_(K(-L / 2 - 0.02, 0.5), K(-L / 2 - 0.02, -0.5), g + dG), t = Array.from({ length: 11 }, (_, i) => { const a = (i / 10) * Math.PI; return [0.17 * Math.cos(a), 0.84 + 0.17 * Math.sin(a)]; }); F.sek("ssHali", sekilN([[-0.17, 0.05], [0.17, 0.05], ...t]), -0.1, 0.11, R.hali, 0.5); } k(L / 2 - 0.05, 0, 0.09, 0.3, 0.38, 0.72, "ssBoya", R.yesil);
  }

  /* ================= Duvar ve geçit ================= */
  function duvar() {
    const kes = (x0, x1, y0, y1, h0, h1, ad = "ssMoloz", c = B) => { const n = Math.max(1, Math.round((x1 - x0) / 8)); for (let i = 0; i < n; i++) { const a = x0 + ((x1 - x0) * i) / n, b = x0 + ((x1 - x0) * (i + 1)) / n, F = F_([b, dvY(b) + y1], [a, dvY(a) + y1]), zz = S.h((a + b) / 2, dvY(a)) - g; dv(F, ad, sekilN(dortN(-F.l / 2 - 0.01, F.l / 2 + 0.01, h0 + zz, h1 + zz)), -(y1 - y0), y1 - y0, c); } };
    const uzun = (x0, x1) => { kes(x0, x1, -0.55, 0, -1, HD); kes(x0, x1, -1.75, -1.35, -1, HD - 0.18, "ssBeton", R.beton); kes(x0, x1, -1.36, -0.54, -0.6, HD - 0.4, "ssBeton", renk("#7d7a55")); }; for (const [a, b] of [[-137.4, -78.4], [-78.4, -24], [-24, GX[0]], [GX[1], 19.4], [19.4, 59.5], [59.5, 127.6]]) uzun(a, b);
    for (let i = 0; i < (S.cep ? 80 : 190); i++) { const x = -23.4 + r() * 42; if (x > GX[0] - 0.2 && x < GX[1] + 0.2) continue; const q = 0.18 + r() * 0.34, y = dvY(x) - 0.27 + (r() - 0.5) * 0.3; S.kutu("ssDuz", [x, y], [1, r() * 0.3 - 0.15], g + HD - 0.04, q, 0.2 + r() * 0.2, 0.06 + r() * 0.12, kis([R.dip, R.tas[3], R.tugla[1]][(r() * 3) | 0], 0.75 + r() * 0.2)); }
    // Geçit: kuzeyde duvara koşut on basamak, üstte sahanlık, güneyde aşağı on basamak
    const N = 10, h = HD / N, gy = dvY(C[0]), bs = (m, u, L, G, y1, c) => S.kutu("ssBeton", m, u, g - 0.4, L, G, y1 + 0.4, c, 0.8), t = 0.3, G1 = 1.25; for (let i = 0; i < N; i++) bs([GX[0] - (N - i) * t + t / 2 + 0.01, gy + G1 / 2 + 0.12], [1, 0], t + 0.02, G1, (i + 1) * h, kis(R.beton, i % 2 ? 1 : 0.93)); bs([(GX[0] + GX[1]) / 2, gy - 0.8 + G1 / 2 + 0.06], [1, 0], GX[1] - GX[0], G1 + 1.84, HD, R.beton); const g0 = gy - 1.72; for (let i = 0; i < N; i++) bs([(GX[0] + GX[1]) / 2, g0 - (i + 0.5) * t], [1, 0], GX[1] - GX[0], t + 0.02, HD - (i + 1) * h + 0.001, kis(R.beton, i % 2 ? 1 : 0.93));
    // Merdivenin dışındaki eğimli duvar ve paslı yeşil parmaklıklar
    { const x0 = GX[0] - N * t, F = F_([GX[1] + 0.02, gy + G1 + 0.36], [x0, gy + G1 + 0.36]), l = F.l / 2; dv(F, "ssMoloz", sekilN([[-l, -0.8], [l, -0.8], [l, 0.2], [l - N * t, HD + 0.12], [-l, HD + 0.12]]), -0.26, 0.26); const E = F_([GX[1] + 0.02, gy], [GX[1] + 0.02, gy + G1 + 0.36]); dv(E, "ssMoloz", sekilN(dortN(-E.l / 2, E.l / 2, -0.8, HD + 0.12)), -0.24, 0.24); }
    const kor = (a, b, h0) => { const L = uz(a, b), n = Math.max(2, Math.round(L / 0.16)), P = (k, z) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k + z]; for (const z of [0.08, h0]) cubuk(S, "ssDemir", P(0, z), P(1, z), z > 0.5 ? 0.026 : 0.016, z > 0.5 ? R.pas : R.demir, 6); for (let i = 0; i <= n; i++) cubuk(S, "ssDemir", P(i / n, i % n ? 0.08 : -0.1), P(i / n, h0), i % n ? 0.008 : 0.022, R.demir, 5); }; const z = g, yk = gy + G1 + 0.23; kor([GX[0] - N * t + 0.1, yk, z + 0.2], [GX[0], yk, z + HD + 0.12], 0.95); kor([GX[0], yk, z + HD + 0.12], [GX[1] - 0.1, yk, z + HD + 0.12], 0.95); kor([GX[1] - 0.1, yk, z + HD + 0.12], [GX[1] - 0.1, gy - 0.1, z + HD + 0.12], 0.95); for (const x of [GX[0] + 0.05, GX[1] - 0.05]) kor([x, g0, z + HD], [x, g0 - N * t, z + 0.05], 0.92);
    // Türbeye giden dar beton yol
    for (let i = 0; i < 5; i++) { const y0 = g0 - N * t - i * 0.78, y1 = Math.max(C[1] + HY - 0.1, y0 - 0.76); if (y0 > y1) S.b("ssBeton").dort([-0.85, y1, g + 0.05], [0.12, y1, g + 0.05], [0.12, y0, g + 0.05], [-0.85, y0, g + 0.05], [0, 0, 0.5, 0, 0.5, 0.4, 0, 0.4], kis(R.beton, 0.9 + r() * 0.14)); }
    // Yol kenarındaki kahverengi yön tabelası (yazısız)
    { const q = [1.2, gy + 0.35], y = S.h(...q); S.torna("ssDemir", q, [[0.03, y], [0.03, y + 2.9]], 8, renk("#8c8f8c")); S.kutu("ssBoya", [q[0], q[1] + 0.04], [1, 0], y + 2.3, 0.7, 0.03, 0.55, renk("#6f2b1c")); S.kutu("ssBoya", [q[0], q[1] + 0.045], [1, 0], y + 2.34, 0.62, 0.03, 0.47, renk("#7c3322")); }
  }
  function mezarlik() { // yolun kuzeyindeki alçak taş duvar ve parmaklığı
    const y = (x) => 23.5 - (x + 0.2) * 0.0635; for (let x = -60; x < 60; x += 6) { const a = [x, y(x)], b = [x + 6, y(x + 6)], h = S.h(x + 3, y(x + 3)) - g, F = F_(a, b); dv(F, "ssMoloz", sekilN(dortN(-3.02, 3.02, h - 0.6, h + 0.75)), -0.4, 0.4, renk("#efd9cf")); F.kutu("ssBeton", 0, h + 0.75, -0.2, 6.04, 0.08, 0.5, renk("#d8d4ca")); const c = renk("#2c4a46"); for (const z of [0.95, 1.55]) cubuk(S, "ssDemir", F.V(-3, h + z, -0.2), F.V(3, h + z, -0.2), 0.016, c, 5); const n = Math.abs(x) < 30 && !S.cep ? 30 : 12; for (let i = 0; i < n; i++) { const k = -3 + (i + 0.5) * (6 / n); cubuk(S, "ssDemir", F.V(k, h + 0.83, -0.2), F.V(k, h + 1.68, -0.2), 0.01, c, 4); } }
  }
  function ot() { // duvar üstü, dam ve türbe çevresindeki yabani otlar
    const AT = yaprakAt(S, "ssYap", r, ["#5c7a35", "#6f8b42", "#4a662c", "#83924f", "#8f8a55"].map((c) => renk(c))), cep = S.cep; for (let i = 0; i < (cep ? 40 : 130); i++) { const a = r() * PI2, q = 3.2 + r() * 5.5, p = [C[0] + q * Math.cos(a), C[1] + q * Math.sin(a)], [x, y] = p; if (Math.max(Math.abs(x - C[0]), Math.abs(y - C[1])) < HY + 0.3 || (Math.abs(x + 0.35) < 1 && y > C[1]) || y > dvY(x) - 1.9) continue; obek(AT, r, p, S.h(...p), 0.2 + r() * 0.25, 0.2 + r() * 0.35, cep ? 14 : 34); }
    for (let i = 0; i < (cep ? 30 : 80); i++) { const x = -22.4 + r() * 42; if (x > GX[0] - 0.4 && x < GX[1] + 0.4) continue; obek(AT, r, [x, dvY(x) - 0.95 + (r() - 0.5) * 0.4], g + HD - 0.42, 0.22 + r() * 0.2, 0.25 + r() * 0.3, cep ? 12 : 26); }
    for (let i = 0; i < 26; i++) { const s = (i % 4) * (Math.PI / 2) + E0, k = (r() - 0.5) * 4.6, d = 2.5 + r() * 0.25, p = [C[0] + d * Math.cos(s) - k * Math.sin(s), C[1] + d * Math.sin(s) + k * Math.cos(s)]; obek(AT, r, p, (o.damY || g + 4.7) - 0.1, 0.09 + r() * 0.08, 0.12 + r() * 0.14, 12); }
  }
  return o;
}
