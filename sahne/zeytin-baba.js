// ZEYTİN BABA TÜRBESİ (Tuzla): çokgen taşlarla kaplı, derzleri kabartma ve kahverengi boyalı, tek katlı düz çatılı yapı; giriş yanında öne taşan açık yeşil saçak, dökme kafesli kahverengi pencereler, beyaz babalar arasında demir kapı kemeri.
// Dayanak: Commons'taki tek fotoğraf (Mkurtel). Kamera iki yüzün pencere, saçak ve köşe noktalarından çözüldü (kalan hata çoğu noktada 7 pikselin altında, 1920 genişlikte); ölçek göz yüksekliğinin 1,6 m olduğu varsayımına dayanır.
// Tahminler: yapının haritadaki yeri ve yönü (haritada sokak çizgisi yok; kaydın noktası, arkadaki büyük binanın girintisine denk geldiği için yapı o girintiye, sokak yüzü batı-güneybatıya bakacak biçimde kondu), görünmeyen arka ve sol yüz. Tabela, klima, çanak anten ve yandaki dairenin levhası çizilmedi. İçinin fotoğrafı yok: içi yapılmadı.
// Yerel eksen: (0, 0) yapının sokak köşesi; a sokak yüzüne bakanın sağına, b dışarı.
import { cevreEkle, yama } from "./bulut-d-cevre.js";
import { ayikla } from "./fatma-hanim-ortak.js";
import { cubuk } from "./hudayi.js";
import { kar, PI, aralikAc, profil } from "./cimcime-ortak.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { D4, kapa, duvarSil } from "./vezir-ortak.js";
import { otlar, calilik } from "./sekiz-ortak.js";
import { kirSer, govde } from "./bulut-d-ortak.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { zbMalzeme, R } from "./zeytin-baba-doku.js";

const AZ = 247, C0 = [-2.24, -6.9], L1 = 8.13, L2 = 7.9, HD = 2.9, Z0 = 0.3; // sokak yüzünün yönü, köşe, yüz boyları, duvar üstü, avlu kotu
/* ---------- Çokgen taş kaplama: hücreler rastgele noktaların en yakınlık bölgeleridir ---------- */
const kes = (p, a, b, c) => { const r = []; for (let i = 0; i < p.length; i++) { const u = p[i], v = p[(i + 1) % p.length], s = a * u[0] + b * u[1] - c, t = a * v[0] + b * v[1] - c; if (s <= 0) r.push(u); if (s < 0 !== t < 0 && s !== t) { const k = s / (s - t); r.push([u[0] + (v[0] - u[0]) * k, u[1] + (v[1] - u[1]) * k]); } } return r; };
const alanP = (p) => { let s = 0; for (let i = 0, j = p.length - 1; i < p.length; j = i++) s += p[j][0] * p[i][1] - p[i][0] * p[j][1]; return s / 2; };
const cikar = (p, [a, b, c, d]) => [kes(p, 1, 0, a), kes(p, -1, 0, -b), kes(kes(kes(p, -1, 0, -a), 1, 0, b), 0, 1, c), kes(kes(kes(p, -1, 0, -a), 1, 0, b), 0, -1, -d)].filter((q) => q.length > 2 && alanP(q) > 2e-4);
function tasKapla(o, M, L, h0, h1, bos, sirt = true) {
  const { r, T_: { Y, sec } } = o, g = o.S_.cep ? 0.46 : 0.34, N = []; for (let j = -1; h0 + j * g * 0.9 < h1 + g; j++) for (let i = -1; i * g < L + g; i++) N.push([(i + 0.5 + (j & 1) * 0.5 + (r() - 0.5) * 0.85) * g, h0 + (j + 0.5 + (r() - 0.5) * 0.85) * g * 0.9]);
  const kenar = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l < 0.02) return; const n = [-(q[1] - p[1]) / l, (q[0] - p[0]) / l], w = 0.0125 + r() * 0.004, V = (s, k, d) => M(s[0] + n[0] * k, s[1] + n[1] * k, d), c = kar(R.derz, 0.9 + r() * 0.2), uv = [0, 0, l, 0, l, 0.03, 0, 0.03]; Y("Kah").dort(V(p, w, 0.002), V(q, w, 0.002), V(q, 2 * w, -0.002), V(p, 2 * w, -0.002), uv, kar(R.derzK, 0.85)); Y("Kah").dort(V(p, -2 * w, -0.002), V(q, -2 * w, -0.002), V(q, -w, 0.002), V(p, -w, 0.002), uv, kar(R.derzK, 0.85)); Y("Kah").dort(V(p, 0, 0.021), V(q, 0, 0.021), V(q, w * 1.1, 0.0), V(p, w * 1.1, 0.0), uv, kar(c, 1.05)); Y("Kah").dort(V(p, -w * 1.1, 0.0), V(q, -w * 1.1, 0.0), V(q, 0, 0.021), V(p, 0, 0.021), uv, c); };
  const disi = (p, q, k) => { if (k === bos.length) return kenar(p, q); const [a, b, c, d] = bos[k]; let t0 = 0, t1 = 1; const D = [q[0] - p[0], q[1] - p[1]]; for (const [e, f] of [[-D[0], p[0] - a], [D[0], b - p[0]], [-D[1], p[1] - c], [D[1], d - p[1]]]) { if (Math.abs(e) < 1e-9) { if (f < 0) return disi(p, q, k + 1); continue; } const t = f / e; if (e < 0) t0 = Math.max(t0, t); else t1 = Math.min(t1, t); } if (t0 >= t1) return disi(p, q, k + 1); const A = (t) => [p[0] + D[0] * t, p[1] + D[1] * t]; if (t0 > 0.02) disi(p, A(t0), k + 1); if (t1 < 0.98) disi(A(t1), q, k + 1); };
  N.forEach((m, i) => {
    let p = [[0, h0], [L, h0], [L, h1], [0, h1]]; const kom = []; for (let j = 0; j < N.length && p.length > 2; j++) { if (i === j) continue; const q = N[j], a = q[0] - m[0], b = q[1] - m[1], d = Math.hypot(a, b); if (d > g * 3.2) continue; const c = (q[0] ** 2 + q[1] ** 2 - m[0] ** 2 - m[1] ** 2) / 2; const y = kes(p, a, b, c); if (y.length !== p.length || y.some((v, k) => v !== p[k])) kom.push([j, a, b, c]); p = y; }
    if (p.length < 3) return; const c = kar(r() < 0.07 ? R.sari : sec(R.tas), 0.92 + r() * 0.36), k0 = r() * 3; let P = [p]; for (const b of bos) P = P.flatMap((q) => cikar(q, b));
    for (const q of P) { const t = P.length === 1 && q === p, mx = q.reduce((s, v) => s + v[0], 0) / q.length, my = q.reduce((s, v) => s + v[1], 0) / q.length, bom = t ? 0.012 : 0; for (let k = 0; k < q.length; k++) { const a = q[k], b = q[(k + 1) % q.length], ic = (v) => [mx + (v[0] - mx) * 0.72, my + (v[1] - my) * 0.72], A = ic(a), B = ic(b), u = (v) => [v[0] / 1.6 + k0, v[1] / 1.6]; Y("TasP").dort(M(...a, -0.004), M(...b, -0.004), M(...B, bom), M(...A, bom), [...u(a), ...u(b), ...u(B), ...u(A)], kar(c, 0.94)); Y("TasP").dort(M(...A, bom), M(...B, bom), M(mx, my, bom * 1.25), M(mx, my, bom * 1.25), [...u(A), ...u(B), ...u([mx, my]), ...u([mx, my])], c); } }
    for (const [j, a, b, d] of kom) { if (j < i) continue; const E = []; for (let k = 0; k < p.length; k++) { const v = p[k]; if (Math.abs(a * v[0] + b * v[1] - d) < 1e-6) E.push(v); } if (E.length > 1) disi(E[0], E.at(-1), 0); }
  }); void sirt;
}

export function zeytinBaba(S) {
  const X = eksen(S, C0, AZ, [14, 14], 0.05), { ab, W, P, g } = X, cep = !!S.cep, mer = P(-3.4, -3.6), hk = P(-0.7, -0.7);
  const o = sahneO(S, X, {
    merkez: mer, yari: 5.8, tepe: 4.6, vakit: "ogle", icKat: g, icMalzeme: () => zbMalzeme(S.cep), hedefKay: [hk[0] - mer[0], hk[1] - mer[1]], bakisAyar: { u: 0.95, e: 0.05, d: 10.6, dik: { s: 0.9, e: 0.09, d: 16 } }, yayDar: [-8, 8],
    serbest: (x, y) => { const [a, b] = ab(x, y); if (a > -L1 - 0.4 && a < 0.6 && b > -L2 && b < 0.6) return false; return a > -14 && a < 10 && b > -7 && b < 12 ? false : undefined; },
    dolu: [X.pol([[-19, -13], [-8.2, -13], [-8.2, -2.4], [-19, -2.4]]), X.pol([[-8.2, -16], [11, -16], [11, -9.4], [-8.2, -9.4]]), X.pol([[-L1 - 0.1, -L2], [0.55, -L2], [0.55, 0.1], [-L1 - 0.1, 0.1]]), X.pol([[2.1, -0.4], [6.6, -0.4], [6.6, 0.1], [2.1, 0.1]])],
    sil: (b) => { const [a, c] = ab(...b.m); return Math.hypot(a + 4, c + 4) < 4 && b.A < 160 || b.A > 400 && Math.hypot(a + 5, c + 12) < 30 && b.ek; }, alan: [["kaldirimZ", X.pol([[-22, 4], [14, 4], [14, 0], [6.6, -7], [-22, -7]])], ["asfalt", X.pol([[-22, 9.5], [14, 9.5], [14, 4], [-22, 4]])]],
    agac: [], yuru: [...P(4.2, 5.6), ...P(-8, 5)]
  });
  const y0 = X.yer; o.yer = (x, y, h) => { const [a, b] = ab(x, y); return y0(x, y, h) - (b > 3.9 && b < 9.6 && a > -23 && a < 15 ? 0.1 : 0); };
  o.ziyaret = () => [
    { yol: [W(5.6, 5.2, 1.65), W(4.6, 4.3, 1.65)], bak: W(-0.2, -0.4, 1.75), ad: "Zeytin Baba Türbesi", yazi: "Tuzla’daki bu küçük yapı düz çatılıdır ve taşla kaplıdır. Burada yatan zatın hayatı hakkında elimizdeki kaynaklarda bilgi yoktur." },
    { yol: [W(-1.2, 4.4, 1.65), W(-3.2, 3.5, 1.65)], bak: W(-3.6, 0, 1.7), ad: "Taş kaplama ve pencereler", yazi: "Açık renkli taşların arasındaki derzler kabarık yapılmış ve kahverengiye boyanmıştır. Sokak yüzünde kahverengi çerçeveli, beyaz döküm kafesli üç pencere vardır." },
    { yol: [W(2.9, 2.4, 1.7), W(1.75, 1.75, 1.75)], bak: W(0.75, -2.6, 1.6), ad: "Kapı ve avlu", yazi: "Beyaz babaların arasındaki demir kemerden küçük avluya girilir. Açık yeşil saçak bu yanda duvardan öne taşar. Yapının içinin fotoğrafı bulunmadığı için ziyaret burada biter; arka ve sol yüzler tahminle, sade çizildi. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => []; duvarSil(S, (x, y) => { const [a, b] = ab(x, y); return a > -14 && a < 12 && b > -9 && b < 12; }); takimla(S, "zb", o, R.tas, R.harc, 1717); o.S_ = S; const { r, T_: T } = o, { Y, pano, yanlar, kutu, sec } = T;

  function pencere(M, a, b, c, d) { // dış ölçü: kahverengi kasa duvardan az öne taşar
    const w = 0.13, D = D4(a, b, c, d), I = D4(a + w, b - w, c + w, d - w); pano("zbKah", M, D, 0.055, R.kahve, undefined, [I]); yanlar("zbKah", M, kapa(D), 0.055, -0.02, kar(R.kahve, 0.8)); yanlar("zbKah", M, kapa(I), 0.055, -0.14, kar(R.kahve, 0.7)); kutu("zbKah", M, (a + b) / 2, c - 0.03, b - a + 0.05, 0.06, 0, 0.085, kar(R.kahve, 0.92));
    pano("zbCam", M, I, -0.13, [1, 1, 1]); const m = 0.155; pano("zbKafes", M, I, -0.02, R.izgara, (u, h) => [(u - a - w) / m, (h - c - w) / m]); pano("zbKafes", M, I, -0.032, kar(R.izgara, 0.55), (u, h) => [(u - a - w) / m, (h - c - w) / m]);
  }
  function duvarlar() {
    const A = X.hat([-L1, 0], [0, 0]), PA = [[L1 - 2.16, L1 - 1.11, 1.31, 2.56], [L1 - 4.54, L1 - 3.45, 0.88, 2.46], [L1 - 6.89, L1 - 5.85, 0.83, 2.38]]; tasKapla(o, A, L1, -0.2, HD, PA); PA.forEach((q) => pencere(A, ...q));
    const B = X.hat([0, 0], [0, -L2]), PB = [[3.31, 4.7, 0.84, 2.46]]; tasKapla(o, B, L2, -0.2, HD, PB); PB.forEach((q) => pencere(B, ...q));
    for (const M of [A, B]) kirSer(T, "zbKir", M, [0, M.l, 0, HD], (M === A ? PA : PB).map((q) => D4(...q)), r(), 0.027, 2.6);
    cubuk(S, "zbKah", W(0.004, 0.004, -0.1), W(0.004, 0.004, HD), 0.02, R.derz, 6);
    for (const [p, q] of [[[0, -L2], [-L1, -L2]], [[-L1, -L2], [-L1, 0]]]) { const M = X.hat(p, q); pano("zbSiva", M, D4(0, M.l, -0.2, HD + 0.2), 0, R.duvarK); kirSer(T, "zbKir", M, [0, M.l, 0, HD], undefined, 0.3, 0.006, 2.6); }
  }
  function sacak() {
    // Pürüzlü serpme sıvalı saçak: sokak yüzünde duvarla bir, giriş yanında yarım metre öne taşar
    const E = 0.52, dal = (u, s) => 0.022 * Math.sin(u * 2.3 + s) + 0.014 * Math.sin(u * 5.7 + s * 2), A = X.hat([-L1 - 0.05, 0.035], [E, 0.035]), n = cep ? 30 : 80, yz = (h) => kar(R.yesil, 0.96 + 0.05 * Math.sin(h * 9)), al = (u) => { const a = u - L1 - 0.05; return a > -0.02 ? 2.7 : HD - 0.06 + dal(u, 1) - Math.max(0, -a - 4) * 0.012; }, us = (u) => { const a = u - L1 - 0.05; return (a > -1 ? 3.13 + 0.06 * Math.max(0, a + 1) : 3.12) + dal(u, 4) * 0.8 - Math.max(0, -a - 4) * 0.02; };
    const K = 5; ag(S.b("zbPuru"), (i, j) => { const u = (i / n) * A.l, t = j / K, h = al(u) + (us(u) - al(u)) * t; return A(u, h, 0.02 * Math.sin(t * PI) + 0.008 * Math.sin(u * 13 + t * 5)); }, n, K, (i, j) => kar(yz(i), j === 0 ? 0.86 : j === K ? 1.03 : 1), (i, j) => [(i / n) * A.l / 1.5, j / K / 3]);
    const B = X.hat([E, 0.035], [E, -L2 - 0.3]), b1 = (u) => 2.7 + 0.008 * u, b2 = (u) => 3.19 + 0.03 * u + dal(u, 2) * 0.5; ag(S.b("zbPuru"), (i, j) => { const u = (i / n) * B.l, t = j / K; return B(u, b1(u) + (b2(u) - b1(u)) * t, 0.07 * (t - 0.5) + 0.006 * Math.sin(u * 11 + t * 4)); }, n, K, () => R.yesil, (i, j) => [(i / n) * B.l / 1.5, j / K / 3]);
    // Alt yüz ve çatı
    Y("Siva").dort(W(0, 0.03, 2.71), W(0, -L2 - 0.3, 2.77), W(E - 0.03, -L2 - 0.3, 2.77), W(E - 0.03, 0.03, 2.7), [0, 0, 0, 3, 0.2, 3, 0.2, 0], kar(R.yesilK, 0.75)); Y("Puru").duz(X.pol([[-L1 - 0.05, -L2 - 0.3], [E - 0.03, -L2 - 0.3], [E - 0.03, 0.0], [-L1 - 0.05, 0.0]]), null, g + 3.08, kar(R.taban, 1.05), 4);
    kirSer(T, "zbKir", A, [0, L1, 2.92, 3.12], undefined, 0.4, 0.034, 2.2); kutu("zbPuru", X.hat([0, -L2 - 0.3], [-L1, -L2 - 0.3]), L1 / 2, HD, L1, 0.24, -0.1, 0.02, R.yesilK); kutu("zbPuru", X.hat([-L1 - 0.05, -L2 - 0.3], [-L1 - 0.05, 0]), L2 / 2, HD - 0.05, L2 + 0.3, 0.24, -0.1, 0.02, R.yesilK);
  }
  /* ---------- Beyaz babalar, kapı kemeri, küçük kapı, korkuluk, basamaklar ---------- */
  function giris() {
    const baba = (a0, a1, h, b0 = -0.42, b1 = 0.06) => { X.yuzler(a0 + 0.04, a1 - 0.04, b0, b1).forEach((M) => { pano("zbSiva", M, D4(0, M.l, -0.1, h - 0.12), 0, R.beyaz); kirSer(T, "zbKir", M, [0, M.l, -0.05, h - 0.14], undefined, r(), 0.006, 2.4); profil(Y("Siva"), M, [[-0.05, h - 0.14], [M.l + 0.05, h - 0.14]], [[0, 0, 0.7], [0.01, 0.03, 0.85], [0.04, 0.035, 1], [0.05, 0.06, 0.85], [0.08, 0.07, 1.02], [0.14, 0.07, 1.03], [0.142, -0.1, 1.05]], R.beyaz); }); Y("Siva").duz(X.pol([[a0, b0], [a1, b0], [a1, b1], [a0, b1]]), null, g + h, kar(R.beyaz, 1.04), 4); };
    baba(0.0, 0.6, 1.29); baba(2.17, 2.8, 1.37);
    // Korkuluklu alçak duvar
    const D = X.hat([2.76, 0.0], [6.6, 0.0]), DA = X.hat([6.6, -0.28], [2.76, -0.28]); for (const M of [D, DA]) { pano("zbSiva", M, D4(0, M.l, -0.1, 0.8), 0, R.beyaz); kirSer(T, "zbKir", M, [0, M.l, 0, 0.78], undefined, 0.2, 0.006, 2.4); } { const M = X.hat([6.6, 0], [6.6, -0.28]); pano("zbSiva", M, D4(0, M.l, -0.1, 0.8), 0, R.beyaz); } kutu("zbDuz", D, D.l / 2, 0.8, D.l + 0.06, 0.035, -0.32, 0.05, sec(R.traverten));
    const bor = (L, q = 0.024, c = R.kahve) => { for (let i = 0; i + 1 < L.length; i++) if (Math.hypot(...L[i].map((v, j) => v - L[i + 1][j])) > 1e-4) cubuk(S, "zbKah", L[i], L[i + 1], q, c, 8); }, yay = (V, x, y, R_, f0, f1, n = 6) => Array.from({ length: n + 1 }, (_, i) => { const f = f0 + ((f1 - f0) * i) / n; return V(x + R_ * Math.cos(f), y + R_ * Math.sin(f)); });
    const k = (u, h) => D(u, h, -0.14); bor([k(0.05, 0.83), k(0.05, 1.24), ...yay(k, 0.13, 1.25, 0.08, PI, PI / 2, 4), k(3.8, 1.33), k(3.8, 0.83)]); bor([k(0.05, 0.88), k(3.8, 0.88)], 0.018); for (let i = 0; i < 8; i++) { const u = 0.36 + i * 0.44; bor([k(u, 1.33), k(u + 0.0, 1.05), ...yay(k, u + 0.09, 1.02, 0.09, PI, 1.5 * PI, 4), k(u + 0.2, 0.93), k(u + 0.2, 0.88)], 0.012); }
    // Kapı kemeri ve küçük kapı
    const G = (u, h) => W(u, -0.12, h), R0 = 0.22; bor([G(0.65, Z0 - 0.05), G(0.65, 2.3 - R0), ...yay(G, 0.65 + R0, 2.3 - R0, R0, PI, PI / 2), ...yay(G, 2.17 - R0, 2.27 - R0, R0, PI / 2, 0), G(2.17, Z0 - 0.05)], 0.034); const Q = (u, h) => W(0.7 + u, -0.1 + u * 0.06, h), w = 0.72; bor([Q(0, Z0 + 0.04), Q(0, 1.1), ...yay(Q, 0.12, 1.1, 0.12, PI, PI / 2, 5), ...yay(Q, w - 0.12, 1.1, 0.12, PI / 2, 0, 5), Q(w, Z0 + 0.04), Q(0, Z0 + 0.04)], 0.022); bor([Q(0, 0.8), Q(w, 0.8)], 0.016);
    { const p = [Q(0.02, Z0 + 0.06), Q(w - 0.02, Z0 + 0.06), Q(w - 0.02, 0.79), Q(0.02, 0.79)], m = [0, 1, 2].map((i) => p.reduce((s, q) => s + q[i], 0) / 4), n = X.n, on = [m[0] + n[0] * 0.035, m[1] + n[1] * 0.035, m[2]], uv = [0, 0, 1, 0, 0.5, 0.5, 0.5, 0.5]; for (let i = 0; i < 4; i++) { const a = p[i], b = p[(i + 1) % 4], t = [1.0, 0.92, 0.82, 0.96][i]; Y("Kah").dort(a, b, on, on, uv, kar(R.kapi, t)); Y("Kah").dort(b, a, m, m, uv, kar(R.kapi, 0.8)); } } for (const [u, s] of [[0.2, 1], [0.36, 0], [0.52, -1]]) { bor([Q(u, 0.8), Q(u, 1.02), ...(s ? yay(Q, u + s * 0.05, 1.03, 0.05, s > 0 ? PI : 0, PI / 2, 4) : []), Q(u + s * 0.05, 1.2)], 0.01); }
    // Basamaklar ve sokak boyu mermer eşik
    const E = X.hat([0.6, 0], [2.2, 0]); kutu("zbDuz", E, 0.85, -0.1, 1.75, 0.27, -0.5, 0.62, kar(R.traverten[1], 0.92)); kutu("zbDuz", E, 0.85, 0.16, 1.8, 0.03, -0.5, 0.66, R.traverten[0]); kutu("zbDuz", E, 0.8, 0.16, 1.6, 0.11, -0.5, 0.3, kar(R.traverten[1], 0.94)); kutu("zbDuz", E, 0.8, 0.27, 1.62, 0.03, -0.5, 0.33, R.traverten[2]); for (let i = 0; i < 9; i++) { const M = X.hat([-L1 + i, 0], [-L1 + i + 1, 0]); if (i === 8) continue; kutu("zbDuz", M, 0.5, -0.15, 0.992, 0.24, -0.02, 0.44 + 0.002 * (i % 2), kar(sec(R.traverten), 0.96 + r() * 0.08)); } kutu("zbDuz", X.hat([0, 0], [0.62, 0]), 0.31, -0.15, 0.62, 0.24, -0.02, 0.44, R.traverten[1]);
  }
  function yer() {
    // Avlu: düzensiz taş döşeme; duvar dibinde çakıllı alçak sedir
    const N = cep ? 10 : 18; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const a0 = 0.5 + (i / N) * 6.1, a1 = a0 + 6.1 / N, b0 = -7.6 + (j / N) * 7.5, b1 = b0 + 7.5 / N, e = 0.012, q = () => (r() - 0.5) * 0.1; Y("Yer").dort(W(a0 + e, b1 - e + q() * 0.2, Z0), W(a1 - e, b1 - e + q() * 0.2, Z0), W(a1 - e, b0 + e, Z0), W(a0 + e, b0 + e, Z0), [a0, b1, a1, b1, a1, b0, a0, b0], kar(sec(R.kaldirim), 0.85 + r() * 0.35)); } Y("Yer").duz(X.pol([[0, -7.7], [6.6, -7.7], [6.6, -0.05], [0, -0.05]]), null, g + Z0 - 0.008, kar(R.harc, 0.7), 4);
    const M = X.hat([0.42, -0.4], [0.42, -7.7]); pano("zbSiva", M, D4(0, M.l, 0, 0.53), 0, R.krem); kutu("zbSiva", M, M.l / 2, 0.5, M.l, 0.035, -0.42, 0.02, R.krem); kirSer(T, "zbKir", M, [0, M.l, 0.2, 0.5], undefined, 0.3, 0.006, 2.2); const n = cep ? 160 : 700; for (let i = 0; i < n; i++) { const b = -0.5 - r() * 7.1, a = 0.06 + r() * 0.3, q = 0.012 + r() * 0.018, p = P(a, b); S.torna("zbSiva", p, [[q, g + 0.53], [q * 0.8, g + 0.53 + q], [0.002, g + 0.535 + q * 1.3]], 5, kar(sec(R.cakil), 0.92 + r() * 0.12)); }
    // Kilit taşlı kaldırım ve bordür
    const s = cep ? 0.9 : 0.42; for (let a = -16; a < 9; a += s) for (let b = 0.45; b < 3.8; b += s) { if (a > 0.5 && a < 2.4 && b < 0.6) continue; Y("Yer").dort(W(a + 0.004, Math.min(3.8, b + s) - 0.004, 0.005), W(a + s - 0.004, Math.min(3.8, b + s) - 0.004, 0.005), W(a + s - 0.004, b + 0.004, 0.005), W(a + 0.004, b + 0.004, 0.005), [a, b + s, a + s, b + s, a + s, b, a, b], kar(sec(R.kaldirim), 0.96 + r() * 0.07)); } Y("Yer").duz(X.pol([[-16, 0], [9, 0], [9, 3.8], [-16, 3.8]]), null, g - 0.003, kar(R.kaldirim[2], 0.6), 4); { const B = X.hat([-16, 3.8], [9, 3.8]); for (let u = 0; u < 25; u += 0.8) kutu("zbYer", B, u + 0.4, -0.2, 0.79, 0.215, -0.02, 0.13, kar(R.kaldirim[1], 0.98 + r() * 0.1)); }
    otlar(S, o, "zb", 60, (z) => [-L1 + z() * L1, 0.44 + z() * 0.05, 0.02], R.ot, { boy: [0.03, 0.1] }); for (const [a, h] of [[-1.35, 0.22], [-1.15, 0.12]]) otlar(S, o, "zb", 40, (z) => [a + (z() - 0.5) * 0.16, 0.02 + z() * 0.1, 0.09], R.ot, { boy: [h * 0.5, h] });
  }
  /* ---------- Arkadaki ağaçlar ve apartman duvarları ---------- */
  function arka() {
    // Apartmanlar: yalnız fotoğrafta görünen duvarları ve pencereleriyle, sade
    const kutle = (a0, a1, b0, b1, h, c, ad = "zbSiva") => { const K = X.yuzler(a0, a1, b0, b1); K.forEach((M) => { pano(ad, M, D4(0, M.l, -0.3, h), 0, c); kutu("zbSiva", M, M.l / 2, h, M.l + 0.1, 0.25, -0.2, 0.06, kar(c, 0.85)); kirSer(T, "zbKir", M, [0, M.l, 0, h], undefined, r(), 0.01, 6); }); Y("Siva").duz(X.pol([[a0, b0], [a1, b0], [a1, b1], [a0, b1]]), null, g + h + 0.2, R.taban, 4); return K; };
    const cam = (M, u, h, w, H, n = 2) => { pano("zbCamM", M, D4(u, u + w, h, h + H), 0.02, [1, 1, 1]); for (let i = 0; i <= n; i++) kutu("zbDuz", M, u + (w * i) / n, h, 0.07, H, 0, 0.07, R.beyaz); for (const z of [h - 0.05, h + H - 0.03]) kutu("zbDuz", M, u + w / 2, z, w + 0.1, 0.08, 0, 0.08, R.beyaz); };
    { const K = kutle(-19, -8.25, -13, -2.4, 11.6, R.duvarB); for (let u = 0.15; u < 10.7; u += cep ? 0.6 : 0.3) kutu("zbSiva", K[0], u, 3.2, 0.02, 8.3, 0, 0.015, kar(R.duvarB, 0.86)); for (const h of [5.4, 8.5]) for (const u of [2.0, 5.8, 8.2]) cam(K[0], u, h, 1.9, 1.35); kutu("zbSiva", K[0], 5.4, 3.0, 10.8, 0.25, 0, 0.12, R.duvarG); for (const u of [0.6, 4.2, 7.6]) { pano("zbCamM", K[0], D4(u, u + 2.6, 0.5, 2.7), 0.02, [1, 1, 1]); for (const j of [0, 1.3, 2.6]) kutu("zbKah", K[0], u + j, 0.3, 0.08, 2.5, 0, 0.06, R.koyu); } for (const h of [2.4, 5.6, 8.6]) for (const u of [2.5, 6.5]) cam(K[3], u, h, 1.5, 1.35); }
    { const K = kutle(-8.2, -6.0, -14, -9.4, 11.2, R.duvarK); void K; const Q = kutle(-5.2, 0.6, -14, -9.4, 11.2, R.duvarG); for (const h of [4.4, 7.6]) { cam(Q[0], 3.4, h, 1.1, 1.9, 1); cam(Q[0], 0.9, h, 1.1, 1.9, 1); } kutle(-6.0, -5.2, -14, -10.4, 10.8, R.duvarK); }
    { const K = kutle(0.6, 11, -16, -9.4, 11.4, R.duvarB), B = X.yuzler(1.0, 7.2, -9.5, -7.9), h0 = 3.5; B.forEach((M, i) => { if (i === 2) return; pano("zbSiva", M, D4(0, M.l, h0, 11.2), 0, i ? kar(R.taban, 1.15) : R.duvarB); pano("zbSiva", M, D4(0, M.l, h0, h0 + 0.95), 0.012, kar(R.taban, 1.1)); }); Y("Siva").duz(X.pol([[1.0, -9.5], [7.2, -9.5], [7.2, -7.9], [1.0, -7.9]]).reverse(), null, g + h0, R.beyaz, 4); Y("Siva").duz(X.pol([[1.0, -9.5], [7.2, -9.5], [7.2, -7.9], [1.0, -7.9]]), null, g + 11.2, R.taban, 4); for (const h of [4.6, 7.8]) { cam(B[0], 0.3, h, 5.6, 1.7, 6); cam(B[3], 0.2, h, 1.2, 1.7, 1); }
      // Zemin kattaki camlı kapı
      pano("zbCam", K[0], D4(1.2, 3.4, 0.35, 2.75), 0.02, [1, 1, 1]); for (const u of [1.2, 2.3, 3.4]) kutu("zbDuz", K[0], u, 0.3, 0.1, 2.5, 0, 0.08, R.beyaz); for (const h of [0.3, 1.35, 2.7]) kutu("zbDuz", K[0], 2.3, h, 2.3, 0.09, 0, 0.08, R.beyaz); kutu("zbDuz", K[0], 2.3, 0.0, 3.0, 0.32, 0, 1.0, R.traverten[0]); cam(K[0], 5, 1.0, 3.4, 1.5, 3); }
    const z = g + 3.0; govde(S, "zbAhsap", [...P(-4.9, -1.7), g + 2.9], 1.6, 0.13, r, R.kabuk); for (const [a, b, h, q, H, n] of [[-4.6, -1.0, 0.25, 1.35, 1.8, 6500], [-5.7, -0.75, -0.15, 1.05, 1.3, 4200], [-3.7, -1.3, 0.9, 1.15, 1.9, 5200], [-4.9, -1.4, 1.5, 1.25, 1.7, 4600]]) calilik(S, "zb", P(a, b), z + h, { R: q, H, n, L: R.zeytin, r, boy: 0.045, koyu: 0.35 });
    calilik(S, "zb", P(-6.4, 0.02), g + 2.75, { R: 0.55, H: 0.75, n: 1600, L: R.zeytin, r, boy: 0.045, koyu: 0.35 });
    for (const [a, b, q] of [[-7.4, -L2 - 0.0, 0.2], [-3.3, -L2 - 0.1, 0.15]]) govde(S, "zbAhsap", [...P(a, b), g], 9.5, q, r, R.kabuk); calilik(S, "zb", P(-5.2, -L2 + 0.1), g + 2.2, { R: 0.75, H: 5.6, n: 5200, L: R.servi, r, boy: 0.06, sivri: 0.1, koyu: 0.35 });
  }
  o.yap = () => { const bos = (x, y) => { const [a, b] = ab(x, y); return a < 12 && b > -17 && b < 12 && a > -20; }; aralikAc(S, o, bos); bosalt(S, o, [[-20, 12, -17, 12]]); ayikla(S, o, (x, y) => !bos(x, y)); duvarlar(); sacak(); giris(); yer(); arka(); };
  // Kaldırımsız dar sokak: asfalt duvarın kırmızımsı eşiğine kadar gelir
  cevreEkle(S, o, () => { yama(S, "dcAsfalt", [P(-16, 0.5), P(9, 0.5), P(9, 11), P(-16, 11)], (x, y) => (ab(x, y)[1] < 4.1 ? g + 0.024 : Math.max(g + 0.024, S.h(x, y) + 0.03)), "#5c5d61"); const M = [P(-16, 0.38), P(0.45, 0.38)], u = [M[1][0] - M[0][0], M[1][1] - M[0][1]], l = Math.hypot(...u); for (let k = 0; k < l; k += 0.8) S.kutu("duz", [M[0][0] + (u[0] * (k + 0.4)) / l, M[0][1] + (u[1] * (k + 0.4)) / l], [u[0] / l, u[1] / l], g - 0.1, 0.785, 0.26, 0.19, [0.36, 0.22, 0.18], 0.8); });
  return o;
}
