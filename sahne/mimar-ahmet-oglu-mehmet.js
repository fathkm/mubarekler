// MİMAR AHMET OĞLU MEHMET TÜRBESİ (Çeşme): koyu kesme taştan sekizgen türbe; morumsu kırmızı kubbe, iki renkli taş kemerler, beyaz mermer söveler; bahçe içinde.
// Dayanak: Commons'taki tek fotoğraf. Kamera, sekizgenin görünen köşesi, kapı ve pencere söveleriyle çözüldü (kalıntı çoğunlukla 1 pikselin altında). Ölçek göz yüksekliği ile kapı boyundan.
// Yön: iki yüzün de gölgede oluşu, solda yükselen arazi ve haritadaki komşu yapının köşesi kapıyı kuzey-kuzeybatıya koyar.
// Tahmin: fotoğrafta görünmeyen altı yüz (sade bırakıldı), kubbenin dallarla örtülü tepesi, sağdaki basamaklar, yapının içi (çizilmedi).
// Yerel eksen: b kapının baktığı yöne, a kapıya bakınca sağa; h türbenin önündeki taş döşemeden yukarı.
import { yum } from "./bursa-ortak.js";
import { kar, PI, aralikAc } from "./cimcime-ortak.js";
import { eksen, sahneO, bosalt, takimla, D4 } from "./sahabe-ortak.js";
import { duvarSil } from "./vezir-ortak.js";
import { T_, Mt } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { agacEkle, aMalzeme } from "./bulut-a-ortak.js";
import { cimen } from "./bulut-a-hazire.js";
import { cokgenOrgu } from "./bulut-a-orgu.js";
import { arac, u4 } from "./bulut-a-ege.js";

const R = {
  tas: T_(["#62564a", "#5b5046", "#695c50", "#554b41", "#665847"]), derz: renk("#8d857b"), kai: T_(["#6a5c55", "#62554f"]), mer: renk("#cfcbc0"), merK: renk("#a9a69d"), kem: [renk("#b9b4a8"), renk("#97685c"), renk("#c4c0b5"), renk("#7d7a75")], kub: renk("#80525a"), sac: renk("#a2643f"), sacK: renk("#85493a"), dem: renk("#1d1c1c"), ic: renk("#121213"), lev: renk("#b5b8b2"),
  dos: T_(["#8f8a84", "#86817b", "#979289"]), yol: T_(["#a5a298", "#9b988f", "#aeaba1"]), bor: renk("#c9c6bd"), top: renk("#a08d70"), ot: T_(["#6c7440", "#7d7f49", "#8d8455"]), cit: T_(["#4f7a34", "#5f8d3e", "#426a2c", "#6f9a49"]), lav: T_(["#8b948c", "#7b857c", "#9aa096"]), moloz: T_(["#b3a78f", "#a3977f", "#c0b59f"])
};
const C0 = [0.6, 0.9], A = 3.57, HT = 4.29, HP = 0.62, YZ = 2 * A * Math.tan(PI / 8), AT = 4.95;
const BL = -7, zz = (a, b) => (b > 5 ? 0.028 * (b - 5) : 0) - 0.05;

export function mimarAhmetOgluMehmet(S) {
  const X = eksen(S, C0, 341, [A, A], 0.35), { P, ab, W: V, g, hat, pol } = X, cep = !!S.cep, CC = [0, 0.4], kos = (k) => Array.from({ length: 8 }, (_, i) => { const t = PI / 8 + (i * PI) / 4, q = k / Math.cos(PI / 8); return [q * Math.sin(t), q * Math.cos(t)]; }), sekiz = (a, b, k) => { const x = Math.abs(a), y = Math.abs(b); return x < A + k && y < A + k && x + y < (A + k) * 1.4142; };
  const sagS = (b) => (b < 4.6 ? 4.0 : 8), alan = (a, b) => a > BL && a < sagS(b) && b > -4.9 && b < 17, yolM = (b) => -1.18 - 0.055 * (b - 7), yolda = (a, b, k = 0) => b > 4.6 && Math.abs(a - yolM(b)) < 0.86 + k;
  const o = sahneO(S, X, {
    merkez: P(...CC), yari: 6, tepe: 7.4, alttan: 1, vakit: "ogle", icMalzeme: () => aMalzeme("mi", S.cep, 1600, () => ({ miYap: Mt({ roughness: 0.85, side: 2 }) })), hedefKay: P(0, 0.6).map((v, i) => v - P(...CC)[i]), bakisAyar: { u: -0.3, e: 0.05, d: 13.4, dik: { s: -0.3, e: 0.07, d: 14 } }, yayDar: [-2, 4], yama: { m: P(0, 5), y: 30 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), a2 = Math.max(BL, Math.min(sagS(b), a)), b2 = Math.max(-4.9, Math.min(17, b)), d = Math.hypot(a - a2, b - b2), z = g + zz(a2, b2) + (d ? (a < BL ? 0.75 : 0) : -0.25); return z + (h - z) * yum(0, 8, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (sekiz(a, b, 0.5)) return false; if (b > A && b < 4.7 && a > -1.7 && a < 1.2) return false; return alan(a, b) ? true : undefined; },
    dolu: [pol(kos(A))], sil: (q) => { const [a, b] = ab(...q.m); return Math.hypot(a, b) < 3.5 || (a > -2 && a < 9 && b > 3 && b < 13); }, alan: [["zemin", pol([[BL - 0.3, 17.2], [8.2, 17.2], [8.2, 4.5], [4.2, 4.5], [4.2, -5.1], [BL - 0.3, -5.1]])]], agac: [], yuru: [...P(-1.6, 13), ...P(-1.1, 7)]
  });
  o.ziyaret = () => [
    { yol: [V(-1.7, 14.5, 1.95), V(-1.45, 11.0, 1.85)], bak: V(0, 2.5, 2.4), ad: "Bahçe yolu", yazi: "Çeşme’de, bahçe içinde Mimar Ahmet oğlu Mehmet’in türbesindeyiz. Koyu renkli kesme taştan yapılmıştır; üstünü morumsu kırmızı bir kubbe örter." },
    { yol: [V(-1.15, 7.8, 1.7), V(-0.5, 6.6, 1.65)], bak: V(0, 3.6, 2.1), ad: "Kapı", yazi: "Kapı beyaz mermer sövelidir. Üstündeki kemerde açık ve kırmızımsı taşlar sırayla dizilmiştir. Kemerin altındaki küçük mermer levha fotoğrafta okunmadığı için boş bırakıldı." },
    { yol: [V(-3.0, 6.6, 1.65), V(-4.2, 5.6, 1.65)], bak: V(-2.5, 2.5, 1.95), ad: "Demirli pencere", yazi: "Yandaki yüzde demir parmaklıklı, mermer çerçeveli bir pencere vardır. Türbenin öteki yüzleri ve içi elimizdeki fotoğrafta görünmüyor; o yüzler sade çizildi, içerisi çizilmedi." },
    { yol: [V(-1.6, 6.8, 1.65), V(-0.4, 6.0, 1.65)], bak: V(0, 3.6, 1.6), ad: "Dua", yazi: "Burada yatan zatın hayatı hakkında güvenilir bir bilgi bulunamadı; adı kayıtlarda Mimar Ahmet oğlu Mehmet diye geçer. Kapıdan içeri bakıp ruhuna bir Fâtiha okuyalım." }
  ];
  o.insan = () => [];
  takimla(S, "mi", o, R.tas, R.derz, 1600); const { r, T_: T } = o, { Y, sec, pano, yanlar } = T, Q = arac(S, "mi", X, C0, r, T), { kut, cb } = Q, F3 = (M, d) => (u, h) => { const q = M(u, h, d), [a, b] = ab(q[0], q[1]); return [a, b, h]; };
  const RA = 1.035, ZU = 2.8, ZK = 3.95, RI = 0.66, ZKI = 3.52, egri = (c, w, z0, z1, u) => { const t = Math.abs(u - c) / w; return t >= 1 ? -99 : z0 + (z1 - z0) * (1 - t * t) ** 0.5 * (1 - 0.0 * t); };
  // Sıra yükseklikleri fotoğraftaki derzlerden okundu
  const SR = [HP, 0.84, 1.05, 1.59, 1.94, 2.34, 2.58, ZU, 3.14, 3.5, 3.75, 3.97, HT];
  // Kesme taş yüz; delik: sövelerin dış kutusu [u0, u1, z0, z1], kemer merkezi c
  const yuz = (M, L, del, c) => { pano("miHarc", M, D4(0, L, HP - 0.05, HT), -0.008, R.derz, undefined, del ? [[[del[0] + 0.03, del[2] + 0.02], [del[1] - 0.03, del[2] + 0.02], [del[1] - 0.03, ZU + 0.001], ...Array.from({ length: 21 }, (_, i) => [c + (RI + 0.05) * Math.cos((i * PI) / 20), ZU + 0.002 + (ZKI + 0.05 - ZU) * Math.sin((i * PI) / 20)]), [del[0] + 0.03, ZU + 0.001]].filter((p, i, L) => !i || Math.hypot(p[0] - L[i - 1][0], p[1] - L[i - 1][1]) > 1e-4)] : []); for (let i = 0; i + 1 < SR.length; i++) { const h0 = SR[i] + 0.006, h1 = SR[i + 1] - 0.006; let u = 0, j = 0; while (u < L - 0.01) { let w = 0.42 + r() * 0.45; if (!j && i % 2) w *= 0.6; if (L - u - w < 0.26) w = L - u; const a = u + (j ? 0.006 : 0), b = u + w - (L - u - w < 0.01 ? 0 : 0.006), k = kar(sec(R.tas), 0.9 + r() * 0.2); u += w; j++; if (!del) { pano("miTas", M, D4(a, b, h0, h1), 0, k); continue; }
      if (h0 >= ZU) { const m = Math.max(1, Math.ceil((b - a) / 0.04)); if (h0 > ZK || b < c - RA || a > c + RA) { pano("miTas", M, D4(a, b, h0, h1), 0, k); continue; } for (let e = 0; e < m; e++) { const p = a + ((b - a) * e) / m, q = a + ((b - a) * (e + 1)) / m, zp = Math.min(h1, Math.max(h0, egri(c, RA, ZU, ZK, p))), zq = Math.min(h1, Math.max(h0, egri(c, RA, ZU, ZK, q))); if (h1 - Math.min(zp, zq) > 0.003) pano("miTas", M, [[p, zp], [q, zq], [q, h1], [p, h1]], 0, k); } continue; }
      const par = (a, b, h0, h1) => { if (b - a > 0.02 && h1 - h0 > 0.015) pano("miTas", M, D4(a, b, h0, h1), 0, k); }; if (h1 <= del[2] || h0 >= del[3] || b <= del[0] || a >= del[1]) { par(a, b, h0, h1); continue; } par(a, Math.min(b, del[0]), h0, h1); par(Math.max(a, del[1]), b, h0, h1); par(Math.max(a, del[0]), Math.min(b, del[1]), h0, del[2]); par(Math.max(a, del[0]), Math.min(b, del[1]), del[3], h1); } } };
  // İki renkli taşlardan kemer ve hafif çukur alınlık
  const kemer = (M, c) => { const n = 11, N = (t, w, z1) => [c + w * Math.cos(t), ZU + (z1 - ZU) * Math.sin(t)]; for (let i = 0; i < n; i++) { const m = 4, t0 = PI - (i * PI) / n - 0.006, t1 = PI - ((i + 1) * PI) / n + 0.006, k = kar(R.kem[[0, 1, 2, 1, 0, 3, 2, 1, 2, 1, 0][i]], 0.94 + r() * 0.12); for (let j = 0; j < m; j++) { const a = t0 + ((t1 - t0) * j) / m, b = t0 + ((t1 - t0) * (j + 1)) / m; pano("miTas", M, [N(a, RI, ZKI), N(b, RI, ZKI), N(b, RA - 0.004, ZK - 0.004), N(a, RA - 0.004, ZK - 0.004)], 0.006, k); const p = N(a, RI, ZKI), q = N(b, RI, ZKI); Y("Tas").dort(M(...q, 0.006), M(...p, 0.006), M(...p, -0.09), M(...q, -0.09), u4, kar(k, 0.8)); } } const L = [[c - RI, ZU], [c + RI, ZU]]; for (let i = 0; i <= 24; i++) L.push(N((i * PI) / 24, RI, ZKI)); pano("miHarc", M, L, -0.085, R.derz); for (const [z0, z1, S0] of [[ZU, 2.96, [-0.62, 0.02, 0.62]], [2.965, 3.325, [-0.6, -0.36, 0.38, 0.6]], [3.33, 3.5, [-0.42, 0.05, 0.42]]]) for (let i = 0; i + 1 < S0.length; i++) { const kes = (u) => Math.min(z1, egri(c, RI, ZU, ZKI, c + u) - 0.005), a = S0[i] + 0.004, b = S0[i + 1] - 0.004, G = [[c + a, z0], [c + b, z0]]; for (let e = 8; e >= 0; e--) { const u = a + ((b - a) * e) / 8; G.push([c + u, Math.max(z0 + 0.002, kes(u))]); } pano("miTas", M, G, -0.08, kar(sec(R.tas), 1.05)); } };
  function turbe() {
    const K = kos(A), Hz = YZ / 2; for (let i = 0; i < 8; i++) { const M = hat(K[(i + 7) % 8], K[i]), L = M.l, k = i === 0, p = i === 7; yuz(M, L, k ? [Hz - 0.69, Hz + 0.69, HP - 0.02, ZU] : p ? [Hz - 0.6, Hz + 0.6, 0.94, 2.74] : null, Hz); if (k || p) kemer(M, Hz); if (k) kapi(M, Hz); if (p) pencere(M, Hz); }
    // Kaide, saçak silmesi
    const kat = (L) => { for (let i = 0; i < 8; i++) { let on; for (const [d, h, c, ad] of L) { const s = kos(A + d), M = hat(s[(i + 7) % 8], s[i]); if (on) { const [N, h0] = on; Y(ad).dort(N(0, h0, 0), N(N.l, h0, 0), M(M.l, h, 0), M(0, h, 0), [0, 0, 2, 0, 2, 0.2, 0, 0.2], c); } on = [M, h]; } } };
    { const s = kos(A + 0.32); for (let i = 0; i < 8; i++) { const M = hat(s[(i + 7) % 8], s[i]); pano("miHarc", M, D4(0, M.l, -0.3, 0.41), -0.006, R.derz); let u = 0; while (u < M.l - 0.01) { let w = 0.5 + r() * 0.35; if (M.l - u - w < 0.3) w = M.l - u; pano("miTas", M, D4(u ? u + 0.006 : 0, u + w - (u + w > M.l - 0.01 ? 0 : 0.006), -0.3, 0.41), 0, kar(sec(R.tas), 0.92 + r() * 0.16)); u += w; } } }
    const k0 = R.kai[0], k1 = R.kai[1]; kat([[0.32, 0.41, k0, "Tas"], [0.36, 0.42, k0, "Tas"], [0.38, 0.46, k0, "Tas"], [0.36, 0.5, k0, "Tas"], [0.3, 0.52, k1, "Tas"], [0.16, 0.56, k0, "Tas"], [0.12, 0.6, k0, "Tas"], [-0.02, HP + 0.01, k0, "Tas"]]);
    kat([[-0.01, HT, R.sacK, "Siva"], [0.05, HT, R.sacK, "Siva"], [0.06, HT + 0.05, R.sac, "Siva"], [0.12, HT + 0.09, R.sacK, "Siva"], [0.165, HT + 0.11, R.sac, "Siva"], [0.17, HT + 0.17, R.sac, "Siva"], [0.11, HT + 0.19, R.kub, "Siva"]]);
    // Kubbe: sekizgen saçaktan yuvarlağa döner
    const n = cep ? 48 : 96, m = 18, RK = A + 0.12, HK = 2.35, nk = (i, j) => { const t = (i / n) * 2 * PI, e = j / m, f = e * PI / 2, x = Math.cos(f), kq = 1 / Math.cos(((t + PI / 8) % (PI / 4)) - PI / 8), q = RK * (x * (1 + (kq - 1) * Math.max(0, 1 - e * 2.2) ** 2)); return V(q * Math.sin(t), q * Math.cos(t), HT + 0.18 + HK * Math.sin(f)); }, y = Y("Siva"); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = nk(i, j), b = nk(i + 1, j), c = nk(i + 1, j + 1), d = nk(i, j + 1), u = [i / 6, j / 3, (i + 1) / 6, j / 3, (i + 1) / 6, (j + 1) / 3, i / 6, (j + 1) / 3]; y.dort(a, b, c, d, u, kar(R.kub, 0.97 + 0.05 * Math.sin(i * 0.4 + j * 0.7))); }
  }
  const sove = (M, L) => { for (const [a, b, c, d, e] of L) kut("Mermer", M, a, b, c, d, e, R.mer, -0.06); };
  function kapi(M, c) {
    const w = 0.47, z0 = 0.84, z1 = 2.57, O = D4(c - w, c + w, z0, z1); sove(M, [[c - 0.69, c - w, z0, z1, 0.03], [c + w, c + 0.69, z0, z1, 0.03], [c - 0.69, c + 0.69, z1, ZU, 0.03], [c - 0.69, c + 0.69, HP, z0, 0.06]]); for (const s of [-1, 1]) cb("Mermer", F3(M, 0.032)(c + s * (w + 0.03), z0), F3(M, 0.032)(c + s * (w + 0.03), z1 + 0.03), 0.012, R.mer, 6); cb("Mermer", F3(M, 0.032)(c - w - 0.03, z1 + 0.03), F3(M, 0.032)(c + w + 0.03, z1 + 0.03), 0.012, R.mer, 6); yanlar("miMermer", M, [...O, O[0]].reverse(), 0.02, -0.42, R.merK); pano("miCam", M, O, -0.4, R.ic);
    // İki kanatlı demir parmaklık kapı
    const f = F3(M, -0.2); for (const s of [-1, 1]) { const a = s < 0 ? c - w + 0.01 : c + 0.006, b = s < 0 ? c - 0.006 : c + w - 0.01; for (const [p, q, h0, h1] of [[a, a + 0.035, z0 + 0.02, z1 - 0.02], [b - 0.035, b, z0 + 0.02, z1 - 0.02], [a, b, z0 + 0.02, z0 + 0.06], [a, b, z1 - 0.06, z1 - 0.02], [a, b, 1.62, 1.66]]) kut("Demir", M, p, q, h0, h1, -0.18, R.dem, -0.22); for (let i = 1; i < 5; i++) cb("Demir", f(a + ((b - a) * i) / 5, z0 + 0.04), f(a + ((b - a) * i) / 5, z1 - 0.04), 0.008, R.dem, 5); for (let i = 1; i < 14; i++) { const h = z0 + 0.04 + ((z1 - z0 - 0.08) * i) / 14; cb("Demir", f(a, h), f(b, h), 0.006, R.dem, 4); } } kut("Demir", M, c - 0.06, c + 0.06, 1.68, 1.76, -0.16, R.dem, -0.2);
    // Kemer içindeki mermer levha ve kapı yanındaki küçük levha: yazıları okunmuyor, boş
    kut("Mermer", M, c - 0.355, c + 0.375, 2.97, 3.32, -0.055, R.mer, -0.09); kut("Demir", M, c - 0.9, c - 0.7, 2.26, 2.69, 0.03, R.dem, 0); kut("Boya", M, c - 0.88, c - 0.72, 2.28, 2.67, 0.034, R.lev, 0.02);
    // Kapı önü sahanlığı, soluna inen iki basamak
    const kutu = (a0, a1, b1, h) => { const L = [[a0, b1], [a1, b1], [a1, A], [a0, A]]; for (let i = 0; i < 4; i++) { if (i === 2) continue; const N = hat(L[i], L[(i + 1) % 4]); pano("miTas", N, D4(0, N.l, -0.2, h - 0.004), 0, kar(R.tas[i], 1.05)); } Y("Tas").dort(...L.map((p) => V(...p, h)), [0, 0, 1, 0, 1, 0.6, 0, 0.6], kar(R.kai[0], 1.12)); }; kutu(-0.6, 0.85, 4.5, 0.52); kutu(-1.0, -0.6, 4.45, 0.34); kutu(-1.42, -1.0, 4.45, 0.17);
  }
  function pencere(M, c) {
    const w = 0.42, z0 = 1.12, z1 = 2.52, O = D4(c - w, c + w, z0, z1); sove(M, [[c - 0.6, c - w, z0, z1, 0.03], [c + w, c + 0.6, z0, z1, 0.03], [c - 0.6, c + 0.6, z1, 2.74, 0.03], [c - 0.6, c + 0.6, 0.94, z0, 0.03]]); kut("Mermer", M, c - 0.62, c + 0.62, 2.7, 2.75, 0.05, R.mer);  pano("miTas", M, D4(c - 0.6, c + 0.6, 2.755, ZU - 0.004), 0, R.tas[0]); yanlar("miMermer", M, [...O, O[0]].reverse(), 0.02, -0.4, R.merK); pano("miCam", M, O, -0.35, R.ic); const f = F3(M, -0.06); for (let i = 1; i < 6; i++) cb("Demir", f(c - w + (2 * w * i) / 6, z0), f(c - w + (2 * w * i) / 6, z1), 0.01, R.dem, 6); for (let i = 1; i < 10; i++) cb("Demir", f(c - w, z0 + ((z1 - z0) * i) / 10), f(c + w, z0 + ((z1 - z0) * i) / 10), 0.01, R.dem, 6);
  }
  function bahce() {
    // Türbenin çevresinde taş döşeme
    const sek2 = (a, b, k) => { const x = Math.abs(a), y = Math.abs(b); return x < k && y < k && x + y < k * 1.4142; }, s = 0.55; for (let i = -10; i < 10; i++) for (let j = -10; j < 12; j++) { const a = i * s, b = j * s, ca = a + s / 2, d = b + s / 2, on = b > 4.4 && Math.abs(a + 1.0) < 1.7 && b < 6.4; if (!((sek2(ca, d, AT) || on) && !sek2(ca, d, A - 0.2)) || ca > 3.95) continue; Y("Tas").dort(...[[a + 0.005, b + 0.005], [a + s - 0.005, b + 0.005], [a + s - 0.005, b + s - 0.005], [a + 0.005, b + s - 0.005]].map(([p, q]) => V(p, q, Math.max(0, zz(p, q) + 0.02))), [a, b, a + s, b, a + s, b + s, a, b + s], kar(sec(R.dos), 0.94 + r() * 0.1)); }
    // Parke yol, iki yanında bordür
    const w = 0.105, l = 0.21; for (let j = 0; 6.35 + j * w < 17; j++) for (let i = -5; i < 5; i++) { const b = 6.35 + j * w, a0 = Math.max(-0.8, i * l + (j % 2 ? l / 2 : 0)), a1 = Math.min(0.8, i * l + (j % 2 ? l / 2 : 0) + l); if (a1 - a0 < 0.03) continue; const m = yolM(b); Y("Beton").dort(V(m + a0 + 0.003, b + 0.003, zz(0, b) + 0.03), V(m + a1 - 0.003, b + 0.003, zz(0, b) + 0.03), V(m + a1 - 0.003, b + w - 0.003, zz(0, b + w) + 0.03), V(m + a0 + 0.003, b + w - 0.003, zz(0, b + w) + 0.03), u4, kar(sec(R.yol), 0.92 + r() * 0.12)); }
    for (const e of [-0.87, 0.87]) for (let b = 6.35; b < 16.9; b += 0.8) { const b1 = Math.min(17, b + 0.79), p = [yolM(b) + e, b], q = [yolM(b1) + e, b1]; cb("Beton", [...p, zz(0, b) + 0.045], [...q, zz(0, b1) + 0.045], 0.065, kar(R.bor, 0.95 + r() * 0.08), 8); }
    // Alçak yeşil çitler ve boz çalılar
    const cit = [], ek = (e, b0, b1) => { for (let b = b0; b < b1; b += 0.1) for (let k = 0; k < 3; k++) cit.push([yolM(b) + e + (r() - 0.5) * 0.34, b, zz(0, b) + 0.08 + r() * 0.2]); }; ek(-1.25, 6.6, 16.8); ek(1.25, 6.9, 16.8); for (let t = 0; t < 26; t++) cit.push([-2.6 - 2.6 * (t / 26), 6.1 - 1.4 * (t / 26) + (r() - 0.5) * 0.3, 0.1 + r() * 0.15]); Q.yaprak(cit, cep ? 7000 : 26000, R.cit, 0.055, 0.11); const lv = []; for (let i = 0; i < 40; i++) lv.push([1.6 + r() * 2.6, 6.0 + r() * 1.1, 0.08 + r() * 0.25]); Q.yaprak(lv, cep ? 1400 : 5000, R.lav, 0.05, 0.12);
    // Soldaki yükselen araziyi tutan alçak moloz duvar
    { const M = hat([BL + 0.1, 9], [BL + 0.1, -4.6]), h = 0.85; cokgenOrgu(T, "mi", M, 0, M.l, -0.2, h, { g: 0.3, h: 0.2, derz: 0.02, cik: 0.008, K: R.moloz, H: R.derz, kal: 0.03 }, [], r); Y("Tas").dort(V(BL + 0.1, 9, h), V(BL + 0.1, -4.6, h), V(BL - 0.35, -4.6, h), V(BL - 0.35, 9, h), [0, 0, 9, 0, 9, 0.3, 0, 0.3], R.moloz[1]); const N = hat([BL - 0.35, 9], [BL + 0.1, 9]); pano("miTas", N, D4(0, N.l, -0.2, h), 0.01, R.moloz[1]); }
    Q.ortu("Harc", BL, 8.2, -5.1, 17.2, 0.5, (a, b, u) => (!u && (!alan(a, b) || sekiz(a, b, -0.4)) ? null : [zz(a, b), kar(R.top, 0.93 + 0.08 * Math.sin(a * 1.3 + b * 0.7))]), 2);
    cimen(S, "miYap", V, cep ? 1800 : 6500, (k) => { const a = BL + 0.2 + k() * 15, b = -4.8 + k() * 21.6; return !alan(a, b) || sekiz(a, b, 1.6) || (b > 4.4 && Math.abs(a - yolM(b)) < 1.5) || k() < 0.35 ? null : [a, b]; }, r, R.ot, [0.04, 0.16], zz);
    agacEkle(S, [["cinar", ...P(-7.0, 3.7), 1.3, "zeytin"], ["servi", ...P(1.6, -4.6), 1.4, "servi"], ["cam", ...P(-2.6, -4.7), 1.45, "karacam"], ["cinar", ...P(4.4, 7.4), 1.0, "ihlamur"], ["cinar", ...P(4.6, 11.8), 0.8, "zeytin"], ["cinar", ...P(6.6, 8.2), 1.3, "ihlamur"], ["cam", ...P(-5.6, -1.2), 1.4, "kizilcam"], ["cam", ...P(6.2, 5.2), 1.5, "kizilcam"]]);
  }
  o.yap = () => { const ic = (x, y) => alan(...ab(x, y)); aralikAc(S, o, ic); duvarSil(S, ic); bosalt(S, o, [[BL, 4.2, -5, 17], [4, 8.2, 4.6, 17]]); turbe(); bahce(); };
  return o;
}
