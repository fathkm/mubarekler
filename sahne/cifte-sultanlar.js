// ÇİFTE SULTANLAR (Kocamustafapaşa, Sümbül Efendi Camii avlusu): üstü açık makam; dökme demir şebeke, tepede birleşen on altı demir kuşak, çevresinde alçak demir korkuluk.
// Dayanak: Commons'taki tek serbest fotoğraf (A. Fabbretti). Ölçüler o fotoğrafın kamera çözümünden; ölçek, arkadaki Sümbül Efendi Türbesi'nin eninden (yaklaşık onda bir yanılabilir).
// Yer: kayıttaki nokta avlunun başka yerinde kalıyor. Fotoğrafta türbeyle aradaki açı, haritadaki (22,3; 11,6) noktasındaki 5,7 x 6,7 m'lik dörtgene uyuyor; makam oraya kuruldu.
// Tahminler: şebekenin arka yüzleri, içerideki iki kabir. Üst kuşaktaki şiir harf harf doğrulanamadığından yerine yaldızlı kıvrım dal kondu; tepedeki halkanın içindeki yazı boş bırakıldı.
// Yandaki Sümbül Efendi Türbesi sitenin kendi modelidir; bugünkü beyaz hâliyle görünür (fotoğraftaki eski boyası maviydi).
// Yerel eksen (ham ölçü, K ile büyütülür): a ön yüze bakanın sağına, b dışarıya, h yukarı; (0, 0) şebekenin ön yüzünün ortası.
import { ikiRenk } from "./bulut-c-cevre.js";
import { doku, tuval } from "./dokular.js";
import { eskit } from "./bursa-ortak.js";
import { yum } from "./bursa-ortak.js";
import { cubuk } from "./hudayi.js";
import { kar, PI, yayN, aralikAc } from "./cimcime-ortak.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { D4, kapa, cali } from "./vezir-ortak.js";
import { Mt, T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { bcMalzeme, iz, yolBosalt } from "./bulut-c-ortak.js";
import { sumbulEfendi } from "./sumbul-efendi.js";
import { smbMalzeme } from "./sumbul-efendi-doku.js";

const K = 1.12, AZ = 284, D = PI / 180, n0 = [Math.sin(AZ * D), Math.cos(AZ * D)], OR = [22.3, 11.6], BB = 1.85, C0 = [OR[0] + n0[0] * BB * K, OR[1] + n0[1] * BB * K];
const R = { acik: renk("#93aea3"), acikK: renk("#7f988d"), acikP: renk("#b3c8bd"), yesil: renk("#2c4a3b"), yesilK: renk("#1c3128"), kusak: renk("#3d5b4c"), altin: renk("#c39a45"), altinK: renk("#5f5b38"), beyaz: renk("#c3c9ba"), tas: T_(["#b0a99c", "#a49d90", "#bcb5a7"]), mermer: T_(["#d3d0c8", "#c9c6be"]), ot: T_(["#5a7336", "#6f8b42", "#475d2a"]), toprak: renk("#6b5b49") };
const L0 = 1.39, KS = 0.46, H0 = 0.83, H1 = 1.64, H2 = 1.83, H3 = 2.39, H4 = 2.61, H5 = 2.67; // ön yüzün yarısı, pah, kaide, alt şebeke, halkalı kuşak, üst şebeke, yazılı kuşak, üst kiriş

const satir = (x, x0, x1, y, q, n) => { const w = (x1 - x0) / n; x.lineWidth = q * 0.3; x.beginPath(); for (let i = 0; i <= 90; i++) x.lineTo(x0 + (i / 90) * n * w, y + Math.sin((i / 90) * n * PI) * q * 1.4); x.stroke(); for (let i = 0; i < n; i++) { const s = i % 2 ? 1 : -1; x.lineWidth = q * 0.24; x.beginPath(); for (let k = 0; k <= 30; k++) { const a = s * (1.57 - k * 0.24), r = q * (1 - k / 38); x.lineTo(x0 + (i + 0.5) * w + Math.cos(a) * r, y + Math.sin(a) * r); } x.stroke(); } };
const yazT = () => { const [c, x] = tuval(1024, 224); x.fillStyle = "#22392d"; x.fillRect(0, 0, 1024, 224); eskit(c, x, 1813, 0.2); x.strokeStyle = "#b8923f"; x.lineCap = "round"; x.lineWidth = 7; x.beginPath(); const e = 24; x.moveTo(70, e); x.lineTo(954, e); x.quadraticCurveTo(958, 78, 1000, 112); x.quadraticCurveTo(958, 146, 954, 224 - e); x.lineTo(70, 224 - e); x.quadraticCurveTo(66, 146, 24, 112); x.quadraticCurveTo(66, 78, 70, e); x.stroke(); x.strokeStyle = "#cfa850"; satir(x, 100, 924, 112, 42, 7); return c; };
const csMalzeme = (cep) => bcMalzeme("cs", cep, 1813, { mermer: { koyu: 0.1, egim: 0.3, adet: 60 }, ek: (Y) => ({ csYazi: Mt({ map: doku(Y(yazT()), { tekrar: false, tam: true }), roughness: 0.55 }), csPik: Mt({ roughness: 0.55, metalness: 0.15 }) }) });

export function cifteSultanlar(S) {
  const cep = !!S.cep, bos = new (S.b("csDuz").constructor)(), sivaA = new (S.b("csDuz").constructor)(), Sm = Object.create(S, { t: { value: { ...S.t, kay: [0, 0] } }, b: { value: (ad) => (/^ic/.test(ad) ? bos : ad === "smbSiva" ? sivaA : S.b(ad)) } }), so = sumbulEfendi(Sm);
  const X0 = eksen(S, C0, AZ, [12, 12], so.g - S.ham(...C0)), g = X0.g, P = (a, b) => X0.P(a * K, b * K), V = (a, b, h) => X0.W(a * K, b * K, h * K), ab = (x, y) => X0.ab(x, y).map((v) => v / K), X = { ...X0 }, Q = (a0, a1, b0, b1) => X0.Q(a0 * K, a1 * K, b0 * K, b1 * K);
  const hat = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], M = (u, h, z = 0) => V(p[0] + d[0] * u - d[1] * z, p[1] + d[1] * u + d[0] * z, h); M.l = l; return M; };
  const o = sahneO(S, X, {
    merkez: OR, yari: 5.5, tepe: 6.9, vakit: "ogle", icMalzeme: () => ({ ...smbMalzeme(cep), ...csMalzeme(cep) }), icKat: g, hedefKay: [0, 0], bakisAyar: { u: 0.34, e: 0.06, d: 11.4, dik: { s: 0.22, e: 0.1, d: 16 } }, yayDar: [-8, 8], yama: { m: P(-3, 3), y: 26 },
    yer: (x, y, h) => { const X1 = x - 21.6, Y1 = y - 29.8, u = X1 * 0.475 - Y1 * 0.88, v = -X1 * 0.88 - Y1 * 0.475, d = Math.hypot(Math.max(0, -5 - u, u - 26), Math.max(0, -18 - v, v - 24)), z = g - 0.06; return z + (h - z) * yum(0, 10, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (Math.abs(a) < 2.9 && Math.abs(b + BB) < 2.9 && Math.abs(a) + Math.abs(b + BB) < 4.4) return false; const s = so.serbest(x, y); if (s === false) return false; if (Math.abs(a) < 12 && b < 14 && b > -8) return true; return undefined; },
    dolu: [...so.dolu, Q(-2.7, 2.7, -4.55, 0.85)], sil: (b) => so.sil(b) || Math.hypot(b.m[0] - OR[0], b.m[1] - OR[1]) < 7,
    alan: [...so.alan, ["kaldirimZ", Q(-8, 9, 0, 13)]], agac: [...so.agac, ["cinar", ...P(6.2, -3.2), 0.62], ["servi", 41.4, 23.7, 1.75], ["servi", 41.1, 22.2, 1.85], ["servi", 41.7, 25.2, 1.35]], yuru: [...P(2.6, 7), ...P(0, 2)]
  });
  o.ziyaret = () => [
    { yol: [V(4.6, 8.4, 1.6), V(3.6, 6.4, 1.55)], bak: V(-0.2, -1.4, 2.45), ad: "Çifte Sultanlar", yazi: "Sümbül Efendi Camii’nin avlusundadır. Hz. Hüseyin’in kızları olduğuna inanılan Fâtıma ile Sakîne’nin makamı sayılır. Hz. Hüseyin’in kızlarının İstanbul’da bulunduğuna dair tarihî kayıt yoktur. Üstü açıktır; tepede on altı demir kuşak birleşir. Arka yüzleri yaklaşık çizildi." },
    { yol: [V(1.6, 3.6, 1.55), V(0.3, 2.5, 1.52)], bak: V(0.05, 0, 1.95), ad: "Dökme demir şebeke", yazi: "II. Mahmud bu yeri 1813’te onarttı. Şebekenin üst kuşağındaki sekiz levhada Es‘ad Efendi’nin bir şiiri, Yesârîzâde Mustafa İzzet’in hattıyla yazılıdır. Yazı harf harf doğrulanamadığı için burada yerine yaldızlı kıvrım dal çizildi." },
    { yol: [V(-0.6, 1.9, 1.52), V(-0.7, 1.15, 1.5)], bak: V(-0.15, -2.0, 1.15), ad: "Parmaklığın önünde", yazi: "Kayıtlarda iki isim geçer: Fâtıma ve Sakîne. İçerideki kabirlerin biçimi fotoğrafta seçilmediği için sade ve yaklaşık çizildi. Ziyaret parmaklığın önünde biter. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => []; takimla(S, "cs", o, R.tas, R.tas[1], 1813); const { r, T_: T } = o, { Y, sec, pano, yanlar } = T;
  const cz = (p, q, k, c, ad = "csPik", n = 5) => cubuk(S, ad, p, q, k * K, c, n), kutu = (ad, M, u, h, w, b, d0, d1, c) => T.kutu(ad, M, u, h, w, b, d0, d1, c), torna = (ad, a, b, L, n, c) => S.torna(ad, P(a, b), L.map(([q, h]) => [q * K, g + h * K]), n, c);
  // Pahlı kare: e kadar dışa; ön soldan sağa
  const plan = (e, l = L0, k = KS) => { const t = Math.tan(PI / 8) * e, s = l + t, B = l + k + e, c = -BB, q = [[-s, B], [s, B], [B, s], [B, -s], [s, -B], [-s, -B], [-B, -s], [-B, s]]; return q.map(([a, b]) => [a, b + c]); };

  /* ---------- Basamaklı taş kaide ---------- */
  function kaide() {
    const K4 = [[0.42, -0.3, 0.2], [0.29, 0.2, 0.4], [0.16, 0.4, 0.6], [0.05, 0.6, H0 - 0.02]]; K4.forEach(([e, h0, h1], j) => { const p = plan(e), ic = plan(e - 0.16); p.forEach((q, i) => { const M = hat(q, p[(i + 1) % 8]), l = M.l, n = Math.max(1, Math.round(l / 0.95)); for (let k = 0; k < n; k++) { const c = kar(sec(R.tas), 0.9 + r() * 0.16), u = ((k + 0.5) * l) / n; kutu("csTas", M, u, h0, l / n - 0.006, h1 - h0 - 0.03, -0.1, -0.012, c); kutu("csTas", M, u, h1 - 0.035, l / n - 0.005, 0.035, -0.1, 0.006, kar(c, 1.05)); } const a = V(...q, h1), b = V(...p[(i + 1) % 8], h1), d = V(...ic[(i + 1) % 8], h1), f = V(...ic[i], h1); Y("Tas").dort(a, b, d, f, [0, 0, l / 2, 0, l / 2, 0.08, 0, 0.08], kar(R.tas[j % 3], 0.96)); iz(T, "csNem", M, D4(0, l, h0, h1 - 0.03), h0 - 0.1, h1 + 0.05, -0.008, { en: 2.3, kay: i + j }); }); });
    // İçi: toprak, iki sade mermer kabir, seyrek yeşillik
    Y("Siva").duz(plan(-0.06).map((q) => P(...q)), null, g + 0.72 * K, R.toprak); for (const s of [-1, 1]) { const a = s * 0.62, w = 0.36, b0 = -2.95, b1 = -0.75, M = [hat([a - w, b1], [a + w, b1]), hat([a + w, b1], [a + w, b0]), hat([a + w, b0], [a - w, b0]), hat([a - w, b0], [a - w, b1])]; for (const m of M) { pano("csMermer", m, D4(0, m.l, 0.7, 1.05), 0, R.mermer[0]); kutu("csMermer", m, m.l / 2, 1.05, m.l + 0.05, 0.045, -0.1, 0.025, R.mermer[1]); } Y("Siva").duz([P(a - w, b1), P(a - w, b0), P(a + w, b0), P(a + w, b1)].reverse(), null, g + 1.02 * K, R.toprak); for (const [b, h] of [[b0 + 0.06, 1.62], [b1 - 0.06, 1.4]]) { const N = hat([a - 0.5, b], [a + 0.5, b]), t = 0.15, L = [[0.5 - t, 1.0], [0.5 + t, 1.0], [0.5 + t, h], ...[...yayN(t, 0.11, h, 0, 10, 0.5)].reverse().slice(1, -1), [0.5 - t, h]]; pano("csMermer", N, L, 0.035, R.mermer[0]); pano("csMermer", N, L, -0.035, R.mermer[0]); yanlar("csMermer", N, kapa(L), 0.035, -0.035, R.mermer[1]); } for (let i = 0; i < 3; i++) cali(S, "cs", P(a + (r() - 0.5) * 0.25, b0 + 0.55 + i * 0.55), g + 1.0 * K, { R: 0.17, H: 0.2 + r() * 0.14, n: cep ? 40 : 170, L: R.ot, r, boy: 0.045 }); }
  }
  /* ---------- Şebeke ---------- */
  const kose = []; // direk yerleri
  function sebeke() {
    const p = plan(0), ya = 0.012; p.forEach((q, i) => {
      const s = p[(i + 1) % 8], n = i % 2 ? 1 : 3, M0 = hat(q, s), w = M0.l / n; for (let k = 0; k < n; k++) {
        const pt = [q[0] + ((s[0] - q[0]) * k) / n, q[1] + ((s[1] - q[1]) * k) / n]; kose.push(pt); const M = (u, h, d = 0) => M0(u + k * w, h, d), x0 = 0.035, x1 = w - 0.035, W = x1 - x0, m = i % 2 ? 7 : 10, sp = W / m, c = R.acik, by = (u, h, a, b, z = 0.008, k1 = c) => kutu("csPik", M, u, h, a, b, -z, z, k1);
        for (const x of [x0 + 0.007, x1 - 0.007]) by(x, H0, 0.016, H5 - H0, 0.012, R.acikK);
        // Dikmeler, iki uçta sivri kemercikler
        for (const [a, b] of [[H0 + 0.02, H1], [H2, H3 - 0.02]]) { for (const h of [a, b - 0.018]) by(w / 2, h, W, 0.02, 0.012); for (const [h, y] of [[a + 0.02, 1], [b - 0.018, -1]]) for (let j = 0; j <= m; j++) { const u = x0 + j * sp; if (j > 0 && j < m) by(u, a, 0.017, b - a, 0.007); for (const e of [-1, 1]) { const u1 = u + (e * sp) / 2; if (u1 < x0 || u1 > x1) continue; cz(M(u, h + y * 0.085, ya), M(u + e * sp * 0.3, h + y * 0.058, ya), 0.0065, c, undefined, 4); cz(M(u + e * sp * 0.3, h + y * 0.058, ya), M(u + e * sp * 0.36, h, ya), 0.0065, c, undefined, 4); if (e > 0 && !cep) { cz(M(u1, h + y * 0.001, ya), M(u1, h + y * 0.05, ya), 0.006, c, undefined, 4); cz(M(u1 - sp * 0.16, h + y * 0.03, ya), M(u1 + sp * 0.16, h + y * 0.03, ya), 0.005, c, undefined, 4); } } } }
        // Halkalı koyu yeşil kuşak
        { const a = H1 + 0.012, b = H2 - 0.012, hh = (b - a) / 2, y = a + hh, t = m + 2, z = W / t; for (const h of [a - 0.01, b - 0.005]) by(w / 2, h, W, 0.016, 0.01, R.yesilK); for (let j = 0; j < t; j++) { let e = null; const N = cep ? 8 : 14; for (let f = 0; f <= N; f++) { const v = (f / N) * 2 * PI, k1 = [x0 + (j + 0.5) * z + Math.cos(v) * z * 0.44, y + Math.sin(v) * hh * 0.88]; if (e) cz(M(...e, 0), M(...k1, 0), 0.008, R.yesil, undefined, 4); e = k1; } } }
        // Yaldız bezemeli kuşak (yazı yerine)
        { const a = H3 + 0.012, b = H4 - 0.008, N = 0.03, L = [[x0 + 0.03, a], [x1 - 0.03, a], [x1 - 0.006, a + N], [x1 - 0.006, b - N], [x1 - 0.03, b], [x0 + 0.03, b], [x0 + 0.006, b - N], [x0 + 0.006, a + N]]; pano("csYazi", M, L, 0.012, [1, 1, 1], (u, h) => [(u - x0) / W, (h - a) / (b - a)]); pano("csPik", M, L, -0.012, R.yesilK); yanlar("csPik", M, kapa(L), 0.012, -0.012, R.yesilK); by(w / 2, H4, W, 0.014, 0.01); for (let j = 0; j < m; j++) by(x0 + (j + 0.5) * sp, H4, 0.018, H5 - H4, 0.008); }
      }
      kutu("csPik", M0, M0.l / 2, H5, M0.l + 0.02, 0.045, -0.03, 0.03, R.yesil); kutu("csPik", M0, M0.l / 2, H5 + 0.045, M0.l + 0.03, 0.02, -0.042, 0.042, R.yesilK); kutu("csPik", M0, M0.l / 2, H0 - 0.02, M0.l, 0.03, -0.035, 0.035, R.yesilK);
    });
    for (const [a, b] of kose) { torna("csPik", a, b, [[0.034, H0], [0.034, H0 + 0.05], [0.026, H0 + 0.07], [0.026, H5]], cep ? 6 : 10, R.yesil); }
  }
  /* ---------- Tepede birleşen kuşaklar, yaprak bilezik, halkalı alem ---------- */
  function tac() {
    const Pr = [[1, H5 + 0.06], [0.995, 2.95], [0.955, 3.3], [0.86, 3.6], [0.72, 3.8], [0.56, 3.95], [0.42, 4.1], [0.31, 4.3], [0.225, 4.55], [0.16, 4.85], [0.13, 5.02]], N = Pr.length - 1, sm = (t) => { const i = Math.min(N - 1, Math.floor(t)), f = t - i, q = (j) => Pr[Math.max(0, Math.min(N, j))], c = (x) => { const [a, b, d, e] = [q(i - 1)[x], q(i)[x], q(i + 1)[x], q(i + 2)[x]]; return 0.5 * (2 * b + (d - a) * f + (2 * a - 5 * b + 4 * d - e) * f * f + (3 * b - a - 3 * d + e) * f ** 3); }; return [c(0), c(1)]; };
    kose.forEach(([a, b], i) => { const x = a, y = b + BB, n = cep ? 14 : 30, l = Math.hypot(x, y), u = [x / l, y / l], t = [-u[1], u[0]], tepe = [u[0] * 0.24, u[1] * 0.24]; let e = null; for (let j = 0; j <= n; j++) { const [q, h] = sm((j / n) * N), f = Math.max(0, (q - 0.13) / 0.87), c = [tepe[0] * (1 - f) + x * f, tepe[1] * (1 - f) + y * f], A = [-1, 1].map((s) => [c[0] + t[0] * s * 0.02, c[1] + t[1] * s * 0.02 - BB, h]), B = [-1, 1].map((s) => [c[0] - u[0] * 0.016 + t[0] * s * 0.02, c[1] - u[1] * 0.016 + t[1] * s * 0.02 - BB, h - 0.012]); if (e) { const k = kar(R.kusak, 0.92 + (i % 3) * 0.06), z = [0, 0, 0.1, 0, 0.1, 0.1, 0, 0.1], q4 = (p1, p2, p3, p4, c1) => { Y("Pik").dort(V(...p1), V(...p2), V(...p3), V(...p4), z, c1); Y("Pik").dort(V(...p4), V(...p3), V(...p2), V(...p1), z, kar(c1, 0.9)); }; q4(e[0][0], e[0][1], A[1], A[0], k); q4(e[1][1], e[1][0], B[0], B[1], kar(k, 0.7)); q4(e[0][1], e[1][1], B[1], A[1], kar(k, 0.8)); q4(e[1][0], e[0][0], A[0], B[0], kar(k, 0.8)); } e = [A, B]; }
      // Direk başındaki yaldızlı yaprak
      const M = (w, h, d = 0) => V(a + t[0] * w + u[0] * (d + 0.03), b + t[1] * w + u[1] * (d + 0.03), h); for (const s of [-1, 0, 1]) for (const e1 of s ? [1] : [1, 0.6]) { const L = 0.15 * e1, L1 = [[0, 0], [0.025, L * 0.45], [s * 0.06 + 0.012, L], [s * 0.06 - 0.012, L], [-0.025, L * 0.45]].map(([w, h]) => [w + s * h * 0.25, H5 + 0.06 + h]); for (const sd of [0, 1]) pano("csPik", M, L1, 0.01 + 0.012 * sd + (e1 < 1 ? 0.02 : 0), kar(R.altin, 0.75 + e1 * 0.25)); } torna("csPik", a, b, [[0.045, H5 + 0.05], [0.05, H5 + 0.08], [0.02, H5 + 0.11]], 8, R.altinK); });
    const hal = (q, h, k, c) => { const n = cep ? 16 : 32; let e = null; for (let i = 0; i <= n; i++) { const f = (i / n) * 2 * PI, p = V(Math.cos(f) * q, Math.sin(f) * q - BB, h); if (e) cz(e, p, k, c, undefined, 6); e = p; } }; hal(0.46, 4.27, 0.022, R.kusak); hal(0.265, 4.86, 0.018, R.kusak); torna("csPik", 0, -BB, [[0.26, 4.99], [0.29, 5.01], [0.29, 5.05], [0.1, 5.1], [0.055, 5.16], [0.05, 5.2]], 20, R.yesil);
    for (let i = 0; i < 16; i++) { const f = ((i + 0.5) / 16) * 2 * PI, u = [Math.cos(f), Math.sin(f)], M = (w, h, d = 0) => V(-u[1] * w + u[0] * (0.27 + d), u[0] * w + u[1] * (0.27 + d) - BB, h); const L = [[-0.03, 5.02], [0.03, 5.02], [0.045, 5.08], [0, 5.16], [-0.045, 5.08]], A = (d0) => (w, h, d) => M(w, h, d0 + (h - 5.02) * 0.45 + d); pano("csPik", A(0), L, 0.004, R.altin); pano("csPik", A(0), [...L].reverse(), 0.0, R.altinK); }
    torna("csPik", 0, -BB, [[0.05, 5.18], [0.035, 5.26], [0.04, 5.3], [0.1, 5.35], [0.13, 5.42], [0.1, 5.49], [0.04, 5.53], [0.06, 5.56], [0.03, 5.6], [0.025, 5.7], [0.04, 5.72], [0.02, 5.75]], cep ? 12 : 24, R.altin);
    // Halka: içindeki yazı seçilemediği için boş; yüzü bakana dönük
    { const M = hat([-1, -BB], [1, -BB]), y = 5.9; for (const [q, k] of [[0.15, 0.016], [0.115, 0.007]]) { let e = null; for (let i = 0; i <= 32; i++) { const f = (i / 32) * 2 * PI, p = [1 + Math.cos(f) * q, y + Math.sin(f) * q]; if (e) cz(M(...e), M(...p), k, R.altin, undefined, 6); e = p; } } }
  }
  /* ---------- Alçak dökme demir korkuluk ---------- */
  const palmet = (M, u, h, s = 1, c = R.beyaz) => { const L = [[-0.014, 0], [0.014, 0], [0.012, 0.05], [0.028, 0.075], [0.018, 0.095], [0.04, 0.115], [0.026, 0.135], [0.03, 0.155], [0.012, 0.165], [0, 0.195], [-0.012, 0.165], [-0.03, 0.155], [-0.026, 0.135], [-0.04, 0.115], [-0.018, 0.095], [-0.028, 0.075], [-0.012, 0.05]].map(([a, b]) => [u + a * s, h + b * s]); pano("csPik", M, L, 0.009, c); pano("csPik", M, L, -0.009, c); yanlar("csPik", M, kapa(L), 0.009, -0.009, kar(c, 0.8)); if (cep) return; for (const e of [-1, 1]) { let p = null; for (let i = 0; i <= 6; i++) { const f = 1.6 + (i / 6) * 3.6, q = [u + e * (0.04 + Math.cos(f) * 0.022) * s, h + (0.045 + Math.sin(f) * 0.028) * s]; if (p) cz(M(...p, 0), M(...q, 0), 0.0065 * s, c, undefined, 4); p = q; } } };
  function parca(p, q, H = 0.93) {
    const M = hat(p, q), l = M.l, c = R.acikP, n = Math.max(3, Math.round(l / 0.178)), w = l / n, by = (h, b, z = 0.012, k = c) => kutu("csPik", M, l / 2, h, l, b, -z, z, k), a = 0.17, b = H - 0.13, ym = (a + b) / 2, k = 0.0165; by(0.05, 0.02); by(0.15, 0.016); by(H - 0.12, 0.016); kutu("csPik", M, l / 2, H - 0.022, l + 0.02, 0.03, -0.03, 0.03, R.yesil); by(H - 0.036, 0.014, 0.02, R.yesilK);
    for (let i = 0; i <= n; i++) { const u = i * w, hy = (b - a) / 2, e = 0.046, S2 = (y, s) => { const h1 = y + s * hy * 0.17, h2 = y + s * hy * 0.83, L = (x0, y0, x1, y1) => { if (x0 < -0.001 || x1 < -0.001 || x0 > l + 0.001 || x1 > l + 0.001) return; cz(M(x0, y0, 0), M(x1, y1, 0), k, c, undefined, 4); }; for (const g1 of [-1, 1]) { L(u + g1 * e, h1, u + g1 * e, h2); L(u + g1 * e, h2, u + (g1 * w) / 2, y + s * hy); L(u + g1 * e, h1, u + (g1 * w) / 2, y); } }; S2(ym, 1); S2(ym, -1); }
    // Gülçeli kuşaklar
    for (const h of [0.108, H - 0.076]) for (let i = 0; i < n; i++) { const u = (i + 0.5) * w; let e = null; for (let j = 0; j <= 8; j++) { const f = (j / 8) * 2 * PI, t = [u + Math.cos(f) * w * 0.44, h + Math.sin(f) * 0.032]; if (e) cz(M(...e, 0), M(...t, 0), 0.007, c, undefined, 4); e = t; } if (!cep) for (let j = 0; j < 3; j++) { const x = u + (j - 1) * w * 0.24; cz(M(x - 0.008, h, 0), M(x + 0.008, h, 0), 0.012, c, undefined, 5); } }
    const m = Math.round(l / 0.155); for (let i = 0; i < m; i++) palmet(M, ((i + 0.5) * l) / m, H + 0.005, 1, i % 5 === 3 ? R.acik : R.beyaz);
  }
  function dirsek(p, dis, H = 0.93) { // köşe babası ve önündeki S kıvrımlı payanda
    torna("csPik", ...p, [[0.045, -0.05], [0.045, 0.06], [0.032, 0.09], [0.032, H - 0.02], [0.05, H], [0.05, H + 0.02], [0.03, H + 0.04], [0.045, H + 0.08], [0.052, H + 0.12], [0.03, H + 0.17], [0.018, H + 0.19], [0.024, H + 0.21], [0.004, H + 0.25]], cep ? 8 : 14, R.altinK); const l = Math.hypot(...dis), u = dis.map((v) => v / l), M = (x, h, d = 0) => V(p[0] + u[0] * x - u[1] * d, p[1] + u[1] * x + u[0] * d, h), L = []; for (let i = 0; i <= 24; i++) { const t = i / 24; L.push([0.045 + 0.2 * (1 - t) ** 1.6 + 0.045 * Math.sin(t * 2 * PI) * (1 - t * 0.3), 0.02 + 0.84 * t]); } for (const d of [-0.012, 0.012]) for (let i = 1; i < L.length; i++) cz(M(...L[i - 1], d), M(...L[i], d), 0.013, R.altinK); const sr = (x, h, q, s, b) => { let e = null; for (let i = 0; i <= 16; i++) { const f = b + s * i * 0.42, z = q * (1 - i / 21), t = [x + Math.cos(f) * z, h + Math.sin(f) * z]; if (e) cz(M(...e, 0), M(...t, 0), 0.011, R.altinK); e = t; } }; sr(0.2, 0.08, 0.075, 1, -1.5); sr(0.1, 0.34, 0.055, -1, 2.6); sr(0.085, 0.62, 0.045, 1, 0.4); sr(0.075, 0.8, 0.035, -1, 1.5);
  }
  function korkuluk() {
    const p = [[-1.5, 0.45], [1.5, 0.45], [2.72, -0.77], [2.72, -2.93], [1.5, -4.15], [-1.5, -4.15], [-2.72, -2.93], [-2.72, -0.77]]; p.forEach((q, i) => { parca(q, p[(i + 1) % 8]); dirsek(q, [q[0], q[1] + BB]); });
    // Türbeye doğru uzanan ek korkuluk
    const e = [[-2.72, -0.77], [-4.75, -1.5], [-6.8, -2.24], [-8.85, -2.98]]; for (let i = 1; i < e.length; i++) { parca(e[i], e[i - 1]); dirsek(e[i], [-0.34, 0.94]); }
  }
  o.yap = () => { const ic = (x, y) => { const [a, b] = ab(x, y); return a > -9 && a < 9 && b > -8 && b < 13; }; aralikAc(S, o, ic); bosalt(S, { ...o, ab }, [[-9, 9, -8, 13]]); const sic = (x, y) => { const X1 = x - 21.6, Y1 = y - 29.8, u = X1 * 0.475 - Y1 * 0.88, v = -X1 * 0.88 - Y1 * 0.475; return u > -6 && u < 24 && v > -22 && v < 13; }; aralikAc(S, o, sic); yolBosalt(S, (x, y) => ic(x, y) || sic(x, y)); so.yap(); ikiRenk(sivaA, S.b("smbSiva"), g + 0.95, [0.56, 0.27, 0.55], [0.4, 0.64, 0.78]); S.b("smbParke").duz(Q(-9, 10, -3, 13).reverse(), null, g - 0.012, [1, 1, 1], 4); kaide(); sebeke(); tac(); korkuluk(); };

  return o;
}
