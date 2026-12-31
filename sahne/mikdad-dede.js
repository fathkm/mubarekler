// MİKDÂD DEDE MAKAMI (Yenişehir, Mersin; halk arasında Muğdat Dede): on iki kenarlı, kemerli, yeşil boyalı açık galeri; ortasında mermer kaplı, parmaklıklı pencereli bölüm.
// Dayanak: Commons'taki iki fotoğraf (Seyfettin33, CC BY-SA 4.0). Dış fotoğrafın kamerası çözüldü; ölçek haritadaki 7,3 m yarıçaplı daireden. Kenar sayısı köşelerin aralığından on iki çıktı.
// Var olan: galerinin kemerleri, ayakları, parmaklığı, mermer duvar ve pencereler, bordür, çakıllı karo zemin, yandaki beyaz duvar, bilgi levhasının yazısı.
// Tahmin: görünmeyen kenarlar (görünenlerin eşi sayıldı), yön, çatının üstü, levhanın avludaki yeri. İçin fotoğrafı yok; pencerelerin arkası gösterilmedi.
// Yerel eksen: (0, 0) yapının ortası, b bakana doğru, a sağa; h = 0 galeri zemini.
import { cevre30 } from "./bulut-d-cevre30.js";
import { cubuk } from "./hudayi.js";
import { kar, PI } from "./cimcime-ortak.js";
import { ag } from "./uc-kumbetler-orgu.js";
import { eksen, sahneO, bosalt, takimla, yaprakla } from "./sahabe-ortak.js";
import { D4, kapa, duvarSil } from "./vezir-ortak.js";
import { otlar, calilik } from "./sekiz-ortak.js";
import { kirSer } from "./bulut-d-ortak.js";
import { dal, obek } from "./bulut-d-bursa.js";
import { mdMalzeme, R } from "./mikdad-dede-doku.js";

const RD = 6.6, RI = 4.55, RB = 7.32, HU = 3.5, ZY = -0.14, uv = [0, 0, 1, 0, 1, 1, 0, 1], yum = (t) => { const q = Math.min(1, Math.max(0, t)); return q * q * (3 - 2 * q); };
const ko = (k, q) => { const f = ((k * 30 - 15) * PI) / 180; return [Math.sin(f) * q, Math.cos(f) * q]; };
const kemer = (c, w, y, r, n = 22) => Array.from({ length: n + 1 }, (_, i) => { const f = PI - (PI * i) / n; return [c + w * Math.cos(f), y + r * Math.sin(f) ** 0.92]; });
export function mikdadDede(S) {
  const X = eksen(S, [0, 0], 88, [10, 11], 0.18), { ab, W, P, g } = X, cep = !!S.cep, ham = X.yer;
  const Zd = (a, b) => { const [x, y] = P(a, b); return ZY + (S.ham(x, y) - g + 0.05 - ZY) * yum((Math.hypot(a, b) - 9) / 7); };
  X.yer = (x, y, h) => { const [a, b] = ab(x, y), q = Math.max(Math.abs(a), Math.abs(b)); return q > 19 ? ham(x, y, h) : g + Zd(a, b) - 0.26 * yum((19 - q) / 2.5); };
  const o = sahneO(S, X, {
    merkez: P(0, 0), yari: 7.4, tepe: 3.7, vakit: "ogle", icKat: g, icMalzeme: () => mdMalzeme(S.cep), hedefKay: [0, 0], bakisAyar: { u: -0.07, e: 0.06, d: 14.6, dik: { s: -0.07, e: 0.07, d: 13 } }, yayDar: [-3, 5],
    serbest: (x, y) => { const [a, b] = ab(x, y), q = Math.hypot(a, b); return q < 7.6 ? false : a > 8.3 && a < 9.1 && b > -6 && b < 11.5 ? false : q < 19 ? true : undefined; },
    dolu: [X.pol(Array.from({ length: 12 }, (_, k) => ko(k, RB)))], sil: (k) => Math.hypot(...ab(...k.m)) < 9, alan: [],
    agac: [["cam", -11.5, -4, 0.75], ["cam", 7.5, -11.5, 0.6], ["servi", 5.2, -10.6, 0.5], ["cinar", 12, -7, 0.55], ["uzak", -15, -14, 1], ["uzak", 14, -17, 1.1], ["cinar", -14, 5, 0.6]].map(([t, a, b, k]) => [t, ...P(a, b), k]), yuru: [...P(-8.4, 5.2), ...P(2, 9.4)]
  });
  o.ziyaret = () => [
    { yol: [W(-2.4, 11.6, 1.75), W(-0.7, 10.2, 1.7)], bak: W(0, 5, 1.5), ad: "Mikdâd Dede makamı", yazi: "Halkın Muğdat Dede dediği bu yer, sahabeden Mikdâd bin Amr’a nispet edilir. Kaynağa göre 653’te Medine yakınında vefat etti; kabri Bakî Mezarlığı’ndadır. Burası kabir değil makamdır. Bugünkü yapıyı 1985’te Mustafa Arif Yavuz yaptırdı." },
    { yol: [W(-0.6, 9.2, 1.65), W(-0.35, 8.2, 1.6)], bak: W(0, 4.4, 1.9), ad: "Kemerli galeri", yazi: "Yeşil kemerlerin ardında, yarıya kadar mermer kaplı bir bölüm vardır; parmaklıklı pencereleri kemerlidir. İçin fotoğrafı bulunmadığından pencerelerin arkası gösterilmedi. Ruhuna bir Fâtiha okunur." },
    { yol: [W(-9.6, 8.4, 1.6), W(-10.32, 6.05, 1.36)], bak: W(-9.95, 4.75, 1.27), ad: "Bilgi levhası", yazi: "Levhada Mikdâd’ın faziletine dair rivayetler yazılıdır. Yazı fotoğraftan aynen aktarıldı; altında kaynak olarak Muhtasar Et-Temyiz gösterilir. Levhanın avludaki yeri tahminîdir." }
  ];
  o.insan = () => []; duvarSil(S, (x, y) => Math.hypot(...ab(x, y)) < 16); takimla(S, "md", o, R.beton, R.kara, 2511); const { r, T_: K } = o, { Y, pano, yanlar, kutu } = K, hat = X.hat;
  const disk = (ad, q, h, c, ust, s = 0.6) => { for (let k = 0; k < 12; k++) { const p = ko(k, q), t = ko(k + 1, q), L = ust ? [W(0, 0, h), W(...p, h), W(...t, h), W(0, 0, h)] : [W(0, 0, h), W(...t, h), W(...p, h), W(0, 0, h)], m = ust ? [0, 0, p[0] * s, p[1] * s, t[0] * s, t[1] * s, 0, 0] : [0, 0, t[0] * s, t[1] * s, p[0] * s, p[1] * s, 0, 0]; Y(ad).dort(...(ust ? [L[0], L[2], L[1], L[3]] : [L[0], L[2], L[1], L[3]]), ust ? [0, 0, t[0] * s, t[1] * s, p[0] * s, p[1] * s, 0, 0] : [0, 0, p[0] * s, p[1] * s, t[0] * s, t[1] * s, 0, 0], c); void m; } };
  const halka = (ad, r0, h0, r1, h1, c, s = 0.7) => { for (let k = 0; k < 12; k++) { const e = 2 * Math.sin(PI / 12) * Math.max(r0, r1); Y(ad).dort(W(...ko(k, r0), h0), W(...ko(k + 1, r0), h0), W(...ko(k + 1, r1), h1), W(...ko(k, r1), h1), [k * e * s, h0 * s, (k + 1) * e * s, h0 * s, (k + 1) * e * s, (h1 + Math.abs(r1 - r0)) * s, k * e * s, (h1 + Math.abs(r1 - r0)) * s], c); } };
  const kose = (k, q) => { const f = ((k * 30 - 15) * PI) / 180, [a, b] = ko(k, q), t = [Math.cos(f), -Math.sin(f)]; return hat([a - t[0] * 0.5, b - t[1] * 0.5], [a + t[0] * 0.5, b + t[1] * 0.5]); }; // u = 0,5 köşenin kendisi

  function galeri() {
    const l = 2 * RD * Math.sin(PI / 12), c = l / 2, V = [[0.2, 2.34], [0.5, 2.34], [0.5, 2.41], ...kemer(c, 1.19, 2.42, 0.65).slice(1, -1), [l - 0.5, 2.41], [l - 0.5, 2.34], [l - 0.2, 2.34]], dis = [...V, [l, 2.34], [l, HU], [0, HU], [0, 2.34]], kal = 0.24;
    for (let k = 0; k < 12; k++) {
      const N = hat(ko(k, RD), ko(k + 1, RD)), I = hat(ko(k + 1, RD), ko(k, RD)), u2 = (u, h) => [u / 2.2, h / 2.2]; pano("mdYesil", N, dis, 0, R.yesil, u2); pano("mdYesil", I, dis, kal, kar(R.yesil, 0.8), u2); yanlar("mdYesil", N, V, 0, -kal, kar(R.yesil, 0.62)); kirSer(K, "mdKir", N, [0.25, l - 0.25, 2.42, HU], undefined, k * 0.23, 0.006, 5); Y("Yesil").dort(N(0, HU, 0), N(l, HU, 0), N(l - 0.07, HU, -kal), N(0.07, HU, -kal), [0, 0, 1.5, 0, 1.5, 0.1, 0, 0.1], kar(R.yesil, 1.05)); Y("Ak").dort(I(0.06, 3.36, kal), I(l - 0.06, 3.36, kal), I(l - 0.06, HU, kal), I(0.06, HU, kal), uv, kar(R.yesil, 0.8));
      // Ayak: köşede, yüzden az taşkın; tepesinde küçük başlık
      const Q = kose(k, RD - 0.1); kutu("mdYesil", Q, 0.5, -0.12, 0.5, HU + 0.15, -0.24, 0.14, R.yesil); kutu("mdYesil", Q, 0.5, HU + 0.03, 0.4, 0.07, -0.2, 0.1, kar(R.yesil, 1.05)); kirSer(K, "mdKir", (u, h, d = 0) => Q(u, h, d + 0.14), [0.25, 0.75, -0.1, HU], undefined, k * 0.31, 0.006, 1.6);
      // Kaide ve parmaklık
      kutu("mdBord", N, c, -0.2, l - 0.5, 0.31, -0.14, 0.13, R.bord); kirSer(K, "mdBordKir", (u, h, d = 0) => N(u, h, d + 0.13), [0.25, l - 0.25, -0.16, 0.11], undefined, k * 0.37, 0.005, 3); const G = (u, h, d = 0) => N(u, h, d - 0.02); for (const [h, w, b] of [[1.09, 0.05, 0.04], [0.93, 0.03, 0.022], [0.2, 0.05, 0.035]]) kutu("mdDemir", G, c, h, l - 0.5, b, -w / 2, w / 2, R.demir); const n = 21; for (let i = 1; i < n; i++) { const u = 0.25 + ((l - 0.5) * i) / n; kutu("mdDemir", G, u, 0.22, 0.017, 0.88, -0.009, 0.009, R.demir); } kutu("mdDemir", G, c, 0.1, 0.035, 0.12, -0.02, 0.02, R.demir);
    }
    disk("mdAk".slice(2), RD - 0.1, 3.24, kar(R.ak, 0.95), false, 0.4); disk("Duz", RD - 0.1, 3.36, R.dam, true); disk("Zemin", RD + 0.05, 0, R.ak, true, 0.42); halka("Zemin", RD + 0.05, -0.2, RD + 0.05, 0, kar(R.ak, 0.7));
  }
  function orta() {
    const l = 2 * RI * Math.sin(PI / 12), c = l / 2, w = 0.9, pen = [[c - w, 1.38], [c + w, 1.38], ...kemer(c, w, 2.32, 0.64).reverse()];
    for (let k = 0; k < 12; k++) {
      const N = hat(ko(k, RI), ko(k + 1, RI)), M = (u, h, d = 0) => N(u, h, d + 0.06); pano("mdLevha", M, D4(-0.02, l + 0.02, 0, 1.35), 0, R.mermer, (u, h) => [(u + k * l) / 1.6, h / 1.35]); Y("Levha").dort(M(-0.02, 1.35, 0), M(l + 0.02, 1.35, 0), N(l, 1.35, -0.1), N(0, 1.35, -0.1), [0, 0, 1.4, 0, 1.4, 0.08, 0, 0.08], kar(R.mermer, 1.05)); kirSer(K, "mdBordKir", M, [0, l, 0, 0.5], undefined, k * 0.29, 0.005, 6);
      pano("mdAk", N, D4(0, l, 1.3, 3.26), 0, R.ak, (u, h) => [u / 2, h / 2], [pen]); yanlar("mdAk", N, kapa(pen), 0, -0.16, kar(R.ak, 0.72)); pano("mdCam", N, pen, -0.15, R.cam); const Q = kose(k, RI); kutu("mdYesil", Q, 0.5, 1.34, 0.34, 1.92, -0.12, 0.13, kar(R.yesil, 0.92));
      // Parmaklık: çift kemer çemberi, dik demirler, iki yatay kuşak
      const G = (u, h) => N(u, h, -0.05); for (const [q, y, z] of [[w - 0.03, 2.32, 0.61], [w - 0.14, 2.32, 0.5]]) { const L = kemer(c, q, y, z, 16); for (let i = 0; i < 16; i++) cubuk(S, "mdDemir", G(...L[i]), G(...L[i + 1]), 0.011, R.kara, 5); } for (const h of [1.44, 1.86, 2.32]) cubuk(S, "mdDemir", G(c - w + 0.02, h), G(c + w - 0.02, h), 0.011, R.kara, 5); const n = cep ? 11 : 17; for (let i = 0; i <= n; i++) { const u = -w + 0.03 + ((2 * w - 0.06) * i) / n, t = 2.32 + 0.61 * Math.sqrt(Math.max(0, 1 - (u / (w - 0.03)) ** 2)); cubuk(S, "mdDemir", G(c + u, 1.38), G(c + u, t), 0.0085, R.kara, 5); if (i % 2) { const m = G(c + u, 2.1); cubuk(S, "mdDemir", [m[0], m[1], m[2] - 0.035], [m[0], m[1], m[2] + 0.035], 0.02, R.kara, 6); } }
    }
  }
  function bahce() {
    for (let k = 0; k < 12; k++) { const N = hat(ko(k, RB), ko(k + 1, RB)); void N; }
    halka("Bord", RB, ZY - 0.12, RB, 0.05, R.bord, 0.6); halka("Bord", RB, 0.05, RB - 0.17, 0.055, kar(R.bord, 1.05), 0.6); halka("Bord", RB - 0.17, 0.055, RB - 0.17, -0.1, kar(R.bord, 0.7), 0.6); for (let k = 0; k < 12; k++) { const N = hat(ko(k, RB), ko(k + 1, RB)); kirSer(K, "mdBordKir", N, [0, N.l, ZY, 0.05], undefined, k * 0.43, 0.005, 4); }
    halka("Toprak", RB - 0.1, -0.06, RD - 0.05, -0.03, R.toprak, 0.6);
    const cev = (w, q0, q1) => { const f = (w() - 0.5) * 2 * PI, k = Math.cos((((f * 180) / PI + 375) % 30 - 15) * PI / 180), q = (q0 + (q1 - q0) * w()) * (Math.cos(PI / 12) / k); return [Math.sin(f) * q, Math.cos(f) * q, -0.06]; }; otlar(S, o, "md", cep ? 1200 : 5200, (w) => { const p = cev(w, RD + 0.12, RB - 0.2); return Math.sin(p[0] * 2.1) + Math.cos(p[1] * 1.7 + p[0]) > -0.2 - (p[0] < -1.2 ? 0.8 : 0) ? p : null; }, R.ot, { boy: [0.04, 0.16] });
    // Önündeki küçük ağaç, fidan ve çalı; yapıyı örtmesin diye sağa alındı
    dal(Y("Duz"), W, [[1.75, 6.68, -0.1, 0.06], [1.85, 6.68, 0.35, 0.052], [2.15, 6.7, 0.85, 0.048], [2.32, 6.7, 1.35, 0.044], [2.28, 6.7, 1.75, 0.04], [2.4, 6.72, 2.1, 0.03]], R.govde); const T = [[2.4, 6.72, 2.45], [2.75, 6.65, 2.35], [2.95, 6.72, 2.6], [2.6, 6.8, 2.75], [2.15, 6.75, 2.3]]; for (const [a, b, h] of T) { dal(Y("Duz"), W, [[2.3, 6.7, 1.72, 0.026], [(a + 2.3) / 2, b, (h + 1.72) / 2 - 0.04, 0.02], [a, b, h, 0.014]], R.govde, { n: 8 }); for (let i = 0; i < 26; i++) { const f = i * 2.4, e = -0.25 + (i % 5) * 0.22, L = 0.22 + r() * 0.12, d = [Math.cos(f) * Math.cos(e), Math.sin(f) * Math.cos(e), Math.sin(e) - 0.12], s = [-Math.sin(f) * 0.034, Math.cos(f) * 0.034], q = (t, z, y) => W(a + d[0] * L * t + s[0] * z, b + d[1] * L * t + s[1] * z, h + d[2] * L * t + y); Y("Yap").dort(q(0.12, 0, 0), q(0.6, 1, 0.01), q(1, 0, -0.045), q(0.6, -1, 0.01), uv, kar(R.uzunYap[i % 4], 0.8 + r() * 0.4)); } }
    calilik(S, "md", P(0.95, 6.68), g - 0.06, { R: 0.24, H: 0.85, n: cep ? 350 : 900, L: R.yap, r, boy: 0.04 }); dal(Y("Duz"), W, [[0.15, 6.68, -0.1, 0.022], [0.2, 6.68, 0.5, 0.018], [0.3, 6.68, 1.0, 0.01]], R.govde, { n: 8 }); obek(S, W, "mdYap", [[0.3, 6.68, 1.02, 0.18], [0.1, 6.68, 0.88, 0.12], [0.5, 6.68, 0.85, 0.1]], cep ? 40 : 90, r, R.yap, 0.045); for (const [a, b, q] of [[-3.45, 5.72, 0.2], [-2.45, 6.2, 0.16], [4.1, 5.25, 0.2], [-6.62, 0.8, 0.2], [6.42, -1.75, 0.2], [0, -6.66, 0.2]]) calilik(S, "md", P(a, b), g - 0.06, { R: q, H: q * 1.7, n: cep ? 200 : 520, L: R.yap, r, boy: 0.035 });
    // Zemin: yıkama beton karo
    const n = cep ? 14 : 26; for (const q of [[-19, -7.2, -19, 19], [7.2, 19, -19, 19], [-7.2, 7.2, 7.0, 19], [-7.2, 7.2, -19, -7.0]]) kare(q, n); for (let k = 0; k < 12; k++) { const p = ko(k, RB), t = ko(k + 1, RB), f = (v) => { const m = Math.max(Math.abs(v[0]) / 7.25, Math.abs(v[1]) / 7.05); return [v[0] / m, v[1] / m]; }, a = f(p), b = f(t), L = [a]; const ka = [Math.sign(a[0] + b[0]) * 7.25, Math.sign(a[1] + b[1]) * 7.05]; if (Math.abs(a[0]) !== Math.abs(b[0]) && Math.abs(Math.abs(a[0]) - 7.25) > 1e-6 !== Math.abs(Math.abs(b[0]) - 7.25) > 1e-6) L.push(ka); L.push(b); const c = [(p[0] + t[0]) / 2, (p[1] + t[1]) / 2], H = (v) => W(...v, ZY - 0.004), u = (v) => [v[0] / 2.6, v[1] / 2.6]; for (let i = 0; i + 1 < L.length; i++) Y("Karo").dort(H(i ? t : p), H(i ? t : t), H(L[i + 1]), H(L[i]), [...u(i ? t : p), ...u(t), ...u(L[i + 1]), ...u(L[i])], R.beton); void c; }
    function kare([a0, a1, b0, b1], m) { ag(Y("Karo"), (i, j) => { const a = a1 + ((a0 - a1) * i) / m, b = b0 + ((b1 - b0) * j) / m; return W(a, b, Zd(a, b)); }, m, m, () => R.beton, (i, j) => [(a1 + ((a0 - a1) * i) / m) / 2.6, (b0 + ((b1 - b0) * j) / m) / 2.6]); }
    // Sağdaki beyaz duvar, petrol yeşili ayaklarıyla
    { const B = hat([8.6, 11.2], [8.6, -5.6]), A = hat([8.9, -5.6], [8.9, 11.2]), D = D4(0, B.l, -0.4, 2.72); void A; for (const [N, z] of [[B, 1], [A, 0.85]]) pano("mdAk", N, D, 0, kar(R.ak, z), (u, h) => [u / 2.5, h / 2.5]); kirSer(K, "mdBordKir", B, [0, B.l, ZY, 2.72], undefined, 0, 0.006, 7); Y("Ak").dort(B(0, 2.72, 0), B(B.l, 2.72, 0), B(B.l, 2.72, -0.3), B(0, 2.72, -0.3), uv, R.ak); for (const u of [0.15, 4.4, 8.75, 13.1, B.l - 0.15]) kutu("mdDuz", B, u, -0.4, 0.3, 3.1, -0.32, 0.05, R.petrol); for (const [p, q] of [[[8.6, -5.6], [8.9, -5.6]], [[8.9, 11.2], [8.6, 11.2]]]) { const E = hat(...(p[1] < 0 ? [q, p] : [q, p])); pano("mdAk", E, D4(0, E.l, -0.4, 2.72), 0, R.ak); } }
  }
  function levha() {
    // Yeşil demir çit parçası ve üstündeki bilgi levhası
    const N = hat([-10.95, 4.3], [-8.75, 5.1]), G = (u, h, d = 0) => N(u, h + ZY, d), q = (u, h, w, y, c = R.demir) => kutu("mdDemir", G, u, h, w, y, -0.03, 0.02, c); kutu("mdBeton", G, 0.12, -0.2, 0.26, 2.25, -0.14, 0.1, R.beton); kutu("mdYesil", G, -0.12, -0.2, 0.2, 2.45, -0.12, 0.12, R.yesil); for (const h of [0.22, 1.98]) q(1.3, h, 2.1, 0.045); for (const u of [0.3, 1.72, 2.33]) q(u, 0.0, 0.05, 2.05); for (let i = 0; i < 17; i++) { const u = 0.36 + i * 0.118; if (Math.abs(u - 1.72) > 0.04) q(u, 0.24, 0.016, 1.74); } q(1.3, 1.6, 2.1, 0.03);
    const D = D4(0.52, 1.6, 0.86, 1.985); kutu("mdDuz", G, 1.06, 0.86, 1.08, 1.125, 0.022, 0.03, R.direk); pano("mdYazi", G, D, 0.033, R.levha, (u, h) => [(u - 0.52) / 1.08, (h - 0.86) / 1.125]);
  }
  o.yap = () => { galeri(); orta(); bahce(); levha(); bosalt(S, o, [[-14, 11, -12, 13]]); };
  return cevre30(S, o, "mikdad-dede");
}
