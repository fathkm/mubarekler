// SAÇLI KASIM EFENDİ TÜRBESİ (Fatih, Hacı Piri ile Küçük Efendi sokaklarının köşesi): fıstık yeşili sıvalı, tek katlı köşe yapısı; dört yana eğimli alçak kiremit çatı, firuze boyalı lokmalı pencereler, köşede altı silmeli pah.
// Dayanak: Commons'taki tek fotoğraf (vlyalcin). Kamera, iki yüzün pencere ve saçak noktalarından çözüldü (kalan hata 14 pikselin altında, 1920 genişlikte); bulunan 83 derecelik köşe açısı haritadaki iki sokağın açısıyla aynı çıktı, yapı ona göre yerleştirildi. Ölçek, göz yüksekliğinin 1,6 m olduğu varsayımına dayanır.
// Tahminler: görünmeyen iki arka yüz (sade), çatının tepesi, arkadaki avlunun içi. Direk, afiş, karekod ve sokak levhaları çizilmedi. İçinin fotoğrafı yok: içi yapılmadı.
// Yerel eksen: (0, 0) yapının sokak köşesi; a sol yüze (Hacı Piri) bakanın sağına, b dışarı.
import { cevreEkle, yama, lambaDirek, bordur } from "./bulut-d-cevre.js";
import { ayikla } from "./fatma-hanim-ortak.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { egik, kiremit, mahya } from "./ahmed-gazi-becin-ortak.js";
import { cubuk } from "./hudayi.js";
import { yum } from "./bursa-ortak.js";
import { kar, PI, aralikAc, profil } from "./cimcime-ortak.js";
import { lokma } from "./surici-orgu.js";
import { eksen, sahneO, bosalt, takimla } from "./sahabe-ortak.js";
import { D4, kapa, duvarSil } from "./vezir-ortak.js";
import { otlar, calilik } from "./sekiz-ortak.js";
import { kirSer, govde } from "./bulut-d-ortak.js";
import { saMalzeme, R } from "./sacli-kasim-doku.js";

const AZ = 216, C0 = [-2.3, -5.5], L1 = 7.71, L2 = 8.11, TH = -0.118, H = 3.72, EK = 0.42; // sol yüzün yönü, köşe, yüz boyları, sağ yüzün sapması, duvar üstü, saçak payı
const SAG = (u, m = 0) => [Math.sin(TH) * u + Math.cos(TH) * m, -Math.cos(TH) * u + Math.sin(TH) * m]; // sağ yüz boyunca u, dışa m
const PEN = [0.93, 2.63]; // pencere altı ve üstü
export function sacliKasim(S) {
  const X = eksen(S, C0, AZ, [14, 14], 0.04), { ab, W, P, g } = X, cep = !!S.cep, RE = SAG(L2), SE = [-L1, RE[1]], M0 = [(-L1 + RE[0]) / 2, RE[1] / 2], mer = P(...M0);
  const zSol = (u) => 0.33 + 0.02 * Math.abs(u), zSag = (u) => 0.32 - 0.02 * Math.min(8, u); // duvar dibinde kaldırımın yüksekliği
  // Kaldırımın yol kenarı: soldan köşeyi dönerek sağa; üçüncü sayı kotu
  const KN = [[-15.5, 1.2, 0.42], [-11, 1.15, 0.36], [-7.4, 1.09, 0.3], [-3.7, 1.0, 0.24], [-1.7, 0.88, 0.2], [-0.5, 0.75, 0.18], [0.12, 0.52, 0.17], [0.5, 0.05, 0.17], [0.62, -1.1, 0.17], [0.45, -3.0, 0.17], [0.05, -5.3, 0.17], [-0.42, -7.9, 0.19], [-1.0, -11.2, 0.24], [-1.7, -15.5, 0.3]];
  const o = sahneO(S, X, {
    merkez: mer, yari: 5.8, tepe: 5.2, vakit: "ogle", icKat: g, icMalzeme: () => saMalzeme(S.cep), hedefKay: [P(-0.6, -0.6)[0] - mer[0], P(-0.6, -0.6)[1] - mer[1]], bakisAyar: { u: 0.95, e: 0.05, d: 13.2, dik: { s: 0.95, e: 0.09, d: 19 } }, yayDar: [-8, 8],
    serbest: (x, y) => { const [a, b] = ab(x, y); if (a > -L1 - 0.4 && a < 0.4 && b > -8.6 && b < 0.4) return false; return (b > -0.6 && a > -16) || (a > -1.6 && b > -16) ? (Math.hypot(a, b) < 17 ? false : undefined) : undefined; },
    dolu: [X.pol([[-L1 - 0.2, RE[1] - 0.2], [RE[0] + 0.2, RE[1] - 0.2], [0.2, 0.2], [-L1 - 0.2, 0.2]]), X.pol([[-15.5, -0.5], [-L1, -0.5], [-L1, 0.1], [-15.5, 0.1]])],
    sil: (b) => { const [a, c] = ab(...b.m); return Math.hypot(a + 4, c + 4) < 5 || (Math.hypot(b.m[0] + 1.5, b.m[1] - 18) < 6) || Math.hypot(b.m[0] + 22.5, b.m[1] - 19) < 4 || Math.hypot(b.m[0] - 16.2, b.m[1] - 34.2) < 4; }, // arkadaki yapılar fotoğraftaki hâliyle yeniden çizilir
    alan: [["asfalt", X.pol([[-15, 0.8], [-15, 6], [5, 7.5], [6, 2], [5, -15], [-1.8, -15.5], [-0.2, -6], [0.3, 0]])], ["kaldirimZ", X.pol([...KN.map(([a, b]) => [a, b]), [-3.0, -15.4], [-2.4, -8.4], [-L1, -8.4], [-L1, 0], [-15.5, 0]])], ["cim", X.pol([[-L1, -0.4], [-15.5, -0.4], [-15.5, -7], [-L1, -7]])]],
    agac: [["cinar", ...P(-13.4, -2.8), 0.55], ["cinar", ...P(-10.5, -2.6), 0.42]], yuru: [...P(3.2, 7.4), ...P(9, 4)]
  });
  const y0 = X.yer; o.yer = (x, y, h) => { const [a, b] = ab(x, y); return y0(x, y, h) + (b < -0.6 && a < -1.4 ? 0.22 : 0) * (1 - yum(8, 15, Math.hypot(a, b))); };
  o.ziyaret = () => [
    { yol: [W(6.6, 7.0, 1.65), W(5.6, 6.0, 1.65)], bak: W(-0.2, -0.2, 2.1), ad: "Saçlı Kasım Efendi Türbesi", yazi: "Türbe, Hacı Piri Sokağı ile Küçük Efendi Sokağı’nın köşesindedir. Köşenin alt bölümü pahlanmış, üstte duvar yeniden sivri köşeye çıkmıştır. Beyaz levhada “Saçlı Kasım Dede (Hz.) ruhuna Fâtiha” yazar." },
    { yol: [W(-1.4, 4.4, 1.65), W(-3.4, 3.4, 1.65)], bak: W(-3.8, 0, 1.85), ad: "Hacı Piri Sokağı yüzü", yazi: "Fıstık yeşili sıvalı duvarda iki pencere vardır. Demir parmaklıkların birleştiği yerler lokmalıdır ve firuze rengine boyanmıştır." },
    { yol: [W(4.2, 0.6, 1.65), W(3.4, -2.8, 1.65)], bak: W(-0.4, -3.9, 1.9), ad: "Küçük Efendi Sokağı yüzü", yazi: "Bu yüzde de iki pencere bulunur. Alt bölümde dökülen sıvanın altından duvarın taşları görünür. Kiremit çatının suyunu saçak boyunca uzanan oluk toplar." },
    { yol: [W(5.2, -5.4, 1.65), W(6.2, -10.2, 1.65)], bak: W(-0.6, -5.4, 2.1), ad: "Avlu duvarı", yazi: "Yapının arkasında avlu vardır; kaynakta içinin çini kaplı, tavanının ahşap olduğu ve avluda eski mezar taşlarının durduğu yazılıdır. İçinin ve avlunun fotoğrafı bulunmadığı için ziyaret burada biter, arka yüzler tahminle ve sade çizildi. Burada bir Fâtiha okunur." }
  ];
  o.insan = () => []; duvarSil(S, (x, y) => { const [a, b] = ab(x, y); return a > -17 && a < 14 && b > -16 && b < 14; }); takimla(S, "sa", o, R.tas, R.harc, 1573); const { r, T_: T } = o, { Y, pano, yanlar, kutu, sec } = T;
  const kesit = (L, d) => L.map(([u, h]) => [u, h, d]);

  /* ---------- Yüzler: M(u, h, d), u soldan sağa ---------- */
  function pencere(M, u) {
    const w = 1.0, [a, b] = PEN, V = D4(u, u + w, a, b); pano("saCam", M, V, -0.24, [1, 1, 1]); yanlar("saSiva", M, kapa(V), 0, -0.24, kar(R.yesil, 0.9));
    for (const k of [0.02, 0.5, 0.98]) kutu("saBoya", M, u + w * k, a, 0.05, b - a, -0.24, -0.2, kar(R.cam, 0.9)); kutu("saBoya", M, u + w / 2, a + 1.12, w, 0.05, -0.24, -0.2, kar(R.cam, 0.9));
    lokma(S, "saBoya", M, u + 0.03, u + w - 0.03, a + 0.03, b - 0.03, -0.045, R.demir, { a: 0.158, q: 0.0115, k: 0.024 }); kutu("saDuz", M, u + w / 2, a - 0.05, w + 0.14, 0.05, -0.2, 0.07, kar(R.yesil, 1.03));
  }
  // Köşenin pahı: alt bölümde duvar köşeden PH kadar geride biter
  const PH = 0.42, KH = 2.62, delik = (L) => L.map((u) => D4(u, u + 1.0, ...PEN));
  function sol() {
    const M = X.hat([-L1, 0], [0, 0]), U = [L1 - 5.53, L1 - 3.05], F = [[0, -0.3], [L1 - PH, -0.3], [L1 - PH, KH], [L1, KH], [L1, H + 0.1], [0, H + 0.1]]; pano("saSiva", M, F, 0, R.yesil, undefined, delik(U)); U.forEach((u) => pencere(M, u));
    // Alttaki kaba onarım sıvası
    const N = 26, V = Array.from({ length: N }, (_, i) => { const f = (i / N) * 2 * PI, k = 1 + 0.12 * Math.sin(f * 3 + 1) + 0.08 * Math.sin(f * 7); return [L1 - 2.75 + 1.05 * k * Math.sign(Math.cos(f)) * Math.abs(Math.cos(f)) ** 0.6, 0.55 + 0.27 * k * Math.sin(f)]; }); pano("saKaba", M, V, 0.012, kar(R.yesil, 0.93)); kirSer(T, "saKir", M, [0, L1, 0.2, H], delik(U), 0.13, 0.014, 2.8);
  }
  function sag() {
    const M = X.hat([0, 0], RE), U = [2.07, 4.68], F = [[PH, -0.3], [L2, -0.3], [L2, H + 0.1], [0, H + 0.1], [0, KH], [PH, KH]];
    // Dökülmüş sıva: altından taş ve harç görünür
    const D = [[0.62, 0.36], [0.8, 0.33], [1.0, 0.36], [1.17, 0.43], [1.25, 0.56], [1.23, 0.7], [1.15, 0.82], [1.0, 0.87], [0.84, 0.86], [0.68, 0.8], [0.57, 0.68], [0.54, 0.5]]; pano("saSiva", M, F, 0, R.yesil, undefined, [...delik(U), D]); yanlar("saKaba", M, kapa(D), 0, -0.03, kar(R.siva, 1.2)); pano("saKaba", M, D, -0.03, kar(R.siva, 1.15));
    U.forEach((u) => pencere(M, u)); kirSer(T, "saKir", M, [0.45, L2, 0.15, H], [...delik(U), D], 0.47, 0.006, 2.8);
  }
  // Pahın yüzü ve üstünde duvarı yeniden köşeye taşıyan silmeli konsol
  function pah() {
    const s = SAG(PH), M = X.hat([-PH, 0], s), l = M.l; pano("saSiva", M, D4(0, l, -0.3, KH + 0.3), 0, R.yesil); kirSer(T, "saKir", M, [0, l, 0.2, KH], undefined, 0.8, 0.006, 2.8);
    // Konsolun altı: iki yandan köşeye doğru yükselen içbükey yüzey
    ag(S.b("saSiva"), (i, j) => { const t = i / 10, f = j / 8, p = [-PH * (1 - t) + s[0] * t, s[1] * t], q = t < 0.5 ? [-PH * (1 - 2 * t), 0] : SAG(PH * (2 * t - 1)); const k = Math.sin((f * PI) / 2) ** 1.4; return W(p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, KH + 0.36 * (1 - Math.cos((f * PI) / 2)) - 0.0); }, 10, 8, (i, j) => kar(R.yesil, 0.78 + 0.02 * j), (i, j) => [i / 20, j / 16]);
    for (const [h, y, d] of [[2.54, 0.1, 0.07], [2.36, 0.045, 0.035], [2.2, 0.035, 0.05]]) kutu("saDuz", M, l / 2, h, l + (d > 0.06 ? 0.02 : 0), y, -0.05, d, kar(R.yesil, 1.02));
    pano("saLevha", M, D4(-0.03, l + 0.03, 1.74, 2.1), 0.03, [1, 1, 1], (u, h) => [(u + 0.03) / (l + 0.06), (h - 1.74) / 0.36]); yanlar("saDuz", M, kapa(D4(-0.03, l + 0.03, 1.74, 2.1)), 0.03, -0.02, R.beyaz);
  }
  function arka() { for (const [p, q] of [[RE, SE], [SE, [-L1, 0]]]) { const M = X.hat(p, q); pano("saSiva", M, D4(0, M.l, -0.3, H + 0.1), 0, R.yesilK); kirSer(T, "saKir", M, [0, M.l, 0.1, H], undefined, 0.3, 0.008, 2.8); } }

  /* ---------- Kiremit çatı, beyaz oluk ---------- */
  function cati() {
    const e = EK, K = [[-L1 - e, e], [e + 0.02, e], [RE[0] + e, RE[1] - e], [-L1 - e, RE[1] - e]], h = H + 0.12, tp = W(M0[0], M0[1], h + 1.45), rk = (z) => kar(sec(R.kiremit, z), 0.84 + z() * 0.24), oy = X.pol(K);
    Y("Duz").duz(X.pol([K[0], K[3], K[2], K[1]]).reverse(), null, g + H + 0.03, kar(R.yesil, 0.72), 4); // saçak altı
    K.forEach((p, i) => { const q = K[(i + 1) % 4], M = egik(W(...p, h), W(...q, h), tp), l = M.l / 2; kiremit(Y("Kiremit"), M, M.L, (u) => Math.max(0.02, l * (1 - u / M.L)), r, rk, i < 2 ? (cep ? { en: 0.32, boy: 0.56, k: 4 } : { en: 0.2, boy: 0.36, k: 5 }) : { en: 0.36, boy: 0.62, k: 4 }); mahya(S, "saKiremit", W(...p, h + 0.05), tp, r, rk);
      // Oluk: yarım yuvarlak kesit, aralıklı kelepçeler
      const A = X.hat(p, q), LL = A.l, n = 6, ks = Array.from({ length: n + 1 }, (_, j) => { const f = PI + (j / n) * PI; return [0.075 + 0.075 * Math.cos(f), 0.0 + 0.1 * Math.sin(f)]; }); const Z = H + 0.13;
      ag(S.b("saOluk"), (a, j) => A(-0.15 + (a / 2) * (LL + 0.3), Z + ks[j][1], ks[j][0]), 2, n, () => R.oluk, (a, j) => [a, j / n]); kutu("saOluk", A, LL / 2, Z - 0.01, LL + 0.3, 0.022, 0.135, 0.158, kar(R.oluk, 1.05)); kutu("saOluk", A, LL / 2, Z - 0.02, LL + 0.3, 0.012, 0.0, 0.14, kar(R.oluk, 0.6));
      if (i < 2) for (let u = 0.3; u < LL; u += 0.72) kutu("saOluk", A, u, Z - 0.1, 0.03, 0.12, 0.01, 0.162, kar(R.oluk, 0.93)); });
    void oy; const M = X.hat([0, 0], RE); cubuk(S, "saOluk", M(0.86, 3.85, 0.42), M(0.84, 3.68, 0.38), 0.045, R.oluk, 10); cubuk(S, "saOluk", M(0.84, 3.68, 0.38), M(0.56, 3.6, 0.22), 0.045, R.oluk, 10);
  }

  /* ---------- Bahçe duvarları, kaldırım, sokak ---------- */
  function duvarlar() {
    const D = (p, q, h0, h1, c, ad = "saSiva") => { const M = X.hat(p, q), d = X.hat(q, p), L = M.l, F = [[0, -0.3], [L, -0.3], [L, h1], [L * 0.66, h1 - 0.02 + (h0 - h1) * 0.34], [L * 0.33, h1 + 0.02 + (h0 - h1) * 0.67], [0, h0]]; pano(ad, M, F, 0, c); pano(ad, d, F.map(([u, h]) => [L - u, h]).reverse(), 0.3, kar(c, 0.95)); for (let i = 2; i + 1 < F.length; i++) { const [a, b] = [F[i], F[i + 1]]; Y("Kaba").dort(M(a[0], a[1], -0.3), M(b[0], b[1], -0.3), M(b[0], b[1], 0.02), M(a[0], a[1], 0.02), [0, 0, 1, 0, 1, 0.3, 0, 0.3], kar(c, 0.96)); Y("Kaba").dort(M(b[0], b[1], 0.02), M(b[0], b[1] - 0.05, 0), M(a[0], a[1] - 0.05, 0), M(a[0], a[1], 0.02), [0, 0, 1, 0, 1, 0.3, 0, 0.3], c); } yanlar(ad, M, [[0, h0], [0, -0.3]], 0, -0.3, kar(c, 0.9)); yanlar(ad, M, [[L, -0.3], [L, h1]], 0, -0.3, kar(c, 0.9)); kirSer(T, "saKirK", M, [0, L, 0.25, Math.min(h0, h1) - 0.06], undefined, r(), 0.01, 2.2); return M; };
    const A = D([-11.05, 0.02], [-L1, 0.02], 2.2, 2.36, R.bahce), N = D4(1.0, 3.0, 0.97, 2.15); // yeşil duvarda çerçeveli boş niş
    pano("saKaba", A, N, 0.022, kar(R.bahce, 1.04)); profil(Y("Duz"), A, [[0.98, 0.95], [0.98, 2.17], [3.02, 2.17], [3.02, 0.95], [0.98, 0.95]], [[-0.05, 0, 0.8], [-0.04, 0.05, 1], [0.03, 0.05, 1], [0.04, 0.015, 0.8]], R.bahce); pano("saKara", A, Array.from({ length: 14 }, (_, i) => [0.42 + 0.1 * Math.cos((i / 7) * PI), 1.28 + 0.24 * Math.sin((i / 7) * PI)]), 0.014, [1, 1, 1]);
    D([-15.5, 0.0], [-11.05, 0.0], 2.12, 2.2, R.pembe); D(SAG(L2 - 0.02, -0.02), SAG(9.6, -0.02), 2.36, 2.3, R.bahce); D(SAG(9.6, 0.02), SAG(10.1, 0.02), 2.42, 2.36, R.beyaz, "saKaba"); D(SAG(10.1, -0.02), SAG(15.5, -0.02), 2.1, 2.0, R.siva, "saKaba");
  }
  function yer() {
    // Duvar dibinden bordüre inen kaldırım; kırmızımsı küçük karo
    const dip = ([a, b]) => { if (b > 0.3 && a < 0) return [a, 0.0, zSol(a)]; if (a > 0 && b > -0.3) return [0, 0, 0.33]; const u = Math.max(0, -b); const q = SAG(u); return [q[0], q[1], zSag(u)]; }, V = ([a, b, z]) => W(a, b, z);
    const boy = []; for (let i = 0; i + 1 < KN.length; i++) { const n = Math.max(1, Math.round(Math.hypot(KN[i + 1][0] - KN[i][0], KN[i + 1][1] - KN[i][1]) / 0.8)); for (let k = 0; k < n; k++) boy.push(KN[i].map((v, j) => v + ((KN[i + 1][j] - v) * k) / n)); } boy.push(KN.at(-1));
    for (let i = 0; i + 1 < boy.length; i++) {
      const p = boy[i], q = boy[i + 1], a = dip(p), b = dip(q), c = R.kaldirim[0], K = X.hat([p[0], p[1]], [q[0], q[1]]), z = (u) => p[2] + ((q[2] - p[2]) * u) / K.l;
      const G = (s, t) => { const m = (j) => a[j] + (b[j] - a[j]) * s, n = (j) => p[j] + (q[j] - p[j]) * s; return V([0, 1, 2].map((j) => m(j) + (n(j) - m(j)) * t)); }; const ns = cep ? 2 : 5, nt = cep ? 2 : 7; for (let s = 0; s < ns; s++) for (let t = 0; t < nt; t++) Y("Yer").dort(G(s / ns, (t + 1) / nt), G((s + 1) / ns, (t + 1) / nt), G((s + 1) / ns, t / nt), G(s / ns, t / nt), [s / 4, t / 6, (s + 1) / 4, t / 6, (s + 1) / 4, (t + 1) / 6, s / 4, (t + 1) / 6], kar(c, 0.9 + r() * 0.16));
      // Bordür taşı
      const bc = kar(R.bordur[0], 0.94 + r() * 0.12), y = 0.02, d0 = 0.0, d1 = 0.16, up = (u, d) => K(u, z(u) + 0.012, d), al = (u, d) => K(u, -0.12, d); Y("Yer").dort(up(y / 2, d1), up(K.l - y / 2, d1), up(K.l - y / 2, d0 - 0.02), up(y / 2, d0 - 0.02), [0, 0, 1, 0, 1, 0.3, 0, 0.3], kar(bc, 1.12)); Y("Yer").dort(al(y / 2, d1 + 0.02), al(K.l - y / 2, d1 + 0.02), up(K.l - y / 2, d1), up(y / 2, d1), [0, 0, 1, 0, 1, 0.3, 0, 0.3], bc); Y("Yer").dort(up(0, d1 - 0.01), up(K.l, d1 - 0.01), up(K.l, d0), up(0, d0), [0, 0, 1, 0, 1, 0.3, 0, 0.3], kar(bc, 0.5));
    }
    // Sarı dökme babalar: yarım yuvarlak gövde, geniş etek
    for (const [a, b, z] of [[-7.6, 0.92, 0.3], [-3.9, 0.85, 0.24], [0.52, -1.0, 0.17], [0.28, -3.7, 0.17], [-0.42, -7.3, 0.18], [-1.12, -11.6, 0.24]]) S.torna("saBoya", P(a, b), [[0.17, g + z - 0.02], [0.17, g + z + 0.05], [0.135, g + z + 0.08], [0.125, g + z + 0.2], [0.09, g + z + 0.29], [0.004, g + z + 0.33]], cep ? 10 : 18, R.baba);
    // Duvar diplerinde yabani otlar, köşede kuru ot öbeği
    otlar(S, o, "sa", 260, (z) => { const a = -10.5 + z() * 10.5; return [a, 0.02 + z() * 0.1, zSol(a) - 0.02]; }, R.ot, { boy: [0.03, 0.2] }); otlar(S, o, "sa", 420, (z) => { const u = z() * 9.5, q = SAG(u, 0.02 + z() * 0.2); return [...q, zSag(u) - 0.02]; }, [...R.ot, ...R.kuru], { boy: [0.04, 0.22] }); otlar(S, o, "sa", 420, (z) => { const u = z() * 2.4, q = SAG(u, 0.05 + z() * 0.36); return [...q, 0.25]; }, [...R.kuru, ...R.ot], { boy: [0.05, 0.24] });
    for (const [u, h] of [[4.95, 0.75], [4.15, 0.45], [7.2, 0.45], [0.05, 0.3]]) otlar(S, o, "sa", 26, (z) => { const q = SAG(u + (z() - 0.5) * 0.3, 0.05 + z() * 0.14); return [...q, zSag(u) - 0.02]; }, R.ot, { boy: [h * 0.5, h] }); for (const [a, h] of [[-2.5, 0.42], [-3.15, 0.5], [-4.6, 0.3], [-8.4, 0.5], [-9.7, 0.4]]) otlar(S, o, "sa", 22, (z) => [a + (z() - 0.5) * 0.3, 0.03 + z() * 0.1, zSol(a) - 0.02], R.ot, { boy: [h * 0.5, h] });
  }

  /* ---------- Arka plandaki yapılar ve avludaki sık ağaç ---------- */
  function arkaPlan() {
    const E = (x, y) => X.ab(x, y), yuz = (p, q, F, ad, c) => { const M = X.hat(E(...p), E(...q)); const L = M.l; pano(ad, M, F(L), 0, c); return M; };
    // Bordo oluklu saç kaplı salon
    const B = [[-22.0, 12.1], [-15.2, 21.9], [-23.0, 27.7], [-28.9, 17.0]], hs = 11.6, ht = 15.2, on = (L) => [[0, -0.5], [L, -0.5], [L, hs], [L * 0.42, ht], [0, ht - 1.7]]; let M = yuz(B[0], B[1], on, "saBoya", R.bordo);
    { const L = M.l, U = (u) => (u < L * 0.42 ? ht - 1.7 + (1.7 * u) / (L * 0.42) : ht + ((hs - ht) * (u - L * 0.42)) / (L * 0.58)); for (let u = 0.1; u < L; u += cep ? 0.5 : 0.22) kutu("saBoya", M, u, 0, 0.07, U(u) - 0.05, 0, 0.04, kar(R.bordoK, 0.9 + r() * 0.3)); for (const h of [2.4, 4.8, 7.2, 9.6]) kutu("saBoya", M, L / 2, h, L, 0.05, 0, 0.05, kar(R.bordoK, 0.75)); profil(Y("Boya"), M, [[0, ht - 1.7], [L * 0.42, ht], [L, hs]], [[-0.02, 0, 0.8], [-0.02, 0.2, 0.9], [0.14, 0.2, 1], [0.16, -0.4, 1]], R.dograma); }
    yuz(B[1], B[2], (L) => D4(0, L, -0.5, hs), "saBoya", R.bordoK); yuz(B[2], B[3], (L) => D4(0, L, -0.5, hs), "saBoya", R.bordoK); yuz(B[3], B[0], (L) => D4(0, L, -0.5, hs + 1.9), "saBoya", R.bordoK);
    // Gri çatılı, beyaz doğramalı yapı: haritadaki yerinde, yalnız üst katı görünür
    const G = [[-7.6, 6.2], [-2.8, 11.6], [4.1, 7.4], [12.7, 24.2], [-4.1, 34.8], [-15.6, 16.6]], UST = [6.9, 9.4, 8.2, 8.2, 8.2, 7.4]; for (let i = 0; i < 6; i++) {
      const h0 = UST[i], h1 = UST[(i + 1) % 6], m = yuz(G[i], G[(i + 1) % 6], (L) => [[0, -0.5], [L, -0.5], [L, h1 - 1.1], [0, h0 - 1.1]], "saSiva", R.duvar), L = m.l, T = (u) => h0 + ((h1 - h0) * u) / L; pano("saBoya", m, [[0, h0 - 1.1], [L, h1 - 1.1], [L, h1], [0, h0]], 0.02, R.gri); profil(Y("Boya"), m, [[-0.2, h0], [L + 0.2, h1]], [[-0.05, 0, 0.7], [-0.04, 0.4, 0.8], [0.12, 0.4, 1], [0.14, -0.3, 1.1]], R.koyu);
      for (let u = 0.6; u < L; u += 0.9) kutu("saBoya", m, u, T(u) - 1.08, 0.03, 1.0, 0.02, 0.035, kar(R.gri, 0.8));
      if (i < 3) { const n = Math.max(1, Math.floor(L / 3.8)); for (let k = 0; k < n; k++) { const u = (L * (k + 0.5)) / n, z = Math.min(T(u - 1.25), T(u + 1.25)) - 2.75; pano("saCam", m, D4(u - 1.25, u + 1.25, z, z + 1.5), 0.03, [1, 1, 1]); for (const j of [-1.25, -0.42, 0.42, 1.25]) kutu("saBoya", m, u + j, z, 0.08, 1.5, 0.02, 0.07, R.dograma); for (const h of [z - 0.04, z + 1.46]) kutu("saBoya", m, u, h, 2.58, 0.08, 0.02, 0.07, R.dograma); } }
    }
    { const O = [-2, 20], Z = (i) => [...G[i], g + UST[i] + 0.12]; for (let i = 0; i < 6; i++) { const a = Z(i), b = Z((i + 1) % 6), c = [...O, g + 9.6]; Y("Boya").dort(a, b, c, c, [0, 0, 1, 0, 0.5, 1, 0.5, 1], kar(R.koyu, 1.3)); } }
    // Sağda, fotoğrafta ağaçların ardında kalan alçak yapı (yalnız kütlesi)
    { const K = [[6.9, 31], [17.8, 24.6], [25.5, 37.3], [14.7, 43.7]]; for (let i = 0; i < 4; i++) { const m = yuz(K[i], K[(i + 1) % 4], (L) => D4(0, L, -0.5, 6.2), "saSiva", R.duvar); for (let u = 1.6; u < m.l - 1; u += 3) for (const h of [1.0, 3.9]) { pano("saCam", m, D4(u - 0.6, u + 0.6, h, h + 1.4), 0.02, [1, 1, 1]); kutu("saBoya", m, u, h - 0.06, 1.34, 0.06, 0, 0.06, R.dograma); } kutu("saBoya", m, m.l / 2, 6.2, m.l + 0.5, 0.2, -0.3, 0.25, R.koyu); } S.b("saBoya").duz(K, null, g + 6.4, kar(R.koyu, 1.3), 4); }
    // Avludaki koyu yapraklı, sık ağaç
    const t = [0.9, 6.3], zt = g; govde(S, "saAhsap", [...t, zt], 3, 0.16, r, R.kabuk); for (const [x, y, z, q, h, n] of [[0, 0, 0.8, 2.2, 8.4, 11000], [0.9, 0.6, 0.8, 1.8, 6.6, 7000], [-1.4, 0.4, 0.8, 1.9, 6.6, 7000], [0.5, -0.9, 0.7, 1.7, 7.4, 7000], [-0.6, 0.2, 0.8, 1.6, 7.9, 5000]]) calilik(S, "sa", [t[0] + x, t[1] + y], zt + z, { R: q, H: h, n, L: R.defne, r, boy: 0.075, sivri: 0.15, koyu: 0.3 });
    { const k = [-9.6, 6.4]; govde(S, "saAhsap", [...k, zt], 5.6, 0.13, r, R.kabuk); calilik(S, "sa", k, zt + 4.9, { R: 1.55, H: 3.2, n: 5200, L: R.yaprak, r, boy: 0.075, koyu: 0.35 }); }
    for (const [a, b, q, h] of [[-9.0, -1.3, 0.9, 3.4], [-12.2, -1.2, 1.0, 3.9]]) calilik(S, "sa", P(a, b), g + 0.4, { R: q, H: h, n: 3000, L: R.sari, r, boy: 0.065, sivri: 0.1, koyu: 0.4 });
  }
  void kesit;
  o.yap = () => { const bos = (x, y) => { const [a, b] = ab(x, y); return a > -16 && a < 14 && b > -16 && b < 14; }; aralikAc(S, o, bos); bosalt(S, o, [[-16, 14, -16, 14]]); ayikla(S, o, (x, y) => !bos(x, y) || o.agac.some((q) => Math.hypot(q[1] - x, q[2] - y) < 0.3)); sol(); sag(); pah(); arka(); cati(); duvarlar(); yer(); arkaPlan(); };
  // Temiz asfalt ve köşenin önündeki galvaniz aydınlatma direği
  cevreEkle(S, o, () => { const z = (x, y) => S.h(x, y) + 0.03, c = "#85868a"; yama(S, "dcAsfalt", X.pol([[1.6, -15], [9, -15], [9, 2.2], [1.6, 2.2]]), z, c); yama(S, "dcAsfalt", X.pol([[-15, 2.2], [9, 2.2], [9, 9], [-15, 9]]), z, c); lambaDirek(S, P(0.55, 0.95), g + 0.05, 8.2, X.n, { c: "#b4b9ba", kol: 1.3, q: 0.06 }); });
  return o;
}
