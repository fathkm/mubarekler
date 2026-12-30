// İVAZ PAŞA TÜRBESİ (Manisa, İvaz Paşa Camii): caminin köşesinde, iki yanı açık, demir parmaklıklı küçük türbe; köşesinde devşirme sütun.
// Dayanak: Commons'taki tek fotoğraf. Kamera sütun, parmaklık kuşakları ve pencereyle çözüldü (kalıntı çoğunlukla 1-3 piksel).
// Yer: kaynağa göre türbe caminin sol köşesinde, minare kaidesine bitişiktir; solunda sokak göründüğü için haritadaki cami izinin kuzeydoğu köşesine kondu.
// Tahmin: kemerlerin üst yarısı, dam, sağdaki kaidenin eni ve yüksekliği (minare çizilmedi), bahçe duvarının uzantıları.
// Yerel eksen: b camiden dışarı (kuzeye), a türbeye bakınca sağa; h beton zeminden yukarı; (0, 0) köşe sütununun dibi.
import { yum } from "./bursa-ortak.js";
import { kar, PI, aralikAc } from "./cimcime-ortak.js";
import { eksen, sahneO, bosalt, takimla, D4 } from "./sahabe-ortak.js";
import { duvarSil } from "./vezir-ortak.js";
import { T_, Mt } from "./bursevi-hayrani-doku.js";
import { doku, tuval, rasgele } from "./dokular.js";
import { renk } from "./yapi.js";
import { agacEkle, aMalzeme } from "./bulut-a-ortak.js";
import { cimen } from "./bulut-a-hazire.js";
import { arac, u4 } from "./bulut-a-ege.js";

const R = {
  pem: renk("#d79f88"), pemK: renk("#d19a80"), tur: renk("#c99a74"), sari: renk("#cfae82"), sar2: renk("#d2a24e"), kiz: renk("#ad4636"), kizK: renk("#8a3329"), sut: renk("#c4b294"), sutK: renk("#a8977a"), ahs: renk("#8a6a50"), dem: renk("#17181a"), mer: T_(["#a8a49b", "#9a968c", "#b3aea4"]), sove: renk("#9d968a"), soveA: renk("#c4b9a4"), kaf: renk("#3f211c"), ic: renk("#0f1012"), lev: renk("#c8c5bb"),
  tug: T_(["#8d5645", "#9c6450", "#7d4b3e", "#a06f5c"]), bet: renk("#a5a19b"), betK: renk("#837d74"), har: renk("#8a7f74"), top: renk("#6a5a48"), kir: T_(["#a8664d", "#93563f", "#b57a5e"]), ot: T_(["#4d6b32", "#5d7c3c", "#3f5a2a"]), beton: renk("#a5a39f")
};
const C0 = [-2.14, -5.21], D = 2.36, AR = 2.13, E = 0.37, HS = 3.72, HD = 5.3, GL = -1.57, KS = 5.6, G0 = -2.1, G1 = 7.2, B1 = 6.6;
const badanaT = () => { const [c, x] = tuval(512, 512), r = rasgele(1484); x.fillStyle = "#f3efe8"; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 240; i++) { const X = r() * 512, Y = r() * 512, s = 14 + r() * 80, v = r() < 0.5; for (const [dx, dy] of [[0, 0], [512, 0], [-512, 0], [0, 512], [0, -512]]) { const g = x.createRadialGradient(X + dx, Y + dy, 0, X + dx, Y + dy, s); g.addColorStop(0, v ? "rgba(255,252,246,.16)" : "rgba(180,165,145,.15)"); g.addColorStop(1, "rgba(225,215,200,0)"); x.fillStyle = g; x.fillRect(X + dx - s, Y + dy - s, 2 * s, 2 * s); } } return c; };

export function ivazPasa(S) {
  const X = eksen(S, C0, 344, [2, 2], 0.1), { P, ab, W: V, g, hat, pol } = X, cep = !!S.cep, CC = [1, -0.8], arka = (() => { const q = P(8, -9), icte = (L) => { let c = false; for (let i = 0, j = L.length - 1; i < L.length; j = i++) if (L[i][1] > q[1] !== L[j][1] > q[1] && q[0] < ((L[j][0] - L[i][0]) * (q[1] - L[i][1])) / (L[j][1] - L[i][1]) + L[i][0]) c = !c; return c; }, B = S.binalar.find((b) => icte(b.p)); if (B) B.p = B.p.map((p) => { const [a, b] = ab(p[0], p[1]); return b > -D - 1.4 ? P(a, -D - 0.55) : p; }); return !!B; })(), alan = (a, b) => a > G0 && a < G1 && b > -D && b < B1, yan = (a, b) => a > G0 && a < -0.5 && b <= -D && b > -8;
  const o = sahneO(S, X, {
    merkez: P(...CC), yari: 4, tepe: 5, alttan: 1, vakit: "ogle", icMalzeme: () => aMalzeme("iv", S.cep, 1484, () => ({ ivYap: Mt({ roughness: 0.85, side: 2 }), ivBadana: Mt({ map: doku(badanaT(), { tam: true }), roughness: 0.92 }) })), hedefKay: P(0.75, -0.2).map((v, i) => v - P(...CC)[i]), bakisAyar: { u: 0.12, e: 0.0, d: 5.6, dik: { s: 0.12, e: 0.0, d: 6.6 } }, yayDar: [-2, 2], yama: { m: P(2, 1), y: 24 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), a2 = Math.max(G0, Math.min(G1, a)), b2 = Math.max(-D, Math.min(B1, b)), d = Math.hypot(a - a2, b - b2), z = g - (d ? 0.03 : 0.2); return z + (h - z) * yum(0.2, 7, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (a > GL + 0.4 && a < 6.6 && b > 0.75 && b < B1 - 0.4) return true; return a > G0 && a < G1 && b > -8 && b < B1 ? false : undefined; },
    dolu: [pol([[-0.4, 0.4], [KS, 0.4], [KS, -D], [-0.4, -D]])], sil: () => false, alan: [["zemin", pol([[G0, B1], [G1, B1], [G1, -D], [-0.4, -D], [-0.4, -8], [G0, -8]])]], agac: [], yuru: [...P(1.5, 5), ...P(3.5, 3.5)]
  });
  o.kamBos = (x, y) => { const [a, b] = ab(x, y); return alan(a, b) ? g + 0.9 : undefined; };
  o.ziyaret = () => [
    { yol: [V(3.0, 5.6, 1.65), V(1.8, 5.0, 1.65)], bak: V(0.9, -1, 1.9), ad: "Caminin köşesi", yazi: "Manisa’da İvaz Paşa Camii’nin köşesindeyiz. Kaynağa göre cami, kitabesindeki Ramazan 889 (Ekim 1484) tarihini taşır. Türbe minare kaidesine bitişiktir; iki yanı açıktır." },
    { yol: [V(0.6, 3.6, 1.65), V(0.2, 2.9, 1.65)], bak: V(0.35, 0, 1.95), ad: "Köşe sütunu", yazi: "Türbenin köşesini yapraklı başlığı olan eski bir sütun taşır. Kemerlerin üst yarısı ve dam fotoğrafta görünmediği için yaklaşık çizildi; minare çizilmedi." },
    { yol: [V(0.9, 2.2, 1.65), V(1.2, 1.7, 1.65)], bak: V(1.1, -1.6, 0.95), ad: "Kabir", yazi: "Parmaklığın ardında mermer taşlarla çevrili toprak kabir durur. Dik taşların üzerinde fotoğrafta okunan yazı yoktur. Arkadaki demirli pencere camiye bakar." },
    { yol: [V(1.4, 2.0, 1.65), V(1.0, 2.3, 1.65)], bak: V(1.0, -1.3, 1.1), ad: "Dua", yazi: "Kitabede adı İvaz b. Abdülmuîn diye geçer; hayatı hakkında bilgi bulunamadı. Çelebi Mehmed devrinin devlet adamı Tokatlı Hacı İvaz Paşa’yla karıştırılmamalıdır. Ruhuna bir Fâtiha okuyalım." }
  ];
  o.insan = () => [];
  takimla(S, "iv", o, R.mer, R.har, 1484); const { r, T_: T } = o, { Y, sec, pano, yanlar } = T, Q = arac(S, "iv", X, C0, r, T), { kut, cb } = Q;
  const onM = (b) => (u, h, d) => V(u, b + d, h), arM = (b) => (u, h, d) => V(-u, b - d, h), solM = (a) => (u, h, d) => V(a - d, u, h), sagM = (a) => (u, h, d) => V(a + d, -u, h);
  const kutu = (ad, a0, a1, b0, b1, h0, h1, c, ust = c) => { const L = [[a0, b1], [a1, b1], [a1, b0], [a0, b0]]; for (let i = 0; i < 4; i++) { const N = hat(L[i], L[(i + 1) % 4]); pano("iv" + ad, N, D4(0, N.l, h0, h1), 0, c); } Y(ad).dort(...L.map((p) => V(...p, h1)), [0, 0, a1 - a0, 0, a1 - a0, b1 - b0, 0, b1 - b0], ust); Y(ad).dort(...L.map((p) => V(...p, h0)).reverse(), u4, c); };
  const kem = (c, w, zs, rk, n = 14) => Array.from({ length: 2 * n + 1 }, (_, i) => { const s = Math.cos((i / (2 * n)) * PI); return [c + w * s, zs + rk * (1 - Math.abs(s)) ** 0.55]; }), eksi = (L) => L.map(([u, h]) => [-u, h]).reverse();
  function baglanti() { // Türbeyi caminin duvarına bağlayan dolgu
    pano("ivBadana", solM(-E), D4(-D - 0.7, -D, -0.1, HD), 0, R.sari); pano("ivBadana", sagM(KS), D4(D, D + 0.7, -0.1, HD + 0.6), 0, R.sari); Y("Beton").dort(V(-E, -D, HD), V(AR, -D, HD), V(AR, -D - 0.7, HD), V(-E, -D - 0.7, HD), u4, R.beton); Y("Beton").dort(V(AR, -D, HD + 0.6), V(KS, -D, HD + 0.6), V(KS, -D - 0.7, HD + 0.6), V(AR, -D - 0.7, HD + 0.6), u4, R.beton);
  }
  function govde() {
    // Ön kemer: sütundan sağdaki kaideye
    const c = (E + AR) / 2, w = (AR - E) / 2, iner = (L) => L.map(([u, h]) => [u, h - 0.3 * Math.max(0, Math.min(1, (u - E) / (2 * w)))]), K = iner(kem(c, w, HS, 1.02)), G = [[-E, HS], ...K.slice().reverse(), [AR, HD], [-E, HD]]; pano("ivBadana", onM(E), G, 0, R.sari); pano("ivBadana", arM(-E), eksi(G), 0, R.tur); yanlar("ivBadana", onM(E), K.slice().reverse(), 0, -2 * E, R.sari);
    // Kemer kenarında kırmızı kuşak
    { const n = K.length, k2 = iner(kem(c, w + 0.055, HS, 1.09)); for (let i = 0; i + 1 < n; i++) pano("ivBoya", onM(E), [K[i], k2[i], k2[i + 1], K[i + 1]].map((p) => [Math.min(AR + 0.055, p[0]), p[1]]), 0.004, kar(R.kiz, 1.15)); }
    // Sol kemer: sütundan cami duvarına
    const cs = -(E + D) / 2, ws = (D - E) / 2, L = kem(cs, ws, HS - 0.12, 1.12), H = [[-D, HS - 0.12], ...L.slice().reverse(), [-E, HS - 0.12], [-E, HD], [-D, HD]].filter((p, i, a) => !i || Math.hypot(p[0] - a[i - 1][0], p[1] - a[i - 1][1]) > 1e-3); pano("ivBadana", solM(-E), H, 0, R.sari); pano("ivBadana", sagM(E), eksi(H), 0, R.tur); yanlar("ivBadana", solM(-E), L.slice().reverse(), 0, -2 * E, R.tur); { const k2 = kem(cs, ws + 0.05, HS - 0.12, 1.18); for (let i = 0; i + 1 < L.length; i++) pano("ivBoya", solM(-E), [L[i], k2[i], k2[i + 1], L[i + 1]].map((p) => [Math.max(-D, Math.min(-E, p[0])), p[1]]), 0.004, R.kiz); }
    // Cami duvarındaki ayak ve üstündeki başlık şeridi
    kut("Badana", onM(-D), -0.33, 0.44, 3.5, 3.6, 0.035, R.sari, 0); kut("Boya", onM(-D), -0.33, 0.44, 3.6, 3.625, 0.037, R.kiz, 0); pano("ivHarc", onM(-D), [[0.452, 0.3], [0.462, 0.3], [0.468, 3.5], [0.458, 3.5]], 0.003, kar(R.pemK, 0.7));
    // Arka duvar: pembe sıva, sivri nişte demirli pencere
    const wc = 1.47, nis = [[wc - 0.64, 0.2], [wc + 0.64, 0.2], ...kem(wc, 0.64, 2.05, 0.82, 12).map(([u, h]) => { const t = Math.abs(u - wc) / 0.64; return [u, 2.05 + 0.62 * Math.sqrt(1 - t * t) + 0.2 * (1 - t) ** 1.5]; })], O = D4(1.17, 1.95, 0.485, 1.877); pano("ivBadana", onM(-D), D4(-E, AR, 0, HD), 0, R.pem, undefined, [nis]); yanlar("ivBadana", onM(-D), [...nis, nis[0]].reverse(), 0, -0.055, R.pemK); pano("ivBadana", onM(-D), nis, -0.055, kar(R.pemK, 1.02), undefined, [O]);
    for (const [a, b, h0, h1, c, e] of [[1.03, 1.17, 0.36, 1.877, R.sove, 0.0], [1.95, 2.085, 0.36, 1.877, R.sove, 0.0], [1.08, 2.07, 1.877, 2.03, R.soveA, 0.012], [1.03, 2.085, 0.36, 0.485, R.sove, 0.02]]) kut("Tas", onM(-D - 0.055), a, b, h0, h1, 0.03 + e, c, 0); yanlar("ivTas", onM(-D), [...O, O[0]].reverse(), -0.03, -0.42, R.sove); pano("ivCam", onM(-D), O, -0.4, R.ic); const f = (u, h, e) => [u, -D - 0.1 + e, h]; for (let i = 1; i < 6; i++) cb("Demir", f(1.17 + (0.78 * i) / 6, 0.485, 0), f(1.17 + (0.78 * i) / 6, 1.877, 0), 0.011, R.kaf, 6); for (let i = 1; i < 9; i++) cb("Demir", f(1.17, 0.485 + (1.392 * i) / 9, 0.012), f(1.95, 0.485 + (1.392 * i) / 9, 0.012), 0.011, R.kaf, 6);
    { const N = nis.slice(1), k = 1.028; for (let i = 0; i + 1 < N.length; i++) { const b = (q) => [Math.min(AR, wc + (q[0] - wc) * k), 1.2 + (q[1] - 1.2) * k]; pano("ivHarc", onM(-D), [N[i], b(N[i]), b(N[i + 1]), N[i + 1]], 0.004, kar(R.pemK, 0.62)); } }
    // Sağ duvar ve minare kaidesi
    pano("ivBadana", solM(AR), D4(-D, 0.4, 0, HD), 0, R.sar2); const F = onM(0.4); pano("ivBadana", F, D4(AR, KS, -0.1, HD + 0.6), 0, R.sari); pano("ivBadana", sagM(KS), D4(-0.4, D, -0.1, HD + 0.6), 0, R.sari); pano("ivBadana", solM(AR), D4(-D, 0.4, HD, HD + 0.6), 0, R.sari); pano("ivBoya", F, [[AR, 0], [AR + 0.075, 0], [AR + 0.055, 1.5], [AR + 0.06, HS - 0.3], [AR, HS - 0.3]], 0.004, R.kiz); pano("ivBoya", solM(AR), [[0.36, 0], [0.4, 0], [0.4, HS], [0.37, HS]], 0.004, R.kiz); pano("ivHarc", F, [[AR + 0.075, -0.05], [KS, -0.05], [KS, 0.03], [4.4, 0.05], [3.2, 0.025], [AR + 0.075, 0.045]], 0.005, R.betK);
    for (const [b0, b1, h0, h1] of [[-1.47, -0.72, 2.62, 3.13], [-0.55, -0.12, 2.12, 3.12]]) { kut("Boya", solM(AR), b0, b1, h0, h1, 0.03, renk("#5d574e"), 0); kut("Boya", solM(AR), b0 + 0.03, b1 - 0.03, h0 + 0.03, h1 - 0.03, 0.034, R.lev, 0); }
    // Dam: alçak kiremit çatı ve kaidenin düz üstü
    const hc = (a0, a1, b0, b1, z, y) => { const m = [(a0 + a1) / 2, (b0 + b1) / 2, z + y], e = [[a0, b1], [a1, b1], [a1, b0], [a0, b0]]; for (let i = 0; i < 4; i++) { if (i === 2) continue; const p = e[i], q = e[(i + 1) % 4]; Q.kiremit("Kiremit", [...p, z], [...q, z], m, m, R.kir, { k: 0.2, boy: 0.34, kab: 0.05 }); } for (const p of e) cb("Kiremit", [...p, z + 0.04], [m[0], m[1], m[2] + 0.04], 0.07, R.kir[1], 7); }; for (const M of [onM(E), solM(-E)]) for (let j = 0; j < 2; j++) kut("Tugla", M, M(0, 0, 0)[0] === onM(E)(0, 0, 0)[0] ? -E - 0.05 * j : -D, M(0, 0, 0)[0] === onM(E)(0, 0, 0)[0] ? AR : E + 0.05 * j, HD + j * 0.08, HD + 0.075 + j * 0.08, 0.06 + j * 0.07, R.tug[1 + j], -0.2); hc(-0.62, AR, -D, 0.62, HD + 0.17, 0.75); Y("Beton").dort(V(AR, 0.4, HD + 0.6), V(KS, 0.4, HD + 0.6), V(KS, -D, HD + 0.6), V(AR, -D, HD + 0.6), u4, R.beton); for (const [p, q] of [[[AR, 0.4], [KS, 0.4]], [[KS, 0.4], [KS, -D]]]) { const M = hat(p, q); kut("Badana", M, -0.05, M.l + 0.05, HD + 0.5, HD + 0.66, 0.07, R.kiz, 0); }
    Y("Badana").dort(V(-E, -D, HD - 0.12), V(AR, -D, HD - 0.12), V(AR, E, HD - 0.12), V(-E, E, HD - 0.12), u4, R.tur);
  }
  function sutun() {
    const C = P(0, 0), t = (L, c) => S.torna("ivTas", C, L.map(([a, h]) => [a, g + h]), 32, c, 3, 0.4); t([[0.235, 0], [0.232, 0.5], [0.228, 1.05], [0.226, 1.1]], kar(R.sut, 1.12)); t([[0.226, 1.1], [0.222, 2.2], [0.215, 3.2]], R.sut); t([[0.215, 3.2], [0.235, 3.215], [0.24, 3.24], [0.225, 3.262], [0.23, 3.3], [0.27, 3.4], [0.34, 3.5], [0.42, 3.56], [0.43, 3.58]], R.sutK);
    // Başlık yaprakları: iç içe kıvrılan kaburgalar
    const Z = (tt, h, e = 0) => { const L = [[0.225, 3.262], [0.23, 3.3], [0.27, 3.4], [0.34, 3.5], [0.42, 3.56]]; let q = 0.42; for (let i = 0; i < 4; i++) if (h <= L[i + 1][1]) { const k = Math.max(0, (h - L[i][1]) / (L[i + 1][1] - L[i][1])); q = L[i][0] + (L[i + 1][0] - L[i][0]) * k; break; } return [(q + 0.006 + e) * Math.sin(tt), (q + 0.006 + e) * Math.cos(tt), h]; }; for (let k = 0; k < 8; k++) for (let j = 1; j <= 4; j++) for (const s of [-1, 1]) { let on; for (let i = 0; i <= 8; i++) { const u = i / 8, m = (k / 8) * 2 * PI, p = Z(m + s * (j / 4) * (PI / 8) * 0.95 * Math.sin((0.15 + 0.85 * u) * PI * 0.5 + (j < 4 ? u * 0.9 * (1 - j / 5) : 0)), 3.27 + 0.28 * u * (0.45 + 0.14 * j), 0.004); if (on) cb("Tas", on, p, 0.0085, kar(R.sut, 1.06), 4); on = p; } }
    kutu("Tas", -0.44, 0.44, -0.44, 0.44, 3.575, 3.63, R.sut); kutu("Tas", -0.5, 0.5, -0.47, 0.47, 3.63, HS + 0.002, kar(R.sut, 1.05));
    kutu("Ahsap", 0.12, 0.34, -D, -0.4, 3.42, 3.68, R.ahs); { let on; for (let i = 0; i <= 14; i++) { const a = (i / 14) * 5, p = [0.36, -0.55 + 0.05 * Math.cos(a) * (1 - i / 30), 3.45 + 0.05 * Math.sin(a) * (1 - i / 30)]; if (on) cb("Demir", on, p, 0.007, R.dem, 5); on = p; } }
    for (const h of [0.59, 1.843]) S.torna("ivDemir", C, [[0.232, g + h - 0.025], [0.24, g + h - 0.025], [0.24, g + h + 0.025], [0.232, g + h + 0.025]], 28, R.dem);
  }
  const mizrak = (a, b, h0, h1, q = 0.011) => { cb("Demir", [a, b, h0], [a, b, h1 - 0.09], q, R.dem, 6); S.torna("ivDemir", P(a, b), [[q * 0.8, g + h1 - 0.1], [q * 2.3, g + h1 - 0.065], [q * 1.5, g + h1 - 0.03], [0.001, g + h1]], 6, R.dem); };
  function parmaklik() {
    const ray = (a0, a1, h) => kutu("Demir", a0, a1, -0.012, 0.012, h - 0.025, h + 0.025, R.dem); for (const h of [0.59, 1.843]) { ray(0.22, AR, h); ray(GL + 0.03, -0.27, h); } for (let i = 0; i < 10; i++) mizrak(0.37 + i * 0.184, 0.02, 0.05, 2.42); for (let i = 0; i < 7; i++) mizrak(-1.4 + i * 0.158, 0.02, 0.05, 2.38); kutu("Demir", -1.55, -1.5, -0.03, 0.03, 0.02, 2.38, R.dem); kutu("Demir", -0.31, -0.25, -0.03, 0.03, 0.02, 2.4, R.dem); kutu("Demir", -0.5, -0.28, -0.005, 0.02, 1.13, 1.18, R.dem);
  }
  function kabir() {
    // Mermer çerçeve, toprak, yazısız dik taşlar
    kutu("Tas", 0.03, 1.86, -0.86, -0.74, -0.05, 0.31, R.mer[0]); kutu("Tas", 0.03, 1.86, -2.12, -2.02, -0.05, 0.3, R.mer[2]); kutu("Tas", 0.0, 0.05, -2.12, -0.74, -0.05, 0.28, R.mer[1]); kutu("Tas", 1.85, 1.92, -2.12, -0.74, -0.05, 0.28, R.mer[1]); Q.ortu("Harc", 0.04, 1.88, -2.04, -0.84, 0.15, (a, b) => [0.24 + 0.045 * Math.sin((b + 2.04) / 1.2 * PI) + 0.012 * Math.sin(a * 9 + b * 5), R.top], 2);
    for (const [a, b, w, h, e, eg] of [[0.1, -1.22, 0.36, 1.41, 0.1, 0.0], [0.24, -1.72, 0.2, 0.76, 0.07, 0.02], [1.8, -1.2, 0.36, 1.53, 0.1, 0.045], [1.98, -1.62, 0.3, 1.23, 0.09, 0.0]]) { const c = sec(R.mer), F = (x, y, z) => V(a + x + eg * z, b + y, z), L = [[-e / 2, w / 2], [e / 2, w / 2], [e / 2, -w / 2], [-e / 2, -w / 2]]; for (let i = 0; i < 4; i++) { const p = L[i], q = L[(i + 1) % 4]; Y("Tas").dort(F(...p, 0), F(...q, 0), F(...q, h), F(...p, h), [0, 0, 0.3, 0, 0.3, h, 0, h], c); } Y("Tas").dort(...L.map((p) => F(...p, h)), u4, kar(c, 1.1)); }
    cimen(S, "ivYap", V, cep ? 160 : 420, (k) => { const a = 0.15 + k() * 1.6, b = -1.98 + k() * 1.05; return k() < 0.4 && b > -1.7 ? null : [a, b]; }, r, R.ot, [0.03, 0.11], () => 0.26);
  }
  function zemin() {
    Q.ortu("Beton", G0, G1, -D, B1, 0.6, (a, b) => [-0.012 + 0.004 * Math.sin(a * 2 + b), kar(R.bet, 0.95 + 0.06 * Math.sin(a * 1.1 + b * 0.7))], 2); Q.ortu("Beton", G0, -0.35, -8, -D, 0.6, () => [-0.012, R.bet], 2);
    for (let i = 0; i < 12; i++) for (let j = 0; j < 14; j++) { const b = -0.72 + i * 0.092, a = -1.52 + j * 0.28 + (i % 2) * 0.13; if (b > 0.4 || a > AR - 0.03) continue; const a1 = Math.min(AR, a + 0.272); Y("Tugla").dort(V(a, b, 0.006), V(a1, b, 0.006), V(a1, b + 0.086, 0.006), V(a, b + 0.086, 0.006), u4, kar(sec(R.tug), 0.85 + r() * 0.25)); } Y("Harc").dort(V(-1.54, -0.74, 0.001), V(AR, -0.74, 0.001), V(AR, 0.4, 0.001), V(-1.54, 0.4, 0.001), u4, R.har);
    // Soldaki çökük beton parça
    Y("Beton").dort(V(-1.54, 0.6, 0.002), V(-0.58, 0.54, 0.002), V(-0.56, 2.6, 0.002), V(-1.54, 2.6, 0.002), [0, 0, 1, 0, 1, 2, 0, 2], R.betK); for (const [p, q] of [[[-1.54, 0.58], [-0.55, 0.5]], [[-0.55, 0.5], [-0.53, 2.6]]]) { const M = hat(p, q); kut("Beton", M, 0, M.l, -0.05, 0.03, 0.05, kar(R.bet, 1.08), 0); }
  }
  function bahceDuvari() {
    // Sarı sıvalı duvar, kırmızı kenar ve payeler, demir parmaklık
    const b0 = -2.7, b1 = B1 - 0.2, x0 = GL - 0.42, hk = 1.36; pano("ivBadana", sagM(GL), D4(-b1, -b0, -0.1, hk), 0, R.sar2); pano("ivBadana", solM(x0), D4(b0, b1, -0.4, hk), 0, R.sar2); kutu("Badana", x0 - 0.02, GL + 0.03, b0, b1, hk, hk + 0.08, R.kiz, R.beton); for (const [b, M] of [[b1, onM(b1)], [b0, arM(b0)]]) { void b; pano("ivBadana", M, M === undefined ? [] : b === b1 ? D4(x0, GL, -0.4, hk) : D4(-GL, -x0, -0.4, hk), 0, R.sar2); }
    const pay = [-2.12, 0.25, 2.75, 5.3]; for (const b of pay) { kutu("Badana", x0 + 0.0, GL - 0.01, b - 0.4, b + 0.4, hk + 0.08, 2.95, kar(R.kiz, 1.05)); kutu("Badana", x0 - 0.05, GL + 0.04, b - 0.42, b + 0.42, 2.95, 3.06, kar(R.kiz, 1.15)); } const xm = (x0 + GL) / 2; for (let i = 0; i + 1 < pay.length; i++) { const p = pay[i] + 0.37, q = pay[i + 1] - 0.37, n = Math.round((q - p) / 0.165); for (const h of [2.04, 2.78]) kutu("Demir", xm - 0.015, xm + 0.015, p, q, h - 0.025, h + 0.025, R.dem); for (let k = 1; k < n; k++) mizrak(xm, p + ((q - p) * k) / n, 1.5, 3.22, 0.009); }
    kutu("Badana", GL - 0.3, -E + 0.02, -D - 0.36, -D - 0.12, -0.1, 2.17, renk("#e0c793"));
    agacEkle(S, [["cinar", ...P(-6.2, -0.8), 1.0, "cinar"], ["cinar", ...P(-6.6, 5.2), 0.9, "ihlamur"], ["cinar", ...P(-5.8, -7), 0.85, "ihlamur"]]);
  }
  o.yap = () => { const ic = (x, y) => { const q = ab(x, y); return alan(...q) || yan(...q); }; aralikAc(S, o, ic); duvarSil(S, ic); bosalt(S, o, [[G0, G1, -D, B1], [G0, -0.4, -8, -D]]); if (arka) baglanti(); govde(); sutun(); parmaklik(); kabir(); zemin(); bahceDuvari(); };
  return o;
}
