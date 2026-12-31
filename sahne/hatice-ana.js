// HATİCE ANA TÜRBESİ (Urla): sade bir oda; içinde yeşil saten örtülü, mermer kaplı kabir.
// Dayanak: Commons'taki tek fotoğraf ve o da içeridendir. Kamera, zemin karoları ile duvar köşelerinden çözüldü; ölçek karo eninden, yaklaşık.
// Tahmin: yapının dışı bütünüyle (yalnız sağ duvardaki kemerli pencere, beşik çatı eğimi ve oda ölçüsü içeriden biliniyor), giriş duvarı, yönü (kabrin kıbleye göre duruşundan).
// Yerel eksen: b kabirden kapıya, a kapıdan bakınca sağ; h oda zemininden yukarı; başlangıç noktası arka duvarın dibi.
import { yum } from "./bursa-ortak.js";
import { kar, PI, aralikAc } from "./cimcime-ortak.js";
import { eksen, sahneO, bosalt, takimla, D4 } from "./sahabe-ortak.js";
import { duvarSil } from "./vezir-ortak.js";
import { canliYap } from "./barok-ortak.js";
import { gunlu, yerLeke } from "./bulut-c-ic.js";
import { T_ } from "./bursevi-hayrani-doku.js";
import { renk } from "./yapi.js";
import { agacEkle } from "./bulut-a-ortak.js";
import { cimen } from "./bulut-a-hazire.js";
import { htcaMalzeme } from "./hatice-ana-doku.js";
import { arac, u4 } from "./bulut-a-ege.js";

const R = {
  beyaz: renk("#d3cdc0"), tas: T_(["#a39a88", "#958c7b", "#b0a796"]), kir: T_(["#a2614a", "#8f533f", "#b27355", "#7d4a3c"]), ahs: renk("#4a2a1c"), ahs2: T_(["#3e231a", "#4a2b20", "#351e17"]), koyu: renk("#1a1410"), dem: renk("#2a211b"), kal: T_(["#a9a292", "#9b9484", "#b5ae9e"]), top: renk("#93805f"),
  yes: renk("#0f7a44"), yesA: renk("#128a4c"), yesK: renk("#0f5a38"), kap: T_(["#7a5c3a", "#d8d2c2", "#8d6a34", "#b79a5c", "#c9b98e", "#5b4a34"]), sayfa: renk("#d9cba4"), laci: renk("#141826"), ot: T_(["#7d8a45", "#6f7f3c", "#a09a56"])
};
const AL = -1.96, AR = 1.93, BO = 5.0, T0 = 0.22, HY = 2.25, HM = 2.67, AM = (AL + AR) / 2, OL = AL - T0, OR = AR + T0, OB = -T0, OF = BO + T0, G1 = 11, KZ = -0.16;
const tav = (a) => HY + (HM - HY) * (1 - Math.abs(a - AM) / (AR - AM)), zz = (a, b) => KZ + 0.02 * Math.sin(a * 0.8 + b * 0.5);

export function haticeAna(S) {
  const X = eksen(S, [0, 0], 150, [OR, 2.7], 0.35), { P, ab, W: V, g, hat, pol } = X, cep = !!S.cep, CC = [0, 2.5], evde = (a, b, k = 0) => a > OL - k && a < OR + k && b > OB - k && b < OF + k, alan = (a, b) => Math.hypot(a, b - 2.5) < G1;
  const o = sahneO(S, X, {
    merkez: P(...CC), yari: 4, tepe: 3.5, alttan: 1, vakit: "ogle", icKat: g, icMerkez: P(0, 2.5), icMalzeme: () => htcaMalzeme(S.cep), icCanli: (K, s) => canli(K, s), hedefKay: [0, 0], bakisAyar: { u: 0.5, e: 0.08, d: 8.6, dik: { s: 0.5, e: 0.1, d: 10.4 } }, yayDar: [-3, 3], yama: { m: P(0, 2.5), y: 26 },
    yer: (x, y, h) => { const [a, b] = ab(x, y), d = Math.hypot(a, b - 2.5), z = g + zz(a, b) - (evde(a, b, -0.1) ? 0.3 : d < G1 ? 0.1 : 0); return z + (h - z) * yum(G1, G1 + 5, d); },
    serbest: (x, y) => { const [a, b] = ab(x, y); if (Math.abs(a) < 0.3 && b > BO - 0.7 && b < OF + 0.5) return true; if (a > AL + 0.3 && a < AR - 0.3 && b > 0.3 && b < BO - 0.3) return b > 2.6; if (evde(a, b, 0.4)) return false; return alan(a, b) ? true : undefined; },
    dolu: [pol([[OL, OF], [OR, OF], [OR, OB], [OL, OB]])], sil: (q) => { const [a, b] = ab(...q.m); return Math.hypot(a, b - 2.5) < 5; }, alan: [["zemin", Array.from({ length: 28 }, (_, i) => P(G1 * Math.sin((i / 28) * 2 * PI), 2.5 + G1 * Math.cos((i / 28) * 2 * PI)))]], agac: [], yuru: [...P(0, 8.5), ...P(3.5, 9)]
  });
  o.ziyaret = () => [
    { yol: [V(3.4, 10.2, 1.5), V(2.0, 8.6, 1.5)], bak: V(0, 4.2, 1.5), ad: "Hatice Ana Türbesi", yazi: "Urla’da ziyaret edilen Hatice Ana’nın türbesindeyiz. Elimizdeki tek fotoğraf içeriden çekilmiştir. Bu yüzden dış yüzler ve çevre sade, yaklaşık çizildi; içerisi fotoğrafa göredir." },
    { yol: [V(0.1, 7.0, 1.5), V(0.05, 5.7, 1.5), V(0.05, 4.9, 1.5)], bak: V(0, 1.6, 0.7), ad: "Kabir", yazi: "Kabrin önü damarlı mermer karolarla kaplıdır; üzerine yeşil saten bir örtü serilmiştir. Üstünde ziyaretçiler için bırakılmış kitaplar durur." },
    { yol: [V(-0.3, 4.0, 1.5), V(-0.5, 3.4, 1.5)], bak: V(1.9, 1.8, 1.35), ad: "Sarı camlı pencere", yazi: "Sağ duvardaki kemerli pencerenin camı sarıdır; oda onun ışığıyla aydınlanır. Duvarların alt bölümü karo kaplı, tavanı ahşaptır." },
    { yol: [V(-0.2, 3.5, 1.5), V(0, 3.6, 1.5)], bak: V(-0.1, 1.2, 0.95), ad: "Dua", yazi: "Hatice Ana, Urla’da ziyaret edilen hanım velîlerdendir. Hayatı hakkında güvenilir bir bilgi bulunamadı. Ruhuna bir Fâtiha okunur." }
  ];
  o.insan = () => [];
  const o2 = {}; takimla(S, "icHa", o2, [R.beyaz], R.beyaz, 62); takimla(S, "htca", o, R.tas, R.beyaz, 61); const { r, T_: T } = o, { Y, sec, pano, yanlar } = T, Q = arac(S, "htca", X, [0, 0], r, T), { kut, cb } = Q, I = o2.T_, J = arac(S, "icHa", X, [0, 0], r, I), BIR = [1, 1, 1];
  const canli = (K, sahne) => { const at = (a, b, h) => { const q = V(a, b, h); return [q[0], q[2], -q[1]]; }; return gunlu(canliYap(S, K, sahne, htcaMalzeme(S.cep), { at, spot: [0.3, 4.6, 2.2], hedef: [0, 1.4, 0.7], guc: 2.3, isik: [["#e6ebf0", [0, 3.6, 2.0], 0.9, 9], ["#ffb81e", [1.4, 1.85, 1.4], 0.9, 2.8], ["#eef2f6", [-0.9, 2.9, 1.6], 0.5, 6]], gun: ["icHaGun"], kam: [0, 3.4, 1.4], icerde: (x, y, h) => { const [a, b] = ab(x, y); return a > AL - 0.2 && a < AR + 0.2 && b > -0.2 && b < OF + 0.35 && h > g - 0.3 && h < g + 3; } }), K, at, { sahne, cevre: 0.45, golge: [{ m: [0, 1.4], w: 1.3, l: 1.9, t: 0, h: 0.012, g: 0.4 }] }); };
  const PB = [1.4, 2.26], kemer = (u0, u1, h0, hs, hk, n = 12) => { const c = (u0 + u1) / 2, w = (u1 - u0) / 2, L = [[u0, h0], [u1, h0]]; for (let i = 0; i <= n; i++) { const t = (i / n) * PI; L.push([c + w * Math.cos(t), hs + (hk - hs) * Math.sin(t) ** 0.92]); } return L; };
  const KU = 0.52, HK = 1.98;
  function dis() {
    const f = hat([OL, OF], [OR, OF]), sg = hat([OR, OF], [OR, OB]), ar = hat([OR, OB], [OL, OB]), sl = hat([OL, OB], [OL, OF]), L = f.l, d = D4(-OL - KU, -OL + KU, 0, HK), w = kemer(OF - PB[1], OF - PB[0], 0.82, 1.48, 1.95);
    pano("htcaSiva", f, [[0, KZ - 0.3], [L, KZ - 0.3], [L, HY], [L / 2, HM + 0.03], [0, HY]], 0, R.beyaz, undefined, [d]); pano("htcaSiva", ar, [[0, KZ - 0.3], [L, KZ - 0.3], [L, HY], [L / 2, HM + 0.03], [0, HY]], 0, R.beyaz); pano("htcaSiva", sg, D4(0, sg.l, KZ - 0.3, HY), 0, R.beyaz, undefined, [w]); pano("htcaSiva", sl, D4(0, sl.l, KZ - 0.3, HY), 0, R.beyaz);
    yanlar("htcaSiva", f, [...d, d[0]].reverse(), 0, -T0, R.beyaz); yanlar("htcaSiva", sg, [...w, w[0]].reverse(), 0, -0.05, R.beyaz); pano("icHaGun", sg, w, -0.05, BIR);
    for (const M of [f, sg, ar, sl]) { let k = [[0, M.l]]; if (M === f) k = [[0, d[0][0]], [d[1][0], L]]; for (const [p, q] of k) kut("Tas", M, p, q, KZ - 0.3, 0.1, 0.03, R.tas[1]); }
    kut("Ahsap", f, d[0][0] - 0.07, d[0][0] + 0.03, 0, HK + 0.07, 0.02, R.ahs, -0.1); kut("Ahsap", f, d[1][0] - 0.03, d[1][0] + 0.07, 0, HK + 0.07, 0.02, R.ahs, -0.1); kut("Ahsap", f, d[0][0], d[1][0], HK - 0.03, HK + 0.07, 0.02, R.ahs, -0.1); kut("Tas", f, d[0][0] - 0.2, d[1][0] + 0.2, KZ - 0.2, 0, 0.42, R.tas[0], -T0);
    // Dışa açık duran sade ahşap kanat
    { const M = hat([-KU - 0.02, OF + 0.04], [-KU - 0.42, OF + 0.92]), N = hat([-KU - 0.42, OF + 0.92], [-KU - 0.02, OF + 0.04]); for (const Z of [M, N]) for (let i = 0; i < 6; i++) kut("Ahsap", Z, (i * Z.l) / 6 + 0.003, ((i + 1) * Z.l) / 6 - 0.003, 0.03, HK - 0.05, 0.02, kar(R.ahs, 0.9 + r() * 0.25), -0.005); }
    const e = 0.32, z0 = HY - (e * (HM - HY)) / (AR - AM) + 0.03, zm = HM + 0.16; Q.kiremit("Kiremit", [OL - e, OB - 0.25, z0], [OL - e, OF + 0.35, z0], [AM, OF + 0.35, zm], [AM, OB - 0.25, zm], R.kir, { k: 0.2, boy: 0.35, kab: 0.055 }); Q.kiremit("Kiremit", [OR + e, OF + 0.35, z0], [OR + e, OB - 0.25, z0], [AM, OB - 0.25, zm], [AM, OF + 0.35, zm], R.kir, { k: 0.2, boy: 0.35, kab: 0.055 }); cb("Kiremit", [AM, OB - 0.28, zm + 0.03], [AM, OF + 0.38, zm + 0.03], 0.09, R.kir[1], 8);
    for (const q of [OL - e, OR + e]) Y("Ahsap").dort(V(q, OB - 0.25, z0 - 0.04), V(q, OF + 0.35, z0 - 0.04), V(AM, OF + 0.35, zm - 0.04), V(AM, OB - 0.25, zm - 0.04), u4, R.ahs2[1]);
  }
  function ic() {
    const ark = hat([AL, 0], [AR, 0]), sol = hat([AL, BO], [AL, 0]), sag = hat([AR, 0], [AR, BO]), on = hat([AR, BO], [AL, BO]), L = ark.l, uv = (u, h) => [u / 5, h / 5], bey = [0.98, 0.97, 0.95], gri = [0.8, 0.82, 0.82], HD = 1.14, w = kemer(PB[0], PB[1], 0.82, 1.48, 1.95), d = D4(AR - KU, AR + KU, 0, HK), ust = [[L, HY + 0.04], [L / 2, HM + 0.04], [0, HY + 0.04]];
    I.pano("icHaDuvar", ark, [[0, 0], [L, 0], ...ust], 0, bey.map((q, i) => q * [0.72, 0.66, 0.56][i]), uv); I.pano("icHaDuvar", sol, D4(0, BO, 0, HY), 0, bey, uv); I.pano("icHaDuvar", sag, D4(0, BO, 0, HY), 0, gri, uv, [w]); I.pano("icHaDuvar", on, [[0, 0], [L, 0], ...ust], 0, bey, uv, [d]);
    // Alt bölümde karolar
    const kw = 0.2, kh = 0.38; for (const M of [ark, sol, sag, on]) for (let u = 0; u < M.l - 0.01; u += kw) for (let j = 0; j < 3; j++) { const u1 = Math.min(M.l, u + kw), a = Math.max(u + 0.002, 0), b = u1 - 0.002, h0 = j * kh + 0.002, h1 = (j + 1) * kh - 0.002, kes = M === sag ? PB : M === on ? [d[0][0], d[1][0]] : null; const parca = (a, b, h0, h1) => { if (b - a > 0.01 && h1 - h0 > 0.01) { const k = r(), t = 0.84 + r() * 0.08; I.pano("icHaKaro", M, D4(a, b, h0, h1), 0.012, [t, t, t], (u, h) => [(u - a) / 0.2 + k, (h - h0) / 0.38 + k]); } }; if (!kes || b <= kes[0] || a >= kes[1]) parca(a, b, h0, h1); else { parca(a, Math.min(b, kes[0]), h0, h1); parca(Math.max(a, kes[1]), b, h0, h1); if (M === sag) parca(Math.max(a, kes[0]), Math.min(b, kes[1]), h0, Math.min(h1, 0.82)); } }
    for (const M of [ark, sol, sag, on]) for (const [p, q] of M === sag ? [[0, PB[0]], [PB[1], BO]] : M === on ? [[0, d[0][0]], [d[1][0], L]] : [[0, M.l]]) J.kut("Harc", M, p, q, HD, HD + 0.008, 0.014, renk("#a39a88"));
    I.yanlar("icHaDuvar", on, [...d, d[0]].reverse(), 0, -0.02, bey);
    // Pencere: derin sarı aydınlık yüzü, demir doğrama, sarı cam
    I.yanlar("icHaSiva", sag, [...w, w[0]].reverse(), 0.012, -0.16, renk("#d9bd62")); I.pano("icHaGun", sag, w, -0.158, BIR); const F = (u, h) => { const q = sag(u, h, -0.13), [a, b] = ab(q[0], q[1]); return [a, b, h]; }; const ic2 = w.map(([u, h]) => [1.83 + (u - 1.83) * 0.95, 0.82 + (h - 0.82) * 0.975 + 0.015]); ic2.forEach((p, i) => J.cb("Demir", F(...p), F(...ic2[(i + 1) % ic2.length]), 0.02, R.dem, 6)); J.cb("Demir", F(PB[0], 1.43), F(PB[1], 1.43), 0.018, R.dem, 6);
    // Zemin
    I.pano("icHaZemin", (u, h) => V(AL + u, h, 0), [[0, 0], [L, 0], [L, OF], [0, OF]], 0, BIR, (u, h) => [u / (0.352 * 12), h / (0.4 * 13)]);
    // Ahşap tavan: kaplama tahtaları, mertekler, mahya ve sağ duvar üstü kirişi
    for (const q of [AL, AR]) { const n = 20; for (let i = 0; i < n; i++) { const b0 = (i * BO) / n + 0.004, b1 = ((i + 1) * BO) / n - 0.004; I.Y("Ahsap").dort(V(q, b0, HY + 0.02), V(q, b1, HY + 0.02), V(AM, b1, HM + 0.02), V(AM, b0, HM + 0.02), [0, 0, 0.25, 0, 0.25, 2, 0, 2], sec(R.ahs2)); } for (let b = 0.06; b < BO; b += 0.8) { const s = 0.05, h = 0.1, y = (b1, k) => [V(q, b1, HY - k), V(AM, b1, HM - k)], A = y(b, 0), B = y(b, h), C = y(b + s * 2, 0), D = y(b + s * 2, h), t = [0, 0, 2, 0, 2, 0.1, 0, 0.1]; I.Y("Ahsap").dort(A[0], A[1], B[1], B[0], t, R.ahs); I.Y("Ahsap").dort(C[0], C[1], D[1], D[0], t, R.ahs); I.Y("Ahsap").dort(B[0], B[1], D[1], D[0], t, kar(R.ahs, 0.8)); } }
    J.cb("Ahsap", [AM, 0.01, HM - 0.12], [AM, BO, HM - 0.12], 0.06, R.ahs, 6); J.kut("Ahsap", sag, 0, BO, HY - 0.13, HY + 0.02, 0.1, R.ahs); J.kut("Ahsap", sol, 0, BO, HY - 0.13, HY + 0.02, 0.1, R.ahs);
    kabir();
  }
  function kabir() {
    // Kabir odaya göre üç derece kadar dönüktür
    const D = (a, b) => [a, b + 0.05 * a], VK = (a, b, h) => V(...D(a, b), h), hs = 0.93, bf = 2.13, bb = 0.42, w = 1.38, M = hat(D(-w, bf), D(w, bf)); I.pano("icHaOn", M, D4(0, M.l, 0.05, hs - 0.01), 0, BIR, (u, h) => [u / M.l, h / 0.93]); for (const [p, q] of [[D(w, bf), D(w, bb)], [D(w, bb), D(-w, bb)], [D(-w, bb), D(-w, bf)]]) I.pano("icHaMermer", hat(p, q), D4(0, hat(p, q).l, 0, hs), 0, renk("#cbc3b2")); I.Y("Mermer").dort(VK(-w, bf, hs - 0.005), VK(w, bf, hs - 0.005), VK(w, bb, hs - 0.005), VK(-w, bb, hs - 0.005), u4, renk("#cbc3b2")); J.kut("Mermer", M, -0.05, 0.97, 0, 0.055, 0.075, renk("#c9c2b3"), -0.02); J.kut("Mermer", M, 1.01, M.l + 0.05, 0, 0.055, 0.075, renk("#c6beae"), -0.02); J.kut("Harc", M, 0.97, 1.01, 0, 0.045, 0.06, renk("#6f7478"), -0.02); J.kut("Mermer", M, M.l - 0.012, M.l + 0.004, 0.05, 0.62, 0.02, renk("#d5cec0"));
    // Saten örtü: sırttan öne inen eğimli yüz ve kıvrımlı etek
    const TP = [-0.89, -0.47, 0.02, 0.41, 0.67, 1.06], sirt = (a) => Math.max(0, Math.min(1, a < 0 ? (a + 1.26) / 0.31 : (1.27 - a) / 0.55)), W2 = 1.455, bur = (a) => TP.reduce((s, t, i) => s + Math.exp(-(((a - t) / (0.035 + 0.02 * (i % 3))) ** 2)), 0), dal = (a) => Math.sin(a * 21 + 0.8 * Math.sin(a * 6)) + 0.6 * Math.sin(a * 37 + 1.3) + 0.35 * Math.sin(a * 63);
    const alt = (a) => 0.33 + 0.028 * Math.sin(a * 5.2 + 0.6) + 0.014 * Math.sin(a * 13) - 0.05 * Math.abs(a) ** 3 * 0.3;
    const prl = (a, t) => { const e = 0.35 * Math.sin(t * 9 + a * 3), q = dal(a + 0.02 * e), z = bur(a + 0.02); return t < 0.12 ? 0.8 : t < 0.5 ? 0.78 + 0.16 * Math.max(0, Math.sin(a * 17 + t * 22 + 2 * Math.sin(a * 5))) ** 3 + 0.35 * bur(a + 0.1 * (0.5 - t)) * (t - 0.12) * 2 : 0.72 + 0.6 * Math.max(0, q * 0.6) ** 2 * (0.6 + 0.4 * Math.sin(t * 13 + a * 11)) + 0.55 * z * (1.2 - t) + 0.1 * Math.sin(a * 90 + t * 17) * Math.sin(t * 31 + a * 23); };
    const F = (a, t) => { const H = sirt(a); if (t < 0.12) { const u = 1 - t / 0.12; return VK(a, 1.13 - 0.55 * u, hs + 0.012 + 0.295 * H * (1 - 0.95 * u)); } if (t < 0.5) { const u = (t - 0.12) / 0.38, k = (1 - u) ** 1.25; return VK(a, 1.13 + 1.03 * u, hs + 0.012 + 0.295 * H * k + (0.006 * dal(a * 0.8 + u * 0.3) + 0.012 * bur(a + 0.05 * (1 - u))) * u * (0.4 + H)); } const u = (t - 0.5) / 0.5, z = hs + 0.012 + (alt(a) - hs) * u, y = 0.03 + 0.016 * Math.min(1, u * 3) + (0.021 * dal(a) * Math.sqrt(u) + 0.03 * bur(a) * (1 - 0.6 * u)); return VK(a + 0.02 * u * Math.sin(a * 9), bf + 0.02 + y, z + 0.012 * bur(a) * (1 - u) ** 3); };
    const n = cep ? 130 : 260, m = cep ? 26 : 46, yz = I.Y("Ortu"); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a0 = -W2 + (2 * W2 * i) / n, a1 = -W2 + (2 * W2 * (i + 1)) / n, t0 = j / m, t1 = (j + 1) / m, k = prl((a0 + a1) / 2, (t0 + t1) / 2); yz.dort(F(a0, t1), F(a1, t1), F(a1, t0), F(a0, t0), u4, kar(t0 > 0.97 ? R.yesK : R.yes, k * 1.1)); }
    // İki uçtan sarkan koyu yeşil alt örtü
    for (const s of [-1, 1]) { const n2 = 26, m2 = 12, G = (i, j) => { const v = i / n2, u = j / m2, b = bb + 0.15 + (bf - bb - 0.13) * v; return VK(s * (w + 0.03 + (0.2 * Math.sin(Math.min(1, u * 1.5) * PI * 0.5) * (0.55 + 0.45 * v) - 0.1 * u + 0.018 * Math.sin(v * 26 + u)) * (u > 0 ? 1 : 0)), b, hs + 0.01 - u * (0.86 - 0.08 * Math.sin(v * 7))); }; for (let i = 0; i < n2; i++) for (let j = 0; j < m2; j++) { I.Y("Ortu").dort(G(i, j + 1), G(i + 1, j + 1), G(i + 1, j), G(i, j), u4, kar(R.yesK, 0.85 + 0.25 * Math.sin(i * 1.9) ** 2)); } }
    // Üzerindekiler: katlanmış lacivert örtüler, kâğıt rulo, kapakları yazısız çizilen kitaplar
    for (const [a0, a1, b0, b1, h0, h1] of [[-1.38, -0.82, 1.35, 1.92, 0.945, 0.985], [-1.36, -0.86, 1.4, 1.9, 0.985, 1.02], [-1.33, -1.0, 1.42, 1.86, 1.02, 1.05]]) kitap(VK, a0, a1, b0, b1, h0, h1, R.laci, R.laci, 0.02); { const p = D(-0.98, 1.72), q = D(-0.72, 1.62); J.cb("Kumas", [...p, 1.115], [...q, 1.08], 0.045, renk("#d9d6cd"), 14); J.cb("Kumas", [...q, 1.08], [q[0] + 0.004, q[1], 1.0795], 0.022, renk("#4a4038"), 10); }
    let h = 0.945; const Kt = [[0.36, 0.25, 0.016, 1], [0.34, 0.24, 0.014, 4], [0.27, 0.2, 0.024, 0], [0.33, 0.24, 0.085, 5], [0.24, 0.18, 0.028, 2], [0.26, 0.19, 0.022, 3], [0.25, 0.17, 0.022, 1], [0.22, 0.17, 0.02, 0], [0.24, 0.18, 0.03, 3], [0.15, 0.11, 0.014, 5], [0.12, 0.09, 0.016, 2]]; for (const [w1, d1, k, c] of Kt) { const a = 1.17 + (r() - 0.5) * 0.04, b = 1.74 + (r() - 0.5) * 0.03; kitap(VK, a - w1 / 2, a + w1 / 2, b - d1 / 2, b + d1 / 2, h, h + k, R.kap[c], R.sayfa, 0.004); h += k + 0.002; }
  }
  // Yassı kutu: üst ve alt kapak, içeride sayfa kalınlığı
  const kitap = (VK, a0, a1, b0, b1, h0, h1, c, s, pay) => { const t = Math.min(0.004, (h1 - h0) / 4), K = (z, p) => [[a0 + p, b1 - p], [a1 - p, b1 - p], [a1 - p, b0 + p], [a0 + p, b0 + p]].map(([a, b]) => VK(a, b, z)); const kutu = (z0, z1, p, c) => { const A = K(z0, p), B = K(z1, p); for (let i = 0; i < 4; i++) I.Y("Kumas").dort(A[i], A[(i + 1) % 4], B[(i + 1) % 4], B[i], u4, c); I.Y("Kumas").dort(...B, u4, c); }; kutu(h0, h0 + t, 0, c); kutu(h0 + t, h1 - t, pay, s); kutu(h1 - t, h1, 0, c); };
  function cevre() {
    Q.ortu("Harc", -G1, G1, 2.5 - G1, 2.5 + G1, 0.5, (a, b, u) => (!u && (Math.hypot(a, b - 2.5) > G1 || evde(a, b, -0.3)) ? null : [zz(a, b), kar(R.top, 0.92 + 0.1 * Math.sin(a * 1.1 + b * 0.8))]), 2);
    for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) { const a = -0.62 + j * 0.42, b = OF + 0.45 + i * 0.6, L = [[a, b], [a + 0.4, b], [a + 0.4, b + 0.58], [a, b + 0.58]]; Y("Tas").dort(...L.map(([x, y]) => V(x, y, zz(x, y) + 0.015)), u4, kar(sec(R.kal), 0.95 + r() * 0.1)); }
    cimen(S, "htcaYap", V, cep ? 5000 : 17000, (k) => { const t = k() * 2 * PI, d = Math.sqrt(k()) * G1, a = d * Math.sin(t), b = 2.5 + d * Math.cos(t); return evde(a, b, 0.05) || (Math.abs(a) < 0.75 && b > 4) ? null : [a, b]; }, r, R.ot, [0.05, 0.2], zz);
    agacEkle(S, [["servi", ...P(-6.4, -1.6), 0.9, "servi"], ["servi", ...P(-7.4, 1.6), 0.8, "servi"], ["cinar", ...P(6.6, -3.2), 1.1, "zeytin"], ["cam", ...P(-3.5, -6.5), 0.85, "karacam"], ["cinar", ...P(3.2, -6.8), 1.05, "zeytin"]]);
  }
  o.yap = () => { const icinde = (x, y) => alan(...ab(x, y)); aralikAc(S, o, icinde); duvarSil(S, icinde); bosalt(S, o, [[-G1, G1, 2.5 - G1, 2.5 + G1]]); dis(); ic(); cevre(); };
  return o;
}
