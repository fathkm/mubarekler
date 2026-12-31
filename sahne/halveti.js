// HACI MUSTAFA EFENDİ (MUSTAFA HALVETÎ) KABRİ (Kartal, Yakacık, Tekebayırı Sokağı): yıkılan tekkenin haziresi. Yarma tuğladan alçak duvar, beyaz harpuşta, mızrak uçlu yeşil parmaklık, ardında yaşlı ağaçlar.
// Dayanak: Commons'taki tek fotoğraf; hazireyi sokaktan gösterir. Kamera tuğla derzleri, harpuşta ve levhadan çözüldü; ölçek 1,5 m göz yüksekliği ve 20 x 11 cm tuğla varsayımına dayanır.
// Tahminler: haritada hazirenin sınırı yok; duvar eğimin alt yanına, eş yükseltiye koşut kondu. Duvarın sağa uzantısı, bahçenin derinliği, saçağın ve ağaçların arka yanı fotoğrafta görünmüyor.
// Kabrin kendi taşı fotoğrafta seçilemediği için çizilmedi; parmaklığın ardında seçilen iki taş yazısız bırakıldı. Uyarı levhasının maddeleri okunamadı, boş bırakıldı.
// Yerel eksen: (0, 0) duvar yüzünde, sağdaki boz tuğla kümesinin sol kenarı; a bakanın sağına, b dışarı (sokağa).
import { cevre30 } from "./bulut-d-cevre30.js";
import { cubuk } from "./hudayi.js";
import { kar, aralikAc, PI } from "./cimcime-ortak.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { eksen, sahneO, bosalt, takimla, yaprakla } from "./sahabe-ortak.js";
import { D4, kapa, duvarSil } from "./vezir-ortak.js";
import { otlar, calilik } from "./sekiz-ortak.js";
import { kirSer, catlak } from "./bulut-d-ortak.js";
import { hvMalzeme, R } from "./halveti-doku.js";

const AZ = 268, C0 = [-3.6, 1.6], U = 0.2027, RH = 0.1144, HT = 0.6976, HU = 0.804, BP = -0.7, TU = 2.237, SL = -6.9, SG = 4.86, BZ = 0.5, ARKA = -8.2; // yön, eksen, tuğla eni ve boyu, harpuşta altı/üstü, parmaklık düzlemi, mızrak ucu, duvar uçları, bahçe zemini, arka duvar
export function halveti(S) {
  const X = eksen(S, C0, AZ, [13, 11], 0.0), { ab, W, P, g } = X, cep = !!S.cep, mer = P(-2.2, -2);
  const bah = [[SL - 1.45, BP - 0.1], [SG, BP - 0.1], [SG, ARKA], [SL - 1.45, ARKA]];
  const o = sahneO(S, X, {
    merkez: mer, yari: 6, tepe: 4.2, vakit: "ogle", icKat: g, icMalzeme: () => hvMalzeme(S.cep), hedefKay: [0, 0], bakisAyar: { u: 0.24, e: 0.06, d: 9.4, dik: { s: 0.2, e: 0.09, d: 11.5 } }, yayDar: [-5, 5],
    serbest: (x, y) => { const [a, b] = ab(x, y); return a > SL - 1.6 && a < SG + 0.3 && b > ARKA - 0.4 && b < 0.35 ? false : undefined; },
    dolu: [X.pol([[SL - 1.45, ARKA], [SG, ARKA], [SG, 0.1], [SL, 0.1], [SL - 1.45, BP]])], sil: () => false, alan: [["tasZ", X.pol([[-14, 8], [9, 8], [9, 0], [-14, 0]])]], agac: [], yuru: [...P(1, 4), ...P(-5, 5)]
  });
  o.ziyaret = () => [
    { yol: [W(2.6, 5.0, 1.5), W(0.92, 3.9, 1.49)], bak: W(-1.6, -0.4, 1.35), ad: "Hacı Mustafa Efendi’nin haziresi", yazi: "Hacı Mustafa Efendi, Yakacık’ta Halvetî yolunun Şâbânî koluna bağlı bir tekke kurdu. Kaynağa göre mezar taşında 1168 (1754-55) yılı yazılıdır. Tekke binası 1968’de yıkıldı; geriye bu hazire kaldı." },
    { yol: [W(-3.4, 2.8, 1.5), W(-4.1, 1.9, 1.48)], bak: W(-4.4, -0.35, 1.1), ad: "Duvardaki taş", yazi: "Harpuştanın üstündeki küçük beyaz taşta “Hacı Mustafa (Efendi) ruhuna Fâtiha” yazar. Kabrin kendi taşı fotoğrafta seçilemediği için çizilmedi; burada bir Fâtiha okunur." },
    { yol: [W(-0.8, 2.6, 1.5), W(-0.6, 1.5, 1.5)], bak: W(-0.7, -4.5, 1.7), ad: "Parmaklığın ardı", yazi: "Yeşil parmaklığın gerisinde yaşlı ağaçlar, yeşil sütunlar ve beyaz bir duvar görünür. Bahçenin yalnız sokaktan görülen yanının fotoğrafı var; gerisi sade çizildi. Hazirenin haritadaki yeri yaklaşıktır." }
  ];
  o.insan = () => []; duvarSil(S, (x, y) => { const [a, b] = ab(x, y); return a > -14 && a < 9 && b > -10 && b < 8; }); takimla(S, "hv", o, R.tas, R.derz, 1754); const { r, T_: T } = o, { Y, pano, yanlar, kutu, sec } = T, uv = [0, 0, 1, 0, 1, 1, 0, 1];

  function duvar() {
    const M = X.hat([SL, 0], [SG, 0]), H = (a, h, d) => M(a - SL, h, d); pano("hvYarma", H, D4(SL, SG, -0.3, HT), 0, R.derz);
    // Boz tuğla kümeleri: her sırada başlangıç ve en (tuğla sayısı)
    const boz = (k, j) => [16, 8, 0, -8, -16, -23, -31].some((b) => { const [q, n] = [[0, 2], [-0.5, 3], [-1, 4], [-0.5, 3], [0, 2], [0.5, 1]][j]; return k >= b + q - 0.01 && k < b + q + n - 0.01; }), n0 = Math.floor(SL / U) - 1, n1 = Math.ceil(SG / U) + 1;
    for (let j = 0; j < 6; j++) for (let k = n0; k < n1; k++) { const s = k + (j % 2 ? 0.5 : 0), x0 = Math.max(SL, s * U + 0.004), x1 = Math.min(SG, (s + 1) * U - 0.004); if (x1 - x0 < 0.02) continue; const h1 = Math.min(HT, 0.6836 - j * RH - 0.004), h0 = Math.max(-0.02, 0.6836 - (j + 1) * RH + 0.004), z = 0.008 + r() * 0.007, c = kar(sec(boz(s, j) ? R.boz : R.kirmizi), 0.88 + r() * 0.22), f = r() * 9, V = D4(x0, x1, h0, h1), I = D4(x0 + 0.006, x1 - 0.006, h0 + 0.006, h1 - 0.006); pano("hvYarma", H, I, z, c, (u, h) => [u / 0.55 + f, h / 0.55 + f * 0.7]); for (let i = 0; i < 4; i++) { const q = (i + 1) % 4; Y("Yarma").dort(H(...V[i], 0), H(...V[q], 0), H(...I[q], z), H(...I[i], z), uv.map((v) => v * 0.05 + f), kar(c, [0.75, 0.85, 1.1, 0.85][i])); } }
    kirSer(T, "hvKir", H, [SL, SG, 0, HT], undefined, 0.2, 0.018, 5); catlak(T, "Kara", H, [[-1.2, 0.69], [-1.22, 0.58], [-1.31, 0.57], [-1.32, 0.35], [-1.42, 0.33], [-1.42, 0.2]], 0.0035, [2.4, 2.1, 2], r, 0.019);
    // Sol uç eğik, arka yüz, sağ uç
    for (const [p, q] of [[[SL - 1.45, BP - 0.1], [SL, 0]], [[SG, 0], [SG, ARKA]], [[SG, BP - 0.1], [SL - 1.45, BP - 0.1]]]) { const V = X.hat(p, q); pano("hvSiva", V, D4(0, V.l, -0.3, HT), 0, p[0] === SG && q[0] !== SG ? R.derz : R.beyaz); }
    // Beyaz boyalı harpuşta: üç parça, önü yuvarlatılmış
    const pr = [[0.0, HT], [0.046, HT + 0.004], [0.05, HT + 0.05], [0.04, HU - 0.02], [0.012, HU], [BP - 0.1, HU + 0.006]], D = [SL, -3.243, -1.215, 1.9, SG]; for (let i = 0; i + 1 < D.length; i++) { const a0 = D[i] + (i ? 0.004 : 0), a1 = D[i + 1] - 0.004, c = kar(R.beyaz, 0.98 + r() * 0.05), n = Math.ceil((a1 - a0) / 0.25), sol = (b) => (i || b > -0.001 ? a0 : a0 + (b / (BP - 0.1)) * -1.45); for (let j = 0; j + 1 < pr.length; j++) { const m = j === 4 ? 1 : n; for (let k = 0; k < m; k++) { const nk = (t, [b, h]) => { const s = sol(b), e = s + (a1 - s) * t; return W(e, b, h + 0.004 * Math.sin(e * 3.1) + 0.002 * Math.sin(e * 11)); }; Y("Siva").dort(nk(k / m, pr[j]), nk((k + 1) / m, pr[j]), nk((k + 1) / m, pr[j + 1]), nk(k / m, pr[j + 1]), [k * 0.2, j * 0.1, k * 0.2 + 0.2, j * 0.1, k * 0.2 + 0.2, j * 0.1 + 0.1, k * 0.2, j * 0.1 + 0.1], kar(c, [0.6, 0.97, 1, 1.03, 1][j])); } } if (i) Y("Kara").dort(W(D[i] - 0.004, 0.044, HT), W(D[i] + 0.004, 0.044, HT), W(D[i] + 0.004, BP, HU), W(D[i] - 0.004, BP, HU), uv, [1, 1, 1]); }
    // Beyaz dikme
    const F = (b) => (a, h, d) => H(a, h, b + (d || 0)); kutu("hvSiva", F(0), -2.68, HU - 0.01, 0.27, 2.07 - HU, BP, -0.33, R.beyaz); kirSer(T, "hvKirS", F(-0.33), [-2.815, -2.545, HU, 2.06], undefined, 0.4, 0.003, 2);
    // Yazılı beyaz taş
    { const a0 = -4.6, a1 = -4.05, h0 = HU - 0.01, h1 = 1.39, V = [[a0, h0], [a1, h0], [a1, h1 - 0.075], [a1 - 0.03, h1 - 0.02], [a1 - 0.075, h1], [a0 + 0.075, h1], [a0 + 0.03, h1 - 0.02], [a0, h1 - 0.075]]; pano("hvTasY", F(-0.33), V, 0, [1, 1, 1], (a, h) => [(a - a0) / (a1 - a0), (h - h0) / (h1 - h0)]); yanlar("hvSiva", F(-0.33), kapa(V), 0, -0.085, kar(R.beyaz, 0.85)); }
  }
  function parmaklik() {
    const y = (a, h0, h1, w, c, b = BP) => { const z = 0.006, V = (u, h, d) => W(u, b + d, h), t = h1 - 0.14; for (const [p, q, d0, d1, k] of [[-1, 1, z, z, 1], [1, 1, z, -z, 0.7], [-1, -1, -z, z, 0.7]]) Y("Demir").dort(V(a + p * w, h0, d0), V(a + q * w, h0, d1), V(a + q * w, t, d1), V(a + p * w, t, d0), uv, kar(c, k)); const L = [[-w * 0.55, t], [w * 0.55, t], [w * 0.55, t + 0.02], [w * 1.05, t + 0.045], [0, h1], [-w * 1.05, t + 0.045], [-w * 0.55, t + 0.02]]; pano("hvDemir", (u, h, d) => V(a + u, h, d || 0), L, z, c); };
    for (let a = -6.95; a < SG; a += 0.107) if (Math.abs(a + 2.68) > 0.14) y(a, HU - 0.02, TU + (r() - 0.5) * 0.02, 0.018, kar(R.demir, 0.86 + r() * 0.25)); for (let a = -7.78; a < -7.06; a += 0.1) y(a, HU, 2.2, 0.016, kar(R.demir, 0.95));
    const bar = (a0, a1, h, k = 0.013, b = BP - 0.015) => cubuk(S, "hvDemir", W(a0, b, h), W(a1, b, h), k, R.demirK, 5); bar(-6.99, SG, 1.925); bar(-6.99, SG, HU + 0.06); bar(-7.8, -7.03, 2.18, 0.02); bar(-7.8, -7.03, 1.6, 0.016); bar(-7.8, -7.03, HU + 0.03, 0.02); for (const a of [-7.03, -6.99, -7.8]) cubuk(S, "hvDemir", W(a, BP, HU - 0.02), W(a, BP, 2.25), 0.022, R.demirK, 6);
    // Kapı dikmesi: boyası dökülmüş
    { const V = X.hat([SL - 1.45, BP + 0.06], [SL - 1.0, BP + 0.06]); kutu("hvSiva", V, V.l / 2, 0, V.l, 1.72, -0.4, 0, R.beyaz); kutu("hvSiva", V, V.l / 2 + 0.03, 1.72, V.l - 0.1, 0.72, -0.4, -0.02, R.direk); for (let i = 0; i < 12; i++) { const h = 1.3 + r() * 1.05, a = 0.04 + r() * 0.3; catlak(T, "Harc", V, [[a, h], [a + 0.04 + r() * 0.05, h + 0.03], [a + 0.1 + r() * 0.03, h + 0.01]], 0.008, R.tasK, r, h > 1.72 ? -0.017 : 0.003); } kirSer(T, "hvKirS", V, [0, V.l, 0, 1.72], undefined, 0.1, 0.004, 2); }
    // Solda basamaklar ve sac kapı
    kutu("hvSiva", X.hat([-9, 0.0], [SL, 0.0]), 1.75, -0.1, 0.62, 0.36, -0.7, 0, R.beyaz); kutu("hvSiva", X.hat([-9, -0.15], [SL, -0.15]), 1.85, 0.2, 0.42, 0.3, -0.6, 0, R.beyaz); { const V = X.hat([-10.6, -1.6], [-8.5, -1.6]); for (let u = 0; u < V.l; u += 0.09) kutu("hvDemir", V, u + 0.045, 0, 0.06, 1.62, -0.03, 0.012, kar(R.sac, 0.9 + r() * 0.15)); pano("hvDemir", V, D4(0, V.l, 0, 1.6), 0, kar(R.sac, 0.7)); for (const h of [0.35, 1.4]) kutu("hvDemir", V, V.l / 2, h, V.l, 0.05, 0, 0.04, R.demirK); }
    // Levhalar
    const lev = (ad, a0, a1, h0, h1, b, c = 0.03, e = 0) => { const V = D4(a0, a1, h0, h1), F = (u, h, d) => W(u, b + (d || 0), h); if (e) { pano("hvBoya", F, D4(a0 - e, a1 + e, h0 - e, h1 + e), 0, R.cerceve); yanlar("hvBoya", F, kapa(D4(a0 - e, a1 + e, h0 - e, h1 + e)), 0, -c, R.cerceve); } else yanlar("hvBoya", F, kapa(V), 0.004, -0.02, R.beyazK); pano(ad, F, V, 0.005, [1, 1, 1], (u, h) => [(u - a0) / (a1 - a0), (h - h0) / (h1 - h0)]); };
    lev("hvMes", -7.12, -6.2, 1.37, 2.02, BP + 0.03); lev("hvUyar", 0.885, 1.665, 0.94, 2.325, BP + 0.05, 0.04, 0.027); for (const a of [0.88, 1.67]) cubuk(S, "hvDemir", W(a, BP + 0.02, HU), W(a, BP + 0.02, 0.93), 0.016, R.sac, 8);
  }
  function bahce() {
    Y("Yer").duz(X.pol(bah), null, g + BZ, R.toprak, 3); otlar(S, o, "hv", cep ? 200 : 700, (q) => [SL + q() * (SG - SL), BP - 0.3 - q() * 6.6, BZ], R.ot, { boy: [0.04, 0.2] });
    // Beyaz arka duvar ve yan duvar
    for (const [p, q] of [[[SL - 1.45, ARKA], [SG, ARKA]], [[SL - 1.45, BP - 0.1], [SL - 1.45, ARKA]], [[SG, ARKA], [SG, BP - 0.1]]]) { const V = X.hat(p, q), yan = p[0] === q[0], h = yan ? 1.7 : 4.0; pano("hvSiva", V, D4(0, V.l, BZ - 0.1, h), 0, yan ? R.beyazK : R.duvar); kirSer(T, "hvKirS", V, [0, V.l, BZ, h], undefined, 0.3, 0.004, 6); kutu("hvSiva", V, V.l / 2, h, V.l, 0.05, -0.22, 0.02, R.beyazK); const G = X.hat(q, p); pano("hvSiva", (u, z, d) => G(u, z, 0.2 + (d || 0)), D4(0, V.l, -0.6, h), 0, R.beyazK); }
    // Yeşil sütunlar
    for (const [a, b, h, q] of [[-1.17, -4.3, 3.0, 0.235], [-0.45, -5.6, 2.93, 0.2]]) S.torna("hvDemir", P(a, b), [[q, g + BZ], [q, g + h], [q + 0.02, g + h], [q + 0.02, g + h + 0.03], [0.004, g + h + 0.03]], cep ? 14 : 26, R.yesilD, 6, 0.6);
    // İçteki alçak parmaklık
    for (let a = -1.9; a < 3.4; a += 0.27) cubuk(S, "hvDemir", W(a, -6.4, BZ), W(a, -6.4, 1.95), 0.012, R.yesilD, 4); for (const h of [0.85, 1.62]) cubuk(S, "hvDemir", W(-1.95, -6.4, h), W(3.4, -6.4, h), 0.012, R.yesilD, 4);
    // Kiremit alınlıklı sundurma: yalnız ön kenarı görünüyor
    { const K = [[-6.6, -4.9], [-3.6, -5.6]], h = 3.35, V = X.hat(...K); kutu("hvBoya", V, V.l / 2, h - 0.12, V.l, 0.13, -1.9, 0, R.yesilD); for (let u = 0; u < V.l; u += 0.21) cubuk(S, "hvBoya", V(u + 0.1, h + 0.02, 0.05), V(u + 0.1, h + 0.42, -1.0), 0.1, kar(sec(R.kiremit), 0.85 + r() * 0.3), 8); kutu("hvBoya", V, V.l / 2, h, V.l, 0.09, -1.9, 0.02, R.kiremit[0]); for (const u of [0.05, V.l / 2, V.l - 0.05]) kutu("hvBoya", V, u, BZ, 0.1, h - BZ - 0.1, -0.1, 0, R.yesilD); for (const z of [2.45, 2.95]) kutu("hvBoya", V, V.l / 2, z, V.l, 0.05, -0.08, -0.03, R.sac); pano("hvBoya", V, D4(0, V.l, BZ, h - 0.1), -1.8, kar(R.yesilD, 0.8)); }
    // Seçilen iki taş: yazısız
    for (const [a, b, w, h, c] of [[-4.0, -2.9, 0.38, 0.62, R.tas[0]], [-5.3, -2.7, 0.3, 0.55, R.beyaz]]) kutu("hvTas", X.hat([a - 1, b], [a + 1, b]), 1, BZ - 0.05, w, h, -0.09, 0, c); kutu("hvBoya", X.hat([0, -1.35], [2, -1.35]), 0.72, BZ, 0.32, 0.3, -0.3, 0, R.yesilD); calilik(S, "hv", P(0.72, -1.5), g + BZ + 0.3, { R: 0.24, H: 0.35, n: 90, L: R.yaprak, r, boy: 0.1 });
  }
  function agaclar() {
    const boru = (L, c, N = cep ? 8 : 14, dil = 0.1) => { const Q = []; for (let i = 0; i + 1 < L.length; i++) { const l = Math.hypot(...[0, 1, 2].map((k) => L[i + 1][k] - L[i][k])), n = Math.max(1, Math.round(l / 0.3)); for (let k = 0; k < n; k++) Q.push(L[i].map((v, d) => v + ((L[i + 1][d] - v) * k) / n + (i + k && d < 2 ? (r() - 0.5) * L[i][3] * 0.22 : 0))); } Q.push(L.at(-1)); const f0 = r() * 6, H = Q.map((p, i) => { const a = Q[Math.max(0, i - 1)], b = Q[Math.min(Q.length - 1, i + 1)], d = [0, 1, 2].map((k) => b[k] - a[k]), m = Math.hypot(...d) || 1, z = d.map((v) => v / m), e = Math.abs(z[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1], cr = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], x = cr(e, z), y = Math.hypot(...x), X_ = x.map((v) => v / y), Y_ = cr(z, X_); return (t) => { const w = p[3] * (1 + dil * Math.sin(t * 5 + f0 + i * 0.25) + dil * 0.5 * Math.sin(t * 11 + i)); return [0, 1, 2].map((k) => p[k] + (X_[k] * Math.cos(t) + Y_[k] * Math.sin(t)) * w); }; }); ag(Y("Kabuk"), (i, j) => W(...H[j]((i / N) * 2 * PI)), N, H.length - 1, (i) => kar(c, 0.82 + 0.22 * Math.sin((i / N) * 2 * PI * 5 + f0)), (i, j) => [(i / N) * 1.5, j * 0.12]); };
    // Solda dipten çok gövdeli yaşlı ağaç
    for (let i = 0; i < 9; i++) { const f = (i / 9) * 6.28, a = -6.7 + Math.sin(f) * 0.62, b = -2.9 + Math.cos(f) * 0.55; boru([[a, b, BZ - 0.1, 0.27], [a + Math.sin(f) * 0.12, b + Math.cos(f) * 0.1, 1.8, 0.2], [a + Math.sin(f) * 0.75, b + Math.cos(f) * 0.6, 3.6, 0.13], [a + Math.sin(f) * 1.7, b + Math.cos(f) * 1.2, 5.6, 0.07]], kar(R.govde, 0.85 + r() * 0.2)); }
    // Kızıl kabuklu gövde, çatallı ağaç, sağda soluk iki gövde
    boru([[-4.1, -3.0, BZ - 0.1, 0.27], [-4.12, -3.0, 1.6, 0.2], [-4.2, -3.0, 3.0, 0.22], [-4.1, -3.0, 5.2, 0.14]], R.govdeK, undefined, 0.16);
    const cat = [-3.2, -4.4, 2.25]; boru([[-3.05, -4.4, BZ - 0.1, 0.3], [...cat, 0.26]], R.govde); for (const L of [[[-4.0, -4.4, 3.6, 0.2], [-4.9, -4.2, 5.6, 0.14]], [[-2.3, -4.4, 3.7, 0.17], [-1.5, -4.4, 5.6, 0.12]], [[-2.1, -4.2, 2.65, 0.12], [-0.7, -4.0, 3.6, 0.1], [0.5, -3.8, 5.0, 0.07]], [[-4.0, -4.3, 2.35, 0.1], [-5.1, -4.2, 3.0, 0.07]]]) boru([[...cat, L[0][3] + 0.04], ...L], R.govde);
    boru([[0.12, -3.2, BZ - 0.1, 0.17], [0.1, -3.2, 2.2, 0.13], [0.0, -3.2, 6.5, 0.12]], R.govdeA, undefined, 0.18); boru([[0.36, -3.25, BZ - 0.1, 0.15], [0.42, -3.25, 2.2, 0.12], [0.62, -3.25, 6.5, 0.11]], R.govdeA, undefined, 0.18);
    // Taç: çatallı dallara asılan yaprak öbekleri
    const obek = (a, b, z, q, h, L = R.yaprak, n = 1) => { const c = P(a, b); calilik(S, "hv", c, g + z, { R: q, H: h, n: Math.round((cep ? 700 : 2900) * n), L, r, boy: 0.06, koyu: 0.35 }); yaprakla(S, "hvOt", (w) => { const f = w() * 6.28, t = -Math.asin(w()) * 0.9, e = 0.72 + w() * 0.3; return [[c[0] + Math.sin(f) * Math.cos(t) * q * e, c[1] + Math.cos(f) * Math.cos(t) * q * e, g + z + Math.sin(t) * h * 0.45 * e], [Math.sin(f), Math.cos(f)]]; }, Math.round((cep ? 400 : 1700) * n), r, L, 0.06, true); };
    for (const q of [[-7.6, -2.2, 3.9, 1.7, 1.9], [-5.9, -1.5, 3.5, 1.35, 1.7], [-4.7, -1.8, 3.7, 1.25, 1.6], [-3.4, -2.6, 4.4, 1.4, 1.6], [-6.6, -3.4, 5.4, 2.2, 2.0], [-4.3, -4.0, 5.6, 2.0, 1.8], [-2.0, -4.2, 5.1, 1.7, 1.7], [-0.4, -4.4, 4.7, 1.5, 1.6], [0.6, -3.4, 6.3, 1.5, 1.8]]) obek(...q); for (const q of [[-8.6, -5.5, 3.6, 2.0, 2.4], [-6.8, -6.2, 3.0, 2.2, 2.6], [-9.2, -3.4, 4.6, 1.7, 2.2], [-1.6, -7.0, 4.9, 2.0, 1.6], [2.2, -7.2, 4.6, 1.9, 1.8], [3.6, -5.0, 4.3, 1.5, 1.6]]) obek(...q, q[0] > 0 ? R.sariY : R.koyuY, 0.8);
    calilik(S, "hv", P(-3.7, -1.7), g + BZ, { R: 0.55, H: 0.75, n: cep ? 180 : 420, L: R.yaprak, r, boy: 0.07 }); calilik(S, "hv", P(-2.5, -1.8), g + BZ, { R: 0.4, H: 1.2, n: cep ? 120 : 260, L: R.sariY, r, boy: 0.07 }); calilik(S, "hv", P(-1.9, -4.2), g + BZ, { R: 0.4, H: 1.3, n: 260, L: R.yaprak, r, boy: 0.06 });
  }
  function sokak() {
    // Balıksırtı parke, ortasında kırmızı şerit
    const ser = (b0, b1, c, z) => { const a0 = -13.5, a1 = 8.5; Y("Parke").dort(W(a0, b1, z), W(a1, b1, z), W(a1, b0, z), W(a0, b0, z), [a0 / 1.6, b1 / 1.6, a1 / 1.6, b1 / 1.6, a1 / 1.6, b0 / 1.6, a0 / 1.6, b0 / 1.6], c); }; ser(-0.02, 0.62, R.parke, 0.012); ser(0.62, 1.5, R.parkeK, 0.0125); ser(1.5, 5.6, R.parke, 0.012); Y("Parke").dort(W(-13.5, 0, 0.01), W(SL, 0, 0.01), W(SL, -1.6, 0.01), W(-13.5, -1.6, 0.01), [0, 0, 4, 0, 4, 1, 0, 1], R.parke);
    yaprakla(S, "hvOt", (q) => [[...P(-10 + q() * 16, 0.1 + q() * 4), g + 0.02], [0, 0.1]], 26, r, R.kuru, 0.05, true); otlar(S, o, "hv", 60, (q) => [SL + q() * (SG - SL), 0.03 + q() * 0.05, 0], R.ot, { boy: [0.02, 0.07] });
  }
  o.yap = () => { const bos = (x, y) => { const [a, b] = ab(x, y); return a > -13 && a < 8 && b > -10 && b < 7; }; aralikAc(S, o, bos); bosalt(S, o, [[-13, 8, -11, 12]]); duvar(); parmaklik(); bahce(); agaclar(); sokak(); };
  return cevre30(S, o, "mustafa-halveti");
}
