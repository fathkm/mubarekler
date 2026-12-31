// ŞİRVANLI BABA (YUKARI TÜRBE, Amasya): bitişik iki kare yapı; sağda (batıda) mescit, solda (doğuda) biraz geride türbe. Moloz taş ve ince tuğla sıraları, kirpi saçaklar, kiremit kaplı iki kubbe, mescit kapısının önünde ahşap sundurma.
// Dayanak: Şenay Bakır'ın Commons'taki 2023 tarihli fotoğrafı (CC BY-SA 4.0; bugünkü durum), Kültür ve Turizm Bakanlığı'nın sayfası (iki yapının da kare planlı ve kubbeli, girişin kuzeyde oluşu), OSM'deki bina sınırı.
// Tahminler: doğu, batı ve güney yüzlerinin pencereleri (fotoğrafı yok, örgü düz sürdürüldü). OSM'de mescidin arkası 3 m kadar daha uzundur; burada kare bırakıldı. İçinin fotoğrafı olmadığı için içi modellenmedi.
// Yerel eksen: a cepheye bakanın sağına (batıya), b içeri (güneye); (0, 0) mescit cephesinin ortası.
import { agacEkle } from "./bulut-a-ortak.js";
import { cevreEkle, yesillik } from "./bulut-d-cevre.js";
import { yum } from "./bursa-ortak.js";
import { rasgele } from "./dokular.js";
import { cubuk } from "./hudayi.js";
import { tasDuvar as tasDuvarDuz, ot } from "./uc-kumbetler-orgu.js";
import { takim } from "./tahir-zuhre-orgu.js";
import { PI, kar, yayN, yayF, kemerTas, kanat, aralikAc } from "./cimcime-ortak.js";
import { sbMalzeme, R } from "./sirvanli-baba-doku.js";
import { kabaOrgu } from "./bulut-d-tas32.js";
const tasDuvar = kabaOrgu(tasDuvarDuz, 0.05, { T: 0.12 }); // taşlar tek tek taşar

const HAM = [2.29, 5.07], TH = PI - 0.123, e0 = [Math.cos(TH), -Math.sin(TH)], n0 = [Math.sin(TH), Math.cos(TH)], D4 = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]], K8 = 2 - Math.SQRT2, T22 = Math.tan(PI / 8);
const MES = { c: [0, 4.85], q: 4.85, p: 0.75, h1: 5.3, q2: 4.2, h2: 6.55, h3: 7.75, R: 3.66, H: 2.74 }, TUR = { c: [-9.0, 8.35], q: 4.15, p: 0.05, h1: 5.15, q2: 3.7, h2: 6.6, q3: 3.4, h3: 7.95, R: 2.5, H: 1.75, pk: 1.17 };
// Köşesi pahlı kare: d kadar dışa taşınabilir
const sekiz = ([x, y], q, c, d = 0) => { const h = q + d, k = c + d * K8; return [[-h + k, -h], [h - k, -h], [h, -h + k], [h, h - k], [h - k, h], [-h + k, h], [-h, h - k], [-h, -h + k]].map(([a, b]) => [x + a, y + b]); };

export function sirvanliBaba(S) {
  const kay = S.t?.kay || [0, 0], C = [HAM[0] - kay[0], HAM[1] - kay[1]], P = (a, b) => [C[0] + e0[0] * a + n0[0] * b, C[1] + e0[1] * a + n0[1] * b], g = S.ham(...P(-2, -3)) + 0.1, W = (a, b, h) => [...P(a, b), g + h], ab = (x, y) => { const p = x - C[0], q = y - C[1]; return [p * e0[0] + q * e0[1], p * n0[0] + q * n0[1]]; }, r = rasgele(1867), cep = !!S.cep, Dk = (a, b, c, d) => [P(a, c), P(b, c), P(b, d), P(a, d)];
  const ici = (a, b, d) => (Math.abs(a) < 4.85 + d && b > -d && b < 9.7 + d) || (a > -13.15 - d && a < -4 && b > 4.2 - d && b < 12.5 + d);
  const o = {
    C, g, P, W, T: P, merkez: P(-3.5, 5), yari: 14, on: [-n0[0], -n0[1]], tepe: 12, vakit: "sabah", hedefKay: [0, 0], engeller: [], insanOto: 0, icMerkez: P(0, 5), icMalzeme: () => sbMalzeme(S.cep), yama: { m: P(-3, 2), y: 22 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(Math.max(0, -14.5 - a, a - 7), Math.max(0, -8 - b, b - 13.5)); return g - 0.03 + (h - g + 0.03) * yum(0, 16, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (ici(a, b, 0.4)) return false; if (Math.abs(a) < 1.6 && b > -2.4 && b <= 0) return false; if (a < -4.4 && a > -14 && b > -2 && b < 4.2) return false; return undefined; },
    dolu: [Dk(-4.85, 4.85, 0, 9.7), Dk(-13.15, -4.85, 4.2, 12.5)], sil: (b) => { const [a, q] = ab(...b.m); return a > -16 && a < 8 && q > -7 && q < 16; },
    alan: [["cim", Dk(-17, 12, -9, 17)], ["tasZ", Dk(-4.3, 8.5, -9, 0.3)]],
    agac: [["cam", ...P(-10.5, 17), 1.25], ["servi", ...P(-6.4, 16), 1.15], ["cam", ...P(10.5, 10.5), 1.2], ["cam", ...P(9.8, 16), 1.05], ["cinar", ...P(-15.6, 0.5), 0.75], ["servi", ...P(-17, 9), 1.1], ["cam", ...P(3, 19), 1.0]],
    bakis: { u: [-n0[0], -n0[1]], e: 0.08, d: 18.5 }, yuru: [...P(1.5, -9), ...P(0.4, -3.4)]
  };
  o.bakisSec = () => { const dik = globalThis.innerWidth < globalThis.innerHeight * 0.8, s = dik ? 0.5 : 0.14; Object.assign(o.bakis, { u: [e0[0] * s - n0[0], e0[1] * s - n0[1]], e: dik ? 0.2 : 0.07, d: dik ? 40 : 19 }); }; o.bakisSec();
  o.ziyaret = () => [
    { yol: [W(1.5, -15, 1.7), W(-1.0, -13.4, 1.7)], bak: W(-3.2, 3, 4.3), ad: "Yukarı Türbe", yazi: "Yan yana iki yapı görülür: sağda mescit, solda biraz geride türbe. İkisi de kare planlıdır; kubbeleri kiremitle kaplıdır. Duvarlarda moloz taş ile ince tuğla sıraları birlikte kullanılmıştır." },
    { yol: [W(0.8, -6.8, 1.65), W(0.3, -4.9, 1.65)], bak: W(0, 0, 2.5), ad: "Mescidin kapısı", yazi: "Yapıya kuzeyden, iki kalın ahşap direğin taşıdığı bir sundurmanın altından girilir. Kitabeye göre yapı 1867 yılında tamamlanmıştır." },
    { yol: [W(-6.6, -3.4, 1.7), W(-8.4, -2.7, 1.65)], bak: W(-9.2, 4.2, 2.6), ad: "Türbe penceresi", yazi: "Türbede İsmail Siraceddin Şirvânî, oğlu Ahmed Hulûsi ve damadı Hacı İsa Rûhi yatar. Kemerli pencerenin çevresi düzgün kesme taştandır." },
    { yol: [W(-7.6, -3.2, 1.65), W(-6.6, -4.2, 1.65)], bak: W(-9.4, 4.2, 3.2), ad: "Huzurda", yazi: "Ziyaret pencerenin önünde biter. Türbenin içinin serbest bir fotoğrafı bulunmadığı için içi modellenmedi. Burada sessizce Fâtiha okunur." }
  ];
  o.insan = () => [[...P(3.1, -3.0), g, P(0.5, 0), "bagli", "amca"]];
  aralikAc(S, o, (x, y) => { const [a, b] = ab(x, y); return a > -17 && a < 11 && b > -30 && b < 15; });
  const T = takim(S, "sb", { r, L: R.tugla, dz: R.harc }), { Y, sec, pano, yanlar, kutu, moloz } = T;
  const duv = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], M = (u, h, z = 0) => W(p[0] + d[0] * (u + l / 2) + d[1] * z, p[1] + d[1] * (u + l / 2) - d[0] * z, h); M.l = l; M.k = 1 + 0.55 * Math.max(0, d[0]); return M; }; // k: güneş almayan kuzey yüzünün aydınlığı
  const nem = (u, h) => (1 - 0.3 * Math.exp(-Math.max(0, h) / 0.45)) * (0.95 + 0.08 * Math.sin(u * 1.1 + h * 0.7) * Math.sin(h * 1.6 - u * 0.4));

  /* ---------- Örgü ---------- */
  // Moloz sıraları arasında ince tuğla hatıllar. bos(h) → örülmeyecek aralıklar [[sol, sağ]..]; delik: duvarda açık kalan çokgenler
  function almasik(M, h0, h1, u0, u1, { bos = () => [], delik = [] } = {}) {
    pano("sbDuz", M, D4(u0, u1, h0, h1), -0.014, kar(R.harc, M.k * 0.95), undefined, delik); let h = h0;
    const ara = (y0, y1) => { let L = [[u0, u1]]; for (const [a, b] of [...bos(y0 + 0.01), ...bos(y1 - 0.01)]) L = L.flatMap(([p, q]) => (b <= p || a >= q ? [[p, q]] : [[p, a], [b, q]].filter(([s, t]) => t - s > 0.05))); return L; }, K = R.moloz.map((c) => kar(c, M.k)), Hr = kar(R.harc, M.k * 0.95);
    while (h < h1 - 0.02) { let b = 0.15 + r() * 0.15; if (h + b > h1 - 0.1) b = h1 - h; for (const [p, q] of ara(h, h + b)) moloz(M, h, h + b, p, q, K, Hr, { boy: [b, b], en: cep ? [0.3, 0.7] : [0.18, 0.5], ton: nem }); h += b; if (h >= h1 - 0.12) continue;
      const n = 2 + ((r() * 2.3) | 0); for (let i = 0; i < n && h < h1 - 0.06; i++) { for (const [p, q] of ara(h, h + 0.07)) { let u = p; while (u < q - 0.03) { const w = Math.min(q - u, 0.2 + r() * 0.2); if (r() > 0.1) { const y = h + 0.018 + (r() - 0.5) * 0.008, t = 0.036 + r() * 0.01, z = 0.004 + r() * 0.012, a = u + 0.008, e = u + w - 0.008, c = kar(sec(R.tugla), M.k * (0.88 + r() * 0.22) * nem(u, h)); Y("Duz").dort(M(a, y, z), M(e, y, z), M(e, y + t, z), M(a, y + t, z), [a / 4, y / 4, e / 4, y / 4, e / 4, (y + t) / 4, a / 4, (y + t) / 4], c); Y("Duz").dort(M(a, y, -0.014), M(e, y, -0.014), M(e, y, z), M(a, y, z), [0, 0, 0.06, 0, 0.06, 0.01, 0, 0.01], kar(c, 0.6)); } u += w; } } h += 0.066; } }
  }
  const kose = (M, u0, u1, h0, h1, yan) => { const H = [h0]; while (H.at(-1) < h1 - 0.5) H.push(H.at(-1) + 0.34 + r() * 0.14); H.push(h1); tasDuvar(Y("Tas"), (u, h, z = 0) => M(u, h, z + 0.034), H, (h) => { let j = 0; while (j < H.length - 2 && H[j + 1] <= h) j++; const e = j % 2 ? 0.28 : 0; return [u0 - (yan < 0 ? e : 0), u1 + (yan > 0 ? e : 0)]; }, { r, en: [0.42, 0.85], g: 0.004, gu: 0.004, dd: 0.03, derz: kar(R.derz, M.k), kal: () => (r() - 0.5) * 0.01, renk: (_, z, u, h) => kar(sec(R.kesme, z), M.k * (0.93 + z() * 0.12) * nem(u, h)) }); };

  // Kirpi saçak: düz tuğla sırası, çapraz dizilmiş tuğlalar; iki kat. eL, eR: uçlardaki gönye payı (tan yarım açı)
  function kirpi(M, h, eL = T22, eR = T22) {
    const L = M.l / 2, K = [[0, 0.05, 0.05, 0], [0.05, 0.085, 0.13, 1], [0.135, 0.045, 0.15, 0], [0.18, 0.085, 0.235, 1], [0.265, 0.045, 0.26, 0]], y = Y("Duz"), k = M.k; let on = 0;
    for (const [dy, b, z, dis] of K) { const a = -L - z * eL, e = L + z * eR, y0 = h + dy, y1 = y0 + b;
      if (!dis) { const n = Math.max(1, Math.round((e - a) / (cep ? 0.9 : 0.29))); for (let i = 0; i < n; i++) { const s = a + ((e - a) * i) / n, t = a + ((e - a) * (i + 1)) / n - 0.008, c = kar(sec(R.sacak), k * (0.9 + r() * 0.2)); y.dort(M(s, y0, z), M(t, y0, z), M(t, y1, z), M(s, y1, z), [s / 4, 0, t / 4, 0, t / 4, 0.01, s / 4, 0.01], c); } y.dort(M(a, y0, on - 0.04), M(e, y0, on - 0.04), M(e, y0, z), M(a, y0, z), [0, 0, 1, 0, 1, 0.03, 0, 0.03], kar(R.sacak[2], k * 0.55)); y.dort(M(a, y1, z), M(e, y1, z), M(e, y1, on - 0.08), M(a, y1, on - 0.08), [0, 0, 1, 0, 1, 0.03, 0, 0.03], kar(R.sacak[0], k)); on = z; continue; }
      y.dort(M(a, y0, on), M(e, y0, on), M(e, y1, on), M(a, y1, on), [a / 4, 0, e / 4, 0, e / 4, 0.02, a / 4, 0.02], kar(R.harc, k * 0.62)); const n = Math.max(1, Math.round((e - a) / (cep ? 0.26 : 0.155))), w = (e - a) / n; for (let i = 0; i < n; i++) { const s = a + i * w + 0.008, t = s + w - 0.016, m = (s + t) / 2, c = kar(sec(R.sacak), k * (0.88 + r() * 0.24)), v = [0, 0, 0.03, 0, 0.03, 0.02, 0, 0.02]; y.dort(M(s, y0, on), M(m, y0, z), M(m, y1, z), M(s, y1, on), v, c); y.dort(M(m, y0, z), M(t, y0, on), M(t, y1, on), M(m, y1, z), v, kar(c, 0.8)); y.dort(M(s, y0, on), M(t, y0, on), M(m, y0, z), M(m, y0, z), v, kar(c, 0.5)); } }
  }
  // Alaturka kiremit: F(u, s, z) eğik ya da kavisli yüzey; U(s) → [sol, sağ]
  function kir(F, U, s0, s1, sat, { w = 0.2, agiz = true, ton = 1 } = {}) {
    const y = Y("Kiremit"), k = cep ? 4 : 6, q = 0.052; if (cep) w *= 1.25;
    for (let j = 0; j < sat; j++) { const a = s0 + ((s1 - s0) * j) / sat, b = s0 + ((s1 - s0) * (j + 1)) / sat, [l0, r0] = U(a), [l1, r1] = U(b), L = Math.min(l0, l1), D = Math.max(r0, r1), kx = (u, v) => Math.min(v ? r1 : r0, Math.max(v ? l1 : l0, u)), dn = Math.max(1, Math.ceil((D - L) / 1.2));
      for (let i = 0; i < dn; i++) { const p = L + ((D - L) * i) / dn, e = L + ((D - L) * (i + 1)) / dn; if (kx(e, 0) - kx(p, 0) + kx(e, 1) - kx(p, 1) < 0.01) continue; y.dort(F(kx(p, 0), a, -0.005), F(kx(e, 0), a, -0.005), F(kx(e, 1), b, -0.005), F(kx(p, 1), b, -0.005), [p, 0, e, 0, e, 0.3, p, 0.3], kar(R.kiremit[5], 0.5)); }
      for (let i = Math.floor(L / w); i * w < D; i++) { const x = i * w, A = [kx(x, 0), kx(x + w, 0)], E = [kx(x, 1), kx(x + w, 1)]; if (A[1] - A[0] + E[1] - E[0] < 0.05) continue; const z = r(), c = kar(z < 0.035 ? sec(R.acik) : sec(R.kiremit), ton * (0.85 + r() * 0.3)), oy = (r() - 0.5) * 0.014, m = (A[0] + A[1] + E[0] + E[1]) / 4, O = F(m, a, 0), Z = F(m, a, 1).map((v, n) => v - O[n]), X = F(m + 0.1, a, 0).map((v, n) => (v - F(m - 0.1, a, 0)[n]) * 5), S0 = y.p.length / 3, H = (t, on) => q * Math.sin(PI * t) ** 0.8 + on + oy;
        for (const [V, s, on, v] of [[A, a - (j ? 0.012 * (s1 - s0) / sat : 0), 0.026, 0], [E, b, 0, 0.36]]) for (let n = 0; n <= k; n++) { const t = n / k, f = -Math.cos(PI * t) * 0.85, N = X.map((e, d) => e * f + Z[d] * 0.75), l = Math.hypot(...N) || 1; y.v(...F(V[0] + (V[1] - V[0]) * t, s, H(t, on)), [N[0] / l, N[2] / l, -N[1] / l], x + w * t, v, kar(c, 0.5 + 0.55 * Math.sin(PI * t))); }
        for (let n = 0; n < k; n++) { const p = S0 + n, d = p + k + 1; y.i.push(p, p + 1, d + 1, p, d + 1, d); }
        if (agiz && !j) for (let n = 0; n < k; n++) { const p = A[0] + ((A[1] - A[0]) * n) / k, e = A[0] + ((A[1] - A[0]) * (n + 1)) / k; y.dort(F(p, a, 0), F(e, a, 0), F(e, a, H((n + 1) / k, 0.026)), F(p, a, H(n / k, 0.026)), [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], kar(c, 0.45)); } } }
  }
  // Saçak kiremidi: z0 dışa taşan uçtan z1'e (eksi: içeri) yükselir
  const etek = (M, h, z0, z1, dh, eL = T22, eR = T22) => { const n = Math.hypot(z0 - z1, dh), cs = (z0 - z1) / n, sn = dh / n; kir((u, s, z) => M(u, h + sn * s + cs * z, z0 - cs * s + sn * z), (s) => { const z = z0 - cs * s; return [-M.l / 2 - z * eL, M.l / 2 + z * eR]; }, 0, n, Math.max(1, Math.round(n / 0.34)), { ton: 1 + (M.k - 1) * 0.5 }); };
  // Kiremit kaplı, sekiz dilimli kubbe
  function kubbe(c, Rk, H, h) {
    for (let f = 0; f < 8; f++) { const az = (f * PI) / 4, n = [Math.sin(az), -Math.cos(az)], t = [Math.cos(az), Math.sin(az)], F = (u, s, z) => { const q = Math.min(PI / 2, s), k = Math.max(0.001, Rk * Math.cos(q)), yv = Math.hypot(k, u), m = 0.62 * (k / yv) + 0.38, nx = Math.cos(q) / Rk, ny = Math.sin(q) / H, l = Math.hypot(nx, ny), e = (z * nx) / l; return W(c[0] + n[0] * (k * m + e) + t[0] * u * m, c[1] + n[1] * (k * m + e) + t[1] * u * m, h + H * Math.sin(q) + (z * ny) / l); }, U = (s) => { const w = Rk * Math.cos(Math.min(PI / 2, s)) * T22 * 1.03; return [-w, w]; }; kir(F, U, 0, PI / 2, Math.round((Rk + H) * 0.8 / 0.36), { agiz: false }); }
    S.torna("sbKiremit", P(...c), [[0.34, g + h + H - 0.02], [0.2, g + h + H + 0.08], [0.01, g + h + H + 0.13]], 14, R.kiremit[3]);
  }
  /* ---------- Pencere ---------- */
  const PW = 0.6, PA = 1.25, PY = 3.25, PH = 0.6, pf = (x, k = 0) => yayF(PW + k, PH + k, PY, 0.05, x);
  const pencDelik = (x, m = 1) => [[-PW, PA], ...yayN(PW, PH, PY, 0.05, 24), [PW, PA]].map(([u, h]) => [x + u * m, PA + (h - PA) * m]), pencBos = (x, m = 1) => (h0) => { const h = PA + (h0 - PA) / m; if (h < PA - 0.12) return []; let q = PW + 0.14; const f = pf(0, 0.14); if (h > PY) { while (q > 0 && f(q) < h) q -= 0.02; } return q > 0.02 ? [[x - q * m, x + q * m]] : []; };
  function pencere(M, x, m = 1) {
    const N = (u, h, z = 0) => M(x + u * m, PA + (h - PA) * m, z), c = () => kar(sec(R.kesme), M.k * (0.94 + r() * 0.1)), ic = yayN(PW, PH, PY, 0.05, 28), dis = yayN(PW + 0.31, PH + 0.31, PY, 0.05, 28), z = -0.3; kemerTas(Y("Tas"), N, ic, dis, 9, 0.034, c, { derz: kar(R.derz, M.k), bos: 0.003, dd: 0.03 });
    for (const s of [-1, 1]) { let y = PA; for (const h of [0.52, 0.44, 0.56, 0.48]) { kutu("sbTas", N, s * (PW + 0.155), y, 0.306, h - 0.005, -0.1, 0.034, c()); y += h; } } kutu("sbTas", N, 0, PA - 0.2, 2 * PW + 0.62, 0.195, -0.1, 0.045, c());
    const p = [[-PW, PA], ...ic, [PW, PA]]; yanlar("sbDuz", N, [...p, p[0]], 0.034, z, kar(R.silme, M.k * 0.72)); pano("sbCam", N, p, z);
    // Beyaz boyalı doğrama ve demir parmaklık
    const f = yayF(PW, PH, PY, 0.05), b = R.beyaz; for (const u of [-PW + 0.03, 0, PW - 0.03]) kutu("sbDuz", N, u, PA, 0.055, f(u) - PA - 0.03, z, z + 0.04, kar(b, 0.8)); for (const h of [PA, 2.45, PY]) kutu("sbDuz", N, 0, h, 2 * PW, 0.055, z, z + 0.04, kar(b, 0.8));
    const d = -0.06, cb = (a, e, q) => cubuk(S, "sbDemir", N(...a, d), N(...e, d), q, b, 5); for (let i = 0; i <= 7; i++) { const u = -PW + 0.03 + (i * (2 * PW - 0.06)) / 7; cb([u, PA + 0.03], [u, f(u) - 0.02], 0.011); } for (let i = 0; i <= 5; i++) { const h = PA + 0.04 + i * 0.43; let q = PW; while (q > 0.05 && f(q) < h) q -= 0.01; cb([-q, h], [q, h], 0.012); } for (let i = 1; i < ic.length; i++) cb(ic[i - 1].map((v, n) => (n ? v - 0.015 : v * 0.98)), ic[i].map((v, n) => (n ? v - 0.015 : v * 0.98)), 0.012);
  }
  /* ---------- Yapılar ---------- */
  function yapi(B, { pen = [], kapi = false }) {
    const A = sekiz(B.c, B.q, B.p), q3 = B.q3 || B.q2, F2 = sekiz(B.c, B.q2, 0.55), O = sekiz(B.c, q3, q3 * K8);
    for (let i = 0; i < 8; i++) { const M = duv(A[i], A[(i + 1) % 8]), L = M.l / 2, h1 = B.h1; if (L < 0.06) continue;
      if (i % 2) kose(M, -L, L, -0.7, h1, 0); else { const on = i === 0, xs = on ? pen : [], kd = on && kapi, dl = [...xs.map((x) => pencDelik(x, B.pk)), ...(kd ? [D4(-0.92, 0.92, 0, 2.5)] : [])], bs = xs.map((x) => pencBos(x, B.pk)), e = B.p > 0.3 ? 0.78 : 0.5; almasik(M, -0.7, h1, -L + e * 0.6, L - e * 0.6, { delik: dl, bos: (h) => [...bs.flatMap((f) => f(h)), ...(kd && h < 2.5 + 0.2 ? [[-1.05, 1.05]] : [])] }); kose(M, -L, -L + e, -0.7, h1, 1); kose(M, L - e, L, -0.7, h1, -1); for (const x of xs) pencere(M, x, B.pk); if (kd) giris(M); }
      kirpi(M, h1); etek(M, h1 + 0.31, 0.4, -(B.q - B.q2) - 0.02, 0.4); }
    // Kasnak ve köşelerdeki omuzlar
    const h0 = B.h1 + 0.35; for (let i = 0; i < 8; i++) { const M = duv(O[i], O[(i + 1) % 8]), L = M.l / 2, kp = kapi && i === 0, dl = kp ? [[[-0.2, 6.0], ...yayN(0.2, 0.2, 6.2, 0, 12), [0.2, 6.0]]] : []; almasik(M, h0, B.h3, -L, L, { delik: dl, bos: kp ? (h) => (h > 5.9 && h < 6.45 ? [[-0.24, 0.24]] : []) : undefined });
      if (kp) { const ic = yayN(0.2, 0.2, 6.2, 0, 16), ds = yayN(0.46, 0.46, 6.2, 0, 16); kemerTas(Y("Duz"), M, ic, ds, 17, 0.028, () => kar(sec(R.tugla), M.k), { derz: kar(R.harc, M.k), bos: 0.008, dd: 0.02 }); yanlar("sbDuz", M, [[-0.2, 6.0], ...ic, [0.2, 6.0]], 0.02, -0.3, kar(R.harc, 0.6)); pano("sbKara", M, [[-0.2, 6.0], ...ic, [0.2, 6.0]], -0.29); }
      for (const u of i % 2 ? [-0.6, 0.7] : [-1.35, 1.0, 1.3]) if (Math.abs(u) < L - 0.2) kutu("sbKara", M, u, B.h3 - 0.75 - Math.abs(u) * 0.2, 0.11, 0.13, 0, 0.03); kirpi(M, B.h3); etek(M, B.h3 + 0.31, 0.4, -(q3 - B.R) - 0.02, 0.26); }
    for (let i = 1; i < 8; i += 2) { const j = (i + 1) % 8, oa = O[i], ob = O[j], sa = F2[i], sb = F2[j], dis = B.q2 - q3, x = (p, q) => (i === 1 || i === 5 ? [p[0], q[1]] : [q[0], p[1]]), a0 = dis > 0.01 ? x(oa, sa) : oa, b0 = dis > 0.01 ? (i === 1 || i === 5 ? [sb[0], ob[1]] : [ob[0], sb[1]]) : ob;
      for (const [p, q, l, e] of [[a0, sa, 0, T22], [sa, sb, T22, T22], [sb, b0, T22, 0]]) { const M = duv(p, q), L = M.l / 2; if (q === sb && p === sa) kose(M, -L, L, h0, B.h2, 0); else almasik(M, h0, B.h2, -L, L); kirpi(M, B.h2, l, e); etek(M, B.h2 + 0.31, 0.4, -0.35, 0.22, l, e); } S.b("sbKiremit").duz([a0, sa, sb, b0, ob, oa].map((p) => P(...p)), null, g + B.h2 + 0.44, kar(R.kiremit[1], 0.8)); }
    kubbe(B.c, B.R, B.H, B.h3 + 0.5);
    // Saçaklarda kurumuş otlar
    for (let i = 0; i < (cep ? 50 : 170); i++) { const k = (r() * 8) | 0, z = r(), [Q, h, d] = z < 0.4 ? [sekiz(B.c, B.q, B.p, 0.1), B.h1 + 0.5, 0.2] : z < 0.6 ? [F2, B.h2 + 0.5, 0.1] : [O, B.h3 + 0.5, 0.1], t = r(), p = Q[k], q = Q[(k + 1) % 8], m = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], f = 1 - d / 4; ot(Y("Ot"), W(B.c[0] + (m[0] - B.c[0]) * f, B.c[1] + (m[1] - B.c[1]) * f, h), 0.1 + r() * 0.16, r, r() < 0.7 ? R.kuru : R.yaprak, 4); }
  }
  function giris(M) {
    const k = M.k; for (const s of [-1, 1]) { let y = 0; for (const h of [0.6, 0.55, 0.7, 0.65]) { kutu("sbTas", M, s * 1.09, y, 0.34, h - 0.005, -0.1, 0.04, kar(sec(R.kesme), k * 0.95)); y += h; } } kutu("sbTas", M, 0, 2.5, 2.52, 0.36, -0.1, 0.045, kar(R.kesme[1], k)); yanlar("sbDuz", M, [[-0.92, 0], [-0.92, 2.5], [0.92, 2.5], [0.92, 0]], 0.04, -0.28, kar(R.silme, 0.7));
    // Koyu ahşap iki kanat
    for (const s of [-1, 1]) kanat(T, "sbAhsap", M, s < 0 ? -0.92 : 0.008, s < 0 ? -0.008 : 0.92, 0.02, 2.5, -0.24, kar(R.ahsap, 0.95), [[s * 0.46, 0.14, 0.66, 0.62], [s * 0.46, 0.88, 0.66, 0.66], [s * 0.46, 1.66, 0.66, 0.7]]); kutu("sbAhsap", M, 0, 0.02, 0.03, 2.48, -0.27, -0.235, R.koyu); kutu("sbDemir", M, 0.1, 1.05, 0.035, 0.2, -0.24, -0.18, R.pirinc);
    kutu("sbDemir", M, -3.72, 1.5, 0.5, 0.82, 0.03, 0.055, R.pirinc);
  }
  // Mescit kapısının önündeki ahşap sundurma: iki kalın direk, kemerli alınlık, beşik çatı, şeffaf rüzgârlık
  function sundurma() {
    const b0 = -1.85, a0 = 1.24, F = (u, h, z = 0) => W(u, b0 - z, h), A = R.ahsap; for (const s of [-1, 1]) { S.torna("sbAhsap", P(s * a0, b0), [[0.17, g], [0.165, g + 1.5], [0.15, g + 3.62]], 16, R.koyu); kutu("sbAhsap", F, s * a0, 3.6, 0.42, 0.1, -0.21, 0.21, R.koyu); kutu("sbAhsap", F, s * a0, 3.7, 0.3, 0.42, -0.15, 0.15, kar(A, 0.8)); kutu("sbAhsap", F, s * a0, 3.7, 0.2, 0.4, 0.15, 0.17, R.koyu); }
    // Lambri alınlık, basık kemer
    const ust = (u) => 5.42 - Math.abs(u) * 0.36, ic = yayN(1.08, 0.72, 3.78, 0.02, 26); pano("sbAhsap", F, [[-1.4, 3.78], ...ic, [1.4, 3.78], [1.4, ust(1.4)], [0, ust(0)], [-1.4, ust(1.4)]], 0.06, R.lambri); pano("sbAhsap", (u, h, z = 0) => F(-u, h, -z), [[-1.4, 3.78], ...ic, [1.4, 3.78], [1.4, ust(1.4)], [0, ust(0)], [-1.4, ust(1.4)]], 0.06, kar(R.lambri, 0.6)); yanlar("sbAhsap", F, ic, 0.06, -0.06, kar(A, 0.8)); for (let u = -1.35; u < 1.36; u += 0.09) { const f = Math.abs(u) < 1.08 ? yayF(1.08, 0.72, 3.78, 0.02)(u) : 3.78; kutu("sbAhsap", F, u, f, 0.008, ust(u) - f - 0.02, 0.05, 0.063, kar(R.lambri, 0.45)); } for (let i = 1; i < ic.length; i++) cubuk(S, "sbAhsap", F(...ic[i - 1], 0.065), F(...ic[i], 0.065), 0.025, A, 5);
    // Beşik çatı: geniş saçak, altta tahta tavan, önde rüzgâr tahtası
    const bO = b0 - 0.95, X = 2.12, Z = (u) => 5.62 - Math.abs(u) * 0.36, bA = 0.35; for (const s of [-1, 1]) { const p = [0, bO, Z(0)], q = [s * X, bO, Z(X)], p2 = [0, bA, Z(0)], q2 = [s * X, bA, Z(X)], up = (v, d) => W(v[0], v[1], v[2] + d), y = Y("Ahsap"), uv = [0, 0, 1.1, 0, 1.1, 1.4, 0, 1.4], K = s > 0 ? [p, q, q2, p2] : [q, p, p2, q2]; y.dort(...K.map((v) => up(v, 0.05)), uv, R.cati); y.dort(...K.map((v) => up(v, -0.06)).reverse(), uv, kar(A, 0.75)); for (let i = 0; i <= 8; i++) { const b = bO + 0.02 + i * 0.3; cubuk(S, "sbAhsap", W(0, b, Z(0) + 0.06), W(s * X, b, Z(X) + 0.06), 0.022, kar(R.cati, 0.8), 4); if (i % 2 === 0) cubuk(S, "sbAhsap", W(0, b + 0.1, Z(0) - 0.1), W(s * X, b + 0.1, Z(X) - 0.1), 0.045, R.koyu, 4); }
      const T2 = (t, h, z = 0) => W(s * X * t, bO - 0.03 - z, Z(X * t) + h), t0 = s > 0 ? 0 : 1, t1 = 1 - t0; y.dort(T2(t0, -0.2), T2(t1, -0.2), T2(t1, 0.08), T2(t0, 0.08), [0, 0, 1.1, 0, 1.1, 0.14, 0, 0.14], R.lambri); y.dort(T2(t0, 0.02, 0.02), T2(t1, 0.02, 0.02), T2(t1, 0.09, 0.02), T2(t0, 0.09, 0.02), [0, 0, 1.1, 0, 1.1, 0.04, 0, 0.04], kar(R.cati, 1.1)); const E = s > 0 ? [[X, bO], [X, bA]] : [[-X, bA], [-X, bO]]; y.dort(W(...E[0], Z(X) - 0.2), W(...E[1], Z(X) - 0.2), W(...E[1], Z(X) + 0.07), W(...E[0], Z(X) + 0.07), [0, 0, 1.4, 0, 1.4, 0.14, 0, 0.14], R.lambri);
      cubuk(S, "sbAhsap", W(s * a0, b0, 4.0), W(s * a0, 0, 4.0), 0.07, R.koyu, 6); cubuk(S, "sbAhsap", W(s * a0, b0, 4.0), W(s * 1.95, b0 - 0.55, Z(1.95) - 0.1), 0.05, R.koyu, 6);
      // Yan camlı bölme
      const V = s > 0 ? (u, h, z = 0) => W(a0 + z, b0 + 0.93 + u, h) : (u, h, z = 0) => W(-a0 - z, b0 + 0.93 - u, h); pano("sbNaylon", V, D4(-0.78, 0.9, 0.1, 3.6), 0); for (const h of [0.02, 1.2, 2.42, 3.55]) kutu("sbAhsap", V, 0.06, h, 1.7, 0.08, -0.03, 0.03, A); for (const u of [-0.76, 0.06, 0.88]) kutu("sbAhsap", V, u, 0.02, 0.07, 3.6, -0.03, 0.03, A); }
    pano("sbNaylon", F, D4(-1.1, 1.1, 2.5, 3.62), 0.1); for (const h of [2.44, 3.56]) kutu("sbAhsap", F, 0, h, 2.3, 0.09, 0.03, 0.13, [0.42, 0.24, 0.13]); kutu("sbDuz", F, 0, 3.0, 2.2, 0.045, 0.1, 0.112, R.hali); kutu("sbDuz", F, 0.08, 2.78, 0.86, 0.42, 0.1, 0.12, R.beyaz); pano("sbLevha", F, D4(-0.35, 0.51, 2.78, 3.2), 0.124, [1, 1, 1], (u, h) => [(u + 0.35) / 0.86, (h - 2.78) / 0.42]);
    S.kutu("sbHali", P(0, -1.0), e0, g, 2.1, 1.9, 0.05, R.hali);
  }
  function cevre() {
    for (let b = -8.6; b < -0.1; b += 0.8) { let a = -4.2; while (a < 8.3) { const w = Math.min(1.2, 8.4 - a); { const h = 0.004 + r() * 0.004, A = a + 0.006, E = a + w - 0.006, z0 = b + 0.006, z1 = b + 0.794; Y("Duz").dort(W(A, z0, h), W(E, z0, h), W(E, z1, h), W(A, z1, h), [A / 4, z0 / 4, E / 4, z0 / 4, E / 4, z1 / 4, A / 4, z1 / 4], kar(sec(R.cit), 0.7 + r() * 0.1)); } a += w; } } S.kutu("sbDuz", P(2.1, -4.3), e0, g - 0.6, 12.6, 8.62, 0.59, kar(R.cit[2], 0.6)); for (let b = -8.6; b < -0.2; b += 1) S.kutu("sbTas", P(-4.32, b + 0.5), n0, g - 0.3, 0.99, 0.16, 0.42, sec(R.kesme)); // bordür
    // Solda çim, alçak demir parmaklık ve türbe önündeki çalılar
    const c = R.demir, V = (b, h) => W(-4.32, b, h); for (const h of [0.24, 0.78]) cubuk(S, "sbDemir", V(-8.5, h), V(-1.2, h), 0.016, c, 6); for (let i = 0; i <= 52; i++) { const b = -8.5 + i * 0.1404; if (i % 13 === 0) S.torna("sbDemir", P(-4.32, b), [[0.03, g + 0.1], [0.03, g + 0.86], [0.05, g + 0.9], [0.04, g + 0.96], [0.005, g + 1.0]], 8, c); else cubuk(S, "sbDemir", V(b, 0.24), V(b, 0.78), 0.008, c, 4); }
    const y = Y("Yaprak"), cali = (a, b, q, H) => { for (let i = 0; i < (cep ? 60 : 170); i++) { const t = r() * 2 * PI, f = r() * PI * 0.5, x = a + Math.cos(t) * q * Math.cos(f), z = b + Math.sin(t) * q * Math.cos(f), h = 0.05 + H * Math.sin(f), l = 0.035 + r() * 0.045, d = [Math.cos(t * 5) * l, Math.sin(t * 5) * l], k = kar(sec(R.yaprak), 0.6 + 0.6 * Math.sin(f) + r() * 0.2); y.dort(W(x - d[0], z - d[1], h - l), W(x + d[0], z + d[1], h - l * 0.4), W(x + d[0] * 0.7, z + d[1] * 0.7, h + l), W(x - d[0] * 0.7, z - d[1] * 0.7, h + l * 0.6), [0, 0, 1, 0, 1, 1, 0, 1], k); } }; for (let a = -13; a < -5.3; a += 0.62) cali(a + r() * 0.2, 3.35 + r() * 0.2, 0.42, 0.5 + r() * 0.22);
    for (let i = 0; i < (cep ? 60 : 260); i++) { const a = -16 + r() * 27, b = -8 + r() * 23; if (ici(a, b, 0.05) || (a > -4.5 && a < 8.5 && b < 0.3)) continue; const p = P(a, b); ot(Y("Ot"), [...p, S.h(...p)], 0.08 + r() * 0.12, r, R.yaprak, 5); }
    // Kütük, bank, saksılar ve köşedeki devşirme sütun parçası
    S.torna("sbAhsap", P(-1.62, -2.2), [[0.24, g], [0.23, g + 0.52], [0.01, g + 0.53]], 14, [0.42, 0.33, 0.25]); S.torna("sbTas", P(5.0, -0.55), [[0.26, g], [0.26, g + 0.14], [0.19, g + 0.18], [0.17, g + 0.8], [0.01, g + 0.8]], 16, kar(R.kesme[3], 1.1)); for (const a of [2.95, 3.6]) { S.torna("sbTas", P(a, -0.45), [[0.17, g], [0.22, g + 0.34], [0.19, g + 0.35], [0.01, g + 0.32]], 14, R.kesme[2]); } cali(2.95, -0.45, 0.16, 0.6);
    { for (const [z, h] of [[0, 0.46], [0.16, 0.46], [0.32, 0.46]]) S.kutu("sbAhsap", P(-3.5 + z, -1.2), n0, g + h, 1.5, 0.13, 0.04, R.lambri); for (const h of [0.62, 0.8]) S.kutu("sbAhsap", P(-3.72, -1.2), n0, g + h, 1.5, 0.035, 0.13, R.lambri); for (const s of [-0.62, 0.62]) for (const a of [-3.72, -3.2]) S.kutu("sbDemir", P(a, -1.2 + s), e0, g, 0.05, 0.06, a < -3.5 ? 0.92 : 0.46, c); }
    // Kubbe tepesindeki iki hoparlör
    for (const s of [-1, 1]) { const o0 = [s * 0.28, 4.3, MES.h3 + 0.5 + MES.H + 0.33], yn = s < 0 ? [-0.35, -0.93] : [0.25, -0.97], n = 14, K = [[0, 0.05], [0.18, 0.06], [0.3, 0.12], [0.36, 0.21]], nk = (j, i) => { const [t, q] = K[j], f = (i / n) * 2 * PI; return W(o0[0] + yn[0] * t - yn[1] * q * Math.cos(f), o0[1] + yn[1] * t + yn[0] * q * Math.cos(f), o0[2] + q * Math.sin(f)); }; for (let j = 1; j < 4; j++) for (let i = 0; i < n; i++) for (const t of [0, 1]) Y("Duz").dort(...(t ? [nk(j, i), nk(j, i + 1), nk(j - 1, i + 1), nk(j - 1, i)] : [nk(j - 1, i), nk(j - 1, i + 1), nk(j, i + 1), nk(j, i)]), [0, 0, 0.05, 0, 0.05, 0.05, 0, 0.05], kar(R.beyaz, t ? 0.7 : 1)); cubuk(S, "sbDemir", W(o0[0], o0[1], o0[2] - 0.36), W(...o0), 0.025, c, 6); }
  }
  o.yap = () => { yapi(MES, { pen: [-2.55, 2.55], kapi: true }); yapi(TUR, { pen: [-0.2] }); sundurma(); cevre(); };
  // Parmaklık dibindeki taşkın çalılar
  agacEkle(S, [["cam", ...P(-10.6, -2.6), 0.75, "ladin"], ["cam", ...P(-4.5, 14), 1.25, "karacam"], ["cam", ...P(12.4, 3.5), 1.05, "karacam"]]);
  cevreEkle(S, o, (q) => { for (let i = 0; i < 8; i++) { const p = P(-5.0 - (i % 2) * 0.5, -8 + i * 0.95); yesillik(S, p, S.h(...p), { R: 0.55, H: 0.5 + 0.25 * q(), n: 300, K: ["#3d5a2a", "#4f7034", "#2f4822"] }, q); } });
  return o;
}
