// MEM Û ZÎN TÜRBESİ (Cizre): beyaz derzli bazalttan küçük kare yapı; yüksek set üstünde, önünde basamak, bahçe, taş duvar, demir kapı.
// Dayanak: Commons'taki tek fotoğraf (KediÇobanı, CC BY-SA 4.0). Kamerası çözüldü: yapının altı köşesi 6 pikselin altında tuttu.
// Var olan: ön ve sağ yüzün örgüsü, kesme taş saçak sırası, iki çörten, basık kemerli açıklık, set duvarı, basamaklar, bahçe duvarı, demir kapı, tabela (yazısı okunuyor).
// Tahmin: ölçeği (kayıttaki taban), arka ve sol yüz (sade), basamak sayısı. Karanlık açıklıkta bir ışık şeridi dışında bir şey görünmez: içi çizilmedi.
// Sapma: açıklığın önüne gelen nar çalısı sağa alındı.
// Yerel eksen: b bakana doğru (batı), a sağa; h = 0 setin üstü.
import { cevreEkle, yesillik, komsuRenk } from "./bulut-d-cevre.js";
import { cubuk } from "./hudayi.js";
import { tasKabart } from "./bulut-d-tas32.js";
import { kar, PI } from "./cimcime-ortak.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { D4, kapa, duvarSil } from "./vezir-ortak.js";
import { kirSer } from "./bulut-d-ortak.js";
import { kut, otlar } from "./bulut-d-ahlat.js";
import { mnMalzeme, R } from "./mem-u-zin-doku.js";

const B = 2.6, HD = 3.59, BH = -1.35, YOLH = -1.42, ON = (a) => 17.3 - 0.37 * a, SET = (a) => 10.25 - 0.15 * a, uv = [0, 0, 1, 0, 1, 1, 0, 1], yum = (t) => { const q = Math.min(1, Math.max(0, t)); return q * q * (3 - 2 * q); };
const AC = [[-0.56, 0], [0.66, 0], [0.7, 1.35], [0.66, 1.62], [0.52, 1.86], [0.32, 2.02], [0.06, 2.1], [-0.2, 2.05], [-0.42, 1.92], [-0.6, 1.66], [-0.68, 1.35]], BAS = [1.45, 2.6, 7], A0 = -13, A1 = 12.5;
export function memUZin(Sh) {
  const X = eksen(Sh, [0, 0], 270, [5, 5], 1.42), { ab, W, P, g } = X, cep = !!Sh.cep, ham = X.yer, uz = (a, b) => Math.hypot(Math.max(A0 - a, a - A1, 0), Math.max(-11 - b, b - 21, 0));
  const yer0 = (a, b) => (b < SET(a) ? 0 : b < ON(a) ? BH + 0.03 * Math.sin(a * 1.3) * Math.sin(b) : YOLH), Zd = (a, b) => { const q = yum(uz(a, b) / 5), y = yer0(a, b); return y + (Sh.ham(...P(a, b)) - g + 0.05 - y) * q; };
  X.yer = (x, y, h) => { const [a, b] = ab(x, y), q = uz(a, b); return q > 5.5 ? ham(x, y, h) : Math.hypot(a, b) < 0.01 ? g : g + Math.min(Zd(a, b), Zd(a, b + 1.2), Zd(a, b - 1.2)) - 0.35 * yum((5.5 - q) / 2); };
  const ics = (a, b) => a > A0 && a < A1 && b > SET(a) && b < ON(a);
  const o = sahneO(Sh, X, {
    merkez: P(0, 0), yari: 3.6, tepe: 3.7, vakit: "ogle", icKat: g, icMalzeme: () => mnMalzeme(Sh.cep), hedefKay: [0, 0], bakisAyar: { u: 0.3, e: 0, d: 19.5, dik: { s: 0.12, e: 0, d: 25 } }, yayDar: [-5, 4], alttan: 1,
    serbest: (x, y) => { const [a, b] = ab(x, y); if (Math.abs(a) < B + 0.4 && Math.abs(b) < B + 0.4) return false; if (a > A0 && a < A1 && (Math.abs(b - ON(a)) < 0.6 || Math.abs(b - SET(a)) < 0.35) && !(a > 1 && a < 2.7)) return false; return uz(a, b) < 1 ? true : undefined; },
    kamBos: (x, y) => { const [a, b] = ab(x, y); return b > 3.2 && b < 20 && a > A0 && a < A1 ? g + yer0(a, b) + 1.35 : undefined; },
    dolu: [X.pol([[-B, -B], [B, -B], [B, B], [-B, B]])], sil: (q) => { const [a, b] = ab(...q.m), [x, y] = q.m; return Math.hypot(a, b) < 13 || (x > -3 && x < 9.5 && y > -26 && y < 14); }, alan: [],
    agac: [["cinar", ...P(-6.2, 12.0), 0.8], ["cinar", ...P(-6.4, 3.4), 0.72], ["cinar", ...P(6.6, 1.6), 0.8], ["cinar", ...P(-10.5, 11.5), 0.55], ["cinar", ...P(10.6, 9.6), 0.55], ["cinar", ...P(5.5, -7), 0.75], ["cinar", ...P(9, -5), 0.7], ["cinar", ...P(-6, -8), 0.45], ["cinar", ...P(-3.5, -9.5), 0.4], ["cinar", ...P(11.5, 2), 0.6]], yuru: [...P(1.9, 14), ...P(0.1, 4.4)]
  });
  o.ziyaret = () => [
    { yol: [W(4.9, 18.7, 0.25), W(3.6, 18.7, 0.25)], bak: W(1.6, 13.5, 0.05), ad: "Bahçe kapısı", yazi: "Bahçenin önünde kapak taşlı alçak bir duvar ve demir bir kapı vardır. Tabelada “Mem û Zîn Türbesi” yazar. Mem ile Zîn’in hikâyesi halk anlatısıdır; 15. yüzyıla yerleştirilir." },
    { yol: [W(2.1, 15.2, 0.38), W(2.7, 13.2, 0.38)], bak: W(0.2, 0, 1.5), ad: "Mem û Zîn Türbesi", yazi: "Cizre’de, bahçe içinde yüksek bir set üstünde duran küçük bazalt yapı. Koyu taşları beyaz derzler ayırır. Ahmed-i Hânî’nin destanına konu olan, kavuşamadan ölen Mem ile Zîn’in burada yattığına inanılır." },
    { yol: [W(1.4, 8.4, 1.65), W(0.7, 6.4, 1.6)], bak: W(0.1, 2.6, 1.55), ad: "Kemerli açıklık", yazi: "Yapıya basık kemerli, alçak bir açıklıktan girilir. Fotoğrafta açıklığın ardı karanlıktır; içerideki kabirler görünmediği için çizilmedi. Arkadaki yüzler de görünmediğinden sade bırakıldı." }
  ];
  o.insan = () => []; duvarSil(Sh, (x, y) => { const [a, b] = ab(x, y); return Math.hypot(a, b) < 20; }); takimla(Sh, "mn", o, R.kapak, R.koyu, 4330); const { r, T_: K } = o, { Y, pano, yanlar } = K, cub = (ad, p, q, k, c, n = 6) => cubuk(Sh, "mn" + ad, p, q, k, c, n), U4 = (k = 0) => (u, h) => [u / 4 + k, h / 4 + k * 0.7];
  const N0 = (i) => { const f = (i * PI) / 2, s = Math.sin(f), c = Math.cos(f); return (u, h, d = 0) => W(s * (B + d) + c * u, c * (B + d) - s * u, h); };
  // İki nokta arasında duvar yüzü (a artarken bakana dönük)
  const cizgi = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), t = [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; return [(u, h, d = 0) => W(p[0] + t[0] * u - t[1] * d, p[1] + t[1] * u + t[0] * d, h), l]; };

  function turbe() {
    for (let i = 0; i < 4; i++) {
      const n = N0(i), on = i === 0, kb = on || (i === 1 && !cep); if (kb) { // beyaz derzin içinden taşan bazalt taşlar
        pano("mnDuzB", n, D4(-B, B, -0.3, 3.38), 0, [0.5, 0.49, 0.465], undefined, on ? [AC] : []); const L = []; let h = -0.25; while (h < 3.3) { const s = Math.min(3.375 - h, 0.17 + r() * 0.1); let u = -B + 0.01; while (u < B - 0.02) { let e = u + 0.17 + r() * r() * 0.3; if (B - e < 0.14) e = B - 0.005; const hs = h + (r() - 0.5) * 0.035; const gen = (y) => (y > 2.12 ? 0 : y < 1.3 ? 0.71 : 0.72 * Math.sqrt(Math.max(0, 1 - ((y - 1.3) / 0.84) ** 2.2))), w = on ? gen(hs + 0.02) : 0, v = u, z = e, it = (a, b) => b - a > 0.07 && L.push([a + 0.007 + r() * 0.006, b - 0.007 - r() * 0.006, hs + 0.006 + r() * 0.008, hs + s - 0.007 - r() * 0.01, kar([R.koyu[0] * 1.06, R.koyu[1], R.koyu[2] * 0.92], 1.3 + r() * 1.0)]); if (w < 0.01 || z < -w || v > w) it(v, z); else { it(v, -w); it(w, z); } u = e; } h += s; } tasKabart(Y("Tas"), n, L, (u, h) => [u / 2, h / 2], [1, 1, 1], r, { D: 0.034, us: 8, tas: 0.6, n: cep ? 3 : 4, m: 3 });
      } else pano("mnMoloz", n, D4(-B, B, -0.3, 3.38), 0, R.bir, U4(i * 0.31), on ? [AC] : []); kirSer(K, "mnKir", n, [-B, B, 0, 3.38], on ? [AC] : [], i * 0.23, 0.006, 5);
      // Kesme taş saçak sırası
      const bos = i % 2 ? [] : [[-2.06, -1.72], [1.66, 2.0]]; let u = -B - 0.03; while (u < B) { const e = Math.min(B + 0.03, u + 0.42 + 0.25 * r()), ck = bos.some(([p, q]) => e > p && u < q), h1 = HD - (ck ? 0.1 : 0) - 0.015 * r(); kut(Y("Tas"), n, u + 0.004, e - 0.004, 3.38, h1, -0.35, 0.04, kar(R.kapak, 0.68 + 0.16 * r()), 1.4); u = e; }
      for (const [p, q] of bos) { const y = Y("Tas"), k = kar(R.koyu, 1.1); kut(y, n, p, q, 3.0, 3.12, -0.1, 0.3, k, 1); kut(y, n, p, p + 0.09, 3.12, 3.34, -0.1, 0.26, k, 1); kut(y, n, q - 0.09, q, 3.12, 3.34, -0.1, 0.26, k, 1); }
      if (on) {
        yanlar("mnMoloz", n, kapa(AC), 0, -0.55, kar(R.bir, 0.6)); pano("mnDuzB", n, D4(-0.8, 0.8, -0.1, 2.2), -0.55, R.kara, undefined, [D4(-0.3, -0.13, 0.06, 1.72)]); pano("mnDuzB", n, D4(-0.4, 0, 0, 1.8), -0.6, kar(R.isik, 0.75)); for (let j = 1; j < 14; j++) cub("DuzB", n(-0.62, j * 0.145, -0.3), n(0.68, j * 0.145, -0.3), 0.006, R.demir, 4);
      }
    }
    pano("mnTas", (u, h) => W(u, -h, 3.4), D4(-B + 0.3, B - 0.3, -B + 0.3, B - 0.3), 0, kar(R.kapak, 0.7), (u, h) => [u / 2, h / 2]);
    Y("Tas").dort(W(-1.0, 2.0, 0.035), W(1.1, 2.0, 0.035), W(1.1, 3.1, 0.035), W(-1.0, 3.1, 0.035), uv, kar(R.kapak, 0.95));
  }
  function set() {
    const [b0, b1, ns] = BAS, bh = -BH / ns, parca = [[A0, b0], [b0, b1], [b1, A1]]; parca.forEach(([p, q], i) => { const [n, l] = cizgi([p, SET(p)], [q, SET(q)]); pano("mnBlok", n, D4(0, l, BH - 0.4, 0), 0, R.bir, (u, h) => [(u + p) / 4, h / 4]); kirSer(K, "mnKir", n, [0, l, BH, 0], [], i * 0.3, 0.008, 6); if (i !== 1) { const m = Math.round(l / 0.55); for (let j = 0; j < m; j++) kut(Y("Tas"), n, (j * l) / m + 0.004, ((j + 1) * l) / m - 0.004, -0.05, 0.03, -0.4, 0.05, kar(R.kapak, 0.88 + 0.14 * r()), 1.4); } });
    const n = (u, h, d) => W(u, SET(2) + d, h); for (let j = 0; j < ns; j++) { const h1 = -j * bh, d1 = 0.3 * (j + 1); kut(Y("Tas"), n, b0, b1, BH - 0.1, h1 + 0.02 - (j ? 0 : 0.0), 0.3 * j - 0.1, d1, kar(R.kapak, 1.25 + 0.14 * r()), 1.6); }
  }
  function onDuvar() {
    const du = (p, q) => { const [n, l] = cizgi([p, ON(p)], [q, ON(q)]), t = -0.82; pano("mnIri", n, D4(0, l, YOLH - 0.4, t), 0.17, R.bir, (u, h) => [(u + p) / 4, h / 4]); pano("mnIri", (u, h, d) => n(l - u, h, -d), D4(0, l, BH - 0.4, t), 0.17, R.bir, (u, h) => [(u + p) / 4 + 0.4, h / 4]); for (const [e, s] of [[0, -1], [l, 1]]) pano("mnIri", (u, h) => n(e, h, s * u), D4(-0.17, 0.17, YOLH - 0.4, t), 0, kar(R.bir, 0.9), U4(0.2)); const m = Math.round(l / 0.27); for (let j = 0; j < m; j++) { const c = kar(R.kapak, 1.12 + 0.12 * r()), u0 = (j * l) / m + 0.004, u1 = ((j + 1) * l) / m - 0.004, y = Y("Tas"); kut(y, n, u0, u1, t, t + 0.09, -0.26, 0.26, c, 1.3); y.dort(n(u0, t + 0.09, 0.26), n(u1, t + 0.09, 0.26), n(u1, t + 0.19, 0), n(u0, t + 0.19, 0), [u0, 0, u1, 0, u1, 0.27, u0, 0.27], kar(c, 1.04)); y.dort(n(u1, t + 0.09, -0.26), n(u0, t + 0.09, -0.26), n(u0, t + 0.19, 0), n(u1, t + 0.19, 0), [u0, 0, u1, 0, u1, 0.27, u0, 0.27], kar(c, 0.96)); } }; du(2.68, A1); du(A0, 0.86);
    // Demir kapı: iki kanat, kare göz, topuzlu düğüm, sivri uç
    const [n, l] = cizgi([0.92, ON(0.92)], [2.62, ON(2.62)]), z0 = YOLH + 0.05, z1 = -0.72, c = R.demir, /* iki kanat içeri açık: ziyaretçi kapıdan girer */ ac = (u, h, d = 0) => { const s = u < l / 2, q = s ? u - 0.05 : l - 0.05 - u, f = 1.45, U = 0.05 + q * Math.cos(f) + d * Math.sin(f), V = -q * Math.sin(f) + d * Math.cos(f); return n(s ? U : l - U, h, V); }, D = (u0, h0, u1, h1, k) => cub("DuzB", ac(u0, h0), ac(u1, h1), k, c, 6); for (const u of [0.02, l - 0.02]) kut(Y("DuzB"), n, u - 0.028, u + 0.028, YOLH, z1 + 0.05, -0.028, 0.028, c, 1); for (const [u0, u1] of [[0.05, l / 2 - 0.03], [l / 2 + 0.03, l - 0.05]]) { const m = 6; for (let i = 0; i <= m; i++) { const u = u0 + ((u1 - u0) * i) / m; D(u, z0, u, z1 + 0.13, 0.007); D(u, z1 + 0.13, u, z1 + 0.18, 0.003); } for (let j = 0; j <= 5; j++) { const h = z0 + ((z1 - z0) * j) / 5; D(u0, h, u1, h, j % 5 ? 0.007 : 0.011); if (j && j < 5) for (let i = 1; i < m; i++) { const u = u0 + ((u1 - u0) * i) / m; kut(Y("DuzB"), ac, u - 0.013, u + 0.013, h - 0.013, h + 0.013, -0.013, 0.013, c, 1); } } }
    // Tabela
    const [s, L] = cizgi([0.62, ON(0.62) + 0.12], [1.86, ON(1.86) + 0.12]); for (const u of [0, L]) kut(Y("DuzB"), s, u - 0.02, u + 0.02, YOLH, 1.42, -0.02, 0.02, c, 1); kut(Y("DuzB"), s, 0, L, 0.88, 1.42, -0.015, 0.012, c, 1); pano("mnYazi", s, D4(0.04, L - 0.04, 0.92, 1.38), 0.014, R.bir, (u, h) => [(u - 0.04) / (L - 0.08), (h - 0.92) / 0.46]); cub("DuzB", s(L, -0.4, -0.02), s(L - 0.45, YOLH, -0.75), 0.018, c, 5);
  }
  // Boylu bahçe bitkisi: gövde, yaprak kümesi, isteğe bağlı çiçek
  const bitki = (a, b, H, en, n, cic = 0) => { const z = Zd(a, b), ns = 3 + ((r() * 3) | 0), y = Y("Ot"), M = cep ? 0.35 : 1; for (let i = 0; i < ns; i++) { const f = r() * 6.28, e = en * (0.3 + 0.6 * r()), hh = H * (0.7 + 0.35 * r()), uc = (t) => [a + Math.cos(f) * e * t * t, b + Math.sin(f) * e * t * t, z + hh * t]; for (let j = 0; j < 4; j++) cub("DuzB", W(...uc(j / 4)), W(...uc((j + 1) / 4)), 0.008 * (1.3 - j * 0.25), R.dal, 4); for (let j = 0; j < (n * 3 * M) / ns; j++) { const t = 0.12 + 0.86 * r(), p = uc(t), g2 = r() * 6.28, q = en * 0.35 * (1.15 - t) * Math.sqrt(r()) + 0.03, X0 = p[0] + Math.cos(g2) * q, Y0 = p[1] + Math.sin(g2) * q, s = (0.034 + 0.04 * r()) * (cep ? 1.5 : 1), h = r() * 6.28, d = [Math.cos(h) * s, Math.sin(h) * s], e2 = (r() - 0.3) * s * 1.6, u = [-d[1] * 0.45, d[0] * 0.45], z0 = p[2] + (r() - 0.5) * 0.08, k = cic && t > 0.4 && r() < cic ? R.pembe : R.yaprak[(r() * R.yaprak.length) | 0]; y.dort(W(X0 - d[0], Y0 - d[1], z0), W(X0 + u[0], Y0 + u[1], z0 + e2 / 2), W(X0 + d[0], Y0 + d[1], z0 + e2), W(X0 - u[0], Y0 - u[1], z0 + e2 / 2), uv, kar(k, 0.7 + 0.5 * r())); } } };
  function bahce() {
    const nx = 52, zm = (ad, b0, b1, nb, dh, k = 1, U = 2.4) => ag(Y(ad), (i, j) => { const a = A1 + 4.5 - ((A1 - A0 + 9) * i) / nx, p = b0(a), q = b1(a), b = p + ((q - p) * j) / nb, e = 1e-3; return W(a, b, Zd(a, Math.min(q - e, Math.max(p + e, b))) + dh); }, nx, nb, (i, j) => { const q = k * (0.9 + 0.08 * Math.sin(i * 0.9 + j * 0.6)); return ad === "Cim" ? [q * 0.62, q * 0.68, q * 0.56] : [q, q, q]; }, (i, j) => [(((A1 - A0 + 9) * i) / nx) / U, (b0(0) + ((b1(0) - b0(0)) * j) / nb) / U]); zm("Cim", () => -15, SET, 26, 0, 0.92); zm("Cim", SET, ON, 12, 0, 1.0); zm("Dos", ON, () => 25.5, 8, 0.01, 1.05, 4);
    // Set üstü ve bahçe yolu
    const yolla = (L, w, z) => { for (let i = 0; i + 1 < L.length; i++) { const [p, q] = [L[i], L[i + 1]]; const zp = z ?? yer0(...p) + 0.05, zq = z ?? yer0(q[0], q[1]) + 0.05; Y("Dos").dort(W(p[0] - w, p[1], zp), W(q[0] - w, q[1], zq), W(q[0] + w, q[1], zq), W(p[0] + w, p[1], zp), [0, p[1] / 4, 0, q[1] / 4, (2 * w) / 4, q[1] / 4, (2 * w) / 4, p[1] / 4], [1.08, 1.08, 1.08]); } }; yolla([[2.03, 11.9], ...Array.from({ length: 12 }, (_, i) => [1.96 - i * 0.017, 14 + i * 0.236])], 0.6); yolla([[0.1, 2.9], [0.8, 6], [2.03, 10]], 0.65, 0.03);
    // Sağ arkadaki moloz duvar
    { const [n, l] = cizgi([3.6, -3.4], [A1, -3.9]); pano("mnIri", n, D4(0, l, -0.3, 0.75), 0.2, [1.7, 1.7, 1.65], U4()); kut(Y("Tas"), n, 0, l, 0.75, 0.8, -0.2, 0.2, R.kapak, 1.4); pano("mnIri", (u, h, d) => n(l - u, h, -d), D4(0, l, -0.3, 0.75), 0.2, [1.6, 1.6, 1.55], U4()); }
    const Q = [[0.3, 11.4, 1.15, 0.5, 520, 0.05], [0.9, 11.0, 1.35, 0.4, 420, 0.04], [-0.7, 11.2, 1.0, 0.55, 420, 0.05], [3.2, 10.9, 0.85, 0.4, 380, 0.04], [4.0, 10.6, 0.6, 0.45, 300, 0.05], [5.6, 10.4, 0.7, 0.5, 360, 0.05], [7.0, 10.3, 1.7, 0.95, 2200, 0], [8.4, 10.4, 0.9, 0.5, 420, 0.04], [-2.2, 11.6, 0.8, 0.5, 340, 0.04], [-3.5, 12.0, 0.95, 0.5, 360, 0.03], [-4.8, 11.9, 0.7, 0.5, 300, 0.04], [-8.2, 12.6, 1.0, 0.6, 420, 0.03], [9.6, 11.2, 0.9, 0.5, 380, 0.04], [6.3, 13.9, 0.4, 0.4, 240, 0.05], [8, 13.4, 0.45, 0.4, 240, 0.05], /* fotoğraftaki boylu çalılar */ [-5.0, 12.9, 3.0, 1.5, 6500, 0], [8.8, 12.4, 2.6, 1.3, 5200, 0], [4.4, 0.6, 1.5, 0.9, 2400, 0], [-4.7, -0.4, 1.8, 1.0, 2600, 0], [5.8, -1.8, 2.4, 1.3, 3600, 0], [-6.4, 3.4, 1.3, 0.9, 1800, 0]]; for (const q of Q) bitki(...q);
    const Mo = cep ? 0.2 : 1; otlar(K, W, Zd, r, 34000 * Mo, (q) => { const a = A0 + (A1 - A0) * q(), b = 10 + 9 * q(); if (!ics(a, b) || b < SET(a) + 0.1 || b > ON(a) - 0.3 || (a > 1.1 && a < 2.7)) return null; return [a, b, 0.05 + 0.2 * q() * q()]; }, [...R.ot, ...R.ot, ...R.yesO]); otlar(K, W, Zd, r, 30000 * Mo, (q) => { const a = A0 + (A1 - A0) * q(), b = -10 + 19 * q(); return (Math.abs(a) < B + 0.1 && Math.abs(b) < B + 0.1) || b > SET(a) - 0.5 || (b > 2 && Math.abs(a - 0.1 - Math.max(0, b - 2.9) * 0.27) < 0.75) ? null : [a, b, 0.05 + 0.2 * q() * q()]; }, [...R.ot, ...R.yesO]);
  }
  o.yap = () => { turbe(); set(); onDuvar(); bahce(); bosalt(Sh, o, [[A0 - 2, A1 + 2, -13, 21]]); };
  // Sarı ve kahverengi apartmanlar, türbenin önünü saran nar ve hatmi çalıları
  komsuRenk(Sh, (b) => { const l = Math.hypot(...b.m); return l > 12 && l < 90 && ((b.m[0] * 7 + b.m[1]) & 1 ? "#c9ad7c" : "#a8876a"); });
  cevreEkle(Sh, o, (q) => { for (const [a, b, R, H, n] of [[3.0, 3.6, 0.8, 1.5, 850], [3.9, 4.9, 0.7, 1.2, 600], [-2.7, 3.8, 0.7, 1.0, 550], [-3.6, 4.8, 0.8, 1.3, 700], [-4.4, 2.2, 0.8, 1.6, 700], [4.8, 3.0, 0.8, 1.7, 750], [2.6, 6.2, 0.5, 0.7, 350], [3.6, 12.6, 1.0, 1.9, 1100], [-1.4, 12.0, 0.8, 1.3, 700], [-3.4, 12.8, 0.9, 1.6, 800], [5.6, 12.4, 0.8, 1.2, 600], [-0.2, 14.2, 0.6, 0.7, 350], [-2.4, 15.2, 0.7, 0.8, 400]]) yesillik(Sh, P(a, b), g + Zd(a, b) - 0.05, { R, H, n, K: ["#54703a", "#678447", "#41592c", "#7d9656"] }, q); });
  return o;
}
